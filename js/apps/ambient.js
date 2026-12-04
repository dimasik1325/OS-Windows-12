/* ============================================================
   Windows 12 Concept — ambient.js
   Атмосферные звуки: дождь, волны, лес, ветер, костёр
   Весь шум синтезируется WebAudio
   ============================================================ */
'use strict';

Win12.apps.ambient = {
  id: 'ambient',
  name: 'Атмосфера',
  icon: 'assets/icons/ambient.svg',
  cat: 'Медиа',
  grad: 'linear-gradient(135deg,#0284c7,#155e75)',
  w: 560, h: 520,

  CHANNELS: [
    { id: 'rain',   name: '🌧 Дождь',  vol: 0.5 },
    { id: 'waves',  name: '🌊 Волны',  vol: 0.5 },
    { id: 'forest', name: '🌲 Лес',    vol: 0.4 },
    { id: 'wind',   name: '🍃 Ветер',  vol: 0.4 },
    { id: 'fire',   name: '🔥 Костёр', vol: 0.4 },
  ],

  mount(body, win) {
    let master = null;
    const nodes = {};   /* id → {src, gain, extra:[], timers:[]} */
    win._timers = [];

    function noiseBuffer(a, brown) {
      const len = a.sampleRate * 2;
      const buf = a.createBuffer(1, len, a.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
        else d[i] = w;
      }
      return buf;
    }

    function ensureMaster() {
      const a = Win12.ac();
      if (!a) return null;
      if (!master) {
        master = a.createGain();
        master.gain.value = 0.9;
        master.connect(a.destination);
      }
      return a;
    }

    function start(id) {
      const a = ensureMaster();
      if (!a || nodes[id]) return;
      const src = a.createBufferSource();
      src.buffer = noiseBuffer(a, id === 'waves' || id === 'fire');
      src.loop = true;
      const gain = a.createGain();
      const filt = a.createBiquadFilter();
      const extra = [];
      const timers = [];

      if (id === 'rain') {
        filt.type = 'lowpass'; filt.frequency.value = 4200;
        /* капли: случайные короткие пинги */
        const t = setInterval(() => {
          const o = a.createOscillator(), g = a.createGain();
          o.frequency.value = 1500 + Math.random() * 2500;
          g.gain.setValueAtTime(0.03, a.currentTime);
          g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.08);
          o.connect(g); g.connect(master);
          o.start(); o.stop(a.currentTime + 0.1);
        }, 240);
        timers.push(t);
      } else if (id === 'waves') {
        filt.type = 'lowpass'; filt.frequency.value = 900;
        /* медленная волна громкости */
        const lfo = a.createOscillator(), lg = a.createGain();
        lfo.frequency.value = 0.12;
        lg.gain.value = 0.35;
        lfo.connect(lg); lg.connect(gain.gain);
        lfo.start();
        extra.push(lfo);
      } else if (id === 'forest') {
        filt.type = 'lowpass'; filt.frequency.value = 700;
        /* птички */
        const t = setInterval(() => {
          if (Math.random() < 0.4) return;
          const o = a.createOscillator(), g = a.createGain();
          const f0 = 1800 + Math.random() * 1400;
          o.frequency.setValueAtTime(f0, a.currentTime);
          o.frequency.exponentialRampToValueAtTime(f0 * 1.5, a.currentTime + 0.12);
          g.gain.setValueAtTime(0.05, a.currentTime);
          g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.25);
          o.connect(g); g.connect(master);
          o.start(); o.stop(a.currentTime + 0.3);
        }, 1400);
        timers.push(t);
      } else if (id === 'wind') {
        filt.type = 'bandpass'; filt.frequency.value = 420; filt.Q.value = 1.4;
        const lfo = a.createOscillator(), lg = a.createGain();
        lfo.frequency.value = 0.07;
        lg.gain.value = 260;
        lfo.connect(lg); lg.connect(filt.frequency);
        lfo.start();
        extra.push(lfo);
      } else if (id === 'fire') {
        filt.type = 'lowpass'; filt.frequency.value = 800;
        /* потрескивание */
        const t = setInterval(() => {
          if (Math.random() < 0.5) return;
          const o = a.createOscillator(), g = a.createGain();
          o.type = 'square';
          o.frequency.value = 800 + Math.random() * 2200;
          g.gain.setValueAtTime(0.025, a.currentTime);
          g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.04);
          o.connect(g); g.connect(master);
          o.start(); o.stop(a.currentTime + 0.05);
        }, 150);
        timers.push(t);
      }

      src.connect(filt); filt.connect(gain); gain.connect(master);
      src.start();
      nodes[id] = { src, gain, extra, timers };
      win._timers.push(...timers);
    }

    function stop(id) {
      const n = nodes[id];
      if (!n) return;
      try { n.src.stop(); } catch (e) {}
      n.extra.forEach((o) => { try { o.stop(); } catch (e) {} });
      n.timers.forEach((t) => clearInterval(t));
      n.gain.disconnect();
      delete nodes[id];
    }

    /* UI */
    const rows = Win12.h('div', { class: 'amb-list' });
    const btns = {}, sliders = {};
    this.CHANNELS.forEach((ch) => {
      const btn = Win12.h('button', { class: 'qp-toggle on-style' }, '');
      const toggle = Win12.h('button', { class: 'amb-toggle' }, ch.name);
      const slider = Win12.h('input', { type: 'range', min: 0, max: 100, value: ch.vol * 100 });
      const sync = () => slider.style.setProperty('--fill', slider.value + '%');
      sync();
      toggle.addEventListener('click', () => {
        if (nodes[ch.id]) {
          stop(ch.id);
          toggle.classList.remove('on');
        } else {
          start(ch.id);
          toggle.classList.add('on');
          Win12.sounds.click();
        }
      });
      slider.addEventListener('input', () => {
        sync();
        if (nodes[ch.id]) nodes[ch.id].gain.gain.value = ch.vol * slider.value / 100;
      });
      btns[ch.id] = toggle;
      sliders[ch.id] = slider;
      rows.append(Win12.h('div', { class: 'amb-row' }, toggle, slider));
    });

    const stopAll = () => Object.keys(nodes).forEach(stop);
    body.append(Win12.h('div', { class: 'ambient-app' },
      Win12.h('h2', { style: { fontSize: '17px', textAlign: 'center' } }, 'Атмосферные звуки'),
      Win12.h('div', { style: { fontSize: '12px', color: 'var(--text-faint)', textAlign: 'center' } },
        'Все шумы и капли синтезируются на лету — никакого mp3'),
      rows,
      Win12.h('button', { class: 'ck-btn', onclick: stopAll }, '⏹ Остановить всё')
    ));
    win._stopAll = stopAll;
  },
  unmount(win) {
    if (win._stopAll) win._stopAll();
    if (win._timers) win._timers.forEach((t) => clearInterval(t));
  },
};
