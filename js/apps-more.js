/* ============================================================
   WINDOWS 12 — APPS-MORE.JS
   Дополнительные приложения: Календарь, Контакты, Заметки,
   Задачи, Словарь, Переводчик, Конвертер, Генератор паролей,
   Помидор, Будильник, Новости, Калькулятор валют.
   ============================================================ */

/* ---------- Календарь ---------- */
AppRenderers.calendar = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>📅 Календарь</span><span style='font-size:12px;color:var(--text2)' id='calAppTitle'></span></div>" +
    "<div class='content'>" +
    "<div class='cal-grid' id='calAppGrid' style='max-width:480px;margin:0 auto'></div>" +
    "<div style='max-width:480px;margin:18px auto 0'><div style='font-size:13px;font-weight:600;margin-bottom:8px'>События сегодня</div>" +
    "<div class='listrow'><span class='ic'>💼</span><span class='nm'>Работа · 10:00–18:00</span><span class='sz'>Офис</span></div>" +
    "<div class='listrow'><span class='ic'>🍽️</span><span class='nm'>Обед · 13:00</span><span class='sz'>Кафе</span></div>" +
    "<div class='listrow'><span class='ic'>🎮</span><span class='nm'>Игра · 20:00</span><span class='sz'>Дом</span></div>" +
    "</div></div></div>"
  );
};
AppInits.calendar = function (el) {
  const n = new Date();
  const y = n.getFullYear();
  const m = n.getMonth();
  el.querySelector("#calAppTitle").textContent = n.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
  const first = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  let h = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => "<div class='dow'>" + d + "</div>").join("");
  for (let i = first - 1; i >= 0; i--) h += "<div class='day other'>" + (prevDays - i) + "</div>";
  for (let d = 1; d <= days; d++) h += "<div class='day " + (d === n.getDate() ? "today" : "") + "'>" + d + "</div>";
  const total = first + days;
  const tail = (7 - (total % 7)) % 7;
  for (let d = 1; d <= tail; d++) h += "<div class='day other'>" + d + "</div>";
  el.querySelector("#calAppGrid").innerHTML = h;
  el.querySelectorAll("#calAppGrid .day").forEach((d) =>
    (d.onclick = () => toast("📅", "Дата", d.textContent + " " + n.toLocaleDateString("ru-RU", { month: "long", year: "numeric" })))
  );
};

/* ---------- Контакты ---------- */
const CONTACTS = [
  { n: "Мама", p: "+7 (912) 000-00-01", e: "mama@example.com", ic: "👩" },
  { n: "Папа", p: "+7 (912) 000-00-02", e: "papa@example.com", ic: "👨" },
  { n: "Друг", p: "+7 (912) 000-00-03", e: "friend@example.com", ic: "🧑" },
  { n: "Коллега", p: "+7 (912) 000-00-04", e: "work@example.com", ic: "💼" },
  { n: "Учитель", p: "+7 (912) 000-00-05", e: "teacher@example.com", ic: "🎓" },
  { n: "Врач", p: "+7 (912) 000-00-06", e: "doctor@example.com", ic: "🏥" },
  { n: "Сосед", p: "+7 (912) 000-00-07", e: "neighbor@example.com", ic: "🏠" },
  { n: "Тренер", p: "+7 (912) 000-00-08", e: "coach@example.com", ic: "🏋️" },
];
AppRenderers.contacts = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>👥 Контакты</span><span style='font-size:12px;color:var(--text2)'>" + CONTACTS.length + " контактов</span></div>" +
    "<div class='content'>" +
    CONTACTS.map((c) => "<div class='listrow' data-n='" + c.n + "'><span class='ic'>" + c.ic + "</span><div><div class='nm'>" + c.n + "</div><div style='font-size:12px;color:var(--text2)'>" + c.p + " · " + c.e + "</div></div><span class='sz'>›</span></div>").join("") +
    "</div></div>"
  );
};
AppInits.contacts = function (el) {
  el.querySelectorAll(".listrow").forEach((r) =>
    (r.onclick = () => toast("👥", r.dataset.n, "Карточка контакта открыта (демо)"))
  );
};

/* ---------- Заметки (Notes) ---------- */
let notesList = [
  { title: "Идеи для проекта", text: "Сделать ОС, добавить игры, Copilot, EXE.", date: "04.12.2026" },
  { title: "Покупки", text: "Молоко, хлеб, яйца, сыр.", date: "03.12.2026" },
  { title: "Книги", text: "Дюна, 1984, Мастер и Маргарита.", date: "02.12.2026" },
];
AppRenderers.notes = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🗒️ Заметки</span><button class='btn-primary' id='noteNew' style='margin-left:auto;padding:7px 18px;font-size:12.5px'>+ Новая</button></div>" +
    "<div class='content' id='notesList'></div>" +
    "</div>"
  );
};
AppInits.notes = function (el) {
  const list = el.querySelector("#notesList");
  function render() {
    list.innerHTML = notesList.length
      ? notesList
          .map((n, i) => "<div class='listrow' data-i='" + i + "' style='align-items:flex-start'><span class='ic'>🗒️</span><div style='flex:1'><div class='nm'>" + esc(n.title) + "</div><div style='font-size:12.5px;color:var(--text2);margin-top:2px'>" + esc(n.text) + "</div><div style='font-size:11px;color:var(--text3);margin-top:4px'>" + n.date + "</div></div><span class='sz'>✕</span></div>")
          .join("")
      : "<div class='empty'><div class='ic'>🗒️</div><p>Заметок пока нет</p></div>";
    list.querySelectorAll(".listrow").forEach((r) =>
      (r.onclick = (e) => {
        if (e.target.textContent === "✕") {
          notesList.splice(+r.dataset.i, 1);
          render();
          toast("🗒️", "Удалено", "Заметка удалена");
        } else {
          const n = notesList[+r.dataset.i];
          toast("🗒️", n.title, n.text);
        }
      })
    );
  }
  el.querySelector("#noteNew").onclick = () => {
    const title = prompt("Заголовок заметки:");
    if (!title) return;
    const text = prompt("Текст заметки:");
    notesList.unshift({ title, text: text || "", date: fmtDate() });
    render();
    toast("🗒️", "Сохранено", "Заметка добавлена");
  };
  render();
};

/* ---------- Задачи (ToDo) ---------- */
let todos = [
  { text: "Собрать Windows 12", done: true },
  { text: "Добавить игры", done: true },
  { text: "Сделать EXE", done: false },
  { text: "Поиграть в Тетрис", done: false },
  { text: "Купить продукты", done: false },
];
AppRenderers.todo = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>✅ Задачи</span><span style='font-size:12px;color:var(--text2)' id='todoCount'></span></div>" +
    "<div class='toolbar'><input id='todoInput' placeholder='Новая задача...' style='flex:1;padding:9px 14px;border-radius:8px;border:1px solid var(--border);background:var(--hover);font-size:13.5px'><button class='btn-primary' id='todoAdd' style='padding:9px 20px'>Добавить</button></div>" +
    "<div class='content' id='todoList'></div>" +
    "</div>"
  );
};
AppInits.todo = function (el) {
  const list = el.querySelector("#todoList");
  function render() {
    const done = todos.filter((t) => t.done).length;
    el.querySelector("#todoCount").textContent = "Выполнено: " + done + " из " + todos.length;
    list.innerHTML = todos.length
      ? todos
          .map((t, i) => "<div class='listrow' data-i='" + i + "'><span class='ic'>" + (t.done ? "✅" : "⬜") + "</span><span class='nm' style='" + (t.done ? "text-decoration:line-through;color:var(--text2)" : "") + "'>" + esc(t.text) + "</span><span class='sz'>✕</span></div>")
          .join("")
      : "<div class='empty'><div class='ic'>✅</div><p>Задач нет. Отдыхайте!</p></div>";
    list.querySelectorAll(".listrow").forEach((r) =>
      (r.onclick = (e) => {
        const i = +r.dataset.i;
        if (e.target.textContent === "✕") todos.splice(i, 1);
        else todos[i].done = !todos[i].done;
        render();
      })
    );
  }
  el.querySelector("#todoAdd").onclick = () => {
    const v = el.querySelector("#todoInput").value.trim();
    if (!v) return;
    todos.push({ text: v, done: false });
    el.querySelector("#todoInput").value = "";
    render();
  };
  el.querySelector("#todoInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") el.querySelector("#todoAdd").click();
  });
  render();
};

/* ---------- Словарь ---------- */
const DICT = [
  { w: "ОС", d: "Операционная система — комплекс программ, управляющий компьютером." },
  { w: "Ядро", d: "Основная часть ОС, отвечающая за управление ресурсами." },
  { w: "GUI", d: "Графический интерфейс пользователя." },
  { w: "API", d: "Интерфейс программирования приложений." },
  { w: "Браузер", d: "Программа для просмотра веб-страниц." },
  { w: "Файл", d: "Именованный блок данных на диске." },
  { w: "Папка", d: "Контейнер для файлов и подпапок." },
  { w: "Драйвер", d: "Программа для управления устройством." },
  { w: "Процесс", d: "Выполняемая программа с выделенными ресурсами." },
  { w: "Память", d: "Устройство хранения данных для процессора." },
];
AppRenderers.dictionary = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>📖 Словарь</span></div>" +
    "<div class='toolbar'><input id='dictInput' placeholder='Поиск слова...' style='flex:1;padding:9px 14px;border-radius:8px;border:1px solid var(--border);background:var(--hover);font-size:13.5px'></div>" +
    "<div class='content' id='dictList'></div>" +
    "</div>"
  );
};
AppInits.dictionary = function (el) {
  const list = el.querySelector("#dictList");
  function render(q) {
    const items = DICT.filter((d) => !q || d.w.toLowerCase().includes(q.toLowerCase()) || d.d.toLowerCase().includes(q.toLowerCase()));
    list.innerHTML = items.length
      ? items.map((d) => "<div class='listrow'><span class='ic'>📖</span><div><div class='nm'><b>" + d.w + "</b></div><div style='font-size:12.5px;color:var(--text2);margin-top:2px'>" + d.d + "</div></div></div>").join("")
      : "<div class='empty'><div class='ic'>🔍</div><p>Ничего не найдено</p></div>";
  }
  el.querySelector("#dictInput").addEventListener("input", (e) => render(e.target.value));
  render("");
};

/* ---------- Переводчик ---------- */
const TRANSLATE_DB = {
  hello: "привет",
  world: "мир",
  windows: "окна",
  computer: "компьютер",
  system: "система",
  file: "файл",
  folder: "папка",
  game: "игра",
  music: "музыка",
  photo: "фото",
  weather: "погода",
  time: "время",
  date: "дата",
  user: "пользователь",
  password: "пароль",
  settings: "параметры",
  welcome: "добро пожаловать",
  thank: "спасибо",
  yes: "да",
  no: "нет",
  good: "хорошо",
  bad: "плохо",
  big: "большой",
  small: "маленький",
};
AppRenderers.translator = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🌐 Переводчик</span><span style='font-size:12px;color:var(--text2)'>EN → RU</span></div>" +
    "<div class='content'>" +
    "<textarea id='trInput' placeholder='Введите английский текст...' style='width:100%;height:90px;padding:14px;border-radius:12px;border:1px solid var(--border);background:var(--hover);font-size:14px;resize:none'></textarea>" +
    "<div style='text-align:center;margin:12px 0'><button class='btn-primary' id='trGo'>Перевести ↓</button></div>" +
    "<div id='trOutput' style='background:var(--hover);border:1px solid var(--border);border-radius:12px;padding:16px;min-height:90px;font-size:14px;line-height:1.6'>Перевод появится здесь...</div>" +
    "<div style='font-size:12px;color:var(--text2);margin-top:12px'>Словарь: " + Object.keys(TRANSLATE_DB).length + " слов. Неизвестные слова остаются как есть.</div>" +
    "</div></div>"
  );
};
AppInits.translator = function (el) {
  el.querySelector("#trGo").onclick = () => {
    const v = el.querySelector("#trInput").value.trim().toLowerCase();
    if (!v) return;
    const words = v.split(/\s+/);
    const translated = words.map((w) => TRANSLATE_DB[w] || w).join(" ");
    el.querySelector("#trOutput").textContent = translated;
    toast("🌐", "Переведено", translated.slice(0, 60));
  };
};

/* ---------- Конвертер единиц ---------- */
AppRenderers.converter = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🔄 Конвертер</span></div>" +
    "<div class='content'>" +
    "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px'>" +
    "<input type='number' id='convVal' value='100' style='width:110px;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--hover);font-size:14px'>" +
    "<select id='convFrom' style='padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--hover);font-size:13.5px'>" +
    "<option value='km'>км</option><option value='m'>м</option><option value='cm'>см</option><option value='kg'>кг</option><option value='g'>г</option><option value='c'>°C</option><option value='f'>°F</option>" +
    "</select><span style='align-self:center'>→</span>" +
    "<select id='convTo' style='padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--hover);font-size:13.5px'>" +
    "<option value='m'>м</option><option value='km'>км</option><option value='cm'>см</option><option value='g'>г</option><option value='kg'>кг</option><option value='f'>°F</option><option value='c'>°C</option>" +
    "</select><button class='btn-primary' id='convGo' style='padding:10px 22px'>=</button></div>" +
    "<div id='convOut' style='background:var(--hover);border:1px solid var(--border);border-radius:12px;padding:18px;font-size:18px;text-align:center'>Результат</div>" +
    "<div style='font-size:12.5px;color:var(--text2);margin-top:14px;line-height:1.7'>Поддерживаются: длина (км, м, см), масса (кг, г), температура (°C, °F).</div>" +
    "</div></div>"
  );
};
AppInits.converter = function (el) {
  function convert() {
    const v = parseFloat(el.querySelector("#convVal").value);
    const from = el.querySelector("#convFrom").value;
    const to = el.querySelector("#convTo").value;
    if (isNaN(v)) {
      el.querySelector("#convOut").textContent = "Введите число";
      return;
    }
    let base;
    if (["km", "m", "cm"].includes(from)) base = from === "km" ? v * 1000 : from === "m" ? v : v / 100;
    else if (["kg", "g"].includes(from)) base = from === "kg" ? v * 1000 : v;
    else base = from === "c" ? v : (v - 32) * 5 / 9;
    let res;
    if (["km", "m", "cm"].includes(to)) res = to === "km" ? base / 1000 : to === "m" ? base : base * 100;
    else if (["kg", "g"].includes(to)) res = to === "kg" ? base / 1000 : base;
    else res = to === "c" ? base : base * 9 / 5 + 32;
    el.querySelector("#convOut").textContent = v + " " + from + " = " + (Math.round(res * 10000) / 10000) + " " + to;
  }
  el.querySelector("#convGo").onclick = convert;
  convert();
};

/* ---------- Генератор паролей ---------- */
AppRenderers.passgen = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🔑 Генератор паролей</span></div>" +
    "<div class='content'>" +
    "<div style='display:flex;gap:8px;align-items:center;margin-bottom:14px'><span>Длина:</span><input type='range' id='pgLen' min='6' max='32' value='14' style='flex:1;accent-color:var(--accent)'><b id='pgLenVal'>14</b></div>" +
    "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px'>" +
    "<label style='font-size:13px'><input type='checkbox' id='pgUpper' checked> A-Z</label>" +
    "<label style='font-size:13px'><input type='checkbox' id='pgLower' checked> a-z</label>" +
    "<label style='font-size:13px'><input type='checkbox' id='pgDigits' checked> 0-9</label>" +
    "<label style='font-size:13px'><input type='checkbox' id='pgSym'> !@#$</label></div>" +
    "<div id='pgOut' style='background:var(--hover);border:1px solid var(--border);border-radius:12px;padding:16px;font-family:var(--font-mono);font-size:16px;word-break:break-all;text-align:center;min-height:60px'>Нажмите «Сгенерировать»</div>" +
    "<div style='display:flex;gap:8px;margin-top:14px'><button class='btn-primary' id='pgGen' style='flex:1'>🎲 Сгенерировать</button><button class='btn-ghost' id='pgCopy'>📋 Копировать</button></div>" +
    "<div style='font-size:12.5px;color:var(--text2);margin-top:12px'>Надёжный пароль: 14+ символов, разные типы символов, не использовать слова.</div>" +
    "</div></div>"
  );
};
AppInits.passgen = function (el) {
  const out = el.querySelector("#pgOut");
  el.querySelector("#pgLen").addEventListener("input", (e) => (el.querySelector("#pgLenVal").textContent = e.target.value));
  function gen() {
    let chars = "";
    if (el.querySelector("#pgLower").checked) chars += "abcdefghijklmnopqrstuvwxyz";
    if (el.querySelector("#pgUpper").checked) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (el.querySelector("#pgDigits").checked) chars += "0123456789";
    if (el.querySelector("#pgSym").checked) chars += "!@#$%^&*";
    if (!chars) chars = "abcdefghijklmnopqrstuvwxyz";
    const len = +el.querySelector("#pgLen").value;
    let s = "";
    for (let i = 0; i < len; i++) s += chars[randInt(0, chars.length - 1)];
    out.textContent = s;
  }
  el.querySelector("#pgGen").onclick = gen;
  el.querySelector("#pgCopy").onclick = () => {
    if (out.textContent && out.textContent !== "Нажмите «Сгенерировать»") {
      navigator.clipboard && navigator.clipboard.writeText(out.textContent);
      toast("📋", "Скопировано", "Пароль в буфере обмена");
    }
  };
  gen();
};

/* ---------- Помидор (Pomodoro) ---------- */
AppRenderers.pomodoro = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🍅 Помидор</span><span style='font-size:12px;color:var(--text2)'>Техника Pomodoro</span></div>" +
    "<div class='content' style='display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px'>" +
    "<div class='stopwatch' id='pomTime' style='font-size:64px'>25:00</div>" +
    "<div style='display:flex;gap:8px'><button class='btn-primary' id='pomStart'>▶ Старт</button><button class='btn-ghost' id='pomReset'>↺ Сброс</button></div>" +
    "<div style='display:flex;gap:6px'><button class='btn-ghost' data-min='25'>25 мин</button><button class='btn-ghost' data-min='15'>15 мин</button><button class='btn-ghost' data-min='5'>5 мин</button><button class='btn-ghost' data-min='1'>1 мин</button></div>" +
    "<div style='font-size:13px;color:var(--text2)'>Циклов завершено: <b id='pomCount'>0</b></div>" +
    "</div></div>"
  );
};
AppInits.pomodoro = function (el) {
  let total = 25 * 60,
    left = total,
    running = false,
    iv = null,
    count = 0;
  const timeEl = el.querySelector("#pomTime");
  function fmt() {
    timeEl.textContent = pad2(Math.floor(left / 60)) + ":" + pad2(left % 60);
  }
  function tick() {
    left--;
    fmt();
    if (left <= 0) {
      clearInterval(iv);
      running = false;
      el.querySelector("#pomStart").textContent = "▶ Старт";
      count++;
      el.querySelector("#pomCount").textContent = count;
      toast("🍅", "Помидор завершён!", "Сделайте перерыв 5 минут");
      Sound.win();
      left = total;
      fmt();
    }
  }
  el.querySelector("#pomStart").onclick = (e) => {
    running = !running;
    e.target.textContent = running ? "⏸ Пауза" : "▶ Старт";
    if (running) iv = setInterval(tick, 1000);
    else clearInterval(iv);
  };
  el.querySelector("#pomReset").onclick = () => {
    clearInterval(iv);
    running = false;
    left = total;
    fmt();
    el.querySelector("#pomStart").textContent = "▶ Старт";
  };
  el.querySelectorAll("[data-min]").forEach((b) =>
    (b.onclick = () => {
      total = +b.dataset.min * 60;
      left = total;
      fmt();
    })
  );
  fmt();
  state.windows.pomodoro._cleanup = () => clearInterval(iv);
};

/* ---------- Будильник ---------- */
AppRenderers.alarm = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>⏰ Будильник</span></div>" +
    "<div class='content'>" +
    "<div style='display:flex;gap:8px;align-items:center;margin-bottom:16px'><input type='time' id='alarmTime' value='08:00' style='padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--hover);font-size:15px;color:var(--text)'><button class='btn-primary' id='alarmAdd'>+ Добавить</button></div>" +
    "<div id='alarmList'></div>" +
    "</div></div>"
  );
};
AppInits.alarm = function (el) {
  const alarms = [{ time: "08:00", label: "Подъём", on: true }];
  const list = el.querySelector("#alarmList");
  function render() {
    list.innerHTML = alarms.length
      ? alarms
          .map((a, i) => "<div class='listrow' data-i='" + i + "'><span class='ic'>⏰</span><div><div class='nm' style='font-size:20px;font-weight:300'>" + a.time + "</div><div style='font-size:12px;color:var(--text2)'>" + esc(a.label) + "</div></div><span class='toggle " + (a.on ? "on" : "") + "' style='margin-left:auto'></span></div>")
          .join("")
      : "<div class='empty'><div class='ic'>⏰</div><p>Будильников нет</p></div>";
    list.querySelectorAll(".listrow").forEach((r) =>
      (r.onclick = (e) => {
        const i = +r.dataset.i;
        if (e.target.classList.contains("toggle")) {
          alarms[i].on = !alarms[i].on;
          render();
        } else {
          alarms.splice(i, 1);
          render();
          toast("⏰", "Удалено", "Будильник удалён");
        }
      })
    );
  }
  el.querySelector("#alarmAdd").onclick = () => {
    const t = el.querySelector("#alarmTime").value;
    if (!t) return;
    alarms.push({ time: t, label: "Будильник", on: true });
    render();
    toast("⏰", "Добавлено", "Будильник на " + t);
  };
  render();
};

/* ---------- Новости ---------- */
const NEWS = [
  { t: "Windows 12 представлен официально", s: "Microsoft анонсировала новую ОС с ИИ и стеклянным дизайном.", time: "Сегодня, 09:00", ic: "💻" },
  { t: "Copilot стал умнее", s: "Ассистент теперь отвечает на русском и помогает с задачами.", time: "Сегодня, 08:30", ic: "✨" },
  { t: "Производительность выросла на 40%", s: "Новая архитектура ядра ускоряет запуск приложений.", time: "Вчера, 18:00", ic: "⚡" },
  { t: "EXE-лаунчер уже доступен", s: "Теперь Windows 12 можно запустить одним файлом.", time: "Вчера, 12:00", ic: "💿" },
  { t: "6 игр в комплекте", s: "Змейка, Сапёр, Тетрис, 2048, Пары и Крестики-нолики.", time: "Понедельник", ic: "🎮" },
  { t: "30+ приложений", s: "Проводник, Edge, Paint, Терминал, Редактор кода и другие.", time: "Понедельник", ic: "📦" },
];
AppRenderers.news = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>📰 Новости</span><span style='font-size:12px;color:var(--text2)'>Лента Windows 12</span></div>" +
    "<div class='content'>" +
    NEWS.map((n) => "<div class='listrow' style='align-items:flex-start'><span class='ic'>" + n.ic + "</span><div style='flex:1'><div class='nm'><b>" + n.t + "</b></div><div style='font-size:12.5px;color:var(--text2);margin-top:2px'>" + n.s + "</div><div style='font-size:11px;color:var(--text3);margin-top:4px'>" + n.time + "</div></div></div>").join("") +
    "</div></div>"
  );
};

/* ---------- Конвертер валют ---------- */
const RATES = { RUB: 1, USD: 0.011, EUR: 0.010, CNY: 0.079, GBP: 0.0087, KZT: 5.4 };
AppRenderers.currency = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>💱 Валюты</span><span style='font-size:12px;color:var(--text2)'>Курсы ЦБ (демо)</span></div>" +
    "<div class='content'>" +
    "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px'>" +
    "<input type='number' id='curVal' value='1000' style='width:110px;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--hover);font-size:14px'>" +
    "<select id='curFrom' style='padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--hover);font-size:13.5px'>" +
    Object.keys(RATES).map((c) => "<option value='" + c + "'>" + c + "</option>").join("") +
    "</select><span style='align-self:center'>→</span>" +
    "<select id='curTo' style='padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--hover);font-size:13.5px'>" +
    Object.keys(RATES).map((c) => "<option value='" + c + "'" + (c === "USD" ? " selected" : "") + ">" + c + "</option>").join("") +
    "</select><button class='btn-primary' id='curGo' style='padding:10px 22px'>=</button></div>" +
    "<div id='curOut' style='background:var(--hover);border:1px solid var(--border);border-radius:12px;padding:18px;font-size:18px;text-align:center'>Результат</div>" +
    "<div style='font-size:12.5px;color:var(--text2);margin-top:14px'>1 USD ≈ 90 RUB · 1 EUR ≈ 98 RUB · 1 CNY ≈ 12.6 RUB</div>" +
    "</div></div>"
  );
};
AppInits.currency = function (el) {
  function convert() {
    const v = parseFloat(el.querySelector("#curVal").value);
    const from = el.querySelector("#curFrom").value;
    const to = el.querySelector("#curTo").value;
    if (isNaN(v)) {
      el.querySelector("#curOut").textContent = "Введите число";
      return;
    }
    const rub = v / RATES[from];
    const res = rub * RATES[to];
    el.querySelector("#curOut").textContent = v + " " + from + " = " + (Math.round(res * 100) / 100) + " " + to;
  }
  el.querySelector("#curGo").onclick = convert;
  convert();
};
