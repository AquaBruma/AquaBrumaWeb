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

  // estufa: en la esquina delantera opuesta a la puerta (si no la movieron)
  const hx = (side === 'left' ? 1 : -1) * (iw / 2 - 0.34), hz = id / 2 - 0.34;
  const glassArea = front.filter((f) => f.kind === 'glass' || f.glass).reduce((a, f) => a + (f.x1 - f.x0) * f.h, 0);
  const vol = iw * id * ih;
  const kw = Math.max(2.0, Math.round((vol + glassArea * 0.9) * 2) / 2);

  // ---- lo que se puede mover: estufa, cubo, toalla, termo-higrómetro y paneles infrarrojos ----
  const pos = st.pos || {};
  const floorY = st.floor === 'tiles' ? 0 : 0.05;
  const topAt = (x, z) => { const b = benches.find((q) => x >= q.x0 && x <= q.x1 && z >= q.z0 && z <= q.z1); return b ? b.top : floorY; };
  const inRect = (x, z, h) => benches.some((q) => x > q.x0 - h.a && x < q.x1 + h.a && z > q.z0 - h.b && z < q.z1 + h.b);
  const wallPose = (wall, u, y, depth) => (wall === 'left' ? { x: -iw / 2 + depth, z: u, y, rot: Math.PI / 2 } : wall === 'right' ? { x: iw / 2 - depth, z: u, y, rot: -Math.PI / 2 } : { x: u, z: -id / 2 + depth, y, rot: 0 });
  const wallU = (wall, u, half) => (wall === 'back' ? clamp(u, -iw / 2 + half + 0.04, iw / 2 - half - 0.04) : clamp(u, -id / 2 + half + 0.04, id / 2 - half - 0.04));
  const items = {};
  const doorSign = side === 'left' ? 1 : -1;   // la estufa va del lado contrario a la puerta
  // estufa
  if (st.heater === 'wall') {
    const p = pos.heater || {}, wall = ['back', 'left', 'right'].includes(p.wall) ? p.wall : doorSign > 0 ? 'right' : 'left';
    const u = wallU(wall, p.u !== undefined ? p.u : id / 2 - 0.55, 0.3);
    items.heater = { kind: 'wall', wall, u, ...wallPose(wall, u, 0, 0.125) };
  } else if (st.heater === 'floor' || st.heater === 'wood') {
    const half = st.heater === 'floor' ? { a: 0.25, b: 0.2 } : { a: 0.27, b: 0.27 }, p = pos.heater || {};
    let x = p.x !== undefined ? p.x : doorSign * (iw / 2 - 0.34), z = p.z !== undefined ? p.z : id / 2 - 0.34;
    const fit = () => { x = clamp(x, -iw / 2 + half.a + 0.02, iw / 2 - half.a - 0.02); z = clamp(z, -id / 2 + half.b + 0.02, id / 2 - half.b - 0.02); };
    fit();
    // si cae sobre una banca, se corre al borde libre más cercano
    for (let k = 0; k < 4; k++) {
      const hit = benches.find((q) => x > q.x0 - half.a && x < q.x1 + half.a && z > q.z0 - half.b && z < q.z1 + half.b);
      if (!hit) break;
      const opts = [[hit.x0 - half.a - 0.01, z], [hit.x1 + half.a + 0.01, z], [x, hit.z0 - half.b - 0.01], [x, hit.z1 + half.b + 0.01]].map(([ox, oz]) => [ox, oz, Math.hypot(ox - x, oz - z)]).sort((p1, p2) => p1[2] - p2[2]);
      [x, z] = opts[0]; fit();
    }
    // barandilla de seguridad: en los lados libres (no contra el muro ni cruzando una banca)
    const off = 0.42, ok = (x0, x1, z0, z1) => x0 > -iw / 2 + 0.06 && x1 < iw / 2 - 0.06 && z0 > -id / 2 + 0.06 && z1 < id / 2 - 0.06 && !benches.some((q) => x0 - 0.03 < q.x1 && x1 + 0.03 > q.x0 && z0 - 0.03 < q.z1 && z1 + 0.03 > q.z0);
    const rail = { l: ok(x - off, x - off, z - off, z + off), r: ok(x + off, x + off, z - off, z + off), b: ok(x - off, x + off, z - off, z - off), f: ok(x - off, x + off, z + off, z + off) };
    items.heater = { kind: st.heater, x, z, y: 0, rot: (pos.heater && pos.heater.r) || 0, half, rail };
  }
  // cubo y toalla: se apoyan en la banca o en el piso
  const ub = benches.find((q) => q.tier === 'upper');
  const rest = (key, defX, defZ, h) => {
    const p = pos[key] || {};
    const x = clamp(p.x !== undefined ? p.x : defX, -iw / 2 + h, iw / 2 - h), z = clamp(p.z !== undefined ? p.z : defZ, -id / 2 + h, id / 2 - h);
    return { x, z, y: topAt(x, z), rot: p.r || 0 };
  };
  const ex = st.extras || [];
  if (ex.includes('bucket')) items.bucket = rest('bucket', ub ? (ub.axis === 'x' ? ub.x0 + 0.3 : (ub.x0 + ub.x1) / 2) : -hx * 0.7, ub ? (ub.axis === 'x' ? (ub.z0 + ub.z1) / 2 : ub.z0 + 0.3) : 0, 0.15);
  if (ub) items.towel = rest('towel', ub.axis === 'x' ? ub.x1 - 0.4 : (ub.x0 + ub.x1) / 2, ub.axis === 'x' ? (ub.z0 + ub.z1) / 2 : ub.z1 - 0.4, 0.2);
  // termo-higrómetro y paneles infrarrojos: en las paredes
  const onWall = (key, defWall, defU, defY, half, hh) => {
    const p = pos[key] || {}, wall = ['back', 'left', 'right'].includes(p.wall) ? p.wall : defWall, u = wallU(wall, p.u !== undefined ? p.u : defU, half);
    const y = clamp(p.y !== undefined ? p.y : defY, hh + 0.1, ih - hh - 0.1);
    return { wall, u, ...wallPose(wall, u, y, 0) };
  };
  // con infrarrojos en el fondo, el termo-higrómetro va en una pared lateral para no quedar tapado
  if (ex.includes('thermo')) items.thermo = st.irType !== 'none' ? onWall('thermo', hx > 0 ? 'left' : 'right', -id * 0.12, 1.6, 0.16, 0.08) : onWall('thermo', 'back', (hx > 0 ? -1 : 1) * Math.min(0.8, iw * 0.3), 1.6, 0.16, 0.08);
  const IR = { carbon: { w: 0.6, h: 0.72 }, ceramic: { w: 0.3, h: 1.0 }, full: { w: 0.6, h: 0.82 } }[st.irType];
  if (IR) {
    const n = st.irCount || 2, defs = n === 1 ? [0] : n === 2 ? [-iw * 0.25, iw * 0.25] : [-iw * 0.3, 0, iw * 0.3];
    for (let i = 0; i < n; i++) items['ir:' + i] = { ...onWall('ir:' + i, 'back', defs[i], 1.3, IR.w / 2, IR.h / 2), w: IR.w, h: IR.h };
  }
    return { W, D, H, iw, id, ih, benches, people, front, hx, hz, vol, glassArea, kw, bd, ld, hasBack, left, right, fh, side, lintel: LINTEL, items, floorY };
}
