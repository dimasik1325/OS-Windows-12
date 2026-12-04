/* ============================================================
   Windows 12 Concept — notepad.js  (v2)
   Блокнот: поиск, замена, перенос строк, сохранение в ФС
   ============================================================ */
'use strict';

Win12.apps.notepad = {
  id: 'notepad',
  name: 'Блокнот',
  icon: 'assets/icons/notepad.svg',
  cat: 'Утилиты',
  grad: 'linear-gradient(135deg,#3a49a0,#7ea2ff)',
  w: 680, h: 500, pinned: true, core: true, single: false,

  mount(body, win, arg) {
    let fileName = 'Безымянный.txt';
    let fsPath = null;

    const area = Win12.h('textarea', { class: 'np-area', spellcheck: 'false', placeholder: 'Начните печатать…' });
    const status = Win12.h('div', { class: 'np-status' });

    /* --- панель поиска/замены --- */
    const findInput = Win12.h('input', { class: 'np-find', placeholder: 'Найти…' });
    const replInput = Win12.h('input', { class: 'np-find', placeholder: 'Заменить на…' });
    const replRow = Win12.h('div', { class: 'np-findrow hidden' },
      findInput,
      Win12.h('button', {
        class: 'np-fbtn',
        onclick: () => {
          const q = findInput.value;
          if (!q) return;
          const idx = area.value.indexOf(q, area.selectionEnd);
          const at = idx >= 0 ? idx : area.value.indexOf(q);
          if (at >= 0) {
            area.focus();
            area.setSelectionRange(at, at + q.length);
          } else Win12.toast('notepad', 'Блокнот', `«${q}» не найдено`);
        },
      }, 'Найти'),
      Win12.h('button', {
        class: 'np-fbtn',
        onclick: () => {
          const q = findInput.value, r = replInput.value;
          if (!q) return;
          let n = 0;
          area.value = area.value.split(q).join(r);
          update();
          Win12.toast('notepad', 'Блокнот', 'Заменено: ' + (area.value.split(r).length - 1));
        },
      }, 'Заменить всё'),
    );
    const findBar = Win12.h('div', { class: 'np-findbar hidden' },
      Win12.h('div', { class: 'np-findrow' },
        Win12.h('span', { style: { fontSize: '12px', color: 'var(--text-dim)' } }, '🔍'),
        Win12.h('button', { class: 'np-fbtn', onclick: () => replRow.classList.toggle('hidden') }, '± Замена'),
        Win12.h('button', { class: 'np-fbtn np-close', onclick: () => findBar.classList.add('hidden') }, '✕'),
      ),
      replRow,
    );

    /* --- обновление статуса --- */
    const update = () => {
      const text = area.value;
      const lines = text.split('\n').length;
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      status.innerHTML = `<span>Строк: ${lines}</span><span>Слов: ${words}</span><span>Символов: ${text.length}</span>` +
        `<span style="margin-left:auto">${fileName}</span>`;
      win.setTitle(fileName + ' — Блокнот');
    };
    area.addEventListener('input', update);

    /* --- сохранение --- */
    const save = () => {
      /* если файл из ФС — пишем обратно */
      if (fsPath) {
        const node = Win12.FSUtil.node(fsPath);
        if (node) {
          node.content = area.value;
          node.size = Math.max(1, Math.ceil(area.value.length / 1024)) + ' КБ';
          Win12.FSUtil.save();
          Win12.toast('notepad', 'Блокнот', `Сохранено в ${fsPath.join('\\').slice(0, 40)}…`);
          update();
          return;
        }
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([area.value], { type: 'text/plain;charset=utf-8' }));
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      Win12.toast('notepad', 'Блокнот', `Файл «${fileName}» сохранён в загрузки.`);
    };

    /* --- меню --- */
    const menu = Win12.h('div', { class: 'np-menu' },
      Win12.h('button', {
        onclick: () => { area.value = ''; fileName = 'Безымянный.txt'; fsPath = null; update(); },
      }, 'Создать'),
      Win12.h('button', { onclick: save }, 'Сохранить (Ctrl+S)'),
      Win12.h('button', { onclick: () => { findBar.classList.toggle('hidden'); replRow.classList.add('hidden'); findInput.focus(); } }, 'Найти'),
      Win12.h('button', {
        onclick: (e) => {
          const on = area.style.whiteSpace !== 'pre';
          area.style.whiteSpace = on ? 'pre' : 'pre-wrap';
          e.currentTarget.textContent = on ? 'Перенос: выкл' : 'Перенос: вкл';
        },
      }, 'Перенос: вкл'),
      Win12.h('button', {
        onclick: (e) => {
          const cur = parseInt(area.style.fontSize, 10) || 14;
          const next = cur >= 20 ? 12 : cur + 2;
          area.style.fontSize = next + 'px';
          e.currentTarget.textContent = 'Шрифт ' + next + 'px';
        },
      }, 'Шрифт 14px'),
    );

    body.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); save(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') { e.preventDefault(); findBar.classList.remove('hidden'); findInput.focus(); }
    });

    body.append(Win12.h('div', { class: 'notepad' }, menu, findBar, area, status));
    if (arg && arg.content != null) {
      fileName = arg.name || 'Файл.txt';
      fsPath = arg.fsPath || null;
      area.value = arg.content;
    }
    update();
    setTimeout(() => area.focus(), 50);
  },
};
