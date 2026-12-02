// Cálculo de la cabina: medidas interiores, bancas, puerta, vidrios, estufa, capacidad y potencia sugerida.
// Coordenadas en metros: X = ancho (+ derecha), Z = fondo (+ hacia el frente, donde está la puerta), Y = alto. Origen al centro de la huella.
export const WALL = 0.09; // grosor total del muro (madera interior + madera exterior)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function computeLayout(st) {
  const W = st.width, D = st.depth, H = st.height;
  const iw = W - 2 * WALL, id = D - 2 * WALL, ih = H - WALL;
  const bd = clamp(0.6, 0.4, iw * 0.3), ld = 0.42;
  const two = st.tiers === 2;
  const top = two ? 0.9 : 0.5;
  const lay = st.layout;
  const hasBack = lay === 'back' || lay === 'l-left' || lay === 'l-right' || lay === 'u';
  const left = lay === 'l-left' || lay === 'u' || lay === 'sides';
  const right = lay === 'l-right' || lay === 'u' || lay === 'sides';
  const benches = [];
  const x0 = -iw / 2, x1 = iw / 2, zb = -id / 2;
  const zEnd = Math.max(zb + bd + 0.3, id / 2 - 0.9);
  const zSideStart = hasBack ? zb + bd : zb;
  if (lay !== 'none') {
    if (hasBack) benches.push({ x0, x1, z0: zb, z1: zb + bd, top, axis: 'x', tier: 'upper' });
    if (left) benches.push({ x0, x1: x0 + bd, z0: zSideStart, z1: zEnd, top, axis: 'z', tier: 'upper' });
    if (right) benches.push({ x0: x1 - bd, x1, z0: zSideStart, z1: zEnd, top, axis: 'z', tier: 'upper' });
    if (two) {
      const lx0 = x0 + (left ? bd + ld : 0), lx1 = x1 - (right ? bd + ld : 0);
      if (hasBack && lx1 - lx0 > 0.2) benches.push({ x0: lx0, x1: lx1, z0: zb + bd, z1: zb + bd + ld, top: 0.45, axis: 'x', tier: 'lower' });
      if (left) benches.push({ x0: x0 + bd, x1: x0 + bd + ld, z0: zSideStart + (hasBack ? ld : 0), z1: zEnd, top: 0.45, axis: 'z', tier: 'lower' });
      if (right) benches.push({ x0: x1 - bd - ld, x1: x1 - bd, z0: zSideStart + (hasBack ? ld : 0), z1: zEnd, top: 0.45, axis: 'z', tier: 'lower' });
    }
  }
  // capacidad: lugares sentados sobre la banca más alta (0,6 m por persona)
  let seatLen = 0;
  benches.filter((b) => b.tier === 'upper').forEach((b) => { seatLen += b.axis === 'x' ? b.x1 - b.x0 : b.z1 - b.z0; });
  if (hasBack && (left || right)) seatLen -= (left ? bd : 0) + (right ? bd : 0); // las esquinas se cuentan una sola vez
  const people = lay === 'none' ? 0 : Math.max(0, Math.floor(seatLen / 0.6 + 0.001));

  // frente: puerta y vidrios. Todo el frente llega a la misma altura (queda un dintel fijo arriba), así al subir el alto de la sauna
  // crecen juntos la puerta y el vidrio y no aparecen tramos de madera ni de vidrio sobrantes encima de la puerta.
  const dw = 0.75, LINTEL = 0.12, fh = Math.max(1.6, H - WALL - LINTEL);
  const full = st.door === 'full-glass';
  // con el frente de vidrio la puerta va siempre en una esquina (pegada al marco), nunca en el centro
  const side = full && st.doorPos === 'center' ? 'right' : st.doorPos;
  const margin = full ? 0.05 + dw / 2 : 0.22 + dw / 2;
  const dcx = side === 'left' ? -(W / 2 - margin) : side === 'right' ? W / 2 - margin : 0;
  const front = [{ kind: 'door', x0: dcx - dw / 2, x1: dcx + dw / 2, h: fh, glass: full }];
  if (st.door === 'door-glass') {
    const gw = 0.6;
    const toRight = side !== 'right';
    const gx0 = toRight ? dcx + dw / 2 : dcx - dw / 2 - gw, gx1 = toRight ? dcx + dw / 2 + gw : dcx - dw / 2;
    if (gx0 > -W / 2 + 0.08 && gx1 < W / 2 - 0.08) front.push({ kind: 'glass', x0: gx0, x1: gx1, h: fh });
  } else if (full) {
    // un solo vidrio corrido (en paños iguales de hasta 1,2 m) desde el marco hasta la puerta
    const gx0 = side === 'left' ? dcx + dw / 2 : -W / 2 + 0.05, gx1 = side === 'left' ? W / 2 - 0.05 : dcx - dw / 2;
    const n = Math.max(1, Math.ceil((gx1 - gx0) / 1.2)), w = (gx1 - gx0) / n;
    if (gx1 - gx0 > 0.12) for (let i = 0; i < n; i++) front.push({ kind: 'glass', x0: gx0 + i * w, x1: gx0 + (i + 1) * w, h: fh });
  }

  // estufa: en la esquina delantera opuesta a la puerta
  const hx = (side === 'left' ? 1 : -1) * (iw / 2 - 0.34), hz = id / 2 - 0.34;
  const glassArea = front.filter((f) => f.kind === 'glass' || f.glass).reduce((a, f) => a + (f.x1 - f.x0) * f.h, 0);
  const vol = iw * id * ih;
  const kw = Math.max(2.0, Math.round((vol + glassArea * 0.9) * 2) / 2);
  return { W, D, H, iw, id, ih, benches, people, front, hx, hz, vol, glassArea, kw, bd, ld, hasBack, left, right, fh, side, lintel: LINTEL };
}
