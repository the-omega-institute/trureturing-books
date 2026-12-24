const CFG = 'cfg-spatial-lift';
const POSIT = 'posit-carry-save';
const MATRIX = 'superop-squaring';
const VERIFY = 'translation-verifier';
const DISPATCH = 'nc-pcomplete-dispatch';

const presets = {
  [CFG]: {
    pass: '1–2', title: ['循环与 if/else 的空间提升', 'Lift loops and if/else into space'],
    note: ['每轮分支走过 64 格，MUX64 一次选齐。三轮都要用上一轮的输出。', 'Each round visits 64 branches. MUX64 selects all 64 lanes together. Each round needs the previous result.'],
    scope: ['两条分支都能安全先算，才能用掩码选结果。六向移位规则见证据。', 'Both branches must be safe to evaluate on every lane. Evidence lists the six guarded shifts.'],
    question: ['每走多少步才能换一张位板？', 'When is the next tile ready?'],
    still: 128
  },
  [POSIT]: {
    pass: '3', title: ['Posit[X] 三转二进位暂存', 'Posit[X] 3-to-2 carry-save folding'],
    note: ['逐列传递进位时，下列要等上一列。三转二先并排算出两行，最后只合并一次。', 'Ripple waits for the preceding column. The compressor produces two rows in parallel and merges them once.'],
    scope: ['三转二只推迟进位传播。最后相加以 64 位为限，丢弃最高位之外的进位。', 'The compressor defers carry propagation. The final sum discards any carry beyond bit 63.'],
    question: ['哪一列向下一列传了进位？', 'Where does the ripple carry?'],
    still: 36
  },
  [MATRIX]: {
    pass: '2', title: ['单 u64 布尔超算子平方', 'Boolean superoperator squaring in one u64'],
    note: ['每次平方让一步跨过的距离翻倍。42 步可拆成 32、8、2 三次跳转。', 'Each square doubles the jump. A 42-step walk splits into jumps of 32, 8 and 2.'],
    scope: ['单字矩阵最多容纳八态。所有允许的初态和后继都要留在集合内。', 'One word holds up to eight states. All initial states and all their successors must stay in the set.'],
    question: ['哪些幂加起来是 T？', 'Which powers add up to T?'],
    still: 'end'
  },
  [VERIFY]: {
    pass: '4', title: ['有界翻译验证', 'Bounded translation validation'],
    note: ['移除 negX 掩码，跨行的位会传到下一行。品红标出两路输出不同的位置。', 'Removing the negX mask lets bits cross row boundaries. Magenta marks output discrepancies.'],
    scope: ['只比较当前输入的三轮结果。对一个输入完全相同，仍可能在另一个输入上出错。', 'The check covers three rounds on this input. Another input can still expose a fault.'],
    question: ['差异从哪一轮开始？', 'Which round first diverges?'],
    still: 'end'
  },
  [DISPATCH]: {
    title: ['混合内核派发', 'Hybrid kernel dispatch'],
    note: ['宽树可以逐层并行。窄链逐个等待前驱。两图仅示意依赖，不能证明复杂度下界。', 'A broad tree runs one layer at a time. A chain waits for each predecessor. These examples prove no complexity lower bound.'],
    scope: ['一般 CVP 是 P 完全问题。若它有一致的多项式规模、多对数深度电路族，则 P = NC。', 'General CVP is P-complete. A uniform family of polynomial-size, polylog-depth circuits for it would imply P = NC.'],
    question: ['串行工作量和依赖深度相差多少？', 'How much depth is saved?'],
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
const scale = (a, factor) => a.map((value) => value * factor);

// Fit the actual 4×4×4 lattice to the available slot after orbiting. Splitting the
// upper octant exposes the eight OR lanes while preserving all (x,y,z) offsets.
function chair(sc, slot, word, split, colors) {
  sc.begin();
  const { yaw, pitch } = sc.cam;
  const right = [Math.cos(yaw), -Math.sin(yaw), 0];
  const up = [Math.sin(yaw) * Math.sin(pitch), Math.cos(yaw) * Math.sin(pitch), Math.cos(pitch)];
  const centers = indices.map(i => coordinates(i).map(v => v - 1.5 + (v < 2 ? 0 : 0.36 * split)));
  const positions = centers.map((p, i) => has(windowMask, i) ? add(p, scale([0.74, 0.74, 0.74], split)) : p);
  const project = (axis) => {
    const extent = axis.reduce((s, k) => s + Math.abs(k) * 0.46, 0);
    const values = positions.map(p => TRV.kit.v3.dot(p, axis));
    const lo = Math.min(...values), hi = Math.max(...values);
    return { mid: (lo + hi) / 2, span: hi - lo + extent * 2 };
  };
  const x = project(right), y = project(up);
  const factor = Math.min(slot.w / x.span, slot.h / y.span) / sc.unit;
  const shift = add(scale(right, (slot.x - sc.cx) / sc.unit - factor * x.mid),
    scale(up, (sc.cy - slot.y) / sc.unit - factor * y.mid));
  for (const i of indices) {
    const position = add(shift, scale(positions[i], factor));
    const vertices = cubeCorners.map(corner => add(position, scale(corner, 0.46 * factor)));
    const selected = has(word, i);
    const fill = has(windowMask, i) ? colors.violet : colors.cyan;
    sc.poly('lane-' + i, { vertices, faces: cubeFaces }, { color: selected ? colors.white : fill });
    if (has(windowMask, i)) {
      sc.line([add(shift, scale(centers[i], factor)), position], { color: colors.violet, width: 1, dash: [3, 3] });
    }
  }
  sc.end();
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
    white: '--ink', idle: '--dim', base: '--void'
  };
  const colors = Object.fromEntries(Object.entries(colorNames).map(([role, name]) => [role, TRV.css(name)]));
  const setText = (el, value) => {
    const text = String(value);
    if (el.textContent !== text) el.textContent = text;
  };
  const camera = { yaw: -0.45, pitch: 0.78 };
  const sc = kit.solid(stage, { ...camera, canvas: $('cv'), wheel: false, onChange: () => paint(), onPick: () => state.preset !== CFG });
  const plotCanvas = $('compilerPlot');
  const state = { preset: CFG, seed: seedWords[0], custom: false, sample: 0, horizon: 42, bug: false, register: 9, kernel: 0, work: [3, 64, 16, 42, 64] };
  if (TRV.figure) $('inspector').prepend($('ctlPanel'));
  let calc, transition;
  let reveal = 1;
  let displayed = -1;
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
    [CFG]: [['cyan', '椅身 XOR', 'Body XOR'], ['violet', '窗口 OR', 'Window OR'], ['white', '置位', 'Set bit'], ['gold', '当前位', 'Cursor']],
    [POSIT]: [['cyan', '本位 R', 'Parity R'], ['violet', '进位 Q', 'Carry Q'], ['gold', '当前列', 'Column']],
    [MATRIX]: [['cyan', '一步', 'One step'], ['violet', '平方跳转', 'Power jump'], ['gold', '当前幂', 'Current power']],
    [VERIFY]: [['cyan', '参考', 'Reference'], ['violet', '编译', 'Compiled'], ['gold', '所选寄存器', 'Register'], ['red', '差异', 'Mismatch']],
    [DISPATCH]: [['cyan', '并行层', 'Parallel layer'], ['violet', '依赖链', 'Dependency chain'], ['gold', '当前路径', 'Chosen route']]
  };

  function stageLabels() {
    const spec = presets[state.preset];
    $('legend').replaceChildren(...legendItems[state.preset].map(([role, zh, en]) => {
      const span = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.className = 'sw box';
      swatch.style.backgroundColor = colors[role];
      span.append(swatch, L(zh, en));
      return span;
    }));
    setText($('passNumber'), spec.pass ? L('编译阶段 ', 'Pass ') + spec.pass : 'NC / P');
    setText($('stageTitle'), L(...spec.title));
    setText($('plotTitle'), L(...spec.question));
    setText($('scopeNote'), L(...spec.scope));
    $('cv').setAttribute('aria-label', L(...spec.title) + ' · ' + L(...spec.note));
  }

  const { cyan, violet, gold, red, white, idle, base } = colors;
  const overlay = sc.overlay();
  const targets = [];
  const label = (g, x, y, text, color = white, size = 12, align = 'center') => {
    if (!TRV.thumbMode) g.text(x, y, text, color, { align, size, face: 'body' });
  };
  const path = (g, points, color, width = 1.5, alpha = 1) => g.line(points, color, { width, alpha });
  const arrow = (g, a, b, color, width = 2) => g.arrow(a, b, { color, width, headSize: 7 });
  const rectangle = (g, x, y, w, h, color, alpha = 1) => g.rect(x, y, x + w, y + h, color, { alpha });
  const count = (word) => indices.filter(i => has(word, i)).length;

  function branchWave(g, w, top, h, frame) {
    const tick = Math.floor(frame / cells);
    const cursor = frame % cells;
    const narrow = w < 470;
    const left = narrow ? 9 : 21;
    const right = w * (narrow ? 0.47 : 0.45);
    const cw = (right - left) / 8;
    const rh = (h * 0.48 - 10) / 8;
    const rowY = row => top + 18 + (row + 0.5) * rh;
    const pos = i => [left + (i & 8 ? 7.5 - (i & 7) : (i & 7) + 0.5) * cw, rowY(i >> 3)];
    const font = narrow ? 10 : 13;
    label(g, (right + left) / 2, top + 6, '64 × if / else', white, font);
    path(g, indices.map(pos), idle, 1.3, 0.75);
    for (const i of indices) {
      const [x, y] = pos(i);
      const dx = cw * 0.37, dy = rh * 0.38;
      const current = frame < serialSteps && i === cursor;
      const fill = current ? gold : has(bodyMask, i) ? cyan : violet;
      const points = [[x - dx, y], [x, y - dy], [x + dx, y], [x, y + dy]];
      g.poly(points, fill, { alpha: current || i < cursor || tick === 3 ? 0.85 : 0.13, stroke: fill, width: current ? 2.7 : 1.2 });
      const direction = i & 8 ? -1 : 1;
      const branch = has(bodyMask, i) ? -1 : 1;
      path(g, [[x - dx * direction, y], [x, y + branch * dy], [x + dx * direction, y]], fill, narrow ? 1.5 : 2.6);
      if (current) g.dot(x, y, gold, Math.min(dx, dy) + 3, { ring: true, width: 1.5 });
      if ((i & 7) === 7 && i < 63) arrow(g, [x, y + dy], [x, y + rh - dy], idle, 1.3);
    }
    const mux = top + h * 0.66;
    const dx = (right - left) / 64;
    label(g, (right + left) / 2, mux - 17, 'MUX64 · 56 + 8', white, font);
    for (const i of indices) {
      const x = left + dx * (i + 0.5);
      const fill = has(bodyMask, i) ? cyan : violet;
      const lane = (i - 31.5) * dx;
      path(g, [[x, mux], [x, mux + h * 0.063], [x - 0.16 * lane, mux + h * 0.12]], fill, dx * 0.68);
    }
    for (let i = 0; i < serialTicks; i++) {
      const y = top + h * (0.83 + 0.066 * i);
      const word = calc.tile[i + 1];
      const start = left + dx * 5;
      for (const bitIndex of indices) {
        const color = has(word, bitIndex) ? white : has(bodyMask, bitIndex) ? cyan : violet;
        rectangle(g, start + bitIndex * dx * 0.85, y, dx * 0.7, h * 0.04, color, i < tick ? 1 : 0.27);
      }
      label(g, left, y + h * 0.02, String(i + 1), i + 1 === tick ? gold : white, font, 'left');
      arrow(g, [right - dx * 4, y + h * 0.02], [right + dx * 2, y + h * 0.02], i < tick ? cyan : idle);
    }
    const slot = { x: w * 0.74, y: top + h * 0.5, w: w * 0.49, h: h - 40 };
    chair(sc, slot, calc.tile[tick], reveal, colors);
    label(g, slot.x, top + 6, 'ChairTile64', white, font);
    label(g, slot.x, top + h - 8, '4 × 4 × 4', white, font);
  }

  function carryCircuit(g, w, top, h, frame) {
    const small = w < 500;
    const font = small ? 10 : 13;
    const x0 = small ? 36 : 54;
    const dx = (w - x0 - 15) / cells;
    const x = i => x0 + dx * (i + 0.5);
    const y = v => top + v * h;
    const t = Math.min(22, h * 0.06);
    const operands = samples[state.sample];
    label(g, x0, y(0.025), L('逐列传播', 'Carry propagation'), white, font, 'left');
    label(g, w - 12, y(0.025), L('进位', 'Carry') + ' = ' + calc.carries[frame], violet, font, 'right');
    path(g, [[x0, y(0.18)], [x(63), y(0.18)]], idle);
    for (const i of indices) {
      const falling = i < frame;
      const pivot = x(i), end = pivot + (falling ? 0.9 * dx : 0);
      const color = i === frame - 1 ? gold : falling ? calc.carries[i + 1] ? violet : cyan : idle;
      path(g, [[pivot, y(0.18)], [end, y(falling ? 0.133 : 0.072)]], color, Math.max(1.8, 0.52 * dx));
      if (calc.carries[i + 1]) g.dot(pivot, y(0.198), violet, Math.min(3, dx * 0.42));
    }
    const bands = [0.32, 0.405, 0.49, 0.69, 0.78, 0.945];
    const words = [...operands, calc.r, calc.q, calc.folded];
    const names = ['a', 'b', 'c', 'R', 'Q', 'Σ'];
    const fills = [white, white, white, cyan, violet, white];
    label(g, x0, y(0.244), '0', idle, font);
    label(g, x(63), y(0.244), '63', idle, font);
    label(g, w / 2, y(0.244), state.sample === 0 ? operands.join(' + ') : 'a + b + c', white, font + 1);
    for (const i of indices) {
      const p = x(i);
      path(g, [[p, y(bands[2])], [p, y(0.59)], [p, y(bands[3])]], cyan, 1.1, has(calc.r, i) ? 1 : 0.23);
      if (i < 63) path(g, [[p, y(0.59)], [x(i + 1), y(bands[4])]], violet, 1.2, has(calc.q, i + 1) ? 1 : 0.25);
      g.dot(p, y(0.59), frame > 0 ? cyan : idle, Math.min(3.5, dx * 0.36));
      path(g, [[p, y(bands[4])], [p, y(0.94)]], white, 1, 0.26);
    }
    for (const [r, word] of words.entries()) {
      const cy = y(bands[r]);
      label(g, x0 / 2, cy, names[r], fills[r], font + 2);
      for (const i of indices) {
        const lit = has(word, i);
        rectangle(g, x(i) - dx * 0.41, cy - t / 2, dx * 0.82, t, lit ? fills[r] : idle, lit ? 1 : 0.4);
      }
    }
    const cx = x(Math.max(0, frame - 1));
    if (frame) g.rect(cx - dx / 2, y(0.296), cx + dx / 2, y(0.98), gold, { alpha: 0.12, stroke: gold });
    const result = state.sample ? 'R + Q ≡ Σ  (mod 2⁶⁴)' : calc.r + ' + ' + calc.q + ' = ' + calc.folded;
    const labelWidth = Math.min(w - x0, (font + 2) * result.length * 0.67);
    rectangle(g, w / 2 - labelWidth / 2, y(0.86) - font * 0.7, labelWidth, font * 1.4, base);
    label(g, w / 2, y(0.86), result, white, font + 1);
  }

  function powerDiagram(g, w, top, h, frame) {
    const round = calc.rounds[Math.max(0, frame - 1)];
    const exp = 2 ** round.squarings;
    const small = w < 480;
    const font = small ? 11 : 14;
    const cx = 0.27 * w, cy = top + h * 0.51;
    const radius = Math.min(w * 0.177, (h - 30) * 0.37);
    const node = Math.min(19, radius * 0.19);
    const order = [0, 3, 5, 7, 1, 6, 4, 2];
    const points = states.map(i => {
      const angle = -Math.PI * 0.75 + order.indexOf(i) * Math.PI / 4;
      return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
    });
    function arc(i, j, color, jump) {
      const [a, b] = points[i], [u, v] = points[j];
      const distance = Math.hypot(u - a, v - b);
      const curve = [];
      if (i === j) {
        const angle = Math.atan2(b - cy, a - cx);
        for (let k = 0; k <= 25; k++) {
          const t = angle - 2.35 + 4.7 * k / 25;
          curve.push([a + node * (1.52 * Math.cos(angle) + Math.cos(t)), b + node * (1.52 * Math.sin(angle) + Math.sin(t))]);
        }
      } else {
        const bend = jump ? radius * 0.32 : radius * -0.17;
        const mx = (a + u) / 2 - (v - b) * bend / distance;
        const my = (b + v) / 2 + (u - a) * bend / distance;
        for (let k = 0; k <= 36; k++) {
          const t = k / 36;
          const x = (1 - t) ** 2 * a + 2 * t * (1 - t) * mx + t ** 2 * u;
          const y = (1 - t) ** 2 * b + 2 * t * (1 - t) * my + t ** 2 * v;
          if (Math.hypot(x - u, y - v) > node) curve.push([x, y]);
        }
      }
      path(g, curve, color, jump ? 2.4 : 1.6);
      arrow(g, curve[Math.max(0, curve.length - 5)], curve.at(-1), color);
    }
    for (const i of states) arc(i, transitions[i], cyan, false);
    if (exp > 1 && frame) {
      for (const i of states) arc(i, states.find(j => has(round.power, i * 8 + j)), violet, true);
    }
    for (const [i, [x, y]] of points.entries()) {
      g.dot(x, y, base, node);
      g.dot(x, y, cyan, node, { ring: true, width: 2 });
      label(g, x, y, i, white, font);
    }
    const pw = w * 0.61;
    const dy = (h - 46) / Math.max(2, calc.rounds.length);
    const x = pw + w * 0.05;
    label(g, w * 0.76, top + 6, 'T = ' + calc.selectedPowers.join(' + '), white, font);
    for (const [i, power] of calc.rounds.entries()) {
      const y = top + 21 + dy * (i + 0.5);
      const color = frame === i + 1 ? gold : power.used ? violet : idle;
      if (i) arrow(g, [x, y - dy * 0.7], [x, y - dy * 0.3], violet);
      rectangle(g, pw, y - dy * 0.3, w * 0.1, dy * 0.6, color, 0.28);
      label(g, x, y, 'Λ^{'+ 2 ** i + '}', color, font + 1);
      if (power.used) {
        path(g, [[pw + w * 0.1, y], [w * 0.77, y], [w * 0.77, top + h - 24]], violet, 1.8);
        g.dot(w * 0.77, y, color, 3.5);
        label(g, w * 0.87, y, '+' + 2 ** i, color, font);
      }
    }
    label(g, w * 0.75, top + h - 8, L('一致 ', 'Match ') + calc.matches + '/8', cyan, font);
  }

  function verification(g, w, top, h, frame) {
    const small = w < 480;
    const font = small ? 10 : 13;
    const difference = calc.differences[frame];
    const actual = calc.registers[frame - 1];
    const expected = frame ? runSSA(calc.serial.ticks[frame - 1], false) : [];
    const point = (id, side) => {
      const coords = id === INPUT ? [0.5, 0] : [
        [0.13, 1], [0.37, 1], [0.63, 1], [0.87, 1],
        [0.25, 2], [0.75, 2], [0.5, 3], [0.25, 4], [0.75, 4], [0.5, 5]
      ][id];
      return [(side + coords[0]) * w / 2, top + (0.08 + 0.112 * coords[1]) * h];
    };
    for (const side of [0, 1]) {
      const regular = side ? violet : cyan;
      const diff = id => frame && actual[id] !== expected[id];
      const fill = id => side && diff(id) ? red : regular;
      for (const [i, op] of ssa.entries()) {
        for (const id of op.args) {
          const a = point(id, side), b = point(i, side);
          const line = [a];
          if (id === INPUT && i >= 7) {
            const edge = w * (side + (i === 7 ? 0.02 : 0.98)) / 2;
            line.push([edge, a[1]], [edge, b[1]]);
          }
          line.push(b);
          path(g, line, fill(i), small ? 1.6 : 2.3, 0.72);
        }
      }
      for (const id of [INPUT, ...ssa.keys()]) {
        const [x, y] = point(id, side);
        const r = Math.min(w * 0.045, small ? 13 : 19);
        const selected = id === state.register;
        const color = id === INPUT ? regular : fill(id);
        const dh = Math.min(h * 0.04, font * 0.88);
        rectangle(g, x - r, y - dh, 2 * r, dh * 2, base);
        g.rect(x - r, y - dh, x + r, y + dh, color, { alpha: 0.25, stroke: selected ? gold : color, width: selected ? 2.4 : 1.2 });
        label(g, x, y, id === INPUT ? INPUT : 'r' + id, white, font);
        if (id !== INPUT) targets.push({ x, y, radius: r, run: () => change('register', id) });
      }
      const output = side ? calc.tile[frame] : calc.serial.ticks[frame];
      const step = w * 0.46 / 64;
      const start = w * (side * 0.5 + 0.02);
      for (const i of indices) {
        const color = has(difference, i) ? red : has(output, i) ? regular : idle;
        rectangle(g, start + step * i, top + h * 0.72, step * 0.83, h * 0.095, color);
      }
      arrow(g, [w * (side * 0.5 + 0.25), top + h * 0.815], [w * 0.5, top + h * 0.87], regular);
    }
    label(g, w * 0.25, top, L('参考 · 正确掩码', 'Reference · masked'), cyan, font);
    label(g, w * 0.75, top, state.bug ? L('移除 negX', 'Missing negX mask') : 'OQR-64', state.bug ? red : violet, font);
    const color = difference ? red : cyan;
    label(g, w * 0.5, top + h * 0.91, 'XOR  ' + hex(difference), color, font + 2);
    const bits = indices.filter(i => has(difference, i));
    const visibleBits = bits.length > 7 ? bits.slice(0, 7).join(' · ') + ' …' : bits.join(' · ');
    label(g, w * 0.5, top + h * 0.983, difference ? L('差异位 ', 'Bits ') + visibleBits :
      L('64 位全部相同', 'All 64 bits match'), color, font);
  }

  function dispatchGraph(g, w, top, h, frame) {
    const small = w < 490;
    const font = small ? 10 : 14;
    const onTree = calc.route === 'AOT';
    const depth = frame / cells;
    const start = top + h * 0.16, span = h * 0.64;
    label(g, 0.31 * w, top + 7, L('NC · 浅树', 'NC · shallow tree'), cyan, font);
    label(g, 0.796 * w, top + 7, L('CVP · 深链示例', 'CVP · deep example'), violet, font);
    const n = small ? 8 : 16;
    const levels = Math.log2(n);
    const radius = Math.min(8, w * 0.21 / n);
    for (let level = 0; level <= levels; level++) {
      const width = n >> level;
      const dx = 0.53 * w / width;
      const y = start + span * level / levels;
      const live = level / levels <= depth;
      for (let j = 0; j < width; j++) {
        const x = w * 0.045 + (j + 0.5) * dx;
        if (level) {
          for (const sign of [-1, 1]) {
            path(g, [[x + sign * dx / 4, y - span / levels], [x, y]], live ? cyan : idle, 2, 0.8);
          }
        }
        g.dot(x, y, onTree && level === Math.floor(depth * levels) ? gold : live ? cyan : idle, radius);
      }
    }
    const x = w * 0.79;
    const dy = span / 12;
    for (let j = 0; j <= 12; j++) {
      const y = start + j * dy;
      const color = j / 12 <= depth ? violet : idle;
      if (j) path(g, [[x, y - dy], [x, y]], color, 2.5);
      const startX = x + w * (j % 2 ? -0.102 : 0.102);
      path(g, [[startX, y - dy / 2], [x, y]], color, 1.6);
      g.dot(startX, y - dy / 2, color, radius * 0.65);
      g.dot(x, y, !onTree && j === Math.floor(depth * 12) ? gold : color, Math.min(dy * 0.35, radius));
    }
    for (const [cx, current, text] of [[0.31, onTree, 'OQR-64'], [0.79, !onTree, L('宿主', 'Host')]]) {
      arrow(g, [w * cx, start + span + radius + 2], [w * cx, top + h * 0.91], current ? gold : idle);
      label(g, w * cx, top + h * 0.967, text, current ? gold : white, font + 1);
    }
  }

  function drawStrip(frame) {
    if (!plotCanvas.clientWidth) return;
    const { preset } = state;
    const g = kit.plot(plotCanvas, { x: [0, 1], y: [0, 1], pad: [12, 12, 7, 8] });
    const progress = frame / clock.max;
    let caption;
    if (preset === CFG) {
      for (let i = 0; i < serialSteps; i++) {
        rectangle(g, i / serialSteps, 0.62, 0.78 / serialSteps, 0.3, i < frame ? cyan : idle);
      }
      for (let tick = 1; tick <= serialTicks; tick++) {
        const a = (tick - 1) / serialTicks;
        const on = frame >= tick * cells;
        rectangle(g, a, 0.06, 1 / serialTicks - 0.007, 0.42, violet, on ? 0.55 : 0.13);
        label(g, a + 1 / 6, 0.265, tick * cells + ' → ' + tick, white);
      }
      caption = frame + ' / 192';
    } else if (preset === POSIT) {
      g.hline(0.14, idle);
      for (const i of indices) {
        const carry = calc.carries[i + 1];
        if (carry) rectangle(g, i / 64, 0.14, 0.79 / 64, 0.39 * carry, violet);
      }
      caption = 'C[' + frame + '] = ' + calc.carries[frame];
    } else if (preset === MATRIX) {
      const dx = 1 / clock.max;
      let steps = 0;
      for (const [i, r] of calc.rounds.entries()) {
        if (i < frame && r.used) steps += 2 ** i;
        rectangle(g, i * dx, 0.13, dx * 0.96, 0.76, r.used ? violet : idle, i < frame ? 0.7 : 0.2);
        label(g, (i + 0.5) * dx, 0.5, String(2 ** i), white);
      }
      caption = steps + ' / ' + state.horizon;
    } else if (preset === VERIFY) {
      for (const [i, word] of calc.differences.entries()) {
        const dx = i / 4;
        rectangle(g, dx, 0.08, 0.24, 0.84, word ? red : cyan, i <= frame ? 0.17 : 0.05);
        label(g, dx + 0.12, 0.5, 'Δ' + i + ' = ' + count(word), word ? red : cyan);
      }
      caption = L('差异位数', 'Bit count');
    } else {
      const scale = Math.max(calc.serial, calc.depth, 1);
      for (const [j, n] of [calc.serial, calc.depth].entries()) {
        const color = j ? calc.route === 'host' ? violet : cyan : white;
        const y = j ? 0.11 : 0.59;
        label(g, 0, y + 0.15, j ? 'D' : 'S', color, 12, 'left');
        for (let i = 0; i * calc.unitsPerTile < n; i++) {
          const start = i * calc.unitsPerTile;
          const width = Math.min(calc.unitsPerTile, n - start);
          rectangle(g, 0.07 + 0.93 * start / scale, y, 0.84 * width / scale, 0.31, color, start < n * progress ? 1 : 0.24);
        }
      }
      caption = 'S − D = ' + calc.stripped;
    }
    if (preset === VERIFY) path(g, [[frame / 4, 0.08], [frame / 4 + 0.24, 0.08]], gold, 2.5);
    else if (preset !== DISPATCH) g.vline(progress, gold, { width: 2.3 });
    setText($('plotNow'), caption);
  }

  const diagrams = { [CFG]: branchWave, [POSIT]: carryCircuit, [MATRIX]: powerDiagram, [VERIFY]: verification, [DISPATCH]: dispatchGraph };
  function drawFrame() {
    const solid = state.preset === CFG;
    sc.active(solid);
    overlay.hidden = !solid;
    stage.classList.toggle('still', !solid || TRV.still);
    const cv = solid ? overlay : $('cv');
    const w = cv.clientWidth, h = cv.clientHeight;
    TRV.hudFit();
    const title = stage.querySelector('.hud-tl');
    const top = TRV.thumbMode ? 0 : title.offsetTop + title.offsetHeight + 14;
    const bottom = TRV.thumbMode ? 0 : Math.max(43, $('legend').offsetHeight + 25);
    const g = kit.plot(cv, { x: [0, w], y: [h, 0], pad: [0, 0, 0, 0] });
    const frame = Math.floor(clock.t);
    targets.length = 0;
    diagrams[state.preset](g, w, top, h - top - bottom, frame);
    drawStrip(frame);
  }
  const paint = kit.painter(drawFrame, [stage, plotCanvas]);
  stage.addEventListener('click', event => {
    const rect = $('cv').getBoundingClientRect();
    targets.find(t => Math.hypot(t.x - event.clientX + rect.left, t.y - event.clientY + rect.top) < t.radius)?.run();
  });

  function equation(fields) {
    for (const node of $('equation').querySelectorAll('[data-value]')) {
      setText(node, fields[node.dataset.value]);
    }
  }

  const visible = {
    [CFG]: ['stepCount', 'inputWord', 'liveSerial', 'liveOqr', 'serialOut', 'oqrOut', 'xorDiff'],
    [POSIT]: ['foldedTotal', 'carryR', 'carryQ', 'serialTotal', 'carryCursor', 'carryDepth'],
    [MATRIX]: ['matrixMatch', 'squaringCount', 'composeCount', 'composedPowers', 'matrixVector', 'serialVector'],
    [VERIFY]: ['observedTick', 'serialOut', 'oqrOut', 'firstMismatch', 'counterexampleBits', 'selectedRegister', 'ssaInstruction'],
    [DISPATCH]: ['dispatchRoute', 'dispatchClass', 'dispatchSerial', 'dispatchDepth', 'dispatchStripped', 'dispatchModel']
  };

  function showRows(rows) {
    const front = visible[state.preset];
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
      const panel = front.includes(key) ? $('readouts') : $('details');
      if (item.div.parentElement !== panel) {
        if (front[0] === key) {
          item.div.className = 'key';
          panel.prepend(item.div);
        } else {
          item.div.className = String(value).length > 12 ? 'wide' : '';
          panel.append(item.div);
        }
      }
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
        ['serialOut', L('循环最终输出', 'Final loop output'), hex(finalSerial)],
        ['oqrOut', L('位板最终输出', 'Final tile output'), hex(finalTile)],
        ['xorDiff', L('最终输出异或', 'Final output XOR'), hex(calc.diff)]
      ];
      const counts = ['counts', L('共享 / 未共享 SSA 指令（每轮）', 'CSE-shared / unshared SSA instructions per round'),
        ssa.length + ' / ' + unsharedInstructions + '\n4 SHIFT_WALL + 3 OR64 + 1 XOR64 + 1 OR64 + 1 MUX64'];
      if (preset === CFG) {
        const steps = serialSteps + ' -> ' + serialTicks;
        const cursor = Math.min(frame, serialSteps - 1) % cells;
        const branch = has(bodyMask, cursor) ? 'XOR' : 'OR';
        setText(a, L('循环 ', 'Loop ') + frame + '/' + serialSteps + (frame < serialSteps ? ' · ' + branch : ''));
        setText(b, 'MUX64 · ' + tick + '/' + serialTicks + ' ' + L('轮', 'waves'));
        result = L('最终差异位数 ', 'Final differing bits ') + count(calc.diff);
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
        setText(a, L('共享指令 ', 'Shared ') + ssa.length + ' / ' + unsharedInstructions);
        setText(b, shown + ' · ' + L('第 ', 'tick ') + tick + (hasDiff ? ' · XOR Δ' : ''));
        result = 'XOR = ' + hex(liveDiff);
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
          ['observedTick', L('本轮差异位数', 'Mismatched bits this round'), differingBits.length + ' / 64'],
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
        ['carryR', L('本位和 R', 'Parity word R'), (sample === 0 ? calc.r + ' · ' : '') + hex(calc.r)],
        ['carryQ', L('左移后的进位 Q', 'Shifted carry Q'), (sample === 0 ? calc.q + ' · ' : '') + hex(calc.q)],
        ['foldedTotal', L('合并结果 R + Q', 'Merged sum R + Q'), (sample === 0 ? calc.folded + ' · ' : '') + hex(calc.folded)],
        ['serialTotal', L('直接求和', 'Direct sum'), (sample === 0 ? calc.direct + ' · ' : '') + hex(calc.direct)],
        ['carryCursor', L('当前列的进位', 'Carry at current column'), calc.carries[frame]],
        ['carryDepth', L('折叠深度 / 逐列传播', 'Fold depth / ripple propagation'), 'O(1) / 64'],
        ['primeZeckRule', 'PRIME_ZECK64', L(
          '证明保持源程序的整数宽度、溢出语义、可观察结果与错误，且因子属于有限质数基底时，才考虑单字降低。各输入与精确输出的规范编码含终止符均不得超过 64 位。',
          'Single-word lowering requires proof that source widths, overflow semantics, observable results and errors are preserved, factors in the finite prime basis, and canonical encodings of at most 64 bits for every input and the exact output, including terminators.')]
      ];
    } else if (preset === MATRIX) {
      const round = calc.rounds[Math.max(0, frame - 1)];
      setText(a, 'Λ^' + (2 ** round.squarings) + ' · 8×8 u64');
      setText(b, 'T = ' + horizon + ' · ' + calc.squarings + L(' 平方', ' squares') + ' + ' + (calc.selectedPowers.length - 1) + L(' 复合', ' products'));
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
    if ($('observedTick')) $('observedTick').dataset.diff = mismatch ? 'nonzero' : 'zero';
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
      transition?.cancel();
      reveal = 1;
      stage.style.removeProperty('--reveal');
      if (!TRV.still && !TRV.reduceMotion && previous !== preset) {
        transition = kit.tween(360, progress => {
          reveal = progress;
          stage.style.setProperty('--reveal', 0.3 + reveal * 0.7);
          paint();
        });
      }
      viewRows.clear();
      $('details').replaceChildren();
      $('readouts').replaceChildren();
      $('equation').replaceChildren($('formula-' + preset).content.cloneNode(true));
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
  $('resetView').addEventListener('click', () => sc.view([camera.yaw, camera.pitch, 1], 250));

  const drawer = $('drawer');
  // The publication renderer and local preview both resolve these links from the lock.
  const frozenLink = drawer.querySelector('[data-lean-gid]').href;
  const pinnedCommit = frozenLink.match(/\/blob\/([a-f0-9]{40})\//)?.[1];
  if (pinnedCommit) {
    for (const el of drawer.querySelectorAll('[data-lock-commit]')) setText(el, pinnedCommit);
  }
  // Copy only the evidence boxes, preserving the publisher's pinned links.
  function copyBox(box) {
    const copy = box.cloneNode(true);
    copy.removeAttribute('id');
    for (const child of copy.querySelectorAll('[id]')) child.removeAttribute('id');
    return copy;
  }
  for (const box of $('evidence').querySelectorAll('.lean')) $('drawerBasis').append(copyBox(box));
  for (const box of drawer.querySelectorAll('[data-featured]')) $('evidence').append(copyBox(box));

  const theory = TRV.drawer({ drawer, open: $('infoBtn'), close: $('closeInfo') });
  const appEl = $('app');
  function syncDrawerModal() {
    if (!drawer.hidden) {
      appEl.inert = true;
      appEl.setAttribute('aria-hidden', 'true');
      clock.pause();
    } else {
      // TRV.drawer first tries to focus the opener while its parent is still inert.
      const wasInert = appEl.inert;
      appEl.inert = false;
      appEl.removeAttribute('aria-hidden');
      if (wasInert) $('infoBtn').focus({ preventScroll: true });
    }
  }
  new MutationObserver(syncDrawerModal).observe(drawer, { attributes: true, attributeFilter: ['hidden'] });
  syncDrawerModal();
  drawer.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key.toLowerCase() === 'e') theory.close();
  });
  document.addEventListener('keydown', event => {
    if (drawer.hidden || event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const targets = [...drawer.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')]
      .filter(el => el.tabIndex >= 0 && !el.matches(':disabled') && !el.closest('[inert]') &&
        el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
    const first = targets[0], last = targets.at(-1), active = document.activeElement;
    if (!targets.length) { event.preventDefault(); $('closeInfo').focus(); return; }
    if (!drawer.contains(active) || active === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }, true);

  function inspect(open) {
    $('inspector').classList.toggle('inspector-open', open);
    $('inspectBtn').setAttribute('aria-expanded', String(open));
  }
  $('inspectBtn').addEventListener('click', () => inspect(!$('inspector').classList.contains('inspector-open')));

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (theory.isOpen()) return;
    if (e.key === 'Escape') {
      if ($('inspector').classList.contains('inspector-open')) {
        inspect(false);
        $('inspectBtn').focus({ preventScroll: true });

      }
      return;
    }
    if (e.target.closest('input, select, textarea, [contenteditable="true"]')) return;
    const key = e.key.toLowerCase();
    const space = e.code === 'Space' || key === ' ';
    if (space && !e.target.closest('button, a')) {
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
      if (!e.repeat) theory.open();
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
