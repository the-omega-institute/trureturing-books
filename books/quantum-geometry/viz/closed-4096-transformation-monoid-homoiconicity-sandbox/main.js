'use strict';
const { kit, L, palette: P } = window.TRV;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const words = indices(64);
const lanes = w => [w & 3, (w >> 2) & 3, (w >> 4) & 3];
const field = [[0, 0, 0, 0], [0, 1, 2, 3], [0, 2, 3, 1], [0, 3, 1, 2]];
const f4Mul = (a, b) => field[a][b];
function product(a, x) {
  return f4Mul(a & 3, x & 3) | (f4Mul((a >> 2) & 3, (x >> 2) & 3) << 2) |
    (f4Mul(a >> 4, x >> 4) << 4);
}
const pack = (a, b) => 64 * a + b;
const apply = (h, x) => product(h >> 6, x) ^ (h & 63);
function star(left, right) {
  const a = product(left >> 6, right >> 6);
  const b = product(left >> 6, right & 63) ^ (left & 63);
  return pack(a, b);
}
const composeArrows = (left, right) => (left & 63) === (right >> 6) ? pack(left >> 6, right & 63) : null;
function probe(h) {
  const b = apply(h, 0), unit = apply(h, 21);
  const a = unit ^ b;
  return { b, unit, a, recovered: pack(a, b) };
}
const support = h => lanes(h >> 6).flatMap((q, i) => q ? ['xyz'[i]] : []);
const rank = h => support(h).length;
const identity = pack(21, 0), rotor = pack(42, 42), absorber = pack(0, 42);
const square = star(rotor, rotor);
const powers = [rotor, square, star(rotor, square)];
const orbit = [0, ...powers.map(h => apply(h, 0))];
const fixed = words.filter(x => apply(rotor, x) === x);
const diagonal = words.map(x => pack(x, x)).filter(h => composeArrows(h, h) === h);
const witnesses = [rotor, 1282, 104, absorber];
const images = witnesses.map(h => [...new Set(words.map(x => apply(h, x)))]);
const loopPair = [diagonal[42], diagonal[42]];
const cases = [loopPair, loopPair, [4074, 2709], [2709, 4074]];

// Count the finite claims once. No 4096-by-4096 table is needed to play a frame.
function census() {
  const signatures = new Set(), ranks = [0, 0, 0, 0];
  let recovered = 0, evaluations = 0, leftZeros = 0, identities = 0, absorbed = 0;
  for (let h = 0; h < 4096; h++) {
    const p = probe(h);
    signatures.add(pack(p.b, p.unit));
    if (p.recovered === h) recovered++;
    ranks[rank(h)]++;
    if (star(identity, h) === h && star(h, identity) === h) identities++;
    if (star(absorber, h) === absorber) absorbed++;
    for (const x of words) {
      if (star(h, x) === apply(h, x)) evaluations++;
      if (star(x, h) === x) leftZeros++;
    }
  }
  return { ranks, recovered, ghosts: 4096 - signatures.size, evaluations, leftZeros, identities, absorbed };
}
const counts = census();
const [COMPOSE, PROBE, ATOM, RANK, DUAL] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [COMPOSE]: {
    stop: 'compose', start: 0, still: 3, max: 63, rate: 5, param: ['输入 x', 'Input x'],
    title: ['两步与直达 · H₂ ⋆ H₁', 'Two steps and a shortcut · H₂ ⋆ H₁'],
    caption: ['先走青色，再走品红。白线直达同一点。', 'Follow cyan, then magenta. White goes straight to the same point.'],
    note: ['交换 2730 和 42，终点从 21 变成 42。再试两次 2730。', 'Swap 2730 and 42. The endpoint moves from 21 to 42. Then try 2730 twice.'],
    legend: [['am', '输入', 'Input'], ['cy', '第一步', 'First'], ['mg', '第二步', 'Second'], ['ik', '直达', 'Direct']],
    plot: ['两条路径的输出', 'Outputs by input x'],
  },
  [PROBE]: {
    stop: 'probe', start: 0, still: 2730, max: 4095, rate: 300, param: ['待测编码 H', 'Code H'],
    title: ['只探测 0 和 21', 'Probe only 0 and 21'],
    caption: ['0 给出 b。两个输出异或得到 a。', 'Zero gives b. XOR the two outputs to get a.'],
    note: ['试试 1344。它让两个探针都停在原地，保留全部 64 个状态。', 'Try 1344. It leaves both probes in place and preserves all 64 states.'],
    legend: [['cy', '从 0 出发', 'From 0'], ['mg', '从 21 出发', 'From 21'], ['am', '平移 b', 'Shift b']],
    plot: ['乘子与平移', 'Multiplier and shift'],
  },
  [ATOM]: {
    stop: 'atom', start: 0, still: 42, max: 63, rate: 5, param: ['数据原子 x', 'Data atom x'],
    title: ['同一个乘号 · H ⋆ x', 'One product · H ⋆ x'],
    caption: ['右侧的 x 被变换。移到左侧，x 只返回自己。', 'On the right x is transformed. On the left it returns itself.'],
    note: ['选中 42。青色路径给出求值，品红自环给出反向乘积。', 'Select 42. The cyan path evaluates it. The magenta loop gives the reverse product.'],
    legend: [['am', '原子 x', 'Atom x'], ['cy', 'H ⋆ x', 'H ⋆ x'], ['mg', 'x ⋆ H', 'x ⋆ H']],
    plot: ['左右交换后的输出', 'Outputs in both orders'],
  },
  [RANK]: {
    stop: 'rank', start: 0, still: 1, max: 3, rate: 0.65, param: ['层级', 'Tier'],
    title: ['像集金字塔 · 64 → 16 → 4 → 1', 'Image pyramid · 64 → 16 → 4 → 1'],
    caption: ['每失去一条轴，像集缩至四分之一。', 'Each lost axis cuts the image to a quarter.'],
    note: ['从下往上读。每层单独作用于同一个立方体。', 'Read upward. Each map acts separately on the same cube.'],
    legend: [['cy', '像集', 'Image'], ['mg', '选中层', 'Active tier'], ['am', '0 的像', 'Image of 0']],
    plot: ['每层编码数', 'Codes per rank'],
  },
  [DUAL]: {
    stop: 'dual', start: 0, still: 2, max: 3, rate: 0.62, param: ['见证', 'Witness'],
    title: ['全局 ⋆ 与局部 ∘', 'Global ⋆ and local ∘'],
    caption: ['左侧三步回原点，右侧只有端点匹配才能相接。', 'Three steps on the left. Arrows on the right need matching ends.'],
    note: ['2730 是三阶旋子，也是 42 的自环。反转箭头顺序，观察断口。', '2730 rotates in three steps and loops at 42. Reverse the arrows to see the gap.'],
    legend: [['cy', '全局 ⋆', 'Global ⋆'], ['mg', '局部 ∘', 'Local ∘'], ['am', '起点', 'Source']],
    plot: ['箭头的接点', 'Arrow junction'],
  },
};
let card = COMPOSE, n = 3, h2 = rotor, h1 = absorber;
const pair = h => '(' + (h >> 6) + ', ' + (h & 63) + ')';
const arrow = h => '(' + (h >> 6) + ' ← ' + (h & 63) + ')';
const path = list => list.join(' → ');
const digits = x => x.toString(2).padStart(6, '0');
const number = x => x.toLocaleString('en-US');
const value = i => card === RANK ? 'R' + rank(witnesses[i]) : card === DUAL ? i + 1 : i;
const param = () => L(...presets[card].param);
function readouts(result, rows, insight, plot) {
  $('result').textContent = result;
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + data + '</dd></div>').join('');
  $('insight').textContent = insight;
  $('plotValue').textContent = plot;
}
function describe() {
  if (card === COMPOSE) {
    const h3 = star(h2, h1), mid = apply(h1, n), end = apply(h2, mid);
    const matches = words.filter(x => apply(h2, apply(h1, x)) === apply(h3, x)).length;
    const cascade = path([n, mid, end]), formula = h2 + ' ⋆ ' + h1 + ' = ' + h3;
    readouts(formula + ' ' + cascade + ' ' + matches + '/64', [
      [L('复合编码', 'Product code'), formula],
      ['H₂ · ' + L('左侧操作', 'Left operation'), h2 + ' = ' + pair(h2)],
      ['H₁ · ' + L('右侧输入', 'Right operand'), h1 + ' = ' + pair(h1)],
      ['H₃ = (a₃, b₃)', pair(h3)],
      [L('两步 / 直达', 'Cascade / direct'), cascade + ' / ' + path([n, apply(h3, n)])],
      [L('交换后', 'After swap'), h1 + ' ⋆ ' + h2 + ' = ' + star(h1, h2)]],
    L('拖动圆环改变输入。改动左右编码可比较任意一对操作。', 'Drag the ring to change the input. Edit either code to test any pair.'), matches + ' / 64');
  } else if (card === PROBE) {
    const { b, unit, a, recovered } = probe(n);
    readouts('0 → ' + b + ' 21 → ' + unit + ' H = ' + recovered, [
      [L('还原编码', 'Recovered code'), recovered + ' = ' + pair(recovered)],
      ['b = T_H(0)', b], ['T_H(21) · 21 = (1,1,1)₄', unit],
      ['a = T_H(21) ⊕ T_H(0)', unit + ' ⊕ ' + b + ' = ' + a],
      [L('还原 / 碰撞', 'Recovered / collisions'), counts.recovered + ' / 4096 · ' + counts.ghosts],
      [L('双侧单位元', 'Two-sided identity'), identity + ' = ' + pair(identity) + ' · ' + counts.identities + ' / 4096']],
    L('任一探针只能给出 64 种输出。两次探测恰好能区分 4096 个编码。', 'One probe has just 64 possible outputs. The pair distinguishes all 4096 codes.'), 'a = ' + a + ' · b = ' + b);
  } else if (card === ATOM) {
    const evaluated = star(h2, n), reverse = star(n, h2);
    readouts(h2 + ' ⋆ ' + n + ' = ' + evaluated + ' ' + n + ' ⋆ ' + h2 + ' = ' + reverse, [
      [L('求值即复合', 'Evaluation = composition'), number(counts.evaluations) + ' / 262,144'],
      ['x = (0, x)', pair(n)], ['H ⋆ x = (0, T_H(x))', pair(evaluated) + ' = ' + apply(h2, n)],
      ['x ⋆ H', reverse], ['x ⋆ x', star(n, n)],
      [L('左零律 · x ⋆ Y = x', 'Left zero · x ⋆ Y = x'), number(counts.leftZeros) + ' / 262,144']],
    L('结果的高六位仍为零，可以直接当下一个操作的输入。', 'The high six bits stay zero. Feed the result straight into the next operation.'), 'T_H(' + n + ') = ' + apply(h2, n));
  } else if (card === RANK) {
    const h = witnesses[n], size = images[n].length, r = rank(h), composed = star(h, h1);
    const axesOf = code => support(code).join('') || '∅';
    readouts('R' + r + ' ' + h + ' = ' + pair(h) + ' 64 → ' + size + ' × ' + counts.ranks[r], [
      [L('像集大小', 'Image size'), '64 → ' + size],
      ['H₂ · ' +
        [L('双射', 'Bijection'), L('面投影', 'Planar projector'), L('轴投影', 'Axial projector'), L('常值元', 'Constant')][n], h + ' = ' + pair(h)],
      ['H₂ ⋆ H₂', star(h, h)], ['H₂ ⋆ H₁', h + ' ⋆ ' + h1 + ' = ' + composed],
      [L('支撑交集', 'Support intersection'), axesOf(h) + ' ∩ ' + axesOf(h1) + ' = ' + axesOf(composed)],
      ['r(H₂ ⋆ H₁) ≤ min(r₂, r₁)', rank(composed) + ' ≤ min(' + r + ', ' + rank(h1) + ')'],
      ['R3 / R2 / R1 / R0', counts.ranks.slice().reverse().join(' / ')]],
    L('把 1282 和 104 复合。二者保留的轴不相交，只剩一点。', 'Compose 1282 and 104. Their surviving axes are disjoint, leaving one point.'), '(3 + 1)³ × 64 = 4096');
  } else {
    const [a, b] = cases[n], c = composeArrows(a, b);
    const local = a + ' ∘ ' + b + ' ' + (c === null ? L('阻断', 'blocked') : '= ' + c);
    const global = n === 1 ? '42 ⋆ ' + h2 + ' = ' + star(absorber, h2) : path(powers);
    $('caption').textContent = n === 1
      ? L('左侧的 42 吸收所有输入。右侧的 2730 是 42 的自环。', '42 absorbs every input on the left. On the right 2730 loops at 42.')
      : L(...presets[DUAL].caption);
    readouts(global + ' ' + local, [
      [L('局部复合', 'Local composition'), local],
      [arrow(a) + ' ∘ ' + arrow(b), c === null ? (a & 63) + ' ≠ ' + (b >> 6) : arrow(c)],
      [L('对角自环', 'Diagonal loops'), diagonal.length + ' · 65 × 42 = ' + diagonal[42]],
      [L('旋子 · 阶', 'Rotor · order') + ' ' + (powers.indexOf(identity) + 1), path(powers)],
      [L('轨道 / 不动点', 'Orbit / fixed point'), path(orbit) + ' / ' + path([fixed[0], apply(rotor, fixed[0])])],
      ['42 ⋆ H = 42', counts.absorbed + ' / 4096']],
    L('全局乘积总有定义。局部复合要求右侧终点等于左侧起点。', 'Every global product exists. A local product requires the right target to equal the left source.'), (b >> 6) + (c === null ? ' ≠ ' : ' = ') + (a & 63));
  }
}

// Fit in the space between the HUD bands. Pan only when zoom would push
// the draggable selection under a caption or outside the viewport.
const { add, scale } = kit.v3;
const corners = indices(8).map(i => [1, 2, 4].map(bit => i & bit ? 1 : -1));
const faces = [[0, 4, 6, 2], [1, 3, 7, 5], [0, 1, 5, 4], [2, 6, 7, 3], [0, 2, 3, 1], [4, 5, 7, 6]];
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
// Measure the free band between the title and the legend once per paint.
// fit() and the labels share it, so no label reads the layout again.
let band = { top: 0, bottom: 0 };
function measure() {
  const above = $('caption').parentElement, below = $('legend').parentElement;
  band = TRV.thumbMode ? { top: 0, bottom: sc.H } :
    { top: Math.max(above.offsetTop + above.offsetHeight, stops.offsetTop + stops.offsetHeight), bottom: below.offsetTop };
  stage.style.setProperty('--above', band.top + 'px');
  stage.style.setProperty('--below', sc.H - band.bottom + 'px');
}
function fit(points, margin, anchor) {
  const { top, bottom } = band;
  const xy = points.map(sc.p);
  const radius = (i, c) => Math.max(...xy.map(p => Math.abs(p[i] - c)));
  const k = sc.cam.zoom * Math.min((sc.W / 2 - margin) / radius(0, sc.cx),
    ((bottom - top) / 2 - margin) / radius(1, sc.cy));
  // Pan the whole scene only when the projected handle would reach the HUD.
  const pad = handle.offsetWidth / 2 + 5;
  const [x, y] = sc.p(scale(anchor, k));
  const center = (top + bottom) / 2 - sc.cy;
  const dx = kit.clamp(x, pad, sc.W - pad) - x;
  const dy = kit.clamp(y + center, top + pad, bottom - pad) - y;
  const offset = axes.map(v => {
    const [px, py] = sc.p(v);
    return ((px - sc.cx) * dx + (py - sc.cy) * dy) / sc.unit ** 2;
  });
  return v => add(offset, scale(v, k));
}
function blocks(cells, at) {
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [p, r, color] of cells) {
    const base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(add(p, scale(c, r))));
    for (const f of faces) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  if (cells.length) sc.poly('cells', mesh, { colors, edges: false });
}

const lattice = words.map(x => lanes(x).map(q => q - 1.5));
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
const blend = kit.v3.lerp;
const tau = 2 * Math.PI;
// Signed radius puts the loop above or below its base state.
const circle = (base, r) => indices(49).map(i =>
  add(base, [r * Math.sin(i * tau / 48), 0, r * (1 - Math.cos(i * tau / 48))]));
function route(key, points, color, width) {
  sc.tube(key, points, { color, width, glow: 0.18 });
  const mid = Math.floor(points.length * 0.53);
  sc.arrow(points[mid - 4], points[mid + 4], { color, width: width * 0.94, headSize: width * 3.6 });
}

// Labels stay in the two outer margins and inside the measured band. Level 0
// is the top, 1 the bottom. The leader points to a projected state even if
// another lattice cell passes in front of it during orbit.
function label(key, point, text, side, level, color, cls) {
  if (TRV.thumbMode || sc.W < 540 || sc.cam.zoom > 1.05) return;
  // A pill is about 23 px tall. Labels on one side sit at levels at least
  // 2/3 apart, so a 39 px span keeps them at least 26 px apart; cards with
  // two labels on one side hide them in a shorter band.
  const padY = 20, span = band.bottom - band.top - 2 * padY;
  if (span < 0 || (span < 39 && (card === RANK || card === COMPOSE || card === DUAL))) return;
  const x = side < 0 ? 66 : sc.W - 66;
  const y = band.top + padY + level * span;
  const [u, v] = sc.p(point);
  const end = axes.map(axis => {
    const [a, b] = sc.p(axis);
    return ((a - sc.cx) * (x - side * 46 - u) + (b - sc.cy) * (y - v)) / sc.unit ** 2;
  });
  sc.line([front(point, 3), front(add(point, end), 3)], { color, width: 1.1, alpha: 0.72 });
  sc.tag(key, [x, y], text, 'num backed ' + cls, { screen: true });
}
function cube() {
  const paths = [], nodes = new Map();
  const probeMode = card === PROBE;
  const anchor = probeMode ? probe(n).b : n;
  function arc(from, to, lift, color, width) {
    const a = lattice[from], b = lattice[to];
    const points = from === to ? circle(a, lift * 0.47) :
      indices(41).map(i => {
        const t = i / 40, bend = 4 * t * (1 - t);
        return add(blend(a, b, t), [lift * bend, -0.55 * bend, 0.35 * bend]);
      });
    paths.push({ points, color, width });
    if (color !== P.sigma) nodes.set(to, color);
  }
  if (card === COMPOSE) {
    const mid = apply(h1, n);
    arc(n, mid, 0.95, P.cyan, 7);
    arc(mid, apply(h2, mid), -0.68, P.magenta, 7);
    arc(n, apply(star(h2, h1), n), -0.95, P.sigma, 3);
  } else if (probeMode) {
    const p = probe(n);
    arc(0, p.b, -0.94, P.cyan, 7);
    arc(21, p.unit, 0.96, P.magenta, 7);
  } else {
    arc(n, star(h2, n), 1.1, P.cyan, 7);
    arc(n, star(n, h2), -1.15, P.magenta, 6);
  }
  const bounds = corners.map(c => scale(c, 1.69)).concat(paths.flatMap(a => a.points));
  const at = fit(bounds, 16, lattice[anchor]);
  const point = x => at(lattice[x]);
  for (const step of [1, 4, 16]) {
    for (const w of words) if ((w & (3 * step)) === 0) {
      sc.line([point(w), point(w + 3 * step)], { color: P.violet, alpha: 0.57, width: 1.4 });
    }
  }
  // Draw the 64 polyhedra as one mesh. Shade by the z digit.
  const layers = [0.55, 0.7, 0.85, 1].map(light =>
    'rgb(' + TRV.rgb.violet.map(c => Math.round(255 * c * light)).join(',') + ')');
  blocks(lattice.map((p, w) => [p, nodes.has(w) ? 0.21 : 0.19,
    nodes.get(w) || (probeMode && (w === 0 || w === 21) ? P.sigma : layers[w >> 4])]), at);
  // Lift each route along the sightline so the inner states remain readable.
  const lift = scale(sc.facing(), 2.2);
  paths.forEach(({ points, color, width }, i) =>
    route('path' + i, points.map(p => add(at(p), lift)), color, width));
  for (const [w, color] of nodes) {
    if (w !== anchor) sc.ring(front(point(w), 2.5), { key: 'output-' + w, color, r: 14 });
  }
  if (card === COMPOSE) {
    const mid = apply(h1, n);
    label('input', point(n), 'x = ' + n, -1, 0.9, P.sigma, '');
    label('first', point(mid), 'H₁ → ' + mid, 1, 0.12, P.cyan, 'c-cy');
    label('second', point(apply(h2, mid)), 'H₂ → ' + apply(h2, mid), -1, 0.15, P.magenta, 'c-mg');
  } else if (probeMode) {
    label('zero', point(0), '0 → ' + probe(n).b, -1, 0.85, P.cyan, 'c-cy');
    label('unit', point(21), '21 → ' + probe(n).unit, 1, 0.15, P.magenta, 'c-mg');
  } else {
    label('atom', point(n), 'x ⋆ H = ' + n, 1, 0.15, P.magenta, 'c-mg');
    label('eval', point(star(h2, n)), 'H ⋆ x = ' + star(h2, n), -1, 0.85, P.cyan, 'c-cy');
  }
  return point(anchor);
}

// Separate the four images vertically, preserving the three lane directions.
// Center each image on its own support, including translated planes and lines.
function pyramid() {
  const layers = images.map((image, i) => {
    const center = scale(image.reduce((s, x) => add(s, lattice[x]), [0, 0, 0]), 1 / image.length);
    return image.map(x => add([0, 0, [-3.15, 1.02, 3.5, 4.95][i]],
      scale(add(lattice[x], scale(center, -1)), [0.94, 0.82, 0.7, 1][i])));
  });
  const anchor = layers[n][0];
  const at = fit(layers.flat(), 25, anchor);
  const cells = [];
  layers.forEach((layer, i) => {
    const color = i === n ? P.magenta : P.cyan;
    const radius = [0.27, 0.255, 0.24, 0.34][i];
    for (const p of layer) cells.push([p, radius, color]);
    for (const [j, x] of images[i].entries()) {
      for (const step of [1, 4, 16]) {
        const next = images[i].indexOf(x + step);
        if ((x & (3 * step)) !== 3 * step && next >= 0) {
          sc.line([at(layer[j]), at(layer[next])], { color: P.violet, alpha: 0.66, width: 1.6 });
        }
      }
    }
    // The lowest tier reads at the bottom, the single point at the top.
    label('tier' + i, at(layer[0]), 'R' + rank(witnesses[i]) + ' · ' + layer.length, i % 2 ? 1 : -1,
      1 - i / 3, color, i === n ? 'c-mg' : 'c-cy');
  });
  blocks(cells, at);
  // Keep the singleton tier visible around the amber handle on small screens.
  if (images[n].length === 1) sc.ring(front(at(anchor), 3), { color: P.magenta, r: 18 });
  return at(anchor);
}

function dual() {
  const [a, b] = cases[n], composed = composeArrows(a, b);
  const hub = [-1.92, 0, -0.15], r = 1.35;
  const rotorAt = t => add(hub, [r * Math.cos(t), 0.46 * Math.sin(t), r * Math.sin(t)]);
  const start = -5 * Math.PI / 6;
  const global = orbit.slice(0, 3).map((x, i) => rotorAt(start + i * tau / 3));
  const pole = add(hub, [0, 0.9, 0]);
  const loop = a === b, gap = composed === null;
  const chain = loop ? [[1.94, 0, -1.18]] :
    [[0.65, 0, -1.2], [1.87, 0, 0.95], [3.12, 0, -1.2]];
  const anchor = chain[0];
  const at = fit(corners.map(p => [3.48 * p[0], 0.7 * p[1], 1.65 * p[2]]), 24, anchor);
  const cells = global.map(p => [p, 0.27, P.cyan]);
  cells.push([pole, 0.21, P.sigma]);
  if (n === 1) sc.arrow(at(pole), at(blend(pole, global[1], 0.75)), { color: P.cyan, width: 4, headSize: 14 });
  for (let i = 0; i < 3; i++) {
    const turn = indices(33).map(j => rotorAt(start + tau * (i + j / 32) / 3));
    if (n === 1) {
      if (orbit[i] !== absorber) {
        sc.line([at(global[i]), at(global[1])], { color: P.cyan, width: 5 });
        sc.arrow(at(global[i]), at(blend(global[i], global[1], 0.7)), { color: P.cyan, width: 5, headSize: 22 });
      }
      sc.line(turn.map(at), { color: P.violet, width: 2 });
    } else route('turn' + i, turn.map(at), P.cyan, 7);
  }
  if (loop) {
    const points = circle(anchor, 1.18).map(at);
    route('loop', points, P.magenta, 7);
    cells.push([anchor, 0.27, P.magenta]);
  } else {
    const [p, q, s] = chain;
    const end = gap ? blend(p, q, 0.72) : q;
    const begin = gap ? blend(s, q, 0.72) : q;
    cells.push([p, 0.23, P.magenta], [s, 0.23, P.magenta], [end, 0.21, P.magenta]);
    if (gap) cells.push([begin, 0.21, P.magenta]);
    for (const [u, v] of [[p, end], [begin, s]]) {
      sc.line([at(u), at(v)], { color: P.magenta, width: 6 });
      sc.arrow(at(u), at(blend(u, v, 0.68)), { color: P.magenta, width: 6, headSize: 22 });
    }
    if (!gap) sc.arrow(at(p), at(blend(p, s, 0.89)), { color: P.sigma, width: 3, headSize: 14 });
  }
  blocks(cells, at);
  label('orbit', at(global[2]), n === 1 ? '42 ⋆ H' : '0 → 42 → 21', -1, 0.05, P.cyan, 'c-cy');
  label('fixed', at(pole), '63 → ' + apply(n === 1 ? absorber : rotor, 63), -1, 0.95, P.sigma, '');
  label('junction', at(loop ? [1.94, 0, 1.18] : chain[1]), (b >> 6) + (gap ? ' ≠ ' : ' = ') + (a & 63), 1, 0.05, P.magenta, 'c-mg');
  return at(anchor);
}

function trend() {
  if (!$('trend').clientWidth) return;
  if (card === PROBE || card === DUAL) {
    const { a, b } = probe(n);
    const rows = card === PROBE ? [a, b] : [cases[n][1] >> 6, cases[n][0] & 63];
    const g = kit.plot($('trend'), { x: [0, 6], y: [0, 2], pad: [12, 12, 6, 6] });
    rows.forEach((x, row) => {
      [...digits(x)].forEach((bit, i) => {
        const y = 1.5 - row;
        g.line([[i + 0.1, y], [i + 0.9, y]], row ? P.magenta : P.cyan, { width: 16, alpha: +bit ? 0.48 : 0.12 });
        g.text(i + 0.5, y, bit, P.sigma, { align: 'center' });
      });
    });
  } else if (card === RANK) {
    const g = kit.plot($('trend'), { x: [0, 4], y: [0, 1800], pad: [12, 12, 9, 7] });
    counts.ranks.slice().reverse().forEach((count, i) => {
      const x = i + 0.5;
      g.rect(i + 0.08, 0, i + 0.92, count, i === n ? P.magenta : P.cyan, { alpha: 0.36 });
      g.text(x, 900, 'R' + (3 - i) + ' · ' + count, P.sigma, { align: 'center' });
    });
  } else {
    const g = kit.plot($('trend'), { x: [0, 63], y: [0, 63], pad: [16, 16, 10, 10] });
    const h = card === COMPOSE ? star(h2, h1) : h2;
    const out = words.map(x => apply(h, x));
    const compare = words.map(x => card === COMPOSE ? apply(h2, apply(h1, x)) : star(x, h2));
    g.line(compare.map((y, x) => [x, y]), P.magenta, { width: 3, alpha: 0.8 });
    g.line(out.map((y, x) => [x, y]), card === COMPOSE ? P.sigma : P.cyan, { width: 1.6 });
    g.vline(n, P.ink, { alpha: 0.65 });
    g.dot(n, out[n], P.void, 8);
    g.dot(n, out[n], P.amber, 5);
  }
}
function update() {
  for (const b of stops.querySelectorAll('[data-compare]:not([hidden]) button:not(#swap)')) {
    b.setAttribute('aria-pressed', b.dataset.pair ? b.dataset.pair === [h2, h1].join(',') : +b.dataset.tick === n);
  }
  $('tick').value = $('slider').value = n;
  $('tick').setAttribute('aria-valuetext', value(n));
  $('slider').setAttribute('aria-valuetext', value(n));
  $('selected').textContent = value(n);
  handle.setAttribute('aria-valuemax', presets[card].max);
  handle.setAttribute('aria-valuenow', n);
  handle.setAttribute('aria-valuetext', value(n));
  handle.title = param() + ' · ' + value(n);
  $('leftControl').hidden = card !== COMPOSE && card !== ATOM && !(card === DUAL && n === 1);
  $('rightControl').hidden = card !== COMPOSE && card !== RANK;
  $('h2').value = $('leftRange').value = h2;
  $('h1').value = $('rightRange').value = h1;
  describe();
  paint();
}

const paint = kit.painter(() => {
  trend();
  TRV.hudFit();
  sc.begin();
  measure();
  const anchor = card === RANK ? pyramid() : card === DUAL ? dual() : cube();
  // Keep the marker on the anchor's sightline, in front of the solids.
  // The dark rim separates amber and cyan at antialiased edges.
  const [x, y, depth] = sc.p(anchor);
  const marker = add(anchor, scale(sc.facing(), 4 - depth));
  sc.ring(marker, { color: P.void, r: 13 });
  sc.bead(marker, { key: 'active', color: P.amber, r: 10, glow: 0.1 });
  handle.style.left = x + 'px';
  handle.style.top = y + 'px';
  sc.end();
}, [stage, stops, $('trend'), $('caption').parentElement, $('legend').parentElement]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
// kit.solid inserts its WebGL canvas as a child of the stage and removes it
// when the context rests. Name the canvas that shows and hide the other.
function nameCanvas() {
  for (const c of stage.querySelectorAll(':scope > canvas')) {
    if (c.style.visibility === 'hidden') {
      c.setAttribute('aria-hidden', 'true');
    } else {
      c.removeAttribute('aria-hidden');
      c.setAttribute('role', 'img');
      c.setAttribute('aria-labelledby', 'title caption');
    }
  }
}
new MutationObserver(nameCanvas).observe(stage, { childList: true });
nameCanvas();
const clock = kit.clock({
  play: $('play'), label: $('tau'), max: 63,
  step: 1,
  format: (t, max) => value(Math.floor(t)) + ' <small>/ ' + value(max) + '</small>',
  onChange(t, c) {
    const integer = Math.floor(t);
    if (!c.playing && t !== integer) c.set(integer, true);
    if (integer === n) return;
    n = integer;
    update();
  },
});
function seek(i) {
  clock.pause();
  clock.set(i);
}
// The keyboard and transport step from the visible tick, even during playback.
clock.stepBy = delta => seek(n + delta);
function iconTitles() {
  for (const button of document.querySelectorAll('.tbtn')) button.title = button.getAttribute('aria-label');
}
document.addEventListener('DOMContentLoaded', iconTitles);
TRV.onLang(iconTitles);
function localize() {
  const p = presets[card];
  $('title').textContent = L(...p.title);
  $('caption').textContent = L(...p.caption);
  $('parameter').textContent = param();
  $('plotTitle').textContent = L(...p.plot);
  $('legend').innerHTML = p.legend.map(([c, zh, en]) =>
    '<span><i class="sw box ' + c + '"></i>' + L(zh, en) + '</span>').join('');
  $('leftLabel').textContent = card === COMPOSE ? L('左操作 H₂', 'Left code H₂') : L('操作 H', 'Operation H');
  $('rightLabel').textContent = L('右操作 H₁', 'Right code H₁');
  // One language only: a hidden description is read with all its text.
  $('controlsHelp').textContent = L('拖动圆环调节选值。拖动画布或按 A D W S 旋转，+/− 缩放，R 复位。',
    'Drag the ring to adjust the value. Drag the canvas or use A D W S to orbit, +/− to zoom and R to reset.');
  $('counts').textContent = L('双探针还原 ', 'Two-probe recovery ') + counts.recovered + '/4096 · ' +
    counts.ghosts + L(' 次碰撞。求值与复合相同 ', ' collisions. Evaluation matches composition for ') +
    number(counts.evaluations) + '/262,144' + L(' 对。各秩编码数 ', ' pairs. Rank counts ') +
    'R3 → R0 · ' + counts.ranks.slice().reverse().join(' + ') + ' = 4096';
  update();
}
function reset() {
  const view = card === DUAL ? [-0.18, 0.36] : card === RANK ? [-0.74, 0.27] : [-0.56, 0.41];
  sc.view([...view, 1], 0);
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(Object.entries(presets).map(([key, p]) => [key, p.note])),
  onPick(id) {
    clock.pause();
    card = id;
    const p = presets[id];
    for (const group of stops.children) group.hidden = p.stop !== group.dataset.compare;
    h2 = rotor;
    h1 = card === RANK ? 104 : absorber;
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    n = play ? p.start : p.still;
    clock.rate = p.rate;
    clock.setMax(p.max, true);
    clock.set(n, true);
    $('slider').max = $('tick').max = p.max;
    reset();
    localize();
    if (play) {
      if (opening) kit.autoplay(clock, stage);
      else clock.play();
    }
    opening = false;
  },
});
stops.onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  clock.pause();
  if (button.id === 'swap') [h2, h1] = [h1, h2];
  else if (button.dataset.pair) [h2, h1] = button.dataset.pair.split(',').map(Number);
  else {
    n = +button.dataset.tick;
    clock.set(n, true);
  }
  update();
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = reset;
$('tick').oninput = $('slider').oninput = e => seek(+e.target.value);
for (const id of ['h2', 'h1', 'leftRange', 'rightRange']) {
  const input = $(id);
  input.oninput = () => {
    clock.pause();
    if (!input.value || !input.validity.valid) return;
    if (id === 'h2' || id === 'leftRange') h2 = +input.value;
    else h1 = +input.value;
    update();
  };
  input.onblur = update;
}

let drag;
handle.addEventListener('pointerdown', e => {
  if (e.button !== 0 || drag) return;
  e.stopPropagation();
  clock.pause();
  handle.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, start: n };
});
handle.addEventListener('pointermove', e => {
  if (e.pointerId !== drag?.id) return;
  const dx = e.clientX - drag.x, dy = drag.y - e.clientY;
  if (!drag.axis) {
    if (Math.hypot(dx, dy) < 3) return;
    drag.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
  }
  const dist = drag.axis === 'x' ? dx : dy;
  seek(drag.start + Math.round(dist * clock.max / 168));
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', e => {
  const to = { ArrowLeft: n - 1, ArrowDown: n - 1, ArrowRight: n + 1, ArrowUp: n + 1, Home: 0, End: clock.max }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  e.stopPropagation();
  seek(to);
});
stage.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const { yaw, pitch, zoom } = sc.cam;
  const key = e.key.toLowerCase();
  const turn = { a: [0.15, 0], d: [-0.15, 0], w: [0, 0.15], s: [0, -0.15] }[key];
  if (turn) sc.view([yaw + turn[0], kit.clamp(pitch + turn[1], -1.5, 1.5), zoom], 0);
  else if (['+', '=', '-'].includes(key)) sc.view([yaw, pitch, kit.clamp(zoom * (key === '-' ? 1 / 1.12 : 1.12), 0.6, 2.6)], 0);
  else if (key === 'r') reset();
  else return;
  e.preventDefault();
});

const drawer = $('drawer');
const info = $('infoBtn');
info.addEventListener('click', () => clock.pause());
TRV.drawer({ drawer, open: info, close: $('close') });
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
function copyEvidence() {
  const copy = drawer.querySelector('.drawer-evidence');
  copy.replaceChildren(...Array.from($('evidence').querySelectorAll('.lean'), box => box.cloneNode(true)));
  for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id');
}
TRV.onLang(localize);
TRV.onLang(copyEvidence);
cards.pick(cards.initial(COMPOSE));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.CLOSED_4096_DEBUG = Object.freeze({
  get state() { return { card, n, h1, h2, t: clock.t, playing: clock.playing }; },
  get audit() { return structuredClone({ counts, powers, orbit, fixed, images, diagonal }); },
  apply, star, probe, composeArrows, rank,
});
