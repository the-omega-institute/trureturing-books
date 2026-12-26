const [FOUNTAIN, SCREEN, TIME, CORE, ION] = [
  'horn-torus-eversion-fountain-2730',
  'binary-2cubed-screen-vs-phase-fibers',
  'proper-time-throat-flux-and-dwell-dilation',
  'blackhole-63mode-eversion-and-page-turnover',
  'metastable-ion-precession-and-collimated-decay-ray',
];
const range = n => Array.from({ length: n }, (_, i) => i);
const words = range(64);
const pivot = 42;
const digits = w => [w & 3, (w >> 2) & 3, w >> 4];
const pack = ([x, y, z]) => x + 4 * y + 16 * z;
const encode = ([outer, inner]) => 64 * outer + inner;
const focus = encode([pivot, pivot]);
const hex = (n, width = 3) => '0x' + n.toString(16).toUpperCase().padStart(width, '0');

// The most significant nonzero digit of the displacement selects the ray.
const displacement = w => digits(w ^ pivot);
function leadDigit42(w) {
  const [x, y, z] = displacement(w);
  return z || y || x;
}
const channel = w => 'XYZ'[displacement(w).findLastIndex(Boolean)];
const rayHeads21 = words.filter(w => leadDigit42(w) === 1);
const rotOmega42 = w => pack(digits(w).map(q => [1, 3, 2, 0][q]));
const kleinFlip64 = w => pack(digits(w).map(q => [3, 1, 2, 0][q]));
const rays = rayHeads21.map(w => [w, rotOmega42(w), rotOmega42(rotOmega42(w))]);

function fountainStepPair([outer, inner]) {
  const next = [rotOmega42(outer), rotOmega42(inner)];
  const active = outer === pivot ? inner : inner === pivot ? outer : pivot;
  return leadDigit42(active) === 3 ? next.reverse() : next;
}
const transitions = range(4096).map(i => encode(fountainStepPair([i >> 6, i & 63])));
function census() {
  const seen = new Set(), periods = {};
  for (const start of transitions.keys()) {
    if (seen.has(start)) continue;
    let i = start, n = 0;
    while (!seen.has(i)) {
      seen.add(i);
      i = transitions[i];
      n++;
    }
    if (i !== start) throw new Error('Non-reversible orbit at ' + start);
    periods[n] = (periods[n] || 0) + 1;
  }
  return periods;
}
const periods = census();
function orbit(seed) {
  const path = [[pivot, seed]];
  for (let t = 0; t < 6; t++) path.push(fountainStepPair(path.at(-1)));
  return path;
}

const projBinary3DScreen = w => (w >> 1 & 1) + 2 * (w >> 3 & 1) + 4 * (w >> 5);
const fibers = range(8).map(g => words.filter(w => projBinary3DScreen(w) === g));
// §39.15 divides pairs at the diagonal g = p on all three axes.
const diagonal = words.filter(w => ((w ^ (w >> 1)) & 21) === 0);
const shell = words.filter(w => !diagonal.includes(w));
const outgoing = new Set(diagonal.flatMap(w => shell.map(u => encode([w, u]))));
const incoming = new Set(shell.flatMap(w => diagonal.map(u => encode([w, u]))));
function latticePoint(w, alpha) {
  return digits(w).map(q => (q >> 1) - 0.5 + alpha * ((q & 1) - 0.5) / 2);
}

const loads = [0, 1, 2, 5];
function runLoadedTimeClock(seed, d) {
  let pair = [pivot, seed], ticks42 = 0, dwell = 0;
  const history = [{ pair, ticks42, dwell, transit: false }];
  for (let t = 1; t <= 18; t++) {
    let transit = false;
    const [outer, inner] = pair;
    if (outer === pivot && inner !== pivot && dwell < d) {
      dwell++;
    } else {
      const next = fountainStepPair(pair);
      transit = (pair[0] === pivot) !== (next[0] === pivot);
      if (transit) ticks42++;
      pair = next;
      dwell = 0;
    }
    history.push({ pair, ticks42, dwell, transit });
  }
  return history;
}
const clocks = loads.map(d => ({ d, fixed: runLoadedTimeClock(42, d), flow: runLoadedTimeClock(43, d) }));

const bit = i => 1n << BigInt(i);
const fullMask63 = (bit(64) - 1n) ^ bit(pivot);
const asymInfoCore = 0x123452789ABCDEF0n;
const pop = n => n.toString(2).replaceAll('0', '').length;
function kleinFlipBitboard64(board) {
  return words.reduce((out, i) => board & bit(i) ? out | bit(kleinFlip64(i)) : out, 0n);
}
function evaporate() {
  let core = fullMask63, ext = 0n, info = asymInfoCore, infoExt = 0n;
  const snapshots = [];
  function record() {
    const recovered = info | kleinFlipBitboard64(infoExt);
    snapshots.push({ core, ext, info, infoExt, recovered, inside: pop(core), outside: pop(ext),
      matching: 64 - pop(recovered ^ asymInfoCore) });
  }
  record();
  for (const triad of rays) {
    const mask = triad.reduce((n, i) => n | bit(i), 0n);
    ext |= kleinFlipBitboard64(core & mask);
    infoExt |= kleinFlipBitboard64(info & mask);
    core &= ~mask;
    info &= ~mask;
    record();
  }
  return snapshots;
}
const bursts = evaporate();

function anisotropy(w) {
  const [x, y, z] = digits(w);
  return Math.abs(x - y) + Math.abs(y - z) + Math.abs(z - x);
}
function precess(w) {
  const [qx, qy, qz] = digits(w);
  return qz + 4 * qx + 16 * qy;
}
function stepIonDecay42({ core, throat, ray }) {
  if (ray !== null) return { core, throat, ray: rotOmega42(ray) };
  if (throat) return { core, throat: false, ray: 58 };
  if (core === 58) return { core: 63, throat: true, ray: null };
  // Cyclic precession fixes every isotropic core.
  return { core: precess(core), throat, ray };
}
function ionHistory(core) {
  const history = [{ core, throat: false, ray: null }];
  while (history.length < 7) history.push(stepIonDecay42(history.at(-1)));
  return history.map(s => ({ ...s, anisotropy: anisotropy(s.core) }));
}
function ionCensus() {
  const successors = new Set();
  let triples = 0;
  for (const core of words) for (const throat of [false, true]) for (const ray of [null, ...words]) {
    const next = stepIonDecay42({ core, throat, ray });
    successors.add([next.core, next.throat, next.ray].join(','));
    triples++;
  }
  return { triples, distinct: successors.size };
}
const ionCounts = ionCensus();
const ions = { 21: ionHistory(21), 43: ionHistory(43) };

const { kit, L, palette: P } = window.TRV;
const { add, scale } = kit.v3;
const $ = id => document.getElementById(id);
const stage = $('stage');
const shortcuts = stage.getAttribute('aria-keyshortcuts');
const text = (id, value) => { $(id).textContent = value; };
const presets = {
  [FOUNTAIN]: {
    end: 6, still: 1, rate: 0.85, control: 'orbitControls',
    title: ['角环面 · 六拍喷泉', 'Horn torus · Six-beat fountain'],
    caption: ['三相走完，内外地址互换。中心始终是 42。', 'After three phases the addresses swap. The center stays at 42.'],
    note: ['单射球极投影 S³ \\ {p_∞} → ℝ³ 保留正则环面的内孔（R > r）。MODEL 另将中心捏合到 42，得到零孔径牛角环面（R = r）。',
      'Injective stereographic projection S³ \\ {p_∞} → ℝ³ leaves the regular torus open (R > r). The MODEL adds a central pinch at 42 to form a zero-aperture horn torus (R = r).'],
    legend: [['cy', 'X 轴', 'X axis'], ['mg', 'Y 轴', 'Y axis'], ['vi', 'Z 轴', 'Z axis'], ['am', '选中态', 'Selection']],
    trend: ['哪一拍换边？', 'When do the sides swap?'],
  },
  [SCREEN]: {
    end: 1, still: 0.68, rate: 0.18, control: 'screenControls',
    title: ['二元屏幕 · 相位展开', 'Binary screen · Phase separation'],
    caption: ['每个体素叠着八个地址。相位把它们分开。', 'Each voxel holds eight addresses. Their phase bits separate them.'],
    note: ['体素 7 隐去了 42、43 与 58 的差别。体素 6 也把 40 和 41 合在一起。', 'Voxel 7 merges 42, 43 and 58. Voxel 6 merges 40 and 41.'],
    legend: [['am', '选中纤维', 'Selected fiber'], ['cy', '42 · 43 · 58', '42 · 43 · 58'], ['mg', '40 · 41', '40 · 41']],
    trend: ['相位分开了多少？', 'How far apart are the phases?'],
  },
  [TIME]: {
    end: 18, still: 18, rate: 2.3, control: 'timeControls',
    title: ['固有时 · 穿越计数', 'Proper time · Throat crossings'],
    caption: ['每次换边记一拍。驻留时，微步继续，穿越暂停。', 'Each swap counts once. During dwell, micro-steps continue without a crossing.'],
    note: ['仅当外层为 42、内层不为 42 时，内核才在前进前驻留 d 个微步。18 步内的穿越次数随 d 增大而减少。',
      'The core waits d micro-steps before advancing only when the outer address is 42 and the inner address differs from 42. Longer waits leave fewer crossings in 18 steps.'],
    legend: [['vi', '静止', 'Fixed'], ['cy', '循环', 'Circulating'], ['am', '所选负载', 'Selected load']],
    trend: ['哪些微步穿过喉口？', 'Which steps cross the throat?'],
  },
  [CORE]: {
    end: 21, still: 11, rate: 2.2, control: 'burstControls',
    title: ['黑洞 · 内外翻转', 'Black hole · Page turnover'],
    caption: ['每次三个模式通过 42。第 11 次外部首次占多数。', 'Three modes cross 42 per burst. The exterior leads from burst 11.'],
    note: ['内外数量此消彼长。再翻转一次，原始信息逐位还原。', 'The counts trade places. A second flip recovers the original bits.'],
    legend: [['vi', '内部', 'Core'], ['cy', '外部', 'Exterior'], ['am', '当前三元组', 'Current triad']],
    trend: ['哪一侧更多？', 'Which side holds more?'],
  },
  [ION]: {
    end: 6, still: 5, rate: 0.8, control: 'ionControls',
    title: ['亚稳离子 · 准直射线', 'Metastable ion · Collimated ray'],
    caption: ['21 保持闭壳。43 进动到 58，随后沿 +Z 发射。', '21 stays closed. 43 precesses to 58 and emits along +Z.'],
    note: ['第三拍母核弛豫到 63，喉口占用一拍。射线横坐标始终为 (2, 2)。', 'On beat three the core relaxes to 63. One beat later the ray leaves at fixed (2, 2).'],
    legend: [['vi', '闭壳', 'Closed shell'], ['cy', '进动与射线', 'Precession & ray'], ['am', '跟踪态', 'Tracked state']],
    trend: ['各向异性何时消失？', 'When does anisotropy vanish?'],
  },
};
const defaults = { seed: 43, voxel: 7, load: 1, ion: 43 };
const state = { preset: FOUNTAIN, ...defaults };
const camera = { yaw: -0.59, pitch: 0.45, zoom: 1 };
const tau = Math.PI * 2;
const Z = [0, 0, 1];
const unit = a => [Math.cos(a), Math.sin(a), 0];
const smooth = x => x * x * (3 - 2 * x);
// Address 42 has no leading axis and stays white.
const axisColor = w => ({ X: P.cyan, Y: P.magenta, Z: P.violet })[channel(w)] || P.sigma;
const bead = (key, p, color, r, alpha = 1) => sc.bead(p, { key, color, r, alpha });
const pairText = pair => '(' + pair.join(', ') + ')';
const step = t => Math.floor(t + 1e-9);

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
  const label = (id, x, y, text, cls = 'raw') => {
    if (!TRV.thumbMode && sc.cam.zoom <= 1.06) sc.tag(id, [x, y], text, cls, { screen: true });
  };
  const band = TRV.thumbMode ? 0 : width < 510 ? 24 : 30;
  return { top, width, height, band, fit, at, label, ex, ey };
}

const handle = $('stageHandle');
function projectHandle(point) {
  if (TRV.still) return;
  const [x, y] = sc.p(point);
  const { top, bottom } = bounds(sc.H);
  handle.hidden = x < 20 || x > sc.W - 20 || y < top + 16 || y > bottom - 16;
  handle.style.left = x + 'px';
  handle.style.top = y + 'px';
  handle.setAttribute('aria-valuemax', clock.max);
  handle.setAttribute('aria-valuenow', $('lam').value);
}
let drag;
handle.onpointerdown = event => {
  if (event.button !== 0 || !event.isPrimary) return;
  clock.pause();
  drag = { x: event.clientX, t: clock.t };
  handle.setPointerCapture(event.pointerId);
};
handle.onpointermove = event => {
  if (!drag || !handle.hasPointerCapture(event.pointerId)) return;
  const next = drag.t + (event.clientX - drag.x) * clock.max / (stage.clientWidth / 2);
  seek(state.preset === SCREEN ? next : Math.round(next));
};
handle.onlostpointercapture = () => { drag = null; };
handle.onkeydown = event => {
  const next = { Home: 0, End: clock.max, ArrowLeft: clock.t - clock.step, ArrowRight: clock.t + clock.step,
    ArrowDown: clock.t - clock.step, ArrowUp: clock.t + clock.step }[event.key];
  if (next == null) return;
  event.preventDefault();
  event.stopPropagation();
  seek(next);
};

function drawFountain({ width, height, top, at }, t) {
  const center = at(width / 2, top + height / 2);
  const r = Math.min(width * 0.232, height * 0.46 / (1 + Math.abs(Math.sin(sc.cam.pitch)))) * sc.cam.zoom / sc.unit;
  const horn = (u, v) => add(center, add(scale(unit(u), r * (1 + Math.cos(v))), [0, 0, r * Math.sin(v)]));
  sc.surface('horn', horn, {
    u: [0, tau], v: [-Math.PI, Math.PI], nu: 126, nv: 72,
    value: (_, v) => Math.sin(v), colors: [P.violet, P.cyan], range: [-1, 1],
    alpha: (_, v) => 0.38 + 0.59 * smooth((1 + Math.cos(v)) / 2),
    grid: { every: [6, 9], alpha: 0.16 }, pick: false,
  });
  const side = Math.floor((t + 0.5) / 3) % 2;
  const v = tau * ((t % 3) - 1) / 3;
  const radius = kit.clamp(r * sc.unit * 0.04, 2.5, 5);
  rayHeads21.forEach((w, i) => {
    const theta = tau * i / rays.length + 0.16;
    const color = axisColor(w);
    const selected = w === state.seed;
    // Both meridians meet at the cusp. The angular offset winds along the surface.
    const pos = (angle, half) => horn(theta + Math.PI * half + 0.56 * Math.sin(angle), angle);
    const path = range(73).map(j => pos(tau * j / 72 - Math.PI, side));
    sc.tube('fiber-' + w, path, { color, width: selected ? 3.8 : 1.45,
      alpha: selected ? 1 : 0.68, pick: false });
    if (selected) {
      sc.line(range(73).map(j => pos(tau * j / 72 - Math.PI, 1 - side)),
        { color, width: 1.4, dash: [4, 5], alpha: 0.7 });
      for (const a of [-tau / 3, 0, tau / 3]) bead('phase', pos(a, side), P.sigma, radius * 0.9);
    }
    const p = pos(v, side);
    bead('ray-' + w, p, selected ? P.amber : color, radius * (selected ? 2.1 : 1));
    if (selected) projectHandle(p);
    if (selected) sc.ring(p, { color: P.amber, r: radius * 3, normal: Z });
  });
  if (state.seed === pivot) projectHandle(center);
  bead('pivot', center, state.seed === pivot ? P.amber : P.sigma, radius * 1.8);
  sc.ring(center, { color: P.sigma, r: radius * 3.4, normal: Z });
}

const corners = range(8).map(i => [i & 1, i >> 1 & 1, i >> 2]);
function cage(points, color, alpha, width = 1) {
  points.forEach((p, i) => {
    for (const mask of [1, 2, 4]) if (!(i & mask)) sc.line([p, points[i | mask]], { color, width, alpha });
  });
}
let picks = [];
function drawScreen({ width, height, top, at, fit }, alpha) {
  const center = at(width / 2, top + height / 2);
  const size = fit(0.9 * width, 0.9 * height) / 1.5;
  const point = w => add(center, scale(latticePoint(w, alpha), size));
  const base = kit.clamp(size * sc.unit * 0.049, 3.2, 9);
  const spacing = size * sc.unit * alpha / 2;
  const r = base * (2.45 - 1.45 * smooth(alpha));
  const centers = corners.map(q => add(center, scale(q.map(x => x - 0.5), size)));
  cage(centers, P.dim, 0.6);
  picks = [];
  fibers.forEach((fiber, g) => {
    const selected = state.voxel === g;
    const color = selected ? P.amber : P.violet;
    const points = fiber.map(point);
    if (selected) projectHandle(centers[g]);
    const extent = size * (0.14 + 0.16 * alpha);
    const shell = corners.map(q => add(centers[g], scale(q.map(x => x * 2 - 1), extent)));
    if (spacing > 0.5) cage(points, color, selected ? 0.96 : 0.45, selected ? 2 : 1);
    if (selected || alpha < 0.4) cage(shell, color, selected ? 0.5 : 0.38);
    for (const w of alpha === 0 ? fiber.slice(0, 1) : fiber) {
      const p = point(w);
      const emphasis = [42, 43, 58].includes(w) ? P.cyan : [40, 41].includes(w) ? P.magenta : null;
      bead('word-' + w, p, (alpha ? emphasis : g === 7 ? P.cyan : g === 6 ? P.magenta : null) || color,
        r * (selected || emphasis ? 1 : 0.72), selected || emphasis ? 1 : 0.77);
      picks.push({ p, g });
      if (w === pivot) sc.ring(p, { normal: Z, r: r * 1.55, color: P.sigma });
    }
  });
}

function drawTime(t) {
  const cv = $('cv'), { top, height } = bounds(cv.clientHeight);
  const g = kit.plot(cv, { x: [0, 18], y: [0, 5], pad: [84, 36, top + 12, cv.clientHeight - top - height + 22] });
  const n = step(t), r = Math.max(2.2, Math.min(9, g.iw / 48, g.ih / 18));
  const font = Math.min(15, Math.max(10, g.ih / 16));
  for (let j = 0; j <= 18; j += 3) {
    g.vline(j, P.dim, { alpha: 0.32, dash: [3, 5] });
    g.text(j, 0, String(j), P.ink, { align: 'center', dy: 12, size: font });
  }
  g.vline(t, P.amber, { width: 1.6 });
  [clocks[0].fixed, ...clocks.map(c => c.flow)].forEach((data, i) => {
    const d = loads[i - 1], selected = d === state.load;
    const y = 4.5 - i, color = i ? selected ? P.amber : P.cyan : P.violet;
    g.text(0, y, i ? 'd = ' + d : '(42,42)', color, { align: 'right', dx: -10, size: font });
    g.text(18, y, String(data[n].ticks42), color, { dx: 12, size: font + 2 });
    g.hline(y, color, { width: 1, alpha: 0.32 });
    g.line([[0, y], [t, y]], color, { width: selected ? 3 : 2 });
    data.forEach(({ transit, dwell }, j) => {
      if (transit) g.dot(j, y, j <= n ? color : P.dim, r);
      else if (dwell) g.line([[j - 0.8, y - 0.13], [j - 0.2, y - 0.13]], P.dim, { width: 2 });
      else g.dot(j, y, color, 1.8);
    });
  });
}

function drawCore({ width, height, top, at, label, band }, t) {
  const n = step(t), b = bursts[n], y = top + height / 2;
  const r = Math.min(width * 0.205, (height - band * 2) * 0.46) * sc.cam.zoom / sc.unit;
  const throat = at(width / 2, y);
  const centers = [at(width * 0.253, y), at(width * 0.747, y)];
  const paths = rays.map((triad, i) => triad.map((w, j) => {
    const a = tau * (i + j / 3) / rays.length;
    const point = (c, sign) => add(c, scale([Math.cos(a) * 0.83, Math.sin(a) * 0.83 * sign, (j - 1) * 0.44], r));
    return { w, from: point(centers[0], 1), to: point(centers[1], -1) };
  }));
  centers.forEach((p, i) => {
    const color = i ? P.cyan : P.violet;
    sc.glass('shell-' + i, p, r, { color, alpha: 0.11 });
    for (const j of [-1, 0, 1]) sc.circle(add(p, scale(Z, j * 0.44 * r)), Z, r * 0.83, { color, alpha: 0.5 });
    label('count-' + i, width * (i ? 0.747 : 0.253), y + r * sc.unit + 12,
      i ? L('外部 ', 'Exterior ') + b.outside : L('内部 ', 'Core ') + b.inside, i ? 'shift' : 'core');
  });
  const radius = kit.clamp(r * sc.unit * 0.051, 2, 8);
  bead('bit-42', throat, P.sigma, radius);
  sc.ring(throat, { normal: [1, 0, 0], r: radius * 2, color: P.sigma });
  label('gate', width / 2, y - radius * 3 - 6, '42');
  paths.forEach((triad, i) => triad.forEach(({ w, from, to }, j) => {
    const here = Boolean(b.core & bit(w)), moving = i === n && t > n;
    const current = moving || (n === t && i === n - 1);
    let p = here ? from : to;
    if (current) sc.line([from, throat, to], { color: P.amber, width: 1.5, alpha: 0.72, dash: [5, 4] });
    if (moving) {
      const u = (t - n) * 2, f = smooth(u % 1);
      const [a, b] = u < 1 ? [from, throat] : [throat, to];
      p = add(scale(a, 1 - f), scale(b, f));
    }
    if (j === 0 && i === (n === t ? Math.max(0, n - 1) : n)) projectHandle(p);
    bead(here ? 'in-' + w : 'out-' + kleinFlip64(w), p,
      current ? P.amber : here ? P.violet : P.cyan, radius * (current ? 1.42 : 1));
  }));
}

function drawIon({ width, top, height, at, label, band }, t) {
  const n = step(t), r = Math.min(width * 0.205, (height - band * 2) * 0.29) * sc.cam.zoom / sc.unit;
  const y = top + height / 2 + 0.52 * r * sc.unit;
  const size = kit.clamp(r * sc.unit * 0.075, 3, 9);
  for (const seed of [21, 43]) {
    const ion = ions[seed][n], stable = seed === 21, selected = state.ion === seed;
    const x = width * (stable ? 0.26 : 0.74), c = at(x, y);
    const color = stable ? P.violet : P.cyan;
    const offset = (v, k) => add(c, scale(v, k * r));
    const axes = [[1, 0, 0], [0, 1, 0], Z];
    const q = digits(ion.core);
    sc.surface('ion-' + seed, (u, v) => {
      const direction = [Math.cos(u) * Math.cos(v), Math.sin(u) * Math.cos(v), Math.sin(v)];
      const stretch = direction.map((x, i) => x * (q[i] === Math.max(...q) ? 0.92 : 0.68));
      return offset(stretch, 1);
    }, { u: [0, tau], v: [-tau / 4, tau / 4], nu: 56, nv: 32, color, alpha: 0.32,
      grid: { every: [7, 8], alpha: 0.18 }, pick: false });
    for (const axis of axes) sc.circle(c, axis, r, { color, width: 1.4, alpha: 0.65 });
    bead('ion-' + seed, c, color, size * 1.3);
    label('ion-' + seed, x, y + r * sc.unit + 12, seed + ' → ' + ion.core, selected ? 'active' : 'raw');
    if (stable) {
      if (selected) projectHandle(c);
      for (const axis of axes) for (const sign of [1, -1]) bead('closed', offset(axis, sign), color, size * 0.62);
      continue;
    }
    const port = offset(Z, 1);
    const head = offset(Z, 2.27);
    sc.arrow(port, head, { color, width: 2, headSize: 9 });
    const projected = sc.p(head);
    if (projected[1] < y - r * sc.unit - 16) label('direction', projected[0] + 18, projected[1], '+Z', 'shift');
    for (const axis of axes) bead('axis', offset(axis, 1), color, size * 0.62);
    for (let i = 0; i < 2; i++) {
      const path = range(25).map(j => {
        const a = j * tau / 96;
        return offset(add(scale(axes[i], Math.cos(a)), scale(axes[i + 1], Math.sin(a))), 1);
      });
      sc.line(path, { color, width: 2.6 });
    }
    const u = smooth(t - n);
    if (n < 3) {
      const theta = u * tau / 4;
      const axis = n === 2 ? Z : add(scale(axes[n], Math.cos(theta)), scale(axes[n + 1], Math.sin(theta)));
      sc.arrow(c, offset(axis, 1), { color, width: 3 });
      if (selected) projectHandle(offset(axis, 1));
      bead('pole-' + ion.core, offset(axis, 1), selected ? P.amber : color, size);
    } else {
      sc.ring(port, { normal: Z, color, r: size * 1.6 });
      const p = offset(Z, 1 + (n - 3 + u) * 0.37);
      if (selected) projectHandle(p);
      bead(ion.throat ? 'occupied' : 'ray-' + ion.ray, p, selected ? P.amber : color, size);
      if (ion.ray !== null) sc.line([port, p], { color, width: 4 });
    }
  }
}

function show(result, rows, detail) {
  text('stageResult', result);
  text('detail', detail.join('\n'));
  $('readouts').replaceChildren(...rows.map(([id, zh, en, value], i) => {
    const group = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    group.className = i ? 'wide' : 'key';
    dt.textContent = L(zh, en);
    dd.id = id;
    dd.textContent = value;
    group.append(dt, dd);
    return group;
  }));
}

function summarize(t) {
  const n = step(t);
  text('livePill', state.preset === SCREEN ? 'α = ' + t.toFixed(2) : 't = ' + n + ' / ' + clock.max);
  // Use the displayed step so the native slider cannot round ahead of the clock.
  $('lam').value = state.preset === SCREEN ? t : n;
  switch (state.preset) {
    case FOUNTAIN: {
      const path = orbit(state.seed), pair = path[n];
      const address = encode(pair);
      const w = pair[0] === pivot ? pair[1] : pair[0];
      show(pairText(pair) + ' = ' + address + ' · ' + hex(address), [
        ['stationary', '不动中心', 'Stationary focus', focus + ' · ' + hex(focus)],
        ['pair', '外层与内层', 'Outer and inner', pairText(pair)],
        ['phase', '主轴与相位', 'Leading axis and phase', w === pivot ? L('静止', 'Fixed') : channel(w) + ' · ' + leadDigit42(w)],
        ['single', '单喉口状态', 'Single-throat states', periods[6] + ' × 6 = ' + periods[6] * 6],
        ['dual', '双活跃状态', 'Dual-active states', periods[3] + ' × 3 = ' + periods[3] * 3],
        ['total', '全部状态', 'All states', periods[1] + ' + ' + periods[6] * 6 + ' + ' + periods[3] * 3 + ' = ' + transitions.length],
      ], ['K(42) = ' + kleinFlip64(42) + ' · Ω(42) = ' + rotOmega42(42),
        ...path.map((p, i) => i + '   ' + pairText(p) + ' = ' + encode(p))]);
      break;
    }
    case SCREEN: {
      const f = fibers[state.voxel];
      $('alpha').value = t;
      text('spacing', 'α = ' + t.toFixed(3));
      show(state.voxel + ' ← ' + f.join('  '), [
        ['sites', '可分辨的位置', 'Distinct sites', new Set(words.map(w => latticePoint(w, t).join())).size],
        ['preimage', '同一体素的地址', 'Addresses in this voxel', f.join(' · ')],
        ['sizes', '体素数 × 每组地址数', 'Voxels × addresses per voxel', fibers.length + ' × ' + f.length],
        ['outgoing', '独立出向通道', 'Distinct outgoing channels', outgoing.size],
        ['incoming', '独立入向通道', 'Distinct incoming channels', incoming.size],
      ], ['q = 2g + p · π = gₓ + 2gᵧ + 4g_z', ...fibers.map((a, i) => i + ' ← ' + a.join(' '))]);
      break;
    }
    case TIME: {
      const { flow, fixed } = clocks.find(c => c.d === state.load), now = flow[n];
      show('d = ' + state.load + '   ·   (42,42) → ' + fixed[n].ticks42 + '   ·   (42,43) → ' + now.ticks42, [
        ['ticks', '循环钟读数', 'Circulating ticks', now.ticks42],
        ['frozen', '静止钟读数', 'Stationary ticks', fixed[n].ticks42],
        ['location', '当前地址对', 'Current pair', pairText(now.pair)],
        ['wait', '已驻留微步', 'Dwell steps elapsed', now.dwell],
        ['beats', '穿越时刻', 'Crossing steps', flow.flatMap((s, i) => i <= n && s.transit ? [i] : []).join(' · ') || '∅'],
      ], [L('仅 (42,u) 且 u ≠ 42 时驻留 d 步。', 'Only (42,u) with u ≠ 42 waits d steps.'),
        ...clocks.map(c => 'd = ' + c.d + '   →   ' + c.flow.at(-1).ticks42)]);
      break;
    }
    case CORE: {
      const b = bursts[n], end = bursts.at(-1);
      $('burst').value = n;
      text('released', n + ' / ' + rays.length);
      show(b.inside + ' + ' + b.outside + ' = ' + (b.inside + b.outside) + '   ·   k = ' + n, [
        ['balance', '内部与外部', 'Core vs exterior', b.inside + ' : ' + b.outside],
        ['sum', '激发总数', 'Total excitations', b.inside + b.outside],
        ['last', '最近释放的模式', 'Last modes released', n ? rays[n - 1].join(' · ') : '∅'],
        ['recovery', '还原的比特', 'Bits recovered', b.matching + ' / 64'],
        ['turnover', '首次外部占优', 'Exterior takes the lead', bursts.findIndex(s => s.outside > s.inside)],
      ], ['k = ' + n, L('内部 ', 'Core ') + hex(b.core, 16), L('外部 ', 'Exterior ') + hex(b.ext, 16),
        L('信息输入 ', 'Input ') + hex(asymInfoCore, 16), L('外部信息 ', 'Emitted ') + hex(b.infoExt, 16),
        L('最终外部信息 ', 'Final exterior ') + hex(end.infoExt, 16), L('还原 ', 'Recovered ') + hex(b.recovered, 16)]);
      break;
    }
    case ION: {
      const ion = ions[state.ion][n];
      show('t = ' + n + '   ·   ' + state.ion + ' → ' + ion.core + (ion.throat ? '   ·   ' + L('占据喉口', 'Throat occupied') :
        ion.ray === null ? '' : '   ·   +Z → ' + ion.ray), [
        ['parent', '母核地址', 'Parent core', ion.core],
        ['digits', '三个轴的分量', 'Axis values', '(' + digits(ion.core).join(', ') + ')₄'],
        ['anisotropy', '各向异性', 'Anisotropy', ion.anisotropy],
        ['throat', '喉口占用', 'Throat occupied', ion.throat ? L('是', 'Yes') : L('否', 'No')],
        ['ray', '射线地址', 'Ray address', ion.ray ?? '∅'],
        ['leak', '闭壳泄漏次数', 'Closed-shell leaks', ions[21].slice(0, n + 1).filter(s => s.ray !== null || s.throat).length],
      ], ['stepIonDecay42 · '+L('确定性多对一弛豫', 'deterministic many-to-one relaxation'),
        ionCounts.triples.toLocaleString('en-US')+L(' 个三元组 → ', ' triples → ')+
          ionCounts.distinct.toLocaleString('en-US')+L(' 个互异后继', ' distinct successors'),
        L('非空射线沿自身纤维推进', 'Nonempty rays advance along their own fibers')+' · r ↦ R_ω(r)',
        '(x,y,z) → (z,x,y)', ...ions[state.ion].map((s, i) =>
        i + '   ⟨' + [s.core, s.throat ? L('真', 'true') : L('假', 'false'), s.ray ?? '∅'].join(', ') + '⟩')]);
    }
  }
}

function drawTrend(t) {
  const cv = $('trend');
  if (!cv.clientWidth) return;
  const { end } = presets[state.preset], n = step(t);
  const path = orbit(state.seed);
  const data = clocks.find(c => c.d === state.load).flow;
  let a, b, max, label, color = P.cyan;
  switch (state.preset) {
    case FOUNTAIN:
      a = path.map(([o, i]) => leadDigit42(i) - leadDigit42(o));
      color = axisColor(state.seed);
      max = 3;
      label = pairText(path[n]);
      break;
    case SCREEN:
      a = [0, 1];
      max = 1;
      label = 'α = ' + t.toFixed(2);
      break;
    case TIME:
      a = data.map(s => Number(s.transit));
      max = 1;
      label = 'd = ' + state.load + ' · ' + data[n].ticks42;
      break;
    case CORE:
      a = bursts.map(b => b.outside);
      b = bursts.map(b => b.inside);
      max = fullCount;
      label = b[n] + ' : ' + a[n];
      break;
    case ION:
      a = ions[43].map(s => s.anisotropy);
      b = ions[21].map(s => s.anisotropy);
      max = 2;
      label = '21 → ' + b[n] + ' · 43 → ' + a[n];
      break;
  }
  text('trendValue', label);
  const min = state.preset === FOUNTAIN ? -3 : 0;
  const g = kit.plot(cv, { x: [0, end], y: [min, max], pad: [18, 18, 9, 22] });
  g.hline(0, P.dim, { alpha: 0.6 });
  const points = a.map((v, j) => [j, v]);
  if (state.preset !== TIME) g.line(points, color, { width: 2 });
  if (b) g.line(b.map((v, i) => [i, v]), P.violet, { width: 2 });
  g.vline(t, P.amber);
  points.forEach(([j, v]) => {
    if (state.preset === TIME && v) g.line([[j, 0], [j, v]], P.cyan, { width: 3 });
    if (b) g.dot(j, b[j], P.violet, 3);
    g.dot(j, v, color, 3);
    if (end <= 6 || j % 3 === 0) g.text(j, min, String(j), P.ink, { dy: 13, align: 'center' });
  });
  const value = state.preset === SCREEN ? t : state.preset === ION ? ions[state.ion][n].anisotropy : a[n];
  g.dot(t, value, P.amber, 5);
}
const fullCount = pop(fullMask63);
const scenes = { [FOUNTAIN]: drawFountain, [SCREEN]: drawScreen, [CORE]: drawCore, [ION]: drawIon };
const paint = kit.painter(() => {
  const isSolid = state.preset !== TIME;
  if (!isSolid) handle.hidden = true;
  sc.active(isSolid);
  stage.classList.toggle('still', !isSolid);
  if (isSolid) {
    sc.begin();
    scenes[state.preset](layout(), clock.t);
    sc.end();
  } else drawTime(clock.t);
  drawTrend(clock.t);
}, [stage, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
const sc = kit.solid(stage, { canvas: $('cv'), ...camera, onChange: paint, onPick: () => state.preset === TIME });
function render() {
  summarize(clock.t);
  sc.refresh();
  paint();
}
const clock = kit.clock({
  speeds: $('speedChips'),
  play: $('play'), label: $('tau'), max: 6,
  format: (t, max) => (max === 1 ? t.toFixed(2) : step(t)) + ' <small>/ ' + max + '</small>',
  onChange(t) {
    if (state.preset === SCREEN || step(t) !== renderedStep) {
      renderedStep = step(t);
      summarize(t);
    }
    paint();
  },
});
let renderedStep;
function seek(t) {
  clock.pause();
  clock.set(t, true);
  renderedStep = step(t);
  render();
}
function localize() {
  const config = presets[state.preset];
  text('stageTitle', L(...config.title));
  text('stageCaption', L(...config.caption));
  text('trendTitle', L(...config.trend));
  $('legend').innerHTML = config.legend.map(([c, zh, en]) =>
    '<span><i class="sw box ' + c + '"></i>' + L(zh, en) + '</span>').join('');
  render();
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, notes: Object.fromEntries(Object.entries(presets).map(([id, p]) => [id, p.note])),
  noteEl: $('presetNote'), tour: $('tour'),
  onPick(preset) {
    clock.pause();
    Object.assign(state, defaults, { preset });
    for (const id of Object.keys(defaults)) $(id).value = state[id];
    const config = presets[preset];
    for (const p of Object.values(presets)) $(p.control).hidden = p !== config;
    $('resetView').disabled = preset === TIME;
    stage.setAttribute('aria-keyshortcuts', preset === TIME ? 'ArrowLeft ArrowRight Space' :
      shortcuts + (preset === SCREEN ? ' ArrowUp ArrowDown' : ''));
    stage.setAttribute('aria-describedby', 'stageCaption stageResult ' + (preset === TIME ? 'timeHelp' : 'viewHelp'));
    resetView(0);
    clock.rate = config.rate;
    clock.step = preset === SCREEN ? 0.1 : 1;
    Object.assign($('lam'), { min: 0, max: config.end, step: preset === SCREEN ? 0.001 : 1 });
    clock.setMax(config.end, true);
    const play = !TRV.still && (!opening || TRV.figure);
    clock.set(play ? 0 : config.still, true);
    renderedStep = step(clock.t);
    localize();
    if (play) {
      if (opening) kit.autoplay(clock, stage);
      else clock.play();
    }
    opening = false;
  },
});
for (const w of [42, ...rayHeads21]) $('seed').add(new Option(pairText([pivot, w]) + ' · ' + encode([pivot, w]), w));
fibers.forEach((_, g) => $('voxel').add(new Option(g + ' · ' + g.toString(2).padStart(3, '0'), g)));
for (const d of loads) $('load').add(new Option('d = ' + d, d));
for (const id of Object.keys(defaults)) {
  $(id).addEventListener('change', () => {
    state[id] = Number($(id).value);
    seek(id === 'seed' ? 0 : clock.t);
  });
}
for (const id of ['lam', 'burst', 'alpha']) $(id).addEventListener('input', () => seek(Number($(id).value)));
$('rew').addEventListener('click', () => seek(0));
$('step').addEventListener('click', () => clock.stepBy(1));
function selectVoxel(voxel) {
  state.voxel = voxel;
  $('voxel').value = voxel;
  seek(clock.t);
}
let start;
stage.addEventListener('pointerdown', e => { start = e.target.closest('button') ? null : [e.clientX, e.clientY]; });
stage.addEventListener('pointerup', e => {
  if (!start || Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 5) return;
  if (state.preset === SCREEN) {
    const hit = sc.nearest(e, picks.map(s => s.p), 18);
    if (hit >= 0) selectVoxel(picks[hit].g);
  } else if (state.preset === TIME) {
    const x = e.clientX - $('cv').getBoundingClientRect().left;
    seek(Math.round(18 * (x - 84) / ($('cv').clientWidth - 120)));
  }
});
function resetView(ms = 300) {
  sc.view([camera.yaw, camera.pitch, camera.zoom], ms);
}
$('resetView').addEventListener('click', () => resetView());
stage.addEventListener('keydown', event => {
  if (state.preset === TIME || event.metaKey || event.ctrlKey || event.altKey) return;
  const { yaw, pitch, zoom } = sc.cam;
  const key = event.key.toLowerCase();
  const turn = { a: [0.18, 0], d: [-0.18, 0], w: [0, 0.14], s: [0, -0.14] }[key];
  const move = state.preset === SCREEN && { arrowup: -1, arrowdown: 1 }[key];
  if (move) selectVoxel((state.voxel + move + fibers.length) % fibers.length);
  else if (turn) sc.view([yaw + turn[0], kit.clamp(pitch + turn[1], -1.5, 1.5), zoom], 140);
  else if (['+', '=', '-'].includes(key)) sc.view([yaw, pitch, kit.clamp(zoom * (key === '-' ? 1 / 1.15 : 1.15), 0.6, 2.6)], 140);
  else if (key === '0') resetView();
  else return;
  event.preventDefault();
});

const copy = document.querySelector('.drawer-evidence');
for (const item of $('evidence').children) {
  if (item.matches('h2, #infoBtn')) continue;
  const clone = item.cloneNode(true);
  clone.removeAttribute('id');
  clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  copy.append(clone);
}
$('infoBtn').addEventListener('click', () => clock.pause());
const drawer = TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
document.addEventListener('keydown', event => {
  if (!drawer.isOpen() || event.key.toLowerCase() !== 'e') return;
  event.preventDefault();
  drawer.close();
});
// While the modal drawer is open the page behind it is inert and Tab stays inside the sheet.
const drawerEl = $('drawer'), appEl = $('app');
function syncDrawerModal() {
  const wasInert = appEl.inert;
  if (!drawerEl.hidden) {
    appEl.inert = true;
    appEl.setAttribute('aria-hidden', 'true');
    return;
  }
  appEl.inert = false;
  appEl.removeAttribute('aria-hidden');
  // The shell focuses #infoBtn while #app is still inert, so give the focus back once #app is live.
  const active = document.activeElement;
  if (wasInert && (!active || active === document.body || drawerEl.contains(active))) $('infoBtn').focus();
}
new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();
const DRAWER_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown', event => {
  if (drawerEl.hidden || event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
  const items = [...drawerEl.querySelectorAll(DRAWER_FOCUSABLE)]
    .filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
  if (!items.length) { event.preventDefault(); $('closeInfo').focus(); return; }
  const first = items[0], last = items.at(-1), active = document.activeElement;
  if (active === (event.shiftKey ? first : last) || !drawerEl.contains(active)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}, true);
kit.keys(Object.fromEntries([
  ...Object.keys(presets).map((preset, i) => [String(i + 1), () => cards.pick(preset)]),
  ['e', () => { if (!TRV.figure) $('infoBtn').click(); }],
]));

TRV.onLang(localize);
cards.pick(cards.initial(FOUNTAIN));

window.TRV_THUMB = async () => {
  cards.pick(FOUNTAIN);
  await kit.ready();
  paint.now();
};

window.EVERSION42_DEBUG = Object.freeze({
  stepIonDecay42,
  get state() { return { ...state, t: clock.t, playing: clock.playing }; },
  get audit() {
    return structuredClone({ transitions, periods, rays, fibers, clocks, ions, outgoing: [...outgoing], incoming: [...incoming],
      flips: words.map(kleinFlip64), rotations: words.map(rotOmega42),
      bursts: bursts.map(b => Object.fromEntries(Object.entries(b).map(([k, v]) =>
        [k, typeof v === 'bigint' ? hex(v, 16) : v]))) });
  },
});
