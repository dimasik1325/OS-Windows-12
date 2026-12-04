/* ============================================================
   Windows 12 Concept — notes.js
   Заметки-стикеры (сохраняются)
   ============================================================ */
'use strict';

Win12.apps.notes = {
  id: 'notes',
  name: 'Заметки',
  icon: 'assets/icons/notes.svg',
  cat: 'Работа',
  grad: 'linear-gradient(135deg,#f97316,#fbbf24)',
  w: 720, h: 520,

  COLORS: ['#fef3c7', '#dbeafe', '#dcfce7', '#fce7f3', '#ede9fe', '#ffedd5'],

  mount(body, win) {
    const list = Win12.h('div', { class: 'notes-grid' });
    const all = () => Win12.settings.notes || (Win12.settings.notes = []);

    function save() { Win12.saveSettings(); }

    function addNote() {
      all().unshift({ text: '', color: 0, ts: Date.now() });
      save();
      render();
      Win12.sounds.click();
    }

    function render() {
      list.innerHTML = '';
      if (!all().length) {
        list.append(Win12.h('div', { class: 'nc-empty', style: { gridColumn: '1/-1' } },
          'Заметок пока нет. Добавьте первую! ✏️'));
      }
      all().forEach((n, i) => {
        const ta = Win12.h('textarea', {
          class: 'note-area', placeholder: 'Напишите что-нибудь…',
          style: { background: Win12.apps.notes.COLORS[n.color % Win12.apps.notes.COLORS.length] },
          oninput: (e) => { n.text = e.currentTarget.value; n.ts = Date.now(); save(); },
        });
        ta.value = n.text;
        const card = Win12.h('div', { class: 'note-card' },
          Win12.h('div', { class: 'note-bar' },
            Win12.h('button', {
              class: 'note-color', title: 'Сменить цвет',
              onclick: () => { n.color = (n.color + 1) % Win12.apps.notes.COLORS.length; save(); render(); },
            }, '🎨'),
            Win12.h('span', { class: 'note-date' }, new Date(n.ts).toLocaleDateString('ru-RU')),
            Win12.h('button', {
              class: 'nc-x', title: 'Удалить',
              onclick: () => { all().splice(i, 1); save(); render(); Win12.sounds.close(); },
            }, '✕')
          ),
          ta
        );
        list.append(card);
      });
    }

    body.append(Win12.h('div', { class: 'notes-app' },
      Win12.h('div', { class: 'notes-top' },
        Win12.h('button', { class: 'st-btn', onclick: addNote }, '＋ Новая заметка'),
        Win12.h('span', { style: { color: 'var(--text-faint)', fontSize: '12px' } },
          'Сохраняются автоматически')
      ),
      list
    ));
    render();
  },
};
