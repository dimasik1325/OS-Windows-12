/* ============================================================
   Windows 12 Concept — registry.js
   Ядро: настройки, звук, утилиты, тосты
   ============================================================ */
'use strict';

window.Win12 = {
  version: '12.1.0',
  build: '26100.2',
  apps: {},        // реестр приложений
  order: [],       // порядок в «Пуске»
  booted: false,   // рабочий стол активен

  settings: null,  // заполняется ниже

  el(id) { return document.getElementById(id); },

  saveSettings() {
    try { localStorage.setItem('win12.settings', JSON.stringify(this.settings)); } catch (e) { /* приватный режим */ }
  },

  /* ---------- фабрика DOM ---------- */
  h(tag, props = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v; /* ВАЖНО: innerHTML, не атрибут */
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'dataset') Object.assign(el.dataset, v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(3)) {
      if (c == null || c === false) continue;
      el.append(c.nodeType ? c : document.createTextNode(String(c)));
    }
    return el;
  },

  /* ---------- ЗВУК (WebAudio-синтез) ---------- */
  _ac: null,
  ac() {
    if (!this.settings.sounds) return null;
    try {
      if (!this._ac) this._ac = new (window.AudioContext || window.webkitAudioContext)();
      if (this._ac.state === 'suspended') this._ac.resume();
      return this._ac;
    } catch (e) { return null; }
  },
  beep(freq = 520, dur = 0.09, type = 'sine', vol = 0.14, delay = 0) {
    const ac = this.ac(); if (!ac) return;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    const v = vol * (this.settings.volume / 100);
    g.gain.setValueAtTime(0.0001, ac.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(Math.max(v, 0.0002), ac.currentTime + delay + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + delay + dur);
    o.connect(g); g.connect(ac.destination);
    o.start(ac.currentTime + delay); o.stop(ac.currentTime + delay + dur + 0.05);
  },
  chord(freqs, dur = 0.5, type = 'sine', vol = 0.1) {
    freqs.forEach((f, i) => this.beep(f, dur, type, vol, i * 0.06));
  },
  sounds: {
    startup() { Win12.chord([329.6, 415.3, 493.9, 659.3], 0.9, 'triangle', 0.09); },
    unlock()  { Win12.chord([523.3, 659.3], 0.35, 'sine', 0.08); },
    open()    { Win12.beep(620, 0.06, 'sine', 0.06); },
    close()   { Win12.beep(420, 0.07, 'sine', 0.06); },
    error()   { Win12.beep(180, 0.22, 'square', 0.07); },
    notify()  { Win12.chord([784, 988], 0.3, 'sine', 0.08); },
    click()   { Win12.beep(700, 0.04, 'sine', 0.045); },
  },

  /* ---------- ПРИМЕНЕНИЕ НАСТРОЕК ---------- */
  applyTheme() { document.body.classList.toggle('light', this.settings.theme === 'light'); },
  applyAccent() { document.documentElement.style.setProperty('--accent', this.settings.accent); },
  applyWallpaper() {
    const url = `url("${this.settings.wallpaper}")`;
    const w = this.el('wallpaper'); if (w) w.style.backgroundImage = url;
    const l = this.el('lockscreen'); if (l) l.style.backgroundImage = url;
  },
  applyBrightness() {
    const w = this.el('wallpaper');
    if (w) w.style.filter = `brightness(${(0.45 + 0.55 * this.settings.brightness / 100).toFixed(2)})`;
  },
  applyAll() {
    this.applyTheme(); this.applyAccent(); this.applyWallpaper(); this.applyBrightness();
  },

  /* ---------- ТОСТЫ ---------- */
  toast(appId, title, text, opts = {}) {
    const host = this.el('toasts'); if (!host) return;
    const app = this.apps[appId];
    const t = this.h('div', { class: 'toast', onclick: () => { close(); if (opts.onclick) opts.onclick(); } },
      this.h('img', { src: app ? app.icon : 'assets/icons/about.svg', alt: '' }),
      this.h('div', {},
        this.h('div', { class: 't-title' }, title),
        this.h('div', { class: 't-text' }, text)
      )
    );
    host.append(t);
    if (this.settings.sounds && !opts.silent) this.sounds.notify();
    let closed = false;
    function close() {
      if (closed) return; closed = true;
      t.classList.add('out');
      setTimeout(() => t.remove(), 320);
    }
    setTimeout(close, opts.timeout || 5200);
    return close;
  },
};

/* загрузка настроек с дефолтами */
Win12.settings = Object.assign({
  wallpaper: 'assets/wall-win12.jpg',
  theme: 'dark',
  accent: '#4cc2ff',
  sounds: true,
  nightlight: false,
  brightness: 100,
  volume: 60,
  wifi: true,
  bluetooth: false,
  airplane: false,
  pinned: ['explorer', 'browser', 'settings', 'notepad', 'calc', 'terminal', 'photos', 'music'],
  icons: {},          // позиции значков рабочего стола {appId:{x,y}}
  city: 'Ижевск',
  username: 'Дима',
  tbAlign: 'center',  // выравнивание панели задач
  solid: false,       // меньше прозрачности
  contrast: false,    // повышенный контраст
  bigtext: false,     // крупный текст
  screensaver: true,  // заставка при простое
  events: {},         // календарь {'YYYY-MM-DD': ['...']}
  notes: [],          // заметки
  contacts: [],       // контакты
  fs: null,           // пользовательская часть виртуальной ФС
  best: {},           // рекорды игр {snake, g2048, fifteen, mines}
}, (() => { try { return JSON.parse(localStorage.getItem('win12.settings') || '{}'); } catch (e) { return {}; } })());
Win12.saveSettings();

/* ---------- специальные возможности / панель задач ---------- */
Win12.applyAccessibility = function () {
  const b = document.body;
  b.classList.toggle('solid', !!this.settings.solid);
  b.classList.toggle('contrast', !!this.settings.contrast);
  b.classList.toggle('bigtext', !!this.settings.bigtext);
  const tb = this.el('taskbar');
  if (tb) tb.classList.toggle('tb-left', this.settings.tbAlign === 'left');
};
