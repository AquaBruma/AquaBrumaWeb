import { PoolScene, MAX_LAMPS, MAX_SHELVES, MAX_ANNEX, MAX_SPAS, MAX_SAUNAS } from './scene.js';
import { savedSaunas } from '../sauna/ui.js';
import { outline, polyArea, polyPerimeter } from './geometry.js';
import { applyWatermark } from '../watermark.js';
import { SHAPES, FINISH_TYPES, COPINGS, DECKS, GRATE_COLORS, WATERS, LIGHTS, STAIR_ENDS, STAIR_POS, SPA_SHAPES, SPA_MOUNTS, ENVS, PRESETS, DEFAULTS, normalize, T, byId, findFinish, isInfinity, hasStraightSides } from './catalog.js';

const lang = () => (window.AQ_LANG === 'en' ? 'en' : 'es');
const tr = (es, en) => (lang() === 'en' ? en : es);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const nf = (n, d = 0) => new Intl.NumberFormat(lang() === 'en' ? 'en-US' : 'es-CO', { maximumFractionDigits: d, minimumFractionDigits: d }).format(n);

const I = {
  close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  bulb: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a5.5 5.5 0 0 0-3.2 10c.5.4.8 1 .8 1.6v.9h4.8v-.9c0-.6.3-1.2.8-1.6A5.5 5.5 0 0 0 12 4z"/><path d="M9.6 19h4.8M10.6 21.5h2.8"/></svg>',
  sun: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  dusk: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 16a5 5 0 0 1 10 0"/><path d="M3 16h18M6 20h12M12 5v3M5 9l1.8 1.8M19 9l-1.8 1.8"/></svg>',
  moon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
  rotate: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',
  cam: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  link: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  wa: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.25 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.56.13-.17.25-.64.8-.79.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.53.12.17 1.73 2.64 4.2 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28z"/></svg>',
  arrow: '<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 5h14M10 1l4 4-4 4"/></svg>',
  back: '<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M15 5H1M6 1L2 5l4 4"/></svg>',
  expand: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
  shrink: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>',
  full: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  panel: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M14.5 4.5v15"/></svg>',
  drop: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 4 6 6.8 6 10.5a6 6 0 0 1-12 0C6 9.8 9 7 12 3z"/></svg>',
  dropoff: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 4 6 6.8 6 10.5a6 6 0 0 1-12 0C6 9.8 9 7 12 3z"/><path d="M3.5 3.5l17 17"/></svg>',
  reset: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>'
};
const SHAPE_ICON = {
  rect: '<svg viewBox="0 0 44 28"><rect x="4" y="5" width="36" height="18" rx="1.5"/></svg>',
  rounded: '<svg viewBox="0 0 44 28"><rect x="4" y="5" width="36" height="18" rx="7"/></svg>',
  L: '<svg viewBox="0 0 44 28"><path d="M4 5h36v10H27v8H4z"/></svg>',
  organic: '<svg viewBox="0 0 44 28"><path d="M5 12C6 5 14 4 20 7s11-4 17 0 4 10-1 14-9 0-14 1-16 3-17-4z"/></svg>'
};
const VIEWS = [
  { id: 'aerial', es: 'Vista aérea', en: 'Aerial view', ic: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/></svg>' },
  { id: 'front', es: 'Vista frontal', en: 'Front view', ic: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 17h18M5 17V9l7-4 7 4v8"/></svg>' },
  { id: 'top', es: 'Planta', en: 'Top view', ic: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><rect x="7" y="9" width="10" height="6" rx="1"/></svg>' },
  { id: 'water', es: 'A ras del agua', en: 'Water level', ic: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 13c2 0 2-2 4.5-2S10 13 12 13s2.5-2 4.5-2S19 13 21 13"/><path d="M3 18c2 0 2-2 4.5-2S10 18 12 18s2.5-2 4.5-2S19 18 21 18"/><circle cx="12" cy="6" r="2"/></svg>' },
  { id: 'house', es: 'Desde la terraza', en: 'From the terrace', ic: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M4 11l8-6 8 6v8H4z"/><path d="M10 19v-5h4v5"/></svg>' }
];
const STEPS = [
  { id: 'estilo', es: 'Estilo', en: 'Style' },
  { id: 'forma', es: 'Forma', en: 'Shape' },
  { id: 'acabado', es: 'Revestimiento', en: 'Finish' },
  { id: 'entorno', es: 'Borde y terraza', en: 'Coping & deck' },
  { id: 'agua', es: 'Agua y luz', en: 'Water & light' },
  { id: 'extras', es: 'Extras', en: 'Extras' },
  { id: 'resumen', es: 'Resumen', en: 'Summary' }
];

export class Configurator {
  constructor() {
    this.state = DEFAULTS(); this.target = 'all'; this.fam = 'all'; this.waterOn = true; this.step = 0; this.lamp = 0; this.shelf = 0; this.ax = 0; this.spaSel = 0; this.scene = null; this.rootEl = null; this.pending = false; this.openState = false; this.autoRotate = false; this.wide = false; this.noPanel = false;
    this.build();
  }

  // ---------- estructura ----------
  build() {
    const r = this.rootEl = document.createElement('div');
    r.id = 'cfg'; r.className = 'cfg'; r.setAttribute('role', 'dialog'); r.setAttribute('aria-modal', 'true'); r.setAttribute('aria-label', 'Configurador de piscinas'); r.setAttribute('aria-hidden', 'true');
    r.innerHTML = `
      <div class="cfg-stage">
        <div class="cfg-canvas" data-canvas></div>
        <div class="cfg-hots" data-hots></div>
        <div class="cfg-rot" data-rot hidden><button type="button" data-act="rotsel" data-val="-1" aria-label="Girar a la izquierda" title="Girar a la izquierda">↺</button><button type="button" data-act="rotsel" data-val="1" aria-label="Girar a la derecha" title="Girar a la derecha">↻</button></div>
        <div class="cfg-loading" data-loading><div class="cfg-drop"></div><p data-i>Preparando tu piscina…</p></div>
        <div class="cfg-top">
          <button type="button" class="cfg-btn cfg-back" data-act="close">${I.back}<span data-lbl="close">Volver</span></button>
          <p class="cfg-title"><span data-lbl="title">Diseña tu piscina</span></p>
          <div class="cfg-top-r"><button type="button" class="cfg-ico" data-act="tuto" aria-label="Tutorial" title="Tutorial"><span style="font-size:15px;line-height:1;font-weight:500">?</span></button><button type="button" class="cfg-ico" data-act="full" data-lbl-t="full">${I.full}</button><button type="button" class="cfg-ico" data-act="theme" aria-label="Fondo claro / oscuro" title="Fondo claro / oscuro">${I.bulb}</button><button type="button" class="cfg-ico" data-act="close" aria-label="Cerrar">${I.close}</button></div>
        </div>
        <div class="cfg-envs" data-envs role="group"></div>
        <div class="cfg-tools" data-tools role="toolbar"></div>
        <p class="cfg-hint" data-hint></p>
        <div class="cfg-fallback" data-fallback hidden></div>
      </div>
      <aside class="cfg-panel">
        <nav class="cfg-steps" data-steps aria-label="Pasos"></nav>
        <div class="cfg-body" data-body></div>
        <div class="cfg-foot" data-foot></div>
      </aside>`;
    document.body.appendChild(r);
    this.q = (s) => r.querySelector(s);
    r.addEventListener('click', (e) => this.onClick(e));
    r.addEventListener('input', (e) => this.onInput(e));
    document.addEventListener('keydown', (e) => { if (this.openState && (e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey && !/^(input|textarea|select)$/i.test((e.target.tagName || '')) && this.scene && this.canRotate(this.scene.selected)) { e.preventDefault(); this.rotateSelected(e.shiftKey ? -1 : 1); } }, true);
    document.addEventListener('keydown', (e) => { if (this.openState && e.key === 'Escape' && !document.querySelector('#advisor-modal[aria-hidden="false"]') && !document.querySelector('#cookie-modal[aria-hidden="false"]')) { e.stopImmediatePropagation(); this.close(); } }, true);
    const fsOk = document.fullscreenEnabled || document.webkitFullscreenEnabled;
    if (!fsOk) r.querySelector('[data-act="full"]').hidden = true;
    const onFs = () => { this.syncWide(); };
    document.addEventListener('fullscreenchange', onFs); document.addEventListener('webkitfullscreenchange', onFs);
    document.addEventListener('aq:lang', () => { if (this.openState) this.renderAll(); });
    document.addEventListener('visibilitychange', () => { if (!this.scene) return; if (document.hidden) this.scene.stop(); else if (this.openState) this.scene.start(); });
  }

  // ---------- abrir / cerrar ----------
  open(opts = {}) {
    if (opts.state) this.state = normalize(opts.state);
    this.lastFocus = document.activeElement;
    this.rootEl.classList.add('open'); this.rootEl.setAttribute('aria-hidden', 'false'); this.openState = true;
    document.documentElement.classList.add('modal-open', 'cfg-open');
    this.wide = false; this.noPanel = false; this.syncWide();
    this.renderAll();
    const done = () => { this.q('[data-loading]').classList.add('off'); this.showHint(); setTimeout(() => { if (this.openState && window.AQTuto) window.AQTuto.maybeShow('pool'); }, 500); };
    if (!this.scene) {
      setTimeout(() => {
        try {
          this.scene = new PoolScene(this.q('[data-canvas]'));
          this.scene.onInteract = () => this.hideHint();
          this.scene.onFrame = () => this.placeHots();
          this.scene.onSelect = () => this.placeRot();
          // al soltar un elemento arrastrado se guarda dónde quedó
          this.scene.onMove = (id, value) => {
            if (id.startsWith('lamp:')) { this.lamp = +id.slice(5); this.set({ lamps: value, _keepPreset: true }); }
            else if (id.startsWith('playa:')) { this.shelf = +id.slice(6); this.set({ playas: value, _keepPreset: true }); }
            else if (id.startsWith('annex:')) { this.ax = +id.slice(6); this.set({ annex: value, _keepPreset: true }); }
            else if (id.startsWith('spa:')) { this.spaSel = +id.slice(4); this.set({ spas: value, _keepPreset: true }); }
            else if (id.startsWith('sauna:')) this.set({ saunas: value, _keepPreset: true });
            else this.set({ pos: { ...this.state.pos, [id]: value }, _keepPreset: true });
          };
          this.scene.setTime(this.timeMode(), true);
          let first = false, loaded = false;
          const ready = () => { if (first && loaded) setTimeout(done, 450); };
          this.scene.onFirst = () => { first = true; ready(); };
          this.scene.onAssets = () => { loaded = true; ready(); };
          this.scene.update(this.state); this.scene.start(); this.updateStats(); this.renderLabels();
          setTimeout(done, 9000);
        } catch (err) { console.error(err); this.showFallback(); }
      }, 80);
    } else { this.scene.setTime(this.timeMode(), true); this.scene.update(this.state); this.scene.start(); this.updateStats(); done(); }
    setTimeout(() => { const c = this.q('.cfg-ico[data-act="close"]'); if (c) c.focus(); }, 80);
  }
  close() {
    this.exitFull();
    this.openState = false; this.rootEl.classList.remove('open'); this.rootEl.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('cfg-open');
    if (!document.querySelector('#catalog.open, #modal.open, #cookie-modal[aria-hidden="false"]')) document.documentElement.classList.remove('modal-open');
    if (this.scene) this.scene.stop();
    if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus({ preventScroll: true });
  }
  isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  exitFull() { if (this.isFull()) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} } }
  syncWide() {
    const full = this.isFull(), wide = false;
    this.rootEl.classList.toggle('wide', wide); this.rootEl.classList.toggle('no-panel', wide && this.noPanel);
    const set = (k, label, icon) => { const b = this.rootEl.querySelector(`[data-lbl-t="${k}"]`); if (!b) return; b.setAttribute('aria-label', label); b.title = label; if (icon !== undefined) b.innerHTML = icon; b.classList.toggle('on', k === 'wide' ? wide : k === 'full' ? full : wide && !this.noPanel); };
    set('wide', wide ? tr('Vista normal', 'Normal view') : tr('Ampliar la vista 3D', 'Enlarge the 3D view'), wide ? I.shrink : I.expand);
    set('full', full ? tr('Salir de pantalla completa', 'Exit full screen') : tr('Pantalla completa', 'Full screen'));
    set('panel', this.noPanel ? tr('Mostrar opciones', 'Show options') : tr('Ocultar opciones', 'Hide options'));
    if (this.scene) setTimeout(() => this.scene.resize(), 380);
  }
  toggleFull() {
    if (this.isFull()) { this.exitFull(); return; }
    const el = this.rootEl, f = el.requestFullscreen || el.webkitRequestFullscreen;
    if (f) { try { const r = f.call(el); if (r && r.catch) r.catch(() => {}); } catch (e) {} }
    this.syncWide();
  }
  showFallback() {
    const f = this.q('[data-fallback]'); this.q('[data-loading]').classList.add('off');
    f.hidden = false;
    f.innerHTML = `<div><h3>${tr('Tu navegador no pudo mostrar el 3D', 'Your browser could not show the 3D view')}</h3><p>${tr('Prueba abrir la página en Chrome, Edge o Safari actualizados, o habla con un asesor y te ayudamos a diseñarla.', 'Try opening the page in an up-to-date Chrome, Edge or Safari, or talk to an advisor and we will help you design it.')}</p><button type="button" class="cfg-btn cfg-primary" data-act="advisor">${I.wa}<span>${tr('Hablar con un asesor', 'Talk to an advisor')}</span></button></div>`;
  }

  // ---------- estado ----------
  set(patch, { rebuild = true, panel = true } = {}) {
    this.state = { ...this.state, ...patch };
    if (patch.preset === undefined && !patch._keepPreset) this.state.preset = null;
    delete this.state._keepPreset;
    const st = this.state;
    if (st.shape !== 'rect' && st.shape !== 'L') st.stairsWidth = Math.min(st.stairsWidth, Math.max(0.8, st.width - 0.1));
    if (rebuild && this.scene) { if (!this.pending) { this.pending = true; requestAnimationFrame(() => { this.pending = false; this.scene.update(this.state); if (this.state.stairs) this.syncRange('stairsWidth', false); }); } }
    this.updateStats();
    if (panel) this.renderBody();
    this.saveLocal();
  }
  metrics() {
    const s = this.state, pts = outline(s.shape, s.length, s.width), area = polyArea(pts), per = polyPerimeter(pts);
    const extra = s.annex || [];
    const more = extra.reduce((t, a) => t + (a.w || 2.4) * (a.l || 2.2), 0), water = extra.reduce((t, a) => t + (a.w || 2.4) * (a.l || 2.2) * Math.min(a.depth || 0.6, s.depth), 0);
    return { area: area + more, per, vol: (area * s.depth + water) * 0.93, surface: area + more + per * s.depth };
  }
  saveLocal() { try { sessionStorage.setItem('aq-cfg', JSON.stringify(this.state)); } catch (e) {} }
  encode() { try { return btoa(unescape(encodeURIComponent(JSON.stringify(this.state)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch (e) { return ''; } }
  link() { return `${location.origin}${location.pathname}?diseno=${this.encode()}`; }

  // ---------- eventos ----------
  posWithout(id) { const p = { ...(this.state.pos || {}) }; delete p[id]; return p; }
  onClick(e) {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act, v = el.dataset.val, s = this.state;
    switch (a) {
      case 'close': this.close(); break;
      case 'full': this.toggleFull(); break;
      case 'tuto': if (window.AQTuto) window.AQTuto.open('pool'); break;
      case 'theme': { const b = document.getElementById('theme-toggle'); if (b) b.click(); break; }
      case 'step': this.step = +v; this.renderAll(); this.q('[data-body]').scrollTop = 0; break;
      case 'next': this.step = Math.min(STEPS.length - 1, this.step + 1); this.renderAll(); this.q('[data-body]').scrollTop = 0; break;
      case 'prev': this.step = Math.max(0, this.step - 1); this.renderAll(); this.q('[data-body]').scrollTop = 0; break;
      case 'preset': { const p = PRESETS.find((x) => x.id === v); if (p) { this.target = 'all'; this.set({ ...p.s, finish: [...p.s.finish], finishWalls: [...p.s.finish], finishStairs: [...p.s.finish], finishSpa: [...p.s.finish], pos: {}, playaLen: 16, playaAlto: 0, spaL: 2.3, spaW: 2.3, playas: null, annex: s.annex || [], spas: null, saunas: s.saunas || [], lamps: null, preset: p.id }, { panel: true }); this.renderEnvs(); } break; }
      case 'shape': this.set({ shape: v }); break;
      case 'ftype': { this.fam = 'all'; const t = FINISH_TYPES.find((x) => x.id === v); this.set(this.finishPatch([t.id, t.colors[0].id])); break; }
      case 'fcolor': this.set(this.finishPatch([this.finishOf(this.target)[0], v])); break;
      case 'target': this.target = v; this.lastPart = v; this.renderBody(); break;
      case 'partsall': if (this.target === 'all') this.target = this.lastPart || 'floor'; else { this.lastPart = this.target; this.target = 'all'; } this.renderBody(); break;
      case 'fam': this.fam = v; this.renderBody(); break;
      case 'hot': this.hotEdit(v); break;
      case 'rotsel': this.rotateSelected(+v); break;
      case 'stairsmat': this.target = 'stairs'; this.step = STEPS.findIndex((x) => x.id === 'acabado'); this.renderAll(); this.q('[data-body]').scrollTop = 0; break;
      case 'sEnd': this.set({ stairsEnd: v, pos: this.posWithout('stairs') }); break;
      case 'sPos': this.set({ stairsPos: v, pos: this.posWithout('stairs') }); break;
      case 'spaShape': { const list = this.spasNow(); list[this.spaSel].shape = v; this.setSpas(list); break; }
      case 'spaMount': { const list = this.spasNow(), p = list[this.spaSel]; p.mount = v; delete p.x; delete p.z; delete p.s; delete p.c; this.setSpas(list); break; }
      case 'spasel': this.spaSel = +v; this.renderBody(); break;
      case 'spaSkin': { const list = this.spasNow(); list[this.spaSel].skin = v; this.setSpas(list); this.renderBody(); break; }
      case 'spaLight': { const list = this.spasNow(); list[this.spaSel].light = v; this.setSpas(list); this.renderBody(); break; }
      case 'spamat': this.target = 'spa'; this.step = STEPS.findIndex((x) => x.id === 'acabado'); this.renderAll(); this.q('[data-body]').scrollTop = 0; break;
      case 'spaadd': { const list = this.spasNow(); if (list.length < MAX_SPAS) { const base = list[this.spaSel]; list.push({ shape: base.shape, mount: base.mount, l: 2, w: 2 }); this.spaSel = list.length - 1; this.setSpas(list); } break; }
      case 'spadel': { const list = this.spasNow(); if (list.length > 1) { list.splice(this.spaSel, 1); this.spaSel = 0; this.setSpas(list); } break; }
      case 'saunaadd': { const d = savedSaunas().find((q) => q.id === v), list = (s.saunas || []).slice(); if (d && list.length < MAX_SAUNAS) { list.push({ name: d.name, design: d.design }); this.set({ saunas: list, _keepPreset: true }); } break; }
      case 'saunadel': { const list = (s.saunas || []).slice(); list.splice(+v, 1); this.set({ saunas: list, _keepPreset: true }); break; }
      case 'resetpos': this.set({ pos: {}, playaLen: 16, playas: null, _keepPreset: true }); break;
      case 'shelfsel': this.shelf = +v; this.renderBody(); break;
      case 'shelfadd': this.addShelf(); break;
      case 'shelfdel': { const list = this.shelvesNow(); if (list.length > 1) { list.splice(this.shelf, 1); this.shelf = 0; this.set({ playas: list, _keepPreset: true }); } break; }
      case 'axsel': this.ax = +v; this.renderBody(); break;
      case 'axadd': this.addAnnex(); break;
      case 'axdel': { const list = (s.annex || []).slice(); list.splice(this.ax, 1); this.ax = 0; this.set({ annex: list, _keepPreset: true }); break; }
      case 'axdiv': { const list = this.annexNow(); if (list[this.ax]) { list[this.ax].divider = list[this.ax].divider === false; this.set({ annex: list, _keepPreset: true }); } break; }
      case 'lampsel': this.lamp = +v; this.renderBody(); if (this.scene) this.scene.showLamp(this.lamp); break;
      case 'lampadd': this.addLamp(); break;
      case 'lampdel': { const list = this.lampsNow(); if (list.length > 1) { list.splice(this.lamp, 1); this.lamp = Math.max(0, this.lamp - 1); this.set({ lamps: list, _keepPreset: true }); } break; }
      case 'lampsame': { const list = this.lampsNow(), d = list[this.lamp].d; this.set({ lamps: list.map((l) => ({ ...l, d })), _keepPreset: true }); break; }
      case 'lampauto': this.lamp = 0; this.set({ lamps: null, _keepPreset: true }); break;
      case 'coping': this.set({ coping: v }); break;
      case 'grateColor': this.set({ grateColor: v }); break;
      case 'deck': this.set({ deck: v }); break;
      case 'water': this.set({ water: v }); break;
      case 'lights': this.set({ lights: v }); break;
      case 'dec': case 'inc': { const k = el.dataset.k, def = this.rangeDef(k); const nv = Math.min(def.max, Math.max(def.min, +(this.val(k) + (a === 'inc' ? def.step : -def.step)).toFixed(2))); this.setVal(k, nv); this.syncRange(k); break; }
      case 'view': this.scene && this.scene.setView(v); this.markView(v); break;
      case 'toggle':
        if (v === 'night') { this.set({ night: !s.night, dusk: false, _keepPreset: true }, { rebuild: false }); this.scene && this.scene.setTime(this.timeMode()); this.renderTools(); }
        else if (v === 'infinity') { this.set(isInfinity(s) ? { infinity: false } : { infinity: true, spa: s.spa && s.spaMount === 'inside' }); }
        else if (v === 'grate') this.set({ grate: !s.grate });
        else if (v === 'spa') this.set({ spa: !s.spa, infinity: !s.spa && s.spaMount !== 'inside' ? false : s.infinity });
        else this.set({ [v]: !s[v] });
        break;
      case 'time': { const mode = this.timeMode() === 'day' ? 'dusk' : this.timeMode() === 'dusk' ? 'night' : 'day'; this.set({ night: mode === 'night', dusk: mode === 'dusk', _keepPreset: true }, { rebuild: false }); this.scene && this.scene.setTime(mode); this.renderTools(); break; }
      case 'env': this.set({ env: v, _keepPreset: true }); this.renderEnvs(); break;
      case 'water-toggle': this.waterOn = !this.waterOn; if (this.scene) this.scene.setWater(this.waterOn); this.renderTools(); if (STEPS[this.step].id === 'agua') this.renderBody(); break;
      case 'rotate': this.autoRotate = !this.autoRotate; if (this.scene) this.scene.controls.autoRotate = this.autoRotate; this.renderTools(); break;
      case 'shot': this.capture(); break;
      case 'copy': this.copyLink(el); break;
      case 'reset': this.state = DEFAULTS(); this.target = 'all'; this.fam = 'all'; this.waterOn = true; this.scene && this.scene.setWater(true); this.scene && this.scene.setTime('day', true); this.scene && (this.scene.userMoved = false); this.step = 0; this.renderAll(); this.scene && this.scene.update(this.state); this.updateStats(); break;
      case 'quote': this.quote(); break;
      case 'advisor': if (window.AQAdvisors) window.AQAdvisors.open({ text: tr('Hola, quisiera diseñar una piscina con AquaBruma.', 'Hi, I would like to design a pool with AquaBruma.') }); break;
    }
  }
  onInput(e) {
    const el = e.target.closest('input[type=range][data-k]'); if (!el) return;
    const k = el.dataset.k; this.setVal(k, +el.value); this.syncRange(k, true);
  }
  // copia editable de las lámparas que se ven ahora
  lampsNow() {
    // lo que el usuario acaba de editar manda: la escena puede ir un cuadro atrás
    const list = this.state.lamps || (this.scene ? this.scene.lampList() : []);
    const max = Math.max(0.2, this.state.depth - 0.14);
    return list.map((l) => ({ x: +l.x.toFixed(2), z: +l.z.toFixed(2), d: +Math.max(0.12, Math.min(max, l.d)).toFixed(2), ...(l.nx !== undefined ? { nx: l.nx, ny: l.ny || 0, nz: l.nz } : {}) }));
  }
  addLamp() {
    const list = this.lampsNow();
    if (!this.scene || list.length >= MAX_LAMPS) return;
    // la nueva va en el punto del borde más alejado de las que ya hay
    const pts = outline(this.state.shape, this.state.length, this.state.width), base = list[this.lamp] ? list[this.lamp].d : 0.7;
    let best = null;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5));
      for (let k = 0; k < n; k++) {
        const spot = this.scene.lampSpot(a[0] + ((b[0] - a[0]) * (k + 0.5)) / n, a[1] + ((b[1] - a[1]) * (k + 0.5)) / n, base);
        const near = Math.min(...list.map((l) => Math.hypot(l.x - spot.x, l.z - spot.z)));
        if (!best || near > best.near) best = { near, spot };
      }
    }
    list.push(best.spot); this.lamp = list.length - 1;
    this.set({ lamps: list, _keepPreset: true });
    setTimeout(() => { if (this.scene) this.scene.showLamp(this.lamp); }, 120);
  }
  // ---------- varias playas y piscinas combinadas ----------
  spasNow() {
    const st = this.state, old = (st.pos || {}).spa || {};
    return (st.spas || [{ shape: st.spaShape, mount: st.spaMount, l: st.spaL, w: st.spaW, ...old }]).map((p) => ({ ...p }));
  }
  setSpas(list) {
    this.set({ spas: list, spaShape: list[0].shape, spaMount: list[0].mount, infinity: list.every((p) => p.mount === 'inside') ? this.state.infinity : false, _keepPreset: true });
  }
  // opciones de enchape exterior de un spa
  spaSkins() {
    const s = this.state, deck = byId(DECKS, s.deck), cp = byId(COPINGS, s.coping);
    const inner = findFinish(s, 'spa').color;
    return [
      { id: 'interior', es: 'Igual que el interior del spa', en: 'Same as the spa interior', c: inner.c, thumb: inner.thumb },
      { id: 'terraza', es: 'Igual que la terraza', en: 'Same as the deck', c: deck.c, pattern: deck.pattern },
      { id: 'borde', es: 'Igual que el borde de la piscina', en: 'Same as the pool coping', c: cp.c || deck.c, pattern: cp.c ? cp.pattern : deck.pattern },
      ...COPINGS.filter((x) => x.c), ...DECKS
    ];
  }
  spaSkinOf(p) { return p.skin || (p.mount === 'inside' ? 'borde' : p.mount === 'builtin' ? 'terraza' : 'interior'); }
  spaLightItems() { return [{ id: 'pool', es: 'Como la piscina', en: 'Like the pool', c: '#9fb8c4' }, ...LIGHTS]; }
  spaLookPanel(p) {
    const skins = this.spaSkins(), skin = this.spaSkinOf(p), cur = skins.find((x) => x.id === skin) || skins[0];
    const lights = this.spaLightItems(), light = p.light || 'pool', lcur = lights.find((x) => x.id === light) || lights[0];
    return `<h3 class="cfg-s">${tr('Enchape exterior del spa', 'Spa outer cladding')}</h3>` + this.sw('spaSkin', skins, skin) +
      `<p class="cfg-note">${esc(T(cur))}</p>` +
      `<button type="button" class="cfg-btn cfg-ghost cfg-matbtn" data-act="spamat"><span>${tr('Elegir el acabado interior del spa', 'Choose the spa interior finish')} · ${esc(T(findFinish(this.state, 'spa').type))}</span>${I.arrow}</button>` +
      (p.mount === 'inside'
        ? `<p class="cfg-note">${tr('Las luces de un spa dentro de la piscina son los puntos de luz de «Agua y luz»: puedes ponerlos en sus paredes y en su banca.', 'The lights of a spa inside the pool are the light points in “Water & light”: you can place them on its walls and bench.')}</p>`
        : `<h3 class="cfg-s">${tr('Luces del spa', 'Spa lights')}</h3>` + this.sw('spaLight', lights, light) + `<p class="cfg-note">${esc(T(lcur))} · ${tr('se ven al atardecer y de noche', 'visible at dusk and at night')}</p>`);
  }
  spasPanel() {
    const list = this.spasNow();
    if (this.spaSel >= list.length) this.spaSel = 0;
    const p = list[this.spaSel];
    return `<div class="cfg-sub"><h3 class="cfg-s">Spas · ${list.length}</h3>` + this.chips(list.length, this.spaSel, 'spasel', 'spaadd', MAX_SPAS, tr('Agregar spa', 'Add spa')) +
      `<h3 class="cfg-s">${tr('Forma del spa', 'Spa shape')}</h3>${this.seg('spaShape', SPA_SHAPES, p.shape)}<h3 class="cfg-s">${tr('Instalación', 'Installation')}</h3>${this.seg('spaMount', SPA_MOUNTS, p.mount)}` +
      this.range('spaL', p.shape === 'square' ? tr('Largo del spa', 'Spa length') : tr('Diámetro del spa', 'Spa diameter')) +
      (p.shape === 'square' ? this.range('spaW', tr('Ancho del spa', 'Spa width')) : '') +
      this.spaLookPanel(p) +
      (list.length > 1 ? `<button type="button" class="cfg-btn cfg-ghost" data-act="spadel"><span>${tr(`Quitar el spa ${this.spaSel + 1}`, `Remove spa ${this.spaSel + 1}`)}</span></button>` : '') + `</div>`;
  }
  saunaPanel() {
    const added = this.state.saunas || [], saved = savedSaunas();
    const rows = added.map((q, i) => `<div class="cfg-sum-r"><span>${esc(q.name || 'Sauna')}</span><button type="button" class="cfg-btn cfg-ghost" data-act="saunadel" data-val="${i}">${tr('Quitar', 'Remove')}</button></div>`).join('');
    const options = saved.map((d) => `<div class="cfg-sum-r"><span>${esc(d.name)}</span><button type="button" class="cfg-btn" data-act="saunaadd" data-val="${d.id}" ${added.length >= MAX_SAUNAS ? 'disabled' : ''}>+ ${tr('Agregar', 'Add')}</button></div>`).join('');
    return `<h3 class="cfg-s">${tr('Saunas', 'Saunas')} · ${added.length}</h3>${rows}` +
      (saved.length ? `<p class="cfg-note">${tr('Tus saunas guardadas. Después de agregarla, arrástrala en la vista 3D.', 'Your saved saunas. After adding one, drag it in the 3D view.')}</p>${options}`
        : `<p class="cfg-note">${tr('Para traer una sauna: ábrela en «Diseña tu sauna», ve al Resumen y pulsa «Guardar diseño».', 'To bring a sauna: open “Design your sauna”, go to the Summary and press “Save design”.')}</p>`);
  }
  shelvesNow() {
    const st = this.state, old = (st.pos || {}).playa || {};
    return (st.playas || [{ s: old.s || 'near', c: old.c || 0, len: st.playaLen >= 16 ? 0 : st.playaLen, alto: st.playaAlto }]).map((p) => ({ ...p }));
  }
  addShelf() {
    const list = this.shelvesNow();
    if (list.length >= MAX_SHELVES) return;
    const used = list.map((p) => p.s), next = ['far', 'left', 'right', 'near'].find((k) => !used.includes(k)) || 'far';
    list.push({ s: next, c: 0, len: 2.4, alto: list[this.shelf] ? list[this.shelf].alto : 0 });
    this.shelf = list.length - 1;
    this.set({ playas: list, _keepPreset: true });
  }
  annexNow() { return (this.state.annex || []).map((a) => ({ ...a })); }
  addAnnex() {
    const list = this.annexNow(), st = this.state;
    if (list.length >= MAX_ANNEX) return;
    // cada una nueva va por un costado distinto
    const spots = [[st.length / 2, 0], [0, -st.width / 2], [-st.length / 2, 0], [0, st.width / 2]];
    const free = spots.find(([x, z]) => !list.some((a) => Math.hypot(a.x - x, a.z - z) < 1.5)) || spots[0];
    list.push({ x: free[0], z: free[1], w: Math.min(2.6, st.width - 0.4), l: 2.2, depth: 0.6, divider: true });
    this.ax = list.length - 1;
    this.set({ annex: list, _keepPreset: true });
  }
  chips(count, selected, sel, add, max, label) {
    return `<div class="cfg-lamps">${Array.from({ length: count }, (_, i) => `<button type="button" class="${i === selected ? 'on' : ''}" data-act="${sel}" data-val="${i}" aria-pressed="${i === selected}">${i + 1}</button>`).join('')}` +
      `<button type="button" class="add" data-act="${add}" ${count >= max ? 'disabled' : ''}>+ ${label}</button></div>`;
  }
  shelvesPanel() {
    const list = this.shelvesNow();
    if (this.shelf >= list.length) this.shelf = 0;
    return `<div class="cfg-sub"><h3 class="cfg-s">${tr('Playas', 'Sun shelves')} · ${list.length}</h3>` +
      this.chips(list.length, this.shelf, 'shelfsel', 'shelfadd', MAX_SHELVES, tr('Agregar playa', 'Add shelf')) +
      this.range('playaLen', tr(`Largo de la playa ${this.shelf + 1}`, `Length of shelf ${this.shelf + 1}`)) +
      this.range('playaDep', tr('Ancho de la playa (hacia el agua)', 'Shelf width (into the water)')) +
      this.range('playaAlto', tr('Altura de la playa (desde el fondo)', 'Shelf height (from the floor)')) +
      (list.length > 1 ? `<button type="button" class="cfg-btn cfg-ghost" data-act="shelfdel"><span>${tr(`Quitar la playa ${this.shelf + 1}`, `Remove shelf ${this.shelf + 1}`)}</span></button>` : '') + `</div>`;
  }
  annexPanel() {
    const s = this.state;
    const head = `<h3 class="cfg-s">${tr('Piscinas combinadas', 'Combined pools')} · ${(s.annex || []).length}</h3>`;
    const list = this.annexNow();
    if (this.ax >= list.length) this.ax = 0;
    const a = list[this.ax];
    return head + `<p class="cfg-note">${tr('Une otra piscina (por ejemplo una de niños). Arrástrala en la vista 3D para cambiarla de lado.', 'Join another pool (a kids pool, for instance). Drag it in the 3D view to move it.')}</p>` +
      this.chips(list.length, this.ax, 'axsel', 'axadd', MAX_ANNEX, tr('Agregar piscina', 'Add pool')) +
      (a ? this.range('axW', tr('Ancho de la unión', 'Joined width')) + this.range('axL', tr('Largo hacia afuera', 'Length outwards')) + this.range('axD', tr('Profundidad', 'Depth')) +
        `<button type="button" class="cfg-switch${a.divider !== false ? ' on' : ''}" data-act="axdiv" role="switch" aria-checked="${a.divider !== false}"><span><b>${tr('Muro divisorio', 'Dividing wall')}</b><em>${tr('Queda 1 cm bajo el agua.', 'Sits 1 cm under water.')}</em></span><i></i></button>` +
        `<button type="button" class="cfg-btn cfg-ghost" data-act="axdel"><span>${tr(`Quitar la piscina ${this.ax + 1}`, `Remove pool ${this.ax + 1}`)}</span></button>` : '');
  }
  val(k) {
    if (k === 'stairsWidth') return Math.min(this.state.stairsWidth, Math.max(0.8, this.stairsCap()));
    if (k === 'spaL' || k === 'spaW') { const p = this.spasNow()[this.spaSel] || {}; return (k === 'spaL' ? p.l : p.w) || 2.3; }
    if (k === 'playaLen' || k === 'playaAlto') {
      const p = this.shelvesNow()[this.shelf] || {};
      return k === 'playaLen' ? +(p.len || this.state.length).toFixed(1) : +(p.alto || this.state.depth - 0.34).toFixed(2);
    }
    if (k === 'playaDep') {
      const p = this.shelvesNow()[this.shelf] || {};
      if (p.dep) return +p.dep.toFixed(1);
      try { const q = this.scene.layouts().playas.find((o) => o.i === this.shelf); if (q) return +q.depth.toFixed(1); } catch (e) { /* sin escena */ }
      return +Math.min(3, Math.min(this.state.width, this.state.length) * 0.32).toFixed(1);
    }
    if (k === 'axW' || k === 'axL' || k === 'axD') {
      const a = (this.state.annex || [])[this.ax] || {};
      return k === 'axW' ? a.w || 2.4 : k === 'axL' ? a.l || 2.2 : a.depth || 0.6;
    }
    if (k !== 'lampDepth') return this.state[k];
    const list = this.lampsNow(), l = list[this.lamp] || list[0];
    return l ? +(this.state.depth - l.d).toFixed(2) : 0.7;
  }
  setVal(k, v) {
    if (k === 'spaL' || k === 'spaW') { const list = this.spasNow(); list[this.spaSel][k === 'spaL' ? 'l' : 'w'] = v; this.set({ spas: list, _keepPreset: true }, { panel: false }); return; }
    if (k === 'playaLen' || k === 'playaAlto') {
      const list = this.shelvesNow(); if (!list[this.shelf]) return;
      list[this.shelf][k === 'playaLen' ? 'len' : 'alto'] = v;
      this.set({ playas: list, _keepPreset: true }, { panel: false }); return;
    }
    if (k === 'playaDep') {
      const list = this.shelvesNow(); if (!list[this.shelf]) return;
      list[this.shelf].dep = v;
      this.set({ playas: list, _keepPreset: true }, { panel: false }); return;
    }
    if (k === 'axW' || k === 'axL' || k === 'axD') {
      const list = this.annexNow(); if (!list[this.ax]) return;
      list[this.ax][k === 'axW' ? 'w' : k === 'axL' ? 'l' : 'depth'] = v;
      this.set({ annex: list, _keepPreset: true }, { panel: false }); return;
    }
    if (k !== 'lampDepth') { this.set({ [k]: v }, { panel: false }); return; }
    const list = this.lampsNow(); if (!list[this.lamp]) return;
    list[this.lamp].d = +(this.state.depth - v).toFixed(2);
    this.set({ lamps: list, _keepPreset: true }, { panel: false });
  }
  lampsPanel() {
    const list = this.lampsNow();
    if (this.lamp >= list.length) this.lamp = 0;
    return `<h3 class="cfg-s">${tr('Puntos de luz', 'Light points')} · ${list.length}</h3>` +
      `<p class="cfg-note">${tr('Arrastra cada luz en la vista 3D y suéltala donde quieras: paredes, escalones, playa o fondo. «Ver sin agua» ayuda a ubicarlas y «Ver de noche» a verlas encendidas.', 'Drag each light in the 3D view and drop it anywhere: walls, steps, shelf or floor. Hide the water to place them and use the night view to see them lit.')}</p>` +
      `<div class="cfg-lamps">${list.map((l, i) => `<button type="button" class="${i === this.lamp ? 'on' : ''}" data-act="lampsel" data-val="${i}" aria-pressed="${i === this.lamp}" aria-label="${tr('Luz', 'Light')} ${i + 1}">${i + 1}</button>`).join('')}` +
      `<button type="button" class="add" data-act="lampadd" ${list.length >= MAX_LAMPS ? 'disabled' : ''}>+ ${tr('Agregar', 'Add')}</button></div>` +
      this.range('lampDepth', tr(`Altura de la luz ${this.lamp + 1} (desde el fondo)`, `Height of light ${this.lamp + 1} (from the floor)`)) +
      `<div class="cfg-two"><button type="button" class="cfg-btn" data-act="lampsame"><span>${tr('Igualar altura en todas', 'Same height for all')}</span></button>` +
      `<button type="button" class="cfg-btn" data-act="lampdel" ${list.length <= 1 ? 'disabled' : ''}><span>${tr(`Quitar la luz ${this.lamp + 1}`, `Remove light ${this.lamp + 1}`)}</span></button></div>` +
      (this.state.lamps ? `<button type="button" class="cfg-btn cfg-ghost" data-act="lampauto">${I.reset}<span>${tr('Volver a la distribución automática', 'Restore automatic layout')}</span></button>` : '');
  }
  rangeDef(k) {
    const d = RANGES[k];
    if (k === 'lampDepth') { const D = this.state.depth; return { min: 0.14, max: +Math.max(0.2, D - 0.15).toFixed(2), step: 0.05 }; }
    if (k === 'playaLen') return { ...d, max: this.state.length };
    if (k === 'playaDep') { let cross = Math.min(this.state.width, this.state.length); try { const q = this.scene.layouts().playas.find((o) => o.i === this.shelf); if (q) cross = this.scene.allSides()[q.s].cross; } catch (e) { /* sin escena */ } return { ...d, max: +Math.max(d.min + 0.2, cross - 0.4).toFixed(1) }; }
    if (k === 'playaAlto') return { ...d, max: +Math.max(0.3, this.state.depth - 0.15).toFixed(2) };
    if (k === 'axD') return { ...d, max: this.state.depth };
    if (k === 'stairsWidth') return { ...d, max: Math.max(d.min + 0.1, Math.min(d.max, +this.stairsCap().toFixed(2))) };
    return d;
  }
  fmt(k, v) { if (k === 'lampDepth' || k === 'playaAlto' || k === 'axD') return `${nf(v, 2)} m`; return k === 'stairsSteps' ? `${v} ${v === 1 ? tr('peldaño', 'step') : tr('peldaños', 'steps')}` : `${nf(v, 1)} m`; }
  syncRange(k, fromInput) {
    const d = this.rangeDef(k), v = this.val(k);
    const out = this.rootEl.querySelector(`[data-out="${k}"]`); if (out) out.textContent = this.fmt(k, v);
    const inp = this.rootEl.querySelector(`input[data-k="${k}"]`); if (inp) { if (!fromInput) inp.value = v; inp.max = d.max; inp.style.setProperty('--p', `${((v - d.min) / (d.max - d.min)) * 100}%`); }
    if (k === 'width' || k === 'length') this.syncRange('stairsWidth', false);
  }
  // ---------- íconos de acceso rápido: terraza, paredes de la piscina y de cada spa ----------
  hotLabel(id, i, n) {
    if (id === 'deck') return tr('Cambiar el piso de la terraza', 'Change the deck floor');
    if (id === 'walls') return tr('Cambiar las paredes de la piscina', 'Change the pool walls');
    return n > 1 ? tr(`Cambiar las paredes del spa ${i + 1}`, `Change the walls of spa ${i + 1}`) : tr('Cambiar las paredes del spa', 'Change the spa walls');
  }
  placeHots() {
    this.placeRot();
    const host = this.rootEl && this.rootEl.querySelector('[data-hots]'); if (!host || !this.scene || !this.openState) return;
    const list = this.scene.hotScreen(), nSpa = list.filter((h) => h.id === 'spa').length;
    const key = list.map((h) => h.id + (h.i == null ? '' : h.i)).join('|') + '|' + (window.AQ_LANG || 'es');
    if (host.dataset.key !== key) {
      host.dataset.key = key;
      host.innerHTML = list.map((h) => { const val = h.id + (h.i == null ? '' : ':' + h.i), lab = this.hotLabel(h.id, h.i, nSpa); return `<button type="button" class="cfg-hot" data-act="hot" data-val="${val}" aria-label="${esc(lab)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.2-.9-1.6-.9-2.7 0-1 .8-1.7 1.9-1.7H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3z"/><circle cx="7.6" cy="11" r="1" fill="currentColor"/><circle cx="10.4" cy="7.4" r="1" fill="currentColor"/><circle cx="14.8" cy="7.6" r="1" fill="currentColor"/></svg><span>${esc(lab)}</span></button>`; }).join('');
    }
    const bs = host.children;
    for (let k = 0; k < list.length && k < bs.length; k++) {
      const h = list[k], b = bs[k], t = `translate(${h.x.toFixed(1)}px, ${h.y.toFixed(1)}px)`;
      if (b._t !== t) { b._t = t; b.style.transform = t; }
      if (b._s !== h.show) { b._s = h.show; b.classList.toggle('off', !h.show); }
    }
  }
  hotEdit(val) {
    const [id, i] = String(val).split(':');
    if (this.noPanel) { this.noPanel = false; this.syncWide(); }
    if (id === 'deck') {
      this.step = STEPS.findIndex((x) => x.id === 'entorno'); this.renderAll();
      const h = this.q('#cfg-deck'); if (h) h.scrollIntoView({ block: 'start', behavior: 'smooth' });
      return;
    }
    if (id === 'spa') { this.spaSel = +i || 0; this.target = 'spa'; } else this.target = 'walls';
    this.step = STEPS.findIndex((x) => x.id === 'acabado'); this.renderAll(); this.q('[data-body]').scrollTop = 0;
  }
  // ---------- girar el elemento elegido desde la vista 3D ----------
  canRotate(id) {
    if (!id) return false;
    if (id === 'loungers') return true;
    if (id.startsWith('sauna:')) return true;
    if (id.startsWith('spa:')) { const p = this.spasNow()[+id.slice(4)]; return !!p && p.shape === 'square' && p.mount !== 'inside'; }
    return false;
  }
  placeRot() {
    const box = this.rootEl && this.rootEl.querySelector('[data-rot]'); if (!box || !this.scene) return;
    const sel = this.canRotate(this.scene.selected) ? this.scene.selectedScreen() : null;
    if (!sel || !sel.show) { if (!box.hidden) box.hidden = true; return; }
    if (box.hidden) { box.hidden = false; box.querySelectorAll('button').forEach((b, k) => { const l = k ? tr('Girar a la derecha (tecla R)', 'Rotate right (R key)') : tr('Girar a la izquierda (Mayús + R)', 'Rotate left (Shift + R)'); b.setAttribute('aria-label', l); b.title = l; }); }
    const t = `translate(${sel.x.toFixed(1)}px, ${sel.y.toFixed(1)}px)`;
    if (box._t !== t) { box._t = t; box.style.transform = t; }
  }
  rotateSelected(dir) {
    const id = this.scene && this.scene.selected; if (!this.canRotate(id) || !dir) return;
    const s = this.state, step = Math.PI / 4;
    if (id === 'loungers') {
      const cur = (s.pos || {}).loungers, spot = this.scene.loungerSpot(cur);
      this.set({ pos: { ...(s.pos || {}), loungers: { x: spot.x, z: spot.z, r: +(((cur && cur.r) || 0) + dir * step).toFixed(4) } }, _keepPreset: true });
    } else if (id.startsWith('sauna:')) {
      const list = (s.saunas || []).map((q) => ({ ...q })), i = +id.slice(6);
      if (list[i]) { list[i].r = +(((list[i].r || 0) + dir * Math.PI / 2).toFixed(4)); this.set({ saunas: list, _keepPreset: true }); }
    } else if (id.startsWith('spa:')) {
      const list = this.spasNow(), p = list[+id.slice(4)];
      if (p) { const w = p.w || 2.3, l = p.l || 2.3; p.l = w; p.w = l; this.setSpas(list); }
    }
    if (this.scene) this.scene.dirty();
  }
  stairsCap() {
    const s = this.state, straight = s.shape === 'rect' || s.shape === 'L';
    if (!straight) return s.width - 0.1;
    try {
      const lay = this.scene && this.scene.layouts(), st = lay && lay.stairs;
      if (st) return st.cap;
    } catch (e) { /* sin escena todavía */ }
    return Math.max(s.length, s.width) - 0.05;
  }
  finishOf(target) { return target === 'walls' ? this.state.finishWalls : target === 'stairs' ? this.state.finishStairs : target === 'spa' ? this.state.finishSpa : this.state.finish; }
  finishPatch(pair) {
    const t = this.target, p = {};
    if (t === 'all' || t === 'floor') p.finish = [...pair];
    if (t === 'all' || t === 'walls') p.finishWalls = [...pair];
    if (t === 'all' || t === 'stairs') p.finishStairs = [...pair];
    if (t === 'all' || t === 'spa') p.finishSpa = [...pair];
    return p;
  }

  // ---------- render ----------
  renderAll() { this.renderLabels(); this.renderSteps(); this.renderBody(); this.renderTools(); this.renderEnvs(); this.updateStats(); }
  timeMode() { return this.state.night ? 'night' : this.state.dusk ? 'dusk' : 'day'; }
  renderEnvs() {
    const el = this.q('[data-envs]'), cur = this.state.env || 'casa';
    el.setAttribute('aria-label', tr('Escenario', 'Setting'));
    el.innerHTML = `<span>${tr('Escenario', 'Setting')}</span>` + ENVS.map((x) => `<button type="button" class="${cur === x.id ? 'on' : ''}" data-act="env" data-val="${x.id}" aria-pressed="${cur === x.id}">${esc(T(x))}</button>`).join('');
  }
  renderLabels() {
    this.rootEl.setAttribute('aria-label', tr('Configurador de piscinas', 'Pool configurator'));
    const cv = this.rootEl.querySelector('canvas'); if (cv) cv.setAttribute('aria-label', tr('Vista 3D de la piscina. Arrastra para girar, usa la rueda para acercar.', '3D view of the pool. Drag to rotate, use the wheel to zoom.'));
    const sn = this.q('[data-steps]'); if (sn) sn.setAttribute('aria-label', tr('Pasos', 'Steps'));
    this.rootEl.querySelectorAll('.cfg-ico[data-act="close"]').forEach((b) => b.setAttribute('aria-label', tr('Cerrar', 'Close')));
    const th = this.rootEl.querySelector('.cfg-ico[data-act="theme"]'); if (th) { th.setAttribute('aria-label', tr('Fondo claro / oscuro', 'Light / dark background')); th.title = th.getAttribute('aria-label'); }
    const hn = this.q('[data-hint]'); if (hn && hn.classList.contains('on')) hn.textContent = tr('Arrastra para girar o para mover elementos · rueda o pellizco para acercar', 'Drag to rotate or move items · wheel or pinch to zoom');
    this.syncWide(); this.q('[data-lbl="close"]').textContent = tr('Volver', 'Back'); this.q('[data-lbl="title"]').textContent = tr('Diseña tu piscina', 'Design your pool');
    const l = this.q('[data-loading] [data-i]'); if (l) l.textContent = tr('Preparando tu piscina…', 'Preparing your pool…');
  }
  renderSteps() {
    this.q('[data-steps]').innerHTML = STEPS.map((s, i) => `<button type="button" class="cfg-step${i === this.step ? ' on' : ''}${i < this.step ? ' done' : ''}" data-act="step" data-val="${i}" title="${esc(T(s))}" aria-label="${i + 1}. ${esc(T(s))}" ${i === this.step ? 'aria-current="step"' : ''}><b>${i + 1}</b><span>${esc(T(s))}</span></button>`).join('');
    const on = this.q('.cfg-step.on'), n = this.q('[data-steps]'); if (on && n) { const a = on.getBoundingClientRect(), b = n.getBoundingClientRect(); n.scrollLeft = Math.max(0, n.scrollLeft + (a.left - b.left) - n.clientWidth / 2 + a.width / 2); }
  }
  renderTools() {
    const s = this.state, cur = this.scene ? this.scene.currentView : 'aerial';
    this.q('[data-tools]').innerHTML = `
      <div class="cfg-group">${VIEWS.map((v) => `<button type="button" class="cfg-tool${cur === v.id ? ' on' : ''}" data-act="view" data-val="${v.id}" data-v="${v.id}" aria-label="${esc(T(v))}" title="${esc(T(v))}">${v.ic}</button>`).join('')}</div>
      <div class="cfg-group">
        <button type="button" class="cfg-tool${this.waterOn === false ? ' on' : ''}" data-act="water-toggle" aria-pressed="${this.waterOn === false}" aria-label="${this.waterOn === false ? tr('Poner el agua', 'Show water') : tr('Quitar el agua', 'Hide water')}" title="${this.waterOn === false ? tr('Poner el agua', 'Show water') : tr('Quitar el agua para ver el fondo y los contornos', 'Hide the water to see the floor and edges')}">${this.waterOn === false ? I.dropoff : I.drop}</button>
        <button type="button" class="cfg-tool${s.night || s.dusk ? ' on' : ''}" data-act="time" aria-label="${tr('Día / atardecer / noche', 'Day / sunset / night')}" title="${tr('Día / atardecer / noche', 'Day / sunset / night')}">${s.night ? I.moon : s.dusk ? I.dusk : I.sun}</button>
        <button type="button" class="cfg-tool${this.autoRotate ? ' on' : ''}" data-act="rotate" aria-pressed="${this.autoRotate}" aria-label="${tr('Girar solo', 'Auto-rotate')}" title="${tr('Girar solo', 'Auto-rotate')}">${I.rotate}</button>
        <button type="button" class="cfg-tool" data-act="shot" aria-label="${tr('Descargar imagen', 'Download image')}" title="${tr('Descargar imagen', 'Download image')}">${I.cam}</button>
      </div>`;
  }
  markView(id) { this.rootEl.querySelectorAll('[data-v]').forEach((b) => b.classList.toggle('on', b.dataset.v === id)); }
  updateStats() {
    if (!this.q('[data-stats]')) return;
    const m = this.metrics(), s = this.state;
    this.q('[data-stats]').innerHTML = `<div><b>${nf(m.area, 1)}</b><span>m²</span></div><div><b>${nf(m.vol * 1000, 0)}</b><span>${tr('litros', 'liters')}</span></div><div><b>${nf(s.depth, 1)}</b><span>${tr('m prof.', 'm deep')}</span></div>`;
  }
  showHint() { const h = this.q('[data-hint]'); h.textContent = tr('Arrastra para girar o para mover elementos · rueda o pellizco para acercar', 'Drag to rotate or move items · wheel or pinch to zoom'); h.classList.add('on'); clearTimeout(this.hintT); this.hintT = setTimeout(() => this.hideHint(), 6500); }
  hideHint() { this.q('[data-hint]').classList.remove('on'); }

  sw(act, items, selected, cls = '') {
    return `<div class="cfg-sws ${cls}">${items.map((i) => {
      const bg = i.c ? (String(i.c).startsWith('conic') ? i.c : i.c) : 'transparent';
      return `<button type="button" class="cfg-sw${selected === i.id ? ' on' : ''}${i.c ? '' : ' none'}" data-act="${act}" data-val="${i.id}" aria-pressed="${selected === i.id}" aria-label="${esc(T(i))}" title="${esc(T(i))}"><i class="p-${i.pattern || ''}" style="background-color:${i.c && !String(i.c).startsWith('conic') ? i.c : 'transparent'};${String(i.c || '').startsWith('conic') ? `background:${i.c}` : ''}${i.thumb ? `;background-image:url(${i.thumb});background-size:cover;background-position:center` : ''}"></i><span>${esc(T(i))}</span></button>`;
    }).join('')}</div>`;
  }
  range(k, label) {
    const d = this.rangeDef(k), v = this.val(k), p = ((v - d.min) / (d.max - d.min)) * 100;
    return `<div class="cfg-row"><div class="cfg-rl"><label for="r-${k}">${esc(label)}</label><output data-out="${k}">${this.fmt(k, v)}</output></div>
      <div class="cfg-rr"><button type="button" class="cfg-pm" data-act="dec" data-k="${k}" aria-label="${tr('Menos', 'Less')}">−</button><input id="r-${k}" type="range" min="${d.min}" max="${d.max}" step="${d.step}" value="${v}" data-k="${k}" style="--p:${p}%"><button type="button" class="cfg-pm" data-act="inc" data-k="${k}" aria-label="${tr('Más', 'More')}">+</button></div></div>`;
  }
  seg(act, items, selected, disabled) {
    return `<div class="cfg-seg">${items.map((x) => `<button type="button" class="${selected === x.id ? 'on' : ''}" data-act="${act}" data-val="${x.id}" aria-pressed="${selected === x.id}" ${disabled ? 'disabled' : ''}>${esc(T(x))}</button>`).join('')}</div>`;
  }
  switchRow(key, label, hint, on, disabled) {
    return `<button type="button" class="cfg-switch${on ? ' on' : ''}" data-act="toggle" data-val="${key}" role="switch" aria-checked="${on}" ${disabled ? 'disabled' : ''}><span><b>${esc(label)}</b><em>${esc(hint)}</em></span><i></i></button>`;
  }

  renderBody() {
    const s = this.state, id = STEPS[this.step].id; let h = '';
    const head = (t, d) => `<h2 class="cfg-h">${esc(t)}</h2><p class="cfg-d">${esc(d)}</p>`;
    if (id === 'estilo') {
      h = head(tr('Elige un estilo para empezar', 'Pick a style to start'), tr('Cada uno arma una piscina completa. Después ajustas todo a tu gusto.', 'Each one builds a complete pool. Then fine-tune everything.')) +
        `<div class="cfg-presets">${PRESETS.map((p) => `<button type="button" class="cfg-preset${s.preset === p.id ? ' on' : ''}" data-act="preset" data-val="${p.id}" aria-pressed="${s.preset === p.id}"><span class="dots">${p.sw.map((c) => `<i style="background:${c}"></i>`).join('')}</span><b>${esc(T(p))}</b><em>${esc(T(p.d))}</em></button>`).join('')}</div>`;
    } else if (id === 'forma') {
      h = head(tr('Forma y medidas', 'Shape and size'), tr('Mueve los controles y mira cómo cambia el agua en tiempo real.', 'Move the controls and watch the water change in real time.')) +
        `<div class="cfg-shapes">${SHAPES.map((x) => `<button type="button" class="cfg-shape${s.shape === x.id ? ' on' : ''}" data-act="shape" data-val="${x.id}" aria-pressed="${s.shape === x.id}">${SHAPE_ICON[x.id]}<span>${esc(T(x))}</span></button>`).join('')}</div>` +
        this.range('length', tr('Largo', 'Length')) + this.range('width', tr('Ancho', 'Width')) + this.range('depth', tr('Profundidad', 'Depth')) + this.annexPanel() +
        `<p class="cfg-note">${tr('Superficie', 'Surface')} ≈ ${nf(this.metrics().area, 1)} m² · ${tr('Volumen', 'Volume')} ≈ ${nf(this.metrics().vol * 1000, 0)} ${tr('litros', 'liters')}. ${tr('Medidas de ejemplo; un asesor ajusta el diseño a tu terreno.', 'Sample sizes; an advisor adapts the design to your site.')}</p>`;
    } else if (id === 'acabado') {
      const pair = this.finishOf(this.target), type = FINISH_TYPES.find((t) => t.id === pair[0]) || FINISH_TYPES[0], color = type.colors.find((c) => c.id === pair[1]) || type.colors[0];
      const parts = [{ id: 'all', es: 'Todo', en: 'All' }, { id: 'floor', es: 'Piso', en: 'Floor' }, { id: 'walls', es: 'Paredes', en: 'Walls' }, { id: 'stairs', es: 'Escalera', en: 'Steps' }, ...(s.spa ? [{ id: 'spa', es: 'Spa', en: 'Spa' }] : [])];
      if (!parts.some((x) => x.id === this.target)) this.target = 'all';
      const label = (pt) => { const f = findFinish(s, pt); return `${T(f.type)} · ${T(f.color)}`; };
      const pat = (t, c) => (c.img ? '' : t.id === 'mosaico' || c.pattern === 'mosaic' ? 'mosaic' : t.id === 'porcelanato' ? 'tiles' : t.id === 'piedra' || c.pattern === 'stone' ? 'stone' : c.pattern === 'stripes' ? 'stripes' : '');
      const th = (t, c) => `<i class="cfg-th p-${pat(t, c)}" style="background-color:${c.c && !String(c.c).startsWith('conic') ? c.c : 'transparent'};${String(c.c || '').startsWith('conic') ? `background:${c.c};` : ''}${c.thumb ? `background-image:url(${c.thumb});background-size:cover;background-position:center` : ''}"></i>`;
      const isAll = this.target === 'all';
      const ICON_EDIT = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>';
      let n = 0;
      h = head(tr('Revestimiento interior', 'Interior finish'), tr('Elige la parte, el material y el color. Cada parte puede llevar un acabado distinto.', 'Pick the part, the material and the color. Each part can have a different finish.')) +
        `<button type="button" class="cfg-switch${isAll ? ' on' : ''}" data-act="partsall" role="switch" aria-checked="${isAll}"><span><b>${tr('Igual en todo', 'Same everywhere')}</b><em>${tr('Un solo acabado para toda la piscina.', 'One finish for the whole pool.')}</em></span><i></i></button>` +
        (isAll ? '' : `<h3 class="cfg-s">${++n} · ${tr('¿Qué parte?', 'Which part?')}</h3><div class="cfg-parts">${parts.filter((x) => x.id !== 'all').map((x) => {
          const f = findFinish(s, x.id), off = x.id === 'stairs' && !s.stairs;
          return `<button type="button" class="cfg-part${this.target === x.id ? ' on' : ''}" data-act="target" data-val="${x.id}" aria-pressed="${this.target === x.id}">${th(f.type, f.color)}<span class="tx"><b>${esc(T(x))}</b><em>${esc(label(x.id))}${off ? ' · ' + tr('actívala en Extras para verla', 'turn it on in Extras to see it') : ''}</em></span>${ICON_EDIT}</button>`;
        }).join('')}</div>`) +
        `<h3 class="cfg-s">${++n} · ${isAll ? tr('Material', 'Material') : tr('Material de', 'Material for') + ' ' + esc(T(parts.find((x) => x.id === this.target)).toLowerCase())}</h3>` +
        `<div class="cfg-mats" role="tablist">${FINISH_TYPES.map((t) => { const c = t.id === type.id ? color : t.colors[0]; return `<button type="button" role="tab" class="cfg-mat${type.id === t.id ? ' on' : ''}" aria-selected="${type.id === t.id}" data-act="ftype" data-val="${t.id}">${th(t, c)}<span>${esc(T(t))}</span></button>`; }).join('')}</div>` +
        `<h3 class="cfg-s">${++n} · ${tr('Color', 'Color')} <span class="cfg-cur">${esc(T(color))}</span></h3>` +
        (type.groups ? `<div class="cfg-fams" role="group" aria-label="${tr('Colección', 'Collection')}">${[{ id: 'all', es: 'Todos', en: 'All' }, ...type.groups].map((f) => `<button type="button" class="cfg-fam${this.fam === f.id ? ' on' : ''}" data-act="fam" data-val="${f.id}" aria-pressed="${this.fam === f.id}">${esc(T(f))}</button>`).join('')}</div>` : '') +
        this.sw('fcolor', type.colors.filter((c) => !type.groups || this.fam === 'all' || c.fam === this.fam).map((c) => ({ ...c, pattern: pat(type, c) })), color.id) +
        (type.note ? `<details class="cfg-more"><summary>${tr('Ver detalles técnicos del material', 'See the material’s technical details')}</summary><p class="cfg-note">${esc(T(type.note))}</p></details>` : '');
    } else if (id === 'entorno') {
      h = head(tr('Borde y terraza', 'Coping and deck'), tr('Lo que rodea el agua: el borde de la piscina y el piso de la terraza.', 'What surrounds the water: the pool edge and the terrace floor.')) +
        this.switchRow('infinity', tr('Borde Sin Fin', 'Infinity edge'), s.shape === 'rect' || s.shape === 'L' ? tr('El agua cae por dos lados hacia un canal de recolección.', 'Water spills over two sides into a catch channel.') : tr('Disponible en formas rectangular y en L.', 'Available on rectangular and L shapes.'), isInfinity(s), !(s.shape === 'rect' || s.shape === 'L')) +
        this.switchRow('grate', tr('Desbordante con rejilla', 'Deck-level overflow'), tr('El agua pasa sobre el borde y cae a una rejilla perimetral. Se puede combinar con Sin Fin.', 'Water spills over the edge into a perimeter grating. Can be combined with Infinity.'), s.grate) +
        `<h3 class="cfg-s">${s.grate ? tr('Color de la rejilla y su borde', 'Grating and edge colour') : tr('Borde', 'Coping')}</h3>` + (s.grate ? this.sw('grateColor', GRATE_COLORS, s.grateColor || 'petra-beige') + `<p class="cfg-note">${esc(T(byId(GRATE_COLORS, s.grateColor || 'petra-beige')))}</p>` : isInfinity(s) ? `<p class="cfg-note">${tr('Con el borde Sin Fin no se usa borde de piscina.', 'With an infinity edge no pool coping is used.')}</p>` : this.sw('coping', COPINGS, s.coping)) + `<h3 class="cfg-s" id="cfg-deck">${tr('Terraza', 'Deck')}</h3>` + this.sw('deck', DECKS, s.deck);
    } else if (id === 'agua') {
      h = head(tr('Agua y luz', 'Water and light'), tr('El color del agua y las luces de la piscina. Prueba la vista de noche.', 'The water color and the pool lights. Try the night view.')) +
        `<h3 class="cfg-s">${tr('Color del agua', 'Water color')}</h3>` + this.sw('water', WATERS, s.water) + `<h3 class="cfg-s">${tr('Luces subacuáticas', 'Underwater lights')}</h3>` + this.sw('lights', LIGHTS, s.lights) +
        (s.lights === 'off' ? '' : this.lampsPanel()) +
        `<button type="button" class="cfg-switch${this.waterOn === false ? ' on' : ''}" data-act="water-toggle" role="switch" aria-checked="${this.waterOn === false}"><span><b>${tr('Ver sin agua', 'View without water')}</b><em>${tr('Quita el agua para ver el fondo, los muros y la escalera.', 'Hides the water so you can see the floor, walls and steps.')}</em></span><i></i></button>` +
                this.switchRow('night', tr('Ver de noche', 'Night view'), tr('Las luces se aprecian mejor sin sol.', 'Lights look best without sun.'), s.night);
    } else if (id === 'extras') {
      const canStairs = s.shape === 'rect' || s.shape === 'L';
      h = head(tr('Extras', 'Extras'), tr('Detalles que cambian la forma de usar tu piscina.', 'Details that change how you use your pool.')) +
        `<p class="cfg-tip">${tr('<b>Puedes moverlos:</b> arrastra en la vista 3D la escalera, las playas, los spas, el cuello de cisne, la cascada o las tumbonas, también de una piscina a otra. La vista «Planta» ayuda a ubicarlos. <b>Para girar</b> las tumbonas, las saunas o un spa cuadrado, tócalos y usa los botones ↺ ↻ (o la tecla R).', '<b>You can move them:</b> drag the steps, sun shelves, spas, spout, waterfall or loungers in the 3D view, also from one pool to another. The top view helps to place them. <b>To rotate</b> the loungers, saunas or a square spa, tap them and use the ↺ ↻ buttons (or the R key).')}</p>` +
        (Object.keys(s.pos || {}).length ? `<button type="button" class="cfg-btn cfg-ghost" data-act="resetpos">${I.reset}<span>${tr('Volver a las posiciones originales', 'Restore original positions')}</span></button>` : '') +
        this.switchRow('stairs', tr('Escalera de acceso', 'Entry steps'), canStairs ? tr('Con medidas y material propios.', 'With its own size and material.') : tr('Va incrustada en el contorno, hacia afuera. Arrástrala para cambiarla de sitio.', 'Built into the outline, outwards. Drag it to move it.'), s.stairs) +
        (s.stairs ? `<div class="cfg-sub">${this.range('stairsWidth', tr('Ancho de la escalera', 'Steps width'))}${this.range('stairsSteps', tr('Peldaños', 'Number of steps'))}` +
          (s.playa && canStairs ? `<p class="cfg-note">${tr('Con playa húmeda, la escalera empieza a su misma altura y no pasa de su ancho.', 'With a sun shelf, the steps start at its height and stay within its width.')}</p>` : '') +
          (s.shape === 'rect' || (s.playa && canStairs) ? `<h3 class="cfg-s">${tr('Lado de la escalera', 'Steps side')}</h3>${this.seg('sEnd', STAIR_ENDS, (s.pos || {}).stairs ? null : s.stairsEnd)}` : '') +
          (s.playa || !canStairs ? '' : `<h3 class="cfg-s">${tr('Posición a lo ancho', 'Position along the width')}</h3>${this.seg('sPos', STAIR_POS, (s.pos || {}).stairs ? null : s.stairsPos)}`) +
          `<button type="button" class="cfg-btn cfg-ghost cfg-matbtn" data-act="stairsmat"><span>${tr('Elegir el material de la escalera', 'Choose the steps material')} · ${esc(T(findFinish(s, 'stairs').type))}</span>${I.arrow}</button></div>` : '') +
        this.switchRow('playa', tr('Playa húmeda', 'Sun shelf'), tr('Una zona de poca profundidad para sentarse en el agua.', 'A shallow ledge to sit in the water.'), s.playa && canStairs, !canStairs) +
        (s.playa && canStairs ? this.shelvesPanel() : '') +
        this.switchRow('cisne', tr('Cuello de cisne', 'Swan-neck spout'), tr('Chorro en acero. Arrástralo por el borde o hacia atrás, sobre la terraza.', 'A stainless jet. Drag it along the edge or back onto the deck.'), s.cisne && hasStraightSides(s), !hasStraightSides(s)) +
        this.switchRow('cascada', tr('Cascada de lámina', 'Sheet waterfall'), tr('Cortina de agua. Arrástrala por el borde o hacia atrás, sobre la terraza.', 'A water curtain. Drag it along the edge or back onto the deck.'), s.cascada && hasStraightSides(s), !hasStraightSides(s)) +
        this.switchRow('spa', tr('Spa adosado', 'Attached spa'), tr('Junto a la piscina, elevado o empotrado.', 'Next to the pool, raised or built-in.'), s.spa) +
        (s.spa ? this.spasPanel() : '') +
        this.switchRow('loungers', tr('Tumbonas y sombrilla', 'Loungers and parasol'), tr('Para ver cómo se vive el espacio.', 'To see how the space feels.'), s.loungers) + this.saunaPanel();
    } else {
      const m = this.metrics(), { type, color } = findFinish(s), fw = findFinish(s, 'walls'), fs2 = findFinish(s, 'stairs');
      const row = (k, v) => `<div class="cfg-sum-r"><span>${esc(k)}</span><b>${esc(v)}</b></div>`;
      h = head(tr('Tu diseño', 'Your design'), tr('Esto es lo que armaste. Un asesor lo revisa contigo y te cotiza.', 'This is what you built. An advisor reviews it with you and quotes it.')) +
        `<div class="cfg-sum">${row(tr('Forma', 'Shape'), T(byId(SHAPES, s.shape)))}${row(tr('Medidas', 'Size'), `${nf(s.length, 1)} × ${nf(s.width, 1)} m · ${nf(s.depth, 1)} m ${tr('prof.', 'deep')}`)}${row(tr('Superficie', 'Surface'), `≈ ${nf(m.area, 1)} m²`)}${row(tr('Volumen', 'Volume'), `≈ ${nf(m.vol * 1000, 0)} ${tr('litros', 'liters')}`)}${row(tr('Piso', 'Floor'), `${T(type)} · ${T(color)}`)}${color.thick ? row(tr('Espesor de la membrana', 'Membrane thickness'), color.thick) : ''}${row(tr('Paredes', 'Walls'), `${T(fw.type)} · ${T(fw.color)}`)}${row(tr('Borde', 'Coping'), isInfinity(s) ? tr('Sin Fin', 'Infinity edge') + (s.grate ? `${tr(' con rejilla', ' with grating')} ${T(byId(GRATE_COLORS, s.grateColor || 'petra-beige'))}` : '') : s.grate ? `${tr('Desbordante con rejilla', 'Deck-level overflow')} · ${T(byId(GRATE_COLORS, s.grateColor || 'petra-beige'))}` : T(byId(COPINGS, s.coping)))}${row(tr('Terraza', 'Deck'), T(byId(DECKS, s.deck)))}${row(tr('Agua', 'Water'), T(byId(WATERS, s.water)))}${row(tr('Luces', 'Lights'), T(byId(LIGHTS, s.lights)) + (s.lights === 'off' ? '' : ` · ${this.lampsNow().length} ${tr('puntos', 'points')}`))}${row(tr('Escalera', 'Steps'), this.stairsText(true))}${s.stairs ? row(tr('Material escalera', 'Steps material'), `${T(fs2.type)} · ${T(fs2.color)}`) : ''}${row(tr('Spa adosado', 'Attached spa'), s.spa ? this.spaText() : tr('No', 'No'))}${this.waterExtras() ? row(tr('Detalles de agua', 'Water features'), this.waterExtras()) : ''}</div>` +
        `<p class="cfg-note">${tr('Los valores son aproximados y de referencia; no incluyen precios. Es una simulación con materiales de ejemplo.', 'Values are approximate references and do not include prices. This is a simulation using sample materials.')}</p>` +
        `<div class="cfg-actions"><button type="button" class="cfg-btn cfg-primary" data-act="quote">${I.wa}<span>${tr('Pedir cotización de este diseño', 'Request a quote for this design')}</span></button>
          <div class="cfg-two"><button type="button" class="cfg-btn" data-act="shot">${I.cam}<span>${tr('Descargar imagen', 'Download image')}</span></button><button type="button" class="cfg-btn" data-act="copy">${I.link}<span>${tr('Copiar enlace', 'Copy link')}</span></button></div>
          <button type="button" class="cfg-btn cfg-ghost" data-act="reset">${I.reset}<span>${tr('Empezar de nuevo', 'Start over')}</span></button></div>`;
    }
    this.q('[data-body]').innerHTML = h;
    ['length', 'width', 'depth', 'stairsWidth', 'stairsSteps', 'playaLen', 'playaDep', 'playaAlto', 'spaL', 'spaW', 'lampDepth', 'axW', 'axL', 'axD'].forEach((k) => { const i = this.rootEl.querySelector(`input[data-k="${k}"]`); if (i) this.syncRange(k, true); });
    const last = this.step === STEPS.length - 1;
    this.q('[data-foot]').innerHTML = `<button type="button" class="cfg-btn cfg-ghost" data-act="prev" ${this.step === 0 ? 'disabled' : ''}>${I.back}<span>${tr('Atrás', 'Back')}</span></button>
      ${last ? `<button type="button" class="cfg-btn cfg-primary" data-act="quote">${I.wa}<span>${tr('Cotizar', 'Get a quote')}</span></button>` : `<button type="button" class="cfg-btn cfg-primary" data-act="next"><span>${tr('Siguiente', 'Next')}</span>${I.arrow}</button>`}`;
  }

  // ---------- salidas ----------
  spaText() { return this.spasNow().map((p) => `${p.shape === 'square' ? `${nf(p.l || 2.3, 1)} × ${nf(p.w || 2.3, 1)} m` : `⌀ ${nf(p.l || 2.3, 1)} m`}, ${T(byId(SPA_SHAPES, p.shape)).toLowerCase()} ${T(byId(SPA_MOUNTS, p.mount)).toLowerCase()}, ${tr('enchape', 'cladding')}: ${T(this.spaSkins().find((x) => x.id === this.spaSkinOf(p)) || this.spaSkins()[0]).toLowerCase()}${p.mount !== 'inside' && p.light && p.light !== 'pool' ? `, ${tr('luz', 'light')}: ${T(this.spaLightItems().find((x) => x.id === p.light) || this.spaLightItems()[0]).toLowerCase()}` : ''}`).join(' + '); }
  waterExtras() {
    const s = this.state, list = [];
    if (s.playa && (s.shape === 'rect' || s.shape === 'L')) list.push(tr('playa húmeda', 'sun shelf'));
    if (s.cisne && hasStraightSides(s)) list.push(tr('cuello de cisne', 'swan-neck spout'));
    if (s.cascada && hasStraightSides(s)) list.push(tr('cascada de lámina', 'sheet waterfall'));
    return list.join(', ');
  }
  describe() {
    const s = this.state, m = this.metrics(), { type, color } = findFinish(s), en = lang() === 'en';
    const st = this.stairsText(false), stairs = st ? `, ${st}` : '', fw = findFinish(s, 'walls'), fs2 = findFinish(s, 'stairs');
    const mix = (fw.color.id !== color.id || fw.type.id !== type.id) ? (en ? `, walls in ${T(fw.type).toLowerCase()} ${T(fw.color).toLowerCase()}` : `, paredes en ${T(fw.type).toLowerCase()} ${T(fw.color).toLowerCase()}`) : '';
    const smix = (st && (fs2.color.id !== color.id || fs2.type.id !== type.id)) ? (en ? ` in ${T(fs2.type).toLowerCase()} ${T(fs2.color).toLowerCase()}` : ` en ${T(fs2.type).toLowerCase()} ${T(fs2.color).toLowerCase()}`) : '';
    const L = nf(s.length, 1), W = nf(s.width, 1), D = nf(s.depth, 1);
    const noCoping = isInfinity(s) || s.grate || s.coping === 'ninguno';
    const extra = (isInfinity(s) ? (en ? ', infinity edge' : ', borde Sin Fin') : '') + (s.grate ? (en ? ', perimeter overflow grating in ' : ', desbordante con rejilla en ') + T(byId(GRATE_COLORS, s.grateColor || 'petra-beige')) : '') + ((s.saunas || []).length ? (en ? `, ${s.saunas.length} sauna(s): ${s.saunas.map((q) => q.name).join(' + ')}` : `, ${s.saunas.length} sauna(s): ${s.saunas.map((q) => q.name).join(' + ')}`) : '') + ((s.annex || []).length ? (en ? `, ${s.annex.length} combined pool(s)` : `, ${s.annex.length} piscina(s) combinada(s)`) : '') + (this.waterExtras() ? `, ${this.waterExtras()}` : '');
    if (en) return `${T(byId(SHAPES, s.shape)).toLowerCase()} shape, ${L} × ${W} m, ${D} m deep (≈ ${nf(m.area, 1)} m², ≈ ${nf(m.vol * 1000, 0)} liters), ${T(type).toLowerCase()} finish in ${T(color).toLowerCase()}${color.thick ? ` (${color.thick} thick)` : ''}, ${noCoping ? 'no coping' : `${T(byId(COPINGS, s.coping)).toLowerCase()} coping`}, ${T(byId(DECKS, s.deck)).toLowerCase()} deck, ${T(byId(WATERS, s.water)).toLowerCase()} water, lights: ${T(byId(LIGHTS, s.lights)).toLowerCase()}${stairs}${smix}${mix}${s.spa ? `, attached spa (${this.spaText().toLowerCase()})` : ''}${extra}`;
    return `forma ${T(byId(SHAPES, s.shape)).toLowerCase()}, ${L} × ${W} m y ${D} m de profundidad (≈ ${nf(m.area, 1)} m², ≈ ${nf(m.vol * 1000, 0)} litros), revestimiento ${T(type).toLowerCase()} ${T(color).toLowerCase()}${color.thick ? ` (espesor ${color.thick})` : ''}, ${noCoping ? 'sin borde' : `borde ${T(byId(COPINGS, s.coping)).toLowerCase()}`}, terraza ${T(byId(DECKS, s.deck)).toLowerCase()}, agua ${T(byId(WATERS, s.water)).toLowerCase()}, luces: ${T(byId(LIGHTS, s.lights)).toLowerCase()}${stairs}${smix}${mix}${s.spa ? `, con spa adosado (${this.spaText().toLowerCase()})` : ''}${extra}`;
  }
  stairsText(short) {
    const s = this.state; if (!s.stairs) return short ? tr('Sin escalera', 'None') : '';
    const w = nf(Math.min(s.stairsWidth, Math.max(0.8, this.stairsCap())), 1);
    return lang() === 'en' ? `${s.stairsSteps} steps, ${w} m wide` : `${s.stairsSteps} peldaños, ${w} m de ancho`;
  }
  quote() {
    const text = lang() === 'en'
      ? `Hi, I designed a pool in the AquaBruma configurator: ${this.describe()}. My design: ${this.link()} . Could you advise me and give me a quote?`
      : `Hola, diseñé una piscina en el configurador de AquaBruma: ${this.describe()}. Mi diseño: ${this.link()} . ¿Me pueden asesorar y cotizar?`;
    if (window.AQAdvisors) window.AQAdvisors.open({ text });
  }
  copyLink(btn) {
    const url = this.link(), done = () => { const sp = btn.querySelector('span'); if (sp) { const o = sp.textContent; sp.textContent = tr('¡Enlace copiado!', 'Link copied!'); setTimeout(() => { sp.textContent = o; }, 1800); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, () => { prompt(tr('Copia este enlace:', 'Copy this link:'), url); });
    else prompt(tr('Copia este enlace:', 'Copy this link:'), url);
  }
  async capture() {
    if (!this.scene) return;
    const src = this.scene.snapshot(), w = src.width, h = src.height, c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.drawImage(src, 0, 0);
    const bar = Math.round(h * 0.11); const gr = g.createLinearGradient(0, h - bar * 1.6, 0, h); gr.addColorStop(0, 'rgba(6,20,33,0)'); gr.addColorStop(1, 'rgba(6,20,33,0.82)'); g.fillStyle = gr; g.fillRect(0, h - bar * 1.6, w, bar * 1.6);
    const fs = Math.max(14, Math.round(h * 0.03)); g.fillStyle = '#fff'; g.font = `300 ${fs * 1.3}px Figtree, sans-serif`; g.textBaseline = 'alphabetic'; g.fillText('aquabruma', fs, h - bar * 0.62);
    g.font = `400 ${fs * 0.72}px Figtree, sans-serif`; g.fillStyle = 'rgba(255,255,255,0.85)';
    const m = this.metrics(); g.fillText(`${nf(this.state.length, 1)} × ${nf(this.state.width, 1)} m · ${nf(this.state.depth, 1)} m · ≈ ${nf(m.area, 1)} m²  —  ${tr('Diseñado en el configurador de AquaBruma', 'Designed with the AquaBruma configurator')}`, fs, h - bar * 0.22);
    try { await applyWatermark(g, w, h); } catch (e) { /* si falla la marca, la imagen igual se descarga con el pie de AquaBruma */ }
    c.toBlob((blob) => { if (!blob) return; const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mi-piscina-aquabruma.png'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }, 'image/png');
  }
}

export const RANGES = { length: { min: 3, max: 30, step: 0.5 }, width: { min: 2, max: 16, step: 0.5 }, depth: { min: 0.9, max: 4, step: 0.1 }, stairsWidth: { min: 0.8, max: 16, step: 0.1 }, stairsSteps: { min: 1, max: 10, step: 1 }, playaLen: { min: 1.2, max: 30, step: 0.1 }, playaDep: { min: 0.5, max: 8, step: 0.1 }, playaAlto: { min: 0.2, max: 3.8, step: 0.05 }, axW: { min: 1.2, max: 12, step: 0.1 }, axL: { min: 1, max: 12, step: 0.1 }, axD: { min: 0.3, max: 4, step: 0.05 }, spaL: { min: 1.2, max: 6, step: 0.1 }, spaW: { min: 1.2, max: 6, step: 0.1 } };
