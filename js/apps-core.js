/* ============================================================
   WINDOWS 12 — APPS-CORE.JS
   Проводник, Edge, Параметры, Блокнот, Калькулятор,
   Paint, Редактор кода.
   ============================================================ */

/* ---------- Проводник ---------- */
AppRenderers.explorer = function () {
  return (
    "<div class='app'>" +
    "<div class='sidebar'>" +
    "<button data-nav='home' class='sel'>🏠 Главная</button>" +
    "<button data-nav='documents'>📄 Документы</button>" +
    "<button data-nav='pictures'>🖼️ Изображения</button>" +
    "<button data-nav='music'>🎵 Музыка</button>" +
    "<button data-nav='downloads'>⬇️ Загрузки</button>" +
    "<button data-nav='videos'>🎬 Видео</button>" +
    "<button data-nav='projects'>💼 Проекты</button>" +
    "<button data-nav='school'>🎓 Учёба</button>" +
    "<button data-nav='work'>💼 Работа</button>" +
    "<div style='height:1px;background:var(--border);margin:10px 8px'></div>" +
    "<button data-nav='pc'>💻 Этот компьютер</button>" +
    "</div>" +
    "<div class='main'>" +
    "<div class='toolbar'>" +
    "<button class='navbtn' id='exBack' title='Назад'>←</button>" +
    "<button class='navbtn' id='exFwd' title='Вперёд'>→</button>" +
    "<button class='navbtn' id='exUp' title='Вверх'>⬆</button>" +
    "<div class='pathbar' id='exPath'></div>" +
    "<button class='navbtn' id='exNew' title='Новая папка'>➕</button>" +
    "<button class='navbtn' id='exView' title='Вид: список/сетка'>☰</button>" +
    "</div>" +
    "<div class='content' id='exContent'></div>" +
    "<div class='statusbar'><span id='exCount'></span><span>Windows 12 · Проводник</span></div>" +
    "</div></div>"
  );
};
function exRender(path) {
  state.fsPath = path;
  const node = FS[path];
  if (!node) return;
  $("#exPath").innerHTML =
    "<span data-p='home'>🏠 Главная</span>" +
    (path !== "home" ? " <span style='color:var(--text2)'>›</span> <span data-p='" + path + "'>" + node.icon + " " + node.name + "</span>" : "");
  $$("#exPath span[data-p]").forEach((s) => (s.onclick = () => exRender(s.dataset.p)));
  $$(".sidebar button[data-nav]").forEach((b) => b.classList.toggle("sel", b.dataset.nav === path));
  const kids = (node.children || []).map((k) => ({ id: k, ...FS[k] }));
  $("#exContent").innerHTML = kids.length
    ? "<div class='filegrid'>" +
      kids
        .map((k) => "<div class='file' data-f='" + k.id + "'><span class='ic'>" + k.icon + "</span><span class='nm'>" + k.name + "</span>" + (k.size ? "<span class='sz'>" + k.size + "</span>" : "") + "</div>")
        .join("") +
      "</div>"
    : "<div class='empty'><div class='ic'>📭</div><p>Папка пуста</p></div>";
  $("#exCount").textContent = "Элементов: " + kids.length;
  $$("#exContent .file").forEach((f) => {
    f.onclick = () => {
      $$("#exContent .file").forEach((x) => x.classList.remove("sel"));
      f.classList.add("sel");
    };
    f.ondblclick = () => {
      const item = FS[f.dataset.f];
      if (item.type === "folder") exRender(f.dataset.f);
      else if (item.img) openApp("photos");
      else if (item.name.endsWith(".txt") || item.name.endsWith(".md")) {
        openApp("notepad");
        setTimeout(() => {
          const t = $("#npText");
          if (t) {
            t.value = item.content || "";
            updateNpInfo();
          }
        }, 80);
      } else if (item.name.endsWith(".mp3")) openApp("music");
      else if (item.name.endsWith(".mp4")) openApp("video");
      else if (item.name.endsWith(".pdf")) openApp("pdfviewer");
      else if (item.name.endsWith(".js") || item.name.endsWith(".css") || item.name.endsWith(".html") || item.name.endsWith(".py")) openApp("codeeditor");
      else toast(item.icon, item.name, "Файл открыт (демо)");
    };
    f.oncontextmenu = (e) => {
      e.preventDefault();
      const item = FS[f.dataset.f];
      showCtx(e.clientX, e.clientY, [
        { icon: "🚀", label: "Открыть", fn: () => f.ondblclick() },
        { icon: "📋", label: "Копировать", fn: () => toast("📋", "Скопировано", item.name + " скопирован в буфер обмена") },
        { icon: "✂️", label: "Вырезать", fn: () => toast("✂️", "Вырезано", item.name + " вырезан") },
        { icon: "✏️", label: "Переименовать", fn: () => toast("✏️", "Переименовать", "Введите новое имя (демо)") },
        { sep: true },
        { icon: "🗑️", label: "Удалить", fn: () => toast("🗑️", "Удалено", item.name + " перемещён в Корзину") },
        { icon: "ℹ️", label: "Свойства", fn: () => toast("ℹ️", item.name, "Размер: " + (item.size || "—") + " · Тип: " + (item.type === "folder" ? "Папка" : "Файл")) },
      ]);
    };
  });
}
window.exRender = exRender;
AppInits.explorer = function (el) {
  exRender("home");
  el.querySelectorAll(".sidebar button[data-nav]").forEach((b) =>
    (b.onclick = () => {
      if (b.dataset.nav === "pc") {
        openApp("pc");
        return;
      }
      state.history.push(state.fsPath);
      state.histIdx = state.history.length - 1;
      exRender(b.dataset.nav);
    })
  );
  el.querySelector("#exBack").onclick = () => {
    if (state.histIdx > 0) {
      state.histIdx--;
      exRender(state.history[state.histIdx]);
    }
  };
  el.querySelector("#exFwd").onclick = () => {
    if (state.histIdx < state.history.length - 1) {
      state.histIdx++;
      exRender(state.history[state.histIdx]);
    }
  };
  el.querySelector("#exUp").onclick = () => exRender("home");
  el.querySelector("#exNew").onclick = () => toast("📁", "Новая папка", "Папка создана в текущей директории (демо)");
  el.querySelector("#exView").onclick = () => {
    const c = el.querySelector("#exContent");
    const grid = c.querySelector(".filegrid");
    if (grid) {
      grid.style.gridTemplateColumns = "1fr";
      grid.querySelectorAll(".file").forEach((f) => {
        f.style.flexDirection = "row";
        f.style.alignItems = "center";
        f.style.textAlign = "left";
        f.style.gap = "12px";
      });
    } else exRender(state.fsPath);
  };
};

/* ---------- Edge ---------- */
let edgeTabs = [
  { title: "Новая вкладка", url: "home" },
  { title: "Windows 12 — официальный сайт", url: "win12" },
];
let edgeCur = 0;
let edgeHistory = [];
AppRenderers.edge = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='edge-tabs' id='edgeTabs'></div>" +
    "<div class='addrbar'>" +
    "<button class='navbtn' id='edgeBack'>←</button>" +
    "<button class='navbtn' id='edgeReload'>🔄</button>" +
    "<div class='url'><span>🔒</span><input id='edgeUrl' value='https://www.microsoft.com/windows12'></div>" +
    "<button class='navbtn' id='edgeGo'>➜</button>" +
    "<button class='navbtn' id='edgeFav'>⭐</button>" +
    "</div>" +
    "<div class='browser-page' id='edgePage'></div></div>"
  );
};
function edgeRenderTabs() {
  $("#edgeTabs").innerHTML =
    edgeTabs
      .map((t, i) => "<div class='etab " + (i === edgeCur ? "sel" : "") + "' data-i='" + i + "'><span>" + t.title + "</span><span class='x' data-x='" + i + "'>✕</span></div>")
      .join("") + "<button class='navbtn' id='edgeNewTab' title='Новая вкладка'>＋</button>";
  $$("#edgeTabs .etab").forEach((t) =>
    (t.onclick = (e) => {
      if (e.target.dataset.x !== undefined && e.target.dataset.x !== "") {
        const i = +e.target.dataset.x;
        edgeTabs.splice(i, 1);
        if (!edgeTabs.length) edgeTabs = [{ title: "Новая вкладка", url: "home" }];
        edgeCur = Math.max(0, edgeCur - 1);
        edgeRenderTabs();
        edgeRenderPage();
        return;
      }
      edgeCur = +t.dataset.i;
      edgeRenderTabs();
      edgeRenderPage();
    })
  );
  const nt = $("#edgeNewTab");
  if (nt)
    nt.onclick = () => {
      edgeTabs.push({ title: "Новая вкладка", url: "home" });
      edgeCur = edgeTabs.length - 1;
      edgeRenderTabs();
      edgeRenderPage();
    };
}
function edgeRenderPage() {
  const t = edgeTabs[edgeCur];
  if (!t) return;
  $("#edgeUrl").value = t.url === "home" ? "" : t.url;
  const p = $("#edgePage");
  if (t.url === "home") {
    p.innerHTML =
      "<div class='bp-hero'><h1>Добро пожаловать в Edge</h1><p>Быстрый и безопасный браузер Windows 12</p></div>" +
      "<div class='bp-grid'>" +
      "<div class='bp-card' data-go='win12'><div class='ic'>🪟</div><h4>Windows 12</h4><p>Официальный сайт новой ОС</p></div>" +
      "<div class='bp-card' data-go='news'><div class='ic'>📰</div><h4>Новости</h4><p>Главные события дня</p></div>" +
      "<div class='bp-card' data-go='wiki'><div class='ic'>📚</div><h4>Википедия</h4><p>Свободная энциклопедия</p></div>" +
      "<div class='bp-card' data-go='video'><div class='ic'>🎬</div><h4>Видео</h4><p>Смотреть онлайн</p></div>" +
      "<div class='bp-card' data-go='help'><div class='ic'>❓</div><h4>Справка</h4><p>Помощь по Windows 12</p></div>" +
      "<div class='bp-card' data-go='games'><div class='ic'>🎮</div><h4>Игры</h4><p>Играть в браузере</p></div>" +
      "</div>";
  } else if (t.url === "win12") {
    p.innerHTML =
      "<div class='bp-hero'><h1>Windows 12</h1><p>Новая эра персональных компьютеров</p></div>" +
      "<div class='bp-article'><h1>Знакомьтесь: Windows 12</h1>" +
      "<p>Windows 12 — это полностью переосмысленная операционная система. Стеклянный интерфейс, плавающий рабочий стол, встроенный искусственный интеллект Copilot и мгновенная производительность.</p>" +
      "<p>Система работает прямо в вашем браузере — без установки и настройки. Все окна, приложения и файлы доступны в один клик.</p>" +
      "<p>Попробуйте открыть Терминал и ввести <b>neofetch</b>, поиграть в Тетрис или изменить обои в Параметрах → Персонализация.</p></div>";
  } else if (t.url === "news") {
    p.innerHTML =
      "<div class='bp-article'><h1>Новости дня</h1><p><b>• Windows 12 представлен официально.</b> Microsoft анонсировала новую ОС с ИИ и стеклянным дизайном.</p><p><b>• Copilot стал умнее.</b> Ассистент теперь отвечает на русском и помогает с задачами.</p><p><b>• Производительность выросла на 40%.</b> Новая архитектура ядра ускоряет запуск приложений.</p><p><b>• EXE-лаунчер уже доступен.</b> Теперь Windows 12 можно запустить одним файлом.</p></div>";
  } else if (t.url === "wiki") {
    p.innerHTML =
      "<div class='bp-article'><h1>Windows</h1><p>Windows — семейство операционных систем от корпорации Microsoft. Первая версия вышла в 1985 году.</p><p>Windows 12 — двенадцатое поколение системы, построенное на модульном ядре и веб-технологиях.</p></div>";
  } else if (t.url === "video") {
    p.innerHTML =
      "<div class='bp-article' style='text-align:center'><h1>🎬 Видео</h1><p>Трейлер Windows 12</p><div style='height:220px;border-radius:14px;background:linear-gradient(135deg,#0067c0,#8764b8);display:flex;align-items:center;justify-content:center;font-size:60px;color:#fff;cursor:pointer' onclick=\"this.textContent='▶ Воспроизведение...'\">▶</div></div>";
  } else if (t.url === "help") {
    p.innerHTML =
      "<div class='bp-article'><h1>Справка Edge</h1><p>Edge — быстрый и безопасный браузер Windows 12.</p><p>Доступные адреса: <b>win12</b>, <b>news</b>, <b>wiki</b>, <b>video</b>, <b>help</b>, <b>games</b>.</p></div>";
  } else if (t.url === "games") {
    p.innerHTML =
      "<div class='bp-article'><h1>🎮 Игры</h1><p>В Windows 12 есть 6 игр. Откройте их из меню «Пуск»:</p><p>🐍 Змейка · 💣 Сапёр · 🧱 Тетрис · 🔢 2048 · 🃏 Пары · ❌ Крестики-нолики</p></div>";
  } else {
    p.innerHTML =
      "<div class='bp-article'><h1>Страница не найдена</h1><p>По адресу <b>" + esc(t.url) + "</b> ничего нет. Попробуйте: win12, news, wiki, video, help, games.</p></div>";
  }
  p.querySelectorAll("[data-go]").forEach(
    (c) =>
      (c.onclick = () => {
        edgeTabs[edgeCur] = { title: c.querySelector("h4").textContent, url: c.dataset.go };
        edgeRenderTabs();
        edgeRenderPage();
      })
  );
}
AppInits.edge = function (el) {
  edgeRenderTabs();
  edgeRenderPage();
  el.querySelector("#edgeGo").onclick = () => {
    const v = el.querySelector("#edgeUrl").value.trim();
    const map = { win12: "win12", news: "news", wiki: "wiki", video: "video", help: "help", games: "games" };
    edgeHistory.push(edgeTabs[edgeCur].url);
    edgeTabs[edgeCur] = { title: v || "Новая вкладка", url: map[v] || v || "home" };
    edgeRenderTabs();
    edgeRenderPage();
  };
  el.querySelector("#edgeUrl").addEventListener("keydown", (e) => {
    if (e.key === "Enter") el.querySelector("#edgeGo").click();
  });
  el.querySelector("#edgeReload").onclick = () => edgeRenderPage();
  el.querySelector("#edgeBack").onclick = () => {
    if (edgeHistory.length) {
      const prev = edgeHistory.pop();
      edgeTabs[edgeCur] = { title: prev, url: prev };
      edgeRenderTabs();
      edgeRenderPage();
    } else toast("🌐", "Edge", "История пуста");
  };
  el.querySelector("#edgeFav").onclick = () => toast("⭐", "Добавлено в избранное", "Страница сохранена");
};

/* ---------- Параметры ---------- */
AppRenderers.settings = function (opts) {
  const tab = (opts && opts.tab) || "system";
  const tabs = [
    ["system", "🖥️", "Система"],
    ["personal", "🎨", "Персонализация"],
    ["apps", "📦", "Приложения"],
    ["accounts", "👤", "Учётные записи"],
    ["privacy", "🛡️", "Конфиденциальность"],
    ["update", "🔄", "Обновление Windows"],
    ["about", "ℹ️", "О системе"],
  ];
  let body = "";
  if (tab === "system") {
    body =
      "<h2 style='font-size:20px;margin-bottom:6px'>Система</h2><p style='color:var(--text2);font-size:13px;margin-bottom:16px'>Дисплей, звук, уведомления и питание</p>" +
      "<div class='set-item'><span class='ic' style='background:#e8f3ff'>🖥️</span><div><div class='t'>Дисплей</div><div class='s'>1920 × 1080 · 100%</div></div><span class='chev'>›</span></div>" +
      "<div class='set-item'><span class='ic' style='background:#fff0f0'>🔊</span><div><div class='t'>Звук</div><div class='s'>Динамики · Громкость " + state.volume + "%</div></div><span class='chev'>›</span></div>" +
      "<div class='set-item'><span class='ic' style='background:#fff8e0'>🔔</span><div><div class='t'>Уведомления</div><div class='s'>Включены</div></div><span class='chev'>›</span></div>" +
      "<div class='set-item'><span class='ic' style='background:#e8fff0'>🔋</span><div><div class='t'>Питание</div><div class='s'>Батарея 87% · Сбалансированный режим</div></div><span class='chev'>›</span></div>" +
      "<div class='set-item'><span class='ic' style='background:#f0e8ff'>💾</span><div><div class='t'>Хранилище</div><div class='s'>Использовано 42 ГБ из 256 ГБ</div></div><span class='chev'>›</span></div>" +
      "<div class='set-item'><span class='ic' style='background:#e8f3ff'>🎮</span><div><div class='t'>Игры</div><div class='s'>Игровой режим · Game Bar</div></div><span class='chev'>›</span></div>";
  } else if (tab === "personal") {
    body =
      "<h2 style='font-size:20px;margin-bottom:6px'>Персонализация</h2><p style='color:var(--text2);font-size:13px;margin-bottom:16px'>Обои, тема и акцентный цвет</p>" +
      "<div style='font-size:13px;font-weight:600;margin-bottom:10px'>Обои рабочего стола</div>" +
      "<div class='wall-grid'>" +
      WALLS.map((w) => "<div class='wall " + (state.wallpaper === w.u ? "sel" : "") + "' data-wall='" + w.u + "' style='background-image:url(\"" + w.u + "\")'><span class='tick'>✓</span></div>").join("") +
      "</div>" +
      "<div style='font-size:13px;font-weight:600;margin:20px 0 10px'>Тема</div>" +
      "<div class='seg' id='themeSeg'><button data-th='light' class='" + (!state.dark ? "sel" : "") + "'>☀️ Светлая</button><button data-th='dark' class='" + (state.dark ? "sel" : "") + "'>🌙 Тёмная</button></div>" +
      "<div style='font-size:13px;font-weight:600;margin:20px 0 10px'>Акцентный цвет</div>" +
      "<div class='accent-row'>" +
      ACCENTS.map((c) => "<div class='accent-dot " + (state.accent === c ? "sel" : "") + "' data-acc='" + c + "' style='background:" + c + "'></div>").join("") +
      "</div>" +
      "<div style='font-size:13px;font-weight:600;margin:20px 0 10px'>Яркость</div>" +
      "<div class='qslider' style='margin-top:0'><span>☀️</span><input type='range' id='setBright' min='30' max='100' value='" + state.brightness + "'><span>" + state.brightness + "%</span></div>" +
      "<div style='font-size:13px;font-weight:600;margin:20px 0 10px'>Масштаб текста</div>" +
      "<div class='seg' id='fontSeg'><button data-fs='90' class='" + (state.fontScale === 90 ? "sel" : "") + "'>90%</button><button data-fs='100' class='" + (state.fontScale === 100 ? "sel" : "") + "'>100%</button><button data-fs='110' class='" + (state.fontScale === 110 ? "sel" : "") + "'>110%</button><button data-fs='125' class='" + (state.fontScale === 125 ? "sel" : "") + "'>125%</button></div>" +
      "<div style='font-size:13px;font-weight:600;margin:20px 0 10px'>Высокая контрастность</div>" +
      "<div class='set-item' style='padding:6px 0'><span class='ic' style='background:var(--hover)'>◐</span><div><div class='t'>Контрастная тема</div><div class='s'>Улучшает читаемость текста</div></div><span class='toggle " + (state.highContrast ? "on" : "") + "' id='hcToggle' style='margin-left:auto'></span></div>";
  } else if (tab === "apps") {
    body =
      "<h2 style='font-size:20px;margin-bottom:6px'>Приложения</h2><p style='color:var(--text2);font-size:13px;margin-bottom:16px'>Установленные приложения (" + Object.keys(APPS).length + ")</p>" +
      Object.keys(APPS)
        .map((id) => "<div class='set-item' data-open='" + id + "'><span class='ic' style='background:var(--hover)'>" + APPS[id].icon + "</span><div><div class='t'>" + APPS[id].name + "</div><div class='s'>Приложение Windows 12</div></div><span class='chev'>›</span></div>")
        .join("");
  } else if (tab === "accounts") {
    body =
      "<h2 style='font-size:20px;margin-bottom:6px'>Учётные записи</h2><p style='color:var(--text2);font-size:13px;margin-bottom:16px'>Профиль пользователя</p>" +
      "<div style='display:flex;align-items:center;gap:16px;padding:16px;background:var(--hover);border-radius:14px;margin-bottom:16px'><div style='width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2));display:flex;align-items:center;justify-content:center;font-size:32px;color:#fff'>👤</div><div><div style='font-size:17px;font-weight:600'>Пользователь</div><div style='font-size:13px;color:var(--text2)'>user@windows12.local · Администратор</div></div></div>" +
      "<div class='set-item'><span class='ic' style='background:#e8f3ff'>🔑</span><div><div class='t'>Пароль</div><div class='s'>Изменить пароль входа</div></div><span class='chev'>›</span></div>" +
      "<div class='set-item'><span class='ic' style='background:#fff0f0'>🛡️</span><div><div class='t'>Безопасность</div><div class='s'>Двухфакторная аутентификация</div></div><span class='chev'>›</span></div>";
  } else if (tab === "privacy") {
    body =
      "<h2 style='font-size:20px;margin-bottom:6px'>Конфиденциальность</h2><p style='color:var(--text2);font-size:13px;margin-bottom:16px'>Разрешения для приложений</p>" +
      [
        ["📍", "Местоположение", "Выключено"],
        ["🎤", "Микрофон", "Включено"],
        ["📷", "Камера", "Включено"],
        ["📞", "Контакты", "Выключено"],
        ["📅", "Календарь", "Включено"],
        ["📧", "Почта", "Включено"],
      ]
        .map((r) => "<div class='set-item'><span class='ic' style='background:var(--hover)'>" + r[0] + "</span><div><div class='t'>" + r[1] + "</div><div class='s'>" + r[2] + "</div></div><span class='chev'>›</span></div>")
        .join("");
  } else if (tab === "update") {
    body =
      "<h2 style='font-size:20px;margin-bottom:6px'>Обновление Windows</h2><p style='color:var(--text2);font-size:13px;margin-bottom:16px'>Windows 12 обновляется автоматически</p>" +
      "<div style='background:var(--hover);border-radius:14px;padding:18px;margin-bottom:14px'><div style='font-size:15px;font-weight:600'>✓ Вы в курсе всех обновлений</div><div style='font-size:13px;color:var(--text2);margin-top:4px'>Последняя проверка: сегодня, " + fmtTime() + " · Сборка 26000.1</div></div>" +
      "<button class='btn-primary' id='checkUpdate'>Проверить наличие обновлений</button> <button class='btn-ghost' id='updateHistory'>История обновлений</button>";
  } else {
    body = AppRenderers.about();
  }
  return (
    "<div class='app'><div class='sidebar'>" +
    tabs.map((t) => "<button data-tab='" + t[0] + "' class='" + (tab === t[0] ? "sel" : "") + "'>" + t[1] + " " + t[2] + "</button>").join("") +
    "</div><div class='main'><div class='content'>" + body + "</div></div></div>"
  );
};
AppInits.settings = function (el) {
  el.querySelectorAll(".sidebar button[data-tab]").forEach((b) =>
    (b.onclick = () => {
      const w = state.windows.settings;
      if (!w) return;
      w.el.querySelector(".win-body").innerHTML = AppRenderers.settings({ tab: b.dataset.tab });
      AppInits.settings(w.el);
    })
  );
  el.querySelectorAll("[data-open]").forEach((i) => (i.onclick = () => openApp(i.dataset.open)));
  el.querySelectorAll(".wall").forEach((w) =>
    (w.onclick = () => {
      applyWallpaper(w.dataset.wall);
      el.querySelectorAll(".wall").forEach((x) => x.classList.remove("sel"));
      w.classList.add("sel");
      toast("🖼️", "Обои изменены", "Новый фон применён к рабочему столу");
      Sound.success();
    })
  );
  el.querySelectorAll("#themeSeg button").forEach((b) =>
    (b.onclick = () => {
      applyTheme(b.dataset.th === "dark");
      el.querySelectorAll("#themeSeg button").forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel");
    })
  );
  el.querySelectorAll(".accent-dot").forEach((d) =>
    (d.onclick = () => {
      applyAccent(d.dataset.acc);
      el.querySelectorAll(".accent-dot").forEach((x) => x.classList.remove("sel"));
      d.classList.add("sel");
    })
  );
  el.querySelectorAll("#fontSeg button").forEach((b) =>
    (b.onclick = () => {
      applyFontScale(+b.dataset.fs);
      el.querySelectorAll("#fontSeg button").forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel");
      toast("🔤", "Масштаб текста", "Установлен масштаб " + b.dataset.fs + "%");
    })
  );
  const hc = el.querySelector("#hcToggle");
  if (hc)
    hc.onclick = () => {
      applyHighContrast(!state.highContrast);
      hc.classList.toggle("on", state.highContrast);
    };
  const sb = el.querySelector("#setBright");
  if (sb)
    sb.addEventListener("input", (e) => {
      applyBrightness(+e.target.value);
      e.target.nextElementSibling.textContent = e.target.value + "%";
    });
  const cu = el.querySelector("#checkUpdate");
  if (cu)
    cu.onclick = () => {
      cu.textContent = "Проверка...";
      setTimeout(() => {
        cu.textContent = "Проверить наличие обновлений";
        toast("🔄", "Обновления", "У вас установлена последняя версия Windows 12");
      }, 1200);
    };
  const uh = el.querySelector("#updateHistory");
  if (uh) uh.onclick = () => toast("📜", "История обновлений", "26H1 · Сборка 26000.1 · 04.12.2026");
};

/* ---------- Блокнот ---------- */
AppRenderers.notepad = function () {
  return (
    "<div class='notepad'><textarea id='npText' placeholder='Начните печатать...'></textarea>" +
    "<div class='np-bar'>" +
    "<button id='npSave'>💾 Сохранить</button>" +
    "<button id='npOpen'>📂 Открыть README</button>" +
    "<button id='npWrap'>↩ Перенос</button>" +
    "<button id='npFind'>🔍 Найти</button>" +
    "<button id='npClear'>🗑 Очистить</button>" +
    "<span class='info' id='npInfo'>Строк: 0 · Символов: 0</span>" +
    "</div></div>"
  );
};
function updateNpInfo() {
  const t = $("#npText");
  if (!t) return;
  const v = t.value;
  $("#npInfo").textContent = "Строк: " + (v ? v.split("\n").length : 0) + " · Символов: " + v.length;
}
window.updateNpInfo = updateNpInfo;
AppInits.notepad = function (el) {
  const t = el.querySelector("#npText");
  t.addEventListener("input", updateNpInfo);
  el.querySelector("#npSave").onclick = () => {
    FS.notes.content = t.value;
    toast("💾", "Сохранено", "Текст записан в Документы/Заметки.txt");
    Sound.success();
  };
  el.querySelector("#npOpen").onclick = () => {
    t.value = FS.readme.content;
    updateNpInfo();
  };
  el.querySelector("#npWrap").onclick = () => {
    t.style.whiteSpace = t.style.whiteSpace === "pre-wrap" ? "pre" : "pre-wrap";
    toast("↩", "Перенос строк", t.style.whiteSpace === "pre-wrap" ? "Включён" : "Выключен");
  };
  el.querySelector("#npFind").onclick = () => {
    const q = prompt("Найти текст:");
    if (!q) return;
    const idx = t.value.indexOf(q);
    if (idx >= 0) {
      t.focus();
      t.setSelectionRange(idx, idx + q.length);
      toast("🔍", "Найдено", "«" + q + "» на позиции " + idx);
    } else toast("🔍", "Не найдено", "Текст «" + q + "» не найден");
  };
  el.querySelector("#npClear").onclick = () => {
    t.value = "";
    updateNpInfo();
  };
  updateNpInfo();
};

/* ---------- Калькулятор (научный) ---------- */
AppRenderers.calculator = function () {
  return (
    "<div class='calc'>" +
    "<div class='calc-display'><div class='expr' id='calcExpr'></div><div class='val' id='calcVal'>0</div></div>" +
    "<div class='calc-sci'>" +
    "<button data-c='sin'>sin</button><button data-c='cos'>cos</button><button data-c='tan'>tan</button><button data-c='sqrt'>√</button><button data-c='pow'>xʸ</button>" +
    "<button data-c='ln'>ln</button><button data-c='log'>log</button><button data-c='pi'>π</button><button data-c='e'>e</button><button data-c='fact'>x!</button>" +
    "</div>" +
    "<div class='calc-grid'>" +
    "<button class='fn' data-c='C'>C</button><button class='fn' data-c='⌫'>⌫</button><button class='fn' data-c='%'>%</button><button class='op' data-c='/'>÷</button>" +
    "<button data-c='7'>7</button><button data-c='8'>8</button><button data-c='9'>9</button><button class='op' data-c='*'>×</button>" +
    "<button data-c='4'>4</button><button data-c='5'>5</button><button data-c='6'>6</button><button class='op' data-c='-'>−</button>" +
    "<button data-c='1'>1</button><button data-c='2'>2</button><button data-c='3'>3</button><button class='op' data-c='+'>+</button>" +
    "<button data-c='±'>±</button><button data-c='0'>0</button><button data-c='.'>.</button><button class='eq' data-c='='>=</button>" +
    "</div>" +
    "<div class='calc-hist' id='calcHist'><div style='color:var(--text3)'>История пуста</div></div>" +
    "</div>"
  );
};
AppInits.calculator = function (el) {
  let cur = "0",
    prev = null,
    op = null,
    fresh = true;
  const val = el.querySelector("#calcVal");
  const expr = el.querySelector("#calcExpr");
  const hist = el.querySelector("#calcHist");
  const history = [];
  function show() {
    val.textContent = cur;
    expr.textContent = prev !== null && op ? prev + " " + op : "";
  }
  function calc(a, b, o) {
    a = parseFloat(a);
    b = parseFloat(b);
    if (isNaN(a) || isNaN(b)) return 0;
    switch (o) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  }
  function fmtNum(n) {
    if (isNaN(n)) return "Ошибка";
    return String(Math.round(n * 1e10) / 1e10);
  }
  function pushHist(text) {
    history.unshift(text);
    if (history.length > 12) history.pop();
    hist.innerHTML = history.map((h) => "<div>" + esc(h) + "</div>").join("");
    hist.querySelectorAll("div").forEach((d) => (d.onclick = () => {
      cur = d.textContent.split("=")[1].trim();
      fresh = true;
      show();
    }));
  }
  function fact(n) {
    n = Math.floor(Math.abs(n));
    if (n > 170) return Infinity;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }
  el.querySelectorAll(".calc-grid button, .calc-sci button").forEach((b) =>
    (b.onclick = () => {
      const c = b.dataset.c;
      if (/[0-9]/.test(c)) {
        if (fresh) {
          cur = c;
          fresh = false;
        } else cur = cur === "0" ? c : cur + c;
      } else if (c === ".") {
        if (fresh) {
          cur = "0.";
          fresh = false;
        } else if (!cur.includes(".")) cur += ".";
      } else if (c === "C") {
        cur = "0";
        prev = null;
        op = null;
        fresh = true;
      } else if (c === "⌫") {
        cur = cur.length > 1 ? cur.slice(0, -1) : "0";
      } else if (c === "±") {
        cur = String(-parseFloat(cur));
      } else if (c === "%") {
        cur = String(parseFloat(cur) / 100);
      } else if (c === "sin") {
        cur = fmtNum(Math.sin(parseFloat(cur)));
        fresh = true;
      } else if (c === "cos") {
        cur = fmtNum(Math.cos(parseFloat(cur)));
        fresh = true;
      } else if (c === "tan") {
        cur = fmtNum(Math.tan(parseFloat(cur)));
        fresh = true;
      } else if (c === "sqrt") {
        cur = fmtNum(Math.sqrt(parseFloat(cur)));
        fresh = true;
      } else if (c === "ln") {
        cur = fmtNum(Math.log(parseFloat(cur)));
        fresh = true;
      } else if (c === "log") {
        cur = fmtNum(Math.log10(parseFloat(cur)));
        fresh = true;
      } else if (c === "pi") {
        cur = String(Math.PI);
        fresh = true;
      } else if (c === "e") {
        cur = String(Math.E);
        fresh = true;
      } else if (c === "fact") {
        cur = fmtNum(fact(parseFloat(cur)));
        fresh = true;
      } else if (c === "pow") {
        if (prev !== null && op) {
          const r = calc(prev, cur, op);
          cur = fmtNum(r);
        }
        prev = cur;
        op = "^";
        fresh = true;
      } else if (c === "=") {
        if (prev !== null && op) {
          let r;
          if (op === "^") r = Math.pow(parseFloat(prev), parseFloat(cur));
          else r = calc(prev, cur, op);
          const text = prev + " " + op + " " + cur + " = " + fmtNum(r);
          cur = fmtNum(r);
          pushHist(text);
          prev = null;
          op = null;
          fresh = true;
        }
      } else {
        if (prev !== null && op && !fresh) {
          let r;
          if (op === "^") r = Math.pow(parseFloat(prev), parseFloat(cur));
          else r = calc(prev, cur, op);
          cur = fmtNum(r);
        }
        prev = cur;
        op = c;
        fresh = true;
      }
      show();
    })
  );
  show();
};

/* ---------- Paint ---------- */
AppRenderers.paint = function () {
  return (
    "<div class='paint'>" +
    "<div class='paint-tools'>" +
    "<button class='pbtn sel' data-tool='brush'>🖌 Кисть</button>" +
    "<button class='pbtn' data-tool='eraser'>🧽 Ластик</button>" +
    "<button class='pbtn' data-tool='line'>📏 Линия</button>" +
    "<button class='pbtn' data-tool='rect'>⬜ Прямоугольник</button>" +
    "<button class='pbtn' data-tool='circle'>⭕ Круг</button>" +
    "<button class='pbtn' data-tool='fill'>🪣 Заливка</button>" +
    "<span style='width:1px;height:24px;background:var(--border)'></span>" +
    "<input type='color' id='paintColor' value='#0067c0'>" +
    "<input type='range' id='paintSize' min='1' max='30' value='5'>" +
    "<span style='width:1px;height:24px;background:var(--border)'></span>" +
    "<button class='pbtn' id='paintUndo'>↩ Отменить</button>" +
    "<button class='pbtn' id='paintClear'>🗑 Очистить</button>" +
    "<button class='pbtn' id='paintSave'>💾 Сохранить</button>" +
    "</div>" +
    "<div class='paint-canvas-wrap'><canvas id='paintCanvas' width='640' height='380'></canvas></div></div>"
  );
};
AppInits.paint = function (el) {
  const cv = el.querySelector("#paintCanvas");
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  let tool = "brush",
    drawing = false,
    sx = 0,
    sy = 0,
    snapshot = null;
  const undoStack = [];
  function saveUndo() {
    undoStack.push(ctx.getImageData(0, 0, cv.width, cv.height));
    if (undoStack.length > 20) undoStack.shift();
  }
  el.querySelectorAll("[data-tool]").forEach((b) =>
    (b.onclick = () => {
      tool = b.dataset.tool;
      el.querySelectorAll("[data-tool]").forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel");
    })
  );
  function pos(e) {
    const r = cv.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * cv.width) / r.width, y: ((e.clientY - r.top) * cv.height) / r.height };
  }
  cv.addEventListener("mousedown", (e) => {
    saveUndo();
    const p = pos(e);
    if (tool === "fill") {
      ctx.fillStyle = el.querySelector("#paintColor").value;
      ctx.fillRect(0, 0, cv.width, cv.height);
      return;
    }
    drawing = true;
    sx = p.x;
    sy = p.y;
    snapshot = ctx.getImageData(0, 0, cv.width, cv.height);
    if (tool === "brush" || tool === "eraser") {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }
  });
  cv.addEventListener("mousemove", (e) => {
    if (!drawing) return;
    const p = pos(e);
    ctx.strokeStyle = tool === "eraser" ? "#fff" : el.querySelector("#paintColor").value;
    ctx.lineWidth = +el.querySelector("#paintSize").value;
    if (tool === "brush" || tool === "eraser") {
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    } else {
      ctx.putImageData(snapshot, 0, 0);
      ctx.beginPath();
      if (tool === "line") {
        ctx.moveTo(sx, sy);
        ctx.lineTo(p.x, p.y);
      } else if (tool === "rect") {
        ctx.rect(sx, sy, p.x - sx, p.y - sy);
      } else {
        ctx.ellipse(sx, sy, Math.abs(p.x - sx), Math.abs(p.y - sy), 0, 0, Math.PI * 2);
      }
      ctx.stroke();
    }
  });
  addEventListener("mouseup", () => (drawing = false));
  el.querySelector("#paintUndo").onclick = () => {
    if (undoStack.length) ctx.putImageData(undoStack.pop(), 0, 0);
  };
  el.querySelector("#paintClear").onclick = () => {
    saveUndo();
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, cv.width, cv.height);
  };
  el.querySelector("#paintSave").onclick = () => {
    toast("🎨", "Сохранено", "Рисунок сохранён в Изображения");
    Sound.success();
  };
};

/* ---------- Редактор кода ---------- */
AppRenderers.codeeditor = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='editor-tabs' id='codeTabs'></div>" +
    "<div class='toolbar'>" +
    "<button class='navbtn' id='codeRun' title='Запустить'>▶</button>" +
    "<button class='navbtn' id='codeSave' title='Сохранить'>💾</button>" +
    "<button class='navbtn' id='codeNew' title='Новый файл'>➕</button>" +
    "<span style='font-size:12px;color:var(--text2)' id='codeInfo'>main.js · JavaScript</span>" +
    "<span style='margin-left:auto;font-size:12px;color:var(--text2)' id='codePos'>Строка 1, столбец 1</span>" +
    "</div>" +
    "<div class='code-area'>" +
    "<div class='code-lines' id='codeLines'>1</div>" +
    "<textarea id='codeText' spellcheck='false' placeholder='// Напишите код...'></textarea>" +
    "</div>" +
    "<div class='statusbar'><span id='codeStatus'>Готово</span><span>Windows 12 Code Editor</span></div>" +
    "</div>"
  );
};
let codeFiles = [
  { name: "main.js", lang: "JavaScript", code: "// Windows 12 — пример кода\nfunction hello() {\n  console.log('Привет из Windows 12!');\n}\n\nhello();" },
  { name: "style.css", lang: "CSS", code: "/* Стили */\nbody {\n  font-family: 'Segoe UI', sans-serif;\n  background: #0067c0;\n  color: white;\n}" },
  { name: "index.html", lang: "HTML", code: "<!DOCTYPE html>\n<html lang='ru'>\n<head>\n  <title>Windows 12</title>\n</head>\n<body>\n  <h1>Добро пожаловать!</h1>\n</body>\n</html>" },
];
let codeCur = 0;
function codeRenderTabs() {
  $("#codeTabs").innerHTML = codeFiles
    .map((f, i) => "<div class='editor-tab " + (i === codeCur ? "sel" : "") + "' data-i='" + i + "'>" + f.name + "<span class='x' data-x='" + i + "'>✕</span></div>")
    .join("");
  $$("#codeTabs .editor-tab").forEach((t) =>
    (t.onclick = (e) => {
      if (e.target.dataset.x !== undefined && e.target.dataset.x !== "") {
        const i = +e.target.dataset.x;
        codeFiles[codeCur].code = $("#codeText").value;
        codeFiles.splice(i, 1);
        if (!codeFiles.length) codeFiles = [{ name: "untitled.js", lang: "JavaScript", code: "" }];
        codeCur = Math.max(0, codeCur - 1);
        codeRenderTabs();
        codeLoad();
        return;
      }
      codeFiles[codeCur].code = $("#codeText").value;
      codeCur = +t.dataset.i;
      codeRenderTabs();
      codeLoad();
    })
  );
}
function codeLoad() {
  const f = codeFiles[codeCur];
  $("#codeText").value = f.code;
  $("#codeInfo").textContent = f.name + " · " + f.lang;
  codeUpdateLines();
}
function codeUpdateLines() {
  const t = $("#codeText");
  const lines = t.value.split("\n").length;
  $("#codeLines").innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join("<br>");
  $("#codeStatus").textContent = "Строк: " + lines + " · Символов: " + t.value.length;
}
AppInits.codeeditor = function (el) {
  codeRenderTabs();
  codeLoad();
  const t = el.querySelector("#codeText");
  t.addEventListener("input", codeUpdateLines);
  t.addEventListener("keyup", () => {
    const pos = t.selectionStart;
    const before = t.value.slice(0, pos);
    const line = before.split("\n").length;
    const col = pos - before.lastIndexOf("\n");
    el.querySelector("#codePos").textContent = "Строка " + line + ", столбец " + col;
  });
  t.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = t.selectionStart;
      t.value = t.value.slice(0, s) + "  " + t.value.slice(t.selectionEnd);
      t.selectionStart = t.selectionEnd = s + 2;
      codeUpdateLines();
    }
  });
  el.querySelector("#codeRun").onclick = () => {
    const code = t.value;
    try {
      const logs = [];
      const fakeConsole = { log: (...a) => logs.push(a.join(" ")) };
      new Function("console", code)(fakeConsole);
      el.querySelector("#codeStatus").textContent = logs.length ? "Вывод: " + logs.join(" | ") : "Выполнено без вывода";
      toast("▶", "Код выполнен", logs.length ? logs.join(" | ") : "Без вывода");
      Sound.success();
    } catch (err) {
      el.querySelector("#codeStatus").textContent = "Ошибка: " + err.message;
      toast("❌", "Ошибка кода", err.message);
      Sound.error();
    }
  };
  el.querySelector("#codeSave").onclick = () => {
    codeFiles[codeCur].code = t.value;
    toast("💾", "Сохранено", codeFiles[codeCur].name + " сохранён");
  };
  el.querySelector("#codeNew").onclick = () => {
    const n = codeFiles.length + 1;
    codeFiles[codeCur].code = t.value;
    codeFiles.push({ name: "file" + n + ".js", lang: "JavaScript", code: "" });
    codeCur = codeFiles.length - 1;
    codeRenderTabs();
    codeLoad();
  };
};
