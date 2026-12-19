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

const faces = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];

function box(meshes, role, [x, y, z], [a, b, c]) {
  const mesh = meshes[role] ??= { vertices: [], faces: [] };
  const offset = mesh.vertices.length;
  mesh.vertices.push(
    [x-a, y-b, z-c], [x+a, y-b, z-c], [x+a, y+b, z-c], [x-a, y+b, z-c],
    [x-a, y-b, z+c], [x+a, y-b, z+c], [x+a, y+b, z+c], [x-a, y+b, z+c]
  );
  for (const face of faces) mesh.faces.push(face.map((i) => i + offset));
}

const primerColors = ['cyan', 'violet', 'magenta', 'ink'];

function drawTensor(meshes, selected) {
  for (const i of range(8)) {
    const point = [
      -1.10 + 0.71 * (bit(i, 0) - 0.5), 0.71 * (bit(i, 1) - 0.5), 0.71 * (bit(i, 2) - 0.5)
    ];
    box(meshes, i === selected ? 'amber' : 'violet', point, [0.31, 0.31, 0.31]);
  }
  // Eight planes of 8 × 8 cells expand the selected fiber's three residual axes.
  for (const i of range(512)) {
    const point = [1.03 + 0.22 * ((i & 7) - 3.5), 0.22 * (((i >> 3) & 7) - 3.5), 0.24 * ((i >> 6) - 3.5)];
    box(meshes, 'cyan', point, [0.098, 0.098, 0.104]);
  }
}

function drawMachine(meshes, mode, step, audit) {
  const adding = mode === 'add';
  const lanes = adding ? [audit.addition.states[0], audit.addition.states[step]]
    : audit[mode].map(({ states }) => states[step]);
  lanes.forEach((state, lane) => {
    const z = 0.34 - 1.48 * lane;
    box(meshes, 'dim', [0, 0.14, z - 0.18], [1.99, 0.42, 0.145]);
    state.forEach((exponent, i) => {
      const x = (i - (state.length - 1) / 2) * (state.length === 3 ? 1.23 : 0.96);
      const height = adding ? 0.106 : 0.255;
      box(meshes, primerColors[i], [x, -0.02, z], [0.40, 0.40, 0.065]);
      for (const unit of range(exponent)) {
        box(meshes, primerColors[i], [x, -0.02, z + 0.068 + (unit + 0.43) * height], [0.35, 0.34, height * 0.43]);
      }
    });
  });
}

function drawZeck(meshes, step, audit) {
  audit.fields.forEach((field, row) => {
    const z = 0.87 - row * 0.58;
    box(meshes, 'dim', [0, 0.19, z], [1.89, 0.17, 0.25]);
    [...field].forEach((digit, column) => {
      const last = column === field.length - 1;
      const role = last ? (row === step ? 'amber' : 'magenta') : digit === '1' ? 'cyan' : 'violet';
      const depth = digit === '1' ? 0.27 : 0.15;
      box(meshes, role, [(column - 1.5) * 0.90, -depth, z], [0.41, depth, 0.22]);
    });
  });
}

function drawProof(meshes, mode, step, parity, matrix, moat) {
  if (mode === 'row') {
    const entries = (step ? matrix.U : matrix.A).flat();
    entries.forEach((value, i) => {
      box(meshes, i < 2 ? 'cyan' : 'violet', [(i % 2 - 0.5) * 1.51, 0.11, (0.5 - (i >> 1)) * 1.02],
        [0.72, 0.30 + Math.abs(value) * 0.075, 0.47]);
    });
    return;
  }
  const candidates = [moat.trap, ...moat.neighbors, moat.roots[0]];
  for (const i of range(64)) {
    const x = ((i % 8) - 3.5) * 0.43;
    const z = (3.5 - (i >> 3)) * 0.34;
    if (mode === 'moat') {
      const depth = (moat.scores[i] - 23) * 0.051;
      const role = i === candidates[step] ? 'amber' : moat.roots.includes(i) ? 'cyan' : moat.neighbors.includes(i) ? 'magenta' : 'violet';
      box(meshes, role, [x, -depth, z], [0.196, depth + 0.05, 0.154]);
    } else {
      const { even } = parity.words[i];
      const depth = even ? 0.25 : 0.115;
      box(meshes, i === step ? 'amber' : even ? 'cyan' : 'violet', [x, -depth, z], [0.196, depth, 0.154]);
    }
  }
}

function drawRegister(meshes, word, view, step, fields) {
  const fieldEnds = fields.map((_, i) => fields.slice(0, i + 1).join('').length - 1);
  for (const i of range(64)) {
    const set = Boolean((word >> BigInt(i)) & 1n);
    const row = i >> 3;
    let role = set ? 'cyan' : 'dim';
    if (view === 1 && i % 9 === 0) role = 'magenta';
    if (view === 2 && i <= fieldEnds.at(-1)) {
      role = fieldEnds.includes(i) ? 'magenta' : set ? 'cyan' : 'violet';
    }
    if (view === 3) {
      role = i >= 60 ? 'magenta' : Math.floor(i / 12) % 2 === 0 ? 'cyan' : 'violet';
    }
    if (i === step) role = 'amber';
    const depth = set ? 0.25 : 0.095;
    box(meshes, role, [((i % 8) - 3.5) * 0.43, -depth, (3.5 - row) * 0.34], [0.197, depth, 0.154]);
  }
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
  const [tensorID, machineID, zeckID, proofID, registerID] = PRESETS;
  const storage = new BigUint64Array([SAMPLE_WORD]);
  const views = registerViews(storage);
  const state = { preset: tensorID, mode: 'coprime', step: 0, lens: 'num' };
  const notes = {
    [tensorID]: ['选择一个母态，展开它的八层微态。每层有 64 个微态。', 'Pick a macrostate and unfold its fiber into eight layers of 64 microstates each.'],
    [machineID]: ['逐步比较两种规则顺序，或运行九步指数加法。', 'Compare the two rule orders step by step, or run the nine-step exponent addition.'],
    [zeckID]: ['沿四个素数域移动，观察移位后的斐波那契载荷和终止位。', 'Walk the four prime fields to see their shifted Fibonacci payloads and terminators.'],
    [proofID]: ['逐个检查奇偶见证、行消元，或翻转陷阱的六个相邻位。', 'Inspect parity witnesses, take a row remainder, or flip each of the trap’s six bits.'],
    [registerID]: ['切换解读方式，定位同一 64 位字中的任意一位。', 'Switch the interpretation and locate any bit in the same 64-bit word.']
  };
  const home = { yaw: -0.27, pitch: 0.25, zoom: 1 };
  const visual = kit.solid(stage, {
    canvas: $('cv'), ...home, cx: 0.5, cy: 0.53, radius: 0.32, wheel: false, onChange: () => paint()
  });
  const paint = kit.painter(() => {
    const meshes = {};
    const { preset, mode, step } = state;
    if (preset === tensorID) drawTensor(meshes, step);
    if (preset === machineID) drawMachine(meshes, mode, step, machine);
    if (preset === zeckID) drawZeck(meshes, step, zeck);
    if (preset === proofID) drawProof(meshes, mode, step, parity, matrix, moat);
    if (preset === registerID) drawRegister(meshes, storage[0], Number(mode), step, zeck.fields);

    visual.begin();
    // Expand the layout along the plate axes in particularly wide or tall figures.
    // Base the scale on the viewport so it stays fixed while the reader orbits.
    const { W, H } = visual;
    const unit = Math.min(W * 0.215, H * 0.255);
    const fit = unit / (Math.min(W, H) * 0.32);
    const across = Math.max(1, Math.min(0.86 * W / (4.10 * unit), W / H / 1.35));
    const up = Math.max(1, Math.min(0.67 * H / (2.85 * unit), H / W / 1.45));
    const place = ([x, y, z]) => [x * fit * across, y * fit, (z + (preset === machineID ? 0.06 : 0)) * fit * up];
    for (const [role, mesh] of Object.entries(meshes)) {
      mesh.vertices = mesh.vertices.map(place);
      visual.poly(role, mesh, { color: TRV.palette[role], edges: false });
    }
    if (preset === proofID && mode === 'row') {
      (step ? matrix.U : matrix.A).flat().forEach((value, i) => {
        const p = [(i % 2 - 0.5) * 1.51, -0.22 - Math.abs(value) * 0.075, (0.5 - (i >> 1)) * 1.02];
        visual.tag('entry-' + i, place(p), String(value), 'raw backed');
      });
    }
    visual.end();
  }, [stage]);

  const limits = () => {
    if (state.preset === tensorID) return 7;
    if (state.preset === machineID) return state.mode === 'add' ? 9 : 2;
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
    range: $('time'), play: $('play'), label: $('tau'), max: 7, step: 1, rangeStep: 1, rate: 3,
    format: (t, max) => Math.round(t) + ' / ' + max,
    onChange(t) {
      const step = Math.round(t);
      if (step !== state.step) {
        state.step = step;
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
    presets: Object.fromEntries(PRESETS.map((id) => [id, { still: id === machineID ? 2 : id === proofID ? 42 : 0 }])),
    notes, noteEl: $('presetNote'), tour: $('tour'),
    onPick(preset) {
      state.preset = preset;
      state.mode = { [machineID]: 'coprime', [proofID]: 'parity', [registerID]: '0' }[preset] ?? '';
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
      refresh();
    } else {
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
      const a = tuple(lanes[0].states[step]);
      const b = lanes[1] && tuple(lanes[1].states[step]);
      const operator = a === b ? ' = ' : ' ≠ ';
      const traceRows = lanes.map(({ steps, states }) => {
        const rule = steps[step - 1];
        const order = steps.map(({ rule }) => rule).join(' → ');
        const effect = rule && (rule.fired ? rule.ratio : rule.ratio + ' · ' + L('未启用', 'Disabled'));
        return [mode === 'add' ? L('当前状态', 'Current state') : order, tuple(states[step]) + (effect ? ' · ' + effect : '')];
      });
      return {
        title: mode === 'add' ? L('指数加法', 'Exponent addition') : mode === 'coprime' ? L('互素规则', 'Coprime rules') : L('共享素数 5', 'Shared prime 5'),
        sub: b ? a + operator + b : tuple(machine.addition.states[0]) + ' → ' + a,
        model: L('每列的堆叠高度表示素数指数。', 'Each stack height represents a prime exponent.'),
        legend: [['cy', 'p = 2'], ['vi', 'p = 3'], ['mg', 'p = 5'], ...(b ? [['ik', 'p = 7']] : [])],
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
        model: L('矩阵单元的深度随值的绝对值变化。', 'Matrix tiles deepen with the absolute value.'),
        legend: [['cy', 'R₁'], ['vi', 'R₂']],
        rows: [[L('当前矩阵', 'Current matrix'), step ? 'U = [[1, 2], [0, −2]]' : 'A = [[1, 2], [3, 4]]'],
          [L('行消元', 'Row remainder'), 'R₂ ← R₂ − ' + matrix.multiplier + 'R₁'],
          ['det(A), det(U)', tuple(matrix.det)], ['perm(A), perm(U)', tuple(matrix.perm)]]
      };
    }
    if (preset === proofID && mode === 'moat') {
      const word = [moat.trap, ...moat.neighbors, moat.roots[0]][step];
      return {
        title: L('32 子句局部陷阱', 'The 32-clause moat'), sub: 'w = ' + word + ' · ' + moat.scores[word] + ' / 32',
        model: L('单元越深，满足的子句越多。', 'Deeper cells satisfy more clauses.'),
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

    const view = views[Number(mode)], result = readRegister(view);
    const details = [
      L('8×8 位板，行列对应母态和微态。', 'An 8×8 bitboard indexed by macrostate and microstate.'),
      L('洋红标出 8 个对角位。', 'Magenta marks the eight diagonal positions.'),
      L('洋红标出各个斐波那契字段的终止位。', 'Magenta marks each Fibonacci field terminator.'),
      L('五组 12 位环和一个 4 位头。', 'Five 12-bit rings and a four-bit header.')
    ];
    const detailRows = [
      [[L('转置', 'Transpose'), result.transpose], [L('翻转微观 x 位', 'Flip micro x'), result.flip]],
      [[L('对角掩码', 'Diagonal mask'), result.mask], [L('对角 / 其余', 'Diagonal / other'), result.diagonal + ' / ' + result.offDiagonal]],
      [[L('有效位流', 'Active bit stream'), result.stream], [L('指数', 'Exponents'), result.exponents && tuple(result.exponents)]],
      [[L('环与头', 'Rings and header'), result.rings && tuple(result.rings) + ' / ' + result.header],
        [L('首环母态', 'First ring macrostate'), result.macro]]
    ];
    return {
      title: view.type, sub: hex64(view.word), model: details[Number(mode)],
      legend: [['cy', L('置位或有效字段', 'Set bits or active fields')], ['mg', L('视图边界', 'View boundaries')]],
      rows: [['u64', hex64(view.word)], [L('当前位', 'Selected bit'), step + ' → ' + ((view.word >> BigInt(step)) & 1n)],
        ...detailRows[Number(mode)]]
    };
  }

  function refresh() {
    const view = describe();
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
    $('readouts').replaceChildren(...view.rows.map(([label, value]) => {
      const row = document.createElement('div');
      const name = document.createElement('dt');
      const number = document.createElement('dd');
      name.textContent = label;
      number.textContent = value;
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
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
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
      registerView: state.preset === registerID ? VIEWS[Number(state.mode)] : null }),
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
