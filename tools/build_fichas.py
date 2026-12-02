#!/usr/bin/env python3
"""
Fichas técnicas de los productos (PDF) y sus datos para el catálogo.

  python tools/build_fichas.py importar     Copia las fichas desde las carpetas de Descargas, las renombra como
                                            «Ficha técnica <Marca> <Referencia>.pdf», las comprime y las deja en fichas-tecnicas/
  python tools/build_fichas.py datos        Lee los PDF de fichas-tecnicas/ y escribe fichas-data.js (ruta del PDF + datos técnicos)

Carpetas dentro del proyecto:
  fichas-tecnicas/jacuzzi/                  Ficha técnica Jacuzzi J509.pdf ...         (se publican, botón de descarga en cada spa)
  fichas-tecnicas/pw/                       Ficha técnica PW BD-001 JAZ.pdf ...        (ficha de AquaBruma; se publican)
  fichas-tecnicas/pw/fabricante/            fichas, manuales y guía de Premier Wellness (solo archivo interno; no van al sitio)
"""
import glob, json, os, re, sys, warnings
import fitz

warnings.filterwarnings('ignore')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
DL = os.path.expanduser('~/Downloads')
SRC_JZ = [os.path.join(DL, 'Fichas técnicas Jacuzzi-20261202T030422Z-1-001')]
SRC_PW = [os.path.join(DL, 'SPAs PW-20261202T030422Z-1-001'), os.path.join(DL, 'SPAs PW-20261202T030422Z-1-002')]
OUT = 'fichas-tecnicas'
SAFE = lambda s: re.sub(r'\s+', ' ', s).strip()


_MARK = {}


def mark_png():
    """Marca de agua: el logo de AquaBruma (claro y oscuro, para que se lea sobre cualquier fondo), inclinado y translúcido."""
    if 'png' not in _MARK:
        import io
        from PIL import Image
        def fade(im, a):
            r, g, b, al = im.convert('RGBA').split()
            return Image.merge('RGBA', (r, g, b, al.point(lambda v: int(v * a))))
        light, dark = Image.open('aquabruma-logo.png'), Image.open('aquabruma-logo-dark.png')
        base = Image.new('RGBA', (light.width + 10, light.height + 10), (0, 0, 0, 0))
        base.alpha_composite(fade(dark, 0.17), (8, 8)); base.alpha_composite(fade(light, 0.26), (0, 0))
        buf = io.BytesIO(); base.rotate(30, expand=True, resample=Image.BICUBIC).save(buf, 'PNG'); _MARK['png'] = buf.getvalue()
        _MARK['ratio'] = Image.open(io.BytesIO(_MARK['png'])).size
    return _MARK['png'], _MARK['ratio']


def watermark(doc):
    """Tres logos inclinados en cada página (se ven en la ficha impresa o descargada y no se pueden recortar fácilmente)."""
    png, (iw, ih) = mark_png()
    xref = 0
    for page in doc:
        W, H = page.rect.width, page.rect.height
        w = W * 0.78; h = w * ih / iw
        for k in (0.2, 0.5, 0.8):
            r = fitz.Rect((W - w) / 2, H * k - h / 2, (W + w) / 2, H * k + h / 2)
            xref = page.insert_image(r, stream=png, overlay=True, xref=xref) if not xref else page.insert_image(r, xref=xref, overlay=True)


def compress(src, dst, dpi=200, mark=False):
    """Baja el peso de las fotos del PDF (de ~5 MB a ~1 MB) sin tocar el texto; con mark=True le pone la marca de agua de AquaBruma."""
    d = fitz.open(src)
    d.rewrite_images(dpi_threshold=dpi + 30, dpi_target=dpi, quality=86, lossy=True, lossless=True, bitonal=False, color=True, gray=True)
    if mark: watermark(d)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    d.save(dst, garbage=4, deflate=True, clean=True)
    return os.path.getsize(src), os.path.getsize(dst)


def kind_of(path):
    """Tipo de documento de PW según su contenido (los nombres de archivo vienen mezclados)."""
    d = fitz.open(path)
    t = ' '.join(d[0].get_text().split())
    r = d[0].rect
    if 'aquabrumapools.com' in t or (round(r.width) == 600 and round(r.height) == 850): return 'aquabruma'
    if t.startswith('MODELO:') or 'FICHA TÉCNICA' in t[:60]: return 'fabricante'
    if t.startswith('Model:'): return 'manual'
    if 'PREINSTALACION' in os.path.basename(path).upper(): return 'preinstalacion'
    return 'otro'


def importar():
    n = 0
    for root in SRC_JZ:
        for f in sorted(glob.glob(os.path.join(root, '**', '*.pdf'), recursive=True)):
            m = re.match(r'Jacuzzi_(.+?)_Ficha_Tecnica', os.path.basename(f))
            if not m: print('  (omitido)', f); continue
            a, b = compress(f, os.path.join(OUT, 'jacuzzi', f'Ficha técnica Jacuzzi {m.group(1)}.pdf'), mark=True)
            print(f'Jacuzzi {m.group(1):6s} {a // 1024:5d} KB -> {b // 1024:5d} KB'); n += 1
    done = set()
    for root in SRC_PW:
        for f in sorted(glob.glob(os.path.join(root, '**', '*.pdf'), recursive=True)):
            ref = re.search(r'(BD-\d+) ([^\\/]+)[\\/][^\\/]+\.pdf$', f)
            k = kind_of(f)
            if k == 'preinstalacion':
                dst = os.path.join(OUT, 'pw', 'fabricante', 'Guía de preinstalación PW (fabricante).pdf')
            elif not ref: print('  (omitido)', f); continue
            else:
                code, name = ref.group(1), SAFE(ref.group(2))
                dst = {
                    'aquabruma': os.path.join(OUT, 'pw', f'Ficha técnica PW {code} {name}.pdf'),
                    'fabricante': os.path.join(OUT, 'pw', 'fabricante', f'Ficha técnica PW {code} {name} (fabricante).pdf'),
                    'manual': os.path.join(OUT, 'pw', 'fabricante', f'Manual PW {code} {name} (fabricante).pdf'),
                }.get(k)
            if not dst: print('  (sin clasificar)', f); continue
            if dst in done: print('  (repetido)', f); continue
            done.add(dst)
            a, b = compress(f, dst, mark=(k == 'aquabruma'))
            print(f'{k:10s} {os.path.basename(dst)[:58]:58s} {a // 1024:5d} KB -> {b // 1024:5d} KB'); n += 1
    print(n, 'fichas importadas')


# ---------------------------------------------------------------- datos técnicos
def fmt_int(v):
    return f'{int(v):,}'.replace(',', '.')


def jacuzzi_specs(path):
    d = fitz.open(path)
    t = ' '.join(' '.join(pg.get_text().split()) for pg in d[:2])
    s = {}
    m = re.search(r'Capacidad de personas:\s*([\d–\-]+(?:\s*adultos?)?)', t)
    if m:
        c = re.sub(r'\s*-\s*', '-', m.group(1)).replace('adulto ', 'adultos ').strip()
        s['capacidad'] = re.sub(r'\s*adultos?', '', c).strip() + ' personas'
    m = re.search(r'\(\s*(\d+)\s*cm\s*x\s*(\d+)\s*cm\s*x\s*(\d+)\s*cm\s*\)', t)
    if m: s['medidas'] = f'{m.group(1)} × {m.group(2)} × {m.group(3)} cm'
    m = re.search(r'Agua[^()]*?\(\s*([\d,.]+)\s*litros\s*\)', t)
    if m: s['volumen'] = fmt_int(re.sub(r'[,.]', '', m.group(1))) + ' L'
    m = re.search(r'Total de hidrojets[^:\d]*?[: ]\s*(\d+)', t)
    if m: s['chorros'] = m.group(1)
    m = re.search(r'Peso en seco[^()]*?\(\s*([\d,.]+)\s*kg\s*\)', t)
    if m: s['peso_vacio'] = fmt_int(re.sub(r'[,.]', '', m.group(1))) + ' kg'
    m = re.search(r'Peso con llenado promedio[^()]*?\(\s*([\d,.]+)\s*kg\s*\)', t)
    if m: s['peso_lleno'] = fmt_int(re.sub(r'[,.]', '', m.group(1))) + ' kg'
    m = re.search(r'Colores del acrílico\s+(.+?)\s+(?:Reposacabezas|Calentador|Selectores|Iluminaci|Opciones|Sistema|Colores del gabinete|Garant)', t)
    if m: s['acrilico'] = [c.strip() for c in re.sub(r'\(.*?\)', '', m.group(1)).split(',') if c.strip()]
    m = re.search(r'(?:Colores del gabinete|Gabinete)\s+(.+?)\s+(?:Colores del acrílico|Reposacabezas|Calentador|Selectores|Iluminaci|Opciones|Sistema|Garant)', t)
    if m and 'años' not in m.group(1):
        names = re.sub(r'ProFinish™\s*', '', re.sub(r'\(.*?\)', '', m.group(1)))
        s['gabinete'] = [c.strip() for c in re.split(r',|\sy\s', names) if c.strip()]
    y = re.search(r'FICHA TÉCNICA · (\d{4})', t)
    return s, (y.group(1) if y else '')


def pw_specs(path):
    d = fitz.open(path)
    t = ' '.join(' '.join(pg.get_text().split()) for pg in d)
    s = {}
    m = re.search(r'(\d(?:\s*[–-]\s*\d)?)\s*personas', t)
    if m: s['capacidad'] = re.sub(r'\s*[–-]\s*', '-', m.group(1)) + ' personas'
    m = re.search(r'(Ø\s*\d{2,3}\s*×\s*\d{2,3}|\d{2,3}\s*×\s*\d{2,3}\s*×\s*\d{2,3})', t)
    if m: s['medidas'] = re.sub(r'\s+', ' ', m.group(1)).replace('Ø ', 'Ø ') + ' cm'
    m = re.search(r'(\d[\d.]*)\s*L\b', t)
    if m: s['volumen'] = m.group(1) + ' L'
    m = re.search(r'\d[\d.]*\s*L\s+(?:VOLUMEN\s+)?(\d{1,3})\b', t) or re.search(r'VOLUMEN\s+(\d{1,3})\s+HIDROJETS', t)
    if m: s['chorros'] = m.group(1)
    m = re.search(r'Peso seco / lleno:\s*([\d.]+)\s*/\s*([\d.]+)\s*kg', t)
    if m: s['peso_vacio'] = m.group(1) + ' kg'; s['peso_lleno'] = m.group(2) + ' kg'
    return s


def datos():
    out, report = {}, []
    for f in sorted(glob.glob(os.path.join(OUT, 'jacuzzi', '*.pdf'))):
        model = re.search(r'Jacuzzi (.+)\.pdf$', f).group(1)
        key = 'jz-' + model.replace('-', '').lower()
        sp, year = jacuzzi_specs(f)
        out[key] = dict(pdf=f.replace('\\', '/'), name=f'Ficha técnica Jacuzzi {model}', year=year, specs=sp)
        report.append((key, sp))
    for f in sorted(glob.glob(os.path.join(OUT, 'pw', '*.pdf'))):
        m = re.search(r'PW (BD-\d+) (.+)\.pdf$', f)
        key = 'pw-' + m.group(1).lower()
        sp = pw_specs(f)
        out[key] = dict(pdf=f.replace('\\', '/'), name=f'Ficha técnica PW {m.group(1)} {m.group(2)}', specs=sp)
        report.append((key, sp))
    js = ('/*\n  FICHAS TÉCNICAS — datos\n  -----------------------\n  Archivo generado por tools/build_fichas.py a partir de fichas-tecnicas/. No editar a mano.\n'
          '    pdf   → ficha en PDF (botón «Descargar ficha técnica» de cada producto)\n'
          '    specs → datos leídos de la ficha: capacidad, medidas, volumen, chorros, pesos\n*/\n'
          'window.AQ_FICHAS = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
    open('fichas-data.js', 'w', encoding='utf-8', newline='\n').write(js)
    for key, sp in report:
        print(key.ljust(12), sp.get('capacidad'), '|', sp.get('medidas'), '|', sp.get('volumen'), '|', sp.get('chorros'), '|', sp.get('peso_vacio'), '/', sp.get('peso_lleno'))
    print(len(out), 'fichas en fichas-data.js')


if __name__ == '__main__':
    {'importar': importar, 'datos': datos}.get(sys.argv[1] if len(sys.argv) > 1 else '', lambda: print(__doc__))()
