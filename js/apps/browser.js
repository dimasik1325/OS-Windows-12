/* ============================================================
   Windows 12 Concept — browser.js
   Aurora — концептуальный браузер
   ============================================================ */
'use strict';

Win12.apps.browser = {
  id: 'browser',
  name: 'Aurora',
  icon: 'assets/icons/browser.svg',
  cat: 'Интернет',
  grad: 'linear-gradient(135deg,#1d4ed8,#41d4ff)',
  w: 900, h: 600, pinned: true, core: true,

  mount(body, win) {
    const tabs = []; /* {id,title,url} */
    let active = null;
    let seq = 0;

    const bar = Win12.h('div', { class: 'br-bar' });
    const backBtn = Win12.h('button', { class: 'br-btn', html: '←', title: 'Назад' });
    const urlInput = Win12.h('input', { class: 'br-url', placeholder: 'Введите адрес или поисковый запрос', spellcheck: 'false' });
    const refreshBtn = Win12.h('button', { class: 'br-btn', html: '⟳', title: 'Обновить' });

    const view = Win12.h('div', { class: 'br-view' });
    const iframe = Win12.h('iframe', { src: 'about:blank' });

    /* стартовая страница */
    const HOME_LINKS = [
      { ico: '🐙', name: 'GitHub', url: 'https://github.com' },
      { ico: '📚', name: 'Википедия', url: 'https://ru.wikipedia.org' },
      { ico: '🎥', name: 'YouTube', url: 'https://youtube.com' },
      { ico: '💬', name: 'Reddit', url: 'https://reddit.com' },
      { ico: '🛒', name: 'Ozon', url: 'https://ozon.ru' },
      { ico: '📺', name: 'Twitch', url: 'https://twitch.tv' },
    ];
    const home = Win12.h('div', { class: 'br-home' },
      Win12.h('h1', {}, Win12.h('img', { src: 'assets/icons/browser.svg' }), 'Aurora'),
      Win12.h('p', {}, 'Быстрый браузер нового поколения в Windows 12. Введите адрес выше или выберите сайт:'),
      Win12.h('div', { class: 'br-cards' },
        HOME_LINKS.map((l) => Win12.h('div', {
          class: 'br-card',
          onclick: () => navigate(l.url),
        },
          Win12.h('div', { class: 'bc-ico' }, l.ico),
          Win12.h('div', { class: 'bc-name' }, l.name),
          Win12.h('div', { class: 'bc-url' }, l.url.replace('https://', ''))
        ))
      ),
      Win12.h('p', { style: { marginTop: '30px', fontSize: '12px', opacity: '.55' } },
        'Примечание: многие сайты запрещают встраивание в рамки — если страница пустая, откройте её в новой вкладке браузера на вашем компьютере.')
    );

    view.append(iframe, home);

    function showHome(on) {
      home.style.display = on ? 'block' : 'none';
      iframe.style.display = on ? 'none' : 'block';
    }

    function navigate(url, newTab = false) {
      if (!/^https?:\/\//.test(url) && !url.startsWith('about:')) url = 'https://' + url;
      const t = newTab ? addTab(url) : tabs.find((x) => x.id === active);
      if (!t) return;
      t.url = url;
      t.title = url.replace(/^https?:\/\//, '').split('/')[0] || 'Новая вкладка';
      iframe.src = url;
      showHome(false);
      urlInput.value = url;
      renderTabs();
    }

    function addTab(url) {
      const t = { id: 't' + (++seq), title: 'Новая вкладка', url: '' };
      tabs.push(t);
      active = t.id;
      if (url) navigate(url);
      else { showHome(true); urlInput.value = ''; iframe.src = 'about:blank'; }
      renderTabs();
      return t;
    }

    function closeTab(id) {
      const i = tabs.findIndex((t) => t.id === id);
      if (i < 0) return;
      tabs.splice(i, 1);
      if (!tabs.length) { win.close(); return; }
      if (active === id) {
        active = tabs[Math.max(0, i - 1)].id;
        syncTab();
      }
      renderTabs();
    }

    function syncTab() {
      const t = tabs.find((x) => x.id === active);
      if (t && t.url && !t.url.startsWith('about:')) { iframe.src = t.url; showHome(false); urlInput.value = t.url; }
      else { showHome(true); urlInput.value = ''; }
    }

    const tabsEl = Win12.h('div', { class: 'br-tabs' });
    function renderTabs() {
      tabsEl.innerHTML = '';
      for (const t of tabs) {
        const tab = Win12.h('div', {
          class: 'br-tab' + (t.id === active ? ' active' : ''),
          onclick: () => { active = t.id; syncTab(); renderTabs(); },
        },
          Win12.h('img', { src: 'assets/icons/browser.svg' }),
          Win12.h('span', {}, t.title),
          Win12.h('button', {
            class: 'br-x', html: '✕',
            onclick: (e) => { e.stopPropagation(); closeTab(t.id); },
          })
        );
        tabsEl.append(tab);
      }
      tabsEl.append(Win12.h('button', {
        class: 'br-new', html: '＋', title: 'Новая вкладка',
        onclick: () => addTab(),
      }));
      if (tabs.length) win.setTitle(`${tabs.find((x) => x.id === active)?.title || 'Aurora'} — Aurora`);
    }

    urlInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && urlInput.value.trim()) navigate(urlInput.value.trim());
    });
    backBtn.addEventListener('click', () => { showHome(true); iframe.src = 'about:blank'; urlInput.value = ''; });

    bar.append(backBtn, urlInput, refreshBtn);
    refreshBtn.addEventListener('click', () => { const t = tabs.find((x) => x.id === active); if (t && t.url) iframe.src = t.url; });

    body.append(Win12.h('div', { class: 'browser' }, tabsEl, bar, view));
    addTab();
  },
};
