/* ============================================================
   Windows 12 Concept — clock.js
   Часы, секундомер, таймер
   ============================================================ */
'use strict';

Win12.apps.clock = {
  id: 'clock',
  name: 'Часы',
  icon: 'assets/icons/clock.svg',
  cat: 'Утилиты',
  grad: 'linear-gradient(135deg,#1d2536,#3c4a63)',
  w: 680, h: 500,

  mount(body, win) {
    const tabs = Win12.h('div', { class: 'ck-tabs' });
    const page = Win12.h('div', { class: 'ck-page' });
    const cleanups = [];

    /* ---- мировые часы ---- */
    let clockTick = null;
    function showClock() {
      page.innerHTML = '';
      const big = Win12.h('div', { class: 'ck-big' }, '--:--:--');
      const date = Win12.h('div', { class: 'ck-date' }, '');
      const world = Win12.h('div', { class: 'ck-world' });
      const zones = [
        ['Ижевск', 'Europe/Samara'],
        ['Москва', 'Europe/Moscow'],
        ['Лондон', 'Europe/London'],
        ['Нью-Йорк', 'America/New_York'],
        ['Токио', 'Asia/Tokyo'],
      ];
      const upd = () => {
        const now = new Date();
        big.textContent = now.toLocaleTimeString('ru-RU');
        date.textContent = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        world.innerHTML = '';
        for (const [name, tz] of zones) {
          try {
            const t = now.toLocaleTimeString('ru-RU', { timeZone: tz, hour: '2-digit', minute: '2-digit' });
            world.append(Win12.h('div', { class: 'ck-city' },
              Win12.h('div', { class: 'c-name' }, name),
              Win12.h('div', { class: 'c-time' }, t)));
          } catch (e) { /* неизвестная зона */ }
        }
      };
      upd();
      clockTick = setInterval(upd, 1000);
      cleanups.push(() => clearInterval(clockTick));
      page.append(big, date, world);
    }

    /* ---- секундомер ---- */
    function showStopwatch() {
      page.innerHTML = '';
      let sw = 0, running = false, raf = null, last = 0;
      const fmt = (ms) => {
        const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60, cs = Math.floor(ms / 10) % 100;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
      };
      const face = Win12.h('div', { class: 'ck-stopwatch' }, '00:00.00');
      const laps = Win12.h('div', { class: 'ck-laps' });
      const upd = (ts) => {
        if (running) { sw += ts - last; last = ts; face.textContent = fmt(sw); raf = requestAnimationFrame(upd); }
      };
      const startStop = Win12.h('button', {
        class: 'ck-btn primary',
        onclick: () => {
          running = !running;
          if (running) { last = performance.now(); raf = requestAnimationFrame(upd); startStop.textContent = 'Стоп'; }
          else { cancelAnimationFrame(raf); startStop.textContent = 'Старт'; }
        },
      }, 'Старт');
      const lapBtn = Win12.h('button', {
        class: 'ck-btn',
        onclick: () => {
          const n = laps.children.length + 1;
          laps.append(Win12.h('div', { class: 'ck-lap' }, Win12.h('span', {}, 'Круг ' + n), Win12.h('span', {}, fmt(sw))));
          laps.scrollTop = laps.scrollHeight;
        },
      }, 'Круг');
      const resetBtn = Win12.h('button', {
        class: 'ck-btn',
        onclick: () => { running = false; cancelAnimationFrame(raf); sw = 0; face.textContent = '00:00.00'; laps.innerHTML = ''; startStop.textContent = 'Старт'; },
      }, 'Сброс');
      cleanups.push(() => cancelAnimationFrame(raf));
      page.append(face, Win12.h('div', { class: 'ck-row' }, startStop, lapBtn, resetBtn), laps);
    }

    /* ---- таймер ---- */
    function showTimer() {
      page.innerHTML = '';
      let total = 0, left = 0, iv = null;
      const face = Win12.h('div', { class: 'ck-timer-face' }, '00:00');
      const mins = Win12.h('input', { type: 'number', min: 0, max: 180, value: 5, placeholder: 'мин' });
      const secs = Win12.h('input', { type: 'number', min: 0, max: 59, value: 0, placeholder: 'сек' });
      const upd = () => {
        face.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
      };
      const start = Win12.h('button', {
        class: 'ck-btn primary',
        onclick: () => {
          if (iv) { clearInterval(iv); iv = null; start.textContent = 'Продолжить'; return; }
          if (left <= 0) total = left = (+mins.value || 0) * 60 + (+secs.value || 0);
          if (left <= 0) return;
          start.textContent = 'Пауза';
          iv = setInterval(() => {
            left--; upd();
            if (left <= 0) {
              clearInterval(iv); iv = null;
              Win12.chord([880, 880, 880], 0.5, 'square', 0.1);
              Win12.Panels.notify('clock', 'Таймер', 'Время вышло! ⏰');
              face.textContent = '00:00';
              left = 0;
              start.textContent = 'Старт';
            }
          }, 1000);
        },
      }, 'Старт');
      const reset = Win12.h('button', {
        class: 'ck-btn',
        onclick: () => { if (iv) clearInterval(iv); iv = null; left = 0; face.textContent = '00:00'; start.textContent = 'Старт'; },
      }, 'Сброс');
      cleanups.push(() => clearInterval(iv));
      page.append(
        Win12.h('div', { class: 'ck-timer-input' }, mins, Win12.h('span', { style: { color: 'var(--text-dim)' } }, 'мин'), secs, Win12.h('span', { style: { color: 'var(--text-dim)' } }, 'сек')),
        face,
        Win12.h('div', { class: 'ck-row' }, start, reset)
      );
    }

    const TABS = [['clock', '🌍 Часы', showClock], ['sw', '⏱ Секундомер', showStopwatch], ['tm', '⏳ Таймер', showTimer]];
    for (const [id, label, fn] of TABS) {
      const b = Win12.h('button', {
        onclick: () => {
          cleanups.forEach((c) => c()); cleanups.length = 0;
          tabs.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
          fn();
        },
      }, label);
      b.dataset.tab = id;
      tabs.append(b);
    }
    tabs.firstChild.classList.add('active');
    showClock();

    body.append(Win12.h('div', { class: 'clock-app' }, tabs, page));
  },

  unmount(win) {
    /* остановить интервалы/анимации при закрытии окна */
    cleanups.forEach((c) => c()); cleanups.length = 0;
  },
};
