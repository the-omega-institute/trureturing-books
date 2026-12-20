const CFG = 'cfg-spatial-lift';
const POSIT = 'posit-carry-save';
const MATRIX = 'superop-squaring';
const VERIFY = 'translation-verifier';
const DISPATCH = 'nc-pcomplete-dispatch';

const presets = {
  [CFG]: {
    pass: '1–2', title: ['循环与 if/else 的空间提升', 'Lift loops and if/else into space'],
    note: ['逐格分支与整块位运算从同一个初始位板出发。', 'Start both the cell-by-cell loop and the tile-wide circuit from the same field.'],
    still: 128
  },
  [POSIT]: {
    pass: '3', title: ['Posit[X] 三转二进位暂存', 'Posit[X] 3-to-2 carry-save folding'],
    note: ['比较逐列传播与并行生成 R 和 Q 的电路，再按字长合并。', 'Compare ripple carry with the circuit that forms R and Q in parallel, then merges them modulo the word size.'],
    still: 36
  },
  [MATRIX]: {
    pass: '2', title: ['单 u64 布尔超算子平方', 'Boolean superoperator squaring in one u64'],
    note: ['改变 T，比较转移矩阵的幂与逐步执行的八个终点。', 'Change T and compare all eight destinations from the matrix power and the serial loop.'],
    still: 'end'
  },
  [VERIFY]: {
    pass: '4', title: ['有界翻译验证', 'Bounded translation validation'],
    note: ['移除一个边界掩码，沿 SSA 图检查寄存器。红色体素显示当前轮输出异或的置位。', 'Remove a boundary mask and inspect registers along the SSA graph. Crimson voxels show set bits in the current round’s output XOR.'],
    still: 'end'
  },
  [DISPATCH]: {
    title: ['混合内核派发', 'Hybrid kernel dispatch'],
    note: ['切换内核，比较模型的串行步数与派发后的依赖深度。', 'Switch kernels to compare serial step counts with the modelled dependency depth after dispatch.'],
    still: 'end'
  }
};
const presetIds = Object.keys(presets);
const indices = Array.from({ length: 64 }, (_, i) => i);
const states = indices.slice(0, 8);
const bit = (i) => 1n << BigInt(i);
const u64 = (value) => BigInt.asUintN(64, value);
const hex = (value) => '0x' + value.toString(16).toUpperCase().padStart(16, '0');
const has = (word, i) => (word & bit(i)) !== 0n;
const coordinates = (i) => [i & 3, (i >> 2) & 3, i >> 4];
const index = (x, y, z) => x + 4 * y + 16 * z;
const formatVector = (items) => '[' + items.join(',') + ']';
const bodyMask = 0x33FF33FFFFFFFFFFn;
const windowMask = u64(~bodyMask);
const negXWall = 0x7777777777777777n;
const posXWall = 0xEEEEEEEEEEEEEEEEn;
const negYWall = 0x0FFF0FFF0FFF0FFFn;
const posYWall = 0xFFF0FFF0FFF0FFF0n;
const negZWall = 0x0000FFFFFFFFFFFFn;
// Offsets name the source neighbor, so posZ propagates bits toward −Z.
const guardedShifts = {
  negX: '(w & ' + hex(negXWall) + ') << 1',
  posX: '(w & ' + hex(posXWall) + ') >> 1',
  negY: '(w & ' + hex(negYWall) + ') << 4',
  posY: '(w & ' + hex(posYWall) + ') >> 4',
  negZ: '(w & ' + hex(negZWall) + ') << 16',
  posZ: 'w >> 16'
};
const eagerSafe = [
  '仅当两分支在每一槽位上均能安全先求值时才使用 MUX64，否则保留逐槽位防护。',
  'Use MUX64 only when both arms are safe to evaluate eagerly on every lane. Otherwise, preserve per-lane guards.'
];
const seedWords = [1n, 0x0123456789ABCDEFn, 0xAAAAAAAAAAAAAAAAn, 0xCC00CC0000200001n];
const samples = [
  [42n, 2730n, 65n],
  Array(3).fill(0xFFFFFFFFFFFFFFFFn),
  [0x123456789ABCDEF0n, 0xFEDCBA9876543210n, 0x0F0F0F0F0F0F0F0Fn]
];
const serialTicks = 3;
const cells = indices.length;
const serialSteps = serialTicks * cells;
const INPUT = 'in';

// Each stencil reads its own cell and the same four neighbors from the previous snapshot.
// The X labels name the source offset, so negX moves source bits toward increasing x.
const ssa = [
  ...['negX', 'posX', 'negY', 'negZ'].map((offset) => ({
    op: 'SHIFT_WALL', args: [INPUT], expression: offset + ': ' + guardedShifts[offset].replace('w', INPUT)
  })),
  { op: 'OR64', args: [0, 1], expression: 'r0 | r1' },
  { op: 'OR64', args: [2, 3], expression: 'r2 | r3' },
  { op: 'OR64', args: [4, 5], expression: 'r4 | r5' },
  { op: 'XOR64', args: [INPUT, 6], expression: 'in ^ r6' },
  { op: 'OR64', args: [INPUT, 6], expression: 'in | r6' },
  { op: 'MUX64', args: [7, 8], expression: 'r8 ^ (M & (r7 ^ r8))' }
];

function expandedInstructionCount(i) {
  if (i === INPUT) return 0;
  return 1 + ssa[i].args.reduce((total, input) => total + expandedInstructionCount(input), 0);
}
const unsharedInstructions = expandedInstructionCount(ssa.length - 1);

function serialCell(word, i) {
  const [x, y, z] = coordinates(i);
  const adjacent = (x > 0 && has(word, index(x - 1, y, z))) ||
    (x < 3 && has(word, index(x + 1, y, z))) ||
    (y > 0 && has(word, index(x, y - 1, z))) ||
    (z > 0 && has(word, index(x, y, z - 1)));
  if (has(bodyMask, i)) return has(word, i) !== adjacent;
  return has(word, i) || adjacent;
}

function runSerial(seed) {
  const steps = [0n];
  const ticks = [seed];
  for (let tick = 0; tick < serialTicks; tick++) {
    const input = ticks[tick];
    let output = 0n;
    for (const i of indices) {
      if (serialCell(input, i)) output |= bit(i);
      steps.push(output);
    }
    ticks.push(output);
  }
  return { ticks, steps };
}

function runSSA(input, injectBug) {
  const r = [];
  r[0] = u64((injectBug ? input : input & negXWall) << 1n);
  r[1] = (input & posXWall) >> 1n;
  r[2] = (input & negYWall) << 4n;
  r[3] = (input & negZWall) << 16n;
  r[4] = r[0] | r[1];
  r[5] = r[2] | r[3];
  r[6] = r[4] | r[5];
  r[7] = input ^ r[6];
  r[8] = input | r[6];
  r[9] = r[8] ^ (bodyMask & (r[7] ^ r[8]));
  return r;
}

function compare(seed, injectBug) {
  const serial = runSerial(seed);
  const registers = [];
  const tile = [seed];
  for (let tick = 0; tick < serialTicks; tick++) {
    const r = runSSA(tile[tick], injectBug);
    registers.push(r);
    tile.push(r[9]);
  }
  const differences = serial.ticks.map((word, tick) => word ^ tile[tick]);
  return { serial, tile, registers, differences, diff: differences[serialTicks] };
}

function carrySave([a, b, c]) {
  const r = a ^ b ^ c;
  const q = u64(((a & b) | (b & c) | (a & c)) << 1n);
  let serial = 0n;
  let carry = 0;
  const carries = [carry];
  for (const i of indices) {
    const column = Number(has(a, i)) + Number(has(b, i)) + Number(has(c, i)) + carry;
    if (column % 2) serial |= bit(i);
    carry = Math.floor(column / 2);
    carries.push(carry);
  }
  return { r, q, serial, carries, folded: u64(r + q), direct: u64(a + b + c) };
}

const transitions = [3, 6, 1, 5, 2, 7, 4, 5];
const identity = 0x8040201008040201n;
const lambda = transitions.reduce((board, to, from) => board | bit(8 * from + to), 0n);
const row = (board, from) => (board >> BigInt(8 * from)) & 0xFFn;

function booleanProduct(left, right) {
  let board = 0n;
  for (const from of states) {
    let result = 0n;
    const leftRow = row(left, from);
    for (const mid of states) {
      if (has(leftRow, mid)) result |= row(right, mid);
    }
    board |= result << BigInt(8 * from);
  }
  return board;
}

function matrixPower(horizon) {
  let power = lambda;
  let result = identity;
  const rounds = [];
  let squarings = 0;
  const selectedPowers = [];
  for (let exponent = horizon; exponent > 0; exponent >>= 1) {
    const used = Boolean(exponent & 1);
    if (used) {
      result = selectedPowers.length === 0 ? power : booleanProduct(power, result);
      selectedPowers.unshift(2 ** squarings);
    }
    rounds.push({ power, result, used, squarings });
    if (exponent > 1) {
      power = booleanProduct(power, power);
      squarings++;
    }
  }
  const baked = states.map((from) => states.find((to) => has(result, 8 * from + to)));
  const serial = states.map((from) => {
    let current = from;
    for (let step = 0; step < horizon; step++) current = transitions[current];
    return current;
  });
  return { rounds, squarings, selectedPowers, baked, serial, matches: baked.filter((to, from) => to === serial[from]).length };
}

const kernels = [
  { name: ['三维模板循环', '3D Stencil Loop'], route: 'AOT', complexity: 'O(1)', units: 'T',
    serial: (n) => cells * n, depth: (n) => n,
    note: ['每个模板步依赖前一步。每拍并行处理 64 个格点。', 'Each stencil tick depends on the previous one. All 64 cells run in parallel within a tick.'] },
  { name: ['if/else 数据分支', 'if/else Data Branch'], route: 'AOT', complexity: 'O(1)', units: 'lanes',
    serial: (n) => n, depth: () => 1,
    note: eagerSafe },
  { name: ['k 操作数求和', 'k-Operand Sum'], route: 'AOT', complexity: 'O(log k)', units: 'k',
    serial: (n) => n - 1, depth: (n) => {
      let layers = 0;
      while (n > 2) {
        n -= Math.floor(n / 3);
        layers++;
      }
      return layers + (n === 2 ? 1 : 0);
    },
    note: ['每层把互不重叠的三元组压成两行，最后做一次 u64 加法。', 'Each layer compresses disjoint triples into pairs. One u64 addition finishes the reduction.'] },
  { name: ['有限状态循环', 'Finite-State Loop'], route: 'AOT', complexity: 'O(log T)', units: 'T',
    serial: (n) => n, depth: (n) => {
      const runs = matrixPower(n);
      // Powers form a chain; set exponent bits also depend on the prior accumulator.
      let accumulatorDepth;
      for (const round of runs.rounds) {
        if (!round.used) continue;
        accumulatorDepth = accumulatorDepth === undefined
          ? round.squarings : Math.max(accumulatorDepth, round.squarings) + 1;
      }
      return accumulatorDepth;
    },
    note: ['平方生成转移幂，累加器合并二进制指数中选中的项。要求至多八个状态，且转移保持在集合内。', 'Squaring supplies transition powers. The accumulator composes the terms selected by the exponent bits. This requires a closed set of at most 8 states.'] },
  { name: ['动态指针链', 'Dynamic pointer chain'], route: 'host', complexity: 'D = T', units: 'T',
    serial: (n) => n, depth: (n) => n,
    note: ['直接遍历指针链时，每次读取依赖前一次给出的地址。缺少经过验证且划算的变换时走宿主路径。系统 I/O 也由宿主处理。', 'Each load depends on the preceding address. Direct traversal stays on the host when there is no verified, profitable transformation. The host also handles OS I/O.'] }
];

const registerPositions = [
  [-2.7, 0.05, 2.7], [-0.9, 0.05, 2.7], [0.9, 0.05, 2.7], [2.7, 0.05, 2.7],
  [-1.8, 0.05, 1.52], [1.8, 0.05, 1.52], [0, 0.05, 0.35],
  [-1.4, 0.05, -0.82], [1.4, 0.05, -0.82], [0, 0.05, -2.05]
];
const registerInput = [0, 0.05, 3.75];

function dispatchPlan(kernel, work) {
  const spec = kernels[kernel];
  const serial = spec.serial(work);
  const depth = spec.depth(work);
  const unitsPerTile = Math.max(1, Math.ceil(Math.max(serial, depth) / cells));
  return { ...spec, serial, depth, stripped: serial - depth, unitsPerTile };
}

const cubeCorners = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
];
const cubeFaces = [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
const add = (a, b) => a.map((value, axis) => value + b[axis]);
const sub = (a, b) => a.map((value, axis) => value - b[axis]);
const scale = (a, factor) => a.map((value) => value * factor);
const midpoint = (a, b) => scale(add(a, b), 0.5);

function geometry() {
  const batches = new Map();
  function prism(role, center, axes) {
    if (!batches.has(role)) batches.set(role, { vertices: [], faces: [] });
    const batch = batches.get(role);
    const offset = batch.vertices.length;
    for (const corner of cubeCorners) {
      batch.vertices.push(axes.reduce((p, axis, i) => add(p, scale(axis, corner[i])), center));
    }
    for (const face of cubeFaces) batch.faces.push(face.map((i) => i + offset));
  }
  function box(role, center, [width, depth, height]) {
    prism(role, center, [[width / 2, 0, 0], [0, depth / 2, 0], [0, 0, height / 2]]);
  }
  function link(role, from, to, width = 0.12) {
    const delta = sub(to, from);
    const length = Math.hypot(...delta);
    if (!length) return;
    const lateral = Math.abs(delta[1]) < length * 0.9 ? [delta[2], 0, -delta[0]] : [0, -delta[2], delta[1]];
    const across = scale(lateral, width / (2 * Math.hypot(...lateral)));
    const cross = [
      delta[1] * across[2] - delta[2] * across[1],
      delta[2] * across[0] - delta[0] * across[2],
      delta[0] * across[1] - delta[1] * across[0]
    ];
    prism(role, midpoint(from, to), [scale(delta, 0.5), across, scale(cross, 1 / length)]);
  }
  return { batches, box, link };
}

function base(g, width, depth, height = 0) {
  g.box('base', [0, 0, height - 0.11], [width, depth, 0.22]);
  for (const x of [-1, 1]) {
    for (const y of [-1, 1]) {
      g.box('edge', [x * (width / 2 - 0.24), y * (depth / 2 - 0.24), height + 0.01], [0.33, 0.33, 0.12]);
    }
  }
}

function serialGeometry(g, word, cursor) {
  base(g, 6.85, 6.85);
  const positions = indices.map((i) => {
    const row = i >> 3;
    const col = row % 2 ? 7 - (i & 7) : i & 7;
    return [(col - 3.5) * 0.77, (row - 3.5) * 0.77, 0.08];
  });
  for (const i of indices) {
    const p = positions[i];
    if (i > 0) g.link('edge', positions[i - 1], p, 0.13);
    const height = i === cursor ? 0.65 : has(word, i) ? 0.27 : 0.13;
    const role = i === cursor ? 'gold' : has(word, i) ? 'cyan' : 'idle';
    g.box(role, [p[0], p[1], height / 2 + 0.1], [0.61, 0.61, height]);
  }
  const fork = [0, 2.9, 1.2];
  const root = [0, 2.9, 2];
  const left = [-1.75, 2.9, 0.85];
  const right = [1.75, 2.9, 0.85];
  const xor = has(bodyMask, cursor);
  g.link('edge', [0, 2.9, 0.15], root, 0.2);
  g.box('violet', root, [1.25, 0.7, 0.45]);
  g.link(xor ? 'gold' : 'idle', fork, left, 0.17);
  g.link(xor ? 'idle' : 'gold', fork, right, 0.17);
  g.box(xor ? 'gold' : 'cyan', left, [1.24, 0.69, 0.34]);
  g.box(xor ? 'violet' : 'gold', right, [1.24, 0.69, 0.34]);
}

function tileGeometry(g, word, tick) {
  base(g, 5.4, 5.4);
  for (const i of indices) {
    const [x, y, z] = coordinates(i);
    const p = [(x - 1.5) * 1.05, (y - 1.5) * 1.05, 0.52 + z * 1.05];
    const active = has(word, i);
    const role = has(windowMask, i) ? 'gold' : active ? 'violet' : 'cyan';
    const size = active ? 0.94 : 0.81;
    g.box(role, p, [size, size, size]);
    if (active) g.box('white', add(p, [0, 0, size * 0.5]), [0.27, 0.27, 0.055]);
  }
  for (let i = 0; i < serialTicks; i++) {
    g.box(i < tick ? 'violet' : 'idle', [(i - 1) * 1.28, -2.28, 0.17], [0.89, 0.33, 0.28]);
  }
}

function rippleGeometry(g, calc, operands, column) {
  base(g, 7.15, 7.15);
  let previous;
  for (const i of indices) {
    const row = i >> 3;
    const x = ((row % 2 ? 7 - (i & 7) : i & 7) - 3.5) * 0.81;
    const y = (row - 3.5) * 0.81;
    const height = 0.19 + 0.18 * calc.carries[i + 1] + (has(calc.serial, i) ? 0.11 : 0);
    const active = i < column;
    const p = [x, y, height * 0.5];
    if (previous) g.link(active ? 'gold' : 'edge', previous, p, active ? 0.18 : 0.10);
    g.box(i === column - 1 ? 'white' : active ? 'gold' : 'idle', p, [0.63, 0.63, height]);
    for (const [j, operand] of operands.entries()) {
      if (has(operand, i)) g.box('cyan', [x + (j - 1) * 0.15, y, height + 0.025], [0.09, 0.18, 0.05]);
    }
    previous = p;
  }
}

function compressorGeometry(g, calc, operands, active) {
  base(g, 7.1, 6.6);
  const source = [[-2.5, 1.7, 2.3], [0, 1.7, 2.3], [2.5, 1.7, 2.3]];
  const brick = [0, 0.35, 1.05];
  for (const [j, stack] of source.entries()) {
    g.box('violet', stack, [1.7, 1.43, 0.32]);
    for (const i of states) {
      if (has(operands[j], i)) {
        g.box('cyan', add(stack, [((i & 3) - 1.5) * 0.34, (i < 4 ? -1 : 1) * 0.25, 0.2]), [0.22, 0.24, 0.09]);
      }
    }
    g.link('violet', stack, brick, 0.23);
  }
  g.box(active ? 'gold' : 'idle', brick, [3.85, 1.52, 0.66]);
  for (const [j, word] of [calc.r, calc.q].entries()) {
    const root = [(2 * j - 1) * 1.64, -1.95, 0.18];
    const role = j ? 'violet' : 'cyan';
    g.link(active ? role : 'edge', brick, root, 0.23);
    g.box('base', root, [2.7, 2.03, 0.24]);
    for (const i of indices) {
      const p = add(root, [((i & 7) - 3.5) * 0.3, ((i >> 3) - 3.5) * 0.225, 0.19]);
      const on = active && has(word, i);
      g.box(on ? role : 'idle', p, [0.25, 0.18, on ? 0.24 : 0.12]);
    }
  }
}

function bitboardGeometry(g, frame) {
  base(g, 7.45, 7.45);
  for (const i of indices) {
    const diagonal = has(identity, i);
    const active = has(frame.power, i);
    const acc = has(frame.result, i);
    const x = ((i & 7) - 3.5) * 0.84;
    const y = ((i >> 3) - 3.5) * 0.84;
    const height = active ? 0.59 : diagonal ? 0.27 : 0.12;
    g.box(active ? 'cyan' : diagonal ? 'violet' : 'idle', [x, y, height / 2], [0.72, 0.72, height]);
    if (acc) g.box('gold', [x, y, height + 0.05], [0.37, 0.37, 0.10]);
  }
}

function ringGeometry(g, count) {
  base(g, 7.5, 7.5);
  const nodes = states.map((i) => {
    const angle = i * Math.PI / 4;
    return [2.93 * Math.cos(angle), 2.93 * Math.sin(angle), 0.62];
  });
  for (const i of states) {
    const from = nodes[i];
    const to = nodes[transitions[i]];
    const lift = [0, 0, 0.39 + (i % 3) * 0.2];
    const elbow = add(midpoint(from, to), lift);
    const role = i === count ? 'gold' : [1, 2, 4, 6].includes(i) ? 'violet' : 'cyan';
    g.link(role, from, elbow, 0.16);
    g.link(role, elbow, to, 0.16);
    const marker = add(scale(elbow, 0.29), scale(to, 0.71));
    g.box(role, marker, [0.31, 0.31, 0.23]);
    g.box(i === count ? 'gold' : 'edge', from, [0.81, 0.81, 0.67]);
    for (let j = 0; j <= i; j++) {
      g.box('white', add(from, [((j & 3) - 1.5) * 0.15, (j < 4 ? -1 : 1) * 0.17, 0.35]), [0.105, 0.11, 0.06]);
    }
  }
}

function dagGeometry(g, selected, faulty) {
  g.box('base', [0, 0.78, 0.82], [6.97, 0.29, 6.98]);
  g.box('violet', registerInput, [1.5, 0.79, 0.44]);
  for (const [i, node] of ssa.entries()) {
    const p = registerPositions[i];
    const role = i === faulty ? 'red' : i === selected ? 'gold' : i === 9 ? 'violet' : 'cyan';
    const sources = node.args.map((j) => j === INPUT ? registerInput : registerPositions[j]);
    for (const source of sources) g.link(role, source, p, 0.12);
    g.box(role, p, [i < 4 ? 1.4 : 1.74, 0.83, 0.58]);
    for (let n = 0; n <= i; n++) {
      g.box('white', add(p, [((n % 5) - 2) * 0.17, -0.43, (n < 5 ? -1 : 1) * 0.12]), [0.085, 0.055, 0.083]);
    }
  }
}

function registerGeometry(g, word, diff) {
  base(g, 7.2, 7.2);
  for (const i of indices) {
    const [x, y, z] = coordinates(i);
    const p = [(x - 1.5) * 0.76 + (z & 1 ? 1.69 : -1.69), (y - 1.5) * 0.76 + (z & 2 ? 1.69 : -1.69), 0.13];
    const differing = has(diff, i);
    const role = differing ? 'red' : has(word, i) ? 'cyan' : 'idle';
    const height = differing ? 0.95 : has(word, i) ? 0.38 : 0.19;
    g.box(role, add(p, [0, 0, height / 2]), [0.66, 0.66, height]);
    if (differing) g.box('white', add(p, [0, 0, height + 0.03]), [0.22, 0.22, 0.06]);
  }
}

function routerGeometry(g, selected, route) {
  base(g, 7.5, 7.3);
  const junction = [0, 0, 0.65];
  const aot = [-1.8, -2.18, 0.4];
  const host = [1.8, -2.18, 0.4];
  for (let i = 0; i < kernels.length; i++) {
    const p = [(i - 2) * 1.42, 2.55, 0.4];
    g.box(i === selected ? 'gold' : 'idle', p, [1.13, 1.15, 0.8]);
    g.link(i === selected ? 'gold' : 'edge', p, junction, 0.19);
  }
  g.box('violet', junction, [2.43, 1.45, 0.82]);
  g.link(route === 'AOT' ? 'cyan' : 'edge', junction, aot, 0.25);
  g.link(route === 'host' ? 'violet' : 'edge', junction, host, 0.25);
  g.box('cyan', aot, [2.38, 1.58, 0.53]);
  g.box('violet', host, [2.38, 1.58, 0.53]);
  for (const p of [aot, host]) {
    for (let j = 0; j < 6; j++) {
      g.box('white', add(p, [(j - 2.5) * 0.32, -0.42, 0.29]), [0.17, 0.4, 0.065]);
    }
  }
}

function depthGeometry(g, plan, frame) {
  base(g, 7.7, 6.7);
  const progress = frame / 64;
  const shownSerial = plan.serial / plan.unitsPerTile;
  const shownDepth = plan.depth / plan.unitsPerTile;
  const total = Math.max(1, shownSerial);
  for (const [j, n] of [shownSerial, shownDepth].entries()) {
    const z = j === 0 ? 0.18 : 0.94;
    const height = j === 0 ? 0.32 : 0.57;
    const active = j === 0 ? 'gold' : plan.route === 'AOT' ? 'cyan' : 'violet';
    const y = j === 0 ? 1.7 : -0.82;
    for (let i = 0; i < 64; i++) {
      const position = i / 64;
      const x = ((i % 16) - 7.5) * 0.42;
      const row = (i >> 4) * 0.44;
      const width = j === 0 ? 0.34 : 0.23 + 0.11 * (i + 1) / total;
      const role = i >= n ? 'base' : position < progress * n / 64 ? active : 'idle';
      g.box(role, [x, y - row, z + (j ? 0.16 * row : 0)], [width, 0.36, height]);
    }
  }
}

function drawPaired(sc, lanes, style, top, bottom, captions) {
  const { W, H, unit, cx, cy } = sc;
  const { yaw, pitch } = sc.cam;
  const right = [Math.cos(yaw), -Math.sin(yaw), 0];
  const up = [Math.sin(yaw) * Math.sin(pitch), Math.cos(yaw) * Math.sin(pitch), Math.cos(pitch)];
  const height = Math.max(80, H - top - bottom);
  const stack = W < 480 && height > W * 0.88;
  const gap = 9;
  const slotWidth = stack ? W - 12 : (W - gap) * 0.5 - 9;
  const slotHeight = stack ? (height - gap) * 0.5 : height;
  lanes.forEach((lane, id) => {
    const x = stack ? W / 2 : W * (0.25 + 0.5 * id);
    const y = stack ? top + (slotHeight + gap) * id : top;
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const { vertices } of lane.batches.values()) {
      for (const p of vertices) {
        const [px, py] = sc.p(p);
        minX = Math.min(minX, px);
        maxX = Math.max(maxX, px);
        minY = Math.min(minY, py);
        maxY = Math.max(maxY, py);
      }
    }
    const factor = Math.min(slotWidth / (maxX - minX), (slotHeight - 22) / (maxY - minY));
    const centerY = y + (slotHeight + 15) / 2;
    const shift = add(
      scale(right, (x - cx - factor * ((minX + maxX) / 2 - cx)) / unit),
      scale(up, (cy - centerY + factor * ((minY + maxY) / 2 - cy)) / unit)
    );
    for (const [role, batch] of lane.batches) {
      const vertices = batch.vertices.map((p) => add(shift, scale(p, factor)));
      sc.poly(id + '-' + role, { vertices, faces: batch.faces }, { color: style[role] });
    }
    captions[id].style.left = x + 'px';
    captions[id].style.top = y + 8 + 'px';
  });
}

function mount() {
  const { TRV } = window;
  const { L, kit } = TRV;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const root = document.documentElement;
  if (new URLSearchParams(location.search).get('tour') === '1') root.dataset.tour = '1';
  const captions = [$('laneA'), $('laneB')];
  const colorNames = {
    gold: '--amber', cyan: '--cyan', violet: '--violet', red: '--magenta',
    white: '--ink', idle: '--scene-idle', base: '--scene-base', edge: '--scene-edge'
  };
  const colors = Object.fromEntries(Object.entries(colorNames).map(([role, name]) => [role, TRV.css(name)]));
  const setText = (el, value) => {
    const text = String(value);
    if (el.textContent !== text) el.textContent = text;
  };
  const camera = { yaw: -0.45, pitch: 0.78 };
  const sc = kit.solid(stage, { ...camera, canvas: $('cv'), wheel: false, onChange: () => paint() });
  const state = { preset: CFG, seed: seedWords[0], custom: false, sample: 0, horizon: 42, bug: false, register: 9, kernel: 0, work: [3, 64, 16, 42, 64] };
  let calc;
  let displayed = -1;
  let previousFocus;
  const viewRows = new Map();
  const controlIds = {
    [CFG]: ['fieldControls'], [POSIT]: ['sumControls'], [MATRIX]: ['matrixControls'],
    [VERIFY]: ['fieldControls', 'verifyControls'], [DISPATCH]: ['dispatchControls']
  };

  const allControlIds = new Set(Object.values(controlIds).flat());
  const planes = indices.map((i) => {
    const el = document.createElement('i');
    el.dataset.bit = i;
    return el;
  });
  $('registerPlane').append(...planes);

  function options(el, names, selected) {
    el.replaceChildren(...names.map((name, i) => new Option(name, String(i))));
    el.value = String(selected);
  }

  function updateControls() {
    const { preset, seed, custom, sample, horizon, register, bug, kernel, work } = state;
    for (const id of allControlIds) $(id).hidden = !controlIds[preset].includes(id);
    const selected = custom ? seedWords.length : seedWords.indexOf(seed);
    options($('seed'), [...seedWords.map(hex), L('自定义', 'Custom')], selected);
    options($('sumSample'), [
      '(42, 2730, 65)', L('三个最大 u64', 'Three maximum u64 words'), L('混合十六进制字', 'Mixed hexadecimal words')
    ], sample);
    options($('register'), ssa.map(({ op }, i) => 'r' + i + ' · ' + op), register);
    options($('kernel'), kernels.map(({ name }) => L(...name)), kernel);
    $('injectBug').setAttribute('aria-pressed', String(bug));
    $('horizon').value = horizon;
    setText($('horizonValue'), 'T = ' + horizon);
    for (const button of $('horizonQuick').querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.horizon) === horizon));
    }
    $('workSize').value = work[kernel];
    setText($('workSizeValue'), work[kernel]);
    setText($('workLabel'), L('工作量', 'Work size') + ' · ' + (kernels[kernel].units === 'lanes' ? L('位通道数', 'lanes') : kernels[kernel].units));
  }

  const legendItems = {
    [CFG]: [['gold', '窗口 / 游标', 'Window / cursor'], ['cyan', '椅身', 'Chair body'], ['violet', '活跃位', 'Active lane']],
    [POSIT]: [['gold', '串行波', 'Ripple'], ['cyan', '异或行 R', 'Parity row R'], ['violet', '进位行 Q', 'Carry row Q']],
    [MATRIX]: [['cyan', '当前矩阵幂', 'Current power'], ['violet', '单位矩阵对角', 'Identity spine'], ['gold', '累积矩阵', 'Accumulator']],
    [VERIFY]: [['gold', '所选寄存器', 'Selected register'], ['cyan', '置位', 'Set bit'], ['red', '输出差异', 'Output mismatch']],
    [DISPATCH]: [['gold', '源程序', 'Source'], ['cyan', '空间 AOT', 'Spatial AOT'], ['violet', '宿主路径', 'Host path']]
  };

  function stageLabels() {
    const entries = legendItems[state.preset].map(([role, zh, en]) => {
      const span = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.style.backgroundColor = colors[role];
      span.append(swatch, L(zh, en));
      return span;
    });
    $('legend').replaceChildren(...entries);
    const pass = presets[state.preset].pass;
    setText($('passNumber'), pass ? L('编译阶段 ', 'Pass ') + pass : 'NC / P');
    setText($('stageTitle'), L(...presets[state.preset].title));
  }

  function drawFrame() {
    sc.begin();
    const a = geometry();
    const b = geometry();
    const frame = Math.floor(clock.t);
    const { preset, seed, sample, horizon, register, bug, kernel } = state;
    if (preset === CFG) {
      const tick = Math.floor(frame / cells);
      serialGeometry(a, calc.serial.steps[frame], Math.min(frame, serialSteps - 1) % cells);
      tileGeometry(b, calc.tile[tick], tick);
    } else if (preset === POSIT) {
      rippleGeometry(a, calc, samples[sample], frame);
      compressorGeometry(b, calc, samples[sample], frame > 0);
    } else if (preset === MATRIX) {
      const round = frame === 0 ? { power: lambda, result: identity } : calc.rounds[frame - 1];
      bitboardGeometry(a, round);
      let current = 0;
      for (let i = 0; i < Math.floor(frame * horizon / clock.max); i++) current = transitions[current];
      ringGeometry(b, current);
    } else if (preset === VERIFY) {
      const word = frame > 0 ? calc.registers[frame - 1][register] : seed;
      dagGeometry(a, register, bug ? 0 : -1);
      registerGeometry(b, word, calc.differences[frame]);
    } else {
      routerGeometry(a, kernel, calc.route);
      depthGeometry(b, calc, frame);
    }
    const top = TRV.thumbMode ? 0 : stage.querySelector('.hud-tl').offsetHeight + 17;
    const bottom = TRV.thumbMode ? 0 : Math.max(42, $('legend').offsetHeight + 15);
    drawPaired(sc, [a, b], colors, top, bottom, captions);
    sc.end();
  }
  const paint = kit.painter(drawFrame);

  function equation(fields) {
    for (const node of $('equation').querySelectorAll('[data-value]')) {
      setText(node, fields[node.dataset.value]);
    }
  }

  function showRows(rows) {
    const used = new Set();
    for (const [key, label, value] of rows) {
      let item = viewRows.get(key);
      if (!item) {
        const div = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dd.id = key;
        div.append(dt, dd);
        item = { div, dt, dd };
        viewRows.set(key, item);
      }
      if (item.div.parentElement !== $('readouts')) $('readouts').append(item.div);
      setText(item.dt, label);
      setText(item.dd, value);
      used.add(key);
    }
    for (const [key, item] of viewRows) {
      if (!used.has(key)) item.div.remove();
    }
  }

  function render(frame, force = false) {
    if (frame === displayed && !force) return;
    displayed = frame;
    const { preset, seed, sample, horizon, bug, register, kernel } = state;
    const [a, b] = captions;
    let result;
    let mismatch = false;
    let rows;
    if (preset === CFG || preset === VERIFY) {
      const finalSerial = calc.serial.ticks[serialTicks];
      const finalTile = calc.tile[serialTicks];
      const tick = preset === CFG ? Math.floor(frame / cells) : frame;
      const liveDiff = calc.differences[tick];
      const hasDiff = liveDiff !== 0n;
      rows = [
        ['inputWord', L('初始位板', 'Initial field'), hex(seed)],
        ['serialOut', 'Serial_Out', hex(finalSerial)],
        ['oqrOut', 'OQR64_Out', hex(finalTile)],
        ['xorDiff', 'XOR_Diff', hex(calc.diff)]
      ];
      const counts = ['counts', L('共享 / 未共享 SSA 指令（每轮）', 'CSE-shared / unshared SSA instructions per round'),
        ssa.length + ' / ' + unsharedInstructions + '\n4 SHIFT_WALL + 3 OR64 + 1 XOR64 + 1 OR64 + 1 MUX64'];
      if (preset === CFG) {
        const steps = serialSteps + ' -> ' + serialTicks;
        const cursor = Math.min(frame, serialSteps - 1) % cells;
        const branch = has(bodyMask, cursor) ? 'XOR' : 'OR';
        setText(a, L('串行 CFG', 'Serial CFG') + ' · ' + frame + '/' + serialSteps + ' · ' + branch);
        setText(b, 'ChairTile64 · ' + tick + '/' + serialTicks + ' ' + L('拍', 'ticks'));
        result = steps + ' · XOR_Diff = ' + hex(calc.diff);
        mismatch = calc.diff !== 0n;
        equation({ cells, ticks: serialTicks, steps: serialSteps });
        rows.push(
          ['stepCount', L('串行步 → 无分支拍', 'Serial steps → branchless ticks'), steps],
          ['bodyMask', L('56 位椅身掩码 M', '56-bit chair body mask M'), hex(bodyMask)],
          ['windowMask', L('8 位窗口掩码', '8-bit window mask'), hex(windowMask)],
          ['liveSerial', L('游标处的部分输出', 'Partial output at the cursor'), hex(calc.serial.steps[frame])],
          ['liveOqr', L('最近一拍的整块输出', 'Tile output at the current tick'), hex(calc.tile[tick])],
          counts,
          ['muxRule', L('分支降低条件', 'Branch lowering condition'), L(...eagerSafe)],
          ['walls', L('六向受保护移位规则', 'Six guarded shift rules'),
            Object.entries(guardedShifts).map(([offset, shift]) => offset + ': ' + shift).join('\n')],
          ['shiftScope', L('四邻域示例', 'Four-neighbor witness'),
            L('本例读取 negX、posX、negY 和 negZ。完整规则有五个显式掩码，−Z 传播由无符号 w >> 16 截断。',
              'This witness reads negX, posX, negY and negZ. The full rules use five explicit masks and unsigned w >> 16 truncation for −Z propagation.')]
        );
      } else {
        const current = 'r' + register;
        const shown = tick === 0 ? INPUT : current;
        const word = tick > 0 ? calc.registers[tick - 1][register] : seed;
        const differingBits = indices.filter((i) => has(liveDiff, i));
        const firstMismatch = calc.differences.findIndex((word) => word !== 0n);
        setText(a, L('SSA 数据流', 'SSA dataflow') + ' · r0–r9');
        setText(b, shown + ' · ' + L('第 ', 'tick ') + tick + (hasDiff ? ' · XOR Δ' : ''));
        result = 'XOR_Diff = ' + hex(liveDiff);
        mismatch = hasDiff;
        equation({ tick });
        for (const [i, el] of planes.entries()) {
          el.classList.toggle('on', has(word, i));
          el.classList.toggle('diff', has(liveDiff, i));
          el.title = 'bit ' + i + ' = ' + Number(has(word, i)) + ' · Δ = ' + Number(has(liveDiff, i));
        }
        $('registerPlane').setAttribute('aria-label', shown + ' · ' + hex(word) + ' · XOR Δ ' + hex(liveDiff));
        rows.push(
          ['stepCount', L('有分支步骤 → 无分支逻辑轮', 'Branched steps → branchless logical rounds'), serialSteps + ' -> ' + serialTicks],
          counts,
          ['observedTick', L('验证拍 / 当前输出异或', 'Validation tick / current output XOR'), tick + ' / ' + serialTicks + ' · ' + hex(liveDiff)],
          ['selectedRegister', L('寄存器读数', 'Register readout'), shown + ' · ' + hex(word)],
          ['ssaInstruction', L('SSA 指令', 'SSA instruction'), current + ' = ' +
            (bug && register === 0 ? 'negX: in << 1 (u64)' : ssa[register].expression)],
          ['wallStatus', L('negX 墙掩码', 'negX wall mask'), bug ? L('已移除 ', 'Removed ') + hex(negXWall) : hex(negXWall)],
          ['firstMismatch', L('首个差异拍', 'First differing tick'), firstMismatch > 0 ? firstMismatch : '—'],
          ['counterexampleBits', L('当前差异体素索引', 'Current differing voxel indices'), '[' + differingBits.join(', ') + ']']
        );
      }
    } else if (preset === POSIT) {
      const operands = samples[sample];
      const modulo = calc.folded === calc.direct && calc.serial === calc.direct;
      setText(a, L('串行进位', 'Ripple carry') + ' · ' + frame + '/64');
      setText(b, 'Posit[X] · 3 → 2');
      result = calc.folded.toString() + (modulo ? ' ≡ ' : ' ≠ ') + calc.direct.toString() + ' (mod 2⁶⁴)';
      mismatch = !modulo;
      equation({ column: frame, carry: calc.carries[frame] });
      rows = [
        ['operands', L('操作数 a / b / c', 'Operands a / b / c'), operands.map((word) => sample === 0 ? word.toString() : hex(word)).join('\n')],
        ['carryR', 'R · XOR', (sample === 0 ? calc.r + ' · ' : '') + hex(calc.r)],
        ['carryQ', 'Q · Shift64', (sample === 0 ? calc.q + ' · ' : '') + hex(calc.q)],
        ['foldedTotal', '(R + Q) mod 2⁶⁴', (sample === 0 ? calc.folded + ' · ' : '') + hex(calc.folded)],
        ['serialTotal', '(a + b + c) mod 2⁶⁴', (sample === 0 ? calc.direct + ' · ' : '') + hex(calc.direct)],
        ['carryCursor', L('当前列的进位', 'Carry at current column'), calc.carries[frame]],
        ['carryDepth', L('折叠深度 / 逐列传播', 'Fold depth / ripple propagation'), 'O(1) / 64'],
        ['primeZeckRule', 'PRIME_ZECK64', L(
          '证明保持源程序的整数宽度、溢出语义、可观察结果与错误，且因子属于有限质数基底时，才考虑单字降低。各输入与精确输出的规范编码含终止符均不得超过 64 位。',
          'Single-word lowering requires proof that source widths, overflow semantics, observable results and errors are preserved, factors in the finite prime basis, and canonical encodings of at most 64 bits for every input and the exact output, including terminators.')]
      ];
    } else if (preset === MATRIX) {
      const round = calc.rounds[Math.max(0, frame - 1)];
      setText(a, 'Λ^' + (2 ** round.squarings) + ' · 8×8 u64');
      setText(b, L('状态转移', 'State transitions') + ' · 8');
      result = calc.matches + '/8 · ' + formatVector(calc.baked);
      mismatch = calc.matches !== states.length;
      equation({ horizon, squarings: calc.squarings });
      rows = [
        ['transitionBoard', 'Λ_f', hex(lambda)],
        ['identityBoard', 'I₈', hex(identity)],
        ['horizonReadout', 'T', horizon],
        ['matrixVector', L('矩阵幂的八个终点', 'Matrix power destinations'), formatVector(calc.baked)],
        ['serialVector', L('串行循环的八个终点', 'Serial loop destinations'), formatVector(calc.serial)],
        ['matrixMatch', L('起点逐一核对', 'Matching initial states'), calc.matches + '/8'],
        ['squaringCount', L('矩阵平方次数', 'Matrix squarings'), calc.squarings],
        ['composeCount', L('布尔矩阵复合次数', 'Boolean matrix compositions'), calc.selectedPowers.length - 1],
        ['composedPowers', L('选中的转移幂', 'Selected transition powers'), calc.selectedPowers.map((power) => 'Λ^' + power).join(' ⊙ ')],
        ['matrixDomain', L('单字编译条件', 'Single-word lowering condition'),
          L('至多 8 个状态，包含全部允许的初态，且转移保持在集合内。', 'A closed set of at most 8 states must contain every allowed initial state.')],
        ['matrixPower', L('当前幂', 'Current power') + ' · Λ^' + (2 ** round.squarings), hex(round.power)],
        ['matrixAccumulator', L('当前累积矩阵', 'Current accumulator'), hex(frame === 0 ? identity : round.result)],
        ['transitionGraph', L('转移路径', 'Transition paths'), '0→3→5↔7\n1→6→4→2→1']
      ];
    } else {
      const work = state.work[kernel];
      const route = calc.route === 'AOT' ? L('空间 AOT', 'Spatial AOT') : L('宿主路径', 'Host path');
      setText(a, L('内核派发', 'Kernel router') + ' · ' + route);
      setText(b, 'S → D · ' + calc.serial + ' → ' + calc.depth);
      result = route + ' · ' + calc.serial + ' -> ' + calc.depth + ' · Δ = ' + calc.stripped;
      equation({ serial: calc.serial, depth: calc.depth, stripped: calc.stripped });
      rows = [
        ['dispatchClass', L('内核', 'Kernel'), L(...calc.name)],
        ['dispatchRoute', L('派发路径', 'Dispatch route'), route],
        ['dispatchComplexity', L('降低后复杂度', 'Lowered complexity'), calc.complexity + (kernel === 0 ? L(' / 每个模板步', ' per stencil step') : '')],
        ['dispatchWork', L('模型工作量', 'Model work size'), calc.units + ' = ' + work],
        ['dispatchSerial', L('源程序串行步', 'Source serial steps'), calc.serial],
        ['dispatchDepth', L('模型因果深度 D', 'Model causal depth D'), calc.depth],
        ['dispatchStripped', L('去除的伪时间', 'Pseudo-time stripped'), calc.stripped],
        ['dispatchScale', L('图块比例', 'Tile scale'), L(
          '两排使用相同比例，每块最多表示 ' + calc.unitsPerTile + ' 个单位。',
          'Both rows use the same scale. Each tile represents up to ' + calc.unitsPerTile + ' units.')],
        ['dispatchModel', L('计数约定', 'Counting convention'), L(...calc.note)],
        ['cvpBoundary', L('通用 CVP 的边界', 'General CVP boundary'), L(
          '通用布尔电路取值问题在对数空间归约下是 P 完全的。若存在多项式规模、对数多项式深度的均匀电路族，则 P = NC。',
          'General Boolean Circuit Value is P-complete under logspace reductions. A uniform polynomial-size, polylogarithmic-depth circuit family for CVP would imply P = NC.')]
      ];
    }
    setText($('stageResult'), result);
    $('stageResult').dataset.mismatch = String(mismatch);
    showRows(rows);
    if ($('xorDiff')) $('xorDiff').dataset.diff = calc.diff === 0n ? 'zero' : 'nonzero';
    paint();
  }

  const clock = kit.clock({
    range: $('lam'), play: $('play'), label: $('tau'), max: serialSteps, step: 1, rangeStep: '1', rate: 32, keys: false,
    format: (value, max) => Math.floor(value) + ' / ' + max,
    onChange: (value) => render(Math.floor(value))
  });

  function updateModel({ pick = false, end = false } = {}) {
    const { preset, seed, sample, horizon, bug, kernel, work } = state;
    let length;
    if (preset === CFG || preset === VERIFY) {
      calc = compare(seed, preset === VERIFY && bug);
      length = preset === CFG ? serialSteps : serialTicks;
    } else if (preset === POSIT) {
      calc = carrySave(samples[sample]);
      length = cells;
    } else if (preset === MATRIX) {
      calc = matrixPower(horizon);
      length = calc.rounds.length;
    } else {
      calc = dispatchPlan(kernel, work[kernel]);
      length = cells;
    }
    clock.setMax(length, true);
    clock.rate = Math.max(0.7, length / 6);
    if (pick || end) {
      const still = presets[preset].still;
      clock.set(end || still === 'end' ? length : still, true);
    }
    render(Math.floor(clock.t), true);
  }

  const cards = kit.cards($('presets'), {
    presets, notes: Object.fromEntries(presetIds.map((id) => [id, presets[id].note])),
    noteEl: $('presetNote'), tour: $('tour'),
    onPick(preset) {
      clock.pause();
      const previous = state.preset;
      state.preset = preset;
      if (previous !== preset && (preset === CFG || preset === VERIFY)) {
        state.seed = preset === VERIFY ? seedWords[3] : seedWords[0];
        state.custom = false;
      }
      Object.assign(sc.cam, camera);
      viewRows.clear();
      $('readouts').replaceChildren();
      $('equation').replaceChildren($('formula-' + preset).content.cloneNode(true));
      $('readoutTier').className = preset === DISPATCH ? 'tier model' : 'tier num';
      setText($('readoutTier'), preset === DISPATCH ? 'MODEL' : 'NUM');
      stageLabels();
      updateControls();
      updateModel({ pick: true });
    }
  });

  function change(key, value, end = false) {
    clock.pause();
    state[key] = value;
    updateControls();
    updateModel({ end });
  }

  $('seed').addEventListener('change', (e) => {
    const option = Number(e.target.value);
    state.custom = option === seedWords.length;
    change('seed', state.custom ? state.seed : seedWords[option]);
  });
  $('toggleBit').addEventListener('click', () => {
    const input = $('bitIndex');
    const i = input.valueAsNumber;
    if (!Number.isInteger(i) || !input.reportValidity()) return;
    state.custom = true;
    change('seed', state.seed ^ bit(i));
  });
  $('sumSample').addEventListener('change', (e) => change('sample', Number(e.target.value)));
  $('horizon').addEventListener('input', (e) => change('horizon', Number(e.target.value), true));
  $('horizonQuick').addEventListener('click', (e) => {
    const button = e.target.closest('[data-horizon]');
    if (button) change('horizon', Number(button.dataset.horizon), true);
  });
  $('injectBug').addEventListener('click', () => change('bug', !state.bug, true));
  $('register').addEventListener('change', (e) => change('register', Number(e.target.value)));
  $('kernel').addEventListener('change', (e) => change('kernel', Number(e.target.value), true));
  $('workSize').addEventListener('input', (e) => {
    clock.pause();
    state.work[state.kernel] = Number(e.target.value);
    updateControls();
    updateModel({ end: true });
  });

  function reset() {
    clock.pause();
    clock.set(0);
  }
  $('step').addEventListener('click', () => clock.stepBy(1));
  $('rew').addEventListener('click', reset);
  const handle = $('stageHandle');
  function expand(on) {
    stage.classList.toggle('is-expanded', on);
    handle.setAttribute('aria-expanded', String(on));
    handle.dataset.ariaZh = on ? '收起舞台' : '展开舞台';
    handle.dataset.ariaEn = on ? 'Collapse stage' : 'Expand stage';
    handle.setAttribute('aria-label', L(handle.dataset.ariaZh, handle.dataset.ariaEn));
    handle.firstElementChild.textContent = on ? '↙' : '⛶';
    sc.refresh();
  }
  handle.addEventListener('click', () => expand(!stage.classList.contains('is-expanded')));

  const drawer = $('drawer');
  // The publication renderer and local preview both resolve these links from the lock.
  const frozenLink = drawer.querySelector('[data-lean-gid]').href;
  const pinnedCommit = frozenLink.match(/\/blob\/([a-f0-9]{40})\//)?.[1];
  if (pinnedCommit) {
    for (const el of drawer.querySelectorAll('[data-lock-commit]')) setText(el, pinnedCommit);
  }
  function openDrawer() {
    if (drawer.open) return;
    clock.pause();
    previousFocus = document.activeElement;
    drawer.hidden = false;
    drawer.showModal();
  }
  function closeDrawer() {
    drawer.close();
    drawer.hidden = true;
    previousFocus?.focus({ preventScroll: true });
  }
  $('infoBtn').addEventListener('click', openDrawer);
  $('closeInfo').addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (event) => { if (event.target === drawer) closeDrawer(); });
  drawer.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDrawer();
  });

  function inspect(open) {
    $('inspector').classList.toggle('inspector-open', open);
    $('inspectBtn').setAttribute('aria-expanded', String(open));
  }
  $('inspectBtn').addEventListener('click', () => inspect(!$('inspector').classList.contains('inspector-open')));

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (drawer.open) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
      }
      return;
    }
    if (e.key === 'Escape') {
      if ($('inspector').classList.contains('inspector-open')) {
        inspect(false);
        $('inspectBtn').focus({ preventScroll: true });
      } else if (stage.classList.contains('is-expanded')) {
        expand(false);
        handle.focus({ preventScroll: true });
      }
      return;
    }
    if (e.target.closest('input, select, textarea, [contenteditable="true"]')) return;
    const key = e.key.toLowerCase();
    const space = e.code === 'Space' || key === ' ';
    if (space && (e.target === handle || !e.target.closest('button, a'))) {
      e.preventDefault();
      if (!e.repeat && !TRV.still) clock.toggle();
    } else if (/^[1-5]$/.test(key)) {
      e.preventDefault();
      if (!e.repeat) cards.pick(presetIds[Number(key) - 1]);
    } else if (key === 's' || key === 'arrowright' || key === 'arrowleft') {
      e.preventDefault();
      clock.stepBy(key === 'arrowleft' ? -1 : 1);
    } else if (key === 'r') {
      e.preventDefault();
      reset();
    } else if (key === 'e') {
      e.preventDefault();
      if (!e.repeat) openDrawer();
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });
  TRV.onLang(() => {
    stageLabels();
    updateControls();
    render(Math.floor(clock.t), true);
  });

  if (TRV.still) stage.classList.add('still');
  cards.pick(cards.initial(CFG));
  TRV.hudFit();
  window.__VIZ_API__ = Object.freeze({
    presets: Object.freeze([...presetIds]),
    getState: () => ({
      preset: state.preset, lang: TRV.lang(), frame: Math.floor(clock.t), playing: clock.playing,
      seed: hex(state.seed), horizon: state.horizon, bug: state.bug
    }),
    renderNow: () => { sc.refresh(); paint.now(); }
  });
  window.TRV_THUMB = async () => {
    await kit.ready();
    paint.now();
  };
}

mount();
