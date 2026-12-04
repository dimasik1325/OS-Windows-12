/* ============================================================
   WINDOWS 12 — APPS-SYSTEM.JS
   Редактор реестра, Диспетчер устройств, Очистка диска,
   Справка, О системе, Этот компьютер, Корзина.
   ============================================================ */

/* ---------- Редактор реестра ---------- */
AppRenderers.registry = function () {
  return (
    "<div class='app'>" +
    "<div class='reg-tree' id='regTree'></div>" +
    "<div class='reg-values' id='regValues'></div>" +
    "</div>"
  );
};
function regFlatten(obj, prefix, out) {
  out.push({ path: prefix, obj });
  for (const k of Object.keys(obj)) {
    if (obj[k] && typeof obj[k] === "object") regFlatten(obj[k], prefix + "\\" + k, out);
  }
  return out;
}
AppInits.registry = function (el) {
  const tree = el.querySelector("#regTree");
  const values = el.querySelector("#regValues");
  const nodes = regFlatten(REGISTRY, "", []);
  function renderTree() {
    tree.innerHTML = nodes
      .map((n, i) => "<div class='reg-node " + (i === 0 ? "sel" : "") + "' data-i='" + i + "'>🗂️ " + (n.path || "(корень)") + "</div>")
      .join("");
    tree.querySelectorAll(".reg-node").forEach((nd) =>
      (nd.onclick = () => {
        tree.querySelectorAll(".reg-node").forEach((x) => x.classList.remove("sel"));
        nd.classList.add("sel");
        renderValues(nodes[+nd.dataset.i]);
      })
    );
  }
  function renderValues(node) {
    const entries = Object.entries(node.obj).filter(([, v]) => typeof v !== "object");
    const subs = Object.keys(node.obj).filter((k) => typeof node.obj[k] === "object");
    values.innerHTML =
      "<div style='font-size:13px;font-weight:600;margin-bottom:10px'>🗂️ " + (node.path || "(корень)") + "</div>" +
      (entries.length
        ? "<table class='reg-table'><tr><th>Имя</th><th>Тип</th><th>Данные</th></tr>" +
          entries.map((e) => "<tr><td>" + esc(e[0]) + "</td><td>REG_SZ</td><td>" + esc(String(e[1])) + "</td></tr>").join("") +
          "</table>"
        : "<p style='color:var(--text2);font-size:13px;margin-bottom:12px'>Значений нет</p>") +
      (subs.length ? "<div style='font-size:13px;font-weight:600;margin:14px 0 8px'>Подразделы</div>" + subs.map((s) => "<div class='reg-node'>📁 " + esc(s) + "</div>").join("") : "");
  }
  renderTree();
  renderValues(nodes[0]);
};

/* ---------- Диспетчер устройств ---------- */
AppRenderers.devices = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🔌 Диспетчер устройств</span><span style='font-size:12px;color:var(--text2)'>" + DEVICES.length + " устройств</span></div>" +
    "<div class='content'>" +
    DEVICES.map((d) => "<div class='dev-row'><span class='ic'>" + d.ic + "</span><div><div class='nm'>" + d.n + "</div><div class='st'>" + d.st + "</div></div><span class='ok'>✓ Работает</span></div>").join("") +
    "</div></div>"
  );
};

/* ---------- Очистка диска ---------- */
AppRenderers.cleanup = function () {
  const items = [
    ["🧹", "Временные файлы", "1.2 ГБ"],
    ["🗑️", "Корзина", "340 МБ"],
    ["⬇️", "Загрузки (старые)", "2.8 ГБ"],
    ["📦", "Кэш Магазина", "560 МБ"],
    ["📜", "Журналы системы", "180 МБ"],
    ["🖼️", "Миниатюры", "95 МБ"],
  ];
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🧹 Очистка диска</span><span style='font-size:12px;color:var(--text2)'>Диск C:</span></div>" +
    "<div class='content'>" +
    "<p style='font-size:13.5px;color:var(--text2);margin-bottom:14px'>Выберите элементы для удаления, затем нажмите «Очистить».</p>" +
    items.map((it, i) => "<div class='clean-item'><span class='ic'>" + it[0] + "</span><div><div class='nm'>" + it[1] + "</div><div class='sz'>" + it[2] + "</div></div><span class='toggle chk " + (i < 3 ? "on" : "") + "' data-i='" + i + "'></span></div>").join("") +
    "<div class='clean-bar'><i id='cleanFill'></i></div>" +
    "<div style='display:flex;gap:8px;align-items:center'><button class='btn-primary' id='cleanGo'>Очистить</button><span id='cleanMsg' style='font-size:13px;color:var(--text2)'></span></div>" +
    "</div></div>"
  );
};
AppInits.cleanup = function (el) {
  el.querySelectorAll(".chk").forEach((t) => (t.onclick = () => t.classList.toggle("on")));
  el.querySelector("#cleanGo").onclick = () => {
    const fill = el.querySelector("#cleanFill");
    const msg = el.querySelector("#cleanMsg");
    let p = 0;
    const iv = setInterval(() => {
      p += 10;
      fill.style.width = p + "%";
      if (p >= 100) {
        clearInterval(iv);
        msg.textContent = "✓ Освобождено 5.2 ГБ";
        toast("🧹", "Очистка завершена", "Освобождено 5.2 ГБ на диске C:");
        Sound.success();
      }
    }, 150);
  };
};

/* ---------- Справка ---------- */
AppRenderers.help = function () {
  return (
    "<div class='help-layout'>" +
    "<div class='help-nav'>" +
    HELP_ARTICLES.map((a, i) => "<button data-i='" + i + "' class='" + (i === 0 ? "sel" : "") + "'>" + a.ic + " " + a.title + "</button>").join("") +
    "</div>" +
    "<div class='help-article' id='helpArticle'></div>" +
    "</div>"
  );
};
AppInits.help = function (el) {
  const art = el.querySelector("#helpArticle");
  function show(i) {
    art.innerHTML = HELP_ARTICLES[i].body;
    el.querySelectorAll(".help-nav button").forEach((b, j) => b.classList.toggle("sel", j === i));
  }
  el.querySelectorAll(".help-nav button").forEach((b) => (b.onclick = () => show(+b.dataset.i)));
  show(0);
};

/* ---------- О системе ---------- */
AppRenderers.about = function () {
  return (
    "<div class='content'><div class='about-hero'>" +
    "<div class='logo'><div></div><div></div><div></div><div></div></div>" +
    "<h2 style='font-size:26px;font-weight:300'>Windows 12</h2>" +
    "<p style='color:var(--text2);font-size:13px;margin-top:4px'>Web Edition · Сборка 26000.1</p>" +
    "</div>" +
    "<div class='spec'><span class='k'>Издание</span><span class='v'>Windows 12 Pro</span></div>" +
    "<div class='spec'><span class='k'>Версия</span><span class='v'>26H1 · Сборка 26000.1</span></div>" +
    "<div class='spec'><span class='k'>Процессор</span><span class='v'>WebCPU x64 · 8 ядер</span></div>" +
    "<div class='spec'><span class='k'>Оперативная память</span><span class='v'>16,0 ГБ</span></div>" +
    "<div class='spec'><span class='k'>Хранилище</span><span class='v'>256 ГБ SSD</span></div>" +
    "<div class='spec'><span class='k'>Графика</span><span class='v'>FluentGPU · DirectX 12 Web</span></div>" +
    "<div class='spec'><span class='k'>Время работы</span><span class='v'>" + uptime() + "</span></div>" +
    "<div class='spec'><span class='k'>Активация</span><span class='v' style='color:#107c10'>✓ Windows активирована</span></div>" +
    "<p style='text-align:center;color:var(--text2);font-size:12px;margin-top:20px'>© Microsoft Corporation. Windows 12 собрана с нуля на HTML/CSS/JavaScript.</p></div>"
  );
};

/* ---------- Этот компьютер ---------- */
AppRenderers.pc = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>💻 Этот компьютер</span></div>" +
    "<div class='content'>" +
    "<div style='font-size:13px;font-weight:600;margin-bottom:10px'>Диски</div>" +
    "<div class='filegrid' style='grid-template-columns:repeat(auto-fill,minmax(180px,1fr))'>" +
    "<div class='file' style='align-items:flex-start;text-align:left'><span class='ic'>💾</span><span class='nm'>Диск C: (Windows)</span><div style='width:100%;height:8px;background:var(--hover);border-radius:4px;overflow:hidden;margin:4px 0'><i style='display:block;height:100%;width:42%;background:var(--accent)'></i></div><span class='sz'>Свободно 148 ГБ из 256 ГБ</span></div>" +
    "<div class='file' style='align-items:flex-start;text-align:left'><span class='ic'>💿</span><span class='nm'>Диск D: (Данные)</span><div style='width:100%;height:8px;background:var(--hover);border-radius:4px;overflow:hidden;margin:4px 0'><i style='display:block;height:100%;width:68%;background:#107c10'></i></div><span class='sz'>Свободно 320 ГБ из 1 ТБ</span></div>" +
    "</div>" +
    "<div style='font-size:13px;font-weight:600;margin:18px 0 10px'>Папки</div>" +
    "<div class='filegrid'>" +
    "<div class='file' data-goto='documents'><span class='ic'>📄</span><span class='nm'>Документы</span></div>" +
    "<div class='file' data-goto='pictures'><span class='ic'>🖼️</span><span class='nm'>Изображения</span></div>" +
    "<div class='file' data-goto='music'><span class='ic'>🎵</span><span class='nm'>Музыка</span></div>" +
    "<div class='file' data-goto='downloads'><span class='ic'>⬇️</span><span class='nm'>Загрузки</span></div>" +
    "<div class='file' data-goto='videos'><span class='ic'>🎬</span><span class='nm'>Видео</span></div>" +
    "<div class='file' data-goto='projects'><span class='ic'>💼</span><span class='nm'>Проекты</span></div>" +
    "</div></div></div>"
  );
};
AppInits.pc = function (el) {
  el.querySelectorAll("[data-goto]").forEach((f) =>
    (f.onclick = () => {
      openApp("explorer");
      setTimeout(() => {
        if (window.exRender) exRender(f.dataset.goto);
      }, 100);
    })
  );
};

/* ---------- Корзина ---------- */
AppRenderers.bin = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>🗑️ Корзина</span><button class='btn-ghost' id='binEmpty' style='margin-left:auto;padding:7px 16px;font-size:12.5px'>Очистить корзину</button></div>" +
    "<div class='content'><div class='empty'><div class='ic'>🗑️</div><p>Корзина пуста<br>Удалённые файлы появятся здесь</p></div></div></div>"
  );
};
AppInits.bin = function (el) {
  el.querySelector("#binEmpty").onclick = () => toast("🗑️", "Корзина очищена", "Все файлы удалены навсегда");
};
