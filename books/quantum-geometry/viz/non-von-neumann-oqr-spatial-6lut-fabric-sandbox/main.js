const EDVAC = 'edvac-385bus-257pc-vs-chairtile64-1tick';
const LUT = 'oqr0-u64-equals-native-6lut-sram-0x82d7';
const MESH = 'pc-free-spatialmesh3-asynchronous-confluence';
const FABRIC = 'two-stage-enclave-to-3d-chair44-fabric';
const MATRIX = 'five-paradigm-architecture-comparison-matrix';

const presets = {
  [EDVAC]: {
    title: ['中央总线与原位 ChairTile64', 'Central bus vs. in-place ChairTile64'],
    note: ['比较玩具虚拟机的 64 格取反扫描与寄存器中驻留字的一次按位取反。', 'Compare the toy VM’s 64-cell complement sweep with one bitwise complement of a resident word.'],
    still: 'end'
  },
  [LUT]: {
    title: ['两条 NAND 锥与逻辑 6-LUT', 'Two NAND cones, one logical 6-LUT'],
    note: ['点选或拖过 INIT 方格，也可翻转地址位。比较同一引脚顺序下两条 NAND 锥与逻辑 INIT 的输出。', 'Click or drag across INIT cells, or toggle the address bits. Compare both NAND cones with the logical INIT in the same pin order.'],
    figureNote: ['点选或拖过 INIT 方格，也可拖动进度条。比较两条 NAND 锥与逻辑 INIT 的输出。', 'Click or drag across INIT cells, or scrub the timeline to compare both NAND cones with the logical INIT.'],
    still: 'end'
  },
  [MESH]: {
    title: ['无 PC 的三瓦片异步合流', 'PC-free asynchronous three-tile confluence'],
    note: ['在可靠传递与公平调度的模型中，两种唤醒次序抵达共同不动点。切换 C 的墙体查看结果。', 'Trace two wake orders to a common fixed point in the model with reliable delivery and fair scheduling. Toggle wall C to compare outcomes.'],
    figureNote: ['拖动进度条，沿 schedA 逐步观察三个瓦片如何到达共同不动点。', 'Scrub through schedA to see the three tiles reach the shared fixed point.'],
    still: 'end'
  },
  [FABRIC]: {
    title: ['寄存器飞地 → 三维代数织构', 'Register enclave → 3D algebraic fabric'],
    note: ['从寄存器中的驻留字运算切换到拟议的 FPGA / Chair44 集成方案。', 'Switch from register-resident word operations to the proposed FPGA / Chair44 integration.'],
    figureNote: ['拖动进度条，对比寄存器驻留字运算与拟议的 FPGA / Chair44 集成。', 'Scrub to compare register-resident operations with the proposed FPGA / Chair44 integration.'],
    still: 'end'
  },
  [MATRIX]: {
    title: ['五种计算范式 · 五个维度', 'Five computing paradigms · five dimensions'],
    note: ['选择维度，比较五种架构的控制、几何、算术、同像性与验证。', 'Select a dimension to compare control, geometry, arithmetic, homoiconicity and verification across five architectures.'],
    figureNote: ['拖动进度条，逐列比较五种架构的控制、几何、算术、同像性与验证。', 'Scrub across columns to compare the five architectures by control, geometry, arithmetic, homoiconicity and verification.'],
    still: 'end'
  }
};
const presetIds = Object.keys(presets);
const indices = Array.from({ length: 64 }, (_, i) => i);
const ALL = (1n << 64n) - 1n;
const bit = (i) => 1n << BigInt(i);
const u64 = (word) => word & ALL;
const has = (word, i) => (word & bit(i)) !== 0n;
const hex = (word) => '0x' + u64(word).toString(16).toUpperCase().padStart(16, '0');
const coordinates = (i) => [i & 3, (i >> 2) & 3, i >> 4];
const popcount = (word) => {
  let count = 0n;
  for (let rest = word; rest; rest &= rest - 1n) count++;
  return count;
};
const pack = (words) => words.reduce((word, value, i) => word | ((value & 1n) << BigInt(i)), 0n);
const rawData = (value) => ({ kind: 'rawData', value });
const instrLoadInd = Object.freeze({ kind: 'instrLoadInd' });
const program = [instrLoadInd, { kind: 'instrTransform' }, { kind: 'instrStoreInd' }, { kind: 'instrIncJumpLt' }, { kind: 'instrHalt' }];
const initialWord = 0x0123456789ABCDEFn;

// The instruction and data words share the same address space. Every fetch,
// indirect load and indirect store crosses the one central bus.
class VonNeumannVM {
  constructor(word = initialWord) {
    this.mem = [...program, ...indices.map((i) => rawData((word >> BigInt(i)) & 1n))];
    this.pc = 0n;
    this.ptr = 5n;
    this.acc = 0n;
    this.bus = 0n;
    this.fetches = 0n;
    this.pcTransitions = 0n;
    this.lastFetchedPC = null;
    this.halted = false;
    this.fault = false;
    this.lastAccess = 0n;
  }

  read(address) {
    this.bus++;
    this.lastAccess = address;
    return this.mem[Number(address)];
  }

  store(address, value) {
    this.bus++;
    this.lastAccess = address;
    this.mem[Number(address)] = rawData(value);
  }

  step() {
    if (this.halted || this.fault) return;
    const opcode = this.read(this.pc);
    if (this.lastFetchedPC !== null && this.lastFetchedPC !== this.pc) this.pcTransitions++;
    this.lastFetchedPC = this.pc;
    this.fetches++;
    switch (opcode.kind) {
      case 'instrLoadInd': {
        const word = this.read(this.ptr);
        if (word.kind !== 'rawData') {
          this.fault = true;
          break;
        }
        this.acc = word.value;
        this.pc++;
        break;
      }
      case 'instrTransform':
        this.acc ^= 1n;
        this.pc++;
        break;
      case 'instrStoreInd':
        this.store(this.ptr, this.acc);
        this.pc++;
        break;
      case 'instrIncJumpLt':
        this.ptr++;
        this.pc = this.ptr < 69n ? 0n : 4n;
        break;
      case 'instrHalt':
        this.halted = true;
        break;
      default:
        this.fault = true;
    }
  }

  // This optional demonstration is outside the complement sweep. The toy
  // decoder rejects a data word when the demonstration fetches it as code.
  corruptPointer() {
    this.ptr = 0n;
    this.acc = 99n;
    this.store(this.ptr, this.acc);
    this.pc = 0n;
    this.halted = false;
    this.step();
  }

  snapshot() {
    return {
      pc: this.pc, ptr: this.ptr, acc: this.acc, bus: this.bus,
      fetches: this.fetches, pcTransitions: this.pcTransitions,
      lastAccess: this.lastAccess, halted: this.halted, fault: this.fault,
      instruction: this.mem[0], word: pack(this.mem.slice(5).map((cell) => cell.value))
    };
  }
}

function runVM(corrupt) {
  const vm = new VonNeumannVM();
  const frames = [vm.snapshot()];
  while (!vm.halted && !vm.fault) {
    vm.step();
    frames.push(vm.snapshot());
  }
  if (corrupt) {
    vm.corruptPointer();
    frames.push(vm.snapshot());
  }
  return frames;
}

const chairTick = (word) => u64(~word);
const chairOut = chairTick(initialWord);

// OrthoLisp atoms occupy bits 0..2. Bit 3 distinguishes operator polarity.
const klein = (operator) => ({ datum: 3n, value: 3n | (operator ? bit(3) : 0n) });

// Each cone has its own OQR-0 wire array. Constants occupy 0–1, the six
// characteristic input bitstreams occupy 2–7, and NAND gates append wires.
class OQR0 {
  constructor() {
    this.inputs = Array.from({ length: 6 }, (_, i) =>
      indices.reduce((word, m) => word | (has(BigInt(m), i) ? bit(m) : 0n), 0n));
  }

  cone(distributed) {
    const wires = [0n, ALL, ...this.inputs];
    const [i0, i1, i2, i3, i4, i5] = [2, 3, 4, 5, 6, 7];
    const gates = [];
    const nand = (a, b) => {
      const output = wires.length;
      wires.push(u64(~(wires[a] & wires[b])));
      gates.push({ a, b, output });
      return output;
    };
    const xor = (a, b) => {
      const p = nand(a, b);
      return nand(nand(a, p), nand(b, p));
    };
    const and = (a, b) => {
      const p = nand(a, b);
      return nand(p, p);
    };
    const mux = (s, a, b) => nand(nand(s, a), nand(nand(s, s), b));
    const parity = xor(i1, i2);
    const product = and(i3, i4);
    const output = distributed
      ? mux(i0, xor(parity, i5), xor(product, i5))
      : xor(mux(i0, parity, product), i5);
    return { wires, gates, output, word: wires[output] };
  }
}

const oqr = new OQR0();
const cone1 = oqr.cone(false);
const cone2 = oqr.cone(true);

// Evaluate a logical 64:1 selector independently of the NAND circuits.
// Level 0 contains the logical INIT bits, least address first.
function logicalLUT(word, address) {
  const levels = [indices.map((i) => (word >> BigInt(i)) & 1n)];
  for (let level = 0; level < 6; level++) {
    const previous = levels[level];
    const choice = Number((address >> BigInt(level)) & 1n);
    levels.push(Array.from({ length: previous.length / 2 }, (_, i) => previous[2 * i + choice]));
  }
  return { levels, out: levels[6][0] };
}

// Build the logical INIT word from the scalar expression, independently of
// the two gate lists, then check both OQR-0 cones at every address.
const lutInit = indices.reduce((word, m) => {
  const [i0, i1, i2, i3, i4, i5] = Array.from({ length: 6 }, (_, i) => (BigInt(m) >> BigInt(i)) & 1n);
  return word | (((i0 ? i1 ^ i2 : i3 & i4) ^ i5) << BigInt(m));
}, 0n);
const lutMatches = indices.reduce((count, m) => {
  const out = logicalLUT(lutInit, BigInt(m)).out;
  return count + (out === ((cone1.word >> BigInt(m)) & 1n) && out === ((cone2.word >> BigInt(m)) & 1n) ? 1n : 0n);
}, 0n);

const wallA = 0x2222222222222222n;
const wallB = 0n;
const wallC = 0x0000000F0FD000F0n;
const wallCPrime = 0x00F000F000D000F0n;
const initialMesh = [0x0000080000000000n, 0n, 0x0000000000200000n];
const meshEdges = [[0, 1, 42], [1, 2, 42], [2, 0, 0]];
const schedA = [0, 1, 2, 0, 1, 2, 0, 1, 2];
const schedB = [2, 2, 0, 0, 1, 1, 2, 1, 0];

// Saturate the six-neighbour flood within one 4×4×4 tile. Boundary
// masks prevent carry and wraparound across rows or planes.
function localClosure(seed, wall) {
  const open = u64(~wall);
  let curr = seed & open;
  while (true) {
    const adjacent = ((curr & 0x7777777777777777n) << 1n) |
      ((curr & 0xEEEEEEEEEEEEEEEEn) >> 1n) |
      ((curr & 0x0FFF0FFF0FFF0FFFn) << 4n) |
      ((curr & 0xFFF0FFF0FFF0FFF0n) >> 4n) |
      (curr << 16n) | (curr >> 16n);
    const next = (curr | adjacent) & open;
    if ((next ^ curr) === 0n) return next;
    curr = next;
  }
}

class SpatialMesh3 {
  constructor(alternateWall) {
    this.walls = [wallA, wallB, alternateWall ? wallCPrime : wallC];
    this.words = initialMesh.slice();
    this.active = 0n;
    this.silent = 0n;
  }

  // Wake a tile from its local state and incoming neighbour ports.
  // The schedule is supplied by the experiment, not a global program counter.
  wake(tile) {
    const curr = this.words[tile];
    let incoming = curr;
    for (const [a, b, port] of meshEdges) {
      if (tile === a && has(this.words[b], port) || tile === b && has(this.words[a], port)) incoming |= bit(port);
    }
    const next = localClosure(incoming, this.walls[tile]);
    const remainder = next ^ curr;
    if (remainder === 0n) this.silent++;
    else {
      this.active++;
      this.words[tile] = next;
    }
    return this.snapshot(tile, remainder);
  }

  snapshot(tile = -1, remainder = 0n) {
    return { words: this.words.slice(), tile, remainder, active: this.active, silent: this.silent };
  }
}

function runMesh(alternateWall, schedule) {
  const mesh = new SpatialMesh3(alternateWall);
  const frames = [mesh.snapshot()];
  for (const tile of schedule) frames.push(mesh.wake(tile));
  const final = frames.at(-1);
  const postActive = mesh.active;
  // A sweep over all local transition functions proves this state is fixed
  // under any further sequence of these same wake events.
  for (const tile of [0, 1, 2]) mesh.wake(tile);
  return { walls: mesh.walls, frames, final, after: mesh.active - postActive };
}

const dimensions = [
  ['控制与时间', 'Control & time'],
  ['存储与几何', 'Memory & geometry'],
  ['算术与逻辑', 'Arithmetic & logic'],
  ['同像性与安全', 'Homoiconicity & safety'],
  ['验证与综合', 'Verification & synthesis']
];
const architectures = [
  {
    name: ['经典冯·诺依曼', 'Classical Von Neumann'], short: 'VN', role: 'gold',
    values: [
      ['串行 PC／取指译码', 'Serial PC / fetch-decode'],
      ['一维存储与中央总线', 'Linear memory and central bus'],
      ['进位 ALU 与浮点运算', 'Carry ALU and floating-point arithmetic'],
      ['机器设计决定共享内存字的解释方式', 'Machine design determines shared-memory word interpretation'],
      ['以独立工具验证执行结果', 'Separate tools verify execution']
    ]
  },
  {
    name: ['数据流 / FPGA', 'Dataflow / FPGA'], short: 'FPGA', role: 'cyan',
    values: [
      ['同步时钟或令牌数据流', 'Synchronous clock or token dataflow'],
      ['分布式 BRAM 与可配置互连', 'Distributed BRAM and configurable routing'],
      ['器件提供 LUT 与进位逻辑', 'Device-specific LUTs and carry logic'],
      ['配置位定义处理数据的电路', 'Configuration bits define the circuit that processes data'],
      ['逻辑等价核对后进行器件布局与布线', 'Logical equivalence checks, then device placement and routing']
    ]
  },
  {
    name: ['神经形态 / 模拟 PIM', 'Neuromorphic / Analog PIM'], short: 'PIM', role: 'red',
    values: [
      ['事件脉冲 / 模拟演化', 'Event spikes / analog evolution'],
      ['局部突触 / 电导交叉阵列', 'Local synapses / conductance crossbars'],
      ['积分 / 模拟乘加', 'Integration / analog multiply-accumulate'],
      ['权重与激活在物理上分离', 'Weights and activations are physically separate'],
      ['模拟漂移限制位精确核对', 'Analog drift limits bit-exact checks']
    ]
  },
  {
    name: ['量子 QPU', 'Quantum QPU'], short: 'QPU', role: 'violet',
    values: [
      ['外部经典脉冲序列', 'External classical pulse sequencer'],
      ['低温量子比特阵列', 'Cryogenic qubit lattice'],
      ['幺正门 / 投影测量', 'Unitary gates / projective measurement'],
      ['未知量子态不可克隆', 'Unknown quantum states cannot be cloned'],
      ['稠密态模拟与完整层析的成本可指数增长', 'Dense simulation and full tomography can have exponential cost']
    ]
  },
  {
    name: ['OQRC / OQR-0 空间织构', 'OQRC / OQR-0 spatial fabric'], short: 'OQR-0', role: 'active',
    values: [
      ['无 PC · 局部余量检查', 'PC-free local residual check'],
      ['ChairAddr64 与原位 ChairTile64', 'ChairAddr64 and in-place ChairTile64'],
      ['正交布线、Posit[X] 保留进位与 PrimeZeck64 无进位', 'Orthogonal wiring, Posit[X] carry-save and carry-free PrimeZeck64'],
      ['OrthoLisp-64 · 52+12 位语法树 · Klein 位 3', 'OrthoLisp-64 · 52+12-bit AST · Klein bit 3'],
      ['OQR-0 生成同序逻辑 6-LUT INIT', 'OQR-0 yields the same-order logical 6-LUT INIT']
    ]
  }
];

// Batched, lit solid geometry using the book's shared WebGL runtime.
// All floating-point values below are display coordinates only.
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
  function prism(role, center, axes, address) {
    if (!batches.has(role)) batches.set(role, { vertices: [], faces: [] });
    const batch = batches.get(role);
    const offset = batch.vertices.length;
    for (const corner of cubeCorners) {
      batch.vertices.push(axes.reduce((p, axis, i) => add(p, scale(axis, corner[i])), center));
    }
    if (address !== undefined) {
      batch.addresses ??= [];
      batch.addresses[batch.faces.length / cubeFaces.length] = address;
    }
    for (const face of cubeFaces) batch.faces.push(face.map((i) => i + offset));
  }
  function box(role, center, [width, depth, height], address) {
    prism(role, center, [[width / 2, 0, 0], [0, depth / 2, 0], [0, 0, height / 2]], address);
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

function board(g, center, width, depth, role = 'base') {
  g.box(role, add(center, [0, 0, -0.16]), [width, depth, 0.32]);
  for (const x of [-1, 1]) {
    for (const y of [-1, 1]) {
      g.box('edge', add(center, [x * (width / 2 - 0.2), y * (depth / 2 - 0.2), 0.06]), [0.24, 0.24, 0.14]);
    }
  }
}

// A 4³ tile. Slice gaps expose the 64 individual sites, including walls.
function tile(g, center, size, word, walls = 0n, ports = [], changed = 0n) {
  const spacing = size / 4;
  board(g, add(center, [0, 0, -spacing * 2]), size + spacing * 0.4, size + spacing * 0.4);
  const points = [];
  for (const i of indices) {
    const [x, y, z] = coordinates(i);
    const p = add(center, [(x - 1.5) * spacing, (y - 1.5) * spacing, (z - 1.5) * spacing]);
    points.push(p);
    const role = has(walls, i) ? 'red' : ports.includes(i) ? 'gold' : has(changed, i) ? 'white' : has(word, i) ? 'active' : 'idle';
    const edge = spacing * (has(walls, i) ? 0.64 : 0.87);
    g.box(role, p, [edge, edge, edge]);
    if (ports.includes(i)) {
      g.box(has(word, i) ? 'active' : 'base', add(p, [0, 0, edge / 2 + 0.035]), [edge * 0.48, edge * 0.48, 0.07]);
    }
  }
  return points;
}

function vmGeometry(g, frame) {
  board(g, [0, 0, 0], 8.2, 8.5);
  for (const i of indices) {
    const p = [(i % 8 - 3.5) * 0.83, (Math.floor(i / 8) - 2) * 0.68, 0.24];
    const current = BigInt(i + 5) === frame.lastAccess;
    g.box(current ? 'gold' : has(frame.word, i) ? 'cyan' : 'idle', p, [0.71, 0.57, 0.36]);
  }
  const cpu = [0, -3.15, 0.75];
  g.box('violet', cpu, [3.2, 1.38, 1.25]);
  for (let i = 0; i < 5; i++) {
    const selected = BigInt(i) === frame.pc;
    g.box(i === 0 && frame.fault ? 'red' : selected ? 'gold' : 'violet',
      [(i - 2) * 1.25, 3.15, 0.48], [1.07, 0.85, 0.82]);
  }
  for (let i = 0; i < 4; i++) {
    const y = -2.28 + i * 0.12;
    g.link(frame.fault ? 'red' : 'gold', [-3.6, y, 0.6], [3.6, y, 0.6], 0.07);
  }
  g.link('gold', cpu, [0, -2.12, 0.6], 0.28);
  g.link('gold', [-3.6, -2.12, 0.6], [-3.6, 3.15, 0.6], 0.25);
  for (let i = 0; i < 8; i++) {
    g.link('edge', [(i - 3.5) * 0.83, -2.12, 0.6], [(i - 3.5) * 0.83, 2.55, 0.6], 0.06);
  }
  for (let i = 0; i < 6; i++) {
    g.box('white', [(-2.5 + i) * 0.4, -3.15, 1.41], [0.21, 0.65, 0.07]);
  }
}

function inPlaceGeometry(g, frame, operator) {
  const word = frame > 0 ? chairOut : initialWord;
  tile(g, [0, 0.65, 2.35], 5, word);
  board(g, [0, -3.2, 0], 5.8, 1.18);
  for (let i = 0; i < 4; i++) {
    const value = klein(operator).value;
    g.box(i === 3 ? 'violet' : has(value, i) ? 'active' : 'idle', [(i - 1.5) * 1.25, -3.2, i === 3 ? 0.6 : 0.32], [1.05, 0.9, i === 3 ? 1.2 : 0.64]);
  }
  g.link('violet', [1.875, -3.2, 1.2], [1.875, -2.12, 2.1], 0.16);
}

// Draw each logical INIT bit and every MUX in the illustrative selector.
function lutGeometry(g, address, interactive) {
  board(g, [0, 0, 0], 8, 8);
  const evalTree = logicalLUT(lutInit, BigInt(address));
  let points = indices.map((i) => {
    const p = [(i % 8 - 3.5) * 0.91, (Math.floor(i / 8) - 3.5) * 0.91, 0.25];
    g.box(i === address ? 'gold' : has(lutInit, i) ? 'cyan' : 'idle', p, [0.77, 0.77, 0.41], interactive ? i : undefined);
    return p;
  });
  for (let level = 1; level <= 6; level++) {
    const next = [];
    for (let i = 0; i < points.length / 2; i++) {
      const p = add(midpoint(points[2 * i], points[2 * i + 1]), [0, 0, 0.65]);
      const selected = i === address >> level;
      const child = (address >> (level - 1)) & 1;
      for (let branch = 0; branch < 2; branch++) {
        g.link(selected && branch === child ? 'gold' : 'edge', points[2 * i + branch], p, selected && branch === child ? 0.13 : 0.055);
      }
      const role = selected ? 'gold' : evalTree.levels[level][i] ? 'active' : 'idle';
      g.box(role, p, [0.38, 0.38, 0.35]);
      // Mark the two inputs to the logical selector.
      for (const dx of [-0.19, 0.19]) {
        g.box(selected ? 'gold' : 'violet', add(p, [dx, 0, -0.16]), [0.14, 0.30, 0.14]);
      }
      next.push(p);
    }
    points = next;
  }
  g.box(evalTree.out ? 'active' : 'idle', add(points[0], [0, 0, 0.45]), [0.74, 0.74, 0.43]);
}

// The gate layout is topologically layered and each of its edges is an
// actual NAND operand in the same gate list used by the evaluator.
function coneGeometry(g, cone, address) {
  const inputWires = 8;
  const depths = Array(inputWires).fill(0);
  for (const { a, b, output } of cone.gates) depths[output] = 1 + Math.max(depths[a], depths[b]);
  const layers = Array.from({ length: Math.max(...depths) + 1 }, () => []);
  depths.forEach((depth, i) => layers[depth].push(i));
  const points = [];
  const width = 5.3;
  board(g, [0, 0, 0], width, 2.7);
  for (const [depth, layer] of layers.entries()) {
    for (const [index, node] of layer.entries()) {
      const x = (index - (layer.length - 1) / 2) * Math.min(0.95, width / layer.length);
      points[node] = [x, (node % 2 ? 0.28 : -0.28), 0.55 + depth * 1.02];
    }
  }
  for (const { a, b, output } of cone.gates) {
    for (const input of new Set([a, b])) g.link(has(cone.wires[input], address) ? 'cyan' : 'edge', points[input], points[output], 0.085);
  }
  points.forEach((p, i) => {
    const isGate = i >= inputWires;
    const role = i === cone.output ? 'gold' : has(cone.wires[i], address) ? 'active' : isGate ? 'violet' : 'idle';
    g.box(role, p, isGate ? [0.69, 0.61, 0.55] : [0.65, 0.70, 0.44]);
    if (isGate) g.box('white', add(p, [0, -0.3, 0]), [0.18, 0.08, 0.18]);
  });
}

function meshGeometry(g, frame, simulation, schedule) {
  const centers = [[-3.7, -0.85, 1.68], [0, 1.85, 1.68], [3.7, -0.85, 1.68]];
  board(g, [0, 0, -0.25], 11.6, 6.9);
  const points = centers.map((p, i) =>
    tile(g, p, 3.15, frame.words[i], simulation.walls[i], i === 1 ? [42] : [0, 42], frame.tile === i ? frame.remainder : 0n));
  for (const [a, b, port] of meshEdges) {
    const p = points[a][port], q = points[b][port];
    const role = has(frame.words[a], port) && has(frame.words[b], port) ? 'gold' : 'edge';
    const pa = add(p, [0, 0, 1.25]), qa = add(q, [0, 0, 1.25]);
    g.link(role, p, pa, 0.13);
    g.link(role, pa, qa, 0.13);
    g.link(role, qa, q, 0.13);
  }
  schedule.forEach((tileId, i) => {
    const event = simulation.frames[i + 1];
    const role = i >= Number(frame.active + frame.silent) ? 'idle' : event.remainder ? 'active' : 'violet';
    g.box(role, [(i - 4) * 1.13, -2.9, 0.12 + tileId * 0.12], [0.9, 0.44, 0.22 + tileId * 0.24]);
  });
  if (frame.tile >= 0) g.box(frame.remainder ? 'gold' : 'violet', add(centers[frame.tile], [0, 0, -1.71]), [3.4, 3.4, 0.13]);
}

function enclaveGeometry(g, stage) {
  board(g, [0, 0, 0], 8.8, 5.4);
  const count = stage === 0 ? 1 : 8;
  for (let lane = 0; lane < 8; lane++) {
    const p = [(lane % 4 - 1.5) * 2, (Math.floor(lane / 4) - 0.5) * 2.1, 1.12];
    if (lane < count) tile(g, p, 1.83, u64(initialWord << BigInt(lane)));
    else g.box('idle', add(p, [0, 0, -0.86]), [1.85, 1.85, 0.25]);
  }
  for (let i = 0; i < 8; i++) {
    g.box(i < count ? 'gold' : 'idle', [(i - 3.5) * 0.85, -2.45, 0.18], [0.65, 0.28, 0.36]);
  }
}

// A schematic six-face LUT contact on each seven-cell chair skeleton.
// Keys illustrate local interlocking contacts; no physical placement claim.
function chairFabricGeometry(g, stage) {
  board(g, [0, 0, 0], 8.9, 7.6);
  const colors = ['cyan', 'active', 'violet', 'gold'];
  const pitch = 1.58;
  for (let octant = 0; octant < 8; octant++) {
    const [ox, oy, oz] = [octant & 1, (octant >> 1) & 1, (octant >> 2) & 1];
    const offset = stage < 2 ? [0, 0, 1.55] : [(ox - 0.5) * 4.05, (oy - 0.5) * 3.65, 1.55 + oz * 3.5];
    if (stage < 2 && octant !== 0) continue;
    for (let cell = 0; cell < 7; cell++) {
      const local = [(cell & 1) - 0.5, ((cell >> 1) & 1) - 0.5, ((cell >> 2) & 1) - 0.5];
      const p = add(offset, scale(local, pitch));
      const role = colors[(octant + Math.floor(octant / 4)) % colors.length];
      g.box(role, p, [1.43, 1.43, 1.43]);
      for (const axis of [0, 1, 2]) {
        const d = [0, 0, 0];
        d[axis] = 0.77;
        const size = [0.46, 0.46, 0.46];
        size[axis] = 0.20;
        g.box('gold', add(p, d), size);
      }
      if (cell === 6) {
        g.box('white', add(p, [0, 0, 0.76]), [0.56, 0.56, 0.12]);
        for (const i of [-1, 0, 1]) {
          g.box('gold', add(p, [i * 0.2, -0.39, 0.77]), [0.12, 0.19, 0.1]);
          g.box('gold', add(p, [i * 0.2, 0.39, 0.77]), [0.12, 0.19, 0.1]);
        }
      }
    }
  }
}

function matrixGeometry(g, selected) {
  // A categorical 5×5 comparison, with one row per architecture.
  // The slab heights carry selection only, never a numerical ranking.
  board(g, [0, 0, 0], 12.65, 9.3);
  architectures.forEach((arch, row) => {
    for (let dim = 0; dim < 5; dim++) {
      const p = [(dim - 2) * 2.17, (row - 2) * 1.64, 0.33];
      const active = dim === selected;
      g.box(active ? arch.role : 'idle', p, [1.92, 1.38, active ? 0.58 : 0.35]);
      const z = active ? 0.55 : 0.43;
      if (row === 0) {
        g.box(arch.role, add(p, [-0.44, 0, z]), [0.55, 0.83, 0.28]);
        g.box(arch.role, add(p, [0.48, 0, z]), [0.65, 0.9, 0.22]);
        g.link('gold', add(p, [-0.17, 0, z]), add(p, [0.16, 0, z]), 0.13);
      } else if (row === 1 || row === 2) {
        for (const x of [-0.43, 0, 0.43]) {
          for (const y of [-0.25, 0.25]) {
            g.box(arch.role, add(p, [x, y, z]), [0.30, 0.32, row === 1 ? 0.31 : 0.13]);
          }
          if (row === 2) g.link(arch.role, add(p, [x, -0.42, z]), add(p, [x, 0.42, z]), 0.06);
        }
        if (row === 2) {
          for (const y of [-0.25, 0.25]) g.link('red', add(p, [-0.61, y, z]), add(p, [0.61, y, z]), 0.06);
        }
      } else if (row === 3) {
        for (const x of [-0.45, 0.45]) g.box(arch.role, add(p, [x, 0, z]), [0.31, 0.31, 0.38]);
        g.link(arch.role, add(p, [-0.45, 0, z]), add(p, [0.45, 0, z]), 0.10);
      } else {
        for (let k = 0; k < 7; k++) {
          g.box(arch.role, add(p, [((k & 1) - 0.5) * 0.5, (((k >> 1) & 1) - 0.5) * 0.5, z + (k >> 2) * 0.31]), [0.45, 0.45, 0.29]);
        }
      }
      if (active) g.box('white', add(p, [0, -0.5, 0.64]), [1.2, 0.12, 0.08]);
    }
    const y = (row - 2) * 1.64;
    g.box(arch.role, [-5.8, y, 0.35], [0.65, 1.38, 0.70]);
    g.link(arch.role, [-5.8, y, 0.35], [5.3, y, 0.35], 0.11);
  });
}

// Fit each of the compared objects to its own part of the stage while
// keeping a common orbit camera and preserving the geometry's proportions.
function drawScenes(sc, scenes, colors, stage, captions) {
  const { W, H, unit, cx, cy } = sc;
  const { yaw, pitch } = sc.cam;
  const right = [Math.cos(yaw), -Math.sin(yaw), 0];
  const up = [Math.sin(yaw) * Math.sin(pitch), Math.cos(yaw) * Math.sin(pitch), Math.cos(pitch)];
  const top = TRV.thumbMode ? 4 : stage.querySelector('.hud-tl').offsetHeight + 16;
  const bottom = TRV.thumbMode ? 4 : Math.max(34, stage.querySelector('.hud-bl').offsetHeight + 13);
  const height = Math.max(50, H - top - bottom);
  const stacked = W < 460 && height > W * 0.9;
  const gap = 8;
  let handlePoints = [];
  let slots;
  if (scenes.length === 3 && !stacked) {
    // The full INIT/MUX hierarchy occupies half the view. Each cone
    // receives a dedicated, tall view alongside it.
    slots = [[0, top, W * 0.50, height], [W * 0.50, top, W * 0.25, height], [W * 0.75, top, W * 0.25, height]];
  } else {
    slots = scenes.map((_, i) => stacked
      ? [0, top + i * height / scenes.length, W, height / scenes.length]
      : [i * W / scenes.length, top, W / scenes.length, height]);
  }
  captions.forEach((caption, i) => { caption.hidden = i >= scenes.length; });
  scenes.forEach((scene, i) => {
    const [left, y, width, slotHeight] = slots[i];
    const x = left + width / 2;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const { vertices } of scene.geometry.batches.values()) {
      for (const p of vertices) {
        const [px, py] = sc.p(p);
        minX = Math.min(minX, px);
        maxX = Math.max(maxX, px);
        minY = Math.min(minY, py);
        maxY = Math.max(maxY, py);
      }
    }
    const labelHeight = TRV.thumbMode ? 0 : 24;
    const factor = Math.min((width - gap) / (maxX - minX), Math.max(20, slotHeight - labelHeight - 4) / (maxY - minY));
    const centerY = y + (slotHeight + labelHeight) / 2;
    const shift = add(
      scale(right, (x - cx - factor * ((minX + maxX) / 2 - cx)) / unit),
      scale(up, (cy - centerY + factor * ((minY + maxY) / 2 - cy)) / unit)
    );
    const transform = (p) => add(shift, scale(p, factor));
    for (const [role, batch] of scene.geometry.batches) {
      const vertices = batch.vertices.map(transform);
      sc.poly(i + '-' + role, { vertices, faces: batch.faces }, { color: colors[role] });
      if (role === 'gold' && batch.addresses) {
        const firstFace = batch.addresses.indexOf(scene.address) * cubeFaces.length;
        const faces = batch.faces.slice(firstFace, firstFace + cubeFaces.length);
        // Prefer the top face and fall back to a visible side when the board turns.
        handlePoints = [faces[1], ...faces.slice(2), faces[0]].map(([a, , b]) => sc.p(midpoint(vertices[a], vertices[b])));
      }
    }
    captions[i].style.left = x + 'px';
    captions[i].style.top = y + 10 + 'px';
    captions[i].style.maxWidth = Math.max(50, width - 4) + 'px';
    captions[i].textContent = scene.caption;
    if (!TRV.thumbMode) {
      for (const [key, p, text] of scene.labels || []) {
        sc.tag(i + '-' + key, transform(p), text, 'backed');
      }
    }
  });
  return handlePoints;
}

function mount() {
  const { TRV } = window;
  const { L, kit } = TRV;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const lutHandle = $('lutHandle');
  const range = $('lam');
  const tau = $('tau');
  const root = document.documentElement;
  const camera = { yaw: -0.40, pitch: 0.82 };
  const captions = [$('laneA'), $('laneB'), $('laneC')];
  const colorNames = {
    gold: '--amber', cyan: '--cyan', active: '--scene-active', violet: '--violet', red: '--magenta',
    white: '--ink', idle: '--scene-idle', base: '--scene-base', edge: '--scene-edge'
  };
  const colors = Object.fromEntries(Object.entries(colorNames).map(([role, name]) => [role, TRV.css(name)]));
  const state = { preset: EDVAC, corrupt: false, operator: false, alternateWall: false, schedule: 'A' };
  const controlIds = { [EDVAC]: 'vmControls', [LUT]: 'lutControls', [MESH]: 'meshControls', [FABRIC]: 'fabricControls', [MATRIX]: 'matrixControls' };
  const sweep = runVM(false);
  const lengths = { [EDVAC]: sweep.length - 1, [LUT]: 63, [MESH]: schedA.length, [FABRIC]: 2, [MATRIX]: dimensions.length - 1 };
  let vm = sweep;
  let meshA = runMesh(false, schedA);
  let meshB = runMesh(false, schedB);
  let displayed = -1;
  let previousFocus;
  let lutBatches;
  function hitAddress(hit) {
    if (!lutBatches || !hit?.id.startsWith('0-')) return undefined;
    return lutBatches.get(hit.id.slice(2))?.addresses?.[Math.floor(hit.face / cubeFaces.length)];
  }
  const sc = kit.solid(stage, {
    ...camera, canvas: $('cv'), wheel: false, onChange: () => paint(),
    onPick: (ev) => state.preset === LUT && !!lutBatches && hitAddress(sc.hit(ev)) !== undefined,
    onDrag(ev) {
      const address = state.preset === LUT && lutBatches ? hitAddress(sc.hit(ev)) : undefined;
      if (address !== undefined) setFrame(address);
    }
  });

  const addressButtons = Array.from({ length: 6 }, (_, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.addEventListener('click', () => setFrame(Number(BigInt(displayed) ^ bit(i))));
    $('addressBits').append(button);
    return button;
  });
  const setText = (el, value) => {
    const text = String(value);
    if (el.textContent !== text) el.textContent = text;
  };
  const choose = (container, attribute, value) => {
    for (const button of $(container).querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset[attribute] === String(value)));
    }
  };
  const selectedMesh = () => state.schedule === 'A' ? meshA : meshB;
  const meshWord = (words) => words.map(hex).join('\n');

  function drawFrame() {
    const frame = displayed;
    const a = geometry();
    const b = geometry();
    const c = geometry();
    let scenes;
    lutBatches = null;
    if (state.preset === EDVAC) {
      const vmFrame = vm[Math.min(frame, vm.length - 1)];
      vmGeometry(a, vmFrame);
      inPlaceGeometry(b, frame, state.operator);
      scenes = [
        { geometry: a, caption: 'VonNeumannVM', labels: [
          ['cpu', [0, -3.15, 1.5], 'CPU'], ['code', [0, 3.15, 1.02], 'mem[0…4]'],
          ['data', [0, 1.1, 0.64], 'mem[5…68]']
        ] },
        { geometry: b, caption: 'ChairTile64 · OrthoLisp-64', labels: [
          ['bit3', [1.875, -3.2, 1.3], 'bit 3']
        ] }
      ];
    } else if (state.preset === LUT) {
      lutGeometry(a, frame, !TRV.still);
      if (!TRV.still) lutBatches = a.batches;
      coneGeometry(b, cone1, frame);
      coneGeometry(c, cone2, frame);
      scenes = [
        { geometry: a, address: frame, caption: 'INIT · 64:1 MUX' },
        { geometry: b, caption: 'cone1 · ' + L('线 ', 'wire ') + cone1.output },
        { geometry: c, caption: 'cone2 · ' + L('线 ', 'wire ') + cone2.output }
      ];
    } else if (state.preset === MESH) {
      const sim = selectedMesh();
      meshGeometry(a, sim.frames[frame], sim, state.schedule === 'A' ? schedA : schedB);
      scenes = [{ geometry: a, caption: 'SpatialMesh3 · sched' + state.schedule, labels: [
        ['A', [-3.7, -0.85, 3.5], 'tileA'],
        ['B', [0, 1.85, 3.5], 'tileB'],
        ['C', [3.7, -0.85, 3.5], 'tileC']
      ] }];
    } else if (state.preset === FABRIC) {
      enclaveGeometry(a, frame);
      chairFabricGeometry(b, frame);
      scenes = [
        { geometry: a, caption: L('阶段 1 · 寄存器', 'Stage 1 · Registers') },
        { geometry: b, caption: L('拟议阶段 2 · Chair44', 'Stage 2 proposal · Chair44') }
      ];
    } else {
      matrixGeometry(a, frame);
      scenes = [{ geometry: a, caption: L(...dimensions[frame]), labels: [
        ...architectures.map((arch, row) => [arch.short, [-5.8, (row - 2) * 1.64, 0.86], arch.short]),
        ...[['控制', 'Control'], ['几何', 'Geometry'], ['算术', 'Logic'], ['同像', 'Code'], ['验证', 'Verify']].map((name, dim) => ['dim' + dim, [(dim - 2) * 2.17, -4.3, 0.12], L(...name)])
      ] }];
    }
    sc.begin();
    const handlePoints = drawScenes(sc, scenes, colors, stage, captions);
    sc.end();
    const point = handlePoints.find(([x, y, depth]) => {
      const hit = sc.hitAt(x, y);
      return hitAddress(hit) === frame && Math.abs(hit.depth - depth) < 0.001;
    });
    lutHandle.hidden = !point;
    if (point) {
      lutHandle.style.left = point[0] + 'px';
      lutHandle.style.top = point[1] + 'px';
    }
  }

  const paint = kit.painter(drawFrame);
  const leg = {
    [EDVAC]: [['gold', '总线 / PC', 'Bus / PC'], ['cyan', '数据位', 'Data bit'], ['active', '原位置位', 'In-place bit'], ['violet', '指令 / Klein 位 3', 'Instruction / Klein bit 3'], ['red', '损坏', 'Corruption']],
    [LUT]: [['gold', '选中路径', 'Selected path'], ['cyan', 'INIT 置位', 'INIT bit 1'], ['active', '门输出 1', 'Gate output 1'], ['violet', '选择器输入 / 门输出 0', 'Selector input / gate output 0']],
    [MESH]: [['active', '活跃位', 'Active bit'], ['red', '墙体', 'Wall'], ['gold', '端口 0 / 42', 'Port 0 / 42'], ['violet', '静默唤醒', 'Silent wake']],
    [FABRIC]: [['cyan', '局部状态', 'Local state'], ['active', '计算位', 'Compute bit'], ['gold', '榫卯端口', 'Keystone port']],
    [MATRIX]: architectures.map((arch) => [arch.role, ...arch.name])
  };

  function stageLabels() {
    setText($('stageTitle'), L(...presets[state.preset].title));
    setText($('passNumber'), L('实验 ', 'Experiment ') + (presetIds.indexOf(state.preset) + 1) + ' / 5');
    $('lutComparison').hidden = state.preset !== LUT;
    $('legend').replaceChildren(...leg[state.preset].map(([role, zh, en]) => {
      const span = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.style.backgroundColor = colors[role];
      span.append(swatch, L(zh, en));
      return span;
    }));
    root.dataset.activePreset = state.preset;
    const numerical = [EDVAC, LUT, MESH].includes(state.preset);
    const readoutTier = $('readoutTier');
    readoutTier.classList.toggle('num', numerical);
    readoutTier.classList.toggle('model', !numerical);
    setText(readoutTier.querySelector('.ok'), numerical ? 'NUM' : 'MODEL');
  }

  // Each key has a stable DOM ID for inspecting the precise simulation value.
  function showRows(rows) {
    $('readouts').replaceChildren(...rows.map(([id, label, value]) => {
      const entry = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.id = id;
      dd.textContent = String(value);
      entry.append(dt, dd);
      return entry;
    }));
  }

  function render(frame, force = false) {
    if (frame === displayed && !force) return;
    displayed = frame;
    const max = String(clock.max);
    if (range.max !== max) range.max = max;
    range.value = String(frame);
    setText(tau, frame + ' / ' + max);
    let rows, equation, result;
    let failure = false;
    if (state.preset === EDVAC) {
      const base = sweep.at(-1);
      const current = vm[frame];
      const selected = klein(state.operator);
      failure = current.fault;
      equation = base.bus + L(' 次总线传输 / ', ' bus transfers / ') + base.fetches
        + L(' 次取指 / ', ' fetches / ') + base.pcTransitions + L(' 次 PC 地址转换', ' PC address transitions');
      result = failure ? L('注入故障', 'Injected fault') + ' · mem[0] = rawData(99)' : L('驻留 u64 · 一次 ~w', 'Resident u64 · one ~w');
      rows = [
        ['busTransfers', L('中央总线总次数', 'Central bus transfers'), base.bus],
        ['instructionFetches', L('取指次数', 'Instruction fetches'), base.fetches],
        ['pcTransitions', L('PC 地址转换次数', 'PC address transitions'), base.pcTransitions],
        ['vmMemory', L('取反扫描的不相交地址区间', 'Disjoint ranges in the complement sweep'), 'mem[0..4] · 5\nmem[5..68] · 64'],
        ['vmProgress', L('当前总线传输 / 取指 / PC 地址转换', 'Current bus transfers / fetches / PC address transitions'), current.bus + ' / ' + current.fetches + ' / ' + current.pcTransitions],
        ['vmPointer', 'ptr / PC / ACC', current.ptr + ' / ' + current.pc + ' / ' + current.acc],
        ['mem0', 'mem[0]', current.instruction.kind === 'rawData' ? 'rawData(' + current.instruction.value + ')' : current.instruction.kind],
        ['vmStatus', L('虚拟机状态', 'VM state'), current.fault ? L('取指失败', 'Decode fault') : current.halted ? L('停机', 'Halted') : L('执行', 'Executing')],
        ['chairOps', L('驻留字按位取反 ~w', 'Resident word complements ~w'), 1],
        ['chairBus', L('驻留格数据加载与存储', 'Resident cell data loads and stores'), 0],
        ['chairWord', 'ChairTile64 ' + L('输出', 'output'), hex(chairOut)],
        ['vmWord', L('虚拟机当前数据', 'Current VM data'), hex(current.word)],
        ['kleinPolarity', 'Klein bit 3', '0x' + selected.value.toString(16).toUpperCase().padStart(2, '0') + ' · ' + (state.operator ? L('算符', 'operator') : L('数据', 'data'))],
        ['kleinPayload', L('位 0–2 保持', 'Bits 0–2 preserved'), '0x' + selected.datum.toString(16)]
      ];
    } else if (state.preset === LUT) {
      const m = BigInt(frame);
      const tree = logicalLUT(lutInit, m);
      const bits = Array.from({ length: 6 }, (_, i) => has(m, i) ? '1' : '0');
      const cone1Bit = Number(has(cone1.word, frame));
      const cone2Bit = Number(has(cone2.word, frame));
      equation = 'MUX(i₀, i₁⊕i₂, i₃∧i₄) ⊕ i₅';
      result = 'INIT ' + hex(lutInit) + ' · ' + lutMatches + '/64 · NUM';
      setText($('lutComparison'), `m=${frame} · cone1=${cone1Bit} · cone2=${cone2Bit} · INIT[m]=${tree.out}`);
      rows = [
        ['cone1Word', 'cone1 · ' + cone1.gates.length + ' NAND · ' + L('线 ', 'wire ') + cone1.output, hex(cone1.word)],
        ['cone2Word', 'cone2 · ' + cone2.gates.length + ' NAND · ' + L('线 ', 'wire ') + cone2.output, hex(cone2.word)],
        ['lutInit', L('逻辑 6-LUT INIT', 'Logical 6-LUT INIT'), hex(lutInit)],
        ['popcount', 'popcount', popcount(lutInit)],
        ['lutMatches', L('同一输入引脚顺序下的一致性', 'Matches in the same input pin order'), lutMatches + '/64'],
        ['wireLayout', L('各锥的 OQR-0 线数组', 'Separate OQR-0 wire arrays'), L('0–1 常量 · 2–7 输入 i₀…i₅ · 8 起 NAND', '0–1 constants · 2–7 inputs i₀…i₅ · NANDs from 8')],
        ['lutBits', 'm · i₅…i₀', frame + ' · ' + bits.slice().reverse().join('')],
        ['lutOut', 'INIT[m] / cone1 / cone2', [tree.out, cone1Bit, cone2Bit].join(' / ')],
        ['muxStages', L('逻辑 MUX 层数 / 个数', 'Logical MUX levels / count'), tree.levels.length - 1 + ' / ' + tree.levels.slice(1).reduce((n, level) => n + level.length, 0)],
        ['cone2Formula', L('分配形式', 'Distributed form'), 'MUX(i₀, (i₁⊕i₂)⊕i₅, (i₃∧i₄)⊕i₅)']
      ];
      $('lutAddress').value = frame;
      setText($('addressValue'), frame);
      addressButtons.forEach((button, i) => {
        setText(button, 'i' + i + ' = ' + bits[i]);
        button.setAttribute('aria-pressed', String(bits[i] === '1'));
      });
    } else if (state.preset === MESH) {
      const sim = selectedMesh();
      const current = sim.frames[frame];
      const equal = meshA.final.words.every((word, i) => word === meshB.final.words[i]);
      equation = L('(next ^ curr) == 0 · 当前输入下局部稳定', '(next ^ curr) == 0 · Local stability for current inputs');
      result = equal ? L('合流 · ', 'Confluence · ') + sim.after + L(' 后续活跃', ' subsequent active') : L('终态差异', 'Final state mismatch');
      failure = !equal;
      rows = [
        ['meshFixed', L('共同不动点 A / B / C', 'Shared fixed point A / B / C'), meshWord(sim.final.words)],
        ['schedA', L('schedA 活跃 / 静默', 'schedA active / silent'), meshA.final.active + ' / ' + meshA.final.silent],
        ['schedB', L('schedB 活跃 / 静默', 'schedB active / silent'), meshB.final.active + ' / ' + meshB.final.silent],
        ['postActive', L('后续活跃次数 A / B', 'Subsequent active A / B'), meshA.after + ' / ' + meshB.after],
        ['meshCurrent', L('当前 A / B / C', 'Current A / B / C'), meshWord(current.words)],
        ['remainder', 'next ^ curr', hex(current.remainder)],
        ['wallA', 'wallA', hex(wallA)],
        ['wallB', 'wallB', hex(wallB)],
        ['wallC', 'wallC', hex(sim.walls[2])],
        ['meshInit', 'init (A, B, C)', meshWord(initialMesh)],
        ['scheduleA', 'schedA', '[' + schedA.join(',') + ']'],
        ['scheduleB', 'schedB', '[' + schedB.join(',') + ']'],
        ['meshPorts', L('双向连接', 'Bidirectional ports'), 'A↔B / B↔C · bit 42\nC↔A · bit 0']
      ];
    } else if (state.preset === FABRIC) {
      equation = L('寄存器驻留字运算 → 拟议 FPGA / Chair44 集成', 'Register-resident ops → proposed FPGA / Chair44 integration');
      result = ['u64 · 64 bit', 'AVX-512 · 8 × ChairTile64', L('阶段 2 · 拟议集成', 'Stage 2 · Proposed integration')][frame];
      rows = [
        ['fabricStage', L('架构阶段', 'Architecture stage'), result],
        ['scalarWidth', L('商品寄存器字宽', 'Commodity register width'), 'u64 · 64 bit'],
        ['simdWidth', 'AVX-512', '512 bit'],
        ['simdTiles', L('并行瓦片数', 'Parallel tile count'), 512n / 64n],
        ['carryFree', L('无进位字运算', 'Carry-free word operations'), 'AND / XOR / NOT / masked shifts'],
        ['chairCells', L('椅形骨架单元', 'Chair skeleton cells'), '2³ − 1 = 7'],
        ['lutConfig', L('局部 LUT 的逻辑 INIT 位数', 'Local LUT logical INIT bits'), 1n << 6n],
        ['fabricPorts', L('局部输入', 'Local inputs'), '6 · x± / y± / z±'],
        ['fabricNote', 'OPEN', L('物理网格、3D-IC 布线拥塞、非单调仲裁及外设 I/O 桥仍是开放问题。', 'Physical mesh, 3D-IC wire congestion, non-monotone arbitration and peripheral I/O bridges remain open.')]
      ];
      choose('fabricChoices', 'fabric', frame);
    } else {
      equation = L('当前比较维度', 'Comparison dimension') + ' · ' + L(...dimensions[frame]);
      result = '5 × 5 · MODEL';
      rows = architectures.map((arch, i) => ['architecture' + i, L(...arch.name), L(...arch.values[frame])]);
      $('dimensionSelect').value = frame;
    }
    setText($('equation'), equation);
    setText($('stageResult'), result);
    $('stageResult').dataset.mismatch = String(failure);
    showRows(rows);
    paint();
  }

  // Keep fractional playback time in the clock. The transport and scene use
  // the same completed frame, so the native range never rounds time ahead.
  const clock = kit.clock({
    play: $('play'), max: lengths[EDVAC], keys: false, rate: 32,
    onChange: (value) => render(Math.floor(value))
  });

  function setFrame(frame) {
    clock.pause();
    clock.set(frame);
  }

  range.addEventListener('input', () => setFrame(range.valueAsNumber));

  lutHandle.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setFrame(displayed + step);
  });

  function controls() {
    for (const id of Object.values(controlIds)) $(id).hidden = id !== controlIds[state.preset];
    $('corruptPtr').setAttribute('aria-pressed', String(state.corrupt));
    $('kleinToggle').setAttribute('aria-pressed', String(state.operator));
    $('wallToggle').setAttribute('aria-pressed', String(state.alternateWall));
    choose('scheduleChoices', 'schedule', state.schedule);
    $('dimensionSelect').replaceChildren(...dimensions.map((dimension, i) => new Option(L(...dimension), i)));
  }

  const cards = kit.cards($('presets'), {
    presets,
    notes: Object.fromEntries(Object.entries(presets).map(([id, { note, figureNote }]) =>
      [id, TRV.figure && figureNote ? figureNote : note])),
    noteEl: $('presetNote'), tour: $('tour'),
    onPick(preset) {
      clock.pause();
      state.preset = preset;
      Object.assign(sc.cam, camera);
      controls();
      stageLabels();
      const max = preset === EDVAC ? vm.length - 1 : lengths[preset];
      clock.setMax(max, true);
      clock.rate = Math.max(0.65, max / 8);
      clock.set(max, true);
      render(max, true);
    }
  });

  $('corruptPtr').addEventListener('click', () => {
    clock.pause();
    state.corrupt = !state.corrupt;
    vm = runVM(state.corrupt);
    controls();
    clock.setMax(vm.length - 1, true);
    clock.set(vm.length - 1, true);
    render(vm.length - 1, true);
  });
  $('kleinToggle').addEventListener('click', () => {
    state.operator = !state.operator;
    controls();
    render(displayed, true);
  });
  $('lutAddress').addEventListener('input', (event) => setFrame(Number(event.target.value)));
  $('wallToggle').addEventListener('click', () => {
    clock.pause();
    state.alternateWall = !state.alternateWall;
    meshA = runMesh(state.alternateWall, schedA);
    meshB = runMesh(state.alternateWall, schedB);
    controls();
    clock.set(9, true);
    render(9, true);
  });
  kit.chips($('scheduleChoices'), 'schedule', (schedule) => {
    state.schedule = schedule;
    render(displayed, true);
  });
  kit.chips($('fabricChoices'), 'fabric', (value) => setFrame(Number(value)));
  $('dimensionSelect').addEventListener('change', (event) => setFrame(Number(event.target.value)));

  function reset() {
    clock.pause();
    state.corrupt = false;
    state.operator = false;
    state.alternateWall = false;
    state.schedule = 'A';
    vm = sweep;
    meshA = runMesh(false, schedA);
    meshB = runMesh(false, schedB);
    controls();
    clock.setMax(lengths[state.preset], true);
    clock.set(0, true);
    render(0, true);
  }
  $('rew').addEventListener('click', reset);
  $('step').addEventListener('click', () => setFrame(displayed + 1));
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
  const inspector = $('inspector');
  const inspectBtn = $('inspectBtn');
  const infoBtn = $('infoBtn');
  function inspect(open) {
    const focusWasInside = inspector.contains(document.activeElement);
    inspector.classList.toggle('inspector-open', open);
    inspectBtn.setAttribute('aria-expanded', String(open));
    if (open) infoBtn.focus({ preventScroll: true });
    else if (focusWasInside) inspectBtn.focus({ preventScroll: true });
  }
  inspectBtn.addEventListener('click', () => inspect(!inspector.classList.contains('inspector-open')));

  const drawer = $('drawer');
  let axiomMeasurement;
  async function showAxiomProvenance() {
    // The preview and publisher both serve the resolved lock alongside the pinned links.
    const scope = $('axiomScope');
    scope.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch('../assets/trureturing.json');
      if (!response.ok) return;
      const lock = await response.json();
      if (lock?.schema !== 'trureturing-books.lock.v1' || (lock.mode ?? 'frozen-state') !== 'frozen-state'
          || !/^[0-9a-f]{40}$/.test(lock.commit)) return;

      const links = [...scope.querySelectorAll('a[data-lean-gid]')];
      const pinnedSource = `https://github.com/${lock.repo}/blob/${lock.commit}/`;
      const measured = links.every((link) => {
        const declaration = lock.declarations?.[link.dataset.leanGid];
        return link.href.startsWith(pinnedSource) && declaration?.kind === 'theorem'
          && Array.isArray(declaration.axioms) && declaration.axioms.length === 0;
      });
      if (links.length !== 8 || !measured) return;
      const provenance = $('axiomProvenance');
      setText(provenance.querySelector('code'), lock.commit);
      provenance.hidden = false;
    } catch {
      // A missing or unreadable measurement leaves the declaration links usable on their own.
    } finally {
      scope.removeAttribute('aria-busy');
    }
  }

  function openDrawer() {
    if (TRV.figure || drawer.open) return;
    clock.pause();
    previousFocus = document.activeElement;
    drawer.hidden = false;
    drawer.showModal();
    axiomMeasurement ??= showAxiomProvenance();
  }
  function closeDrawer() {
    drawer.close();
    drawer.hidden = true;
  }
  infoBtn.addEventListener('click', openDrawer);
  $('closeInfo').addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (event) => { if (event.target === drawer) closeDrawer(); });
  drawer.addEventListener('close', () => {
    previousFocus?.focus({ preventScroll: true });
  });

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (drawer.open) {
      if (key === 'escape' || key === 'e') {
        event.preventDefault();
        closeDrawer();
      }
      return;
    }
    if (key === 'escape') {
      if (inspector.classList.contains('inspector-open')) inspect(false);
      else if (stage.classList.contains('is-expanded')) expand(false);
      return;
    }
    if (event.target.closest('input, select, textarea, [contenteditable="true"]')) return;
    const space = key === ' ' || event.code === 'Space';
    if (space) {
      if (event.target.closest('button')) return;
      event.preventDefault();
      if (!event.repeat && !TRV.still) clock.toggle();
      return;
    }
    if (/^[1-5]$/.test(key)) {
      event.preventDefault();
      if (!event.repeat) cards.pick(presetIds[Number(key) - 1]);
    } else if (key === 'r') {
      event.preventDefault();
      reset();
    } else if (key === 'e') {
      event.preventDefault();
      if (!event.repeat) openDrawer();
    } else if (key === 's' || key === 'arrowright' || key === 'arrowleft') {
      event.preventDefault();
      setFrame(displayed + (key === 'arrowleft' ? -1 : 1));
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });
  TRV.onLang(() => {
    stageLabels();
    controls();
    render(displayed, true);
  });

  if (TRV.still) stage.classList.add('still');
  cards.pick(cards.initial(EDVAC));
  TRV.hudFit();
  window.__VIZ_API__ = Object.freeze({
    presets: Object.freeze([...presetIds]),
    getState: () => ({
      ...state, frame: displayed, playing: clock.playing, lang: TRV.lang(),
      theme: root.dataset.theme, embed: TRV.embed
    }),
    renderNow: () => { sc.refresh(); paint.now(); }
  });
  window.TRV_THUMB = async () => {
    await kit.ready();
    paint.now();
  };
}

mount();
