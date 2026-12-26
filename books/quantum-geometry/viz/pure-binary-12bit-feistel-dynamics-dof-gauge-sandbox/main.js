'use strict';
(() => {
const range = n => Array.from({ length: n }, (_, i) => i);
const words = range(64);
const past3Of = h => h & 7;
const now3Of = h => (h >> 3) & 7;
const inner6Of = h => (h >> 6) & 63;
const pack12 = (p3, n3, u6) => (p3 & 7) | ((n3 & 7) << 3) | ((u6 & 63) << 6);
const unpack = h => [past3Of(h), now3Of(h), inner6Of(h)];

function axisSelfForceBit(n3, u6, k) {
  const mode2 = (u6 >> (2 * k)) & 3;
  const nNext = (n3 >> ((k + 1) % 3)) & 1;
  const nPrev = (n3 >> ((k + 2) % 3)) & 1;
  if (mode2 < 2) return mode2;
  if (mode2 === 2) return nNext;
  return ((nNext & nPrev) ^ 1) & 1;
}
function selfForce3(n3, u6) {
  let force = 0;
  for (let k = 0; k < 3; k++) force |= axisSelfForceBit(n3, u6, k) << k;
  return force;
}
const f4MulOmega = x => [0, 2, 3, 1][x];
function rotInner42(u6) {
  let out = 0;
  for (let k = 0; k < 3; k++) {
    const dx = ((u6 >> (2 * k)) & 3) ^ 2;
    out |= (f4MulOmega(dx) ^ 2) << (2 * k);
  }
  return out;
}
const rewrite = (u, d) => rotInner42(u ^ d);
const eraseBit = u => u & 0x3E;
function stepDynamics12(ext3, deltaSelf6, h) {
  const p3 = past3Of(h), n3 = now3Of(h), u6 = inner6Of(h);
  return pack12(n3, p3 ^ selfForce3(n3, u6) ^ ext3, rewrite(u6, deltaSelf6));
}
function invertDynamics12(ext3, deltaSelf6, hNext) {
  const n = past3Of(hNext);
  const u = rotInner42(rotInner42(inner6Of(hNext))) ^ deltaSelf6;
  return pack12(now3Of(hNext) ^ selfForce3(n, u) ^ ext3, n, u);
}
function bijection(e, d) {
  const seen = new Uint8Array(4096);
  let images = 0, recovered = 0;
  for (let h = 0; h < 4096; h++) {
    const next = stepDynamics12(e, d, h);
    if (!seen[next]) images++;
    seen[next] = 1;
    if (invertDynamics12(e, d, next) === h) recovered++;
  }
  return { images, recovered };
}
function permissions(h, e, candidate) {
  const allowedPast = now3Of(h), allowedNow = now3Of(stepDynamics12(e, 0, h));
  const causal = x => past3Of(x) === allowedPast;
  let locked = 0, legal = 0;
  for (let x = 0; x < 4096; x++) {
    if (!causal(x)) continue;
    locked++;
    if (now3Of(x) === allowedNow) legal++;
  }
  return { locked, legal, accepted: causal(candidate) && now3Of(candidate) === allowedNow };
}
function rollout(h, d, length) {
  const path = [h];
  for (let t = 0; t < length; t++) path.push(stepDynamics12(0, t === 0 ? d : 0, path[t]));
  return path;
}
function fanout(h) {
  const paths = words.map(d => rollout(h, d, 2));
  const hits = Array(8).fill(0);
  const common = paths.filter(p => (p[1] & 63) === (paths[0][1] & 63)).length;
  for (const path of paths) hits[now3Of(path[2])]++;
  return { common, hits, directions: hits.filter(Boolean).length };
}
function landauer(d, erase) {
  const image = words.map(u => erase ? eraseBit(u) : rewrite(u, d));
  const counts = Array(64).fill(0);
  for (const out of image) counts[out]++;
  const pairs = counts.filter(n => n === 2).length;
  return { image, counts, pairs, size: counts.filter(Boolean).length, lost: (pairs * 2) >> 6 };
}
function popcnt6(delta) {
  let w = 0;
  for (let x = delta & 63; x; x &= x - 1) w++;
  return w;
}
function rate(w) {
  let ticks = 0;
  for (let budget = 14; budget >= 1 + w; budget -= 1 + w) ticks++;
  return ticks;
}
const weights = Array(7).fill(0);
for (const d of words) weights[popcnt6(d)]++;
const rates = range(7).map(rate);
const { kit, L, palette: P } = window.TRV;
const { add, scale } = kit.v3;
const $ = id => document.getElementById(id);
const text = (id, value) => { $(id).textContent = value; };
const binary = (x, n = 6) => x.toString(2).padStart(n, '0');
const RACK = 'three-tier-3plus3plus6-dof-permission-locks';
const WIRE = 'feistel-leapfrog-4096-bijection-and-four-gates';
const FAN = 'gauge-invisibility-tick1-and-8way-fanout-tick2';
const HEAT = 'landauer-bijection-vs-irreversible-erasure-heat';
const WELL = 'bandwidth-proper-time-tax-and-causal-accountability';
const presets = {
  [RACK]: {
    still: 18, title: ['三层权限 · 3 + 3 + 6', 'Three tiers · 3 + 3 + 6'],
    note: ['底环锁住过去，立方体由边界定值，喉口保留六位。', 'The rail locks the past. The core keeps six private bits.'],
    legend: [['cy', '公开位', 'Public'], ['mg', '过去', 'Past'], ['vi', '私有位', 'Private'], ['am', '本次改写', 'Rewrite']],
    question: ['哪些位能改写？', 'Which bits can change?']
  },
  [WIRE]: {
    still: 0, title: ['可逆跳步 · 四种门', 'Reversible leapfrog · Four gates'],
    note: ['交换两组三位线，再用同一异或还原。', 'Swap the two bundles. The same XOR undoes the step.'],
    legend: [['cy', '直通', 'Copy'], ['mg', '异或', 'XOR'], ['vi', '内旋', 'Rotation'], ['am', '改写', 'Rewrite']],
    question: ['哪一位翻转了？', 'Which bits flipped?']
  },
  [FAN]: {
    still: 17, title: ['规范自由 · 两拍轨迹', 'Gauge freedom · Two ticks'],
    note: ['第一拍方向相同，第二拍分向八个卦限。', 'One first step branches into eight octants on tick two.'],
    legend: [['cy', '首拍', 'Tick one'], ['vi', '八向', 'Octants'], ['am', '第二拍', 'Tick two']],
    question: ['每个方向有几条路？', 'Hits per octant?']
  },
  [HEAT]: {
    still: 27, title: ['相空间 · 擦除一位', 'Phase space · Erasing a bit'],
    note: ['置换保留每个像。擦除让相邻两态合并。', 'Erasure merges adjacent inputs into one output.'],
    legend: [['vi', '输入', 'Input'], ['cy', '像', 'Image'], ['mg', '碰撞', 'Pairs'], ['am', '选中', 'Selected']],
    question: ['每个像有几个原像？', 'Inputs per output?']
  },
  [WELL]: {
    still: 13, title: ['固有时 · 预算 B = 14', 'Proper time · Budget B = 14'],
    note: ['每拍花一单位，每改写一位再花一单位。', 'Each tick costs one unit plus one for each bit changed.'],
    legend: [['cy', '刷新', 'Refresh'], ['mg', '降速', 'Slowdown'], ['vi', '井深', 'Well'], ['am', '当前', 'Current']],
    question: ['每种代价有几种改写？', 'Rewrites per weight?']
  }
};
const gateNames = [
  ['00 · 自由惯性', '00 · Inertia'], ['01 · 自翻转', '01 · Self-flip'],
  ['10 · 手性波', '10 · Chiral wave'], ['11 · 三维与非', '11 · NAND']
];
const state = { card: RACK };
const stage = $('stage'), handle = $('stageHandle');
const examples = [0, 1, 63];
text('masks', 'Δ = ' + examples.join(', '));
text('drop', examples.map(d => rates[popcnt6(d)]).join(' → '));
const columns = rates.map((frames, w) => {
  const heading = document.createElement('th');
  heading.scope = 'col';
  heading.textContent = w;
  $('weightRow').append(heading);
  $('countRow').insertCell().textContent = weights[w];
  const cell = $('rateRow').insertCell();
  cell.textContent = frames;
  cell.className = w < 2 ? 'c-cy' : 'c-mg';
  return heading;
});
let data;
function calculate() {
  const { card, seed, ext, delta, tamper, erase } = state;
  const next = stepDynamics12(ext, delta, seed);
  data = { next, force: selfForce3(now3Of(seed), inner6Of(seed)) };
  if (card === RACK) {
    data.candidate = next ^ Number(tamper);
    data.lock = permissions(seed, ext, data.candidate);
  } else if (card === WIRE) {
    data.back = invertDynamics12(ext, delta, next);
    data.check = bijection(ext, delta);
  } else if (card === FAN) {
    data.fan = fanout(seed);
    data.octant = now3Of(stepDynamics12(0, 0, next));
  } else if (card === HEAT) {
    data.map = landauer(delta, erase);
  } else {
    data.w = popcnt6(delta);
    data.rate = rates[data.w];
    data.path = rollout(seed, delta, 6);
  }
}

const TAU = Math.PI * 2;
const circle = (a, r, z) => [r * Math.cos(a), r * Math.sin(a), z];
const orbit = (i, r, z, count = 64) => circle(TAU * i / count, r, z);
const corners = range(8).map(i => [0, 1, 2].map(k => (i >> k) & 1 ? 1 : -1));
const faces = [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [0, 4, 6, 2], [1, 3, 7, 5], [2, 6, 7, 3]];
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const camera = { yaw: -.54, pitch: .39, zoom: 1 };

// Translate the world origin to the center of the space between the two HUD blocks.
function viewport() {
  const title = stage.querySelector('.hud-tl'), foot = stage.querySelector('.hud-bl');
  TRV.hudFit();
  const stops = $('stops');
  const top = TRV.thumbMode ? 4 : Math.max(title.offsetTop + title.offsetHeight, stops.offsetTop + stops.offsetHeight) + 6;
  const bottom = TRV.thumbMode ? sc.H - 4 : foot.offsetTop - 6;
  stage.style.setProperty('--top', top + 'px');
  stage.style.setProperty('--bottom', (sc.H - bottom) + 'px');
  const down = axes.map(v => (sc.p(v)[1] - sc.cy) / sc.unit);
  const barSpace = state.card === WELL ? (bottom - top) * .24 : 0;
  const center = scale(down, ((top + bottom - barSpace) / 2 - sc.cy) / sc.unit);
  const spans = {
    [RACK]: [3.3, 3.1], [WIRE]: [4.2, 4.35], [FAN]: [3.5, 3.35],
    [HEAT]: [3.4, 2.7], [WELL]: [3.4, 2.8]
  };
  const [w, h] = spans[state.card];
  const px = Math.min((sc.W - 16) / w, (bottom - top - barSpace) / h) * sc.cam.zoom;
  const pos = v => add(center, scale(v, px / sc.unit));
  const size = x => Math.max(1.4, px * x / sc.lw);
  function select(v) {
    // Put the read head just ahead of the scene. A stage-coloured rim keeps
    // antialiased amber edges from mixing with cyan or ink underneath.
    const eye = sc.facing(), right = axes.map(a => (sc.p(a)[0] - sc.cx) / sc.unit);
    const point = pos(add(v, scale(eye, 2.5 - kit.v3.dot(v, eye))));
    const [x, y] = sc.p(point);
    const collar = state.card === WIRE || state.card === WELL;
    const radius = collar ? size(state.card === WIRE ? .16 : .10) : 0;
    const bead = Math.max(size(.061), 4 / sc.lw);
    const rim = (Math.max(bead, radius * 1.28) * sc.lw + 2) / sc.unit;
    const back = add(point, scale(eye, -rim));
    sc.fan(range(32).map(i => {
      const [dx, dy] = orbit(i, rim, 0, 32);
      return add(back, add(scale(right, dx), scale(down, dy)));
    }), { fill: P.stage, alpha: 1 });
    sc.bead(point, { key: 'selected', color: P.amber, r: bead });
    if (collar) sc.ring(point, { key: 'selected-halo', color: P.amber, r: radius });
    handle.hidden = x < 0 || x > sc.W || y < 0 || y > sc.H;
    handle.style.left = x + 'px';
    handle.style.top = y + 'px';
  }
  function box(key, p, half, color, alpha = 1) {
    const vertices = corners.map(v => pos(add(p, scale(v, half))));
    sc.poly(key, { vertices, faces }, { color, alpha, edges: P.ink });
  }
  function torus(key, radius, minor, z, color) {
    sc.surface(key, (a, b) => pos(circle(a, radius + minor * Math.cos(b), z + minor * Math.sin(b))), {
      u: [0, TAU], v: [0, TAU], nu: 96, nv: 24, color, grid: { every: [6, 6], color: P.ink, alpha: .18 }
    });
  }
  return { pos, size, select, box, torus, down, bottom, barSpace };
}

function rack({ pos, size, select, box, torus }) {
  const [past, now, inner] = unpack(data.next);
  torus('past', 1.18, .21, -.78, P.magenta);
  torus('throat42', .85, .19, .84, P.violet);
  box('boundary', [0, 0, .02], .48, P.cyan, .24);
  for (const [i, v] of corners.entries()) {
    sc.bead(pos(add(scale(v, .48), [0, 0, .02])), { color: P.cyan, r: size(i === now ? .11 : .028) });
  }
  for (const k of range(3)) {
    const a = -1.02 + (k - 1) * .71;
    const p = circle(a, 1.18, -.53);
    const bit = (past >> k) & 1;
    box('past-' + k, p, .14, bit ? P.magenta : P.ink);
    sc.line([pos(p), pos(circle(a, .85, .65))], { color: P.ink, alpha: .52 });
    if (k === 0 && !data.lock.accepted) {
      sc.ring(pos(p), { color: P.magenta, r: size(.24) });
      sc.arrow(pos(circle(a, 1.56, -.17)), pos(p), { color: P.magenta, width: 4 });
    }
  }
  for (const i of range(6)) {
    const p = circle(-1.02 + (i - 2.5) * .48, .85, 1.05);
    box('private-' + i, p, .105, inner >> i & 1 ? P.violet : P.ink);
  }
  for (const u of words) {
    const p = orbit(u, 1.24, .88);
    sc.bead(pos(p), { color: P.violet, r: size(.022) });
    if (u === inner) select(p);
  }
  sc.ring(pos([0, 0, .85]), { normal: axes[2], color: P.violet, r: size(.27) });
}

function crossover({ pos, size, box, select }) {
  const input = unpack(state.seed), output = unpack(data.next);
  const reverse = state.inverse;
  for (const i of range(12)) {
    const bank = i < 3 ? 0 : i < 6 ? 1 : 2;
    const target = bank === 2 ? 2 : 1 - bank;
    const tint = [P.magenta, P.cyan, P.violet][bank];
    const lane = (i - [1, 4, 8.5][bank]) * .28;
    const wire = t => {
      const s = t * t * (3 - 2 * t);
      const z = 1 - (bank + (target - bank) * s);
      const bridge = (bank === 0 ? .38 : bank === 1 ? -.38 : 0) * Math.sin(Math.PI * t);
      return [3 * (t - .5), lane + bridge, z + .18 * lane];
    };
    const path = range(33).map(k => pos(wire(k / 32)));
    sc.tube('wire-' + i, path, { color: tint, width: size(.042), glow: .25 });
    const shift = i - [0, 3, 6][bank];
    box('in-' + i, wire(0), .105, input[bank] >> shift & 1 ? tint : P.ink);
    box('out-' + i, wire(1), .105, output[target] >> shift & 1 ? tint : P.ink);
    if (i === 6) select(wire(state.delta / 63));
    const a = reverse ? .26 : .74;
    sc.arrow(pos(wire(a)), pos(wire(a + (reverse ? -.14 : .14))), { color: tint, width: 3, headSize: size(.12) });
    if (bank === 0) sc.ring(pos(wire(.61)), { color: P.magenta, r: size(.081) });
    if (bank === 2 && state.delta >> shift & 1) {
      sc.bead(pos(wire(.35)), { color: P.violet, r: size(.082) });
    }
  }
}

function fan({ pos, size, box, select }) {
  const center = [.24, 0, 0];
  const vertex = i => add(center, scale(corners[i], .85));
  box('octants', center, .85, P.violet, .065);
  const start = [-1.57, 0, 0];
  sc.bead(pos(start), { color: P.cyan, r: size(.083) });
  sc.arrow(pos(start), pos(center), { color: P.cyan, width: size(.058), headSize: size(.24) });
  sc.bead(pos(center), { color: P.cyan, r: size(.11) });
  if (state.tick === 1) {
    select(center);
    return;
  }
  for (const i of range(8)) {
    const active = i === data.octant, color = P.violet;
    const p = vertex(i);
    sc.arrow(pos(center), pos(p), { color, width: size(active ? .047 : .024), headSize: size(.16) });
    sc.bead(pos(p), { color, r: size(.044 + data.fan.hits[i] * .006) });
    if (active) select(p);
  }
}

function phase({ pos, size, select, torus }) {
  const { image, counts } = data.map;
  torus('source', 1.32, .067, .56, P.violet);
  torus('image', 1.32, .067, -.56, P.cyan);
  torus('throat42', .29, .12, 0, P.violet);
  const source = i => orbit(i, 1.32, .65);
  const target = i => orbit(i, 1.32, -.48);
  for (const i of words) {
    const active = i === state.delta;
    const color = counts[image[i]] > 1 ? P.magenta : P.cyan;
    sc.bead(pos(source(i)), { color: P.violet, r: size(.035) });
    if (counts[i]) sc.bead(pos(target(i)), { color, r: size(.047) });
    sc.line([pos(source(i)), pos(target(image[i]))], {
      color: state.erase ? P.magenta : P.ink,
      width: active ? 3.5 : 1.2, alpha: active ? 1 : state.erase ? .8 : .36
    });
    if (counts[i] === 2) {
      const z = i % 4 ? -.22 : .22;
      sc.arrow(pos(orbit(i, .35, 0)), pos(orbit(i, 1.6, z)), { color: P.magenta, width: 1.6 });
    }
  }
  select(source(state.delta));
}

function well({ pos, size, select, torus, down, bottom, barSpace }) {
  const { w, rate, path } = data;
  const floor = .39 - .18 * w;
  sc.surface('well', (u, v) => pos(circle(u, .25 + 1.19 * v, floor + (.68 - floor) * Math.sqrt(v))), {
    u: [0, TAU], v: [0, 1], nu: 84, nv: 32, color: P.violet,
    alpha: .52, grid: { every: [6, 4], color: P.ink, alpha: .42 }
  });
  torus('dial', 1.44, .052, .68, P.violet);
  for (let t = 0; t < 14; t++) {
    const paid = t < rate;
    const p = orbit(t, 1.44, .78, 14);
    sc.bead(pos(p), { color: paid ? P.cyan : P.magenta, r: size(paid ? .079 : .044) });
    if (paid) sc.line([pos(p), pos(orbit(t, .25, floor, 14))], { color: P.ink, alpha: .52 });
  }
  const hand = orbit(state.delta, .99, floor + .42);
  sc.arrow(pos([0, 0, floor]), pos(hand), { color: P.ink, width: 3 });
  select(hand);
  // Successive spatial directions in separate time slices below the clock.
  const points = path.map((h, t) => add([.41 * (t - 3), 0, -.96], scale(corners[now3Of(h)], .16)));
  sc.tube('history', points.map(pos), { color: P.cyan, width: size(.025) });
  for (const p of points) sc.bead(pos(p), { color: P.cyan, r: size(.046) });

  // Orient the columns in the camera plane so the dial can turn above fixed labels.
  const right = axes.map(v => (sc.p(v)[0] - sc.cx) / sc.unit);
  const eye = sc.facing(), left = stage.getBoundingClientRect().left + stage.clientLeft;
  columns.forEach((heading, i) => {
    const cell = heading.getBoundingClientRect();
    const x = cell.left - left + cell.width / 2;
    const depth = Math.min(cell.width * .08, barSpace * .1);
    const height = (barSpace - 2 * depth) * rates[i] / rates[0];
    const vertices = corners.map(([u, v, z]) => {
      const dx = x + u * cell.width * .29 + v * depth - sc.cx;
      const dy = bottom - depth - v * depth - (1 + z) * height / 2 - sc.cy;
      return scale(add(add(scale(right, dx), scale(down, dy)), scale(eye, -v * depth * 2)), 1 / sc.unit);
    });
    sc.poly('rate-' + i, { vertices, faces }, { color: i < 2 ? P.cyan : P.magenta, edges: P.ink });
  });
}
const scenes = { [RACK]: rack, [WIRE]: crossover, [FAN]: fan, [HEAT]: phase, [WELL]: well };

function trend() {
  const canvas = $('trend');
  if (!canvas.clientWidth || !canvas.clientHeight) return;
  const { card, delta, seed } = state;
  let values, selected = -1, colors;
  if (card === RACK || card === WIRE) {
    const bits = card === RACK ? data.next : data.next ^ seed;
    values = range(12).map(i => bits >> i & 1);
    colors = values.map((_, i) => i >= 6 ? P.violet : i < 3 ? P.magenta : P.cyan);
  } else if (card === FAN) {
    selected = state.tick === 1 ? now3Of(data.next) : data.octant;
    values = state.tick === 1 ? range(8).map(i => i === selected ? data.fan.common : 0) : data.fan.hits;
  } else if (card === HEAT) {
    values = data.map.counts;
    selected = data.map.image[delta];
    colors = values.map(n => n === 2 ? P.magenta : P.cyan);
  } else {
    values = weights;
    selected = data.w;
  }
  const max = Math.max(1, ...values);
  const g = kit.plot(canvas, { x: [-.5, values.length - .5], y: [0, max], pad: [10, 10, 6, 20] });
  values.forEach((v, i) => {
    const color = i === selected ? P.amber : colors?.[i] || P.violet;
    g.rect(i - .37, 0, i + .37, v || .05, color, { alpha: v ? .84 : .28 });
    if (values.length < 16 || i % 8 === 0) g.text(i, 0, String(i), P.ink, { dy: 12, align: 'center', size: 11 });
  });
}

function present(caption, result, summary, rows, detail, audit) {
  text('livePill', 'Δ ' + state.delta + ' · ' + binary(state.delta));
  text('caption', caption);
  text('result', result);
  text('summary', summary);
  text('detail', detail);
  text('audit', audit);
  $('readouts').innerHTML = rows.map(([label, value, cls], i) =>
    '<div class="' + (i === 0 ? 'key' : cls || '') + '"><dt>' + label + '</dt><dd>' + value + '</dd></div>').join('');
}

function summarize() {
  const { seed, ext, delta, card, inverse, erase } = state;
  const { next, force, check, lock, fan, octant, map, path, w, rate } = data;
  const [p, n, u] = unpack(seed), [past, now, inner] = unpack(next);
  const motion = n + ' → ' + now;
  const publicStep = p + ' ⊕ ' + force + ' ⊕ ' + ext + ' = ' + now;
  const d = 'Δ ' + delta;
  if (card === RACK) {
    const cuts = '4096 → ' + lock.locked + ' → ' + lock.legal;
    const verdict = lock.accepted ? L('因果锁定', 'Causal lock') : L('越出因果锥，已拦截', 'Outside cone, blocked');
    present('p′ = n = ' + n + '  ·  n′ = ' + publicStep,
      lock.accepted ? cuts + '  ·  ' + d : verdict + ' · ' + past3Of(data.candidate) + ' ≠ ' + n,
      'p′ · n′ · u′', [
        [L('候选状态', 'Candidate states'), cuts],
        ['0–2 · p′ = n', past + ' · 0 DOF'],
        ['3–5 · n′', now + ' · 3 bit'],
        ['6–11 · u′', inner + ' · 6 bit', 'v'],
        [L('内部选择', 'Private choices'), lock.legal, 'v'],
        [verdict, 'p′ = ' + past3Of(data.candidate) + (lock.accepted ? ' = ' : ' ≠ ') + n, lock.accepted ? 'wide' : 'wide m']
      ], L('静态 3 位空间快照隐藏了 512 个微态（9 位）。沿连续因果轨迹，历史和边界通量给定后，观察者只能用 6 个私有位选择 64 个后继态之一。',
        'A static 3-bit spatial snapshot hides 512 microstates (9 bits). Along a continuous causal path, fixed history and boundary flux leave 64 privately writable successors (6 bits).'),
      'u′ = R₄₂(' + u + ' ⊕ ' + delta + ') = ' + inner);
  } else if (card === WIRE) {
    const forward = seed + ' → ' + next, back = next + ' → ' + data.back;
    const label = L(...gateNames[u & 3]);
    const round = check.recovered + ' / 4096';
    present(label + ' · ' + (inverse ? 'Φ⁻¹ ' + back : 'Φ ' + forward),
      round + ' · ' + d + ' · u ' + (inverse ? inner + ' → ' + u : u + ' → ' + inner),
      'h ⊕ h′ = ' + binary(seed ^ next, 12), [
        [L('逆向复原', 'Recovered'), round],
        ['Φ', forward], ['Φ⁻¹', back],
        ['n′ = p ⊕ SelfGate₃ ⊕ E', publicStep, 'wide'],
        ['u′ = R₄₂(u ⊕ Δ)', inner, 'v'],
        [L('不同的像', 'Distinct images'), check.images]
      ], L('E = Δ = 0 时，(5,5,0) 首拍空间不动，内位却按 0 → 21 → 63 → 0 进动。(0,0,42) 的十二位全部不动。',
        'At E = Δ = 0, (5,5,0) holds its spatial pair for one tick while the core cycles 0 → 21 → 63 → 0. All twelve bits of (0,0,42) stay fixed.'),
      check.images === 4096 ? L('整个状态可逆，丢失 0 位。', 'The full state is reversible. Zero bits lost.') : L('出现碰撞', 'Collision'));
  } else if (card === FAN) {
    if (state.tick === 1) {
      present('h₀ ' + seed + ' · ' + motion + ' · ' + d,
        L('第一拍', 'Tick 1') + ' · ' + fan.common + ' → 1 · n′ = ' + now,
        'n′ = ' + now, [
          [L('空间轨迹', 'Spatial path'), motion],
          [L('首拍重合', 'Same first step'), fan.common + ' / 64'],
          ['u′', inner, 'v']
        ], L('改写发生在计算公开位之后。', 'The rewrite happens after the public step.'),
        'n′ = ' + publicStep);
      return;
    }
    const hits = fan.hits.join(' ');
    present('h₀ ' + seed + ' · ' + motion + ' → ' + octant + ' · ' + d,
      fan.common + '/64 · ' + fan.directions + '/8 · [' + hits + ']', hits, [
        [L('空间轨迹', 'Spatial path'), motion + ' → ' + octant],
        [L('首拍重合', 'Same first step'), fan.common + ' / 64'],
        [L('次拍卦限', 'Octants reached'), fan.directions + ' / 8', 'v'],
        ['u′', inner, 'v'], [L('所选方向', 'Chosen octant'), octant, 'a'],
        [L('方向 0–7 的次数', 'Hits for 0–7'), hits, 'wide']
      ], L('首拍仍用旧门。下一拍才读到新门，球的大小表示到达次数。', 'The first step uses the old gate. The second reads the new gate. Larger spheres mark more hits.'),
      'n″ = ' + n + ' ⊕ ' + selfForce3(now, inner) + ' = ' + octant);
  } else if (card === HEAT) {
    const count = '64 → ' + map.size;
    present(erase ? L('均匀输入', 'Uniform input') + ' · u ↦ u & 0x3E' : 'u ↦ R₄₂(u ⊕ Δ) · ' + d,
      count + ' · ' + map.pairs + ' × (2 → 1) · ' + map.lost + ' bit', count, [
        [L('输入与像', 'Inputs and images'), count],
        [L('碰撞对数', 'Collision pairs'), map.pairs, erase ? 'm' : ''],
        [L('信息损失', 'Information lost'), map.lost + ' bit'],
        [L('选中输入 u = Δ', 'Selected input u = Δ'), delta + ' → ' + map.image[delta], 'wide a'],
        [L('等温散热下界', 'Isothermal heat bound'), map.lost + ' × kᵦT ln 2', 'wide']
      ], L('品红线连接合并的输入。射线示意可逆模型中被转存的位，未测算热流。', 'Magenta lines pair the merged inputs. Rays suggest where a reversible model could route the bit. Heat flow is uncalibrated.'),
      L('逐一统计 64 个输入的像。', 'Image counts cover all 64 inputs.'));
  } else {
    const trail = path.map(now3Of).join(' → ');
    present(d + ' · w = ' + w + ' · ⌊14 / ' + (1 + w) + '⌋ = ' + rate,
      'n₀…₆  ' + trail, weights.join(' '), [
        [L('每轮刷新', 'Refreshes per budget'), rate + ' / 14'],
        [L('改写位数', 'Hamming weight'), w],
        [L('缺帧', 'Skipped frames'), 14 - rate, 'm'],
        ['C(6, w)', weights.join(' '), 'wide v'],
        [L('刷新次数 · w = 0…6', 'Refreshes · w = 0…6'), rates.join(' '), 'wide'],
        ['n₀…₆', trail, 'wide']
      ], L('下方轨迹只在第一拍写入 Δ，随后五拍不再写入。表盘按每拍相同的改写代价计费。',
        'The path below the clock applies Δ once, then evolves for five more ticks. The dial budgets a repeated cost per refresh.'),
      'u₀…₆ = ' + path.map(inner6Of).join(' → '));
  }
}

const paint = kit.painter(() => {
  sc.begin();
  scenes[state.card](viewport());
  sc.end();
  // kit.solid replaces the live canvas each time the stage wakes.
  const live = stage.querySelector('canvas.solid-gl:not([role])');
  if (live) {
    live.setAttribute('role', 'img');
    for (const attr of ['aria-labelledby', 'aria-describedby']) live.setAttribute(attr, stage.getAttribute(attr));
  }
  trend();
}, [stage, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
const sc = kit.solid(stage, { canvas: $('cv'), ...camera, onChange: paint });
const embeddedLab = TRV.embed && !TRV.figure;
let inView = !embeddedLab || !window.IntersectionObserver;
let resume = false;
const clock = kit.clock({
  speeds: $('speedChips'),
  range: $('lam'), rangeStep: 1, label: $('tau'), play: $('play'), max: 63, rate: 6,
  format: t => 'Δ ' + Math.round(t),
  onChange(t) {
    resume = false;
    playLabel();
    if (state.delta !== Math.round(t)) render(Math.round(t));
  }
});
// In a scrolling lab the reader can pick a card while its stage is offscreen.
if (embeddedLab && window.IntersectionObserver) {
  new IntersectionObserver(entries => {
    inView = entries.at(-1).intersectionRatio >= .5;
    if (!inView && clock.playing) {
      clock.pause();
      resume = !TRV.reduceMotion && !TRV.still;
    } else if (inView && resume) clock.play();
  }, { threshold: .5 }).observe(stage);
}
function seek(delta) {
  resume = false;
  clock.pause();
  clock.set(kit.clamp(delta, 0, 63), true);
  render(clock.t);
}
function render(delta) {
  state.delta = delta;
  calculate();
  summarize();
  $('delta').value = delta;
  $('ext').value = state.ext;
  text('value', binary(delta) + ' · ' + delta);
  text('external', state.ext);
  handle.setAttribute('aria-valuenow', delta);
  handle.setAttribute('aria-valuetext', delta + ' / 63 · ' + binary(delta));
  if (state.card === RACK) {
    $('tamper').setAttribute('aria-pressed', state.tamper);
    writes.set(+state.tamper, true);
  } else if (state.card === WIRE) {
    const word = inner6Of(state.seed);
    $('gate').value = word;
    $('inverse').setAttribute('aria-pressed', state.inverse);
    modes.set(word & 3, true);
    direction.set(+state.inverse, true);
  } else if (state.card === FAN) {
    seeds.set(state.seed, true);
    ticks.set(state.tick, true);
  } else if (state.card === HEAT) {
    maps.set(+state.erase, true);
  } else {
    budgets.set(delta, true);
    for (const [i, heading] of columns.entries()) {
      if (i === data.w) heading.setAttribute('aria-current', 'true');
      else heading.removeAttribute('aria-current');
    }
  }
  for (const b of $('bits').children) {
    const bit = delta >> Number(b.dataset.bit) & 1;
    b.textContent = bit;
    b.setAttribute('aria-pressed', String(!!bit));
  }
  paint();
}
function compare(key, value) {
  state[key] = value;
  seek(state.delta);
}
const writes = kit.chips($('writes'), 'tamper', v => compare('tamper', v === '1'));
function setGate(word) {
  compare('seed', pack12(past3Of(state.seed), now3Of(state.seed), word));
}
const modes = kit.chips($('modes'), 'mode', v => setGate(21 * v));
const direction = kit.chips($('direction'), 'inverse', v => compare('inverse', v === '1'));
const seeds = kit.chips($('seeds'), 'seed', v => compare('seed', Number(v)));
const ticks = kit.chips($('ticks'), 'tick', v => {
  compare('tick', Number(v));
  localize();
});
const maps = kit.chips($('maps'), 'erase', v => compare('erase', v === '1'));
const budgets = kit.chips($('budgets'), 'delta', v => seek(Number(v)));
for (const i of range(6).reverse()) {
  const b = document.createElement('button');
  b.className = 'chip';
  b.type = 'button';
  b.dataset.bit = i;
  b.setAttribute('aria-label', 'Δ ' + 'XYZ'[i >> 1] + ' [' + (i & 1) + ']');
  b.addEventListener('click', () => seek(state.delta ^ (1 << i)));
  $('bits').append(b);
}
$('delta').addEventListener('input', e => seek(+e.target.value));
$('ext').addEventListener('input', e => {
  state.ext = +e.target.value;
  seek(state.delta);
});
for (const key of ['tamper', 'inverse']) {
  $(key).addEventListener('click', () => compare(key, !state[key]));
}
$('gate').addEventListener('change', e => setGate(+e.target.value));
$('gateSeeds').addEventListener('click', e => {
  const button = e.target.closest('[data-word]');
  if (!button) return;
  state.seed = Number(button.dataset.word);
  state.ext = 0;
  seek(0);
});
$('rew').addEventListener('click', () => seek(0));
// Step from the displayed integer for both the transport and the clock's arrow keys.
clock.stepBy = k => seek(state.delta + k);
$('step').addEventListener('click', () => clock.stepBy(1));

let drag;
handle.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  e.stopPropagation();
  clock.pause();
  handle.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, delta: state.delta };
});
handle.addEventListener('pointermove', e => {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x, dy = drag.y - e.clientY;
  const distance = dx + dy;
  seek(drag.delta + Math.round(90 * distance / stage.clientWidth));
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', e => {
  const d = state.delta;
  const value = { ArrowLeft: d - 1, ArrowRight: d + 1, ArrowUp: d + 1, ArrowDown: d - 1, Home: 0, End: 63 }[e.key];
  if (value == null) return;
  e.preventDefault();
  e.stopPropagation();
  seek(value);
});
function reset(ms) { sc.view([camera.yaw, camera.pitch, camera.zoom], ms); }
$('reset').addEventListener('click', () => reset(180));
stage.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const key = e.key.toLowerCase();
  const { yaw, pitch, zoom } = sc.cam;
  const turn = { a: [.18, 0], d: [-.18, 0], w: [0, .14], s: [0, -.14] }[key];
  if (turn) sc.view([yaw + turn[0], kit.clamp(pitch + turn[1], -1.5, 1.5), zoom], 120);
  else if (key === '+' || key === '-') sc.view([yaw, pitch, kit.clamp(zoom * (key === '+' ? 1.15 : 1 / 1.15), .6, 2.6)], 120);
  else if (key === 'r') reset(180);
  else return;
  e.preventDefault();
});

const copy = document.querySelector('.drawer-evidence');
for (const item of $('evidence').children) {
  if (item.matches('h2, #infoBtn')) continue;
  const clone = item.cloneNode(true);
  clone.removeAttribute('id');
  clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  copy.append(clone);
}
$('infoBtn').addEventListener('click', () => clock.pause());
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

function playLabel() {
  const play = $('play');
  const label = clock.playing ? L('暂停', 'Pause') : L('播放', 'Play');
  if (play.getAttribute('aria-label') !== label) play.setAttribute('aria-label', label);
}
function syncTitles() {
  const lang = TRV.lang();
  for (const el of document.querySelectorAll('button[aria-label]')) {
    const label = lang === 'en' ? (el.dataset.ariaEn || el.getAttribute('aria-label')) : el.getAttribute('aria-label');
    if (label) el.title = label;
  }
}
// The shell translates static labels at DOMContentLoaded. The clock also changes its action independently.
document.addEventListener('DOMContentLoaded', syncTitles, { once: true });
new MutationObserver(records => {
  for (const { target } of records) {
    if (target.matches('button[aria-label]')) target.title = target.getAttribute('aria-label');
  }
}).observe(document.body, { subtree: true, attributeFilter: ['aria-label'] });
function localize() {
  const config = presets[state.card];
  text('title', L(...config.title));
  text('question', L(...config.question));
  const legend = state.card === FAN && state.tick === 1 ? config.legend.slice(0, 1) : config.legend;
  $('legend').innerHTML = legend.map(([c, zh, en]) =>
    '<span><i class="sw box ' + c + '"></i>' + L(zh, en) + '</span>').join('');
  $('gate').replaceChildren(...gateNames.map((label, i) => new Option(L(...label) + ' · ' + i * 21, i * 21)));
  $('gate').value = inner6Of(state.seed);
  for (const b of $('modes').children) b.setAttribute('aria-label', L(...gateNames[b.dataset.mode]));
  playLabel();
  syncTitles();
  summarize();
  paint();
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(Object.entries(presets).map(([id, p]) => [id, p.note])),
  onPick(card) {
    clock.pause();
    Object.assign(state, { card, seed: card === WIRE ? pack12(5, 5, 0) : pack12(0, 3, 42),
      ext: 0, inverse: false, tamper: false, erase: card === HEAT, tick: 2 });
    $('locks').hidden = card !== RACK;
    $('gates').hidden = card !== WIRE;
    $('boundary').hidden = card !== RACK && card !== WIRE;
    $('writes').hidden = card !== RACK;
    $('modes').hidden = $('direction').hidden = card !== WIRE;
    $('seeds').hidden = $('ticks').hidden = card !== FAN;
    $('maps').hidden = card !== HEAT;
    $('budgets').hidden = card !== WELL;
    $('staircase').hidden = $('spectrum').hidden = card !== WELL;
    reset(opening ? 0 : 220);
    seek(presets[card].still);
    localize();
    if (!opening && !TRV.still && !TRV.reduceMotion) {
      if (inView) clock.play();
      else resume = true;
    }
    opening = false;
  }
});
kit.keys(Object.fromEntries(Object.keys(presets).map((id, i) => [String(i + 1), () => cards.pick(id)])));
TRV.onLang(localize);
cards.pick(cards.initial(RACK));
if (TRV.figure && !TRV.still && !TRV.reduceMotion) kit.autoplay(clock, stage);
window.TRV_THUMB = async () => {
  cards.pick(RACK);
  await kit.ready();
  paint.now();
};
window.FEISTEL12_DEBUG = Object.freeze({
  past3Of, now3Of, inner6Of, pack12, axisSelfForceBit, selfForce3, rotInner42,
  stepDynamics12, invertDynamics12, permissions, fanout, landauer, popcnt6, rate, rollout,
  get state() { return structuredClone({ ...state, ...data, weights, rates, playing: clock.playing }); }
});
})();
