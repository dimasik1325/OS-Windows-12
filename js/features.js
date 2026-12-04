/* ============================================================
   WINDOWS 12 — FEATURES.JS
   Дополнительные возможности системы: буфер обмена,
   запись экрана, голосовой ассистент, фокус-сессии,
   менеджер виджетов, расширенный текстовый редактор,
   просмотр изображений, диктофон, калькулятор истории.
   ============================================================ */

/* ---------- Буфер обмена (история) ---------- */
const ClipboardHistory = {
  items: [],
  max: 20,
  push(text) {
    if (!text) return;
    this.items.unshift({ text, time: fmtTimeSec() });
    if (this.items.length > this.max) this.items.pop();
  },
  clear() {
    this.items = [];
  },
};
AppRenderers.clipboard = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>📋 Буфер обмена</span><span style='font-size:12px;color:var(--text2)'>Win+V · История</span><button class='btn-ghost' id='clipClear' style='margin-left:auto;padding:7px 16px;font-size:12.5px'>Очистить</button></div>" +
    "<div class='content' id='clipList'></div>" +
    "</div>"
  );
};
AppInits.clipboard = function (el) {
  const list = el.querySelector("#clipList");
  function render() {
    list.innerHTML = ClipboardHistory.items.length
      ? ClipboardHistory.items
          .map((it) => "<div class='listrow' data-t='" + esc(it.text) + "'><span class='ic'>📋</span><div style='flex:1;min-width:0'><div class='nm' style='white-space:nowrap;overflow:hidden;text-overflow:ellipsis'>" + esc(it.text) + "</div><div style='font-size:11px;color:var(--text2)'>" + it.time + "</div></div><span class='sz'>Копировать</span></div>")
          .join("")
      : "<div class='empty'><div class='ic'>📋</div><p>История пуста<br>Скопируйте что-нибудь в других приложениях</p></div>";
    list.querySelectorAll(".listrow").forEach((r) =>
      (r.onclick = () => {
        navigator.clipboard && navigator.clipboard.writeText(r.dataset.t);
        toast("📋", "Скопировано", r.dataset.t.slice(0, 50));
      })
    );
  }
  el.querySelector("#clipClear").onclick = () => {
    ClipboardHistory.clear();
    render();
    toast("📋", "Очищено", "История буфера обмена удалена");
  };
  render();
};

/* ---------- Запись экрана (демо) ---------- */
AppRenderers.screenrec = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>⏺ Запись экрана</span><span style='font-size:12px;color:var(--text2)'>Демо</span></div>" +
    "<div class='content' style='display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px'>" +
    "<div id='recDot' style='width:80px;height:80px;border-radius:50%;background:var(--hover);display:flex;align-items:center;justify-content:center;font-size:36px'>⏺</div>" +
    "<div class='stopwatch' id='recTime'>00:00</div>" +
    "<div style='display:flex;gap:8px'><button class='btn-primary' id='recStart'>⏺ Начать запись</button><button class='btn-ghost' id='recStop' disabled>⏹ Остановить</button></div>" +
    "<div style='font-size:12.5px;color:var(--text2);text-align:center;line-height:1.7'>Запись экрана сохраняет видео в Видео/Записи.<br>В демо-версии запись имитируется.</div>" +
    "</div></div>"
  );
};
AppInits.screenrec = function (el) {
  let sec = 0,
    iv = null;
  const timeEl = el.querySelector("#recTime");
  const dot = el.querySelector("#recDot");
  const startBtn = el.querySelector("#recStart");
  const stopBtn = el.querySelector("#recStop");
  startBtn.onclick = () => {
    sec = 0;
    dot.style.background = "#e81123";
    dot.style.color = "#fff";
    startBtn.disabled = true;
    stopBtn.disabled = false;
    iv = setInterval(() => {
      sec++;
      timeEl.textContent = pad2(Math.floor(sec / 60)) + ":" + pad2(sec % 60);
    }, 1000);
    toast("⏺", "Запись начата", "Идёт запись экрана...");
  };
  stopBtn.onclick = () => {
    clearInterval(iv);
    dot.style.background = "var(--hover)";
    dot.style.color = "inherit";
    startBtn.disabled = false;
    stopBtn.disabled = true;
    toast("⏹", "Запись завершена", "Видео сохранено в Видео/Записи (" + timeEl.textContent + ")");
    Sound.success();
  };
  state.windows.screenrec._cleanup = () => clearInterval(iv);
};

/* ---------- Голосовой ассистент (демо) ---------- */
AppRenderers.voice = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🎤 Голосовой ассистент</span><span style='font-size:12px;color:var(--text2)'>Демо</span></div>" +
    "<div class='content' style='display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px'>" +
    "<div id='voiceBtn' style='width:90px;height:90px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2));display:flex;align-items:center;justify-content:center;font-size:40px;color:#fff;cursor:pointer;box-shadow:0 8px 30px rgba(0,0,0,.3)'>🎤</div>" +
    "<div id='voiceText' style='font-size:15px;text-align:center;min-height:24px'>Нажмите на микрофон и скажите команду</div>" +
    "<div style='display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:420px'>" +
    "<button class='btn-ghost' data-cmd='открой калькулятор'>«Открой калькулятор»</button>" +
    "<button class='btn-ghost' data-cmd='открой тетрис'>«Открой тетрис»</button>" +
    "<button class='btn-ghost' data-cmd='какая погода'>«Какая погода?»</button>" +
    "<button class='btn-ghost' data-cmd='что ты умеешь'>«Что ты умеешь?»</button>" +
    "</div></div></div>"
  );
};
AppInits.voice = function (el) {
  const txt = el.querySelector("#voiceText");
  function handle(cmd) {
    txt.textContent = "Вы сказали: «" + cmd + "»";
    const reply = copilotReply(cmd);
    setTimeout(() => {
      txt.innerHTML = reply;
      if (cmd.includes("открой")) {
        const id = Object.keys(APPS).find((k) => cmd.includes(APPS[k].name.toLowerCase().split(" ")[0].toLowerCase()) || cmd.includes(k));
        if (id) setTimeout(() => openApp(id), 800);
      }
    }, 600);
  }
  el.querySelector("#voiceBtn").onclick = () => {
    txt.textContent = "🎧 Слушаю... (демо: выберите команду ниже)";
    Sound.beep(880, 0.1, "sine", 0.08);
  };
  el.querySelectorAll("[data-cmd]").forEach((b) => (b.onclick = () => handle(b.dataset.cmd)));
};

/* ---------- Фокус-сессии ---------- */
AppRenderers.focus = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🎯 Фокус</span><span style='font-size:12px;color:var(--text2)'>Концентрация</span></div>" +
    "<div class='content' style='display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px'>" +
    "<div class='stopwatch' id='focusTime' style='font-size:56px'>25:00</div>" +
    "<div style='display:flex;gap:8px'><button class='btn-primary' id='focusStart'>▶ Начать сессию</button><button class='btn-ghost' id='focusReset'>↺ Сброс</button></div>" +
    "<div style='display:flex;gap:6px'><button class='btn-ghost' data-min='25'>25 мин</button><button class='btn-ghost' data-min='50'>50 мин</button><button class='btn-ghost' data-min='90'>90 мин</button></div>" +
    "<div style='font-size:13px;color:var(--text2)'>Во время сессии уведомления отключаются.</div>" +
    "</div></div>"
  );
};
AppInits.focus = function (el) {
  let total = 25 * 60,
    left = total,
    iv = null;
  const timeEl = el.querySelector("#focusTime");
  function fmt() {
    timeEl.textContent = pad2(Math.floor(left / 60)) + ":" + pad2(left % 60);
  }
  el.querySelector("#focusStart").onclick = (e) => {
    if (iv) {
      clearInterval(iv);
      iv = null;
      e.target.textContent = "▶ Продолжить";
      return;
    }
    e.target.textContent = "⏸ Пауза";
    iv = setInterval(() => {
      left--;
      fmt();
      if (left <= 0) {
        clearInterval(iv);
        iv = null;
        e.target.textContent = "▶ Начать сессию";
        left = total;
        fmt();
        toast("🎯", "Сессия завершена!", "Отличная работа!");
        Sound.win();
      }
    }, 1000);
  };
  el.querySelector("#focusReset").onclick = () => {
    clearInterval(iv);
    iv = null;
    left = total;
    fmt();
    el.querySelector("#focusStart").textContent = "▶ Начать сессию";
  };
  el.querySelectorAll("[data-min]").forEach((b) =>
    (b.onclick = () => {
      total = +b.dataset.min * 60;
      left = total;
      fmt();
    })
  );
  fmt();
  state.windows.focus._cleanup = () => clearInterval(iv);
};

/* ---------- Менеджер виджетов ---------- */
AppRenderers.widgets = function () {
  const items = [
    ["⛅", "Погода", "Включено"],
    ["📰", "Новости", "Включено"],
    ["📅", "Календарь", "Включено"],
    ["✅", "Задачи", "Включено"],
    ["🎵", "Музыка", "Выключено"],
    ["📈", "Акции", "Выключено"],
    ["🏃", "Фитнес", "Выключено"],
    ["🕐", "Часы", "Включено"],
  ];
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🌤️ Виджеты</span><span style='font-size:12px;color:var(--text2)'>Настройка панели</span></div>" +
    "<div class='content'>" +
    items.map((it) => "<div class='listrow'><span class='ic'>" + it[0] + "</span><div style='flex:1'><div class='nm'>" + it[1] + "</div><div style='font-size:12px;color:var(--text2)'>" + it[2] + "</div></div><span class='toggle " + (it[2] === "Включено" ? "on" : "") + "'></span></div>").join("") +
    "</div></div>"
  );
};
AppInits.widgets = function (el) {
  el.querySelectorAll(".toggle").forEach((t) =>
    (t.onclick = () => {
      t.classList.toggle("on");
      toast("🌤️", "Виджеты", t.classList.contains("on") ? "Виджет включён" : "Виджет выключен");
    })
  );
};

/* ---------- Расширенный текстовый редактор ---------- */
AppRenderers.texteditor = function () {
  return (
    "<div class='notepad'>" +
    "<div class='toolbar'>" +
    "<button class='navbtn' id='teBold' title='Жирный'>B</button>" +
    "<button class='navbtn' id='teItalic' title='Курсив'>I</button>" +
    "<button class='navbtn' id='teUnderline' title='Подчёркнутый'>U</button>" +
    "<span style='width:1px;height:22px;background:var(--border)'></span>" +
    "<button class='navbtn' id='teH1' title='Заголовок'>H1</button>" +
    "<button class='navbtn' id='teList' title='Список'>• Список</button>" +
    "<button class='navbtn' id='teQuote' title='Цитата'>❝</button>" +
    "<span style='margin-left:auto;font-size:12px;color:var(--text2)' id='teInfo'>0 слов</span>" +
    "</div>" +
    "<textarea id='teText' placeholder='Напишите текст с форматированием...' style='flex:1;border:none;resize:none;padding:20px;font-size:15px;line-height:1.7;background:transparent;color:var(--text)'></textarea>" +
    "<div class='np-bar'><button id='teSave'>💾 Сохранить</button><button id='teClear'>🗑 Очистить</button><span class='info' id='teCount'>Символов: 0</span></div>" +
    "</div>"
  );
};
AppInits.texteditor = function (el) {
  const t = el.querySelector("#teText");
  function upd() {
    const v = t.value;
    el.querySelector("#teCount").textContent = "Символов: " + v.length;
    el.querySelector("#teInfo").textContent = v.trim() ? v.trim().split(/\s+/).length + " слов" : "0 слов";
  }
  function wrap(before, after) {
    const s = t.selectionStart;
    const e = t.selectionEnd;
    const sel = t.value.slice(s, e) || "текст";
    t.value = t.value.slice(0, s) + before + sel + after + t.value.slice(e);
    t.focus();
    upd();
  }
  el.querySelector("#teBold").onclick = () => wrap("**", "**");
  el.querySelector("#teItalic").onclick = () => wrap("*", "*");
  el.querySelector("#teUnderline").onclick = () => wrap("__", "__");
  el.querySelector("#teH1").onclick = () => wrap("# ", "");
  el.querySelector("#teList").onclick = () => wrap("- ", "");
  el.querySelector("#teQuote").onclick = () => wrap("> ", "");
  t.addEventListener("input", upd);
  el.querySelector("#teSave").onclick = () => {
    ClipboardHistory.push(t.value.slice(0, 100));
    toast("💾", "Сохранено", "Текст сохранён");
    Sound.success();
  };
  el.querySelector("#teClear").onclick = () => {
    t.value = "";
    upd();
  };
  upd();
};

/* ---------- Просмотр изображений (расширенный) ---------- */
AppRenderers.imageviewer = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🖼️ Просмотр изображений</span><span style='font-size:12px;color:var(--text2)' id='ivInfo'></span>" +
    "<button class='navbtn' id='ivPrev' style='margin-left:auto'>←</button><button class='navbtn' id='ivNext'>→</button>" +
    "<button class='navbtn' id='ivZoomOut'>−</button><button class='navbtn' id='ivZoomIn'>+</button></div>" +
    "<div class='photo-viewer' id='ivStage'><img id='ivImg' style='max-width:100%;max-height:70%'><div class='pv-cap' id='ivCap'></div></div>" +
    "</div>"
  );
};
AppInits.imageviewer = function (el) {
  let idx = 0,
    zoom = 1;
  const img = el.querySelector("#ivImg");
  function show() {
    const p = PHOTOS[idx];
    img.src = p.u;
    img.style.transform = "scale(" + zoom + ")";
    el.querySelector("#ivCap").textContent = p.e + " " + p.n + " · " + (idx + 1) + "/" + PHOTOS.length;
    el.querySelector("#ivInfo").textContent = p.n;
  }
  el.querySelector("#ivPrev").onclick = () => {
    idx = (idx - 1 + PHOTOS.length) % PHOTOS.length;
    show();
  };
  el.querySelector("#ivNext").onclick = () => {
    idx = (idx + 1) % PHOTOS.length;
    show();
  };
  el.querySelector("#ivZoomIn").onclick = () => {
    zoom = Math.min(2, zoom + 0.2);
    show();
  };
  el.querySelector("#ivZoomOut").onclick = () => {
    zoom = Math.max(0.5, zoom - 0.2);
    show();
  };
  show();
};

/* ---------- Диктофон ---------- */
AppRenderers.recorder = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🎙️ Диктофон</span></div>" +
    "<div class='content' style='display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px'>" +
    "<div id='recMic' style='width:80px;height:80px;border-radius:50%;background:var(--hover);display:flex;align-items:center;justify-content:center;font-size:36px;cursor:pointer'>🎙️</div>" +
    "<div class='stopwatch' id='recMicTime'>00:00</div>" +
    "<div style='display:flex;gap:8px'><button class='btn-primary' id='recMicBtn'>⏺ Запись</button></div>" +
    "<div id='recList' style='width:100%;max-width:400px'></div>" +
    "</div></div>"
  );
};
AppInits.recorder = function (el) {
  let sec = 0,
    iv = null,
    recording = false;
  const recordings = [];
  const timeEl = el.querySelector("#recMicTime");
  const btn = el.querySelector("#recMicBtn");
  const mic = el.querySelector("#recMic");
  const list = el.querySelector("#recList");
  function render() {
    list.innerHTML = recordings.map((r) => "<div class='listrow'><span class='ic'>🎙️</span><span class='nm'>" + r + "</span><span class='sz'>▶</span></div>").join("");
  }
  btn.onclick = () => {
    if (!recording) {
      recording = true;
      sec = 0;
      btn.textContent = "⏹ Стоп";
      mic.style.background = "#e81123";
      mic.style.color = "#fff";
      iv = setInterval(() => {
        sec++;
        timeEl.textContent = pad2(Math.floor(sec / 60)) + ":" + pad2(sec % 60);
      }, 1000);
    } else {
      recording = false;
      clearInterval(iv);
      btn.textContent = "⏺ Запись";
      mic.style.background = "var(--hover)";
      mic.style.color = "inherit";
      recordings.unshift("Запись " + timeEl.textContent);
      render();
      toast("🎙️", "Записано", "Аудиозапись сохранена (" + timeEl.textContent + ")");
      Sound.success();
      sec = 0;
      timeEl.textContent = "00:00";
    }
  };
  mic.onclick = btn.onclick;
  state.windows.recorder._cleanup = () => clearInterval(iv);
};
