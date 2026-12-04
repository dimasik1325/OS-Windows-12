/* ============================================================
   Windows 12 Concept — store.js
   Магазин приложений
   ============================================================ */
'use strict';

Win12.apps.store = {
  id: 'store',
  name: 'Магазин',
  icon: 'assets/icons/store.svg',
  cat: 'Система',
  grad: 'linear-gradient(135deg,#2f6ff0,#43c9ff)',
  w: 840, h: 560, pinned: true, core: true,

  mount(body, win) {
    const SOON = [
      { id: 'copilot', name: 'Copilot 12', cat: 'ИИ-помощник', desc: 'Нейросеть прямо в системе. Ответит на всё, кроме «зачем я это скачал».', ico: '✨' },
      { id: 'teams', name: 'Teams 12', cat: 'Работа', desc: 'Видеозвонки с идеальным качеством звука (в теории).', ico: '👥' },
      { id: 'xbox', name: 'Xbox Game Pass', cat: 'Игры', desc: 'Более 100 игр. Сапёр уже предустановлен, остальное — за подпиской.', ico: '🎮' },
    ];

    const grid = Win12.h('div', { class: 'store-grid' });
    const installed = () => Win12.settings.installed || [];

    function addCard(app, isSoon) {
      const desc = Win12.h('div', { class: 'sc-desc' }, isSoon ? app.desc : (app.desc || 'Приложение Windows 12.'));
      const btn = Win12.h('button', { class: 'sc-btn' });
      const prog = Win12.h('div', { class: 'sc-progress hidden' }, Win12.h('i'));
      const head = Win12.h('div', { class: 'sc-head' },
        isSoon ? Win12.h('div', { style: { width: '46px', height: '46px', borderRadius: '12px', background: 'var(--field)', display: 'grid', placeItems: 'center', fontSize: '24px' } }, app.ico)
               : Win12.h('img', { src: app.icon }),
        Win12.h('div', {}, Win12.h('div', { class: 'sc-name' }, app.name), Win12.h('div', { class: 'sc-cat' }, app.cat))
      );

      const refresh = () => {
        if (isSoon) { btn.textContent = 'Скоро'; btn.classList.add('done'); return; }
        if (app.desktop || installed().includes(app.id)) {
          btn.textContent = 'Установлено';
          btn.classList.add('done');
          btn.onclick = () => Win12.WM.open(app.id);
        } else {
          btn.textContent = 'Установить';
          btn.classList.remove('done');
          btn.onclick = () => {
            btn.disabled = true; btn.textContent = '…';
            prog.classList.remove('hidden');
            const bar = prog.firstChild;
            let p = 0;
            const t = setInterval(() => {
              p += 8 + Math.random() * 18;
              bar.style.width = Math.min(100, p) + '%';
              if (p >= 100) {
                clearInterval(t);
                Win12.settings.installed = [...new Set([...installed(), app.id])];
                Win12.saveSettings();
                Win12.Desktop.renderIcons();
                Win12.toast('store', 'Установлено', `${app.name} закреплён на рабочем столе.`);
                refresh();
              }
            }, 120);
          };
        }
      };
      refresh();
      grid.append(Win12.h('div', { class: 'store-card' }, head, desc, prog, btn));
    }

    for (const id of Win12.order) {
      if (id === 'store') continue;
      const app = Win12.apps[id];
      addCard({ ...app, cat: app.cat || 'Приложение', desc: DESC[app.id] || '' }, false);
    }
    for (const s of SOON) addCard(s, true);

    body.append(Win12.h('div', { class: 'store' },
      Win12.h('h2', {}, 'Магазин Windows'),
      Win12.h('div', { class: 'st-sub' }, 'Приложения и игры для Windows 12 Concept'),
      grid
    ));
  },
};

const DESC = {
  explorer: 'Файловый менеджер с виртуальным диском C:. Двойной клик открывает папки, .txt открывается в Блокноте.',
  browser: 'Быстрый браузер Aurora с вкладками и стартовой страницей.',
  settings: 'Центр управления: обои, акцент, темы, звук, сеть, учётная запись.',
  notepad: 'Простой текстовый редактор. Ctrl+S — сохранить в загрузки.',
  calc: 'Калькулятор с поддержкой клавиатуры. Работают и +, и ÷.',
  terminal: 'Настоящий концептуальный терминал: dir, cd, neofetch, matrix.',
  photos: 'Просмотр фото и смена обоев в один клик.',
  music: 'Музыкальный плеер — треки синтезируются вживую через WebAudio!',
  minesweeper: 'Классический сапёр: три сложности, таймер и флажки.',
  paint: 'Рисование мышью: палитра, размер кисти, сохранение PNG.',
  clock: 'Мировые часы, секундомер и таймер.',
  weather: 'Прогноз для вашего города. Данные генерируются алгоритмом (но выглядит правдоподобно).',
  about: 'Информация о системе и ссылка на GitHub.',
};
