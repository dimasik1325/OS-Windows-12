/* ============================================================
   Windows 12 Concept — fifteen.js
   Пятнашки (пазл 15)
   ============================================================ */
'use strict';

Win12.apps.fifteen = {
  id: 'fifteen',
  name: 'Пятнашки',
  icon: 'assets/icons/fifteen.svg',
  cat: 'Игры',
  grad: 'linear-gradient(135deg,#0ea5e9,#6366f1)',
  w: 440, h: 560,

  mount(body, win) {
    let tiles, moves, time, timer, playing;

    const board = Win12.h('div', { class: 'fifteen-board' });
    const movesEl = Win12.h('b', {}, '0');
    const timeEl = Win12.h('b', {}, '0:00');
    const bestEl = Win12.h('b', {}, String(Win12.settings.best.fifteen || '—'));
    const msg = Win12.h('div', { class: 'gm-msg' }, 'Собери числа от 1 до 15 по порядку');

    function solved() {
      for (let i = 0; i < 15; i++) if (tiles[i] !== i + 1) return false;
      return tiles[15] === 0;
    }
    function shuffle() {
      tiles = [...Array(15).keys()].map((x) => x + 1).concat([0]);
      /* 300 случайных валидных ходов — гарантирует решаемость */
      let hole = 15;
      for (let i = 0; i < 300; i++) {
        const hx = hole % 4, hy = Math.floor(hole / 4);
        const opts = [];
        if (hx > 0) opts.push(hole - 1);
        if (hx < 3) opts.push(hole + 1);
        if (hy > 0) opts.push(hole - 4);
        if (hy < 3) opts.push(hole + 4);
        const pick = opts[Math.floor(Math.random() * opts.length)];
        tiles[hole] = tiles[pick];
        tiles[pick] = 0;
        hole = pick;
      }
    }
    function reset() {
      shuffle();
      moves = 0; time = 0; playing = true;
      movesEl.textContent = '0';
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        time++;
        timeEl.textContent = Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
      }, 1000);
      msg.textContent = 'Игра идёт…';
      draw();
    }
    function tryMove(i) {
      if (!playing) return;
      const hx = tiles.indexOf(0);
      const dx = Math.abs((i % 4) - (hx % 4)), dy = Math.abs(Math.floor(i / 4) - Math.floor(hx / 4));
      if (dx + dy !== 1) return;
      tiles[hx] = tiles[i];
      tiles[i] = 0;
      moves++;
      movesEl.textContent = String(moves);
      Win12.sounds.click();
      draw();
      if (solved()) {
        playing = false;
        clearInterval(timer);
        msg.textContent = `🎉 Собрано за ${moves} ходов и ${time} сек!`;
        const key = 'fifteen';
        const prev = Win12.settings.best[key];
        if (!prev || moves < prev) {
          Win12.settings.best[key] = moves;
          Win12.saveSettings();
          bestEl.textContent = String(moves);
          Win12.Panels.notify('fifteen', 'Пятнашки', `Новый рекорд: ${moves} ходов!`);
        }
        Win12.chord([523, 659, 784], 0.4, 'triangle', 0.1);
      }
    }
    function draw() {
      board.innerHTML = '';
      tiles.forEach((v, i) => {
        if (v === 0) {
          board.append(Win12.h('div', { class: 'fifteen-cell hole' }));
          return;
        }
        const c = Win12.h('button', { class: 'fifteen-cell' }, String(v));
        c.addEventListener('click', () => tryMove(i));
        board.append(c);
      });
    }

    body.append(Win12.h('div', { class: 'gm-wrap gm-center' },
      Win12.h('div', { class: 'gm-toprow' },
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Ходы'), movesEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Время'), timeEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Рекорд'), bestEl),
      ),
      board,
      msg,
      Win12.h('button', { class: 'ck-btn primary', onclick: reset }, '🔀 Перемешать')
    ));
    /* стартовое перемешивание без таймера */
    shuffle();
    playing = false;
    draw();
    win._cleanup = () => { if (timer) clearInterval(timer); };
  },
  unmount(win) { if (win._cleanup) win._cleanup(); },
};
