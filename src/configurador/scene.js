import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { outline, bounds, flatGeometry, flatXY, wallsGeometry, ribbonGeometry, worldUV, perimeterSamples } from './geometry.js';
import { finishTexture, surfaceTexture, textureEvents } from './textures.js';
import { findFinish, byId, isInfinity, hasStraightSides, COPINGS, DECKS, WATERS, LIGHTS } from './catalog.js';
import { openRibbon, sheetGeometry, infinityEdges, infinityDeck, flowMaterial, swanSpout, bladeCascade } from './features.js';
import { Environment } from './environment.js';
import { createSky } from './sky.js';
import { poolSides, sidePoint, alongCenter, snapSide, snapEdge, spaPlace, loungerPlace, lampSpots, clamp, SPA_R } from './movers.js';
import { DragControl } from './drag.js';
import { band, grateTexture, stairNiche, LIP, GRATE, BAND } from './overflow.js';
import { CachedRenderer, LIVE } from './cached.js';

const lerp = (a, b, t) => a + (b - a) * t;
export const MAX_LAMPS = 8;
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const col = (h) => new THREE.Color(h);

// ---------- Agua con reflejo real (espejo plano) ----------
const WATER_VERT = `
uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
void main(){ vUv = textureMatrix * vec4(position, 1.0); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const WATER_FRAG = `
uniform sampler2D tDiffuse; uniform vec3 color;
varying vec4 vUv; varying vec3 vW;
uniform float uTime, uNight, uLightAmt, uOpacity, uReflect;
uniform vec3 uTint, uDeep, uSunDir, uSunCol, uLight;
uniform vec2 uFlow; uniform vec3 uHitA, uHitB;
float wh(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float wn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(wh(i), wh(i+vec2(1,0)), f.x), mix(wh(i+vec2(0,1)), wh(i+vec2(1,1)), f.x), f.y); }
// ondas en anillo alrededor del punto donde golpea un chorro (hit.xy = punto, hit.z = fuerza)
vec2 ripple(vec2 p, vec3 hit, float t){
  vec2 d = p - hit.xy; float r = length(d);
  return (d / max(r, 0.02)) * sin(r*21.0 - t*10.0) * exp(-r*1.5) * hit.z * 0.11;
}
// destellos de luz que se mueven sobre el agua
float web(vec2 p, float t){
  vec2 q = p*2.3; float a = 0.0;
  for (int i = 0; i < 3; i++) { q += vec2(sin(q.y*1.6 + t*1.1 + float(i)), cos(q.x*1.4 - t*0.9 + float(i)*1.7))*0.6; a += abs(sin(q.x)*sin(q.y)); }
  return pow(max(1.0 - a/3.0, 0.0), 6.0);
}
void main(){
  vec2 p = vW.xz; float t = uTime;
  // la corriente va hacia los bordes que se desbordan
  vec2 f = p - uFlow * t * 0.42;
  vec2 g = vec2(0.0);
  g += vec2(cos((p.x+p.y)*1.15 + t*1.9), cos((p.x-p.y)*1.35 - t*1.6))*0.020;
  g += vec2(cos(p.x*1.7+t*1.5), sin(p.y*1.9+t*1.35))*0.022;
  g += vec2(cos(p.x*3.9-t*2.3+p.y*1.1), sin(p.y*4.3+t*2.0-p.x*0.7))*0.017;
  g += vec2(cos(p.x*9.0+t*3.4+p.y*2.0), sin(p.y*8.0-t*3.1))*0.007;
  g += (vec2(wn(f*2.6 + t*0.8), wn(f*2.6 + 19.0 - t*0.72)) - 0.5) * 0.062;
  g += (vec2(wn(f*7.0 - t*1.5), wn(f*7.0 + 7.0 + t*1.3)) - 0.5) * 0.030;
  g += ripple(p, uHitA, t) + ripple(p, uHitB, t);
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vW);
  float ndv = max(dot(n, V), 0.0);
  float fres = clamp(uReflect + pow(1.0 - ndv, 4.0) * (1.0 - uReflect), 0.0, 1.0);
  vec4 uv = vUv; uv.xy += g * uv.w * 1.8;
  vec3 refl = texture2DProj(tDiffuse, uv).rgb;
  vec3 R = reflect(-V, n);
  float spec = pow(max(dot(R, normalize(uSunDir)), 0.0), 420.0);
  vec3 body = mix(uTint, uDeep, 0.62);
  body = mix(body, body * uLight * 2.4 + uLight * 0.04, clamp(uLightAmt * 1.6, 0.0, 1.0));
  body *= mix(1.0, 0.5, uNight*(1.0-uLightAmt));
  vec3 c = mix(body, refl, fres) + uSunCol * spec * 3.0 * (1.0 - uNight*0.75);
  float day = 1.0 - uNight*0.8;
  float glint = web(p + g*2.5, t);
  vec3 shine = mix(vec3(0.75, 0.95, 1.0), uLight, clamp(uLightAmt*2.0, 0.0, 1.0));
  c += shine * glint * (0.2*day + uLightAmt*0.35) * (1.0 - fres);
  // chispas del sol en las crestas
  c += uSunCol * smoothstep(0.91, 0.99, wn(f*17.0 + g*30.0 + t*2.2)) * pow(max(dot(R, normalize(uSunDir)), 0.0), 18.0) * 1.6 * day;
  float a = clamp(mix(uOpacity*0.72, 0.96, fres) + uLightAmt*0.04 + glint*0.12, 0.0, 0.985);
  // de noche el agua se deja atravesar para que se vean las lámparas y el piso iluminado
  a *= 1.0 - uNight * 0.42 * (1.0 - fres);
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
// Agua simple (spa): reflejo del cielo calculado, sin espejo
const WATER_SIMPLE_FRAG = `
varying vec3 vW; varying vec4 vUv;
uniform float uTime, uNight, uLightAmt, uOpacity;
uniform vec3 uTint, uDeep, uSkyTop, uSkyHor, uSunDir, uSunCol, uLight;
vec3 skyCol(vec3 d){ float t = clamp(d.y*1.6+0.05, 0.0, 1.0); return mix(uSkyHor, uSkyTop, pow(t, 0.7)); }
void main(){
  vec2 p = vW.xz; float t = uTime;
  vec2 g = vec2(cos(p.x*3.9-t*1.3+p.y*1.1), sin(p.y*4.3+t*1.1-p.x*0.7))*0.02 + vec2(cos(p.x*9.0+t*2.0), sin(p.y*8.0-t*1.8))*0.006;
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(1.0 - max(dot(n, V), 0.0), 3.0) * 0.7 + 0.03;
  vec3 R = reflect(-V, n);
  vec3 body = mix(uTint, uDeep, 0.55) + uLight * uLightAmt; body *= mix(1.0, 0.5, uNight*(1.0-uLightAmt));
  vec3 c = mix(body, skyCol(R), fres) + uSunCol * pow(max(dot(R, normalize(uSunDir)), 0.0), 260.0) * 2.0 * (1.0 - uNight*0.75);
  gl_FragColor = vec4(c, clamp(mix(uOpacity*0.8, 0.96, fres), 0.0, 0.98));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const SIMPLE_VERT = 'varying vec3 vW; varying vec4 vUv; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vUv = vec4(0.0); gl_Position = projectionMatrix * viewMatrix * w; }';

export class PoolScene {
  constructor(host) {
    this.host = host;
    this.time = 0; this.night = 0; this.nightTarget = 0; this.sunset = 0; this.sunsetTarget = 0; this.running = false; this.disposed = false;
    this.cache = new Map(); this.waterOn = true; this.lightsOn = false; this.shift = false; this.waterY = -0.12;
    this.uni = { uTime: { value: 0 }, uCaus: { value: 0.7 }, uWY: { value: -0.12 } };
    // lámparas de la piscina: se calculan en el material, así se pueden agregar sin recompilar nada
    this.lampU = {
      uLampPos: { value: Array.from({ length: MAX_LAMPS }, () => new THREE.Vector3()) }, uLampDir: { value: Array.from({ length: MAX_LAMPS }, () => new THREE.Vector3(0, 0, 1)) },
      uLampN: { value: 0 }, uLampAmt: { value: 0 }, uLampColor: { value: new THREE.Color(1, 0.82, 0.58) }
    };
    this.mobile = Math.min(window.innerWidth, window.innerHeight) < 700;

    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    // celulares y gráficas integradas usan el modo liviano
    const info = r.getContext().getExtension('WEBGL_debug_renderer_info');
    const gpu = info ? String(r.getContext().getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    this.lite = this.mobile || /Intel(?!.*Arc)|SwiftShader|llvmpipe|Radeon\(TM\) Graphics|Vega \d+ Graphics|Mali|Adreno/i.test(gpu);
    r.setPixelRatio(this.pixelRatio());
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.92;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    // la escena está quieta: las sombras solo se recalculan cuando algo cambia
    r.shadowMap.autoUpdate = false;
    host.appendChild(r.domElement);
    r.domElement.setAttribute('aria-label', 'Vista 3D de la piscina. Arrastra para girar, usa la rueda para acercar.');
    r.domElement.style.touchAction = 'none';
    this.aniso = Math.min(16, r.capabilities.getMaxAnisotropy());
    this.maxShadow = Math.min(this.lite ? 2048 : 4096, r.capabilities.maxTextureSize);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 500);
    this.camera.position.set(11, 8, 12);
    this.controls = new OrbitControls(this.camera, r.domElement);
    Object.assign(this.controls, { enableDamping: true, dampingFactor: 0.07, maxPolarAngle: Math.PI / 2 - 0.02, minDistance: 2.5, maxDistance: 60, rotateSpeed: 0.7, zoomSpeed: 0.8, panSpeed: 0.6, autoRotateSpeed: 0.7 });
    this.controls.target.set(0, -0.2, 0);
    this.userMoved = false;
    r.domElement.tabIndex = 0; this.controls.listenToKeyEvents(r.domElement); this.controls.keyPanSpeed = 14;
    this.controls.addEventListener('start', () => { this.userMoved = true; this.tween = null; if (this.onInteract) this.onInteract(); });

    // cuando llega la foto de un mosaico o membrana hay que volver a dibujar
    textureEvents.onLoad = () => { if (!this.disposed) this.dirty(); };
    this.buildSky();
    this.buildLights();
    this.env = new Environment(r, this.skyU, this.uni, this.lite, this.aniso);
    this.scene.add(this.env.group, this.env.lightRoot, this.env.setRoot);
    this.poolGroup = new THREE.Group(); this.scene.add(this.poolGroup);
    this.buildEnvMaps();
    this.buildComposer();
    this.applyTime();
    this.env.load(() => { if (this.state) this.update(this.state); }, () => { this.assetsDone = true; if (this.onAssets) this.onAssets(); });
    this.drag = new DragControl(this);
    this.resize();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host);
    this.loop = this.loop.bind(this);
  }

  // ---------- cielo y luces ----------
  buildSky() {
    this.skyU = {
      uDayMap: { value: null }, uDuskMap: { value: null }, uHasDay: { value: 0 }, uHasDusk: { value: 0 }, uSunset: { value: 0 }, uNight: { value: 0 }, uTime: this.uni.uTime,
      uSunDir: { value: new THREE.Vector3(0.55, 0.55, 0.45).normalize() }, uSunCol: { value: col('#fff2d0') }
    };
    this.spaSky = { top: { value: col('#4d9be6') }, hor: { value: col('#d3e8f6') } };
    this.scene.add(createSky(this.skyU));
    this.scene.fog = new THREE.Fog('#c3d6e8', 55, 240);
  }
  buildLights() {
    this.hemi = new THREE.HemisphereLight('#d6e8ff', '#8a8a6a', 0.35); this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff0da', 3);
    this.sun.castShadow = true;
    const sc = this.sun.shadow.camera; sc.left = -18; sc.right = 18; sc.top = 18; sc.bottom = -18; sc.near = 1; sc.far = 110;
    this.sun.shadow.mapSize.set(this.maxShadow, this.maxShadow); this.sun.shadow.bias = -0.0002; this.sun.shadow.normalBias = 0.025; this.sun.shadow.radius = 2.5;
    this.scene.add(this.sun, this.sun.target);
    this.moon = new THREE.DirectionalLight('#7da2ff', 0); this.moon.position.set(-20, 22, 10); this.scene.add(this.moon);
  }
  buildEnvMaps() {
    const pm = new THREE.PMREMGenerator(this.renderer);
    const make = (night) => {
      const s = new THREE.Scene();
      const u = { ...this.skyU, uHasDay: { value: 0 }, uHasDusk: { value: 0 }, uNight: { value: night }, uSunset: { value: 0 } };
      s.add(createSky(u));
      return pm.fromScene(s, 0.02, 0.1, 400).texture;
    };
    this.envDay = make(0);
    this.envNight = make(0.9);
    pm.dispose();
    this.scene.environment = this.envDay;
  }
  pixelRatio() {
    const d = window.devicePixelRatio || 1;
    return this.lite ? Math.min(d, 1.25) : Math.min(Math.max(d, 1.5), 2);
  }
  // brillo de las luces y sombra de contacto (equipos con buena gráfica)
  buildComposer() {
    if (this.lite) { this.cached = new CachedRenderer(this.renderer); return; }
    const r = this.renderer;
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    const c = this.composer = new EffectComposer(r, rt);
    c.addPass(new RenderPass(this.scene, this.camera));
    const ao = this.ao = new GTAOPass(this.scene, this.camera, 4, 4);
    ao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.4, thickness: 0.8, scale: 1.0, samples: 12, distanceFallOff: 1.0 });
    ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 12 });
    ao.blendIntensity = 0.8;
    // las hojas, el césped, el cielo y el agua no entran en el cálculo de sombra de contacto
    const hide = ao._overrideVisibility.bind(ao);
    ao._overrideVisibility = () => {
      hide();
      this.scene.traverse((o) => { if (o.visible && (o.userData.noAO || o.isReflector || (o.isMesh && o.material && o.material.transparent))) { o.visible = false; ao._visibilityCache.push(o); } });
    };
    c.addPass(ao);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.15, 0.5, 1.6); c.addPass(this.bloom);
    c.addPass(new OutputPass());
  }
  // algo cambió: hay que rehacer sombras, reflejo e imagen fija
  dirty() { this.changed = true; this.reflDirty = true; this.renderer.shadowMap.needsUpdate = true; this.movedAt = performance.now(); }
  render(moving = false) {
    if (this.cached) {
      const refresh = this.changed || moving;
      this.changed = false;
      this.cached.render(this.scene, this.camera, moving, refresh);
    } else if (this.composer) this.composer.render(); else this.renderer.render(this.scene, this.camera);
  }
  // las piezas animadas van en su propia capa para poder redibujarlas solas
  markLive() {
    if (!this.cached) return;
    [this.water, this.spaWater, ...(this.flows || []), ...this.env.flames].forEach((o) => { if (o) o.traverse((m) => m.layers.set(LIVE)); });
  }
  // si un equipo potente va lento, pasa al modo liviano
  goLite() {
    this.lite = true; this.env.mobile = true; this.env.foliage.mobile = true; this.env.key = null;
    if (this.composer) { this.composer.dispose(); this.composer = null; }
    this.renderer.setPixelRatio(this.pixelRatio()); this.cached = new CachedRenderer(this.renderer);
    this.resize(); if (this.state) this.update(this.state);
  }

  // ---------- día / atardecer / noche ----------
  setTime(mode, instant) {
    this.nightTarget = mode === 'night' ? 1 : 0; this.sunsetTarget = mode === 'dusk' ? 1 : 0;
    if (instant) { this.night = this.nightTarget; this.sunset = this.sunsetTarget; this.applyTime(); }
  }
  applyTime() {
    const n = this.night, s = this.sunset;
    const mix3 = (day, dusk, night) => new THREE.Color(day).lerp(new THREE.Color(dusk), s).lerp(new THREE.Color(night), n);
    const num = (day, dusk, night) => lerp(lerp(day, dusk, s), night, n);
    const a = this.env.assets.sun;
    const dayDir = new THREE.Vector3(...(a ? a.day.sun : [0.55, 0.55, 0.45])).normalize();
    const duskDir = new THREE.Vector3(0.77, 0.24, 0.63).normalize();
    this.skyU.uSunDir.value.copy(dayDir).lerp(duskDir, s).normalize();
    this.skyU.uSunset.value = s; this.skyU.uNight.value = n;
    this.skyU.uSunCol.value.copy(mix3('#fff2d0', '#ff9a48', '#9fb6ff'));
    this.spaSky.top.value.copy(mix3('#4d9be6', '#3b4a86', '#050a1a')); this.spaSky.hor.value.copy(mix3('#d3e8f6', '#f0a070', '#18284a'));
    this.scene.fog.color.copy(mix3('#aecbea', '#c98d76', '#0a1020'));
    this.sun.color.copy(mix3('#fff0da', '#ffa055', '#000000'));
    this.sun.intensity = num(3.0, 2.3, 0);
    this.sun.position.copy(this.skyU.uSunDir.value).multiplyScalar(45);
    this.moon.intensity = lerp(0, 0.45, n);
    this.hemi.intensity = num(0.3, 0.25, 0.2);
    this.hemi.color.copy(mix3('#d6e8ff', '#ffc9a8', '#33468a')); this.hemi.groundColor.copy(mix3('#8a8a6a', '#6a4a3a', '#0d1426'));
    this.renderer.toneMappingExposure = num(0.9, 0.95, 1.15);
    const ibl = this.env.assets.ibl;
    this.scene.environment = n > 0.5 ? this.envNight : (s > 0.5 ? ibl.dusk : ibl.day) || this.envDay;
    this.scene.environmentIntensity = num(0.85, 0.55, 0.35);
    const lamps = Math.max(n, s * 0.55);
    if (this.bloom) { this.bloom.strength = lerp(0.12, 0.5, lamps); this.bloom.threshold = lerp(2.2, 0.95, lamps); }
    this.env.setTime(n, s);
    if (this.waterMat) this.waterMat.uniforms.uNight.value = Math.max(n, s * 0.25);
    if (this.spaMat) this.spaMat.uniforms.uNight.value = Math.max(n, s * 0.25);
    if (this.flows) this.flows.forEach((m) => { m.material.uniforms.uNight.value = Math.max(n, s * 0.25) * (m.userData.nightScale ?? 1); });
    this.updateLightsAmount();
    this.dirty();
  }
  updateLightsAmount() {
    // de día no se notan; se encienden al atardecer y plenas de noche
    const amt = this.lightsOn ? Math.max(this.night, this.sunset * 0.5) : 0;
    this.lightAmt = amt;
    if (this.waterMat) this.waterMat.uniforms.uLightAmt.value = amt * 0.2;
    if (this.spaMat) this.spaMat.uniforms.uLightAmt.value = amt * 0.3;
    this.paintLamps();
    if (this.spaLight) this.spaLight.intensity = amt * 3;
  }

  // ---------- materiales ----------
  tex(key, build) { if (!this.cache.has(key)) this.cache.set(key, build()); return this.cache.get(key); }
  matFrom(t, extra = {}) {
    t.map.repeat.set(1 / t.scale, 1 / t.scale); if (t.bumpMap) t.bumpMap.repeat.set(1 / t.scale, 1 / t.scale);
    return new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bumpMap || null, bumpScale: 0.9, roughness: t.rough, metalness: t.metal || 0, side: THREE.DoubleSide, ...extra });
  }
  interiorMaterial(t) {
    const m = this.matFrom(t, { envMapIntensity: 0.9 });
    const uni = this.uni, lamps = this.lampU;
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = uni.uTime; sh.uniforms.uCaus = uni.uCaus; sh.uniforms.uWY = uni.uWY;
      Object.assign(sh.uniforms, lamps);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWP; uniform float uTime; uniform float uCaus; uniform float uWY;
uniform vec3 uLampPos[${MAX_LAMPS}]; uniform vec3 uLampDir[${MAX_LAMPS}]; uniform float uLampN; uniform float uLampAmt; uniform vec3 uLampColor;
// cada lámpara alumbra en cono hacia adentro, perdiendo fuerza con la distancia
float lampLight(vec3 p, vec3 n){
  float sum = 0.0;
  for (int i = 0; i < ${MAX_LAMPS}; i++) {
    if (float(i) >= uLampN) break;
    vec3 d = p - uLampPos[i]; float r = length(d); vec3 u = d / max(r, 0.001);
    float cone = smoothstep(0.32, 0.93, dot(u, uLampDir[i]));
    float face = max(dot(n, -u), 0.0) * 0.75 + 0.25;
    sum += cone * face / (1.0 + r * r * 0.3);
  }
  return sum;
}
float caus(vec2 p, float t){ float a = 0.0; vec2 q = p*2.1; for(int i=0;i<3;i++){ q += vec2(sin(q.y*1.7+t*0.8+float(i)), cos(q.x*1.5-t*0.7+float(i)*1.7))*0.55; a += abs(sin(q.x)*sin(q.y)); } a /= 3.0; return pow(1.0 - a, 5.0); }`)
        .replace('#include <map_fragment>', `#include <map_fragment>
float below = 1.0 - smoothstep(uWY - 0.03, uWY + 0.05, vWP.y);
float cz = caus(vWP.xz*0.9 + vec2(vWP.y*0.4, -vWP.y*0.3), uTime);
diffuseColor.rgb *= 1.0 + cz * uCaus * 0.85 * below;
diffuseColor.rgb *= mix(1.0, 0.9, below);
float deepK = clamp((uWY - vWP.y) / 2.0, 0.0, 1.0);
diffuseColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.84, 0.95), deepK);`)
        // dentro de la piscina no se ven reflejos duros de las lámparas ni del sol
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
reflectedLight.directSpecular *= 0.08;
if (uLampAmt > 0.001) {
  vec3 wn = normalize(cross(dFdx(vWP), dFdy(vWP)));
  float lampK = 1.35 * pow(3.0 / max(uLampN, 3.0), 0.6);
  totalEmissiveRadiance += diffuseColor.rgb * uLampColor * min(lampLight(vWP, wn) * lampK, 1.35) * uLampAmt;
}`);
    };
    m.customProgramCacheKey = () => 'interior-lamps';
    return m;
  }
  partMaterial(state, part) {
    const { type, color } = findFinish(state, part);
    const key = `im:${type.id}:${color.id}`;
    if (!this.cache.has(key)) {
      const t = this.tex(`f:${type.id}:${color.id}`, () => finishTexture(type.id, color, this.aniso));
      this.cache.set(key, this.interiorMaterial(t));
    }
    return this.cache.get(key);
  }
  disposeGroup(g) {
    const shared = new Set(); this.cache.forEach((v) => { if (v && v.isMaterial) shared.add(v); });
    g.traverse((o) => {
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (!shared.has(m) && !m.userData.shared) m.dispose(); });
      if (o.isReflector && o.dispose) o.dispose();
      if (o.isLight && o.dispose) o.dispose();
    });
    while (g.children.length) g.remove(g.children[0]);
  }

  // ---------- construcción de la piscina ----------
  update(state) {
    this.state = state;
    const { shape, length: L, width: W, depth: D } = state;
    this.disposeGroup(this.poolGroup);
    let pts = outline(shape, L, W);
    this.basePts = pts; this.niche = null;
    // en piscinas curvas las escaleras van en un saliente que se agrega al contorno
    if (state.stairs && (shape === 'rounded' || shape === 'organic')) {
      const nSteps = Math.max(1, state.stairsSteps || 3), want = (state.pos || {}).stairs;
      const left = pts.reduce((a, b) => (b[0] < a[0] ? b : a));
      const at = want && want.x !== undefined ? want : { x: left[0], z: 0 };
      const made = stairNiche(pts, at, Math.max(0.9, state.stairsWidth || 1.6), nSteps * 0.34);
      pts = made.pts; this.niche = made.frame;
    }
    this.pts = pts;
    const bb = this.bb = bounds(pts);
    const floorM = this.partMaterial(state, 'floor'), wallM = this.partMaterial(state, 'walls'), stairM = this.partMaterial(state, 'stairs');
    const g = this.poolGroup;
    const infinity = isInfinity(state);
    const grate = !!state.grate;
    const wy = this.waterY = grate ? 0.008 : infinity ? -0.03 : -0.12; this.uni.uWY.value = wy;
    const edges = infinity ? infinityEdges(shape, L, W) : null;
    this.flows = [];

    g.add(new THREE.Mesh(flatGeometry(pts, null, -D), floorM));
    g.add(new THREE.Mesh(wallsGeometry(pts, infinity && !grate ? -0.034 : 0.0, -D), wallM));

    this.items = {}; this.stairsInfo = null; this.live = null;

    // agua con reflejo real
    const wt = byId(WATERS, state.water);
    const shader = {
      name: 'AquaWater',
      uniforms: {
        color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null },
        uTime: this.uni.uTime, uNight: { value: this.night }, uLightAmt: { value: 0 }, uOpacity: { value: 0.8 }, uReflect: { value: 0.1 },
        uTint: { value: col(wt.shallow) }, uDeep: { value: col(wt.deep) }, uSunDir: this.skyU.uSunDir, uSunCol: this.skyU.uSunCol, uLight: { value: new THREE.Color(1, 0.82, 0.58) },
        uFlow: { value: new THREE.Vector2(infinity ? 0.7 : 0.18, infinity ? -0.7 : 0.12) }, uHitA: { value: new THREE.Vector3() }, uHitB: { value: new THREE.Vector3() }
      },
      vertexShader: WATER_VERT, fragmentShader: WATER_FRAG
    };
    const q = this.lite ? 0.4 : 0.85;
    let surface = pts;
    if (infinity) {
      const hx = L / 2, hz = W / 2, o = 0.2;
      surface = shape === 'L'
        ? [[-hx, -hz - o], [hx + o, -hz - o], [hx + o, edges.zEnd], [edges.nearX, edges.zEnd], [edges.nearX, hz], [-hx, hz]]
        : [[-hx, -hz - o], [hx + o, -hz - o], [hx + o, hz], [-hx, hz]];
    }
    const water = new Reflector(flatXY(surface), { color: 0x888888, textureWidth: Math.round((this.host.clientWidth || 900) * q), textureHeight: Math.round((this.host.clientHeight || 600) * q), clipBias: 0.003, shader, multisample: this.lite ? 0 : 4 });
    water.rotation.x = -Math.PI / 2; water.position.y = wy; water.renderOrder = 5;
    const reflect = water.onBeforeRender;
    water.onBeforeRender = (...args) => {
      // en modo liviano el reflejo solo se rehace cuando cambia la vista
      if (this.cached && !this.reflDirty) return;
      this.reflDirty = false;
      // la cámara del reflejo se copia de la principal: debe ver lo fijo, no la capa animada
      if (this.cached) water.getReflectionCamera(args[2]).layers.set(0);
      const hidden = this.env.group.children.filter((o) => (o.userData.instanced || (this.lite && o.isInstancedMesh)) && o.visible);
      hidden.forEach((o) => { o.visible = false; });
      reflect.apply(water, args);
      hidden.forEach((o) => { o.visible = true; });
    };
    water.material.transparent = true; water.material.depthWrite = false; water.material.side = THREE.DoubleSide;
    // el espejo copia los valores: hay que volver a conectar el reloj y el sol, o el agua queda quieta
    Object.assign(water.material.uniforms, { uTime: this.uni.uTime, uSunDir: this.skyU.uSunDir, uSunCol: this.skyU.uSunCol });
    this.waterMat = water.material; this.water = water; g.add(water);

    // borde (coping)
    const cp = byId(COPINGS, state.coping);
    if (cp.c && !infinity && !grate) {
      const t = this.tex(`c:${cp.id}`, () => surfaceTexture({ ...cp, pattern: cp.pattern || 'plain' }, this.aniso));
      const cm = this.matFrom(t, { envMapIntensity: 0.5 });
      const top = new THREE.Mesh(ribbonGeometry(pts, -0.03, 0.3, 0.05, 0.05), cm);
      const lipIn = new THREE.Mesh(ribbonGeometry(pts, -0.03, -0.03, 0.05, -0.05), cm);
      const lipOut = new THREE.Mesh(ribbonGeometry(pts, 0.3, 0.3, 0.05, 0.0), cm);
      [top, lipIn, lipOut].forEach((m) => { m.castShadow = true; m.receiveShadow = true; g.add(m); });
    }

    // terraza
    const m = 2.9;
    const mount = this.spaMountOf(state);
    const spaAt = state.spa && mount !== 'inside' ? spaPlace(bb, (state.pos || {}).spa, this.spaOptions(state)) : null;
    const dk = byId(DECKS, state.deck);
    const dm = this.env.deckMaterial(dk) || this.matFrom(this.tex(`d:${dk.id}`, () => surfaceTexture(dk, this.aniso)), { envMapIntensity: 0.6 });
    const reach = SPA_R + 1.6;
    const dx0 = Math.min(bb.minX - m, spaAt ? spaAt.x - reach : 1e9), dx1 = Math.max(bb.maxX + m, spaAt ? spaAt.x + reach : -1e9);
    const dz0 = Math.min(bb.minZ - m, spaAt ? spaAt.z - reach : 1e9), dz1 = Math.max(bb.maxZ + m, spaAt ? spaAt.z + reach : -1e9);
    this.deckBox = { x0: dx0, x1: dx1, z0: dz0, z1: dz1 };
    const envName = state.env || 'casa';
    const o = this.env.deckRect(envName, this.deckBox, infinity);
    this.deckArgs = { o, dm, pts, shape, L, W, infinity };
    this.deckMesh = null;
    this.buildDeck(mount === 'builtin' ? spaAt : null);
    if (infinity) this.buildInfinity(edges, wt, dm, this.claddingMaterial(state), grate);

    if (grate) this.buildGrate(cp, wt, infinity ? [...edges.land, [-L / 2 + 0.02, -W / 2]] : pts, !infinity);
    if (grate && infinity) this.buildSpills(edges, wt);

    // elementos que se pueden arrastrar
    this.spaLight = null; this.spaMat = null; this.spaWater = null;
    this.parts = { floorM, wallM, stairM, wt, cp, wy, infinity };
    ['stairs', 'playa', 'spa', 'cisne', 'cascada'].forEach((id) => this.buildItem(id));

    // luces subacuáticas
    this.poolLights = [];
    this.placeLamps();
    const lt = LIGHTS.find((x) => x.id === state.lights) || LIGHTS[0];
    this.lightsOn = lt.id !== 'off'; this.shift = lt.id === 'color';
    this.setLightColor(lt.rgb || [1, 0.4, 0.4]);
    const build = () => {
      const pit = spaAt && mount === 'builtin' ? { x0: spaAt.x - SPA_R + 0.07, x1: spaAt.x + SPA_R - 0.07, z0: spaAt.z - SPA_R + 0.07, z1: spaAt.z + SPA_R - 0.07 } : null;
      this.env.build({ env: envName, deck: this.deckBox, pool: bb, loungers: !!state.loungers, infinity, depth: D, shape, pit });
      const [near, far] = envName === 'mar' ? [170, 620] : envName === 'montana' ? [60, 520] : [55, 240];
      this.scene.fog.near = near; this.scene.fog.far = far;
      this.placeLoungers();
      this.applyTime();
      this.markLive(); this.dirty();
    };
    clearTimeout(this.envTimer);
    if (!this.env.key) build(); else { this.envTimer = setTimeout(() => { if (!this.disposed) build(); }, 220); this.applyTime(); }
    this.setWater(this.waterOn);
    this.placeLoungers();
    this.markLive(); this.dirty();
    this.fitInfo = { size: Math.max(L, W), L, W, D };
    if (this.lastEnv && this.lastEnv !== envName && (envName === 'montana' || this.lastEnv === 'montana')) { this.tween = null; this.userMoved = false; }
    // al activar el borde Sin Fin se vuelve a la vista que muestra el muro
    if (infinity && this.lastInfinity === false) { this.tween = null; this.userMoved = false; }
    this.lastInfinity = infinity;
    this.lastEnv = envName;
    if (!this.userMoved && !this.tween) this.setView('aerial', true);
  }
  // desbordante con rejilla: piedra mojada, canal con rejilla y remate; el agua pasa sobre la piedra
  buildGrate(cp, wt, line, closed) {
    const g = this.poolGroup, stone = cp.c ? cp : DECKS[2];
    const key = `grate:${stone.id}`;
    if (!this.cache.has(key)) {
      const flat = this.matFrom(this.tex(`c:${stone.id}`, () => surfaceTexture({ ...stone, pattern: stone.pattern || 'plain' }, this.aniso)), { envMapIntensity: 0.7 });
      this.cache.set(key, flat);
      this.cache.set(`${key}:bars`, new THREE.MeshStandardMaterial({ map: grateTexture(stone.c, this.aniso), roughness: 0.6, side: THREE.DoubleSide }));
    }
    const add = (geometry, material) => { const m = new THREE.Mesh(geometry, material); m.receiveShadow = true; g.add(m); return m; };
    add(band(line, closed, -0.004, LIP, 0.004), this.cache.get(key));
    add(band(line, closed, LIP, LIP + GRATE, 0.006), this.cache.get(`${key}:bars`));
    // lámina de agua que sobresale del borde y termina en una sola línea antes de la rejilla
    const film = add(band(line, closed, -0.01, LIP - 0.012, 0.01), flowMaterial('film', this.uni, this.night, wt.shallow));
    film.userData.noAO = true; film.renderOrder = 7; film.visible = this.waterOn; this.flows.push(film);
  }

  // donde termina la rejilla, su agua cae al canal del Sin Fin (no se pierde)
  buildSpills(edges, wt) {
    const g = this.poolGroup, a = edges.over[0], c = edges.over[edges.over.length - 1];
    const night = Math.max(this.night, this.sunset * 0.25), mid = LIP + GRATE / 2, w = GRATE - 0.01;
    const dark = new THREE.MeshStandardMaterial({ color: '#131a1d', roughness: 0.8, side: THREE.DoubleSide });
    // extremo del fondo (izquierda) y extremo cercano (derecha); ambos vierten hacia +x
    [[a[0], a[1] - mid], [c[0], c[1] + mid]].forEach(([x, z]) => {
      // boca del canal bajo la rejilla
      const mouth = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.03, 0.11), dark);
      mouth.position.set(x + 0.064, -0.062, z); mouth.rotation.y = Math.PI / 2; g.add(mouth);
      const lip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.018, w + 0.05), this.cache.get('chrome') || this.chrome());
      lip.position.set(x + 0.09, -0.108, z); g.add(lip);
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x + 0.1, -0.095, 0), new THREE.Vector3(x + 0.34, -0.14, 0), new THREE.Vector3(x + 0.44, -1.13, 0));
      const sheet = new THREE.PlaneGeometry(1, 1, 12, 20), pos = sheet.attributes.position, uv = sheet.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const u = uv.getX(i), t = 1 - uv.getY(i), q = curve.getPoint(t);
        pos.setXYZ(i, q.x, q.y, z + (u - 0.5) * w * (1 + t * 0.15));
        uv.setXY(i, u, t);
      }
      sheet.computeVertexNormals();
      const water = new THREE.Mesh(sheet, flowMaterial('sheet', this.uni, night, wt.shallow));
      const foam = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), flowMaterial('foam', this.uni, night, wt.shallow));
      foam.rotation.x = -Math.PI / 2; foam.position.set(x + 0.46, -1.112, z);
      [water, foam].forEach((m) => { m.renderOrder = 9; m.userData.noAO = true; m.visible = this.waterOn; g.add(m); this.flows.push(m); });
    });
  }

  // ---------- lámparas de la piscina ----------
  haloTexture() {
    if (!this.cache.has('halo')) {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const g = c.getContext('2d'), grad = g.createRadialGradient(64, 64, 4, 64, 64, 64);
      grad.addColorStop(0, 'rgba(255,255,255,0.95)'); grad.addColorStop(0.25, 'rgba(255,255,255,0.45)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
      this.cache.set('halo', new THREE.CanvasTexture(c));
    }
    return this.cache.get('halo');
  }
  // pieza visible: aro de acero, lente y resplandor sobre la pared
  lampFixture() {
    const group = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.095, 0.135, 28), new THREE.MeshStandardMaterial({ color: '#c9cfd3', roughness: 0.3, metalness: 0.9, side: THREE.DoubleSide }));
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.095, 28), new THREE.MeshBasicMaterial({ color: '#dfe9ec', side: THREE.DoubleSide }));
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), new THREE.MeshBasicMaterial({ map: this.haloTexture(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    ring.position.z = 0.012; disc.position.z = 0.011; halo.position.z = 0.016; halo.userData.noAO = true;
    group.add(ring, disc, halo);
    this.poolGroup.add(group);
    return { disc, halo, group };
  }
  // tramos de pared ocupados por la escalera y la playa
  lampBlocks() {
    const st = this.state;
    if (!(st.shape === 'rect' || st.shape === 'L')) return [];
    const blocks = [];
    const k = this.stairsLayout(this.posOf('stairs'));
    if (k) blocks.push({ side: k.side, along: [k.center - k.sw / 2, k.center + k.sw / 2], depth: k.tread * k.n });
    const spa = this.spaInside(this.posOf('spa'));
    if (spa) blocks.push({ side: spa.side, along: [spa.center - spa.size / 2, spa.center + spa.size / 2], depth: spa.size });
    return blocks;
  }
  // punto sobre el muro exterior de la playa (si está pegado a él)
  riserSpot(l, d) {
    const p = this.playaLayout(this.posOf('playa'));
    if (!p || p.len < 0.5) return null;
    const axisZ = p.side.axis === 'z', off = axisZ ? l.x : l.z, along = axisZ ? l.z : l.x;
    const wall = p.side.at + (axisZ ? p.side.n[0] : p.side.n[1]) * p.depth;
    if (Math.abs(off - wall) > 0.08 || along < p.center - p.len / 2 || along > p.center + p.len / 2) return null;
    const [x, z] = sidePoint(p.side, along, p.depth + 0.006);
    return { x, z, nx: p.side.n[0], nz: p.side.n[1], d: Math.max(d, 0.55) };
  }
  // si la playa tapa una lámpara, pasa al muro exterior de la playa
  overShelf(spot) {
    const p = this.playaLayout(this.posOf('playa'));
    if (!p || p.len < 0.5) return spot;
    const axisZ = p.side.axis === 'z', off = axisZ ? spot.x : spot.z, along = axisZ ? spot.z : spot.x;
    if (Math.abs(off - p.side.at) > 0.06 || along < p.center - p.len / 2 - 0.1 || along > p.center + p.len / 2 + 0.1) return spot;
    const [x, z] = sidePoint(p.side, clamp(along, p.center - p.len / 2 + 0.18, p.center + p.len / 2 - 0.18), p.depth + 0.006);
    const [, dMax] = this.lampDepthRange();
    return { ...spot, x, z, nx: p.side.n[0], nz: p.side.n[1], d: Math.min(dMax, Math.max(spot.d, 0.55)) };
  }
  lampDepthRange() { return [0.15, Math.max(0.2, this.state.depth - 0.14)]; }
  // lista de lámparas: {x, z, d (profundidad bajo el borde), nx, nz}. Manual si el usuario las editó.
  lampList() {
    const st = this.state, [dMin, dMax] = this.lampDepthRange(), def = clamp(Math.min(0.75, st.depth * 0.52), dMin, dMax);
    const manual = (this.live && this.live.lamps) || st.lamps;
    if (manual && manual.length) {
      return manual.slice(0, MAX_LAMPS).map((l) => {
        const onShelf = this.riserSpot(l, clamp(l.d ?? def, dMin, dMax));
        if (onShelf) return onShelf;
        const e = snapEdge(this.pts, l.x, l.z, {});
        return this.overShelf({ x: e.x, z: e.z, nx: e.n[0], nz: e.n[1], d: clamp(l.d ?? def, dMin, dMax) });
      });
    }
    const n = 3;
    // si la playa tapa la pared que se ve, las lámparas van en su muro exterior
    const shelf = this.playaLayout(this.posOf('playa'));
    if (shelf && shelf.len >= 1.6 && (shelf.side.id === 'far' || shelf.side.id === 'left')) {
      return Array.from({ length: n }, (_, i) => {
        const [x, z] = sidePoint(shelf.side, shelf.center - shelf.len / 2 + (shelf.len * (i + 0.5)) / n, shelf.depth + 0.006);
        return { x, z, nx: shelf.side.n[0], nz: shelf.side.n[1], d: clamp(Math.max(def, 0.6), dMin, dMax) };
      });
    }
    let spots = null;
    if (st.shape === 'rect' || st.shape === 'L') spots = lampSpots(poolSides(st.shape, st.length, st.width), this.lampBlocks(), n);
    if (!spots || spots.length < n) spots = perimeterSamples(this.basePts, n).map((q) => ({ x: q.x, z: q.z, nx: -q.nx, nz: -q.nz }));
    return spots.slice(0, n).map((q) => this.overShelf({ x: q.x, z: q.z, nx: q.nx, nz: q.nz, d: def }));
  }
  placeLamps() {
    if (!this.poolLights || !this.pts) return;
    const list = this.lampList();
    while (this.poolLights.length < list.length) this.poolLights.push(this.lampFixture());
    while (this.poolLights.length > list.length) {
      const old = this.poolLights.pop();
      this.poolGroup.remove(old.group); this.disposeGroup(old.group);
    }
    const U = this.lampU;
    list.forEach((s, i) => {
      const l = this.poolLights[i];
      l.group.position.set(s.x, -s.d, s.z);
      l.group.rotation.y = Math.atan2(s.nx, s.nz);
      l.at = s;
      U.uLampPos.value[i].set(s.x + s.nx * 0.12, -s.d, s.z + s.nz * 0.12);
      U.uLampDir.value[i].set(s.nx, -0.22, s.nz).normalize();
    });
    U.uLampN.value = list.length;
    this.paintLamps();
  }
  // dónde queda una lámpara arrastrada: sobre la pared más cercana y fuera de escalera y playa
  lampSpot(x, z, d) {
    const p = this.playaLayout(this.posOf('playa'));
    if (p && p.len > 0.5) {
      // dentro de la huella de la playa, la luz se pone en su muro exterior
      const axisZ = p.side.axis === 'z', off = axisZ ? x : z, along = axisZ ? z : x, inward = (off - p.side.at) * (axisZ ? p.side.n[0] : p.side.n[1]);
      if (inward > -0.4 && inward < p.depth + 0.5 && along > p.center - p.len / 2 && along < p.center + p.len / 2) {
        const [rx, rz] = sidePoint(p.side, clamp(along, p.center - p.len / 2 + 0.18, p.center + p.len / 2 - 0.18), p.depth + 0.006);
        return { x: +rx.toFixed(2), z: +rz.toFixed(2), d: +Math.max(d, 0.55).toFixed(2) };
      }
    }
    const e = snapEdge(this.pts, x, z, {});
    let px = e.x, pz = e.z;
    if (d > 0.34) {
      this.lampBlocks().forEach((b) => {
        const axisZ = b.side.axis === 'z', off = axisZ ? px : pz, along = axisZ ? pz : px;
        if (Math.abs(off - b.side.at) > 0.05 || along <= b.along[0] - 0.14 || along >= b.along[1] + 0.14) return;
        const free = [b.along[0] - 0.16, b.along[1] + 0.16].filter((v) => v > b.side.lo + 0.2 && v < b.side.hi - 0.2);
        if (!free.length) return;
        const to = free.sort((u, v) => Math.abs(u - along) - Math.abs(v - along))[0];
        if (axisZ) pz = to; else px = to;
      });
    }
    return { x: +px.toFixed(2), z: +pz.toFixed(2), d: +d.toFixed(2) };
  }
  // de día la lente se ve apagada (gris claro); de noche encendida
  paintLamps() {
    const amt = this.lightAmt || 0;
    (this.poolLights || []).forEach((l) => {
      l.disc.material.color.set('#c6d3d8').lerp(this.lampTint || new THREE.Color('#fff0d0'), Math.min(1, amt * 1.4));
      l.disc.material.toneMapped = amt < 0.05;
      l.halo.material.color.copy(this.lampU.uLampColor.value);
      l.halo.material.opacity = amt * 0.8 * Math.pow(3 / Math.max(3, this.poolLights.length), 0.35);
      l.halo.visible = amt > 0.02;
    });
    this.lampU.uLampAmt.value = amt;
  }
  showLamp(i) {
    const item = this.draggables().find((d) => d.id === `lamp:${i}`);
    this.drag.show(item || null);
    clearTimeout(this.lampTimer);
    this.lampTimer = setTimeout(() => { if (!this.disposed && !this.drag.active) this.drag.show(null); }, 1600);
  }

  // ---------- elementos que se mueven ----------
  // una pieza = un grupo propio, para poder rehacerla mientras se arrastra
  buildItem(id, override) {
    const st = this.state, old = this.items[id];
    if (old) {
      this.flows = this.flows.filter((m) => !old.flows.includes(m));
      this.poolGroup.remove(old.group); this.disposeGroup(old.group);
      delete this.items[id];
    }
    const value = override || this.posOf(id);
    const item = this['make_' + id](value);
    if (!item) return null;
    item.id = id; item.flows = item.flows || [];
    this.poolGroup.add(item.group);
    this.flows.push(...item.flows);
    this.items[id] = item;
    return item;
  }
  // posición guardada, o la que se está arrastrando en este momento
  posOf(id) { return (this.live && this.live[id]) || (this.state.pos || {})[id]; }
  // lado y ancho de la playa (la escalera se mide contra ella)
  shelfBase() {
    const st = this.state;
    if (!st.playa || !(st.shape === 'rect' || st.shape === 'L')) return null;
    const sides = poolSides(st.shape, st.length, st.width), value = this.posOf('playa');
    const v = value && sides[value.s] ? value : { s: 'near', c: 0 }, side = sides[v.s];
    return { sides, v, side, depth: Math.min(1.5, side.cross * 0.32), top: -0.34 };
  }
  stairsLayout(value) {
    const st = this.state;
    if (!st.stairs || !(st.shape === 'rect' || st.shape === 'L')) return null;
    const sides = poolSides(st.shape, st.length, st.width), shelf = this.shelfBase();
    // con playa, la escalera va a su lado, en el extremo elegido; sin playa, en el extremo de la piscina
    const def = shelf
      ? { s: shelf.v.s, c: st.stairsEnd === 'right' ? 1 : -1 }
      : { s: st.shape === 'L' ? 'left' : (st.stairsEnd || 'left'), c: st.stairsPos === 'center' ? 0 : st.stairsPos === 'end' ? 1 : -1 };
    const v = value && sides[value.s] ? value : def, side = sides[v.s];
    const sideLen = side.hi - side.lo;
    // si comparten lado, la escalera deja espacio a la playa
    const max = shelf && shelf.v.s === v.s ? sideLen - 1.1 : sideLen - 0.05;
    const sw = Math.max(0.8, Math.min(st.stairsWidth || 1.6, max));
    const n = Math.max(1, st.stairsSteps || 3);
    // con playa, el último peldaño no pasa del ancho de la playa
    const tread = shelf ? Math.min(0.5, shelf.depth / n, (side.cross - 0.4) / n) : Math.min(0.34, (side.cross - 0.4) / n);
    return { side, v, sw, n, tread, shelf, center: alongCenter(side, sw, v.c) };
  }
  // escaleras de piscinas curvas: dentro del saliente, bajando hacia el agua
  makeNicheStairs() {
    const f = this.niche, st = this.state, D = st.depth, { stairM } = this.parts;
    const n = Math.max(1, st.stairsSteps || 3), tread = 0.34, rise = Math.min(0.28, (D - 0.2) / n);
    const group = new THREE.Group(), turn = Math.atan2(f.out[0], f.out[1]);
    for (let k = 1; k <= n; k++) {
      const top = -rise * k, h = top + D, away = f.outer - tread * (k - 1) - tread / 2 - 0.004;
      const geom = new THREE.BoxGeometry(f.width - 0.012, h, tread);
      const mesh = new THREE.Mesh(geom, stairM);
      mesh.position.set(f.mid[0] + f.out[0] * away, -D + h / 2, f.mid[1] + f.out[1] * away); mesh.rotation.y = turn;
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.updateMatrixWorld(); worldUV(geom, mesh.matrixWorld); group.add(mesh);
    }
    this.stairsInfo = { width: f.width, steps: n, volume: 0 };
    return { group, rank: 1, y: -0.2, anchor: [f.anchor.x, f.anchor.z], value: { x: +f.anchor.x.toFixed(2), z: +f.anchor.z.toFixed(2) } };
  }
  make_stairs(value) {
    if (this.niche) return this.makeNicheStairs();
    const k0 = this.stairsLayout(value);
    if (!k0) { this.stairsInfo = null; return null; }
    const { side, v, sw, n, tread, center, shelf } = k0, st = this.state, D = st.depth, { stairM } = this.parts;
    const group = new THREE.Group();
    // la contrahuella se ajusta para que siempre salgan los peldaños pedidos
    const rise = shelf ? Math.max(0.05, (D + shelf.top) / n) : Math.min(0.28, (D - 0.2) / n), acrossX = side.axis === 'z';
    const first = shelf ? shelf.top : -rise;
    for (let k = 1; k <= n; k++) {
      // el peldaño de arriba es el más corto: cada uno ocupa su propia franja
      const top = first - rise * (k - 1), h = top + D;
      const [x, z] = sidePoint(side, center, tread * (k - 1) + tread / 2 + 0.004);
      const geom = new THREE.BoxGeometry(acrossX ? tread : sw - 0.008, h, acrossX ? sw - 0.008 : tread);
      const mesh = new THREE.Mesh(geom, stairM);
      mesh.position.set(x, -D + h / 2, z);
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.updateMatrixWorld(); worldUV(geom, mesh.matrixWorld); group.add(mesh);
    }
    this.stairsInfo = { width: sw, steps: n, volume: sw * tread * (n * (D + first) - (rise * n * (n - 1)) / 2) };
    return { group, rank: 1, y: -0.2, anchor: sidePoint(side, center, (tread * n) / 2), value: v };
  }
  // playa húmeda: repisa poco profunda pegada a un lado
  playaLayout(value) {
    const st = this.state, base = this.shelfBase();
    if (!base) return null;
    const v = value && base.sides[value.s] ? value : base.v, side = base.sides[v.s];
    const depth = Math.min(1.5, side.cross * 0.32);
    let lo = side.lo + 0.004, hi = side.hi - 0.004;
    const k = this.stairsLayout(this.posOf('stairs'));
    if (k) {
      const reach = [k.center - k.sw / 2, k.center + k.sw / 2];
      if (k.side.id === side.id) {
        // mismo lado: la playa ocupa el tramo libre más largo
        if (reach[0] - lo >= hi - reach[1]) hi = Math.min(hi, reach[0]); else lo = Math.max(lo, reach[1]);
      } else if (k.side.axis !== side.axis) {
        // lado vecino: la playa empieza donde la escalera termina
        const run = k.tread * k.n;
        const touches = side.at > 0 ? reach[1] > side.at - depth : reach[0] < side.at + depth;
        if (touches) { if (k.side.at < 0) lo = Math.max(lo, k.side.at + run); else hi = Math.min(hi, k.side.at - run); }
      }
    }
    const spa = this.spaInside(this.posOf('spa'));
    if (spa) {
      const reach = [spa.center - spa.size / 2 - spa.margin, spa.center + spa.size / 2 + spa.margin];
      if (spa.side.id === side.id) { if (reach[0] - lo >= hi - reach[1]) hi = Math.min(hi, reach[0]); else lo = Math.max(lo, reach[1]); }
      else if (spa.side.axis !== side.axis) {
        const touches = side.at > 0 ? reach[1] > side.at - depth : reach[0] < side.at + depth;
        if (touches) { if (spa.side.at < 0) lo = Math.max(lo, spa.side.at + spa.size + spa.margin); else hi = Math.min(hi, spa.side.at - spa.size - spa.margin); }
      }
    }
    const len = Math.max(0, Math.min(st.playaLen || 99, hi - lo));
    return { side, v, depth, len, lo, hi, center: alongCenter(side, len, v.c, lo, hi) };
  }
  make_playa(value) {
    const k = this.playaLayout(value), D = this.state.depth, top = -0.34, h = top + D;
    if (!k || h <= 0.1 || k.hi - k.lo < 0.6) return null;
    const { side, v, depth, len, center } = k, acrossX = side.axis === 'z';
    const group = new THREE.Group();
    const [x, z] = sidePoint(side, center, depth / 2 + 0.004);
    const geom = new THREE.BoxGeometry(acrossX ? depth : len, h, acrossX ? len : depth);
    const shelf = new THREE.Mesh(geom, this.parts.floorM);
    shelf.position.set(x, -D + h / 2, z); shelf.receiveShadow = true;
    shelf.updateMatrixWorld(); worldUV(geom, shelf.matrixWorld); group.add(shelf);
    return { group, rank: 2, y: top, anchor: [x, z], value: v };
  }
  spaMountOf(st) { return st.spaMount === 'inside' && st.shape === 'organic' ? 'builtin' : st.spaMount; }
  spaOptions(st) {
    const cp = byId(COPINGS, st.coping);
    return { builtin: this.spaMountOf(st) === 'builtin', gap: st.grate ? BAND + 0.04 : cp.c ? 0.3 : 0.06 };
  }
  // spa dentro de la piscina: pegado a un lado o en una esquina
  spaInside(value) {
    const st = this.state;
    if (!st.spa || this.spaMountOf(st) !== 'inside') return null;
    const sides = poolSides(st.shape, st.length, st.width);
    const v = value && sides[value.s] ? value : { s: 'far', c: 1 }, side = sides[v.s];
    const size = clamp(Math.min(st.width * 0.52, st.length * 0.34), 1.5, 2.2);
    const margin = st.shape === 'rounded' ? Math.min(0.9, st.width * 0.3) * 0.35 : 0;
    return { side, v, size, margin, center: alongCenter(side, size, v.c, side.lo + margin, side.hi - margin) };
  }
  makeInsideSpa(value) {
    const st = this.state, k = this.spaInside(value), D = st.depth;
    const { floorM, wallM, wt, wy, cp } = this.parts, square = st.spaShape === 'square';
    const half = k.size / 2, inner = half - 0.17, rimY = wy + 0.09;
    const [x, z] = sidePoint(k.side, k.center, half + k.margin);
    const group = new THREE.Group(); group.position.set(x, 0, z);
    const stone = cp.c ? cp : DECKS[2], key = `spa:${stone.id}`;
    if (!this.cache.has(key)) this.cache.set(key, this.matFrom(this.tex(`c:${stone.id}`, () => surfaceTexture({ ...stone, pattern: stone.pattern || 'plain' }, this.aniso))));
    const seg = square ? 4 : 64, turn = square ? Math.PI / 4 : 0, f = square ? Math.SQRT2 : 1;
    const add = (geometry, material, y, flat) => { const m = new THREE.Mesh(geometry, material); m.position.y = y; if (flat) m.rotation.x = -Math.PI / 2; group.add(m); return m; };
    const wall = (r, h, y) => {
      let g = new THREE.CylinderGeometry(r * f, r * f, h, seg, 1, true, turn);
      if (square) { const flatG = g.toNonIndexed(); g.dispose(); g = flatG; g.computeVertexNormals(); }
      const m = add(g, wallM, y); group.updateMatrixWorld(true); worldUV(g, m.matrixWorld); return m;
    };
    const disc = (r) => new THREE.CircleGeometry(r * f, seg, turn);
    const floorY = Math.max(-D + 0.06, wy - 0.86), benchY = wy - 0.42, bench = inner - 0.34;
    // muro divisorio con el mismo enchape de la piscina y remate a flor de agua
    wall(half, rimY + D, (rimY - D) / 2);
    add(new THREE.RingGeometry(inner * f, (half + 0.006) * f, seg, 1, turn), this.cache.get(key), rimY, true).receiveShadow = true;
    wall(inner, rimY - floorY, (rimY + floorY) / 2);
    add(new THREE.RingGeometry(bench * f, inner * f, seg, 1, turn), floorM, benchY, true);
    wall(bench, benchY - floorY, (benchY + floorY) / 2);
    add(disc(bench), floorM, floorY, true);
    const sm = this.spaMat = new THREE.ShaderMaterial({
      vertexShader: SIMPLE_VERT, fragmentShader: WATER_SIMPLE_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uTime: this.uni.uTime, uNight: { value: Math.max(this.night, this.sunset * 0.25) }, uLightAmt: { value: (this.lightAmt || 0) * 0.3 }, uOpacity: { value: 0.62 }, uTint: { value: col(wt.shallow) }, uDeep: { value: col(wt.deep) }, uSkyTop: this.spaSky.top, uSkyHor: this.spaSky.hor, uSunDir: this.skyU.uSunDir, uSunCol: this.skyU.uSunCol, uLight: { value: new THREE.Color(1, 0.82, 0.58) } }
    });
    const water = add(disc(inner), sm, wy + 0.065, true); water.renderOrder = 6; water.visible = this.waterOn; this.spaWater = water;
    const bubbles = [];
    [[-0.28, -0.22], [0.3, 0.16], [-0.04, 0.32]].forEach(([bx, bz]) => {
      const b = new THREE.Mesh(new THREE.CircleGeometry(0.23, 24), flowMaterial('foam', this.uni, Math.max(this.night, this.sunset * 0.25) * 0.15, wt.shallow));
      b.rotation.x = -Math.PI / 2; b.position.set(bx, wy + 0.074, bz); b.renderOrder = 7; b.userData.noAO = true; b.visible = this.waterOn; b.userData.nightScale = 0.15;
      group.add(b); bubbles.push(b);
    });
    this.spaLight = new THREE.PointLight('#ffd9a3', (this.lightAmt || 0) * 2, 4, 1.8); this.spaLight.position.y = wy - 0.25; group.add(this.spaLight);
    return { group, flows: bubbles, rank: 0, y: rimY, anchor: [x, z], value: k.v };
  }
  // piso de la terraza; con spa empotrado lleva su hueco
  buildDeck(spaAt) {
    const { o, dm, pts, shape, L, W, infinity } = this.deckArgs;
    if (this.deckMesh) { this.poolGroup.remove(this.deckMesh); this.deckMesh.geometry.dispose(); }
    let geometry;
    if (infinity) geometry = flatGeometry(infinityDeck(shape, L, W, o), null, 0.0);
    else {
      const holes = [pts];
      if (spaAt) {
        const square = this.state.spaShape === 'square', r = SPA_R - 0.18, n = square ? 4 : 56, k = square ? Math.SQRT2 : 1;
        holes.push(Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + (square ? Math.PI / 4 : 0); return [spaAt.x + Math.cos(a) * r * k, spaAt.z + Math.sin(a) * r * k]; }));
      }
      geometry = flatGeometry([[o.x0, o.z0], [o.x1, o.z0], [o.x1, o.z1], [o.x0, o.z1]], holes, 0.0);
    }
    const deck = new THREE.Mesh(geometry, dm);
    deck.receiveShadow = true; this.poolGroup.add(deck); this.deckMesh = deck;
  }
  make_spa(value) {
    const st = this.state;
    if (!st.spa) return null;
    if (this.spaMountOf(st) === 'inside') return this.makeInsideSpa(value);
    const { floorM, wallM, wt, cp } = this.parts, R = SPA_R, builtin = this.spaMountOf(st) === 'builtin', square = st.spaShape === 'square';
    const at = spaPlace(this.bb, value, this.spaOptions(st));
    const group = new THREE.Group(); group.position.set(at.x, 0, at.z);
    const cpItem = cp.c ? cp : DECKS[2];
    const key = `spa:${cpItem.id}`;
    if (!this.cache.has(key)) this.cache.set(key, this.matFrom(this.tex(`c:${cpItem.id}`, () => surfaceTexture({ ...cpItem, pattern: cpItem.pattern || 'plain' }, this.aniso))));
    const cmat = this.cache.get(key);
    // redondo o cuadrado con las mismas piezas: el cuadrado es un "cilindro" de 4 lados
    const seg = square ? 4 : 64, turn = square ? Math.PI / 4 : 0, k = square ? Math.SQRT2 : 1;
    const add = (geometry, material, y, flat) => {
      const m = new THREE.Mesh(geometry, material); m.position.y = y;
      if (flat) m.rotation.x = -Math.PI / 2;
      group.add(m); return m;
    };
    const wall = (top, bottom, h, material, y) => {
      let g = new THREE.CylinderGeometry(top * k, bottom * k, h, seg, 1, true, turn);
      if (square) { const flatG = g.toNonIndexed(); g.dispose(); g = flatG; g.computeVertexNormals(); }
      const m = add(g, material, y);
      group.updateMatrixWorld(true); worldUV(g, m.matrixWorld);
      return m;
    };
    const disc = (r) => new THREE.CircleGeometry(r * k, seg, turn);
    const ring = (inner, outer) => new THREE.RingGeometry(inner * k, outer * k, seg, 1, turn);
    const inner = builtin ? R - 0.18 : R - 0.2;
    let waterY;
    if (builtin) {
      // a ras de la terraza: borde, paredes, banca y fondo
      const bench = inner - 0.36;
      add(ring(inner, R), cmat, 0.016, true).receiveShadow = true;
      wall(R, R, 0.016, cmat, 0.008);
      wall(inner, inner, 0.86, wallM, -0.43);
      add(ring(bench, inner), floorM, -0.46, true);
      wall(bench, bench, 0.4, wallM, -0.66);
      add(disc(bench), floorM, -0.86, true);
      waterY = -0.07;
    } else {
      const hgt = 0.5;
      wall(R, R + (square ? 0 : 0.02), hgt, cmat, hgt / 2).castShadow = true;
      add(ring(R - 0.22, R + (square ? 0.02 : 0.04)), cmat, hgt + 0.001, true);
      add(disc(inner), floorM, hgt - 0.62, true);
      wall(inner, inner, 0.62, wallM, hgt - 0.31);
      waterY = hgt - 0.1;
    }
    const sm = this.spaMat = new THREE.ShaderMaterial({
      vertexShader: SIMPLE_VERT, fragmentShader: WATER_SIMPLE_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uTime: this.uni.uTime, uNight: { value: Math.max(this.night, this.sunset * 0.25) }, uLightAmt: { value: (this.lightAmt || 0) * 0.5 }, uOpacity: { value: 0.9 }, uTint: { value: col(wt.shallow) }, uDeep: { value: col(wt.deep) }, uSkyTop: this.spaSky.top, uSkyHor: this.spaSky.hor, uSunDir: this.skyU.uSunDir, uSunCol: this.skyU.uSunCol, uLight: { value: new THREE.Color(1, 0.82, 0.58) } }
    });
    const water = add(disc(inner), sm, waterY, true); water.renderOrder = 6; water.visible = this.waterOn; this.spaWater = water;
    // burbujas de los chorros
    const bubbles = [];
    [[-0.38, -0.3], [0.4, 0.22], [-0.05, 0.45]].forEach(([x, z]) => {
      const b = new THREE.Mesh(new THREE.CircleGeometry(0.26, 24), flowMaterial('foam', this.uni, Math.max(this.night, this.sunset * 0.25), wt.shallow));
      b.rotation.x = -Math.PI / 2; b.position.set(x, waterY + 0.008, z); b.renderOrder = 7; b.userData.noAO = true; b.visible = this.waterOn;
      // el spa está iluminado: de noche las burbujas no se oscurecen
      b.userData.nightScale = 0.15; b.material.uniforms.uNight.value *= 0.15;
      group.add(b); bubbles.push(b);
    });
    this.spaLight = new THREE.PointLight('#ffd9a3', (this.lightAmt || 0) * 3, 6, 1.8); this.spaLight.position.y = waterY - 0.3; group.add(this.spaLight);
    return { group, flows: bubbles, rank: 0, y: builtin ? 0 : 0.5, anchor: [at.x, at.z], value: at };
  }
  // chorro y cascada: van sobre el borde y miran hacia el agua
  edgeItem(id, value, fallback) {
    const st = this.state;
    if (!st[id] || !hasStraightSides(st)) return null;
    const want = value || fallback;
    return snapEdge(this.pts, want.x, want.z, { L: st.length, W: st.width, infinity: this.parts.infinity });
  }
  chrome() {
    if (!this.cache.has('chrome')) this.cache.set('chrome', new THREE.MeshStandardMaterial({ color: '#dfe3e6', roughness: 0.16, metalness: 1, side: THREE.DoubleSide, envMapIntensity: 1.4 }));
    return this.cache.get('chrome');
  }
  make_cisne(value) {
    const st = this.state, nearX = st.shape === 'L' ? st.length / 2 - Math.max(1.6, st.length * 0.3) : st.length / 2;
    const e = this.edgeItem('cisne', value, { x: nearX - 0.75, z: this.bb.maxZ });
    if (this.waterMat) this.waterMat.uniforms.uHitA.value.set(0, 0, 0);
    if (!e) return null;
    const { wt, wy } = this.parts;
    const f = swanSpout({ x: 0, z: 0.28, wy, chrome: this.chrome(), uni: this.uni, night: Math.max(this.night, this.sunset * 0.25), tint: wt.shallow });
    f.group.position.set(e.x, 0, e.z); f.group.rotation.y = Math.atan2(-e.n[0], -e.n[1]);
    f.flows.forEach((m) => { m.visible = this.waterOn; });
    this.waterMat.uniforms.uHitA.value.set(e.x + e.n[0] * 1.04, e.z + e.n[1] * 1.04, 1);
    return { group: f.group, flows: f.flows, rank: 0, y: 0, anchor: [e.x, e.z], value: { x: +e.x.toFixed(2), z: +e.z.toFixed(2) } };
  }
  make_cascada(value) {
    const st = this.state;
    const z = st.shape === 'organic' ? 0 : this.bb.minZ + Math.min(1.1, st.width * 0.28);
    const e = this.edgeItem('cascada', value, { x: this.bb.minX, z });
    if (this.waterMat) this.waterMat.uniforms.uHitB.value.set(0, 0, 0);
    if (!e) return null;
    const { wt, wy } = this.parts;
    const f = bladeCascade({ x: 0, z: 0, wy, chrome: this.chrome(), uni: this.uni, night: Math.max(this.night, this.sunset * 0.25), tint: wt.shallow });
    f.group.position.set(e.x, 0, e.z); f.group.rotation.y = Math.atan2(-e.n[1], e.n[0]);
    f.flows.forEach((m) => { m.visible = this.waterOn; });
    this.waterMat.uniforms.uHitB.value.set(e.x + e.n[0] * 0.58, e.z + e.n[1] * 0.58, 0.8);
    return { group: f.group, flows: f.flows, rank: 0, y: 0, anchor: [e.x, e.z], value: { x: +e.x.toFixed(2), z: +e.z.toFixed(2) } };
  }
  loungerSpot(value) {
    const st = this.state;
    const deck = this.env.deckRect(st.env || 'casa', this.deckBox, this.parts.infinity);
    const spa = st.spa && this.spaMountOf(st) !== 'inside' ? spaPlace(this.bb, (st.pos || {}).spa, this.spaOptions(st)) : null;
    return loungerPlace(this.bb, deck, value, { infinity: this.parts.infinity, env: st.env || 'casa', spa });
  }
  placeLoungers(value) {
    if (!this.deckBox || !this.parts) return;
    this.env.placeSet(this.loungerSpot(value || (this.state.pos || {}).loungers));
  }
  // lo que se puede agarrar ahora mismo
  draggables() {
    const list = Object.values(this.items || {}).map((i) => ({ id: i.id, object: i.group, water: i.flows, rank: i.rank, y: i.y, anchor: i.anchor }));
    (this.poolLights || []).forEach((l, i) => {
      if (l.at) list.push({ id: `lamp:${i}`, object: l.group, water: [l.halo], rank: 0, y: -l.at.d, anchor: [l.at.x, l.at.z] });
    });
    if (this.state && this.state.loungers && this.env.setRoot.children.length) {
      const o = this.env.setRoot;
      list.push({ id: 'loungers', object: o, rank: 0, y: 0, anchor: [o.position.x, o.position.z] });
    }
    return list;
  }
  // mueve un elemento mientras se arrastra y devuelve su nueva posición
  dragTo(id, x, z) {
    if (id.startsWith('lamp:')) {
      const i = +id.slice(5), list = this.lampList().map(({ x: lx, z: lz, d }) => ({ x: +lx.toFixed(2), z: +lz.toFixed(2), d: +d.toFixed(2) }));
      if (!list[i]) return null;
      list[i] = this.lampSpot(x, z, list[i].d);
      this.live = { ...(this.live || {}), lamps: list };
      this.placeLamps(); this.markLive(); this.dirty();
      return list;
    }
    if (id === 'loungers') {
      const spot = this.loungerSpot({ x, z });
      this.env.placeSet(spot); this.dirty();
      return { x: spot.x, z: spot.z };
    }
    let value = { x, z };
    // escaleras en piscina curva: cambia el contorno, así que se rearma la piscina (sin saturar)
    if (id === 'stairs' && this.niche) {
      const now = performance.now();
      if (now - (this.lastRebuild || 0) > 110) { this.lastRebuild = now; this.update({ ...this.state, pos: { ...(this.state.pos || {}), stairs: value } }); }
      return { x: +x.toFixed(2), z: +z.toFixed(2) };
    }
    if (id === 'spa' && this.spaMountOf(this.state) === 'inside') {
      const st = this.state, sides = poolSides(st.shape, st.length, st.width), k = this.spaInside(this.posOf('spa'));
      value = snapSide(sides, x, z, () => k.size);
      this.live = { ...(this.live || {}), spa: value };
      const made = this.buildItem('spa', value);
      this.buildItem('playa'); this.placeLamps(); this.markLive(); this.dirty();
      return made && made.value;
    }
    if (id === 'stairs' || id === 'playa') {
      const st = this.state, sides = poolSides(st.shape, st.length, st.width);
      const k = id === 'stairs' ? this.stairsLayout(this.posOf('stairs')) : this.playaLayout(this.posOf('playa'));
      if (!k) return null;
      value = snapSide(sides, x, z, (side) => Math.min(id === 'stairs' ? k.sw : k.len, side.hi - side.lo));
    }
    this.live = { ...(this.live || {}), [id]: value };
    const item = this.buildItem(id, value);
    if (id === 'stairs') this.buildItem('playa');
    if (id === 'playa' && !(this.state.pos || {}).stairs) this.buildItem('stairs');
    if (id === 'stairs' || id === 'playa') this.placeLamps();
    if (id === 'spa' && item && this.spaMountOf(this.state) === 'builtin') {
      item.group.position.y = 0.9;
      this.buildDeck(null);
    }
    if (id === 'spa' && item) this.env.placeSet(this.loungerSpot((this.state.pos || {}).loungers));
    this.markLive(); this.dirty();
    return item && item.value;
  }
  redraw() { this.changed = true; }
  // el muro exterior lleva el mismo enchape que las paredes de la piscina (sin los efectos de estar bajo el agua)
  claddingMaterial(state) {
    const { type, color } = findFinish(state, 'walls');
    const key = `om:${type.id}:${color.id}`;
    if (!this.cache.has(key)) {
      const t = this.tex(`f:${type.id}:${color.id}`, () => finishTexture(type.id, color, this.aniso));
      this.cache.set(key, this.matFrom(t, { envMapIntensity: 0.55 }));
    }
    return this.cache.get(key);
  }
  // borde Sin Fin: filo, muro enchapado, canal de recolección y agua cayendo
  buildInfinity(edges, wt, deckMat, tile, withGrate) {
    const g = this.poolGroup, over = edges.over;
    const last = over[over.length - 1], ext = withGrate ? BAND + 0.14 : 0;
    const channelLine = withGrate ? [...over.slice(0, -1), [last[0], last[1] + ext]] : over;
    const concrete = new THREE.MeshStandardMaterial({ color: '#b6b2a8', roughness: 0.96, side: THREE.DoubleSide });
    const add = (geometry, material, shadow = true) => { const m = new THREE.Mesh(geometry, material); m.castShadow = shadow; m.receiveShadow = true; g.add(m); return m; };
    add(openRibbon(over, 0, 0.2, -0.034, -0.036), tile, false);
    add(openRibbon(over, 0.2, 0.2, -0.036, -1.24), tile);
    add(openRibbon(channelLine, 0.2, 0.84, -1.24, -1.24), tile, false);
    add(openRibbon(channelLine, 0.84, 0.84, -1.24, -0.93), tile);
    add(openRibbon(channelLine, 0.84, 0.99, -0.93, -0.93), tile);
    add(openRibbon(channelLine, 0.99, 0.99, -0.93, -1.8), concrete);
    // pared interior del tramo prolongado
    if (withGrate) {
      const piece = [last, [last[0], last[1] + ext]];
      add(openRibbon(piece, 0.2, 0.2, -1.24, -0.93), tile);
      add(openRibbon(piece, 0.06, 0.2, -0.93, -0.93), tile, false);
    }
    // borde de la terraza del lado seco
    add(openRibbon(edges.land, 0, 0, 0.0, -0.036), deckMat, false);
    // remates del canal en los dos extremos
    const [a, b] = over, c = over[over.length - 1];
    [[a, [a[0] - b[0], 0]], [c, [0, 1]]].forEach(([p], i) => {
      const w = new THREE.BoxGeometry(i ? 0.99 : 0.14, 0.9, i ? 0.14 : 0.99);
      const cap = add(w, tile);
      if (i) cap.position.set(p[0] + 0.5, -1.38, p[1] + ext + 0.07); else cap.position.set(p[0] - 0.07, -1.38, p[1] - 0.5);
      cap.updateMatrixWorld(); worldUV(w, cap.matrixWorld);
    });
    // pilastras que cierran las esquinas donde el muro desbordante se une con la terraza
    [[[c[0] + 0.11, c[1] + 0.07], [0.22, 0.14]], [[a[0] - 0.07, a[1] - 0.11], [0.14, 0.22]]].forEach(([[x, z], [w, d]]) => {
      const box = new THREE.BoxGeometry(w, 1.8, d), m = add(box, tile);
      m.position.set(x, -0.904, z); m.updateMatrixWorld(); worldUV(box, m.matrixWorld);
    });
    const flow = (kind) => flowMaterial(kind, this.uni, this.night, wt.shallow);
    [
      [openRibbon(channelLine, 0.2, 0.83, -1.13, -1.13), 'channel', 6],
      [sheetGeometry(over, 0.204, 0.29, -0.028, -1.13), 'fall', 7],
      [openRibbon(over, 0.21, 0.54, -1.118, -1.118), 'splash', 8],
      [sheetGeometry(over, 0.31, 0.35, -0.9, -1.125, 3), 'mist', 9]
    ].forEach(([geometry, kind, order]) => {
      const m = add(geometry, flow(kind), false);
      m.userData.noAO = true; m.renderOrder = order; this.flows.push(m);
    });
  }
  // quitar o poner el agua (para ver el fondo, los muros y la escalera)
  setWater(on) {
    this.waterOn = on;
    if (this.water) this.water.visible = on;
    if (this.spaWater) this.spaWater.visible = on;
    if (this.flows) this.flows.forEach((m) => { m.visible = on; });
    this.uni.uWY.value = on ? this.waterY : -100;
    this.dirty();
  }
  setLightColor(rgb) {
    const c = new THREE.Color(rgb[0], rgb[1], rgb[2]);
    this.lampU.uLampColor.value.copy(c); this.lampTint = c.clone().lerp(new THREE.Color(1, 1, 1), 0.5);
    if (this.spaLight) this.spaLight.color.copy(c);
    if (this.waterMat) this.waterMat.uniforms.uLight.value.copy(c);
    if (this.spaMat) this.spaMat.uniforms.uLight.value.copy(c);
    this.updateLightsAmount();
  }

  // ---------- cámara ----------
  setView(name, instant) {
    const f = this.fitInfo || { size: 9, L: 9, W: 4 }, s = f.size, L = f.L, W = f.W;
    let p, t;
    if (name === 'front') { p = [0, 2.3, W / 2 + s * 1.05 + 3]; t = [0, 0.3, 0]; }
    else if (name === 'top') { p = [0.01, s * 1.55 + 6, 0.01]; t = [0, 0, 0]; }
    else if (name === 'water') { p = [-L / 2 - 0.5, 0.85, W / 2 + 0.95]; t = [L * 0.15, -0.45, -W * 0.18]; }
    else if (name === 'house') { p = [L * 0.2, 2.0, this.deckBox ? this.deckBox.z1 + 4 + s * 0.25 : 14]; t = [L * 0.05, 1.5, this.deckBox ? this.deckBox.z0 : -6]; }
    else { const k = this.state && this.state.spa ? 1.3 : 0; p = [s * 0.58 + 3.1 + k, s * 0.27 + 2.7 + k * 0.4, s * 0.56 + W * 0.5 + 3.5 + k]; t = [-0.3 + k, -0.45, -0.7]; name = 'aerial'; }
    if (this.state && this.state.env === 'montana') {
      // cámaras más bajas para que se vea la cordillera detrás del borde
      if (name === 'aerial') { p = [s * 0.42 + 3.6, 2.5 + s * 0.12, W / 2 + s * 0.5 + 4.6]; t = [-1.1, 0.35, -1.0]; }
      else if (name === 'front') { p = [0.8, 2.1, W / 2 + s * 0.65 + 4.2]; t = [-0.3, 0.55, -1.2]; }
      else if (name === 'house') { p = [L / 2 + 5.2 + s * 0.28, 0.75, W / 2 + 2.6]; t = [-L / 2, 0.75, -0.9]; }
    }
    else if (this.state && isInfinity(this.state)) {
      // se mira desde afuera para ver el muro por donde cae el agua
      if (name === 'aerial') { p = [p[0] + 2.4, p[1] + 0.5, p[2] - 0.8]; t = [0.4, -0.8, -0.8]; }
      else if (name === 'house') { p = [L / 2 + 7.2, 2.1, W / 2 + 3.4]; t = [-L * 0.2, -0.45, -0.8]; }
    }
    this.currentView = name;
    this.controls.maxDistance = Math.max(30, s * 4);
    if (instant) { this.camera.position.set(...p); this.controls.target.set(...t); this.controls.update(); return; }
    this.userMoved = true;
    this.tween = { t0: performance.now(), dur: 1100, p0: this.camera.position.clone(), t0v: this.controls.target.clone(), p1: new THREE.Vector3(...p), t1: new THREE.Vector3(...t) };
  }

  // ---------- bucle ----------
  resize() {
    const w = this.host.clientWidth || 800, h = this.host.clientHeight || 500;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%';
    this.camera.aspect = w / h; this.camera.fov = w / h < 0.9 ? 56 : w / h < 1.25 ? 48 : 40; this.camera.updateProjectionMatrix();
    if (this.water) { const q = this.lite ? 0.4 : 0.85; this.water.getRenderTarget().setSize(Math.round(w * q), Math.round(h * q)); }
    this.dirty();
    if (this.composer) { this.composer.setPixelRatio(this.renderer.getPixelRatio()); this.composer.setSize(w, h); }
  }
  start() { if (this.running || this.disposed) return; this.running = true; this.last = performance.now(); requestAnimationFrame(this.loop); }
  stop() { this.running = false; }
  loop(now) {
    if (!this.running) return;
    // en modo liviano, con la vista quieta basta con 30 cuadros por segundo
    if (this.cached && !this.wasMoving && now - this.last < 30) { requestAnimationFrame(this.loop); return; }
    const raw = (now - this.last) / 1000, dt = Math.min(0.05, raw); this.last = now;
    // si el equipo va justo, se apaga la sombra de contacto y, si no basta, se pasa al modo liviano
    if (this.composer && this.assetsDone && raw < 1) {
      this.slow = (this.slow || 0) * 0.9 + raw * 0.1; this.frames = (this.frames || 0) + 1;
      if (this.frames > 40 && this.slow > 0.04) {
        this.frames = 0;
        if (this.ao.enabled) this.ao.enabled = false; else this.goLite();
      }
    }
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.time += dt * (reduce ? 0.3 : 1); this.uni.uTime.value = this.time;
    const step = (v, t) => v + Math.sign(t - v) * Math.min(Math.abs(t - v), Math.min(0.3, raw) / 1.3);
    if (Math.abs(this.night - this.nightTarget) > 0.001 || Math.abs(this.sunset - this.sunsetTarget) > 0.001) { this.night = step(this.night, this.nightTarget); this.sunset = step(this.sunset, this.sunsetTarget); this.applyTime(); }
    this.env.tick(this.time);
    if (this.shift && this.lightsOn) {
      const h = (this.time * 0.08) % 1; const c = new THREE.Color().setHSL(h, 0.9, 0.55); this.setLightColor([c.r, c.g, c.b]);
      if (this.cached && Math.max(this.night, this.sunset) > 0.01 && now - (this.lastShift || 0) > 700) { this.lastShift = now; this.changed = true; this.reflDirty = true; }
    }
    if (this.tween) { const k = Math.min(1, (now - this.tween.t0) / this.tween.dur), e = ease(k); this.camera.position.lerpVectors(this.tween.p0, this.tween.p1, e); this.controls.target.lerpVectors(this.tween.t0v, this.tween.t1, e); if (k >= 1) this.tween = null; }
    this.controls.update();
    // ¿la cámara se movió? mientras se mueve se dibuja con menos resolución para que responda
    const m = this.camera.matrixWorld.elements, prev = this.prevCam || (this.prevCam = new Float32Array(16));
    let diff = 0; for (let i = 0; i < 16; i++) { diff += Math.abs(m[i] - prev[i]); prev[i] = m[i]; }
    this.camera.updateMatrixWorld();
    if (diff > 0.0015) { this.movedAt = now; this.reflDirty = true; }
    const moving = now - (this.movedAt || 0) < 220;
    // al quedar quieta se dibuja una vez en alta calidad
    if (this.wasMoving && !moving) { this.changed = true; this.reflDirty = true; }
    this.wasMoving = moving;
    this.render(moving);
    if (!this.firstDone) { this.firstDone = true; if (this.onFirst) this.onFirst(); }
    requestAnimationFrame(this.loop);
  }
  snapshot() { this.dirty(); this.render(false); return this.renderer.domElement; }
  dispose() {
    this.disposed = true; this.running = false; this.ro.disconnect(); this.drag.dispose(); this.controls.dispose();
    clearTimeout(this.envTimer);
    this.disposeGroup(this.poolGroup); this.env.dispose(); if (this.composer) this.composer.dispose(); if (this.cached) this.cached.dispose();
    this.renderer.dispose(); if (this.renderer.domElement.parentNode) this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
  }
}
