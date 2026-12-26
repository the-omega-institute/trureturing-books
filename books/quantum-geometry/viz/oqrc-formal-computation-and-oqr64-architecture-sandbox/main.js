const PRESETS = Object.freeze(['tensor-fibers', 'qr-spacetime', 'prime-zeck64', 'posit-x', 'oqr64-register']);
const VIEWS = Object.freeze(['TENSOR_2C2C', 'BILOCAL_Q64', 'PRIME_ZECK64', 'SUPEROP_12x5']);
const REG0 = [2, 2, 0, 1];
const range = (size) => Array.from({ length: size }, (_, i) => i);
const bit = (word, i) => (word >> i) & 1;
const binary = (word, size) => word.toString(2).padStart(size, '0');
const tuple = (values) => '[' + values.join(', ') + ']';

function macro(word) {
  // A Brick3 axis is a three-bit residual paired with a final macro bit.
  return bit(word, 0) | (bit(word, 4) << 1) | (bit(word, 8) << 2);
}

function tensorAudit() {
  const fiberSizes = Array(8).fill(0);
  for (const word of range(4096)) fiberSizes[macro(word)]++;
  const basisImages = range(12).map((i) => macro(1 << i));
  const rank = Math.log2(fiberSizes.filter(Boolean).length);
  return {
    dimensions: [3, 6, 12], tiers: [8, 64, 4096], rank, nullity: 12 - rank,
    basisImages, fiberSizes, total: fiberSizes.reduce((sum, count) => sum + count, 0)
  };
}

const rules = {
  A: { ratio: '5/2', from: 0, to: 2 },
  B: { ratio: '7/3', from: 1, to: 3 },
  C: { ratio: '3/5', from: 2, to: 1 },
  D: { ratio: '5/3', from: 1, to: 2 }
};

function trace(initial, program, prioritize = false) {
  const states = [initial.slice()], steps = [];
  let state = states[0];
  let rule = prioritize ? program.find((id) => state[rules[id].from] > 0) : program[0];
  while (rule) {
    const { from, to, ratio } = rules[rule];
    const fired = state[from] > 0;
    state = state.slice();
    if (fired) {
      state[from]--;
      state[to]++;
    }
    steps.push({ rule, ratio, fired });
    states.push(state);
    rule = prioritize ? program.find((id) => state[rules[id].from] > 0) : program[steps.length];
  }
  return { states, steps, final: state };
}

function machineAudit() {
  const coprime = [trace(REG0, ['A', 'B']), trace(REG0, ['B', 'A'])];
  const shared = [trace(REG0, ['A', 'C']), trace(REG0, ['C', 'A'])];
  const addition = trace([4, 5, 0], ['A', 'D'], true);
  return { reg0: REG0.slice(), coprime, shared, addition };
}

function fibonacciThrough(value) {
  const weights = [1n, 2n];
  while (weights.at(-1) <= value) weights.push(weights.at(-1) + weights.at(-2));
  return weights;
}

function encodePrimeZeck(exponents) {
  if (!exponents.every((e) => Number.isSafeInteger(e) && e >= 0)) throw new RangeError('Expected nonnegative safe integers');
  const count = exponents.findLastIndex((e) => e !== 0) + 1;
  const fields = exponents.slice(0, count).map((exponent) => {
    let value = BigInt(exponent) + 1n;
    const weights = fibonacciThrough(value);
    const payload = [];
    for (let i = weights.length - 1; i >= 0; i--) {
      if (weights[i] <= value) {
        payload[i] = '1';
        value -= weights[i];
      } else if (payload.length) {
        payload[i] = '0';
      }
    }
    return payload.join('') + '1';
  });
  const stream = fields.join('');
  if (stream.length > 64) throw new RangeError('PrimeZeck64 requires at most 64 bits');
  return { fields, stream, word: BigInt('0b0' + [...stream].reverse().join('')) };
}

function decodePrimeZeck(stream) {
  if (stream.length > 64 || /[^01]/.test(stream)) throw new RangeError('Invalid PrimeZeck64 stream');
  const exponents = [];
  let value = 0n, weight = 1n, next = 2n, previous = '0', pending = false;
  for (const digit of stream) {
    if (previous === '1' && digit === '1') {
      const exponent = Number(value - 1n);
      if (!Number.isSafeInteger(exponent)) throw new RangeError('Exponent exceeds safe integer range');
      exponents.push(exponent);
      value = 0n;
      weight = 1n;
      next = 2n;
      previous = '0';
      pending = false;
    } else {
      if (digit === '1') value += weight;
      [weight, next] = [next, weight + next];
      previous = digit;
      pending = true;
    }
  }
  if (pending || exponents.at(-1) === 0) throw new RangeError('Incomplete or noncanonical PrimeZeck64 stream');
  return exponents;
}

function zeckAudit() {
  const { fields, stream, word } = encodePrimeZeck(REG0);
  return {
    input: REG0.slice(), shifted: REG0.map((e) => e + 1), fields, stream,
    width: stream.length, payloadBits: stream.length - fields.length, terminatorBits: fields.length,
    decoded: decodePrimeZeck(stream), wordHex: '0x' + word.toString(16)
  };
}

// Signed literals use one-based variable indices, with input variables first.
function parityCNF(n) {
  const clauses = [];
  for (let i = 0; i < n - 2; i++) {
    const a = i === 0 ? 1 : n + i;
    const b = i + 2;
    const x = n + i + 1;
    clauses.push([a, b, -x], [a, -b, x], [-a, b, x], [-a, -b, -x]);
  }
  const last = 2 * n - 2;
  clauses.push([-last, n], [last, -n]);
  return clauses;
}

function satisfies(clause, word) {
  return clause.some((lit) => bit(word, Math.abs(lit) - 1) === Number(lit > 0));
}

function parityAudit() {
  const clauses = parityCNF(6);
  const words = range(64).map((word) => {
    const even = range(6).reduce((parity, i) => parity ^ bit(word, i), 0) === 0;
    const witnesses = range(16).filter((mask) => clauses.every((clause) => satisfies(clause, word | (mask << 6))));
    return { word, even, witnesses };
  });
  return {
    words, equivalent: words.filter(({ even, witnesses }) => even === (witnesses.length > 0)).length,
    unique: words.filter(({ even, witnesses }) => even && witnesses.length === 1).length,
    zero: words.filter(({ even, witnesses }) => !even && witnesses.length === 0).length,
    raw12: 2 ** 11, extension12: parityCNF(12).length
  };
}

function matrixAudit() {
  const A = [[1, 2], [3, 4]];
  const multiplier = A[1][0] / A[0][0];
  const U = [A[0].slice(), A[1].map((value, j) => value - multiplier * A[0][j])];
  const terms = ([[a, b], [c, d]]) => [a * d, b * c];
  const [ad, bc] = terms(A), [ud, uc] = terms(U);
  return { A, U, multiplier, det: [ad - bc, ud - uc], perm: [ad + bc, ud + uc] };
}

function moatAudit() {
  const index = (i) => (i % 6) + 1;
  // The two seeds and five cyclic clause families of §38.29.1.
  const clauses = [[1, 3, 5], [2, 4, 6]];
  for (const i of range(6)) {
    const [a, b, c, d, e] = range(5).map((offset) => index(i + offset));
    clauses.push([-a, b, c], [-a, d, e], [-a, -b, c], [-a, -c, b], [-a, -d, b]);
  }
  const scores = range(64).map((word) => clauses.filter((clause) => satisfies(clause, word ^ 21)).length);
  const roots = range(64).filter((word) => scores[word] === clauses.length);
  return { clauses, scores, roots, trap: 21, neighbors: range(6).map((i) => 21 ^ (1 << i)) };
}

const diagonalMask = range(8).reduce((mask, i) => mask | (1n << BigInt(9 * i)), 0n);
const SAMPLE_WORD = encodePrimeZeck(REG0).word;

function hex64(word) {
  return '0x' + word.toString(16).padStart(16, '0');
}

function registerViews(storage) {
  return VIEWS.map((type) => Object.freeze({
    type, storage,
    get word() { return storage[0]; }
  }));
}

function readRegister(view) {
  const word = view.word;
  if (view.type === VIEWS[0]) {
    const flip = (word & 0x5555555555555555n) << 1n | (word >> 1n) & 0x5555555555555555n;
    const transpose = range(64).reduce((out, i) => {
      const j = (i % 8) * 8 + (i >> 3);
      return out | (((word >> BigInt(i)) & 1n) << BigInt(j));
    }, 0n);
    return { shape: [8, 8], flip: hex64(flip), transpose: hex64(transpose) };
  }
  if (view.type === VIEWS[1]) {
    return { mask: hex64(diagonalMask), diagonal: hex64(word & diagonalMask), offDiagonal: hex64(word & ~diagonalMask) };
  }
  if (view.type === VIEWS[2]) {
    const stream = word === 0n ? '' : [...word.toString(2)].reverse().join('');
    return { stream, exponents: decodePrimeZeck(stream) };
  }
  const rings = range(5).map((i) => Number((word >> BigInt(12 * i)) & 4095n));
  const header = Number(word >> 60n);
  const repacked = rings.reduce((out, ring, i) => out | (BigInt(ring) << BigInt(12 * i)), BigInt(header) << 60n);
  return { rings, header, macro: macro(rings[0]), repacked: hex64(repacked) };
}

function registerAudit() {
  const storage = new BigUint64Array([SAMPLE_WORD]);
  const views = registerViews(storage);
  const result = views.map((view) => ({ id: view.type, word: hex64(view.word), ...readRegister(view) }));
  storage[0] ^= 1n;
  return {
    word: hex64(SAMPLE_WORD), views: result, byteLength: storage.byteLength,
    zeroCopy: views.every((view) => view.storage === storage && view.word === (SAMPLE_WORD ^ 1n))
  };
}

export { PRESETS, macro, tensorAudit, machineAudit, encodePrimeZeck, decodePrimeZeck, zeckAudit, parityAudit, matrixAudit, moatAudit, registerAudit };

const layouts = [...VIEWS, 'POSIT_CUT6', 'ORTHO_AST64'];
const primes = [2, 3, 5, 7];
const indices = range(64);
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

// One macroscopic state fixes the low bit of each nibble. Arrange its eight
// residual z-slices around a single bus, leaving every microstate visible.
function fiberSlice(slice, selected) {
  const mesh = { vertices: [], faces: [], words: [] };
  const origin = [(slice % 4 - 1.5) * 2.1, 0, (slice < 4 ? 1 : -1) * 1.42];
  for (const i of indices) {
    const residuals = [i % 8, i >> 3, slice];
    const word = residuals.reduce((n, r, k) => n | ((bit(selected, k) + 2 * r) << (4 * k)), 0);
    mesh.words.push(word);
    const x = origin[0] + (residuals[0] - 3.5) * 0.238;
    const z = origin[2] + (residuals[1] - 3.5) * 0.238;
    const base = mesh.vertices.length;
    // Shallow, faceted lenses in a single batch per slice.
    mesh.vertices.push([x, -0.10, z], [x, 0.06, z]);
    for (const j of range(8)) {
      const a = j * Math.PI / 4;
      mesh.vertices.push([x + 0.113 * Math.cos(a), 0, z + 0.113 * Math.sin(a)]);
      const u = base + 2 + j, v = base + 2 + (j + 1) % 8;
      mesh.faces.push([base, u, v], [base + 1, v, u]);
    }
  }
  return mesh;
}

// All layouts use the bit address, never the bit value, for geometry.
// The two extra MODEL projections leave the four chapter types unchanged.
function layout(mode, zeck) {
  const ends = zeck.fields.map((_, k) => zeck.fields.slice(0, k + 1).join('').length - 1);
  const tree = range(13).map(k => {
    const level = Math.floor(Math.log2(k + 1));
    const count = [1, 2, 4, 6][level];
    return [((k + 1 - 2 ** level + 0.5) / count - 0.5) * 2, level * 0.05, 0.82 - level * 0.53];
  });
  const points = indices.map(i => {
    const m = i >> 3, l = i % 8;
    switch (mode) {
      case '0': { // Nested cube graph. Separate the back layer along the page's x axis.
        const x = (bit(m, 0) - 0.5) * 0.5 + bit(m, 1) - 0.5;
        const y = bit(l, 1) - 0.5;
        return [x + (bit(l, 0) - 0.5) * 0.24 + y * 0.12, (bit(m, 1) - 0.5) * 0.6 + y * 0.23,
          (bit(m, 2) - 0.5) * 0.99 + (bit(l, 2) - 0.5) * 0.42 + y * 0.21 + (bit(m, 1) - 0.5) * 0.14];
      }
      case '1': return [(l - 3.5) * 0.24, 0, (3.5 - m) * 0.24];
      case '2': {
        if (i < zeck.width) {
          const field = ends.findIndex(end => i <= end);
          return [((i + field * 1.2) - 7.8) * 0.115, 0, 0.63];
        }
        const j = i - zeck.width;
        return [(j % 17 - 8) * 0.113, 0, 0.04 - Math.floor(j / 17) * 0.4];
      }
      case '3': {
        if (i >= 60) return [(i - 61.5) * 0.19, 0, 0.85];
        const group = Math.floor(i / 12), a = i * Math.PI / 6;
        return [((group < 3 ? group - 1 : group - 3.5) * 0.64) + Math.cos(a) * 0.245,
          0, (group < 3 ? 0.2 : -0.57) + Math.sin(a) * 0.31];
      }
      case '4': { // Q6 as four depth slices of a 4 × 4 × 4 truth cube.
        const depth = (i >> 4) - 1.5;
        return [((i & 3) - 1.5) * 0.47 + depth * 0.12, depth * 0.3,
          (((i >> 2) & 3) - 1.5) * 0.47 + depth * 0.12];
      }
      case '5': {
        const [x, y, z] = tree[Math.floor(i / 5)];
        const a = (i % 5) * Math.PI * 2 / (i < 60 ? 5 : 4);
        return [x + Math.sin(a) * 0.095, y, z + Math.cos(a) * 0.135];
      }
    }
  });
  return { points, ends, tree };
}

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const handle = $('stageHandle');
  const content = {
    tensor: tensorAudit(), machine: machineAudit(), zeck: zeckAudit(),
    parity: parityAudit(), matrix: matrixAudit(), moat: moatAudit()
  };
  const { tensor, machine, zeck, parity, matrix, moat } = content;
  const moatLabel = (word) => 'w = ' + word + ' · ' + moat.scores[word] + ' / 32';
  const [tensorID, machineID, zeckID, proofID, registerID] = PRESETS;
  const storage = new BigUint64Array([SAMPLE_WORD]);
  const views = registerViews(storage);
  const state = { preset: tensorID, mode: 'coprime', step: 0, lens: 'num' };
  const notes = {
    [tensorID]: ['选择一个母态，展开它的八层微态。每层有 64 个微态。', 'Pick a macrostate and unfold its fiber into eight layers of 64 microstates each.'],
    [machineID]: ['逐步比较两种规则顺序，或运行九步指数加法。', 'Compare the two rule orders step by step, or run the nine-step exponent addition.'],
    [zeckID]: ['沿四个素数域移动，观察移位后的斐波那契载荷和终止位。', 'Walk the four prime fields to see their shifted Fibonacci payloads and terminators.'],
    [proofID]: ['逐个检查奇偶见证、行消元，或翻转陷阱的六个相邻位。', 'Inspect parity witnesses, take a row remainder, or flip each of the trap’s six bits.'],
    [registerID]: ['点一位，再切换视图。琥珀环跟着它走，位值不变。', 'Pick a bit and switch views. The amber ring travels with it and its value stays fixed.']
  };
  const P = TRV.palette;
  const home = { yaw: 0, pitch: 0, zoom: 1 };
  const camera = { canvas: $('cv'), ...home, wheel: false, onChange: () => paint() };
  const visual = kit.solid(stage, camera);
  const addresses = indices.map(i => Number((storage[0] >> BigInt(i)) & 1n));
  const sites = new Map();
  let summary = '', transfer, progress = 1, displayed = [], start = [];
  let slices = [], currentLayout = layout('0', zeck);
  let nodes = [], links = [];

  function animate(ms) {
    transfer?.cancel();
    progress = 0;
    transfer = kit.tween(TRV.still ? 0 : ms, t => { progress = t; visual.refresh(); });
  }

  function site(id, [x, y], radius, item) {
    sites.set(id, { x, y, radius, ...item });
  }

  function fibers(W, H, top, height) {
    const { yaw, pitch } = visual.cam;
    const c = Math.abs(Math.cos(yaw)), s = Math.abs(Math.sin(yaw));
    camera.radius = Math.min((W - 22) / (8.3 * c + 0.25 * s),
      height / ((8.3 * s + 0.25 * c) * Math.abs(Math.sin(pitch)) + 4.92 * Math.cos(pitch))) / Math.min(W, H);
    camera.cy = (top + height / 2) / H;
    visual.begin();
    const origin = [state.step - 3.5, 0, 0];
    visual.line([[-3.75, 0, 0], [3.75, 0, 0]], { color: P.violet, width: 2 });
    slices = range(8).map(i => {
      const slice = fiberSlice(i, state.step);
      const side = i < 4 ? 1 : -1;
      const x = (i % 4 - 1.5) * 2.1;
      const end = [x, 0, side * 0.43];
      const join = [origin[0], 0, side * 0.26];
      visual.line([origin, join, end], { color: P.cyan, width: 1.3, alpha: 0.8 });
      if (progress < 1) visual.bead(mix(join, end, progress), { color: P.amber, r: 4 });
      visual.poly('slice-' + i, slice, { color: P.cyan, edges: false });
      const point = [i - 3.5, 0, 0];
      const selected = i === state.step;
      const radius = Math.min(21, visual.unit * 0.27);
      visual.bead(point, { key: 'macro-' + i, color: selected ? P.amber : P.violet, r: radius });
      if (selected) visual.ring(point, { color: P.amber, r: radius * 1.5 });
      if (Math.abs(yaw) < 0.6 && Math.abs(pitch) < 0.5 && radius > 11)
        visual.tag('macro-' + i, point, binary(i, 3), 'raw');
      site(i, visual.p(point), radius + 4, { text: 'B₁ = ' + binary(i, 3) + '₂ · 512', step: i });
      return slice.words;
    });
    visual.end();
  }

  function register(W, H, top, height) {
    const { mode, step } = state;
    const { points, tree, ends } = currentLayout;
    displayed = start.length && progress < 1 ? points.map((p, i) => mix(start[i], p, progress)) : points;
    const { yaw, pitch } = visual.cam;
    const sx = W * 0.485, sz = height * 0.49;
    const scale = Math.min(W, H);
    const place = ([x, y, z]) => [x * sx / scale, y * sz / scale, z * sz / scale];
    const width = W * Math.abs(Math.cos(yaw)) + sz * Math.abs(Math.sin(yaw));
    const rise = (W * Math.abs(Math.sin(yaw)) + sz * Math.abs(Math.cos(yaw))) * Math.abs(Math.sin(pitch)) + height * Math.cos(pitch);
    camera.radius = Math.min(W / width, height / rise);
    camera.cy = (top + height / 2) / H;
    visual.begin();
    const world = displayed.map(place);
    const radius = Math.max(3.5, Math.min(15, W * (mode === '2' ? 0.019 : 0.022),
      height * 0.035, mode === '4' ? Math.min(W, height) * 0.018 : Infinity)) * visual.unit / scale;
    const label = (key, p, text, theme = '') => {
      if (Math.abs(yaw) < 0.08 && Math.abs(pitch) < 0.08 && progress === 1)
        visual.tag(key, p, text, 'raw ' + theme);
    };
    const line = (a, b, color = P.violet, width = 1.7, alpha = 0.55) =>
      visual.line([a, b], { color, width, alpha: alpha * progress });
    const edge = (i, j, color, width, alpha) => line(world[i], world[j], color, width, alpha);
    if (mode === '0') {
      for (const i of indices) {
        for (const d of [1, 2, 4]) if (!(i & d)) edge(i, i + d, (i >> 3) === (step >> 3) ? P.amber : P.violet, 2.2);
        if (i % 8 === step % 8) for (const d of [8, 16, 32]) if (!(i & d)) edge(i, i + d, P.cyan, 1.8, 0.85);
      }
    } else if (mode === '1') {
      for (const i of range(8)) {
        edge(i, 56 + i);
        edge(i * 8, i * 8 + 7);
      }
      edge(0, 63, P.magenta, 3, 1);
    } else if (mode === '2') {
      ends.forEach((end, k) => {
        const first = k ? ends[k - 1] + 1 : 0;
        edge(first, end, P.cyan, 3);
        const x = (points[first][0] + points[end][0]) / 2;
        label('field-' + k, place([x, 0, 0.88]), 'p=' + primes[k], 'cy');
        if (k > 0) {
          const fence = (points[first][0] + points[first - 1][0]) / 2;
          line(place([fence, 0, 0.36]), place([fence, 0, 0.89]), P.violet, 2);
          label('guard-' + k, place([fence, 0, 0.38]), '00', 'backed');
        }
      });
      for (const i of [13, 30, 47]) edge(i, i + 16);
    } else if (mode === '3') {
      for (const i of range(60)) edge(i, i % 12 === 11 ? i - 11 : i + 1);
      edge(60, 63, P.magenta, 3);
    } else if (mode === '4') {
      // Each spatial axis carries two independent wires. The high bit skips
      // a site, so route it through the gap on the low bit's side of the axis.
      const offsets = { 2: [0, 0, 0.055], 8: [0.055, 0, 0], 32: [-0.05, 0, 0.05] };
      for (const i of indices) for (const mask of [1, 2, 4, 8, 16, 32]) {
        if (i & mask) continue;
        const j = i ^ mask;
        const selected = i === step || j === step;
        const path = [world[i]];
        if (offsets[mask]) {
          const side = i & (mask >> 1) ? 1 : -1;
          for (const t of [0.27, 0.73]) {
            const p = mix(displayed[i], displayed[j], t);
            path.push(place(p.map((v, k) => v + side * offsets[mask][k])));
          }
        }
        path.push(world[j]);
        visual.line(path, { color: selected ? P.magenta : P.violet, width: selected ? 2.6 : 1.1,
          alpha: (selected ? 1 : 0.31) * progress });
      }
    } else {
      for (const i of range(13)) {
        if (i) line(place(tree[i]), place(tree[(i - 1) >> 1]), P.violet, 3);
        const first = i * 5, size = i === 12 ? 4 : 5;
        for (const j of range(size)) edge(first + j, first + (j + 1) % size);
      }
    }
    for (const i of indices) {
      const p = world[i], digit = addresses[i];
      const boundary = mode === '2' && ends.includes(i) || mode === '1' && !(i % 9) ||
        mode === '3' && i >= 60 || mode === '4' && Number.isInteger(Math.log2(i ^ step));
      const r = radius * (digit || mode === '2' && i < zeck.width ? 1 : 0.74);
      visual.bead(p, { key: 'bit-' + i, color: digit ? P.cyan : P.dim, r, glow: digit ? 0.45 : 0.07 });
      if (boundary || step === i) visual.ring(p, { color: step === i ? P.amber : P.magenta, r: r * 1.32 });
      if (mode === '2' && i < zeck.width) label('b-' + i, p, String(digit), digit ? 'on' : 'ink');
      const projection = visual.p(p);
      site(i, projection, Math.max(r + 3, 10), {
        step: i, digit, text: 'b' + i + ' = ' + digit, beadRadius: r, depth: projection[2] * visual.unit
      });
    }
    visual.end();
  }

  function plotStage(W, top, height) {
    const g = kit.plot($('cv'), { x: [0, W], y: [height, 0], pad: [0, 0, top, stage.clientHeight - top - height] });
    const size = Math.max(10, Math.min(W / 31, height / 20, 17));
    const text = (x, y, t, color = P.ink, scale = 1) => g.text(x, y, t, color, { size: size * scale, align: 'center' });
    const mark = (x, y, r, step, label) => site(sites.size, [x, y + top], Math.max(12, r), { step, text: label });
    const chip = (x, y, r, value, color, selected = false) => {
      g.dot(x, y, color, r, { alpha: 0.22 });
      g.dot(x, y, color, r, { ring: true, width: 1.7 });
      if (selected) g.dot(x, y, P.amber, r + 4, { ring: true, width: 2.3 });
      text(x, y, String(value), P.ink, Math.min(1.2, 1.3 * r / size));
    };
    return { g, W, H: height, size, text, mark, chip };
  }

  function schedule({ g, W, H, size, text, mark, chip }) {
    const { step, mode } = state;
    const add = mode === 'add';
    const same = mode === 'coprime';
    const radius = Math.min(W * 0.031, H * 0.048);
    if (add) {
      const run = machine.addition;
      const colors = [P.cyan, P.violet, P.magenta];
      for (const i of range(3)) {
        const x = W * (0.2 + i * 0.30);
        const y = H * 0.43;
        const count = run.states[step][i];
        g.line([[x - W * 0.104, H * 0.12], [x - W * 0.104, H * 0.63], [x + W * 0.104, H * 0.63],
          [x + W * 0.104, H * 0.12]], colors[i], { width: 2 });
        text(x, H * 0.08, 'p = ' + primes[i], colors[i]);
        for (const j of range(9)) {
          const p = [x + (j % 3 - 1) * W * 0.063, y + (1 - (j / 3 | 0)) * H * 0.13];
          g.dot(...p, colors[i], radius * 0.80, { ring: j >= count, alpha: j >= count ? 0.23 : 1 });
        }
        text(x, H * 0.70, String(count), colors[i], 1.2);
      }
      run.states.forEach((_, i) => {
        const x = W * (0.068 + 0.096 * i), y = H * 0.87;
        const color = i === 0 ? P.ink : colors[rules[run.steps[i - 1].rule].from];
        if (i) g.line([[x - W * 0.096 + radius, y], [x - radius, y]], color);
        chip(x, y, radius * 0.9, i, color, i === step);
        mark(x, y, radius, i, tuple(run.states[i]));
      });
      return;
    }

    const runs = machine[mode];
    const stateNode = (x, y, values, tick) => {
      const span = Math.min(W * 0.127, H * 0.25);
      const label = tuple(values);
      nodes.push({ tick, values, x, y });
      const r = radius * 1.06;
      g.rect(x - span, y - r * 1.46, x + span, y + r * 1.46, P.stage, {
        alpha: 1, stroke: tick === step ? P.amber : P.dim, width: tick === step ? 2 : 1
      });
      values.forEach((v, i) => {
        const cx = x + (i - 1.5) * span / 2;
        const color = i === 2 && !same ? P.magenta : P.cyan;
        g.dot(cx, y, color, r * 0.84, { alpha: v ? 0.32 : 0.07 });
        text(cx, y, String(v), color);
        mark(cx, y, r, tick, label);
      });
    };
    const root = [W * 0.50, H * 0.10];
    const columns = [W * 0.19, W * 0.81];
    const colors = { A: P.cyan, B: P.violet, C: P.magenta };
    if (same) {
      g.rect(0.035 * W, H * 0.37, 0.965 * W, H * 0.63, P.cyan, { alpha: 0.07 });
      g.line([[W * 0.23, H * 0.5], [W * 0.77, H * 0.5]], P.cyan, { width: 1, dash: [3, 5] });
      text(W / 2, H * 0.415, L('同一波', 'Same wave'), P.cyan);
      const x = W * (0.355 + 0.29 * progress * step);
      for (const [rule, px, py] of [['A', x, 0.47], ['B', W - x, 0.55]]) {
        g.dot(px, py * H, colors[rule], radius * 0.58, { glow: 6 });
      }
      text(W / 2, H * 0.685, L('两路合流', 'Same result'), P.ink, 0.89);
    } else {
      text(W * 0.50, H * 0.47, L('先写入 5', 'Write 5'), P.cyan);
      text(W * 0.50, H * 0.55, L('再读取 5', 'Read 5'), P.magenta);
      text(W * 0.50, H * 0.90, '≠', P.magenta, 1.6);
    }
    runs.forEach((run, lane) => {
      const x = columns[lane], side = lane ? 1 : -1;
      const path = [root, [x, H * 0.5], [same ? root[0] : x, H * 0.90]];
      run.steps.forEach(({ rule, ratio, fired }, k) => {
        const a = path[k], b = path[k + 1];
        const color = fired ? colors[rule] : P.magenta;
        const route = same ? [a, b] : k ? [a, b] : [a, [x, a[1]], b];
        const tick = same ? 1 : k + 1;
        const from = route.at(-2), mid = mix(from, b, 0.5);
        const pulse = step === tick && progress < 1 && fired ? mix(from, b, progress) : null;
        links.push({ rule, fired, tick, lane, from: a, to: b, pulse });
        g.line(route, color, { width: 2.7, alpha: tick <= step ? 0.95 : 0.28, dash: fired ? [] : [5, 6] });
        g.arrow(mix(from, b, 0.52), mix(from, b, 0.71), { color, width: 2.5, headSize: 10 });
        if (pulse) g.dot(...pulse, P.amber, 5);
        text(mid[0] + side * (same ? W * 0.087 : W * 0.085), mid[1],
          fired ? rule + ' ' + ratio : '× ' + ratio, color);
        if (!same && !lane) text(mid[0] + W * 0.095, mid[1], 't' + (k + 1), P.ink);
        if (!fired) text(x - W * 0.092, mid[1], L('未启用', 'Blocked'), color, 0.85);
      });
      // The left and right corners of the commuting square are alternative
      // serializations, not two more states that the parallel clock visits.
      stateNode(...path[1], run.states[1], same ? null : 1);
      if (!same || lane === 1) stateNode(...path[2], run.final, same ? 1 : 2);
    });
    stateNode(...root, REG0, 0);
  }

  function fields({ g, W, H, text, mark, chip }) {
    const r = Math.min(W * 0.040, H * 0.068);
    zeck.fields.forEach((field, k) => {
      const y = H * (0.14 + 0.24 * k);
      const color = k === state.step ? P.amber : P.violet;
      g.rect(W * 0.018, y - H * 0.103, W * 0.982, y + H * 0.103, color, { alpha: 0.06 });
      text(W * 0.13, y, primes[k] + '^{' + zeck.input[k] + '}', color, 1.55);
      text(W * 0.30, y, '+1 → ' + zeck.shifted[k], P.ink);
      const first = W * (0.83 - 0.119 * (field.length - 1));
      g.arrow([W * 0.40, y], [first - r * 1.3, y], { color: P.violet, width: 1.5 });
      [...field].forEach((d, j) => {
        const x = first + j * 0.119 * W;
        const last = j === field.length - 1;
        chip(x, y, r, d, last ? P.magenta : d === '1' ? P.cyan : P.violet, false);
        if (last) g.line([[x - r * 1.35, y + r * 1.17], [x + r * 1.35, y + r * 1.17]], P.magenta);
      });
      for (const x of [0.06, 0.17, 0.29, 0.42, 0.54, 0.66, 0.78, 0.89])
        mark(W * x, y, W * 0.065, k, 'p = ' + primes[k] + ' · ' + field + ' → e = ' + REG0[k]);
    });
  }

  function proof({ g, W, H, size, text, mark, chip }) {
    const { mode, step } = state;
    const r = Math.min(W * 0.032, H * 0.058);
    if (mode === 'row') {
      [matrix.A, matrix.U].forEach((entries, k) => {
        const center = W * (0.23 + 0.54 * k);
        for (const [i, v] of entries.flat().entries()) {
          const x = center + (i % 2 - 0.5) * W * 0.18;
          const y = H * (0.35 + (i >> 1) * 0.3);
          chip(x, y, r * 1.5, v, i < 2 ? P.cyan : P.violet, k === step);
          mark(x, y, r * 1.6, k, String(v));
        }
        text(center, H * 0.12, 'det = ' + matrix.det[k], P.cyan);
        text(center, H * 0.88, 'perm = ' + matrix.perm[k], P.magenta);
      });
      g.arrow([W * 0.40, H * 0.5], [W * 0.60, H * 0.5], { color: P.ink });
      text(W * 0.5, H * 0.5 - 1.5 * size, 'R₂ − 3R₁');
      return;
    }
    if (mode === 'moat') {
      const candidates = [moat.trap, ...moat.neighbors, moat.roots[0]];
      candidates.forEach((w, k) => {
        const a = (k - 1) * Math.PI / 3;
        const x = W * (k === 7 ? 0.85 : k === 0 ? 0.35 : 0.35 + 0.24 * Math.cos(a));
        const y = H * (k === 0 || k === 7 ? 0.5 : 0.5 + 0.36 * Math.sin(a));
        const color = k === 0 ? P.violet : k === 7 ? P.cyan : P.magenta;
        if (k > 0 && k < 7) g.line([mix([0.35 * W, H / 2], [x, y], 0.31), mix([0.35 * W, H / 2], [x, y], 0.73)], color);
        chip(x, y, r * 1.4, w, color, k === step);
        text(x, y + r * 1.6 + size, moat.scores[w] + '/32', color);
        mark(x, y, r * 1.45, k, moatLabel(w));
      });
      return;
    }
    const { witnesses } = parity.words[step];
    const pitch = Math.min(W * 0.104, H * 0.094);
    for (const i of indices) {
      const x = W * 0.5 + ((i % 8) - 3.5) * pitch;
      const y = H * 0.43 + ((i >> 3) - 3.5) * pitch;
      const color = parity.words[i].even ? P.cyan : P.violet;
      chip(x, y, pitch * 0.335, i, color, i === step);
      mark(x, y, pitch * 0.48, i, 'w = ' + i + ' · ' + binary(i, 6) + '₂');
    }
    text(W / 2, H * 0.92, binary(step, 6) + '  →  X = ' + (witnesses.length ? binary(witnesses[0], 4) : '∅'), P.amber, 1.28);
  }

  function strip() {
    const { preset, mode, step } = state;
    const cv = $('trace');
    if (!cv.clientWidth) return;
    let question, answer, selected = [step], values;
    if (preset === tensorID) {
      question = L('每条纤维有多少个微态？', 'How many states per fiber?');
      values = tensor.fiberSizes;
      answer = binary(step, 3) + ' → ' + values[step];
    } else if (preset === machineID) {
      const add = mode === 'add';
      question = add ? L('素因子总数变了吗？', 'Does the exponent sum change?') : L('两路相差多少？', 'How far apart are the orders?');
      values = add ? machine.addition.states.map(s => s.reduce((a, b) => a + b, 0)) :
        range(limits() + 1).map(tick => {
          const k = mode === 'coprime' ? tick * 2 : tick;
          const [a, b] = machine[mode];
          return a.states[k].reduce((sum, x, i) => sum + Math.abs(x - b.states[k][i]), 0);
        });
      answer = (add ? 'Σ' : 'Σ|Δ|') + ' = ' + values[step];
    } else if (preset === proofID) {
      if (mode === 'moat') {
        question = L('哪一个点满足更多子句？', 'How many clauses hold?');
        values = [moat.trap, ...moat.neighbors, moat.roots[0]].map(i => moat.scores[i]);
      } else if (mode === 'row') {
        question = L('行列式变了吗？', 'Does the determinant change?');
        values = matrix.det;
      } else {
        question = L('哪些输入有见证？', 'Which inputs have a witness?');
        values = parity.words.map(w => w.witnesses.length);
      }
      answer = String(values[step]);
    } else {
      question = preset === zeckID ? L('哪些位属于这个指数？', 'Which bits encode this exponent?') :
        L('换个视图，哪一位变了？', 'Which bits change with the view?');
      values = addresses;
      if (preset === zeckID) {
        const start = zeck.fields.slice(0, step).join('').length;
        selected = range(zeck.fields[step].length).map(i => i + start);
      }
      answer = preset === zeckID ? zeck.fields[step] : 'b' + step + ' = ' + values[step];
    }
    $('question').textContent = question;
    $('answer').textContent = answer;
    const g = kit.plot(cv, { x: [0, values.length], y: [0, Math.max(...values.map(Math.abs), 1) + 0.25], pad: [12, 12, 4, 9] });
    values.forEach((v, i) => {
      const color = selected.includes(i) ? P.amber : v ? P.cyan : P.dim;
      const inset = Math.max(0.09, 0.50 - 17 / g.scale);
      g.rect(i + inset, 0, i + 1 - inset, Math.abs(v) || 0.11, color, { alpha: 0.9 });
      if (values.length <= 10) g.text(i + 0.5, v ? Math.abs(v) / 2 : 0.35, String(v), v ? P.stage : P.ink, { align: 'center', size: 11 });
    });
  }

  const paint = kit.painter(() => {
    const { preset } = state;
    const W = stage.clientWidth, H = stage.clientHeight;
    const header = $('stageTitle').parentElement;
    const top = TRV.thumbMode ? 8 : Math.max(header.offsetTop + header.offsetHeight, $('machineModes').parentElement.offsetHeight + 12) + 6;
    const bottom = TRV.thumbMode ? H - 8 : Math.min($('legend').offsetTop, handle.hidden || TRV.still ? H : handle.offsetTop) - 9;
    const height = Math.max(32, bottom - top);
    const solid = preset === tensorID || preset === registerID;
    visual.active(solid);
    stage.classList.toggle('diagram', !solid);
    camera.rotate = solid;
    sites.clear();
    nodes = [];
    links = [];
    if (preset === tensorID) fibers(W, H, top, height);
    else if (preset === registerID) register(W, H, top, height);
    else {
      const chart = plotStage(W, top, height);
      if (preset === machineID) schedule(chart);
      else if (preset === zeckID) fields(chart);
      else proof(chart);
    }
    strip();
  }, [stage, $('stageTitle').parentElement, $('legend'), $('trace'), $('registerModes')]);

  const limits = () => {
    if (state.preset === tensorID) return 7;
    if (state.preset === machineID) return { add: 9, shared: 2, coprime: 1 }[state.mode];
    if (state.preset === zeckID) return 3;
    if (state.preset === proofID) return { parity: 63, row: 1, moat: 7 }[state.mode];
    return 63;
  };
  const initialStep = () => {
    if (state.preset === machineID) return limits();
    if (state.preset === proofID && state.mode === 'parity') return 42;
    return 0;
  };

  const clock = kit.clock({
    range: $('time'), play: $('play'), label: $('tau'), max: 7, step: 1, rangeStep: 1, rate: 3, keys: false,
    format: (t, max) => Math.round(t) + ' / ' + max,
    onChange(t) {
      const step = Math.round(t);
      if (step !== state.step) {
        state.step = step;
        if (state.preset === tensorID || state.preset === machineID) {
          animate(300);
        }
        refresh();
      }
    }
  });

  const modeGroups = {
    [machineID]: $('machineModes'), [proofID]: $('proofModes'), [registerID]: $('registerModes')
  };
  for (const group of Object.values(modeGroups)) {
    kit.chips(group, 'mode', (mode) => setMode(mode));
  }
  kit.chips($('lenses'), 'lens', setLens);
  const cards = kit.cards($('presets'), {
    presets: Object.fromEntries(PRESETS.map((id) => [id, { still: id === machineID ? 1 : id === proofID ? 42 : 0 }])),
    notes, noteEl: $('presetNote'), tour: $('tour'),
    onPick(preset) {
      transfer?.cancel();
      progress = 1;
      state.preset = preset;
      state.mode = { [machineID]: 'coprime', [proofID]: 'parity', [registerID]: '0' }[preset] ?? '';
      if (preset === registerID) {
        start = layout('1', zeck).points;
        currentLayout = layout('0', zeck);
        displayed = start;
        animate(670);
      } else if (preset === machineID || preset === tensorID) animate(560);
      Object.assign(visual.cam, home);
      resetClock();
    }
  });

  function setMode(mode) {
    const group = modeGroups[state.preset];
    if (!group || ![...group.querySelectorAll('[data-mode]')].some((button) => button.dataset.mode === mode)) return;
    if (mode === state.mode) return;
    state.mode = mode;
    if (state.preset === registerID) {
      start = displayed;
      currentLayout = layout(mode, zeck);
      animate(740);
      refresh();
    } else {
      if (state.preset === machineID) animate(680);
      resetClock();
    }
  }

  function setLens(lens) {
    if (lens !== 'num' && lens !== 'model') return;
    state.lens = lens;
    refresh();
  }

  function resetClock() {
    clock.pause();
    state.step = initialStep();
    clock.setMax(limits(), true);
    clock.set(state.step, true);
    refresh();
  }

  function describe() {
    const { preset, mode, step } = state;
    if (preset === tensorID) {
      const fiber = tensor.fiberSizes[step];
      return {
        title: 'K₂,₃ · B₃ → B₁', sub: L('8 个母态 × 512 个微态', '8 macrostates × 512 microstates'),
        model: L('从三块残余坐标中读出母态', 'Read one macro bit from each residual axis'),
        legend: [['am', 'B₁ = ' + binary(step, 3) + '₂'], ['cy', L('选中的纤维', 'Selected fiber')]],
        rows: [
          [L('层级', 'Tiers'), tensor.tiers.join(' → ')], [L('秩 + 零化度', 'Rank + nullity'), tensor.rank + ' + ' + tensor.nullity + ' = 12'],
          [L('当前母态', 'Macrostate'), binary(step, 3) + '₂'], [L('纤维大小', 'Fiber size'), fiber],
          [L('总微态', 'Total microstates'), '8 × ' + fiber + ' = ' + tensor.total]
        ]
      };
    }
    if (preset === machineID) {
      const lanes = mode === 'add' ? [machine.addition] : machine[mode];
      const index = mode === 'coprime' ? 2 * step : step;
      const a = tuple(lanes[0].states[index]);
      const b = lanes[1] && tuple(lanes[1].states[index]);
      const operator = a === b ? ' = ' : ' ≠ ';
      const traceRows = lanes.map(({ steps, states }) => {
        const rule = mode !== 'coprime' && steps[step - 1];
        const order = steps.map(({ rule }) => rule).join(' → ');
        const effect = rule && (rule.fired ? rule.ratio : rule.ratio + ' · ' + L('未启用', 'Disabled'));
        return [mode === 'add' ? L('当前状态', 'Current state') : order, tuple(states[index]) + (effect ? ' · ' + effect : '')];
      });
      return {
        title: mode === 'add' ? L('指数加法', 'Exponent addition') : mode === 'coprime' ? L('互素规则', 'Coprime rules') : L('共享素数 5', 'Shared prime 5'),
        sub: b ? a + operator + b : tuple(machine.addition.states[0]) + ' → ' + a,
        model: mode === 'add' ? L('每次移动一个指数单位。', 'Each step transfers one unit.') : mode === 'coprime' ?
          L('两种次序同在一个并行波内。', 'Both orders fit in a single parallel wave.') :
          L('先写入 5，才能读取 5。', 'A must produce a 5 before C can consume it.'),
        legend: mode === 'add' ? [['cy', 'p = 2'], ['vi', 'p = 3'], ['mg', 'p = 5']] :
          [['cy', 'A · 5/2'], mode === 'coprime' ? ['vi', 'B · 7/3'] : ['mg', 'C · 3/5'], ['ik', L('指数顺序 2, 3, 5, 7', 'Prime order 2, 3, 5, 7')]],
        rows: [[L('起点', 'Initial state'), tuple(lanes[0].states[0])], ...traceRows,
          [L('终态', 'Final state'), lanes.map(({ final }) => tuple(final)).join(tuple(lanes[0].final) === tuple(lanes[1]?.final ?? []) ? ' = ' : ' ≠ ')]]
      };
    }
    if (preset === zeckID) {
      return {
        title: 'PrimeZeck64', sub: zeck.stream + ' · ' + L('13 位', '13 bits'),
        model: L('每一行编码一个素数指数，洋红标出终止位。', 'One prime exponent per row. Magenta marks terminators.'),
        legend: [['cy', '1'], ['vi', '0'], ['mg', L('终止位', 'Terminator')], ['am', 'p = ' + [2, 3, 5, 7][step]]],
        rows: [
          [L('指数', 'Exponents'), tuple(zeck.input)], [L('移位后', 'Shifted'), tuple(zeck.shifted)],
          ['p = ' + [2, 3, 5, 7][step], zeck.fields[step]], [L('最低位在前', 'LSB first'), zeck.stream],
          [L('载荷 + 终止位', 'Payload + terminators'), zeck.payloadBits + ' + ' + zeck.terminatorBits],
          [L('解码', 'Decoded'), tuple(zeck.decoded)]
        ]
      };
    }
    if (preset === proofID && mode === 'row') {
      return {
        title: 'det / perm', sub: 'det: −2 = −2 · perm: 10 ≠ −2',
        model: L('第二行减去第一行的三倍。', 'Subtract three times the first row from the second.'),
        legend: [['cy', 'R₁'], ['vi', 'R₂']],
        rows: [[L('当前矩阵', 'Current matrix'), step ? 'U = [[1, 2], [0, −2]]' : 'A = [[1, 2], [3, 4]]'],
          [L('行消元', 'Row remainder'), 'R₂ ← R₂ − ' + matrix.multiplier + 'R₁'],
          ['det(A), det(U)', tuple(matrix.det)], ['perm(A), perm(U)', tuple(matrix.perm)]]
      };
    }
    if (preset === proofID && mode === 'moat') {
      const word = [moat.trap, ...moat.neighbors, moat.roots[0]][step];
      return {
        title: L('32 子句局部陷阱', 'The 32-clause moat'), sub: moatLabel(word),
        model: L('从 21 翻转任一位都少满足一个子句。', 'Any single-bit flip from 21 loses one satisfied clause.'),
        legend: [['cy', L('唯一解', 'Unique solution')], ['mg', L('单比特邻点', 'One-bit neighbors')]],
        rows: [
          ['w = 42', moat.scores[42] + '/32'], ['w = 21', moat.scores[21] + '/32'],
          [L('单比特邻点', 'One-bit neighbors'), tuple(moat.neighbors)],
          [L('邻点分数', 'Neighbor scores'), tuple(moat.neighbors.map((w) => moat.scores[w]))]
        ]
      };
    }
    if (preset === proofID) {
      const { word, witnesses } = parity.words[step];
      return {
        title: 'Posit[X] · XOR', sub: '64/64 · 2048 → 42',
        model: L('青色输入恰有一个满足末端约束的前缀见证。', 'Cyan inputs have one prefix witness that satisfies the final constraint.'),
        legend: [['cy', L('唯一见证', 'Unique witness')], ['vi', L('无见证', 'No witness')],
          ['am', binary(word, 6) + ' → ' + (witnesses.length ? binary(witnesses[0], 4) : '∅')]],
        rows: [[L('输入字', 'Input word'), binary(word, 6)],
          [L('见证掩码', 'Witness mask'), witnesses.length ? binary(witnesses[0], 4) : '∅'],
          [L('奇偶等价', 'Parity equivalence'), parity.equivalent + '/64'],
          [L('唯一 / 无见证', 'Unique / no witness'), parity.unique + ' / ' + parity.zero],
          [L('12 位 CNF', '12-bit CNF'), parity.raw12 + ' → ' + parity.extension12]]
      };
    }

    const view = views[Number(mode)], result = view ? readRegister(view) : {};
    const details = [
      L('每个母态展开出八个微态。', 'Each of eight macrostates holds eight microstates.'),
      L('洋红标出 8 个对角位。', 'Magenta marks the eight diagonal positions.'),
      L('11 是字段结尾。图上的 00 不占位。', 'Fields close on 11. The 00 spacers use no bits.'),
      L('五组 12 位环和一个 4 位头。', 'Five 12-bit rings and a four-bit header.'),
      L('每条线翻转六位地址中的一位。', 'Each wire flips one of the six address bits.'),
      L('树上十二组各五位，最后一组四位。', 'Twelve nodes hold five bits each and the last holds four.')
    ];
    const detailRows = [
      [[L('转置', 'Transpose'), result.transpose], [L('翻转微观 x 位', 'Flip micro x'), result.flip]],
      [[L('对角掩码', 'Diagonal mask'), result.mask], [L('对角 / 其余', 'Diagonal / other'), result.diagonal + ' / ' + result.offDiagonal]],
      [[L('有效位流', 'Active bit stream'), result.stream], [L('指数', 'Exponents'), result.exponents && tuple(result.exponents)]],
      [[L('环与头', 'Rings and header'), result.rings && tuple(result.rings) + ' / ' + result.header],
        [L('首环母态', 'First ring macrostate'), result.macro]],
      [[L('六线地址', 'Six-wire address'), binary(step, 6)],
        [L('相邻地址', 'One-wire neighbors'), tuple(range(6).map(i => step ^ (1 << i)))]],
      [[L('当前节点', 'Selected node'), Math.floor(step / 5) + 1 + ' / 13'],
        [L('位数', 'Bits in the tree'), '12 × 5 + 4 = 64']]
    ];
    return {
      title: layouts[mode] + (view ? '' : ' · MODEL'), sub: hex64(storage[0]), model: details[Number(mode)],
      legend: [['cy', '1'], ['dm', '0'], ['am', 'b' + step], ...[
        [['vi', L('微态立方', 'Micro cube')]], [['mg', L('对角线', 'Diagonal')]],
        [['mg', L('11 终止', '11 end')], ['vi', L('00 图示隔栏', '00 visual spacer')]],
        [['mg', L('头部', 'Header')]], [['mg', L('六线邻点', 'Six neighbors')]], [['vi', L('13 个节点', '13 nodes')]]
      ][mode]],
      rows: [[L('寄存器中的字', 'Stored word'), hex64(storage[0])], [L('当前位', 'Selected bit'), step + ' → ' + addresses[step]],
        ...detailRows[Number(mode)]]
    };
  }

  function refresh() {
    const view = describe();
    summary = state.preset === tensorID ? 'π · 8 × 64 → ' + binary(state.step, 3) + '₂' :
      state.preset === registerID ? 'b' + view.rows[1][1] :
        state.preset === zeckID ? 'p = ' + [2, 3, 5, 7][state.step] + ' · ' + zeck.fields[state.step] :
          state.preset === machineID ? 't = ' + state.step :
            state.mode === 'moat' ? view.sub : view.rows[0][1];
    inspect(null);
    $('stageTitle').textContent = view.title;
    $('stageSub').textContent = state.lens === 'num' ? view.sub : view.model;
    $('lensReadout').textContent = state.lens === 'num' ? 'NUM' : 'MODEL';
    $('legend').replaceChildren(...view.legend.map(([role, text]) => {
      const item = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.className = 'sw box ' + role;
      item.append(swatch, text);
      return item;
    }));
    const focus = { [tensorID]: 3, [machineID]: 1, [zeckID]: 2, [proofID]: state.mode === 'parity' ? 2 : 0, [registerID]: 1 };
    $('readouts').replaceChildren(...view.rows.map(([label, value], i) => {
      const row = document.createElement('div');
      const name = document.createElement('dt');
      const number = document.createElement('dd');
      name.textContent = label;
      row.className = i === focus[state.preset] ? 'key' : ['c', 'm', 'v'][i] || 'wide';
      if (i === focus[state.preset]) {
        const lead = document.createElement('b');
        lead.textContent = value;
        number.append(lead);
      } else {
        number.textContent = value;
      }
      row.append(name, number);
      return row;
    }));
    for (const [preset, group] of Object.entries(modeGroups)) {
      group.hidden = preset !== state.preset;
      group.querySelectorAll('[data-mode]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.mode === state.mode && !group.hidden));
      });
    }
    $('lenses').querySelectorAll('[data-lens]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lens === state.lens));
    });
    handle.setAttribute('aria-valuemax', String(limits()));
    handle.setAttribute('aria-valuenow', String(state.step));
    visual.refresh();
  }

  function setStep(step) {
    if (!Number.isFinite(step)) return;
    clock.pause();
    clock.set(Math.max(0, Math.min(limits(), Math.round(step))));
  }

  // Playback time can be fractional. Step from the integer shown on the rail and handle.
  kit.keys({
    ' ': clock.toggle, ArrowLeft: () => setStep(state.step - 1), ArrowRight: () => setStep(state.step + 1),
    Home: () => setStep(0), End: () => setStep(limits())
  });

  // The projected sites also serve the flat diagrams once the GPU is parked.
  let tap;
  function inspect(event) {
    let item;
    if (event && !TRV.still && !event.target.closest('button, select')) {
      const box = $('cv').getBoundingClientRect();
      let closest = Infinity, front = -Infinity;
      for (const site of sites.values()) {
        const distance = Math.hypot(event.clientX - box.left - site.x, event.clientY - box.top - site.y);
        // Orthographic ray through the pointer. The near surface of an opaque
        // bead outranks any center-only proximity and any enlarged tap target.
        if (distance <= site.beadRadius) {
          const depth = site.depth + Math.sqrt(site.beadRadius ** 2 - distance ** 2);
          if (depth > front) {
            front = depth;
            item = site;
          }
        } else if (front === -Infinity && distance <= site.radius && distance < closest) {
          closest = distance;
          item = site;
        }
      }
      if (state.preset === tensorID) {
        const hit = visual.hit(event);
        if (hit) {
          const word = slices[Number(hit.id.split('-')[1])][Math.floor(hit.face / 16)];
          item = { text: binary(word, 12) + '₂ → ' + binary(macro(word), 3) + '₂' };
        }
      }
    }
    const value = item?.text ?? summary;
    if ($('probe').textContent !== value) $('probe').textContent = value;
    stage.classList.toggle('inspecting', Boolean(item));
    return item;
  }
  stage.addEventListener('pointerdown', (event) => {
    tap = event.isPrimary && event.button === 0 && !event.target.closest('button, select') ?
      [event.pointerId, event.clientX, event.clientY] : null;
    inspect(null);
  });
  stage.addEventListener('pointermove', (event) => {
    if (tap && Math.hypot(event.clientX - tap[1], event.clientY - tap[2]) > 5) tap = null;
    if (!event.buttons && event.pointerType !== 'touch') inspect(event);
  });
  stage.addEventListener('pointerleave', (event) => { if (event.pointerType !== 'touch') inspect(null); });
  stage.addEventListener('pointercancel', () => { tap = null; });
  stage.addEventListener('pointerup', (event) => {
    if (tap?.[0] !== event.pointerId) return;
    tap = null;
    const item = inspect(event);
    if (item?.step != null) setStep(item.step);
  });

  let drag = null;
  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || drag) return;
    drag = { id: event.pointerId, x: event.clientX, step: state.step, moved: false };
    handle.setPointerCapture(event.pointerId);
    clock.pause();
  });
  handle.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;
    const delta = event.clientX - drag.x;
    if (Math.abs(delta) > 3) drag.moved = true;
    if (drag.moved) setStep(drag.step + delta / 112 * Math.max(7, limits()));
  });
  handle.addEventListener('pointerup', (event) => {
    if (drag?.id === event.pointerId && !drag.moved) setStep((state.step + 1) % (limits() + 1));
  });
  handle.addEventListener('lostpointercapture', () => { drag = null; });
  handle.addEventListener('keydown', (event) => {
    const next = {
      ArrowLeft: state.step - 1, ArrowDown: state.step - 1, ArrowRight: state.step + 1,
      ArrowUp: state.step + 1, Home: 0, End: limits(),
      Enter: (state.step + 1) % (limits() + 1), ' ': (state.step + 1) % (limits() + 1)
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    setStep(next);
  });

  $('rew').addEventListener('click', () => setStep(0));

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

  TRV.onLang(refresh);
  TRV.hudFit();
  if (TRV.still) stage.classList.add('still');

  const audit = () => ({
    tensor: tensorAudit(), machine: machineAudit(), zeck: zeckAudit(), parity: parityAudit(), matrix: matrixAudit(),
    moat: moatAudit(), register: registerAudit()
  });
  const setPreset = (id) => { if (PRESETS.includes(id)) cards.pick(id); };
  window.__VIZ_API__ = Object.freeze({
    presets: PRESETS, audit, tensorAudit, machineAudit, zeckAudit, parityAudit, matrixAudit, moatAudit, registerAudit,
    getState: () => ({ ...state, t: clock.t, playing: clock.playing, lang: TRV.lang(), word: hex64(storage[0]),
      registerView: state.preset === registerID ? layouts[state.mode] : null }),
    geometry: () => structuredClone({ progress, sites: [...sites.values()], nodes, links, slices: state.preset === tensorID ? slices : [] }),
    setPreset, setStep, setMode, setLens, setLang: TRV.setLang,
    renderNow: () => { visual.refresh(); paint.now(); }
  });
  const initial = cards.initial(tensorID);
  setPreset(initial);
  window.TRV_THUMB = () => {
    setPreset(initial);
    setStep(cards.still(initial));
    paint.now();
  };
}

if (typeof window !== 'undefined') mount();
