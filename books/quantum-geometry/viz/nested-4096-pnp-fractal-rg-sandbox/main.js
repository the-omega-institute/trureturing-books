'use strict';
const { kit, L, palette: P } = window.TRV;
const { sigma, ink, cyan, magenta, amber } = P;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const words = indices(64);
const lanes = w => [w & 3, (w >> 2) & 3, (w >> 4) & 3];
const field = [[0, 0, 0, 0], [0, 1, 2, 3], [0, 2, 3, 1], [0, 3, 1, 2]];
const f4Mul = (a, b) => field[a][b];
function product(a, x) {
  return f4Mul(a & 3, x & 3) | (f4Mul((a >> 2) & 3, (x >> 2) & 3) << 2) |
    (f4Mul(a >> 4, x >> 4) << 4);
}
const pack = (a, b) => 64 * a + b;
const apply = (h, x) => product(h >> 6, x) ^ (h & 63);
// (a₂, b₂) ⋆ (a₁, b₁) acts as H₁ first, then H₂.
function star(left, right) {
  return pack(product(left >> 6, right >> 6), product(left >> 6, right & 63) ^ (left & 63));
}
const imageOf = h => new Set(words.map(x => apply(h, x)));
const preimage = (h, y = 42) => words.filter(x => apply(h, x) === y);
// Closed form: each axis contributes 1 (a ≠ 0), 4 (a = 0, b matches) or 0.
function factors(h, y = 42) {
  const a = lanes(h >> 6), b = lanes(h & 63), t = lanes(y);
  return a.map((ai, i) => ai ? 1 : b[i] === t[i] ? 4 : 0);
}
const closedCount = (h, y = 42) => factors(h, y).reduce((s, v) => s * v, 1);
const rank = h => lanes(h >> 6).filter(Boolean).length;

const chain = [2730, 1386, 2730, 1066, 2730, 1365, 4053, 2730];
const accs = chain.reduce((list, h) => list.concat(list.length ? star(h, list[list.length - 1]) : h), []);

const punctures = [106, 107, 105, 298, 302, 294, 1066, 1082, 1050];
const VETO = 104;
const avoid = (ops, x) => ops.every(h => apply(h, x) !== 42);
const survivorsAt = indices(punctures.length + 1).map(k => words.filter(x => avoid(punctures.slice(0, k), x)));
const forwardSizes = [...new Set(indices(4096).map(h => imageOf(h).size))].sort((a, b) => a - b);
function lockState(k, veto) {
  const before = survivorsAt[k];
  const alive = veto ? before.filter(x => apply(VETO, x) !== 42) : before;
  const removed = veto ? before.filter(x => apply(VETO, x) === 42) :
    k ? survivorsAt[k - 1].filter(x => !before.includes(x)) : [];
  return { alive, removed, op: veto ? VETO : k ? punctures[k - 1] : null };
}

const branchings = [2, 3, 4, 5, 6, 7, 8];
// 1 − (1 − p)³ expanded, so a tiny p does not cancel to 0.
const or3 = p => p * (3 - 3 * p + p * p);
const renorm = (p, b) => or3(p) ** b;
function critical(b) {
  let lo = 0.01, hi = 0.99;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (renorm(mid, b) < mid) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}
function flow(b, steps = 6) {
  const out = [0.5];
  for (let k = 0; k < steps; k++) out.push(renorm(out[k], b));
  return out;
}
// The same flow as ln p_K, which stays finite after p_K underflows.
function logFlow(b, steps = 6) {
  let lp = Math.log(0.5);
  const out = [lp];
  for (let k = 0; k < steps; k++) {
    const p = Math.exp(lp);
    lp = b * (lp + Math.log(3 - 3 * p + p * p));
    out.push(lp);
  }
  return out;
}
function basin(b) {
  let p = 0.5;
  for (let k = 0; k < 60; k++) p = renorm(p, b);
  return Math.round(p);
}
const rg = branchings.map(b => ({ b, num: 7 ** b, den: 8 ** b, pc: critical(b), path: flow(b), logPath: logFlow(b), basin: basin(b) }));

const ROTOR = 2730;
const inner = [106, 107];
const loops = [
  { kind: 'decoupled', x: [106], y: [298] },
  { kind: 'decoupled', x: [106, 107], y: [106, 107] },
  { kind: 'shared', x: inner, y: [107, 105] },
  { kind: 'shared', x: inner, y: [106, 104] },
].map(m => {
  const pull = m.y.map(h => star(h, ROTOR));
  const sx = words.filter(x => avoid(m.x, x)), sy = words.filter(y => avoid(m.y, y));
  const joint = m.kind === 'shared' ? sx.filter(x => avoid(m.y, apply(ROTOR, x))) : null;
  return { ...m, pull, sx, sy, joint,
    total: m.kind === 'shared' ? joint.length : sx.length * sy.length,
    space: m.kind === 'shared' ? 64 : 4096 };
});

const treeRows = indices(4).map(i => {
  const K = i + 1;
  return { K, states: 64 ** K, slots: 63 * K + 1, chainTw: Math.min(1, K - 1), loopTw: K - 1 };
});
const table = tw => 64 ** (tw + 1);

const [FOLD, LOCK, RG, LOOP, TREE] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [FOLD]: {
    stop: 'fold', still: 7, max: 7, rate: 0.85, view: [-0.64, 0.39],
    param: ['合成步 k', 'Step k'], plot: ['42 的原像数 · 算子 / 累积字', 'Preimages of 42 · operator / word'],
    title: ['前向合成 · M₄₀₉₆', 'Forward composition · M₄₀₉₆'],
    caption: ['青色格是累积字的像，品红格落到 42。', 'Cyan cells form the image of the word. Magenta cells map to 42.'],
    note: ['逐步合成八个算子。第 4 步起 42 不再有原像。', 'Compose the eight operators. From step 4 on, 42 has no preimage.'],
    legend: [['cy', '像集', 'Image'], ['mg', '42 的原像', 'Preimages of 42'], ['am', '42 的去向', 'Image of 42']],
    draw: foldScene,
  },
  [LOCK]: {
    stop: 'lock', still: 9, max: 9, rate: 1.1, view: [-0.64, 0.39],
    param: ['反向约束数 k', 'Constraints k'], plot: ['幸存格数', 'Surviving cells'],
    title: ['九个平面 · 锁住 42', 'Nine planes · locking 42'],
    caption: ['每个约束在 64 格中禁掉一个 16 格平面，品红是这一步新淘汰的幸存格。', 'Each constraint forbids a 16-cell plane of the 64. Magenta marks the survivors it newly eliminates.'],
    note: ['看幸存数经过 48 与 32。单个字的像只有 1、4、16、64 个点。', 'Watch the survivors pass 48 and 32. A single forward image has 1, 4, 16 or 64 points.'],
    legend: [['cy', '幸存', 'Survivors'], ['mg', '刚挖去', 'Just removed'], ['am', '42', '42']],
    draw: lockScene,
  },
  [RG]: {
    stop: 'rg', still: 1, max: 6, rate: 0.7, view: [-0.52, 0.32],
    param: ['分叉数 b', 'Branching b'], plot: ['蛛网 · R_b(p)', 'Cobweb · R_b(p)'],
    title: ['交替重整化 · 或与与', 'Alternating renormalization · OR and AND'],
    caption: ['每列是一轮后的可满足比例，青色在下，品红补足；紫线是其他分叉数。', 'Each column is the satisfiable share after one round, cyan below and magenta above. Violet lines show the other branchings.'],
    note: ['比较 b = 5 与 b = 6。起点 1/2 落在临界点两侧。', 'Compare b = 5 and b = 6. The start 1/2 falls on opposite sides of the critical point.'],
    legend: [['cy', 'p', 'p'], ['mg', '1 − p', '1 − p'], ['am', 'p₁', 'p₁']],
    draw: rgScene,
  },
  [LOOP]: {
    stop: 'loop', still: 2, max: 3, rate: 0.5, view: [-0.36, 0.42],
    param: ['耦合方式', 'Coupling'], plot: ['幸存比例', 'Surviving share'],
    title: ['两层 64 × 64 · 共享回路', 'Two layers 64 × 64 · shared loop'],
    caption: ['左层是 x，右层是 y。连线表示 y = 2730 ⋆ x。', 'The left layer is x and the right is y. Lines join y = 2730 ⋆ x.'],
    note: ['解耦单平面时边缘是 48/64；两平面与共享回路时边缘都是 32/64，共享回路让真实幸存数变成 0 或 32。', 'With one plane per layer the marginals are 48/64. With two planes, and in the shared loops, both marginals are 32/64, and the shared loop makes the true count 0 or 32.'],
    legend: [['cy', '幸存', 'Survivors'], ['mg', '被回路挖去', 'Lost to the loop'], ['am', 'x = 42', 'x = 42']],
    draw: loopScene,
  },
  [TREE]: {
    stop: 'tree', still: 3, max: 3, rate: 0.5, view: [-0.3, 0.42],
    param: ['嵌套层数 K', 'Layers K'], plot: ['log₁₀ · 态数 / 槽数 / 消元表', 'log₁₀ · states / slots / table'],
    title: ['42 喉口 · 树宽与边界', 'Throat 42 · treewidth and boundary'],
    caption: ['青色管经 42 串起各层；品红管让每两层互连。', 'Cyan tubes chain the layers through 42. Magenta tubes couple every pair.'],
    note: ['K = 1 只有孤立一层：树宽 0，表长 64。K ≥ 2 的链树宽 1，表长 64²。切换到回路，K ≥ 3 时表长 64ᴷ 超过 64²。', 'K = 1 is one isolated layer: width 0, a 64-entry table. A chain with K ≥ 2 has width 1 and a 64² table. Switch to the loop: from K ≥ 3 its 64ᴷ table exceeds 64².'],
    legend: [['cy', '喉口链', 'Throat chain'], ['mg', '回路', 'Loops'], ['am', '末层喉口', 'Last throat']],
    draw: treeScene,
  },
};
let card = FOLD, n = presets[FOLD].still, veto = false, loopy = false;
const subs = k => String(k).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
const tuple = row => '(' + row.join(', ') + ')';
const hex = h => '0x' + h.toString(16).toUpperCase();
const big = v => v.toLocaleString('en-US');
const fixed = (v, d = 4) => v.toFixed(d);
// A positive share, given by its logarithm, never prints as 0.000.
const shareLog = lp => {
  const v = Math.exp(lp);
  return Number.isFinite(lp) && v < 0.0005 ? '< 0.001' : fixed(v, 3);
};
const value = i => card === RG ? branchings[i] : card === TREE ? i + 1 : card === LOOP ? ['48 × 48', '32 × 32', '[107, 105]', '[106, 104]'][i] : i;
const param = () => L(...presets[card].param);
function readouts(result, rows, insight, plot) {
  $('result').textContent = result;
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + data + '</dd></div>').join('');
  $('insight').textContent = insight;
  $('plotValue').textContent = plot;
}
function describe() {
  $('title').textContent = card === TREE && loopy ? L('42 喉口 · 层层互连', 'Throat 42 · every pair coupled') : L(...presets[card].title);
  if (card === FOLD) {
    const h = accs[n], c = closedCount(h), brute = preimage(h).length;
    const name = n ? 'W' + subs(n) + ' = H' + subs(n) + ' ⋆ W' + subs(n - 1) : 'W₀ = H₀';
    readouts('W' + subs(n) + ' = ' + h + ' = ' + hex(h) + ' = ' + tuple([h >> 6, h & 63]) + ' |W⁻¹(42)| = ' + c, [
      [name, String(h)], ['(a, b) · hex', tuple([h >> 6, h & 63]) + ' · ' + hex(h)],
      [L('前向像 4ʳ', 'Forward image 4ʳ'), imageOf(h).size + ' = 4^' + rank(h)],
      [L('42 的原像 · 闭式 ∏ c', 'Preimages of 42 · closed form ∏ c'), brute + ' · ' + factors(h).join(' × ') + ' = ' + c],
      [L('本步算子 Hₖ', 'Operator Hₖ'), chain[n] + ' = ' + tuple([chain[n] >> 6, chain[n] & 63])],
      ['c(H₀ … H₇)', chain.map(h => closedCount(h)).join(' ')]],
    L('合成只是三条轴上的乘法与异或，字长始终是 12 位。闭式按轴相乘，无需枚举 64 格。',
      'Composition is a multiplication and an XOR on three axes, so the word stays at 12 bits. The closed form multiplies over the axes without listing the 64 cells.'),
    'k = ' + n);
  } else if (card === LOCK) {
    const { alive, removed, op } = lockState(n, veto);
    const single = forwardSizes.includes(alive.length);
    readouts('S' + subs(n) + (veto ? ' + 104' : '') + ' = ' + alive.length + ' / 64' +
      (alive.length === 1 ? ' x* = ' + alive[0] : alive.length ? '' : ' UNSAT'), [
      [L('幸存格数', 'Surviving cells'), alive.length + ' / 64'],
      [L('本步约束', 'Latest constraint'), op === null ? '—' : op + ' ⋆ x ≠ 42 · ' + tuple([op >> 6, op & 63])],
      [L('挖去的格', 'Removed cells'), String(removed.length)],
      [L('单个前向像？', 'A single forward image?'), single ? '4ʳ ∈ {' + forwardSizes.join(', ') + '}' : '∉ {' + forwardSizes.join(', ') + '}'],
      [L('孤立见证', 'Lone witness'), alive.length === 1 ? 'x* = ' + alive[0] : alive.length ? '—' : 'UNSAT'],
      [L('第十个约束 104', 'Tenth constraint 104'), veto ? L('已加', 'On') : L('未加', 'Off')]],
    L('前向合成只能给出 4ʳ 个点。每个反向约束都在 64 格中禁掉一个 16 格平面；平面相互重叠，新淘汰的幸存格依次是 16、4、1 格。交出的集合可以是笛卡尔积大小 c_x · c_y · c_z（突破 4ʳ 限制）。',
      'Forward composition yields 4ʳ points only. Each backward constraint forbids a 16-cell plane of the 64. The planes overlap, so the survivors newly eliminated number 16, then 4, then 1. The intersection can have Cartesian product sizes c_x · c_y · c_z beyond 4ʳ.'),
    alive.length + ' / 64');
  } else if (card === RG) {
    const r = rg[n];
    const flip = r.basin ? '1 · SAT' : L('0 · 稀疏见证', '0 · rare witness');
    readouts('b = ' + r.b + ' p₁ = ' + r.num + '/' + r.den + ' → ' + flip, [
      ['p₁ = 7ᵇ / 8ᵇ', r.num + '/' + r.den],
      ['1 − p₁', (r.den - r.num) + '/' + r.den],
      ['p_c(' + r.b + ')', '≈ ' + fixed(r.pc)],
      [L('起点与临界点', 'Start versus critical'), '1/2 ' + (r.pc < 0.5 ? '>' : '<') + ' ' + fixed(r.pc)],
      [L('流向 · K → ∞', 'Basin · K → ∞'), flip],
      ['p₀ … p₆', r.logPath.map(shareLog).join(' ')]],
    L('R_b(p) = (1 − (1 − p)³)ᵇ：三支取或，再在 b 支上取与。起点在临界点哪一侧，就流向哪一端。' +
      (r.basin ? '' : '“0 · 稀疏见证”是 K → ∞ 的极限：lim p_K = 0，但每个有限的 K 都有 p_K > 0。'),
      'R_b(p) = (1 − (1 − p)³)ᵇ takes an OR over three branches, then an AND over b. The start flows to the end on its side of the critical point.' +
      (r.basin ? '' : ' “0 · rare witness” is the limit K → ∞: lim p_K = 0, while every finite K has p_K > 0.')),
    'b = ' + r.b);
  } else if (card === LOOP) {
    const m = loops[n];
    const share = m.total + ' / ' + m.space;
    const naive = m.sx.length + '/64 × ' + m.sy.length + '/64';
    readouts((m.kind === 'shared' ? L('共享回路', 'Shared loop') : L('解耦', 'Decoupled')) + ' ' + share, [
      [L('真实幸存', 'True survivors'), share],
      [L('内层约束 x', 'Inner constraints x'), '[' + m.x.join(', ') + ']'],
      [L('外层约束 y', 'Outer constraints y'), '[' + m.y.join(', ') + ']'],
      [m.kind === 'shared' ? L('拉回 H ⋆ 2730', 'Pullback H ⋆ 2730') : L('乘积', 'Product'),
        m.kind === 'shared' ? '[' + m.pull.join(', ') + ']' : m.sx.length + ' × ' + m.sy.length + ' = ' + m.total],
      [L('边缘', 'Marginals'), naive],
      [L('朴素乘积', 'Naive product'), String((m.sx.length * m.sy.length) / 4096)]],
    L('两层各自独立时幸存数相乘。共享回路把外层约束拉回到同一个 x，乘积不再成立。',
      'Independent layers multiply their survivors. A shared loop pulls the outer constraints back onto the same x, and the product fails.'),
    share);
  } else {
    const row = treeRows[n], tw = loopy ? row.loopTw : row.chainTw;
    readouts('K = ' + row.K + ' 64ᴷ = ' + big(row.states) + ' 63K + 1 = ' + row.slots, [
      ['64ᴷ', big(row.states)], ['63K + 1', String(row.slots)],
      [L('树宽', 'Treewidth'), (loopy ? L('回路', 'Loop') : L('链', 'Chain')) + ' · ' + tw],
      [L('消元表 64^(tw + 1)', 'Elimination table 64^(tw + 1)'), big(table(tw))],
      [L('链 / 回路', 'Chain / loop'), big(table(row.chainTw)) + ' / ' + big(table(row.loopTw))],
      [L('态数 / 槽数', 'States / slots'), big(Math.round(row.states / row.slots))]],
    L((row.K === 1 ? 'K = 1 只有孤立一层，树宽 0，表长 64。' : '喉口只把 42 一个格传给下一层，K ≥ 2 的链树宽 1，每次消元只看 64² = 4096 项。') +
      '层层互连后边界要记住所有层，表长 64ᴷ 在 K = 1、2 时与链持平（64、4096），K ≥ 3 时超过 64²。',
      (row.K === 1 ? 'K = 1 is one isolated layer with width 0 and a 64-entry table. ' : 'The throat passes only cell 42 to the next layer, so a chain with K ≥ 2 has width 1 and each elimination sees 64² = 4096 entries. ') +
      'When every pair is coupled the boundary must remember every layer. The 64ᴷ table ties the chain at K = 1 and 2 (64 and 4096) and exceeds 64² from K ≥ 3.'),
    'K = ' + row.K);
  }
}

// Fit in the space between the HUD bands. Pan only when zoom would push
// the draggable selection under a caption or outside the viewport.
const { add, scale } = kit.v3;
const corners = indices(8).map(i => [1, 2, 4].map(bit => i & bit ? 1 : -1));
const faces = [[0, 4, 6, 2], [1, 3, 7, 5], [0, 1, 5, 4], [2, 6, 7, 3], [0, 2, 3, 1], [4, 5, 7, 6]];
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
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
// Each cell is [center, half extent (number or [x, y, z]), color].
function blocks(key, cells, at) {
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [p, r, color] of cells) {
    const half = Array.isArray(r) ? r : [r, r, r];
    const base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(add(p, c.map((v, i) => v * half[i]))));
    for (const f of faces) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  if (cells.length) sc.poly(key, mesh, { colors, edges: false });
}

const lattice = words.map(x => lanes(x).map(q => q - 1.5));
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
function label(key, point, text, side, level, color, cls) {
  const span = band.bottom - band.top - 34;
  if (TRV.thumbMode || span < 0 || sc.cam.zoom > 1.05) return;
  // sc.tag updates its keyed DOM node in place and returns nothing.
  const tag = (x, y) => sc.tag(key, [x, y], text, 'num backed label-' + key + ' ' + cls, { screen: true });
  tag(sc.cx, sc.cy);
  const el = stage.querySelector('.label-' + key);
  const w = el.offsetWidth / 2, h = el.offsetHeight / 2;
  const inset = sc.W < 540 ? 40 : 58;
  for (const edge of [side, -side]) for (const row of [level, 1 - level, 0.5]) {
    const slot = edge < 0 ? inset : sc.W - inset;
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
    sc.line([front(point, 3), front(add(point, end), 3)], { color, width: 1, alpha: 0.65 });
    return;
  }
  el.hidden = true;
}
function gridLines(point, keep) {
  for (const step of [1, 4, 16]) {
    for (const w of words) if (!(w & (3 * step))) {
      const end = w + 3 * step;
      const on = keep(w) && keep(end);
      sc.line([point(w), point(end)], { color: on ? cyan : P.violet, width: on ? 2.4 : 1, alpha: on ? 0.9 : 0.45 });
    }
  }
}

function foldScene() {
  const h = accs[n], image = imageOf(h), pre = new Set(preimage(h));
  const target = apply(h, 42);
  const at = fit(corners.map(c => scale(c, 1.74)), image.size === 1 ? 36 : 11, lattice[target]);
  const point = w => at(lattice[w]);
  gridLines(point, w => image.has(w));
  for (const x of [0, 3, 12, 15, 48, 51, 60, 63]) {
    const y = apply(h, x);
    if (x !== y) sc.arrow(point(x), at(kit.v3.lerp(lattice[x], lattice[y], 0.78)), { color: ink, width: 1.8, headSize: 9, alpha: 0.7 });
  }
  blocks('cells', lattice.map((p, w) => [p, pre.has(w) ? 0.22 : image.has(w) ? 0.23 : 0.17,
    pre.has(w) ? magenta : image.has(w) ? cyan : P.violet]), at);
  sc.ring(front(point(42), 2), { key: 'target', color: sigma, r: 15 });
  const last = [...image].sort((a, b) => b - a)[0];
  label('word', point(last), 'W = ' + h, 1, 0.09, cyan, 'c-cy');
  label('pre', point(42), '|W⁻¹(42)| = ' + closedCount(h), -1, 0.91, magenta, 'c-mg');
  return point(target);
}

function lockScene() {
  const { alive, removed } = lockState(n, veto);
  const at = fit(corners.map(c => scale(c, 1.74)), 11, lattice[42]);
  const point = w => at(lattice[w]);
  const living = new Set(alive), gone = new Set(removed);
  gridLines(point, w => living.has(w));
  blocks('cells', lattice.map((p, w) => [p, living.has(w) ? 0.23 : gone.has(w) ? 0.21 : 0.15,
    living.has(w) ? cyan : gone.has(w) ? magenta : P.violet]), at);
  sc.ring(front(point(42), 2), { key: living.has(42) ? 'witness' : 'lost', color: living.has(42) ? cyan : magenta, r: 15 });
  label('count', point(alive.length ? alive[alive.length - 1] : 63), 'S = ' + alive.length + ' / 64', 1, 0.09, cyan, 'c-cy');
  label('cut', point(removed.length ? removed[0] : 0), alive.length === 1 ? 'x* = ' + alive[0] : '−' + removed.length, -1, 0.91, magenta, 'c-mg');
  return point(42);
}

function rgScene() {
  // kit.solid keeps z vertical: columns stand on the (x, y) floor.
  const H = 3, base = -1.5, gap = 0.62;
  const spot = (k, row) => [(k - 3) * gap, (row - 3) * gap, 0];
  const box = corners.map(c => [c[0] * 2.1, c[1] * 2.1, c[2] > 0 ? base + H : base]);
  const top = add(spot(1, n), [0, 0, base + rg[n].path[1] * H]);
  const at = fit(box, 12, top);
  // Only the selected branching stands as columns. The other rows are flow
  // profiles over a floor, so no column hides the selected row.
  const cells = [[[0, 0, base - 0.05], [2.05, 2.05, 0.05], P.violet]];
  rg[n].path.forEach((p, k) => {
    const [x, y] = spot(k, n), w = 0.27;
    const low = Math.max(p * H, 0.02), high = Math.max((1 - p) * H, 0.02);
    cells.push([[x, y, base + low / 2], [w, w, low / 2], cyan]);
    cells.push([[x, y, base + low + high / 2], [w, w, high / 2], magenta]);
  });
  blocks('towers', cells, at);
  rg.forEach((r, row) => {
    if (row === n) return;
    const pts = r.path.map((p, k) => at(add(spot(k, row), [0, 0, base + p * H])));
    sc.line(pts, { color: P.violet, width: 2.5, alpha: 0.85 });
    pts.forEach((q, k) => sc.bead(q, { key: 'flow-' + row + '-' + k, color: P.violet, r: 3, glow: 0.05 }));
  });
  const c = rg[n].pc * H + base;
  const [x0, y0] = spot(-0.5, n), [x1] = spot(6.5, n);
  for (const dy of [-0.3, 0.3]) sc.line([at([x0, y0 + dy, c]), at([x1, y0 + dy, c])], { color: sigma, width: 2, dash: [6, 4] });
  label('p1', at(top), 'p₁ = ' + rg[n].num + '/' + rg[n].den, -1, 0.09, cyan, 'c-cy');
  label('pc', at([x1, y0, c]), 'p_c ≈ ' + fixed(rg[n].pc), 1, 0.91, sigma, '');
  return at(top);
}

function loopScene() {
  const m = loops[n], s = 0.55;
  const left = w => add([-1.6, 0, 0], scale(lattice[w], s)), right = w => add([1.6, 0, 0], scale(lattice[w], s));
  const at = fit([...corners.map(c => add([-1.6, 0, 0], scale(c, 0.95))), ...corners.map(c => add([1.6, 0, 0], scale(c, 0.95)))], 12, left(42));
  const sx = new Set(m.sx), sy = new Set(m.sy), joint = new Set(m.joint || m.sx);
  const cells = [];
  for (const w of words) {
    const lost = m.kind === 'shared' && sx.has(w) && !joint.has(w);
    cells.push([left(w), sx.has(w) ? 0.13 : 0.09, lost ? magenta : joint.has(w) ? cyan : P.violet]);
    cells.push([right(w), sy.has(w) ? 0.13 : 0.09, sy.has(w) ? cyan : P.violet]);
  }
  blocks('layers', cells, at);
  if (m.kind === 'shared') {
    for (const x of m.sx) {
      const ok = joint.has(x);
      sc.line([at(left(x)), at(right(apply(ROTOR, x)))], { color: ok ? cyan : magenta, width: ok ? 1.6 : 1.2, alpha: 0.55 });
    }
  }
  label('x', at(left(0)), 'x · ' + (m.joint ? m.joint.length : m.sx.length) + ' / 64', -1, 0.09, m.total ? cyan : magenta, m.total ? 'c-cy' : 'c-mg');
  label('y', at(right(63)), 'y · ' + m.sy.length + ' / 64', 1, 0.91, cyan, 'c-cy');
  return at(left(42));
}

function treeScene() {
  const K = n + 1, s = 0.5, step = 2.1;
  const center = j => [(j - (K - 1) / 2) * step, 0, 0];
  const cell = (j, w) => add(center(j), scale(lattice[w], s));
  const span = (K - 1) / 2 * step + 0.95;
  const arch = (i, j) => 0.6 + 0.25 * (j - i);
  const lift = loopy && K > 1 ? 0.75 + arch(0, K - 1) + 0.2 : 0.95;
  const at = fit(corners.map(c => [c[0] * span, c[1] * 0.95, c[2] > 0 ? lift : -0.95]), 12, cell(K - 1, 42));
  const cells = [];
  for (let j = 0; j < K; j++) for (const w of words) {
    cells.push([cell(j, w), w === 42 ? 0.24 : 0.1, w === 42 ? cyan : P.violet]);
  }
  blocks('shells', cells, at);
  for (let j = 0; j + 1 < K; j++) sc.tube('throat' + j, [at(cell(j, 42)), at(cell(j + 1, 42))], { color: cyan, width: 6 });
  if (loopy) {
    // Arches leave the top face of each layer and land on the same cell of another layer.
    for (let i = 0; i < K; i++) for (let j = i + 1; j < K; j++) for (const w of [48, 60, 63]) {
      const mid = add(kit.v3.lerp(cell(i, w), cell(j, w), 0.5), [0, 0, arch(i, j)]);
      sc.tube('loop' + i + '-' + j + '-' + w, [at(cell(i, w)), at(mid), at(cell(j, w))], { color: magenta, width: 3.5 });
    }
  }
  const row = treeRows[n];
  label('states', at(cell(0, 0)), '64ᴷ = ' + big(row.states), -1, 0.09, magenta, 'c-mg');
  label('slots', at(cell(K - 1, 63)), '63K + 1 = ' + row.slots, 1, 0.91, cyan, 'c-cy');
  return at(cell(K - 1, 42));
}

function trend() {
  if (!$('trend').clientWidth) return;
  if (card === FOLD) {
    const g = kit.plot($('trend'), { x: [0, 8], y: [0, 2], pad: [8, 8, 3, 3] });
    chain.forEach((h, k) => {
      for (const [j, v, color] of [[0, closedCount(h), cyan], [1, closedCount(accs[k]), magenta]]) {
        const y = 1.5 - j;
        g.rect(k + 0.04, y - 0.43, k + 0.96, y + 0.43, color, { alpha: k === n ? 0.5 : 0.18 });
        g.text(k + 0.5, y, String(v), ink, { align: 'center' });
      }
    });
    return;
  }
  if (card === LOCK) {
    const ys = survivorsAt.map(s => s.length);
    if (veto) ys[n] = lockState(n, true).alive.length;
    const g = kit.plot($('trend'), { x: [0, 9], y: [0, 64], pad: [14, 14, 8, 8] });
    g.line(survivorsAt.map((s, i) => [i, s.length]), P.violet, { width: 2 });
    ys.forEach((y, i) => g.dot(i, y, i === n ? amber : forwardSizes.includes(y) ? cyan : magenta, i === n ? 6 : 3));
    return;
  }
  if (card === RG) {
    const r = rg[n], g = kit.plot($('trend'), { x: [0, 1], y: [0, 1], pad: [14, 14, 8, 8] });
    g.line([[0, 0], [1, 1]], ink, { width: 1 });
    g.line(indices(101).map(i => [i / 100, renorm(i / 100, r.b)]), P.violet, { width: 2 });
    const web = [];
    r.path.forEach((p, k) => {
      if (k) web.push([r.path[k - 1], p], [p, p]);
      else web.push([p, 0]);
    });
    g.line(web, r.basin ? cyan : magenta, { width: 1.5 });
    g.dot(r.pc, r.pc, sigma, 4);
    g.dot(0.5, r.path[1], amber, 6);
    return;
  }
  if (card === LOOP) {
    const g = kit.plot($('trend'), { x: [0, 4], y: [0, 1], pad: [6, 6, 6, 6] });
    loops.forEach((m, i) => {
      const v = m.total / m.space;
      g.rect(i + 0.05, 0, i + 0.95, 1, P.violet, { alpha: 0.22 });
      g.rect(i + 0.05, 0, i + 0.95, Math.max(v, 0.01), v ? cyan : magenta, { alpha: i === n ? 0.6 : 0.3 });
      g.text(i + 0.5, 0.5, m.total + ' / ' + m.space, sigma, { align: 'center' });
    });
    return;
  }
  const g = kit.plot($('trend'), { x: [0, 4], y: [0, 7.6], pad: [6, 6, 6, 6] });
  treeRows.forEach((row, i) => {
    const tw = loopy ? row.loopTw : row.chainTw;
    [[row.states, magenta], [row.slots, cyan], [table(tw), P.violet]].forEach(([v, color], j) => {
      const x = i + 0.08 + j * 0.28;
      g.rect(x, 0, x + 0.25, Math.log10(v), color, { alpha: i === n ? 0.7 : 0.32 });
    });
  });
}

function selected(button) {
  if (button.id === 'veto') return veto;
  if (button.id === 'loopy') return loopy;
  return +button.dataset.tick === n;
}
function update() {
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    button.setAttribute('aria-pressed', selected(button));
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
  $('loopy').innerHTML = loopy ? '<span class="zh">回路</span><span class="en">Loop</span>' : '<span class="zh">链</span><span class="en">Chain</span>';
  $('loopy').setAttribute('aria-label', L('切换链与回路', 'Toggle chain and loop'));
  $('veto').setAttribute('aria-label', L('加入第十个约束 104', 'Add the tenth constraint 104'));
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
  $('counts').textContent = L('链折叠 ', 'Chain fold ') + accs[accs.length - 1] + ' = ' + hex(accs[accs.length - 1]) +
    ' · ' + survivorsAt.map(s => s.length).join(' → ') + ' · 7³/8³ = 343/512 · 2304 · 0/64 · 32/64 · 63K + 1 = 253';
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
    veto = false;
    loopy = false;
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    n = play ? 0 : p.still;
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
  if (button.id === 'veto') veto = !veto;
  else if (button.id === 'loopy') loopy = !loopy;
  else n = +button.dataset.tick;
  clock.set(n, true);
  update();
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
  seek(kit.clamp(drag.start + Math.round(dist * Math.max(clock.max, 4) / 168), 0, clock.max));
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
cards.pick(cards.initial(FOLD));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.NESTED_DEBUG = Object.freeze({
  get state() { return { card, n, veto, loopy, t: clock.t, playing: clock.playing }; },
  get audit() {
    return structuredClone({ chain, accs, punctures, survivors: survivorsAt.map(s => s.length), lone: survivorsAt[9],
      forwardSizes, rg: rg.map(({ b, num, den, pc, basin }) => ({ b, num, den, pc, basin })),
      loops: loops.map(({ x, y, pull, sx, sy, joint, total, space }) => ({ x, y, pull, sx: sx.length, sy: sy.length, joint: joint && joint.length, total, space })),
      tree: treeRows });
  },
  star, apply, imageOf: h => [...imageOf(h)], preimage, factors, closedCount, lockState, renorm, critical,
});
