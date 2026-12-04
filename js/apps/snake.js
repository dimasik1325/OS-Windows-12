/* ============================================================
   Windows 12 Concept — snake.js
   Змейка на canvas
   ============================================================ */
'use strict';

Win12.apps.snake = {
  id: 'snake',
  name: 'Змейка',
  icon: 'assets/icons/snake.svg',
  cat: 'Игры',
  grad: 'linear-gradient(135deg,#16a34a,#41d99a)',
  w: 480, h: 560,

  mount(body, win) {
    const N = 20, CELL = 20;
    let snake, dir, food, score, over, timer, started;

    const cv = Win12.h('canvas', { width: N * CELL, height: N * CELL, class: 'gm-canvas' });
    const ctx = cv.getContext('2d');
    const scoreEl = Win12.h('b', {}, '0');
    const bestEl = Win12.h('b', {}, String(Win12.settings.best.snake || 0));
    const msg = Win12.h('div', { class: 'gm-msg' }, 'Стрелки или WASD — управление');

    function placeFood() {
      do { food = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; }
      while (snake.some((s) => s.x === food.x && s.y === food.y));
    }
    function reset() {
      snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
      dir = { x: 1, y: 0 };
      score = 0; over = false; started = true;
      scoreEl.textContent = '0';
      msg.textContent = 'Идёт игра…';
      placeFood();
      restartTimer();
      draw();
    }
    function restartTimer() {
      clearInterval(timer);
      const speed = Math.max(70, 140 - score * 2);
      timer = setInterval(step, speed);
    }
    function step() {
      if (over) return;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      /* столкновения со стеной и с собой */
      if (head.x < 0 || head.y < 0 || head.x >= N || head.y >= N || snake.some((s) => s.x === head.x && s.y === head.y)) {
        over = true;
        clearInterval(timer);
        msg.textContent = `Игра окончена! Очки: ${score}. Enter — заново.`;
        if (score > (Win12.settings.best.snake || 0)) {
          Win12.settings.best.snake = score;
          Win12.saveSettings();
          bestEl.textContent = String(score);
          Win12.Panels.notify('snake', 'Змейка', `Новый рекорд: ${score}! 🐍`);
        }
        Win12.sounds.error();
        draw();
        return;
      }
      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score++;
        scoreEl.textContent = String(score);
        placeFood();
        restartTimer();
        Win12.sounds.click();
      } else snake.pop();
      draw();
    }
    function draw() {
      ctx.fillStyle = 'rgba(8,14,20,.92)';
      ctx.fillRect(0, 0, cv.width, cv.height);
      /* сетка */
      ctx.strokeStyle = 'rgba(255,255,255,.04)';
      for (let i = 0; i <= N; i++) {
        ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, cv.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(cv.width, i * CELL); ctx.stroke();
      }
      /* еда */
      ctx.fillStyle = '#f87171';
      ctx.beginPath();
      ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL / 2 - 3, 0, 7);
      ctx.fill();
      /* змейка */
      snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? '#a7f3d0' : `rgba(52,211,153,${1 - i / (snake.length + 4)})`;
        ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
      });
    }

    const key = (e) => {
      if (!Win12.WM.activeId || Win12.WM.wins.get(Win12.WM.activeId)?.appId !== 'snake') return;
      const map = {
        ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
        a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
      };
      if (e.key === 'Enter' && over) { reset(); return; }
      const m = map[e.key] || map[e.key.toLowerCase()];
      if (m && !(m[0] === -dir.x && m[1] === -dir.y)) { dir = { x: m[0], y: m[1] }; e.preventDefault(); }
    };
    document.addEventListener('keydown', this._key = key);

    /* кнопки для мыши/тача */
    const padBtn = (label, x, y) => Win12.h('button', {
      class: 'gm-pad-btn',
      onclick: () => { if (!(x === -dir.x && y === -dir.y)) dir = { x, y }; },
    }, label);

    body.append(Win12.h('div', { class: 'gm-wrap' },
      Win12.h('div', { class: 'gm-side' },
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Очки'), scoreEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Рекорд'), bestEl),
        Win12.h('button', { class: 'ck-btn primary', onclick: reset }, '▶ Играть'),
        Win12.h('div', { class: 'gm-pad' },
          Win12.h('div', {}), padBtn('↑', 0, -1), Win12.h('div', {}),
          padBtn('←', -1, 0), padBtn('↓', 0, 1), padBtn('→', 1, 0)
        )
      ),
      Win12.h('div', { class: 'gm-main' }, cv, msg)
    ));

    snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
    dir = { x: 1, y: 0 };
    placeFood();
    draw();
    win._cleanup = () => { clearInterval(timer); document.removeEventListener('keydown', this._key); };
  },
  unmount(win) { if (win._cleanup) win._cleanup(); },
};
