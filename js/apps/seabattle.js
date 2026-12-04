/* ============================================================
   Windows 12 Concept — seabattle.js
   Морской бой против компьютера (умный ИИ с добиванием)
   ============================================================ */
'use strict';

Win12.apps.seabattle = {
  id: 'seabattle',
  name: 'Морской бой',
  icon: 'assets/icons/seabattle.svg',
  cat: 'Игры',
  grad: 'linear-gradient(135deg,#0c4a6e,#155e75)',
  w: 780, h: 560,

  SHIPS: [4, 3, 3, 2, 2, 2, 1, 1, 1, 1],

  mount(body, win) {
    let player, enemy, playerShips, enemyShips, turn = 'player', over = true;
    let pShots = new Set(), eShots = new Set();
    const AI_QUEUE = [];

    const pBoard = Win12.h('div', { class: 'sb-board' });
    const eBoard = Win12.h('div', { class: 'sb-board' });
    const msg = Win12.h('div', { class: 'gm-msg' }, 'Разместите корабли — начнём!');
    const pStat = Win12.h('b', {}, '10');
    const eStat = Win12.h('b', {}, '10');

    function placeShips(SHIPS) {
      const b = Array(100).fill(0);
      const ships = [];
      for (const len of SHIPS) {
        let placed = false;
        for (let tries = 0; tries < 800 && !placed; tries++) {
          const horiz = Math.random() < 0.5;
          const r = Math.floor(Math.random() * (horiz ? 10 : 11 - len));
          const c = Math.floor(Math.random() * (horiz ? 11 - len : 10));
          let ok = true;
          for (let k = -1; k <= len && ok; k++) {
            for (let dy = -1; dy <= 1 && ok; dy++) for (let dx = -1; dx <= 1 && ok; dx++) {
              const rr = r + (horiz ? 0 : k) + dy;
              const cc = c + (horiz ? k : 0) + dx;
              if (rr >= 0 && rr < 10 && cc >= 0 && cc < 10 && b[rr * 10 + cc]) ok = false;
            }
          }
          if (!ok) continue;
          const cells = [];
          for (let k = 0; k < len; k++) {
            const idx = (r + (horiz ? 0 : k)) * 10 + (c + (horiz ? k : 0));
            b[idx] = 1;
            cells.push(idx);
          }
          ships.push(cells);
          placed = true;
        }
      }
      return { b, ships };
    }
    function shipAlive(cells, shots) { return cells.some((c) => !shots.has(c)); }
    function countAlive(ships, shots) { return ships.filter((s) => shipAlive(s, shots)).length; }

    function newGame() {
      const p = placeShips(this.SHIPS);
      const e = placeShips(this.SHIPS);
      player = p.b; enemy = e.b;
      playerShips = p.ships; enemyShips = e.ships;
      pShots = new Set(); eShots = new Set();
      AI_QUEUE.length = 0;
      turn = 'player';
      over = false;
      pStat.textContent = '10';
      eStat.textContent = '10';
      msg.textContent = 'Ваш ход — клик по полю противника';
      render();
    }

    function render() {
      eBoard.innerHTML = '';
      pBoard.innerHTML = '';
      for (let i = 0; i < 100; i++) {
        /* поле игрока */
        const pCell = Win12.h('div', { class: 'sb-cell' + (player[i] ? ' ship' : '') });
        if (pShots.has(i)) pCell.classList.add(player[i] ? 'hit' : 'miss');
        pBoard.append(pCell);

        /* поле врага */
        const eCell = Win12.h('button', { class: 'sb-cell' });
        if (eShots.has(i)) {
          eCell.classList.add(enemy[i] ? 'hit' : 'miss');
          eCell.disabled = true;
        } else {
          eCell.addEventListener('click', () => playerShoot(i));
        }
        eBoard.append(eCell);
      }
    }

    function playerShoot(i) {
      if (over || turn !== 'player' || eShots.has(i)) return;
      eShots.add(i);
      if (enemy[i]) {
        const ship = enemyShips.find((s) => s.includes(i));
        if (!shipAlive(ship, eShots)) {
          msg.textContent = '💥 Корабль противника уничтожен! Стреляй ещё';
          Win12.Panels.notify('seabattle', 'Морской бой', 'Корабль противника потоплен! 💥');
        } else msg.textContent = '🎯 Попадание! Стреляй ещё';
        Win12.sounds.click();
      } else {
        Win12.sounds.close();
        msg.textContent = 'Мимо. Ход противника…';
        turn = 'enemy';
        setTimeout(aiShoot, 700);
      }
      eStat.textContent = String(countAlive(enemyShips, eShots));
      render();
      checkEnd();
    }

    function aiShoot() {
      if (over) return;
      let i;
      if (AI_QUEUE.length) i = AI_QUEUE.pop();
      else {
        do { i = Math.floor(Math.random() * 100); } while (pShots.has(i));
      }
      pShots.add(i);
      if (player[i]) {
        const r = Math.floor(i / 10), c = i % 10;
        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dy, dx]) => {
          const rr = r + dy, cc = c + dx;
          if (rr >= 0 && rr < 10 && cc >= 0 && cc < 10 && !pShots.has(rr * 10 + cc)) AI_QUEUE.push(rr * 10 + cc);
        });
        msg.textContent = '🔥 В вас попали!';
        setTimeout(aiShoot, 700);
      } else {
        msg.textContent = 'Противник промахнулся. Ваш ход!';
        turn = 'player';
      }
      pStat.textContent = String(countAlive(playerShips, pShots));
      render();
      checkEnd();
    }

    function checkEnd() {
      if (over) return;
      if (countAlive(enemyShips, eShots) === 0) {
        over = true;
        msg.textContent = '🏆 Победа! Флот противника уничтожен!';
        Win12.chord([523, 659, 784, 1046], 0.5, 'triangle', 0.1);
        Win12.Panels.notify('seabattle', 'Морской бой', '🏆 Победа! Флот противника уничтожен!');
      } else if (countAlive(playerShips, pShots) === 0) {
        over = true;
        msg.textContent = '💀 Ваш флот потоплен…';
        Win12.sounds.error();
      }
      if (over) render();
    }

    body.append(Win12.h('div', { class: 'gm-wrap' },
      Win12.h('div', { class: 'gm-side' },
        Win12.h('button', { class: 'ck-btn primary', onclick: () => newGame.call(this) }, '🔄 Новая игра'),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Ваш флот'), pStat),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Флот врага'), eStat),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Правила'),
          Win12.h('span', { style: { fontSize: '11px', fontWeight: '400' } },
            '10 кораблей у каждого. Попал — стреляешь ещё раз.')),
        msg
      ),
      Win12.h('div', { class: 'sb-wrap' },
        Win12.h('div', { class: 'sb-col' }, Win12.h('div', { class: 'sb-label' }, 'Ваш флот'), pBoard),
        Win12.h('div', { class: 'sb-col' }, Win12.h('div', { class: 'sb-label' }, 'Флот противника'), eBoard)
      )
    ));
    newGame.call(this);
  },
};
