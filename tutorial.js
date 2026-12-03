/*
  TUTORIALES EN VIDEO (ventana emergente)
  ---------------------------------------
  Un video corto y claro con los pasos y herramientas de cada módulo: simulador de piscinas y simulador de saunas.
  Se abre solo al cargar el módulo (una vez por visita; se puede marcar «No volver a mostrar») y siempre desde el botón «?».
  Se cierra con la X, con Esc o tocando afuera. Está hecho con capturas reales de los simuladores y animaciones (cursor, clics, deslizadores),
  así que cambia de idioma sin rehacer nada.
  Si algún día hay un video grabado (MP4), basta poner  video: 'videos/tutorial-piscina.mp4'  en el módulo correspondiente de TUTOS.
*/
(function () {
  'use strict';
  var lang = function () { return window.AQ_LANG === 'en' ? 'en' : 'es'; };
  var L = function (a) { return a[lang() === 'en' ? 1 : 0]; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  // ---------- piezas de las pantallas de muestra ----------
  var chips = function (l, on, k) { return '<div class="tt-row">' + l.map(function (x, i) { return '<span class="tt-chip' + (i === on ? ' on' : '') + '" data-act="chip" data-k="' + k + i + '">' + esc(L(x)) + '</span>'; }).join('') + '</div>'; };
  var sw = function (cols, on, k) { return '<div class="tt-row">' + cols.map(function (c, i) { return '<span class="tt-sw' + (i === on ? ' on' : '') + '" data-act="chip" data-k="' + k + i + '" style="background:' + c + '"></span>'; }).join('') + '</div>'; };
  var tog = function (l, on, k) { return '<div class="tt-tog' + (on ? ' on' : '') + '" data-act="tog" data-k="' + k + '"><span>' + esc(L(l)) + '</span><i></i></div>'; };
  var slider = function (l, v, from, to, tv, k) { return '<div class="tt-sl" data-act="slider" data-k="' + k + '" data-from="' + from + '" data-to="' + to + '" data-tv="' + esc(tv) + '" style="--p:' + from + '%"><div class="tt-sl-h"><span>' + esc(L(l)) + '</span><b>' + esc(v) + '</b></div><div class="tt-sl-t"><u></u><s></s></div></div>'; };
  var btn = function (l, k, primary) { return '<span class="tt-btn' + (primary ? ' p' : '') + '" data-act="btn" data-k="' + k + '">' + esc(L(l)) + '</span>'; };
  var h = function (a) { return '<p class="tt-ph">' + esc(L(a)) + '</p>'; };
  var panel = function (title, body) { return '<div class="tt-panel"><p class="tt-pt">' + esc(L(title)) + '</p>' + body + '</div>'; };
  var hot = function (x, y, k) { return '<span class="tt-hot" data-act="btn" data-k="' + k + '" style="left:' + x + '%;top:' + y + '%"><svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="padding:28%;box-sizing:border-box"><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.2-.9-1.6-.9-2.7 0-1 .8-1.7 1.9-1.7H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3z"/><circle cx="7.6" cy="11" r="1" fill="currentColor"/><circle cx="10.4" cy="7.4" r="1" fill="currentColor"/><circle cx="14.8" cy="7.6" r="1" fill="currentColor"/></svg></span>'; };
  var photo = function (src, extra) { return '<img class="tt-ph-img" src="' + src + '" alt="" ' + (extra || '') + '>'; };

  var BLUES = ['#8e9091', '#e9e7e1', '#4d5560', '#1b4f8f', '#2f8fa8', '#c9b79a'];
  var WOODS = ['#dbbb84', '#c48e5e', '#e6cf9f', '#8d6139', '#7a4d32', '#6b4a3a'];
  var JZ = '/img/spas/', PW = '/img/spaspw/';

  // ---------- los tutoriales ----------
  var TUTOS = {
    pool: {
      name: ['Cómo diseñar tu piscina', 'How to design your pool'],
      scenes: [
        { imgs: ['/img/tutorial/pool-1a.webp', '/img/tutorial/pool-1b.webp'], z: [1.0, 1.05], title: ['Elige un estilo', 'Pick a style'], text: ['Empieza con un estilo ya armado: Moderna, Sin Fin, Mediterránea, Resort o Natural. Después lo ajustas a tu gusto.', 'Start with a ready-made style: Modern, Infinity, Mediterranean, Resort or Natural. Then adjust it your way.'],
          panel: panel(['Elige un estilo para empezar', 'Pick a style to start'], chips([['Moderna', 'Modern'], ['Sin Fin', 'Infinity'], ['Mediterránea', 'Mediterranean']], 0, 'a') + chips([['Resort', 'Resort'], ['Natural', 'Natural']], -1, 'b')), go: '[data-k="b1"]' },
        { imgs: ['/img/tutorial/pool-2a.webp', '/img/tutorial/pool-2b.webp', '/img/tutorial/pool-2c.webp'], z: [1.0, 1.05], title: ['Forma y medidas', 'Shape and size'], text: ['Rectangular, en L, redondeada u orgánica. Mueve los deslizadores: la piscina cambia al instante, hasta 30 × 16 m.', 'Rectangular, L-shaped, rounded or organic. Move the sliders: the pool changes instantly, up to 30 × 16 m.'],
          panel: panel(['Forma y medidas', 'Shape and size'], chips([['Rectangular', 'Rectangular'], ['En L', 'L-shape'], ['Redonda', 'Rounded']], 0, 'a') + slider(['Largo', 'Length'], '9 m', 40, 62, '11 m', 'l') + slider(['Ancho', 'Width'], '4 m', 25, 48, '6 m', 'w')), go: '[data-k="a1"]', go2: '[data-k="l"]' },
        { imgs: ['/img/tutorial/pool-3a.webp', '/img/tutorial/pool-3b.webp', '/img/tutorial/pool-3c.webp'], z: [1.0, 1.06], title: ['Revestimiento por partes', 'Finish, part by part'], text: ['Elige la parte (piso, paredes, escalera o spa), luego el material y el color. Cada parte puede llevar un acabado distinto, o «Igual en todo».', 'Pick the part (floor, walls, steps or spa), then the material and the color. Each part can have its own finish, or “Same everywhere”.'],
          panel: panel(['Revestimiento interior', 'Interior finish'], h(['1 · ¿Qué parte?', '1 · Which part?']) + chips([['Piso', 'Floor'], ['Paredes', 'Walls']], 0, 'p') + chips([['Escalera', 'Steps'], ['Spa', 'Spa']], -1, 'q') + h(['2 · Material', '2 · Material']) + chips([['Membrana', 'Membrane'], ['Mosaico', 'Mosaic'], ['Porcelanato', 'Porcelain']], 2, 'm') + h(['3 · Color', '3 · Color']) + sw(BLUES, -1, 's')), go: '[data-k="m1"]', go2: '[data-k="s3"]' },
        { imgs: ['/img/tutorial/pool-h1.webp', '/img/tutorial/pool-h2.webp', '/img/tutorial/pool-h3.webp'], z: [1.0, 1.05], title: ['Cambios rápidos con un toque', 'Quick changes with one tap'], text: ['Toca el ícono de paleta sobre la terraza, las paredes de la piscina o las de un spa: el panel se abre justo en esa parte para cambiar su acabado.', 'Tap the palette icon on the deck, the pool walls or a spa’s walls: the panel opens right on that part so you can change its finish.'],
          overlay: hot(25.6, 55.5, 'h1') + hot(51.8, 49.8, 'h2'), go: '[data-k="h1"]', go2: '[data-k="h2"]' },
        { imgs: ['/img/tutorial/pool-4a.webp', '/img/tutorial/pool-4b.webp', '/img/tutorial/pool-4c.webp'], z: [1.0, 1.05], title: ['Borde, terraza y Sin Fin', 'Edge, deck and infinity'], text: ['Activa el borde Sin Fin con su rejilla en 12 colores, y elige el piso de tu terraza.', 'Turn on the infinity edge with its grating in 12 colors, and pick your deck floor.'],
          panel: panel(['Borde y terraza', 'Edge and deck'], tog(['Borde Sin Fin', 'Infinity edge'], false, 'i') + tog(['Rejilla desbordante', 'Overflow grating'], false, 'g') + h(['Terraza', 'Deck']) + sw(['#b48b5c', '#5d4533', '#dccdb3', '#a6a6a2'], 1, 'd')), go: '[data-k="i"]', go2: '[data-k="g"]' },
        { imgs: ['/img/tutorial/pool-5a.webp', '/img/tutorial/pool-5b.webp', '/img/tutorial/pool-5c.webp'], z: [1.0, 1.05], title: ['Extras que se mueven', 'Movable extras'], text: ['Agrega spa, playa solar, escalera (tan ancha como el lado donde la pongas), cuello de cisne y cascada. Arrástralos en la vista 3D, también entre piscinas, y gira tumbonas o saunas con ↺ ↻.', 'Add a spa, sun shelf, steps (as wide as the side you place them on), swan spout and waterfall. Drag them in the 3D view, even between pools, and rotate loungers or saunas with ↺ ↻.'],
          panel: panel(['Extras', 'Extras'], tog(['Spa adosado', 'Attached spa'], false, 'a') + tog(['Cuello de cisne', 'Swan spout'], false, 'b') + tog(['Playa solar', 'Sun shelf'], false, 'c')), go: '[data-k="a"]', go2: '[data-k="b"]' },
        { imgs: ['/img/tutorial/pool-6a.webp', '/img/tutorial/pool-6b.webp'], z: [1.0, 1.05], title: ['Agua, luz y noche', 'Water, light and night'], text: ['Elige el color del agua y las luces, y míralo de día, al atardecer o de noche, desde todos los ángulos.', 'Pick the water color and lights, and view it by day, at dusk or at night, from every angle.'],
          panel: panel(['Agua y luz', 'Water and light'], chips([['Cristalina', 'Crystal'], ['Turquesa', 'Turquoise'], ['Esmeralda', 'Emerald']], 0, 'a') + tog(['Vista de noche', 'Night view'], false, 'n')), go: '[data-k="n"]' },
        { imgs: ['/img/tutorial/pool-7.webp'], z: [1.0, 1.05], title: ['Tu diseño, listo', 'Your design, ready'], text: ['Descarga la imagen, copia el enlace para compartirlo o pide tu cotización por WhatsApp con el diseño ya incluido.', 'Download the image, copy the link to share it or request your quote on WhatsApp with the design included.'],
          panel: panel(['Tu diseño', 'Your design'], btn(['Pedir cotización por WhatsApp', 'Request a quote on WhatsApp'], 'q', true) + btn(['Descargar imagen', 'Download image'], 'd') + btn(['Copiar enlace', 'Copy link'], 'c')), go: '[data-k="q"]' }
      ]
    },
    sauna: {
      name: ['Cómo diseñar tu sauna', 'How to design your sauna'],
      scenes: [
        { imgs: ['/img/tutorial/sauna-1a.webp', '/img/tutorial/sauna-1b.webp'], z: [1.3, 1.45], title: ['Elige un estilo', 'Pick a style'], text: ['Compacta, Familiar, Premium o Infrarrojos: cuatro puntos de partida que puedes cambiar por completo.', 'Compact, Family, Premium or Infrared: four starting points you can fully change.'],
          panel: panel(['Elige un estilo para empezar', 'Pick a style to start'], chips([['Compacta', 'Compact'], ['Familiar', 'Family']], 0, 'a') + chips([['Premium', 'Premium'], ['Infrarrojos', 'Infrared']], -1, 'b')), go: '[data-k="b0"]' },
        { imgs: ['/img/tutorial/sauna-2a.webp', '/img/tutorial/sauna-2b.webp', '/img/tutorial/sauna-2c.webp'], z: [1.3, 1.45], title: ['Medidas', 'Size'], text: ['Define ancho, fondo y alto, hasta 8 × 8 m. La capacidad y la potencia sugerida se calculan solas.', 'Set width, depth and height, up to 8 × 8 m. Capacity and suggested power are calculated for you.'],
          panel: panel(['Espacio', 'Space'], slider(['Ancho', 'Width'], '2,3 m', 30, 52, '3,0 m', 'w') + slider(['Fondo', 'Depth'], '2,0 m', 28, 42, '2,4 m', 'd') + slider(['Alto', 'Height'], '2,2 m', 35, 40, '2,3 m', 'h')), go: '[data-k="w"]', go2: '[data-k="d"]' },
        { imgs: ['/img/tutorial/sauna-3a.webp', '/img/tutorial/sauna-3b.webp', '/img/tutorial/sauna-3c.webp'], z: [1.15, 1.3], title: ['Bancas y puerta', 'Benches and door'], text: ['Bancas al fondo, en L, en U o laterales. Con frente de vidrio, la puerta va siempre en una esquina.', 'Benches at the back, L, U or on the sides. With a glass front the door always sits in a corner.'],
          panel: panel(['Bancas y puerta', 'Benches and door'], chips([['Al fondo', 'Back'], ['En L', 'L-shape'], ['En U', 'U-shape']], 1, 'a') + h(['Puerta y vidrio', 'Door and glass']) + chips([['Solo puerta', 'Door'], ['Con vidrio', 'Glass panel'], ['Vidrio completo', 'Full glass']], 1, 'b')), go: '[data-k="a2"]', go2: '[data-k="b2"]' },
        { imgs: ['/img/tutorial/sauna-4a.webp', '/img/tutorial/sauna-4b.webp'], z: [1.0, 1.06], title: ['Maderas', 'Woods'], text: ['Prueba cada madera en paredes, techo, bancas y exterior. El interior y el exterior pueden ser distintos.', 'Try each wood on walls, ceiling, benches and exterior. Inside and outside can differ.'],
          panel: panel(['Maderas', 'Woods'], chips([['Interior', 'Interior'], ['Paredes', 'Walls'], ['Bancas', 'Benches']], 0, 'a') + sw(WOODS, 0, 's')), go: '[data-k="s5"]' },
        { imgs: ['/img/tutorial/sauna-5a.webp', '/img/tutorial/sauna-5b.webp'], z: [1.3, 1.4], title: ['Calor, infrarrojos y luz', 'Heat, infrared and light'], text: ['Estufa eléctrica, de leña o mural, y tres modelos de infrarrojos: carbono, cerámicos o espectro completo.', 'Electric, wood or wall heater, and three infrared models: carbon, ceramic or full spectrum.'],
          panel: panel(['Calefacción e iluminación', 'Heating and lighting'], h(['Infrarrojos', 'Infrared']) + chips([['Sin', 'None'], ['Carbono', 'Carbon']], 0, 'a') + chips([['Cerámicos', 'Ceramic'], ['Espectro completo', 'Full spectrum']], -1, 'b')), go: '[data-k="b1"]' },
        { imgs: ['/img/tutorial/sauna-6a.webp', '/img/tutorial/sauna-6b.webp'], z: [1.3, 1.36], title: ['Mueve los objetos', 'Move the objects'], text: ['Arrastra la estufa, el cubo, la toalla, el termo-higrómetro y los infrarrojos. Se acomodan solos sobre el piso, las bancas o las paredes. Toca la estufa, el cubo o la toalla para girarlos con ↺ ↻.', 'Drag the heater, bucket, towel, thermo-hygrometer and infrared units. They settle on the floor, benches or walls by themselves. Tap the heater, bucket or towel to rotate them with ↺ ↻.'],
          drag: { from: [34, 58], to: [49, 61] } },
        { imgs: ['/img/tutorial/sauna-7.webp'], z: [1.3, 1.45], title: ['Tu sauna, lista', 'Your sauna, ready'], text: ['Descarga la imagen, guarda el diseño para usarlo dentro de tu piscina o pide tu cotización por WhatsApp.', 'Download the image, save the design to use it in your pool or request your quote on WhatsApp.'],
          panel: panel(['Tu diseño', 'Your design'], btn(['Pedir cotización de esta sauna', 'Request a quote for this sauna'], 'q', true) + btn(['Descargar imagen', 'Download image'], 'd') + btn(['Guardar para mi piscina', 'Save for my pool'], 'c')), go: '[data-k="c"]' }
      ]
    }
  };

  // ---------- música ambiental generada en el navegador (sin archivos de audio ni derechos de terceros) ----------
  var MKEY = 'aq-tuto-music';
  var musicWanted = function () { try { return localStorage.getItem(MKEY) !== '0'; } catch (e) { return true; } };
  var Music = (function () {
    var ctx = null, master = null, bus = null, timers = [], voices = [], step = 0, vol = 0.2;
    var CH = [[48, 55, 59, 64], [45, 52, 59, 64], [41, 48, 57, 64], [43, 50, 59, 62]];   // Do mayor 7 · La menor 7 · Fa mayor 7 · Sol 6
    var BELLS = [72, 74, 76, 79, 81, 84];
    var hz = function (n) { return 440 * Math.pow(2, (n - 69) / 12); };
    function reverb(c) {
      var len = Math.floor(c.sampleRate * 3.2), buf = c.createBuffer(2, len, c.sampleRate);
      for (var ch = 0; ch < 2; ch++) { var d = buf.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      var cv = c.createConvolver(); cv.buffer = buf; return cv;
    }
    function chord() {
      var c = ctx, t = c.currentTime, notes = CH[step++ % CH.length], grp = [];
      notes.forEach(function (n, k) {
        [[-5, 'sine'], [5, 'triangle']].forEach(function (d) {
          var o = c.createOscillator(), g = c.createGain();
          o.type = d[1]; o.frequency.value = hz(n); o.detune.value = d[0] + k;
          g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(d[1] === 'sine' ? 0.1 : 0.035, t + 2.4);
          g.gain.setValueAtTime(d[1] === 'sine' ? 0.1 : 0.035, t + 5.2); g.gain.linearRampToValueAtTime(0.0001, t + 9);
          o.connect(g); g.connect(bus); o.start(t); o.stop(t + 9.2); grp.push(o);
        });
      });
      voices = grp;
    }
    function bell() {
      var c = ctx, t = c.currentTime + 0.05, n = BELLS[Math.floor(Math.random() * BELLS.length)], o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = hz(n);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.07, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
      o.connect(g); g.connect(bus); o.start(t); o.stop(t + 3.6);
    }
    function build() {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = 0.4;
      var rv = reverb(ctx), wet = ctx.createGain(); wet.gain.value = 0.55; bus = ctx.createGain(); bus.gain.value = 1;
      bus.connect(lp); lp.connect(master); lp.connect(rv); rv.connect(wet); wet.connect(master); master.connect(ctx.destination);
      chord(); timers.push(setInterval(chord, 6500));
      var loop = function () { bell(); timers.push(setTimeout(loop, 2200 + Math.random() * 3200)); }; timers.push(setTimeout(loop, 2500));
      return true;
    }
    return {
      on: function () {
        try {
          if (!ctx && !build()) return false;
          var go = function () { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(vol, ctx.currentTime + 2.2); };
          if (ctx.state === 'suspended') { var p = ctx.resume(); if (p && p.then) p.then(go, function () {}); } else go();
          return true;
        } catch (e) { return false; }
      },
      pause: function () { try { if (ctx && ctx.state === 'running') ctx.suspend(); } catch (e) {} },
      running: function () { return !!ctx && ctx.state === 'running'; },
      fade: function () { try { if (ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.5); } } catch (e) {} },
      stop: function () {
        timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = [];
        var c = ctx; ctx = null; master = null; bus = null; voices = [];
        if (c) setTimeout(function () { try { c.close(); } catch (e) {} }, 700);
      }
    };
  })();
  var MUTE_ON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a8 8 0 010 11"/></svg>';
  var MUTE_OFF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';
  function musicIcon() {
    if (!root) return; var b = root.querySelector('[data-tt-mu]'); if (!b) return;
    var on = st.music; b.innerHTML = on ? MUTE_ON : MUTE_OFF; b.classList.toggle('off', !on);
    var l = lang() === 'en' ? (on ? 'Mute music' : 'Play music') : (on ? 'Silenciar la música' : 'Activar la música'); b.setAttribute('aria-label', l); b.title = l;
  }
  function setMusic(on, remember) {
    st.music = on; musicIcon();
    if (on) Music.on(); else Music.fade();
    if (remember) { try { if (on) localStorage.removeItem(MKEY); else localStorage.setItem(MKEY, '0'); } catch (e) {} }
  }

  // ---------- el reproductor ----------
  var root = null, st = null, shownThisPage = {};
  var KEY = function (id) { return 'aq-tuto-off-' + id; };
  var off = function (id) { try { return localStorage.getItem(KEY(id)) === '1'; } catch (e) { return false; } };
  var CUR = '<svg class="tt-cur" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 8-6.2 1.6L9.6 19z" fill="#fff" stroke="#0f2a3d" stroke-width="1.3" stroke-linejoin="round"/></svg>';

  function sceneHTML(s) {
    var base = s.mock ? '<div class="tt-mock">' + s.mock() + '</div>' : '<div class="tt-imgwrap">' + [].concat(s.imgs || s.img).map(function (u, k) { return '<img class="tt-img' + (k ? ' tt-lay' : '') + '" src="' + u + '" alt="" style="object-position:' + (s.pos || '50% 50%') + '">'; }).join('') + '</div>' + (s.panel || '') + (s.overlay || '');
    return base + CUR + '<i class="tt-rip"></i>';
  }
  function open(id, auto) {
    var T = TUTOS[id]; if (!T) return;
    close(true);
    st = { id: id, T: T, i: 0, t: 0, playing: true, timers: [], iv: null, music: musicWanted() };
    root = document.createElement('div'); root.id = 'aq-tuto'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', L(T.name));
    root.innerHTML = '<div class="tt-back" data-tt-close></div><div class="tt-box"><button type="button" class="tt-x" data-tt-close aria-label="' + (lang() === 'en' ? 'Close' : 'Cerrar') + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="tt-stage" data-stage></div>' +
      '<div class="tt-info"><div class="tt-cap"><span class="tt-n" data-n></span><div><p class="tt-t" data-t></p><p class="tt-d" data-d></p></div></div>' +
      '<div class="tt-ctrl"><button type="button" class="tt-pp" data-tt-pp aria-label="Pausa"></button><div class="tt-segs" data-segs></div><button type="button" class="tt-pp" data-tt-mu></button><button type="button" class="tt-nav" data-tt-prev aria-label="‹">‹</button><button type="button" class="tt-nav" data-tt-next aria-label="›">›</button></div>' +
      '<div class="tt-foot"><label class="tt-chk"><input type="checkbox" data-tt-off> <span>' + (lang() === 'en' ? 'Don’t show this again' : 'No volver a mostrar') + '</span></label><button type="button" class="tt-skip" data-tt-close>' + (lang() === 'en' ? 'Skip' : 'Saltar') + '</button></div></div></div>';
    document.body.appendChild(root); document.documentElement.classList.add('tt-open');
    st.last = document.activeElement;
    root.querySelector('[data-tt-off]').checked = off(id);
    var segs = root.querySelector('[data-segs]'); segs.innerHTML = T.scenes.map(function (s, i) { return '<button type="button" class="tt-seg" data-tt-go="' + i + '" aria-label="' + (i + 1) + '"><i></i></button>'; }).join('');
    root.addEventListener('click', onClick);
    root.querySelector('[data-tt-off]').addEventListener('change', function (e) { try { if (e.target.checked) localStorage.setItem(KEY(id), '1'); else localStorage.removeItem(KEY(id)); } catch (er) {} });
    show(0);
    st.iv = setInterval(tick, 50);
    musicIcon(); if (st.music) Music.on();
    setTimeout(function () { var b = root && root.querySelector('.tt-x'); if (b) b.focus({ preventScroll: true }); }, 60);
  }
  function onClick(e) {
    if (e.target.closest('[data-tt-close]')) { close(); return; }
    if (e.target.closest('[data-tt-mu]')) { setMusic(!st.music, true); return; }
    if (st.music && !Music.running()) Music.on();   // si el navegador esperaba un clic para permitir el sonido
    if (e.target.closest('[data-tt-pp]')) { toggle(); return; }
    if (e.target.closest('[data-tt-prev]')) { show(Math.max(0, st.i - 1)); return; }
    if (e.target.closest('[data-tt-next]')) { next(); return; }
    var g = e.target.closest('[data-tt-go]'); if (g) show(+g.getAttribute('data-tt-go'));
  }
  function toggle() { st.playing = !st.playing; root.classList.toggle('paused', !st.playing); ppIcon(); }
  function ppIcon() { var b = root.querySelector('[data-tt-pp]'); b.innerHTML = st.playing ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>'; b.setAttribute('aria-label', st.playing ? 'Pausa' : 'Play'); }
  function next() { if (st.i >= st.T.scenes.length - 1) show(0); else show(st.i + 1); }
  var DUR = 5200;
  function tick() { if (!st || !st.playing) return; st.t += 50; runEvents(); if (st.t >= DUR) next(); }

  // ---------- una escena: imagen, cursor, clic y cambio de estado ----------
  function pos(el, stage) { var a = el.getBoundingClientRect(), b = stage.getBoundingClientRect(); return [a.left - b.left + a.width / 2, a.top - b.top + a.height / 2]; }
  function cursorTo(x, y, ms) { var c = root.querySelector('.tt-cur'); if (!c) return; c.style.transitionDuration = (ms || 800) + 'ms'; c.style.transform = 'translate(' + x + 'px,' + y + 'px)'; c.classList.add('on'); }
  function ripple(x, y) { var r = root.querySelector('.tt-rip'); if (!r) return; r.style.left = x + 'px'; r.style.top = y + 'px'; r.classList.remove('go'); void r.offsetWidth; r.classList.add('go'); }
  function actOn(el) {
    var a = el.getAttribute('data-act');
    if (a === 'chip') { var sib = el.parentNode.children; for (var i = 0; i < sib.length; i++) sib[i].classList.remove('on'); el.classList.add('on'); }
    else if (a === 'tog') el.classList.toggle('on');
    else if (a === 'slider') { el.style.setProperty('--p', el.getAttribute('data-to') + '%'); var b = el.querySelector('b'); if (b) b.textContent = el.getAttribute('data-tv'); }
    else if (a === 'btn') el.classList.add('hit');
    if (st.cur.filter) root.querySelector('.tt-mock').classList.add('filtered');
  }
  // muestra la imagen n de la escena (el resultado del clic) fundiéndola sobre la anterior
  function layer(n) { var l = root && root.querySelectorAll('.tt-lay'); if (l && l[n - 1]) l[n - 1].classList.add('on'); }
  function target(sel) { var stage = root.querySelector('[data-stage]'), el = stage.querySelector(sel); return el && el.offsetParent ? { el: el, p: pos(el, stage) } : null; }
  function sliderPoint(el, stage) { var t = el.querySelector('.tt-sl-t').getBoundingClientRect(), b = stage.getBoundingClientRect(), pct = +el.getAttribute('data-to'); return [t.left - b.left + t.width * pct / 100, t.top - b.top + t.height / 2]; }
  function runEvents() {
    var s = st.cur, stage = root.querySelector('[data-stage]'), t = st.t, ev = st.ev, tg;
    if (s.drag) {
      var w = stage.clientWidth, hh = stage.clientHeight;
      if (t >= 500 && !ev.a) { ev.a = 1; cursorTo(w * s.drag.from[0] / 100 - 6, hh * s.drag.from[1] / 100 - 4, 700); }
      if (t >= 1500 && !ev.b) { ev.b = 1; root.querySelector('.tt-cur').classList.add('grab'); ripple(w * s.drag.from[0] / 100, hh * s.drag.from[1] / 100); }
      if (t >= 1900 && !ev.c) { ev.c = 1; cursorTo(w * s.drag.to[0] / 100 - 6, hh * s.drag.to[1] / 100 - 4, 1300); }
      if (t >= 3500 && !ev.d) { ev.d = 1; root.querySelector('.tt-cur').classList.remove('grab'); ripple(w * s.drag.to[0] / 100, hh * s.drag.to[1] / 100); }
      if (t >= 3400 && !ev.e) { ev.e = 1; layer(1); }
      return;
    }
    if (s.type && !ev.ty) { ev.ty = 1; var el = stage.querySelector('.tt-type'), txt = el ? el.getAttribute('data-text') : '', k = 0; if (el) { var iv = setInterval(function () { if (!st || st.cur !== s) { clearInterval(iv); return; } if (st.playing) { k++; el.textContent = txt.slice(0, k); } if (k >= txt.length) clearInterval(iv); }, 90); st.timers.push(iv); } }
    if (s.reveal && t >= 900 && !ev.rv) { ev.rv = 1; stage.querySelectorAll('.tt-table div').forEach(function (r, i) { setTimeout(function () { r.classList.add('show'); }, i * 450); }); }
    [[s.go, 'go'], [s.go2, 'go2']].forEach(function (g, n) {
      if (!g[0]) return;
      var t0 = 600 + n * 1900;
      if (t >= t0 && !ev[g[1] + 'm']) { ev[g[1] + 'm'] = 1; tg = target(g[0]); if (tg) { var pt = tg.p; if (tg.el.getAttribute('data-act') === 'slider') pt = sliderPoint(tg.el, stage); cursorTo(pt[0], pt[1], 800); ev[g[1] + 'p'] = pt; ev[g[1] + 'e'] = tg.el; } }
      if (t >= t0 + 1000 && !ev[g[1] + 'c'] && ev[g[1] + 'e']) { ev[g[1] + 'c'] = 1; ripple(ev[g[1] + 'p'][0], ev[g[1] + 'p'][1]); actOn(ev[g[1] + 'e']); layer(n + 1); }
    });
  }
  function show(i) {
    var T = st.T, s = T.scenes[i]; st.i = i; st.cur = s; st.t = 0; st.ev = {};
    st.timers.forEach(clearInterval); st.timers = [];
    var stage = root.querySelector('[data-stage]'); stage.innerHTML = sceneHTML(s);
    var imgsEl = stage.querySelectorAll('.tt-img');
    if (imgsEl.length) { imgsEl.forEach(function (img) { img.style.transition = 'none'; img.style.transform = 'scale(' + s.z[0] + ')'; }); void stage.offsetWidth; imgsEl.forEach(function (img) { img.style.transition = 'transform ' + (DUR + 400) + 'ms linear, opacity 1.1s ease'; img.style.transform = 'scale(' + s.z[1] + ')'; }); }
    var cur = stage.querySelector('.tt-cur'); if (cur) { cur.style.transitionDuration = '0ms'; cur.style.transform = 'translate(' + (stage.clientWidth * 0.82) + 'px,' + (stage.clientHeight * 0.92) + 'px)'; }
    stage.classList.remove('in'); void stage.offsetWidth; stage.classList.add('in');
    root.querySelector('[data-n]').textContent = (i + 1) + '/' + T.scenes.length; root.querySelector('[data-t]').textContent = L(s.title); root.querySelector('[data-d]').textContent = L(s.text);
    root.querySelectorAll('.tt-seg').forEach(function (b, k) { b.classList.toggle('done', k < i); b.classList.toggle('now', k === i); var f = b.querySelector('i'); f.style.transition = 'none'; f.style.width = k < i ? '100%' : '0'; if (k === i) { void f.offsetWidth; f.style.transition = 'width ' + DUR + 'ms linear'; f.style.width = '100%'; } });
    ppIcon();
  }
  function close(silent) {
    if (!root) return;
    if (st) { clearInterval(st.iv); st.timers.forEach(clearInterval); }
    Music.fade(); Music.stop();
    var last = st && st.last; root.remove(); root = null; st = null; document.documentElement.classList.remove('tt-open');
    if (!silent && last && last.focus) try { last.focus({ preventScroll: true }); } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () { if (!root || !st) return; if (document.hidden) Music.pause(); else if (st.music) Music.on(); });
  // Esc cierra solo el tutorial (en captura, antes que el simulador o el catálogo)
  window.addEventListener('keydown', function (e) {
    if (!root) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
    else if (e.key === ' ' && !/^(button|input)$/i.test(e.target.tagName)) { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(Math.max(0, st.i - 1)); }
  }, true);

  window.AQTuto = {
    open: function (id) { open(id, false); },
    close: close,
    // al cargar un módulo: una vez por visita, salvo que la persona haya marcado «No volver a mostrar»
    maybeShow: function (id) { if (shownThisPage[id] || off(id) || root) return; shownThisPage[id] = true; open(id, true); }
  };
})();
