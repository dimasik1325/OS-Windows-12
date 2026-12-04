/* ============================================================
   Windows 12 Concept — taskbar.js
   Панель задач
   ============================================================ */
'use strict';

Win12.Taskbar = {
  el: null,

  init() {
    this.el = Win12.el('taskbar');
    this.render();
    this.updateClock();
    setInterval(() => this.updateClock(), 1000);
  },

  icon(name) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${name}</svg>`;
  },

  render() {
    const c = Win12.el('tb-center');
    c.innerHTML = '';
    /* убрать старый трей, чтобы не дублировался при перерисовке */
    const oldTray = this.el.querySelector('.tb-tray');
    if (oldTray) oldTray.remove();

    /* Виджеты */
    const widgetsBtn = Win12.h('button', {
      class: 'tb-btn', title: 'Виджеты',
      html: `<img src="assets/icons/widgets.svg" alt="" draggable="false">`,
      onclick: () => Win12.Panels.toggle('widgets'),
    });

    /* Пуск */
    const start = Win12.h('button', {
      class: 'tb-btn', id: 'tb-start', title: 'Пуск',
      html: `<img src="assets/icons/winlogo.svg" alt="Пуск" draggable="false">`,
      onclick: () => Win12.Start.toggle(),
    });

    /* Поиск */
    const search = Win12.h('button', {
      class: 'tb-search', id: 'tb-search', title: 'Поиск',
      onclick: () => Win12.Start.open(true),
    });
    search.innerHTML = `<img src="assets/icons/search.svg" alt="" draggable="false"><span class="ts-text">Поиск</span>`;

    /* Представление задач */
    const tv = Win12.h('button', {
      class: 'tb-btn', title: 'Представление задач',
      html: `<img src="assets/icons/taskview.svg" alt="" draggable="false">`,
      onclick: () => Win12.Desktop.toggleTaskview(),
    });

    c.append(widgetsBtn, start, search, tv);

    /* закреплённые + запущенные */
    const running = new Set([...Win12.WM.wins.values()].map((w) => w.appId));
    const ids = [...new Set([...Win12.settings.pinned, ...running])];
    this.buttons = new Map();
    for (const id of ids) {
      const app = Win12.apps[id];
      if (!app) continue;
      const b = Win12.h('button', {
        class: 'tb-btn', title: app.name, 'data-app': id,
        html: `<img src="${app.icon}" alt="" draggable="false"><span class="tb-dot"></span>`,
        onclick: () => this.clickApp(id),
        oncontextmenu: (e) => { e.preventDefault(); this.appMenu(e, id); },
      });
      this.buttons.set(id, b);
      c.append(b);
    }

    /* трей */
    const tray = Win12.h('div', { class: 'tb-tray' });
    const chev = this.icon('<path d="M6 14l6-6 6 6"/>');
    const wifi = this.icon(Win12.settings.airplane
      ? '<path d="M12 3l4 8-4 10-4-10z"/>'
      : '<path d="M2.5 9.5a13.5 13.5 0 0 1 19 0M6 13a9 9 0 0 1 12 0M9.5 16.4a4.5 4.5 0 0 1 5 0"/><circle cx="12" cy="19.4" r="1.2" fill="currentColor" stroke="none"/>');
    const vol = this.icon('<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>');
    const batt = this.icon('<rect x="2" y="8" width="17" height="9" rx="2.4"/><path d="M21.5 11v3"/><rect x="4" y="10" width="10" height="5" rx="1" fill="currentColor" stroke="none"/>');
    const bell = this.icon('<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.8 2H4.2zM10 20a2 2 0 0 0 4 0"/>');

    const trayBtns = Win12.h('button', {
      class: 'tb-tray-btn', title: 'Быстрые настройки',
      onclick: () => Win12.Panels.toggle('quick'),
      html: `<span>${chev}</span><span>${wifi}</span><span>${vol}</span>`,
    });
    const clockBtn = Win12.h('button', {
      class: 'tb-tray-btn tb-clock', title: 'Дата и время',
      onclick: () => Win12.Panels.toggle('notif'),
    });
    const bellBtn = Win12.h('button', {
      class: 'tb-tray-btn tb-bell', title: 'Уведомления',
      onclick: () => Win12.Panels.toggle('notif'),
      html: `<span>${bell}</span>`,
    });
    this._clockEl = clockBtn;
    this._bellBadge = Win12.h('span', { class: 'badge hidden' }, '0');
    bellBtn.append(this._bellBadge);
    tray.append(trayBtns, clockBtn, bellBtn);
    this.el.append(tray);
    this.update();
  },

  clickApp(id) {
    const wins = [...Win12.WM.wins.values()].filter((w) => w.appId === id);
    if (wins.length === 0) { Win12.WM.open(id); return; }
    /* если несколько окон — циклический выбор */
    const active = Win12.WM.activeId;
    const isActive = wins.some((w) => w.id === active && !w.minimized);
    if (wins.length === 1) {
      if (isActive) Win12.WM.minimize(wins[0].id);
      else Win12.WM.restore(wins[0]);
    } else {
      const idx = wins.findIndex((w) => w.id === active);
      const next = wins[(idx + 1) % wins.length];
      Win12.WM.restore(next);
    }
  },

  appMenu(e, id) {
    const app = Win12.apps[id];
    const wins = [...Win12.WM.wins.values()].filter((w) => w.appId === id);
    const pinned = Win12.settings.pinned.includes(id);
    Win12.Menu.show(e.clientX, e.clientY - 10, [
      {
        icon: app.icon, label: app.name,
        action: () => Win12.WM.open(id),
      },
      { sep: true },
      {
        icon: '📌',
        label: pinned ? 'Открепить от панели задач' : 'Закрепить на панели задач',
        action: () => {
          if (pinned) Win12.settings.pinned = Win12.settings.pinned.filter((p) => p !== id);
          else Win12.settings.pinned = [...Win12.settings.pinned, id];
          Win12.saveSettings();
          this.render();
        },
      },
      {
        icon: '🪟', label: wins.length > 1 ? `Закрыть все окна (${wins.length})` : 'Закрыть окно',
        disabled: wins.length === 0,
        action: () => wins.forEach((w) => Win12.WM.close(w.id)),
      },
    ], { up: true });
  },

  update() {
    if (!this.buttons) return;
    /* если запущено приложение, которого нет на панель — перерисовать */
    for (const w of Win12.WM.wins.values()) {
      if (!this.buttons.has(w.appId) && Win12.apps[w.appId]) { this.render(); return; }
    }
    const activeApp = (() => {
      const w = Win12.WM.activeId && Win12.WM.wins.get(Win12.WM.activeId);
      return w && !w.minimized ? w.appId : null;
    })();
    for (const [id, b] of this.buttons) {
      const wins = [...Win12.WM.wins.values()].filter((w) => w.appId === id);
      b.classList.toggle('running', wins.length > 0);
      b.classList.toggle('active-app', id === activeApp);
    }
  },

  updateClock() {
    if (!this._clockEl) return;
    const now = new Date();
    this._clockEl.innerHTML =
      `<span>${now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</span>` +
      `<small>${now.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })}</small>`;
  },

  setBadge(n) {
    if (!this._bellBadge) return;
    this._bellBadge.textContent = String(n);
    this._bellBadge.classList.toggle('hidden', n === 0);
  },
};
