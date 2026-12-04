/* ============================================================
   Windows 12 Concept — terminal.js  (v2)
   Терминал: 20+ команд, безопасный вывод, история
   ============================================================ */
'use strict';

Win12.apps.terminal = {
  id: 'terminal',
  name: 'Терминал',
  icon: 'assets/icons/terminal.svg',
  cat: 'Система',
  grad: 'linear-gradient(135deg,#0b1120,#1c2740)',
  w: 780, h: 500, pinned: true, core: true,

  mount(body, win) {
    let cwd = ['Локальный диск (C:)', 'Пользователи', 'Дима'];
    const hist = [];
    let histIdx = 0;
    win._timers = [];

    const out = Win12.h('div');
    const term = Win12.h('div', { class: 'terminal', onclick: () => input.focus() });
    const input = Win12.h('input', { class: 'term-input', spellcheck: 'false', autocomplete: 'off' });

    const HOME = () => Win12.FS['Локальный диск (C:)']['Пользователи']['Дима'];

    const fsNode = (p) => { let n = Win12.FS; for (const k of p) { n = n[k]; if (!n) return null; } return n; };
    const prompt = () => {
      const rest = cwd.slice(1).join('\\');
      return 'C:' + (rest ? '\\' + rest : '') + '>';
    };
    /* безопасный эскейп для html()-вывода */
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    function line(text, cls) { out.append(Win12.h('div', { class: 'term-line ' + (cls || '') }, text)); }
    function html(text) { out.append(Win12.h('div', { class: 'term-line', html: text })); }

    function newPromptLine() {
      out.append(Win12.h('div', { class: 'term-cmd' },
        Win12.h('span', { class: 'term-prompt' }, prompt()),
        input
      ));
      term.scrollTop = term.scrollHeight;
      input.focus();
    }

    function resolve(arg) {
      if (!arg || arg === '.') return [...cwd];
      if (arg === '\\') return ['Локальный диск (C:)'];
      const parts = arg.split(/[\\/]+/).filter(Boolean);
      const base = [...cwd];
      for (const p of parts) {
        if (p === '..') { if (base.length > 1) base.pop(); }
        else if (p === '~') { base.length = 0; base.push('Локальный диск (C:)', 'Пользователи', 'Дима'); }
        else base.push(p);
      }
      return base;
    }

    function treeLines(node, prefix, acc) {
      const keys = Object.keys(node).sort((a, b) => (node[a].file ? 1 : 0) - (node[b].file ? 1 : 0) || a.localeCompare(b, 'ru'));
      keys.forEach((k, i) => {
        const last = i === keys.length - 1;
        const branch = last ? '└── ' : '├── ';
        acc.push(prefix + branch + k + (node[k].file ? '' : '\\'));
        if (!node[k].file && prefix.length < 18) treeLines(node[k], prefix + (last ? '    ' : '│   '), acc);
      });
      return acc;
    }

    function run(raw) {
      const cmd = raw.trim();
      /* экранируем пользовательский ввод перед вставкой в HTML */
      html(`<span class="term-prompt">${esc(prompt())}</span><span class="term-in">${esc(cmd)}</span>`);
      if (!cmd) return;
      hist.push(cmd); histIdx = hist.length;
      const [name, ...args] = cmd.split(/\s+/);
      const arg = args.join(' ');

      switch (name.toLowerCase()) {
        case 'help':
          html('<span class="term-info">Доступные команды:</span>');
          ['help — список команд', 'ver — версия системы', 'date / time — дата и время',
            'echo <текст> — вывести текст', 'dir — содержимое папки', 'tree — дерево папок',
            'cd <папка|..|\\|~> — сменить папку', 'cat <файл> — показать текст файла',
            'mkdir <имя> — создать папку', 'touch <имя> — создать файл', 'write <файл> <текст> — записать файл',
            'rm <имя> — удалить файл или пустую папку', 'df — память диска',
            'whoami — пользователь', 'neofetch — о системе', 'sysinfo — аптайм',
            'apps — список приложений', 'open <приложение> — запустить', 'fortune — случайная цитата',
            'history — история команд', 'matrix — хакерский режим', 'cls — очистить',
            'shutdown / reboot / exit', 'color <0-7> — цвет текста',
          ].forEach((l) => html('  ' + l));
          break;
        case 'ver':
          html(`<span class="term-ok">Windows 12 Concept [Версия ${Win12.version} · сборка ${Win12.build}]</span>`);
          break;
        case 'date': line(new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })); break;
        case 'time': line(new Date().toLocaleTimeString('ru-RU')); break;
        case 'echo': line(arg || ''); break;
        case 'dir': {
          const n = fsNode(cwd);
          if (!n || n.file) { line('Папка не найдена', 'term-err'); break; }
          const keys = Object.keys(n).sort((a, b) => (n[a].file ? 1 : 0) - (n[b].file ? 1 : 0) || a.localeCompare(b, 'ru'));
          html(`<span class="term-dim">  Содержимое ${esc(prompt().slice(0, -1))}</span>`);
          if (!keys.length) html('<span class="term-dim">  (пусто)</span>');
          for (const k of keys) {
            if (n[k].file) html(`  ${esc(k)} <span class="term-dim">[${esc(n[k].size || '?')}]</span>`);
            else html(`  <span class="term-info">&lt;DIR&gt;</span>  ${esc(k)}`);
          }
          break;
        }
        case 'tree': {
          const n = fsNode(cwd);
          if (!n || n.file) { line('Папка не найдена', 'term-err'); break; }
          html(`<span class="term-prompt">${esc(prompt().slice(0, -1))}</span>`);
          treeLines(n, '', []).forEach((l) => html('<span class="term-dim">  ' + esc(l) + '</span>'));
          break;
        }
        case 'cd': {
          const target = resolve(arg);
          const n = fsNode(target);
          if (n && !n.file) cwd = target;
          else line(`Не удалось найти путь «${arg}»`, 'term-err');
          break;
        }
        case 'cat': {
          const n = fsNode(resolve(arg));
          if (!n || !n.file) { line(`Файл «${arg}» не найден`, 'term-err'); break; }
          if (n.content == null) { line('Двоичный файл — нельзя показать', 'term-dim'); break; }
          n.content.split('\n').forEach((l) => line(l));
          break;
        }
        case 'mkdir': case 'touch': {
          if (!arg) { line('Укажите имя', 'term-err'); break; }
          const n = fsNode(cwd);
          if (n[arg]) { line('«' + arg + '» уже существует', 'term-err'); break; }
          n[arg] = name.toLowerCase() === 'mkdir' ? {} : { file: true, size: '0 КБ', kind: 'Текст', content: '' };
          Win12.FSUtil.save();
          Win12.sounds.click();
          break;
        }
        case 'write': {
          const fname = args[0];
          const text = args.slice(1).join(' ');
          if (!fname || !text) { line('Формат: write <файл> <текст>', 'term-err'); break; }
          const n = fsNode(cwd);
          n[fname] = { file: true, size: Math.ceil(text.length / 1024) + ' КБ', kind: 'Текст', content: text };
          Win12.FSUtil.save();
          line(`Записано в ${fname} (${text.length} симв.)`, 'term-ok');
          break;
        }
        case 'rm': {
          if (!arg) { line('Укажите имя', 'term-err'); break; }
          const n = fsNode(cwd);
          const t = n[arg];
          if (!t) { line('«' + arg + '» не найдено', 'term-err'); break; }
          if (!t.file && Object.keys(t).length) { line('Папка не пуста', 'term-err'); break; }
          delete n[arg];
          Win12.FSUtil.save();
          break;
        }
        case 'df':
          html('<span class="term-ok">Диск C: </span> 41,2 ГБ свободно из 128 ГБ');
          html('<span class="term-dim">Файловая система: ConceptFS · SSD VisionStore</span>');
          break;
        case 'whoami': html(`<span class="term-ok">win12\\${esc(Win12.settings.username.toLowerCase())}</span>`); break;
        case 'sysinfo': {
          const up = Win12._bootTime ? Math.floor((Date.now() - Win12._bootTime) / 1000) : 0;
          line(`Аптайм: ${Math.floor(up / 60)} мин ${up % 60} с`);
          line(`Окон открыто: ${Win12.WM.wins.size}`);
          line(`Приложений в системе: ${Win12.order.length}`);
          break;
        }
        case 'apps':
          Win12.order.forEach((id) => html(`  <span class="term-info">${esc(id)}</span> — ${esc(Win12.apps[id].name)}`));
          break;
        case 'open': {
          const id = (args[0] || '').toLowerCase();
          if (Win12.apps[id]) { Win12.WM.open(id); line(`Запуск ${Win12.apps[id].name}…`, 'term-ok'); }
          else line(`Приложение «${arg}» не найдено. Список: apps`, 'term-err');
          break;
        }
        case 'fortune': {
          const q = Win12.QUOTES[Math.floor(Math.random() * Win12.QUOTES.length)];
          html(`  «${esc(q.text)}»  <span class="term-dim">— ${esc(q.author)}</span>`);
          break;
        }
        case 'history':
          hist.forEach((c, i) => line(`  ${i + 1}  ${c}`));
          break;
        case 'color': {
          const colors = ['#cfe6d8', '#7fd7ff', '#9fe6a0', '#ffb86c', '#ff9d9d', '#d8a9ff', '#ffffff', '#7a8a95'];
          const idx = parseInt(arg, 10);
          if (idx >= 0 && idx < colors.length) { term.style.color = colors[idx]; line('Цвет текста изменён', 'term-ok'); }
          else line('Формат: color 0-7', 'term-err');
          break;
        }
        case 'cls': out.innerHTML = ''; break;
        case 'neofetch': {
          const rows = [
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', `${Win12.settings.username.toLowerCase()}@WIN12-CONCEPT`],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', '──────────────────────'],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', 'ОС:      Windows 12 Concept'],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', `Ядро:    JS-FluentGlass ${Win12.version}`],
            ['                    ', 'Шелл:    concept-shell 2.0'],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', `Экран:   ${window.innerWidth}×${window.innerHeight}`],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', `Тема:    ${Win12.settings.theme === 'dark' ? 'Fluent Dark' : 'Fluent Light'}`],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', `Приложений: ${Win12.order.length}`],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', 'ЦП:      Concept Core i9 @ 5.2 ГГц'],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', 'ГП:      VisionBoost X 12 ГБ'],
            [' ▀▀▀▀▀▀▀   ▀▀▀▀▀▀▀ ', 'ОЗУ:     16 ГБ DDR5'],
          ];
          for (const [l, r] of rows) html(`<span class="term-prompt">${l}</span><span class="term-ok">${esc(r)}</span>`);
          break;
        }
        case 'matrix': {
          const chars = '01アイウエオカキクケコ';
          let i = 0;
          const t = setInterval(() => {
            let s = '';
            for (let j = 0; j < 62; j++) s += chars[Math.floor(Math.random() * chars.length)] + ' ';
            html(`<span class="term-ok">${s}</span>`);
            term.scrollTop = term.scrollHeight;
            if (++i > 12) { clearInterval(t); line('Хакерский режим завершён. Система в безопасности.', 'term-info'); }
          }, 90);
          win._timers.push(t);
          break;
        }
        case 'shutdown': Win12.Boot.shutdown(); break;
        case 'reboot': Win12.Boot.reboot(); break;
        case 'exit': win.close(); break;
        default:
          html(`<span class="term-err">«${esc(name)}» не является внутренней или внешней командой.</span>`);
          html('<span class="term-dim">Введите help для списка команд.</span>');
      }
      term.scrollTop = term.scrollHeight;
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { run(input.value); input.value = ''; input.remove(); newPromptLine(); }
      else if (e.key === 'ArrowUp') { if (histIdx > 0) { histIdx--; input.value = hist[histIdx] || ''; } e.preventDefault(); }
      else if (e.key === 'ArrowDown') { if (histIdx < hist.length) { histIdx++; input.value = hist[histIdx] || ''; } e.preventDefault(); }
    });

    term.append(out);
    body.append(term);

    html(`<span class="term-ok">Windows 12 Concept — Терминал v2</span>`);
    html('<span class="term-dim">Введите help для списка команд. Попробуйте neofetch, tree или fortune!</span>');
    newPromptLine();
  },

  unmount(win) {
    if (win._timers) win._timers.forEach((t) => clearInterval(t));
  },
};
