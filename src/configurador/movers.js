// Dónde puede ir cada elemento que se arrastra: escaleras y playa (pegadas a un lado),
// cuello de cisne y cascada (sobre el borde), spa y tumbonas (sobre la terraza).
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const SPA_R = 1.15;

// Lados rectos de la piscina rectangular o en L.
// "along" es la coordenada que recorre el lado; n apunta hacia adentro del agua.
export function poolSides(shape, L, W) {
  const hx = L / 2, hz = W / 2;
  const nearX = shape === 'L' ? hx - Math.max(1.6, L * 0.3) : hx;
  const zEnd = shape === 'L' ? hz - W * 0.46 : hz;
  return {
    left: { id: 'left', axis: 'z', at: -hx, lo: -hz, hi: hz, n: [1, 0], cross: L },
    right: { id: 'right', axis: 'z', at: hx, lo: -hz, hi: zEnd, n: [-1, 0], cross: L },
    far: { id: 'far', axis: 'x', at: -hz, lo: -hx, hi: hx, n: [0, 1], cross: W },
    near: { id: 'near', axis: 'x', at: hz, lo: -hx, hi: nearX, n: [0, -1], cross: W }
  };
}
// punto del lado a la coordenada "along", metido "inward" metros dentro del agua
export function sidePoint(side, along, inward = 0) {
  return side.axis === 'z' ? [side.at + side.n[0] * inward, along] : [along, side.at + side.n[1] * inward];
}
// centro de una pieza de largo "len" según c (-1 un extremo, 0 al centro, 1 el otro)
export function alongCenter(side, len, c, lo = side.lo, hi = side.hi) {
  const free = Math.max(0, hi - lo - len);
  return lo + len / 2 + ((clamp(c, -1, 1) + 1) / 2) * free;
}
// al arrastrar: lado más cercano y posición a lo largo
export function snapSide(sides, x, z, lenOn) {
  let best = null;
  Object.values(sides).forEach((s) => {
    const a = s.axis === 'z' ? z : x, off = s.axis === 'z' ? x : z;
    const d = Math.hypot(off - s.at, a - clamp(a, s.lo, s.hi));
    if (!best || d < best.d) best = { d, s, a };
  });
  const len = lenOn(best.s), free = best.s.hi - best.s.lo - len;
  let c = free > 0.02 ? clamp((best.a - len / 2 - best.s.lo) / free, 0, 1) * 2 - 1 : 0;
  if (Math.abs(c) > 0.9) c = Math.sign(c); else if (Math.abs(c) < 0.08) c = 0; // imán en extremos y centro
  return { s: best.s.id, c: +c.toFixed(3) };
}

// Punto del contorno más cercano, con la dirección hacia el agua (para chorros y cascada)
export function snapEdge(pts, x, z, { L, W, infinity } = {}) {
  let best = null;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
    if (len < 1e-4) continue;
    // con borde Sin Fin no se puede poner nada en los lados por donde cae el agua
    if (infinity && ((Math.abs(a[1] + W / 2) < 0.01 && Math.abs(b[1] + W / 2) < 0.01) || (Math.abs(a[0] - L / 2) < 0.01 && Math.abs(b[0] - L / 2) < 0.01))) continue;
    const m = len > 0.9 ? 0.45 / len : 0;
    const t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (len * len), m, 1 - m);
    const px = a[0] + dx * t, pz = a[1] + dz * t, d = Math.hypot(x - px, z - pz);
    if (!best || d < best.d) best = { d, x: px, z: pz, n: [-dz / len, dx / len] };
  }
  return best;
}

// saca un punto de la piscina (agrandada "gap" metros) por el lado más cercano
function outOfPool(bb, x, z, gap) {
  const x0 = bb.minX - gap, x1 = bb.maxX + gap, z0 = bb.minZ - gap, z1 = bb.maxZ + gap;
  if (x <= x0 || x >= x1 || z <= z0 || z >= z1) return [x, z];
  const d = [x - x0, x1 - x, z - z0, z1 - z], k = d.indexOf(Math.min(...d));
  return k === 0 ? [x0, z] : k === 1 ? [x1, z] : k === 2 ? [x, z0] : [x, z1];
}

// builtin = empotrado: al acercarlo a la piscina se pega a ella. "gap" = ancho del borde de la piscina
export function spaPlace(bb, pos, { builtin = false, gap = 0.06 } = {}) {
  const R = SPA_R, touch = R + (builtin ? gap : 0.12);
  const def = { x: bb.maxX + (builtin ? touch : 0.95 + R), z: (bb.minZ + bb.maxZ) / 2 };
  const p = pos || def;
  let x = clamp(p.x, bb.minX - R - 3.2, bb.maxX + R + 3.2), z = clamp(p.z, bb.minZ - R - 3.2, bb.maxZ + R + 3.2);
  [x, z] = outOfPool(bb, x, z, touch);
  if (builtin) {
    const beside = z > bb.minZ - 0.4 && z < bb.maxZ + 0.4, ahead = x > bb.minX - 0.4 && x < bb.maxX + 0.4;
    if (beside && x > bb.maxX && x - (bb.maxX + touch) < 0.8) x = bb.maxX + touch;
    if (beside && x < bb.minX && bb.minX - touch - x < 0.8) x = bb.minX - touch;
    if (ahead && z > bb.maxZ && z - (bb.maxZ + touch) < 0.8) z = bb.maxZ + touch;
    if (ahead && z < bb.minZ && bb.minZ - touch - z < 0.8) z = bb.minZ - touch;
  }
  return { x: +x.toFixed(2), z: +z.toFixed(2) };
}

// Conjunto de tumbonas: siempre sobre la terraza y mirando al agua. Devuelve posición y giro.
export function loungerPlace(bb, deck, pos, { infinity, env, spa }) {
  const triple = infinity || env === 'montana';
  const def = triple ? { x: bb.minX + 2.15, z: bb.maxZ + 1.9 } : { x: (bb.minX + bb.maxX) / 2 - (env === 'mar' ? 1.15 : 1.35), z: bb.minZ - 1.5 };
  const p = pos || def;
  let x = clamp(p.x, deck.x0 + 1.0, deck.x1 - 1.0), z = clamp(p.z, deck.z0 + 1.0, deck.z1 - 1.0);
  [x, z] = outOfPool(bb, x, z, 1.15);
  // las tumbonas se corren para no quedar encima del spa
  if (spa) {
    const half = triple ? 2.0 : 1.6, minX = SPA_R + half, minZ = SPA_R + 1.15;
    if (Math.abs(x - spa.x) < minX && Math.abs(z - spa.z) < minZ) {
      const left = spa.x - minX, right = spa.x + minX;
      x = clamp(Math.abs(x - left) < Math.abs(x - right) && left >= deck.x0 + 1.0 ? left : right, deck.x0 + 1.0, deck.x1 - 1.0);
      [x, z] = outOfPool(bb, x, z, 1.15);
    }
  }
  if (infinity) {
    // solo hay piso a la izquierda y del lado cercano
    const left = bb.minX - 1.15, near = bb.maxZ + 1.15;
    if (x > left && z < near) { if (x - left < near - z) x = left; else z = near; }
    x = Math.min(x, bb.maxX - 1.3);
  }
  const dx = clamp(x, bb.minX, bb.maxX) - x, dz = clamp(z, bb.minZ, bb.maxZ) - z;
  let fx = 0, fz = 0;
  if (Math.abs(dz) >= Math.abs(dx)) fz = Math.sign(dz) || -1; else fx = Math.sign(dx);
  return { x: +x.toFixed(2), z: +z.toFixed(2), ry: Math.atan2(-fx, -fz), triple };
}
