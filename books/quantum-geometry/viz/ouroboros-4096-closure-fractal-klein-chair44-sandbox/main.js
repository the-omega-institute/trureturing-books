/* §38.35 / A187: finite arithmetic supplies the labels. Only the stage geometry uses floating point. */
export const PRESETS = [
  'ouroboros-four-phase-scrubber',
  'unit-cell-core-shell-throat-s1',
  'convection-448-cassini-x65-hub',
  'five-ring-u64-register-inspector',
  'fractal-klein-chair44-sponge-zoom'
];

const range = (n) => Array.from({ length: n }, (_, i) => i);
const digits = (n, bits) => range(3).map((k) => (n >> (bits * k)) & ((1 << bits) - 1));
const encode = (xyz, bits) => xyz.reduce((n, d, k) => n | (d << (bits * k)), 0);
const bitString = (n, width) => n.toString(2).padStart(width, '0');
const hex = (n, width) => '0x' + n.toString(16).toUpperCase().padStart(width, '0');
const tally = (items, size, key) => {
  const counts = Array(size).fill(0);
  for (const item of items) counts[key(item)]++;
  return counts;
};

function multiply16(a, b) {
  let c = 0;
  for (let i = 0; i < 4; i++) {
    if (b & 1) c ^= a;
    b >>= 1;
    a <<= 1;
    if (a & 16) a ^= 0b10011; // ζ⁴ = ζ + 1
  }
  return c;
}

const square = (n) => multiply16(n, n);
function frobenius(n, power) {
  for (let i = 0; i < power; i++) n = square(n);
  return n;
}
const trace16to4 = (z) => z ^ frobenius(z, 2);
const trace4to2 = (w) => w ^ square(w);
const trace16to2 = (z) => z ^ square(z) ^ frobenius(z, 2) ^ frobenius(z, 3);
const iota4 = { 0: 0, 1: 3, 6: 1, 7: 2 };
const parentBit = (q) => Number(q === 1 || q === 2);
export const holonomyMask = (word) => encode(digits(word, 4).map(trace16to2), 1);

const field = range(16).map((z) => ({
  z, orbit: range(4).map((i) => frobenius(z, i)),
  to4: trace16to4(z), to2: trace16to2(z), via4: trace4to2(trace16to4(z))
}));
const fixed = [1, 2, 4].map((power) => range(16).filter((z) => frobenius(z, power) === z));
const cells = range(4 ** 3).map((label) => {
  const q = digits(label, 2);
  const parent = encode(q.map(parentBit), 1);
  const shellRank = q.reduce((n, d) => n + parentBit(d), 0);
  const position = q.map((d) => [2, 0, 1, 3][d]);
  return { label, q, parent, shellRank, position };
});
const vertices = range(16 ** 3).map((word) => {
  const z = digits(word, 4); // β₁₆(u,v) has the integer mask 4u + v.
  const cell = encode(z.map((d) => iota4[trace16to4(d)]), 2);
  const parent = holonomyMask(word);
  const local = z.map((d) => d & 7);
  return { word, cell, parent, local, boundary: local.includes(7) };
});
const perCell = tally(vertices, cells.length, (v) => v.cell);
const octants = range(8).map((parent) => {
  const base = cells.filter((c) => c.parent === parent);
  const microstates = vertices.filter((v) => v.parent === parent);
  const core = base.filter((c) => c.shellRank === 0).length;
  return {
    parent, base: base.map((c) => c.label), core, shell: base.length - core,
    vertices: microstates.length, microstates, boundary: microstates.filter((v) => v.boundary).length
  };
});
const phaseSizes = [...fixed.map((set) => set.length ** 3), octants.length];
const shellCounts = tally(cells, 4, (c) => c.shellRank);
const coreCount = shellCounts[0];
const shellCount = cells.length - coreCount;
const axes = range(3);

export function ouroborosPhaseAudit(parent = 0) {
  const octant = octants[parent] || octants[0];
  return {
    phaseSizes: [...phaseSizes], jetSlots: ['a₀', 'a₁η', 'a₂η²'], nilpotentOrder: 3, now: encode([2, 2, 2], 2),
    polynomial: 0b10011, frobeniusPowers: [1, 2, 4], frobeniusFixedCounts: fixed.map((set) => set.length),
    frobeniusFixed: structuredClone(fixed), field: structuredClone(field),
    traceTransitivity: field.every((z) => z.to2 === z.via4),
    relativeFiberSizes: [16 / fixed[1].length, fixed[1].length / fixed[0].length],
    productFiberSizes: [perCell[0], octant.base.length], fiberSize: octant.vertices,
    octant: octant.parent, boundary: octant.boundary, interior: octant.vertices - octant.boundary,
    fibers: octants.map((item) => item.vertices), microstates: structuredClone(octant.microstates)
  };
}

export function systemS1Audit() {
  return {
    coreCells: coreCount, shellCells: shellCount, shellBreakdown: shellCounts.slice(1),
    throats: axes.length, throatGrid: [4, 4], vertices: vertices.length, verticesPerCell: [...perCell],
    beta16: range(4).map((u) => range(4).map((v) => 4 * u + v)),
    baseToParent: cells.map((cell) => cell.parent), vertexToBase: vertices.map((v) => v.cell),
    quotientCommutes: vertices.every((v) => cells[v.cell].parent === v.parent),
    octants: octants.map(({ parent, core, shell, base, vertices }) => ({
      parent, core, shell, cells: base.length, vertices
    })),
    coreAttached: octants[0].vertices, shellAttached: octants.slice(1).reduce((n, o) => n + o.vertices, 0)
  };
}

const now = encode([2, 2, 2], 2);
const antipode = encode([1, 1, 1], 2);
const fibonacci = [0, 1];
for (let i = 2; i <= 7; i++) fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
const cassini = fibonacci[5] * fibonacci[7];
const harmonic = [1, antipode * cassini, now * cassini];
const channels = [coreCount ** 2, shellCount * coreCount, coreCount * shellCount, shellCount ** 2];

export function convectionCassiniAudit() {
  const [coreCore, inflow, outflow, shellShell] = channels;
  return {
    sectors: { coreCore, inflow, outflow, shellShell }, total: channels.reduce((sum, n) => sum + n, 0),
    stationary: [1, cells.length], symmetricWeights: true,
    // An exact representative: uniform transition weights satisfy detailed balance on every ordered pair.
    exampleFlux: { inflow: [inflow, cells.length ** 2], outflow: [outflow, cells.length ** 2] },
    netFlux: outflow - inflow, tier2: [1, antipode, now], harmonic: [...harmonic], cassini,
    cassiniFactors: [fibonacci[5], fibonacci[7]], cassiniDifference: cassini - fibonacci[6] ** 2,
    harmonicTotal: harmonic.reduce((sum, n) => sum + n, 0), hub: harmonic[2],
    masks: Object.fromEntries([harmonic[2], 0x008, 0x800].map((word) => [hex(word, 3), holonomyMask(word)]))
  };
}

const RING_MASK = 0xfffn;
const HEADER_MASK = 0xfn;
const unsigned = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
const validRings = (rings) => Array.isArray(rings) && rings.length === 5 &&
  range(5).every((i) => unsigned(rings[i], Number(RING_MASK)));

export function pack64(rings, header) {
  if (!validRings(rings) || !unsigned(header, Number(HEADER_MASK))) throw new RangeError('Invalid u64 field');
  return rings.reduce((word, value, i) => word | (BigInt(value) << BigInt(12 * i)), BigInt(header) << 60n);
}
export function unpack64(word) {
  if (typeof word !== 'bigint' || word < 0n || word >= (1n << 64n)) throw new RangeError('Expected an unsigned 64-bit BigInt');
  return {
    rings: range(5).map((i) => Number((word >> BigInt(12 * i)) & RING_MASK)),
    header: Number((word >> 60n) & HEADER_MASK)
  };
}
function shiftRegister(rings, header, incoming) {
  const evicted = rings.at(-1);
  const mask = holonomyMask(evicted);
  return { rings: [incoming, ...rings.slice(0, -1)], header: header ^ mask, evicted, mask };
}

const defaultRings = [0, 1, 1365, 2730, 4095];
export function u64RegisterAudit(rings = defaultRings, header = 0b1010, incoming = harmonic[2]) {
  const packed = pack64(rings, header);
  if (!unsigned(incoming, Number(RING_MASK))) throw new RangeError('Invalid incoming ring');
  const unpacked = unpack64(packed);
  const next = shiftRegister(rings, header, incoming);
  const fixedFiber = octants[next.mask].vertices;
  return {
    rings: [...rings], header, incoming, widths: [12, 12, 12, 12, 12, 4],
    packed: hex(packed, 16), decimal: packed.toString(), bits: bitString(packed, 64), unpacked,
    roundTrip: unpacked.header === header && unpacked.rings.every((n, i) => n === rings[i]) &&
      pack64(unpacked.rings, unpacked.header) === packed,
    next, predecessorFibers: { fixedCompatible: fixedFiber, fixedIncompatible: 0, unrestricted: vertices.length },
    bit3Invariant: (header & 8) === (next.header & 8)
  };
}

const chairBlocks = range(8).map((n) => digits(n, 1)).filter((xyz) => !xyz.every(Boolean));
const chairParts = [chairBlocks.map((xyz) => xyz.map((d) => d + 1))];
for (const block of chairBlocks) {
  const inner = block.map((d) => 1 + d);
  chairParts.push(range(8).map((n) => digits(n, 1).map((d, i) => d + 2 * block[i]))
    .filter((xyz) => !xyz.every((d, i) => d === inner[i])));
}
const scaleNames = ['parent', 'current', 'child'];
export function spongeScaleAudit(scale = 'current', depth = 0, parent = 0) {
  const chairCells = chairParts.flat();
  const occupied = new Set(chairCells.map((xyz) => encode(xyz, 2)));
  return {
    scale, depth, parent, scales: [...scaleNames], ratio: [1, chairBlocks.length, 8],
    counts: chairParts.map((part) => part.length), central: 1, outer: chairBlocks.length,
    uniqueCells: occupied.size, chairCells: chairCells.length,
    exactPartition: cells.every((cell) => occupied.has(encode(cell.position, 2)) === (cell.shellRank !== 0)),
    parts: structuredClone(chairParts), returnSizes: phaseSizes.slice(2).concat(phaseSizes.slice(1, 3)),
    fiberSize: octants[0].vertices
  };
}

/* Frames use one poly batch per semantic color. */
const TAU = 2 * Math.PI;
const origin = [0, 0, 0];
const blend = (a, b, t) => a + (b - a) * t;
const between = (a, b, t) => a.map((x, i) => blend(x, b[i], t));
const roles = ['cyan', 'violet', 'magenta', 'amber', 'ink', 'dim'];
const orient = (p, axis) => p.map((_, k) => p[(k + axis) % 3]);
const shifted = (p, center, size = 1) => p.map((x, i) => center[i] + size * x);

function box(mesh, [x, y, z], r) {
  const b = mesh.vertices.length;
  mesh.vertices.push([x-r,y-r,z-r], [x+r,y-r,z-r], [x+r,y+r,z-r], [x-r,y+r,z-r],
    [x-r,y-r,z+r], [x+r,y-r,z+r], [x+r,y+r,z+r], [x-r,y+r,z+r]);
  for (const face of [[0,3,2,1], [4,5,6,7], [0,1,5,4], [1,2,6,5], [2,3,7,6], [3,0,4,7]]) {
    mesh.faces.push(face.map((i) => b + i));
  }
}

function surface(mesh, columns, rows, point) {
  const start = mesh.vertices.length;
  const stride = rows + 1;
  for (let u = 0; u <= columns; u++) {
    for (let v = 0; v <= rows; v++) mesh.vertices.push(point(u / columns, v / rows));
  }
  for (let u = 0; u < columns; u++) {
    for (let v = 0; v < rows; v++) {
      const i = start + u * stride + v;
      mesh.faces.push([i, i + 1, i + stride + 1, i + stride]);
    }
  }
}

function torus(mesh, center, axis, radius, thick, start = 0, end = TAU, segments = 40) {
  surface(mesh, segments, 6, (u, v) => {
    const a = blend(start, end, u);
    const b = v * TAU;
    const r = radius + thick * Math.cos(b);
    return shifted(orient([r * Math.cos(a), r * Math.sin(a), thick * Math.sin(b)], axis), center);
  });
}

function coreGeometry(meshes, size, separation = 0.61) {
  for (const i of range(8)) {
    const center = digits(i, 1).map((d) => (2 * d - 1) * separation * size);
    box(meshes[i === 7 ? 'ink' : 'cyan'], center, 0.46 * size);
  }
}

const shellColors = ['cyan', 'violet', 'magenta', 'ink'];
function baseGeometry(meshes, layer, size, opening, parent = null, emphasis = 0) {
  for (const cell of cells) {
    const core = cell.shellRank === 0;
    if ((core && !layer.core) || (!core && !layer.shell)) continue;
    const center = cell.position.map((d) => (d - 1.5) * (0.48 + opening) * size);
    const role = cell.label === now && layer.shell ? 'amber' :
      (parent === cell.parent && emphasis > 0 ? 'cyan' : shellColors[cell.shellRank]);
    box(meshes[role], center, (core ? 0.202 : 0.213) * size * (1 + (parent === cell.parent ? emphasis : 0)));
  }
}

function kleinPoint(u, v, axis, opening) {
  // The figure-eight immersion closes at (u + 2π, v) = (u, −v).
  const fold = Math.cos(u / 2) * Math.sin(v) - Math.sin(u / 2) * Math.sin(2 * v);
  const height = Math.sin(u / 2) * Math.sin(v) + Math.cos(u / 2) * Math.sin(2 * v);
  const r = 0.81 + 0.28 * fold + 0.065 * Math.cos(v);
  return orient([r * Math.cos(u), r * Math.sin(u), 0.32 * height + opening], 2 - axis);
}

function kleinGeometry(meshes, size, opening, grid) {
  for (const axis of axes) {
    const role = ['magenta', 'violet', 'cyan'][axis];
    const position = (u, v) => shifted(kleinPoint(u, v, axis, opening), origin, size);
    surface(meshes[role], 36, 16, (u, v) => position(TAU * u, TAU * v));
    if (!grid) continue;
    for (const u of range(4)) for (const v of range(4)) {
      box(meshes[u === 2 && v === 2 ? 'amber' : 'ink'], position(TAU * u / 4, TAU * v / 4), size * 0.035);
    }
  }
}

function parentGeometry(meshes, size, octant, returnToCore = 0) {
  for (const i of range(8)) {
    const selected = i === octant;
    const center = digits(i, 1).map((d) => (2 * d - 1) * 0.60 * size);
    const color = returnToCore > 0.8 ? (i === 7 ? 'ink' : 'cyan') : selected ? 'amber' : i === 0 ? 'cyan' : 'violet';
    const radius = selected ? blend(0.22, 0.46, returnToCore) : blend(0.42, 0.46, returnToCore);
    box(meshes[color], center, size * radius);
    if (!selected || returnToCore === 1) continue;
    for (const b of range(8)) {
      const p = digits(b, 1).map((d, k) => center[k] + (2 * d - 1) * 0.24 * size);
      box(meshes[b === 7 ? 'ink' : 'amber'], p, size * 0.182 * (1 - returnToCore));
    }
  }
}

function phaseGeometry(meshes, phase, t, octant, grid) {
  if (phase === 0) {
    for (const cell of cells.filter((c) => c.shellRank === 0)) {
      const center = between(cell.q.map((q) => q ? 0.60 : -0.60), cell.position.map((d) => (d - 1.5) * 0.48), t);
      box(meshes[cell.label === 63 && t < 0.80 ? 'ink' : 'cyan'], center, blend(0.46, 0.202 * 0.96, t));
    }
    if (t > 0) baseGeometry(meshes, { shell: true }, 0.96 * t, 0.02);
    for (const axis of axes) torus(meshes.violet, origin, axis, blend(0.88, 1.10, t), blend(0.04, 0.085, t));
  } else if (phase === 1) {
    if (t < 1) {
      const baseScale = Math.sqrt(1 - t);
      baseGeometry(meshes, { core: true, shell: true }, 0.96 * baseScale, 0.02);
      for (const axis of axes) torus(meshes.violet, origin, axis, 1.10 * baseScale, 0.085 * baseScale);
    }
    if (t > 0) {
      kleinGeometry(meshes, 1.14 * Math.sqrt(t), 0.11, grid);
      box(meshes.amber, [0.20, -0.32, 0.70].map((x) => x * t), 0.17 * t);
    }
  } else if (phase === 2) {
    if (t < 1) {
      kleinGeometry(meshes, 1.14 * Math.sqrt(1 - t), 0.11, grid);
      box(meshes.amber, [0.20, -0.32, 0.70].map((x) => x * (1 - t)), 0.17 * (1 - t));
    }
    if (t > 0) {
      parentGeometry(meshes, Math.sqrt(t), octant);
      for (const axis of axes) torus(meshes.violet, origin, axis, 0.70 * t, 0.04 * t);
    }
  } else {
    parentGeometry(meshes, 1, octant, t);
    for (const axis of axes) torus(meshes.violet, origin, axis, blend(0.70, 0.88, t), 0.04);
  }
}

function anatomyGeometry(meshes, layers, t, octant, grid) {
  const layerCount = Object.values(layers).filter(Boolean).length;
  const showCells = layers.core || layers.shell;
  if (showCells) {
    const onlyCore = layers.core && !layers.shell;
    baseGeometry(meshes, layers, onlyCore ? 1.18 : 1, 0.035 + 0.075 * t, octant,
      grid && octant !== 0 ? 0.16 : 0);
  }
  if (layers.throat) kleinGeometry(meshes, showCells ? 0.98 + 0.18 * t : 1.22, 0.16 + 0.23 * t, grid);
  if (layerCount === 0) {
    for (const axis of axes) torus(meshes.dim, origin, axis, 0.84, 0.018);
  }
}

function arrowhead(mesh, center, axis, angle, direction, length, width) {
  const head = mesh.vertices.length;
  const point = (long, wide, lift) => shifted(orient([
    -long * Math.sin(angle) + wide * Math.cos(angle),
    long * Math.cos(angle) + wide * Math.sin(angle), lift
  ], axis), center);
  mesh.vertices.push(point(direction * length, 0, 0), point(0, width, 0),
    point(0, 0, width), point(0, -width, 0), point(0, 0, -width));
  for (const face of [[0,1,2], [0,2,3], [0,3,4], [0,4,1], [4,3,2,1]]) {
    mesh.faces.push(face.map((i) => head + i));
  }
}

function convectionGeometry(meshes, t) {
  coreGeometry(meshes, 0.50, 0.43);
  for (const axis of axes) {
    const center = orient([0, 0, 0.14 + 0.12 * axis], axis);
    for (const [role, direction] of [['magenta', -1], ['cyan', 1]]) {
      const start = axis * 0.63 + (direction === 1 ? Math.PI : 0);
      const sample = (u) => {
        const theta = start + u * 1.54 * Math.PI;
        const r = direction === 1 ? blend(0.26, 1.05, u) : blend(1.04, 0.26, u);
        return [theta, r];
      };
      surface(meshes[role], 36, 8, (u, v) => {
        const [theta, r] = sample(u);
        const radius = r + 0.108 * Math.cos(v * TAU);
        return shifted(orient([radius * Math.cos(theta), radius * Math.sin(theta), 0.108 * Math.sin(v * TAU)], axis), center);
      });
      const [theta, r] = sample(blend(0.2, 0.88, t));
      const arrow = shifted(orient([r * Math.cos(theta), r * Math.sin(theta), 0], axis), center);
      const tangent = theta - Math.atan2(direction * 0.79, 1.54 * Math.PI * r);
      arrowhead(meshes[role], arrow, axis, tangent, 1, 0.24, 0.15);
    }
  }
  box(meshes.amber, [0.02, -0.30, 0.94], 0.235);
  box(meshes.violet, [-0.74, 0.39, -0.38], 0.19);
}

function registerGeometry(meshes, rings, header, focus, t) {
  for (const i of range(6)) {
    const isHeader = i === 5;
    const value = isHeader ? header : rings[i];
    const width = isHeader ? 4 : 12;
    const height = (i - 2.4) * 0.32;
    const center = [height * 0.36, -height * 0.27, height];
    const spin = -i * 0.22 + TAU * t / 12;
    const radius = isHeader ? 0.43 : 0.73 + 0.15 * Math.sin((i + 1) * Math.PI / 6);
    for (const bit of range(width)) {
      const a = spin + bit * TAU / width;
      const role = value & (1 << bit) ? (isHeader ? 'amber' : i === focus ? 'cyan' : 'violet') : 'dim';
      torus(meshes[role], center, 0, radius, i === focus ? 0.127 : 0.107,
        a + 0.025, a + TAU / width - 0.025, isHeader ? 10 : 4);
    }
    box(meshes[i === focus ? 'cyan' : 'dim'], center, isHeader ? 0.18 : 0.15);
  }
}

function spongeGeometry(meshes, scale, t, parent, grid) {
  if (scale === 'current') {
    anatomyGeometry(meshes, { core: true, shell: true, throat: true }, t, parent, grid);
    return;
  }
  const child = scale === 'child';
  const step = child ? 0.40 : 0.47;
  const separation = child ? blend(0.42, 0.69, t) : 0.23 * t;
  chairParts.forEach((part, i) => {
    const block = chairBlocks[i - 1];
    const offset = block ? block.map((d) => (d - 0.5) * separation) : origin;
    const selected = block && encode(block.map((d) => 1 - d), 1) === parent;
    const role = !block ? 'cyan' : selected ? 'amber' : i % 2 ? 'violet' : 'magenta';
    for (const cell of part) {
      const p = cell.map((d, k) => (d - 1.5) * step + offset[k]);
      box(meshes[role], p, step * 0.465);
    }
  });
}

const notes = Object.fromEntries(PRESETS.map((id, i) => [id, [
  ['拖动 λ，观察八个核胞展开为三圆壳，穿过三轴克莱因喉道，再按迹纤维归入八个母卦限。',
    'Scrub λ to expand the core into the three-circle shell, pass through the Klein throats, and fold the trace fibers into eight parent octants.'],
  ['分别开关核、壳、喉。选择母卦限，查看其中的 8 个基胞和 512 个喉道顶点。',
    'Toggle each layer and pick a parent octant to inspect its eight base cells and 512 throat vertices.'],
  ['沿两种颜色的箭头观察去相干内流与设 X 外流。琥珀色枢纽对应 0xAAA。',
    'Follow both colors of arrows for decoherence inflow and posit-X outflow. The amber hub represents 0xAAA.'],
  ['编辑位域或插入新环。观察末环的三位迹如何异或进帧头。',
    'Edit a bit field or insert an incoming ring. Watch the evicted ring’s three-bit trace XOR into the header.'],
  ['在母尺度、当前原胞和子尺度之间切换，追踪无修饰椅的 1 + 7 重铺。',
    'Switch between parent, current cell and child scale to follow the 1 + 7 partition of the unmarked chair.']
][i]]));

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const [phaseID, unitID, flowID, registerID, spongeID] = PRESETS;
  const state = {
    preset: phaseID, lens: 'exact', phase: 0, lambda: 0, layers: { core: true, shell: true, throat: true },
    parent: 0, scale: 'current', depth: 0, rings: [...defaultRings], header: 10,
    incoming: harmonic[2], focus: 0, lastStep: null
  };
  const stage = $('stage');
  const camera = [-2.16, 0.44];
  const visual = kit.solid(stage, {
    canvas: $('cv'), yaw: camera[0], pitch: camera[1], radius: 0.30, wheel: false, onChange: () => paint()
  });
  const paint = kit.painter(() => {
    const meshes = Object.fromEntries(roles.map((role) => [role, { vertices: [], faces: [] }]));
    const t = TRV.smooth(state.lambda);
    const grid = state.lens === 'exact';
    if (state.preset === phaseID) phaseGeometry(meshes, state.phase, t, state.parent, grid);
    if (state.preset === unitID) anatomyGeometry(meshes, state.layers, t, state.parent, grid);
    if (state.preset === flowID) convectionGeometry(meshes, state.lambda);
    if (state.preset === registerID) registerGeometry(meshes, state.rings, state.header, state.focus, t);
    if (state.preset === spongeID) spongeGeometry(meshes, state.scale, t, state.parent, grid);
    visual.begin();
    const aspect = visual.W / visual.H;
    const size = Math.sqrt(Math.max(aspect, 1 / aspect));
    const phaseStops = [0.61, 0.69, 0.74, 0.64, 0.61];
    // The shapes occupy less area as their pieces cross during a morph.
    const morphLift = state.phase === 3 ? 1 : 1 + 0.25 * Math.sin(Math.PI * t) ** 2;
    const phaseScale = blend(phaseStops[state.phase], phaseStops[state.phase + 1], t) * morphLift;
    const anatomyScale = blend(0.65, 0.60, t);
    const spongeScale = { parent: blend(0.71, 0.64, t), current: anatomyScale, child: blend(0.76, 0.71, t) };
    const presetScale = {
      [phaseID]: phaseScale, [unitID]: anatomyScale, [flowID]: 0.91, [registerID]: 0.91, [spongeID]: spongeScale[state.scale]
    };
    const scale = Math.min(size, 1.38) * presetScale[state.preset];
    for (const [role, mesh] of Object.entries(meshes)) {
      if (!mesh.faces.length) continue;
      mesh.vertices = mesh.vertices.map((p) => p.map((x) => x * scale));
      visual.poly(role, mesh, { color: TRV.palette[role], edges: false });
    }
    visual.end();
  }, [stage]);

  const phases = [
    ['二进制核', 'Binary core', '2³ = 8 · a₀'],
    ['三圆球与超椅壳', 'Three-circle sphere and superchair', '4³ = 64 · a₁η · Now = 42'],
    ['三轴克莱因喉道', 'Three-axis Klein throats', '16³ = 4096 · a₂η² · η³ = 0'],
    ['母卦限归元', 'Return to parent octants', '4096 ÷ 512 = 8′']
  ];
  const names = {
    core: ['核', 'Core'], shell: ['超椅壳', 'Superchair shell'], throat: ['克莱因喉道', 'Klein throats'],
    parent: ['母尺度', 'Parent scale'], current: ['当前原胞', 'Current cell'], child: ['子尺度', 'Child scale']
  };
  const swatches = { cyan: 'cy', magenta: 'mg', violet: 'vi', amber: 'am', ink: 'ik', dim: 'dm' };
  const showLegend = (items) => {
    $('legend').replaceChildren(...items.map(([role, caption]) => {
      const span = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.className = 'sw box ' + swatches[role];
      span.append(swatch, caption);
      return span;
    }));
  };
  const readouts = (rows) => {
    $('readouts').replaceChildren(...rows.map(([label, value], i) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      if (state.preset === phaseID && i === rows.length - 1) {
        dd.className = 'orbits';
        dd.tabIndex = 0;
        dd.setAttribute('aria-label', label);
      }
      row.className = ['key', 'c wide', 'm wide', 'v wide'][i] || 'wide';
      if (i === 0) {
        const lead = document.createElement('b');
        lead.textContent = value;
        dd.append(lead);
      } else {
        dd.textContent = value;
      }
      row.append(dt, dd);
      return row;
    }));
  };
  const octantName = (i) => bitString(i, 3) + '₂';
  const choice = $('octant');
  for (const i of range(8)) choice.add(new Option(octantName(i), String(i)));
  const phaseChips = kit.chips($('phaseChips'), 'phase', (n) => setPhase(Number(n)));
  const scaleChips = kit.chips($('scaleChips'), 'scale', setScale);
  const lensChips = kit.chips($('lensChips'), 'lens', setLens);

  let shownMicrostate = -1;
  function showMicrostates() {
    if (!$('microDetails').open || shownMicrostate === state.parent) return;
    shownMicrostate = state.parent;
    $('microGrid').replaceChildren(...octants[state.parent].microstates.map((entry) => {
      const label = document.createElement('span');
      label.className = entry.boundary ? 'outer' : '';
      label.textContent = hex(entry.word, 3);
      label.title = `(${entry.local.join(', ')}) · q = ${entry.cell.toString(4).padStart(3, '0')}₄`;
      return label;
    }));
  }

  const registerFields = range(6).map((i) => {
    const width = i === 5 ? 4 : 12;
    const name = i === 5 ? 'h' : 'r' + '₀₁₂₃₄'[i];
    const field = document.createElement('div');
    field.className = 'register-field';
    const row = document.createElement('div');
    row.className = 'register-row';
    const select = document.createElement('button');
    select.type = 'button';
    select.className = 'chip';
    select.textContent = name;
    select.addEventListener('click', () => setParam('focus', i));
    const number = document.createElement('input');
    number.type = 'number';
    number.setAttribute('aria-label', name);
    number.min = '0';
    number.max = String((1 << width) - 1);
    number.step = '1';
    const assign = (n) => setParam(i === 5 ? 'header' : 'r' + i, n);
    number.addEventListener('change', () => {
      assign(number.valueAsNumber);
      updateRegisterFields();
    });
    row.append(select, number);
    const bitRow = document.createElement('div');
    bitRow.className = 'register-bits';
    const bits = range(width).reverse().map((bit) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `${name} [${bit}]`);
      button.addEventListener('click', () => assign((i === 5 ? state.header : state.rings[i]) ^ (1 << bit)));
      bitRow.append(button);
      return { button, bit };
    });
    field.append(row, bitRow);
    $('registerFields').append(field);
    return { number, select, bits };
  });

  function updateRegisterFields() {
    registerFields.forEach(({ number, select, bits }, i) => {
      const value = i === 5 ? state.header : state.rings[i];
      if (document.activeElement !== number || number.valueAsNumber !== value) number.value = value;
      select.setAttribute('aria-pressed', String(i === state.focus));
      for (const { button, bit } of bits) {
        const on = (value >> bit) & 1;
        button.textContent = on;
        button.setAttribute('aria-pressed', String(Boolean(on)));
      }
    });
    $('incoming').value = state.incoming;
  }

  function describe() {
    const octant = octants[state.parent];
    const model = state.lens === 'model';
    let title, sub, legend, rows;
    if (state.preset === phaseID) {
      const [zh, en, measure] = phases[state.phase];
      title = L(zh, en);
      sub = model ? L('四相衔尾闭合 · MODEL', 'Four-phase Ouroboros closure · MODEL') : measure;
      legend = state.phase === 3
        ? [['amber', `v′ = ${octantName(state.parent)}`], ['cyan', L('每母态 512 个微态', '512 microstates per parent')]]
        : state.phase === 2
          ? [['magenta', 'K₁₆ · X'], ['violet', 'K₁₆ · Y'], ['cyan', 'K₁₆ · Z']]
          : [['cyan', L(...names.core)], ['violet', L('正交圆', 'Orthogonal circles')]];
      rows = [
        [L('几何与射流槽', 'Geometry and jet slot'), measure],
        [L('弗罗贝尼乌斯不动子域', 'Frobenius fixed subfields'),
          fixed.map((set, i) => `φ^${[1, 2, 4][i]} · ${set.length}  {${set.map((z) => z.toString(16).toUpperCase()).join(', ')}}`).join('\n')],
        [L('相对迹传递律', 'Relative trace transitivity'), 'Tr₁₆/₂ = Tr₄/₂ ∘ Tr₁₆/₄\n𝔽₁₆ = 𝔽₂[ζ]/(ζ⁴ + ζ + 1)'],
        [L('三轴等势纤维', 'Three-axis trace fibers'), `4096 → 64 → 8′\n${perCell[0]}:1  ·  ${octant.base.length}:1  ·  ${octant.vertices}:1`],
        [L('三深度微态', 'Three-depth microstates'), `${octant.vertices} = 8³ = ${octant.boundary} + ${octant.vertices - octant.boundary}\n169 = 13² · 343 = 7³`],
        [L('弗罗贝尼乌斯轨道与迹（十六进制）', 'Frobenius orbits and traces (hex)'),
          field.map((z) => `${z.orbit.map((n) => n.toString(16).toUpperCase()).join(' → ')}  |  ${z.to4} → ${z.to2}`).join('\n')]
      ];
    } else if (state.preset === unitID) {
      title = L('核—壳—喉原胞', 'Core, shell and throat');
      sub = model ? L('分层查看三个几何组成', 'Separate the three geometric layers') : 'S₁ = (T, B, Π₁₆→₄, Π₄→₂)';
      legend = [['cyan', L('8 核胞', '8 core cells')], ['violet', L('56 超椅壳胞', '56 shell cells')],
        ['magenta', L('三轴 4×4 喉道', 'Three 4×4 throats')]];
      rows = [
        [L('单尺度有限顶点—基胞标签商', 'Finite vertex–cell label quotient'), `${vertices.length} → ${cells.length} → ${octants.length}′`],
        [L('核胞与超椅壳胞', 'Core and superchair shell'), `{0₄, 3₄}³ = ${coreCount}\n${shellCounts.slice(1).join(' + ')} = ${shellCount}`],
        [L('顶点到基胞', 'Vertices per base cell'), `β₁₆(u,v) = ι₁₆(4u + v)\n${perCell[0]} : 1`],
        [L('选中母卦限 · 核 / 壳 / 顶点', 'Selected parent · core / shell / vertices'),
          `${octantName(octant.parent)} · ${octant.core} / ${octant.shell} / ${octant.vertices}\nq = ${octant.base.map((q) => q.toString(4).padStart(3, '0')).join(' ')}`],
        [L('各母卦限的聚合', 'Consolidation by parent octant'),
          octants.map((o) => `${octantName(o.parent)} · ${o.core} / ${o.shell} / ${o.vertices}`).join('\n')],
        [L('附核 / 附壳喉道顶点', 'Throat vertices attached to core / shell'), `${octants[0].vertices} / ${vertices.length - octants[0].vertices}`]
      ];
    } else if (state.preset === flowID) {
      const audit = convectionCassiniAudit();
      title = L('双向对流', 'Bidirectional convection');
      sub = model ? L('去相干内流与设 X 外流', 'Decoherence in, posit-X out') : '448 ⇄ 448 · ΔΦ = 0';
      legend = [['magenta', L('56→8 去相干', '56→8 decoherence')], ['cyan', L('8→56 设 X', '8→56 posit-X')], ['amber', '0xAAA']];
      rows = [
        [L('有向通道分区', 'Directed channel sectors'), `${channels.join(' + ')} = ${audit.total}`],
        [L('对称马尔可夫权重与均匀稳态', 'Symmetric Markov weights and uniform steady state'),
          `w(α,β) = w(β,α)\npα = 1/${audit.stationary[1]}  ·  ΔΦ = ${audit.netFlux}`],
        [L('卡西尼谐波锁', 'Cassini harmonic lock'),
          `${audit.cassini} = 8² + 1 = ${audit.cassiniFactors.join(' × ')}\n(${audit.tier2.join(', ')}) ↦ (${audit.harmonic.join(', ')})\n1 + 0x555 + 0xAAA = ${audit.harmonicTotal}`],
        [L('三轴迹掩码', 'Three-axis trace mask'),
          Object.entries(audit.masks).map(([word, mask]) => `H₁₂→₃(${word}) = ${mask}`).join('\n')]
      ];
    } else if (state.preset === registerID) {
      const audit = u64RegisterAudit(state.rings, state.header, state.incoming);
      title = L('五环寄存器', 'Five-ring register');
      sub = model ? L('环的次序从底部 r₀ 到顶部帧头', 'From bottom ring r₀ to the top header') : audit.packed;
      legend = [['cyan', L('选中环', 'Selected ring')], ['violet', L('环位 = 1', 'Ring bit = 1')], ['amber', L('帧头位 = 1', 'Header bit = 1')]];
      const step = state.lastStep;
      $('registerStep').textContent = step ? `h: ${step.before} ⊕ ${step.mask} = ${step.after} · r₄ = ${hex(step.evicted, 3)}` : '';
      rows = [
        [L('无损静态字', 'Lossless static word'), `5 × 12 + 4 = 64\n${audit.packed}\n${audit.decimal}`],
        [L('双向打包核对', 'Two-way packing check'), audit.roundTrip ? 'pack₆₄ ↔ unpack₆₄ ✓' : 'pack₆₄ ↔ unpack₆₄ ×'],
        [L('下一步 · 末环的迹异或进帧头', 'Next step · XOR the evicted ring’s trace into the header'),
          `H₁₂→₃(r₄) = ${audit.next.mask}\n${state.header} ⊕ ${audit.next.mask} = ${audit.next.header}`],
        [L('前驱 · 固定相容旧帧头 / 帧头自由', 'Predecessors · fixed compatible header / unrestricted'),
          `${audit.predecessorFibers.fixedCompatible}:1 / ${audit.predecessorFibers.unrestricted}:1\nh[3] = ${state.header >> 3} ${L('不变', 'invariant')}`]
      ];
    } else {
      const audit = spongeScaleAudit(state.scale, state.depth, state.parent);
      title = L(...names[state.scale]);
      sub = model ? L('三轴克莱因—Chair44 海绵', 'Three-axis Klein–Chair44 sponge') : '1/8 + 7/8 · Chair44';
      legend = state.scale === 'current'
        ? [['cyan', L('核', 'Core')], ['violet', L('超椅壳', 'Superchair shell')], ['magenta', L('喉道', 'Throats')]]
        : [['cyan', L('中央子椅', 'Central sub-chair')], ['violet', L('外侧七枚子椅', 'Seven outer sub-chairs')],
          ...(state.parent === 0 ? [] : [['amber', `v′ = ${octantName(state.parent)}`]])];
      rows = [
        [L('有限无修饰椅骨架', 'Finite unmarked chair skeleton'), `${audit.central} + ${audit.outer} = ${audit.counts.length}\n${audit.counts.length} × ${audit.counts[0]} = ${audit.chairCells}`],
        [L('当前观察尺度', 'Scale in view'), L(...names[state.scale])],
        [L('跨尺度衔尾归元', 'Cross-scale Ouroboros return'), `${vertices.length} ÷ ${audit.fiberSize} = 8′ → 64′ → 4096′`]
      ];
    }
    $('stageTitle').textContent = title;
    $('stageSub').textContent = sub;
    showLegend(legend);
    readouts(rows);
    $('clockHint').textContent = state.preset === phaseID
      ? L('进度 λ 在四相间连续推进', 'λ moves continuously through the four phases')
      : notes[state.preset][TRV.lang() === 'en' ? 1 : 0];
    choice.value = String(state.parent);
    $('microKey').textContent = L('青色 · 169 枚立方外层标签。紫色 · 343 枚内部标签。',
      'Cyan marks 169 outer-layer labels. Violet marks 343 interior labels.');
    showMicrostates();
  }

  function refresh() {
    $('phaseChips').hidden = state.preset !== phaseID;
    $('layerChips').hidden = state.preset !== unitID;
    $('stageStep').hidden = state.preset !== registerID;
    $('scaleChips').hidden = state.preset !== spongeID;
    $('tracePanel').hidden = ![phaseID, unitID, spongeID].includes(state.preset);
    $('registerPanel').hidden = state.preset !== registerID;
    phaseChips.set(state.phase, true);
    scaleChips.set(state.scale, true);
    lensChips.set(state.lens, true);
    $('layerChips').querySelectorAll('[data-layer]').forEach((b) => {
      b.setAttribute('aria-pressed', String(state.layers[b.dataset.layer]));
    });
    if (state.preset === registerID) updateRegisterFields();
    describe();
    visual.refresh();
  }

  const clock = kit.clock({
    range: $('lam'), play: $('play'), label: $('tau'), max: 4, rate: 0.29, step: 0.125,
    format: (t, max) => `λ ${(max === 4 ? t - Math.min(3, Math.floor(t)) : t).toFixed(2)}${max === 4 ? ` · ${Math.min(3, Math.floor(t)) + 1}/4` : ''}`,
    onChange(t) {
      const phase = state.preset === phaseID ? Math.min(3, Math.floor(t)) : state.phase;
      state.lambda = state.preset === phaseID ? t - phase : t;
      if (phase !== state.phase) {
        state.phase = phase;
        phaseChips.set(phase, true);
        describe();
      }
      visual.refresh();
    }
  });
  const cards = kit.cards($('presets'), {
    notes, noteEl: $('presetNote'), tour: $('tour'),
    onPick(id) {
      clock.pause();
      state.preset = id;
      state.phase = 0;
      state.lambda = 0;
      clock.setMax(id === phaseID ? 4 : 1, true);
      clock.set(0, true);
      Object.assign(visual.cam, { yaw: camera[0], pitch: camera[1], zoom: 1 });
      refresh();
    }
  });

  function setPreset(id) {
    if (PRESETS.includes(id)) cards.pick(id);
  }
  function setPhase(phase) {
    if (!unsigned(phase, 3)) return;
    if (state.preset !== phaseID) setPreset(phaseID);
    clock.pause();
    clock.set(phase);
  }
  function setScale(scale) {
    if (!scaleNames.includes(scale)) return;
    if (state.preset !== spongeID) setPreset(spongeID);
    state.scale = scale;
    state.depth = scaleNames.indexOf(scale) - 1;
    refresh();
  }
  function setLayer(layer, shown) {
    const name = layer === 'chair' || layer === 'chair44' ? 'shell' : layer === 'throats' ? 'throat' : layer;
    if (!Object.hasOwn(state.layers, name)) return;
    state.layers[name] = shown === undefined ? !state.layers[name] : Boolean(shown);
    refresh();
  }
  function setLens(lens) {
    if (lens !== 'exact' && lens !== 'model') return;
    state.lens = lens;
    $('lensPill').textContent = lens === 'model' ? 'MODEL' : 'NUM';
    refresh();
  }
  function stepRegister(incoming = state.incoming) {
    if (!unsigned(incoming, Number(RING_MASK))) return;
    if (state.preset !== registerID) setPreset(registerID);
    const next = shiftRegister(state.rings, state.header, incoming);
    state.lastStep = { before: state.header, after: next.header, evicted: next.evicted, mask: next.mask };
    state.rings = next.rings;
    state.header = next.header;
    state.incoming = incoming;
    state.focus = 0;
    refresh();
    return structuredClone(state.lastStep);
  }
  function setParam(key, value) {
    if (['lambda', 'lam', 'λ'].includes(key) && Number.isFinite(value)) {
      clock.pause();
      const t = Math.max(0, Math.min(1, value));
      if (state.preset === phaseID && t === 1 && state.phase < 3) {
        state.lambda = 1;
        clock.set(state.phase + 1 - Number.EPSILON * 4, true);
        visual.refresh();
      } else clock.set(t + (state.preset === phaseID ? state.phase : 0));
      return;
    }
    if (key === 'phase') return setPhase(value);
    if (key === 'scale') return setScale(value);
    if (key === 'lens') return setLens(value);
    if (key === 'octant') key = 'parent';
    if (key === 'rings' && validRings(value)) state.rings = [...value];
    else if (/^r[0-4]$/.test(key) && unsigned(value, Number(RING_MASK))) state.rings[Number(key[1])] = value;
    else {
      const max = { parent: 7, header: 15, incoming: 4095, focus: 5 }[key];
      if (!unsigned(value, max)) return;
      state[key] = value;
    }
    if (key === 'header' || key === 'rings' || /^r[0-4]$/.test(key)) {
      state.lastStep = null;
      if (key !== 'rings') state.focus = key === 'header' ? 5 : Number(key[1]);
    }
    refresh();
  }

  $('layerChips').addEventListener('click', (ev) => {
    const button = ev.target.closest('[data-layer]');
    if (button) setLayer(button.dataset.layer);
  });
  choice.addEventListener('change', () => setParam('parent', Number(choice.value)));
  $('microDetails').addEventListener('toggle', showMicrostates);
  $('incoming').addEventListener('change', (ev) => {
    setParam('incoming', ev.target.valueAsNumber);
    ev.target.value = state.incoming;
  });
  $('stageStep').addEventListener('click', () => stepRegister());
  $('rew').addEventListener('click', () => {
    clock.pause();
    clock.set(0);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clock.pause();
  });
  if (window.IntersectionObserver) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) clock.pause();
    }).observe(stage);
  }

  // Both languages live in each box. Copy the resolved links before the drawer can open.
  const drawerEl = $('drawer'), appEl = $('app'), infoBtn = $('infoBtn');
  function syncEvidence() {
    const boxes = [...$('evidence').querySelectorAll('.lean')].map((box) => {
      const copy = box.cloneNode(true);
      copy.removeAttribute('id');
      copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      return copy;
    });
    $('drawerEvidence').replaceChildren(...boxes);
  }
  syncEvidence();
  new MutationObserver(() => {
    if (!drawerEl.hidden) syncEvidence();
  }).observe($('evidence'), { childList: true, subtree: true, characterData: true, attributes: true });
  infoBtn.addEventListener('click', syncEvidence);
  TRV.drawer({ drawer: drawerEl, open: infoBtn, close: $('closeInfo') });

  function syncDrawerModal() {
    const wasInert = appEl.inert;
    appEl.inert = !drawerEl.hidden;
    if (!drawerEl.hidden) {
      appEl.setAttribute('aria-hidden', 'true');
    } else {
      appEl.removeAttribute('aria-hidden');
      // TRV.drawer tries to restore focus while the opener is still inert.
      if (wasInert) infoBtn.focus();
    }
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
  syncDrawerModal();
  document.addEventListener('keydown', (event) => {
    if (drawerEl.hidden || event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const targets = [...drawerEl.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')]
      .filter((el) => el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
    const first = targets[0], last = targets.at(-1);
    if (!targets.includes(document.activeElement) || document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }, true);

  TRV.onLang(refresh);
  TRV.hudFit();
  if (TRV.still) stage.classList.add('still');

  window.__VIZ_API__ = {
    getState: () => ({ ...structuredClone(state), lang: TRV.lang(), playing: clock.playing, lam: state.lambda,
      camera: { ...visual.cam } }),
    setPreset, setParam, setPhase, setScale, setLayer, stepRegister, setLens, setLang: TRV.setLang,
    renderNow: () => { visual.refresh(); paint.now(); },
    ouroborosPhaseAudit: (parent = state.parent) => ({ ...ouroborosPhaseAudit(parent), phase: state.phase, lambda: state.lambda }),
    systemS1Audit: () => ({ ...systemS1Audit(), layers: { ...state.layers } }),
    convectionCassiniAudit,
    u64RegisterAudit: (rings = state.rings, header = state.header, incoming = state.incoming) => u64RegisterAudit(rings, header, incoming),
    spongeScaleAudit: (scale = state.scale) => spongeScaleAudit(scale, scaleNames.indexOf(scale) - 1, state.parent),
    pack64, unpack64
  };
  window.TRV_THUMB = () => {
    setPreset(cards.initial(phaseID));
    if (state.preset === phaseID) setPhase(2);
    paint.now();
  };
  setPreset(cards.initial(phaseID));
}

if (typeof window !== 'undefined') mount();
