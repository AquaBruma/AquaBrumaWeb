import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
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

export class SaunaScene {
  constructor(host) {
    this.host = host; this.running = false; this.disposed = false; this.night = 0; this.nightTarget = 0;
    this.cache = new Map(); this.view = 'cutaway'; this.userMoved = false; this.time = 0;
    this.mobile = Math.min(window.innerWidth, window.innerHeight) < 700;

    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, this.mobile ? 1.25 : 1.5), 2));
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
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
    this.applyNight(0);
    this.resize();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host);
    this.loop = this.loop.bind(this);
  }

  // brillo de las luces y sombra de contacto en las esquinas (si el equipo va lento, se apaga solo)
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
  render() { if (this.composer) this.composer.render(); else this.renderer.render(this.scene, this.camera); }

  // ---------- materiales ----------
  woodMat(id, tint) {
    const key = `w:${id}:${tint || ''}`;
    if (!this.cache.has(key)) {
      const w = byId(WOODS, id);
      const t = woodTextures(w.c, w.seed, this.aniso);
      t.map.repeat.set(1.35, 1.35); t.normalMap.repeat.set(1.35, 1.35);
      this.cache.set(key, new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, normalScale: new THREE.Vector2(0.85, 0.85), roughness: 0.66, metalness: 0, color: tint || '#ffffff', envMapIntensity: 0.45 }));
    }
    return this.cache.get(key);
  }
  std(key, props) { if (!this.cache.has(key)) this.cache.set(key, new THREE.MeshStandardMaterial(props)); return this.cache.get(key); }
  disposeGroup(g) {
    const shared = new Set(); this.cache.forEach((v) => { if (v && v.isMaterial) shared.add(v); });
    g.traverse((o) => {
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (!shared.has(m)) m.dispose(); });
      if (o.isLight && o.dispose) o.dispose();
    });
    while (g.children.length) g.remove(g.children[0]);
  }
  // caja por límites; las UV siguen metros del mundo para que la veta no se estire
  box(parent, x0, x1, y0, y1, z0, z1, mat, o = {}) {
    const g = o.round ? new RoundedBoxGeometry(Math.max(0.001, x1 - x0), Math.max(0.001, y1 - y0), Math.max(0.001, z1 - z0), 3, o.round) : new THREE.BoxGeometry(Math.max(0.001, x1 - x0), Math.max(0.001, y1 - y0), Math.max(0.001, z1 - z0));
    const m = new THREE.Mesh(g, mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    m.castShadow = o.cast !== false; m.receiveShadow = o.recv !== false; m.updateMatrix();
    if (o.uv !== false) {
      worldUV(g, m.matrix);
      if (o.swap) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i)); uv.needsUpdate = true; }
    }
    parent.add(m); return m;
  }
  cyl(parent, r0, r1, len, mat, pos, rot, seg = 16) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, len, seg), mat); m.position.set(...pos); if (rot) m.rotation.set(...rot);
    m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  }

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
  }
  // solo la cabina (sin cámara ni luces del cuarto): la usa también el simulador de piscinas
  build(st) {
    this.state = st;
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
    const steel = this.std('steel', { color: '#c9ccd1', roughness: 0.34, metalness: 0.9, envMapIntensity: 1.1 });
    ops.forEach((o) => {
      const h = Math.min(o.h, hy);
      if (hy - h > 0.004) slab(P.front, o.x0, o.x1, h, hy, fz0, fz1, 'z+');
      const zc = D / 2 - 0.045;
      if (o.kind === 'glass') {
        const m = this.box(P.front, o.x0 + 0.02, o.x1 - 0.02, 0.03, h - 0.02, zc - 0.006, zc + 0.006, glass, { uv: false, cast: false }); m.renderOrder = 3;
        [[o.x0, o.x0 + 0.03, 0, h], [o.x1 - 0.03, o.x1, 0, h]].forEach(([a, b, c, d]) => this.box(P.front, a, b, c, d, zc - 0.02, zc + 0.02, frameM, { uv: false }));
        this.box(P.front, o.x0, o.x1, 0, 0.035, zc - 0.02, zc + 0.02, frameM, { uv: false });
        this.box(P.front, o.x0, o.x1, h - 0.03, h, zc - 0.02, zc + 0.02, frameM, { uv: false });
      }
      if (o.kind === 'door') {
        const rightHinge = L.side === 'left';           // la manija queda del lado de la esquina contraria a las bisagras
        if (!o.glass) {
          this.box(P.front, o.x0 + 0.012, o.x1 - 0.012, 0.02, h, D / 2 - 0.035, D / 2 - 0.005, extM);
          this.box(P.front, o.x0 + 0.012, o.x1 - 0.012, 0.02, h, D / 2 - 0.07, D / 2 - 0.035, wallM);
          // junta de sombra alrededor de la hoja
          [[o.x0, o.x0 + 0.012, 0, h], [o.x1 - 0.012, o.x1, 0, h]].forEach(([a, b, c, d]) => this.box(P.front, a, b, c, d, D / 2 - 0.09, D / 2 - 0.004, dark, { uv: false, cast: false }));
          this.box(P.front, o.x0, o.x1, h - 0.012, h, D / 2 - 0.09, D / 2 - 0.004, dark, { uv: false, cast: false });
        } else {
          // puerta de vidrio con marco negro
          const m = this.box(P.front, o.x0 + 0.03, o.x1 - 0.03, 0.04, h - 0.03, zc - 0.006, zc + 0.006, glass, { uv: false, cast: false }); m.renderOrder = 3;
          [[o.x0, o.x0 + 0.04, 0, h], [o.x1 - 0.04, o.x1, 0, h]].forEach(([a, b, c, d]) => this.box(P.front, a, b, c, d, zc - 0.025, zc + 0.025, frameM, { uv: false }));
          this.box(P.front, o.x0, o.x1, h - 0.04, h, zc - 0.025, zc + 0.025, frameM, { uv: false }); this.box(P.front, o.x0, o.x1, 0, 0.04, zc - 0.025, zc + 0.025, frameM, { uv: false });
        }
        // umbral metálico
        this.box(P.front, o.x0, o.x1, 0, 0.018, D / 2 - 0.1, D / 2 + 0.012, steel, { uv: false });
        // manija larga de acero (afuera y adentro) con sus soportes
        const hx = rightHinge ? o.x1 - 0.09 : o.x0 + 0.09, hy0 = Math.min(1.25, h * 0.55);
        [[D / 2 + 0.05, D / 2], [D / 2 - 0.13, D / 2 - 0.08]].forEach(([zOut, zIn]) => {
          this.cyl(P.front, 0.0125, 0.0125, 0.62, steel, [hx, hy0, zOut], null, 14);
          [-0.24, 0.24].forEach((dy) => this.cyl(P.front, 0.007, 0.007, Math.abs(zOut - zIn) + 0.01, steel, [hx, hy0 + dy, (zOut + zIn) / 2], [Math.PI / 2, 0, 0], 8));
        });
        // bisagras
        const bx = rightHinge ? o.x0 + 0.006 : o.x1 - 0.006;
        [0.2, h * 0.5, h - 0.2].forEach((by) => this.cyl(P.front, 0.011, 0.011, 0.1, dark, [bx, by, D / 2 - 0.045], null, 10));
      }
    });

    // zócalo oscuro, esquineros y remate del techo: le dan el acabado de una cabina de verdad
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
    this.buildHeater(P.inner, L, st, benchM, dark);
    this.buildLights(P.inner, L, st);
    this.buildExtras(P.inner, L, st, benchM);
    return L;
  }

  glassMat() {
    if (!this.cache.has('glass')) {
      const m = new THREE.MeshStandardMaterial({ color: '#cfe4e8', map: glassTexture(), roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.13, envMapIntensity: 1.1, side: THREE.DoubleSide, depthWrite: false });
      this.cache.set('glass', m);
    }
    return this.cache.get('glass');
  }

  // tarimas del piso: tablillas con juntas, sobre travesaños
  slats(g, x0, x1, z0, z1, y0, y1, mat, alongZ, w = 0.068, gap = 0.009) {
    const span = alongZ ? x1 - x0 : z1 - z0, n = Math.max(1, Math.round((span + gap) / (w + gap))), sw = (span - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      const a = (alongZ ? x0 : z0) + i * (sw + gap);
      if (alongZ) this.box(g, a, a + sw, y0, y1, z0, z1, mat, { swap: true, round: 0.004 });
      else this.box(g, x0, x1, y0, y1, a, a + sw, mat, { round: 0.004 });
    }
  }

  buildFloor(g, L, st) {
    const { iw, id } = L;
    if (st.floor === 'tiles') return;
    const board = this.woodMat(st.benchWood, '#e0d4bf'), under = this.std('rubber', { color: '#2c2d30', roughness: 0.95, metalness: 0 });
    if (st.floor === 'rubber-boards') this.box(g, -iw / 2, iw / 2, 0, 0.012, -id / 2, id / 2, under, { uv: false, cast: false });
    // travesaños y tablillas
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
      const th = 0.03, swap = b.axis === 'z';
      // asiento de tablillas con junta
      if (b.axis === 'x') this.slats(g, b.x0, b.x1, b.z0, b.z1, b.top - th, b.top, benchM, false, 0.072, 0.008);
      else this.slats(g, b.x0, b.x1, b.z0, b.z1, b.top - th, b.top, benchM, true, 0.072, 0.008);
      // estructura: delantal frontal y patas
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
        // tira LED en el borde libre, justo debajo del asiento
        if (b.axis === 'x') this.box(g, b.x0 + 0.05, b.x1 - 0.05, b.top - th - 0.115, b.top - th - 0.1, b.z1 - 0.012, b.z1 - 0.004, this.ledMat, { uv: false, cast: false, recv: false });
        else { const lf = (b.x0 + b.x1) / 2 < 0; const xe = lf ? b.x1 : b.x0; this.box(g, lf ? xe - 0.012 : xe + 0.004, lf ? xe - 0.004 : xe + 0.012, b.top - th - 0.115, b.top - th - 0.1, b.z0 + 0.05, b.z1 - 0.05, this.ledMat, { uv: false, cast: false, recv: false }); }
        const lx = b.axis === 'x' ? (b.x0 + b.x1) / 2 : ((b.x0 + b.x1) / 2 < 0 ? b.x1 + 0.1 : b.x0 - 0.1), lz = b.axis === 'x' ? b.z1 + 0.1 : (b.z0 + b.z1) / 2;
        if (b.tier === 'upper' && this.ledPoints.length < 3) { const p = new THREE.PointLight(ledC, 0, 3.2, 1.8); p.position.set(lx, b.top - 0.25, lz); g.add(p); this.ledPoints.push(p); }
      }
    });
    this.hasLed = led;
  }

  stones(g, cx, cy, cz, rx, rz, n, seed) {
    const R = rng(seed), mats = ['#4a4844', '#5d5a54', '#6d6a63', '#3f3d3a'].map((c, i) => this.std('stone' + i, { color: c, roughness: 0.93, metalness: 0 }));
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(stoneGeometry(i % 5), mats[(R() * mats.length) | 0]), r = 0.042 + R() * 0.03;
      m.scale.set(r * (1 + R() * 0.3), r * (0.85 + R() * 0.3), r * (1 + R() * 0.3));
      m.position.set(cx + (R() - 0.5) * rx, cy + (R() * 0.07), cz + (R() - 0.5) * rz); m.rotation.set(R() * 3, R() * 3, R() * 3); m.castShadow = true; m.receiveShadow = true; g.add(m);
    }
  }

  buildHeater(g, L, st, benchM, dark) {
    const { hx, hz, iw, id } = L, h = st.heater;
    const metal = this.std('heater', { color: '#2b2d31', roughness: 0.4, metalness: 0.72, envMapIntensity: 1.1 });
    const steel = this.std('steel', { color: '#c9ccd1', roughness: 0.34, metalness: 0.9, envMapIntensity: 1.1 });
    this.fireMat = this.std('fire', { color: '#ff7a2b', emissive: '#ff5a14', emissiveIntensity: 0.9, roughness: 0.6 });
    const slots = (x0, x1, y0, y1, z, n) => { for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n; this.box(g, x - 0.007, x + 0.007, y0, y1, z, z + 0.006, dark, { uv: false, cast: false }); } };
    if (h !== 'none') {
      if (h === 'floor') {
        this.box(g, hx - 0.25, hx + 0.25, 0.05, 0.78, hz - 0.2, hz + 0.2, metal, { uv: false, round: 0.012 });
        this.box(g, hx - 0.19, hx + 0.19, 0.58, 0.68, hz + 0.196, hz + 0.208, this.fireMat, { uv: false, cast: false });
        slots(hx - 0.2, hx + 0.2, 0.14, 0.5, hz + 0.196, 9);
        [[-0.2, -0.15], [0.2, -0.15], [-0.2, 0.15], [0.2, 0.15]].forEach(([dx, dz]) => this.cyl(g, 0.018, 0.022, 0.05, dark, [hx + dx, 0.025, hz + dz], null, 10));
        this.box(g, hx - 0.25, hx + 0.25, 0.78, 0.83, hz - 0.2, hz + 0.2, dark, { uv: false });
        // cesta de piedras
        [[-0.24, 0], [0.24, 0]].forEach(([dx]) => this.box(g, hx + dx - 0.01, hx + dx + 0.01, 0.83, 0.95, hz - 0.19, hz + 0.19, steel, { uv: false }));
        [[-0.19], [0.19]].forEach(([dz]) => this.box(g, hx - 0.24, hx + 0.24, 0.83, 0.95, hz + dz - 0.01, hz + dz + 0.01, steel, { uv: false }));
        this.stones(g, hx, 0.88, hz, 0.38, 0.28, 24, 5);
        this.cyl(g, 0.02, 0.02, 0.025, steel, [hx + 0.17, 0.74, hz + 0.206], [Math.PI / 2, 0, 0], 14);
      } else if (h === 'wall') {
        this.box(g, hx - 0.3, hx + 0.3, 0.3, 0.8, hz - 0.12, hz + 0.12, metal, { uv: false, round: 0.012 });
        this.box(g, hx - 0.25, hx + 0.25, 0.4, 0.46, hz + 0.115, hz + 0.13, this.fireMat, { uv: false, cast: false });
        slots(hx - 0.25, hx + 0.25, 0.5, 0.74, hz + 0.116, 12);
        this.box(g, hx - 0.3, hx + 0.3, 0.8, 0.83, hz - 0.12, hz + 0.12, dark, { uv: false });
        [[-0.29], [0.29]].forEach(([dx]) => this.box(g, hx + dx - 0.01, hx + dx + 0.01, 0.83, 0.93, hz - 0.11, hz + 0.11, steel, { uv: false }));
        this.box(g, hx - 0.3, hx + 0.3, 0.83, 0.93, hz + 0.1, hz + 0.115, steel, { uv: false });
        this.stones(g, hx, 0.87, hz, 0.5, 0.16, 18, 6);
      } else {
        // estufa de leña: cuerpo de hierro, puerta con vidrio y brasa, patas y chimenea
        this.box(g, hx - 0.26, hx + 0.26, 0.14, 0.8, hz - 0.26, hz + 0.26, metal, { uv: false, round: 0.01 });
        this.box(g, hx - 0.19, hx + 0.19, 0.2, 0.52, hz + 0.255, hz + 0.27, steel, { uv: false });
        this.box(g, hx - 0.16, hx + 0.16, 0.23, 0.49, hz + 0.265, hz + 0.278, this.fireMat, { uv: false, cast: false });
        this.cyl(g, 0.014, 0.014, 0.09, steel, [hx + 0.2, 0.36, hz + 0.285], null, 10);
        [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(([dx, dz]) => this.box(g, hx + dx - 0.02, hx + dx + 0.02, 0, 0.14, hz + dz - 0.02, hz + dz + 0.02, dark, { uv: false }));
        this.box(g, hx - 0.27, hx + 0.27, 0.8, 0.84, hz - 0.27, hz + 0.27, dark, { uv: false });
        this.stones(g, hx, 0.88, hz, 0.34, 0.34, 18, 7);
        const top = L.H + 0.45, len = top - 0.84;
        this.cyl(g, 0.055, 0.055, len, metal, [hx, 0.84 + len / 2, hz], null, 20);
        [0.9, 1.4, L.H - 0.3].forEach((y) => this.cyl(g, 0.066, 0.066, 0.025, dark, [hx, y, hz], null, 20));
      }
      // barandilla de seguridad de madera
      if (h !== 'wall') {
        const sgn = hx > 0 ? 1 : -1, gx = hx - sgn * 0.42, gz = hz - 0.42;
        const wallX = sgn * (iw / 2), frontZ = id / 2;
        const rail = (x0, x1, z0, z1) => { [0.62, 0.28].forEach((y) => this.box(g, Math.min(x0, x1) - 0.02, Math.max(x0, x1) + 0.02, y, y + 0.04, Math.min(z0, z1) - 0.02, Math.max(z0, z1) + 0.02, benchM, { cast: false, round: 0.006 })); };
        rail(gx, gx, gz, frontZ - 0.02); rail(gx, wallX - sgn * 0.02, gz, gz);
        [[gx, gz], [gx, frontZ - 0.05], [wallX - sgn * 0.05, gz]].forEach(([px, pz]) => this.box(g, px - 0.025, px + 0.025, 0.04, 0.7, pz - 0.025, pz + 0.025, benchM, { cast: false, round: 0.006, swap: true }));
      }
    }
    // paneles infrarrojos en el muro del fondo
    if (st.infrared) {
      const irM = this.std('ir', { color: '#3b1d14', emissive: '#ff3a10', emissiveIntensity: 0.22, roughness: 0.55 });
      const xs = iw > 2.1 ? [-iw * 0.25, iw * 0.25] : [0];
      xs.forEach((x) => {
        this.box(g, x - 0.3, x + 0.3, 1.0, 1.7, -id / 2 + 0.005, -id / 2 + 0.035, irM, { uv: false, cast: false });
        for (let i = 0; i < 9; i++) { const xx = x - 0.26 + i * 0.065; this.box(g, xx - 0.012, xx + 0.012, 1.02, 1.68, -id / 2 + 0.035, -id / 2 + 0.045, this.std('irslat', { color: '#241210', roughness: 0.5, metalness: 0.2 }), { uv: false, cast: false }); }
        this.box(g, x - 0.33, x + 0.33, 0.97, 1.0, -id / 2 + 0.005, -id / 2 + 0.05, benchM, { cast: false });
        this.box(g, x - 0.33, x + 0.33, 1.7, 1.73, -id / 2 + 0.005, -id / 2 + 0.05, benchM, { cast: false });
        [-0.315, 0.315].forEach((dx) => this.box(g, x + dx - 0.015, x + dx + 0.015, 1.0, 1.7, -id / 2 + 0.005, -id / 2 + 0.05, benchM, { cast: false }));
      });
      this.irOn = true;
    } else this.irOn = false;
  }

  buildLights(g, L, st) {
    const spots = ['spots', 'both'].includes(st.lights);
    this.spotLight = null;
    if (spots) {
      const lamp = new THREE.MeshBasicMaterial({ color: '#fff0d0', toneMapped: false }), ring = this.std('lampring', { color: '#2b2d31', roughness: 0.4, metalness: 0.7 });
      const pos = [[-L.iw * 0.22, -L.id * 0.2], [L.iw * 0.22, -L.id * 0.2], [-L.iw * 0.22, L.id * 0.12], [L.iw * 0.22, L.id * 0.12]];
      pos.forEach(([x, z]) => {
        this.cyl(g, 0.06, 0.06, 0.012, ring, [x, L.H - 0.094, z], null, 24);
        const m = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.012, 24), lamp); m.position.set(x, L.H - 0.101, z); g.add(m);
      });
      this.spotLight = new THREE.PointLight('#ffd9a8', 0, 7, 1.5); this.spotLight.position.set(0, L.H - 0.3, 0); g.add(this.spotLight);
    }
  }

  buildExtras(g, L, st, benchM) {
    const ex = st.extras || [];
    const up = L.benches.filter((b) => b.tier === 'upper');
    const steel = this.std('steel', { color: '#c9ccd1', roughness: 0.34, metalness: 0.9, envMapIntensity: 1.1 });
    if (ex.includes('backrest')) {
      up.forEach((b) => {
        const len = b.axis === 'x' ? b.x1 - b.x0 : b.z1 - b.z0, n = 4;
        const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, left = cx < 0;
        for (let i = 0; i < n; i++) {
          const y = b.top + 0.1 + i * 0.1, geo = new RoundedBoxGeometry(b.axis === 'x' ? len - 0.12 : 0.03, 0.085, b.axis === 'x' ? 0.03 : len - 0.12, 2, 0.005);
          const m = new THREE.Mesh(geo, benchM); m.castShadow = true; m.receiveShadow = true;
          if (b.axis === 'x') { m.position.set(cx, y, b.z0 + 0.07 - i * 0.012); m.rotation.x = -0.14; }
          else { m.position.set(left ? b.x0 + 0.07 - i * 0.012 : b.x1 - 0.07 + i * 0.012, y, cz); m.rotation.z = left ? 0.14 : -0.14; }
          m.updateMatrix(); worldUV(geo, m.matrix); g.add(m);
        }
      });
    }
    if (ex.includes('bucket')) {
      const wood = this.woodMat('alamo-t'), band = this.std('band', { color: '#8c8f95', roughness: 0.3, metalness: 0.95 });
      const grp = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.25, 32), wood); body.position.y = 0.125; body.castShadow = true; grp.add(body);
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.004, 32), this.std('bwater', { color: '#2b2118', roughness: 0.15, metalness: 0.2 })); water.position.y = 0.2; grp.add(water);
      [0.045, 0.2].forEach((y) => { const rr = 0.11 + (y / 0.25) * 0.02 + 0.003; const b = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, 0.016, 32, 1, true), band); b.position.y = y; b.material.side = THREE.DoubleSide; grp.add(b); });
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.007, 8, 24, Math.PI), band); arc.position.y = 0.25; arc.rotation.y = Math.PI / 2; grp.add(arc);
      // cucharón
      const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.05, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), wood); bowl.rotation.x = Math.PI; bowl.position.set(0.0, 0.26, 0.0); bowl.scale.set(1, 0.75, 1); bowl.castShadow = true;
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.5, 10), wood); handle.position.set(0.17, 0.4, 0); handle.rotation.z = -0.62; handle.castShadow = true;
      grp.add(bowl, handle);
      const ub = up[0];
      if (ub) { const cx = ub.axis === 'x' ? ub.x0 + 0.3 : (ub.x0 + ub.x1) / 2, cz = ub.axis === 'x' ? (ub.z0 + ub.z1) / 2 : ub.z0 + 0.3; grp.position.set(cx, ub.top, cz); }
      else grp.position.set(-L.hx * 0.7, 0.05, 0);
      g.add(grp);
    }
    if (ex.includes('thermo')) {
      const wood = this.woodMat('alamo-t'), face = this.std('face', { color: '#f3efe6', roughness: 0.6 });
      const needleM = this.std('needle', { color: '#b02a1a', roughness: 0.5 });
      const grp = new THREE.Group();
      const plate = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.14, 0.03, 3, 0.012), wood); plate.castShadow = true; plate.receiveShadow = true; grp.add(plate);
      [-0.075, 0.075].forEach((dx, k) => {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.012, 32), steel); ring.rotation.x = Math.PI / 2; ring.position.set(dx, 0, 0.018); grp.add(ring);
        const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.014, 32), face); dial.rotation.x = Math.PI / 2; dial.position.set(dx, 0, 0.02); grp.add(dial);
        for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, tk = new THREE.Mesh(new THREE.BoxGeometry(0.0025, i % 3 === 0 ? 0.011 : 0.006, 0.002), this.std('tick', { color: '#3a352e', roughness: 0.6 })); tk.position.set(dx + Math.sin(a) * 0.038, Math.cos(a) * 0.038, 0.0275); tk.rotation.z = -a; grp.add(tk); }
        const needle = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.036, 0.003), needleM); needle.position.set(dx + 0.006, 0.014, 0.03); needle.rotation.z = k ? -0.5 : -1.0; grp.add(needle);
      });
      const x = (L.hx > 0 ? -1 : 1) * Math.min(0.8, L.iw * 0.3);
      grp.position.set(x, 1.6, -L.id / 2 + 0.03); g.add(grp);
    }
    // toalla doblada sobre la banca alta
    const ub = up[0];
    if (ub) {
      const towel = this.std('towel', { color: '#efe9dd', roughness: 0.96, metalness: 0 });
      const t = new THREE.Mesh(new RoundedBoxGeometry(ub.axis === 'x' ? 0.42 : 0.3, 0.07, ub.axis === 'x' ? 0.3 : 0.42, 4, 0.03), towel);
      const px = ub.axis === 'x' ? ub.x1 - 0.4 : (ub.x0 + ub.x1) / 2, pz = ub.axis === 'x' ? (ub.z0 + ub.z1) / 2 : ub.z1 - 0.4;
      t.position.set(px, ub.top + 0.035, pz); t.castShadow = true; t.receiveShadow = true; g.add(t);
      const stripe = new THREE.Mesh(new RoundedBoxGeometry(ub.axis === 'x' ? 0.43 : 0.31, 0.012, ub.axis === 'x' ? 0.055 : 0.43, 2, 0.004), this.std('towelstripe', { color: '#8a6a4a', roughness: 0.95 }));
      stripe.position.set(px, ub.top + 0.0715, pz); g.add(stripe);
    }
  }

  // ---------- día / noche, vistas ----------
  setNight(on, instant) { this.nightTarget = on ? 1 : 0; if (instant) { this.night = this.nightTarget; this.applyNight(this.night); } }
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
    if (instant) { this.camera.position.set(...p); this.controls.target.set(...t); this.controls.update(); return; }
    this.userMoved = true;
    this.tween = { t0: performance.now(), dur: 1000, p0: this.camera.position.clone(), t0v: this.controls.target.clone(), p1: new THREE.Vector3(...p), t1: new THREE.Vector3(...t) };
  }

  // ---------- bucle ----------
  resize() {
    const w = this.host.clientWidth || 800, h = this.host.clientHeight || 500;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%';
    this.camera.aspect = w / h; this.camera.fov = (w / h < 0.9 ? 52 : 36) * (this.fovBoost || 1); this.camera.updateProjectionMatrix();
    if (this.composer) { this.composer.setPixelRatio(this.renderer.getPixelRatio()); this.composer.setSize(w, h); }
  }
  start() { if (this.running || this.disposed) return; this.running = true; this.last = performance.now(); requestAnimationFrame(this.loop); }
  stop() { this.running = false; }
  loop(now) {
    if (!this.running) return;
    const raw = (now - this.last) / 1000, dt = Math.min(0.05, raw); this.last = now; this.time += dt;
    if (Math.abs(this.night - this.nightTarget) > 0.001) { this.night += Math.sign(this.nightTarget - this.night) * Math.min(Math.abs(this.nightTarget - this.night), dt / 1.0); this.applyNight(this.night); }
    if (this.tween) { const k = Math.min(1, (now - this.tween.t0) / this.tween.dur), e = ease(k); this.camera.position.lerpVectors(this.tween.p0, this.tween.p1, e); this.controls.target.lerpVectors(this.tween.t0v, this.tween.t1, e); if (k >= 1) this.tween = null; }
    this.controls.update();
    this.render();
    // si el equipo va lento (dibujos de más de 70 ms de forma sostenida), se apagan la sombra de contacto y el brillo
    if (this.composer && this.firstDone && raw < 1) {
      this.slow = (this.slow || 0) + (raw > 0.07 ? 1 : -2); if (this.slow < 0) this.slow = 0;
      if (this.slow > 24) { this.composer.dispose(); this.composer = null; this.renderer.setPixelRatio(Math.min(this.renderer.getPixelRatio(), 1.25)); this.resize(); }
    }
    if (!this.firstDone) { this.firstDone = true; if (this.onFirst) this.onFirst(); }
    requestAnimationFrame(this.loop);
  }
  snapshot() { this.render(); return this.renderer.domElement; }
  dispose() {
    this.disposed = true; this.running = false; this.ro.disconnect(); this.controls.dispose(); this.disposeGroup(this.cabin);
    if (this.composer) this.composer.dispose();
    this.renderer.dispose(); if (this.renderer.domElement.parentNode) this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
  }
}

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
