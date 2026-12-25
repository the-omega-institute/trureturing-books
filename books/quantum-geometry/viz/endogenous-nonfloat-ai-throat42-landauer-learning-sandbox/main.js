// OMEGA//ENDOGENOUS-AI-42. Integer registers, independent of the animation clock.
const range = n => Array.from({ length: n }, (_, i) => i);
const LAW = 0xE76;
const LUT = 0x6996699669966996n;
const REFERENCE = 0x6996966996696996n;
const coldInit = Object.freeze({ env3: 0, past3: 0, now3: 0, brain12: 0xAAA, rad48: 0n });
const hotInit = Object.freeze({ ...coldInit, rad48: 0xFFFFFFFFFFFFn });
const pop = n => n.toString(2).replaceAll('0', '').length;
const binary = (x, w) => x.toString(2).padStart(w, '0');
const hex = (x, w = 3) => '0x' + x.toString(16).toUpperCase().padStart(w, '0');
const evalGate4 = (g4, row2) => (g4 >> (row2 & 3)) & 1;
// (b0,b1), (b0,b2), (b1,b2), low bit first (§38.55.6).
const rowAxis = (x3, k) => ((x3 >> (k === 2 ? 1 : 0)) & 1) | ((x3 >> (k === 0 ? 0 : 1)) & 2);
const axes = [0, 1, 2];
const evalLgn12 = (gates12, x3) => axes.reduce((y, k) =>
  y | (evalGate4(gates12 >> (4 * k), rowAxis(x3, k)) << k), 0);
const cognitiveProperTimeRate = (budget, load) => Math.trunc(budget / (1 + load));

// The emitted bit records whether the addressed prediction changed (§38.55.5).
function stepLearnAxis(actual, row2, g4, radIn) {
  const radOut = radIn ^ actual ^ evalGate4(g4, row2);
  return { g4: g4 ^ (radOut << row2), radOut };
}
function invertLearnAxis(actual, row2, g4, radOut) {
  const previous = g4 ^ (radOut << row2);
  return { g4: previous, radIn: radOut ^ actual ^ evalGate4(previous, row2) };
}

function auditAxis() {
  let passed = 0;
  for (let y = 0; y < 2; y++) for (let s = 0; s < 4; s++) {
    for (let g = 0; g < 16; g++) for (let r = 0; r < 2; r++) {
      const next = stepLearnAxis(y, s, g, r);
      const back = invertLearnAxis(y, s, next.g4, next.radOut);
      if (back.g4 === g && back.radIn === r) passed++;
    }
  }
  return passed;
}
const bijection256 = auditAxis();

function exchange(worldLaw12, x, brain12, radiation, reverse) {
  const actual = evalLgn12(worldLaw12, x);
  let brain = 0, packet = 0;
  for (const k of axes) {
    const args = [(actual >> k) & 1, rowAxis(x, k), (brain12 >> (4 * k)) & 15, (radiation >> k) & 1];
    const update = reverse ? invertLearnAxis(...args) : stepLearnAxis(...args);
    brain |= update.g4 << (4 * k);
    packet |= (reverse ? update.radIn : update.radOut) << k;
  }
  return { brain, packet, error: radiation ^ packet };
}

function stepClosedUniverse(worldLaw12 = LAW, u) {
  const { env3, past3, now3, brain12, rad48 } = u;
  const { brain, packet, error } = exchange(worldLaw12, env3, brain12, Number(rad48 & 7n), false);
  return { env3: (env3 + 3) & 7, past3: now3, now3: past3 ^ error,
    brain12: brain, rad48: (rad48 >> 3n) | (BigInt(packet) << 45n) };
}
function invertClosedUniverse(worldLaw12 = LAW, u) {
  const env3 = (u.env3 - 3) & 7;
  const { brain, packet, error } = exchange(worldLaw12, env3, u.brain12, Number(u.rad48 >> 45n), true);
  return { env3, past3: u.now3 ^ error, now3: u.past3,
    brain12: brain, rad48: BigInt.asUintN(48, u.rad48 << 3n) | BigInt(packet) };
}
const matches = u => 12 - pop(u.brain12 ^ LAW);
const surprise = u => pop(evalLgn12(u.brain12, u.env3) ^ evalLgn12(LAW, u.env3));
function trace(initial, clamp = false) {
  const path = [initial];
  for (let i = 0; i < 17; i++) {
    const u = path.at(-1);
    // External clamp overwrites the incoming packet. Only the closed rings invert.
    path.push(stepClosedUniverse(LAW, clamp ? { ...u, rad48: u.rad48 | 7n } : u));
  }
  return path;
}
const cold = trace(coldInit), hot = trace(hotInit), clamped = trace(hotInit, true);
const flips = cold.map((u, i) => i ? pop(u.brain12 ^ cold[i - 1].brain12) : 0);
function rewind16(u) {
  for (let i = 0; i < 16; i++) u = invertClosedUniverse(LAW, u);
  return u;
}
const recoveredBits = u => 69 - Object.keys(coldInit).reduce((sum, key) => sum + pop(u[key] ^ coldInit[key]), 0);
const reverse = rewind16(cold[16]);
const recovered = recoveredBits(reverse);

const eval6Lut = (word, address) => Number((word >> BigInt(address & 63)) & 1n);
// Example weights for (38.55.1). Compile the truth tables once into 96 bytes.
// L1 uses parity with a local pair interaction on lanes 1..5. L2 takes
// parity of the other five lanes, so changing one hidden bit affects five outputs.
const words = new BigUint64Array(12);
const L1 = words.subarray(0, 6), L2 = words.subarray(6);
for (let j = 0; j < 6; j++) for (let i = 0; i < 64; i++) {
  const interaction = j > 0 && ((i >> (j - 1)) & 3) === 3;
  L1[j] |= BigInt((pop(i) & 1) ^ Number(interaction)) << BigInt(i);
  L2[j] |= BigInt(pop(i & ~(1 << j)) & 1) << BigInt(i);
}
const slice6 = (x36, j) => Number((x36 >> BigInt(6 * j)) & 63n);
function propose(x36) {
  let h6 = 0, delta6 = 0;
  for (let j = 0; j < 6; j++) h6 |= eval6Lut(L1[j], slice6(x36, j)) << j;
  for (let k = 0; k < 6; k++) delta6 |= eval6Lut(L2[k], h6) << k;
  return { h6, delta6 };
}
// (38.53.3) on each two-bit mode. The inverse is R₄₂².
const precess = u => axes.reduce((v, k) => v | ([1, 3, 2, 0][(u >> (2 * k)) & 3] << (2 * k)), 0);
function couple(x36, u6) {
  const { h6, delta6 } = propose(x36);
  return { x36, h6, delta6, out6: precess(u6 ^ delta6) };
}
function uncouple(x36, out6) {
  return { x36, u6: precess(precess(out6)) ^ propose(x36).delta6 };
}

const parity = ctx => pop(ctx & 15) & 1;
function tree(ctx) {
  const left = evalGate4(6, ctx), right = evalGate4(6, ctx >> 2);
  return { left, right, out: evalGate4(6, left | (right << 1)) };
}
const contexts = range(16);
const correct = f => contexts.filter(i => f(i) === parity(i)).length;
const byGate = contexts.map(g => correct(i => evalGate4(g, i)));
const scores = {
  byGate, single: byGate.filter(hits => hits === 16).length,
  tree: correct(i => tree(i).out),
  lut: correct(i => eval6Lut(LUT, i)),
  full: range(64).filter(i => eval6Lut(REFERENCE, i) === (pop(i) & 1)).length,
};
// High bit b+, low bit b−. Only the doubly-active pair is punctured.
const polarity = pair => (pair & 3) === 3 ? null : ((pair >> 1) & 1) - (pair & 1);
const polarityLabel = pair => {
  const w = polarity(pair);
  return w === null ? '∅' : w > 0 ? '+1' : w < 0 ? '−1' : '0';
};
const affine = gate => (pop(gate & 15) & 1) === 0; // XOR of all four rows is the xy coefficient.
const affineCount = contexts.filter(affine).length;

const { kit, L, palette: P } = window.TRV;
const { add, scale } = kit.v3;
const $ = id => document.getElementById(id);
const stops = $('stops');
stops.addEventListener('pointerdown', e => e.stopPropagation());
const text = (id, value) => { $(id).textContent = value; };
const stage = $('stage'), handle = $('stageHandle');
const MASS = 'exogenous-float-vs-endogenous-throat42-rest-mass';
const LEARN = 'sixteen-tick-reversible-surprise-learning-0xaaa-to-0xe76';
const PARITY = 'subfractal-6lut-sequence-cortex-system1-vs-system2';
const BATH = 'thermal-death-radiation-bath-learning-blockade';
const INSPECT = 'nonfloat-lgn-6lut-ternary-isomorphism-inspector';
const rate = load => cognitiveProperTimeRate(12, load);
const config = {
  [MASS]: {
    max: 3, still: 3, speed: 0.6, control: ['活跃内部门数', 'Active internal gates'],
    title: ['参数静质量', 'Parameter rest mass'], caption: ['每步基础开销为 1，每个活跃内部门再用 1。', 'Each step costs 1 plus 1 per active internal gate.'],
    note: ['外置显存不占内部预算。右侧每个蓝环代表一个活跃门，紫色底座不计。两层异或树共用三个门。', 'External VRAM costs zero internal units. Each blue ring counts as one gate. The violet base adds none. A two-layer XOR tree uses three gates.'],
    trend: ['局部帧率', 'Local frame rate'], series: [range(4).map(rate), range(4).map(() => rate(0))],
    legend: [['cy', '内生', 'Internal'], ['mg', '外置', 'External'], ['vi', '空间', 'Space']],
  },
  [LEARN]: {
    max: 17, still: 6, speed: 1.3, control: ['拍数', 'Tick'],
    title: ['喉口 42 · 可逆学习', 'Throat 42 · Reversible learning'], caption: ['第 6 至 16 拍保持 0xE76，第 17 拍回绕。', '0xE76 holds from ticks 6 to 16. The ring wraps at tick 17.'],
    note: ['第 16 拍，R₄₈ 为 0x140CA，置位权重为 6。倒转 16 拍可核对全部 69 位。', 'At tick 16, R₄₈ stores 0x140CA with Hamming weight 6. Rewind 16 steps to check all 69 bits.'],
    trend: ['翻转与环内置位', 'Flips and stored ones'], series: [flips, cold.map(u => pop(u.rad48))],
    legend: [['cy', '吻合', 'Match'], ['mg', '误差或置位', 'Mismatch or set bit'], ['vi', '喉口', 'Throat']],
  },
  [PARITY]: {
    max: 15, still: 11, speed: 2, control: ['四步输入', 'Context'],
    title: ['四步奇偶', 'Four-step parity'], caption: ['两层异或与查表给出相同的答案。', 'Two XOR layers and a lookup give the same answer.'],
    note: ['只看低两位，0000 和 0100 无法区分。第二对输入把奇偶性翻转了。', 'A single gate sees the same low pair in 0000 and 0100. The other pair changes the parity.'],
    trend: ['异或树与单门', 'XOR tree and single gate'], series: [contexts.map(i => tree(i).out), contexts.map(i => evalGate4(6, i))],
    legend: [['cy', '输出 1', 'Bit 1'], ['vi', '输出 0', 'Bit 0'], ['mg', '单门误差', 'Single miss']],
  },
  [BATH]: {
    max: 17, still: 8, speed: 1.3, control: ['拍数', 'Tick'],
    title: ['辐射环与恒定输入', 'Ring and clamped input'], caption: ['左侧为冷环，右侧为全 1 初态或外部钳位。', 'Cold ring on the left. All ones or a clamp on the right.'],
    note: ['全 1 环使皮层在第 4 至 16 拍保持 0x189。第 17 拍回流的 0 改写门表，恒定输入 1 则钉住错误行。', 'An all-ones ring holds 0x189 at ticks 4–16. Returning zeros change it at tick 17. Clamping the input to 1 pins each wrong row.'],
    trend: ['吻合位数', 'Matching bits'], series: [cold.map(matches), hot.map(matches)],
    legend: [['cy', '吻合', 'Match'], ['mg', '误差或置位', 'Mismatch or set bit'], ['vi', '喉口', 'Throat']],
  },
  [INSPECT]: {
    max: 63, still: 42, speed: 6, control: ['帧值', 'Frame value'],
    title: ['双层 6-LUT · 96 字节', 'Two-layer 6-LUT · 96 bytes'],
    caption: ['保留六帧，按帧查表，再用六位隐向量查第二层。', 'Six frames address layer 1. All six hidden bits address layer 2.'],
    note: ['每轴 8 张仿射表与 8 张非线性表。三值权重为 b₊ − b₋，剔除 11。', 'Each axis has 8 affine and 8 nonlinear tables. Ternary weight is b₊ − b₋. The pair 11 is excluded.'],
    trend: ['第一层真值表', 'Layer 1 truth table'], series: [range(64).map(i => eval6Lut(L1[0], i))],
    legend: [['cy', '位 1', 'Bit 1'], ['vi', '位 0', 'Bit 0'], ['mg', '负值球 / 穿孔环', '−1 bead / excluded ring']],
  },
};
const initialContext = 0xDE57A132An;
const state = { card: MASS, n: 0, system: 2, u: coldInit, bath: hotInit, mode: 'hot',
  x36: initialContext, slice: 0, u6: 42, gates: LAW, axis: 0, bijection256 };
const camera = [-0.26, 0.78, 1];
const tau = 2 * Math.PI;
const bead = (key, p, color, r) => sc.bead(p, { key, color, r });
const tone = bit => bit ? P.cyan : P.violet;
const circle = (a, r, z = 0) => [r * Math.cos(a), r * Math.sin(a), z];

const sc = kit.solid(stage, { canvas: $('cv'), yaw: camera[0], pitch: camera[1], onChange: () => paint() });

// Place each model's origin in the free space between the measured HUD bands.
// Its local coordinates still rotate with the camera.
function frame() {
  const title = stage.querySelector('.hud-tl'), foot = stage.querySelector('.hud-bl');
  const top = TRV.thumbMode ? 0 : Math.max(title.offsetTop + title.offsetHeight, stops.offsetTop + stops.offsetHeight) + 6;
  const bottom = TRV.thumbMode ? sc.H : foot.offsetTop - 6;
  stage.style.setProperty('--scene-top', top + 'px');
  stage.style.setProperty('--scene-bottom', sc.H - bottom + 'px');
  const basis = axes.map(i => sc.p(axes.map(j => +(i === j))));
  const paired = state.card === MASS || state.card === BATH;
  const height = bottom - top;
  const size = Math.max(1, Math.min(sc.W * (paired ? 0.233 : 0.448), height * (state.card === INSPECT ? 0.55 : 0.51)));
  const radius = size * sc.cam.zoom / sc.unit;
  const model = fraction => {
    const center = basis.map(([x, y]) => ((x - sc.cx) * (fraction * sc.W - sc.cx)
      + (y - sc.cy) * ((top + bottom) / 2 - sc.cy)) / (sc.unit * sc.unit));
    return p => add(center, scale(p, radius));
  };
  return { model, px: size * sc.cam.zoom, top, bottom };
}

function torus(key, at, r, z, color, thickness = 0.24) {
  sc.surface(key, (u, v) => at(circle(u, r * (1 - thickness + thickness * Math.cos(v)), z + r * thickness * Math.sin(v))), {
    u: [0, tau], v: [0, tau], nu: 64, nv: 24, color, grid: { every: [8, 6], alpha: 0.15 }, pick: false,
  });
}

function drawMass({ model, px }) {
  const left = model(0.25), right = model(0.75);
  const sag = (12 - rate(state.n)) / 12;
  for (const [i, at] of [left, right].entries()) {
    const base = (u, v) => at([u, v, -0.23 - i * sag * 0.95 * Math.exp(-5 * (u * u + v * v))]);
    sc.surface('space-' + i, base, {
      u: [-0.78, 0.78], v: [-0.78, 0.78], nu: 40, nv: 40,
      value: (u, v) => Math.exp(-4 * (u * u + v * v)), range: [0, 1],
      colors: [P.violet, i ? P.cyan : P.magenta], grid: { every: [5, 5], alpha: 0.42 }, pick: false,
    });
    for (let j = 0; j < 8; j++) {
      const a = tau * j / 8;
      bead('space-' + i + '-' + j, base(0.72 * Math.cos(a), 0.72 * Math.sin(a)), P.sigma, px * 0.021);
    }
  }
  // An external controller, a link and a head/shoulders silhouette.
  const width = Math.max(1.8, px * 0.021);
  sc.tube('link', [left([0, 0, 0.82]), left([0, 0, 0.57])], { color: P.magenta, width });
  torus('vram', left, 0.22, 0.86, P.magenta);
  bead('head', left([0, 0, 0.39]), P.magenta, px * 0.175);
  sc.surface('shoulders', (u, v) => left(circle(u, 0.39 * Math.cos(v), -0.18 + 0.37 * Math.sin(v))), {
    u: [0, tau], v: [0, tau / 4], nu: 40, nv: 16, color: P.magenta, pick: false,
  });
  torus('socket', right, 0.58, -0.12, P.violet);
  for (let layer = 0; layer < state.n; layer++) {
    const z = 0.11 + layer * 0.28;
    torus('layer-' + layer, right, 0.48, z, P.cyan, 0.18);
    for (const j of range(12)) bead('parameter-' + layer + '-' + j,
      right(circle(tau * j / 12, 0.4, z + 0.09)), (LAW >> j) & 1 ? P.sigma : P.violet, px * 0.032);
  }
  return right([0.4, -0.1, state.n * 0.28 - 0.06]);
}

function cortex(key, at, u, px, phase) {
  torus(key + '-throat', at, 0.62, -0.12, P.violet, 0.36);
  torus(key + '-rim', at, 0.95, 0, P.violet, 0.018);
  const slot = i => at(circle(tau * (i - 3 * phase) / 48, 0.93, 0.045));
  for (let i = 0; i < 48; i++) {
    const live = (u.rad48 >> BigInt(i)) & 1n;
    bead(key + '-slot-' + i, slot(i), live ? P.magenta : key === 'cold' ? P.cyan : P.dim,
      Math.max(1.5, px * (live ? 0.046 : 0.017)));
  }
  for (let i = 0; i < 12; i++) {
    const match = !(((u.brain12 ^ LAW) >> i) & 1);
    const a = tau * (i + 0.5) / 12, v = (u.brain12 >> i) & 1;
    const pos = at(circle(a, 0.46, 0.17 + v * 0.18));
    sc.line([at(circle(a, 0.46, 0)), pos], { color: P.sigma, width: 1.7 });
    bead(key + '-gate-' + i, pos, match ? P.cyan : P.magenta, px * 0.073);
  }
  bead(key + '-42', at([0, 0, 0]), P.sigma, px * 0.077);
  return slot;
}

function drawLearning({ model, px }) {
  const at = model(0.5), phase = clock.t - state.n;
  const slot = cortex('cold', at, state.u, px, phase);
  // The same interpolation runs backwards when the clock is scrubbed.
  const packet = state.n < 17 ? Number(cold[state.n + 1].rad48 >> 45n) : 0;
  for (const k of axes) if ((packet >> k) & 1) {
    const target = slot(k), origin = at([0, 0, 0]);
    const point = t => add(add(scale(origin, 1 - t), scale(target, t)), [0, 0, 0.6 * Math.sin(Math.PI * t) * px / sc.unit]);
    sc.line(range(33).map(i => point(i / 32)), { color: P.magenta, width: 1.5, dash: [4, 4] });
    bead('pulse-' + k, point(phase), P.cyan, px * 0.042);
  }
  return at(circle(tau * state.n / 17, 0.75, 0.08));
}

function drawBath({ model, px }) {
  cortex('cold', model(0.25), state.u, px, clock.t - state.n);
  const right = state.mode !== 'cold', at = model(right ? 0.75 : 0.25);
  cortex('hot', model(0.75), state.bath, px, clock.t - state.n);
  return at(circle(tau * state.n / 18, 0.75, 0.08));
}

function lookup(at, address, px, word) {
  let selected;
  for (const i of range(64)) {
    const on = eval6Lut(word, i), x = ((i & 7) - 3.5) * 0.156, y = ((i >> 3) - 3.5) * 0.156;
    const p = at([x, y, on * 0.026]);
    bead('lut-' + i, p, tone(on), px * 0.05);
    if (address === i) selected = p;
  }
  sc.ring(selected, { r: px * 0.086, normal: [0, 0, 1], color: P.ink });
  return selected;
}

function drawParity({ model, px }) {
  const center = model(0.5);
  const at = p => center(add([-0.42, 0, 0], p));
  const ctx = state.n, { left, right, out } = tree(ctx);
  const source = range(4).map(i => at([(i - 1.5) * 0.27, 0.34, 0.55]));
  const mid = [-1, 1].map(sign => at([sign * 0.28, 0, 0.06]));
  const root = at([0, -0.34, -0.44]);
  source.forEach((p, i) => {
    const color = tone((ctx >> i) & 1);
    sc.line([p, mid[i >> 1]], { color, width: 3 });
    bead('ctx-' + i, p, color, px * 0.08);
  });
  mid.forEach((p, i) => {
    const color = tone(i ? right : left);
    sc.line([p, root], { color, width: 3 });
    torus('xor-' + i, v => add(p, scale(v, px / sc.unit)), 0.17, 0, color, 0.32);
    bead('pair-' + i, p, color, px * 0.05);
  });
  const single = state.system === 1;
  bead('output', root, tone(out), px * 0.12);
  const selected = lookup(p => center(add([0.52, 0, 0], scale(p, 0.67))), ctx, px * 0.67, LUT);
  if (state.system !== 3) {
    const color = single ? (left === out ? P.cyan : P.magenta) : P.violet;
    sc.ring(single ? mid[0] : root, { normal: [0, 0, 1], r: px * 0.2, color });
  }
  return selected;
}

function drawInspector({ model, px }) {
  const at = model(0.5), x = state.n & 7;
  const { h6, delta6 } = state.proposal;
  const selected = lookup(p => at(add([0.34, 0.26, 0.14], scale(p, 0.82))), state.n, px * 0.82, L1[state.slice]);
  // Two banks of six neurons. Every layer-2 address is the complete first bank.
  const bank = (j, layer) => at([(j - 2.5) * 0.20 + 0.28, -0.25 - layer * 0.22, 0.14 - layer * 0.08]);
  for (let j = 0; j < 6; j++) {
    const p = bank(j, 0), q = bank(j, 1);
    bead('hidden-' + j, p, tone((h6 >> j) & 1), px * 0.059);
    bead('proposal-' + j, q, tone((delta6 >> j) & 1), px * 0.059);
    if (j === state.slice) sc.line([selected, p], { color: P.ink, width: 2 });
    for (let k = 0; k < 6; k++) sc.line([p, bank(k, 1)], { color: P.sigma, width: 1, alpha: 0.32 });
  }
  for (const k of axes) {
    const row = rowAxis(x, k);
    for (const i of range(4)) {
      const p = at([-0.87 + 0.19 * k, (i - 1.5) * 0.21, i * 0.14 - 0.19]);
      bead('gate-' + k + '-' + i, p, tone(evalGate4(state.gates >> (4 * k), i)), px * 0.066);
      if (i === row) sc.ring(p, { normal: [0, 0, 1], color: k === state.axis ? P.ink : P.dim, r: px * 0.092 });
    }
  }
  for (const i of range(4)) {
    const p = at([(i - 1.5) * 0.32, -0.63, -0.38 + 0.13 * (polarity(i) ?? 0)]);
    if (polarity(i) !== null) bead('pole-' + i, p, [P.violet, P.magenta, P.cyan][i], px * 0.08);
    else sc.ring(p, { normal: [0, 0, 1], color: P.magenta, r: px * 0.07 });
    if (i === (state.n & 3)) sc.ring(p, { normal: [0, 0, 1], color: P.sigma, r: px * 0.11 });
  }
  return selected;
}

const scenes = { [MASS]: drawMass, [LEARN]: drawLearning, [BATH]: drawBath, [PARITY]: drawParity, [INSPECT]: drawInspector };
function show(result, rows) {
  text('stageResult', result);
  const details = new Set(['registers', 'errors', 'hold', 'complement', 'clampRule',
    'frames', 'lookup', 'gate0', 'gate1', 'gate2', 'pole']);
  const main = [], extra = [];
  rows.forEach(([id, label, value], i) => {
    const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    d.className = i ? 'wide' : 'key';
    dt.textContent = label;
    dd.id = id;
    dd.textContent = value;
    d.append(dt, dd);
    (details.has(id) ? extra : main).push(d);
  });
  $('readouts').replaceChildren(...main);
  $('details').replaceChildren(...extra);
}

function readouts() {
  const { n, u, bath, card, system } = state;
  const cfg = config[card];
  for (const b of stops.querySelectorAll('[data-tick]')) {
    b.setAttribute('aria-pressed', n === Number(b.dataset.tick) && (!b.dataset.mode || b.dataset.mode === state.mode));
  }
  text('tickOut', n);
  text('trendValue', cfg.series.map(v => v[n]).join(' / '));
  for (const id of ['tick', 'timeline']) $(id).value = n;
  handle.setAttribute('aria-valuenow', n);
  handle.setAttribute('aria-valuetext', L(...cfg.control) + ' ' + n);
  const ratio = v => v + ' / 16';
  if (card === MASS) {
    const a = 2 ** 54, b = -a, c = 1;
    const rounding = '(a + b) + 1 = ' + ((a + b) + c) + '   ·   a + (b + 1) = ' + (a + (b + c));
    show('VRAM · ' + rate(0) + '     |     N_active = ' + n + ' · ⌊12 / (1 + ' + n + ')⌋ = ' + rate(n) +
      (TRV.shot || TRV.figure ? '\na = 2⁵⁴ · b = −a · ' + rounding : ''), [
      ['load', L('内生帧率', 'Internal frame rate'), '12 / ' + (1 + n) + ' = ' + rate(n)],
      ['external', L('外置负载', 'Off-universe VRAM · internal load'), 0],
      ['mass', L('每步开销 · 基础 + 活跃门数', 'Step cost · base + active gates'), '1 + ' + n + ' × 1'],
      ['round', L('浮点舍入损失', 'Floating-point rounding loss'), rounding],
      ['terms', L('外置输入', 'External inputs'), 'a = 2⁵⁴   ·   b = −a'],
    ]);
  } else if (card === LEARN) {
    const emitted = n ? pop(u.rad48 >> 45n) : 0;
    const weight = pop(u.rad48);
    const bits = L('R₄₈ 置位权重', 'R₄₈ Hamming weight') + ' = ' + weight;
    const law = n === 17 ? hex(cold[16].brain12) + ' → ' : '';
    const registers = [u.env3, u.past3, u.now3, hex(u.brain12), u.rad48].join(',');
    const horizon = 'T16 · R₄₈ = ' + hex(cold[16].rad48, 1) + ' · ↶ ' + recovered + '/69';
    const result = state.rewound ? 'T16 → T0 (' + registers + ') · ' + recoveredBits(u) + '/69' :
      'T' + n + ' · ' + law + hex(u.brain12) + ' · ' + bits + '\n' +
      (TRV.shot ? horizon : 'R₄₈ = ' + hex(u.rad48, 1) + ' · ΔG = ' + flips[n] + ' · τ = ' + rate(flips[n]));
    show(result, [
      ['brain', L('皮层与规律', 'Cortex and law'), hex(u.brain12) + ' / ' + hex(LAW)],
      ['flips', L('本拍翻转', 'Flips this tick'), flips[n]],
      ['rate', L('刷新率', 'Refresh rate'), rate(flips[n])],
      ['errors', L('本拍惊奇与出射置位', 'Surprise and outgoing ones'), (n ? surprise(cold[n - 1]) : 0) + ' / ' + emitted],
      ['rad', L('R₄₈ 存储比特', 'R₄₈ stored bits'), hex(u.rad48, 1)],
      ['weight', L('置位权重', 'Hamming weight'), weight],
      ['registers', L('环境、过去、现在', 'Environment, past, now'), [u.env3, u.past3, u.now3].map(v => binary(v, 3)).join(' · ')],
      ['bijection256', L('单轴双射', 'Single-axis bijection'), bijection256 + '/256'],
      ['recovered', L('16 拍逆演复原位数', 'Bits recovered in 16 inverse steps'), recovered + '/69'],
    ]);
  } else if (card === BATH) {
    const clamp = state.mode === 'clamp';
    const title = clamp ? 'rᵢₙ=1' : L('全 1', 'All ones');
    const rings = TRV.shot ? 'T16 · R₄₈ ' + hex(cold[16].rad48, 1) + ' | ' + hex(hot[16].rad48, 1) :
      'R₄₈ ' + hex(u.rad48, 1) + ' | ' + hex(bath.rad48, 1);
    const detail = clamp ? '(¬y, 1) → (¬y, 0)' : rings;
    show('T' + n + ' · ' + L('冷', 'Cold') + ' ' + hex(u.brain12) + ' | ' + title + ' ' + hex(bath.brain12) + ' · ' + matches(bath) + '/12\n' + detail, [
      ['hot', title + L(' · 皮层', ' · cortex'), hex(bath.brain12)],
      ['arrival', L('初始至第 4 拍', 'Ticks 0–4'), hot.slice(0, 5).map(v => hex(v.brain12)).join(' → ')],
      ['hold', L('第 4 至 16 拍不变', 'Unchanged at ticks 4–16'), hex(hot[4].brain12)],
      ['wrap', L('第 17 拍 · 全 1 环', 'Tick 17 · all-ones ring'), hex(hot[16].brain12) + ' → ' + hex(hot[17].brain12)],
      ['match', L('左右吻合位数', 'Left and right matches'), matches(u) + '/12   ·   ' + matches(bath) + '/12'],
      ['coldRad', L('冷环存储比特', 'Cold ring stored bits'), hex(u.rad48, 1)],
      ['hotRad', title + L(' · 存储比特', ' · stored bits'), hex(bath.rad48, 1)],
      ['complement', L('目标的反码', 'Complement of law'), '¬' + hex(LAW) + ' = ' + hex((~LAW) & 4095)],
      ['clampRule', L('外部钳位', 'External clamp'), '(¬y, 1) → (¬y, 0)'],
    ]);
  } else if (card === PARITY) {
    const { left, right, out } = tree(n);
    const name = system === 3 ? '6-LUT' : 'S' + system;
    const prediction = system === 3 ? eval6Lut(LUT, n) : system === 1 ? left : out;
    const hits = [...new Set(scores.byGate)].join(',') + '/16';
    const rates = 'S1 → S2 · τ = ' + rate(1) + ' → ' + rate(3);
    const accuracy = L('每个单门 ', 'Each gate ') + hits + ' · XOR ' + scores.tree + '/16 · LUT ' + scores.lut + '/16';
    const budget = system === 3 ? rates : '12 / ' + (system === 1 ? '2 = ' + rate(1) : '4 = ' + rate(3));
    show(binary(n, 4) + ' · ' + name + ' = ' + prediction + ' · π₄ = ' + parity(n) + ' · ' + rates + '\n' + accuracy, [
      ['rate', L('固有时率', 'Proper-time rate'), budget],
      ['single', L('全对的单门数', 'Single gates solving all contexts'), ratio(scores.single)],
      ['prediction', L('每个单门的正确数', 'Hits per single gate'), hits],
      ['tree', L('两层异或正确数', 'Two-layer XOR hits'), ratio(scores.tree)],
      ['levels', 'L₋₂ → L₋₁ · XOR (6, 6, 6)', left + ' ⊕ ' + right + ' = ' + out],
      ['lut', 'π₄ · 0…15 · ' + hex(LUT), ratio(scores.lut)],
      ['full', 'π₆ · 0…63 · ' + hex(REFERENCE), scores.full + ' / 64'],
    ]);
  } else {
    const { x36, slice, u6, gates, axis, proposal, restored } = state;
    const { h6, delta6, out6 } = proposal;
    const gateClass = g => affine(g) ? L('仿射', 'affine') : L('非线性', 'nonlinear');
    const pair = binary(n & 3, 2) + ' → ' + polarityLabel(n);
    $('slice').value = slice;
    $('throat').value = u6;
    $('axis').selectedIndex = axis;
    $('gateCode').value = (gates >> (4 * axis)) & 15;
    for (const b of $('pairs').children) b.setAttribute('aria-pressed', +b.dataset.pair === (n & 3));
    show('x₃₆ ' + hex(x36, 9) + ' → h₆ ' + binary(h6, 6) + ' → Δ₆ ' + binary(delta6, 6) +
      '\nu₆ ' + u6 + ' → u′₆ ' + out6 + ' ↶ ' + restored.u6 + ' · ' + gateClass(gates >> (4 * axis)) + ' · ' + pair, [
      ['context', L('保留上下文 · 36 位', 'Retained context · 36 bits'), hex(x36, 9)],
      ['frames', 'c₅ … c₀', binary(x36, 36).match(/.{6}/g).join(' ')],
      ['lookup', 'L₁[' + slice + '] · ' + hex(L1[slice], 16), '(LUT >> ' + n + ') & 1 = ' + eval6Lut(L1[slice], n)],
      ['hidden', 'h₆ → Δ₆ · L₂[' + slice + '] = ' + hex(L2[slice], 16), binary(h6, 6) + ' → ' + binary(delta6, 6)],
      ['forward', 'R₄₂(u₆ ⊕ Δ₆)', binary(u6, 6) + ' → ' + binary(out6, 6)],
      ['restored', 'x₃₆ · R₄₂²(u′₆) ⊕ Δ₆', hex(restored.x36, 9) + ' · ' + binary(restored.u6, 6)],
      ['footprint', '12 × 64 = 768 bit', words.byteLength + ' B'],
      ['classifier', L('每轴 · F₂ 仿射 / 非线性', 'Per axis · F₂-affine / nonlinear'), affineCount + ' / ' + (16 - affineCount)],
      ['output', '4 + 4 + 4 = 12 bit · ' + hex(gates), binary(n & 7, 3) + ' → ' + binary(evalLgn12(gates, n & 7), 3)],
      ...axes.map(k => ['gate' + k, 'XYZ'[k] + ' · ' + gateClass(gates >> (4 * k)) + ' · 00 01 10 11', range(4).map(i =>
        (i === rowAxis(n, k) ? '[' : '') + evalGate4(gates >> (4 * k), i) + (i === rowAxis(n, k) ? ']' : '')).join(' ')]),
      ['pole', '(2 × 2) − 1 = 3 · b₊ − b₋', pair],
    ]);
  }
}

function trend() {
  if (!$('trend').clientWidth) return;
  const { max, series } = config[state.card];
  const g = kit.plot($('trend'), { x: [0, max], y: [0, Math.max(...series.flat())], pad: [20, 20, 10, 20] });
  series.forEach((v, i) => {
    const color = i ? P.magenta : P.cyan;
    g.line(v.map((y, j) => [j, y]), color, { width: 2 });
    v.forEach((y, j) => g.dot(j, y, color, 2.6));
  });
  for (let j = 0; j <= max; j += Math.ceil(max / 8)) g.text(j, 0, String(j), P.ink, { dy: 12, align: 'center' });
  g.vline(state.n, P.amber);
  g.dot(state.n, series[0][state.n], P.stage, 6);
  g.dot(state.n, series[0][state.n], P.amber, 4);
}

const paint = kit.painter(() => {
  trend();
  // A renderer that finished compiling offscreen needs its final end() to park.
  TRV.hudFit();
  sc.begin();
  const bounds = frame();
  const anchor = scenes[state.card](bounds);
  // A dark rim keeps the selection distinct over the bright model.
  const front = add(anchor, scale(sc.facing(), 1.5 * bounds.px / sc.unit - sc.p(anchor)[2]));
  bead('rim', front, P.stage, 8);
  bead('selection', add(front, scale(sc.facing(), 8 * sc.lw / sc.unit)), P.amber, 5);
  sc.end();
  const [x, y] = sc.p(anchor);
  handle.style.left = x + 'px';
  handle.style.top = y + 'px';
  handle.hidden = TRV.still || y < bounds.top + 15 || y > bounds.bottom - 15 || x < 16 || x > sc.W - 16;
}, [stage, stops, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
// Let kit.solid own visibility. Avoid forcing a new context for an offscreen edit.
sc.refresh = paint;

function moveTo(n) {
  state.rewound = false;
  if (state.card === LEARN || state.card === BATH) {
    const step = n < state.n ? invertClosedUniverse : stepClosedUniverse;
    for (let i = 0; i < Math.abs(n - state.n); i++) state.u = step(LAW, state.u);
    state.bath = (state.mode === 'clamp' ? clamped : hot)[n];
  } else if (state.card === INSPECT) {
    const shift = BigInt(6 * state.slice);
    state.x36 = (state.x36 & ~(63n << shift)) | (BigInt(n) << shift);
    state.proposal = couple(state.x36, state.u6);
    state.restored = uncouple(state.proposal.x36, state.proposal.out6);
  }
  state.n = n;
  readouts();
}
const clock = kit.clock({
  play: $('play'), label: $('tau'), max: config[MASS].max, step: 1, keys: false,
  format: (t, max) => Math.floor(t) + ' <small>/ ' + max + '</small>',
  onChange(t, c) {
    const n = Math.floor(t);
    if (!c.playing && t !== n) c.set(n, true);
    if (state.n !== n) moveTo(n);
    paint();
  },
});
function seek(n) {
  clock.pause();
  clock.set(Math.round(n), true);
  moveTo(clock.t);
  paint();
}
function syncTitles() {
  for (const el of document.querySelectorAll('button[aria-label]')) el.title = el.getAttribute('aria-label');
}
document.addEventListener('DOMContentLoaded', syncTitles, { once: true });
function localize() {
  const cfg = config[state.card];
  text('stageTitle', L(...cfg.title));
  text('stageCaption', L(...cfg.caption));
  text('trendTitle', L(...cfg.trend));
  text('controlName', L(...cfg.control));
  $('legend').innerHTML = cfg.legend.map(([c, zh, en]) =>
    '<span><i class="sw ' + c + ' box"></i>' + L(zh, en) + '</span>').join('');
  syncTitles();
  text('auditAxis', bijection256 + '/256');
  readouts();
  paint();
}
const groups = { [MASS]: 'loadChoices', [LEARN]: 'learnChoices', [PARITY]: 'systemChoices',
  [BATH]: 'bathChoices', [INSPECT]: 'inspectorChoices' };
let opening = true;
const cards = kit.cards($('presets'), {
  presets: config, notes: Object.fromEntries(Object.entries(config).map(([id, cfg]) => [id, cfg.note])),
  noteEl: $('presetNote'), tour: $('tour'),
  onPick(id) {
    clock.pause();
    Object.assign(state, { card: id, n: 0, u: coldInit, bath: hotInit, mode: 'hot',
      slice: 0, x36: initialContext, u6: 42, gates: LAW, axis: 0 });
    const cfg = config[id], play = !TRV.still && (!opening || TRV.figure);
    for (const group of stops.children) group.hidden = group.id !== groups[id];
    $('inspectorInputs').hidden = id !== INSPECT;
    if (id === INSPECT) selectSlice(0);
    if (id === BATH) cfg.series[1] = hot.map(matches);
    for (const slider of [$('tick'), $('timeline')]) slider.max = cfg.max;
    handle.setAttribute('aria-valuemax', cfg.max);
    clock.rate = cfg.speed;
    clock.setMax(cfg.max, true);
    clock.set(play ? 0 : cfg.still, true);
    moveTo(Math.floor(clock.t));
    sc.view(camera, 0);
    localize();
    if (play) {
      if (opening) kit.autoplay(clock, stage);
      else clock.play();
    }
    opening = false;
  },
});
for (const id of ['tick', 'timeline']) $(id).addEventListener('input', e => seek(Number(e.target.value)));
$('step').addEventListener('click', () => seek(state.n + 1));
kit.keys({ ' ': clock.toggle, ArrowRight: () => seek(state.n + 1), ArrowLeft: () => seek(state.n - 1),
  Home: () => seek(0), End: () => seek(clock.max) });
$('rew').addEventListener('click', () => seek(0));
$('resetView').addEventListener('click', () => sc.view(camera, 220));
const systems = kit.chips($('systemChoices'), 'system', value => {
  state.system = Number(value);
  seek(state.n);
});
systems.set(state.system, true);

function selectSlice(j) {
  state.slice = j;
  config[INSPECT].series[0] = range(64).map(i => eval6Lut(L1[j], i));
}
// Cited figures omit the deck, so keep the gate inputs with the comparisons.
if (TRV.figure) $('inspectorChoices').prepend($('inspectorInputs'));
for (const [id, count] of [['slice', 6], ['throat', 64], ['gateCode', 16]]) {
  for (const i of range(count)) $(id).add(new Option(String(i), String(i)));
}
$('slice').addEventListener('change', () => {
  selectSlice(Number($('slice').value));
  seek(slice6(state.x36, state.slice));
});
$('throat').addEventListener('change', () => { state.u6 = Number($('throat').value); seek(state.n); });
$('axis').addEventListener('change', () => { state.axis = $('axis').selectedIndex; seek(state.n); });
$('gateCode').addEventListener('change', () => {
  const shift = 4 * state.axis;
  state.gates = (state.gates & ~(15 << shift)) | (Number($('gateCode').value) << shift);
  seek(state.n);
});
for (const pair of range(4)) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.dataset.pair = pair;
  b.textContent = binary(pair, 2) + ' → ' + polarityLabel(pair);
  b.addEventListener('click', () => seek((state.n & ~3) | pair));
  $('pairs').append(b);
}
for (const b of stops.querySelectorAll('[data-tick]')) b.addEventListener('click', () => {
  if (b.dataset.mode) {
    state.mode = b.dataset.mode;
    config[BATH].series[1] = (state.mode === 'clamp' ? clamped : hot).map(matches);
  }
  seek(Number(b.dataset.tick));
});
$('inverse').addEventListener('click', () => {
  seek(16);
  seek(0);
  state.rewound = true;
  readouts();
});
$('app').addEventListener('click', ev => {
  if (ev.detail > 0 && ev.target.closest('#stops button, #resetView')) stage.focus({ preventScroll: true });
});

let drag;
handle.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  e.stopPropagation();
  clock.pause();
  handle.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, n: state.n };
});
handle.addEventListener('pointermove', e => {
  if (!drag || !handle.hasPointerCapture(e.pointerId)) return;
  const dx = e.clientX - drag.x, dy = drag.y - e.clientY;
  const span = Math.min(220, sc.W * 0.6);
  if (!drag.axis) {
    if (Math.hypot(dx, dy) < 3) return;
    drag.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
  }
  const delta = drag.axis === 'x' ? dx : dy;
  const value = drag.n + delta * clock.max / span;
  seek(value);
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', e => {
  const dest = { ArrowRight: state.n + 1, ArrowUp: state.n + 1, ArrowLeft: state.n - 1,
    ArrowDown: state.n - 1, Home: 0, End: clock.max }[e.key];
  if (dest === undefined) return;
  e.preventDefault();
  seek(dest);
});
stage.addEventListener('keydown', ev => {
  if (ev.target === handle || ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const key = ev.key.toLowerCase(), turn = { a: 0.18, d: -0.18 }[key], tilt = { w: 0.14, s: -0.14 }[key];
  if (turn != null) sc.view([sc.cam.yaw + turn, sc.cam.pitch, sc.cam.zoom], 100);
  else if (tilt != null) sc.view([sc.cam.yaw, kit.clamp(sc.cam.pitch + tilt, -1.5, 1.5), sc.cam.zoom], 100);
  else if (key === '+' || key === '=') sc.view([sc.cam.yaw, sc.cam.pitch, kit.clamp(sc.cam.zoom * 1.15, 0.6, 2.6)], 100);
  else if (key === '-') sc.view([sc.cam.yaw, sc.cam.pitch, kit.clamp(sc.cam.zoom / 1.15, 0.6, 2.6)], 100);
  else if (key === 'r') sc.view(camera, 220);
  else return;
  ev.preventDefault();
});

const drawer = $('drawer');
const info = $('infoBtn');
info.addEventListener('click', () => clock.pause());
const theory = TRV.drawer({ drawer, open: info, close: $('close') });
// The open drawer is a modal dialog. The page behind it is inert and Tab stays inside the sheet.
const appEl = $('app');
function syncDrawerModal() {
  const wasInert = appEl.inert;
  if (!drawer.hidden) { appEl.inert = true; appEl.setAttribute('aria-hidden', 'true'); return; }
  appEl.inert = false;
  appEl.removeAttribute('aria-hidden');
  // The shell focuses #infoBtn while #app is still inert, which has no effect. Repeat it now.
  const active = document.activeElement;
  if (wasInert && (!active || active === document.body || drawer.contains(active))) info.focus();
}
new MutationObserver(syncDrawerModal).observe(drawer, { attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();
const DRAWER_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown', e => {
  if (drawer.hidden || e.key !== 'Tab' || e.altKey || e.ctrlKey || e.metaKey) return;
  // Links in the inactive language have no client rects.
  const list = [...drawer.querySelectorAll(DRAWER_FOCUSABLE)]
    .filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
  if (!list.length) { e.preventDefault(); $('close').focus(); return; }
  const first = list[0], last = list[list.length - 1], active = document.activeElement;
  if (e.shiftKey && (active === first || !drawer.contains(active))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (active === last || !drawer.contains(active))) { e.preventDefault(); first.focus(); }
}, true);
drawer.addEventListener('keydown', e => {
  if (e.key.toLowerCase() === 'e') {
    e.stopPropagation();
    theory.close();
  }
});
function copyEvidence() {
  const copy = drawer.querySelector('.drawer-evidence');
  copy.replaceChildren(...Array.from($('evidence').querySelectorAll('.lean'), box => box.cloneNode(true)));
  for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id');
}
kit.keys({ e: () => { if (!TRV.figure) info.click(); } });
TRV.onLang(localize);

cards.pick(cards.initial(MASS));
copyEvidence();
window.TRV_THUMB = async () => {
  cards.pick(MASS);
  await kit.ready();
  paint.now();
};
window.ENDOGENOUS42_DEBUG = Object.freeze({
  evalGate4, rowAxis, evalLgn12, stepLearnAxis, invertLearnAxis, stepClosedUniverse, invertClosedUniverse,
  cognitiveProperTimeRate, tree, eval6Lut, LUT, REFERENCE, polarity, affine, couple, uncouple, precess,
  get state() { return structuredClone({ ...state, t: clock.t, playing: clock.playing }); },
  get audit() {
    return structuredClone({ cold, hot, clamped, flips, scores, reverse, recovered, bijection256, L1, L2 });
  },
});
