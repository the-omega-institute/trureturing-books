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
    note: ['两条锥指向同一地址。下方独立的 Klein 环只改变算符极性，地址和真值均不变。', 'Both cones feed one address. The separate Klein ring changes operator polarity while the address and truth table stay fixed.'],
    figureNote: ['点选或拖过 INIT 方格，也可拖动进度条。比较两条 NAND 锥与逻辑 INIT 的输出。', 'Click or drag across INIT cells, or scrub the timeline to compare both NAND cones with the logical INIT.'],
    still: 'end'
  },
  [MESH]: {
    title: ['无 PC 的三砖合流', 'PC-free tile confluence'],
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
    title: ['五种架构的差异', 'Five architectures'],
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
    this.transfer = 'READY';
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
    this.transfer = 'FETCH';
    const opcode = this.read(this.pc);
    if (this.lastFetchedPC !== null && this.lastFetchedPC !== this.pc) this.pcTransitions++;
    this.lastFetchedPC = this.pc;
    this.fetches++;
    if (opcode.kind === 'instrLoadInd' || opcode.kind === 'instrStoreInd') {
      this.emit();
      this.transfer = opcode.kind === 'instrLoadInd' ? 'LOAD' : 'STORE';
    }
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
    this.transfer = 'STORE';
    this.store(this.ptr, this.acc);
    this.emit();
    this.pc = 0n;
    this.halted = false;
    this.step();
  }

  snapshot() {
    return {
      pc: this.pc, ptr: this.ptr, acc: this.acc, bus: this.bus,
      fetches: this.fetches, pcTransitions: this.pcTransitions,
      transfer: this.transfer, fetched: this.lastFetchedPC, lastAccess: this.lastAccess, halted: this.halted, fault: this.fault,
      instruction: this.mem[0], word: pack(this.mem.slice(5).map((cell) => cell.value))
    };
  }
}

function runVM(corrupt) {
  const vm = new VonNeumannVM();
  const frames = [vm.snapshot()];
  vm.emit = () => frames.push(vm.snapshot());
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
    name: ['经典冯·诺依曼', 'Classical Von Neumann'], short: 'VN', role: 'white',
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
      ['正交布线、Posit[X] 保留进位，PrimeZeck64 各素数轴之间无进位', 'Orthogonal wiring, Posit[X] carry-save, and PrimeZeck64 with no carries between prime axes'],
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
  return { batches, box };
}

function processor(g, current, queue, waiting, width, top, height, C, text, L) {
  const narrow = width < 240;
  const mid = width / 2, span = width * 0.84, left = mid - span / 2;
  const y = f => top + f * height;
  const radius = Math.min(span / 14, height * 0.066);
  const selected = Number(current.fetched ?? current.pc);
  const pc = i => left + (i + 0.5) * span / 5;
  const address = Number(current.lastAccess);
  const target = address < 5 ? pc(address) : left + (address - 4.5) * span / 64;
  const end = address < 5 ? y(0.31) : y(0.82);
  const line = (pts,color,width = 1.5) => g.line(pts,color,{width});
  const label = narrow ? 10 : 12;
  text(mid, y(0.055), 'PC ' + selected + ' · ' + current.pcTransitions + L(' 次变化', ' changes'), C.white);
  line([[pc(0), y(0.19)], [pc(4), y(0.19)]], C.violet, 2.5);
  for (let i = 0; i < 5; i++) {
    const color = current.fault && i === 0 ? C.red : selected === i ? C.gold : C.violet;
    g.dot(pc(i), y(0.19), color, radius, {ring:true, width:2.3});
    g.dot(pc(i), y(0.19), C.base, radius - 1);
    text(pc(i), y(0.19), i, color, label);
  }
  text(mid, y(0.315), 'mem[0…4]', C.violet);
  const busX = mid - span * 0.19;
  const packetY = y(0.55);
  const color = current.fault ? C.red : C.gold;
  for (const sign of [-1, 1]) {
    const edge = mid + sign * span / 2;
    const rim = busX + sign * Math.min(11, span * 0.06);
    line([[edge,y(0.39)], [rim,y(0.445)], [rim,y(0.69)], [edge,y(0.785)]], C.cyan, 1.7);
    line([[edge,y(0.39)], [edge,y(0.19)], [pc(sign > 0 ? 4 : 0),y(0.19)]], C.violet, 1.5);
  }
  line([[left,y(0.39)],[left+span,y(0.39)]], C.violet);
  line([[left,y(0.785)],[left+span,y(0.785)]], C.cyan);
  line([[busX,y(0.385)], [busX,y(0.74)]], C.edge, 7);
  line([[busX,y(0.385)], [busX,y(0.74)]], C.white, 1);
  const outbound = current.transfer === 'STORE';
  g.arrow([busX,packetY], [busX,y(outbound ? 0.74 : 0.385)], { color, width: 2.3 });
  if (current.bus) {
    const route = address < 5 ? [[busX,y(0.385)], [target,y(0.385)], [target,end]]
      : [[busX,y(0.74)], [target,y(0.74)], [target,end]];
    if (address >= 5) line(route, color);
    g.rect(busX-6,packetY-6,busX+6,packetY+6,color,{alpha:1});
  }
  const x = mid + span * 0.18;
  text(x, y(0.48), current.transfer + ' [' + address + ']', color, label);
  queue.forEach(({transfer}, i) => {
    const a = x + (i - 4) * span * 0.052;
    g.rect(a,y(0.56),a+span*0.037,y(0.62),transfer === 'FETCH' ? C.violet : C.cyan,{alpha:waiting ? 0.95 : 0.65});
  });
  text(x, y(0.67), waiting ? L('待传 ', 'Queued ') + waiting : L('最近 ', 'Last ') + queue.length, C.white, label);
  for (const i of indices) {
    const x = left + i * span / 64;
    const selected = address === i + 5;
    g.rect(x,y(selected ? 0.76 : 0.80), x + span * 0.012, y(0.9), selected ? color : has(current.word,i) ? C.cyan : C.edge, {alpha:1});
  }
  text(mid, y(0.958), 'RAM · mem[5…68]', C.cyan);
}

function trafficPlot(cv, sweep, current, C) {
  if (!cv.clientWidth) return;
  const max = Number(sweep.at(-1).bus), n = Number(sweep.at(-1).fetches);
  const g = TRV.kit.plot(cv, {x:[0,n], y:[0,max], pad:[32,82,11,14]});
  const path = sweep.map(s => [Number(s.fetches), Number(s.bus)]);
  g.axes({yTicks:[0,max], frame:false});
  g.line(path, C.cyan,{width:2});
  g.hline(0,C.active,{width:3});
  const [x,y] = path[Math.min(max, Number(current.bus))];
  g.vline(x,C.gold);
  g.dot(x,y,C.gold,3.5);
  g.text(n,max,'VM · ' + max,C.cyan,{dx:10});
  g.text(n,0,'~w · 0',C.active,{dx:10});

  g.text(n,0,n,C.white,{align:'right',dy:9});
}

// NAND gates use wire numbers from the evaluator. The first two rows of
// each fan start at i1/i2 and i3/i4, the selector and i5 enter separately.
function coneLayout(cone, side) {
  const base = [[0,0],[0,4],[0,2],[0,-2],[0,-4],[0,-0.95],
    [1,3],[2,4],[2,2],[3,3],[1,-3],[2,-3]];
  const tail = cone === cone1
    ? [[4,2.3],[3,0],[4,-2.2],[5,0.8],[6,-0.5],[7,0.8],[7,-1.85],[8,0]]
    : [[4,1.8],[5,3.3],[5,0.9],[6,2.3],[4,-1.8],[5,-0.9],[5,-3.3],[6,-2.3],[7,1.9],[6,0],[7,-1.9],[8,0]];
  const layout = [];
  base.concat(tail).forEach(([depth,z], i) => {
    layout[i+2] = [side * (4-depth), (i%2 ? 1 : -1)*0.35, z];
  });
  return layout;
}

function architecturePlot(g, id, frame, top, h, C, text, caption, L) {
  const W = g.W, small = W < 500;
  if (id === FABRIC) {
    const a = W * 0.25, b = W * 0.75;
    caption(0,a,L('阶段 1 · 寄存器','1 · Registers'),W*0.45);
    caption(1,b,L('拟议阶段 2 · FPGA','2 · FPGA proposal'),W*0.47);
    const y = top + h * 0.56;
    const span = W * 0.39;
    const spacing = Math.min(21,h*0.064);
    const lanes = frame === 0 ? 1 : 8;
    text(a, y - 5 * spacing, lanes === 1 ? 'u64 · 1 × 64' : 'AVX-512 · 8 × 64',frame < 2 ? C.gold : C.white);
    for (let j = 0; j < 8; j++) {
      const py = y + spacing * (j-3.5);
      const word = u64(initialWord << BigInt(j));
      for (const i of indices) {
        const px = a + (i-32)*span/64;
        g.rect(px,py-spacing*0.35,px+span/84,py+spacing*0.35,has(word,i) ? C.cyan : C.edge,{alpha:j < lanes ? 1 : 0.16});
      }
    }
    text(a, y+5*spacing,'AND · XOR · NOT',C.cyan);
    g.arrow([0.46*W,y],[0.56*W,y], {color:frame === 2 ? C.gold : C.edge, width:3});
    const unit = Math.min(W*0.11,h*0.16);
    const sites = Array.from({length:7},(_,i) => {
      const x = (i&1)-0.5, v = ((i>>1)&1)-0.5, z = (i>>2)-0.5;
      return [b+unit*(x-0.63*v),y+unit*(z+0.35*x+0.38*v)];
    });
    sites.forEach((p,i) => {
      for (const n of [1,2,4]) if (!(i&n) && sites[i+n]) g.line([p,sites[i+n]],C.violet,{width:3});
    });
    sites.forEach(([x,py],i) => {
      const r = unit * 0.16;
      g.dot(x,py,C.active,r,{glow:frame===2 ? 6 : 0});
      g.dot(x,py,frame === 2 ? C.gold : C.white,r+2,{ring:true});
    });
    text(b, y-1.34*unit,'Chair44 · 2³ − 1',frame === 2 ? C.gold : C.white);
    text(b, y+1.34*unit,'6-LUT · x± y± z±',C.active);
    return;
  }
  const width = W / 5;
  const names = [['控制','Control'],['几何','Memory'],['逻辑','Logic'],['同像','Code'],['验证','Verify']];
  const terms = [
    ['PC','RAM','ALU','I + D','EDA'],
    ['CLK','BRAM','LUT','CFG','SAT'],
    ['Δt','Gᵢⱼ','MAC','W / x','ΔG'],
    ['RF','|q⟩','U','|ψ⟩','ρ'],
    ['Δ=0','4³','XOR','bit 3','INIT']
  ];
  const mid = top + h * 0.54;
  const radius = Math.min(width*0.34,h*0.19);
  for (let i=0; i<5; i++) {
    const x = width*(i+0.5), color = C[architectures[i].role];
    const px = dx => x + dx*radius, py = dy => mid + dy*radius;
    const line = pts => g.line(pts.map(([x,y])=>[px(x),py(y)]),color,{width:1.7});
    const dot = (u,v) => g.dot(px(u),py(v),color,Math.max(2.4,radius*0.105));
    const chosen = i===frame;
    text(x,top+12,L(...names[i]),chosen ? C.gold : C.white);
    g.line([[x-width*0.4,top+25],[x+width*0.4,top+25]],chosen ? C.gold : C.edge,{width:chosen?3:1});
    text(x,mid-radius*1.37,architectures[i].short,color,small?11:15);
    if (i===0) {
      for (let j=0;j<7;j++) line([[-0.95+j*0.31,0.5],[-0.95+j*0.31,0.95]]);
      g.arrow([px(0),py(-0.45)],[px(0),py(0.45)],{color,width:2.5});
      line([[-0.7,-0.5],[-0.7,-1],[0.7,-1],[0.7,-0.5],[-0.7,-0.5]]);
    } else if (i===1 || i===2) {
      for (const u of [-0.84,0,0.84]) {
        line([[u,-1],[u,1]]);
        line([[-1,u],[1,u]]);
        for (const v of [-0.84,0,0.84]) {
          if (i===1) g.rect(px(u-0.16),py(v-0.16),px(u+0.16),py(v+0.16),color,{alpha:1});
          else if (u!==v) dot(u,v);
        }
      }
    } else if (i===3) {
      for(const v of [-0.6,0,0.6]) line([[-1,v],[1,v]]);
      line([[-0.6,-0.6],[-0.6,0],[0.6,0],[0.6,0.6]]);
      dot(-0.6,-0.6); dot(0.6,0);
      for (const [u,v] of [[-0.6,0],[0.6,0.6]]) g.dot(px(u),py(v),color,radius*0.2,{ring:true});
    } else {
      for (const v of [-0.78,0,0.78]) {
        line([[-1,v],[0,v-0.24],[1,v],[0,v+0.24],[-1,v]]);
        for (const u of [-1,0,1]) dot(u,v);
      }
    }
    text(x,mid+radius*1.46,terms[i][frame],color,small?12:16);
  }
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
  const camera = { yaw: -0.52, pitch: 0.29 };
  const summary = document.querySelector('.formula-rail');
  if (TRV.figure || TRV.shot) $('legend').before(summary);
  const captions = [$('laneA'), $('laneB'), $('laneC')];
  const colorNames = {
    gold: '--amber', cyan: '--cyan', active: '--tr-blue', violet: '--violet', red: '--magenta',
    white: '--ink', idle: '--line-hot', base: '--stage-bg', edge: '--line-hot'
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
  let pulseThrough = 0;
  const kleinButton = $('kleinRing');
  let lutBatches;
  function hitAddress(hit) {
    if (!lutBatches || !hit?.id.startsWith('0-')) return undefined;
    return lutBatches.get(hit.id.slice(2))?.addresses?.[Math.floor(hit.face / cubeFaces.length)];
  }
  const sc = kit.solid(stage, {
    ...camera, canvas: $('cv'), wheel: false, onChange: () => paint(),
    onPick: (ev) => !sc.active() || state.preset === LUT && !!lutBatches && hitAddress(sc.hit(ev)) !== undefined,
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
    const id = state.preset, m = displayed, C = colors;
    const solid = id !== FABRIC && id !== MATRIX;
    sc.active(solid);
    stage.classList.toggle('still', !solid || TRV.still);
    const overlay = sc.overlay();
    overlay.hidden = !solid;
    const cv = solid ? overlay : $('cv');
    const W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) return;
    const g = kit.plot(cv, { x: [0, W], y: [H, 0], pad: [0, 0, 0, 0] });
    const thumb = TRV.thumbMode, narrow = W < 510;
    TRV.hudFit();
    const title = stage.querySelector('.hud-tl');
    const top = TRV.thumbMode ? 0 : title.offsetTop + title.offsetHeight + 12;
    const legend = $('legend');
    const showSummary = TRV.figure || TRV.shot;
    if (showSummary) summary.style.bottom = (legend.offsetHeight + 16) + 'px';
    const h = Math.max(96, (thumb ? H : (showSummary ? summary : legend).offsetTop - 8) - top);
    const text = (x, y, value, color = C.white, size = narrow ? 10 : 12, align = 'center') => {
      if (!thumb) g.text(x, y, String(value), color, { size, align });
    };
    captions.forEach(el => { el.hidden = true; });
    function caption(i, x, label, width, y = top + 10) {
      const el = captions[i];
      el.hidden = false;
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.maxWidth = width + 'px';
      el.textContent = label;
    }
    lutHandle.hidden = true;
    kleinButton.hidden = !TRV.figure || TRV.still || ![EDVAC,LUT].includes(id);
    lutBatches = null;
    if (!solid) {
      architecturePlot(g, id, m, top, h, C, text, caption, L);
      return;
    }
    sc.begin();
    const { yaw, pitch } = sc.cam;
    // One common orbit, independent centres in the screen plane. All wires,
    // hit targets and addresses use the same world coordinates as the solids.
    const right = [Math.cos(yaw), -Math.sin(yaw), 0];
    const up = [Math.sin(yaw) * Math.sin(pitch), Math.cos(yaw) * Math.sin(pitch), Math.cos(pitch)];
    const at = (x, y) => add(scale(right, (x - sc.cx) / sc.unit), scale(up, (sc.cy - y) / sc.unit));
    function fit(points, x, y, w, h, pad) {
      const r = Math.max(...points.map(p => Math.abs(sc.p(p)[0] - sc.cx))) + sc.unit * pad;
      const s = Math.max(...points.map(p => Math.abs(sc.p(p)[1] - sc.cy))) + sc.unit * pad;
      const factor = Math.min(w / r, h / s) / 2;
      const center = at(x, y);
      return { pos: p => add(center, scale(p, factor)), unit: factor };
    }
    function drawParts(shape, key, alpha = {}, quiet = false) {
      for (const [role, batch] of shape.batches) {
        const dim = quiet && role === 'active';
        sc.poly(key + '-' + role, batch, {
          color: dim ? C.edge : C[role], alpha: alpha[role], edges: dim ? C.active : undefined
        });
      }
    }
    function crystal(key, x, y, w, height, word, walls = 0n, delta = 0n, quiet = false) {
      const shape = geometry();
      const grid = indices.map(i => {
        const [u, v, layer] = coordinates(i);
        return [u - 1.5, v - 1.5, (layer - 1.5) * 1.86];
      });
      const { pos, unit } = fit(grid, x, y, w, height, 0.58);
      const points = grid.map(pos);
      for (const i of indices) {
        const wall = has(walls, i), select = id === LUT && m === i;
        const role = select ? 'gold' : wall ? 'red' : has(delta, i) ? 'white'
          : has(word, i) ? (id === LUT ? 'cyan' : 'active') : 'idle';
        const edge = wall ? [0.34, 0.82, 0.93] : select ? [0.77, 0.77, 0.56] : [0.72, 0.72, 0.52];
        shape.box(role, points[i], scale(edge, unit), i);
      }
      drawParts(shape, key, { idle: quiet ? 0.24 : 0.58, red: 0.78, active: quiet ? 0.84 : 1 }, quiet);
      if (id === LUT && !TRV.still) lutBatches = shape.batches;
      for (let layer = 0; layer < 4; layer++) {
        const border = [[-2,-2], [2,-2], [2,2], [-2,2]].map(([a,b]) => pos([a,b,(layer-1.5)*1.86-0.23]));
        sc.line(border, { close: true, color: C.cyan, width: 1, alpha: quiet ? 0.25 : 0.48 });
      }
      return points;
    }

    const margin = thumb ? 0 : 24;
    const foot = thumb ? 0 : Math.min(56, h * 0.19);
    const mid = top + (h + margin - foot) / 2;
    const room = Math.max(40, h - margin - foot - 10);
    if (id === EDVAC) {
      const current = vm[m];
      const c = W * 0.762;
      caption(0, W * 0.255, 'CPU · ' + current.bus + '/' + sweep.at(-1).bus, W * 0.48);
      caption(1, c, 'ChairTile64 · ' + Number(m > 0) + ' × ~w', W * 0.47);
      processor(g, current, m === vm.length-1 ? vm.slice(-9,-1) : vm.slice(m + 1, m + 9), vm.length - m - 1, W * 0.51, top + margin, h - margin, C, text, L);
      const pulse = !TRV.still && !TRV.reduceMotion && (m === 1 || m > 0 && m <= pulseThrough);
      const resident = crystal(0, c, mid, W * 0.405, room, m ? chairOut : initialWord, 0n, pulse ? ALL : 0n);
      if (m) {
        const pulseX = W * 0.539;
        const centers = [0,16,32,48].map(i => sc.p(midpoint(resident[i],resident[i+15]))[1]);
        const color = pulse ? C.white : C.cyan;
        g.line([[pulseX,centers[0]],[pulseX,centers[3]]], color,{ width:2 });
        for (const y of centers) {
          g.dot(pulseX,y,color,pulse ? 5 : 3,{glow:pulse ? 8 : 0});
          g.arrow([pulseX,y],[W * 0.585,y],{ color, width:1.7,headSize:6 });
        }
      }
      if (!thumb) text(c, top + h - foot + 3, L('64 位 · 搬运 0', '64 bits · 0 moves'), C.active);
      trafficPlot($('traffic'), sweep, current, C);
    } else if (id === LUT) {
      const width = W * 0.34;
      caption(1, W / 2, 'SRAM · m=' + m, width);
      const bits = crystal(0, W / 2, mid, width, room, lutInit);
      for (const [side, cone] of [[-1, cone1], [1, cone2]]) {
        const x = W / 2 + side * W * 0.35;
        caption(side < 0 ? 0 : 2, x, cone.gates.length + (narrow ? 'N · w' : ' NAND · w') + cone.output, W * 0.31);
        const network = geometry();
        const layout = coneLayout(cone, side);
        const { pos, unit } = fit(layout.slice(2), x, mid, W * 0.28 - 12, room, 0.38);
        const nodes = layout.map(pos);
        for (const { a, b, output } of cone.gates) {
          for (const input of new Set([a,b])) {
            sc.line([nodes[input], nodes[output]], {
              color: has(cone.wires[input], m) ? C.cyan : C.violet,
              alpha: has(cone.wires[input], m) ? 0.92 : 0.51, width: narrow ? 1 : 1.8
            });
          }
        }
        nodes.forEach((p, wire) => {
          const high = has(cone.wires[wire], m);
          const role = wire < 8 ? (high ? 'cyan' : 'idle') : high ? 'active' : 'violet';
          network.box(role, p, scale(wire < 8 ? [0.37,0.41,0.44] : [0.56,0.56,0.46], unit));
        });
        drawParts(network, side < 0 ? 'cone1' : 'cone2');
        const output = nodes[cone.output], target = bits[m];
        const bend = add(midpoint(output, target), scale(up, -side * room * 0.13 / sc.unit));
        sc.tube('wire' + cone.output, [output, bend, target], { color: C.gold, width: narrow ? 2 : 3.2, glow: 0.5 });
      }
    } else {
      const sim = selectedMesh(), current = sim.frames[m];
      const centers = [0.15, 0.5, 0.85].map(fraction => W * fraction);
      const points = centers.map((x, i) => {
        const changed = current.tile === i ? current.remainder : 0n;
        caption(i, x, ['A · x=1', L('B · 开放', 'B · open'), 'C · bit 21'][i], W * 0.30);
        return crystal(i, x, mid, W * 0.285, room * 0.81, current.words[i], sim.walls[i], changed, m && !changed);
      });
      const pinhole = points[2][21];
      const [holeX,holeY] = sc.p(pinhole);
      g.dot(holeX,holeY,C.white,narrow ? 4 : 7,{ring:true,width:2});
      g.dot(holeX,holeY,C.white,narrow ? 1.5 : 3);
      for (const [a,b,port] of meshEdges) {
        const p = points[a][port], q = points[b][port];
        const enabled = (current.tile === a || current.tile === b) && has(current.remainder, port);
        const color = !enabled ? C.edge : port ? C.cyan : C.violet;
        const height = mid + (port ? -1 : 1) * room * 0.43;
        const path = [p, at(centers[a], height), at(centers[b], height), q];
        const signal = { color, alpha: enabled ? 1 : 0.72, glow: enabled ? 0.8 : 0 };
        sc.tube('port-' + a, path, { ...signal, width: enabled ? (narrow ? 2.5 : 4) : 1.8 });
        for (const point of [p, q]) sc.bead(point, { r: narrow ? 3 : 5, ...signal });
        text((centers[a] + centers[b]) / 2, height + (port ? -9 : 9), 'bit ' + port, C.white);
      }
      if (!thumb) {
        for (const [i, run] of [meshA,meshB].entries()) {
          const label = 'sched' + 'AB'[i];
          const y = top + h - foot * (i ? 0.23 : 0.72);
          const size = narrow ? 10 : 12;
          const span = Math.min(380, W - 150);
          const left = W / 2 - span / 2;
          text(left - 8, y, label, state.schedule === 'AB'[i] ? C.gold : C.white, size, 'right');
          run.frames.slice(1).forEach(({tile, remainder}, j) => {
            const x = left + (j + 0.5) * span / 9;
            if (j + 1 === m && run === sim) g.dot(x, y, C.gold, size * 0.75, { ring: true });
            text(x, y, 'ABC'[tile], remainder ? C.cyan : C.violet, size);
          });
          text(left + span + 8, y, run.final.active + ' / ' + run.final.silent, C.white, size, 'left');
        }
      }
    }
    if ((id === LUT || id === EDVAC) && !thumb) {
      // A separate polarity demonstration. The half twist carries bit 3
      // only and is independent of the 6-LUT address.
      const x = id === LUT ? W / 2 : W * 0.745;
      const y = top + h - foot * 0.37;
      const radius = Math.min(foot * 0.42, W * 0.042);
      const position = at(x - (narrow ? 43 : 62), y);
      const strand = Array.from({ length: 97 }, (_, i) => {
        const t = Math.PI * i / 48;
        return add(position, scale([Math.cos(t), Math.sin(t), state.operator ? Math.sin(2*t) * 0.8 : 0], radius / sc.unit));
      });
      sc.tube('klein', strand, { color: state.operator ? C.cyan : C.violet, width: 3 });
      const value = klein(state.operator).value.toString(16).toUpperCase().padStart(2,'0');
      text(x + 16, y, 'Klein · 0x' + value, C.white);
      if (!kleinButton.hidden) {
        kleinButton.style.left = x + 'px';
        kleinButton.style.top = y + 'px';
        kleinButton.style.height = Math.max(24,foot * 0.72) + 'px';
        kleinButton.style.width = (narrow ? 122 : 164) + 'px';
        kleinButton.title = L('翻转 Klein 位 3','Flip Klein bit 3');
      }
    }
    sc.end();
    if (lutBatches) {
      const { faces, vertices } = lutBatches.get('gold');
      const point = faces.map(([a,,b]) => sc.p(midpoint(vertices[a], vertices[b]))).find(([x,y,d]) => {
        const hit = sc.hitAt(x, y);
        return hitAddress(hit) === m && Math.abs(hit.depth - d) < 0.001;
      });
      lutHandle.hidden = !point;
      if (point) {
        lutHandle.style.left = point[0] + 'px';
        lutHandle.style.top = point[1] + 'px';
      }
    }
  }

  const paint = kit.painter(drawFrame, [stage, $('traffic')]);
  const leg = {
    [EDVAC]: [['gold','当前传输','Current transfer'],['cyan','数据位','Data bit'],['active','原位置位','In-place bit'],['violet','指令','Code']],
    [LUT]: [['gold','同一地址','One address'],['cyan','置位','Bit 1'],['active','门输出 1','Gate output 1'],['violet','门输出 0','Gate output 0']],
    [MESH]: [['active','活跃位','Active bit'],['red','墙','Wall'],['cyan','活跃','Fire'],['violet','静默','Silent']],
    [FABRIC]: [['cyan','寄存器','Register'],['active','计算位','Compute bit'],['violet','局部连接','Links']],
    [MATRIX]: architectures.map((arch) => [arch.role, ...arch.name])
  };

  function stageLabels() {
    setText($('stageTitle'), L(...presets[state.preset].title));
    setText($('passNumber'), L('实验 ', 'Experiment ') + (presetIds.indexOf(state.preset) + 1) + ' / 5');
    $('lutComparison').hidden = state.preset !== LUT;
    $('legend').replaceChildren(...leg[state.preset].map(([role, zh, en]) => {
      const span = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.className = 'sw box';
      swatch.style.backgroundColor = colors[role];
      span.append(swatch, L(zh, en));
      return span;
    }));
    root.dataset.activePreset = state.preset;
    const numerical = [EDVAC, LUT, MESH].includes(state.preset);
    setText($('readoutTier'), numerical ? 'NUM' : 'MODEL');
  }

  // Each key has a stable DOM ID for inspecting the precise simulation value.
  function showRows(rows) {
    const visible = {
      [EDVAC]: ['vmProgress', 'vmPointer', 'vmStatus', 'vmWord', 'chairWord', 'kleinPolarity'],
      [LUT]: ['lutMatches', 'cone1Word', 'cone2Word', 'lutInit', 'popcount', 'lutOut'],
      [MESH]: ['meshFixed', 'schedA', 'schedB', 'meshCurrent', 'remainder', 'wallC'],
      [FABRIC]: ['fabricStage', 'simdTiles', 'carryFree', 'chairCells', 'lutConfig', 'fabricPorts'],
      [MATRIX]: architectures.map((_, i) => 'architecture' + i)
    }[state.preset];
    const entries = new Map(rows.map(([id, label, value]) => {
      const entry = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.id = id;
      dd.textContent = String(value);
      entry.append(dt, dd);
      if (id === (state.preset === MATRIX ? 'architecture4' : visible[0])) entry.className = 'key';
      else if (String(value).length > 12) entry.className = 'wide';
      return [id, entry];
    }));
    $('readouts').replaceChildren(...visible.map(id => entries.get(id)));
    $('details').replaceChildren(...[...entries].filter(([id]) => !visible.includes(id)).map(([, entry]) => entry));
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
      setText($('trafficMeta'), current.bus + ' / ' + current.fetches);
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
        ['vmProgress', L('传输 / 取指 / PC 跳变', 'Words / fetches / PC changes'), current.bus + ' / ' + current.fetches + ' / ' + current.pcTransitions],
        ['vmPointer', 'ptr / PC / ACC', current.ptr + ' / ' + current.pc + ' / ' + current.acc],
        ['mem0', 'mem[0]', current.instruction.kind === 'rawData' ? 'rawData(' + current.instruction.value + ')' : current.instruction.kind],
        ['vmStatus', L('虚拟机状态', 'VM state'), current.fault ? L('取指失败', 'Decode fault') : current.halted ? L('停机', 'Halted') : L('执行', 'Executing')],
        ['chairOps', L('驻留字按位取反 ~w', 'Resident word complements ~w'), Number(frame > 0)],
        ['chairBus', L('驻留格数据加载与存储', 'Resident cell data loads and stores'), 0],
        ['chairWord', 'ChairTile64 ' + L('输出', 'output'), hex(frame ? chairOut : initialWord)],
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
      const wake = current.tile < 0 ? L('初始状态', 'Initial state')
        : 'ABC'[current.tile] + (current.remainder ? L(' · 活跃', ' · Active') : L(' · 静默', ' · Silent'));
      equation = 'sched' + state.schedule + ' · ' + wake + (current.tile < 0 ? '' :
        ' · (next ^ curr) ' + (current.remainder ? '≠' : '=') + ' 0');
      result = current.active + L(' 活跃 · ', ' active · ') + current.silent + L(' 静默',' silent');
      failure = current === sim.final && (!equal || sim.after !== 0n);
      if (current === sim.final) {
        result = failure ? L('终态差异', 'Final state mismatch')
          : L('合流 · ', 'Confluence · ') + sim.after + L(' 后续活跃', ' subsequent active');
      }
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
    onChange(value, timer) {
      const frame = Math.floor(value);
      // The first callback can cross several transfers. Hold the single
      // complement pulse for 300 ms of clock progress without slowing the VM.
      if (state.preset !== EDVAC || !timer.playing || frame === 0) pulseThrough = 0;
      else if (displayed === 0) pulseThrough = frame + Math.floor(timer.rate * 0.3);
      render(frame);
    }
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
    $('kleinToggle').hidden = ![EDVAC, LUT].includes(state.preset);
    $('trafficStrip').hidden = state.preset !== EDVAC;
    $('corruptPtr').setAttribute('aria-pressed', String(state.corrupt));
    $('kleinToggle').setAttribute('aria-pressed', String(state.operator));
    kleinButton.setAttribute('aria-pressed', String(state.operator));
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
    pulseThrough = 0;
    state.corrupt = !state.corrupt;
    vm = runVM(state.corrupt);
    controls();
    clock.setMax(vm.length - 1, true);
    clock.set(vm.length - 1, true);
    render(vm.length - 1, true);
  });
  function flipKlein() {
    state.operator = !state.operator;
    controls();
    render(displayed, true);
  }
  $('kleinToggle').addEventListener('click', flipKlein);
  kleinButton.addEventListener('click', flipKlein);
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
  $('resetView').addEventListener('click', () => sc.view([camera.yaw, camera.pitch, 1], 250));
  $('inspectBtn').addEventListener('click', () => {
    const input = [...$('ctlPanel').querySelectorAll('button, select, input')].find(el => el.offsetWidth);
    input?.focus();
  });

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
      axiomMeasurement ??= showAxiomProvenance();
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

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (theory.isOpen()) return;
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
      if (!event.repeat && !TRV.figure && !TRV.still) theory.open();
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
      embed: TRV.embed
    }),
    renderNow: () => { sc.refresh(); paint.now(); }
  });
  window.TRV_THUMB = async () => {
    await kit.ready();
    paint.now();
  };
}

mount();
