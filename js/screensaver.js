/* ============================================================
   Windows 12 Concept — screensaver.js
   Заставка: плавающие логотипы при простое
   ============================================================ */
'use strict';

Win12.Screensaver = {
  el: null,
  idle: 0,

  init() {
    this.el = Win12.el('screensaver');
    /* пузыри */
    for (let i = 0; i < 12; i++) {
      const img = Win12.h('img', {
        src: 'assets/icons/winlogo.svg', class: 'ss-bubble',
        style: {
          left: (4 + Math.random() * 88) + '%',
          top: (8 + Math.random() * 70) + '%',
          width: (34 + Math.random() * 90) + 'px',
          opacity: (0.25 + Math.random() * 0.5).toFixed(2),
          animationDuration: (9 + Math.random() * 14) + 's',
          animationDelay: (-Math.random() * 12) + 's',
        },
      });
      this.el.append(img);
    }
    this._clock = Win12.h('div', { class: 'ss-clock' }, '');
    this.el.append(this._clock);

    const reset = () => { this.idle = 0; this.hide(); };
    document.addEventListener('pointermove', reset);
    document.addEventListener('pointerdown', reset);
    document.addEventListener('keydown', reset);

    setInterval(() => {
      if (!Win12.booted || (Win12.Lock && !Win12.Lock.unlocked)) return;
      this.idle++;
      if (this.idle > 150 && Win12.settings.screensaver) this.show();
    }, 1000);
  },

  show() {
    if (this.el.classList.contains('open')) return;
    this._clock.textContent = new Date().toLocaleTimeString('ru-RU');
    this.el.classList.add('open');
  },

  hide() {
    this.el.classList.remove('open');
  },
};
