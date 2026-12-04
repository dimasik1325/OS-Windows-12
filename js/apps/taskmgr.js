/* ============================================================
   Windows 12 Concept — taskmgr.js
   Диспетчер задач: живые графики, процессы, снятие задач
   ============================================================ */
'use strict';

Win12.apps.taskmgr = {
  id: 'taskmgr',
  name: 'Диспетчер задач',
  icon: 'assets/icons/taskmgr.svg',
  cat: 'Система',
  grad: 'linear-gradient(135deg,#0f172a,#334155)',
  w: 760, h: 540,

  mount(body, win) {
    const SYS = [
      { name: 'FluentGlass Shell (Оболочка)', base: 3.1, mem: 214 },
      { name: 'dwm.exe (Композитор окон)', base: 2.4, mem: 168 },
      { name: 'ConceptAudio (Звуковой движок)', base: 1.2, mem: 64 },
      { name: 'ConceptFS (Файловая система)', base: 0.8, mem: 96 },
      { name: 'VisionBoost Driver (Видео)', base: 1.6, mem: 132 },
      { name: 'win12net.exe (Сеть)', base: 0.6, mem: 48 },
    ];
    const cpuHist = Array(60).fill(8);
    const memHist = Array(60).fill(30);
    const procs = new Map(); /* имя → текущий cpu */

    const cpuCv = Win12.h('canvas', { width: 320, height: 64, class: 'tm-graph' });
    const memCv = Win12.h('canvas', { width: 320, height: 64, class: 'tm-graph' });
    const cpuNow = Win12.h('b', {}, '8%');
    const memNow = Win12.h('b', {}, '30%');
    const tbody = Win12.h('div', { class: 'tm-rows' });
    const procCount = Win12.h('span', { class: 'tm-count' });

    function cpuFor(name, base) {
      const p = procs.get(name) || { cpu: base };
      p.cpu = Math.max(0, p.cpu + (Math.random() - 0.5) * 1.4);
      procs.set(name, p);
      return p.cpu;
    }

    function drawGraph(cv, hist, color) {
      const c = cv.getContext('2d');
      const w = cv.width, h = cv.height;
      c.clearRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,.03)';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = color;
      c.lineWidth = 2;
      c.beginPath();
      hist.forEach((v, i) => {
        const x = i / (hist.length - 1) * w;
        const y = h - Math.min(v, 100) / 100 * (h - 6) - 3;
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      });
      c.stroke();
      c.lineTo(w, h); c.lineTo(0, h);
      c.fillStyle = color.replace(')', ',.15)').replace('rgb', 'rgba');
      c.fill();
    }

    function collect() {
      const rows = [];
      for (const s of SYS) rows.push({ name: s.name, cpu: cpuFor(s.name, s.base), mem: s.mem, sys: true });
      for (const w of Win12.WM.wins.values()) {
        const p = procs.get(w.appId) || { cpu: 2 + Math.random() * 4 };
        p.cpu = Math.max(0.2, p.cpu + (Math.random() - 0.5) * 2);
        procs.set(w.appId, p);
        rows.push({ name: w.app.name + ' — окно ' + w.id.slice(1), cpu: p.cpu, mem: 60 + Math.round(Math.random() * 180), win: w });
      }
      return rows.sort((a, b) => b.cpu - a.cpu);
    }

    function render() {
      const rows = collect();
      const totalCpu = Math.min(100, Math.round(rows.reduce((s, r) => s + r.cpu, 0)));
      const totalMem = Math.round(rows.reduce((s, r) => s + r.mem, 0));
      cpuHist.push(totalCpu); cpuHist.shift();
      memHist.push(Math.min(96, totalMem / 160)); memHist.shift();
      cpuNow.textContent = totalCpu + '%';
      memNow.textContent = totalMem + ' МБ';
      drawGraph(cpuCv, cpuHist, 'rgb(65,212,255)');
      drawGraph(memCv, memCv ? memHist : memHist, 'rgb(139,92,246)');
      procCount.textContent = `Процессов: ${rows.length}`;

      tbody.innerHTML = '';
      rows.forEach((r) => {
        const row = Win12.h('div', { class: 'tm-row' },
          Win12.h('div', { class: 'tm-name' }, r.sys ? '⚙️ ' : '', r.name),
          Win12.h('div', { class: 'tm-cpu' }, r.cpu.toFixed(1) + '%'),
          Win12.h('div', { class: 'tm-mem' }, r.mem + ' МБ'),
          Win12.h('div', { class: 'tm-act' },
            r.win ? Win12.h('button', {
              class: 'tm-kill',
              onclick: () => { Win12.WM.close(r.win.id); render(); },
            }, 'Снять задачу') : Win12.h('span', { class: 'tm-sys' }, 'система')
          )
        );
        tbody.append(row);
      });
    }

    render();
    const iv = setInterval(render, 1000);
    win._stop = () => clearInterval(iv);

    body.append(Win12.h('div', { class: 'taskmgr' },
      Win12.h('div', { class: 'tm-top' },
        Win12.h('div', { class: 'tm-card' },
          Win12.h('div', { class: 'tm-card-head' }, Win12.h('span', {}, 'ЦП'), cpuNow), cpuCv
        ),
        Win12.h('div', { class: 'tm-card' },
          Win12.h('div', { class: 'tm-card-head' }, Win12.h('span', {}, 'Память'), memNow), memCv
        ),
      ),
      Win12.h('div', { class: 'tm-head' },
        Win12.h('span', { class: 'tm-name' }, 'Имя'),
        Win12.h('span', { class: 'tm-cpu' }, 'ЦП'),
        Win12.h('span', { class: 'tm-mem' }, 'Память'),
        Win12.h('span', { class: 'tm-act' }, ''),
      ),
      Win12.h('div', { class: 'tm-list' }, tbody, procCount),
    ));
  },
  unmount(win) { if (win._stop) win._stop(); },
};
