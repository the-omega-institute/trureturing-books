/* §39.15 / A194. Exact arithmetic feeds every NUM readout. Rendering has its own coordinates. */
export const PRESETS = Object.freeze([
  "sphereless-cayley-waist-and-3d-duality",
  "core-field-and-shell-chair44-now42",
  "throat-klein16-spinor-wall-breaking",
  "rank-collapse-12to3plus9-and-sedenion42",
  "sectors-1-14-49-primes-logics-oqrc-duality"
]);
const [waistId, shellId, throatId, rankId, sectorsId] = PRESETS;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const axes = range(3);
const basis = axes.map((i) => axes.map((j) => Number(i === j)));
const cube = (n) => range(n).flatMap((z) => range(n).flatMap((y) => range(n).map((x) => [x, y, z])));

function gcd(a, b) {
  while (b !== 0n) [a, b] = [b, a % b];
  return a < 0n ? -a : a;
}

function q(n, d = 1n) {
  const divisor = gcd(n, d) * (d < 0n ? -1n : 1n);
  return [n / divisor, d / divisor];
}
const add = ([a, b], [c, d]) => q(a * d + c * b, b * d);
const neg = ([a, b]) => [-a, b];
const sub = (a, b) => add(a, neg(b));
const mul = ([a, b], [c, d]) => q(a * c, b * d);
const div = (a, [c, d]) => mul(a, [d, c]);
const less = ([a, b], [c, d]) => a * d < c * b;
const sum = (values) => values.reduce(add, q(0n));
const dot = (a, b) => sum(a.map((v, i) => mul(v, b[i])));
const norm2 = (a) => dot(a, a);
const rational = (values) => values.map((v) => q(BigInt(v)));
const unit = q(1n);
const textQ = ([n, d]) => d === 1n ? String(n) : n + '/' + d;
const tupleQ = (values) => '(' + values.map(textQ).join(', ') + ')';
const hex = (word) => '0x' + word.toString(16).toUpperCase();

function choose(n, k) {
  if (k > n) return 0;
  let result = 1n;
  for (let i = 1; i <= k; i++) result = result * BigInt(n - i + 1) / BigInt(i);
  return Number(result);
}

export function cayley(u) {
  const r2 = norm2(u);
  const scale = add(unit, r2);
  return [div(sub(unit, r2), scale), ...u.map((x) => div(mul(q(2n), x), scale))];
}

export function kleinZoomStep(word, generations = 10) {
  const width = BigInt(generations) * 6n;
  const mask = (1n << width) - 1n;
  return ((word << 6n | word >> (width - 6n)) & mask) ^ mask;
}

const packMorton = (digits) => digits.reduce((word, digit, i) => word | digit << (2 * i), 0);
const unpackMorton = (word) => axes.map((i) => word >> (2 * i) & 3);
const shellWords = cube(4).map(packMorton);
const diagonalWords = shellWords.filter((word) => unpackMorton(word).every((d) => (d >> 1) === (d & 1)));
const past = shellWords.filter((word) => unpackMorton(word).every((d) => (d & 1) === 0));
const goal = shellWords.filter((word) => unpackMorton(word).every((d) => (d >> 1) === 1));
const present = past.filter((word) => goal.includes(word));
const now = present[0];
const antipode = packMorton(unpackMorton(now).map((d) => d ^ 3));

function zip3([[ax, ay, az], [bx, by, bz]]) {
  return [[ax, bx], [ay, by], [az, bz]];
}

function unzip3([[ax, bx], [ay, by], [az, bz]]) {
  return [[ax, ay, az], [bx, by, bz]];
}

function wiringAudit(leftSize, rightSize) {
  let groupInverse = 0;
  let axisInverse = 0;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  for (const left of cube(leftSize)) for (const right of cube(rightSize)) {
    const grouped = [left, right];
    if (same(unzip3(zip3(grouped)), grouped)) groupInverse++;
  }
  for (const digits of cube(leftSize * rightSize)) {
    const pairs = digits.map(d => [d % leftSize, Math.floor(d / leftSize)]);
    if (same(zip3(unzip3(pairs)), pairs)) axisInverse++;
  }
  return { total: (leftSize * rightSize) ** 3, groupInverse, axisInverse };
}

function reciprocal(radius) {
  const outer = rational([2, 3, 6]).map(x => mul(x, q(BigInt(radius), 7n)));
  const outerNorm = norm2(outer);
  const inner = outer.map((x) => div(x, outerNorm));
  const outerImage = cayley(outer);
  const innerImage = cayley(inner);
  return { outer, inner, outerNorm, innerNorm: norm2(inner), outerImage, innerImage,
    identified: innerImage.every((v, i) => textQ(v) === textQ(i ? outerImage[i] : neg(outerImage[i]))),
    imageNorms: [norm2(outerImage), norm2(innerImage)] };
}
function auditWaist() {
  const farA = rational([1000, 0, 0]);
  const farB = rational([1000, 500, 0]);
  const farDistance = div(norm2(farA.map((x, i) => sub(x, farB[i]))),
    mul(add(unit, norm2(farA)), add(unit, norm2(farB))));
  const dimensions = range(8).map((i) => i + 1).map((d) => ({ d, pairs: choose(d, 2) }));
  const quarterArc = q(1n, 2n);
  const excess = sub(sum(axes.map(() => quarterArc)), unit);
  const octant = div(excess, q(4n));
  const cross = ([x, y, z], [a, b, c]) => [(y & c) ^ (z & b), (z & a) ^ (x & c), (x & b) ^ (y & a)];
  const crossBasis = axes.map((i) => cross(basis[i], basis[(i + 1) % basis.length]));
  const generations = 10;
  const word = range(generations).reduce((w, i) => (w << 6n) | BigInt(i % 2 ? antipode : now), 0n);
  const stepped = kleinZoomStep(word, generations);
  return {
    wiring: [wiringAudit(2, 2), wiringAudit(8, 2)],
    dimensions, quarterArc, excess, octant, crossBasis, ...reciprocal(7),
    farDistance, belowHorizon: less(farDistance, octant), generations, word, stepped, delta: stepped - word
  };
}

function cellComplex(faces) {
  const vertices = new Set(faces.flat());
  const edges = new Map();
  faces.forEach((face, f) => face.forEach((a, i) => {
    const b = face[(i + 1) % face.length];
    const key = a < b ? a + '/' + b : b + '/' + a;
    if (!edges.has(key)) edges.set(key, []);
    edges.get(key).push({ f, sign: a < b ? 1 : -1 });
  }));
  const boundaries = Array.from(edges.values());
  const assignments = 2 ** faces.length;
  let orientations = 0;
  for (let bits = 0; bits < assignments; bits++) {
    if (boundaries.every((edge) => edge.reduce((s, { f, sign }) => s + (bits & (1 << f) ? -sign : sign), 0) === 0)) {
      orientations++;
    }
  }
  return {
    V: vertices.size, E: edges.size, F: faces.length, chi: vertices.size - edges.size + faces.length,
    orientations, assignments, mod2Closed: boundaries.every((edge) => edge.length % 2 === 0), faces
  };
}

const sphere = cellComplex(cube(2).map((bits) => {
  const face = bits.map((bit, i) => 2 * i + bit);
  if (bits.reduce((a, b) => a ^ b, 0)) [face[1], face[2]] = [face[2], face[1]];
  return face;
}));

// The Morton diagonal is an algebraic core. The removed upper corner is its separate chair dissection.
const cubeCells = cube(4);
const coreCells = cubeCells.filter((cell) => cell.every((v) => v >= 2));
const skeleton = cubeCells.filter((cell) => cell.some((v) => v < 2));
const innerCorner = (cell) => cell.every((v) => v === 1 || v === 2);
const chairGroups = [skeleton.filter(innerCorner), ...cube(2).filter((bits) => bits.some((v) => !v)).map((bits) =>
  skeleton.filter((cell) => !innerCorner(cell) && cell.every((v, i) => (v >> 1) === bits[i])))];

const sightlines = [
  [[0, 0, 1], 1], [[3, 4, 0], 5], [[2, 2, 1], 3], [[2, 3, 6], 7]
].map(([nums, den]) => nums.map((v) => q(BigInt(v), BigInt(den))));
const sightlineAudit = sightlines.map((n) => {
  const depths = basis.map((axis) => dot(rational(axis), n));
  const screen = basis.map((axis, i) => rational(axis).map((v, j) => sub(v, mul(depths[i], n[j]))));
  const lines = sum(screen.map(norm2));
  const point = norm2(depths);
  return { n, norm: norm2(n), screen, depths, lines, point, total: add(lines, point) };
});

const reflectU = (u) => (4 - u) % 4;
export const monodromy = ([u, v]) => [reflectU(u), v];
function kleinVertex(u, v) {
  return 4 * (v % 4) + (v === 4 ? reflectU(u % 4) : u % 4);
}
const throatVertices = range(16).map((i) => [i % 4, i >> 2]);
const klein = cellComplex(throatVertices.map(([u, v]) =>
  [[u, v], [u + 1, v], [u + 1, v + 1], [u, v + 1]].map(([x, y]) => kleinVertex(x, y))));
const returns = throatVertices.map((vertex) => monodromy(vertex)[0] === vertex[0] ? 1 : 2);
const spine = returns.filter((turns) => turns === 1).length;
const wall = returns.length - spine;
const clifford = range(5).map((grade) => choose(4, grade));
const vierbein = [choose(4, 1) + choose(4, 2), choose(4, 2)];

function jetProduct(a, b) {
  return a.map((_, k) => sum(a.slice(0, k + 1).map((v, i) => mul(v, b[k - i]))));
}
const eta = rational([0, 1, 0]);
const etaSquared = jetProduct(eta, eta);
const etaCubed = jetProduct(etaSquared, eta);
export function kappaJetAt(t) {
  const tJet = [q(BigInt(t)), unit, q(0n)];
  const denominator = jetProduct(tJet, tJet);
  denominator[0] = add(denominator[0], unit);
  const inverse = [div(unit, denominator[0])];
  for (let k = 1; k < denominator.length; k++) {
    inverse.push(neg(div(sum(inverse.map((v, i) => mul(v, denominator[k - i]))), denominator[0])));
  }
  return inverse;
}

// Low-half-first Cayley–Dickson doubling, with eₚe_q supported at p XOR q.
function basisSign(size, p, r) {
  if (size === 1) return 1;
  const half = size >> 1;
  if (p < half) return r < half ? basisSign(half, p, r) : basisSign(half, r - half, p);
  if (r < half) return (r === 0 ? 1 : -1) * basisSign(half, p - half, r);
  return (r === half ? -1 : 1) * basisSign(half, r - half, p - half);
}
const signs = range(16).map((i) => range(16).map((j) => basisSign(16, i, j)));
const dyad = (i, j, sign = 1) => range(16).map((k) => k === i ? 1 : k === 8 + j ? sign : 0);
function sedenionMul(a, b) {
  const result = Array(16).fill(0);
  a.forEach((x, i) => b.forEach((y, j) => { result[i ^ j] += x * y * signs[i][j]; }));
  return result;
}

function dyadRank(i, j) {
  const high = 8 + j;
  // Each low column pairs with exactly one high column. Their two output rows form a disjoint 2×2 block.
  return range(8).reduce((rank, low) => {
    const paired = low ^ i ^ high;
    const determinant = signs[i][low] * signs[i][paired] - signs[high][low] * signs[high][paired];
    return rank + (determinant === 0 ? 1 : 2);
  }, 0);
}
const dyads = range(64).map((k) => ({ i: k >> 3, j: k & 7, rank: dyadRank(k >> 3, k & 7) }));
const rankCounts = {};
for (const { rank } of dyads) rankCounts[rank] = (rankCounts[rank] || 0) + 1;
const a = dyad(1, 2);
const b = dyad(4, 7, -1);
const ab = sedenionMul(a, b);
const leftAssociated = sedenionMul(sedenionMul(a, a), b);
const rightAssociated = sedenionMul(a, ab);

export function piMacro(word) {
  return axes.reduce((macro, i) => macro | ((word >> (4 * i + 3)) & 1) << i, 0);
}
function binaryRank(rows, width) {
  const echelon = [...rows];
  let rank = 0;
  for (let j = 0; j < width; j++) {
    const pivot = echelon.findIndex((row, i) => i >= rank && (row & (1 << j)));
    if (pivot < 0) continue;
    [echelon[rank], echelon[pivot]] = [echelon[pivot], echelon[rank]];
    for (let i = rank + 1; i < echelon.length; i++) {
      if (echelon[i] & (1 << j)) echelon[i] ^= echelon[rank];
    }
    rank++;
  }
  return rank;
}
const width = axes.length * 4;
const projectionRows = axes.map((axis) => range(width).reduce((row, bit) => row | ((piMacro(1 << bit) >> axis) & 1) << bit, 0));
const imageRank = binaryRank(projectionRows, width);
const nullity = width - imageRank;
const parentStates = 2 ** imageRank;
const fiberStates = 2 ** nullity;
const removed = parentStates ** 3 - (parentStates - 1) ** 3;
const squareRoot = range(removed + 1).find((r) => r * r === removed);
const projectionFibers = Array(parentStates).fill(0);
for (const word of range(2 ** width)) projectionFibers[piMacro(word)]++;

const sectorCounts = [0, 0, 0, 0]; // visible, outward, inward, dark
const coreWords = new Set(diagonalWords);
for (const out of shellWords) for (const inside of shellWords) {
  const sector = 2 * Number(!coreWords.has(out)) + Number(!coreWords.has(inside));
  sectorCounts[sector]++;
}
const [visible, outward, inward, dark] = sectorCounts;
const sectorScale = gcd(gcd(BigInt(visible), BigInt(outward + inward)), BigInt(dark));
const ratio = [visible, outward + inward, dark].map((n) => Number(BigInt(n) / sectorScale));
const prime = (n) => n >= 2 && range(n - 2).every((i) => n % (i + 2) !== 0);
const primeRange = range(15).map((i) => i + 2).filter(prime);
const smoothFactors = [2, 3];
const smoothNumbers = range(15).map((i) => i + 2).filter((n) => {
  let remaining = BigInt(n);
  for (const p of smoothFactors.map(BigInt)) while (remaining % p === 0n) remaining /= p;
  return remaining === 1n;
});
const remainderPrimes = primeRange.filter((p) => !smoothNumbers.includes(p));
const hubPrimes = range(width + 1).map((i) => i + 1).filter((p) => prime(p) && width % (p - 1) === 0);
const hub = hubPrimes.reduce((product, p) => product * p, 1);
const endpointMultiplier = shellWords.length + 1;
const catalanGap = 3 ** 2 - 2 ** 3;
const kleinNegation = (word) => packMorton(unpackMorton(word).map((d) => ((1 ^ (d & 1)) << 1) | (1 ^ (d >> 1))));
const fixedNegations = shellWords.filter((word) => kleinNegation(word) === word);
const classicalFixed = diagonalWords.filter((word) => kleinNegation(word) === word);
const booleanConnectives = 2 ** (2 ** 2);
// Three distinct lines in Q² give the elementary nondistributive subspace-lattice witness.
const zero = 0, xLine = 1, yLine = 2, diagonalLine = 3, plane = 4;
const join = (x, y) => x === y || y === zero ? x : x === zero ? y : plane;
const meet = (x, y) => x === y || y === plane ? x : x === plane ? y : zero;
const distributiveSides = [
  meet(xLine, join(yLine, diagonalLine)), join(meet(xLine, yLine), meet(xLine, diagonalLine))
];

export function mathAudit() {
  return structuredClone({
    waist: waistAudit,
    shell: { sightlines: sightlineAudit, sphere, diagonalWords, coreFraction: q(BigInt(diagonalWords.length), BigInt(shellWords.length)),
      chairFraction: q(BigInt(skeleton.length), BigInt(cubeCells.length)), coreCells, chairGroups, past, goal, present, now, antipode },
    throat: { klein, vertices: throatVertices, returns, spine, wall, clifford, vierbein, monodromy: throatVertices.map(monodromy) },
    rank: { etaCubed, kappaJet: kappaJetAt(1), dyads, rankCounts, witness: { a, b, ab, leftAssociated, rightAssociated },
      width, projectionRows, imageRank, nullity, parentStates, fiberStates, removed, squareRoot, projectionFibers },
    sectors: { visible, outward, inward, dark, balance: outward - inward, ratio, smoothNumbers, remainderPrimes, hubPrimes, hub,
      endpointHub: now * endpointMultiplier, endpointMultiplier, catalanGap, booleanConnectives, fixedNegations, classicalFixed,
      negNow: kleinNegation(now), distributiveSides }
  });
}
const waistAudit = auditWaist();

const percent = (t) => Math.round(100 * t);
const tau = Math.PI * 2;
const numberQ = ([n, d]) => Number(n) / Number(d);
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
const smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t));
const scalePoint = (point, scale) => point.map((v) => v * scale);
const blendPoint = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
const waistPhases = [0.22, 0.68];
const rankPhases = [0.35, 0.60];
const shellPhases = [0.25, 0.58];
const waistTravel = (t) => smooth(t / waistPhases[1]);
const rankDrop = (t) => smooth(t / rankPhases[0]);
const rankMerge = (t) => smooth((t - rankPhases[0]) / (rankPhases[1] - rankPhases[0]));

const stages = {
  [waistId]: {
    title: ['凯莱腰折', 'Cayley waist fold'], still: 1,
    plot: ['两条路径的折叠偏移', 'Separation from the fold'],
    note: ['外点与倒易内点沿两条路径抵达同一点。', 'The outer point and its reciprocal reach the same point along two paths.'],
    phases: [['互为倒易', 'Reciprocal pair'], ['穿腰', 'Through the waist'], ['折叠同一', 'Same folded point']],
    model: ['路径与喉面是示意。凯莱商只识别 w 的两个符号。', 'The paths and throat illustrate the fold. The Cayley quotient identifies the two signs of w.']
  },
  [shellId]: {
    title: ['核心与球壳', 'Core and shell'], still: 1,
    plot: ['线与点的迹之和', 'Line and point traces add to three'],
    note: ['两条线与一个点展开为三个正交圆，每圆分四段。', 'Two lines and a point open into three perpendicular circles, each in four quarters.'],
    phases: [['一点两线', 'One point, two lines'], ['闭合', 'Closure'], ['三圆 · 椅 · 当下', 'Circles · Chairs · Now']],
    model: ['对角态是章中局部经典读出的模型。角块是独立的格点剖分，显示未加手性浮雕的椅骨架。', 'The diagonal states model classical readout. The corner blocks show a separate lattice dissection of the chair skeleton before adding chiral reliefs.']
  },
  [throatId]: {
    title: ['克莱因喉', 'Klein throat'], still: 1,
    plot: ['脊与壁何时回位？', 'When do spine and wall return?'],
    note: ['青色脊点一圈回位，品红壁点需要两圈。', 'Cyan spine points return in one turn. Magenta wall points need two.'],
    phases: [['球壳', 'Sphere'], ['第一圈', 'First turn'], ['一圈后换壁', 'One turn swaps the wall'],
      ['第二圈', 'Second turn'], ['二圈后回位', 'Two turns return']],
    model: ['四维克莱因曲面的三维浸入可自交。反射粘合定义同一格点，品红平面示意章中的海森堡切口模型。', 'The 3D immersion of the Klein surface can self-intersect. The reflected gluing identifies vertices, and the magenta plane depicts the chapter’s Heisenberg cut model.']
  },
  [rankId]: {
    title: ['秩与零空间', 'Rank and nullspace'], still: 1,
    plot: ['哪些位保留到最后？', 'Which bits survive the projection?'],
    note: ['每一束的 512 个原像归到同一个青色输出。', 'All 512 states in each bundle converge on one cyan output.'],
    phases: [['原像', 'Inputs'], ['每轴两位', 'Two bits per axis'], ['每轴一位', 'One bit per axis']],
    model: ['紫色纤维卷曲示意内部静质量与曲率记忆。几何卷曲是模型，纤维大小来自位投影。', 'The curling violet fibers depict internal rest mass and curvature memory. The bit projection gives the fiber size.']
  },
  [sectorsId]: {
    title: ['扇区与对偶', 'Sectors and duality'], still: 1,
    plot: ['每组代表 64 项转移', 'Each group represents 64 transitions'],
    note: ['可见区占一格，双向晕各占七格，暗海占四十九格。', 'One cell is visible, seven each way form the halo, and 49 form the dark sea.'],
    phases: [['可见核心', 'Visible core'], ['双向桥', 'Two bridge directions'], ['相干暗海', 'Coherent dark sea']],
    model: ['可见、桥与暗海是模型中的扇区名称。概率比例来自有限转移表，实测丰度仍待推导。', 'Visible, bridge and dark sea name the model’s sectors. Their proportions come from the finite transition table. Observed abundances remain an open calculation.']
  }
};
const duality = [
  { title: ['原语与度量', 'Primitives and metric'], geometry: ['正交轴与凯莱腰折', 'Orthogonal axes and Cayley fold'], computation: ['无进位型签名与临时图契约', 'Carry-free type signature and temporary chart contracts'] },
  { title: ['第一阶·核心', 'Tier 1 · Core'], geometry: ['三直角八分体与场截面', 'Tri-rectangular octant and field section'], computation: ['剩余态核心与布尔叉积', 'Residual state core and Boolean cross product'] },
  { title: ['第二阶·壳', 'Tier 2 · Shell'], geometry: ['两侧球壳与七格椅', 'Two-sided shell and seven-cell chairs'], computation: ['TENSOR_2C2C / BILOCAL_Q64 位板', 'TENSOR_2C2C / BILOCAL_Q64 bitboards'] },
  { title: ['第三阶·喉', 'Tier 3 · Throat'], geometry: ['单侧克莱因面与旋子回路', 'One-sided Klein surface and spinor loops'], computation: ['超算符与 Posit[X]', 'Superoperators and Posit[X]'] },
  { title: ['跨尺度闭合', 'Cross-scale closure'], geometry: ['父尺度核心与折叠纤维', 'Parent core and folded fibers'], computation: ['SUPEROP_12x5 五环折叠', 'SUPEROP_12x5 five-ring fold'] }
];

const plus = (a, b) => a.map((x, i) => x + b[i]);
const path = (f, n = 72) => range(n + 1).map(i => f(i / n));

// The immersion is shared with the film (model.js, where it is described).
const kleinPoint = globalThis.OKSGKleinPoint;
function throat(scene, color, shape, alpha) {
  scene.surface('klein', (u, v) => shape(u * tau, v * tau), {
    nu: 112, nv: 128, color: color('violet'), back: color('violet'), alpha,
    grid: { every: [28, 32], color: color('ink'), alpha: 0.13 * alpha }, pick: false
  });
}

// Normalize barycentric coordinates to draw only the octant, without a supporting globe.
function simplex(scene, color) {
  const at = p => plus([0, 0, 0.42], scalePoint(p, 0.88 / Math.hypot(...p)));
  scene.surface('octant', (s, t) => at([(1 - s) * (1 - t), s * (1 - t), t]),
    { nu: 40, nv: 36, color: color('cyan'), alpha: 0.48, pick: false });
  for (const i of axes) {
    const a = basis[i], b = basis[(i + 1) % 3], c = basis[(i + 2) % 3];
    scene.tube('quarter-' + i, path(t => at(plus(scalePoint(a, Math.cos(t * tau / 4)),
      scalePoint(b, Math.sin(t * tau / 4)))), 32), { color: color('cyan'), r: 0.014 });
    scene.bead(at(a), { color: color('ink'), r: 4 });
    for (const k of [0.25, 0.5, 0.75]) {
      scene.line(path(t => at(blendPoint(blendPoint(b, c, t), a, k)), 24),
        { color: color('cyan'), alpha: 0.42 });
    }
  }
}

function drawWaist(scene, color, t, pair, sources) {
  simplex(scene, color);
  const shape = (u, v) => plus([0, 0, -0.36], kleinPoint(u, v));
  throat(scene, color, shape, 0.78);
  const images = [pair.outerImage, pair.innerImage];
  const folded = t >= waistPhases[1];
  const ends = images.map((image, i) => {
    const [w, x, y, z] = image.map(numberQ);
    // Both representatives use (|w|, x, y, z) on this illustrative immersion.
    const end = shape(1.85 + Math.atan2(Math.hypot(x, y, z), Math.abs(w)) / 2, Math.atan2(y, x));
    const side = i ? 1 : -1;
    const start = [side * -0.71, side * 0.71, 0.52 + 0.32 * Math.abs(w)];
    sources.push(start);
    const route = f => {
      const p = blendPoint(start, end, f);
      const bend = Math.sin(Math.PI * f);
      return plus(p, [(0.72 - side * 0.41) * bend, (0.72 + side * 0.41) * bend, -0.18 * bend]);
    };
    const ink = color(i ? 'cyan' : 'magenta');
    scene.tube('chart-' + i, path(route), { color: ink, r: 0.018, pick: false });
    scene.bead(start, { color: ink, r: 5 });
    const p = folded ? end : route(waistTravel(t));
    if (!folded) scene.bead(p, { color: ink, r: i ? 6 : 8 });
    return p;
  });
  return ends[0];
}

const voxelOffsets = cube(2).map((p) => p.map((v) => v - 0.5));
const voxelFaces = [[0,2,3,1], [4,5,7,6], [0,1,5,4], [2,6,7,3], [0,4,6,2], [1,3,7,5]];
const shellSets = [past, goal].map((words) => words.map(unpackMorton));

function drawShellLattices(scene, color, chair, meet, fade) {
  const step = 0.24;
  const at = (p, center) => plus(center, p.map((v) => (v - 1.5) * step));
  for (const [i, cells] of [...chairGroups, coreCells].entries()) {
    const middle = axes.map((j) => cells.reduce((sum, p) => sum + p[j] - 1.5, 0) / cells.length);
    const center = plus(chair, scalePoint(middle, 0.13 * fade));
    const mesh = { vertices: [], faces: [] };
    for (const cell of cells) {
      const offset = mesh.vertices.length;
      const p = at(cell, center);
      mesh.vertices.push(...voxelOffsets.map((v) => plus(p, scalePoint(v, step * 0.82))));
      mesh.faces.push(...voxelFaces.map((face) => face.map((v) => offset + v)));
    }
    const core = i === chairGroups.length;
    const role = core ? 'ink' : ['violet', 'blue'][i % 2];
    scene.poly(core ? 'binary-corner' : 'chair-' + i, mesh, {
      color: color(role), alpha: (core ? 0.055 : 0.41) * fade, edges: !core && fade > 0.25 ? color(role) : false,
      pick: false
    });
  }
  for (const cell of cubeCells) scene.bead(at(cell, meet), { color: color('ink'), r: 1.8, alpha: 0.28 * fade });
  for (const [i, cells] of shellSets.entries()) {
    const ink = color(i === 0 ? 'cyan' : 'magenta');
    for (const [j, p] of cells.entries()) {
      if (packMorton(p) !== now) scene.bead(at(p, meet), { color: ink, r: 3.5, alpha: fade });
      for (const q of cells.slice(j + 1)) {
        if (p.filter((v, axis) => v !== q[axis]).length === 1) {
          scene.line([at(p, meet), at(q, meet)], { color: ink, alpha: 0.84 * fade, width: 1.7 });
        }
      }
    }
  }
  const intersection = at(unpackMorton(now), meet);
  scene.bead(intersection, { color: color('amber'), r: 6, alpha: fade });
  scene.tag('now', intersection, String(now), 'num backed c-am', { dx: 17, dy: -10, occlude: false });
}

function drawShell(scene, color, t, sample) {
  const observation = sightlineAudit[sample];
  const n = observation.n.map(numberQ);
  const first = Math.abs(n[2]) < 0.98 ? [-n[1], n[0], 0] : [1, 0, 0];
  const x = scalePoint(first, 1 / Math.hypot(...first));
  const y = [n[1]*x[2]-n[2]*x[1], n[2]*x[0]-n[0]*x[2], n[0]*x[1]-n[1]*x[0]];
  const turn = smooth(t / shellPhases[1]);
  const reveal = smooth((t - shellPhases[0]) / (shellPhases[1] - shellPhases[0]));
  const narrow = scene.W < 540;
  const right = [Math.cos(scene.cam.yaw), -Math.sin(scene.cam.yaw), 0];
  const up = [Math.sin(scene.cam.yaw) * Math.sin(scene.cam.pitch), Math.cos(scene.cam.yaw) * Math.sin(scene.cam.pitch), Math.cos(scene.cam.pitch)];
  const place = (x, y) => plus(scalePoint(right, x), scalePoint(up, y));
  const origin = scalePoint(narrow ? place(-0.55, 0.57) : place(-1.26, 0), reveal);
  const shellPoint = (p) => plus(origin, scalePoint(p, mix(1, 0.50, reveal)));
  const frame = [x, y, n];
  const screen = (a, b) => plus(scalePoint(x, a), scalePoint(y, b));
  if (turn < 1) {
    scene.fan([screen(-0.8,-0.8), screen(-0.8,0.8), screen(0.8,0.8), screen(0.8,-0.8)].map(shellPoint),
      { fill: color('violet'), alpha: 0.26 * (1 - turn) });
    scene.line([scalePoint(n,-1), n].map(shellPoint), { color: color('magenta'), dash: [5,4], alpha: 1 - turn });
    scene.bead(origin, { color: color('magenta'), r: 7 });
  }
  let marker;
  for (const i of axes) {
    const a = frame[i], b = frame[(i + 1) % 3];
    const projected = observation.screen[i].map(numberQ);
    const curve = f => {
      const line = scalePoint(projected, 2 * f - 1);
      const angle = tau * f;
      return shellPoint(blendPoint(line, plus(scalePoint(a, Math.cos(angle)), scalePoint(b, Math.sin(angle))), turn));
    };
    if (projected.some(v => v !== 0) || turn > 0.001) scene.tube('circle-' + i, path(curve),
      { color: color(i === 2 ? 'magenta' : 'cyan'), r: 0.024 });
    for (const j of range(4)) scene.bead(curve(j / 4), { color: color('ink'), r: 4 });
    if (i === 0) marker = curve(t);
  }
  if (turn > 0) {
    for (const [i, bits] of cube(2).entries()) {
      scene.surface('face-' + i, (s, u) => {
        const p = [(1-s)*(1-u), s*(1-u), u].map((v,j) => v * (bits[j] ? 1 : -1));
        return shellPoint(scalePoint(plus(screen(p[0], p[1]), scalePoint(n, p[2])), 1 / Math.hypot(...p)));
      }, { nu: 16, nv: 16, color: color('violet'), alpha: 0.18 * turn, pick: false });
    }
  }
  if (reveal > 0) {
    drawShellLattices(scene, color, narrow ? place(0.54, 0.48) : place(0, 0),
      narrow ? place(0, -0.64) : place(1.27, 0), reveal);
  }
  return marker;
}

function drawThroat(scene, color, t, lens) {
  const twist = smooth(t * 4);
  const shape = (u, v) => {
    const circle = [Math.sin(u) * Math.cos(v), Math.sin(u) * Math.sin(v), Math.cos(u)];
    return blendPoint(circle, kleinPoint(u, v), twist);
  };
  throat(scene, color, shape, 1);
  if (lens === 'model') {
    scene.fan([[-0.86, 0, -0.48], [0.86, 0, -0.48], [0.86, 0, 0.48], [-0.86, 0, 0.48]], {
      fill: color('magenta'), alpha: 0.09, color: color('magenta'), dash: [5, 4], strokeAlpha: 0.55
    });
  }
  if (twist < 1) for (const axis of basis) {
    scene.circle([0,0,0], axis, 1, { color: color('cyan'), width: 2, alpha: 1 - twist });
  }
  const angle = tau * throatTurns(t);
  for (const [u, v] of throatVertices) {
    const mark = shape(u * tau / 4, v * tau / 4);
    scene.bead(mark, { color: color(u === reflectU(u) ? 'cyan' : 'magenta'), r: 4.2 });
  }
  for (const u of [0, Math.PI, tau / 4]) {
    const fixed = u !== tau / 4;
    if (twist > 0.001) scene.tube('loop-' + u, path(s => shape(u, tau * s * (fixed ? 1 : 2)), 144),
      { color: color(fixed ? 'cyan' : 'magenta'), r: 0.016, alpha: twist });
  }
  const marker = shape(tau / 4, angle);
  scene.bead(marker, { color: color('amber'), r: 5.5 });
  return marker;
}

// Group each nibble by its top two bits, then keep only its top bit.
// A bundle has eight intermediate nodes and 64 original words per node.
const bundles = range(parentStates).map(() => range(8).map(() => []));
for (const word of range(1 << width)) {
  const mid = axes.reduce((m, i) => m | ((word >> (4 * i + 2)) & 1) << i, 0);
  bundles[piMacro(word)][mid].push(word);
}
const lane = (i, n) => (i - (n - 1) / 2) / n;
function drawRanks(scene, color, t) {
  const drop = rankDrop(t), merge = rankMerge(t);
  let marker;
  for (const [i, groups] of bundles.entries()) {
    const origin = lane(i, parentStates) * 2.4;
    const output = [origin, 0, -0.85];
    const strands = { vertices: [], faces: [] };
    for (const [j, words] of groups.entries()) {
      const at = f => {
        const merge = rankMerge(f);
        if (f >= rankPhases[1]) return output;
        const twist = 0.65 * Math.sin(f * Math.PI) * Math.cos(j * tau / 8);
        const d = lane(j, 8);
        return [origin + (0.22 * d + twist * 0.16) * (1 - merge),
          (d * 0.74 + twist * 0.32) * (1 - merge), mix(0.85, -0.85, f / rankPhases[1])];
      };
      const p = at(t);
      scene.tube('fiber-' + i + '-' + j, path(f => at(f * rankPhases[1]), 36),
        { color: color('violet'), r: 0.012, alpha: 0.68, pick: false });
      if (t < rankPhases[0]) {
        for (const word of words) {
          const a = axes.map(k => lane((word >> (4 * k)) & 3, 4));
          const v = plus(p, scalePoint([a[0] * 0.046, a[1] * 0.16, a[2] * 0.31], 1 - drop));
          const offset = strands.vertices.length;
          for (const b of basis) strands.vertices.push(plus(v, scalePoint(b, 0.009)), plus(v, scalePoint(b, -0.009)));
          for (const face of sphereFaces) strands.faces.push(face.map(x => offset + x));
        }
      } else if (j === 0 || t < rankPhases[1]) {
        scene.bead(p, { color: color('cyan'), r: 2.6 + 3 * merge });
      }
      if (i === 4 && j === 3) marker = p;
    }
    if (strands.faces.length) scene.poly('words-' + i, strands, { color: color('cyan'), edges: false, alpha: 0.8, pick: false });
    scene.ring(output, { color: color('cyan'), r: 7, normal: scene.facing() });
  }
  return marker;
}
const sphereFaces = cube(2).map(bits => bits.map((b,i) => 2 * i + b));

const sectorRadius = 0.085;
const sectorPoints = range(8).map(x => range(8).map(y =>
  [lane(x,8)*2, lane(y,8)*2, 0.32 * Math.cos(Math.hypot(x,y)/3)]));

function drawSectors(scene, color, t) {
  const selected = Math.min(2, Math.floor(t * 3));
  const roles = ['cyan', 'magenta', 'violet'];
  let marker;
  for (const x of range(8)) for (const y of range(8)) {
    const k = Number(x > 0) + Number(y > 0);
    const p = sectorPoints[x][y];
    const ink = color(roles[k]);
    scene.bead(p, { color: ink, r: scene.unit * sectorRadius, alpha: k === selected ? 1 : 0.65 });
    if (x === (selected ? 4 : 0) && y === (selected === 2 ? 4 : 0)) marker = p;
  }
  for (const [a,b] of [[sectorPoints[1][0], sectorPoints[7][0]], [sectorPoints[0][7], sectorPoints[0][1]]]) {
    scene.arrow(plus(a,[0,0,0.13]), plus(b,[0,0,0.13]), { color: color('ink'), width: 2 });
  }
  return marker;
}

const throatTurns = t => 2 * clamp((t - 0.25) / 0.75);
const midCount = bundles.reduce((count, group) => count + group.length, 0);
const midBits = Math.log2(midCount);
function summary(id, audit, radius, L, sightline) {
  const { waist, shell, throat, rank, sectors } = audit;
  const { lines, point, total } = shell.sightlines[sightline];
  if (id === waistId) return [
    [L('折叠后的点数', 'Points after folding'), waist.identified ? '2 → 1' : '2 → 2'],
    [L('外点与内点的半径', 'Outer and inner radii'), radius + ' ↔ 1/' + radius],
    [L('同一空间坐标', 'Shared spatial coordinates'), tupleQ(waist.innerImage.slice(1))],
    [L('轴数等于坐标面数', 'Axes match coordinate planes'), 'C(d,2) = d ⇔ d = ' +
      waist.dimensions.find(({ d, pairs }) => d === pairs).d + '  (d > 0)'],
    [L('三段四分圆弧围成', 'Enclosed by three quarter arcs'), textQ(waist.octant) + L(' 球面', ' of the sphere')],
    [L('十代缩放的变化', 'Change after zooming'), 'Δ = ' + waist.delta]
  ];
  if (id === shellId) return [
    [L('截面守恒', 'Section total'), textQ(lines) + L(' 线 + ', ' lines + ') + textQ(point) + L(' 点 = ', ' point = ') + textQ(total)],
    [L('核与壳', 'Core and shell'), coreCells.length + ' → ' + cubeCells.length],
    [L('顶点、边、面', 'Vertices, edges, faces'), [sphere.V, sphere.E, sphere.F].join(' · ')],
    [L('每把椅子的格数', 'Cells per chair'), skeleton.length + ' ÷ ' + chairGroups.length + ' = ' + chairGroups[0].length],
    [L('过去与目标的交点', 'Past meets goal'), shell.present.join(', ')]
  ];
  if (id === throatId) return [
    [L('一圈与两圈回位', 'Return in one or two turns'), spine + ' + ' + wall + ' = ' + returns.length],
    [L('壳到喉', 'Shell to throat'), shellWords.length + ' → ' + (2 ** width)],
    [L('欧拉示性数', 'Euler characteristic'), sphere.chi + ' → ' + throat.klein.chi],
    [L('相容的全局定向', 'Compatible orientations'), sphere.orientations + ' → ' + throat.klein.orientations],
    [L('转一圈后交换的壁', 'Walls swapped after a turn'), throat.vertices[1][0] + ' ↔ ' + throat.monodromy[1][0]]
  ];
  if (id === rankId) return [
    [L('每个输出容纳的状态', 'States per output'), '2⁹ = ' + rank.fiberStates],
    [L('保留的位数', 'Bits retained'), [width, midBits, imageRank].join(' → ')],
    [L('输出数与纤维大小', 'Outputs × states per fiber'), parentStates + ' × ' + fiberStates + ' = ' + (1 << width)],
    [L('独立的乘法秩普查', 'Separate multiplication census'), rankCounts[16] + L(' 满秩 · ', ' full · ') + rankCounts[12] + L(' 奇异', ' singular')]
  ];
  return [
    [L('可见、晕、暗海', 'Visible, halo, dark sea'), sectors.ratio.join(' : ')],
    [L('可见转移', 'Visible transitions'), visible],
    [L('流出与流入', 'Outward and inward'), outward + ' ↔ ' + inward],
    [L('暗海转移', 'Dark sea transitions'), dark],
    [L('均匀分布下的净流量', 'Net flow at uniform weights'), sectors.balance],
    [L('否定后不动的当下', 'Now stays fixed under negation'), '¬ₖ(' + now + ') = ' + sectors.negNow]
  ];
}


function algebraText(vector) {
  const terms = [];
  vector.forEach((v, i) => {
    if (v === 0) return;
    const magnitude = Math.abs(v);
    const term = i === 0 ? String(magnitude) : (magnitude === 1 ? '' : magnitude) + 'e' + i;
    terms.push((v < 0 ? '−' : terms.length ? '+' : '') + term);
  });
  return terms.join(' ') || '0';
}

function topologyText({ V, E, F, chi, orientations, assignments }) {
  return 'V=' + V + ' · E=' + E + ' · F=' + F + ' · χ=' + chi + '\nℤ: ' + orientations + ' / ' + assignments.toLocaleString('en-US');
}
const nowText = (word) => word + ' = ' + word.toString(4) + '₄ = ' + word.toString(2).padStart(6, '0') + '₂';
const zoomHex = (word) => '0x' + word.toString(16).toUpperCase().padStart(16, '0');

function readouts(id, audit, sample, L) {
  const { waist, shell, throat, rank, sectors } = audit;
  if (id === waistId) return [
    [L('轴与坐标平面', 'Axes and coordinate planes'), 'd > 0: C(d,2) = d ⇔ d = ' + waist.dimensions.find(({ d, pairs }) => d === pairs).d],
    [L('纯连线往返', 'Wiring round trips'), waist.wiring.map(({ total, groupInverse, axisInverse }) =>
      'unzip₃ ∘ zip₃: ' + groupInverse + '/' + total + '\nzip₃ ∘ unzip₃: ' + axisInverse + '/' + total).join('\n')],
    [L('八分体边界与体角', 'Octant edge and solid angle'), 'E₁/₈ · ' + textQ(waist.octant) + ' · S²\n' + textQ(waist.quarterArc) + ' π = (' + textQ(add(waist.excess, unit)) + ' − 1) π = ' + textQ(waist.excess) + ' π\n' +
      axes.map((i) => 'e' + 'xyz'[i] + ' ×ᴮ e' + 'xyz'[(i + 1) % 3] + ' = e' + 'xyz'[waist.crossBasis[i].indexOf(1)]).join('\n')],
    [L('外图与内图', 'Outer and inner charts'), 'uₒ = ' + tupleQ(waist.outer) + ', ‖uₒ‖² = ' + textQ(waist.outerNorm) +
      '\nuᵢ = ' + tupleQ(waist.inner) + ', ‖uᵢ‖² = ' + textQ(waist.innerNorm)],
    [L('有理腰折商', 'Rational waist quotient'), 'Mₖ = S³(ℚ)/⟨J⟩ · J(w,x) = (−w,x)\nΦ(uₒ) = ' + tupleQ(waist.outerImage) +
      '\nΦ(uᵢ) = ' + tupleQ(waist.innerImage) + '\n‖Φ(uₒ)‖² = ' + textQ(waist.imageNorms[0]) + ' = ‖Φ(uᵢ)‖²' +
      (waist.identified ? '\nJ(Φ(uₒ)) = Φ(uᵢ)' : '')],
    [L('远场弦长平方', 'Far-field chord squared'), '(1000, 0, 0) ↔ (1000, 500, 0)\nd_F² = ' + textQ(waist.farDistance) + (waist.belowHorizon ? ' < ' + textQ(waist.octant) : '')],
    [L('十代缩放', 'Ten-generation zoom'), 'W* = ' + zoomHex(waist.word) + '\nkleinZoomStep(W*) = ' + zoomHex(waist.stepped) + '\nΔ = ' + waist.delta]
  ];
  if (id === shellId) {
    const { n, lines, point, total } = shell.sightlines[sample];
    return [
      [L('用舞台菜单换视线', 'Change sightline on the stage'), 'n = ' + tupleQ(n) + '\n(L_lines, P_point) = ' + tupleQ([lines, point]) + '\n' +
        textQ(lines) + ' + ' + textQ(point) + ' = ' + textQ(total)],
      [L('三圆弧球壳', 'Three-circle shell'), 'S_oct\n' + topologyText(shell.sphere)],
      [L('对角核心与椅骨架', 'Diagonal core and chair skeleton'), shell.diagonalWords.length + ' / ' + shellWords.length + ' = ' +
        textQ(shell.coreFraction) + '\n' + skeleton.length + ' / ' + cubeCells.length + ' = ' + textQ(shell.chairFraction)],
      [L('Chair44 的八分剖分', 'Chair44 octuple dissection'), skeleton.length + ' = ' + chairGroups.length + ' × ' + chairGroups[0].length + '\n' +
        L('中央一把，外侧 ' + (chairGroups.length - 1) + ' 把', 'One central chair and ' + (chairGroups.length - 1) + ' outer chairs')],
      [L('过去 ∩ 未来 · 当下与对径', 'Past ∩ goal · Now and antipode'),
        '{' + shell.present.join(', ') + '}\nNow = ' + nowText(shell.now) + '\n' + L('对径', 'Antipode') + ' = ' + nowText(shell.antipode)]
    ];
  }
  if (id === throatId) return [
    [L('球面与克莱因面的拓扑对照', 'Sphere and Klein surface topology'), 'χ: ' + throat.klein.chi + ' ← ' + shell.sphere.chi +
      '\n' + L('整系数定向数', 'Integral orientations') + ': ' + shell.sphere.orientations + ' → ' + throat.klein.orientations],
    [L('扭接与边界', 'Twist and boundary'), 'K₁₆ · (u, 4) ∼ ((4 − u) mod 4, 0)\n' + topologyText(throat.klein) +
      '\n∂ΣF mod 2 = ' + (throat.klein.mod2Closed ? '0' : '≠ 0')],
    [L('喉的单圈作用', 'One turn around the throat'), 'M₃₆₀(u,v) = ((4 − u) mod 4,v)\n' +
      range(4).map((u) => u + ' ↦ ' + throat.monodromy[u][0]).join('  ·  ')],
    [L('脊点与壁点', 'Spine and wall points'), throat.spine + ' × ' + (360 * throat.returns[0]) + '° · u ∈ {0,2}\n' +
      throat.wall + ' × ' + (360 * throat.returns[1]) + '° · u ∈ {1,3}'],
    [L('维数对照', 'Dimension alignment'), 'Vierbein: ' + throat.vierbein.join(' + ') + ' = ' + throat.vierbein.reduce((a, b) => a + b) +
      '\nCl(1,3): ' + throat.clifford.join(' + ') + ' = ' + throat.clifford.reduce((a, b) => a + b)]
  ];
  if (id === rankId) {
    const { a, b, ab, leftAssociated, rightAssociated } = rank.witness;
    const bIndex = b.findIndex((v) => v !== 0);
    const scalar = leftAssociated[bIndex] / b[bIndex];
    const left = leftAssociated.every((v, i) => v === scalar * b[i]) ? scalar + 'B' : algebraText(leftAssociated);
    return [
      [L('二阶喷射', 'Quadratic jet'), 'ℚ[η]/(η³)\nη³ = ' + tupleQ(rank.etaCubed) + '\nκJetAt(1) = ' + tupleQ(rank.kappaJet)],
      [L('十六元数跨壳乘法', 'Sedenion cross-shell multiplication'), 'eᵢ + e₈₊ⱼ · ' + rank.dyads.length + '\n' +
        rank.rankCounts[16] + ' × rank 16 + ' + rank.rankCounts[12] + ' × rank 12'],
      [L('非结合见证', 'Non-associative witness'), 'A = ' + algebraText(a) + ', B = ' + algebraText(b) +
        '\nAB = ' + algebraText(ab) + '\n(AA)B = ' + left + '  ≠  A(AB) = ' + algebraText(rightAssociated)],
      [L('纯连线右投影', 'Carry-free right projection'), 'π_macro : F₂^' + rank.width + ' → F₂^' + rank.imageRank +
        '\n' + rank.width + ' = rank ' + rank.imageRank + ' + nullity ' + rank.nullity],
      [L('父尺度与纤维', 'Parent scale and fibers'), rank.parentStates + '′ × ' + rank.fiberStates + ' = ' +
        rank.parentStates * rank.fiberStates + '\n' + rank.parentStates + '³ − ' + (rank.parentStates - 1) + '³ = ' +
        rank.removed + ' = ' + rank.squareRoot + '²']
    ];
  }
  return [
    [L('对角 · 混合 · 非对角端点', 'Diagonal · mixed · off-diagonal endpoints'), sectors.visible + ' : [' + sectors.outward + ' + ' + sectors.inward + '] : ' +
      sectors.dark + '\n' + sectors.ratio.join(' : ') + ' · ' + sectors.outward + ' − ' + sectors.inward + ' = ' + sectors.balance],
    [L('光滑数缺口与余项素数', 'Smooth-number gap and remainder primes'), '3² − 2³ = ' + sectors.catalanGap + '\n{' + sectors.remainderPrimes.join(', ') + '} ∩ [2,16]'],
    [L('冯·施陶特–克劳森枢纽', 'Von Staudt–Clausen hub'), shell.now + ' × ' + sectors.endpointMultiplier + ' = ' +
      sectors.hubPrimes.join(' × ') + ' = ' + sectors.hub + ' = ' + hex(sectors.hub)],
    [L('四种逻辑', 'Four logics'), L('布尔：', 'Boolean · ') + sectors.booleanConnectives + L(' 个二元联结词', ' binary connectives') +
      '\n' + L('正交模：分配律两侧维数 ', 'Orthomodular · distributivity dimensions ') + sectors.distributiveSides.join(' ≠ ') +
      '\n' + L('次协调', 'Paraconsistent') + ' · ¬ₖ(' + shell.now + ') = ' + sectors.negNow +
      '\n' + L('不动点 ', 'Fixed points ') + sectors.fixedNegations.length + ' · ' + L('经典 ', 'classical ') + sectors.classicalFixed.length +
      '\n' + L('非结合 · (AA)B ≠ A(AB)', 'Non-associative · (AA)B ≠ A(AB)')],
  ];
}

const legends = {
  [waistId]: ['三条直角弧 · 同一折点', 'Three quarter arcs · one folded point'],
  [shellId]: ['八把七格椅 · 青：过去 · 品红：目标', 'Eight seven-cell chairs · Cyan past · Magenta goal'],
  [throatId]: ['青色脊 · 品红壁', 'Cyan spine · magenta wall'],
  [rankId]: ['青色输出 · 紫色纤维', 'Cyan outputs · violet fibers'],
  [sectorsId]: ['青色可见 · 品红晕 · 紫色暗海', 'Cyan visible · magenta halo · violet sea']
};
const cameras = {
  [waistId]: [-2.356, 0.28], [shellId]: [-2.09, 0.48], [throatId]: [-Math.PI / 4, -1.4],
  [rankId]: [-0.16, 0.24], [sectorsId]: [-0.12, 1.15]
};

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const audit = mathAudit();
  const state = { preset: waistId, t: 1, radius: 7, sightline: 0, tier: 0, lens: 'num' };
  let transition;
  let initialized = false;
  const stage = $('stage');
  const scrub = $('scrubHandle');
  const sourceHandles = [$('outer'), $('inner')];
  const inspect = $('inspect');
  const titleHud = stage.querySelector('.hud-tl');
  const controlHud = stage.querySelector('.hud-tr');
  const legendHud = stage.querySelector('.hud-bl');
  const camera = { canvas: $('cv'), wheel: false, onChange: () => paint() };
  const scene = kit.solid(stage, camera);
  const colors = new Map();
  function color(role) {
    if (!colors.has(role)) colors.set(role, TRV.css('--tr-' + role) || TRV.palette[role]);
    return colors.get(role);
  }
  function rows(id, data) {
    $(id).replaceChildren(...data.map(([label, value], i) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      if (i === 0 && id === 'readouts') {
        row.className = 'key';
        dd.appendChild(document.createElement('b')).textContent = value;
      } else {
        row.className = i === 1 ? 'c' : i === 2 ? 'm' : 'v';
        if (id === 'ledger' || String(value).length > 14) row.classList.add('wide');
        dd.textContent = value;
      }
      row.append(dt, dd);
      return row;
    }));
  }
  function plot(preset, t) {
    const cv = $('trace');
    if (!cv.clientWidth) return;
    const g = kit.plot(cv, { x: [0,1], y: [-1,1], pad: [8,8,6,6] });
    const curve = (fn, role) => {
      g.line(path(f => [f,fn(f)]), color(role), { width: 2 });
      g.dot(t,fn(t),color('amber'),4);
    };
    if (preset === waistId) {
      for (const [i,image] of [audit.waist.outerImage, audit.waist.innerImage].entries()) {
        curve(f => numberQ(image[0]) * (1 - waistTravel(f)), i ? 'cyan' : 'magenta');
      }
    } else if (preset === shellId) {
      for (const [i,y] of [1,2,3].entries()) curve(() => (y - 2) * 0.9, ['magenta','cyan','ink'][i]);
    } else if (preset === throatId) {
      curve(() => 0, 'cyan');
      curve(f => Math.cos(tau * clamp((f-0.25)/0.75)), 'magenta');
    } else if (preset === rankId) {
      for (const i of range(width)) curve(f => lane(i,width) * 1.9 *
        (i % 4 < 2 ? 1 - rankDrop(f) : i % 4 === 2 ? 1 - rankMerge(f) : 1), i % 4 === 3 ? 'cyan' : 'violet');
    } else {
      for (const i of range(64)) {
        const k = i === 0 ? 0 : i <= ratio[1] ? 1 : 2;
        const x = (i + 0.5) / 64;
        g.line([[x,-0.75],[x,0.75]],color(['cyan','magenta','violet'][k]),
          { width: Math.max(2,cv.clientWidth / 84), alpha: phase() === k ? 1 : 0.47 });
      }
    }
  }
  function fitSectors(w, h) {
    const { yaw, pitch, zoom } = scene.cam;
    const sinYaw = Math.sin(yaw), cosYaw = Math.cos(yaw);
    const up = [sinYaw * Math.sin(pitch), cosYaw * Math.sin(pitch), Math.cos(pitch)];
    const heights = sectorPoints.flat().map(point => kit.v3.dot(point, up));
    const low = Math.min(...heights) - sectorRadius;
    const high = Math.max(...heights) + sectorRadius;
    const halfWidth = sectorPoints[7][7][0] * (Math.abs(sinYaw) + Math.abs(cosYaw)) + sectorRadius;
    const titleBottom = titleHud.offsetTop + titleHud.offsetHeight;
    const controlBottom = TRV.shot ? 0 : controlHud.offsetTop + controlHud.offsetHeight;
    const narrow = w <= 500;
    const gap = narrow ? 4 : 12;
    const top = Math.max(titleBottom, controlBottom) + gap;
    const bottom = legendHud.offsetTop - gap;
    const unit = Math.min((w - (narrow ? 16 : 30)) / (2 * halfWidth), Math.max(1, bottom - top) / (high - low));
    camera.radius = unit / Math.min(w, h);
    camera.cy = (top + bottom + (high + low) * unit * zoom) / (2 * h);
  }
  const paint = kit.painter(() => {
    const { preset, t, sightline, lens } = state;
    const w = stage.clientWidth, h = stage.clientHeight;
    updatePhase();
    if (preset === sectorsId && !TRV.thumbMode) fitSectors(w, h);
    else {
      const inset = TRV.thumbMode ? 6 : 65;
      const [dx,dy] = preset === waistId ? [2.72,2.94] : preset === throatId ? [2.9,2.56] :
        preset === rankId ? [2.55,2.28] : preset === shellId ? (w < 540 ? [2.56,2.48] : [3.95,2.16]) : [2.26,2.36];
      camera.cy = 0.5;
      camera.radius = Math.min((w - 30) / dx, Math.max(80,h - 2 * inset) / dy) / Math.min(w,h);
    }
    scene.begin();
    const sources = [];
    let marker;
    if (preset === waistId) marker = drawWaist(scene, color, t, audit.waist, sources);
    if (preset === shellId) marker = drawShell(scene, color, t, sightline);
    if (preset === throatId) marker = drawThroat(scene, color, t, lens);
    if (preset === rankId) marker = drawRanks(scene, color, t);
    if (preset === sectorsId) marker = drawSectors(scene, color, t);
    scene.bead(marker, { color: color('amber'), r: 5 });
    const controls = sources.map(p => scene.p(p));
    if (controls.length) {
      for (const button of sourceHandles) button.hidden = false;
      const [a, b] = controls;
      const gap = Math.max(...sourceHandles.map(button => button.offsetWidth)) + 12;
      if (Math.abs(a[0] - b[0]) < gap && Math.abs(a[1] - b[1]) < sourceHandles[0].offsetHeight + 8) {
        const mid = clamp((a[0] + b[0]) / 2, gap, w - gap);
        const shift = (b[0] < a[0] ? -1 : 1) * gap / 2;
        const { yaw } = scene.cam;
        for (const [i, p] of controls.entries()) {
          const target = mid + (i ? shift : -shift);
          const delta = (target - p[0]) / scene.unit;
          const tip = plus(sources[i], [delta * Math.cos(yaw), -delta * Math.sin(yaw), 0]);
          scene.line([sources[i], tip], { color: color(i ? 'cyan' : 'magenta'), width: 1.5 });
          p[0] = target;
        }
      }
    }
    scene.end();
    function position(button, x, y) {
      button.style.left = x + 'px';
      button.style.top = y + 'px';
    }
    const behind = preset !== waistId && scene.occluded(marker, 0.03);
    scrub.hidden = preset !== throatId && behind;
    scrub.classList.toggle('behind', preset === throatId && behind);
    const [x, markerY] = scene.p(marker);
    let y = markerY;
    for (const [i, button] of sourceHandles.entries()) {
      button.hidden = !sources[i];
      if (!sources[i]) continue;
      const [sx, sy] = controls[i];
      position(button, sx, sy);
      // The scrub ring starts on the outer radius control. Leave room for its expanded hit area.
      const clearX = (button.offsetWidth + scrub.offsetWidth) / 2 + 13;
      const clearY = (button.offsetHeight + scrub.offsetHeight) / 2 + 13;
      if (Math.abs(x - sx) < clearX && Math.abs(y - sy) < clearY) y = sy + clearY;
    }
    position(scrub, x, y);
    plot(preset,t);
  }, [stage, $('trace'), titleHud, controlHud, legendHud]);


  const phase = () => {
    const { t, preset } = state;
    if (preset === throatId) {
      const turns = throatTurns(t);
      return t < 0.25 ? 0 : turns < 1 ? 1 : turns === 1 ? 2 : turns < 2 ? 3 : 4;
    }
    const [a, b] = preset === shellId ? shellPhases :
      preset === rankId ? rankPhases : preset === waistId ? waistPhases : [1 / 3, 2 / 3];
    return t < a ? 0 : t < b ? 1 : 2;
  };
  function updatePhase() {
    const current = phase();
    const data = stages[state.preset];
    if (state.preset === shellId) {
      const caption = current === 0 ? L('横向投影与纵向深度', 'Transverse projection and depth') :
        current === 1 ? L('投影闭合为三圆', 'Projections close into three circles') : L(...legends[shellId]);
      if ($('legend').textContent !== caption) $('legend').textContent = caption;
    }
    let sub = L(...data.phases[current]);
    if (state.preset === throatId && state.t >= 0.25) {
      sub = Math.floor(360 * throatTurns(state.t)) + '° · ' + sub;
    }
    const { lines, point, total } = sightlineAudit[state.sightline];
    const fact = {
      [waistId]: 'J(w, x) = (−w, x) · R = ' + state.radius + ' · Δ(W*) = ' + audit.waist.delta,
      [shellId]: ['B₁ · ' + textQ(lines) + ' + ' + textQ(point) + ' = ' + textQ(total), 'B₂ · χ = ' + sphere.chi,
        'B₂ · ' + skeleton.length + ' + ' + coreCells.length + ' = ' + cubeCells.length + ' · Now = ' + now][current],
      [throatId]: 'K₁₆ · ' + spine + ' × 360° + ' + wall + ' × 720°',
      [rankId]: [width + ' bit · ' + 2 ** width, midBits + ' bit · ' + midCount,
        imageRank + ' bit · ' + parentStates + ' × ' + fiberStates][current],
      [sectorsId]: ratio.join(' : ') + '  ·  ' + [visible, outward + inward, dark].join(' : ')
    }[state.preset];
    if ($('stageFact').textContent !== fact) $('stageFact').textContent = fact;
    if ($('stageSub').textContent !== sub) $('stageSub').textContent = sub;
    Array.from($('phases').children).forEach((node, i) => node.classList.toggle('current', i === current));
  }
  function stopTransition() {
    if (!transition) return;
    transition.cancel();
    transition = null;
    const [yaw, pitch] = cameras[state.preset];
    Object.assign(scene.cam, { yaw, pitch, zoom: 1 });
    scene.refresh();
  }
  const clock = kit.clock({
    range: $('lam'), play: $('play'), label: $('tau'), rate: 0.22, step: 0.1,
    format: (t) => 'λ ' + percent(t) + '%',
    onChange(t) {
      stopTransition();
      state.t = t;
      scene.refresh();
    }
  });
  function updateInspect() {
    inspect.hidden = state.preset !== shellId && state.preset !== sectorsId;
    if (inspect.hidden) return;
    const shell = state.preset === shellId;
    inspect.replaceChildren(...(shell ? sightlines.map(tupleQ) : duality.map(({ title }) => L(...title)))
      .map((label, i) => new Option(label, i)));
    inspect.value = shell ? state.sightline : state.tier;
    inspect.setAttribute('aria-label', shell ? L('有理单位视线', 'Rational unit sightline') : L('对偶层级', 'Duality tier'));
  }
  function content() {
    const data = stages[state.preset];
    $('stageTitle').textContent = L(...data.title);
    const key = state.preset === shellId ? state.sightline : state.tier;
    $('legend').textContent = L(...legends[state.preset]);
    rows('ledger', readouts(state.preset, audit, key, L));
    rows('readouts', summary(state.preset, audit, state.radius, L, state.sightline));
    $('plotTitle').textContent = L(...data.plot);
    $('model').hidden = state.lens !== 'model';
    $('modelNote').textContent = L(...data.model);
    $('rankCensus').hidden = state.preset !== rankId;
    if (state.preset === rankId) {
      $('rankCensus').textContent = 'η³ = ' + tupleQ(etaCubed) + ' · ' +
        rankCounts[16] + L(' 个秩 16', ' × rank 16') + ' + ' + rankCounts[12] + L(' 个秩 12', ' × rank 12');
    }
    $('duality').hidden = $('stageDuality').hidden = state.preset !== sectorsId;
    const tier = duality[state.tier];
    const geometry = L(...tier.geometry);
    const computation = L(...tier.computation);
    $('dualityTitle').textContent = 'OKSG ↔ OQRC · ' + L(...tier.title);
    $('dualityNote').textContent = 'OKSG · ' + geometry + '\nOQRC · ' + computation;
    $('stageGeometry').textContent = geometry;
    $('stageComputation').textContent = computation;
    $('phases').replaceChildren(...data.phases.map((names) => {
      const label = document.createElement('span');
      label.textContent = L(...names);
      return label;
    }));
    scene.refresh();
  }

  const cards = kit.cards($('presets'), {
    presets: stages, notes: Object.fromEntries(PRESETS.map((id) => [id, stages[id].note])),
    noteEl: $('presetNote'), tour: $('tour'),
    onPick(id) {
      stopTransition();
      clock.pause();
      state.preset = id;
      // An eighth-step reaches both the 5/8 wall swap and the final return.
      clock.step = id === throatId ? 1 / 8 : 0.1;
      if (id === waistId) {
        state.radius = 7;
        Object.assign(audit.waist, reciprocal(state.radius));
      }
      const [yaw, pitch] = cameras[id];
      const still = cards.still(id);
      const animate = initialized && !TRV.still && !TRV.reduceMotion;
      const fromPitch = scene.cam.pitch;
      const yawDelta = scene.cam.yaw - yaw;
      const fromYaw = yaw + Math.atan2(Math.sin(yawDelta), Math.cos(yawDelta));
      Object.assign(scene.cam, animate ? { yaw: fromYaw, pitch: fromPitch, zoom: 0.88 } : { yaw, pitch, zoom: 1 });
      clock.set(animate ? 0 : still);
      updateInspect();
      content();
      if (animate) {
        transition = kit.tween(1350, (amount) => {
          state.t = still * amount;
          clock.set(state.t, true);
          Object.assign(scene.cam, { yaw: mix(fromYaw, yaw, amount), pitch: mix(fromPitch, pitch, amount), zoom: mix(0.88, 1, amount) });
          scene.refresh();
        }, () => { transition = null; });
      }
    }
  });
  function setPreset(id) {
    if (PRESETS.includes(id)) cards.pick(id);
  }
  function setTime(t) {
    if (!Number.isFinite(t)) return;
    clock.pause();
    clock.set(t);
  }
  function setSightline(i) {
    if (!Number.isInteger(i) || !sightlines[i]) return;
    state.sightline = i;
    if (state.preset === shellId) setTime(0);
    updateInspect();
    content();
  }
  function setTier(i) {
    if (!Number.isInteger(i) || !duality[i]) return;
    stopTransition();
    state.tier = i;
    updateInspect();
    content();
  }
  function setLens(lens) {
    if (lens !== 'num' && lens !== 'model') return;
    stopTransition();
    state.lens = lens;
    lenses.set(lens, true);
    content();
  }
  const lenses = kit.chips($('lenses'), 'lens', setLens);
  inspect.addEventListener('change', () => {
    if (state.preset === shellId) setSightline(Number(inspect.value));
    else setTier(Number(inspect.value));
  });
  $('rew').addEventListener('click', () => setTime(0));

  stage.addEventListener('pointerdown', stopTransition);
  scrub.addEventListener('keydown', (event) => {
    if (event.code !== 'Space' && event.key !== ' ') return;
    event.preventDefault();
    if (!event.repeat) clock.toggle();
  });
  function setRadius(value) {
    stopTransition();
    state.radius = clamp(value, 2, 20);
    Object.assign(audit.waist, reciprocal(state.radius));
    clock.pause();
    content();
  }
  for (const [source, direction] of [[$('outer'), 1], [$('inner'), -1]]) {
    let held;
    source.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      e.stopPropagation();
      source.setPointerCapture(e.pointerId);
      held = { x: e.clientX, radius: state.radius };
      stopTransition();
      clock.pause();
    });
    source.addEventListener('pointermove', e => {
      if (held && source.hasPointerCapture(e.pointerId)) {
        setRadius(held.radius + direction * Math.round((e.clientX - held.x) / 12));
      }
    });
    source.addEventListener('lostpointercapture', () => { held = null; });
    source.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      setRadius(state.radius + direction * (e.key === 'ArrowRight' ? 1 : -1));
    });
  }
  let drag;
  scrub.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    event.stopPropagation();
    scrub.focus({ preventScroll: true });
    scrub.setPointerCapture(event.pointerId);
    stopTransition();
    clock.pause();
    drag = { x: event.clientX, t: state.t, width: stage.clientWidth };
  });
  scrub.addEventListener('pointermove', (event) => {
    if (!drag || !scrub.hasPointerCapture(event.pointerId)) return;
    setTime(drag.t + (event.clientX - drag.x) / (drag.width * 0.68));
  });
  scrub.addEventListener('lostpointercapture', () => { drag = null; });
  for (const group of $('evidence').querySelectorAll(':scope > .basis')) {
    $('drawerEvidence').append(group.cloneNode(true));
  }
  for (const box of $('evidence').querySelectorAll(':scope > .lean')) {
    $('drawerNotes').append(box.cloneNode(true));
  }
  const drawer = TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
  const pinnedLink = $('drawer').querySelector('[data-axiom-free] a[data-lean-gid]');
  $('axiomCommit').textContent = pinnedLink.href.match(/\/blob\/([0-9a-f]{40})\//)?.[1] || '';
  function pause() {
    stopTransition();
    clock.pause();
  }
  $('infoBtn').addEventListener('click', pause);
  kit.keys({ e: () => { pause(); drawer.open(); } });
  const drawerEl = $('drawer'), appEl = $('app');
  function syncDrawerModal() {
    const wasInert = appEl.inert;
    appEl.inert = !drawerEl.hidden;
    if (!drawerEl.hidden) {
      appEl.setAttribute('aria-hidden', 'true');
    } else {
      appEl.removeAttribute('aria-hidden');
      // The shell tries to focus the opener before the observer clears inert.
      if (wasInert) $('infoBtn').focus();
    }
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
  syncDrawerModal();

  const drawerControls = 'a[href], button, input, select, textarea, [tabindex]';
  document.addEventListener('keydown', (ev) => {
    if (drawerEl.hidden || ev.key !== 'Tab' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const items = [...drawerEl.querySelectorAll(drawerControls)].filter(el =>
      el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
    const first = items[0], last = items.at(-1);
    if (!items.length || !drawerEl.contains(document.activeElement) || document.activeElement === (ev.shiftKey ? first : last)) {
      ev.preventDefault();
      (ev.shiftKey ? last : first)?.focus();
    }
  }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  TRV.onLang(() => { stopTransition(); updateInspect(); content(); });
  if (TRV.still) stage.classList.add('still');
  setPreset(cards.initial(waistId));
  initialized = true;
  TRV.hudFit();

  window.__VIZ_API__ = Object.freeze({
    presets: PRESETS, mathAudit: () => structuredClone(audit), cayley, kleinZoomStep, monodromy, kappaJetAt, piMacro,
    getState: () => ({ ...state, lang: TRV.lang(), playing: clock.playing, camera: { ...scene.cam } }),
    getLeanGids: () => Array.from($('drawer').querySelectorAll('[data-lean-gid]'), (link) => ({
      gid: link.dataset.leanGid, axiomFree: Boolean(link.closest('[data-axiom-free]'))
    })),
    setPreset, setTime, setSightline, setTier, setLens, setLang: TRV.setLang,
    renderNow() { scene.refresh(); paint.now(); }
  });
  window.TRV_THUMB = () => { setPreset(cards.initial(waistId)); paint.now(); };
}

if (typeof window !== 'undefined') mount();
