/* ============================================================
   WINDOWS 12 — SYSTEM-TOOLS.JS
   Системные инструменты: Службы, Брандмауэр, Антивирус,
   Дефрагментатор, Резервное копирование, Планировщик,
   Журнал событий, Производительность, Активация, Утилиты.
   ============================================================ */

/* ---------- Службы ---------- */
const SERVICES = [
  { n: "WinCore Service", s: "Работает", t: "Автоматически", ic: "⚙️" },
  { n: "FluentShell", s: "Работает", t: "Автоматически", ic: "🪟" },
  { n: "Windows Defender", s: "Работает", t: "Автоматически", ic: "🛡️" },
  { n: "Служба печати", s: "Остановлена", t: "Вручную", ic: "🖨️" },
  { n: "Bluetooth", s: "Работает", t: "Вручную", ic: "🔵" },
  { n: "Wi-Fi", s: "Работает", t: "Автоматически", ic: "📶" },
  { n: "Обновление Windows", s: "Работает", t: "Автоматически", ic: "🔄" },
  { n: "Copilot Service", s: "Работает", t: "Автоматически", ic: "✨" },
  { n: "Служба звука", s: "Работает", t: "Автоматически", ic: "🔊" },
  { n: "Служба резервного копирования", s: "Остановлена", t: "Вручную", ic: "💾" },
];
AppRenderers.services = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>⚙️ Службы</span><span style='font-size:12px;color:var(--text2)'>" + SERVICES.length + " служб</span></div>" +
    "<div class='content'>" +
    SERVICES.map((s) => "<div class='listrow' data-n='" + s.n + "'><span class='ic'>" + s.ic + "</span><div style='flex:1'><div class='nm'>" + s.n + "</div><div style='font-size:12px;color:var(--text2)'>" + s.s + " · " + s.t + "</div></div><span class='sz'>" + (s.s === "Работает" ? "🟢" : "⚪") + "</span></div>").join("") +
    "</div></div>"
  );
};
AppInits.services = function (el) {
  el.querySelectorAll(".listrow").forEach((r) =>
    (r.onclick = () => toast("⚙️", r.dataset.n, "Управление службой (демо)"))
  );
};

/* ---------- Брандмауэр ---------- */
AppRenderers.firewall = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🧱 Брандмауэр</span></div>" +
    "<div class='content'>" +
    "<div style='background:var(--hover);border-radius:14px;padding:18px;margin-bottom:14px;display:flex;align-items:center;gap:14px'><span style='font-size:36px'>🛡️</span><div><div style='font-size:16px;font-weight:600'>Брандмауэр Windows включён</div><div style='font-size:13px;color:var(--text2)'>Все входящие подключения проверяются</div></div><span class='toggle on' id='fwToggle' style='margin-left:auto'></span></div>" +
    "<div style='font-size:13px;font-weight:600;margin-bottom:8px'>Правила</div>" +
    "<div class='listrow'><span class='ic'>🌐</span><span class='nm'>Edge — разрешено</span><span class='sz'>Входящие</span></div>" +
    "<div class='listrow'><span class='ic'>📁</span><span class='nm'>Общий доступ к файлам — запрещено</span><span class='sz'>Входящие</span></div>" +
    "<div class='listrow'><span class='ic'>🎮</span><span class='nm'>Игры — разрешено</span><span class='sz'>Входящие</span></div>" +
    "<div class='listrow'><span class='ic'>🔌</span><span class='nm'>Удалённый рабочий стол — запрещено</span><span class='sz'>Входящие</span></div>" +
    "</div></div>"
  );
};
AppInits.firewall = function (el) {
  el.querySelector("#fwToggle").onclick = (e) => {
    e.target.classList.toggle("on");
    toast("🧱", "Брандмауэр", e.target.classList.contains("on") ? "Включён" : "Выключен");
  };
};

/* ---------- Антивирус ---------- */
AppRenderers.antivirus = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🛡️ Защита Windows</span></div>" +
    "<div class='content'>" +
    "<div style='text-align:center;padding:20px'><div style='font-size:56px'>🛡️</div><div style='font-size:18px;font-weight:600;margin:8px 0'>Защита активна</div><div style='font-size:13px;color:var(--text2)'>Последняя проверка: сегодня, " + fmtTime() + "</div></div>" +
    "<div class='clean-bar'><i id='avFill'></i></div>" +
    "<div style='display:flex;gap:8px;justify-content:center'><button class='btn-primary' id='avScan'>🔍 Полная проверка</button><button class='btn-ghost' id='avQuick'>⚡ Быстрая проверка</button></div>" +
    "<div id='avMsg' style='text-align:center;font-size:13px;color:var(--text2);margin-top:14px'></div>" +
    "</div></div>"
  );
};
AppInits.antivirus = function (el) {
  function scan(label) {
    const fill = el.querySelector("#avFill");
    const msg = el.querySelector("#avMsg");
    let p = 0;
    msg.textContent = label + "...";
    const iv = setInterval(() => {
      p += 8;
      fill.style.width = p + "%";
      if (p >= 100) {
        clearInterval(iv);
        msg.textContent = "✓ Угроз не обнаружено";
        toast("🛡️", "Проверка завершена", "Угроз не обнаружено");
        Sound.success();
      }
    }, 120);
  }
  el.querySelector("#avScan").onclick = () => scan("Полная проверка");
  el.querySelector("#avQuick").onclick = () => scan("Быстрая проверка");
};

/* ---------- Дефрагментатор ---------- */
AppRenderers.defrag = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>💿 Дефрагментатор</span></div>" +
    "<div class='content'>" +
    "<div class='clean-item'><span class='ic'>💾</span><div><div class='nm'>Диск C: (Windows)</div><div class='sz'>Фрагментация: 12% · SSD 256 ГБ</div></div><span class='sz' style='margin-left:auto'>SSD</span></div>" +
    "<div class='clean-item'><span class='ic'>💿</span><div><div class='nm'>Диск D: (Данные)</div><div class='sz'>Фрагментация: 5% · HDD 1 ТБ</div></div><span class='sz' style='margin-left:auto'>HDD</span></div>" +
    "<div class='clean-bar'><i id='defFill'></i></div>" +
    "<div style='display:flex;gap:8px;align-items:center'><button class='btn-primary' id='defGo'>Оптимизировать</button><span id='defMsg' style='font-size:13px;color:var(--text2)'></span></div>" +
    "<div style='font-size:12.5px;color:var(--text2);margin-top:14px;line-height:1.7'>SSD оптимизируются командой TRIM, HDD — дефрагментацией. Оптимизация рекомендуется раз в месяц.</div>" +
    "</div></div>"
  );
};
AppInits.defrag = function (el) {
  el.querySelector("#defGo").onclick = () => {
    const fill = el.querySelector("#defFill");
    const msg = el.querySelector("#defMsg");
    let p = 0;
    const iv = setInterval(() => {
      p += 6;
      fill.style.width = p + "%";
      if (p >= 100) {
        clearInterval(iv);
        msg.textContent = "✓ Оптимизация завершена";
        toast("💿", "Оптимизация", "Диски оптимизированы");
        Sound.success();
      }
    }, 140);
  };
};

/* ---------- Резервное копирование ---------- */
AppRenderers.backup = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>💾 Резервное копирование</span></div>" +
    "<div class='content'>" +
    "<div style='background:var(--hover);border-radius:14px;padding:18px;margin-bottom:14px'><div style='font-size:15px;font-weight:600'>Последняя копия: сегодня, " + fmtTime() + "</div><div style='font-size:13px;color:var(--text2);margin-top:4px'>Размер: 42 ГБ · Место: Диск D:</div></div>" +
    "<div style='display:flex;gap:8px;margin-bottom:14px'><button class='btn-primary' id='bkNow'>Создать копию сейчас</button><button class='btn-ghost' id='bkRestore'>Восстановить</button></div>" +
    "<div class='clean-bar'><i id='bkFill'></i></div>" +
    "<div id='bkMsg' style='font-size:13px;color:var(--text2)'></div>" +
    "</div></div>"
  );
};
AppInits.backup = function (el) {
  el.querySelector("#bkNow").onclick = () => {
    const fill = el.querySelector("#bkFill");
    const msg = el.querySelector("#bkMsg");
    let p = 0;
    const iv = setInterval(() => {
      p += 5;
      fill.style.width = p + "%";
      if (p >= 100) {
        clearInterval(iv);
        msg.textContent = "✓ Копия создана";
        toast("💾", "Резервная копия", "Копия создана успешно");
        Sound.success();
      }
    }, 130);
  };
  el.querySelector("#bkRestore").onclick = () => toast("💾", "Восстановление", "Выберите точку восстановления (демо)");
};

/* ---------- Планировщик ---------- */
const TASKS = [
  { n: "Обновление Windows", t: "Ежедневно, 03:00", s: "Готово" },
  { n: "Проверка антивируса", t: "Еженедельно, Пн 09:00", s: "Готово" },
  { n: "Очистка диска", t: "Ежемесячно, 1-е число", s: "Запланировано" },
  { n: "Резервное копирование", t: "Ежедневно, 22:00", s: "Запланировано" },
  { n: "Дефрагментация", t: "Ежемесячно, 15-е число", s: "Запланировано" },
];
AppRenderers.scheduler = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🗓️ Планировщик заданий</span></div>" +
    "<div class='content'>" +
    TASKS.map((t) => "<div class='listrow'><span class='ic'>🗓️</span><div style='flex:1'><div class='nm'>" + t.n + "</div><div style='font-size:12px;color:var(--text2)'>" + t.t + "</div></div><span class='sz'>" + t.s + "</span></div>").join("") +
    "</div></div>"
  );
};

/* ---------- Журнал событий ---------- */
const EVENTS = [
  { ic: "✅", t: "Система загружена", time: "Сегодня, " + fmtTime() },
  { ic: "🔄", t: "Обновление Windows установлено", time: "Сегодня, 08:00" },
  { ic: "🛡️", t: "Проверка антивируса завершена", time: "Сегодня, 07:30" },
  { ic: "📶", t: "Подключение к Wi-Fi HomeNet", time: "Сегодня, 07:15" },
  { ic: "⚠️", t: "Диск C: почти заполнен (42%)", time: "Вчера, 20:00" },
  { ic: "💾", t: "Резервная копия создана", time: "Вчера, 22:00" },
  { ic: "🔋", t: "Батарея: 87%", time: "Вчера, 18:00" },
  { ic: "🎮", t: "Запуск игры Тетрис", time: "Вчера, 17:00" },
];
AppRenderers.events = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>📜 Журнал событий</span><span style='font-size:12px;color:var(--text2)'>" + EVENTS.length + " событий</span></div>" +
    "<div class='content'>" +
    EVENTS.map((e) => "<div class='listrow'><span class='ic'>" + e.ic + "</span><span class='nm'>" + e.t + "</span><span class='sz'>" + e.time + "</span></div>").join("") +
    "</div></div>"
  );
};

/* ---------- Производительность ---------- */
AppRenderers.performance = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>⚡ Производительность</span></div>" +
    "<div class='content'>" +
    "<div class='spec'><span class='k'>ЦПУ</span><span class='v' id='perfCpu'>—</span></div>" +
    "<div class='spec'><span class='k'>Память</span><span class='v' id='perfMem'>—</span></div>" +
    "<div class='spec'><span class='k'>Диск</span><span class='v' id='perfDisk'>—</span></div>" +
    "<div class='spec'><span class='k'>Сеть</span><span class='v' id='perfNet'>—</span></div>" +
    "<div class='spec'><span class='k'>Время работы</span><span class='v'>" + uptime() + "</span></div>" +
    "<div class='spec'><span class='k'>Процессов</span><span class='v'>" + (Object.keys(state.windows).length + 42) + "</span></div>" +
    "<button class='btn-primary' id='perfRefresh' style='margin-top:16px'>↻ Обновить</button>" +
    "</div></div>"
  );
};
AppInits.performance = function (el) {
  function upd() {
    el.querySelector("#perfCpu").textContent = randInt(8, 35) + "% · WebCPU x64";
    el.querySelector("#perfMem").textContent = randInt(35, 55) + "% · 16 ГБ";
    el.querySelector("#perfDisk").textContent = randInt(2, 15) + "% · SSD 256 ГБ";
    el.querySelector("#perfNet").textContent = randInt(5, 40) + " Мбит/с · Wi-Fi";
  }
  upd();
  el.querySelector("#perfRefresh").onclick = upd;
};

/* ---------- Активация ---------- */
AppRenderers.activation = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🔑 Активация</span></div>" +
    "<div class='content' style='text-align:center;padding-top:30px'>" +
    "<div style='font-size:56px'>✅</div>" +
    "<div style='font-size:18px;font-weight:600;margin:10px 0'>Windows активирована</div>" +
    "<div style='font-size:13px;color:var(--text2);line-height:1.7'>Издание: Windows 12 Pro<br>Ключ: •••••-•••••-•••••-•••••-Win12<br>Лицензия: Цифровая</div>" +
    "<button class='btn-ghost' id='actChange' style='margin-top:18px'>Изменить ключ продукта</button>" +
    "</div></div>"
  );
};
AppInits.activation = function (el) {
  el.querySelector("#actChange").onclick = () => toast("🔑", "Активация", "Введите новый ключ (демо)");
};

/* ---------- Утилиты (сводка) ---------- */
AppRenderers.utilities = function () {
  const tools = [
    ["services", "⚙️", "Службы"],
    ["firewall", "🧱", "Брандмауэр"],
    ["antivirus", "🛡️", "Защита Windows"],
    ["defrag", "💿", "Дефрагментатор"],
    ["backup", "💾", "Резервное копирование"],
    ["scheduler", "🗓️", "Планировщик"],
    ["events", "📜", "Журнал событий"],
    ["performance", "⚡", "Производительность"],
    ["activation", "🔑", "Активация"],
    ["registry", "🗂️", "Редактор реестра"],
    ["devices", "🔌", "Диспетчер устройств"],
    ["cleanup", "🧹", "Очистка диска"],
  ];
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🛠️ Утилиты</span><span style='font-size:12px;color:var(--text2)'>Системные инструменты</span></div>" +
    "<div class='content'><div class='store-grid'>" +
    tools.map((t) => "<div class='store-card' data-app='" + t[0] + "'><div class='ic'>" + t[1] + "</div><h4>" + t[2] + "</h4><p>Системный инструмент</p><button class='get'>Открыть</button></div>").join("") +
    "</div></div></div>"
  );
};
AppInits.utilities = function (el) {
  el.querySelectorAll(".store-card").forEach((c) =>
    (c.onclick = () => openApp(c.dataset.app))
  );
};
