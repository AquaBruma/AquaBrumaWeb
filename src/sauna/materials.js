// Materiales de la sauna: madera con veta, nudos, juntas y ranuras (color + relieve), vidrio con reflejos y tela.
// Las imágenes se dibujan una sola vez por madera y se comparten entre escenas.
import * as THREE from 'three';

function rng(seed) { let s = (seed >>> 0) || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const css = (c, k = 1, a = 1) => `rgba(${Math.max(0, Math.min(255, c[0] * k)) | 0},${Math.max(0, Math.min(255, c[1] * k)) | 0},${Math.max(0, Math.min(255, c[2] * k)) | 0},${a})`;
const mixC = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const mk = (S) => { const c = document.createElement('canvas'); c.width = c.height = S; return c; };

const SET = new Map();

// Tablas machihembradas: 8 hileras por baldosa. Devuelve el color y el mapa de relieve (normales).
export function woodCanvases(base, seed, S = 1024) {
  const key = `${base}|${seed}|${S}`;
  if (SET.has(key)) return SET.get(key);
  const cv = mk(S), g = cv.getContext('2d'), hv = mk(S), hg = hv.getContext('2d');
  const R = rng(seed * 7919 + 13), bc = hex(base);
  const rows = 8, h = S / rows, TAU = Math.PI * 2;
  hg.fillStyle = '#c8c8c8'; hg.fillRect(0, 0, S, S);

  const wrap = (fn) => { fn(0); fn(-S); fn(S); };      // para que la baldosa se repita sin costuras en horizontal
  for (let r = 0; r < rows; r++) {
    const y0 = r * h;
    // tono de cada tabla: algo más clara u oscura, algo más rojiza o amarilla
    const tone = 0.86 + R() * 0.26;
    const warm = mixC(bc, [bc[0] * 1.08, bc[1] * 0.96, bc[2] * 0.84], R());
    g.fillStyle = css(warm, tone); g.fillRect(0, y0, S, h);
    // la tabla se ve ligeramente redondeada: más clara arriba y más oscura abajo
    const gr = g.createLinearGradient(0, y0, 0, y0 + h);
    gr.addColorStop(0, 'rgba(255,240,215,0.10)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(40,20,0,0.14)');
    g.fillStyle = gr; g.fillRect(0, y0, S, h);

    g.save(); g.beginPath(); g.rect(0, y0 + 2, S, h - 4); g.clip();
    hg.save(); hg.beginPath(); hg.rect(0, y0 + 2, S, h - 4); hg.clip();
    // veta larga: líneas finas que serpentean suavemente
    const lines = 46 + (R() * 22 | 0);
    for (let k = 0; k < lines; k++) {
      const y = y0 + 3 + R() * (h - 6), amp = 0.8 + R() * 3.2, n1 = 1 + (R() * 5 | 0), n2 = 6 + (R() * 9 | 0), ph = R() * TAU, ph2 = R() * TAU, a2 = 0.3 + R() * 1.2;
      const dark = R() > 0.38, al = 0.03 + R() * 0.09, lw = 0.5 + R() * 1.5;
      g.strokeStyle = dark ? `rgba(70,38,14,${al})` : `rgba(255,236,204,${al * 0.8})`; g.lineWidth = lw; g.beginPath();
      hg.strokeStyle = dark ? `rgba(20,20,20,${al * 2.2})` : `rgba(255,255,255,${al * 1.4})`; hg.lineWidth = lw; hg.beginPath();
      for (let x = 0; x <= S; x += 16) {
        const yy = y + amp * Math.sin(x / S * TAU * n1 + ph) + a2 * Math.sin(x / S * TAU * n2 + ph2);
        if (x === 0) { g.moveTo(x, yy); hg.moveTo(x, yy); } else { g.lineTo(x, yy); hg.lineTo(x, yy); }
      }
      g.stroke(); hg.stroke();
    }
    // figura en "llama" (corte tangencial): óvalos alargados concéntricos
    if (R() < 0.7) {
      const cx = R() * S, cy = y0 + h * (0.3 + R() * 0.4), rx0 = 140 + R() * 260;
      wrap((o) => {
        for (let j = 1; j <= 7; j++) {
          g.strokeStyle = `rgba(80,44,18,${0.05 + R() * 0.04})`; g.lineWidth = 0.8 + R() * 0.8; g.beginPath(); g.ellipse(cx + o, cy, rx0 * (0.6 + j * 0.12), 3 + j * 3.1, 0, 0, TAU); g.stroke();
          hg.strokeStyle = 'rgba(30,30,30,0.07)'; hg.lineWidth = 1; hg.beginPath(); hg.ellipse(cx + o, cy, rx0 * (0.6 + j * 0.12), 3 + j * 3.1, 0, 0, TAU); hg.stroke();
        }
      });
    }
    // nudos
    const knots = R() < 0.3 ? 1 : 0;
    for (let k = 0; k < knots; k++) {
      const cx = R() * S, cy = y0 + h * (0.28 + R() * 0.44), rx = 12 + R() * 20, ry = rx * (0.42 + R() * 0.14);
      wrap((o) => {
        const rg = g.createRadialGradient(cx + o, cy, 1, cx + o, cy, rx * 1.9);
        rg.addColorStop(0, 'rgba(70,36,14,0.72)'); rg.addColorStop(0.4, 'rgba(100,60,28,0.4)'); rg.addColorStop(1, 'rgba(120,80,40,0)');
        g.fillStyle = rg; g.beginPath(); g.ellipse(cx + o, cy, rx * 1.9, ry * 1.9, 0, 0, TAU); g.fill();
        for (let j = 1; j <= 4; j++) { g.strokeStyle = `rgba(40,18,6,${0.32 - j * 0.04})`; g.lineWidth = 1; g.beginPath(); g.ellipse(cx + o, cy, rx * j / 4, ry * j / 4, 0, 0, TAU); g.stroke(); }
        const hr = hg.createRadialGradient(cx + o, cy, 1, cx + o, cy, rx * 1.4);
        hr.addColorStop(0, 'rgba(80,80,80,0.9)'); hr.addColorStop(1, 'rgba(120,120,120,0)');
        hg.fillStyle = hr; hg.beginPath(); hg.ellipse(cx + o, cy, rx * 1.4, ry * 1.4, 0, 0, TAU); hg.fill();
      });
    }
    g.restore(); hg.restore();
    // junta de testa entre dos tablas de la misma hilera
    const jx = R() * S;
    g.fillStyle = 'rgba(30,14,4,0.55)'; g.fillRect(jx, y0 + 2, 1.8, h - 4); g.fillStyle = 'rgba(255,235,205,0.16)'; g.fillRect(jx + 1.8, y0 + 2, 1.2, h - 4);
    hg.fillStyle = '#303030'; hg.fillRect(jx, y0 + 2, 2.4, h - 4);
    // ranura entre hileras (machihembrado)
    const gg = g.createLinearGradient(0, y0 + h - 5, 0, y0 + h + 3);
    gg.addColorStop(0, 'rgba(30,14,4,0)'); gg.addColorStop(0.45, 'rgba(30,14,4,0.7)'); gg.addColorStop(1, 'rgba(30,14,4,0.1)');
    g.fillStyle = gg; g.fillRect(0, y0 + h - 5, S, 8);
    g.fillStyle = 'rgba(255,238,210,0.22)'; g.fillRect(0, y0 + 1, S, 1.6);
    hg.fillStyle = '#242424'; hg.fillRect(0, y0 + h - 3, S, 4); hg.fillStyle = '#e4e4e4'; hg.fillRect(0, y0 + 1, S, 1.5);
  }
  // un poco de ruido fino sobre todo para romper lo uniforme (tabla de ruido repetida: mucho más rápido que sortear por pixel)
  const img = g.getImageData(0, 0, S, S), d = img.data, N = rng(seed + 5), tab = new Int8Array(4099);
  for (let i = 0; i < tab.length; i++) tab[i] = ((N() - 0.5) * 9) | 0;
  for (let p = 0, k = 0; p < d.length; p += 4, k++) { const n = tab[(k * 7 + (k >> 9)) % 4099]; d[p] += n; d[p + 1] += n; d[p + 2] += n; }
  g.putImageData(img, 0, 0);

  // mapa de normales a partir del relieve
  const hd = hg.getImageData(0, 0, S, S).data, hgt = new Uint8Array(S * S);
  for (let p = 0, k = 0; k < S * S; p += 4, k++) hgt[k] = hd[p];
  const nv = mk(S), ng = nv.getContext('2d'), out = ng.createImageData(S, S), od = out.data, k2 = 2.6 / 255;
  for (let y = 0; y < S; y++) {
    const r0 = ((y + S - 1) % S) * S, r1 = y * S, r2 = ((y + 1) % S) * S;
    for (let x = 0; x < S; x++) {
      const xm = (x + S - 1) % S, xp = (x + 1) % S;
      const nx = -(hgt[r1 + xp] - hgt[r1 + xm]) * k2, ny = (hgt[r2 + x] - hgt[r0 + x]) * k2, inv = 1 / Math.sqrt(nx * nx + ny * ny + 1), o = (r1 + x) * 4;
      od[o] = (nx * inv * 0.5 + 0.5) * 255; od[o + 1] = (ny * inv * 0.5 + 0.5) * 255; od[o + 2] = (inv * 0.5 + 0.5) * 255; od[o + 3] = 255;
    }
  }
  ng.putImageData(out, 0, 0);
  const res = { color: cv, normal: nv };
  SET.set(key, res); return res;
}

// Las texturas se comparten entre escenas (la cabina también se arma dentro del simulador de piscinas)
const TEX = new Map();
export function woodTextures(base, seed, aniso, S = 1024) {
  const key = `${base}|${seed}|${aniso}|${S}`;
  if (!TEX.has(key)) {
    const c = woodCanvases(base, seed, S);
    const map = new THREE.CanvasTexture(c.color), normalMap = new THREE.CanvasTexture(c.normal);
    map.colorSpace = THREE.SRGBColorSpace;
    [map, normalMap].forEach((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; t.repeat.set(1.35, 1.35); });
    TEX.set(key, { map, normalMap });
  }
  return TEX.get(key);
}

// Vidrio con dos destellos en diagonal (se ve como un cristal real y no como un plástico liso)
let GLASS = null;
export function glassTexture() {
  if (GLASS) return GLASS;
  const S = 256, cv = mk(S), g = cv.getContext('2d');
  g.fillStyle = '#e4f1f3'; g.fillRect(0, 0, S, S);
  const band = (x, w, a) => { const gr = g.createLinearGradient(x - w, 0, x + w, S); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, S, S); };
  band(70, 34, 0.9); band(150, 14, 0.7); band(215, 40, 0.5);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; GLASS = t; return t;
}

// Fondo del cuarto: degradado suave, de pared clara a piso un poco más oscuro
export function backdropTexture(night) {
  const cv = mk(512), g = cv.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 512);
  if (night < 0.5) { gr.addColorStop(0, '#e9e5dd'); gr.addColorStop(0.55, '#d8d3c9'); gr.addColorStop(1, '#b9b3a8'); }
  else { gr.addColorStop(0, '#14161b'); gr.addColorStop(1, '#0a0b0e'); }
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Sombra suave bajo la cabina
export function contactTexture() {
  const S = 256, cv = mk(S), g = cv.getContext('2d');
  const gr = g.createRadialGradient(S / 2, S / 2, S * 0.18, S / 2, S / 2, S * 0.5);
  gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(0.6, 'rgba(0,0,0,0.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  return new THREE.CanvasTexture(cv);
}

// Piedras de sauna: icosaedros con vértices movidos para que parezcan rocas
const STONES = [];
export function stoneGeometry(i) {
  if (!STONES[i]) {
    const geo = new THREE.IcosahedronGeometry(1, 1), p = geo.attributes.position, R = rng(100 + i * 31);
    const seen = new Map();
    for (let v = 0; v < p.count; v++) {
      const k = `${p.getX(v).toFixed(3)},${p.getY(v).toFixed(3)},${p.getZ(v).toFixed(3)}`;
      if (!seen.has(k)) seen.set(k, 0.78 + R() * 0.38);
      const s = seen.get(k); p.setXYZ(v, p.getX(v) * s, p.getY(v) * s * 0.82, p.getZ(v) * s);
    }
    geo.computeVertexNormals(); geo.userData.shared = true; STONES[i] = geo;
  }
  return STONES[i];
}

export { rng };
