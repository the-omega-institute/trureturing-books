const TOWER = 'heterogeneous-stack-vs-isomorphic-chairtile64-tower';
const COMMUTE = 'one-to-two-renormalization-commutation-256';
const ROUGH = 'roughness-syndrome-adaptive-refinement';
const CASCADE = 'four-level-4096-cascade-4words-vs-64words';
const MATRIX = 'abstraction-as-rank-nullity-hierarchy-matrix';

const cells = Array.from({ length: 64 }, (_, i) => [i & 3, (i >> 2) & 3, i >> 4]);
const octants = Array.from({ length: 8 }, (_, i) => [i & 1, (i >> 1) & 1, i >> 2]);
const bit = (i) => 1n << BigInt(i);
const FULL = bit(64) - 1n;
const indexOf = (x, y, z) => x + 4 * y + 16 * z;
const windowBits = octants.map(([x, y, z]) => indexOf(x + 2, y + 2, z + 2));
const windowMask = windowBits.reduce((mask, index) => mask | bit(index), 0n);
const bodyMask = FULL ^ windowMask;
const octantOf = ([x, y, z]) => (x >> 1) + 2 * (y >> 1) + 4 * (z >> 1);
const octantMasks = octants.map((_, octant) => cells.reduce((mask, xyz, index) =>
  octantOf(xyz) === octant ? mask | bit(index) : mask, 0n));
const levelSizes = [16, 8, 4, 2];
const volume = levelSizes[0] ** 3;
const shellVolumes = levelSizes.map((side, i) => side ** 3 - (levelSizes[i + 1] ?? 0) ** 3);
const preExpansionWords = volume / cells.length;
const uniformL0Words = (2 * levelSizes[0]) ** 3 / cells.length;
const focusWords = levelSizes.length;
const wordRatio = (denseWords) => focusWords + ' / ' + denseWords + ' · ' + denseWords / focusWords + ' : 1';
const hex = (word, width = 2) => '0x' + word.toString(16).toUpperCase().padStart(width, '0');
const wordHex = (word) => hex(word, 16);
const octal = (addr) => '0o' + addr.toString(8);
const level = (i) => 'L' + '₀₁₂₃'[3 - i];

function pdep(value) {
  return windowBits.reduce((word, index, i) => value & (1 << i) ? word | bit(index) : word, 0n);
}
function pext(word) {
  return windowBits.reduce((value, index, i) => word & bit(index) ? value | (1 << i) : value, 0);
}
function inflate(value) {
  return octantMasks.reduce((word, mask, i) => value & (1 << i) ? word | mask : word, 0n);
}
function allFilled(word) {
  return octantMasks.reduce((value, mask, i) => (word & mask) === mask ? value | (1 << i) : value, 0);
}
function anyFilled(word) {
  return octantMasks.reduce((value, mask, i) => (word & mask) !== 0n ? value | (1 << i) : value, 0);
}
function roughness(word) {
  return anyFilled(word) ^ allFilled(word);
}

// Six simultaneous face neighbors. Mask each source face before its shift to prevent row/slab wrap.
function stepChair64(wall, word) {
  const east = (word & 0x7777777777777777n) << 1n;
  const west = (word & 0xEEEEEEEEEEEEEEEEn) >> 1n;
  const north = (word & 0x0FFF0FFF0FFF0FFFn) << 4n;
  const south = (word & 0xFFF0FFF0FFF0FFF0n) >> 4n;
  const up = (word & 0x0000FFFFFFFFFFFFn) << 16n;
  const down = word >> 16n;
  return (word | east | west | north | south | up | down) & (FULL ^ wall);
}

const trials = Array.from({ length: 256 }, (_, initial) => {
  const parent = [pdep(initial)];
  parent.push(stepChair64(0n, parent[0]));
  const child = [inflate(initial)];
  child.push(stepChair64(0n, child[0]));
  child.push(stepChair64(0n, child[1]));
  return { parent, child, macro: pext(parent[1]), all: allFilled(child[2]), any: anyFilled(child[2]) };
});
const matches = trials.filter(({ macro, all }) => macro === all).length;
const divergences = trials.filter(({ macro, any }) => macro !== any).length;
const uniform = trials.filter(({ child }, initial) =>
  allFilled(child[0]) === initial && anyFilled(child[0]) === initial && roughness(child[0]) === 0).length;

function runToWindow(seed) {
  let word = seed;
  while (pext(word) === 0) word = stepChair64(0n, word);
  return word;
}
const traps = [runToWindow(1n)];
while (traps.length < 3) traps.push(runToWindow(inflate(pext(traps.at(-1)))));

function cascade(fault, projection) {
  const wall = octantMasks[fault];
  const waves = [inflate(pext(traps.at(-1))) & (FULL ^ wall)];
  for (let tick = 0; tick < 3; tick++) waves.push(stepChair64(wall, waves.at(-1)));
  const micro = waves.at(-1);

  const healed = anyFilled(micro);
  const summaries = [];
  const written = [];
  let window = healed;
  for (let i = traps.length - 1; i >= 0; i--) {
    const trap = traps[i];
    // The entry/exit rule acts only at L₃, after the existential L₂ write.
    if (projection === 'corners' && i === 0) window = pext(trap) | (pext(written.at(-1)) & 0x80);
    const merged = (trap & bodyMask) | pdep(window);
    summaries.push(window);
    written.push(merged);
    if (i === 0) break;
    if (projection === 'all') window = allFilled(merged);
    else window = projection === 'any' || projection === 'corners' ? anyFilled(merged) : pext(merged);
  }
  return { wall, waves, micro, rough: roughness(micro), healed, summaries, written };
}

const parentAddress = 0o7521;
const childAddress = (sub, addr = parentAddress) => (addr << 3) | sub;
const collapseAddress = (addr) => addr >>> 3;
function addressAt(depth) {
  let addr = parentAddress;
  for (let i = 0; i < depth; i++) addr = childAddress(state.sub, addr);
  return addr;
}
const casFrames = 6;
const matrixModels = [
  {
    name: ['软件抽象', 'Software abstraction'], source: ['64 个微格', '64 voxels'], target: ['8 位窗口', '8 window bits'],
    equation: '64 → 8', keep: ['每个卦限的 1 位摘要', 'One summary bit per octant'],
    hide: ['卦限内部的排布', 'Arrangement within an octant'],
  },
  {
    name: ['OQR-0 锥折叠', 'OQR-0 cone folding'], source: ['两个逻辑锥', 'Two logic cones'], target: ['共享代表', 'Shared gate'],
    equation: 'Posit[X] → EvalMerge6', keep: ['合法切集上的相同真值表', 'Equal truth tables on a legal cut'],
    hide: ['不同的内部 NAND 路径', 'Different internal NAND paths'],
  },
  {
    name: ['OKSG 投影', 'OKSG projection'], source: ['12 维定义域', '12D domain'], target: ['3 维像空间', '3D image'],
    equation: '12 = 3 + 9', keep: ['秩 3 · 可见方向', 'Rank 3 · image directions'],
    hide: ['零化度 9 · 核方向', 'Nullity 9 · kernel directions'],
  },
];
const presets = {
  [TOWER]: {
    still: 0, end: 3, control: 'towerControls', title: ['同构尺度塔', 'The isomorphic tower'],
    note: ['每层都用同一块位板。沿青色窗口下行。', 'Each cyan window opens onto the same bitboard at a finer scale.'],
    caption: ['每个青色角窗都通向同一结构 · [2,4)³', 'The same tile inside each [2,4)³ corner'],
    legend: [['vi', '56 位榫身', '56-bit Chair44'], ['cy', '8 位窗口', '8-bit window'], ['mg', '翻译', 'Translation']],
  },
  [COMMUTE]: {
    still: 2, end: 2, control: 'commuteControls', title: ['一拍与两拍', 'One tick versus two'],
    note: ['母层走一拍，子层走两拍。全满的卦限与母层窗口逐位相同。', 'After two child ticks, full octants match the one-tick parent window.'],
    caption: ['无墙 · L¹ ≤ 2 · ∀ 一致 256/256 · ∃ 分歧 72/256', 'No wall · L¹ ≤ 2 · ∀ matches 256/256 · ∃ differs in 72/256'],
    legend: [['am', '初态', 'Seed'], ['vi', '第一拍', 'Tick 1'], ['cy', '第二拍', 'Tick 2'], ['mg', '未满', 'Partial']],
  },
  [ROUGH]: {
    still: 1, end: 1, control: 'roughControls', title: ['粗糙度与按需细化', 'Roughness and refinement'],
    note: ['凿穿一个微格。只有所在卦限的两种粗粒化结果不同。', 'One missing voxel makes the two readings disagree in just one octant.'],
    caption: ['Σrough = Coarsen∃ ⊕ Coarsen∀', 'Σrough = Coarsen∃ ⊕ Coarsen∀'],
    legend: [['cy', '微格', 'Voxel'], ['mg', '唤醒卦限', 'Awake octant']],
  },
  [CASCADE]: {
    still: casFrames, end: casFrames, control: 'cascadeControls', title: ['四级陷阱与写回', 'Four levels and writeback'],
    note: ['下行到 L₀，绕过故障墙，再沿三个窗口回写。', 'At L₀ the wave skirts the wall. Three windows carry the result back.'],
    caption: ['展开前三层壳网格 16³ = 4096 · 4 个活跃字 / 64 字', 'Pre-expansion three-shell grid 16³ = 4096 · 4 active / 64 words'],
    legend: [['cy', '波前与写回', 'Wave & return'], ['mg', '故障墙', 'Wall'], ['am', '当前层', 'Focus']],
  },
  [MATRIX]: {
    still: 0, end: 2, control: 'matrixControls', title: ['抽象与秩–零化度', 'Abstraction and rank–nullity'],
    note: ['三种投影保留哪些信息，又折叠了哪些自由度？', 'Which directions survive each projection? Which ones disappear?'],
    caption: ['不同的内部状态可以给出同一个输出', 'Different interiors can give the same output'],
    legend: [['cy', '保留', 'Retained'], ['vi', '内部自由度', 'Interior freedom'], ['am', '选中模型', 'Selected model']],
  },
};

const { kit, L } = window.TRV;
const $ = (id) => document.getElementById(id);
const stage = $('stage');
const setText = (id, value) => { $(id).textContent = value; };
const camera = { yaw: -0.52, pitch: 0.46, zoom: 1 };
const defaults = { sub: 5, initial: 1, defect: 34, inject: true, fault: 5, projection: 'any' };
const state = { preset: TOWER, ...defaults };
let trace = cascade(state.fault, state.projection);
let field = 0n;
let frame = 0;

let position = 0;
const P = TRV.palette;
const { add, scale, sub } = kit.v3;
const corners = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const faces = [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
const boxFaces = cells.flatMap((_, i) => faces.map(face => face.map(n => n + 8 * i)));
const flags = cells.map((_, i) => bit(i));

// One indexed sequence of six faces per cell. A hit retains the exact bit index, including in exploded views.
function boxes(id, list, rim = P.dim) {
  const vertices = [], colors = [];
  for (const [center, size, color] of list) {
    const [x, y, z] = center;
    const [w, h, d] = Array.isArray(size) ? size : [size, size, size];
    for (const [a, b, c] of corners) vertices.push([x + a * w / 2, y + b * h / 2, z + c * d / 2]);
    for (let i = 0; i < faces.length; i++) colors.push(color);
  }
  sc.poly(id, { vertices, faces: boxFaces.slice(0, colors.length) }, { colors, edges: rim });
}

// Place each board's origin in the stage plane. Only the local axes orbit, so the boards
// cannot swap sides or obscure one another. Compute the projected envelope before fitting.
function bounds(H) {
  const title = stage.querySelector('.hud-tl'), result = stage.querySelector('.hud-bl');
  const top = TRV.thumbMode ? 6 : title.offsetTop + title.offsetHeight + 8;
  const bottom = TRV.thumbMode ? H - 6 : result.offsetTop - 8;
  stage.style.setProperty('--scene-top', top + 'px');
  stage.style.setProperty('--scene-bottom', H - bottom + 'px');
  return { top, bottom, height: bottom - top };
}

function layout() {
  const { top, bottom, height } = bounds(sc.H);
  const width = sc.W;
  const basis = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => sc.p(axis));
  const right = basis.map(p => (p[0] - sc.cx) / sc.unit);
  const down = basis.map(p => (p[1] - sc.cy) / sc.unit);
  const extent = v => v.reduce((s, n) => s + Math.abs(n), 0);
  const ex = extent(right), ey = extent(down);
  const fit = (w, h) => Math.min(w / ex, h / ey) / sc.unit * sc.cam.zoom;
  const at = (x, y) => {
    const k = Math.max(1, sc.cam.zoom);
    const dx = (x - sc.cx) * k;
    const dy = (y - (top + bottom) / 2) * k + (top + bottom) / 2 - sc.cy;
    return scale(add(scale(right, dx), scale(down, dy)), 1 / sc.unit);
  };
  const label = (id, x, y, text, cls = 'lane') => {
    if (!TRV.thumbMode && sc.cam.zoom <= 1.06) sc.tag(id, [x, y], text, cls, { screen: true });
  };
  const band = TRV.thumbMode ? 0 : width < 510 ? 24 : 30;
  return { top, width, height, band, fit, at, label, ex, ey };
}

const shift = (p, d) => add(p, [d, d, d]);
const mix = (a, b, t) => add(a, scale(sub(b, a), t));
const clamp01 = t => kit.clamp(t, 0, 1);
const count = word => word.toString(2).replaceAll('0', '').length;
const distance = (a, b) => a.reduce((n, v, i) => n + Math.abs(v - b[i]), 0);
const neighbors = cells.map(a => cells.flatMap((b, i) => distance(a, b) === 1 ? [i] : []));
const centers = (center, span) => octants.map(xyz => add(center, scale(xyz.map(v => v - 0.5), span)));
const tube = (id, path, color, width, alpha = 1) =>
  sc.tube(id, path, { color, width, alpha, glow: 0.65, pick: false, occlude: false });
const bead = (key, p, color, radius, alpha = 1) =>
  sc.bead(p, { key, color, r: radius / sc.lw, alpha, glow: 0.24 });

function cage(key, center, size, color, alpha = 0.055, bright = false) {
  const vertices = corners.map(dir => add(center, scale(dir, size / 2)));
  sc.poly(key, { vertices, faces }, { color, alpha, edges: color, pick: false });
  if (bright) {
    for (const [i, face] of faces.slice(0, 2).entries()) {
      tube(key + '-rim-' + i, [...face, face[0]].map(j => vertices[j]), color, 2.2);
    }
    for (let i = 0; i < 4; ++i) tube(key + '-edge-' + i, [vertices[i], vertices[i + 4]], color, 1.8);
  }
}

// Each cell keeps its six raycast faces, also when the selected cell is empty.
function lattice(id, center, size, style, glass, gap = 1) {
  const pitch = size / (4 + gap);
  const groups = centers(center, pitch * (2 + gap));
  const points = cells.map(xyz => add(groups[octantOf(xyz)], scale(xyz.map(v => (v & 1) - 0.5), pitch)));
  groups.forEach((point, i) => cage(id + '-cage-' + i, point, pitch * 1.94, ...glass(i)));
  const list = points.map((point, i) => {
    const [color, diameter] = style(i);
    return [point, pitch * diameter, color];
  });
  boxes(id, list, false);
  return { points, groups, pitch };
}

function drawStack(view, width, y, h) {
  const { at, fit, label } = view;
  const names = L(['应用', '语言', '系统', '指令', '电路'], ['App', 'Lang', 'OS', 'ISA', 'Logic']);
  const step = h / names.length;
  const size = fit(width * 0.61, step * 1.8);
  const x = width * 0.65;
  const plates = [];
  names.forEach((name, i) => {
    const cy = y + (i - 2) * step;
    const p = at(x, cy);
    const n = [1, 3, 2, 4, 5][i];
    const unit = size / n;
    for (let j = 0; j < n * n; j++) {
      const dx = j % n - (n - 1) / 2, dy = Math.floor(j / n) - (n - 1) / 2;
      plates.push([add(p, scale([dx, dy, 0], unit)), [unit * 0.86, unit * 0.86, size * 0.13],
        i % 2 ? P.dim : P.sigma]);
    }
    label('layer-' + i, width * 0.18, cy, name, 'layer');
    if (i) {
      const join = cy - step / 2;
      sc.arrow(at(width * 0.18, join - step * 0.19), at(width * 0.18, join + step * 0.19),
        { color: P.magenta, width: 1.8, headSize: 6 });
    }
  });
  boxes('stack', plates, P.dim);
}

function drawTower(view) {
  const { top, width, height, band, fit, at, label } = view;
  const left = width * 0.3, x = (width + left) / 2;
  const h = height - 2 * band, y = top + height / 2;
  const base = fit(width * 0.66, h * (width > 2.3 * height ? 1.08 : 0.98));
  const focus = Math.floor(position);
  drawStack(view, left, y, Math.min(h, width * 0.85));
  label('stack', left * 0.55, top + 12, L('四次翻译', '4 translations'));
  label('tower', x, top + 12, level(focus) + '  ·  ChairTile64', 'lane active');
  const prev = addressAt(Math.min(focus, 2));
  label('shift', width / 2, top + height - 12,
    octal(prev) + '  ↔  ' + octal(childAddress(state.sub, prev)) + '   ·   ' + state.sub.toString(2).padStart(3, '0') + '₂', 'shift');

  // Every level shares the same positive corner. Doubling the scale and moving
  // the origin half a side carries the child's centre exactly onto the focus.
  const corner = shift(at(x, y), base / 2);
  for (let i = focus; i < levelSizes.length; ++i) {
    const size = base * 2 ** (position - i);
    const center = shift(corner, -size / 2);
    const pitch = size / 4;
    const portal = shift(center, pitch);
    const outgoing = Math.max(0, position - i);
    const fade = 1 - TRV.smooth(clamp01(outgoing * 1.55));
    const depth = clamp01(i - position);
    if (fade <= 0) continue;
    const child = i < 3;
    const points = cells.map(xyz => add(center, scale(xyz.map(v => v - 1.5), pitch)));
    const rgb = TRV.rgb.violet.map((v, k) => Math.round(255 * (v + (TRV.rgb.cyan[k] - v) * depth)));
    const body = 'rgb(' + rgb.join(',') + ')';
    if (i === focus && outgoing < 0.2) {
      const shell = corners.map(v => add(center, scale(v, size * 0.455)));
      for (const face of faces.slice(0, 2)) sc.line(face.map(k => shell[k]), { close: true, color: P.violet, alpha: 0.42 * (1 - outgoing / 0.2) });
      for (let j = 0; j < 4; j++) sc.line([shell[j], shell[j + 4]], { color: P.violet, alpha: 0.42 * (1 - outgoing / 0.2) });
    }
    points.forEach((p, j) => {
      const window = (flags[j] & windowMask) !== 0n;
      if (window && child) return;
      const r = pitch * sc.unit * ((width > height * 2.3 ? 0.363 : 0.315) - depth * 0.071);
      const [px, py] = sc.p(p);
      const inset = Math.min(px - left, py - top - band, top + height - band - py);
      const alpha = outgoing ? fade * clamp01(inset / r) : 1;
      if (alpha > 0) bead('cell-' + i + '-' + j, p, window ? P.cyan : body, r, alpha);
    });
    // A pickable portal coincides with the next lattice's bounding box.
    const vertices = corners.map(dir => add(portal, scale(dir, pitch)));
    sc.poly('portal-' + i, { vertices, faces }, { color: P.cyan, alpha: 0.08 * fade, edges: false });
    if (i <= focus + 1) {
      for (const [j, face] of faces.slice(0, 2).entries()) {
        tube('rim-' + i + '-' + j, [...face, face[0]].map(k => vertices[k]), P.cyan, 2.7, fade);
      }
      for (let j = 0; j < 4; j++) tube('rail-' + i + '-' + j, [vertices[j], vertices[j + 4]], P.cyan, 2.2, fade);
    }
  }
}

function waves(points, words, t) {
  for (let k = 1; k < words.length; k++) {
    const u = clamp01(t - k + 1);
    if (!u) continue;
    const fresh = words[k] ^ words[k - 1];
    flags.forEach((f, i) => {
      if (!(f & fresh)) return;
      const j = neighbors[i].find(n => flags[n] & words[k - 1]);
      const end = mix(points[j], points[i], u);
      const color = k === 1 ? P.violet : P.cyan;
      tube('path-' + i, [points[j], end], color, k === 1 ? 3.2 : 2.4);
      if (u < 1) bead('pulse-' + i, end, color, 3.5);
    });
  }
}

function witnesses(seed) {
  const sources = octants.filter((_, i) => seed & (1 << i));
  const distances = octants.map(o => Math.min(...sources.map(p => distance(o, p))));
  const face = distances.indexOf(1), diagonal = distances.indexOf(2);
  if (diagonal < 0) return { face };
  const outer = indexOf(...octants[diagonal].map(v => v * 3));
  const inner = indexOf(...octants[diagonal].map(v => v + 1));
  const d = i => Math.min(...cells.flatMap((p, j) => flags[j] & trials[seed].child[0] ? [distance(cells[i], p)] : []));
  return { face, diagonal, inner, outer, near: d(inner), far: d(outer) };
}

function drawCommute({ top, height, width, band, label, at, fit }) {
  const { parent, child } = trials[state.initial];
  const t = Math.floor(position), macro = pext(parent[Math.min(1, t)]);
  const word = child[t], full = allFilled(word), partial = roughness(word);
  const { face, diagonal, inner, outer, near, far } = witnesses(state.initial);
  const h = height - 2 * band, y = top + height / 2;
  const narrow = width < h * 1.12;
  const px = width * (narrow ? 0.28 : 0.187), cx = width * (narrow ? 0.56 : 0.67);
  const py = narrow ? top + band + h * 0.18 : y;
  const cy = narrow ? y + h * 0.16 : y;
  const parentSize = fit(width * 0.30, h * (narrow ? 0.34 : 0.8));
  const size = fit(width * (narrow ? 0.78 : 0.61), h * (narrow ? 0.66 : 0.98));
  const sites = centers(at(px, py), parentSize * 0.6);
  const hot = i => state.initial & (1 << i);
  label('parent-label', px, top + 12, L('母层', 'Parent') + ' · ' + Math.min(t, 1));
  label('child-label', narrow ? width * 0.74 : cx, top + 12, L('子层', 'Child') + ' · ' + t);
  cage('parent-window', at(px, py), parentSize, P.violet);
  boxes('parent', sites.map((p, i) => [p, parentSize * 0.36, hot(i) ? P.amber : macro & (1 << i) ? P.cyan : P.faint]), P.dim);
  sites.forEach((p, i) => {
    if (hot(i)) return;
    const source = octants.findIndex((q, j) => hot(j) && distance(q, octants[i]) === 1);
    if (source >= 0 && position > 0) tube('parent-step-' + i, [sites[source], mix(sites[source], p, Math.min(position, 1))], P.cyan, 3);
  });
  const { points, groups, pitch } = lattice('child', at(cx, cy), size, i => {
    const f = flags[i];
    if (child[0] & f) return [P.amber, 0.65];
    if (!(word & f)) return [P.dim, 0.33];
    return [child[1] & f ? P.violet : P.cyan, 0.61];
  }, i => {
    if (full & (1 << i)) return [P.cyan, 0.105, i === face];
    return partial & (1 << i) ? [P.magenta, 0.06] : [P.dim];
  });
  waves(points, child, position);
  if (face >= 0) {
    const n = count(word & octantMasks[face]);
    const dest = at(width * 0.24, top + height - band);
    sc.line([groups[face], dest], { color: P.cyan, width: 1.6, alpha: 0.68 });
    label('face', width * 0.24, top + height - 12, L('共面', 'Face') + '  ' + n + '/8', 'shift');
    if (t === 2) {
      const anchor = add(sites[face], scale(sc.facing(), parentSize * 0.32));
      sc.line([anchor, groups[face]], { color: P.cyan, width: 1.6, dash: [4, 5], alpha: 0.74 });
      sc.ring(anchor, { r: parentSize * sc.unit * 0.105, color: P.cyan });
    }
  }
  if (diagonal != null) {
    for (const i of [inner, outer]) sc.ring(points[i], { key: 'distance-' + i, color: P.magenta, r: Math.max(4, pitch * sc.unit * 0.47) });
    sc.line([points[inner], points[outer]], { color: P.magenta, dash: [3, 4], width: 2 });
    sc.line([points[outer], at(width * 0.72, top + height - band)], { color: P.magenta, alpha: 0.75 });
    label('diagonal', width * 0.72, top + height - 12, L('内角 ', 'Inner ') + near + L(' · 外角 ', ' · outer ') + far + ' > 2', 'fault');
  }
}

function drawRough({ top, height, width, band, at, fit, label }) {
  const syndrome = roughness(field), slot = octantOf(cells[state.defect]);
  const h = height - band, x = width * 0.5, y = top + band + h * 0.535;
  const size = fit(width * 0.93, h * 0.93);
  const { points, pitch } = lattice('micro', at(x, y), size, i =>
    [field & flags[i] ? P.cyan : P.faint, field & flags[i] ? 0.66 : 0],
    i => syndrome & (1 << i) ? [P.magenta, 0.14, true] : [P.dim, 0.045], 0.98);
  const span = Math.min(width * 0.86, h * 1.28);
  const row = octants.map((_, i) => at(x + (i - 3.5) * span / 8, top + band + h * 0.032));
  const r = Math.min(9, span * 0.023);
  row.forEach((p, i) => {
    const active = syndrome & (1 << i);
    label('slot-' + i, sc.p(p)[0], top + 11, String(i), active ? 'fault' : 'level');
    if (active) bead('awake', p, P.magenta, r);
    else sc.ring(p, { r: r * 0.76, color: P.dim });
  });
  if (!syndrome) return;
  const hole = points[state.defect], radius = pitch * sc.unit * 0.44;
  // The transparent picking hull keeps a second tap on the void reversible.
  sc.poly('hole', { vertices: corners.map(v => add(hole, scale(v, pitch * 0.33))), faces },
    { color: P.magenta, alpha: 0.025, edges: false });
  sc.ring(hole, { key: 'void', r: radius, color: P.magenta });
  tube('elevator', [hole, row[slot]], P.magenta, 3);
  tube('elevator-halo', [hole, row[slot]], P.magenta, 10, 0.15);
}

function ghostGrid(center, size) {
  // 4 × 4 × 4 word cells. Each line serves all four collinear cells.
  for (let axis = 0; axis < 3; axis++) {
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) {
      const ends = [-2, 2].map(k => {
        const v = [a, b];
        v.splice(axis, 0, k);
        return add(center, scale(v, size / 4));
      });
      sc.line(ends, { color: P.dim, width: 1.2, alpha: 0.25 });
    }
  }
}

function drawCascade({ top, height, width, at, label, fit, band }) {
  const x = width * 0.26, y = top + height / 2;
  const h = height - band;
  const compact = width < h * 1.2;
  const focus = Math.min(frame, casFrames - frame);
  const small = fit(width * (compact ? 0.24 : 0.22), h * 0.29);
  const big = fit(width * (compact ? 0.78 : 0.55), h * (compact ? 0.63 : 0.94));
  const last = at(width * (compact ? 0.54 : 0.70), y + (compact ? h * 0.19 : band / 2));
  const targets = [];
  ghostGrid(at(width * 0.5, y + band / 2), fit(width * 0.94, h * 0.96));
  for (let i = 0; i < 3; ++i) {
    const cx = compact ? width * (i + 0.5) / 3 : x;
    const cy = top + band + h * (compact ? 0.145 : (i + 0.5) / 3);
    const p = at(cx, cy);
    const written = frame >= casFrames - i;
    const word = written ? trace.written[2 - i] : traps[i];
    const pending = frame < i;
    const port = shift(p, small / 4);
    targets.push(port);
    const name = level(i) + (pending ? '' : ' ' + hex(pext(word)));
    label('level-' + i, compact ? cx : width * 0.074, compact ? top + 12 : cy, name, i === focus ? 'active' : 'level');
    cage('crystal-' + i, p, small, P.violet, 0.08);
    cage('throat-' + i, port, small / 2, P.cyan, 0.15);
    boxes('cascade-' + i, cells.map((xyz, j) => {
      const on = !pending && word & flags[j];
      const pos = add(p, scale(xyz.map(v => v - 1.5), small / 4));
      return [pos, small * (on ? 0.154 : 0.072), !on ? P.dim : flags[j] & windowMask ? P.cyan : P.violet];
    }), false);
  }
  const tick = clamp01(position - 2) * 3;
  const word = position < 2 ? 0n : trace.waves[Math.floor(tick)];
  const { points, groups } = lattice('cascade-3', last, big, i => {
    if (flags[i] & trace.wall) return [P.magenta, 0.58];
    return flags[i] & word ? [P.cyan, 0.55] : [P.dim, 0.27];
  }, i => i === state.fault ? [P.magenta, 0.29, true] : [P.dim, 0.045]);
  waves(points, trace.waves, tick);
  targets.push(groups[7]);
  const byte = anyFilled(word);
  label('level-3', compact ? width * 0.52 : width * 0.69, compact ? top + height - 10 : top + 12,
    'L₀  ' + hex(byte) + '   ·   ' + count(byte) + '/8' + '   ·   Σ ' + hex(roughness(word)), focus === 3 ? 'active' : 'shift');
  for (let i = 0; i < 3; ++i) {
    const a = targets[i], b = targets[i + 1];
    const back = position >= 3;
    const t = back ? clamp01(position - (5 - i)) : clamp01(position - i);
    const color = back && t > 0 ? P.cyan : P.violet;
    tube('link-' + i, [a, b], color, 2.8, 0.88);
    tube('halo-' + i, [a, b], color, 9, 0.12);
    const from = back ? b : a, to = back ? a : b;
    sc.arrow(mix(from, to, 0.39), mix(from, to, 0.58), { color, width: 3, headSize: 10 });
    if (t > 0 && t < 1) bead('write-' + i, mix(from, to, t), P.amber, 7);
  }
}

// A legal six-input example. Different bracketings of NAND-based conjunction
// produce the same truth table on all assignments of the common cut.
const wires = 6;
const cutStates = 2 ** wires;
const nand = (a, b) => !(a && b);
const and = (a, b) => nand(nand(a, b), nand(a, b));
const equalRows = Array.from({ length: cutStates }, (_, i) => {
  const inputs = Array.from({ length: wires }, (_, j) => Boolean(i & (1 << j)));
  return inputs.reduce(and) === inputs.reduceRight(and);
}).filter(Boolean).length;
const rank = Math.log2(octants.length);
const nullity = Math.log2(volume) - rank;
const fiber = 2 ** nullity;
let matrixRows;
function drawMatrix() {
  const cv = $('cv'), width = cv.clientWidth, height = cv.clientHeight;
  const { top, height: h } = bounds(height);
  const g = kit.plot(cv, { x: [0, width], y: [height, 0], pad: [0, 0, 0, 0] });
  const tight = width < 510, margin = tight ? 10 : 24;
  const lane = h / 3, u = Math.min(1, width / 600, lane / 108);
  matrixRows = { top, lane };
  const names = [L('模块封装', 'Module'), 'OQR-0', 'OKSG'];
  const inputs = [L('64 个微格', '64 voxels'), L('6 根切线', '6 cut wires'), L('4096 态', '4096 states')];
  const outputs = [L('8 位', '8 bits'), L('共用 1 门', '1 gate'), '12 = 3 + 9  ·  ' + L('8 个像', '8 images')];
  const labels = ['8 × 8', equalRows + ' / ' + cutStates, '8 × ' + fiber];
  const wire = (x, y, x1, y1, color, w, alpha = 1) => {
    const c = g.ctx, d = (x1 - x) * 0.51;
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x + d, y, x1 - d, y1, x1, y1);
    c.strokeStyle = color;
    c.lineWidth = w;
    c.globalAlpha = alpha;
    c.stroke();
    c.globalAlpha = 1;
  };
  for (let row = 0; row < 3; row++) {
    const y0 = top + row * lane, y = y0 + lane / 2 + 9;
    const active = row === frame, size = tight ? 11 : 14;
    const a = width * 0.12, b = width * 0.84, mid = width / 2;
    const gap = Math.max(3, Math.min(18, (lane - 34) / 8));
    if (active) {
      g.rect(margin, y0 + 2, width - margin, y0 + lane - 2, P.amber, { alpha: 0.055 });
      g.rect(margin, y0 + 3, margin + 3, y0 + lane - 3, P.amber, { alpha: 1 });
    }
    g.text(margin + 10, y0 + 13, names[row] + '  ·  ' + inputs[row], active ? P.amber : P.ink, { size, align: 'left', face: 'body' });
    g.text(width - margin - 10, y0 + 13, outputs[row], P.cyan, { size, align: 'right', face: 'body' });
    if (row === 1) {
      // The same six cut wires feed both cones. Equality on 2^6 assignments permits one representative.
      for (let j = 0; j < wires; j++) {
        const v = y + (j - 2.5) * gap * 1.26;
        for (const sign of [-1, 1]) wire(a, v, width * 0.37, y + sign * gap * 2, P.violet, 2.3);
        g.dot(a, v, P.violet, Math.min(4, gap * 0.46));
      }
      for (const sign of [-1, 1]) {
        const v = y + sign * gap * 2;
        wire(width * 0.37, v, b, y, P.cyan, 3.6);
        g.dot(width * 0.37, v, P.violet, Math.min(8, gap));
      }
      g.dot(b, y, P.cyan, 9 * u, { glow: 9 });
    } else {
      const dx = Math.min(20, width * 0.027);
      for (let i = 0; i < 8; i++) {
        const v = y + (i - 3.5) * gap;
        const target = y + (i - 3.5) * gap * 0.83;
        if (row === 0) {
          for (let j = 0; j < 8; j++) g.dot(a + j * dx, v, P.violet, Math.min(5.6, gap * 0.4));
        } else {
          // One band per fiber, 64 columns of eight states within each band.
          const w = 7 * dx / 64, dy = gap * 0.095;
          g.ctx.fillStyle = P.violet;
          for (let j = 0; j < fiber; j++) g.ctx.fillRect(a + (j % 64) * w, v + ((j >> 6) - 4) * dy, w * 0.76, dy * 0.89);
        }
        wire(a + 7 * dx + 6, v, b, target, P.cyan, row === 2 ? gap * 0.5 : Math.max(2, gap * 0.24));
        g.dot(b, target, P.cyan, Math.min(5, gap * 0.34), { glow: 4 });
      }
    }
    const x = mid + width * 0.055;
    g.rect(x - 37, y - 10, x + 37, y + 10, P.void, { alpha: 1 });
    g.text(x, y, labels[row], P.ink, { align: 'center', size });
  }
}

function trendData() {
  switch (state.preset) {
    case TOWER:
      return [L('各层有效微格数', 'Voxels per shell'), levelSizes.map((_, i) => level(i)), shellVolumes, position];
    case COMMUTE: {
      const { child } = trials[state.initial];
      return [L('全满与已触及的卦限', 'Full vs reached octants'), ['0', '1', '2'],
        child.map(w => count(allFilled(w))), position, child.map(w => count(anyFilled(w)))];
    }
    case ROUGH:
      return [L('每个卦限的填充数', 'Occupancy by octant'), octants.map((_, i) => String(i)),
        octantMasks.map(m => count(field & m)), octantOf(cells[state.defect])];
    case CASCADE:
      return [L('窗口亮位数', 'Active window bits'), ['L₃', 'L₂', 'L₁', 'L₀', 'L₁', 'L₂', 'L₃'],
        [...traps.map(pext), trace.healed, ...trace.summaries].map(count), position];
    default:
      return [L('每条纤维的状态数', 'States per fiber'), ['0 bit', '3 bit', '6 bit', '9 bit'], [1, 8, 64, fiber], 3];
  }
}

function drawTrend() {
  const cv = $('trend');
  if (!cv.clientWidth) return;
  const [title, labels, values, focus, other] = trendData();
  const max = Math.max(...values, ...(other || []), 8);
  const g = kit.plot(cv, { x: [0, labels.length - 1], y: [0, max], pad: [32, 32, 14, 20] });
  const i = Math.floor(focus);
  setText('trendTitle', title);
  setText('trendValue', other ? '∀ ' + values[i] + '   ∃ ' + other[i] : labels[i] + ' · ' + values[i]);
  const pts = v => v.map((n, j) => [j, n]);
  g.hline(0, P.dim, { alpha: 0.5 });
  if (other) g.line(pts(other), P.magenta, { dash: [5, 4], width: 2 });
  g.area(pts(values), P.cyan, { base: 0, alpha: 0.10 });
  g.line(pts(values), P.cyan, { width: 2 });
  g.vline(focus, P.amber, { alpha: 0.6 });
  labels.forEach((s, j) => {
    const color = i === j ? P.amber : P.cyan;
    if (other) g.dot(j, other[j], P.magenta, 3);
    g.dot(j, values[j], color, i === j ? 4 : 3);
    g.text(j, 0, s, i === j ? color : P.ink, { align: 'center', dy: 12 });
    g.text(j, values[j], String(values[j]), color, { align: 'center', dy: -9 });
  });
}

const scenes = { [TOWER]: drawTower, [COMMUTE]: drawCommute, [ROUGH]: drawRough, [CASCADE]: drawCascade };
const paint = kit.painter(() => {
  const solid = state.preset !== MATRIX;
  sc.active(solid);
  stage.classList.toggle('still', !solid || TRV.still);
  TRV.hudFit();
  if (solid) {
    sc.begin();
    scenes[state.preset](layout());
    sc.end();
  } else drawMatrix();
  drawTrend();
}, [stage, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
const sc = kit.solid(stage, { canvas: $('cv'), ...camera, onChange: paint, onPick: () => state.preset === MATRIX });

function rows(entries, exact = []) {
  writeRows('readouts', entries);
  writeRows('words', exact);
}

function writeRows(target, entries) {
  $(target).replaceChildren(...entries.map(([id, name, value], i) => {
    const group = document.createElement('div');
    const term = document.createElement('dt');
    const definition = document.createElement('dd');
    group.className = !i && target === 'readouts' ? 'key' : 'wide';
    term.textContent = L(...name);
    definition.id = id;
    definition.textContent = value;
    group.append(term, definition);
    return group;
  }));
}

function towerReadouts() {
  const addr = childAddress(state.sub);
  rows([
    ['focus', ['当前层', 'Current level'], level(frame) + '  ·  56 + 8'],
    ['shift', ['每层增加三个地址位', 'Three bits per descent'], octal(addressAt(Math.min(frame, 2))) + ' ↔ ' + octal(addressAt(Math.min(frame + 1, 3)))],
    ['port', ['下一级入口', 'Child window'], '[2,4)³'],
    ['shells', ['展开前的三层壳与窗口', 'Three shells and window before expansion'], volume + ' = ' + shellVolumes.join(' + ')],
  ], [
    ['mask', ['位 42–63 中的 8 位窗口', '8-bit window within bits 42–63'], wordHex(windowMask)],
    ['body', ['56 位 Chair44 榫身', '56-bit Chair44 body'], wordHex(bodyMask)],
    ['windowIndices', ['窗口位', 'Window bit positions'], windowBits.join(', ')],
    ['address', ['下行一拍 · (addr << 3) | subOct3', 'One address step · (addr << 3) | subOct3'], octal(parentAddress) + ' (' + hex(parentAddress) + ') → ' + octal(addr) + ' (' + hex(addr) + ')'],
    ['returnAddress', ['上行 · addr >>> 3', 'Ascend · addr >>> 3'], octal(addr) + ' → ' + octal(collapseAddress(addr))],
  ]);
  return volume + ' = ' + shellVolumes.join(' + ') + '  ·  ' + level(frame);
}

function commuteReadouts() {
  const trial = trials[state.initial];
  const all = allFilled(trial.child[frame]);
  const any = anyFilled(trial.child[frame]);
  const macro = pext(trial.parent[Math.min(frame, 1)]);
  const w = witnesses(state.initial);
  rows([
    ['pair', ['母层与全满卦限', 'Parent vs full octants'], hex(macro) + (macro === all ? ' = ' : ' ≠ ') + hex(all)],
    ['macro', ['母层窗口 · PEXT₄₂', 'Parent window · PEXT₄₂'], hex(macro)],
    ['all', ['全称粗粒化 · Coarsen∀', 'All filled · Coarsen∀'], hex(all)],
    ['any', ['存在粗粒化 · Coarsen∃', 'Any filled · Coarsen∃'], hex(any)],
    ['matches', ['一拍对两拍 · 全满', 'One vs two ticks · all filled'], matches + ' / ' + trials.length],
    ['divergences', ['存在粗粒化的分歧', 'Any-filled divergences'], divergences + ' / ' + trials.length],
  ], [
    ['exceptions', ['全满例外', 'All-filled exceptions'], String(trials.length - matches)],
    ['parentWord', ['母层位板', 'Parent word'], wordHex(trial.parent[Math.min(frame, 1)])],
    ['childWord', ['子层位板', 'Child word'], wordHex(trial.child[frame])],
    ...(w.diagonal == null ? [] : [
      ['inner', ['内角与距离', 'Inner corner and distance'], '(' + cells[w.inner].join(', ') + ') · ' + w.near],
      ['outer', ['外角 3U 与距离', 'Outer corner 3U and distance'], '(' + cells[w.outer].join(', ') + ') · ' + w.far],
    ]),
  ]);
  return 'W₈ ' + hex(state.initial) + '   ·   ' + hex(macro) + (macro === all ? ' = ' : ' ≠ ') + hex(all)
    + '   ·   ∃ ' + hex(any);
}

function roughReadouts() {
  field = inflate(0xff);
  if (state.inject && frame === 1) field ^= bit(state.defect);
  const syndrome = roughness(field);
  const awake = octants.map((_, i) => i).filter((i) => syndrome & (1 << i));
  rows([
    ['syndrome', ['粗糙度 · Σrough', 'Roughness · Σrough'], hex(syndrome)],
    ['shifted', ['唤醒位', 'Wake bit'], syndrome ? '1 << ' + awake[0] : '0'],
    ['occupancy', ['所选卦限填充', 'Selected octant'], count(field & octantMasks[octantOf(cells[state.defect])]) + ' / 8'],
    ['all', ['全称粗粒化 · Coarsen∀', 'All filled · Coarsen∀'], hex(allFilled(field))],
    ['any', ['存在粗粒化 · Coarsen∃', 'Any filled · Coarsen∃'], hex(anyFilled(field))],
    ['awake', ['唤醒卦限', 'Awake octants'], awake.join(', ') || '∅'],
  ], [
    ['uniform', ['均匀态 · Σrough = 0x00', 'Uniform fields · Σrough = 0x00'], uniform + ' / ' + trials.length],
    ['microField', ['微观位板', 'Micro field'], wordHex(field)],
  ]);
  return 'Σrough ' + hex(syndrome) + '   ·   ' + L('唤醒 ', 'Awake ') + (awake.join(', ') || '∅');
}

function cascadeReadouts() {
  rows([
    ['ratio', ['活跃字 / 展开前三层壳网格字数 · 16³ = 4096', 'Active / pre-expansion three-shell words · 16³ = 4096'], wordRatio(preExpansionWords)],
    ['reached', ['三拍后已到达', 'Reached in three ticks'], count(trace.healed) + ' / 8'],
    ['healed', ['修复摘要', 'Healed octants'], hex(trace.healed)],
    ['partial', ['仍未填满', 'Partially filled'], hex(trace.rough)],
    ['writeback', ['PDEP₄₂ 写回 L₁ → L₂ → L₃', 'PDEP₄₂ into L₁ → L₂ → L₃'], trace.summaries.map((n) => hex(n)).join(' → ')],
  ], [
    ['uniformRatio', ['活跃字 / 全域均匀 L₀ 网格字数 · 32³ = 32,768', 'Active / full uniform L₀ grid words · 32³ = 32,768'], wordRatio(uniformL0Words)],
    ['trap3', ['L₃ 陷阱 · 窗口', 'L₃ trap · window'], wordHex(traps[0]) + ' (' + hex(pext(traps[0])) + ')'],
    ['trap2', ['L₂ 陷阱 · 窗口', 'L₂ trap · window'], wordHex(traps[1]) + ' (' + hex(pext(traps[1])) + ')'],
    ['trap1', ['L₁ 陷阱 · 窗口', 'L₁ trap · window'], wordHex(traps[2]) + ' (' + hex(pext(traps[2])) + ')'],
    ['microWall', ['L₀ 故障墙', 'L₀ fault wall'], wordHex(trace.wall)],
    ['microDone', ['L₀ 三拍后', 'L₀ after three ticks'], wordHex(trace.micro)],
    ['microSummary', ['L₀ 粗糙度 · 修复摘要', 'L₀ roughness · healed byte'], hex(trace.rough) + ' · ' + hex(trace.healed)],
    ['macroWord', ['L₃ 写回字', 'L₃ writeback word'], wordHex(trace.written.at(-1))],
  ]);
  if (frame < 3) return level(frame) + '  ' + wordHex(traps[frame]) + '   ·   ' + hex(pext(traps[frame]));
  if (frame === 3) return 'L₀  ' + wordHex(trace.micro) + '   ·   Σ ' + hex(trace.rough);
  return level(casFrames - frame) + '  ' + trace.summaries.slice(0, frame - 3).map((n) => hex(n)).join(' → ');
}

function matrixReadouts() {
  rows([
    ['equation', ['投影', 'Projection'], ['64 → 8', '6 → 64', '12 = 3 + 9'][frame]],
    ['cut', ['六线与门 · 两种括号次序一致', 'Six-input AND · equal outputs'], equalRows + ' / ' + cutStates],
    ['keep', ['保留', 'Retained'], L(...matrixModels[frame].keep)],
    ['hide', ['折叠', 'Folded away'], L(...matrixModels[frame].hide)],
    ['fiber', ['每条 OKSG 纤维', 'Per OKSG fiber'], '2⁹ = ' + fiber],
  ], [
    ['stackRow', ['异构计算机', 'Heterogeneous computer'], L('应用 → 语言 → 系统 → 指令 → 电路', 'App → language → OS → ISA → circuits')],
    ['chairRow', ['ChairTile64 同构层级', 'ChairTile64 isomorphic hierarchy'], L('同一位板与更新律，沿尺度传递窗口', 'Same bitboard and update rule, with windows linking scales')],
  ]);
  const columns = [L('模型', 'Model'), L('保留', 'Retains'), L('折叠', 'Folds away')];
  $('matrixTable').innerHTML = '<thead><tr>' + columns.map((header) => '<th scope="col">' + header + '</th>').join('') +
    '</tr></thead><tbody>' + matrixModels.map((model, i) =>
      '<tr aria-current="' + (i === frame) + '"><th scope="row">' + L(...model.name) + '</th><td>' + L(...model.keep) +
      '</td><td>' + L(...model.hide) + '</td></tr>').join('') + '</tbody>';
  return matrixModels[frame].equation;
}
const summarize = {
  [TOWER]: towerReadouts, [COMMUTE]: commuteReadouts, [ROUGH]: roughReadouts,
  [CASCADE]: cascadeReadouts, [MATRIX]: matrixReadouts,
};

const controlIds = Object.values(presets).map(({ control }) => control);
const octantButtons = octants.map((_, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'chip';
  button.textContent = i;
  button.addEventListener('click', () => setWindow(state.initial ^ (1 << i)));
  return button;
});
$('windowOctants').append(...octantButtons);

function localizeOptions() {
  for (const button of document.querySelectorAll('.tbtn')) button.title = button.getAttribute('aria-label');
  for (const id of ['subOctant', 'faultOctant']) {
    const selected = id === 'subOctant' ? state.sub : state.fault;
    $(id).replaceChildren(...octants.map((_, i) => new Option(L('卦限 ', 'Octant ') + i, i, false, i === selected)));
  }
  document.querySelectorAll('option[data-en]').forEach((option) => {
    option.dataset.zh ??= option.textContent;
    option.textContent = L(option.dataset.zh, option.dataset.en);
  });
  octantButtons.forEach((button, i) => button.setAttribute('aria-label', L('切换卦限 ', 'Toggle octant ') + i));
}

function render(t) {
  position = t;
  frame = Math.floor(t + 1e-8);
  const config = presets[state.preset];
  setText('stageTitle', L(...config.title));
  setText('stageCaption', L(...config.caption));
  $('legend').innerHTML = config.legend.map(([color, zh, en]) => '<span><i class="sw box ' + color + '"></i>' + L(zh, en) + '</span>').join('');
  for (const id of controlIds) $(id).hidden = id !== config.control;
  $('matrixTable').hidden = state.preset !== MATRIX;
  const modeled = state.preset === MATRIX;
  setText('readoutTier', modeled ? 'MODEL' : 'NUM');
  setText('stageResult', summarize[state.preset]());
  $('subOctant').value = state.sub;
  $('windowByte').value = state.initial;
  setText('windowValue', hex(state.initial));
  octantButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(Boolean(state.initial & (1 << i)))));
  $('defectBit').value = state.defect;
  setText('defectValue', state.defect);
  $('inject').setAttribute('aria-pressed', String(state.inject && frame === 1));
  $('faultOctant').value = state.fault;
  $('projection').value = state.projection;
  $('abstraction').value = frame;
  sc.refresh();
}

let telescope;
const clock = kit.clock({
  range: $('lam'), play: $('play'), label: $('tau'), max: 3, rate: 1.2, rangeStep: '0.01',
  format: (t, max) => Math.floor(t + 1e-8) + ' <small>/ ' + max + '</small>',
  onChange(t, transport) {
    const from = position;
    telescope?.cancel();
    if (frame !== Math.floor(t + 1e-8)) render(t);
    if (state.preset === TOWER && !transport.playing && Math.abs(t - from) >= 0.99) {
      telescope = kit.tween(360 * Math.abs(t - from), e => {
        position = from + (t - from) * e;
        paint();
      });
    } else {
      position = t;
      paint();
    }
  },
});
const notes = Object.fromEntries(Object.entries(presets).map(([id, config]) => [id, config.note]));
const cards = kit.cards($('presets'), {
  presets, notes, noteEl: $('presetNote'), tour: $('tour'),
  onPick(preset) {
    clock.pause();
    Object.assign(state, defaults, { preset });
    resetView(0);
    trace = cascade(state.fault, state.projection);
    clock.setMax(presets[preset].end, true);
    selectFrame(presets[preset].still);
  },
});

function selectFrame(next) {
  clock.pause();
  telescope?.cancel();
  clock.set(next, true);
  render(clock.t);
}
function replay(from, to, ms) {
  selectFrame(from);
  telescope = kit.tween(ms, e => {
    clock.set(from + (to - from) * e, true);
    if (frame !== Math.floor(clock.t + 1e-8)) render(clock.t);
    else {
      position = clock.t;
      paint();
    }
  });
}
function setWindow(value) {
  state.initial = value;
  replay(0, 2, 940);
}
function setDefect(index) {
  state.defect = index;
  state.inject = true;
  selectFrame(1);
}

$('subOctant').addEventListener('change', (event) => {
  state.sub = Number(event.target.value);
  selectFrame(frame);
});
$('windowByte').addEventListener('input', (event) => setWindow(event.target.valueAsNumber));
$('defectBit').addEventListener('input', (event) => setDefect(event.target.valueAsNumber));
$('inject').addEventListener('click', () => {
  state.inject = !(state.inject && frame === 1);
  selectFrame(1);
});
for (const id of ['faultOctant', 'projection']) {
  $(id).addEventListener('change', () => {
    state.fault = Number($('faultOctant').value);
    state.projection = $('projection').value;
    trace = cascade(state.fault, state.projection);
    if (id === 'projection') replay(3, casFrames, 1600);
    else selectFrame(3);
  });
}
$('abstraction').addEventListener('change', (event) => selectFrame(Number(event.target.value)));
$('rew').addEventListener('click', () => selectFrame(0));
$('step').addEventListener('click', () => clock.stepBy(1));

function resetView(ms = 300) {
  sc.view([camera.yaw, camera.pitch, camera.zoom], ms);
}
$('resetView').addEventListener('click', () => resetView());
stage.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const { yaw, pitch, zoom } = sc.cam;
  const key = event.key.toLowerCase();
  const turn = { a: [0.18, 0], d: [-0.18, 0], w: [0, 0.14], s: [0, -0.14] }[key];
  if (turn) sc.view([yaw + turn[0], kit.clamp(pitch + turn[1], -1.5, 1.5), zoom], 140);
  else if (['+', '=', '-'].includes(key)) sc.view([yaw, pitch, kit.clamp(zoom * (key === '-' ? 1 / 1.15 : 1.15), 0.6, 2.6)], 140);
  else if (key === '0') resetView();
  else return;
  event.preventDefault();
});

let tap;
stage.addEventListener('pointerdown', (event) => {
  tap = !event.target.closest('button') && event.isPrimary && event.button === 0 ? [event.pointerId, event.clientX, event.clientY] : null;
});
stage.addEventListener('pointermove', (event) => {
  if (tap && Math.hypot(event.clientX - tap[1], event.clientY - tap[2]) > 5) tap = null;
});
stage.addEventListener('pointercancel', () => { tap = null; });
stage.addEventListener('pointerup', (event) => {
  const candidate = tap;
  tap = null;
  if (!candidate || candidate[0] !== event.pointerId || Math.hypot(event.clientX - candidate[1], event.clientY - candidate[2]) > 5) return;
  if (event.clientY < stage.querySelector('.hud-tl').getBoundingClientRect().bottom ||
      event.clientY > stage.querySelector('.hud-bl').getBoundingClientRect().top) return;
  if (state.preset === MATRIX) {
    const y = event.clientY - $('cv').getBoundingClientRect().top;
    selectFrame(kit.clamp(Math.floor((y - matrixRows.top) / matrixRows.lane), 0, 2));
    return;
  }
  const hit = sc.hit(event);
  if (!hit) return;
  clock.pause();
  const i = Math.floor(hit.face / faces.length);
  if (state.preset === TOWER) {
    if (hit.id.startsWith('portal-')) clock.set((Math.floor(position) + 1) % 4);
  } else if (hit.id === 'hole') {
    $('inject').click();
  } else if (hit.id === 'micro') {
    if (frame === 1 && state.inject && state.defect === i) $('inject').click();
    else setDefect(i);
  } else if (hit.id === 'parent' || hit.id === 'child') {
    const slot = hit.id === 'parent' ? i : octantOf(cells[i]);
    if (slot >= 0) setWindow(state.initial ^ (1 << slot));
  } else if (hit.id === 'cascade-3') {
    state.fault = octantOf(cells[i]);
    trace = cascade(state.fault, state.projection);
    selectFrame(3);
  } else if (hit.id.startsWith('cascade-')) {
    selectFrame(Number(hit.id.slice(8)));
  }
});

const drawer = $('drawer');
let measurement;
async function discloseAxioms() {
  const scope = $('axiomScope');
  const links = [...scope.querySelectorAll('a[data-lean-gid]')];
  scope.setAttribute('aria-busy', 'true');
  try {
    const response = await fetch('../assets/trureturing.json');
    if (!response.ok) return;
    const lock = await response.json();
    if (lock?.schema !== 'trureturing-books.lock.v1' || (lock.mode ?? 'frozen-state') !== 'frozen-state'
        || !/^[0-9a-f]{40}$/.test(lock.commit)) return;
    const source = 'https://github.com/' + lock.repo + '/blob/' + lock.commit + '/';
    const measured = links.every((link) => {
      const declaration = lock.declarations?.[link.dataset.leanGid];
      return link.href.startsWith(source) && declaration?.kind === 'theorem'
        && Array.isArray(declaration.axioms) && declaration.axioms.length === 0;
    });
    if (links.length === 8 && measured) {
      const provenance = $('axiomProvenance');
      provenance.querySelector('code').textContent = lock.commit;
      provenance.hidden = false;
    }
  } catch {
    // A failed disclosure request leaves the pinned declaration links available.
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
    measurement ??= discloseAxioms();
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

kit.keys(Object.fromEntries([
  ...Object.keys(presets).map((preset, i) => [String(i + 1), () => cards.pick(preset)]),
  ['e', () => { if (!TRV.figure && !TRV.still) theory.open(); }],
]));

TRV.onLang(() => {
  localizeOptions();
  render(clock.t);
});
localizeOptions();
cards.pick(cards.initial(TOWER));

window.TRV_THUMB = async () => {
  cards.pick(TOWER);
  await kit.ready();
  paint.now();
};

const auditTrial = ({ parent, child, macro, all, any }) => ({
  parent: parent.map(wordHex), child: child.map(wordHex), macro, all, any,
});
window.FRACTAL_HIERARCHY_DEBUG = Object.freeze({
  get audit() { return trials.map(auditTrial); },
  get state() { return { ...state, frame, t: clock.t, playing: clock.playing }; },
});
