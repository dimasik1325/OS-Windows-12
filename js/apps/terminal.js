/* ============================================================
   Windows 12 Concept — terminal.js
   Терминал с рабочими командами
   ============================================================ */
'use strict';

Win12.apps.terminal = {
  id: 'terminal',
  name: 'Терминал',
  icon: 'assets/icons/terminal.svg',
  cat: 'Система',
  grad: 'linear-gradient(135deg,#0b1120,#1c2740)',
  w: 760, h: 480, pinned: true, core: true,

  mount(body, win) {
    let cwd = ['Локальный диск (C:)', 'Пользователи', 'Дима'];
    let hist = [], histIdx = -1;

    const out = Win12.h('div');
    const term = Win12.h('div', { class: 'terminal', onclick: () => input.focus() });
    const input = Win12.h('input', { class: 'term-input', spellcheck: 'false', autocomplete: 'off' });

    const fsNode = (p) => { let n = Win12.FS; for (const k of p) { n = n[k]; if (!n) return null; } return n; };
    const prompt = () => {
      const rest = cwd.slice(1).join('\\');
      return 'C:' + (rest ? '\\' + rest : '') + '>';
    };

    function line(text, cls) {
      out.append(Win12.h('div', { class: 'term-line ' + (cls || '') }, text));
    }
    function html(text) {
      out.append(Win12.h('div', { class: 'term-line', html: text }));
    }
    function newPromptLine() {
      out.append(Win12.h('div', { class: 'term-cmd' },
        Win12.h('span', { class: 'term-prompt' }, prompt()),
        input
      ));
      term.scrollTop = term.scrollHeight;
      input.focus();
    }

    function run(raw) {
      const cmd = raw.trim();
      html(`<span class="term-prompt">${prompt()}</span><span class="term-in">${cmd}</span>`);
      if (!cmd) return;
      hist.push(cmd); histIdx = hist.length;
      const [name, ...args] = cmd.split(/\s+/);
      const arg = args.join(' ');

      switch (name.toLowerCase()) {
        case 'help':
          html('<span class="term-info">Доступные команды:</span>');
          ['help — список команд', 'ver — версия системы', 'date / time — дата и время',
            'echo <текст> — вывести текст', 'dir — содержимое папки', 'cd <папка|..|\\> — сменить папку',
            'whoami — текущий пользователь', 'neofetch — о системе', 'matrix — хакерский режим',
            'cls — очистить экран', 'shutdown — выключение', 'reboot — перезагрузка', 'exit — закрыть терминал',
          ].forEach((l) => html('  ' + l));
          break;
        case 'ver':
          html(`<span class="term-ok">Windows 12 Concept [Версия ${Win12.version} · сборка ${Win12.build}]</span>`);
          break;
        case 'date':
          line(new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
          break;
        case 'time':
          line(new Date().toLocaleTimeString('ru-RU'));
          break;
        case 'echo':
          line(arg || '');
          break;
        case 'dir': {
          const n = fsNode(cwd);
          if (!n) { line('Папка не найдена', 'term-err'); break; }
          const keys = Object.keys(n).sort((a, b) => (n[a].file ? 1 : 0) - (n[b].file ? 1 : 0) || a.localeCompare(b, 'ru'));
          html(`<span class="term-dim">  Содержимое ${prompt().slice(0, -1)}</span>`);
          if (!keys.length) html('<span class="term-dim">  (пусто)</span>');
          for (const k of keys) {
            if (n[k].file) html(`  ${k} <span class="term-dim">[${n[k].size}]</span>`);
            else html(`  <span class="term-info">&lt;DIR&gt;</span>  ${k}`);
          }
          break;
        }
        case 'cd': {
          if (!arg || arg === '\\') { cwd = ['Локальный диск (C:)']; break; }
          if (arg === '..') { if (cwd.length > 1) cwd.pop(); break; }
          const target = [...cwd, arg];
          const n = fsNode(target);
          if (n && !n.file) cwd = target;
          else line(`Не удалось найти путь «${arg}»`, 'term-err');
          break;
        }
        case 'whoami':
          html(`<span class="term-ok">win12\\${Win12.settings.username.toLowerCase()}</span>`);
          break;
        case 'cls':
          out.innerHTML = '';
          break;
        case 'neofetch': {
          const logo = '<span class="term-prompt">';
          const rows = [
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', `${Win12.settings.username.toLowerCase()}@WIN12-CONCEPT`],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', '──────────────────────'],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', 'ОС:      Windows 12 Concept'],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', `Ядро:    JS-FluentGlass ${Win12.version}`],
            ['                    ', 'Шелл:    concept-shell 1.0'],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', `Экран:   ${window.innerWidth}×${window.innerHeight}`],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', `Тема:    ${Win12.settings.theme === 'dark' ? 'Fluent Dark' : 'Fluent Light'}`],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', 'ЦП:      Concept Core i9 @ 5.2 ГГц'],
            [' ▓▓▓▓▓▓▓   ▓▓▓▓▓▓▓ ', 'ГП:      VisionBoost X 12 ГБ'],
            [' ▀▀▀▀▀▀▀   ▀▀▀▀▀▀▀ ', 'ОЗУ:     16 ГБ DDR5'],
          ];
          for (const [l, r] of rows) {
            html(`${logo}${l}</span><span class="term-ok">${r}</span>`);
          }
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
          break;
        }
        case 'shutdown':
          Win12.Boot.shutdown();
          break;
        case 'reboot':
          Win12.Boot.reboot();
          break;
        case 'exit':
          win.close();
          break;
        default:
          html(`<span class="term-err">«${name}» не является внутренней или внешней командой.</span>`);
          html('<span class="term-dim">Введите help для списка команд.</span>');
      }
      term.scrollTop = term.scrollHeight;
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { run(input.value); input.value = ''; input.remove(); newPromptLine(); }
      else if (e.key === 'ArrowUp') {
        if (histIdx > 0) { histIdx--; input.value = hist[histIdx] || ''; }
        e.preventDefault();
      } else if (e.key === 'ArrowDown') {
        if (histIdx < hist.length) { histIdx++; input.value = hist[histIdx] || ''; }
        e.preventDefault();
      }
    });

    term.append(out);
    body.append(term);

    html(`<span class="term-ok">Windows 12 Concept — Терминал</span>`);
    html('<span class="term-dim">Введите help для списка команд. Попробуйте neofetch!</span>');
    newPromptLine();
  },
};
