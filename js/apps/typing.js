/* ============================================================
   Windows 12 Concept — typing.js
   Клавиатурный тренажёр: скорость и точность
   ============================================================ */
'use strict';

Win12.apps.typing = {
  id: 'typing',
  name: 'Тренажёр',
  icon: 'assets/icons/typing.svg',
  cat: 'Работа',
  grad: 'linear-gradient(135deg,#059669,#84cc16)',
  w: 720, h: 480,

  TEXTS: [
    'Быстрая клавиатура экономит часы жизни каждый месяц.',
    'Windows 12 концепт написан на HTML CSS и JavaScript.',
    'Чтобы написать идеальный код нужно сначала написать обычный.',
    'Лучший способ предсказать будущее это изобрести его.',
    'Сложность убивает она убивает разработку и тестирование.',
    'Хороший интерфейс замечают только тогда когда его нет.',
    'Терпение и труд всё перетрут особенно в отладке.',
    'Меньше кода меньше багов больше времени на кофе.',
    'Планируй на неделю коди на день тестируй всегда.',
    'Простые решения работают сложные решения ломаются.',
    'Семь раз отмерь один раз нажми Enter.',
    'Данные важнее кода интерфейс важнее настроек.',
    'Каждая функция должна делать одну вещь и делать её хорошо.',
    'Самая короткая программа та которую не нужно писать.',
    'Дублирование это зло абстракция это необходимость.',
    'Рефакторинг сегодня дешевле переписывания завтра.',
    'Комментарий который врёт хуже отсутствия комментария.',
    'Прежде чем оптимизировать измерь прежде чем измерять подумай.',
    'Хорошая архитектура позволяет менять решения а не жизнь.',
    'Локализация начинается с кнопки Пуск и заканчивается цитатой дня.',
    'Первое правило программирования если работает не трогай.',
    'Второе правило всегда есть исключения из первого.',
    'Сорок два это ответ на главный вопрос жизни вселенной и всего такого.',
    'Тише едешь меньше технического долга получишь.',
  ],

  mount(body, win) {
    let target = '', pos = 0, errors = 0, startT = 0, running = false;
    const input = Win12.h('input', { class: 'cal-input wide', placeholder: 'Начни печатать здесь…', autocomplete: 'off', spellcheck: 'false' });
    const display = Win12.h('div', { class: 'typing-display' });
    const wpmEl = Win12.h('b', {}, '0');
    const accEl = Win12.h('b', {}, '100%');
    const bestEl = Win12.h('b', {}, String(Win12.settings.best.typing || 0));

    function newRound() {
      target = this.TEXTS[Math.floor(Math.random() * this.TEXTS.length)];
      pos = 0; errors = 0; startT = 0; running = false;
      input.value = '';
      render();
    }
    function render() {
      display.innerHTML = '';
      target.split('').forEach((ch, i) => {
        let cls = 't-ch';
        if (i < pos) cls += input.value[i] === ch ? ' ok' : ' bad';
        else if (i === pos) cls += ' cur';
        display.append(Win12.h('span', { class: cls }, ch));
      });
    }
    function stats() {
      const mins = Math.max(0.02, (Date.now() - startT) / 60000);
      const typed = pos;
      const wpm = Math.round(typed / 5 / mins);
      const acc = typed ? Math.round((typed - errors) / typed * 100) : 100;
      wpmEl.textContent = String(wpm);
      accEl.textContent = acc + '%';
      return wpm;
    }

    input.addEventListener('input', () => {
      if (!running) { running = true; startT = Date.now(); }
      const v = input.value;
      /* подсчёт ошибок: сравниваем посимвольно */
      let errs = 0;
      for (let i = 0; i < v.length; i++) if (v[i] !== target[i]) errs++;
      errors = errs;
      pos = v.length;
      if (pos > target.length) { input.value = v.slice(0, target.length); pos = target.length; }
      render();
      stats();
      if (pos >= target.length) {
        running = false;
        const wpm = stats();
        msg.textContent = `✅ Готово! Скорость ${wpm} зн/мин, точность ${accEl.textContent}`;
        if (wpm > (Win12.settings.best.typing || 0)) {
          Win12.settings.best.typing = wpm;
          Win12.saveSettings();
          bestEl.textContent = String(wpm);
          Win12.Panels.notify('typing', 'Тренажёр', `Новый рекорд скорости: ${wpm} зн/мин! ⌨️`);
        }
        Win12.chord([659, 880], 0.3, 'triangle', 0.09);
        setTimeout(() => newRound.call(this), 1400);
      }
    });

    const msg = Win12.h('div', { class: 'gm-msg' }, 'Печатай текст из поля выше. Ошибки считаются по каждому символу.');

    body.append(Win12.h('div', { class: 'typing-app' },
      Win12.h('div', { class: 'gm-toprow' },
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Скорость'), wpmEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Точность'), accEl),
        Win12.h('div', { class: 'gm-panel' }, Win12.h('span', {}, 'Рекорд'), bestEl),
        Win12.h('button', { class: 'ck-btn primary', onclick: () => newRound.call(this) }, '🔄 Новый текст')
      ),
      display,
      input,
      msg
    ));
    newRound.call(this);
    setTimeout(() => input.focus(), 80);
  },
};
