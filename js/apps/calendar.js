/* ============================================================
   Windows 12 Concept — calendar.js
   Календарь с событиями (сохраняются)
   ============================================================ */
'use strict';

Win12.apps.calendar = {
  id: 'calendar',
  name: 'Календарь',
  icon: 'assets/icons/calendar.svg',
  cat: 'Работа',
  grad: 'linear-gradient(135deg,#1d4ed8,#41d4ff)',
  w: 720, h: 540,

  mount(body, win) {
    let view = new Date();
    let selDate = null;

    const grid = Win12.h('div', { class: 'cal-app-grid' });
    const head = Win12.h('div', { class: 'cal-app-head' });
    const side = Win12.h('div', { class: 'cal-app-side' });

    const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const events = () => Win12.settings.events || (Win12.settings.events = {});
    const evOf = (d) => events()[key(d)] || [];

    function renderHead() {
      head.innerHTML = '';
      const name = view.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });
      head.append(
        Win12.h('button', { class: 'ex-nav', onclick: () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); render(); } }, '←'),
        Win12.h('span', { class: 'cal-app-title' }, name.charAt(0).toUpperCase() + name.slice(1)),
        Win12.h('button', { class: 'ex-nav', onclick: () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); render(); } }, '→'),
        Win12.h('button', { class: 'ck-btn', onclick: () => { view = new Date(); selDate = null; render(); } }, 'Сегодня')
      );
    }

    function renderGrid() {
      grid.innerHTML = '';
      for (const d of ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']) {
        grid.append(Win12.h('div', { class: 'cal-app-dow' }, d));
      }
      const first = new Date(view.getFullYear(), view.getMonth(), 1);
      const offset = (first.getDay() + 6) % 7;
      const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      const todayK = key(new Date());
      for (let i = 0; i < 42; i++) {
        const dayNum = i - offset + 1;
        const valid = dayNum >= 1 && dayNum <= days;
        const d = valid ? new Date(view.getFullYear(), view.getMonth(), dayNum) : null;
        const hasEv = d && evOf(d).length > 0;
        const cell = Win12.h('button', {
          class: 'cal-app-day' + (!valid ? ' other' : '') +
            (d && key(d) === todayK ? ' today' : '') +
            (d && selDate && key(d) === key(selDate) ? ' selected' : ''),
          disabled: !valid,
        },
          Win12.h('span', {}, valid ? String(dayNum) : ''),
          hasEv ? Win12.h('span', { class: 'cal-dot' }) : null
        );
        if (d) cell.addEventListener('click', () => { selDate = d; render(); });
        grid.append(cell);
      }
    }

    function renderSide() {
      side.innerHTML = '';
      if (!selDate) {
        side.append(
          Win12.h('div', { class: 'st-nav-title' }, 'События'),
          Win12.h('div', { class: 'nc-empty' }, 'Выберите день в календаре,\nчтобы добавить событие'),
          Win12.h('div', { class: 'cal-upcoming' },
            Win12.h('div', { class: 'st-nav-title' }, 'Ближайшие'),
            upcomingList()
          )
        );
        return;
      }
      const list = evOf(selDate);
      const input = Win12.h('input', {
        class: 'cal-input', placeholder: 'Новое событие…',
        onkeydown: (e) => { if (e.key === 'Enter') btnAdd.click(); },
      });
      const timeInput = Win12.h('input', { class: 'cal-input time', placeholder: '10:00' });
      const btnAdd = Win12.h('button', {
        class: 'st-btn',
        onclick: () => {
          const v = input.value.trim();
          if (!v) return;
          const k = key(selDate);
          const t = timeInput.value.trim();
          events()[k] = [...(events()[k] || []), t ? `${t} — ${v}` : v];
          Win12.saveSettings();
          Win12.sounds.notify();
          render();
        },
      }, '＋ Добавить');

      side.append(
        Win12.h('div', { class: 'st-nav-title' }, selDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'long' })),
        Win12.h('div', { class: 'cal-form' }, timeInput, input, btnAdd),
        Win12.h('div', { class: 'cal-list' },
          list.length ? list.map((ev, i) => Win12.h('div', { class: 'cal-event' },
            Win12.h('span', {}, ev),
            Win12.h('button', {
              class: 'nc-x',
              onclick: () => {
                const k = key(selDate);
                events()[k] = events()[k].filter((x) => x !== ev);
                if (!events()[k].length) delete events()[k];
                Win12.saveSettings();
                render();
              },
            }, '✕')
          )) : Win12.h('div', { class: 'nc-empty' }, 'Пока ничего не запланировано')
        ),
        Win12.h('div', { class: 'cal-upcoming' },
          Win12.h('div', { class: 'st-nav-title' }, 'Ближайшие'),
          upcomingList()
        )
      );
    }

    function upcomingList() {
      const all = [];
      for (const [k, arr] of Object.entries(events())) {
        arr.forEach((t) => all.push({ k, t }));
      }
      all.sort((a, b) => a.k.localeCompare(b.k));
      const today = key(new Date());
      const fut = all.filter((x) => x.k >= today).slice(0, 5);
      if (!fut.length) return Win12.h('div', { class: 'nc-empty' }, 'Нет будущих событий');
      return fut.map((x) => Win12.h('div', { class: 'cal-event mini' },
        Win12.h('span', {}, `${x.k.slice(8, 10)}.${x.k.slice(5, 7)} · ${x.t}`)
      ));
    }

    function render() { renderHead(); renderGrid(); renderSide(); }
    render();

    body.append(Win12.h('div', { class: 'calendar-app' },
      Win12.h('div', { class: 'cal-app-main' }, head, grid),
      side
    ));
  },
};
