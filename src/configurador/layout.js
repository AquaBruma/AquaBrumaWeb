// Reparto de las piezas pegadas a los lados (spa interior, escalera, playas) sin que se monten.
// Cada pieza ocupada se guarda como un rectángulo en planta {x0, x1, z0, z1}.
import { sidePoint, alongCenter, clamp } from './movers.js';

export function rectOf(side, center, len, depth) {
  const [ax, az] = sidePoint(side, center - len / 2, 0), [bx, bz] = sidePoint(side, center + len / 2, depth);
  return { x0: Math.min(ax, bx), x1: Math.max(ax, bx), z0: Math.min(az, bz), z1: Math.max(az, bz) };
}

// tramos libres de un lado para una pieza que entra "depth" metros en el agua
function freeSegments(side, depth, taken) {
  const band = rectOf(side, (side.lo + side.hi) / 2, side.hi - side.lo, depth);
  const busy = taken
    .filter((r) => r.x0 < band.x1 - 0.01 && r.x1 > band.x0 + 0.01 && r.z0 < band.z1 - 0.01 && r.z1 > band.z0 + 0.01)
    .map((r) => (side.axis === 'x' ? [r.x0, r.x1] : [r.z0, r.z1]))
    .sort((a, b) => a[0] - b[0]);
  const out = [];
  let from = side.lo;
  busy.concat([[side.hi, side.hi]]).forEach(([a, b]) => {
    const to = Math.min(a, side.hi);
    if (to - from > 0.05) out.push([from, to]);
    from = Math.max(from, b);
  });
  return out;
}

// Coloca una pieza en el lado pedido (o en otro si no cabe). sizeFor(side) -> {len, depth}
export function place(sides, want, c, sizeFor, minLen, taken, margin = 0) {
  const home = sides[want] ? sides[want].pool : 0;
  const order = [want, ...Object.keys(sides).filter((k) => k !== want).sort((a, b) => (sides[a].pool !== home) - (sides[b].pool !== home))];
  for (const key of order) {
    const side = sides[key];
    if (!side) continue;
    const size = sizeFor(side), len = Math.min(size.len, side.hi - side.lo - margin * 2);
    const segments = freeSegments(side, size.depth, taken)
      .map(([a, b]) => [Math.max(a, side.lo + margin), Math.min(b, side.hi - margin)])
      .filter(([a, b]) => b - a >= minLen - 0.001);
    if (!segments.length) continue;
    const target = alongCenter(side, len, c, side.lo + margin, side.hi - margin);
    const fits = segments.filter(([a, b]) => b - a >= len - 0.001);
    const gap = ([a, b]) => Math.abs(clamp(target, a + len / 2, b - len / 2) - target);
    const seg = fits.length ? fits.sort((p, q) => gap(p) - gap(q))[0] : segments.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0]))[0];
    const l = Math.min(len, seg[1] - seg[0]), center = clamp(target, seg[0] + l / 2, seg[1] - l / 2);
    return { side, len: l, center, depth: size.depth, info: size, free: seg[1] - seg[0], rect: rectOf(side, center, l, size.depth) };
  }
  return null;
}
