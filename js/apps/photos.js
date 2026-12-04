/* ============================================================
   Windows 12 Concept — photos.js
   Приложение «Фотографии»
   ============================================================ */
'use strict';

Win12.apps.photos = {
  id: 'photos',
  name: 'Фотографии',
  icon: 'assets/icons/photos.svg',
  cat: 'Медиа',
  grad: 'linear-gradient(135deg,#4f46e5,#9d6bff)',
  w: 840, h: 560, pinned: true, core: true,

  PHOTOS: [
    { src: 'assets/wall-win12.jpg', name: 'Стеклянный цветок' },
    { src: 'assets/wall-aurora.jpg', name: 'Северное сияние' },
    { src: 'assets/wall-sunset.jpg', name: 'Закат в дюнах' },
    { src: 'assets/wall-light.jpg', name: 'Шёлковые волны' },
  ],

  mount(body, win) {
    let current = 0;
    const viewer = Win12.h('div', { class: 'ph-viewer' });
    const stageImg = Win12.h('img', { alt: '' });
    const grid = Win12.h('div', { class: 'ph-grid' });

    const prev = () => { current = (current + this.PHOTOS.length - 1) % this.PHOTOS.length; openAt(current); };
    const next = () => { current = (current + 1) % this.PHOTOS.length; openAt(current); };
    const closeV = () => viewer.classList.remove('open');

    function openAt(i) {
      current = i;
      stageImg.src = Win12.apps.photos.PHOTOS[i].src;
      viewer.classList.add('open');
    }

    for (let i = 0; i < this.PHOTOS.length; i++) {
      const p = this.PHOTOS[i];
      const card = Win12.h('div', { class: 'ph-card', onclick: () => openAt(i) },
        Win12.h('img', { src: p.src }),
        Win12.h('div', { class: 'ph-name' }, p.name)
      );
      grid.append(card);
    }
    /* красивая плитка-заглушка «Добавить фото» */
    grid.append(Win12.h('div', {
      class: 'ph-card', style: { display: 'grid', placeItems: 'center', fontSize: '34px', color: 'var(--text-faint)' },
      onclick: () => Win12.toast('photos', 'Фотографии', 'В концепте — только встроенные фото 🙂'),
    }, '＋'));

    const setWall = () => {
      Win12.settings.wallpaper = this.PHOTOS[current].src;
      Win12.applyWallpaper();
      Win12.saveSettings();
      Win12.toast('photos', 'Обои изменены', this.PHOTOS[current].name);
    };

    viewer.append(
      Win12.h('div', { class: 'ph-stage' }, stageImg),
      Win12.h('div', { class: 'ph-bar' },
        Win12.h('button', { onclick: prev }, '←'),
        Win12.h('button', { onclick: setWall }, '🖼 Сделать фоном'),
        Win12.h('button', { onclick: closeV }, 'Закрыть'),
        Win12.h('button', { onclick: next }, '→')
      )
    );

    body.append(Win12.h('div', { class: 'photos' }, grid, viewer));

    this._key = (e) => {
      if (!viewer.classList.contains('open')) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') closeV();
    };
    document.addEventListener('keydown', this._key);
  },
  unmount(win) {
    if (this._key) document.removeEventListener('keydown', this._key);
  },
};
