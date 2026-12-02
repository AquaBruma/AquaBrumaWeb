// Marca de agua de AquaBruma para las imágenes que se descargan de los simuladores.
// Usa el logo de la marca (versión clara y versión oscura, para que se lea sobre cualquier color).
let logos = null;
function load(src) {
  return new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
}
export function loadLogos() {
  if (!logos) logos = Promise.all([load('/aquabruma-logo.png'), load('/aquabruma-logo-dark.png')]);
  return logos;
}

// Dibuja el logo en (x, y) con ancho lw; claro y oscuro con una pequeña separación, así se ve sobre fondos claros y oscuros
function mark(g, light, dark, x, y, lw, aDark, aLight) {
  const lh = lw * (light.height / light.width), d = Math.max(1, lw * 0.006);
  g.globalAlpha = aDark; g.drawImage(dark, x + d, y + d, lw, lh);
  g.globalAlpha = aLight; g.drawImage(light, x, y, lw, lh);
}

// ctx: contexto 2D de la imagen ya dibujada (w × h). Devuelve una promesa.
export async function applyWatermark(g, w, h) {
  const [light, dark] = await loadLogos();
  g.save();
  if (!light || !dark) {
    // sin conexión al logo: letras de la marca
    g.globalAlpha = 0.18; g.fillStyle = '#fff'; g.font = `300 ${Math.round(h * 0.08)}px Figtree, sans-serif`; g.textAlign = 'center';
    g.translate(w / 2, h / 2); g.rotate(-Math.PI / 9); for (let k = -3; k <= 3; k++) g.fillText('aquabruma', 0, k * h * 0.2);
    g.restore(); return;
  }
  // 1) logos en diagonal sobre toda la imagen (difíciles de recortar)
  g.translate(w / 2, h / 2); g.rotate(-Math.PI / 9);
  const lw = Math.max(w, h) * 0.24, lh = lw * (light.height / light.width), sx = lw * 1.75, sy = lh * 4.6, R = Math.hypot(w, h) / 2;
  let row = 0;
  for (let y = -R; y < R; y += sy, row++) for (let x = -R + (row % 2 ? sx / 2 : 0); x < R; x += sx) mark(g, light, dark, x, y, lw, 0.09, 0.15);
  g.restore();
  // 2) logo firme abajo a la derecha, justo encima de la franja con los datos del diseño
  g.save(); const bw = Math.max(w, h) * 0.2, bh = bw * (light.height / light.width), m = Math.round(Math.min(w, h) * 0.035);
  g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = Math.round(bw * 0.05);
  g.globalAlpha = 0.95; g.drawImage(light, w - bw - m, h - Math.round(h * 0.11) * 1.55 - bh, bw, bh);
  g.restore();
}
