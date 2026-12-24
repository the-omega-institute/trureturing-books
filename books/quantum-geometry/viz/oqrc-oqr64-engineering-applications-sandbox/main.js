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
    title: ['校验每道异或门', 'Check each XOR gate'],
    note: ['翻动一个输入位。前缀见证经过四道门，末端与第六位比对。', 'Flip one input. Four gates build a witness, then compare it with the sixth bit.'],
    modes: { parity: ['前缀异或见证', 'Prefix-XOR witnesses'], cnf: ['12 位 CNF', '12-bit CNF'] },
    camera: [-0.44, 0.70]
  },
  [logicId]: {
    title: ['64 样本位板逻辑网', '64-sample LogicNet'],
    note: ['换掉第一道异或门，观察 64 位输出中哪些偏离规格。', 'Replace the first XOR and watch which of the 64 outputs depart from the spec.'],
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
    title: ['位流与双轨派发', 'Bits and dispatch'],
    note: ['切换省尾零编码，观察还原的各轴。双轨模式按负载派发。', 'Elide the zero tail and check the restored axes. Compare workloads in dual dispatch.'],
    modes: {
      forceFull: ['力 · 显式七轴', 'Force · explicit axes'], forceElided: ['力 · 省尾零', 'Force · zero axes elided'],
      hub: ['2730 · 六素数槽', '2730 · six prime slots'], cosmic: ['光滑数 · 76 位十进制', 'Smooth number · 76 digits'],
      stepped: ['光滑数 · 91/30 步进', 'Smooth number · 91/30 step'],
      routes: ['双轨派发', 'Dual dispatch']
    },
    camera: [-0.38, 0.66]
  }
};

// Truth table bit index = 2a+b. A fixed-width complement keeps the empty rows of a gate finite.
const gateNames = ['0', 'NOR', '¬a ∧ b', '¬a', 'a ∧ ¬b', '¬b', 'XOR', 'NAND',
  'AND', 'XNOR', 'b', 'a → b', 'a', 'b → a', 'OR', '1'];
function infer(gate) {
  const [a, b] = features;
  const minterms = [~a & ~b, ~a & b, a & ~b, a & b];
  const first = BigInt.asUintN(64, minterms.reduce((mask, term, i) => gate & (1 << i) ? mask | term : mask, 0n));
  const planes = [first, hidden[1], hidden[2]];
  const joint = planes[0] & planes[1];
  const output = joint & planes[2];
  return { planes, joint, output, mismatch: output ^ maskFor(safetyTargetSpec),
    agreement: indices.filter(w => has(output, w) === safetyTargetSpec(w)).length };
}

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
  parity: 4, cnf: 2, network: 4, routes: 7, features: 5, flip: 2, transpose: 2,
  safe: 1, collision: 2, jet: jetLabels.length - 1, rotation: rotations.length - 1,
  ...Object.fromEntries(Object.entries(waveRuns).map(([id, run]) => [id, run.length - 1])),
  ...Object.fromEntries(Object.keys(primeCases).map((id) => [id, 2]))
};
const openingStep = { parity: 4, cnf: 2, network: 4, safe: 1, collision: 2, jet: 5, rotation: 32,
  forceFull: 1, forceElided: 1, hub: 1, cosmic: 1, stepped: 1, routes: 4 };

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const state = { preset: positId, mode: 'parity', step: 0, sample: 42, gate: 6, lens: 'num' };
  const audit = mathAudit();
  const stage = $('stage');
  const sceneOptions = { canvas: $('cv'), radius: 0.30, cy: 0.53, wheel: false,
    onPick: () => !scene.active(), onChange: () => paint() };
  const scene = kit.solid(stage, sceneOptions);
  const targets = [];
  let progress = 1, transition;
  const P = TRV.palette;
  const featuresFor = (sample) => range(6).map(i => (sample >> i) & 1);
  const prefixes = sample => {
    let parity = sample & 1;
    return featuresFor(sample).slice(1).map(bit => (parity ^= bit));
  };
  const netMasks = ({ planes, joint, output }) => [...planes, joint, output];
  const boardMask = ({ mode, step }) => {
    if (mode === 'flip') return [diag, flipped, flipMicroX64(flipped)][step];
    if (mode === 'transpose') return [bit(42), swapMM64(bit(42)), swapMM64(bit(21))][step];
    if (mode === 'features') return features[step];
    return netMasks(infer(state.gate))[step];
  };
  const list = (v) => vectors([v])[0];

  // Use the same screen coordinates for painting and picking, after reserving the measured HUD.
  function drafting(canvas) {
    const W = canvas.clientWidth, H = canvas.clientHeight;
    const g = kit.plot(canvas, { x: [0, W], y: [H, 0], pad: [0, 0, 0, 0] });
    const top = TRV.thumbMode ? 12 : Math.max(...['.hud-tl', '.hud-tr'].map(selector => {
      const el = stage.querySelector(selector);
      return el.offsetTop + el.offsetHeight;
    })) + 10;
    const bottom = TRV.thumbMode ? H - 12 : $('legend').offsetTop - 8;
    const span = bottom - top;
    const x = f => W * f, y = f => top + span * f;
    const size = W < 480 || span < 280 ? 12 : W < 700 ? 14 : 16;
    function label(px, py, value, color = P.ink, pxSize = size, align = 'center') {
      if (!TRV.thumbMode) g.text(px, py, String(value), color, { align, size: pxSize });
    }
    function bead(px, py, radius, value, color, live = false) {
      g.dot(px, py, P.stage, radius + 1);
      g.dot(px, py, color, radius, { alpha: 0.18 });
      g.dot(px, py, color, radius, { ring: true, width: 2 });
      if (live) g.dot(px, py, P.amber, radius + 4, { ring: true, width: 2 });
      label(px, py, value, color, Math.min(size + 3, radius * 1.25));
    }
    function wire(points, color, on = true) {
      g.line(points, color, { width: on ? 2.5 : 1.3, alpha: on ? 0.88 : 0.5, dash: on ? [] : [4, 5] });
      if (progress < 1 && on) {
        const t = progress * (points.length - 1), k = Math.floor(t);
        const [u, v] = points[k].map((a, i) => a + (points[k + 1][i] - a) * (t - k));
        g.dot(u, v, color, 4, { glow: 7 });
      }
    }
    return { g, W, span, x, y, size, label, bead, wire };
  }

  function drawParity({ g, W, span, x, y, size, label, bead, wire }) {
    const { sample, step } = state;
    const bits = featuresFor(sample), prefix = prefixes(sample);
    const rgb = bit => bit ? P.cyan : P.violet;
    const radius = Math.min(W / 20, span / 15);
    const pos = i => x((i + 0.5) / 6);
    const gateY = i => y(0.30 + i * 0.103);
    // The four intermediate XOR wires expose the witness before the last equality.
    for (let i = 0; i < 6; i++) {
      const u = pos(i), v = y(0.13);
      const stop = gateY(Math.max(0, i - 1));
      const on = i <= step + 1;
      wire([[u, v], [u, stop]], rgb(bits[i]), on);
      if (i === 0) wire([[u, stop], [pos(1), stop]], rgb(bits[i]));
      label(u, v - radius - 12, 'b_{' + i + '}', P.sigma);
      bead(u, v, radius, bits[i], rgb(bits[i]));
      targets.push({ x: u, y: v, r: Math.max(21, radius + 4), bit: i });
    }
    for (let i = 0; i < 4; i++) {
      const a = pos(i + 1), b = pos(i + 2), v = gateY(i), w = gateY(i + 1);
      const live = i <= step;
      const color = live ? rgb(prefix[i]) : P.faint;
      wire([[a, v], [a, w], [b, w]], color, live);
      label(a - radius * 0.8, w, live ? prefix[i] : '·', color, size + 2, 'right');
      bead(a, v, radius * 0.68, '⊕', color, i === step);
    }
    const end = !prefix[4];
    const tone = step < 4 ? P.dim : end ? P.cyan : P.magenta;
    const outY = y(0.88);
    wire([[pos(5), gateY(4)], [pos(5), outY], [x(0.66), outY]], tone, step === 4);
    bead(pos(5), gateY(4), radius * 0.78, '=', tone, step === 4);
    // Independently measured raw parity and witness existence meet on the same outcome.
    const { raw, witnesses } = parityRows[sample];
    const width = Math.min(x(0.107), 84);
    g.line([[x(0.34), outY], [x(0.66), outY]], tone, { width: 2 });
    for (const [f, name, yes] of [[0.34, 'CNF', raw], [0.66, '∃X', witnesses.length > 0]]) {
      const px = x(f);
      g.rect(px - width, outY - radius, px + width, outY + radius, P.stage, { alpha: 1, stroke: yes ? P.cyan : P.magenta });
      label(px, outY, name + '  ' + Number(yes), yes ? P.cyan : P.magenta, size + 1);
    }
    bead(x(0.50), outY, radius * 0.72, '=', P.sigma);
  }

  function drawClauses({ g, W, span, x, y, label, bead, wire }) {
    const { step } = state;
    const dx = W / 70, dy = span / 90;
    label(x(0.5), y(0.05), L('奇校验输入', 'Odd inputs') + ' × ' + cnf12.raw.length, P.violet);
    cnf12.raw.forEach((_, i) => {
      const left = x(0.5) + (i % 64 - 32) * dx, top = y(0.12) + Math.floor(i / 64) * dy;
      g.rect(left, top, left + dx * 0.78, top + dy * 0.76, P.violet, { alpha: step === 1 ? 0.3 : 0.93 });
    });
    const r = Math.min(W / 35, span / 18);
    range(11).forEach(i => {
      const px = x((i + 0.5) / 11);
      wire([[x(0.50), y(0.49)], [px, y(0.66)], [px, y(0.86)]], P.cyan, step !== 0);
      bead(px, y(0.70), r, i < 10 ? '⊕' : '=', P.cyan);
      range(i < 10 ? 4 : 2).forEach(k => g.dot(px + (k % 2 - 0.5) * r, y(0.83) + Math.floor(k / 2) * r, P.cyan, r * 0.35));
    });
    label(x(0.50), y(0.96), '10 × 4 + 2 = ' + cnf12.extended.length, P.cyan);
  }

  function drawLogic({ g, W, span, x, y, size, label, wire }) {
    const { mode, step, sample, gate } = state;
    function plane(mask, u, v, side, live, mismatch = 0n) {
      const pitch = side / 8;
      const left = u - side / 2, top = v - side / 2;
      const edge = Math.max(0.8, pitch * 0.18);
      g.rect(left - 1, top - 1, left + side, top + side, P.stage, { alpha: 1 });
      for (const i of indices) {
        const a = left + pitch * (i % 8), b = top + pitch * (i >> 3);
        const ink = has(mismatch, i) ? P.magenta : has(mask, i) ? P.cyan :
          mode === 'transpose' && has(diag, i) ? P.violet : P.faint;
        g.rect(a, b, a + pitch - edge, b + pitch - edge, ink, { alpha: 1 });
        if (sample === i) g.rect(a, b, a + pitch, b + pitch, P.amber,
          { fill: false, stroke: P.amber, width: pitch > 8 ? 2.5 : 1.5 });
      }
      if (live) g.rect(left - 4, top - 4, left + side + 3, top + side + 3, P.amber,
        { fill: false, stroke: P.amber, width: 1.8 });
      targets.push({ x: left, y: top, pitch });
    }
    if (mode !== 'network') {
      plane(boardMask(state), x(0.5), y(0.5), Math.min(W * 0.88, span * 0.94), true);
      return;
    }
    const net = infer(gate);
    const side = Math.min(W / 8.4, span / 6.8);
    const dx = i => x((i + 0.5) / 6);
    const hx = i => x((i + 0.5) / 3);
    const hY = y(0.392), jY = y(0.65), outY = y(0.88);
    const tap = (u, v, name, on) => {
      const width = Math.max(1.45, name.length * 0.39) * size;
      g.rect(u - width, v - size * 0.8, u + width, v + size * 0.8, P.stage,
        { alpha: 1, stroke: on ? P.cyan : P.dim });
      label(u, v, name, on ? P.cyan : P.ink);
    };
    features.forEach((mask, i) => {
      const px = dx(i), target = hx(i >> 1), ty = y(0.251);
      const active = has(mask, sample);
      wire([[px, y(0.126)], [px, ty], [target, ty]], active ? P.cyan : P.dim, active);
      plane(mask, px, y(0.126), side, false);
      label(px, y(0.126) - side / 2 - 13, 'f_{' + i + '}', P.sigma);
    });
    const joinX = x(1 / 3), outX = x(0.70), endX = x(0.445);
    const joinY = y(0.53);
    net.planes.forEach((mask, i) => {
      const u = hx(i), active = has(mask, sample), stop = i < 2 ? joinY : y(0.77);
      const path = i < 2 ? [[u, stop], [joinX, stop]] : [[u, stop], [endX, stop], [endX, outY]];
      wire([[u, y(0.251)], ...path], active ? P.cyan : P.dim, active);
      tap(u, y(0.251), i === 0 ? gateNames[gate] : 'XOR', active);
      plane(mask, u, hY, side, step === i);
    });
    const jointOn = has(net.joint, sample);
    wire([[joinX, joinY], [joinX, outY], [endX, outY]], jointOn ? P.cyan : P.dim, jointOn);
    wire([[endX, outY], [outX, outY]], has(net.output, sample) ? P.cyan : P.dim, has(net.output, sample));
    tap(joinX, joinY, 'AND', jointOn);
    plane(net.joint, joinX, jY, side, step === 3);
    tap(endX, outY, 'AND', has(net.output, sample));
    plane(net.output, outX, outY, side * 1.26, step === 4, net.mismatch);
    label(x(0.07), outY, indices.filter(i => has(net.output, i)).length + '/64', P.ink, size, 'left');
  }
  function drawWaves({ g, W, span, x, y, size, label, bead, wire }) {
    const { mode, step } = state;
    const run = waveRuns[mode], pool = run[step].pool;
    const lanes = pool.length === 6 ? [0, 2, 3, 1, 4, 5] : pool.length === 4 ? [0, 2, 1, 3] : [0, 2, 1];
    const px = index => x((lanes.indexOf(index) + 0.5) / lanes.length);
    const r = Math.min(W / (lanes.length * 3.9), span / 15);
    const parallel = ['ab', 'ba', 'smallAB', 'smallBA'].includes(mode);
    const adding = mode === 'addition';
    for (const i of lanes) {
      const u = px(i);
      const shared = i === 2 && !adding && (run.length === 4 || !parallel);
      const color = shared ? P.magenta : P.dim;
      g.line([[u, y(0.13)], [u, y(0.87)]], color, { width: shared ? 3 : 1.4, alpha: 0.7 });
      label(u, y(0.04), 'p=' + primes[i], color);
      bead(u, y(0.16), r, run[0].pool[i], P.sigma);
      bead(u, y(0.88), r, pool[i], shared ? P.magenta : P.cyan);
    }
    const txs = [tx1, tx2, tx3, txA, txB, txC, ...additions];
    run.slice(1).forEach(({ tx, enabled }, i) => {
      const rule = txs.find(rule => rule.label === tx);
      const from = rule.d.findIndex(Boolean), to = rule.n.findIndex(Boolean);
      const tick = parallel && i < 2 ? 0 : parallel ? i - 1 : i;
      const level = adding ? 0.28 + tick * 0.059 : tick === 0 ? 0.39 : 0.64;
      const a = px(from), b = px(to), v = y(level);
      const color = !enabled ? P.magenta : i < step ? P.cyan : P.dim;
      const radius = adding ? Math.min(5, r) : r * 0.75;
      wire([[a, v], [b, v]], color, enabled && i < step);
      g.arrow([a, v], [b - radius * Math.sign(b - a), v], { color, alpha: 0.9, headSize: 9 });
      if (!adding) {
        bead(a, v, radius, enabled ? '−' + rule.d[from] : '×', color, step === i + 1);
        bead(b, v, radius, enabled ? '+1' : '×', color);
      } else {
        g.dot(a, v, i + 1 === step ? P.amber : color, radius);
        g.dot(b, v, color, radius);
      }
      if (!adding) label((a + b) / 2, v - r * 1.2, rule.fraction, step === i + 1 ? P.amber : color);
      else if (i === 0 || i === 4) {
        const group = run.filter(entry => entry.tx === tx).length;
        label((a + b) / 2, v - 15, rule.fraction + ' × ' + group, P.ink);
      }
      targets.push({ x: (a + b) / 2, y: v, r: adding ? 10 : r + 8, step: i + 1 });
    });
  }

  function drawOctree(scale) {
    const { mode, step } = state, path = paths[mode];
    const candidate = octreeMacroSummary8(path) & octreeMacroSummary8(obstacle);
    const fine = step === 2 && candidate !== 0;
    const occupiedMesh = { vertices: [], faces: [] };
    const same = indices.filter(i => !fine || candidate & (1 << (i >> 3)));
    const points = indices.map(i => range(3).map(k => {
      const a = ((i >> (k + 3)) & 1) - 0.5, b = ((i >> k) & 1) - 0.5;
      return scale * (fine ? b * 1.19 : a * 1.20 + b * 0.46);
    }));
    for (const i of same) {
      const p = points[i], onPath = step > 0 && has(path, i), occupied = has(obstacle, i);
      const color = fine ? P.magenta : P.amber;
      for (const stride of [1, 2, 4]) if (!(i & stride))
        scene.line([p, points[i + stride]], { color: P.sigma, alpha: 0.4, width: 1.2 });
      if (!onPath && !occupied) continue;
      if (!onPath) {
        // Six vertices on the coordinate axes expose each voxel's orientation under orbit.
        const r = scale * (fine ? 0.35 : 0.19);
        const offset = occupiedMesh.vertices.length;
        for (const vector of [[1,0,0], [0,1,0], [-1,0,0], [0,-1,0], [0,0,1], [0,0,-1]]) {
          occupiedMesh.vertices.push(vector.map((component, k) => p[k] + r * component));
        }
        for (const k of range(4)) {
          const a = offset + k, b = offset + (k + 1) % 4;
          occupiedMesh.faces.push([a, b, offset + 4], [b, a, offset + 5]);
        }
      }
      if (onPath) {
        scene.bead(p, { color, glow: 0.06, r: scene.unit * scale * (fine ? 0.27 : 0.18) });
        scene.line([[p[0], p[1], p[2] + (fine ? -0.55 : 0.55) * scale], p], { color, width: 4 });
        scene.ring(p, { color, r: scene.unit * scale * (fine ? 0.35 : 0.21), normal: scene.facing() });
      }
    }
    scene.poly('occupied', occupiedMesh, { color: P.cyan, edges: false });
  }

  function drawGeometry({ g, W, span, x, y, size, label }) {
    const { step } = state;
    const scale = Math.min(W * 0.29, span * 0.36) / scene.unit * scene.cam.zoom;
    if (state.mode in paths) drawOctree(scale);
    else if (state.mode === 'rotation') {
      const vector = ({ numerator, denominator }) => numerator.map(n => scale * Number(n) / Number(denominator));
      scene.glass('unit', [0, 0, 0], scale, { color: P.cyan });
      scene.line(rotations.slice(0, step + 1).map(vector), { color: P.cyan, width: 2 });
      scene.bead(vector(rotations[step]), { color: P.amber, r: 0.08 * scale * scene.unit });
      for (let k = 0; k < 3; k++) scene.circle([0, 0, 0], range(3).map(i => Number(i === k)), scale, { color: P.sigma });
    } else {
      g.line([[x(0.08), y(0.70)], [x(0.92), y(0.70)]], P.dim);
      jetValues[step].forEach((value, i) => {
        const [n, d = 1] = value.split('/').map(Number);
        const u = x((i + 0.5) / 3), v = y(0.70 - 0.22 * n / d);
        const color = n < 0 ? P.magenta : P.cyan;
        g.rect(u - W / 12, y(0.70), u + W / 12, v, color, { alpha: 0.6, stroke: color });
        label(u, v + (n < 0 ? 18 : -18), value, color, size + 4);
        label(u, y(0.05), ['1', 'η', 'η²'][i]);
      });
    }
  }

  const work = ['Posit[X]', 'LogicNet', 'M_QR', 'Jet3Q', 'PrimeZeck64', 'PDE', 'GEMM', 'FFT'];
  const track = i => i < dispatch.length ? 'OQR-64' : L('标量 / 浮点', 'Scalar / FP');
  const route = i => work[i] + ' → ' + track(i);
  function drawDispatch({ g, W, span, x, y, size, label, wire }) {
    const { step } = state;
    const lines = [[0.29, P.cyan, track(0)], [0.73, P.violet, track(dispatch.length)]];
    const branch = step < dispatch.length ? 0 : 1;
    lines.forEach(([f, color, name], i) => {
      const v = y(f), live = i === branch;
      wire([[x(0.09), y(0.50)], [x(0.20), y(0.50)], [x(0.20), v], [x(0.92), v]], color, live);
      label(x(0.55), v - Math.max(32, span * 0.13), name, color, size + 5);
      g.arrow([x(0.80), v], [x(0.95), v], { color, headSize: 13 });
    });
    const u = x(0.20 + 0.56 * Math.max(0, progress * 2 - 1));
    const v = y(0.50 + (lines[branch][0] - 0.50) * Math.min(1, progress * 2));
    const w = Math.min(0.18 * W, 6.5 * size);
    g.rect(u - w, v - 17, u + w, v + 17, P.stage, { alpha: 1, stroke: P.amber });
    label(u, v, work[step], P.amber);
    label(x(0.5), y(0.93), branch === 0 ? L('有限离散状态', 'Finite discrete state') : L('稠密连续计算', 'Dense continuous data'));
  }

  function drawFields({ g, W, span, x, y, size, label, wire }) {
    const { mode, step } = state;
    const code = primeCases[mode], labels = mode.startsWith('force') ? axes : primes;
    const pitch = Math.min(W * 0.52 / Math.max(...code.fields.map(f => f.length)), 34);
    label(x(0.1), y(0.05), L('指数', 'Input'));
    label(x(0.5), y(0.05), 'PrimeZeck64');
    label(x(0.9), y(0.05), L('解码', 'Output'));
    code.values.forEach((value, i) => {
      const v = y(0.12 + (i + 0.5) * 0.85 / code.values.length), field = code.fields[i];
      label(x(0.1), v, labels[i] + '^{' + value + '}', step === 0 ? P.amber : P.ink, size + 2);
      label(x(0.9), v, code.decoded[i], step === 2 ? P.amber : P.ink, size + 2);
      wire([[x(0.20), v], [x(0.81), v]], field ? P.dim : P.faint, !!field);
      g.arrow([x(0.80), v], [x(0.84), v], { color: P.dim, headSize: 7 });
      if (!field) {
        label(x(0.50), v - 9, L('省略', 'omitted'), P.dim);
        return;
      }
      [...field].forEach((b, k) => {
        const u = x(0.50) + (k - (field.length - 1) / 2) * pitch;
        const color = k === field.length - 1 ? P.violet : b === '1' ? P.cyan : P.faint;
        const half = Math.min(pitch * 0.43, 14, span * 0.36 / code.values.length);
        g.rect(u - half, v - half, u + half, v + half, color, { alpha: 1, stroke: color });
        label(u, v, b, b === '1' ? P.void : P.ink, Math.min(size, pitch * 0.65));
      });
    });
  }
  // The strip keeps the full domain in view when the stage singles out one input or one step.
  function drawStrip() {
    const cv = $('trace');
    if (!cv.clientWidth) return;
    const { mode, preset, step, sample } = state;
    let values, title, current, count;
    if (mode === 'parity') {
      values = parityRows.map(({ witnesses }) => witnesses.length);
      title = L('哪些输入有见证？', 'Which inputs have a witness?');
      current = sample;
      count = 'w = ' + sample;
    } else if (mode === 'cnf') {
      values = range(11).map(i => i < 10 ? 4 : 2);
      title = L('每道门需要多少子句？', 'Clauses per gate');
    } else if (preset === logicId) {
      const word = boardMask(state);
      values = indices.map(i => Number(has(word, i)));
      title = L('本层点亮了哪些样本？', 'Which samples fire in this layer?');
      current = sample;
      count = values.reduce((a, b) => a + b) + ' / 64';
    } else if (preset === waveId) {
      values = waveRuns[mode].map(entry => entry.pool[2]);
      title = L('素数 5 的指数如何变化？', 'How does the exponent of 5 change?');
      current = step;
    } else if (mode in paths) {
      const path = audit.cayley[mode];
      if (step === 0) {
        values = indices.map(i => Number(has(obstacle, i)));
        title = L('障碍体素', 'Obstacle voxels');
        count = audit.cayley.obstacle;
      } else if (step === 1) {
        const candidate = BigInt(path.candidate);
        values = range(8).map(i => Number(has(candidate, i)));
        title = L('候选宏块', 'Candidate octants');
        count = path.candidate;
      } else {
        values = indices.map(i => has(paths[mode], i) ? (has(obstacle, i) ? -1 : 2) : Number(has(obstacle, i)));
        title = L('路径与障碍在哪里相交？', 'Where do path and obstacle meet?');
        count = path.fineOverlap;
      }
    } else if (mode === 'jet') {
      values = jetValues.map(v => { const [n, d = 1] = v[2].split('/').map(Number); return n / d; });
      title = L('二次项系数', 'Quadratic coefficient');
      current = step;
    } else if (mode === 'rotation') {
      values = audit.cayley.rotation.map(r => Number(r.normSquared));
      title = L('每次旋转后的范数平方', 'Squared norm at each rotation');
      current = step;
    } else if (mode === 'routes') {
      values = work.map((_, i) => i < dispatch.length ? 1 : -1);
      title = L('哪些负载选用 OQR？', 'Which workloads use OQR?');
      current = step;
    } else {
      values = primeCases[mode].fields.flatMap(field => [...field].map((b, i) => i === field.length - 1 ? -1 : Number(b)));
      title = L('64 位还剩多少？', 'How much room is left?');
      count = primeCases[mode].freeBits + ' / 64';
      while (values.length < 64) values.push(null);
    }
    $('stripTitle').textContent = title;
    $('stripCount').textContent = count ?? '';
    const g = kit.plot(cv, { x: [0, values.length], y: [Math.min(0, ...values), Math.max(1, ...values)], pad: [12, 12, 8, 10] });
    g.hline(0, P.dim, { alpha: 0.7 });
    values.forEach((v, i) => {
      const color = current === i ? P.amber : v == null ? P.faint :
        v < 0 ? preset === zeckId ? P.violet : P.magenta : v > 0 ? P.cyan : P.dim;
      if (v) g.rect(i + 0.10, 0, i + 0.90, v, color, { alpha: 0.75 });
      g.dot(i + 0.50, v ?? 0, color, current === i ? 4 : 1.5);
      if (values.length < 16) g.text(i + 0.5, v * 0.50, String(v), v ? P.void : P.ink, { align: 'center', dy: v ? 0 : -8 });
    });
  }

  const paint = kit.painter(() => {
    const { mode, preset } = state;
    const solid = preset === cayleyId && mode !== 'jet';
    scene.active(solid);
    stage.classList.toggle('inspecting', !solid);
    targets.length = 0;
    const overlay = scene.overlay();
    overlay.hidden = !solid;
    const drawing = drafting(solid ? overlay : $('cv'));
    if (solid) {
      sceneOptions.cy = drawing.y(0.5) / overlay.clientHeight;
      scene.begin();
      drawGeometry(drawing);
      scene.end();
    } else if (mode === 'parity') drawParity(drawing);
    else if (mode === 'cnf') drawClauses(drawing);
    else if (preset === logicId) drawLogic(drawing);
    else if (preset === waveId) drawWaves(drawing);
    else if (mode === 'jet') drawGeometry(drawing);
    else if (mode === 'routes') drawDispatch(drawing);
    else drawFields(drawing);
    drawStrip();
  }, [stage, $('stageTitle').parentElement, $('legend'), $('trace')]);

  function content() {
    const { preset, mode, step, sample, lens } = state;
    const texts = (zh, en, value) => [L(zh, en), value];
    const row = (label, value) => [label, value];
    const { scheduler, cayley, primeZeck: prime } = audit;
    let detail, legend, rows, result = '';
    if (preset === positId) {
      const { raw, witnesses } = parityRows[sample];
      const prefix = prefixes(sample);
      const { clauses6, clauses12 } = audit.posit;
      result = 'n = 6 · ' + clauses6.raw + ' → ' + clauses6.extended + '   /   n = 12 · ' + clauses12.raw + ' → ' + clauses12.extended;
      detail = mode === 'cnf' ? ['2048', '42', '2048 → 42'][step] + ' ' + L('条子句', 'clauses') :
        audit.posit.agreement + ' / 64 ' + L('输入等价', 'equivalent inputs');
      legend = mode === 'cnf' ? L('紫色原始子句，青色局部门契约。', 'Violet raw clauses, cyan local contracts.') :
        L('点按输入位。青色为 1，紫色为 0，品红表示拒绝。', 'Tap a bit. Cyan is 1, violet is 0, magenta means reject.');
      rows = [
        texts('等价输入', 'Inputs in agreement', audit.posit.agreement + ' / 64'),
        row('w = ' + sample, sample.toString(2).padStart(6, '0') + ' · ' + (raw ? L('偶校验', 'even') : L('奇校验', 'odd'))),
        texts('前缀异或（低位优先）', 'Prefix XOR (low bit first)', list(prefix)),
        texts('满足全部子句的 X₁…X₄', 'X₁…X₄ satisfying all clauses', witnesses.length ?
          list(range(4).map((i) => witnesses[0] >> i & 1)) : '∅'),
        texts('唯一见证／无见证', 'One witness / no witness', audit.posit.unique + ' / ' + audit.posit.zero),
        texts('12 位子句数', '12-bit clause count', clauses12.raw + ' → ' + clauses12.extended),
        texts('6 位子句数', '6-bit clause count', clauses6.raw + ' → ' + clauses6.extended)
      ];
    } else if (preset === logicId) {
      const net = infer(state.gate), mask = boardMask(state);
      const count = indices.filter(i => has(net.output, i)).length;
      const falseAlarms = indices.filter(i => has(net.output & net.mismatch, i)).length;
      const staticHits = indices.filter(i => has(net.output & staticCore, i)).length;
      if (mode === 'network') result = count + L(' 个激活', ' active') + ' · ' + net.agreement + '/64' +
        L(' 符合', ' match') + ' · ' + falseAlarms + L(' 误报', ' false alarms');
      const label = mode === 'network' ? ['hₓ', 'hᵧ', 'h𝓏', 'hₓ ∧ hᵧ', L('输出', 'Output')][step] :
        mode === 'flip' ? 'flipMicroX64' : mode === 'transpose' ? 'swapMM64' : 'f' + step;
      detail = label + ' · ' + hex(mask);
      legend = mode === 'network' ?
        L('青色位激活，品红位偏离规格。点按方格查看样本。', 'Cyan bits fire. Magenta marks errors. Tap a sample.') :
        L('青色为 1，琥珀标出当前样本。', 'Cyan is 1. Amber marks the selected sample.');
      rows = [
        texts('符合规格的样本', 'Samples matching the spec', net.agreement + ' / 64'),
        texts('激活样本数', 'Active samples', count),
        texts('静态核命中数', 'Static core hits', staticHits),
        texts('预测位板', 'Prediction mask', hex(net.output)),
        texts('静态核位板', 'Static core mask', hex(staticCore)),
        texts('样本 ' + sample + ' 的输入与输出', 'Sample ' + sample + ' in and out', featuresFor(sample).join(' ') + ' → ' + Number(has(net.output, sample))),
        texts('第一道门的输出 00 01 10 11', 'First gate on 00 01 10 11', range(4).map(i => state.gate >> i & 1).join('  '))
      ];
    } else if (preset === waveId) {
      const run = waveRuns[mode], current = run[step], compact = current.pool.length === 4;
      const relevant = compact ? scheduler.transactions.slice(3) : scheduler.transactions.slice(0, 3);
      const [a, b, c] = relevant.map(tx => tx.supportMask);
      const reverse = { ab: 'ba', ba: 'ab', ac: 'ca', ca: 'ac', smallAB: 'smallBA', smallBA: 'smallAB',
        smallAC: 'smallCA', smallCA: 'smallAC' }[mode];
      detail = (current.tx ?? 's₀') + ' · ' + list(current.pool);
      if (reverse) result = 'A ∩ B = ' + hex(a & b, 2) + ' · A ∩ C = ' + hex(a & c, 2);
      legend = mode === 'addition' ? L('每步将一个指数转给素数 5。', 'Each step transfers one unit to prime 5.') :
        L('沿素数槽向下读。同一波可并行，品红槽必须排序。', 'Follow each prime down. Shared magenta lanes impose an order.');
      if (mode === 'ab' || mode === 'ba') {
        legend = L('第 1 波', 'Wave 1') + ' ' + list(run[2].pool) + ' → ' + L('第 2 波', 'Wave 2') + ' ' + list(run[3].pool) +
          '\nAC ' + list(waveRuns.ac.at(-1).pool) + ' ≠ CA ' + list(waveRuns.ca.at(-1).pool);
      } else if (mode === 'ac' || mode === 'ca') {
        legend = 'AC ' + list(waveRuns.ac.at(-1).pool) + ' ≠ CA ' + list(waveRuns.ca.at(-1).pool);
      }
      rows = [
        texts('当前指数', 'Current exponents', list(current.pool)),
        texts('当前事务', 'Current transaction', current.tx == null ? L('初始状态', 'Initial state') :
          current.tx + (current.enabled ? L(' 已提交', ' committed') : L(' 资源不足，跳过', ' skipped'))),
        texts('最终指数', 'Final exponents', list(run.at(-1).pool)),
        ...(reverse ? [
          texts('反转前两步后的结果', 'Final with first pair reversed', list(waveRuns[reverse].at(-1).pool)),
          texts('三笔事务的掩码', 'Transaction masks', relevant.map(tx => tx.supportHex).join(' · ')),
          texts('交集 A ∩ B 与 A ∩ C', 'Overlap A ∩ B and A ∩ C', hex(a & b, 2) + ' · ' + hex(a & c, 2)),
          texts('无锁波次的条件', 'Lock-free wave requires', L('独占互不相交的独立槽位', 'Exclusive, independent slots'))
        ] : [texts('停机步数', 'Steps to halt', scheduler.additionSteps)])
      ];
    } else if (preset === cayleyId) {
      const path = mode === 'collision' ? cayley.collision : cayley.safe;
      const { jet, rotation } = cayley;
      const tuple = [jet.position, jet.slope, jet.secondDerivative, jet.signedCurvature];
      if (mode === 'jet' && step === lastStep.jet) result = '(z, z′, z″, κ) = (' + tuple.join(', ') + ')';
      if (mode in paths && step === lastStep[mode]) result = path.skipsNarrowphase ?
        L('跳过全部 64 个细体素', 'All 64 fine checks skipped') :
        cayley.obstacleSummary + ' & ' + path.pathSummary + ' = ' + path.candidate + ' → ' + L('位 ', 'bit ') + path.hits.join(', ');
      if (mode === 'collision' && step === 1) result = L('需要细体素检查', 'Fine check needed');
      detail = mode === 'rotation' ? 'x² + y² + z² = ' + rotation[step].normSquared + ' · ' + step + ' / 32' :
        mode === 'jet' ? jetLabels[step] + ' = ' + list(jetValues[step]) :
        step === 0 ? 'S₈(O) = ' + cayley.obstacleSummary :
          mode === 'collision' && step === 2 ? 'O & P = ' + path.fineOverlap :
            cayley.obstacleSummary + ' & ' + path.pathSummary + ' = ' + path.candidate;
      legend = mode === 'rotation' ? L('琥珀标记沿球面转动。', 'The selected vector stays on the sphere.') :
        mode === 'jet' ? L('品红色表示负系数。', 'Magenta marks negative coefficients.') :
          mode === 'collision' && step === 2 ?
            L('放大宏块 1，品红标出碰撞位 10。', 'Octant 1 enlarged. Magenta marks collision bit 10.') :
            L('青色为障碍，琥珀为路径。', 'Cyan obstacles, amber path.');
      if (mode in paths && step === 0) legend = L('青色为障碍体素。', 'Cyan marks obstacle voxels.');
      if (mode === 'safe' && step === lastStep.safe) legend = '(z, z′, z″, κ) = (' + tuple.join(', ') + ')' +
        '\n' + L('碰撞路径 ', 'Collision ') + cayley.obstacleSummary + ' & ' + cayley.collision.pathSummary +
        ' = ' + cayley.collision.candidate + ' → ' + L('位 ', 'bit ') + cayley.collision.hits.join(', ');
      if (mode === 'rotation') {
        const exact = rotation[step];
        const normError = norm(rotations[step].float, 0) - Number(exact.normSquared);
        rows = [
          texts('有理旋转的范数平方', 'Exact squared norm', exact.normSquared),
          texts('IEEE-754 范数平方误差', 'IEEE-754 squared norm error', normError.toExponential(3))
        ];
      } else {
        rows = [
          texts('曲率 (z, z′, z″, κ)', 'Curvature (z, z′, z″, κ)', list(tuple)),
          texts('射流系数', 'Jet coefficients', list(jet.arc))
        ];
        if (mode === 'jet') {
          const h = [1e-1, 1e-2, 1e-3, 1e-5, 1e-7, 1e-9][step];
          const arcFloat = t => 2 * t / (1 + t * t);
          const estimate = (arcFloat(1 + h) - 2 * arcFloat(1) + arcFloat(1 - h)) / (h * h);
          rows.push(texts('IEEE-754 二阶差分对照 · t = 1', 'IEEE-754 second difference at t = 1',
            'h = ' + h.toExponential() + ' · z″ ≈ ' + estimate.toPrecision(6) +
            ' · Δ = ' + (estimate - Number(jet.secondDerivative)).toExponential(3)));
        } else {
          rows.push(
            texts('障碍宏摘要', 'Obstacle summary', cayley.obstacleSummary),
            texts('路径宏摘要', 'Path summary', step === 0 ? '—' : path.pathSummary),
            texts('细体素检查', 'Fine check', step < lastStep[mode] ? L('待检查', 'Pending') :
              path.skipsNarrowphase ? L('跳过全部 64 个', 'All 64 skipped') :
              path.fineOverlap + ' → ' + L('位 ', 'bit ') + path.hits.join(', ')),
            texts('旋转后的范数平方', 'Squared norm after rotation', rotation.at(-1).normSquared),
            texts('障碍与路径位板', 'Obstacle and path masks', cayley.obstacle + '\n' + path.word)
          );
        }
      }
    } else if (mode === 'routes') {
      detail = work[step];
      legend = L('青色走离散协处理轨，紫色走标量与浮点轨。', 'Cyan OQR, violet scalar and floating point.');
      rows = [
        texts('执行轨道', 'Execution track', track(step)),
        texts('负载', 'Workload', work[step]),
        texts('分工依据', 'Dispatch criterion', step < dispatch.length ? L(...dispatch[step]) : L('稠密连续计算', 'Dense continuous data'))
      ];
    } else {
      const code = prime[mode];
      const signed = mode.startsWith('force');
      const fieldInputs = list(code.shifted.slice(0, code.fields.length));
      const transform = signed ? 'ZigZag ' + list(code.raw.slice(0, code.fields.length)) + ' → +1 ' + fieldInputs :
        '+1 ' + fieldInputs;
      if (signed) result = L('显式', 'Full') + ' ' + prime.forceFull.width + ' → ' +
        L('省尾零', 'Elided') + ' ' + prime.forceElided.width + ' · 2⁸⁸3⁵⁴5³³ ' + prime.cosmic.width + L(' 位', ' bits');
      detail = step === 0 ? transform : step === 1 ? code.width + ' ' + L('位', 'bits') : list(code.decoded);
      legend = L('青色是载荷 1，紫色是封口位。', 'Cyan payload ones, violet terminators.');
      if (signed) legend = 'ZigZag(' + code.values[2] + ') = ' + code.raw[2] + ' → ' +
        code.raw[2] + ' + 1 = ' + code.shifted[2] + '\n' + legend;
      rows = [
        texts('已用／空余位', 'Used / free bits', code.width + ' / ' + code.freeBits),
        texts('原指数', 'Original exponents', list(code.values)),
        signed ? texts('编码轴先经 ZigZag 再加一', 'Stored axes · ZigZag, then add one', transform) :
          texts('各指数加一', 'Add one to each exponent', fieldInputs),
        texts('封口字段', 'Terminated fields', code.fields.join(' | ')),
        texts('载荷 + 封口', 'Payload + terminators', code.payload + ' + ' + code.terminators),
        texts('解码后的指数', 'Decoded exponents', list(code.decoded))
      ];
    }
    $('gate').hidden = mode !== 'network';
    $('experiment').classList.toggle('routing', mode === 'routes');
    $('gate').value = String(state.gate);
    $('probe').textContent = result;
    $('stageTitle').textContent = L(...cardsData[preset].title);
    const readoutKind = mode === 'routes' ? 'MODEL' : 'NUM';
    $('readoutKind').textContent = readoutKind;
    $('stageSub').textContent = readoutKind + ' · ' + detail;
    const workload = mode === 'routes' ? step : PRESETS.indexOf(preset);
    $('legend').textContent = lens === 'model' ? 'MODEL · ' + route(workload) : legend;
    $('readouts').replaceChildren(...rows.map(([label, value], index) => {
      const div = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      if (index === 0) {
        div.className = 'key';
        dd.appendChild(document.createElement('b')).textContent = value;
      } else {
        div.className = index === 1 ? 'c' : index === 2 ? 'm' : 'v';
        if (String(value).length > 14) div.classList.add('wide');
        dd.textContent = value;
      }
      div.append(dt, dd);
      return div;
    }));
    $('samplePicker').hidden = preset !== logicId && !(preset === positId && mode === 'parity');
    $('sample').value = String(sample);
    $('architecture').hidden = lens !== 'model';
    if (lens === 'model') {
      $('domainList').replaceChildren(...work.map((_, i) => {
        const li = document.createElement('li');
        li.textContent = route(i) + (dispatch[i] ? ' · ' + L(...dispatch[i]) : '');
        li.classList.toggle('current', i === workload);
        return li;
      }));
      $('conventional').textContent = L('标量、浮点和向量 ALU 继续处理稠密 PDE、GEMM、FFT 和动态图。', 'Scalar, floating-point and vector ALUs handle dense PDEs, GEMM, FFT and dynamic graphs.');
    }
  }

  const clock = kit.clock({
    range: $('lam'), play: $('play'), label: $('tau'), rate: 2.5, step: 1, keys: false,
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
    transition?.cancel();
    progress = 0;
    transition = kit.tween(TRV.still ? 0 : 350, t => { progress = t; paint(); });
    scene.refresh();
  }

  function setStep(step) {
    if (!Number.isInteger(step) || step < 0 || step > lastStep[state.mode]) return;
    clock.pause();
    clock.set(step);
  }

  // The playhead can stop between ticks. Step from the integer shown on the stage.
  const stepKeys = {
    ArrowLeft: () => setStep(Math.max(0, state.step - 1)),
    ArrowRight: () => setStep(Math.min(lastStep[state.mode], state.step + 1)),
    Home: () => setStep(0),
    End: () => setStep(lastStep[state.mode])
  };
  kit.keys({ ' ': clock.toggle, ...stepKeys });
  // kit.keys leaves focused inputs to native controls. A continuous range needs the same step size.
  $('lam').addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key === 'ArrowUp' ? 'ArrowRight' : event.key === 'ArrowDown' ? 'ArrowLeft' : event.key;
    if (!Object.hasOwn(stepKeys, key)) return;
    event.preventDefault();
    stepKeys[key]();
  });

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
      if (preset === logicId) state.gate = 6;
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

  $('gate').replaceChildren(...gateNames.map((label, gate) => new Option('hₓ · ' + label, gate)));
  $('gate').addEventListener('change', (event) => {
    state.gate = Number(event.target.value);
    refresh();
  });

  const lenses = kit.chips($('lensChips'), 'lens', setLens);
  $('experiment').addEventListener('change', (event) => setMode(event.target.value));
  $('sample').replaceChildren(...indices.map((i) => new Option(String(i), i)));
  $('sample').addEventListener('change', (event) => setSample(Number(event.target.value)));

  $('rew').addEventListener('click', () => setStep(0));

  // A stationary tap selects the painted input, sample or transaction. Only solids orbit.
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
    const bounds = $('cv').getBoundingClientRect();
    const x = event.clientX - bounds.left, y = event.clientY - bounds.top;
    let nearest, nearestDistance = Infinity;
    for (const target of targets) {
      if (target.pitch) {
        const u = Math.floor((x - target.x) / target.pitch), v = Math.floor((y - target.y) / target.pitch);
        if (u >= 0 && u < 8 && v >= 0 && v < 8) return setSample(u + 8 * v);
      } else {
        const distance = Math.hypot(x - target.x, y - target.y);
        if (distance <= target.r && distance < nearestDistance) {
          nearest = target;
          nearestDistance = distance;
        }
      }
    }
    if (!nearest) return;
    if (nearest.bit != null) return setSample(state.sample ^ (1 << nearest.bit));
    return setStep(nearest.step);
  });

  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });

  for (const group of $('evidence').querySelectorAll(':scope > .basis')) {
    $('drawerEvidence').append(group.cloneNode(true));
  }
  for (const box of $('evidence').querySelectorAll(':scope > .lean')) {
    $('drawerNotes').append(box.cloneNode(true));
  }
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
  $('infoBtn').addEventListener('click', () => clock.pause());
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
  TRV.onLang(() => { updateModes(); content(); });
  if (TRV.still) stage.classList.add('still');
  setPreset(cards.initial(positId));

  TRV.hudFit();

  window.__VIZ_API__ = Object.freeze({
    presets: PRESETS,
    getState: () => ({ ...state, lang: TRV.lang(), playing: clock.playing, t: clock.t, camera: { ...scene.cam } }),
    mathAudit, positAudit, bitboardAudit, schedulerAudit, cayleyAudit, primeZeckAudit,
    getLeanGids: () => [...$('drawer').querySelectorAll('[data-lean-gid]')].map((link) => ({
      gid: link.dataset.leanGid, axiomFree: Boolean(link.closest('[data-axiom-free]'))
    })),
    setPreset, setMode, setStep, setSample, setLens, setLang: TRV.setLang,
    getTargets: () => structuredClone(targets),
    renderNow() { scene.refresh(); paint.now(); }
  });
  window.TRV_THUMB = () => { setPreset(cards.initial(positId)); paint.now(); };
}

if (typeof window !== 'undefined') mount();
