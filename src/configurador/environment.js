// Entorno de la piscina: cuatro escenarios (casa, mar, jardín, montaña) con muebles, vegetación, luces y materiales fotográficos.
// Los materiales de img/env/ salen de Poly Haven (CC0) y se preparan con tools/build_env.py.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { flatGeometry, worldUV } from './geometry.js';
import { Foliage, seeded } from './foliage.js';
import { createSea } from './sky.js';
import { montana } from './mountain.js';
import { openRibbon, infinityEdges } from './features.js';

const BASE = '/img/env/';
const MODELS = ['sofa', 'comedor', 'farol', 'maceta', 'fogata', 'rocas'];
const SEA_Y = -11;
const col = (h) => new THREE.Color(h);

export class Environment {
  constructor(renderer, skyUniforms, uni, mobile, aniso) {
    this.renderer = renderer; this.skyU = skyUniforms; this.uni = uni; this.mobile = mobile; this.aniso = aniso;
    this.group = new THREE.Group();
    this.setRoot = new THREE.Group(); // tumbonas: se pueden arrastrar
    this.foliage = new Foliage(uni, mobile);
    this.assets = { tex: {}, models: {}, ibl: {}, sun: null, horizon: null };
    this.mats = {}; this.geos = {}; this.glows = []; this.flames = []; this.night = 0; this.sunset = 0;
    this.lights = [new THREE.PointLight('#ffa95a', 0, 9, 1.6), new THREE.PointLight('#ffc27a', 0, 11, 1.5), new THREE.PointLight('#ffc27a', 0, 11, 1.5)];
    this.lightRoot = new THREE.Group(); this.lights.forEach((l) => this.lightRoot.add(l));
    this.version = 0; this.disposed = false;
  }

  // ---------- carga de materiales ----------
  load(onChange, onDone) {
    let left = 0, timer = null;
    // armar el escenario cuesta: se hace al llegar todo (o cada 3,5 s si la conexión es lenta)
    const apply = () => { clearTimeout(timer); timer = null; this.version++; if (!this.disposed) onChange(); };
    const track = (p) => {
      left++;
      p.then(() => { if (!timer) timer = setTimeout(apply, 3500); }).catch((e) => console.warn('entorno:', e && e.message))
        .finally(() => { left--; if (!left) { apply(); if (onDone) onDone(); } });
    };
    const tl = new THREE.TextureLoader();
    const tex = (name, file, srgb) => tl.loadAsync(BASE + file).then((t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = this.aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      this.assets.tex[name] = t;
    });
    ['deck', 'grass', 'stone'].forEach((n) => { track(tex(n + 'Diff', n + '-diff.jpg', true)); track(tex(n + 'Nor', n + '-nor.jpg')); track(tex(n + 'Rough', n + '-rough.jpg')); });
    ['day', 'dusk'].forEach((n) => {
      track(tl.loadAsync(`${BASE}sky-${n}.jpg`).then((t) => {
        t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping;
        const u = n === 'day' ? 'uDay' : 'uDusk';
        this.skyU[u + 'Map'].value = t; this.skyU[n === 'day' ? 'uHasDay' : 'uHasDusk'].value = 1;
      }));
      track(new HDRLoader().loadAsync(`${BASE}ibl-${n}.hdr`).then((t) => {
        t.mapping = THREE.EquirectangularReflectionMapping;
        const pm = new THREE.PMREMGenerator(this.renderer); this.assets.ibl[n] = pm.fromEquirectangular(t).texture; pm.dispose(); t.dispose();
      }));
    });
    track(fetch(BASE + 'env.json').then((r) => r.json()).then((j) => { this.assets.sun = j; }));
    const gl = new GLTFLoader();
    MODELS.forEach((n) => track(gl.loadAsync(`${BASE}${n}.glb`).then((g) => {
      g.scene.traverse((o) => {
        if (!o.isMesh) return;
        o.geometry.userData.shared = true; o.material.userData.shared = true;
        o.castShadow = true; o.receiveShadow = true;
        if (o.material.map) o.material.map.anisotropy = this.aniso;
        if (o.material.transparent) { o.material.depthWrite = false; o.material.opacity = 0.35; o.castShadow = false; o.userData.noAO = true; }
      });
      this.assets.models[n] = g.scene;
    })));
  }

  model(name, x, y, z, rot = 0, scale = 1) {
    if (this.blocked(x, z, 0.6)) return true;
    const src = this.assets.models[name]; if (!src) return null;
    const m = src.clone(true);
    // centra el modelo sobre su base
    if (!src.userData.box) src.userData.box = new THREE.Box3().setFromObject(src);
    const b = src.userData.box, c = b.getCenter(new THREE.Vector3());
    m.position.set(-c.x, -b.min.y, -c.z);
    const g = new THREE.Group(); g.add(m); g.position.set(x, y, z); g.rotation.y = rot; g.scale.setScalar(scale);
    this.group.add(g);
    return g;
  }
  rock(i, x, y, z, s, rot = 0) {
    if (y > -0.6 && this.blocked(x, z, s * 0.7)) return null;
    const src = this.assets.models.rocas;
    let m;
    if (src) {
      if (!this.rocks) { this.rocks = []; src.traverse((o) => { if (o.isMesh) this.rocks.push(o); }); }
      const r = this.rocks[i % this.rocks.length];
      m = new THREE.Mesh(r.geometry, r.material);
    } else {
      m = new THREE.Mesh(this.geo('rockph', () => new THREE.DodecahedronGeometry(0.6, 1)), this.mat('rockph', { color: '#8b8478', roughness: 1 }));
    }
    m.position.set(x, y, z); m.rotation.y = rot; m.scale.setScalar(s); m.castShadow = true; m.receiveShadow = true; this.group.add(m);
    return m;
  }

  // ---------- materiales y geometrías compartidos ----------
  mat(name, props) {
    if (!this.mats[name]) { const m = new THREE.MeshStandardMaterial(props); m.userData.shared = true; this.mats[name] = m; }
    return this.mats[name];
  }
  geo(name, build) { if (!this.geos[name]) { const g = build(); g.userData.shared = true; this.geos[name] = g; } return this.geos[name]; }
  tinted(name, kind, target, scale, extra = {}) {
    const t = this.assets.tex;
    if (!t[kind + 'Diff']) return this.mat(`${name}:ph`, { color: target, roughness: 0.8, ...extra });
    const key = `${name}:tex`;
    if (!this.mats[key]) {
      const map = t[kind + 'Diff'];
      if (!map.userData.avg) {
        const c = document.createElement('canvas'); c.width = c.height = 16; const g = c.getContext('2d'); g.drawImage(map.image, 0, 0, 16, 16);
        const d = g.getImageData(0, 0, 16, 16).data, a = [0, 0, 0];
        for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) a[k] += d[i + k] / 255;
        map.userData.avg = new THREE.Color().setRGB(a[0] / 256, a[1] / 256, a[2] / 256, THREE.SRGBColorSpace);
      }
      const av = map.userData.avg, tc = col(target);
      const color = new THREE.Color(Math.min(4, tc.r / Math.max(0.02, av.r)), Math.min(4, tc.g / Math.max(0.02, av.g)), Math.min(4, tc.b / Math.max(0.02, av.b)));
      const rep = (tx) => { if (!tx) return null; const k = tx.clone(); k.repeat.set(1 / scale, 1 / scale); k.needsUpdate = true; return k; };
      const m = new THREE.MeshStandardMaterial({ map: rep(map), normalMap: rep(t[kind + 'Nor']), roughnessMap: rep(t[kind + 'Rough']), color, roughness: 1, metalness: 0, side: THREE.DoubleSide, ...extra });
      m.userData.shared = true; this.mats[key] = m;
    }
    return this.mats[key];
  }
  // terraza de madera fotográfica (los demás pisos usan las texturas del catálogo)
  deckMaterial(item) {
    if (item.pattern !== 'wood' || !this.assets.tex.deckDiff) return null;
    return this.tinted('deck-' + item.id, 'deck', item.c, 1.7, { envMapIntensity: 0.6 });
  }
  // contorno exterior de la terraza (en el escenario de mar la terraza llega hasta la baranda)
  deckRect(env, d, infinity) {
    if (env === 'mar') return { x0: d.x0 - (infinity ? 3.2 : 1.6), x1: d.x1 + 26, z0: d.z0 - 2.4, z1: d.z1 + 26 };
    if (env === 'montana') return { x0: d.x0 - 0.5, x1: d.x1, z0: d.z0 + 0.7, z1: d.z1 + 1.3 };
    // con borde desbordante hace falta terraza más amplia del lado cercano
    if (infinity) return { x0: d.x0 - 0.5, x1: d.x1, z0: d.z0, z1: d.z1 + 1.0 };
    return d;
  }
  // no se ponen cosas flotando sobre el desnivel del borde desbordante
  blocked(x, z, r = 0.35) {
    const c = this.cut;
    return !!c && x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r && !(c.deck && x < c.deck.x + 0.05 && z > c.deck.z - 0.05);
  }
  // jardín hundido junto al borde desbordante (casa y jardín)
  excavate(deck, { pool, shape }) {
    const c = this.cut, M = this.common(), LOW = -1.45;
    const L = pool.maxX - pool.minX, W = pool.maxZ - pool.minZ, e = infinityEdges(shape, L, W), hx = pool.maxX, hz = pool.maxZ;
    const floor = this.assets.tex.grassDiff ? this.tinted('lawn', 'grass', '#4f6e2c', 2.6, { envMapIntensity: 0.5 }) : this.mat('lawn:ph', { color: '#4f6e2c', roughness: 1, side: THREE.DoubleSide });
    const lx = c.x0;
    this.add(flatGeometry([[lx, c.z0], [c.x1, c.z0], [c.x1, deck.z1], [hx, deck.z1], [hx, -hz], [lx, -hz]], null, LOW), floor, 0, 0, 0, { cast: false });
    const wall = this.mat('retaining', { color: '#bdb8ac', roughness: 0.97, side: THREE.DoubleSide });
    const rim = [[lx, -hz - 0.01], [lx, c.z0], [c.x1, c.z0], [c.x1, deck.z1], [hx, deck.z1], [hx, e.zEnd + 0.01 + (this.wrap || 0)]];
    this.add(openRibbon(rim, 0, 0, -0.025, LOW - 0.05), wall, 0, 0, 0, { cast: false });
    const cap = this.tinted('slab', 'stone', '#cfc8ba', 1.8);
    [[c.z0, -hx, c.x1], [deck.z1, hx, c.x1]].forEach(([z, a, b]) => this.box(b - a + 0.2, 0.07, 0.2, cap, (a + b) / 2, 0.0, z, { cast: false }));
    this.box(0.2, 0.07, deck.z1 - c.z0, cap, c.x1, 0.0, (c.z0 + deck.z1) / 2, { cast: false });
    // césped y plantas en el nivel bajo
    const low = (rect, seed) => { const m = this.foliage.grass(rect, [], 120, seed); m.position.y = LOW + 0.03; this.group.add(m); };
    low({ x0: hx + 1.05, x1: c.x1 - 0.1, z0: c.z0 + 0.1, z1: deck.z1 - 0.1 }, 21);
    low({ x0: -hx + 0.1, x1: hx + 1.05, z0: c.z0 + 0.1, z1: -hz - 1.05 }, 22);
    const R = seeded(51), keep = this.cut; this.cut = null;
    for (let i = 0; i < Math.round(L / 0.8); i++) this.bush(i % 4 === 0 ? 'flower' : i % 2 ? 'hedge' : 'olive', -hx + 0.5 + i * 0.8, c.z0 + 0.55, 0.28 + R() * 0.22, i, LOW);
    for (let i = 0; i < Math.round((deck.z1 - c.z0) / 0.85); i++) this.bush(i % 3 === 0 ? 'white' : i % 2 ? 'olive' : 'hedge', c.x1 - 0.55, c.z0 + 0.8 + i * 0.85, 0.26 + R() * 0.2, i, LOW);
    for (let i = 0; i < 4; i++) this.rock(i, hx + 1.6 + R() * 0.9, LOW, hz - 0.5 - i * 1.1, 0.2 + R() * 0.14, i);
    this.cut = keep;
  }

  // ---------- piezas ----------
  add(geometry, material, x, y, z, { cast = true, recv = true, rx = 0, ry = 0, rz = 0, parent = null } = {}) {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = cast; m.receiveShadow = recv;
    if (material.transparent) { m.userData.noAO = true; m.castShadow = false; } else m.userData.merge = true;
    (parent || this.group).add(m);
    return m;
  }
  box(w, h, d, material, x, y, z, o) { return this.add(new THREE.BoxGeometry(w, h, d), material, x, y, z, o); }
  soft(w, h, d, material, x, y, z, o = {}) { return this.add(new RoundedBoxGeometry(w, h, d, 3, Math.min(0.07, h * 0.45, w * 0.45, d * 0.45)), material, x, y, z, o); }
  cyl(r0, r1, h, material, x, y, z, o) { return this.add(new THREE.CylinderGeometry(r0, r1, h, 20), material, x, y, z, o); }
  sub(x, y, z, ry = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; this.group.add(g); return g; }
  glow(name, color, day, night) {
    const m = this.mat('glow-' + name, { color: '#fff6e6', emissive: color, emissiveIntensity: day, roughness: 0.6 });
    if (!this.glows.some((g) => g.m === m)) this.glows.push({ m, day, night });
    return m;
  }
  common() {
    return {
      white: this.mat('white', { color: '#f1eee8', roughness: 0.82 }),
      cream: this.mat('cream', { color: '#e8e0cf', roughness: 0.95 }),
      teal: this.mat('teal', { color: '#1aa7a4', roughness: 0.95 }),
      coral: this.mat('coral', { color: '#b5246a', roughness: 0.95 }),
      grey: this.mat('grey', { color: '#8d8c88', roughness: 0.95 }),
      dark: this.mat('dark', { color: '#2c3136', roughness: 0.5, metalness: 0.55 }),
      chrome: this.mat('chrome', { color: '#cfd4d8', roughness: 0.22, metalness: 1 }),
      glass: this.mat('glass', { color: '#bfe0ea', roughness: 0.03, metalness: 0.3, transparent: true, opacity: 0.16, envMapIntensity: 2, depthWrite: false, side: THREE.DoubleSide }),
      curtain: this.mat('curtain', { color: '#fbf8f1', roughness: 1, transparent: true, opacity: 0.78, side: THREE.DoubleSide }),
      wood: this.tinted('furnwood', 'deck', '#9a6a41', 1.4),
      lightwood: this.tinted('furnwood2', 'deck', '#c29a6c', 1.4),
      stone: this.tinted('walls', 'stone', '#b9ab95', 2.2),
      stucco: this.mat('stucco', { color: '#e9e2d4', roughness: 0.96 })
    };
  }

  lounger(x, z, ry, towel) {
    if (this.blocked(x, z, 1.0)) return;
    const M = this.common(), g = this.sub(x, 0, z, ry), o = { parent: g };
    this.soft(0.74, 0.09, 1.95, M.lightwood, 0, 0.26, 0, o);
    [[-0.3, 0.82], [0.3, 0.82], [-0.3, -0.82], [0.3, -0.82]].forEach(([a, b]) => this.box(0.06, 0.24, 0.07, M.lightwood, a, 0.12, b, o));
    this.soft(0.68, 0.13, 1.3, M.cream, 0, 0.37, 0.3, o);
    this.soft(0.68, 0.13, 0.78, M.cream, 0, 0.55, -0.66, { parent: g, rx: 0.55 });
    this.soft(0.46, 0.14, 0.26, M.white, 0, 0.72, -0.86, { parent: g, rx: 0.55 });
    if (towel) this.soft(0.72, 0.035, 0.55, M[towel], 0, 0.45, 0.5, o);
  }
  parasol(x, z) {
    if (this.blocked(x, z, 0.8)) return;
    const M = this.common();
    this.cyl(0.035, 0.035, 2.4, M.chrome, x, 1.2, z);
    this.cyl(0.02, 0.05, 0.1, M.chrome, x, 2.61, z);
    this.cyl(0.28, 0.32, 0.07, M.dark, x, 0.035, z);
    const canopy = this.mat('canopy', { color: '#f4efe4', roughness: 0.92, side: THREE.DoubleSide });
    this.add(new THREE.ConeGeometry(1.35, 0.38, 8, 1, true), canopy, x, 2.38, z);
    this.add(new THREE.CylinderGeometry(1.35, 1.35, 0.13, 8, 1, true), canopy, x, 2.13, z);
  }
  sideTable(x, z) {
    if (this.blocked(x, z)) return;
    const M = this.common();
    this.cyl(0.24, 0.24, 0.03, M.lightwood, x, 0.46, z); this.cyl(0.03, 0.03, 0.45, M.dark, x, 0.23, z); this.cyl(0.15, 0.17, 0.02, M.dark, x, 0.01, z);
    const juice = this.mat('juice', { color: '#ff9a2e', roughness: 0.25, transparent: true, opacity: 0.88 });
    this.cyl(0.032, 0.026, 0.12, juice, x - 0.07, 0.535, z + 0.03); this.cyl(0.032, 0.026, 0.12, juice, x + 0.08, 0.535, z - 0.05);
  }
  pouf(x, z, color, r = 0.3) {
    if (this.blocked(x, z, r)) return null;
    const M = this.common();
    const g = this.geo('pouf', () => { const pts = [[0, 0], [0.86, 0], [1, 0.14], [1.05, 0.55], [0.96, 1.0], [0.72, 1.18], [0, 1.22]].map(([a, b]) => new THREE.Vector2(a, b)); return new THREE.LatheGeometry(pts, 28); });
    const m = this.add(g, M[color], x, 0, z); m.scale.set(r, r * 0.95, r);
    return m;
  }
  lanternCube(x, z, s = 0.42, y = 0) {
    if (this.blocked(x, z, s)) return;
    if (!this.mats.lattice) {
      const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
      g.fillStyle = '#f2efe8'; g.fillRect(0, 0, 128, 128); g.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.save(); g.translate(16 + i * 32, 16 + j * 32); g.rotate(Math.PI / 4); g.fillRect(-9, -9, 18, 18); g.restore(); }
      for (let i = 1; i < 4; i++) for (let j = 1; j < 4; j++) { g.beginPath(); g.arc(i * 32, j * 32, 6, 0, 7); g.fill(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      this.mats.lattice = new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, roughness: 0.7, side: THREE.DoubleSide }); this.mats.lattice.userData.shared = true;
    }
    const m = this.box(s, s * 1.15, s, this.mats.lattice, x, y + s * 0.575, z, { ry: 0.4 }); m.userData.noAO = true;
    this.cyl(s * 0.17, s * 0.17, s * 0.5, this.glow('candle', '#ffb15e', 0.15, 3.2), x, y + s * 0.3, z, { cast: false });
  }
  farol(x, z, s = 2.1, y = 0) {
    if (this.blocked(x, z)) return;
    const f = this.model('farol', x, y, z, x * 3, s);
    if (f) this.add(this.geo('flamebulb', () => new THREE.SphereGeometry(0.018, 8, 6)), this.glow('farol', '#ff9c3a', 0.0, 9), x, y + 0.11 * s, z, { cast: false });
  }
  pot(x, z, s = 3.4, y = 0) {
    if (this.blocked(x, z)) return;
    this.model('maceta', x, y, z, x * 2, s); }
  planter(x, z, kind, seed) {
    if (this.blocked(x, z, 0.4)) return;
    const M = this.common();
    this.cyl(0.33, 0.25, 0.6, M.stucco, x, 0.3, z);
    const b = this.foliage.bush(kind, 0.42, seed % 3); b.position.set(x, 0.28, z); this.group.add(b);
  }
  tree(kind, x, z, s, v = 0, y = 0) { const t = this.foliage.tree(kind, v % 3); t.position.set(x, y, z); t.scale.setScalar(s); t.rotation.y = x * 1.7 + z; this.group.add(t); return t; }
  palm(x, z, s, v) { const p = this.foliage.palm(s, v % 3); p.position.set(x, 0, z); p.rotation.y = x + z * 2; this.group.add(p); }
  bush(kind, x, z, r, v = 0, y = 0) {
    if (y > -0.6 && this.blocked(x, z, r)) return;
    const b = this.foliage.bush(kind, r, v % 3); b.position.set(x, y - r * 0.18, z); this.group.add(b); }
  hedge(x, z, len, h, ry = 0, seed = 1) { const g = this.foliage.hedge(len, h, 0.75, seed); g.position.set(x, 0, z); g.rotation.y = ry; this.group.add(g); }
  flowerBed(x, z, len, ry = 0, seed = 1) {
    const R = seeded(seed), cs = Math.cos(ry), sn = Math.sin(ry), n = Math.round(len / 0.38);
    for (let i = 0; i < n; i++) {
      const a = (i / n - 0.5) * len, jz = (R() - 0.5) * 0.3, kind = R() < 0.4 ? 'flower' : R() < 0.5 ? 'white' : 'hedge';
      this.bush(kind, x + cs * a + sn * jz, z - sn * a + cs * jz, 0.2 + R() * 0.14, i);
    }
  }
  bollard(x, z) {
    if (this.blocked(x, z, 0.1)) return;
    const M = this.common();
    this.cyl(0.035, 0.035, 0.34, M.dark, x, 0.17, z);
    this.cyl(0.05, 0.05, 0.05, this.glow('bollard', '#ffd9a0', 0, 5), x, 0.36, z, { cast: false });
    this.cyl(0.075, 0.075, 0.02, M.dark, x, 0.4, z);
  }
  flame(x, y, z, s) {
    if (this.blocked(x, z, 0.3)) return;
    if (!this.mats.flame) {
      const c = document.createElement('canvas'); c.width = 128; c.height = 192; const g = c.getContext('2d');
      const grad = g.createRadialGradient(64, 150, 4, 64, 130, 90);
      grad.addColorStop(0, 'rgba(255,248,200,1)'); grad.addColorStop(0.3, 'rgba(255,180,50,0.95)'); grad.addColorStop(0.7, 'rgba(240,80,10,0.55)'); grad.addColorStop(1, 'rgba(200,40,0,0)');
      g.fillStyle = grad; g.beginPath(); g.moveTo(64, 6); g.bezierCurveTo(88, 60, 118, 100, 106, 146); g.bezierCurveTo(96, 188, 32, 188, 22, 146); g.bezierCurveTo(10, 100, 48, 74, 64, 6); g.fill();
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      this.mats.flame = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, color: new THREE.Color(2.4, 2.1, 1.8) });
      this.mats.flame.userData.shared = true;
    }
    const g = this.sub(x, y, z);
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(this.geo('flameplane', () => new THREE.PlaneGeometry(1, 1.5).translate(0, 0.75, 0)), this.mats.flame); m.rotation.y = i * Math.PI / 3; m.userData.noAO = true; g.add(m); }
    g.scale.setScalar(s); g.userData.base = s; this.flames.push(g);
  }
  fireTable(x, z, ry) {
    if (this.blocked(x, z, 0.8)) return;
    const M = this.common(), g = this.sub(x, 0, z, ry), o = { parent: g };
    this.box(0.46, 0.08, 1.35, M.white, 0, 0.04, 0, o); this.box(0.46, 0.06, 1.35, M.white, 0, 0.74, 0, o);
    this.box(0.46, 0.7, 0.08, M.white, 0, 0.39, 0.635, o); this.box(0.46, 0.7, 0.08, M.white, 0, 0.39, -0.635, o);
    this.box(0.3, 0.2, 0.9, M.dark, 0, 0.18, 0, o);
    this.box(0.012, 0.32, 1.19, M.glass, 0.2, 0.43, 0, o);
    const p = new THREE.Vector3();
    [-0.3, 0, 0.3].forEach((k) => { p.set(0, 0, k).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); this.flame(x + p.x, 0.28, z + p.z, 0.2); });
  }
  sofaSet(x, z, ry, rug = true) {
    if (this.blocked(x, z, 1.4)) return;
    const M = this.common();
    if (rug) { const r = this.box(2.9, 0.015, 2.3, this.mat('rug', { color: '#9a8d7a', roughness: 1 }), x, 0.008, z, { ry, cast: false }); r.receiveShadow = true; }
    const off = (dx, dz) => { const v = new THREE.Vector3(dx, 0, dz).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); return [x + v.x, z + v.z]; };
    const [sx, sz] = off(0, -0.62);
    if (!this.model('sofa', sx, 0.015, sz, ry, 1.15)) this.soft(2.1, 0.45, 0.85, M.cream, sx, 0.26, sz, { ry });
    const [c1x, c1z] = off(-0.62, -0.62); this.soft(0.38, 0.34, 0.14, M.teal, c1x, 0.6, c1z, { ry });
    const [c2x, c2z] = off(0.62, -0.62); this.soft(0.38, 0.34, 0.14, M.coral, c2x, 0.6, c2z, { ry });
    const [tx, tz] = off(0, 0.35);
    this.soft(1.05, 0.06, 0.62, M.lightwood, tx, 0.34, tz, { ry }); this.box(0.9, 0.3, 0.48, M.dark, tx, 0.16, tz, { ry });
    this.lanternCube(tx, tz, 0.17, 0.37);
    const [px, pz] = off(1.15, 0.45); this.pouf(px, pz, 'coral', 0.28);
  }
  daybed(x, z, ry) {
    const M = this.common(), g = this.sub(x, 0, z, ry), o = { parent: g };
    [[-1.05, -0.85], [1.05, -0.85], [-1.05, 0.85], [1.05, 0.85]].forEach(([a, b]) => this.box(0.09, 2.15, 0.09, M.white, a, 1.075, b, o));
    [-0.85, 0.85].forEach((b) => this.box(2.2, 0.09, 0.09, M.white, 0, 2.17, b, o));
    for (let i = 0; i < 11; i++) this.box(0.09, 0.04, 1.8, M.white, -1.0 + i * 0.2, 2.24, 0, o);
    this.soft(2.1, 0.28, 1.7, M.white, 0, 0.2, 0, o);
    this.soft(1.98, 0.17, 1.58, M.cream, 0, 0.42, 0, o);
    [-0.45, 0.45].forEach((a, i) => this.soft(0.62, 0.36, 0.2, M[i ? 'teal' : 'white'], a, 0.66, -0.62, { parent: g, rx: -0.2 }));
    this.soft(0.6, 0.04, 1.62, M.teal, 0.68, 0.53, 0, o);
    // cortinas recogidas en los postes traseros
    [-1.05, 1.05].forEach((a) => {
      const geo = new THREE.PlaneGeometry(0.5, 2.0, 24, 12), pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) { const u = pos.getX(i), v = pos.getY(i), pinch = 0.45 + 0.55 * Math.min(1, Math.abs(v + 0.2) * 1.1); pos.setXYZ(i, u * pinch, v, Math.sin(u * 38) * 0.035); }
      geo.computeVertexNormals();
      this.add(geo, M.curtain, a, 1.12, -0.86, { parent: g });
    });
  }
  pergola(x, z, w, d, h, ry, { flowers = false, curtains = false, lights = true } = {}) {
    const M = this.common(), g = this.sub(x, 0, z, ry), o = { parent: g };
    [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]].forEach(([a, b]) => this.box(0.13, h, 0.13, M.wood, a, h / 2, b, o));
    [-d / 2, d / 2].forEach((b) => this.box(w + 0.35, 0.16, 0.09, M.wood, 0, h + 0.02, b, o));
    const n = Math.round(w / 0.28);
    for (let i = 0; i <= n; i++) this.box(0.07, 0.1, d + 0.4, M.wood, -w / 2 + (i * w) / n, h + 0.15, 0, o);
    if (curtains) [[-w / 2, d / 2], [w / 2, d / 2], [-w / 2, -d / 2]].forEach(([a, b]) => {
      const geo = new THREE.PlaneGeometry(0.46, h - 0.15, 20, 10), pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) { const u = pos.getX(i), v = pos.getY(i), pinch = 0.4 + 0.6 * Math.min(1, Math.abs(v + 0.15)); pos.setXYZ(i, u * pinch, v, Math.sin(u * 42) * 0.04); }
      geo.computeVertexNormals(); this.add(geo, M.curtain, a, (h - 0.15) / 2 + 0.05, b + 0.1, o);
    });
    const V = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    if (flowers) for (let i = 0; i < 22; i++) { const R = seeded(900 + i); V.set((R() - 0.5) * w, 0, R() < 0.6 ? -d / 2 + R() * 0.4 : (R() - 0.5) * d).applyAxisAngle(up, ry); this.bush(R() < 0.75 ? 'flower' : 'hedge', x + V.x, z + V.z, 0.22 + R() * 0.16, i, h + 0.05); }
    if (lights) {
      const bulb = this.glow('string', '#ffcf86', 0.05, 6), geo = this.geo('bulb', () => new THREE.SphereGeometry(0.028, 8, 6));
      for (let i = 0; i <= 14; i++) { const t = i / 14; V.set(-w / 2 + t * w, h - 0.12 - Math.sin(t * Math.PI) * 0.18, d / 2).applyAxisAngle(up, ry); this.add(geo, bulb, x + V.x, V.y, z + V.z, { cast: false }); }
    }
  }
  dining(x, z, ry) {
    if (this.model('comedor', x, 0, z, ry, 1.15)) return;
    this.cyl(0.45, 0.45, 0.05, this.common().lightwood, x, 0.72, z);
  }
  rail(x0, z0, x1, z1) {
    const M = this.common(), len = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), n = Math.max(1, Math.round(len / 1.6));
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; this.box(len / n - 0.05, 0.95, 0.018, M.glass, x0 + (x1 - x0) * t, 0.55, z0 + (z1 - z0) * t, { ry: a }); }
    for (let i = 0; i <= n; i++) { const t = i / n; this.box(0.045, 1.06, 0.045, M.chrome, x0 + (x1 - x0) * t, 0.53, z0 + (z1 - z0) * t, { ry: a }); }
    this.box(len, 0.035, 0.06, M.chrome, (x0 + x1) / 2, 1.07, (z0 + z1) / 2, { ry: a });
  }

  lawn(deck) {
    const t = this.assets.tex;
    const m = t.grassDiff ? this.tinted('lawn', 'grass', '#4f6e2c', 2.6, { envMapIntensity: 0.5 }) : this.mat('lawn:ph', { color: '#4f6e2c', roughness: 1, side: THREE.DoubleSide });
    const c = this.cut;
    const hole = c
      ? [[deck.x0, deck.z0], [c.x0, deck.z0], [c.x0, c.z0], [c.x1, c.z0], [c.x1, deck.z1], [deck.x0, deck.z1]]
      : [[deck.x0, deck.z0], [deck.x1, deck.z0], [deck.x1, deck.z1], [deck.x0, deck.z1]];
    this.add(flatGeometry([[-170, -170], [170, -170], [170, 170], [-170, 170]], [hole], -0.03), m, 0, 0, 0, { cast: false });
    // canto de la terraza (con borde desbordante lo reemplaza el muro)
    if (c) return;
    const M = this.common(), w = deck.x1 - deck.x0, d = deck.z1 - deck.z0, cx = (deck.x0 + deck.x1) / 2, cz = (deck.z0 + deck.z1) / 2;
    [[w + 0.1, 0.05, cx, deck.z0 - 0.025], [w + 0.1, 0.05, cx, deck.z1 + 0.025], [0.05, d, deck.x0 - 0.025, cz], [0.05, d, deck.x1 + 0.025, cz]].forEach(([a, b, x, z]) => this.box(a, 0.06, b, M.dark, x, -0.03, z, { cast: false }));
  }
  grass(rect, holes, density) { this.group.add(this.foliage.grass(rect, this.cut ? [...holes, this.cut] : holes, density)); }

  // ---------- escenarios ----------
  casa(d) {
    const M = this.common(), cx = (d.x0 + d.x1) / 2, cz = (d.z0 + d.z1) / 2, hz = d.z0 - 2.6;
    this.lawn(d);
    this.grass({ x0: d.x0 - 7.5, x1: d.x1 + 7.5, z0: hz + 0.2, z1: d.z1 + 8 }, [d], 190);
    // camino de losas hasta la casa
    const slab = this.tinted('slab', 'stone', '#cfc8ba', 1.8);
    for (let i = 0; i < 3; i++) if (!this.blocked(cx + 1.2, d.z0 - 0.45 - i * 0.8)) this.soft(1.7, 0.05, 0.55, slab, cx + 1.2, 0.02, d.z0 - 0.45 - i * 0.8, { cast: false });
    this.villa(d, hz);
    this.daybed(d.x0 - 2.0, cz - 0.6, Math.PI / 2 - 0.25);
    this.sofaSet(d.x1 + 2.1, d.z0 + 0.9, -Math.PI / 4);
    this.fireTable(d.x0 + 0.55, d.z1 - 1.15, 0.25);
    this.lanternCube(d.x1 - 1.05, d.z1 - 0.55, 0.46); this.lanternCube(d.x1 - 0.45, d.z1 - 1.15, 0.34);
    this.pouf(d.x1 - 0.75, d.z0 + 2.3, 'coral', 0.34);
    this.pot(d.x0 + 0.55, d.z0 + 0.55, 4.2); this.pot(d.x1 - 0.55, d.z0 + 0.55, 3.6);
    this.lounger(d.x0 + 2.6, d.z1 - 0.85, 1.75, 'teal'); this.sideTable(d.x0 + 4.1, d.z1 - 0.75);
    this.planter(d.x1 + 0.7, d.z1 - 0.4, 'flower', 4);
    this.farol(d.x0 + 1.1, d.z0 + 0.5, 2.3); this.farol(d.x1 - 0.5, d.z1 - 2.0, 2.0);
    this.hedge(d.x0 - 7.8, cz - 1, (d.z1 - hz) + 12, 1.7, Math.PI / 2, 2);
    this.hedge(d.x1 + 8.2, cz - 1, (d.z1 - hz) + 12, 1.7, Math.PI / 2, 3);
    this.hedge(d.x0 - 12, hz - 6.5, 12, 1.9, 0, 4); this.hedge(d.x1 + 12, hz - 6.5, 12, 1.9, 0, 5);
    this.flowerBed(d.x0 - 7.1, cz - 1, (d.z1 - hz) + 8, Math.PI / 2, 3);
    this.flowerBed(d.x1 + 7.5, cz - 1, (d.z1 - hz) + 8, Math.PI / 2, 7);
    this.tree('olive', d.x0 - 4.6, d.z0 - 0.4, 0.9, 0);
    this.tree('oak', d.x0 - 10.5, d.z0 - 1, 1.35, 1); this.tree('oak', d.x0 - 11, cz + 4, 1.15, 2); this.tree('oak', d.x1 + 11, d.z0, 1.3, 0); this.tree('oak', d.x1 + 12, cz + 5, 1.5, 1);
    this.tree('oak', d.x0 - 13, hz - 11, 1.8, 2); this.tree('oak', d.x1 + 13, hz - 10, 1.7, 0); this.tree('cypress', d.x0 - 8.6, hz - 4, 1.25, 0); this.tree('cypress', d.x0 - 9.6, hz - 4.6, 1.05, 1);
    this.palm(d.x0 - 3.6, hz + 0.6, 1.1, 0); this.palm(d.x1 + 4.8, hz + 0.9, 1.25, 1);
    [0, 1, 2, 3].forEach((i) => this.bollard(d.x0 - 0.45, d.z0 + 0.4 + i * ((d.z1 - d.z0 - 0.8) / 3)));
    [0, 1, 2].forEach((i) => this.bollard(d.x1 + 0.45, cz + i * ((d.z1 - cz - 0.4) / 2)));
    this.lights[0].position.set(d.x0 + 0.9, 0.7, d.z1 - 1.15);
    this.lights[1].position.set(cx - 2.5, 2.7, hz + 0.9); this.lights[2].position.set(cx + 3.5, 2.7, hz + 0.9);
  }

  villa(d, hz) {
    const M = this.common();
    const hw = d.x1 - d.x0 + 4.5, cx = (d.x0 + d.x1) / 2, h1 = 3.1, depth = 5.2;
    const inner = this.mat('innerwall', { color: '#d9cdb8', roughness: 0.95, emissive: '#ffbf78', emissiveIntensity: 0 });
    if (!this.glows.some((g) => g.m === inner)) this.glows.push({ m: inner, day: 0.03, night: 0.55 });
    const win = this.mat('window', { color: '#9fc4d4', roughness: 0.02, metalness: 0.5, transparent: true, opacity: 0.26, envMapIntensity: 2.4, depthWrite: false });
    const wL = cx - hw / 2, wR = cx + hw / 2, glassW = hw * 0.68, gx0 = wR - glassW - 0.35;
    // volumen: fondo, costados, piso y techo de la planta baja (el frente queda abierto con vidrio)
    this.box(hw, h1, 0.2, M.white, cx, h1 / 2, hz - depth);
    this.box(0.25, h1, depth, M.white, wL + 0.12, h1 / 2, hz - depth / 2); this.box(0.25, h1, depth, M.white, wR - 0.12, h1 / 2, hz - depth / 2);
    this.box(gx0 - wL, h1, 0.2, M.white, (wL + gx0) / 2, h1 / 2, hz - 0.1);
    this.box(wR - (gx0 + glassW), h1, 0.2, M.white, (wR + gx0 + glassW) / 2, h1 / 2, hz - 0.1);
    this.box(hw, 0.34, depth + 0.1, M.white, cx, h1 + 0.17, hz - depth / 2);
    // interior visible
    this.box(glassW, h1, 0.05, inner, gx0 + glassW / 2, h1 / 2, hz - 3.3, { cast: false });
    this.box(glassW, 0.05, 3.3, this.tinted('floorin', 'deck', '#b08a62', 1.6), gx0 + glassW / 2, 0.03, hz - 1.65, { cast: false });
    this.soft(2.4, 0.5, 0.9, M.cream, gx0 + glassW * 0.28, 0.3, hz - 2.2); this.soft(2.4, 0.4, 0.22, M.cream, gx0 + glassW * 0.28, 0.68, hz - 2.62);
    this.soft(0.9, 0.07, 0.55, M.dark, gx0 + glassW * 0.28, 0.32, hz - 1.2);
    this.soft(1.9, 0.07, 0.9, M.lightwood, gx0 + glassW * 0.74, 0.75, hz - 1.9); this.box(0.08, 0.72, 0.6, M.dark, gx0 + glassW * 0.74 - 0.75, 0.37, hz - 1.9); this.box(0.08, 0.72, 0.6, M.dark, gx0 + glassW * 0.74 + 0.75, 0.37, hz - 1.9);
    [-0.6, 0, 0.6].forEach((k) => { [-0.75, 0.75].forEach((s) => { this.soft(0.4, 0.07, 0.42, M.cream, gx0 + glassW * 0.74 + k, 0.47, hz - 1.9 + s); this.soft(0.4, 0.45, 0.06, M.cream, gx0 + glassW * 0.74 + k, 0.72, hz - 1.9 + s + Math.sign(s) * 0.2); }); });
    const lamp = this.glow('lamp', '#ffd49a', 0.5, 5);
    [-0.5, 0.5].forEach((k) => { this.cyl(0.008, 0.008, 0.9, M.dark, gx0 + glassW * 0.74 + k, h1 - 0.45, hz - 1.9, { cast: false }); this.cyl(0.09, 0.17, 0.14, lamp, gx0 + glassW * 0.74 + k, h1 - 0.96, hz - 1.9, { cast: false }); });
    this.box(1.3, 0.8, 0.03, this.mat('art', { color: '#2e5d70', roughness: 0.6 }), gx0 + glassW * 0.28, 1.8, hz - 3.26, { cast: false });
    // ventanales corredizos
    const panes = 5, pw = glassW / panes;
    for (let i = 0; i < panes; i++) this.add(new THREE.PlaneGeometry(pw - 0.04, h1 - 0.12), win, gx0 + pw * (i + 0.5), (h1 - 0.12) / 2 + 0.06, hz - 0.08 - (i % 2) * 0.05, { cast: false });
    for (let i = 0; i <= panes; i++) this.box(0.05, h1, 0.07, M.dark, gx0 + pw * i, h1 / 2, hz - 0.08);
    this.box(glassW, 0.08, 0.12, M.dark, gx0 + glassW / 2, h1 - 0.04, hz - 0.08); this.box(glassW, 0.06, 0.12, M.dark, gx0 + glassW / 2, 0.03, hz - 0.08);
    // revestimiento de listones de madera
    const slats = Math.max(3, Math.floor((gx0 - wL - 0.5) / 0.13));
    for (let i = 0; i < slats; i++) this.box(0.07, h1 - 0.1, 0.07, M.wood, wL + 0.3 + i * 0.13, h1 / 2, hz + 0.03, { cast: false });
    // losa en voladizo con luces empotradas
    this.box(hw + 0.5, 0.22, 1.5, M.white, cx, h1 + 0.23, hz + 0.65);
    this.box(hw + 0.4, 0.03, 1.4, M.lightwood, cx, h1 + 0.105, hz + 0.65, { cast: false });
    const down = this.glow('down', '#ffdcae', 0.1, 7);
    for (let i = 0; i < 8; i++) this.cyl(0.055, 0.055, 0.015, down, wL + 0.6 + i * ((hw - 1.2) / 7), h1 + 0.085, hz + 0.9, { cast: false });
    // planta alta retranqueada
    const up = hw * 0.66, ux = wR - up / 2 - 0.2, h2 = 2.75, y2 = h1 + 0.34;
    this.box(up, h2, depth - 1.1, M.white, ux, y2 + h2 / 2, hz - (depth - 1.1) / 2 - 0.75);
    this.box(up + 0.4, 0.2, depth - 0.4, M.white, ux, y2 + h2 + 0.1, hz - depth / 2 - 0.2);
    this.box(up + 0.42, 0.05, depth - 0.38, M.dark, ux, y2 + h2 + 0.22, hz - depth / 2 - 0.2);
    const wn = 3, ww = (up - 0.8) / wn;
    for (let i = 0; i < wn; i++) {
      const px = ux - up / 2 + 0.4 + ww * (i + 0.5), z = hz - 0.74;
      this.box(ww - 0.22, 2.2, 0.05, inner, px, y2 + 1.2, z - 0.02, { cast: false });
      this.add(new THREE.PlaneGeometry(ww - 0.28, 2.14), win, px, y2 + 1.2, z + 0.05, { cast: false });
      [-1, 0, 1].forEach((k) => this.box(0.045, 2.22, 0.06, M.dark, px + k * (ww - 0.24) / 2, y2 + 1.2, z + 0.04));
      this.box(ww - 0.18, 0.06, 0.08, M.dark, px, y2 + 2.31, z + 0.04);
      this.soft(0.3, 1.9, 0.07, M.cream, px - (ww - 0.6) / 2, y2 + 1.1, z + 0.015, { cast: false });
    }
    this.box(up, 1.0, 0.015, M.glass, ux, y2 + 0.52, hz + 0.1); this.box(up, 0.04, 0.05, M.chrome, ux, y2 + 1.04, hz + 0.1);
    // jardineras y comedor bajo el voladizo
    for (let i = 0; i < 4; i++) this.planter(wL + 0.7 + i * 1.05, hz + 0.75, i % 2 ? 'olive' : 'hedge', i);
    this.dining(wR - 1.3, hz + 0.9, Math.PI / 2);
  }

  mar(d, plat, inf) {
    const M = this.common(), cz = (d.z0 + d.z1) / 2;
    this.sea = createSea(this.skyU, SEA_Y); this.group.add(this.sea);
    // muro de contención de piedra y plataforma
    const wall = (w, h, dp, x, y, z) => { const g = new THREE.BoxGeometry(w, h, dp); const m = this.add(g, M.stone, x, y, z); m.updateMatrixWorld(); worldUV(g, m.matrixWorld); };
    const w = plat.x1 - plat.x0, len = plat.z1 - plat.z0;
    wall(0.5, 3.4, len, plat.x0 - 0.1, -1.72, (plat.z0 + plat.z1) / 2);
    this.box(0.3, 0.1, len, M.dark, plat.x0 - 0.02, -0.04, (plat.z0 + plat.z1) / 2);
    this.rail(plat.x0 + 0.1, plat.z1 - 12, plat.x0 + 0.1, plat.z0 + 0.1);
    // acantilado de rocas hasta el mar
    const R = seeded(77);
    const cliff = (x, z, nx, nz) => {
      for (let k = 0; k < 4; k++) {
        const s = 1.5 + R() * 1.4 + k * 0.35, off = 0.6 + k * 1.5 + R() * 1.2;
        this.rock((R() * 6) | 0, x + nx * off + (R() - 0.5) * 2, -4.4 - k * 2.3 - R(), z + nz * off + (R() - 0.5) * 2, s, R() * 6);
      }
    };
    for (let z = plat.z0; z < plat.z0 + 26; z += 3.1) cliff(plat.x0, z, -1, 0);
    if (!inf) {
      wall(w + 0.3, 3.4, 0.5, (plat.x0 + plat.x1) / 2, -1.72, plat.z0 - 0.1);
      this.box(w + 0.45, 0.1, 0.3, M.dark, (plat.x0 + plat.x1) / 2, -0.04, plat.z0 - 0.02);
      this.rail(plat.x0 + 0.1, plat.z0 + 0.1, plat.x0 + 30, plat.z0 + 0.1);
      for (let x = plat.x0; x < plat.x0 + 34; x += 3.1) cliff(x, plat.z0, 0, -1);
    } else {
      // la plataforma se corta en el filo: el agua cae mirando al mar
      const p = inf.pool, e = infinityEdges(inf.shape, p.maxX - p.minX, p.maxZ - p.minZ);
      const left = p.minX - (this.wrap || 0), side = left - plat.x0;
      wall(side, 3.4, 0.5, plat.x0 + side / 2 - 0.02, -1.72, plat.z0 - 0.1);
      this.rail(plat.x0 + 0.1, plat.z0 + 0.1, left - 0.15, plat.z0 + 0.1);
      // los muros de piedra quedan 6 cm separados de las paredes de la piscina: así su enchape nunca se mezcla con el de la piscina
      wall(0.4, 3.4, -p.minZ - 1.0 - plat.z0, left - 0.26, -1.72, (plat.z0 + p.minZ - 1.0) / 2);
      wall(0.4, 3.4, plat.z1 - p.maxZ - 0.06, p.maxX - 0.2, -1.72, (plat.z1 + p.maxZ + 0.06) / 2);
      this.rail(p.maxX - 0.08, p.maxZ + 0.9, p.maxX - 0.08, p.maxZ + 14);
      wall(p.maxX - p.minX + 1.0, 1.9, 0.5, (p.minX + p.maxX + 1.0) / 2, -2.7, p.minZ - 0.75);
      wall(0.5, 1.9, e.zEnd - p.minZ + 0.9, p.maxX + 0.74, -2.7, (e.zEnd + p.minZ - 0.9) / 2);
      // cierre bajo la esquina cercana, entre la terraza y el canal
      const closeTop = Math.min(-1.7, -((inf.depth || 1.5) + 0.3));   // debajo del fondo de la piscina, aunque sea muy profunda
      wall(1.4, 4.6, 0.5, p.maxX + 0.3, closeTop - 2.3, e.zEnd - 0.2);
      this.rock(2, p.maxX + 0.4, -5.4, p.maxZ + 0.6, 2.1, 1.3);
      for (let x = p.minX; x < p.maxX + 1; x += 2.6) cliff(x, p.minZ - 1.4, 0, -1);
      for (let z = p.minZ; z < plat.z0 + 30; z += 2.8) cliff(p.maxX + (z > p.maxZ ? 0.2 : 1.4), z, 1, 0);
    }
    // pinos mediterráneos que asoman desde el acantilado
    this.tree('pine', plat.x0 - 3.2, cz - 1.5, 1.35, 0, -4.4);
    this.tree('pine', plat.x0 - 4.4, cz + 4.5, 1.15, 1, -4.2);
    this.tree('pine', plat.x0 - 2.6, plat.z0 - 3.4, 1.3, 2, -4.7);
    if (!inf) this.tree('pine', d.x1 + 6, plat.z0 - 4.2, 1.4, 1, -4.6);
    for (let i = 0; i < 16; i++) this.bush(i % 3 ? 'hedge' : 'olive', plat.x0 - 1 - R() * 2.4, plat.z0 + R() * 14, 0.7 + R() * 0.5, i, -3.6);
    for (let i = 0; i < 16; i++) { const bx = plat.x0 + R() * 24, bz = plat.z0 - 1 - R() * 2.4, br = 0.7 + R() * 0.5; if (!inf || bx < inf.pool.minX - 1) this.bush(i % 3 ? 'hedge' : 'olive', bx, bz, br, i, -3.6); }
    // islote
    const ix = -34, iz = -50;
    for (let i = 0; i < 26; i++) { const a = R() * 6.28, rr = Math.sqrt(R()) * 11; this.rock(i, ix + Math.cos(a) * rr * 1.5, SEA_Y - 0.6 + (1 - rr / 11) * 3.4, iz + Math.sin(a) * rr * 0.8, 1.7 + R() * 2.2 * (1 - rr / 14), R() * 6); }
    for (let i = 0; i < 9; i++) this.tree('pine', ix - 7 + R() * 14, iz - 3 + R() * 6, 0.6 + R() * 0.4, i, SEA_Y + 2.6 + R() * 1.2);
    // costa lejana: roca abajo y monte con manchas de bosque arriba
    const coast = this.mat('headland', { vertexColors: true, roughness: 1 });
    const hg = this.geo('headland', () => {
      const g = new THREE.IcosahedronGeometry(1, 28), p = g.attributes.position, v = new THREE.Vector3(), cols = [];
      const noise = (x, y, z) => Math.sin(x * 7 + y * 3) * Math.cos(z * 6 - x * 2) * 0.5 + Math.sin(y * 13 + x * 11 + z * 5) * 0.3 + Math.sin(z * 29 - y * 17) * Math.cos(x * 31) * 0.2;
      const rockA = col('#8a7862'), rockB = col('#5a4d3e'), greenA = col('#1c3019'), greenB = col('#3c5228'), tmp = new THREE.Color();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const n1 = noise(v.x, v.y, v.z), n2 = noise(v.z * 3.1, v.x * 3.1, v.y * 3.1);
        const green = v.y + n1 * 0.22 > 0.2;
        if (green) tmp.copy(greenA).lerp(greenB, Math.min(1, Math.max(0, n2 + 0.5))); else tmp.copy(rockB).lerp(rockA, Math.min(1, Math.max(0, n2 + 0.55)));
        cols.push(tmp.r, tmp.g, tmp.b);
        v.multiplyScalar(1 + 0.16 * n1 + 0.045 * n2 + (green ? 0.02 : 0)); p.setXYZ(i, v.x, v.y, v.z);
      }
      g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
      return g;
    });
    [[130, -230, 70, 20, 36, 0], [185, -190, 66, 30, 40, 2], [80, -280, 46, 13, 24, 4], [-260, -150, 70, 18, 34, 1], [-215, -185, 42, 11, 22, 3]].forEach(([x, z, sx, sy, sz, r]) => {
      const h = this.add(hg, coast, x, SEA_Y - 2, z, { cast: false, recv: false, ry: r }); h.scale.set(sx, sy, sz); h.userData.noAO = true;
    });
    if (inf) {
      // zona de estar del lado izquierdo, lejos de la caída de agua
      const p = inf.pool, px = p.minX - 3.7;
      this.pergola(px, 0, 3.0, 2.8, 2.5, 0, { flowers: true, curtains: true });
      this.sofaSet(px, 0.15, Math.PI / 2, false);
      this.planter(p.minX - 0.6, p.minZ - 1.9, 'flower', 5); this.planter(p.minX - 1.5, p.minZ - 2.0, 'olive', 3);
      this.pot(plat.x0 + 0.7, p.minZ - 2.0, 4.2); this.farol(p.minX - 0.5, p.maxZ + 0.5, 2.4); this.farol(px + 1.7, -1.7, 2.2);
      this.lanternCube(p.minX - 0.9, p.maxZ + 1.1, 0.42); this.pouf(p.minX - 1.6, p.maxZ + 2.0, 'teal', 0.34);
      this.lights[0].position.set(p.minX - 0.5, 0.8, p.maxZ + 0.5);
      this.lights[1].position.set(px, 2.1, 0); this.lights[2].position.set(p.maxX - 1, 1.2, p.maxZ + 2.5);
      return;
    }
    // zona de estar
    const px = d.x1 + 2.0, pz = d.z0 - 0.4;
    this.pergola(px, pz, 3.2, 2.8, 2.5, 0, { flowers: true, curtains: true });
    this.dining(px - 0.5, pz, 0); this.dining(px + 0.65, pz, Math.PI);
    this.sofaSet(d.x1 + 2.3, cz + 1.4, -Math.PI / 2);
    this.lounger(d.x0 + 0.9, d.z1 - 0.9, 2.5, 'teal');
    this.lounger(d.x0 + 2.4, d.z1 + 0.1, 2.35, null); this.sideTable(d.x0 + 3.5, d.z1 + 0.55);
    this.sofaSet(d.x0 - 0.2, d.z1 + 2.6, 2.3);
    this.pouf(d.x1 - 1.9, d.z1 + 0.5, 'teal', 0.36); this.pouf(d.x1 + 1.5, d.z1 - 3.0, 'cream', 0.34);
    this.planter(d.x1 + 1.0, d.z1 + 0.4, 'flower', 5); this.planter(d.x1 + 1.9, d.z1 - 0.3, 'olive', 3);
    this.lanternCube(d.x1 - 0.55, d.z1 - 0.5, 0.46); this.lanternCube(d.x1 + 0.1, d.z1 - 0.1, 0.34);
    this.farol(d.x0 + 0.35, d.z0 - 1.2, 2.6); this.farol(d.x1 - 0.6, d.z0 - 1.0, 2.2); this.farol(d.x0 - 0.7, cz, 2.2);
    this.pot(d.x0 - 0.8, d.z0 - 1.4, 4.4); this.pot(d.x1 - 0.1, d.z0 - 1.5, 3.8);
    this.planter(d.x1 + 4.3, d.z0 - 1.4, 'olive', 1); this.planter(d.x1 + 4.4, cz - 0.6, 'flower', 2);
    this.tree('olive', d.x1 + 6.2, cz + 0.5, 0.85, 1);
    this.lights[0].position.set(d.x0 + 0.3, 0.8, d.z0 - 1.1);
    this.lights[1].position.set(px, 2.1, pz); this.lights[2].position.set(d.x1 + 2.2, 1.4, cz + 1.4);
  }

  jardin(d) {
    const M = this.common(), cx = (d.x0 + d.x1) / 2, cz = (d.z0 + d.z1) / 2, back = d.z0 - 6.4;
    this.lawn(d);
    this.grass({ x0: d.x0 - 7.5, x1: d.x1 + 8, z0: back + 0.7, z1: d.z1 + 8 }, [d], 190);
    // muro del jardín, setos y cipreses
    const L = d.x1 - d.x0 + 22;
    this.box(L, 2.3, 0.35, M.stucco, cx, 1.15, back - 0.5); this.box(L + 0.1, 0.1, 0.46, M.stone, cx, 2.35, back - 0.5);
    this.hedge(cx, back, L - 2, 1.15, 0, 2);
    this.hedge(d.x0 - 8, cz - 1, (d.z1 - back) + 12, 1.9, Math.PI / 2, 3);
    this.hedge(d.x1 + 9, cz - 1, (d.z1 - back) + 12, 1.9, Math.PI / 2, 4);
    for (let i = 0; i < 11; i++) this.tree('cypress', cx - L / 2 + 1.5 + i * ((L - 3) / 10), back - 1.7 - (i % 2) * 0.5, 0.95 + (i % 3) * 0.12, i);
    this.flowerBed(cx, back + 0.65, L - 5, 0, 5);
    this.flowerBed(d.x0 - 7.2, cz - 1, (d.z1 - back) + 6, Math.PI / 2, 9);
    // pérgola de estar con camino de losas
    const px = cx - 1.2, pz = d.z0 - 3.3;
    const floor = new THREE.BoxGeometry(4.2, 0.1, 3.2); const f = this.add(floor, this.tinted('pfloor', 'deck', '#a5754a', 1.7), px, 0.02, pz, { cast: false }); f.updateMatrixWorld(); worldUV(floor, f.matrixWorld);
    this.pergola(px, pz, 3.9, 2.9, 2.55, 0, {});
    this.sofaSet(px, pz + 0.15, 0, false);
    const slab = this.tinted('slab', 'stone', '#cfc8ba', 1.8);
    for (let i = 0; i < 2; i++) if (!this.blocked(px + 0.5, d.z0 - 0.4 - i * 0.75)) this.soft(1.5, 0.05, 0.55, slab, px + 0.5, 0.02, d.z0 - 0.4 - i * 0.75, { cast: false });
    for (let i = 0; i < 6; i++) if (!this.blocked(d.x1 + 0.7 + i * 0.62, cz)) this.soft(0.75, 0.05, 0.62, slab, d.x1 + 0.7 + i * 0.62, 0.02, cz + Math.sin(i) * 0.18, { cast: false, ry: i * 0.2 });
    // fogata
    const fx = d.x1 + 4.8, fz = cz + 0.2;
    this.add(new THREE.CircleGeometry(2.3, 40), this.tinted('gravel', 'stone', '#b7ab98', 1.1), fx, 0.012, fz, { rx: -Math.PI / 2, cast: false });
    if (!this.model('fogata', fx, 0, fz, 0, 1.05)) this.cyl(0.75, 0.75, 0.32, M.stone, fx, 0.16, fz);
    this.flame(fx, 0.24, fz, 0.5);
    this.pouf(fx - 1.45, fz + 0.55, 'cream', 0.36); this.pouf(fx + 1.3, fz - 0.8, 'teal', 0.36); this.pouf(fx + 0.5, fz + 1.5, 'coral', 0.34);
    // rocas y plantas
    for (let i = 0; i < 9; i++) this.rock(i, d.x0 - 2.6 - (i % 3) * 0.5, 0, d.z0 + 0.4 + i * 0.62, 0.22 + (i % 4) * 0.08, i);
    for (let i = 0; i < 10; i++) this.bush(i % 4 === 0 ? 'white' : i % 2 ? 'olive' : 'hedge', d.x0 - 3.4 - (i % 2) * 0.5, d.z0 + 0.1 + i * 0.58, 0.26 + (i % 3) * 0.08, i);
    this.tree('olive', d.x0 - 4.4, d.z0 - 1.6, 1.05, 0); this.tree('olive', d.x1 + 4.2, d.z0 - 3.2, 0.95, 2);
    this.tree('oak', d.x0 - 10.8, cz - 3, 1.5, 1); this.tree('oak', d.x1 + 12, d.z0 - 1, 1.55, 0); this.tree('oak', d.x0 - 11, cz + 5, 1.25, 2); this.tree('oak', cx + 9, back - 4, 1.9, 2); this.tree('oak', cx - 10, back - 4.5, 2.0, 0);
    this.palm(d.x1 + 2.6, back + 1.6, 1.15, 2); this.palm(d.x0 - 5.6, back + 1.4, 0.95, 0);
    this.fireTable(d.x0 + 0.55, d.z1 - 1.15, 0.25);
    this.lounger(d.x0 + 2.8, d.z1 - 0.85, 1.7, 'teal'); this.sideTable(d.x0 + 4.3, d.z1 - 0.75);
    this.pouf(d.x1 - 0.8, d.z0 + 2.2, 'coral', 0.32);
    this.lanternCube(d.x1 - 1.0, d.z1 - 0.55, 0.46); this.pot(d.x0 + 0.5, d.z0 + 0.5, 4.2); this.pot(d.x1 - 0.5, d.z0 + 0.5, 3.8);
    this.farol(d.x0 + 1.1, d.z0 + 0.45, 2.2); this.farol(d.x1 - 0.5, cz + 1.4, 2.2); this.farol(px - 1.7, pz + 1.4, 2.4, 0.07);
    [0, 1, 2, 3].forEach((i) => this.bollard(d.x0 - 0.45, d.z0 + 0.4 + i * ((d.z1 - d.z0 - 0.8) / 3)));
    [0, 1, 2, 3].forEach((i) => this.bollard(px - 1.2 + i * 1.1, d.z0 - 0.45));
    this.lights[0].position.set(fx, 0.8, fz); this.lights[1].position.set(px, 2.2, pz + 0.4); this.lights[2].position.set(d.x0 + 0.9, 0.8, d.z1 - 1.1);
  }

  // ---------- armado ----------
  build({ env, deck, pool, loungers, infinity = false, depth = 1.5, shape = 'rect', pit = null, wrap = 0, reach = null }) {
    const key = JSON.stringify([env, loungers, this.version, [infinity, infinity || env === 'montana' ? depth : 0, shape], env === 'montana' ? pit : 0, wrap, reach, ...[deck.x0, deck.x1, deck.z0, deck.z1, pool.minX, pool.maxX, pool.minZ, pool.maxZ].map((v) => +v.toFixed(2))]);
    if (key === this.key) return;
    this.key = key;
    this.clear();
    this.wrap = wrap;
    const plat = this.deckRect(env, deck, infinity);
    this.cut = null;
    const sunken = infinity && (env === 'casa' || env === 'jardin');
    const far = reach || pool;
    if (sunken) this.cut = { x0: pool.minX - wrap, x1: far.maxX + 3.8, z0: far.minZ - 3.4, z1: plat.z1, deck: { x: pool.maxX, z: pool.maxZ } };
    if (env === 'montana') montana(this, plat, { pool, infinity, depth, shape, pit, wrap });
    else if (env === 'mar') this.mar(deck, plat, infinity ? { pool, shape, depth } : null);
    else {
      // casa y jardín usan la terraza ampliada cuando hay borde desbordante
      const area = infinity ? plat : deck;
      if (env === 'jardin') this.jardin(area); else this.casa(area);
      if (sunken) this.excavate(plat, { pool, shape });
    }
    this.cut = null;
    // tumbonas y sombrilla al fondo, mirando a la piscina
    this.cut = null;
    if (loungers) this.loungerSet(env === 'montana' || infinity);
    this.mergeStatic();
    this.setTime(this.night, this.sunset);
  }
  // tumbonas armadas alrededor del origen, mirando hacia -z
  loungerSet(triple) {
    const keep = this.group;
    this.group = this.setRoot;
    if (triple) {
      [-1.45, 0, 1.45].forEach((x, i) => this.lounger(x, 0, Math.PI, i === 1 ? 'teal' : null));
      this.sideTable(-0.73, 0.45); this.sideTable(0.73, 0.45);
    } else {
      this.lounger(-0.7, 0, Math.PI, 'teal'); this.lounger(0.7, 0, Math.PI, null);
      this.sideTable(0, 0.35);
      this.parasol(1.7, 0.55);
    }
    this.group = keep;
  }
  placeSet(spot) {
    this.setRoot.position.set(spot.x, 0, spot.z);
    this.setRoot.rotation.y = spot.ry;
    this.setRoot.updateMatrixWorld(true);
  }
  // une las piezas fijas que comparten material: muchas menos órdenes de dibujo
  mergeStatic() {
    this.group.updateMatrixWorld(true);
    const buckets = new Map();
    this.group.traverse((o) => {
      if (!o.isMesh || !o.userData.merge || o.children.length) return;
      const k = `${o.material.uuid}:${o.castShadow}:${o.receiveShadow}`;
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k).push(o);
    });
    buckets.forEach((list) => {
      if (list.length < 2) return;
      const parts = list.map((o) => {
        const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        Object.keys(g.attributes).forEach((a) => { if (a !== 'position' && a !== 'normal' && a !== 'uv' && a !== 'color') g.deleteAttribute(a); });
        g.clearGroups(); g.applyMatrix4(o.matrixWorld);
        return g;
      });
      const merged = mergeGeometries(parts, false);
      parts.forEach((g) => g.dispose());
      if (!merged) return;
      const m = new THREE.Mesh(merged, list[0].material);
      m.castShadow = list[0].castShadow; m.receiveShadow = list[0].receiveShadow;
      list.forEach((o) => { o.removeFromParent(); if (!o.geometry.userData.shared) o.geometry.dispose(); });
      this.group.add(m);
    });
  }
  setTime(night, sunset) {
    this.night = night; this.sunset = sunset;
    const amt = Math.max(night, sunset * 0.55);
    this.glows.forEach(({ m, day, night: n }) => { m.emissiveIntensity = day + (n - day) * amt; });
    this.lights[0].intensity = 11 * amt; this.lights[1].intensity = 9 * amt; this.lights[2].intensity = 9 * amt;
    this.flames.forEach((f) => { f.visible = amt > 0.08; });
    if (this.mats.window) this.mats.window.opacity = 0.26 - 0.14 * amt;
  }
  tick(t) {
    this.flames.forEach((f, i) => { const k = f.userData.base * (0.88 + 0.12 * Math.sin(t * 9 + i * 2.1) + 0.08 * Math.sin(t * 23 + i)); f.scale.set(f.userData.base, k, f.userData.base); f.rotation.y = t * 0.8 + i; });
  }
  clear() {
    this.flames = []; this.sea = null;
    const walk = (o) => {
      if (o.isInstancedMesh) o.dispose();
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      if (o.material && !o.material.userData.shared) o.material.dispose();
      o.children.forEach(walk);
    };
    this.group.children.forEach(walk);
    this.group.clear();
    this.setRoot.children.forEach(walk);
    this.setRoot.clear();
  }
  dispose() {
    this.disposed = true;
    this.clear();
    Object.values(this.geos).forEach((g) => g.dispose());
    Object.values(this.mats).forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
    Object.values(this.assets.tex).forEach((t) => t.dispose());
    Object.values(this.assets.ibl).forEach((t) => t.dispose());
    Object.values(this.assets.models).forEach((s) => s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }));
    this.foliage.dispose();
  }
}
