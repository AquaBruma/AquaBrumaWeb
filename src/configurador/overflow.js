// Desbordante con rejilla (el agua pasa sobre la piedra del borde y cae a un canal perimetral)
// y nicho de escaleras para piscinas curvas.
import * as THREE from 'three';

export const LIP = 0.3;      // piedra mojada
export const GRATE = 0.24;   // rejilla
export const BAND = LIP + GRATE; // después de la rejilla sigue la terraza

// Franja a lo largo de una línea de puntos, entre dos desplazamientos hacia afuera, con esquinas en inglete.
// uv.x = metros reales a lo largo de cada tramo (las lamas quedan perpendiculares), uv.y = 0..1 a lo ancho.
export function band(points, closed, offA, offB, y) {
  const n = points.length, segs = closed ? n : n - 1;
  const normal = (i) => { const a = points[i], b = points[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [dz / l, -dx / l]; };
  const miter = (i) => {
    const list = [];
    if (closed || i > 0) list.push(normal((i - 1 + n) % n));
    if (closed || i < n - 1) list.push(normal(i % n));
    let x = list.reduce((s, v) => s + v[0], 0), z = list.reduce((s, v) => s + v[1], 0); const l = Math.hypot(x, z) || 1; x /= l; z /= l;
    const k = 1 / Math.max(0.45, x * list[0][0] + z * list[0][1]);
    return [x * k, z * k];
  };
  const pos = [], uv = [], nor = [], idx = [];
  let u = 0;
  for (let i = 0; i < segs; i++) {
    const j = (i + 1) % n, a = points[i], b = points[j], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
    if (len < 1e-4) continue;
    const t = [dx / len, dz / len], ma = miter(i), mb = miter(j), base = pos.length / 3;
    [[a, ma, offA, 0], [a, ma, offB, 1], [b, mb, offA, 0], [b, mb, offB, 1]].forEach(([p, m, off, v]) => {
      const x = p[0] + m[0] * off, z = p[1] + m[1] * off;
      pos.push(x, y, z); nor.push(0, 1, 0); uv.push(u + (x - a[0]) * t[0] + (z - a[1]) * t[1], v);
    });
    idx.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    u += len;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// textura de la rejilla: lamas transversales con ranura, del color de la piedra
export function grateTexture(color, aniso, url, onLoad) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d');
  const paint = (stone) => {
  g.fillStyle = '#20282c'; g.fillRect(0, 0, 128, 256);
  [0, 64].forEach((x) => {
    g.fillStyle = color; g.fillRect(x + 5, 6, 52, 244);
    if (stone) g.drawImage(stone, x ? 120 : 20, 4, 52, 244, x + 5, 6, 52, 244);
    g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(x + 5, 6, 6, 244);
    g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(x + 51, 6, 6, 244);
    g.fillStyle = '#1c2327'; g.fillRect(x + 22, 76, 18, 104);
  });
  };
  paint(null);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = aniso;
  t.repeat.set(1 / 0.072, 1);
  if (url) { const img = new Image(); img.onload = () => { paint(img); t.needsUpdate = true; if (onLoad) onLoad(); }; img.src = url; }
  return t;
}

// Agrega al contorno un saliente rectangular donde van las escaleras (piscinas curvas).
export function stairNiche(pts, at, width, run) {
  const n = pts.length, cum = [0];
  for (let i = 0; i < n; i++) { const b = pts[(i + 1) % n]; cum.push(cum[i] + Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1])); }
  const total = cum[n];
  let best = null;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((at.x - a[0]) * dx + (at.z - a[1]) * dz) / l2));
    const d = Math.hypot(at.x - a[0] - dx * t, at.z - a[1] - dz * t);
    if (!best || d < best.d) best = { d, s: cum[i] + Math.sqrt(l2) * t, x: a[0] + dx * t, z: a[1] + dz * t };
  }
  const half = Math.min(width, total / 4) / 2;
  const pointAt = (s) => {
    s = ((s % total) + total) % total;
    let i = 0; while (i < n - 1 && cum[i + 1] < s) i++;
    const a = pts[i], b = pts[(i + 1) % n], k = (s - cum[i]) / (cum[i + 1] - cum[i] || 1);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  };
  const p1 = pointAt(best.s - half), p2 = pointAt(best.s + half);
  const cx = p2[0] - p1[0], cz = p2[1] - p1[1], chord = Math.hypot(cx, cz) || 1;
  const t = [cx / chord, cz / chord], out = [t[1], -t[0]], mid = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
  const rel = (s) => (((s - (best.s + half)) % total) + total) % total; // distancia recorrida desde p2
  let base = 0;
  const keep = [];
  for (let i = 0; i < n; i++) {
    const r = rel(cum[i]);
    if (r > 0.34 && r < total - half * 2 - 0.34) keep.push({ r, p: pts[i] });
    else base = Math.max(base, (pts[i][0] - mid[0]) * out[0] + (pts[i][1] - mid[1]) * out[1]);
  }
  keep.sort((a, b) => a.r - b.r);
  const outer = base + run;
  const q1 = [p1[0] + out[0] * outer, p1[1] + out[1] * outer], q2 = [p2[0] + out[0] * outer, p2[1] + out[1] * outer];
  return {
    pts: [p2, ...keep.map((k) => k.p), p1, q1, q2],
    frame: { mid, out, width: chord, outer, anchor: { x: best.x, z: best.z } }
  };
}

// Contorno de la unión de varios rectángulos {x0, x1, z0, z1}: sin puntos repetidos ni dientes en las uniones
export function unionRects(rects) {
  const uniq = (list) => [...new Set(list.map((v) => Math.round(v * 1000) / 1000))].sort((a, b) => a - b);
  const xs = uniq(rects.flatMap((r) => [r.x0, r.x1])), zs = uniq(rects.flatMap((r) => [r.z0, r.z1]));
  const inside = (i, j) => {
    if (i < 0 || j < 0 || i >= xs.length - 1 || j >= zs.length - 1) return false;
    const x = (xs[i] + xs[i + 1]) / 2, z = (zs[j] + zs[j + 1]) / 2;
    return rects.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1);
  };
  const next = new Map(), add = (a, b) => { const k = a.join(); if (!next.has(k)) next.set(k, []); next.get(k).push(b); };
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < zs.length - 1; j++) {
    if (!inside(i, j)) continue;
    if (!inside(i, j - 1)) add([xs[i], zs[j]], [xs[i + 1], zs[j]]);
    if (!inside(i + 1, j)) add([xs[i + 1], zs[j]], [xs[i + 1], zs[j + 1]]);
    if (!inside(i, j + 1)) add([xs[i + 1], zs[j + 1]], [xs[i], zs[j + 1]]);
    if (!inside(i - 1, j)) add([xs[i], zs[j + 1]], [xs[i], zs[j]]);
  }
  const start = next.keys().next().value, out = [];
  let key = start;
  for (let guard = 0; guard < 500; guard++) {
    const list = next.get(key);
    if (!list || !list.length) break;
    const p = list.shift();
    out.push(p); key = p.join();
    if (key === start) break;
  }
  return out.filter((p, i) => {
    const a = out[(i - 1 + out.length) % out.length], b = out[(i + 1) % out.length];
    return Math.abs((p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0])) > 1e-6;
  });
}
