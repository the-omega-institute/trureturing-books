const PRESETS = Object.freeze([
  'chairtile64-u64-folding-bit42-socket',
  'luban-keystone-7arms-inward-flip',
  'chairaddr64-20level-telescoping-zoom',
  'telescoping-4096-peeler-73chairs-plus-8',
  'f16-boolean-idempotent-8-core-vs-turing'
]);
const [tileId, lockId, addressId, peelId, booleanId] = PRESETS;
const CORNER = 7;
const LEVELS = 20;
const PATH_BITS = 3n * BigInt(LEVELS);
const PATH_MASK = (1n << PATH_BITS) - 1n;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const octant = (digit) => [digit & 1, (digit >> 1) & 1, digit >> 2];
const digitOf = ([x, y, z]) => x + 2 * y + 4 * z;
const indexOf = ([x, y, z], side = 4) => x + side * (y + side * z);
function coordinates(index, side) {
  const x = index % side;
  const plane = (index - x) / side;
  const y = plane % side;
  return [x, y, (plane - y) / side];
}
const cube = (side) => range(side ** 3).map((index) => coordinates(index, side));
const bit = (point) => 1n << BigInt(indexOf(point));
const mask = (points) => points.reduce((word, point) => word | bit(point), 0n);
const countBits = (word) => {
  let count = 0;
  for (; word; word &= word - 1n) count++;
  return count;
};

function makeTile() {
  const cells = cube(4);
  const [body, head] = [cells.filter((p) => p.some((x) => x < 2)), cells.filter((p) => p.every((x) => x >= 2))];
  const pole = [1, 1, 1];
  const socket = [2, 2, 2];
  const keystone = body.filter((p) => p.every((x) => x === 1 || x === 2));
  const arms = range(CORNER).map((digit) => {
    const origin = octant(digit).map((x) => 2 * x);
    const notch = CORNER ^ digit;
    const cells = range(8).filter((d) => d !== notch).map((d) => octant(d).map((x, axis) => x + origin[axis]));
    return { digit, notch, cells, mask: mask(cells) };
  });
  const keystoneMask = mask(keystone);
  const bodyMask = mask(body);
  const headMask = mask(head);
  let union = 0n;
  let disjoint = true;
  for (const piece of [keystoneMask, ...arms.map((arm) => arm.mask), headMask]) {
    disjoint = disjoint && (union & piece) === 0n;
    union |= piece;
  }
  return {
    body, head, pole, socket, keystone, arms, bodyMask, headMask, keystoneMask, union, disjoint,
    intersections: bodyMask & headMask, bodyCount: countBits(bodyMask), headCount: countBits(headMask),
    keystoneBits: keystone.map((point) => indexOf(point)),
    poleBit: indexOf(pole), socketBit: indexOf(socket)
  };
}

function stepOrient(orientation, digit) {
  return digit === orientation ? orientation : CORNER ^ digit;
}

function childOrigin(orientation, digit, side) {
  return digit === orientation ? [side >> 2, side >> 2, side >> 2] : octant(digit).map((x) => x * (side >> 1));
}

function packDigits(digits) {
  return digits.reduce((word, digit) => (word << 3n) | BigInt(digit), 0n);
}

// Find the geometric shell first, then encode the reduced chair and its throat suffix.
function encodePath(point, levels, top = CORNER) {
  let side = 1 << levels;
  let local = point.slice();
  let depth = 0;
  const corner = octant(top);
  while (side > 2 && digitOf(local.map((x) => Number(x >= (side >> 1)))) === top) {
    side >>= 1;
    local = local.map((x, axis) => x - corner[axis] * side);
    depth++;
  }
  let orientation = top;
  const digits = [];
  while (side > 2) {
    const quarter = side >> 2;
    const central = local.every((x) => x >= quarter && x < 3 * quarter);
    const digit = central ? orientation : digitOf(local.map((x) => Number(x >= (side >> 1))));
    const offset = childOrigin(orientation, digit, side);
    local = local.map((x, axis) => x - offset[axis]);
    digits.push(digit);
    orientation = stepOrient(orientation, digit);
    side >>= 1;
  }
  const leaf = digitOf(local);
  digits.push(leaf);
  const suffix = stepOrient(orientation, leaf);
  for (let i = 0; i < depth; i++) digits.push(suffix);
  return { path: packDigits(digits), depth };
}

// Read the chirality chain, then use its terminal matches to locate the corner shell.
function decodePath(path, levels, top = CORNER) {
  const digits = range(levels).map((i) => Number((path >> BigInt(3 * (levels - 1 - i))) & 7n));
  const orientations = [top];
  for (const digit of digits) orientations.push(stepOrient(orientations.at(-1), digit));
  let active = levels;
  while (active > 1 && digits[active - 1] === orientations[active - 1]) active--;
  const depth = levels - active;
  let side = 1 << active;
  let origin = octant(top).map((x) => x * ((1 << levels) - side));
  const trace = [];
  for (let i = 0; i < active; i++) {
    const digit = digits[i];
    const orientation = orientations[i];
    const offset = side === 2 ? octant(digit) : childOrigin(orientation, digit, side);
    trace.push({ side, origin, digit, orientation, offset });
    origin = origin.map((x, axis) => x + offset[axis]);
    side >>= 1;
  }
  return { point: origin, depth, shell: active - 1, digits, orientations, trace };
}

function encodeChairAddr64(point, chirality = CORNER) {
  const side = 1 << LEVELS;
  if (point.length !== 3 || !point.every((x) => Number.isInteger(x) && x >= 0 && x < side)) {
    throw new RangeError('Expected three coordinates in the 20-level cube');
  }
  if (!Number.isInteger(chirality) || chirality < 0 || chirality > CORNER) {
    throw new RangeError('Expected a three-bit chirality');
  }
  const { path, depth } = encodePath(point, LEVELS, chirality);
  const header = chirality | (depth > 0 ? 8 : 0);
  return (BigInt(header) << PATH_BITS) | path;
}

function decodeChairAddr64(word) {
  if (typeof word !== 'bigint' || word < 0n || word >= 1n << 64n) throw new RangeError('Expected a u64 BigInt');
  const header = Number(word >> PATH_BITS);
  const path = word & PATH_MASK;
  const result = decodePath(path, LEVELS, header & CORNER);
  return { ...result, path, header, chirality: header & CORNER, throat: Boolean(header & 8) };
}

function encodeChair12(point) {
  return Number(encodePath(point, 4).path);
}

function decodeChair12WithShell(word) {
  return decodePath(BigInt(word), 4);
}

function shellSizes(levels) {
  const sizes = range(levels - 1).map((depth) => 7n * 8n ** BigInt(levels - 1 - depth));
  return [...sizes, 8n];
}

function isPrime(n) {
  if (n < 2) return false;
  for (let divisor = 2; divisor * divisor <= n; divisor++) {
    if (n % divisor === 0) return false;
  }
  return true;
}

function auditPeeler() {
  const side = 1 << 4;
  const total = side ** 3;
  const byShell = range(4).map(() => []);
  const seen = new Set();
  const escapes = [];
  let roundTrips = 0;
  for (const word of range(total)) {
    const { point, shell } = decodeChair12WithShell(word);
    byShell[shell].push(point);
    seen.add(indexOf(point, side));
    if (encodeChair12(point) === word) roundTrips++;
    if (shell === 0) escapes.push(word);
  }
  const shellCounts = byShell.map((points) => points.length);
  const bulk = total - shellCounts[0];
  const chairs = bulk / tile.bodyCount;
  const subChairs = bulk / tile.keystone.length;
  const projectivePoints = (8 ** 3 - 1) / (8 - 1);
  const stride = escapes[1] - escapes[0];
  return {
    side, total, shellCounts, escapes, roundTrips, unique: seen.size, bulk, chairs, subChairs, projectivePoints,
    stride, uniformSteps: escapes.slice(1, -1).every((word, i) => word - escapes[i] === stride),
    stepIsPrime: isPrime(stride), byShell
  };
}

const FIELD_ORDER = 1 << 4;
const FIELD_MODULUS = FIELD_ORDER | 0b0011;

function squareF16(value) {
  let square = 0;
  for (let i = 0; i < 4; i++) {
    if (value & (1 << i)) square ^= 1 << (2 * i);
  }
  for (let i = 6; i >= 4; i--) {
    if (square & (1 << i)) square ^= FIELD_MODULUS << (i - 4);
  }
  return square;
}

function auditBoolean() {
  const values = range(FIELD_ORDER);
  const roots = values.filter((x) => squareF16(x) === x);
  const rootsF4 = values.filter((x) => squareF16(squareF16(x)) === x);
  const fixed = cube(roots.length).map((p) => p.map((x) => roots[x]));
  const broadcast = fixed.map((p) => p.map((x) => x * (FIELD_ORDER - 1)));
  const total = FIELD_ORDER ** 3;
  const bulk = total - fixed.length;
  const subfieldBulk = rootsF4.length ** 3 - fixed.length;
  const outerBulk = total - rootsF4.length ** 3;
  const ratio = total / fixed.length;
  const percentScale = 10n ** 7n;
  const percent = (100n * percentScale * BigInt(fixed.length) / BigInt(total)).toString().padStart(8, '0');
  return { roots, rootsF4, fixed, broadcast, total, bulk, subfieldBulk, outerBulk, ratio,
    percent: percent.slice(0, -7) + '.' + percent.slice(-7) };
}

function incrementTape(before, width) {
  let carry = 1;
  let after = 0;
  const steps = [];
  for (let position = 0; position < width; position++) {
    const input = (before >> position) & 1;
    const sum = input + carry;
    const output = sum & 1;
    after |= output << position;
    carry = sum >> 1;
    steps.push({ position, input, output, carry });
    if (!carry) {
      after |= (before >> (position + 1)) << (position + 1);
      break;
    }
  }
  return { before, after, steps };
}

const tile = makeTile();
const peel = auditPeeler();
const boolean = auditBoolean();
const tapeWidth = 8;
const ripple = incrementTape((1 << (tapeWidth - 1)) - 1, tapeWidth);
const from = [1, 1, 1];
const nextX = 2;
const xMask = 4 - 1;
const fromBit = indexOf(from);
const toBit = (fromBit & ~xMask) | nextX;
const localAddress = { from, to: coordinates(toBit, 4), fromBit, toBit, xMask, nextX };
const witnesses = [
  { name: ['深层样本', 'Deep witness'], point: [524289, 262145, 131073] },
  { name: ['原点', 'Origin'], point: [0, 0, 0] },
  { name: ['第二层壳', 'Second shell'], point: [786432, 786432, 786431] },
  { name: ['二进制核心', 'Binary core'], point: range(3).map((axis) => (1 << LEVELS) - 2 + (axis & 1)) }
].map(({ name, point }) => {
  const word = encodeChairAddr64(point);
  const { point: decoded, ...address } = decodeChairAddr64(word);
  return { name, point, word, decoded, ...address };
});
const volumes = shellSizes(LEVELS);
const totalVolume = 8n ** BigInt(LEVELS);
const peeledVolume = volumes.reduce((total, n) => total + n, 0n);

function zoomAddress(path, level) {
  const retained = BigInt(3 * (LEVELS - 1 - level));
  const prefix = path >> retained;
  const parent = prefix >> 3n;
  const slot = prefix & 7n;
  return { prefix, parent, slot, restored: (parent << 3n) | slot };
}

function mathAudit() {
  const { byShell, ...shellAudit } = peel;
  return structuredClone({
    tile,
    address: { levels: LEVELS, payloadBits: Number(PATH_BITS), headerBits: 64 - Number(PATH_BITS),
      total: totalVolume, shells: volumes, sum: peeledVolume, samples: witnesses },
    peel: shellAudit,
    boolean,
    ripple: { ...ripple, width: tapeWidth, localAddress }
  });
}

const cardsData = {
  [tileId]: {
    title: ['ChairTile64 · 椅身与读写头', 'ChairTile64 · Body and head'],
    plot: ['六十四位中的读写窗口','Read/write positions in the 64-bit word'],
    note: ['合拢四个位平面，再观察二进制读写头如何对准 42 号插口。', 'Fold the four bit planes and align the binary head with socket 42.'],
    phases: [['位平面', 'Bit planes'], ['露出插口', 'Expose socket'], ['接入读写头', 'Insert head']],
    model: ['琥珀环标出读写头的对准位置。立体折叠把平面编号映射到体素。', 'The amber ring tracks head alignment. Folding places the numbered planes into the voxel grid.'],
    still: 0.59
  },
  [lockId]: {
    title: ['鲁班锁 · 一榫七臂', 'Luban lock · Keystone and arms'],
    plot: ['外臂与缺口一一对应','Each arm meets its own notch'],
    note: ['对照八叉树的共同中心点，观察紫色中心榫如何咬入七根外臂。', 'Compare the octree’s common center point with the violet keystone that bites into seven arms.'],
    phases: [['展开外臂', 'Explode arms'], ['向内对准', 'Align inward'], ['拼合中心榫', 'Seat keystone']],
    model: ['分解图表现相邻体素的几何咬合。真实材料的受力和装配需另行验证。', 'The exploded view depicts voxel interlocking. Material forces and assembly require separate validation.'],
    still: 0.21
  },
  [addressId]: {
    title: ['ChairAddr64 · 二十层', 'ChairAddr64 · Twenty levels'],
    plot: ['字头与二十个八进制槽','Header and twenty octal slots'],
    note: ['射线穿过选定的子椅，每一层读取三位。', 'The ray follows the selected child, reading three bits per level.'],
    phases: [['根槽', 'Root slot'], ['下探层级', 'Descend levels'], ['喉后缀', 'Throat suffix']],
    model: ['放大选中的子椅来展示层级。读数保留原始整数坐标和单字地址。', 'The view magnifies the selected sub-chair. The readouts retain the original integer coordinates and address word.'],
    still: 0.04
  },
  [peelId]: {
    title: ['4096 格 · 伸缩剥壳', '4,096 voxels · Shell peeler'],
    plot: ['二十层地址样本 · 字头与八进制槽','20-level sample address · header and octal slots'],
    note: ['逐层剥开椅身，角落只剩八格。', 'Peel the shells to expose the last eight cells in the corner.'],
    phases: [['壳 3', 'Shell 3'], ['壳 2', 'Shell 2'], ['壳 1', 'Shell 1'], ['壳 0', 'Shell 0']],
    model: ['每次剥壳后重新取景。画面里的块大小随视图缩放，格数由解码器给出。', 'The camera reframes after each peel. The displayed scale changes while the decoder supplies the actual cell counts.'],
    still: 0.16
  },
  [booleanId]: {
    title: ['布尔核心 · 进位对照', 'Boolean core · Carry comparison'],
    plot: ['逐位进位 · 从低位到高位','Ripple carry from low to high bits'],
    note: ['左侧逐位传递 +1，右侧在椅身沿单轴换槽。八格窗口展示布尔核心的大小。', 'Follow +1 along the tape and a single-axis slot change on the chair. The eight-cell window shows the size of the Boolean core.'],
    phases: [['初始地址', 'Initial addresses'], ['逐位进位', 'Ripple carry'], ['读取结果', 'Read result']],
    model: ['右侧比较坐标槽选择，左侧演示二进制加法。八格窗口与域不动点通过计数对应。', 'The chair shows coordinate slot selection while the tape runs binary addition. The eight-cell window matches the count of field fixed points.'],
    still: 0.55
  }
};

const boxFaces = [
  [0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4],
  [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]
];
const boxEdges = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
const corners = range(8).map(octant);
const scale = (point, by) => point.map((x) => x * by);
const add = (a, b) => a.map((x, axis) => x + b[axis]);
const boxCorners = (center, size) => corners.map((bits) => bits.map((bit, axis) => center[axis] + (bit - 0.5) * size[axis]));
const cell = (point, size, origin = [0, 0, 0], side = 4) => point.map((x, axis) => origin[axis] + (x + 0.5 - side / 2) * size);
const uniform = (x) => [x, x, x];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
const hex = (word, width) => '0x' + word.toString(16).toUpperCase().padStart(width, '0');
const dec = (word) => word.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const tuple = (point) => '(' + point.map(dec).join(', ') + ')';
const tally = (actual, expected) => dec(actual) + ' / ' + dec(expected);
const bits = (word) => word.toString(2).padStart(tapeWidth, '0');

function headLift(t) {
  return t < 0.62 ? smooth((t - 0.14) / 0.32) : 1 - smooth((t - 0.62) / 0.38);
}

function drawTile(view, t) {
  const size = 0.43;
  const markerRadius = size * 0.47 * view.scene.unit / view.scene.lw;
  const fold = 1 - smooth(t * 3);
  const insertion = headLift(t);
  const motion = (p) => add(cell(p, size), [(p[2] - 1.5) * 0.16 * fold, 0, (p[2] - 1.5) * 0.36 * fold]);
  for (const p of tile.body) {
    const role = indexOf(p) === tile.poleBit ? 'amber' : 'cyan';
    view.scene.bead(motion(p), { color: view.color(role), r: markerRadius });
    view.box(role, motion(p), uniform(size * 0.91));
  }
  const socket = motion(tile.socket);
  const lift = scale([0.08, 0.08, 0.91], insertion);
  for (const p of tile.head) {
    view.scene.bead(add(motion(p), lift), { color: view.color('magenta'), r: markerRadius });
    view.box('magenta', add(motion(p), lift), uniform(size * 0.91));
  }
  if (insertion > 0) view.scene.line([socket, add(socket, lift)], { color: view.color('amber'), dash: [4, 3], width: 2 });
  if (insertion > 0.15) view.wire(socket, uniform(size * 0.99), 'amber');
  return socket;
}

const lockCamera = [-1.94, 0.35];
const comparisonCamera = [-2.36, 0.50];
function across(x, yaw) {
  return [Math.cos(yaw) * x, -Math.sin(yaw) * x, 0];
}

// Cull shared faces inside each piece. Preserve the notch and the seven separate mating faces.
const normals = [[0,0,-1],[0,0,1],[0,-1,0],[0,1,0],[-1,0,0],[1,0,0]];
function skin(points) {
  const occupied = new Set(points.map(p => p.join()));
  const vertices = [], faces = [];
  for (const p of points) {
    const base = vertices.length;
    vertices.push(...corners.map(c => add(c,p)));
    for (const [i, face] of boxFaces.entries()) {
      if (!occupied.has(add(p,normals[i]).join())) faces.push(face.map(v => v + base));
    }
  }
  return { vertices, faces };
}
const armSkins = tile.arms.map(arm => skin(arm.cells));
const keySkin = skin(tile.keystone);
const octantSkin = skin(cube(2));
function piece(view, name, mesh, origin, size, role, alpha, edges = true) {
  const vertices = mesh.vertices.map(p => add(origin, scale(p,size)));
  view.scene.poly(name, { vertices, faces: mesh.faces }, {
    color: view.color(role), alpha, edges: edges && view.color(role), id: name, pick: name.startsWith('layer-')
  });
}

function drawLock(view, t) {
  const spread = 1 - smooth(t);
  const left = across(-1.55, view.scene.cam.yaw);
  const right = across(0.57, view.scene.cam.yaw);
  const size = 0.272;
  const shift = i => scale(octant(i).map(x => 2*x-1), spread);
  const center = add(right, uniform(-2 * size));
  for (const i of range(8)) {
    const p = add(cell(octant(i),0.36,left,2), scale(shift(i),0.15));
    view.box('dim', p, uniform(0.36));
    view.scene.line([p,left], { color: view.color('dim'), width: 1 });
  }
  view.scene.bead(left, { color: view.color('ink'), r: 5 });
  view.tag('octree', add(left,[0,0,-1.24]), '0D', 'cy', { occlude: false });
  for (const {digit, notch} of tile.arms) {
    const offset = scale(shift(digit),0.56);
    piece(view, 'arm-' + digit, armSkins[digit], add(center,offset), size, 'cyan', 0.19);
    const missing = add(scale(octant(digit),2),octant(notch));
    const key = cell(missing,size,right);
    if (spread > 0.03) {
      const destination = add(key,offset);
      view.scene.line([key,destination], { color: view.color('magenta'), width: 2, dash: [4,3] });
      view.scene.bead(destination, { color: view.color('magenta'), r: 3 });
    }
    view.scene.bead(key, { color: view.color('violet'), r: 4 });
  }
  piece(view,'keystone',keySkin,center,size,'violet',0.62);
  return add(cell(tile.arms[2].cells[0],size,right),scale(shift(2),0.56));
}


const tileCells = cube(4);
function screenUp({ yaw, pitch }) {
  return [Math.sin(yaw) * Math.sin(pitch), Math.cos(yaw) * Math.sin(pitch), Math.cos(pitch)];
}

function drawAddress(view, sample, level) {
  const { trace, point, digits } = sample;
  const yaw = view.scene.cam.yaw;
  const up = screenUp(view.scene.cam);
  // Spatial steps use their local offsets. Suffix steps keep the leaf and show the encoded slots.
  const stations = digits.map((digit, i) => {
    const entry = trace[i];
    const offset = entry ? entry.offset[0] / entry.side : octant(digit)[0] / 2;
    return add(across(-1.07 + 0.25 * offset, yaw), scale(up, 1.1 - i * 0.115));
  });
  if (trace.length > 1) view.scene.line(stations.slice(0, trace.length), { color: view.color('cyan'), width: 2 });
  if (trace.length < LEVELS) view.scene.line(stations.slice(trace.length - 1), {
    color: view.color('violet'), dash: [4, 3], width: 2
  });
  for (const [i,p] of stations.entries()) view.scene.bead(p, {
    color: view.color(i === level ? 'amber' : i < trace.length ? 'cyan' : 'violet'), r: i === level ? 5 : 2.4
  });
  const connect = p => {
    view.scene.line([stations[level], p], { color: view.color('amber'), dash: [5, 4], width: 1.5 });
    return p;
  };
  const entry = trace[Math.min(level, trace.length - 1)];
  const { side, origin, digit, orientation, offset } = entry;
  if (side === 2) {
    for (const d of range(8)) {
      if (d === orientation && trace.length > 1) continue;
      const role = d === digit ? 'amber' : 'cyan';
      const bits = octant(d);
      view.box(role, cell(bits, 0.84, [0, 0, 0], 2), uniform(0.76), add(origin, bits));
    }
    return connect(cell(octant(digit), 0.84, [0, 0, 0], 2));
  }
  const size = 0.405;
  const renderTile = 4;
  for (const v of tileCells) {
    const parentOctant = digitOf(v.map((x) => x >> 1));
    if (parentOctant === orientation) continue;
    const inKeystone = v.every((x) => x === 1 || x === 2);
    const slot = inKeystone ? orientation : parentOctant;
    const role = slot === digit ? 'amber' : inKeystone ? 'violet' : parentOctant & 1 ? 'cyan-light' : 'cyan';
    view.box(role, cell(v, size), uniform(size * 0.9), add(origin, scale(v, side / renderTile)));
  }
  const marker = point.map((x, axis) => ((x - origin[axis] + 0.5) / side - 0.5) * renderTile * size);
  const selectedCenter = offset.map((x) => (x / side - 0.25) * renderTile * size);
  view.wire(selectedCenter, uniform(size * 2), 'amber');
  view.scene.line([selectedCenter, marker], { color: view.color('ink'), width: 2 });
  view.scene.bead(marker, { color: view.color('amber'), r: 5 });
  return connect(marker);
}

// The three successive octant cuts are at 8, 12 and 14 in the original lattice.
const shellSkins = peel.byShell.map((points, shell) => {
  const step = 1 << shell;
  return skin(points.filter(p => p.every(x => x % step === 0)).map(p => p.map(x => x / step)));
});
// Recursively place each level-2 chair in the oriented sub-chair, never in its notch.
const chairSkins = range(8).map(d => skin(tile.body.map(p => p.map((x,k) => octant(d)[k] ? x : 3 - x))));
function splitChairs(base, side, orientation) {
  if (side === 4) return [{base, orientation}];
  return range(8).flatMap(d => splitChairs(add(base,childOrigin(orientation,d,side)),side/2,stepOrient(orientation,d)));
}
const shellChairs = range(4).map(i => i ? splitChairs(uniform(peel.side - (2 << i)),2 << i,CORNER) : []);
const shellExamples = peel.byShell.map(points => decodeChairAddr64(encodeChairAddr64(
  points[0].map(x => x + (1 << LEVELS) - peel.side))));
const shellColors = ['magenta','violet','blue','cyan'];
function drawPeeler(view, phase) {
  const outer = 3 - phase;
  const size = 1.62 / (2 << outer);
  const origin = uniform(-size * (peel.side - (1 << outer)));
  for (let i = outer; i >= 1; i--) {
    const side = size * (1 << i);
    piece(view,'layer-' + i,shellSkins[i],origin,side,shellColors[i],0.14 + 0.06 * (outer-i));
    // Show the subdivision into 4³, 2³ and 1 copies of the same 56-cell chair.
    for (const {base, orientation} of shellChairs[i]) {
      const mesh = chairSkins[orientation];
      piece(view,'chair-' + i + '-' + base.join('-'),mesh,add(origin,scale(base,size)),size,shellColors[i],0.045,false);
      const pole = add(base,octant(orientation).map(x => 2.5 - x));
      view.scene.bead(add(origin,scale(pole,size)), { color: view.color(shellColors[i]), r: size * view.scene.unit * 0.21 });
    }
  }
  for (const p of peel.byShell[0]) {
    const pos = add(origin,scale(add(p,uniform(0.5)),size));
    view.scene.bead(pos,{ color: view.color('magenta'), r: size * view.scene.unit * 0.42 });
  }
  piece(view,'layer-0',octantSkin,add(origin,uniform(14 * size)),size,'magenta',0.15);
  return [0.8, -0.8, 0.8];
}

function carryStepsShown(t) {
  return Math.min(ripple.steps.length, Math.floor(t * (ripple.steps.length + 1)));
}

function drawBoolean(view, t) {
  const { cam: { yaw }, unit } = view.scene;
  const left = across(-0.97, yaw);
  const right = across(0.57, yaw);
  // Keep the one-dimensional tape facing the reader as the chair turns.
  const up = screenUp(view.scene.cam);
  const spacing = Math.max(0.22, 24 / unit);
  const shownSteps = carryStepsShown(t);
  for (const step of ripple.steps) {
    const changed = step.position < shownSteps;
    const current = step.position === shownSteps - 1;
    const value = changed ? step.output : step.input;
    const p = add(left, scale(up, (step.position - (tapeWidth - 1) / 2) * spacing));
    view.box(current ? 'amber' : value ? 'cyan' : 'dim', p, [0.50, 0.45, 0.195]);
    view.tag('tape-' + step.position, p, String(value), current ? 'am' : 'cy', { occlude: false });
  }

  const size = 0.34;
  const chosen = localAddress[t < 0.5 ? 'from' : 'to'];
  for (const point of tile.body) {
    const role = indexOf(point) === indexOf(chosen) ? 'amber' : 'cyan';
    view.box(role, cell(point, size, right), uniform(size * 0.94));
  }
  for (const point of boolean.fixed) {
    view.box('magenta', add(cell(point.map((x) => x + 2), size, right), [0, 0, 0.42]), uniform(size * 0.90));
  }
  return cell(chosen, size, right);
}

function summary(id, sample, level, phase, L) {
  if (id === tileId) return [
    [L('椅身与读写头', 'Body and head'), tile.bodyCount + ' + ' + tile.headCount + ' = ' + countBits(tile.union)],
    [L('内极与插槽', 'Inner pole to socket'), tile.poleBit + ' → ' + tile.socketBit],
    [L('插槽坐标', 'Socket coordinates'), tuple(tile.socket)],
    [L('共用的位数', 'Overlapping bits'), countBits(tile.intersections)]
  ];
  if (id === lockId) return [
    [L('中心榫与外臂', 'Keystone and arms'), '1 + ' + tile.arms.length + ' = ' + (1 + tile.arms.length)],
    [L('每臂让出一格', 'One notch per arm'), tile.keystone.length + L(' 个咬合点',' contacts')],
    [L('八叉树共同交点', 'Octree intersection'), '0D · ' + tuple(uniform(2))],
    [L('八把子椅', 'Eight sub-chairs'), (1 + tile.arms.length) + ' × ' + tile.keystone.length + ' = ' + tile.bodyCount],
    [L('中心空出的插槽', 'Empty socket'), 'bit ' + tile.socketBit]
  ];
  if (id === addressId) return [
    [L('当前层', 'Current level'), (level + 1) + ' / ' + LEVELS],
    [L('八进制槽', 'Octal slot'), sample.digits[level]],
    [L('手性变化', 'Orientation step'), sample.orientations.slice(level,level+2).join(' → ')],
    [L('解码坐标', 'Decoded point'), tuple(sample.decoded)],
    [L('字头与路径', 'Header and path'), (64 - Number(PATH_BITS)) + ' + ' + LEVELS + ' × ' + Number(PATH_BITS) / LEVELS + ' = 64']
  ];
  if (id === peelId) return [
    [L('二进制核占比', 'Binary core share'), peel.shellCounts[0] + ' / ' + peel.total + ' ≈ ' +
      (100 * peel.shellCounts[0] / peel.total).toFixed(3) + '%'],
    [L('本层格数', 'Cells in focus'), dec(peel.shellCounts[3-phase])],
    [L('各壳与核心', 'Shells and core'), peel.shellCounts.toReversed().join(' + ')],
    [L('非二进制椅身', 'Chair body'), peel.chairs + ' × ' + tile.bodyCount + ' = ' + peel.bulk],
    [L('核心位置', 'Core location'), '[' + (peel.side - Math.cbrt(peel.shellCounts[0])) + ', ' + peel.side + ')³']
  ];
  return [
    [L('不动点占比', 'Fixed point share'), '1 / ' + boolean.ratio],
    [L('每轴可选的值', 'Choices per axis'), boolean.roots.join(', ')],
    [L('三轴组合', 'Triples'), boolean.roots.length + '³ = ' + boolean.fixed.length],
    [L('纸带翻转位数', 'Bit flips on the tape'), ripple.steps.filter(s => s.input !== s.output).length],
    [L('沿单轴换槽', 'Single-axis change'), localAddress.fromBit + ' → ' + localAddress.toBit]
  ];
}

function readouts(id, sample, level, phase, L) {
  if (id === tileId) {
    return [
      [L('位数', 'Bit count'), tile.bodyCount + ' + ' + tile.headCount + ' = ' + countBits(tile.union)],
      [L('椅身掩码', 'Chair body mask'), hex(tile.bodyMask, 16)],
      [L('读写窗口 [2,4)³', 'Read/write window [2,4)³'), hex(tile.headMask, 16)],
      [L('位次与坐标', 'Bit index and coordinates'), 'idx = x + 4y + 16z\n' +
        tuple(tile.pole) + ' → ' + tile.poleBit.toString(4) + '₄ = ' + tile.poleBit + '\n' +
        tuple(tile.socket) + ' → ' + tile.socketBit.toString(4) + '₄ = ' + tile.socketBit],
      [L('交集与并集', 'Intersection and union'), hex(tile.intersections, 16) + '\n' + hex(tile.union, 16)]
    ];
  }
  if (id === lockId) {
    return [
      [L('椅身分块', 'Body partition'), (tile.arms.length + 1) + ' × ' + tile.keystone.length + ' = ' + tile.bodyCount],
      [L('中心榫 [1,3)³ ∖ {(2,2,2)}', 'Keystone [1,3)³ ∖ {(2,2,2)}'), hex(tile.keystoneMask, 16) + '\n{' + tile.keystoneBits.join(', ') + '}'],
      [L('外臂 m · 缺口 7 ⊕ m', 'Arm m · notch 7 ⊕ m'), tile.arms.map(({ digit, notch, mask }) => digit + ' → ' + notch + ' · ' + hex(mask, 16)).join('\n')],
      [L('掩码两两不交', 'Pairwise mask disjointness'), tile.disjoint ? L('通过', 'Pass') : L('失败', 'Fail')],
      [L('八个子立方体的共同交集', 'Common intersection of the eight octants'), '0D · ' + tuple(uniform(4 >> 1))]
    ];
  }
  if (id === addressId) {
    const { prefix, parent, slot, restored } = zoomAddress(sample.path, level);
    const orientation = sample.orientations[level];
    const digit = sample.digits[level];
    return [
      [L('精确往返坐标', 'Exact coordinate round-trip'), tuple(sample.point) + '\n↔ ' + hex(sample.word, 16) + '\n↔ ' + tuple(sample.decoded)],
      [L('字布局', 'Word layout'), (64 - Number(PATH_BITS)) + ' + ' + LEVELS + ' × ' + Number(PATH_BITS) / LEVELS + ' bits\n' +
        L('头部', 'Header') + ' ' + hex(sample.header, 1) + ' · ' + L('喉标志', 'Throat flag') + ' ' + Number(sample.throat)],
      [L('当前手性递推', 'Current chirality step'), 'stepOrient(o,d) = d === o ? o : 7 ⊕ d\n' +
        'stepOrient(' + orientation + ', ' + digit + ') = ' + stepOrient(orientation, digit)],
      [L('去掉并恢复最低槽', 'Drop and restore low slot'), '0o' + prefix.toString(8) + ' >> 3 = 0o' + parent.toString(8) +
        '\n(0o' + parent.toString(8) + ' << 3) | ' + slot + ' = 0o' + restored.toString(8)],
      [L('壳层与核心体积', 'Shell and core volumes'), '7·8¹⁹ + ⋯ + 7·8¹ + ' + volumes.at(-1) + ' = 2⁶⁰\n' + dec(peeledVolume) + ' ' + L('格', 'voxels')]
    ];
  }
  if (id === peelId) {
    return [
      [L('逐字往返 · 唯一坐标', 'Exact round-trips · unique coordinates'), tally(peel.roundTrips, peel.total) + ' · ' + tally(peel.unique, peel.total)],
      [L('当前壳', 'Current shell'), (3 - phase) + ' · ' + dec(peel.shellCounts[3 - phase]) + ' ' + L('格', 'voxels')],
      [L('壳 3 → 0', 'Shell 3 → 0'), peel.shellCounts.toReversed().map((n, i) => i === 3 ? String(n) : dec(n) + ' = ' + n / tile.bodyCount + ' × ' + tile.bodyCount).join('\n')],
      [L('非二进制体积', 'Non-Boolean bulk'), peel.bulk + ' = ' + peel.chairs + ' × ' + tile.bodyCount + ' = ' + peel.subChairs + ' × ' + tile.keystone.length +
        '\n' + peel.projectivePoints + ' = |PG(2, F₈)|'],
      [L('三重喉逃逸码', 'Triple-throat escape codes'), '{' + peel.escapes.join(', ') + '}\n' + L('外臂素数步长', 'Outer-arm prime step') +
        ' · ' + peel.stride + ' = ' + 8 ** 3 + ' − ' + peel.projectivePoints]
    ];
  }
  return [
    [L('布尔核心比例', 'Boolean core share'), boolean.fixed.length + ' / ' + boolean.total + ' = 1/' + boolean.ratio + ' = ' + boolean.percent + '%'],
    [L('乘法幂等', 'Multiplicative idempotents'), 'F₁₆ = F₂[z]/(z⁴ + z + 1)\nz² = z ⇒ z ∈ {' + boolean.roots.join(', ') + '}\n' +
      '{' + boolean.roots.join(', ') + '}³ · {' + [...new Set(boolean.broadcast.flat())].map((x) => hex(x, 1)).join(', ') + '}³'],
    [L('非布尔态', 'Non-Boolean states'), boolean.bulk + ' = ' + boolean.subfieldBulk + ' + ' + boolean.outerBulk + ' = (1 + ' +
      boolean.outerBulk / tile.bodyCount + ') × ' + tile.bodyCount],
    [L('一维图灵带 +1', '1D Turing tape +1'), bits(ripple.before) + ' → ' + bits(ripple.after) + '\n' + ripple.steps.filter((s) => s.input !== s.output).length +
      ' ' + L('位翻转', 'bit flips')],
    [L('椅身单轴换槽', 'Single-axis chair slot change'), tuple(localAddress.from) + ' → ' + tuple(localAddress.to) +
      '\n(' + localAddress.fromBit + ' & ~' + localAddress.xMask + ') | ' + localAddress.nextX + ' = ' + localAddress.toBit]
  ];
}

const cameras = {
  [tileId]: [-2.27, 0.58],
  [lockId]: lockCamera,
  [addressId]: [-2.30, 0.54],
  [peelId]: [-2.26, 0.58],
  [booleanId]: comparisonCamera
};
const legends = {
  [tileId]: ['青色椅身 · 品红读写头 · 插口 42', 'Cyan body · magenta head · socket 42'],
  [lockId]: ['紫：中心榫 · 青：外臂', 'Violet keystone · Cyan arms'],
  [addressId]: ['琥珀：当前槽 · 紫色虚线：喉后缀', 'Amber current slot · Dashed violet throat suffix'],
  [peelId]: ['角区逐层放大 · 品红八格核心', 'Magnified corner · magenta eight-cell core'],
  [booleanId]: ['1D + 1 · 琥珀：当前位 · 品红：八格窗口', '1D + 1 · Amber current bit · Magenta eight-cell window']
};

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const state = { preset: tileId, t: 0, sample: 0, lens: 'num' };
  let transition;
  let initialized = false;
  const stage = $('stage');
  const scrub = $('scrubHandle');
  const sampleSelect = $('sample');
  const camera = { canvas: $('cv'), wheel: false, onChange: () => paint() };
  const scene = kit.solid(stage, camera);
  let picked;
  const address = () => witnesses[state.sample] ?? picked;
  let displayed;
  const phase = () => {
    if (state.preset === addressId) return level() === 0 ? 0 : level() < address().trace.length ? 1 : 2;
    if (state.preset === booleanId) {
      const shown = carryStepsShown(state.t);
      if (shown === 0) return 0;
      return shown === ripple.steps.length ? 2 : 1;
    }
    return Math.min(cardsData[state.preset].phases.length - 1, Math.floor(state.t * cardsData[state.preset].phases.length));
  };
  const level = () => Math.min(LEVELS - 1, Math.floor(state.t * LEVELS));

  function rows(id, data) {
    $(id).replaceChildren(...data.map(([label, value], i) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      if (i === 0 && id === 'readouts') {
        row.className = 'key';
        dd.appendChild(document.createElement('b')).textContent = value;
      } else {
        row.className = i === 1 ? 'c' : i === 2 ? 'm' : 'v';
        if (id === 'ledger' || String(value).length > 14) row.classList.add('wide');
        dd.textContent = value;
      }
      row.append(dt, dd);
      return row;
    }));
  }
  function plot(preset,t) {
    const cv = $('trace');
    if (!cv.clientWidth) return;
    const g = kit.plot(cv, { x: [0,1], y: [0,1], pad: [2,2,5,5] });
    const color = role => TRV.css('--tr-' + role) || TRV.palette[role];
    if (preset === addressId || preset === peelId) {
      const sample = preset === peelId ? shellExamples[3-phase()] : address();
      const word = (BigInt(sample.header) << PATH_BITS) | sample.path;
      const active = preset === addressId ? level() : sample.trace.length - 1;
      const x = bit => bit / 64;
      for (let i = 0; i < 64; i++) {
        const on = Number(word >> BigInt(63-i) & 1n);
        const slot = Math.floor((i-4) / 3);
        const ink = color(slot < 0 ? 'violet' : slot === active ? 'amber' : 'cyan');
        const gap = i >= 4 && (i - 4) % 3 === 0 ? 0.32 : 0.09;
        const a = x(i + gap), b = x(i + 0.90);
        g.poly([[a,0.43],[b,0.43],[b,1],[a,1]], ink, { alpha: on ? 0.95 : 0.19 });
      }
      const opts = { align: 'center', size: 11 };
      g.text(x(2),0.16,sample.header.toString(16).toUpperCase(),color('violet'),opts);
      sample.digits.forEach((digit,i) => g.text(x(5.5 + 3*i),0.16,String(digit),color(i === active ? 'amber' : 'ink'),opts));
    } else if (preset === lockId) {
      for (const {digit,notch} of tile.arms) {
        const x = (digit + 0.5) / tile.arms.length;
        const y = 0.62 + (1 - smooth(t)) * 0.35;
        g.line([[x,0.46],[x,y]],color('magenta'),{ width: 2 });
        g.dot(x,y,color('cyan'),4);
        g.dot(x,0.46,color('violet'),4);
        g.text(x,0.14,digit + '→' + notch,color('ink'),{ align: 'center' });
      }
    } else {
      const count = preset === tileId ? 64 : tapeWidth;
      for (let i = 0; i < count; i++) {
        const x = (i + 0.5) / count;
        const step = ripple.steps[i];
        const active = preset === tileId ? i === tile.socketBit : i === carryStepsShown(t)-1;
        const head = preset === tileId ? Boolean(tile.headMask & (1n << BigInt(i))) :
          (i < carryStepsShown(t) ? step.output : step.input);
        const y = head ? 0.88 : 0.28;
        g.line([[x,0.06],[x,y]],color(active ? 'amber' : head ? 'magenta' : 'cyan'),
          { width: Math.min(16,cv.clientWidth / count * 0.7) });
      }
    }
  }
  const paint = kit.painter(() => {
    const { preset, t } = state;
    const w = stage.clientWidth, h = stage.clientHeight;
    const inset = TRV.thumbMode ? 30 : w < 1.65 * h ? 63 : 16;
    const fold = 1 - smooth(t * 3);
    const spread = 1 - smooth(t);
    // World spans include the separated pieces, even before the first fold.
    const [dx, dy, rise] = preset === tileId ? [2.76 + fold * 0.45, 3.15 + fold * 0.85, 0.34 * headLift(t)] :
      preset === lockId ? [4.7, 2.78 + 1.08 * spread, 0] :
      preset === booleanId ? [3.25, 2.79, 0.10] :
      preset === peelId ? [2.37, 2.99, 0] : [2.45, 2.89, 0];
    const unit = Math.min((w - 24) / dx, Math.max(80, h - inset * 2) / dy);
    camera.radius = unit / Math.min(w, h);
    camera.cy = 0.5 + rise * Math.cos(scene.cam.pitch) * unit / h;
    scene.begin();
    const palette = getComputedStyle(document.documentElement);
    const color = (role) => palette.getPropertyValue('--tr-' + role).trim() || TRV.palette[role];
    const cyanShade = () => {
      const cyan = Number.parseInt(color('cyan').slice(1), 16);
      const background = Number.parseInt(color('stage').slice(1), 16);
      const channels = [16, 8, 0].map((shift) => {
        const base = (cyan >> shift) & 255;
        const target = (background >> shift) & 255;
        return Math.round(base * 0.65 + target * 0.35);
      });
      return 'rgb(' + channels.join(', ') + ')';
    };
    const meshes = new Map();
    const targets = new Map();
    const frame = { preset, targets, level: level(), phase: phase() };
    const view = {
      scene, L, color,
      box(role, center, size, target) {
        if (target) {
          if (!targets.has(role)) targets.set(role, []);
          targets.get(role).push(target);
        }
        if (!meshes.has(role)) meshes.set(role, { vertices: [], faces: [] });
        const mesh = meshes.get(role);
        const offset = mesh.vertices.length;
        mesh.vertices.push(...boxCorners(center, size));
        for (const face of boxFaces) mesh.faces.push(face.map((index) => offset + index));
      },
      wire(center, size, role) {
        const vertices = boxCorners(center, size);
        for (const edge of boxEdges) scene.line(edge.map((i) => vertices[i]), { color: color(role), width: 1.3 });
      },
      tag(key, p, label, role, opts) {
        scene.tag(key, p, label, 'raw backed c-' + role, opts);
      }
    };

    let marker;
    switch (preset) {
      case tileId: marker = drawTile(view, t); break;
      case lockId: marker = drawLock(view, t); break;
      case addressId: marker = drawAddress(view, address(), frame.level); break;
      case peelId: marker = drawPeeler(view, frame.phase); break;
      case booleanId: marker = drawBoolean(view, t); break;
    }
    for (const [role, mesh] of meshes) {
      const alpha = preset === tileId ? 0.06 : role === 'amber' ? 0.68 : role === 'dim' ? 0.16 : role === 'magenta' ? 0.36 :
        preset === peelId ? 0.40 : role === 'violet' ? 0.32 : 0.13;
      const ink = role === 'cyan-light' ? cyanShade() : color(role);
      scene.poly(role, mesh, { alpha, edges: role === 'dim' ? ink : false, color: ink, pick: preset === addressId });
    }
    scene.end();
    displayed = frame;
    plot(preset,t);
    updateReadouts();
    const [x, y] = scene.p(marker);
    scrub.style.left = clamp(x, 17, scene.W - 17) + 'px';
    scrub.style.top = clamp(y, 54, scene.H - 50) + 'px';
  }, [stage, $('trace')]);

  let lastReadout;
  function updateReadouts() {
    const step = state.preset === addressId ? level() : phase();
    // Native selection may change and be rewound before this frame.
    if (state.preset === peelId && $('shell').selectedIndex !== step) $('shell').selectedIndex = step;
    const current = [state.preset, address().word, step, phase(), TRV.lang()].join('/');
    if (current === lastReadout) return;
    lastReadout = current;

    let caption = L(...cardsData[state.preset].phases[phase()]);
    if (state.preset === addressId) {
      caption = L('层级 ', 'Level ') + (level() + 1) + ' / ' + LEVELS;
      if (level() >= address().trace.length) caption += ' · ' + L('喉后缀', 'Throat suffix');
    }
    if (state.preset === peelId) caption += ' · ' + dec(peel.shellCounts[3 - phase()]);
    $('stageSub').textContent = caption;
    for (const [i, node] of Array.from($('phases').children).entries()) node.classList.toggle('current', i === phase());
    const fact = $('stageFact');
    if (state.preset === addressId) {
      const digits = address().digits.join('');
      const digit = document.createElement('mark');
      digit.textContent = digits[step];
      fact.replaceChildren('0o ' + digits.slice(0, step), digit, digits.slice(step + 1));
    } else if (state.preset === peelId) {
      const counts = peel.shellCounts.toReversed().map(String);
      const currentShell = document.createElement('mark');
      currentShell.textContent = counts[step];
      fact.replaceChildren(peel.total + ' = ', ...counts.flatMap((n, i) => [i ? ' + ' : '', step === i ? currentShell : n]));
    } else {
      const pieces = tile.arms.length + 1;
      fact.textContent = state.preset === tileId ? 'bit ' + tile.poleBit + ' → ' + tile.socketBit +
        '  ·  ' + tile.bodyCount + ' + ' + tile.headCount + ' = ' + countBits(tile.union) :
        state.preset === lockId ? '1 + ' + tile.arms.length + ' = ' + pieces + '  ·  ' + pieces +
          ' × ' + tile.keystone.length + ' = ' + tile.bodyCount :
          boolean.fixed.length + ' / ' + boolean.total + ' = 1/' + boolean.ratio;
    }
    rows('ledger',readouts(state.preset, address(), level(), phase(), L));
    rows('readouts',summary(state.preset, address(), level(), phase(), L));
  }

  function updateContent() {
    const data = cardsData[state.preset];
    $('stageTitle').textContent = L(...data.title);
    $('plotTitle').textContent = L(...data.plot);
    $('shell').hidden = state.preset !== peelId;
    if (!$('shell').hidden) {
      $('shell').replaceChildren(...peel.shellCounts.toReversed().map((n,i) =>
        new Option((i === 3 ? L('核','Core') : L('壳','Shell') + ' ' + (3-i)) + ' · ' + n, i)));
    }
    $('legend').textContent = L(...legends[state.preset]);
    $('model').hidden = state.lens !== 'model';
    $('modelNote').textContent = L(...data.model);
    $('phases').replaceChildren(...data.phases.map((label) => {
      const node = document.createElement('span');
      node.textContent = L(...label);
      return node;
    }));
    sampleSelect.hidden = state.preset !== addressId;
    if (!sampleSelect.hidden) {
      const choices = picked ? [...witnesses, picked] : witnesses;
      sampleSelect.replaceChildren(...choices.map(({ name }, i) => new Option(L(...name), i)));
      sampleSelect.value = state.sample;
    }
    lastReadout = undefined;
    scene.refresh();
  }

  function stopTransition() {
    if (!transition) return;
    transition.cancel();
    transition = null;
    const [yaw, pitch] = cameras[state.preset];
    Object.assign(scene.cam, { yaw, pitch, zoom: 1 });
    scene.refresh();
  }
  const clock = kit.clock({
    range: $('lam'), play: $('play'), label: $('tau'), rate: 0.16, step: 0.05,
    format: (t) => 'λ ' + Math.round(t * 100) + '%',
    onChange(t) {
      stopTransition();
      const previousPhase = phase();
      const previousLevel = level();
      state.t = t;
      if (state.preset === peelId && phase() === previousPhase) return;
      if (state.preset === addressId && level() === previousLevel) return;
      scene.refresh();
    }
  });

  const cards = kit.cards($('presets'), {
    presets: cardsData,
    notes: Object.fromEntries(PRESETS.map((id) => [id, cardsData[id].note])),
    noteEl: $('presetNote'),
    tour: $('tour'),
    onPick(id) {
      stopTransition();
      clock.pause();
      state.preset = id;
      const [yaw, pitch] = cameras[id];
      const still = cards.still(id);
      const animate = initialized && !TRV.still && !TRV.reduceMotion;
      const fromPitch = scene.cam.pitch;
      const yawDelta = scene.cam.yaw - yaw;
      const fromYaw = yaw + Math.atan2(Math.sin(yawDelta), Math.cos(yawDelta));
      Object.assign(scene.cam, animate ? { yaw: fromYaw, pitch: fromPitch, zoom: 0.84 } : { yaw, pitch, zoom: 1 });
      clock.set(animate ? 0 : still);
      updateContent();
      if (animate) {
        transition = kit.tween(1000, (amount) => {
          state.t = still * amount;
          clock.set(state.t, true);
          Object.assign(scene.cam, {
            yaw: yaw + (fromYaw - yaw) * (1 - amount),
            pitch: pitch + (fromPitch - pitch) * (1 - amount),
            zoom: 0.84 + 0.16 * amount
          });
          scene.refresh();
        }, () => { transition = null; });
      }
    }
  });

  function setPreset(id) {
    if (PRESETS.includes(id)) cards.pick(id);
  }
  function setTime(t) {
    if (!Number.isFinite(t)) return;
    clock.pause();
    clock.set(t);
  }
  function setSample(index) {
    if (!Number.isInteger(index) || !(witnesses[index] || (picked && index === witnesses.length))) return;
    stopTransition();
    state.sample = index;
    sampleSelect.value = index;
    scene.refresh();
  }
  // The renderer batches boxes by material. Each six consecutive faces name one displayed cell.
  let tap;
  stage.addEventListener('pointerdown', (event) => {
    stopTransition();
    tap = [addressId,peelId].includes(state.preset) && event.isPrimary && event.button === 0 &&
      !event.target.closest('button, select') ? { x: event.clientX, y: event.clientY, id: event.pointerId } : null;
  });
  stage.addEventListener('pointermove', (event) => {
    if (tap && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 5) tap = null;
  });
  stage.addEventListener('pointercancel', () => { tap = null; });
  stage.addEventListener('pointerup', (event) => {
    if (!tap || tap.id !== event.pointerId) return;
    tap = null;
    const frame = displayed;
    if (!frame || frame.preset !== state.preset) return;
    const hit = scene.hit(event);
    if (state.preset === peelId) {
      if (hit && /^layer-[0-3]$/.test(hit.id)) {
        const depth = 3 - Number(hit.id.at(-1));
        setTime(Math.min(3,depth === frame.phase ? depth + 1 : depth) / 4);
      }
      return;
    }
    if (state.preset !== addressId) return;
    const point = hit && frame.targets.get(hit.id)?.[Math.floor(hit.face / boxFaces.length)];
    if (!point) return;
    const word = encodeChairAddr64(point);
    const { point: decoded, ...path } = decodeChairAddr64(word);
    picked = { name: ['选中体素', 'Picked voxel'], point, word, decoded, ...path };
    state.sample = witnesses.length;
    setTime(frame.level / LEVELS);
    updateContent();
  });

  function setLens(lens) {
    if (lens !== 'num' && lens !== 'model') return;
    stopTransition();
    state.lens = lens;
    lenses.set(lens, true);
    $('model').hidden = lens !== 'model';
  }
  $('shell').addEventListener('change', () => setTime(Number($('shell').value) / 4));

  const lenses = kit.chips($('lenses'), 'lens', setLens);
  sampleSelect.addEventListener('change', () => setSample(Number(sampleSelect.value)));
  $('rew').addEventListener('click', () => setTime(0));

  scrub.addEventListener('keydown', (e) => {
    if (e.key !== ' ' && e.code !== 'Space') return;
    e.preventDefault();
    if (!e.repeat) clock.toggle();
  });

  let drag;
  scrub.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    e.stopPropagation();
    scrub.focus({ preventScroll: true });
    scrub.setPointerCapture(e.pointerId);
    stopTransition();
    clock.pause();
    drag = { x: e.clientX, t: state.t, width: stage.clientWidth };
  });
  scrub.addEventListener('pointermove', (e) => {
    if (drag && scrub.hasPointerCapture(e.pointerId)) setTime(drag.t + (e.clientX - drag.x) / (drag.width * 0.68));
  });
  scrub.addEventListener('lostpointercapture', () => { drag = undefined; });

  for (const group of $('evidence').querySelectorAll(':scope > .basis')) {
    $('drawerEvidence').append(group.cloneNode(true));
  }
  for (const box of $('evidence').querySelectorAll(':scope > .lean')) {
    $('drawerNotes').append(box.cloneNode(true));
  }
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
  function pause() {
    stopTransition();
    clock.pause();
  }
  $('infoBtn').addEventListener('click', pause);
  const drawerEl = $('drawer'), appEl = $('app');
  function syncDrawerModal() {
    const wasInert = appEl.inert;
    appEl.inert = !drawerEl.hidden;
    if (!drawerEl.hidden) {
      appEl.setAttribute('aria-hidden', 'true');
    } else {
      appEl.removeAttribute('aria-hidden');
      // The shell tries to focus the opener before the observer clears inert.
      if (wasInert) $('infoBtn').focus();
    }
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
  syncDrawerModal();

  const drawerControls = 'a[href], button, input, select, textarea, [tabindex]';
  document.addEventListener('keydown', (ev) => {
    if (drawerEl.hidden || ev.key !== 'Tab' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const items = [...drawerEl.querySelectorAll(drawerControls)].filter(el =>
      el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
    const first = items[0], last = items.at(-1);
    if (!items.length || !drawerEl.contains(document.activeElement) || document.activeElement === (ev.shiftKey ? first : last)) {
      ev.preventDefault();
      (ev.shiftKey ? last : first)?.focus();
    }
  }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  TRV.onLang(() => {
    stopTransition();
    updateContent();
  });

  if (TRV.still) stage.classList.add('still');
  setPreset(cards.initial(tileId));
  initialized = true;
  TRV.hudFit();

  window.__VIZ_API__ = Object.freeze({
    presets: PRESETS, mathAudit, stepOrient, encodeChair12, decodeChair12WithShell, encodeChairAddr64, decodeChairAddr64,
    squareF16, zoomAddress,
    getState: () => ({ ...state, phase: phase(), level: level(), lang: TRV.lang(), playing: clock.playing }),
    getLeanGids: () => Array.from($('drawer').querySelectorAll('[data-lean-gid]'), (link) => ({
      gid: link.dataset.leanGid, axiomFree: Boolean(link.closest('[data-axiom-free]'))
    })),
    setPreset, setTime, setSample, setLens, setLang: TRV.setLang,
    renderNow() { scene.refresh(); paint.now(); }
  });
  window.TRV_THUMB = () => { setPreset(cards.initial(tileId)); paint.now(); };
}

if (typeof window !== 'undefined') mount();
