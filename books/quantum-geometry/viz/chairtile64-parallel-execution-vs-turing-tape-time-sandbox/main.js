const FREE = 'tape-pseudo-time-vs-u64-swar-lightcone';
const WALLS = 'six-wall-antibleed-384-stencil';
const MAZE = 'bit21-cutvertex-pinhole-maze-11vs704';
const THROAT = 'bit42-window-shift-pext-pdep-throat';
const HALT = 'xor-fixedpoint-halt-and-active-wavefront';

const SIDE = 4;
const CELLS = SIDE ** 3;
const indices = Array.from({ length: CELLS }, (_, i) => i);
const bit = (i) => 1n << BigInt(i);
const FULL = bit(CELLS) - 1n;
const SEED = bit(0);
const pack = (x, y, z) => x + SIDE * y + SIDE ** 2 * z;
const coords = indices.map((i) => [i & 3, (i >> 2) & 3, i >> 4]);
const inner = pack(1, 1, 1);
const socket = pack(2, 2, 2);
const culDeSac = pack(3, 2, 0);
const directions = [
  { name: '+X', axis: 0, delta: 1, shift: 1n, mask: 0x7777777777777777n },
  { name: '−X', axis: 0, delta: -1, shift: -1n, mask: 0xEEEEEEEEEEEEEEEEn },
  { name: '+Y', axis: 1, delta: 1, shift: 4n, mask: 0x0FFF0FFF0FFF0FFFn },
  { name: '−Y', axis: 1, delta: -1, shift: -4n, mask: 0xFFF0FFF0FFF0FFF0n },
  { name: '+Z', axis: 2, delta: 1, shift: 16n, mask: 0x0000FFFFFFFFFFFFn },
  { name: '−Z', axis: 2, delta: -1, shift: -16n, mask: FULL }
];
const shift = (word, distance) => distance < 0n ? word >> -distance : word << distance;
const has = (word, i) => (word & bit(i)) !== 0n;
const hex = (word, digits = 16) => '0x' + word.toString(16).toUpperCase().padStart(digits, '0');
const byte = (word) => hex(word, 2);
function count(word) {
  let size = 0;
  for (; word; word &= word - 1n) size++;
  return size;
}

function stencil(word, obstacles = 0n) {
  let next = word;
  for (const wall of directions) next |= shift(word & wall.mask, wall.shift);
  return next & (FULL ^ obstacles);
}

function neighbor(i, { axis, delta }) {
  const target = coords[i].slice();
  target[axis] += delta;
  return target[axis] >= 0 && target[axis] < SIDE ? pack(...target) : -1;
}
const neighbors = indices.map((i) => directions.map((wall) => neighbor(i, wall)).filter((j) => j >= 0));
const tapeOrder = indices.map((i) => (13 * i + 7) % CELLS);

function parallelTrace(obstacles, seed = SEED) {
  const initial = seed & (FULL ^ obstacles);
  const words = [initial];
  const arrivals = indices.map((i) => has(initial, i) ? 0 : -1);
  for (;;) {
    const curr = words.at(-1);
    const next = stencil(curr, obstacles);
    const changed = next ^ curr;
    if (changed === 0n) return { words, arrivals, ticks: words.length - 1, final: curr, haltXor: changed };
    for (const i of indices) if (has(changed, i)) arrivals[i] = words.length;
    words.push(next);
  }
}

function tapeTrace(obstacles) {
  const words = [SEED];
  const sweeps = [SEED];
  for (;;) {
    const curr = sweeps.at(-1);
    let next = curr;
    let dirtyReads = 0;
    for (const i of tapeOrder) {
      const lit = !has(obstacles, i) && (has(curr, i) || neighbors[i].some((j) => has(curr, j)));
      if (lit) next |= bit(i);
      dirtyReads += Number(lit !== has(curr, i));
      words.push(next);
    }
    if (dirtyReads === 0) return { words, sweeps, steps: words.length - 1 - CELLS, haltReads: CELLS };
    sweeps.push(next);
  }
}

function race(obstacles) {
  const parallel = parallelTrace(obstacles);
  const tape = tapeTrace(obstacles);
  const sweepAgreement = parallel.words.length === tape.sweeps.length &&
    parallel.words.every((word, i) => word === tape.sweeps[i]);
  return { obstacles, parallel, tape, obstacleCount: count(obstacles), voxels: count(parallel.final), sweepAgreement };
}
const openObstacles = 0x0000000F0FD000F0n;
const free = race(0n);
const maze = { open: race(openObstacles), closed: race(openObstacles | bit(inner)) };

function auditWalls() {
  let probes = 0;
  let accepted = 0;
  let mismatches = 0;
  let unmaskedWraps = 0;
  const walls = directions.map((wall) => {
    const unmasked = wall.mask === FULL;
    for (const i of indices) {
      probes++;
      const j = neighbor(i, wall);
      const expected = j < 0 ? 0n : bit(j);
      const shifted = shift(bit(i), wall.shift) & FULL;
      const actual = shift(bit(i) & wall.mask, wall.shift) & FULL;
      if (actual !== 0n) accepted++;
      if (actual !== expected) mismatches++;
      if (unmasked && expected === 0n && shifted !== 0n) unmaskedWraps++;
    }
    return { ...wall, count: unmasked ? count(FULL >> -wall.shift) : count(wall.mask), unmasked };
  });
  return { walls, probes, accepted, rejected: probes - accepted, mismatches, unmaskedWraps };
}

function rippleAddOne(word) {
  const words = [word];
  const carries = [1];
  const wraps = [];
  for (const i of indices) {
    const sum = Number(has(word, i)) + carries.at(-1);
    words.push(sum % 2 ? words.at(-1) | bit(i) : words.at(-1) & (FULL ^ bit(i)));
    carries.push(sum >> 1);
    if (sum > 1 && i + 1 < CELLS && neighbor(i, directions[0]) !== i + 1) wraps.push(i);
  }
  return { words, carries, wraps, stages: carries.slice(0, CELLS).filter(Boolean).length };
}
const walls = auditWalls();
const add = rippleAddOne(FULL);

const offsets = coords.filter((point) => point.every((x) => x < 2)).map((point) => pack(...point));
const windowBits = offsets.map((offset) => socket + offset);
const octantMask = offsets.reduce((word, i) => word | bit(i), 0n);
const windowMask = windowBits.reduce((word, i) => word | bit(i), 0n);
const bodyMask = FULL ^ windowMask;
const octants = offsets.map((offset) => octantMask << BigInt(2 * offset));

function pextWindow8(word) {
  return windowBits.reduce((value, i, k) => has(word, i) ? value | bit(k) : value, 0n);
}
function pdepWindow8(value) {
  return windowBits.reduce((word, i, k) => has(value, k) ? word | bit(i) : word, 0n);
}
function inflateWindowToChild64(value) {
  return octants.reduce((word, octant, k) => has(value, k) ? word | octant : word, 0n);
}
function reduceChildToWindow8(word) {
  return octants.reduce((value, octant, k) => word & octant ? value | bit(k) : value, 0n);
}

function runThroat() {
  const trapTick = free.parallel.words.findIndex((word) => pextWindow8(word) !== 0n);
  const parent = free.parallel.words[trapTick];
  const beforeTrap = pextWindow8(free.parallel.words[trapTick - 1]);
  const extracted = pextWindow8(parent);
  const childSeed = inflateWindowToChild64(extracted);
  const blockedOctant = 3;
  const obstacles = octants[blockedOctant];
  const child = parallelTrace(obstacles, childSeed);
  const childTicks = 3;
  const childFinal = child.words[childTicks];
  const reduced = reduceChildToWindow8(childFinal);
  const deposited = pdepWindow8(reduced);
  const merged = (parent & bodyMask) | deposited;
  const domain = 1 << windowBits.length;
  let roundTrips = 0;
  for (let i = 0n; i < domain; i++) {
    const word = pdepWindow8(i);
    if (pextWindow8(word) === i && pdepWindow8(pextWindow8(word)) === word) roundTrips++;
  }
  return {
    trapTick, beforeTrap, extracted, childSeed, childTicks, blockedOctant, obstacles, child, childFinal,
    reduced, deposited, merged, parent, roundTrips, domain, windowBits, windowMask, bodyMask, octantMask,
    shifted: octantMask << BigInt(socket), unchangedBody: count(bodyMask), bodyDelta: (parent ^ merged) & bodyMask,
    writtenWindow: pextWindow8(merged), childObstacleHits: childFinal & obstacles
  };
}
const throat = runThroat();

const tileOrigins = [[0, 0], [1, 0], [0, 1], [1, 1]];
const toTileMask = (words) => words.reduce((mask, word, i) => word === 0n ? mask : mask | bit(i), 0n);

/** Schedule tiles with a local change or an inbound 4 × 4 face halo. Commit the full batch together. */
function runTiles() {
  const ports = tileOrigins.map(([x, y]) => directions.slice(0, 4).flatMap((wall) => {
    const target = [x, y];
    target[wall.axis] += wall.delta;
    const j = tileOrigins.findIndex(([u, v]) => u === target[0] && v === target[1]);
    return j < 0 ? [] : [{ j, boundary: FULL ^ wall.mask, distance: -3n * wall.shift }];
  }));
  let words = [bit(pack(3, 3, 0)), 0n, 0n, 0n];
  let dirty = words.slice();
  const frames = [{ words, dirty, active: toTileMask(dirty), inbound: 0n }];
  for (;;) {
    const incoming = words.map(() => 0n);
    dirty.forEach((word, i) => {
      for (const port of ports[i]) incoming[port.j] |= shift(word & port.boundary, port.distance);
    });
    const inbound = incoming.map((word, i) => word & (FULL ^ words[i]));
    const active = toTileMask(dirty) | toTileMask(inbound);
    if (active === 0n) return [...frames, { words, dirty, active, inbound: 0n }];
    const next = words.map((word, i) => has(active, i) ? stencil(word) | inbound[i] : word);
    dirty = next.map((word, i) => word ^ words[i]);
    words = next;
    frames.push({ words, dirty, active, inbound: toTileMask(inbound) });
  }
}
const tiles = runTiles();
const lanes = { u64: CELLS, avx512: (512 / 64) * CELLS, warp: 32 * CELLS };

export const audit = { free, maze, walls, add, throat, tiles, lanes, tapeOrder, inner, socket, culDeSac };
export const math = { stencil, parallelTrace, tapeTrace, pextWindow8, pdepWindow8, inflateWindowToChild64, reduceChildToWindow8 };

const cardsData = {
  [FREE]: {
    still: 1,
    title: ['自由光锥', 'Free light cone'],
    note: ['两边读同一轮旧值。左边一个读头逐格写，右边整枚位板推进。', 'Both sides read the previous sweep. The tape head writes one cell while the bitboard advances as a field.'],
    phases: [['原点种子', 'Seed at the origin'], ['内极亮起', 'Inner pole fires'], ['窗口亮起', 'Window fires'], ['立方体填满', 'Cube fills']],
    model: ['空间扫描、进位依赖和因果深度是本章分解纸带伪时间的三项。', 'The chapter decomposes tape pseudo-time into spatial scans, carry dependencies and causal depth.'],
    legend: ['青色：已到达的格。琥珀色：当前读头。', 'Cyan · reached cells. Amber · tape head.']
  },
  [WALLS]: {
    still: 1,
    title: ['进位与六面边界', 'Carry ripple and six faces'],
    note: ['左边给全 1 字加一，追踪进位跨过行与层。右边看六面如何挡住错误邻接。', 'Add one to the all-ones word and follow carries across rows and slabs. The six walls stop false neighbors.'],
    phases: [['逐位进位', 'Carry ripple'], ['边界被屏蔽', 'Guarded faces'], ['整场同一拍', 'One field tick']],
    model: ['左侧按串行波纹进位器计数。右侧的一拍是一次同步模板更新。', 'The left side counts stages of a ripple adder. One logical tick on the right means a synchronous stencil update.'],
    legend: ['品红：跨轴进位或被截断的边界探测。', 'Magenta · cross-axis carries or rejected boundary probes.']
  },
  [MAZE]: {
    still: 1,
    title: ['针孔隔板', 'Pinhole diaphragm'],
    note: ['开关 bit 21，观察波前是否越过品红隔板并绕到最深格。', 'Toggle bit 21 and see whether the front crosses the magenta diaphragm and curls into the deepest cell.'],
    phases: [['前室', 'Vestibule'], ['穿过针孔', 'Through the pinhole'], ['抵达窗口', 'At the window'], ['绕过后壁', 'Around the back wall']],
    model: ['两侧使用相同的格点邻接规则。bit 21 是隔板的唯一开口，也是连接前室与后方的割点。', 'Both sides use the same lattice adjacency. Bit 21 is the diaphragm’s only opening and the cut vertex connecting the vestibule to the far side.'],
    legend: ['品红：障碍。青色：已到达的格。', 'Magenta · obstacles. Cyan · reached cells.']
  },
  [THROAT]: {
    still: 1,
    title: ['父子喉道', 'Parent–child throat'],
    note: ['窗口触发后，子位板绕开受阻八分体，再把占据状态写回父位板。', 'After the window fires, the child skirts the blocked octant and writes its occupancy summary back.'],
    phases: [['父板推进', 'Parent advances'], ['提取并播种', 'Extract and seed'], ['子板三拍', 'Three child ticks'], ['压缩并写回', 'Reduce and deposit']],
    model: ['父子位板通过喉道交换 8 位八分体摘要。同尺度邻块沿共享面交换 16 位。硬件延迟有待测量。', 'Parent and child bitboards exchange an 8-bit octant summary through the throat. Same-scale neighbors exchange 16 bits across a shared face. Hardware latency needs measurement.'],
    legend: ['紫色：窗口与八分体。品红：子板障碍。', 'Violet · window and octants. Magenta · child obstacle.']
  },
  [HALT]: {
    still: 1,
    title: ['异或停机与跨块波前', 'XOR halt and tile wavefront'],
    note: ['左侧比较一次异或和逐格扫描。右侧追踪本地变化与输入面如何唤醒邻块。', 'Compare one XOR with a cell-by-cell scan. Follow local changes and incoming faces as they wake adjacent tiles.'],
    phases: [['最后一拍的差异', 'Last changing tick'], ['扫描固定点', 'Scan the fixed point'], ['队列清空', 'Queue drains']],
    model: ['障碍与外部输入固定时，异或余项为零表示单块稳定。跨块调度还要跟踪面输入。', 'With fixed obstacles and external inputs, a zero XOR remainder means a single tile is stable. Multi-tile scheduling also tracks incoming face updates.'],
    legend: ['琥珀色：当前扫描格。青色：活跃块。', 'Amber · scan position. Cyan · active tiles.']
  }
};
const presets = Object.keys(cardsData);
const openNote = [
  '跨寄存器的 DRAM 带宽墙、面交换延迟与 3D-PIM 实现仍待实测。',
  'DRAM throughput, face exchange latency and 3D-PIM designs remain open beyond register-resident execution.'
];

const boxCorners = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
const boxFaces = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
function addBox(mesh, center, size) {
  const offset = mesh.vertices.length;
  mesh.vertices.push(...boxCorners.map((point) => point.map((v, i) => center[i] + (v - 0.5) * size)));
  mesh.faces.push(...boxFaces.map((face) => face.map((i) => offset + i)));
}

function makeView(preset, progress, pinhole, L) {
  switch (preset) {
    case FREE:
    case MAZE: {
      const current = preset === FREE ? free : maze[pinhole ? 'open' : 'closed'];
      const { parallel, tape, obstacles, voxels, obstacleCount } = current;
      const step = Math.floor(progress * tape.steps);
      const tick = Math.ceil(step / CELLS);
      const head = tapeOrder[Math.max(0, step - 1) % CELLS];
      const word = parallel.words[tick];
      const phase = tick < parallel.arrivals[inner] || parallel.arrivals[inner] < 0 ? 0 :
        tick < parallel.arrivals[socket] ? 1 : tick < parallel.ticks ? 2 : 3;
      const hits = [inner, socket, preset === FREE ? CELLS - 1 : culDeSac];
      const milestones = hits.map((i) => 'bit ' + i + ' → ' + (parallel.arrivals[i] < 0 ?
        L('未到达', 'unreached') : L('第 ', 'tick ') + parallel.arrivals[i] + L(' 拍', ''))).join('\n');
      const rightCaption = [L('并行', 'Field'), tick + '/' + parallel.ticks];
      const headline = preset === FREE ? 'T_tape ∼ V_space × C_carry × D_causal' :
        voxels + L(' 个可达格', ' reachable');
      const rows = [
        [L('推进成本：并行拍 / 纸带步', 'Advancement: field ticks / tape steps'), parallel.ticks + ' / ' + tape.steps],
        [L('地址与当前读头', 'Address map and current head'), 'π(i) = (13i + 7) mod ' + CELLS + '\nbit ' + head + ' = (' + coords[head].join(', ') + ')'],
        [L('波前到达时间', 'Wavefront arrivals'), milestones],
        [L('最终位板与占据格', 'Final word and occupancy'), hex(parallel.final) + ' · ' + voxels + '/' + CELLS],
        [L('固定点确认成本', 'Fixed-point confirmation'), L('异或余项 ', 'XOR remainder ') + byte(parallel.haltXor) + ' · +1 / +' + tape.haltReads]
      ];
      if (preset === MAZE) rows.push([L('障碍掩码', 'Obstacle mask'), hex(obstacles) + ' · ' + obstacleCount]);
      return {
        headline, phase, sub: step < tape.steps ? L('同步读取上一轮', 'Both read the previous sweep') : L('抵达固定点', 'Fixed point reached'),
        captions: [[L('纸带', 'Tape'), step + '/' + tape.steps], rightCaption],
        boards: [
          { word: tape.words[step], obstacles, head },
          { word, obstacles, landmarks: hits }
        ],
        rows, step, tick, head, word
      };
    }
    case WALLS: {
      const step = Math.floor(progress * add.stages);
      const head = Math.min(step, CELLS - 1);
      const face = Math.min(Math.floor(progress * (directions.length + 1)), directions.length);
      const wall = walls.walls[face];
      const phase = step === add.stages ? 2 : step < CELLS / SIDE ? 0 : 1;
      const boundary = !wall ? 0n : wall.unmasked ? (bit(SIDE ** 2) - 1n) : FULL ^ wall.mask;
      const carries = add.wraps.filter((i) => i < step);
      return {
        headline: walls.probes + L(' 个探测 · 同一拍', ' probes · one tick'),
        phase, sub: wall ? L('检查 ', 'Inspect ') + wall.name : L('六面同步', 'Six directions together'),
        captions: [[L('进位', 'Carry'), step + '/' + add.stages], [L('防墙', 'Walls'), wall?.name ?? '±X ±Y ±Z']],
        boards: [{ word: add.words[step], head, carries }, { word: FULL ^ boundary, obstacles: boundary, wall }],
        step, head,
        rows: [
          [L('候选探测 / 边界截断 / 有向内邻边', 'Candidate probes / blocked at faces / directed in-bounds edges'), walls.probes + ' / ' + walls.rejected + ' / ' + walls.accepted],
          [L('显式面掩码与置位数', 'Explicit face masks and popcounts'), walls.walls.filter(({ unmasked }) => !unmasked).map((d) => d.name + ' ' + hex(d.mask) + ' · ' + d.count).join('\n')],
          [L('无符号右移截断', 'Unsigned right-shift truncation'), '−Z · w >> ' + -directions.at(-1).shift + ' · ' + walls.walls.at(-1).count + L(' 条内邻边', ' in-bounds edges')],
          [L('与坐标邻接不符的探测', 'Probes disagreeing with coordinate adjacency'), walls.mismatches],
          [L('−Z 右移跨界泄漏', '−Z right-shift wraparound'), walls.unmaskedWraps],
          [L('全 1 加一：跨轴进位 / 溢出', 'All ones + 1: cross-axis carries / overflow'), carries.length + '/' + add.wraps.length + ' · ' + add.carries[step]]
        ]
      };
    }
    case THROAT: {
      const frames = throat.trapTick + 1 + throat.childTicks + 1;
      const step = Math.floor(progress * frames);
      const tick = Math.min(step, throat.trapTick);
      const childTick = Math.min(Math.max(0, step - throat.trapTick - 1), throat.childTicks);
      const launched = step > throat.trapTick;
      const written = step === frames;
      const parent = written ? throat.merged : free.parallel.words[tick];
      const child = launched ? throat.child.words[childTick] : 0n;
      const value = pextWindow8(parent);
      const reduced = reduceChildToWindow8(child);
      const phase = step < throat.trapTick ? 0 : !childTick && !written ? 1 : written ? 3 : 2;
      return {
        headline: L('窗口 ', 'Window ') + byte(value) + (launched ? ' · ' + L('子板 ', 'child ') + byte(reduced) : ''),
        sub: L(...cardsData[THROAT].phases[phase]), phase, step, tick, childTick, parent, child, written,
        captions: [[L('父板', 'Parent'), byte(value)], [L('子板', 'Child'), launched ? childTick + '/' + throat.childTicks + ' · ' + byte(reduced) : '—']],
        boards: [{ word: parent, window: throat.windowMask, head: has(parent, socket) ? socket : -1 },
          { word: child, obstacles: throat.obstacles, octants: true, window: throat.childSeed }],
        rows: [
          [L('窗口左移与位号', 'Window shift and slots'), hex(throat.octantMask) + ' << ' + socket + '\n= ' + hex(throat.shifted) + '\n2 × ' + inner + ' = ' + socket + ' · {' + throat.windowBits.join(', ') + '}'],
          [L('PEXT / PDEP 往返', 'PEXT / PDEP round trips'), throat.roundTrips + ' / ' + throat.domain],
          [L('触发拍与窗口字节', 'Trap tick and window byte'), throat.trapTick + ' · ' + byte(throat.beforeTrap) + ' → ' + byte(throat.extracted)],
          [L('子板种子与障碍', 'Child seed and obstacle'), hex(throat.childSeed) + '\n' + hex(throat.obstacles)],
          [L('子板拍数预算与终态', 'Child-round budget and final word'), 'r_child = ' + throat.childTicks + '\n' + hex(throat.childFinal)],
          [L('8 位摘要与父板写回', '8-bit summary and parent writeback'), count(throat.reduced) + '/' + windowBits.length + ' · ' + byte(throat.writtenWindow) + '\n' + hex(throat.deposited)],
          [L('父板本体变化', 'Changed parent body bits'), count(throat.bodyDelta) + '/' + throat.unchangedBody]
        ]
      };
    }
    case HALT: {
      const scan = Math.floor(progress * free.tape.haltReads);
      const tileTick = Math.floor(progress * (tiles.length - 1));
      const frame = tiles[tileTick];
      const diff = scan ? free.parallel.haltXor : free.parallel.final ^ free.parallel.words.at(-2);
      const head = tapeOrder[Math.max(0, scan - 1)];
      return {
        headline: '(next ^ curr) ' + (diff === 0n ? '== 0' : '≠ 0'),
        phase: !scan ? 0 : scan < free.tape.haltReads ? 1 : 2,
        sub: frame.active === 0n ? L('所有块静止', 'All tiles quiescent') : L('活跃块 ', 'Active tiles ') + byte(frame.active),
        captions: [[L('停机扫描', 'Halt scan'), scan + '/' + free.tape.haltReads], [L('活跃块', 'Active tiles'), byte(frame.active)]],
        boards: [{ word: free.parallel.final, head, difference: diff }, { frame }],
        step: scan, scan, tileTick, head, diff,
        rows: [
          [L('固定点确认', 'Fixed-point confirmation'), '1 XOR / ' + free.tape.haltReads + L(' 次逐格读取', ' cell reads')],
          [L('当前异或余项', 'Current XOR remainder'), hex(diff)],
          [L('执行 / 输入面 / 有变化的块', 'Scheduled / inbound / changed tiles'), byte(frame.active) + ' / ' + byte(frame.inbound) + ' / ' + byte(toTileMask(frame.dirty))],
          [L('同步更新宽度', 'Logical update widths'), 'u64 · ' + lanes.u64 + '\nAVX-512 · ' + lanes.avx512 + '\nGPU warp · ' + lanes.warp],
          [L('同尺度面交换位宽', 'Same-scale face exchange width'), SIDE ** 2 + L(' 位', ' bits')]
        ]
      };
    }
  }
}

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const handle = $('stageHandle');
  const scrub = $('scrubHandle');
  const captions = [$('leftCaption'), $('rightCaption')];
  const camera = { yaw: 0.59, pitch: 0.47, zoom: 1 };
  const scene = kit.solid(stage, { canvas: $('cv'), ...camera, wheel: false, onChange: () => paint() });
  const state = { preset: FREE, pinhole: true, lens: 'num', expanded: false };
  const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
  const colors = new Map();
  function color(role, shade = false) {
    const key = shade ? role + '-slab' : role;
    if (colors.has(key)) return colors.get(key);
    const name = role === 'idle' ? '--tr-faint' : role === 'quiet' ? '--tr-dim' : '--tr-' + role;
    let value = TRV.css(name) || TRV.palette[name.slice(5)];
    if (shade) {
      // Give alternating z slabs a distinct tone while preserving the state hue.
      const stageColor = TRV.css('--tr-stage') || TRV.palette.stage;
      const channel = (hex, i) => Number.parseInt(hex.slice(i, i + 2), 16);
      value = 'rgb(' + [1, 3, 5].map((i) => Math.round(channel(value, i) * 0.60 + channel(stageColor, i) * 0.40)).join(', ') + ')';
    }
    colors.set(key, value);
    return value;
  }

  function placePair() {
    const { W, H, cx, cy, unit } = scene;
    const top = stage.querySelector('.hud-tl').getBoundingClientRect().bottom - stage.getBoundingClientRect().top + 2;
    const bottom = H - (H > 260 ? 38 : 10);
    const stack = W < 450 && H > W * 0.85;
    const slotW = stack ? W : W / 2;
    const slotH = stack ? (bottom - top) / 2 : bottom - top;
    // Use the camera-plane axes for screen placement. Voxel positions stay in the world coordinate system.
    const { yaw, pitch } = scene.cam;
    const across = [Math.cos(yaw), -Math.sin(yaw), 0];
    const up = [Math.sin(yaw) * Math.sin(pitch), Math.cos(yaw) * Math.sin(pitch), Math.cos(pitch)];
    return captions.map((caption, i) => {
      const depth = view.boards[i].frame ? 0.5 : 1;
      const span = ([x, y, z]) => Math.abs(x) + Math.abs(y) + depth * Math.abs(z);
      const size = Math.min((slotW - 8) / span(across), (slotH - 11) / span(up)) / (SIDE * unit);
      const x = stack ? W / 2 : (i + 0.5) * slotW;
      const y = stack ? top + i * slotH : top;
      const center = y + (slotH - 12) / 2;
      caption.style.left = x + 'px';
      caption.style.top = y + slotH - 7 + 'px';
      const origin = across.map((a, k) => (a * (x - cx) + up[k] * (cy - center)) / unit);
      return { size, point: (v) => v.map((value, k) => origin[k] + (value - 1.5) * size) };
    });
  }

  function drawBoard(board, { size, point }, cube, prefix) {
    const marker = point(coords[board.head] ?? coords[socket]);
    if (board.frame) {
      for (const [i, [x, y]] of tileOrigins.entries()) {
        const center = [x * 2 + 0.5, y * 2 + 0.5, 1.5];
        const active = has(board.frame.active, i);
        const incoming = has(board.frame.inbound, i);
        const width = active ? 0.46 : 0.43;
        for (const j of indices) {
          const voxel = coords[j].map((v, k) => center[k] + (v - 1.5) * 0.46);
          const role = has(board.frame.dirty[i], j) ? 'cyan' : has(board.frame.words[i], j) ? (active ? 'quiet' : 'violet') : 'idle';
          cube(color(role, coords[j][2] % 2 === 1), point(voxel), size * width * 0.94);
        }
        if (incoming) scene.bead(point([center[0], center[1], 2.64]), { color: color('cyan'), r: size * 0.11 });
      }
      return null;
    }

    for (const i of indices) {
      let role = has(board.word, i) ? 'quiet' : 'idle';
      if (has(board.obstacles ?? 0n, i)) role = 'magenta';
      else if (i === board.head) role = 'amber';
      else if (has(board.window ?? 0n, i)) role = has(board.word, i) ? 'violet' : 'idle';
      else if (has(board.word, i) && !board.wall && !board.carries) role = 'cyan';
      if (has(board.difference ?? 0n, i)) role = 'magenta';
      const position = coords[i].map((value) => board.octants && value >= 2 ? value + 0.08 : value);
      const width = role === 'idle' ? 0.88 : 0.92;
      cube(color(role, coords[i][2] % 2 === 1 && role !== 'amber'), point(position), size * width);
      if (board.landmarks?.includes(i) && has(board.word, i)) {
        const tip = point([position[0], position[1], position[2] + width * 0.5]);
        scene.bead(tip, { color: color('amber'), r: size * 0.13 });
      }
    }
    if (board.carries) {
      for (const from of board.carries) {
        const points = [coords[from], coords[from + 1]].map(([x, y, z]) => point([x, y, z + 0.52]));
        scene.tube(prefix + '-carry-' + from, points, { color: color('magenta'), r: size * 0.036 });
      }
    }
    if (board.wall) {
      const face = [1.5, 1.5, 1.5];
      face[board.wall.axis] = board.wall.delta > 0 ? 3.55 : -0.55;
      const out = face.slice();
      out[board.wall.axis] += board.wall.delta * 0.25;
      scene.arrow(point(face), point(out), { color: color('magenta') });
    }
    return marker;
  }

  let view;
  const paint = kit.painter(() => {
    if (!view) return;
    scene.begin();
    const slots = placePair();
    const meshes = new Map();
    const cube = (fill, point, size) => {
      if (!meshes.has(fill)) meshes.set(fill, { vertices: [], faces: [] });
      addBox(meshes.get(fill), point, size);
    };
    const anchors = view.boards.map((board, i) => drawBoard(board, slots[i], cube, i));
    for (const [fill, mesh] of meshes) scene.poly(fill, mesh, { color: fill, edges: false });
    scene.end();
    const [x, y] = scene.p(anchors[0]);
    scrub.style.left = clamp(x, 16, scene.W - 16) + 'px';
    scrub.style.top = clamp(y, 32, scene.H - 30) + 'px';
  }, [stage]);

  const setText = (el, value) => { if (el.textContent !== String(value)) el.textContent = value; };
  const captionValues = captions.map((caption) => {
    const stat = document.createElement('strong');
    caption.append(document.createTextNode(''), stat);
    return stat;
  });
  function updateView(t) {
    view = makeView(state.preset, t, state.pinhole, L);
    setText($('stageTitle'), view.headline);
    setText($('stageSub'), view.sub);
    view.captions.forEach(([name, value], i) => {
      captions[i].firstChild.data = name + ' · ';
      setText(captionValues[i], value);
    });
    Array.from($('phases').children).forEach((node, i) => node.classList.toggle('current', i === view.phase));
    view.rows.forEach(([name, value], i) => {
      const row = $('readouts').children[i];
      setText(row.firstChild, name);
      setText(row.lastChild, value);
    });
    scene.refresh();
  }

  const clock = kit.clock({
    range: $('lam'), label: $('tau'), play: $('play'), max: 1, t: 1, rate: 0.12,
    step: 1 / 16,
    format: (t) => Math.round(t * 100) + '%',
    onChange: updateView
  });
  function renderContent() {
    const data = cardsData[state.preset];
    $('pinhole').hidden = state.preset !== MAZE;
    $('pinhole').setAttribute('aria-pressed', String(state.pinhole));
    setText($('pinhole').querySelector('.zh'), state.pinhole ? '针孔开启' : '针孔关闭');
    setText($('pinhole').querySelector('.en'), state.pinhole ? 'Pinhole open' : 'Pinhole closed');
    $('model').hidden = state.lens !== 'model';
    setText($('modelNote'), L(...data.model));
    setText($('openNote'), L(...openNote));
    setText($('legend'), (state.lens === 'model' ? 'MODEL · OPEN · ' : '') + L(...data.legend));
    $('phases').replaceChildren(...data.phases.map((phase) => {
      const span = document.createElement('span');
      span.textContent = L(...phase);
      return span;
    }));
    const { rows } = makeView(state.preset, clock.t, state.pinhole, L);
    $('readouts').replaceChildren(...rows.map(() => {
      const row = document.createElement('div');
      row.append(document.createElement('dt'), document.createElement('dd'));
      return row;
    }));
    updateView(clock.t);
  }
  const cards = kit.cards($('presets'), {
    presets: cardsData, notes: Object.fromEntries(presets.map((id) => [id, cardsData[id].note])),
    noteEl: $('presetNote'), tour: $('tour'),
    onPick(id) {
      clock.pause();
      state.preset = id;
      Object.assign(scene.cam, camera);
      if (id === THROAT) scene.cam.yaw -= Math.PI;
      clock.set(cards.still(id), true);
      renderContent();
    }
  });
  function seek(t) {
    if (!Number.isFinite(t)) return;
    clock.pause();
    clock.set(t);
  }
  function setPreset(id) {
    if (presets.includes(id)) cards.pick(id);
  }
  function setPinhole(open) {
    clock.pause();
    state.pinhole = Boolean(open);
    renderContent();
  }
  function setLens(lens) {
    if (lens !== 'num' && lens !== 'model') return;
    state.lens = lens;
    lenses.set(lens, true);
    renderContent();
  }
  const lenses = kit.chips($('lenses'), 'lens', setLens);
  $('pinhole').addEventListener('click', () => setPinhole(!state.pinhole));
  $('rew').addEventListener('click', () => seek(0));
  function expand(value) {
    state.expanded = value;
    stage.classList.toggle('is-expanded', value);
    handle.setAttribute('aria-expanded', String(value));
    handle.setAttribute('aria-label', value ? L('收起舞台', 'Collapse stage') : L('展开舞台', 'Expand stage'));
    handle.firstElementChild.textContent = value ? '↙' : '⛶';
    scene.refresh();
  }
  handle.addEventListener('click', () => expand(!state.expanded));
  for (const control of [handle, scrub]) {
    control.addEventListener('keydown', (e) => {
      if (e.code !== 'Space' && e.key !== ' ') return;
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
    drag = { x: e.clientX, t: clock.t };
  });
  scrub.addEventListener('pointermove', (e) => {
    if (drag && scrub.hasPointerCapture(e.pointerId)) seek(drag.t + (e.clientX - drag.x) / (scene.W * 0.65));
  });
  scrub.addEventListener('lostpointercapture', () => { drag = null; });
  const drawer = TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
  $('infoBtn').addEventListener('click', () => clock.pause());
  $('drawer').addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !drawer.isOpen()) return;
    const controls = [...$('drawer').querySelectorAll('button, a[href]')].filter((el) => el.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if ((e.shiftKey && document.activeElement === first) || (!e.shiftKey && document.activeElement === last)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.expanded && !drawer.isOpen()) {
      expand(false);
      handle.focus({ preventScroll: true });
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });
  TRV.onLang(() => {
    expand(state.expanded);
    renderContent();
  });
  new MutationObserver(() => {
    colors.clear();
    scene.refresh();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tr-palette'] });

  if (TRV.still) stage.classList.add('still');
  setPreset(cards.initial(FREE));
  TRV.hudFit();
  window.__VIZ_API__ = Object.freeze({
    presets, audit, math, setPreset, setTime: seek, seek, setPinhole, setLens, setLang: TRV.setLang,
    getState: () => {
      const { rows, captions, boards, ...current } = view;
      return { ...state, ...current, t: clock.t, playing: clock.playing, lang: TRV.lang(), camera: { ...scene.cam } };
    },
    renderNow: () => { scene.refresh(); paint.now(); }
  });
  window.TRV_THUMB = async () => {
    setPreset(cards.initial(FREE));
    await scene.ready;
    paint.now();
  };
}

if (typeof window !== 'undefined') mount();
