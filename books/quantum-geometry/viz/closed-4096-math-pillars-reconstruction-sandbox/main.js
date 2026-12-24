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
function star(left, right) {
  const a = product(left >> 6, right >> 6);
  const b = product(left >> 6, right & 63) ^ (left & 63);
  return pack(a, b);
}

// The fixed points of an idempotent are its whole image.
const flats = indices(4096).filter(h => star(h, h) === h);
const images = new Map(flats.map(h => [h, words.filter(x => apply(h, x) === x)]));
const rank = h => lanes(h >> 6).filter(Boolean).length;
flats.sort((a, b) => rank(a) - rank(b) || a - b);
const counts = indices(4).map(i => flats.filter(h => rank(h) === i).length);
const core = flats.filter(h => !(h & 63)).sort((a, b) => a - b);
const complement = h => pack((h >> 6) ^ 21, 0);
function booleanPair(p, q) {
  const meet = star(p, q), join = complement(star(complement(p), complement(q)));
  return { meet, join, neg: complement(p) };
}
const klein = x => 63 ^ (((x & 21) << 1) | ((x & 42) >> 1));

const primes = [2, 3, 5, 7, 13];
const modulus = primes.reduce((a, p) => a * p, 1);
const units = primes.reduce((a, p) => a * (p - 1), 1);
const weights = primes.map(p => {
  const m = modulus / p;
  return m * indices(p).find(i => m * i % p === 1);
});
const residues = a => primes.map(p => a % p);
const reconstruct = row => row.reduce((s, r, i) => s + r * weights[i], 0) % modulus;
function parallel(a, b) {
  const left = residues(a), right = residues(b);
  const sums = primes.map((p, i) => (left[i] + right[i]) % p);
  const products = primes.map((p, i) => (left[i] * right[i]) % p);
  return { sums, products, sum: reconstruct(sums), product: reconstruct(products), overflow: a + b >= modulus };
}

const stepPell = ([p, q]) => [p + 2 * q, p + q];
function bracket(k) {
  let current = [1, 1];
  for (let i = 0; i < k; i++) current = stepPell(current);
  const next = stepPell(current), [p, q] = current;
  const norm = p * p - 2 * q * q;
  const [low, high] = norm < 0 ? [current, next] : [next, current];
  return { current, next, norm, low, high, denominator: q * next[1] };
}

const cayley = ([u, v]) => [v * v - u * u, 2 * u * v, v * v + u * u];
const compose = ([u, v], [s, t]) => [u * t + s * v, v * t - u * s];
const slopes = [[1, 2], [2, 3]];
slopes.push(compose(...slopes));
// §38.59.2.2 cycles (++), (−+), (−−), (+−) on XY, YZ, XZ.
// Each pole pair starts with the negative pole, so + has offset 1.
const quadrants = [[1, 1], [0, 1], [0, 0], [1, 0]];
const arcs = [[0, 2], [2, 4], [0, 4]].flatMap(([a, b]) =>
  quadrants.map(([i, j]) => [a + i, b + j]));
const octants = indices(8).map(i => [i & 1, 2 + ((i >> 1) & 1), 4 + (i >> 2)]);
const boundary = octants.map(face => arcs.flatMap(([a, b], i) =>
  face.includes(a) && face.includes(b) ? [i] : []));
const bit = (w, i) => (w >> i) & 1;
function gradient(phi) {
  return arcs.reduce((w, [a, b], i) => w | ((bit(phi, a) ^ bit(phi, b)) << i), 0);
}
function curl(w, belt) {
  let out = 0;
  for (let i = belt ? 6 : 7; i >= (belt ? 1 : 0); i--) {
    const [a, b, c] = boundary[i];
    out = 2 * out + (bit(w, a) ^ bit(w, b) ^ bit(w, c));
  }
  return out;
}
const witness = 0x841; // 2113 = 2⁰ + 2⁶ + 2¹¹
const gradients = new Set(words.map(gradient));
const topology = [false, true].map(belt => {
  const faces = octants.length - (belt ? 2 : 0);
  const kernel = indices(4096).filter(w => !curl(w, belt)).length;
  const exact = words.filter(phi => !curl(gradient(phi), belt)).length;
  return { faces, kernel, exact, h1: kernel / gradients.size };
});

// Horner evaluation. Multiplication by x + η shifts one copy up a
// degree and drops the cubic term. The third slot is half of P″.
function jet(x) {
  let a = 1, b = 0, c = 0;
  for (const coefficient of [0, -3, 5, 7]) {
    [a, b, c] = [x * a + coefficient, x * b + a, x * c + b];
  }
  return [a, b, c];
}

const [FLAT, CRT, PELL, OCT, JET] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [FLAT]: {
    stop: 'flat', still: flats.indexOf(1282), max: flats.length - 1, rate: 12, view: [-0.64, 0.39],
    param: ['投影编码 P', 'Projection P'], plot: ['各维投影数', 'Flats by dimension'],
    title: ['125 个投影 · 𝔽₄³', '125 projections · 𝔽₄³'],
    caption: ['青色点已在像中，再投影一次仍在原位。', 'Cyan points stay fixed on the second projection.'],
    note: ['依次选 42、104、1282、1344，看点展开成线、面和体。', 'Select 42, 104, 1282 and 1344 to unfold a point into a line, plane and cube.'],
    legend: [['cy', '像集', 'Image'], ['mg', '投影', 'Projection'], ['am', '选点', 'Selection']],
    draw: latticeScene,
  },
  [CRT]: {
    stop: 'crt', still: 777, max: modulus - 1, rate: 210, view: [-0.08, 0.39],
    param: ['加数与乘数 A', 'Operand A'], plot: ['各模余数 · 和 / 积', 'Residues · sum / product'],
    title: ['五个余数 · 模 2730', 'Five residues · modulo 2730'],
    caption: ['A 每增 1，和针进一齿。五个齿轮各自回绕，彼此不进位。', 'Each step of A advances the sum hand one tooth. Each gear wraps independently.'],
    note: ['比较三组数。和越过 2729 时，42 喉口传出一位。', 'Compare the three pairs. A sum above 2729 sends a carry through throat 42.'],
    legend: [['cy', '和', 'Sum'], ['mg', '积', 'Product'], ['am', 'A 模 13', 'A mod 13']],
    draw: gearScene,
  },
  [PELL]: {
    stop: 'pell', still: 5, max: 7, rate: 0.85, view: [-0.48, 0.19],
    param: ['展开深度 k', 'Depth k'], plot: ['区间宽度 · 对数', 'Width · log scale'],
    title: ['42 喉口 · 夹逼 √2', 'Throat 42 · bounding √2'],
    caption: ['每层是一对有理界。环宽按对数刻度收缩。', 'Each ring is a bracket. Its diameter shrinks on a log scale.'],
    note: ['推进一层。一个端点留在原处，另一个向内收拢。', 'Advance a layer. One endpoint stays fixed while the other moves inward.'],
    legend: [['cy', '下界', 'Lower'], ['mg', '上界', 'Upper'], ['am', '当前项', 'Current']],
    draw: tunnelScene,
  },
  [OCT]: {
    stop: 'oct', still: 2, max: 2, rate: 0.46, view: [-0.18, 0.35],
    param: ['凯莱圆点', 'Cayley point'], plot: ['逐面旋度', 'Curl by face'],
    title: ['十二段弧 · 两个孔', 'Twelve arcs · two punctures'],
    caption: ['左侧合成圆点。右侧切换球面与穿孔带。', 'Compose points on the left. Open or close two faces on the right.'],
    note: ['固定 2113，补回两面，看旋度和上同调怎样改变。', 'Keep 2113 fixed. Restore the two faces and watch the curl and cohomology change.'],
    legend: [['cy', '圆弧', 'Arcs'], ['mg', '置 1 的弧', 'Set bits'], ['am', '圆点', 'Point']],
    draw: octahedronScene,
  },
  [JET]: {
    stop: 'jet', still: 6, max: 8, rate: 0.85, view: [-0.23, 0.46],
    param: ['取值 x', 'Input x'], plot: ['九点斜率', 'Slope at nine points'],
    title: ['三项射流 · η³ ≡ 0', 'Three jet terms · η³ ≡ 0'],
    caption: ['白色切线与品红二次带在选点贴合曲线。', 'The white tangent and magenta quadratic meet the curve at the selected point.'],
    note: ['在 2 处，二次项系数为 21。翻倍得到二阶导数 42。', 'At 2 the quadratic coefficient is 21. Double it to recover the second derivative, 42.'],
    legend: [['cy', '四次曲线', 'Quartic'], ['mg', '二次近似', 'Quadratic'], ['ik', '切线', 'Tangent']],
    draw: jetScene,
  },
};
let card = FLAT, n = presets[FLAT].still, q = 1280, b = 2026, belt = true, phi = 0, useWitness = true;
const cochain = () => useWitness ? witness : gradient(phi);
const fraction = pair => pair.join('/');
const tuple = row => '(' + row.join(', ') + ')';
const slopeName = i => '[' + slopes[i].join(':') + ']';
const value = i => card === FLAT ? flats[i] : card === JET ? i - 4 : card === OCT ? slopeName(i) : i;
const param = () => L(...presets[card].param);
function readouts(result, rows, insight, plot) {
  $('result').textContent = result;
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + data + '</dd></div>').join('');
  $('insight').textContent = insight;
  $('plotValue').textContent = plot;
}
function describe() {
  $('title').textContent = card === OCT && !belt
    ? L('十二段弧 · 闭合球面', 'Twelve arcs · closed sphere') : L(...presets[card].title);
  if (card === FLAT) {
    const h = flats[n], size = images.get(h).length;
    const dimension = [L('点', 'Point'), L('直线', 'Line'), L('平面', 'Plane'), L('全空间', 'Space')][rank(h)];
    const rows = [[dimension + ' · P ⋆ P', h + ' ⋆ ' + h + ' = ' + star(h, h)],
      ['P = 64a + b', tuple([h >> 6, h & 63])], [L('不动点数', 'Fixed points'), size + ' / 64']];
    let equation = 'P = ' + h + ' 64 → ' + size + ' κ₆(42) = ' + klein(42);
    if (core.includes(h)) {
      const { meet, join, neg } = booleanPair(h, q);
      const extremes = booleanPair(h, neg);
      rows.push(['P ∧ Q · P ∨ Q', meet + ' · ' + join], ['¬P', neg],
        ['P ∧ ¬P · P ∨ ¬P', extremes.meet + ' · ' + extremes.join]);
      equation = h + ' ∧ ' + q + ' = ' + meet + ' ' + h + ' ∨ ' + q + ' = ' + join;
    } else {
      rows.push([L('按维数计数', 'Count by dimension'), counts.join(' + ') + ' = ' + flats.length],
        ['κ₆(42)', klein(42)], ['B₈', core.join(', ')]);
    }
    readouts(equation, rows, L('选取布尔核中的 P 和 Q。交保留共有轴，并保留双方的全部轴。',
      'Choose P and Q in the Boolean core. Meet keeps common axes. Join keeps every axis from either projection.'), '4 × 4 × 4');
  } else if (card === CRT) {
    const r = parallel(n, b), pair = tuple([r.sum, r.product]);
    const carry = r.overflow ? L('进位 → 42', 'Carry → 42') : L('无进位', 'No carry');
    readouts(tuple([n, b]) + ' → ' + pair + ' ' + carry, [
      [L('模和与模积', 'Modular sum and product'), pair],
      ['A, B ' + L('的余数向量', 'residue vectors'), tuple(residues(n)) + ' / ' + tuple(residues(b))],
      [L('重构基 e', 'CRT weights e'), tuple(weights)],
      ['Σ eᵢ ≡ 1 (mod 2730)', weights.reduce((a, x) => a + x)],
      ['φ(' + modulus + ')', units], ['A + B ≥ 2730', Number(r.overflow)]],
    L('青色外针与品红内针分别指向和与积。余数乘以对应基元再求和。', 'Outer cyan hands show sums. Inner magenta hands show products. Weight the residues and add.'), '2 · 3 · 5 · 7 · 13');
  } else if (card === PELL) {
    const { current, next, low, high, norm, denominator } = bracket(n);
    const bounds = fraction(low) + ' < √2 < ' + fraction(high);
    readouts(bounds + ' Δ = 1/' + denominator, [
      ['pₖ / qₖ', fraction(current)], ['pₖ₊₁ / qₖ₊₁', fraction(next)],
      [L('夹逼区间', 'Bracket'), bounds], ['Δ = 1/(qₖ qₖ₊₁)', '1/' + denominator + ' < 1/' + current[1] ** 2],
      ['pₖ² − 2qₖ² = (−1)ᵏ⁺¹', norm], ['|pₖ² − 2qₖ²|', Math.abs(norm)]],
    L('从 1/1 起，佩尔差从 −1 开始交替。每次只需整数加法。', 'Starting at 1/1, the difference alternates from −1. Each step uses only integer additions.'), 'k = ' + n);
  } else if (card === OCT) {
    const w = cochain(), t = topology[+belt], xyz = cayley(slopes[n]);
    const sphereCurl = curl(w, false), fieldCurl = belt ? curl(w, true) : sphereCurl;
    const ratio = t.kernel + ' / ' + gradients.size + ' = ' + t.h1;
    const active = arcs.flatMap((_, i) => bit(w, i) ? [i] : []);
    readouts('64 → 4096 → ' + 2 ** t.faces + ' |H¹| = ' + t.h1 + ' d₁(' + w + ') = ' + fieldCurl, [
      ['|H¹| = |ker d₁| / |im d₀|', ratio], [L('面数 · d₁d₀ = 0', 'Faces · d₁d₀ = 0'), t.faces + ' · ' + t.exact + ' / 64'],
      [L('置 1 的弧', 'Active arcs'), w + ' ↔ {' + active.join(', ') + '}'],
      [L('梯度 · 两孔环量', 'Gradient · rim parities'), Number(gradients.has(w)) + ' · ' + tuple([bit(sphereCurl, 0), bit(sphereCurl, 7)])],
      [slopeName(n) + ' → (X, Y, R)', tuple(xyz)], ['X² + Y² = R²', xyz[0] ** 2 + xyz[1] ** 2 + ' = ' + xyz[2] ** 2]],
    L('切换 2113 与顶点势的梯度，比较六面和八面上的旋度。', 'Switch between 2113 and a potential gradient. Compare curl on six and eight faces.'), 'd₁ = ' + fieldCurl);
  } else {
    const x = n - 4, [a, d, c] = jet(x);
    readouts('x = ' + x + ' (P, P′, P″) = ' + tuple([a, d, 2 * c]), [
      ['P(x)', a], ['P′ = 4x³ − 6x + 5', d], ['P<sup>[2]</sup> = 6x² − 3', c],
      ['P″ = 2 P<sup>[2]</sup>', 2 * c], [L('射流系数', 'Jet coefficients'), tuple([a, d, c])]],
    L('在 x⁴ − 3x² + 5x + 7 中代入 x + η。每次相乘只留前三项。', 'Substitute x + η into x⁴ − 3x² + 5x + 7. Keep three terms after each multiplication.'), 'P′ = ' + d);
  }
}

// Fit in the space between the HUD bands. Pan only when zoom would push
// the draggable selection under a caption or outside the viewport.
const { add, scale, lerp, slerp, unit } = kit.v3;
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
  // Center the projected bounds, even for an asymmetric quartic.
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

const lattice = words.map(x => lanes(x).map(q => q - 1.5));
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
const tau = 2 * Math.PI;
const samples = (count, f) => indices(count + 1).map(i => f(i / count));
const circle = (center, radius, angle) => add(center, [radius * Math.cos(angle), 0, radius * Math.sin(angle)]);
// Use opposite margins, or five evenly spaced slots for the gears,
// within the live HUD bounds. The gear rows alternate above and below.
function label(key, point, text, side, level, color, cls) {
  const span = band.bottom - band.top - 34;
  if (TRV.thumbMode || span < 0 || sc.cam.zoom > 1.05) return;
  // sc.tag updates its keyed DOM node in place and returns nothing.
  const tag = (x, y) => sc.tag(key, [x, y], text, 'num backed label-' + key + ' ' + cls, { screen: true });
  tag(sc.cx, sc.cy);
  const el = stage.querySelector('.label-' + key);
  const w = el.offsetWidth / 2, h = el.offsetHeight / 2;
  const inset = sc.W < 540 ? 40 : 58;
  const sides = card === CRT ? [0] : [side, -side];
  for (const edge of sides) for (const row of [level, 1 - level, 0.5]) {
    const slot = edge === 0 ? (key + 0.5) * sc.W / 5 : edge < 0 ? inset : sc.W - inset;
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

function latticeScene() {
  const h = flats[n], image = images.get(h), other = core.includes(h) ? images.get(q) : [];
  const anchor = apply(h, 42);
  const at = fit(corners.map(c => scale(c, 1.74)), image.length === 1 ? 36 : 11, lattice[anchor]);
  const point = w => at(lattice[w]);
  for (const step of [1, 4, 16]) {
    for (const w of words) if (!(w & (3 * step))) {
      const end = w + 3 * step;
      const fixed = image.includes(w) && image.includes(end);
      sc.line([point(w), point(end)], { color: fixed ? cyan : P.violet,
        width: fixed ? 2.8 : 1.1, alpha: fixed ? 1 : 0.52 });
    }
  }
  // Connect each corner to its projection. On a homogeneous flat,
  // magenta shows Q instead and the shared sites are outlined.
  if (!other.length) {
    for (const x of [0, 3, 12, 15, 48, 51, 60, 63]) {
      const y = apply(h, x);
      if (x !== y) sc.arrow(point(x), at(lerp(lattice[x], lattice[y], 0.78)),
        { color: magenta, width: 2.7, headSize: 11 });
    }
  }
  blocks(lattice.map((p, w) => [p, image.includes(w) ? 0.23 : 0.19,
    image.includes(w) ? cyan : other.includes(w) ? magenta : P.violet]), at);
  for (const x of other) if (image.includes(x)) {
    sc.ring(front(point(x), 2), { key: 'meet-' + x, color: magenta, r: x === anchor ? (TRV.thumbMode ? 12 : 25) : 7 });
  }
  if (image.length === 1) sc.ring(front(point(anchor), 2), { color: cyan, r: 32 });
  const x = image[image.length - 1];
  label('flat', point(x), '|P| = ' + image.length, 1, 0.09, cyan, 'c-cy');
  label('image', point(anchor), '42 → ' + anchor, -1, 0.91, sigma, '');
  return point(anchor);
}

// A gear is a closed annulus extruded along y. One raised sector per
// residue. The two hands share the same zero at twelve o'clock.
function gearScene() {
  const r = parallel(n, b);
  const centers = primes.map((_, i) => [(i - 2) * 1.55, 0, i % 2 ? -0.58 : 0.58]);
  const tooth = (i, t, radius, y = 0) => circle(add(centers[i], [0, y, 0]), radius, tau * (0.25 - t / primes[i]));
  const rim = (i, k) => tooth(i, k, 0.88);
  const bounds = centers.flatMap((c, i) => samples(32, t => rim(i, t * primes[i])));
  const anchorR = sc.W < 540 ? 1.04 : 0.94;
  bounds.push(...samples(32, t => tooth(4, t * 13, anchorR, -0.19)));
  const anchor = tooth(4, n % 13, anchorR, -0.19);
  const at = fit(bounds, sc.W < 540 ? 22 : 26, anchor);
  const hub = at([0, 0, -0.86]);
  primes.forEach((p, i) => {
    const vertices = [], faces = [];
    const profile = [[-0.5, 0.72], [-0.32, 0.72], [-0.24, 0.88], [0, 0.88], [0.24, 0.88], [0.32, 0.72]];
    for (let j = 0; j < p; j++) {
      for (const [offset, radius] of profile) {
        const base = vertices.length;
        for (const [rad, y] of [[radius, -0.13], [radius, 0.13], [0.46, 0.13], [0.46, -0.13]]) {
          vertices.push(at(tooth(i, j + offset, rad, y)));
        }
        const next = (base + 4) % (4 * profile.length * p);
        for (let k = 0; k < 4; k++) {
          const l = (k + 1) % 4;
          faces.push([base + k, base + l, next + l, next + k]);
        }
      }
    }
    sc.poly('gear' + p, { vertices, faces }, { color: P.violet, edges: false });
    const c = at(add(centers[i], [0, -0.16, 0]));
    sc.line([c, hub], { color: P.violet, width: 2 });
    sc.line([at(tooth(i, 0, 0.57, -0.15)), at(tooth(i, 0, 0.85, -0.15))], { color: sigma, width: 3 });
    for (const [name, val, radius, y, color] of [
      ['sum', r.sums[i], 0.72, -0.16, cyan], ['product', r.products[i], 0.42, -0.24, magenta],
    ]) {
      const tip = at(tooth(i, val, radius, y));
      sc.tube(name + p, [c, tip], { color, width: 4 });
      sc.bead(tip, { key: name + p + '-' + val, color, r: 4 });
    }
    sc.bead(c, { color: P.violet, r: 3, glow: 0.1 });
    label(i, at(tooth(i, i % 2 ? p / 2 : 0, 0.83)), 'ℤ' + ['₂', '₃', '₅', '₇', '₁₃'][i], 0, i % 2, sigma, '');
  });
  sc.ring(hub, { key: r.overflow ? 'carry' : 'local', color: r.overflow ? magenta : P.violet, r: 12 });
  if (r.overflow) sc.bead(hub, { color: P.violet, r: 6, glow: 0.1 });
  sc.line([at(tooth(4, n % 13, 0.85, -0.17)), at(anchor)], { color: amber, width: 2 });
  return at(anchor);
}

function tunnelScene() {
  // Show a common log scale for all eight depths. Future layers start
  // as faint guides, the current layer has the thickest rim.
  const layers = indices(8).map(k => {
    const r = bracket(k);
    return { ...r, y: (k - 3.5) * 0.76, radius: 1.95 - 0.12 * Math.log(r.denominator) };
  });
  const rim = (k, angle) => circle([0, layers[k].y, 0], layers[k].radius, angle);
  const anchor = rim(n, n % 2 ? 0 : tau / 2);
  const at = fit(layers.flatMap((_, k) => samples(48, t => rim(k, t * tau))), 20, anchor);
  const wall = layers.map((_, k) => samples(72, t => at(rim(k, tau * t))));
  sc.surface('tunnel', wall, { color: P.violet, alpha: 0.15,
    grid: { every: [6, 1], color: P.violet, alpha: 0.38 } });
  layers.forEach((_, k) => {
    for (const side of [-1, 1]) {
      const pts = samples(48, t => at(rim(k, (t * 0.5 + (side < 0 ? 0.25 : -0.25)) * tau)));
      sc.tube('gate' + k + '/' + side, pts, { color: side < 0 ? cyan : magenta,
        width: k === n ? 10 : 5, alpha: k === n ? 1 : k < n ? 0.62 : 0.16 });
    }
  });
  const left = at(rim(n, tau / 2)), right = at(rim(n, 0));
  sc.line([left, right], { color: sigma, width: 2 });
  sc.bead(at([0, layers[n].y, 0]), { color: sigma, r: 5 });
  label('lower', left, fraction(layers[n].low), -1, 0.85, cyan, 'c-cy');
  label('upper', right, fraction(layers[n].high), 1, n >= 5 ? 0.85 : 0.15, magenta, 'c-mg');
  return at(anchor);
}

function octahedronScene() {
  const w = cochain(), center = [1.13, 0, 0], dial = [-1.32, 0, 0];
  const poles = axes.flatMap(v => [scale(v, -1), v]);
  // Orient the (+,+,+) aperture towards the viewer.
  const transform = p => add(center, scale(kit.v3.rot(p, axes[2], -2.05), 1.26));
  const rational = slopes.map(pair => {
    const [x, y, r] = cayley(pair);
    return add(dial, [0.86 * x / r, 0, 0.86 * y / r]);
  });
  const ring = samples(72, t => circle(dial, 0.86, tau * t));
  const at = fit(ring.concat(corners.map(c => add(center, scale(c, 1.05)))), 16, rational[n]);
  sc.tube('circle', ring.map(at), { color: P.violet, width: 6 });
  sc.line([at(circle(dial, 0.86, 0)), at(dial)], { color: sigma, width: 2 });
  rational.forEach((p, i) => {
    const color = i === 2 ? magenta : cyan;
    sc.line([at(dial), at(p)], { color, width: 2.5 });
    sc.bead(at(p), { key: 'cayley-' + i, color, r: 5 });
  });
  const sphere = p => at(transform(p));
  octants.forEach(([a, b, c], i) => {
    if (belt && (i === 0 || i === 7)) return;
    sc.surface('face' + i, (u, v) => sphere(slerp(slerp(poles[a], poles[b], u), poles[c], v)),
      { nu: 16, nv: 16, color: i === 0 || i === 7 ? magenta : P.violet, alpha: 0.58,
        grid: { every: [4, 4], color: ink, alpha: 0.12 } });
  });
  arcs.forEach(([a, b], i) => {
    const active = bit(w, i);
    const pts = samples(32, t => sphere(slerp(poles[a], poles[b], t)));
    sc.tube('arc' + i, pts, { color: active ? magenta : cyan, width: active ? 8 : 3.5 });
    if (active) sc.bead(pts[16], { key: 'arc-' + i, color: magenta, r: 6 });
  });
  poles.forEach((p, i) => sc.bead(sphere(p), { key: 'pole-' + i,
    color: !useWitness && bit(phi, i) ? magenta : P.violet, r: 5, glow: 0.1 }));
  label('point', at(rational[n]), slopeName(n), -1, 0.88, sigma, '');
  label('class', sphere(unit([1, 1, 1])), '|H¹| = ' + topology[+belt].h1, 1, 0.92, magenta, 'c-mg');
  return at(rational[n]);
}

function jetScene() {
  const x = n - 4, [a, d, c] = jet(x);
  // An affine chart centered on x keeps steep tangents legible. The
  // transverse direction separates the two sides of the quadratic band.
  const extent = 1.75;
  const f = h => jet(x + h)[0] - a;
  const quad = h => h * (d + h * c);
  const height = Math.max(...[-extent, extent].flatMap(h => [Math.abs(f(h)), Math.abs(quad(h)), Math.abs(d * h)]));
  const chart = (h, z, v = 0) => [h, v, 1.72 * z / height];
  const curve = samples(96, t => chart((2 * t - 1) * extent, f((2 * t - 1) * extent)));
  const corners = [-extent, extent, 0].flatMap(h => [chart(h, d * h), chart(h, quad(h), 0.48), chart(h, quad(h), -0.48)]);
  const at = fit(curve.concat(corners), 14, [0, 0, 0]);
  sc.surface('quadratic', (h, v) => at(chart(h, quad(h), v)), {
    u: [-extent, extent], v: [-0.48, 0.48], nu: 64, nv: 8,
    color: magenta, alpha: 0.7, grid: { every: [8, 4], color: ink, alpha: 0.28 },
  });
  sc.tube('quartic', curve.map(at), { color: cyan, width: 7 });
  for (const v of [-0.48, 0.48]) {
    sc.line(samples(64, t => {
      const h = (2 * t - 1) * extent;
      return at(chart(h, quad(h), v));
    }), { color: magenta, width: 2 });
  }
  const tangent = h => at(chart(h, h * d));
  sc.line([tangent(-extent), tangent(0)], { color: sigma, width: 2, dash: [5, 4] });
  sc.arrow(tangent(0), tangent(extent), { color: sigma, width: 3.5, headSize: 14 });
  label('quartic', tangent(0), "P(" + x + ") = " + a, -1, 0.08, cyan, 'c-cy');
  label('slope', tangent(extent), "P′(" + x + ") = " + d, 1, 0.92, sigma, '');
  return tangent(0);
}

function trend() {
  if (!$('trend').clientWidth) return;
  if (card === CRT) {
    const r = parallel(n, b);
    const g = kit.plot($('trend'), { x: [0, 5], y: [0, 2], pad: [8, 8, 3, 3] });
    for (const [j, row] of [r.sums, r.products].entries()) {
      row.forEach((v, i) => {
        const y = 1.5 - j, color = j ? magenta : cyan;
        g.rect(i + 0.03, y - 0.43, i + 0.97, y + 0.43, color, { alpha: 0.2 });
        g.text(i + 0.5, y, v + ' / ' + primes[i], ink, { align: 'center' });
      });
    }
    return;
  }
  if (card === FLAT || card === OCT) {
    const row = card === FLAT ? counts : indices(topology[+belt].faces).map(i => bit(curl(cochain(), belt), i));
    const max = card === FLAT ? 64 : 1;
    const g = kit.plot($('trend'), { x: [0, row.length], y: [0, max], pad: [6, 6, 6, 6] });
    row.forEach((v, i) => {
      const selected = card === FLAT ? i === rank(flats[n]) : v;
      g.rect(i + 0.05, 0, i + 0.95, max, P.violet, { alpha: 0.26 });
      g.rect(i + 0.05, 0, i + 0.95, v, selected ? magenta : cyan, { alpha: 0.48 });
      g.text(i + 0.5, max / 2, card === FLAT ? i + 'D · ' + v : String(v), sigma, { align: 'center' });
    });
    return;
  }
  const ys = indices(presets[card].max + 1).map(i => card === JET ? jet(i - 4)[1] : -Math.log10(bracket(i).denominator));
  const g = kit.plot($('trend'), { x: [0, ys.length - 1], y: [Math.min(...ys), Math.max(...ys)], pad: [14, 14, 8, 8] });
  g.line(ys.map((y, i) => [i, y]), P.violet, { width: 2 });
  ys.forEach((y, i) => g.dot(i, y, i === n ? amber : cyan, i === n ? 6 : 3));
}

function selected(button) {
  const data = button.dataset;
  if (data.flat) return +data.flat === flats[n];
  if (data.pair) return data.pair === [n, b].join(',');
  if (data.belt) return +data.belt === +belt;
  if (button.id === 'field') return useWitness;
  return +data.tick === n;
}
function update() {
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    button.setAttribute('aria-pressed', selected(button));
  }
  $('tick').value = n;
  $('slider').value = card === JET ? n - 4 : n;
  $('tick').setAttribute('aria-valuetext', value(n));
  $('slider').setAttribute('aria-valuetext', value(n));
  $('selected').textContent = value(n);
  handle.setAttribute('aria-valuemax', presets[card].max);
  handle.setAttribute('aria-valuenow', n);
  handle.setAttribute('aria-valuetext', value(n));
  handle.title = param() + ' · ' + value(n);
  if (card === FLAT) {
    $('boolP').value = core.includes(flats[n]) ? flats[n] : '';
    $('boolQ').value = q;
    $('legend').children[1].lastChild.textContent = core.includes(flats[n]) ? 'Q' : L('投影', 'Projection');
  } else if (card === CRT) {
    $('operandA').value = n;
    $('operandB').value = $('rangeB').value = b;
  } else if (card === OCT) {
    $('phi').value = phi;
    $('phiValue').textContent = phi;
    $('field').textContent = useWitness ? '2113' : 'd₀φ';
    $('field').setAttribute('aria-label', L('切换 2113 与梯度 d₀φ', 'Toggle 2113 and d₀φ gradient'));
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
  $('counts').textContent = L('幂等投影 ', 'Idempotents ') + counts.join(' + ') + ' = ' + flats.length +
    ' · φ(' + modulus + ') = ' + units + ' · d₁d₀ = 0 × ' + topology[0].exact + '/64 · |H¹| = ' +
    topology.map(t => t.h1).join(' → ');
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
    q = 1280;
    b = 2026;
    belt = true;
    phi = 21;
    useWitness = true;
    $('boolean').hidden = id !== FLAT;
    $('operands').hidden = id !== CRT;
    $('potential').hidden = id !== OCT;
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    n = play ? 0 : p.still;
    clock.rate = p.rate;
    clock.setMax(p.max, true);
    clock.set(n, true);
    $('slider').min = id === JET ? -4 : 0;
    $('slider').max = id === JET ? 4 : p.max;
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
  if (data.pair) [n, b] = data.pair.split(',').map(Number);
  else if (data.flat) n = flats.indexOf(+data.flat);
  else if (data.belt) belt = Boolean(+data.belt);
  else if (button.id === 'field') useWitness = !useWitness;
  else n = +data.tick;
  clock.set(n, true);
  update();
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = reset;
$('tick').oninput = e => seek(+e.target.value);
$('slider').oninput = e => seek(+e.target.value + (card === JET ? 4 : 0));
$('boolP').add(new Option('—', ''));
$('boolP').options[0].disabled = true;
for (const h of core) {
  for (const id of ['boolP', 'boolQ']) $(id).add(new Option(String(h), h));
}
$('boolP').onchange = e => seek(flats.indexOf(+e.target.value));
$('boolQ').onchange = e => {
  clock.pause();
  q = +e.target.value;
  if (!core.includes(flats[n])) seek(flats.indexOf(320));
  else update();
};
for (const id of ['operandA', 'operandB', 'rangeB', 'phi']) {
  const input = $(id);
  input.oninput = () => {
    clock.pause();
    if (!input.value || !input.validity.valid) return;
    if (id === 'operandA') seek(+input.value);
    else {
      if (id === 'phi') {
        phi = +input.value;
        useWitness = false;
      } else b = +input.value;
      update();
    }
  };
  input.onblur = update;
}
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
cards.pick(cards.initial(FLAT));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.PILLARS_DEBUG = Object.freeze({
  get state() { return { card, n, q, b, belt, phi, useWitness, t: clock.t, playing: clock.playing }; },
  get audit() { return structuredClone({ flats, images: flats.map(h => images.get(h)), counts, core, weights, units, topology, arcs, slopes }); },
  star, booleanPair, klein, residues, reconstruct, parallel, bracket, gradient, curl, cayley, compose, jet,
});
