// §38.38 uses X as the least significant axis. Packing is separate from the wiring.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const AXES = ['X', 'Y', 'Z'];
const flat8 = ([x, y, z]) => x | (y << 1) | (z << 2);
const unflat8 = (word) => [word & 1, (word >> 1) & 1, (word >> 2) & 1];
const flipX = ([x, y, z]) => [x ^ 1, y, z];
const basis = [1, 2, 4].map(unflat8);
const zero = unflat8(0);
const xor = (a, b) => a.map((bit, i) => bit ^ b[i]);
const cross = ([x, y, z], [u, v, w]) => [(y & w) ^ (z & v), (z & u) ^ (x & w), (x & v) ^ (y & u)];

function unzip3([[ax, bx], [ay, by], [az, bz]]) {
  return [[ax, ay, az], [bx, by, bz]];
}
function zip3([[ax, ay, az], [bx, by, bz]]) {
  return [[ax, bx], [ay, by], [az, bz]];
}
const projectRight = ([, macro]) => macro;
const packAxes = (digits, width) => digits[0] | (digits[1] << width) | (digits[2] << (2 * width));
const unpackAxes = (word, width) => AXES.map((_, i) => (word >> (width * i)) & ((1 << width) - 1));
const flat64 = (pairs) => packAxes(pairs.map(([g, p]) => (g << 1) | p), 2);
const unflat64 = (word) => unpackAxes(word, 2).map((digit) => [digit >> 1, digit & 1]);
const flat4096 = (tuples) => packAxes(tuples.map(([f, m]) => flat8(f) | (m << 3)), 4);
const unflat4096 = (word) => unpackAxes(word, 4).map((nibble) => [unflat8(nibble), nibble >> 3]);

// Direct monomial coordinates in F₂[ζ]/(ζ⁴ + ζ + 1), as in §38.35.
function multiply16(a, b) {
  let out = 0;
  while (b) {
    if (b & 1) out ^= a;
    b >>= 1;
    a <<= 1;
    if (a & 16) a ^= 0b10011;
  }
  return out;
}
function trace16(nibble) {
  const a2 = multiply16(nibble, nibble);
  const a4 = multiply16(a2, a2);
  const a8 = multiply16(a4, a4);
  return nibble ^ a2 ^ a4 ^ a8;
}
function carryCase(word) {
  const input = unflat8(word);
  const increment = word + 1;
  const sum = increment < 8 ? unflat8(increment) : null;
  const flip = flipX(input);
  return { word, input, increment, sum, flip, xorWord: word ^ 1,
    changedAxes: sum ? AXES.filter((_, i) => input[i] !== sum[i]) : null };
}
function tier2Case(word) {
  const pairs = unflat64(word);
  const [goal, past] = unzip3(pairs);
  return { word, pairs, goal, past, diagonal: equal(goal, past) };
}
function tier3Case(word) {
  const tuples = unflat4096(word);
  const grouped = unzip3(tuples);
  const [fiber] = grouped;
  const macro = projectRight(grouped);
  return { word, tuples, fiber, macro, trace: unpackAxes(word, 4).map(trace16) };
}
function withMacro(word, macro) {
  const { fiber } = tier3Case(word);
  return flat4096(zip3([fiber, unflat8(macro)]));
}
const fiberWords = (macro) => range(512).map((n) => {
  const fiber = unpackAxes(n, 3).map(unflat8);
  return flat4096(zip3([fiber, unflat8(macro)]));
});

function dimensionCase(d) {
  const axes = range(d);
  const planes = axes.flatMap((i) => axes.slice(i + 1).map((j) => [i, j]));
  return { d, axes, planes, equal: planes.length === d };
}

function audit() {
  const words = range(8).map(unflat8);
  const carryCases = range(8).map(carryCase);
  const flat8RoundTrips = carryCases.filter(({ word, input }) => flat8(input) === word).length;
  const flipChecks = carryCases.filter(({ input, flip, xorWord }) =>
    flip[0] !== input[0] && flip[1] === input[1] && flip[2] === input[2] && flat8(flip) === xorWord).length;
  const cyclicBasis = basis.every((v, i) => equal(cross(v, basis[(i + 1) % 3]), basis[(i + 2) % 3]));
  const selfAnnihilation = words.filter((a) => equal(cross(a, a), zero)).length;
  let symmetry = 0;
  let bilinearity = 0;
  let jacobi = 0;
  for (const a of words) for (const b of words) {
    if (equal(cross(a, b), cross(b, a))) symmetry++;
    for (const c of words) {
      const left = equal(cross(xor(a, b), c), xor(cross(a, c), cross(b, c)));
      const right = equal(cross(a, xor(b, c)), xor(cross(a, b), cross(a, c)));
      if (left && right) bilinearity++;
      if (equal(xor(xor(cross(a, cross(b, c)), cross(b, cross(c, a))), cross(c, cross(a, b))), zero)) jacobi++;
    }
  }
  const [ex, ey] = basis;
  const nonAssociative = { left: cross(cross(ex, ey), ey), right: cross(ex, cross(ey, ey)) };

  let tier2AxisInverse = 0;
  let tier2GroupInverse = 0;
  const diagonalWords = [];
  for (const word of range(64)) {
    const { pairs, diagonal } = tier2Case(word);
    const grouped = unpackAxes(word, 3).slice(0, 2).map(unflat8);
    if (equal(zip3(unzip3(pairs)), pairs) && flat64(pairs) === word) tier2AxisInverse++;
    if (equal(unzip3(zip3(grouped)), grouped)) tier2GroupInverse++;
    if (diagonal) diagonalWords.push(word);
  }
  let tier3AxisInverse = 0;
  let tier3GroupInverse = 0;
  let traceMatches = 0;
  const fiberSizes = range(8).map(() => 0);
  for (const word of range(4096)) {
    const { tuples, macro, trace } = tier3Case(word);
    const grouped = [unpackAxes(word & 511, 3).map(unflat8), unflat8(word >> 9)];
    if (equal(zip3(unzip3(tuples)), tuples) && flat4096(tuples) === word) tier3AxisInverse++;
    if (equal(unzip3(zip3(grouped)), grouped)) tier3GroupInverse++;
    if (equal(macro, trace)) traceMatches++;
    fiberSizes[flat8(macro)]++;
  }
  const dimensions = range(7).map(dimensionCase);
  return {
    carry: { flat8RoundTrips, flipChecks, cases: carryCases },
    boolean: { cyclicBasis, selfAnnihilation, symmetry, bilinearity, jacobi, nonAssociative },
    tier2: { axisInverse: tier2AxisInverse, groupInverse: tier2GroupInverse, diagonalWords,
      witnesses: [42, 21].map(tier2Case) },
    tier3: { axisInverse: tier3AxisInverse, groupInverse: tier3GroupInverse, traceMatches, fiberSizes,
      witnesses: [2730, 1365].map(tier3Case) },
    dimension: { cases: dimensions, positiveSolutions: dimensions.filter(({ d, equal }) => d > 0 && equal).map(({ d }) => d) }
  };
}

export const math = Object.freeze({
  flat8, unflat8, flipX, cross, unzip3, zip3, flat64, unflat64, flat4096, unflat4096,
  projectRight, trace16, carryCase, tier2Case, tier3Case, withMacro, fiberWords, dimensionCase, audit
});

const PRESETS = {
  'carry-crosstalk': {
    note: ['同一个输入，整数加一可能跨轴。异或一只翻转 X。', 'Integer +1 can cross an axis boundary. XOR with 1 flips only X.'],
    start: { word: 1 }, fields: { word: [7, '输入标签 n', 'Input label n'] }, still: 'end'
  },
  'boolean-cross-product': {
    note: ['交换输入仍得到同一结果。重复同一个输入，结果归零。', 'Swap the inputs to keep the same result. Repeat an input to get zero.'],
    start: { a: 1, b: 2 }, fields: { a: [7, '向量 a 的标签', 'Vector a label'], b: [7, '向量 b 的标签', 'Vector b label'] }, still: 'end'
  },
  'tier2-unzip': {
    note: ['把三对位拆成两组。两组坐标逐一相同，便落在对角线上。', 'Unzip three pairs into two groups. Matching coordinates index the diagonal.'],
    start: { word: 42 }, fields: { word: [63, '二阶标签', 'Tier 2 label'] }, still: 'end'
  },
  'tier3-projection': {
    note: ['读出青色的三条宏观线。改变其余九条线，仍留在同一个纤维。', 'Read the three cyan macro wires. Change any of the other nine bits to stay in the same fiber.'],
    start: { word: 2730 }, fields: { word: [4095, '三阶标签', 'Tier 3 label'], macro: [7, '宏观标签 b', 'Macro label b'],
      micro: [511, '纤维内的微态标签', 'Microstate within fiber'] }, still: 'end'
  },
  'dimension-three': {
    note: ['切换维数，比较一根根轴与两轴组成的平面。三维时正好配对。', 'Change the dimension and count axes and pairs of axes. In dimension three they match.'],
    start: { d: 3 }, fields: { d: [6, '维数 d', 'Dimension d'] }, still: 'end'
  }
};
export const presetIds = Object.freeze(Object.keys(PRESETS));
const [CARRY, CROSS, TIER2, TIER3, DIMENSION] = presetIds;

// The same lit tiles serve as cube cells, wire ends and counters. Panel offsets are
// laid out in the initial camera plane, so the reader can orbit the whole assembly.
const CAMERA = { yaw: 0.65, pitch: -0.38, zoom: 1 };
const { cos, sin } = Math;
const right = [cos(CAMERA.yaw), -sin(CAMERA.yaw), 0];
const up = [sin(CAMERA.yaw) * sin(CAMERA.pitch), cos(CAMERA.yaw) * sin(CAMERA.pitch), cos(CAMERA.pitch)];
const depth = [-sin(CAMERA.yaw) * cos(CAMERA.pitch), -cos(CAMERA.yaw) * cos(CAMERA.pitch), sin(CAMERA.pitch)];
const dot = (v, w) => v.reduce((sum, val, i) => sum + val * w[i], 0);
const plane = (x, y, z = 0) => right.map((val, i) => x * val + y * up[i] + z * depth[i]);
const lerp = (a, b, t) => a + (b - a) * t;
const vertices = range(8).map((n) => unflat8(n).map((bit) => bit ? 1 : -1));
const faces = [[0, 4, 6, 2], [1, 3, 7, 5], [0, 1, 5, 4], [2, 6, 7, 3], [0, 2, 3, 1], [4, 5, 7, 6]];
const cubeWords = range(8).map(unflat8);

function voxelPair(scene, wide, registers, t) {
  registers.forEach(({ input, result, color, route }, panel) => {
    const selected = route ? route[Math.floor(t * (route.length - 1))] : result;
    const offset = (panel ? 1 : -1) * (wide ? 1.68 : 1.51);
    const origin = wide ? plane(offset, 0) : plane(0, -offset);
    cubeWords.forEach((bits, word) => {
      const start = word === input;
      const end = word === selected;
      const pos = bits.map((bit, i) => origin[i] + (bit ? 0.49 : -0.49));
      scene.tiles.push({
        key: 'voxel-' + panel + '-' + word, word, pos, half: [0.444, 0.444, 0.444],
        color: end ? color : start ? 'ink' : 'faint',
        strength: end ? lerp(start ? 0.70 : 0.38, 1, t) : start ? lerp(1, 0.62, t) : 0.9
      });
    });
  });
}

function wiring(scene, wide, rows, t, tier3) {
  const colors = tier3 ? ['violet', 'magenta', 'amber', 'cyan'] : ['violet', 'amber'];
  const lanes = colors.length;
  const position = (group, bit, groups, bits, horizontal) => horizontal
    ? [group - (groups - 1) / 2, (bits - 1) / 2 - bit]
    : [bit - (bits - 1) / 2, (groups - 1) / 2 - group];
  rows.forEach((row, axis) => row.forEach((bit, lane) => {
    // Tier 3 keeps each low triplet together and gathers the three top bits.
    const isMacro = tier3 && lane === 3;
    const group = tier3 && !isMacro ? axis : lane;
    const slot = tier3 && !isMacro ? lane : axis;
    const before = position(axis, lane, 3, lanes, wide);
    const after = position(group, slot, lanes, 3, tier3 ? wide : !wide);
    const arc = Math.sin(Math.PI * t) * (axis - (lanes - 1) / 2);
    const x = 1.48 * lerp(before[0], after[0], t) + 0.28 * arc;
    const y = 1.18 * lerp(before[1], after[1], t);
    const pos = plane(x, y, 0.75 * arc);
    const key = 'wire-' + axis + '-' + lane;
    const strength = bit ? 1 : 0.45;
    scene.tiles.push({ key, pos, half: [0.48, 0.43, 0.37], color: colors[group], strength, bit });
    if (isMacro && t > 0.65) scene.macro.push(pos);
  }));
}

function counters(scene, wide, d, t) {
  const { axes, planes, equal } = dimensionCase(d);
  const match = equal && d > 0;
  const panels = [
    { label: 'axes', capacity: 6, count: axes.length, color: 'cyan' },
    { label: 'planes', capacity: 15, count: planes.length, color: match ? 'cyan' : 'violet' }
  ];
  panels.forEach(({ label, capacity, count, color }, panel) => {
    const columns = panel ? 5 : 3;
    const offset = wide ? [panel ? 1.93 : -3.08, 0] : [0, panel ? -1.08 : 1.50];
    for (const i of range(capacity)) {
      const x = offset[0] + (i % columns - (columns - 1) / 2) * 1.02;
      const y = offset[1] + ((capacity / columns - 1) / 2 - Math.floor(i / columns)) * 1.02;
      const strength = i < count ? lerp(0.56, 1, Math.max(0, Math.min(1, 6 * t - 0.28 * i))) : 0.54;
      scene.tiles.push({ key: label + i, pos: plane(x, y), half: [0.34, 0.34, 0.33],
        color: i < count ? color : 'faint', strength });
    }
  });
}

function mount() {
  const { TRV } = window;
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const canvas = $('cv');
  const totals = audit();
  const state = { preset: CARRY, lens: 'num', values: {} };
  const tuple = (values) => '(' + values.map((v) => Array.isArray(v) ? tuple(v) : v).join(',') + ')';
  const hex = (word) => '0x' + word.toString(16).toUpperCase().padStart(3, '0');
  const asBasis = (word) => ({ 0: '0', 1: 'eₓ', 2: 'eᵧ', 4: 'e𝓏' })[word] || tuple(unflat8(word));
  const swatches = { cyan: 'cy', violet: 'vi', amber: 'am', magenta: 'mg', faint: 'dm' };
  const visual = kit.solid(stage, { ...CAMERA, canvas, wheel: false, onChange: () => paint() });
  const overlay = visual.overlay();
  const labels = overlay.getContext('2d');
  const paint = kit.painter(() => {
    visual.begin();
    const { unit, W, H } = visual;
    const scene = { tiles: [], macro: [] };
    const wide = W / H >= 1.12;
    const t = TRV.smooth(clock.t);
    const { preset, values } = state;
    if (preset === CARRY) {
      const { word, increment, xorWord } = carryCase(values.word);
      const route = [word];
      for (let mask = 1; mask <= 4; mask <<= 1) {
        route.push(route.at(-1) ^ mask);
        if (!(word & mask)) break;
      }
      if (increment === 8) route[route.length - 1] = 8;
      voxelPair(scene, wide, [
        { input: word, route, color: 'amber' },
        { input: word, result: xorWord, color: 'cyan' }
      ], t);
    } else if (preset === CROSS) {
      const { a, b } = values;
      const out = flat8(cross(unflat8(a), unflat8(b)));
      voxelPair(scene, wide, [
        { input: a, result: b, color: 'violet' },
        { input: null, result: out, color: 'cyan' }
      ], t);
    } else if (preset === TIER2) {
      wiring(scene, wide, tier2Case(values.word).pairs, t, false);
    } else if (preset === TIER3) {
      const rows = unflat4096(values.word).map(([bits, m]) => [...bits, m]);
      wiring(scene, wide, rows, t, true);
    } else {
      counters(scene, wide, values.d, t);
    }

    // Fit the actual solids in the stage, leaving room for the shared title and legend.
    let width = 0;
    let height = 0;
    for (const tile of scene.tiles) {
      tile.vertices = vertices.map((corner) => tile.pos.map((coord, i) => coord + corner[i] * tile.half[i]));
      for (const v of tile.vertices) {
        width = Math.max(width, Math.abs(dot(v, right)));
        height = Math.max(height, Math.abs(dot(v, up)));
      }
    }
    const overview = visual.cam.zoom / unit;
    const scale = Math.min(W * 0.46 / width, H * 0.365 / height) * overview;
    const scaled = (v) => v.map((n) => n * scale);
    const colorWithStrength = (role, strength) => {
      const rgb = TRV.rgb[role].map((v, i) => Math.round(255 * lerp(TRV.rgb.stage[i], v, strength)));
      return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 1)`;
    };
    if (scene.macro.length > 1) {
      visual.line(scene.macro.map(scaled), { color: TRV.palette.cyan, width: 4, alpha: 0.6 });
    }
    for (const tile of scene.tiles) {
      visual.poly(tile.key, { vertices: tile.vertices.map(scaled), faces },
        { color: colorWithStrength(tile.color, tile.strength), edges: TRV.palette.dim });
    }
    visual.end();
    const dpr = TRV.fitCanvas(overlay);
    labels.setTransform(dpr, 0, 0, dpr, 0, 0);
    labels.clearRect(0, 0, W, H);
    if (!TRV.thumbMode && (preset === TIER2 || preset === TIER3) && (clock.t === 0 || clock.t === 1)) {
      labels.font = '600 12px ' + TRV.fonts.data;
      labels.textAlign = 'center';
      labels.textBaseline = 'middle';
      for (const tile of scene.tiles) {
        const [x, y] = visual.p(scaled(tile.pos));
        if (visual.hitAt(x, y)?.id !== tile.key) continue;
        labels.fillStyle = TRV.palette.stage;
        labels.fillRect(x - 8, y - 8, 16, 16);
        labels.fillStyle = TRV.palette.ink;
        labels.fillText(String(tile.bit), x, y);
      }
    }
  }, [stage]);

  function legend(entries) {
    $('legend').replaceChildren(...entries.map(([color, text]) => {
      const item = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.className = 'sw box ' + swatches[color];
      item.append(swatch, text);
      return item;
    }));
  }

  function describe() {
    const { preset, lens, values } = state;
    const model = lens === 'model';
    let title, sub, entries, rows;
    if (preset === CARRY) {
      const { word, input, increment, sum, flip, xorWord, changedAxes } = carryCase(values.word);
      title = model ? L('独立的三根轴', 'Three independent axes') : L('整数进位与局部翻转', 'Integer carry and local flip');
      sub = model ? tuple(input) + ' → ' + tuple(flip) + ' · flipₓ'
        : word + ' + 1 = ' + increment + (sum ? ' → ' + asBasis(increment) : ' ∉ flat₈(2³)') + ' · ' + word + ' ⊕ 1 = ' + xorWord;
      entries = [['amber', '+1 · ' + L('整数', 'integer')], ['cyan', '⊕ 1 · ' + L('仅 X', 'X only')]];
      rows = [
        ['flat₈ ' + tuple(input), word + ' = x + 2y + 4z'],
        [L('整数加一', 'Integer increment'), sum ? tuple(input) + ' → ' + tuple(sum) : L('8 超出 0–7', '8 is outside 0–7')],
        [L('改变的轴', 'Changed axes'), changedAxes ? changedAxes.join(', ') : '—'],
        ['flipₓ', tuple(flip) + ' · n ^ 1 = ' + xorWord],
        [L('双射／局部翻转', 'Bijection / local flip'), totals.carry.flat8RoundTrips + '/8 · ' + totals.carry.flipChecks + '/8']
      ];
    } else if (preset === CROSS) {
      const { a, b } = values;
      const out = flat8(cross(unflat8(a), unflat8(b)));
      title = model ? L('二元正交框架', 'Binary orthogonal frame') : L('特征二叉积', 'Cross product in characteristic two');
      sub = asBasis(a) + ' × ' + asBasis(b) + ' = ' + asBasis(out);
      entries = [['violet', L('输入 b', 'Input b')], ['faint', L('输入 a 为亮色', 'Input a is bright')], ['cyan', 'a × b']];
      rows = [
        ['a × b = b × a', tuple(unflat8(out))],
        [L('按位乘积与异或', 'AND and XOR'), '(aᵧb𝓏 ⊕ a𝓏bᵧ, a𝓏bₓ ⊕ aₓb𝓏, aₓbᵧ ⊕ aᵧbₓ)'],
        [L('自湮灭／对称', 'Self-annihilation / symmetry'), totals.boolean.selfAnnihilation + '/8 · ' + totals.boolean.symmetry + '/64'],
        [L('双线性／雅可比', 'Bilinearity / Jacobi'), totals.boolean.bilinearity + '/512 · ' + totals.boolean.jacobi + '/512'],
        [L('非结合见证', 'Non-associative witness'), '(eₓ × eᵧ) × eᵧ = eₓ\neₓ × (eᵧ × eᵧ) = 0'],
        [L('特征二边界', 'Characteristic-two boundary'), L('+1 = −1。带符号的取向需要额外结构。', '+1 = −1. Signed orientation requires additional structure.')]
      ];
    } else if (preset === TIER2) {
      const { word, pairs, goal, past, diagonal } = tier2Case(values.word);
      title = model ? L('目标砖与过去砖', 'Goal and past bricks') : L('二阶拆线', 'Tier 2 unzip');
      sub = (model ? '(2 × 2)³ ⇄ 2³ × 2³' : word + ' ⇄ ' + tuple(pairs)) + (diagonal ? ' · Δ(2³)' : '');
      entries = [['violet', L('目标', 'Goal') + ' g = ' + tuple(goal)], ['amber', L('过去', 'Past') + ' p = ' + tuple(past)]];
      rows = [
        [L('按轴成对', 'Axis pairs'), tuple(pairs)],
        ['unzip₃', tuple([goal, past])],
        [L('对角基索引', 'Diagonal basis index'), diagonal ? 'g = p ∈ Δ(2³)' : 'g ≠ p'],
        [L('双侧逆／对角标签', 'Both inverses / diagonal labels'),
          totals.tier2.axisInverse + '/64 · ' + totals.tier2.groupInverse + '/64 · ' + totals.tier2.diagonalWords.length]
      ];
    } else if (preset === TIER3) {
      const { word, tuples, fiber, macro, trace } = tier3Case(values.word);
      title = model ? L('三个微观块与一个宏观块', 'Three microstate bricks and one macro brick')
        : L('三阶拆线与右投影', 'Tier 3 unzip and projection');
      sub = (model ? '(2³ × 2)³ ⇄ (2³)⁴' : word + ' · ' + hex(word)) + ' → π₂ = ' + tuple(macro);
      entries = [['violet', 'fₓ'], ['magenta', 'fᵧ'], ['amber', 'f𝓏'], ['cyan', 'π₂ = ' + tuple(macro)]];
      rows = [
        [L('轴元组', 'Axis tuples'), tuple(tuples)],
        ['unzip₃', tuple([fiber, macro])],
        [L('右投影与逐轴绝对域迹', 'Right projection and axis-wise absolute trace'), 'π₂ = ' + tuple(macro) + ' · Tr₁₆⁄₂ = ' + tuple(trace)],
        [L('双侧逆／迹匹配', 'Both inverses / trace matches'),
          totals.tier3.axisInverse + '/4096 · ' + totals.tier3.groupInverse + '/4096\n' + totals.tier3.traceMatches + '/4096'],
        [L('各宏观状态的纤维大小', 'Fiber size at each macrostate'), totals.tier3.fiberSizes.join(' · ')]
      ];
    } else {
      const { d, planes, equal } = dimensionCase(values.d);
      title = model ? L('三轴正交原胞', 'Three-axis orthogonal brick') : L('轴与坐标平面', 'Axes and coordinate planes');
      sub = 'd = ' + d + ' · C(' + d + ', 2) = ' + planes.length + (equal ? ' · ' + L('相等', 'equal') : ' · ' + L('不等', 'unequal'));
      entries = [['cyan', L('轴', 'Axes') + ' · ' + d], [d === 3 ? 'cyan' : 'violet', L('平面', 'Planes') + ' · ' + planes.length]];
      rows = [
        [L('轴／平面', 'Axes / planes'), d + ' / ' + planes.length],
        [L('平面的轴对', 'Axis pairs for the planes'), planes.map(([i, j]) => '(' + (i + 1) + ',' + (j + 1) + ')').join(' ') || '∅'],
        [L('所有根／唯一正根', 'All roots / unique positive root'), 'd(d − 3) = 0 → {0, 3} · d > 0 → {3}']
      ];
    }
    $('stageTitle').textContent = title;
    $('stageSub').textContent = sub;
    $('evidenceLens').textContent = lens.toUpperCase();
    legend(entries);
    $('readouts').replaceChildren(...rows.map(([label, value], i) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const data = document.createElement('dd');
      term.textContent = label;
      row.className = ['key', 'c', 'm', 'v wide'][i] || 'wide';
      if (i === 0) {
        const lead = document.createElement('b');
        lead.textContent = value;
        data.append(lead);
      } else {
        data.textContent = value;
      }
      row.append(term, data);
      return row;
    }));
  }

  const examples = {
    [CARRY]: [['0 + 1', { word: 0 }], ['1 + 1', { word: 1 }], ['3 + 1', { word: 3 }]],
    [CROSS]: [['eₓ × eᵧ', { a: 1, b: 2 }], ['eᵧ × eₓ', { a: 2, b: 1 }], ['eₓ × eₓ', { a: 1, b: 1 }]],
    [TIER2]: [['42', { word: 42 }], ['21', { word: 21 }], ['Δ(2³)', { word: 63 }]],
    [TIER3]: [['2730', { word: 2730 }], ['1365', { word: 1365 }]],
    [DIMENSION]: [['d = 2', { d: 2 }], ['d = 3', { d: 3 }], ['d = 4', { d: 4 }]]
  };
  const clock = kit.clock({
    range: $('progress'), play: $('play'), label: $('tau'), max: 1, rate: 0.32, step: 0.125, rangeStep: 0.001,
    format: (t) => Math.round(t * 100) + '%', onChange: () => visual.refresh()
  });
  const cards = kit.cards($('presets'), {
    presets: PRESETS,
    notes: Object.fromEntries(presetIds.map((id) => [id, PRESETS[id].note])),
    noteEl: $('presetNote'), tour: $('tour'),
    onPick(id) {
      clock.pause();
      state.preset = id;
      state.values = { ...PRESETS[id].start };
      Object.assign(visual.cam, CAMERA);
      const still = cards.still(id);
      clock.set(TRV.still && still !== 'end' ? still : clock.max, true);
      buildControls();
      update();
    }
  });
  const quick = kit.chips($('examples'), 'example', (id) => {
    clock.pause();
    Object.assign(state.values, examples[state.preset][Number(id)][1]);
    clock.set(1, true);
    update();
  });
  const lenses = kit.chips($('lenses'), 'lens', setLens);
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });

  function fieldValue(key) {
    if (key === 'macro') return flat8(tier3Case(state.values.word).macro);
    if (key === 'micro') return packAxes(tier3Case(state.values.word).fiber.map(flat8), 3);
    return state.values[key];
  }

  function buildControls() {
    $('examples').replaceChildren(...examples[state.preset].map(([label], i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.dataset.example = i;
      button.textContent = label;
      return button;
    }));
    $('inputs').replaceChildren(...Object.entries(PRESETS[state.preset].fields).map(([key, [max, zh, en]]) => {
      const label = document.createElement('label');
      const caption = document.createElement('span');
      caption.textContent = L(zh, en);
      const input = document.createElement('input');
      input.type = 'number';
      input.dataset.field = key;
      input.min = 0;
      input.max = max;
      input.step = 1;
      input.addEventListener('change', () => {
        setParam(key, input.valueAsNumber);
        input.value = fieldValue(key);
      });
      label.append(caption, input);
      return label;
    }));
  }

  function update() {
    const index = examples[state.preset].findIndex(([, values]) =>
      Object.entries(values).every(([key, val]) => state.values[key] === val));
    quick.set(index < 0 ? null : index, true);
    for (const input of $('inputs').querySelectorAll('[data-field]')) input.value = fieldValue(input.dataset.field);
    describe();
    visual.refresh();
  }

  function setPreset(id) {
    if (!Object.hasOwn(PRESETS, id)) return false;
    cards.pick(id);
    return true;
  }

  function setParam(key, value) {
    if (key === 't') {
      if (!Number.isFinite(value)) return false;
      clock.pause();
      clock.set(value);
      return true;
    }
    const field = PRESETS[state.preset].fields[key];
    if (!Array.isArray(field) || !Number.isInteger(value) || value < 0 || value > field[0]) return false;
    clock.pause();
    if (key === 'macro') state.values.word = withMacro(state.values.word, value);
    else if (key === 'micro') {
      const { macro } = tier3Case(state.values.word);
      state.values.word = flat4096(zip3([unpackAxes(value, 3).map(unflat8), macro]));
    } else state.values[key] = value;
    update();
    return true;
  }

  function setLens(value) {
    if (value !== 'num' && value !== 'model') return false;
    state.lens = value;
    lenses.set(value, true);
    describe();
    visual.refresh();
    return true;
  }

  let down;
  stage.addEventListener('pointerdown', (event) => {
    if (event.isPrimary && event.button === 0 && !event.target.closest('button')) down = [event.clientX, event.clientY];
  });
  stage.addEventListener('pointercancel', () => { down = null; });
  stage.addEventListener('pointerup', (event) => {
    if (!event.isPrimary || !down) return;
    const moved = Math.hypot(event.clientX - down[0], event.clientY - down[1]);
    down = null;
    if (moved >= 6 || TRV.still) return;
    const hit = visual.hit(event);
    if (!hit) return;
    const [kind, panel, cell] = hit.id.split('-');
    const { preset, values } = state;
    if (kind === 'voxel') {
      if (preset === CARRY) setParam('word', Number(cell));
      if (preset === CROSS) setParam(event.shiftKey ? 'b' : 'a', Number(cell));
    } else if (kind === 'wire') {
      const stride = preset === TIER2 ? 2 : 4;
      const bit = stride === 2 ? 1 - Number(cell) : Number(cell);
      setParam('word', values.word ^ (1 << (stride * Number(panel) + bit)));
    }
  });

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

  TRV.hudFit();
  TRV.onLang(() => {
    buildControls();
    update();
  });
  if (TRV.still) stage.classList.add('still');

  window.__BARE_2CUBED_MATH__ = math;
  window.__VIZ_API__ = Object.freeze({
    presets: presetIds, math, audit: math.audit, setPreset, setParam, setLens, setLang: TRV.setLang,
    getState: () => ({ ...state, values: { ...state.values }, lang: TRV.lang(),
      t: clock.t, playing: clock.playing, camera: { ...visual.cam } }),
    renderNow: () => { visual.refresh(); paint.now(); }
  });
  setPreset(cards.initial(CARRY));
  window.TRV_THUMB = async () => {
    setPreset(cards.initial(CARRY));
    await visual.ready;
    paint.now();
  };
}

if (typeof window !== 'undefined') mount();
