// x is the fast axis. The corner window and the diagonal are different eight-site sets.
const range = n => Array.from({ length: n }, (_, i) => i);
const axes = range(3), rows = range(4), corners = range(8), sites = range(64);
const sum = xs => xs.reduce((a, b) => a + b, 0);
const xyz = i => axes.map(a => (i >> (2 * a)) & 3);
const bit = (w, i) => Number((w >> BigInt(i)) & 1n);
const mask = ids => ids.reduce((w, i) => w | (1n << BigInt(i)), 0n);
const occupied = w => sites.filter(i => bit(w, i));
const hex = (w, n = 1) => '0x' + w.toString(16).toUpperCase().padStart(n, '0');
const offset = corners.map(i => (i & 1) + 2 * (i & 2) + 4 * (i & 4));
const portal = offset.map(i => 42 + i);
const diagonal = sites.filter(i => xyz(i).every(d => d === 0 || d === 3));
const neighbours = p => axes.flatMap(a => [-1, 1].map(s => p.map((v, j) => j === a ? v + s : v)));
const delta = [1, 4, 16];
const faces = axes.map(a => mask(sites.filter(i => xyz(i)[a] === 0)));
const full = (1n << 64n) - 1n;
function along(w, a) {
  const d = BigInt(delta[a]);
  return (((w << d) & ~faces[a]) | ((w & ~faces[a]) >> d)) & full;
}
function stepChair64(w) {
  let next = w;
  for (const a of axes) next |= along(w, a);
  return next;
}
const fronts = [1n];
for (let i = 0; i < 3; i++) fronts.push(stepChair64(fronts[i]));
const reach = fronts.map(w => Math.max(...occupied(w).map(i => i % 4)));

const group = offset.map(h => mask(offset.map(j => 2 * h + j)));
const even = offset.map(i => 2 * i);
const deposit = (byte, ids) => mask(ids.filter((_, k) => byte & (1 << k)));
const extract = (w, ids) => sum(ids.map((i, k) => bit(w, i) << k));
const twice = w => stepChair64(stepChair64(w));
const coarsen = w => sum(group.map((m, k) => Number((w & m) === m) << k));
const inflate = byte => group.reduce((w, m, k) => byte & (1 << k) ? w | m : w, 0n);
const trials = range(256).map(byte => {
  const parent = deposit(byte, portal);
  const inflated = inflate(byte);
  const child = twice(inflated);
  const coarse = coarsen(child);
  const cube = sum(corners.map(k => Number([k, k ^ 1, k ^ 2, k ^ 4].some(j => byte & (1 << j))) << k));
  const lift = deposit(byte, even);
  return { byte, inflated, section: coarsen(inflated), childWindow: extract(inflated, portal),
    roundtrip: extract(parent, portal), parent: extract(stepChair64(parent), portal), coarse,
    lifted: extract(lift, even), sample: extract(twice(lift), even), cube };
});
const hits = trials.filter(t => t.roundtrip === t.byte && t.section === t.byte && t.parent === t.coarse && t.coarse === t.cube).length;
const evenHits = trials.filter(t => t.lifted === t.byte && t.sample === t.cube).length;
const defectWord = 0x330032n;
const defect = { macro: trials[coarsen(defectWord)].parent, micro: coarsen(twice(defectWord)) };

function fold(word) {
  const counts = offset.map(i => sum(offset.map(j => bit(word, i + 2 * j))));
  const parity = sum(counts.map((c, i) => (c % 2) << i));
  const loss = sum(counts) - occupied(BigInt(parity)).length;
  const any = sum(group.map((m, k) => Number((word & m) !== 0n) << k));
  const all = coarsen(word);
  const mass = occupied(BigInt(any ^ all)).length;
  const rate = Math.floor(9 / (1 + mass));
  return { word: hex(word, mass === 8 ? 16 : 1), counts, parity, loss, any, all, mass, rate };
}
const samples = [0n, 0x101n, 0x0000050500000505n].map(fold);
const centre = [1, 1, 1], star = [centre, ...neighbours(centre)];
const distance = p => sum(p.map(x => Math.abs(x - 1)));
function flux(values, sign) {
  const phi = p => values[distance(p)] ?? 0;
  const difference = (p, q) => sign * (phi(q) - phi(p));
  const laplacian = star.map(p => sum(neighbours(p).map(q => difference(p, q))));
  const boundary = sum(star.flatMap(p => neighbours(p).filter(q => distance(q) > 1).map(q => difference(p, q))));
  return { values, laplacian, volume: sum(laplacian), boundary };
}
const verification = flux([6, 1, 0], -1);
const wells = samples.map(({ mass }, level) => {
  const field = flux([-mass / 2, level === 2 ? -1 : 0, 0], 1);
  const rays = rows.map(z => rows.map(y => {
    const rates = rows.map(x => samples[Math.max(0, level - distance([x, y, z]))].rate);
    const phase = sum(rates);
    return { rates, phase, transit: sum(rates.map(r => 9 / r)), lag: 36 - phase };
  }));
  return { field, rays };
});

const norm = v => sum(v.map(x => x * x));
const project = v => v.map((x, i) => diagonal.includes(i) ? x : 0);
const ket = sites.map(i => Number(i === 0));
const X = v => sites.map(i => v[i ^ 1]);
const Z = v => v.map((x, i) => x && (i & 1) ? -x : x);
const zx = Z(X(ket)), xz = X(Z(ket));
const residual = zx.map((v, i) => v - xz[i]);
// A basis pulse reaches every channel in six unnormalised butterfly stages.
const waves = [sites.map(i => Number(i === 21))];
for (const stage of range(6)) {
  const prev = waves[stage], stride = 1 << stage;
  waves.push(sites.map(i => (i & stride) ? prev[i - stride] - prev[i] : prev[i] + prev[i + stride]));
}
const energies = waves.map(norm);
function measure(stage, window) {
  const input = waves[stage], poles = project(input);
  const output = [input, poles, poles.map((v, i) => i === 0 ? v : 0)][window];
  const rank = [sites.length, diagonal.length, 1][window];
  return { output, rank, poles, repeated: project(poles) };
}

const observer = w => ((w >> 3) & 1) | ((w >> 6) & 2) | ((w >> 9) & 4);
const fibers = corners.map(() => 0);
for (const w of range(4096)) fibers[observer(w)]++;
// Two distinct axes generate the missing axis. Spatial neighbours use a separate stencil.
const triads = corners.map(w => (w & (w - 1)) ? 7 : w);
const tagged = 3 | 8;
const feedback = [3, tagged, triads[tagged & 7]].map(w => hex(w));
const rowTargets = mask(sites.filter(i => i % 4 >= 2));
const rowStencil = [1n, 3n, 7n, 12n].map(w => w | ((w << 1n) & (w << 2n) & rowTargets));
const wall = 0x00F000F000D000F0n;
const dilated = axes.reduce((w, a) => (w | along(w, a)) & ~wall, 7n);
const negate = i => sum(xyz(i).map((d, a) => (3 - 2 * (d % 2) - (d >> 1)) << (2 * a)));
const fixed = sites.filter(i => negate(i) === i);
const classical = fixed.filter(i => diagonal.includes(i));
const timeless = 0x0A95A95A95A95A95n;
const zoom = w => BigInt.asUintN(60, ~((w << 6n) | (w >> 54n)));
const motifs = range(10).map(i => Number((timeless >> BigInt(i * 6)) & 63n));
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
function cayley(d) {
  const v = [2, 3, 6], m = norm(v), den = d * d + m;
  const nums = [d * d - m, ...v.map(x => 2 * d * x)];
  const factor = nums.reduce(gcd, den);
  return { radius: [m / gcd(m, d * d), d * d / gcd(m, d * d)],
    point: nums.map(x => x / factor), den: den / factor };
}
const ir = cayley(1), uv = cayley(49);
const TAU = Math.PI * 2, { sin, cos } = Math;
const mix = (a, b, t) => a + (b - a) * t;
const path = (n, f) => range(n + 1).map(i => f(i / n));
const smooth = t => t * t * (3 - 2 * t);
const add = (a, b) => a.map((x, i) => x + b[i]);
const mul = (a, k) => a.map(x => x * k);
const blend = (a, b, t) => a.map((x, j) => mix(x, b[j], t));

// A neighbourhood of a one-sided loop. Both position and tangent match at (2π,v) ~ (0,−v).
function throat(u, v) {
  const r = 0.98 + v * cos(u / 2);
  return [1.22 * r * cos(u), r * sin(u), v * sin(u / 2) + 0.19 * sin(2 * u)];
}
const { kit, L, palette: P } = TRV;
const $ = id => document.getElementById(id);
const stage = $('stage');
const sc = kit.solid(stage, { canvas: $('cv'), radius: 0.45, cy: 0.535, wheel: false, onChange: () => paint() });
const state = { card: 0, t: 0, byte: 42, step: 3, level: 2, order: 0, topic: 0, row: 0 };
const scale = () => -Math.round(state.t);
const pulse = () => Math.round(Math.min(6, state.t));
const rankStep = () => Math.max(0, Math.round(state.t) - 6);
const clockTime = () => Math.min(4, state.t);
const unit = k => k ? '1/' + 2 ** -k : '1';
const signed = n => (n > 0 ? '+' : '') + n;
const selectedRay = () => wells[state.level].rays[1];
const handle = $('handle');
function placeHandle(anchor) {
  const [x, y] = sc.p(anchor);
  handle.style.left = 'clamp(18px, ' + x + 'px, 100% - 18px)';
  handle.style.top = 'clamp(62px, ' + y + 'px, 100% - 50px)';
  handle.setAttribute('aria-valuemax', String(scenes[state.card].max));
  handle.setAttribute('aria-valuenow', String(+state.t.toFixed(3)));
  handle.title = L('水平拖动调整进度', 'Drag horizontally to change progress');
}

// Batch the separated crystal facets into one mesh per material.
function crystal(mesh, p, r) {
  const { vertices, faces } = mesh;
  for (const axis of axes) for (const sign of [-1, 1]) {
    const n = vertices.length;
    for (const [a, b] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
      const q = [...p];
      q[axis] += sign * r;
      q[(axis + 1) % 3] += sign * a * r;
      q[(axis + 2) % 3] += b * r;
      vertices.push(q);
    }
    faces.push([n, n + 1, n + 2, n + 3]);
  }
}
function cage(p, r, color, alpha, width = 1) {
  const nodes = corners.map(i => axes.map(a => p[a] + ((i >> a) & 1 ? r : -r)));
  for (const i of corners) for (const d of [1, 2, 4]) {
    if (!(i & d)) sc.line([nodes[i], nodes[i + d]], { color, alpha, width });
  }
  return nodes;
}
function drawNested() {
  const meshes = {};
  const { t, step, byte } = state;
  const progress = smooth(t % 1);
  const scaleFactor = 2 ** progress;
  function tile(origin, size, depth, windowByte, word) {
    const spacing = 0.30 * size;
    const point = i => add(origin, xyz(i).map(x => (x - 1.5 + (x < 2 ? -0.19 : 0.19)) * spacing));
    const door = add(origin, [1, 1, 1].map(() => spacing * 1.48));
    for (const i of sites) {
      if (portal.includes(i)) continue;
      const relative = depth - Math.round(progress);
      const color = relative < 0 ? 'faint' : relative ? (bit(word, i) ? 'violet' : 'faint') :
        bit(fronts[step], i) ? 'cyan' : 'blue';
      const mesh = meshes[color] ??= { vertices: [], faces: [] };
      crystal(mesh, point(i), spacing * (color === 'cyan' ? 0.31 : 0.23));
      if (!relative) {
        for (const axis of axes) {
          const j = i + delta[axis];
          if (xyz(i)[axis] < 3 && !portal.includes(j)) sc.line([point(i), point(j)], {
            color: P.cyan, alpha: bit(fronts[step], j) ? 0.66 : 0.19, width: 1.15
          });
        }
      }
    }
    const nodes = cage(door, 1.05 * spacing, P.magenta, 0.95, depth ? 1.3 : 2.3);
    nodes.forEach((p, i) => {
      const lit = windowByte & (1 << i);
      sc.bead(p, { color: lit ? P.magenta : P.sigma, r: (lit ? 6 : 3.1) * size });
    });
    if (depth < 2 + Math.round(progress)) {
      const child = trials[windowByte];
      tile(door, size * 0.5, depth + 1, child.childWindow, child.inflated);
    }
    if (depth === Math.round(progress)) {
      const plane = [step, step * 4, step * 16].map(point);
      sc.fan(plane, { fill: P.cyan, alpha: 0.24, color: P.cyan, width: 2 });
      sc.arrow(point(0), point(step), { color: P.amber, width: 3, headSize: 10 });
      placeHandle(blend(point(step), door, 2 * Math.min(progress, 1 - progress)));
      // Move the label beside the ring when its projection leaves too little space above the legend.
      const [x, y] = sc.p(point(step));
      const clearance = $('legend').offsetTop - y;
      const label = clearance >= 44 ? { dy: 31 } : { dx: x + 72 < sc.W ? 48 : -48, dy: Math.min(4, clearance - 13) };
      sc.tag('front', point(step), 'x = ' + reach[step], 'num backed c-cy', label);
      sc.tag('door', nodes[7], 'L' + (scale() - 1), 'num backed c-mg', sc.H < 340 ? { dx: 34 } : { dy: -32 });
    }
  }
  tile(axes.map(() => -0.1 - 0.444 * scaleFactor * progress), scaleFactor, 0, byte, fronts[step]);
  for (const [name, mesh] of Object.entries(meshes)) {
    sc.poly(name, mesh, { color: P[name], alpha: name === 'faint' ? 0.12 : name === 'blue' ? 0.52 : 0.91, edges: P[name] });
  }
}

function interpolated(u, f) {
  const i = Math.min(2, Math.floor(u));
  return mix(f(i), f(i + 1), smooth(u - i));
}
function accumulated(rates, time) {
  return sum(rates.map((r, x) => r * Math.max(0, Math.min(1, time - x))));
}
function drawWell() {
  const { field, rays } = wells[state.level], t = clockTime();
  const phi = (x, y) => field.values[Math.abs(x) + Math.abs(y)] ?? 0;
  const height = (x, y) => interpolated(x + 1, i => interpolated(y + 1, j => phi(i - 1, j - 1)));
  const surface = (x, y) => [0.52 * x - 0.34, 0.52 * y - 0.24, -0.21 + 0.14 * height(x, y)];
  sc.surface('potential', surface, {
    u: [-1, 2], v: [-1, 2], nu: 60, nv: 60, value: height, range: [-4, 0],
    colors: [P.magenta, P.violet, P.blue], grid: { every: [5, 5], alpha: 0.25 }, alpha: 0.78
  });
  for (const x of rows) for (const y of rows) {
    sc.bead(surface(x - 1, y - 1), { color: P.violet, r: 2.4 });
  }
  const core = surface(0, 0);
  sc.bead(core, { color: P.magenta, r: 10 });
  const fieldPoint = p => add(core, mul(p.map(v => v - 1), 0.24));
  for (const p of star.slice(1)) {
    sc.arrow(core, fieldPoint(p), { color: P.magenta, width: 1.7, headSize: 6 });
  }
  // Local phase determines the x coordinate. The sheet interpolates only between adjacent rays.
  const phase = (y, z) => interpolated(y, i => interpolated(z, j => accumulated(rays[j][i].rates, t)));
  const sheet = (y, z) => [-0.86 + 0.047 * phase(y, z), (y - 1.5) * 0.5, 0.33 + (z - 1.5) * 0.3];
  sc.surface('wave', sheet, { u: [0, 3], v: [0, 3], nu: 48, nv: 48, color: P.cyan,
    grid: { every: [4, 4], color: P.cyan, alpha: 0.45 }, alpha: 0.48 });
  for (const z of rows) {
    sc.tube('row' + z, path(60, f => sheet(f * 3, z)), { color: P.cyan, width: z === 1 ? 3 : 1.2 });
  }
  for (const y of rows) {
    sc.line([[-0.93, (y - 1.5) * 0.5, 0.18], sheet(y, 1)], { color: P.cyan, dash: [4, 4], alpha: 0.52 });
    sc.bead(sheet(y, 1), { color: y === 1 ? P.amber : P.sigma, r: 4.6 });
  }
  sc.line([core, sheet(1, 1)], { color: P.magenta, dash: [4, 4] });
  placeHandle(sheet(1, 1));
  sc.arrow([-1.05, -0.89, -0.22], [0.92, -0.89, -0.22], { color: P.sigma, width: 1.3 });
  sc.tag('axis', [0.94, -0.89, -0.22], '+X', 'num backed');
  samples.forEach(({ rate }, i) => {
    const c = [-1.14, i * 0.55 - 0.56, 0.09];
    const color = state.level === i ? P.amber : P.sigma;
    sc.circle(c, [0, -1, 1], 0.136, { color, width: 2, fade: false });
    const a = TAU * rate * t / 9;
    sc.line([c, add(c, [0.116 * sin(a), 0.082 * cos(a), 0.082 * cos(a)])], { color, width: 2.4 });
    sc.tag('rate' + i, add(c, [0, 0, 0.19]), '×' + rate, 'num backed');
  });
}

function drawChannels() {
  const { t, order } = state;
  const collapse = smooth(Math.max(0, Math.min(t - 6, 1)));
  const isolate = smooth(Math.max(0, t - 7));
  const pos = i => xyz(i).map(d => (d - 1.5) * 0.378);
  const values = waves[pulse()];
  const r = Math.max(4, Math.min(10, sc.unit * 0.04));
  cage([0, 0, 0], 0.567, P.violet, 0.62, 1.5);
  const partner = 1 << Math.max(0, pulse() - 1);
  placeHandle(blend(pos(21), pos(0), collapse));
  for (const i of sites) {
    const pole = diagonal.includes(i);
    const target = xyz(i).map(d => d < 2 ? -0.567 : 0.567);
    const p = blend(pos(i), target, collapse);
    const fade = pole ? (i === 0 ? 1 : 1 - isolate) : 1 - collapse;
    if (fade <= 0) continue;
    const sign = values[i];
    const color = pole ? P.cyan : sign < 0 ? P.magenta : P.violet;
    if (i < (i ^ partner) && pulse() > 0 && sign && !collapse) {
      sc.line([pos(i), pos(i ^ partner)], { color, alpha: 0.41, width: 1.6 });
    }
    if (!pole) sc.line([p, target], { color, alpha: 0.32 * fade, width: 1 });
    sc.bead(p, { color, alpha: fade * (sign || pole ? 1 : 0.21), r: r * (pole ? 1.45 : sign ? 0.91 : 0.54) });
    if (pole) sc.ring(p, { color: P.cyan, alpha: fade, r: r * 1.86, normal: [0.4, -1, 0.5] });
  }
  if (!collapse) {
    const v = (order ? xz : zx)[1], a = pos(1), b = add(a, [-0.24, -0.15, 0.19 * v]);
    sc.arrow(a, b, { color: P.amber, width: 3 });
    sc.tag('sign', b, '|1⟩ ' + signed(v), 'num backed c-am');
  }
}

function drawLoop() {
  const t = state.t / 10;
  sc.surface('throat', throat, { u: [0, TAU], v: [-0.39, 0.39], nu: 160, nv: 24,
    color: P.violet, back: P.violet, grid: { every: [8, 6], alpha: 0.17 } });
  sc.tube('rim', path(240, a => throat(a * 2 * TAU, 0.39)), { color: P.cyan, width: 2 });
  sc.tube('spine', path(128, a => throat(a * TAU, 0)), { color: P.sigma, width: 2.2 });
  for (const i of range(10)) {
    const u = TAU * i / 10;
    sc.bead(throat(u, 0), { color: motifs[i] === 42 ? P.violet : P.sigma, r: 4 });
  }
  const u = TAU * t;
  const tag = Math.min(2, Math.floor(3 * t));
  for (const i of rows) {
    const p = throat(1.5 * Math.PI + (1.5 - i) * 0.14, -0.305);
    const lit = bit(BigInt(feedback[tag]), i);
    sc.bead(p, { color: lit ? P.amber : P.dim, r: 4.5 });
  }
  sc.tag('opcode', throat(1.5 * Math.PI, -0.36), feedback[tag], 'num backed c-am', { dy: 17 });
  sc.line([throat(u, -0.39), throat(u, 0.39)], { color: P.amber, width: 3 });
  sc.bead(throat(u, 0.22), { color: P.amber, r: 8 });
  placeHandle(throat(u, 0.22));
  // The two representatives approach the same point along opposite arcs.
  for (const sign of [-1, 1]) {
    const a = Math.PI * 1.5 + sign * (1 - t) * 2.2;
    const p = throat(a, 0);
    sc.bead(p, { color: P.magenta, r: 8 });
    if (t < 0.86) sc.tag('chart' + sign, p, sign < 0 ? 'IR' : 'UV', 'num backed', { dy: -17 });
  }
  if (t >= 0.86) sc.tag('joint', throat(1.5 * Math.PI, 0), 'IR ≡ UV', 'num backed', { dx: 46, dy: -8 });
  const pole = [0, 0, 0.02];
  for (const k of corners) {
    const angle = TAU * k / 8, dest = add(pole, [0.15 * cos(angle), 0.15 * sin(angle), 0]);
    for (const j of range(8)) {
      const theta = angle + TAU * (j - 3.5) / 64;
      const start = [0.5 * cos(theta), 0.5 * sin(theta), 0.71];
      sc.line([start, dest], { color: P.cyan, alpha: k === state.topic ? 0.83 : 0.29 });
      sc.bead(start, { r: 2, color: P.cyan });
    }
    sc.bead(dest, { r: 4, color: k === state.topic ? P.amber : P.cyan });
  }
  sc.tag('fiber', [0, 0, 1.16], fibers[state.topic] + ' ∶ 1', 'num backed c-cy', { dy: -16 });
}

const names = () => [L('原胞', 'Cell'), 'GR', 'QM', L('自指', 'Self')];
const dimensions = () => [L('几何', 'Form'), L('窗口', 'View'), L('演化', 'Step'), L('读出', 'Read'), L('不变量', 'Fixed')];
const matrix = () => [
  ['4³', '2³', '1 ∶ 2', 'Δx/Δt', 'c = ' + reach[1]],
  ['Φ', 'ρ', '9→1', 'ΔΦ', wells[2].field.boundary + ''],
  ['8²', 'g = p', 'H⁶', '64→8', 'Π²=Π'],
  ['16³', '512∶1', 'bit 3', 'UV↔IR', '¬' + negate(42)]
];
const meanings = () => [
  [L('每层 64 格', '64 sites per level'), L('高角八格', 'Eight corner sites'), L('长度与时间同时减半', 'Halve length and time'), L('每拍前进一格', 'One step per tick'), L('波速不变', 'Constant speed')],
  [L('七点引力势阱', 'Seven-site well'), L('子卦限粗糙度', 'Octant roughness'), L('局部钟变慢', 'Local clocks slow'), L('体内势差求和', 'Sum over the volume'), L('边界通量等于体积分', 'Flux matches volume sum')],
  [L('八对八的通道', 'Eight by eight channels'), L('两端相同的极点', 'Equal endpoint poles'), L('六轮整数干涉', 'Six integer stages'), L('保留八个对角极点', 'Keep eight poles'), L('再次投影无变化', 'Projection repeats exactly')],
  [L('三个四位坐标', 'Three four-bit axes'), L('每个读数对应 512 态', '512 states per reading'), L('数据激活规则', 'Data activates a rule'), L('远近两点合一', 'Near and far coincide'), L('42 在否定下不变', 'Negation fixes 42')]
];
const column = () => Math.round(state.t);
function drawMatrix() {
  const el = $('matrix'), col = column();
  const g = kit.plot($('cv'), { x: [0, 6], y: [0, 5], pad: [el.offsetLeft, stage.clientWidth - el.offsetWidth - el.offsetLeft,
    el.offsetTop, stage.clientHeight - el.offsetTop - el.offsetHeight] });
  const data = matrix(), labels = dimensions(), rows = names();
  const colors = [P.cyan, P.magenta, P.violet, P.sigma];
  g.rect(1 + col, 0, 2 + col, 5, P.amber, { alpha: 0.07 });
  for (const [i, color] of colors.entries()) {
    const y = 3.5 - i;
    g.line([[0.81, y], [5.5, y]], color, { alpha: 0.35, width: 1 });
    for (const j of range(5)) {
      const x = 1.5 + j, active = i === state.row && j === col;
      const dx = 0.444, dy = 0.32;
      g.rect(x - dx, y - dy, x + dx, y + dy, P.stage, { alpha: 1, stroke: active ? P.amber : color, strokeAlpha: active ? 1 : 0.48 });
      g.dot(x - dx, y, active ? P.amber : color, 2.6);
    }
  }
  if (!el.children.length) {
    for (const i of range(30)) {
      const node = document.createElement(i < 6 || i % 6 === 0 ? 'span' : 'button');
      if (node.tagName === 'BUTTON') {
        node.type = 'button';
        node.onclick = () => { state.row = Math.floor(i / 6) - 1; seek(i % 6 - 1); };
      }
      el.append(node);
    }
  }
  Array.from(el.children).forEach((node, i) => {
    const r = Math.floor(i / 6) - 1, j = i % 6 - 1;
    const label = i === 0 ? '' : r < 0 ? labels[j] : j < 0 ? rows[r] : data[r][j];
    if (node.textContent !== label) node.textContent = label;
    node.classList.toggle('current', r < 0 ? j === col : j === -1 ? r === state.row : r === state.row && j === col);
    if (r >= 0 && j >= 0) {
      node.setAttribute('aria-pressed', String(r === state.row && col === j));
      node.setAttribute('aria-label', [rows[r], labels[j], meanings()[r][j]].join(' · '));
    }
  });
}

function strip() {
  if (!$('trace').clientWidth) return;
  const k = scale(), q = state.card;
  const lag = selectedRay().map(r => 9 * clockTime() - accumulated(r.rates, clockTime()));
  const values = [reach, lag, [...energies, norm(project(waves[6])), waves[6][0] ** 2], motifs, [64, 8, 1]][q];
  const x = [state.step, 1, Math.round(state.t), Math.floor(state.t) % 10, 0][q];
  const max = [3, 20, 64, 49, 64][q];
  const points = values.map((v, i) => [i, v]);
  const g = kit.plot($('trace'), { x: [0, values.length - 1], y: [0, max], pad: [32, 30, 21, 23] });
  const ticks = points.map(([i]) => [i, q === 2 && i >= 7 ? ['Π', '|0⟩'][i - 7] : q === 4 ? ['Ω', 'Π', '|0⟩'][i] : String(i)]);
  g.axes({ xTicks: ticks, yTicks: [0, max] });
  const color = q === 1 ? P.magenta : q === 3 ? P.violet : P.cyan;
  g.area(points, color, { alpha: 0.1 });
  g.line(points, color, { width: 2 });
  if (q === 0) g.line([[0, 0], [3, 3]], P.sigma, { dash: [4, 4], width: 1 });
  points.forEach(([i, v]) => {
    const c = i === x && q !== 4 ? P.amber : color;
    g.dot(i, v, c, 3.5);
    g.text(i, v, String(+v.toFixed(1)), c, { align: 'center', dy: -11, size: 11 });
  });
  $('question').textContent = [
    L('每拍能走多远？', 'How far per tick?'), L('哪一束落后最多？', 'Which ray lags most?'),
    L('干涉与测量如何改变能量？', 'Energy after each step'), L('缩放后哪一位改变？', 'Which slot changes on zoom?'),
    L('窗口留下几维？', 'How many dimensions remain?')
  ][q];
  $('answer').textContent = ['t → x · Δt = ' + unit(k), 'y → Δφ · z = 1', '‖ψ‖²', '21 ↔ 42', 'rank'][q];
}

function content() {
  const { card, step, byte, level, order, topic, row } = state;
  const k = scale(), trial = trials[byte], { field } = wells[level], s = samples[level], sample = selectedRay();
  const h = pulse(), w = rankStep(), m = measure(h, w), col = column();
  const speed = reach[step] * 2 ** k / (step * 2 ** k);
  const sign = signed((order ? xz : zx)[1]);
  const chart = topic & 1 ? uv : ir;
  const view = [
    {
      title: 'ChairTile64 · c = ' + speed,
      sub: 'L' + k + ' · Δx = Δt = ' + unit(k) + ' · ' + hits + '/256',
      legend: [['cy', L('波前', 'Front')], ['vi', L('子层', 'Child')], ['mg', L('喉口', 'Throat') + ' [2,4)³']],
      rows: [
        [L('每拍前进', 'Speed per tick'), 'c = ' + speed],
        [L('空间步长', 'Length step'), unit(k)], [L('时间步长', 'Time step'), unit(k)],
        [L('椅身与喉口', 'Body and throat'), (64 - portal.length) + ' + ' + portal.length],
        [L('最远位置', 'Reach'), 'x = ' + reach[step]],
        [L('父层与子层', 'Parent and child'), trial.parent + ' = ' + trial.coarse],
        [L('窗口吻合', 'Matches'), hits + '/256']
      ],
      detail: L('高角的八格容纳下一层。窗口字节的每一位对应喉口的一个顶点。', 'Eight sites in the upper corner hold the next cell. Each bit of the byte lights one vertex of the throat.'),
      numeric: L('父层走一步，子层走两步。偶点采样也吻合 ', 'One parent step equals two child steps. Even-site sampling also matches ') + evenHits + '/256.',
      model: L('每进入下一层，长度和时间单位都减半。每个整数层级重复所选字节的实验。', 'Length and time units halve together. Each integer level repeats the experiment with the selected byte.')
    },
    {
      title: L('引力势阱', 'Gravity well') + ' · ρ = ' + s.mass,
      sub: L('局部钟', 'Ticks') + ' ×' + s.rate + ' · ΣΔΦ = ' + field.volume + ' = ' + field.boundary,
      legend: [['cy', L('波前', 'Wave') + ' +X'], ['vi', L('势阱', 'Well')], ['mg', '(1,1,1)']],
      rows: [
        [L('体积分与外通量', 'Volume and flux'), field.volume + ' = ' + field.boundary],
        [L('折叠损失', 'Lost in fold'), s.loss], [L('固有时钟', 'Local ticks'), s.rate + ' / 9'],
        [L('势的三层', 'Potential'), field.values.join(' · ')],
        [L('中心与六臂', 'Centre and arms'), field.laplacian[0] + ' + 6×' + field.laplacian[1]],
        [L('四拍后相位', 'Phase after four ticks'), sample.map(r => r.phase).join(' · '), 'wide'],
        [L('通行时间', 'Transit times'), sample.map(r => r.transit).join(' · '), 'wide']
      ],
      detail: s.word + ' · ' + (level ? L('同一地址的两个亮点在折叠时抵消。', 'Pairs at the same folded address cancel.') :
        L('真空没有被占据的格点。', 'No site is occupied in vacuum.')),
      numeric: L('钟速 = ⌊9/(1 + ρ)⌋。四条光路均取 z = 1。', 'Rate = ⌊9/(1 + ρ)⌋. All four rays use z = 1.'),
      model: level ? L('波前在中心附近落后。曲面连接离散相位，示意引力偏折。', 'The front lags near the core. A surface through the sampled phases illustrates bending.') :
        L('真空中四行均用四拍。波前保持平直。', 'In vacuum all four rows take four ticks. The front stays flat.')
    },
    {
      title: L('窗口秩', 'Window rank') + ' · ' + m.rank,
      sub: 'H × ' + h + ' · ' + (order ? 'X₀Z₀' : 'Z₀X₀') + '|0⟩ → ' + sign + '|1⟩',
      legend: [['cy', L('极点', 'Poles') + ' ×8'], ['vi', L('正', 'Plus')], ['mg', L('负', 'Minus')]],
      rows: [
        [L('读出维数', 'Dimensions retained'), m.rank + ' / 64'],
        [L('对角极点', 'Poles'), diagonal.length], [L('相干通道', 'Coherences'), 64 - diagonal.length],
        [L('投影前能量', 'Before projection'), energies[h] + ' × ‖ψ‖²'], [L('槽 1 的符号', 'Slot 1'), sign],
        [L('交换子', 'Commutator'), residual[1]], [L('再次投影', 'Repeat'), m.poles.every((x, i) => x === m.repeated[i]) ? 'Π² = Π' : 'Π² ≠ Π']
      ],
      detail: L('从槽 21 发出脉冲。每轮把一对振幅换成和与差。另用 |0⟩ 比较运算次序。', 'A pulse starts at slot 21. Each stage replaces pairs by sums and differences. A separate |0⟩ probe compares operator order.'),
      numeric: '‖H⁶ψ‖² = ' + energies[6] + ' ‖ψ‖² · [Z₀,X₀]₁ = ' + residual[1],
      model: L('窗口抹去非对角振幅。只取 |0⟩ 是额外的一步。', 'The window erases off-diagonal amplitudes. Selecting |0⟩ takes one more step.')
    },
    {
      title: L('单侧喉口', 'Klein loop') + ' · ' + fibers[topic] + ' ∶ 1',
      sub: (topic & 1 ? 'UV' : 'IR') + ' · (' + [signed(chart.point[0]), ...chart.point.slice(1)].join(', ') + ')/' + chart.den,
      legend: [['cy', '4096 → 8'], ['mg', 'IR ↔ UV'], ['vi', '¬ₖ(42) = ' + negate(42)]],
      rows: [
        [L('每个读数的原像', 'States per reading'), fibers[topic] + ' ∶ 1'],
        [L('经典不动点', 'Binary fixed'), classical.length], [L('四值不动点', 'Klein fixed'), fixed.length],
        [L('自激活', 'Self-excitation') + ' · bit 3', feedback.join(' → '), 'wide'],
        [L('腰折前后', 'Waist reflection'), '−24/25 ↔ +24/25', 'wide'],
        [L('十层不动字', 'Ten-level word'), hex(zoom(timeless), 16), 'wide']
      ],
      detail: L('远场', 'Far field') + ' (2,3,6) · R² = 49 > 1. ' + L('近场', 'Near field') + ' (2,3,6)/49 · r² = 1/49 < 1/8.',
      numeric: L('旋转一槽再取反，十层字复原。', 'Rotate one slot and complement. The word returns.') + ' ¬ₖ(42) = ' + negate(42),
      model: L('每条线代表 64 态。观察者只读第 3、7、11 位。腰折只翻转首坐标。', 'Each line represents 64 states. The observer reads bits 3, 7 and 11. Reflection flips only the first coordinate.')
    },
    {
      title: names()[row] + ' · ' + dimensions()[col], sub: meanings()[row][col],
      legend: [['cy', names()[0]], ['mg', 'GR'], ['vi', 'QM'], ['ik', names()[3]]],
      rows: [[L('当前关系', 'Selected relation'), matrix()[row][col]], ...names().map((name, i) => [name, meanings()[i][col], 'wide'])],
      detail: L('同一列比较四种读法，同一行追踪一个对象。', 'A column compares the four readings. A row follows one object.'),
      numeric: L('四种读法共享原胞，分别检验速度、通量、投影和不动点。', 'The four readings test speed, flux, projection and a fixed point.'),
      model: L('对应关系只比较几何操作，不能推出物理理论等价。', 'The comparison concerns geometric operations. Physical equivalence remains open.')
    }
  ][card];
  for (const [id, value] of Object.entries({ stageTitle: view.title, stageSub: view.sub, numeric: view.numeric,
    interpret: view.model, detail: view.detail, detailTitle: names()[card] ?? L('对照', 'Comparison'),
    bits: byte.toString(2).padStart(8, '0') })) {
    if ($(id).textContent !== value) $(id).textContent = value;
  }
  const legend = view.legend.map(([color, label]) => '<span><i class="sw ' + color + '"></i>' + label + '</span>').join('');
  if ($('legend').innerHTML !== legend) $('legend').innerHTML = legend;
  const reads = view.rows.map(([name, v, cls], i) =>
    '<div class="' + (i === 0 ? 'key' : cls || (i === 1 ? 'c' : i === 2 ? 'm' : 'v')) + '"><dt>' + name + '</dt><dd>' + (i ? v : '<b>' + v + '</b>') + '</dd></div>').join('');
  if ($('readouts').innerHTML !== reads) $('readouts').innerHTML = reads;
}

const ids = [...$('presets').querySelectorAll('button')].map(b => b.dataset.preset);
const scenes = [
  { max: 6, still: 2, cam: [-0.58, 0.38, 0.88], note: ['展开喉口，长度与时间一同减半，波速不变。', 'Length and time halve together. The front still advances one site per tick.'] },
  { max: 4, still: 4, cam: [-0.55, 0.51, 0.79], portrait: [-0.30, 0.85, 0.75], note: ['真空中波前平直，中心钟慢时波前向内凹。', 'A flat vacuum front bends when the central clock slows.'] },
  { max: 8, still: 6, cam: [-0.48, 0.32, 0.85], note: ['投影抹去 56 条相干通道，留下八个极点。', 'Projection erases 56 coherences and leaves eight poles.'] },
  { max: 10, still: 10, cam: [0.24, 0.57, 0.696], portrait: [0.24, 0.98, 0.62], note: ['近场与远场在喉口重合，沿带走一圈方向翻转。', 'Near and far coincide at the throat. One circuit reverses the transverse direction.'] },
  { max: 4, still: 4, note: ['沿列比较速度、通量、投影和自指不动点。', 'Compare speed, flux, projection and a fixed point down the last column.'] }
];
function controls() {
  const focused = $('actions').contains(document.activeElement) && document.activeElement.id;
  const buttons = [];
  function button(id, label, act, pressed) {
    const b = document.createElement('button');
    b.className = 'chip';
    b.type = 'button';
    b.id = id;
    b.textContent = label;
    if (pressed != null) b.setAttribute('aria-pressed', String(pressed));
    b.title = ({ project: L('保留对角极点', 'Keep diagonal poles'), pole: L('只取槽零', 'Select slot zero'),
      order: L('交换运算次序', 'Reverse the operator order') })[id] || label;
    b.onclick = () => { transition?.cancel(); clock.pause(); act(); controls(); sc.refresh(); paint(); };
    buttons.push(b);
  }
  if (state.card === 0) {
    for (const t of [1, 2, 3]) button('step' + t, 't = ' + t, () => { state.step = t; }, t === state.step);
  }
  if (state.card === 1) {
    [L('真空', 'Vacuum'), L('晕', 'Halo'), L('核心', 'Core')].forEach((label, i) =>
      button('mass' + i, label, () => { state.level = i; seek(4); }, i === state.level));
  }
  if (state.card === 2) {
    button('pulse', L('脉冲', 'Pulse'), () => { seek(0); clock.play(); });
    button('order', state.order ? 'X₀Z₀' : 'Z₀X₀', () => { state.order ^= 1; seek(6); });
    button('project', 'Π', () => measureTo(7));
    button('pole', '|0⟩', () => measureTo(8));
  }
  if (state.card === 3) {
    button('ir', 'IR', () => { state.topic = 0; seek(0); }, state.topic === 0);
    button('uv', 'UV', () => { state.topic = 1; seek(10); }, state.topic === 1);
    button('activate', 'bit 3', () => seek(5));
    button('loop', L('绕行', 'Orbit'), () => { seek(0); clock.play(); });
  }
  $('actions').replaceChildren(...buttons);
  if (focused) buttons.find(b => b.id === focused)?.focus({ preventScroll: true });
  $('extra').hidden = state.card !== 0;
  TRV.hudFit();
}
const paint = kit.painter(() => {
  content();
  const flat = state.card === 4;
  $('matrix').hidden = !flat;
  handle.hidden = flat || TRV.still;
  stage.classList.toggle('still', flat || TRV.still);
  sc.active(!flat);
  if (flat) drawMatrix();
  else {
    sc.begin();
    [drawNested, drawWell, drawChannels, drawLoop][state.card]();
    sc.end();
  }
  strip();
}, [stage, $('trace')]);
let transition;
function measureTo(target) {
  const start = Math.min(target, Math.max(6, state.t));
  transition = kit.tween(520 * (target - start), f => clock.set(mix(start, target, f)));
}
const clock = kit.clock({
  range: $('lam'), play: $('play'), label: $('tau'), step: 1, rate: 1,
  format: (t, max) => ['−k', 't', 'H / Π', 'L', L('列', 'Axis')][state.card] + ' ' +
    (state.card === 4 ? Math.round(t) + 1 : Math.round(t)) + ' / ' + (state.card === 4 ? max + 1 : max),
  onChange(t, c) { if (c.playing) transition?.cancel(); state.t = t; sc.refresh(); paint(); }
});
$('lam').addEventListener('input', () => transition?.cancel());
function seek(t) { transition?.cancel(); clock.pause(); clock.set(t); }
let drag;
handle.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  seek(state.t);
  handle.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, t: state.t, scale: clock.max / (0.6 * stage.clientWidth) };
});
handle.addEventListener('pointermove', e => {
  if (drag && handle.hasPointerCapture(e.pointerId)) seek(drag.t + (e.clientX - drag.x) * drag.scale);
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', e => {
  const next = { Home: 0, End: clock.max, ArrowLeft: state.t - 1, ArrowRight: state.t + 1,
    ArrowUp: state.t + 1, ArrowDown: state.t - 1 }[e.key];
  if (next == null) return;
  e.preventDefault();
  seek(next);
});
const cards = kit.cards($('presets'), {
  presets: Object.fromEntries(ids.map((id, i) => [id, scenes[i]])),
  notes: Object.fromEntries(ids.map((id, i) => [id, scenes[i].note])),
  noteEl: $('presetNote'), tour: $('tour'),
  onPick(id) {
    transition?.cancel();
    clock.pause();
    const card = ids.indexOf(id), scene = scenes[card];
    Object.assign(state, { card, order: 0, topic: 0, row: 0, level: 2, step: 3 });
    const cam = scene.portrait && stage.clientWidth < stage.clientHeight ? scene.portrait : scene.cam;
    if (cam) [sc.cam.yaw, sc.cam.pitch, sc.cam.zoom] = cam;
    clock.setMax(scene.max, true);
    clock.set(scene.still);
    controls();
    paint.now();
  }
});
$('byte').oninput = e => { state.byte = Number(e.target.value); sc.refresh(); paint(); };
$('rew').onclick = () => seek(0);
for (const group of $('evidence').querySelectorAll(':scope > .basis')) {
  $('drawerEvidence').append(group.cloneNode(true));
}
$('infoBtn').addEventListener('click', () => {
  // A preset or control can change before the next animation frame.
  paint.now();
  const notes = [...$('evidence').querySelectorAll(':scope > .lean')].map(box => {
    const copy = box.cloneNode(true);
    copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    return copy;
  });
  $('drawerNotes').replaceChildren(...notes);
});
$('axiomCommit').textContent = $('drawer').querySelector('[data-lean-gid]').href.match(/\/blob\/([0-9a-f]{40})\//)?.[1] || '';
TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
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
$('defect').textContent = hex(defectWord) + ' → ' + hex(defect.micro) + ' ≠ ' + hex(defect.macro, 2);
$('closure').textContent = 'R×(7) = ' + triads[7] + ' · row(7) = ' + hex(rowStencil[2]) + ' · XYZ(7) = ' + hex(dilated, 16);
TRV.onLang(() => { controls(); paint(); });
cards.pick(cards.initial(ids[0]));
window.TRV_THUMB = () => { cards.pick(cards.initial(ids[0])); paint.now(); };
window.NESTED_DEBUG = Object.freeze({
  get state() {
    return structuredClone({ ...state, playing: clock.playing, preset: ids[state.card], k: scale(), stage: pulse(),
      window: rankStep(), measured: measure(pulse(), rankStep()), wave: waves[pulse()], field: wells[state.level],
      selected: trials[state.byte], sign: (state.order ? xz : zx)[1], column: column() });
  },
  get audit() {
    return structuredClone({ portal, diagonal, reach, fronts, trials, hits, evenHits, defect, samples, single: fold(1n), verification,
      triads, rowStencil, dilated,
      waves, energies, residual, zx, xz, fixed, classical, ir, uv, motifs, timeless, next: zoom(timeless),
      feedback, fibers, observerMap: range(4096).map(observer), arc: [-0.39, 0, 0.39].map(v =>
        [0, 1e-5, TAU - 1e-5, TAU].map(u => throat(u, v))) });
  }
});
