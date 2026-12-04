/* ============================================================
   WINDOWS 12 — MAIN.JS · Точка входа
   Инициализация системы, обработчики, первый запуск.
   ============================================================ */

function initSystem() {
  applyWallpaper(state.wallpaper);
  renderDesktopIcons();
  renderStart();
  renderSearch();
  renderTaskbar();
  tickClock();
  setInterval(tickClock, 1000);
  initQuickSettings();
  initGlobalHandlers();
  biosSequence();
}

/* Запуск при загрузке страницы */
document.addEventListener("DOMContentLoaded", initSystem);
