import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { makeTexture } from '../configurador/textures.js';
import { worldUV } from '../configurador/geometry.js';
import { WOODS, LED_COLORS, byId, normalize } from './catalog.js';
import { computeLayout } from './layout.js';
import { woodTextures, glassTexture, backdropTexture, contactTexture, stoneGeometry, rng } from './materials.js';

const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const col = (h) => new THREE.Color(h);
const lerp = (a, b, t) => a + (b - a) * t;
const IDENT = new THREE.Matrix4();

export class SaunaScene {
  constructor(host) {
    this.host = host; this.running = false; this.disposed = false; this.night = 0; this.nightTarget = 0;
    this.cache = new Map(); this.view = 'cutaway'; this.userMoved = false; this.time = 0;
    this.mobile = Math.min(window.innerWidth, window.innerHeight) < 700;
    this.items = {}; this.needs = true; this.hq = false; this.lastMove = 0;

    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, this.mobile ? 1.25 : 1.5), 2));
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    // la sombra se calcula solo cuando algo cambia (la luz no se mueve), no en cada imagen
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false;
    host.appendChild(r.domElement);
    r.domElement.setAttribute('aria-label', 'Vista 3D de la sauna. Arrastra para girar, usa la rueda para acercar.');
    r.domElement.style.touchAction = 'none';
    this.aniso = Math.min(16, r.capabilities.getMaxAnisotropy());

    this.scene = new THREE.Scene();
    this.scene.background = backdropTexture(0); this.scene.fog = new THREE.Fog('#d6d1c7', 14, 46);
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.05, 120);
    this.camera.position.set(5, 3.4, 5.6);
    this.controls = new OrbitControls(this.camera, r.domElement);
    Object.assign(this.controls, { enableDamping: true, dampingFactor: 0.07, maxPolarAngle: Math.PI / 2 - 0.01, minDistance: 0.4, maxDistance: 16, rotateSpeed: 0.7, zoomSpeed: 0.8, panSpeed: 0.6, autoRotateSpeed: 0.8 });
    this.controls.target.set(0, 1.0, 0);
    r.domElement.tabIndex = 0; this.controls.listenToKeyEvents(r.domElement);
    this.controls.addEventListener('start', () => { this.userMoved = true; this.tween = null; if (this.onInteract) this.onInteract(); });

    const pm = new THREE.PMREMGenerator(r);
    this.envDay = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    this.scene.environment = this.envDay; this.scene.environmentIntensity = 0.5;

    this.hemi = new THREE.HemisphereLight('#fff6e8', '#9a948a', 0.42); this.scene.add(this.hemi);
    this.key = new THREE.DirectionalLight('#fff1dc', 2.3); this.key.position.set(4, 7, 5);
    this.key.castShadow = true; this.key.shadow.mapSize.set(2048, 2048); this.key.shadow.bias = -0.0004; this.key.shadow.normalBias = 0.02; this.key.shadow.radius = 3;
    const sc = this.key.shadow.camera; sc.left = -5; sc.right = 5; sc.top = 5; sc.bottom = -5; sc.near = 1; sc.far = 24;
    this.scene.add(this.key, this.key.target);
    this.fill = new THREE.PointLight('#ffe9cc', 4, 9, 1.6); this.scene.add(this.fill);

    // piso del cuarto: porcelanato grande y claro con un poco de brillo, que se pierde en la niebla
    const ft = makeTexture({ kind: 'tiles', base: '#d3cdc2', n: 2, gap: 1.2, vari: 0.07, seed: 3, S: 1024 }, this.aniso);
    ft.map.repeat.set(66, 66); if (ft.bumpMap) ft.bumpMap.repeat.set(66, 66);
    this.floorMat = new THREE.MeshStandardMaterial({ map: ft.map, bumpMap: ft.bumpMap, bumpScale: 0.4, roughness: 0.42, metalness: 0, envMapIntensity: 0.5 });
    this.roomFloor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), this.floorMat); this.roomFloor.rotation.x = -Math.PI / 2; this.roomFloor.position.y = -0.002; this.roomFloor.receiveShadow = true; this.scene.add(this.roomFloor);
    // sombra de contacto de la cabina sobre el piso
    this.contact = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: contactTexture(), transparent: true, depthWrite: false, opacity: 0.9 }));
    this.contact.rotation.x = -Math.PI / 2; this.contact.position.y = 0.001; this.contact.renderOrder = 1; this.contact.userData.noAO = true; this.scene.add(this.contact);

    this.cabin = new THREE.Group(); this.scene.add(this.cabin);
    this.parts = {};
    this.buildComposer();
    this.initDrag();
    this.applyNight(0);
    this.resize();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host);
    this.loop = this.loop.bind(this);
  }

  // brillo de las luces y sombra de contacto en las esquinas (se aplican cuando la imagen queda quieta)
  buildComposer() {
    const r = this.renderer;
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    const c = this.composer = new EffectComposer(r, rt);
    c.addPass(new RenderPass(this.scene, this.camera));
    const ao = this.ao = new GTAOPass(this.scene, this.camera, 4, 4);
    ao.updateGtaoMaterial({ radius: 0.32, distanceExponent: 1.5, thickness: 0.6, scale: 1.0, samples: 12, distanceFallOff: 1.0 });
    ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 4, rings: 2, samples: 12 });
    ao.blendIntensity = 0.85;
    const hide = ao._overrideVisibility.bind(ao);
    ao._overrideVisibility = () => {
      hide();
      this.scene.traverse((o) => { if (o.visible && (o.userData.noAO || (o.isMesh && o.material && o.material.transparent))) { o.visible = false; ao._visibilityCache.push(o); } });
    };
    c.addPass(ao);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.1, 0.5, 2.2); c.addPass(this.bloom);
    c.addPass(new OutputPass());
  }
  setQuality(hq) { if (this.composer) { this.ao.enabled = hq; this.bloom.enabled = hq; } }
  render() { if (this.composer) this.composer.render(); else this.renderer.render(this.scene, this.camera); }
  // pide una imagen nueva (con la mejor calidad en cuanto se quede quieta)
  invalidate() { this.needs = true; this.hq = false; }
  shadowDirty() { this.renderer.shadowMap.needsUpdate = true; }

  // ---------- materiales ----------
  woodMat(id, tint) {
    const key = `w:${id}:${tint || ''}`;
    if (!this.cache.has(key)) {
      const w = byId(WOODS, id);
      const t = woodTextures(w.c, w.seed, this.aniso);
      this.cache.set(key, new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, normalScale: new THREE.Vector2(0.85, 0.85), roughness: 0.66, metalness: 0, color: tint || '#ffffff', envMapIntensity: 0.45 }));
    }
    return this.cache.get(key);
  }
  std(key, props) { if (!this.cache.has(key)) this.cache.set(key, new THREE.MeshStandardMaterial(props)); return this.cache.get(key); }
  glassMat() {
    if (!this.cache.has('glass')) this.cache.set('glass', new THREE.MeshStandardMaterial({ color: '#cfe4e8', map: glassTexture(), roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.13, envMapIntensity: 1.1, side: THREE.DoubleSide, depthWrite: false }));
    return this.cache.get('glass');
  }
  disposeGroup(g) {
    const shared = new Set(); this.cache.forEach((v) => { if (v && v.isMaterial) shared.add(v); });
    g.traverse((o) => {
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (!shared.has(m)) m.dispose(); });
      if (o.isLight && o.dispose) o.dispose();
    });
    while (g.children.length) g.remove(g.children[0]);
  }

  // ---------- piezas: se juntan por grupo y material para dibujarlas de a pocas ----------
  put(parent, geo, mat, o = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo;
    if (g !== geo) geo.dispose();
    Object.keys(g.attributes).forEach((k) => { if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); });
    const key = `${mat.uuid}|${o.cast === false ? 0 : 1}|${o.recv === false ? 0 : 1}|${o.order || 0}|${o.surface ? 1 : 0}`;
    let m = this._acc.get(parent); if (!m) this._acc.set(parent, (m = new Map()));
    let e = m.get(key); if (!e) m.set(key, (e = { mat, geos: [], o }));
    e.geos.push(g);
  }
  flush() {
    this._acc.forEach((m, parent) => m.forEach((e) => {
      const geo = e.geos.length === 1 ? e.geos[0] : mergeGeometries(e.geos, false);
      if (e.geos.length > 1) e.geos.forEach((q) => q.dispose());
      if (!geo) return;
      const mesh = new THREE.Mesh(geo, e.mat);
      mesh.castShadow = e.o.cast !== false; mesh.receiveShadow = e.o.recv !== false;
      if (e.o.order) mesh.renderOrder = e.o.order;
      if (e.o.surface) mesh.userData.surface = true;
      parent.add(mesh);
    }));
    this._acc = new Map();
  }
  // caja por límites; las UV siguen metros para que la veta no se estire
  box(parent, x0, x1, y0, y1, z0, z1, mat, o = {}) {
    const sx = Math.max(0.001, x1 - x0), sy = Math.max(0.001, y1 - y0), sz = Math.max(0.001, z1 - z0);
    const g = o.round ? new RoundedBoxGeometry(sx, sy, sz, 3, o.round) : new THREE.BoxGeometry(sx, sy, sz);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    if (o.uv !== false) {
      worldUV(g, IDENT);
      if (o.swap) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i)); uv.needsUpdate = true; }
    }
    this.put(parent, g, mat, o);
  }
  // pieza redonda u otra forma, con posición, giro y escala
  shp(parent, geo, mat, pos, rot, scale, o = {}) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot || [0, 0, 0]))), new THREE.Vector3(...(scale || [1, 1, 1])));
    const g = geo.clone().applyMatrix4(m);
    if (o.world) worldUV(g, IDENT);
    this.put(parent, g, mat, o);
  }
  cyl(parent, r0, r1, len, mat, pos, rot, seg = 16, o = {}) { this.shp(parent, new THREE.CylinderGeometry(r0, r1, len, seg), mat, pos, rot, null, o); }

  // ---------- construcción ----------
  update(st) {
    const { W, D, H } = this.build(st);
    this.setView(this.view, !this.userMoved && !this.tween);
    this.applyNight(this.night);
    const s = Math.max(W, D, H);
    this.key.position.set(s * 1.0 + 2, s * 2.2 + 3, s * 1.3 + 2.5); this.key.target.position.set(0, 0.8, 0);
    const sc = this.key.shadow.camera; sc.left = -s * 1.6; sc.right = s * 1.6; sc.top = s * 1.6; sc.bottom = -s * 1.6; sc.updateProjectionMatrix();
    this.fill.position.set(0, H - 0.35, 0); this.fill.distance = s * 4;
    if (this.contact) this.contact.scale.set(W + 1.5, D + 1.5, 1);
    this.hover = null; this.helper.visible = false;
    this.shadowDirty(); this.invalidate();
  }
  // solo la cabina (sin cámara ni luces del cuarto): la usa también el simulador de piscinas
  build(st) {
    this.state = st;
    this._acc = new Map(); this.items = {}; this.surfaces = []; this.irGlow = [];
    const L = this.L = computeLayout(st);
    const { W, D, H } = L;
    this.disposeGroup(this.cabin);
    const mk = (n) => { const g = new THREE.Group(); g.name = n; this.cabin.add(g); return g; };
    const P = this.parts = { front: mk('front'), back: mk('back'), left: mk('left'), right: mk('right'), ceil: mk('ceil'), inner: mk('inner') };
    const wallM = this.woodMat(st.wallWood), ceilM = this.woodMat(st.ceilWood), extM = this.woodMat(st.extWood), benchM = this.woodMat(st.benchWood);
    const dark = this.std('dark', { color: '#26282c', roughness: 0.5, metalness: 0.5 });
    const trimM = this.woodMat(st.extWood, '#d9cfc2');
    const hy = H - 0.09, oT = 0.055;

    // muros de fondo y laterales: capa exterior e interior
    const slab = (grp, x0, x1, y0, y1, z0, z1, side) => {
      // side: 'z-' | 'z+' | 'x-' | 'x+' (hacia dónde mira el exterior)
      if (side === 'z-') { this.box(grp, x0, x1, y0, y1, z0, z0 + oT, extM); this.box(grp, x0, x1, y0, y1, z0 + oT, z1, wallM); }
      else if (side === 'z+') { this.box(grp, x0, x1, y0, y1, z1 - oT, z1, extM); this.box(grp, x0, x1, y0, y1, z0, z1 - oT, wallM); }
      else if (side === 'x-') { this.box(grp, x0, x0 + oT, y0, y1, z0, z1, extM); this.box(grp, x0 + oT, x1, y0, y1, z0, z1, wallM); }
      else { this.box(grp, x1 - oT, x1, y0, y1, z0, z1, extM); this.box(grp, x0, x1 - oT, y0, y1, z0, z1, wallM); }
    };
    slab(P.back, -W / 2, W / 2, 0, hy, -D / 2, -D / 2 + 0.09, 'z-');
    slab(P.left, -W / 2, -W / 2 + 0.09, 0, hy, -D / 2 + 0.09, D / 2 - 0.09, 'x-');
    slab(P.right, W / 2 - 0.09, W / 2, 0, hy, -D / 2 + 0.09, D / 2 - 0.09, 'x+');
    // techo: tablas por dentro y cubierta con volado por fuera
    this.box(P.ceil, -W / 2, W / 2, hy, H - oT, -D / 2, D / 2, ceilM);
    this.box(P.ceil, -W / 2 - 0.035, W / 2 + 0.035, H - oT, H + 0.012, -D / 2 - 0.035, D / 2 + 0.035, extM);
    this.box(P.ceil, -W / 2 - 0.035, W / 2 + 0.035, H - oT - 0.02, H - oT, -D / 2 - 0.035, D / 2 + 0.035, dark, { cast: false });

    // frente: tramos de madera alrededor de la puerta y los vidrios
    const fz0 = D / 2 - 0.09, fz1 = D / 2;
    const ops = L.front.slice().sort((a, b) => a.x0 - b.x0);
    let cur = -W / 2;
    ops.forEach((o) => { if (o.x0 - cur > 0.004) slab(P.front, cur, o.x0, 0, hy, fz0, fz1, 'z+'); cur = o.x1; });
    if (W / 2 - cur > 0.004) slab(P.front, cur, W / 2, 0, hy, fz0, fz1, 'z+');
    const glass = this.glassMat();
    const frameM = this.std('frame', { color: '#1d1f22', roughness: 0.42, metalness: 0.65, envMapIntensity: 0.9 });
    const steel = this.steel();
    ops.forEach((o) => {
      const h = Math.min(o.h, hy);
      if (hy - h > 0.004) slab(P.front, o.x0, o.x1, h, hy, fz0, fz1, 'z+');
      const zc = D / 2 - 0.045;
      if (o.kind === 'glass') {
        this.box(P.front, o.x0 + 0.02, o.x1 - 0.02, 0.03, h - 0.02, zc - 0.006, zc + 0.006, glass, { uv: false, cast: false, order: 3 });
        [[o.x0, o.x0 + 0.03, 0, h], [o.x1 - 0.03, o.x1, 0, h]].forEach(([a, b, c, d]) => this.box(P.front, a, b, c, d, zc - 0.02, zc + 0.02, frameM, { uv: false }));
        this.box(P.front, o.x0, o.x1, 0, 0.035, zc - 0.02, zc + 0.02, frameM, { uv: false });
        this.box(P.front, o.x0, o.x1, h - 0.03, h, zc - 0.02, zc + 0.02, frameM, { uv: false });
      }
      if (o.kind === 'door') {
        const rightHinge = L.side === 'left';           // la manija queda del lado contrario a las bisagras
        if (!o.glass) {
          this.box(P.front, o.x0 + 0.012, o.x1 - 0.012, 0.02, h, D / 2 - 0.035, D / 2 - 0.005, extM);
          this.box(P.front, o.x0 + 0.012, o.x1 - 0.012, 0.02, h, D / 2 - 0.07, D / 2 - 0.035, wallM);
          [[o.x0, o.x0 + 0.012, 0, h], [o.x1 - 0.012, o.x1, 0, h]].forEach(([a, b, c, d]) => this.box(P.front, a, b, c, d, D / 2 - 0.09, D / 2 - 0.004, dark, { uv: false, cast: false }));
          this.box(P.front, o.x0, o.x1, h - 0.012, h, D / 2 - 0.09, D / 2 - 0.004, dark, { uv: false, cast: false });
        } else {
          this.box(P.front, o.x0 + 0.03, o.x1 - 0.03, 0.04, h - 0.03, zc - 0.006, zc + 0.006, glass, { uv: false, cast: false, order: 3 });
          [[o.x0, o.x0 + 0.04, 0, h], [o.x1 - 0.04, o.x1, 0, h]].forEach(([a, b, c, d]) => this.box(P.front, a, b, c, d, zc - 0.025, zc + 0.025, frameM, { uv: false }));
          this.box(P.front, o.x0, o.x1, h - 0.04, h, zc - 0.025, zc + 0.025, frameM, { uv: false }); this.box(P.front, o.x0, o.x1, 0, 0.04, zc - 0.025, zc + 0.025, frameM, { uv: false });
        }
        this.box(P.front, o.x0, o.x1, 0, 0.018, D / 2 - 0.1, D / 2 + 0.012, steel, { uv: false });
        const hx = rightHinge ? o.x1 - 0.09 : o.x0 + 0.09, hy0 = Math.min(1.25, h * 0.55);
        [[D / 2 + 0.05, D / 2], [D / 2 - 0.13, D / 2 - 0.08]].forEach(([zOut, zIn]) => {
          this.cyl(P.front, 0.0125, 0.0125, 0.62, steel, [hx, hy0, zOut], null, 14);
          [-0.24, 0.24].forEach((dy) => this.cyl(P.front, 0.007, 0.007, Math.abs(zOut - zIn) + 0.01, steel, [hx, hy0 + dy, (zOut + zIn) / 2], [Math.PI / 2, 0, 0], 8));
        });
        const bx = rightHinge ? o.x0 + 0.006 : o.x1 - 0.006;
        [0.2, h * 0.5, h - 0.2].forEach((by) => this.cyl(P.front, 0.011, 0.011, 0.1, dark, [bx, by, D / 2 - 0.045], null, 10));
      }
    });

    // zócalo oscuro, esquineros y remate del techo
    const sk = (grp, x0, x1, z0, z1) => this.box(grp, x0, x1, 0, 0.07, z0, z1, dark, { uv: false });
    sk(P.back, -W / 2 - 0.008, W / 2 + 0.008, -D / 2 - 0.008, -D / 2 + 0.03);
    sk(P.left, -W / 2 - 0.008, -W / 2 + 0.03, -D / 2 + 0.03, D / 2 + 0.008);
    sk(P.right, W / 2 - 0.03, W / 2 + 0.008, -D / 2 + 0.03, D / 2 + 0.008);
    let c0 = -W / 2;
    ops.concat([{ x0: W / 2, x1: W / 2 }]).forEach((o) => { if (o.x0 - c0 > 0.01) sk(P.front, c0 - (c0 === -W / 2 ? 0.008 : 0), o.x0 + (o.x0 === W / 2 ? 0.008 : 0), D / 2 - 0.03, D / 2 + 0.008); c0 = o.x1; });
    const post = (grp, x, z) => this.box(grp, x - 0.03, x + 0.03, 0.07, hy, z - 0.03, z + 0.03, trimM, { swap: true });
    post(P.left, -W / 2 + 0.004, -D / 2 + 0.004); post(P.right, W / 2 - 0.004, -D / 2 + 0.004); post(P.left, -W / 2 + 0.004, D / 2 - 0.004); post(P.right, W / 2 - 0.004, D / 2 - 0.004);

    this.buildFloor(P.inner, L, st);
    this.buildBenches(P.inner, L, st, benchM);
    this.buildLights(P.inner, L, st);
    this.buildItems(P.inner, L, st, benchM, dark);
    this.flush();
    P.inner.traverse((m) => { if (m.userData.surface) this.surfaces.push(m); });
    return L;
  }

  steel() { return this.std('steel', { color: '#c9ccd1', roughness: 0.34, metalness: 0.9, envMapIntensity: 1.1 }); }

  // tarimas del piso y asientos: tablillas con juntas
  slats(g, x0, x1, z0, z1, y0, y1, mat, alongZ, w = 0.068, gap = 0.009) {
    const span = alongZ ? x1 - x0 : z1 - z0, n = Math.max(1, Math.round((span + gap) / (w + gap))), sw = (span - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      const a = (alongZ ? x0 : z0) + i * (sw + gap);
      if (alongZ) this.box(g, a, a + sw, y0, y1, z0, z1, mat, { swap: true, surface: true });
      else this.box(g, x0, x1, y0, y1, a, a + sw, mat, { surface: true });
    }
  }

  buildFloor(g, L, st) {
    const { iw, id } = L;
    if (st.floor === 'tiles') return;
    const board = this.woodMat(st.benchWood, '#e0d4bf'), under = this.std('rubber', { color: '#2c2d30', roughness: 0.95, metalness: 0 });
    if (st.floor === 'rubber-boards') this.box(g, -iw / 2, iw / 2, 0, 0.012, -id / 2, id / 2, under, { uv: false, cast: false });
    for (let i = 0; i < 4; i++) { const x = -iw / 2 + 0.1 + i * ((iw - 0.2) / 3); this.box(g, x - 0.025, x + 0.025, 0.012, 0.03, -id / 2 + 0.01, id / 2 - 0.01, this.woodMat(st.benchWood, '#7d6c58'), { cast: false }); }
    this.slats(g, -iw / 2 + 0.01, iw / 2 - 0.01, -id / 2 + 0.01, id / 2 - 0.01, 0.03, 0.05, board, true, 0.085, 0.01);
  }

  buildBenches(g, L, st, benchM) {
    const base = this.woodMat(st.benchWood, '#8f7f6b');
    const led = ['led', 'both'].includes(st.lights), ledC = col(byId(LED_COLORS, st.ledColor).c);
    const lk = 'led:' + st.ledColor; if (!this.cache.has(lk)) this.cache.set(lk, new THREE.MeshBasicMaterial({ color: ledC, toneMapped: false }));
    this.ledMat = this.cache.get(lk);
    this.ledPoints = [];
    L.benches.forEach((b) => {
      const th = 0.03;
      if (b.axis === 'x') this.slats(g, b.x0, b.x1, b.z0, b.z1, b.top - th, b.top, benchM, false, 0.072, 0.008);
      else this.slats(g, b.x0, b.x1, b.z0, b.z1, b.top - th, b.top, benchM, true, 0.072, 0.008);
      if (b.axis === 'x') {
        this.box(g, b.x0 + 0.02, b.x1 - 0.02, b.top - th - 0.09, b.top - th, b.z1 - 0.045, b.z1 - 0.015, base);
        this.box(g, b.x0 + 0.02, b.x1 - 0.02, b.top - th - 0.06, b.top - th, b.z0 + 0.01, b.z0 + 0.04, base);
        const n = Math.max(2, Math.round((b.x1 - b.x0) / 0.9) + 1);
        for (let i = 0; i < n; i++) { const x = b.x0 + 0.05 + i * ((b.x1 - b.x0 - 0.1) / (n - 1)); this.box(g, x - 0.025, x + 0.025, 0.04, b.top - th, b.z1 - 0.08, b.z1 - 0.03, base, { swap: true }); }
      } else {
        const lf = (b.x0 + b.x1) / 2 < 0, xe = lf ? b.x1 : b.x0;
        this.box(g, lf ? xe - 0.045 : xe + 0.015, lf ? xe - 0.015 : xe + 0.045, b.top - th - 0.09, b.top - th, b.z0 + 0.02, b.z1 - 0.02, base, { swap: true });
        const n = Math.max(2, Math.round((b.z1 - b.z0) / 0.9) + 1);
        for (let i = 0; i < n; i++) { const z = b.z0 + 0.05 + i * ((b.z1 - b.z0 - 0.1) / (n - 1)); this.box(g, lf ? xe - 0.08 : xe + 0.03, lf ? xe - 0.03 : xe + 0.08, 0.04, b.top - th, z - 0.025, z + 0.025, base, { swap: true }); }
      }
      if (led) {
        if (b.axis === 'x') this.box(g, b.x0 + 0.05, b.x1 - 0.05, b.top - th - 0.115, b.top - th - 0.1, b.z1 - 0.012, b.z1 - 0.004, this.ledMat, { uv: false, cast: false, recv: false });
        else { const lf = (b.x0 + b.x1) / 2 < 0; const xe = lf ? b.x1 : b.x0; this.box(g, lf ? xe - 0.012 : xe + 0.004, lf ? xe - 0.004 : xe + 0.012, b.top - th - 0.115, b.top - th - 0.1, b.z0 + 0.05, b.z1 - 0.05, this.ledMat, { uv: false, cast: false, recv: false }); }
        const lx = b.axis === 'x' ? (b.x0 + b.x1) / 2 : ((b.x0 + b.x1) / 2 < 0 ? b.x1 + 0.1 : b.x0 - 0.1), lz = b.axis === 'x' ? b.z1 + 0.1 : (b.z0 + b.z1) / 2;
        if (b.tier === 'upper' && this.ledPoints.length < 3) { const p = new THREE.PointLight(ledC, 0, 3.2, 1.8); p.position.set(lx, b.top - 0.25, lz); g.add(p); this.ledPoints.push(p); }
      }
    });
    this.hasLed = led;
    // respaldos de madera
    if ((st.extras || []).includes('backrest')) {
      L.benches.filter((b) => b.tier === 'upper').forEach((b) => {
        const len = b.axis === 'x' ? b.x1 - b.x0 : b.z1 - b.z0, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, left = cx < 0;
        for (let i = 0; i < 4; i++) {
          const y = b.top + 0.1 + i * 0.1;
          if (b.axis === 'x') this.shp(g, new THREE.BoxGeometry(len - 0.12, 0.085, 0.03), benchM, [cx, y, b.z0 + 0.07 - i * 0.012], [-0.14, 0, 0], null, { world: true });
          else this.shp(g, new THREE.BoxGeometry(0.03, 0.085, len - 0.12), benchM, [left ? b.x0 + 0.07 - i * 0.012 : b.x1 - 0.07 + i * 0.012, y, cz], [0, 0, left ? 0.14 : -0.14], null, { world: true });
        }
      });
    }
  }

  buildLights(g, L, st) {
    const spots = ['spots', 'both'].includes(st.lights);
    this.spotLight = null;
    if (spots) {
      const lamp = new THREE.MeshBasicMaterial({ color: '#fff0d0', toneMapped: false }), ring = this.std('lampring', { color: '#2b2d31', roughness: 0.4, metalness: 0.7 });
      const pos = [[-L.iw * 0.22, -L.id * 0.2], [L.iw * 0.22, -L.id * 0.2], [-L.iw * 0.22, L.id * 0.12], [L.iw * 0.22, L.id * 0.12]];
      pos.forEach(([x, z]) => {
        this.cyl(g, 0.06, 0.06, 0.012, ring, [x, L.H - 0.094, z], null, 24);
        this.cyl(g, 0.043, 0.043, 0.012, lamp, [x, L.H - 0.101, z], null, 24, { cast: false, recv: false });
      });
      this.spotLight = new THREE.PointLight('#ffd9a8', 0, 7, 1.5); this.spotLight.position.set(0, L.H - 0.3, 0); g.add(this.spotLight);
    }
  }

  // ---------- piezas que se pueden mover: cada una en su propio grupo ----------
  item(parent, id, pose) {
    const grp = new THREE.Group(); grp.name = id; grp.userData.item = id;
    grp.position.set(pose.x, pose.y || 0, pose.z); grp.rotation.y = pose.rot || 0;
    parent.add(grp); this.items[id] = { id, group: grp, kind: pose.kind };
    return grp;
  }
  stones(g, cx, cy, cz, rx, rz, n, seed) {
    const R = rng(seed), mats = ['#4a4844', '#5d5a54', '#6d6a63', '#3f3d3a'].map((c, i) => this.std('stone' + i, { color: c, roughness: 0.93, metalness: 0 }));
    for (let i = 0; i < n; i++) {
      const r = 0.042 + R() * 0.03;
      this.shp(g, stoneGeometry(i % 5), mats[(R() * mats.length) | 0], [cx + (R() - 0.5) * rx, cy + R() * 0.07, cz + (R() - 0.5) * rz], [R() * 3, R() * 3, R() * 3], [r * (1 + R() * 0.3), r * (0.85 + R() * 0.3), r * (1 + R() * 0.3)]);
    }
  }
  // brillo de los infrarrojos: se intensifica de noche
  glowMat(key, props, base) {
    const m = this.std(key, props); if (!this.irGlow.some((q) => q.m === m)) this.irGlow.push({ m, base }); return m;
  }

  buildItems(P, L, st, benchM, dark) {
    const it = L.items, steel = this.steel();
    const metal = this.std('heater', { color: '#2b2d31', roughness: 0.4, metalness: 0.72, envMapIntensity: 1.1 });
    this.fireMat = this.std('fire', { color: '#ff7a2b', emissive: '#ff5a14', emissiveIntensity: 0.9, roughness: 0.6 });

    // estufa
    const h = it.heater;
    if (h) {
      const g = this.item(P, 'heater', h);
      const slots = (x0, x1, y0, y1, z, n) => { for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n; this.box(g, x - 0.007, x + 0.007, y0, y1, z, z + 0.006, dark, { uv: false, cast: false }); } };
      if (h.kind === 'floor') {
        this.box(g, -0.25, 0.25, 0.05, 0.78, -0.2, 0.2, metal, { uv: false, round: 0.012 });
        this.box(g, -0.19, 0.19, 0.58, 0.68, 0.196, 0.208, this.fireMat, { uv: false, cast: false });
        slots(-0.2, 0.2, 0.14, 0.5, 0.196, 9);
        [[-0.2, -0.15], [0.2, -0.15], [-0.2, 0.15], [0.2, 0.15]].forEach(([dx, dz]) => this.cyl(g, 0.018, 0.022, 0.05, dark, [dx, 0.025, dz], null, 10));
        this.box(g, -0.25, 0.25, 0.78, 0.83, -0.2, 0.2, dark, { uv: false });
        [-0.24, 0.24].forEach((dx) => this.box(g, dx - 0.01, dx + 0.01, 0.83, 0.95, -0.19, 0.19, steel, { uv: false }));
        [-0.19, 0.19].forEach((dz) => this.box(g, -0.24, 0.24, 0.83, 0.95, dz - 0.01, dz + 0.01, steel, { uv: false }));
        this.stones(g, 0, 0.88, 0, 0.38, 0.28, 24, 5);
        this.cyl(g, 0.02, 0.02, 0.025, steel, [0.17, 0.74, 0.206], [Math.PI / 2, 0, 0], 14);
      } else if (h.kind === 'wall') {
        this.box(g, -0.3, 0.3, 0.3, 0.8, -0.12, 0.12, metal, { uv: false, round: 0.012 });
        this.box(g, -0.25, 0.25, 0.4, 0.46, 0.115, 0.13, this.fireMat, { uv: false, cast: false });
        slots(-0.25, 0.25, 0.5, 0.74, 0.116, 12);
        this.box(g, -0.3, 0.3, 0.8, 0.83, -0.12, 0.12, dark, { uv: false });
        [-0.29, 0.29].forEach((dx) => this.box(g, dx - 0.01, dx + 0.01, 0.83, 0.93, -0.11, 0.11, steel, { uv: false }));
        this.box(g, -0.3, 0.3, 0.83, 0.93, 0.1, 0.115, steel, { uv: false });
        this.stones(g, 0, 0.87, 0, 0.5, 0.16, 18, 6);
      } else {
        this.box(g, -0.26, 0.26, 0.14, 0.8, -0.26, 0.26, metal, { uv: false, round: 0.01 });
        this.box(g, -0.19, 0.19, 0.2, 0.52, 0.255, 0.27, steel, { uv: false });
        this.box(g, -0.16, 0.16, 0.23, 0.49, 0.265, 0.278, this.fireMat, { uv: false, cast: false });
        this.cyl(g, 0.014, 0.014, 0.09, steel, [0.2, 0.36, 0.285], null, 10);
        [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(([dx, dz]) => this.box(g, dx - 0.02, dx + 0.02, 0, 0.14, dz - 0.02, dz + 0.02, dark, { uv: false }));
        this.box(g, -0.27, 0.27, 0.8, 0.84, -0.27, 0.27, dark, { uv: false });
        this.stones(g, 0, 0.88, 0, 0.34, 0.34, 18, 7);
        const len = L.H + 0.45 - 0.84;
        this.cyl(g, 0.055, 0.055, len, metal, [0, 0.84 + len / 2, 0], null, 20);
        [0.9, 1.4, L.H - 0.3].forEach((y) => this.cyl(g, 0.066, 0.066, 0.025, dark, [0, y, 0], null, 20));
      }
      // barandilla de seguridad, solo en los lados libres
      if (h.kind !== 'wall') {
        const off = 0.42, r = h.rail || {};
        const bar = (x0, x1, z0, z1) => [0.62, 0.28].forEach((y) => this.box(g, Math.min(x0, x1) - 0.02, Math.max(x0, x1) + 0.02, y, y + 0.04, Math.min(z0, z1) - 0.02, Math.max(z0, z1) + 0.02, benchM, { cast: false }));
        const pole = (x, z) => this.box(g, x - 0.025, x + 0.025, 0.04, 0.7, z - 0.025, z + 0.025, benchM, { cast: false, swap: true });
        if (r.l) bar(-off, -off, -off, off); if (r.r) bar(off, off, -off, off); if (r.b) bar(-off, off, -off, -off); if (r.f) bar(-off, off, off, off);
        [[-off, -off, r.l || r.b], [off, -off, r.r || r.b], [-off, off, r.l || r.f], [off, off, r.r || r.f]].forEach(([x, z, on]) => { if (on) pole(x, z); });
      }
    }

    // cubo con cucharón
    if (it.bucket) {
      const g = this.item(P, 'bucket', it.bucket), wood = this.woodMat('alamo-t'), band = this.std('band', { color: '#8c8f95', roughness: 0.3, metalness: 0.95, side: THREE.DoubleSide });
      this.shp(g, new THREE.CylinderGeometry(0.13, 0.11, 0.25, 32), wood, [0, 0.125, 0]);
      this.cyl(g, 0.118, 0.118, 0.004, this.std('bwater', { color: '#2b2118', roughness: 0.15, metalness: 0.2 }), [0, 0.2, 0], null, 32, { cast: false });
      [0.045, 0.2].forEach((y) => { const rr = 0.11 + (y / 0.25) * 0.02 + 0.003; this.shp(g, new THREE.CylinderGeometry(rr, rr, 0.016, 32, 1, true), band, [0, y, 0]); });
      this.shp(g, new THREE.TorusGeometry(0.115, 0.007, 8, 24, Math.PI), band, [0, 0.25, 0], [0, Math.PI / 2, 0]);
      this.shp(g, new THREE.SphereGeometry(0.05, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), wood, [0, 0.26, 0], [Math.PI, 0, 0], [1, 0.75, 1]);
      this.shp(g, new THREE.CylinderGeometry(0.011, 0.011, 0.5, 10), wood, [0.17, 0.4, 0], [0, 0, -0.62]);
    }
    // termo-higrómetro de dos esferas, en la pared
    if (it.thermo) {
      const g = this.item(P, 'thermo', it.thermo), wood = this.woodMat('alamo-t'), face = this.std('face', { color: '#f3efe6', roughness: 0.6 }), needleM = this.std('needle', { color: '#b02a1a', roughness: 0.5 }), tick = this.std('tick', { color: '#3a352e', roughness: 0.6 });
      this.box(g, -0.15, 0.15, -0.07, 0.07, 0, 0.03, wood, { round: 0.012 });
      [-0.075, 0.075].forEach((dx, k) => {
        this.cyl(g, 0.054, 0.054, 0.012, steel, [dx, 0, 0.034], [Math.PI / 2, 0, 0], 32);
        this.cyl(g, 0.047, 0.047, 0.014, face, [dx, 0, 0.036], [Math.PI / 2, 0, 0], 32);
        for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; this.shp(g, new THREE.BoxGeometry(0.0025, i % 3 === 0 ? 0.011 : 0.006, 0.002), tick, [dx + Math.sin(a) * 0.038, Math.cos(a) * 0.038, 0.0435], [0, 0, -a]); }
        this.shp(g, new THREE.BoxGeometry(0.004, 0.036, 0.003), needleM, [dx + 0.006, 0.014, 0.046], [0, 0, k ? -0.5 : -1.0]);
      });
    }
    // toalla doblada
    if (it.towel) {
      const g = this.item(P, 'towel', it.towel), ub = L.benches.find((q) => q.tier === 'upper'), along = ub ? ub.axis === 'x' : true;
      this.shp(g, new RoundedBoxGeometry(along ? 0.42 : 0.3, 0.07, along ? 0.3 : 0.42, 4, 0.03), this.std('towel', { color: '#efe9dd', roughness: 0.96, metalness: 0 }), [0, 0.035, 0]);
      this.shp(g, new RoundedBoxGeometry(along ? 0.43 : 0.31, 0.012, along ? 0.055 : 0.43, 2, 0.004), this.std('towelstripe', { color: '#8a6a4a', roughness: 0.95 }), [0, 0.0715, 0]);
    }
    // infrarrojos
    Object.keys(it).filter((k) => k.startsWith('ir:')).forEach((k) => this.buildIR(this.item(P, k, it[k]), it[k], st.irType, benchM));
  }

  // tres tecnologías, cada una con su aspecto (el origen está en el centro del panel, pegado a la pared)
  buildIR(g, p, type, benchM) {
    const w = p.w, h = p.h;
    const face = this.glowMat('irface', { color: '#241210', emissive: '#d4300e', emissiveIntensity: 0.12, roughness: 0.55 }, 0.12);
    const slatM = this.std('irslat', { color: '#241210', roughness: 0.5, metalness: 0.2 });
    const frame = (fw, depth) => {
      [[-w / 2, -w / 2 + fw, -h / 2, h / 2], [w / 2 - fw, w / 2, -h / 2, h / 2]].forEach(([a, b, c, d]) => this.box(g, a, b, c, d, 0, depth, benchM, { round: 0.004, swap: true }));
      [[-w / 2 + fw, w / 2 - fw, -h / 2, -h / 2 + fw], [-w / 2 + fw, w / 2 - fw, h / 2 - fw, h / 2]].forEach(([a, b, c, d]) => this.box(g, a, b, c, d, 0, depth, benchM, { round: 0.004 }));
    };
    if (type === 'ceramic') {
      // módulo angosto: carcasa oscura, reflector pulido y cinco resistencias cerámicas
      const ceram = this.glowMat('irceram', { color: '#b8693a', emissive: '#ff5a14', emissiveIntensity: 0.7, roughness: 0.5 }, 0.7);
      this.box(g, -w / 2, w / 2, -h / 2, h / 2, 0, 0.09, this.std('heater', { color: '#2b2d31', roughness: 0.4, metalness: 0.72 }), { uv: false, round: 0.01 });
      this.box(g, -w / 2 + 0.03, w / 2 - 0.03, -h / 2 + 0.05, h / 2 - 0.05, 0.085, 0.092, this.std('irreflect', { color: '#e6e0d6', roughness: 0.18, metalness: 1 }), { uv: false });
      for (let i = 0; i < 5; i++) this.cyl(g, 0.017, 0.017, w - 0.07, ceram, [0, -h / 2 + 0.14 + i * ((h - 0.28) / 4), 0.115], [0, 0, Math.PI / 2], 14, { cast: false });
      for (let i = 0; i < 12; i++) this.box(g, -w / 2 + 0.035, w / 2 - 0.035, -h / 2 + 0.07 + i * ((h - 0.14) / 11) - 0.004, -h / 2 + 0.07 + i * ((h - 0.14) / 11) + 0.004, 0.14, 0.15, slatM, { uv: false, cast: false });
      this.box(g, -w / 2 - 0.01, w / 2 + 0.01, h / 2, h / 2 + 0.03, 0, 0.1, benchM, { round: 0.004 }); this.box(g, -w / 2 - 0.01, w / 2 + 0.01, -h / 2 - 0.03, -h / 2, 0, 0.1, benchM, { round: 0.004 });
      return;
    }
    // paneles (carbono y espectro completo): marco de madera, cara oscura que brilla y rejilla de listones
    frame(0.035, 0.055);
    this.box(g, -w / 2 + 0.035, w / 2 - 0.035, -h / 2 + 0.035, h / 2 - 0.035, 0.012, 0.028, face, { uv: false, cast: false });
    const n = Math.round((w - 0.07) / 0.045), sw = 0.02, step = (w - 0.07 - sw) / (n - 1);
    for (let i = 0; i < n; i++) { const x = -w / 2 + 0.035 + sw / 2 + i * step; this.box(g, x - sw / 2, x + sw / 2, -h / 2 + 0.035, h / 2 - 0.035, 0.032, 0.05, slatM, { uv: false, cast: false }); }
    if (type === 'full') {
      // dos lámparas de luz roja (infrarrojo cercano) con aro metálico
      const lamp = this.glowMat('irlamp', { color: '#e8281a', emissive: '#ff1a0a', emissiveIntensity: 0.9, roughness: 0.3 }, 0.9);
      [[-w * 0.24, h * 0.22], [w * 0.24, h * 0.22]].forEach(([x, y]) => {
        this.cyl(g, 0.062, 0.062, 0.022, this.steel(), [x, y, 0.05], [Math.PI / 2, 0, 0], 28);
        this.shp(g, new THREE.SphereGeometry(0.05, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), lamp, [x, y, 0.058], [Math.PI / 2, 0, 0], [1, 0.55, 1], { cast: false });
      });
    }
  }

  // ---------- arrastrar piezas ----------
  initDrag() {
    this.ray = new THREE.Raycaster(); this.ptr = new THREE.Vector2(); this.drag = null; this.hover = null;
    this.helper = new THREE.Box3Helper(new THREE.Box3(), new THREE.Color('#ffffff'));
    this.helper.material.depthTest = false; this.helper.material.transparent = true; this.helper.material.opacity = 0.85;
    this.helper.renderOrder = 20; this.helper.visible = false; this.helper.userData.noAO = true; this.scene.add(this.helper);
    const host = this.host;
    this._down = (e) => this.dragDown(e); this._hover = (e) => this.dragHover(e); this._move = (e) => this.dragMove(e); this._up = (e) => this.dragUp(e);
    host.addEventListener('pointerdown', this._down, true); host.addEventListener('pointermove', this._hover);
    window.addEventListener('pointermove', this._move); window.addEventListener('pointerup', this._up); window.addEventListener('pointercancel', this._up);
  }
  aim(e) {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(this.ptr, this.camera);
  }
  // la pieza pequeña tiene prioridad sobre los infrarrojos y la estufa (si no, un termómetro delante de un panel no se podría tomar)
  pickItem(e) {
    this.aim(e);
    const rank = (id) => (id === 'heater' ? 2 : id.startsWith('ir:') ? 1 : 0);
    let best = null;
    this.ray.intersectObjects(Object.values(this.items).map((q) => q.group), true).forEach((hit) => {
      let o = hit.object; while (o && !o.userData.item) o = o.parent;
      const it = o && this.items[o.userData.item];
      if (it && (!best || rank(it.id) < rank(best.id))) best = it;
    });
    return best;
  }
  showHelper(item) {
    if (!item) { if (this.helper.visible) { this.helper.visible = false; this.invalidate(); } return; }
    this.helper.box.setFromObject(item.group).expandByScalar(0.03); this.helper.visible = false; this.invalidate();
  }
  // elemento elegido (para girarlo desde la vista principal)
  select(id) { if (this.selected === id) return; this.selected = id; if (this.onSelect) this.onSelect(id); }
  selectedScreen() {
    const it = this.selected && this.items[this.selected]; if (!it) return null;
    const el = this.renderer.domElement, p = it.group.position, v = new THREE.Vector3(p.x, p.y + 0.95, p.z).project(this.camera);
    return { id: this.selected, x: (v.x * 0.5 + 0.5) * el.clientWidth, y: (-v.y * 0.5 + 0.5) * el.clientHeight, show: v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05 };
  }
  dragHover(e) {
    if (this.drag || !this.running) return;
    const item = this.pickItem(e);
    if ((item && item.id) !== (this.hover && this.hover.id)) { this.hover = item; this.showHelper(item); this.host.style.cursor = item ? 'grab' : ''; }
  }
  dragDown(e) {
    if (!this.running || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const item = this.pickItem(e);
    this.select(item ? item.id : null);
    if (!item) return;
    e.stopPropagation(); e.preventDefault();
    this.controls.enabled = false; this.tween = null; this.drag = { id: item.id, value: null };
    this.host.style.cursor = 'grabbing'; this.showHelper(item);
    if (this.onInteract) this.onInteract();
  }
  // punto del piso, de una banca o de una pared bajo el puntero, según el tipo de pieza
  dragTarget(id) {
    const L = this.L, p = new THREE.Vector3();
    if (id === 'heater' && L.items.heater.kind !== 'wall') {
      return this.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -L.floorY), p) ? { x: p.x, z: p.z } : null;
    }
    if (id === 'bucket' || id === 'towel') {
      const hit = this.ray.intersectObjects(this.surfaces, false).find((q) => q.face && q.face.normal.y > 0.6);
      if (hit) return { x: hit.point.x, z: hit.point.z };
      return this.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -L.floorY), p) ? { x: p.x, z: p.z } : null;
    }
    // pared del fondo, izquierda o derecha (la que quede más cerca de la cámara)
    const walls = [{ wall: 'back', n: [0, 0, 1], d: L.id / 2 }, { wall: 'left', n: [1, 0, 0], d: L.iw / 2 }, { wall: 'right', n: [-1, 0, 0], d: L.iw / 2 }];
    let best = null;
    walls.forEach((w) => {
      const plane = new THREE.Plane(new THREE.Vector3(...w.n), w.d), q = new THREE.Vector3();
      if (!this.ray.ray.intersectPlane(plane, q)) return;
      const t = q.distanceTo(this.ray.ray.origin), inside = q.y > 0 && q.y < L.ih && Math.abs(w.wall === 'back' ? q.x : q.z) < (w.wall === 'back' ? L.iw : L.id) / 2 + 0.05;
      if (inside && (!best || t < best.t)) best = { t, wall: w.wall, u: w.wall === 'back' ? q.x : q.z, y: q.y };
    });
    if (!best) return null;
    return id === 'heater' ? { wall: best.wall, u: best.u } : { wall: best.wall, u: best.u, y: best.y };
  }
  dragMove(e) {
    if (!this.drag) return;
    this.aim(e);
    const v = this.dragTarget(this.drag.id);
    if (!v) return;
    this.drag.value = v;
    const L2 = computeLayout({ ...this.state, pos: { ...(this.state.pos || {}), [this.drag.id]: v } }), p = L2.items[this.drag.id], item = this.items[this.drag.id];
    if (!p || !item) return;
    item.group.position.set(p.x, p.y || 0, p.z); item.group.rotation.y = p.rot || 0;
    this.helper.box.setFromObject(item.group).expandByScalar(0.03);
    this.lastMove = performance.now(); this.shadowDirty(); this.invalidate();
  }
  dragUp() {
    if (!this.drag) return;
    const d = this.drag; this.drag = null;
    this.controls.enabled = true; this.host.style.cursor = this.hover ? 'grab' : '';
    if (d.value && this.onMove) this.onMove(d.id, d.value);
    this.invalidate();
  }

  // ---------- día / noche, vistas ----------
  setNight(on, instant) { this.nightTarget = on ? 1 : 0; if (instant) { this.night = this.nightTarget; this.applyNight(this.night); } this.invalidate(); }
  applyNight(n) {
    const bgKey = n < 0.5 ? 'd' : 'n';
    if (this.bgKey !== bgKey) { this.bgKey = bgKey; if (this.scene.background && this.scene.background.dispose) this.scene.background.dispose(); this.scene.background = backdropTexture(n); }
    this.scene.fog.color.copy(col('#d6d1c7').lerp(col('#0b0d11'), n));
    this.key.intensity = 2.3 * (1 - n * 0.93); this.hemi.intensity = 0.42 * (1 - n * 0.9);
    this.scene.environmentIntensity = 0.5 * (1 - n * 0.85);
    this.renderer.toneMappingExposure = 0.95 + n * 0.1;
    this.floorMat.color.copy(col('#ffffff').lerp(col('#2a2a2e'), n * 0.7));
    const st = this.state || {}, lights = st.lights && st.lights !== 'none';
    this.fill.intensity = 2.2 * (1 - n * 0.5) * (lights ? 0.7 : 1);
    if (this.spotLight) this.spotLight.intensity = 3.2 * (0.35 + 0.65 * n);
    if (this.ledPoints) this.ledPoints.forEach((p) => { p.intensity = 3.4 * (0.4 + 0.6 * n); });
    if (this.fireMat) this.fireMat.emissiveIntensity = 0.7 + n * 0.9;
    (this.irGlow || []).forEach((q) => { q.m.emissiveIntensity = q.base * (0.8 + n * 1.2); });
    if (this.contact) this.contact.material.opacity = 0.9 - n * 0.4;
    if (this.bloom) { this.bloom.strength = lerp(0.08, 0.2, n); this.bloom.threshold = lerp(2.2, 1.5, n); }
  }
  setView(name, instant) {
    const L = this.L || { W: 2.2, D: 2, H: 2.2 }, s = Math.max(L.W, L.D, L.H);
    this.view = name; const P = this.parts || {};
    const hide = { cutaway: ['front', 'right', 'ceil'], top: ['ceil'], inside: [], outside: [] }[name] || [];
    ['front', 'right', 'ceil', 'back', 'left'].forEach((k) => { if (P[k]) P[k].visible = !hide.includes(k); });
    let p, t;
    if (name === 'outside') { p = [s * 0.95 + 1.2, s * 0.62 + 1.1, s * 1.55 + 2.2]; t = [0, L.H * 0.45, 0]; }
    else if (name === 'top') { p = [0.01, s * 2.2 + 3, 0.01]; t = [0, 0, 0]; }
    else if (name === 'inside') { p = [L.W / 2 - 0.22, 1.4, L.D / 2 - 0.2]; t = [-L.W * 0.2, 0.95, -L.D / 2 + 0.2]; }
    else { p = [s * 1.0 + 1.8, s * 1.05 + 1.2, s * 1.35 + 2.1]; t = [0, L.H * 0.4, 0]; this.view = 'cutaway'; }
    this.controls.minDistance = name === 'inside' ? 0.15 : 0.6; this.fovBoost = name === 'inside' ? 1.85 : 1; this.resize();
    if (this.renderer) { this.shadowDirty(); this.invalidate(); }
    if (instant) { this.camera.position.set(...p); this.controls.target.set(...t); this.controls.update(); return; }
    this.userMoved = true;
    this.tween = { t0: performance.now(), dur: 1000, p0: this.camera.position.clone(), t0v: this.controls.target.clone(), p1: new THREE.Vector3(...p), t1: new THREE.Vector3(...t) };
  }

  // ---------- bucle: solo dibuja cuando algo cambia ----------
  resize() {
    const w = this.host.clientWidth || 800, h = this.host.clientHeight || 500;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%';
    this.camera.aspect = w / h; this.camera.fov = (w / h < 0.9 ? 52 : 36) * (this.fovBoost || 1); this.camera.updateProjectionMatrix();
    if (this.composer) { this.composer.setPixelRatio(this.renderer.getPixelRatio()); this.composer.setSize(w, h); }
    this.invalidate();
  }
  start() { if (this.running || this.disposed) return; this.running = true; this.last = performance.now(); this.invalidate(); requestAnimationFrame(this.loop); }
  stop() { this.running = false; }
  loop(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.time += dt;
    if (Math.abs(this.night - this.nightTarget) > 0.001) { this.night += Math.sign(this.nightTarget - this.night) * Math.min(Math.abs(this.nightTarget - this.night), dt / 1.0); this.applyNight(this.night); this.lastMove = now; this.needs = true; }
    if (this.tween) { const k = Math.min(1, (now - this.tween.t0) / this.tween.dur), e = ease(k); this.camera.position.lerpVectors(this.tween.p0, this.tween.p1, e); this.controls.target.lerpVectors(this.tween.t0v, this.tween.t1, e); if (k >= 1) this.tween = null; this.lastMove = now; this.needs = true; }
    if (this.controls.update()) { this.lastMove = now; this.needs = true; }
    const active = now - this.lastMove < 180 || !!this.drag;
    if (this.needs || (!this.hq && !active)) {
      const hq = !active && !!this.composer;
      this.setQuality(hq);
      const t0 = performance.now();
      this.render();
      if (hq) {
        // si la imagen de alta calidad tarda demasiado, se apaga ese efecto para siempre en este equipo
        const gl = this.renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, this.px || (this.px = new Uint8Array(4)));
        if (performance.now() - t0 > 140 && ++this.slow >= 3) { this.composer.dispose(); this.composer = null; }
      }
      this.hq = hq || !this.composer; this.needs = active;
    }
    if (!this.firstDone) { this.firstDone = true; if (this.onFirst) this.onFirst(); }
    if (this.onFrame) this.onFrame();
    requestAnimationFrame(this.loop);
  }
  snapshot() { this.setQuality(true); this.render(); this.hq = true; return this.renderer.domElement; }
  dispose() {
    this.disposed = true; this.running = false; this.ro.disconnect(); this.controls.dispose(); this.disposeGroup(this.cabin);
    this.host.removeEventListener('pointerdown', this._down, true); this.host.removeEventListener('pointermove', this._hover);
    window.removeEventListener('pointermove', this._move); window.removeEventListener('pointerup', this._up); window.removeEventListener('pointercancel', this._up);
    if (this.composer) this.composer.dispose();
    this.renderer.dispose(); if (this.renderer.domElement.parentNode) this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
  }
}
SaunaScene.prototype.slow = 0;

// Cabina armada para ponerla en otra escena (sin luces propias, para no recompilar materiales allí)
export function saunaModel(design, aniso) {
  const b = Object.create(SaunaScene.prototype);
  b.cache = new Map(); b.aniso = aniso; b.cabin = new THREE.Group();
  b.build(normalize(design));
  const lights = [];
  b.cabin.traverse((o) => { if (o.isLight) lights.push(o); });
  lights.forEach((l) => l.removeFromParent());
  return { group: b.cabin };
}
