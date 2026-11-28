// Vegetación generada por código: hojas dibujadas en canvas y repartidas en "tarjetas" (árboles, setos, palmas, césped, flores).
import * as THREE from 'three';

export function seeded(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const cv = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

// Racimo de hojas sobre fondo transparente
function leafClusterTexture(colors, seed, { n = 85, len = 46, wid = 20 } = {}) {
  const S = 256, c = cv(S), g = c.getContext('2d'), R = seeded(seed);
  for (let i = 0; i < n; i++) {
    const a = R() * Math.PI * 2, r = Math.sqrt(R()) * (S * 0.5 - len * 0.7);
    const x = S / 2 + Math.cos(a) * r, y = S / 2 + Math.sin(a) * r, ang = a + (R() - 0.5) * 1.8, l = len * (0.7 + R() * 0.5), w = wid * (0.7 + R() * 0.5);
    g.save(); g.translate(x, y); g.rotate(ang);
    g.fillStyle = colors[(R() * colors.length) | 0];
    g.beginPath(); g.moveTo(-l / 2, 0); g.quadraticCurveTo(0, -w, l / 2, 0); g.quadraticCurveTo(0, w, -l / 2, 0); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-l / 2, 0); g.lineTo(l / 2, 0); g.stroke();
    g.restore();
  }
  return tex(c);
}

// Hoja de palma: nervio central y foliolos (u = largo de la hoja)
function frondTexture(seed) {
  const W = 512, H = 192, c = cv(W, H), g = c.getContext('2d'), R = seeded(seed);
  const greens = ['#2f6f2c', '#3c8434', '#4a9440', '#5aa348'];
  for (let x = 14; x < W - 8; x += 7) {
    const t = x / W, reach = H * 0.48 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.06)), 0.6);
    [-1, 1].forEach((side) => {
      const tx = x + 34 + R() * 22, ty = H / 2 + side * reach * (0.8 + R() * 0.25);
      g.fillStyle = greens[(R() * greens.length) | 0];
      g.beginPath(); g.moveTo(x - 4, H / 2); g.quadraticCurveTo(x + 20, H / 2 + side * reach * 0.65, tx, ty); g.quadraticCurveTo(x + 18, H / 2 + side * reach * 0.35, x + 7, H / 2); g.fill();
    });
  }
  g.strokeStyle = '#7c8c3a'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W - 10, H / 2); g.stroke();
  return tex(c);
}

// "Tarjetas" de hojas con normales hacia afuera del volumen: iluminación suave, como una copa real
function cardCloud(count, sample, size, seed) {
  const R = seeded(seed), pos = [], nor = [], uv = [], col = [], idx = [];
  const q = new THREE.Quaternion(), e = new THREE.Euler(), a = new THREE.Vector3(), b = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    const { p, n, shade } = sample(R);
    e.set(R() * Math.PI, R() * Math.PI, R() * Math.PI); q.setFromEuler(e);
    const s = size * (0.75 + R() * 0.5);
    a.set(s / 2, 0, 0).applyQuaternion(q); b.set(0, s / 2, 0).applyQuaternion(q);
    const base = pos.length / 3;
    [[-1, -1, 0, 0], [1, -1, 1, 0], [1, 1, 1, 1], [-1, 1, 0, 1]].forEach(([sa, sb, u, v]) => {
      pos.push(p.x + a.x * sa + b.x * sb, p.y + a.y * sa + b.y * sb, p.z + a.z * sa + b.z * sb);
      nor.push(n.x, n.y, n.z); uv.push(u, v); col.push(shade, shade, shade);
    });
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3, base, base + 2, base + 1, base, base + 3, base + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}
const ellipsoid = (cx, cy, cz, rx, ry, rz) => (R) => {
  const u = R() * 2 - 1, th = R() * Math.PI * 2, s = Math.sqrt(1 - u * u), rr = 0.55 + 0.45 * Math.pow(R(), 0.4);
  const n = new THREE.Vector3(s * Math.cos(th), u, s * Math.sin(th));
  return { p: new THREE.Vector3(cx + n.x * rx * rr, cy + n.y * ry * rr, cz + n.z * rz * rr), n: n.clone().setY(n.y + 0.35).normalize(), shade: 0.55 + 0.45 * ((n.y + 1) / 2) * rr + 0.12 * R() };
};
function merge(list) {
  const pos = [], nor = [], uv = [], col = [], idx = [];
  list.forEach((g) => {
    const base = pos.length / 3;
    pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...g.attributes.uv.array); col.push(...g.attributes.color.array);
    for (const i of g.index.array) idx.push(base + i);
    g.dispose();
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

export class Foliage {
  constructor(uni, mobile) {
    this.uni = uni; this.mobile = mobile; this.geo = new Map(); this.mat = new Map();
  }
  material(name) {
    if (this.mat.has(name)) return this.mat.get(name);
    const conf = {
      oak: () => leafClusterTexture(['#3f7a2e', '#548f36', '#6aa341', '#356a28', '#7fb04c'], 11),
      olive: () => leafClusterTexture(['#7d8f66', '#97a67f', '#65784f', '#a9b694'], 23, { n: 130, len: 38, wid: 11 }),
      pine: () => leafClusterTexture(['#2f5a2b', '#3f6e32', '#547f38', '#27491f'], 37, { n: 190, len: 44, wid: 6 }),
      hedge: () => leafClusterTexture(['#2c5a24', '#3d6e2c', '#4f8236', '#254d1f'], 41, { n: 150, len: 34, wid: 18 }),
      flower: () => leafClusterTexture(['#d6409f', '#e96bb5', '#b8308a', '#f28fc9'], 53, { n: 90, len: 30, wid: 22 }),
      white: () => leafClusterTexture(['#f4f1ea', '#e6e0f0', '#cfc6e8', '#ffffff'], 59, { n: 80, len: 28, wid: 20 }),
      frond: () => frondTexture(61)
    };
    const m = new THREE.MeshStandardMaterial({ map: conf[name](), alphaTest: 0.4, vertexColors: name !== 'frond', roughness: 0.78, metalness: 0, side: name === 'frond' ? THREE.DoubleSide : THREE.FrontSide });
    m.userData.shared = true;
    this.mat.set(name, m);
    return m;
  }
  plain(color, rough = 0.95) {
    const k = 'c' + color;
    if (!this.mat.has(k)) { const m = new THREE.MeshStandardMaterial({ color, roughness: rough }); m.userData.shared = true; this.mat.set(k, m); }
    return this.mat.get(k);
  }
  cached(key, build) { if (!this.geo.has(key)) { const g = build(); g.userData.shared = true; this.geo.set(key, g); } return this.geo.get(key); }
  mesh(geometry, material, cast = true) {
    const m = new THREE.Mesh(geometry, material); m.castShadow = cast; m.receiveShadow = true; m.userData.noAO = true; return m;
  }
  tube(points, r0, r1, seg = 14) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const g = new THREE.TubeGeometry(curve, seg, r0, 9, false), pos = g.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3();
    for (let i = 0; i <= seg; i++) {
      curve.getPointAt(i / seg, c); const k = 1 + (r1 / r0 - 1) * (i / seg);
      for (let j = 0; j <= 9; j++) { const n = i * 10 + j; v.fromBufferAttribute(pos, n).sub(c).multiplyScalar(k).add(c); pos.setXYZ(n, v.x, v.y, v.z); }
    }
    return g;
  }
  // Árbol: tronco con ramas y copa de racimos. kind: 'oak' | 'olive' | 'pine' | 'cypress'. Altura base ≈ 4 m.
  tree(kind, variant = 0) {
    const n = this.mobile ? 0.55 : 1;
    const bark = this.plain(kind === 'olive' ? '#7a6a55' : '#5d4632');
    const trunk = this.cached(`trunk:${kind}:${variant}`, () => {
      const R = seeded(100 + variant * 7);
      if (kind === 'pine') return this.tube([[0, 0, 0], [0.15 + R() * 0.2, 1.4, 0], [0.55, 2.6, R() * 0.3], [0.7, 3.5, 0.1]], 0.2, 0.07);
      if (kind === 'cypress') return this.tube([[0, 0, 0], [0, 0.8, 0]], 0.09, 0.07, 3);
      return this.tube([[0, 0, 0], [R() * 0.2 - 0.1, 0.9, R() * 0.2 - 0.1], [R() * 0.3 - 0.15, 1.9, R() * 0.3 - 0.15], [R() * 0.2 - 0.1, 2.7, 0]], kind === 'olive' ? 0.22 : 0.18, 0.06);
    });
    const branches = kind === 'cypress' ? [] : [0, 1, 2].map((i) => this.cached(`branch:${kind}:${variant}:${i}`, () => {
      const R = seeded(200 + variant * 11 + i), a = (i / 3) * Math.PI * 2 + R(), ox = kind === 'pine' ? 0.55 : 0, y = kind === 'pine' ? 2.6 : 1.7;
      return this.tube([[ox, y, 0], [ox + Math.cos(a) * 0.5, y + 0.5, Math.sin(a) * 0.5], [ox + Math.cos(a) * 1.05, y + 0.85, Math.sin(a) * 1.05]], 0.07, 0.025, 8);
    }));
    const crown = this.cached(`crown:${kind}:${variant}`, () => {
      const R = seeded(300 + variant * 13);
      if (kind === 'cypress') return cardCloud(Math.round(420 * n), (r) => { const t = r(), rad = 0.55 * Math.sin(Math.PI * Math.min(0.97, t * 0.85 + 0.12)), a = r() * Math.PI * 2, nn = new THREE.Vector3(Math.cos(a), 0.3, Math.sin(a)).normalize(); return { p: new THREE.Vector3(Math.cos(a) * rad * (0.7 + r() * 0.3), 0.35 + t * 4.2, Math.sin(a) * rad * (0.7 + r() * 0.3)), n: nn, shade: 0.55 + 0.35 * t + 0.1 * r() }; }, 0.34, 310 + variant);
      const clumps = kind === 'pine'
        ? [[0.7, 3.75, 0, 1.55, 0.55, 1.35], [-0.25, 3.4, 0.4, 0.95, 0.4, 0.9], [1.6, 3.45, -0.3, 1.0, 0.4, 0.9], [0.6, 4.1, 0.1, 0.9, 0.45, 0.85]]
        : [[0, 3.1, 0, 1.25, 1.0, 1.25], [0.85, 2.65, 0.3, 0.85, 0.7, 0.85], [-0.8, 2.75, -0.35, 0.9, 0.75, 0.9], [0.1, 2.6, -0.85, 0.8, 0.65, 0.8], [-0.2, 3.75, 0.3, 0.8, 0.65, 0.8]];
      return merge(clumps.map(([x, y, z, rx, ry, rz], i) => cardCloud(Math.round((kind === 'olive' ? 120 : 140) * n * rx), ellipsoid(x + (R() - 0.5) * 0.2, y, z, rx, ry, rz), kind === 'pine' ? 0.55 : 0.5, 320 + variant * 17 + i)));
    });
    const g = new THREE.Group();
    g.add(this.mesh(trunk, bark)); branches.forEach((b) => g.add(this.mesh(b, bark)));
    g.add(this.mesh(crown, this.material(kind === 'pine' || kind === 'cypress' ? 'pine' : kind)));
    return g;
  }
  bush(kind, radius = 0.45, variant = 0) {
    const geo = this.cached(`bush:${variant}`, () => cardCloud(this.mobile ? 55 : 95, ellipsoid(0, 0.7, 0, 1, 0.75, 1), 0.7, 400 + variant));
    const m = this.mesh(geo, this.material(kind)); m.scale.setScalar(radius); return m;
  }
  // Seto recto a lo largo de X, de longitud len
  hedge(len, h = 1.5, d = 0.7, seed = 1) {
    const g = new THREE.Group();
    const core = new THREE.Mesh(new THREE.BoxGeometry(len - 0.1, h - 0.15, d - 0.2), this.plain('#1f3a19', 1)); core.position.y = (h - 0.15) / 2; core.castShadow = true; g.add(core);
    const area = len * h * 2 + len * d;
    const cards = cardCloud(Math.min(2600, Math.round(area * (this.mobile ? 14 : 26))), (R) => {
      const f = R() * area; let p, nn;
      if (f < len * h) { p = new THREE.Vector3((R() - 0.5) * len, R() * h, d / 2); nn = new THREE.Vector3(0, 0.25, 1); }
      else if (f < len * h * 2) { p = new THREE.Vector3((R() - 0.5) * len, R() * h, -d / 2); nn = new THREE.Vector3(0, 0.25, -1); }
      else { p = new THREE.Vector3((R() - 0.5) * len, h, (R() - 0.5) * d); nn = new THREE.Vector3(0, 1, 0); }
      p.z += (R() - 0.5) * 0.12; p.y += (R() - 0.5) * 0.08;
      return { p, n: nn.normalize(), shade: 0.5 + 0.45 * (p.y / h) + 0.15 * R() };
    }, 0.26, 500 + seed);
    g.add(this.mesh(cards, this.material('hedge'), false));
    return g;
  }
  palm(s = 1, variant = 0) {
    const R = seeded(600 + variant), g = new THREE.Group();
    const lean = [(R() - 0.5) * 1.1, (R() - 0.5) * 1.1];
    const top = new THREE.Vector3(lean[0] * 0.9, 4.8, lean[1] * 0.9);
    const trunk = this.cached(`palmtrunk:${variant}`, () => this.tube([[0, 0, 0], [lean[0] * 0.15, 1.6, lean[1] * 0.15], [lean[0] * 0.5, 3.3, lean[1] * 0.5], [top.x, top.y, top.z]], 0.17, 0.1, 20));
    g.add(this.mesh(trunk, this.plain('#80684f')));
    for (let i = 0; i < 24; i++) {
      const ring = this.cached(`ring:${variant}:${i}`, () => new THREE.TorusGeometry(0.15 - i * 0.002, 0.018, 5, 12));
      const m = this.mesh(ring, this.plain('#6a543e'), false), t = (i + 0.5) / 24;
      m.position.set(lean[0] * 0.9 * t * t, 4.8 * t, lean[1] * 0.9 * t * t); m.rotation.x = Math.PI / 2; g.add(m);
    }
    const frond = this.cached(`frond:${variant}`, () => {
      const parts = [];
      const FR = seeded(700 + variant);
      for (let i = 0; i < 13; i++) {
        const a = (i / 13) * Math.PI * 2 + FR() * 0.35, len = 2.5 + FR() * 0.8, lift = 0.45 + FR() * 0.45, seg = 14, pos = [], uv = [], idx = [];
        for (let k = 0; k <= seg; k++) {
          const t = k / seg, w = 0.62;
          const px = Math.cos(a) * len * t, pz = Math.sin(a) * len * t, py = len * (lift * t - 0.9 * t * t) + 0.1;
          const sx = -Math.sin(a) * w, sz = Math.cos(a) * w;
          pos.push(px + sx, py - 0.18, pz + sz, px, py, pz, px - sx, py - 0.18, pz - sz);
          uv.push(t, 1, t, 0.5, t, 0);
          if (k > 0) { const q = (k - 1) * 3; idx.push(q, q + 1, q + 3, q + 1, q + 4, q + 3, q + 1, q + 2, q + 4, q + 2, q + 5, q + 4); }
        }
        const fg = new THREE.BufferGeometry();
        fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        fg.setAttribute('color', new THREE.Float32BufferAttribute(new Array(pos.length).fill(1), 3));
        fg.setIndex(idx); fg.computeVertexNormals(); parts.push(fg);
      }
      return merge(parts);
    });
    const crown = this.mesh(frond, this.material('frond')); crown.position.copy(top); g.add(crown);
    g.scale.setScalar(s);
    return g;
  }
  // Césped 3D: briznas instanciadas dentro del rectángulo, fuera de los huecos
  grass(rect, holes, density, seed = 9) {
    const blade = this.cached('blade', () => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([-0.011, 0, 0, 0.011, 0, 0, -0.007, 0.055, 0.008, 0.007, 0.055, 0.008, 0, 0.11, 0.03], 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0.25, 0, 1, 0.25, 0, 1, 0.25, 0, 1, 0.25, 0, 1, 0.25], 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute([0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 1.15, 1.15, 1.15], 3));
      g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
      return g;
    });
    if (!this.mat.has('blade')) {
      const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide, color: '#ffffff', envMapIntensity: 0.6 });
      m.userData.shared = true;
      const uni = this.uni;
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = uni.uTime;
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', `#include <begin_vertex>
float sway = sin(uTime*1.6 + instanceMatrix[3][0]*1.7 + instanceMatrix[3][2]*1.3) * 0.22;
transformed.x += sway * position.y * position.y * 4.0;`);
        // las briznas por las dos caras usan la misma normal hacia arriba (sin caras negras)
        sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
      };
      m.customProgramCacheKey = () => 'grass-blades';
      this.mat.set('blade', m);
    }
    const R = seeded(seed);
    const w = rect.x1 - rect.x0, d = rect.z1 - rect.z0;
    const max = this.mobile ? 14000 : 70000;
    const count = Math.min(max, Math.round(w * d * density));
    const mesh = new THREE.InstancedMesh(blade, this.mat.get('blade'), count);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
    let k = 0;
    for (let i = 0; i < count * 2 && k < count; i++) {
      p.set(rect.x0 + R() * w, -0.02, rect.z0 + R() * d);
      if (holes.some((h) => p.x > h.x0 - 0.03 && p.x < h.x1 + 0.03 && p.z > h.z0 - 0.03 && p.z < h.z1 + 0.03)) continue;
      e.set((R() - 0.5) * 0.5, R() * Math.PI * 2, (R() - 0.5) * 0.5); q.setFromEuler(e);
      const sc = 0.65 + R() * 0.75; s.set(1, sc, 1);
      m4.compose(p, q, s); mesh.setMatrixAt(k, m4);
      c.setHSL(0.25 + R() * 0.055, 0.48 + R() * 0.18, 0.22 + R() * 0.1); mesh.setColorAt(k, c);
      k++;
    }
    mesh.count = k; mesh.receiveShadow = true; mesh.castShadow = false; mesh.userData.noAO = true; mesh.userData.instanced = true; mesh.frustumCulled = false;
    return mesh;
  }
  dispose() {
    this.geo.forEach((g) => g.dispose());
    this.mat.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
    this.geo.clear(); this.mat.clear();
  }
}
