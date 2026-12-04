/* ============================================================
   WINDOWS 12 — APPS-EXTRA.JS
   Терминал, Фото, Музыка, Магазин, Часы, Погода,
   Диспетчер задач, Copilot, Видео, Почта, Карты, PDF.
   ============================================================ */

/* ---------- Терминал ---------- */
AppRenderers.terminal = function () {
  return "<div class='term' id='termOut'></div>";
};
AppInits.terminal = function (el) {
  const out = el.querySelector("#termOut");
  const hist = [];
  let hi = -1;
  function print(html) {
    out.insertAdjacentHTML("beforeend", html + "<br>");
    out.scrollTop = out.scrollHeight;
  }
  function promptRow() {
    const row = document.createElement("div");
    row.className = "term-input-row";
    row.innerHTML = "<span class='prompt'>user@win12:~$</span><input autocomplete='off' spellcheck='false'>";
    out.appendChild(row);
    const inp = row.querySelector("input");
    inp.focus();
    out.onclick = () => inp.focus();
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const cmd = inp.value.trim();
        inp.disabled = true;
        print("<span class='prompt'>user@win12:~$</span> " + esc(cmd));
        if (cmd) hist.push(cmd);
        hi = hist.length;
        runCmd(cmd);
        promptRow();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (hi > 0) {
          hi--;
          inp.value = hist[hi] || "";
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (hi < hist.length - 1) {
          hi++;
          inp.value = hist[hi] || "";
        } else {
          hi = hist.length;
          inp.value = "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const v = inp.value.toLowerCase();
        const match = TERM_COMMANDS.find((c) => c.startsWith(v) && c !== v);
        if (match) inp.value = match;
      }
    });
  }
  function runCmd(raw) {
    const parts = raw.split(/\s+/);
    const c = (parts[0] || "").toLowerCase();
    const a = parts.slice(1).join(" ");
    switch (c) {
      case "":
        break;
      case "help":
        print(
          "Доступные команды:<br>" +
            "<span class='ok'>help</span> — справка · <span class='ok'>neofetch</span> — информация о системе<br>" +
            "<span class='ok'>ls</span> — список папок · <span class='ok'>echo текст</span> — вывести текст<br>" +
            "<span class='ok'>date</span> — дата и время · <span class='ok'>whoami</span> — пользователь<br>" +
            "<span class='ok'>open приложение</span> — открыть приложение · <span class='ok'>theme dark/light</span> — тема<br>" +
            "<span class='ok'>wall 1-12</span> — обои · <span class='ok'>ver</span> — версия · <span class='ok'>clear</span> — очистить"
        );
        break;
      case "neofetch":
        print(
          "<span class='ok'>user@win12</span><br>─────────────<br>ОС: <b>Windows 12 Web Edition</b><br>Ядро: WinCore 12.0.26000<br>Оболочка: FluentShell 2.0<br>Оконный менеджер: AeroGlass<br>CPU: WebCPU x64 (8 ядер)<br>Память: 16 ГБ<br>Диск: 256 ГБ (SSD)<br>Тема: " +
            (state.dark ? "Тёмная" : "Светлая") +
            " · Акцент: " +
            state.accent +
            "<br>Время работы: " +
            uptime()
        );
        break;
      case "ls":
        print(
          Object.keys(FS)
            .filter((k) => FS[k].type === "folder")
            .map((k) => "<span class='ok'>" + (PATH_NAMES[k] || FS[k].name) + "/</span>")
            .join("  ")
        );
        break;
      case "dir":
        print("Каталог: C:\\Users\\user<br>" + Object.keys(FS).map((k) => (FS[k].type === "folder" ? "<DIR> " : "     ") + " " + FS[k].name).join("<br>"));
        break;
      case "echo":
        print(esc(a));
        break;
      case "date":
        print(new Date().toLocaleString("ru-RU"));
        break;
      case "time":
        print(fmtTimeSec());
        break;
      case "whoami":
      case "username":
        print("user");
        break;
      case "hostname":
        print("WIN12-PC");
        break;
      case "ver":
      case "os":
        print("Windows 12 Pro · Сборка 26000.1 · 26H1");
        break;
      case "sysinfo":
        print("ОС: Windows 12 Pro<br>Версия: 26H1 (сборка 26000.1)<br>Процессор: WebCPU x64<br>Память: 16 ГБ<br>Время работы: " + uptime());
        break;
      case "tasklist":
        print(
          "Активные процессы:<br>" +
            Object.keys(state.windows)
              .map((id) => APPS[id].icon + " " + APPS[id].name)
              .join("<br>") +
            (Object.keys(state.windows).length ? "" : "<span class='dim'>Нет открытых окон</span>")
        );
        break;
      case "ipconfig":
        print("Адаптер: Wi-Fi<br>IPv4: 192.168.1.42<br>Маска: 255.255.255.0<br>Шлюз: 192.168.1.1<br>DNS: 8.8.8.8");
        break;
      case "ping":
        print("Пинг " + esc(a || "8.8.8.8") + ": ответ за 12 мс · 0% потерь");
        break;
      case "theme":
        if (a === "dark") {
          applyTheme(true);
          print("Тёмная тема включена");
        } else if (a === "light") {
          applyTheme(false);
          print("Светлая тема включена");
        } else print("<span class='err'>Использование: theme dark | theme light</span>");
        break;
      case "wall":
        {
          const n = parseInt(a, 10);
          if (n >= 1 && n <= WALLS.length) {
            applyWallpaper(WALLS[n - 1].u);
            print("Обои изменены: " + WALLS[n - 1].n);
          } else print("<span class='err'>Номер обоев: 1–" + WALLS.length + "</span>");
        }
        break;
      case "open":
        {
          const id = Object.keys(APPS).find((k) => APPS[k].name.toLowerCase().includes(a.toLowerCase()) || k === a.toLowerCase());
          if (id) {
            openApp(id);
            print("Открываю <span class='ok'>" + APPS[id].name + "</span>...");
          } else print("<span class='err'>Приложение «" + esc(a) + "» не найдено. Попробуйте: проводник, блокнот, калькулятор</span>");
        }
        break;
      case "apps":
        print(Object.keys(APPS).map((id) => APPS[id].icon + " " + APPS[id].name).join("<br>"));
        break;
      case "games":
        print("Игры: snake, minesweeper, tetris, g2048, memory, tictactoe<br>Пример: open tetris");
        break;
      case "copilot":
        openApp("copilot");
        print("Открываю Copilot...");
        break;
      case "about":
        openApp("about");
        print("Открываю «О системе»...");
        break;
      case "color":
        print("<span class='warn'>Цвет терминала: чёрный фон, белый текст</span>");
        break;
      case "title":
        print("Заголовок окна: Терминал");
        break;
      case "mkdir":
        print("Папка «" + esc(a || "Новая папка") + "» создана (демо)");
        break;
      case "rm":
        print("<span class='warn'>Удалено: " + esc(a || "файл") + " (демо)</span>");
        break;
      case "type":
        print(esc(FS.readme.content.split("\n")[0]));
        break;
      case "clear":
      case "cls":
        out.innerHTML = "";
        break;
      case "exit":
        print("Закройте окно крестиком ✕");
        break;
      default:
        print("<span class='err'>Команда не найдена: " + esc(c) + ". Введите help</span>");
    }
  }
  print("<span class='ok'>Windows 12 Terminal</span> <span class='dim'>[Версия 12.0.26000.1]</span><br><span class='dim'>Введите help для списка команд · Tab — автодополнение</span>");
  promptRow();
};

/* ---------- Фотографии ---------- */
AppRenderers.photos = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🖼️ Фотографии</span><span style='font-size:12px;color:var(--text2)'>" + PHOTOS.length + " фото · Облако</span>" +
    "<button class='navbtn' id='phSlide' title='Слайд-шоу' style='margin-left:auto'>▶</button></div>" +
    "<div class='content'><div class='photo-grid'>" +
    PHOTOS.map((p, i) => "<div class='photo' data-i='" + i + "' style='background-image:url(\"" + p.u + "\")'><div class='cap'>" + p.e + " " + p.n + "</div></div>").join("") +
    "</div></div></div>"
  );
};
AppInits.photos = function (el) {
  el.querySelectorAll(".photo").forEach((p) =>
    (p.onclick = () => {
      const ph = PHOTOS[+p.dataset.i];
      const w = state.windows.photos;
      if (w) {
        w.el.querySelector(".win-body").innerHTML =
          "<div class='photo-viewer'><img src='" + ph.u + "' alt='" + ph.n + "'><div class='pv-cap'>" + ph.e + " " + ph.n + " · Нажмите, чтобы вернуться</div></div>";
        w.el.querySelector(".photo-viewer").onclick = () => {
          w.el.querySelector(".win-body").innerHTML = AppRenderers.photos();
          AppInits.photos(w.el);
        };
      }
    })
  );
  el.querySelector("#phSlide").onclick = () => {
    let i = 0;
    const w = state.windows.photos;
    if (!w) return;
    const show = () => {
      if (!state.windows.photos) return;
      const ph = PHOTOS[i % PHOTOS.length];
      w.el.querySelector(".win-body").innerHTML =
        "<div class='photo-viewer'><img src='" + ph.u + "'><div class='pv-cap'>" + ph.e + " " + ph.n + " · " + ((i % PHOTOS.length) + 1) + "/" + PHOTOS.length + "</div></div>";
      i++;
      if (i <= PHOTOS.length) setTimeout(show, 2000);
      else {
        w.el.querySelector(".win-body").innerHTML = AppRenderers.photos();
        AppInits.photos(w.el);
      }
    };
    show();
  };
};

/* ---------- Музыка ---------- */
AppRenderers.music = function () {
  return (
    "<div class='music'>" +
    "<div class='album-art' id='albumArt' style='background:" + TRACKS[0].g + "'>" + TRACKS[0].e + "</div>" +
    "<div style='text-align:center'><div style='font-size:19px;font-weight:600' id='trackName'>" + TRACKS[0].n + "</div><div style='font-size:13px;color:var(--text2)' id='trackArtist'>" + TRACKS[0].a + "</div></div>" +
    "<div class='eq' id='eqBars'><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>" +
    "<div class='progress' id='progBar'><i id='progFill'></i></div>" +
    "<div style='display:flex;justify-content:space-between;width:100%;max-width:420px;font-size:12px;color:var(--text2)'><span id='progCur'>0:00</span><span id='progTot'>" + TRACKS[0].d + "</span></div>" +
    "<div class='player-ctrl'><button id='prevBtn'>⏮</button><button class='play' id='playBtn'>▶</button><button id='nextBtn'>⏭</button></div>" +
    "<div class='track-list'>" +
    TRACKS.map((t, i) => "<div class='track " + (i === 0 ? "sel" : "") + "' data-i='" + i + "'><span class='ic'>" + t.e + "</span><div><div class='t'>" + t.n + "</div><div class='a'>" + t.a + "</div></div><span class='d'>" + t.d + "</span></div>").join("") +
    "</div></div>"
  );
};
AppInits.music = function (el) {
  let idx = 0,
    playing = false,
    prog = 0,
    timer = null;
  const fill = el.querySelector("#progFill");
  const cur = el.querySelector("#progCur");
  const playBtn = el.querySelector("#playBtn");
  function durSec(s) {
    const p = s.split(":");
    return +p[0] * 60 + +p[1];
  }
  function fmt(s) {
    return Math.floor(s / 60) + ":" + pad2(Math.floor(s % 60));
  }
  function load(i) {
    idx = i;
    const t = TRACKS[i];
    el.querySelector("#trackName").textContent = t.n;
    el.querySelector("#trackArtist").textContent = t.a;
    el.querySelector("#progTot").textContent = t.d;
    const art = el.querySelector("#albumArt");
    art.textContent = t.e;
    art.style.background = t.g;
    el.querySelectorAll(".track").forEach((x, j) => x.classList.toggle("sel", j === i));
    prog = 0;
    fill.style.width = "0%";
    cur.textContent = "0:00";
  }
  function tick() {
    prog += 0.5;
    const tot = durSec(TRACKS[idx].d);
    if (prog >= tot) {
      load((idx + 1) % TRACKS.length);
      return;
    }
    fill.style.width = (prog / tot) * 100 + "%";
    cur.textContent = fmt(prog);
  }
  playBtn.onclick = () => {
    playing = !playing;
    playBtn.textContent = playing ? "⏸" : "▶";
    el.querySelector("#eqBars").style.opacity = playing ? "1" : ".3";
    if (playing) {
      timer = setInterval(tick, 500);
      Sound.beep(880, 0.1, "sine", 0.08);
    } else clearInterval(timer);
  };
  el.querySelector("#nextBtn").onclick = () => load((idx + 1) % TRACKS.length);
  el.querySelector("#prevBtn").onclick = () => load((idx - 1 + TRACKS.length) % TRACKS.length);
  el.querySelectorAll(".track").forEach((t) =>
    (t.onclick = () => {
      load(+t.dataset.i);
      if (!playing) playBtn.click();
    })
  );
  el.querySelector("#progBar").onclick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    prog = durSec(TRACKS[idx].d) * ((e.clientX - r.left) / r.width);
  };
  el.querySelector("#eqBars").style.opacity = ".3";
  state.windows.music._cleanup = () => clearInterval(timer);
};

/* ---------- Магазин ---------- */
AppRenderers.store = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🛍️ Магазин</span><span style='font-size:12px;color:var(--text2)'>Рекомендации для вас</span></div>" +
    "<div class='content'><div class='store-grid'>" +
    STORE_CATALOG.map((s) => "<div class='store-card'><div class='ic'>" + s.ic + "</div><h4>" + s.n + "</h4><p>" + s.desc + "</p><button class='get'>Получить</button></div>").join("") +
    "</div></div></div>"
  );
};
AppInits.store = function (el) {
  el.querySelectorAll(".get").forEach((b) =>
    (b.onclick = () => {
      b.textContent = "✓ Установлено";
      b.style.background = "#107c10";
      toast("🛍️", "Успешно", "Приложение установлено из Магазина");
      Sound.success();
    })
  );
};

/* ---------- Часы ---------- */
AppRenderers.clock = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🕐 Часы</span></div>" +
    "<div class='content' style='display:flex;flex-direction:column;align-items:center'>" +
    "<div class='clock-big' id='clockBig'>--:--</div><div class='clock-date' id='clockDate'>—</div>" +
    "<div style='width:100%;border-top:1px solid var(--border);margin:8px 0'></div>" +
    "<div class='stopwatch' id='swTime'>00:00.00</div>" +
    "<div class='sw-btns'><button id='swStart'>▶ Старт</button><button class='ghost' id='swReset'>↺ Сброс</button></div>" +
    "<div style='width:100%;border-top:1px solid var(--border);margin:20px 0 12px'></div>" +
    "<div style='font-size:13px;font-weight:600;align-self:flex-start;margin-bottom:8px'>⏱ Таймер</div>" +
    "<div style='display:flex;gap:8px;align-items:center'><input type='number' id='timerMin' value='5' min='1' max='120' style='width:70px;padding:9px;border-radius:8px;border:1px solid var(--border);background:var(--hover);color:var(--text);text-align:center'> <span>мин</span><button class='btn-primary' id='timerStart'>Запустить</button><span id='timerLeft' style='font-size:14px;color:var(--text2)'></span></div>" +
    "<div style='width:100%;border-top:1px solid var(--border);margin:20px 0 12px'></div>" +
    "<div style='font-size:13px;font-weight:600;align-self:flex-start;margin-bottom:8px'>🌍 Мировые часы</div>" +
    "<div style='width:100%' id='worldClocks'></div>" +
    "</div></div>"
  );
};
AppInits.clock = function (el) {
  function upd() {
    const n = new Date();
    el.querySelector("#clockBig").textContent = fmtTime(n);
    el.querySelector("#clockDate").textContent = fmtDateLong(n);
    const wc = el.querySelector("#worldClocks");
    if (wc) {
      const zones = [
        ["Москва", "Europe/Moscow"],
        ["Лондон", "Europe/London"],
        ["Нью-Йорк", "America/New_York"],
        ["Токио", "Asia/Tokyo"],
        ["Дубай", "Asia/Dubai"],
      ];
      wc.innerHTML = zones
        .map((z) => {
          let t = "";
          try {
            t = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: z[1] });
          } catch (e) {
            t = fmtTime(n);
          }
          return "<div class='world-row'><span>🌐</span><span class='city'>" + z[0] + "</span><span class='time'>" + t + "</span></div>";
        })
        .join("");
    }
  }
  upd();
  const iv = setInterval(upd, 1000);
  let swT = 0,
    swRun = false,
    swIv = null;
  const swEl = el.querySelector("#swTime");
  function swFmt(ms) {
    const m = Math.floor(ms / 60000);
    const s = Math.floor(ms / 1000) % 60;
    const c = Math.floor(ms / 10) % 100;
    return pad2(m) + ":" + pad2(s) + "." + pad2(c);
  }
  el.querySelector("#swStart").onclick = (e) => {
    swRun = !swRun;
    e.target.textContent = swRun ? "⏸ Пауза" : "▶ Старт";
    if (swRun) {
      const st = Date.now() - swT;
      swIv = setInterval(() => {
        swT = Date.now() - st;
        swEl.textContent = swFmt(swT);
      }, 31);
    } else clearInterval(swIv);
  };
  el.querySelector("#swReset").onclick = () => {
    clearInterval(swIv);
    swRun = false;
    swT = 0;
    swEl.textContent = "00:00.00";
    el.querySelector("#swStart").textContent = "▶ Старт";
  };
  let tmIv = null;
  el.querySelector("#timerStart").onclick = () => {
    clearInterval(tmIv);
    let left = +el.querySelector("#timerMin").value * 60;
    const leftEl = el.querySelector("#timerLeft");
    tmIv = setInterval(() => {
      left--;
      leftEl.textContent = "Осталось: " + Math.floor(left / 60) + ":" + pad2(left % 60);
      if (left <= 0) {
        clearInterval(tmIv);
        leftEl.textContent = "⏰ Время вышло!";
        toast("⏰", "Таймер", "Время вышло!");
        Sound.win();
      }
    }, 1000);
  };
  state.windows.clock._cleanup = () => {
    clearInterval(iv);
    clearInterval(swIv);
    clearInterval(tmIv);
  };
};

/* ---------- Погода ---------- */
AppRenderers.weather = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>⛅ Погода</span><span style='font-size:12px;color:var(--text2)'>Ижевск</span></div>" +
    "<div class='content'>" +
    "<div style='display:flex;align-items:center;gap:20px;background:linear-gradient(135deg,#0067c0,#00adef);color:#fff;border-radius:16px;padding:24px;margin-bottom:16px'><span style='font-size:64px'>⛅</span><div><div style='font-size:44px;font-weight:200'>+18°</div><div>Переменная облачность</div><div style='opacity:.85;font-size:13px;margin-top:4px'>Влажность 62% · Ветер 4 м/с · Давление 1013 гПа</div></div></div>" +
    "<div style='font-size:13px;font-weight:600;margin-bottom:8px'>Почасовой прогноз</div>" +
    "<div class='hour-row'>" +
    HOURLY.map((h) => "<div class='hour'><div>" + h[0] + "</div><div class='ic'>" + h[1] + "</div><div class='t'>" + h[2] + "</div></div>").join("") +
    "</div>" +
    "<div style='font-size:13px;font-weight:600;margin:16px 0 8px'>Прогноз на неделю</div>" +
    "<div class='wf-grid'>" +
    FORECAST.map((f) => "<div class='wf'><div class='ic'>" + f[1] + "</div><div class='d'>" + f[0] + "</div><div class='t'>" + f[2] + "</div><div class='r'>💧 " + f[3] + "</div></div>").join("") +
    "</div></div></div>"
  );
};

/* ---------- Диспетчер задач ---------- */
AppRenderers.taskmgr = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>📊 Диспетчер задач</span><span style='font-size:12px;color:var(--text2)'>Процессы</span></div>" +
    "<div class='content'>" +
    "<div style='font-size:12px;color:var(--text2);margin-bottom:6px'>Загрузка ЦПУ: <b id='tmCpuVal'>0%</b> · Память: <b id='tmMemVal'>0%</b></div>" +
    "<div class='tm-graph'><canvas id='tmCanvas' width='560' height='70'></canvas></div>" +
    "<div id='tmList'></div></div></div>"
  );
};
AppInits.taskmgr = function (el) {
  const cv = el.querySelector("#tmCanvas");
  const ctx = cv.getContext("2d");
  const hist = Array.from({ length: 60 }, () => 20 + Math.random() * 30);
  const list = el.querySelector("#tmList");
  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent") || "#0067c0";
    ctx.lineWidth = 2;
    ctx.beginPath();
    hist.forEach((v, i) => {
      const x = (i / (hist.length - 1)) * cv.width;
      const y = cv.height - (v / 100) * cv.height;
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
    ctx.stroke();
  }
  function renderList() {
    const procs = Object.keys(state.windows).map((id) => ({
      id,
      n: APPS[id].name,
      ic: APPS[id].icon,
      cpu: Math.round(5 + Math.random() * 25),
      mem: Math.round(80 + Math.random() * 400),
    }));
    procs.push({ id: "sys", n: "Windows Shell", ic: "🪟", cpu: Math.round(10 + Math.random() * 20), mem: 1200 });
    procs.push({ id: "core", n: "WinCore Services", ic: "⚙️", cpu: Math.round(3 + Math.random() * 8), mem: 640 });
    list.innerHTML = procs
      .map((p) => "<div class='tm-row'><span class='ic'>" + p.ic + "</span><span class='nm'>" + p.n + "</span><span class='cpu'>" + p.cpu + "% ЦПУ</span><span class='mem'>" + p.mem + " МБ</span>" + (state.windows[p.id] ? "<button class='end' data-end='" + p.id + "'>Завершить</button>" : "") + "</div>")
      .join("");
    list.querySelectorAll("[data-end]").forEach((b) => (b.onclick = () => closeWindow(b.dataset.end)));
    const avg = Math.round(hist.reduce((a, b) => a + b, 0) / hist.length);
    el.querySelector("#tmCpuVal").textContent = avg + "%";
    el.querySelector("#tmMemVal").textContent = Math.round(35 + Math.random() * 20) + "%";
  }
  draw();
  renderList();
  const iv = setInterval(() => {
    hist.push(clamp(hist[hist.length - 1] + (Math.random() * 24 - 12), 5, 95));
    hist.shift();
    draw();
    renderList();
  }, 1200);
  state.windows.taskmgr._cleanup = () => clearInterval(iv);
};

/* ---------- Copilot ---------- */
AppRenderers.copilot = function () {
  return (
    "<div class='copilot'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>✨ Copilot</span><span style='font-size:12px;color:var(--text2)'>ИИ-ассистент Windows 12</span></div>" +
    "<div class='chat-msgs' id='chatMsgs'>" +
    "<div class='msg ai'>Привет! Я Copilot — ваш ИИ-ассистент в Windows 12. Спросите меня о системе, попросите открыть приложение или просто поболтайте. Попробуйте: «открой калькулятор», «что ты умеешь?», «расскажи анекдот».</div>" +
    "</div>" +
    "<div class='quick-asks'>" +
    "<button data-q='открой калькулятор'>🧮 Открой калькулятор</button>" +
    "<button data-q='что ты умеешь?'>✨ Что ты умеешь?</button>" +
    "<button data-q='расскажи анекдот'>😄 Анекдот</button>" +
    "<button data-q='какая погода?'>⛅ Погода</button>" +
    "<button data-q='открой тетрис'>🧱 Тетрис</button>" +
    "</div>" +
    "<div class='chat-input'><input id='chatIn' placeholder='Спросите Copilot...'><button id='chatSend'>➤</button></div>" +
    "</div>"
  );
};
function copilotReply(q) {
  const s = q.toLowerCase();
  if (s.includes("открой") || s.includes("открыть") || s.includes("запусти")) {
    const openMatch = Object.keys(APPS).find((id) => s.includes(APPS[id].name.toLowerCase().split(" ")[0].toLowerCase()) || s.includes(id));
    if (openMatch) {
      setTimeout(() => openApp(openMatch), 600);
      return "Открываю <b>" + APPS[openMatch].name + "</b> " + APPS[openMatch].icon + " — готово!";
    }
    return "Не нашёл такого приложения. Могу открыть: Проводник, Edge, Параметры, Блокнот, Калькулятор, Paint, Терминал, Фото, Музыка, Магазин, Часы, Погода, Змейка, Тетрис, Сапёр, 2048, Редактор кода, Видео, Почта, Карты.";
  }
  for (const item of COPILOT_KB) {
    const pats = item.pat.split("|");
    if (pats.some((p) => s.includes(p))) {
      let ans = item.ans;
      if (ans.includes("{datetime}")) ans = ans.replace("{datetime}", new Date().toLocaleString("ru-RU", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + ", " + fmtTime());
      return ans;
    }
  }
  return "Интересный вопрос! 🤔 Я пока учусь, но могу помочь с открытием приложений, рассказать о Windows 12 или ответить на простые вопросы. Попробуйте спросить: «что ты умеешь?»";
}
AppInits.copilot = function (el) {
  const msgs = el.querySelector("#chatMsgs");
  const inp = el.querySelector("#chatIn");
  function send(text) {
    const v = (text !== undefined ? text : inp.value).trim();
    if (!v) return;
    inp.value = "";
    msgs.insertAdjacentHTML("beforeend", "<div class='msg user'>" + esc(v) + "</div>");
    msgs.scrollTop = msgs.scrollHeight;
    const tp = document.createElement("div");
    tp.className = "msg ai typing";
    tp.innerHTML = "<i></i><i></i><i></i>";
    msgs.appendChild(tp);
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(() => {
      tp.remove();
      msgs.insertAdjacentHTML("beforeend", "<div class='msg ai'>" + copilotReply(v) + "</div>");
      msgs.scrollTop = msgs.scrollHeight;
    }, 900);
  }
  el.querySelector("#chatSend").onclick = () => send();
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter") send();
  });
  el.querySelectorAll(".quick-asks button").forEach((b) => (b.onclick = () => send(b.dataset.q)));
};

/* ---------- Видео ---------- */
AppRenderers.video = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='video-stage'>" +
    "<div class='video-screen' id='videoScreen' style='background:" + VIDEOS[0].g + "'><div class='play-big' id='videoPlay'>▶</div></div>" +
    "<div class='video-ctrl'><button id='vPlayBtn'>▶</button><div class='progress' id='vProg'><i id='vFill'></i></div><span id='vTime'>0:00 / " + VIDEOS[0].d + "</span></div>" +
    "<div style='color:#fff;font-size:14px' id='videoTitle'>" + VIDEOS[0].n + "</div>" +
    "</div>" +
    "<div class='video-list'>" +
    VIDEOS.map((v, i) => "<div class='video-thumb' data-i='" + i + "' style='background:" + v.g + "'><span>" + v.e + "</span><div class='cap'>" + v.n + " · " + v.d + "</div></div>").join("") +
    "</div></div>"
  );
};
AppInits.video = function (el) {
  let idx = 0,
    playing = false,
    prog = 0,
    timer = null;
  const screen = el.querySelector("#videoScreen");
  const playBig = el.querySelector("#videoPlay");
  const playBtn = el.querySelector("#vPlayBtn");
  const fill = el.querySelector("#vFill");
  const timeEl = el.querySelector("#vTime");
  function durSec(s) {
    const p = s.split(":");
    return +p[0] * 60 + +p[1];
  }
  function fmt(s) {
    return Math.floor(s / 60) + ":" + pad2(Math.floor(s % 60));
  }
  function load(i) {
    idx = i;
    const v = VIDEOS[i];
    screen.style.background = v.g;
    el.querySelector("#videoTitle").textContent = v.n;
    timeEl.textContent = "0:00 / " + v.d;
    prog = 0;
    fill.style.width = "0%";
    playBig.style.display = "flex";
    playBtn.textContent = "▶";
    playing = false;
    clearInterval(timer);
  }
  function tick() {
    prog += 0.5;
    const tot = durSec(VIDEOS[idx].d);
    if (prog >= tot) {
      load((idx + 1) % VIDEOS.length);
      return;
    }
    fill.style.width = (prog / tot) * 100 + "%";
    timeEl.textContent = fmt(prog) + " / " + VIDEOS[idx].d;
  }
  function toggle() {
    playing = !playing;
    playBig.style.display = playing ? "none" : "flex";
    playBtn.textContent = playing ? "⏸" : "▶";
    if (playing) timer = setInterval(tick, 500);
    else clearInterval(timer);
  }
  playBig.onclick = toggle;
  playBtn.onclick = toggle;
  el.querySelector("#vProg").onclick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    prog = durSec(VIDEOS[idx].d) * ((e.clientX - r.left) / r.width);
  };
  el.querySelectorAll(".video-thumb").forEach((t) => (t.onclick = () => load(+t.dataset.i)));
  state.windows.video._cleanup = () => clearInterval(timer);
};

/* ---------- Почта ---------- */
AppRenderers.mail = function () {
  return (
    "<div class='app'>" +
    "<div class='mail-list'>" +
    MAILS.map((m, i) => "<div class='mail-item " + (m.unread ? "unread" : "") + (i === 0 ? " sel" : "") + "' data-i='" + i + "'><div class='from'><span>" + m.from + "</span><span style='font-size:11px;color:var(--text2);font-weight:400'>" + m.date + "</span></div><div class='subj'>" + m.subj + "</div><div class='prev'>" + m.prev + "</div></div>").join("") +
    "</div>" +
    "<div class='mail-view' id='mailView'></div>" +
    "</div>"
  );
};
AppInits.mail = function (el) {
  const view = el.querySelector("#mailView");
  function show(i) {
    const m = MAILS[i];
    m.unread = false;
    view.innerHTML =
      "<h2>" + m.subj + "</h2><div class='meta'>От: <b>" + m.from + "</b><br>Дата: " + m.date + "<br>Кому: user@windows12.local</div><div class='body'>" +
      m.body
        .split("\n")
        .map((l) => (l.trim() ? "<p>" + esc(l) + "</p>" : ""))
        .join("") +
      "</div><div style='margin-top:20px;display:flex;gap:8px'><button class='btn-primary' id='mailReply'>↩ Ответить</button><button class='btn-ghost' id='mailDel'>🗑 Удалить</button></div>";
    el.querySelectorAll(".mail-item").forEach((x, j) => {
      x.classList.toggle("sel", j === i);
      if (j === i) x.classList.remove("unread");
    });
    el.querySelector("#mailReply").onclick = () => toast("✉️", "Ответ", "Черновик ответа создан (демо)");
    el.querySelector("#mailDel").onclick = () => toast("🗑️", "Удалено", "Письмо перемещено в Корзину");
  }
  el.querySelectorAll(".mail-item").forEach((it) => (it.onclick = () => show(+it.dataset.i)));
  show(0);
};

/* ---------- Карты ---------- */
AppRenderers.maps = function () {
  return (
    "<div class='maps-wrap'>" +
    "<div class='maps-search'><input id='mapsInput' placeholder='Поиск места...'><button class='btn-primary' id='mapsGo' style='padding:9px 22px'>Найти</button></div>" +
    "<div class='maps-places'>" +
    "<div class='maps-place' data-p='Ижевск'>📍 Ижевск</div>" +
    "<div class='maps-place' data-p='Москва'>📍 Москва</div>" +
    "<div class='maps-place' data-p='Парк'>🌳 Парк</div>" +
    "<div class='maps-place' data-p='Кафе'>☕ Кафе</div>" +
    "<div class='maps-place' data-p='Музей'>🏛 Музей</div>" +
    "<div class='maps-place' data-p='Аэропорт'>✈️ Аэропорт</div>" +
    "</div>" +
    "<div class='maps-canvas' id='mapsCanvas'>" +
    "<div class='road' style='left:0;top:45%;width:100%;height:22px'></div>" +
    "<div class='road' style='left:38%;top:0;width:22px;height:100%'></div>" +
    "<div class='road' style='left:0;top:20%;width:100%;height:14px;opacity:.7'></div>" +
    "<div class='road' style='left:70%;top:0;width:14px;height:100%;opacity:.7'></div>" +
    "<div class='park' style='left:8%;top:8%;width:120px;height:90px'></div>" +
    "<div class='water' style='left:55%;top:60%;width:180px;height:110px'></div>" +
    "<div class='maps-pin' id='mapsPin' style='left:50%;top:50%'>📍</div>" +
    "<div style='position:absolute;left:12px;bottom:12px;background:var(--panel-bg);border:1px solid var(--border);border-radius:10px;padding:10px 14px;font-size:12.5px' id='mapsInfo'>Ижевск · Центр города</div>" +
    "</div></div>"
  );
};
AppInits.maps = function (el) {
  const pin = el.querySelector("#mapsPin");
  const info = el.querySelector("#mapsInfo");
  const places = {
    Ижевск: [50, 50],
    Москва: [30, 30],
    Парк: [15, 15],
    Кафе: [60, 40],
    Музей: [45, 65],
    Аэропорт: [80, 20],
  };
  function goTo(name) {
    const p = places[name] || [50, 50];
    pin.style.left = p[0] + "%";
    pin.style.top = p[1] + "%";
    info.textContent = name + " · Найдено на карте";
    toast("🗺️", "Карты", "Показано: " + name);
  }
  el.querySelectorAll(".maps-place").forEach((p) => (p.onclick = () => goTo(p.dataset.p)));
  el.querySelector("#mapsGo").onclick = () => {
    const v = el.querySelector("#mapsInput").value.trim();
    if (v) goTo(v);
  };
  el.querySelector("#mapsInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") el.querySelector("#mapsGo").click();
  });
};

/* ---------- PDF ---------- */
AppRenderers.pdfviewer = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='pdf-toolbar'>" +
    "<button class='navbtn' id='pdfPrev'>←</button>" +
    "<button class='navbtn' id='pdfNext'>→</button>" +
    "<span style='font-size:13px' id='pdfPageInfo'>Страница 1 из " + PDF_PAGES.length + "</span>" +
    "<span style='margin-left:auto;font-size:12px;color:var(--text2)'>Руководство пользователя Windows 12</span>" +
    "<button class='navbtn' id='pdfZoomOut'>−</button>" +
    "<button class='navbtn' id='pdfZoomIn'>+</button>" +
    "</div>" +
    "<div class='pdf-pages' id='pdfPages'></div>" +
    "</div>"
  );
};
AppInits.pdfviewer = function (el) {
  let page = 0;
  let zoom = 1;
  const pagesEl = el.querySelector("#pdfPages");
  function render() {
    pagesEl.innerHTML = PDF_PAGES.map(
      (p, i) =>
        "<div class='pdf-page' style='transform:scale(" + zoom + ");transform-origin:top center;opacity:" + (i === page ? "1" : "0.55") + "'><h1>" + p.title + "</h1>" + p.body + "<div class='pnum'>— " + (i + 1) + " —</div></div>"
    ).join("");
    el.querySelector("#pdfPageInfo").textContent = "Страница " + (page + 1) + " из " + PDF_PAGES.length;
  }
  render();
  el.querySelector("#pdfPrev").onclick = () => {
    page = Math.max(0, page - 1);
    render();
  };
  el.querySelector("#pdfNext").onclick = () => {
    page = Math.min(PDF_PAGES.length - 1, page + 1);
    render();
  };
  el.querySelector("#pdfZoomIn").onclick = () => {
    zoom = Math.min(1.5, zoom + 0.1);
    render();
  };
  el.querySelector("#pdfZoomOut").onclick = () => {
    zoom = Math.max(0.6, zoom - 0.1);
    render();
  };
};
