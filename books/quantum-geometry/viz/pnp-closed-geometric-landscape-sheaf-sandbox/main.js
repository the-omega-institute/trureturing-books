'use strict';
const { kit, L, palette: P } = window.TRV;
const { sigma, ink, cyan, magenta, amber } = P;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const words = indices(64);
const bit = (x, i) => (x >> i) & 1;
const popcount = m => { let c = 0; for (; m; m &= m - 1n) c++; return c; };
const maskOf = list => list.reduce((m, x) => m | (1n << BigInt(x)), 0n);
const hex = m => '0x' + m.toString(16).toUpperCase();
const setText = list => '{' + list.join(', ') + '}';
const tuple = row => '[' + row.join(', ') + ']';

// M₄₀₉₆: h = 64a + b acts on 𝔽₄³ (two bits per lane) by x ↦ a·x ⊕ b.
const lanes = w => [w & 3, (w >> 2) & 3, (w >> 4) & 3];
const field = [[0, 0, 0, 0], [0, 1, 2, 3], [0, 2, 3, 1], [0, 3, 1, 2]];
function product(a, x) {
  return field[a & 3][x & 3] | (field[(a >> 2) & 3][(x >> 2) & 3] << 2) | (field[a >> 4][x >> 4] << 4);
}
const apply = (h, x) => product(h >> 6, x) ^ (h & 63);
const star = (l, r) => 64 * product(l >> 6, r >> 6) + (product(l >> 6, r & 63) ^ (l & 63));
const image = h => [...new Set(words.map(x => apply(h, x)))].sort((a, b) => a - b);
const fixed = h => words.filter(x => apply(h, x) === x);
// One step of the F₂-affine hull: every x ⊕ y ⊕ x₀ with x, y, x₀ in the set.
function span1(set) {
  const out = new Set();
  for (const x of set) for (const y of set) for (const z of set) out.add(x ^ y ^ z);
  return [...out].sort((a, b) => a - b);
}
const closed = set => span1(set).length === set.length;

const flats = indices(4096).filter(h => star(h, h) === h);
const images = new Map(flats.map(h => [h, image(h)]));
flats.sort((a, b) => images.get(a).length - images.get(b).length || a - b);
const flatClosed = flats.filter(h => closed(images.get(h))).length;
const meet = image(1066).filter(x => image(1130).includes(x));
// Chair7 removes the corner b₀ = b₁ = b₂ = 1 of the cube on bits 0, 1, 2.
const punctured = words.filter(x => (x & 7) === 7);
const chair = words.filter(x => (x & 7) !== 7);
const hull = span1(chair);
const witness = [3, 5, 1];

// Quadrant I: compose along a loop. Quadrant II: implication arcs of b ≠ b′.
const loops = { loopA: [2730, 1344, 4053, 2730], loopB: [2730, 4053, 1386] };
const IDENTITY = 1344;
function holonomy(word, k) {
  let h = IDENTITY;
  for (let i = 0; i < k; i++) h = star(h, word[i % word.length]);
  return h;
}
const cycles = { even: [[0, 1], [1, 2], [2, 3], [3, 0]], odd: [[0, 1], [1, 2], [2, 0]] };
const sat = edges => words.filter(x => edges.every(([i, j]) => bit(x, i) !== bit(x, j)));
// Literal 2v + s means b_v when s = 0 and ¬b_v when s = 1. Each b ≠ b′ gives b → ¬b′ and ¬b → b′.
function implicationWalk(edges, steps) {
  let lit = 0;
  const walk = [lit];
  for (let i = 0; i < steps; i++) {
    const v = lit >> 1, s = lit & 1;
    const [, w] = edges.find(([a]) => a === v);
    lit = 2 * w + (1 - s);
    walk.push(lit);
  }
  return walk;
}
const literal = l => (l & 1 ? '¬' : '') + 'b' + '₀₁₂₃₄₅'[l >> 1];

// Quadrant III: an acyclic path of four charts, each removing one corner.
const pattern = (x, T) => T.reduce((s, t, k) => s | (bit(x, t) << k), 0);
const corner = row => row[0] | (row[1] << 1) | (row[2] << 2);
const treeCharts = [[0, 1, 2], [1, 2, 3], [2, 3, 4], [3, 4, 5]];
const treeHoles = [[1, 1, 1], [0, 1, 0], [1, 0, 1], [0, 0, 0]].map(corner);
const bulk = words.filter(x => treeCharts.every((T, i) => pattern(x, T) !== treeHoles[i]));
// m_k[s] counts the choices on T₀…T_k for collar state s = b_{k+1} + 2·b_{k+2}.
function collar() {
  let m = indices(4).map(s => [0, 1].filter(b => (b | (s << 1)) !== treeHoles[0]).length);
  const out = [m];
  for (let k = 1; k < 4; k++) {
    m = indices(4).map(s => [0, 1].reduce((sum, lo) =>
      (lo | (s << 1)) === treeHoles[k] ? sum : sum + m[lo | ((s & 1) << 1)], 0));
    out.push(m);
  }
  return out;
}
const messages = collar();
const contracted = messages[3].reduce((a, b) => a + b, 0);

// Quadrant IV: four charts around the equator, each removing an antipodal pair of corners.
const ringCharts = [[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]];
const ringHoles = [[0, 7], [2, 5], [3, 4], [2, 5]];
const collars = [[2, 3], [0, 3], [0, 1], [1, 2]];
const chartOK = (x, i) => !ringHoles[i].includes(pattern(x, ringCharts[i]));
const local = ringCharts.map((_, i) => words.filter(x => chartOK(x, i)));
const overlaps = ringCharts.map((_, i) => words.filter(x => chartOK(x, i) && chartOK(x, (i + 1) % 4)));
const collarCover = overlaps.map((list, i) => [...new Set(list.map(x => pattern(x, collars[i])))]
  .reduce((m, s) => m | (1 << s), 0));
const throat = [[[0, 1, 4], [1, 0, 0]], [[0, 1, 4], [1, 0, 1]], [[0, 1, 4], [0, 1, 1]],
  [[0, 1, 5], [0, 1, 0]], [[3, 4, 5], [0, 0, 1]]].map(([T, row]) => [T, corner(row)]);
// Mode 0 closes S¹, modes 1–4 cut U₀…U₃, mode 5 cuts U₃ and adds five throat corners.
function sections(mode) {
  const cut = mode === 0 ? -1 : mode === 5 ? 3 : mode - 1;
  return words.filter(x => ringCharts.every((_, i) => i === cut || chartOK(x, i)) &&
    (mode !== 5 || throat.every(([T, p]) => pattern(x, T) !== p)));
}
const sectionCounts = indices(6).map(m => sections(m).length);
const cavities = 2 * 3 + throat.length;

// Sheets held at once in each cell of the 2 × 2 landscape.
const cells = [
  { key: 'flatTree', sheets: 1, pos: [-1, -1] }, { key: 'flatLoop', sheets: 1, pos: [1, -1] },
  { key: 'chairTree', sheets: 4, pos: [-1, 1] }, { key: 'chairLoop', sheets: 16, pos: [1, 1] },
];
const ticks = (sheets, W) => Math.ceil(sheets / W);

const [AFF, HOL, TREE, S1, PHASE] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [AFF]: {
    stop: 'aff', still: flats.indexOf(1034), max: flats.length - 1, rate: 12, view: [-0.64, 0.39], mode: 'flat',
    param: ['平直切片 P', 'Flat slice P'], plot: ['状态数 · 64 格', 'States · of 64'],
    title: ['M₄₀₉₆ 平直切片 · 4 × 4 × 4', 'Flat slices of M₄₀₉₆ · 4 × 4 × 4'],
    caption: ['青色是像，再取 x ⊕ y ⊕ x₀ 仍留在像里。', 'Cyan marks the image. Every x ⊕ y ⊕ x₀ stays inside it.'],
    note: ['先选 Chair7 看挖去的 8 个角，再选仿射包，看一步就填满 64 格。', 'Choose Chair7 to see 8 corners removed, then Hull to see one step refill all 64.'],
    legend: [['cy', '像', 'Image'], ['mg', 'Chair7 空腔', 'Chair7 cavity'], ['am', '选点', 'Selection']],
    draw: latticeScene,
  },
  [HOL]: {
    stop: 'hol', still: 4, max: 6, rate: 1, view: [-0.52, 0.52], mode: 'loopA',
    param: ['环路步数 k', 'Loop step k'], plot: ['逐步读数', 'Readout per step'],
    title: ['象限 I 与 II · 环路', 'Quadrants I and II · loops'],
    caption: ['沿弧前进一步，就乘上下一个字或走一条蕴含弧。', 'Each step along an arc multiplies by the next letter or follows one implication.'],
    note: ['比较 2730 与 1386，再比较偶环 C₄ 与奇环 C₃。', 'Compare 2730 with 1386, then the even cycle C₄ with the odd cycle C₃.'],
    legend: [['cy', '已走的弧', 'Traversed'], ['mg', '取反的文字', 'Negated literal'], ['am', '当前一步', 'Current step']],
    draw: loopScene,
  },
  [TREE]: {
    stop: 'tree', still: 3, max: 3, rate: 0.7, view: [-0.36, 0.42], mode: null,
    param: ['收缩到图块 k', 'Contract to chart k'], plot: ['已收缩的计数', 'Contracted count'],
    title: ['象限 III · 无环收缩', 'Quadrant III · acyclic contraction'],
    caption: ['每张图块只把两位接口上的 4 个计数交给下一块。', 'Each chart hands four counts on a two-bit collar to the next.'],
    note: ['推进到 T₃，接口计数加起来是 41，与 64 个状态逐一检查相同。', 'Advance to T₃. The collar counts add to 41, as checking all 64 states does.'],
    legend: [['cy', '接口计数', 'Collar counts'], ['mg', '挖去的角', 'Removed corner'], ['am', '当前图块', 'Current chart']],
    draw: treeScene,
  },
  [S1]: {
    stop: 's1', still: 5, max: 5, rate: 0.6, view: [-0.6, 0.58], mode: null,
    param: ['剪开方式', 'Cut'], plot: ['整体截面数', 'Global sections'],
    title: ['象限 IV · 赤道 S¹', 'Quadrant IV · equatorial S¹'],
    caption: ['四张图块两两相容，绕一圈却没有整体截面。', 'The four charts agree pairwise, yet no section survives the full loop.'],
    note: ['剪开任一张图块，整体截面变成 16 个。选 42 打开喉口，只剩 w* = 42。', 'Cut any chart to get 16 global sections. Choose 42 to open the throat and keep only w* = 42.'],
    legend: [['cy', '整体截面', 'Global sections'], ['mg', '剪开的图块', 'Cut chart'], ['am', '选点', 'Selection']],
    draw: ringScene,
  },
  [PHASE]: {
    stop: 'phase', still: 3, max: 15, rate: 2.5, view: [-0.7, 0.5], mode: null,
    param: ['观察窗口 W', 'Observer window W'], plot: ['节拍数 · W', 'Ticks · W'],
    title: ['2 × 2 相图 · 窗口 W', '2 × 2 phase diagram · window W'],
    caption: ['每格是同时要记住的分支层。超出窗口的层排到后面的节拍。', 'Each cell stacks the sheets held at once. Sheets beyond the window queue as later ticks.'],
    note: ['把 W 从 1 拉到 16，看 Chair7 环路格的 16 层怎样收成一拍。', 'Drag W from 1 to 16 and watch the 16 sheets of the Chair7 loop fold into one tick.'],
    legend: [['cy', '窗口内', 'In window'], ['mg', '溢出节拍', 'Spilled ticks'], ['am', '窗口边界', 'Window edge']],
    draw: phaseScene,
  },
};
let card = AFF, n = presets[AFF].still, mode = 'flat';
const param = () => L(...presets[card].param);
const W = () => n + 1;
function value(i) {
  if (card === AFF) return String(flats[i]);
  if (card === S1) return ['S¹', 'U₀', 'U₁', 'U₂', 'U₃', '42'][i];
  if (card === PHASE) return String(i + 1);
  if (card === TREE) return 'T' + '₀₁₂₃'[i];
  return String(i);
}
function readouts(result, rows, insight, plot) {
  $('result').textContent = result;
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + data + '</dd></div>').join('');
  $('insight').textContent = insight;
  $('plotValue').textContent = plot;
}
function describe() {
  $('title').textContent = L(...presets[card].title);
  if (card === AFF) {
    const h = flats[n], im = images.get(h);
    const key = {
      flat: h + ' · ' + im.length + ' / 64 · x ⊕ y ⊕ x₀ ✓',
      meet: setText(meet),
      chair: chair.length + ' / 64',
      hull: hull.length + ' / 64 · ' + hex(maskOf(hull)),
    }[mode];
    readouts(key, [
      [L('当前读数', 'Current reading'), key],
      [L('对 x ⊕ y ⊕ x₀ 封闭的幂等像', 'Idempotent images closed under x ⊕ y ⊕ x₀'), flatClosed + ' / ' + flats.length],
      ['im(1066) ∩ im(1130)', setText(meet) + ' · ' + L('封闭', 'closed') + ' ' + Number(closed(meet))],
      ['Chair7 · ' + L('挖去', 'removed'), punctured.length + ' · ' + L('封闭', 'closed') + ' ' + Number(closed(chair))],
      [witness.join(' ⊕ ') + ' = ' + (witness[0] ^ witness[1] ^ witness[2]), L('三点都在 Chair7 中，结果在空腔里', 'All three in Chair7, the result in the cavity')],
      ['span₁(Chair7)', hull.length + ' / 64 · ' + hex(maskOf(hull))]],
    L('平直切片做一步仿射运算仍是自己。Chair7 不是，一步仿射包就把空腔填满，弯曲被抹平了。',
      'A flat slice is its own affine step. Chair7 is not, and one affine step fills the cavity and erases the curvature.'),
    L('选中像 ', 'Image ') + im.length + ' · Chair7 56 · span₁ 64');
  } else if (card === HOL) {
    if (mode in loops) {
      const word = loops[mode], h = holonomy(word, n), fix = fixed(h);
      const letters = indices(n).map(i => word[i % word.length]);
      const key = (letters.length ? letters.join(' ⋆ ') : 'e') + ' = ' + h;
      readouts('k = ' + n + ' · h = ' + h + ' · Fix ' + (fix.length > 4 ? fix.length : setText(fix)), [
        [L('前缀乘积', 'Prefix product'), key],
        [L('不动点', 'Fixed points'), fix.length > 4 ? fix.length + ' / 64' : setText(fix)],
        [L('整圈', 'Full loop'), word.join(' ⋆ ') + ' = ' + holonomy(word, word.length)],
        [L('整圈不动点', 'Fixed points of the loop'), setText(fixed(holonomy(word, word.length)))],
        [L('单位元', 'Identity'), IDENTITY]],
      L('平直环路只需记住一个合成元。它的不动点就是绕回原处仍相容的状态。',
        'A flat loop needs one composed element. Its fixed points are the states still consistent after the loop.'),
      'k = ' + n);
    } else {
      const edges = cycles[mode], walk = implicationWalk(edges, n), all = sat(edges);
      const clash = walk.some(l => walk.includes(l ^ 1));
      const key = walk.map(literal).join(' → ');
      readouts(key, [
        [L('蕴含链', 'Implication chain'), key],
        [L('整体截面', 'Global sections'), all.length + ' / 64'],
        [L('含 42 与 21', 'Contains 42 and 21'), Number(all.includes(42)) + ' · ' + Number(all.includes(21))],
        [L('环长 · b₀ 与 ¬b₀ 同圈', 'Cycle length · b₀ with ¬b₀'), (mode === 'even' ? 4 : 6) + ' · ' + Number(mode === 'odd')],
        [L('当前链上出现矛盾', 'Contradiction on the chain'), Number(clash)]],
      L('每个 b ≠ b′ 给出两条蕴含弧。奇环把 b₀ 推到 ¬b₀ 再推回来，没有赋值能满足。',
        'Each b ≠ b′ gives two implication arcs. An odd cycle drives b₀ to ¬b₀ and back, so no assignment works.'),
      all.length + ' / 64');
    }
  } else if (card === TREE) {
    // A count and a share are different things: Σ = 41 states, P = 41/64.
    const key = n < 3 ? 'm' + '₀₁₂'[n] + ' = ' + tuple(messages[n]) : 'Σ = ' + contracted + ' · P = ' + bulk.length + '/64';
    readouts(key, [
      [L('当前接口', 'Current collar'), key],
      ['m₀ → m₁ → m₂', messages.slice(0, 3).map(tuple).join(' → ')],
      ['m₃', tuple(messages[3])],
      [L('收缩总数 · 逐一检查', 'Contracted · direct count'), 'Σ = ' + contracted + ' · ' + bulk.length + ' · P = ' + bulk.length + '/64'],
      [L('挖去的角', 'Removed corners'), '111 · 010 · 101 · 000']],
    L('图块排成树，接口只有两位。每一步只处理 4 个计数，不必回头。',
      'The charts form a tree with two-bit collars. Each step handles four counts and never looks back.'),
    'Σ m' + '₀₁₂₃'[n] + ' = ' + messages[n].reduce((a, b) => a + b, 0));
  } else if (card === S1) {
    const list = sections(n), mask = maskOf(list);
    const key = n === 0 ? '0 / 64 · H¹(C₄) ≠ 0' : n === 5 ? 'w* = 42 · 1 << 42' : list.length + ' / 64 · H¹ = 0';
    readouts(key, [
      [L('当前读数', 'Current reading'), key],
      [L('局部截面', 'Local sections'), tuple(local.map(l => l.length))],
      [L('相邻交', 'Adjacent overlaps'), tuple(overlaps.map(l => l.length))],
      [L('接口投影', 'Collar projections'), tuple(collarCover.map(m => '0x' + m.toString(16).toUpperCase()))],
      [L('剪开一张', 'One chart cut'), tuple(sectionCounts.slice(1, 5))],
      [L('截面掩码', 'Section mask'), n === 5 ? '1 << 42 = ' + hex(mask) : hex(mask)],
      [L('空腔数', 'Cavities'), n === 5 ? cavities + ' = 3 × 2 + 5' : (n === 0 ? 8 : 6)]],
    L('每一对相邻图块都能拼上，障碍只在绕整圈时出现：这是一维赤道 4 图块环上的 H¹(C₄) ≠ 0（b₁(C₄) = 1），不是整个 S² 变量支撑神经的上同调。剪开一处，它就变成无环收缩。',
      'Every adjacent pair glues. The obstruction appears only around the whole loop: it is H¹(C₄) ≠ 0 (b₁(C₄) = 1) on the one-dimensional ring of four equatorial charts, not the cohomology of the full S² variable-support nerve. One cut turns it into an acyclic contraction.'),
    list.length + ' / 64');
  } else {
    const w = W(), counts = cells.map(c => ticks(c.sheets, w));
    const key = 'W = ' + w + ' · ' + L('节拍', 'ticks') + ' ' + tuple(counts);
    readouts(key, [
      [L('当前读数', 'Current reading'), key],
      [L('平直 · H¹ = 0', 'Flat · H¹ = 0'), L('1 层 · 切片代表元', '1 sheet · slice representative')],
      [L('平直 · H¹ ≠ 0', 'Flat · H¹ ≠ 0'), L('1 层 · 合成元', '1 sheet · composed element')],
      ['Chair7 · H¹ = 0', L('4 层 · 接口向量', '4 sheets · collar vector')],
      ['Chair7 · H¹ ≠ 0', L('16 层 · 4 × 4 转移矩阵', '16 sheets · 4 × 4 transfer matrix')]],
    L('环上的接口必须同时记住出发与当前状态，所以层数是 4 × 4。', 'A collar around a loop must remember both its start and its current state, hence 4 × 4 sheets.'),
    'W = ' + w);
  }
}

// Fit in the space between the HUD bands, as in the closed-4096 sandboxes.
const { add, scale, lerp, slerp } = kit.v3;
const corners = indices(8).map(i => [1, 2, 4].map(b => i & b ? 1 : -1));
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
  const k = sc.cam.zoom * Math.min((sc.W - 2 * margin) / (right - left), (bottom - top - 2 * margin) / (low - high));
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
function blocks(key, cells, at) {
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [p, r, color] of cells) {
    const size = Array.isArray(r) ? r : [r, r, r];
    const base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(add(p, c.map((s, i) => s * size[i]))));
    for (const f of faces) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  if (cells.length) sc.poly(key, mesh, { colors, edges: false });
}
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
const tau = 2 * Math.PI;
const samples = (count, f) => indices(count + 1).map(i => f(i / count));
function label(key, point, text, side, level, color, cls) {
  const span = band.bottom - band.top - 34;
  if (TRV.thumbMode || span < 0 || sc.cam.zoom > 1.05) return;
  const tag = (x, y) => sc.tag(key, [x, y], text, 'num backed label-' + key + ' ' + cls, { screen: true });
  tag(sc.cx, sc.cy);
  const el = stage.querySelector('.label-' + key);
  const w = el.offsetWidth / 2, h = el.offsetHeight / 2;
  const inset = sc.W < 540 ? 40 : 58;
  for (const edge of [side, -side]) for (const row of [level, 1 - level, 0.5]) {
    const slot = edge < 0 ? inset : sc.W - inset;
    const x = kit.clamp(slot, w + 6, sc.W - w - 6);
    const y = kit.clamp(band.top + 17 + row * span, band.top + h + 4, band.bottom - h - 4);
    const overlaps = ([l, t, r, b], gap) => x + w + gap > l && x - w - gap < r && y + h + gap > t && y - h - gap < b;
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
// A tag pinned to a projected point. It keeps its natural offset unless its box
// comes within 26 px of the handle center, leaves the free band between the
// HUD blocks or meets a label already placed; then it moves to the nearest
// clear offset around the point, or hides when none fits.
const HANDLE_CLEAR = 26;
const tagOffsets = [[0, 0], ...[18, 30, 44, 60, 80, 104, 132].flatMap(r =>
  [[0, -1], [0, 1], [1, 0], [-1, 0], [1, -1], [-1, -1], [1, 1], [-1, 1]].map(([x, y]) => [x * r, y * r]))];
function pinnedTag(key, point, text, cls, dy0 = 0) {
  const opts = (dx, dy) => ({ dx, dy });
  const full = cls + ' pin-' + key;
  sc.tag(key, point, text, full, opts(0, dy0));
  const el = stage.querySelector('.tags > .pin-' + key);
  if (!el || TRV.thumbMode) return;
  const w = el.offsetWidth / 2, h = el.offsetHeight / 2, [u, v] = sc.p(point);
  const handleAt = handleBox && [(handleBox[0] + handleBox[2]) / 2, (handleBox[1] + handleBox[3]) / 2];
  for (const [ox, oy] of tagOffsets) {
    const x = u + ox, y = v + dy0 + oy, box = [x - w, y - h, x + w, y + h];
    if (box[0] < 4 || box[2] > sc.W - 4 || box[1] < band.top + 2 || box[3] > band.bottom - 2) continue;
    if (handleAt && Math.hypot(kit.clamp(handleAt[0], box[0], box[2]) - handleAt[0],
      kit.clamp(handleAt[1], box[1], box[3]) - handleAt[1]) < HANDLE_CLEAR) continue;
    if (placedLabels.some(([l, t, r, b]) => box[2] + 4 > l && box[0] - 4 < r && box[3] + 4 > t && box[1] - 4 < b)) continue;
    sc.tag(key, point, text, full, opts(ox, dy0 + oy));
    placedLabels.push(box);
    return;
  }
  el.hidden = true;
}

const lattice = words.map(x => lanes(x).map(q => q - 1.5));
function latticeScene() {
  const h = flats[n], im = images.get(h), anchor = apply(h, 42);
  const at = fit(corners.map(c => scale(c, 1.74)), im.length === 1 ? 36 : 11, lattice[anchor]);
  const point = w => at(lattice[w]);
  const hole = mode === 'chair';
  for (const step of [1, 4, 16]) {
    for (const w of words) if (!(w & (3 * step))) {
      const end = w + 3 * step, inside = im.includes(w) && im.includes(end);
      sc.line([point(w), point(end)], { color: inside ? cyan : P.violet, width: inside ? 2.8 : 1.1, alpha: inside ? 1 : 0.5 });
    }
  }
  const cellsList = [];
  for (const w of words) {
    const gap = punctured.includes(w);
    if (gap && hole) continue;
    const color = im.includes(w) ? cyan : gap && mode === 'hull' ? magenta : mode === 'meet' && meet.includes(w) ? magenta : P.violet;
    cellsList.push([lattice[w], im.includes(w) || (gap && mode === 'hull') ? 0.23 : 0.19, color]);
  }
  blocks('cells', cellsList, at);
  if (hole) for (const w of punctured) sc.ring(front(point(w), 2), { key: 'hole-' + w, color: magenta, r: TRV.thumbMode ? 6 : 9 });
  if (mode === 'meet') {
    sc.tube('meet', meet.map(point), { color: magenta, width: 5 });
    for (const w of meet) sc.ring(front(point(w), 2), { key: 'meet-' + w, color: magenta, r: 8 });
  }
  if (mode === 'hull') {
    const [x, y, z] = witness;
    sc.line([point(x), point(y), point(z), point(x ^ y ^ z)], { color: magenta, width: 2.2, dash: [5, 4] });
  }
  const tagText = { flat: '|im P| = ' + im.length, meet: '∩ = ' + setText(meet), chair: '56 / 64', hull: 'span₁ = 64' }[mode];
  const target = mode === 'flat' ? im[im.length - 1] : mode === 'meet' ? meet[3] : punctured[punctured.length - 1];
  label('aff', point(target), tagText, 1, 0.09, mode === 'flat' ? cyan : magenta, mode === 'flat' ? 'c-cy' : 'c-mg');
  return point(anchor);
}

const poleDirs = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
function ball(at) {
  sc.surface('ball', (u, v) => {
    const t = tau * u, s = Math.PI * (v - 0.5);
    return at([0.94 * Math.cos(s) * Math.cos(t), 0.94 * Math.cos(s) * Math.sin(t), 0.94 * Math.sin(s)]);
  }, { nu: 48, nv: 24, colors: [P.panelEdge, P.violet], value: (u, v) => 0.25 + 0.5 * v,
    grid: { every: [6, 4], color: P.violet, alpha: 0.3 } });
}
const arcPoints = (a, b, at) => samples(32, t => at(scale(slerp(a, b, t), 1.02)));
function loopScene() {
  const flat = mode in loops;
  const path = flat ? (loops[mode].length === 4 ? [0, 1, 2, 3] : [0, 1, 4]) : (mode === 'even' ? [0, 1, 2, 3] : [0, 1, 4]);
  const len = path.length, here = poleDirs[path[n % len]];
  const rim = samples(24, t => [Math.cos(tau * t), Math.sin(tau * t), 0]);
  const shell = [...poleDirs, ...rim, ...rim.map(([x, y]) => [x, 0, y]), ...rim.map(([x, y]) => [0, x, y])].map(p => scale(p, 1.08));
  const at = fit(shell, 18, scale(here, 1.06));
  ball(at);
  const walk = flat ? null : implicationWalk(cycles[mode], n);
  path.forEach((p, i) => {
    const next = path[(i + 1) % len], done = i < n;
    sc.tube('arc' + i, arcPoints(poleDirs[p], poleDirs[next], at), { color: done ? cyan : P.violet, width: done ? 6 : 3 });
  });
  for (let i = 0; i < len; i++) {
    const p = at(scale(poleDirs[path[i]], 1.06));
    if (flat) {
      sc.bead(p, { key: 'letter-' + i, color: ink, r: 5 });
      pinnedTag('letter' + i, p, String(loops[mode][i]), 'num backed c-cy', -16);
    }
    else {
      // A pole holds b_v. Cyan for a positive literal reached, magenta for a negated one.
      const seen = walk.filter(l => l >> 1 === i);
      const pos = seen.some(l => !(l & 1)), neg = seen.some(l => l & 1);
      sc.bead(p, { key: 'pole-' + i, color: pos ? cyan : P.violet, r: 6 });
      if (neg) sc.ring(front(p, 2), { key: 'neg-' + i, color: magenta, r: 12 });
      pinnedTag('letter' + i, p, 'b' + '₀₁₂₃'[i], 'num backed c-cy', -18);
    }
  }
  const tip = at(scale(here, 1.06));
  const text = flat ? 'h = ' + holonomy(loops[mode], n) : literal(implicationWalk(cycles[mode], n)[n]);
  label('hol', tip, text, 1, 0.1, sigma, '');
  if (!flat && mode === 'odd' && n >= 3) label('clash', at(scale(poleDirs[0], 1.06)), 'b₀ ∧ ¬b₀', -1, 0.9, magenta, 'c-mg');
  return tip;
}

const chainPoles = indices(6).map(i => [(i - 2.5) * 0.62, 0, i % 2 ? 0.42 : -0.42]);
function treeScene() {
  const top = 0.07 * 12;
  const anchor = add(chainPoles[Math.min(n + 2, 5)], [0, 0, 0.62]);
  const box = chainPoles.flatMap(p => [add(p, [0, -0.5, -0.2]), add(p, [0, 0.5, top + 0.4])]);
  const at = fit(box, 16, anchor);
  // Each chart is a thick triangle over three consecutive poles.
  treeCharts.forEach((T, k) => {
    const [a, b, c] = T.map(i => chainPoles[i]);
    const y = (k - 1.5) * 0.12;
    const vertices = [a, b, c].flatMap(p => [at(add(p, [0, y - 0.05, 0])), at(add(p, [0, y + 0.05, 0]))]);
    const faceList = [[0, 2, 4], [1, 5, 3], [0, 1, 3, 2], [2, 3, 5, 4], [4, 5, 1, 0]];
    const color = k === n ? amber : k < n ? P.violet : P.panelEdge;
    sc.poly('chart' + k, { vertices, faces: faceList }, { color, edges: false });
  });
  // Bars on the collar of chart n: four collar states, height ∝ count.
  const collarBase = k => lerp(chainPoles[Math.min(k + 1, 4)], chainPoles[Math.min(k + 2, 5)], 0.5);
  const m = messages[n], base = collarBase(n);
  blocks('bars', indices(n + 1).flatMap(k => messages[k].map((c, s) =>
    [add(collarBase(k), [(s - 1.5) * 0.17, 0.34, 0.035 * c]), [0.06, 0.06, 0.035 * c], k === n ? cyan : P.violet])), at);
  chainPoles.forEach((pole, i) => sc.bead(at(pole), { key: 'b' + i, color: ink, r: 5 }));
  const removed = add(chainPoles[n + 2 > 5 ? 5 : n + 2], [0, -0.3, 0]);
  sc.ring(front(at(removed), 2), { key: 'hole-' + n, color: magenta, r: 9 });
  label('tree', at(add(base, [0, 0.34, 0.035 * Math.max(...m) * 2])), n < 3 ? tuple(m) : 'Σ = ' + contracted, 1, 0.1, cyan, 'c-cy');
  return at(anchor);
}

const ringPoles = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]];
const ringPoint = angle => [1.45 * Math.cos(angle), 1.45 * Math.sin(angle), 0];
function ringScene() {
  const list = sections(n), cut = n === 0 ? -1 : n === 5 ? 3 : n - 1;
  const anchorAngle = tau * (n === 0 ? 0.125 : n === 5 ? 0.875 : (n - 1) / 4 + 0.5);
  const anchor = n === 5 ? lattice[42].map(c => c * 0.42) : add(ringPoint(anchorAngle), [0, 0, 0.36]);
  const at = fit(samples(32, t => ringPoint(tau * t)).flatMap(p => [add(p, [0, 0, 0.5]), add(p, [0, 0, -0.5])]), 14, anchor);
  // The 64 states as a small lattice inside the ring: global sections in cyan.
  blocks('states', words.map(w => [lattice[w].map(c => c * 0.42), list.includes(w) ? 0.11 : 0.07, list.includes(w) ? cyan : P.violet]), at);
  // Chart U_i covers the three poles other than i: an arc from pole i + 1 to pole i + 3.
  ringCharts.forEach((_, i) => {
    const start = tau * (i + 1) / 4, z = (i - 1.5) * 0.14;
    const pts = samples(48, t => at(add(ringPoint(start + t * tau * 0.5), [0, 0, z])));
    const isCut = i === cut;
    sc.tube('chart' + i, pts, { color: isCut ? magenta : P.violet, width: isCut ? 3 : 8, alpha: isCut ? 0.6 : 1 });
  });
  ringPoles.forEach((p, i) => sc.bead(at(scale(p, 1.45)), { key: 'pole-' + i, color: ink, r: 6 }));
  if (n === 5) sc.ring(front(at(anchor), 2), { key: 'w42', color: cyan, r: 18 });
  label('ring', at(n === 5 ? anchor : [0, 0, 0.7]), n === 5 ? 'w* = 42' : list.length + ' / 64', 1, 0.1, cyan, 'c-cy');
  return at(anchor);
}

function phaseScene() {
  const w = W(), thick = 0.075;
  const box = corners.map(([x, y, z]) => [1.9 * x, 1.9 * y, z > 0 ? 1.3 : -0.1]);
  const windowEdge = [1.85, 0.95, thick * Math.min(w, 16)];
  const at = fit(box, 16, windowEdge);
  // The floor of the landscape: four tiles, curvature along x and cohomology along y.
  blocks('floor', cells.map(c => [[c.pos[0] * 0.95, c.pos[1] * 0.95, -0.05], [0.88, 0.88, 0.04], P.panelEdge]), at);
  // A cell splits its sheets into ⌈sheets / W⌉ columns, one column per tick, side by side in time.
  const plates = [];
  for (const c of cells) {
    const count = ticks(c.sheets, w), width = Math.min(0.32, 0.72 / count);
    for (let s = 0; s < c.sheets; s++) {
      const tick = Math.floor(s / w), level = s % w;
      const x = c.pos[0] * 0.95 + (tick - (count - 1) / 2) * 2.1 * width;
      plates.push([[x, c.pos[1] * 0.95, thick * (level + 0.5)], [width, 0.32, thick * 0.42], tick ? magenta : cyan]);
    }
    const [cx, cy] = c.pos.map(v => v * 0.95);
    const z = thick * Math.min(w, c.sheets);
    sc.line([[-0.86, -0.4], [0.86, -0.4], [0.86, 0.4], [-0.86, 0.4], [-0.86, -0.4]].map(([dx, dy]) => at([cx + dx, cy + dy, z])),
      { color: amber, width: 1.6, alpha: 0.85 });
  }
  blocks('plates', plates, at);
  cells.forEach((c, i) => pinnedTag('cell' + i, at([c.pos[0] * 0.95, c.pos[1] * 0.95 - 0.62, 0]),
    [L('平直', 'Flat'), 'Chair7'][c.pos[1] > 0 ? 1 : 0] + ' · H¹ ' + (c.pos[0] > 0 ? '≠' : '=') + ' 0', 'num backed c-cy'));
  label('phase', at([0.95, 0.95, thick * Math.min(16, w)]), '⌈16 / W⌉ = ' + ticks(16, w), 1, 0.1, magenta, 'c-mg');
  return at(windowEdge);
}

function trend() {
  if (!$('trend').clientWidth) return;
  const bars = (row, max, selected, text) => {
    const g = kit.plot($('trend'), { x: [0, row.length], y: [0, max], pad: [6, 6, 6, 6] });
    row.forEach((v, i) => {
      g.rect(i + 0.05, 0, i + 0.95, max, P.violet, { alpha: 0.24 });
      g.rect(i + 0.05, 0, i + 0.95, v, i === selected ? amber : cyan, { alpha: 0.5 });
      g.text(i + 0.5, max / 2, text(v, i), sigma, { align: 'center' });
    });
  };
  if (card === AFF) {
    const row = [images.get(flats[n]).length, chair.length, hull.length];
    bars(row, 64, { flat: 0, meet: 0, chair: 1, hull: 2 }[mode], (v, i) => ['|im P|', 'Chair7', 'span₁'][i] + ' · ' + v);
  } else if (card === HOL) {
    const row = indices(7).map(k => mode in loops ? fixed(holonomy(loops[mode], k)).length : sat(cycles[mode]).length);
    bars(row, 64, n, v => String(v));
  } else if (card === TREE) {
    bars(messages.map(m => m.reduce((a, b) => a + b, 0)), 64, n, v => String(v));
  } else if (card === S1) {
    bars(sectionCounts, 16, n, v => String(v));
  } else {
    const g = kit.plot($('trend'), { x: [1, 16], y: [0, 16], pad: [14, 14, 8, 8] });
    for (const c of cells) {
      const color = c.sheets === 16 ? magenta : c.sheets === 4 ? cyan : P.violet;
      g.line(indices(16).map(i => [i + 1, ticks(c.sheets, i + 1)]), color, { width: 2 });
    }
    g.dot(W(), ticks(16, W()), amber, 6);
  }
}

function selected(button) {
  const data = button.dataset;
  if (data.mode) return data.mode === mode;
  return +data.tick === n;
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
  const [x, y, depth] = sc.p(anchor);
  const marker = add(anchor, scale(sc.facing(), 4 - depth));
  sc.ring(marker, { color: P.void, r: 13 });
  sc.bead(marker, { key: 'active', color: amber, r: 10, glow: 0.1 });
  handle.style.left = x + 'px';
  handle.style.top = y + 'px';
  sc.end();
}, [stage, stops, $('trend'), $('caption').parentElement, $('legend').parentElement]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint, wheel: false });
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
  play: $('play'), label: $('tau'), max: presets[card].max, step: 1,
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
  clock.set(kit.clamp(i, 0, clock.max));
}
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
  $('controlsHelp').textContent = L('拖动圆环调节选值。拖动画布或按 A D W S 旋转，+/− 缩放，R 复位。',
    'Drag the ring to adjust the value. Drag the canvas or use A D W S to orbit, +/− to zoom and R to reset.');
  $('counts').textContent = L('封闭平直像 ', 'Closed flat images ') + flatClosed + '/' + flats.length +
    ' · Chair7 ' + chair.length + ' → span₁ ' + hull.length + ' · 2-SAT ' + sat(cycles.even).length + ' / ' + sat(cycles.odd).length +
    ' · ' + L('树', 'tree') + ' ' + contracted + '/' + bulk.length + ' · S¹ ' + tuple(local.map(l => l.length)) + ' ' +
    tuple(overlaps.map(l => l.length)) + ' → ' + sectionCounts[0] + ' · ' + L('剪开', 'cut') + ' ' + sectionCounts[1] +
    ' · ' + L('喉口', 'throat') + ' ' + setText(sections(5));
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
    mode = p.mode;
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    n = play ? 0 : p.still;
    clock.rate = p.rate;
    clock.setMax(p.max, true);
    clock.set(n, true);
    $('slider').max = $('tick').max = p.max;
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
  if (button.dataset.mode) mode = button.dataset.mode;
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
  seek(drag.start + Math.round(dist * Math.max(clock.max, 6) / 168));
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, () => { drag = null; });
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
cards.pick(cards.initial(AFF));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.PNPGEOM_DEBUG = Object.freeze({
  get state() { return { card, n, mode, t: clock.t, playing: clock.playing }; },
  get audit() {
    return structuredClone({
      flats, images: flats.map(h => images.get(h)), flatClosed, meet, punctured, chair, hull, hullMask: hex(maskOf(hull)),
      holonomies: Object.fromEntries(Object.entries(loops).map(([k, w]) => [k, [holonomy(w, w.length), fixed(holonomy(w, w.length))]])),
      sat: { even: sat(cycles.even), odd: sat(cycles.odd) }, walks: { even: implicationWalk(cycles.even, 6), odd: implicationWalk(cycles.odd, 6) },
      messages, contracted, bulk: bulk.length, local: local.map(l => l.length), overlaps: overlaps.map(l => l.length),
      collarCover, sectionCounts, throatSections: sections(5), throatMask: hex(maskOf(sections(5))), cavities,
      ringHoles, treeHoles, throat,
    });
  },
  star, apply, span1, holonomy, sections,
});
