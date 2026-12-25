const { kit, L, palette: P } = window.TRV;
const $ = id => document.getElementById(id);
const buttons = [...document.querySelectorAll('[data-preset]')];
const [FLAT, PINHOLE, RULE110, FEISTEL, MATRIX] = buttons.map(button => button.dataset.preset);

const range = n => Array.from({ length: n }, (_, i) => i);
const bits64 = range(64).map(i => 1n << BigInt(i));
const FULL64 = (1n << 64n) - 1n;
const hex = (word, digits = 16) => '0x' + word.toString(16).toUpperCase().padStart(digits, '0');
const bin = (word, width) => word.toString(2).padStart(width, '0');
const countBits = word => {
  let count = 0;
  for (let bits = BigInt(word); bits; bits &= bits - 1n) count++;
  return count;
};

// Voxel index x + 4y + 16z. Tile and octant index X + 2Y + 4Z.
const xyz = i => [i & 3, (i >> 2) & 3, i >> 4];
const octant = i => [i & 1, (i >> 1) & 1, i >> 2];
const axisFaces = range(3).map(axis => {
  const face = coord => bits64.reduce((mask, bit, i) => xyz(i)[axis] === coord ? mask | bit : mask, 0n);
  const stride = 1 << (2 * axis);
  return { stride: BigInt(stride), span: BigInt(3 * stride), low: face(0), high: face(3) };
});

function grow(word, axes, blocked = 0n) {
  let next = word;
  for (const [axis, { low, high, stride }] of axisFaces.entries()) {
    if (!(axes & (1 << axis))) continue;
    next |= ((word & ~high) << stride) | ((word & ~low) >> stride);
  }
  return next & (FULL64 ^ blocked);
}

function inflate512(macro) {
  return range(8).map(tile => (macro & (1 << tile)) ? FULL64 : 0n);
}

function stepFlat512(tiles) {
  return tiles.map((word, tile) => {
    let next = grow(word, 0x7);
    for (const [axis, { low, high, span }] of axisFaces.entries()) {
      const other = tiles[tile ^ (1 << axis)];
      // Read the facing halo from the previous tick. The outer cube has a zero halo.
      next |= (tile & (1 << axis)) ? (other & high) >> span : (other & low) << span;
    }
    return next;
  });
}

function coarsenAll(tiles) {
  return tiles.reduce((macro, word, tile) => word === FULL64 ? macro | (1 << tile) : macro, 0);
}

function stepMacroOctant8(macro) {
  let next = macro;
  for (const tile of range(8)) {
    if (!(macro & (1 << tile))) continue;
    for (const axis of [1, 2, 4]) next |= 1 << (tile ^ axis);
  }
  return next;
}

const commutations = range(256).map(seed => {
  let tiles = inflate512(seed);
  for (let tick = 0; tick < 4; tick++) tiles = stepFlat512(tiles);
  return { coarse: coarsenAll(tiles), macro: stepMacroOctant8(seed) };
});
const commutationMatches = commutations.filter(({ coarse, macro }) => coarse === macro).length;

function voxelTrace(seed) {
  const flat = [inflate512(seed)];
  const macro = [seed];
  for (let tick = 1; tick <= 12; tick++) {
    flat.push(stepFlat512(flat[tick - 1]));
    if (tick % 4 === 0) macro.push(stepMacroOctant8(macro.at(-1)));
  }
  return { flat, macro };
}

const WALL = 0x00F000F000D000F0n;
const PIN = 21;
const TARGET = 42;

function booleanCross(a, b) {
  const bit = (v, axis) => (v >> axis) & 1;
  return range(3).reduce((out, axis) => {
    const j = (axis + 1) % 3, k = (axis + 2) % 3;
    const component = (bit(a, j) & bit(b, k)) ^ (bit(a, k) & bit(b, j));
    return out | (component << axis);
  }, 0);
}

function pinholeTrace() {
  const welded = 0x3;
  let word = 1n, rule = welded;
  let fixed = word;
  const trace = [{ fixed, word, rule, syndrome: null, cross: null }];
  for (let tick = 1; tick <= 10; tick++) {
    let next = grow(word, rule, WALL);
    let syndrome = null, cross = null;
    if ((next ^ word) === 0n && rule === welded && !(word & bits64[TARGET])) {
      syndrome = rule | 0x8;
      if (syndrome === 0xB) {
        cross = booleanCross(0x1, 0x2);
        rule |= cross;
        next = grow(word, rule, WALL);
      }
    }
    fixed = grow(fixed, welded, WALL);
    word = next;
    trace.push({ fixed, word, rule, syndrome, cross });
  }
  return trace;
}

const pinhole = pinholeTrace();
const basis64 = range(6).map(lane => bits64.reduce((board, bit, word) => word & (1 << lane) ? board | bit : board, 0n));
const rule110Pass = board => board.map((c, lane) => {
  const left = board[(lane + 5) % 6], right = board[(lane + 1) % 6];
  return (c | right) & (FULL64 ^ (left & c & right));
});
const feistelPass = ([a, b, c, d, e, f]) => [a, b ^ (a | c), c, d ^ (c | e), e, f ^ (e | a)];
const unpack = (board, state) => board.reduce((word, lane, i) => word | (lane & bits64[state] ? 1 << i : 0), 0);

function scalar110(word) {
  const lookup = [0, 1, 1, 1, 0, 1, 1, 0];
  return range(6).reduce((out, i) => {
    const l = (word >> ((i + 5) % 6)) & 1, c = (word >> i) & 1, r = (word >> ((i + 1) % 6)) & 1;
    return out | (lookup[4 * l + 2 * c + r] << i);
  }, 0);
}

function phaseSpace(pass) {
  const board = pass(basis64);
  const next = range(64).map(i => unpack(board, i));
  const predecessors = next.map(() => []);
  next.forEach((target, source) => predecessors[target].push(source));
  const eden = range(64).filter(i => predecessors[i].length === 0);
  const reachable = bits64.reduce((word, bit, i) => predecessors[i].length ? word | bit : word, 0n);
  const basins = new Map();
  const cycleOf = [];
  const depth = [];
  for (const state of range(64)) {
    const path = [];
    let cursor = state;
    while (!path.includes(cursor)) {
      path.push(cursor);
      cursor = next[cursor];
    }
    const cycle = path.slice(path.indexOf(cursor));
    const key = Math.min(...cycle);
    const start = cycle.indexOf(key);
    if (!basins.has(key)) basins.set(key, { cycle: cycle.slice(start).concat(cycle.slice(0, start)), members: [] });
    basins.get(key).members.push(state);
    cycleOf[state] = key;
    depth[state] = path.length - cycle.length;
  }
  return { board, next, predecessors, eden, reachable, cycleOf, depth, basins: [...basins.values()] };
}

const rule110 = phaseSpace(rule110Pass);
const feistel = phaseSpace(feistelPass);
const scalarMatches = rule110.next.filter((target, source) => target === scalar110(source)).length;
const reversible = feistelPass(feistel.board).every((word, i) => word === basis64[i]);

const notes = {
  [FLAT]: ['每拍更新八块瓦片。相邻瓦片交换边界层，每四拍合为一宏步。', 'Each tick updates eight tiles using their neighbors’ boundary layers. Four ticks make one macro step.'],
  [PINHOLE]: ['第 4 拍，位 3 触发规则改写，沿 z 轴生长的路径穿过孔位 21。', 'At tick 4, bit 3 enables growth along z. The path crosses the wall at bit 21.'],
  [RULE110]: ['沿箭头追踪 21 与 42 汇入 63，再落到不动点 0。', 'Follow 21 and 42 into 63, then into the fixed point 0.'],
  [FEISTEL]: ['每个状态恰有一个前驱。两步回到初态，不动点每步都保持原值。', 'Each state has one predecessor. Two steps restore the input. Fixed points stay put.'],
  [MATRIX]: ['沿一行比较原胞、传播、规则、静止条件或验证方式。', 'Compare cells, propagation, rules, rest or verification across a row.'],
};
const presets = {
  [FLAT]: { still: 12, max: 12, seed: 1 },
  [PINHOLE]: { still: 10, max: 10 },
  [RULE110]: { still: 2, max: 12, universe: 21 },
  [FEISTEL]: { still: 2, max: 12, universe: 21 },
  [MATRIX]: { still: 0, max: 0 },
};
const graphPreset = () => preset === RULE110 || preset === FEISTEL;
const activeGraph = () => preset === RULE110 ? rule110 : feistel;

const columns = [
  ['经典', 'Flat'],
  ['可逆', 'Reversible'],
  ['异步', 'Async'],
  ['分形', 'Fractal'],
];
const paradigms = [
  ['经典平坦 CA · 生命游戏 / 规则 110', 'Classical Flat CA · Game of Life / Rule 110'],
  ['可逆分块 CA · Fredkin / Margolus · CAM-6 / CAM-8', 'Reversible Partitioned CA · Fredkin / Margolus · CAM-6 / CAM-8'],
  ['异步自定时 CA', 'Asynchronous Self-Timed CA'],
  ['ChairTile64 / OQR-0 分形同像原胞计算机', 'ChairTile64 / OQR-0 Fractal Homoiconic Unit-Cell Computer'],
];
const matrixRows = [
  {
    name: ['几何', 'Geometry'],
    cells: [
      ['平坦线阵或方格', 'Flat line or square lattice', '规则 110 用一维环，生命游戏用带邻域的二维格。', 'Rule 110 uses a one-dimensional ring. Game of Life uses a two-dimensional lattice with local neighbors.'],
      ['交错分块', 'Alternating blocks', 'Margolus 邻域在相邻两拍间改变分块，每块执行可逆映射。', 'Margolus neighborhoods alternate the partition, applying a reversible map within each block.'],
      ['局部邻接', 'Local adjacency', '相邻单元交换就绪状态，几何取决于所选邻域。', 'Neighbors exchange readiness. The geometry depends on the selected neighborhood.'],
      ['立体原胞与八分体', '3D tiles and octants', '每块 4 × 4 × 4 体素装入一个字，八块拼成 8 × 8 × 8 网格。', 'Each 4 × 4 × 4 tile fits in one word. Eight tiles form an 8 × 8 × 8 grid.'],
    ],
  },
  {
    name: ['多尺度延迟', 'Multiscale latency'],
    cells: [
      ['逐格传播', 'Fine ticks', '信号每拍最多跨越一个邻域。', 'A signal travels at most one neighborhood per tick.'],
      ['逐块传播', 'Block passes', '交错切换分块，让信息传播到下一组单元。', 'Changing the partition carries information into the next group of cells.'],
      ['等待就绪', 'Readiness', '局部更新的延迟取决于就绪条件和调度。', 'Local latency depends on readiness and scheduling.'],
      ['四拍一宏步', 'Four ticks per macro step', '在此生长例中，四次细拍后全满瓦片的读出与一次宏步相同。', 'In this growth model, four fine ticks followed by all-voxel coarsening agree with one macro step.'],
    ],
  },
  {
    name: ['规则数据同像性', 'Rule–data homoiconicity'],
    cells: [
      ['固定局部规则', 'Fixed local rule', '状态随规则演化，规则由实验外部指定。', 'The model specifies a local rule and the field evolves under it.'],
      ['固定可逆映射', 'Fixed bijection', '分块映射可以求逆。', 'Each block mapping has an inverse.'],
      ['协议控制更新', 'Local protocol', '就绪或握手决定更新可以何时发生。', 'Readiness or a handshake decides when an update can occur.'],
      ['驻留规则可改写', 'Resident rule rewrites', '停滞且目标位 42 为 0 时，置同像位 3，经布尔叉积开启竖轴。', 'A stall sets bit 3 only while bit 42 is unset. The Boolean cross product enables the z-axis.'],
    ],
  },
  {
    name: ['静止与更新', 'Quiescence'],
    cells: [
      ['同步细拍', 'Synchronous ticks', '每拍从同一旧状态计算所有单元。', 'Each tick computes all cells from the same old state.'],
      ['分块相位', 'Partition phases', 'CAM 交替使用两套分块。', 'The CAM alternates between two block partitions.'],
      ['局部事件', 'Local events', '就绪事件驱动单元或分块更新。', 'Readiness events drive cell or block updates.'],
      ['全满后休眠', 'Sleep when full', '单调生长中，满格的瓦片不再变化，(nxt ⊕ cur) = 0。', 'With monotone growth a full tile stays full, so (nxt ⊕ cur) = 0.'],
    ],
  },
  {
    name: ['有界割集验证', 'Bounded-Cutset verification'],
    cells: [
      ['枚举有限相图', 'Enumerate finite graph', '对六胞规则 110 可逐个算出 64 条转移。', 'On a six-cell Rule 110 ring, scalar enumeration gives 64 transitions.'],
      ['核对双射', 'Check bijectivity', '检验可逆映射的每个状态恰有一个前驱。', 'Check that every state of the reversible map has one predecessor.'],
      ['按调度验证', 'Check schedules', '状态空间须包括决定更新顺序的条件。', 'Include the conditions that determine update order in the state space.'],
      ['位并行穷举', 'Packed enumeration', '六线割集的 64 个输入可在六个 u64 基位板中并行求值。', 'Evaluate all 64 inputs of a six-wire cutset in parallel across six u64 basis words.'],
    ],
  },
];

// The shared solid renderer batches the little cubes into one mesh per field.
const cubeCorners = range(8).map(i => octant(i).map(v => v * 2 - 1));
const cubeFaces = [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]];
const cubeEdges = cubeCorners.flatMap((_, i) => [1, 2, 4].filter(axis => !(i & axis)).map(axis => [i, i | axis]));
const nodeCorners = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const nodeFaces = [[0, 2, 4], [2, 1, 4], [1, 3, 4], [3, 0, 4], [2, 0, 5], [1, 2, 5], [3, 1, 5], [0, 3, 5]];
const translate = (point, center, scale) => point.map((v, i) => center[i] + scale * v);
const place = (coords, center, pitch, width) => coords.map((v, i) => center[i] + (v - (width - 1) / 2) * pitch);
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
function drawCells(key, cells, size, alpha = 1, thickness = 1) {
  if (!cells.length) return;
  const vertices = [], faces = [], colors = [];
  for (const { center, color } of cells) {
    const first = vertices.length;
    vertices.push(...cubeCorners.map(([x, y, z]) => translate([x, y * thickness, z], center, size / 2)));
    for (const face of cubeFaces) {
      faces.push(face.map(index => index + first));
      colors.push(color);
    }
  }
  solid.poly(key, { vertices, faces }, { colors, alpha, edges: false, pick: false });
}

function outline(center, size, color, alpha = 0.65) {
  const points = cubeCorners.map(corner => translate(corner, center, size / 2));
  for (const [a, b] of cubeEdges) solid.line([points[a], points[b]], { color, alpha, width: 0.8 });
}

// Offset along the camera's right vector so each volume rotates about its own caption.
function laneCenter(lane) {
  const { yaw } = solid.cam;
  const x = (lane - 0.5) * solid.W / (2 * solid.unit);
  return [x * Math.cos(yaw), -x * Math.sin(yaw), 0];
}

const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

let flash = 0, pulse;
function refreshTick() {
  pulse?.cancel();
  flash = 0;
  if (tick && (preset === FLAT || preset === PINHOLE)) {
    flash = 1;
    pulse = kit.tween(330, t => { flash = 1 - t; solid.refresh(); });
  }
  solid.refresh();
}

function drawFlat() {
  const fine = laneCenter(0), coarse = laneCenter(1);
  const fineCells = [], empty = [], sleepers = [];
  const stride = Math.floor(tick / 4), mask = voxels.macro[stride];
  const waking = stride && tick % 4 === 0 ? mask ^ voxels.macro[stride - 1] : 0;
  for (const [tile, word] of voxels.flat[tick].entries()) {
    const at = place(octant(tile), fine, 0.66, 2);
    const block = place(octant(tile), coarse, 0.66, 2);
    const full = Boolean(mask & (1 << tile));
    const jump = Boolean(waking & (1 << tile));
    // Every frame reads eight words, even when none of their bits change.
    outline(at, 0.435, flash > 0.4 ? P.ink : P.cyan, 0.48 + 0.5 * flash);
    for (const [i, bit] of bits64.entries()) {
      const lit = word & bit;
      const added = tick && lit && !(voxels.flat[tick - 1][tile] & bit);
      (lit ? fineCells : empty).push({ center: place(xyz(i), at, 0.108, 4), color: added ? P.ink : P.cyan });
    }
    // Opposing arrows are offset along the face, never across an exterior boundary.
    axes.forEach((axis, j) => {
      const sign = tile & (1 << j) ? -1 : 1;
      const start = translate(axes[(j + 1) % 3], at, sign * 0.055);
      solid.arrow(translate(axis, start, sign * 0.223), translate(axis, start, sign * 0.43),
        { color: P.ink, width: solid.W < 500 ? 1.25 : 2, headSize: 8, alpha: 0.8 + 0.2 * flash });
    });
    outline(block, 0.43, full ? P.magenta : P.dim, full ? 0.66 : 0.32);
    if (!full) continue;
    sleepers.push({ center: block, color: P.violet });
    const radius = solid.unit * 0.105 / solid.lw;
    const active = jump && flash > 0;
    solid.bead(block, { key: 'octant-' + tile, color: active ? P.magenta : P.violet,
      r: radius * (1 + (jump ? flash * 0.5 : 0)), glow: jump ? flash : 0 });
    if (jump && flash) solid.ring(block, { color: P.magenta, r: radius * 1.4, alpha: flash });
    for (const [j, axis] of axes.entries()) {
      const other = tile ^ (1 << j);
      if (other > tile && mask & (1 << other)) {
        solid.tube('bond-' + tile + '-' + j, [block, translate(axis, block, 0.66)],
          { color: P.magenta, width: 2.8, alpha: 0.65, pick: false });
      }
    }
  }
  drawCells('fine-live', fineCells, 0.052 + 0.015 * flash);
  drawCells('fine-empty', empty, 0.032 + 0.028 * flash, 0.2 + 0.65 * flash);
  drawCells('sleep', sleepers, 0.42, 0.09);
}

const corridor = [1, 17, PIN, 25, 41, TARGET];
function drawPinhole() {
  const frame = pinhole[tick];
  for (const [lane, word] of [frame.fixed, frame.word].entries()) {
    const center = laneCenter(lane);
    const point = i => place(xyz(i), center, 0.25, 4);
    const wall = [], field = [], dormant = [];
    const unit = solid.unit, small = solid.W < 500;
    const open = word & bits64[PIN], lit = word & bits64[TARGET];
    outline(center, 1.04, P.dim, 0.42);
    for (const [i, bit] of bits64.entries()) {
      const cell = point(i);
      if (WALL & bit) wall.push({ center: cell, color: P.dim });
      else if (i !== PIN && i !== TARGET && i >= 4 && !corridor.includes(i)) {
        (word & bit ? field : dormant).push({ center: cell, color: word & bit ? P.magenta : P.dim });
      }
    }
    // Fifteen panes leave the opening at (1, 1, 1) clear.
    drawCells('smoke-' + lane, wall, 0.236, 0.26, 0.08);
    drawCells('wave-' + lane, field, 0.069, 0.43);
    drawCells('vacant-' + lane, dormant, 0.032, 0.32);
    const floor = range(4).filter(i => word & bits64[i]).map(point);
    if (floor.length > 1) solid.tube('row-' + lane, floor, { color: P.cyan, width: small ? 2 : 4, glow: 0.65 });
    floor.forEach((cell, i) => {
      solid.bead(cell, { color: P.cyan, r: unit * 0.044, key: 'row-' + lane + '-' + i });
      if (!lane || frame.rule === 3) {
        solid.arrow(cell, translate(axes[1], cell, 0.217), { color: P.cyan, width: small ? 1.3 : 2.4, headSize: 9 });
        const stop = translate(axes[1], cell, 0.24);
        solid.line([translate(axes[0], stop, -0.05), translate(axes[0], stop, 0.05)], { color: P.ink, width: 2 });
      }
    });
    const pin = point(PIN), target = point(TARGET);
    solid.ring(pin, { normal: axes[1], r: unit * 0.086, color: P.ink, key: 'portal-' + lane });
    solid.circle(target, solid.facing(), 0.082, { color: P.magenta, width: 1.6, fade: false });
    if (lit) {
      solid.bead(target, { color: P.ink, r: unit * 0.052, glow: 0.8, key: 'reached' });
      solid.ring(target, { r: unit * 0.083, color: P.magenta });
    }
    if (lane) {
      solid.tag('portal', pin, '21', 'num backed', { dx: -unit * 0.15 - 6, occlude: false });
      solid.tag('beacon', target, '42', 'num backed', { dy: -unit * 0.1 - 10, occlude: false });
    }
    if (!lane || !(frame.rule & 4)) continue;
    // The lift first reaches z=1. The next two segments share a straight y axis through bit 21.
    for (const i of range(4)) {
      const arc = range(13).map(k => {
        const t = k / 12;
        return kit.v3.add(point(i), [0, -0.064 * Math.sin(Math.PI * t), t * 0.25]);
      });
      solid.tube('lift-' + i, arc, { color: P.magenta, width: i === 1 ? 4.5 : 2.3, glow: 0.85 });
      solid.bead(point(i + 16), { color: P.magenta, r: unit * 0.032 });
    }
    if (open) {
      const reached = corridor.slice(1).filter(i => word & bits64[i]).map(point);
      solid.tube('through', reached, { color: P.ink, width: small ? 2.5 : 4.2, glow: 0.8 });
      reached.slice(2, -1).forEach(p => solid.bead(p, { r: unit * 0.032, color: P.magenta }));
    }
    const origin = point(3);
    axes.forEach((axis, i) => {
      const tip = translate(axis, origin, i === 2 ? 0.49 + flash * 0.09 : 0.205);
      solid.arrow(origin, tip, { color: [P.cyan, P.violet, P.magenta][i], width: i === 2 ? 3.5 : 2, headSize: 10 });
      if (!small || i === 2) solid.tag('axis' + i, tip, 'e<sub>' + 'xyz'[i] + '</sub>', 'raw', { dy: i === 2 ? -12 : 12, occlude: false });
    });
  }
}
const rings = rule110.basins.filter(b => b.cycle.length === 9).sort((a, b) => a.cycle[0] - b.cycle[0]);
const pairs = feistel.basins.filter(b => b.cycle.length === 2);
const fixedPoints = feistel.basins.filter(b => b.cycle.length === 1);
const funnel = [21, 42, 63, 0];

function rule110Positions(w, h) {
  const positions = [];
  const size = Math.min(w * 0.012, h * 0.032);
  // A shallow arc in elevation, a deep arc in plan. Keep every source's
  // projection separate even in the narrow chapter frame.
  const crown = [];
  for (const [index, { cycle, members }] of rings.entries()) {
    const side = index ? 1 : -1;
    cycle.forEach((id, i) => {
      const a = Math.PI / 2 + side * kit.TAU * i / cycle.length;
      positions[id] = [w * (side * 0.285 + 0.15 * Math.cos(a)), h * 0.19 * Math.sin(a),
        h * (-0.245 + 0.164 * Math.sin(a))];
    });
    const entrance = id => orbit(rule110, id, rule110.depth[id]).at(-1);
    const roots = members.filter(id => !rule110.predecessors[id].length);
    roots.sort((a, b) => positions[entrance(a)][0] - positions[entrance(b)][0]);
    roots.forEach((root, k) => {
      const x = side * 0.265 + (k - 4) * 0.036;
      const start = side < 0 ? 1 : 13;
      crown[start + k] = root;
      let id = rule110.next[root];
      while (rule110.depth[id]) {
        const t = rule110.depth[id] / rule110.depth[root];
        positions[id] = [x * w, -h * t * 0.14, h * (t * 0.35 - 0.073)];
        id = rule110.next[id];
      }
    });
  }
  crown[0] = 21;
  crown[22] = 42;
  const middle = rule110.predecessors[63].filter(id => !funnel.includes(id));
  middle.forEach((id, k) => {
    crown[10 + k] = rule110.predecessors[id][0];
    positions[id] = [(k - 1) * 0.068 * w, -0.1 * h, 0.164 * h];
  });
  positions[63] = [0, 0, -0.047 * h];
  positions[0] = [0, -0.14 * h, -0.36 * h];
  crown.forEach((id, k) => {
    const x = k === 0 || k === 22 ? Math.sign(k - 11) * 0.46
      : k >= 10 && k <= 12 ? (k - 11) * 0.062
      : (k < 10 ? -0.265 : 0.265) + (k < 10 ? k - 5 : k - 17) * 0.036;
    const arc = 1 - (x / 0.46) ** 2;
    positions[id] = [w * x, h * arc * 0.34, h * (0.25 + 0.124 * arc)];
  });
  return { positions, size, crown };
}

function feistelPositions(w, h) {
  const positions = [];
  const cols = w < h * 1.24 ? 4 : 7;
  const rows = pairs.length / cols;
  const dx = w * 0.96 / cols, dz = h * 0.96 / (rows + 1);
  const size = Math.min(dx * 0.09, dz * 0.152);
  pairs.forEach(({ cycle }, i) => {
    const x = (i % cols - (cols - 1) / 2) * dx;
    const z = (rows / 2 - Math.floor(i / cols)) * dz;
    cycle.forEach((id, j) => {
      positions[id] = [x + (j - 0.5) * dx * 0.54, (j - 0.5) * dz * 0.42, z];
    });
  });
  fixedPoints.forEach(({ cycle }, i) => {
    positions[cycle[0]] = [w * 0.96 * ((i + 0.5) / fixedPoints.length - 0.5), 0, -rows * dz / 2 - size];
  });
  return { positions, size };
}
function orbit(graph, state, steps) {
  const path = [state];
  for (let i = 0; i < steps; i++) path.push(graph.next[path.at(-1)]);
  return path;
}

function trajectory(graph, start) {
  const path = [start];
  while (true) {
    const next = graph.next[path.at(-1)];
    if (path.includes(next)) return path.concat(next);
    path.push(next);
  }
}

let nodes = [], blend = 0, morph;
function drawGraph() {
  const graph = activeGraph(), isRule110 = graph === rule110;
  const unit = solid.unit / solid.cam.zoom;
  const w = solid.W / unit, h = solid.H / unit;
  const basin = rule110Positions(w, h), reversibleLayout = feistelPositions(w, h);
  const mix = (a, b) => a + (b - a) * blend;
  nodes = basin.positions.map((p, id) => p.map((c, axis) => mix(c, reversibleLayout.positions[id][axis])));
  const size = mix(basin.size, reversibleLayout.size);
  const current = orbit(graph, universe, tick).at(-1);
  const path = new Set(trajectory(graph, universe));
  const base = clamp(size * solid.unit, 3.4, 14) / solid.unit;
  const radius = i => base * (i === current || (isRule110 && funnel.includes(i)) ? 1.34 : 1);
  const tone = i => isRule110
    ? graph.cycleOf[i] === 0 ? P.ink : graph.cycleOf[i] === rings[0].cycle[0] ? P.cyan : P.blue
    : graph.next[i] === i ? P.ink : P.cyan;
  const fading = isRule110 ? 1 - blend : blend;
  if (isRule110 && !blend) {
    solid.line(basin.crown.map(i => nodes[i]), { color: P.magenta, width: 1.2, alpha: 0.5 });
    for (const id of [21, 42]) solid.ring(nodes[id], { key: 'pole-' + id, r: base * 1.65 * solid.unit, color: P.magenta });
    for (const { cycle } of rings) {
      const center = kit.v3.scale(cycle.reduce((sum, id) => kit.v3.add(sum, nodes[id]), [0, 0, 0]), 1 / cycle.length);
      solid.fan(cycle.map(i => nodes[i]), { fill: tone(cycle[0]), alpha: 0.075 });
      solid.line(cycle.map(i => translate(kit.v3.sub(nodes[i], center), center, 0.81)),
        { close: true, color: tone(cycle[0]), alpha: 0.38 });
    }
  }
  for (const [source, target] of graph.next.entries()) {
    const a = nodes[source], b = nodes[target];
    const focus = path.has(source), primary = focus || (isRule110 && funnel.includes(source));
    const cycle = graph.depth[source] === 0;
    const style = {
      color: focus ? P.amber : tone(source), width: focus ? 2.8 : primary || cycle ? 1.9 : 1.1,
      alpha: fading * (primary || cycle ? 1 : 0.53), headSize: primary ? 9 : cycle ? 7 : 5,
    };
    if (source === target) {
      const loop = range(21).map(i => {
        const theta = kit.TAU * (0.12 + 0.76 * i / 20);
        return translate([-1.55 * Math.sin(theta), 0, 1.7 - 1.55 * Math.cos(theta)], a, base);
      });
      solid.line(loop.slice(0, -3), style);
      solid.arrow(loop.at(-4), loop.at(-1), style);
    } else {
      const d = kit.v3.sub(b, a);
      const gap = Math.min(base, kit.v3.len(d) * 0.22);
      const direction = kit.v3.unit(d);
      const start = translate(direction, a, gap);
      const end = translate(direction, b, -gap);
      if (isRule110 && (source === 21 || source === 42)) {
        // Reach 63 through the gap between the crown and its first branch points.
        const arc = range(25).map(i => {
          const t = i / 24;
          const p = translate(kit.v3.sub(end, start), start, t);
          p[2] += 0.128 * h * Math.sin(Math.PI * t) * (1 - blend);
          return p;
        });
        solid.line(arc.slice(0, -2), style);
        solid.arrow(arc.at(-3), end, style);
      } else if (graph.next[target] === source) {
        const arc = range(13).map(i => {
          const p = translate(kit.v3.sub(end, start), start, i / 12);
          p[2] += Math.sign(d[0]) * base * 1.6 * Math.sin(Math.PI * i / 12);
          return p;
        });
        solid.line(arc.slice(0, -3), style);
        solid.arrow(arc.at(-4), end, style);
      } else solid.arrow(start, end, style);
    }
  }
  // One raycastable mesh. Eight consecutive faces belong to the same universe.
  const vertices = [], faces = [], colors = [];
  nodes.forEach((point, id) => {
    const first = vertices.length;
    vertices.push(...nodeCorners.map(c => translate(c, point, radius(id))));
    const color = id === current ? P.amber : !graph.predecessors[id].length ? P.magenta : tone(id);
    for (const face of nodeFaces) {
      faces.push(face.map(index => first + index));
      colors.push(color);
    }
  });
  solid.poly('universes', { vertices, faces }, { colors, edges: false });
  solid.ring(nodes[current], { r: radius(current) * solid.unit + 2, color: P.amber });
  if (fading < 1) return;
  labelNodes(isRule110 ? funnel : [current, graph.next[current]], current, radius);
  if (isRule110) rings.forEach(({ cycle }, i) => {
    const center = cycle.reduce((sum, id) => kit.v3.add(sum, nodes[id]), [0, 0, 0]);
    const [x, y] = solid.p(kit.v3.scale(center, 1 / cycle.length));
    if (x < 18 || x > solid.W - 18 || y < 12 || y > solid.H - 12) return;
    if (nodes.some(p => {
      const [u, v] = solid.p(p);
      return Math.hypot(x - u, y - v) < 19 + size * solid.unit;
    })) return;
    solid.tag('cycle' + i, [x, y], (i ? '↺ ' : '↻ ') + cycle.length, 'num', { screen: true });
  });
}

function labelNodes(ids, current, radius) {
  const points = nodes.map(solid.p);
  const used = [];
  for (const id of new Set(ids)) {
    const [x, y] = points[id];
    const offset = radius(id) * solid.unit + 12;
    const candidates = [21, 42].includes(id) && preset === RULE110 ? [[0, -1.5], [0, 1.5]] : id === 63 && preset === RULE110 ? [[0.9, 0.8], [-0.9, 0.8]]
      : id === 0 && preset === RULE110 ? [[1, 0], [-1, 0]] : [[0, 1], [0, -1], [-1, 0], [1, 0]];
    for (const [dx, dy] of candidates) {
      const u = x + dx * (offset + 4), v = y + dy * offset;
      if (u < 12 || u > solid.W - 12 || v < 10 || v > solid.H - 10) continue;
      if (used.some(([a, b]) => Math.abs(u - a) < 24 && Math.abs(v - b) < 20)) continue;
      if (points.some(([a, b], i) => i !== id && Math.hypot(u - a, v - b) < radius(i) * solid.unit + 12)) continue;
      solid.tag('state-' + id, [u, v], String(id), id === current ? 'num c-am' : 'num', { screen: true });
      used.push([u, v]);
      break;
    }
  }
}
const stage = $('stage');
let preset = FLAT, tick = 12, macroSeed = 1, universe = 21;
let voxels = voxelTrace(macroSeed);
let selectedCell = [0, 3];

function row(id, label, value) {
  const entry = document.createElement('div');
  if (['commutations', 'arrival', 'eden', 'dimension'].includes(id)) entry.className = 'key';
  const name = document.createElement('dt');
  const output = document.createElement('dd');
  name.textContent = L(...label);
  if (entry.className === 'key') output.append(document.createElement('b'));
  (output.firstChild || output).textContent = value;
  output.dataset.readout = id;
  entry.append(name, output);
  return entry;
}

function exactRows(rows) {
  $('exact').replaceChildren(...rows);
}

function legend(items) {
  $('legend').replaceChildren(...items.map(([color, zh, en]) => {
    const item = document.createElement('span');
    const swatch = document.createElement('i');
    swatch.className = 'sw box ' + color;
    item.append(swatch, L(zh, en));
    return item;
  }));
}

function laneLabels(leftName, leftValue, rightName, rightValue) {
  $('leftLane').textContent = L(...leftName);
  $('rightLane').textContent = L(...rightName);
  $('leftValue').textContent = leftValue;
  $('rightValue').textContent = rightValue;
}

function renderFlat() {
  const macroTick = Math.floor(tick / 4), macro = voxels.macro[macroTick];
  const flat = voxels.flat[tick], next = stepFlat512(flat);
  const settled = flat.filter((word, i) => word === FULL64 && (word ^ next[i]) === 0n).length;
  const { coarse, macro: stepped } = commutations[macroSeed];
  const flatUpdates = tick * flat.length;
  const path = voxels.macro.slice(0, macroTick + 1).map(word => hex(word, 2)).join(' → ');
  $('stageTitle').textContent = macro === 0x7F ? L('七格占据的 Chair · 7 / 8', 'Seven-octant Chair · 7 / 8') : L('512 体素 · 1 : 4', '512 voxels · 1 : 4');
  $('stageSummary').textContent = path;
  laneLabels(['细网格 · 8 × 8 × 8', 'Fine grid · 8 × 8 × 8'], L(flatUpdates + ' 次瓦片更新', flatUpdates + ' tile updates'),
    ['宏胞 · 2 × 2 × 2', 'Macro cell · 2 × 2 × 2'], L(macroTick + ' 次宏更新', macroTick + (macroTick === 1 ? ' macro step' : ' macro steps')));
  legend([['cy', '逐拍刷新', 'Every tick'], ['ik', '面间交换', 'Face transfer'], ['mg', '宏胞连接', 'Macro links'], ['vi', '已休眠 ' + settled + '/8', 'Asleep ' + settled + '/8']]);
  $('macroSeed').value = String(macroSeed);
  for (const button of $('macroBits').children) {
    const bit = Number(button.dataset.bit);
    button.setAttribute('aria-pressed', String(Boolean(macroSeed & (1 << bit))));
    button.setAttribute('aria-label', L('翻转位 ', 'Toggle bit ') + bit);
  }
  exactRows([
    row('macro-path', ['宏态轨迹', 'Macro path'], path),
    row('coarsened', ['四拍后全满瓦片', 'Full tiles after 4 fine ticks'], hex(coarse, 2)),
    row('macro-step', ['一步宏胞', 'After 1 macro step'], hex(stepped, 2)),
  ]);
  return [
    row('commutations', ['四拍与一宏步结果相同', 'Inputs matching after four ticks'], commutationMatches + ' / ' + commutations.length),
    row('fine-updates', ['逐拍瓦片刷新', 'Tile refreshes'], flatUpdates),
    row('macro-updates', ['宏更新', 'Macro updates'], macroTick),
    row('quiescent', ['全满后不再变化', 'Full and at rest'], settled + ' / ' + flat.length),
  ];
}

function renderPinhole() {
  const { fixed, word, rule, syndrome, cross } = pinhole[tick];
  const target = Number(Boolean(word & bits64[TARGET]));
  const pin = Number(Boolean(word & bits64[PIN]));
  $('stageTitle').textContent = L('单孔防火墙 · y = 1', 'Pinhole firewall · y = 1');
  const change = pinhole.find(frame => frame.syndrome !== null);
  $('stageSummary').textContent = rule === pinhole[0].rule ? L('位 3 未触发 · ', 'Bit 3 idle · ') + hex(rule, 1)
    : L('位 3 · ', 'Bit 3 · ') + [pinhole[0].rule, change.syndrome, rule].map(value => hex(value, 1)).join(' ↦ ');
  if (rule & 4) $('stageSummary').insertAdjacentHTML('beforeend', ' · e<sub>x</sub> ×𝔹 e<sub>y</sub> → e<sub>z</sub>');
  laneLabels(['固定规则 · 0x3', 'Frozen · 0x3'], L('困在 z = 0', 'Trapped at z = 0'),
    ['同像规则 · ' + hex(rule, 1), 'Homoiconic · ' + hex(rule, 1)], target ? L('目标 42 已亮', '42 reached') :
      pin ? L('已穿过孔 21', 'Through 21') : rule & 4 ? 'z = 1' : 'z = 0');
  legend([['dm', '防火墙', 'Firewall'], ['cy', '生长', 'Growth'], ['ik', '孔 21 = ' + pin, 'Hole 21 = ' + pin], ['mg', '路径至 42 = ' + target, 'Path to 42 = ' + target]]);
  exactRows([
    row('wall', ['防火墙位图', 'Firewall mask'], hex(WALL)),
    row('welded', ['焊定规则的字', 'Welded word'], hex(fixed)),
    row('rewritten', ['同像规则的字', 'Homoiconic word'], hex(word)),
    row('syndrome', ['停滞征兆与叉积', 'Stall syndrome and cross product'], syndrome === null ? '—' : '0x3 | 0x8 = ' + hex(syndrome, 1) + ' · 0x1 ×𝔹 0x2 = ' + hex(cross, 1)),
  ]);
  return [
    row('arrival', ['目标首次点亮', 'First arrival at 42'], target ? L('第 ' + pinhole.findIndex(f => f.word & bits64[TARGET]) + ' 拍', 'Tick ' + pinhole.findIndex(f => f.word & bits64[TARGET])) : L('未到达', 'Unreached')),
    row('frozen-size', ['固定规则点亮格数', 'Lit under frozen rule'], countBits(fixed)),
    row('live-size', ['同像规则点亮格数', 'Lit under rewrite'], countBits(word)),
    row('portal', ['孔 21', 'Portal 21'], pin ? L('已穿过', 'Crossed') : L('未穿过', 'Waiting')),
    row('targets', ['位 42，焊定 / 同像', 'Bit 42, welded / homoiconic'], Number(Boolean(fixed & bits64[TARGET])) + ' / ' + target),
  ];
}

function renderGraph() {
  const graph = activeGraph();
  const isRule110 = graph === rule110;
  const path = orbit(graph, universe, tick);
  const current = path.at(-1);
  const used = countBits(graph.reachable);
  $('stageTitle').textContent = isRule110 ? L('规则 110 · 六胞环', 'Rule 110 · Six-cell ring') : L('Feistel · 两步对合', 'Feistel · Two-step involution');
  $('stageSummary').textContent = L(used + ' 个可达 · ' + graph.eden.length + ' 个伊甸态', used + ' reachable · ' + graph.eden.length + ' Eden states');
  const basin = (key, color) => {
    const { members } = graph.basins.find(b => b.cycle[0] === key);
    const name = '[' + key + '] · ' + members.length;
    return [color, name + ' 态', name + ' states'];
  };
  legend(isRule110
    ? [basin(7, 'cy'), basin(0, 'ik'), basin(11, 'blue'), ['mg', '无前驱', 'No predecessor']]
    : [['cy', pairs.length + ' 对', pairs.length + ' pairs'], ['ik', fixedPoints.length + ' 个不动点', fixedPoints.length + ' fixed points']]);
  const now = document.createElement('b');
  now.textContent = current;
  const prefix = path.length > 5 ? [universe, '…', ...path.slice(-4, -1)] : path.slice(0, -1);
  $('orbit').replaceChildren(...prefix.map(id => id + ' → '), now);
  $('universe').value = String(universe);
  $('edenRoots').hidden = !isRule110;
  for (const button of $('edenRoots').children) button.setAttribute('aria-pressed', String(Number(button.dataset.universe) === universe));
  const entries = [
    row('eden', ['没有前驱的状态', 'States without a predecessor'], graph.eden.length),
    row('current', ['当前六格', 'Current six cells'], bin(current, 6) + '₂'),
    row('next', ['当前态的后继', 'Successor of current state'], graph.next[current]),
    row('predecessors', ['当前态的前驱', 'Predecessors of current state'], graph.predecessors[current].join(', ') || L('无', 'None')),
    row('reachable-count', ['可达态', 'Reachable states'], used + ' / ' + graph.next.length),
    row('period', ['最终周期', 'Eventual period'], graph.basins.find(b => b.cycle[0] === graph.cycleOf[universe]).cycle.length),
  ];
  const hidden = [row('path', ['宇宙路径', 'Universe path'], path.join(' → ') + ' · ' + bin(current, 6) + '₂'),
    row('reachable', ['可达位图', 'Reachable bitmap'], hex(graph.reachable))];
  if (isRule110) {
    hidden.push(row('eden-list', ['无前驱的宇宙', 'Universes without predecessors'], graph.eden.join(', ')));
    hidden.push(row('packed', ['OQR-0 单次求值与标量一致', 'One OQR-0 pass, scalar matches'], scalarMatches + ' / ' + graph.next.length));
    for (const { cycle, members } of graph.basins) {
      hidden.push(row('basin-' + cycle[0], [members.length + ' 个状态的吸引盆', 'Basin of ' + members.length + ' states'],
        cycle.length === 1 ? cycle[0] + ' ↻' : cycle.concat(cycle[0]).join(' → ')));
    }
  } else {
    hidden.push(row('involution', ['两步回到基位板', 'Two steps return to basis64'], reversible ? L('完全一致', 'Exact match') : L('存在差异', 'Mismatch')));
  }
  exactRows(hidden);
  return entries;
}

function renderMatrix() {
  $('stageTitle').textContent = L('四种自动机范式', 'Four automata paradigms');
  $('stageSummary').textContent = L('同一行比较同一性质', 'Each row compares one property');
  $('legend').replaceChildren();
  const [i, j] = selectedCell;
  const detail = matrixRows[i].cells[j];
  $('matrixDetail').textContent = L(detail[0], detail[1]) + ' · ' + L(detail[2], detail[3]);
  for (const button of $('matrixTable').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.cell === selectedCell.join(',')));
  }
  return [row('dimension', ['比较维度', 'Dimension'], L(...matrixRows[i].name)),
    ...matrixRows[i].cells.map((cell, column) => row('paradigm-' + column, paradigms[column], L(cell[0], cell[1])))];
}

function buildMatrix() {
  const table = $('matrixTable');
  table.replaceChildren();
  const header = table.createTHead().insertRow();
  const heading = (row, scope, text) => {
    const th = document.createElement('th');
    th.scope = scope;
    th.textContent = text;
    row.append(th);
    return th;
  };
  heading(header, 'col', L('维度', 'Dimension'));
  columns.forEach((name, i) => { heading(header, 'col', L(...name)).title = L(...paradigms[i]); });
  const body = table.createTBody();
  matrixRows.forEach(({ name, cells }, i) => {
    const line = body.insertRow();
    const axis = [['原胞', 'Cell'], ['传播', 'Spread'], ['规则', 'Rule'], ['静止', 'Rest'], ['验证', 'Check']][i];
    heading(line, 'row', L(...axis)).title = L(...name);
    cells.forEach(([zh, en], j) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.cell = [i, j].join(',');
      button.title = L(zh, en);
      button.setAttribute('aria-label', [L(...name), L(...paradigms[j]), L(zh, en)].join(' · '));
      line.insertCell().append(button);
    });
  });
}
$('matrixTable').addEventListener('click', event => {
  const button = event.target.closest('[data-cell]');
  if (!button) return;
  selectedCell = button.dataset.cell.split(',').map(Number);
  paint();
});

function drawMatrix() {
  const cv = $('cv'), box = cv.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const g = kit.plot(cv, { x: [0, box.width], y: [box.height, 0], pad: [0, 0, 0, 0] });
  for (const button of $('matrixTable').querySelectorAll('button')) {
    const [i, j] = button.dataset.cell.split(',').map(Number);
    const rect = button.getBoundingClientRect();
    const caption = rect.height >= 63 && rect.width >= 118;
    const cx = rect.left - box.left + rect.width / 2;
    const cy = rect.top - box.top + rect.height / 2 - (caption ? 9 : 0);
    const u = Math.min(rect.width / 9, (rect.height - (caption ? 20 : 0)) / 5, 15);
    const color = button.getAttribute('aria-pressed') === 'true' ? P.amber : j === 3 ? P.magenta : P.cyan;
    const pt = ([x, y]) => [cx + x * u, cy + y * u];
    const line = (points, c = color) => g.line(points.map(pt), c, { width: 1.5 });
    const arrow = (a, b) => g.arrow(pt(a), pt(b), { color, width: 1.5, headSize: 6 });
    const dot = (x, y, hollow = false) => g.dot(...pt([x, y]), color, u * 0.32, { ring: hollow });
    const tile = (x, y, r, filled = false) => g.rect(...pt([x-r, y-r]), ...pt([x+r, y+r]), color,
      { stroke: color, alpha: filled ? 0.85 : 0.09 });
    if (i === 0) {
      if (!j) range(6).forEach(k => tile(k - 2.5, 0, 0.46, k % 2));
      if (j === 1) for (const x of [-1.6, 1.6]) {
        tile(x, 0, 1.3);
        for (const [dx, dy] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) dot(x + dx * 0.55, dy * 0.55);
      }
      if (j === 2) for (const p of [[-2, -1], [-1.6, 1.2], [2, -0.5], [0.6, 1.5]]) {
        line([[0, 0], p]); dot(...p); dot(0, 0);
      }
      if (j === 3) {
        const corners = cubeCorners.map(([x, y, z]) => [x * 1.18 + y * 0.72, y * 0.53 - z]);
        cubeEdges.forEach(([a, b]) => line([corners[a], corners[b]]));
        corners.forEach(p => dot(...p));
      }
    } else if (i === 1) {
      for (const sign of [-1, 1]) line([[0, -1.5], [sign * 3, 1.5]]);
      for (let k = 0; k <= 4; k++) {
        if (j === 1 && k % 2) continue;
        if (j === 3 && k !== 4 && k !== 0) continue;
        const y = k * 0.75 - 1.5;
        const x = k * 0.75;
        line([[-x, y], [x, y + (j === 2 && k % 2 ? 0.6 : 0)]], P.dim);
        dot(-x, y);
      }
      if (j === 3) arrow([0, -1], [0, 1.6]);
    } else if (i === 2) {
      const labels = ['f(x)', 'f ↔ f⁻¹', 'A ⇄ B', '3 → B → 7'];
      g.text(cx, cy, labels[j], color, { size: Math.min(16, rect.width / (j === 3 ? 6.4 : 5)), align: 'center' });
    } else if (i === 3) {
      line([[-3.5, 1.1], [3.5, 1.1]], P.dim);
      const events = [[0,1,2,3,4,5,6], [0,2,4,6], [0,1,4,6], [0,1,2]][j];
      for (const k of events) line([[k-3.35, 1], [k-3.35, -1], [k-2.8, -1], [k-2.8, 1]]);
      if (j === 3) line([[-0.8, 1], [3.5, 1]]);
    } else if (j === 3) {
      for (const k of range(64)) g.dot(...pt([(k % 8 - 3.5) * 0.78, (Math.floor(k / 8) - 3.5) * 0.46]), color, u * 0.15);
    } else if (j === 1) {
      dot(-2, 0); dot(2, 0);
      arrow([-1.8, -0.42], [1.8, -0.42]);
      arrow([1.8, 0.42], [-1.8, 0.42]);
    } else {
      for (const s of [-1, 1]) {
        const p = [s * 2, -1], q = [0, 1.25];
        dot(...p); dot(...q);
        if (!j) arrow(p, q);
        else arrow(q, p);
      }
    }
    if (caption) {
      const words = [
        [['格点', 'Line'], ['分块', 'Blocks'], ['邻接', 'Neighbors'], ['八分体', 'Octants']],
        [['逐格', 'Fine'], ['逐块', 'Block'], ['就绪', 'Ready'], ['四拍一步', '4 to 1']],
        [['固定', 'Fixed'], ['可逆', 'Invertible'], ['握手', 'Handshake'], ['改写', 'Rewrite']],
        [['同步', 'Every tick'], ['交替', 'Alternate'], ['局部', 'Local'], ['休眠', 'Sleep']],
        [['汇合', 'Merge'], ['双射', 'Bijection'], ['调度', 'Schedules'], ['64 路', '64 lanes']],
      ];
      g.text(cx, rect.bottom - box.top - 12, L(...words[i][j]), P.ink, { align: 'center', size: 12, face: 'body' });
    }
  }
}

const stripCanvas = $('stripCanvas');
const tape = () => orbit(activeGraph(), universe, presets[preset].max);
function drawStrip() {
  if (!stripCanvas.clientWidth || !stripCanvas.clientHeight) return;
  const graph = graphPreset(), flat = preset === FLAT;
  const max = presets[preset].max;
  const g = kit.plot(stripCanvas, { x: [-0.5, max + 0.5], y: [0, 6], pad: [45, 12, 5, 17] });
  const small = g.W < 500;
  const tickLabel = (t, text) => g.text(t, 0, text, t === tick ? P.amber : P.dim, { align: 'center', dy: 11 });
  const label = (y, text, color) => g.text(-0.5, y, text, color, { align: 'right', dx: -6, size: 11 });
  for (let t = 0; t <= max; t++) {
    if (t === tick || !small || t % 2 === 0) tickLabel(t, String(t));
  }
  if (graph) {
    const states = tape();
    $('stripTitle').textContent = L('六格的演化 · 时间 →', 'Six cells through time →');
    $('stripValue').textContent = 't ' + tick + ' · ' + bin(states[tick], 6) + '₂';
    label(5.5, L('位 5', 'Bit 5'), P.dim);
    label(0.5, L('位 0', 'Bit 0'), P.dim);
    states.forEach((id, t) => {
      for (const bit of range(6)) {
        const on = id & (1 << bit);
        g.rect(t - 0.47, bit + 0.06, t + 0.47, bit + 0.94,
          on ? t === tick ? P.amber : P.cyan : P.dim, { alpha: on ? 0.92 : 0.16 });
      }
    });
    g.rect(tick - 0.5, 0, tick + 0.5, 6, P.amber, { stroke: P.amber, alpha: 0.05, width: 1.5 });
    return;
  }
  $('stripTitle').textContent = flat ? L('累计更新次数', 'Cumulative updates') : L('点亮的格数', 'Lit cells');
  const series = flat ? [range(13).map(i => i * 8), range(13).map(i => Math.floor(i / 4))]
    : ['fixed', 'word'].map(key => pinhole.map(f => countBits(f[key])));
  $('stripValue').textContent = 't ' + tick + ' · ' + series.map(seq => seq[tick]).join(' / ');
  g.vline(tick, P.amber, { width: 1.3, alpha: 0.9 });
  series.forEach((seq, i) => {
    const color = i ? P.magenta : P.cyan;
    const y = v => flat ? 4 - i * 3.9 + 1.95 * v / seq.at(-1) : 5.8 * v / 64;
    const vertices = [[0, y(seq[0])]];
    seq.slice(1).forEach((v, k) => vertices.push([k + 1, y(seq[k])], [k + 1, y(v)]));
    label(flat ? 4.8 - i * 3.5 : i ? 4.7 : 0.55,
      flat ? i ? L('宏步', 'Macro') : L('瓦片', 'Tile') : i ? '0x7' : '0x3', color);
    g.line(vertices, color, { width: 2.1, alpha: 0.55 });
    g.line(vertices.slice(0, tick * 2 + 1), color, { width: 2.4 });
    g.dot(tick, y(seq[tick]), color, 3.6);
    const marks = flat ? [4, 8, 12] : i ? [4, 5, 8, 10] : [0];
    marks.forEach(t => g.text(t, y(seq[t]), String(seq[t]), color,
      { align: 'right', dx: -5, dy: flat ? (i ? -7 : 13) : -8, size: 10 }));
  });
}

stripCanvas.addEventListener('click', event => {
  const box = stripCanvas.getBoundingClientRect();
  const t = (event.clientX - box.left - 45) / (box.width - 57);
  clock.pause();
  clock.set(clamp(Math.floor(t * (clock.max + 1)), 0, clock.max));
});

const space = $('space');
if (TRV.figure) $('trace').prepend(document.querySelector('label[for="universe"]'), $('universe'));
if (TRV.still) stage.classList.add('still');
const camera = { canvas: $('cv'), onChange: () => paint() };
let lastPanel;
const paint = kit.painter(() => {
  const matrix = preset === MATRIX;
  const paired = preset === FLAT || preset === PINHOLE;
  const panel = [preset, tick, macroSeed, universe, ...selectedCell, document.documentElement.lang].join('/');
  if (panel !== lastPanel) {
    lastPanel = panel;
    stage.dataset.scene = paired ? 'paired' : matrix ? 'matrix' : 'graph';
    $('ctlPanel').hidden = preset !== FLAT && !graphPreset();
    $('macroControls').hidden = preset !== FLAT;
    $('graphControls').hidden = !graphPreset();
    $('trace').hidden = !graphPreset();
    $('lanes').hidden = !paired;
    $('matrix').hidden = !matrix;
    $('resetView').hidden = matrix;
    $('numbers').hidden = matrix;
    $('strip').hidden = matrix;
    if (matrix) $('exact').replaceChildren();
    const rows = preset === FLAT ? renderFlat() : preset === PINHOLE ? renderPinhole() : matrix ? renderMatrix() : renderGraph();
    $('readouts').replaceChildren(...rows);
  }
  TRV.hudFit();
  const header = Math.max(...[...stage.querySelectorAll('.hud-tl, .hud-tr')].map(el => el.offsetTop + el.offsetHeight));
  stage.style.setProperty('--header', (TRV.thumbMode ? 0 : header + 6) + 'px');
  solid.active(!matrix);
  if (matrix) return drawMatrix();
  drawStrip();
  const w = space.clientWidth, h = space.clientHeight;
  camera.radius = paired ? Math.min(w / 3.17, h / 1.74) / Math.min(w, h) : 0.5;
  solid.begin();
  if (preset === FLAT) drawFlat();
  else if (preset === PINHOLE) drawPinhole();
  else drawGraph();
  solid.end();
}, [stage, space, $('stripCanvas')]);

const solid = kit.solid(space, camera);

// Defer selection until release so dragging from a node still orbits the camera.
let tap;
space.addEventListener('pointerdown', event => {
  tap = graphPreset() && event.isPrimary && event.button === 0 ? event : null;
});
space.addEventListener('pointermove', event => {
  if (tap && Math.hypot(event.clientX - tap.clientX, event.clientY - tap.clientY) > 6) tap = null;
});
space.addEventListener('pointercancel', () => { tap = null; });
space.addEventListener('pointerup', event => {
  if (!tap || tap.pointerId !== event.pointerId || !graphPreset()) return;
  tap = null;
  const rect = space.getBoundingClientRect();
  const x = event.clientX - rect.left, y = event.clientY - rect.top;
  const pick = (u, v) => {
    const hit = solid.hitAt(u, v);
    return hit?.id === 'universes' ? Math.floor(hit.face / nodeFaces.length) : -1;
  };
  let id = pick(x, y);
  if (id < 0) {
    let nearest = event.pointerType === 'touch' ? 16 : 9;
    nodes.forEach((node, i) => {
      const [u, v] = solid.p(node);
      const distance = Math.hypot(u - x, v - y);
      if (distance < nearest && pick(u, v) === i) {
        nearest = distance;
        id = i;
      }
    });
  }
  if (id >= 0) selectUniverse(id);
});
const clock = kit.clock({
  range: $('tick'), label: $('time'), play: $('play'), max: 12, rate: 2, step: 1, rangeStep: 1,
  format: (t, max) => preset === MATRIX ? '4 × 5' : Math.floor(t) + ' / ' + max,
  onChange(t) {
    const frame = Math.floor(t);
    if (frame !== tick) {
      tick = frame;
      refreshTick();
    }
  },
});

const rules = kit.chips($('graphRules'), 'rule', value => {
  const from = universe;
  cards.pick(value === '110' ? RULE110 : FEISTEL);
  selectUniverse(from);
});

function resetView() {
  const [yaw, pitch] = graphPreset() ? [0, 0.18] : preset === PINHOLE ? [-0.64, 0.38] : [-0.47, 0.53];
  solid.view([yaw, pitch], 0);
  Object.assign(solid.cam, { yaw, pitch, zoom: 1 });
}

stage.addEventListener('keydown', event => {
  if (event.target !== stage || preset === MATRIX || event.ctrlKey || event.altKey || event.metaKey) return;
  const { yaw, pitch, zoom } = solid.cam;
  const dx = Number(event.key === 'ArrowLeft') - Number(event.key === 'ArrowRight');
  const dy = Number(event.key === 'ArrowUp') - Number(event.key === 'ArrowDown');
  if (event.shiftKey && (dx || dy)) solid.view([yaw + dx * 0.16, clamp(pitch + dy * 0.16, -1.5, 1.5), zoom], 0);
  else if (dy && graphPreset()) selectUniverse((universe + dy + 64) % 64);
  else if (event.key.toLowerCase() === 'r') resetView();
  else if (['+', '=', '-'].includes(event.key)) solid.view([yaw, pitch, clamp(zoom * (event.key === '-' ? 1 / 1.12 : 1.12), 0.6, 2.6)], 0);
  else return;
  event.preventDefault();
});

const cards = kit.cards($('presets'), {
  notes, presets, noteEl: $('presetNote'), tour: $('tour'),
  onPick(id) {
    clock.pause();
    const wasGraph = graphPreset();
    const switching = wasGraph && id !== preset && (id === RULE110 || id === FEISTEL);
    morph?.cancel();
    pulse?.cancel();
    flash = 0;
    preset = id;
    const to = Number(id === FEISTEL);
    const from = wasGraph ? blend : 0;
    if (!TRV.still && (switching || (to && !wasGraph))) {
      blend = from;
      morph = kit.tween(950, t => { blend = from + (to - from) * t; solid.refresh(); });
    } else blend = to;
    const spec = presets[id];
    if (id === FLAT) {
      macroSeed = spec.seed;
      voxels = voxelTrace(macroSeed);
    }
    if (graphPreset()) {
      if (!switching) universe = spec.universe;
      rules.set(id === RULE110 ? '110' : 'feistel', true);
    }
    if (id === MATRIX) selectedCell = [0, 3];
    for (const name of ['back', 'play', 'forward', 'tick']) $(name).disabled = spec.max === 0 || TRV.still;
    clock.setMax(spec.max || 1, true);
    clock.rate = graphPreset() ? 0.8 : 2;
    tick = cards.still(id);
    clock.set(tick, true);
    if (!switching) resetView();
    solid.refresh();
  },
});

function selectUniverse(value) {
  universe = value;
  clock.pause();
  tick = 0;
  clock.setMax(presets[preset].max, true);
  clock.set(0, true);
  solid.refresh();
}

function selectMacro(value) {
  macroSeed = value;
  voxels = voxelTrace(macroSeed);
  clock.pause();
  tick = 4;
  clock.set(tick, true);
  solid.refresh();
}

for (const i of range(256)) $('macroSeed').add(new Option(hex(i, 2) + ' · ' + bin(i, 8), i));
for (const i of range(64)) $('universe').add(new Option(i + ' · ' + bin(i, 6) + '₂', i));
for (const bit of range(8).reverse()) {
  const button = document.createElement('button');
  button.className = 'chip';
  button.type = 'button';
  button.dataset.bit = bit;
  button.textContent = bit;
  $('macroBits').append(button);
}
$('macroSeed').addEventListener('change', event => selectMacro(Number(event.target.value)));
$('macroBits').addEventListener('click', event => {
  const button = event.target.closest('[data-bit]');
  if (button) selectMacro(macroSeed ^ (1 << Number(button.dataset.bit)));
});
$('universe').addEventListener('change', event => selectUniverse(Number(event.target.value)));
$('edenRoots').addEventListener('click', event => {
  const button = event.target.closest('[data-universe]');
  if (button) selectUniverse(Number(button.dataset.universe));
});
$('back').addEventListener('click', () => clock.stepBy(-1));
$('forward').addEventListener('click', () => clock.stepBy(1));
$('resetView').addEventListener('click', resetView);
document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });

const drawer = $('drawer');
let axiomMeasurement;
async function showAxiomProvenance() {
  const scope = $('axiomScope');
  scope.setAttribute('aria-busy', 'true');
  try {
    const response = await fetch('../assets/trureturing.json');
    if (!response.ok) return;
    const lock = await response.json();
    if (lock?.schema !== 'trureturing-books.lock.v1' || (lock.mode ?? 'frozen-state') !== 'frozen-state'
        || !/^[0-9a-f]{40}$/.test(lock.commit)) return;
    const links = [...scope.querySelectorAll('a[data-lean-gid]')];
    const pinnedSource = 'https://github.com/' + lock.repo + '/blob/' + lock.commit + '/';
    const measured = links.every(link => {
      const declaration = lock.declarations?.[link.dataset.leanGid];
      return link.href.startsWith(pinnedSource) && declaration?.kind === 'theorem'
        && Array.isArray(declaration.axioms) && declaration.axioms.length === 0;
    });
    if (links.length !== 8 || !measured) return;
    $('axiomProvenance').querySelector('code').textContent = lock.commit;
    $('axiomProvenance').hidden = false;
    for (const badge of scope.querySelectorAll('.axiom-badge')) badge.hidden = false;
  } catch {
    // Keep the theorem links usable when the measurement is unavailable.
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
kit.keys({ e: () => { if (!TRV.figure && !TRV.still) theory.open(); } });

buildMatrix();
TRV.onLang(buildMatrix);
cards.pick(cards.initial(FLAT));

window.TRV_THUMB = async () => {
  cards.pick(FLAT);
  await kit.ready();
  kit.flush();
  await kit.ready();
  kit.flush();
};

window.FRACTAL_CA_DEBUG = Object.freeze({
  get state() {
    return {
      preset, tick, macroSeed, universe, playing: clock.playing,
      blend, trajectory: graphPreset() ? trajectory(activeGraph(), universe) : [],
      geo: graphPreset() ? nodes.map(solid.p) : [],
    };
  },
  get flat() { return structuredClone(voxels); },
  get commutations() { return structuredClone(commutations); },
  get pinhole() { return structuredClone(pinhole); },
  get rule110() { return structuredClone(rule110); },
  get feistel() { return structuredClone(feistel); },
  get basis64() { return [...basis64]; },
});
