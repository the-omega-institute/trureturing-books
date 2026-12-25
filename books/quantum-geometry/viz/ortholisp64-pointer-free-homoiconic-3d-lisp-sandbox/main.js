const CONS = 'cons-vs-ortho64';
const META = 'klein-meta-eval';
const CROSS = 'chirality-cross';
const LET = 'let-posit-frame';
const WAVE = 'multiscale-wavelet';

const AXES = ['X', 'Y', 'Z'];
const LANE_SHIFTS = [4n, 20n, 36n];
const FRAME_SHIFTS = [52n, 56n, 60n];
const NIBBLE = 0xFn;
const ATOM = 7n;
const REF = 8n;
const XOR = 9n;
const AND = 10n;
const CROSS_OP = 11n;
const COND = 12n;
const EQ = 13n;
const LET_OP = 14n;
const META_OP = 15n;
const OPS = ['ID', 'XOR', 'AND', 'CROSS', 'COND', 'EQ', 'LET_POSIT', 'META_EVAL'];
const META_DATA_CODES = new Set([0n, 1n, 2n, 3n, 5n]);
const opName = (op) => OPS[Number(op - REF)];
const hex = (n, digits = 1) => '0x' + n.toString(16).toUpperCase().padStart(digits, '0');
const wordHex = (w) => hex(w, 16);
const nibble = (word, shift) => (word >> shift) & NIBBLE;
const quote = (op) => op & ATOM;
const unquote = (data) => (data & ATOM) | REF;

// Each lane has a head nibble and three operands, ordered from least to most significant.
const lane = (op, x = 0n, y = 0n, z = 0n) => op | (x << 4n) | (y << 8n) | (z << 12n);
function pack(root, x = 0n, y = 0n, z = 0n) {
  return BigInt.asUintN(64, root | (x << LANE_SHIFTS[0]) | (y << LANE_SHIFTS[1]) | (z << LANE_SHIFTS[2]));
}
function unpack(word) {
  return {
    root: nibble(word, 0n),
    lanes: LANE_SHIFTS.map((shift) => (word >> shift) & 0xFFFFn),
    frame: FRAME_SHIFTS.map((shift) => nibble(word, shift))
  };
}
function writeFrame(word, index, value) {
  const shift = FRAME_SHIFTS[index];
  return (word & ~(NIBBLE << shift)) | ((value & NIBBLE) << shift);
}
function cross(a, b) {
  const [x, y, z] = [a & 1n, (a >> 1n) & 1n, (a >> 2n) & 1n];
  const [u, v, w] = [b & 1n, (b >> 1n) & 1n, (b >> 2n) & 1n];
  return ((y & w) ^ (z & v)) | (((z & u) ^ (x & w)) << 1n) | (((x & v) ^ (y & u)) << 2n);
}
function apply(op, [x, y, z]) {
  switch (op) {
    case REF: return x & ATOM;
    case XOR: return (x ^ z) & ATOM;
    case AND: return (x & z) & ATOM;
    case CROSS_OP: return cross(x, z);
    case COND: return ((x & y) | ((x ^ ATOM) & z)) & ATOM;
    case EQ: return x === z ? ATOM : 0n;
    default: throw new RangeError('Operator requires its own evaluation phase: ' + hex(op));
  }
}
function evalLane(code, frame) {
  const op = nibble(code, 0n);
  if (op < REF) return op;
  if (op === LET_OP) return frame[0];
  if (op === META_OP) throw new RangeError('META_EVAL is only valid at the root');
  function leaf(shift) {
    const arg = nibble(code, shift);
    if (arg < REF) return arg;
    if (arg <= REF + 2n) return frame[Number(arg - REF)];
    return quote(arg);
  }
  const x = leaf(4n);
  const y = op === COND ? leaf(8n) : null;
  const z = op === REF ? null : leaf(12n);
  return apply(op, [x, y, z]);
}
class MetaDispatchError extends RangeError {
  constructor(data) {
    super('META_EVAL rejects raw data code ' + hex(data));
    this.data = data;
  }
}
export function evaluate(word) {
  const { root, lanes, frame } = unpack(word);
  if (root === LET_OP) {
    const x = evalLane(lanes[0], frame);
    const boundX = writeFrame(word, 0, x);
    const y = evalLane(lanes[1], unpack(boundX).frame);
    const boundY = writeFrame(boundX, 1, y);
    const result = evalLane(lanes[2], unpack(boundY).frame);
    const cleared = boundY & ((1n << 52n) - 1n);
    return { root, lanes, frame, values: [x, y, result], result, words: [word, boundX, boundY, cleared] };
  }
  if (root === META_OP) {
    const data = evalLane(lanes[1], frame);
    if (!META_DATA_CODES.has(data)) throw new MetaDispatchError(data);
    const values = [evalLane(lanes[0], frame), data, evalLane(lanes[2], frame)];
    const wake = unquote(data);
    return { root, lanes, values, result: apply(wake, values), wake };
  }
  if (root < REF) return { result: root };
  const x = evalLane(lanes[0], frame);
  const y = root === COND ? evalLane(lanes[1], frame) : null;
  const z = root === REF ? null : evalLane(lanes[2], frame);
  const values = [x, y, z];
  return { root, lanes, values, result: apply(root, values) };
}

const SAMPLE_WORD = pack(COND, lane(XOR, 5n, 0n, 2n), lane(CROSS_OP, 1n, 0n, 2n), lane(AND, 7n, 0n, 3n));
const LET_WORD = pack(LET_OP, lane(CROSS_OP, 1n, 0n, 2n), lane(XOR, REF, 0n, 1n), lane(COND, REF, REF + 1n, 2n));
const META_LANES = {
  cross: lane(XOR, 1n, 0n, 2n),
  xor: lane(XOR, 0n, 0n, 1n),
  and: lane(AND, 7n, 0n, 2n)
};
const metaWord = (choice) => choice === 'reject'
  ? writeFrame(pack(META_OP, 0n, LET_OP), 0, 8n)
  : pack(META_OP, 1n, META_LANES[choice], 2n);
const chiralityWords = (a, b) => [
  pack(CROSS_OP, lane(CROSS_OP, a, 0n, a), 0n, b),
  pack(CROSS_OP, a, 0n, lane(CROSS_OP, a, 0n, b))
];

// A cell stores two u64 fields. Odd car values encode immediates. Aligned
// nonzero values are pointers, and zero terminates a list.
function consHeap(tree) {
  const cells = new Map();
  const operands = [];
  const allocate = (items) => {
    const pointers = items.map(() => {
      const address = 0x100n + BigInt((operands.length * 13) % 67) * 16n;
      operands.push(address);
      return address;
    });
    items.forEach((item, index) => {
      const car = Array.isArray(item) ? allocate(item) : (item << 1n) | 1n;
      cells.set(pointers[index], new BigUint64Array([car, pointers[index + 1] ?? 0n]));
    });
    return pointers[0];
  };
  const entry = allocate(tree);
  return { cells, entry };
}
const isPointer = (value) => value !== 0n && (value & 1n) === 0n;
function evalHeap({ cells, entry }) {
  const trace = [];
  function walk(address) {
    const args = [];
    while (address !== 0n) {
      const [car, cdr] = cells.get(address);
      trace.push(address);
      args.push(isPointer(car) ? walk(car) : car >> 1n);
      address = cdr;
    }
    return apply(args[0], args.slice(1));
  }
  return { result: walk(entry), trace };
}
const laneTree = (code) => [0n, 4n, 8n, 12n].map((shift) => nibble(code, shift));
const sampleTree = [COND, ...unpack(SAMPLE_WORD).lanes.map(laneTree)];
const sampleHeap = consHeap(sampleTree);
const heapRun = evalHeap(sampleHeap);
const sampleRun = evaluate(SAMPLE_WORD);
const letRun = evaluate(LET_WORD);

const childSlots = [1n, 2n, 3n];
const primeCoordinate = ([x, y, z]) => 2n ** x * 3n ** y * 5n ** z;
const tiles = new BigUint64Array([
  pack(COND, lane(XOR, REF, 0n, 1n), lane(AND, REF + 1n, 0n, 7n), lane(XOR, REF + 2n, 0n, 2n)),
  SAMPLE_WORD, pack(XOR, 1n, 0n, 2n), pack(XOR, 1n, 0n, 4n)
]);

const presets = {
  [CONS]: {
    still: 16, speed: 2.75,
    title: ['堆链表与单字树 · 256 B / 8 B', 'Heap vs. register · 256 B / 8 B'],
    note: ['填充链表在完整遍历中访问 16 个单元。驻留字先归约三个独立分支，再按位掩码合并。', 'A full traversal visits 16 cells in the padded lists. The resident word reduces three independent branches before the mask blend.']
  },
  [META]: {
    still: 3, speed: 1.25,
    title: ['Klein 环 · 翻转位 3', 'Klein ring · Flip bit 3'],
    note: ['先读取 Y 的原始四位值。仅接受 0、1、2、3、5，随后设置位 3 并调用对应算符。', 'Read the raw four-bit Y value first. Only 0, 1, 2, 3 and 5 proceed to set bit 3 and dispatch an operator.']
  },
  [CROSS]: {
    still: 2, speed: 1.1,
    title: ['𝔽₂³ 叉积 · 改变括号', '𝔽₂³ cross product · Regrouping'],
    note: ['左树为零。右树同轴得零，异轴先得第三轴，再得末轴。', 'Left gives 0. Right gives 0 for equal axes, else third axis → last axis.']
  },
  [LET]: {
    still: 3, speed: 1.05,
    title: ['LET_POSIT · 寄存器内作用域', 'LET_POSIT · Scope inside a register'],
    note: ['先写 X，再读 X 并写 Y。第三拍读工作区，返回结果并清空这 12 位。', 'Write X, then read X to write Y. Beat 3 reads the frame, returns the result and clears its 12 bits.']
  },
  [WAVE]: {
    still: 3, speed: 1,
    title: ['ChairTile64 · 多字布局提案', 'ChairTile64 · Proposed multi-word layout'],
    note: ['ChairTile64 / ChairAddr64 连续数组是布局提案。跨字绑定、求值和完整 AST 编码仍开放。', 'Contiguous ChairTile64 / ChairAddr64 arrays are a layout proposal. Cross-word binding, evaluation and full AST encoding remain open.']
  }
};

const sampleExpr = '(cond (xor 5 2) (cross 1 2) (and 7 3))';
const letExpr = '(let* ((X (cross 1 2)) (Y (xor X 1))) (cond X Y 2))';
const metaExpr = { cross: '(xor 1 2)', xor: '(xor 0 1)', and: '(and 7 2)' };
const phaseNames = {
  [META]: [['载入一个字', 'Load one word'], ['求值 Y 分支', 'Reduce the Y branch'], ['翻转位 3', 'Flip bit 3'], ['调用合成的算符', 'Apply the synthesized operator']],
  [CROSS]: [['展开括号', 'Expand the parentheses'], ['先算内层叉积', 'Reduce the inner cross product'], ['合并到根', 'Reduce the outer cross product']],
  [LET]: [['装入空帧', 'Load the empty frame'], ['写入 X 的 4 位槽', 'Write the 4-bit X slot'], ['读取 X，写入 Y', 'Read X and write Y'], ['返回结果，清空作用域', 'Return the result and clear scope']],
  [WAVE]: [['查看根片段', 'Inspect root fragment'], ['查看 X 子片段', 'Inspect child fragment X'], ['查看 Y 子片段', 'Inspect child fragment Y'], ['查看 Z 子片段', 'Inspect child fragment Z']]
};

const basisNames = ['eₓ', 'eᵧ', 'e𝓏'];
const axisName = value => value === 0n ? '0' : basisNames[Math.log2(Number(value))];
const cubeFaces = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [3, 0, 4, 7]];
const cubeCorners = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];

function mount() {
  const { TRV } = window;
  const { kit, L, palette: P } = TRV;
  const C = { cyan: P.cyan, gold: P.amber, violet: P.violet, red: P.warn,
    metal: P.faint, deep: P['panel-edge'], white: P.ink, dark: P.void, bit: P['line-hot'] };
  const branchColors = [P.cyan, P.magenta, P.violet];
  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const title = $('stageTitle');
  const equation = $('equation');
  const legend = $('legend');
  if (TRV.figure || TRV.shot) legend.prepend(equation);
  if (TRV.figure) {
    stage.querySelector('.hud-tr').prepend($('stageControls'));
    document.querySelector('.transport').append($('infoBtn'));
  }
  const defaultCamera = { yaw: 0.22, pitch: 0.36, zoom: 1 };
  const scene = kit.solid(stage, { canvas: $('cv'), ...defaultCamera, wheel: false, onChange: () => paint() });
  let preset = CONS;
  let choice = 'cross';
  let basis = [1n, 2n];
  let quoting = false;
  let tick = 0;
  let current;
  let equationId;
  let equationSlots = [];
  let batch;
  let selectedField = -1;
  if (new URLSearchParams(location.search).get('tour') === '1') document.documentElement.dataset.tour = '1';

  function box(place, point, size, color) {
    if (!batch.has(color)) batch.set(color, { vertices: [], faces: [] });
    const mesh = batch.get(color);
    const offset = mesh.vertices.length;
    cubeCorners.forEach((corner) => {
      mesh.vertices.push(place.point(point.map((value, i) => value + corner[i] * size[i] / 2)));
    });
    cubeFaces.forEach((face) => mesh.faces.push(face.map((index) => index + offset)));
  }
  function path(place, id, points, color, radius = 0.035) {
    scene.tube(id, points.map(place.point), { color, r: radius * place.scale, sides: 5 });
  }
  function tag(place, id, point, text, kind = 'node-label') {
    scene.tag(id, place.point(point), TRV.esc(text), kind);
  }
  function label(place, id, text, kind = '') {
    scene.tag(id, place.caption, TRV.esc(text), 'caption ' + kind, { screen: true });
  }

  // Set the lane centers in the camera plane, then keep each model's geometry in world space.
  function slots(pair) {
    const { W, H, cam, unit, cx, cy } = scene;
    const top = TRV.thumbMode ? 0 : title.parentElement.offsetTop + title.parentElement.offsetHeight + 8;
    const bottom = TRV.thumbMode ? 0 : legend.offsetHeight + 20;
    const stacked = pair && W < H - top;
    const columns = pair && !stacked ? 2 : 1;
    const rows = stacked ? 2 : 1;
    const slotW = W / columns;
    const rowH = (H - top - bottom) / rows;
    const slotH = rowH - (TRV.thumbMode ? 0 : 30);
    const spanX = pair ? 5.86 : preset === LET && W < 580 ? 6.2 : 8.6;
    const spanY = preset === META ? 4.45 : 4.7;
    const scale = Math.min((slotW - 8) / spanX, slotH / spanY) / unit;
    const sy = Math.sin(cam.yaw), cyaw = Math.cos(cam.yaw);
    const sp = Math.sin(cam.pitch), cp = Math.cos(cam.pitch);
    const right = [cyaw, -sy, 0];
    const up = [sy * sp, cyaw * sp, cp];
    return Array.from({ length: pair ? 2 : 1 }, (_, i) => {
      const sx = (columns === 1 ? slotW / 2 : (i + 0.5) * slotW) - cx;
      const sz = cy - (top + (stacked ? i : 0) * rowH + slotH / 2);
      const origin = right.map((value, j) => (value * sx + up[j] * sz) / unit);
      const captionHeight = Math.min(slotH / 2, scale * unit * spanY / 2);
      return { scale, px: scale * unit, width: slotW, caption: [sx + cx, cy - sz + captionHeight + 12],
        point: (p) => p.map((value, j) => origin[j] + value * scale) };
    });
  }

  function plate(place, width, height, color) {
    box(place, [0, 0.67, 0], [width, 0.25, height], color);
    const step = (width - 0.26) / 8;
    for (let i = 0; i < 8; i++) {
      box(place, [(i - 3.5) * step, 0.48, -height / 2 + 0.12], [step * 0.85, 0.12, 0.05], C.bit);
    }
  }

  // Jittered locations encode the scattered addresses, independent of traversal order.
  const scattered = [
    [-2.07, .14, 1.82], [-.71, -.23, 1.5], [.69, .4, 1.87], [2.19, -.19, 1.23],
    [-1.76, -.55, .65], [-.19, .03, .53], [1.22, -.32, .68], [2.05, .36, -.05],
    [-2.21, .26, -.45], [-.78, -.38, -.37], [.52, -.4, -.67], [2.18, -.51, -.83],
    [-1.83, -.02, -1.36], [-.43, -.37, -1.79], [.82, .2, -1.7], [2.12, .09, -1.89]
  ];
  const positions = new Map([...sampleHeap.cells.keys()].sort((a, b) => Number(a - b))
    .map((addr, index) => [addr, scattered[index]]));

  function drawHeap(place) {
    const { trace } = heapRun;
    const cursor = trace[tick - 1];
    const next = trace[tick];
    const visited = new Set(trace.slice(0, tick));
    for (const [addr, pair] of sampleHeap.cells) {
      const at = positions.get(addr);
      const [x, y, z] = at;
      const active = cursor === addr;
      box(place, at, [1.02, .48, .61], active ? C.gold : visited.has(addr) ? P.dim : C.metal);
      pair.forEach((pointer, port) => {
        const hue = port ? P.violet : P.cyan;
        const slot = [x + (port ? .24 : -.24), y - .26, z];
        box(place, slot, [.39, .1, .42], isPointer(pointer) ? hue : C.deep);
        if (!isPointer(pointer)) return;
        const [tx, ty, tz] = positions.get(pointer);
        const end = [tx, ty - .26, tz + .23];
        const bend = [(tx + x) / 2 + (port ? -.36 : .36), -1.3, (tz + z) / 2 + (port ? .58 : -.48)];
        const curve = t => slot.map((v, i) => (1 - t) ** 2 * v + 2 * t * (1 - t) * bend[i] + t ** 2 * end[i]);
        const chasing = next === pointer;
        const color = chasing ? C.gold : hue;
        path(place, 'ptr-' + addr + '-' + port, Array.from({ length: 15 }, (_, j) => curve(j / 14)),
          color, chasing ? .054 : .022);
        scene.arrow(place.point(curve(.83)), place.point(end), { color, headSize: chasing ? 10 : 6 });
        if (chasing) scene.bead(place.point(curve(clock.t - tick)), { key: 'chase', color, r: place.px * .1 });
      });
      if (active || place.px >= 44) {
        tag(place, 'addr-' + addr, [x, y - .36, z + .12], hex(addr), active ? 'address active' : 'address');
      }
    }
    const bytes = sampleHeap.cells.size * 2 * BigUint64Array.BYTES_PER_ELEMENT;
    label(place, 'heap-label', sampleHeap.cells.size + ' ConsCell · ' + bytes + ' B' +
      (tick === trace.length ? ' → ' + heapRun.result : ''));
  }

  function drawComparison(places) {
    drawHeap(places[0]);
    const place = places[1];
    const root = [0, 0, 1.78];
    const centers = [[-1.71, .65, .55], [0, -.63, .55], [1.71, .65, .55]];
    function node(index, pos, radius, value, hue, kind) {
      const active = selectedField === index;
      const color = active ? C.gold : hue;
      scene.bead(place.point(pos), { key: 'ast-' + index, color, glow: .45,
        r: place.px * radius * (active ? 1.22 : 1) / scene.lw });
      const front = kit.v3.add(pos, kit.v3.scale(scene.facing(), radius * 1.32));
      tag(place, 'ast-label-' + index, front, value, 'node-label ' + kind);
    }
    const { lanes, values, result } = sampleRun;
    const compact = place.px < 48;
    node(0, root, .45, tick > 1 ? (compact ? result : 'COND→' + result) : compact ? hex(sampleRun.root) : 'COND', P.sigma, 'root');
    lanes.forEach((code, i) => {
      const color = branchColors[i];
      const center = centers[i];
      const base = 1 + 4 * i;
      const op = opName(nibble(code, 0n));
      path(place, 'branch-' + i, [root, center], color, .063);
      node(base, center, .36, tick > 0 ? values[i] : compact ? nibble(code, 0n).toString(16).toUpperCase() : op, color, 'branch');
      for (let j = 0; j < 3; j++) {
        const leaf = [center[0] + (j - 1) * .57, center[1] + (j === 1 ? -.53 : .25), -.7];
        path(place, 'leaf-' + i + '-' + j, [center, leaf], color, .035);
        node(base + j + 1, leaf, .216, nibble(code, BigInt(4 * (j + 1))), color, 'leaf');
      }
      const x = center[0];
      const pillarColor = selectedField === 13 + i ? C.gold : color;
      const pos = [x, 0, -1.72];
      box(place, pos, [.72, .72, .94], C.metal);
      for (let bit = 0; bit < 4; bit++) {
        box(place, [x, -.39, -2.05 + .22 * bit], [.63, .08, .143], pillarColor);
      }
      tag(place, 'posit-' + i, [x, -.48, -1.60], compact ? AXES[i] : 'Posit[' + AXES[i] + ']', 'node-label pillar');
    });
    label(place, 'word-label', 'u64 · 8 B' + (tick > 1 ? ' → ' + result : '') +
      (place.width >= 380 ? ' · ' + wordHex(SAMPLE_WORD) : ''), 'cyan-label');
  }

  function drawMeta(place) {
    const { wake, values, result } = current.run;
    const raw = values[1];
    const rejected = wake === undefined;
    const t = kit.clamp(clock.t - 1, 0, 1);
    const phase = quoting ? 1 - t : t;
    // Follow one rim for 2π. The transverse section reverses, carrying the
    // same three low bits from one side of the cut to the other.
    const band = (u, v) => {
      const offset = .65 * v;
      const turn = u / 2 - 1.15;
      const radial = offset * Math.cos(turn);
      return [(3.05 + radial) * Math.cos(u), 1.46 * offset * Math.sin(turn), (1.53 + radial) * Math.sin(u)];
    };
    const cut = Math.PI / 2;
    scene.surface('klein', (u, v) => place.point(band(u, v)), {
      u: [cut, cut + kit.TAU], v: [-1, 1], nu: 108, nv: 10,
      color: P.blue, grid: { every: [9, 5], alpha: .22 }
    });
    for (const side of [-1, 1]) {
      path(place, 'rim-' + side, Array.from({ length: 97 }, (_, i) => band(cut + kit.TAU * i / 96, side)), P.cyan, .024);
    }
    const data = [-2.84, -.82, .1];
    const gate = [2.84, -.82, .1];
    const crystal = [[-.74, 0, 0], [0, -.63, 0], [.74, 0, 0], [0, .63, 0], [0, 0, .9], [0, 0, -.9]];
    scene.poly('crystal', {
      vertices: crystal.map(p => place.point(kit.v3.add(p, data))),
      faces: [[0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4], [0, 3, 5], [3, 2, 5], [2, 1, 5], [1, 0, 5]]
    }, { color: rejected ? P.warn : P.cyan, edges: true });
    const gateColor = rejected ? C.metal : phase === 1 ? P.amber : P.violet;
    for (const side of [-1, 1]) {
      const x = gate[0] + side * (.57 + .19 * phase);
      box(place, [x, gate[1], gate[2]], [.28, .72, 1.43], gateColor);
      box(place, [x - side * .17, gate[1], .73], [.39, .72, .22], gateColor);
      box(place, [x - side * .17, gate[1], -.53], [.39, .72, .22], gateColor);
    }
    const p = [data[0] + phase * (gate[0] - data[0]), -1.53, .14];
    const front = [p[0], p[1] - .35, p[2]];
    const nib = rejected ? raw : phase >= .5 ? wake : raw;
    if (!rejected) {
      const now = band(cut + phase * kit.TAU, 1);
      scene.bead(place.point(now), { key: 'klein-bit', color: P.amber, r: .13 * place.px });
      const input = [-1.93, -.8, 0], output = [1.93, -.8, 0];
      scene.arrow(place.point(quoting ? output : input), place.point(quoting ? input : output),
        { color: P.sigma, width: 2, headSize: 12 });
      for (let bit = 0; bit < 4; bit++) {
        const on = (nib & (1n << BigInt(bit))) !== 0n;
        box(place, [p[0] + (.5 - bit / 3) * .93, p[1], p[2]], [.26, .23, .48],
          bit === 3 ? (on ? P.amber : P.faint) : on ? P.cyan : C.deep);
      }
      tag(place, 'bit-code', [front[0], front[1], front[2] - .60], nib.toString(2).padStart(4, '0'), 'register-label');
    }
    tag(place, 'passive', [-3.08, -.94, 1.44], L('数据 ', 'Data ') + hex(raw), 'register-label');
    tag(place, 'active', [3.08, -.94, 1.44], rejected ? L('关闭', 'Closed') : opName(wake) + ' ' + hex(wake), 'register-label');
    const text = rejected ? L('拒绝', 'Rejected') : (quoting ? 'quote' : 'unquote') + ' · bit 3';
    tag(place, 'direction', [0, -.58, .56], text, 'register-label');
    const caption = rejected ? 'META_EVAL · ' + L('在 Y 停止', 'Stop at Y')
      : quoting ? hex(wake) + ' → ' + hex(raw) + ' · ' + L('数据', 'Data')
      : metaExpr[choice] + ' → ' + hex(raw) + ' → ' + opName(wake) + '(1, 2) = ' + result;
    label(place, 'meta-label', caption, 'cyan-label');
  }

  function drawChirality(places) {
    const [a, b] = basis;
    places.forEach((place, i) => {
      const run = current.runs[i];
      const inner = run.values[i ? 2 : 0];
      const origin = [-1.33, 0, -.31];
      const result = tick < 2 ? inner : run.result;
      const vanishes = tick > 0 && result === 0n;
      const radius = 1.4;
      const axis = (k, d) => origin.map((v, j) => v + (k === j ? d : 0));
      // A cyclic view of the three orthogonal unit vectors, separate from the AST.
      const angle = .55;
      const rotate = ([x, y, z]) => [
        origin[0] + (x - origin[0]) * Math.cos(angle) - y * Math.sin(angle),
        (x - origin[0]) * Math.sin(angle) + y * Math.cos(angle), z
      ];
      const point = (k, d) => rotate(axis(k, d));
      for (let j = 0; j < 3; j++) {
        const value = 1n << BigInt(j);
        const active = tick > 0 && result === value;
        const color = active ? C.gold : branchColors[j];
        const endpoint = point(j, radius);
        scene.arrow(place.point(origin), place.point(endpoint), {
          color, width: active ? 5 : 3, headSize: Math.min(16, .34 * place.px), alpha: vanishes ? .39 : 1
        });
        tag(place, 'axis-' + i + '-' + j, point(j, radius + .33), axisName(value), 'axis');
      }
      if (vanishes) scene.ring(place.point(origin), { key: 'zero-' + i, r: .22 * place.px, color: P.warn });
      const root = [1.33, 0, 1.7];
      const branch = [i ? 1.82 : .76, 0, .09];
      const nodes = [root, branch, [i ? .68 : 2.0, 0, .09],
        [branch[0] - .58, .09, -1.42], [branch[0] + .58, -.09, -1.42]];
      const values = [tick === 2 ? run.result : null, tick ? inner : null, i ? a : b, a, i ? b : a];
      nodes.forEach((pos, index) => {
        const value = values[index];
        const color = value === null ? P.sigma : value === 0n ? P.warn : branchColors[Math.log2(Number(value))];
        if (index) path(place, 'edge-' + i + '-' + index, [index <= 2 ? root : branch, pos], color, .046);
        const r = index < 2 ? .38 : .32;
        scene.bead(place.point(pos), { key: 'cross-' + i + '-' + index, r: place.px * r, color });
        tag(place, 'term-' + i + '-' + index, kit.v3.add(pos, kit.v3.scale(scene.facing(), r * 1.2)),
          value === null ? '×' : place.px < 34 ? value : axisName(value), 'node-label term');
      });
      const innerText = axisName(a) + ' × ' + axisName(i ? b : a) + ' = ' + axisName(inner);
      const outerText = axisName(run.values[0]) + ' × ' + axisName(run.values[2]) + ' = ' + axisName(run.result);
      label(place, 'cross-label-' + i, tick === 2 && i ? outerText : innerText, i ? 'cyan-label' : '');
    });
  }

  function drawFrame(place) {
    const word = letRun.words[tick];
    const { frame } = unpack(word);
    const compact = scene.W < 580;
    plate(place, compact ? 5.7 : 8.05, compact ? 4.08 : 3.32, C.deep);
    const columns = compact ? 8 : 16;
    const groupW = (compact ? 5.12 : 7.52) / columns;
    const groupX = (group) => (group % columns - (columns - 1) / 2) * groupW;
    for (let group = 0; group < 16; group++) {
      const field = group >= 13 ? group - 13 : group === 0 ? -1 : Math.floor((group - 1) / 4);
      const color = field < 0 ? C.violet : branchColors[field];
      const x = groupX(group);
      const z = compact ? (group < columns ? -1.27 : -0.23) : -0.46;
      box(place, [x, -0.09, z], [groupW * 0.93, 0.78, 0.94], group >= 13 ? C.metal : color);
      for (let bit = 0; bit < 4; bit++) {
        const on = ((word >> BigInt(4 * group + bit)) & 1n) !== 0n;
        box(place, [x, -0.50, z - 0.32 + bit * 0.215], [groupW * 0.55, 0.09, 0.13], on ? (group >= 13 ? C.gold : C.white) : C.dark);
      }
    }
    const flow = compact
      ? [[-1.71, -0.06, 1.46], [0, -0.06, 1.46], [1.71, -0.06, 1.46]]
      : [[-2.33, -0.06, 0.98], [-0.57, -0.06, 0.98], [1.18, -0.06, 0.98]];
    flow.forEach((p, i) => {
      const active = tick === i + 1;
      box(place, p, [1.56, 0.76, 0.62], active ? C.gold : branchColors[i]);
      tag(place, 'let-op-' + i, [p[0], -0.49, p[2]], opName(nibble(letRun.lanes[i], 0n)) + (tick > i ? ' → ' + letRun.values[i] : ''));
      const x = groupX(13 + i);
      const vault = [x, -0.46, compact ? 0.46 : 0.36];
      box(place, vault, [groupW * 0.91, 0.55, 0.46], frame[i] ? branchColors[i] : C.bit);
      tag(place, 'frame-' + i, [x, -0.79, vault[2]], AXES[i] + '=' + frame[i], 'register-label');
      const bend = compact ? 0.91 : 0.59;
      if (i < 2) path(place, 'bridge-' + i, [p, [p[0], -0.77, bend], [x, -0.77, bend], vault], active ? C.gold : branchColors[i], 0.039);
    });
    tag(place, 'frame-caption', compact ? [-1.26, -0.62, 0.46] : [2.96, -0.42, 1.24], 'bits 52–63', 'register-label');
    const read = tick === 3 ? '0x000 · ' + L('作用域结束', 'scope exit') : hex(word >> 52n, 3);
    label(place, 'frame-word', wordHex(word) + '  ·  ' + read, 'cyan-label');
  }

  function drawWave(places) {
    const place = places[0];
    plate(place, 5.7, 4.05, C.deep);
    const centers = [[0, -0.10, 0.80], [-1.7, 0.08, -0.68], [0, -0.43, -0.85], [1.7, 0.08, -0.68]];
    centers.slice(1).forEach((p, i) => {
      path(place, 'tile-link-' + i, [p, centers[0]], tick === i + 1 ? branchColors[i] : C.bit, 0.04);
    });
    for (const [i, p] of centers.entries()) {
      const color = i === tick ? C.gold : i ? branchColors[i - 1] : C.violet;
      for (let x = 0; x < 2; x++) {
        for (let y = 0; y < 2; y++) {
          for (let z = 0; z < 2; z++) {
            if (x && y && z) continue;
            box(place, [p[0] + (x - 0.5) * 0.62, p[1] + (y - 0.5) * 0.62, p[2] + (z - 0.5) * 0.62], [0.57, 0.57, 0.57], color);
          }
        }
      }
      const fragment = i ? AXES[i - 1] : L('根', 'Root');
      tag(place, 'tile-tag-' + i, [p[0], p[1] - 0.72, p[2] - 0.64], fragment, 'register-label');
    }
    label(place, 'tile-label', L('树片段 · MODEL', 'Tree fragments · MODEL'), 'cyan-label');
    const array = places[1];
    plate(array, 5.7, 4.05, C.deep);
    for (let i = 0; i < tiles.length; i++) {
      const color = i === tick ? C.gold : i ? branchColors[i - 1] : C.violet;
      const x = (i - 1.5) * 1.24;
      box(array, [x, -0.02, 0], [1.18, 0.58, 1.34], color);
      tag(array, 'offset-' + i, [x, -0.45, 0], '+' + (i * tiles.BYTES_PER_ELEMENT) + (array.px < 40 ? '' : ' B'), 'register-label');
    }
    label(array, 'array-label', (array.width < 255 ? 'u64' : L('连续 u64 数组', 'Contiguous u64 array')) + ' · ' + tiles.byteLength + ' B', 'cyan-label');
  }

  const paint = kit.painter(() => {
    if (!current) return;
    scene.begin();
    batch = new Map();
    const places = slots(preset === CONS || preset === CROSS || preset === WAVE);
    switch (preset) {
      case CONS: drawComparison(places); break;
      case META: drawMeta(places[0]); break;
      case CROSS: drawChirality(places); break;
      case LET: drawFrame(places[0]); break;
      case WAVE: drawWave(places); break;
    }
    for (const [color, mesh] of batch) scene.poly('boxes-' + color, mesh, { color, edges: false, pick: false });
    scene.end();
  }, [stage]);

  function makeReadout() {
    if (preset === CONS) {
      const chases = heapRun.trace.length;
      const bytes = sampleHeap.cells.size * 16;
      const wordBytes = BigUint64Array.BYTES_PER_ELEMENT;
      const [mask, y, z] = sampleRun.values;
      return {
        expression: sampleExpr,
        formula: ['cons', [...sampleRun.values, sampleRun.result]],
        rows: [
          [L('两个表示的结果', 'Result from both representations'), 'cons = ' + heapRun.result + ' · OrthoLisp-64 = ' + sampleRun.result],
          [L('填充的两层 cons 链表', 'Padded two-level cons lists'),
            sampleHeap.cells.size + ' ConsCells · ' + bytes + L(' 字节（不含头部）· 完整遍历访问 ', ' Bytes before headers · ') + chases + L(' 个单元', ' full-traversal cell visits')],
          [L('单个驻留字', 'Resident word'), wordHex(SAMPLE_WORD) + '\n13 × 4 + 3 × 4 = 52 + 12 = 64 ' + L('位', 'bits')
            + '\n' + wordBytes + L(' 字节 · 0 次指针解引用', ' Bytes · 0 pointer dereferences')],
          [L('表示存储比', 'Representation storage ratio'), bytes / wordBytes + ' : 1'],
          [L('单字求值的堆回收', 'Heap reclamation in one-word evaluation'), L('求值分配 0 个堆对象，因此无需堆回收。', 'Evaluation allocates 0 heap objects, so it needs no heap reclamation.')],
          [L('地址读取', 'Heap read'), tick ? hex(heapRun.trace[tick - 1]) : L('等待读取', 'Ready')],
          [L('COND 三位掩码混合', 'COND 3-bit mask blend'), `((${mask} & ${y}) | ((${mask} ^ 7) & ${z})) & 7 = ${sampleRun.result}`]
        ]
      };
    }
    if (preset === META) {
      const word = metaWord(choice);
      const rule = [L('允许的原始四位值', 'Allowed raw four-bit values'), '{' + [...META_DATA_CODES].join(', ') + '}'];
      const wordRow = [L('无指针字', 'Pointer-free word'), wordHex(word)];
      const rootRow = ['rootOp', '0xF · META_EVAL'];
      try {
        return metaSuccess(evaluate(word), wordRow, rootRow, rule);
      } catch (error) {
        if (!(error instanceof MetaDispatchError)) throw error;
        const { root, lanes } = unpack(word);
        return {
          run: { root, lanes, values: [null, error.data, null] },
          expression: '(meta-eval 0 (env-x) 0)',
          formula: ['reject', [error.data]],
          rows: [
            [L('分派结果', 'Dispatch result'), L('拒绝 · 原始码 ', 'Rejected · raw code ') + error.data],
            wordRow, rootRow, rule,
            [L('Y 分支', 'Y branch'), 'ENV_X → envX = ' + error.data],
            [L('求值顺序', 'Evaluation order'), L('Y 后立即停止，未求值 X 和 Z。', 'Stops immediately after Y. X and Z are skipped.')]
          ]
        };
      }
    }
    if (preset === CROSS) {
      const [a, b] = basis;
      const words = chiralityWords(a, b);
      const runs = words.map(evaluate);
      return {
        runs, expression: '((' + a + ' × ' + a + ') × ' + b + ')   /   (' + a + ' × (' + a + ' × ' + b + '))',
        formula: ['cross', [a, b, runs[0].result, runs[1].result]],
        rows: [
          [L('左 / 右', 'Left / Right'), runs.map((run) => run.result).join(' / ')],
          [L('左括号字', 'Left-associated word'), wordHex(words[0])],
          [L('右括号字', 'Right-associated word'), wordHex(words[1])],
          [L('内层叉积', 'Inner cross products'), 'subX: ' + hex(runs[0].lanes[0], 4) + ' → ' + runs[0].values[0] + '\nsubZ: ' + hex(runs[1].lanes[2], 4) + ' → ' + runs[1].values[2]],
          [L('布尔向量空间', 'Boolean vector space'), '𝔽₂³ · eₓ=1 · eᵧ=2 · e𝓏=4']
        ]
      };
    }
    if (preset === LET) {
      const [x, y, result] = letRun.values;
      const frame = unpack(letRun.words[tick]).frame;
      return {
        expression: letExpr, formula: ['frame', [...frame, x, y, 2n, result]],
        rows: [
          [L('结果', 'Result'), result],
          [L('初始字', 'Initial word'), wordHex(LET_WORD)],
          ['rootOp', hex(letRun.root) + ' · LET_POSIT'],
          [L('当前字', 'Current word'), wordHex(letRun.words[tick])],
          ['Posit[X, Y, Z] · bits 52–63', frame.join(' | ')],
          [L('顺序绑定', 'Sequential bindings'), 'X (0x8) → ' + x + ' · Y (0x9) → ' + y],
          [L('退出作用域', 'Scope exit'), L('返回时丢弃帧，无需堆回收。', 'Return discards the frame without heap reclamation.')]
        ]
      };
    }
    const prime = primeCoordinate(childSlots);
    return {
      expression: '[root, X, Y, Z]',
      formula: ['wave', [...childSlots, prime]],
      rows: [
        [L('连续数组（MODEL）', 'Contiguous array (MODEL)'), 'ChairTile64 / ChairAddr64 · ' + tiles.length + ' × ' + tiles.BYTES_PER_ELEMENT + ' B = ' + tiles.byteLength + ' B'],
        [L('选中的数组槽', 'Selected array slot'), tick + ' → +' + tick * tiles.BYTES_PER_ELEMENT + ' B'],
        [L('选中的片段字', 'Selected fragment word'), wordHex(tiles[tick])],
        [L('PrimeZeck64 方案中的素数幂乘积', 'Prime-power product proposed for PrimeZeck64'), '(' + childSlots.join(', ') + ') → ' + prime],
        [L('开放问题（OPEN）', 'Open questions (OPEN)'), L('跨字操作数绑定、跨字求值及完整代数 AST 编码', 'Cross-word operand binding, cross-word evaluation and full algebraic AST encoding')]
      ]
    };
  }

  function metaSuccess(run, wordRow, rootRow, rule) {
    const data = run.values[1];
    const quoted = quote(run.wake);
    const flip = quoting
      ? ['quote', [hex(run.wake), hex(run.wake), quoted]]
      : ['unquote', [data, data, hex(run.wake)]];
    const [x, , z] = run.values;
    const symbol = { cross: ' ×_B ', xor: ' ⊕ ', and: ' & ' }[choice];
    return {
      run, formula: flip, expression: '(meta-eval 1 ' + metaExpr[choice] + ' 2)',
      rows: [
        [L('合成的算符 / 结果', 'Synthesized operator / result'), opName(run.wake) + ' · ' + x + symbol + z + ' = ' + run.result],
        wordRow, rootRow, rule,
        [L('Y 分支', 'Y branch'), metaExpr[choice] + ' → ' + data],
        [L('单比特检查', 'Single-bit inspector'), 'quote(' + hex(run.wake) + ') = ' + quoted + '\nunquote(' + data + ') = ' + hex(run.wake)],
        [L('Klein 环（MODEL）', 'Klein ring (MODEL)'), '0x0–0x7 · 360°\n0x8–0xF · 720°']
      ]
    };
  }

  // Keep the same pointer and keyboard targets while the clock is running.
  const ribbonFields = Array.from({ length: 16 }, (_, index) => {
    const shift = 4 * index;
    const frame = index >= 13;
    const lane = frame ? index - 13 : Math.floor((index - 1) / 4);
    const name = frame ? 'Posit[' + AXES[lane] + ']' : !index ? 'root' : 'sub' + AXES[lane] + '.' + ((index - 1) % 4);
    const el = document.createElement('button');
    el.type = 'button';
    el.className = frame ? 'field posit' : 'field';
    el.style.setProperty('--hue', branchColors[lane] || P.sigma);
    el.addEventListener('click', () => {
      selectedField = selectedField === index ? -1 : index;
      renderRibbon();
      scene.refresh();
    });
    const digit = document.createElement('b');
    el.append(digit);
    $('ribbon').append(el);
    return { el, digit, shift, name, color: branchColors[lane] || P.sigma };
  });

  // The bit plane and its keyboard targets use the same sixteen equal-width fields.
  const bitPlane = $('wordBits');
  let packedWord;
  function paintWord() {
    if (!bitPlane.clientWidth || packedWord == null) return;
    const dpr = TRV.fitCanvas(bitPlane);
    const ctx = bitPlane.getContext('2d');
    const pitch = bitPlane.width / 64;
    ctx.clearRect(0, 0, bitPlane.width, bitPlane.height);
    for (const { shift, color } of ribbonFields) {
      for (let bit = shift; bit < shift + 4; bit++) {
        ctx.fillStyle = (packedWord >> BigInt(bit)) & 1n ? color : TRV.alpha(color, 0.22);
        ctx.fillRect(bit * pitch, 0, pitch - (bit % 4 === 3 ? 2 : 1) * dpr, bitPlane.height);
      }
    }
  }
  new ResizeObserver(paintWord).observe(bitPlane);

  function renderRibbon() {
    const word = preset === CONS ? SAMPLE_WORD : preset === LET ? letRun.words[tick] :
      preset === CROSS ? chiralityWords(...basis)[1] : preset === META ? metaWord(choice) : tiles[tick];
    packedWord = word;
    paintWord();
    ribbonFields.forEach(({ el, digit, shift, name }, i) => {
      const value = nibble(word, BigInt(shift));
      el.disabled = preset !== CONS;
      if (el.disabled) el.removeAttribute('aria-pressed');
      else el.setAttribute('aria-pressed', String(selectedField === i));
      el.classList.toggle('write', preset === LET && i >= 13 && (tick === 3 || tick === i - 12));
      el.title = name + ' · bits ' + shift + '–' + (shift + 3) + ' · ' + hex(value);
      el.setAttribute('aria-label', el.title);
      digit.textContent = value.toString(16).toUpperCase();
    });
    $('wordName').textContent = preset === CROSS ? L('右括号', 'Right') : 'u64';
  }

  function renderContent() {
    current = makeReadout();
    legend.classList.toggle('meta', preset === META);
    title.textContent = L(...presets[preset].title);
    $('metaControls').hidden = preset !== META;
    $('basisControls').hidden = preset !== CROSS;
    $('expression').textContent = current.expression;
    renderRibbon();
    $('quoteToggle').textContent = quoting ? 'unquote' : 'quote';
    if (preset === CONS) {
      $('stagePhase').textContent = L('单元访问 ', 'Cell visits ') + tick + ' / ' + heapRun.trace.length
        + L(' · 逻辑阶段 ', ' · Logical stage ') + Math.min(tick, 2);
    } else if (preset === META && quoting) {
      $('stagePhase').textContent = L('清除位 3，算符变为数据', 'Clear bit 3 to store the operator as data');
    } else if (preset === META && current.run.wake === undefined && tick > 0) {
      $('stagePhase').textContent = L('读取 Y 后立即拒绝', 'Reject immediately after reading Y');
    } else {
      $('stagePhase').textContent = L(...phaseNames[preset][tick]);
    }
    const [formula, values] = current.formula;
    if (equationId !== formula) {
      equationId = formula;
      equation.replaceChildren($('math-' + formula).content.cloneNode(true));
      equationSlots = [...equation.querySelectorAll('[data-value]')];
    }
    equationSlots.forEach((node) => { node.textContent = String(values[Number(node.dataset.value)]); });
    $('readouts').replaceChildren(...current.rows.map(([name, value], i) => {
      const row = document.createElement('div');
      if (i === 0) row.className = 'key';
      else if (String(value).length > 12) row.className = 'wide';
      const label = document.createElement('dt');
      const content = document.createElement('dd');
      label.textContent = name;
      content.textContent = String(value);
      row.append(label, content);
      return row;
    }));
    TRV.hudFit();
    scene.refresh();
  }

  const clock = kit.clock({
    range: $('timeline'), label: $('tick'), play: $('play'), keys: false,
    max: presets[CONS].still, step: 1,
    format: (t, max) => Math.floor(t) + ' / ' + max,
    onChange(t) {
      const next = Math.floor(t);
      if (next === tick) {
        if (preset === CONS || preset === META) scene.refresh();
        return;
      }
      tick = next;
      renderContent();
    }
  });
  let opening = true;
  const cards = kit.cards($('presets'), {
    presets, tour: $('tour'), noteEl: $('presetNote'),
    notes: Object.fromEntries(Object.entries(presets).map(([id, data]) => [id, data.note])),
    onPick(id) {
      clock.pause();
      preset = id;
      selectedField = -1;
      choice = $('synthesis').value = 'cross';
      quoting = false;
      $('quoteToggle').setAttribute('aria-pressed', 'false');
      $('quoteToggle').disabled = false;
      basis = [1n, 2n];
      $('basisA').value = String(basis[0]);
      $('basisB').value = String(basis[1]);
      const end = cards.still(id);
      tick = TRV.still || (opening && !TRV.embed) ? end : 0;
      clock.rate = presets[id].speed;
      clock.setMax(end, true);
      clock.set(tick, true);
      Object.assign(scene.cam, defaultCamera);
      renderContent();
      if (!opening && !TRV.still && !TRV.reduceMotion) clock.play();
    }
  });

  function seek(t) {
    clock.pause();
    clock.set(t);
    scene.refresh();
  }
  function step() {
    clock.stepBy(1);
    scene.refresh();
  }
  $('resetView').addEventListener('click', () => {
    scene.view([defaultCamera.yaw, defaultCamera.pitch, defaultCamera.zoom], 250);
  });
  function togglePlayback() {
    if (TRV.still) return;
    clock.toggle();
    scene.refresh();
  }


  $('reset').addEventListener('click', () => seek(0));
  $('step').addEventListener('click', step);
  $('synthesis').addEventListener('change', (e) => {
    choice = e.target.value;
    quoting = false;
    $('quoteToggle').setAttribute('aria-pressed', 'false');
    $('quoteToggle').disabled = choice === 'reject';
    clock.pause();
    clock.setMax(choice === 'reject' ? 1 : presets[META].still, true);
    clock.set(0, true);
    tick = 0;
    renderContent();
  });
  $('quoteToggle').addEventListener('click', (e) => {
    quoting = !quoting;
    e.currentTarget.setAttribute('aria-pressed', String(quoting));
    seek(TRV.reduceMotion ? 2 : 1);
    renderContent();
    if (!TRV.reduceMotion) clock.play();
  });
  ['basisA', 'basisB'].forEach((id, i) => {
    $(id).addEventListener('change', (e) => {
      basis[i] = BigInt(e.target.value);
      seek(0);
      renderContent();
    });
  });
  const drawer = $('drawer');
  const declarationHref = drawer.querySelector('[data-axiom-free] a').href;
  const pinnedCommit = /\/blob\/([0-9a-f]{40})\//.exec(declarationHref)?.[1];
  if (pinnedCommit) $('lockCommit').textContent = pinnedCommit;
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
  kit.keys({
    ...Object.fromEntries(Object.keys(presets).map((id, i) => [String(i + 1), () => cards.pick(id)])),
    ' ': (e) => { if (!e.repeat) togglePlayback(); },
    s: step, r: () => seek(0),
    ArrowLeft: () => clock.stepBy(-1), ArrowRight: step,
    e: () => theory.open()
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });
  TRV.onLang(renderContent);

  if (TRV.still) stage.classList.add('still');
  cards.pick(cards.initial(CONS));
  opening = false;
  if (TRV.embed && !TRV.reduceMotion) kit.autoplay(clock, stage);
  TRV.hudFit();
  window.__VIZ_API__ = Object.freeze({
    presets: Object.keys(presets),
    setPreset: (id) => { if (Object.hasOwn(presets, id)) cards.pick(id); },
    setTime: (t) => { if (Number.isFinite(t)) seek(t); },
    setLang: TRV.setLang,
    getState: () => ({ preset, tick, t: clock.t, playing: clock.playing, lang: TRV.lang() }),
    renderNow: () => { scene.refresh(); paint.now(); }
  });
  window.TRV_THUMB = async () => {
    cards.pick(cards.initial(CONS));
    await scene.ready;
    paint.now();
  };
}

if (typeof window !== 'undefined') mount();
