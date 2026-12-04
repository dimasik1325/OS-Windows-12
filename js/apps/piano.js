/* ============================================================
   Windows 12 Concept — piano.js
   Пианино: 2 октавы, волны, запись и воспроизведение
   ============================================================ */
'use strict';

Win12.apps.piano = {
  id: 'piano',
  name: 'Пианино',
  icon: 'assets/icons/piano.svg',
  cat: 'Медиа',
  grad: 'linear-gradient(135deg,#1e293b,#4cc2ff)',
  w: 820, h: 380,

  NOTES: [
    { n: 'C4', f: 261.63 }, { n: 'D4', f: 293.66 }, { n: 'E4', f: 329.63 },
    { n: 'F4', f: 349.23 }, { n: 'G4', f: 392.0 }, { n: 'A4', f: 440.0 }, { n: 'B4', f: 493.88 },
    { n: 'C5', f: 523.25 }, { n: 'D5', f: 587.33 }, { n: 'E5', f: 659.25 },
    { n: 'F5', f: 698.46 }, { n: 'G5', f: 783.99 }, { n: 'A5', f: 880.0 }, { n: 'B5', f: 987.77 },
  ],
  BLACKS: [
    { after: 'C4', n: 'C#4', f: 277.18 }, { after: 'D4', n: 'D#4', f: 311.13 },
    { after: 'F4', n: 'F#4', f: 369.99 }, { after: 'G4', n: 'G#4', f: 415.30 }, { after: 'A4', n: 'A#4', f: 466.16 },
    { after: 'C5', n: 'C#5', f: 554.37 }, { after: 'D5', n: 'D#5', f: 622.25 },
    { after: 'F5', n: 'F#5', f: 739.99 }, { after: 'G5', n: 'G#5', f: 830.61 }, { after: 'A5', n: 'A#5', f: 932.33 },
  ],

  mount(body, win) {
    let wave = 'triangle';
    let recording = false;
    let recorded = [];
    let recStart = 0;
    const active = new Map(); /* freq → {osc, gain} */
    win._timers = [];

    const ac = () => { const a = Win12.ac(); return a ? { a } : null; };

    function noteOn(freq) {
      if (active.has(freq)) return;
      const ctxA = ac();
      if (!ctxA) return;
      const { a } = ctxA;
      const o = a.createOscillator(), g = a.createGain();
      o.type = wave;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, a.currentTime);
      g.gain.exponentialRampToValueAtTime(0.22, a.currentTime + 0.02);
      o.connect(g); g.connect(a.destination);
      o.start();
      active.set(freq, { o, g });
      if (recording) recorded.push({ f: freq, t: Date.now() - recStart });
    }
    function noteOff(freq) {
      const a = active.get(freq);
      if (!a) return;
      const { a: acx, o, g } = { a: Win12.ac(), o: a.o, g: a.g };
      try {
        g.gain.exponentialRampToValueAtTime(0.0001, acx.currentTime + 0.25);
        o.stop(acx.currentTime + 0.3);
      } catch (e) { /* уже остановлен */ }
      active.delete(freq);
    }
    function noteClick(freq) { noteOn(freq); setTimeout(() => noteOff(freq), 350); }

    /* клавиатура: белые и чёрные */
    const kb = Win12.h('div', { class: 'piano-kb' });
    const whites = this.NOTES;
    const blacks = this.BLACKS;
    whites.forEach((nt) => {
      const k = Win12.h('button', {
        class: 'piano-key white',
        onpointerdown: () => noteOn(nt.f),
        onpointerup: () => noteOff(nt.f),
        onpointerleave: () => noteOff(nt.f),
      }, Win12.h('span', {}, nt.n));
      k.dataset.freq = nt.f;
      kb.append(k);
      const bi = blacks.findIndex((b) => b.after === nt.n);
      void bi;
    });
    /* чёрные — абсолютно позиционированы */
    whites.forEach((nt, i) => {
      const b = blacks.filter((bl) => bl.after === nt.n)[0];
      if (!b) return;
      const k = Win12.h('button', {
        class: 'piano-key black',
        style: { left: `calc(${(i + 1) * (100 / whites.length)}% - 14px)` },
        onpointerdown: () => noteOn(b.f),
        onpointerup: () => noteOff(b.f),
        onpointerleave: () => noteOff(b.f),
      });
      k.dataset.freq = b.f;
      kb.append(k);
    });

    /* игра с клавиатуры ПК */
    const KEYMAP = { z: 0, s: 1, x: 2, d: 3, c: 4, v: 5, g: 6, b: 7, h: 8, n: 9, j: 10, m: 11, ',': 12, l: 13 };
    const BLACKMAP = { 1: 0, 2: 1, 4: 2, 5: 3, 6: 4, 8: 5, 9: 6, 0: 7, o: 8, p: 9 };
    const kd = (e) => {
      if (!Win12.WM.activeId || Win12.WM.wins.get(Win12.WM.activeId)?.appId !== 'piano') return;
      if (e.repeat) return;
      const wi = KEYMAP[e.key.toLowerCase()];
      if (wi != null) noteOn(whites[wi].f);
      const bi2 = BLACKMAP[e.key.toLowerCase()];
      if (bi2 != null && blacks[bi2]) noteOn(blacks[bi2].f);
    };
    const ku = (e) => {
      const wi = KEYMAP[e.key.toLowerCase()];
      if (wi != null) noteOff(whites[wi].f);
      const bi2 = BLACKMAP[e.key.toLowerCase()];
      if (bi2 != null && blacks[bi2]) noteOff(blacks[bi2].f);
    };
    document.addEventListener('keydown', this._kd = kd);
    document.addEventListener('keyup', this._ku = ku);

    /* волновая форма */
    const waveSel = Win12.h('select', { class: 'cal-input' },
      [['triangle', '∿ Мягкий'], ['sine', '〜 Чистый'], ['square', '⊓ Пиксельный'], ['sawtooth', '⌁ Резкий']]
        .map(([v, l]) => Win12.h('option', { value: v, selected: v === 'triangle' }, l)));
    waveSel.addEventListener('change', () => wave = waveSel.value);

    /* запись */
    const recBtn = Win12.h('button', { class: 'ck-btn', onclick: () => {
      recording = !recording;
      if (recording) { recorded = []; recStart = Date.now(); recBtn.textContent = '⏺ Остановить'; recBtn.style.color = '#ef4444'; }
      else { recBtn.textContent = '⏺ Запись'; recBtn.style.color = ''; if (recorded.length) playBtn.disabled = false; }
    } }, '⏺ Запись');
    const playBtn = Win12.h('button', { class: 'ck-btn', disabled: true, onclick: () => {
      if (!recorded.length) return;
      recorded.forEach((r) => {
        const t = setTimeout(() => noteClick(r.f), r.t);
        win._timers.push(t);
      });
    } }, '▶ Воспроизвести');

    body.append(Win12.h('div', { class: 'piano-app' },
      Win12.h('div', { class: 'notes-top' }, waveSel, recBtn, playBtn,
        Win12.h('span', { style: { color: 'var(--text-faint)', fontSize: '11px' } }, 'Клавиши ПК: Z S X D C V… и 1 2 4 5…')),
      Win12.h('div', { class: 'piano-wrap' }, kb)
    ));
  },

  unmount(win) {
    document.removeEventListener('keydown', this._kd);
    document.removeEventListener('keyup', this._ku);
    if (win._timers) win._timers.forEach((t) => clearTimeout(t));
  },
};
