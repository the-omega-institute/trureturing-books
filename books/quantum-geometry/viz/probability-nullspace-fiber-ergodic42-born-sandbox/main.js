'use strict';
const { kit, L, palette: P } = window.TRV;
const { sigma, ink, cyan, magenta, amber, violet, dim } = P;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const words = indices(64);
const lanes = w => [w & 3, (w >> 2) & 3, (w >> 4) & 3];
const bit = (w, i) => (w >> i) & 1;
const ratio = (a, b) => a + '/' + b;

// One 12-bit state h. An observer reads the bits of a mask. Every state
// that agrees on them is compatible, and the event E₄₂ needs bits 1, 3, 5.
const EVENT = 0x2A;
const states = indices(4096);
const inEvent = h => (h & EVENT) === EVENT;
const fibers = new Map();
function fiber(h, mask) {
  const key = (h & mask) + '/' + mask;
  if (!fibers.has(key)) {
    const compatible = states.filter(g => ((g ^ h) & mask) === 0);
    fibers.set(key, { compatible, size: compatible.length, hits: compatible.filter(inEvent).length });
  }
  return fibers.get(key);
}
const widths = [0, 2, 4, 6, 12];
const windowFiber = (h, width) => fiber(h, 2 ** width - 1);
const MASK_A = 0x555, MASK_B = 0xAAA;

// D = {w < cut} and H = {w odd} slice the same 64 states in either order.
function bayes(cut) {
  const inD = w => w < cut, inH = w => w % 2 === 1;
  const d = words.filter(inD).length, h = words.filter(inH).length;
  return { d, h, both: words.filter(w => inD(w) && inH(w)).length };
}

// Multiplication by x in 𝔽₂[x]/(x⁶ + x + 1), centred on state 42.
const THROAT = 42;
const next = w => {
  const d = (w ^ THROAT) << 1;
  return (d & 64 ? d ^ 0b1000011 : d) ^ THROAT;
};
const orbit = [0];
while (next(orbit[orbit.length - 1]) !== 0) orbit.push(next(orbit[orbit.length - 1]));
// The three 21-state channels of §38.50, indexed by base-4 offsets from 42.
function channel(w) {
  const d = lanes(w ^ THROAT), weight = d.filter(Boolean).length;
  if (!weight) return null;
  if (weight === 1) return d.findIndex(Boolean);
  if (weight === 2) return d.indexOf(0);
  return (d[0] + d[1] + d[2]) % 3;
}
const CHAIR = 0x33FF33FFFFFFFFFFn;
const observables = [
  ['bit₀ = 1', w => w % 2 === 1],
  ['w < 56', w => w < 56],
  ['Chair44', w => (CHAIR >> BigInt(w) & 1n) === 1n],
  ...['F₀', 'F₁', 'F₂'].map((name, i) => [name, w => channel(w) === i]),
].map(([name, test]) => ({ name, test,
  space: words.filter(w => w !== THROAT && test(w)).length,
  // counts[n] is the number of hits among the first n states of the orbit.
  counts: orbit.reduce((row, w) => [...row, row[row.length - 1] + Number(test(w))], [0]) }));

const cayley = ([u, v]) => [v * v - u * u, 2 * u * v, v * v + u * u];
const slopes = [[1, 3], [1, 2], [2, 3], [3, 4]];
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
// 28/64 = 7/16, with the reduced form dropped when it says nothing new.
function reduced(a, b) {
  const g = gcd(a, b), p = a / g, q = b / g;
  return ratio(a, b) + (a === 0 ? ' = 0' : g === 1 && q > 1 ? '' : a === b && b === 1 ? '' : ' = ' + (q === 1 ? p : ratio(p, q)));
}
function norms(pair) {
  const [x, y, r] = cayley(pair), g = gcd(gcd(x, y), r);
  const [a, b, c] = [x / g, y / g, r / g];
  return { x: a, y: b, r: c, squares: a * a + b * b, total: c * c, sum: Math.abs(a) + Math.abs(b) };
}

// Paths that share a nullspace tag add before squaring.
const TAG = 2730 & 511, MACRO = 2730 >> 9;
function intensity(paths) {
  const amplitudes = new Map();
  for (const [tag, sign] of paths) amplitudes.set(tag, (amplitudes.get(tag) || 0) + sign);
  return [...amplitudes.values()].reduce((s, a) => s + a * a, 0);
}

const [WINDOW, MASKS, ORBIT, CAYLEY, TAGS] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [WINDOW]: {
    stop: 'window', still: 2, max: 4, rate: 0.7, view: [-2.42, 0.62],
    param: ['窗口宽度 W', 'Window width W'], plot: ['事件比例 · 随 W', 'Event ratio · by W'],
    title: ['4096 个态 · 一扇窗', '4096 states · one window'],
    caption: ['柱高是这一格上还相容的态数。底座四层 z 平铺成四块。', 'Column height counts compatible states. The four z layers lie side by side.'],
    note: ['拉宽窗口，柱子成批消失。再换 1365，比例在 W = 2 就落到 0。', 'Widen the window and columns vanish. Try 1365, where the ratio hits 0 at W = 2.'],
    legend: [['cy', '在 E₄₂ 内', 'In E₄₂'], ['mg', '在 E₄₂ 外', 'Outside E₄₂'], ['am', '真实的态', 'Actual state']],
    draw: windowScene,
  },
  [MASKS]: {
    stop: 'masks', still: 55, max: 63, rate: 14, view: [-0.5, 0.42], base: 1,
    param: ['切口 D = {w < c}', 'Cut D = {w < c}'], plot: ['64 个态 · 按 w 排列', '64 states · ordered by w'],
    title: ['两副掩码 · 一次切片', 'Two masks · one slice'],
    caption: ['A 读偶数位，B 读奇数位。第三块按 w < c 和奇偶切片。', 'A reads even bits and B odd bits. The third block is sliced by w < c and by parity.'],
    note: ['同一个态，A 得 1/8，B 得 1。拖动切口，两种次序的乘积总相等。', 'For the same state A gets 1/8 and B gets 1. Move the cut and both products stay equal.'],
    legend: [['cy', '命中 / D ∩ H', 'Hit / D ∩ H'], ['mg', '落空 / 仅 H', 'Miss / H only'], ['vi', '仅 D', 'D only'], ['am', '切口', 'Cut']],
    draw: masksScene,
  },
  [ORBIT]: {
    stop: 'orbit', still: 63, max: 63, rate: 9, view: [-0.52, 0.38],
    param: ['已走步数 n', 'Ticks n'], plot: ['时间频率 · 空间比例', 'Time frequency · space ratio'],
    title: ['63 步一圈 · 42 不动', '63 ticks · 42 stays'],
    caption: ['圆环是当前态，中间的琥珀方块是 42。每步 d 乘以 x。', 'The ring is the current state. The amber cube is 42. Each tick multiplies d by x.'],
    note: ['走满 63 步回到 0。这时每个观察量的频率恰好等于空间比例。', 'After 63 ticks the walk is back at 0 and every frequency equals its space ratio.'],
    legend: [['cy', '到过，命中', 'Visited, hit'], ['mg', '到过，未命中', 'Visited, miss'], ['vi', '未到', 'Unvisited'], ['am', '当前态与 42', 'Current state and 42']],
    draw: orbitScene,
  },
  [CAYLEY]: {
    stop: 'cayley', still: 1, max: 3, rate: 0.7, view: [-0.36, 0.3],
    param: ['凯莱坐标 [u:v]', 'Cayley point [u:v]'], plot: ['平方和 · 绝对值之和', 'Sum of squares · sum of sizes'],
    title: ['有理旋转 · 两种总量', 'Rational turns · two totals'],
    caption: ['圆弧转到有理点，半径不变。品红线段是伸出 |x| + |y| = 1 的那一截。', 'The arc ends at a rational point with the radius unchanged. The magenta segment sticks out past |x| + |y| = 1.'],
    note: ['依次换四个角度。平方和总是 1，绝对值之和每次都大于 1。', 'Try the four angles. The squares always add up to 1. The sizes add up to more.'],
    legend: [['cy', '圆弧', 'Arc'], ['mg', '|x| + |y| = 1 与超出', '|x| + |y| = 1 and excess'], ['am', '旋转后的点', 'Rotated point']],
    draw: cayleyScene,
  },
  [TAGS]: {
    stop: 'tags', still: 1, max: 511, rate: 36, view: [-0.5, 0.36],
    param: ['标签差 δ = e₁ ⊕ e₂', 'Tag gap δ = e₁ ⊕ e₂'], plot: ['强度 I · 随 δ', 'Intensity I · by δ'],
    title: ['九位标签 · 干涉开关', 'Nine tag bits · interference'],
    caption: ['两条路径落进同一个宏观像素。小格位置是 9 位标签，右柱是强度。', 'Both paths reach one macro-pixel. The cell shows the 9-bit tag and the column shows the intensity.'],
    note: ['δ = 0 时强度是 4 或 0。翻动任何一位，两种符号都得 2。', 'At δ = 0 the intensity is 4 or 0. Flip any bit and both signs give 2.'],
    legend: [['cy', '路径 1', 'Path 1'], ['mg', '路径 2', 'Path 2'], ['vi', '强度', 'Intensity'], ['am', 'e₂', 'e₂']],
    draw: tagsScene,
  },
};
let card = WINDOW, n = 2, state = 2730, seen = 0, signs = [1, 1];
const base = () => presets[card].base || 0;
const slopeName = i => '[' + slopes[i].join(':') + ']';
const value = i => card === WINDOW ? widths[i] : card === CAYLEY ? slopeName(i) : i + base();
const param = () => L(...presets[card].param);
const signed = s => (s > 0 ? '+' : '−') + '1';
const binary = (w, digits) => w.toString(2).padStart(digits, '0');
const paths = delta => [[TAG, signs[0]], [TAG ^ delta, signs[1]]];
function readouts(result, rows, insight, plot) {
  $('result').textContent = result;
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + data + '</dd></div>').join('');
  $('insight').textContent = insight;
  $('plotValue').textContent = plot;
}
function describe() {
  $('title').textContent = L(...presets[card].title);
  if (card === WINDOW) {
    const W = widths[n], f = windowFiber(state, W), low = Math.min(W, 6);
    readouts('W = ' + W + ' · P(E₄₂) = ' + reduced(f.hits, f.size) + ' · S = ' + (12 - W) + L(' 位', ' bits'), [
      ['P(E₄₂)', reduced(f.hits, f.size)], [L('态 h', 'State h'), state + ' = 0x' + state.toString(16).toUpperCase()],
      [L('相容纤维', 'Compatible fiber'), f.size + ' / 4096'], ['S = 12 − W', 12 - W],
      [L('底座格数 × 柱高', 'Base cells × height'), 2 ** (6 - low) + ' × ' + 2 ** (6 - (W - low))],
      [L('h 是否在 E₄₂ 内', 'h in E₄₂'), Number(inEvent(state))]],
    L('态 h 始终没有变。变的是与已读位相容的态有多少。', 'The state h never changes. Only the number of states compatible with the bits read does.'), 'h = ' + state);
  } else if (card === MASKS) {
    const a = fiber(state, MASK_A), b = fiber(state, MASK_B), cut = value(n), { d, h, both } = bayes(cut);
    readouts('A: ' + reduced(a.hits, a.size) + ' · B: ' + reduced(b.hits, b.size) + ' · P(D ∩ H) = ' + reduced(both, 64), [
      [L('A 与 B 的 P(E₄₂)', 'P(E₄₂) for A and B'), reduced(a.hits, a.size) + ' · ' + reduced(b.hits, b.size)],
      [L('A 读到 · 0x555', 'A reads · 0x555'), binary(state & MASK_A, 12)], [L('B 读到 · 0xAAA', 'B reads · 0xAAA'), binary(state & MASK_B, 12)],
      ['|D| · |H| · |D ∩ H|', [d, h, both].join(' · ')],
      ['P(H|D) · P(D)', '(' + ratio(both, d) + ')·(' + ratio(d, 64) + ') = ' + reduced(both, 64)],
      ['P(D|H) · P(H)', '(' + ratio(both, h) + ')·(' + ratio(h, 64) + ') = ' + reduced(both, 64)]],
    L('两位观察者面对同一个 h。比例属于各自的纤维。', 'Both observers face the same h. Each ratio belongs to its own fiber.'), 'c = ' + cut);
  } else if (card === ORBIT) {
    const o = observables[seen], hits = o.counts[n], w = orbit[n % 63];
    readouts('n = ' + n + ' · w = ' + w + ' · ' + o.name + ': ' + (n ? ratio(hits, n) : '—') + ' → ' + ratio(o.space, 63), [
      [L('时间频率', 'Time frequency'), n ? ratio(hits, n) : '—'], [L('空间比例', 'Space ratio'), ratio(o.space, 63)],
      [L('当前态 w · d = w ⊕ 42', 'State w · d = w ⊕ 42'), w + ' · ' + (w ^ THROAT)],
      [L('坐标 (x, y, z)', 'Position (x, y, z)'), '(' + lanes(w).join(', ') + ')'],
      [L('周期 · 不动点', 'Period · fixed point'), orbit.length + ' · ' + THROAT]],
    L('频率由前 n 个态算出，从 0 开始计。只有满一圈才保证相等。', 'The frequency counts the first n states, starting at 0. Equality is guaranteed only after a full cycle.'), o.name);
  } else if (card === CAYLEY) {
    const { x, y, r, squares, total, sum } = norms(slopes[n]);
    readouts(ratio(x * x, total) + ' + ' + ratio(y * y, total) + ' = ' + squares / total + ' · ' + ratio(x, r) + ' + ' + ratio(y, r) + ' = ' + ratio(sum, r), [
      [L('平方和', 'Sum of squares'), ratio(x * x, total) + ' + ' + ratio(y * y, total) + ' = ' + squares / total],
      [L('绝对值之和', 'Sum of sizes'), ratio(x, r) + ' + ' + ratio(y, r) + ' = ' + ratio(sum, r)],
      [slopeName(n) + ' → (X, Y, R)', '(' + cayley(slopes[n]).join(', ') + ')'],
      [L('旋转', 'Rotation'), '(' + r + ', 0) → (' + x + ', ' + y + ')'],
      [L('超出 1 的部分', 'Excess over 1'), ratio(sum - r, r)]],
    L('旋转保持平方和，所以用平方分份额，总量始终是 1。', 'Rotation preserves the sum of squares, so shares given by squares always total 1.'), slopeName(n));
  } else {
    const I = intensity(paths(n)), flips = binary(n, 9).replaceAll('0', '').length;
    readouts('δ = ' + n + ' · (α₁, α₂) = (' + signs.map(signed).join(', ') + ') · I = ' + I, [
      [L('强度 I', 'Intensity I'), I], ['e₁', binary(TAG, 9)], ['e₂', binary(TAG ^ n, 9)],
      [L('不同的位数', 'Differing bits'), flips + ' / 9'],
      [L('合成方式', 'Rule'), n ? 'α₁² + α₂² = 2' : '(α₁ + α₂)² = ' + I],
      [L('宏观像素', 'Macro-pixel'), binary(MACRO, 3) + ' = ' + MACRO]],
    n ? L('标签不同，两条路径分属两根纤维，符号不再起作用。', 'The tags differ, so the paths lie in separate fibers and the signs no longer matter.')
      : L('标签相同，两条路径先相加再平方。', 'The tags agree, so the paths add before squaring.'), 'I = ' + I);
  }
}

// Fit in the space between the HUD bands. Pan only when zoom would push
// the draggable selection under a caption or outside the viewport.
const { add, scale, lerp } = kit.v3;
const corners = indices(8).map(i => [1, 2, 4].map(bit => i & bit ? 1 : -1));
const faces = [[0, 4, 6, 2], [1, 3, 7, 5], [0, 1, 5, 4], [2, 6, 7, 3], [0, 2, 3, 1], [4, 5, 7, 6]];
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
// Measure the free band between the title and the legend once per paint.
const placedLabels = [];
let handleBox;
let band = { top: 0, bottom: 0 };
function measure() {
  const above = $('caption').parentElement, below = $('legend').parentElement;
  band = TRV.thumbMode ? { top: 0, bottom: sc.H } :
    { top: Math.max(above.offsetTop + above.offsetHeight, stops.offsetTop + stops.offsetHeight), bottom: below.offsetTop };
  stage.style.setProperty('--above', band.top + 'px');
  stage.style.setProperty('--below', sc.H - band.bottom + 'px');
}
function fit(points, margin, anchor) {
  const { top, bottom } = band;
  const xy = points.map(sc.p);
  const extent = i => {
    const coords = xy.map(p => p[i]);
    return [Math.min(...coords), Math.max(...coords)];
  };
  const [left, right] = extent(0), [high, low] = extent(1);
  const k = sc.cam.zoom * Math.min((sc.W - 2 * margin) / (right - left),
    (bottom - top - 2 * margin) / (low - high));
  // Center the projected bounds.
  const pad = handle.offsetWidth / 2 + 5;
  const [x, y] = sc.p(scale(anchor, k));
  const midX = k * (sc.cx - (left + right) / 2);
  const midY = k * (sc.cy - (high + low) / 2) + (top + bottom) / 2 - sc.cy;
  const dx = kit.clamp(x + midX, pad, sc.W - pad) - x;
  const dy = kit.clamp(y + midY, top + pad, bottom - pad) - y;
  const offset = axes.map(v => {
    const [px, py] = sc.p(v);
    return ((px - sc.cx) * dx + (py - sc.cy) * dy) / sc.unit ** 2;
  });
  const hx = x + dx, hy = y + dy;
  handleBox = pad > 5 ? [hx - 24, hy - 24, hx + 24, hy + 24] : null;
  return v => add(offset, scale(v, k));
}
// Each cell is [centre, half size, color]. The half size is one number or one per axis.
function blocks(cells, at) {
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [p, r, color] of cells) {
    const base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(add(p, c.map((v, i) => v * (r[i] ?? r)))));
    for (const f of faces) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  if (cells.length) sc.poly('cells', mesh, { colors, edges: false });
}

const lattice = words.map(x => lanes(x).map(q => q - 1.5));
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
const samples = (count, f) => indices(count + 1).map(i => f(i / count));
const boxPoints = (center, half) => corners.map(c => add(center, c.map((v, i) => v * half[i])));
// Use opposite margins within the live HUD bounds. A leader joins the label to its point.
function label(key, point, text, side, level, color, cls) {
  const span = band.bottom - band.top - 34;
  if (TRV.thumbMode || span < 0 || sc.cam.zoom > 1.05) return;
  const tag = (x, y) => sc.tag(key, [x, y], text, 'num backed label-' + key + ' ' + cls, { screen: true });
  tag(sc.cx, sc.cy);
  const el = stage.querySelector('.label-' + key);
  const w = el.offsetWidth / 2, h = el.offsetHeight / 2;
  const inset = sc.W < 540 ? 40 : 58;
  for (const edge of side ? [side, -side] : [0]) for (const row of [level, 1 - level, 0.5]) {
    const slot = edge === 0 ? sc.cx : edge < 0 ? inset : sc.W - inset;
    const x = kit.clamp(slot, w + 6, sc.W - w - 6);
    const y = kit.clamp(band.top + 17 + row * span, band.top + h + 4, band.bottom - h - 4);
    const overlaps = ([l, t, r, b], gap) =>
      x + w + gap > l && x - w - gap < r && y + h + gap > t && y - h - gap < b;
    if ((handleBox && overlaps(handleBox, 0)) || placedLabels.some(box => overlaps(box, 4))) continue;
    tag(x, y);
    placedLabels.push([x - w, y - h, x + w, y + h]);
    const [u, v] = sc.p(point);
    const dx = kit.clamp(u, x - w, x + w) - u, dy = kit.clamp(v, y - h, y + h) - v;
    if (!dx && !dy) return;
    const end = axes.map(axis => {
      const [a, b] = sc.p(axis);
      return ((a - sc.cx) * dx + (b - sc.cy) * dy) / sc.unit ** 2;
    });
    sc.line([front(point, 6), front(add(point, end), 6)], { color, width: 1, alpha: 0.65 });
    return;
  }
  el.hidden = true;
}

// The base 4 × 4 × 4 is unfolded into four decks, one per z. A column over
// base cell w counts the compatible states whose low six bits are w.
const HEIGHT = 3.6;
function windowScene() {
  const { compatible } = windowFiber(state, widths[n]);
  const levels = words.map(() => []);
  for (const h of compatible) levels[h & 63].push(h >> 6);
  const foot = w => {
    const [x, y, z] = lanes(w);
    return [x - 1.5 + (z & 1 ? 2.3 : -2.3), y - 1.5 + (z >> 1 ? 2.3 : -2.3)];
  };
  const level = k => -HEIGHT / 2 + (k / 64) * HEIGHT;
  const anchor = [...foot(state & 63), level((state >> 6) + 0.5)];
  const at = fit(boxPoints([0, 0, -0.1], [4.25, 4.25, HEIGHT / 2 + 0.1]), 12, anchor);
  const cells = [];
  for (const w of words) {
    const [x, y] = foot(w), row = levels[w];
    cells.push([[x, y, level(0) - 0.1], [0.46, 0.46, 0.08], violet]);
    if (!row.length) continue;
    const lo = level(row[0]), hi = level(row[row.length - 1] + 1);
    cells.push([[x, y, (lo + hi) / 2], [0.41, 0.41, (hi - lo) / 2], inEvent(w) ? cyan : magenta]);
    if (row.length === 1) {
      for (const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        sc.line([0, 64].map(k => at([x + 0.41 * i, y + 0.41 * j, level(k)])), { color: violet, width: 1.4, alpha: 0.8 });
      }
    }
  }
  blocks(cells, at);
  const f = windowFiber(state, widths[n]);
  label('state', at(anchor), 'h = ' + state, 1, 0.08, sigma, '');
  const first = levels.findIndex(row => row.length);
  label('ratio', at([...foot(first), level(levels[first][0])]), ratio(f.hits, f.size), -1, 0.92, cyan, 'c-cy');
  return at(anchor);
}

function cube(center, size, color) {
  return words.map(w => [add(center, scale(lattice[w], size)), size * 0.36, color(w)]);
}
function masksScene() {
  const tall = band.bottom - band.top > sc.W, cut = value(n);
  const small = 0.6, large = 0.92;
  const [a, b, c] = tall ? [[-1.8, 0, 2.9], [1.8, 0, 2.9], [0, 0, -1.6]] : [[-5.1, 0, 0], [-1.6, 0, 0], [3, 0, 0]];
  const last = add(c, scale(lattice[cut - 1], large));
  const extent = [[a, small], [b, small], [c, large]].flatMap(([p, s]) => boxPoints(p, [2 * s, 2 * s, 2 * s]));
  const at = fit(extent, 16, last);
  const views = [[a, MASK_A], [b, MASK_B]].map(([center, mask]) => {
    const row = fiber(state, mask).compatible;
    return cube(center, small, i => inEvent(row[i]) ? cyan : magenta);
  });
  blocks([...views.flat(), ...cube(c, large, w => w < cut ? (w % 2 ? cyan : violet) : w % 2 ? magenta : dim)], at);
  const [fa, fb] = [MASK_A, MASK_B].map(mask => fiber(state, mask));
  const top = (center, size) => at(add(center, [0, 0, 1.9 * size]));
  label('maskA', top(a, small), 'A · ' + ratio(fa.hits, fa.size), -1, 0.04, sigma, '');
  label('maskB', top(b, small), 'B · ' + ratio(fb.hits, fb.size), tall ? 1 : 0, 0.04, sigma, '');
  label('bayes', at(add(c, [1.8 * large, 0, -1.4 * large])), 'D ∩ H · ' + bayes(cut).both, 1, 0.94, cyan, 'c-cy');
  return at(last);
}

function orbitScene() {
  const w = orbit[n % 63], o = observables[seen];
  const visited = new Set(orbit.slice(0, n));
  const at = fit(corners.map(c => scale(c, 1.8)), 14, lattice[w]);
  const point = i => at(lattice[i]);
  blocks(lattice.map((p, i) => i === THROAT ? [p, 0.32, amber]
    : visited.has(i) ? [p, 0.21, o.test(i) ? cyan : magenta] : [p, 0.15, violet]), at);
  // The last few steps of the walk, older ones thinner.
  for (let k = Math.max(0, n - 4); k < n; k++) {
    sc.line([point(orbit[k]), point(orbit[(k + 1) % 63])], { color: sigma, width: 1 + 0.6 * (k - n + 5), alpha: 0.35 + 0.15 * (k - n + 5) });
  }
  sc.ring(front(point(THROAT), 3), { key: 'throat', color: amber, r: 9 });
  label('throat', point(THROAT), '42', 1, 0.1, amber, 'c-am');
  label('now', point(w), 'w = ' + w, -1, 0.92, sigma, '');
  return point(w);
}

// The far half of the unit sphere is a bowl. In front of it sits the solid
// |x| + |y| + |z| ≤ 1, whose edges cross the plane of rotation.
function cayleyScene() {
  const { x, y, r, sum } = norms(slopes[n]);
  const plane = (a, b, depth = 0) => [a, depth, b];
  const p = plane(x / r, y / r), onDiamond = plane(x / sum, y / sum);
  const circle = samples(96, t => plane(Math.cos(kit.TAU * t), Math.sin(kit.TAU * t)));
  const at = fit(circle.concat([[0, 1, 0], [0, -1, 0]]), 20, p);
  sc.surface('bowl', (u, v) => at([Math.cos(u) * Math.cos(v), Math.sin(u) * Math.cos(v), Math.sin(v)]), {
    u: [0, Math.PI], v: [-Math.PI / 2, Math.PI / 2], nu: 48, nv: 48, color: violet,
    grid: { every: [6, 6], color: ink, alpha: 0.18 },
  });
  const vertices = axes.flatMap(v => [at(v), at(scale(v, -1))]);
  const octahedron = [0, 1].flatMap(i => [2, 3].flatMap(j => [4, 5].map(k => [i, j, k])));
  sc.poly('diamond', { vertices, faces: octahedron }, { color: magenta, edges: ink });
  sc.tube('circle', circle.map(at), { color: violet, width: 4 });
  const angle = Math.atan2(y, x);
  sc.tube('arc', samples(32, t => at(plane(Math.cos(angle * t), Math.sin(angle * t)))), { color: cyan, width: 9 });
  sc.arrow(at([0, 0, 0]), at([1, 0, 0]), { color: violet, width: 2.5 });
  slopes.forEach((pair, i) => {
    const q = norms(pair);
    sc.bead(at(plane(q.x / q.r, q.y / q.r)), { key: 'cayley-' + i, color: cyan, r: i === n ? 7 : 5 });
  });
  sc.line([at(plane(0, 0, -0.02)), at(onDiamond)], { color: sigma, width: 3 });
  sc.tube('excess', [at(onDiamond), at(p)], { color: magenta, width: 8 });
  sc.bead(at(onDiamond), { key: 'diamond', color: sigma, r: 5 });
  label('squares', at(plane(Math.cos(angle / 2), Math.sin(angle / 2))), 'x² + y² = 1', 1, 0.88, cyan, 'c-cy');
  label('sum', at(scale(add(p, onDiamond), 0.5)), 'x + y = ' + ratio(sum, r), -1, 0.08, magenta, 'c-mg');
  return at(p);
}

// Eight macro-pixels in a row. The selected one opens into its 8 × 8 × 8
// fiber of tags. The column on the right measures the intensity.
function tagsScene() {
  const side = 0.42, centerX = -0.9;
  const cell = tag => [0, 3, 6].map(shift => ((tag >> shift) & 7) - 3.5)
    .map((v, i) => v * side + (i === 0 ? centerX : 0));
  const half = 4 * side, floor = -half;
  const e1 = cell(TAG), e2 = cell(TAG ^ n), I = intensity(paths(n));
  const at = fit([...boxPoints([centerX, 0, 0], [half, half, half + 0.05]),
    ...boxPoints([2.1, 0, 0], [0.5, 0.5, half + 0.05]), ...boxPoints([0, -half - 0.6, floor - 0.1], [2.7, 0.35, 0.12]),
    [centerX - half - 0.2, -half, half + 0.6], [centerX + half + 0.2, -half, half + 0.6]], 14, e2);
  const pane = (key, f) => sc.surface(key, (u, v) => at(f(u, v)), { u: [-half, half], v: [-half, half], nu: 8, nv: 8,
    color: violet, back: violet, grid: { every: [1, 1], color: ink, alpha: 0.35 } });
  pane('floor', (u, v) => [centerX + u, v, -half]);
  pane('back', (u, v) => [centerX + u, half, v]);
  pane('side', (u, v) => [centerX - half, u, v]);
  const cells = [[e1, side * 0.42, cyan]];
  if (n) cells.push([e2, side * 0.42, magenta]);
  for (const m of indices(8)) {
    cells.push([[(m - 3.5) * 0.68, -half - 0.6, floor - 0.1], [0.31, 0.31, 0.1], m === MACRO ? sigma : dim]);
  }
  const unitHeight = 2 * half / 4;
  for (const k of indices(I)) cells.push([[2.1, 0, floor + (k + 0.5) * unitHeight], [0.45, 0.45, unitHeight * 0.46], violet]);
  blocks(cells, at);
  for (const k of indices(5)) {
    const z = floor + k * unitHeight;
    sc.line([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => at([2.1 + 0.5 * i, 0.5 * j, z])), { color: violet, width: 1.2, alpha: 0.7, close: true });
  }
  for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    sc.line([-half, half].map(z => at([2.1 + 0.5 * i, 0.5 * j, z])), { color: violet, width: 1.2, alpha: 0.7 });
  }
  const source = [[centerX - half - 0.2, -half, half + 0.6], [centerX + half + 0.2, -half, half + 0.6]];
  [e1, e2].forEach((end, i) => {
    const mid = [(source[i][0] + end[0]) / 2, Math.min(end[1], 0) - 0.5, half + 0.3];
    const path = samples(28, t => at(lerp(lerp(source[i], mid, t), lerp(mid, end, t), t)));
    sc.tube('path' + i, path, { color: i ? magenta : cyan, width: 5 });
    sc.bead(at(source[i]), { key: 'source-' + i, color: i ? magenta : cyan, r: 7 });
  });
  label('path1', at(source[0]), 'α₁ = ' + signed(signs[0]), -1, 0.04, cyan, 'c-cy');
  label('path2', at(source[1]), 'α₂ = ' + signed(signs[1]), 1, 0.04, magenta, 'c-mg');
  label('intensity', at([2.1, 0, floor + I * unitHeight]), 'I = ' + I, 1, 0.92, violet, 'c-vi');
  return at(e2);
}

function trend() {
  if (!$('trend').clientWidth) return;
  if (card === WINDOW || card === CAYLEY) {
    const rows = card === WINDOW ? widths.map(w => {
      const f = windowFiber(state, w);
      return ['W ' + w, f.hits / f.size, ratio(f.hits, f.size)];
    }) : slopes.map((pair, i) => {
      const q = norms(pair);
      return [slopeName(i), q.sum / q.r, ratio(q.sum, q.r), q];
    });
    const top = card === WINDOW ? 1 : 1.5;
    const g = kit.plot($('trend'), { x: [0, rows.length], y: [0, top], pad: [6, 6, 4, 18] });
    g.axes({ xTicks: rows.map(([name], i) => [i + 0.5, name]), frame: false });
    rows.forEach(([, y, text, q], i) => {
      if (q) {
        g.rect(i + 0.1, 0, i + 0.48, q.x ** 2 / q.total, cyan, { alpha: 0.55 });
        g.rect(i + 0.1, q.x ** 2 / q.total, i + 0.48, 1, cyan, { alpha: 0.3 });
        g.rect(i + 0.52, 0, i + 0.9, y, magenta, { alpha: 0.45 });
        g.text(i + 0.29, 0.5, '1', sigma, { align: 'center' });
        g.text(i + 0.71, 0.5, text, sigma, { align: 'center' });
      } else {
        g.rect(i + 0.06, 0, i + 0.94, 1, magenta, { alpha: 0.2 });
        g.rect(i + 0.06, 0, i + 0.94, y, cyan, { alpha: 0.5 });
        g.text(i + 0.5, 0.5, text, sigma, { align: 'center' });
      }
      if (i === n) g.line([[i + 0.06, 0], [i + 0.94, 0]], amber, { width: 4 });
    });
    return;
  }
  if (card === MASKS) {
    const cut = value(n), g = kit.plot($('trend'), { x: [0, 64], y: [0, 1], pad: [6, 6, 6, 18] });
    g.axes({ xTicks: [[0.5, '0'], [32.5, '32'], [56.5, '56']], frame: false });
    for (const w of words) g.rect(w + 0.08, 0, w + 0.92, w % 2 ? 1 : 0.6, w < cut ? (w % 2 ? cyan : violet) : w % 2 ? magenta : dim, { alpha: 0.75 });
    g.line([[cut, 0], [cut, 1]], amber, { width: 3 });
    return;
  }
  if (card === ORBIT) {
    const o = observables[seen], level = o.space / 63;
    const g = kit.plot($('trend'), { x: [0, 63], y: [0, 1.05], pad: [26, 8, 5, 18] });
    g.axes({ xTicks: [0, 21, 42, 63], yTicks: [0, 1] });
    g.line([[0, level], [63, level]], violet, { width: 2, dash: [5, 4] });
    const curve = o.counts.slice(1).map((c, i) => [i + 1, c / (i + 1)]);
    g.line(curve, cyan, { width: 1.2, alpha: 0.35 });
    g.line(curve.slice(0, n), cyan, { width: 2.4 });
    if (n) g.dot(n, o.counts[n] / n, amber, 5);
    return;
  }
  const g = kit.plot($('trend'), { x: [-6, 517], y: [-0.4, 4.4], pad: [22, 8, 5, 18] });
  g.axes({ xTicks: [0, 256, 511], yTicks: [0, 2, 4] });
  g.line([[1, 2], [511, 2]], magenta, { width: 2.4 });
  g.dot(0, intensity(paths(0)), cyan, 5);
  g.dot(n, intensity(paths(n)), amber, 5);
}

function selected(button) {
  const data = button.dataset;
  if (data.state) return +data.state === state;
  if (data.observable) return +data.observable === seen;
  if (data.sign) return +data.sign === signs[0] * signs[1];
  return +data.tick === n;
}
function update() {
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    button.setAttribute('aria-pressed', selected(button));
  }
  $('tick').value = n;
  $('slider').value = n + base();
  $('tick').setAttribute('aria-valuetext', value(n));
  $('slider').setAttribute('aria-valuetext', value(n));
  $('selected').textContent = value(n);
  handle.setAttribute('aria-valuemax', presets[card].max);
  handle.setAttribute('aria-valuenow', n);
  handle.setAttribute('aria-valuetext', value(n));
  handle.title = param() + ' · ' + value(n);
  if (card === TAGS) {
    signs.forEach((s, i) => { $('sign' + (i + 1)).textContent = 'α' + '₁₂'[i] + ' = ' + signed(s); });
    for (const button of $('bits').children) {
      const k = +button.dataset.bit, on = bit(TAG ^ n, k);
      button.textContent = on;
      button.setAttribute('aria-pressed', Boolean(bit(n, k)));
      button.setAttribute('aria-label', L('第 ' + k + ' 位：' + on, 'Bit ' + k + ': ' + on));
    }
  }
  describe();
  paint();
}
const paint = kit.painter(() => {
  trend();
  TRV.hudFit();
  sc.begin();
  measure();
  placedLabels.length = 0;
  const anchor = presets[card].draw();
  // Keep the marker on the anchor's sightline, in front of the solids.
  // The dark rim separates amber and cyan at antialiased edges.
  const [x, y, depth] = sc.p(anchor);
  const marker = add(anchor, scale(sc.facing(), 4 - depth));
  sc.ring(marker, { color: P.void, r: 13 });
  sc.bead(marker, { key: 'active', color: amber, r: 10, glow: 0.1 });
  handle.style.left = x + 'px';
  handle.style.top = y + 'px';
  sc.end();
}, [stage, stops, $('trend'), $('caption').parentElement, $('legend').parentElement]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
// kit.solid inserts its WebGL canvas as a child of the stage and removes it
// when the context rests. Name the canvas that shows and hide the other.
function nameCanvas() {
  for (const c of stage.querySelectorAll(':scope > canvas')) {
    if (c.style.visibility === 'hidden') {
      c.setAttribute('aria-hidden', 'true');
    } else {
      c.removeAttribute('aria-hidden');
      c.setAttribute('role', 'img');
      c.setAttribute('aria-labelledby', 'title caption');
    }
  }
}
new MutationObserver(nameCanvas).observe(stage, { childList: true });
nameCanvas();
const clock = kit.clock({
  play: $('play'), label: $('tau'), max: presets[card].max,
  step: 1,
  format: (t, max) => Math.floor(t) + ' <small>/ ' + max + '</small>',
  onChange(t, c) {
    const integer = Math.floor(t);
    if (!c.playing && t !== integer) c.set(integer, true);
    if (integer === n) return;
    n = integer;
    update();
  },
});
function seek(i) {
  clock.pause();
  clock.set(i);
}
// The keyboard and transport step from the visible tick, even during playback.
clock.stepBy = delta => seek(n + delta);
function iconTitles() {
  for (const button of document.querySelectorAll('.tbtn')) button.title = button.getAttribute('aria-label');
}
document.addEventListener('DOMContentLoaded', iconTitles);
TRV.onLang(iconTitles);
function localize() {
  const p = presets[card];
  $('caption').textContent = L(...p.caption);
  $('parameter').textContent = param();
  $('plotTitle').textContent = L(...p.plot);
  $('legend').innerHTML = p.legend.map(([c, zh, en]) =>
    '<span><i class="sw box ' + c + '"></i>' + L(zh, en) + '</span>').join('');
  // One language only: a hidden description is read with all its text.
  $('controlsHelp').textContent = L('拖动圆环调节选值。拖动画布或按 A D W S 旋转，+/− 缩放，R 复位。',
    'Drag the ring to adjust the value. Drag the canvas or use A D W S to orbit, +/− to zoom and R to reset.');
  $('counts').textContent = L('窗口 ', 'Window ') + widths.map(w => windowFiber(2730, w)).map(f => ratio(f.hits, f.size)).join(' → ') +
    L(' · 周期 ', ' · period ') + orbit.length + ' · ' + observables.map(o => ratio(o.space, 63)).join(', ') +
    ' · x² + y² = ' + [...new Set(slopes.map(norms).map(q => q.squares / q.total))].join(', ') +
    ' · I: ' + [[0, 1], [0, -1], [1, 1], [1, -1]].map(([d, s]) => intensity([[0, 1], [d, s]])).join(', ');
  update();
}
function reset() {
  sc.view([...presets[card].view, 1], 0);
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(Object.entries(presets).map(([key, p]) => [key, p.note])),
  onPick(id) {
    clock.pause();
    card = id;
    const p = presets[id];
    for (const group of stops.children) group.hidden = p.stop !== group.dataset.compare;
    state = 2730;
    seen = 0;
    signs = [1, 1];
    $('tags').hidden = id !== TAGS;
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    n = play ? 0 : p.still;
    clock.rate = p.rate;
    clock.setMax(p.max, true);
    clock.set(n, true);
    $('slider').min = base();
    $('slider').max = p.max + base();
    $('tick').max = p.max;
    reset();
    localize();
    if (play) {
      if (opening) kit.autoplay(clock, stage);
      else clock.play();
    }
    opening = false;
  },
});
stops.onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  clock.pause();
  const data = button.dataset;
  if (data.state) state = +data.state;
  else if (data.observable) seen = +data.observable;
  else if (data.sign) signs = [signs[0], signs[0] * +data.sign];
  else n = +data.tick;
  clock.set(n, true);
  update();
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = reset;
$('tick').oninput = e => seek(+e.target.value);
$('slider').oninput = e => seek(+e.target.value - base());
for (const k of indices(9).reverse()) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'chip';
  button.dataset.bit = k;
  button.onclick = () => seek(n ^ (1 << k));
  $('bits').append(button);
}
[0, 1].forEach(i => {
  $('sign' + (i + 1)).onclick = () => {
    clock.pause();
    signs = signs.map((s, k) => k === i ? -s : s);
    update();
  };
});
let drag;
handle.addEventListener('pointerdown', e => {
  if (e.button !== 0 || drag) return;
  e.stopPropagation();
  clock.pause();
  handle.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, start: n };
});
handle.addEventListener('pointermove', e => {
  if (e.pointerId !== drag?.id) return;
  const dx = e.clientX - drag.x, dy = drag.y - e.clientY;
  if (!drag.axis) {
    if (Math.hypot(dx, dy) < 3) return;
    drag.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
  }
  const dist = drag.axis === 'x' ? dx : dy;
  seek(drag.start + Math.round(dist * clock.max / 168));
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', e => {
  const to = { ArrowLeft: n - 1, ArrowDown: n - 1, ArrowRight: n + 1, ArrowUp: n + 1, Home: 0, End: clock.max }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  e.stopPropagation();
  seek(to);
});
stage.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const { yaw, pitch, zoom } = sc.cam;
  const key = e.key.toLowerCase();
  const turn = { a: [0.15, 0], d: [-0.15, 0], w: [0, 0.15], s: [0, -0.15] }[key];
  if (turn) sc.view([yaw + turn[0], kit.clamp(pitch + turn[1], -1.5, 1.5), zoom], 0);
  else if (['+', '=', '-'].includes(key)) sc.view([yaw, pitch, kit.clamp(zoom * (key === '-' ? 1 / 1.12 : 1.12), 0.6, 2.6)], 0);
  else if (key === 'r') reset();
  else return;
  e.preventDefault();
});

const drawer = $('drawer');
const info = $('infoBtn');
info.addEventListener('click', () => clock.pause());
TRV.drawer({ drawer, open: info, close: $('close') });
// The open drawer is a modal dialog. The page behind it is inert and Tab stays inside the sheet.
const appEl = $('app');
function syncDrawerModal() {
  const wasInert = appEl.inert;
  if (!drawer.hidden) { appEl.inert = true; appEl.setAttribute('aria-hidden', 'true'); return; }
  appEl.inert = false;
  appEl.removeAttribute('aria-hidden');
  // The shell focuses #infoBtn while #app is still inert, which has no effect. Repeat it now.
  const active = document.activeElement;
  if (wasInert && (!active || active === document.body || drawer.contains(active))) info.focus();
}
new MutationObserver(syncDrawerModal).observe(drawer, { attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();
const DRAWER_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown', e => {
  if (drawer.hidden || e.key !== 'Tab' || e.altKey || e.ctrlKey || e.metaKey) return;
  // Links in the inactive language have no client rects.
  const list = [...drawer.querySelectorAll(DRAWER_FOCUSABLE)]
    .filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
  if (!list.length) { e.preventDefault(); $('close').focus(); return; }
  const first = list[0], last = list[list.length - 1], active = document.activeElement;
  if (e.shiftKey && (active === first || !drawer.contains(active))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (active === last || !drawer.contains(active))) { e.preventDefault(); first.focus(); }
}, true);
function copyEvidence() {
  const copy = drawer.querySelector('.drawer-evidence');
  copy.replaceChildren(...Array.from($('evidence').querySelectorAll('.lean'), box => box.cloneNode(true)));
  for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id');
}
TRV.onLang(localize);
TRV.onLang(copyEvidence);
cards.pick(cards.initial(WINDOW));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.PROBABILITY_DEBUG = Object.freeze({
  get state() { return { card, n, state, seen, signs: [...signs], t: clock.t, playing: clock.playing }; },
  get audit() {
    return structuredClone({ widths, orbit, slopes, tag: TAG, macro: MACRO, channels: words.map(channel),
      observables: observables.map(({ name, space, counts }) => ({ name, space, counts })) });
  },
  windowFiber: (h, width) => structuredClone(windowFiber(h, width)),
  fiber: (h, mask) => structuredClone(fiber(h, mask)),
  bayes, next, norms, cayley, intensity,
});
