#!/usr/bin/env python3
"""
Prepara para la web los materiales del entorno del simulador de piscinas.

Origen (no se publica): texturas-nuevas/polyhaven/<asset>/   (Poly Haven, licencia CC0: https://polyhaven.com/license)
Destino:                img/env/
   sky-day.jpg, sky-dusk.jpg   cielo de fondo (equirectangular)
   ibl-day.hdr, ibl-dusk.hdr   cielo pequeño para iluminar la escena
   deck-*.jpg, grass-*.jpg, stone-*.jpg   texturas (color, relieve, rugosidad)
   <modelo>.glb                muebles y decoración en un solo archivo
   env.json                    dirección del sol de cada cielo

Uso:  python tools/build_env.py
"""
import io, json, math, os, struct
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SRC = 'texturas-nuevas/polyhaven'
OUT = 'img/env'
os.makedirs(OUT, exist_ok=True)

SUN_AZ = math.atan2(0.45, 0.55)   # azimut del sol dentro del simulador


def read_hdr(path):
    """Lector de Radiance .hdr (formato RLE nuevo)."""
    with open(path, 'rb') as f:
        data = f.read()
    pos = data.index(b'\n\n') + 2
    end = data.index(b'\n', pos)
    parts = data[pos:end].split()
    h, w = int(parts[1]), int(parts[3])
    pos = end + 1
    out = np.zeros((h, w, 4), np.uint8)
    for y in range(h):
        assert data[pos] == 2 and data[pos + 1] == 2, 'formato .hdr no soportado'
        pos += 4
        for c in range(4):
            x = 0
            while x < w:
                n = data[pos]; pos += 1
                if n > 128:
                    n -= 128
                    out[y, x:x + n, c] = data[pos]; pos += 1
                else:
                    out[y, x:x + n, c] = np.frombuffer(data, np.uint8, n, pos); pos += n
                x += n
    e = out[..., 3].astype(np.int32)
    scale = np.where(e > 0, np.ldexp(1.0, e - 136), 0.0)
    return (out[..., :3].astype(np.float32) * scale[..., None]).astype(np.float32)


def write_hdr(path, rgb):
    """Escribe un .hdr plano (sin RLE), suficiente para un mapa pequeño de iluminación."""
    h, w, _ = rgb.shape
    m = rgb.max(axis=2)
    mant, exp = np.frexp(m)
    scale = np.where(m > 1e-32, mant * 256.0 / np.maximum(m, 1e-32), 0.0)
    rgbe = np.zeros((h, w, 4), np.uint8)
    rgbe[..., :3] = np.clip(rgb * scale[..., None], 0, 255).astype(np.uint8)
    rgbe[..., 3] = np.where(m > 1e-32, exp + 128, 0).astype(np.uint8)
    with open(path, 'wb') as f:
        f.write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n')
        f.write(f'-Y {h} +X {w}\n'.encode())
        f.write(rgbe.tobytes())


def aces(x):
    return np.clip((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0, 1)


def sky(asset, name, exposure):
    a = read_hdr(f'{SRC}/{asset}/{asset}_2k.hdr')
    h, w, _ = a.shape
    lum = a @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    # posición del sol: centro de los píxeles más brillantes
    thr = np.percentile(lum, 99.98)
    ys, xs = np.nonzero(lum >= thr)
    wgt = lum[ys, xs]
    ang = (xs + 0.5) / w * 2 * math.pi
    u = (math.atan2(float((np.sin(ang) * wgt).sum()), float((np.cos(ang) * wgt).sum())) / (2 * math.pi)) % 1.0
    el = (0.5 - (float((ys * wgt).sum() / wgt.sum()) + 0.5) / h) * math.pi
    # giramos el panorama para que el sol quede en el azimut del simulador (misma convención que three.js)
    target_u = SUN_AZ / (2 * math.pi) + 0.5
    a = np.roll(a, int(round((target_u - u) * w)), axis=1)
    # fondo en rango comprimido (valor / 4): el simulador lo multiplica por 4 y le aplica el mismo tono que a la escena
    bg = np.clip(a * exposure / 4.0, 0, 1) ** (1 / 2.2)
    Image.fromarray((bg * 255 + 0.5).astype(np.uint8)).save(f'{OUT}/sky-{name}.jpg', quality=88, optimize=True, progressive=True)
    # mapa de luz: pequeño y con el sol recortado (el sol lo pone la luz direccional)
    small = np.minimum(a, 12.0).reshape(h // 8, 8, w // 8, 8, 3).mean(axis=(1, 3))
    small[small.shape[0] // 2:] = small[small.shape[0] // 2:] * 0.4 + np.array([0.09, 0.08, 0.06]) * 0.6   # suelo cálido
    write_hdr(f'{OUT}/ibl-{name}.hdr', small.astype(np.float32))
    horizon = aces((bg[int(h * 0.47):int(h * 0.495)].reshape(-1, 3).mean(axis=0) ** 2.2) * 4.0) ** (1 / 2.2)
    d = [math.cos(el) * math.cos(SUN_AZ), math.sin(el), math.cos(el) * math.sin(SUN_AZ)]
    return {'sun': [round(v, 4) for v in d], 'horizon': '#%02x%02x%02x' % tuple(int(v * 255) for v in horizon)}


def texture(asset, prefix, size):
    for short in ('diff', 'nor', 'rough'):
        im = Image.open(f'{SRC}/{asset}/{short}.jpg').convert('L' if short == 'rough' else 'RGB')
        im = im.resize((size, size), Image.LANCZOS)
        s = size if short == 'diff' else size // 2
        if s != size: im = im.resize((s, s), Image.LANCZOS)
        im.save(f'{OUT}/{prefix}-{short}.jpg', quality=84, optimize=True, progressive=True)


def glb(asset, name, size):
    """Empaqueta un glTF (json + bin + texturas) en un .glb con las texturas reducidas."""
    base = f'{SRC}/{asset}'
    g = json.load(open(f'{base}/{asset}.gltf', encoding='utf-8'))
    binary = bytearray(open(f"{base}/{g['buffers'][0]['uri']}", 'rb').read())
    assert len(g['buffers']) == 1
    cache = {}
    for img in g.get('images', []):
        uri = img.pop('uri')
        if uri not in cache:
            im = Image.open(f'{base}/{uri}').convert('RGB')
            if max(im.size) > size: im = im.resize((size, size), Image.LANCZOS)
            buf = io.BytesIO(); im.save(buf, 'JPEG', quality=84, optimize=True)
            while len(binary) % 4: binary.append(0)
            g['bufferViews'].append({'buffer': 0, 'byteOffset': len(binary), 'byteLength': buf.tell()})
            binary.extend(buf.getvalue())
            cache[uri] = len(g['bufferViews']) - 1
        img['bufferView'] = cache[uri]; img['mimeType'] = 'image/jpeg'
    # la transmisión del vidrio obliga a un render extra: se quita
    for m in g.get('materials', []):
        m.pop('extensions', None)
    g.pop('extensionsUsed', None); g.pop('extensionsRequired', None)
    while len(binary) % 4: binary.append(0)
    g['buffers'] = [{'byteLength': len(binary)}]
    js = json.dumps(g, separators=(',', ':')).encode()
    while len(js) % 4: js += b' '
    total = 12 + 8 + len(js) + 8 + len(binary)
    with open(f'{OUT}/{name}.glb', 'wb') as f:
        f.write(struct.pack('<4sII', b'glTF', 2, total))
        f.write(struct.pack('<I4s', len(js), b'JSON')); f.write(js)
        f.write(struct.pack('<I4s', len(binary), b'BIN\x00')); f.write(bytes(binary))


def greener(path):
    """El césped original trae muchas hojas secas: se acerca a un verde de jardín cuidado conservando el detalle."""
    a = np.asarray(Image.open(path).convert('RGB')).astype(np.float32) / 255.0
    lum = (a @ np.array([0.3, 0.59, 0.11], np.float32))[..., None]
    detail = np.clip((lum - lum.mean()) * 0.85 + lum.mean(), 0, 1)
    green = detail * np.array([0.70, 1.12, 0.40], np.float32)
    out = np.clip(green * 0.85 + a * 0.15, 0, 1)
    Image.fromarray((out * 255).astype(np.uint8)).save(path, quality=84, optimize=True, progressive=True)


info = {'day': sky('kloofendal_48d_partly_cloudy_puresky', 'day', 0.85),
        'dusk': sky('belfast_sunset_puresky', 'dusk', 0.6)}
texture('brown_planks_03', 'deck', 1024)
texture('leafy_grass', 'grass', 1024)
texture('stone_tiles_02', 'stone', 1024)
greener(f'{OUT}/grass-diff.jpg')
for asset, name, size in [('sofa_02', 'sofa', 768), ('outdoor_table_chair_set_01', 'comedor', 512), ('Lantern_01', 'farol', 256),
                          ('potted_plant_04', 'maceta', 512), ('stone_fire_pit', 'fogata', 512), ('rock_moss_set_01', 'rocas', 768)]:
    glb(asset, name, size)
json.dump(info, open(f'{OUT}/env.json', 'w'))
print(json.dumps(info))
total = 0
for f in sorted(os.listdir(OUT)):
    n = os.path.getsize(f'{OUT}/{f}'); total += n
    print(f'{f:20s} {n / 1024:8.0f} KB')
print(f'TOTAL {total / 1048576:.1f} MB')
