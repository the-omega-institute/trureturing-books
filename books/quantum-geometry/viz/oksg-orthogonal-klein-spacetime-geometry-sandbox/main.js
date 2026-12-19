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

function auditWaist() {
  const outer = rational([2, 3, 6]);
  const outerNorm = norm2(outer);
  const inner = outer.map((x) => div(x, outerNorm));
  const outerImage = cayley(outer);
  const innerImage = cayley(inner);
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
    dimensions, quarterArc, excess, octant, crossBasis, outer, inner, outerNorm, innerNorm: norm2(inner),
    outerImage, innerImage, imageNorms: [norm2(outerImage), norm2(innerImage)],
    identified: innerImage.every((v, i) => textQ(v) === textQ(i ? outerImage[i] : neg(outerImage[i]))),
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

const stages = {
  [waistId]: {
    title: ['凯莱腰折', 'Cayley waist fold'], still: 1,
    note: ['琥珀点跨过腰部。两端的空间坐标完全相同。', 'The amber point crosses the waist. Its spatial coordinates agree at both ends.'],
    phases: [['正交八分体', 'Orthogonal octant'], ['腰反射', 'Waist reflection'], ['缩放不动点', 'Zoom fixed point']],
    model: ['球面是四维有理图的三维示意。折叠坐标 w 的符号在商空间中被识别。', 'The sphere is a 3D view of the rational 4D chart. The quotient identifies opposite signs of the folded coordinate w.']
  },
  [shellId]: {
    title: ['核心与球壳', 'Core and shell'], still: 1,
    note: ['先换视线，再闭合三条大圆。最后拆开八把七格椅。', 'Change sightline, close the three great circles, then separate the eight seven-cell chairs.'],
    phases: [['视线截面', 'Field cross-section'], ['三条大圆', 'Three great circles'], ['椅分块与当下', 'Chair split and Now']],
    model: ['对角态是章中局部经典读出的模型。角块是独立的格点剖分，显示未加手性浮雕的椅骨架。', 'The diagonal states model classical readout. The corner blocks show a separate lattice dissection of the chair skeleton before adding chiral reliefs.']
  },
  [throatId]: {
    title: ['克莱因喉', 'Klein throat'], still: 1,
    note: ['沿喉移动，青色脊点一圈回位，品红壁点两圈回位。', 'Follow the throat. Cyan spine points return after one turn and magenta wall points after two.'],
    phases: [['球壳', 'Sphere'], ['一圈后换壁', 'One turn swaps the wall'], ['二圈后回位', 'Two turns return']],
    model: ['四维克莱因曲面的三维浸入可自交。反射粘合定义同一格点，品红平面示意章中的海森堡切口模型。', 'The 3D immersion of the Klein surface can self-intersect. The reflected gluing identifies vertices, and the magenta plane depicts the chapter’s Heisenberg cut model.']
  },
  [rankId]: {
    title: ['秩与零空间', 'Rank and nullspace'], still: 1,
    note: ['品红列是奇异乘法模式。向右投影留下青色的三根输出线。', 'Magenta columns mark singular multipliers. The right projection leaves three cyan output wires.'],
    phases: [['二阶喷射', 'Quadratic jet'], ['乘法秩', 'Multiplication ranks'], ['投影与纤维', 'Projection and fibers']],
    model: ['紫色纤维卷曲示意内部静质量与曲率记忆。几何卷曲是模型，纤维大小来自位投影。', 'The curling violet fibers depict internal rest mass and curvature memory. The bit projection gives the fiber size.']
  },
  [sectorsId]: {
    title: ['扇区与对偶', 'Sectors and duality'], still: 1,
    note: ['比较两条桥的流向，用菜单逐层查看计算与几何的对应。', 'Compare both bridge directions and use the menu to inspect the computation–geometry correspondence.'],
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

function spherePoint(u, v) {
  return [Math.cos(u) * Math.sin(v), Math.sin(u) * Math.sin(v), Math.cos(v)];
}

function spherePatch(scene, color, radius) {
  for (const [x, y] of range(8).map((k) => [k % 4, k >> 2])) {
    scene.surface('octant-' + x + '-' + y, (u, v) =>
      scalePoint(spherePoint((x + u) * tau / 4, (y + v) * tau / 4), radius), {
      nu: 12, nv: 12, color: color(x === 0 && y === 0 ? 'cyan' : 'violet')
    });
  }
  for (const i of axes) {
    scene.circle([0, 0, 0], basis[i], radius * 1.004, { color: color('cyan'), alpha: 0.65, width: 1.25 });
  }
}

const boxCorners = cube(2);
const boxFaces = [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [3, 2, 6, 7], [2, 0, 4, 6], [1, 3, 7, 5]];
function addBox(mesh, center, size) {
  const offset = mesh.vertices.length;
  mesh.vertices.push(...boxCorners.map((bits) => bits.map((bit, i) => center[i] + (bit - 0.5) * size[i])));
  mesh.faces.push(...boxFaces.map((face) => face.map((index) => offset + index)));
}

function drawWaist(scene, color, t, lens) {
  // Quadrant patches show the octant and its continuation on the chart. A lower hemisphere
  // is drawn as the folded copy when the chart passes the waist.
  const radius = 0.90;
  spherePatch(scene, color, radius);
  const u = waistAudit.outer.map(numberQ);
  const heading = Math.atan2(u[1], u[0]);
  const latitude = Math.acos(u[2] / Math.hypot(...u));
  const position = (s) => scalePoint(spherePoint(heading, mix(Math.PI - latitude, latitude, s)), 0.92);
  const travel = smooth((t - 0.22) / 0.46);
  scene.tube('waist-route', range(31).map((i) => position(i / 30)), { color: color('magenta'), r: 0.012 });
  const point = position(travel);
  scene.bead(point, { color: color('amber'), r: 5 });
  if (t > 0.68) {
    const word = t < 0.84 ? waistAudit.word : waistAudit.stepped;
    for (const i of range(waistAudit.generations)) {
      const slot = Number((word >> (6n * BigInt(i))) & 63n);
      const azimuth = tau * i / waistAudit.generations;
      scene.bead(scalePoint(spherePoint(azimuth, Math.PI / 2), 0.94), {
        color: color(slot === now ? 'cyan' : 'violet'), r: 3.5
      });
    }
  }
  if (lens === 'model') scene.ring(position(0.5), { color: color('magenta'), r: 8 });
  return point;
}

function drawShell(scene, color, t, sample, box) {
  if (t < 0.58) {
    const field = sightlineAudit[sample];
    const towardShell = smooth((t - 0.25) / 0.28);
    spherePatch(scene, color, mix(0.77, 0.90, towardShell));
    const n = field.n.map(numberQ);
    if (towardShell < 0.99) {
      const screen = field.screen.map((p) => p.map(numberQ));
      const center = scalePoint(n, 0.97);
      for (const planeAxis of screen) {
        if (Math.hypot(...planeAxis) < 0.01) continue;
        const end = scalePoint(planeAxis, (1 - towardShell) * 0.65);
        const points = [-1, 1].map((sign) => center.map((x, j) => x + sign * end[j]));
        scene.line(points, { color: color('cyan'), width: 2.5 });
      }
    }
    const marker = scalePoint(n, mix(1, 0.92, towardShell));
    scene.bead(marker, { color: color('amber'), r: 5 });
    return marker;
  }
  const spacing = mix(0.34, 0.39, smooth((t - 0.58) / 0.42));
  const nowCell = unpackMorton(now);
  let point;
  [coreCells, ...chairGroups].forEach((group, k) => {
    const centroid = axes.map((i) => group.reduce((s, cell) => s + cell[i], 0) / group.length);
    for (const cell of group) {
      const center = cell.map((v, i) => (v - 1.5) * spacing + (centroid[i] - 1.5) * (spacing - 0.34));
      const active = cell.every((v, i) => v === nowCell[i]);
      box(active ? 'amber' : k === 0 ? 'cyan' : k === 1 ? 'magenta' : k % 2 ? 'violet' : 'blue', center, [0.31, 0.31, 0.31]);
      if (active) point = center;
    }
  });
  return point;
}

// v is the base-circle angle. Its half-angle flips the cross-section after one full turn.
function kleinPoint(u, v) {
  // The even cosine separates the two fixed spine circles and preserves the reflected seam.
  const radial = 0.72 + 0.16 * Math.cos(u) + 0.33 * (Math.cos(v / 2) * Math.sin(u) - Math.sin(v / 2) * Math.sin(2 * u));
  const z = 0.45 * (Math.sin(v / 2) * Math.sin(u) + Math.cos(v / 2) * Math.sin(2 * u));
  return [radial * Math.cos(v), radial * Math.sin(v), z];
}

function drawThroat(scene, color, t, lens) {
  const twist = smooth(t * 4);
  if (twist === 0) {
    spherePatch(scene, color, 0.86);
    return [0, 0, 0.88];
  }
  const shape = (u, v) => blendPoint(scalePoint(spherePoint(v, u / 2), 0.86), kleinPoint(u, v), twist);
  scene.surface('klein-grid', (u, v) => shape(u * tau, v * tau), {
    nu: 48, nv: 64, color: color('violet'), grid: { every: [12, 16], alpha: 0.28 }
  });
  if (lens === 'model') {
    scene.fan([[-0.86, 0, -0.48], [0.86, 0, -0.48], [0.86, 0, 0.48], [-0.86, 0, 0.48]], {
      fill: color('magenta'), alpha: 0.09, color: color('magenta'), dash: [5, 4], strokeAlpha: 0.55
    });
  }
  const angle = tau * 2 * clamp((t - 0.25) / 0.75);
  for (const [u, v] of throatVertices) {
    const mark = shape(u * tau / 4, v * tau / 4);
    scene.bead(mark, { color: color(u === reflectU(u) ? 'cyan' : 'magenta'), r: 4.2 });
  }
  const marker = shape(tau / 4, angle);
  scene.bead(marker, { color: color('amber'), r: 5.5 });
  for (const u of [0, Math.PI]) {
    scene.tube('spine-route-' + u, range(45).map((i) => shape(u, tau * i / 44)), { color: color('cyan'), r: 0.019 });
  }
  return marker;
}

function drawRanks(scene, color, t, lens, box) {
  const projection = smooth((t - 0.55) / 0.45);
  const jet = smooth(t / 0.32);
  const span = mix(0.21, 0.195, projection);
  for (const entry of dyads) {
    const { i, j, rank } = entry;
    const height = mix(0.14 + (i % eta.length) * 0.14, rank / 16 * 0.66, jet) * (1 - 0.65 * projection);
    box(i === 1 && j === 2 ? 'amber' : rank === 16 ? 'cyan' : 'magenta',
      [(i - 3.5) * span, (j - 3.5) * span, (height - 0.58) / 2], [0.19, 0.19, height]);
  }
  if (projection > 0) for (const i of axes) {
    const x = (i - 1) * 0.50;
    const z = -0.26 + 0.63 * projection;
    box('cyan', [x, 0, z], [0.12, 1.58, 0.075]);
    if (lens === 'model') {
      const points = range(45).map((k) => {
        const p = k / 44;
        const angle = 3 * tau * p * projection;
        return [x + 0.11 * Math.cos(angle), mix(-0.75, 0.75, p), z + 0.13 * Math.sin(angle)];
      });
      scene.tube('fiber-' + i, points, { color: color('violet'), r: 0.018 });
    }
  }
  return [(-2.5) * span, (-1.5) * span, mix(0.31, 0, projection)];
}

function drawSectors(t, box) {
  const side = parentStates;
  const outwardRise = Math.sin(t * tau);
  for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) {
    const group = 2 * Number(j !== 0) + Number(i !== 0);
    const flow = [0, outwardRise, -outwardRise, 0][group];
    const active = i === 0 && j === 0;
    const role = active ? 'amber' : ['cyan', 'magenta', 'cyan', 'violet'][group];
    const progress = [1, smooth(t * 2), smooth(t * 2), smooth(t * 2 - 1)][group];
    const height = 0.22 + 0.28 * progress + 0.11 * flow;
    box(role, [(i - 3.5) * 0.215, (j - 3.5) * 0.215, (height - 0.5) / 2], [0.205, 0.205, height]);
  }
  return [-0.7525, -0.7525, 0.27];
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
  [waistId]: ['青色八分体 · 品红折线路径', 'Cyan octant · magenta fold path'],
  [shellId]: ['琥珀点标视线或当下', 'Amber marks the sightline or Now'],
  [throatId]: ['青色脊 · 品红壁', 'Cyan spine · magenta wall'],
  [rankId]: ['青色保留 · 品红奇异', 'Cyan retained · magenta singular'],
  [sectorsId]: ['琥珀核心 · 两条桥 · 紫色暗海', 'Amber core · two bridges · violet sea']
};
const cameras = {
  [waistId]: [-2.27, 0.45], [shellId]: [-2.28, 0.49], [throatId]: [-0.75, 0.63],
  [rankId]: [-0.56, 0.78], [sectorsId]: [-0.56, 0.84]
};

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const audit = mathAudit();
  const state = { preset: waistId, t: 1, sightline: 0, tier: 0, lens: 'num', expanded: false };
  const stage = $('stage');
  const handle = $('stageHandle');
  const scrub = $('scrubHandle');
  const inspect = $('inspect');
  const scene = kit.solid(stage, { canvas: $('cv'), radius: 0.42, cy: 0.53, wheel: false, onChange: () => paint() });
  const color = (role) => TRV.css('--tr-' + role) || TRV.palette[role];
  let fit = 1;
  const paint = kit.painter(() => {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const nextFit = clamp(Math.sqrt(Math.max(width, height) / Math.min(width, height) / 1.5), 1, 1.46);
    scene.cam.zoom *= nextFit / fit;
    fit = nextFit;
    scene.begin();
    const meshes = new Map();
    const box = (role, center, size) => {
      if (!meshes.has(role)) meshes.set(role, { vertices: [], faces: [] });
      addBox(meshes.get(role), center, size);
    };
    const { preset, t, sightline, lens } = state;
    let marker;
    if (preset === waistId) marker = drawWaist(scene, color, t, lens);
    if (preset === shellId) marker = drawShell(scene, color, t, sightline, box);
    if (preset === throatId) marker = drawThroat(scene, color, t, lens);
    if (preset === rankId) marker = drawRanks(scene, color, t, lens, box);
    if (preset === sectorsId) marker = drawSectors(t, box);
    for (const [role, mesh] of meshes) scene.poly(role, mesh, { edges: false, color: color(role) });
    scene.end();
    const [x, y] = scene.p(marker);
    scrub.style.left = clamp(x, 17, scene.W - 17) + 'px';
    scrub.style.top = clamp(y, 47, scene.H - 46) + 'px';
  }, [stage]);

  const phase = () => Math.min(stages[state.preset].phases.length - 1, Math.floor(state.t * stages[state.preset].phases.length));
  function updatePhase() {
    const current = phase();
    const data = stages[state.preset];
    let sub = L(...data.phases[current]);
    if (state.preset === throatId && state.t > 0.25) {
      sub = Math.round(720 * (state.t - 0.25) / 0.75) + '° · ' + sub;
    }
    if ($('stageSub').textContent !== sub) $('stageSub').textContent = sub;
    Array.from($('phases').children).forEach((node, i) => node.classList.toggle('current', i === current));
  }
  const clock = kit.clock({
    range: $('lam'), play: $('play'), label: $('tau'), rate: 0.22, step: 0.1,
    format: (t) => 'λ ' + percent(t) + '%',
    onChange(t) {
      state.t = t;
      updatePhase();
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
    const legend = state.preset === sectorsId ?
      'MODEL · ' + L(...duality[key].geometry) + ' ↔ ' + L(...duality[key].computation) : L(...legends[state.preset]);
    const legendText = document.createElement('span');
    legendText.textContent = legend;
    $('legend').replaceChildren(legendText);
    $('readouts').replaceChildren(...readouts(state.preset, audit, key, L).map(([label, value]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      row.append(dt, dd);
      return row;
    }));
    $('model').hidden = state.lens !== 'model';
    $('modelNote').textContent = L(...data.model);
    $('duality').hidden = state.preset !== sectorsId;
    $('dualityTitle').textContent = 'OKSG ↔ OQRC · ' + L(...duality[state.tier].title);
    $('dualityNote').textContent = 'OKSG · ' + L(...duality[state.tier].geometry) + '\nOQRC · ' + L(...duality[state.tier].computation);
    $('phases').replaceChildren(...data.phases.map((names) => {
      const label = document.createElement('span');
      label.textContent = L(...names);
      return label;
    }));
    updatePhase();
    scene.refresh();
  }

  const cards = kit.cards($('presets'), {
    presets: stages, notes: Object.fromEntries(PRESETS.map((id) => [id, stages[id].note])),
    noteEl: $('presetNote'), tour: $('tour'),
    onPick(id) {
      state.preset = id;
      const [yaw, pitch] = cameras[id];
      Object.assign(scene.cam, { yaw, pitch, zoom: 1 });
      fit = 1;
      clock.pause();
      clock.set(cards.still(id));
      updateInspect();
      content();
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
    state.tier = i;
    updateInspect();
    content();
  }
  function setLens(lens) {
    if (lens !== 'num' && lens !== 'model') return;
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

  function updateHandle() {
    handle.setAttribute('aria-expanded', String(state.expanded));
    handle.setAttribute('aria-label', state.expanded ? L('收起舞台', 'Collapse stage') : L('展开舞台', 'Expand stage'));
    handle.firstElementChild.textContent = state.expanded ? '↙' : '⛶';
  }
  function expand(yes) {
    state.expanded = yes;
    stage.classList.toggle('is-expanded', yes);
    updateHandle();
    scene.refresh();
  }
  handle.addEventListener('click', () => expand(!state.expanded));
  for (const button of [handle, scrub]) button.addEventListener('keydown', (event) => {
    if (event.code !== 'Space' && event.key !== ' ') return;
    event.preventDefault();
    if (!event.repeat) clock.toggle();
  });
  let drag;
  scrub.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    event.stopPropagation();
    scrub.focus({ preventScroll: true });
    scrub.setPointerCapture(event.pointerId);
    clock.pause();
    drag = { x: event.clientX, t: state.t, width: stage.clientWidth };
  });
  scrub.addEventListener('pointermove', (event) => {
    if (!drag || !scrub.hasPointerCapture(event.pointerId)) return;
    setTime(drag.t + (event.clientX - drag.x) / (drag.width * 0.68));
  });
  scrub.addEventListener('lostpointercapture', () => { drag = null; });
  const drawer = TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
  const pinnedLink = $('drawer').querySelector('[data-axiom-free] a[data-lean-gid]');
  $('axiomCommit').textContent = pinnedLink.href.match(/\/blob\/([0-9a-f]{40})\//)?.[1] || '';
  $('infoBtn').addEventListener('click', () => clock.pause());
  kit.keys({ e: () => { clock.pause(); drawer.open(); } });
  $('drawer').addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !drawer.isOpen()) return;
    const controls = Array.from($('drawer').querySelectorAll('button, a[href]')).filter((el) => el.getClientRects().length);
    if (event.shiftKey && document.activeElement === controls[0]) {
      event.preventDefault();
      controls.at(-1).focus();
    } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
      event.preventDefault();
      controls[0].focus();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.expanded && !drawer.isOpen()) {
      expand(false);
      handle.focus({ preventScroll: true });
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });
  TRV.onLang(() => { updateInspect(); updateHandle(); content(); });
  if (TRV.still) stage.classList.add('still');
  setPreset(cards.initial(waistId));
  TRV.hudFit();

  window.__VIZ_API__ = Object.freeze({
    presets: PRESETS, mathAudit, cayley, kleinZoomStep, monodromy, kappaJetAt, piMacro,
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
