/* ============================================================
   Windows 12 Concept — widgets.js
   Панель виджетов (слева): часы, погода, цитата, запуск
   ============================================================ */
'use strict';

Win12.Widgets = {
  el: null,
  _clock: null,

  init() {
    this.el = Win12.el('widgets');
    this.build();
    document.addEventListener('pointerdown', (e) => {
      if (!this.el.classList.contains('open')) return;
      if (e.target.closest('#widgets') || e.target.closest('.tb-tray')) return;
      const btn = document.getElementById('tb-center');
      if (btn && btn.contains(e.target)) return;
      Win12.Panels.closeAll();
    });
  },

  build() {
    const s = Win12.settings;
    const now = new Date();

    /* часы */
    this._clock = Win12.h('div', { class: 'wg-time' },
      now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }));
    const dateEl = Win12.h('div', { class: 'wg-date' },
      now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }));

    /* погода */
    let weather;
    try {
      const days = Win12.apps.weather.forecast(s.city);
      weather = Win12.h('div', { class: 'wg-weather' },
        Win12.h('span', { class: 'wg-ico' }, days[0].icon),
        Win12.h('div', {},
          Win12.h('div', { class: 'wg-temp' }, `${days[0].hi}°`),
          Win12.h('div', { class: 'wg-city' }, `${s.city} · ${days[0].desc}`)
        ),
        Win12.h('button', {
          class: 'wg-more',
          onclick: () => { Win12.Panels.closeAll(); Win12.WM.open('weather'); },
        }, 'Подробнее →')
      );
    } catch (e) {
      weather = Win12.h('div', { class: 'wg-weather' }, 'Погода недоступна');
    }

    /* цитата дня */
    let quote = { text: 'Система, которая работает, лучше системы, которая обещает.', author: 'Инженеры Windows 12' };
    try {
      const seed = +`${now.getFullYear()}${now.getMonth()}${now.getDate()}`;
      quote = Win12.QUOTES[seed % Win12.QUOTES.length];
    } catch (e) { /* данные ещё не загрузились */ }

    /* быстрый запуск */
    const quickApps = ['browser', 'explorer', 'music', 'tetris', 'terminal', 'help'];

    this.el.innerHTML = '';
    this.el.append(
      Win12.h('div', { class: 'wg-card hero' }, this._clock, dateEl),
      weather,
      Win12.h('div', { class: 'wg-card' },
        Win12.h('div', { class: 'wg-quote' }, `«${quote.text}»`),
        Win12.h('div', { class: 'wg-quote-author' }, '— ' + quote.author)
      ),
      Win12.h('div', { class: 'wg-card' },
        Win12.h('div', { class: 'wg-label' }, 'БЫСТРЫЙ ЗАПУСК'),
        Win12.h('div', { class: 'wg-apps' },
          quickApps.map((id) => {
            const app = Win12.apps[id];
            if (!app) return null;
            return Win12.h('button', {
              class: 'wg-app', title: app.name,
              onclick: () => { Win12.Panels.closeAll(); Win12.WM.open(id); },
            }, Win12.h('img', { src: app.icon }), Win12.h('span', {}, app.name));
          })
        )
      ),
      Win12.h('div', { class: 'wg-card small' },
        Win12.h('div', { class: 'wg-label' }, 'СИСТЕМА'),
        Win12.h('div', { class: 'wg-sysrow' }, '🔋 87% — 5 ч 20 мин'),
        Win12.h('div', { class: 'wg-sysrow' }, `💾 Диск C: 41 ГБ свободно`),
        Win12.h('div', { class: 'wg-sysrow' }, `🪟 Открыто окон: ${Win12.WM.wins.size}`),
      )
    );
  },

  refresh() { if (this.el.classList.contains('open')) this.build(); },

  tick() {
    if (!this.el || !this.el.classList.contains('open') || !this._clock) return;
    this._clock.textContent = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  },
};
