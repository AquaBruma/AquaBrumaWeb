#!/usr/bin/env python3
"""
Crea el zip para subir a Hostinger (public_html): Escritorio/aquabruma-sitio.zip
Incluye lo que está en git, menos el código fuente y los archivos de desarrollo.
Uso (después del commit):  python tools/make_zip.py
"""
import os, subprocess, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SKIP_DIRS = ('src/', '.claude/', 'tools/', 'fichas-tecnicas/pw/fabricante/')
SKIP_FILES = {'README.md', 'tailwind.config.js', '.gitignore', '.gitattributes', 'package.json', 'package-lock.json'}
OUT = os.path.join(os.path.dirname(ROOT), 'aquabruma-sitio.zip')

files = subprocess.run(['git', '-c', 'core.quotepath=false', 'ls-files'], capture_output=True).stdout.decode('utf-8').split('\n')
if os.path.exists(OUT):
    os.remove(OUT)
n = 0
with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in files:
        f = f.strip().strip('"')
        if not f or f.startswith(SKIP_DIRS) or f in SKIP_FILES or not os.path.isfile(f):
            continue
        z.write(f, f)
        n += 1
print(f'{OUT}: {n} archivos, {os.path.getsize(OUT) / 1048576:.1f} MB')
