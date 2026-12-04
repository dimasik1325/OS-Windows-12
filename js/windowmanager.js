/* ============================================================
   Windows 12 Concept — windowmanager.js
   Оконный менеджер: перетаскивание, привязка, ресайз
   ============================================================ */
'use strict';

Win12.WM = {
  wins: new Map(),
  z: 100,
  activeId: null,
  seq: 0,
  layer: null,

  init() {
    this.layer = Win12.el('windows-layer');
    window.addEventListener('resize', () => {
      const W = this.layer.clientWidth, H = this.layer.clientHeight;
      for (const w of this.wins.values()) {
        if (w.maximized || w.snapped) {
          const r = w.maximized ? this.maxRect() : w.snappedRect();
          this.setRect(w, r);
          w.rect = r;
        } else {
          w.rect.x = Math.min(w.rect.x, Math.max(0, W - 120));
          w.rect.y = Math.min(w.rect.y, Math.max(0, H - 60));
          w.rect.w = Math.min(w.rect.w, W);
          w.rect.h = Math.min(w.rect.h, H);
          this.setRect(w, w.rect);
        }
      }
    });
    /* глобальные клавиши */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (Win12.el('taskview').classList.contains('open')) { Win12.Desktop.closeTaskview(); return; }
        if (Win12.Start.isOpen()) { Win12.Start.close(); return; }
        Win12.Panels.closeAll();
        Win12.Menu.close();
      }
      if (e.key === 'Tab' && e.altKey) { e.preventDefault(); Win12.Desktop.openTaskview(); }
    });
  },

  maxRect() {
    return { x: 0, y: 0, w: this.layer.clientWidth, h: this.layer.clientHeight };
  },

  byApp(appId) {
    for (const w of this.wins.values()) if (w.appId === appId) return w;
    return null;
  },

  open(appId, arg) {
    const app = Win12.apps[appId];
    if (!app) { console.warn('Нет приложения: ' + appId); return null; }
    if (app.single !== false) {
      const ex = this.byApp(appId);
      if (ex) {
        this.focus(ex.id);
        if (ex.minimized) this.restore(ex);
        if (app.onArg) app.onArg(ex, arg);
        return ex;
      }
    }
    return this.create(app, arg);
  },

  create(app, arg) {
    const id = 'w' + (++this.seq);
    const W = this.layer.clientWidth, H = this.layer.clientHeight;
    const w = {
      id, appId: app.id, app,
      minimized: false, maximized: false, snapped: null,
      rect: null,
      setTitle: (s) => { w._title.textContent = s; },
      close: () => this.close(id),
      minimize: () => this.minimize(id),
      restore: () => this.restore(w),
      toggleMax: () => this.toggleMax(id),
      snap: (zone) => this.snap(w, zone),
      focus: () => this.focus(id),
    };
    const dw = Math.min(app.w || 760, W - 24);
    const dh = Math.min(app.h || 500, H - 24);
    const n = this.seq % 8;
    w.rect = {
      x: Math.max(8, Math.round((W - dw) / 2) + n * 26 - 90),
      y: Math.max(8, Math.round((H - dh) / 2.4) + n * 22 - 40),
      w: dw, h: dh,
    };

    const el = Win12.h('div', { class: 'window opening', 'data-id': id });
    el.append(this.buildTitlebar(w));
    w.body = Win12.h('div', { class: 'win-body' });
    el.append(w.body);
    this.buildResizeHandles(w, el);
    this.layer.append(el);
    w.el = el;
    w._title = el.querySelector('.t-title');

    this.setRect(w, w.rect);
    el.addEventListener('pointerdown', () => this.focus(id), true);
    el.querySelector('.win-btn.close').addEventListener('click', (e) => { e.stopPropagation(); this.close(id); });
    el.querySelector('.win-btn.min').addEventListener('click', (e) => { e.stopPropagation(); this.minimize(id); });
    el.querySelector('.win-btn.max').addEventListener('click', (e) => { e.stopPropagation(); this.toggleMax(id); });

    this.wins.set(id, w);
    this.focus(id);
    Win12.sounds.open();
    try { app.mount(w.body, w, arg); } catch (err) {
      console.error('mount ' + w.appId, err);
      w.body.append(Win12.h('div', { style: { padding: '30px', color: 'var(--text-dim)' } },
        'Не удалось запустить приложение: ' + err.message));
    }
    setTimeout(() => el.classList.remove('opening'), 350);
    Win12.Taskbar.update();
    return w;
  },

  buildTitlebar(w) {
    const tb = Win12.h('div', { class: 'titlebar' });
    tb.append(
      Win12.h('img', { src: w.app.icon, alt: '' }),
      Win12.h('div', { class: 't-title' }, w.app.name)
    );
    const svgMin = '<svg viewBox="0 0 12 12"><path d="M1.5 6h9"/></svg>';
    const svgMax = '<svg viewBox="0 0 12 12"><rect x="1.5" y="1.5" width="9" height="9" rx="1.5"/></svg>';
    const svgRest = '<svg viewBox="0 0 12 12"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.4"/><path d="M3.8 3.5V2.2c0-.7.5-1.2 1.2-1.2h4.8c.7 0 1.2.5 1.2 1.2V7c0 .7-.5 1.2-1.2 1.2H8.5"/></svg>';
    const svgClose = '<svg viewBox="0 0 12 12"><path d="M1.6 1.6l8.8 8.8M10.4 1.6l-8.8 8.8"/></svg>';
    const controls = Win12.h('div', { class: 'win-controls' },
      Win12.h('button', { class: 'win-btn min', title: 'Свернуть', html: svgMin }),
      Win12.h('button', { class: 'win-btn max', title: 'Развернуть', html: svgMax }),
      Win12.h('button', { class: 'win-btn close', title: 'Закрыть', html: svgClose })
    );
    tb.append(controls);
    w._maxBtn = controls.querySelector('.max');
    this.wireDrag(w, tb);
    tb.addEventListener('dblclick', (e) => {
      if (e.target.closest('.win-btn')) return;
      this.toggleMax(w.id);
    });
    return tb;
  },

  buildResizeHandles(w, el) {
    ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].forEach((dir) => {
      const hnd = Win12.h('div', { class: 'rz rz-' + dir });
      hnd.addEventListener('pointerdown', (e) => this.startResize(e, w, dir));
      el.append(hnd);
    });
  },

  /* ---------- геометрия ---------- */
  setRect(w, r) {
    w.el.style.left = r.x + 'px';
    w.el.style.top = r.y + 'px';
    w.el.style.width = r.w + 'px';
    w.el.style.height = r.h + 'px';
  },

  focus(id) {
    const w = this.wins.get(id);
    if (!w) return;
    if (this.activeId === id && w.el.classList.contains('focused')) return;
    for (const o of this.wins.values()) o.el.classList.remove('focused');
    w.el.classList.add('focused');
    w.el.style.zIndex = ++this.z;
    this.activeId = id;
    Win12.Taskbar.update();
  },

  minimize(id) {
    const w = this.wins.get(id);
    if (!w || w.minimized) return;
    w.minimized = true;
    w.el.classList.add('minimizing');
    setTimeout(() => {
      w.el.style.display = 'none';
      w.el.classList.remove('minimizing');
    }, 190);
    if (this.activeId === id) this.activeId = null;
    Win12.Taskbar.update();
  },

  restore(w) {
    w.minimized = false;
    w.el.style.display = '';
    this.focus(w.id);
  },

  restoreFromState(w) {
    /* выход из maximized/snapped к предыдущему прямоугольнику */
    if (w._prevRect) {
      w.el.classList.remove('max');
      w.maximized = false; w.snapped = null;
      this.setRect(w, w._prevRect);
      w.rect = w._prevRect;
      w._prevRect = null;
    }
  },

  toggleMax(id) {
    const w = this.wins.get(id);
    if (!w) return;
    w.el.classList.add('anim');
    setTimeout(() => w.el.classList.remove('anim'), 240);
    if (w.maximized || w.snapped) {
      this.restoreFromState(w);
    } else {
      w._prevRect = { ...w.rect };
      w.maximized = true;
      w.el.classList.add('max');
      const r = this.maxRect();
      this.setRect(w, r);
      w.rect = r;
    }
    if (w._maxBtn) w._maxBtn.innerHTML = (w.maximized || w.snapped)
      ? '<svg viewBox="0 0 12 12"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.4"/><path d="M3.8 3.5V2.2c0-.7.5-1.2 1.2-1.2h4.8c.7 0 1.2.5 1.2 1.2V7c0 .7-.5 1.2-1.2 1.2H8.5"/></svg>'
      : '<svg viewBox="0 0 12 12"><rect x="1.5" y="1.5" width="9" height="9" rx="1.5"/></svg>';
  },

  snap(w, zone) {
    const W = this.layer.clientWidth, H = this.layer.clientHeight;
    const zones = {
      left:   { x: 0, y: 0, w: Math.round(W / 2), h: H },
      right:  { x: Math.round(W / 2), y: 0, w: Math.round(W / 2), h: H },
      tl: { x: 0, y: 0, w: Math.round(W / 2), h: Math.round(H / 2) },
      tr: { x: Math.round(W / 2), y: 0, w: Math.round(W / 2), h: Math.round(H / 2) },
      bl: { x: 0, y: Math.round(H / 2), w: Math.round(W / 2), h: Math.round(H / 2) },
      br: { x: Math.round(W / 2), y: Math.round(H / 2), w: Math.round(W / 2), h: Math.round(H / 2) },
      max: this.maxRect(),
    };
    const r = zones[zone];
    if (!r) return;
    if (!w.maximized && !w.snapped) w._prevRect = { ...w.rect };
    w.snapped = zone === 'max' ? null : zone;
    w.maximized = zone === 'max';
    w.el.classList.toggle('max', zone === 'max');
    w.rect = r;
    this.setRect(w, r);
    if (w._maxBtn) w._maxBtn.innerHTML = (w.maximized || w.snapped)
      ? '<svg viewBox="0 0 12 12"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.4"/><path d="M3.8 3.5V2.2c0-.7.5-1.2 1.2-1.2h4.8c.7 0 1.2.5 1.2 1.2V7c0 .7-.5 1.2-1.2 1.2H8.5"/></svg>'
      : '<svg viewBox="0 0 12 12"><rect x="1.5" y="1.5" width="9" height="9" rx="1.5"/></svg>';
  },

  close(id) {
    const w = this.wins.get(id);
    if (!w) return;
    try { if (w.app.unmount) w.app.unmount(w); } catch (e) {}
    w.el.classList.add('closing');
    Win12.sounds.close();
    setTimeout(() => w.el.remove(), 180);
    this.wins.delete(id);
    if (this.activeId === id) {
      this.activeId = null;
      /* фокус на верхнее окно */
      let top = null, tz = -1;
      for (const o of this.wins.values()) {
        if (o.minimized) continue;
        const z = parseInt(o.el.style.zIndex || 0, 10);
        if (z > tz) { tz = z; top = o; }
      }
      if (top) this.focus(top.id);
    }
    Win12.Taskbar.update();
  },

  /* ---------- перетаскивание + SNAP ---------- */
  wireDrag(w, tb) {
    tb.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.win-btn') || e.button !== 0) return;
      e.preventDefault();
      const startX = e.clientX, startY = e.clientY;
      let dragging = false;
      let zone = null;
      const snapPrev = Win12.el('snap-preview');

      const snapZoneFor = (x, y) => {
        const W = window.innerWidth, H = window.innerHeight - 52;
        const edge = 8;
        if (y <= edge) return 'max';
        if (x <= edge) return y < H * 0.28 ? 'tl' : y > H * 0.72 ? 'bl' : 'left';
        if (x >= W - edge) return y < H * 0.28 ? 'tr' : y > H * 0.72 ? 'br' : 'right';
        return null;
      };
      const showPreview = (z) => {
        const W = window.innerWidth, H = window.innerHeight - 52;
        const r = {
          left:   [0, 0, W / 2, H],
          right:  [W / 2, 0, W / 2, H],
          tl: [0, 0, W / 2, H / 2],
          tr: [W / 2, 0, W / 2, H / 2],
          bl: [0, H / 2, W / 2, H / 2],
          br: [W / 2, H / 2, W / 2, H / 2],
          max: [0, 0, W, H],
        }[z];
        if (!r) { snapPrev.style.display = 'none'; return; }
        Object.assign(snapPrev.style, { display: 'block', left: r[0] + 6 + 'px', top: r[1] + 6 + 'px', width: r[2] - 12 + 'px', height: r[3] - 12 + 'px' });
      };

      const move = (ev) => {
        if (!dragging && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 4) return;
        if (!dragging) {
          dragging = true;
          w.el.classList.add('dragging');
          w._dx = w.rect.x; w._dy = w.rect.y;
          if (w.maximized || w.snapped) {
            /* «отрываем» окно от края, сохраняя пропорцию курсора */
            const relX = Math.min(Math.max((ev.clientX - w.rect.x) / w.rect.w, 0), 1);
            this.restoreFromState(w);
            w._dx = Math.round(ev.clientX - w.rect.w * relX);
            w._dy = Math.max(0, ev.clientY - 22);
          }
        }
        const W = this.layer.clientWidth, H = this.layer.clientHeight;
        w.rect.x = Math.min(Math.max(w._dx + (ev.clientX - startX), -w.rect.w + 90), W - 90);
        w.rect.y = Math.min(Math.max(w._dy + (ev.clientY - startY), 0), H - 44);
        w.el.style.left = w.rect.x + 'px';
        w.el.style.top = w.rect.y + 'px';
        const nz = snapZoneFor(ev.clientX, ev.clientY);
        if (nz !== zone) { zone = nz; showPreview(nz); }
      };
      const up = (ev) => {
        tb.removeEventListener('pointermove', move);
        tb.removeEventListener('pointerup', up);
        tb.removeEventListener('pointercancel', up);
        if (dragging) {
          w.el.classList.remove('dragging');
          snapPrev.style.display = 'none';
          if (zone) {
            w.el.classList.add('anim');
            setTimeout(() => w.el.classList.remove('anim'), 240);
            this.snap(w, zone);
            Win12.sounds.click();
          }
        }
      };
      tb.setPointerCapture(e.pointerId);
      tb.addEventListener('pointermove', move);
      tb.addEventListener('pointerup', up);
      tb.addEventListener('pointercancel', up);
    });
  },

  /* ---------- ресайз ---------- */
  startResize(e, w, dir) {
    if (e.button !== 0 || w.maximized) return;
    e.preventDefault();
    e.stopPropagation();
    const startRect = { ...w.rect };
    const sx = e.clientX, sy = e.clientY;
    const MINW = 340, MINH = 220;
    w.el.classList.add('resizing');
    const move = (ev) => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      const r = { ...startRect };
      if (dir.includes('e')) r.w = Math.max(MINW, startRect.w + dx);
      if (dir.includes('s')) r.h = Math.max(MINH, startRect.h + dy);
      if (dir.includes('w')) {
        r.w = Math.max(MINW, startRect.w - dx);
        r.x = startRect.x + (startRect.w - r.w);
      }
      if (dir.includes('n')) {
        r.h = Math.max(MINH, startRect.h - dy);
        r.y = startRect.y + (startRect.h - r.h);
      }
      w.rect = r;
      this.setRect(w, r);
    };
    const up = () => {
      w.el.classList.remove('resizing');
      w.el.removeEventListener('pointermove', move);
      w.el.removeEventListener('pointerup', up);
    };
    w.el.setPointerCapture(e.pointerId);
    w.el.addEventListener('pointermove', move);
    w.el.addEventListener('pointerup', up);
  },
};
