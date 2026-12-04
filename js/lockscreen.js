/* ============================================================
   Windows 12 Concept — lockscreen.js
   Экран блокировки
   ============================================================ */
'use strict';

Win12.Lock = {
  ls: null,
  unlocked: false,

  init() {
    this.ls = Win12.el('lockscreen');
    Win12.applyWallpaper();
    this.updateClock();
    setInterval(() => this.updateClock(), 1000);

    /* первый клик/клавиша — перейти к вводу ПИНа */
    const toAuth = () => {
      if (this.ls.classList.contains('auth')) return;
      this.ls.classList.add('auth');
      setTimeout(() => { try { Win12.el('ls-pin').focus(); } catch (e) {} }, 300);
    };
    this.ls.addEventListener('click', toAuth);
    document.addEventListener('keydown', (e) => {
      if (!this.unlocked && !this.ls.classList.contains('auth')) toAuth();
    });

    /* форма входа */
    Win12.el('ls-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const pin = Win12.el('ls-pin');
      if (!pin.value.trim()) { pin.focus(); return; }
      this.unlock();
    });
  },

  updateClock() {
    const now = new Date();
    const t = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const d = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
    const time = Win12.el('ls-time');
    const date = Win12.el('ls-date');
    if (time) time.textContent = t;
    if (date) date.textContent = d.charAt(0).toUpperCase() + d.slice(1);
  },

  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    Win12.sounds.unlock();
    this.ls.classList.add('up');
    setTimeout(() => {
      this.ls.style.visibility = 'hidden';
      Win12.Boot.finish();
    }, 780);
  },

  /* снова показать локскрин («Заблокировать») */
  lock() {
    this.unlocked = false;
    this.ls.style.visibility = '';
    this.ls.classList.remove('up', 'auth');
    const pin = Win12.el('ls-pin');
    if (pin) pin.value = '';
    Win12.applyWallpaper();
  },
};
