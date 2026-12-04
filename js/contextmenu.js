/* ============================================================
   Windows 12 Concept — contextmenu.js
   Универсальное контекстное меню
   ============================================================ */
'use strict';

Win12.Menu = {
  current: null,

  show(x, y, items, opts = {}) {
    this.close();
    const m = Win12.h('div', { class: 'cmenu' });
    for (const it of items) {
      if (it.sep) { m.append(Win12.h('div', { class: 'cm-sep' })); continue; }
      const row = Win12.h('button', { class: 'cm-item' + (it.disabled ? ' disabled' : '') },
        Win12.h('span', { class: 'cm-ico' },
          it.icon && it.icon.includes('/') ? Win12.h('img', { src: it.icon, style: { width: '15px', height: '15px' } }) : (it.icon || ''))
      );
      row.append(Win12.h('span', {}, it.label));
      if (it.key) row.append(Win12.h('span', { class: 'cm-key' }, it.key));
      row.addEventListener('click', () => { this.close(); if (!it.disabled && it.action) it.action(); });
      m.append(row);
    }
    document.body.append(m);
    /* позиционирование с учётом границ */
    const r = m.getBoundingClientRect();
    let px = x, py = y;
    if (opts.up) py = y - r.height;
    if (px + r.width > window.innerWidth - 8) px = window.innerWidth - 8 - r.width;
    if (py + r.height > window.innerHeight - 8) py = window.innerHeight - 8 - r.height;
    if (py < 8) py = 8;
    m.style.left = Math.max(8, px) + 'px';
    m.style.top = Math.max(8, py) + 'px';
    this.current = m;
    setTimeout(() => {
      this._outside = (e) => {
        if (m.contains(e.target)) return;
        /* не закрывать, если клик открыл другое меню */
        this.close();
      };
      document.addEventListener('pointerdown', this._outside, true);
    }, 10);
    Win12.sounds.click();
  },

  close() {
    if (this.current) { this.current.remove(); this.current = null; }
    if (this._outside) {
      document.removeEventListener('pointerdown', this._outside, true);
      this._outside = null;
    }
  },
};
