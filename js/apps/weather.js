/* ============================================================
   Windows 12 Concept — weather.js
   Погода (детерминированная генерация)
   ============================================================ */
'use strict';

Win12.apps.weather = {
  id: 'weather',
  name: 'Погода',
  icon: 'assets/icons/weather.svg',
  cat: 'Медиа',
  grad: 'linear-gradient(135deg,#3b7bf0,#6cb8ff)',
  w: 720, h: 520,

  ICONS: ['☀️', '🌤️', '⛅', '☁️', '🌦️', '🌧️', '⛈️', '❄️'],
  DESCR: ['Ясно', 'Малооблачно', 'Переменная облачность', 'Облачно', 'Дождь с прояснениями', 'Дождь', 'Гроза', 'Снег'],

  /* стабильный "рандом" на основе города и даты */
  hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  },

  forecast(city) {
    const rnd = this.hash(city + new Date().toDateString());
    const base = Math.round(rnd() * 8 - 4);
    const days = [];
    for (let i = 0; i < 5; i++) {
      const w = Math.floor(rnd() * 8);
      const hi = base + Math.round(rnd() * 4);
      days.push({
        date: new Date(Date.now() + i * 86400000),
        icon: this.ICONS[w],
        desc: this.DESCR[w],
        hi,
        lo: hi - (3 + Math.round(rnd() * 4)),
        wind: Math.round(2 + rnd() * 8),
        hum: Math.round(45 + rnd() * 40),
      });
    }
    return days;
  },

  mount(body, win) {
    const render = () => {
      const city = Win12.settings.city;
      const days = this.forecast(city);
      const today = days[0];

      const cityInput = Win12.h('input', {
        value: city,
        style: { padding: '7px 13px', borderRadius: '9px', border: '1px solid var(--stroke)', background: 'var(--field)', outline: 'none', width: '180px', color: 'var(--text)' },
        onkeydown: (e) => {
          if (e.key === 'Enter') {
            Win12.settings.city = e.currentTarget.value.trim() || 'Ижевск';
            Win12.saveSettings();
            render();
          }
        },
      });

      page.innerHTML = '';
      page.append(
        Win12.h('div', { class: 'we-head' },
          Win12.h('span', { class: 'we-city' }, '📍 ' + city),
          cityInput
        ),
        Win12.h('div', { class: 'we-now' },
          Win12.h('div', { class: 'we-ico' }, today.icon),
          Win12.h('div', {},
            Win12.h('div', { class: 'we-temp' }, `${today.hi}°`),
            Win12.h('div', { class: 'we-desc' }, `${today.desc} · ветер ${today.wind} м/с · влажность ${today.hum}%`)
          )
        ),
        Win12.h('div', { class: 'we-week' },
          days.map((d, i) => Win12.h('div', { class: 'we-day' },
            Win12.h('div', { class: 'd-name' }, i === 0 ? 'Сегодня' : d.date.toLocaleDateString('ru-RU', { weekday: 'short' })),
            Win12.h('div', { class: 'd-ico' }, d.icon),
            Win12.h('div', { class: 'd-hi' }, `${d.hi}°`),
            Win12.h('div', { class: 'd-lo' }, `${d.lo}°`)
          ))
        ),
        Win12.h('div', { style: { marginTop: '16px', fontSize: '11px', color: 'var(--text-faint)' } },
          'Данные синтетические: алгоритм генерирует стабильный прогноз на день для каждого города.')
      );
    };

    const page = Win12.h('div', { class: 'weather' });
    body.append(page);
    render();
  },
};
