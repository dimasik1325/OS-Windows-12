/* ============================================================
   Windows 12 Concept — music.js
   Музыка с генеративным синтезатором (WebAudio)
   ============================================================ */
'use strict';

Win12.apps.music = {
  id: 'music',
  name: 'Музыка',
  icon: 'assets/icons/music.svg',
  cat: 'Медиа',
  grad: 'linear-gradient(135deg,#a955ff,#ff6ea9)',
  w: 780, h: 500, pinned: true, core: true,

  TRACKS: [
    { name: 'Neon Horizon',      artist: 'Win12 Sessions', emoji: '🌆', bpm: 110, dur: 212, grad: 'linear-gradient(135deg,#2f6ff0,#9d6bff)', scale: [220, 261.6, 293.7, 329.6, 392, 440] },
    { name: 'Fluent Glass',      artist: 'Win12 Sessions', emoji: '🧊', bpm: 84,  dur: 248, grad: 'linear-gradient(135deg,#0ea5e9,#22d3ee)', scale: [261.6, 293.7, 329.6, 392, 440, 523.3] },
    { name: 'Midnight Bloom',    artist: 'Win12 Sessions', emoji: '🌸', bpm: 96,  dur: 224, grad: 'linear-gradient(135deg,#7c3aed,#ec4899)', scale: [293.7, 349.2, 392, 440, 523.3, 587.3] },
    { name: 'Terminal Velocity', artist: 'Win12 Sessions', emoji: '💻', bpm: 128, dur: 189, grad: 'linear-gradient(135deg,#1f2937,#0ea5e9)', scale: [329.6, 392, 440, 493.9, 587.3, 659.3] },
    { name: 'Udmurt Nights',     artist: 'Win12 Sessions', emoji: '🌲', bpm: 100, dur: 236, grad: 'linear-gradient(135deg,#f59e0b,#16a34a)', scale: [246.9, 293.7, 329.6, 392, 440, 493.9] },
    { name: 'Startup Chime',     artist: 'Win12 Sessions', emoji: '🔔', bpm: 60,  dur: 164, grad: 'linear-gradient(135deg,#16a34a,#4cc2ff)', scale: [261.6, 329.6, 392, 440, 523.3, 659.3] },
  ],

  mount(body, win) {
    const TR = this.TRACKS;
    let cur = 0;
    let playing = false;
    let elapsed = 0;
    let beatTimer = null;
    let tickTimer = null;
    let beat = 0;

    /* --- список треков --- */
    const listEl = Win12.h('div', { class: 'mu-list' });
    const rows = [];
    function renderList() {
      listEl.innerHTML = '';
      TR.forEach((t, i) => {
        const r = Win12.h('button', {
          class: 'mu-track' + (i === cur ? ' playing' : ''),
          onclick: () => { cur = i; elapsed = 0; renderList(); if (playing) startBeat(); syncPlayer(); },
        },
          Win12.h('div', { class: 'mu-ico', style: { background: t.grad } }, t.emoji),
          Win12.h('div', { style: { minWidth: 0 } },
            Win12.h('div', { class: 'mu-name' }, t.name),
            Win12.h('div', { class: 'mu-artist' }, t.artist)
          )
        );
        rows[i] = r;
        listEl.append(r);
      });
    }

    /* --- плеер --- */
    const art = Win12.h('div', { class: 'mu-art' });
    const title = Win12.h('div', { class: 'mu-title' });
    const artist = Win12.h('div', { class: 'mu-artist2' });

    const seek = Win12.h('input', { type: 'range', min: 0, max: 1000, value: 0 });
    seek.style.width = '100%';
    const t1 = Win12.h('span', {}, '0:00');
    const t2 = Win12.h('span', {}, '0:00');
    const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

    const viz = Win12.h('div', { class: 'mu-viz' },
      Array.from({ length: 14 }, () => Win12.h('i')));

    const btnPrev = Win12.h('button', { class: 'mu-btn', html: '⏮' });
    const btnPlay = Win12.h('button', { class: 'mu-btn big', html: '▶' });
    const btnNext = Win12.h('button', { class: 'mu-btn', html: '⏭' });

    function syncPlayer() {
      const t = TR[cur];
      art.style.background = t.grad;
      art.textContent = t.emoji;
      title.textContent = t.name;
      artist.textContent = t.artist + ' · Windows 12 Sessions';
      t2.textContent = fmt(t.dur);
      btnPlay.innerHTML = playing ? '⏸' : '▶';
      art.classList.toggle('playing', playing);
      rows.forEach((r, i) => r.classList.toggle('playing', i === cur));
    }

    function startBeat() {
      stopBeat();
      const t = TR[cur];
      const step = 60000 / t.bpm / 2;
      beatTimer = setInterval(() => {
        const s = t.scale;
        const pattern = [0, 2, 4, 3, 5, 4, 2, 1];
        const note = s[pattern[beat % pattern.length]] * (beat % 16 < 8 ? 1 : 1.189);
        Win12.beep(note, step / 1000 * 0.85, 'triangle', 0.055);
        if (beat % 4 === 0) Win12.beep(s[0] / 2, step / 1000 * 1.7, 'sine', 0.085);
        if (beat % 8 === 6) Win12.beep(s[4] * 2, step / 1000 * 0.4, 'square', 0.02);
        for (const b of viz.children) {
          b.style.height = (6 + Math.random() * 30) + 'px';
        }
        beat++;
      }, step);
    }
    function stopBeat() {
      if (beatTimer) { clearInterval(beatTimer); beatTimer = null; }
      for (const b of viz.children) b.style.height = '4px';
    }

    function tick() {
      elapsed += 0.25;
      const t = TR[cur];
      if (elapsed >= t.dur) { nextTrack(); return; }
      t1.textContent = fmt(elapsed);
      seek.value = Math.round(elapsed / t.dur * 1000);
      seek.style.setProperty('--fill', (elapsed / t.dur * 100) + '%');
    }

    function play() {
      playing = true;
      Win12.ac(); /* разбудить аудио по жесту пользователя */
      startBeat();
      tickTimer = setInterval(tick, 250);
      syncPlayer();
    }
    function pause() {
      playing = false;
      stopBeat();
      if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
      syncPlayer();
    }
    function nextTrack() { cur = (cur + 1) % TR.length; elapsed = 0; renderList(); syncPlayer(); if (playing) startBeat(); }
    function prevTrack() {
      if (elapsed > 4) { elapsed = 0; }
      else cur = (cur + TR.length - 1) % TR.length;
      elapsed = 0; renderList(); syncPlayer(); if (playing) startBeat();
    }

    btnPlay.addEventListener('click', () => (playing ? pause() : play()));
    btnNext.addEventListener('click', nextTrack);
    btnPrev.addEventListener('click', prevTrack);
    seek.addEventListener('input', () => {
      const t = TR[cur];
      elapsed = seek.value / 1000 * t.dur;
      seek.style.setProperty('--fill', (seek.value / 10) + '%');
      t1.textContent = fmt(elapsed);
    });

    /* остановка при закрытии окна */
    win._stopMusic = pause;

    const player = Win12.h('div', { class: 'mu-player' },
      art,
      Win12.h('div', { class: 'mu-meta' }, title, artist),
      viz,
      Win12.h('div', { class: 'mu-seek' }, seek,
        Win12.h('div', { class: 'mu-times' }, t1, t2)),
      Win12.h('div', { class: 'mu-controls' }, btnPrev, btnPlay, btnNext)
    );

    body.append(Win12.h('div', { class: 'music' }, listEl, player));
    renderList();
    syncPlayer();
  },

  unmount(win) {
    if (win._stopMusic) win._stopMusic();
  },
};
