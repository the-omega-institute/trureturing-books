(() => {
'use strict';

function kleinFlip6(w) {
  const evenBits = w & 0x15, oddBits = (w >> 1) & 0x15;
  return (((evenBits << 1) | oddBits) ^ 0x3F) & 0x3F;
}
function packShells24(s0, s1, s2, s3) {
  return (s0 & 0x3F) | ((s1 & 0x3F) << 6) | ((s2 & 0x3F) << 12) | ((s3 & 0x3F) << 18);
}
function getShell6(w24, k) {
  return (w24 >> (6 * k)) & 0x3F;
}
const slots = [0, 1, 2, 3];
const unpack = w => slots.map(k => getShell6(w, k));
function shiftScaleGauge24(w24) {
  const [s0, s1, s2, s3] = unpack(w24);
  return packShells24(s1, s2, s3, kleinFlip6(s0));
}

const seed = packShells24(0, 1, 2, 43);
const spine24 = packShells24(42, 42, 42, 42);
const samples = {
  1: spine24, 2: packShells24(21, 42, 21, 42),
  4: packShells24(21, 22, 25, 26), 8: seed
};
const words6 = Array.from({ length: 64 }, (_, i) => i);
const fixed = words6.filter(w => kleinFlip6(w) === w);
const popcount = w => {
  let n = 0;
  while (w) {
    w &= w - 1;
    n++;
  }
  return n;
};

function auditOrbit(start) {
  const words = [start];
  let next = shiftScaleGauge24(start);
  while (!words.includes(next) && words.length < 8) {
    words.push(next);
    next = shiftScaleGauge24(next);
  }
  const rows = words.map(unpack);
  const shifted = new Set(words.map(shiftScaleGauge24));
  const delta = words.filter(w => !shifted.has(w)).length;
  const marginals = slots.map(k => rows.map(row => row[k]).sort((a, b) => a - b));
  const perShell = marginals.map(m => m.reduce((n, v) => n + popcount(v), 0));
  return {
    words, rows, period: words.length, delta, sameSet: delta === 0, marginals,
    equalMarginals: marginals.every(m => m.every((v, i) => v === marginals[0][i])),
    xor: rows.flat().reduce((a, b) => a ^ b, 0),
    packedXor: words.reduce((a, b) => a ^ b, 0), perShell, ones: perShell.reduce((a, b) => a + b)
  };
}
const timelessClosedEnsemble = auditOrbit(seed);
const clockPhases8 = timelessClosedEnsemble.rows.map(row => row[0]);
function conditionalTargets(orbit, clockPhase6) {
  return orbit.rows.filter(row => row[0] === clockPhase6).map(row => row[1]);
}
function relationalWindowReadout(clockPhase6) {
  const targets = conditionalTargets(timelessClosedEnsemble, clockPhase6);
  return targets.length === 1 ? targets[0] : undefined;
}
const emergentTrajectory8 = clockPhases8.map(relationalWindowReadout);
const widths = [6, 12, 18, 24], depths = [1, 2, 4, 8];
function truncationProfile24(W) {
  if (!widths.includes(W)) throw new RangeError('W');
  return { W, countedLayersK: W / 6, residualBits: 24 - W };
}
function allocateObserverRegister24(K) {
  if (!depths.includes(K)) throw new RangeError('K');
  const H = 8 / K;
  return { K, H, bits: 3 * K * H };
}

const { kit, L, palette: P } = window.TRV;
const { add, scale } = kit.v3;
const $ = id => document.getElementById(id);
const text = (id, s) => { $(id).textContent = s; };
const hex = w => '0x' + w.toString(16).toUpperCase().padStart(6, '0');
const stage = $('stage'), handle = $('stageHandle');
const [TOWER, WINDOW, TIME, BALANCE, LAB] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [TOWER]: {
    title: ['归纳塔与余归纳环', 'Inductive tower and coinductive loop'],
    caption: ['左边从第 0 层往上数，右边每过接缝翻转一壳。', 'The tower counts from floor 0. One shell flips at each crossing.'],
    note: ['塔有指定的底。环上四个壳的边缘分布相同。', 'The tower starts at a floor. All four shells on the loop have the same marginal.'],
    dial: ['换位次数', 'Gauge shifts'], trend: ['每壳有多少个 1？', 'Ones per shell'],
    colors: [['cyan', '环', 'Loop'], ['violet', '塔', 'Tower']], still: 3, end: 7
  },
  [WINDOW]: {
    title: ['有限窗口与截断面', 'A finite window and its floor'],
    caption: ['卡尺每跨过六位，就多看见一层。', 'Each six-bit span brings one more layer into view.'],
    note: ['云团里每一点代表窗外的一位。窗口合拢时，最后六点消失。', 'Each dot below the floor stands for one omitted bit. The last six disappear at closure.'],
    dial: ['窗口宽度 W', 'Window width W'], trend: ['窗外还剩多少位？', 'Bits outside the window'],
    colors: [['cyan', '窗内', 'Inside'], ['magenta', '余位', 'Residual']], still: 1, end: 3
  },
  [TIME]: {
    title: ['静止的整体与局部时钟', 'A stationary set and a local clock'],
    caption: ['上方八个状态不动。下方 12 位窗口按第 0 壳读第 1 壳。', 'Eight states stay fixed. The 12-bit window reads shell 1 given shell 0.'],
    note: ['12 ≤ W < 6M 时可同读两壳。0xAC2040 的八个 s₀ 互异，每个钟值 c 唯一选出 s₁(c)。', 'For 12 ≤ W < 6M the window spans two shells. In 0xAC2040 all eight s₀ readings differ, so each c selects a unique s₁(c).'],
    dial: ['时钟相位', 'Clock phase'], trend: ['第 1 壳读数', 'Shell 1 by beat'],
    colors: [['violet', '闭合集合', 'Closed set'], ['cyan', '读数', 'Target']], still: 3, end: 7
  },
  [BALANCE]: {
    title: ['层深与时间跨度', 'Layer depth and time horizon'],
    caption: ['每一格含三位。行数翻倍，列数减半。', 'Each frame holds three bits. Twice the rows leave half the columns.'],
    note: ['同样八个三位帧可以排成一层八拍，或八层一拍。', 'The same eight frames span eight beats in one layer or one beat in eight layers.'],
    dial: ['层深 K', 'Layer depth K'], trend: ['每层有几拍？', 'Beats per layer'],
    colors: [['violet', '三位帧', 'Frame'], ['cyan', '位', 'Bits']], still: 1, end: 3
  },
  [LAB]: {
    title: ['四壳层轨道', 'Four-shell orbit'],
    caption: ['每行是一次移位后的四壳层。相同钟值可能选中多行。', 'Each row holds four shells. A clock reading can select several rows.'],
    note: ['第 0 壳翻转后接到末端。回到种子时便走完一圈。', 'Shell 0 flips and joins the far end. The orbit closes at the seed.'],
    dial: ['移位次数', 'Shifts'], trend: ['第 0 壳的轨迹', 'Shell 0 by shift'],
    colors: [['cyan', '时钟', 'Clock'], ['violet', '其余壳', 'Other shells']], still: 2, end: 8
  }
};
let card, orbit = timelessClosedEnsemble, index = 0;
const phase = () => index % orbit.period;
const reading = () => orbit.rows[phase()];
const profile = () => truncationProfile24(widths[index]);
const allocation = () => allocateObserverRegister24(depths[index]);

const tau = 2 * Math.PI;
const { cos, sin } = Math;
const seq = n => Array.from({ length: n }, (_, i) => i);
const faces = [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]];
const cube = seq(8).map(i => [i & 1, (i >> 1) & 1, i >> 2]);
function block(id, center, dims, color, alpha = 1) {
  const vertices = cube.map(v => v.map((x, j) => center[j] + (x - .5) * dims[j]));
  sc.poly(id, { vertices, faces }, { color, alpha, edges: P.faint, pick: false });
}
const wire = (a, b, color = P.violet, alpha = .6) => sc.line([a, b], { color, alpha, width: 1.4 });

// Locate each rotating model between the two live HUD bands in camera coordinates.
const topBand = stage.querySelector('.hud-tl'), bottomBand = stage.querySelector('.hud-bl');
let anchor;
function frame() {
  const w = sc.W;
  const top = TRV.thumbMode ? 0 : topBand.offsetTop + topBand.offsetHeight + 7;
  const bottom = TRV.thumbMode ? sc.H : bottomBand.offsetTop - 7;
  const h = bottom - top;
  stage.style.setProperty('--scene-top', top + 'px');
  stage.style.setProperty('--scene-bottom', (sc.H - bottom) + 'px');
  const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(v => sc.p(v));
  const right = axes.map(p => (p[0] - sc.cx) / sc.unit);
  const down = axes.map(p => (p[1] - sc.cy) / sc.unit);
  const at = (x, y) => scale(add(scale(right, x - sc.cx), scale(down, top + y - sc.cy)), 1 / sc.unit);
  const size = pixels => pixels * sc.cam.zoom / sc.unit;
  const labels = [];
  function tag(id, point, name, dx = 0, dy = 0) {
    if (TRV.thumbMode) return;
    const [x, y] = sc.p(point);
    labels.push({ id, x: x + dx, y: y + dy, name });
  }
  function finish(pin) {
    anchor = pin;
    sc.bead(pin, { color: P.amber, r: 6 });
    const [x, y] = sc.p(pin);
    const margin = handle.offsetWidth / 2 + 6;
    const hx = kit.clamp(x, margin, w - margin), hy = kit.clamp(y, top + margin, bottom - margin);
    handle.style.left = hx + 'px';
    handle.style.top = hy + 'px';
    if (hx !== x || hy !== y) wire(pin, at(hx, hy - top), P.amber);
    const placed = [[hx, hy, margin, margin]];
    for (const item of labels) {
      const { id, x, y, name } = item;
      const half = 5 + String(name).length * 4.5;
      if (x < half || x > w - half || y < top + 10 || y > bottom - 10) continue;
      if (placed.some(([a, b, u, v]) => Math.abs(x - a) < u + half && Math.abs(y - b) < v + 11)) continue;
      sc.tag(id, [x, y], name, 'raw', { screen: true });
      placed.push([x, y, half, 10]);
    }
  }
  return { w, h, at, size, tag, finish };
}

// A half-turn exchanges the two edges. Each quadrant holds one six-bit shell.
function loopAt(c, r, visible, tilt) {
  function point(u, t, lift = 0) {
    const a = u / 2 + .55;
    const radius = 1 + .28 * t * cos(a);
    const y = radius * sin(u), z = .28 * t * sin(a) + lift;
    return add(c, scale([radius * cos(u), y * cos(tilt) - z * sin(tilt), y * sin(tilt) + z * cos(tilt)], r));
  }
  for (const k of slots) {
    const start = k * tau / 4, end = start + tau / 4;
    const color = k < visible ? P.cyan : P.magenta;
    sc.surface('shell' + k, point, {
      u: [start + .012, end - .012], v: [-1, 1], nu: 36, nv: 12,
      color, grid: { every: [6, 6], alpha: .28 }, alpha: k < visible ? .96 : .42
    });
    const mid = (start + end) / 2;
    for (let i = 0; i < 6; i++) {
      const u = mid + (i - 2.5) * tau / 24;
      const set = (reading()[k] >> i) & 1;
      sc.bead(point(u, 0, .035), { r: kit.clamp(r * sc.unit * (set ? .052 : .027), 1.6, 7), color: set ? P.ink : P.faint });
    }
  }
  return point;
}

function tower({ w, h, at, size, tag }) {
  const n = index + 1;
  const r = size(Math.min(w * .209, h * .37));
  const c = at(w * .695, h * .5);
  const point = loopAt(c, r, 4, .51);
  sc.surface('torus', (u, v) => {
    const rho = 1 + .36 * cos(v), y = rho * sin(u), z = .36 * sin(v);
    return add(c, scale([rho * cos(u), y * cos(.51) - z * sin(.51), y * sin(.51) + z * cos(.51)], r));
  }, { u: [0, tau], v: [0, tau], nu: 120, nv: 36,
    value: (u, v) => cos(2 * v - u), colors: [P.violet, P.cyan], range: [-1, 1],
    grid: { every: [4, 6], alpha: .15 }, pick: false });
  const rail = u => point(u, 0, .37);
  sc.tube('spine', seq(97).map(i => rail(tau * i / 96)), { r: .027 * r, color: P.ink });
  for (const i of seq(24)) {
    const bit = (orbit.words[index] >> i) & 1;
    sc.bead(rail(tau * (i + .5) / 24), { r: kit.clamp(r * sc.unit * .045, 2, 7), color: bit ? P.ink : P.faint });
  }
  sc.glass('throat', c, .32 * r);
  tag('throat', c, '42');
  slots.forEach(k => tag('s' + k, point((k + .5) * tau / 4, 0), 'S' + k, 0, k < 2 ? -20 : 20));
  const a = size(Math.min(.2 * w, .43 * h));
  const dz = size((h * .84 - .52 * a * sc.unit) / 7);
  const base = at(w * .236, Math.min(.82 * h, h - .25 * a * sc.unit - 28));
  for (let j = 0; j < n; j++) {
    const p = add(base, [0, 0, j * dz]);
    const width = a * (1 - j * .045);
    block('level' + j, p, [width, width * .78, dz * .46], P.violet, j === 0 ? 1 : .8);
    if (j === 0) tag('floor', p, L('底 0', 'Floor 0'), 0, width * sc.unit * .25 + 15);
    else tag('level' + j, p, 'L' + j, -width * sc.unit * .57 - 14);
    if (j) wire(add(p, [0, 0, -dz]), p, P.ink);
  }
  return rail((index + .5) * tau / 8);
}

function caliper({ w, h, at, size, tag }) {
  const { countedLayersK: K, residualBits } = profile();
  const r = size(Math.min((w - 52) / 2.84, h * .355));
  const c = at(w / 2, h * .36);
  const point = loopAt(c, r, K, .16);
  const end = tau * K / 4;
  const jaw = u => add(c, scale([1.42 * cos(u), 1.42 * sin(u), .18 + .21 * sin(u)], r));
  sc.tube('gauge', seq(73).map(i => jaw(end * i / 72)), { r: .026 * r, color: P.ink });
  for (const u of [0, end]) sc.line([jaw(u), point(u, 0)], { color: P.ink, width: 3 });
  for (let j = 1; j <= K; j++) {
    tag('layer' + j, point((j - .5) * tau / 4, 0), L('层 ', 'Layer ') + j, 0, j < 3 ? -18 : 18);
  }
  const floor = at(w / 2, .706 * h);
  block('floor', floor, [r * 2.12, r * .55, r * .04], P.violet, .46);
  for (let j = 0; j < residualBits; j++) {
    const a = j * 2.4, rho = (.25 + (j % 5) * .13) * Math.sqrt(residualBits / 18);
    const p = add(at(w / 2, .864 * h), scale([rho * cos(a), rho * .39 * sin(a), .12 * sin(3 * a)], r));
    sc.bead(p, { color: P.magenta, r: kit.clamp(r * sc.unit * .052, 3, 8) });
    if (j % 3 === 0) sc.line([point(tau * (profile().W + j + .5) / 24, 0), p], { color: P.magenta, dash: [3, 5], alpha: .32 });
  }
  return jaw(end);
}

function crystal({ w, h, at, size, tag }) {
  const c = at(w / 2, .31 * h);
  const a = size(Math.min(w * .38, h * .54)), b = size(.26 * h);
  const nodes = seq(6).map(i => add(c, [a * cos(i * tau / 6), .62 * a * sin(i * tau / 6), 0]));
  nodes.push(add(c, [0, 0, b]), add(c, [0, 0, -b]));
  const facets = seq(6).flatMap(i => [[6, i, (i + 1) % 6], [7, (i + 1) % 6, i]]);
  sc.poly('omega', { vertices: nodes, faces: facets }, { color: P.violet, alpha: .37, edges: P.violet });
  nodes.forEach((p, i) => {
    sc.bead(p, { color: P.violet, r: kit.clamp(a * sc.unit * .05, 5, 12) });
    tag('node' + i, p, clockPhases8[i], 0, i === 6 ? 18 : -18);
  });
  const pitch = size(w * .107);
  const base = at(w / 2, h * .79);
  const cell = j => add(base, [(j - 3.5) * pitch, 0, 0]);
  for (let j = 0; j < 8; j++) {
    const p = cell(j);
    block('plate' + j, p, [pitch * .84, pitch * .2, b * .83], P.cyan, .22);
    const [clockValue, target] = orbit.rows[j];
    [clockValue, target].forEach((word, line) => {
      const center = add(p, [0, -.12 * pitch, (.5 - line) * b * .42]);
      tag('pair' + j + '-' + line, center, word);
    });
    if (j < 7) sc.arrow(add(p, [.38 * pitch, 0, 0]), add(cell(j + 1), [-.38 * pitch, 0, 0]), { color: P.cyan, headSize: 5 });
  }
  const focus = cell(index);
  const border = [[-1, 1], [1, 1], [1, -1], [-1, -1], [-1, 1]].map(([x, z]) =>
    add(focus, [x * pitch * .49, -pitch * .15, z * b * .47]));
  sc.line(border, { color: P.amber, width: 3 });
  for (const corner of border.slice(0, 2)) sc.line([nodes[index], corner], { color: P.amber, dash: [4, 4], alpha: .65 });
  return add(focus, [0, -.15 * pitch, .47 * b]);
}

function tensor({ w, h, at, size, tag }, t) {
  const center = at(w / 2, h / 2);
  const low = Math.floor(t), high = Math.ceil(t);
  const blend = t - low;
  const grid = i => {
    const { K, H } = allocateObserverRegister24(depths[i]);
    const d = size(Math.min(.9 * w / (H + .22), .91 * h / (K + .28)));
    return { d, position: j => [(j % H - (H - 1) / 2) * d, 0, ((K - 1) / 2 - Math.floor(j / H)) * d] };
  };
  const from = grid(low), to = grid(high);
  const d = from.d * (1 - blend) + to.d * blend;
  let pin;
  for (let j = 0; j < 8; j++) {
    const p = add(center, add(scale(from.position(j), 1 - blend), scale(to.position(j), blend)));
    block('frame' + j, p, [d * .87, d * .51, d * .77], P.violet, .86);
    for (let bit = 0; bit < 3; bit++) {
      const q = add(p, [d * .24 * (bit - 1), -.29 * d, 0]);
      block('bit' + (3 * j + bit), q, [d * .18, d * .07, d * ((j >> bit) & 1 ? .48 : .19)], P.cyan);
    }
    if (j === 0) pin = add(p, [-.43 * d, -.23 * d, .37 * d]);
    if (d * sc.unit > 68) tag('octant' + j, add(p, [0, 0, .41 * d]), j.toString(2).padStart(3, '0'));
  }
  return pin;
}

function laboratory({ w, h, at, size, tag }) {
  const center = at(w / 2, h / 2);
  const dx = size(Math.min(w * .205, h * .42));
  const dz = size(Math.min(w * .23, h * .91 / (orbit.period + .22)));
  const cell = (i, k) => add(center, [(k - 1.5) * dx, 0, ((orbit.period - 1) / 2 - i) * dz]);
  orbit.rows.forEach((row, i) => {
    const active = i === phase();
    row.forEach((v, k) => {
      const p = cell(i, k);
      const color = active ? P.amber : k === 0 ? P.cyan : P.violet;
      block('cell' + i + '-' + k, p, [.84 * dx, .36 * dz, .69 * dz], color, active ? .94 : .54);
      tag('cell' + i + '-' + k, p, v);
      if (i && k < 3) wire(cell(i - 1, k + 1), p, P.cyan, .32);
      if (i && k === 3) wire(cell(i - 1, 0), p, P.magenta, .4);
    });
  });
  const top = cell(0, 0), last = cell(orbit.period - 1, 0);
  const offset = [-.72 * dx, .22 * dz, 0];
  sc.line([last, add(last, offset), add(top, offset), top], { color: P.cyan, width: 2 });
  return add(cell(phase(), 0), offset);
}

const scenes = { [TOWER]: tower, [WINDOW]: caliper, [TIME]: crystal, [BALANCE]: tensor, [LAB]: laboratory };

function trend() {
  const cv = $('trend');
  if (!cv.clientWidth || !cv.clientHeight) return;
  let values, labels, current = index;
  if (card === TOWER) {
    values = orbit.perShell;
    labels = slots.map(k => 'S' + k);
    current %= 4;
  } else if (card === WINDOW) {
    values = widths.map(W => truncationProfile24(W).residualBits);
    labels = widths;
  } else if (card === TIME) {
    values = emergentTrajectory8;
    labels = clockPhases8;
  } else if (card === BALANCE) {
    values = depths.map(K => allocateObserverRegister24(K).H);
    labels = depths.map(K => 'K=' + K);
  } else {
    values = orbit.rows.map(row => row[0]);
    labels = seq(values.length);
    current = phase();
  }
  text('trendValue', values[current]);
  const g = kit.plot(cv, { x: [-.5, values.length - .5], y: [0, Math.max(1, ...values)], pad: [6, 6, 9, 21] });
  const color = card === WINDOW ? P.magenta : P.cyan;
  g.hline(0, P.dim, { alpha: .6 });
  if (values.length > 1) g.line(values.map((v, i) => [i, v]), color, { width: 2 });
  values.forEach((v, i) => {
    g.dot(i, v, i === current ? P.amber : color, i === current ? 5 : 3);
    g.text(i, 0, String(labels[i]), P.ink, { dy: 13, align: 'center' });
  });
}

function summarize() {
  const row = reading(), selected = orbit.words[phase()];
  const targets = conditionalTargets(orbit, row[0]);
  const p = presets[card];
  let result, value, detail, rows;
  const equal = orbit.equalMarginals ? 'P₀ = P₁ = P₂ = P₃' : '≠';
  const distribution = '{' + orbit.marginals[0].join(', ') + '}';
  const global = L('全局', 'Global') + ' Δ = ' + orbit.delta;
  const counts = orbit.ones + '/' + (orbit.period * 24);
  if (card === TOWER) {
    value = index;
    result = L('底 0', 'Floor 0') + ' → L' + index + '   ·   ' + L('喉口', 'Throat') + ' 42   ·   ' + hex(spine24);
    rows = [[L('当前四壳', 'Current shells'), row.join(' · ')], [L('无底层标签', 'Initial floor labels'), '0 bit'],
      [L('固定脊柱', 'Fixed spine'), hex(spine24)], [L('边缘分布', 'Marginals'), equal]];
    detail = distribution;
  } else if (card === WINDOW) {
    const { W, countedLayersK, residualBits } = profile();
    value = W + ' bit';
    result = 'W = ' + W + '   ·   K = ' + countedLayersK + '   ·   ' + L('余 ', 'Left ') + residualBits + ' bit';
    rows = [[L('窗内层数', 'Visible layers'), countedLayersK], [L('余位', 'Residual bits'), residualBits],
      [L('截断面', 'Floor'), 'W = ' + W]];
    detail = W + ' + ' + residualBits + ' = 24 bit';
  } else if (card === TIME) {
    value = row[0];
    result = 'Ω   ·   ' + global + '   ·   ' + row[0] + ' → ' + relationalWindowReadout(row[0]);
    rows = [['S₀ → S₁', row[0] + ' → ' + relationalWindowReadout(row[0])],
      [L('全局异或（32 个壳）', 'Global XOR (32 shells)'), hex(orbit.xor)],
      [L('8 个整字的异或', 'Packed XOR (8 words)'), hex(orbit.packedXor)], [L('置位数', 'Ones'), counts],
      [L('各壳置位数', 'Ones per shell'), orbit.perShell.join(' · ')],
      ['S₀ ≠ S₁', emergentTrajectory8.filter((v, j) => v !== clockPhases8[j]).length + '/8']];
    detail = emergentTrajectory8.join(' → ');
  } else if (card === BALANCE) {
    const { K, H, bits } = allocation();
    value = K;
    result = '3 × ' + K + ' × ' + H + ' = ' + bits + ' bit';
    rows = [[L('层 × 拍', 'Layers × beats'), K + ' × ' + H], [L('每层位数', 'Bits per layer'), 3 * H],
      [L('总帧数', 'Total frames'), K * H]];
    detail = H === 1 ? L('每层仅一拍，无法比较前后。', 'A single beat leaves no second sample to compare.') :
      L('每一行按时间顺序读，三根青条表示一帧的三位。', 'Read each row in time order. Three cyan bars encode one frame.');
  } else {
    value = index;
    result = 'T = ' + orbit.period + '   ·   ' + hex(selected) + '   ·   ' + row.join(' ');
    rows = [[L('周期', 'Period'), orbit.period], ['S₀ → S₁', row[0] + ' → ' + targets.join(', ')],
      [L('四壳边缘分布', 'Shell marginals'), equal], [L('整字异或', 'Packed XOR'), hex(orbit.packedXor)], [L('置位数', 'Ones'), counts]];
    detail = distribution;
  }
  text('value', value);
  text('stageResult', result);
  text('detail', detail);
  text('audit', card === TOWER ? L('翻转不动点 ', 'Fixed under the flip ') + fixed.join(', ') :
    card === BALANCE ? L('按三位一帧分配。', 'Each frame receives three bits.') :
    card === WINDOW ? L('每一层恰有六位。', 'Each layer holds six bits.') :
    global + ' · ' + L('周期 ', 'Period ') + orbit.period);
  $('readouts').innerHTML = rows.map(([label, v], j) =>
    '<div class="' + (j ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + v + '</dd></div>').join('');
  $('dial').value = index;
  $('dial').setAttribute('aria-valuetext', String(value));
  handle.setAttribute('aria-label', L(...p.dial) + ' ' + value);
  handle.title = L('左右拖动调节', 'Drag left or right to adjust');
}

const camera = { yaw: -.31, pitch: .43, zoom: 1 };
let inView = true;
const paint = kit.painter(() => {
  trend();
  const rect = stage.getBoundingClientRect();
  if (!inView || !rect.width || !rect.height || rect.bottom <= 0 || rect.top >= innerHeight ||
      rect.right <= 0 || rect.left >= innerWidth) return;
  sc.begin();
  const view = frame();
  view.finish(scenes[card](view, clock.t));
  sc.end();
}, [stage, $('trend'), topBand, bottomBand]);
const sc = kit.solid(stage, { canvas: $('cv'), ...camera, onChange: paint });
// kit.cards and kit.chips call refresh on release. Use the guarded painter
// without setting kit.solid's flag that forces a parked renderer awake.
sc.refresh = paint;
if (window.IntersectionObserver) {
  new IntersectionObserver(entries => {
    inView = entries.at(-1).isIntersecting;
    if (inView) paint();
  }).observe(stage);
} else {
  window.addEventListener('scroll', paint, { passive: true });
}
const clock = kit.clock({
  play: $('play'), range: $('lam'), label: $('tau'), rangeStep: 1, max: 7,
  format: (t, max) => Math.round(t) + ' <small>/ ' + max + '</small>',
  onChange(t) {
    const changed = index !== Math.round(t);
    index = Math.round(t);
    if (changed) summarize();
    if (changed || card === BALANCE) paint();
  }
});
function seek(i) {
  clock.pause();
  clock.set(i);
}
function localize() {
  const p = presets[card];
  text('stageTitle', L(...p.title));
  text('stageCaption', L(...p.caption));
  text('dialName', L(...p.dial));
  text('trendTitle', L(...p.trend));
  $('legend').innerHTML = [...p.colors, ['amber', '当前', 'Selected']].map(([c, zh, en]) =>
    '<span><i class="sw" style="color:var(--' + c + ')"></i>' + L(zh, en) + '</span>').join('');
  for (const id of ['rew', 'play', 'step', 'resetView']) $(id).title = $(id).getAttribute('aria-label');
  summarize();
  paint();
}
function resetView(ms = 240) {
  sc.view([camera.yaw, camera.pitch, 1], ms);
}
function selectSeed(w) {
  orbit = auditOrbit(w);
  unpack(w).forEach((v, k) => { $('s' + k).value = v; });
  for (const b of $('seeds').querySelectorAll('[data-period]')) {
    b.setAttribute('aria-pressed', String(samples[b.dataset.period] === w));
  }
  seek(0);
  summarize();
  paint();
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, tour: $('tour'), noteEl: $('presetNote'),
  notes: Object.fromEntries(Object.entries(presets).map(([key, p]) => [key, p.note])),
  onPick(key) {
    clock.pause();
    card = key;
    orbit = timelessClosedEnsemble;
    const p = presets[key];
    $('seeds').hidden = key !== LAB;
    if (key === LAB) selectSeed(seed);
    resetView(0);
    clock.rate = p.end > 3 ? 1 : .62;
    clock.setMax(p.end, true);
    $('dial').max = p.end;
    const play = !TRV.still && (!opening || TRV.figure);
    index = play ? 0 : p.still;
    clock.set(index, true);
    localize();
    if (play) {
      if (opening) kit.autoplay(clock, stage);
      else clock.play();
    }
    opening = false;
  }
});
for (const k of slots) {
  const input = $('s' + k);
  for (const v of words6) input.add(new Option(String(v), v));
  input.addEventListener('change', () => selectSeed(packShells24(...slots.map(i => Number($('s' + i).value)))));
}
for (const b of $('seeds').querySelectorAll('[data-period]')) b.onclick = () => selectSeed(samples[b.dataset.period]);
$('shift').onclick = () => seek(index === clock.max ? 1 : index + 1);
$('dial').oninput = e => seek(Number(e.target.value));
$('rew').onclick = () => seek(0);
$('step').onclick = () => clock.stepBy(1);
$('resetView').onclick = () => resetView();

let drag;
handle.addEventListener('pointerdown', ev => {
  if (!ev.isPrimary || ev.button !== 0) return;
  ev.stopPropagation();
  handle.setPointerCapture(ev.pointerId);
  seek(index);
  drag = { x: ev.clientX, start: index, unit: Math.min(68, stage.clientWidth * .6 / clock.max) };
});
handle.addEventListener('pointermove', ev => {
  if (drag && handle.hasPointerCapture(ev.pointerId)) {
    ev.stopPropagation();
    seek(drag.start + Math.round((ev.clientX - drag.x) / drag.unit));
  }
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', ev => {
  const next = { ArrowLeft: index - 1, ArrowDown: index - 1, ArrowRight: index + 1, ArrowUp: index + 1,
    Home: 0, End: clock.max }[ev.key];
  if (next == null) return;
  ev.preventDefault();
  ev.stopPropagation();
  seek(next);
});
handle.onclick = ev => { if (!ev.detail) seek(index === clock.max ? 0 : index + 1); };
stage.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const { yaw, pitch, zoom } = sc.cam;
  const key = e.key.toLowerCase();
  const turn = { a: [-.18, 0], d: [.18, 0], w: [0, .14], s: [0, -.14] }[key];
  if (turn) sc.view([yaw + turn[0], kit.clamp(pitch + turn[1], -1.5, 1.5), zoom], 140);
  else if (['+', '=', '-'].includes(key)) sc.view([yaw, pitch, kit.clamp(zoom * (key === '-' ? 1 / 1.15 : 1.15), .6, 2.6)], 140);
  else if (key === 'r') resetView();
  else return;
  e.preventDefault();
});

const drawer = $('drawer');
function openDrawer() {
  if (drawer.open || TRV.figure) return;
  clock.pause();
  drawer.hidden = false;
  drawer.showModal();
}
$('infoBtn').onclick = openDrawer;
function closeDrawer() {
  drawer.close();
  drawer.hidden = true;
}
$('closeInfo').onclick = closeDrawer;
drawer.addEventListener('cancel', e => { e.preventDefault(); closeDrawer(); });
drawer.addEventListener('click', e => { if (e.target === drawer) closeDrawer(); });
drawer.addEventListener('keydown', e => {
  if (e.key.toLowerCase() === 'e' || e.key === 'Escape') closeDrawer();
  e.stopPropagation();
});
kit.keys(Object.fromEntries([
  ...Object.keys(presets).map((key, i) => [String(i + 1), () => cards.pick(key)]),
  ['e', openDrawer]
]));
TRV.onLang(localize);
cards.pick(cards.initial(TOWER));
window.TRV_THUMB = async () => {
  cards.pick(TOWER);
  await kit.ready();
  paint.now();
};
window.FINITE_WINDOW_24_DEBUG = Object.freeze({
  kleinFlip6, packShells24, getShell6, shiftScaleGauge24, truncationProfile24, relationalWindowReadout,
  allocateObserverRegister24, auditOrbit,
  get audit() { return structuredClone({ seed, spine24, fixed, timelessClosedEnsemble, clockPhases8, emergentTrajectory8 }); },
  get state() {
    return structuredClone({ card, index, t: clock.t, playing: clock.playing, orbit, row: reading(),
      targets: conditionalTargets(orbit, reading()[0]), anchor, profile: card === WINDOW ? profile() : null,
      allocation: card === BALANCE ? allocation() : null });
  }
});
})();
