'use strict';
const { kit, L, palette: P } = window.TRV;
const { sigma, ink, cyan, magenta, amber } = P;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const { add, scale, slerp, unit, dot, cross } = kit.v3;
const minus = '−';
const signed = x => (x > 0 ? '+' : x < 0 ? minus : '') + (Number.isInteger(x) ? Math.abs(x) : Math.abs(x).toFixed(1));
const vector = row => '[' + row.map(signed).join(', ') + ']';

// ---------- the 6–12–8 sphere and its ℤ¹² chains ----------
// The pole order fixes the orientation: every arc runs from the earlier pole to the later one.
const AXES = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] };
const POLES = ['+Z', '+X', '+Y', '-Z', '-X', '-Y'];
const poleVec = name => scale(AXES[name[1]], name[0] === '+' ? 1 : -1);
const poleName = (axis, s) => (s > 0 ? '+' : '-') + axis;
const rank = name => POLES.indexOf(name);
// XY 0–3, YZ 4–7, XZ 8–11. Each plane runs (++), (−+), (−−), (+−).
const QUADRANTS = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
const ARCS = [['X', 'Y'], ['Y', 'Z'], ['X', 'Z']].flatMap(([u, v]) => QUADRANTS.map(([a, b]) => {
  const p = poleName(u, a), q = poleName(v, b);
  return rank(p) < rank(q) ? [p, q] : [q, p];
}));
const arcIndex = (p, q) => ARCS.findIndex(([a, b]) => (a === p && b === q) || (a === q && b === p));
function edge(p, q) {
  const row = Array(12).fill(0), i = arcIndex(p, q);
  row[i] = ARCS[i][0] === p ? 1 : -1;
  return row;
}
const sum = (a, b, k = 1) => a.map((x, i) => x + k * b[i]);
// Octant i has the sign of X in bit 0, Y in bit 1 and Z in bit 2. Octant 7 is (+,+,+).
const CELLS = indices(8).map(i => [poleName('X', i & 1 ? 1 : -1), poleName('Y', i & 2 ? 1 : -1), poleName('Z', i & 4 ? 1 : -1)]);
const THROAT = 7;
// ∂[v₀, v₁, v₂] = [v₁, v₂] − [v₀, v₂] + [v₀, v₁], times the sign that turns the simplex outward.
function cellChain(cell) {
  const [a, b, c] = [...cell].sort((p, q) => rank(p) - rank(q));
  const outward = Math.sign(dot(poleVec(a), cross(poleVec(b), poleVec(c))));
  return sum(sum(edge(b, c), edge(a, c), -1), edge(a, b)).map(x => outward * x + 0);
}
const CHAINS = CELLS.map(cellChain);
const BULK = [0, 1, 2, 4, 3, 5, 6];
const zero = () => Array(12).fill(0);
function bulk(lambda) {
  const whole = Math.min(7, Math.floor(lambda)), part = lambda - whole;
  let row = zero();
  for (let k = 0; k < whole; k++) row = sum(row, CHAINS[BULK[k]]);
  if (whole < 7 && part > 0) row = sum(row, CHAINS[BULK[whole]], part);
  const terms = 3 * whole;
  const abs = BULK.slice(0, whole).reduce((r, c) => sum(r, CHAINS[c]), zero()).reduce((s, x) => s + Math.abs(x), 0);
  return { row: row.map(x => Math.round(x * 1e9) / 1e9 + 0), whole, part, terms, cancelled: terms - abs };
}
const throat = () => CHAINS[THROAT].map(x => -x + 0);
const sphereBoundary = () => CHAINS.reduce((r, c) => sum(r, c), zero());

// ---------- inclusion–exclusion and the complement ----------
const choose = (n, k) => indices(k).reduce((r, i) => r * (n - i) / (i + 1), 1);
// Numerators over 2^d of the partial sums by subset size.
function inclusion(d) {
  const partial = [0];
  for (let j = 1; j <= d; j++) partial.push(partial[j - 1] + (-1) ** (j + 1) * choose(d, j) * 2 ** (d - j));
  return { d, terms: 2 ** d - 1, denominator: 2 ** d, partial, complement: 2 ** d - 1 };
}

// ---------- ChairTile64 and the five-prime ring ----------
const SERIAL = indices(64).filter(w => w !== 42);
const FULL = (1n << 64n) - 1n;
function mask(t, backward) {
  if (backward) return t > 0 ? FULL ^ (1n << 42n) : 0n;
  return SERIAL.slice(0, t).reduce((m, w) => m | (1n << BigInt(w)), 0n);
}
const hex = m => '0x' + m.toString(16).toUpperCase().padStart(16, '0');
const popcount = m => m.toString(2).split('').filter(c => c === '1').length;
const PRIMES = [2, 3, 5, 7, 13];
const RING = PRIMES.reduce((a, p) => a * p, 1);
const TOTIENT = PRIMES.reduce((a, p) => a * (p - 1), 1);
const SUBSETS = indices(31).map(m => PRIMES.filter((_, i) => (m + 1) >> i & 1))
  .sort((a, b) => a.length - b.length);
const euler = (() => {
  let s = 0;
  const partial = SUBSETS.map(ps => (s += (-1) ** (ps.length + 1) * RING / ps.reduce((a, p) => a * p, 1)));
  return { partial, total: s, product: RING - TOTIENT };
})();

// ---------- 3-SAT clauses as Chair7 punctures ----------
const clause = (base, forbid) => ({ base, forbid });
const satisfies = (w, c) => ((w >> c.base) & 7) !== c.forbid;
const FAMILIES = {
  disjoint: [clause(0, 7), clause(3, 7)],
  frustrated: indices(8).map(p => clause(0, p)),
};
const PINS = [0, 1, 3, 4, 5, 6, 7].map(p => clause(0, p)).concat([0, 1, 2, 3, 4, 6, 7].map(p => clause(3, p)));
const survivors = (list, k) => indices(64).filter(w => list.slice(0, k).every(c => satisfies(w, c)));
const passes = (w, k) => PINS.slice(0, k).filter(c => satisfies(w, c)).length;
const bin6 = w => w.toString(2).padStart(6, '0') + '₂';
const lanes = w => [w & 3, (w >> 2) & 3, (w >> 4) & 3];

const [ARC, STOKES, TICKS, SAT, PIN] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [ARC]: {
    stop: 'dim', still: 90, max: 90, rate: 30, view: [-0.9, 0.5],
    param: ['路程进度', 'Progress'], plot: ['容斥部分和 · 补集', 'Partial sums · complement'],
    title: ['XY 大圆 · 卦限 (+,+,+)', 'XY great circle · octant (+,+,+)'],
    caption: ['青色走 +270°，品红走 −90°，两条路都停在 −Y。', 'Cyan turns +270° and magenta −90°. Both stop at −Y.'],
    note: ['推进到底，再改 d，比较容斥项数与一步补集。', 'Advance to the end, then change d and compare the terms with one complement.'],
    legend: [['cy', '+270°', '+270°'], ['mg', '−90° · 1/8', '−90° · 1/8'], ['am', '当前位置', 'Position']],
    draw: arcScene,
  },
  [STOKES]: {
    stop: 'mode', still: 70, max: 70, rate: 14, view: [-2.1, 0.5],
    param: ['加入卦限 λ', 'Cells λ'], plot: ['十二段弧的系数', 'Coefficients on twelve arcs'],
    title: ['ℤ¹² 链 · 6–12–8 球面', 'ℤ¹² chains · 6–12–8 sphere'],
    caption: ['正系数是青色，负系数是品红。内壁弧两次出现后相消。', 'Positive coefficients are cyan and negative ones magenta. Interior arcs cancel after their second use.'],
    note: ['一块块加入七个卦限，看 21 项怎样只剩喉口三段弧。', 'Add the seven cells one by one. Watch 21 terms shrink to three collar arcs.'],
    legend: [['cy', '+1', '+1'], ['mg', '−1', '−1'], ['am', '当前卦限', 'Current cell']],
    draw: stokesScene,
  },
  [TICKS]: {
    stop: 'mode', still: 63, max: 63, rate: 12, view: [-0.64, 0.42],
    param: ['拍数 t', 'Tick t'], plot: ['31 项容斥 · 欧拉积', '31 terms · Euler product'],
    title: ['ChairTile64 · 跳过 42', 'ChairTile64 · skip 42'],
    caption: ['青色格已置位，品红格 42 始终空着。', 'Cyan cells are set. Magenta cell 42 stays clear.'],
    note: ['正向逐拍置位要 63 拍，切换到反向补集只要 1 拍。', 'Forward ticks need 63 steps. The backward complement needs one.'],
    legend: [['cy', '置 1', 'Set'], ['mg', '42', '42'], ['am', '当前一拍', 'Current tick']],
    draw: tickScene,
  },
  [SAT]: {
    stop: 'family', still: 2, max: 2, rate: 1.4, view: [-0.64, 0.42],
    param: ['子句数 k', 'Clauses k'], plot: ['朴素估计与精确计数', 'Naive estimate and exact count'],
    title: ['64 个状态 · 3-SAT 子句', '64 states · 3-SAT clauses'],
    caption: ['青色状态满足全部子句，品红是最新子句禁掉的 8 态。', 'Cyan states satisfy every clause. Magenta marks the 8 states forbidden by the latest clause.'],
    note: ['先看不相交的两条，再换成共轴的八条。', 'Start with two disjoint clauses, then switch to eight on shared axes.'],
    legend: [['cy', '满足', 'Satisfied'], ['mg', '最新子句禁掉的 8 态', 'Excluded by latest clause'], ['vi', '已刺掉', 'Removed']],
    draw: satScene,
  },
  [PIN]: {
    stop: 'witness', still: 14, max: 14, rate: 2.5, view: [-0.64, 0.42],
    param: ['子句数 k', 'Clauses k'], plot: ['幸存状态 · 候选通过数', 'Survivors · checks passed'],
    title: ['14 条子句 · 见证 42', '14 clauses · witness 42'],
    caption: ['青色是仍满足前 k 条子句的状态。琥珀色是候选。', 'Cyan states still satisfy the first k clauses. Amber marks the candidate.'],
    note: ['加满 14 条只剩 42。再选 21，看哪两条检查不过。', 'All 14 clauses leave 42 alone. Choose 21 and see which two checks fail.'],
    legend: [['cy', '幸存', 'Survivor'], ['vi', '已刺掉', 'Removed'], ['am', '候选', 'Candidate']],
    draw: pinScene,
  },
};
let card = ARC, n = presets[ARC].still, backward = false, d = 3, family = 'disjoint', candidate = 42;
const param = () => L(...presets[card].param);
function value(i) {
  if (card === ARC) return backward ? minus + i + '°' : '+' + 3 * i + '°';
  if (card === STOKES) return 'λ = ' + (i / 10).toFixed(1);
  if (card === TICKS) return 't = ' + i;
  return 'k = ' + i;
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
  if (card === ARC) {
    const ie = inclusion(d), turn = backward ? minus + n + '°' : '+' + 3 * n + '°';
    const done = n === 90, reached = done ? '−Y' : L('途中', 'en route');
    const frac = ie.complement + '/' + ie.denominator;
    readouts(turn + ' → ' + reached + ' · ' + ie.terms + ' ' + L('项', 'terms') + ' → ' + frac, [
      [L('转角', 'Turn'), turn],
      [L('四分弧数', 'Quarter-arcs'), backward ? '1' : '3'],
      [L('容斥项数', 'Inclusion–exclusion terms'), ie.terms + ' = 2^' + d + ' − 1'],
      [L('容斥求和', 'Sum of the terms'), ie.partial[d] + '/' + ie.denominator],
      [L('补集一步', 'One complement step'), '1 − 1/' + ie.denominator + ' = ' + frac],
      [L('穿孔卦限', 'Punctured octant'), '(+,+,+) · 1/8']],
    L('两条路相差 360°，终点相同。补集只看一个卦限，容斥要遍历全部非空子集。',
      'The two turns differ by 360° and end at the same point. The complement looks at one octant; inclusion–exclusion visits every nonempty subset.'),
    'd = ' + d);
  } else if (card === STOKES) {
    const b = backward ? { row: n ? throat().map(x => x * Math.min(1, n / 10)) : zero(), whole: 1, terms: 3, cancelled: 0 } : bulk(n / 10);
    const row = b.row.map(x => Math.round(x * 10) / 10 + 0);
    const live = row.filter(x => x).length;
    readouts((backward ? '−∂Δ₊₊₊ = ' : 'Σ ∂cᵢ = ') + vector(row), [
      ['Σ ∂cᵢ', vector(row)],
      [backward ? L('反向一步', 'Backward step') : L('已加入卦限', 'Cells added'), backward ? '1' : (n / 10).toFixed(1) + ' / 7'],
      [L('有向弧项', 'Directed arc terms'), b.terms],
      [L('符号相消', 'Signed cancellations'), b.cancelled],
      [L('非零弧', 'Nonzero arcs'), live],
      ['∂S² = Σ₈ ∂cᵢ', vector(sphereBoundary())]],
    backward ? L('反向只取 (+,+,+) 的边界再变号，三项，无相消。', 'Backward takes the boundary of (+,+,+) and negates it: three terms, no cancellation.')
      : L('每段内壁弧被相邻两块以相反方向使用，加入第二块时系数归零。', 'Two neighbouring cells use each interior arc in opposite directions, so its coefficient returns to zero with the second cell.'),
    live + ' / 12');
  } else if (card === TICKS) {
    const m = mask(n, backward), ticks = backward ? Math.min(n, 1) : n;
    readouts(hex(m) + ' · ' + ticks + ' ' + L('拍', ticks === 1 ? 'tick' : 'ticks'), [
      [L('掩码', 'Mask'), hex(m)],
      [L('用去拍数', 'Ticks used'), ticks],
      [L('置位数', 'Bits set'), popcount(m)],
      [L('第 42 位', 'Bit 42'), Number((m >> 42n) & 1n)],
      ['2730 = 0xAAA', PRIMES.join(' · ')],
      [L('31 项容斥', '31-term inclusion–exclusion'), euler.total],
      [L('欧拉积一项', 'One Euler-product term'), RING + ' − ' + TOTIENT + ' = ' + euler.product]],
    L('反向一次异或给出正向 63 拍的同一个掩码。2730 的五素数环上，容斥 31 项与欧拉积一项都得 2154。',
      'One backward XOR gives the mask of 63 forward ticks. On the five-prime ring of 2730, 31 inclusion–exclusion terms and one Euler-product term both give 2154.'),
    'φ(2730) = ' + TOTIENT);
  } else if (card === SAT) {
    const list = FAMILIES[family], exact = survivors(list, n).length, naive = 64 * (7 / 8) ** n;
    const shown = backward ? exact + '/64' : (naive / 64 * 100).toFixed(2) + '%';
    const rows = [
      [L('满足状态', 'Satisfying states'), exact + ' / 64'],
      [L('子句数', 'Clauses'), n + ' / ' + list.length],
      [L('朴素估计 (7/8)ᵏ', 'Naive (7/8)ᵏ'), (naive / 64 * 100).toFixed(2) + '%'],
      [L('精确比例', 'Exact share'), (exact / 64 * 100).toFixed(2) + '%']];
    if (family === 'disjoint') rows.push(['49 × 64 = 56 × 56', 49 * 64 + ' = ' + 56 * 56]);
    else rows.push([L('共用变量', 'Shared variables'), '{0, 1, 2}']);
    // The latest clause always forbids 8 states; only those still alive count as a new drop.
    const prev = n ? survivors(list, n - 1).length : exact, drop = prev - exact;
    const latest = n ? L('最新子句禁掉 8 态，幸存数只少 ' + prev + ' − ' + exact + ' = ' + drop + (drop < 8 ? '，其余 ' + (8 - drop) + ' 态已被前面的子句刺掉。' : '。'),
      'The latest clause forbids 8 states, and the survivors drop by ' + prev + ' − ' + exact + ' = ' + drop + (drop < 8 ? '. The other ' + (8 - drop) + ' were already removed by earlier clauses.' : '.')) : '';
    readouts((backward ? L('精确 ', 'Exact ') : L('朴素 ', 'Naive ')) + shown + ' · ' + exact + '/64', rows,
      (family === 'disjoint' ? L('两条子句不共用变量，比例相乘：7/8 × 7/8 = 49/64。', 'The two clauses share no variable, so the shares multiply: 7/8 × 7/8 = 49/64. ')
        : L('八条子句共用 {0, 1, 2}，各禁掉一个图样，合起来一个不剩。', 'Eight clauses share {0, 1, 2} and each forbids one pattern, so together they remove everything. ')) + latest,
    family === 'disjoint' ? '49/64' : '0/64');
  } else {
    const live = survivors(PINS, n), ok = passes(candidate, n);
    const line = backward ? 'w = ' + candidate + ' · ' + ok + '/' + n + ' ' + L('项检查通过', 'checks passed')
      : live.length + '/64 ' + L('幸存', 'left') + (live.length === 1 ? ' · w* = ' + live[0] : '');
    readouts(line, [
      [L('幸存状态', 'Surviving states'), live.length + ' / 64'],
      [L('子句数', 'Clauses'), n + ' / 14'],
      [L('候选', 'Candidate') + ' w', candidate + ' = ' + bin6(candidate)],
      [L('通过检查', 'Checks passed'), ok + ' / ' + n],
      ['1 ≪ w', hex(1n << BigInt(candidate))],
      ['w*', '42 = 2 + 8 × 5']],
    backward ? L('反向只检查候选：每条子句看三个比特。', 'Backward checks only the candidate: each clause reads three bits.')
      : L('正向逐条刺掉状态，直到只剩一个。', 'Forward removes states clause by clause until one is left.'),
    live.length + ' / 64');
  }
}

// Fit in the space between the HUD bands. Pan only when zoom would push
// the draggable selection under a caption or outside the viewport.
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
function blocks(cells, at) {
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [p, r, color] of cells) {
    const base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(add(p, scale(c, r))));
    for (const f of faces) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  if (cells.length) sc.poly('cells', mesh, { colors, edges: false });
}
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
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

// ---------- scenes ----------
// Points spread over a sphere of radius 1.1: their projected extent is the silhouette at every view.
const sphereBox = indices(240).map(i => {
  const z = 1 - (2 * i + 1) / 240, r = Math.sqrt(1 - z * z), a = i * Math.PI * (3 - Math.sqrt(5));
  return scale([r * Math.cos(a), r * Math.sin(a), z], 1.1);
});
function sphereCells(at, style) {
  CELLS.forEach((cell, i) => {
    const s = style(i);
    if (!s) return;
    const [a, b, c] = cell.map(poleVec);
    sc.surface('cell' + i, (u, v) => at(slerp(slerp(a, b, u), c, v)), {
      nu: 16, nv: 16, color: s.color, alpha: s.alpha,
      grid: { every: [4, 4], color: ink, alpha: 0.14 },
    });
  });
}
const arcPoints = (i, r = 1.012) => {
  const [p, q] = ARCS[i].map(poleVec);
  return samples(32, t => scale(slerp(p, q, t), r));
};
function poles(at) {
  POLES.forEach(name => sc.bead(at(scale(poleVec(name), 1.01)), { key: 'pole' + name, color: P.violet, r: 4, glow: 0.1 }));
}
const circle = angle => [Math.cos(angle * Math.PI / 180), Math.sin(angle * Math.PI / 180), 0];

function arcScene() {
  const angle = backward ? -n : 3 * n;
  const anchor = scale(circle(angle), 1.06);
  const at = fit(sphereBox, 10, anchor);
  sphereCells(at, i => i === THROAT ? { color: magenta, alpha: 0.85 } : { color: P.violet, alpha: 1 });
  ARCS.forEach((_, i) => sc.line(arcPoints(i).map(at), { color: ink, width: 1, alpha: 0.4 }));
  for (const [key, end, color, active] of [['fwd', 270, cyan, !backward], ['bwd', -90, magenta, backward]]) {
    const path = samples(72, t => at(scale(circle(end * t), 1.06)));
    sc.tube(key, path, { color, width: active ? 4 : 3, alpha: active ? 0.55 : 0.3 });
    const done = active ? angle / end : 0;
    if (done > 0) sc.tube(key + '-done', samples(48, t => at(scale(circle(end * done * t), 1.06))), { color, width: 8 });
  }
  poles(at);
  label('throat', at(scale(unit([1, 1, 1]), 1)), '1/8', 1, 0.12, magenta, 'c-mg');
  label('end', at(scale(circle(-90), 1.06)), '−Y', -1, 0.88, sigma, '');
  return at(anchor);
}

function stokesScene() {
  const lambda = n / 10, whole = Math.min(7, Math.floor(lambda));
  const row = backward ? (n ? throat().map(x => x * Math.min(1, lambda)) : zero()) : bulk(lambda).row;
  const current = backward ? THROAT : BULK[Math.min(6, whole)];
  const [a, b, c] = CELLS[current].map(poleVec);
  const anchor = scale(unit(add(add(a, b), c)), 1.02);
  const at = fit(sphereBox, 10, anchor);
  const order = BULK.indexOf.bind(BULK);
  sphereCells(at, i => {
    if (i === THROAT) return { color: magenta, alpha: backward ? 0.9 : 0.4 };
    if (backward) return { color: P.faint, alpha: 1 };
    return order(i) < whole ? { color: P.violet, alpha: 1 } : order(i) === whole && lambda > whole ? { color: P.violet, alpha: 0.6 } : { color: P.faint, alpha: 1 };
  });
  ARCS.forEach((arc, i) => {
    const k = row[i], pts = arcPoints(i, 1.018).map(at);
    if (Math.abs(k) < 1e-9) {
      sc.line(pts, { color: P.dim, width: 1.4, alpha: 0.7 });
      return;
    }
    const color = k > 0 ? cyan : magenta;
    sc.tube('arc' + i, pts, { color, width: 3 + 5 * Math.abs(k) });
    const [from, to] = k > 0 ? [pts[13], pts[19]] : [pts[19], pts[13]];
    sc.arrow(from, to, { color, width: 2.5, headSize: 12 });
  });
  poles(at);
  label('throat', at(scale(unit([1, 1, 1]), 1)), 'Δ₊₊₊', 1, 0.12, magenta, 'c-mg');
  return at(anchor);
}

const lattice = indices(64).map(w => lanes(w).map(q => q - 1.5));
const cubeBox = corners.map(c => scale(c, 1.74));
function tickScene() {
  const m = mask(n, backward);
  const head = backward ? 42 : SERIAL[Math.max(0, Math.min(62, n - 1))];
  const at = fit(cubeBox, 12, lattice[head]);
  blocks(lattice.map((p, w) => w === 42 ? [p, 0.24, magenta]
    : (m >> BigInt(w)) & 1n ? [p, 0.23, cyan] : [p, 0.16, P.violet]), at);
  for (let w = 0; w < 63; w++) if (!backward && w < n - 1 && w !== 41) {
    sc.line([at(lattice[SERIAL[w]]), at(lattice[SERIAL[w + 1]])], { color: cyan, width: 1, alpha: 0.35 });
  }
  label('throat', at(lattice[42]), '42 = (2, 2, 2)₄', 1, 0.12, magenta, 'c-mg');
  label('ticks', at(lattice[head]), (backward ? Math.min(n, 1) : n) + ' / 63', -1, 0.88, sigma, '');
  return at(lattice[head]);
}
// A state that the clause removes, away from the lattice edge.
const representative = c => c.base ? 2 + 8 * c.forbid : c.forbid + 40;
function satScene() {
  const list = FAMILIES[family], live = survivors(list, n);
  const latest = n ? list[n - 1] : null;
  const anchor = lattice[latest ? representative(latest) : 42];
  const at = fit(cubeBox, 12, anchor);
  blocks(lattice.map((p, w) => live.includes(w) ? [p, 0.23, cyan]
    : latest && !satisfies(w, latest) ? [p, 0.2, magenta] : [p, 0.15, P.violet]), at);
  label('count', at(anchor), live.length + ' / 64', 1, 0.12, cyan, 'c-cy');
  return at(anchor);
}
function pinScene() {
  const live = survivors(PINS, n), anchor = lattice[candidate];
  const at = fit(cubeBox, 12, anchor);
  blocks(lattice.map((p, w) => live.includes(w) ? [p, 0.23, cyan] : [p, 0.15, P.violet]), at);
  if (passes(candidate, n) < n) sc.ring(front(at(anchor), 2), { key: 'fail', color: magenta, r: 22 });
  if (live.length === 1) label('witness', at(lattice[live[0]]), 'w* = ' + live[0], 1, 0.12, cyan, 'c-cy');
  label('checks', at(anchor), passes(candidate, n) + ' / ' + n, -1, 0.88, sigma, '');
  return at(anchor);
}

function trend() {
  if (!$('trend').clientWidth) return;
  if (card === ARC) {
    const ie = inclusion(d), ys = ie.partial.map(x => x / ie.denominator);
    const lo = Math.min(0, ...ys), hi = Math.max(1, ...ys);
    const g = kit.plot($('trend'), { x: [0, d], y: [lo, hi], pad: [14, 14, 8, 8] });
    g.line([[0, ie.complement / ie.denominator], [d, ie.complement / ie.denominator]], magenta, { width: 2 });
    g.line(ys.map((y, j) => [j, y]), P.violet, { width: 2 });
    ys.forEach((y, j) => g.dot(j, y, j === d ? amber : cyan, j === d ? 6 : 3));
    return;
  }
  if (card === STOKES) {
    const row = backward ? throat() : bulk(n / 10).row;
    const g = kit.plot($('trend'), { x: [0, 12], y: [-1.1, 1.1], pad: [6, 6, 6, 6] });
    row.forEach((v, i) => {
      g.rect(i + 0.08, -1, i + 0.92, 1, P.violet, { alpha: 0.18 });
      if (v) g.rect(i + 0.08, 0, i + 0.92, v, v > 0 ? cyan : magenta, { alpha: 0.6 });
    });
    return;
  }
  if (card === TICKS) {
    const ys = euler.partial;
    const g = kit.plot($('trend'), { x: [0, ys.length], y: [0, Math.max(...ys)], pad: [14, 14, 8, 8] });
    g.line([[0, euler.product], [ys.length, euler.product]], magenta, { width: 2 });
    g.line(ys.map((y, j) => [j + 1, y]), P.violet, { width: 2 });
    ys.forEach((y, j) => g.dot(j + 1, y, j === ys.length - 1 ? amber : cyan, j === ys.length - 1 ? 6 : 3));
    return;
  }
  const max = presets[card].max;
  const exact = indices(max + 1).map(k => card === SAT ? survivors(FAMILIES[family], k).length : survivors(PINS, k).length);
  const other = indices(max + 1).map(k => card === SAT ? 64 * (7 / 8) ** k : passes(candidate, k));
  const g = kit.plot($('trend'), { x: [0, max], y: [0, 64], pad: [14, 14, 8, 8] });
  g.line(other.map((y, k) => [k, y]), magenta, { width: 2 });
  g.line(exact.map((y, k) => [k, y]), P.violet, { width: 2 });
  exact.forEach((y, k) => g.dot(k, y, k === n ? amber : cyan, k === n ? 6 : 3));
}

function selected(button) {
  const data = button.dataset;
  if (data.mode) return (data.mode === 'backward') === backward;
  if (data.dim) return +data.dim === d;
  if (data.family) return data.family === family;
  return +data.witness === candidate;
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
  if (card === PIN) $('candidate').value = candidate;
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
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint, wheel: false });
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
  $('counts').textContent = '−∂Δ₊₊₊ = ' + vector(throat()) + ' · 21 − 18 = 3 · ' + hex(mask(1, true)) +
    ' · 2730 − 576 = 2154 · 49/64 · 0/64 · w* = 42';
  update();
}
function reset() {
  sc.view([...presets[card].view, 1], 0);
}
function setMax(max) {
  clock.setMax(max, true);
  $('slider').max = $('tick').max = max;
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(Object.entries(presets).map(([key, p]) => [key, p.note])),
  onPick(id) {
    clock.pause();
    card = id;
    const p = presets[id];
    for (const group of stops.children) group.hidden = group.dataset.compare !== 'mode' && p.stop !== group.dataset.compare;
    backward = false;
    d = 3;
    family = 'disjoint';
    candidate = 42;
    $('candidateBox').hidden = id !== PIN;
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    n = play ? 0 : p.still;
    clock.rate = p.rate;
    setMax(p.max);
    clock.set(n, true);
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
  if (data.mode) backward = data.mode === 'backward';
  else if (data.dim) d = +data.dim;
  else if (data.family) {
    family = data.family;
    setMax(FAMILIES[family].length);
    n = FAMILIES[family].length;
  } else if (data.witness) candidate = +data.witness;
  clock.set(n, true);
  update();
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = reset;
$('tick').oninput = e => seek(+e.target.value);
$('slider').oninput = e => seek(+e.target.value);
$('candidate').oninput = () => {
  const input = $('candidate');
  clock.pause();
  if (!input.value || !input.validity.valid) return;
  candidate = +input.value;
  update();
};
$('candidate').onblur = update;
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
const release = () => { drag = null; };
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, release);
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
cards.pick(cards.initial(ARC));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.DUALITY_DEBUG = Object.freeze({
  get state() { return { card, n, backward, d, family, candidate, t: clock.t, playing: clock.playing }; },
  get audit() {
    return structuredClone({ poles: POLES, arcs: ARCS, cells: CELLS, chains: CHAINS, bulkOrder: BULK, serial: SERIAL,
      euler, primes: PRIMES, families: FAMILIES, pins: PINS });
  },
  bulk, throat, sphereBoundary, inclusion, survivors, passes, satisfies,
  mask: (t, back) => hex(mask(t, back)),
});
