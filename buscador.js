/*
  BUSCADOR DEL SITIO
  ------------------
  Una lupa discreta en el encabezado abre un panel con una sola barra (también con «/» o Ctrl+K).
  Busca en spas Jacuzzi y PW (nombre, medidas, capacidad, litros, chorros), en el TEXTO de las fichas técnicas y en las secciones del sitio.
  Entiende cosas como «spa para 6 personas», «más de 1000 litros» o «cromoterapia», tolera tildes y errores de tipeo.
  Los datos (search-data.js, generado por tools/build_search.py) se cargan solo la primera vez que se abre.
*/
(function () {
  'use strict';
  var SRC = (document.currentScript && document.currentScript.src) || '', VER = (SRC.match(/[?&]v=([^&]+)/) || [])[1] || '';
  var lang = function () { return window.AQ_LANG === 'en' ? 'en' : 'es'; };
  var tr = function (es, en) { return lang() === 'en' ? en : es; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  // ---------- texto: se compara sin tildes ni mayúsculas (la longitud no cambia, así los resaltados caen en su sitio) ----------
  var fold = function (s) { return String(s || '').replace(/[^\u0000-\u007f]/g, function (c) { return (c.normalize('NFD')[0] || c); }).toLowerCase(); };
  var tokensOf = function (s) { return (fold(s).match(/[a-z0-9]+/g) || []); };
  var SYN = { jacusi: 'jacuzzi', jacuzi: 'jacuzzi', jakuzzi: 'jacuzzi', yacuzzi: 'jacuzzi', yacusi: 'jacuzzi', jacuzzy: 'jacuzzi', inflarojo: 'infrarrojo', inflarojos: 'infrarrojos', infrarojo: 'infrarrojo', infrarojos: 'infrarrojos', infrarrojas: 'infrarrojos', alberca: 'piscina', piscinas: 'piscina', pileta: 'piscina', tina: 'spa', bañera: 'spa', banera: 'spa', premier: 'premier', cromoterapia: 'cromoterapia', ozono: 'ozono', sauna: 'sauna', saunas: 'sauna' };
  var lev = function (a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], cur = [], i, j, m = a.length, n = b.length;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i; var best = cur[0];
      for (j = 1; j <= n; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < best) best = cur[j]; }
      if (best > max) return max + 1;
      var t = prev; prev = cur; cur = t;
    }
    return prev[n];
  };

  var DATA = null, DOCS = [], VOCAB = null, loading = null;
  function load() {
    if (DATA) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = '/search-data.js' + (VER ? '?v=' + VER : '');
      s.onload = function () { DATA = window.AQ_SEARCH; build(); res(); }; s.onerror = function () { loading = null; rej(); };
      document.head.appendChild(s);
    });
    return loading;
  }
  var num = function (s) { var m = /(\d[\d.,]*)/.exec(String(s || '')); return m ? parseFloat(m[1].replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.')) : null; };
  function build() {
    VOCAB = new Map();
    var add = function (set, field, t) { if (!set[t]) set[t] = 0; set[t] |= field; VOCAB.set(t, (VOCAB.get(t) || 0) + 1); };
    DOCS = DATA.products.map(function (p) {
      var st = p.stats || {}, cap = /(\d+)(?:\s*-\s*(\d+))?/.exec(st.capacidad || '');
      var d = { kind: 'p', p: p, tok: {}, name: fold(p.name + ' ' + p.sub + ' ' + p.ref), people: cap ? [+cap[1], +(cap[2] || cap[1])] : null, liters: num(st.volumen), jets: num(st.chorros) };
      var brand = p.k === 'spas' ? 'jacuzzi' : 'pw premier wellness';
      tokensOf(p.name + ' ' + p.sub + ' ' + p.ref + ' ' + brand).forEach(function (t) { add(d.tok, 1, t); });
      tokensOf(Object.keys(st).map(function (k) { return st[k]; }).join(' ') + ' ' + p.desc + ' spa ficha tecnica pdf descargar').forEach(function (t) { add(d.tok, 2, t); });
      tokensOf(p.text).forEach(function (t) { add(d.tok, 4, t); });
      d.ftext = fold(p.text);
      return d;
    });
    DATA.pages.forEach(function (g) {
      var d = { kind: 'g', g: g, tok: {}, name: fold(g.t[0] + ' ' + g.t[1]) };
      tokensOf(g.t.join(' ')).forEach(function (t) { add(d.tok, 1, t); });
      tokensOf(g.k).forEach(function (t) { add(d.tok, 2, t); });
      DOCS.push(d);
    });
  }

  // ---------- la consulta: medidas («6 personas», «más de 1000 litros», «40 chorros») y palabras ----------
  function parse(q) {
    var f = fold(q), filters = {}, rest = f;
    var take = function (re, fn) { rest = rest.replace(re, function () { fn.apply(null, arguments); return ' '; }); };
    var cmpOf = function (w) { return /(mas de|mayor|sobre|over|more than|>)/.test(w || '') ? 'gt' : /(menos de|hasta|menor|maximo|under|less than|up to|<)/.test(w || '') ? 'lt' : 'eq'; };
    take(/(mas de|mayor a|menos de|hasta|over|more than|under|less than|up to|[<>])?\s*(\d[\d.,]*)\s*(?:-|a|o|y|to)?\s*(\d[\d.,]*)?\s*(personas|persona|pers|adultos|plazas|people|persons|seats)\b/, function (m, w, a, b) { var lo = parseFloat(a), hi = b ? parseFloat(b) : lo; filters.people = { c: b ? 'rg' : cmpOf(w), lo: lo, hi: hi }; });
    take(/(mas de|mayor a|menos de|hasta|over|more than|under|less than|up to|[<>])?\s*(\d[\d.,]*)\s*(litros|litro|lts|lt|liters|litres|l)\b/, function (m, w, a) { filters.liters = { c: cmpOf(w), v: num(a) }; });
    take(/(mas de|mayor a|menos de|hasta|over|more than|under|less than|up to|[<>])?\s*(\d+)\s*(chorros|chorro|jets|hidrojets)\b/, function (m, w, a) { filters.jets = { c: cmpOf(w), v: parseFloat(a) }; });
    var words = (rest.match(/[a-z0-9]+/g) || []).map(function (t) { return SYN[t] || t; }).filter(function (t) { return !/^(de|del|la|el|los|las|un|una|para|con|sin|en|y|o|a|que|por|the|for|with|of|and|an)$/.test(t) && !/^(mas|menos|hasta)$/.test(t); });
    return { words: words, filters: filters };
  }
  function pass(d, F) {
    if (d.kind !== 'p') return !(F.people || F.liters || F.jets);
    if (F.people) { if (!d.people) return false; var a = F.people, p = d.people; if (a.c === 'eq' && !(a.lo >= p[0] && a.lo <= p[1])) return false; if (a.c === 'gt' && !(p[1] > a.lo)) return false; if (a.c === 'lt' && !(p[0] < a.lo)) return false; if (a.c === 'rg' && !(p[0] <= a.hi && p[1] >= a.lo)) return false; }
    if (F.liters) { if (d.liters == null) return false; var l = F.liters; if (l.c === 'gt' && !(d.liters > l.v)) return false; if (l.c === 'lt' && !(d.liters <= l.v)) return false; if (l.c === 'eq' && Math.abs(d.liters - l.v) > l.v * 0.15) return false; }
    if (F.jets) { if (d.jets == null) return false; var j = F.jets; if (j.c === 'gt' && !(d.jets > j.v)) return false; if (j.c === 'lt' && !(d.jets <= j.v)) return false; if (j.c === 'eq' && Math.abs(d.jets - j.v) > 3) return false; }
    return true;
  }
  // palabras del vocabulario que valen para lo escrito: igual, empieza igual o se parece (errores de tipeo)
  var expandCache = {};
  function expand(t) {
    if (expandCache[t]) return expandCache[t];
    var out = [], max = t.length >= 8 ? 2 : t.length >= 4 ? 1 : 0;
    VOCAB.forEach(function (c, v) { if (v === t || (t.length >= 3 && v.indexOf(t) === 0) || (max && lev(t, v, max) <= max)) out.push(v); });
    return (expandCache[t] = out);
  }
  var matchRanges = function (text, terms) {
    var ranges = [], i;
    terms.forEach(function (t) { var from = 0; while ((i = text.indexOf(t, from)) >= 0 && ranges.length < 40) { ranges.push([i, i + t.length]); from = i + t.length; } });
    return ranges.sort(function (a, b) { return a[0] - b[0]; });
  };
  function search(q) {
    var P = parse(q), has = Object.keys(P.filters).length, scored = [], partial = false;
    var ex = P.words.map(function (w) { return expand(w); });
    var run = function (strict) {
      scored = [];
      DOCS.forEach(function (d) {
        if (!pass(d, P.filters)) return;
        if (!P.words.length) { if (has && d.kind === 'p') scored.push({ d: d, s: 1, terms: [] }); return; }
        var s = 0, hit = 0, terms = [];
        ex.forEach(function (list) {
          var best = 0;
          list.forEach(function (v) { var m = d.tok[v]; if (m) { var sc = (m & 1 ? 10 : 0) + (m & 2 ? 4 : 0) + (m & 4 ? 1 : 0); if (sc > best) best = sc; terms.push(v); } });
          if (best) { hit++; s += best; }
        });
        if (strict ? hit === P.words.length : hit > 0) scored.push({ d: d, s: s + (d.name.indexOf(P.words[0]) === 0 ? 6 : 0), terms: terms, hit: hit });
      });
    };
    run(true);
    if (!scored.length && P.words.length > 1) { run(false); partial = scored.length > 0; }
    scored.sort(function (a, b) { return b.s - a.s || (a.d.kind === 'p' ? 0 : 1) - (b.d.kind === 'p' ? 0 : 1); });
    return { list: scored, partial: partial, P: P };
  }
  // fragmento de la ficha donde aparece lo buscado, con lo buscado resaltado
  function snippet(d, terms) {
    if (!d.ftext || !terms.length) return '';
    var uniq = terms.filter(function (t, i) { return terms.indexOf(t) === i; }), ranges = matchRanges(d.ftext, uniq);
    if (!ranges.length) return '';
    var a = Math.max(0, ranges[0][0] - 55), b = Math.min(d.ftext.length, ranges[0][0] + 95), raw = d.p.text, out = '', pos = a;
    ranges.filter(function (r) { return r[0] >= a && r[1] <= b; }).forEach(function (r) { out += esc(raw.slice(pos, r[0])) + '<mark>' + esc(raw.slice(r[0], r[1])) + '</mark>'; pos = r[1]; });
    out += esc(raw.slice(pos, b));
    return (a > 0 ? '… ' : '') + out + (b < d.ftext.length ? ' …' : '');
  }

  // ---------- panel ----------
  var root, input, list, count, active = -1, items = [], lastFocus = null, built = false;
  var ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
  var ARROW = '<svg width="14" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 5h14M10 1l4 4-4 4"/></svg>';
  var DL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 20h14"/></svg>';

  function ensurePanel() {
    if (built) return; built = true;
    root = document.createElement('div'); root.id = 'aq-search'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-hidden', 'true'); root.setAttribute('aria-label', tr('Buscar en el sitio', 'Search the site'));
    root.innerHTML = '<div class="aqs-back" data-aqs-close></div><div class="aqs-box" role="search"><div class="aqs-bar"><span class="aqs-ic">' + ICON + '</span><input type="search" class="aqs-in" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="aqs-x" data-aqs-close aria-label="' + tr('Cerrar', 'Close') + '">Esc</button></div><div class="aqs-list" role="listbox"></div><p class="aqs-foot"></p></div>';
    document.body.appendChild(root);
    input = root.querySelector('.aqs-in'); list = root.querySelector('.aqs-list'); count = root.querySelector('.aqs-foot');
    input.addEventListener('input', function () { render(input.value); });
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-aqs-close]')) { close(); return; }
      var chip = e.target.closest('[data-aqs-q]'); if (chip) { input.value = chip.getAttribute('data-aqs-q'); render(input.value); input.focus(); return; }
      if (e.target.closest('[data-aqs-wa]')) { var t = tr('Hola, busqué «' + input.value + '» en su página y no encontré lo que necesito. ¿Me pueden ayudar?', 'Hi, I searched “' + input.value + '” on your site and could not find what I need. Can you help me?'); close(); if (window.AQAdvisors) window.AQAdvisors.open({ text: t }); return; }
      if (e.target.closest('[data-aqs-pdf]')) return;       // la descarga de la ficha se hace sola
      var it = e.target.closest('[data-aqs-i]'); if (it) go(items[+it.getAttribute('data-aqs-i')]);
    });
    root.addEventListener('mousemove', function (e) { var it = e.target.closest('[data-aqs-i]'); if (it) setActive(+it.getAttribute('data-aqs-i'), true); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(Math.min(items.length - 1, active + 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(0, active - 1)); }
      else if (e.key === 'Enter') { e.preventDefault(); if (items[active]) go(items[active]); else if (items[0]) go(items[0]); }
      else if (e.key === 'Tab') { e.preventDefault(); input.focus(); }
    });
  }
  function setActive(i, noScroll) {
    active = i;
    list.querySelectorAll('[data-aqs-i]').forEach(function (el) { var on = +el.getAttribute('data-aqs-i') === i; el.classList.toggle('on', on); el.setAttribute('aria-selected', on); if (on && !noScroll) el.scrollIntoView({ block: 'nearest' }); });
  }
  var CHIPS = [['Spa para 6 personas', 'Spa for 6 people'], ['Más de 1000 litros', 'Over 1000 liters'], ['Cromoterapia', 'Chromotherapy'], ['Infrarrojos', 'Infrared'], ['Fichas técnicas', 'Technical sheets'], ['Diseña tu piscina', 'Design your pool']];
  var statsLine = function (st) { return [st.capacidad, st.medidas, st.volumen, st.chorros ? st.chorros + ' ' + tr('chorros', 'jets') : ''].filter(Boolean).map(esc).join(' <i>·</i> '); };

  function render(q) {
    q = (q || '').trim(); items = []; active = -1;
    if (!q) {
      list.innerHTML = '<div class="aqs-empty"><p>' + tr('Busca un spa, una medida o un tema de las fichas técnicas', 'Look for a spa, a size or a topic from the technical sheets') + '</p><div class="aqs-chips">' + CHIPS.map(function (c) { return '<button type="button" data-aqs-q="' + esc(tr(c[0], c[1])) + '">' + esc(tr(c[0], c[1])) + '</button>'; }).join('') + '</div></div>';
      count.textContent = tr('Escribe «6 personas», «más de 1000 litros» o «ozono». Navega con las flechas y Enter.', 'Type “6 people”, “over 1000 liters” or “ozone”. Use the arrow keys and Enter.'); return;
    }
    if (!DATA) { list.innerHTML = '<div class="aqs-empty"><p>' + tr('Cargando…', 'Loading…') + '</p></div>'; return; }
    var r = search(q), prods = r.list.filter(function (x) { return x.d.kind === 'p'; }).slice(0, 8), pgs = r.list.filter(function (x) { return x.d.kind === 'g'; }).slice(0, 4), html = '';
    if (!prods.length && !pgs.length) {
      list.innerHTML = '<div class="aqs-empty"><p>' + tr('No encontramos nada para', 'We found nothing for') + ' «' + esc(q) + '».</p><p class="aqs-sub">' + tr('Prueba con otra palabra, o escríbenos y un asesor te ayuda.', 'Try another word, or write to us and an advisor will help.') + '</p><button type="button" class="aqs-wa" data-aqs-wa>' + tr('Preguntar a un asesor', 'Ask an advisor') + ' ' + ARROW + '</button></div>';
      count.textContent = ''; return;
    }
    if (r.partial) html += '<p class="aqs-note">' + tr('Resultados parciales: coinciden con alguna de tus palabras.', 'Partial results: they match some of your words.') + '</p>';
    if (prods.length) {
      html += '<p class="aqs-h">' + tr('Spas y fichas técnicas', 'Spas and technical sheets') + '</p>';
      prods.forEach(function (x) {
        var p = x.d.p, i = items.length, sn = snippet(x.d, x.terms.filter(function (t) { return x.d.tok[t] === 4 && x.d.ftext.indexOf(t) >= 0; }));   // solo si lo buscado está únicamente en el texto de la ficha
        items.push({ type: 'p', p: p });
        html += '<div class="aqs-row" role="option" data-aqs-i="' + i + '"><span class="aqs-th"><img src="/' + esc(p.img) + '" alt="" loading="lazy"></span><span class="aqs-tx"><b>' + esc(p.name) + '</b><em>' + (p.k === 'spas' ? esc(p.sub) : 'Spas PW · ' + esc(p.ref)) + '</em><small>' + statsLine(p.stats) + '</small>' + (sn ? '<span class="aqs-sn">' + tr('En la ficha: ', 'In the sheet: ') + sn + '</span>' : '') + '</span><span class="aqs-go">' + (p.pdf ? '<a href="' + esc(p.pdf) + '" download="' + esc(p.pdfName) + '" class="aqs-pdf" data-aqs-pdf title="' + tr('Descargar ficha técnica (PDF)', 'Download technical sheet (PDF)') + '">' + DL + '<span>PDF</span></a>' : '') + ARROW + '</span></div>';
      });
    }
    if (pgs.length) {
      html += '<p class="aqs-h">' + tr('Secciones y herramientas', 'Sections and tools') + '</p>';
      pgs.forEach(function (x) { var i = items.length; items.push({ type: 'g', g: x.d.g }); html += '<div class="aqs-row aqs-pg" role="option" data-aqs-i="' + i + '"><span class="aqs-tx"><b>' + esc(x.d.g.t[lang() === 'en' ? 1 : 0]) + '</b></span><span class="aqs-go">' + ARROW + '</span></div>'; });
    }
    list.innerHTML = html; setActive(0, true);
    count.textContent = items.length + ' ' + (items.length === 1 ? tr('resultado', 'result') : tr('resultados', 'results'));
  }

  function go(it) {
    if (!it) return;
    close(true);
    if (it.type === 'p') {
      var p = it.p;
      if (window.AQCatalog && window.AQCatalog.openProduct) window.AQCatalog.openProduct(p.k, p.id);
      else location.href = '/?catalogo=' + p.k + '&producto=' + encodeURIComponent(p.id);
      return;
    }
    var g = it.g;
    if (g.tool === 'pool' && document.querySelector('[data-open-configurator]')) { document.querySelector('[data-open-configurator]').click(); return; }
    if (g.tool === 'sauna' && document.querySelector('[data-open-sauna]')) { document.querySelector('[data-open-sauna]').click(); return; }
    if (g.cat && window.AQCatalog) { window.AQCatalog.open(g.cat); return; }
    location.href = g.u;
  }

  function open() {
    ensurePanel();
    lastFocus = document.activeElement;
    root.classList.add('open'); root.setAttribute('aria-hidden', 'false'); document.documentElement.classList.add('aqs-open');
    input.placeholder = tr('Buscar spas, medidas, fichas técnicas…', 'Search spas, sizes, technical sheets…');
    root.querySelector('.aqs-x').setAttribute('aria-label', tr('Cerrar', 'Close'));
    render(input.value);
    setTimeout(function () { input.focus(); input.select(); }, 30);
    load().then(function () { render(input.value); }, function () { list.innerHTML = '<div class="aqs-empty"><p>' + tr('No se pudo cargar el buscador. Revisa tu conexión e inténtalo de nuevo.', 'The search could not load. Check your connection and try again.') + '</p></div>'; });
  }
  function close(silent) {
    if (!root || !root.classList.contains('open')) return;
    root.classList.remove('open'); root.setAttribute('aria-hidden', 'true'); document.documentElement.classList.remove('aqs-open');
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  // ---------- la lupa del encabezado ----------
  function mount() {
    var host = document.getElementById('lang-toggle');
    if (!host || document.getElementById('search-btn')) return;
    var b = document.createElement('button');
    b.id = 'search-btn'; b.type = 'button'; b.setAttribute('aria-haspopup', 'dialog');
    b.className = 'theme-btn flex-shrink-0 w-11 h-11 rounded-full border border-sky/60 text-sky hover:bg-sky hover:text-ink transition-colors duration-300 flex items-center justify-center';
    b.innerHTML = ICON;
    var label = function () { b.setAttribute('aria-label', tr('Buscar en el sitio', 'Search the site')); b.title = tr('Buscar', 'Search') + ' ( / )'; };
    label(); document.addEventListener('aq:lang', label);
    b.addEventListener('click', open);
    host.parentNode.insertBefore(b, host);
  }
  document.addEventListener('keydown', function (e) {
    var typing = /^(input|textarea|select)$/i.test((e.target && e.target.tagName) || '') || (e.target && e.target.isContentEditable);
    if (root && root.classList.contains('open')) { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); } return; }
    if ((e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K'))) {
      if (document.documentElement.classList.contains('modal-open')) return;       // no se abre encima de otra ventana
      e.preventDefault(); open();
    }
  }, true);
  window.AQSearch = { open: open, close: close };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
