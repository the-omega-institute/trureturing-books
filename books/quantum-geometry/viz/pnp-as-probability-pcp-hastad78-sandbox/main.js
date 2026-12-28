'use strict';
const { kit, L, palette: P } = window.TRV;
const { sigma, cyan, magenta, amber } = P;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const words = indices(64);
const bit = (w, i) => (w >> i) & 1;
const lanes = w => [w & 3, (w >> 2) & 3, (w >> 4) & 3];
const bits = (w, n = 6) => w.toString(2).padStart(n, '0');

// Blind sampling reads a fixed stride and never sees the event itself.
const probes = indices(8).map(k => (9 * k + 3) % 64);
const events = [[], [42], [21, 42]];
// Self-reduction (38.63.2) fixes the low bits: w ≡ r (mod 2^k). Each step
// asks one question, about the 1-branch r + 2^(k−1). If the event keeps
// positive probability there, take it; otherwise the 0-branch r must hold it.
const lowBits = (w, depth) => w & ((1 << depth) - 1);
function descend(event) {
  const inside = (residue, depth) => event.filter(w => lowBits(w, depth) === residue).length;
  const path = [{ residue: 0, depth: 0, size: 64, count: event.length }];
  if (!event.length) return path;
  for (let depth = 1; depth <= 6; depth++) {
    const keep = path[depth - 1].residue, one = keep + (1 << (depth - 1));
    const residue = inside(one, depth) ? one : keep;
    path.push({ residue, depth, size: 64 >> depth, count: inside(residue, depth) });
  }
  return path;
}
const inBox = (w, { residue, depth }) => lowBits(w, depth) === residue;

// A constraint [i, j, s] asks for bᵢ ⊕ bⱼ = s. The two loops agree on
// every constraint except the last one.
function cycle(length, frustrated) {
  const chain = indices(length - 1).map(i => [i, i + 1, 1]);
  return [...chain, [length - 1, 0, (length - 1 + Number(frustrated)) % 2]];
}
const holds = (w, [i, j, s]) => (bit(w, i) ^ bit(w, j)) === s;
const joint = constraints => words.filter(w => constraints.every(c => holds(w, c)));
const parity = [true, false].map(frustrated => cycle(3, frustrated));
const pairs = [[0, 1], [1, 2], [2, 0]];
const orders = pairs.map(([i, j]) => [i, j, 3 - i - j]);

// Each clause forbids one pattern on three variables, so it keeps the
// seven other octants of a 2 × 2 × 2 block. Rows are [variables, pattern].
const low = [0, 1, 2];
const patterns = indices(8).map(p => [low, [bit(p, 0), bit(p, 1), bit(p, 2)]]);
const formulas = [patterns, [...patterns.filter((_, p) => p !== 2), [[3, 4, 5], [0, 0, 0]]]];
const forbids = ([vars, pattern], w) => vars.every((v, i) => bit(w, v) === pattern[i]);
const scores = formulas.map(f => words.map(w => f.filter(c => !forbids(c, w)).length));
const totals = scores.map(row => row.reduce((a, x) => a + x));
const survivors = formulas.map(f => indices(9).map(k => words.filter(w => !f.slice(0, k).some(c => forbids(c, w)))));
const window8 = 8; // ε = 1/8 of the 64 assignments
const verdicts = count => ({ low: Math.max(0, count - window8), high: Math.min(64, count + window8),
  separated: count > window8, np: count > 0, conp: count === 0, sharp: count });

const [BLIND, PARITY, PEAK, FIBER, LOOP] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [BLIND]: {
    stop: 'blind', mode: 1, from: 0, still: 8, max: 8, rate: 1.4, view: [-0.52, 0.36],
    param: ['已问次数 t', 'Questions asked t'], plot: ['余数类条件概率与探点', 'Residue-class odds and probes'],
    title: ['盲抽 · 自归约', 'Blind probes · self-reduction'],
    caption: ['一边固定步长取点，另一边每问一次留下一半。', 'One cube is probed at a fixed stride. The other keeps one half per question.'],
    note: ['比较 ∅ 与 {42}。盲抽都报 0/8，正性却在六步内锁住 42。', 'Compare ∅ with {42}. Blind probes report 0/8 for both, while positivity locks 42 in six steps.'],
    legend: [['mg', '落空的探点', 'Missed probe'], ['cy', '仍在盒内', 'Still in the box'], ['am', '当前', 'Current']],
    draw: blindScene,
  },
  [PARITY]: {
    stop: 'parity', mode: 0, from: 1, still: 2, max: 2, rate: 0.55, view: [-0.5, 0.36],
    param: ['联合阶数 d', 'Joint order d'], plot: ['一阶、二阶、三阶 / 64', 'Orders one, two, three / 64'],
    title: ['伪分布 · 三条奇偶约束', 'Pseudo-distribution · three parities'],
    caption: ['两边的一阶和二阶概率完全相同，第三条约束才把它们分开。', 'Orders one and two agree on both sides. Only the third constraint separates them.'],
    note: ['把 d 从 1 推到 3，再换一条起始约束。两两总是 16，三者是 0 与 16。', 'Move d from 1 to 3, then start from another constraint. Pairs always give 16, triples 0 and 16.'],
    legend: [['cy', '满足前 d 条', 'Meets the first d'], ['mg', '刚被第 d 条排除', 'Removed by the d-th'], ['am', '当前阶数', 'Current order']],
    draw: parityScene,
  },
  [PEAK]: {
    stop: 'peak', mode: 1, from: 0, still: 42, max: 63, rate: 14, view: [-0.62, 0.62],
    param: ['赋值 w', 'Assignment w'], plot: ['每个赋值满足的子句数', 'Clauses met by each assignment'],
    title: ['子句地形 · 7/8 海平面', 'Clause terrain · sea level 7/8'],
    caption: ['柱高是八个子句中满足的条数，青色水面在 7/8。', 'Height counts the clauses met out of eight. The cyan water sits at 7/8.'],
    note: ['切换两个公式。总和都是 448/512，只有可满足的一侧露出 8/8 的峰。', 'Switch formulas. Both total 448/512, but only the satisfiable one rises to 8/8.'],
    legend: [['cy', '海平面与满分', 'Sea level, full marks'], ['mg', '低于海平面与缺口', 'Below the sea, shortfall'], ['am', '当前赋值', 'Current']],
    draw: peakScene,
  },
  [FIBER]: {
    stop: 'fiber', mode: 1, from: 0, still: 8, max: 8, rate: 1.4, view: [-0.32, 0.27],
    param: ['已加子句 k', 'Clauses added k'], plot: ['剩余赋值 |E|', 'Assignments left |E|'],
    title: ['四种问法 · 同一个 |E|', 'Four questions · one count |E|'],
    caption: ['四根柱里的青色格子数相同，框线标出各类所问的门槛。', 'Every tower holds the same cyan cells. Outlines mark the threshold each class asks about.'],
    note: ['加满八条，再切换公式。抽样窗口都碰到 0，精确计数却是 0 与 7。', 'Add all eight clauses, then switch formulas. Both windows touch 0, but the exact counts are 0 and 7.'],
    legend: [['cy', '剩余赋值', 'Remaining'], ['mg', '±ε 窗口与否定', '±ε window, answer no'], ['am', '当前计数', 'Current count']],
    draw: fiberScene,
  },
  [LOOP]: {
    stop: 'loop', mode: 3, from: 1, still: 5, max: 5, rate: 0.9, view: [-0.35, 0.62],
    param: ['窗口宽度 W', 'Window width W'], plot: ['窗口内联合概率 / 64', 'Window probability / 64'],
    title: ['局部窗口 · 闭环矛盾', 'Local window · loop contradiction'],
    caption: ['柱高表示 0 或 1。窗口没走完整圈时，两个环看起来一样。', 'Post height shows 0 or 1. Until the window closes the loop, the rings look alike.'],
    note: ['加宽窗口，再改变圈长 L。矛盾总在 W = L 时才出现。', 'Widen the window, then change the loop length L. The contradiction appears only at W = L.'],
    legend: [['cy', '窗口内相容', 'Consistent window'], ['mg', '合不拢', 'Cannot close'], ['am', '窗口前沿', 'Leading edge']],
    draw: loopScene,
  },
};
let card = BLIND, n = presets[BLIND].still, mode = 1;
const loopLength = () => mode + 3;
const over = (a, b) => a + '/' + b;
const set = row => row.length ? '{' + row.join(', ') + '}' : '∅';
const value = i => i + presets[card].from;
const param = () => L(...presets[card].param);
const yes = ok => ok ? L('是', 'yes') : L('否', 'no');
const relation = ([i, j, s]) => 'b' + '₀₁₂₃₄₅'[i] + (s ? ' ≠ ' : ' = ') + 'b' + '₀₁₂₃₄₅'[j];
function readouts(result, rows, insight, plot) {
  $('result').textContent = result;
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + data + '</dd></div>').join('');
  $('insight').textContent = insight;
  $('plotValue').textContent = plot;
}
// The state of card 1 after t questions to each side.
function blindState() {
  const event = events[mode], path = descend(event);
  const asked = probes.slice(0, n);
  return { event, path, asked, hits: asked.filter(w => event.includes(w)), box: path[Math.min(n, path.length - 1)] };
}
function parityState() {
  const order = orders[mode], d = n + 1;
  const sides = parity.map(constraints => {
    const used = order.slice(0, d).map(i => constraints[i]);
    const kept = joint(used), before = joint(used.slice(0, -1));
    return { constraints, used, kept, removed: before.filter(w => !kept.includes(w)),
      single: constraints.map(c => joint([c]).length),
      double: pairs.map(([i, j]) => joint([constraints[i], constraints[j]]).length), triple: joint(constraints).length };
  });
  return { order, d, sides };
}
function loopState() {
  const length = loopLength(), width = n + 1;
  return { length, width, sides: [true, false].map(frustrated => {
    const constraints = cycle(length, frustrated);
    return { constraints, counts: indices(length).map(i => joint(constraints.slice(0, i + 1)).length) };
  }) };
}
function describe() {
  $('title').textContent = L(...presets[card].title);
  if (card === BLIND) {
    const { event, path, asked, hits, box } = blindState();
    const found = box.depth === 6, answer = !event.length ? 'none' : found ? 'w* = ' + box.residue : '…';
    const given = box.depth ? 'w ≡ ' + box.residue + ' (mod ' + (1 << box.depth) + ')' : 'Ω₆₄';
    readouts(L('盲抽 ', 'Blind ') + over(hits.length, asked.length) + ' · P(E | ' + given + ') = ' + over(box.count, box.size) + ' → ' + answer, [
      [L('盲抽命中', 'Blind hits'), over(hits.length, asked.length)],
      [L('已取探点', 'Probes read'), asked.join(', ') || '—'],
      ['P(E)', over(event.length, 64)],
      [L('余数 r₀ … r_k · 盒内格数', 'Residues r₀ … r_k · cells in box'), path.slice(0, box.depth + 1).map(p => p.residue).join(', ') + (box.depth ? ' (' + bits(box.residue, box.depth) + '₂)' : '') + ' · ' + box.size],
      ['P(E | w ≡ r_k)', path.slice(0, box.depth + 1).map(p => over(p.count, p.size)).join(' → ')],
      [L('自归约输出', 'Self-reduction output'), answer]],
    event.length ? L('第 k 步固定低 k 位，先问 1 分支 w ≡ r + 2^(k−1) (mod 2^k) 上概率是否为正。为正就取它，否则 0 分支 w ≡ r 必为正，不必再问。', 'Step k fixes the low k bits. It first asks whether the 1-branch w ≡ r + 2^(k−1) (mod 2^k) keeps positive probability. If so it takes that branch; otherwise the 0-branch w ≡ r must be positive and needs no second question.') :
      L('根上的概率为 0，第一问就返回 none。八次盲抽却看不出它与 {42} 的区别。', 'The root probability is 0, so the first question returns none. Eight blind probes cannot tell this from {42}.'), 't = ' + n);
  } else if (card === PARITY) {
    const { d, sides: [a, b] } = parityState();
    const names = L('矛盾 / 相容', 'Frustrated / coherent');
    readouts(L('自 ', 'From ') + relation(a.used[0]) + ' · d = ' + d + ' · ' + over(a.kept.length, 64) + ' | ' + over(b.kept.length, 64), [
      ['P(' + L('前 d 条', 'first d') + ')', over(a.kept.length, 64) + ' · ' + over(b.kept.length, 64)],
      [L('一阶', 'Order 1') + ' · ' + names, a.single.join(', ') + ' / ' + b.single.join(', ')],
      [L('二阶', 'Order 2') + ' · ' + names, a.double.join(', ') + ' / ' + b.double.join(', ')],
      [L('三阶', 'Order 3') + ' · ' + names, a.triple + ' / ' + b.triple],
      [L('矛盾组', 'Frustrated'), a.used.map(relation).join(', ')],
      [L('相容组', 'Coherent'), b.used.map(relation).join(', ')]],
    d < 3 ? L('两边通过的格数相同：d = 1 时都是 32，d = 2 时都是 16（32/64 = 1/2，16/64 = 1/2 × 1/2）。到 d = 3 才分成 0 与 16。', 'Both sides pass the same number of cells: 32 at d = 1 and 16 at d = 2 (32/64 = 1/2, 16/64 = 1/2 × 1/2). Only at d = 3 do they split into 0 and 16.') :
      L('局部表完全相同，全局联合却是 0 与 16。相容的局部概率不保证有整体的解。', 'The local tables agree, yet the global joint is 0 against 16. Consistent local odds do not guarantee a global solution.'), over(a.kept.length, 64) + ' · ' + over(b.kept.length, 64));
  } else if (card === PEAK) {
    const row = scores[mode], score = row[n], best = Math.max(...row);
    const broken = formulas[mode].flatMap((c, i) => forbids(c, n) ? ['C' + (i + 1)] : []);
    const full = words.filter(w => row[w] === 8);
    readouts('w = ' + n + ' · ' + over(score, 8) + ' · Σ = ' + over(totals[mode], 512) + ' = 7/8 · max = ' + over(best, 8), [
      [L('当前得分', 'Score at w'), over(score, 8)], ['w = b₅b₄b₃b₂b₁b₀', n + ' = ' + bits(n)],
      [L('全体总分', 'Total score'), over(totals[mode], 512) + ' = 7/8'], [L('最高分', 'Best score'), over(best, 8)],
      [L('满分赋值', 'Full marks'), set(full)], [L('未满足的子句', 'Unmet clauses'), broken.join(', ') || '—']],
    mode ? L('平均仍是 7/8，42 却满足全部八条。平均数看不见峰顶。', 'The mean stays at 7/8, yet 42 meets all eight clauses. An average cannot see the peak.') :
      L('每个赋值都恰好违反一条，地形是平的，最高也只有 7/8。', 'Every assignment breaks exactly one clause. The terrain is flat and tops out at 7/8.'), over(totals[mode], 512) + ' = 7/8');
  } else if (card === FIBER) {
    const count = survivors[mode][n].length, v = verdicts(count);
    readouts('|E| = ' + count + ' · BPP [' + v.low + ', ' + v.high + ']/64 · NP ' + yes(v.np) + ' · co-NP ' + yes(v.conp), [
      ['#P · |E|', count], [L('抽样 p ± 1/8', 'Sampling p ± 1/8'), '[' + v.low + ', ' + v.high + '] / 64'],
      [L('窗口避开 0', 'Window clears 0'), yes(v.separated)], ['NP · P(E) > 0', yes(v.np)], ['co-NP · P(E) = 0', yes(v.conp)],
      ['64 − 8k · 64 − |∪C|', 64 - 8 * n + ' · ' + count]],
    count > 64 - 8 * n ? L('最后一个空腔与前面重叠七格。逐个相减得 0，容斥后剩 7。', 'The last cavity overlaps the earlier ones in seven cells. Plain subtraction gives 0, inclusion–exclusion leaves 7.') :
      L('到这一步各空腔互不相交，每条子句正好挖去八格。', 'So far the cavities are disjoint, and each clause removes exactly eight cells.'), 'k = ' + n);
  } else {
    const { length, width, sides: [a, b] } = loopState();
    const closed = width === length;
    readouts('W = ' + width + ' / L = ' + length + ' · ' + over(a.counts[n], 64) + ' | ' + over(b.counts[n], 64), [
      [L('矛盾环 · 相容环', 'Frustrated · coherent'), over(a.counts[n], 64) + ' · ' + over(b.counts[n], 64)],
      [L('窗口看到整圈', 'Window sees the loop'), yes(closed)],
      [L('矛盾环的最后一条', 'Frustrated last link'), relation(a.constraints[length - 1])],
      [L('相容环的最后一条', 'Coherent last link'), relation(b.constraints[length - 1])],
      [L('矛盾环逐宽度', 'Frustrated by width'), a.counts.join(', ')], [L('相容环逐宽度', 'Coherent by width'), b.counts.join(', ')]],
    closed ? L('走完整圈，奇偶性对不上，矛盾环的概率变为 0。', 'Around the whole loop the parity fails, and the frustrated probability drops to 0.') :
      L('窗口内的约束总能满足，概率每加宽一格减半。', 'The constraints inside the window can always be met. Each extra step halves the probability.'), 'W = ' + width);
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
// A cell is [center, half-width or half-widths, color].
function blocks(cells, at, key = 'cells') {
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [p, r, color] of cells) {
    const base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(add(p, c.map((x, i) => x * (r[i] ?? r)))));
    for (const f of faces) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  if (cells.length) sc.poly(key, mesh, { colors, edges: false });
}

const lattice = words.map(x => lanes(x).map(q => q - 1.5));
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
const tau = 2 * Math.PI;
const samples = (count, f) => indices(count + 1).map(i => f(i / count));
const portrait = () => sc.W < 0.95 * (band.bottom - band.top);
// Two bodies sit side by side on a wide stage and one above the other
// on a tall one.
const twin = (side, gap) => portrait() ? [0, 0, -side * gap] : [side * gap, 0, 0];
const vertex = (c, half) => c.map((x, i) => x * half[i]);
function frame(center, half, at, options) {
  const p = corners.map(c => at(add(center, vertex(c, half))));
  for (const i of indices(8)) for (const step of [1, 2, 4]) {
    if (!(i & step)) sc.line([p[i], p[i + step]], options);
  }
}
// Use opposite margins, or four evenly spaced slots for the towers,
// within the live HUD bounds. The tower rows alternate above and below.
function label(key, point, text, side, level, color, cls) {
  const span = band.bottom - band.top - 34;
  if (TRV.thumbMode || span < 0 || sc.cam.zoom > 1.05) return;
  // sc.tag updates its keyed DOM node in place and returns nothing.
  const tag = (x, y) => sc.tag(key, [x, y], text, 'num backed label-' + key + ' ' + cls, { screen: true });
  tag(sc.cx, sc.cy);
  const el = stage.querySelector('.label-' + key);
  const w = el.offsetWidth / 2, h = el.offsetHeight / 2;
  const inset = sc.W < 540 ? 40 : 58;
  const sides = card === FIBER ? [0] : [side, -side];
  for (const edge of sides) for (const row of [level, 1 - level, 0.5]) {
    const slot = edge === 0 ? (key + 0.5) * sc.W / 4 : edge < 0 ? inset : sc.W - inset;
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

function blindScene() {
  const { event, asked, box } = blindState();
  const [left, right] = [-1, 1].map(side => twin(side, 2.8));
  const inside = event.length ? words.filter(w => inBox(w, box)) : [];
  const centre = scale(inside.reduce((s, w) => add(s, lattice[w]), [0, 0, 0]), 1 / (inside.length || 1));
  const anchor = inside.length ? add(right, centre) : add(left, lattice[probes[Math.max(n - 1, 0)]]);
  const at = fit([left, right].flatMap(c => corners.map(v => add(c, scale(v, 1.85)))), 12, anchor);
  blocks(words.flatMap(w => {
    const hit = event.includes(w), read = asked.includes(w);
    const kept = inside.includes(w);
    return [[add(left, lattice[w]), read ? 0.34 : 0.17, read ? (hit ? cyan : magenta) : P.violet],
      [add(right, lattice[w]), kept ? 0.34 : 0.17, kept ? cyan : P.violet]];
  }), at);
  for (const w of event) {
    if (!asked.includes(w)) sc.ring(front(at(add(left, lattice[w])), 2), { key: 'unseen-' + w, color: cyan, r: 9 });
  }
  if (inside.length) {
    const spread = [0, 1, 2].map(i => Math.max(...inside.map(w => Math.abs(lattice[w][i] - centre[i]))) + 0.5);
    frame(add(right, centre), spread, at, { color: sigma, width: 2 });
  } else frame(right, [2, 2, 2].map(x => x * 0.95), at, { color: magenta, width: 2 });
  const last = asked[asked.length - 1] ?? probes[0];
  label('blind', at(add(left, lattice[last])), L('盲抽 ', 'Blind ') + over(asked.filter(w => event.includes(w)).length, asked.length), -1, 0.94, magenta, 'c-mg');
  const answer = !event.length ? 'none' : box.depth === 6 ? 'w* = ' + box.residue : 'P = ' + over(box.count, box.size);
  label('zoom', at(inside.length ? anchor : right), answer, 1, portrait() ? 0.06 : 0.94, sigma, '');
  return at(anchor);
}

// The two cubes flank a post whose three stops are the joint orders.
function parityScene() {
  const { d, sides } = parityState();
  const centers = [-1, 1].map(side => twin(side, 2.95));
  const tall = portrait();
  const post = tall ? [-2.9, 0, 0] : [0, 0, 0];
  const stop = i => add(post, [0, 0, (i - 1) * (tall ? 2.3 : 1.35)]);
  const at = fit(centers.flatMap(c => corners.map(v => add(c, scale(v, 1.85))))
    .concat([stop(0), stop(2)].map(p => add(p, [-0.3, 0, 0]))), 12, stop(n));
  blocks(sides.flatMap(({ kept, removed }, side) => words.map(w => [add(centers[side], lattice[w]),
    kept.includes(w) ? 0.34 : removed.includes(w) ? 0.25 : 0.17,
    kept.includes(w) ? cyan : removed.includes(w) ? magenta : P.violet]))
    .concat([[post, [0.13, 0.13, tall ? 2.6 : 1.65], P.violet]]), at);
  for (const i of indices(3)) sc.bead(front(at(stop(i)), 2), { key: 'order-' + (i + 1), color: i < d ? sigma : P.dim, r: 5 });
  sides.forEach(({ kept }, side) => label(side ? 'coherent' : 'frustrated', at(add(centers[side], lattice[kept[0] ?? 42])),
    (side ? 'b₂ = b₀ · ' : 'b₂ ≠ b₀ · ') + over(kept.length, 64), side ? 1 : -1, tall && !side ? 0.06 : 0.94,
    kept.length ? cyan : magenta, kept.length ? 'c-cy' : 'c-mg'));
  return at(stop(n));
}

const unitHeight = 0.42;
function peakScene() {
  const row = scores[mode], sea = 7 * unitHeight, top = 8 * unitHeight;
  const ground = w => [(w & 7) - 3.5, 3.5 - (w >> 3), 0];
  const lift = (w, z) => add(ground(w), [0, 0, z]);
  const anchor = lift(n, row[n] * unitHeight);
  const at = fit(corners.map(([x, y, z]) => [4 * x, 4 * y, z < 0 ? 0 : top]), 14, anchor);
  blocks(words.map(w => {
    const h = row[w] * unitHeight;
    return [lift(w, h / 2), [0.39, 0.39, h / 2], w === n ? amber : row[w] > 7 ? cyan : row[w] < 7 ? magenta : P.violet];
  }), at);
  sc.surface('sea', (x, y) => at([x, y, sea + 0.03]), { u: [-4, 4], v: [-4, 4], nu: 16, nv: 16,
    color: cyan, alpha: 0.24, grid: { every: [2, 2], color: P.violet, alpha: 0.3 } });
  // A pale outline separates the amber pillar from its cyan neighbors.
  frame(lift(n, row[n] * unitHeight / 2), [0.39, 0.39, row[n] * unitHeight / 2], at, { color: sigma, width: 2 });
  // The magenta frame shows how far the current pillar is from 8/8.
  if (row[n] < 8) frame(lift(n, (row[n] * unitHeight + top) / 2), [0.39, 0.39, (top - row[n] * unitHeight) / 2], at, { color: magenta, width: 2.4 });
  label('score', at(anchor), n + ' → ' + over(row[n], 8), 1, 0.06, sigma, '');
  label('sea', at([-4, -4, sea]), L('海平面 ', 'Sea ') + '7/8', -1, 0.92, cyan, 'c-cy');
  return at(anchor);
}

// Every tower stacks the same count, eight cells to a layer.
function fiberScene() {
  const count = survivors[mode][n].length, v = verdicts(count);
  const gap = portrait() ? 2.8 : 3.7;
  const base = i => [(i - 1.5) * gap, 0, -4];
  const cell = c => [(c & 1) - 0.5, ((c >> 1) & 3) - 1.5, (c >> 3) + 0.5];
  const level = count / 8;
  const anchor = add(base(3), [0, -2, level]);
  const at = fit([0, 3].flatMap(i => corners.map(([x, y, z]) => add(base(i), [1.1 * x, 2.1 * y, z < 0 ? -0.2 : 8.75]))), 14, anchor);
  const whole = Math.ceil(level);
  blocks(indices(4).flatMap(i => {
    const layers = indices(8 - whole).map(k => [add(base(i), [0, 0, whole + k + 0.5]), [0.92, 1.92, 0.4], P.violet]);
    const cells = indices(8 * whole).map(c => [add(base(i), cell(c)), c < count ? 0.44 : 0.3, c < count ? cyan : P.violet]);
    return [...layers, ...cells];
  }), at);
  const band8 = (i, from, to, color) => frame(add(base(i), [0, 0, (from + to) / 2]), [1.06, 2.06, (to - from) / 2], at, { color, width: 2.4 });
  band8(0, v.low / 8, v.high / 8, magenta);
  frame(add(base(1), cell(0)), [0.5, 0.5, 0.5], at, { color: v.np ? sigma : magenta, width: 2.4 });
  band8(2, 0, 8, v.conp ? sigma : magenta);
  const answers = [v.separated, v.np, v.conp];
  answers.forEach((ok, i) => sc.bead(at(add(base(i), [0, 0, 8.55])), { key: 'lamp-' + i, color: ok ? cyan : magenta, r: 6 }));
  const texts = ['BPP ' + (v.separated ? '> 0' : '?'), 'NP ' + yes(v.np), 'co-NP ' + yes(v.conp), '#P ' + count];
  texts.forEach((text, i) => label(i, at(add(base(i), [0, 0, i % 2 ? 0 : 8])), text, 0, i % 2, i === 3 ? sigma : answers[i] ? cyan : magenta, i === 3 ? '' : answers[i] ? 'c-cy' : 'c-mg'));
  return at(anchor);
}

function loopScene() {
  const { length, width, sides } = loopState(), closed = width === length;
  const centers = [-1, 1].map(side => twin(side, 2.05));
  const radius = 1.35, height = b => b ? 1.35 : 0.6;
  // The last link faces the viewer.
  const place = (side, i, z) => {
    const angle = tau * (0.75 + (i + 0.5) / length);
    return add(centers[side], [radius * Math.cos(angle), radius * Math.sin(angle), z]);
  };
  // The chain of ≠ links alternates the bits. Only the last link differs.
  const tip = (side, i) => place(side, i, height(i % length % 2));
  const anchor = tip(0, closed ? 0 : width);
  const at = fit(centers.flatMap(c => corners.map(([x, y, z]) => add(c, [1.75 * x, 1.75 * y, z < 0 ? -0.25 : 1.5]))), 14, anchor);
  centers.forEach((c, side) => {
    const count = 6 * length;
    const rim = z => indices(count).map(i => at(add(c, [1.75 * Math.cos(tau * i / count), 1.75 * Math.sin(tau * i / count), z])));
    const vertices = [...rim(-0.22), ...rim(0)];
    const plate = { vertices, faces: [indices(count).map(i => count + i), indices(count).reverse(),
      ...indices(count).map(i => [i, (i + 1) % count, count + (i + 1) % count, count + i])] };
    sc.poly('plate' + side, plate, { color: P.violet, edges: false });
    const conflict = closed && !side;
    blocks(indices(length).map(i => {
      const h = height(i % 2);
      const seen = i <= width, bad = conflict && (i === 0 || i === length - 1);
      return [place(side, i, h / 2), [0.2, 0.2, h / 2], bad ? magenta : seen ? cyan : P.dim];
    }), at, 'posts' + side);
    indices(length).forEach(i => {
      const ends = [at(tip(side, i)), at(tip(side, i + 1))];
      if (i >= width) sc.line(ends, { color: P.dim, width: 1.6, dash: [4, 4] });
      else if (conflict && i === length - 1) {
        // The last link cannot meet both bits, so it stays open in the middle.
        sc.tube('open-a', [ends[0], lerp(...ends, 0.36)], { color: magenta, width: 6 });
        sc.tube('open-b', [lerp(...ends, 0.64), ends[1]], { color: magenta, width: 6 });
      } else sc.tube('link' + side + '-' + i, ends, { color: cyan, width: 5 });
    });
    const arc = samples(48, t => {
      const angle = tau * (0.75 + (0.5 + t * width) / length);
      return at(add(c, [1.62 * Math.cos(angle), 1.62 * Math.sin(angle), 0.04]));
    });
    sc.line(arc, { color: conflict ? magenta : cyan, width: 3 });
  });
  sides.forEach(({ counts, constraints }, side) => label(side ? 'coherent' : 'frustrated', at(tip(side, length - 1)),
    relation(constraints[length - 1]) + ' · ' + over(counts[n], 64), side ? 1 : -1, portrait() && !side ? 0.06 : 0.94,
    counts[n] ? cyan : magenta, counts[n] ? 'c-cy' : 'c-mg'));
  return at(anchor);
}

// One text cell per event and system. Dimmed cells lie beyond the slider.
function table(rows) {
  const width = rows[0].length;
  const g = kit.plot($('trend'), { x: [0, width], y: [0, rows.length], pad: [8, 8, 4, 4] });
  rows.forEach((row, j) => row.forEach(({ text, color, on }, i) => {
    const y = rows.length - 0.5 - j;
    g.rect(i + 0.04, y - 0.42, i + 0.96, y + 0.42, on ? color : P.violet, { alpha: on ? 0.32 : 0.14 });
    g.text(i + 0.5, y, text, on ? sigma : P.dim, { align: 'center' });
  }));
}
function trend() {
  if (!$('trend').clientWidth) return;
  if (card === BLIND) {
    const { event, path } = blindState();
    table([indices(8).map(i => {
      const step = path[i + 1];
      const text = step ? over(step.count, step.size) : event.length ? 'w*' : '0';
      return { text, color: event.length ? cyan : magenta, on: i < n };
    }), probes.map((w, i) => ({ text: String(w), color: event.includes(w) ? cyan : magenta, on: i < n }))]);
  } else if (card === PARITY) {
    const { d, sides } = parityState();
    table(sides.map(s => [...s.single, ...s.double, s.triple].map((count, i) =>
      ({ text: String(count), color: count ? cyan : magenta, on: d >= (i < 3 ? 1 : i < 6 ? 2 : 3) }))));
  } else if (card === PEAK) {
    const g = kit.plot($('trend'), { x: [0, 64], y: [0, 8], pad: [8, 8, 6, 4] });
    scores[mode].forEach((s, w) => g.rect(w + 0.1, 0, w + 0.9, s,
      w === n ? amber : s > 7 ? cyan : s < 7 ? magenta : P.violet, { alpha: w === n ? 1 : 0.6 }));
    g.line([[0, 7], [64, 7]], cyan, { width: 1.5 });
  } else if (card === FIBER) {
    table([1, 0].map(m => survivors[m].map((row, k) =>
      ({ text: String(row.length), color: row.length ? cyan : magenta, on: m === mode ? k <= n : false }))));
  } else {
    table(loopState().sides.map(s => s.counts.map((count, i) =>
      ({ text: String(count), color: count ? cyan : magenta, on: i <= n }))));
  }
}

function selected({ dataset }) {
  return dataset.mode ? +dataset.mode === mode : +dataset.tick === n;
}
function update() {
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    button.setAttribute('aria-pressed', selected(button));
  }
  $('tick').value = n;
  $('slider').value = value(n);
  $('tick').setAttribute('aria-valuetext', value(n));
  $('slider').setAttribute('aria-valuetext', value(n));
  $('selected').textContent = value(n);
  handle.setAttribute('aria-valuemin', presets[card].from);
  handle.setAttribute('aria-valuemax', value(clock.max));
  handle.setAttribute('aria-valuenow', value(n));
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
  format: (t, max) => value(Math.floor(t)) + ' <small>/ ' + value(max) + '</small>',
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
  $('counts').textContent = L('盲抽命中 ', 'Blind hits ') + events.map(e => probes.filter(w => e.includes(w)).length).join(', ') + ' / 8 · ' +
    L('三阶联合 ', 'Triples ') + parity.map(c => joint(c).length).join(', ') + ' / 64 · ' +
    L('子句总分 ', 'Clause totals ') + totals.join(', ') + ' / 512 · |E| = ' + survivors.map(row => row[8].length).join(', ');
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
    $('slider').min = p.from;
    $('slider').max = value(p.max);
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
  if (button.dataset.tick) n = +button.dataset.tick;
  else mode = +button.dataset.mode;
  // A shorter loop ends the rail earlier.
  if (card === LOOP) {
    const max = loopLength() - 1;
    n = Math.min(n, max);
    clock.setMax(max, true);
    $('tick').max = max;
    $('slider').max = value(max);
  }
  clock.set(n, true);
  update();
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = reset;
$('tick').oninput = e => seek(+e.target.value);
$('slider').oninput = e => seek(+e.target.value - presets[card].from);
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
cards.pick(cards.initial(BLIND));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.PNP_PROB_DEBUG = Object.freeze({
  get state() { return { card, n, mode, value: value(n), t: clock.t, playing: clock.playing }; },
  get audit() {
    return structuredClone({ probes, events, paths: events.map(descend), formulas, scores, totals, survivors,
      parity: parity.map(c => ({ single: c.map(x => joint([x]).length),
        double: pairs.map(([i, j]) => joint([c[i], c[j]]).length), triple: joint(c).length })),
      loops: [3, 4, 5, 6].map(l => [true, false].map(f => indices(l).map(i => joint(cycle(l, f).slice(0, i + 1)).length))) });
  },
  verdicts,
});
