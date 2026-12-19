/* §38.41 / A193. The NUM ledger is derived independently of the stage and runs offline in Node. */
export const PRESETS = Object.freeze([
  'posit-x-circuit-microkernel',
  'bitboard-logicnet-64-safety-audit',
  'mqr-prime-mask-lockfree-waves',
  'jet3-cayley-curvature-octree-broadphase',
  'primezeck64-si-dimension-hybrid-dispatch'
]);
const [positId, logicId, waveId, cayleyId, zeckId] = PRESETS;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const indices = range(64);
const bit = (i) => 1n << BigInt(i);
const has = (word, i) => (word & bit(i)) !== 0n;
const maskFor = (test) => indices.reduce((word, i) => test(i) ? word | bit(i) : word, 0n);
const hex = (n, width = 16) => '0x' + n.toString(16).toUpperCase().padStart(width, '0');
const vectors = (items) => items.map((v) => '[' + v.join(', ') + ']');
const abs = (x) => x < 0n ? -x : x;

const evenPositions = 0x5555555555555555n;
export const flipMicroX64 = (word) => ((word & evenPositions) << 1n) | ((word >> 1n) & evenPositions);

export function swapMM64(word) {
  // Swap address bits 0↔3, 1↔4, 2↔5 through three fixed shift-and-mask stages.
  for (const [shift, mask] of [[7n, 0x00AA00AA00AA00AAn], [14n, 0x0000CCCC0000CCCCn], [28n, 0x00000000F0F0F0F0n]]) {
    const swap = (word ^ (word >> shift)) & mask;
    word ^= swap ^ (swap << shift);
  }
  return word;
}

export const safetyTargetSpec = (w) => ((w ^ (w >> 1)) & 21) === 21;

export function logicNetForward64([f0, f1, f2, f3, f4, f5]) {
  const hidden = [f0 ^ f1, f2 ^ f3, f4 ^ f5];
  return { hidden, prediction: hidden[0] & hidden[1] & hidden[2] };
}

const features = range(6).map((k) => maskFor((w) => (w >> k) & 1));
const { hidden, prediction } = logicNetForward64(features);
const staticCore = maskFor((w) => range(3).every((k) => [0, 3].includes((w >> (2 * k)) & 3)));
const diag = maskFor((w) => (w >> 3) === (w & 7));
const flipped = flipMicroX64(diag);
const active = indices.filter((w) => has(prediction, w));

export function bitboardAudit() {
  return {
    samples: 64, wordBits: 64, layerOperations: { xor: 3, and: 2 }, exactArithmetic: 'u64 bitwise',
    featureMasks: features.map((m) => hex(m)), hiddenMasks: hidden.map((m) => hex(m)),
    netPred64: hex(prediction), activeIndices: [...active], popcount: active.length,
    classicalStaticMask64: hex(staticCore), staticIntersection: hex(prediction & staticCore),
    agreement: indices.filter((w) => has(prediction, w) === safetyTargetSpec(w)).length,
    flipMask: hex(evenPositions), diagSpine64: hex(diag), flippedSpine64: hex(flipped),
    restoredSpine64: hex(flipMicroX64(flipped)), swappedSpine64: hex(swapMM64(diag)),
    swappedBit42: hex(swapMM64(bit(42))), swappedBit21: hex(swapMM64(bit(21))),
    flipInvolutionAllBits: indices.every((w) => flipMicroX64(flipMicroX64(bit(w))) === bit(w)),
    transposeAllBits: indices.every((w) => swapMM64(bit(w)) === bit(((w & 7) << 3) | (w >> 3)))
  };
}

const primes = [2, 3, 5, 7, 11, 13];

function primeExponents(value) {
  return primes.map((p) => {
    let count = 0;
    while (value % p === 0) {
      value /= p;
      count++;
    }
    return count;
  });
}

function transaction(label, numerator, denominator) {
  const n = primeExponents(numerator);
  const d = primeExponents(denominator);
  const support = (exponents) => exponents.reduce((m, e, i) => e ? m | (1 << i) : m, 0);
  return { label, fraction: [numerator, denominator].join('/'), n, d,
    readMask: support(d), writeMask: support(n) | support(d), supportMask: support(n) | support(d) };
}

export function execTxAtomic(pool, tx) {
  const enabled = pool.every((e, i) => e >= tx.d[i]);
  return { tx: tx.label, enabled, pool: pool.map((e, i) => enabled ? e - tx.d[i] + tx.n[i] : e) };
}

const canRunLockFreeParallel = (a, b) => (a.supportMask & b.supportMask) === 0;
const initPool = [3, 2, 1, 2, 0, 1];
const reg0 = [2, 2, 0, 1];
const tx1 = transaction('tx₁', 5, 2);
const tx2 = transaction('tx₂', 11, 3);
const tx3 = transaction('tx₃', 7, 25);
const txA = transaction('T_A', 5, 2);
const txB = transaction('T_B', 7, 3);
const txC = transaction('T_C', 3, 5);

function tracePool(pool, order) {
  const trace = [{ tx: null, enabled: null, pool }];
  for (const tx of order) trace.push(execTxAtomic(trace.at(-1).pool, tx));
  return trace;
}

const additions = [transaction('5/2', 5, 2), transaction('5/3', 5, 3)];
const addition = tracePool([4, 5, 0], [...Array(4).fill(additions[0]), ...Array(5).fill(additions[1])]);
const waveRuns = {
  ab: tracePool(initPool, [tx1, tx2, tx3]), ba: tracePool(initPool, [tx2, tx1, tx3]),
  ac: tracePool(initPool, [tx1, tx3]), ca: tracePool(initPool, [tx3, tx1]),
  smallAB: tracePool(reg0, [txA, txB]), smallBA: tracePool(reg0, [txB, txA]),
  smallAC: tracePool(reg0, [txA, txC]), smallCA: tracePool(reg0, [txC, txA]), addition
};

export function schedulerAudit() {
  const describeTx = (tx) => ({
    ...tx, supportHex: hex(tx.supportMask, 2), supportBinary: tx.supportMask.toString(2).padStart(6, '0'),
    readHex: hex(tx.readMask, 2), readBinary: tx.readMask.toString(2).padStart(6, '0'),
    writeHex: hex(tx.writeMask, 2), writeBinary: tx.writeMask.toString(2).padStart(6, '0')
  });
  const pair = (a, b) => ({ overlap: a.supportMask & b.supportMask, parallel: canRunLockFreeParallel(a, b) });
  return structuredClone({
    primes, initPool, reg0, transactions: [tx1, tx2, tx3, txA, txB, txC].map(describeTx),
    pairs: { ab: pair(tx1, tx2), bc: pair(tx2, tx3), ac: pair(tx1, tx3), smallAB: pair(txA, txB), smallAC: pair(txA, txC) },
    wave1OrderAB: waveRuns.ab[2].pool, wave1OrderBA: waveRuns.ba[2].pool, wave2Final: waveRuns.ab[3].pool,
    additionSteps: addition.length - 1, additionHalted: additions.every((tx) => !execTxAtomic(addition.at(-1).pool, tx).enabled),
    runs: waveRuns
  });
}

function positEncoding(width) {
  const raw = [];
  for (const word of range(1 << width)) {
    const w = range(width).map((i) => (word >> i) & 1);
    if (w.reduce((weight, bit) => weight + bit, 0) % 2) {
      raw.push(w.map((b, i) => b ? -(i + 1) : i + 1));
    }
  }
  const extended = [];
  for (const gate of range(width - 2)) {
    const x = gate === 0 ? 1 : width + gate;
    const y = gate + 2;
    const z = width + gate + 1;
    extended.push([x, y, -z], [x, -y, z], [-x, y, z], [-x, -y, -z]);
  }
  const final = 2 * width - 2;
  extended.push([-final, width], [final, -width]);
  return { raw, extended };
}

const cnf6 = positEncoding(6);
const cnf12 = positEncoding(12);
function satisfies(clauses, assignment) {
  return clauses.every((clause) => clause.some((literal) =>
    Boolean((assignment >> (Math.abs(literal) - 1)) & 1) === (literal > 0)));
}

const parityRows = indices.map((word) => {
  const witnesses = range(16).filter((w) => satisfies(cnf6.extended, word | (w << 6)));
  return { word, raw: satisfies(cnf6.raw, word), witnesses };
});

export function positAudit() {
  return {
    agreement: parityRows.filter(({ raw, witnesses }) => raw === (witnesses.length > 0)).length,
    unique: parityRows.filter(({ witnesses }) => witnesses.length === 1).length,
    zero: parityRows.filter(({ witnesses }) => witnesses.length === 0).length,
    clauses6: { raw: cnf6.raw.length, extended: cnf6.extended.length },
    clauses12: { raw: cnf12.raw.length, extended: cnf12.extended.length },
    rows: structuredClone(parityRows)
  };
}

function gcd(a, b) {
  while (b !== 0n) [a, b] = [b, a % b];
  return abs(a);
}

function fraction(n, d = 1n) {
  const g = gcd(n, d) * (d < 0n ? -1n : 1n);
  return [n / g, d / g];
}
const add = ([a, b], [c, d]) => fraction(a * d + b * c, b * d);
const multiply = ([a, b], [c, d]) => fraction(a * c, b * d);
const negate = ([a, b]) => [-a, b];
const reciprocal = ([a, b]) => fraction(b, a);
const ratioText = ([n, d]) => d === 1n ? String(n) : n + '/' + d;
const jet = (...items) => items.map((v) => fraction(BigInt(v)));
const jetAdd = (a, b) => a.map((v, i) => add(v, b[i]));
const jetMul = (a, b) => a.map((_, k) =>
  a.slice(0, k + 1).reduce((v, coefficient, i) => add(v, multiply(coefficient, b[k - i])), fraction(0n)));

function jetInv([a, b, c]) {
  const zeroth = reciprocal(a);
  const first = negate(multiply(multiply(zeroth, zeroth), b));
  return [zeroth, first, negate(multiply(zeroth, add(multiply(b, first), multiply(c, zeroth))))];
}

const tJet = jet(1, 1, 0);
const numJet = jetMul(jet(2, 0, 0), tJet);
const denJet = jetAdd(jet(1, 0, 0), jetMul(tJet, tJet));
const inverseJet = jetInv(denJet);
const denCheck = jetMul(denJet, inverseJet);
const zArc = jetMul(numJet, inverseJet);
const second = multiply(zArc[2], fraction(2n));
const jetAudit = {
  t: tJet.map(ratioText), numerator: numJet.map(ratioText), denominator: denJet.map(ratioText),
  inverse: inverseJet.map(ratioText), denCheck: denCheck.map(ratioText), arc: zArc.map(ratioText),
  position: ratioText(zArc[0]), slope: ratioText(zArc[1]), secondDerivative: ratioText(second),
  // At this waist the slope is zero, so the curvature denominator is exactly one.
  signedCurvature: zArc[1][0] === 0n ? ratioText(second) : null
};

const obstacle = 0x00FFFFFFFFFFFFFFn;
const paths = { safe: 0x1800000000000000n, collision: 0x0000000000000400n };

export function octreeMacroSummary8(word) {
  return range(8).reduce((mask, i) => ((word >> BigInt(8 * i)) & 255n) ? mask | (1 << i) : mask, 0);
}
function broadphase(path) {
  const obstacleSummary = octreeMacroSummary8(obstacle);
  const pathSummary = octreeMacroSummary8(path);
  const candidate = obstacleSummary & pathSummary;
  const overlap = candidate ? obstacle & path : 0n;
  return { word: hex(path), pathSummary: hex(pathSummary, 2), candidate: hex(candidate, 2),
    fineOverlap: hex(overlap), hits: indices.filter((w) => has(overlap, w)), skipsNarrowphase: candidate === 0 };
}

// For Cayley parameters (a,b,c)/s, the unit quaternion is proportional to (s,a,b,c).
const [s, a, b, c] = [3n, 1n, 2n, 2n];
const rotationDen = s*s + a*a + b*b + c*c;
const rotation = [
  [s*s + a*a - b*b - c*c, 2n*(a*b - s*c), 2n*(a*c + s*b)],
  [2n*(a*b + s*c), s*s - a*a + b*b - c*c, 2n*(b*c - s*a)],
  [2n*(a*c - s*b), 2n*(b*c + s*a), s*s - a*a - b*b + c*c]
];
const product = (matrix, vector, zero) =>
  matrix.map((row) => row.reduce((sum, entry, i) => sum + entry * vector[i], zero));
const rotations = [{ numerator: [1n, 0n, 0n], denominator: 1n, float: [1, 0, 0] }];
const floatMatrix = rotation.map((row) => row.map((n) => Number(n) / Number(rotationDen)));
for (let i = 1; i <= 32; i++) {
  const previous = rotations.at(-1);
  rotations.push({
    numerator: product(rotation, previous.numerator, 0n), denominator: previous.denominator * rotationDen,
    float: product(floatMatrix, previous.float, 0)
  });
}
const norm = (v, zero) => v.reduce((sum, x) => sum + x * x, zero);
export function cayleyAudit() {
  return {
    jet: structuredClone(jetAudit),
    obstacle: hex(obstacle), obstacleSummary: hex(octreeMacroSummary8(obstacle), 2),
    safe: broadphase(paths.safe), collision: broadphase(paths.collision),
    rotation: rotations.map(({ numerator, denominator }) => ({
      xyz: numerator.map((n) => ratioText(fraction(n, denominator))),
      normSquared: ratioText(fraction(norm(numerator, 0n), denominator ** 2n))
    }))
  };
}

function zeckField(value) {
  let remainder = BigInt(value);
  const basis = [1n, 2n];
  while (basis.at(-1) <= remainder) basis.push(basis.at(-1) + basis.at(-2));
  const bits = basis.map(() => '0');
  for (let i = basis.length - 1; i >= 0; i--) {
    if (basis[i] > remainder) continue;
    bits[i] = '1';
    remainder -= basis[i];
  }
  return bits.join('').replace(/0+$/, '') + '1';
}

function decodeFields(stream) {
  const values = [];
  let total = 0n, f = 1n, next = 2n, previous = false;
  for (const ch of stream) {
    const one = ch === '1';
    if (one && previous) {
      values.push(Number(total) - 1);
      total = 0n;
      [f, next] = [1n, 2n];
      previous = false;
      continue;
    }
    if (one) total += f;
    [f, next] = [next, f + next];
    previous = one;
  }
  if (f !== 1n) throw new RangeError('Unterminated Fibonacci field');
  return values;
}

const zigZag = (e) => e >= 0 ? 2 * e : -2 * e - 1;
const unzigZag = (e) => e % 2 === 0 ? e / 2 : -(e + 1) / 2;
const force = [1, 1, -2, 0, 0, 0, 0];
const axes = ['kg', 'm', 's', 'A', 'K', 'mol', 'cd'];

function pack(values, { signed = false, elide = false } = {}) {
  const raw = signed ? values.map(zigZag) : [...values];
  const stored = elide ? raw.slice(0, raw.findLastIndex((e) => e !== 0) + 1) : raw;
  const shifted = raw.map((e) => e + 1);
  const fields = stored.map((e) => zeckField(e + 1));
  const stream = fields.join('');
  const decoded = decodeFields(stream);
  while (decoded.length < raw.length) decoded.push(0);
  return { values: [...values], raw, shifted, fields, stream, width: stream.length,
    payload: stream.length - fields.length, terminators: fields.length, freeBits: 64 - stream.length,
    decoded: signed ? decoded.map(unzigZag) : decoded };
}

const smooth = [88, 54, 33];
const cosmic = 2n ** 88n * 3n ** 54n * 5n ** 33n;
const stepped = execTxAtomic([...smooth, 0, 0, 0], transaction('91/30', 91, 30));
const primeCases = {
  forceFull: pack(force, { signed: true }), forceElided: pack(force, { signed: true, elide: true }),
  hub: pack(primeExponents(2730)), cosmic: pack(smooth), stepped: pack(stepped.pool)
};

export function primeZeckAudit() {
  return {
    axes: [...axes], primes: [...primes], ...structuredClone(primeCases), hubValue: 2730,
    cosmicValue: String(cosmic), cosmicDigits: String(cosmic).length, above10To75: cosmic > 10n ** 75n,
    overflowFactor: String(cosmic / (1n << 64n)), cosmicExplicit: pack([...smooth, 0, 0, 0]),
    steppedValue: String(cosmic * 91n / 30n), steppedEnabled: stepped.enabled
  };
}

export function mathAudit() {
  return { posit: positAudit(), logicNet: bitboardAudit(), scheduler: schedulerAudit(), cayley: cayleyAudit(), primeZeck: primeZeckAudit() };
}

const cardsData = {
  [positId]: {
    title: ['电路等价微内核', 'Circuit microkernel'],
    note: ['对全部 64 个输入检查前缀异或见证。', 'Check prefix-XOR witnesses for all 64 inputs.'],
    modes: { parity: ['前缀异或见证', 'Prefix-XOR witnesses'], cnf: ['12 位 CNF', '12-bit CNF'] },
    camera: [-0.44, 0.70]
  },
  [logicId]: {
    title: ['64 样本位板逻辑网', '64-sample LogicNet'],
    note: ['逐层点亮满足安全规格的八个样本。', 'Follow the layers to the eight samples that meet the safety spec.'],
    modes: {
      network: ['逻辑网评估', 'Network evaluation'], features: ['六个位掩码', 'Six feature masks'],
      flip: ['微轴 X 翻转', 'Micro-X flip'], transpose: ['宏微转置', 'Macro–micro transpose']
    },
    camera: [-0.40, 0.69]
  },
  [waveId]: {
    title: ['素数掩码波次', 'Prime-mask waves'],
    note: ['反转事务顺序，查看共享槽何时会改变结果。', 'Reverse transaction order to see when a shared slot changes the result.'],
    modes: {
      ab: ['第 1 波 A→B，再运行 C', 'Wave 1 A→B, then C'], ba: ['第 1 波 B→A，再运行 C', 'Wave 1 B→A, then C'],
      ac: ['共享槽 A→C', 'Shared slot A→C'], ca: ['共享槽 C→A', 'Shared slot C→A'],
      smallAB: ['四槽 A→B', 'Four slots A→B'], smallBA: ['四槽 B→A', 'Four slots B→A'],
      smallAC: ['四槽 A→C', 'Four slots A→C'], smallCA: ['四槽 C→A', 'Four slots C→A'],
      addition: ['九步无进位加法', 'Nine-step carry-free addition']
    },
    camera: [-0.24, 0.66]
  },
  [cayleyId]: {
    title: ['凯莱射流与八叉树', 'Cayley jets and octree'],
    note: ['在同一场景切换净空路径与碰撞，并查看精确曲率。', 'Switch between clear and colliding paths, or inspect exact curvature.'],
    modes: {
      safe: ['净空路径', 'Clear path'], collision: ['碰撞路径', 'Collision path'],
      jet: ['精确射流曲率', 'Exact jet curvature'], rotation: ['重复有理旋转', 'Repeated rational rotation']
    },
    camera: [-0.53, 0.52]
  },
  [zeckId]: {
    title: ['光滑数与 SI 量纲', 'Smooth numbers and SI dimensions'],
    note: ['编码、解码，再省略力学量纲末尾的零轴。', 'Encode and decode force, then omit its trailing zero axes.'],
    modes: {
      forceFull: ['力 · 显式七轴', 'Force · explicit axes'], forceElided: ['力 · 省尾零', 'Force · zero axes elided'],
      hub: ['2730 · 六素数槽', '2730 · six prime slots'], cosmic: ['光滑数 · 76 位十进制', 'Smooth number · 76 digits'],
      stepped: ['光滑数 · 91/30 步进', 'Smooth number · 91/30 step']
    },
    camera: [-0.38, 0.66]
  }
};

const faces = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
function addBox(mesh, [x, y, z], [width, depth, height], scale) {
  const x0 = x - width / 2, x1 = x + width / 2;
  const y0 = y - depth / 2, y1 = y + depth / 2;
  const z0 = z - height / 2, z1 = z + height / 2;
  const offset = mesh.vertices.length;
  const corners = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
    [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  mesh.vertices.push(...corners.map((corner) => corner.map((v) => v * scale)));
  mesh.faces.push(...faces.map((face) => face.map((i) => i + offset)));
}

const boardXY = (i) => [(i % 8 - 3.5) * 0.252, (Math.floor(i / 8) - 3.5) * 0.252];
function registerBoard(box, colors, chosen = -1) {
  box('faint', [0, 0, -0.16], [2.10, 2.10, 0.17]);
  for (const w of indices) {
    const [x, y] = boardXY(w);
    const role = colors[w] || 'dim';
    const h = chosen === w ? 0.32 : role === 'dim' ? 0.085 : 0.19;
    box(role, [x, y, -0.074 + h/2], [0.218, 0.218, h]);
    if (chosen === w) box('amber', [x, y, 0.25], [0.15, 0.15, 0.041]);
  }
}

const logicLayers = [...features, ...hidden, prediction, staticCore, prediction & staticCore];
const logicLabels = ['f₀', 'f₁', 'f₂', 'f₃', 'f₄', 'f₅', 'hₓ', 'hᵧ', 'h𝓏', 'pred₆₄', 'M_static', 'pred₆₄ & M_static'];
const networkLayers = [6, 7, 8, 9, 10, 11];
const jetLabels = ['t', '2t', '1+t²', '(1+t²)⁻¹', 'den × den⁻¹', 'z'];
const jetValues = [jetAudit.t, jetAudit.numerator, jetAudit.denominator, jetAudit.inverse, jetAudit.denCheck, jetAudit.arc];
const dispatch = [
  ['电路微内核 · TENSOR_2C2C', 'Circuit microkernel · TENSOR_2C2C'],
  ['逻辑网 · TENSOR_2C2C', 'LogicNet · TENSOR_2C2C'],
  ['波次调度 · BILOCAL_Q64', 'Wave scheduling · BILOCAL_Q64'],
  ['精确几何 · Jet3Q / u64', 'Exact geometry · Jet3Q / u64'],
  ['光滑数与 SI · PRIME_ZECK64', 'Smooth numbers and SI · PRIME_ZECK64']
];
const lastStep = {
  parity: 3, cnf: 2, network: networkLayers.length - 1, features: 5, flip: 2, transpose: 2,
  safe: 2, collision: 2, jet: jetLabels.length - 1, rotation: rotations.length - 1,
  ...Object.fromEntries(Object.entries(waveRuns).map(([id, run]) => [id, run.length - 1])),
  ...Object.fromEntries(Object.keys(primeCases).map((id) => [id, 2]))
};
const openingStep = { parity: 3, cnf: 2, network: 3, safe: 1, collision: 2, jet: 5, rotation: 32,
  forceFull: 1, forceElided: 1, hub: 1, cosmic: 1, stepped: 1 };

function drawStack(box, values, colors) {
  box('faint', [0, 0, -0.30], [2.23, 1.80, 0.18]);
  const width = 2.03 / values.length;
  values.forEach((v, i) => {
    const x = width * (i - (values.length - 1) / 2);
    box('dim', [x, 0, -0.16], [width * 0.91, 1.60, 0.11]);
    for (const level of range(Math.abs(v))) {
      box(colors[i], [x, 0, -0.044 + level * 0.118], [width * 0.78, 0.90, 0.107]);
    }
  });
}

function drawOctree(box, path, step) {
  const pathSummary = octreeMacroSummary8(path);
  const candidates = octreeMacroSummary8(obstacle) & pathSummary;
  const fine = step === 2 && candidates !== 0;
  if (!candidates) box('faint', [0, 0, -0.99], [2.04, 2.04, 0.16]);
  for (const i of indices) {
    const macro = i >> 3, local = i & 7;
    if (fine && !(candidates & (1 << macro))) continue;
    const center = range(3).map((k) => {
      const within = (local >> k & 1) - 0.5;
      return fine ? within * 0.95 : ((macro >> k & 1) - 0.5) * 1.04 + within * 0.41;
    });
    const atPath = step > 0 && has(path, i);
    const occupied = has(obstacle, i);
    if (!occupied && !atPath) continue;
    const role = atPath ? (fine && occupied ? 'magenta' : 'amber') :
      step === 1 && (candidates & (1 << macro)) ? 'violet' : 'cyan';
    const side = fine ? 0.88 : 0.389;
    box(role, center, [side, side, side]);
  }
}

function solidScale({ W, H }) {
  if (W <= 0 || H <= 0) return 1;
  return W >= H ? Math.min(1.62, 0.95 * Math.sqrt(W / H)) :
    Math.min(1.22, 0.95 * Math.sqrt(H / W));
}

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const state = { preset: positId, mode: 'parity', step: 0, sample: 42, lens: 'num', expanded: false };
  const audit = mathAudit();
  const stage = $('stage');
  const handle = $('stageHandle');
  const scene = kit.solid(stage, { canvas: $('cv'), radius: 0.30, cy: 0.53, wheel: false, onChange: () => paint() });
  const color = (role) => TRV.css('--tr-' + role) || TRV.palette[role];
  const paint = kit.painter(() => {
    scene.begin();
    const scale = solidScale(scene);
    const meshes = new Map();
    const box = (role, center, size) => {
      if (!meshes.has(role)) meshes.set(role, { vertices: [], faces: [] });
      addBox(meshes.get(role), center, size, scale);
    };
    const { preset, mode, step, sample } = state;
    if (preset === positId) {
      if (mode === 'parity') {
        const count = [2, 3, 5, 6][step];
        registerBoard(box, parityRows.map(({ word, raw }) =>
          (step === 3 ? raw : range(count).reduce((p, i) => p ^ ((word >> i) & 1), 0) === 0) ? 'cyan' : 'violet'), sample);
      } else {
        const rawTiles = Array(32).fill('violet');
        const gateTiles = [...Array(10).fill('cyan'), ...Array(2).fill('sigma')];
        registerBoard(box, step === 0 ? rawTiles : step === 1 ? gateTiles : [...rawTiles, ...gateTiles]);
      }
    } else if (preset === logicId) {
      let word;
      if (mode === 'flip') word = [diag, flipped, flipMicroX64(flipped)][step];
      else if (mode === 'transpose') word = [bit(42), swapMM64(bit(42)), swapMM64(bit(21))][step];
      else word = logicLayers[mode === 'features' ? step : networkLayers[step]];
      registerBoard(box, indices.map((w) => has(word, w) ? 'cyan' :
        mode === 'transpose' && has(diag, w) ? 'violet' :
        mode === 'network' && has(staticCore, w) ? 'violet' : 'dim'), sample);
    } else if (preset === waveId) {
      const run = waveRuns[mode];
      const current = run[step];
      const previous = run[Math.max(0, step - 1)];
      drawStack(box, current.pool, current.pool.map((e, i) =>
        e > previous.pool[i] ? 'cyan' : e < previous.pool[i] ? 'violet' : 'sigma'));
    } else if (preset === cayleyId) {
      if (mode in paths) drawOctree(box, paths[mode], step);
      else if (mode === 'jet') {
        const values = jetValues[step].map((v) => {
          const [n, d = 1] = v.split('/').map(Number);
          return 4 * n / d;
        });
        drawStack(box, values, values.map((v) => v < 0 ? 'magenta' : 'cyan'));
      } else {
        const { numerator, denominator } = rotations[step];
        const direction = numerator.map((n) => Number(n) / Number(denominator));
        scene.glass('unit', [0, 0, 0], 1.02 * scale, { color: color('cyan') });
        scene.bead(direction.map((v) => v * scale), { color: color('amber'), r: 0.10 });
        for (let k = 0; k < 3; k++) {
          const coordinate = range(3).map((i) => i === k ? 1 : 0);
          scene.circle([0, 0, 0], coordinate, scale, { color: color('dim'), alpha: 0.55 });
        }
        const subdivisions = 28;
        scene.surface('rotation-ball', (u, v) => {
          const azimuth = 2 * Math.PI * u, polar = Math.PI * v;
          return [Math.cos(azimuth) * Math.sin(polar), Math.sin(azimuth) * Math.sin(polar), Math.cos(polar)].map((x) => x * scale * 0.92);
        }, { nu: subdivisions, nv: 16, color: color('blue') });
      }
    } else {
      const code = primeCases[mode];
      const colors = step === 0 ? code.fields.flatMap((field, i) => Array(field.length).fill(i % 2 ? 'violet' : 'cyan')) :
        code.fields.flatMap((field) => [...field].map((b, i) => i === field.length - 1 ? 'amber' : b === '1' ? 'cyan' : 'faint'));
      registerBoard(box, colors);
    }
    for (const [role, mesh] of meshes) scene.poly(role, mesh, { edges: false, color: color(role) });
    scene.end();
  }, [stage]);

  function content() {
    const { preset, mode, step, sample, lens } = state;
    const texts = (zh, en, value) => [L(zh, en), value];
    const row = (label, value) => [label, value];
    const [logic, scheduler, cayley, prime] = [audit.logicNet, audit.scheduler, audit.cayley, audit.primeZeck];
    const list = (v) => vectors([v])[0];
    const sequence = (items) => vectors(items).join(' → ');
    let detail, legend, rows;
    if (preset === positId) {
      const { raw, witnesses } = parityRows[sample];
      const prefix = range(5).map((i) => range(i + 2).reduce((p, k) => p ^ ((sample >> k) & 1), 0));
      detail = mode === 'cnf' ? ['2048', '42', '2048 → 42'][step] + ' ' + L('条子句', 'clauses') :
        audit.posit.agreement + ' / 64 ' + L('输入等价', 'equivalent inputs');
      legend = mode === 'cnf' ? L('紫：每格 64 条原始子句。青：每道异或四条。白：末端等式。', 'Violet: 64 raw clauses per tile. Cyan: four per XOR. White: final equality.') :
        L('青：当前异或为零。紫：为一。金：选中输入。', 'Cyan: current XOR is zero. Violet: one. Amber: selected input.');
      rows = [
        texts('唯一见证／无见证', 'Unique / zero witnesses', audit.posit.unique + ' / ' + audit.posit.zero),
        row('w = ' + sample, sample.toString(2).padStart(6, '0') + ' · ' + (raw ? L('偶校验', 'even') : L('奇校验', 'odd'))),
        texts('前缀异或（低位优先）', 'Prefix XOR (low bit first)', list(prefix)),
        texts('满足全部子句的 X₁…X₄', 'X₁…X₄ satisfying all clauses', witnesses.length ?
          list(range(4).map((i) => witnesses[0] >> i & 1)) : '∅'),
        row('n = 6', audit.posit.clauses6.raw + ' → ' + audit.posit.clauses6.extended),
        row('n = 12', audit.posit.clauses12.raw + ' → ' + audit.posit.clauses12.extended)
      ];
    } else if (preset === logicId) {
      const layer = mode === 'features' ? step : networkLayers[step];
      const mask = mode === 'flip' ? [logic.diagSpine64, logic.flippedSpine64, logic.restoredSpine64][step] :
        mode === 'transpose' ? [hex(bit(42)), logic.swappedBit42, logic.swappedBit21][step] : hex(logicLayers[layer]);
      detail = (mode === 'flip' ? 'flipMicroX64' : mode === 'transpose' ? 'swapMM64' : logicLabels[layer]) + ' · ' + mask;
      legend = mode === 'transpose' ? L('青：换位位元。紫：固定对角脊。', 'Cyan: transposed bit. Violet: fixed diagonal spine.') :
        L('青：掩码置位。紫：经典静态核。金：选中样本。', 'Cyan: mask bit set. Violet: static core. Amber: selected sample.');
      rows = [
        texts('预测与标量规格', 'Prediction vs scalar spec', logic.agreement + '/64 · ' + L('八个激活样本', 'eight active samples')),
        texts('激活样本', 'Active samples', list(logic.activeIndices)),
        row('w = ' + sample, list(range(6).map((k) => (sample >> k) & 1)) + ' → ' + Number(safetyTargetSpec(sample))),
        row('pred₆₄ & M_static', logic.netPred64 + '\n& ' + logic.classicalStaticMask64 + '\n= ' + logic.staticIntersection),
        texts('六个特征掩码', 'Six feature masks', logic.featureMasks.map((m, i) => 'f' + i + '  ' + m).join('\n')),
        texts('三轴异或掩码', 'Three XOR masks', logic.hiddenMasks.join('\n')),
        texts('固定宽度位运算', 'Fixed-width bitwise layer', '3 XOR + 2 AND · O(1) · 0 FP'),
        row('flipMicroX64 · ' + logic.flipMask, [logic.diagSpine64, logic.flippedSpine64, logic.restoredSpine64].join('\n→ ')),
        row('swapMM64 · 42 ↔ 21', L('固定 ', 'Fixed ') + logic.swappedSpine64)
      ];
    } else if (preset === waveId) {
      const run = waveRuns[mode];
      const current = run[step];
      const compact = run[0].pool.length < 6;
      const relevant = compact ? scheduler.transactions.slice(3) : scheduler.transactions.slice(0, 3);
      detail = (current.tx ?? 's₀') + ' · ' + list(current.pool);
      legend = L('列从左到右为素数 ', 'Columns from left to right are primes ') + primes.slice(0, current.pool.length).join(', ');
      rows = [
        texts('当前槽位', 'Current pool', list(current.pool)),
        texts('原子步骤', 'Atomic step', current.tx == null ? L('初始状态', 'Initial state') :
          current.tx + (current.enabled ? L(' 已提交', ' committed') : L(' 未满足分母槽，原样返回', ' blocked by denominator slots, pool unchanged'))),
        texts('完整轨迹', 'Full trace', sequence(run.map((entry) => entry.pool))),
        texts('事务的读／写／支持掩码', 'Read / write / support masks', relevant.map((tx) =>
          tx.label + ' = ' + tx.fraction + '\nn ' + list(tx.n.slice(0, current.pool.length)) + '  d ' + list(tx.d.slice(0, current.pool.length)) +
          '\n' + tx.readHex + '/' + tx.writeHex + '/' + tx.supportHex +
          '\n' + tx.readBinary + '/' + tx.writeBinary + '/' + tx.supportBinary).join('\n\n')),
        texts('第 1 波的两种顺序', 'Wave 1 in both orders', list(scheduler.wave1OrderAB) + ' = ' + list(scheduler.wave1OrderBA)),
        texts('共享素数 5', 'Shared prime 5', list(waveRuns.ac.at(-1).pool) + ' ≠ ' + list(waveRuns.ca.at(-1).pool)),
        texts('第 2 波', 'Wave 2', list(scheduler.wave2Final)),
        texts('支持掩码交集', 'Support mask intersections', Object.entries(compact ?
          { 'A & B': scheduler.pairs.smallAB, 'A & C': scheduler.pairs.smallAC } :
          { 'A & B': scheduler.pairs.ab, 'B & C': scheduler.pairs.bc, 'A & C': scheduler.pairs.ac })
          .map(([pair, { overlap }]) => pair + ' = ' + hex(overlap, 2)).join(' · ')),
        texts('并行条件', 'Parallelism condition', L('支持掩码无交，且各事务独占独立存储的槽位。', 'Disjoint support and exclusive access to independently stored slots.'))
      ];
      if (mode === 'addition') rows.splice(3, 1, texts('优先规则 5/2，5/3', 'Priority rules 5/2, 5/3',
        scheduler.additionSteps + ' ' + L('步后停机', 'steps to halt') + ' · ' + list(addition.at(-1).pool)));
    } else if (preset === cayleyId) {
      const path = mode === 'collision' ? cayley.collision : cayley.safe;
      const { jet, rotation } = cayley;
      const normError = (norm(rotations[mode === 'rotation' ? step : 32].float, 0) - 1).toExponential(3);
      const h = [1e-1, 1e-2, 1e-3, 1e-5, 1e-7, 1e-9][mode === 'jet' ? step : 5];
      const arcFloat = (t) => 2 * t / (1 + t * t);
      const estimate = (arcFloat(1 + h) - 2 * arcFloat(1) + arcFloat(1 - h)) / (h * h);
      detail = mode === 'rotation' ? 'x² + y² + z² = ' + rotation[step].normSquared + ' · ' + step + ' / 32' :
        mode === 'jet' ? jetLabels[step] + ' = ' + list(jetValues[step]) :
        step === 0 ? 'S₈(O) = ' + cayley.obstacleSummary :
          mode === 'collision' && step === 2 ? 'O & P = ' + path.fineOverlap :
            cayley.obstacleSummary + ' & ' + path.pathSummary + ' = ' + path.candidate;
      legend = mode === 'rotation' ? L('金色标记按有理矩阵旋转，单位范数保持不变。', 'The amber marker follows the rational rotation at fixed unit norm.') :
        mode === 'jet' ? L('三列为 1、η、η² 的系数。每块为 1/4，洋红为负。', 'Columns are coefficients of 1, η and η². One block is 1/4. Magenta is negative.') :
          mode === 'collision' && step === 2 ?
            L('放大宏块 1，洋红标出碰撞位 10。', 'Octant 1 enlarged. Magenta marks collision bit 10.') :
            L('青：障碍体素。金：路径。紫：候选宏块。', 'Cyan: obstacles. Amber: path. Violet: candidate octant.');
      rows = [
        texts('曲率 (z, z′, z″, κ)', 'Curvature (z, z′, z″, κ)', list([jet.position, jet.slope, jet.secondDerivative, jet.signedCurvature])),
        row('2t · 1+t²', list(jet.numerator) + ' · ' + list(jet.denominator)),
        row('den⁻¹ · den × den⁻¹', list(jet.inverse) + ' · ' + list(jet.denCheck)),
        row('z(1+η)', list(jet.arc)),
        texts('障碍体及宏摘要', 'Obstacle and macro summary', cayley.obstacle + ' → ' + cayley.obstacleSummary),
        texts('净空路径', 'Clear path', cayley.safe.word + '\n' + cayley.safe.pathSummary + ' & ' +
          cayley.obstacleSummary + ' = ' + cayley.safe.candidate + ' · ' + L('跳过 64 个细体素', '64 fine voxels skipped')),
        texts('碰撞候选', 'Collision candidate', cayley.collision.word + '\n' + cayley.collision.pathSummary + ' & ' +
          cayley.obstacleSummary + ' = ' + cayley.collision.candidate + '\n' + cayley.collision.fineOverlap +
          ' → ' + L('位 ', 'bit ') + cayley.collision.hits.join(', ')),
        texts('IEEE-754 二阶差分对照', 'IEEE-754 second difference comparison',
          'h = ' + h.toExponential() + ' · z″ ≈ ' + estimate.toPrecision(6) + ' · Δ = ' + (estimate + 1).toExponential(3)),
        texts('重复凯莱旋转的范数平方', 'Squared norm after Cayley rotation',
          rotation[mode === 'rotation' ? step : 32].normSquared + ' · ' + L('有理误差 0', 'rational error 0')),
        texts('IEEE-754 矩阵对照 · 范数平方误差', 'IEEE-754 matrix comparison · squared norm error', normError)
      ];
    } else {
      const code = prime[mode];
      const axisLabels = mode.startsWith('force') ? axes : primes.slice(0, code.values.length);
      detail = step === 0 ? list(code.shifted) : step === 1 ? code.width + ' ' + L('位', 'bits') : list(code.decoded);
      legend = step === 0 ? L('青、紫交替标出各轴的编码字段。', 'Alternating cyan and violet mark axis fields.') :
        L('按行从左到右读。金：封口位。青：载荷 1。', 'Read left to right by row. Amber: terminator. Cyan: payload 1.');
      rows = [
        texts('已用／空余位', 'Used / free bits', code.width + ' / ' + code.freeBits),
        texts('轴顺序', 'Axis order', axisLabels.join(', ')),
        mode.startsWith('force') ?
          texts('原指数 → ZigZag → 加一', 'Exponents → ZigZag → add one', sequence([code.values, code.raw, code.shifted])) :
          texts('原指数 → 加一', 'Exponents → add one', sequence([code.values, code.shifted])),
        texts('封口字段', 'Terminated fields', code.fields.join(' | ')),
        texts('规范位流', 'Canonical stream', code.stream),
        texts('载荷 + 封口', 'Payload + terminators', code.payload + ' + ' + code.terminators),
        texts('解码后的指数', 'Decoded exponents', list(code.decoded)),
        texts('光滑数示例', 'Smooth number examples',
          '2730 · ' + prime.hub.width + '\n2⁸⁸ · 3⁵⁴ · 5³³ > 10⁷⁵ · ' + prime.cosmic.width + '\n× 91/30 · ' + prime.stepped.width),
        texts('力的显式与省尾零编码', 'Force, explicit and elided', prime.forceFull.width + ' / ' + prime.forceElided.width)
      ];
    }
    $('stageTitle').textContent = L(...cardsData[preset].title);
    $('stageSub').textContent = 'NUM · ' + detail;
    $('legend').textContent = lens === 'model' ? 'MODEL · ' + L(...dispatch[PRESETS.indexOf(preset)]) : legend;
    $('readouts').replaceChildren(...rows.map(([label, value]) => {
      const div = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      div.append(dt, dd);
      return div;
    }));
    $('samplePicker').hidden = preset !== logicId && !(preset === positId && mode === 'parity');
    $('sample').value = String(sample);
    $('architecture').hidden = lens !== 'model';
    if (lens === 'model') {
      $('domainList').replaceChildren(...dispatch.map((domain, i) => {
        const li = document.createElement('li');
        li.textContent = L(...domain);
        li.classList.toggle('current', PRESETS[i] === preset);
        return li;
      }));
      $('conventional').textContent = L('标量、浮点和向量 ALU 继续处理稠密 PDE、GEMM、FFT 和动态图。', 'Scalar, floating-point and vector ALUs handle dense PDEs, GEMM, FFT and dynamic graphs.');
    }
  }

  const clock = kit.clock({
    range: $('lam'), play: $('play'), label: $('tau'), rate: 2.5, step: 1,
    format: (t, max) => Math.floor(t) + ' / ' + max,
    onChange(t) {
      const step = Math.floor(t);
      if (step === state.step) return;
      state.step = step;
      refresh();
    }
  });

  function refresh() {
    content();
    scene.refresh();
  }

  function setStep(step) {
    if (!Number.isInteger(step) || step < 0 || step > lastStep[state.mode]) return;
    clock.pause();
    clock.set(step);
  }

  function setMode(mode) {
    if (!Object.hasOwn(cardsData[state.preset].modes, mode)) return;
    clock.pause();
    if (mode === 'collision' || state.mode === 'collision') {
      const [yaw, pitch] = mode === 'collision' ? [2.61, -0.52] : cardsData[state.preset].camera;
      Object.assign(scene.cam, { yaw, pitch, zoom: 1 });
    }
    state.mode = mode;
    $('experiment').value = mode;
    state.step = openingStep[mode] ?? lastStep[mode];
    clock.setMax(lastStep[mode], true);
    clock.set(state.step, true);
    refresh();
  }

  function updateModes() {
    const modes = cardsData[state.preset].modes;
    $('experiment').replaceChildren(...Object.entries(modes).map(([mode, label]) => new Option(L(...label), mode)));
    $('experiment').value = state.mode;
  }

  const cards = kit.cards($('presets'), {
    notes: Object.fromEntries(PRESETS.map((id) => [id, cardsData[id].note])),
    noteEl: $('presetNote'), tour: $('tour'),
    onPick(preset) {
      state.preset = preset;
      const [yaw, pitch] = cardsData[preset].camera;
      Object.assign(scene.cam, { yaw, pitch, zoom: 1 });
      updateModes();
      setMode(Object.keys(cardsData[preset].modes)[0]);
    }
  });

  function setPreset(preset) {
    if (PRESETS.includes(preset)) cards.pick(preset);
  }

  function setSample(sample) {
    if (!Number.isInteger(sample) || sample < 0 || sample > 63) return;
    state.sample = sample;
    refresh();
  }

  function setLens(lens) {
    if (lens !== 'num' && lens !== 'model') return;
    state.lens = lens;
    lenses.set(lens, true);
    refresh();
  }

  function setPalette(palette) {
    if (palette !== 'screen' && palette !== 'paper') return;
    document.documentElement.dataset.trPalette = palette;
    $('palette').setAttribute('aria-pressed', String(palette === 'paper'));
    scene.refresh();
  }

  const lenses = kit.chips($('lensChips'), 'lens', setLens);
  $('experiment').addEventListener('change', (event) => setMode(event.target.value));
  $('sample').replaceChildren(...indices.map((i) => new Option(String(i), i)));
  $('sample').addEventListener('change', (event) => setSample(Number(event.target.value)));
  $('palette').addEventListener('click', () => setPalette(document.documentElement.dataset.trPalette === 'paper' ? 'screen' : 'paper'));
  $('rew').addEventListener('click', () => setStep(0));

  // A stationary tap on a register cell selects its word. Dragging from a cell still orbits the scene.
  let tap;
  stage.addEventListener('pointerdown', (event) => {
    tap = event.isPrimary && !event.target.closest('select, button') ? [event.pointerId, event.clientX, event.clientY] : null;
  });
  stage.addEventListener('pointermove', (event) => {
    if (tap && Math.hypot(event.clientX - tap[1], event.clientY - tap[2]) > 5) tap = null;
  });
  stage.addEventListener('pointercancel', () => { tap = null; });
  stage.addEventListener('pointerup', (event) => {
    if (!tap || tap[0] !== event.pointerId) return;
    tap = null;
    if ($('samplePicker').hidden) return;
    const hit = scene.hit(event);
    if (!hit) return;
    const scale = solidScale(scene);
    const [x, y] = hit.point.map((v) => Math.round(v / (0.252 * scale) + 3.5));
    if (x >= 0 && x < 8 && y >= 0 && y < 8) setSample(8 * y + x);
  });

  function updateHandle() {
    handle.setAttribute('aria-expanded', String(state.expanded));
    handle.setAttribute('aria-label', state.expanded ? L('收起舞台', 'Collapse stage') : L('展开舞台', 'Expand stage'));
    handle.firstElementChild.textContent = state.expanded ? '↙' : '⛶';
  }
  function expand(value) {
    state.expanded = value;
    stage.classList.toggle('is-expanded', value);
    updateHandle();
    scene.refresh();
  }
  handle.addEventListener('click', () => expand(!state.expanded));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.expanded) {
      expand(false);
      handle.focus({ preventScroll: true });
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });

  const drawer = TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
  $('infoBtn').addEventListener('click', () => clock.pause());
  $('drawer').addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !drawer.isOpen()) return;
    const controls = [...$('drawer').querySelectorAll('button, a[href]')].filter((el) => el.getClientRects().length);
    if (event.shiftKey && document.activeElement === controls[0]) {
      event.preventDefault();
      controls.at(-1).focus();
    } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
      event.preventDefault();
      controls[0].focus();
    }
  });
  TRV.onLang(() => { updateModes(); updateHandle(); content(); });
  if (TRV.still) stage.classList.add('still');
  setPreset(cards.initial(positId));
  const initialPalette = new URLSearchParams(location.search).get('palette');
  if (initialPalette === 'paper') setPalette(initialPalette);
  TRV.hudFit();

  window.__VIZ_API__ = Object.freeze({
    presets: PRESETS,
    getState: () => ({ ...state, lang: TRV.lang(), playing: clock.playing, t: clock.t, camera: { ...scene.cam } }),
    mathAudit, positAudit, bitboardAudit, schedulerAudit, cayleyAudit, primeZeckAudit,
    getLeanGids: () => [...$('drawer').querySelectorAll('[data-lean-gid]')].map((link) => ({
      gid: link.dataset.leanGid, axiomFree: Boolean(link.closest('[data-axiom-free]'))
    })),
    setPreset, setMode, setStep, setSample, setLens, setPalette, setLang: TRV.setLang,
    renderNow() { scene.refresh(); paint.now(); }
  });
  window.TRV_THUMB = () => { setPreset(cards.initial(positId)); paint.now(); };
}

if (typeof window !== 'undefined') mount();
