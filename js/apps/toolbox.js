/* ============================================================
   Windows 12 Concept — toolbox.js
   Инструменты: пароли, конвертер, случайности
   ============================================================ */
'use strict';

Win12.apps.toolbox = {
  id: 'toolbox',
  name: 'Инструменты',
  icon: 'assets/icons/toolbox.svg',
  cat: 'Утилиты',
  grad: 'linear-gradient(135deg,#475569,#fbbf24)',
  w: 640, h: 560,

  mount(body, win) {
    const page = Win12.h('div', { class: 'toolbox' });

    /* ===== генератор паролей ===== */
    const pLen = Win12.h('input', { type: 'range', min: 8, max: 64, value: 16 });
    const pLenLabel = Win12.h('b', {}, '16');
    const pUpper = Win12.h('input', { type: 'checkbox', checked: true });
    const pDigits = Win12.h('input', { type: 'checkbox', checked: true });
    const pSymbols = Win12.h('input', { type: 'checkbox', checked: true });
    const pOut = Win12.h('div', { class: 'tb-pass' }, '———');
    const pStrength = Win12.h('div', { class: 'tb-strength' });

    function genPass() {
      let set = 'abcdefghijkmnopqrstuvwxyz';
      if (pUpper.checked) set += 'ABCDEFGHJKLMNPQRSTUVWXYZ';
      if (pDigits.checked) set += '23456789';
      if (pSymbols.checked) set += '!@#$%^&*()_+-=[]{};:,.<>?/';
      const n = +pLen.value;
      let out = '';
      for (let i = 0; i < n; i++) out += set[Math.floor(Math.random() * set.length)];
      pOut.textContent = out;
      const entropy = Math.round(n * Math.log2(set.length));
      const lvl = entropy > 100 ? ['Крепость: непробиваемый 🛡', '#22c55e']
        : entropy > 70 ? ['Крепость: сильный 💪', '#84cc16']
        : entropy > 45 ? ['Крепость: средний 😐', '#f59e0b']
        : ['Крепость: слабый 😬', '#ef4444'];
      pStrength.textContent = `${lvl[0]} · энтропия ${entropy} бит`;
      pStrength.style.color = lvl[1];
    }
    pLen.addEventListener('input', () => { pLenLabel.textContent = pLen.value; genPass(); });
    [pUpper, pDigits, pSymbols].forEach((c) => c.addEventListener('change', genPass));

    page.append(Win12.h('div', { class: 'st-card col' },
      Win12.h('div', { class: 'st-name' }, '🔐 Генератор паролей'),
      Win12.h('div', { class: 'tb-pass-out' }, pOut),
      Win12.h('div', { class: 'tb-row' },
        Win12.h('label', {}, 'Длина ', pLen, ' ', pLenLabel),
        Win12.h('label', {}, 'A-Z ', pUpper),
        Win12.h('label', {}, '0-9 ', pDigits),
        Win12.h('label', {}, '!@# ', pSymbols),
      ),
      pStrength,
      Win12.h('button', {
        class: 'st-btn',
        onclick: () => { genPass(); navigator.clipboard?.writeText(pOut.textContent).catch(() => {}); },
      }, '🎲 Сгенерировать и скопировать')
    ));
    genPass();

    /* ===== конвертер величин ===== */
    const UNITS = {
      'Длина': { m: { n: 'метр', k: 1 }, km: { n: 'км', k: 1000 }, cm: { n: 'см', k: 0.01 }, mi: { n: 'миля', k: 1609.34 }, ft: { n: 'фут', k: 0.3048 }, 'ly': { n: 'световой год', k: 9.4607e15 } },
      'Масса': { kg: { n: 'кг', k: 1 }, g: { n: 'г', k: 0.001 }, t: { n: 'тонна', k: 1000 }, lb: { n: 'фунт', k: 0.4536 }, oz: { n: 'унция', k: 0.02835 } },
      'Данные': { B: { n: 'байт', k: 1 }, KB: { n: 'КБ', k: 1024 }, MB: { n: 'МБ', k: 1048576 }, GB: { n: 'ГБ', k: 1073741824 }, TB: { n: 'ТБ', k: 1.0995e12 } },
      'Температура': { C: { n: '°C' }, F: { n: '°F' }, K: { n: 'К' } },
    };
    const catSel = Win12.h('select', { class: 'cal-input' }, Object.keys(UNITS).map((c) => Win12.h('option', {}, c)));
    const fromSel = Win12.h('select', { class: 'cal-input' });
    const toSel = Win12.h('select', { class: 'cal-input' });
    const valIn = Win12.h('input', { type: 'number', class: 'cal-input', value: '1' });
    const resOut = Win12.h('div', { class: 'tb-result' }, '—');

    function fillUnits() {
      const cat = UNITS[catSel.value];
      fromSel.innerHTML = '';
      toSel.innerHTML = '';
      for (const [k, u] of Object.entries(cat)) {
        fromSel.append(Win12.h('option', { value: k }, u.n));
        toSel.append(Win12.h('option', { value: k }, u.n));
      }
      if (cat === UNITS['Температура']) toSel.selectedIndex = 1;
      convert();
    }
    function convert() {
      const cat = catSel.value;
      const v = parseFloat(valIn.value) || 0;
      if (cat === 'Температура') {
        const from = fromSel.value, to = toSel.value;
        let c = from === 'C' ? v : from === 'F' ? (v - 32) * 5 / 9 : v - 273.15;
        const r = to === 'C' ? c : to === 'F' ? c * 9 / 5 + 32 : c + 273.15;
        resOut.textContent = `${+r.toFixed(3)} ${to}`;
      } else {
        const cat2 = UNITS[cat];
        const r = v * cat2[fromSel.value].k / cat2[toSel.value].k;
        resOut.textContent = `${+r.toPrecision(8)} ${cat2[toSel.value].n}`;
      }
    }
    [catSel, fromSel, toSel].forEach((s) => s.addEventListener('change', () => { if (s === catSel) fillUnits(); convert(); }));
    valIn.addEventListener('input', convert);
    fillUnits();

    page.append(Win12.h('div', { class: 'st-card col' },
      Win12.h('div', { class: 'st-name' }, '📐 Конвертер величин'),
      Win12.h('div', { class: 'tb-row' }, catSel, valIn, fromSel, toSel),
      resOut
    ));

    /* ===== случайности ===== */
    const rndOut = Win12.h('div', { class: 'tb-result' }, '—');
    const rndMin = Win12.h('input', { type: 'number', class: 'cal-input', value: '1' });
    const rndMax = Win12.h('input', { type: 'number', class: 'cal-input', value: '100' });
    const diceOut = Win12.h('div', { class: 'tb-result' }, '—');
    const coinHist = Win12.h('div', { class: 'tb-coinhist' });

    page.append(Win12.h('div', { class: 'st-card col' },
      Win12.h('div', { class: 'st-name' }, '🎲 Случайности'),
      Win12.h('div', { class: 'tb-row' },
        Win12.h('label', {}, 'от ', rndMin), Win12.h('label', {}, 'до ', rndMax),
        Win12.h('button', {
          class: 'st-btn',
          onclick: () => {
            const a = +rndMin.value || 0, b = +rndMax.value || 0;
            rndOut.textContent = String(Math.floor(Math.min(a, b) + Math.random() * (Math.abs(b - a) + 1)));
            Win12.sounds.click();
          },
        }, 'Число'),
        Win12.h('button', {
          class: 'st-btn ghost',
          onclick: () => {
            const faces = [4, 6, 8, 12, 20];
            const d = faces[Math.floor(Math.random() * faces.length)];
            diceOut.textContent = `к${d} → ${1 + Math.floor(Math.random() * d)}`;
          },
        }, 'Кубик'),
        Win12.h('button', {
          class: 'st-btn ghost',
          onclick: () => {
            const s = Math.random() < 0.5 ? '🦅 Орёл' : '💰 Решка';
            coinHist.prepend(Win12.h('span', {}, s));
            while (coinHist.children.length > 6) coinHist.lastChild.remove();
          },
        }, 'Монета'),
      ),
      rndOut, diceOut, coinHist
    ));

    body.append(page);
  },
};
