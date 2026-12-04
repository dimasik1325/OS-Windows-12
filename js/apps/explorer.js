/* ============================================================
   Windows 12 Concept — explorer.js  (v2)
   Проводник: виртуальная ФС + создание/удаление + сохранение
   ============================================================ */
'use strict';

/* виртуальный диск C: */
function f(size, kind) { return { file: true, size, kind: kind || 'Файл' }; }
function txt(content) { return { file: true, size: Math.max(1, Math.ceil(content.length / 1024)) + ' КБ', kind: 'Текст', content }; }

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
          'читай_меня.txt': txt('Добро пожаловать в Windows 12 Concept!\n\nЭто полностью рабочий концепт операционной системы в браузере.\n\nЧто попробовать:\n1. Перетащи окно к краю экрана — привязка!\n2. ПКМ по рабочему столу.\n3. Терминал → команды tree, neofetch, fortune.\n4. Параметры → Персонализация → обои.\n5. Игры: Тетрис, Змейка, 2048, Сапёр.\n\nПриятной работы!'),
          'планы.txt': txt('ПЛАНЫ НА WINDOWS 12\n\n[x] Стекломорфизм везде\n[x] Привязка окон\n[x] Тёмная и светлая темы\n[x] Синтезатор звука на WebAudio\n[x] 28 приложений\n[ ] Нейрокомпилятор (когда-нибудь)'),
        },
        'Загрузки': { 'windows12_setup.exe': f('8,2 ГБ', 'Приложение'), 'обои_пак.zip': f('120 МБ', 'Архив') },
        'Изображения': {},
        'Музыка': {},
      },
    },
  },
};

/* утилиты ФС: сохранение пользовательской части в localStorage */
Win12.FSUtil = {
  node(path) {
    let n = Win12.FS;
    for (const k of path) { n = n[k]; if (!n) return null; }
    return n;
  },
  save() {
    try {
      Win12.settings.fs = JSON.parse(JSON.stringify(Win12.FS['Локальный диск (C:)']['Пользователи']['Дима']));
      Win12.saveSettings();
    } catch (e) { /* переполнение — игнорируем */ }
  },
  restore() {
    if (Win12.settings.fs && typeof Win12.settings.fs === 'object') {
      Win12.FS['Локальный диск (C:)']['Пользователи']['Дима'] = Win12.settings.fs;
    }
  },
};
Win12.FSUtil.restore();

Win12.apps.explorer = {
  id: 'explorer',
  name: 'Проводник',
  icon: 'assets/icons/explorer.svg',
  cat: 'Система',
  grad: 'linear-gradient(135deg,#8a5a12,#f0b445)',
  w: 880, h: 560, desktop: true, pinned: true, core: true,

  mount(body, win, arg) {
    let path = ['Локальный диск (C:)', 'Пользователи', 'Дима'];
    let history = [];
    let selected = null;
    let listView = false;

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

    const inUserArea = () => path[0] === 'Локальный диск (C:)' && path[1] === 'Пользователи';

    /* кнопки действий */
    const btnNewFolder = Win12.h('button', { class: 'ex-tool', title: 'Новая папка', html: '📁+ <small>Папка</small>' });
    const btnNewFile = Win12.h('button', { class: 'ex-tool', title: 'Новый текстовый файл', html: '📄+ <small>Файл</small>' });
    const btnRename = Win12.h('button', { class: 'ex-tool', title: 'Переименовать (F2)', html: '✏️ <small>Имя</small>' });
    const btnDelete = Win12.h('button', { class: 'ex-tool', title: 'Удалить (Del)', html: '🗑 <small>Удалить</small>' });
    const btnView = Win12.h('button', { class: 'ex-tool', title: 'Вид: значки/список', html: '📋' });

    function uniqueName(base) {
      const n = Win12.FSUtil.node(path);
      if (!n[base]) return base;
      for (let i = 2; ; i++) if (!n[`${base} (${i})`]) return `${base} (${i})`;
    }

    btnNewFolder.addEventListener('click', () => {
      if (!inUserArea()) { Win12.toast('explorer', 'Проводник', 'Создавать можно только в папках пользователя'); return; }
      const n = Win12.FSUtil.node(path);
      n[uniqueName('Новая папка')] = {};
      Win12.FSUtil.save(); render();
    });
    btnNewFile.addEventListener('click', () => {
      if (!inUserArea()) { Win12.toast('explorer', 'Проводник', 'Создавать можно только в папках пользователя'); return; }
      const n = Win12.FSUtil.node(path);
      const name = uniqueName('Новый документ.txt');
      n[name] = txt('');
      Win12.FSUtil.save(); render();
    });
    btnRename.addEventListener('click', () => {
      if (!selected) { Win12.toast('explorer', 'Проводник', 'Сначала выберите элемент'); return; }
      if (!inUserArea()) { Win12.toast('explorer', 'Проводник', 'Переименовывать можно только у пользователя'); return; }
      const newName = window.prompt('Новое имя:', selected);
      if (!newName || newName === selected) return;
      const n = Win12.FSUtil.node(path);
      if (n[newName]) { Win12.toast('explorer', 'Проводник', 'Такое имя уже занято'); return; }
      n[newName] = n[selected];
      delete n[selected];
      Win12.FSUtil.save(); render();
    });
    btnDelete.addEventListener('click', () => {
      if (!selected) { Win12.toast('explorer', 'Проводник', 'Сначала выберите элемент'); return; }
      const n = Win12.FSUtil.node(path);
      const t = n[selected];
      if (!t) return;
      if (!inUserArea()) { Win12.toast('explorer', 'Проводник', 'Системные папки защищены 🔒'); return; }
      if (!t.file && Object.keys(t).length) { Win12.toast('explorer', 'Проводник', 'Папка не пуста'); return; }
      delete n[selected];
      selected = null;
      Win12.FSUtil.save(); render();
      Win12.sounds.close();
    });
    btnView.addEventListener('click', () => {
      listView = !listView;
      bodyGrid.classList.toggle('list', listView);
    });

    /* сайдбар */
    const quick = [
      { label: 'Рабочий стол', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Рабочий стол'], ico: '🖥️' },
      { label: 'Документы', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Документы'], ico: '📄' },
      { label: 'Загрузки', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Загрузки'], ico: '⬇️' },
      { label: 'Изображения', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Изображения'], ico: '🖼️' },
      { label: 'Музыка', target: ['Локальный диск (C:)', 'Пользователи', 'Дима', 'Музыка'], ico: '🎵' },
      { label: 'Этот компьютер', target: ['Локальный диск (C:)'], ico: '💽' },
    ];
    const sideBtns = [];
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

    function go(newPath, pushHist) {
      if (pushHist) history.push([...path]);
      path = [...newPath];
      selected = null;
      render();
    }

    function openItem(name, item) {
      if (!item.file) { go([...path, name], true); return; }
      if (item.content != null) {
        Win12.WM.open('notepad', { name, content: item.content, fsPath: [...path, name] });
      } else if (name.endsWith('.exe')) {
        Win12.sounds.error();
        Win12.toast('explorer', 'Контроль приложений', `«${name}» нельзя запустить: это концепт, а не настоящая Windows 🙂`);
      } else {
        Win12.toast('explorer', 'Проводник', `Нет приложения для «${name}»`);
      }
    }

    function render() {
      /* крошки */
      crumbs.innerHTML = '';
      path.forEach((p, i) => {
        const label = p === 'Локальный диск (C:)' ? 'C:' : p;
        crumbs.append(Win12.h('button', { class: 'ex-crumb', onclick: () => go(path.slice(0, i + 1), true) }, label));
        if (i < path.length - 1) crumbs.append(Win12.h('span', { style: { color: 'var(--text-faint)' } }, '›'));
      });
      win.setTitle(path[path.length - 1] + ' — Проводник');

      /* сетка */
      bodyGrid.innerHTML = '';
      const n = Win12.FSUtil.node(path) || {};
      const names = Object.keys(n).sort((a, b) => (n[a].file ? 1 : 0) - (n[b].file ? 1 : 0) || a.localeCompare(b, 'ru'));
      if (!names.length) bodyGrid.append(Win12.h('div', { class: 'ex-empty' }, 'Эта папка пуста'));
      for (const name of names) {
        const item = n[name];
        const el = Win12.h('button', { class: 'ex-item' + (selected === name ? ' selected' : '') },
          Win12.h('img', { src: iconFor(name, item) }),
          Win12.h('span', {}, name),
          listView && item.file ? Win12.h('small', { style: { color: 'var(--text-faint)', fontSize: '10px' } }, item.size) : null
        );
        el.addEventListener('click', () => {
          selected = name;
          bodyGrid.querySelectorAll('.ex-item.selected').forEach((x) => x.classList.remove('selected'));
          el.classList.add('selected');
          status.textContent = item.file ? `${name} — ${item.size}` : `Папка: ${name}`;
        });
        el.addEventListener('dblclick', () => openItem(name, item));
        el.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          selected = name;
          render();
          Win12.Menu.show(e.clientX, e.clientY, [
            { icon: '📂', label: 'Открыть', action: () => openItem(name, item) },
            { icon: '✏️', label: 'Переименовать', disabled: !inUserArea(), action: () => btnRename.click() },
            { icon: '🗑', label: 'Удалить', disabled: !inUserArea(), action: () => btnDelete.click() },
          ]);
        });
        bodyGrid.append(el);
      }
      status.textContent = `Элементов: ${names.length}  •  ${pathStr()}`;

      for (const [b, t] of sideBtns) b.classList.toggle('active', t.join('/') === path.join('/'));
      nav.disabled = !history.length;
      up.disabled = path.length <= 1;
    }

    function pathStr() { return path.join(' \\ ').replace(' \\ Локальный диск (C:)', 'C:'); }

    /* клавиши: F2 переименовать, Delete удалить */
    body.addEventListener('keydown', (e) => {
      if (e.key === 'F2' && selected) { e.preventDefault(); btnRename.click(); }
      if (e.key === 'Delete' && selected) { e.preventDefault(); btnDelete.click(); }
    });

    nav.addEventListener('click', () => { if (history.length) go(history.pop(), false); });
    up.addEventListener('click', () => { if (path.length > 1) go(path.slice(0, -1), true); });

    body.append(Win12.h('div', { class: 'explorer' },
      sidebar,
      Win12.h('div', { class: 'ex-main' },
        Win12.h('div', { class: 'ex-toolbar' }, nav, up, crumbs),
        Win12.h('div', { class: 'ex-actions' }, btnNewFolder, btnNewFile, btnRename, btnDelete, btnView),
        bodyGrid,
        status
      )
    ));
    render();

    win._ex = {
      go,
      openFileAt: (fsPath) => {
        const item = Win12.FSUtil.node(fsPath);
        if (item) openItem(fsPath[fsPath.length - 1], item);
      },
    };
  },
  onArg(win, arg) {
    if (arg && arg.path) win._ex.go(arg.path, true);
    if (arg && arg.openFile) win._ex.openFileAt(arg.openFile);
  },
};
