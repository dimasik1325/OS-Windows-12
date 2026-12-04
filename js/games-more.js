/* ============================================================
   WINDOWS 12 — GAMES-MORE.JS
   Дополнительные игры: Шашки, Морской бой, Птичка (Flappy),
   Арканоид (Breakout), Пинг-понг (Pong).
   ============================================================ */

/* ---------- Шашки ---------- */
AppRenderers.checkers = function () {
  return (
    "<div class='g2048-wrap'>" +
    "<div class='g2048-head'><span class='stat' id='chkStatus'>Ваш ход: ⚪</span><button class='btn-primary' id='chkNew' style='padding:8px 20px'>↺ Новая</button></div>" +
    "<div id='chkBoard' style='display:grid;grid-template-columns:repeat(8,52px);gap:0;border:4px solid var(--border);border-radius:8px;overflow:hidden'></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Вы — ⚪ (снизу), компьютер — ⚫. Кликните по фигуре, затем по клетке.</div>" +
    "</div>"
  );
};
AppInits.checkers = function (el) {
  let board,
    turn,
    selected,
    over;
  function newGame() {
    board = Array.from({ length: 8 }, () => Array(8).fill(""));
    for (let y = 0; y < 3; y++)
      for (let x = 0; x < 8; x++) if ((x + y) % 2 === 1) board[y][x] = "b";
    for (let y = 5; y < 8; y++)
      for (let x = 0; x < 8; x++) if ((x + y) % 2 === 1) board[y][x] = "w";
    turn = "w";
    selected = null;
    over = false;
    el.querySelector("#chkStatus").textContent = "Ваш ход: ⚪";
    render();
  }
  function render() {
    const bd = el.querySelector("#chkBoard");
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
        d.textContent = v === "w" ? "⚪" : v === "b" ? "⚫" : v === "W" ? "♔" : v === "B" ? "♚" : "";
        d.onclick = () => clickCell(x, y);
        bd.appendChild(d);
      }
  }
  function movesFor(x, y) {
    const v = board[y][x];
    if (!v) return [];
    const isWhite = v === "w" || v === "W";
    const dirs = [];
    const fwd = isWhite ? -1 : 1;
    dirs.push([x - 1, y + fwd], [x + 1, y + fwd]);
    if (v === "W" || v === "B") dirs.push([x - 1, y - fwd], [x + 1, y - fwd]);
    const res = [];
    for (const [nx, ny] of dirs) {
      if (nx < 0 || ny < 0 || nx >= 8 || ny >= 8) continue;
      if (!board[ny][nx]) res.push([nx, ny, null]);
      else if (board[ny][nx] !== v && board[ny][nx].toLowerCase() !== v.toLowerCase()) {
        const jx = nx + (nx - x);
        const jy = ny + (ny - y);
        if (jx >= 0 && jy >= 0 && jx < 8 && jy < 8 && !board[jy][jx]) res.push([jx, jy, [nx, ny]]);
      }
    }
    return res;
  }
  function clickCell(x, y) {
    if (over || turn !== "w") return;
    const v = board[y][x];
    if (selected) {
      const moves = movesFor(selected[0], selected[1]);
      const m = moves.find((mm) => mm[0] === x && mm[1] === y);
      if (m) {
        board[y][x] = board[selected[1]][selected[0]];
        board[selected[1]][selected[0]] = "";
        if (m[2]) board[m[2][1]][m[2][0]] = "";
        if (y === 0 && board[y][x] === "w") board[y][x] = "W";
        selected = null;
        turn = "b";
        el.querySelector("#chkStatus").textContent = "Ход компьютера...";
        render();
        setTimeout(compMove, 500);
        return;
      }
    }
    if (v && (v === "w" || v === "W")) {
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
      for (let x = 0; x < 8; x++) if (board[y][x] === "b" || board[y][x] === "B") movesFor(x, y).forEach((m) => all.push({ from: [x, y], to: m }));
    if (!all.length) {
      over = true;
      el.querySelector("#chkStatus").textContent = "Вы победили! 🎉";
      toast("⚫", "Шашки", "Вы победили!");
      Sound.win();
      return;
    }
    const m = pick(all);
    board[m.to[1]][m.to[0]] = board[m.from[1]][m.from[0]];
    board[m.from[1]][m.from[0]] = "";
    if (m.to[2]) board[m.to[2][1]][m.to[2][0]] = "";
    if (m.to[1] === 7 && board[m.to[1]][m.to[0]] === "b") board[m.to[1]][m.to[0]] = "B";
    turn = "w";
    el.querySelector("#chkStatus").textContent = "Ваш ход: ⚪";
    render();
  }
  el.querySelector("#chkNew").onclick = newGame;
  newGame();
};

/* ---------- Морской бой ---------- */
AppRenderers.battleship = function () {
  return (
    "<div class='g2048-wrap'>" +
    "<div class='g2048-head'><span class='stat' id='bsStatus'>Стреляйте по полю!</span><button class='btn-primary' id='bsNew' style='padding:8px 20px'>↺ Новая</button></div>" +
    "<div id='bsBoard' style='display:grid;grid-template-columns:repeat(10,38px);gap:2px;background:var(--hover);padding:8px;border-radius:10px;border:1px solid var(--border)'></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Потоплено: <b id='bsSunk'>0</b>/10 · Выстрелов: <b id='bsShots'>0</b></div>" +
    "</div>"
  );
};
AppInits.battleship = function (el) {
  let ships,
    shots,
    sunk,
    over;
  function newGame() {
    ships = Array.from({ length: 10 }, () => Array(10).fill(false));
    shots = Array.from({ length: 10 }, () => Array(10).fill(false));
    const sizes = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1];
    for (const sz of sizes) {
      let placed = false;
      while (!placed) {
        const horiz = Math.random() < 0.5;
        const x = randInt(0, horiz ? 10 - sz : 9);
        const y = randInt(0, horiz ? 9 : 10 - sz);
        let ok = true;
        for (let i = 0; i < sz; i++) {
          const nx = horiz ? x + i : x;
          const ny = horiz ? y : y + i;
          if (ships[ny][nx]) {
            ok = false;
            break;
          }
        }
        if (!ok) continue;
        for (let i = 0; i < sz; i++) ships[horiz ? y : y + i][horiz ? x + i : x] = true;
        placed = true;
      }
    }
    sunk = 0;
    over = false;
    el.querySelector("#bsSunk").textContent = "0";
    el.querySelector("#bsShots").textContent = "0";
    el.querySelector("#bsStatus").textContent = "Стреляйте по полю!";
    render();
  }
  function render() {
    const bd = el.querySelector("#bsBoard");
    bd.innerHTML = "";
    for (let y = 0; y < 10; y++)
      for (let x = 0; x < 10; x++) {
        const d = document.createElement("button");
        d.style.cssText = "width:38px;height:38px;border-radius:6px;border:1px solid var(--border);background:var(--win-bg2);font-size:16px;cursor:pointer";
        if (shots[y][x]) {
          d.textContent = ships[y][x] ? "💥" : "💧";
          d.style.background = ships[y][x] ? "#f8d7da" : "var(--hover)";
          d.style.cursor = "default";
        }
        d.onclick = () => shoot(x, y);
        bd.appendChild(d);
      }
  }
  function shoot(x, y) {
    if (over || shots[y][x]) return;
    shots[y][x] = true;
    const total = +el.querySelector("#bsShots").textContent + 1;
    el.querySelector("#bsShots").textContent = total;
    if (ships[y][x]) {
      sunk++;
      el.querySelector("#bsSunk").textContent = sunk;
      Sound.beep(440, 0.15, "sawtooth", 0.12);
      el.querySelector("#bsStatus").textContent = "Попадание! 🎯";
      if (sunk === 20) {
        over = true;
        el.querySelector("#bsStatus").textContent = "Все корабли потоплены! 🏆";
        toast("🚢", "Морской бой", "Победа за " + total + " выстрелов!");
        Sound.win();
      }
    } else {
      Sound.beep(220, 0.1, "sine", 0.08);
      el.querySelector("#bsStatus").textContent = "Мимо... Стреляйте ещё!";
    }
    render();
  }
  el.querySelector("#bsNew").onclick = newGame;
  newGame();
};

/* ---------- Птичка (Flappy) ---------- */
AppRenderers.flappy = function () {
  return (
    "<div class='snake-wrap'>" +
    "<div class='snake-info'><span>Счёт: <b id='flScore'>0</b></span><span>Рекорд: <b id='flBest'>0</b></span></div>" +
    "<canvas id='flCanvas' width='360' height='420' style='background:linear-gradient(#4cc2ff,#b8e6ff);border-radius:12px'></canvas>" +
    "<div class='snake-btns'><button id='flStart'>▶ Играть</button><button class='ghost' id='flReset'>↺ Заново</button></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Пробел / клик — взмах · Не врезайтесь в трубы!</div>" +
    "</div>"
  );
};
AppInits.flappy = function (el) {
  const cv = el.querySelector("#flCanvas");
  const ctx = cv.getContext("2d");
  let birdY,
    vel,
    pipes,
    score,
    best = +(localStorage.getItem("win12_flappy_best") || 0),
    timer = null,
    playing = false;
  el.querySelector("#flBest").textContent = best;
  function reset() {
    birdY = 210;
    vel = 0;
    pipes = [{ x: 380, gapY: 210 }];
    score = 0;
    el.querySelector("#flScore").textContent = "0";
    draw();
  }
  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#107c10";
    pipes.forEach((p) => {
      ctx.fillRect(p.x, 0, 60, p.gapY - 70);
      ctx.fillRect(p.x, p.gapY + 70, 60, cv.height - p.gapY - 70);
    });
    ctx.font = "34px serif";
    ctx.textAlign = "center";
    ctx.fillText("🐤", 80, birdY);
    if (!playing) {
      ctx.fillStyle = "rgba(0,0,0,.45)";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 22px Segoe UI";
      ctx.fillText(score > 0 ? "Игра окончена" : "Птичка", cv.width / 2, cv.height / 2 - 8);
      ctx.font = "14px Segoe UI";
      ctx.fillText("Нажмите «Играть» или пробел", cv.width / 2, cv.height / 2 + 18);
    }
  }
  function step() {
    vel += 0.5;
    birdY += vel;
    pipes.forEach((p) => (p.x -= 3));
    if (pipes.length && pipes[0].x < -60) {
      pipes.shift();
      pipes.push({ x: 380, gapY: randInt(120, 300) });
      score++;
      el.querySelector("#flScore").textContent = score;
      Sound.beep(990, 0.06, "sine", 0.07);
    }
    if (birdY < 0 || birdY > cv.height) return gameOver();
    for (const p of pipes) {
      if (80 > p.x && 80 < p.x + 60 && (birdY < p.gapY - 70 || birdY > p.gapY + 70)) return gameOver();
    }
    draw();
  }
  function gameOver() {
    playing = false;
    clearInterval(timer);
    if (score > best) {
      best = score;
      localStorage.setItem("win12_flappy_best", best);
      el.querySelector("#flBest").textContent = best;
    }
    draw();
    toast("🐤", "Птичка", "Счёт: " + score + " · Рекорд: " + best);
    Sound.gameOver();
  }
  function start() {
    if (playing) return;
    playing = true;
    reset();
    timer = setInterval(step, 1000 / 60);
  }
  function flap() {
    if (!playing) {
      start();
      return;
    }
    vel = -9;
  }
  el.querySelector("#flStart").onclick = start;
  el.querySelector("#flReset").onclick = () => {
    clearInterval(timer);
    playing = false;
    reset();
  };
  cv.onclick = flap;
  function onKey(e) {
    if (!state.windows.flappy || state.activeWin !== "flappy") return;
    if (e.key === " ") {
      e.preventDefault();
      flap();
    }
  }
  addEventListener("keydown", onKey);
  state.windows.flappy._cleanup = () => {
    clearInterval(timer);
    removeEventListener("keydown", onKey);
  };
  reset();
};

/* ---------- Арканоид (Breakout) ---------- */
AppRenderers.breakout = function () {
  return (
    "<div class='snake-wrap'>" +
    "<div class='snake-info'><span>Счёт: <b id='brScore'>0</b></span><span>Жизни: <b id='brLives'>3</b></span></div>" +
    "<canvas id='brCanvas' width='420' height='420' style='background:#0f172a;border-radius:12px'></canvas>" +
    "<div class='snake-btns'><button id='brStart'>▶ Играть</button><button class='ghost' id='brReset'>↺ Заново</button></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Мышь / стрелки — движение платформы</div>" +
    "</div>"
  );
};
AppInits.breakout = function (el) {
  const cv = el.querySelector("#brCanvas");
  const ctx = cv.getContext("2d");
  let ball,
    paddleX,
    bricks,
    score,
    lives,
    timer = null,
    playing = false;
  function reset() {
    ball = { x: 210, y: 360, dx: 3, dy: -3 };
    paddleX = 170;
    bricks = [];
    const colors = ["#e74856", "#ffb900", "#107c10", "#0067c0", "#8764b8"];
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 8; c++) bricks.push({ x: 10 + c * 51, y: 40 + r * 22, w: 46, h: 16, color: colors[r], alive: true });
    score = 0;
    lives = 3;
    el.querySelector("#brScore").textContent = "0";
    el.querySelector("#brLives").textContent = "3";
    draw();
  }
  function draw() {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, cv.width, cv.height);
    bricks.forEach((b) => {
      if (!b.alive) return;
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x, b.y, b.w, b.h);
    });
    ctx.fillStyle = "#4cc2ff";
    ctx.fillRect(paddleX, 400, 80, 10);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, 7, 0, Math.PI * 2);
    ctx.fill();
    if (!playing) {
      ctx.fillStyle = "rgba(0,0,0,.5)";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 20px Segoe UI";
      ctx.textAlign = "center";
      ctx.fillText("Арканоид", cv.width / 2, cv.height / 2);
      ctx.font = "14px Segoe UI";
      ctx.fillText("Нажмите «Играть»", cv.width / 2, cv.height / 2 + 22);
    }
  }
  function step() {
    ball.x += ball.dx;
    ball.y += ball.dy;
    if (ball.x < 7 || ball.x > cv.width - 7) ball.dx *= -1;
    if (ball.y < 7) ball.dy *= -1;
    if (ball.y > 400 && ball.x > paddleX && ball.x < paddleX + 80) ball.dy *= -1;
    if (ball.y > cv.height) {
      lives--;
      el.querySelector("#brLives").textContent = lives;
      if (lives <= 0) return gameOver();
      ball = { x: 210, y: 360, dx: 3, dy: -3 };
    }
    for (const b of bricks) {
      if (!b.alive) continue;
      if (ball.x > b.x && ball.x < b.x + b.w && ball.y > b.y && ball.y < b.y + b.h) {
        b.alive = false;
        ball.dy *= -1;
        score += 10;
        el.querySelector("#brScore").textContent = score;
        Sound.beep(880, 0.06, "sine", 0.07);
        break;
      }
    }
    if (bricks.every((b) => !b.alive)) {
      toast("🧱", "Арканоид", "Все кирпичи разбиты! Счёт: " + score);
      Sound.win();
      playing = false;
      clearInterval(timer);
    }
    draw();
  }
  function gameOver() {
    playing = false;
    clearInterval(timer);
    draw();
    toast("🧱", "Арканоид", "Игра окончена. Счёт: " + score);
    Sound.gameOver();
  }
  function start() {
    if (playing) return;
    playing = true;
    reset();
    timer = setInterval(step, 1000 / 60);
  }
  el.querySelector("#brStart").onclick = start;
  el.querySelector("#brReset").onclick = () => {
    clearInterval(timer);
    playing = false;
    reset();
  };
  cv.addEventListener("mousemove", (e) => {
    const r = cv.getBoundingClientRect();
    paddleX = clamp(((e.clientX - r.left) * cv.width) / r.width - 40, 0, cv.width - 80);
    if (!playing) draw();
  });
  function onKey(e) {
    if (!state.windows.breakout || state.activeWin !== "breakout") return;
    if (e.key === "ArrowLeft") paddleX = clamp(paddleX - 20, 0, cv.width - 80);
    if (e.key === "ArrowRight") paddleX = clamp(paddleX + 20, 0, cv.width - 80);
    if (!playing) draw();
  }
  addEventListener("keydown", onKey);
  state.windows.breakout._cleanup = () => {
    clearInterval(timer);
    removeEventListener("keydown", onKey);
  };
  reset();
};

/* ---------- Пинг-понг (Pong) ---------- */
AppRenderers.pong = function () {
  return (
    "<div class='snake-wrap'>" +
    "<div class='snake-info'><span>Вы: <b id='pgYou'>0</b></span><span>Компьютер: <b id='pgCpu'>0</b></span></div>" +
    "<canvas id='pgCanvas' width='420' height='360' style='background:#0f172a;border-radius:12px'></canvas>" +
    "<div class='snake-btns'><button id='pgStart'>▶ Играть</button><button class='ghost' id='pgReset'>↺ Заново</button></div>" +
    "<div style='font-size:12px;color:var(--text2)'>W/S или стрелки — движение · До 5 очков</div>" +
    "</div>"
  );
};
AppInits.pong = function (el) {
  const cv = el.querySelector("#pgCanvas");
  const ctx = cv.getContext("2d");
  let ball,
    youY,
    cpuY,
    youScore,
    cpuScore,
    timer = null,
    playing = false;
  function reset() {
    ball = { x: 210, y: 180, dx: 4, dy: 3 };
    youY = 150;
    cpuY = 150;
    youScore = 0;
    cpuScore = 0;
    el.querySelector("#pgYou").textContent = "0";
    el.querySelector("#pgCpu").textContent = "0";
    draw();
  }
  function draw() {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "rgba(255,255,255,.2)";
    ctx.fillRect(cv.width / 2 - 1, 0, 2, cv.height);
    ctx.fillStyle = "#4cc2ff";
    ctx.fillRect(10, youY, 10, 60);
    ctx.fillStyle = "#e74856";
    ctx.fillRect(cv.width - 20, cpuY, 10, 60);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "bold 28px Segoe UI";
    ctx.textAlign = "center";
    ctx.fillText(youScore + " : " + cpuScore, cv.width / 2, 40);
    if (!playing) {
      ctx.fillStyle = "rgba(0,0,0,.5)";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 20px Segoe UI";
      ctx.fillText("Пинг-понг", cv.width / 2, cv.height / 2);
      ctx.font = "14px Segoe UI";
      ctx.fillText("Нажмите «Играть»", cv.width / 2, cv.height / 2 + 22);
    }
  }
  function step() {
    ball.x += ball.dx;
    ball.y += ball.dy;
    if (ball.y < 7 || ball.y > cv.height - 7) ball.dy *= -1;
    if (ball.x < 30 && ball.y > youY && ball.y < youY + 60) ball.dx *= -1;
    if (ball.x > cv.width - 30 && ball.y > cpuY && ball.y < cpuY + 60) ball.dx *= -1;
    cpuY += clamp(ball.y - 30 - cpuY, -4, 4);
    if (ball.x < 0) {
      cpuScore++;
      el.querySelector("#pgCpu").textContent = cpuScore;
      ball = { x: 210, y: 180, dx: 4, dy: 3 };
      if (cpuScore >= 5) return gameOver(false);
    }
    if (ball.x > cv.width) {
      youScore++;
      el.querySelector("#pgYou").textContent = youScore;
      ball = { x: 210, y: 180, dx: -4, dy: 3 };
      if (youScore >= 5) return gameOver(true);
    }
    draw();
  }
  function gameOver(won) {
    playing = false;
    clearInterval(timer);
    draw();
    toast("🏓", "Пинг-понг", won ? "Вы победили! 🎉" : "Победил компьютер 😢");
    if (won) Sound.win();
    else Sound.gameOver();
  }
  function start() {
    if (playing) return;
    playing = true;
    reset();
    timer = setInterval(step, 1000 / 60);
  }
  el.querySelector("#pgStart").onclick = start;
  el.querySelector("#pgReset").onclick = () => {
    clearInterval(timer);
    playing = false;
    reset();
  };
  function onKey(e) {
    if (!state.windows.pong || state.activeWin !== "pong") return;
    const k = e.key.toLowerCase();
    if (k === "w" || k === "arrowup") youY = clamp(youY - 18, 0, cv.height - 60);
    if (k === "s" || k === "arrowdown") youY = clamp(youY + 18, 0, cv.height - 60);
    if (!playing) draw();
  }
  addEventListener("keydown", onKey);
  state.windows.pong._cleanup = () => {
    clearInterval(timer);
    removeEventListener("keydown", onKey);
  };
  reset();
};
