/* ============================================================
   WINDOWS 12 — GAMES-FINAL.JS
   Финальные игры: Косынка (упрощённая), Шахматы (упрощённые),
   Футбол (пенальти), Колесо фортуны, Викторина.
   ============================================================ */

/* ---------- Косынка (упрощённая: пары мастей) ---------- */
AppRenderers.solitaire = function () {
  return (
    "<div class='g2048-wrap'>" +
    "<div class='g2048-head'><span class='stat'>Ходы: <b id='solMoves'>0</b></span><span class='stat'>Пары: <b id='solPairs'>0/8</b></span><button class='btn-primary' id='solNew' style='padding:8px 20px'>↺ Новая</button></div>" +
    "<div class='mem-grid' id='solGrid' style='grid-template-columns:repeat(4,64px)'></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Найдите все пары одинаковых карт</div>" +
    "</div>"
  );
};
AppInits.solitaire = function (el) {
  const CARDS = ["♠", "♥", "♦", "♣", "♠", "♥", "♦", "♣"];
  const RANKS = ["A", "K", "Q", "J", "10", "9", "8", "7"];
  let deck,
    open,
    matched,
    moves,
    lock;
  function newGame() {
    deck = CARDS.map((s, i) => ({ label: RANKS[i] + s, matched: false }));
    deck = [...deck, ...deck.map((c) => ({ ...c }))];
    deck.sort(() => Math.random() - 0.5);
    open = [];
    matched = 0;
    moves = 0;
    lock = false;
    el.querySelector("#solMoves").textContent = "0";
    el.querySelector("#solPairs").textContent = "0/8";
    render();
  }
  function render() {
    const g = el.querySelector("#solGrid");
    g.innerHTML = "";
    deck.forEach((c, i) => {
      const b = document.createElement("button");
      const isOpen = open.includes(i) || c.matched;
      b.className = "mem-card" + (isOpen ? (c.matched ? " matched" : " open") : "");
      b.textContent = isOpen ? c.label : "?";
      b.style.fontSize = "18px";
      b.onclick = () => flip(i);
      g.appendChild(b);
    });
  }
  function flip(i) {
    if (lock || open.includes(i) || deck[i].matched) return;
    open.push(i);
    render();
    if (open.length === 2) {
      moves++;
      el.querySelector("#solMoves").textContent = moves;
      if (deck[open[0]].label === deck[open[1]].label) {
        deck[open[0]].matched = true;
        deck[open[1]].matched = true;
        matched++;
        el.querySelector("#solPairs").textContent = matched + "/8";
        open = [];
        Sound.success();
        if (matched === 8) {
          toast("🃏", "Косынка", "Все пары найдены за " + moves + " ходов!");
          Sound.win();
        }
      } else {
        lock = true;
        setTimeout(() => {
          open = [];
          lock = false;
          render();
        }, 700);
      }
      render();
    }
  }
  el.querySelector("#solNew").onclick = newGame;
  newGame();
};

/* ---------- Шахматы (упрощённые: пешки и короли) ---------- */
AppRenderers.chess = function () {
  return (
    "<div class='g2048-wrap'>" +
    "<div class='g2048-head'><span class='stat' id='chStatus'>Ваш ход: ♙</span><button class='btn-primary' id='chNew' style='padding:8px 20px'>↺ Новая</button></div>" +
    "<div id='chBoard' style='display:grid;grid-template-columns:repeat(8,52px);gap:0;border:4px solid var(--border);border-radius:8px;overflow:hidden'></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Упрощённые шахматы: пешки и короли. Клик — выбрать, клик — ходить.</div>" +
    "</div>"
  );
};
AppInits.chess = function (el) {
  let board,
    turn,
    selected,
    over;
  function newGame() {
    board = Array.from({ length: 8 }, () => Array(8).fill(""));
    for (let x = 0; x < 8; x++) {
      board[6][x] = "P";
      board[1][x] = "p";
    }
    board[7][4] = "K";
    board[0][4] = "k";
    turn = "w";
    selected = null;
    over = false;
    el.querySelector("#chStatus").textContent = "Ваш ход: ♙";
    render();
  }
  function render() {
    const bd = el.querySelector("#chBoard");
    bd.innerHTML = "";
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) {
        const dark = (x + y) % 2 === 1;
        const d = document.createElement("button");
        d.style.cssText =
          "width:52px;height:52px;border:none;display:flex;align-items:center;justify-content:center;font-size:30px;cursor:pointer;background:" +
          (dark ? "#b58863" : "#f0d9b5") +
          (selected && selected[0] === x && selected[1] === y ? ";outline:3px solid var(--accent);outline-offset:-3px" : "");
        const v = board[y][x];
        d.textContent = v === "P" ? "♙" : v === "K" ? "♔" : v === "p" ? "♟" : v === "k" ? "♚" : "";
        d.onclick = () => clickCell(x, y);
        bd.appendChild(d);
      }
  }
  function movesFor(x, y) {
    const v = board[y][x];
    if (!v) return [];
    const white = v === "P" || v === "K";
    const res = [];
    if (v === "P" || v === "p") {
      const fwd = white ? -1 : 1;
      const ny = y + fwd;
      if (ny >= 0 && ny < 8 && !board[ny][x]) res.push([x, ny]);
      for (const dx of [-1, 1]) {
        const nx = x + dx;
        if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8 && board[ny][nx] && board[ny][nx].toLowerCase() !== v.toLowerCase()) res.push([nx, ny]);
      }
    } else {
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx,
            ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= 8 || ny >= 8) continue;
          if (!board[ny][nx] || board[ny][nx].toLowerCase() !== v.toLowerCase()) res.push([nx, ny]);
        }
    }
    return res;
  }
  function clickCell(x, y) {
    if (over || turn !== "w") return;
    const v = board[y][x];
    if (selected) {
      const moves = movesFor(selected[0], selected[1]);
      if (moves.some((m) => m[0] === x && m[1] === y)) {
        const captured = board[y][x];
        board[y][x] = board[selected[1]][selected[0]];
        board[selected[1]][selected[0]] = "";
        selected = null;
        if (captured === "k") {
          over = true;
          el.querySelector("#chStatus").textContent = "Вы победили! 🎉";
          toast("♔", "Шахматы", "Король противника взят!");
          Sound.win();
          render();
          return;
        }
        turn = "b";
        el.querySelector("#chStatus").textContent = "Ход компьютера...";
        render();
        setTimeout(compMove, 500);
        return;
      }
    }
    if (v && (v === "P" || v === "K")) {
      selected = [x, y];
      render();
    } else {
      selected = null;
      render();
    }
  }
  function compMove() {
    if (over) return;
    const all = [];
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) if (board[y][x] === "p" || board[y][x] === "k") movesFor(x, y).forEach((m) => all.push({ from: [x, y], to: m }));
    if (!all.length) {
      over = true;
      el.querySelector("#chStatus").textContent = "Вы победили! 🎉";
      render();
      return;
    }
    const m = pick(all);
    const captured = board[m.to[1]][m.to[0]];
    board[m.to[1]][m.to[0]] = board[m.from[1]][m.from[0]];
    board[m.from[1]][m.from[0]] = "";
    if (captured === "K") {
      over = true;
      el.querySelector("#chStatus").textContent = "Победил компьютер 😢";
      toast("♚", "Шахматы", "Ваш король взят!");
      Sound.gameOver();
      render();
      return;
    }
    turn = "w";
    el.querySelector("#chStatus").textContent = "Ваш ход: ♙";
    render();
  }
  el.querySelector("#chNew").onclick = newGame;
  newGame();
};

/* ---------- Футбол (пенальти) ---------- */
AppRenderers.football = function () {
  return (
    "<div class='snake-wrap'>" +
    "<div class='snake-info'><span>Вы: <b id='fbYou'>0</b></span><span>Компьютер: <b id='fbCpu'>0</b></span><span>Раунд: <b id='fbRound'>1/5</b></span></div>" +
    "<canvas id='fbCanvas' width='420' height='300' style='background:linear-gradient(#107c10,#6abe30);border-radius:12px'></canvas>" +
    "<div style='display:flex;gap:8px'><button class='btn-ghost' data-dir='left'>⬅ Влево</button><button class='btn-ghost' data-dir='center'>⬆ Центр</button><button class='btn-ghost' data-dir='right'>➡ Вправо</button></div>" +
    "<button class='btn-primary' id='fbNew'>↺ Новая игра</button>" +
    "</div>"
  );
};
AppInits.football = function (el) {
  const cv = el.querySelector("#fbCanvas");
  const ctx = cv.getContext("2d");
  let you,
    cpu,
    round,
    over;
  function newGame() {
    you = 0;
    cpu = 0;
    round = 1;
    over = false;
    el.querySelector("#fbYou").textContent = "0";
    el.querySelector("#fbCpu").textContent = "0";
    el.querySelector("#fbRound").textContent = "1/5";
    draw("Выберите направление удара!");
  }
  function draw(msg) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(160, 20, 100, 60);
    ctx.strokeStyle = "#ffffff";
    ctx.strokeRect(160, 20, 100, 60);
    ctx.font = "40px serif";
    ctx.textAlign = "center";
    ctx.fillText("🧤", 210, 65);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 16px Segoe UI";
    ctx.fillText(msg, cv.width / 2, 180);
    ctx.font = "14px Segoe UI";
    ctx.fillText("Вы: " + you + " — " + cpu + " : Компьютер", cv.width / 2, 210);
  }
  function shoot(dir) {
    if (over) return;
    const cpuDir = pick(["left", "center", "right"]);
    const scored = dir !== cpuDir;
    if (scored) {
      you++;
      el.querySelector("#fbYou").textContent = you;
      draw("⚽ ГОЛ! Вы забили!");
      Sound.success();
    } else {
      cpu++;
      el.querySelector("#fbCpu").textContent = cpu;
      draw("🧤 Отбит! Компьютер отразил удар");
      Sound.error();
    }
    if (round >= 5) {
      over = true;
      setTimeout(() => {
        if (you > cpu) {
          draw("🏆 Вы победили!");
          toast("⚽", "Футбол", "Победа! " + you + ":" + cpu);
          Sound.win();
        } else if (you < cpu) {
          draw("😢 Поражение");
          toast("⚽", "Футбол", "Поражение " + you + ":" + cpu);
          Sound.gameOver();
        } else {
          draw("🤝 Ничья!");
          toast("⚽", "Футбол", "Ничья " + you + ":" + cpu);
        }
      }, 800);
    } else {
      round++;
      el.querySelector("#fbRound").textContent = round + "/5";
    }
  }
  el.querySelectorAll("[data-dir]").forEach((b) => (b.onclick = () => shoot(b.dataset.dir)));
  el.querySelector("#fbNew").onclick = newGame;
  newGame();
};

/* ---------- Колесо фортуны ---------- */
AppRenderers.wheel = function () {
  return (
    "<div class='snake-wrap'>" +
    "<div class='snake-info'><span>Очки: <b id='whScore'>0</b></span><span>Раунд: <b id='whRound'>1</b></span></div>" +
    "<canvas id='whCanvas' width='320' height='320' style='background:var(--hover);border-radius:50%'></canvas>" +
    "<button class='btn-primary' id='whSpin' style='font-size:16px;padding:12px 36px'>🎡 Крутить!</button>" +
    "<div id='whMsg' style='font-size:14px;min-height:22px'></div>" +
    "</div>"
  );
};
AppInits.wheel = function (el) {
  const cv = el.querySelector("#whCanvas");
  const ctx = cv.getContext("2d");
  const SECTORS = [
    { label: "100", color: "#e74856" },
    { label: "200", color: "#ffb900" },
    { label: "50", color: "#107c10" },
    { label: "500", color: "#0067c0" },
    { label: "150", color: "#8764b8" },
    { label: "300", color: "#038387" },
    { label: "75", color: "#ca5010" },
    { label: "1000", color: "#5b5fc7" },
  ];
  let angle = 0,
    score = 0,
    round = 1,
    spinning = false;
  function draw() {
    const cx = 160,
      cy = 160,
      r = 150;
    ctx.clearRect(0, 0, 320, 320);
    SECTORS.forEach((s, i) => {
      const a0 = angle + (i * Math.PI * 2) / SECTORS.length;
      const a1 = angle + ((i + 1) * Math.PI * 2) / SECTORS.length;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a0, a1);
      ctx.closePath();
      ctx.fill();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((a0 + a1) / 2);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 18px Segoe UI";
      ctx.textAlign = "right";
      ctx.fillText(s.label, r - 14, 6);
      ctx.restore();
    });
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(cx, cy, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d13438";
    ctx.beginPath();
    ctx.moveTo(cx, cy - r - 6);
    ctx.lineTo(cx - 12, cy - r - 26);
    ctx.lineTo(cx + 12, cy - r - 26);
    ctx.closePath();
    ctx.fill();
  }
  el.querySelector("#whSpin").onclick = () => {
    if (spinning) return;
    spinning = true;
    const target = angle + Math.PI * 2 * (3 + Math.random() * 2) + Math.random() * Math.PI * 2;
    const start = angle;
    const startTime = performance.now();
    const dur = 2500;
    function anim(now) {
      const t = Math.min(1, (now - startTime) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      angle = start + (target - start) * ease;
      draw();
      if (t < 1) requestAnimationFrame(anim);
      else {
        spinning = false;
        const norm = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const idx = Math.floor(norm / ((Math.PI * 2) / SECTORS.length)) % SECTORS.length;
        const prize = parseInt(SECTORS[idx].label, 10);
        score += prize;
        el.querySelector("#whScore").textContent = score;
        el.querySelector("#whMsg").textContent = "🎉 Вы выиграли " + prize + " очков!";
        round++;
        el.querySelector("#whRound").textContent = round;
        Sound.win();
      }
    }
    requestAnimationFrame(anim);
  };
  draw();
};

/* ---------- Викторина ---------- */
const QUIZ = [
  { q: "Какая ОС работает прямо в браузере?", a: ["Windows 12", "Linux", "macOS", "Android"], c: 0 },
  { q: "Сколько игр в Windows 12?", a: ["5", "11", "20", "3"], c: 1 },
  { q: "Как называется ИИ-ассистент?", a: ["Siri", "Alexa", "Copilot", "Chat"], c: 2 },
  { q: "Какая клавиша открывает «Пуск»?", a: ["Esc", "Win", "Tab", "F1"], c: 1 },
  { q: "В каком файле вся система?", a: ["index.html", "main.exe", "os.txt", "win.sys"], c: 0 },
  { q: "Сколько приложений в системе?", a: ["10", "30", "59+", "100"], c: 2 },
  { q: "Как открыть Терминал?", a: ["Win+R", "F5", "Alt+F4", "Ctrl+P"], c: 0 },
  { q: "Что делает Win+D?", a: ["Удаляет файлы", "Показывает рабочий стол", "Выключает ПК", "Открывает браузер"], c: 1 },
];
AppRenderers.quiz = function () {
  return (
    "<div class='app' style='flex-direction:column'>" +
    "<div class='toolbar'><span style='font-size:15px;font-weight:600'>❓ Викторина</span><span style='font-size:12px;color:var(--text2)'>Windows 12</span><span style='margin-left:auto;font-size:13px'>Счёт: <b id='qzScore'>0</b></span></div>" +
    "<div class='content' id='qzBody'></div>" +
    "</div>"
  );
};
AppInits.quiz = function (el) {
  let idx = 0,
    score = 0;
  const body = el.querySelector("#qzBody");
  function show() {
    if (idx >= QUIZ.length) {
      body.innerHTML =
        "<div class='empty'><div class='ic'>🏆</div><p>Викторина завершена!<br>Ваш счёт: <b>" + score + "/" + QUIZ.length + "</b></p><button class='btn-primary' id='qzAgain' style='margin-top:14px'>↺ Играть снова</button></div>";
      el.querySelector("#qzAgain").onclick = () => {
        idx = 0;
        score = 0;
        el.querySelector("#qzScore").textContent = "0";
        show();
      };
      return;
    }
    const q = QUIZ[idx];
    body.innerHTML =
      "<div style='font-size:13px;color:var(--text2);margin-bottom:8px'>Вопрос " + (idx + 1) + " из " + QUIZ.length + "</div>" +
      "<h2 style='font-size:19px;margin-bottom:16px'>" + q.q + "</h2>" +
      q.a.map((a, i) => "<button class='btn-ghost' data-i='" + i + "' style='display:block;width:100%;text-align:left;margin-bottom:8px;padding:13px 18px'>" + a + "</button>").join("");
    body.querySelectorAll("[data-i]").forEach((b) =>
      (b.onclick = () => {
        if (+b.dataset.i === q.c) {
          score++;
          el.querySelector("#qzScore").textContent = score;
          b.style.background = "#107c10";
          b.style.color = "#fff";
          Sound.success();
        } else {
          b.style.background = "#d13438";
          b.style.color = "#fff";
          Sound.error();
        }
        idx++;
        setTimeout(show, 700);
      })
    );
  }
  show();
};
