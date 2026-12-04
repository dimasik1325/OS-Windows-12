/* ============================================================
   Windows 12 Concept — about.js
   О системе
   ============================================================ */
'use strict';

Win12.apps.about = {
  id: 'about',
  name: 'О системе',
  icon: 'assets/icons/about.svg',
  cat: 'Система',
  grad: 'linear-gradient(135deg,#0a0f1f,#2f6ff0)',
  w: 560, h: 580, desktop: true, core: true,

  REPO: 'https://github.com/dimasik1325/OS-Windows-12',

  mount(body, win) {
    const check = Win12.h('button', { class: 'st-btn' }, 'Проверить обновления');
    check.addEventListener('click', () => {
      check.textContent = 'Проверка…'; check.disabled = true;
      setTimeout(() => {
        check.textContent = 'У вас последняя версия ✨';
        setTimeout(() => { check.textContent = 'Проверить обновления'; check.disabled = false; }, 2600);
      }, 1500);
    });

    body.append(Win12.h('div', { class: 'about' },
      Win12.h('img', { class: 'ab-logo', src: 'assets/icons/winlogo.svg' }),
      Win12.h('h2', {}, 'Windows 12 Concept'),
      Win12.h('div', { class: 'ab-ver' }, `Версия ${Win12.version} · сборка ${Win12.build} · FluentGlass Shell`),
      Win12.h('div', { class: 'ab-note' },
        'Полностью рабочий концепт ОС в браузере: стекломорфизм, привязка окон, синтез звука, 14 приложений. Написан с нуля на HTML, CSS и JavaScript.'),
      Win12.h('div', { class: 'ab-note', style: { fontSize: '12px', color: 'var(--text-faint)' } },
        'Автор: dimasik1325'),
      Win12.h('div', { class: 'ab-row' },
        Win12.h('button', {
          class: 'st-btn',
          onclick: () => window.open(this.REPO, '_blank'),
        }, '🐙 GitHub-репозиторий'),
        check
      ),
      Win12.h('div', { style: { marginTop: '10px', fontSize: '11.5px', color: 'var(--text-faint)' } },
        `Сервер: сборка ${new Date().toISOString().slice(0, 10)} · локальное время ${new Date().toLocaleTimeString('ru-RU')}`)
    ));
  },
};
