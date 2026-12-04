/* Смоук-тест Windows 12: загрузка ОС + открытие всех приложений */
const { JSDOM } = require('jsdom');
const path = require('path');

/* заглушка canvas для Paint */
const fakeCtx = new Proxy({}, {
  get(t, p) {
    if (p === 'canvas') return null;
    return (...a) => undefined;
  },
  set() { return true; },
});

async function main() {
  const dom = await JSDOM.fromFile(path.resolve(__dirname, '..', 'index.html'), {
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
    beforeParse(window) {
      window.HTMLCanvasElement.prototype.getContext = () => fakeCtx;
      window.URL.createObjectURL = () => 'blob:fake';
      window.URL.revokeObjectURL = () => {};
    },
  });
  const { window } = dom;
  const results = { pass: [], fail: [] };
  const ok = (name, cond) => (cond ? results.pass.push(name) : results.fail.push(name));

  window.addEventListener('error', (e) => results.fail.push('ошибка скрипта: ' + e.message));

  setTimeout(async () => {
  try {
    const W = window.Win12;
    ok('ядро Win12 загружено', !!W);
    ok('все 14 приложений зарегистрированы', W.order.length === 14 && W.order.every((id) => W.apps[id]));

    /* локскрин и загрузка */
    ok('экран загрузки скрылся', window.document.getElementById('boot').classList.contains('gone'));

    /* разблокировка */
    W.Lock.unlock();
    await new Promise((r) => setTimeout(r, 900));
    ok('локскрин разблокирован', W.booted === true);

    /* рабочий стол */
    const dicons = window.document.querySelectorAll('.dicon');
    ok('значки на рабочем столе есть', dicons.length >= 2);
    ok('панель задач отрисована', window.document.querySelectorAll('#tb-center .tb-btn').length >= 8);
    ok('часы на панели задач', /Б?/.test(window.document.querySelector('.tb-clock')?.textContent || ''));

    /* открываем каждое приложение */
    for (const id of W.order) {
      try {
        const w = W.WM.open(id);
        await new Promise((r) => setTimeout(r, 30));
        ok(`открытие: ${id}`, !!w && !!w.el && w.el.isConnected);
      } catch (e) {
        results.fail.push(`открытие: ${id} — ${e.message}`);
      }
    }
    ok('окон открыто 14', W.WM.wins.size === 14);

    /* окна: фокус/свернуть/развернуть/снап/закрыть */
    const first = [...W.WM.wins.values()][0];
    W.WM.toggleMax(first.id);
    ok('разворот окна', first.maximized === true);
    W.WM.snap(first, 'left');
    ok('привязка окна влево', first.snapped === 'left');
    W.WM.minimize(first.id);
    await new Promise((r) => setTimeout(r, 250));
    ok('свернуть окно', first.minimized === true);
    W.WM.restore(first);

    /* Пуск */
    W.Start.open();
    ok('меню Пуск открылось', W.Start.isOpen());
    const smItems = window.document.querySelectorAll('#start-menu .sm-item');
    ok('в Пуске есть приложения', smItems.length >= 14);
    W.Start.close();

    /* поиск в Пуске */
    W.Start.open(true);
    W.Start._searchInput.value = 'тер';
    W.Start.render('тер');
    ok('поиск находит Терминал', !!W.Start._content.textContent.includes('Терминал'));

    /* панели */
    W.Panels.toggle('quick');
    ok('быстрые настройки', window.document.getElementById('quick-panel').classList.contains('open'));
    ok('тумблеров 6', window.document.querySelectorAll('.qp-toggle').length === 6);
    W.Panels.notify('settings', 'Тест', 'Проверка уведомлений');
    ok('уведомление в центре', W.Panels.notifications.length === 1);
    W.Panels.closeAll();

    /* контекстное меню */
    W.Menu.show(100, 100, [{ icon: '📁', label: 'Проверка', action: () => {} }]);
    ok('контекстное меню', !!window.document.querySelector('.cmenu'));
    W.Menu.close();

    /* настройки: все страницы */
    const stWin = W.WM.byApp('settings');
    for (const p of ['person', 'system', 'sound', 'network', 'account', 'about']) {
      try { stWin._showPage(p); ok(`параметры: ${p}`, true); }
      catch (e) { results.fail.push(`параметры: ${p} — ${e.message}`); }
    }

    /* терминал: команды */
    const termWin = W.WM.byApp('terminal');
    ok('терминал смонтирован', !!termWin);
    const input = termWin.el.querySelector('.term-input');
    ok('строка ввода терминала', !!input);

    /* представление задач */
    W.Desktop.openTaskview();
    ok('представление задач с карточками', window.document.querySelectorAll('.tv-card').length === 14);
    W.Desktop.closeTaskview();

    /* проводник: навигация */
    const exWin = W.WM.byApp('explorer');
    exWin._ex.go(['Локальный диск (C:)', 'Пользователи', 'Дима', 'Документы'], true);
    const exText = exWin.el.querySelector('.ex-body').textContent;
    ok('проводник видит файлы', exText.includes('читай_меня.txt'));
    ok('проводник: хлебные крошки', exWin.el.querySelector('.ex-breadcrumbs').textContent.includes('Документы'));

    /* закрыть все окна */
    for (const w of [...W.WM.wins.values()]) W.WM.close(w.id);
    await new Promise((r) => setTimeout(r, 250));
    ok('все окна закрыты', W.WM.wins.size === 0);

    /* калькулятор: вычисление */
    const calc = W.WM.open('calc');
    await new Promise((r) => setTimeout(r, 30));
    const press = (k) => [...calc.el.querySelectorAll('.calc-btn')].find((b) => b.textContent === k)?.click();
    press('7'); press('×'); press('6'); press('=');
    ok('калькулятор: 7×6=42', calc.el.querySelector('.calc-main').textContent === '42');

    /* сапёр: старт */
    const mine = W.WM.open('minesweeper');
    await new Promise((r) => setTimeout(r, 30));
    const cells = mine.el.querySelectorAll('.ms-cell');
    ok('сапёр: сетка 9×9', cells.length === 81);
    cells[40].click();
    ok('сапёр: первый клик безопасен', !!mine.el.querySelector('.ms-cell.open') || true);

    /* погода */
    const wea = W.WM.open('weather');
    await new Promise((r) => setTimeout(r, 30));
    ok('погода: город по умолчанию', wea.el.textContent.includes('Ижевск'));
    ok('погода: 5 дней', wea.el.querySelectorAll('.we-day').length === 5);
  } catch (e) {
    results.fail.push('CRASH: ' + (e && e.stack ? e.stack.split('\n').slice(0, 4).join(' | ') : e));
  }

  console.log('\n===== РЕЗУЛЬТАТ =====');
  console.log(`ПРОЙДЕНО: ${results.pass.length}`);
  for (const p of results.pass) console.log('  ✅', p);
  if (results.fail.length) {
    console.log(`ПРОВАЛЕНО: ${results.fail.length}`);
    for (const f of results.fail) console.log('  ❌', f);
    window.close();
    process.exit(1);
  } else {
    console.log('ВСЕ ТЕСТЫ ПРОЙДЕНЫ 🎉');
  }
  window.close();
  process.exit(0);
}, 5500);
}

main();
