/* ============================================================
   Windows 12 Concept — explorer.js
   Проводник с виртуальной файловой системой
   ============================================================ */
'use strict';

/* виртуальный диск C: */
function f(size, kind) { return { file: true, size, kind: kind || 'Файл' }; }
function txt(content) { return { file: true, size: Math.ceil(content.length / 1024) + ' КБ', kind: 'Текст', content }; }

Win12.FS = {
  'Локальный диск (C:)': {
    'Windows': {
      'System32': { 'kernel12.dll': f('412 КБ'), 'win12.sys': f('318 КБ'), 'fluent.dll': f('96 КБ') },
      'Темы': { 'FluentGlass.theme': f('24 КБ'), 'Midnight.theme': f('19 КБ') },
      'Журналы': {},
    },
    'Program Files': {
      'Aurora': { 'aurora.exe': f('96 МБ', 'Приложение') },
      'Concept Studio': { 'studio.exe': f('210 МБ', 'Приложение') },
    },
    'Пользователи': {
      'Дима': {
        'Рабочий стол': {},
        'Документы': {
          'читай_меня.txt': txt('Добро пожаловать в Windows 12 Concept!\n\nЭто полностью рабочий концепт операционной системы в браузере.\n\nЧто попробовать:\n1. Перетащи окно к краю экрана — привязка!\n2. ПКМ по рабочему столу.\n3. Терминал → команда neofetch.\n4. Параметры → Персонализация → обои.\n\nПриятной работы!'),
          'планы.txt': txt('ПЛАНЫ НА WINDOWS 12\n\n[x] Стекломорфизм везде\n[x] Привязка окон\n[x] Тёмная и светлая темы\n[x] Синтезатор звука на WebAudio\n[ ] Нейрокомпилятор (когда-нибудь)\n[ ] Порт на тостер'),
        },
        'Загрузки': { 'windows12_setup.exe': f('8,2 ГБ', 'Приложение'), 'обои_пак.zip': f('120 МБ', 'Архив') },
        'Изображения': {},
        'Музыка': {},
      },
    },
  },
};

Win12.apps.explorer = {
  id: 'explorer',
  name: 'Проводник',
  icon: 'assets/icons/explorer.svg',
  cat: 'Система',
  grad: 'linear-gradient(135deg,#8a5a12,#f0b445)',
  w: 860, h: 550, desktop: true, pinned: true, core: true,

  mount(body, win, arg) {
    let path = ['Локальный диск (C:)', 'Пользователи', 'Дима'];
    let history = [];
    const iconFor = (name, node) => {
      if (!node.file) return 'assets/icons/folder.svg';
      if (name.endsWith('.txt')) return 'assets/icons/txt.svg';
      return 'assets/icons/file.svg';
    };

    const nav = Win12.h('button', { class: 'ex-nav', title: 'Назад', html: '←' });
    const up = Win12.h('button', { class: 'ex-nav', title: 'Вверх', html: '↑' });
    const crumbs = Win12.h('div', { class: 'ex-breadcrumbs' });
    const bodyGrid = Win12.h('div', { class: 'ex-body' });
    const status = Win12.h('div', { class: 'ex-status' }, 'Готово');

    /* сайдбар */
    const quick = [
      { label: 'Рабочий стол', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Рабочий стол'], ico: '🖥️' },
      { label: 'Документы', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Документы'], ico: '📄' },
      { label: 'Загрузки', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Загрузки'], ico: '⬇️' },
      { label: 'Изображения', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Изображения'], ico: '🖼️' },
      { label: 'Музыка', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Музыка'], ico: '🎵' },
      { label: 'Этот компьютер', target: ['Локальный диск (C:)'], ico: '💽' },
    ];
    let sideBtns = [];
    const sidebar = Win12.h('div', { class: 'ex-sidebar' },
      Win12.h('div', { style: { fontSize: '11px', color: 'var(--text-faint)', padding: '4px 11px 8px' } }, 'БЫСТРЫЙ ДОСТУП'),
      quick.map((q) => {
        const b = Win12.h('button', { class: 'ex-side-item' },
          Win12.h('span', {}, q.ico), Win12.h('span', {}, q.label));
        b.addEventListener('click', () => go(q.target, true));
        sideBtns.push([b, q.target]);
        return b;
      })
    );

    function node() {
      let n = Win12.FS;
      for (const p of path) n = n[p];
      return n || {};
    }
    function pathStr() { return path.join(' \\ ').replace(' \\ Локальный диск (C:)', 'C:'); }

    function go(newPath, pushHist) {
      if (pushHist) history.push([...path]);
      path = [...newPath];
      render();
    }

    function render() {
      /* хлебные крошки */
      crumbs.innerHTML = '';
      path.forEach((p, i) => {
        const label = p === 'Локальный диск (C:)' ? 'C:' : p;
        crumbs.append(Win12.h('button', {
          class: 'ex-crumb',
          onclick: () => go(path.slice(0, i + 1), true),
        }, label));
        if (i < path.length - 1) crumbs.append(Win12.h('span', { style: { color: 'var(--text-faint)' } }, '›'));
      });
      win.setTitle(pathStr().split(' \\ ').pop() + ' — Проводник');

      /* содержимое */
      bodyGrid.innerHTML = '';
      const n = node();
      const names = Object.keys(n).sort((a, b) => {
        const fa = n[a].file ? 1 : 0, fb = n[b].file ? 1 : 0;
        return fa - fb || a.localeCompare(b, 'ru');
      });
      if (!names.length) bodyGrid.append(Win12.h('div', { class: 'ex-empty' }, 'Эта папка пуста'));
      for (const name of names) {
        const item = n[name];
        const el = Win12.h('button', { class: 'ex-item' },
          Win12.h('img', { src: iconFor(name, item) }),
          Win12.h('span', {}, name)
        );
        el.addEventListener('click', () => {
          bodyGrid.querySelectorAll('.ex-item.selected').forEach((x) => x.classList.remove('selected'));
          el.classList.add('selected');
          status.textContent = item.file ? `${name} — ${item.size}` : `Папка: ${name}`;
        });
        el.addEventListener('dblclick', () => {
          if (!item.file) { go([...path, name], true); return; }
          if (item.content != null) {
            Win12.WM.open('notepad', { name, content: item.content });
          } else if (name.endsWith('.exe')) {
            Win12.sounds.error();
            Win12.toast('explorer', 'Контроль приложений', `«${name}» нельзя запустить: это концепт, а не настоящая Windows 🙂`);
          } else {
            Win12.toast('explorer', 'Проводник', `Нет приложения для «${name}»`);
          }
        });
        bodyGrid.append(el);
      }
      status.textContent = `Элементов: ${names.length}  •  ${pathStr()}`;

      /* подсветка сайдбара */
      for (const [b, t] of sideBtns) b.classList.toggle('active', t.join('/') === path.join('/'));
      nav.disabled = !history.length;
      up.disabled = path.length <= 1;
    }

    nav.addEventListener('click', () => { if (history.length) go(history.pop(), false); });
    up.addEventListener('click', () => { if (path.length > 1) go(path.slice(0, -1), true); });

    body.append(Win12.h('div', { class: 'explorer' },
      sidebar,
      Win12.h('div', { class: 'ex-main' },
        Win12.h('div', { class: 'ex-toolbar' }, nav, up, crumbs),
        bodyGrid,
        status
      )
    ));
    render();

    win._ex = { go };
  },
  onArg(win, arg) { if (arg && arg.path) win._ex.go(arg.path, true); },
};
