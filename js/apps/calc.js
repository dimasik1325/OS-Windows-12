/* ============================================================
   Windows 12 Concept — calc.js
   Калькулятор
   ============================================================ */
'use strict';

Win12.apps.calc = {
  id: 'calc',
  name: 'Калькулятор',
  icon: 'assets/icons/calc.svg',
  cat: 'Утилиты',
  grad: 'linear-gradient(135deg,#1f2438,#39415e)',
  w: 380, h: 540, pinned: true, core: true,

  mount(body, win) {
    let expr = '';
    let justEval = false;

    const hist = Win12.h('div', { class: 'calc-hist' }, '');
    const main = Win12.h('div', { class: 'calc-main' }, '0');

    const fmt = (n) => {
      if (typeof n !== 'number' || !isFinite(n)) return 'Ошибка';
      const r = Math.round(n * 1e10) / 1e10;
      return String(r).replace('.', ',');
    };

    function compute() {
      try {
        const clean = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.');
        if (!clean || !/^[-+*/(). 0-9%e]*$/.test(clean)) throw new Error('bad');
        const val = Function('"use strict"; return (' + clean + ')')();
        hist.textContent = expr.replace(/\./g, ',') + ' =';
        expr = fmt(val);
        main.textContent = expr;
        justEval = true;
        Win12.sounds.click();
      } catch (e) {
        main.textContent = 'Ошибка';
        Win12.sounds.error();
      }
    }

    function press(k) {
      Win12.sounds.click();
      if (k === 'C') { expr = ''; hist.textContent = ''; main.textContent = '0'; return; }
      if (k === '⌫') { expr = expr.slice(0, -1); main.textContent = expr || '0'; return; }
      if (k === '=') { compute(); return; }
      if (k === '%') { expr += '/100'; main.textContent = expr; return; }
      if (k === '±') {
        if (expr) { expr = expr.startsWith('-') ? expr.slice(1) : '-' + expr; main.textContent = expr; }
        return;
      }
      if (justEval && /[0-9,]/.test(k)) { expr = ''; hist.textContent = ''; }
      if (justEval && /[+×÷−]/.test(k)) justEval = false;
      justEval = false;
      expr += k;
      main.textContent = expr.replace('.', ',');
    }

    const rows = [
      ['%', 'C', '⌫', '÷'],
      ['7', '8', '9', '×'],
      ['4', '5', '6', '−'],
      ['1', '2', '3', '+'],
      ['±', '0', ',', '='],
    ];
    const grid = Win12.h('div', { class: 'calc-grid' });
    for (const row of rows) {
      for (const k of row) {
        const cls = k === '=' ? 'eq' : /[0-9,±]/.test(k) ? 'num' : (k === '%' || k === '⌫' || k === 'C') ? 'fn' : 'op';
        grid.append(Win12.h('button', { class: 'calc-btn ' + cls, onclick: () => press(k) }, k));
      }
    }

    body.addEventListener('keydown', (e) => {
      const map = { '*': '×', '/': '÷', '-': '−', '.': ',', 'Enter': '=', '=': '=', 'Backspace': '⌫', 'Escape': 'C' };
      const k = map[e.key] || e.key;
      if ('0123456789'.includes(k) || ['+', '×', '÷', '−', ',', '=', '⌫', 'C'].includes(k)) {
        e.preventDefault(); press(k);
      }
    });

    body.append(Win12.h('div', { class: 'calc' },
      Win12.h('div', { class: 'calc-display' }, hist, main),
      grid
    ));
    setTimeout(() => body.querySelector('.calc').focus(), 30);
    body.querySelector('.calc').tabIndex = 0;
  },
};
