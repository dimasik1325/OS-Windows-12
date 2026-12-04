/* ============================================================
   WINDOWS 12 — GAMES.JS
   Змейка, Сапёр, Тетрис, 2048, Пары, Крестики-нолики.
   ============================================================ */

/* ---------- Змейка ---------- */
AppRenderers.snake = function () {
  return (
    "<div class='snake-wrap'>" +
    "<div class='snake-info'><span>Счёт: <b id='snakeScore'>0</b></span><span>Рекорд: <b id='snakeBest'>0</b></span></div>" +
    "<canvas id='snakeCanvas' width='360' height='360'></canvas>" +
    "<div class='snake-btns'><button id='snakeStart'>▶ Играть</button><button class='ghost' id='snakeReset'>↺ Заново</button></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Управление: стрелки или WASD</div>" +
    "</div>"
  );
};
AppInits.snake = function (el) {
  const cv = el.querySelector("#snakeCanvas");
  const ctx = cv.getContext("2d");
  const N = 18;
  const cell = cv.width / N;
  let snake,
    dir,
    food,
    score,
    best = +(localStorage.getItem("win12_snake_best") || 0),
    timer = null,
    alive = false;
  el.querySelector("#snakeBest").textContent = best;
  function reset() {
    snake = [
      { x: 9, y: 9 },
      { x: 8, y: 9 },
      { x: 7, y: 9 },
    ];
    dir = { x: 1, y: 0 };
    score = 0;
    el.querySelector("#snakeScore").textContent = "0";
    placeFood();
    draw();
  }
  function placeFood() {
    do {
      food = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
    } while (snake.some((s) => s.x === food.x && s.y === food.y));
  }
  function draw() {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#f43f5e";
    ctx.beginPath();
    ctx.arc(food.x * cell + cell / 2, food.y * cell + cell / 2, cell / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
    snake.forEach((s, i) => {
      ctx.fillStyle = i === 0 ? "#4ade80" : "#22c55e";
      ctx.fillRect(s.x * cell + 1, s.y * cell + 1, cell - 2, cell - 2);
    });
    if (!alive) {
      ctx.fillStyle = "rgba(0,0,0,.55)";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 22px Segoe UI";
      ctx.textAlign = "center";
      ctx.fillText(alive === false && score > 0 ? "Игра окончена" : "Змейка", cv.width / 2, cv.height / 2 - 8);
      ctx.font = "14px Segoe UI";
      ctx.fillText("Нажмите «Играть»", cv.width / 2, cv.height / 2 + 18);
    }
  }
  function step() {
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (head.x < 0 || head.y < 0 || head.x >= N || head.y >= N || snake.some((s) => s.x === head.x && s.y === head.y)) {
      gameOver();
      return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score++;
      el.querySelector("#snakeScore").textContent = score;
      placeFood();
      Sound.beep(990, 0.07, "sine", 0.08);
    } else snake.pop();
    draw();
  }
  function gameOver() {
    alive = false;
    clearInterval(timer);
    if (score > best) {
      best = score;
      localStorage.setItem("win12_snake_best", best);
      el.querySelector("#snakeBest").textContent = best;
    }
    draw();
    toast("🐍", "Игра окончена", "Счёт: " + score + " · Рекорд: " + best);
    Sound.gameOver();
  }
  function start() {
    if (alive) return;
    alive = true;
    reset();
    timer = setInterval(step, 130);
  }
  el.querySelector("#snakeStart").onclick = start;
  el.querySelector("#snakeReset").onclick = () => {
    clearInterval(timer);
    alive = false;
    reset();
  };
  function onKey(e) {
    if (!state.windows.snake || state.activeWin !== "snake") return;
    const k = e.key.toLowerCase();
    const map = { arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] };
    if (map[k]) {
      e.preventDefault();
      const p = map[k];
      if (!(p[0] === -dir.x && p[1] === -dir.y)) {
        dir = { x: p[0], y: p[1] };
        if (!alive) start();
      }
    }
  }
  addEventListener("keydown", onKey);
  state.windows.snake._cleanup = () => {
    clearInterval(timer);
    removeEventListener("keydown", onKey);
  };
  reset();
};

/* ---------- Сапёр ---------- */
AppRenderers.minesweeper = function () {
  return (
    "<div class='mines-wrap'>" +
    "<div class='mines-head'><span class='stat'>💣 Мин: <b id='minesLeft'>10</b></span><span class='stat'>⏱ <b id='minesTime'>0</b> сек</span><button class='btn-primary' id='minesNew' style='padding:8px 20px'>↺ Новая игра</button></div>" +
    "<div class='mines-diff'><button data-d='easy' class='sel'>Лёгкий 9×9</button><button data-d='med'>Средний 12×12</button><button data-d='hard'>Сложный 16×16</button></div>" +
    "<div class='mines-board' id='minesBoard'></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Левый клик — открыть · Правый клик — флаг</div>" +
    "</div>"
  );
};
AppInits.minesweeper = function (el) {
  const boardEl = el.querySelector("#minesBoard");
  let size = 9,
    minesCount = 10,
    board = [],
    opened = 0,
    flags = 0,
    started = false,
    over = false,
    timer = null,
    seconds = 0;
  function newGame(sz, mc) {
    size = sz;
    minesCount = mc;
    board = Array.from({ length: size }, () => Array.from({ length: size }, () => ({ mine: false, open: false, flag: false, n: 0 })));
    let placed = 0;
    while (placed < minesCount) {
      const x = randInt(0, size - 1);
      const y = randInt(0, size - 1);
      if (!board[y][x].mine) {
        board[y][x].mine = true;
        placed++;
      }
    }
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        if (board[y][x].mine) continue;
        let n = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx,
              ny = y + dy;
            if (nx >= 0 && ny >= 0 && nx < size && ny < size && board[ny][nx].mine) n++;
          }
        board[y][x].n = n;
      }
    opened = 0;
    flags = 0;
    started = false;
    over = false;
    seconds = 0;
    clearInterval(timer);
    el.querySelector("#minesTime").textContent = "0";
    el.querySelector("#minesLeft").textContent = minesCount;
    render();
  }
  function render() {
    boardEl.style.gridTemplateColumns = "repeat(" + size + ", 30px)";
    boardEl.innerHTML = "";
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const c = board[y][x];
        const d = document.createElement("button");
        d.className = "mcell" + (c.open ? " open" : "") + (c.mine && c.open ? " mine" : "") + (c.flag ? " flagged" : "") + (c.n ? " n" + c.n : "");
        d.textContent = c.open ? (c.mine ? "💣" : c.n || "") : c.flag ? "🚩" : "";
        d.dataset.x = x;
        d.dataset.y = y;
        d.onclick = () => openCell(x, y);
        d.oncontextmenu = (e) => {
          e.preventDefault();
          toggleFlag(x, y);
        };
        boardEl.appendChild(d);
      }
  }
  function startTimer() {
    if (started) return;
    started = true;
    timer = setInterval(() => {
      seconds++;
      el.querySelector("#minesTime").textContent = seconds;
    }, 1000);
  }
  function openCell(x, y) {
    if (over) return;
    const c = board[y][x];
    if (c.open || c.flag) return;
    startTimer();
    if (c.mine) {
      c.open = true;
      over = true;
      clearInterval(timer);
      board.flat().forEach((cell) => {
        if (cell.mine) cell.open = true;
      });
      render();
      toast("💣", "Бум!", "Вы подорвались. Попробуйте ещё раз!");
      Sound.gameOver();
      return;
    }
    flood(x, y);
    opened = board.flat().filter((cell) => cell.open).length;
    render();
    if (opened === size * size - minesCount) {
      over = true;
      clearInterval(timer);
      toast("🏆", "Победа!", "Все мины найдены за " + seconds + " сек!");
      Sound.win();
    }
  }
  function flood(x, y) {
    const c = board[y][x];
    if (c.open || c.flag) return;
    c.open = true;
    if (c.n === 0) {
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx,
            ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < size && ny < size) flood(nx, ny);
        }
    }
  }
  function toggleFlag(x, y) {
    if (over) return;
    const c = board[y][x];
    if (c.open) return;
    c.flag = !c.flag;
    flags += c.flag ? 1 : -1;
    el.querySelector("#minesLeft").textContent = minesCount - flags;
    render();
  }
  el.querySelector("#minesNew").onclick = () => newGame(size, minesCount);
  el.querySelectorAll(".mines-diff button").forEach((b) =>
    (b.onclick = () => {
      el.querySelectorAll(".mines-diff button").forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel");
      if (b.dataset.d === "easy") newGame(9, 10);
      else if (b.dataset.d === "med") newGame(12, 22);
      else newGame(16, 40);
    })
  );
  newGame(9, 10);
  state.windows.minesweeper._cleanup = () => clearInterval(timer);
};

/* ---------- Тетрис ---------- */
AppRenderers.tetris = function () {
  return (
    "<div class='tetris-wrap'>" +
    "<canvas id='tetrisCanvas' width='240' height='480'></canvas>" +
    "<div class='tetris-side'>" +
    "<div class='box'><div class='lb'>Счёт</div><div class='vl' id='tetScore'>0</div></div>" +
    "<div class='box'><div class='lb'>Линии</div><div class='vl' id='tetLines'>0</div></div>" +
    "<div class='box'><div class='lb'>Уровень</div><div class='vl' id='tetLevel'>1</div></div>" +
    "<div class='box'><div class='lb'>Следующая</div><canvas id='tetrisNext' width='96' height='96'></canvas></div>" +
    "<button class='btn-primary' id='tetStart' style='width:100%'>▶ Старт</button>" +
    "<div class='tetris-btns'><span></span><button data-k='up'>⬆</button><span></span><button data-k='left'>⬅</button><button data-k='down'>⬇</button><button data-k='right'>➡</button></div>" +
    "</div></div>"
  );
};
AppInits.tetris = function (el) {
  const cv = el.querySelector("#tetrisCanvas");
  const ctx = cv.getContext("2d");
  const nextCv = el.querySelector("#tetrisNext");
  const nctx = nextCv.getContext("2d");
  const COLS = 10,
    ROWS = 20,
    CELL = 24;
  const SHAPES = [
    [[1, 1, 1, 1]],
    [
      [1, 1],
      [1, 1],
    ],
    [
      [0, 1, 0],
      [1, 1, 1],
    ],
    [
      [0, 1, 1],
      [1, 1, 0],
    ],
    [
      [1, 1, 0],
      [0, 1, 1],
    ],
    [
      [1, 0, 0],
      [1, 1, 1],
    ],
    [
      [0, 0, 1],
      [1, 1, 1],
    ],
  ];
  const COLORS = ["#00adef", "#ffb900", "#8764b8", "#107c10", "#e74856", "#ca5010", "#038387"];
  let grid,
    cur,
    curColor,
    next,
    nextColor,
    score,
    lines,
    level,
    timer = null,
    playing = false;
  function emptyGrid() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  }
  function randomPiece() {
    const i = randInt(0, SHAPES.length - 1);
    return { shape: SHAPES[i], color: COLORS[i] };
  }
  function spawn() {
    cur = next || randomPiece();
    curColor = nextColor || cur.color;
    next = randomPiece();
    nextColor = next.color;
    cur.x = Math.floor((COLS - cur.shape[0].length) / 2);
    cur.y = 0;
    drawNext();
    if (collides(cur.shape, cur.x, cur.y)) gameOver();
  }
  function collides(shape, px, py) {
    for (let y = 0; y < shape.length; y++)
      for (let x = 0; x < shape[y].length; x++) {
        if (!shape[y][x]) continue;
        const nx = px + x,
          ny = py + y;
        if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
        if (ny >= 0 && grid[ny][nx]) return true;
      }
    return false;
  }
  function merge() {
    cur.shape.forEach((row, y) =>
      row.forEach((v, x) => {
        if (v) grid[cur.y + y][cur.x + x] = curColor;
      })
    );
  }
  function clearLines() {
    let cleared = 0;
    for (let y = ROWS - 1; y >= 0; y--) {
      if (grid[y].every((v) => v)) {
        grid.splice(y, 1);
        grid.unshift(Array(COLS).fill(0));
        cleared++;
        y++;
      }
    }
    if (cleared) {
      lines += cleared;
      score += cleared * 100 * level;
      level = Math.floor(lines / 10) + 1;
      el.querySelector("#tetScore").textContent = score;
      el.querySelector("#tetLines").textContent = lines;
      el.querySelector("#tetLevel").textContent = level;
      Sound.beep(880, 0.1, "sine", 0.1);
    }
  }
  function rotate() {
    const rotated = cur.shape[0].map((_, i) => cur.shape.map((row) => row[i]).reverse());
    if (!collides(rotated, cur.x, cur.y)) cur.shape = rotated;
  }
  function step() {
    if (!collides(cur.shape, cur.x, cur.y + 1)) cur.y++;
    else {
      merge();
      clearLines();
      spawn();
    }
    draw();
  }
  function drawCell(c, x, y, cell, ctx2) {
    ctx2.fillStyle = c;
    ctx2.fillRect(x * cell + 1, y * cell + 1, cell - 2, cell - 2);
  }
  function draw() {
    ctx.fillStyle = "#0b1020";
    ctx.fillRect(0, 0, cv.width, cv.height);
    grid.forEach((row, y) =>
      row.forEach((v, x) => {
        if (v) drawCell(v, x, y, CELL, ctx);
      })
    );
    if (cur)
      cur.shape.forEach((row, y) =>
        row.forEach((v, x) => {
          if (v) drawCell(curColor, cur.x + x, cur.y + y, CELL, ctx);
        })
      );
  }
  function drawNext() {
    nctx.fillStyle = "#0b1020";
    nctx.fillRect(0, 0, nextCv.width, nextCv.height);
    const s = next.shape;
    const offX = (4 - s[0].length) * 12;
    const offY = (4 - s.length) * 12;
    s.forEach((row, y) =>
      row.forEach((v, x) => {
        if (v) {
          nctx.fillStyle = nextColor;
          nctx.fillRect(offX + x * 24 + 1, offY + y * 24 + 1, 22, 22);
        }
      })
    );
  }
  function gameOver() {
    playing = false;
    clearInterval(timer);
    ctx.fillStyle = "rgba(0,0,0,.6)";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 20px Segoe UI";
    ctx.textAlign = "center";
    ctx.fillText("Игра окончена", cv.width / 2, cv.height / 2);
    ctx.font = "14px Segoe UI";
    ctx.fillText("Счёт: " + score, cv.width / 2, cv.height / 2 + 24);
    toast("🧱", "Тетрис", "Игра окончена. Счёт: " + score);
    Sound.gameOver();
  }
  function start() {
    grid = emptyGrid();
    score = 0;
    lines = 0;
    level = 1;
    next = null;
    nextColor = null;
    el.querySelector("#tetScore").textContent = "0";
    el.querySelector("#tetLines").textContent = "0";
    el.querySelector("#tetLevel").textContent = "1";
    spawn();
    playing = true;
    clearInterval(timer);
    timer = setInterval(step, 700);
  }
  el.querySelector("#tetStart").onclick = start;
  el.querySelectorAll(".tetris-btns button").forEach((b) =>
    (b.onclick = () => {
      if (!playing) return;
      const k = b.dataset.k;
      if (k === "left" && !collides(cur.shape, cur.x - 1, cur.y)) cur.x--;
      if (k === "right" && !collides(cur.shape, cur.x + 1, cur.y)) cur.x++;
      if (k === "down") step();
      if (k === "up") rotate();
      draw();
    })
  );
  function onKey(e) {
    if (!state.windows.tetris || state.activeWin !== "tetris" || !playing) return;
    const k = e.key.toLowerCase();
    if (k === "arrowleft") {
      e.preventDefault();
      if (!collides(cur.shape, cur.x - 1, cur.y)) cur.x--;
      draw();
    } else if (k === "arrowright") {
      e.preventDefault();
      if (!collides(cur.shape, cur.x + 1, cur.y)) cur.x++;
      draw();
    } else if (k === "arrowdown") {
      e.preventDefault();
      step();
    } else if (k === "arrowup" || k === " ") {
      e.preventDefault();
      rotate();
      draw();
    }
  }
  addEventListener("keydown", onKey);
  grid = emptyGrid();
  draw();
  state.windows.tetris._cleanup = () => {
    clearInterval(timer);
    removeEventListener("keydown", onKey);
  };
};

/* ---------- 2048 ---------- */
AppRenderers.g2048 = function () {
  return (
    "<div class='g2048-wrap'>" +
    "<div class='g2048-head'><span class='stat'>Счёт: <b id='gScore'>0</b></span><span class='stat'>Рекорд: <b id='gBest'>0</b></span><button class='btn-primary' id='gNew' style='padding:8px 20px'>↺ Новая</button></div>" +
    "<div class='g2048-board' id='gBoard'></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Управление: стрелки или WASD</div>" +
    "</div>"
  );
};
AppInits.g2048 = function (el) {
  const boardEl = el.querySelector("#gBoard");
  let grid,
    score,
    best = +(localStorage.getItem("win12_2048_best") || 0),
    over = false;
  el.querySelector("#gBest").textContent = best;
  function empty() {
    return Array.from({ length: 4 }, () => Array(4).fill(0));
  }
  function addRandom() {
    const cells = [];
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if (!grid[y][x]) cells.push([x, y]);
    if (!cells.length) return;
    const c = pick(cells);
    grid[c[1]][c[0]] = Math.random() < 0.9 ? 2 : 4;
  }
  function render() {
    boardEl.innerHTML = "";
    for (let y = 0; y < 4; y++)
      for (let x = 0; x < 4; x++) {
        const v = grid[y][x];
        const d = document.createElement("div");
        d.className = "g2048-cell" + (v ? " v" + v : "") + (v > 2048 ? " big" : "");
        d.textContent = v || "";
        boardEl.appendChild(d);
      }
    el.querySelector("#gScore").textContent = score;
  }
  function slide(row) {
    let arr = row.filter((v) => v);
    let gained = 0;
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] === arr[i + 1]) {
        arr[i] *= 2;
        gained += arr[i];
        arr.splice(i + 1, 1);
      }
    }
    while (arr.length < 4) arr.push(0);
    return { arr, gained };
  }
  function move(dir) {
    if (over) return;
    let moved = false;
    let gainedTotal = 0;
    const before = JSON.stringify(grid);
    if (dir === "left") {
      for (let y = 0; y < 4; y++) {
        const r = slide(grid[y]);
        grid[y] = r.arr;
        gainedTotal += r.gained;
      }
    } else if (dir === "right") {
      for (let y = 0; y < 4; y++) {
        const r = slide(grid[y].slice().reverse());
        grid[y] = r.arr.reverse();
        gainedTotal += r.gained;
      }
    } else if (dir === "up") {
      for (let x = 0; x < 4; x++) {
        const col = [grid[0][x], grid[1][x], grid[2][x], grid[3][x]];
        const r = slide(col);
        for (let y = 0; y < 4; y++) grid[y][x] = r.arr[y];
        gainedTotal += r.gained;
      }
    } else if (dir === "down") {
      for (let x = 0; x < 4; x++) {
        const col = [grid[3][x], grid[2][x], grid[1][x], grid[0][x]];
        const r = slide(col);
        const arr = r.arr.reverse();
        for (let y = 0; y < 4; y++) grid[y][x] = arr[y];
        gainedTotal += r.gained;
      }
    }
    moved = JSON.stringify(grid) !== before;
    if (moved) {
      score += gainedTotal;
      if (score > best) {
        best = score;
        localStorage.setItem("win12_2048_best", best);
        el.querySelector("#gBest").textContent = best;
      }
      addRandom();
      render();
      Sound.beep(700, 0.05, "sine", 0.06);
      if (!canMove()) {
        over = true;
        toast("🔢", "2048", "Ходов больше нет. Счёт: " + score);
        Sound.gameOver();
      }
    }
  }
  function canMove() {
    for (let y = 0; y < 4; y++)
      for (let x = 0; x < 4; x++) {
        if (!grid[y][x]) return true;
        if (x < 3 && grid[y][x] === grid[y][x + 1]) return true;
        if (y < 3 && grid[y][x] === grid[y + 1][x]) return true;
      }
    return false;
  }
  function newGame() {
    grid = empty();
    score = 0;
    over = false;
    addRandom();
    addRandom();
    render();
  }
  el.querySelector("#gNew").onclick = newGame;
  function onKey(e) {
    if (!state.windows.g2048 || state.activeWin !== "g2048") return;
    const k = e.key.toLowerCase();
    const map = { arrowleft: "left", a: "left", arrowright: "right", d: "right", arrowup: "up", w: "up", arrowdown: "down", s: "down" };
    if (map[k]) {
      e.preventDefault();
      move(map[k]);
    }
  }
  addEventListener("keydown", onKey);
  state.windows.g2048._cleanup = () => removeEventListener("keydown", onKey);
  newGame();
};

/* ---------- Пары (Memory) ---------- */
AppRenderers.memory = function () {
  return (
    "<div class='g2048-wrap'>" +
    "<div class='g2048-head'><span class='stat'>Ходы: <b id='memMoves'>0</b></span><span class='stat'>Пары: <b id='memPairs'>0/8</b></span><button class='btn-primary' id='memNew' style='padding:8px 20px'>↺ Новая</button></div>" +
    "<div class='mem-grid' id='memGrid'></div>" +
    "</div>"
  );
};
AppInits.memory = function (el) {
  const EMOJIS = ["🍎", "🚀", "🎸", "🌈", "🐱", "⚽", "🎲", "🍕"];
  let deck,
    open,
    matched,
    moves,
    lock;
  function newGame() {
    deck = [...EMOJIS, ...EMOJIS].map((e) => ({ e, matched: false }));
    deck.sort(() => Math.random() - 0.5);
    open = [];
    matched = 0;
    moves = 0;
    lock = false;
    el.querySelector("#memMoves").textContent = "0";
    el.querySelector("#memPairs").textContent = "0/8";
    render();
  }
  function render() {
    const g = el.querySelector("#memGrid");
    g.innerHTML = "";
    deck.forEach((c, i) => {
      const b = document.createElement("button");
      const isOpen = open.includes(i) || c.matched;
      b.className = "mem-card" + (isOpen ? (c.matched ? " matched" : " open") : "");
      b.textContent = isOpen ? c.e : "?";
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
      el.querySelector("#memMoves").textContent = moves;
      if (deck[open[0]].e === deck[open[1]].e) {
        deck[open[0]].matched = true;
        deck[open[1]].matched = true;
        matched++;
        el.querySelector("#memPairs").textContent = matched + "/8";
        open = [];
        Sound.success();
        if (matched === 8) {
          toast("🃏", "Победа!", "Все пары найдены за " + moves + " ходов!");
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
  el.querySelector("#memNew").onclick = newGame;
  newGame();
};

/* ---------- Крестики-нолики ---------- */
AppRenderers.tictactoe = function () {
  return (
    "<div class='g2048-wrap'>" +
    "<div class='g2048-head'><span class='stat' id='tttStatus'>Ваш ход: ❌</span><button class='btn-primary' id='tttNew' style='padding:8px 20px'>↺ Новая</button></div>" +
    "<div class='ttt-board' id='tttBoard'></div>" +
    "<div style='font-size:12px;color:var(--text2)'>Вы играете за ❌ против компьютера ⭕</div>" +
    "</div>"
  );
};
AppInits.tictactoe = function (el) {
  let board,
    over;
  const LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  function newGame() {
    board = Array(9).fill("");
    over = false;
    el.querySelector("#tttStatus").textContent = "Ваш ход: ❌";
    render();
  }
  function winner(b) {
    for (const line of LINES) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) return { w: b[a], line };
    }
    return null;
  }
  function render(winLine) {
    const bd = el.querySelector("#tttBoard");
    bd.innerHTML = "";
    board.forEach((v, i) => {
      const d = document.createElement("button");
      d.className = "ttt-cell" + (v === "❌" ? " x" : v === "⭕" ? " o" : "") + (winLine && winLine.includes(i) ? " win" : "");
      d.textContent = v;
      d.onclick = () => play(i);
      bd.appendChild(d);
    });
  }
  function play(i) {
    if (over || board[i]) return;
    board[i] = "❌";
    let w = winner(board);
    if (w) return end(w);
    if (board.every((v) => v)) return end(null);
    render();
    setTimeout(() => {
      if (over) return;
      const empty = board.map((v, j) => (v ? -1 : j)).filter((j) => j >= 0);
      board[pick(empty)] = "⭕";
      w = winner(board);
      if (w) return end(w);
      if (board.every((v) => v)) return end(null);
      el.querySelector("#tttStatus").textContent = "Ваш ход: ❌";
      render();
    }, 400);
    el.querySelector("#tttStatus").textContent = "Ход компьютера...";
  }
  function end(w) {
    over = true;
    if (!w) {
      el.querySelector("#tttStatus").textContent = "Ничья! 🤝";
      render();
      toast("❌", "Крестики-нолики", "Ничья!");
    } else {
      el.querySelector("#tttStatus").textContent = w.w === "❌" ? "Вы победили! 🎉" : "Победил компьютер 😢";
      render(w.line);
      if (w.w === "❌") Sound.win();
      else Sound.gameOver();
    }
  }
  el.querySelector("#tttNew").onclick = newGame;
  newGame();
};
