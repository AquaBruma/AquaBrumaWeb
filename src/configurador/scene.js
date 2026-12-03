import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { outline, bounds, flatGeometry, flatXY, wallsGeometry, ribbonGeometry, worldUV, perimeterSamples } from './geometry.js';
import { finishTexture, surfaceTexture, imageTexture, textureEvents } from './textures.js';
import { findFinish, byId, isInfinity, hasStraightSides, COPINGS, DECKS, GRATE_COLORS, WATERS, LIGHTS } from './catalog.js';
import { openRibbon, sheetGeometry, infinityEdges, infinityDeck, splitOutline, offsetLine, flowMaterial, swanSpout, bladeCascade } from './features.js';
import { Environment } from './environment.js';
import { createSky } from './sky.js';
import { poolSides, sidePoint, alongCenter, snapSide, snapEdge, spaPlace, loungerPlace, lampSpots, clamp, SPA_R } from './movers.js';
import { DragControl } from './drag.js';
import { place, rectOf } from './layout.js';
import { band, grateTexture, stairNiche, unionRects, LIP, GRATE, BAND } from './overflow.js';
import { saunaModel } from '../sauna/scene.js';
import { CachedRenderer, LIVE } from './cached.js';

const lerp = (a, b, t) => a + (b - a) * t;
export const MAX_LAMPS = 8;
export const MAX_SHELVES = 4;
export const MAX_ANNEX = 3;
export const MAX_SPAS = 3;
export const MAX_SAUNAS = 2;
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
  g += vec2(cos((p.x+p.y)*1.15 + t*1.9), cos((p.x-p.y)*1.35 - t*1.6))*0.015;
  g += vec2(cos(p.x*1.7+t*1.5), sin(p.y*1.9+t*1.35))*0.016;
  g += vec2(cos(p.x*3.9-t*2.3+p.y*1.1), sin(p.y*4.3+t*2.0-p.x*0.7))*0.011;
  g += vec2(cos(p.x*9.0+t*3.4+p.y*2.0), sin(p.y*8.0-t*3.1))*0.0045;
  g += (vec2(wn(f*2.6 + t*0.8), wn(f*2.6 + 19.0 - t*0.72)) - 0.5) * 0.026;
  g += (vec2(wn(f*7.0 - t*1.5), wn(f*7.0 + 7.0 + t*1.3)) - 0.5) * 0.011;
  g += ripple(p, uHitA, t) + ripple(p, uHitB, t);
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vW);
  float ndv = max(dot(n, V), 0.0);
  float fres = clamp(uReflect + pow(1.0 - ndv, 4.0) * (1.0 - uReflect), 0.0, 1.0);
  vec4 uv = vUv; uv.xy += g * uv.w * 1.1;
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
  c += shine * glint * (0.09*day + uLightAmt*0.3) * (1.0 - fres);
  // chispas del sol en las crestas
  c += uSunCol * smoothstep(0.91, 0.99, wn(f*17.0 + g*30.0 + t*2.2)) * pow(max(dot(R, normalize(uSunDir)), 0.0), 18.0) * 1.6 * day;
  // agua cristalina: de frente se ve el fondo con claridad; la superficie solo se vuelve espejo al mirarla de lado
  float a = clamp(mix(uOpacity*0.36, 0.94, fres) + uLightAmt*0.04 + glint*0.05, 0.0, 0.97);
  // de noche el agua se deja atravesar para que se vean las lámparas y el piso iluminado
  a *= 1.0 - uNight * 0.42 * (1.0 - fres);
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
// Agua simple (spa): reflejo del cielo calculado, sin espejo
const WATER_SIMPLE_FRAG = `
varying vec3 vW; varying vec4 vUv;
uniform float uTime, uNight, uLightAmt, uOpacity, uGlow;
uniform vec3 uTint, uDeep, uSkyTop, uSkyHor, uSunDir, uSunCol, uLight;
vec3 skyCol(vec3 d){ float t = clamp(d.y*1.6+0.05, 0.0, 1.0); return mix(uSkyHor, uSkyTop, pow(t, 0.7)); }
void main(){
  vec2 p = vW.xz; float t = uTime;
  vec2 g = vec2(cos(p.x*3.9-t*1.3+p.y*1.1), sin(p.y*4.3+t*1.1-p.x*0.7))*0.013 + vec2(cos(p.x*9.0+t*2.0), sin(p.y*8.0-t*1.8))*0.004;
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(1.0 - max(dot(n, V), 0.0), 3.0) * 0.7 + 0.03;
  vec3 R = reflect(-V, n);
  vec3 body = mix(uTint, uDeep, 0.55) + uLight * uLightAmt; body *= mix(1.0, 0.5, uNight*(1.0-uLightAmt));
  body = mix(body, uLight * 0.95, uGlow);
  vec3 c = mix(body, skyCol(R), fres) + uSunCol * pow(max(dot(R, normalize(uSunDir)), 0.0), 260.0) * 2.0 * (1.0 - uNight*0.75);
  gl_FragColor = vec4(c, clamp(mix(uOpacity*0.36, 0.94, fres), 0.0, 0.97));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const SIMPLE_VERT = 'varying vec3 vW; varying vec4 vUv; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vUv = vec4(0.0); gl_Position = projectionMatrix * viewMatrix * w; }';

export class PoolScene {
  constructor(host) {
    this.host = host;
    this.time = 0; this.night = 0; this.nightTarget = 0; this.sunset = 0; this.sunsetTarget = 0; this.running = false; this.disposed = false;
    this.cache = new Map(); this.waterOn = true; this.lightsOn = false; this.shift = false; this.waterY = -0.12;
    this.uni = { uTime: { value: 0 }, uCaus: { value: 0.9 }, uWY: { value: -0.12 } };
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
    [this.water, ...(this.flows || []), ...this.env.flames].forEach((o) => { if (o) o.traverse((m) => m.layers.set(LIVE)); });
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
    if (this.flows) this.flows.forEach((m) => { m.material.uniforms.uNight.value = Math.max(n, s * 0.25) * (m.userData.nightScale ?? 1); });
    this.updateLightsAmount();
    this.dirty();
  }
  updateLightsAmount() {
    // de día no se notan; se encienden al atardecer y plenas de noche
    const amt = this.lightsOn ? Math.max(this.night, this.sunset * 0.5) : 0;
    this.lightAmt = amt;
    if (this.waterMat) this.waterMat.uniforms.uLightAmt.value = amt * 0.2;
    (this.spaMats || []).forEach((m) => { const k = m.userData.light || 'pool'; m.uniforms.uLightAmt.value = this.spaLightAmt(k, amt); m.uniforms.uGlow.value = this.spaGlow(k); });
    this.paintLamps();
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
diffuseColor.rgb *= mix(vec3(1.0), vec3(0.68, 0.88, 0.97), deepK);`)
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
    this.state = state; this.hotDirty = true;
    const { shape, length: L, width: W, depth: D } = state;
    this.disposeGroup(this.poolGroup);
    let pts = outline(shape, L, W);
    this.basePts = pts; this.niche = null;
    pts = this.addAnnexes(pts, state);
    // en piscinas curvas las escaleras van en un saliente que se agrega al contorno
    if (state.stairs && (shape === 'rounded' || shape === 'organic')) {
      const nSteps = Math.max(1, state.stairsSteps || 3), want = (state.pos || {}).stairs;
      const left = this.basePts.reduce((a, b) => (b[0] < a[0] ? b : a));
      const at = want && want.x !== undefined ? want : { x: left[0], z: 0 };
      // con un spa dentro de la piscina, la escalera se mide contra el spa: el primer peldaño a su altura y el recorrido sin pasar de su ancho
      const inner = this.spaList().find((p) => this.mountOf(p) === 'inside');
      this.nicheSpa = !!inner;
      this.nicheTread = inner ? Math.max(0.2, Math.min(0.34, Math.min(2 * this.spaHalf(inner).a, 2 * this.spaHalf(inner).b) / nSteps)) : 0.34;
      const made = stairNiche(pts, at, Math.max(0.9, state.stairsWidth || 1.6), nSteps * this.nicheTread);
      pts = made.pts; this.niche = made.frame;
    }
    this.pts = pts;
    const bb = this.bb = bounds(pts);
    const floorM = this.partMaterial(state, 'floor'), wallM = this.partMaterial(state, 'walls'), stairM = this.partMaterial(state, 'stairs'), spaM = this.partMaterial(state, 'spa');
    const g = this.poolGroup;
    const infinity = isInfinity(state);
    const grate = !!state.grate;
    const wy = this.waterY = grate ? 0.008 : infinity ? -0.03 : -0.12; this.uni.uWY.value = wy;
    const edges = infinity ? splitOutline(pts, shape, L, W) : null;
    // con rejilla, el muro que se desborda se alarga en las dos puntas: la rejilla vierte sobre él
    const wrap = this.wrap = infinity && state.grate ? BAND : 0;
    const lip = infinity ? edges.over : null; // contorno que se desborda, sin alargar
    if (wrap) { const a = edges.over[0], c = edges.over[edges.over.length - 1]; edges.over = [[a[0] - wrap, a[1]], ...edges.over.slice(1, -1), [c[0], c[1] + wrap]]; }
    this.flows = [];

    [new THREE.Mesh(flatGeometry(pts, null, -D), floorM), new THREE.Mesh(wallsGeometry(pts, infinity && !grate ? -0.034 : 0.0, -D), wallM)]
      .forEach((m) => { m.userData.lampSurface = true; g.add(m); });

    this.items = {}; this.stairsInfo = null;
    if (!this.dragging) this.live = null;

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
    // el agua cubre el filo de los lados que se desbordan
    if (infinity) surface = [...offsetLine(lip, 0.2), ...edges.land.slice(1, -1)];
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
    const outer = this.externals();
    const dk = byId(DECKS, state.deck);
    const dm = this.env.deckMaterial(dk) || this.matFrom(this.tex(`d:${dk.id}`, () => surfaceTexture(dk, this.aniso)), { envMapIntensity: 0.6 });
    let dx0 = bb.minX - m, dx1 = bb.maxX + m, dz0 = bb.minZ - m, dz1 = bb.maxZ + m;
    outer.forEach((o) => {
      const reach = Math.max(o.a, o.b) + 1.6;
      dx0 = Math.min(dx0, o.x - reach); dx1 = Math.max(dx1, o.x + reach); dz0 = Math.min(dz0, o.z - reach); dz1 = Math.max(dz1, o.z + reach);
    });
    this.deckBox = { x0: dx0, x1: dx1, z0: dz0, z1: dz1 };
    const envName = state.env || 'casa';
    const o = this.env.deckRect(envName, this.deckBox, infinity);
    this.deckArgs = { o, dm, pts, shape, L, W, infinity, land: infinity ? edges.land : null };
    this.deckMesh = null;
    this.buildDeck(outer.filter((o) => o.kind === 'spa' && o.builtin));
    if (infinity) this.buildInfinity(edges, wt, dm, this.claddingMaterial(state));

    if (grate) {
      let line = pts;
      if (infinity) {
        // la rejilla se alarga hasta la cara del muro por donde cae el agua
        line = edges.land.map((q) => [...q]);
        line[0][0] += 0.2; line[line.length - 1][1] -= 0.2;
      }
      this.buildGrate(wt, line, !infinity);
      if (infinity) this.capGrate(line);
    }

    // elementos que se pueden arrastrar
    this.spaMats = [];
    this.parts = { floorM, wallM, stairM, spaM, wt, cp, wy, infinity };
    this.buildAnnexes(floorM, wallM, wy);
    this.buildWallItems();
    ['cisne', 'cascada'].forEach((id) => this.buildItem(id));
    for (let i = 0; i < MAX_SAUNAS; i++) this.buildItem(`sauna:${i}`);

    // luces subacuáticas
    this.poolLights = [];
    this.placeLamps();
    const lt = LIGHTS.find((x) => x.id === state.lights) || LIGHTS[0];
    this.lightsOn = lt.id !== 'off'; this.shift = lt.id === 'color';
    this.setLightColor(lt.rgb || [1, 0.4, 0.4]);
    const build = () => {
      const pits = outer.filter((o) => o.kind === 'spa' && o.builtin).map((o) => ({ x0: o.x - o.a + 0.07, x1: o.x + o.a - 0.07, z0: o.z - o.b + 0.07, z1: o.z + o.b - 0.07 }));
      let envPool = bb, reach = null;
      if (infinity && this.annexes.length) {
        envPool = bounds(outline(shape, L, W)); reach = bb;
        this.annexes.filter((a) => a.side && (a.side.id === 'near' || a.side.id === 'left')).forEach((a) => {
          const [ax, az] = sidePoint(a.side, a.along - a.width / 2), [cx, cz] = sidePoint(a.side, a.along + a.width / 2, -a.run);
          pits.push({ x0: Math.min(ax, cx) - 0.04, x1: Math.max(ax, cx) + 0.04, z0: Math.min(az, cz) - 0.04, z1: Math.max(az, cz) + 0.04 });
        });
      }
      const pit = pits.length ? pits : null;
      this.env.build({ env: envName, deck: this.deckBox, pool: envPool, loungers: !!state.loungers, infinity, depth: D, shape, pit, wrap, reach });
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
  // piedra del borde y de la rejilla: uno de los acabados disponibles para el sistema desbordante
  grateStone() {
    const item = byId(GRATE_COLORS, this.state.grateColor || 'petra-beige'), key = `grate:${item.id}`;
    if (!this.cache.has(key)) {
      // la muestra cubre 45 cm; en la franja del borde "v" va de 0 a 1 a lo ancho
      const t = imageTexture(item.img, item.c, this.aniso, true);
      t.map.repeat.set(1 / 0.45, LIP / 0.45);
      this.cache.set(key, new THREE.MeshStandardMaterial({ map: t.map, roughness: 0.55, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.6 }));
      this.cache.set(`${key}:bars`, new THREE.MeshStandardMaterial({ map: grateTexture(item.c, this.aniso, item.img, () => { if (!this.disposed) this.dirty(); }), roughness: 0.6, side: THREE.DoubleSide }));
    }
    return { stone: this.cache.get(key), bars: this.cache.get(`${key}:bars`) };
  }
  buildGrate(wt, line, closed) {
    const g = this.poolGroup, mats = this.grateStone();
    const add = (geometry, material) => { const m = new THREE.Mesh(geometry, material); m.receiveShadow = true; g.add(m); return m; };
    add(band(line, closed, -0.004, LIP, 0.004), mats.stone);
    add(band(line, closed, LIP, LIP + GRATE, 0.006), mats.bars);
    // lámina de agua que sobresale del borde y termina en una sola línea antes de la rejilla
    const film = add(band(line, closed, -0.01, LIP - 0.012, 0.01), flowMaterial('film', this.uni, this.night, wt.shallow));
    film.userData.noAO = true; film.renderOrder = 7; film.visible = this.waterOn; this.flows.push(film);
  }

  // cierre del canto de la rejilla donde sobresale hasta el muro de caída
  capGrate(line) {
    const { stone } = this.grateStone(), a = line[0], b = line[line.length - 1];
    const quad = (p, q) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([p[0], 0.006, p[1], q[0], 0.006, q[1], p[0], -0.04, p[1], q[0], -0.04, q[1]], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, BAND, 0, 0, 0.05, BAND, 0.05], 2));
      g.setIndex([0, 2, 1, 1, 2, 3]); g.computeVertexNormals();
      this.poolGroup.add(new THREE.Mesh(g, stone));
    };
    quad(a, [a[0], a[1] + BAND]);
    quad(b, [b[0] - BAND, b[1]]);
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
    const lay = this.layouts(), blocks = [...lay.mouths];
    if (lay.stairs && !lay.stairs.side.pool) blocks.push({ side: lay.stairs.side, along: [lay.stairs.center - lay.stairs.sw / 2, lay.stairs.center + lay.stairs.sw / 2], depth: lay.stairs.tread * lay.stairs.n });
    lay.spas.filter((q) => !q.side.pool).forEach((q) => blocks.push({ side: q.side, along: [q.center - q.size / 2, q.center + q.size / 2], depth: q.depth }));
    return blocks;
  }
  surfaces() {
    const list = [];
    this.poolGroup.traverse((o) => { if (o.isMesh && o.userData.lampSurface) list.push(o); });
    return list;
  }
  onSurface(l) {
    const n = new THREE.Vector3(l.nx, l.ny || 0, l.nz).normalize();
    const from = new THREE.Vector3(l.x, -l.d, l.z).addScaledVector(n, 0.06);
    this.poolGroup.updateMatrixWorld(true);
    const ray = new THREE.Raycaster(from, n.clone().negate(), 0, 0.12);
    return ray.intersectObjects(this.surfaces(), false).length > 0;
  }
  // lo que hay bajo el puntero dentro de la piscina: cualquier pared, escalón o el fondo
  surfaceAt(ray) {
    this.poolGroup.updateMatrixWorld(true);
    const hits = ray.intersectObjects(this.surfaces(), false), bb = this.bb;
    for (const h of hits) {
      const p = h.point;
      if (p.y > -0.1 || p.x < bb.minX - 0.05 || p.x > bb.maxX + 0.05 || p.z < bb.minZ - 0.05 || p.z > bb.maxZ + 0.05) continue;
      const n = h.face.normal.clone().transformDirection(h.object.matrixWorld);
      if (n.dot(ray.ray.direction) > 0) n.negate();
      return { x: +p.x.toFixed(2), z: +p.z.toFixed(2), d: +(-p.y).toFixed(2), nx: +n.x.toFixed(2), ny: +n.y.toFixed(2), nz: +n.z.toFixed(2) };
    }
    return null;
  }
  // punto sobre el muro exterior de una playa (si está pegado a él)
  riserSpot(l, d) {
    for (const p of this.playaLayouts()) {
      const axisZ = p.side.axis === 'z', off = axisZ ? l.x : l.z, along = axisZ ? l.z : l.x;
      const wall = p.side.at + (axisZ ? p.side.n[0] : p.side.n[1]) * p.depth;
      if (Math.abs(off - wall) > 0.08 || along < p.center - p.len / 2 || along > p.center + p.len / 2) continue;
      const [x, z] = sidePoint(p.side, along, p.depth + 0.006);
      return { x, z, nx: p.side.n[0], nz: p.side.n[1], d: Math.max(d, 0.55) };
    }
    return null;
  }
  // si una playa tapa una lámpara, pasa al muro exterior de la playa
  overShelf(spot) {
    for (const p of this.playaLayouts()) {
      const axisZ = p.side.axis === 'z', off = axisZ ? spot.x : spot.z, along = axisZ ? spot.z : spot.x;
      if (Math.abs(off - p.side.at) > 0.06 || along < p.center - p.len / 2 - 0.1 || along > p.center + p.len / 2 + 0.1) continue;
      const [x, z] = sidePoint(p.side, clamp(along, p.center - p.len / 2 + 0.18, p.center + p.len / 2 - 0.18), p.depth + 0.006);
      const [, dMax] = this.lampDepthRange();
      return { ...spot, x, z, nx: p.side.n[0], nz: p.side.n[1], d: Math.min(dMax, Math.max(spot.d, 0.55)) };
    }
    return spot;
  }
  lampDepthRange() { return [0.15, Math.max(0.2, this.state.depth - 0.14)]; }
  // lista de lámparas: {x, z, d (profundidad bajo el borde), nx, nz}. Manual si el usuario las editó.
  lampList() {
    const st = this.state, [dMin, dMax] = this.lampDepthRange(), def = clamp(Math.min(0.75, st.depth * 0.52), dMin, dMax);
    const manual = (this.live && this.live.lamps) || st.lamps;
    if (manual && manual.length) {
      return manual.slice(0, MAX_LAMPS).map((l) => {
        // puesta a mano sobre una superficie (pared, escalón, fondo...): se respeta si sigue habiendo algo ahí
        if (l.nx !== undefined && this.onSurface(l)) return { x: l.x, z: l.z, d: l.d, nx: l.nx, ny: l.ny || 0, nz: l.nz };
        const onShelf = this.riserSpot(l, clamp(l.d ?? def, dMin, dMax));
        if (onShelf) return onShelf;
        const e = snapEdge(this.pts, l.x, l.z, {});
        return this.overShelf({ x: e.x, z: e.z, nx: e.n[0], nz: e.n[1], d: clamp(l.d ?? def, dMin, dMax) });
      });
    }
    const n = 3;
    // si la playa tapa la pared que se ve, las lámparas van en su muro exterior
    const shelf = this.playaLayouts().find((p) => p.len >= 1.6 && !p.side.pool && (p.side.id === 'far' || p.side.id === 'left'));
    if (shelf) {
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
      const n = new THREE.Vector3(s.nx, s.ny || 0, s.nz).normalize();
      l.group.position.set(s.x, -s.d, s.z);
      l.group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
      l.at = s;
      U.uLampPos.value[i].set(s.x, -s.d, s.z).addScaledVector(n, 0.12);
      U.uLampDir.value[i].set(n.x, n.y - (Math.abs(n.y) < 0.5 ? 0.22 : 0), n.z).normalize();
    });
    U.uLampN.value = list.length;
    this.paintLamps();
  }
  // dónde queda una lámpara arrastrada: sobre la pared más cercana y fuera de escalera y playa
  lampSpot(x, z, d) {
    for (const p of this.playaLayouts()) {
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

  // ---------- piscinas combinadas ----------
  addAnnexes(pts, state) {
    this.annexes = [];
    const list = (this.live && this.live.annex) || state.annex || [];
    if (!list.length) return pts;
    const { shape, length: L, width: W } = state;
    if (shape === 'rect' || shape === 'L') return this.joinStraight(state, list);
    let out = pts;
    list.slice(0, MAX_ANNEX).forEach((a, i) => {
      const width = a.w || 2.4, run = a.l || 2.2;
      if (this.annexes.some((o) => Math.hypot(o.mid[0] - a.x, o.mid[1] - a.z) < (o.width + width) / 2 + 0.3)) return;
      const made = stairNiche(out, { x: a.x, z: a.z }, width, run);
      out = made.pts;
      this.annexes.push({ ...made.frame, i, side: null, run, depth: a.depth || 0.6, divider: a.divider !== false });
    });
    return out;
  }
  // en piscinas rectas se calcula la unión exacta; cerca de una esquina o de otra piscina se empalma a ras
  joinStraight(state, list) {
    const { shape, length: L, width: W } = state, sides = poolSides(shape, L, W), hx = L / 2, hz = W / 2;
    const nz = W * 0.46, nx = Math.max(1.6, L * 0.3);
    const rects = shape === 'L'
      ? [{ x0: -hx, x1: hx, z0: -hz, z1: hz - nz }, { x0: -hx, x1: hx - nx, z0: hz - nz, z1: hz }]
      : [{ x0: -hx, x1: hx, z0: -hz, z1: hz }];
    const SNAP = 0.7, overflow = state.infinity && isInfinity(state);
    if (overflow) {
      sides.far.lo += 1.1; sides.left.lo += 1.1; sides.near.hi -= 1.1; sides.right.hi -= 1.1;
    }
    list.slice(0, MAX_ANNEX).forEach((a, i) => {
      let side = null;
      Object.values(sides).forEach((q) => {
        const t = q.axis === 'x' ? a.x : a.z, off = q.axis === 'x' ? a.z : a.x, d = Math.hypot(off - q.at, t - clamp(t, q.lo, q.hi));
        if (!side || d < side.d) side = { ...q, d };
      });
      const len = side.hi - side.lo;
      let run = a.l || 2.2;
      if (len < 1) return;
      let width = Math.min(a.w || 2.4, len);
      if (len - width < SNAP) width = len;
      // se trabaja con los dos extremos: se estiran hasta la esquina o la piscina vecina para no dejar dientes
      const center = clamp(side.axis === 'x' ? a.x : a.z, side.lo + width / 2, side.hi - width / 2);
      let from = center - width / 2, to = center + width / 2;
      for (const o of this.annexes) {
        if (o.side.id !== side.id) continue;
        const o0 = o.along - o.width / 2, o1 = o.along + o.width / 2, before = center < o.along;
        if (before && to > o0 - SNAP) to = o0;
        if (!before && from < o1 + SNAP) from = o1;
      }
      if (from - side.lo < SNAP) from = side.lo;
      if (side.hi - to < SNAP) to = side.hi;
      width = to - from;
      const along = (from + to) / 2;
      // pegadas a otra de largo parecido: se igualan para no dejar un escalón en el borde
      const twin = this.annexes.find((o) => o.side.id === side.id && Math.abs(Math.abs(o.along - along) - (o.width + width) / 2) < 0.02 && Math.abs(o.run - run) < 0.6);
      if (twin) run = twin.run;
      if (width < 1 || this.annexes.some((o) => o.side.id === side.id && Math.abs(o.along - along) < (o.width + width) / 2 - 0.02)) return;
      const [mx, mz] = sidePoint(side, along), [ax, az] = sidePoint(side, along - width / 2), [bx, bz] = sidePoint(side, along + width / 2, -run);
      const rect = { x0: Math.min(ax, bx), x1: Math.max(ax, bx), z0: Math.min(az, bz), z1: Math.max(az, bz) };
      rects.push({ ...rect, annex: true, side: side.id });
      this.annexes.push({ i, side, along, width, run, mid: [mx, mz], out: [-side.n[0], -side.n[1]], outer: run, anchor: { x: mx, z: mz }, depth: a.depth || 0.6, divider: a.divider !== false });
    });
    return unionRects(rects);
  }
  // fondo y muro divisorio de cada piscina combinada
  buildAnnexes(floorM, wallM, wy) {
    const D = this.state.depth;
    this.annexes.forEach((a) => {
      const group = new THREE.Group(), turn = Math.atan2(a.out[0], a.out[1]);
      const box = (w, h, d, material, away, y) => {
        const geom = new THREE.BoxGeometry(w, h, d), m = new THREE.Mesh(geom, material);
        m.position.set(a.mid[0] + a.out[0] * away, y, a.mid[1] + a.out[1] * away); m.rotation.y = turn;
        m.receiveShadow = true; m.userData.lampSurface = true; m.updateMatrixWorld(); worldUV(geom, m.matrixWorld); group.add(m);
        return m;
      };
      const depth = Math.min(a.depth, D), len = a.outer;
      if (depth < D - 0.03) box(a.width - 0.012, D - depth, len - 0.012, floorM, len / 2, -D + (D - depth) / 2);
      // muro entre las dos: 1 cm bajo el agua para que se vean como una sola
      if (a.divider) box(a.width - 0.012, wy - 0.01 + D, 0.15, wallM, 0.08, (wy - 0.01 - D) / 2);
      // volumen invisible para poder agarrarla y arrastrarla
      const grab = new THREE.Mesh(new THREE.BoxGeometry(a.width * 0.8, 0.1, len * 0.8), new THREE.MeshBasicMaterial());
      grab.position.set(a.mid[0] + a.out[0] * len / 2, -0.15, a.mid[1] + a.out[1] * len / 2); grab.rotation.y = turn; grab.visible = false; group.add(grab);
      this.poolGroup.add(group);
      this.items[`annex:${a.i}`] = { id: `annex:${a.i}`, group, flows: [], rank: 3, y: -0.15, anchor: [a.anchor.x, a.anchor.z] };
    });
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
    const [kind, index] = id.split(':');
    const value = override || this.posOf(id);
    const item = this['make_' + kind](value, +index || 0);
    if (!item) return null;
    item.id = id; item.flows = item.flows || [];
    this.poolGroup.add(item.group);
    this.flows.push(...item.flows);
    this.items[id] = item;
    return item;
  }
  // spa interior, escalera y playas se rearman juntos porque se acomodan entre sí
  buildWallItems() {
    for (let i = 0; i < MAX_SPAS; i++) this.buildItem(`spa:${i}`);
    this.buildItem('stairs');
    for (let i = 0; i < MAX_SHELVES; i++) this.buildItem(`playa:${i}`);
  }
  posOf(id) { return (this.live && this.live[id]) || (this.state.pos || {})[id]; }
  // nivel de la playa: lo elige el usuario como altura desde el fondo
  shelfTop(alto, D = this.state.depth) {
    const wy = this.waterY, max = D + wy - 0.03;
    return clamp(alto || D - 0.34, Math.min(0.2, D - 0.2), Math.max(0.25, max)) - D;
  }
  // playas pedidas (la primera hereda los datos antiguos de «una sola playa»)
  shelfList() {
    const st = this.state;
    if (!st.playa || !(st.shape === 'rect' || st.shape === 'L')) return [];
    const live = this.live && this.live.playas, old = (st.pos || {}).playa || {};
    const list = live || st.playas || [{ s: old.s || 'near', c: old.c || 0, len: st.playaLen >= 16 ? 0 : st.playaLen, alto: st.playaAlto }];
    return list.slice(0, MAX_SHELVES);
  }
  allSides() {
    const st = this.state, D = st.depth, out = {};
    Object.entries(poolSides(st.shape, st.length, st.width)).forEach(([k, side]) => { out[k] = { ...side, pool: 0, D }; });
    (this.annexes || []).forEach((a) => {
      if (!a.side) return; // en piscinas curvas la unión va inclinada
      const [ax, az] = sidePoint(a.side, a.along - a.width / 2), [bx, bz] = sidePoint(a.side, a.along + a.width / 2, -a.run);
      const x0 = Math.min(ax, bx), x1 = Math.max(ax, bx), z0 = Math.min(az, bz), z1 = Math.max(az, bz);
      // el costado de la unión queda abierto; con muro divisorio se deja libre su espesor
      const mouth = { far: 'near', near: 'far', left: 'right', right: 'left' }[a.side.id], gap = a.divider ? 0.17 : 0;
      const rect = {
        far: { axis: 'x', at: z0, lo: x0, hi: x1, n: [0, 1], cross: z1 - z0 },
        near: { axis: 'x', at: z1, lo: x0, hi: x1, n: [0, -1], cross: z1 - z0 },
        left: { axis: 'z', at: x0, lo: z0, hi: z1, n: [1, 0], cross: x1 - x0 },
        right: { axis: 'z', at: x1, lo: z0, hi: z1, n: [-1, 0], cross: x1 - x0 }
      };
      if (gap) {
        if (mouth === 'near') { rect.left.hi -= gap; rect.right.hi -= gap; }
        if (mouth === 'far') { rect.left.lo += gap; rect.right.lo += gap; }
        if (mouth === 'right') { rect.far.hi -= gap; rect.near.hi -= gap; }
        if (mouth === 'left') { rect.far.lo += gap; rect.near.lo += gap; }
      }
      Object.entries(rect).forEach(([k, side]) => {
        if (k === mouth) return;
        const key = `a${a.i}:${k}`;
        out[key] = { ...side, id: key, pool: a.i + 1, D: Math.min(a.depth, D) };
      });
    });
    return out;
  }
  // reparto de todo lo que va pegado a los lados, en este orden: bocas de otras piscinas, spa, escalera, playas
  layouts() {
    const st = this.state, out = { spas: [], stairs: null, playas: [], mouths: [] };
    if (st.shape === 'organic') return out;
    const sides = this.allSides(), straight = st.shape !== 'rounded', taken = [];
    (this.annexes || []).forEach((a) => {
      if (!a.side) return;
      const side = sides[a.side.id];
      if (!side) return;
      out.mouths.push({ side, along: [a.along - a.width / 2, a.along + a.width / 2], depth: 0.5 });
      taken.push(rectOf(side, a.along, a.width, 0.5));
    });
    // spas dentro de la piscina, uno tras otro sin montarse
    this.spaList().forEach((p, i) => {
      if (this.mountOf(p) !== 'inside') return;
      const v = p.s && sides[p.s] ? { s: p.s, c: p.c || 0 } : { s: ['far', 'left', 'right'][i] || 'far', c: i ? -1 : 1 }, half = this.spaHalf(p);
      const margin = st.shape === 'rounded' ? Math.min(0.9, st.width * 0.3) * 0.35 : 0;
      const spot = place(sides, v.s, v.c, (side) => {
        const x = side.axis === 'x';
        return { len: (x ? half.a : half.b) * 2, depth: Math.min((x ? half.b : half.a) * 2, side.cross - 0.5) };
      }, 1.2, taken, margin);
      if (spot) { out.spas.push({ i, p, side: spot.side, v, size: spot.len, depth: spot.depth, margin, center: spot.center, top: this.waterY - 0.01 }); taken.push(spot.rect); }
    });
    if (!straight) return out;
    const shelves = this.shelfList().map((p) => {
      const side = sides[p.s] || sides.near;
      return { ...p, s: side.id, pool: side.pool, depth: p.dep ? Math.max(0.4, Math.min(p.dep, side.cross - 0.4)) : Math.min(3, side.cross * 0.32), top: this.shelfTop(p.alto, side.D) };
    });
    // escalera: se mide contra la playa o el spa que tenga al lado (altura y ancho)
    if (st.stairs) {
      const spa = out.spas[0] || null, value = this.posOf('stairs');
      const def = shelves.length ? { s: shelves[0].s, c: st.stairsEnd === 'right' ? 1 : -1 }
        : spa ? { s: spa.side.id, c: st.stairsEnd === 'right' ? 1 : spa.v.c > 0 ? 1 : -1 }
          : { s: st.shape === 'L' ? 'left' : (st.stairsEnd || 'left'), c: st.stairsPos === 'center' ? 0 : st.stairsPos === 'end' ? 1 : -1 };
      // la escalera siempre se pega a uno de los extremos del lado (el más cercano a donde se soltó), nunca queda a medio camino
      const v0 = value && sides[value.s] ? value : def, v = { ...v0, c: v0.c > 0 ? 1 : -1 }, n = Math.max(1, st.stairsSteps || 3);
      const refFor = (side) => out.spas.find((q) => q.side.id === side.id) || shelves.find((p) => p.s === side.id)
        || shelves.find((p) => p.pool === side.pool) || out.spas.find((q) => q.side.pool === side.pool) || null;
      const spot = place(sides, v.s, v.c, (side) => {
        const ref = refFor(side), len = side.hi - side.lo;
        const max = shelves.some((p) => p.s === side.id) ? len - 1.1 : len;
        const tread = ref ? Math.min(0.5, ref.depth / n, (side.cross - 0.4) / n) : Math.min(0.34, (side.cross - 0.4) / n);
        return { len: Math.max(0.8, Math.min(st.stairsWidth || 1.6, max)), depth: tread * n, tread, ref, max };
      }, 0.8, taken);
      if (spot) {
        out.stairs = { side: spot.side, v, sw: spot.len, cap: Math.max(0.9, Math.min(spot.info.max, spot.free)), n, tread: spot.info.tread, shelf: spot.info.ref ? { top: spot.info.ref.top, depth: spot.info.ref.depth } : null, center: spot.center };
        taken.push(spot.rect);
      }
    }
    // playas: cada una evita a las anteriores
    shelves.forEach((p, i) => {
      const spot = place(sides, p.s, p.c || 0, (side) => ({ len: p.len || 99, depth: p.dep ? Math.max(0.4, Math.min(p.dep, side.cross - 0.4)) : Math.min(3, side.cross * 0.32) }), 0.6, taken);
      if (!spot) return;
      out.playas.push({ i, side: spot.side, v: p, depth: spot.depth, len: spot.len, center: spot.center, top: p.top });
      taken.push(spot.rect);
    });
    return out;
  }
  stairsLayout() { return this.layouts().stairs; }
  playaLayouts() { return this.layouts().playas; }
  spaInside(i = 0) { return this.layouts().spas.find((q) => q.i === i) || null; }
  // escaleras de piscinas curvas: dentro del saliente, bajando hacia el agua
  makeNicheStairs() {
    const f = this.niche, st = this.state, D = st.depth, { stairM } = this.parts;
    const n = Math.max(1, st.stairsSteps || 3), tread = this.nicheTread || 0.34, adapt = !!this.nicheSpa, top0 = this.waterY - 0.01;
    // con spa: baja desde la altura del spa; sin spa: peldaños normales
    const rise = adapt ? Math.max(0.05, (D + top0) / n) : Math.min(0.28, (D - 0.2) / n), first = adapt ? top0 : -rise;
    const group = new THREE.Group(), turn = Math.atan2(f.out[0], f.out[1]);
    for (let k = 1; k <= n; k++) {
      const top = first - rise * (k - 1), h = top + D, away = f.outer - tread * (k - 1) - tread / 2 - 0.004;
      const geom = new THREE.BoxGeometry(f.width - 0.012, h, tread);
      const mesh = new THREE.Mesh(geom, stairM);
      mesh.position.set(f.mid[0] + f.out[0] * away, -D + h / 2, f.mid[1] + f.out[1] * away); mesh.rotation.y = turn;
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.lampSurface = true;
      mesh.updateMatrixWorld(); worldUV(geom, mesh.matrixWorld); group.add(mesh);
    }
    this.stairsInfo = { width: f.width, steps: n, volume: 0 };
    return { group, rank: 1, y: -0.2, anchor: [f.anchor.x, f.anchor.z], value: { x: +f.anchor.x.toFixed(2), z: +f.anchor.z.toFixed(2) } };
  }
  make_stairs(value) {
    if (this.niche) return this.makeNicheStairs();
    const k0 = this.stairsLayout();
    if (!k0) { this.stairsInfo = null; return null; }
    const { side, v, sw, n, tread, center, shelf } = k0, D = side.D, { stairM } = this.parts;
    const group = new THREE.Group();
    // la contrahuella se ajusta para que siempre salgan los peldaños pedidos
    const rise = shelf ? Math.max(0.05, (D + shelf.top) / n) : Math.min(0.28, (D - 0.2) / n), acrossX = side.axis === 'z';
    const first = shelf ? shelf.top : -rise;
    for (let k = 1; k <= n; k++) {
      // el peldaño de arriba es el más corto: cada uno ocupa su propia franja
      const top = first - rise * (k - 1), h = top + D;
      // el peldaño se mete un poco dentro del muro cuando lo toca, para que dos enchapes nunca queden en el mismo plano
      const tLo = Math.abs(center - sw / 2 - side.lo) < 0.03 ? 0.03 : 0, tHi = Math.abs(center + sw / 2 - side.hi) < 0.03 ? 0.03 : 0;
      const bk = k === 1 ? 0.03 : 0, wAcross = sw - 0.008 + tLo + tHi, offA = (tHi - tLo) / 2;
      const [x, z] = sidePoint(side, center + offA, tread * (k - 1) + tread / 2 + 0.004 - bk / 2);
      const geom = new THREE.BoxGeometry(acrossX ? tread + bk : wAcross, h, acrossX ? wAcross : tread + bk);
      const mesh = new THREE.Mesh(geom, stairM);
      mesh.position.set(x, -D + h / 2, z);
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.lampSurface = true;
      mesh.updateMatrixWorld(); worldUV(geom, mesh.matrixWorld); group.add(mesh);
    }
    this.stairsInfo = { width: sw, steps: n, volume: sw * tread * (n * (D + first) - (rise * n * (n - 1)) / 2) };
    return { group, rank: 1, y: -0.2, anchor: sidePoint(side, center, (tread * n) / 2), value: v };
  }
  // playa húmeda: repisa poco profunda pegada a un lado
  make_playa(value, index) {
    const k = this.playaLayouts().find((p) => p.i === index);
    if (!k) return null;
    const { side, depth, len, center, top } = k, D = side.D, acrossX = side.axis === 'z', h = top + D;
    if (h <= 0.1) return null;
    const group = new THREE.Group();
    // se mete un poco dentro de los muros que toca (el del fondo y los de los extremos) para que los enchapes no se sobrepongan
    const tLo = Math.abs(center - len / 2 - side.lo) < 0.03 ? 0.03 : 0, tHi = Math.abs(center + len / 2 - side.hi) < 0.03 ? 0.03 : 0;
    const lenX = len - 0.006 + tLo + tHi, dep = depth - 0.006 + 0.03;
    const [x, z] = sidePoint(side, center + (tHi - tLo) / 2, (depth - 0.006 + 0.03) / 2 + 0.004 - 0.03);
    const geom = new THREE.BoxGeometry(acrossX ? dep : lenX, h, acrossX ? lenX : dep);
    const shelf = new THREE.Mesh(geom, this.parts.floorM);
    shelf.position.set(x, -D + h / 2, z); shelf.receiveShadow = true;
    shelf.updateMatrixWorld(); worldUV(geom, shelf.matrixWorld); shelf.userData.lampSurface = true; group.add(shelf);
    return { group, rank: 2, y: top, anchor: [x, z], value: k.v };
  }
  // spas pedidos (el primero hereda los datos antiguos de «un solo spa»)
  spaList() {
    const st = this.state;
    if (!st.spa) return [];
    const live = this.live && this.live.spas, old = (st.pos || {}).spa || {};
    return (live || st.spas || [{ shape: st.spaShape, mount: st.spaMount, l: st.spaL, w: st.spaW, ...old }]).slice(0, MAX_SPAS);
  }
  mountOf(p) { return p.mount === 'inside' && this.state.shape === 'organic' ? 'builtin' : p.mount || 'raised'; }
  // mitades del spa en x y en z (el redondo usa solo el diámetro)
  spaHalf(p) {
    const a = clamp(p.l || 2.3, 1.2, 6) / 2;
    return { a, b: p.shape === 'square' ? clamp(p.w || 2.3, 1.2, 6) / 2 : a };
  }
  // saunas traídas del diseñador
  saunaList() { return ((this.live && this.live.saunas) || this.state.saunas || []).slice(0, MAX_SAUNAS); }
  // lo que va sobre la terraza (spas por fuera y saunas), ubicado sin montarse
  externals() {
    const st = this.state, bb = this.bb, cp = byId(COPINGS, st.coping), placed = [];
    const gap = st.grate ? BAND + 0.04 : cp.c ? 0.3 : 0.06;
    const put = (kind, i, half, value, builtin, extra) => {
      let at = spaPlace(bb, value, { builtin, gap, a: half.a, b: half.b });
      for (let k = 0; k < 8; k++) {
        const hit = placed.find((o) => Math.abs(at.x - o.x) < o.a + half.a + 0.1 && Math.abs(at.z - o.z) < o.b + half.b + 0.1);
        if (!hit) break;
        const px = hit.a + half.a + 0.15 - Math.abs(at.x - hit.x), pz = hit.b + half.b + 0.15 - Math.abs(at.z - hit.z);
        const next = px < pz ? { x: at.x + (at.x >= hit.x ? px : -px), z: at.z } : { x: at.x, z: at.z + (at.z >= hit.z ? pz : -pz) };
        at = spaPlace(bb, next, { builtin: false, gap, a: half.a, b: half.b });
        if (Math.abs(at.x - hit.x) < hit.a + half.a + 0.1 && Math.abs(at.z - hit.z) < hit.b + half.b + 0.1) at = { x: at.x, z: hit.z + hit.b + half.b + 0.2 };
      }
      placed.push({ kind, i, a: half.a, b: half.b, x: at.x, z: at.z, builtin, ...extra });
    };
    this.spaList().forEach((p, i) => {
      const mount = this.mountOf(p);
      if (mount === 'inside') return;
      const def = i === 0 ? undefined : { x: i === 1 ? bb.minX - 2.6 : (bb.minX + bb.maxX) / 2, z: i === 1 ? 0 : bb.minZ - 2.6 };
      put('spa', i, this.spaHalf(p), p.x !== undefined ? { x: p.x, z: p.z } : def, mount === 'builtin', { shape: p.shape });
    });
    this.saunaList().forEach((q, i) => {
      const d = q.design || {}, w = d.width || 2.3, dp = d.depth || 2;
      const x = q.x !== undefined ? q.x : bb.minX - w / 2 - 1.4 - i * 0.4, z = q.z !== undefined ? q.z : bb.minZ - dp / 2 + i * (dp + 0.6);
      // gira para mirar la piscina con la puerta
      const dx = clamp(x, bb.minX, bb.maxX) - x, dz = clamp(z, bb.minZ, bb.maxZ) - z;
      const sideways0 = Math.abs(dx) > Math.abs(dz), ry = (sideways0 ? (dx >= 0 ? Math.PI / 2 : -Math.PI / 2) : (dz >= 0 ? 0 : Math.PI)) + (q.r || 0);
      const sideways = Math.abs(Math.round(ry / (Math.PI / 2))) % 2 === 1;
      put('sauna', i, { a: (sideways ? dp : w) / 2, b: (sideways ? w : dp) / 2 }, { x, z }, false, { ry, design: d });
    });
    return placed;
  }
  make_sauna(value, index) {
    const at = this.externals().find((o) => o.kind === 'sauna' && o.i === index);
    if (!at) return null;
    const made = saunaModel(at.design, this.aniso);
    const group = new THREE.Group(); group.position.set(at.x, 0, at.z); group.rotation.y = at.ry;
    group.add(made.group);
    return { group, rank: 0, y: 0, anchor: [at.x, at.z], value: { x: +at.x.toFixed(2), z: +at.z.toFixed(2) } };
  }
  // enchape del cuerpo y del borde del spa: igual que la terraza (por defecto), igual que el borde de la piscina, o uno a elección
  spaStone(p) {
    const st = this.state, { cp } = this.parts, deck = byId(DECKS, st.deck);
    const mount = p && this.mountOf(p);
    const id = (p && p.skin) || (mount === 'inside' ? 'borde' : mount === 'builtin' ? 'terraza' : 'interior');
    if (id === 'interior') return this.parts.spaM;   // el spa sobre la terraza se viste como el interior (no con el piso de la terraza)
    const stone = id === 'terraza' ? deck : id === 'borde' ? (cp.c ? cp : deck) : [...COPINGS, ...DECKS].find((x) => x.id === id && x.c) || deck;
    const key = `spa:${stone.id}`;
    if (!this.cache.has(key)) this.cache.set(key, this.matFrom(this.tex(`c:${stone.id}`, () => surfaceTexture({ ...stone, pattern: stone.pattern || 'plain' }, this.aniso))));
    return this.cache.get(key);
  }
  // piso de la terraza; con spa empotrado lleva su hueco
  buildDeck(spaHoles) {
    const { o, dm, pts, infinity, land } = this.deckArgs;
    if (this.deckMesh) { this.poolGroup.remove(this.deckMesh); this.deckMesh.geometry.dispose(); }
    let geometry;
    if (infinity) geometry = flatGeometry(infinityDeck(land, o, this.wrap), null, 0.0);
    else {
      const holes = [pts];
      (spaHoles || []).forEach((q) => {
        const ia = q.a - 0.18, ib = q.b - 0.18;
        holes.push(q.shape === 'square'
          ? [[q.x - ia, q.z - ib], [q.x + ia, q.z - ib], [q.x + ia, q.z + ib], [q.x - ia, q.z + ib]]
          : Array.from({ length: 56 }, (_, i) => { const t = (i / 56) * Math.PI * 2; return [q.x + Math.cos(t) * ia, q.z + Math.sin(t) * ia]; }));
      });
      geometry = flatGeometry([[o.x0, o.z0], [o.x1, o.z0], [o.x1, o.z1], [o.x0, o.z1]], holes, 0.0);
    }
    const deck = new THREE.Mesh(geometry, dm);
    deck.receiveShadow = true; this.poolGroup.add(deck); this.deckMesh = deck;
  }
  // piezas del vaso, redondo o rectangular, con medidas libres
  spaKit(group, square) {
    const add = (geometry, material, y = 0) => {
      const m = new THREE.Mesh(geometry, material); m.position.y = y; group.add(m);
      m.receiveShadow = true; return m;
    };
    const outline = (a, b) => (square
      ? [[-a, -b], [a, -b], [a, b], [-a, b]]
      : Array.from({ length: 64 }, (_, i) => { const t = (i / 64) * Math.PI * 2; return [Math.cos(t) * a, Math.sin(t) * a]; }));
    return {
      add,
      wall: (a, b, y0, y1, material) => {
        const g = wallsGeometry(outline(a, b), y1, y0), flat = g.toNonIndexed(); g.dispose();
        if (square) flat.computeVertexNormals();
        const m = add(flat, material);
        group.updateMatrixWorld(true);
        if (square) worldUV(flat, m.matrixWorld);
        else {
          // spa redondo: el enchape rodea el cilindro sin las rayas que dejaba la proyección por ejes
          const pos = flat.attributes.position, uv = flat.attributes.uv, circ = Math.PI * 2 * a;
          for (let t = 0; t < pos.count; t += 3) {
            const us = [0, 1, 2].map((k) => Math.atan2(pos.getZ(t + k), pos.getX(t + k)) * a);
            for (let k = 1; k < 3; k++) { while (us[k] - us[0] > circ / 2) us[k] -= circ; while (us[0] - us[k] > circ / 2) us[k] += circ; }
            for (let k = 0; k < 3; k++) uv.setXY(t + k, us[k], pos.getY(t + k));
          }
          uv.needsUpdate = true;
        }
        m.userData.lampSurface = true; return m;
      },
      rim: (a, b, ia, ib, y, material) => add(flatGeometry(outline(a, b), [outline(ia, ib)], y), material),
      base: (a, b, y, material) => { const m = add(flatGeometry(outline(a, b), null, y), material); m.userData.lampSurface = true; return m; }
    };
  }
  // luz del spa: como la piscina (por defecto), apagada, o un color propio
  spaLightAmt(mode, amt) {
    return mode === 'off' ? 0 : mode === 'pool' ? amt * 0.3 : Math.max(this.night, this.sunset * 0.5) * 0.3;
  }
  // con un color propio el agua toma ese color (no solo se aclara)
  spaGlow(mode) {
    return mode === 'off' || mode === 'pool' ? 0 : Math.max(this.night, this.sunset * 0.5) * 0.7;
  }
  spaWaterMaterial(opacity, p) {
    const { wt } = this.parts;
    const mode = (p && p.light) || 'pool', lt = LIGHTS.find((l) => l.id === mode);
    const light = mode === 'pool' ? this.lampU.uLampColor.value : new THREE.Color(...(lt && lt.rgb ? lt.rgb : [1, 0.4, 0.4]));
    const material = new THREE.ShaderMaterial({
      vertexShader: SIMPLE_VERT, fragmentShader: WATER_SIMPLE_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uTime: this.uni.uTime, uNight: { value: Math.max(this.night, this.sunset * 0.25) }, uLightAmt: { value: this.spaLightAmt(mode, this.lightAmt || 0) }, uGlow: { value: this.spaGlow(mode) }, uOpacity: { value: opacity }, uTint: { value: col(wt.shallow) }, uDeep: { value: col(wt.deep) }, uSkyTop: this.spaSky.top, uSkyHor: this.spaSky.hor, uSunDir: this.skyU.uSunDir, uSunCol: this.skyU.uSunCol, uLight: { value: light } }
    });
    material.userData.light = mode;
    this.spaMats.push(material);
    return material;
  }
  // agua cristalina: sin burbujas ni espuma
  spaBubbles() { return []; }
  makeInsideSpa(index) {
    const st = this.state, k = this.spaInside(index), D = k.side.D, { wallM, spaM, wy } = this.parts, square = k.p.shape === 'square';
    const along = k.size / 2, inward = k.depth / 2, alongX = k.side.axis === 'x';
    const a = alongX ? along : inward, b = alongX ? inward : along;
    const [x, z] = sidePoint(k.side, k.center, inward + k.margin);
    const group = new THREE.Group(); group.position.set(x, 0, z);
    const kit = this.spaKit(group, square);
    // el muro del spa queda 1 cm por debajo del agua: se ven como una sola lámina
    const top = wy - 0.01, floorY = Math.max(-D + 0.06, wy - 0.86), benchY = Math.min(top - 0.12, Math.max(floorY + 0.2, wy - 0.45));
    const ia = a - 0.16, ib = b - 0.16, ba = ia - 0.32, bb = ib - 0.32;
    kit.wall(a, b, -D, top, wallM);
    kit.rim(a, b, ia, ib, top, this.spaStone(k.p));
    kit.wall(ia, ib, floorY, top, spaM);
    kit.rim(ia, ib, ba, bb, benchY, spaM);
    kit.wall(ba, bb, floorY, benchY, spaM);
    kit.base(ba, bb, floorY, spaM);
    const bubbles = this.spaBubbles(group, ia, ib, wy + 0.012);
    return { group, flows: bubbles, rank: 0, y: top, anchor: [x, z], value: k.v };
  }
  make_spa(value, index) {
    const p = this.spaList()[index];
    if (!p) return null;
    if (this.mountOf(p) === 'inside') return this.spaInside(index) ? this.makeInsideSpa(index) : null;
    const at = this.externals().find((o) => o.kind === 'spa' && o.i === index);
    if (!at) return null;
    const { spaM } = this.parts, builtin = at.builtin, square = p.shape === 'square';
    const { a, b } = at;
    const group = new THREE.Group(); group.position.set(at.x, 0, at.z);
    const kit = this.spaKit(group, square), stone = this.spaStone(p);
    const ia = a - 0.2, ib = b - 0.2;
    let waterY;
    if (builtin) {
      // a ras de la terraza: borde, paredes, banca y fondo
      const ja = a - 0.18, jb = b - 0.18, ba = ja - 0.36, bb = jb - 0.36;
      kit.rim(a, b, ja, jb, 0.016, stone);
      kit.wall(a, b, 0, 0.016, stone);
      kit.wall(ja, jb, -0.86, 0, spaM);
      kit.rim(ja, jb, ba, bb, -0.46, spaM);
      kit.wall(ba, bb, -0.86, -0.46, spaM);
      kit.base(ba, bb, -0.86, spaM);
      waterY = -0.07;
    } else {
      const hgt = 0.5;
      kit.wall(a, b, 0, hgt, stone).castShadow = true;
      kit.rim(a + 0.02, b + 0.02, a - 0.22, b - 0.22, hgt + 0.001, stone);
      // el fondo queda por ENCIMA de la terraza (antes quedaba debajo y se veía el piso de la terraza a través del agua)
      kit.base(ia, ib, 0.03, spaM);
      kit.wall(ia, ib, 0.03, hgt, spaM);
      waterY = hgt - 0.1;
    }
    const water = kit.add(flatGeometry(square ? [[-ia, -ib], [ia, -ib], [ia, ib], [-ia, ib]] : Array.from({ length: 64 }, (_, i) => { const t = (i / 64) * Math.PI * 2; return [Math.cos(t) * ia, Math.sin(t) * ia]; }), null, waterY), this.spaWaterMaterial(0.9, p));
    water.renderOrder = 6; water.visible = this.waterOn;
    const bubbles = this.spaBubbles(group, ia, ib, waterY + 0.008);
    return { group, flows: [water, ...bubbles], rank: 0, y: builtin ? 0 : 0.5, anchor: [at.x, at.z], value: { x: at.x, z: at.z } };
  }
  // chorro y cascada: van sobre el borde y miran hacia el agua
  // pieza sobre el borde: punto de la orilla más cercano y distancia hacia atrás (b)
  edgeItem(id, value, fallback, home, max) {
    const st = this.state;
    if (!st[id] || !hasStraightSides(st)) return null;
    const want = value || fallback;
    const e = snapEdge(this.pts, want.x, want.z, { L: st.length, W: st.width, infinity: this.parts.infinity });
    // con rejilla quedan siempre detrás de ella
    const min = st.grate ? BAND + 0.14 : 0;
    const behind = value ? -((want.x - e.x) * e.n[0] + (want.z - e.z) * e.n[1]) : 0;
    const back = clamp(value && value.b !== undefined ? value.b : behind > 0.05 ? behind : home, Math.max(min, id === 'cisne' ? 0.2 : 0), max);
    return { ...e, back };
  }
  chrome() {
    if (!this.cache.has('chrome')) this.cache.set('chrome', new THREE.MeshStandardMaterial({ color: '#dfe3e6', roughness: 0.16, metalness: 1, side: THREE.DoubleSide, envMapIntensity: 1.4 }));
    return this.cache.get('chrome');
  }
  make_cisne(value) {
    const st = this.state, nearX = st.shape === 'L' ? st.length / 2 - Math.max(1.6, st.length * 0.3) : st.length / 2;
    const e = this.edgeItem('cisne', value, { x: nearX - 0.75, z: this.bb.maxZ }, st.grate ? BAND + 0.16 : 0.28, 1.8);
    if (this.waterMat) this.waterMat.uniforms.uHitA.value.set(0, 0, 0);
    if (!e) return null;
    const { wt, wy } = this.parts;
    // el chorro cae siempre un metro dentro del agua, esté donde esté la base
    const f = swanSpout({ x: 0, z: e.back, reach: e.back + 1.04, wy, chrome: this.chrome(), uni: this.uni, night: Math.max(this.night, this.sunset * 0.25), tint: wt.shallow });
    f.group.position.set(e.x, 0, e.z); f.group.rotation.y = Math.atan2(-e.n[0], -e.n[1]);
    f.flows.forEach((m) => { m.visible = this.waterOn; });
    this.waterMat.uniforms.uHitA.value.set(e.x + e.n[0] * 1.04, e.z + e.n[1] * 1.04, 1);
    return { group: f.group, flows: f.flows, rank: 0, y: 0, anchor: [e.x - e.n[0] * e.back, e.z - e.n[1] * e.back], value: { x: +e.x.toFixed(2), z: +e.z.toFixed(2), b: +e.back.toFixed(2) } };
  }
  make_cascada(value) {
    const st = this.state;
    const z = st.shape === 'organic' ? 0 : this.bb.minZ + Math.min(1.1, st.width * 0.28);
    // la pieza tiene el respaldo 30 cm detrás de su boca
    const e = this.edgeItem('cascada', value, { x: this.bb.minX, z }, st.grate ? BAND + 0.14 : 0, 1.4);
    if (this.waterMat) this.waterMat.uniforms.uHitB.value.set(0, 0, 0);
    if (!e) return null;
    const { wt, wy } = this.parts;
    const f = bladeCascade({ x: -e.back, z: 0, reach: e.back + 0.56, wy, chrome: this.chrome(), uni: this.uni, night: Math.max(this.night, this.sunset * 0.25), tint: wt.shallow });
    f.group.position.set(e.x, 0, e.z); f.group.rotation.y = Math.atan2(-e.n[1], e.n[0]);
    f.flows.forEach((m) => { m.visible = this.waterOn; });
    this.waterMat.uniforms.uHitB.value.set(e.x + e.n[0] * 0.58, e.z + e.n[1] * 0.58, 0.8);
    return { group: f.group, flows: f.flows, rank: 0, y: 0, anchor: [e.x - e.n[0] * e.back, e.z - e.n[1] * e.back], value: { x: +e.x.toFixed(2), z: +e.z.toFixed(2), b: +e.back.toFixed(2) } };
  }
  loungerSpot(value) {
    const st = this.state;
    const deck = this.env.deckRect(st.env || 'casa', this.deckBox, this.parts.infinity);
    const spot = loungerPlace(this.bb, deck, value, { infinity: this.parts.infinity, env: st.env || 'casa', blocks: this.externals() });
    spot.ry += (value && value.r) || 0;   // giro elegido por la persona
    return spot;
  }
  placeLoungers(value) {
    if (!this.deckBox || !this.parts) return;
    this.env.placeSet(this.loungerSpot(value || (this.state.pos || {}).loungers));
  }
  // lo que se puede agarrar ahora mismo
  // elemento elegido (para girarlo desde la vista principal)
  select(id) { if (this.selected === id) return; this.selected = id; if (this.onSelect) this.onSelect(id); }
  // posición en pantalla del elemento elegido (para colocar sus botones de giro)
  selectedScreen() {
    const id = this.selected; if (!id) return null;
    const it = this.draggables().find((q) => q.id === id); if (!it) return null;
    const el = this.renderer.domElement, v = new THREE.Vector3(it.anchor[0], (it.y || 0) + 1.25, it.anchor[1]).project(this.camera);
    return { id, x: (v.x * 0.5 + 0.5) * el.clientWidth, y: (-v.y * 0.5 + 0.5) * el.clientHeight, show: v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05 };
  }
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
      const i = +id.slice(5), list = this.lampList().map((l) => ({ x: +l.x.toFixed(2), z: +l.z.toFixed(2), d: +l.d.toFixed(2), nx: +l.nx.toFixed(2), ny: +(l.ny || 0).toFixed(2), nz: +l.nz.toFixed(2) }));
      const spot = this.surfaceAt(this.drag.ray);
      if (!list[i] || !spot) return null;
      list[i] = spot;
      this.live = { ...(this.live || {}), lamps: list };
      this.placeLamps(); this.markLive(); this.dirty();
      return list;
    }
    if (id === 'loungers') {
      const spot = this.loungerSpot({ x, z });
      this.env.placeSet(spot); this.dirty();
      return { x: spot.x, z: spot.z, r: ((this.state.pos || {}).loungers || {}).r || 0 };
    }
    let value = { x, z };
    // cambian el contorno (escalera en curva o piscina combinada): se rearma todo, sin saturar
    const [kind, index] = id.split(':'), i = +index || 0;
    if (kind === 'annex' || (id === 'stairs' && this.niche)) {
      let patch, result;
      if (kind === 'annex') {
        const list = (this.state.annex || []).map((q) => ({ ...q }));
        if (!list[i]) return null;
        list[i].x = +x.toFixed(2); list[i].z = +z.toFixed(2);
        patch = { annex: list }; result = list;
      } else { result = { x: +x.toFixed(2), z: +z.toFixed(2) }; patch = { pos: { ...(this.state.pos || {}), stairs: result } }; }
      const now = performance.now();
      if (now - (this.lastRebuild || 0) > 110) { this.lastRebuild = now; this.update({ ...this.state, ...patch }); }
      return result;
    }
    const st = this.state;
    if (kind === 'spa' || kind === 'sauna') {
      const list = (kind === 'spa' ? this.spaList() : this.saunaList()).map((q) => ({ ...q }));
      if (!list[i]) return null;
      const inside = kind === 'spa' && this.mountOf(list[i]) === 'inside';
      if (inside) {
        const sides = this.allSides(), k = this.spaInside(i);
        if (!k) return null;
        Object.assign(list[i], snapSide(sides, x, z, (side) => Math.min(k.size, side.hi - side.lo)));
      } else Object.assign(list[i], { x: +x.toFixed(2), z: +z.toFixed(2) });
      this.live = { ...(this.live || {}), [`${kind}s`]: list };
      if (inside) { this.buildWallItems(); this.placeLamps(); } else {
        const item = this.buildItem(id);
        if (item && kind === 'spa' && this.mountOf(list[i]) === 'builtin') { item.group.position.y = 0.9; this.buildDeck(null); }
        if (item) Object.assign(list[i], item.value);
        this.env.placeSet(this.loungerSpot((st.pos || {}).loungers));
      }
      this.markLive(); this.dirty();
      return list;
    }
    if (kind === 'playa' || id === 'stairs') {
      const sides = this.allSides(), lay = this.layouts();
      const cur = kind === 'playa' ? lay.playas.find((p) => p.i === i) : lay.stairs;
      if (!cur) return null;
      const len = kind === 'playa' ? cur.len : cur.sw;
      value = snapSide(sides, x, z, (side) => Math.min(len, side.hi - side.lo));
      if (id === 'stairs') value = { ...value, c: value.c > 0 ? 1 : -1 };   // se ajusta al extremo más cercano
      let result = value;
      if (kind === 'playa') {
        const list = this.shelfList().map((p) => ({ ...p }));
        list[i] = { ...list[i], ...value };
        this.live = { ...(this.live || {}), playas: list }; result = list;
      } else this.live = { ...(this.live || {}), [id]: value };
      this.buildWallItems(); this.placeLamps(); this.markLive(); this.dirty();
      return result;
    }
    this.live = { ...(this.live || {}), [id]: value };
    const item = this.buildItem(id, value);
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
  buildInfinity(edges, wt, deckMat, tile) {
    const g = this.poolGroup, over = edges.over;
    const concrete = new THREE.MeshStandardMaterial({ color: '#b6b2a8', roughness: 0.96, side: THREE.DoubleSide });
    const add = (geometry, material, shadow = true) => { const m = new THREE.Mesh(geometry, material); m.castShadow = shadow; m.receiveShadow = true; g.add(m); return m; };
    add(openRibbon(over, 0, 0.2, -0.034, -0.036), tile, false);
    add(openRibbon(over, 0.2, 0.2, -0.036, -1.24), tile);
    add(openRibbon(over, 0.2, 0.84, -1.24, -1.24), tile, false);
    add(openRibbon(over, 0.84, 0.84, -1.24, -0.93), tile);
    add(openRibbon(over, 0.84, 0.99, -0.93, -0.93), tile);
    add(openRibbon(over, 0.99, 0.99, -0.93, -1.8), concrete);
    // borde de la terraza del lado seco
    add(openRibbon(edges.land, 0, 0, 0.0, -0.036), deckMat, false);
    // remates del canal en los dos extremos
    const [a, b] = over, c = over[over.length - 1];
    [[a, [a[0] - b[0], 0]], [c, [0, 1]]].forEach(([p], i) => {
      // el remate empieza donde termina la pilastra de la esquina (0,22 m): así los dos enchapes no se sobreponen en el mismo plano
      const w = new THREE.BoxGeometry(i ? 0.77 : 0.14, 0.9, i ? 0.14 : 0.77);
      const cap = add(w, tile);
      if (i) cap.position.set(p[0] + 0.605, -1.38, p[1] + 0.07); else cap.position.set(p[0] - 0.07, -1.38, p[1] - 0.605);
      cap.updateMatrixWorld(); worldUV(w, cap.matrixWorld);
    });
    // pilastras que cierran las esquinas donde el muro desbordante se une con la terraza
    [[[c[0] + 0.11, c[1] + 0.07], [0.22, 0.14]], [[a[0] - 0.07, a[1] - 0.11], [0.14, 0.22]]].forEach(([[x, z], [w, d]]) => {
      const box = new THREE.BoxGeometry(w, 1.8, d), m = add(box, tile);
      m.position.set(x, -0.904, z); m.updateMatrixWorld(); worldUV(box, m.matrixWorld);
    });
    const flow = (kind) => flowMaterial(kind, this.uni, this.night, wt.shallow);
    [
      [openRibbon(over, 0.2, 0.83, -1.13, -1.13), 'channel', 6],
      [sheetGeometry(over, 0.204, 0.29, -0.028, -1.13), 'fall', 7]
    ].forEach(([geometry, kind, order]) => {
      const m = add(geometry, flow(kind), false);
      m.userData.noAO = true; m.renderOrder = order; this.flows.push(m);
    });
  }
  // quitar o poner el agua (para ver el fondo, los muros y la escalera)
  setWater(on) {
    this.waterOn = on;
    if (this.water) this.water.visible = on;
    if (this.flows) this.flows.forEach((m) => { m.visible = on; });
    this.uni.uWY.value = on ? this.waterY : -100;
    this.dirty();
  }
  setLightColor(rgb) {
    const c = new THREE.Color(rgb[0], rgb[1], rgb[2]);
    this.lampU.uLampColor.value.copy(c); this.lampTint = c.clone().lerp(new THREE.Color(1, 1, 1), 0.5);
    if (this.waterMat) this.waterMat.uniforms.uLight.value.copy(c);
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
    // spas con luz de color cambiante
    const shifting = (this.spaMats || []).filter((m) => m.userData.light === 'color');
    if (shifting.length && Math.max(this.night, this.sunset) > 0.01) {
      shifting.forEach((m, k) => m.uniforms.uLight.value.setHSL(((this.time * 0.08) + k * 0.33) % 1, 0.9, 0.55));
      if (now - (this.lastSpaShift || 0) > 700) { this.lastSpaShift = now; this.changed = true; this.reflDirty = true; }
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
    if (this.onFrame) this.onFrame();
    requestAnimationFrame(this.loop);
  }
  // ---------- puntos de acceso rápido sobre la vista 3D (terraza, paredes de la piscina y de cada spa) ----------
  hotAnchors() {
    const bb = this.bb; if (!bb) return [];
    const st = this.state, out = [], cx = (bb.minX + bb.maxX) / 2, D = st.depth;
    out.push({ id: 'deck', p: [cx, 0.05, bb.maxZ + 1.3] });
    out.push({ id: 'walls', p: [cx, -Math.min(0.55, D * 0.4), bb.minZ + 0.12] });
    try {
      const lay = this.layouts();
      this.spaList().forEach((p, i) => {
        if (this.mountOf(p) === 'inside') {
          const q = lay.spas.find((o) => o.i === i); if (!q) return;
          const [x, z] = sidePoint(q.side, q.center, q.depth / 2);
          out.push({ id: 'spa', i, p: [x, this.waterY - 0.28, z] });
        } else {
          const at = this.externals().find((o) => o.kind === 'spa' && o.i === i); if (!at) return;
          out.push({ id: 'spa', i, p: [at.x, at.builtin ? 0.04 : 0.62, at.z] });
        }
      });
    } catch (e) { /* sin spas */ }
    return out;
  }
  hotScreen() {
    if (this.hotDirty || !this.hotList) { this.hotList = this.hotAnchors(); this.hotDirty = false; }
    const el = this.renderer.domElement, w = el.clientWidth, h = el.clientHeight, v = new THREE.Vector3();
    return this.hotList.map((a) => {
      v.set(...a.p).project(this.camera);
      return { id: a.id, i: a.i, x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, show: v.z < 1 && Math.abs(v.x) < 1.02 && Math.abs(v.y) < 1.02 };
    });
  }
  snapshot() { this.dirty(); this.render(false); return this.renderer.domElement; }
  dispose() {
    this.disposed = true; this.running = false; this.ro.disconnect(); this.drag.dispose(); this.controls.dispose();
    clearTimeout(this.envTimer);
    this.disposeGroup(this.poolGroup); this.env.dispose(); if (this.composer) this.composer.dispose(); if (this.cached) this.cached.dispose();
    this.renderer.dispose(); if (this.renderer.domElement.parentNode) this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
  }
}
