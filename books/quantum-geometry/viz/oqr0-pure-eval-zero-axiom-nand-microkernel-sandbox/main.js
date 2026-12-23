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
  [CUBE]: { still: 6, rate: 2.5, title: ['六线 · 64 态真值立方体', 'Six wires · 64-state truth cube'],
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
// Cuboctahedra leave open channels between adjacent layers, even in the front view.
const crystalVertices = [[1,1,0],[1,-1,0],[-1,-1,0],[-1,1,0],
  [1,0,1],[1,0,-1],[-1,0,-1],[-1,0,1],[0,1,1],[0,1,-1],[0,-1,-1],[0,-1,1]];
const faces = [[0,4,1,5],[3,6,2,7],[0,9,3,8],[1,11,2,10],[4,8,7,11],[5,10,6,9],
  [0,8,4],[0,5,9],[1,4,11],[1,10,5],[2,11,7],[2,6,10],[3,7,8],[3,9,6]];

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const stage = $('stage'), controls = $('stageControls'), handle = $('stageHandle');
  const camera = () => ({ yaw: 0.46, pitch: 0.22, zoom: 1 });
  let lane = 3;
  for (let m = 0; m < 64; m++) $('lane').add(new Option(String(m), String(m)));
  const scene = kit.solid(stage, {
    canvas: $('cv'), wheel: false, onChange: () => paint(),
    onPick: ev => pickedLane(ev) !== undefined,
    onDrag(ev) {
      const m = pickedLane(ev);
      if (m !== undefined && m !== lane) selectLane(m);
    }
  });
  function pickedLane(ev) {
    if (preset !== CUBE || TRV.still) return;
    const hit = scene.hit(ev);
    if (hit?.id === 'states') return Math.floor(hit.face / faces.length);
  }
  function selectLane(m) {
    lane = m;
    clock.pause();
    renderContent();
  }
  $('lane').addEventListener('change', e => selectLane(Number(e.target.value)));
  controls.addEventListener('pointerdown', e => e.stopPropagation());
  const mp = modusPonens();
  const constantCases = [modusPonens(0, 0), modusPonens(1, 1)];
  let hunter = hunt(true, false), zipper = carrySave(64);
  let preset = CUBE, tick = 0, fault = true, wide = false;
  let current, colors, pulse, pulseTime = 1;
  let g, W, top, H;
  const sites = range(0, 64).map(m => [m & 3, (m >> 2) & 3, m >> 4]);
  const centered = p => p.map(x => x - 1.5);
  const sub = '₀₁₂₃₄₅₆₇₈₉';
  const basisName = j => 'B' + sub[j];
  const diagram = canvas => kit.plot(canvas, {
    x: [0, canvas.clientWidth], y: [canvas.clientHeight, 0], pad: [0, 0, 0, 0]
  });
  function text(x, y, str, color = colors.ink, size = 14, maxWidth = W) {
    if (TRV.thumbMode) return;
    g.ctx.font = size + 'px ' + TRV.fonts.data;
    const width = g.ctx.measureText(str).width;
    g.text(x, y, str, color, { align: 'center', size: Math.min(size, size * maxWidth / width) });
  }
  // The camera and the overlay share one orthographic projection.
  function world(x, y) {
    const { yaw, pitch } = scene.cam;
    const dx = (x - scene.cx) / scene.unit, dz = (scene.cy - y) / scene.unit;
    return [dx * Math.cos(yaw) + dz * Math.sin(yaw) * Math.sin(pitch),
      -dx * Math.sin(yaw) + dz * Math.cos(yaw) * Math.sin(pitch), dz * Math.cos(pitch)];
  }

  function drawCrystal() {
    const huntMode = preset === HUNT, isGate = !huntMode && tick === 6;
    const pair = hunter.result.results?.[0];
    const focus = huntMode ? hunter.result.m : lane;
    const axis = huntMode || isGate ? 0 : tick >> 1;
    const intersection = BASIS[0] & BASIS[1];
    const mask = huntMode ? pair.diff : isGate && pulseTime < 0.45 ? intersection : current.word;
    const lit = huntMode ? colors.red : isGate && pulseTime < 0.45 ? colors.violet : colors.cyan;
    const detail = !TRV.thumbMode && (huntMode || isGate || W > 480);
    const side = detail && W / H > 1.42;
    const noteH = detail && !side ? Math.min(H * 0.22, 72) : 0;
    const width = side ? Math.min(W * 0.68, H * 1.22) : W;
    const cx = side ? width / 2 + (W - width) * 0.12 : W / 2;
    const cy = top + (H - noteH) / 2;
    const origin = world(cx, cy);
    const extent = corners.map(v => scene.p(v));
    const scale = Math.min(...[width, H - noteH].map((size, j) =>
      (size - 10) / (3.64 * Math.max(...extent.map(p => Math.abs(p[j] - [scene.cx, scene.cy][j]))))));
    const place = p => centered(p).map((v, j) => origin[j] + v * scale);
    const px = scale * scene.unit;
    const positions = sites.map(place);
    const parallel = (level, a, b) => {
      const p = [];
      p[axis] = level; p[(axis + 1) % 3] = a; p[(axis + 2) % 3] = b;
      return place(p);
    };
    // A level of the selected axis fixes both of its bits, leaving 16 assignments.
    for (let level = 0; level < 4; level++) {
      const value = bit(mask, level << (2 * axis));
      const overlap = isGate && level === 3;
      const color = overlap ? colors.violet : value ? lit : colors.dim;
      const panel = [[-0.3,-0.3],[3.3,-0.3],[3.3,3.3],[-0.3,3.3]].map(([u,v]) => parallel(level, u, v));
      if (value || overlap) scene.fan(panel, { fill: color, alpha: 0.1 });
      scene.line(panel, { color, close: true, width: value || overlap ? 1.7 : 0.8, alpha: value || overlap ? 0.82 : 0.32 });
      for (let j = 0; j < 4; j++) {
        scene.line([parallel(level, j, 0), parallel(level, j, 3)], { color, alpha: 0.45 });
        scene.line([parallel(level, 0, j), parallel(level, 3, j)], { color, alpha: 0.45 });
      }
    }
    const mesh = { vertices: [], faces: [] }, facets = [];
    positions.forEach((point, m) => {
      const on = bit(mask, m);
      const color = on ? lit : isGate && (m & 3) === 3 ? colors.violet : colors.metal;
      const offset = mesh.vertices.length;
      for (const v of crystalVertices) mesh.vertices.push(point.map((x, j) => x + scale * v[j] * (on ? 0.205 : 0.172)));
      for (const f of faces) {
        mesh.faces.push(f.map(i => i + offset));
        facets.push(color);
      }
    });
    scene.poly('states', mesh, { colors: facets, edges: false });
    if (isGate && pulseTime < 1) {
      for (const p of positions) {
        const [x, y] = scene.p(p);
        g.dot(x, y, colors.ink, px * (0.18 + 0.2 * pulseTime), { ring: true, alpha: 1 - pulseTime });
      }
    }
    const projection = focus === undefined ? null : scene.p(positions[focus]);
    const hit = projection && scene.hitAt(...projection);
    if (hit?.id === 'states' && Math.floor(hit.face / faces.length) === focus) {
      const [x, y] = projection;
      const r = px * 0.32;
      g.dot(x, y, colors.amber, r, { ring: true, width: 2.5 });
      g.dot(x, y, colors.amber, r * 1.23, { ring: true, width: 1, alpha: 0.7 });
      if (huntMode) {
        g.dot(x, y, colors.red, r * 0.54, { glow: 18 });
        g.dot(x, y, colors.amber, r * 0.24);
      }
    }
    if (!detail) return;
    const active = huntMode ? pair.diff : isGate ? current.word : BASIS[tick];
    const labels = huntMode ? ['OR', fault ? 'XOR' : 'OR′', 'Δ'] :
      isGate ? ['B₀', 'B₁', '∩', '¬∩'] : [basisName(axis * 2), basisName(axis * 2 + 1)];
    const words = huntMode ? [pair.vu, pair.vv, pair.diff] :
      isGate ? [BASIS[0], BASIS[1], intersection, active] : [BASIS[axis * 2], BASIS[axis * 2 + 1]];
    const mid = side ? cx + width / 2 + (W - cx - width / 2) * 0.47 : W / 2;
    const span = side ? W - cx - width / 2 - 8 : W - 20;
    const step = Math.min(span / 5.6, H / 8, 48);
    const dy = Math.min(step, H / (labels.length + 3));
    const sy = side ? cy - (labels.length - 1) * dy / 2 : top + H - noteH / 2;
    if (side && span > 118) {
      const title = huntMode ? 'OR ⊕ ' + labels[1] : isGate ? 'NAND64' : ['x','y','z'][axis] + ' · ' + basisName(tick);
      text(mid, sy - 1.42 * dy, title, colors.ink, 17, span);
      words.forEach((word, k) => {
        const y = sy + dy * k;
        const color = k === labels.length - 1 && huntMode ? colors.red :
          word === intersection ? colors.violet : colors.cyan;
        text(mid - 2.1 * step, y, labels[k], color, 14, step * 1.35);
        for (let i = 0; i < 4; i++) {
          const x = mid + (i - 0.85) * step;
          const on = bit(word, i << (axis * 2));
          g.dot(x, y, on ? color : colors.dim, step * 0.27, { ring: !on });
          text(x, y, String(on), on ? colors.bg : colors.ink, Math.min(step * 0.42, 15));
        }
      });
      const tail = huntMode ? (hunter.result.ok ? 'Δ = 0' : 'ctz(Δ) = ' + focus) :
        isGate ? '64 − ' + count(intersection) + ' = ' + count(active) : basisName(tick) + ' · ' + count(active) + '/64';
      text(mid, sy + (words.length + 0.38) * dy, tail, huntMode ? colors.ink : colors.cyan, 15, span);
    } else {
      const caption = huntMode ? (hunter.result.ok ? 'OR = OR′' : 'OR(1,1) = 1  ≠  XOR(1,1) = 0') :
        isGate ? 'B₀ ∩ B₁  ·  ' + count(intersection) + '   →   ¬∩  ·  ' + count(active) : '';
      text(mid, sy, caption, colors.ink, 14, span);
    }
  }

  function bead(x, y, r, color, key) {
    scene.bead(world(x, y), { key, color, r });
  }
  function drawZip() {
    const { slice, side, cut } = current;
    const n = zipper.width, h = H, y = f => top + f * h;
    const pitch = (W - 40) / n, at = i => 20 + (i + 0.5) * pitch;
    const x = at(slice.i), half = Math.max(11, pitch * 0.46);
    const r = Math.min(W / 67, h / 46, 10);
    // The two fans retract to one representative once both checks have passed.
    for (let i = 0; i < n; i++) {
      const closed = 2 * (i + 1) <= tick;
      const a = at(i), b = Math.min(pitch * 0.39, 20);
      if (closed) {
        g.dot(a, y(0.082), colors.violet, Math.min(4, pitch * 0.39));
      } else {
        for (const sign of [-1, 1]) {
          const color = sign < 0 ? (tick > 2 * i ? colors.violet : colors.cyan) : colors.violet;
          const tip = y(0.082 + sign * 0.059);
          g.poly([[a-b,tip],[a+b,tip],[a,y(0.082)]], color, { alpha: 0.64 });
        }
      }
    }
    const span = Math.min(W * 0.68, cut.length * 76);
    const low = W / 2 - span / 2, high = W - low;
    g.rect(x-half,y(0.005),x+half,y(0.159), colors.amber, { stroke: colors.amber, glow: 8, width: 2 });
    for (const [a,b] of [[x-half, low], [x+half, high]]) g.line([[a,y(0.16)],[b,y(0.225)]],colors.amber);
    g.rect(low,y(0.225),high,y(0.34),colors.amber,{ alpha: 0.055, stroke: colors.amber, glow: 6 });
    const names = ['aᵢ','bᵢ','cᵢ',...(side ? ['qᵢ','c₃ᵢ'] : ['c₁ᵢ','c₂ᵢ'])];
    cut.forEach((wire, j) => {
      const a = low + span * (j + 0.5) / cut.length;
      text(a,y(0.28),names[j],colors.amber,Math.min(16, h / 15));
      bead(a,y(0.345),r*0.88,colors.amber,'wire-' + wire);
    });
    const panels = [
      [L('左','LHS'),[9,9,5],colors.cyan], ['Posit[X]',[5,9],colors.violet],
      [L('右','RHS'),[9,9,5],colors.cyan]
    ];
    panels.forEach(([name, counts, color], j) => {
      const on = j === side || j === 1;
      const mid = W * (j + 0.5) / 3;
      const radius = W * 0.135, c = on ? color : colors.dim;
      const gates = slice.gates[[0,2,1][j]];
      const cap = y(0.49), tip = y(0.86);
      g.line([[W / 2,y(0.35)],[mid,y(0.385)]], c, { width: 2 });
      text(mid,y(0.429),name+' · '+gates,c,16,W * 0.3);
      g.poly([[mid-radius,cap],[mid+radius,cap],[mid,tip]],c,{alpha:0.13, stroke:c});
      counts.forEach((amount,k) => {
        const b = cap+(tip-cap)*k/(counts.length+0.55);
        const width = radius * (1-(b-cap)/(tip-cap));
        for (let u=0;u<amount;u++) {
          const a = mid+width*((u+0.5)*2/amount-1);
          g.line([[a,b],[mid,tip]],c,{alpha:0.5,width:1});
          bead(a,b,Math.min(r, width / amount * 0.88),c,'cone-'+j+'-'+k+'-'+u);
        }
      });
      if (on && tick) g.line([[mid,tip],[W/2,y(0.91)]], colors.violet, {width:2.5});
    });
    if (tick) bead(W/2,y(0.91),r,colors.violet,'merged');
    text(W/2,y(0.972),tick ? 'Δ = 0    ·    refᵢ   sxᵢ₊₁   saᵢ₊₁' :
      L('等待左侧核验', 'LHS check pending'),tick ? colors.violet : colors.dim,15,W-24);
  }

  function drawMP() {
    for (let i = 0; i < 2; i++) {
      const left = !i, done = tick > i;
      const x = f => W * (i + f) / 2, y = f => top + H * f;
      const color = done ? colors.violet : colors.dim;
      const r = Math.min(W / 36, H / 18);
      const word = (left ? mp.first : mp.second).results[0].vu;
      text(x(0.5),y(0.057),left ? 'X = B₀' : 'Q = B₀',colors.cyan,16);
      g.line([[x(0.5),y(0.12)],[x(0.72),y(0.21)],[x(0.72),y(0.46)],[x(0.5),y(0.56)]],colors.cyan,{width:2});
      if (left) g.line([[x(0.5),y(0.12)],[x(0.28),y(0.21)],[x(0.28),y(0.46)],[x(0.5),y(0.56)]],colors.cyan,{width:2});
      bead(x(0.5),y(0.12),r*0.6,colors.cyan);
      for (const [a,b] of [[0.72,0.32],[0.5,0.56]]) {
        bead(x(a),y(b),r,color);
        g.dot(x(a),y(b),color,r*1.27,{ring:true});
      }
      text(x(0.44),y(0.32),left ? '¬X' : '¬Q',colors.cyan,16);
      text(x(0.5),y(0.695),left ? 'P = X ↑ ¬X' : 'P → Q = P ↑ ¬Q',colors.ink,16,W*0.46);
      for (let m=0;m<64;m++) {
        const a=x(0.08+0.84*m/64);
        g.rect(a,y(0.773),a+W*0.005,y(0.84),done && bit(word,m)?color:colors.dim,{alpha:0.98});
      }
      text(x(0.5),y(0.935),done ? left ? 'P ≡ Const₁' : '(P → Q) ≡ Q' : L('待合并','Pending'),color,18,W*0.45);
    }
    g.arrow([W*0.29,top+H*0.56],[W*0.71,top+H*0.56],{color: tick ? colors.violet:colors.dim,width:3});
    text(W/2,top+H*0.47,'Const₁',colors.violet,14);
  }

  function drawGuard() {
    hunter.cut.forEach((wire, j) => {
      const x = (j + 0.5) * W / hunter.cut.length;
      const c = j < 6 ? colors.cyan : colors.red;
      text(x,top + H*0.19,'c' + sub[j],c);
      g.line([[x,top+H*0.3],[x,top+H*0.62]],c,{width:2});
      bead(x,top+H*0.3,W/34,c,'wire-'+wire);
      text(x,top+H*0.71,j<6 ? basisName(j) : '×',c,18);
    });
  }

  function drawTCB() {
    const routes = [
      ['MM0',L('给定理论','Theory'),L('公理与定理','Axioms'),L('定理','Theorem')],
      ['DRAT / LRAT',L('CNF 编码','CNF encoding'),'RUP / RAT',L('不可满足','UNSAT')],
      ['OQR-0',L('规格与绑定','Spec + pins'),'NAND64',L('合并或反例','Merge / ctz')]
    ];
    routes.forEach(([name, input, method, end], j) => {
      const x = W * (j + 0.5) / 3, y = f => top+H*f;
      const color = tick===j+1 ? colors.amber : [colors.violet,colors.dim,colors.cyan][j];
      const r = Math.min(W/26,H/14);
      const layers = [[4,2,1],[3,2,1],[4,4,4]][j];
      const at = (u,n) => x + (u-(n-1)/2)*r*1.65;
      layers.forEach((n,k) => {
        for (let u=0;u<n;u++) {
          const a = at(u,n), b = y(0.31+k*0.13);
          if (k<2) g.line([[a,b],[at(Math.floor(u*layers[k+1]/n),layers[k+1]),y(0.44+k*0.13)]],color,{width:2});
          bead(a,b,r*0.43,color);
        }
      });
      g.arrow([x,y(0.77)],[x,y(0.87)],{color});
      for (const [label,f,size] of [[name,0.05,17],[input,0.18,15],[method,0.7,15],[end,0.95,17]]) {
        text(x,y(f),label,f===0.18 ? colors.ink : color,size,W * 0.3);
      }
    });
  }

  function drawStrip() {
    const canvas = $('progressMap');
    const zip = preset === ZIP;
    const word = preset === CUBE ? current.word : preset === HUNT ? hunter.result.diff :
      preset === MP && tick ? (tick === 1 ? mp.first : mp.second).results[0].vu : null;
    canvas.hidden = !zip && word == null;
    if (!canvas.clientWidth) return;
    const plot = diagram(canvas);
    const n = zip ? zipper.width : 64, dx = plot.W / n;
    for (let i=0;i<n;i++) {
      if (zip) {
        for (let j=0;j<2;j++) plot.rect(i*dx,1+j*10,(i+0.86)*dx,9+j*10,
          tick > 2*i+j ? j ? colors.violet : colors.cyan : colors.dim,{alpha:0.93});
      } else if (word != null) {
        const on = bit(word,i);
        const color = preset === HUNT ? colors.red : colors.cyan;
        plot.rect(i*dx,on ? 3 : 12,(i+0.8)*dx,19,on ? color : colors.dim,{alpha:0.92});
      }
    }
    const m = zip ? current.slice.i : preset === CUBE ? lane : hunter.result.m;
    if (m !== undefined && preset !== MP) plot.rect(m*dx,0,(m+1)*dx,20,colors.amber,{stroke:colors.amber});
  }

  const paint = kit.painter(() => {
    if (!current) return;
    scene.begin();
    g = diagram(scene.overlay());
    W = scene.W;
    const title = $('stageTitle').parentElement;
    top = TRV.thumbMode ? 0 : Math.max(title.offsetTop + title.offsetHeight, controls.offsetTop + controls.offsetHeight) + 6;
    const bottom = TRV.thumbMode ? 0 : Math.max(48, $('stageAudit').offsetHeight + 18);
    H = Math.max(80, scene.H - top - bottom);
    switch (preset) {
      case CUBE: drawCrystal(); break;
      case MP: drawMP(); break;
      case HUNT: if (wide) drawGuard(); else drawCrystal(); break;
      case ZIP: drawZip(); break;
      case TCB: drawTCB(); break;
    }
    scene.end();
    drawStrip();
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
      // Each pair of completed calls seals one low bit. The last pair also seals both top carries.
      const completed = tick === kernel.evals ? merged : Math.floor(tick / 2);
      const evalIndex = Math.min(kernel.evals - 1, Math.max(0, tick - 1));
      const slice = slices[Math.floor(evalIndex / 2)], left = evalIndex % 2 === 0;
      const result = left ? slice.left : slice.right;
      return { slice, side: left ? 0 : 2, cut: result.cut, equation: 'A + B + C = R + Q_wide',
        audit: kernel.inputs + L(' 线', ' inputs') + ' · 2^' + kernel.inputs + (width === 6 ? ' = ' + states.toLocaleString('en-US') : '') + ' · ' +
          kernel.gates.toLocaleString('en-US') + ' NAND · ' + kernel.nodes.length.toLocaleString('en-US') +
          L(' 节点 · ', ' nodes · ') + tick + L(' 次求值 · ', ' evals · ') + completed + '/' + (width + 2),
        phase: 'W = ' + width + ' · i = ' + slice.i + ' · ' + (left ? 'LHS' : 'RHS') + ' · ' + result.cut.length + ' ' + L('线', 'wires'),
        expression: '(refᵢ,u₂ᵢ) = HA(rᵢ,sxᵢ) · (sxᵢ₊₁,saᵢ₊₁) = FA(qᵢ₊₁,saᵢ,u₂ᵢ)',
        rows: [
          [L('合并输出 · 含两位最高进位', 'Merged outputs · including two top carries'), completed + '/' + (width + 2)],
          [L('输入与状态空间', 'Inputs and state space'), kernel.inputs + ' ' + L('线', 'inputs') + ' · 2^' + kernel.inputs + (width === 6 ? ' = ' + states.toLocaleString('en-US') : '\n' + states)],
          [L('NAND 门 / 总线数', 'NAND gates / total wires'), kernel.gates.toLocaleString('en-US') + ' / ' + kernel.nodes.length.toLocaleString('en-US') + '\n' + slice.gates.join(' + ') + ' = ' + slice.gates.reduce((sum, gates) => sum + gates, 0) + ' / ' + L('片', 'slice')],
          [L('EvalMerge6 总量', 'EvalMerge6 total'), kernel.evals + ' ' + L('次调用', 'calls') + ' · 2 / ' + L('片', 'slice')],
          [L('当前切集', 'Inspected cut'), 'i = ' + slice.i + ' · ' + result.cut.length + ' ' + L('线', 'wires') + ' · ' + (left ? 'LHS' : 'RHS') + '\n' + result.cut.map((id) => 'w' + id).join(', ')],
          [L('三对精确合并', 'Three exact merges'), tick ? result.results.map((p, j) => ['sum','sx','sa'][j] + ' · ' + hex(p.vu) + '\nΔ = ' + hex(p.diff)).join('\n') : L('等待左侧核验', 'LHS check pending')],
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
    $('expression').textContent = preset === ZIP ?
      L('切片 ', 'Slice ') + (current.slice.i + 1) + '/' + zipper.width + ' · ' + tick + '/' +
      zipper.kernel.evals + L(' 次核验', ' checks') + ' · ' + zipper.kernel.gates.toLocaleString('en-US') + ' NAND' :
      current.expression;
    $('lane').value = String(lane);
    $('laneValue').hidden = preset !== CUBE;
    if (preset === CUBE) {
      $('laneValue').textContent = 'B₅…B₀ = ' + lane.toString(2).padStart(6, '0') + ' · u64[' + lane + '] = ' + bit(current.word, lane);
    }
    $('basisControls').hidden = preset !== CUBE;
    $('huntControls').hidden = preset !== HUNT;
    $('zipControls').hidden = preset !== ZIP;
    $('basis').value = String(tick <= 6 ? tick : 0);
    $('fault').setAttribute('aria-pressed', String(fault));
    $('guard').setAttribute('aria-pressed', String(wide));
    $('width').value = String(zipper.width);
    const rows = preset === TCB ? [
      [L('OQR-0 给定领域公理', 'OQR-0 supplied domain axioms'), '0'],
      ['MM0', L('按给定理论检查证明', 'Check a proof against a theory')],
      ['DRAT / LRAT', L('核对 CNF 反驳证书', 'Check a CNF refutation')],
      ['OQR-0', L('对切集上的输入直接求值', 'Evaluate all cut assignments')],
      [L('OQR-0 信任边界', 'OQR-0 trusts'), L('电路规格、输入绑定和求值器', 'Circuit spec, input binding, evaluator')],
      current.rows[5]
    ] : current.rows;
    const visible = preset === CUBE ? [0,2,3,4] : preset === MP ? [0,1,2,3,4,6] :
      preset === HUNT ? [0,1,2,3,4,5] : preset === ZIP ? [0,2,3,4,6,7] : [0,1,2,3,4,5];
    const extra = preset === TCB ? current.rows.slice(0,5) : rows.filter((_, i) => !visible.includes(i));
    $('detail').hidden = !extra.length;
    $('ledger').replaceChildren(...extra.map(([name, value]) => {
      const line = document.createElement('div'), exact = document.createElement('span');
      line.textContent = name + '\n';
      exact.textContent = value;
      line.append(exact);
      return line;
    }));
    $('readouts').replaceChildren(...visible.map(i => {
      const [name, value] = rows[i];
      const row = document.createElement('div'), label = document.createElement('dt'), content = document.createElement('dd');
      label.textContent = name;
      if (i === 0) {
        row.className = 'key';
        const key = document.createElement('b');
        key.textContent = value;
        content.append(key);
      } else content.textContent = value;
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
      if (next !== tick) {
        tick = next;
        pulse?.cancel();
        pulseTime = 1;
        renderContent();
        if (preset === CUBE && tick === 6 && !TRV.still && !TRV.reduceMotion) {
          // Draw intersection immediately, even if the next frame arrives after the entire tween.
          pulseTime = 0;
          paint.now();
          pulse = kit.tween(900, t => { pulseTime = t; paint(); });
        }
      }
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
      pulse?.cancel();
      pulseTime = 1;
      const showStill = TRV.still || (booting && (!TRV.embed || TRV.reduceMotion));
      tick = showStill ? Math.min(presets[id].still, maxTick()) : preset === MP ? 2 : 0;
      clock.rate = id === ZIP && zipper.width === 6 ? 1.5 : presets[id].rate;
      clock.setMax(maxTick(), true);
      clock.set(tick, true);
      Object.assign(scene.cam, camera());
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
    if (preset === CUBE) lane = 3;
    Object.assign(scene.cam, camera());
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
      red: TRV.css('--warn'), metal: TRV.css('--tr-line-hot'),
      ink: TRV.css('--ink'), bg: TRV.css('--stage-bg'), dim: TRV.css('--dim')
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
  if (TRV.figure && !TRV.reduceMotion) kit.autoplay(clock, stage);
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
