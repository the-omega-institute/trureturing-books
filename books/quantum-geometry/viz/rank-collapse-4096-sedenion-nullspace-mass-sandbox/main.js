/* §38.36 / A188. Matrices and counts use exact arithmetic. λ drives the display. */
export const PRESETS = [
  'sedenion-42-zero-divisor-grid',
  'tensor-4096-to-1728-and-512',
  'galois-trace-12-6-3-rank-stairs',
  'liouville-choi-64-8-1-duality',
  'jet-nilpotent-rank-nullspace-mass'
];

const range = (n) => Array.from({ length: n }, (_, i) => i);
const matrix = (rows, cols, entry = () => 0) => range(rows).map((i) => range(cols).map((j) => entry(i, j)));
const identity = (n) => matrix(n, n, (i, j) => Number(i === j));
const multiply = (a, b) => matrix(a.length, b[0].length,
  (i, j) => a[i].reduce((sum, value, k) => sum + value * b[k][j], 0));
const apply = (a, x) => a.map((row) => row.reduce((sum, value, j) => sum + value * x[j], 0));
const isZero = (v) => v.every((value) => value === 0);
const basisVector = (n, at) => range(n).map((i) => Number(i === at));

// Fraction-free Bareiss elimination over ℚ, keeping all pivots as integers.
function rationalRank(input) {
  const a = input.map((row) => row.map(BigInt));
  let rank = 0;
  let previous = 1n;
  for (let j = 0; j < a[0].length && rank < a.length; j++) {
    const p = a.findIndex((row, i) => i >= rank && row[j] !== 0n);
    if (p < 0) continue;
    [a[rank], a[p]] = [a[p], a[rank]];
    const pivot = a[rank][j];
    for (let i = rank + 1; i < a.length; i++) {
      const factor = a[i][j];
      if (factor === 0n && pivot === previous) continue;
      for (let k = j + 1; k < a[i].length; k++) {
        a[i][k] = (pivot * a[i][k] - factor * a[rank][k]) / previous;
      }
      a[i][j] = 0n;
    }
    previous = pivot;
    rank++;
  }
  return rank;
}

// Low-half-first Cayley–Dickson: (a,b)(c,d) = (ac − d̄b, da + bc̄).
function basisSign(n, p, q) {
  if (n === 1) return 1;
  const h = n / 2;
  if (p < h) return q < h ? basisSign(h, p, q) : basisSign(h, q - h, p);
  if (q < h) return (q === 0 ? 1 : -1) * basisSign(h, p - h, q);
  return (q === h ? -1 : 1) * basisSign(h, q - h, p - h);
}

const signs = matrix(16, 16, (p, q) => basisSign(16, p, q));
const productTable = signs.map((row, p) => row.map((sign, q) => ({ index: p ^ q, sign })));
const signedDyad = (n, i, j, sign) => range(n).map((k) => k === i ? 1 : k === n / 2 + j ? sign : 0);

function dyad(n, i, j, sign) {
  const h = n / 2;
  const matrix = range(n).map(() => Array(n).fill(0));
  for (const k of range(n)) {
    matrix[i ^ k][k] = signs[i][k];
    matrix[(h + j) ^ k][k] = sign * signs[h + j][k];
  }
  const kernel = [];
  const blocks = [];
  const offset = i ^ (h + j);
  for (const p of range(h)) {
    const q = p ^ offset;
    const r = i ^ p;
    const s = i ^ q;
    const block = [[matrix[r][p], matrix[r][q]], [matrix[s][p], matrix[s][q]]];
    const determinant = block[0][0] * block[1][1] - block[0][1] * block[1][0];
    blocks.push({ columns: [p, q], rows: [r, s], matrix: block, determinant });
    if (determinant === 0) kernel.push(signedDyad(n, p, q - h, -block[0][0] * block[0][1]));
  }
  return { i, j, sign, vector: signedDyad(n, i, j, sign), matrix, blocks, kernel,
    rank: n - kernel.length, nullity: kernel.length };
}

const dyads = Object.fromEntries([1, -1].map((sign) => [sign,
  range(64).map((k) => dyad(16, k >> 3, k & 7, sign))]));
const octonionDyads = Object.fromEntries([1, -1].map((sign) => [sign,
  range(16).map((k) => dyad(8, k >> 2, k & 3, sign))]));
const dyadAt = (i, j, sign) => dyads[sign]?.[i * 8 + j];

let pairCache;
function annihilatingPairs() {
  if (pairCache) return pairCache;
  const modes = [...dyads[1], ...dyads[-1]];
  pairCache = [];
  for (const a of modes) {
    for (const b of modes) {
      if (!isZero(apply(a.matrix, b.vector))) continue;
      const composition = multiply(a.matrix, b.matrix);
      pairCache.push({ a: [a.i, a.j, a.sign], b: [b.i, b.j, b.sign],
        rank: rationalRank(composition), composition });
    }
  }
  return pairCache;
}

const witnessA = dyadAt(1, 2, 1);
const witnessB = dyadAt(4, 7, -1);
const witnessProduct = apply(witnessA.matrix, witnessB.vector);
const witnessComposition = multiply(witnessA.matrix, witnessB.matrix);
const tensorOperators = [dyadAt(0, 0, 1).matrix, witnessA.matrix, witnessComposition];
const tensorRanks1D = tensorOperators.map(rationalRank);
const tensorRanks = tensorRanks1D.map((rank) => rank ** 3);
const tensorNullities = tensorRanks.map((rank) => 16 ** 3 - rank);
const compositionRankOnUnit = Number(!isZero(apply(witnessComposition, basisVector(16, 0))));
const restrictedRank = (operator, vectors) => rationalRank(
  matrix(operator.length, vectors.length, (row, col) =>
    operator[row].reduce((sum, entry, j) => sum + entry * vectors[col][j], 0)));
const rankOnKernelCube = restrictedRank(witnessA.matrix, witnessA.kernel) ** 3;

export function getSedenionAudit(sign = 1) {
  const census = (items) => items.reduce((counts, { rank }) => {
    counts[rank] = (counts[rank] || 0) + 1;
    return counts;
  }, {});
  return structuredClone({
    multiplicationTable: productTable,
    dyads: dyads[sign],
    rankCounts: { plus: census(dyads[1]), minus: census(dyads[-1]) },
    octonionRankCounts: { plus: census(octonionDyads[1]), minus: census(octonionDyads[-1]) },
    witness: { a: witnessA.vector, b: witnessB.vector, product: witnessProduct, kernel: witnessA.kernel }
  });
}

export function getTensorAudit() {
  const pairs = annihilatingPairs();
  return structuredClone({
    dimension: 16 ** 3, singleAxisDimension: 16, singleAxisRanks: tensorRanks1D,
    ranks: tensorRanks, nullities: tensorNullities, pairs, pairCount: pairs.length,
    plusPairCount: pairs.filter(({ a, b }) => a[2] === 1 && b[2] === 1).length,
    compositionRanks: [...new Set(pairs.map(({ rank }) => rank))],
    witnessComposition, witnessAtE3: apply(witnessComposition, basisVector(16, 3)),
    annihilatedInputRank: compositionRankOnUnit,
    kernelCubeDimension: witnessA.nullity ** 3, rankOnKernelCube
  });
}

function multiplyField(a, b) {
  let product = 0;
  for (; b; b >>= 1) {
    if (b & 1) product ^= a;
    a <<= 1;
    if (a & 16) a ^= 0b10011;
  }
  return product;
}

const square = (x) => multiplyField(x, x);
const traceTo4 = (x) => x ^ square(square(x));
const trace4To2 = (x) => x ^ square(x);
const traceTo2 = (x) => trace4To2(traceTo4(x));
const field4 = [0, 1, 6, 7];
const fieldBasis = [1, 2, 4, 8];
const colsTo4 = fieldBasis.map(traceTo4);
const colsTo2 = fieldBasis.map(traceTo2);

function traceMatrix(images, height, coordinates) {
  const width = images.length;
  return matrix(3 * height, 3 * width, (i, j) => {
    if (Math.floor(i / height) !== Math.floor(j / width)) return 0;
    return (coordinates(images[j % width]) >> (i % height)) & 1;
  });
}

function binaryRank(input) {
  const rows = input.map((row) => row.reduce((mask, value, j) => mask | (value << j), 0));
  let rank = 0;
  for (let j = 0; j < input[0].length; j++) {
    const p = rows.findIndex((row, i) => i >= rank && ((row >> j) & 1));
    if (p < 0) continue;
    [rows[rank], rows[p]] = [rows[p], rows[rank]];
    for (let i = rank + 1; i < rows.length; i++) {
      if ((rows[i] >> j) & 1) rows[i] ^= rows[rank];
    }
    rank++;
  }
  return rank;
}

const traceMatrices = [
  identity(12), traceMatrix(colsTo4, 2, (v) => field4.indexOf(v)),
  traceMatrix(colsTo2, 1, (v) => v)
];
const secondTrace = traceMatrix([1, 6].map(trace4To2), 1, (v) => v);
const traceRanks = traceMatrices.map(binaryRank);
const traceNullities = traceRanks.map((rank) => 12 - rank);
const imageSizes = traceRanks.map((rank) => 2 ** rank);
const fiberSizes = traceNullities.map((nullity) => 2 ** nullity);
const stepRatios = imageSizes.slice(1).map((size, j) => imageSizes[j] / size);

export function getTraceAudit() {
  return structuredClone({
    dimension: 12, modulus: 0b10011, field4, basisImagesTo4: colsTo4, basisImagesTo2: colsTo2,
    matrices: traceMatrices, secondStepMatrix: secondTrace, secondStepRank: binaryRank(secondTrace),
    ranks: traceRanks, nullities: traceNullities, imageSizes, fiberSizes, stepRatios,
    product: imageSizes.at(-1) * fiberSizes.at(-1)
  });
}

const channelDefinitions = {
  identity: { name: 'id₈', T: 'I₆₄', J: '|Ω₈⟩⟨Ω₈|' },
  unitary: { name: 'Adᵤ', T: 'U ⊗ Ū', J: '(I₈ ⊗ U)|Ω₈⟩⟨Ω₈|(I₈ ⊗ U†)' },
  pinching: { name: '𝒫GR', T: '∑ᵢ |i,i⟩⟨i,i|', J: '∑ᵢ |i,i⟩⟨i,i|' },
  walsh: { name: '𝒲₈', T: '|Ω₈⟩⟨Ω₈| / 8', J: 'I₆₄ / 8' },
  reset: { name: 'Λreset', T: '|0,0⟩⟨Ω₈|', J: 'I₈ ⊗ P₀' },
  selective: { name: 'ℒP₇', T: '|7,7⟩⟨7,7|', J: '|7,7⟩⟨7,7|' }
};
const channelNames = Object.keys(channelDefinitions);
const mainChannels = ['identity', 'pinching', 'walsh'];
const unitary = matrix(8, 8, (r, c) => r === (c + 1) % 8 ? (-1) ** c : 0);
const delta = (i, j) => Number(i === j);

// Integer numerator of ⟨r|Φ(Eᵢⱼ)|s⟩. Walsh has the common denominator 8.
const channelEntries = {
  identity: (r, s, i, j) => delta(r, i) * delta(s, j),
  unitary: (r, s, i, j) => unitary[r][i] * unitary[s][j] + 0,
  pinching: (r, s, i, j) => delta(i, j) * delta(r, i) * delta(s, i),
  walsh: (r, s, i, j) => delta(i, j) * delta(r, s),
  reset: (r, s, i, j) => delta(i, j) * delta(r, 0) * delta(s, 0),
  selective: (r, s, i, j) => delta(i, 7) * delta(j, 7) * delta(r, 7) * delta(s, 7)
};
const channels = Object.fromEntries(channelNames.map((id) => {
  const entry = channelEntries[id];
  const T = matrix(64, 64, (u, v) => entry(u >> 3, u & 7, v >> 3, v & 7));
  const J = matrix(64, 64, (u, v) => entry(u & 7, v & 7, u >> 3, v >> 3));
  const liouvilleRank = rationalRank(T);
  const choiRank = rationalRank(J);
  const denominator = id === 'walsh' ? 8 : 1;
  return [id, { T, J, denominator, liouvilleRank, choiRank, liouvilleNullity: 64 - liouvilleRank,
    choiTrace: J.reduce((sum, row, i) => sum + row[i], 0) / denominator }];
}));
const liouvilleRanks = mainChannels.map((id) => channels[id].liouvilleRank);
const liouvilleNullities = mainChannels.map((id) => channels[id].liouvilleNullity);

export function getLiouvilleAudit() {
  return structuredClone({
    dimension: 64, shape: [64, 64], unitary, channels,
    liouvilleRanks, liouvilleNullities, choiRanks: mainChannels.map((id) => channels[id].choiRank),
    afterPinching: ['walsh', 'reset', 'selective'].every((id) =>
      channels[id].T.every((row) => row.every((entry, j) => j % 9 === 0 || entry === 0)))
  });
}

const jetShift = matrix(3, 3, (i, j) => delta(i, j + 1));
const jetPowers = [identity(3)];
for (const k of [1, 2, 3]) jetPowers.push(multiply(jetShift, jetPowers[k - 1]));
const jetRanks = jetPowers.map(rationalRank);
const jetTensorRanks = jetRanks.map((rank) => rank ** 3);

export function getJetAudit() {
  return structuredClone({
    matrices: jetPowers, ranks: jetRanks, nullities: jetRanks.map((rank) => 3 - rank),
    tensorRanks: jetTensorRanks, tensorNullities: jetTensorRanks.map((rank) => 27 - rank), nilpotencyIndex: 3
  });
}

export function getLedgerAudit() {
  return {
    rank: traceRanks.at(-1), nullity: traceNullities.at(-1),
    imageSize: imageSizes.at(-1), fiberSize: fiberSizes.at(-1), totalSize: imageSizes[0],
    model: { label: 'MODEL', remainder: 'im T', quotient: 'ker T',
      interpretation: ['rest mass m₀', 'intrinsic spin', 'gravitational curvature entropy'] },
    open: { label: 'OPEN', manifold: 'V₂(ℝ⁷) ≅ G₂/SU(2)', question: 'three-generation fermion mass spectrum' }
  };
}

const [dyadPreset, tensorPreset, tracePreset, channelPreset, jetPreset] = PRESETS;
const notes = {
  [dyadPreset]: ['点选方格查看整数核基。切换符号时，每种秩的二元组数保持不变。',
    'Select a tile to reveal its integer kernel basis. Flip the sign to see the same rank census.'],
  [tensorPreset]: ['比较 16³、12³ 与 8³。零积见证的左乘复合仍有秩 8。',
    'Compare 16³, 12³ and 8³. The zero-product witness still has left-composition rank 8.'],
  [tracePreset]: ['两次取迹留下 8′ 个像点，每个像点对应 512 个输入。',
    'Two trace maps leave 8′ image points with 512 inputs over each point.'],
  [channelPreset]: ['两块 64 × 64 板来自同一个映射。对比两种表示下的秩。',
    'Both 64 × 64 plates come from one map. Compare the ranks of its two representations.'],
  [jetPreset]: ['逐次乘以 η，观察第三步归零。商余模型把核赋予内部自由度。',
    'Multiply by η until the third power vanishes. The quotient–remainder model assigns the kernel to internal degrees of freedom.']
};
const captions = {
  [dyadPreset]: ['十六元数二元组', 'Sedenion dyads'],
  [tensorPreset]: ['三轴张量降秩', 'Tensor rank collapse'],
  [tracePreset]: ['伽罗瓦域迹', 'Galois field traces'],
  [channelPreset]: ['刘维尔 / 乔伊', 'Liouville / Choi'],
  [jetPreset]: ['有理二阶射流', 'Rational 2-jets']
};
const stepLabels = {
  [tensorPreset]: ['4096', '1728', '512', '0'],
  [tracePreset]: ['12', '6', '3'],
  [channelPreset]: ['64', '8', '1'],
  [jetPreset]: ['η⁰', 'η¹', 'η²', 'η³']
};
const palettes = { image: 'cyan', kernel: 'violet', selected: 'ink', witness: 'amber', choi: 'magenta' };
const traceOperations = ['id', 'Tr₁₆/₄⁽×³⁾', 'Tr₁₆/₂⁽×³⁾'];
const tensorOperations = ['Lfull⊗³', 'Lₐ⊗³', '(Lₐ ∘ Lᵦ)⊗³', 'Lₐ⊗³ | (ker Lₐ)⊗³'];
const subscripts = '₀₁₂₃₄₅₆₇₈₉';
const e = (k) => 'e' + [...String(k)].map((digit) => subscripts[digit]).join('');
const dyadName = ({ i, j, sign }) => e(i) + (sign === 1 ? ' + ' : ' − ') + e(j + 8);
function basisName(vector) {
  const i = vector.findIndex((value) => value !== 0);
  const upper = vector.findIndex((value, j) => j > i && value !== 0);
  return dyadName({ i, j: upper - 8, sign: vector[upper] });
}

const cubeFaces = [
  [0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4],
  [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]
];

function addBox(mesh, center, size, scale) {
  const [x, y, z] = center.map((value, i) => value - size[i] / 2);
  const [u, v, w] = center.map((value, i) => value + size[i] / 2);
  const offset = mesh.vertices.length;
  for (const p of [[x, y, z], [u, y, z], [u, v, z], [x, v, z], [x, y, w], [u, y, w], [u, v, w], [x, v, w]]) {
    mesh.vertices.push(p.map((v) => v * scale));
  }
  for (const face of cubeFaces) mesh.faces.push(face.map((i) => offset + i));
}

function drawDyads(box, mode, lambda) {
  const kernelSet = new Map(mode.kernel.map((v) => {
    const i = v.indexOf(1);
    const j = v.findIndex((x, k) => k >= 8 && x !== 0);
    return [i * 8 + j - 8, v[j]];
  }));
  for (const item of dyads[mode.sign]) {
    const { i, j, rank } = item;
    const kernelSign = kernelSet.get(i * 8 + j);
    const selected = i === mode.i && j === mode.j;
    const height = rank === 16 ? 0.58 : 0.47 - 0.24 * lambda;
    const role = selected ? 'selected' : kernelSign === mode.sign ? 'witness' : rank === 16 ? 'image' : 'kernel';
    box(role, [(j - 3.5) * 0.272, 0.30 - height / 2, (3.5 - i) * 0.272], [0.254, height, 0.254]);
    if (kernelSign !== undefined && kernelSign !== mode.sign) {
      box('witness', [(j - 3.5) * 0.272, 0.28 - height, (3.5 - i) * 0.272], [0.172, 0.05, 0.102]);
    }
  }
}

function drawTensor(box, step) {
  // Cut away the nullspace as three disjoint rectangular parts of the 16³ cube.
  const size = 1.75;
  const active = (tensorRanks1D[step] ?? rankOnKernelCube) * size / 16;
  const rest = size - active;
  const origin = -size / 2;
  const core = origin + active / 2;
  const rim = origin + active + rest / 2;
  if (active) box('image', [core, core, -core], [active, active, active]);
  if (rest === 0) {
    for (const x of [-0.44, 0.44]) for (const z of [-0.44, 0.44]) {
      box('selected', [x, origin - 0.019, z], [0.80, 0.045, 0.80]);
    }
  } else if (active === 0) {
    // This step restricts the input to the 4³-dimensional kernel cube.
    for (const x of [-0.43, 0.43]) for (const y of [-0.43, 0.43]) for (const z of [-0.43, 0.43]) {
      box('kernel', [x, y, z], [0.81, 0.81, 0.81]);
    }
  } else {
    box('kernel', [rim + 0.11, 0, 0], [rest, size, size]);
    box('kernel', [core, rim + 0.11, 0], [active, rest, size]);
    box('kernel', [core, core, -rim - 0.11], [active, active, rest]);
  }
}

function drawTrace(box, step) {
  // Each block marks one bit position along each axis, in a fixed 4-by-4-by-4 lattice.
  const bitSize = 0.45;
  const fullSize = 4 * bitSize;
  const bits = traceRanks[step] / 3;
  const extent = bits * bitSize;
  const gap = 0.043;
  const directions = [-1, 1, -1];
  const separation = [0.095, -0.12, 0.08];
  for (const x of range(4)) for (const y of range(4)) for (const z of range(4)) {
    const p = [x, y, z];
    const live = p.every((k) => k < bits);
    box(live ? 'image' : 'kernel',
      p.map((k, axis) => directions[axis] * ((k + 0.5) * bitSize - fullSize / 2)
        + (live && step ? separation[axis] : 0)),
      [bitSize - gap, bitSize - gap, bitSize - gap]);
  }
  const center = fullSize / 2 - extent / 2;
  box('selected', [center, -fullSize / 2 - 0.18, center], [extent, 0.055, 0.08]);
}

function drawChannel(box, channel, narrow) {
  const side = narrow ? 1.32 : 1.40;
  const depth = 0.36;
  for (const [index, kind] of ['T', 'J'].entries()) {
    const direction = index === 0 ? -1 : 1;
    const center = narrow ? [direction * 0.31, direction * 0.12, -direction * 0.75]
      : [direction * 0.77, direction * 0.12, -direction * 0.24];
    box(index === 0 ? 'image' : 'choi', center, [side, depth, side]);
    const unit = side / 64;
    for (const [row, entries] of channel[kind].entries()) {
      for (const [col, value] of entries.entries()) {
        if (!value) continue;
        box(value < 0 ? 'witness' : 'selected',
          [center[0] + (col - 31.5) * unit, center[1] - depth / 2 - 0.012, center[2] + (31.5 - row) * unit],
          [unit * 0.9, 0.025, unit * 0.9]);
      }
    }
  }
}

function drawJets(box, power, model) {
  const n = jetRanks[power];
  const pitch = 0.56;
  for (const i of range(3)) for (const j of range(3)) for (const k of range(3)) {
    const live = i < n && j < n && k < n;
    const p = [(1 - i) * pitch, (j - 1) * pitch, (1 - k) * pitch];
    if (live && power) p[2] += 0.13;
    const role = live ? 'image' : model ? 'choi' : 'kernel';
    const edge = live ? 0.49 : 0.525;
    box(role, p, [edge, edge, edge]);
    if (live && k === 0) box('selected', [p[0], p[1], p[2] + edge / 2], [0.29, 0.29, 0.028]);
  }
}

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const state = { preset: dyadPreset, lambda: 0, step: 0, i: 1, j: 2, sign: 1,
    channel: 'identity', lens: 'exact' };
  const camera = {
    [dyadPreset]: [-0.48, 0.39], [tensorPreset]: [0.98, 0.52],
    [tracePreset]: [-0.62, 0.50], [channelPreset]: [-0.32, 0.36], [jetPreset]: [-0.64, 0.51]
  };
  const figureDefaults = { [dyadPreset]: 0, [tensorPreset]: 2 / 3, [tracePreset]: 1,
    [channelPreset]: 1, [jetPreset]: 2 / 3 };
  const scaleByCard = {
    [dyadPreset]: 0.82, [tensorPreset]: 0.77, [tracePreset]: 0.79,
    [channelPreset]: 0.83, [jetPreset]: 0.83
  };
  const currentDyad = () => dyadAt(state.i, state.j, state.sign);
  const visual = kit.solid(stage, {
    canvas: $('cv'), yaw: camera[dyadPreset][0], pitch: camera[dyadPreset][1],
    radius: 0.30, cy: 0.51, wheel: false, onChange: () => paint()
  });
  const stageScale = () => Math.sqrt(Math.max(visual.W / visual.H, visual.H / visual.W)) * scaleByCard[state.preset];
  const paint = kit.painter(() => {
    visual.begin();
    const scale = stageScale();
    const meshes = new Map();
    const box = (role, center, size) => {
      if (!meshes.has(role)) meshes.set(role, { vertices: [], faces: [] });
      addBox(meshes.get(role), center, size, scale);
    };
    switch (state.preset) {
      case dyadPreset: drawDyads(box, currentDyad(), state.lambda); break;
      case tensorPreset: drawTensor(box, state.step); break;
      case tracePreset: drawTrace(box, state.step); break;
      case channelPreset: drawChannel(box, channels[state.channel], visual.W / visual.H < 0.91); break;
      case jetPreset: drawJets(box, state.step, state.lens === 'model'); break;
    }
    for (const [role, mesh] of meshes) {
      visual.poly(role, mesh, { color: TRV.palette[palettes[role]], edges: false });
    }
    visual.end();
  }, [stage]);

  for (const id of ['row', 'column']) $(id).replaceChildren(...range(8).map((i) => new Option(String(i), i)));

  function renderReadouts(rows) {
    $('readouts').replaceChildren(...rows.map(([label, value], i) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const data = document.createElement('dd');
      term.textContent = label;
      row.className = ['key', 'v', 'c', 'm wide'][i] || 'wide';
      if (i === 0) {
        const lead = document.createElement('b');
        lead.textContent = value;
        data.append(lead);
      } else {
        data.textContent = value;
      }
      row.append(term, data);
      return row;
    }));
  }

  function renderLegend(items, kernel) {
    const swatches = { cyan: 'cy', violet: 'vi', amber: 'am', magenta: 'mg' };
    const entries = items.map(([role, name]) => {
      const entry = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.className = 'sw ' + swatches[role];
      entry.append(swatch, name);
      return entry;
    });
    if (kernel?.length) {
      const line = document.createElement('span');
      line.className = 'kernel-line';
      line.textContent = kernel.map(basisName).join(' · ');
      entries.push(line);
    }
    $('legend').replaceChildren(...entries);
  }

  function describe() {
    const { preset, step, channel, lens } = state;
    const model = lens === 'model';
    const rankNullity = L('秩 / 零度', 'Rank / nullity');
    const rankLabel = L('秩', 'rank');
    let subtitle;
    let rows;
    let legend = [
      ['cyan', model ? L('MODEL · 空间余部 R', 'MODEL · Spatial remainder R') : L('像 im', 'Image im')],
      ['violet', model ? L('MODEL · 内部商部 Q', 'MODEL · Internal quotient Q') : L('核 ker', 'Kernel ker')]
    ];
    let kernel;
    $('stageTitle').textContent = L(...captions[preset]);
    if (preset === dyadPreset) {
      const mode = currentDyad();
      kernel = mode.kernel;
      subtitle = `${dyadName(mode)} · ${rankLabel} ${mode.rank} · dim ker ${mode.nullity}`;
      legend = [['cyan', L('22 个秩 16', '22 rank 16')], ['violet', L('42 个秩 12', '42 rank 12')]];
      if (kernel.length) legend.push(['amber', L('核基', 'Kernel basis')]);
      rows = [
        [rankNullity, `${mode.rank} / ${mode.nullity}`],
        [L('整数核基', 'Integer kernel basis'), kernel.map(basisName).join('\n') || '{0}'],
        [L('每种符号的普查', 'Census per sign'), L('22 个秩 16 + 42 个秩 12', '22 rank 16 + 42 rank 12')],
        [L('八元数对照', 'Octonion comparison'), `𝕆₈ · 16/16 · ${rankLabel} 8`],
        [L('零积见证', 'Zero-product witness'), '(e₁ + e₁₀)(e₄ − e₁₅) = 0']
      ];
      if (model) rows.push([L('模型对应', 'Model interpretation'),
        L('MODEL · 16 维是三轴 4096 级的单轴维数。', 'MODEL · Dimension 16 is one axis of the 4096-state tier.')]);
    } else if (preset === tensorPreset) {
      const rank = tensorRanks[step] ?? rankOnKernelCube;
      const dimension = step === 3 ? witnessA.nullity ** 3 : 16 ** 3;
      subtitle = `${tensorOperations[step]} · ${rankLabel} ${rank}`;
      rows = [
        [rankNullity, `${rank} / ${dimension - rank}`],
        [L('单轴与三轴秩', 'Single-axis and tensor ranks'),
          tensorRanks1D.join(' → ') + '\n' + tensorRanks.join(' → ')],
        [L('三轴零度', 'Tensor nullities'), tensorNullities.join(' → ')],
        [L('有序带符号零积对', 'Ordered signed zero-product pairs'),
          `${annihilatingPairs().length} · ${rankLabel}(Lₐ ∘ Lᵦ) = ${tensorRanks1D[2]}`],
        [L('非结合性见证', 'Non-associativity witness'),
          '(e₁ + e₁₀)(e₄ − e₁₅) = 0\n(Lₐ ∘ Lᵦ)e₃ = −2e₆ − 2e₁₃'],
        [L('被消去的输入', 'Annihilated inputs'),
          `(Lₐ ∘ Lᵦ)e₀ = 0\n${rankLabel}(Lₐ⊗³ | (ker Lₐ)⊗³) = ${rankOnKernelCube}`]
      ];
    } else if (preset === tracePreset) {
      subtitle = `${traceOperations[step]} · ${rankLabel} ${traceRanks[step]} · dim ker ${traceNullities[step]}`;
      rows = [
        [L('像点 × 每纤维输入', 'Image points × inputs per fiber'),
          `${imageSizes[step]}${step === 2 ? '′' : ''} × ${fiberSizes[step]} = 4096`],
        [rankNullity, `${traceRanks.join(' → ')} / ${traceNullities.join(' → ')}`],
        [L('累积纤维大小', 'Cumulative fiber sizes'), fiberSizes.join(' → ')],
        [L('分步压缩比', 'Step ratios'), stepRatios.map((n) => `${n}:1`).join(' · ')],
        [L('像与纤维', 'Image and fiber'), '2³ × 2⁹ = 8′ × 512 = 4096']
      ];
    } else if (preset === channelPreset) {
      const { liouvilleRank, choiRank } = channels[channel];
      const definition = channelDefinitions[channel];
      subtitle = `${definition.name} · T ${liouvilleRank} / J ${choiRank}`;
      legend = [['cyan', L('转移 T · 64 × 64', 'Transfer T · 64 × 64')],
        ['magenta', L('未归一化 J · 64 × 64', 'Unnormalized J · 64 × 64')]];
      rows = [
        [L('秩 T / 秩 J', 'Rank T / rank J'), `${liouvilleRank} / ${choiRank}`],
        ['T(Φ)', definition.T],
        ['J(Φ)', definition.J],
        [L('转移秩 / 零度阶梯', 'Transfer rank / nullity ladder'),
          `[${liouvilleRanks.join(', ')}] / [${liouvilleNullities.join(', ')}]`],
        [L('转移秩 / 乔伊秩对照', 'Transfer / Choi rank comparison'),
          channelNames.map((id) => `${channelDefinitions[id].name} · ${channels[id].liouvilleRank} / ${channels[id].choiRank}`).join('\n')]
      ];
    } else {
      subtitle = `ℚ[η]/(η³) · ${rankLabel} Nη^${step} = ${jetRanks[step]}`;
      legend[1][0] = model ? 'magenta' : 'violet';
      rows = [
        [L('单轴秩 / 三轴秩', 'Single-axis / tensor rank'), `${jetRanks[step]} / ${jetTensorRanks[step]}`],
        [L('射流阶梯', 'Jet ladder'), `[${jetRanks.join(', ')}] → η³ = 0`],
        [L('三轴张量阶梯', 'Tensor ladder'), `[${jetTensorRanks.join(', ')}]`],
        [L('精确账本 · 像 × 纤维', 'Exact ledger · image × fiber'), '2³ × 2⁹ = 8′ × 512 = 4096']
      ];
      if (model) rows.push(['MODEL', L('ker ⇝ 静质量 m₀ · 内禀自旋 · 引力曲率熵',
        'ker ⇝ rest mass m₀ · intrinsic spin · gravitational curvature entropy')]);
    }
    $('stageSub').textContent = subtitle;
    renderLegend(legend, kernel);
    renderReadouts(rows);
  }

  function refresh() {
    const { preset, channel } = state;
    const grid = preset === dyadPreset;
    $('signChips').hidden = !grid;
    $('steps').hidden = grid;
    $('dyadPicker').hidden = !grid;
    $('channel').hidden = preset !== channelPreset;
    $('ledger').hidden = preset !== jetPreset;
    $('row').value = String(state.i);
    $('column').value = String(state.j);
    $('channel').value = channel;
    signChips.set(state.sign, true);
    lensChips.set(state.lens, true);
    if (!grid) {
      const labels = stepLabels[preset];
      $('steps').querySelectorAll('button').forEach((button, i) => {
        button.hidden = i >= labels.length;
        button.textContent = labels[i] ?? '';
      });
      steps.set(state.step, true);
    }
    describe();
    visual.refresh();
  }

  const clock = kit.clock({
    range: $('lam'), play: $('play'), label: $('tau'), rate: 0.21, step: 0.25,
    format: (t) => `λ ${t.toFixed(2)}`,
    onChange(t) {
      state.lambda = t;
      const labels = stepLabels[state.preset];
      if (!labels) { visual.refresh(); return; }
      const step = Math.round(t * (labels.length - 1));
      if (step === state.step) return;
      state.step = step;
      if (state.preset === channelPreset) state.channel = mainChannels[step];
      refresh();
    }
  });
  const cards = kit.cards($('presets'), {
    notes, noteEl: $('presetNote'), tour: $('tour'),
    onPick(preset) {
      clock.pause();
      const initial = TRV.still || TRV.figure ? figureDefaults[preset] : 0;
      const intervals = (stepLabels[preset]?.length ?? 2) - 1;
      state.preset = preset;
      state.lambda = initial;
      state.step = Math.round(initial * intervals);
      if (preset === channelPreset) state.channel = mainChannels[state.step];
      if (preset === dyadPreset) Object.assign(state, { i: 1, j: 2, sign: 1 });
      clock.step = stepLabels[preset] ? 1 / intervals : 0.25;
      clock.set(initial, true);
      const [yaw, pitch] = camera[preset];
      Object.assign(visual.cam, { yaw, pitch, zoom: 1 });
      refresh();
    }
  });

  function setPreset(preset) {
    if (PRESETS.includes(preset)) cards.pick(preset);
  }
  function setLambda(lambda) {
    if (!Number.isFinite(lambda)) return;
    clock.pause();
    clock.set(lambda);
  }
  function setStep(step) {
    const count = stepLabels[state.preset]?.length ?? 0;
    if (!Number.isInteger(step) || step < 0 || step >= count) return;
    setLambda(step / (count - 1));
    if (state.preset === channelPreset && state.channel !== mainChannels[step]) {
      state.channel = mainChannels[step];
      refresh();
    }
  }
  function setSign(sign) {
    selectDyad(state.i, state.j, sign);
  }
  function selectDyad(i, j, sign = state.sign) {
    if (![i, j].every((k) => Number.isInteger(k) && k >= 0 && k < 8)) return;
    if (sign !== 1 && sign !== -1) return;
    Object.assign(state, { i, j, sign });
    refresh();
  }
  function setChannel(channel) {
    if (!Object.hasOwn(channels, channel)) return;
    if (state.preset !== channelPreset) setPreset(channelPreset);
    const step = channel === 'pinching' ? 1 : ['identity', 'unitary'].includes(channel) ? 0 : 2;
    setStep(step);
    if (channel !== state.channel) {
      state.channel = channel;
      refresh();
    }
  }
  function setLens(lens) {
    if (lens !== 'model' && lens !== 'exact') return;
    state.lens = lens;
    $('lensPill').textContent = lens === 'model' ? 'MODEL' : 'NUM';
    refresh();
  }

  const lensChips = kit.chips($('lensChips'), 'lens', setLens);
  const signChips = kit.chips($('signChips'), 'sign', (s) => setSign(Number(s)));
  const steps = kit.chips($('steps'), 'step', (v) => setStep(Number(v)));
  $('row').addEventListener('change', (ev) => selectDyad(Number(ev.target.value), state.j));
  $('column').addEventListener('change', (ev) => selectDyad(state.i, Number(ev.target.value)));
  $('witness').addEventListener('click', () => selectDyad(1, 2, 1));
  $('channel').addEventListener('change', (ev) => setChannel(ev.target.value));
  $('rew').addEventListener('click', () => {
    if (state.preset === dyadPreset) setLambda(0);
    else setStep(0);
  });

  // A tap picks a visible tile; pointer drags, including ones starting on tiles, keep orbiting.
  let tap = null;
  stage.addEventListener('pointerdown', (ev) => {
    if (state.preset !== dyadPreset || !ev.isPrimary || ev.target.closest('button, select')) { tap = null; return; }
    tap = { id: ev.pointerId, x: ev.clientX, y: ev.clientY };
  });
  stage.addEventListener('pointermove', (ev) => {
    if (tap && Math.hypot(ev.clientX - tap.x, ev.clientY - tap.y) > 5) tap = null;
  });
  stage.addEventListener('pointercancel', () => { tap = null; });
  stage.addEventListener('pointerup', (ev) => {
    if (!tap || tap.id !== ev.pointerId || state.preset !== dyadPreset) return;
    tap = null;
    const hit = visual.hit(ev);
    if (!hit) return;
    const scale = stageScale() * 0.272;
    selectDyad(Math.round(3.5 - hit.point[2] / scale), Math.round(hit.point[0] / scale + 3.5));
  });

  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) clock.pause();
    }).observe(stage);
  }

  // Both languages live in each box. Copy the resolved links before the drawer can open.
  const drawerEl = $('drawer'), appEl = $('app'), infoBtn = $('infoBtn');
  function syncEvidence() {
    const boxes = [...$('evidence').querySelectorAll('.lean')].map((box) => {
      const copy = box.cloneNode(true);
      copy.removeAttribute('id');
      copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      return copy;
    });
    $('drawerEvidence').replaceChildren(...boxes);
  }
  syncEvidence();
  new MutationObserver(() => {
    if (!drawerEl.hidden) syncEvidence();
  }).observe($('evidence'), { childList: true, subtree: true, characterData: true, attributes: true });
  infoBtn.addEventListener('click', syncEvidence);
  TRV.drawer({ drawer: drawerEl, open: infoBtn, close: $('closeInfo') });

  function syncDrawerModal() {
    const wasInert = appEl.inert;
    appEl.inert = !drawerEl.hidden;
    if (!drawerEl.hidden) {
      appEl.setAttribute('aria-hidden', 'true');
    } else {
      appEl.removeAttribute('aria-hidden');
      // TRV.drawer tries to restore focus while the opener is still inert.
      if (wasInert) infoBtn.focus();
    }
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
  syncDrawerModal();
  document.addEventListener('keydown', (event) => {
    if (drawerEl.hidden || event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const targets = [...drawerEl.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')]
      .filter((el) => el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
    const first = targets[0], last = targets.at(-1);
    if (!targets.includes(document.activeElement) || document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }, true);

  $('infoBtn').addEventListener('click', () => clock.pause());
  TRV.onLang(describe);
  if (TRV.still) stage.classList.add('still');
  setPreset(cards.initial(dyadPreset));
  TRV.hudFit();

  window.__VIZ_API__ = Object.freeze({
    getState: () => ({ ...state, lang: TRV.lang(), playing: clock.playing, lam: state.lambda, camera: { ...visual.cam } }),
    getSedenionAudit, getTensorAudit, getTraceAudit, getLiouvilleAudit, getJetAudit, getLedgerAudit,
    getDyad: (i = state.i, j = state.j, sign = state.sign) =>
      Number.isInteger(i) && Number.isInteger(j) && i >= 0 && i < 8 && j >= 0 && j < 8
        ? structuredClone(dyadAt(i, j, sign))
        : undefined,
    getLeanGids: () => [...$('evidence').querySelectorAll('[data-lean-gid]')].map((a) => ({
      gid: a.dataset.leanGid, axiomFree: Boolean(a.closest('[data-axiom-free]'))
    })),
    setPreset, setLambda, setStep, setSign, selectDyad, setChannel, setLens, setLang: TRV.setLang,
    setParam(key, value) {
      if (key === 'lambda' || key === 'lam' || key === 'λ') setLambda(value);
      if (key === 'step') setStep(value);
      if (key === 'sign') setSign(value);
      if (key === 'i') selectDyad(value, state.j);
      if (key === 'j') selectDyad(state.i, value);
      if (key === 'channel') setChannel(value);
      if (key === 'lens') setLens(value);
    },
    renderNow() { visual.refresh(); paint.now(); }
  });
  window.TRV_THUMB = () => { setPreset(cards.initial(dyadPreset)); paint.now(); };
}

if (typeof window !== 'undefined') mount();
