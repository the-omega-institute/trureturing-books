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
    note: ['合拢四个位平面，再观察二进制读写头如何对准 42 号插口。', 'Fold the four bit planes and align the binary head with socket 42.'],
    phases: [['位平面', 'Bit planes'], ['露出插口', 'Expose socket'], ['接入读写头', 'Insert head']],
    model: ['琥珀环标出读写头的对准位置。立体折叠把平面编号映射到体素。', 'The amber ring tracks head alignment. Folding places the numbered planes into the voxel grid.'],
    still: 0.59
  },
  [lockId]: {
    title: ['鲁班锁 · 一榫七臂', 'Luban lock · Keystone and arms'],
    note: ['对照八叉树的共同中心点，观察紫色中心榫如何咬入七根外臂。', 'Compare the octree’s common center point with the violet keystone that bites into seven arms.'],
    phases: [['展开外臂', 'Explode arms'], ['向内对准', 'Align inward'], ['拼合中心榫', 'Seat keystone']],
    model: ['分解图表现相邻体素的几何咬合。真实材料的受力和装配需另行验证。', 'The exploded view depicts voxel interlocking. Material forces and assembly require separate validation.'],
    still: 0.42
  },
  [addressId]: {
    title: ['ChairAddr64 · 二十层', 'ChairAddr64 · Twenty levels'],
    note: ['选择坐标并拖动时间轴。每一步取出或恢复一个 3 位槽。', 'Choose a coordinate and scrub to remove or restore a three-bit slot.'],
    phases: [['根槽', 'Root slot'], ['下探层级', 'Descend levels'], ['回读坐标', 'Read back coordinate']],
    model: ['放大选中的子椅来展示层级。读数保留原始整数坐标和单字地址。', 'The view magnifies the selected sub-chair. The readouts retain the original integer coordinates and address word.'],
    still: 0.04
  },
  [peelId]: {
    title: ['4096 格 · 伸缩剥壳', '4,096 voxels · Shell peeler'],
    note: ['逐次移除外壳并放大剩余角，直到留下八格二进制核心。', 'Peel away each shell and magnify its remaining corner until eight binary cells remain.'],
    phases: [['壳 3', 'Shell 3'], ['壳 2', 'Shell 2'], ['壳 1', 'Shell 1'], ['壳 0', 'Shell 0']],
    model: ['每次剥壳后重新取景。画面里的块大小随视图缩放，格数由解码器给出。', 'The camera reframes after each peel. The displayed scale changes while the decoder supplies the actual cell counts.'],
    still: 0.16
  },
  [booleanId]: {
    title: ['布尔核心 · 进位对照', 'Boolean core · Carry comparison'],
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

function drawTile(view, t) {
  const size = 0.43;
  const fold = 1 - smooth(t * 3);
  const insertion = t < 0.62 ? smooth((t - 0.14) / 0.32) : 1 - smooth((t - 0.62) / 0.38);
  const motion = (p) => add(cell(p, size), [(p[2] - 1.5) * 0.16 * fold, 0, (p[2] - 1.5) * 0.36 * fold]);
  for (const p of tile.body) {
    const role = indexOf(p) === tile.poleBit ? 'amber' : 'cyan';
    view.box(role, motion(p), uniform(size * 0.94));
  }
  const socket = motion(tile.socket);
  for (const p of tile.head) {
    view.box('magenta', add(motion(p), scale([0.22, 0.22, 0.55], insertion)), uniform(size * 0.94));
  }
  if (insertion > 0.15) view.wire(socket, uniform(size * 0.99), 'amber');
  view.tag('pole', motion(tile.pole), 'bit ' + tile.poleBit, 'am', { dx: -28, dy: 14, occlude: false });
  view.tag('socket', socket, 'bit ' + tile.socketBit, 'am', { dx: 28, dy: -10, occlude: false });
  return socket;
}

const lockCamera = [-2.36, 0.52];
const comparisonCamera = [-2.36, 0.50];
function across(x, yaw) {
  return [Math.cos(yaw) * x, -Math.sin(yaw) * x, 0];
}

function drawLock(view, t) {
  const left = across(-0.95, lockCamera[0]);
  const right = across(0.66, lockCamera[0]);
  const spread = 1 - smooth(t);
  const octreeSize = 0.52;
  for (const digit of range(8)) {
    const p = cell(octant(digit), octreeSize, left, 2);
    view.box('dim', p, uniform(octreeSize * (1 - 0.12 * spread)));
  }
  view.tag('octree', add(left, [0, 0, -0.83]), view.L('八叉树', 'Octree'), 'cy', { occlude: false });
  if (spread > 0.22) view.scene.bead(left, { color: view.color('amber'), size: 5 });

  const size = 0.33;
  for (const { digit, cells } of tile.arms) {
    const shift = scale(octant(digit).map((x) => 2 * x - 1), 0.23 * spread);
    const role = digit & 1 ? 'cyan-light' : 'cyan';
    for (const point of cells) view.box(role, add(cell(point, size, right), shift), uniform(size * 0.94));
  }
  for (const point of tile.keystone) view.box('violet', cell(point, size, right), uniform(size * 0.94));
  view.tag('lock', add(right, [0, 0, -1.05]), view.L('鲁班锁', 'Luban lock'), 'vi', { occlude: false });
  return cell(tile.socket, size, right);
}

function drawAddress(view, sample, level) {
  const { trace, point } = sample;
  const entry = trace[Math.min(level, trace.length - 1)];
  const { side, origin, digit, orientation, offset } = entry;
  if (side === 2) {
    for (const d of range(8)) {
      if (d === orientation && trace.length > 1) continue;
      const role = d === digit ? 'amber' : 'cyan';
      view.box(role, cell(octant(d), 0.84, [0, 0, 0], 2), uniform(0.79));
    }
    return cell(octant(digit), 0.84, [0, 0, 0], 2);
  }
  const size = 0.405;
  const renderTile = 4;
  for (const v of cube(renderTile)) {
    const parentOctant = digitOf(v.map((x) => x >> 1));
    if (parentOctant === orientation) continue;
    const inKeystone = v.every((x) => x === 1 || x === 2);
    const slot = inKeystone ? orientation : parentOctant;
    const role = slot === digit ? 'amber' : inKeystone ? 'violet' : parentOctant & 1 ? 'cyan-light' : 'cyan';
    view.box(role, cell(v, size), uniform(size * 0.94));
  }
  const marker = point.map((x, axis) => ((x - origin[axis] + 0.5) / side - 0.5) * renderTile * size);
  const selectedCenter = offset.map((x) => (x / side - 0.25) * renderTile * size);
  view.wire(selectedCenter, uniform(size * 2), 'amber');
  return marker;
}

// Each 2×2×2 display block belongs to one decoded shell.
const peelBlocks = peel.byShell.map((points) => points.filter((p) => p.every((x) => (x & 1) === 0)));
const shellColors = ['magenta', 'violet', 'cyan-light', 'cyan'];

function drawPeeler(view, phase) {
  const outer = 3 - phase;
  const remainingSide = 2 << outer;
  const first = peel.side - remainingSide;
  const unit = 1.74 / remainingSide;
  if (outer === 0) {
    for (const point of peel.byShell[0]) {
      view.box('magenta', cell(point.map((x) => x - first), unit, [0, 0, 0], remainingSide), uniform(unit * 0.94));
    }
  } else {
    for (let shell = 0; shell <= outer; shell++) {
      for (const start of peelBlocks[shell]) {
        const center = start.map((x) => (x + 1 - first - remainingSide / 2) * unit);
        view.box(shell === outer ? 'cyan' : shellColors[shell], center, uniform(unit * 1.92));
      }
    }
    const notchCenter = uniform(remainingSide * unit / 4);
    view.wire(notchCenter, uniform(remainingSide * unit / 2), 'magenta');
  }
  return uniform((remainingSide / 2 - 0.5) * unit);
}

function carryStepsShown(t) {
  return Math.min(ripple.steps.length, Math.floor(t * (ripple.steps.length + 1)));
}

function drawBoolean(view, t) {
  const left = across(-0.97, comparisonCamera[0]);
  const right = across(0.57, comparisonCamera[0]);
  const shownSteps = carryStepsShown(t);
  for (const step of ripple.steps) {
    const changed = step.position < shownSteps;
    const current = step.position === shownSteps - 1;
    const value = changed ? step.output : step.input;
    const p = add(left, [0, 0, (step.position - 3.5) * 0.22]);
    view.box(current ? 'amber' : value ? 'cyan' : 'dim', p, [0.50, 0.45, 0.195]);
    view.tag('tape-' + step.position, add(p, [0.27, 0.24, 0]), String(value), current ? 'am' : 'cy', { occlude: false });
  }
  view.tag('tape', add(left, [0, 0.62, -1.02]), '1D + 1', 'cy', { occlude: false });

  const size = 0.34;
  const chosen = localAddress[t < 0.5 ? 'from' : 'to'];
  for (const point of tile.body) {
    const role = indexOf(point) === indexOf(chosen) ? 'amber' : 'cyan';
    view.box(role, cell(point, size, right), uniform(size * 0.94));
  }
  for (const point of boolean.fixed) {
    view.box('magenta', cell(point.map((x) => x + 2), size, right), uniform(size * 0.90));
  }
  view.tag('chair', add(right, [0, 0, -1.00]), 'ChairTile64', 'cy', { occlude: false });
  return cell(chosen, size, right);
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
  [tileId]: ['青：椅身 · 品红：读写头', 'Cyan body · Magenta read/write head'],
  [lockId]: ['紫：中心榫 · 青：外臂', 'Violet keystone · Cyan arms'],
  [addressId]: ['琥珀：当前槽 · 紫：中心榫', 'Amber current slot · Violet keystone'],
  [peelId]: ['青：外壳 · 品红：核心', 'Cyan outer shell · Magenta core'],
  [booleanId]: ['琥珀：当前位 · 品红：八格窗口', 'Amber current bit · Magenta eight-cell window']
};

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const state = { preset: tileId, t: 0, sample: 0, lens: 'num', expanded: false };
  const stage = $('stage');
  const handle = $('stageHandle');
  const scrub = $('scrubHandle');
  const sampleSelect = $('sample');
  const scene = kit.solid(stage, { canvas: $('cv'), radius: 0.32, cy: 0.52, wheel: false, onChange: () => paint() });
  const phase = () => {
    if (state.preset === booleanId) {
      const shown = carryStepsShown(state.t);
      if (shown === 0) return 0;
      return shown === ripple.steps.length ? 2 : 1;
    }
    return Math.min(cardsData[state.preset].phases.length - 1, Math.floor(state.t * cardsData[state.preset].phases.length));
  };
  const level = () => Math.min(LEVELS - 1, Math.floor(state.t * LEVELS));

  let fit = 1;
  const paint = kit.painter(() => {
    const aspect = stage.clientWidth / Math.max(1, stage.clientHeight);
    const comparison = state.preset === lockId || state.preset === booleanId;
    const nextFit = clamp(Math.sqrt(Math.max(aspect, 1 / aspect) / 1.3), 1, 1.68) * (comparison ? 0.83 : 1);
    scene.cam.zoom *= nextFit / fit;
    fit = nextFit;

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
    const view = {
      scene, L, color,
      box(role, center, size) {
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

    const { preset, t, sample } = state;
    let marker;
    switch (preset) {
      case tileId: marker = drawTile(view, t); break;
      case lockId: marker = drawLock(view, t); break;
      case addressId: marker = drawAddress(view, witnesses[sample], level()); break;
      case peelId: marker = drawPeeler(view, phase()); break;
      case booleanId: marker = drawBoolean(view, t); break;
    }
    for (const [role, mesh] of meshes) {
      scene.poly(role, mesh, { edges: false, color: role === 'cyan-light' ? cyanShade() : color(role) });
    }
    scene.end();
    const [x, y] = scene.p(marker);
    scrub.style.left = clamp(x, 17, scene.W - 17) + 'px';
    scrub.style.top = clamp(y, 54, scene.H - 50) + 'px';
  }, [stage]);

  let lastReadout;
  function updateReadouts() {
    const step = state.preset === addressId ? level() : phase();
    const current = [state.preset, state.sample, step, TRV.lang()].join('/');
    if (current === lastReadout) return;
    lastReadout = current;

    let caption = L(...cardsData[state.preset].phases[phase()]);
    if (state.preset === addressId) {
      caption = L('层级 ', 'Level ') + (level() + 1) + ' / ' + LEVELS;
      if (level() >= witnesses[state.sample].trace.length) caption += ' · ' + L('喉后缀', 'Throat suffix');
    }
    if (state.preset === peelId) caption += ' · ' + dec(peel.shellCounts[3 - phase()]);
    $('stageSub').textContent = caption;
    for (const [i, node] of Array.from($('phases').children).entries()) node.classList.toggle('current', i === phase());
    const rows = readouts(state.preset, witnesses[state.sample], level(), phase(), L);
    $('readouts').replaceChildren(...rows.map(([label, value]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      row.append(dt, dd);
      return row;
    }));
  }

  function updateContent() {
    const data = cardsData[state.preset];
    $('stageTitle').textContent = L(...data.title);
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
      sampleSelect.replaceChildren(...witnesses.map(({ name }, i) => new Option(L(...name), i)));
      sampleSelect.value = state.sample;
    }
    lastReadout = undefined;
    updateReadouts();
    scene.refresh();
  }

  const clock = kit.clock({
    range: $('lam'), play: $('play'), label: $('tau'), rate: 0.16, step: 0.05,
    format: (t) => 'λ ' + Math.round(t * 100) + '%',
    onChange(t) {
      const previousPhase = phase();
      const previousLevel = level();
      state.t = t;
      updateReadouts();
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
      clock.pause();
      state.preset = id;
      const [yaw, pitch] = cameras[id];
      Object.assign(scene.cam, { yaw, pitch, zoom: 1 });
      fit = 1;
      clock.set(cards.still(id));
      updateContent();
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
    if (!Number.isInteger(index) || !witnesses[index]) return;
    state.sample = index;
    sampleSelect.value = index;
    updateReadouts();
    scene.refresh();
  }
  function setLens(lens) {
    if (lens !== 'num' && lens !== 'model') return;
    state.lens = lens;
    lenses.set(lens, true);
    $('model').hidden = lens !== 'model';
  }
  function setPalette(palette) {
    if (palette !== 'screen' && palette !== 'paper') return;
    document.documentElement.dataset.trPalette = palette;
    scene.refresh();
  }

  const lenses = kit.chips($('lenses'), 'lens', setLens);
  sampleSelect.addEventListener('change', () => setSample(Number(sampleSelect.value)));
  $('rew').addEventListener('click', () => setTime(0));

  function setExpanded(expanded) {
    state.expanded = expanded;
    stage.classList.toggle('is-expanded', expanded);
    handle.setAttribute('aria-expanded', String(expanded));
    handle.setAttribute('aria-label', expanded ? L('收起舞台', 'Collapse stage') : L('展开舞台', 'Expand stage'));
    handle.firstElementChild.textContent = expanded ? '↙' : '⛶';
    scene.refresh();
  }

  handle.addEventListener('click', () => setExpanded(!state.expanded));
  for (const control of [handle, scrub]) {
    control.addEventListener('keydown', (e) => {
      if (e.key !== ' ' && e.code !== 'Space') return;
      e.preventDefault();
      if (!e.repeat) clock.toggle();
    });
  }

  let drag;
  scrub.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    e.stopPropagation();
    scrub.focus({ preventScroll: true });
    scrub.setPointerCapture(e.pointerId);
    clock.pause();
    drag = { x: e.clientX, t: state.t, width: stage.clientWidth };
  });
  scrub.addEventListener('pointermove', (e) => {
    if (drag && scrub.hasPointerCapture(e.pointerId)) setTime(drag.t + (e.clientX - drag.x) / (drag.width * 0.68));
  });
  scrub.addEventListener('lostpointercapture', () => { drag = undefined; });

  const drawer = TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
  $('infoBtn').addEventListener('click', () => clock.pause());
  $('drawer').addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const controls = Array.from($('drawer').querySelectorAll('button, a[href]')).filter((el) => el.getClientRects().length);
    const edge = e.shiftKey ? controls[0] : controls.at(-1);
    if (document.activeElement !== edge) return;
    e.preventDefault();
    (e.shiftKey ? controls.at(-1) : controls[0]).focus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.expanded && !drawer.isOpen()) {
      setExpanded(false);
      handle.focus({ preventScroll: true });
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });
  TRV.onLang(() => {
    updateContent();
    handle.setAttribute('aria-label', state.expanded ? L('收起舞台', 'Collapse stage') : L('展开舞台', 'Expand stage'));
  });

  if (TRV.still) stage.classList.add('still');
  if (new URLSearchParams(location.search).get('palette') === 'paper') setPalette('paper');
  setPreset(cards.initial(tileId));
  TRV.hudFit();

  window.__VIZ_API__ = Object.freeze({
    presets: PRESETS, mathAudit, stepOrient, encodeChair12, decodeChair12WithShell, encodeChairAddr64, decodeChairAddr64,
    squareF16, zoomAddress,
    getState: () => ({ ...state, phase: phase(), level: level(), lang: TRV.lang(), playing: clock.playing }),
    getLeanGids: () => Array.from($('drawer').querySelectorAll('[data-lean-gid]'), (link) => ({
      gid: link.dataset.leanGid, axiomFree: Boolean(link.closest('[data-axiom-free]'))
    })),
    setPreset, setTime, setSample, setLens, setPalette, setLang: TRV.setLang,
    renderNow() { scene.refresh(); paint.now(); }
  });
  window.TRV_THUMB = () => { setPreset(cards.initial(tileId)); paint.now(); };
}

if (typeof window !== 'undefined') mount();
