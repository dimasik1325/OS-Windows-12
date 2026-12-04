/* ============================================================
   Windows 12 Concept — notepad.js
   Блокнот
   ============================================================ */
'use strict';

Win12.apps.notepad = {
  id: 'notepad',
  name: 'Блокнот',
  icon: 'assets/icons/notepad.svg',
  cat: 'Утилиты',
  grad: 'linear-gradient(135deg,#3a49a0,#7ea2ff)',
  w: 660, h: 480, pinned: true, core: true, single: false,

  mount(body, win, arg) {
    let fileName = 'Безымянный.txt';
    const area = Win12.h('textarea', {
      class: 'np-area', spellcheck: 'false', placeholder: 'Начните печатать…',
    });
    const status = Win12.h('div', { class: 'np-status' });

    const update = () => {
      const text = area.value;
      const lines = text.split('\n').length;
      status.innerHTML = `<span>Строк: ${lines}</span><span>Символов: ${text.length}</span>` +
        `<span style="margin-left:auto">${fileName}</span>`;
      win.setTitle(fileName + ' — Блокнот');
    };
    area.addEventListener('input', update);

    const save = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([area.value], { type: 'text/plain;charset=utf-8' }));
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      Win12.toast('notepad', 'Блокнот', `Файл «${fileName}» сохранён в загрузки.`);
    };

    const menu = Win12.h('div', { class: 'np-menu' },
      Win12.h('button', {
        onclick: () => { area.value = ''; fileName = 'Безымянный.txt'; update(); },
      }, 'Создать'),
      Win12.h('button', { onclick: save }, 'Сохранить (Ctrl+S)'),
      Win12.h('button', {
        onclick: () => { area.select(); document.execCommand('copy'); },
      }, 'Копировать всё'),
    );

    body.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); save(); }
    });

    body.append(Win12.h('div', { class: 'notepad' }, menu, area, status));
    if (arg && arg.content != null) {
      fileName = arg.name || 'Файл.txt';
      area.value = arg.content;
    }
    update();
    setTimeout(() => area.focus(), 50);
  },
};
