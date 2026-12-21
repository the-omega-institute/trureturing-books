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
function trace(initial) {
  const path = [initial];
  for (let i = 0; i < 16; i++) path.push(stepClosedUniverse(LAW, path.at(-1)));
  return path;
}
const cold = trace(coldInit), hot = trace(hotInit);
const flips = cold.map((u, i) => i ? pop(u.brain12 ^ cold[i - 1].brain12) : 0);

const eval6Lut = (word, address) => Number((word >> BigInt(address & 63)) & 1n);
const parity = ctx => pop(ctx & 15) & 1;
function tree(ctx) {
  const left = evalGate4(6, ctx), right = evalGate4(6, ctx >> 2);
  return { left, right, out: evalGate4(6, left | (right << 1)) };
}
const contexts = range(16);
const correct = f => contexts.filter(i => f(i) === parity(i)).length;
const scores = {
  single: range(16).filter(g => correct(i => evalGate4(g, i)) === 16).length,
  tree: correct(i => tree(i).out),
  lut: correct(i => eval6Lut(LUT, i)),
  full: range(64).filter(i => eval6Lut(REFERENCE, i) === (pop(i) & 1)).length,
};
const polarity = pair => [null, -1, 1, 0][pair & 3];

const { kit, L, palette: P } = window.TRV;
const { add, scale } = kit.v3;
const $ = id => document.getElementById(id);
const text = (id, value) => { $(id).textContent = value; };
const stage = $('stage'), handle = $('stageHandle');
const PRESETS = [...document.querySelectorAll('[data-preset]')].map(b => b.dataset.preset);
const [MASS, LEARN, PARITY, BATH, INSPECT] = PRESETS;
const lutBit = address => eval6Lut(REFERENCE, address);
const rate = load => cognitiveProperTimeRate(12, load);
const gateCount = system => system === 1 ? 1 : 3;
const config = {
  [MASS]: {
    max: 3, still: 3, speed: 0.6, control: ['活跃层数', 'Active layers'],
    title: ['参数静质量', 'Parameter rest mass'], caption: ['外置显存不压低空间，喉口内每层都占一份预算。', 'Only layers inside throat 42 slow the local clock.'],
    note: ['外部显存控制左侧头像。右侧每层含逻辑门和一张 6-LUT，三位空间的八个白点围住下沉的网面。', 'External VRAM drives the left avatar. On the right each layer adds gates and a 6-LUT. Eight white points mark the 3-bit space around the well.'],
    trend: ['局部帧率', 'Local frame rate'], series: [range(4).map(rate), range(4).map(() => rate(0))],
    legend: [['cy', '内生', 'Internal'], ['mg', '外置', 'External'], ['vi', '空间', 'Space']],
  },
  [LEARN]: {
    max: 16, still: 6, speed: 1.3, control: ['拍数', 'Tick'],
    title: ['喉口 42 · 可逆学习', 'Throat 42 · Reversible learning'], caption: ['三组门逐位学会 XOR、NAND 和 OR。', 'Three gates learn XOR, NAND and OR one bit at a time.'],
    note: ['第六拍学完，六个热比特留在环上。随后十拍不再放热。倒转十六拍，皮层和辐射环一同复原。', 'By tick six the ring holds six heat bits. The next ten ticks add none. Reversing all sixteen ticks restores the cortex and ring.'],
    trend: ['翻转与环内热比特', 'Flips and heat bits'], series: [flips, cold.map(u => pop(u.rad48))],
    legend: [['cy', '吻合', 'Match'], ['mg', '误差与热', 'Error / heat'], ['vi', '喉口', 'Throat']],
  },
  [PARITY]: {
    max: 15, still: 11, speed: 2, control: ['四步输入', 'Context'],
    title: ['四步奇偶', 'Four-step parity'], caption: ['两层异或与查表给出相同的答案。', 'Two XOR layers and a lookup give the same answer.'],
    note: ['只看低两位，0000 和 0100 无法区分。第二对输入把奇偶性翻转了。', 'A single gate sees the same low pair in 0000 and 0100. The other pair changes the parity.'],
    trend: ['异或树与单门', 'XOR tree and single gate'], series: [contexts.map(i => tree(i).out), contexts.map(i => evalGate4(6, i))],
    legend: [['cy', '输出 1', 'Bit 1'], ['vi', '输出 0', 'Bit 0'], ['mg', '单门误差', 'Single miss']],
  },
  [BATH]: {
    max: 16, still: 8, speed: 1.3, control: ['拍数', 'Tick'],
    title: ['热浴反作用', 'Thermal back-action'], caption: ['同一条规律，两种初始辐射环。', 'One law, two starting radiation rings.'],
    note: ['热浴使 G₁₂ 在第 4 拍达到 0x189 = ¬0xE76。第 4 至 16 拍保持不变，第 8 拍与冷浴逐位相反。', 'In the hot bath G₁₂ reaches 0x189 = ¬0xE76 at tick 4. It stays there through tick 16. At tick 8 the two cortices differ in every bit.'],
    trend: ['吻合位数', 'Matching bits'], series: [cold.map(matches), hot.map(matches)],
    legend: [['cy', '吻合', 'Match'], ['mg', '误差与热', 'Error / heat'], ['vi', '喉口', 'Throat']],
  },
  [INSPECT]: {
    max: 63, still: 42, speed: 6, control: ['六位地址', 'Address'],
    title: ['门、查表与三值', 'Gates, lookup and polarity'], caption: ['三张四位表和一张六十四位表都按地址取位。', 'The three gates and the 64-bit table each select one row.'],
    note: ['低三位驱动逻辑门，六位一起查表。低两位去掉 00，留下负、正、零三种极性。', 'The gates use three low bits and the table uses all six. Removing 00 from the low pair leaves negative, positive and neutral.'],
    trend: ['64 位真值表', '64-bit truth table'], series: [range(64).map(i => lutBit(i))],
    legend: [['cy', '位 1', 'Bit 1'], ['vi', '位 0', 'Bit 0'], ['mg', '去掉 00', 'Omit 00']],
  },
};
const state = { card: MASS, n: 0, system: 2, u: coldInit, bath: hotInit };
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
  const top = TRV.thumbMode ? 0 : Math.max(title.offsetTop + title.offsetHeight, $('resetView').offsetHeight + 14) + 6;
  const bottom = TRV.thumbMode ? sc.H : foot.offsetTop - 6;
  stage.style.setProperty('--scene-top', top + 'px');
  stage.style.setProperty('--scene-bottom', sc.H - bottom + 'px');
  const basis = axes.map(i => sc.p(axes.map(j => +(i === j))));
  const paired = state.card === MASS || state.card === BATH;
  const height = bottom - top;
  const size = Math.max(1, Math.min(sc.W * (paired ? 0.233 : 0.448), height * 0.51));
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
    bead(key + (live ? '-heat-' : '-slot-') + i, slot(i), live ? P.magenta : P.dim,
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
  const packet = state.n < 16 ? Number(cold[state.n + 1].rad48 >> 45n) : 0;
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
  const at = model(0.75);
  cortex('hot', at, state.bath, px, clock.t - state.n);
  return at(circle(tau * state.n / 17, 0.75, 0.08));
}

function lookup(at, address, px, word) {
  let selected;
  for (const i of range(64)) {
    const on = eval6Lut(word, i), x = ((i & 7) - 3.5) * 0.156, y = ((i >> 3) - 3.5) * 0.156;
    const p = at([x, y, on * 0.026]);
    bead('lut-' + i, p, tone(on), px * 0.05);
    if (address === i) selected = p;
  }
  sc.ring(selected, { r: px * 0.086, normal: [0, 0, 1], color: P.amber });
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
  sc.ring(single ? mid[0] : root, { normal: [0, 0, 1], r: px * 0.2, color: single && left !== out ? P.magenta : P.sigma });
  return lookup(p => center(add([0.52, 0, 0], scale(p, 0.67))), ctx, px * 0.67, LUT);
}

function drawInspector({ model, px }) {
  const at = model(0.5), x = state.n & 7;
  const selected = lookup(p => at(add([0.32, 0.12, 0.12], scale(p, 0.91))), state.n, px * 0.91, REFERENCE);
  for (const k of axes) {
    const row = rowAxis(x, k);
    for (const i of range(4)) {
      const p = at([-0.87 + 0.19 * k, (i - 1.5) * 0.21, i * 0.14 - 0.19]);
      bead('gate-' + k + '-' + i, p, tone(evalGate4(LAW >> (4 * k), i)), px * 0.066);
      if (i === row) {
        sc.ring(p, { normal: [0, 0, 1], color: P.sigma, r: px * 0.092 });
        sc.line([p, selected], { color: P.sigma, width: 1, alpha: 0.62 });
      }
    }
  }
  for (const i of range(4)) {
    const p = at([(i - 1.5) * 0.32, -0.63, -0.38 + 0.13 * (polarity(i) ?? 0)]);
    if (i) bead('pole-' + i, p, tone(i === 2), px * 0.08);
    else sc.ring(p, { normal: [0, 0, 1], color: P.magenta, r: px * 0.07 });
    if (i === (state.n & 3)) sc.ring(p, { normal: [0, 0, 1], color: P.sigma, r: px * 0.11 });
  }
  return selected;
}

const scenes = { [MASS]: drawMass, [LEARN]: drawLearning, [BATH]: drawBath, [PARITY]: drawParity, [INSPECT]: drawInspector };
function show(result, rows) {
  text('stageResult', result);
  $('readouts').replaceChildren(...rows.map(([id, label, value], i) => {
    const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    d.className = i ? 'wide' : 'key';
    dt.textContent = label;
    dd.id = id;
    dd.textContent = value;
    d.append(dt, dd);
    return d;
  }));
}

function readouts() {
  const { n, u, bath, card, system } = state;
  const cfg = config[card];
  text('tickOut', n);
  text('trendValue', cfg.series.map(v => v[n]).join(' / '));
  for (const id of ['tick', 'timeline']) $(id).value = n;
  handle.setAttribute('aria-valuenow', n);
  handle.setAttribute('aria-valuetext', L(...cfg.control) + ' ' + n);
  const ratio = v => v + ' / 16';
  if (card === MASS) {
    const a = 2 ** 54, b = -a, c = 1;
    show('VRAM · ' + rate(0) + '     |     42 · ' + rate(n), [
      ['load', L('内生帧率', 'Internal frame rate'), '12 / ' + (1 + n) + ' = ' + rate(n)],
      ['external', L('外置负载', 'Off-universe VRAM · internal load'), 0],
      ['mass', L('活跃参数位', 'Active parameter bits'), n + ' × (12 + 64) = ' + n * 76],
      ['round', L('浮点舍入损失', 'Floating-point rounding loss'), '(a + b) + 1 = ' + ((a + b) + c) + '   ·   a + (b + 1) = ' + (a + (b + c))],
      ['terms', L('外置输入', 'External inputs'), 'a = 2⁵⁴   ·   b = −a'],
    ]);
  } else if (card === LEARN) {
    const emitted = n ? pop(u.rad48 >> 45n) : 0;
    const heat = pop(u.rad48);
    show('t = ' + n + '   ·   ' + hex(u.brain12) + '   ·   ' + L(heat + ' 个热比特', heat + (heat === 1 ? ' heat bit' : ' heat bits')), [
      ['brain', L('皮层与规律', 'Cortex and law'), hex(u.brain12) + ' → ' + hex(LAW)],
      ['flips', L('本拍翻转', 'Flips this tick'), flips[n]],
      ['rate', L('认知固有时率', 'Cognitive proper-time rate'), rate(flips[n])],
      ['errors', L('本拍惊奇与新增热', 'Surprise and new heat this tick'), (n ? surprise(cold[n - 1]) : 0) + ' / ' + emitted],
      ['rad', L('辐射环', 'Radiation ring'), hex(u.rad48, 12)],
      ['registers', L('环境、过去、现在', 'Environment, past, now'), [u.env3, u.past3, u.now3].map(v => binary(v, 3)).join(' · ')],
    ]);
  } else if (card === BATH) {
    show(hex(u.brain12) + '    |    ' + hex(bath.brain12) + ' · ' + matches(bath) + '/12', [
      ['hot', L('热浴皮层', 'Hot cortex'), hex(bath.brain12)],
      ['arrival', L('初始至第 4 拍', 'Ticks 0–4'), hot.slice(0, 5).map(v => hex(v.brain12)).join(' → ')],
      ['hold', L('第 4 至 16 拍不变', 'Unchanged at ticks 4–16'), hex(hot[4].brain12)],
      ['wrap', L('第 17 拍回流', 'Tick 17 wraparound'), hex(hot[16].brain12) + ' → ' + hex(stepClosedUniverse(LAW, hot[16]).brain12)],
      ['match', L('冷、热吻合位数', 'Cold and hot matches'), matches(u) + '/12   ·   ' + matches(bath) + '/12'],
      ['coldRad', L('冷环从零开始', 'Cold ring from zero'), hex(u.rad48, 12)],
      ['hotRad', L('热环从全一开始', 'Hot ring from all ones'), hex(bath.rad48, 12)],
      ['complement', L('目标的反码', 'Complement of law'), '¬' + hex(LAW) + ' = ' + hex((~LAW) & 4095)],
    ]);
  } else if (card === PARITY) {
    const { left, right, out } = tree(n);
    show(binary(n, 4) + ' · S' + system + ' = ' + (system === 1 ? left : out) + ' · LUT ' + eval6Lut(LUT, n) + ' · τ = ' + rate(gateCount(system)), [
      ['rate', L('固有时率', 'Proper-time rate'), '12 / ' + (1 + gateCount(system)) + ' = ' + rate(gateCount(system))],
      ['single', L('全对的单门数', 'Single gates solving all contexts'), ratio(scores.single)],
      ['prediction', L('单门预测与实际奇偶', 'Single XOR and actual parity'), left + ' / ' + parity(n)],
      ['tree', L('两层异或正确数', 'Two-layer XOR hits'), ratio(scores.tree)],
      ['levels', 'L₋₁ → L₋₂ · XOR (6, 6, 6)', left + ' ⊕ ' + right + ' = ' + out],
      ['lut', 'π₄ · 0…15 · ' + hex(LUT), ratio(scores.lut)],
      ['full', 'π₆ · 0…63 · ' + hex(REFERENCE), scores.full + ' / 64'],
    ]);
  } else {
    const pole = polarity(n);
    const sign = pole === null ? '∅' : pole === 1 ? '+1' : String(pole);
    show(binary(n, 6) + ' → ' + lutBit(n) + '   ·   ' + binary(n & 3, 2) + ' → ' + sign, [
      ['output', '4 + 4 + 4 = 12 bit', binary(n & 7, 3) + ' → ' + binary(evalLgn12(LAW, n & 7), 3)],
      ...axes.map(k => ['gate' + k, ['XOR', 'NAND', 'OR'][k] + ' · 00 01 10 11', range(4).map(i =>
        (i === rowAxis(n, k) ? '[' : '') + evalGate4(LAW >> (4 * k), i) + (i === rowAxis(n, k) ? ']' : '')).join(' ')]),
      ['lookup', 'π₆ · ' + hex(REFERENCE) + ' · ' + scores.full + '/64', '(LUT >> ' + n + ') & 1 = ' + lutBit(n)],
      ['pole', '(2 × 2) − 1 = 3', '01 → −1 · 10 → +1 · 11 → 0'],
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
  g.dot(state.n, series[0][state.n], P.amber, 4);
}

let inView = true;
const paint = kit.painter(() => {
  trend();
  const rect = stage.getBoundingClientRect();
  if (!inView || !rect.width || !rect.height || rect.bottom <= 0 || rect.top >= innerHeight ||
      rect.right <= 0 || rect.left >= innerWidth) return;
  sc.begin();
  const bounds = frame();
  const anchor = scenes[state.card](bounds);
  bead('selection', anchor, P.amber, 5);
  sc.end();
  const [x, y] = sc.p(anchor);
  handle.style.left = x + 'px';
  handle.style.top = y + 'px';
  handle.hidden = TRV.still || y < bounds.top + 15 || y > bounds.bottom - 15 || x < 16 || x > sc.W - 16;
}, [stage, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
// kit.cards and kit.chips call refresh on release. Use the guarded painter
// without setting kit.solid's flag that forces a parked renderer awake.
sc.refresh = paint;
if (window.IntersectionObserver) {
  new IntersectionObserver(entries => {
    inView = entries.at(-1).isIntersecting;
    if (inView) paint();
  }).observe(stage);
} else {
  window.addEventListener('scroll', paint, { passive: true });
}

function moveTo(n) {
  if (state.card === LEARN || state.card === BATH) {
    const step = n < state.n ? invertClosedUniverse : stepClosedUniverse;
    for (let i = 0; i < Math.abs(n - state.n); i++) {
      state.u = step(LAW, state.u);
      state.bath = step(LAW, state.bath);
    }
  }
  state.n = n;
  readouts();
}
const clock = kit.clock({
  play: $('play'), label: $('tau'), max: config[MASS].max, step: 1,
  format: (t, max) => Math.floor(t) + ' <small>/ ' + max + '</small>',
  onChange(t) {
    if (state.n !== Math.floor(t)) moveTo(Math.floor(t));
    paint();
  },
});
function seek(n) {
  clock.pause();
  clock.set(n);
}
function localize() {
  const cfg = config[state.card];
  text('stageTitle', L(...cfg.title));
  text('stageCaption', L(...cfg.caption));
  text('trendTitle', L(...cfg.trend));
  text('controlName', L(...cfg.control));
  $('legend').innerHTML = cfg.legend.map(([c, zh, en]) =>
    '<span><i class="sw ' + c + ' box"></i>' + L(zh, en) + '</span>').join('');
  for (const el of document.querySelectorAll('button[aria-label]')) el.title = el.getAttribute('aria-label');
  readouts();
  paint();
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets: config, notes: Object.fromEntries(PRESETS.map(id => [id, config[id].note])),
  noteEl: $('presetNote'), tour: $('tour'),
  onPick(id) {
    clock.pause();
    Object.assign(state, { card: id, n: 0, u: coldInit, bath: hotInit });
    const cfg = config[id], play = !TRV.still && (!opening || TRV.figure);
    $('systemChoices').hidden = id !== PARITY;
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
$('step').addEventListener('click', () => clock.stepBy(1));
$('rew').addEventListener('click', () => seek(0));
$('resetView').addEventListener('click', () => sc.view(camera, 220));
const systems = kit.chips($('systemChoices'), 'system', value => {
  state.system = Number(value);
  seek(state.n);
  readouts();
});
systems.set(state.system, true);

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
  seek(state.card === LEARN || state.card === BATH ? value : Math.round(value));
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
function closeDrawer() { drawer.close(); drawer.hidden = true; $('infoBtn').focus({ preventScroll: true }); }
$('infoBtn').addEventListener('click', () => { drawer.hidden = false; drawer.showModal(); $('close').focus(); clock.pause(); });
$('close').addEventListener('click', closeDrawer);
drawer.addEventListener('cancel', ev => { ev.preventDefault(); closeDrawer(); });
drawer.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Escape' || ev.key.toLowerCase() === 'e') { ev.preventDefault(); closeDrawer(); } });
kit.keys({ e: () => (drawer.open ? closeDrawer() : $('infoBtn').click()) });
TRV.onLang(localize);

cards.pick(cards.initial(MASS));
window.TRV_THUMB = async () => {
  cards.pick(MASS);
  await kit.ready();
  paint.now();
};
window.ENDOGENOUS42_DEBUG = Object.freeze({
  evalGate4, rowAxis, evalLgn12, stepLearnAxis, invertLearnAxis, stepClosedUniverse, invertClosedUniverse,
  cognitiveProperTimeRate, tree, eval6Lut, LUT, REFERENCE, polarity,
  get state() { return structuredClone({ ...state, t: clock.t, playing: clock.playing }); },
  get audit() {
    let reverse = cold[16];
    for (let i = 0; i < 16; i++) reverse = invertClosedUniverse(LAW, reverse);
    return structuredClone({ cold, hot, flips, scores, reverse });
  },
});
