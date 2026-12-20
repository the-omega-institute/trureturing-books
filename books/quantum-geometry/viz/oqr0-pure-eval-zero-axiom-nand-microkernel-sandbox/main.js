const CUBE = 'u64-six-basis-64state-truth-cube';
const MP = 'pure-eval-modus-ponens-emergence';
const HUNT = 'evalmerge6-ctz3-counterexample-hunter';
const ZIP = 'posit-x-64bit-carrysave-zipper-128evals';
const TCB = 'three-gen-tcb-mm0-drat-vs-oqr0';

export const MASK = (1n << 64n) - 1n;
export const NAND64 = (a, b) => BigInt.asUintN(64, ~(a & b));
const hex = (word) => '0x' + word.toString(16).toUpperCase().padStart(16, '0');
const bit = (word, m) => (word >> BigInt(m)) & 1n;
const count = (word) => {
  let n = 0;
  for (let value = word; value; value &= value - 1n) n++;
  return n;
};
export const BASIS = Object.freeze(Array.from({ length: 6 }, (_, j) => {
  let word = 0n;
  for (let m = 0n; m < 64n; m++) word |= ((m >> BigInt(j)) & 1n) << m;
  return word;
}));
const columns = Array.from({ length: 64 }, (_, m) => BASIS.map((word) => bit(word, m)).join(''));
const distinct = new Set(columns).size;
export function ctz(word) {
  if (!word) throw new RangeError('ctz requires a nonzero word');
  let m = 0;
  while (!(word & 1n)) { word >>= 1n; m++; }
  return m;
}

// Wire IDs and array lengths are integers. Every truth value is a masked u64 BigInt.
// Constants occupy IDs 0 and 1, followed by primary inputs and immutable NAND gates.
export class OQR0 {
  constructor(inputs) {
    if (!Number.isSafeInteger(inputs) || inputs < 0) throw new RangeError('Invalid input count');
    this.nodes = Array.from({ length: inputs + 2 }, () => null);
    this.parent = this.nodes.map((_, id) => id);
    this.inputs = inputs;
    this.evals = 0;
  }

  checkWire(id) {
    if (!Number.isSafeInteger(id) || id < 0 || id >= this.nodes.length) {
      throw new RangeError('Unknown wire: ' + id);
    }
  }

  repr(id) {
    this.checkWire(id);
    let root = id;
    while (this.parent[root] !== root) root = this.parent[root];
    while (this.parent[id] !== id) {
      const next = this.parent[id];
      this.parent[id] = root;
      id = next;
    }
    return root;
  }

  PositNand(a, b) {
    const id = this.nodes.length;
    // Both operands must already exist, so a,b < id.
    this.checkWire(a);
    this.checkWire(b);
    this.nodes.push(Object.freeze([a, b]));
    this.parent.push(id);
    return id;
  }

  EvalMerge6(pairs, cut, cone) {
    if (cut.length > 6) return { ok: false, reason: 'capacity', size: cut.length };
    const roots = cut.map((id) => this.repr(id));
    if (new Set(roots).size !== roots.length || roots.includes(0) || roots.includes(1)) {
      return { ok: false, reason: 'cut' };
    }
    const sigma = new Map([[0, 0n], [1, MASK]]);
    roots.forEach((root, j) => sigma.set(root, BASIS[j]));
    let previous = -1;
    for (const gate of cone) {
      this.checkWire(gate);
      const operands = this.nodes[gate];
      if (!operands || gate <= previous) return { ok: false, reason: 'cone-order', gate };
      previous = gate;
      const [a, b] = operands.map((id) => sigma.get(this.repr(id)));
      if (a === undefined || b === undefined) return { ok: false, reason: 'missing-input', gate };
      const value = NAND64(a, b);
      const root = this.repr(gate);
      if (sigma.has(root) && sigma.get(root) !== value) {
        return { ok: false, reason: 'write-once', gate };
      }
      if (!sigma.has(root)) sigma.set(root, value);
    }

    // Validate every pair before changing equivalence classes. Failed calls leave no unions.
    this.evals++;
    const results = [];
    for (const [u, v] of pairs) {
      const vu = sigma.get(this.repr(u)), vv = sigma.get(this.repr(v));
      if (vu === undefined || vv === undefined) return { ok: false, reason: 'missing-output' };
      const diff = vu ^ vv;
      results.push({ u, v, vu, vv, diff });
      if (diff) {
        const m = ctz(diff);
        return { ok: false, reason: 'counterexample', vu, vv, diff, m,
          assignment: cut.map((_, j) => bit(BigInt(m), j)), results };
      }
    }
    for (const { u, v } of results) {
      const a = this.repr(u), b = this.repr(v);
      this.parent[Math.max(a, b)] = Math.min(a, b);
    }
    return { ok: true, results, cut: cut.slice(), cone: cone.slice() };
  }

  get gates() { return this.nodes.length - this.inputs - 2; }
}

function xorGate(kernel, a, b) {
  const n = kernel.PositNand(a, b);
  const left = kernel.PositNand(a, n), right = kernel.PositNand(b, n);
  return [kernel.PositNand(left, right), n];
}
function halfAdder(kernel, a, b) {
  const [sum, n] = xorGate(kernel, a, b);
  return [sum, kernel.PositNand(n, n)];
}
function fullAdder(kernel, a, b, c) {
  const [s, n1] = xorGate(kernel, a, b);
  const [sum, n2] = xorGate(kernel, s, c);
  return [sum, kernel.PositNand(n1, n2)];
}
const range = (start, end) => Array.from({ length: end - start }, (_, i) => start + i);

export function modusPonens(X = 2, Q = 3) {
  const kernel = new OQR0(2);
  const cut = (wire) => kernel.repr(wire) < 2 ? [] : [wire];
  const notX = kernel.PositNand(X, X);
  const P = kernel.PositNand(X, notX);
  const first = kernel.EvalMerge6([[P, 1]], cut(X), [notX, P]);
  const notQ = kernel.PositNand(Q, Q);
  const implication = kernel.PositNand(P, notQ);
  const second = kernel.EvalMerge6([[implication, Q]], cut(Q), [notQ, implication]);
  return { kernel, first, second, X, Q, notX, P, notQ, implication };
}

export function hunt(fault, wide) {
  const kernel = new OQR0(7);
  const [c0, c1] = [2, 3];
  const na = kernel.PositNand(c0, c0), nb = kernel.PositNand(c1, c1);
  const or = kernel.PositNand(na, nb);
  let other;
  if (fault) [other] = xorGate(kernel, c0, c1);
  else {
    const separateOr = kernel.PositNand(na, nb);
    // A separate OR cone, expressed with De Morgan and a double negation.
    const inverted = kernel.PositNand(separateOr, separateOr);
    other = kernel.PositNand(inverted, inverted);
  }
  const cut = wide ? range(2, 9) : [c0, c1];
  const result = kernel.EvalMerge6([[or, other]], cut, range(9, kernel.nodes.length));
  return { kernel, result, cut, or, other };
}

export function carrySave(width) {
  const kernel = new OQR0(width * 3);
  let c1 = 0, c2 = 0, q = 0, c3 = 0, sx = 0, sa = 0;
  let prevL = [], prevR = [];
  const slices = [], leftOut = [], rightOut = [];
  for (let i = 0; i < width; i++) {
    const inputs = [2 + 3 * i, 3 + 3 * i, 4 + 3 * i];
    const [a, b, c] = inputs;
    const leftCut = i ? [...inputs, c1, c2] : inputs;
    const rightCut = i ? [...inputs, q, c3] : inputs;
    const start = kernel.nodes.length;
    const [s1, nextC1] = fullAdder(kernel, a, b, c1);
    const [lhs, nextC2] = fullAdder(kernel, s1, c, c2);
    const leftHA = kernel.nodes.length;
    const [lx, la] = halfAdder(kernel, nextC1, nextC2);
    const rightStart = kernel.nodes.length;
    const [r, nextQ] = fullAdder(kernel, a, b, c);
    const carrySaveEnd = kernel.nodes.length;
    const [rhs, nextC3] = fullAdder(kernel, r, q, c3);
    const rightHA = kernel.nodes.length;
    const [rx, ra] = halfAdder(kernel, nextQ, nextC3);
    const bridgeStart = kernel.nodes.length;
    const [ref, u2] = halfAdder(kernel, r, sx);
    const [nextSX, nextSA] = fullAdder(kernel, nextQ, sa, u2);
    const end = kernel.nodes.length;

    // Re-evaluate the preceding half-adder on each side's two raw incoming
    // carries. Its representatives seed sx_i and sa_i through earlier merges.
    const left = kernel.EvalMerge6([[lhs, ref], [lx, nextSX], [la, nextSA]],
      leftCut, [...prevL, ...range(start, rightStart),
        ...range(rightStart, carrySaveEnd), ...range(bridgeStart, end)]);
    const right = kernel.EvalMerge6([[rhs, ref], [rx, nextSX], [ra, nextSA]],
      rightCut, [...prevR, ...range(rightStart, end)]);
    if (!left.ok || !right.ok) throw new Error('Slice ' + i + ' failed: ' + (left.reason || right.reason));
    slices.push({ i, left, right, leftCut, rightCut, lhs, rhs, ref,
      incoming: [sx, sa], outgoing: [nextSX, nextSA],
      gates: [rightStart - start, bridgeStart - rightStart, end - bridgeStart],
      carryClasses: [kernel.repr(nextSX), kernel.repr(nextSA)] });
    leftOut.push(lhs);
    rightOut.push(rhs);
    prevL = range(leftHA, rightStart);
    prevR = range(rightHA, bridgeStart);
    [c1, c2, q, c3, sx, sa] = [nextC1, nextC2, nextQ, nextC3, nextSX, nextSA];
    if (i === width - 1) {
      leftOut.push(lx, la);
      rightOut.push(rx, ra);
    }
  }
  const merged = leftOut.filter((id, i) => kernel.repr(id) === kernel.repr(rightOut[i])).length;
  return { width, kernel, slices, leftOut, rightOut, merged, states: 1n << BigInt(width * 3) };
}

const presets = {
  [CUBE]: { still: 6, rate: 1, title: ['六线 · 64 态真值立方体', 'Six wires · 64-state truth cube'],
    note: ['每个体素是一组六位输入。切换基向量，观察 32 个亮位与 NAND 的 48 个亮位。', 'Each voxel is one six-bit assignment. Sweep the six bases and see the 48 set bits of NAND.'] },
  [MP]: { still: 2, rate: 0.7, title: ['纯求值 · 肯定前件', 'Pure evaluation · Modus Ponens'],
    note: ['先将 P 合并到 Const1，再将 P → Q 合并到 Q。每阶段两枚 NAND 门。', 'Merge P into Const1, then P → Q into Q. Each stage uses two NAND gates.'] },
  [HUNT]: { still: 3, rate: 0.9, title: ['EvalMerge6 · 反例定位', 'EvalMerge6 · Counterexample locator'],
    note: ['切换 OR / XOR 故障，检查最低差异位；七线切集会被容量门拒绝。', 'Toggle the OR / XOR fault to locate its lowest differing bit. A seven-wire cut is rejected.'] },
  [ZIP]: { still: 128, rate: 8, title: ['Posit[X] · 进位和拉链', 'Posit[X] · Carry-sum zipper'],
    note: ['滑动三线或五线窗口，每片两次求值，经 14 门进位和桥合并三对线。', 'Slide a three- or five-wire cut. Two evaluations per slice merge three pairs through a 14-gate bridge.'] },
  [TCB]: { still: 3, rate: 0.7, title: ['三代核验器 · 信任边界', 'Three generations · Trusted computing base'],
    note: ['比较 MM0 理论核验、CNF 反驳核验与直接 NAND 求值。', 'Compare MM0 theory checking, CNF refutation checking and direct NAND evaluation.'] }
};

const corners = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
const faces = [[0,3,2,1],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7]];

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const stage = $('stage'), controls = $('stageControls'), handle = $('stageHandle');
  const camera = { yaw: 0.32, pitch: 0.30, zoom: 1 };
  const scene = kit.solid(stage, { canvas: $('cv'), ...camera, wheel: false, onChange: () => paint() });
  const mp = modusPonens();
  const constantCases = [modusPonens(0, 0), modusPonens(1, 1)];
  let hunter = hunt(true, false), zipper = carrySave(64);
  let preset = CUBE, tick = 0, fault = true, wide = false;
  let batch, place, current, colors;

  function box(point, size, color) {
    if (!batch.has(color)) batch.set(color, { vertices: [], faces: [] });
    const mesh = batch.get(color), offset = mesh.vertices.length;
    for (const corner of corners) {
      mesh.vertices.push(place.point(point.map((v, i) => v + corner[i] * size[i] / 2)));
    }
    for (const face of faces) mesh.faces.push(face.map((i) => offset + i));
  }
  function tube(id, points, color, radius = 0.045) {
    scene.tube(id, points.map(place.point), { color, r: radius * place.scale, sides: 6 });
  }
  function tag(id, point, text, type = 'node-label') {
    scene.tag(id, place.point(point), TRV.esc(String(text)), type);
  }
  function layout() {
    const { W, H, cam, unit, cx, cy } = scene;
    const top = TRV.thumbMode ? 6 : Math.max(68,
      $('stageTitle').parentElement.offsetTop + $('stageTitle').parentElement.offsetHeight + 8,
      controls.offsetTop + controls.offsetHeight + 8);
    const bottom = TRV.thumbMode ? 6 : Math.max(38, $('stageAudit').offsetHeight + 25);
    const height = Math.max(100, H - top - bottom);
    const scale = Math.min((W - 14) / 8.8, height / 4.6) / unit;
    const right = [Math.cos(cam.yaw), -Math.sin(cam.yaw), 0];
    const up = [Math.sin(cam.yaw) * Math.sin(cam.pitch), Math.cos(cam.yaw) * Math.sin(cam.pitch), Math.cos(cam.pitch)];
    const x = W / 2 - cx, z = cy - top - height / 2;
    const origin = right.map((v, j) => (v * x + up[j] * z) / unit);
    return { scale, point: (p) => p.map((v, j) => origin[j] + v * scale) };
  }
  function board(x, z, w, h, color = colors.deep) {
    box([x, 0.82, z], [w, 0.23, h], color);
  }
  function wordPanel(id, word, x, z, color, highlight = -1, size = 0.32) {
    const w = size * 8;
    board(x, z, w + 0.17, w + 0.17);
    for (let m = 0; m < 64; m++) {
      const active = bit(word, m) === 1n;
      box([x + (m % 8 - 3.5) * size, 0.59, z + (3.5 - (m >> 3)) * size],
        [size * 0.89, m === highlight ? 0.39 : 0.19, size * 0.89],
        m === highlight ? colors.red : active ? color : colors.dim);
    }
    tag(id, [x, 0.44, z - w / 2 - 0.23], hex(word), 'caption');
  }
  function module(id, p, size, color, label) {
    box(p, size, color);
    tag(id, [p[0], p[1] - size[1] / 2 - 0.06, p[2]], label, 'register-label');
  }
  function drawCube() {
    const word = current.word;
    // Each axis carries two bits. The position is (m&3, (m>>2)&3, (m>>4)&3).
    const center = [-1.95, 0, 0.05], spacing = 0.77;
    for (let m = 0; m < 64; m++) {
      const p = [(m & 3), (m >> 2) & 3, (m >> 4) & 3].map((v, j) => center[j] + (v - 1.5) * spacing);
      box(p, [0.59, 0.59, 0.59], bit(word, m) ? (tick === 6 ? colors.amber : colors.cyan) : colors.metal);
    }
    const origin = [-3.65, -1.65, -1.65];
    const axes = [[-0.30, -1.65, -1.65], [-3.65, 1.65, -1.65], [-3.65, -1.65, 1.65]];
    axes.forEach((end, j) => {
      tube('cube-axis-' + j, [origin, end], [colors.cyan, colors.violet, colors.amber][j], 0.035);
      tag('cube-axis-label-' + j, end, ['B₀,B₁','B₂,B₃','B₄,B₅'][j], 'node-label');
    });
    tag('cube-caption', [-1.95, -1.65, -1.96], 'B₂ = (2×2)³ · 4×4×4', 'caption');
    wordPanel('cube-u64', word, 2.0, 0.45, tick === 6 ? colors.amber : colors.cyan, -1, 0.41);
    tag('word-top', [2, 0.4, 2.17], L('64 位并行求值', '64 parallel lanes'), 'caption');
    tag('word-pop', [2, 0.36, -1.66], 'popcount = ' + count(word), 'caption');
  }
  function drawMP() {
    for (const [side, x] of ['P', 'Q'].map((id, i) => [id, -2.15 + 4.30 * i])) {
      const left = side === 'P', ready = tick >= (left ? 1 : 2);
      board(x, 0.35, 3.85, 3.22);
      const p = [x - 1.06, 0.19, 1.3], inv = [x + 0.76, 0.19, 1.3], gate = [x, -0.08, 0.17];
      const out = [x, -0.15, -0.91];
      if (left) tube(side + 'a', [p, gate], colors.cyan, 0.06);
      tube(side + 'b', [p, inv], colors.cyan);
      tube(side + 'c', [inv, gate], colors.violet, 0.06);
      tube(side + 'd', [gate, out], ready ? colors.violet : colors.dim, 0.08);
      module(side + 'input', p, [1.15, 0.52, 0.60], colors.cyan, left ? 'X = B₀' : 'Q = B₀');
      module(side + 'inv', inv, [1.64, 0.52, 0.62], colors.violet, left ? 'NAND(X,X)' : 'NAND(Q,Q)');
      module(side + 'gate', gate, [2.32, 0.76, 0.72], ready ? colors.amber : colors.metal, left ? 'P = NAND(X, ¬X)' : 'P → Q');
      const relation = left ? 'repr(P) = Const1' : 'repr(P → Q) = repr(Q)';
      module(side + 'out', out, [2.64, 0.63, 0.66], ready ? colors.violet : colors.dim, ready ? relation : L('待合并', 'Await merge'));
      tag(side + 'value', [x, -0.55, -1.53], hex(left ? mp.first.results[0].vu : mp.second.results[0].vu), 'caption');
    }
    tube('mp-transfer', [[-2.15,-0.18,0.17],[-0.13,-0.18,0.17],[2.15,-0.18,0.17]], tick >= 1 ? colors.amber : colors.dim, 0.075);
    tag('mp-transfer-label', [0, -0.36, 0.52], 'Const1', 'caption');
  }
  function drawHunt() {
    const { result } = hunter;
    const blocked = result.reason === 'capacity';
    if (blocked) {
      board(0, 0.48, 8.1, 2.55);
      hunter.cut.forEach((id, j) => {
        const x = (j - 3) * 1.05;
        module('capacity-cut-' + j, [x, 0.21, 1.10], [0.89, 0.63, 0.78], j < 6 ? colors.cyan : colors.red, 'c' + j);
        module('capacity-slot-' + j, [x, 0.21, -0.06], [0.89, 0.54, 0.57], j < 6 ? colors.metal : colors.red, j < 6 ? 'B' + j : '×');
        tube('capacity-path-' + j, [[x, 0.05, 0.73], [x, 0.05, 0.23]], j < 6 ? colors.dim : colors.red);
      });
      module('guard', [0, -0.22, -1.42], [6.95, 0.6, 0.66], colors.red, L('容量门拒绝 · 7 > 6', 'Capacity guard rejected · 7 > 6'));
      return;
    }
    const words = [result.results[0].vu, result.results[0].vv, result.results[0].diff];
    const highlight = result.m ?? -1;
    [-2.79, 0, 2.79].forEach((x, j) => {
      wordPanel('hunt-word-' + j, words[j], x, 0.36, [colors.cyan, colors.violet, colors.amber][j], j === 2 ? highlight : -1, 0.30);
      tag('hunt-title-' + j, [x, 0.42, 1.85], ['OR', fault ? 'XOR' : 'OR′', 'Δ = vu ⊕ vv'][j], 'caption');
    });
    const color = result.ok ? colors.violet : colors.red;
    module('hunt-result', [0, -0.24, -1.52], [6.95, 0.60, 0.66], color,
      result.ok ? L('Δ = 0 · 合并', 'Δ = 0 · Merge') : 'ctz(Δ) = ' + highlight + '  →  (c₀,c₁) = (' + result.assignment.join(',') + ')');
    if (highlight >= 0) {
      const p = [2.79 + (highlight % 8 - 3.5) * 0.30, 0.21, 0.36 + (3.5 - (highlight >> 3)) * 0.30];
      const size = tick % 2 ? 0.40 : 0.31;
      box(p, [size, 0.34, size], colors.red);
      tube('ctz-pointer', [p, [p[0], -0.43, -1.18], [0, -0.43, -1.52]], colors.red, 0.038);
    }
  }
  function drawZip() {
    const { slice, side, cut } = current;
    const center = slice.i;
    // Each rail cell is one bit slice. The active window moves through the
    // actual proof trace, showing the cut and three equivalence classes.
    const n = Math.min(zipper.width, 16);
    const begin = Math.max(0, Math.min(center - Math.floor(n / 2), zipper.width - n));
    const step = 7.55 / n;
    board(0, 1.47, 8.1, 0.95);
    for (let j = 0; j < n; j++) {
      const x = (j + 0.5 - n / 2) * step, i = begin + j;
      box([x, 0.47, 1.68], [step * 0.90, 0.42, 0.32], i === center ? colors.amber : colors.cyan);
      box([x, 0.47, 1.25], [step * 0.90, 0.42, 0.32], i === center ? colors.amber : colors.violet);
      if (i <= center) box([x, 0.23, 1.47], [step * 0.32, 0.37, 0.48], colors.violet);
    }
    tag('range', [0, 0.3, 2.12], 'i = ' + center + ' / ' + (zipper.width - 1) + ' · [' + begin + '…' + (begin + n - 1) + ']', 'caption');
    const x = (center - begin + 0.5 - n / 2) * step;
    tube('window', [[x, 0.23, 1.07], [x, -0.05, 0.76], [0, -0.05, 0.48]], colors.amber, 0.065);
    const panels = [
      { x: -2.77, color: colors.cyan, title: 'LHS · 23 NAND', names: ['FA1 · 9', 'FA2 · 9', 'HA_L · 5'] },
      { x: 0, color: colors.amber, title: 'Posit[X] · 14 NAND', names: ['HA · 5', 'FA · 9'] },
      { x: 2.77, color: colors.violet, title: 'RHS · 23 NAND', names: ['FA3 · 9', 'FA4 · 9', 'HA_R · 5'] }
    ];
    panels.forEach((p, j) => {
      board(p.x, -0.37, 2.55, 2.33);
      tag('zip-title-' + j, [p.x, 0.37, 0.86], p.title, 'caption');
      p.names.forEach((name, k) => {
        const z = 0.34 - k * 0.69;
        module('zip-' + j + '-' + k, [p.x, 0.30, z], [2.16, 0.53, 0.53], p.color, name);
      });
      if (j !== 1) tube('zip-link-' + j, [[p.x, -0.12, -1.05], [0, -0.12, -1.05]], side === j ? colors.amber : colors.violet, 0.07);
    });
    const names = ['aᵢ', 'bᵢ', 'cᵢ', ...(side === 0 ? ['c1ᵢ', 'c2ᵢ'] : ['qᵢ', 'c3ᵢ'])];
    cut.forEach((id, j) => {
      const x = (j - (cut.length - 1) / 2) * 0.44;
      module('cut-' + id, [x, 0.20, -0.80], [0.39, 0.42, 0.32],
        j < 3 ? colors.cyan : colors.violet, names[j]);
    });
    module('zip-out', [0, -0.22, -1.55], [7.65, 0.52, 0.49], colors.violet, 'repr(lhsᵢ) = repr(refᵢ) = repr(rhsᵢ) · (sxᵢ₊₁, saᵢ₊₁)');
  }
  function drawTCB() {
    const layers = [
      { x: -2.75, title: 'MM0 · .mm0 / .mmb', color: colors.violet, names: [L('给定理论', 'Supplied theory'), L('展开定义', 'Unfold definitions'), L('公理 / 定理应用', 'Apply axioms / theorems')], boundary: L('理论与检查器', 'Theory and checker') },
      { x: 0, title: 'DRAT / LRAT', color: colors.cyan, names: [L('Tseitin 编码器', 'Tseitin encoder'), L('CNF + 证书', 'CNF + certificate'), 'RUP / RAT'], boundary: L('编码器与检查器', 'Encoder and checker') },
      { x: 2.75, title: 'OQR-0', color: colors.violet, names: ['B₀…B₅', 'NAND64', 'EvalMerge6'], boundary: L('0 条给定领域公理', '0 supplied domain axioms') }
    ];
    layers.forEach((p, j) => {
      board(p.x, 0.10, 2.52, 3.53);
      tag('tcb-top-' + j, [p.x, 0.35, 2.0], p.title, 'caption');
      p.names.forEach((name, i) => {
        const z = 1.23 - i * 0.98;
        module('tcb-' + j + '-' + i, [p.x, 0.16, z], [2.19, 0.85, 0.72], p.color, name);
        if (i < 2) tube('tcb-wire-' + j + '-' + i, [[p.x, -0.12, z], [p.x, -0.12, z - 0.98]], p.color, 0.06);
      });
      module('tcb-bottom-' + j, [p.x, 0.09, -1.48], [2.38, 0.63, 0.60], tick === j + 1 ? colors.amber : colors.metal, p.boundary);
      if (tick === j + 1) box([p.x, 0.02, 1.83], [2.24, 0.49, 0.11], colors.amber);
    });
  }

  const paint = kit.painter(() => {
    if (!current) return;
    scene.begin();
    batch = new Map();
    place = layout();
    switch (preset) {
      case CUBE: drawCube(); break;
      case MP: drawMP(); break;
      case HUNT: drawHunt(); break;
      case ZIP: drawZip(); break;
      case TCB: drawTCB(); break;
    }
    for (const [color, mesh] of batch) scene.poly('boxes-' + color, mesh, { color, edges: false, pick: false });
    scene.end();
  }, [stage]);

  function readouts() {
    if (preset === CUBE) {
      const word = tick < 6 ? BASIS[tick] : NAND64(BASIS[0], BASIS[1]);
      return { word, equation: tick < 6 ? 'B' + tick + ' = ' + hex(word) : 'NAND64(B₀, B₁) = ' + hex(word),
        phase: L('Tier-2 · 6 根线 · 64 态', 'Tier-2 · 6 wires · 64 states'),
        audit: L('独立列 ', 'Distinct columns ') + distinct + '/64 · popcount = ' + count(word),
        expression: 'B₂ = (2×2)³ · NAND64(a,b) = ~(a & b) & 0xFFFFFFFFFFFFFFFF',
        rows: [
          [L('独立列', 'Distinct columns'), distinct + '/64'],
          [L('六个基向量 · 每列字的 popcount', 'Six basis words · popcount'), BASIS.map((v, j) => 'B' + j + ' = ' + hex(v) + ' · ' + count(v)).join('\n')],
          [L('当前 u64', 'Current u64'), hex(word) + ' · popcount = ' + count(word)],
          ['NAND64(B₀,B₁)', hex(NAND64(BASIS[0], BASIS[1]))],
          [L('门求值', 'Gate evaluation'), L('每门一次字级 NAND64 · 64 位并行', 'One word-level NAND64 per gate · 64 parallel lanes')]
        ] };
    }
    if (preset === MP) {
      return { equation: 'repr(P → Q) = repr(Q)', phase: tick + ' / ' + mp.kernel.evals + ' · ' + L('阶段', 'stages'),
        audit: L('每阶段 2 枚 NAND 门 · 非常量 1 线 / 常量 0 线', '2 NAND gates per stage · 1 wire nonconstant / 0 wires constant'),
        expression: 'P = NAND(X, NAND(X,X)) · P → Q = NAND(P, NAND(Q,Q))',
        rows: [
          [L('给定领域公理', 'Supplied domain axioms'), '0'],
          ['[X] · P = Const1', hex(mp.first.results[0].vu)],
          ['[Q] · P → Q = B₀', hex(mp.second.results[0].vu)],
          [L('等价类', 'Equivalence classes'), 'repr(P) = repr(Const1) = ' + mp.kernel.repr(mp.P) + '\nrepr(P → Q) = repr(Q) = ' + mp.kernel.repr(mp.implication)],
          ['EvalMerge6', L('每阶段：非常量 1 线，常量用 0 线空切集', 'Per stage: 1 wire for a nonconstant, empty 0-wire cut for a constant')],
          [L('常量 Q · 空切集', 'Constant Q · empty cut'), constantCases.map(({ Q, second }) => 'Q = ' + Q + ' · ' + hex(second.results[0].vu)).join('\n')],
          [L('NAND 门', 'NAND gates'), mp.first.cone.length + ' + ' + mp.second.cone.length + ' = ' + mp.kernel.gates]
        ] };
    }
    if (preset === HUNT) {
      const result = hunter.result;
      const blocked = result.reason === 'capacity';
      const pair = result.results?.[0];
      return { equation: blocked ? '7 > 6 · EvalMerge6' : 'Δ = ' + hex(pair.diff),
        audit: blocked ? L('容量门 · 7 > 6', 'Capacity guard · 7 > 6') : result.ok ? L('64/64 匹配 · 合并', '64/64 match · merge') : 'ctz(Δ) = ' + result.m + ' · (c₀, c₁) = (' + result.assignment.join(', ') + ')',
        phase: blocked ? L('容量门拒绝', 'Capacity guard rejected') : result.ok ? L('64/64 匹配 · 合并', '64/64 match · merge') : L('不等价 · 最低差异位', 'Mismatch · lowest differing lane'),
        expression: 'EvalMerge6([(OR, ' + (fault ? 'XOR' : 'OR′') + ')], cut, cone)',
        rows: [
          [L('判定', 'Verdict'), blocked ? L('拒绝 · 7 > 6', 'Rejected · 7 > 6') : result.ok ? L('合并 · 64/64', 'Merged · 64/64') : L('拒绝合并 · ', 'Merge rejected · ') + (64 - count(pair.diff)) + '/64'],
          [L('切集大小', 'Cut size'), hunter.cut.length + ' / 6'],
          ['OR(c₀,c₁)', blocked ? '—' : hex(pair.vu)],
          [(fault ? 'XOR' : 'OR′') + '(c₀,c₁)', blocked ? '—' : hex(pair.vv)],
          ['Δ = vu ⊕ vv', blocked ? '—' : hex(pair.diff)],
          ['m* = ctz(Δ)', result.m === undefined ? '—' : result.m + ' · 0b' + result.m.toString(2).padStart(hunter.cut.length, '0')],
          [L('切集反例', 'Cut counterexample'), result.assignment ? '(c₀, c₁) = (' + result.assignment.join(', ') + ')' : '—'],
          [L('电路反例', 'Circuit counterexample'), result.assignment ?
            L('主输入能实现该赋值时，电路也被反驳。此例的 c₀、c₁ 就是主输入。', 'The circuit also fails if primary inputs realize the assignment. Here c₀ and c₁ are primary inputs.') : '—'],
          [L('合法切集与求值', 'Legal cut and evaluation'), L('至多 6 个互异的非常量规范线类 · 写一次 · 严格拓扑序', 'At most 6 distinct nonconstant canonical wire classes · write-once · strict topological order')]
        ] };
    }
    if (preset === ZIP) {
      const { width, kernel, slices, merged, states } = zipper;
      const evalIndex = Math.min(kernel.evals - 1, Math.max(0, tick - 1));
      const slice = slices[Math.floor(evalIndex / 2)], left = evalIndex % 2 === 0;
      const result = left ? slice.left : slice.right;
      return { slice, side: left ? 0 : 2, cut: result.cut, equation: 'A + B + C = R + Q_wide',
        audit: kernel.inputs + L(' 线', ' inputs') + ' · 2^' + kernel.inputs + (width === 6 ? ' = ' + states.toLocaleString('en-US') : '') + ' · ' +
          kernel.gates.toLocaleString('en-US') + ' NAND · ' + kernel.nodes.length.toLocaleString('en-US') +
          L(' 节点 · ', ' nodes · ') + kernel.evals + L(' 次求值 · ', ' evals · ') + merged + '/' + (width + 2),
        phase: 'W = ' + width + ' · i = ' + slice.i + ' · ' + (left ? 'LHS' : 'RHS') + ' · ' + result.cut.length + ' ' + L('线', 'wires'),
        expression: '(refᵢ,u₂ᵢ) = HA(rᵢ,sxᵢ) · (sxᵢ₊₁,saᵢ₊₁) = FA(qᵢ₊₁,saᵢ,u₂ᵢ)',
        rows: [
          [L('合并输出 · 含两位最高进位', 'Merged outputs · including two top carries'), merged + '/' + (width + 2)],
          [L('输入与状态空间', 'Inputs and state space'), kernel.inputs + ' ' + L('线', 'inputs') + ' · 2^' + kernel.inputs + (width === 6 ? ' = ' + states.toLocaleString('en-US') : '\n' + states)],
          [L('NAND 门 / 总线数', 'NAND gates / total wires'), kernel.gates.toLocaleString('en-US') + ' / ' + kernel.nodes.length.toLocaleString('en-US') + '\n' + slice.gates.join(' + ') + ' = ' + slice.gates.reduce((sum, gates) => sum + gates, 0) + ' / ' + L('片', 'slice')],
          ['EvalMerge6', kernel.evals + ' ' + L('次调用', 'calls') + ' · 2 / ' + L('片', 'slice')],
          [L('当前切集', 'Inspected cut'), 'i = ' + slice.i + ' · ' + result.cut.length + ' ' + L('线', 'wires') + ' · ' + (left ? 'LHS' : 'RHS') + '\n' + result.cut.map((id) => 'w' + id).join(', ')],
          [L('三对精确合并', 'Three exact merges'), result.results.map((p, j) => ['sum','sx','sa'][j] + ' · ' + hex(p.vu) + '\nΔ = ' + hex(p.diff)).join('\n')],
          [L('2 位进位和桥 / 切集', '2-bit carry-sum bridge / cut'), '14 NAND · (sxᵢ, saᵢ)\ni = 0: 3 ' + L('线', 'wires') + ' · i ≥ 1: 5 ' + L('线', 'wires')],
          [L('加宽的进位', 'Widened carry'), 'Q_wide · ' + L('保留 q_', 'retains q_') + width + ' · ' + (width + 1) + L(' 位', ' bits')],
          ...(width === 64 ? [[L('低 64 位投影', 'Low 64-bit projection'), 'Q = Q_wide mod 2^64\n(A + B + C) mod 2^64 = (R + Q) mod 2^64']] : [])
        ] };
    }
    return { equation: 'MM0  ·  DRAT / LRAT  ·  OQR-0', phase: L('架构模型 · TCB', 'Architecture model · TCB'),
      audit: L('OQR-0 · 0 条给定领域公理', 'OQR-0 · 0 supplied domain axioms'),
      expression: L('理论 + 证明  |  CNF + 反驳证书  |  u64 + PositNand + EvalMerge6', 'Theory + proof  |  CNF + refutation certificate  |  u64 + PositNand + EvalMerge6'),
      rows: [
        ['MM0 (.mm0 / .mmb)', L('依据给定理论检查定义展开，以及公理和定理的应用。', 'Checks definition unfolding and axiom and theorem applications against a supplied theory.')],
        [L('CNF 编码器', 'CNF encoder'), L('把电路转成 Tseitin 子句。电路结论依赖编码正确。', 'Generates Tseitin clauses from the circuit. A circuit conclusion depends on correct encoding.')],
        ['DRAT / LRAT', L('检查给定的 CNF 与反驳证书，验证 RUP / RAT 添加并处理删除。', 'Checks the supplied CNF and refutation certificate, validating RUP / RAT additions and processing deletions.')],
        ['OQR-0', L('在所述布尔电路语义下，用 B₀…B₅ 和 NAND64 直接求值。EvalMerge6 合并合法切集上的等价线。', 'Evaluates directly on B₀…B₅ with NAND64 under the stated Boolean circuit semantics. EvalMerge6 merges equivalent wires on legal cuts.')],
        [L('OQR-0 信任边界', 'OQR-0 trust boundary'), L('0 条给定领域公理。信任电路规格、输入绑定和求值器实现。', '0 supplied domain axioms. Trusts the circuit specification, input binding and evaluator implementation.')],
        [L('依据等级', 'Evidence level'), 'MODEL · ARGUED']
      ] };
  }

  function renderContent() {
    current = readouts();
    $('stageTitle').textContent = L(...presets[preset].title);
    $('stagePhase').textContent = current.phase;
    $('equation').textContent = current.equation;
    $('stageAudit').textContent = current.audit;
    $('readoutKind').textContent = preset === TCB ? 'MODEL' : 'NUM';
    $('expression').textContent = current.expression;
    $('basisControls').hidden = preset !== CUBE;
    $('huntControls').hidden = preset !== HUNT;
    $('zipControls').hidden = preset !== ZIP;
    $('basis').value = String(tick <= 6 ? tick : 0);
    $('fault').setAttribute('aria-pressed', String(fault));
    $('guard').setAttribute('aria-pressed', String(wide));
    $('width').value = String(zipper.width);
    $('readouts').replaceChildren(...current.rows.map(([name, value]) => {
      const row = document.createElement('div'), label = document.createElement('dt'), content = document.createElement('dd');
      label.textContent = name;
      content.textContent = value;
      row.append(label, content);
      return row;
    }));
    TRV.hudFit();
    scene.refresh();
  }

  function maxTick() { return preset === ZIP ? zipper.kernel.evals : presets[preset].still; }
  const clock = kit.clock({ range: $('timeline'), label: $('tick'), play: $('play'),
    max: 6, keys: false, step: 1, format: (t, max) => Math.floor(t) + ' / ' + max,
    onChange(t) {
      const next = Math.floor(t);
      if (next !== tick) { tick = next; renderContent(); }
    } });
  function seek(t) {
    clock.pause();
    clock.set(t);
    renderContent();
  }
  let booting = true;
  const cards = kit.cards($('presets'), {
    presets, tour: $('tour'),
    notes: Object.fromEntries(Object.entries(presets).map(([id, p]) => [id, p.note])),
    onPick(id) {
      clock.pause();
      preset = id;
      const showStill = TRV.still || (booting && !TRV.embed && id === TRV.preset);
      tick = showStill ? Math.min(presets[id].still, maxTick()) : preset === MP ? 2 : 0;
      clock.rate = id === ZIP && zipper.width === 6 ? 1.5 : presets[id].rate;
      clock.setMax(maxTick(), true);
      clock.set(tick, true);
      Object.assign(scene.cam, camera);
      renderContent();
    }
  });

  function selectWidth(width) {
    zipper = carrySave(width);
    clock.rate = width === 6 ? 1.5 : 8;
    clock.setMax(maxTick(), true);
    seek(0);
  }
  $('basis').addEventListener('change', (e) => {
    seek(Number(e.target.value));
    stage.focus({ preventScroll: true });
  });
  $('fault').addEventListener('click', (e) => {
    fault = !fault;
    hunter = hunt(fault, wide);
    seek(0);
    if (e.detail > 0) stage.focus({ preventScroll: true });
  });
  $('guard').addEventListener('click', (e) => {
    wide = !wide;
    hunter = hunt(fault, wide);
    seek(0);
    if (e.detail > 0) stage.focus({ preventScroll: true });
  });
  $('width').addEventListener('change', (e) => {
    selectWidth(Number(e.target.value));
    stage.focus({ preventScroll: true });
  });

  function reset() {
    if (preset === HUNT) {
      fault = true; wide = false; hunter = hunt(fault, wide);
    }
    Object.assign(scene.cam, camera);
    seek(0);
  }
  $('reset').addEventListener('click', reset);
  $('step').addEventListener('click', () => clock.stepBy(1));
  function expand(value) {
    stage.classList.toggle('is-expanded', value);
    handle.setAttribute('aria-expanded', String(value));
    handle.setAttribute('aria-label', value ? L('收起舞台', 'Collapse stage') : L('展开舞台', 'Expand stage'));
    handle.textContent = value ? '↙' : '⛶';
    scene.refresh();
  }
  handle.addEventListener('click', () => expand(!stage.classList.contains('is-expanded')));
  function setTheme(theme) {
    root.dataset.theme = theme;
    const light = theme === 'light';
    root.classList.toggle('tr-paper', light);
    colors = {
      cyan: TRV.css('--tr-cyan'), amber: TRV.css('--tr-amber'), violet: TRV.css('--tr-violet'),
      red: TRV.css('--tr-warn'), metal: TRV.css('--tr-line-hot'),
      deep: TRV.css('--tr-panel-edge'), dim: TRV.css('--tr-faint')
    };
    $('palette').setAttribute('aria-pressed', String(light));
    $('palette').setAttribute('aria-label', light ? L('切换暗色', 'Switch to dark') : L('切换亮色', 'Switch to light'));
    $('palette').textContent = light ? L('暗色', 'Dark') : L('亮色', 'Light');
    scene.refresh();
  }
  $('palette').addEventListener('click', () => {
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    const url = new URL(location.href);
    url.searchParams.set('theme', theme);
    history.replaceState(history.state, '', url);
    setTheme(theme);
  });

  const drawer = $('drawer');
  let returnFocus;
  function openEvidence() {
    if (!drawer.hidden) return;
    clock.pause();
    returnFocus = document.activeElement;
    $('app').inert = true;
    drawer.hidden = false;
    $('closeInfo').focus({ preventScroll: true });
  }
  function closeEvidence() {
    drawer.hidden = true;
    $('app').inert = false;
    returnFocus?.focus({ preventScroll: true });
  }
  $('infoBtn').addEventListener('click', openEvidence);
  $('closeInfo').addEventListener('click', closeEvidence);
  drawer.addEventListener('click', (e) => { if (e.target === drawer) closeEvidence(); });
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key.toLowerCase() === 'e') {
      e.preventDefault();
      closeEvidence();
    } else if (e.key === 'Tab') {
      const first = $('closeInfo'), last = drawer.querySelector('#leanAnchors .lean:last-child a');
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  kit.keys({
    ...Object.fromEntries(Object.keys(presets).map((id, i) => [String(i + 1), () => cards.pick(id)])),
    r: reset, s: () => clock.stepBy(1), ArrowLeft: () => clock.stepBy(-1), ArrowRight: () => clock.stepBy(1),
    e: openEvidence, Escape: () => expand(false)
  });
  // Space controls playback from the stage and timeline. Focused buttons keep native activation.
  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || e.defaultPrevented || !drawer.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    const { tagName, type, isContentEditable } = e.target;
    if (isContentEditable || ['BUTTON', 'SELECT', 'TEXTAREA'].includes(tagName) || (tagName === 'INPUT' && type !== 'range')) return;
    e.preventDefault();
    if (!e.repeat && !TRV.still) clock.toggle();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });
  TRV.onLang(() => { expand(stage.classList.contains('is-expanded')); setTheme(root.dataset.theme); renderContent(); });

  setTheme(root.dataset.theme);
  if (TRV.still) stage.classList.add('still');
  cards.pick(cards.initial(CUBE));
  booting = false;
  window.__VIZ_API__ = Object.freeze({
    presets: Object.keys(presets),
    setPreset: (id) => { if (Object.hasOwn(presets, id)) cards.pick(id); },
    setTime: (t) => { if (Number.isFinite(t)) seek(t); },
    setLang: TRV.setLang,
    getState: () => ({ preset, tick, t: clock.t, playing: clock.playing, lang: TRV.lang(),
      theme: root.dataset.theme, width: zipper.width, fault, wide }),
    renderNow: () => { scene.refresh(); paint.now(); }
  });
  window.TRV_THUMB = async () => {
    cards.pick(cards.initial(CUBE));
    await scene.ready;
    paint.now();
  };
}

if (typeof window !== 'undefined') mount();
