/* ============================================================
   WINDOWS 12 — CORE.JS · Ядро системы
   Состояние, утилиты, оконный менеджер, панель задач,
   рабочий стол, панели, загрузка, блокировка, питание,
   контекстные меню, уведомления, звук, реестр, настройки.
   ============================================================ */

/* ---------- 1. Состояние системы ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const state = {
  dark: false,
  highContrast: false,
  accent: "#0067c0",
  wallpaper: "https://picsum.photos/seed/win12a/1920/1080",
  brightness: 100,
  volume: 65,
  windows: {},
  zTop: 100,
  activeWin: null,
  fsPath: "home",
  history: [],
  histIdx: -1,
  booted: false,
  locked: true,
  soundOn: true,
  focusMode: false,
  airplane: false,
  wifi: true,
  bluetooth: true,
  nightLight: false,
  batterySaver: false,
  fontScale: 100,
  userName: "Пользователь",
  bootCount: 0,
  sessionStart: Date.now(),
};

/* Реестр рендереров и инициализаторов приложений */
const AppRenderers = {};
const AppInits = {};

/* ---------- 2. Утилиты ---------- */
function fmtTime(d = new Date()) {
  return d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
}
function fmtTimeSec(d = new Date()) {
  return d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
function fmtDate(d = new Date()) {
  return d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" });
}
function fmtDateLong(d = new Date()) {
  return d.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}
function rand(a, b) {
  return a + Math.random() * (b - a);
}
function randInt(a, b) {
  return Math.floor(rand(a, b + 1));
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function pad2(n) {
  return String(n).padStart(2, "0");
}
function fmtBytes(n) {
  if (n < 1024) return n + " Б";
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " КБ";
  if (n < 1024 * 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + " МБ";
  return (n / 1024 / 1024 / 1024).toFixed(2) + " ГБ";
}
function uptime() {
  const s = Math.floor((Date.now() - state.sessionStart) / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return h + " ч " + m + " мин";
  if (m > 0) return m + " мин " + sec + " сек";
  return sec + " сек";
}

/* ---------- 3. Звуковая подсистема (WebAudio) ---------- */
const Sound = {
  ctx: null,
  ensure() {
    if (!this.ctx) {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },
  beep(freq = 880, dur = 0.12, type = "sine", vol = 0.15) {
    if (!state.soundOn) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.value = vol * (state.volume / 100);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.stop(ctx.currentTime + dur);
  },
  click() {
    this.beep(1200, 0.05, "sine", 0.08);
  },
  open() {
    this.beep(660, 0.09, "sine", 0.1);
    setTimeout(() => this.beep(880, 0.09, "sine", 0.1), 60);
  },
  close() {
    this.beep(880, 0.08, "sine", 0.08);
    setTimeout(() => this.beep(550, 0.1, "sine", 0.08), 50);
  },
  error() {
    this.beep(220, 0.2, "sawtooth", 0.12);
  },
  success() {
    this.beep(523, 0.1, "sine", 0.12);
    setTimeout(() => this.beep(784, 0.15, "sine", 0.12), 90);
  },
  startup() {
    if (!state.soundOn) return;
    const notes = [523, 659, 784, 1047];
    notes.forEach((f, i) => setTimeout(() => this.beep(f, 0.25, "sine", 0.12), i * 110));
  },
  shutdown() {
    const notes = [1047, 784, 659, 523];
    notes.forEach((f, i) => setTimeout(() => this.beep(f, 0.25, "sine", 0.1), i * 110));
  },
  gameOver() {
    const notes = [392, 330, 262, 196];
    notes.forEach((f, i) => setTimeout(() => this.beep(f, 0.3, "triangle", 0.14), i * 160));
  },
  win() {
    const notes = [523, 659, 784, 1047, 784, 1047];
    notes.forEach((f, i) => setTimeout(() => this.beep(f, 0.22, "sine", 0.13), i * 120));
  },
};

/* ---------- 4. Уведомления (тосты) ---------- */
function toast(icon, title, sub) {
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = "<span class='ic'>" + icon + "</span><div><div class='tt'>" + esc(title) + "</div><div class='ts'>" + esc(sub || "") + "</div></div>";
  t.onclick = () => t.remove();
  $("#toasts").appendChild(t);
  setTimeout(() => {
    t.style.opacity = "0";
    t.style.transition = "opacity .4s";
    setTimeout(() => t.remove(), 400);
  }, 5200);
  addNotification(icon, title, sub);
}
function addNotification(icon, title, sub) {
  const list = $("#notifList");
  if (!list) return;
  const item = document.createElement("div");
  item.className = "notif-item";
  item.innerHTML = "<span class='ic'>" + icon + "</span><div><b>" + esc(title) + "</b><div style='color:var(--text2);font-size:12px'>" + esc(sub || "") + "</div></div>";
  list.prepend(item);
  while (list.children.length > 8) list.lastChild.remove();
}

/* ---------- 5. Применение настроек ---------- */
function applyWallpaper(url) {
  state.wallpaper = url;
  $("#desktop").style.backgroundImage = "url('" + url + "')";
  $("#lock").style.backgroundImage = "url('" + url + "')";
  try {
    REGISTRY["HKEY_CURRENT_USER"]["Software"]["Microsoft"]["Windows"]["CurrentVersion"]["Wallpaper"] = url;
  } catch (e) {}
}
function applyTheme(dark) {
  state.dark = dark;
  document.body.classList.toggle("dark", dark);
  try {
    REGISTRY["HKEY_CURRENT_USER"]["Software"]["Microsoft"]["Windows"]["CurrentVersion"]["Theme"] = dark ? "Dark" : "Light";
  } catch (e) {}
}
function applyAccent(c) {
  state.accent = c;
  document.documentElement.style.setProperty("--accent", c);
}
function applyBrightness(v) {
  state.brightness = v;
  $("#desktop").style.filter = "brightness(" + v / 100 + ")";
  const el = $("#brightVal");
  if (el) el.textContent = v + "%";
}
function applyFontScale(v) {
  state.fontScale = v;
  document.documentElement.style.fontSize = (16 * v / 100) + "px";
}
function applyHighContrast(on) {
  state.highContrast = on;
  document.body.classList.toggle("high-contrast", on);
}

/* ---------- 6. Часы и календарь ---------- */
function tickClock() {
  const n = new Date();
  const t = $("#trayTime");
  if (t) t.textContent = fmtTime(n);
  const d = $("#trayDate");
  if (d) d.textContent = fmtDate(n);
  const lt = $("#lockTime");
  if (lt) lt.textContent = fmtTime(n);
  const ld = $("#lockDate");
  if (ld) ld.textContent = fmtDateLong(n);
  const cc = $("#calClock");
  if (cc) cc.textContent = fmtTimeSec(n);
  const wd = $("#widgetDate");
  if (wd) wd.textContent = n.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" });
  const wt = $("#widgetToday");
  if (wt) wt.textContent = fmtDateLong(n) + " · " + fmtTime(n);
}
function renderCalendar() {
  const n = new Date();
  const y = n.getFullYear();
  const m = n.getMonth();
  const title = $("#calTitle");
  if (title) title.textContent = n.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
  const first = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  let h = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => "<div class='dow'>" + d + "</div>").join("");
  for (let i = first - 1; i >= 0; i--) h += "<div class='day other'>" + (prevDays - i) + "</div>";
  for (let d = 1; d <= days; d++) h += "<div class='day " + (d === n.getDate() ? "today" : "") + "'>" + d + "</div>";
  const total = first + days;
  const tail = (7 - (total % 7)) % 7;
  for (let d = 1; d <= tail; d++) h += "<div class='day other'>" + d + "</div>";
  const grid = $("#calGrid");
  if (grid) grid.innerHTML = h;
}

/* ---------- 7. Панели ---------- */
const PANELS = ["startPanel", "searchPanel", "widgetsPanel", "quickPanel", "calPanel"];
function closePanels(except) {
  PANELS.forEach((id) => {
    if (id !== except) $("#" + id).classList.remove("open");
  });
  $("#powerMenu").classList.remove("open");
}
function togglePanel(id) {
  const el = $("#" + id);
  const was = el.classList.contains("open");
  closePanels();
  el.classList.toggle("open", !was);
  if (id === "calPanel" && !was) renderCalendar();
  if (id === "searchPanel" && !was) setTimeout(() => $("#searchInput").focus(), 80);
  if (id === "startPanel" && !was) setTimeout(() => $("#startSearch").focus(), 80);
  updatePanelButtons();
  Sound.click();
}
function updatePanelButtons() {
  $("#startBtn").style.background = $("#startPanel").classList.contains("open") ? "var(--active)" : "";
  $("#searchBtn").classList.toggle("active-panel", $("#searchPanel").classList.contains("open"));
  $("#widgetsBtn").classList.toggle("active-panel", $("#widgetsPanel").classList.contains("open"));
  $("#quickBtn").style.background = $("#quickPanel").classList.contains("open") ? "var(--active)" : "";
}

/* ---------- 8. Рабочий стол: иконки ---------- */
const DESKTOP_ICONS = [
  { app: "pc", label: "Этот компьютер" },
  { app: "bin", label: "Корзина" },
  { app: "edge", label: "Microsoft Edge" },
  { app: "explorer", label: "Проводник" },
  { app: "store", label: "Магазин" },
  { app: "settings", label: "Параметры" },
  { app: "notepad", label: "Блокнот" },
  { app: "terminal", label: "Терминал" },
  { app: "snake", label: "Змейка" },
  { app: "tetris", label: "Тетрис" },
  { app: "copilot", label: "Copilot" },
  { app: "codeeditor", label: "Редактор кода" },
];
function renderDesktopIcons() {
  $("#desktopIcons").innerHTML = DESKTOP_ICONS.map(
    (d) => "<div class='dicon' data-app='" + d.app + "'><span class='ic'>" + APPS[d.app].icon + "</span><span class='lb'>" + d.label + "</span></div>"
  ).join("");
  $$("#desktopIcons .dicon").forEach((el) => {
    el.addEventListener("click", () => {
      $$("#desktopIcons .dicon").forEach((x) => x.classList.remove("selected"));
      el.classList.add("selected");
    });
    el.addEventListener("dblclick", () => openApp(el.dataset.app));
    el.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      showCtx(e.clientX, e.clientY, [
        { icon: "🚀", label: "Открыть", fn: () => openApp(el.dataset.app) },
        { icon: "📌", label: "Закрепить на панели задач", fn: () => toast("📌", "Закреплено", "Приложение добавлено на панель задач") },
        { icon: "ℹ️", label: "Свойства", fn: () => openApp("about") },
      ]);
    });
  });
}

/* ---------- 9. Панель задач ---------- */
function renderTaskbar() {
  const wrap = $("#taskApps");
  wrap.innerHTML = "";
  const ids = [...new Set([...PINNED.slice(0, 6), ...Object.keys(state.windows)])];
  ids.forEach((id) => {
    const b = document.createElement("button");
    b.className = "tbtn" + (state.windows[id] ? " running" : "") + (state.activeWin === id ? " focused-win" : "");
    b.innerHTML = APPS[id].icon + "<span class='dot'></span>";
    b.title = APPS[id].name;
    b.onclick = (e) => {
      e.stopPropagation();
      toggleTaskbarApp(id);
    };
    b.oncontextmenu = (e) => {
      e.preventDefault();
      showCtx(e.clientX, e.clientY - 60, [
        { icon: "🚀", label: "Открыть", fn: () => openApp(id) },
        { icon: "—", label: "Свернуть", fn: () => minimizeWindow(id) },
        { icon: "▢", label: "Развернуть", fn: () => toggleMax(id) },
        { sep: true },
        { icon: "✕", label: "Закрыть", fn: () => closeWindow(id) },
      ]);
    };
    wrap.appendChild(b);
  });
}
function toggleTaskbarApp(id) {
  const w = state.windows[id];
  if (!w) {
    openApp(id);
    return;
  }
  if (state.activeWin === id) minimizeWindow(id);
  else restoreWindow(id);
}
function showTaskView() {
  const ids = Object.keys(state.windows);
  if (!ids.length) {
    toast("🗂️", "Нет открытых окон", "Откройте приложение двойным щелчком по иконке");
    return;
  }
  toast("🗂️", "Представление задач", "Открыто окон: " + ids.length + " — " + ids.map((i) => APPS[i].name).join(", "));
  ids.forEach((id) => restoreWindow(id));
}
function showDesktop() {
  Object.keys(state.windows).forEach((id) => minimizeWindow(id));
  toast("🖥️", "Рабочий стол", "Все окна свёрнуты (Win+D)");
}

/* ---------- 10. Оконный менеджер ---------- */
function openApp(id, opts = {}) {
  closePanels();
  updatePanelButtons();
  if (state.windows[id]) {
    restoreWindow(id);
    return;
  }
  const app = APPS[id];
  if (!app) return;
  const vw = innerWidth;
  const vh = innerHeight;
  const w = Math.min(app.w, vw - 24);
  const h = Math.min(app.h, vh - 90);
  const x = Math.max(8, (vw - w) / 2 + (Math.random() * 40 - 20));
  const y = Math.max(8, (vh - h) / 2 - 30 + (Math.random() * 30 - 15));
  const el = document.createElement("div");
  el.className = "window";
  el.id = "win-" + id;
  el.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px;z-index:" + ++state.zTop;
  el.innerHTML =
    "<div class='titlebar'><span class='ticon'>" + app.icon + "</span><span class='ttitle'>" + app.name + (opts.titleSuffix ? " — " + opts.titleSuffix : "") + "</span>" +
    "<div class='win-controls'>" +
    "<button class='wbtn min' title='Свернуть'>—</button>" +
    "<button class='wbtn max' title='Развернуть'>▢</button>" +
    "<button class='wbtn close' title='Закрыть'>✕</button>" +
    "</div></div>" +
    "<div class='win-body'>" + renderApp(id, opts) + "</div>" +
    "<div class='resize-h'></div>";
  $("#windows").appendChild(el);
  state.windows[id] = { el, prev: null, minimized: false, maximized: false, snapped: null };
  el.querySelector(".close").onclick = () => closeWindow(id);
  el.querySelector(".min").onclick = () => minimizeWindow(id);
  el.querySelector(".max").onclick = () => toggleMax(id);
  el.addEventListener("mousedown", () => focusWindow(id));
  makeDraggable(el, id);
  makeResizable(el, id);
  focusWindow(id);
  renderTaskbar();
  Sound.open();
  initApp(id, el, opts);
}
function renderApp(id, opts) {
  if (AppRenderers[id]) return AppRenderers[id](opts);
  return "<div class='empty'><div class='ic'>🚧</div><p>Приложение в разработке</p></div>";
}
function initApp(id, el, opts) {
  if (AppInits[id]) AppInits[id](el, opts);
}
function focusWindow(id) {
  const w = state.windows[id];
  if (!w) return;
  state.activeWin = id;
  w.el.style.zIndex = ++state.zTop;
  $$(".window").forEach((x) => x.classList.remove("focused"));
  w.el.classList.add("focused");
  renderTaskbar();
}
function closeWindow(id) {
  const w = state.windows[id];
  if (!w) return;
  if (w._cleanup) w._cleanup();
  w.el.classList.add("closing");
  setTimeout(() => w.el.remove(), 180);
  delete state.windows[id];
  if (state.activeWin === id) state.activeWin = null;
  renderTaskbar();
  Sound.close();
}
function minimizeWindow(id) {
  const w = state.windows[id];
  if (!w) return;
  w.el.classList.add("minimized");
  w.minimized = true;
  if (state.activeWin === id) state.activeWin = null;
  renderTaskbar();
}
function restoreWindow(id) {
  const w = state.windows[id];
  if (!w) return;
  w.el.classList.remove("minimized");
  w.minimized = false;
  focusWindow(id);
}
function toggleMax(id) {
  const w = state.windows[id];
  if (!w) return;
  if (!w.maximized) {
    w.prev = { l: w.el.style.left, t: w.el.style.top, w: w.el.style.width, h: w.el.style.height };
    w.el.style.left = "0";
    w.el.style.top = "0";
    w.el.style.width = "100vw";
    w.el.style.height = "100vh";
    w.el.classList.add("maximized");
    w.maximized = true;
  } else {
    Object.assign(w.el.style, { left: w.prev.l, top: w.prev.t, width: w.prev.w, height: w.prev.h });
    w.el.classList.remove("maximized");
    w.maximized = false;
  }
  focusWindow(id);
}
function snapWindow(id, side) {
  const w = state.windows[id];
  if (!w) return;
  if (!w.prev) w.prev = { l: w.el.style.left, t: w.el.style.top, w: w.el.style.width, h: w.el.style.height };
  if (side === "left") {
    w.el.style.left = "0";
    w.el.style.top = "0";
    w.el.style.width = "50vw";
    w.el.style.height = "100vh";
  } else if (side === "right") {
    w.el.style.left = "50vw";
    w.el.style.top = "0";
    w.el.style.width = "50vw";
    w.el.style.height = "100vh";
  }
  w.snapped = side;
  focusWindow(id);
  toast("🪟", "Привязка окна", side === "left" ? "Левая половина экрана" : "Правая половина экрана");
}
function makeDraggable(el, id) {
  const bar = el.querySelector(".titlebar");
  bar.addEventListener("dblclick", () => toggleMax(id));
  bar.addEventListener("mousedown", (e) => {
    if (e.target.closest(".wbtn")) return;
    const w = state.windows[id];
    if (w.maximized) return;
    const sx = e.clientX - el.offsetLeft;
    const sy = e.clientY - el.offsetTop;
    let moved = false;
    function mv(ev) {
      moved = true;
      let nx = ev.clientX - sx;
      let ny = ev.clientY - sy;
      ny = Math.max(0, Math.min(ny, innerHeight - 80));
      nx = Math.max(-el.offsetWidth + 80, Math.min(nx, innerWidth - 80));
      el.style.left = nx + "px";
      el.style.top = ny + "px";
      if (ev.clientY <= 4 && !w.maximized) toggleMax(id);
      if (ev.clientY >= innerHeight - 70 && w.maximized) toggleMax(id);
      if (ev.clientX <= 4) snapWindow(id, "left");
      if (ev.clientX >= innerWidth - 4) snapWindow(id, "right");
    }
    function up() {
      removeEventListener("mousemove", mv);
      removeEventListener("mouseup", up);
    }
    addEventListener("mousemove", mv);
    addEventListener("mouseup", up);
  });
}
function makeResizable(el, id) {
  const h = el.querySelector(".resize-h");
  h.addEventListener("mousedown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const w = state.windows[id];
    if (w.maximized) return;
    const sx = e.clientX;
    const sy = e.clientY;
    const ow = el.offsetWidth;
    const oh = el.offsetHeight;
    function mv(ev) {
      el.style.width = Math.max(320, ow + ev.clientX - sx) + "px";
      el.style.height = Math.max(200, oh + ev.clientY - sy) + "px";
    }
    function up() {
      removeEventListener("mousemove", mv);
      removeEventListener("mouseup", up);
    }
    addEventListener("mousemove", mv);
    addEventListener("mouseup", up);
  });
}

/* ---------- 11. Контекстное меню ---------- */
function showCtx(x, y, items) {
  const m = $("#ctxMenu");
  m.innerHTML = items
    .map((it, i) => (it.sep ? "<div class='sep'></div>" : "<button data-i='" + i + "'><span>" + (it.icon || "•") + "</span>" + it.label + "</button>"))
    .join("");
  m.style.left = Math.min(x, innerWidth - 260) + "px";
  m.style.top = Math.min(y, innerHeight - items.length * 42 - 20) + "px";
  m.classList.add("open");
  m.querySelectorAll("button").forEach((b) => (b.onclick = () => {
    items[+b.dataset.i].fn();
    m.classList.remove("open");
  }));
}

/* ---------- 12. Пуск / Поиск ---------- */
function renderStart(filter = "") {
  const list = PINNED.filter((id) => !filter || APPS[id].name.toLowerCase().includes(filter.toLowerCase()));
  $("#pinnedGrid").innerHTML = list.length
    ? list.map((id) => "<div class='pin' data-app='" + id + "'><span class='ic'>" + APPS[id].icon + "</span><span class='lb'>" + APPS[id].name + "</span></div>").join("")
    : "<div style='grid-column:1/-1;text-align:center;color:var(--text2);padding:16px;font-size:13px'>Ничего не найдено</div>";
  $$("#pinnedGrid .pin").forEach((p) => (p.onclick = () => openApp(p.dataset.app)));
  const rec = [
    { app: "edge", t: "Добро пожаловать в Edge", s: "Сегодня, 12:00" },
    { app: "notepad", t: "Заметки.txt", s: "Вчера, 18:42" },
    { app: "photos", t: "Горы.jpg", s: "Понедельник" },
    { app: "music", t: "Neon Nights.mp3", s: "Воскресенье" },
  ];
  $("#recList").innerHTML = rec
    .map((r) => "<div class='rec-item' data-app='" + r.app + "'><span class='ic'>" + APPS[r.app].icon + "</span><div><div class='rt'>" + r.t + "</div><div class='rs'>" + r.s + "</div></div></div>")
    .join("");
  $$("#recList .rec-item").forEach((p) => (p.onclick = () => openApp(p.dataset.app)));
}
function renderSearch(q = "") {
  const ql = q.toLowerCase();
  const apps = Object.keys(APPS).filter((id) => !q || APPS[id].name.toLowerCase().includes(ql));
  const files = Object.keys(FS).filter((id) => q && FS[id].name.toLowerCase().includes(ql)).slice(0, 6);
  let h = "";
  if (apps.length) h += "<div style='font-size:12px;color:var(--text2);font-weight:600;margin:6px 0'>Приложения</div>" + apps.map((id) => "<div class='rec-item' data-app='" + id + "'><span class='ic'>" + APPS[id].icon + "</span><div><div class='rt'>" + APPS[id].name + "</div><div class='rs'>Приложение</div></div></div>").join("");
  if (files.length) h += "<div style='font-size:12px;color:var(--text2);font-weight:600;margin:10px 0 4px'>Файлы</div>" + files.map((id) => "<div class='rec-item' data-file='" + id + "'><span class='ic'>" + FS[id].icon + "</span><div><div class='rt'>" + FS[id].name + "</div><div class='rs'>" + (FS[id].size || "Папка") + "</div></div></div>").join("");
  if (!h) h = "<div style='text-align:center;color:var(--text2);padding:20px;font-size:13px'>По запросу «" + esc(q) + "» ничего не найдено</div>";
  $("#searchResults").innerHTML = h;
  $$("#searchResults [data-app]").forEach((p) => (p.onclick = () => openApp(p.dataset.app)));
  $$("#searchResults [data-file]").forEach((p) => (p.onclick = () => {
    const f = FS[p.dataset.file];
    if (f.type === "folder") {
      openApp("explorer");
      setTimeout(() => {
        const w = state.windows.explorer;
        if (w && window.exRender) exRender(p.dataset.file);
      }, 100);
    } else if (f.name.endsWith(".txt")) {
      openApp("notepad");
      setTimeout(() => {
        const t = $("#npText");
        if (t) {
          t.value = f.content || "";
          if (window.updateNpInfo) updateNpInfo();
        }
      }, 80);
    } else toast(f.icon, f.name, "Файл найден в поиске");
  }));
}

/* ---------- 13. Быстрые параметры ---------- */
function initQuickSettings() {
  $$("#quickPanel .qbtn").forEach((b) =>
    (b.onclick = () => {
      b.classList.toggle("on");
      const on = b.classList.contains("on");
      b.querySelector(".sub").textContent = on ? "Вкл" : "Выкл";
      if (b.dataset.q === "night") {
        state.nightLight = on;
        applyTheme(on);
        toast("🌙", "Ночной свет", on ? "Тёмная тема включена" : "Светлая тема включена");
      }
      if (b.dataset.q === "wifi") {
        state.wifi = on;
        toast("📶", "Wi-Fi", on ? "Подключено к HomeNet" : "Отключено");
      }
      if (b.dataset.q === "air") {
        state.airplane = on;
        toast("✈️", "Режим полёта", on ? "Включён" : "Выключен");
      }
      if (b.dataset.q === "bt") {
        state.bluetooth = on;
        toast("🔵", "Bluetooth", on ? "Включён" : "Выключен");
      }
      if (b.dataset.q === "focus") {
        state.focusMode = on;
        toast("🎯", "Фокус", on ? "Уведомления отключены" : "Уведомления включены");
      }
      if (b.dataset.q === "save") {
        state.batterySaver = on;
        toast("🔋", "Экономия батареи", on ? "Включена" : "Выключена");
      }
      Sound.click();
    })
  );
  $("#brightRange").addEventListener("input", (e) => applyBrightness(+e.target.value));
  $("#volRange").addEventListener("input", (e) => {
    $("#volVal").textContent = e.target.value + "%";
    state.volume = +e.target.value;
  });
  $("#qScreenshot").onclick = () => toast("📸", "Снимок экрана", "Изображение сохранено в Изображения");
  $("#qSettings").onclick = () => {
    closePanels();
    openApp("settings");
  };
}

/* ---------- 14. Питание ---------- */
function doPower(mode) {
  closePanels();
  $("#powerMenu").classList.remove("open");
  const s = $("#shutdown");
  s.classList.add("show");
  $("#powerOnBtn").style.display = "none";
  if (mode === "lock") {
    $("#shutdownText").textContent = "Блокировка...";
    Sound.shutdown();
    setTimeout(() => {
      s.classList.remove("show");
      showLock();
    }, 900);
    return;
  }
  if (mode === "sleep") {
    $("#shutdownText").textContent = "Спящий режим...";
    Sound.shutdown();
    setTimeout(() => {
      s.classList.remove("show");
      showLock();
    }, 1400);
    return;
  }
  $("#shutdownText").textContent = mode === "restart" ? "Перезагрузка..." : "Завершение работы...";
  Sound.shutdown();
  setTimeout(() => {
    if (mode === "restart") {
      s.classList.remove("show");
      bootSequence(true);
    } else {
      $("#shutdownText").textContent = "Компьютер выключен";
      $("#powerOnBtn").style.display = "block";
    }
  }, 2200);
}

/* ---------- 15. Экран блокировки ---------- */
function showLock() {
  state.locked = true;
  $("#lock").classList.remove("hide");
  $("#lockClock").style.display = "block";
  $("#lockLogin").style.display = "none";
  $("#lockPass").value = "";
  $("#lockErr").textContent = "";
}
function tryUnlock() {
  const v = $("#lockPass").value;
  if (v.length < 1) {
    $("#lockErr").textContent = "Введите пароль";
    Sound.error();
    return;
  }
  state.locked = false;
  $("#lock").classList.add("hide");
  Sound.success();
  setTimeout(() => toast("👋", "С возвращением!", "Вы вошли в Windows 12"), 500);
}

/* ---------- 16. Диалог «Выполнить» ---------- */
function openRun() {
  $("#runDialog").classList.add("open");
  setTimeout(() => $("#runInput").focus(), 60);
}
function closeRun() {
  $("#runDialog").classList.remove("open");
  $("#runInput").value = "";
  $("#runHint").textContent = "Подсказка: можно ввести имя приложения или команду терминала";
}
function runCommand() {
  const v = $("#runInput").value.trim().toLowerCase();
  if (!v) return;
  const appId = Object.keys(APPS).find((id) => id === v || APPS[id].name.toLowerCase() === v || APPS[id].name.toLowerCase().includes(v));
  if (appId) {
    closeRun();
    openApp(appId);
    return;
  }
  const folder = Object.keys(PATH_NAMES).find((k) => PATH_NAMES[k].toLowerCase() === v || k === v);
  if (folder) {
    closeRun();
    openApp("explorer");
    setTimeout(() => {
      if (window.exRender) exRender(folder);
    }, 100);
    return;
  }
  if (v === "cmd" || v === "terminal" || v === "powershell") {
    closeRun();
    openApp("terminal");
    return;
  }
  $("#runHint").textContent = "❌ Не удалось найти «" + v + "». Попробуйте: notepad, calc, snake, explorer...";
  Sound.error();
}

/* ---------- 17. Загрузка системы ---------- */
function bootSequence(skipLock) {
  const boot = $("#boot");
  boot.classList.remove("hide");
  $("#desktop").classList.remove("show");
  const steps = ["Загрузка системы...", "Инициализация ядра WinCore...", "Загрузка драйверов...", "Запуск оболочки FluentShell...", "Подключение к сети...", "Готово!"];
  let i = 0;
  const fill = $("#bootBarFill");
  const txt = $("#bootText");
  fill.style.width = "0%";
  const iv = setInterval(() => {
    i++;
    fill.style.width = (i / steps.length) * 100 + "%";
    txt.textContent = steps[Math.min(i, steps.length - 1)];
    if (i >= steps.length) {
      clearInterval(iv);
      setTimeout(() => {
        boot.classList.add("hide");
        $("#desktop").classList.add("show");
        state.booted = true;
        state.sessionStart = Date.now();
        if (skipLock) $("#lock").classList.add("hide");
        else {
          $("#lock").classList.remove("hide");
          showLock();
        }
        Sound.startup();
        if (!bootSequence._welcomed) {
          bootSequence._welcomed = true;
          setTimeout(() => toast("🪟", "Добро пожаловать в Windows 12!", "Двойной щелчок по иконке — открыть приложение. Правый клик — меню. Win+R — выполнить."), 900);
        }
      }, 450);
    }
  }, 420);
}
function biosSequence() {
  const bios = $("#bios");
  bios.classList.remove("hide");
  $("#boot").classList.add("hide");
  $("#desktop").classList.remove("show");
  let n = 0;
  const lines = ["#biosLine1", "#biosLine2", "#biosLine3"];
  lines.forEach((id) => ($("#" + id.slice(1)).style.opacity = "0.3"));
  const iv = setInterval(() => {
    if (n < lines.length) {
      $("#" + lines[n].slice(1)).style.opacity = "1";
      n++;
    } else {
      clearInterval(iv);
      setTimeout(() => {
        bios.classList.add("hide");
        bootSequence(false);
      }, 500);
    }
  }, 450);
  const skip = () => {
    clearInterval(iv);
    bios.classList.add("hide");
    bootSequence(false);
    removeEventListener("keydown", onKey);
  };
  function onKey(e) {
    if (e.key === "Escape" || e.key === "F12") skip();
    if (e.key === "F2") {
      clearInterval(iv);
      toast("⚙️", "BIOS", "Настройки BIOS недоступны в веб-версии");
      setTimeout(() => {
        bios.classList.add("hide");
        bootSequence(false);
      }, 1200);
      removeEventListener("keydown", onKey);
    }
  }
  addEventListener("keydown", onKey);
}

/* ---------- 18. Глобальные обработчики ---------- */
function initGlobalHandlers() {
  $("#startBtn").onclick = (e) => {
    e.stopPropagation();
    togglePanel("startPanel");
  };
  $("#searchBtn").onclick = (e) => {
    e.stopPropagation();
    togglePanel("searchPanel");
  };
  $("#widgetsBtn").onclick = (e) => {
    e.stopPropagation();
    togglePanel("widgetsPanel");
  };
  $("#quickBtn").onclick = (e) => {
    e.stopPropagation();
    togglePanel("quickPanel");
    renderCalendar();
  };
  $("#taskViewBtn").onclick = (e) => {
    e.stopPropagation();
    showTaskView();
  };
  $("#copilotBtn").onclick = (e) => {
    e.stopPropagation();
    openApp("copilot");
  };
  $("#trayOverflow").onclick = (e) => {
    e.stopPropagation();
    toast("⌃", "Скрытые значки", "Bluetooth, сеть и звук работают в фоновом режиме");
  };
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".panel") && !e.target.closest("#taskbar") && !e.target.closest("#powerMenu")) {
      closePanels();
      updatePanelButtons();
    }
    if (!e.target.closest("#ctxMenu")) $("#ctxMenu").classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePanels();
      $("#ctxMenu").classList.remove("open");
      closeRun();
      updatePanelButtons();
    }
    if (e.key === "Meta" || e.key === "OS") {
      e.preventDefault();
      togglePanel("startPanel");
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      togglePanel("searchPanel");
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "d") {
      e.preventDefault();
      showDesktop();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "e") {
      e.preventDefault();
      openApp("explorer");
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "r") {
      e.preventDefault();
      openRun();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "l") {
      e.preventDefault();
      doPower("lock");
    }
  });
  $("#desktop").addEventListener("contextmenu", (e) => {
    if (e.target.closest(".window") || e.target.closest("#taskbar") || e.target.closest(".panel")) return;
    e.preventDefault();
    showCtx(e.clientX, e.clientY, [
      { icon: "🔄", label: "Обновить", fn: () => {
        renderDesktopIcons();
        toast("🔄", "Рабочий стол обновлён", "Иконки перерисованы");
      } },
      { icon: "🖼️", label: "Персонализировать", fn: () => openApp("settings", { tab: "personal" }) },
      { icon: "⌨️", label: "Открыть Терминал", fn: () => openApp("terminal") },
      { icon: "📁", label: "Открыть Проводник", fn: () => openApp("explorer") },
      { icon: "▶", label: "Выполнить...", fn: () => openRun() },
      { sep: true },
      { icon: "ℹ️", label: "О системе Windows 12", fn: () => openApp("about") },
    ]);
  });
  $("#desktop").addEventListener("click", (e) => {
    if (e.target.id === "desktop" || e.target.id === "desktopIcons") {
      $$("#desktopIcons .dicon").forEach((x) => x.classList.remove("selected"));
    }
  });
  $("#startSearch").addEventListener("input", (e) => renderStart(e.target.value));
  $("#startUser").onclick = () => {
    closePanels();
    openApp("settings", { tab: "accounts" });
  };
  $("#powerBtn").onclick = (e) => {
    e.stopPropagation();
    $("#powerMenu").classList.toggle("open");
  };
  $$("#powerMenu button").forEach((b) => (b.onclick = () => doPower(b.dataset.power)));
  $("#searchInput").addEventListener("input", (e) => renderSearch(e.target.value));
  $("#clearNotif").onclick = () => {
    $("#notifList").innerHTML = "";
    toast("🔔", "Уведомления очищены", "Все уведомления удалены");
  };
  $("#lock").addEventListener("click", (e) => {
    if (e.target.closest(".lock-login")) return;
    $("#lockClock").style.display = "none";
    $("#lockLogin").style.display = "flex";
    setTimeout(() => $("#lockPass").focus(), 60);
  });
  $("#lockBtn").onclick = (e) => {
    e.stopPropagation();
    tryUnlock();
  };
  $("#lockPass").addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryUnlock();
  });
  $("#lockSwitchUser").onclick = (e) => {
    e.stopPropagation();
    toast("👤", "Смена пользователя", "Других пользователей пока нет (демо)");
  };
  $("#lockWifiBtn").onclick = (e) => {
    e.stopPropagation();
    toast("📶", "Wi-Fi", "Подключено к HomeNet");
  };
  $("#lockEaseBtn").onclick = (e) => {
    e.stopPropagation();
    toast("♿", "Специальные возможности", "Экранный диктор и лупа недоступны в демо");
  };
  $("#lockPowerBtn").onclick = (e) => {
    e.stopPropagation();
    doPower("shutdown");
  };
  $("#powerOnBtn").onclick = () => {
    $("#shutdown").classList.remove("show");
    bootSequence(true);
  };
  $("#runClose").onclick = closeRun;
  $("#runCancel").onclick = closeRun;
  $("#runOk").onclick = runCommand;
  $("#runInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") runCommand();
  });
  $("#runDialog").addEventListener("click", (e) => {
    if (e.target.id === "runDialog") closeRun();
  });
}
