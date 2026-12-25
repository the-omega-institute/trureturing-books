const { kit, L, palette: P } = TRV;
const $ = id => document.getElementById(id);
const range = n => Array.from({ length: n }, (_, i) => i);
const axes = range(3), corners = range(8), words = range(64);
const bit = (n, i) => (n >> i) & 1;
const bits = (n, count) => n.toString(2).padStart(count, '0');
const tuple = a => '(' + a.join(',') + ')';
const xyz = n => axes.map(i => bit(n, i));
const binary = h => bits(h, 12).match(/..../g).join('_');
const hex = h => '0x' + h.toString(16).toUpperCase().padStart(3, '0');

// NUM. Axes run x, y, z from the least significant pair upwards.
const past3 = w => (w & 1) | ((w >> 1) & 2) | ((w >> 2) & 4);
const now3 = w => past3(w >> 1);
const isPhoto = w => past3(w) === now3(w);
const photos = words.filter(isPhoto), jumps = words.filter(w => !isPhoto(w));
const macroPixel3 = h => now3(h >> 6);
function hidden9Bits(h) {
  const outer = h >> 6;
  return ((past3(outer) ^ now3(outer)) << 6) | (h & 63);
}
function pack(pixel, hidden) {
  let h = hidden & 63;
  for (const i of axes) {
    const now = bit(pixel, i);
    const past = now ^ bit(hidden, 6 + i);
    h |= (past | (now << 1)) << (6 + 2 * i);
  }
  return h;
}
function hidden9Load(h) {
  let load = 0;
  for (let n = hidden9Bits(h); n; n &= n - 1) load++;
  return load;
}
function frames(load, budget) {
  let count = 0;
  for (; budget >= load + 1; budget -= load + 1) count++;
  return count;
}
const census = corners.map(() => range(10).fill(0));
let roundTrips = 0;
for (const h of range(4096)) {
  const p = macroPixel3(h);
  census[p][hidden9Load(h)]++;
  if (pack(p, hidden9Bits(h)) === h) roundTrips++;
}
const wordAtLoad = load => pack(7, (1 << load) - 1);
const pulse = i => words.map(w => Number(i === w));
const targetNow3 = 1;
function interfereAtNow3(psi, target) {
  return psi.reduce((sum, a, w) => sum + (now3(w) === target ? a : 0), 0);
}
function opStaticSign64(psi) {
  return psi.map((a, w) => isPhoto(w) ? a : -a);
}
const opJump64 = psi => words.map(w => psi[w ^ 2]);
const zx = opStaticSign64(opJump64(pulse(0)));
const xz = opJump64(opStaticSign64(pulse(0)));
const residual = zx.map((a, w) => a - xz[w]);
function collapseToMacroPhoto64(psi) {
  return psi.map((a, w) => isPhoto(w) ? a : 0);
}
const norm2 = psi => psi.reduce((s, a) => s + a * a, 0);
function report(psi) {
  const photo = collapseToMacroPhoto64(psi);
  const twice = collapseToMacroPhoto64(photo);
  const lost = psi.map((a, i) => a - photo[i]);
  return { photo, twice, lost, norms: [norm2(psi), norm2(photo), norm2(lost)],
    idempotent: twice.every((a, w) => a === photo[w]) };
}
const coreAAA = 2730, core555 = 1365, core777 = 1911;
const tables = h => axes.map(i => (h >> (4 * i)) & 15);
const gateRow = (now, past) => now + 2 * past;
const staticLoops = [0, 1].filter(x => x === (x ^ 1));
function read(h) {
  const outer = h >> 6, inner = h & 63, load = hidden9Load(h);
  const now = now3(outer), past = past3(outer), gates = tables(h);
  const rows = axes.map(i => gateRow(bit(now, i), bit(past, i)));
  return { h, outer, inner, pixel: now, hidden: hidden9Bits(h), load, frames: frames(load, 10),
    past, now, static: isPhoto(outer), gates, rows, output: gates.map((gate, i) => bit(gate, rows[i])) };
}

const stage = $('stage'), handle = $('stageHandle'), dial = $('dial');
const ids = [...$('presets').querySelectorAll('button')].map(b => b.dataset.preset);
const switches = range(12).reverse().map(k => {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.bit = k;
  b.onclick = () => {
    state.h ^= 1 << k;
    // The first three experiments have fixed inputs. Show a custom word
    // through all three lenses without changing the chosen phase.
    if (state.card < 3) cards.pick(ids[4]);
    clock.pause();
    paint.now();
  };
  $('binary').append(b);
  return b;
});
const scenes = [
  { max: 9, end: 10, still: 10, cam: [-0.56, 0.78, 1], control: ['隐藏负载', 'Hidden load'],
    note: ['基准预算 B = 10 下，空载与满载的刷新比为 10 : 1。满载侧滞后 9 帧，波前向它偏转。',
      'At the benchmark budget B = 10, vacuum and full load have a 10 : 1 refresh ratio. A 9-frame lag bends the front toward the loaded side.'] },
  { max: 1, end: 10, still: 10, cam: [-0.5, 0.38, 1], control: ['路径 6 的符号', 'Sign of path 6'],
    note: ['两条路径抵达角 1 (1,0,0)。异号抵消，同号相加。', 'Two paths reach corner 1 (1,0,0). Opposite signs cancel and equal signs add.'] },
  { max: 100, end: 100, still: 100, cam: [-0.58, 0.44, 1], control: ['收束进度', 'Fold progress'],
    note: ['56 条跳跃退入背景。再拍一次，八个静态点不变。', '56 jumps recede. A second photo keeps the same eight points.'] },
  { max: 4095, end: 11, still: 11, cam: [-0.24, 1.06, 1], control: ['十二位字', '12-bit word'],
    note: ['每轴由外层现在位和过去位选中弧上的一行。', 'Outer present and past select one row on each gate arc.'] },
  { max: 4095, end: 2, still: 2, cam: [-0.12, 1.17, 1], control: ['十二位字', '12-bit word'],
    note: ['同一串位同时决定负载、跳跃和逻辑门。', 'One word determines load, jump and gates together.'] }
];
const mixed = report(words.map(w => w === 3 ? 3 : w === 2 ? 1 : w === 6 ? -1 : 0));
const state = { card: 0, h: wordAtLoad(9), phase: -1, t: 0 };
function value() {
  return [hidden9Load(state.h), Number(state.phase > 0), state.t, state.h, state.h][state.card];
}
function sample() {
  const s = read(state.h);
  const paths = words.map(w => w === 2 ? 1 : w === 6 ? state.phase : 0);
  return { ...s, amplitude: interfereAtNow3(paths, targetNow3), report: mixed,
    lag: 10 - s.frames, track: frames(s.load, state.t), lens: Math.min(2, state.t) };
}

// MODEL. Only drawing, camera and pointer coordinates use fractional values.
const add = (a, b) => a.map((v, i) => v + b[i]);
const scale = (a, k) => a.map(v => v * k);
const mix = (a, b, k) => add(scale(a, 1 - k), scale(b, k));
const Z = [0, 0, 1], origin = [0, 0, 0], tau = 2 * Math.PI;
const polar = (r, a, z = 0) => [r * Math.cos(a), r * Math.sin(a), z];
const cube = corners.map(i => xyz(i).map(b => 2 * b - 1));
function layout() {
  const title = $('stageTitle').parentElement;
  TRV.hudFit();
  const stops = $('stops');
  const top = TRV.thumbMode ? 4 : Math.max(title.offsetTop + title.offsetHeight, stops.offsetTop + stops.offsetHeight) + 5;
  const bottom = TRV.thumbMode ? sc.H - 4 : $('legend').offsetTop - 5;
  stage.style.setProperty('--top', top + 'px');
  stage.style.setProperty('--bottom', sc.H - bottom + 'px');
  const down = axes.map(i => (sc.p(xyz(1 << i))[1] - sc.cy) / sc.unit);
  const centre = scale(down, ((top + bottom) / 2 - sc.cy) / sc.unit);
  const padding = TRV.thumbMode ? 12 : 22;
  const span = Math.min(sc.W, bottom - top) - 2 * padding;
  const size = span * sc.cam.zoom / (2 * sc.unit);
  const at = p => add(centre, scale(p, size));
  function select(p) {
    // A neutral rim keeps the amber handle from blending with cyan geometry.
    sc.bead(p, { color: P.ink, r: 7, key: 'selected' });
    const [x, y] = sc.p(p);
    handle.style.left = kit.clamp(x, 21, sc.W - 21) + 'px';
    handle.style.top = kit.clamp(y, top + 21, bottom - 21) + 'px';
  }
  return { at, select, size, span };
}
function block(mesh, p, half) {
  const n = mesh.vertices.length;
  mesh.vertices.push(...cube.map(c => add(p, c.map((v, i) => v * half[i]))));
  for (const face of [[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]]) {
    mesh.faces.push(face.map(i => n + i));
  }
}
function drawMesh({ at, select, size, span }, s) {
  const tiles = { vertices: [], faces: [] }, lights = { vertices: [], faces: [] };
  const half = scale([0.131, 0.131, 0.046], size);
  for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) {
    const p = [x * 0.31, y * 0.31, -0.18];
    block(tiles, at(p), half);
    for (const i of axes) block(lights, at(add(p, [(i - 1) * 0.071, -0.072, 0.053])),
      scale([0.017, 0.033, 0.007], size));
  }
  sc.poly('pixels', tiles, { color: P.violet, edges: P.ink });
  sc.poly('111', lights, { color: P.cyan });
  const core = i => at([0, 0, -0.10 + 0.065 * i]);
  for (let i = 0; i < s.load; i++) {
    sc.circle(core(i), Z, size * 0.105, { color: P.magenta, width: 2.7, fade: false });
  }
  select(core(s.load));
  // The two tracks fix the phase samples. The membrane interpolates between them.
  const front = y => {
    const x = state.t - (state.t - s.track) * (1 - Math.abs(y)) ** 2;
    return [-0.68 + 0.136 * x, 0.72 * y, 0.03];
  };
  for (const side of [-1, 0, 1]) {
    const start = add(front(side), [0, 0, -0.12]);
    start[0] = -0.68;
    sc.line([at(start), at(front(side))], { color: P.ink, dash: [3, 4], alpha: 0.65 });
  }
  sc.surface('front', (u, v) => at(add(front(u), [0, 0, v])), {
    u: [-1, 1], v: [0, 0.26], nu: 40, nv: 4, color: P.cyan, alpha: 0.32, grid: { every: [2, 4], alpha: 0.5 }
  });
  const crest = y => at(add(front(y), [0, 0, 0.26]));
  sc.tube('crest', range(41).map(i => crest(i / 20 - 1)), { color: P.cyan, width: 3 });
  for (const y of [-1, -0.5, 0, 0.5, 1]) {
    const point = crest(y);
    sc.bead(point, { color: P.cyan, r: Math.max(3, span / 100) });
    const turn = -Math.sign(y) * (state.t - s.track) * (1 - Math.abs(y)) * 0.035;
    sc.arrow(point, add(point, scale([0.16, turn, 0], size)), { color: P.cyan, width: 2 });
  }
}
function wireCube(nodes) {
  for (const i of corners) for (const mask of [1, 2, 4]) {
    if (!(i & mask)) sc.line([nodes[i], nodes[i | mask]], { color: P.ink, alpha: 0.6, width: 1.4 });
  }
}
function drawJumps({ at, select, size, span }, s) {
  const fold = state.card === 2 ? state.t / 100 : 0;
  const nodes = cube.map(p => at(scale(p, 0.56 - fold * 0.10)));
  const throat = at(origin);
  wireCube(nodes);
  for (const i of corners) {
    sc.bead(nodes[i], { key: 'photo' + i, color: P.cyan, r: Math.max(7, span / 37) });
    sc.ring(nodes[i], { color: P.cyan, r: Math.max(10, span / 26), normal: Z });
  }
  for (const [j, w] of jumps.entries()) {
    const a = nodes[past3(w)], b = nodes[now3(w)];
    const hot = state.card === 1 && (w === 2 || w === 6);
    const color = hot ? (w === 6 && state.phase < 0 ? P.magenta : P.cyan) : P.violet;
    const delta = add(b, scale(a, -1));
    const bend = [delta[1] - delta[2], delta[2] - delta[0], delta[0] - delta[1]];
    if (!bend.some(Boolean)) bend[0] = delta[0];
    const dest = at(polar(0.86, tau * j / jumps.length, -0.18));
    const arc = u => {
      const p = add(mix(a, b, u), scale(bend, (hot ? 0.52 : 0.23) * u * (1 - u)));
      return fold < 0.5 ? mix(p, throat, 2 * fold) : mix(throat, dest, 2 * fold - 1);
    };
    if (fold < 0.5) {
      const path = range(11).map(i => arc(i * 0.08));
      const style = { color, width: hot ? 4 : 1.2, alpha: hot ? 1 : 0.42 };
      if (hot) sc.tube('path' + w, path, style);
      else sc.line(path, style);
      sc.arrow(arc(0.8), arc(0.93), { ...style, headSize: hot ? 10 : 5 });
      if (hot) sc.bead(arc(0.1 + 0.8 * state.t / 10), { color, r: 6 });
    } else sc.bead(arc(0), { color, r: 2.8 });
  }
  if (state.card === 1) {
    if (s.amplitude) sc.ring(nodes[targetNow3], { color: P.cyan, r: 24 });
    select(nodes[targetNow3]);
  } else {
    sc.glass('42', throat, size * 0.21, { color: P.violet });
    sc.circle(throat, Z, size * 0.22, { color: P.violet, width: 3, fade: false });
    select(mix(nodes[7], throat, fold));
  }
}

function drawGears({ at, select, size, span }, s) {
  const channels = [P.cyan, P.magenta, P.violet];
  const r = Math.max(4, span / 48);
  const teeth = range(12).map(i => {
    const outer = i >= 6, radius = outer ? 0.56 : 0.29;
    const a = tau * (i % 6) / 6 + (outer ? 0 : tau / 12);
    return at(polar(radius, a, outer ? 0 : 0.20));
  });
  for (const k of [0, 1]) {
    const z = k ? -0.09 : 0.11, r0 = k ? 0.56 : 0.29;
    sc.surface('gear' + k, (u, v) => {
      const radius = r0 + 0.054 * Math.cos(v) + 0.019 * Math.cos(6 * u);
      return at(polar(radius, u, z + 0.058 * Math.sin(v)));
    }, { u: [0, tau], v: [0, tau], nu: 72, nv: 12, color: k ? P.cyan : P.violet });
  }
  for (const i of axes) {
    const a = tau * i / 3;
    const rows = range(4).map(j => at(polar(0.87, a + (j - 1.5) * 0.26, 0.08)));
    sc.tube('gate' + i, rows, { color: channels[i], width: 3 });
    for (const [j, row] of rows.entries()) {
      const index = i * 4 + j, point = teeth[index];
      const on = bit(s.h, index);
      sc.line([point, row], { color: P.ink, width: index === state.t ? 2 : 1, alpha: index === state.t ? 1 : 0.4 });
      const mark = on ? sc.bead : sc.ring;
      mark(point, { key: 'bit' + index, color: channels[i], r, normal: Z });
      mark(row, { color: channels[i], r, normal: Z });
    }
    const row = rows[s.rows[i]], tip = at(polar(0.69, a, 0.08));
    for (const k of [7 + 2 * i, 6 + 2 * i]) sc.line([teeth[k], row], { color: P.ink, width: 1.7 });
    sc.ring(row, { key: 'row' + i, color: P.ink, r: r * 1.6 });
    sc.line([row, tip], { color: P.ink, width: 2.5 });
    const output = { key: 'output' + i, color: channels[i], r: r * 1.35 };
    if (s.output[i]) sc.bead(tip, output);
    else sc.ring(tip, output);
  }
  select(teeth[state.t]);
}
function drawTurret({ at, select, size, span }, s) {
  const centres = axes.map(i => at(polar(0.55, tau * i / 3 - Math.PI / 6)));
  sc.line([...centres, centres[0]], { color: P.ink, width: 2 });
  const hub = at(origin);
  sc.glass('word', hub, 0.15 * size, { color: P.violet });
  for (const [i, c] of centres.entries()) {
    const color = [P.cyan, P.magenta, P.violet][i];
    const local = p => add(c, scale(p, size));
    sc.surface('lens' + i, (u, v) => local(polar(0.38 + 0.047 * Math.cos(v), u, 0.05 * Math.sin(v))),
      { u: [0, tau], v: [0, tau], nu: 48, nv: 10, color });
    sc.glass('glass' + i, c, 0.35 * size, { color, alpha: 0.09 });
    if (i === 0) {
      for (let j = 0; j < 9; j++) {
        const p = local([(j % 3 - 1) * 0.14, (Math.floor(j / 3) - 1) * 0.14, 0.08]);
        if (bit(s.hidden, j)) sc.bead(p, { color, r: Math.max(4, span / 60) });
        else sc.ring(p, { color, r: 4 });
      }
    } else if (i === 1) {
      const points = cube.map(p => local(scale(p, 0.155)));
      wireCube(points);
      sc.bead(points[s.past], { color: P.cyan, r: 5 });
      if (!s.static) sc.arrow(points[s.past], points[s.now], { color, width: 3 });
      sc.ring(points[s.now], { color, r: 8 });
    } else {
      for (const j of range(12)) {
        const p = local(polar(0.21, tau * j / 12, bit(s.h, j) * 0.12));
        if (bit(s.h, j)) sc.bead(p, { key: 'bit' + j, color, r: 5 });
        else sc.ring(p, { key: 'bit' + j, color, r: 3 });
      }
    }
  }
  sc.line([hub, centres[s.lens]], { color: P.ink, width: 3 });
  select(mix(hub, centres[s.lens], 0.32));
}

function strip(s) {
  const i = state.card;
  const data = [census[s.pixel], [1, state.phase, s.amplitude], s.report.norms,
    range(12).map(j => bit(s.h, j)), [s.load, s.outer, s.inner]][i];
  const labels = [range(10), ['w2', 'w6', 'Σ'], ['ψ', 'Πψ', 'ψ−Πψ'], range(12), ['GR', 'QM', 'IN']][i];
  const selected = [s.load, 1, state.t === 100 ? 1 : 0, state.t, s.lens][i];
  const max = Math.max(...data, 1);
  const g = kit.plot($('trace'), { x: [0, data.length - 1], y: [i === 1 ? -1 : 0, max], pad: [26, 26, 19, 19] });
  g.axes({ xTicks: labels.map((l, j) => [j, String(l)]), yTicks: [] });
  data.forEach((n, j) => {
    const c = selected === j ? P.amber : n < 0 ? P.magenta : P.cyan;
    g.line([[j, 0], [j, n]], c, { width: 4 });
    g.dot(j, n, c, 3);
    g.text(j, n, String(n), c, { align: 'center', dy: -10, size: 11 });
  });
  $('question').textContent = [L('各负载的微态数', 'Microstates per load'), L('路径与和', 'Paths and sum'),
    L('投影前后与余项', 'Input, retained, discarded'), L('从低位到高位', 'Low bit to high bit'),
    L('负载、外层、内层', 'Load, outer, inner')][i];
}

function content(s) {
  const { card, h, phase, t } = state;
  const config = scenes[card];
  const { norms: [total, kept, lost], idempotent } = s.report;
  const pair = tuple([s.outer, s.inner]), gates = tuple(s.gates);
  const jump = xyz(s.past).join('') + ' → ' + xyz(s.now).join('');
  const kind = s.static ? L('照片', 'Photo') : L('跳跃', 'Jump');
  const gateNames = { 5: L('取反', 'Invert'), 6: 'XOR', 7: 'NAND', 10: L('保持', 'Hold') };
  const gram = total + ' = ' + kept + ' + ' + lost;
  const signed = phase > 0 ? '+1' : '−1';
  const comm = '[Z,X]₂ = ' + residual[2];
  const view = [
    {
      title: 'GR · 111 × 25 · h = ' + h,
      result: 'B = 10 · ' + L('刷新比', 'Refresh') + ' 10 : ' + s.frames + ' · Δ = ' + s.lag,
      legend: [['cy', L('波前', 'Front')], ['mg', L('负载', 'Load') + ' ' + s.load], ['vi', L('像素', 'Pixel')]],
      rows: [[L('基准 B = 10', 'Benchmark B = 10'), '10 : ' + s.frames], [L('中央像素', 'Centre'), tuple(xyz(s.pixel))],
        [L('滞后帧数', 'Lag (frames)'), s.lag], ['C(9,' + s.load + ')', census[s.pixel][s.load]], ['B = ' + t, t + ' : ' + s.track],
        [L('可逆编码', 'Round trips'), roundTrips + ' = 8 × ' + census[s.pixel].reduce((a, b) => a + b), 'wide']],
      detail: L('每个像素背后有 512 种隐藏的 9-bit 腹内循环微态，按二项式分布落在 10 档汉明负载（0 到 9）上。中央每帧用掉 ',
        'Each pixel has 512 hidden 9-bit circulation microstates distributed across 10 Hamming load levels (0 to 9) with binomial counts. The centre spends ') +
        (1 + s.load) + L(' 单位开销。', ' cost units per frame.'),
      num: '⌊10 / (1 + ' + s.load + ')⌋ = ' + s.frames + ' · ' + bits(s.hidden, 9),
      model: L('中央与外缘像两条履带，慢侧落后，波前向内弯。', 'The centre and rim act like two tracks. The slower side turns the front inward.')
    },
    {
      title: 'QM · ' + photos.length + ' + ' + jumps.length + ' = ' + words.length,
      result: '(+1, ' + signed + ') → ' + s.amplitude + '   ' + comm,
      legend: [['cy', '2 · +1'], [phase < 0 ? 'mg' : 'cy', '6 · ' + signed], ['vi', L('跳跃', 'Jumps')]],
      rows: [[L('角 1 (1,0,0)', 'Corner 1 (1,0,0)'), '+1 ' + signed + ' = ' + s.amplitude],
        ['w = 2', '000 → 100'], ['w = 6', '010 → 100'], ['ZX|0⟩₂', zx[2]], ['XZ|0⟩₂', xz[2]],
        ['[Z_static, X_jump]|0⟩₂', residual[2] + ' ≠ 0', 'wide']],
      detail: L('八个角各有一张静态照片，另有七条通往别处的路径。', 'Every corner has one static photo and seven jumps to other corners.'),
      num: L('Z_static 只反转跳跃的符号，X_jump 翻转位 1。两算符在 |0⟩ 上非对易。',
        'Z_static negates jumps. X_jump flips bit 1. The two operators do not commute on |0⟩.'),
      model: L('离散干涉用正负号表示两种相位。求和得到带符号振幅。', 'Discrete interference uses two signs for the phases. Their sum is a signed amplitude.')
    },
    {
      title: 'Π · 64 → 8 · ' + t + '%',
      result: gram + '   ' + (idempotent ? 'Π² = Π' : 'Π² ≠ Π'),
      legend: [['cy', L('照片', 'Photos')], ['vi', L('喉口 42', 'Throat 42')]],
      rows: [['‖ψ‖² = ‖Πψ‖² + ‖(I−Π)ψ‖²', gram], [L('保留', 'Kept'), photos.length],
        [L('退入背景', 'Hidden'), jumps.length], ['Π(Π(ψ))', idempotent ? 'Π(ψ)' : '≠ Π(ψ)'],
        [L('保留的角', 'Retained corner'), tuple(xyz(now3(3)))]],
      detail: 'ψ = 3|3⟩ + |2⟩ − |6⟩ · Πψ = 3|3⟩',
      num: L('只保留过去等于现在的槽。逐项比较两次投影。', 'Keep slots whose endpoints match. Compare both projections entry by entry.'),
      model: L('收束动画把跳跃送入九位背景。整数读数比较投影前后。', 'The fold sends jumps into the nine-bit background. The counts compare the exact endpoints.')
    },
    {
      title: 'h = ' + h + ' · ' + hex(h),
      result: pair + ' ≡ ' + gates + ' · Γ₁₂ → ' + s.output.join(''),
      legend: [['cy', 'x · 0–3'], ['mg', 'y · 4–7'], ['vi', 'z · 8–11'], ['ik', L('选中行', 'Row')]],
      rows: [['6 + 6 ≡ 4 + 4 + 4', pair + ' ≡ ' + gates],
        [L('门', 'Gates'), s.gates.map(g => gateNames[g] ?? g).join(' · '), 'wide'],
        ['n_out / p_out', xyz(s.now).join('') + ' / ' + xyz(s.past).join('')], ['Γ₁₂(h)', tuple(s.output)],
        ['b' + t, bit(h, t)], [L('自否定解', 'x = ¬x'), staticLoops.length]],
      detail: L('每圈六位。白圈标出选中行，沿线读出门的输出。实心点为 1，空环为 0。',
        'Six bits per ring. Follow each white circle to its gate output. A dot means 1 and a hollow ring means 0.'),
      num: L('各轴按外层现在位 n 和过去位 p 查表。', 'Use outer present n and outer past p on each axis. ') +
        'n + 2p = ' + tuple(s.rows) + ' → Γ₁₂ = ' + tuple(s.output),
      model: L('两层齿轮和三个逻辑门是同一串位的两种分组。', 'Two gears and three gates group the same bits in different ways.')
    },
    {
      title: 'h = ' + h + ' · ' + hex(h) + ' · ' + ['GR', 'QM', L('自指', 'Self')][s.lens],
      result: xyz(s.pixel).join('') + ' + ' + s.load + '   ' + jump + '   ' + gates + ' → ' + s.output.join(''),
      legend: [['cy', 'GR'], ['mg', 'QM'], ['vi', L('自指', 'Self')]],
      rows: [[L('同一串位', 'Same word'), binary(h)], ['GR · 3 + 9', tuple(xyz(s.pixel)) + ' · ' + s.load, 'wide'],
        ['QM · ' + kind + ' · w = ' + s.outer, jump, 'wide'], ['6 + 6', pair], ['4 + 4 + 4', gates],
        [L('门输出', 'Gate output'), tuple(s.output), 'wide']],
      detail: L('九个点记录隐藏位。立方体连接外层的过去和现在。圆盘记录全部十二位。', 'Nine points show hidden bits. The cube joins the outer endpoints. The disc holds all twelve bits.'),
      num: 'GR (B = 10) · ' + s.frames + '/10   QM · ' + photos.length + ' + ' + jumps.length + '   ' + pair + ' ≡ ' + gates,
      model: L('三个焦距共享一个输入。它们之间的物理对应仍是诠释。', 'All three readings share an input. Their physical correspondence is an interpretation.')
    }
  ][card];
  const v = value(), label = card === 1 ? signed : card === 2 ? v + '%' : String(v);
  const lenses = 'GR · ' + xyz(s.pixel).join('') + ' + ' + s.load + '\nQM · ' + jump + '\nΓ₁₂ · ' + tuple(s.output);
  for (const [id, text] of Object.entries({ livePill: 'h = ' + h, lenses, hex: hex(h), controlLabel: L(...config.control),
    value: label, detail: view.detail, stageTitle: view.title, result: view.result, numeric: view.num, interpret: view.model })) {
    if ($(id).textContent !== text) $(id).textContent = text;
  }
  $('legend').innerHTML = view.legend.map(([c, name]) => '<span><i class="sw box ' + c + '"></i>' + name + '</span>').join('');
  $('readouts').innerHTML = view.rows.map(([name, n, cls], i) =>
    '<div class="' + (i ? cls || '' : 'key') + '"><dt>' + name + '</dt><dd>' + n + '</dd></div>').join('');
  dial.value = v;
  handle.setAttribute('aria-valuenow', v);
  for (const el of [dial, handle]) el.setAttribute('aria-valuetext', label);
  for (const b of $('choices').children) b.setAttribute('aria-pressed', Number(b.value) === v);
  for (const b of switches) {
    const on = bit(h, Number(b.dataset.bit));
    if (b.textContent !== String(on)) {
      b.textContent = on;
      b.setAttribute('aria-pressed', String(!!on));
    }
  }
}

const paint = kit.painter(() => {
  const s = sample();
  content(s);
  sc.begin();
  [drawMesh, drawJumps, drawJumps, drawGears, drawTurret][state.card](layout(), s);
  sc.end();
  strip(s);
}, [stage, $('trace'), $('legend'), $('stageTitle').parentElement]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
// A card click requests a normal repaint. Only kit.solid decides when to
// allocate a context or finish and park a frame after shader preparation.
if (TRV.embed) sc.refresh = paint;
const clock = kit.clock({
  speeds: $('speedChips'),
  range: $('lam'), rangeStep: 1, play: $('play'), label: $('tau'), max: 10,
  format: (t, max) => Math.round(t) + ' <small>/ ' + max + '</small>',
  onChange(t) { state.t = Math.round(t); paint(); }
});
function seek(t) { clock.pause(); clock.set(t); }
function setValue(v) {
  clock.pause();
  v = kit.clamp(Math.round(v), 0, scenes[state.card].max);
  if (state.card === 0) state.h = wordAtLoad(v);
  else if (state.card === 1) state.phase = 2 * v - 1;
  else if (state.card === 2) clock.set(v);
  else state.h = v;
  paint();
}
function controls() {
  const { card } = state;
  for (const b of switches) b.setAttribute('aria-label', L('位 ', 'Bit ') + b.dataset.bit);
  const presets = [
    [[0, L('真空', 'Vacuum') + ' 4032'], [9, L('饱和', 'Full') + ' 2751']],
    [[0, '+1, −1'], [1, '+1, +1']],
    [[0, 'ψ'], [50, '42'], [100, 'Πψ']],
    [[coreAAA, 'AAA'], [core555, '555'], [0x666, '666 · XOR'], [core777, '777 · NAND']],
    [[4032, '4032'], [2751, '2751'], [coreAAA, '2730'], [core555, '1365'], [core777, '1911']]
  ][card];
  dial.max = scenes[card].max;
  handle.setAttribute('aria-valuemax', dial.max);
  $('choices').replaceChildren(...presets.map(([n, label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.value = n;
    b.textContent = label;
    b.onclick = () => setValue(n);
    return b;
  }));
}
dial.oninput = () => setValue(dial.valueAsNumber);
$('rew').onclick = () => seek(0);
let drag;
handle.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  e.stopPropagation();
  clock.pause();
  handle.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, value: value() };
});
handle.addEventListener('pointermove', e => {
  if (!drag || !handle.hasPointerCapture(e.pointerId)) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  // Keep the first axis until release so crossing the diagonal cannot reverse the gesture.
  if (dx || dy) drag.horizontal ??= Math.abs(dx) >= Math.abs(dy);
  const distance = drag.horizontal ? dx : -dy;
  setValue(drag.value + distance * scenes[state.card].max / Math.min(240, stage.clientWidth / 2));
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', e => {
  const v = value();
  const next = { Home: 0, End: scenes[state.card].max, ArrowLeft: v - 1, ArrowRight: v + 1,
    ArrowUp: v + 1, ArrowDown: v - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  e.stopPropagation();
  setValue(next);
});
stage.addEventListener('keydown', e => {
  if (e.metaKey || e.altKey || e.ctrlKey) return;
  const { yaw, pitch, zoom } = sc.cam;
  const k = e.key.toLowerCase();
  const view = { a: [yaw + 0.18, pitch, zoom], d: [yaw - 0.18, pitch, zoom],
    w: [yaw, Math.min(1.52, pitch + 0.14), zoom], s: [yaw, Math.max(-1.52, pitch - 0.14), zoom],
    '+': [yaw, pitch, Math.min(2.6, zoom * 1.15)], '-': [yaw, pitch, Math.max(0.6, zoom / 1.15)],
    r: scenes[state.card].cam }[k];
  if (!view) return;
  e.preventDefault();
  sc.view(view, TRV.reduceMotion ? 0 : 160);
});
let opening = true;
const cards = kit.cards($('presets'), {
  presets: Object.fromEntries(ids.map((id, i) => [id, scenes[i]])),
  notes: Object.fromEntries(ids.map((id, i) => [id, scenes[i].note])),
  noteEl: $('presetNote'), tour: $('tour'),
  onPick(id) {
    clock.pause();
    const card = ids.indexOf(id), cfg = scenes[card];
    state.card = card;
    if (card === 0) state.h = wordAtLoad(9);
    if (card === 1) state.phase = -1;
    if (card === 3 || (opening && card === 4)) state.h = coreAAA;
    controls();
    sc.view(cfg.cam, opening || TRV.reduceMotion ? 0 : 320);
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    clock.rate = cfg.end / 5;
    clock.setMax(cfg.end, true);
    clock.set(play ? 0 : cfg.still);
    if (play) {
      if (opening) kit.autoplay(clock, stage);
      else clock.play();
    }
    opening = false;
    paint.now();
  }
});
stage.classList.toggle('still', TRV.still);
const copy = document.querySelector('.drawer-evidence');
for (const item of $('evidence').children) {
  if (item.matches('h2, #infoBtn')) continue;
  const clone = item.cloneNode(true);
  clone.removeAttribute('id');
  clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  copy.append(clone);
}
TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
// While the modal drawer is open the page behind it is inert and Tab stays inside the sheet.
const drawerEl = $('drawer'), appEl = $('app');
function syncDrawerModal() {
  const wasInert = appEl.inert;
  if (!drawerEl.hidden) {
    appEl.inert = true;
    appEl.setAttribute('aria-hidden', 'true');
    return;
  }
  appEl.inert = false;
  appEl.removeAttribute('aria-hidden');
  // The shell focuses #infoBtn while #app is still inert, so give the focus back once #app is live.
  const active = document.activeElement;
  if (wasInert && (!active || active === document.body || drawerEl.contains(active))) $('infoBtn').focus();
}
new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();
const DRAWER_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown', event => {
  if (drawerEl.hidden || event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
  const items = [...drawerEl.querySelectorAll(DRAWER_FOCUSABLE)]
    .filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
  if (!items.length) { event.preventDefault(); $('closeInfo').focus(); return; }
  const first = items[0], last = items.at(-1), active = document.activeElement;
  if (active === (event.shiftKey ? first : last) || !drawerEl.contains(active)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}, true);
$('infoBtn').addEventListener('click', () => clock.pause());
TRV.onLang(() => { controls(); paint(); });
cards.pick(cards.initial(ids[0]));
window.TRV_THUMB = () => { cards.pick(cards.initial(ids[0])); paint.now(); };
window.FOCAL_DEBUG = Object.freeze({
  get state() {
    return structuredClone({ ...state, ...sample(), preset: ids[state.card], playing: clock.playing,
      value: value(), camera: { ...sc.cam } });
  },
  get audit() {
    return structuredClone({ census, roundTrips, photos, jumps, zx, xz, residual, staticLoops,
      inventory: range(4096).map(read), paths: words.map(w => corners.map(i => interfereAtNow3(pulse(w), i))),
      gates: range(16).map(g => range(4).map(i => bit(g, gateRow(bit(i, 0), bit(i, 1))))),
      reports: words.map(w => report(pulse(w))) });
  }
});
