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

function transferFace(word, wall) {
  return shift(word & (FULL ^ wall.mask), -3n * wall.shift);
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
  for (;;) {
    const curr = words.at(-1);
    let next = curr;
    let dirtyReads = 0;
    for (const i of tapeOrder) {
      const lit = !has(obstacles, i) && (has(curr, i) || neighbors[i].some((j) => has(curr, j)));
      if (lit) next |= bit(i);
      dirtyReads += Number(lit !== has(curr, i));
      words.push(next);
    }
    if (dirtyReads === 0) return { words, steps: words.length - 1 - CELLS, haltReads: CELLS };
  }
}

function race(obstacles) {
  const parallel = parallelTrace(obstacles);
  const tape = tapeTrace(obstacles);
  return { obstacles, parallel, tape, obstacleCount: count(obstacles), voxels: count(parallel.final) };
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
    return j < 0 ? [] : [{ j, wall }];
  }));
  let words = [bit(pack(3, 3, 0)), 0n, 0n, 0n];
  let dirty = words.slice();
  const frames = [{ words, dirty, active: toTileMask(dirty), inbound: 0n }];
  for (;;) {
    const incoming = words.map(() => 0n);
    dirty.forEach((word, i) => {
      for (const { j, wall } of ports[i]) incoming[j] |= transferFace(word, wall);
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
export const math = { stencil, parallelTrace, tapeTrace, transferFace, pextWindow8, pdepWindow8, inflateWindowToChild64, reduceChildToWindow8 };

const cardsData = {
  [FREE]: {
    still: 1,
    title: ['自由光锥', 'Free light cone'],
    note: ['两边读同一轮旧值。读头逐格写，位板整场推进。', 'Both sides read the previous sweep. The tape head writes one cell while the bitboard advances as a field.'],
    phases: [['原点种子', 'Seed at the origin'], ['内极亮起', 'Inner pole fires'], ['窗口亮起', 'Window fires'], ['立方体填满', 'Cube fills']],
    model: ['空间扫描、进位依赖和因果深度是本章分解纸带伪时间的三项。', 'The chapter decomposes tape pseudo-time into spatial scans, carry dependencies and causal depth.'],
    legend: ['青色：已到达的格。琥珀色：当前读头。', 'Cyan · reached cells. Amber · tape head.']
  },
  [WALLS]: {
    still: 1,
    title: ['进位与六面边界', 'Carry ripple and six faces'],
    note: ['给全 1 字加一，追踪进位跨过行与层。看六面如何挡住错误邻接。', 'Add one to the all-ones word and follow carries across rows and slabs. The six walls stop false neighbors.'],
    phases: [['逐位进位', 'Carry ripple'], ['边界被屏蔽', 'Guarded faces'], ['整场同一拍', 'One field tick']],
    model: ['纸带按串行波纹进位器计数。场的一拍是一次同步模板更新。', 'The tape counts stages of a ripple adder. One field tick means a synchronous stencil update.'],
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
    legend: ['琥珀框：父窗口。紫框：子种子。品红：障碍。', 'Amber · parent window. Violet · seed. Magenta · wall.']
  },
  [HALT]: {
    still: 1,
    title: ['异或停机与跨块波前', 'XOR halt and tile wavefront'],
    note: ['比较一次异或和逐格扫描，追踪本地变化与输入面如何唤醒邻块。', 'Compare one XOR with a cell-by-cell scan. Follow local changes and incoming faces as they wake adjacent tiles.'],
    phases: [['最后一拍的差异', 'Last changing tick'], ['扫描固定点', 'Scan the fixed point'], ['队列清空', 'Queue drains']],
    model: ['障碍与外部输入固定时，异或余项为零表示单块稳定。跨块调度还要跟踪面输入。', 'With fixed obstacles and external inputs, a zero XOR remainder means a single tile is stable. Multi-tile scheduling also tracks incoming face updates.'],
    legend: ['琥珀色：扫描格。青色：变化格与面输入。', 'Amber · scan position. Cyan · changed cells and face inputs.']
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
      const step = Math.floor(progress * tape.steps + 1e-9);
      const tick = Math.ceil(step / CELLS);
      const head = tapeOrder[Math.max(0, step - 1) % CELLS];
      const word = parallel.words[tick];
      const phase = parallel.arrivals[inner] < 0 ? Number(tick === parallel.ticks) : tick < parallel.arrivals[inner] ? 0 :
        tick < parallel.arrivals[socket] ? 1 : tick < parallel.ticks ? 2 : 3;
      const hits = [inner, socket, preset === FREE ? CELLS - 1 : culDeSac];
      const milestones = hits.map((i) => 'bit ' + i + ' → ' + (parallel.arrivals[i] < 0 ?
        L('未到达', 'unreached') : L('第 ', 'tick ') + parallel.arrivals[i] + L(' 拍', ''))).join('\n');
      const rightCaption = [L('并行', 'Field'), tick + '/' + parallel.ticks];
      const headline = preset === FREE ? L('一个读头与 64 条并行通道', 'One tape head · 64 parallel lanes') :
        voxels + L(' 个可达格', ' reachable');
      const rows = [
        [L('并行拍数 / 纸带访问次数', 'Field rounds / tape visits'), parallel.ticks + ' / ' + tape.steps],
        [L('读头现在指向哪一格？', 'Cell under the head'), 'π(i) = (13i + 7) mod ' + CELLS + '\nbit ' + head + ' = (' + coords[head].join(', ') + ')'],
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
          [L('探测 / 拦截 / 通过', 'Probed / blocked / passed'), walls.probes + ' / ' + walls.rejected + ' / ' + walls.accepted],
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
      const step = Math.floor(progress * frames + 1e-9);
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
          [L('写回父板的摘要', 'Summary written back'), count(throat.reduced) + '/' + windowBits.length + ' · ' + byte(throat.writtenWindow) + '\n' + hex(throat.deposited)],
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
  const scrub = $('scrubHandle');
  const captions = [$('leftCaption'), $('rightCaption')];
  const camera = { yaw: -0.49, pitch: 0.59, zoom: 1 };
  const scene = kit.solid(stage, { canvas: $('cv'), ...camera, wheel: false, onChange: () => paint() });
  const state = { preset: FREE, pinhole: true, lens: 'num' };
  const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
  const P = TRV.palette;
  const overlay = scene.overlay();
  const chart = $('frontier');
  const diagram = (cv) => kit.plot(cv, { x: [0, cv.clientWidth], y: [cv.clientHeight, 0], pad: [0, 0, 0, 0] });
  const font = { align: 'center', size: 12 };
  const screen = (x, y) => {
    const { yaw, pitch } = scene.cam;
    const right = [Math.cos(yaw), -Math.sin(yaw), 0];
    const up = [Math.sin(yaw) * Math.sin(pitch), Math.cos(yaw) * Math.sin(pitch), Math.cos(pitch)];
    return right.map((v, i) => (v * (x - scene.cx) + up[i] * (scene.cy - y)) / scene.unit);
  };

  // Fit the projected lattice between the actual HUD and legend, at every orbit angle.

  function lattice(x, y, width, height, center = 1.5, span = 3.55) {
    const origin = screen(x, y);
    const projections = boxCorners.map(v => scene.p(v).slice(0, 2));
    const range = (k) => Math.max(...projections.map(p => p[k])) - Math.min(...projections.map(p => p[k]));
    const size = Math.min(width / range(0), height / range(1)) / span;
    return { pitch: size * scene.unit / scene.lw,
      point: (v) => v.map((a, i) => origin[i] + (a - center) * size) };
  }

  function cage(place, start, end, color, alpha) {
    const corners = boxCorners.map(v => place.point(v.map(a => a ? end : start)));
    for (const face of boxFaces) {
      scene.fan(face.map(i => corners[i]), { fill: color, alpha, color, width: 1.35, strokeAlpha: 0.55 });
    }
  }

  // Intersect x+y+z=t with the twelve edges of the finite tile.

  function shell(place, t, current) {
    if (t <= 0 || t >= 9) return;
    const polygon = coords.filter(v => v.reduce((a, b) => a + b) === t &&
      v.filter(a => a === 0 || a === SIDE - 1).length >= 2);
    const angle = ([x, y, z]) => Math.atan2(y - x, 3 * z - t);
    polygon.sort((a, b) => angle(a) - angle(b));
    scene.tube('shell-' + t, [...polygon, polygon[0]].map(place.point),
      { color: P.violet, width: current ? 3 : 1.5, alpha: current ? 0.96 : 0.45 });
  }

  function drawField(place, board, trace, tick, prefix) {
    const { pitch, point } = place;
    const positions = coords.map(point);
    const obstacles = board.obstacles ?? 0n;
    const blocked = { vertices: [], faces: [] };
    for (const i of indices) {
      const lit = has(board.word, i);
      const wall = has(obstacles, i);
      const reached = lit && trace?.arrivals[i] === tick;
      const hue = wall ? P.magenta : !lit ? P.faint : reached ? P.ink : P.cyan;
      const level = coords[i][2];
      if (wall) addBox(blocked, positions[i], pitch * scene.lw * 0.81 / scene.unit);
      scene.bead(positions[i], { key: prefix + i, color: hue, glow: 0.04 + level * 0.18,
        r: pitch * (wall ? 0.13 : reached ? 0.225 : lit ? 0.205 : 0.14) });
      for (const j of neighbors[i]) {
        if (j <= i || wall || has(obstacles, j)) continue;
        const edge = lit && has(board.word, j);
        const hot = edge && trace && Math.max(trace.arrivals[i], trace.arrivals[j]) === tick;
        scene.line([positions[i], positions[j]], { color: hot ? P.ink : edge ? P.cyan : P.dim,
          width: hot ? 2.6 : 1.15, alpha: hot ? 1 : edge ? 0.42 : 0.19 });
      }
    }
    if (blocked.faces.length) scene.poly(prefix + '-blocked', blocked, { color: P.magenta, alpha: 0.12, edges: false, pick: false });
    if (trace === free.parallel) {
      for (let t = 1; t <= tick; t++) shell(place, t, t === tick);
    }
    if (board.landmarks || (board.window && !board.octants)) {
      const closed = has(obstacles, inner);
      const portal = positions[inner];
      scene.ring(portal, { key: 'portal-21', color: closed ? P.magenta : state.preset === MAZE ? P.ink : P.violet, r: pitch * 0.29 });
      if (closed) scene.line([point([0.75, 1, 0.75]), point([1.25, 1, 1.25])], { color: P.magenta, width: 3 });
      cage(place, 1.64, 3.36, P.amber, 0.055);
      scene.ring(positions[socket], { key: 'throat-42', color: P.amber, r: pitch * 0.27 });
    }
    return positions;
  }

  function drawTape(g, y, target) {
    const { W } = g;
    const tape = view.boards[0];
    const order = tape.carries ? indices : tapeOrder;
    const cursor = order.indexOf(view.head);
    const dx = (W - 48) / CELLS;
    const slot = i => 24 + dx * (i + 0.5);
    const x = slot(cursor);
    if (target) {
      const [tx, ty] = scene.p(target);
      g.line([[x, y - 18], [x, y - 25], [tx, ty]], P.amber, { dash: [4, 4], alpha: 0.7 });
      g.dot(tx, ty, P.amber, 5, { ring: true, width: 2 });
    }
    const cells = new Map();
    for (const [i, address] of order.entries()) {
      const active = has(tape.word, address);
      const blocked = has(tape.obstacles ?? 0n, address);
      const hue = blocked || has(tape.difference ?? 0n, address) ? P.magenta : active ? P.cyan : P.dim;
      const left = slot(i) - dx / 2;
      const right = left + dx - (i % 8 === 7 ? 2 : 1);
      const tint = active || blocked ? hue : P.faint;
      if (!cells.has(tint)) cells.set(tint, { vertices: [], faces: [] });
      const mesh = cells.get(tint);
      const base = mesh.vertices.length;
      for (const [u, v, w] of boxCorners) {
        const inset = w ? 0 : Math.min(dx * 0.12, 1);
        const p = screen(u ? right - inset : left + inset, y + (v ? 1 : -1) * (w ? 11 : 14));
        mesh.vertices.push(kit.v3.add(p, kit.v3.scale(scene.facing(), w * 2 / scene.unit)));
      }
      mesh.faces.push(...boxFaces.map(face => face.map(i => base + i)));
      if (!TRV.thumbMode && dx > 9) g.text(slot(i), y, blocked ? '×' : String(Number(active)), active ? P.stage : P.ink, { ...font, size: 10 });
      if (tape.carries?.includes(address)) g.line([[right, y - 13], [right, y + 13]], P.magenta, { width: 2 });
    }
    for (const [color, mesh] of cells) scene.poly('tape-' + color, mesh, { color, edges: false, pick: false });
    g.rect(x - dx / 2 - 2, y - 13, x + dx / 2 + 2, y + 13, P.amber, { alpha: 0.3, stroke: P.amber, width: 2 });
    g.poly([[x - 7, y - 21], [x + 7, y - 21], [x, y - 12]], P.amber, { alpha: 1 });
    if (!TRV.thumbMode) g.text(clamp(x, 45, W - 82), y + 24, 'bit ' + view.head, P.amber, font);
    return [x, y];
  }

  function drawTiles(place, frame) {
    const { point, pitch } = place;
    for (const [i, [x, y]] of tileOrigins.entries()) {
      const cell = ([a, b, c]) => point([x * 4.8 + a, y * 4.8 + b, c + 2.4]);
      for (const j of indices) {
        const color = has(frame.dirty[i], j) ? P.cyan : has(frame.words[i], j) ? P.violet : P.faint;
        scene.bead(cell(coords[j]), { color, r: pitch * 0.185, glow: 0.25 });
      }
      cage({ point: cell }, -0.28, 3.28, has(frame.active, i) ? P.cyan : P.dim, 0.03);
      if (has(frame.inbound, i)) scene.ring(cell([1.5, 1.5, 3.3]), { color: P.cyan, r: pitch * 0.47 });
    }
  }

  function plotFrontier() {
    if (!chart.clientWidth) return;
    const { preset, pinhole } = state;
    const race = preset === FREE ? free : preset === MAZE ? maze[pinhole ? 'open' : 'closed'] : null;
    const series = race ? race.parallel.words.map(count)
      : preset === HALT ? tiles.map(frame => count(frame.active))
      : preset === WALLS ? add.words.map(count)
      : [...free.parallel.words.slice(0, throat.trapTick + 1), ...throat.child.words.slice(0, throat.childTicks + 1), throat.merged].map(count);
    const end = series.length - 1;
    const g = kit.plot(chart, { x: [0, end], y: [0, preset === HALT ? 4 : CELLS], pad: [20, 18, 5, 16] });
    const now = race ? view.tick : view.tileTick ?? view.step;
    const curve = series.map((v, i) => [i, v]);
    g.axes({ yTicks: [0, g.y1], xTicks: series.length > 16 ? [0, 16, 32, 48, 64] : series.map((_, i) => i), frame: false });
    g.area(curve, P.cyan, { alpha: 0.1 });
    g.line(curve, P.cyan, { width: 2 });
    if (race) g.line(race.tape.words.slice(0, race.tape.steps + 1).map((w, i) => [i / CELLS, count(w)]), P.violet, { width: 1.6 });
    g.vline(now, P.amber);
    g.dot(now, series[now], P.amber, 4);
  }

  let view;

  const paint = kit.painter(() => {
    if (!view) return;
    scene.begin();
    const g = diagram(overlay);
    const { W, H } = g;
    const hud = stage.querySelector('.hud-tl');
    const top = TRV.thumbMode ? 6 : hud.offsetTop + hud.offsetHeight + 3;
    const bottom = H - (TRV.thumbMode ? 6 : Math.max(H < 280 ? 12 : 38, $('legend').offsetHeight + 12));
    const caption = (i, x, y) => {
      captions[i].style.left = x + 'px';
      captions[i].style.top = y + 'px';
    };
    let anchor;
    if (state.preset === THROAT) {
      const stack = W < 450 && bottom - top > W * 0.85;
      const w = W / (stack ? 1 : 2);
      const h = (bottom - top) / (stack ? 2 : 1);
      const parent = lattice(w / 2, top + h / 2 - 9, w - 14, h - 24);
      const cells = drawField(parent, view.boards[0], view.written ? null : free.parallel, view.tick, 'parent');
      const [x, y] = scene.p(cells[socket]);
      anchor = [x, y];
      const cx = W - w / 2;
      const cy = bottom - h / 2 - 9;
      const growth = view.step > throat.trapTick ? 1 : clamp(clock.t * (throat.trapTick + throat.childTicks + 2) - throat.trapTick, 0, 1);
      if (growth > 0) {
        const child = lattice(x + (cx - x) * growth, y + (cy - y) * growth, (w - 18) * growth, (h - 28) * growth);
        const tip = child.point([0, 0, 0]);
        const endpoints = [cells[socket], tip];
        if (view.written) endpoints.reverse();
        scene.arrow(...endpoints, { color: P.amber, width: 3, headSize: 14 });
        drawField(child, view.boards[1], throat.child, view.childTick, 'child');
        cage(child, -0.29, 1.29, P.violet, 0.05);
      } else if (!TRV.thumbMode) {
        const pending = view.step < throat.trapTick;
        g.text(cx, cy, pending ? L('等待 bit 42', 'Waiting for bit 42') : L('提取窗口字节', 'Extracting window byte'), P.dim, font);
      }
      caption(0, stack ? w * 0.24 : w / 2, top + h - 8);
      caption(1, cx, bottom - 8);
    } else {
      const ty = bottom - 29;
      const h = Math.max(40, ty - top - 52);
      const y = top + h / 2;
      const [a, b] = view.boards;
      const place = lattice(W / 2, y, W - 26, h);
      let target;
      if (b.frame) {
        drawTiles(lattice(W / 2, y, W - 25, h * 1.13, 3.9, 8.65), b.frame);
      } else if (state.preset === WALLS) {
        const points = drawField(place, b, null, 0, 'guard');
        for (const from of a.carries) {
          scene.tube('carry-' + from, [points[from], points[from + 1]], { color: P.magenta, width: 2.5 });
        }
        for (const wall of b.wall ? [b.wall] : directions) {
          const face = [1.5, 1.5, 1.5];
          face[wall.axis] += 1.78 * wall.delta;
          scene.arrow(place.point(face.map((v, k) => k === wall.axis ? v - 0.6 * wall.delta : v)),
            place.point(face), { color: P.violet, width: 3 });
        }
        target = points[a.head];
      } else {
        const trace = state.preset === FREE ? free.parallel : maze[state.pinhole ? 'open' : 'closed'].parallel;
        const points = drawField(place, b, trace, view.tick, 'field');
        target = points[a.head];
        if (!TRV.thumbMode) for (const [i, left, hue] of [[inner, true, has(b.obstacles, inner) ? P.magenta : P.violet], [socket, false, P.amber]]) {
          const [x, sy] = scene.p(points[i]);
          const lx = left ? 36 : W - 36;
          const ly = left ? y + h * 0.35 : y - h * 0.35;
          const text = 'bit ' + i;
          g.line([[lx, ly], [x, sy]], hue, { width: 1.2, alpha: 0.7 });
          g.rect(lx - 27, ly - 9, lx + 27, ly + 9, P.stage, { alpha: 0.94 });
          g.text(lx, ly, text, hue, font);
        }
      }
      caption(0, W * 0.25, ty - 37);
      caption(1, W * 0.75, ty - 37);
      anchor = drawTape(g, ty, target);
    }
    scene.end();
    scrub.style.left = clamp(anchor[0], 16, W - 16) + 'px';
    scrub.style.top = clamp(anchor[1], 20, H - 20) + 'px';
    plotFrontier();
  }, [stage, chart]);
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
      const dd = row.lastChild;
      setText(dd.firstElementChild || dd, value);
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
    const race = state.preset === FREE ? free : state.preset === MAZE ? maze[state.pinhole ? 'open' : 'closed'] : null;
    const length = race ? race.tape.steps : state.preset === THROAT ? throat.trapTick + 2 + throat.childTicks : CELLS;
    clock.step = 1 / length;
    clock.rate = Math.min(0.12, 22 / length);
    setText($('plotTitle'), race ? L('每拍到达多少格？  青 · 整场   紫 · 纸带', 'Reached cells per round   ·   cyan field / violet tape')
      : state.preset === HALT ? L('每拍调度多少块？', 'Active tiles per round')
      : state.preset === WALLS ? L('逐位进位后还剩多少个 1？', 'Bits still set after each carry')
      : L('每步占据格数 · 父 → 子 → 父', 'Occupied cells per step · parent → child → parent'));
    $('pinhole').hidden = state.preset !== MAZE;
    $('pinhole').setAttribute('aria-pressed', String(state.pinhole));
    setText($('pinhole').querySelector('.zh'), state.pinhole ? '针孔开启' : '针孔关闭');
    setText($('pinhole').querySelector('.en'), state.pinhole ? 'Pinhole open' : 'Pinhole closed');
    $('model').hidden = state.lens !== 'model';
    setText($('modelNote'), L(...data.model));
    setText($('openNote'), L(...openNote));
    setText($('legend'), (state.lens === 'model' ? 'MODEL · OPEN · ' : '') + L(...data.legend));
    const phases = state.preset === MAZE && !state.pinhole
      ? [data.phases[0], ['封闭 · 仅八格', 'Blocked at eight cells']] : data.phases;
    $('phases').replaceChildren(...phases.map((phase) => {
      const span = document.createElement('span');
      span.textContent = L(...phase);
      return span;
    }));
    const { rows } = makeView(state.preset, clock.t, state.pinhole, L);
    $('readouts').replaceChildren(...rows.map(([, value], i) => {
      const row = document.createElement('div');
      const dd = document.createElement('dd');
      if (i === (state.preset === THROAT ? 5 : 0)) {
        row.className = 'key';
        dd.append(document.createElement('b'));
      } else {
        row.className = i === 1 ? 'c' : i === 2 ? 'm' : 'v';
        if (String(value).length > 14) row.classList.add('wide');
      }
      row.append(document.createElement('dt'), dd);
      return row;
    }));
    updateView(clock.t);
  }
  let tourTurn;
  stage.addEventListener('pointerdown', () => tourTurn?.cancel(), { capture: true });
  const cards = kit.cards($('presets'), {
    presets: cardsData, notes: Object.fromEntries(presets.map((id) => [id, cardsData[id].note])),
    noteEl: $('presetNote'), tour: $('tour'),
    onPick(id) {
      clock.pause();
      state.preset = id;
      Object.assign(scene.cam, camera);
      tourTurn?.cancel();
      if (!TRV.still) tourTurn = kit.tween(350, t => {
        scene.cam.yaw = camera.yaw + (1 - t) * 0.21;
        paint();
      });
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
  $('step').addEventListener('click', () => clock.stepBy(1));
  $('rew').addEventListener('click', () => seek(0));

  scrub.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' && e.key !== ' ') return;
    e.preventDefault();
    if (!e.repeat) clock.toggle();
  });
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
  for (const group of $('evidence').querySelectorAll(':scope > .basis')) {
    $('drawerEvidence').append(group.cloneNode(true));
  }
  for (const box of $('evidence').querySelectorAll(':scope > .lean')) {
    $('drawerNotes').append(box.cloneNode(true));
  }
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
  $('infoBtn').addEventListener('click', () => clock.pause());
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
  document.addEventListener('visibilitychange', () => { if (document.hidden) clock.pause(); });
  TRV.onLang(renderContent);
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
