#!/usr/bin/env python3
"""
Índice del buscador del sitio -> search-data.js

Lee los datos del catálogo (spas Jacuzzi y PW, con sus datos técnicos) y el TEXTO de cada ficha técnica en PDF
(fichas-tecnicas/), y los junta con las secciones y herramientas del sitio.
Uso:  python tools/build_search.py        (después de cambiar el catálogo o las fichas; luego python tools/build_pages.py)
"""
import json, os, re, subprocess, sys, urllib.parse, warnings
import fitz

warnings.filterwarnings('ignore')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

JS = r"""
const fs = require('fs'); global.window = {};
['spas-data.js', 'spaspw-data.js', 'fichas-data.js', 'catalogo-data.js'].forEach((f) => (0, eval)(fs.readFileSync(f, 'utf8')));
const C = window.AQ_CATALOG, pick = (p, k) => ({
  id: p.id, k, name: p.name, sub: (p.sub || '').replace('Colección ', 'Jacuzzi '), ref: p.ref || '',
  img: p.embed ? p.img : ((p.cover || [])[0] || {}).s || '', stats: p.stats || p.info || {}, ficha: p.ficha || null,
  desc: [p.text || '', ...(p.features || [])].join(' ')
});
process.stdout.write(JSON.stringify([...C.spas.products.map((p) => pick(p, 'spas')), ...C.spaspw.products.map((p) => pick(p, 'spaspw'))]));
"""

JUNK = [r'Dimensiones y especificaciones sujetas a cambios[^.]*\.', r'Funcionamiento del spa sujeto a cambios[^.]*\.', r'WEB aquabrumapools\.com INSTAGRAM @aquabrumapools AQUABRUMA · El origen de grandes momentos\.',
        r'Traducción al español · Fuente: documentación Jacuzzi · Edición \d{4}', r'\d / \d\b']


def ficha_text(url):
    if not url: return ''
    path = urllib.parse.unquote(url)
    if not os.path.exists(path): return ''
    d = fitz.open(path)
    t = ' '.join(' '.join(p.get_text().split()) for p in d)
    for j in JUNK: t = re.sub(j, ' ', t)
    return re.sub(r'\s+', ' ', t).strip()[:6500]


def main():
    out = subprocess.run(['node', '-e', JS], capture_output=True, check=True).stdout.decode('utf-8')
    products = json.loads(out)
    for p in products:
        f = p.pop('ficha')
        p['pdf'] = f['url'] if f else ''
        p['pdfName'] = f['name'] if f else ''
        p['text'] = ficha_text(f['url'] if f else '')
        p['stats'] = {k: v for k, v in p['stats'].items() if k in ('capacidad', 'medidas', 'volumen', 'chorros', 'peso_vacio', 'peso_lleno')}
    pages = [
        dict(id='pool', t=['Diseña tu piscina', 'Design your pool'], u='/disena-tu-piscina/', k='simulador diseñador configurador 3d piscina alberca medidas forma revestimiento terraza luces diseño', tool='pool'),
        dict(id='sauna', t=['Diseña tu sauna', 'Design your sauna'], u='/disena-tu-sauna/', k='simulador diseñador configurador 3d sauna turco vapor infrarrojos estufa bancas madera diseño', tool='sauna'),
        dict(id='spas', t=['Spas Jacuzzi®', 'Jacuzzi® spas'], u='/spas/', k='jacuzzi spa spas hidromasaje tina caliente colecciones J5 J-4 J-300 J-200 catálogo', cat='spas'),
        dict(id='spaspw', t=['Spas PW (Premier Wellness)', 'PW spas (Premier Wellness)'], u='/spas-pw/', k='pw premier wellness spa spas portátil hidromasaje cromoterapia ozono catálogo', cat='spaspw'),
        dict(id='piscinas', t=['Piscinas a la medida', 'Custom pools'], u='/piscinas/', k='piscinas alberca borde infinito sin fin desbordante residencial terraza construcción diseño'),
        dict(id='saunas', t=['Saunas y turcos', 'Saunas and steam rooms'], u='/saunas/', k='sauna turco vapor infrarrojo infrarrojos cabina barril estufa'),
        dict(id='membranas', t=['Membranas para piscinas', 'Pool membranes'], u='/', k='membrana membranas renolit impermeabilización renovación piscina', cat='membranas'),
        dict(id='ceramicas', t=['Porcelanato y mosaico para piscinas', 'Porcelain and mosaic for pools'], u='/', k='porcelanato mosaico vítreo reviglass piedra cerámica revestimiento enchape acabados', cat='ceramicas'),
        dict(id='servicio', t=['Servicio y mantenimiento', 'Service and maintenance'], u='/', k='mantenimiento servicio limpieza reparación planes piscina spa', cat='servicio'),
        dict(id='nosotros', t=['Nosotros', 'About us'], u='/nosotros/', k='quiénes somos empresa equipo historia medellín itagüí aquabruma'),
        dict(id='contacto', t=['Contacto y asesoría', 'Contact and advice'], u='/contacto/', k='contacto asesor asesoría whatsapp cotización correo teléfono ubicación cita consultoría')
    ]
    js = ('/*\n  ÍNDICE DEL BUSCADOR\n  Archivo generado por tools/build_search.py (datos del catálogo y texto de las fichas técnicas). No editar a mano.\n*/\n'
          'window.AQ_SEARCH = ' + json.dumps(dict(products=products, pages=pages), ensure_ascii=False, separators=(',', ':')) + ';\n')
    open('search-data.js', 'w', encoding='utf-8', newline='\n').write(js)
    print(len(products), 'productos;', sum(1 for p in products if p['text']), 'con texto de ficha;', len(js) // 1024, 'KB')


if __name__ == '__main__':
    main()
