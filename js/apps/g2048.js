/* ============================================================
   Windows 12 Concept — g2048.js
   2048: стрелки, счёт, рекорд
   ============================================================ */
'use strict';

Win12.apps.g2048 = {
  id: 'g2048',
  name: '2048',
  icon: 'assets/icons/g2048.svg',
  cat: 'Игры',
  grad: 'linear-gradient(135deg,#f59e0b,#ef4444)',
  w: 460, h: 600,

  COLORS: {
    2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563', 32: '#f67c5f', 64: '#f65e3b',
    128: '#edcf72', 256: '#edcc61', 512: '#edc850', 1024: '#edc53f', 2048: '#edc22e',
  },

  mount(body, win) {
    let grid, score, over, won;

    const scoreEl = Win12.h('b', {}, '0');
    const bestEl = Win12.h('b', {}, String(Win12.settings.best['g2048'] || 0));
    const board = Win12.h('div', { class: 'g2048-board' });
    const msg = Win12.h('div', { class: 'gm-msg' }, 'Стрелки — сдвиг плиток. Складывай одинаковые!');

    function spawn() {
      const empty = [];
      grid.forEach((row, y) => row.forEach((v, x) => { if (!v) empty.push([x, y]); }));
      if (!empty.length) return;
      const [x, y] = empty[Math.floor(Math.random() * empty.length)];
      grid[y][x] = Math.random() < 0.9 ? 2 : 4;
    }
    function reset() {
      grid = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
      score = 0; over = false; won = false;
      scoreEl.textContent = '0';
      msg.textContent = 'Игра идёт…';
      spawn(); spawn();
      draw();
    }
    function slide(row) {
      const a = row.filter(Boolean);
      let gained = 0;
      for (let i = 0; i < a.length - 1; i++) {
        if (a[i] === a[i + 1]) {
          a[i] *= 2;
          gained += a[i];
          if (a[i] === 2048 && !won) {
            won = true;
            msg.textContent = '🏆 2048 собрано! Продолжай!';
            Win12.Panels.notify('g2048', '2048', 'Плитка 2048 собрана! 🏆');
          }
          a.splice(i + 1, 1);
        }
      }
      while (a.length < 4) a.push(0);
      return [a, gained];
    }
    function move(dx, dy) {
      if (over) return;
      const before = JSON.stringify(grid);
      let gained = 0;
      for (let i = 0; i < 4; i++) {
        /* строка/столбец в направлении движения */
        let line = [];
        for (let j = 0; j < 4; j++) {
          if (dx === 1) line.push(grid[i][3 - j]);
          else if (dx === -1) line.push(grid[i][j]);
          else if (dy === 1) line.push(grid[3 - j][i]);
          else line.push(grid[j][i]);
        }
        const [merged, g] = slide(line);
        gained += g;
        for (let j = 0; j < 4; j++) {
          if (dx === 1) grid[i][3 - j] = merged[j];
          else if (dx === -1) grid[i][j] = merged[j];
          else if (dy === 1) grid[3 - j][i] = merged[j];
          else grid[j][i] = merged[j];
        }
      }
      if (JSON.stringify(grid) === before) return;
      score += gained;
      scoreEl.textContent = String(score);
      if (score > (Win12.settings.best['g2048'] || 0)) {
        Win12.settings.best['g2048'] = score;
        Win12.saveSettings();
        bestEl.textContent = String(score);
      }
      spawn();
      draw();
      if (gained) Win12.sounds.click();
      /* проверка game over */
      const canMove = ['L', 'R', 'U', 'D'].some(() => {
        const snap = JSON.stringify(grid);
        let ok = false;
        for (let i = 0; i < 4; i++) {
          const row = [...grid[i]];
          const [m] = slide(row);
          if (m.join() !== row.join()) ok = true;
        }
        const col = grid.map((r) => r[0]);
        void snap;
        return ok || col.length !== 4;
      });
      if (!canMove && !grid.flat().some((v, i, a) => a[i + 1] === v)) {
        /* простая проверка: есть ли соседние равные */
        let free = false;
        for (let y = 0; y < 4 && !free; y++) for (let x = 0; x < 4 && !free; x++) {
          if (x < 3 && grid[y][x] === grid[y][x + 1]) free = true;
          if (y < 3 && grid[y][x] === grid[y + 1][x]) free = true;
        }
        if (!free) {
          over = true;
          msg.textContent = `Ходов нет! Очки: ${score}`;
          Win12.sounds.error();
        }
      }
    }
    function draw() {
      board.innerHTML = '';
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        const v = grid[y][x];
        const c = Win12.h('div', { class: 'g2048-cell' + (v ? ' filled' : '') }, v ? String(v) : '');
        if (v) {
          c.style.background = Win12.apps.g2048.COLORS[v] || "#3c3a32";
          c.style.color = v <= 4 ? '#776e65' : '#f9f6f2';
          c.style.fontSize = v >= 1024 ? '22px' : v >= 128 ? '27px' : '32px';
        }
        board.append(c);
      }
    }

    document.addEventListener('keydown', this._key = (e) => {
      if (!Win12.WM.activeId || Win12.WM.wins.get(Win12.WM.activeId)?.appId !== 'g2048') return;
      const map = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (map[e.key]) { move(...map[e.key]); e.preventDefault(); }
    });

    body.append(Win12.h('div', { class: 'gm-wrap' },
      Win12.h('div', { class: 'gm-side' },
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Очки'), scoreEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Рекорд'), bestEl),
        Win12.h('button', { class: 'ck-btn primary', onclick: reset }, '↻ Заново'),
        Win12.h('div', { class: 'gm-pad' },
          Win12.h('div', {}), Win12.h('button', { class: 'gm-pad-btn', onclick: () => move(0, -1) }, '↑'), Win12.h('div', {}),
          Win12.h('button', { class: 'gm-pad-btn', onclick: () => move(-1, 0) }, '←'),
          Win12.h('button', { class: 'gm-pad-btn', onclick: () => move(0, 1) }, '↓'),
          Win12.h('button', { class: 'gm-pad-btn', onclick: () => move(1, 0) }, '→')
        )
      ),
      Win12.h('div', { class: 'gm-main' }, board, msg)
    ));
    reset();
    win._cleanup = () => document.removeEventListener('keydown', this._key);
  },
  unmount(win) { if (win._cleanup) win._cleanup(); },
};
