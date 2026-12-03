// Opciones del configurador (colores y acabados de EJEMPLO, propios de AquaBruma).
// Cuando haya productos reales de los proveedores, se reemplazan los colores por sus texturas.
export const T = (o) => (typeof o === 'string' ? o : (window.AQ_LANG === 'en' ? o.en : o.es));

export const SHAPES = [
  { id: 'rect',    es: 'Rectangular',  en: 'Rectangular' },
  { id: 'rounded', es: 'Esquinas suaves', en: 'Soft corners' },
  { id: 'L',       es: 'En L',          en: 'L-shaped' },
  { id: 'organic', es: 'Orgánica',      en: 'Organic' }
];

// Revestimiento interior. type define el patrón; colors son los tonos disponibles.
import { REVIGLASS } from './reviglass.js';
import { RENOLIT } from './renolit.js';
import { PORCELANATO, PORCELANATO_FAMS } from './porcelanato.js';

const ROLL_NOTE = { es: 'Membrana Renolit Alkorplan en rollos de 1,60 a 2,10 m de ancho y de 20 a 25 m de largo. Espesor de 1,5 mm para uso general y de 1,8 a 2,0 mm en líneas premium, texturizadas o comerciales.', en: 'Renolit Alkorplan membrane in rolls 1.60 to 2.10 m wide and 20 to 25 m long. 1.5 mm thick for general use and 1.8 to 2.0 mm for premium, textured or commercial lines.' };
const renolitColors = (groups) => RENOLIT.filter((m) => groups.includes(m.group)).map((m) => ({ id: m.id, es: m.name, en: m.name, c: m.c, fam: m.group, thick: m.thick, thumb: `/img/texturas/renolit/${m.id}-t.jpg`, ...(m.kind === 'img' ? { img: `/img/texturas/renolit/${m.id}.jpg`, size: m.size } : {}) }));

export const MOSAIC_FAMS = [
  { id: 'Azul', es: 'Azul', en: 'Blue' }, { id: 'Verde', es: 'Verde', en: 'Green' }, { id: 'Blanco', es: 'Blanco', en: 'White' }, { id: 'Gris', es: 'Gris', en: 'Grey' },
  { id: 'Negro', es: 'Negro', en: 'Black' }, { id: 'Marron', es: 'Marrón', en: 'Brown' }, { id: 'Rosa', es: 'Rosa', en: 'Pink' }
];

export const FINISH_TYPES = [
  { id: 'membrana', es: 'Membrana lisa', en: 'Smooth membrane', note: ROLL_NOTE,
    groups: [{ id: '2000', es: 'Serie 2000', en: '2000 series' }, { id: 'Extreme', es: 'Extreme', en: 'Extreme' }],
    colors: renolitColors(['2000', 'Extreme']) },
  { id: 'impresa', es: 'Membrana con diseño', en: 'Patterned membrane', note: ROLL_NOTE,
    groups: [{ id: 'Ceramics', es: 'Ceramics', en: 'Ceramics' }, { id: 'Touch', es: 'Touch', en: 'Touch' }, { id: 'Ejemplo', es: 'Diseños de ejemplo', en: 'Sample designs' }],
    colors: [
      ...renolitColors(['Ceramics', 'Touch']),
      { id: 'franjas-azul', es: 'Franjas azules', en: 'Blue stripes', c: '#1f6ea8', pattern: 'stripes', fam: 'Ejemplo' },
      { id: 'franjas-gris', es: 'Franjas grises', en: 'Grey stripes', c: '#59707d', pattern: 'stripes', fam: 'Ejemplo' }
    ] },
  { id: 'mosaico', es: 'Mosaico vítreo', en: 'Glass mosaic', groups: MOSAIC_FAMS, note: { es: 'Mosaico vítreo Reviglass, en paños de 33,5 × 33,5 cm. Vidrio en piezas pequeñas, con brillo y profundidad.', en: 'Reviglass glass mosaic in 33.5 × 33.5 cm sheets. Small glass pieces with shine and depth.' },
    colors: REVIGLASS.map((m) => ({ id: m.id, es: m.name, en: m.name, c: m.c, fam: m.fam, size: m.size, img: `/img/texturas/reviglass/${m.id}.jpg`, thumb: `/img/texturas/reviglass/${m.id}-t.jpg` })) },
  { id: 'porcelanato', es: 'Porcelanato', en: 'Porcelain tile', groups: PORCELANATO_FAMS.map((f) => ({ id: f, es: f, en: f })), note: { es: 'Porcelánicos de formato grande y juntas finas; fáciles de limpiar. Colecciones Urban, Marble, Travis, Cronos, Materia, Selene, Petra, Zarci, Arizona, Ordesa, Rodeno y Ocean.', en: 'Large-format porcelain tiles with fine joints; easy to clean. Urban, Marble, Travis, Cronos, Materia, Selene, Petra, Zarci, Arizona, Ordesa, Rodeno and Ocean collections.' },
    colors: PORCELANATO.map((m) => ({ id: m.id, es: m.name, en: m.name, c: m.c, fam: m.fam, img: `/img/texturas/porcelanato/${m.id}.jpg`, thumb: `/img/texturas/porcelanato/${m.id}-t.jpg` })) },
  { id: 'piedra', es: 'Piedra natural', en: 'Natural stone', note: { es: 'Carácter natural, textura única en cada pieza.', en: 'Natural character, a unique texture in every piece.' },
    colors: [
      { id: 'bali', es: 'Piedra Bali', en: 'Bali stone', c: '#8e8f86' },
      { id: 'lava', es: 'Lava stone', en: 'Lava stone', c: '#4a4a4b' },
      { id: 'arenisca', es: 'Arenisca', en: 'Sandstone', c: '#c7a883' }
    ] }
];

export const COPINGS = [
  { id: 'blanco', es: 'Blanco', en: 'White', c: '#ecebe6' },
  { id: 'arena', es: 'Arena', en: 'Sand', c: '#d8c9a8' },
  { id: 'gris', es: 'Gris', en: 'Grey', c: '#8f9396' },
  { id: 'piedra', es: 'Piedra', en: 'Stone', c: '#a49d90', pattern: 'stone' },
  { id: 'ninguno', es: 'Sin borde', en: 'No coping', c: null }
];

// acabados de la rejilla desbordante y su borde (muestras enviadas por el cliente)
export const GRATE_COLORS = [
  { id: 'urban-blanco', es: 'Urban Blanco', en: 'Urban Blanco', c: '#efece8', thumb: '/img/texturas/rejilla/urban-blanco.jpg', img: '/img/texturas/rejilla/urban-blanco.jpg' },
  { id: 'urban-gris', es: 'Urban Gris', en: 'Urban Gris', c: '#c5c4ba', thumb: '/img/texturas/rejilla/urban-gris.jpg', img: '/img/texturas/rejilla/urban-gris.jpg' },
  { id: 'urban-beige', es: 'Urban Beige', en: 'Urban Beige', c: '#d2b69a', thumb: '/img/texturas/rejilla/urban-beige.jpg', img: '/img/texturas/rejilla/urban-beige.jpg' },
  { id: 'urban-grafito', es: 'Urban Grafito', en: 'Urban Grafito', c: '#7f8886', thumb: '/img/texturas/rejilla/urban-grafito.jpg', img: '/img/texturas/rejilla/urban-grafito.jpg' },
  { id: 'petra-crema', es: 'Petra Crema', en: 'Petra Crema', c: '#dccec4', thumb: '/img/texturas/rejilla/petra-crema.jpg', img: '/img/texturas/rejilla/petra-crema.jpg' },
  { id: 'petra-ocre', es: 'Petra Ocre', en: 'Petra Ocre', c: '#baaa8c', thumb: '/img/texturas/rejilla/petra-ocre.jpg', img: '/img/texturas/rejilla/petra-ocre.jpg' },
  { id: 'petra-beige', es: 'Petra Beige', en: 'Petra Beige', c: '#d7c9b7', thumb: '/img/texturas/rejilla/petra-beige.jpg', img: '/img/texturas/rejilla/petra-beige.jpg' },
  { id: 'petra-gris', es: 'Petra Gris', en: 'Petra Gris', c: '#cdc9c7', thumb: '/img/texturas/rejilla/petra-gris.jpg', img: '/img/texturas/rejilla/petra-gris.jpg' },
  { id: 'petra-antracita', es: 'Petra Antracita', en: 'Petra Antracita', c: '#6e6c6b', thumb: '/img/texturas/rejilla/petra-antracita.jpg', img: '/img/texturas/rejilla/petra-antracita.jpg' },
  { id: 'zarci', es: 'Zarci', en: 'Zarci', c: '#e5d3b9', thumb: '/img/texturas/rejilla/zarci.jpg', img: '/img/texturas/rejilla/zarci.jpg' },
  { id: 'selene-blanco', es: 'Selene Blanco', en: 'Selene Blanco', c: '#f8f1e6', thumb: '/img/texturas/rejilla/selene-blanco.jpg', img: '/img/texturas/rejilla/selene-blanco.jpg' },
  { id: 'selene-crema', es: 'Selene Crema', en: 'Selene Crema', c: '#eedfcb', thumb: '/img/texturas/rejilla/selene-crema.jpg', img: '/img/texturas/rejilla/selene-crema.jpg' }
];

export const DECKS = [
  { id: 'madera-clara', es: 'Madera clara', en: 'Light wood', c: '#b48b5c', pattern: 'wood' },
  { id: 'madera-oscura', es: 'Madera oscura', en: 'Dark wood', c: '#5d4533', pattern: 'wood' },
  { id: 'travertino', es: 'Travertino', en: 'Travertine', c: '#dccdb3', pattern: 'tiles' },
  { id: 'travertino-claro', es: 'Travertino blanco', en: 'White travertine', c: '#d8d0bc', pattern: 'tiles' },
  { id: 'porcelanato', es: 'Porcelanato gris', en: 'Grey porcelain', c: '#8e9091', pattern: 'tiles', img: '/img/texturas/porcelanato/cronos-gris.jpg', thumb: '/img/texturas/porcelanato/cronos-gris-t.jpg' },
  { id: 'concreto', es: 'Concreto pulido', en: 'Polished concrete', c: '#a6a6a2', pattern: 'concrete' },
  { id: 'porcelanato-beige', es: 'Porcelanato beige', en: 'Beige porcelain', c: '#d3bd9b', pattern: 'tiles', img: '/img/texturas/porcelanato/petra-beige.jpg', thumb: '/img/texturas/porcelanato/petra-beige-t.jpg' },
  { id: 'porcelanato-blanco', es: 'Porcelanato blanco', en: 'White porcelain', c: '#ece9e4', pattern: 'tiles', img: '/img/texturas/porcelanato/urban-blanco.jpg', thumb: '/img/texturas/porcelanato/urban-blanco-t.jpg' },
  { id: 'porcelanato-carrara', es: 'Mármol Carrara', en: 'Carrara marble', c: '#e9e9e8', pattern: 'tiles', img: '/img/texturas/porcelanato/marble-carrara-blanco.jpg', thumb: '/img/texturas/porcelanato/marble-carrara-blanco-t.jpg' },
  { id: 'porcelanato-arena', es: 'Porcelanato arena', en: 'Sand porcelain', c: '#d9cdb6', pattern: 'tiles', img: '/img/texturas/porcelanato/arizona-arena.jpg', thumb: '/img/texturas/porcelanato/arizona-arena-t.jpg' },
  { id: 'porcelanato-antracita', es: 'Porcelanato antracita', en: 'Anthracite porcelain', c: '#5a5e61', pattern: 'tiles', img: '/img/texturas/porcelanato/petra-antracita.jpg', thumb: '/img/texturas/porcelanato/petra-antracita-t.jpg' }
];

export const WATERS = [
  { id: 'cristalina', es: 'Cristalina', en: 'Crystal', shallow: '#86dcec', deep: '#1273a6', c: '#4fc3dc' },
  { id: 'turquesa', es: 'Turquesa', en: 'Turquoise', shallow: '#62d8cc', deep: '#078a86', c: '#27c0b2' },
  { id: 'profunda', es: 'Azul profundo', en: 'Deep blue', shallow: '#64aae6', deep: '#0a3d86', c: '#2a72ba' },
  { id: 'esmeralda', es: 'Esmeralda', en: 'Emerald', shallow: '#78d2a2', deep: '#0c6c58', c: '#2fa57f' }
];

export const LIGHTS = [
  { id: 'off', es: 'Apagadas', en: 'Off', c: '#7b8794' },
  { id: 'calida', es: 'Blanco cálido', en: 'Warm white', c: '#ffd9a3', rgb: [1.0, 0.82, 0.58] },
  { id: 'azul', es: 'Azul', en: 'Blue', c: '#4aa8ff', rgb: [0.25, 0.62, 1.0] },
  { id: 'color', es: 'Color cambiante', en: 'Color shift', c: 'conic-gradient(#ff5d73,#ffd24a,#4ade80,#4aa8ff,#a78bfa,#ff5d73)', rgb: null }
];

export const ENVS = [
  { id: 'casa', es: 'Casa', en: 'House' },
  { id: 'mar', es: 'Mar', en: 'Sea' },
  { id: 'jardin', es: 'Jardín', en: 'Garden' },
  { id: 'montana', es: 'Montaña', en: 'Mountain' }
];

export const SPA_SHAPES = [
  { id: 'round', es: 'Redondo', en: 'Round' },
  { id: 'square', es: 'Cuadrado', en: 'Square' }
];
export const SPA_MOUNTS = [
  { id: 'raised', es: 'Elevado', en: 'Raised' },
  { id: 'builtin', es: 'Empotrado', en: 'Built-in' },
  { id: 'inside', es: 'En la piscina', en: 'In the pool' }
];

export const STAIR_ENDS = [
  { id: 'left', es: 'Extremo izquierdo', en: 'Left end' },
  { id: 'right', es: 'Extremo derecho', en: 'Right end' },
  { id: 'near', es: 'Lado largo, al frente', en: 'Long side, front' },
  { id: 'far', es: 'Lado largo, al fondo', en: 'Long side, back' }
];
export const STAIR_POS = [
  { id: 'start', es: 'Esquina', en: 'Corner' },
  { id: 'end', es: 'Esquina opuesta', en: 'Far corner' }
];

// Estilos de partida: un clic y todo el diseño cambia
export const PRESETS = [
  { id: 'moderna', es: 'Moderna', en: 'Modern', d: { es: 'Piscina oscura sobre terraza clara: contraste limpio y luz cálida.', en: 'A dark pool on a pale deck: clean contrast and warm light.' },
    sw: ['#4a4e52', '#d8d0bc', '#2a72ba'],
    s: { shape: 'rect', length: 10, width: 4, depth: 1.5, finish: ['porcelanato', 'petra-antracita'], coping: 'blanco', deck: 'travertino-claro', water: 'profunda', lights: 'calida', stairs: true, stairsSteps: 3, stairsWidth: 4, stairsEnd: 'left', stairsPos: 'start', spa: false, loungers: true, env: 'casa' } },
  { id: 'desbordante', es: 'Sin Fin', en: 'Infinity', d: { es: 'Fondo arena, agua turquesa y borde Sin Fin frente al mar, con playa y cascada.', en: 'Sand floor, turquoise water and an infinity edge facing the sea, with a sun shelf and spout.' },
    sw: ['#d9c7a1', '#d3bd9b', '#27c0b2'],
    s: { shape: 'rect', length: 10, width: 5, depth: 1.4, finish: ['membrana', '2000-sand'], coping: 'ninguno', deck: 'porcelanato-beige', water: 'turquesa', lights: 'calida', stairs: true, stairsSteps: 3, stairsWidth: 1.8, stairsEnd: 'left', stairsPos: 'start', spa: false, loungers: true, infinity: true, playa: true, cisne: true, env: 'mar' } },
  { id: 'mediterranea', es: 'Mediterránea', en: 'Mediterranean', d: { es: 'Mosaico azul zafiro, borde blanco y travertino claro.', en: 'Sapphire-blue mosaic, white coping and light travertine.' },
    sw: ['#1d5f94', '#ecebe6', '#d8d0bc'],
    s: { shape: 'rounded', length: 8, width: 4, depth: 1.5, finish: ['mosaico', 'pa-03-zafiro'], coping: 'blanco', deck: 'travertino-claro', water: 'cristalina', lights: 'calida', stairs: false, stairsSteps: 3, stairsWidth: 1.6, stairsEnd: 'left', stairsPos: 'start', spa: false, loungers: true, env: 'casa' } },
  { id: 'resort', es: 'Resort', en: 'Resort', d: { es: 'Piscina en L con spa adosado, mosaico verde Bali y borde de piedra.', en: 'L-shaped pool with attached spa, green Bali mosaic and stone coping.' },
    sw: ['#5b7a52', '#8e9091', '#2fa57f'],
    s: { shape: 'L', length: 11, width: 5.5, depth: 1.4, finish: ['mosaico', 'ka-07-bali-stone'], coping: 'piedra', deck: 'porcelanato', water: 'esmeralda', lights: 'calida', stairs: true, stairsSteps: 3, stairsWidth: 1.6, stairsEnd: 'left', stairsPos: 'start', spa: true, loungers: true, env: 'jardin' } },
  { id: 'natural', es: 'Natural', en: 'Natural', d: { es: 'Forma libre entre montañas, con fondo de arena y borde de piedra.', en: 'Free form among the mountains, with a sandy floor and stone coping.' },
    sw: ['#c8b88f', '#a49d90', '#27c0b2'],
    s: { shape: 'organic', length: 9, width: 5.5, depth: 1.4, finish: ['mosaico', 'pa-04-sandy-bali'], coping: 'piedra', deck: 'concreto', water: 'turquesa', lights: 'calida', stairs: false, stairsSteps: 3, stairsWidth: 1.6, stairsEnd: 'left', stairsPos: 'start', spa: false, loungers: true, env: 'montana' } }
];

// los estilos que no mencionan los detalles de agua los dejan apagados
PRESETS.forEach((p) => { p.s = { grate: false, infinity: false, playa: false, cisne: false, cascada: false, spaShape: 'round', spaMount: 'raised', ...p.s }; });

// el borde Sin Fin (el agua cae a un canal) existe en formas rectas y sin spa, en cualquier escenario
export const isInfinity = (s) => !!s.infinity && (s.shape === 'rect' || s.shape === 'L') && (!s.spa || (s.spas || [{ mount: s.spaMount }]).every((p) => p.mount === 'inside'));
export const hasStraightSides = (s) => s.shape !== 'organic';

export const DEFAULTS = () => {
  const p = PRESETS[0].s;
  return { preset: PRESETS[0].id, night: false, dusk: false, env: 'casa', pos: {}, playaLen: 16, playaAlto: 0, spaL: 2.3, spaW: 2.3, playas: null, annex: [], grateColor: 'petra-beige', spas: null, saunas: [], lamps: null, ...p, finish: [...p.finish], finishWalls: [...p.finish], finishStairs: [...p.finish], finishSpa: [...p.finish] };
};

// Normaliza un estado (por ejemplo, de un enlace antiguo) para que tenga todos los campos
const OLD_PORCELAIN = { cemento: 'cronos-gris', marmol: 'marble-carrara-blanco', beige: 'petra-beige', antracita: 'petra-antracita' };
const updatePair = (p) => (Array.isArray(p) && p[0] === 'porcelanato' && OLD_PORCELAIN[p[1]] ? ['porcelanato', OLD_PORCELAIN[p[1]]] : p);
export function normalize(st) {
  const d = DEFAULTS(), o = { ...d, ...(st || {}) };
  o.finish = [...(o.finish || d.finish)];
  delete o.mirror; // el borde espejo ya no existe (enlaces antiguos)
  o.finishWalls = [...(o.finishWalls || o.finish)];
  o.finishStairs = [...(o.finishStairs || o.finish)];
  o.finishSpa = [...(o.finishSpa || o.finishWalls || o.finish)];
  ['finish', 'finishWalls', 'finishStairs', 'finishSpa'].forEach((k) => { o[k] = updatePair(o[k]); });   // porcelánicos de enlaces antiguos
  if (o.stairsPos === 'center') o.stairsPos = 'start';   // la escalera ya no queda al centro: va a un extremo
  o.pos = { ...(o.pos || {}) };
  o.playas = Array.isArray(o.playas) && o.playas.length ? o.playas.slice(0, 4).map((p) => ({ ...p })) : null;
  o.annex = Array.isArray(o.annex) ? o.annex.slice(0, 3).map((a) => ({ ...a })) : [];
  o.spas = Array.isArray(o.spas) && o.spas.length ? o.spas.slice(0, 3).map((a) => ({ ...a })) : null;
  o.saunas = Array.isArray(o.saunas) ? o.saunas.filter((a) => a && a.design).slice(0, 2).map((a) => ({ ...a })) : [];
  o.lamps = Array.isArray(o.lamps) && o.lamps.length ? o.lamps.slice(0, 8).map((l) => ({ ...l })) : null;
  if (typeof o.stairs === 'string') { const full = o.stairs === 'full'; o.stairs = o.stairs !== 'none'; if (full) o.stairsWidth = o.width; }
  return o;
}

export function findFinish(state, part = 'floor') {
  const pair = part === 'walls' ? state.finishWalls : part === 'stairs' ? state.finishStairs : part === 'spa' ? state.finishSpa : state.finish;
  const f = pair || state.finish;
  const type = FINISH_TYPES.find((t) => t.id === f[0]) || FINISH_TYPES[0];
  const color = type.colors.find((c) => c.id === f[1]) || type.colors[0];
  return { type, color };
}
export const byId = (list, id) => list.find((x) => x.id === id) || list[0];
