/* ============================================================
   Windows 12 Concept — settings.js
   Параметры системы
   ============================================================ */
'use strict';

Win12.apps.settings = {
  id: 'settings',
  name: 'Параметры',
  icon: 'assets/icons/settings.svg',
  cat: 'Система',
  grad: 'linear-gradient(135deg,#2a3448,#4b5773)',
  w: 880, h: 580, pinned: true, core: true,

  mount(body, win) {
    const PAGES = [
      { id: 'person',  ico: '🎨', name: 'Персонализация' },
      { id: 'system',  ico: '💻', name: 'Система' },
      { id: 'sound',   ico: '🔊', name: 'Звук' },
      { id: 'network', ico: '🌐', name: 'Сеть' },
      { id: 'account', ico: '👤', name: 'Учётная запись' },
      { id: 'about',   ico: 'ℹ️', name: 'О системе' },
    ];

    const nav = Win12.h('div', { class: 'st-nav' },
      Win12.h('div', { class: 'st-nav-title' }, 'Параметры'),
      PAGES.map((p) => Win12.h('button', {
        class: 'st-nav-item', 'data-page': p.id,
        onclick: () => show(p.id),
      },
        Win12.h('span', { class: 'ico' }, p.ico),
        Win12.h('span', {}, p.name)
      ))
    );
    const page = Win12.h('div', { class: 'st-page' });

    const sliders = [];
    function mkSlider(min, max, value, oninput) {
      const el = Win12.h('input', { type: 'range', min, max, value });
      const sync = () => el.style.setProperty('--fill', ((el.value - min) / (max - min) * 100) + '%');
      sync();
      el.addEventListener('input', () => { sync(); oninput(+el.value); });
      sliders.push({ el, sync, value: () => +el.value });
      return el;
    }
    const setSliders = null;
    win._settingsSliders = () => sliders;

    function card(ico, name, desc, control) {
      return Win12.h('div', { class: 'st-card' },
        Win12.h('div', { class: 'st-ico' }, ico),
        Win12.h('div', { class: 'st-main' },
          Win12.h('div', { class: 'st-name' }, name),
          Win12.h('div', { class: 'st-desc' }, desc)
        ),
        control || Win12.h('div')
      );
    }

    function show(id) {
      nav.querySelectorAll('.st-nav-item').forEach((b) => b.classList.toggle('active', b.dataset.page === id));
      page.innerHTML = '';
      const s = Win12.settings;

      if (id === 'person') {
        page.append(Win12.h('h2', {}, 'Персонализация'));

        page.append(card('🖼️', 'Фон рабочего стола', 'Выберите обои',
          Win12.h('div', { class: 'st-row', style: { width: '100%', justifyContent: 'flex-end' } },
            ['assets/wall-win12.jpg', 'assets/wall-aurora.jpg', 'assets/wall-sunset.jpg', 'assets/wall-light.jpg'].map((w) =>
              Win12.h('button', {
                class: 'st-wall' + (s.wallpaper === w ? ' active' : ''),
                style: { backgroundImage: `url("${w}")` },
                onclick: () => {
                  s.wallpaper = w; Win12.applyWallpaper(); Win12.saveSettings();
                  page.querySelectorAll('.st-wall').forEach((x) => x.classList.remove('active'));
                  event.currentTarget.classList.add('active');
                },
              })
            )
          )
        ));

        page.append(card('🎨', 'Цвет акцента', 'Акцентный цвет системы',
          Win12.h('div', { class: 'st-colors' },
            ['#4cc2ff', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6'].map((c) =>
              Win12.h('button', {
                class: 'st-color' + (s.accent === c ? ' active' : ''),
                style: { background: c },
                onclick: () => {
                  s.accent = c; Win12.applyAccent(); Win12.saveSettings();
                  page.querySelectorAll('.st-color').forEach((x) => x.classList.remove('active'));
                  event.currentTarget.classList.add('active');
                },
              })
            )
          )
        ));

        page.append(card('🌗', 'Тема оформления', 'Тёмная или светлая',
          Win12.h('button', {
            class: 'st-btn ghost',
            onclick: () => {
              s.theme = s.theme === 'dark' ? 'light' : 'dark';
              Win12.applyTheme(); Win12.saveSettings();
              show('person');
            },
          }, s.theme === 'dark' ? '🌙 Тёмная — переключить' : '☀️ Светлая — переключить')
        ));

        page.append(card('🌙', 'Ночной свет', 'Тёплый оттенок экрана',
          Win12.h('button', {
            class: 'toggle' + (s.nightlight ? ' on' : ''),
            onclick: (e) => {
              s.nightlight = !s.nightlight;
              Win12.el('nightlight').style.display = s.nightlight ? 'block' : 'none';
              Win12.saveSettings(); e.currentTarget.classList.toggle('on', s.nightlight);
            },
          })
        ));
      }

      if (id === 'system') {
        page.append(Win12.h('h2', {}, 'Система'));
        page.append(card('☀️', 'Яркость экрана', 'Регулирует яркость обоев',
          mkSlider(10, 100, s.brightness, (v) => { s.brightness = v; Win12.applyBrightness(); Win12.saveSettings(); })
        ));
        page.append(card('🪟', 'Управление окнами', 'Перетащите окно к краю экрана для привязки',
          Win12.h('span', { style: { color: 'var(--text-faint)', fontSize: '12px' } }, 'Включено всегда')
        ));
        page.append(card('🖥️', 'Дисплей', 'Разрешение: ' + window.innerWidth + ' × ' + window.innerHeight,
          Win12.h('span', { style: { color: 'var(--text-faint)', fontSize: '12px' } }, 'Авто')
        ));
        page.append(card('🧹', 'Память', 'Сбросить настройки и значки',
          Win12.h('button', {
            class: 'st-btn ghost',
            onclick: () => {
              try { localStorage.removeItem('win12.settings'); } catch (e) {}
              Win12.toast('settings', 'Сброс', 'Настройки будут сброшены после перезагрузки.');
            },
          }, 'Сбросить')
        ));
      }

      if (id === 'sound') {
        page.append(Win12.h('h2', {}, 'Звук'));
        page.append(card('🔊', 'Громкость', 'Общая громкость системы',
          mkSlider(0, 100, s.volume, (v) => { s.volume = v; Win12.saveSettings(); })
        ));
        page.append(card('🎵', 'Системные звуки', 'Синтезируются на лету (WebAudio)',
          Win12.h('button', {
            class: 'toggle' + (s.sounds ? ' on' : ''),
            onclick: (e) => { s.sounds = !s.sounds; Win12.saveSettings(); e.currentTarget.classList.toggle('on', s.sounds); },
          })
        ));
        page.append(card('🔔', 'Проверить звук', 'Проиграть тестовый сигнал',
          Win12.h('button', { class: 'st-btn', onclick: () => Win12.sounds.notify() }, '▶ Тест')
        ));
      }

      if (id === 'network') {
        page.append(Win12.h('h2', {}, 'Сеть'));
        page.append(card('📶', 'Wi-Fi', s.wifi ? 'Подключено: WIN12-Home 5G' : 'Отключено',
          Win12.h('button', {
            class: 'toggle' + (s.wifi ? ' on' : ''),
            onclick: (e) => { s.wifi = !s.wifi; Win12.saveSettings(); e.currentTarget.classList.toggle('on', s.wifi); show('network'); },
          })
        ));
        page.append(card('✈️', 'Режим «в самолёте»', 'Отключить все беспроводные подключения',
          Win12.h('button', {
            class: 'toggle' + (s.airplane ? ' on' : ''),
            onclick: (e) => { s.airplane = !s.airplane; if (s.airplane) s.wifi = false; Win12.saveSettings(); show('network'); },
          })
        ));
        page.append(card('📡', 'IP-адрес', '192.168.12.12 · Шлюз 192.168.12.1',
          Win12.h('span', { style: { color: 'var(--text-faint)', fontSize: '12px' } }, 'DHCP')
        ));
      }

      if (id === 'account') {
        page.append(Win12.h('h2', {}, 'Учётная запись'));
        const inp = Win12.h('input', {
          value: s.username, maxlength: '20',
          style: { padding: '9px 14px', borderRadius: '9px', border: '1px solid var(--stroke)', background: 'var(--field)', outline: 'none', width: '220px' },
        });
        page.append(card('👤', 'Имя пользователя', 'Показывается на локскрине и в «Пуске»',
          Win12.h('div', { style: { display: 'flex', gap: '8px' } },
            inp,
            Win12.h('button', {
              class: 'st-btn',
              onclick: () => {
                s.username = inp.value.trim() || 'Дима';
                Win12.saveSettings();
                const av = Win12.el('ls-avatar'), nm = Win12.el('ls-name');
                if (av) av.textContent = s.username.charAt(0).toUpperCase();
                if (nm) nm.textContent = s.username;
                Win12.Start.build();
                Win12.toast('settings', 'Профиль', 'Имя обновлено: ' + s.username);
              },
            }, 'Сохранить')
          )
        ));
        page.append(card('🔐', 'ПИН-код входа', 'Любой ПИН-код подходит — это концепт',
          Win12.h('span', { style: { color: 'var(--text-faint)', fontSize: '12px' } }, 'Не настроен')
        ));
      }

      if (id === 'about') {
        page.append(Win12.h('h2', {}, 'О системе'));
        const table = Win12.h('table', { class: 'st-spec' },
          Win12.h('tbody', {},
            [['Имя устройства', 'WIN12-CONCEPT'],
             ['Процессор', 'Concept Core i9-12900K (24 ядра)'],
             ['Оперативная память', '16,0 ГБ'],
             ['Видеоадаптер', 'VisionBoost X 12 ГБ'],
             ['Тип системы', '64-разрядная, концепт'],
             ['Версия Windows', '12.0.1'],
             ['Сборка', '26100.1'],
             ['Шелл', 'FluentGlass Shell']].map(([k, v]) =>
              Win12.h('tr', {}, Win12.h('td', {}, k), Win12.h('td', {}, v)))
          )
        );
        page.append(Win12.h('div', { class: 'st-card' }, table));
        page.append(card('⬆️', 'Центр обновления', 'Проверить наличие обновлений',
          Win12.h('button', {
            class: 'st-btn',
            onclick: () => {
              const b = event.currentTarget;
              b.textContent = 'Проверка…'; b.disabled = true;
              setTimeout(() => { b.textContent = 'У вас последняя версия ✨'; }, 1600);
            },
          }, 'Проверить')
        ));
      }
    }

    body.append(Win12.h('div', { class: 'settings' }, nav, page));
    show('person');
    win._showPage = show;
  },
  onArg(win, arg) { if (typeof arg === 'string' && win._showPage) win._showPage(arg); },
};
