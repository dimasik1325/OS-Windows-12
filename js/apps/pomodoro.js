/* ============================================================
   Windows 12 Concept — pomodoro.js
   Помодоро-таймер с фазами
   ============================================================ */
'use strict';

Win12.apps.pomodoro = {
  id: 'pomodoro',
  name: 'Помодоро',
  icon: 'assets/icons/pomodoro.svg',
  cat: 'Работа',
  grad: 'linear-gradient(135deg,#dc2626,#f97316)',
  w: 480, h: 560,

  mount(body, win) {
    const R = 70, C = 2 * Math.PI * R;
    let phase = 'work';          // work | break
    let total = 25 * 60, left = total;
    let running = false, iv = null, sessions = 0;

    const cv = Win12.h('canvas', { width: 180, height: 180, class: 'pomo-cv' });
    const ctx = cv.getContext('2d');
    const face = Win12.h('div', { class: 'ck-timer-face' }, '25:00');
    const phaseEl = Win12.h('div', { class: 'pomo-phase' }, '🍅 Работа');
    const sessEl = Win12.h('div', { class: 'pomo-sess' }, 'Сессий сегодня: 0');

    function draw() {
      ctx.clearRect(0, 0, 180, 180);
      ctx.lineWidth = 10;
      ctx.strokeStyle = 'rgba(255,255,255,.12)';
      ctx.beginPath();
      ctx.arc(90, 90, R, 0, C);
      ctx.stroke();
      const frac = left / total;
      ctx.strokeStyle = phase === 'work' ? '#f87171' : '#4ade80';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(90, 90, R, -Math.PI / 2, -Math.PI / 2 + C * frac);
      ctx.stroke();
    }
    function fmt(s) { return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }

    function setPhase(p) {
      phase = p;
      total = p === 'work' ? durWork() * 60 : durBreak() * 60;
      left = total;
      phaseEl.textContent = p === 'work' ? '🍅 Работа' : '☕ Перерыв';
      phaseEl.style.color = p === 'work' ? '#f87171' : '#4ade80';
      face.textContent = fmt(left);
      draw();
    }
    const durWork = () => +(selWork.value || 25);
    const durBreak = () => +(selBreak.value || 5);

    function tick() {
      left--;
      face.textContent = fmt(Math.max(0, left));
      draw();
      if (left <= 0) {
        if (phase === 'work') {
          sessions++;
          sessEl.textContent = 'Сессий сегодня: ' + sessions;
          Win12.Panels.notify('pomodoro', 'Помодоро', 'Сессия завершена! Время перерыва ☕');
          setPhase('break');
        } else {
          Win12.Panels.notify('pomodoro', 'Помодоро', 'Перерыв закончен — за работу! 🍅');
          setPhase('work');
        }
        Win12.chord([880, 660], 0.4, 'triangle', 0.1);
        pause();
      }
    }
    function play() {
      if (running) return;
      running = true;
      btn.innerHTML = '⏸ Пауза';
      iv = setInterval(tick, 1000);
    }
    function pause() {
      running = false;
      btn.innerHTML = '▶ Старт';
      if (iv) { clearInterval(iv); iv = null; }
    }

    const btn = Win12.h('button', { class: 'ck-btn primary', onclick: () => (running ? pause() : play()) }, '▶ Старт');
    const selWork = Win12.h('select', { class: 'cal-input' },
      [15, 25, 30, 45, 50].map((m) => Win12.h('option', { value: String(m), selected: m === 25 }, `${m} мин`)));
    const selBreak = Win12.h('select', { class: 'cal-input' },
      [3, 5, 10, 15].map((m) => Win12.h('option', { value: String(m), selected: m === 5 }, `${m} мин`)));

    selWork.addEventListener('change', () => { pause(); setPhase('work'); });
    selBreak.addEventListener('change', () => { pause(); setPhase('break'); });

    setPhase('work');
    draw();

    body.append(Win12.h('div', { class: 'pomo-app' },
      Win12.h('div', { class: 'pomo-circle' }, cv, Win12.h('div', { class: 'pomo-inner' }, face)),
      phaseEl,
      Win12.h('div', { class: 'ck-row' },
        btn,
        Win12.h('button', { class: 'ck-btn', onclick: () => { pause(); setPhase(phase); } }, '↻ Сброс')
      ),
      Win12.h('div', { class: 'pomo-settings' },
        Win12.h('label', {}, 'Работа: ', selWork),
        Win12.h('label', {}, 'Перерыв: ', selBreak)
      ),
      sessEl
    ));
    win._stop = pause;
  },
  unmount(win) { if (win._stop) win._stop(); },
};
