/* ============================================================
   Windows 12 Concept — tetris.js
   Тетрис: 7 фигур, уровни, очки, превью
   ============================================================ */
'use strict';

Win12.apps.tetris = {
  id: 'tetris',
  name: 'Тетрис',
  icon: 'assets/icons/tetris.svg',
  cat: 'Игры',
  grad: 'linear-gradient(135deg,#7c3aed,#ec4899)',
  w: 520, h: 620,

  PIECES: [
    { m: [[1, 1, 1, 1]], c: '#41d4ff' },                   // I
    { m: [[1, 1], [1, 1]], c: '#ffd166' },                 // O
    { m: [[0, 1, 0], [1, 1, 1]], c: '#c084fc' },           // T
    { m: [[1, 0, 0], [1, 1, 1]], c: '#60a5fa' },           // J
    { m: [[0, 0, 1], [1, 1, 1]], c: '#fb923c' },           // L
    { m: [[0, 1, 1], [1, 1, 0]], c: '#34d399' },           // S
    { m: [[1, 1, 0], [0, 1, 1]], c: '#f87171' },           // Z
  ],

  mount(body, win) {
    const COLS = 10, ROWS = 20, CELL = 20;
    const P = this.PIECES;
    let grid, piece, nextPiece, px, py, score, lines, level, over, paused, timer, started;

    const cv = Win12.h('canvas', { width: COLS * CELL, height: ROWS * CELL, class: 'gm-canvas' });
    const cvNext = Win12.h('canvas', { width: 84, height: 84, class: 'gm-next' });
    const ctx = cv.getContext('2d');
    const nctx = cvNext.getContext('2d');
    const scoreEl = Win12.h('b', {}, '0');
    const linesEl = Win12.h('b', {}, '0');
    const levelEl = Win12.h('b', {}, '1');
    const bestEl = Win12.h('b', {}, String(Win12.settings.best.tetris || 0));
    const msg = Win12.h('div', { class: 'gm-msg' }, 'Стрелки — движение, ↑ — поворот, пробел — сброс. P — пауза.');

    function rotate(m) {
      const r = m.map((_, i) => m.map((__, j) => m[m.length - 1 - j][i]));
      return r;
    }
    function collide(m, ox, oy) {
      for (let y = 0; y < m.length; y++) for (let x = 0; x < m[y].length; x++) {
        if (!m[y][x]) continue;
        const gx = ox + x, gy = oy + y;
        if (gx < 0 || gx >= COLS || gy >= ROWS) return true;
        if (gy >= 0 && grid[gy][gx]) return true;
      }
      return false;
    }
    function spawn() {
      piece = nextPiece || P[Math.floor(Math.random() * P.length)];
      nextPiece = P[Math.floor(Math.random() * P.length)];
      px = Math.floor(COLS / 2 - piece.m[0].length / 2);
      py = 0;
      if (collide(piece.m, px, py)) gameOver();
      drawNext();
    }
    function merge() {
      piece.m.forEach((row, y) => row.forEach((v, x) => {
        if (v && py + y >= 0) grid[py + y][px + x] = piece.c;
      }));
      let cleared = 0;
      for (let y = ROWS - 1; y >= 0; y--) {
        if (grid[y].every(Boolean)) { grid.splice(y, 1); grid.unshift(Array(COLS).fill(0)); cleared++; y++; }
      }
      if (cleared) {
        lines += cleared;
        score += [0, 100, 300, 500, 800][cleared] * level;
        level = 1 + Math.floor(lines / 10);
        restartTimer();
        Win12.sounds.click();
      }
      scoreEl.textContent = String(score);
      linesEl.textContent = String(lines);
      levelEl.textContent = String(level);
      spawn();
      draw();
    }
    function drop() {
      if (over || paused) return;
      if (!collide(piece.m, px, py + 1)) py++;
      else merge();
      draw();
    }
    function hardDrop() {
      if (over || paused) return;
      while (!collide(piece.m, px, py + 1)) py++;
      merge();
      draw();
    }
    function move(dx) {
      if (over || paused) return;
      if (!collide(piece.m, px + dx, py)) { px += dx; draw(); }
    }
    function turn() {
      if (over || paused) return;
      const r = rotate(piece.m);
      if (!collide(r, px, py)) { piece = { m: r, c: piece.c }; draw(); }
    }
    function gameOver() {
      over = true;
      clearInterval(timer);
      msg.textContent = `Игра окончена! Очки: ${score}`;
      if (score > (Win12.settings.best.tetris || 0)) {
        Win12.settings.best.tetris = score;
        Win12.saveSettings();
        bestEl.textContent = String(score);
        Win12.Panels.notify('tetris', 'Тетрис', `Новый рекорд: ${score}! 🎉`);
      }
      Win12.sounds.error();
    }
    function restartTimer() {
      clearInterval(timer);
      timer = setInterval(drop, Math.max(120, 800 - (level - 1) * 70));
    }
    function reset() {
      grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
      nextPiece = null;
      score = 0; lines = 0; level = 1; over = false; paused = false; started = true;
      scoreEl.textContent = '0'; linesEl.textContent = '0'; levelEl.textContent = '1';
      msg.textContent = 'Идёт игра…';
      spawn();
      draw();
      restartTimer();
    }
    function drawCell(c, x, y, color) {
      c.fillStyle = color;
      c.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
      c.fillStyle = 'rgba(255,255,255,.25)';
      c.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, 3);
    }
    function draw() {
      ctx.fillStyle = 'rgba(10,12,24,.9)';
      ctx.fillRect(0, 0, cv.width, cv.height);
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        if (grid[y][x]) drawCell(ctx, x, y, grid[y][x]);
      }
      if (piece && !over) piece.m.forEach((row, y) => row.forEach((v, x) => {
        if (v && py + y >= 0) drawCell(ctx, px + x, py + y, piece.c);
      }));
    }
    function drawNext() {
      nctx.clearRect(0, 0, cvNext.width, cvNext.height);
      if (!nextPiece) return;
      const m = nextPiece.m, s = 18;
      const ox = (84 - m[0].length * s) / 2, oy = (84 - m.length * s) / 2;
      nctx.fillStyle = nextPiece.c;
      m.forEach((row, y) => row.forEach((v, x) => { if (v) nctx.fillRect(ox + x * s + 1, oy + y * s + 1, s - 2, s - 2); }));
    }

    document.addEventListener('keydown', this._key = (e) => {
      if (!Win12.WM.activeId || Win12.WM.wins.get(Win12.WM.activeId)?.appId !== 'tetris') return;
      if (e.key === 'ArrowLeft') { move(-1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { move(1); e.preventDefault(); }
      if (e.key === 'ArrowDown') { drop(); e.preventDefault(); }
      if (e.key === 'ArrowUp') { turn(); e.preventDefault(); }
      if (e.key === ' ') { hardDrop(); e.preventDefault(); }
      if (e.key.toLowerCase() === 'p') {
        paused = !paused;
        msg.textContent = paused ? 'Пауза' : 'Идёт игра…';
      }
      if (e.key === 'Enter' && over) reset();
    });

    const btnStart = Win12.h('button', { class: 'ck-btn primary', onclick: () => { reset(); btnStart.blur(); } }, '▶ Играть');

    body.append(Win12.h('div', { class: 'gm-wrap' },
      Win12.h('div', { class: 'gm-side' },
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Очки'), scoreEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Линии'), linesEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Уровень'), levelEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Рекорд'), bestEl),
        Win12.h('div', { class: 'gm-nextwrap' }, cvNext),
        btnStart
      ),
      Win12.h('div', { class: 'gm-main' }, cv, msg)
    ));

    /* стартовый рендер пустого поля */
    grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    draw();
    win._cleanup = () => { clearInterval(timer); document.removeEventListener('keydown', this._key); };
  },
  unmount(win) { if (win._cleanup) win._cleanup(); },
};
