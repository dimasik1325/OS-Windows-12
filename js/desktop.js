/* ============================================================
   Windows 12 Concept — desktop.js
   Значки, выделение, контекстные меню, представление задач
   ============================================================ */
'use strict';

Win12.Desktop = {
  iconLayer: null,
  selected: new Set(),

  init() {
    this.iconLayer = Win12.el('icon-layer');
    this.renderIcons();
    this.wireMarquee();
    this.wireDesktopMenu();
    this.buildTaskview();
    Win12.el('taskview').addEventListener('click', (e) => {
      if (e.target.id === 'taskview') this.closeTaskview();
    });
  },

  /* список приложений, которые должны лежать на рабочем столе */
  desktopApps() {
    const ids = Win12.order.filter((id) => {
      const a = Win12.apps[id];
      return a && (a.desktop || (Win12.settings.installed || []).includes(id));
    });
    return ids;
  },

  defaultPos(i) {
    const lh = this.iconLayer.clientHeight || 600;
    const perCol = Math.max(1, Math.floor((lh - 24) / 112));
    return { x: 10 + Math.floor(i / perCol) * 100, y: 12 + (i % perCol) * 112 };
  },

  renderIcons() {
    this.iconLayer.innerHTML = '';
    this.selected.clear();
    const ids = this.desktopApps();
    ids.forEach((id, i) => {
      const app = Win12.apps[id];
      const pos = (Win12.settings.icons && Win12.settings.icons[id]) || this.defaultPos(i);
      const icon = Win12.h('button', {
        class: 'dicon', 'data-app': id,
        style: { left: pos.x + 'px', top: pos.y + 'px' },
        ondblclick: () => { Win12.Start.close(); Win12.WM.open(id); },
        oncontextmenu: (e) => {
          e.preventDefault(); e.stopPropagation();
          if (!this.selected.has(id)) { this.clearSel(); this.select(id, true); }
          this.iconMenu(e, id);
        },
      },
        Win12.h('img', { src: app.icon, draggable: 'false' }),
        Win12.h('span', { class: 'di-label' }, app.name)
      );
      this.wireIconDrag(icon, id);
      this.iconLayer.append(icon);
    });
  },

  select(id, on) {
    const el = this.iconLayer.querySelector(`[data-app="${id}"]`);
    if (!el) return;
    if (on) { this.selected.add(id); el.classList.add('selected'); }
    else { this.selected.delete(id); el.classList.remove('selected'); }
  },

  clearSel() {
    for (const id of this.selected) this.select(id, false);
    this.selected.clear();
  },

  wireIconDrag(icon, id) {
    icon.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      const sx = e.clientX, sy = e.clientY;
      let moved = false;
      const move = (ev) => {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) return;
        if (!moved) {
          moved = true;
          icon.classList.add('dragging');
          if (!this.selected.has(id)) { this.clearSel(); this.select(id, true); }
        }
        icon.style.left = (parseFloat(icon.style.left) || 0) + (ev.clientX - sx) + 'px';
        icon.style.top = (parseFloat(icon.style.top) || 0) + (ev.clientY - sy) + 'px';
        sx = ev.clientX; sy = ev.clientY;
      };
      const up = () => {
        icon.removeEventListener('pointermove', move);
        icon.removeEventListener('pointerup', up);
        icon.classList.remove('dragging');
        if (moved) {
          /* привязка к сетке */
          const x = Math.max(0, Math.round((parseFloat(icon.style.left) - 10) / 100) * 100 + 10);
          const y = Math.max(0, Math.round((parseFloat(icon.style.top) - 12) / 112) * 112 + 12);
          icon.style.left = x + 'px';
          icon.style.top = y + 'px';
          Win12.settings.icons[id] = { x, y };
          Win12.saveSettings();
        } else {
          if (!e.ctrlKey) this.clearSel();
          this.select(id, true);
        }
      };
      icon.setPointerCapture(e.pointerId);
      icon.addEventListener('pointermove', move);
      icon.addEventListener('pointerup', up);
    });
  },

  wireMarquee() {
    const mq = Win12.el('marquee');
    const layer = this.iconLayer;
    layer.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.target !== layer) return;
      const r0 = { x: e.clientX, y: e.clientY };
      this.clearSel();
      const move = (ev) => {
        const x = Math.min(r0.x, ev.clientX), y = Math.min(r0.y, ev.clientY);
        const w = Math.abs(ev.clientX - r0.x), h = Math.abs(ev.clientY - r0.y);
        Object.assign(mq.style, { display: 'block', left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
        for (const el of layer.querySelectorAll('.dicon')) {
          const r = el.getBoundingClientRect();
          const hit = r.left < x + w && r.right > x && r.top < y + h && r.bottom > y;
          el.classList.toggle('selected', hit);
        }
      };
      const up = () => {
        mq.style.display = 'none';
        layer.removeEventListener('pointermove', move);
        layer.removeEventListener('pointerup', up);
        this.selected = new Set([...layer.querySelectorAll('.dicon.selected')].map((el) => el.dataset.app));
      };
      layer.setPointerCapture(e.pointerId);
      layer.addEventListener('pointermove', move);
      layer.addEventListener('pointerup', up);
    });
  },

  wireDesktopMenu() {
    this.iconLayer.addEventListener('contextmenu', (e) => {
      if (e.target.closest('.dicon')) return;
      e.preventDefault();
      Win12.Menu.show(e.clientX, e.clientY, [
        { icon: '🔄', label: 'Обновить', action: () => this.renderIcons() },
        { sep: true },
        { icon: '🖼️', label: 'Персонализация', action: () => Win12.WM.open('settings', 'person') },
        {
          icon: '🌗', label: Win12.settings.theme === 'dark' ? 'Светлая тема' : 'Тёмная тема',
          action: () => {
            Win12.settings.theme = Win12.settings.theme === 'dark' ? 'light' : 'dark';
            Win12.applyTheme(); Win12.saveSettings();
          },
        },
        { icon: '🪟', label: 'Представление задач', action: () => this.openTaskview() },
        { sep: true },
        { icon: 'ℹ️', label: 'О системе', action: () => Win12.WM.open('about') },
      ]);
    });
  },

  iconMenu(e, id) {
    const app = Win12.apps[id];
    Win12.Menu.show(e.clientX, e.clientY, [
      { icon: '📂', label: 'Открыть', action: () => Win12.WM.open(id) },
      { icon: '➕', label: 'Открыть новое окно', disabled: app.single !== false, action: () => Win12.WM.open(id) },
      { sep: true },
      {
        icon: '🧹', label: 'Убрать с рабочего стола',
        disabled: !!app.core,
        action: () => {
          Win12.settings.installed = (Win12.settings.installed || []).filter((x) => x !== id);
          Win12.saveSettings();
          this.renderIcons();
          Win12.toast('settings', app.name, 'Значок убран с рабочего стола. Вернуть можно в Магазине.', {});
        },
      },
    ]);
  },

  /* ---------- ПРЕДСТАВЛЕНИЕ ЗАДАЧ ---------- */
  buildTaskview() {},

  openTaskview() {
    Win12.Start.close(); Win12.Panels.closeAll();
    const tv = Win12.el('taskview');
    const grid = tv.querySelector('.tv-grid');
    grid.innerHTML = '';
    const wins = [...Win12.WM.wins.values()];
    if (!wins.length) {
      grid.append(Win12.h('div', { class: 'tv-empty' }, 'Нет открытых окон. Откройте что-нибудь из «Пуска» 😉'));
    }
    for (const w of wins) {
      const card = Win12.h('div', { class: 'tv-card' },
        Win12.h('div', { class: 'tv-thumb', style: { background: w.app.grad || 'linear-gradient(135deg,#2b3a67,#4b2f67)' } },
          Win12.h('img', { src: w.app.icon })),
        Win12.h('div', { class: 'tv-bar' },
          Win12.h('img', { src: w.app.icon }),
          Win12.h('span', {}, w.app.name),
          Win12.h('button', {
            class: 'tv-close', title: 'Закрыть',
            onclick: (e) => { e.stopPropagation(); Win12.WM.close(w.id); this.openTaskview(); },
          }, '✕')
        )
      );
      card.addEventListener('click', () => {
        this.closeTaskview();
        Win12.WM.restore(w);
      });
      grid.append(card);
    }
    tv.classList.add('open');
  },

  closeTaskview() { Win12.el('taskview').classList.remove('open'); },
  toggleTaskview() {
    if (Win12.el('taskview').classList.contains('open')) this.closeTaskview();
    else this.openTaskview();
  },
};
