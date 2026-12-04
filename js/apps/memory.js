/* ============================================================
   Windows 12 Concept — memory.js
   Меморина: найди пары
   ============================================================ */
'use strict';

Win12.apps.memory = {
  id: 'memory',
  name: 'Меморина',
  icon: 'assets/icons/memory.svg',
  cat: 'Игры',
  grad: 'linear-gradient(135deg,#ec4899,#8b5cf6)',
  w: 560, h: 600,

  EMOJI: ['🍎', '🚀', '🐱', '🌈', '⭐', '🎩', '🐸', '🔔', '🌵', '🍄', '🎲', '🧊'],

  mount(body, win) {
    let cards = [], flipped = [], matched = 0, moves = 0, lock = false, time = 0, timer = null, started = false;

    const board = Win12.h('div', { class: 'memory-board' });
    const movesEl = Win12.h('b', {}, '0');
    const pairsEl = Win12.h('b', {}, '0/12');
    const timeEl = Win12.h('b', {}, '0:00');
    const msg = Win12.h('div', { class: 'gm-msg' }, 'Открой две карты — найди одинаковые!');

    function shuffle() {
      const deck = [...this.EMOJI, ...this.EMOJI].sort(() => Math.random() - 0.5);
      cards = deck.map((e, i) => ({ id: i, emoji: e, open: false, done: false }));
    }
    function reset() {
      shuffle.call(this);
      flipped = []; matched = 0; moves = 0; lock = false; time = 0; started = true;
      movesEl.textContent = '0';
      pairsEl.textContent = '0/12';
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        time++;
        timeEl.textContent = Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
      }, 1000);
      msg.textContent = 'Игра идёт…';
      render();
    }
    function flip(i) {
      if (lock || cards[i].open || cards[i].done) return;
      if (!started) reset.call(this);
      cards[i].open = true;
      flipped.push(i);
      Win12.sounds.click();
      render();
      if (flipped.length === 2) {
        moves++;
        movesEl.textContent = String(moves);
        lock = true;
        const [a, b] = flipped;
        if (cards[a].emoji === cards[b].emoji) {
          setTimeout(() => {
            cards[a].done = cards[b].done = true;
            flipped = [];
            matched++;
            pairsEl.textContent = matched + '/12';
            lock = false;
            render();
            if (matched === 12) {
              clearInterval(timer);
              msg.textContent = `🎉 Все пары найдены за ${moves} ходов и ${time} сек!`;
              Win12.chord([523, 659, 784, 1046], 0.5, 'triangle', 0.1);
              Win12.Panels.notify('memory', 'Меморина', `Все пары за ${moves} ходов! 🎉`);
            }
          }, 350);
        } else {
          setTimeout(() => {
            cards[a].open = cards[b].open = false;
            flipped = [];
            lock = false;
            render();
          }, 700);
        }
      }
    }
    function render() {
      board.innerHTML = '';
      cards.forEach((c, i) => {
        const cell = Win12.h('button', {
          class: 'memory-card' + (c.open || c.done ? ' open' : '') + (c.done ? ' done' : ''),
          onclick: () => flip(i),
        }, c.open || c.done ? c.emoji : '');
        board.append(cell);
      });
    }

    body.append(Win12.h('div', { class: 'gm-wrap gm-center' },
      Win12.h('div', { class: 'gm-toprow' },
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Ходы'), movesEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Пары'), pairsEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Время'), timeEl),
        Win12.h('button', { class: 'ck-btn primary', onclick: () => reset.call(this) }, '🔄 Заново')
      ),
      board,
      msg
    ));
    shuffle.call(this);
    render();
    win._cleanup = () => { if (timer) clearInterval(timer); };
  },
  unmount(win) { if (win._cleanup) win._cleanup(); },
};
