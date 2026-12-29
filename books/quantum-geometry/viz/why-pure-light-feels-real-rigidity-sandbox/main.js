'use strict';

const seq = n => Array.from({ length: n }, (_, i) => i);
const modes = seq(64), corners = seq(8);
const pivot = 42, depth = 4;
// Both samples have stationary outer frames. Only the inner six bits contribute load.
const indexAtRest = u => 1 + seq(6).reduce((n, bit) => n + ((u >> bit) & 1), 0);
const indices = [pivot, pivot].map(indexAtRest);
// Count one representative per exchange orbit in each sector (§38.67).
const pairState = (x, y) => ({ symmetric: x <= y, antisymmetric: x < y });
function exchangeCensus() {
  let bosons = 0, fermions = 0, diagonalForbidden = 0;
  for (const x of modes) for (const y of modes) {
    const { symmetric, antisymmetric } = pairState(x, y);
    if (symmetric) bosons++;
    if (antisymmetric) fermions++;
    if (x === y && !antisymmetric) diagonalForbidden++;
  }
  return { total: modes.length ** 2, bosons, fermions, diagonalForbidden, amplification: 2 ** depth };
}
const pairOrbit = exchangeCensus();
const surpriseResidual = (prediction, contact) => contact ^ prediction;
const dream = corners.map(p => surpriseResidual(p, p));
const external = corners.map(e => corners.map(p => surpriseResidual(p, e)));
const surprise = {
  closed: dream.filter(Boolean).length,
  externalNonzero: external.flat().filter(Boolean).length,
  total: corners.length ** 2,
};

// The three base-four digits store interleaved lower and upper bit planes.
// Translate to the origin, rotate (p,n) → (n,p ⊕ n), and translate back.
function rotate42(word) {
  const w = word ^ pivot;
  const p = w & 21, n = (w >> 1) & 21;
  return pivot ^ (n | ((p ^ n) << 1));
}
const wakeStep = ([u, r1, r2, r3], c) => [rotate42(u ^ c), r3, r1 ^ c, r2];
// The order-three rotation has inverse R². Undo the ring permutation before XOR.
const undoWake = ([u, r1, r2, r3], c) => [rotate42(rotate42(u)) ^ c, r2 ^ c, r3, r1];
const start = [pivot, 0, 0, 0], firstControl = 21;
const first = wakeStep(start, firstControl);
const trials = modes.map(c => wakeStep(first, c));
const wake = {
  stateCount: modes.length ** start.length, first,
  restoringControls: modes.filter(c => trials[c][0] === start[0]),
  clearedControls: trials.filter(s => s[3] === start[3]).length,
};
// Frames 2…65 are alternative second ticks from the same first tick.
const registersAt = t => t === 0 ? start : t === 1 ? first : trials[t - 2];

const properTimeSq = (f, b) => 4 * f * b;
const livedTicks = samples => samples.reduce((n, x, i) => n + Number(i > 0 && x !== samples[i-1]), 0);
const frozen = [7, 7, 7, 7], distinct = [1, 2, 4, 7];
function clockAt(t) {
  const f = Math.min(2, t), b = t - f;
  return {
    f, b, flash: properTimeSq(t, 0), folded: properTimeSq(f, b),
    frozen: livedTicks(frozen.slice(0, t)), distinct: livedTicks(distinct.slice(0, t)),
  };
}
const ticks = clockAt(distinct.length);
const ratio = (a, b) => a + ' / ' + b;
const match = indices.map(n => n / indices[0]).join(' : ');
const split = pairOrbit.total + ' = ' + pairOrbit.bosons + ' + ' + pairOrbit.fermions;
const diagonal = ratio(modes.length - pairOrbit.diagonalForbidden, modes.length);
const aperture = ratio(surprise.externalNonzero / corners.length, corners.length);
const otherness = ratio(surprise.externalNonzero, surprise.total) + ' = ' + aperture;
const cleared = ratio(wake.clearedControls, trials.length);
const witnesses = [match, aperture, cleared, 'Δτ² = ' + ticks.folded];

const { kit, L, palette: P } = window.TRV;
const { add, scale, cross, unit } = kit.v3;
const $ = id => document.getElementById(id);
const stage = $('stage'), handle = $('stageHandle'), stops = $('stops');
const ids = [...$('presets').querySelectorAll('[data-preset]')].map(el => el.dataset.preset);
const [PAULI, OTHER, WAKE, FOLD, PILLARS] = ids;
const pillars = [
  ['接触', 'Contact'], ['他者', 'Otherness'], ['尾迹', 'Wake'], ['在场', 'Presence'],
];
const presets = {
  [PAULI]: {
    still: 16, end: 32, rate: 6, view: [-.31, .19, 1], scene: drawPauli,
    title: ['慢光相触 · 泡利墙', 'Slow light meets the Pauli wall'],
    caption: ['指尖与桌面', 'Finger and table'],
    dial: ['接触过程', 'Collision frame'], strip: ['靠近与反弹', 'Approach and rebound'],
    note: ['两枚光结在品红墙前弹开。两粒子不能共占同一个完整的单粒子模式，墙上的 64 格都被排除。',
      'The knots recoil at the magenta wall. Each of its 64 cells marks a complete single-particle mode the two fermions cannot share.'],
    hint: ['拖动琥珀环到中点，再往右推。两枚光结会分开。', 'Drag the amber ring to the midpoint. Keep dragging right to see the knots separate.'],
    legend: [['cyan','指尖','Finger'], ['magenta','排斥边界','Pauli wall'], ['violet','桌面','Table']],
    stops: [[0,'靠近','Approach'], [16,'相触','Touch'], [32,'弹开','Rebound']],
  },
  [OTHER]: {
    still: 2, end: 7, rate: 1.15, view: [-.36, .38, 1], scene: drawOther,
    title: ['白日梦与外界', 'Daydream and contact'],
    caption: ['闭环误差为零 · Chair7', 'Zero loop error · Chair7'],
    dial: ['预测 Ê₃', 'Prediction Ê₃'], strip: ['八种预测的残差', 'Residuals for eight predictions'],
    note: ['闭环总是符合预期。固定外部接触，八个预测中只有一个落在缺角。',
      'A daydream always agrees. With contact fixed, just one prediction lands in the missing corner.'],
    hint: ['把预测调到与接触相同，再偏一格。缺角对应 ε₃ = 0。', 'Match the prediction to the contact, then move one step. The empty corner marks ε₃ = 0.'],
    legend: [['cyan','白日梦','Daydream'], ['magenta','惊奇','Surprise'], ['violet','零残差','Zero']],
    get stops() { return [[contact,'吻合','Match'], [contact ^ 1,'翻一位','Flip one bit']]; },
  },
  [WAKE]: {
    still: 44, end: 65, rate: 7, view: [-.19, 1.01, 1], scene: drawWake,
    title: ['逃出局部的尾迹', 'Beyond local reach'],
    caption: ['第二拍能清除 r₃ 的控制', 'Tick 2 controls clearing r₃'],
    dial: ['初态、第一拍、第二拍试选', 'Start, tick 1, then c₂'], strip: ['第二拍的 64 次独立试选', '64 alternatives at tick 2'],
    note: ['选 c₂ = 42 让观察者复位。第一拍送出的 21 已到外环，所有第二拍选择都擦不掉它。',
      'Choose c₂ = 42 to restore the observer. Every second control leaves 21 on the outer ring.'],
    hint: ['前两格是初态和第一拍，后面每格都从同一第一拍出发。', 'After the start and tick 1, each position tries a new c₂ from the same first tick.'],
    legend: [['cyan','观察者','Observer'], ['violet','近场','Near field'], ['magenta','远场','Far field']],
    stops: [[0,'初态','Start'], [1,'第一拍','Tick 1'], [44,'c₂ = 42','c₂ = 42']],
  },
  [FOLD]: {
    still: 4, end: 4, rate: .75, view: [-.14, .23, 1], scene: drawFold,
    title: ['闪光与折叠光钟', 'Flash and folded clock'],
    caption: ['单程与往返 · 端点间隔', 'One-way and round-trip intervals'],
    dial: ['传播步数', 'Light steps'], strip: ['相邻读数改变了几次？', 'How often did the sample change?'],
    note: ['直行闪光的固有时为零。光结返回时，光钟走过四个时间单位，四个读数留下三次变化。',
      'Proper time is zero for the flash and four for the loop. Four samples show three changes.'],
    hint: ['第二步后开始回返。分别看端点间隔与读数变化次数。', 'After step two the light turns back. Compare the endpoint interval with the count of changes.'],
    legend: [['cyan','闪光','Flash'], ['violet','光结','Knot'], ['magenta','回程','Return']],
    stops: [[0,'发射','Emit'], [2,'折返','Turn'], [4,'返回','Return']],
  },
  [PILLARS]: {
    still: 4, end: 4, rate: .75, view: [-.22, .31, 1], scene: drawPillars,
    title: ['现实的四根支柱', 'Four pillars of reality'],
    caption: ['感质边界', 'Qualia horizon'],
    dial: ['支柱与边界', 'Pillars and horizon'], strip: ['四个约束', 'Four constraints'],
    note: ['依次查看支柱。四项约束都满足时，触感本身从何而来仍是开放问题。',
      'Inspect each pillar. Even with all four constraints, what makes touch feel like anything?'],
    hint: ['拨到最后一格，琥珀环会移到四根柱子上方的开口。', 'At the last step the amber ring moves to the opening above the four pillars.'],
    legend: [['cyan','结构','Structure'], ['violet','慢光结','Knot'], ['magenta','感质边界','Qualia horizon']],
    stops: [...pillars.map((label, i) => [i, ...label]), [4,'开放','Open']],
  },
};
let card = PAULI, contact = 5;
const spec = () => presets[card];
const tick = () => Math.round(clock.t);
const text = (id, value) => { $(id).textContent = value; };
const tuple = v => '(' + v.join(', ') + ')';
const bits = x => x.toString(2).padStart(3, '0');
const { sin, cos, PI } = Math;
const tau = 2 * PI;
const sample = (n, fn) => seq(n + 1).map(i => fn(i / n));
const circle = (radius, a, z = 0) => [radius * cos(a), radius * sin(a), z];
const bead = (key, p, color, r) => sc.bead(p, { key, color, r });
const tube = (key, path, color, width, alpha = 1) =>
  sc.tube(key, path, { color, width, alpha, pick: false });

// Center the model between the actual overlay bands, including stacked mobile controls.
function frame() {
  const title = stage.querySelector('.hud-tl'), legend = stage.querySelector('.hud-bl');
  const top = TRV.thumbMode ? 0 : Math.max(title.offsetTop + title.offsetHeight, stops.offsetTop + stops.offsetHeight) + 5;
  const bottom = TRV.thumbMode ? sc.H : legend.offsetTop - 5;
  stage.style.setProperty('--scene-top', top + 'px');
  stage.style.setProperty('--scene-bottom', sc.H - bottom + 'px');
  const up = [[1,0,0], [0,1,0], [0,0,1]].map(axis => (sc.cy - sc.p(axis)[1]) / sc.unit);
  const origin = scale(up, (sc.cy - (top + bottom)/2) / sc.unit);
  const halfWidth = card === PAULI ? 1.64 : card === OTHER || card === FOLD ? 1.55 : 1.13;
  const pixels = Math.max(1, Math.min((sc.W - 12) / (2*halfWidth), (bottom - top) / 2)) * sc.cam.zoom;
  const r = pixels / sc.unit;
  return { point: v => add(origin, scale(v, r)), r, size: kit.clamp(pixels / 36, 2, 8), top, bottom };
}

// A (2,3) torus knot. Sweep a circular tube normal to its tangent, using
// the torus normal as the first axis so the frame closes after both turns.
function knotPoint(u, v, radius = .144) {
  const a = cos(2*u), b = sin(2*u), c = cos(3*u), d = sin(3*u);
  const r = .44 + .19*c;
  const center = [r*a, .19*d, r*b], normal = [c*a, d, c*b];
  const tangent = [-.57*d*a - 2*r*b, .57*c, -.57*d*b + 2*r*a];
  const binormal = unit(cross(tangent, normal));
  return add(center, add(scale(normal, radius*cos(v)), scale(binormal, radius*sin(v))));
}
const knotMesh = seq(21).map(j => seq(145).map(i => knotPoint(tau*i/144, tau*j/20)));
function knot(key, place, color, size, phase = 0) {
  sc.surface(key, knotMesh.map(row => row.map(place)), {
    color, back: color, pick: false, grid: { every: [6, 5], alpha: .17 },
  });
  const path = u => place(knotPoint(u, 4*u + phase, .147));
  tube(key + '-thread', sample(168, f => path(tau*f)), P.sigma, size*.31, .87);
  for (let i = 0; i < 8; i++) bead(key + '-phase-' + i, path(tau*i/8 + phase/4), P.sigma, size*.63);
}

const separation = t => Math.abs(t - presets[PAULI].still) / presets[PAULI].still;
function drawPauli({ point, size }, t) {
  const gap = .195 * separation(t);
  for (const side of [-1, 1]) {
    const place = ([x,y,z]) => point([side*(.79 + gap - x), -side*y, z]);
    knot(side < 0 ? 'finger' : 'table', place, side < 0 ? P.cyan : P.violet, size, side*t*tau/32);
  }
  // Each of the 8 × 8 cells represents one forbidden (x,x), indexed by six bits.
  const wall = (i,j) => point([0, .16*(i-4), .212*(j-4)]);
  sc.surface('diagonal', wall, {
    u: [0,8], v: [0,8], nu: 8, nv: 8, color: P.magenta,
    alpha: .12 + .22*(1-separation(t)), grid: { every: 1, color: P.magenta, alpha: .8 },
  });
  tube('wall-rim', [[0,0],[8,0],[8,8],[0,8],[0,0]].map(([i,j]) => wall(i,j)), P.magenta, size*.55);
  for (const x of modes) {
    if (pairState(x,x).antisymmetric) continue;
    const i = (x & 7) + .5, j = (x >> 3) + .5;
    sc.line([wall(i-.24,j-.2), wall(i+.24,j+.2)], { color: P.magenta, width: size*.23 });
  }
  return point([-.016-gap,0,0]);
}

// A chamfered unit cell with flat facets and a narrow bevel around each face.
const axes = [[1,0,0],[0,1,0],[0,0,1]];
const signs = i => axes.map((_, bit) => i & (1 << bit) ? 1 : -1);
const vertices = corners.flatMap(i => axes.map((_, axis) =>
  signs(i).map((s,k) => s * (axis === k ? 1 : .88))));
const faces = corners.map(i => [3*i,3*i+1,3*i+2]);
for (let k = 0; k < 3; k++) {
  const a = (k+1)%3, b = (k+2)%3, mask = 1 << k;
  for (const i of [0,mask]) {
    faces.push([0,1<<a,(1<<a)|(1<<b),1<<b].map(offset => 3*(i+offset)+k));
  }
  for (const i of corners.filter(i => !(i & mask))) {
    faces.push([3*i+a,3*i+b,3*(i+mask)+b,3*(i+mask)+a]);
  }
}
function cell(key, center, width, color, point) {
  sc.poly(key, {
    vertices: vertices.map(v => point(add(center, scale(v, width/2)))), faces,
  }, { color, edges: false });
}

function drawOther({ point, size }, t) {
  const error = external[contact][t];
  // The closed ribbon has eight beads, one for each prediction fed back unchanged.
  const loop = (u, v, r = .135) => {
    const rho = .47 + r*cos(v);
    return point([-.8 + rho*cos(u), r*sin(v) + .11*sin(2*u), rho*sin(u)]);
  };
  sc.surface('dream', loop, {
    u: [0,tau], v: [0,tau], nu: 96, nv: 24, color: P.cyan, back: P.cyan,
    grid: { every: [6,6], alpha: .2 },
  });
  const eye = i => loop(tau*i/8, -PI/2, .16);
  for (const i of corners) {
    bead('dream-' + i, eye(i), i === t ? P.sigma : P.cyan, size*1.15);
    tube('rib-' + i, sample(32, f => loop(tau*i/8,tau*f,.14)), P.sigma, size*.26);
  }
  sc.ring(eye(t), { key: 'prediction', r: size*1.8, color: P.sigma });
  // 000 faces the viewer. The other seven XOR words are exactly the occupied cells.
  const center = (i, distance) => {
    const [x,y,z] = signs(i);
    return add([.67,0,0], scale([-x,y,-z], distance));
  };
  for (const i of corners.slice(1)) {
    cell('residual-' + i, center(i, i === error ? .32 : .255), .48, P.magenta, point);
  }
  const hollow = center(0,.255);
  for (const i of corners) for (let k = 0; k < 3; k++) {
    const j = i ^ (1 << k);
    if (i < j) sc.line([i,j].map(w => point(add(hollow, scale(signs(w),.24)))),
      { color: P.violet, width: size*.4, dash: [5,3] });
  }
  const selected = point(center(error, error ? .32 : .255));
  sc.line([eye(t), selected], { color: P.sigma, dash: [5,5], width: size*.28 });
  return selected;
}

function torus(key, place, major, minor, color, grid = false) {
  sc.surface(key, (u,v) => place(circle(major + minor*cos(v), u, minor*sin(v))), {
    u: [0,tau], v: [0,tau], nu: 96, nv: 16, color,
    grid: grid && { every: [4,4], alpha: .24 },
  });
}

function drawWake({ point, size }, t) {
  const state = registersAt(t), radii = [.265, .425, .67, .95];
  const levels = [.12,.04,-.035,-.1];
  const pos = (i, a, dz = 0) => point(circle(radii[i], a, levels[i] + dz));
  const angle = word => tau * (word/64 - .25);
  const knotCenter = ([x,y,z]) => point([.32*x, .32*z, levels[0] - .32*y]);
  knot('observer', knotCenter, P.cyan, size*.62, angle(state[0]));
  for (let i = 0; i < 4; i++) {
    const color = i === 0 ? P.cyan : i === 3 ? P.magenta : P.violet;
    const active = i === 0 || state[i] !== 0;
    const radius = i === 0 ? .018 : .068;
    torus('band-' + i, v => point(add(v,[0,0,levels[i]])), radii[i], radius, active ? color : P.faint, true);
    // Each register has six bit lights and a pointer at the integer word's angle.
    for (let k = 0; k < 6; k++) {
      const on = state[i] & (1 << k);
      bead('bit-' + i + '-' + k, pos(i, tau*k/6, radius), on ? P.sigma : P.stage, size*.73);
    }
    const tip = pos(i, angle(state[i]), radius);
    bead('register-' + i, tip, active ? color : P.dim, size*1.54);
    sc.ring(tip, { key: 'pointer-' + i, color: active ? P.sigma : P.dim, r: size*2 });
  }
  // The reach of a second control ends before r₃. The first pulse stays at angle 21.
  sc.line(sample(96, f => point(circle(.808, f*tau, -.05))), { color: P.sigma, dash: [4,5], alpha: .7 });
  if (t > 0) {
    const a = angle(firstControl), out = t === 1 ? 2 : 3;
    sc.arrow(pos(out-1,a,.09), pos(out,a,.09), { color: P.magenta, width: size*.6, headSize: size*2 });
    bead('wake', pos(out, a, .083), P.magenta, size*1.5);
  }
  return t < 2 ? pos(t*2, angle(t ? firstControl : state[0]), .09) : pos(2, angle(t-2), .085);
}

function drawFold({ point, size }, t) {
  const ray = step => point([-.87 + .138*step, 0, -.76 + .38*step]);
  const wavefront = (u, step) => point(add([-.87, 0, -.76 + .38*step], circle(.138*step,u)));
  sc.surface('null-cone', wavefront, {
    u: [0,tau], v: [.01,4], nu: 64, nv: 16, color: P.cyan, alpha: .18,
    grid: { every: [8,4], color: P.cyan, alpha: .36 },
  });
  for (let i = 1; i <= 4; i++) {
    tube('front-' + i, sample(72, f => wavefront(f*tau, i)), P.cyan, size*.4, i <= t ? .95 : .36);
  }
  sc.line([ray(0),ray(4)], { color: P.cyan, width: size*.5, dash: [4,4] });
  if (t) tube('flash', [ray(0),ray(t)], P.cyan, size*.96);
  bead('flash-tip', ray(t), P.cyan, size*1.7);
  const center = [.44,0,0];
  knot('clock-knot', p => point(add(center, scale(p, .76))), P.violet, size*.9, t*PI/2);
  // The face of the clock marks four light steps. The last one returns to the start.
  const at = i => point(add(center, [.685*sin(i*PI/2), 0, .685*cos(i*PI/2)]));
  for (let i = 0; i < 4; i++) {
    tube('leg-' + i, sample(42, f => at(i+f)), i < 2 ? P.violet : P.magenta, size*1.7, i < t ? 1 : .22);
    bead('sample-' + i, at(i+1), i < t ? P.sigma : P.dim, size*1.35);
  }
  return at(t);
}

function drawPillars({ point, size }, t) {
  // One base carries all four constraints. An open rim hangs above the model.
  const anchor = i => [(i-1.5)*.49, (i === 0 || i === 3) ? .08 : -.21, 0];
  for (const z of [-.68,.29]) {
    sc.surface('bridge-' + z, (u,v) => point([.99*cos(u), .42*sin(u), z + .07*v]),
      { u: [0,tau], v: [-1,1], nu: 80, nv: 4, color: P.violet, grid: { every: [4,4], alpha: .25 } });
    sc.fan(sample(80,f => point([.99*cos(f*tau),.42*sin(f*tau),z+.07])), { fill: P.faint, alpha: .87 });
    tube('rim-' + z, sample(80,f => point([.99*cos(f*tau),.42*sin(f*tau),z+.075])), P.sigma, size*.35);
  }
  for (let i = 0; i < 4; i++) {
    const pos = (a, z, r = .15) => point(add(anchor(i), circle(r, a, z)));
    const active = i <= t, color = active ? P.cyan : P.faint;
    sc.surface('column-' + i, (u,v) => pos(u,v,.122 + .01*cos(12*u)), {
      u: [0,tau], v: [-.605,.23], nu: 48, nv: 12, color,
    });
    for (const z of [-.54,.16]) torus('cap-' + i + '-' + z, v => point(add(anchor(i),add(v,[0,0,z]))), .14, .04, P.violet);
    // Paired bands, seven of eight cells, three radiation rings, three changes.
    const accent = active ? P.sigma : P.dim;
    if (i === 0) {
      for (const z of [-.24,-.14]) tube('contact-' + z, sample(48, f => pos(tau*f,z)), accent, size*1.5);
    } else if (i === 1) {
      for (let j = 0; j < 7; j++) tube('chair-' + j, sample(36, f => pos(tau*f, -.435+j*.07)), accent, size*.86);
    } else if (i === 2) {
      for (let j = 0; j < 3; j++) tube('orbit-' + j, sample(48, f => pos(tau*f, -.36+j*.17,.15+.018*j)),
        active && j === 2 ? P.magenta : accent, size*1.3);
    } else {
      tube('changes', sample(96, f => pos(tau*3*f, -.46+.54*f)), accent, size*1.04);
    }
  }
  knot('crown', v => point(add([0,0,.57], scale(v,.33))), P.violet, size*.55);
  const horizon = a => point(circle(.73,a,.72));
  tube('horizon', sample(108, f => horizon(-PI/2 + .31 + (tau-.62)*f)), P.magenta, size*1.16);
  for (const s of [-1,1]) bead('edge-' + s, horizon(-PI/2+s*.31), P.magenta, size*1.21);
  return t === 4 ? horizon(-PI/2) : point(add(anchor(t), [0,-.15,-.185]));
}

function show(caption, result, rows, detail, trend) {
  text('stageCaption', L(...spec().caption) + ' · ' + caption);
  text('stageResult', result);
  text('detail', detail);
  text('trendValue', trend);
  $('readouts').innerHTML = rows.map(([id, label, value, cls], i) =>
    '<div class="' + (i === 0 ? 'key' : cls || 'wide') + '"><dt>' + label + '</dt><dd id="' + id + '">' +
    value + '</dd></div>').join('');
}

const gain = '2⁴ = ' + pairOrbit.amplification + '×';
const indexRatio = indices.join(' : ') + ' = ' + match;
const compliant = ratio(dream.length - surprise.closed, dream.length);
function update(t) {
  $('lam').value = t;
  $(card === OTHER ? 'prediction' : 'dial').value = t;
  // Hold the initial pulse and the unique recovery long enough to see each one.
  clock.rate = card === WAKE && (t <= 2 || t === spec().still) ? .85 : spec().rate;
  handle.setAttribute('aria-valuenow', t);
  for (const button of stops.querySelectorAll('[data-tick]')) {
    button.setAttribute('aria-pressed', Number(button.dataset.tick) === t);
  }
  const wakeDial = t === 0 ? L('初态','Start') : t === 1 ? 'c₁ = ' + firstControl : 'c₂ = ' + (t-2);
  const value = card === WAKE ? wakeDial : card === OTHER ? bits(t) + '₂ · ' + t : ratio(t, spec().end);
  text('value', value);
  handle.setAttribute('aria-valuetext', value);
  $('lam').setAttribute('aria-valuetext', value);
  if (card === PAULI) {
    const phase = t < spec().still ? L('靠近','Approach') : t === spec().still ? L('接触','Touch') : L('反弹','Rebound');
    show('n = ' + indexRatio,
      phase + ' · ' + L('同模共占','Same-mode pairs') + ' ' + diagonal + ' · ' + gain, [
        ['diagonal', L('费米子同模共占 (x,x)','Fermionic co-occupancy (x,x)'), diagonal],
        ['match', L('同阶慢光节拍与折射率匹配','Same-tier slow-light tempo & index match'), indexRatio],
        ['split', '§38.67 · 64 × 64', split],
        ['bosons', L('对称玻色态','Symmetric bosons'), pairOrbit.bosons, 'c'],
        ['fermions', L('反对称费米态','Antisymmetric fermions'), pairOrbit.fermions, 'v'],
        ['gain', L('深度四的多速率放大','Depth-4 multirate gain'), gain],
      ], 'u₆ = ' + pivot + ' = ' + pivot.toString(2) + '₂ · n = 1 + ' + (indices[0]-1) + ' = ' + indices[0] +
        '\n' + L('墙上每一格代表一种不允许的同模共占。','Each wall cell marks one forbidden same-mode pair.'),
      'MODEL · ' + phase + ' ' + value);
  } else if (card === OTHER) {
    const residual = external[contact][t];
    text('contactValue', bits(contact) + '₂ · ' + contact);
    show(otherness, L('梦','Dream') + ' ' + dream[t] + ' · ε₃ = ' + contact + ' ⊕ ' + t + ' = ' + residual, [
      ['residual', L('外界残差 ε₃','External residual ε₃'), residual],
      ['dreamError', L('白日梦 ε₃','Daydream ε₃'), dream[t], 'c'],
      ['compliant', L('闭环吻合','Loop matches'), compliant, 'c'],
      ['otherness', L('独立接触 · ε₃ ≠ 0','Independent contact · ε₃ ≠ 0') + ' · 8 × 8', otherness],
      ['xor', 'Eₑₓₜ,₃ ⊕ Ê₃', bits(contact) + ' ⊕ ' + bits(t) + ' = ' + bits(residual)],
    ], L('每个接触值都对应 Chair7 的七个实心格和一个缺角。','Each contact gives seven solid cells of Chair7 and one missing corner.'),
    'Ê₃ = ' + t + ' · ε₃ = ' + residual);
  } else if (card === WAKE) {
    const s = registersAt(t);
    show(cleared, wakeDial + ' · ' + tuple(s) + ' · r₃ = ' + s[3], [
      ['registers', '(u, r₁, r₂, r₃)', tuple(s)],
      ['restoring', L('唯一能使 u 复位的 c₂','Only c₂ restoring u'), wake.restoringControls.join(', '), 'c'],
      ['cleared', L('可清除 r₃','Can clear r₃'), cleared, 'm'],
      ['global', L('全局双射 · 64⁴','Global bijection · 64⁴'), wake.stateCount.toLocaleString('en-US')],
      ['inverse', L('全局逆推一步','One global inverse step'), t === 0 ? '—' : tuple(undoWake(s,t === 1 ? firstControl : t-2))],
    ], L('从内到外依次是 u、r₁、r₂、r₃。虚线以外的 r₃ 接收上一拍的 r₂。',
      'Read u, r₁, r₂, r₃ from the center out. Beyond the dashed line, r₃ receives the previous r₂.'),
    t < 2 ? wakeDial : wakeDial + ' · u = ' + s[0] + ' · r₃ = ' + s[3]);
  } else if (card === FOLD) {
    const m = clockAt(t);
    show('c = 1 · Δτ² = 4fb', 'Δτ² = ' + m.flash + ' ↔ ' + m.folded + ' · ' +
      L('变化拍','Lived ticks') + ' ' + m.frozen + ' ↔ ' + m.distinct, [
      ['folded', L('折叠端点 Δτ²','Folded endpoints Δτ²') + ' · (f,b) = ' + tuple([m.f,m.b]), m.folded],
      ['flash', L('闪光 Δτ²','Flash Δτ²') + ' · (f,b) = ' + tuple([t,0]), m.flash],
      ['proper', L('光钟固有时 Δτ','Clock proper time Δτ'), kit.fix(Math.sqrt(m.folded), m.folded === 8 ? 3 : 0)],
      ['frozen', L('冻结 · 变化拍','Frozen · lived ticks'), m.frozen, 'c'],
      ['distinct', L('光结 · 变化拍','Knot · lived ticks'), m.distinct, 'v'],
    ], L('冻结','Frozen') + '  [' + frozen.join(', ') + ']\n' + L('光结','Knot') + '  [' + distinct.join(', ') + ']',
    L('变化','Changes') + ' ' + m.frozen + ' ↔ ' + m.distinct);
  } else {
    const result = t < pillars.length ? L(...pillars[t]) + ' · ' + witnesses[t]
      : L('MODEL 四项约束 · OPEN 感质从何而来？','MODEL · Four pillars  /  OPEN · Qualia');
    show(witnesses.join(' · '), result, [
      ['pillars', L('四项结构约束','Four structural constraints'), witnesses.join(' · ')],
      ['contactPillar', L('同阶慢光匹配 · 费米子共占','Tempo-index match · fermionic co-occupancy'), match + ' · ' + diagonal],
      ['otherPillar', L('他者 · 独立接触','Otherness · independent contact'), otherness],
      ['wakePillar', L('尾迹 · 次拍局域擦除','Wake · tick-2 local erasure'), cleared],
      ['timePillar', L('在场 · 往返间隔与变化拍','Presence · return interval and changes'), witnesses[3] + ' · ' + ticks.distinct],
    ], L('品红环的开口标出模型的边界。感质没有对应的数值。','The open rim marks the model’s limit. There is no numerical reading for qualia.'),
    t === 4 ? 'MODEL / OPEN' : L(...pillars[t]));
  }
}

// The strip uses the same samples as the solid. No interpolation between control trials.
function strip(t) {
  const cv = $('trend');
  if (!cv.clientWidth || !cv.clientHeight) return;
  const dpr = TRV.fitCanvas(cv), ctx = cv.getContext('2d');
  const w = cv.width/dpr, h = cv.height/dpr, pad = 16;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,w,h);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.font = '12px ' + TRV.fonts.data;
  const line = (path, color, width = 1) => {
    ctx.beginPath();
    path.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  function label(value, x,y, color, max = w) {
    ctx.fillStyle = color;
    ctx.fillText(value,x,y,max);
  }
  function dot(x,y,color,r) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x,y,r,0,tau);
    ctx.fill();
  }
  if (card === PAULI) {
    const x = i => pad + i*(w-2*pad)/spec().end;
    const y = (i,sign) => h*.46 + sign*(5 + separation(i)*h*.32);
    for (let i = 0; i <= spec().end; i += 4) {
      line([[x(i),h*.08],[x(i),h*.83]], P.faint);
      if (i % 8 === 0) label(i, x(i),h*.92,P.dim);
    }
    line([[pad,h*.46],[w-pad,h*.46]], P.magenta, 2);
    line([[x(t),h*.08],[x(t),h*.84]], P.amber);
    for (const sign of [-1,1]) {
      line(seq(spec().end+1).map(i => [x(i), y(i,sign)]), sign < 0 ? P.cyan : P.violet, 2);
      dot(x(t),y(t,sign),P.amber,3.6);
    }
    return;
  }
  if (card === WAKE) {
    const left = 38, dx = (w-left-pad)/trials.length;
    const x = c => left + (c+.5)*dx;
    const y = word => h*.8 - word/63*h*.68;
    for (const v of [0,21,42,63]) {
      line([[left,y(v)],[w-pad,y(v)]], P.faint);
      label(v,18,y(v), P.dim);
    }
    for (const c of modes) {
      const [u,,,far] = trials[c];
      dot(x(c), y(u), u === pivot ? P.sigma : P.cyan, u === pivot ? 4 : Math.min(dx*.36,2.7));
      dot(x(c), y(far), P.magenta, Math.min(dx*.4,2.2));
      if ([0,21,42,63].includes(c)) label(c,x(c),h*.92,P.dim);
    }
    if (t >= 2) {
      line([[x(t-2),h*.07],[x(t-2),h*.85]], P.amber);
      dot(x(t-2),y(trials[t-2][0]),P.amber,4);
    }
    return;
  }
  const prediction = card === OTHER;
  const summary = card === PILLARS;
  const rows = prediction ? [corners, dream, external[contact]] : summary
    ? [pillars.map(names => L(...names)), witnesses] : [frozen, distinct];
  const labels = prediction ? ['Ê₃', L('梦','Dream'), 'ε₃'] : summary ? [] : [L('冻结','Frozen'),L('光结','Knot')];
  const startX = summary ? 8 : 60, dx = (w-startX-8)/rows[0].length, dy = (h-16)/rows.length;
  const selected = card === FOLD ? t-1 : t;
  rows.forEach((row,j) => {
    const y = 8 + dy*j;
    if (labels[j]) label(labels[j],startX/2,y+dy/2,P.dim);
    row.forEach((v,i) => {
      const x = startX + i*dx;
      const color = summary ? (j ? P.cyan : P.sigma) : prediction ?
        (j === 0 ? P.sigma : j === 1 ? P.cyan : v ? P.magenta : P.violet) : j ? P.violet : P.cyan;
      ctx.fillStyle = color;
      ctx.globalAlpha = card === FOLD && i >= t ? .04 : .14;
      ctx.fillRect(x+1,y+1,dx-2,dy-2);
      ctx.globalAlpha = 1;
      label(v,x+dx/2,y+dy/2,card === FOLD && i >= t ? P.dim : color,dx-5);
    });
  });
  if (selected >= 0 && selected < rows[0].length) {
    ctx.strokeStyle = P.amber;
    ctx.strokeRect(startX+dx*selected,7,dx,h-14);
  }
}

function draw() {
  const t = tick();
  TRV.hudFit();
  sc.begin();
  const area = frame();
  const active = spec().scene(area, t);
  // Lift along the viewing ray so the collar stays centered on the selected
  // point. The dark rim separates its antialiased amber edge from cyan paths.
  const radius = TRV.still ? area.size * 2.2 : Math.min(area.size * 2.2, handle.offsetWidth / 4);
  const front = add(active, scale(sc.facing(), area.r * 1.9 - sc.p(active)[2]));
  const marker = add(front, scale(sc.facing(), 1.45 * radius * sc.lw / sc.unit));
  bead('rim', front, P.stage, radius * 1.55);
  sc.ring(marker, { key: 'collar', color: P.amber, r: radius });
  bead('selection', marker, P.amber, radius * .47);
  sc.end();
  const [x,y] = sc.p(active), margin = handle.offsetWidth/2 + 3;
  handle.style.left = kit.clamp(x, margin, sc.W - margin) + 'px';
  handle.style.top = kit.clamp(y, area.top + margin, area.bottom - margin) + 'px';
  strip(t);
}
const paint = kit.painter(draw, [stage, stops, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
let inView = true;
let rendered;
const clock = kit.clock({
  play: $('play'), label: $('tau'), step: 1,
  format: (t, max) => Math.round(t) + ' <small>/ ' + max + '</small>',
  onChange(t, c) {
    if (c.playing && !inView) return c.pause();
    const n = Math.round(t);
    if (!c.playing && t !== n) c.set(n, true);
    if (rendered !== n) {
      rendered = n;
      update(n);
      paint();
    }
  },
});
if (TRV.embed && window.IntersectionObserver) {
  new IntersectionObserver(entries => {
    inView = entries.at(-1).isIntersecting;
    if (!inView) clock.pause();
  }).observe(stage);
}
function seek(n) {
  clock.pause();
  clock.set(n);
  if (!inView) sc.refresh();
}
clock.stepBy = delta => seek(tick() + delta);
function copyAriaTitles() {
  for (const b of document.querySelectorAll('.tbtn')) {
    b.title = TRV.L(b.dataset.ariaZh || b.getAttribute('aria-label') || '', b.dataset.ariaEn || b.getAttribute('aria-label') || '');
  }
}
document.addEventListener('DOMContentLoaded', copyAriaTitles);

function renderStops() {
  stops.innerHTML = spec().stops.map(([n, zh, en]) =>
    '<button class="chip" type="button" data-tick="' + n + '">' + L(zh,en) + '</button>').join('');
}
function localize() {
  const p = spec();
  text('stageTitle', L(...p.title));
  text('dialLabel', L(...p.dial));
  text('trendTitle', L(...p.strip));
  text('hint', L(...p.hint));
  text('viewHelp', L('拖动或用 A D W S 旋转，加减键缩放，R 复位。左右拖动琥珀环或用方向键逐步选择。',
    'Drag or use A D W S to orbit, plus and minus to zoom, R to reset. Drag the amber ring horizontally or use the arrow keys to step.'));
  text('numEvidence', split + ' · ' + L('共占','Shared') + ' ' + diagonal +
    '\nChair7 · ' + otherness +
    '\nc₁ = ' + firstControl + ' → ' + tuple(first) +
    '\nc₂ = ' + wake.restoringControls[0] + ' → ' + tuple(trials[wake.restoringControls[0]]) +
    '\nΔτ² = ' + ticks.flash + ' ↔ ' + ticks.folded + ' · ' + L('变化','Changes') + ' ' + ticks.frozen + ' ↔ ' + ticks.distinct);
  $('legend').innerHTML = p.legend.map(([color,zh,en]) =>
    '<span><i class="sw ' + color + '"></i>' + L(zh,en) + '</span>').join('');
  renderStops();
  copyAriaTitles();
  handle.title = L('左右拖动','Drag horizontally');
  update(tick());
  paint();
}

let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(ids.map(id => [id, presets[id].note])),
  onPick(id) {
    clock.pause();
    card = id;
    const other = card === OTHER;
    $('dial').hidden = other;
    $('boundary').hidden = $('prediction').hidden = !other;
    $('dialLabel').parentElement.htmlFor = other ? 'prediction' : 'dial';
    $('value').setAttribute('for', other ? 'prediction' : 'dial');
    contact = 5;
    $('contact').value = contact;
    const p = spec();
    clock.setMax(p.end, true);
    for (const el of [$('lam'), $('dial')]) Object.assign(el, { min: 0, max: p.end, step: 1 });
    handle.setAttribute('aria-valuemax', p.end);
    const autoplay = opening && TRV.figure;
    const play = !TRV.still && (autoplay || !opening);
    clock.set(play ? 0 : p.still, true);
    rendered = tick();
    sc.view(p.view, 0);
    localize();
    if (play) {
      if (autoplay) {
        // The half-visible notification can precede our own observer on fast entry.
        kit.autoplay({
          play() { inView = true; clock.play(); },
          pause: clock.pause,
          get playing() { return clock.playing; },
        }, stage);
      } else {
        if (!inView) {
          stage.scrollIntoView({ block: 'center', behavior: 'instant' });
          inView = true;
        }
        clock.play();
      }
    }
  },
});
stops.onclick = event => {
  const button = event.target.closest('button');
  if (button) seek(Number(button.dataset.tick));
};
$('contact').oninput = e => {
  clock.pause();
  contact = Number(e.target.value);
  renderStops();
  update(tick());
  paint();
  if (!inView) sc.refresh();
};
for (const id of ['stops', 'stageHandle', 'rew', 'step', 'resetView']) {
  $(id).addEventListener('click', e => {
    if (e.detail > 0 && e.target.closest('button')) stage.focus({ preventScroll: true });
  });
}
for (const id of ['lam','dial','prediction']) $(id).oninput = e => seek(Number(e.target.value));
$('rew').onclick = () => seek(0);
$('step').onclick = () => clock.stepBy(1);
$('resetView').onclick = () => sc.view(spec().view, 240);

let drag;
handle.addEventListener('pointerdown', e => {
  if (e.button !== 0 || drag) return;
  clock.pause();
  drag = { id: e.pointerId, x: e.clientX, t: tick(), span: Math.min(240, 36*spec().end) };
  handle.setPointerCapture(e.pointerId);
});
handle.addEventListener('pointermove', e => {
  if (drag?.id !== e.pointerId) return;
  seek(Math.round(drag.t + (e.clientX - drag.x)*spec().end/drag.span));
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', e => {
  const delta = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
  if (!delta && e.key !== 'Home' && e.key !== 'End') return;
  e.preventDefault();
  e.stopPropagation();
  seek(delta ? tick() + delta : e.key === 'Home' ? 0 : spec().end);
});
stage.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const { yaw, pitch, zoom } = sc.cam, key = e.key.toLowerCase();
  const turn = { a: [.18,0], d: [-.18,0], w: [0,.14], s: [0,-.14] }[key];
  if (turn) sc.view([yaw + turn[0], kit.clamp(pitch + turn[1], -1.5, 1.5), zoom], 120);
  else if (['+','=','-'].includes(key)) sc.view([yaw, pitch, kit.clamp(zoom * (key === '-' ? 1/1.15 : 1.15), .6, 2.6)], 120);
  else if (key === 'r') $('resetView').click();
  else return;
  e.preventDefault();
});
const drawer = $('drawer');
const info = $('infoBtn');
info.addEventListener('click', () => clock.pause());
const theory = TRV.drawer({ drawer, open: info, close: $('closeInfo') });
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
  if (!list.length) { e.preventDefault(); $('closeInfo').focus(); return; }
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
kit.keys(Object.fromEntries([...ids.map((id,i) => [String(i+1), () => cards.pick(id)]),
  ['e', () => { if (!TRV.figure) info.click(); }]]));
TRV.onLang(localize);
TRV.onLang(copyEvidence);
cards.pick(cards.initial(PAULI));
copyEvidence();
opening = false;
window.TRV_THUMB = async () => { cards.pick(PAULI); await kit.ready(); paint.now(); };

window.PURE_LIGHT_REALITY_DEBUG = Object.freeze({
  indexAtRest, pairState, surpriseResidual, rotate42, wakeStep, undoWake, properTimeSq, livedTicks, clockAt,
  get state() {
    const t = tick();
    return {
      card, t: clock.t, frame: t, playing: clock.playing, still: spec().still,
      prediction: Number($('prediction').value), contact,
      residual: surpriseResidual(Number($('prediction').value), contact),
      registers: card === WAKE ? [...registersAt(t)] : null,
      control: card === WAKE && t > 1 ? t-2 : null,
    };
  },
  get audit() { return structuredClone({ pairOrbit, surprise, wake, ticks, indices, witnesses }); },
});
