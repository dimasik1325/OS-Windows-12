/* ============================================================
   Windows 12 Concept — minesweeper.js
   Сапёр
   ============================================================ */
'use strict';

Win12.apps.minesweeper = {
  id: 'minesweeper',
  name: 'Сапёр',
  icon: 'assets/icons/minesweeper.svg',
  cat: 'Игры',
  grad: 'linear-gradient(135deg,#0a9e6e,#41d99a)',
  w: 560, h: 640,

  mount(body, win) {
    const DIFF = { 'Легко': [9, 9, 10], 'Средне': [12, 12, 24], 'Сложно': [16, 16, 40] };
    let diff = 'Легко';
    let grid = [], W = 9, H = 9, M = 10;
    let opened = 0, flags = 0, alive = true, won = false, started = false, time = 0, timer = null;

    const face = Win12.h('button', { class: 'ms-face', html: '🙂', title: 'Новая игра' });
    const minesLeft = Win12.h('b', {}, '010');
    const timeEl = Win12.h('b', {}, '000');
    const msg = Win12.h('div', { class: 'ms-msg' }, 'Откройте все клетки без мин!');
    const board = Win12.h('div', { class: 'ms-grid' });

    const COLORS = ['', '#4cc2ff', '#22c55e', '#ef4444', '#8b5cf6', '#f59e0b', '#14b8a6', '#ec4899', '#f3f5fb'];

    function reset() {
      [W, H, M] = DIFF[diff];
      grid = Array.from({ length: H }, () => Array.from({ length: W }, () => ({ mine: false, open: false, flag: false, n: 0 })));
      opened = 0; flags = 0; alive = true; won = false; started = false; time = 0;
      if (timer) { clearInterval(timer); timer = null; }
      face.innerHTML = '🙂';
      msg.textContent = 'Откройте все клетки без мин!';
      updateHUD();
      render();
    }

    function updateHUD() {
      minesLeft.textContent = String(Math.max(0, M - flags)).padStart(3, '0');
      timeEl.textContent = String(Math.min(999, time)).padStart(3, '0');
    }

    function plant(excludeX, excludeY) {
      let placed = 0;
      while (placed < M) {
        const x = Math.floor(Math.random() * W), y = Math.floor(Math.random() * H);
        if (grid[y][x].mine) continue;
        if (Math.abs(x - excludeX) <= 1 && Math.abs(y - excludeY) <= 1) continue;
        grid[y][x].mine = true; placed++;
      }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const yy = y + dy, xx = x + dx;
          if (yy >= 0 && yy < H && xx >= 0 && xx < W && grid[yy][xx].mine) n++;
        }
        grid[y][x].n = n;
      }
      started = true;
      timer = setInterval(() => { time++; updateHUD(); }, 1000);
    }

    function reveal(x, y) {
      const c = grid[y][x];
      if (c.open || c.flag) return;
      c.open = true; opened++;
      if (c.mine) { alive = false; return; }
      if (c.n === 0) {
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const yy = y + dy, xx = x + dx;
          if (yy >= 0 && yy < H && xx >= 0 && xx < W && !grid[yy][xx].open) reveal(xx, yy);
        }
      }
    }

    function checkWin() {
      if (opened === W * H - M) {
        won = true; alive = true;
        if (timer) clearInterval(timer);
        face.innerHTML = '😎';
        msg.textContent = `Победа за ${time} сек! 🎉`;
        Win12.chord([523, 659, 784, 1046], 0.5, 'triangle', 0.1);
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (grid[y][x].mine) grid[y][x].flag = true;
        flags = M; updateHUD(); render();
      }
    }

    function boom() {
      if (timer) clearInterval(timer);
      face.innerHTML = '😵';
      msg.textContent = 'Бум! Вы попали на мину. Попробуйте ещё раз.';
      Win12.sounds.error();
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (grid[y][x].mine) grid[y][x].open = true;
      render();
    }

    function render() {
      board.innerHTML = '';
      board.style.gridTemplateColumns = `repeat(${W}, 30px)`;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const c = grid[y][x];
        let cls = 'ms-cell' + (c.open ? ' open' : '');
        let html = '';
        if (c.open) {
          if (c.mine) { html = '💣'; cls += y === null ? '' : (alive === false && c.mine ? ' boom' : ' mine'); }
          else if (c.n > 0) { html = String(c.n); board.style; }
        } else if (c.flag) { html = '🚩'; cls += ' flag'; }
        const cell = Win12.h('button', { class: cls });
        if (html) cell.innerHTML = html;
        if (c.open && c.n > 0 && !c.mine) cell.style.color = COLORS[c.n];
        cell.addEventListener('click', () => {
          if (!alive || won || c.open || c.flag) return;
          if (!started) plant(x, y);
          reveal(x, y);
          if (!alive) boom();
          else { checkWin(); render(); }
        });
        cell.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          if (!alive || won || c.open) return;
          c.flag = !c.flag;
          flags += c.flag ? 1 : -1;
          updateHUD();
          render();
        });
        board.append(cell);
      }
    }

    face.addEventListener('click', reset);

    body.append(Win12.h('div', { class: 'mines' },
      Win12.h('div', { class: 'ms-top' }, minesLeft, face, timeEl),
      Win12.h('div', { class: 'ms-diff' },
        Object.keys(DIFF).map((d) => Win12.h('button', {
          class: d === diff ? 'active' : '',
          onclick: (e) => {
            diff = d;
            body.querySelectorAll('.ms-diff button').forEach((b) => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            reset();
          },
        }, d))
      ),
      board,
      msg
    ));
    reset();
  },
};
