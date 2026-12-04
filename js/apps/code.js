/* ============================================================
   Windows 12 Concept — code.js
   Fluent Code — редактор кода с подсветкой синтаксиса
   ============================================================ */
'use strict';

Win12.apps.code = {
  id: 'code',
  name: 'Fluent Code',
  icon: 'assets/icons/code.svg',
  cat: 'Разработка',
  grad: 'linear-gradient(135deg,#0f172a,#1e3a5f)',
  w: 860, h: 560, core: true,

  KEYWORDS_JS: ['const','let','var','function','return','if','else','for','while','do','switch','case','break','continue','new','class','extends','this','typeof','instanceof','try','catch','finally','throw','async','await','import','export','from','default','true','false','null','undefined','of','in','delete','void','yield','static','get','set'],

  /* подсветка: строки, комментарии, ключевые слова, числа */
  highlight(src, lang) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    let out = '';
    let i = 0;
    const kw = lang === 'js' || lang === 'json'
      ? new Set(this.KEYWORDS_JS)
      : lang === 'css'
        ? new Set(['important', 'media', 'keyframes', 'from', 'to', 'var', 'calc', 'rgb', 'rgba', 'url'])
        : new Set();

    while (i < src.length) {
      const ch = src[i];
      const two = src.slice(i, i + 2);
      /* комментарии */
      if (two === '//' || (lang !== 'css' && two === '/*')) {
        const end = two === '//' ? src.indexOf('\n', i) : src.indexOf('*/', i) + 2;
        const stop = end > i ? end : src.length;
        out += `<span class="tk-com">${esc(src.slice(i, stop))}</span>`;
        i = stop;
        continue;
      }
      /* строки */
      if (ch === '"' || ch === "'" || ch === '`') {
        let j = i + 1;
        while (j < src.length && src[j] !== ch) {
          if (src[j] === '\\') j++;
          j++;
        }
        out += `<span class="tk-str">${esc(src.slice(i, j + 1))}</span>`;
        i = j + 1;
        continue;
      }
      /* html-теги */
      if (lang === 'html' && ch === '<') {
        const end = src.indexOf('>', i);
        const stop = end >= 0 ? end + 1 : i + 1;
        out += `<span class="tk-tag">${esc(src.slice(i, stop))}</span>`;
        i = stop;
        continue;
      }
      /* css-селекторы и свойства */
      if (lang === 'css' && ch === '.') {
        let j = i + 1;
        while (j < src.length && /[\w-]/.test(src[j])) j++;
        out += `<span class="tk-tag">${esc(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      /* числа */
      if (/[0-9]/.test(ch) && !/[\w]/.test(src[i - 1] || '')) {
        let j = i;
        while (j < src.length && /[0-9a-fx.]/i.test(src[j])) j++;
        out += `<span class="tk-num">${esc(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      /* ключевые слова */
      if (/[a-zA-Z_$]/.test(ch)) {
        let j = i;
        while (j < src.length && /[\w$]/.test(src[j])) j++;
        const word = src.slice(i, j);
        out += kw.has(word) ? `<span class="tk-kw">${word}</span>` : esc(word);
        i = j;
        continue;
      }
      out += esc(ch);
      i++;
    }
    return out;
  },

  mount(body, win) {
    let fileName = 'script.js';
    let lang = 'js';

    const ta = Win12.h('textarea', { class: 'code-area', spellcheck: 'false' });
    const hl = Win12.h('pre', { class: 'code-hl' }, Win12.h('code', {}));
    const gutter = Win12.h('div', { class: 'code-gutter' }, '1');
    const wrap = Win12.h('div', { class: 'code-editor' }, gutter, Win12.h('div', { class: 'code-stack' }, hl, ta));
    const status = Win12.h('div', { class: 'np-status' });

    const refresh = () => {
      const v = ta.value;
      hl.firstChild.innerHTML = this.highlight(v, lang) + '\n';
      const lines = v.split('\n').length;
      gutter.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('<br>');
      status.innerHTML = `<span>${fileName}</span><span>${lang.toUpperCase()}</span>` +
        `<span>Строк: ${lines}</span><span>Символов: ${v.length}</span>`;
      win.setTitle(fileName + ' — Fluent Code');
    };
    ta.addEventListener('input', refresh);
    ta.addEventListener('scroll', () => {
      hl.scrollTop = ta.scrollTop;
      hl.scrollLeft = ta.scrollLeft;
      gutter.scrollTop = ta.scrollTop;
    });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = ta.selectionStart, epos = ta.selectionEnd;
        ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(epos);
        ta.selectionStart = ta.selectionEnd = s + 2;
        refresh();
      }
    });

    /* выбор языка */
    const langSel = Win12.h('select', { class: 'cal-input' },
      [['js', 'JavaScript'], ['css', 'CSS'], ['html', 'HTML'], ['json', 'JSON'], ['txt', 'Текст']]
        .map(([v, l]) => Win12.h('option', { value: v, selected: v === 'js' }, l)));
    langSel.addEventListener('change', () => {
      lang = langSel.value;
      fileName = fileName.replace(/\.\w+$/, '') + '.' + (lang === 'txt' ? 'txt' : lang);
      refresh();
    });

    /* открыть пример из ФС или стандартный шаблон */
    const demo = `// Добро пожаловать во Fluent Code — редактор Windows 12!
function приветствие(имя) {
  const время = new Date().getHours();
  if (время < 6) return 'Доброй ночи, ' + имя;
  if (время < 12) return 'Доброе утро, ' + имя + '!';
  return 'Привет, ' + имя + '! Ты в Windows 12 🚀';
}

const системы = ['Windows 12', 'Aurora', 'FluentGlass'];
системы.forEach((с) => {
  console.log(с, '→', приветствие(с));
});`;
    ta.value = demo;

    const btnSave = Win12.h('button', {
      class: 'st-btn',
      onclick: () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([ta.value], { type: 'text/plain' }));
        a.download = fileName;
        a.click();
        Win12.toast('code', 'Fluent Code', `«${fileName}» сохранён в загрузки`);
      },
    }, '💾 Скачать');

    const btnCopy = Win12.h('button', {
      class: 'ck-btn',
      onclick: () => {
        ta.select();
        document.execCommand('copy');
        Win12.toast('code', 'Fluent Code', 'Код скопирован');
      },
    }, '📋 Копировать');

    const fontBtn = Win12.h('button', {
      class: 'ck-btn',
      onclick: (e) => {
        const cur = parseInt(ta.style.fontSize, 10) || 13;
        const next = cur >= 19 ? 12 : cur + 2;
        ta.style.fontSize = next + 'px';
        hl.style.fontSize = next + 'px';
        e.currentTarget.textContent = 'Aa ' + next;
      },
    }, 'Aa 13');

    const wrapBtn = Win12.h('button', {
      class: 'ck-btn',
      onclick: (e) => {
        const on = ta.style.whiteSpace === 'pre';
        ta.style.whiteSpace = on ? 'pre-wrap' : 'pre';
        hl.style.whiteSpace = ta.style.whiteSpace;
        e.currentTarget.textContent = on ? '↵ Вкл' : '↵ Выкл';
      },
    }, '↵ Вкл');

    body.append(Win12.h('div', { class: 'code-app' },
      Win12.h('div', { class: 'notes-top' },
        langSel, btnSave, btnCopy, fontBtn, wrapBtn,
        Win12.h('span', { style: { color: 'var(--text-faint)', fontSize: '11px' } }, 'Tab — отступ')
      ),
      wrap,
      status
    ));
    refresh();
    setTimeout(() => ta.focus(), 60);
  },
};
