/* ============================================================
   Windows 12 Concept — main.js
   Точка входа: инициализация всех подсистем
   ============================================================ */
'use strict';

(function () {
  function init() {
    /* применяем сохранённые настройки */
    Win12.applyAll();
    Win12.applyAccessibility();

    /* аватар и имя пользователя */
    const av = Win12.el('ls-avatar');
    const nm = Win12.el('ls-name');
    if (av) av.textContent = Win12.settings.username.charAt(0).toUpperCase();
    if (nm) nm.textContent = Win12.settings.username;

    /* ночной свет */
    if (Win12.settings.nightlight) Win12.el('nightlight').style.display = 'block';

    /* подсистемы */
    Win12.Desktop.init();
    Win12.Taskbar.init();
    Win12.Start.init();
    Win12.Widgets.init();
    Win12.Panels.init();
    Win12.Screensaver.init();
    Win12.WM.init();
    Win12.Lock.init();

    /* часы виджетов */
    setInterval(() => Win12.Widgets.tick(), 1000);

    /* ребут-флаг: при перезагрузке пропускаем локскрин */
    let rebooting = false;
    try {
      rebooting = localStorage.getItem('win12.rebooting') === '1';
      localStorage.removeItem('win12.rebooting');
    } catch (e) {}

    Win12.Boot.start();
    if (rebooting) {
      /* ускоренная перезагрузка: сразу на рабочий стол */
      setTimeout(() => {
        Win12.el('boot').classList.add('gone');
        Win12.Lock.unlocked = true;
        Win12.Lock.ls.style.visibility = 'hidden';
        Win12.Boot.finish();
      }, 1500);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
