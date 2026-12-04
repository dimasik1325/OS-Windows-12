/* ============================================================
   Windows 12 Concept — boot.js
   Экран загрузки и питание
   ============================================================ */
'use strict';

Win12.Boot = {
  tips: [
    'Совет: перетащите окно к краю экрана — сработает привязка.',
    'Совет: правый клик по рабочему столу открывает меню.',
    'Совет: смените обои в Параметрах → Персонализация.',
    'Совет: в терминале попробуйте команду neofetch.',
    'Совет: нажмите значок звука — здесь быстрые настройки.',
    'Совет: полностью любой ПИН-код подходит для входа.',
  ],

  start() {
    const status = Win12.el('boot-status');
    const tip = Win12.el('boot-tip');
    Win12._bootTime = Date.now();
    let ti = Math.floor(Math.random() * this.tips.length);
    tip.textContent = this.tips[ti];
    this._tipTimer = setInterval(() => {
      ti = (ti + 1) % this.tips.length;
      tip.textContent = this.tips[ti];
    }, 2400);

    const stages = [
      [400,  'Подготовка устройств'],
      [1500, 'Проверка компонентов Windows 12'],
      [2600, 'Почти готово…'],
      [3400, null],
    ];
    for (const [t, msg] of stages) {
      setTimeout(() => {
        if (msg) status.textContent = msg;
        else {
          clearInterval(this._tipTimer);
          Win12.el('boot').classList.add('gone');
          setTimeout(() => { Win12.el('boot').style.display = 'none'; }, 750);
        }
      }, t);
    }
  },

  /* вызывается после разблокировки локскрина */
  finish() {
    if (Win12.booted) return;
    Win12.booted = true;
    Win12.sounds.startup();
    setTimeout(() => {
      Win12.Panels.notify('about',
        `С возвращением, ${Win12.settings.username}!`,
        'Windows 12 готова к работе. ПКМ по рабочему столу — контекстное меню.',
        { onclick: () => Win12.WM.open('about') }
      );
    }, 900);
  },

  reboot() {
    try { localStorage.setItem('win12.rebooting', '1'); } catch (e) {}
    location.reload();
  },

  shutdown() {
    const sd = Win12.el('shutdown');
    sd.classList.add('show');
    setTimeout(() => {
      sd.classList.add('off');
      sd.addEventListener('click', () => location.reload(), { once: true });
    }, 2000);
  },
};
