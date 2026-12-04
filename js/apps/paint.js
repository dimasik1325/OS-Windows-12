/* ============================================================
   Windows 12 Concept — paint.js
   Рисование
   ============================================================ */
'use strict';

Win12.apps.paint = {
  id: 'paint',
  name: 'Paint',
  icon: 'assets/icons/paint.svg',
  cat: 'Творчество',
  grad: 'linear-gradient(135deg,#f59e0b,#ff7ba9)',
  w: 860, h: 580,

  mount(body, win) {
    const canvas = Win12.h('canvas', { width: '800', height: '480' });
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    let color = '#1f2438';
    let size = 4;
    let erasing = false;

    const COLORS = ['#1f2438', '#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#7fd7ff', '#ffffff'];
    const palette = Win12.h('div', { class: 'pt-colors' });
    for (const c of COLORS) {
      const b = Win12.h('button', {
        class: 'pt-color' + (c === color ? ' active' : ''),
        style: { background: c },
        title: c,
        onclick: () => {
          color = c; erasing = false;
          palette.querySelectorAll('.pt-color').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        },
      });
      palette.append(b);
    }

    const sizeInput = Win12.h('input', { type: 'range', min: 2, max: 40, value: size });
    sizeInput.style.width = '110px';
    sizeInput.addEventListener('input', () => size = +sizeInput.value);

    const eraser = Win12.h('button', { class: 'st-btn ghost', onclick: () => { erasing = !erasing; eraser.textContent = erasing ? '🖌 Кисть' : '🧽 Ластик'; } }, '🧽 Ластик');
    const clear = Win12.h('button', {
      class: 'st-btn ghost',
      onclick: () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); },
    }, '🗑 Очистить');
    const save = Win12.h('button', {
      class: 'st-btn',
      onclick: () => {
        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/png');
        a.download = 'paint-win12.png';
        a.click();
        Win12.toast('paint', 'Paint', 'Рисунок сохранён в загрузки.');
      },
    }, '💾 Сохранить PNG');

    let drawing = false, lastX = 0, lastY = 0;
    const pos = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * (canvas.width / r.width),
        y: (e.clientY - r.top) * (canvas.height / r.height),
      };
    };
    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      const p = pos(e);
      lastX = p.x; lastY = p.y;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const p = pos(e);
      ctx.strokeStyle = erasing ? '#ffffff' : color;
      ctx.lineWidth = erasing ? size * 2.5 : size;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      lastX = p.x; lastY = p.y;
    });
    canvas.addEventListener('pointerup', () => drawing = false);

    body.append(Win12.h('div', { class: 'paint' },
      Win12.h('div', { class: 'pt-bar' },
        palette,
        Win12.h('label', {}, 'Размер', sizeInput),
        eraser, clear, save
      ),
      Win12.h('div', { class: 'pt-canvas-wrap' }, canvas)
    ));
  },
};
