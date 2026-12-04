/* ============================================================
   Windows 12 Concept — sudoku.js
   Судоку: генерация, проверка, подсказки
   ============================================================ */
'use strict';

Win12.apps.sudoku = {
  id: 'sudoku',
  name: 'Судоку',
  icon: 'assets/icons/sudoku.svg',
  cat: 'Игры',
  grad: 'linear-gradient(135deg,#64748b,#38bdf8)',
  w: 520, h: 620,

  mount(body, win) {
    let grid, puzzle, solvedBoard, sel = null, mistakes = 0, startTime = 0, timer = null;

    const boardEl = Win12.h('div', { class: 'sudoku-board' });
    const timeEl = Win12.h('b', {}, '0:00');
    const missEl = Win12.h('b', {}, '0');
    const msg = Win12.h('div', { class: 'gm-msg' }, 'Заполни поле 9×9: в строках, столбцах и блоках 3×3 цифры не повторяются');

    /* --- решатель --- */
    function solve(b) {
      for (let i = 0; i < 81; i++) {
        if (!b[i]) {
          for (let v = 1; v <= 9; v++) {
            if (valid(b, i, v)) { b[i] = v; if (solve(b)) return true; b[i] = 0; }
          }
          return false;
        }
      }
      return true;
    }
    function valid(b, i, v) {
      const r = Math.floor(i / 9), c = i % 9;
      for (let j = 0; j < 9; j++) {
        if (b[r * 9 + j] === v || b[j * 9 + c] === v) return false;
      }
      const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
      for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
        if (b[(br + y) * 9 + bc + x] === v) return false;
      }
      return true;
    }
    function fullBoard() {
      const b = Array(81).fill(0);
      /* 3 диагональных блока — случайные перестановки */
      for (let block = 0; block < 9; block += 3) {
        const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
        let k = 0;
        for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
          b[(block + y) * 9 + block + x] = nums[k++];
        }
      }
      solve(b);
      return b;
    }
    function makePuzzle(diff) {
      solvedBoard = fullBoard();
      puzzle = [...solvedBoard];
      const remove = diff === 'Легко' ? 35 : diff === 'Средне' ? 45 : 52;
      const idx = [...Array(81).keys()].sort(() => Math.random() - 0.5).slice(0, remove);
      idx.forEach((i) => puzzle[i] = 0);
      grid = [...puzzle];
    }

    function render() {
      boardEl.innerHTML = '';
      for (let i = 0; i < 81; i++) {
        const r = Math.floor(i / 9), c = i % 9;
        const fixed = puzzle[i] !== 0;
        const cls = 'sudoku-cell' +
          (fixed ? ' fixed' : '') +
          (Math.floor(c / 3) !== Math.floor((c - 1) / 3) && c % 3 === 0 ? ' bl' : '') +
          (r % 3 === 0 && r > 0 ? ' bt' : '') +
          (sel === i ? ' selected' : '');
        const cell = Win12.h('button', { class: cls }, grid[i] ? String(grid[i]) : '');
        cell.addEventListener('click', () => { if (!fixed) { sel = i; render(); } });
        boardEl.append(cell);
      }
    }
    function input(v) {
      if (sel == null) return;
      if (grid[sel] === puzzle[sel] && puzzle[sel]) return;
      if (v === '⌫') { grid[sel] = 0; render(); return; }
      grid[sel] = v;
      if (v !== solvedBoard[sel]) {
        mistakes++;
        missEl.textContent = String(mistakes);
        Win12.sounds.error();
        grid[sel] = 0;
        render();
        return;
      }
      Win12.sounds.click();
      render();
      if (grid.join('') === solvedBoard.join('')) {
        clearInterval(timer);
        const t = Math.floor((Date.now() - startTime) / 1000);
        msg.textContent = `🎉 Решено за ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} с ${mistakes} ошибками!`;
        Win12.chord([523, 659, 784, 1046], 0.5, 'triangle', 0.1);
        Win12.Panels.notify('sudoku', 'Судоку', `Головоломка решена за ${Math.floor(t / 60)} мин ${t % 60} с!`);
      }
    }
    function restart(diff) {
      makePuzzle(diff);
      mistakes = 0; missEl.textContent = '0';
      sel = null;
      startTime = Date.now();
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        const t = Math.floor((Date.now() - startTime) / 1000);
        timeEl.textContent = Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
      }, 1000);
      msg.textContent = 'Игра идёт…';
      render();
    }

    /* клавиатура 1-9 и Backspace */
    document.addEventListener('keydown', this._key = (e) => {
      if (!Win12.WM.activeId || Win12.WM.wins.get(Win12.WM.activeId)?.appId !== 'sudoku') return;
      if (/^[1-9]$/.test(e.key)) input(+e.key);
      if (e.key === 'Backspace' || e.key === 'Delete') { input('⌫'); e.preventDefault(); }
    });

    const nums = Win12.h('div', { class: 'sudoku-nums' },
      [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => Win12.h('button', { class: 'sudoku-num', onclick: () => input(n) }, String(n)))
        .concat(Win12.h('button', { class: 'sudoku-num', onclick: () => input('⌫') }, '⌫'))
    );

    body.append(Win12.h('div', { class: 'gm-wrap gm-center' },
      Win12.h('div', { class: 'gm-toprow' },
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Время'), timeEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Ошибки'), missEl),
        ...['Легко', 'Средне', 'Сложно'].map((d) =>
          Win12.h('button', { class: 'ck-btn', onclick: () => restart(d) }, d))
      ),
      boardEl,
      nums,
      msg
    ));
    restart('Легко');
    win._cleanup = () => { clearInterval(timer); document.removeEventListener('keydown', this._key); };
  },
  unmount(win) { if (win._cleanup) win._cleanup(); },
};
