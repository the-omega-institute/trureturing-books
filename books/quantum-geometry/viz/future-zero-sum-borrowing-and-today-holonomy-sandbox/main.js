'use strict';

const seq = n => Array.from({ length: n }, (_, i) => i);
const words = seq(64);
const xor = xs => xs.reduce((a, b) => a ^ b, 0);
const aperture = 0x2A;
function zeroSum(today) {
  const debt = xor(words.filter(w => w !== today));
  // The signed energy ledger is a separate, equal-magnitude model.
  return { today, debt, xor: xor(words), net: today ^ debt, rest: today, binding: -debt || 0 };
}

function borrow(t) {
  // Six equal advances and six equal payments in model units.
  const installment = aperture / 6;
  const principal = Math.min(t, 6) * installment, repaid = Math.max(t - 6, 0) * installment;
  let balance = 0;
  const history = [balance];
  for (let i = 1; i <= t; i++) {
    balance += i <= 6 ? installment : -installment;
    history.push(balance);
  }
  return { u: aperture, principal, repaid, net: principal - repaid, history };
}

const pack = (p, n, u) => (p & 7) | ((n & 7) << 3) | ((u & 63) << 6);
const unpack = h => [h & 7, (h >> 3) & 7, (h >> 6) & 63];
const rotateDigit = [1, 3, 2, 0];
const rot42 = u => rotateDigit[u & 3] | rotateDigit[u >> 2 & 3] << 2 | rotateDigit[u >> 4 & 3] << 4;
// Eq. (38.53.2) uses the *incoming* three pairs of gate bits.
function force(n, u) {
  let value = 0;
  for (let k = 0; k < 3; k++) {
    const a = n >> ((k + 1) % 3) & 1, b = n >> ((k + 2) % 3) & 1;
    const mode = u >> (2*k) & 3;
    value |= [0, 1, a, 1 ^ (a & b)][mode] << k;
  }
  return value;
}
function phi(h, E, delta) {
  const [p, n, u] = unpack(h);
  return pack(n, p ^ force(n, u) ^ E, rot42(u ^ delta));
}
function inverse(h, E, delta) {
  const [n, out, next] = unpack(h);
  // R₄₂ has order three. Undo precession before removing the mask.
  const u = rot42(rot42(next)) ^ delta;
  return pack(out ^ E ^ force(n, u), n, u);
}
const defaultDelta = 63;
function trajectories(doerDelta = defaultDelta) {
  function run(delta) {
    const start = pack(0, 0, aperture), first = phi(start, 7, delta);
    return [start, first, phi(first, 3, 0)];
  }
  return { waiter: run(0), doer: run(doerDelta) };
}

const { kit, L, palette: P } = window.TRV;
const { add, sub, scale, cross, dot, rot, unit, lerp, len } = kit.v3;
const X = [1,0,0], Y = [0,1,0], Z = [0,0,1], O = [0,0,0];
const axes = [Z, X, Y]; // X → Y about Z, Y → Z about X, Z → X about Y.
const radians = Math.PI / 180;
const clean = a => a.map(x => Math.abs(x) < 1e-14 ? 0 : x);
function holonomy(t) {
  // On a great circle, rotating the tangent with the radius is parallel transport.
  let point = X, tangent = Y;
  for (const axis of axes) {
    const degrees = Math.min(t, 90), arc = degrees * radians;
    point = clean(rot(point, axis, arc));
    tangent = clean(rot(tangent, axis, arc));
    t -= degrees;
    if (t <= 0) break;
  }
  const displacement = sub(point, X);
  const angle = len(displacement) ? null : Math.atan2(dot(X, cross(Y, tangent)), dot(Y, tangent)) / radians;
  return { point, tangent, displacement, angle };
}
function multiply([a, ...v], [b, ...w]) {
  const vector = add(add(scale(v, b), scale(w, a)), cross(v, w));
  return [a*b - dot(v, w), ...vector];
}
function spinor() {
  const integer = axes.reduce((q, axis) => multiply([1, ...axis], q), [1,0,0,0]);
  const norm = Math.hypot(...integer);
  return { integer, norm, unit: integer.map(x => x / norm) };
}

function tree(t) {
  // Breadth-first numbering. A pulse records exactly the new frontier.
  const root = 0, edges = [], wake = [2 ** root];
  let frontier = [root];
  for (let level = 1; level <= t; level++) {
    const next = [];
    for (const parent of frontier) {
      for (const child of [2*parent + 1, 2*parent + 2]) {
        edges.push([parent, child]);
        next.push(child);
      }
    }
    wake.push(next.reduce((bits, node) => bits | (1 << node), 0));
    frontier = next;
  }
  // Only the last leaf copies the public value. It cannot write older pulses.
  const late = 30;
  const surface = [unpack(trajectories().doer[1])[1], 0];
  const route = [];
  if (frontier.includes(late)) {
    surface[1] = surface[0];
    const parentOf = new Map(edges.map(([parent,child]) => [child,parent]));
    for (let node = late; node !== undefined; node = parentOf.get(node)) route.unshift(node);
  }
  return { root, late, edges, wake, surface, route };
}

const $ = id => document.getElementById(id);
const stage = $('stage'), handle = $('stageHandle'), stops = $('stops');
const ids = [...$('presets').querySelectorAll('[data-preset]')].map(b => b.dataset.preset);
const [BALANCE, LOAN, PATHS, LOOP, WAKE] = ids;
const presets = {
  [BALANCE]: {
    end: 63, still: 42, rate: 7, view: [-.38,.32,1], scene: drawBalance, compute: zeroSum,
    title: ['零和晶体 · 64 个字', 'Zero-sum crystal · 64 words'],
    caption: ['取出一颗珠子，其余 63 颗的异或正好补上它。', 'Pick a bead. The other 63 recover its value by XOR.'],
    note: ['从零借款开始，任选一个六位字。今天与未来两笔相消，换哪个字都一样。',
      'Start at zero or pick any six-bit word. The loan today and the future debt always cancel.'],
    dial: ['今日借款 A', 'Loan today · A'], strip: ['正负能量如何相抵？', 'How do the two energies balance?'],
    legend: [['cyan','静质量能','Rest energy'], ['magenta','引力束缚能','Binding energy'], ['amber','今日','Today']],
    stops: [[0,'A = 0'], [21,'21'], [42,'42'], [63,'63']],
  },
  [LOAN]: {
    end: 12, still: 12, rate: 2, view: [-.5,.19,1], scene: drawLoan, compute: borrow,
    title: ['六位窗口 · 42', 'Six-bit aperture · 42'],
    caption: ['六次借出，六次归还。亮珠保留每一步。', 'Six advances, six payments. Each lit bead records one step.'],
    note: ['从晶体借出窗口 101010。比较起点与还清时刻，余额一样，借还两道光路却留了下来。',
      'Compare the start with repayment. The balance returns to zero and the two beams still trace the journey.'],
    dial: ['账本步数', 'Ledger step'], strip: ['余额如何回到零？', 'When does the balance return to zero?'],
    legend: [['cyan','借出','Borrow'], ['magenta','归还','Repay'], ['violet','窗口','Aperture']],
    stops: [[0,'起点','Start'], [6,'借足','Drawn'], [12,'还清','Repaid']],
  },
  [PATHS]: {
    end: 2, still: 1, rate: .52, view: [-.24,.19,1], scene: drawPaths, compute: () => trajectories(doerDelta),
    title: ['三位屏幕 · 十二位状态', '3-bit screen · 12-bit states'],
    note: ['首拍两人都读到 7。改变行动者今天翻转的位，再发 3，比较两人的读数。',
      'Both read 7 on the first tick. Change the bits the doer flips today, then broadcast 3 and compare the readings.'],
    dial: ['广播次数', 'Broadcast step'], strip: ['哪几位不同？', 'Which bits differ?'],
    legend: [['cyan','躺等者','Passive waiter'], ['magenta','今日穿喉行动者','Active doer'], ['violet','公开屏','Screen']],
    stops: [[0,'H₀'], [1,'E₁ = 7'], [2,'E₂ = 3']],
  },
  [LOOP]: {
    end: 270, still: 270, rate: 36, view: [-2.17,.52,1], scene: drawLoop, compute: holonomy,
    title: ['极小圆弧体 · 球面和乐', 'Minimal arcs · Holonomy'],
    caption: ['单圈和乐 +90° · 在 SO(3) 中阶为 4', 'Single-loop holonomy +90° · order 4 in SO(3)'],
    note: ['沿 X → Y → Z → X 的三条大圆弧平行移动一圈。终点与起点重合，切向箭头从 +Y 转到 +Z。',
      'Follow the three great-circle arcs X → Y → Z → X. The radius returns to X and the tangent turns from +Y to +Z.'],
    dial: ['累计弧角', 'Arc travelled'], strip: ['离起点有多远？', 'How far from the start?'],
    legend: [['cyan','起始方向','Initial'], ['magenta','平行移动','Transported'], ['violet','球面','Sphere']],
    stops: [[0,'X₀'], [90,'Y'], [180,'Z'], [270,'X₁']],
  },
  [WAKE]: {
    end: 4, still: 4, rate: .88, view: [-.16,.27,1], scene: drawWake, compute: tree,
    title: ['第一步 · 生成树的根', 'First move · Tree root'],
    caption: ['每一层都向远处发出一圈记录。', 'Each level sends one record into the far field.'],
    note: ['后来者到第四层才读到 7。它能复制表面读数，不能从叶节点改写已经传走的记录。',
      'At level four the late adopter also reads 7. From a leaf it can copy the reading but cannot change the earlier pulses.'],
    dial: ['传播层数', 'Depth reached'], strip: ['每圈记录了多少节点？', 'How many nodes does each pulse record?'],
    legend: [['cyan','因果树','Tree'], ['magenta','尾迹','Wake'], ['violet','后来者','Late adopter'], ['sigma','路径','Route']],
    stops: [[0,'根','Root'], [2,'第 2 层','Level 2'], [4,'后来者','Late arrival']],
  },
};
let card = BALANCE, doerDelta = defaultDelta, frame, nodes = [];
const spec = () => presets[card];
const tick = () => Math.round(clock.t);
const text = (id, value) => { $(id).textContent = value; };
const tuple = arr => '(' + arr.join(', ') + ')';
const vector = v => tuple(v.map(x => Number(x.toFixed(3)) || 0));
const bits = (w, size) => w.toString(2).padStart(size, '0');
const bitCount = mask => mask.toString(2).split('1').length - 1;
const tau = Math.PI * 2;
const polar = (r, a, z) => [r*Math.cos(a), r*Math.sin(a), z];
const sample = (count, fn) => seq(count+1).map(i => fn(i / count));
const bead = (key, p, color, r) => sc.bead(p, { key, color, r, glow: .27 });
const tube = (key, path, color, width, alpha = 1) =>
  sc.tube(key, path, { color, width, alpha, pick: false, glow: .12 });

// Center each object in the space left between the measured HUD bands.
function viewport() {
  const title = stage.querySelector('.hud-tl'), lower = stage.querySelector('.hud-bl');
  const top = TRV.thumbMode ? 0 : Math.max(title.offsetTop + title.offsetHeight, stops.offsetTop + stops.offsetHeight) + 4;
  const bottom = TRV.thumbMode ? sc.H : lower.offsetTop - 4;
  stage.style.setProperty('--scene-top', top + 'px');
  stage.style.setProperty('--scene-bottom', sc.H - bottom + 'px');
  const up = [X,Y,Z].map(p => (sc.cy - sc.p(p)[1]) / sc.unit);
  const origin = scale(up, (sc.cy - (top + bottom)/2) / sc.unit);
  const wide = card === LOAN || card === PATHS || card === WAKE;
  const pixels = Math.max(1, Math.min(sc.W / (wide ? 1.38 : 1), (bottom - top) * (wide ? 1.12 : 1)) * .465) * sc.cam.zoom;
  const r = pixels / sc.unit;
  const point = p => add(origin, scale(p, r));
  return { point, r, top, bottom, size: kit.clamp(pixels / 34, 2.4, 8) };
}

// Word w occupies latitude w >> 3 and longitude w & 7. The two outer
// arcs measure equal and opposite amounts in the signed energy model.
function drawBalance({ point, r, size }, t) {
  const angle = (i, j) => (i - 4)*tau/8 + .08*(j - 3.5);
  const latitude = j => (j - 3.5) * Math.PI/9;
  const spot = (i, j, radius) => polar(radius*Math.cos(latitude(j)), angle(i, j), radius*Math.sin(latitude(j)));
  sc.surface('crystal', (i, j) => point(spot(i, j, .804)), {
    u: [0,8], v: [-1,8], nu: 32, nv: 18, pick: false,
    value: (_, j) => j, colors: [P.magenta, P.violet, P.cyan], range: [-1,8],
    grid: { every: [4,2], color: P.stage, alpha: .47 },
  });
  sc.glass('shell', point(O), .86*r, {color: P.violet, alpha: .04, rim: .44});
  nodes = words.map(w => point(spot(w & 7, w >> 3, .855)));
  for (let j = 0; j < 8; j++) {
    const color = j >= 4 ? P.cyan : P.magenta;
    sc.line(sample(64, a => point(spot(a*8, j, .855))), {color, alpha: .6, width: 1.1});
    sc.line(sample(32, a => point(spot(j, a*7, .855))), {color: P.sigma, alpha: .28});
    for (let w = 8*j; w < 8*j+8; w++) bead('word-' + w, nodes[w], color, size*1.12);
  }
  for (const sign of [1,-1]) {
    const color = sign > 0 ? P.cyan : P.magenta;
    const path = a => point(polar(.99, -1.2 + sign*a*tau, sign*.15));
    sc.line(sample(96, path), {color, alpha: .34});
    if (t) tube('energy' + sign, sample(96, u => path(u*t/63)), color, size*1.22);
    bead('energy-end' + sign, path(t/63), color, size*1.16);
  }
  sc.circle(point(O), Z, .87*r, {color: P.sigma, fade: false, width: 1.8});
  return nodes[t];
}

// The same octahedral seed anchors both the loan and its repayment.
function crystal(key, point, center, radius) {
  const vertices = [X,Y,Z].flatMap(axis => [1,-1].map(sign => point(add(center, scale(axis, sign*radius)))));
  const faces = [[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]];
  sc.poly(key, {vertices, faces}, {color: P.violet, edges: P.sigma});
}

function drawLoan({ point, r, size }, t, loan) {
  const source = [-1.01,0,0], observer = [1.01,0,0];
  crystal('seed', point, source, .26);
  sc.glass('seed-shell', point(source), r*.28, {color:P.cyan});
  sc.glass('observer', point(observer), r*.235, {color:P.violet});
  const gate = (a, radius = .72, x = 0) => point([x, radius*Math.cos(a), radius*Math.sin(a)]);
  sc.surface('aperture', (a, b) => gate(a, .72 + .104*Math.cos(b), .12*Math.sin(b)), {
    u: [0,tau], v: [0,tau], nu: 84, nv: 18, color: P.violet, grid: {every:[14,6],alpha:.25},
  });
  for (let k = 0; k < 6; k++) {
    const a = (k+.5) * tau/6, active = (loan.u >> (5-k)) & 1;
    const color = active ? P.cyan : P.dim;
    tube('slot-' + k, sample(16, u => gate(a + .82*(u-.5), .724, .121)), color, size*1.4);
    bead('gate-' + k, gate(a,.725,.15), color, size*(active ? 1.65 : .94));
  }
  // The outgoing and returning beams meet at the same two endpoints.
  const flight = step => {
    const a = step * tau / 12;
    return point([-1.01*Math.cos(a), .14*Math.sin(2*a), .4*Math.sin(a)]);
  };
  for (const start of [0,6]) {
    const color = start ? P.magenta : P.cyan;
    const part = kit.clamp(t - start, 0, 6);
    sc.line(sample(50, q => flight(start + 6*q)), {color, width: 1.4, alpha:.48});
    if (part) {
      tube('beam' + start, sample(50, q => flight(start + part*q)), color, size*1.35);
      const middle = start + part*.52;
      sc.arrow(flight(middle-.22), flight(middle+.22), {color, width:size*.9, headSize:size*3});
    }
  }
  for (let k = 1; k < loan.history.length; k++) {
    bead('entry-' + k, flight(k), k <= 6 ? P.cyan : P.magenta, size*1.32);
  }
  sc.line([point(source),point(observer)], {color:P.sigma, dash:[4,5], alpha:.55});
  label('seed',point(add(source,[0,0,.39])),L('晶体','Crystal'),'ink');
  label('amount',point(add(observer,[0,0,.35])),String(loan.net),'ink');
  return flight(t);
}

function drawPaths({ point, r, size }, t, paths) {
  // Each branch carries a 12-bit ring. Project its three public
  // bits onto a separate pane in front of the two hidden trajectories.
  const lane = (branch, k) => {
    const side = branch ? -1 : 1;
    return point([(k-1)*1.06, .18 + .18*Math.sin(k*Math.PI), side*.59*Math.sin(k*Math.PI/3)]);
  };
  const screen = (x, z) => point([x + .2, -.67, z + .16]);
  sc.surface('screen', screen, {
    u: [-.51,.51], v: [-.235,.235], nu: 12, nv: 4, color:P.violet, alpha:.26, pick:false,
    grid: { every:[4,2], color:P.violet, alpha:.68 },
  });
  tube('screen-rim', [[-.51,-.235],[.51,-.235],[.51,.235],[-.51,.235],[-.51,-.235]]
    .map(([x,z]) => screen(x,z)), P.violet, size*.58);
  crystal('seed', point, [-1.06,.18,0], .165);
  const same = unpack(paths.doer[t])[1] === unpack(paths.waiter[t])[1];
  [paths.waiter,paths.doer].forEach((run, b) => {
    const color = b ? P.magenta : P.cyan;
    const z = same ? 0 : b ? -.113 : .113;
    const n = unpack(run[t])[1];
    if (b === 0 || !same) {
      for (let j = 0; j < 3; j++) {
        const bit = n >> (2-j) & 1;
        bead('pixel-' + b + '-' + j, screen(.34*(j-1),z), bit ? (same ? P.sigma : color) : P.dim, size*1.82);
      }
    }
    sc.line([lane(b,t), screen(t === 2 ? .51 : t ? 0 : -.51, b ? -.235 : .235)],
      { color, width: 1.35, dash:[5,5], alpha:.7 });
    for (let k = 1; k <= 2; k++) {
      tube('lane-' + b + '-' + k, sample(32, u => lane(b, k-1+u)), color, size*1.44, k <= t ? 1 : .28);
      const p = lane(b,k), radius = k === t ? .193 : .157;
      const ring = angle => add(p, scale([Math.cos(angle),0,Math.sin(angle)], radius*r));
      tube('bits-' + b + '-' + k, sample(48, u => ring(tau*u)), color, size*.52, k <= t ? .95 : .4);
      for (let j = 0; j < 12; j++) {
        const bit = run[k] >> j & 1;
        bead('code-' + b + '-' + k + '-' + j, ring(Math.PI/2 + (j+1)*tau/12),
          bit ? color : P.dim, size*(bit ? 1.01 : .55));
      }
      bead('path-' + b + '-' + k, p, color, size*1.45);
      if (k === t) label('word-value-' + b, add(p, scale(Z, (b ? -1 : 1)*.296*r)),
        'u = ' + unpack(run[k])[2], b ? 'c-mg' : 'c-cy');
    }
  });
  return lane(0,t);
}

function drawLoop({ point, r, size }, t, pose) {
  const at = (v, radius = .868) => point(scale(v, radius));
  sc.glass('sphere', point(O), .844*r, {color:P.violet, alpha:.13, rim:.6});
  // All twelve quarter arcs of the minimal body, with the positive
  // octant's spherical patch and oriented boundary singled out.
  for (const axis of axes) {
    sc.circle(point(O), axis, .845*r, {fade:false, color:P.violet, alpha:.62, width:1.6});
    sc.line([at(scale(axis,-1)), at(axis)], {color:P.violet, alpha:.45});
    bead('pole-' + axis.indexOf(1), at(scale(axis,-1)), P.violet, size);
  }
  sc.surface('octant', (u,v) => at(polar(Math.cos(v), u, Math.sin(v)), .85), {
    u: [0,Math.PI/2], v: [0,Math.PI/2], nu: 36, nv: 24, color: P.violet, alpha: .66, pick:false,
  });
  for (let k = 1; k <= 3; k++) {
    for (let i = 0; i < 3; i++) {
      const a = axes[i], b = axes[(i+1)%3], c = axes[(i+2)%3];
      sc.line(sample(24, s => at(unit(lerp(a, lerp(b,c,s), k/4)), .858)), {color:P.sigma,alpha:.33});
    }
  }
  const arc = d => at(holonomy(d).point);
  for (let i = 0; i < 3; i++) {
    const start = i*90, part = kit.clamp(t-start, 0, 90);
    tube('geodesic-' + i, sample(48, u => arc(start + 90*u)), P.violet, size*.9);
    if (part) tube('progress-' + i, sample(48, u => arc(start + part*u)), P.sigma, size*1.1);
    sc.arrow(arc(start+38), arc(start+51), {color:P.sigma, width:size*.8, headSize:size*2.7});
    bead('axis-' + i, arc(start), P.sigma, size*1.38);
    const axis = [X,Y,Z][i], p = at(axis);
    const [x,y] = sc.p(p), [cx,cy] = sc.p(point(O));
    const delta = Math.max(.01,Math.hypot(x-cx,y-cy));
    label('axis-' + i, at(axis,.868*(1 + (i ? 18 : 29)/delta)), ['X','Y','Z'][i], 'ink');
  }
  const start = at(X), end = at(pose.point);
  const tip = (p, v) => add(p, scale(v, .47*r));
  const arrow = (p, v, color) => sc.arrow(p, tip(p,v), {color, width:size*1.06, headSize:size*3.5});
  arrow(start, Y, P.cyan);
  if (t) arrow(end, pose.tangent, P.magenta);
  if (pose.angle) {
    const sweep = sample(32, q => add(start, scale(rot(Y,X,pose.angle*q*radians),.31*r)));
    sc.fan([start,...sweep], {fill:P.magenta, alpha:.25});
    tube('turn', sweep, P.magenta, size*.57);
  }
  sc.line([point(O), end], {color:P.sigma, alpha:.75, width:1.8});
  bead('tangent', tip(end,pose.tangent), t ? P.magenta : P.cyan, size*.64);
  return end;
}

function drawWake({ point, r, size }, t, network) {
  // Project a recursively bisected radial tree to the left. Its level
  // masks travel to the right, oldest first, past the last local leaf.
  const root = [-.57,0,0], radii = [0,.24,.42,.585,.727];
  const position = node => {
    const level = Math.floor(Math.log2(node+1)), count = 2**level;
    const angle = ((node+1-count+.5)/count)*tau;
    const radius = radii[level];
    return point(add(root,[radius*Math.cos(angle), .095*Math.cos(3*angle)*level/4, radius*Math.sin(angle)]));
  };
  sc.glass('tree-crown', point(root), .72*r, {color:P.violet,alpha:.045,rim:.24});
  for (let level = 1; level < 5; level++) {
    sc.circle(point(root), Y, r*radii[level], {color:P.violet, alpha:.36, fade:false});
  }
  const full = tree(4);
  for (const [parent,child] of full.edges) {
    const from = position(parent), to = position(child);
    const reached = child <= network.edges.length;
    if (!reached) {
      sc.line([from,to], {color:P.dim, alpha:.45});
      continue;
    }
    const depth = Math.floor(Math.log2(child+1));
    const onRoute = network.route.includes(child);
    tube('branch-' + child, [from,to], onRoute ? P.sigma : P.cyan, size*(onRoute ? 1 : 1.18 - depth*.16));
    if (depth <= 2) sc.arrow(from, lerp(from,to,.72), {color:P.sigma, width:size*.42, headSize:size*1.9});
    bead('child-' + child, to, child === network.late ? P.violet : P.cyan, size*(1.72 - depth*.2));
  }
  crystal('seed', point, root, .152);
  const leaf = position(network.late);
  sc.ring(leaf, {key:'late',color:P.violet,r:size*1.92});
  sc.line([leaf, point([1.29,0,0])], {color:P.magenta, dash:[5,5], alpha:.62});
  for (const [level,mask] of network.wake.entries()) {
    const age = t - level, x = .37 + .215*age, radius = .25 + .119*age;
    const pulse = a => point([x, radius*Math.cos(a), radius*Math.sin(a)]);
    tube('pulse-' + level, sample(64, u => pulse(tau*u)), P.magenta, size*.75, 1-.095*age);
    const nodes = seq(31).filter(i => mask & (1 << i));
    nodes.forEach((node,j) => bead('memory-' + node, pulse(tau*j/nodes.length + Math.PI/2), P.magenta, size*.81));
  }
  label('root', point(add(root,[-.265,0,0])), String(network.surface[0]), 'ink');
  label('leaf', add(leaf, scale(Z, .16*r)), String(network.surface[1]), 'c-vi');
  return point([.37 + .215*t, 0, .25 + .119*t]);
}

// Keep projected labels clear of the controls, even when the reader
// orbits towards an axis where two vertices project onto each other.
let labels = [];
function label(id, p, name, cls) {
  const [x,y] = sc.p(p);
  const width = name.length*4 + 8;
  if (TRV.thumbMode || x < width || x > sc.W-width || y < bounds.top+10 || y > bounds.bottom-10 ||
      labels.some(([a,b,w]) => Math.abs(y-b) < 24 && Math.abs(x-a) < width+w)) return;
  labels.push([x,y,width]);
  sc.tag(id,p,name,'raw backed ' + cls);
}

let bounds;
function draw() {
  TRV.hudFit();
  sc.begin();
  bounds = viewport();
  labels = [];
  const t = tick(), anchor = spec().scene(bounds, t, frame);
  const [x,y,depth] = sc.p(anchor);
  // Move only the selection collar along the camera ray. This keeps the
  // chosen word legible while a user rotates it around the far side.
  const front = add(anchor,scale(sc.facing(),1.5*bounds.r - depth));
  const radius = Math.min(bounds.size*1.84, TRV.still ? 18 : 8);
  sc.ring(front, {key:'collar', color:P.amber, r:radius});
  bead('selection', front, P.amber, radius*.56);
  sc.end();
  const margin = handle.offsetWidth/2 + 3;
  handle.style.left = kit.clamp(x, margin, sc.W - margin) + 'px';
  handle.style.top = kit.clamp(y, bounds.top + margin, bounds.bottom - margin) + 'px';
  strip(t);
}

function show(result, rows, detail, trend) {
  text('stageResult', result);
  text('detail', detail);
  text('trendValue', trend);
  $('readouts').innerHTML = rows.map(([id, label, value, cls = 'wide'], i) =>
    '<div class="' + (i ? cls : 'wide key') + '"><dt>' + label + '</dt><dd id="' + id + '">' + value + '</dd></div>').join('');
}

function update(t) {
  frame = spec().compute(t);
  $('dial').value = $('lam').value = t;
  const value = t + ' / ' + spec().end + (card === LOOP ? '°' : '');
  text('value',value);
  handle.setAttribute('aria-valuenow',t);
  handle.setAttribute('aria-valuetext',value);
  for (const b of stops.children) b.setAttribute('aria-pressed', Number(b.dataset.tick) === t);
  if (card === BALANCE) {
    const {today, debt, net, rest, binding} = frame;
    const balance = today + ' ⊕ ' + debt + ' = ' + net;
    const energy = '+' + rest + ' − ' + Math.abs(binding) + ' = ' + (rest + binding);
    show('⊕₆₄ = ' + frame.xor + '   ·   ' + balance, [
      ['balance', L('今日 ⊕ 未来', 'Today ⊕ debt'), balance],
      ['word', L('所选字', 'Selected word'), bits(t,6), 'c'],
      ['xor64', L('全体异或', 'XOR of all 64'), frame.xor, ''],
      ['energy', L('静质量能 + 束缚能 · 模型', 'Rest + binding · MODEL'), energy],
    ], t ? L('任一位都有 32 个 1。取走一字，其余各字的异或正是被取走的字。',
      'Each bit appears 32 times. Remove a word and the rest recover it by XOR.') :
      L('A = 0 时没有借款，两栏都为零。','At A = 0 there is no loan. Both entries vanish.'), energy);
  } else if (card === LOAN) {
    const {principal,repaid,net,u,history} = frame;
    const hex = '0x' + u.toString(16).toUpperCase(), entry = principal + ' − ' + repaid + ' = ' + net;
    show('u₆ = ' + u + ' = ' + hex + '   ·   ' + entry, [
      ['outstanding',L('尚欠本金','Outstanding'),net],
      ['principal',L('借出','Borrowed'),principal,'c'], ['repaid',L('已还','Repaid'),repaid,'m'],
      ['aperture',L('观察者窗口','Observer aperture'),bits(u,6) + '₂ = ' + hex,'wide v'],
      ['history',L('余额记录','Balances so far'),history.join(' → ')],
    ], L('模型中每次记 7 个单位。还清后，历史里仍有借出的记录。',
      'Each model step moves seven units. Repayment leaves the earlier entries intact.'), entry);
  } else if (card === PATHS) {
    const a = frame.waiter[t], b = frame.doer[t];
    const pair = [unpack(a)[1], unpack(b)[1]].join(' / ');
    const complete = h => tuple(unpack(h)) + ' = ' + h;
    const controls = t === 0 ? 'H₀ = ' + a : (t === 1 ? 'E₁ = 7 · Δ₀ = 0 / ' + doerDelta : 'E₂ = 3 · Δ₁ = 0 / 0');
    text('stageCaption', controls);
    show('n' + '₀₁₂'[t] + ' = ' + pair + '   ·   H = ' + a + ' / ' + b, [
      ['publicBits',L('公开三位','Public reading'),pair],
      ['waiter',L('躺等者','Passive waiter'),complete(a),'wide c'],
      ['doer',L('今日穿喉行动者','Active doer'),complete(b),'wide m'],
      ['first',L('第一次广播','First broadcast'),frame.waiter[1] + ' / ' + frame.doer[1]],
      ['second',L('第二次广播','Second broadcast'),frame.waiter[2] + ' / ' + frame.doer[2]],
    ], 'H₀ = ' + complete(frame.waiter[0]) + '\n' + (t ? controls + '\n' : '') + 'H = p + 8n + 64u', 'u₆ | n₃ | p₃');
  } else if (card === LOOP) {
    const {point,tangent,displacement,angle} = frame;
    const turn = angle === null ? L('尚未闭合','Open path') : kit.sgn(angle,0) + '°';
    const distance = kit.fix(len(displacement),3);
    const q = spinor();
    show(t === spec().end ? 'Δx = ' + len(displacement) + '   ·   +Y → +Z   ·   ' + turn :
      'X → Y → Z → X   ·   ' + t + '°   ·   |Δx| = ' + distance, [
      ['turn',L('闭合转角','Turn on closure'),turn],
      ['position',L('球面位置','Position'),vector(point)],
      ['displacement',L('净位移','Displacement'),vector(displacement)],
      ['tangent',L('切向量','Tangent'),vector(tangent),'wide m'],
      ['product',L('全程整数四元数','Full-loop integer quaternion'),tuple(q.integer),'wide v'],
      ['spinor',L('全程单位旋子','Full-loop unit spinor'),'(1+i) / √2','wide v'],
    ], '(1+j)(1+i)(1+k) = 2(1+i)\n(√2)³ = 2√2 ≈ ' + kit.fix(q.norm,4), '|Δx| = ' + distance);
  } else {
    const {root,edges,wake,surface,route} = frame;
    const count = edges.length+1;
    show('n = ' + surface.join(' / ') + '   ·   ' + L('尾迹','Pulses') + ' = ' + wake.length, [
      ['surface',L('先行者 / 后来者','First / late'),surface.join(' / ')],
      ['root',L('根节点','Root'),root,'c'],['nodeCount',L('已到节点','Reached nodes'),count,''],
      ['edgeCount',L('有向边','Directed edges'),edges.length,''], ['waveCount',L('已发波环','Pulses sent'),wake.length,'m'],
      ['register',L('每圈的节点数','Nodes per pulse'),wake.map(bitCount).join(' → ')],
      ['path',L('通向后来者的路径','Route to the late adopter'),route.length > 1 ? route.join(' → ') : L('尚未到达','Not reached'),'wide v'],
    ], L('每条边从父节点指向新节点。右侧最远的环最早发出。','Each edge points from parent to child. The oldest pulse is farthest to the right.'),
      count + ' ' + L('个节点','nodes'));
  }
}

// The strip always shows the full experiment, with the selected time marked.
const loopSeries = seq(91).map(i => len(holonomy(3*i).displacement));
function strip(t) {
  const cv = $('trend');
  if (!cv.clientWidth || !cv.clientHeight) return;
  const dpr = TRV.fitCanvas(cv), ctx = cv.getContext('2d');
  const width = cv.width / dpr, height = cv.height / dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,width,height);
  ctx.font = '12px ' + getComputedStyle(cv).getPropertyValue('--font-data');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (card === PATHS) {
    const dx = (width - 20)/12, dy = (height - 12)/2;
    [frame.waiter[t], frame.doer[t]].forEach((h,row) => {
      const color = row ? P.magenta : P.cyan;
      for (let i = 0; i < 12; i++) {
        const bit = h >> (11-i) & 1, x = 10 + i*dx, y = 6 + row*dy;
        const gap = i === 6 || i === 9 ? 6 : 1;
        ctx.fillStyle = color;
        ctx.globalAlpha = bit ? .3 : .06;
        ctx.fillRect(x + gap, y, dx - gap - 1, dy - 3);
        ctx.globalAlpha = 1;
        ctx.fillText(bit,x + dx/2,y + dy/2);
      }
    });
    ctx.strokeStyle = P.violet;
    ctx.strokeRect(10 + 6*dx + 4, 4, 3*dx - 4, height - 10);
    return;
  }
  const signed = card === BALANCE;
  const values = signed ? words : card === LOAN ? borrow(12).history :
    card === WAKE ? tree(4).wake.map(bitCount) : loopSeries;
  const max = Math.max(...values), end = spec().end;
  const x = u => 36 + (width - 56)*u;
  const baseline = signed ? (height-10)/2 : height-25;
  const y = v => baseline - (baseline - 16)*v/max;
  function line(points, color, weight) {
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.beginPath();
    points.forEach(([a,b]) => ctx.lineTo(a,b));
    ctx.stroke();
  }
  for (const v of signed ? [-max,0,max] : [0,max/2,max]) {
    line([[x(0),y(v)],[x(1),y(v)]],v ? P.faint : P.dim,1);
    ctx.fillStyle = P.dim;
    ctx.fillText(Number(v.toFixed(2)),16,y(v));
  }
  const points = values.map((v,i) => [x(i/(values.length-1)), y(v)]);
  if (signed) {
    line(points,P.cyan,2);
    line(words.map(i => [x(i/end), y(-i)]),P.magenta,2);
    line([[x(0),y(0)],[x(1),y(0)]],P.sigma,1.5);
  } else if (card === LOAN) {
    line(points.slice(0,7),P.cyan,2);
    line(points.slice(6),P.magenta,2);
  } else line(points,card === WAKE ? P.magenta : P.violet,2.5);
  const marks = card === WAKE ? seq(5) : spec().stops.map(stop => stop[0]);
  for (const stop of marks) {
    ctx.fillStyle = P.dim;
    ctx.fillText(stop + (card === LOOP ? '°' : ''),x(stop/end),height-10);
  }
  const selected = card === LOOP ? len(frame.displacement) : values[t];
  const now = x(t/end);
  line([[now,8],[now,height-20]],P.amber,1);
  for (const v of signed ? [t,0,-t] : [selected]) {
    ctx.fillStyle = P.amber;
    ctx.beginPath();
    ctx.arc(now,y(v),4,0,tau);
    ctx.fill();
  }
}

const paint = kit.painter(draw, [stage, stops, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
let inView = true, rendered;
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

function localize() {
  const p = spec();
  text('stageTitle', L(...p.title));
  if (p.caption) text('stageCaption', L(...p.caption));
  text('dialLabel', L(...p.dial));
  text('trendTitle', L(...p.strip));
  text('viewHelp', L('拖动或用 A D W S 旋转，加减键缩放，R 复位。左右拖动琥珀环或用方向键改变参数。',
    'Drag or use A D W S to orbit, plus and minus to zoom, R to reset. Drag the amber ring horizontally or use the arrow keys to step.'));
  $('legend').innerHTML = p.legend.map(([c,zh,en]) =>
    '<span><i class="sw ' + c + '"></i>' + L(zh,en) + '</span>').join('');
  stops.replaceChildren(...p.stops.map(([n,zh,en]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.dataset.tick = n;
    button.textContent = L(zh,en ?? zh);
    return button;
  }));
  $('law').hidden = card !== PATHS;
  $('lawNote').hidden = card !== PATHS;
  if (card === PATHS) {
    const masked = aperture ^ doerDelta;
    const flips = bitCount(doerDelta);
    text('lawNote', L('躺等者不翻位，保留线性接线门 42。行动者今天翻转 ' + flips + ' 位。',
      'The waiter keeps the linear wiring at 42. The doer flips ' + flips + ' bits today.') +
      '\n42 ⊕ ' + doerDelta + ' = ' + masked + ' → R₄₂(' + masked + ') = ' + rot42(masked) +
      (doerDelta === defaultDelta ? L('（与非门）',' (NAND)') : ''));
  } else {
    text('lawNote', '');
  }
  for (const b of document.querySelectorAll('.tbtn')) b.title = L(b.dataset.ariaZh || b.getAttribute('aria-label'), b.dataset.ariaEn);
  handle.title = L('左右拖动','Drag horizontally');
  update(tick());
  paint();
}

const deltaChips = kit.chips($('law'), 'delta', value => {
  clock.pause();
  doerDelta = Number(value);
  localize();
});
let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(ids.map(id => [id, presets[id].note])),
  onPick(id) {
    clock.pause();
    card = id;
    doerDelta = defaultDelta;
    deltaChips.set(doerDelta,true);
    const p = spec();
    clock.rate = p.rate;
    clock.setMax(p.end, true);
    for (const el of [$('lam'), $('dial')]) Object.assign(el, { min: 0, max: p.end, step: 1 });
    handle.setAttribute('aria-valuemax', p.end);
    const autoplay = opening && TRV.figure;
    const play = !TRV.still && (autoplay || !opening);
    clock.set(play ? 0 : p.still, true);
    rendered = tick();
    sc.view(p.view, 0);
    localize();
    if (!play) return;
    if (autoplay) {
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
  },
});
stops.onclick = event => {
  const button = event.target.closest('[data-tick]');
  if (button) seek(+button.dataset.tick);
};
for (const id of ['stops', 'stageHandle', 'rew', 'step', 'resetView']) {
  $(id).addEventListener('click', e => {
    if (e.detail > 0 && e.target.closest('button')) stage.focus({ preventScroll: true });
  });
}
for (const id of ['lam','dial']) $(id).oninput = e => seek(Number(e.target.value));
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
let down;
stage.addEventListener('pointerdown', e => {
  down = card === BALANCE && e.target !== handle && !e.target.closest('#stops')
    ? { x: e.clientX, y: e.clientY, bead: sc.nearest(e, nodes, 14), pointer: e.pointerId } : null;
});
stage.addEventListener('pointerup', e => {
  if (!down || e.pointerId !== down.pointer) return;
  const {x,y,bead} = down;
  down = null;
  if (card === BALANCE && bead >= 0 && Math.hypot(e.clientX - x, e.clientY - y) <= 5) seek(bead);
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
cards.pick(cards.initial(BALANCE));
copyEvidence();
opening = false;
window.TRV_THUMB = async () => { cards.pick(BALANCE); await kit.ready(); paint.now(); };
window.FUTURE_LOAN_HOLONOMY_DEBUG = Object.freeze({
  pack, unpack, force, rot42, phi, inverse, zeroSum, borrow, holonomy, spinor, tree, trajectories,
  get state() { return { card, t: clock.t, playing: clock.playing, doerDelta, frame: structuredClone(frame) }; },
  get audit() {
    return {
      words: words.slice(),
      zeroSum: words.map(zeroSum),
      borrow: seq(13).map(borrow),
      paths: trajectories(),
      holonomy: holonomy(270), spinor: spinor(), tree: tree(4),
    };
  },
});
