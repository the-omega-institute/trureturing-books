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
const compose = (g, h) => h12(product(g >> 6, h >> 6), apply(g, h & 63));

// Δ₈ holds the states with every base-four digit 0 or 3.
const classical = words.filter(x => places.every(i => [0, 3].includes((x >> i) & 3)));
const isClassical = words.map(x => classical.includes(x));

// One pass over all 4096 codes. Every count on this page comes from here.
const UNSAT = 0, VISIBLE = 1, DARK = 2;
const fixedPoints = codes.map(h => words.filter(x => apply(h, x) === x));
const verdicts = fixedPoints.map(xs => !xs.length ? UNSAT : xs.some(x => isClassical[x]) ? VISIBLE : DARK);
const landings = codes.map(h => classical.filter(x => isClassical[apply(h, x)]).length);
const total = list => list.reduce((s, v) => s + v, 0);
const count = kind => verdicts.filter(v => v === kind).length;
const census = { unsat: count(UNSAT), visible: count(VISIBLE), dark: count(DARK) };
census.sat = census.visible + census.dark;
census.agree = census.unsat + census.visible;
census.landings = total(landings);

// The same 12 bits read as a 0/1 field on the arcs of three great circles,
// four per circle in the order (+,+), (−,+), (−,−), (+,−). Poles are numbered
// −X, +X, −Y, +Y, −Z, +Z.
const quadrants = [[1, 1], [0, 1], [0, 0], [1, 0]];
const arcs = [[0, 2], [2, 4], [0, 4]].flatMap(([a, b]) => quadrants.map(([i, j]) => [a + i, b + j]));
const triangles = indices(8).map(i => {
  const corner = [bit(i, 0), 2 + bit(i, 1), 4 + bit(i, 2)];
  return arcs.flatMap(([a, b], k) => corner.includes(a) && corner.includes(b) ? [k] : []);
});
const curlFree = (h, some) => some.every(arc => !arc.reduce((s, k) => s ^ bit(h, k), 0));
const islands = {
  boolean: codes.filter(h => !(h & 63) && compose(h, h) === h),
  gradient: codes.filter(h => curlFree(h, triangles)),
  wormhole: codes.filter(h => curlFree(h, triangles.slice(1, 7))),
  classical: codes.filter(h => landings[h] === classical.length),
  flats: codes.filter(h => compose(h, h) === h),
};

const overlap = islands.flats.filter(h => landings[h] === classical.length).length;

// A window reads one high bit per axis and folds 512 codes into a bucket.
function coarse(bits) {
  const of = codes.map(h => bits.reduce((k, b, i) => k | (bit(h, b) << i), 0));
  const members = indices(8).map(k => codes.filter(h => of[h] === k));
  const sat = members.map(m => m.filter(h => verdicts[h] !== UNSAT).length);
  return { bits, of, sat, hits: total(sat.map((s, k) => Math.max(s, members[k].length - s))) };
}
const windows = { state: coarse([1, 3, 5]), phase: coarse([7, 9, 11]) };

// Tail and cycle structure of x ↦ H ⋆ x on 64 states.
function cycles(h) {
  const lengths = {}, seen = new Set();
  for (let x of words) {
    for (let k = 0; k < 64; k++) x = apply(h, x);
    if (seen.has(x)) continue;
    let size = 0;
    for (let y = x; !seen.has(y); y = apply(h, y), size++) seen.add(y);
    lengths[size] = (lengths[size] || 0) + 1;
  }
  return lengths;
}

// Each axis carries one digit t = 4aᵢ + bᵢ of 16. In this order the dark,
// visible and UNSAT digits, the idempotents and B₈ each occupy one block.
const digit = (h, i) => 4 * ((h >> (6 + 2 * i)) & 3) + ((h >> (2 * i)) & 3);
const spread = [9, 11, 14, 15, 1, 2, 3, 0, 4, 8, 10, 12, 13, 7, 5, 6];
const solvable = t => [0, 1, 2, 3].some(x => (f4Mul(t >> 2, x) ^ (t & 3)) === x);
const folded = b => indices(16).sort((s, t) => bit(s, b) - bit(t, b) || solvable(t) - solvable(s) || s - t);
const slotsOf = order => {
  const slot = indices(16).map(t => order.indexOf(t));
  return codes.map(h => [0, 1, 2].map(i => slot[digit(h, i)]));
};
const layouts = { cloud: slotsOf(spread), state: slotsOf(folded(1)), phase: slotsOf(folded(3)) };
// Codes with the same digit on all three axes run along the space diagonal.
const diagonal = spread.map(t => h12(21 * (t >> 2), 21 * (t & 3)));

const [CLOUD, DARKNESS, STATE, PHASE, INSPECT] = [...$('presets').children].map(b => b.dataset.preset);
const SHELL = 4; // lens steps per shell
const bucketLegend = [['cy', '有解', 'Solvable'], ['vi', '无解', 'UNSAT'], ['am', '选中的桶', 'Selected bucket']];
const bitNames = w => w.bits.map(b => 'H' + String(b).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])).join('');
const presets = {
  [CLOUD]: {
    stop: 'island', still: 20, max: 8 * SHELL, rate: 7, view: [0.42 + Math.PI, 0.42],
    param: ['剥离深度', 'Peeling depth'], plot: ['各集合大小 · 对数', 'Family sizes · log scale'],
    title: ['4096 晶体 · 小岛与溢出', '4096 crystal · islands and overflow'],
    caption: ['每个小方块是一个算子。品红从外向内剥去，青色小岛留下。', 'Each block is one operator. Magenta peels away from the outside and the cyan island stays.'],
    note: ['切换小岛再剥开外壳。只有 64 个算子把经典态全留在 Δ₈ 里。', 'Switch islands and peel the shell. Only 64 operators keep every classical state in Δ₈.'],
    legend: [['cy', '小岛', 'Island'], ['mg', 'Δ₈ 溢出', 'Δ₈ overflow'], ['am', '剥离深度', 'Peeling depth']],
    draw: cloudScene,
  },
  [DARKNESS]: {
    stop: 'witness', still: 10, max: 15, rate: 2, view: [0.42, 0.42],
    param: ['对角切口', 'Diagonal cut'], plot: ['全体与切面的三类计数', 'Three verdicts · all and on the cut'],
    title: ['H ⋆ x = x · 可见与暗见证', 'H ⋆ x = x · visible and dark'],
    caption: ['切口沿对角线推进。青块的解看得见，品红块的解藏在 Δ₈ 之外。', 'The notch moves along the diagonal. Cyan solutions are visible. Magenta ones hide outside Δ₈.'],
    note: ['先停在 42，再推到 2730。前者唯一的解看不见，后者的解正是角点 63。', 'Stop at 42, then at 2730. The solution of 42 is hidden. The solution of 2730 is corner 63.'],
    legend: [['cy', '经典可见', 'Visible'], ['mg', '暗见证', 'Dark witness'], ['vi', '无解', 'UNSAT']],
    draw: darkScene,
  },
  [STATE]: {
    stop: 'bucket', window: 'state', still: 3, max: 7, rate: 1, view: [0.68, 0.5],
    param: ['偏移桶 Π(H₁, H₃, H₅)', 'Shift bucket Π(H₁, H₃, H₅)'], plot: ['每桶有解数 / 512', 'Solvable per bucket / 512'],
    title: ['偏移窗口 · 512 折 1', 'Shift window · 512 into 1'],
    caption: ['左边是八只桶，右边放大选中桶里的 512 个宇宙。', 'Eight buckets on the left. The 512 universes of the selected one on the right.'],
    note: ['逐桶比较青色与紫色。桶 3、5、6 是 252 对 260，几乎分不出胜负。', 'Compare cyan with violet. Buckets 3, 5 and 6 split 252 to 260, almost even.'],
    legend: bucketLegend, draw: bucketScene,
  },
  [PHASE]: {
    stop: 'bucket', window: 'phase', still: 0, max: 7, rate: 1, view: [0.68, 0.5],
    param: ['相位桶 Π(H₇, H₉, H₁₁)', 'Phase bucket Π(H₇, H₉, H₁₁)'], plot: ['每桶有解数 / 512', 'Solvable per bucket / 512'],
    title: ['相位窗口 · 512 折 1', 'Phase window · 512 into 1'],
    caption: ['左边是八只桶，右边放大选中桶里的 512 个宇宙。', 'Eight buckets on the left. The 512 universes of the selected one on the right.'],
    note: ['从桶 0 走到桶 7，有解数从 125 升到 512。桶 7 全是可逆转子。', 'From bucket 0 to 7 the solvable count rises from 125 to 512. Bucket 7 holds only rotors.'],
    legend: bucketLegend, draw: bucketScene,
  },
  [INSPECT]: {
    stop: 'operator', still: 42, start: 42, max: 4095, rate: 1.4, view: [0.36, 0.3],
    param: ['算子编码 H', 'Operator code H'], plot: ['x 与 H ⋆ x', 'x and H ⋆ x'],
    title: ['64 态映射 · x → H ⋆ x', '64 state transitions · x → H ⋆ x'],
    caption: ['八个角是 Δ₈。圆圈套住不动点。', 'The eight corners are Δ₈. Rings mark the fixed points.'],
    note: ['比较 42 与 2730。前者汇到内部一点，后者只留下角上的 63。', 'Compare 42 with 2730. One converges on an inner point. The other fixes only corner 63.'],
    legend: [['cy', 'Δ₈ · 落在其中', 'Δ₈ · stays inside'], ['mg', '落在 Δ₈ 之外', 'Lands outside Δ₈'], ['am', '不动点，无则 H ⋆ 0', 'Fixed point, else H ⋆ 0']],
    draw: operatorScene,
  },
};
let card = CLOUD, n = presets[CLOUD].still, island = 'classical';
const tuple = row => '(' + row.join(', ') + ')';
const list = row => '[' + row.join(', ') + ']';
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const percent = (a, b, digits = 3) => +(100 * a / b).toFixed(digits) + '%';
const reduced = (a, b) => a / gcd(a, b) + '/' + b / gcd(a, b);
// "=" only when the decimal is exact.
const about = (a, b, digits = 3) => (Math.abs(parseFloat(percent(a, b, digits)) - 100 * a / b) < 1e-9 ? ' = ' : ' ≈ ') + percent(a, b, digits);
const share = (a, b, digits) => a + ' / ' + b + (gcd(a, b) > 1 && a < b ? ' = ' + reduced(a, b) : '') + about(a, b, digits);
// The star operator is a tiny glyph in the page fonts, so enlarge it.
const starred = text => text.replaceAll('⋆', '<i class="star">⋆</i>');
const current = () => card === DARKNESS ? diagonal[n] : n;
const value = i => card === DARKNESS ? 'H = ' + diagonal[i] : card === CLOUD ? +(i / SHELL).toFixed(2) : i;
const param = () => L(...presets[card].param);
const verdictName = v => [L('无解', 'UNSAT'), L('经典可见', 'Visible'), L('暗见证', 'Dark witness')][v];
const solutions = h => {
  const xs = fixedPoints[h];
  return !xs.length ? '∅' : xs.length > 8 ? xs.length + L(' 个态', ' states') : '{' + xs.join(', ') + '}';
};
function readouts(result, rows, insight, plot) {
  $('result').innerHTML = starred(result);
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + starred(label) + '</dt><dd>' + starred(String(data)) + '</dd></div>').join('');
  $('insight').innerHTML = starred(insight);
  $('plotValue').textContent = plot;
}
function islandName(key) {
  return { boolean: L('布尔核 B₈', 'Boolean core B₈'), gradient: L('八面无旋场', 'Curl-free on 8 faces'),
    wormhole: L('穿孔无旋场', 'Curl-free on 6 faces'), classical: L('保持 Δ₈', 'Preserves Δ₈'),
    flats: L('一步幂等 H⋆H = H', 'One-step H⋆H = H') }[key];
}
// "Δ₈ overflow" names only the complement of the Δ₈ island (64 vs 4032).
// Other islands have a plain complement: the codes outside the selected set.
const restName = () => island === 'classical' ? L('Δ₈ 溢出', 'Δ₈ overflow') : L('所选集之外', 'Outside selected set');
function describe() {
  $('title').innerHTML = starred(card === CLOUD && island !== 'classical'
    ? L('4096 晶体 · 小岛与所选集之外', '4096 crystal · island and the rest') : L(...presets[card].title));
  if (card === CLOUD) {
    const size = islands[island].length, rest = codes.length - size, pairs = codes.length * classical.length;
    readouts(islandName(island) + ' ' + size + ' / 4096 · ' + restName() + ' ' + rest, [
      [islandName(island), share(size, 4096, 4)], [restName(), share(rest, 4096, 4)],
      ...Object.keys(islands).filter(key => key !== island).map(key => [islandName(key), share(islands[key].length, 4096, 4)]),
      ['|Δ₈| / |Ω₆₄|', reduced(classical.length, 64) + ' · ' + L('其余 ', 'others ') + reduced(64 - classical.length, 64)],
      [L('全部经典起点中落回 Δ₈', 'Classical starts that land in Δ₈'), census.landings + ' / ' + pairs + ' = ' + reduced(census.landings, pairs)]],
    L('五个集合互有重叠。125 个幂等投影里有 ' + overlap + ' 个保持 Δ₈，B₈ 的 8 个都在其中。', 'The families overlap. Of the 125 idempotents, ' + overlap + ' preserve Δ₈, including all 8 in B₈.'), size + ' / 4096');
  } else if (card === DARKNESS) {
    const h = current();
    readouts('H = ' + h + ' · Fix = ' + solutions(h) + ' · ' + verdictName(verdicts[h]), [
      [L('对角算子', 'Diagonal operator'), 'H = ' + h + ' · ' + verdictName(verdicts[h])],
      [L('不动点', 'Fixed points'), solutions(h)],
      [L('有解', 'Solvable'), census.sat + ' / 4096 = 13³ / 16³' + about(census.sat, 4096)],
      [L('无解 · 可见 · 暗', 'UNSAT · visible · dark'), [census.unsat, census.visible, census.dark].join(' · ')],
      [L('有解时看得见', 'Visible given solvable'), census.visible + ' / ' + census.sat + ' = (7/13)³ ≈ ' + percent(census.visible, census.sat)],
      [L('有解时是暗见证', 'Dark given solvable'), census.dark + ' / ' + census.sat + ' ≈ ' + percent(census.dark, census.sat)],
      [L('投影判断正确', 'Projection agrees'), share(census.agree, 4096)]],
    L('只查 Δ₈ 就把“没看见”当作“无解”，会在每一个暗见证上出错。', 'A test that looks only at Δ₈ and reads “not seen” as “no solution” fails on every dark witness.'),
    L('切面 ', 'Plane ') + planeCounts(n).join(' · '));
  } else if (presets[card].window) {
    const w = windows[presets[card].window], sat = w.sat[n], other = 512 - sat, guess = sat > other;
    const name = guess ? L('有解', 'solvable') : 'UNSAT';
    readouts(L('桶 ', 'Bucket ') + n + ' · ' + sat + L(' 有解 · ', ' solvable · ') + other + ' UNSAT → ' + L('多数票判别 ', 'majority decision ') + name, [
      [L('桶 ', 'Bucket ') + n + ' · ' + L('有解 : 无解', 'solvable : UNSAT'), sat + ' : ' + other], [bitNames(w), w.bits.map((_, i) => bit(n, i)).join('')], [L('多数票判别', 'Majority decision'), name + ' · ' + share(Math.max(sat, other), 512)],
      [L('八桶有解数', 'Solvable in all buckets'), list(w.sat)], [L('有解总数', 'Total solvable'), total(w.sat)],
      [L('贝叶斯最优命中', 'Bayes-optimal hits'), share(w.hits, 4096)],
      [L('窗口内无法分辨', 'Irreducible ambiguity'), share(4096 - w.hits, 4096)],
      [L('不看窗口的多数票判别', 'Majority decision without the window'), share(Math.max(census.sat, census.unsat), 4096)],
      [L('42 与 2730 的桶', 'Buckets of 42 and 2730'), w.of[42] + ' · ' + w.of[2730]]],
    card === STATE ? L('按桶多数票判别，偏移窗口比不看窗口只多命中 ', 'Deciding by the bucket majority, the shift window adds only ') + (w.hits - census.sat) + L(' 个宇宙。', ' hits over the majority decision without the window.')
      : L('按桶多数票判别，相位窗口比不看窗口多命中 ', 'Deciding by the bucket majority, the phase window adds ') + (w.hits - census.sat) + L(' 个宇宙。乘子的高位更能决定是否有解。', ' hits over the majority decision without the window. The high multiplier bits say more about solvability.'), sat + ' / 512');
  } else {
    const h = n, loop = Object.entries(cycles(h)).map(([size, times]) => times + ' × ' + size).join(' + ');
    readouts('H = ' + h + ' · Fix = ' + solutions(h) + ' · ' + verdictName(verdicts[h]), [
      ['H = 64a + b', h + ' = 0x' + h.toString(16).toUpperCase().padStart(3, '0')], ['(a, b)', tuple([h >> 6, h & 63])],
      [L('不动点', 'Fixed points'), solutions(h)], [L('判定', 'Verdict'), verdictName(verdicts[h])],
      [L('经典态落回 Δ₈', 'Classical states kept in Δ₈'), landings[h] + ' / 8'],
      [L('像的大小', 'Image size'), new Set(words.map(x => apply(h, x))).size + ' / 64'],
      [L('环 · 个数 × 长度', 'Cycles · number × length'), loop],
      ...Object.entries(windows).map(([key, w]) => [key === 'state' ? L('偏移桶', 'Shift bucket') : L('相位桶', 'Phase bucket'),
        w.of[h] + ' · ' + w.sat[w.of[h]] + ' / 512'])],
    [L('这个算子没有不动点。', 'This operator has no fixed point.'), L('至少一个不动点在八个角上，经典投影看得见。', 'At least one fixed point sits on a corner, where the classical projection sees it.'),
      L('有不动点，但八个角上一个也没有。经典投影会误判为无解。', 'Fixed points exist but none sits on a corner. The classical projection reports UNSAT by mistake.')][verdicts[h]], 'H = ' + h);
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
// Three panes on the far side of the current view hold the coordinate grid.
function panes(at, half, cells) {
  sc.facing().forEach((d, i) => {
    const wall = d < 0 ? half : -half;
    const point = (u, v) => {
      const p = [(2 * u - 1) * half, (2 * v - 1) * half];
      p.splice(i, 0, wall);
      return at(p);
    };
    sc.surface('pane' + i, point, { nu: cells, nv: cells, color: P.dim, pick: false,
      grid: { every: [1, 1], color: violet, alpha: 0.5 } });
  });
}
// The third axis runs downwards, so that slot 0 of every axis faces the viewer.
const cellOf = ([x, y, z]) => [x, y, 15 - z];
const even = i => i - 7.5;
const cube = boxCorners([-8.6, -8.6, -8.6], [8.6, 8.6, 8.6]);

// Shell 0 is the outermost layer of the cube and shell 7 the central 2³.
const shellOf = codes.map(h => Math.min(...layouts.cloud[h].map(s => Math.min(s, 15 - s))));
function cloudScene() {
  const lens = n / SHELL, inside = new Set(islands[island]), edge = lens - 8;
  const anchor = [-edge, -edge, -edge];
  const at = fit(cube, 14, anchor);
  panes(at, 8.6, 16);
  crystal('cloud', 16, codes.map(h => inside.has(h) ? [cellOf(layouts.cloud[h]), 1, cyan] :
    [cellOf(layouts.cloud[h]), kit.clamp(shellOf[h] + 1 - lens, 0, 1), magenta]), even, at);
  const some = layouts.cloud[islands[island][0]];
  label('island', at(cellOf(some).map(even)), islands[island].length + ' / 4096', -1, 0.9, cyan, 'c-cy');
  label('overflow', at([edge, -edge, -edge]), 4096 - islands[island].length + ' / 4096', 1, 0.08, magenta, 'c-mg');
  return at(anchor);
}

const shades = [violet, cyan, magenta];
// Verdicts on the plane where the first axis sits at the slot of the cut.
const planeCounts = k => shades.map((_, v) => codes.filter(h => layouts.cloud[h][0] === k && verdicts[h] === v).length);
function darkScene() {
  const spot = k => cellOf([k, k, k]).map(even);
  const kept = [42, 2730]; // both examples stay when the notch passes them
  const anchor = spot(n);
  const at = fit(cube, 14, anchor);
  panes(at, 8.6, 16);
  crystal('verdicts', 16, codes.map(h => [cellOf(layouts.cloud[h]),
    layouts.cloud[h].every(s => s < n) && !kept.includes(h) ? 0 : 1, shades[verdicts[h]]]), even, at);
  label('dark', at(spot(diagonal.indexOf(42))), '42 ⋆ 42 = 42', -1, 0.9, magenta, 'c-mg');
  label('visible', at(spot(diagonal.indexOf(2730))), '2730 ⋆ 63 = 63', 1, 0.08, cyan, 'c-cy');
  return at(anchor);
}

const gap = 5;
const parted = i => i - 7.5 + (i < 8 ? -gap / 2 : gap / 2);
function bucketScene() {
  const kind = presets[card].window, { of } = windows[kind], slots = layouts[kind];
  const { yaw } = sc.cam, right = [Math.cos(yaw), -Math.sin(yaw), 0];
  const wide = sc.W > 0.9 * (band.bottom - band.top);
  const shift = wide ? right : [0, 0, -1];
  const macro = scale(shift, -17), micro = scale(shift, 17), zoom = 1.5;
  const near = i => bit(n, i) ? gap / 2 : -8 - gap / 2;
  const anchor = add(macro, [near(0), near(1), -near(2)]);
  const outline = boxCorners([-10.6, -10.6, -10.6], [10.6, 10.6, 10.6]).map(v => add(macro, v));
  const inner = boxCorners([-6.6, -6.6, -6.6], [6.6, 6.6, 6.6]).map(v => add(micro, v));
  const at = fit(outline.concat(inner), 14, anchor);
  const color = h => verdicts[h] === UNSAT ? violet : cyan;
  const spot = place(at, macro), lens = place(at, micro, zoom);
  for (const k of indices(8)) {
    crystal('bucket' + k, 16, codes.filter(h => of[h] === k).map(h => [cellOf(slots[h]), 1, color(h)]), parted, spot, 'bucket' + k);
  }
  const chosen = codes.filter(h => of[h] === n);
  crystal('micro', 8, chosen.map(h => {
    const [x, y, z] = slots[h].map(s => s % 8);
    return [[x, y, 7 - z], 0.86, color(h)];
  }), i => i - 3.5, lens, 'micro');
  // The amber frame stays in front, so a bucket at the back can still be found.
  const lo = [near(0), near(1), -near(2) - 8], box = boxCorners(lo, add(lo, [8, 8, 8])).map(v => front(spot(v), 2.5));
  for (const [a, b] of [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]) {
    sc.line([box[a], box[b]], { color: amber, width: 1.8 });
  }
  sc.arrow(front(at(scale(shift, wide ? -1.5 : -2.5)), 2.5), front(at(scale(shift, wide ? 5 : 3)), 2.5), { color: sigma, width: 3, headSize: 12 });
  const sat = windows[kind].sat[n];
  label('sat', lens([-4, -4, 0]), sat + ' / 512', 1, 0.08, cyan, 'c-cy');
  label('bits', at(anchor), bitNames(windows[kind]) + ' = ' + [0, 1, 2].map(i => bit(n, i)).join(''), -1, 0.04, amber, 'c-am');
  return at(anchor);
}

const site = x => places.map(i => 1.2 * (((x >> i) & 3) - 1.5));
function operatorScene() {
  const h = n, fixed = fixedPoints[h], hub = fixed[0] ?? apply(h, 0);
  const anchor = site(hub);
  const at = fit(boxCorners([-2.3, -2.3, -2.3], [2.3, 2.3, 2.3]), 14, anchor);
  panes(at, 2.3, 4);
  crystal('states', 4, words.map(x => [places.map(i => (x >> i) & 3), 0.42,
    isClassical[x] ? cyan : fixed.includes(x) ? magenta : violet]), i => i - 1.5, v => at(scale(v, 1.2)));
  for (const x of words) {
    const y = apply(h, x);
    if (x === y) continue;
    const a = site(x), b = site(y), reach = 0.2 / Math.hypot(...add(b, scale(a, -1)));
    sc.arrow(at(lerp(a, b, reach)), at(lerp(b, a, reach)), isClassical[x] ?
      { color: isClassical[y] ? cyan : magenta, width: 2.6, headSize: 11 } : { color: ink, width: 1, headSize: 6, alpha: 0.45 });
  }
  for (const x of fixed) if (x !== hub) sc.ring(front(at(site(x)), 2.5), { key: 'fixed-' + x, color: isClassical[x] ? cyan : magenta, r: 9 });
  label('verdict', at(anchor), 'Fix = ' + (fixed.length > 2 ? fixed.length : solutions(h)), -1, 0.9, shades[verdicts[h]], ['c-vi', 'c-cy', 'c-mg'][verdicts[h]]);
  label('corner', at(site(63)), '63 → ' + apply(h, 63), 1, 0.08, isClassical[apply(h, 63)] ? cyan : magenta, isClassical[apply(h, 63)] ? 'c-cy' : 'c-mg');
  return at(anchor);
}

function trend() {
  const canvas = $('trend');
  canvas.classList.toggle('pick', !!presets[card].window);
  if (!canvas.clientWidth) return;
  if (card === CLOUD) {
    const keys = Object.keys(islands), g = kit.plot(canvas, { x: [0, 6], y: [0, 12], pad: [8, 8, 6, 6] });
    keys.concat('rest').forEach((key, i) => {
      const size = key === 'rest' ? 4096 - islands[island].length : islands[key].length;
      g.rect(i + 0.04, 0, i + 0.96, 12, violet, { alpha: 0.16 });
      g.rect(i + 0.04, 0, i + 0.96, Math.log2(size), key === 'rest' ? magenta : cyan, { alpha: key === island ? 0.62 : 0.3 });
      g.text(i + 0.5, 1.6, String(size), sigma, { align: 'center' });
    });
  } else if (card === DARKNESS) {
    const g = kit.plot(canvas, { x: [0, 1], y: [0, 2], pad: [8, 8, 3, 3] });
    [[census.unsat, census.visible, census.dark], planeCounts(n)].forEach((row, j) => {
      let x = 0;
      for (const v of [UNSAT, VISIBLE, DARK]) {
        const w = row[v] / total(row);
        if (w) {
          g.rect(x, 1.08 - j, x + w, 1.92 - j, shades[v], { alpha: 0.42 });
          g.text(x + w / 2, 1.5 - j, String(row[v]), sigma, { align: 'center' });
        }
        x += w;
      }
    });
  } else if (presets[card].window) {
    const g = kit.plot(canvas, { x: [0, 8], y: [0, 512], pad: [8, 8, 6, 6] });
    windows[presets[card].window].sat.forEach((s, k) => {
      g.rect(k + 0.05, 0, k + 0.95, 512, violet, { alpha: k === n ? 0.42 : 0.2 });
      g.rect(k + 0.05, 0, k + 0.95, s, cyan, { alpha: k === n ? 0.7 : 0.34 });
      if (k === n) g.line([[k + 0.05, 0], [k + 0.05, 512], [k + 0.95, 512], [k + 0.95, 0], [k + 0.05, 0]], amber, { width: 2 });
      g.text(k + 0.5, 90, String(s), sigma, { align: 'center' });
    });
    g.line([[0, 256], [8, 256]], magenta, { width: 1.5 });
  } else {
    const g = kit.plot(canvas, { x: [-1, 64], y: [-3, 66], pad: [8, 8, 5, 5] });
    g.line([[0, 0], [63, 63]], violet, { width: 1.5 });
    for (const x of words) {
      const y = apply(n, x);
      g.dot(x, y, x === y ? amber : isClassical[x] ? isClassical[y] ? cyan : magenta : ink, x === y ? 4 : isClassical[x] ? 3 : 1.6);
    }
  }
}

function update() {
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    const { island: key, tick } = button.dataset;
    button.setAttribute('aria-pressed', key ? key === island : +tick === n);
  }
  $('tick').value = n;
  $('slider').value = n;
  $('tick').setAttribute('aria-valuetext', value(n));
  $('slider').setAttribute('aria-valuetext', value(n));
  $('selected').textContent = value(n);
  $('code').value = current();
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
  $('caption').innerHTML = starred(L(...p.caption));
  $('parameter').textContent = param();
  $('plotTitle').innerHTML = starred(L(...p.plot));
  $('legend').innerHTML = p.legend.map(([c, zh, en]) =>
    '<span><i class="sw box ' + c + '"></i>' + starred(card === CLOUD && c === 'mg' ? restName() : L(zh, en)) + '</span>').join('');
  // One language only: a hidden description is read with all its text.
  $('controlsHelp').textContent = L('拖动圆环调节选值。拖动画布或按 A D W S 旋转，+/− 缩放，R 复位。',
    'Drag the ring to adjust the value. Drag the canvas or use A D W S to orbit, +/− to zoom and R to reset.');
  $('counts').textContent = L('穷举 0 到 4095：', 'Exhaustive over 0 to 4095: ') + Object.values(islands).map(x => x.length).join(' · ') + ' · ' +
    [census.unsat, census.visible, census.dark].join(' + ') + ' = 4096 · Bayes ' + windows.state.hits + ' · ' + windows.phase.hits + '.';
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
    island = 'classical';
    $('operator').hidden = id !== INSPECT;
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
  const { island: key, tick } = button.dataset;
  if (key) island = key;
  else n = +tick;
  clock.set(n, true);
  // A new island renames the magenta complement in the legend.
  if (key) localize(); else update();
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = reset;
$('tick').oninput = e => seek(+e.target.value);
$('slider').oninput = e => seek(+e.target.value);
$('code').oninput = e => {
  if (e.target.value && e.target.validity.valid) seek(+e.target.value);
};
$('code').onblur = update;
// A press without a drag picks the bucket under the pointer.
let press;
stage.addEventListener('pointerdown', e => { press = [e.clientX, e.clientY]; });
stage.addEventListener('pointerup', e => {
  if (!press || !presets[card].window || Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 4 || e.target.closest('button')) return;
  const hit = sc.hit(e);
  const k = /^bucket(\d)$/.exec(hit?.id)?.[1];
  if (k) seek(+k);
});
$('trend').onclick = e => {
  if (!presets[card].window) return;
  const width = e.target.clientWidth - 16;
  seek(kit.clamp(Math.floor(8 * (e.offsetX - 8) / width), 0, 7));
};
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
cards.pick(cards.initial(CLOUD));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.PROJ_DEBUG = Object.freeze({
  get state() { return { card, n, h: current(), island, t: clock.t, playing: clock.playing }; },
  get audit() { return structuredClone({ classical, islands, fixedPoints, verdicts, landings, census, windows, diagonal }); },
  apply, compose, cycles,
});
