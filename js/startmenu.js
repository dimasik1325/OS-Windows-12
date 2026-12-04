/* ============================================================
   Windows 12 Concept — startmenu.js
   Меню «Пуск» с поиском
   ============================================================ */
'use strict';

Win12.Start = {
  el: null,

  init() {
    this.el = Win12.el('start-menu');
    this.build();
    document.addEventListener('pointerdown', (e) => {
      if (!this.isOpen()) return;
      if (e.target.closest('#start-menu')) return;
      if (e.target.closest('#tb-start') || e.target.closest('#tb-search')) return;
      this.close();
    });
    document.addEventListener('keydown', (e) => {
      /* Win-подобное: Ctrl+Space открывает Пуск */
      if (e.ctrlKey && e.code === 'Space') { e.preventDefault(); this.toggle(); }
    });
  },

  build() {
    this.el.innerHTML = '';
    /* поиск */
    const search = Win12.h('div', { class: 'sm-search' },
      Win12.h('img', { src: 'assets/icons/search.svg' }),
      this._searchInput = Win12.h('input', {
        type: 'text', placeholder: 'Введите название приложения…',
      })
    );
    this._searchInput.addEventListener('input', () => this.render(this._searchInput.value));
    this._searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = this.el.querySelector('.sm-item');
        if (first) { first.click(); }
      }
    });

    this._content = Win12.h('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', minHeight: '0' } });
    this._footer = Win12.h('div', { class: 'sm-footer' },
      Win12.h('button', {
        class: 'sm-user',
        onclick: () => { this.close(); Win12.WM.open('settings', 'account'); },
      },
        Win12.h('span', { class: 'sm-avatar' }, Win12.settings.username.charAt(0).toUpperCase()),
        Win12.h('span', {}, Win12.settings.username)
      ),
      Win12.h('button', {
        class: 'sm-power', title: 'Питание',
        html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8"/><path d="M6.6 6.6a7.5 7.5 0 1 0 10.8 0"/></svg>',
        onclick: (e) => {
          const r = e.currentTarget.getBoundingClientRect();
          Win12.Menu.show(r.left - 60, r.top - 10, [
            { icon: '🌙', label: 'Заблокировать', action: () => { this.close(); Win12.Lock.lock(); } },
            { sep: true },
            { icon: '🔁', label: 'Перезагрузка', action: () => Win12.Boot.reboot() },
            { icon: '⏻', label: 'Завершение работы', action: () => Win12.Boot.shutdown() },
          ], { up: true });
        },
      })
    );

    this.el.append(search, this._content, this._footer);
    this.render('');
  },

  render(query) {
    const q = (query || '').trim().toLowerCase();
    const c = this._content;
    c.innerHTML = '';
    if (q) {
      /* результаты поиска */
      const res = Win12.order.filter((id) => Win12.apps[id].name.toLowerCase().includes(q));
      c.append(Win12.h('div', { class: 'sm-section-title' }, 'Результаты поиска'));
      const list = Win12.h('div', { class: 'sm-all' });
      if (!res.length) list.append(Win12.h('div', { class: 'sm-empty' }, `Ничего не найдено по «${query}» 🤷`));
      for (const id of res) {
        const app = Win12.apps[id];
        list.append(Win12.h('button', {
          class: 'sm-item row', onclick: () => { this.close(); Win12.WM.open(id); },
        },
          Win12.h('img', { src: app.icon }),
          Win12.h('span', {}, app.name),
          Win12.h('span', { class: 'sm-badge' }, app.cat || 'Приложение')
        ));
      }
      c.append(list);
      return;
    }

    /* закреплённые */
    c.append(Win12.h('div', { class: 'sm-section-title' }, 'Закреплённые'));

    const grid = Win12.h('div', { class: 'sm-grid' });
    const pinned = Win12.settings.pinned.filter((id) => Win12.apps[id]);
    if (!pinned.length) grid.append(Win12.h('div', { class: 'sm-empty' }, 'Закрепите приложения из «Все приложения»'));
    for (const id of pinned) {
      const app = Win12.apps[id];
      grid.append(Win12.h('button', {
        class: 'sm-item',
        onclick: () => { this.close(); Win12.WM.open(id); },
        oncontextmenu: (e) => {
          e.preventDefault();
          Win12.Menu.show(e.clientX, e.clientY, [
            { icon: '📂', label: 'Открыть', action: () => { this.close(); Win12.WM.open(id); } },
            {
              icon: '📌', label: 'Открепить от «Пуска»',
              action: () => {
                Win12.settings.pinned = Win12.settings.pinned.filter((p) => p !== id);
                Win12.saveSettings(); this.render('');
              },
            },
          ]);
        },
      },
        Win12.h('img', { src: app.icon }),
        Win12.h('span', {}, app.name)
      ));
    }
    c.append(grid);

    /* все приложения */
    c.append(Win12.h('div', { class: 'sm-section-title' }, 'Все приложения'));
    const all = Win12.h('div', { class: 'sm-all' });
    for (const id of Win12.order) {
      const app = Win12.apps[id];
      if (!app) continue;
      all.append(Win12.h('button', {
        class: 'sm-item row',
        onclick: () => { this.close(); Win12.WM.open(id); },
        oncontextmenu: (e) => {
          e.preventDefault();
          const pin = Win12.settings.pinned.includes(id);
          Win12.Menu.show(e.clientX, e.clientY, [
            { icon: '📂', label: 'Открыть', action: () => { this.close(); Win12.WM.open(id); } },
            {
              icon: '📌', label: pin ? 'Открепить от «Пуска»' : 'Закрепить в «Пуске»',
              action: () => {
                Win12.settings.pinned = pin
                  ? Win12.settings.pinned.filter((p) => p !== id)
                  : [...Win12.settings.pinned, id];
                Win12.saveSettings(); this.render('');
              },
            },
            {
              icon: '🖥️', label: 'На рабочий стол',
              action: () => {
                Win12.settings.installed = [...new Set([...(Win12.settings.installed || []), id])];
                Win12.saveSettings(); Win12.Desktop.renderIcons();
                Win12.toast('settings', app.name, 'Значок добавлен на рабочий стол.');
              },
            },
          ]);
        },
      },
        Win12.h('img', { src: app.icon }),
        Win12.h('span', {}, app.name),
        Win12.h('span', { class: 'sm-badge' }, app.cat || '')
      ));
    }
    c.append(all);
  },

  open(focusSearch = false) {
    Win12.Panels.closeAll();
    Win12.Desktop.closeTaskview();
    this.el.classList.add('open');
    if (focusSearch) { this._searchInput.value = ''; this.render(''); setTimeout(() => this._searchInput.focus(), 60); }
    Win12.sounds.click();
  },
  close() { this.el.classList.remove('open'); },
  toggle() { this.isOpen() ? this.close() : (this._searchInput.value = '', this.render(''), this.open()); },
  isOpen() { return this.el.classList.contains('open'); },
};
