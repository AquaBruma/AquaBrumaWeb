// Escenario de montaña: ladera con cafetales y bosque, cordillera al fondo y casa campestre moderna.
// Todo se genera por código (sin fotos de terceros).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { worldUV } from './geometry.js';
import { seeded } from './foliage.js';
import { openRibbon, infinityEdges } from './features.js';

const HALF = 190;           // media longitud del terreno
const LOW = -1.45;          // piso al pie del muro desbordante

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function noise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y) => noise(x, y) * 0.6 + noise(x * 2.1 + 17, y * 2.1 + 5) * 0.28 + noise(x * 4.6 + 3, y * 4.6 + 29) * 0.12;

// ---------- mapa de cultivos: potrero, cafetal, bosque ----------
const CELL = 17;
function parcel(x, z) {
  const wx = x + (noise(x / 11, z / 11) - 0.5) * 13, wz = z + (noise(x / 11 + 40, z / 11 + 40) - 0.5) * 13;
  const cx = Math.floor(wx / CELL), cz = Math.floor(wz / CELL);
  let best = 1e9, bx = 0, bz = 0;
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const px = (cx + i + hash(cx + i, cz + j)) * CELL, pz = (cz + j + hash(cz + j + 91, cx + i + 7)) * CELL;
    const d = (wx - px) ** 2 + (wz - pz) ** 2;
    if (d < best) { best = d; bx = cx + i; bz = cz + j; }
  }
  const r = hash(bx * 3 + 11, bz * 5 + 23);
  return { kind: r < 0.3 ? 'pasture' : r < 0.62 ? 'coffee' : r < 0.84 ? 'forest' : 'grass', angle: hash(bx + 5, bz + 9) * Math.PI, tone: hash(bx + 31, bz + 13), wx, wz };
}
const rowsAt = (p) => p.wx * Math.cos(p.angle) + p.wz * Math.sin(p.angle);
const alongAt = (p) => -p.wx * Math.sin(p.angle) + p.wz * Math.cos(p.angle);

function landTexture(size, aniso) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const g = cv.getContext('2d'), img = g.createImageData(size, size), px = img.data;
  const PAL = { pasture: [[112, 138, 52], [138, 152, 66]], coffee: [[104, 112, 54], [128, 126, 66]], forest: [[34, 62, 28], [50, 80, 34]], grass: [[78, 112, 42], [96, 128, 48]] };
  const lawn = [86, 118, 44], row = [36, 70, 30];
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const x = (i / size) * HALF * 2 - HALF, z = (j / size) * HALF * 2 - HALF;
    const p = parcel(x, z), pal = PAL[p.kind];
    let c = [0, 1, 2].map((k) => pal[0][k] + (pal[1][k] - pal[0][k]) * p.tone);
    if (p.kind === 'coffee') {
      const a = Math.abs(((rowsAt(p) / 1.7) % 1 + 1) % 1 - 0.5), b = Math.abs(((alongAt(p) / 1.1) % 1 + 1) % 1 - 0.5);
      if (a < 0.27 && b < 0.4) c = row;
    }
    const grain = 0.86 + noise(x * 0.9, z * 0.9) * 0.2 + noise(x / 6, z / 6) * 0.12 - (p.kind === 'forest' ? noise(x * 1.7, z * 1.7) * 0.3 : 0);
    c = c.map((v) => v * grain);
    const near = 1 - smooth(13, 24, Math.hypot(x, z));
    const n2 = 0.92 + noise(x * 1.4, z * 1.4) * 0.16;
    const o = (j * size + i) * 4;
    for (let k = 0; k < 3; k++) px[o + k] = Math.min(255, c[k] + (lawn[k] * n2 - c[k]) * near);
    px[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // caminos de tierra que serpentean por la ladera
  const P = (x, z) => [((x + HALF) / (HALF * 2)) * size, ((z + HALF) / (HALF * 2)) * size];
  g.strokeStyle = 'rgba(168,138,96,0.9)'; g.lineCap = 'round'; g.lineWidth = (1.5 / (HALF * 2)) * size;
  [[[-120, -40], [-60, -62], [-20, -48], [14, -74], [46, -62], [90, -96], [150, -90]], [[40, -38], [52, -70], [38, -104], [60, -140], [52, -185]]].forEach((line) => {
    g.beginPath(); g.moveTo(...P(...line[0]));
    for (let i = 1; i < line.length - 1; i++) { const m = [(line[i][0] + line[i + 1][0]) / 2, (line[i][1] + line[i + 1][1]) / 2]; g.quadraticCurveTo(...P(...line[i]), ...P(...m)); }
    g.lineTo(...P(...line[line.length - 1])); g.stroke();
  });
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; t.flipY = false;
  return t;
}

function terrainMaterial(env) {
  const detail = env.assets.tex.grassDiff || null, key = detail ? 'land:detail' : 'land';
  if (!env.mats[key]) {
    if (!env.landMap) env.landMap = landTexture(env.mobile ? 640 : 1024, env.aniso);
    const m = new THREE.MeshStandardMaterial({ map: env.landMap, roughness: 1, envMapIntensity: 0.45 });
    if (detail) {
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uDetail = { value: detail };
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLand;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLand = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uDetail; varying vec3 vLand;').replace('#include <map_fragment>', `#include <map_fragment>
float lum = dot(texture2D(uDetail, vLand.xz / 2.6).rgb, vec3(0.3, 0.6, 0.1));
float avg = dot(textureLod(uDetail, vec2(0.5), 12.0).rgb, vec3(0.3, 0.6, 0.1));
float k = 1.0 - smoothstep(14.0, 55.0, length(vLand.xz));
diffuseColor.rgb *= mix(1.0, clamp(lum / max(avg, 0.02), 0.35, 1.9), k * 0.8);`);
      };
      m.customProgramCacheKey = () => 'land-detail';
    }
    m.userData.shared = true; env.mats[key] = m;
  }
  return env.mats[key];
}

// ---------- forma del terreno ----------
// Devuelve h(x, z) según la terraza (deck) y la piscina (pool).
function shapeOf({ deck, pool, infinity, depth, pit, wrap = 0 }) {
  const hx = pool.maxX, hz = pool.maxZ;
  const bx = infinity ? hx + 0.045 : deck.x1 + 0.05;
  const bz = infinity ? -hz - 0.045 : deck.z0 - 0.05;
  const bzLeft = deck.z0 - 0.05, split = -hx - 0.06 - wrap;
  const h = (x, z) => {
    if (pit && pit.some((p) => x > p.x0 && x < p.x1 && z > p.z0 && z < p.z1)) return -1.6;
    if (infinity && x > -hx - 0.04 && x < hx + 0.04 && z > -hz - 0.04 && z < hz + 0.04) return -depth - 0.5;
    if (!infinity && x > pool.minX - 0.04 && x < pool.maxX + 0.04 && z > pool.minZ - 0.04 && z < pool.maxZ + 0.04) return -depth - 0.5;
    const zb = x < split ? bzLeft : bz;
    const dx = Math.max(0, x - bx), dz = Math.max(0, zb - z);
    const d = Math.hypot(dx, dz);
    if (d <= 0) {
      // terreno alto: detrás de la casa y del mirador se levanta suavemente
      const away = Math.max(0, Math.max(deck.x0 - 13 - x, z - (deck.z1 + 9)));
      return -0.035 + smooth(0, 40, away) * (2 + fbm(x / 26, z / 26) * 9);
    }
    // junto al extremo derecho, del lado cercano, el prado sube hasta la terraza
    const rise = dz > 0 ? 0 : smooth(pool.maxZ + 0.3, pool.maxZ + 4.5, z);
    const base = LOW + (-0.035 - LOW) * rise;
    const hills = fbm(x / 34 + 3.1, z / 34 + 8.4);
    const ridge = fbm(x / 15 + 11, z / 15 + 2);
    return base - smooth(2.5, 26, d) * 9.5 + smooth(20, 85, d) * (hills * 17 + ridge * 4 - 3.2);
  };
  return { h, bx, bz, bzLeft, split };
}

function axis(special) {
  const out = [0];
  for (let v = 0; v < HALF;) { v = Math.min(HALF, v + Math.max(0.65, v * 0.072)); out.push(v, -v); }
  const exact = [];
  special.forEach((s) => exact.push(s - 0.002, s + 0.002));
  // las líneas especiales mandan: se quitan las normales que queden casi encima
  return out.filter((v) => !exact.some((e) => Math.abs(e - v) < 0.03)).concat(exact).sort((a, b) => a - b).filter((v, i, a) => !i || v - a[i - 1] > 0.001);
}

function terrain(env, s, pool, pit) {
  const xs = axis([s.bx, s.split, pool.minX - 0.04, pool.maxX + 0.04, ...(pit || []).flatMap((p) => [p.x0, p.x1])]);
  const zs = axis([s.bz, s.bzLeft, pool.minZ - 0.04, pool.maxZ + 0.04, ...(pit || []).flatMap((p) => [p.z0, p.z1])]);
  const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), idx = [];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i;
    pos.set([xs[i], s.h(xs[i], zs[j]), zs[j]], k * 3);
    uv.set([(xs[i] + HALF) / (HALF * 2), (zs[j] + HALF) / (HALF * 2)], k * 2);
  }
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, terrainMaterial(env));
  m.receiveShadow = true; m.userData.noAO = true;
  env.group.add(m);
}

// ---------- árboles y cafetos instanciados ----------
function blob(detail, seed, r, ox, oy, oz) {
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, cols = [], nor = [], v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 0.78 + noise(v.x * 3.1 / r + seed, v.y * 3.1 / r + v.z * 2.3 / r) * 0.5;
    v.multiplyScalar(k);
    const shade = 0.5 + 0.65 * Math.max(0, Math.min(1, (v.y / r + 0.8) / 1.7));
    p.setXYZ(i, v.x + ox, v.y + oy, v.z + oz); cols.push(shade, shade, shade);
    // normales hacia afuera: la copa se ve redonda y no como un poliedro
    const n = v.clone().normalize(), leaf = hash(i * 13 + seed, seed * 7);
    nor.push(n.x + (leaf - 0.5) * 0.7, n.y + 0.25, n.z + (hash(seed * 3, i * 11) - 0.5) * 0.7);
    cols.splice(-3, 3, shade * (0.8 + leaf * 0.4), shade * (0.8 + leaf * 0.4), shade * (0.8 + leaf * 0.4));
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.deleteAttribute('uv');
  return g;
}

function scatter(env, geometry, material, list, noReflect) {
  const mesh = new THREE.InstancedMesh(geometry, material, list.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), sc = new THREE.Vector3(), c = new THREE.Color();
  list.forEach((t, i) => {
    q.setFromAxisAngle(up, t.rot); p.set(t.x, t.y, t.z); sc.set(t.s, t.s * t.tall, t.s);
    m4.compose(p, q, sc); mesh.setMatrixAt(i, m4);
    c.setHSL(t.hue, t.sat, t.light); mesh.setColorAt(i, c);
  });
  mesh.castShadow = false; mesh.receiveShadow = false; mesh.userData.noAO = true; mesh.frustumCulled = false;
  if (noReflect) mesh.userData.instanced = true; // no se dibuja en el reflejo del agua
  env.group.add(mesh);
}

function vegetation(env, s) {
  const R = seeded(4242), mob = env.mobile;
  const crown = env.geo('crown', () => mergeGeometries([blob(2, 3, 0.8, 0, 0.95, 0), blob(1, 9, 0.56, 0.62, 0.66, 0.2), blob(1, 15, 0.54, -0.55, 0.72, -0.3), blob(1, 27, 0.46, 0.1, 0.55, -0.6), blob(1, 33, 0.4, -0.1, 1.55, 0.1)], false));
  // copas livianas para los árboles lejanos
  const farCrown = env.geo('crownfar', () => mergeGeometries([blob(1, 3, 0.85, 0, 0.95, 0), blob(0, 9, 0.62, 0.6, 0.66, 0.2), blob(0, 15, 0.6, -0.55, 0.72, -0.3)], false));
  const bean = env.geo('coffeebush', () => blob(0, 21, 0.5, 0, 0.32, 0));
  const mat = env.mat('treeinst', { vertexColors: true, roughness: 1, envMapIntensity: 0.4 });
  const drop = (x, z) => x > s.bx + 1.5 || z < (x < s.split ? s.bzLeft : s.bz) - 1.5;
  const trees = [], maxTrees = mob ? 700 : 1900;
  for (let i = 0; i < maxTrees * 4 && trees.length < maxTrees; i++) {
    const a = R() * Math.PI * 2, r = 17 + Math.pow(R(), 0.85) * 145, x = Math.cos(a) * r, z = Math.sin(a) * r;
    const behind = x < s.split - 12 || z > 16;
    if (!drop(x, z) && !behind) continue;
    const p = parcel(x, z);
    if (p.kind !== 'forest' && R() > 0.07) continue;
    const near = r < 28;
    trees.push({ x, z, y: s.h(x, z) - (near ? 0.5 : 0.25), s: (near ? 0.45 : 0.7) + R() * (near ? 0.35 : 0.75), tall: 0.8 + R() * 0.55, rot: R() * 6.28, hue: 0.22 + R() * 0.09, sat: 0.42 + R() * 0.2, light: 0.13 + R() * 0.12 });
  }
  const isNear = (t) => !mob && Math.hypot(t.x, t.z) < 42;
  const nearTrees = trees.filter(isNear), farTrees = trees.filter((t) => !isNear(t));
  if (nearTrees.length) scatter(env, crown, mat, nearTrees);
  scatter(env, farCrown, mat, farTrees);
  const coffee = [], maxCoffee = mob ? 1300 : 4200;
  for (let x = -70; x <= 80 && coffee.length < maxCoffee; x += 1.15) for (let z = -75; z <= 24 && coffee.length < maxCoffee; z += 1.15) {
    if (!drop(x, z) || Math.hypot(x, z) < 13) continue;
    const p = parcel(x, z);
    if (p.kind !== 'coffee') continue;
    if (Math.abs(((rowsAt(p) / 1.7) % 1 + 1) % 1 - 0.5) > 0.24) continue;
    coffee.push({ x, z, y: s.h(x, z) - 0.12, s: 0.62 + hash(x * 9, z * 9) * 0.35, tall: 0.95, rot: x + z, hue: 0.27 + hash(x * 3, z * 7) * 0.05, sat: 0.5, light: 0.12 + hash(z * 5, x * 5) * 0.07 });
  }
  if (coffee.length) scatter(env, bean, mat, coffee, true);
}

// ---------- cordillera ----------
function ridgeMaterial(env, key, day, dusk) {
  if (!env.mats[key]) {
    const m = new THREE.ShaderMaterial({
      uniforms: { uSunset: env.skyU.uSunset, uNight: env.skyU.uNight, uDay: { value: new THREE.Color(day) }, uDusk: { value: new THREE.Color(dusk) } },
      side: THREE.DoubleSide, fog: false,
      vertexShader: 'attribute float aTop; varying float vTop; varying vec3 vW; void main(){ vTop = aTop; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform float uSunset, uNight; uniform vec3 uDay, uDusk; varying float vTop; varying vec3 vW;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){
  vec2 p = vec2(atan(vW.z, vW.x)*60.0, vW.y*0.45);
  float t = n(p*0.55)*0.6 + n(p*1.9)*0.4;
  // cañadas y filos en diagonal para que la montaña tenga relieve
  float g = n(vec2(p.x*0.32 + vW.y*0.2, vW.y*0.07)) * 0.65 + n(vec2(p.x*1.1 - vW.y*0.3, vW.y*0.2)) * 0.35;
  float relief = smoothstep(0.32, 0.72, g);
  vec3 day = uDay * (0.74 + t*0.26 + relief*0.42);
  day = mix(vec3(0.36,0.5,0.68), day, smoothstep(0.0, 0.62, vTop));
  vec3 dusk = mix(vec3(0.42,0.24,0.24), uDusk * (0.75 + t*0.2 + relief*0.4), smoothstep(0.0, 0.62, vTop));
  vec3 c = mix(day, dusk, uSunset);
  c = mix(c, vec3(0.006,0.011,0.026) * (1.0 + (1.0-vTop)*0.8), uNight);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
    });
    m.userData.shared = true; env.mats[key] = m;
  }
  return env.mats[key];
}

function ridge(env, key, radius, base, amp, freq, seed, day, dusk, peaks = []) {
  const geometry = env.geo(key, () => {
    const n = 420, pos = [], top = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2, cx = Math.cos(a), cz = Math.sin(a);
      let y = base + (fbm(cx * freq + seed, cz * freq + seed * 2) - 0.25) * amp + (noise(a * 17, seed) - 0.5) * amp * 0.2 + (noise(a * 48, seed + 5) - 0.5) * amp * 0.07;
      peaks.forEach(([pa, height, width]) => {
        const d = Math.abs(Math.atan2(Math.sin(a - pa), Math.cos(a - pa)));
        if (d < width) y = Math.max(y, height * Math.pow(1 - d / width, 1.15) + y * (d / width) + (noise(a * 90, 3) - 0.5) * 0.8);
      });
      pos.push(cx * radius, -16, cz * radius, cx * radius, y, cz * radius); top.push(0, 1);
      if (i > 0) { const k = (i - 1) * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aTop', new THREE.Float32BufferAttribute(top, 1));
    g.setIndex(idx);
    return g;
  });
  const m = new THREE.Mesh(geometry, ridgeMaterial(env, key + ':mat', day, dusk));
  m.userData.noAO = true; m.frustumCulled = false; env.group.add(m);
}

// ángulo medido desde +x hacia +z (mirando al paisaje, -z, es -90°)
const ang = (deg) => (deg * Math.PI) / 180;
function cordillera(env) {
  ridge(env, 'ridge-far', 219, 20, 22, 2.3, 1.7, '#7f9cc0', '#8a6a8c', [[ang(-62), 48, 0.2], [ang(150), 40, 0.5]]);
  ridge(env, 'ridge-mid', 204, 11, 20, 3.4, 8.3, '#4d7090', '#5e4666', [[ang(-122), 33, 0.17]]);
  ridge(env, 'ridge-near', 188, 4, 16, 4.6, 21.9, '#33584a', '#33303a', [[ang(-35), 19, 0.4]]);
}

// ---------- casa campestre ----------
function house(env, d) {
  const M = env.common();
  const concrete = env.mat('concrete', { color: '#b7b2a5', roughness: 0.97 });
  const fascia = env.mat('fascia', { color: '#53402f', roughness: 0.85 });
  const timber = env.tinted('timber', 'deck', '#8a5c35', 1.2);
  const cane = [env.mat('cane-a', { color: '#b79a68', roughness: 0.9 }), env.mat('cane-b', { color: '#9d7f52', roughness: 0.9 })];
  const coral = env.tinted('coral-stone', 'stone', '#e0d2b4', 1.5);
  const wall = env.mat('finca-wall', { color: '#ece6d8', roughness: 0.95 });
  const win = env.mat('window', { color: '#9fc4d4', roughness: 0.02, metalness: 0.5, transparent: true, opacity: 0.26, envMapIntensity: 2.4, depthWrite: false });
  const inner = env.mat('finca-inner', { color: '#6d655a', roughness: 0.95, emissive: '#ffbf78', emissiveIntensity: 0 });
  if (!env.glows.some((g) => g.m === inner)) env.glows.push({ m: inner, day: 0.02, night: 0.6 });
  const down = env.glow('down', '#ffdcae', 0.05, 7);

  // la casa mira hacia la piscina (+x). En sus coordenadas: x = a lo largo de la fachada, +z = frente
  const zc = d.z1 - 4.2, front = d.x0 - 0.25;
  const g = env.sub(front, 0, zc, Math.PI / 2), o = { parent: g };
  const box = (w, h, dp, m, x, y, z, extra = {}) => env.box(w, h, dp, m, x, y, z, { ...o, ...extra });
  const mapped = (w, h, dp, m, x, y, z) => { const mesh = box(w, h, dp, m, x, y, z); mesh.updateMatrixWorld(true); worldUV(mesh.geometry, mesh.matrixWorld); return mesh; };
  const glassWall = (x0, x1, y0, y1, z, panes, frame) => {
    const w = x1 - x0, pw = w / panes;
    box(w, y1 - y0, 0.05, inner, (x0 + x1) / 2, (y0 + y1) / 2, z - 0.35, { cast: false });
    for (let i = 0; i < panes; i++) env.add(new THREE.PlaneGeometry(pw - 0.03, y1 - y0 - 0.04), win, x0 + pw * (i + 0.5), (y0 + y1) / 2, z, { parent: g, cast: false });
    for (let i = 0; i <= panes; i++) box(0.05, y1 - y0, 0.07, frame, x0 + pw * i, (y0 + y1) / 2, z);
    box(w, 0.06, 0.08, frame, (x0 + x1) / 2, y1, z); box(w, 0.05, 0.08, frame, (x0 + x1) / 2, y0 + 0.02, z);
  };

  // piso de la terraza cubierta
  mapped(13.6, 0.06, 5.2, env.tinted('finca-floor', 'stone', '#d8c7a8', 1.8), 0.6, -0.01, -2.6);

  // cocina: muro con ventanal
  box(3.4, 3.0, 0.22, wall, -4.3, 1.5, -1.5);
  glassWall(-5.7, -3.0, 0.95, 2.35, -1.36, 2, M.dark);
  box(0.22, 3.0, 3.6, wall, -6.0, 1.5, -3.2);
  // paso abierto: columnas de concreto, muro del fondo solo en los lados
  [-2.55, 1.15].forEach((x) => box(0.28, 3.0, 0.28, concrete, x, 1.5, -4.9));
  box(0.28, 3.0, 0.28, concrete, -2.55, 1.5, -1.5);
  // muro con puerta de granero
  box(1.55, 3.0, 0.22, wall, 1.9, 1.5, -1.5);
  box(1.05, 0.95, 0.07, timber, 1.9, 1.78, -1.34);
  [-0.35, 0, 0.35].forEach((k) => box(0.03, 0.9, 0.02, fascia, 1.9 + k, 1.78, -1.29));
  box(1.75, 0.05, 0.05, M.dark, 1.9, 2.33, -1.33);
  [-0.35, 0.35].forEach((k) => box(0.05, 0.12, 0.04, M.dark, 1.9 + k, 2.28, -1.31));
  box(0.9, 0.45, 0.4, timber, 1.9, 0.23, -1.15);

  // alero de concreto en voladizo, con viguetas de madera debajo
  const ew = 9.3, ex = -1.75;
  box(ew, 0.3, 0.42, concrete, ex, 3.15, 0.95);
  box(ew, 0.14, 5.9, concrete, ex, 3.28, -1.85);
  box(0.3, 0.3, 5.9, concrete, ex - ew / 2 + 0.15, 3.1, -1.85);
  box(0.3, 0.3, 5.9, concrete, ex + ew / 2 - 0.15, 3.1, -1.85);
  for (let x = ex - ew / 2 + 0.6; x < ex + ew / 2 - 0.4; x += 0.62) box(0.09, 0.17, 5.5, timber, x, 3.125, -1.8, { cast: false });
  box(ew + 0.1, 0.07, 0.12, timber, ex, 3.39, 1.18);
  [0.35, 1.7, 3.1, -1.1, -2.5].forEach((x) => env.cyl(0.06, 0.06, 0.03, down, x - 2.2, 3.02, 0.1, { parent: g, cast: false }));

  // piso alto: banda de ventanas con parales de madera y cubierta oscura
  const uw = 8.7, ux = -2.0;
  box(uw, 1.2, 0.1, inner, ux, 3.95, -2.2, { cast: false });
  env.add(new THREE.PlaneGeometry(uw, 1.15), win, ux, 3.95, -0.55, { parent: g, cast: false });
  for (let i = 0; i <= 15; i++) { const x = ux - uw / 2 + (i * uw) / 15; box(0.09, 1.24, 0.14, timber, x, 3.95, -0.5); box(0.07, 0.09, 1.0, timber, x, 4.55, -0.1, { cast: false }); }
  box(uw, 0.1, 0.12, timber, ux, 3.37, -0.5);
  box(0.12, 1.25, 3.6, wall, ux - uw / 2, 3.95, -2.4); box(0.12, 1.25, 3.6, wall, ux + uw / 2, 3.95, -2.4);
  box(uw + 1.0, 0.34, 5.6, fascia, ux, 4.78, -2.0);
  box(uw + 0.9, 0.04, 5.5, timber, ux, 4.59, -2.0, { cast: false });

  // volumen de alcobas: base clara, puertas corredizas, bloque de piedra coralina y caña
  box(4.9, 0.28, 4.4, wall, 5.1, 2.62, -2.55);
  box(0.24, 2.5, 4.4, wall, 2.78, 1.25, -2.55); box(0.24, 2.5, 4.4, wall, 7.42, 1.25, -2.55);
  box(4.9, 2.5, 0.2, wall, 5.1, 1.25, -4.65);
  glassWall(2.9, 4.65, 0.04, 2.4, -0.42, 2, M.dark);
  mapped(1.95, 2.55, 0.75, coral, 5.65, 1.28, -0.35);
  box(1.98, 0.3, 0.04, M.dark, 5.65, 1.68, 0.03);
  env.add(new THREE.PlaneGeometry(1.9, 0.24), win, 5.65, 1.68, 0.06, { parent: g, cast: false });
  glassWall(6.68, 7.32, 0.04, 2.4, -0.42, 1, M.dark);
  for (let i = 0; i < 17; i++) box(4.86, 0.062, 0.08, cane[i % 2], 5.1, 2.8 + i * 0.072, -0.37, { cast: false });
  box(4.86, 1.24, 4.2, cane[1], 5.1, 3.38, -2.55);
  box(5.5, 0.24, 5.3, fascia, 5.2, 4.18, -2.3);
  for (let x = 2.8; x <= 7.6; x += 0.34) box(0.07, 0.11, 0.5, timber, x, 4.02, 0.15, { cast: false });

  // muebles de fibra bajo el alero y junto a las alcobas
  const rattan = env.mat('rattan', { color: '#b88a52', roughness: 0.8 });
  const chair = (x, z, ry) => {
    const c = env.sub(0, 0, 0); g.add(c); c.position.set(x, 0, z); c.rotation.y = ry;
    const p = { parent: c };
    env.add(new THREE.TorusGeometry(0.33, 0.035, 8, 28), rattan, 0, 0.72, -0.2, { ...p, rx: -0.35 });
    for (let i = -2; i <= 2; i++) env.box(0.03, 0.56, 0.02, rattan, i * 0.11, 0.7, -0.19, { ...p, rx: -0.35 });
    env.soft(0.56, 0.09, 0.5, M.cream, 0, 0.42, 0.05, p);
    [[-0.25, 0.25], [0.25, 0.25], [-0.25, -0.18], [0.25, -0.18]].forEach(([a, b]) => env.box(0.035, 0.4, 0.035, M.dark, a, 0.2, b, p));
  };
  chair(0.0, -0.4, 0.35); chair(1.0, -0.35, -0.35);
  env.soft(1.7, 0.08, 0.8, timber, -1.1, 0.74, -2.6, o);
  [-0.7, 0.7].forEach((k) => box(0.08, 0.72, 0.6, M.dark, -1.1 + k, 0.36, -2.6));
  chair(4.0, 0.35, 0.5); chair(6.9, 0.45, -0.4);
  // materas
  [[2.9, 0.25], [5.0, 0.3], [5.9, 0.35], [6.5, 0.2]].forEach(([x, z], i) => {
    const b = env.foliage.bush(i % 2 ? 'olive' : 'hedge', 0.24 + (i % 3) * 0.07, i % 3);
    b.position.set(x, -0.03, z); g.add(b);
  });
  return { zc, front };
}

// baranda negra de barras horizontales
function blackRail(env, x0, z0, x1, z1) {
  const M = env.common(), len = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), n = Math.max(1, Math.round(len / 0.9));
  for (let i = 0; i <= n; i++) env.box(0.045, 1.05, 0.045, M.dark, x0 + ((x1 - x0) * i) / n, 0.52, z0 + ((z1 - z0) * i) / n, { ry: a });
  [0.3, 0.55, 0.8, 1.04].forEach((y) => env.box(len, 0.03, 0.03, M.dark, (x0 + x1) / 2, y, (z0 + z1) / 2, { ry: a }));
}

// ---------- escenario completo ----------
export function montana(env, d, { pool, infinity, depth, shape, pit, wrap = 0 }) {
  const M = env.common();
  const s = shapeOf({ deck: d, pool, infinity, depth, pit, wrap });
  terrain(env, s, pool, pit);
  vegetation(env, s);
  cordillera(env);

  // muros de contención bajo la terraza, en los lados donde el terreno cae
  const stucco = env.mat('retaining', { color: '#bdb8ac', roughness: 0.97, side: THREE.DoubleSide });
  // van 6 cm por fuera del borde de la terraza para tapar el corte del terreno
  const face = (points) => {
    env.add(openRibbon(points, 0.06, 0.06, -0.004, LOW - 0.3), stucco, 0, 0, 0, { cast: false });
    env.add(openRibbon(points, 0, 0.06, -0.003, -0.004), stucco, 0, 0, 0, { cast: false });
  };
  const L = pool.maxX - pool.minX, W = pool.maxZ - pool.minZ;
  if (infinity) {
    const e = infinityEdges(shape, L, W);
    face([[d.x0, d.z0], [pool.minX - wrap, d.z0], [pool.minX - wrap, pool.minZ - 0.01]]);
    face([[pool.maxX, e.zEnd + 0.01 + wrap], [pool.maxX, d.z1]]);
  } else {
    face([[d.x0, d.z0], [d.x1, d.z0], [d.x1, d.z1]]);
  }

  const h = house(env, d);

  // baranda en el mirador
  blackRail(env, d.x0 + 0.5, d.z0 + 0.12, pool.minX - 0.12 - wrap, d.z0 + 0.12);

  // césped 3D: franja cercana arriba y prado al pie del muro
  env.grass({ x0: d.x0 - 5, x1: infinity ? pool.maxX : d.x1, z0: d.z1, z1: d.z1 + 8 }, [], 150);
  const low = (rect, seed) => { const m = env.foliage.grass(rect, [], 110, seed); m.position.y = LOW + 0.03; env.group.add(m); };
  const out = infinity ? pool.maxX + 1.02 : s.bx, back = infinity ? pool.minZ - 1.02 : s.bz;
  low({ x0: out, x1: out + 4.5, z0: back - 2.4, z1: pool.maxZ + 0.2 }, 11);
  low({ x0: pool.minX, x1: out, z0: back - 2.8, z1: back }, 12);

  // vegetación cercana
  const R = seeded(31);
  for (let i = 0; i < 16; i++) { const x = d.x0 - 1 + i * ((pool.minX - d.x0 + 1) / 8) + R(), z = s.bzLeft - 1.4 - R() * 3.6; env.bush(i % 3 ? 'hedge' : 'olive', x, z, 0.65 + R() * 0.6, i, s.h(x, z)); }
  [[d.x0 - 2, s.bzLeft - 3.5, 0.85], [d.x0 + 1.6, s.bzLeft - 5.5, 0.7], [d.x0 - 6, s.bzLeft - 2.5, 1.0]].forEach(([x, z, k], i) => env.tree(i % 2 ? 'oak' : 'olive', x, z, k, i, s.h(x, z) - 0.2));
  for (let i = 0; i < 14; i++) { const x = pool.minX + R() * (s.bx - pool.minX + 9), z = s.bz - 4 - R() * 5; env.bush(i % 4 ? 'hedge' : 'olive', x, z, 0.5 + R() * 0.55, i, s.h(x, z)); }
  for (let i = 0; i < 8; i++) { const x = s.bx + 5 + R() * 7, z = s.bz + R() * (W + 3); env.tree('olive', x, z, 0.3 + R() * 0.22, i, s.h(x, z) - 0.1); }
  [[1.5, 3.1, 0.2], [2.0, 3.4, 0.16]].forEach(([a, b, r], i) => env.bush(i ? 'white' : 'flower', out + a, pool.maxZ + b, r, i, s.h(out + a, pool.maxZ + b)));
  for (let i = 0; i < 5; i++) env.bush(i % 2 ? 'hedge' : 'flower', d.x0 + 0.4 + (i % 2) * 0.4, d.z0 + 0.7 + i * 0.35, 0.22 + (i % 3) * 0.06, i);
  env.palm(d.x0 - 7.5, h.zc + 1.5, 1.05, 0); env.palm(d.x0 - 8.5, h.zc - 1.8, 0.85, 1); env.palm(d.x0 - 0.6, d.z1 + 3.4, 1.0, 2);
  env.tree('oak', d.x0 - 12, d.z1 + 3, 1.4, 1); env.tree('oak', d.x0 - 11, d.z0 - 0.5, 1.15, 2, s.h(d.x0 - 11, d.z0 - 0.5));
  for (let i = 0; i < 9; i++) env.bush(i % 2 ? 'hedge' : 'olive', d.x0 - 7.2 - R(), h.zc - 6 + i * 1.3, 0.55 + R() * 0.35, i);

  env.pot(d.x0 + 0.45, d.z1 - 0.5, 3.6);
  env.farol(d.x0 + 0.5, h.zc - 1.2, 2.1);

  env.lights[0].position.set(d.x0 + 0.6, 0.9, h.zc);
  env.lights[1].position.set(h.front - 0.6, 2.7, h.zc + 0.8); env.lights[2].position.set(h.front - 0.4, 2.3, h.zc - 4.8);
  return M;
}
