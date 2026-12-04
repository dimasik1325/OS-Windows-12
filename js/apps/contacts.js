/* ============================================================
   Windows 12 Concept — contacts.js
   Контакты (сохраняются)
   ============================================================ */
'use strict';

Win12.apps.contacts = {
  id: 'contacts',
  name: 'Контакты',
  icon: 'assets/icons/contacts.svg',
  cat: 'Работа',
  grad: 'linear-gradient(135deg,#0d9488,#34d399)',
  w: 720, h: 520,

  AVA_COLORS: ['#4cc2ff', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6'],

  mount(body, win) {
    let query = '';
    const listEl = Win12.h('div', { class: 'ct-list' });
    const all = () => Win12.settings.contacts || (Win12.settings.contacts = []);

    /* демо-контакты при первом запуске */
    if (!Win12.settings.contacts) {
      Win12.settings.contacts = [
        { name: 'Мама', phone: '+7 (900) 000-00-01', email: '', note: 'Звонить чаще 💚' },
        { name: 'Саппорт Windows 12', phone: '8-800-12-12', email: 'help@win12.concept', note: 'Концепт — так что не звоните 🙂' },
        { name: 'dimasik1325', phone: '', email: 'github.com/dimasik1325', note: 'Автор системы' },
      ];
      Win12.saveSettings();
    }

    function avaColor(name) {
      let h = 0;
      for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
      return this.AVA_COLORS[h % this.AVA_COLORS.length];
    }

    function render() {
      listEl.innerHTML = '';
      const q = query.trim().toLowerCase();
      const filtered = all().filter((c) =>
        !q || c.name.toLowerCase().includes(q) || (c.phone || '').includes(q) || (c.email || '').toLowerCase().includes(q));
      if (!filtered.length) listEl.append(Win12.h('div', { class: 'nc-empty' }, q ? 'Ничего не найдено' : 'Нет контактов'));
      filtered.forEach((c) => {
        const initials = c.name.split(/\s+/).map((w) => w.charAt(0)).slice(0, 2).join('').toUpperCase();
        const row = Win12.h('div', { class: 'ct-row' },
          Win12.h('div', { class: 'ct-ava', style: { background: avaColor.call(Win12.apps.contacts, c.name) } }, initials),
          Win12.h('div', { class: 'ct-info' },
            Win12.h('div', { class: 'ct-name' }, c.name),
            Win12.h('div', { class: 'ct-sub' }, [c.phone, c.email].filter(Boolean).join(' · ') || '—'),
            c.note ? Win12.h('div', { class: 'ct-note' }, c.note) : null
          ),
          Win12.h('div', { class: 'ct-actions' },
            Win12.h('button', {
              title: 'Редактировать',
              onclick: () => editContact(c),
            }, '✏️'),
            Win12.h('button', {
              title: 'Удалить',
              onclick: () => {
                Win12.settings.contacts = all().filter((x) => x !== c);
                save(); render();
                Win12.sounds.close();
              },
            }, '🗑')
          )
        );
        listEl.append(row);
      });
    }

    function save() { Win12.saveSettings(); }

    function editContact(c) {
      const isNew = !c;
      const name = Win12.h('input', { class: 'cal-input', placeholder: 'Имя', value: c ? c.name : '' });
      const phone = Win12.h('input', { class: 'cal-input', placeholder: 'Телефон', value: c ? (c.phone || '') : '' });
      const email = Win12.h('input', { class: 'cal-input', placeholder: 'E-mail', value: c ? (c.email || '') : '' });
      const note = Win12.h('input', { class: 'cal-input', placeholder: 'Заметка', value: c ? (c.note || '') : '' });
      const form = Win12.h('div', { class: 'ct-form' },
        Win12.h('div', { class: 'st-nav-title' }, isNew ? 'Новый контакт' : 'Редактирование'),
        name, phone, email, note,
        Win12.h('div', { class: 'ck-row' },
          Win12.h('button', {
            class: 'st-btn',
            onclick: () => {
              if (!name.value.trim()) { name.focus(); return; }
              const obj = { name: name.value.trim(), phone: phone.value.trim(), email: email.value.trim(), note: note.value.trim() };
              if (isNew) all().push(obj);
              else Object.assign(c, obj);
              save(); render();
              Win12.sounds.notify();
            },
          }, 'Сохранить'),
          Win12.h('button', { class: 'ck-btn', onclick: render }, 'Отмена')
        )
      );
      listEl.innerHTML = '';
      listEl.append(form);
      name.focus();
    }

    const search = Win12.h('input', {
      class: 'cal-input wide', placeholder: '🔍 Поиск контактов…',
      oninput: (e) => { query = e.currentTarget.value; render(); },
    });

    body.append(Win12.h('div', { class: 'contacts-app' },
      Win12.h('div', { class: 'notes-top' },
        search,
        Win12.h('button', { class: 'st-btn', onclick: () => editContact(null) }, '＋ Добавить')
      ),
      listEl
    ));
    render();
  },
};
