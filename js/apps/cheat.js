/* ============================================================
   Windows 12 Concept — cheat.js
   Шпаргалка: формулы математики, физики, химии, IT
   ============================================================ */
'use strict';

Win12.apps.cheat = {
  id: 'cheat',
  name: 'Шпаргалка',
  icon: 'assets/icons/cheat.svg',
  cat: 'Учёба',
  grad: 'linear-gradient(135deg,#0891b2,#67e8f9)',
  w: 760, h: 540,

  mount(body, win) {
    let query = '';

    const list = Win12.h('div', { class: 'cheat-list' });
    const tabs = Win12.h('div', { class: 'ck-tabs' });

    function render(subject) {
      list.innerHTML = '';
      const q = query.trim().toLowerCase();
      const subjects = q
        ? Win12.FORMULAS
        : subject ? Win12.FORMULAS.filter((s) => s.subject === subject) : Win12.FORMULAS;

      let found = 0;
      for (const s of subjects) {
        const matchedSections = s.sections
          .map((sec) => ({
            title: sec.title,
            items: sec.items.filter((it) =>
              !q || it.n.toLowerCase().includes(q) || it.f.toLowerCase().includes(q)),
          }))
          .filter((sec) => sec.items.length);
        if (!matchedSections.length) continue;
        list.append(Win12.h('div', { class: 'cheat-subject' }, s.subject));
        for (const sec of matchedSections) {
          list.append(Win12.h('div', { class: 'cheat-sec' }, sec.title));
          for (const it of sec.items) {
            found++;
            list.append(Win12.h('div', { class: 'cheat-row' },
              Win12.h('div', { class: 'cheat-n' }, it.n),
              Win12.h('div', { class: 'cheat-f' }, it.f)
            ));
          }
        }
      }
      if (!found) list.append(Win12.h('div', { class: 'nc-empty' }, 'Ничего не найдено'));
    }

    function buildTabs() {
      tabs.innerHTML = '';
      const all = Win12.h('button', {
        onclick: () => { activate(all); render(null); },
      }, 'Все');
      tabs.append(all);
      for (const s of Win12.FORMULAS) {
        const b = Win12.h('button', {
          onclick: () => { activate(b); render(s.subject); },
        }, s.subject);
        tabs.append(b);
      }
      function activate(btn) {
        tabs.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
      }
      all.classList.add('active');
    }

    const search = Win12.h('input', {
      class: 'cal-input wide', placeholder: '🔍 Поиск по формулам…',
      oninput: (e) => { query = e.currentTarget.value; render(null); },
    });

    body.append(Win12.h('div', { class: 'cheat-app' },
      Win12.h('div', { class: 'notes-top' }, search,
        Win12.h('span', { style: { color: 'var(--text-faint)', fontSize: '11px' } },
          `${Win12.FORMULAS.reduce((n, s) => n + s.sections.reduce((m, x) => m + x.items.length, 0), 0)} формул`)),
      tabs,
      list
    ));
    buildTabs();
    render(null);
  },
};
