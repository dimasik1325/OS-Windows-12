/* ============================================================
   Windows 12 Concept — panels.js
   Быстрые настройки, центр уведомлений, календарь
   ============================================================ */
'use strict';

Win12.Panels = {
  notifications: [],
  _unread: 0,

  init() {
    this.buildQuick();
    this.buildNotif();
    document.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.side-panel') || e.target.closest('.tb-tray') || e.target.closest('.toast')) return;
      this.closeAll();
    });
  },

  toggle(which) {
    const qp = Win12.el('quick-panel'), nc = Win12.el('notif-center'), wg = Win12.el('widgets');
    qp.classList.remove('open'); nc.classList.remove('open'); wg.classList.remove('open');
    if (which === 'quick') qp.classList.toggle('open');
    else if (which === 'widgets') wg.classList.toggle('open');
    else if (which === 'notif') {
      nc.classList.toggle('open');
      if (nc.classList.contains('open')) {
        this._unread = 0; this.updateBadge(); this.renderNotif();
      }
    }
    if (qp.classList.contains('open')) { this._unread = 0; this.updateBadge(); }
  },

  closeAll() {
    Win12.el('quick-panel').classList.remove('open');
    Win12.el('notif-center').classList.remove('open');
    Win12.el('widgets').classList.remove('open');
  },

  updateBadge() { Win12.Taskbar.setBadge(this._unread); },

  /* ---------- быстрые настройки ---------- */
  buildQuick() {
    const ic = Win12.Taskbar.icon;
    const qp = Win12.el('quick-panel');
    qp.innerHTML = '';

    const toggles = [
      { key: 'wifi',      label: 'Wi-Fi',        svg: ic('<path d="M2.5 9.5a13.5 13.5 0 0 1 19 0M6 13a9 9 0 0 1 12 0M9.5 16.4a4.5 4.5 0 0 1 5 0"/><circle cx="12" cy="19.4" r="1.2" fill="currentColor" stroke="none"/>') },
      { key: 'bluetooth', label: 'Bluetooth',    svg: ic('<path d="M7 7l10 10-5 4V3l5 4L7 17"/>') },
      { key: 'airplane',  label: 'Авиарежим',    svg: ic('<path d="M12 3.5l1.5 6.5 7 3.5v2l-7-2-1 6 2.5 2v1.5L12 21.5l-3-.5V19.5L11.5 17.5l-1-6-7 2v-2l7-3.5z"/>') },
      { key: 'nightlight',label: 'Ночной свет',  svg: ic('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>') },
      { key: '_theme',    label: 'Тема',         svg: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17" opacity=".5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none" opacity=".6"/>') },
      { key: 'sounds',    label: 'Звук',         svg: ic('<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7"/>') },
    ];
    const grid = Win12.h('div', { class: 'qp-toggles' });
    this._toggles = {};
    for (const t of toggles) {
      const b = Win12.h('button', { class: 'qp-toggle' });
      b.append(Win12.h('span', { html: t.svg }), Win12.h('span', {}, t.label));
      grid.append(b);
      this._toggles[t.key] = b;
      b.addEventListener('click', () => {
        const s = Win12.settings;
        if (t.key === '_theme') {
          s.theme = s.theme === 'dark' ? 'light' : 'dark';
          Win12.applyTheme();
        } else {
          s[t.key] = !s[t.key];
          if (t.key === 'nightlight') Win12.el('nightlight').style.display = s.nightlight ? 'block' : 'none';
          if (t.key === 'airplane' && s.airplane) s.wifi = false;
        }
        Win12.saveSettings();
        this.syncToggles();
        Win12.sounds.click();
      });
    }
    qp.append(grid);

    /* ползунки */
    const bright = Win12.h('input', { type: 'range', min: 10, max: 100, value: Win12.settings.brightness });
    const vol = Win12.h('input', { type: 'range', min: 0, max: 100, value: Win12.settings.volume });
    const syncFill = (el) => el.style.setProperty('--fill', ((el.value - el.min) / (el.max - el.min) * 100) + '%');
    syncFill(bright); syncFill(vol);
    bright.addEventListener('input', () => {
      Win12.settings.brightness = +bright.value;
      Win12.applyBrightness(); syncFill(bright); Win12.saveSettings();
    });
    vol.addEventListener('input', () => {
      Win12.settings.volume = +vol.value; syncFill(vol); Win12.saveSettings();
    });
    vol.addEventListener('change', () => Win12.sounds.notify());

    qp.append(
      Win12.h('div', { class: 'qp-slider' },
        Win12.h('span', { html: ic('<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>') }),
        bright
      ),
      Win12.h('div', { class: 'qp-slider' },
        Win12.h('span', { html: ic('<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7"/>') }),
        vol
      )
    );

    /* футер */
    const gear = ic('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>');
    qp.append(
      Win12.h('div', { class: 'qp-footer' },
        Win12.h('button', {
          class: 'qp-iconbtn', title: 'Все параметры',
          onclick: () => { this.closeAll(); Win12.WM.open('settings'); },
          html: `<span style="display:grid;place-items:center">${gear}</span>`,
        }),
        Win12.h('div', { class: 'qp-battery' }, '🔋 87% — 5 ч 20 мин')
      )
    );
    this.syncToggles();
  },

  syncToggles() {
    const s = Win12.settings;
    const set = (b, on) => b.classList.toggle('on', on);
    set(this._toggles.wifi, s.wifi);
    set(this._toggles.bluetooth, s.bluetooth);
    set(this._toggles.airplane, s.airplane);
    set(this._toggles.nightlight, s.nightlight);
    set(this._toggles._theme, s.theme === 'light');
    set(this._toggles.sounds, s.sounds);
  },

  /* ---------- центр уведомлений ---------- */
  buildNotif() {
    const nc = Win12.el('notif-center');
    nc.innerHTML = '';
    this._ncList = Win12.h('div', { class: 'nc-list' });
    nc.append(
      Win12.h('div', { class: 'nc-head' },
        Win12.h('span', {}, 'Уведомления'),
        Win12.h('button', {
          onclick: () => { this.notifications = []; this.renderNotif(); },
        }, 'Очистить всё')
      ),
      this._ncList,
      this._cal = Win12.h('div', { class: 'cal' })
    );
    this.renderCalendar();
    this.renderNotif();
  },

  notify(appId, title, text, opts = {}) {
    this.notifications.unshift({ appId, title, text, time: new Date(), onclick: opts.onclick });
    if (this.notifications.length > 30) this.notifications.pop();
    if (Win12.el('notif-center').classList.contains('open')) this.renderNotif();
    else { this._unread++; this.updateBadge(); }
    Win12.toast(appId, title, text, opts);
  },

  renderNotif() {
    const list = this._ncList;
    list.innerHTML = '';
    if (!this.notifications.length) {
      list.append(Win12.h('div', { class: 'nc-empty' }, '🎉 Новых уведомлений нет'));
      return;
    }
    for (const n of this.notifications) {
      const app = Win12.apps[n.appId];
      const item = Win12.h('div', {
        class: 'nc-item',
        onclick: () => { if (n.onclick) n.onclick(); },
      },
        Win12.h('img', { src: app ? app.icon : 'assets/icons/about.svg' }),
        Win12.h('div', { style: { flex: '1', minWidth: '0' } },
          Win12.h('div', { class: 'nc-title' }, n.title),
          Win12.h('div', { class: 'nc-text' }, n.text),
          Win12.h('div', { class: 'nc-text', style: { fontSize: '11px', marginTop: '4px', color: 'var(--text-faint)' } },
            n.time.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }))
        ),
        Win12.h('button', {
          class: 'nc-x', title: 'Убрать',
          onclick: (e) => {
            e.stopPropagation();
            this.notifications = this.notifications.filter((x) => x !== n);
            this.renderNotif();
          },
        }, '✕')
      );
      list.append(item);
    }
  },

  renderCalendar() {
    const cal = this._cal;
    cal.innerHTML = '';
    const now = new Date();
    const y = now.getFullYear(), m = now.getMonth();
    const monthName = now.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });
    const first = new Date(y, m, 1);
    const offset = (first.getDay() + 6) % 7; /* Пн = 0 */
    const days = new Date(y, m + 1, 0).getDate();
    const today = now.getDate();
    const grid = Win12.h('div', { class: 'cal-grid' });
    grid.append(Win12.h('div', { class: 'nc-head', style: { marginBottom: '8px' } },
      Win12.h('span', {}, monthName.charAt(0).toUpperCase() + monthName.slice(1))));
    for (const d of ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']) grid.append(Win12.h('div', { class: 'dow' }, d));
    for (let i = 0; i < offset; i++) grid.append(Win12.h('div', { class: 'day other' }));
    for (let d = 1; d <= days; d++) {
      grid.append(Win12.h('div', { class: 'day' + (d === today ? ' today' : '') }, String(d)));
    }
    cal.append(grid);
  },
};
