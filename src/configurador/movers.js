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
function outOfPool(bb, x, z, gap, gapZ = gap) {
  const x0 = bb.minX - gap, x1 = bb.maxX + gap, z0 = bb.minZ - gapZ, z1 = bb.maxZ + gapZ;
  if (x <= x0 || x >= x1 || z <= z0 || z >= z1) return [x, z];
  const d = [x - x0, x1 - x, z - z0, z1 - z], k = d.indexOf(Math.min(...d));
  return k === 0 ? [x0, z] : k === 1 ? [x1, z] : k === 2 ? [x, z0] : [x, z1];
}

// builtin = empotrado: al acercarlo a la piscina se pega a ella. "gap" = ancho del borde de la piscina
export function spaPlace(bb, pos, { builtin = false, gap = 0.06, a = SPA_R, b = SPA_R } = {}) {
  const tx = a + (builtin ? gap : 0.12), tz = b + (builtin ? gap : 0.12);
  const def = { x: bb.maxX + (builtin ? tx : 0.95 + a), z: (bb.minZ + bb.maxZ) / 2 };
  const p = pos || def;
  let x = clamp(p.x, bb.minX - a - 3.2, bb.maxX + a + 3.2), z = clamp(p.z, bb.minZ - b - 3.2, bb.maxZ + b + 3.2);
  [x, z] = outOfPool(bb, x, z, tx, tz);
  if (builtin) {
    const beside = z > bb.minZ - 0.4 && z < bb.maxZ + 0.4, ahead = x > bb.minX - 0.4 && x < bb.maxX + 0.4;
    if (beside && x > bb.maxX && x - (bb.maxX + tx) < 0.8) x = bb.maxX + tx;
    if (beside && x < bb.minX && bb.minX - tx - x < 0.8) x = bb.minX - tx;
    if (ahead && z > bb.maxZ && z - (bb.maxZ + tz) < 0.8) z = bb.maxZ + tz;
    if (ahead && z < bb.minZ && bb.minZ - tz - z < 0.8) z = bb.minZ - tz;
  }
  return { x: +x.toFixed(2), z: +z.toFixed(2) };
}

// Conjunto de tumbonas: siempre sobre la terraza y mirando al agua. Devuelve posición y giro.
export function loungerPlace(bb, deck, pos, { infinity, env, blocks = [] }) {
  const triple = infinity || env === 'montana';
  const def = triple ? { x: bb.minX + 2.15, z: bb.maxZ + 1.9 } : { x: (bb.minX + bb.maxX) / 2 - (env === 'mar' ? 1.15 : 1.35), z: bb.minZ - 1.5 };
  const p = pos || def;
  let x = clamp(p.x, deck.x0 + 1.0, deck.x1 - 1.0), z = clamp(p.z, deck.z0 + 1.0, deck.z1 - 1.0);
  [x, z] = outOfPool(bb, x, z, 1.15);
  // las tumbonas se corren para no quedar encima de spas o saunas
  const half = triple ? 2.0 : 1.6;
  for (const o of blocks) {
    const mx = o.a + half, mz = o.b + 1.15;
    if (Math.abs(x - o.x) >= mx || Math.abs(z - o.z) >= mz) continue;
    const left = o.x - mx, right = o.x + mx;
    x = clamp(Math.abs(x - left) < Math.abs(x - right) && left >= deck.x0 + 1.0 ? left : right, deck.x0 + 1.0, deck.x1 - 1.0);
    [x, z] = outOfPool(bb, x, z, 1.15);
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

// Lámparas subacuáticas: solo en tramos de pared libres de escalera y playa, repartidas y mirando al agua.
// "blocks" = zonas ocupadas, cada una {side, along: [a, b], depth} (depth = cuánto entra en la piscina)
export function lampSpots(sides, blocks, count) {
  const segments = [];
  Object.values(sides).forEach((s) => {
    const busy = [];
    blocks.forEach((b) => {
      if (b.side.id === s.id) busy.push(b.along);
      else if (b.side.axis !== s.axis) {
        // la pieza de un lado vecino ocupa también el rincón de esta pared
        const touches = s.at > 0 ? b.along[1] > s.at - 0.4 : b.along[0] < s.at + 0.4;
        if (touches) busy.push(b.side.at < 0 ? [b.side.at, b.side.at + b.depth] : [b.side.at - b.depth, b.side.at]);
      }
    });
    busy.sort((a, b) => a[0] - b[0]);
    let from = s.lo;
    busy.concat([[s.hi, s.hi]]).forEach(([a, b]) => {
      const to = Math.min(a, s.hi);
      if (to - from > 0.9) segments.push({ side: s, lo: from, hi: to, len: to - from });
      from = Math.max(from, b);
    });
  });
  // primero la pared libre más larga (a igualdad, la del fondo, que se ve desde la terraza)
  const rank = { far: 3, left: 2, right: 1, near: 0 };
  segments.sort((a, b) => (Math.abs(b.len - a.len) > 0.3 ? b.len - a.len : rank[b.side.id] - rank[a.side.id]));
  const out = [];
  let left = count;
  segments.forEach((g, i) => {
    if (!left) return;
    const n = i === segments.length - 1 ? left : Math.min(left, Math.max(1, Math.floor(g.len / 1.7)));
    for (let k = 0; k < n; k++) {
      const [x, z] = sidePoint(g.side, g.lo + (g.len * (k + 0.5)) / n);
      out.push({ x, z, nx: g.side.n[0], nz: g.side.n[1] });
    }
    left -= n;
  });
  while (out.length < count && out.length) out.push(out[out.length - 1]);
  return out;
}
