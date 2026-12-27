'use strict';
const { kit, L, palette: P } = window.TRV;
const { sigma, ink, cyan, magenta, amber, violet } = P;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const words = indices(64), codes = indices(4096), places = [0, 2, 4];
const bit = (w, i) => (w >> i) & 1;

// 𝔽₄ = {0, 1, ω, ω²} written 0, 1, 2, 3. Addition is XOR.
const field = [[0, 0, 0, 0], [0, 1, 2, 3], [0, 2, 3, 1], [0, 3, 1, 2]];
const f4Mul = (a, b) => field[a][b];
const product = (a, x) => places.reduce((s, i) => s | (f4Mul((a >> i) & 3, (x >> i) & 3) << i), 0);
const h12 = (a, b) => 64 * a + b;
const apply = (h, x) => product(h >> 6, x) ^ (h & 63);

// First cut. A 12-bit code gives three slots of 16. A slot that leaves
// remainder 7 on division by 8 is a defect. Open codes have none.
const hexDigits = h => [h & 15, (h >> 4) & 15, h >> 8];
const isOpen = h => hexDigits(h).every(t => (t & 7) !== 7);
const open = codes.filter(isOpen), defects = codes.filter(h => !isOpen(h));

// Second cut. Of the solvable operators H ⋆ x = x, the visible ones fix one
// of the eight states whose base-four digits are all 0 or 3.
const classical = words.filter(x => places.every(i => [0, 3].includes((x >> i) & 3)));
const solvable = codes.filter(h => words.some(x => apply(h, x) === x));
const seen = new Set(solvable.filter(h => classical.some(x => apply(h, x) === x)));

// One of the 512 blocks of eight codes is worth 13 units. The defect blocks
// number 13², so their units fill one 13³ cube of solvable operators.
const EDGE = 13, UNITS = 512 * EDGE;
const defectBlocks = defects.length / 8;
const budget = {
  energy: (open.length / 8) * EDGE,
  dark: defectBlocks * EDGE * (solvable.length - seen.size) / solvable.length,
  visible: defectBlocks * EDGE * seen.size / solvable.length,
};
// Planck 2018, percent.
const planck = { energy: 68.47, dark: 26.45, visible: 4.93, ratio: 5.36 };
// The same 12 bits read as a 0/1 field on the arcs of three great circles,
// four per circle in the order (+,+), (−,+), (−,−), (+,−). Poles are numbered
// −X, +X, −Y, +Y, −Z, +Z.
const quadrants = [[1, 1], [0, 1], [0, 0], [1, 0]];
const arcs = [[0, 2], [2, 4], [0, 4]].flatMap(([a, b]) => quadrants.map(([i, j]) => [a + i, b + j]));
const triangles = indices(8).map(i => {
  const corner = [bit(i, 0), 2 + bit(i, 1), 4 + bit(i, 2)];
  return arcs.flatMap(([a, b], k) => corner.includes(a) && corner.includes(b) ? [k] : []);
});

// Faces 0 and 7 are the two throats. The other six are the visible belt.
const visibleEmCurl6 = w => triangles.slice(1, 7).reduce((s, arc, i) => s | (arc.reduce((c, k) => c ^ bit(w, k), 0) << i), 0);
const throatCurl = w => [0, 7].map(i => triangles[i].reduce((c, k) => c ^ bit(w, k), 0));
const popcnt = w => indices(12).reduce((s, i) => s + bit(w, i), 0);
const gradient = phi => arcs.reduce((w, [a, b], i) => w | ((bit(phi, a) ^ bit(phi, b)) << i), 0);
const gradients = [...new Set(words.map(gradient))].sort((a, b) => a - b);
const loops = codes.filter(w => !visibleEmCurl6(w) && !gradients.includes(w)).sort((a, b) => popcnt(a) - popcnt(b) || a - b);
const WITNESS = 2113; // pairs each loop with a gradient
const frameRate = load => Math.floor(84 / (1 + load));
// Gauge-invariant load: the fewest flipped arcs left after adding a gradient.
// It is 3 on the whole coset [2113] and 0 on im d₀, whatever the representative.
const topLoad = w => Math.min(...gradients.map(g => popcnt(w ^ g)));

// Third card. The enclosed mass is 120 + κr, so v² = (120 + κr) / r.
const MASS = 120, radii = [1, 2, 4, 6, 8, 20, 60, 120];
const speed2 = (kappa, r) => (MASS + kappa * r) / r;

// Fourth card. Every layer unfolds only cell 42 of the one before.
const THROAT = 42, DEPTH = 4;
const bulk = K => 64 ** K, foveated = K => 63 * K + 1;
const shellXor = words.reduce((s, u) => u === THROAT ? s : s ^ u, 0);

// Fifth card. The void load rises from 0 to the mean load of the web.
const WEB_LOAD = 2;
const surplus = indices(WEB_LOAD + 1).map(load => frameRate(load) - frameRate(WEB_LOAD));

const [BUDGET, LOOPS, HALO, FOVEA, VOID] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [BUDGET]: {
    stop: 'budget', still: 2 * EDGE, max: 2 * EDGE, rate: 6, view: [0.68, 0.46],
    param: ['两刀进度', 'Progress of the cuts'], plot: ['模型账本与 Planck 2018', 'Model budget and Planck 2018'],
    title: ['两刀 · 4096 → 6656', 'Two cuts · 4096 → 6656'],
    caption: ['第一刀移开缺陷墙。第二刀把墙拆成 13³ 份，分出暗与可见。', 'The first cut moves the defect walls away. The second splits them into 13³ units, dark and visible.'],
    note: ['先推到 13，看三面墙脱离方块。再推到 26，墙的每块化作 13 份。', 'Advance to 13 and the three walls leave the cube. Then go to 26 as each wall block becomes 13 units.'],
    legend: [['vi', '暗能量', 'Dark energy'], ['mg', '暗物质', 'Dark matter'], ['cy', '可见物质', 'Visible'], ['ik', '缺陷', 'Defects']],
    draw: budgetScene,
  },
  [LOOPS]: {
    stop: 'loop', still: 5, max: 31, rate: 3, view: [-0.18, 0.3],
    param: ['暗环路码', 'Dark loop code'], plot: ['32 个环路的帧率', 'Frame rate of the 32 loops'],
    title: ['暗环路 · 六面无旋', 'Dark loops · no visible curl'],
    caption: ['品红弧翻转。六个可见面旋度为零，经过的光线却向内弯。', 'Magenta arcs are flipped. The six visible faces show no curl, yet passing rays bend inward.'],
    note: ['暗环路 [2113]：比较 292 与 3447。翻转的弧从 3 段增到 9 段，裸帧率从 21 降到 8，规范不变的 Δτ_top 始终是 21。', 'Dark loops [2113]: compare 292 with 3447. Flipped arcs grow from 3 to 9 and raw rate drops from 21 to 8, while gauge-invariant Δτ_top stays 21.'],
    legend: [['cy', '静止的弧', 'Resting arcs'], ['mg', '翻转的弧', 'Flipped arcs'], ['ik', '光线与波前', 'Rays and wavefronts']],
    draw: loopScene,
  },
  [HALO]: {
    stop: 'halo', still: 42, max: 42, rate: 8, view: [-0.3, 0.72],
    param: ['晕的斜率 κ', 'Halo slope κ'], plot: ['v² 随半径变化 · 对数', 'v² against radius · log scale'],
    title: ['暗晕 · 平坦转速', 'Dark halo · flat rotation'],
    caption: ['每支箭头是该半径处的转速。青色一段由可见物质提供。', 'Each arrow is the speed at one radius. The cyan part comes from visible matter.'],
    note: ['κ = 0 时外缘 v² 只剩 1。推到 42，外缘抬到 43。', 'At κ = 0 the rim keeps v² = 1. Raise κ to 42 and the rim reaches 43.'],
    legend: [['cy', '可见物质', 'Visible matter'], ['mg', '暗晕', 'Dark halo'], ['am', '外缘速度', 'Rim speed']],
    draw: haloScene,
  },
  [FOVEA]: {
    stop: 'fovea', still: DEPTH, max: DEPTH, rate: 1, view: [0.95, 0.5],
    param: ['展开层数 K', 'Depth K'], plot: ['状态数 · 对数', 'State count · log scale'],
    title: ['逐层展开 · 63K + 1', 'Unfolding · 63K + 1'],
    caption: ['上排全部展开，棱长按对数画。下排每层只展开第 42 格。', 'The upper row unfolds everything, with edges on a log scale. The lower row unfolds only cell 42.'],
    note: ['推到 K = 4。上排需要 16777216 态，下排只用 253 态。', 'Advance to K = 4. The upper row needs 16777216 states and the lower one only 253.'],
    legend: [['mg', '全部展开', 'Full unfolding'], ['cy', '已展开的 63 态', '63 unfolded states'], ['vi', '未展开', 'Still folded'], ['am', '第 42 格', 'Cell 42']],
    draw: foveaScene,
  },
  [VOID]: {
    stop: 'void', still: 1, max: WEB_LOAD, rate: 0.6, view: [0.42, 0.4],
    param: ['废热负载 ℓ', 'Heat load ℓ'], plot: ['空洞帧率与物质网帧率', 'Void rate and web rate'],
    title: ['空洞盈余 · 56 → 14 → 0', 'Void surplus · 56 → 14 → 0'],
    caption: ['紫色空洞的大小表示盈余。品红小块是积下的废热。', 'The size of each violet void shows its surplus. Magenta blocks are accumulated heat.'],
    note: ['废热每加一份，空洞就缩一圈。负载追上物质网时，盈余归零。', 'Each unit of heat shrinks the voids. The surplus vanishes once the load matches the web.'],
    legend: [['vi', '空洞', 'Voids'], ['cy', '物质网', 'Matter web'], ['mg', '废热', 'Waste heat']],
    draw: voidScene,
  },
};
let card = BUDGET, n = presets[BUDGET].still, kind = 'dark';
// The star operator is a tiny glyph in the page fonts, so enlarge it.
const starred = text => text.replaceAll('⋆', '<i class="star">⋆</i>');
const field12 = () => kind === 'dark' ? loops[n] : loops[n] ^ WITNESS;
const value = i => card === BUDGET ? i + ' / ' + 2 * EDGE : card === LOOPS ? kind === 'dark' ? loops[i] : loops[i] ^ WITNESS : i;
const param = () => card === LOOPS && kind === 'gauge' ? L('纯梯度码', 'Gradient code') : L(...presets[card].param);
const loopCaption = () => kind === 'gauge'
  ? L('六个可见面旋度为零，纯梯度可清零，光线直行。', 'No visible curl; pure gradients clear to zero and rays stay straight.') : L(...presets[LOOPS].caption);
const loopPlot = () => kind === 'gauge'
  ? L('裸帧率 Δτ_raw · im d₀ · 规范不变 Δτ_top = 84', 'Raw rate Δτ_raw · im d₀ · gauge-invariant Δτ_top = 84')
  : L('裸帧率 Δτ_raw · [2113] · 规范不变 Δτ_top = 21', 'Raw rate Δτ_raw · [2113] · gauge-invariant Δτ_top = 21');
const loopNote = () => kind === 'gauge'
  ? ['纯梯度 im d₀（各按钮取暗环路 ⊕ 2113）：0 无翻转弧（裸帧率 84），2405 与 1334 各翻 6 段弧（裸帧率 12），规范不变的 Δτ_top 始终是 84。', 'Gradients im d₀ (buttons pair by ⊕ 2113): 0 flips 0 arcs (raw rate 84), 2405 and 1334 flip 6 arcs (raw rate 12), while gauge-invariant Δτ_top stays 84.']
  : presets[LOOPS].note;
// Shared with kit.cards. The loop entry follows the active class.
const cardNotes = Object.fromEntries(Object.entries(presets).map(([key, p]) => [key, p.note]));
let cards;
const percent = (a, b, digits = 2) => (100 * a / b).toFixed(digits) + '%';
const signed = v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(2);
// Units of the budget identified after k layers of the witness cube.
const layerOf = step => Math.max(0, step - EDGE);
const placed = k => {
  const visible = 49 * Math.max(0, k - 6); // the seven upper layers hold 7² visible cells each
  return { visible, dark: EDGE * EDGE * k - visible };
};
function readouts(result, rows, insight, plot) {
  $('result').innerHTML = starred(result);
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + starred(label) + '</dt><dd>' + starred(String(data)) + '</dd></div>').join('');
  $('insight').innerHTML = starred(insight);
  $('plotValue').textContent = plot;
}
function describe() {
  $('title').textContent = card === LOOPS && kind === 'gauge'
    ? L('纯梯度 · 可以清零', 'Gradients · can be cleared') : L(...presets[card].title);
  if (card === BUDGET) {
    const k = layerOf(n), { dark, visible } = placed(k), { energy } = budget;
    const share = (name, key) => [name, budget[key] + ' / ' + UNITS + ' ≈ ' + percent(budget[key], UNITS)];
    const gaps = ['energy', 'dark', 'visible'].map(key => signed(100 * budget[key] / UNITS - planck[key]));
    readouts(k === EDGE ? '4459 : 1854 : 343 = 66.99% : 27.85% : 5.15%' : k ? L('第二刀 ', 'Second cut ') + k + ' / 13 · ' + L('暗 ', 'dark ') + dark + ' · ' + L('可见 ', 'visible ') + visible
      : L('第一刀 ', 'First cut ') + n + ' / 13 · 4096 = ' + open.length + ' + ' + defects.length, [
      share(L('暗能量', 'Dark energy'), 'energy'), share(L('暗物质', 'Dark matter'), 'dark'), share(L('可见物质', 'Visible matter'), 'visible'),
      [L('暗物质 : 可见物质', 'Dark : visible'), budget.dark + ' / ' + budget.visible + ' ≈ ' + (budget.dark / budget.visible).toFixed(2) + ' : 1'],
      ['Planck 2018', [planck.energy, planck.dark, planck.visible].map(v => v.toFixed(2) + '%').join(' · ') + ' · ' + planck.ratio + ' : 1'],
      [L('模型减观测 · 百分点', 'Model − observed · points'), gaps.join(' · ')],
      [L('第一刀', 'First cut'), '4096 = ' + open.length + ' + ' + defects.length], ['8³ − 7³ = 13²', 8 ** 3 - 7 ** 3 + ' = ' + EDGE ** 2],
      [L('第二刀已分出', 'Split off so far'), energy + ' + ' + dark + ' + ' + visible + ' + ' + (UNITS - energy - dark - visible)]],
    L('最后一行依次是暗能量、暗物质、可见物质与尚未拆开的缺陷，总和始终是 6656。', 'The last row lists dark energy, dark matter, visible matter and unsplit defects. It always sums to 6656.'),
    k ? 'n / 6656' : 'n / 4096');
  } else if (card === LOOPS) {
    const w = field12(), load = popcnt(w), raw = frameRate(load), arcsOn = indices(12).filter(i => bit(w, i));
    const least = topLoad(w), rate = frameRate(least);
    readouts(w + ' · d₁ = ' + visibleEmCurl6(w) + ' · ℓ_top = ' + least + ' · Δτ_top = ' + rate, [
      [kind === 'dark' ? L('暗环路 ', 'Dark loop ') + (n + 1) + ' / 32' : L('配对的梯度', 'Paired gradient'), w],
      [L('六个可见面的旋度', 'Curl on six visible faces'), visibleEmCurl6(w)], [L('两个喉口的环量', 'Circulation at the two throats'), throatCurl(w).join(' · ')],
      [L('翻转的弧 · 裸权重', 'Flipped arcs · raw weight'), load ? '{' + arcsOn.join(', ') + '} · ' + load : '∅ · 0'],
      [L('裸帧率 Δτ_raw = ⌊84 / (1 + ', 'Raw rate Δτ_raw = ⌊84 / (1 + ') + load + ')⌋', raw],
      [L('比空处慢 · 84 / Δτ_top', 'Slower than empty space · 84 / Δτ_top'), +(84 / rate).toFixed(2) + ' ×'],
      [L('ℓ_top · 改变顶点势后最少剩下', 'ℓ_top · fewest arcs after a gauge change'), least],
      [L('规范不变 Δτ_top = ⌊84 / (1 + ', 'Gauge-invariant Δτ_top = ⌊84 / (1 + ') + least + ')⌋', rate],
      ['|ker d₁|', gradients.length + loops.length + ' = ' + gradients.length + ' + ' + loops.length]],
    kind === 'dark' ? L('改变顶点势清不掉它：32 个暗环路的 ℓ_top 都是 3，Δτ_top = 21 < 84，光线向内弯。裸帧率 {21, 14, 10, 8} 随代表元变化。', 'No gauge change clears it. All 32 dark loops have ℓ_top = 3, so Δτ_top = 21 < 84 and rays bend inward. The raw rates {21, 14, 10, 8} depend on the representative.')
      : L('梯度能靠改变顶点势清零：32 个梯度的 ℓ_top 都是 0，Δτ_top = 84，光线直行。这一代表元的裸帧率是 ' + raw + '。', 'A gauge change clears a gradient. All 32 gradients have ℓ_top = 0, so Δτ_top = 84 and rays stay straight. This representative has raw rate ' + raw + '.'), 'Δτ_top = ' + rate + ' / 84');
  } else if (card === HALO) {
    const row = radii.map(r => speed2(n, r)), kepler = [1, 6, 120].map(r => speed2(0, r));
    readouts('κ = ' + n + ' · v²(120) = ' + row[7] + (n ? '' : L(' · 只有可见物质', ' · visible matter only')), [
      ['v²(120)', row[7]], ['r', radii.join(', ')], ['v² = (120 + κr) / r', row.join(', ')],
      [L('只有可见物质 · r = 1, 6, 120', 'Visible only · r = 1, 6, 120'), kepler.join(' → ')],
      [L('晕质量 κr · r = 120', 'Halo mass κr at r = 120'), n * 120], [L('可见质量', 'Visible mass'), MASS]],
    n ? L('可见物质的贡献 120 / r 不断变小，暗晕的贡献始终是 κ。', 'The visible part 120 / r keeps shrinking while the halo always adds κ.')
      : L('没有晕时，v² 与半径成反比。', 'Without a halo, v² is inversely proportional to the radius.'), 'κ = ' + n);
  } else if (card === FOVEA) {
    readouts('K = ' + n + ' · 64ᴷ = ' + bulk(n) + ' · 63K + 1 = ' + foveated(n), [
      ['63K + 1', foveated(n)], ['64ᴷ', bulk(n)], [L('相差倍数', 'Ratio'), '≈ ' + (bulk(n) / foveated(n)).toFixed(1)],
      ['K = 0 … 4', '[' + indices(DEPTH + 1).map(foveated).join(', ') + ']'], [L('每层其余 63 态的异或', 'XOR of the other 63 states'), shellXor],
      [L('全部 64 态的异或', 'XOR of all 64 states'), shellXor ^ THROAT], [L('64ᴷ 首次超过 10¹²⁰', '64ᴷ first exceeds 10¹²⁰'), 'K = 67 · 63K + 1 = ' + foveated(67)]],
    L('每加一层，上排乘以 64，下排只加 63。', 'Each layer multiplies the upper count by 64 and adds 63 to the lower one.'), 'K = ' + n);
  } else {
    const rate = frameRate(n), web = frameRate(WEB_LOAD);
    readouts('ℓ = ' + n + ' · Δτ = ' + rate + ' · ' + rate + ' − ' + web + ' = ' + surplus[n], [
      [L('空洞盈余', 'Void surplus'), surplus[n]], [L('空洞帧率', 'Void rate') + ' ⌊84 / ' + (1 + n) + '⌋', rate],
      [L('物质网帧率', 'Web rate') + ' ⌊84 / 3⌋', web], ['ℓ = 0, 1, 2', surplus.join(' → ')],
      ['DESI DR2', 'w₀ > −1 · w<sub>a</sub> < 0 · 2.8σ – 4.2σ'.replace('< 0', '&lt; 0')]],
    [L('空洞没有负载，刷新最快，比物质网多出 56 帧。', 'An empty void refreshes fastest, 56 frames ahead of the web.'),
      L('一份废热就让盈余从 56 降到 14。', 'One unit of heat cuts the surplus from 56 to 14.'),
      L('空洞与物质网同速，盈余为零。这一步只对应变化方向，不是对 w 的拟合。', 'Voids and web now run at the same rate. This matches only a direction of change and does not fit w.')][n], surplus[n] + ' / 56');
  }
}

// Fit in the space between the HUD bands. Pan only when zoom would push
// the draggable selection under a caption or outside the viewport.
const { add, scale, lerp, slerp, rot } = kit.v3;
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
  // Center the projected bounds, even for an asymmetric scene.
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
const boxCorners = (lo, hi) => corners.map(c => c.map((s, i) => s < 0 ? lo[i] : hi[i]));
const place = (at, center, k = 1) => v => at(add(center, scale(v, k)));
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
// Place a label at the left (−1), center (0) or right (1) margin of the free
// band, clear of the handle and the other labels, with a leader to its point.
function label(key, point, text, side, level, color, cls) {
  const span = band.bottom - band.top - 34;
  if (TRV.thumbMode || span < 0 || sc.cam.zoom > 1.05) return;
  // sc.tag updates its keyed DOM node in place and returns nothing.
  const tag = (x, y) => sc.tag(key, [x, y], starred(text), 'num backed label-' + key + ' ' + cls, { screen: true });
  tag(sc.cx, sc.cy);
  const el = stage.querySelector('.label-' + key);
  const w = el.offsetWidth / 2, h = el.offsetHeight / 2;
  const inset = sc.W < 540 ? 40 : 58;
  for (const edge of side ? [side, -side] : [0]) for (const row of [level, 1 - level, 0.5]) {
    const x = kit.clamp(edge === 0 ? sc.cx : edge < 0 ? inset : sc.W - inset, w + 6, sc.W - w - 6);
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
    sc.line([front(point, 3), front(add(point, end), 3)], { color, width: 1, alpha: 0.65 });
    return;
  }
  el.hidden = true;
}

// Draw a block of n³ cells. pos maps a cell index to a coordinate on one
// axis. Only the three sides facing the viewer are built, and only for cells
// that some full-sized neighbor on those sides leaves exposed.
function crystal(key, size, cells, pos, at, id) {
  const index = ([x, y, z]) => x + size * (y + size * z);
  const full = new Uint8Array(size ** 3);
  for (const [c, r] of cells) if (r >= 1) full[index(c)] = 1;
  const toward = sc.facing().map(v => v < 0 ? -1 : 1);
  // Test the corner and edge neighbors as well: a notch shows them edge-on.
  const reach = indices(7).map(k => toward.map((step, i) => bit(k + 1, i) ? step : 0));
  const open = c => reach.some(d => {
    const q = add(c, d);
    return q.some((v, i) => v < 0 || v >= size || (d[i] && Math.abs(pos(v) - pos(c[i])) > 1.5)) || !full[index(q)];
  });
  const sides = toward.map((step, i) => faces[2 * i + (step > 0 ? 1 : 0)]);
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [c, r, color] of cells) {
    if (r <= 0 || !open(c)) continue;
    const base = mesh.vertices.length, center = c.map(pos);
    for (const v of corners) mesh.vertices.push(at(add(center, scale(v, 0.44 * r))));
    for (const f of sides) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  if (colors.length) sc.poly(key, mesh, { colors, edges: false, id });
}

const edgesOf = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
function wire(box, at, color, style) {
  for (const [a, b] of edgesOf) sc.line([at(box[a]), at(box[b])], { color, width: 1.2, alpha: 0.7, ...style });
}
const screenRight = () => [Math.cos(sc.cam.yaw), -Math.sin(sc.cam.yaw), 0];
const isWide = () => sc.W > 0.9 * (band.bottom - band.top);
const tau = 2 * Math.PI;
const samples = (count, f) => indices(count + 1).map(i => f(i / count));

// Slots with the same remainder sit side by side and remainder 7 comes last,
// so eight codes of one block touch and the defects form three walls.
const slotOf = t => 2 * (t & 7) + (t >> 3);
const latticeCell = codes.map(h => hexDigits(h).map(slotOf)).map(([x, y, z]) => [x, 15 - y, z]);
// The 13 solvable digits of one axis, the 7 visible ones first.
const axisCodes = codes.filter(h => !(h & 0xF3C)); // digits only on the first axis
const digitOf = h => 4 * ((h >> 6) & 3) + (h & 3);
const digits = axisCodes.filter(h => solvable.includes(h)).map(digitOf).sort((a, b) => {
  const hidden = t => Number(!seen.has(h12(t >> 2, t & 3)));
  return hidden(a) - hidden(b) || a - b;
});
const witnessCell = solvable.map(h => {
  const [x, y, z] = [0, 1, 2].map(i => digits.indexOf(4 * ((h >> (6 + 2 * i)) & 3) + ((h >> (2 * i)) & 3)));
  return [[x, y, EDGE - 1 - z], seen.has(h) ? cyan : magenta];
});
const SLIDE = 3;
function budgetScene() {
  const k = layerOf(n), first = Math.min(1, n / EDGE), wide = isWide(), right = screenRight();
  // Equal volumes on the stage hold equal numbers of units: 13 per 8 codes.
  const unit = (8 / EDGE) ** (1 / 3), half = unit * EDGE / 2;
  const macro = wide ? scale(right, -11) : [0, 0, 9], micro = wide ? scale(right, 16) : [0, 0, -16];
  const slide = scale([1, -1, 1], SLIDE * first);
  const cube = boxCorners([-8, -8, -8], [8, 8, 8]), small = boxCorners([-half, -half, -half], [half, half, half]);
  const from = add(macro, [-8, 8, -8]), foot = add(micro, [-half, half, -half]), top = add(micro, [-half, half, half]);
  const start = wide ? add(macro, [8, -8, -8]) : from;
  const anchor = k ? lerp(foot, top, k / EDGE) : lerp(start, foot, n / EDGE);
  const at = fit(cube.flatMap(v => [add(macro, v), add(macro, add(v, [SLIDE, -SLIDE, SLIDE]))]).concat(small.map(v => add(micro, v))), 14, anchor);
  crystal('open', 16, open.map(h => [latticeCell[h], 1, violet]), i => i - 7.5, place(at, macro));
  const left = Math.cbrt(1 - k / EDGE);
  crystal('defects', 16, defects.map(h => [latticeCell[h], left, ink]), i => i - 7.5, place(at, add(macro, slide)));
  crystal('witness', EDGE, witnessCell.filter(([c]) => c[2] < k).map(([c, color]) => [c, 1, color]), i => i - 6, place(at, micro, unit));
  wire(cube, place(at, macro), violet);
  wire(small, place(at, micro), magenta);
  sc.line([start, foot, top].map(at), { color: sigma, width: 1.2, dash: [4, 4], alpha: 0.8 });
  label('energy', at(add(macro, [-8, -8, 0])), k ? budget.energy + ' / ' + UNITS : '14³ = ' + open.length, -1, 0.92, violet, 'c-vi');
  const { dark, visible } = placed(k);
  if (k) label('matter', at(add(micro, [half, -half, 0])), dark + ' + ' + visible, 1, 0.92, magenta, 'c-mg');
  else label('matter', at(add(macro, add(slide, [8, -8, 8]))), '16³ − 14³ = ' + defects.length, 1, 0.06, sigma, '');
  return at(anchor);
}

// Rays start parallel to the light axis at radius 1.42 and pass a medium of
// index 1 + strength/r². The strength is scaled down for display.
function trace(rate) {
  const strength = 0.022 * (84 / rate - 1), step = 0.02;
  let x = -2.05, y = 1.42, dx = 1, dy = 0, time = 0;
  const path = [[x, y, time]];
  while (x < 2.05) {
    const r2 = x * x + y * y, index = 1 + strength / r2;
    const gx = -2 * strength * x / r2 ** 2, gy = -2 * strength * y / r2 ** 2, along = gx * dx + gy * dy;
    dx += step * (gx - along * dx) / index;
    dy += step * (gy - along * dy) / index;
    const size = Math.hypot(dx, dy);
    dx /= size; dy /= size;
    x += step * dx; y += step * dy; time += step * index;
    path.push([x, y, time]);
  }
  return path;
}
const poles = axes.flatMap(v => [scale(v, -1), v]);
function loopScene() {
  // Rays follow the gauge-invariant rate: 21 on [2113], 84 (straight) on im d₀.
  const w = field12(), path = trace(frameRate(topLoad(w)));
  const ray = (angle, [x, r]) => [x, r * Math.cos(angle), r * Math.sin(angle)];
  // The bright ray runs along the upper rim, tilted a little towards the viewer.
  const main = 1.9, index = Math.round((path.length - 1) * n / 31), anchor = ray(main, path[index]);
  const ends = [-2.05, 2.05].flatMap(x => samples(24, t => ray(tau * t, [x, 1.42])));
  const at = fit(ends, 12, anchor);
  // Turn the (+,+,+) throat towards the viewer.
  const sphere = p => at(rot(p, axes[2], -2.05));
  triangles.forEach((_, i) => {
    if (i === 0 || i === 7) return;
    const [a, b, c] = [bit(i, 0), 2 + bit(i, 1), 4 + bit(i, 2)];
    sc.surface('face' + i, (u, v) => sphere(slerp(slerp(poles[a], poles[b], u), poles[c], v)),
      { nu: 16, nv: 16, color: violet, grid: { every: [4, 4], color: ink, alpha: 0.14 } });
  });
  arcs.forEach(([a, b], i) => {
    const on = bit(w, i), points = samples(32, t => sphere(slerp(poles[a], poles[b], t)));
    sc.tube('arc' + i, points, { color: on ? magenta : cyan, width: on ? 8 : 3.5 });
    if (on) sc.bead(points[16], { key: 'arc-' + i, color: magenta, r: 6 });
  });
  for (const j of indices(8)) {
    sc.line(path.filter((_, i) => i % 5 === 0).map(p => at(ray(main + tau * j / 8, p))), { color: ink, width: j ? 1.4 : 2.6, alpha: j ? 0.75 : 1 });
  }
  // Wavefronts at equal time steps crowd together where light is slow.
  for (const j of indices(9)) {
    const p = path.find(q => q[2] >= path[path.length - 1][2] * j / 8 - 1e-9);
    sc.line(samples(48, t => at(ray(tau * t, p))), { color: ink, width: 1.2, alpha: 0.5 });
  }
  label('throat', sphere(kit.v3.unit([1, 1, 1])), L('喉口 42', 'Throat 42'), -1, 0.94, magenta, 'c-mg');
  label('back', sphere(kit.v3.unit([-1, -1, -1])), L('喉口 21', 'Throat 21'), 1, 0.06, magenta, 'c-mg');
  return at(anchor);
}

const rim = r => 0.3 + 0.7 * Math.log(r) / Math.log(120);
// 42 evenly spread directions. The shuffled order grows the halo evenly.
const strands = indices(42).map(i => {
  const j = i * 13 % 42, z = 1 - (2 * j + 1) / 42, a = j * Math.PI * (3 - Math.sqrt(5));
  return [Math.sqrt(1 - z * z) * Math.cos(a), Math.sqrt(1 - z * z) * Math.sin(a), z];
});
function haloScene() {
  const right = screenRight(), away = [Math.sin(sc.cam.yaw), Math.cos(sc.cam.yaw), 0];
  const { yaw, pitch } = sc.cam, up = [Math.sin(yaw) * Math.sin(pitch), Math.cos(yaw) * Math.sin(pitch), Math.cos(pitch)];
  const reach = v2 => 0.62 * Math.sqrt(v2 / speed2(42, 1));
  const spot = r => add(scale(right, rim(r)), [0, 0, 0.09]);
  const tip = (r, v2) => add(spot(r), add(scale(away, reach(v2)), [0, 0, 0.5 * reach(v2)]));
  const anchor = tip(120, speed2(n, 120));
  const at = fit(samples(48, t => [1.04 * Math.cos(tau * t), 1.04 * Math.sin(tau * t), 0]).concat([scale(up, 1.05), scale(up, -1.05)]), 12, anchor);
  const arm = (u, v) => Math.cos(2 * (tau * u - 3.2 * Math.log(v)));
  sc.surface('disk', (u, v) => {
    const r = Math.max(v, 0.02);
    return at([r * Math.cos(tau * u), r * Math.sin(tau * u), 0.05 * (1 - v) + 0.03 * v * arm(u, r)]);
  }, { nu: 120, nv: 30, v: [0.02, 1], value: arm, colors: [P.dim, cyan], range: [-1, 1] });
  sc.surface('bulge', (u, v) => {
    const s = Math.sin(Math.PI * v);
    return at([0.2 * s * Math.cos(tau * u), 0.2 * s * Math.sin(tau * u), 0.14 * Math.cos(Math.PI * v)]);
  }, { nu: 32, nv: 16, color: cyan });
  // One strand per unit of κ. The volume of a block is its share of new mass.
  const mesh = { vertices: [], faces: [] };
  for (const d of strands.slice(0, n)) radii.forEach((r, i) => {
    const size = 0.0105 * Math.cbrt(r - (radii[i - 1] || 0)), base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(add(scale(d, rim(r) * 0.98), scale(c, size))));
    for (const f of faces) mesh.faces.push(f.map(j => base + j));
  });
  if (n) sc.poly('halo', mesh, { color: magenta, edges: false });
  for (const d of strands.slice(0, n)) sc.line([at(scale(d, rim(1))), at(scale(d, 0.98))], { color: magenta, width: 1, alpha: 0.4 });
  for (const r of radii) {
    const a = front(at(spot(r)), 2), whole = front(at(tip(r, speed2(n, r))), 2), kepler = front(at(tip(r, speed2(0, r))), 2.1);
    if (n) sc.arrow(a, whole, { color: magenta, width: 3, headSize: 11 });
    sc.line([a, kepler], { color: cyan, width: 5 });
  }
  label('rim', at(anchor), 'v²(120) = ' + speed2(n, 120), 1, 0.06, sigma, '');
  label('mass', at(scale(strands[Math.max(0, n - 1)], n ? 0.98 : 0)), n ? 'M = ' + n + 'r' : 'M = 0', -1, 0.94, magenta, 'c-mg');
  return at(anchor);
}

// Cell 42 has digit 2 on every axis. Put that slot first, towards the viewer.
const near = [2, 0, 1, 3];
const shell = words.map(u => {
  const [x, y, z] = places.map(i => near.indexOf((u >> i) & 3));
  return [x, y, 3 - z];
});
function foveaScene() {
  const wide = isWide(), right = screenRight(), pitch = wide ? 6.6 : 7.2;
  const along = wide ? right : [0, 0, -1], across = wide ? [0, 0, 1] : right;
  const lower = k => scale(along, (k - 2.5) * pitch), upper = k => add(lower(k), scale(across, wide ? 6.9 : 7));
  const throat = [-1.5, -1.5, 1.5], root = add(lower(1), scale(along, -4.6));
  const spot = k => k ? add(lower(k), throat) : root;
  const box = boxCorners([-2, -2, -2], [2, 2, 2]);
  const at = fit([1, DEPTH].flatMap(k => box.flatMap(v => [add(lower(k), v), add(upper(k), v)])).concat([add(root, scale(along, -0.6))]), 14, spot(n));
  if (n) sc.bead(front(at(root), 2), { key: 'open-0', color: sigma, r: 4 });
  for (const k of indices(DEPTH).map(i => i + 1)) {
    crystal('shell' + k, 4, words.filter(u => u !== THROAT).map(u => [shell[u], k > n ? 0.8 : 1, k > n ? violet : cyan]), i => i - 1.5, place(at, lower(k)));
    // The cone from cell 42 of one layer opens onto the whole next layer.
    const source = front(at(spot(k - 1)), k <= n ? 2 : -2);
    for (const c of [1, 3, 5, 7].map(i => box[i - 1])) sc.line([source, at(add(lower(k), c))], { color: k <= n ? sigma : violet, width: 1.2, alpha: 0.7 });
    if (k < n) sc.bead(front(at(spot(k)), 2), { key: 'open-' + k, color: sigma, r: 4 });
    if (k > n) continue;
    const e = k / 2;
    sc.poly('bulk' + k, { vertices: boxCorners([-e, -e, -e], [e, e, e]).map(v => at(add(upper(k), v))), faces }, { color: magenta });
  }
  label('bulk', at(n ? upper(n) : root), '64' + '⁰¹²³⁴'[n] + ' = ' + bulk(n), wide ? -1 : 1, 0.06, magenta, 'c-mg');
  label('fovea', at(n ? lower(n) : root), '63 × ' + n + ' + 1 = ' + foveated(n), wide ? 1 : -1, 0.94, cyan, 'c-cy');
  return at(spot(n));
}

// 27 knots of the web, bent off a cubic grid by a fixed wave.
const grid3 = codes.slice(0, 27).map(i => [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9)]);
const knot = ([x, y, z]) => [x, y, z].map((v, i) => 2 * (v - 1) + 0.22 * Math.sin(2.1 * x + 3.7 * y + 5.3 * z + 1.9 * i));
const centers = corners;
function voidScene() {
  const radius = 0.52 + 0.4 * surplus[n] / surplus[0], right = screenRight();
  const first = [1, -1, 1]; // the void nearest to the right-hand upper viewer side
  const anchor = add(first, scale(right, radius));
  const at = fit(boxCorners([-2.15, -2.15, -2.15], [2.15, 2.15, 2.15]), 12, anchor);
  centers.forEach((c, i) => {
    sc.surface('void' + i, (u, v) => {
      const s = Math.sin(Math.PI * v);
      return at(add(c, scale([s * Math.cos(tau * u), s * Math.sin(tau * u), Math.cos(Math.PI * v)], radius)));
    }, { nu: 36, nv: 18, color: violet, grid: { every: [6, 6], color: ink, alpha: 0.16 } });
  });
  for (const g of grid3) for (const i of [0, 1, 2]) if (g[i] < 2) {
    const next = g.map((v, j) => v + Number(i === j));
    sc.tube('web' + g.join('') + i, [at(knot(g)), at(knot(next))], { color: cyan, width: 4 });
  }
  const cells = { vertices: [], faces: [] }, colors = [];
  const block = (p, size, color) => {
    const base = cells.vertices.length;
    for (const c of corners) cells.vertices.push(at(add(p, scale(c, size))));
    for (const f of faces) { cells.faces.push(f.map(j => base + j)); colors.push(color); }
  };
  for (const g of grid3) block(knot(g), 0.13, cyan);
  // Six blocks of waste heat around every void for each unit of load.
  for (const c of centers) for (const load of indices(n)) for (const j of indices(6)) {
    const a = tau * (j / 6 + load / 12), z = load ? -0.5 : 0.5, s = Math.sqrt(1 - z * z);
    block(add(c, scale([s * Math.cos(a), s * Math.sin(a), z], radius + 0.09)), 0.075, magenta);
  }
  sc.poly('knots', cells, { colors, edges: false });
  label('surplus', at(add(first, [0, 0, radius])), frameRate(n) + ' − 28 = ' + surplus[n], 1, 0.06, violet, 'c-vi');
  label('web', at(knot([0, 0, 0])), L('物质网 28', 'Web 28'), -1, 0.94, cyan, 'c-cy');
  return at(anchor);
}

function trend() {
  const canvas = $('trend');
  if (!canvas.clientWidth) return;
  if (card === BUDGET) {
    const g = kit.plot(canvas, { x: [0, 1], y: [0, 2], pad: [8, 8, 3, 3] });
    const k = layerOf(n), { dark, visible } = placed(k), rest = UNITS - budget.energy - dark - visible;
    const model = k ? [[budget.energy, violet], [rest, ink], [dark, magenta], [visible, cyan]] : [[open.length, violet], [defects.length, ink]];
    [model, [[planck.energy, violet], [planck.dark, magenta], [planck.visible, cyan]]].forEach((row, j) => {
      const all = row.reduce((s, [v]) => s + v, 0);
      let x = 0;
      for (const [v, color] of row) {
        const w = v / all, text = j ? v.toFixed(2) + '%' : String(v);
        if (w) g.rect(x, 1.08 - j, x + w, 1.92 - j, color, { alpha: 0.42 });
        // A narrow share at the right end is right-aligned over its neighbor.
        if (w >= 0.12) g.text(x + w / 2, 1.5 - j, text, sigma, { align: 'center' });
        else if (w && color === cyan) g.text(0.995, 1.5 - j, text, sigma, { align: 'right' });
        x += w;
      }
    });
  } else if (card === LOOPS) {
    // Bars: raw rates of the active coset. Line: its gauge-invariant rate.
    const coset = loops.map(w => kind === 'dark' ? w : w ^ WITNESS), raws = coset.map(w => frameRate(popcnt(w)));
    const top = frameRate(topLoad(coset[0])), yMax = kind === 'dark' ? 24 : 96;
    const g = kit.plot(canvas, { x: [0, 32], y: [0, yMax], pad: [8, 8, 6, 6] });
    raws.forEach((v, i) => g.rect(i + 0.1, 0, i + 0.9, v, i === n ? amber : magenta, { alpha: i === n ? 0.85 : 0.42 }));
    g.line([[0, top], [32, top]], cyan, { width: 1.5 });
    if (kind === 'dark') {
      for (const [load, x] of [[3, 3], [5, 9], [7, 21], [9, 31]]) g.text(Math.min(x, 30.6), 3.4, String(frameRate(load)), sigma, { align: 'center' });
    } else {
      const seen = new Set();
      raws.forEach((v, i) => { if (!seen.has(v)) { seen.add(v); g.text(Math.min(i + 0.5, 30.6), v + 5, String(v), sigma, { align: 'center' }); } });
    }
  } else if (card === HALO) {
    const lx = r => Math.log2(r), g = kit.plot(canvas, { x: [-0.25, lx(120) + 0.25], y: [0, 170], pad: [8, 8, 6, 6] });
    const curve = kappa => samples(80, t => [t * lx(120), speed2(kappa, 2 ** (t * lx(120)))]);
    g.line([[0, 42], [lx(120), 42]], violet, { width: 1 });
    g.line(curve(0), cyan, { width: 1.6 });
    if (n) g.line(curve(n), magenta, { width: 2 });
    for (const r of radii) {
      const v = speed2(n, r);
      g.dot(lx(r), v, r === 120 ? amber : n ? magenta : cyan, r === 120 ? 5 : 3);
      g.text(lx(r) + (r === 1 ? 0.3 : 0), v + (r === 1 ? 0 : 30), String(v), sigma, { align: 'center' });
    }
  } else if (card === FOVEA) {
    const g = kit.plot(canvas, { x: [0, DEPTH + 1], y: [0, 24], pad: [8, 8, 6, 6] });
    for (const K of indices(DEPTH + 1)) {
      const alpha = K === n ? 0.7 : 0.3;
      g.rect(K + 0.04, 0, K + 0.49, Math.log2(bulk(K)), magenta, { alpha });
      g.rect(K + 0.51, 0, K + 0.96, Math.log2(foveated(K)), cyan, { alpha });
      g.text(K + 0.265, 4, K === DEPTH ? '1.7 × 10⁷' : String(bulk(K)), sigma, { align: 'center' });
      g.text(K + 0.735, 4, String(foveated(K)), sigma, { align: 'center' });
    }
  } else {
    const g = kit.plot(canvas, { x: [0, 3], y: [0, 88], pad: [8, 8, 6, 6] });
    surplus.forEach((s, load) => {
      const alpha = load === n ? 0.75 : 0.32;
      g.rect(load + 0.04, 0, load + 0.96, 28, cyan, { alpha });
      if (s) g.rect(load + 0.04, 28, load + 0.96, 28 + s, violet, { alpha });
      g.text(load + 0.5, 14, '28 + ' + s, sigma, { align: 'center' });
    });
  }
}

function update() {
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    const { kind: key, tick } = button.dataset;
    button.setAttribute('aria-pressed', key ? key === kind : +tick === n);
  }
  for (const button of stops.querySelectorAll('[data-compare="loop"] button[data-tick]')) {
    const { tick } = button.dataset;
    button.textContent = String(kind === 'dark' ? loops[+tick] : loops[+tick] ^ WITNESS);
  }
  $('tick').value = n;
  $('slider').value = n;
  $('tick').setAttribute('aria-valuetext', value(n));
  $('slider').setAttribute('aria-valuetext', value(n));
  $('selected').textContent = value(n);
  handle.setAttribute('aria-valuemax', presets[card].max);
  handle.setAttribute('aria-valuenow', n);
  handle.setAttribute('aria-valuetext', value(n));
  handle.title = param() + ' · ' + value(n);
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
  cardNotes[LOOPS] = loopNote();
  if (cards) cards.mark(card);
  $('caption').innerHTML = starred(card === LOOPS ? loopCaption() : L(...p.caption));
  $('parameter').textContent = param();
  $('plotTitle').innerHTML = starred(card === LOOPS ? loopPlot() : L(...p.plot));
  $('legend').innerHTML = p.legend.map(([c, zh, en]) =>
    '<span><i class="sw box ' + c + '"></i>' + starred(L(zh, en)) + '</span>').join('');
  // One language only: a hidden description is read with all its text.
  $('controlsHelp').textContent = L('拖动圆环调节选值。拖动画布或按 A D W S 旋转，+/− 缩放，R 复位。',
    'Drag the ring to adjust the value. Drag the canvas or use A D W S to orbit, +/− to zoom and R to reset.');
  $('counts').textContent = '14³ + 1352 = 4096 · 8³ − 7³ = 13² · ' + Object.values(budget).join(' + ') + ' = ' + UNITS +
    ' · |ker d₁| = ' + gradients.length + ' + ' + loops.length + ' · 63 × 4 + 1 = ' + foveated(4) + ' · ' + surplus.join(' → ') + '.';
  update();
}
function reset() {
  sc.view([...presets[card].view, 1], 0);
}
let opening = true;
cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: cardNotes,
  onPick(id) {
    clock.pause();
    card = id;
    const p = presets[id];
    for (const group of stops.children) group.hidden = p.stop !== group.dataset.compare;
    kind = 'dark';
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    n = play ? p.start || 0 : p.still;
    clock.rate = p.rate;
    clock.setMax(p.max, true);
    clock.set(n, true);
    $('slider').max = p.max;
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
  const { kind: key, tick } = button.dataset;
  if (key) kind = key;
  else n = +tick;
  clock.set(n, true);
  // A new coset relabels the parameter, the caption and the plot title at once.
  if (key) localize(); else update();
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = reset;
$('tick').oninput = e => seek(+e.target.value);
$('slider').oninput = e => seek(+e.target.value);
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
cards.pick(cards.initial(BUDGET));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.COSMIC_DEBUG = Object.freeze({
  get state() { return { card, n, kind, t: clock.t, playing: clock.playing }; },
  get audit() {
    return structuredClone({ open: open.length, defects: defects.length, solvable, seen: [...seen], classical, budget, units: UNITS, planck,
      gradients, loops, radii, surplus, shellXor, witnessCells: witnessCell.length });
  },
  isOpen, apply, visibleEmCurl6, throatCurl, popcnt, frameRate, speed2, bulk, foveated, placed, trace,
});
