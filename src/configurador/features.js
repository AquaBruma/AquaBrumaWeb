// Detalles de agua de la piscina: borde desbordante (muro, canal y lámina), cuello de cisne y cascada.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Cinta sobre una línea abierta de puntos [x, z], entre dos desplazamientos y dos alturas.
// "side" = 1 empuja hacia la derecha del recorrido (hacia afuera en los bordes que se desbordan).
export function openRibbon(p, offA, offB, yA, yB) {
  const n = p.length, nrm = [];
  for (let i = 0; i < n; i++) {
    const dirs = [];
    if (i > 0) dirs.push([p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]]);
    if (i < n - 1) dirs.push([p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]]);
    const ns = dirs.map(([dx, dz]) => { const l = Math.hypot(dx, dz) || 1; return [dz / l, -dx / l]; });
    let x = ns.reduce((a, v) => a + v[0], 0), z = ns.reduce((a, v) => a + v[1], 0); const l = Math.hypot(x, z) || 1; x /= l; z /= l;
    const k = 1 / Math.max(0.45, x * ns[0][0] + z * ns[0][1]);
    nrm.push([x * k, z * k]);
  }
  const pos = [], uv = [], idx = [], vertical = Math.abs(offA - offB) < 1e-4;
  let u = 0;
  for (let i = 0; i < n; i++) {
    if (i > 0) u += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    const [nx, nz] = nrm[i];
    pos.push(p[i][0] + nx * offA, yA, p[i][1] + nz * offA, p[i][0] + nx * offB, yB, p[i][1] + nz * offB);
    uv.push(u, vertical ? yA : offA, u, vertical ? yB : offB);
    if (i > 0) { const k = (i - 1) * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// Bordes que se desbordan (lado del paisaje y extremo derecho) y bordes pegados a la terraza
export function infinityEdges(shape, L, W) {
  const hx = L / 2, hz = W / 2;
  const nx = Math.max(1.6, L * 0.3), nz = W * 0.46;
  const zEnd = shape === 'L' ? hz - nz : hz;
  const over = [[-hx, -hz], [hx, -hz], [hx, zEnd]];
  const land = shape === 'L' ? [[hx, zEnd], [hx - nx, zEnd], [hx - nx, hz], [-hx, hz], [-hx, -hz]] : [[hx, hz], [-hx, hz], [-hx, -hz]];
  return { over, land, zEnd, nearX: shape === 'L' ? hx - nx : hx };
}

// Contorno de la terraza cuando hay borde desbordante (no hay piso del lado del agua que cae)
// Terraza del borde Sin Fin: sigue el lado seco (land va del extremo cercano al del fondo)
export function infinityDeck(land, d, wrap = 0) {
  const dry = land.slice().reverse(), a = dry[0], c = dry[dry.length - 1];
  const corner = wrap ? [[a[0] - wrap, d.z0], [a[0] - wrap, a[1]]] : [[a[0], d.z0]];
  return [[d.x0, d.z0], ...corner, ...dry, [c[0], d.z1], [d.x0, d.z1]];
}

// parte el contorno (con piscinas unidas) en el lado que se desborda y el lado seco
export function splitOutline(pts, shape, L, W) {
  const base = infinityEdges(shape, L, W), a = base.over[0], c = base.over[base.over.length - 1];
  const find = (p) => pts.findIndex((q) => Math.abs(q[0] - p[0]) < 0.002 && Math.abs(q[1] - p[1]) < 0.002);
  const i = find(a), j = find(c), n = pts.length;
  if (i < 0 || j < 0) return base;
  const walk = (from, to) => { const out = [pts[from]]; for (let k = from; k !== to;) { k = (k + 1) % n; out.push(pts[k]); } return out; };
  return { ...base, over: walk(i, j), land: walk(j, i) };
}

// la misma línea desplazada "d" metros hacia afuera
export function offsetLine(p, d) {
  const n = p.length;
  return p.map((q, i) => {
    const list = [];
    if (i > 0) list.push([q[0] - p[i - 1][0], q[1] - p[i - 1][1]]);
    if (i < n - 1) list.push([p[i + 1][0] - q[0], p[i + 1][1] - q[1]]);
    const ns = list.map(([dx, dz]) => { const l = Math.hypot(dx, dz) || 1; return [dz / l, -dx / l]; });
    let x = ns.reduce((s, v) => s + v[0], 0), z = ns.reduce((s, v) => s + v[1], 0); const l = Math.hypot(x, z) || 1; x /= l; z /= l;
    const k = 1 / Math.max(0.45, x * ns[0][0] + z * ns[0][1]);
    return [q[0] + x * k * d, q[1] + z * k * d];
  });
}

const NOISE = `
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }`;
const VERT = 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';

// Lámina que cae por fuera del muro: varias franjas que se van abriendo hacia abajo.
// uv.x = metros a lo largo del borde, uv.y = altura (negativa bajo el filo).
export function sheetGeometry(points, offTop, offBottom, yTop, yBottom, rows = 10) {
  const parts = [];
  for (let k = 0; k < rows; k++) {
    const a = k / rows, b = (k + 1) / rows;
    const offA = offTop + (offBottom - offTop) * Math.sqrt(a), offB = offTop + (offBottom - offTop) * Math.sqrt(b);
    const yA = yTop + (yBottom - yTop) * a, yB = yTop + (yBottom - yTop) * b;
    const g = openRibbon(points, offA, offB, yA, yB), p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setY(i, p.getY(i));
    parts.push(g);
  }
  return mergeGeometries(parts, false);
}

// Agua en movimiento. kind: 'fall' (lámina desbordante), 'sheet' (cascada), 'jet' (chorro),
// 'foam' (espuma donde golpea), 'splash' (espuma al pie de la lámina), 'mist' (salpicaduras), 'channel' (canal)
export function flowMaterial(kind, uni, night, tint) {
  const body = {
    fall: `float d = max(-vUv.y - 0.03, 0.0), x = vUv.x;
  // el agua acelera al caer: la textura se estira hacia abajo
  float fall = sqrt(d + 0.015) * 5.2 - uTime * 3.1;
  float wob = (vn(vec2(x*2.6, uTime*1.4 + d*2.0)) - 0.5) * 0.14 * d;
  float s1 = vn(vec2((x + wob)*13.0, fall*1.5));
  float s2 = vn(vec2((x + wob)*37.0 + 4.0, fall*3.6));
  float s3 = vn(vec2((x + wob)*3.6 + 11.0, fall*0.8));
  float streak = smoothstep(0.5, 0.92, s1*0.6 + s2*0.4);
  float lip = exp(-d*26.0);
  float low = smoothstep(0.72, 1.12, d);
  float foam = smoothstep(0.42, 0.78, vn(vec2(x*28.0, d*26.0 - uTime*8.0))*0.65 + vn(vec2(x*61.0, d*55.0 - uTime*13.0))*0.35) * low;
  float a = clamp(0.04 + s3*0.09 + streak*0.46 + lip*0.5 + foam*0.55, 0.0, 0.93);
  vec3 c = mix(uTint*1.05, vec3(0.92, 0.98, 1.0), clamp(s3*0.35 + streak*0.8 + lip*0.75 + foam, 0.0, 1.0));`,
    sheet: `float fall = sqrt(vUv.y + 0.02)*4.0 - uTime*3.4;
  float s = vn(vec2(vUv.x*16.0, fall*1.6)); float s2 = vn(vec2(vUv.x*48.0, fall*4.2));
  float a = 0.34 + s*0.28 + smoothstep(0.55, 0.9, s2)*0.34 + smoothstep(0.72, 1.0, vUv.y)*0.25;
  vec3 c = mix(uTint, vec3(1.0), 0.55 + s2*0.45);`,
    film: `float edge = smoothstep(0.86, 0.98, vUv.y);
  float s = vn(vW.xz*9.0 + uTime*1.3)*0.6 + vn(vW.xz*23.0 - uTime*2.1)*0.4;
  float a = 0.2 + smoothstep(0.58, 0.86, s)*0.26 + edge*0.5;
  vec3 c = mix(uTint*0.9, vec3(0.94, 0.99, 1.0), clamp(smoothstep(0.55, 0.9, s)*0.65 + edge*0.85, 0.0, 1.0));`,
    jet: `float s = vn(vec2(vUv.x*30.0 - uTime*15.0, vUv.y*7.0)); float s2 = vn(vec2(vUv.x*80.0 - uTime*26.0, vUv.y*15.0));
  float a = 0.45 + s*0.32 + step(0.66, s2)*0.2; vec3 c = mix(uTint, vec3(1.0), 0.65 + s*0.35);`,
    foam: `vec2 q = vUv - 0.5; float r = length(q)*2.0;
  float s = vn(vW.xz*17.0 + uTime*3.8)*0.6 + vn(vW.xz*41.0 - uTime*5.6)*0.4;
  float ring = smoothstep(0.55, 1.0, sin(r*19.0 - uTime*8.0)) * (1.0 - r) * 0.5;
  float a = smoothstep(1.0, 0.15, r) * (smoothstep(0.3, 0.75, s + (1.0-r)*0.3)*0.95 + ring);
  vec3 c = vec3(0.97, 0.99, 1.0);`,
    splash: `float k = clamp((vUv.y - 0.21)/0.33, 0.0, 1.0);
  float s = vn(vec2(vUv.x*19.0 + uTime*0.8, vUv.y*34.0 - uTime*5.0))*0.6 + vn(vec2(vUv.x*47.0 - uTime*1.7, vUv.y*70.0 - uTime*8.0))*0.4;
  float a = smoothstep(0.34, 0.72, s + (1.0-k)*0.32 - k*0.22) * (1.0 - smoothstep(0.65, 1.0, k)) * 0.95;
  vec3 c = vec3(0.95, 0.99, 1.0);`,
    mist: `float k = clamp((vUv.y + 1.12)/0.24, 0.0, 1.0);
  float s = vn(vec2(vUv.x*55.0, vUv.y*60.0 - uTime*4.5)) * vn(vec2(vUv.x*23.0 + uTime*2.0, vUv.y*31.0 + uTime*3.0));
  float a = smoothstep(0.38, 0.62, s) * (1.0 - k) * 0.85; vec3 c = vec3(0.96, 0.99, 1.0);`,
    channel: `float s = vn(vW.xz*6.0 + uTime*1.9); float f = vn(vW.xz*15.0 - uTime*3.4)*0.6 + vn(vW.xz*7.0 + vec2(uTime*2.2, -uTime*1.6))*0.4;
  float a = 0.78; vec3 c = mix(uTint*0.62, vec3(0.9,0.97,1.0), smoothstep(0.6, 0.86, f)*0.55 + s*0.14);`
  }[kind];
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: uni.uTime, uNight: { value: night }, uTint: { value: new THREE.Color(tint) } },
    vertexShader: VERT,
    fragmentShader: `uniform float uTime, uNight; uniform vec3 uTint; varying vec2 vUv; varying vec3 vW; ${NOISE}
void main(){ ${body}
  c *= mix(1.0, 0.3, uNight);
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
  });
}

// Cuello de cisne: tubo de acero en el borde cercano con chorro que cae en la piscina
export function swanSpout({ x, z, wy, chrome, uni, night, tint, reach = 1.32 }) {
  const g = new THREE.Group(), flows = [];
  const V = (px, py, pz) => new THREE.Vector3(px, py, pz);
  const path = new THREE.CatmullRomCurve3([V(x, 0, z), V(x, 0.8, z), V(x, 1.18, z - 0.04), V(x, 1.34, z - 0.22), V(x, 1.28, z - 0.46), V(x, 1.1, z - 0.64)], false, 'centripetal');
  const pipe = new THREE.Mesh(new THREE.TubeGeometry(path, 48, 0.038, 14), chrome); pipe.castShadow = true; g.add(pipe);
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.02, 24), chrome); flange.position.set(x, 0.01, z); g.add(flange);
  const nozzle = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.035, 0.11), chrome); nozzle.position.set(x, 1.09, z - 0.66); nozzle.rotation.x = -0.75; g.add(nozzle);
  const start = V(x, 1.07, z - 0.67), land = V(x, wy, z - reach);
  const jet = new THREE.QuadraticBezierCurve3(start, V(x, 0.96 + Math.max(0, reach - 1.32) * 0.3, z - 0.67 - (reach - 0.67) * 0.69), land);
  const water = new THREE.Mesh(new THREE.TubeGeometry(jet, 32, 0.034, 10), flowMaterial('jet', uni, night, tint));
  const foam = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), flowMaterial('foam', uni, night, tint));
  foam.rotation.x = -Math.PI / 2; foam.position.set(x, wy + 0.012, land.z);
  [water, foam].forEach((m) => { m.renderOrder = 7; m.userData.noAO = true; g.add(m); flows.push(m); });
  return { group: g, flows };
}

// Cascada de lámina: pieza de acero en la terraza (lado -x) que vierte una cortina de agua
export function bladeCascade({ x, z, wy, chrome, uni, night, tint, reach = 0.56 }) {
  const g = new THREE.Group(), flows = [], w = 0.62;
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.58, w + 0.06), chrome); back.position.set(x - 0.3, 0.29, z); g.add(back);
  const arc = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, w + 0.06, 24, 1, true, Math.PI * 0.5, Math.PI * 0.5), chrome);
  arc.rotation.x = Math.PI / 2; arc.position.set(x - 0.14, 0.52, z); g.add(arc);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.045, w + 0.06), chrome); lip.position.set(x - 0.07, 0.72, z); g.add(lip);
  g.children.forEach((m) => { m.castShadow = true; });
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x + 0.02, 0.71, 0), new THREE.Vector3(x + 0.02 + (reach - 0.02) * 0.67, 0.68 + Math.max(0, reach - 0.56) * 0.12, 0), new THREE.Vector3(x + reach, wy, 0));
  const sheet = new THREE.PlaneGeometry(1, 1, 24, 20), p = sheet.attributes.position, uv = sheet.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const u = uv.getX(i), t = 1 - uv.getY(i), q = curve.getPoint(t);
    p.setXYZ(i, q.x, q.y, z + (u - 0.5) * w * (1 + t * 0.08));
    uv.setXY(i, u, t);
  }
  sheet.computeVertexNormals();
  const water = new THREE.Mesh(sheet, flowMaterial('sheet', uni, night, tint));
  const foam = new THREE.Mesh(new THREE.PlaneGeometry(0.55, w + 0.35), flowMaterial('foam', uni, night, tint));
  foam.rotation.x = -Math.PI / 2; foam.position.set(x + reach + 0.02, wy + 0.012, z);
  [water, foam].forEach((m) => { m.renderOrder = 7; m.userData.noAO = true; g.add(m); flows.push(m); });
  return { group: g, flows };
}
