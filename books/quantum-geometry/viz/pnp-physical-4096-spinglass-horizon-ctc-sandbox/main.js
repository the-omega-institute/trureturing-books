'use strict';
const { kit, L, palette: P } = window.TRV;
const { sigma, ink, cyan, magenta, amber } = P;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const words = indices(64), bits = indices(6);
const ground = 42, trap = 21, wall = 18, capacity = 4096;
const weight = w => bits.reduce((s, i) => s + ((w >> i) & 1), 0);

// A Chair7 clause reads three bits and forbids one of their eight values.
// It is violated exactly when w & mask equals bad, on 8 of the 64 states.
const triple = i => [i, (i + 1) % 6, (i + 2) % 6];
const spread = (pattern, places) => places.reduce((w, place, j) => w | (((pattern >> j) & 1) << place), 0);
function clause(places, bad) {
  return { mask: spread(7, places), bad };
}
// 24 = 6 × 4. If bit i is wrong, one of its four clauses is violated,
// whichever values its two neighbors take.
const crystal = bits.flatMap(i => indices(4).map(p => clause(triple(i),
  ((ground ^ (1 << i)) & (1 << i)) | spread(2 * p, triple(i)))));
// 37 = 6 × 6 + 1. Each ring window must match all of 42 or all of 21, so its
// six mixed patterns are forbidden. The last clause forbids b₀ = b₂ = b₄ = 1,
// which lifts 21 one unit above 42.
const glass = bits.flatMap(i => indices(6).map(p => clause(triple(i),
  (ground & spread(7, triple(i))) ^ spread(p + 1, triple(i)))));
glass.push(clause([0, 2, 4], trap));
const energy = clauses => words.map(w => clauses.filter(c => (w & c.mask) === c.bad).length);
const energies = { crystal: energy(crystal), glass: energy(glass) };
const peak = Math.max(...energies.crystal, ...energies.glass);

// One tick flips the bit that lowers the energy most, the lowest bit on a tie.
// A state stops when no flip strictly lowers the energy.
function cool(e, w) {
  return bits.reduce((best, i) => e[w ^ (1 << i)] < e[best] ? w ^ (1 << i) : best, w);
}
function quench(e, start) {
  const path = [start];
  for (let t = 0; t < 6; t++) path.push(cool(e, path[t]));
  return path;
}
const paths = {
  crystal: words.map(w => quench(energies.crystal, w)),
  glass: words.map(w => quench(energies.glass, w)),
};
const ends = kind => words.reduce((c, w) => {
  const end = paths[kind][w][6];
  c[end] = (c[end] || 0) + 1;
  return c;
}, {});
const basins = { crystal: ends('crystal'), glass: ends('glass') };

// Integer loads and proper-time rates for depths 1 to 4.
const depths = indices(4).map(i => {
  const branches = 64 ** (i + 1);
  return { K: i + 1, folded: 64, brute: branches,
    foldedRate: Math.floor(capacity / 64), bruteRate: Math.floor(capacity / branches) };
});

const oracle = w => w === ground ? ground : (w + 1) % 64;
const preimages = words.map(y => words.filter(w => oracle(w) === y).length);
const exchange = (w, rad) => [rad ^ ground, w ^ ground];
const pack = (w, rad) => 64 * w + rad;
const worldline = t => [t % 64, t % 64];

const [LAND, HORIZON, CTC, HELIX, GUARD] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [LAND]: {
    stop: 'land', still: 6, max: 6, rate: 1.1, view: [-0.42, 0.56],
    param: ['冷却步 t', 'Cooling step t'], plot: ['能量随冷却步变化', 'Energy by cooling step'],
    title: ['两片能量地形 · 64 态', 'Two energy landscapes · 64 states'],
    caption: ['柱高是能量。每片从左到右按到 42 的距离排列。', 'Column height is energy. Distance from 42 grows from left to right.'],
    note: ['从 21 开始冷却。青色地形滑到 42，品红地形停在原地。', 'Cool from 21. The cyan landscape slides to 42 and the magenta one stays put.'],
    legend: [['cy', '24 条子句 · 晶体', '24 clauses · crystal'], ['mg', '37 条子句 · 玻璃', '37 clauses · glass'], ['am', '当前态', 'Current state']],
    draw: landscapeScene,
  },
  [HORIZON]: {
    stop: 'horizon', still: 3, max: 3, rate: 0.7, view: [-0.3, 0.42],
    param: ['深度 K', 'Depth K'], plot: ['固有时率 Δτ', 'Proper-time rate Δτ'],
    title: ['折叠链与 64ᴷ 路分支', 'Folded chain and 64ᴷ branches'],
    caption: ['井越深，负载越大。飞轮上的青弧是剩下的固有时率。', 'Deeper wells carry larger loads. The cyan arc shows the remaining rate.'],
    note: ['把 K 从 1 推到 4。从 3 起品红井穿过视界，飞轮停转。', 'Raise K from 1 to 4. From 3 on the magenta well passes the horizon and its flywheel stops.'],
    legend: [['cy', '折叠链 · 固有时', 'Folded chain · proper time'], ['mg', '分支 · 视界', 'Branches · horizon'], ['am', '当前深度', 'Current depth']],
    draw: horizonScene,
  },
  [CTC]: {
    stop: 'ctc', still: 41, max: 63, rate: 14, view: [-0.42, 0.24],
    param: ['系统态 w', 'System state w'], plot: ['辐射光子数 wt(w ⊕ 42)', 'Photons wt(w ⊕ 42)'],
    title: ['预言机撞车 · 辐射浴记账', 'Oracle collision · bath record'],
    caption: ['左环齿长是原像数。右板列出 42 列上的 64 份辐射。', 'Tooth length counts preimages. The plate shows 64 radiation states at system 42.'],
    note: ['比较 41 与 42。左环两者相撞，右板两者留下不同的辐射。', 'Compare 41 and 42. They collide on the ring but leave different radiation on the plate.'],
    legend: [['cy', '辐射', 'Radiation'], ['mg', '撞车', 'Collision'], ['am', '当前态', 'Current state']],
    draw: exchangeScene,
  },
  [HELIX]: {
    stop: 'helix', still: 42, max: 63, rate: 14, view: [-0.3, 0.3],
    param: ['搜索步 t', 'Search step t'], plot: ['时间戳 r 随候选 w 增长', 'Timestamp r against candidate w'],
    title: ['因果螺旋 · 0 → 2730', 'Causal helix · 0 → 2730'],
    caption: ['绕一圈是 64 个候选。向右一格是一枚时间戳。', 'One turn holds 64 candidates. Each step to the right adds a timestamp.'],
    note: ['走到第 42 步。品红虚线量出答案离零时刻有多远。', 'Advance to step 42. The magenta dashes measure how far the answer lies from time zero.'],
    legend: [['cy', '世界线', 'Worldline'], ['mg', '零时间捷径', 'Zero-time shortcut'], ['am', '当前步', 'Current step']],
    draw: helixScene,
  },
  [GUARD]: {
    stop: 'guard', still: 2, max: 2, rate: 0.6, view: [-0.3, 0.42],
    param: ['护栏', 'Guardrail'], plot: ['三个有限读数', 'Three finite readings'],
    title: ['三道护栏 · 同一个 4096', 'Three guardrails · one 4096'],
    caption: ['左边是玻璃势垒，中间是视界，右边是因果时间戳。', 'Glass barrier on the left, horizon in the center, causal timestamps on the right.'],
    note: ['依次选 E、Δτ 和 t，看每条捷径被什么挡住。', 'Select E, Δτ and t to see what blocks each shortcut.'],
    legend: [['cy', '可走的路', 'Allowed path'], ['mg', '被挡的路', 'Blocked path'], ['am', '当前护栏', 'Current guardrail']],
    draw: guardScene,
  },
};
let card = LAND, n = presets[LAND].still, w0 = trap;
const firstStep = () => card === HORIZON ? 1 : 0;
const guards = ['E', 'Δτ', 't'];
const tuple = row => '(' + row.join(', ') + ')';
const list = row => '[' + row.join(', ') + ']';
const value = i => card === HORIZON ? i + 1 : card === GUARD ? guards[i] : i;
const param = () => L(...presets[card].param);
const trace = path => path.filter((w, i) => !i || w !== path[i - 1]).join(' → ');
function readouts(result, rows, insight, plot) {
  $('result').textContent = result;
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + data + '</dd></div>').join('');
  $('insight').textContent = insight;
  $('plotValue').textContent = plot;
}
function describe() {
  $('title').textContent = L(...presets[card].title);
  if (card === LAND) {
    const a = paths.crystal[w0][n], b = paths.glass[w0][n];
    const ea = energies.crystal[a], eb = energies.glass[b], end = paths.glass[w0][6];
    const others = 64 - basins.glass[ground] - basins.glass[trap];
    readouts('E₂₄(' + a + ') = ' + ea + ' · E₃₇(' + b + ') = ' + eb, [
      [L('能量 · 晶体与玻璃', 'Energy · crystal and glass'), ea + ' · ' + eb],
      [L('晶体路径', 'Crystal path'), trace(paths.crystal[w0].slice(0, n + 1))],
      [L('玻璃路径', 'Glass path'), trace(paths.glass[w0].slice(0, n + 1))],
      [L('晶体归宿', 'Crystal endpoints'), basins.crystal[ground] + ' / 64 → 42'],
      [L('玻璃归宿', 'Glass endpoints'), basins.glass[ground] + ' → 42 · ' + basins.glass[trap] + ' → 21 · ' + others + L(' → 畴壁', ' → walls')],
      ['E₃₇(42, 21, 18)', tuple([ground, trap, wall].map(w => energies.glass[w]))]],
    end === ground ? L('从 ' + w0 + ' 出发，两片地形都通到 42。', 'From ' + w0 + ' both landscapes lead to 42.') :
      L('玻璃从 ' + w0 + ' 停在 ' + end + '。翻转任何一位都不能降低能量。', 'From ' + w0 + ' the glass stops at ' + end + '. No single flip lowers its energy.'), 't = ' + n);
  } else if (card === HORIZON) {
    const d = depths[n];
    const state = d.bruteRate > 1 ? L('视界以下仍有余量', 'Below the horizon') : d.bruteRate ? L('恰在视界上', 'At the horizon') : L('冻结 · 42 黑洞', 'Frozen · 42 black hole');
    readouts('K = ' + d.K + ' · Δτ = ' + d.foldedRate + ' · ' + d.bruteRate, [
      [L('固有时率 · 链与分支', 'Rates · chain and branches'), d.foldedRate + ' · ' + d.bruteRate],
      [L('折叠链 Δτ', 'Folded chain Δτ'), list(depths.map(x => x.foldedRate))],
      [L('并行分支 Δτ', 'Branching Δτ'), list(depths.map(x => x.bruteRate))],
      [L('负载 · 链与分支', 'Load · chain and branches'), d.folded + ' · ' + d.brute],
      [L('每支强度', 'Intensity per branch'), '1/' + d.brute], [L('视界负载', 'Horizon load'), capacity + ' · ' + state]],
    L('折叠链反复使用同一个原胞，井深不变。分支每深一层，负载乘 64。', 'The folded chain reuses one cell, so its well keeps its depth. Each level multiplies the branching load by 64.'), 'K = ' + d.K);
  } else if (card === CTC) {
    const [s, r] = exchange(n, 0), back = exchange(s, r), y = oracle(n);
    readouts('f(' + n + ') = ' + y + ' · Φ(' + n + ', 0) = ' + tuple([s, r]), [
      [L('辐射光子数', 'Radiated photons'), 'wt(' + r + ') = ' + weight(r)],
      [L('预言机', 'Oracle'), n + ' → ' + y + ' · ' + preimages[y] + L(' 个原像', preimages[y] > 1 ? ' preimages' : ' preimage')],
      [L('不同的像', 'Distinct images'), new Set(words.map(oracle)).size + ' / 64'],
      [L('没有原像', 'No preimage'), preimages.indexOf(0)],
      [L('冷却 Φ(w, 0)', 'Cooling Φ(w, 0)'), tuple([n, 0]) + ' → ' + tuple([s, r])],
      ['Φ² (w, 0)', tuple(back)], [L('不同的辐射态', 'Distinct radiation states'), new Set(words.map(w => exchange(w, 0)[1])).size + ' / 64']],
    L('预言机把 41 和 42 合成一个态。可逆冷却也总到 42，但辐射浴记下了出发点。', 'The oracle merges 41 with 42. Reversible cooling also ends at 42, but the bath records the start.'), 'wt = ' + weight(r));
  } else if (card === HELIX) {
    const [w, rad] = worldline(n), address = pack(w, rad);
    const hex = '0x' + address.toString(16).toUpperCase().padStart(3, '0');
    readouts(tuple([w, rad]) + ' = ' + address + ' = ' + hex, [
      [L('时空地址 64w + r', 'Spacetime address 64w + r'), address],
      ['(w, r)', tuple([w, rad])], [L('十六进制', 'Hexadecimal'), hex],
      [L('答案事件', 'Answer event'), '(42, 42) = ' + pack(ground, ground)],
      [L('零时间捷径', 'Zero-time shortcut'), '(42, 0) = ' + pack(ground, 0)],
      [L('到答案还需', 'Steps to the answer'), (ground - n + 64) % 64]],
    L('世界线在 64 步内只碰到 42 一次，那时已有 42 枚时间戳。第 64 步回到起点。', 'In 64 steps the worldline meets 42 once, with 42 timestamps recorded. Step 64 returns to the start.'), 'r = ' + rad);
  } else {
    const facts = [
      ['E₃₇(21) = ' + energies.glass[trap], L('玻璃势垒', 'Glass barrier'), L('从 21 出发，每次翻一位都要先升到能量 3 以上。', 'From 21, every single flip first climbs to energy 3 or more.')],
      ['Δτ(K = 3) = ' + depths[2].bruteRate, L('视界带宽', 'Horizon bandwidth'), L('三层并行分支的负载是 4096 的 64 倍，固有时率归零。', 'Three levels of branching load the cell 64 times beyond 4096. Its proper-time rate is zero.')],
      ['t = ' + ground + ' → ' + pack(ground, ground), L('因果时间戳', 'Causal timestamps'), L('答案事件带着 42 枚时间戳，不在零时刻。', 'The answer carries 42 timestamps and does not occur at time zero.')],
    ];
    readouts(facts[n][0], [[facts[n][1], facts[n][0]],
      [L('全局极小与陷阱', 'Ground state and trap'), 'E(42) = ' + energies.glass[ground] + ' · E(21) = ' + energies.glass[trap]],
      [L('21 旁最低能量', 'Lowest energy beside 21'), Math.min(...bits.map(i => energies.glass[trap ^ (1 << i)]))],
      [L('并行分支 Δτ', 'Branching Δτ'), list(depths.map(x => x.bruteRate))],
      [L('答案与捷径', 'Answer and shortcut'), pack(ground, ground) + ' · ' + pack(ground, 0)]],
    facts[n][2], guards[n]);
  }
}

// Fit in the space between the HUD bands. Pan only when zoom would push
// the draggable selection under a caption or outside the viewport.
const { add, scale, lerp, slerp, unit } = kit.v3;
const corners = indices(8).map(i => [1, 2, 4].map(bit => i & bit ? 1 : -1));
const faces = [[0, 4, 6, 2], [1, 3, 7, 5], [0, 1, 5, 4], [2, 6, 7, 3], [0, 2, 3, 1], [4, 5, 7, 6]];
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
// Measure the free band between the title and the legend once per paint.
const placedLabels = [];
let handleBox;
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
  const extent = i => {
    const coords = xy.map(p => p[i]);
    return [Math.min(...coords), Math.max(...coords)];
  };
  const [left, right] = extent(0), [high, low] = extent(1);
  const k = sc.cam.zoom * Math.min((sc.W - 2 * margin) / (right - left),
    (bottom - top - 2 * margin) / (low - high));
  // Center the projected bounds, even for an asymmetric landscape.
  const pad = handle.offsetWidth / 2 + 5;
  const [x, y] = sc.p(scale(anchor, k));
  const midX = k * (sc.cx - (left + right) / 2);
  const midY = k * (sc.cy - (high + low) / 2) + (top + bottom) / 2 - sc.cy;
  const dx = kit.clamp(x + midX, pad, sc.W - pad) - x;
  const dy = kit.clamp(y + midY, top + pad, bottom - pad) - y;
  const offset = axes.map(v => {
    const [px, py] = sc.p(v);
    return ((px - sc.cx) * dx + (py - sc.cy) * dy) / sc.unit ** 2;
  });
  const hx = x + dx, hy = y + dy;
  handleBox = pad > 5 ? [hx - 24, hy - 24, hx + 24, hy + 24] : null;
  return v => add(offset, scale(v, k));
}
function boxes(key, cells, at) {
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [lo, hi, color] of cells) {
    const base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(c.map((s, i) => s < 0 ? lo[i] : hi[i])));
    for (const f of faces) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  sc.poly(key, mesh, { colors, edges: false });
}
const boxCorners = (lo, hi) => corners.map(c => c.map((s, i) => s < 0 ? lo[i] : hi[i]));
const place = (at, center, k = 1) => v => at(add(center, scale(v, k)));
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
const tau = 2 * Math.PI;
const samples = (count, f) => indices(count + 1).map(i => f(i / count));
// Place a label at the left (−1), center (0) or right (1) margin of the free
// band, clear of the handle and the other labels, with a leader to its point.
function label(key, point, text, side, level, color, cls) {
  const span = band.bottom - band.top - 34;
  if (TRV.thumbMode || span < 0 || sc.cam.zoom > 1.05) return;
  // sc.tag updates its keyed DOM node in place and returns nothing.
  const tag = (x, y) => sc.tag(key, [x, y], text, 'num backed label-' + key + ' ' + cls, { screen: true });
  tag(sc.cx, sc.cy);
  const el = stage.querySelector('.label-' + key);
  const w = el.offsetWidth / 2, h = el.offsetHeight / 2;
  const inset = sc.W < 540 ? 40 : 58;
  for (const edge of side ? [side, -side] : [0]) for (const row of [level, 1 - level, 0.5]) {
    const x = kit.clamp(edge === 0 ? sc.cx : edge < 0 ? inset : sc.W - inset, w + 6, sc.W - w - 6);
    const y = kit.clamp(band.top + 17 + row * span, band.top + h + 4, band.bottom - h - 4);
    const overlaps = ([l, t, r, b], gap) =>
      x + w + gap > l && x - w - gap < r && y + h + gap > t && y - h - gap < b;
    if ((handleBox && overlaps(handleBox, 0)) || placedLabels.some(box => overlaps(box, 4))) continue;
    tag(x, y);
    placedLabels.push([x - w, y - h, x + w, y + h]);
    const [u, v] = sc.p(point);
    const dx = kit.clamp(u, x - w, x + w) - u, dy = kit.clamp(v, y - h, y + h) - v;
    if (!dx && !dy) return;
    const end = axes.map(axis => {
      const [a, b] = sc.p(axis);
      return ((a - sc.cx) * dx + (b - sc.cy) * dy) / sc.unit ** 2;
    });
    sc.line([front(point, 3), front(add(point, end), 3)], { color, width: 1, alpha: 0.65 });
    return;
  }
  el.hidden = true;
}

// Columns stand in seven rows by Hamming distance from 42. Within a row the
// lowest glass energies sit in the middle, in the same order on both sides.
const slots = [];
for (const d of indices(7)) {
  const row = words.filter(w => weight(w ^ ground) === d).sort((a, b) => energies.glass[a] - energies.glass[b] || a - b);
  row.forEach((w, i) => {
    const offset = (i % 2 ? 1 : -1) * Math.ceil(i / 2) - (row.length % 2 ? 0 : 0.5);
    slots[w] = [d - 3, 0.2 * offset];
  });
}
const lift = 0.36;
const summit = (e, w) => [...slots[w], 0.05 + lift * e[w]];
const plinth = [[-3.5, -2.15, -0.18], [3.5, 2.15, 0]];
function landscape(at, key, e, color) {
  boxes(key, [[...plinth, P.violet], ...words.map(w => {
    const [x, y, z] = summit(e, w);
    return [[x - 0.4, y - 0.085, 0], [x + 0.4, y + 0.085, z], color];
  })], at);
}
function landscapeScene() {
  // Side by side on a wide stage, one behind the other on a narrow one.
  const wide = sc.W > 1.5 * (band.bottom - band.top);
  const centers = wide ? [[-3.8, 0, 0], [3.8, 0, 0]] : [[0, -2.5, 0], [0, 2.5, 0]];
  const now = [paths.crystal[w0][n], paths.glass[w0][n]];
  const ball = (kind, w) => add(summit(energies[kind], w), [0, 0, 0.12]);
  const anchor = add(centers[0], ball('crystal', now[0]));
  const top = [plinth[0], add(plinth[1], [0, 0, 0.05 + lift * peak])];
  const at = fit(centers.flatMap(c => boxCorners(...top).map(v => add(c, v))), 10, anchor);
  for (const [i, kind] of ['crystal', 'glass'].entries()) {
    const color = i ? magenta : cyan, spot = place(at, centers[i]);
    landscape(spot, kind, energies[kind], color);
    const path = paths[kind][w0].slice(0, n + 1).filter((w, k, row) => !k || w !== row[k - 1]);
    const points = path.map(w => spot(ball(kind, w)));
    if (points.length > 1) sc.tube(kind + '-path', points.map(p => front(p, 2)), { color: sigma, width: 2.5 });
    points.forEach((p, k) => {
      const last = k === points.length - 1;
      if (!last || i) sc.bead(front(p, last ? 3 : 2), { key: kind + '-' + path[k], color: last ? amber : sigma, r: last ? 7 : 3.5 });
    });
  }
  label('ground', at(add(centers[0], summit(energies.crystal, ground))), 'E₂₄(42) = 0', -1, 0.08, cyan, 'c-cy');
  label('trap', at(add(centers[1], summit(energies.glass, trap))), 'E₃₇(21) = 1', 1, 0.08, magenta, 'c-mg');
  return at(anchor);
}

// Depth counts factors of 64 in the load. The horizon lies at two of them.
const fall = 0.62;
const rimAt = (radius, z, t) => [radius * Math.cos(tau * t), radius * Math.sin(tau * t), z];
const wellCorners = depth => boxCorners([-1, -1, -depth * fall - 0.2], [1, 1, 0.25]);
function well(at, key, depth, color, rate) {
  const profile = r => -fall * depth * (1 / r - 1) / 4;
  sc.surface(key, (u, v) => {
    const r = 1 - 0.8 * v;
    return at(rimAt(r, profile(r), u));
  }, { nu: 48, nv: 16, color, grid: { every: [6, 4], color: ink, alpha: 0.16 } });
  sc.line(samples(48, t => at(rimAt(0.62, 0.22, t))), { color: P.violet, width: 2.5 });
  if (rate) sc.tube(key + '-rate', samples(48, t => at(rimAt(0.62, 0.22, 0.75 + t * rate / 64))), { color: cyan, width: 6 });
  else {
    const center = [0, 0, -fall * depth - 0.05];
    sc.surface(key + '-core', (u, v) => at(add(center, scale([Math.sin(v * tau / 2) * Math.cos(u * tau),
      Math.sin(v * tau / 2) * Math.sin(u * tau), Math.cos(v * tau / 2)], 0.3))), { nu: 28, nv: 14, color: P.dim });
  }
}
function horizonSheet(at, key, x) {
  sc.surface(key, (u, v) => at([(2 * u - 1) * x, 2 * v - 1, -2 * fall]), { nu: 12, nv: 4, color: magenta, alpha: 0.2, pick: false,
    grid: { every: [3, 2], color: magenta, alpha: 0.4 } });
}
function horizonScene() {
  const centers = depths.map((_, i) => [(i - 1.5) * 2.2, 0, 0]);
  const row = y => centers.map(c => add(c, [0, y, 0]));
  const branch = row(-1.2), chain = row(1.2);
  const anchor = add(branch[n], [0, 0, 0.22]);
  const at = fit(branch.flatMap((c, i) => wellCorners(i + 1).map(v => add(c, v)))
    .concat(chain.flatMap(c => wellCorners(1).map(v => add(c, v)))), 12, anchor);
  depths.forEach((d, i) => {
    well(place(at, chain[i]), 'chain' + d.K, 1, i <= n ? cyan : P.dim, d.foldedRate);
    well(place(at, branch[i]), 'branch' + d.K, d.K, i <= n ? magenta : P.dim, d.bruteRate);
  });
  horizonSheet(place(at, [0, -1.2, 0]), 'horizon', 4.4);
  label('chain', at(add(chain[n], [0, 0, 0.22])), 'Δτ = ' + depths[n].foldedRate, 1, 0.06, cyan, 'c-cy');
  label('branch', at(add(branch[n], [0, 0, -fall * (n + 1)])), 'Δτ = ' + depths[n].bruteRate, -1, 0.94, magenta, 'c-mg');
  return at(anchor);
}

function exchangeScene() {
  const disc = [-1.6, 0, 0], plate = [1.65, 0, 0];
  const dial = (w, radius, y) => add(disc, [radius * Math.sin(tau * w / 64), y, radius * Math.cos(tau * w / 64)]);
  const cell = (s, r, y) => add(plate, [(s / 63 - 0.5) * 2.5, y, (r / 63 - 0.5) * 2.5]);
  const anchor = dial(n, 1.5, -0.13);
  const at = fit(samples(32, t => dial(64 * t, 1.55, 0)).concat(
    boxCorners([-1.32, -0.66, -1.32], [1.32, 0.18, 1.32]).map(v => add(plate, v))), 16, anchor);
  // One tooth per state. Its length counts the preimages under the oracle.
  const mesh = { vertices: [], faces: [] }, colors = [];
  preimages.forEach((count, w) => {
    const outer = [0.62, 1.05, 1.38][count], base = mesh.vertices.length;
    for (const [dw, radius, y] of [[-1, 0.5, -1], [1, 0.5, -1], [1, 1, -1], [-1, 1, -1], [-1, 0.5, 1], [1, 0.5, 1], [1, 1, 1], [-1, 1, 1]]) {
      mesh.vertices.push(at(dial(w + 0.46 * dw, radius < 1 ? radius : outer, 0.13 * y)));
    }
    for (const f of [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1], [3, 2, 6, 7], [0, 3, 7, 4], [1, 5, 6, 2]]) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(count > 1 ? magenta : P.violet);
    }
  });
  sc.poly('teeth', mesh, { colors, edges: false });
  const jump = (w, color, width) => sc.arrow(at(dial(w, 0.4, -0.18)), at(dial(oracle(w), 0.98, -0.18)), { color, width, headSize: 10 });
  jump(41, magenta, 2.5);
  jump(42, magenta, 2.5);
  if (n !== 41 && n !== 42) jump(n, sigma, 2);
  sc.line([at(dial(n, preimages[n] > 1 ? 1.38 : 1.05, -0.13)), at(anchor)], { color: amber, width: 2 });

  boxes('plate', [[cell(-1, -1, 0), cell(64, 64, 0.16), P.violet], [cell(0, -0.5, -0.04), cell(63, 0.5, 0), ink],
    ...words.map(r => [cell(40.6, r - 0.45, -0.06 - 0.09 * weight(r)), cell(43.4, r + 0.45, 0), cyan])], at);
  const [s, r] = exchange(n, 0);
  const input = at(cell(n, 0, -0.08)), output = at(cell(s, r, -0.08 - 0.09 * weight(r)));
  sc.arrow(front(input, 2.5), front(output, 2.5), { color: sigma, width: 2, headSize: 10 });
  sc.bead(front(input, 2.6), { key: 'input-' + n, color: sigma, r: 4 });
  sc.bead(front(output, 2.6), { key: 'output-' + r, color: amber, r: 6 });
  label('collision', at(dial(42, 1.38, -0.13)), '41, 42 → 42', -1, 0.94, magenta, 'c-mg');
  label('photon', output, tuple([s, r]), 1, 0.06, cyan, 'c-cy');
  return at(anchor);
}

// Time runs along the axis. Candidate 42 always faces up and to the front.
const event = (w, rad, radius) => {
  const a = 0.75 + tau * (w - ground) / 64;
  return [(rad / 63 - 0.5) * 5.4, -radius * Math.cos(a), radius * Math.sin(a)];
};
const helixCorners = boxCorners([-2.8, -1.08, -1.08], [2.8, 1.08, 1.08]);
function helix(at, key, t) {
  const line = (a, b) => samples(Math.max(1, Math.ceil(3 * (b - a))), u => at(event(a + (b - a) * u, a + (b - a) * u, 1)));
  sc.surface(key + '-core', (u, v) => at(event(64 * u, 63 * v, 0.78)), { nu: 64, nv: 63, color: P.violet,
    grid: { every: [8, 7], color: ink, alpha: 0.2 } });
  sc.poly(key + '-caps', { vertices: [0, 63].flatMap(r => words.map(w => at(event(w, r, 0.78)))),
    faces: [words, words.map(w => w + 64)] }, { color: P.dim, edges: false });
  if (t > 0) sc.tube(key + '-past', line(0, t), { color: cyan, width: 6 });
  if (t < 63) sc.line(line(t, 63), { color: cyan, width: 1.5, alpha: 0.4 });
  sc.line([at(event(ground, 0, 1)), at(event(ground, ground, 1))], { color: magenta, width: 3, dash: [7, 5] });
  sc.ring(at(event(ground, 0, 1)), { key: key + '-shortcut', color: magenta, r: 8 });
  sc.bead(at(event(ground, ground, 1)), { key: key + '-answer', color: sigma, r: 6 });
}
function helixScene() {
  const anchor = event(n, n, 1);
  const at = fit(helixCorners, 20, anchor);
  helix(at, 'helix', n);
  label('shortcut', at(event(ground, 0, 1)), '(42, 0) = 2688', -1, 0.04, magenta, 'c-mg');
  label('answer', at(event(ground, ground, 1)), '(42, 42) = 2730', 1, 0.04, sigma, '');
  return at(anchor);
}

function guardScene() {
  const base = [[-1.55, -1.1, -1.35], [1.55, 1.1, -1.2]];
  const centers = [-3.4, 0, 3.4].map(x => [x, 0, 0]);
  const inner = [[0, 0, -1.2], [0, 0, 0.55], [0, 0, -0.55]], ks = [0.42, 0.8, 0.5];
  const spot = (i, v) => add(centers[i], add(inner[i], scale(v, ks[i])));
  const anchor = spot(n, [add(summit(energies.glass, trap), [0, 0, 0.3]), [0, 0, 0.22], event(ground, ground, 1)][n]);
  const at = fit(centers.flatMap(c => boxCorners(base[0], [1.55, 1.1, 0.75]).map(v => add(c, v))), 12, anchor);
  boxes('stations', centers.map(c => [...base.map(v => add(c, v)), P.violet]), at);
  const [lo, hi] = base;
  sc.line([[lo[0], lo[1]], [hi[0], lo[1]], [hi[0], hi[1]], [lo[0], hi[1]], [lo[0], lo[1]]].map(([x, y]) =>
    at(add(centers[n], [x, y, hi[2] + 0.02]))), { color: sigma, width: 2.5 });
  landscape(v => at(spot(0, v)), 'glass', energies.glass, magenta);
  well(v => at(spot(1, v)), 'branch3', 3, magenta, depths[2].bruteRate);
  horizonSheet(v => at(spot(1, v)), 'horizon', 1.4);
  helix(v => at(spot(2, v)), 'helix', ground);
  label('barrier', at(spot(0, summit(energies.glass, trap))), 'E₃₇ = 1', -1, 0.04, magenta, 'c-mg');
  label('rate', at(spot(1, [0, 0, 0.22])), 'Δτ = 0', 0, 0.04, magenta, 'c-mg');
  label('stamp', at(spot(2, event(ground, ground, 1))), 't = 42', 1, 0.04, cyan, 'c-cy');
  return at(anchor);
}

function trend() {
  const canvas = $('trend');
  if (!canvas.clientWidth) return;
  if (card === LAND) {
    const g = kit.plot(canvas, { x: [0, 6], y: [0, peak + 0.5], pad: [14, 14, 8, 8] });
    for (const [kind, color] of [['glass', magenta], ['crystal', cyan]]) {
      const ys = paths[kind][w0].map(w => energies[kind][w]);
      g.line(ys.map((y, t) => [t, y]), color, { width: 2 });
      ys.forEach((y, t) => g.dot(t, y, t === n ? amber : color, t === n ? 6 : 3));
    }
  } else if (card === HORIZON) {
    const g = kit.plot(canvas, { x: [0, 4], y: [0, 2], pad: [8, 8, 3, 3] });
    depths.forEach((d, i) => [d.foldedRate, d.bruteRate].forEach((rate, j) => {
      const y = 1.5 - j, color = j ? magenta : cyan;
      g.rect(i + 0.03, y - 0.43, i + 0.97, y + 0.43, color, { alpha: i === n ? 0.36 : 0.14 });
      g.text(i + 0.5, y, 'K = ' + d.K + ' · ' + rate, ink, { align: 'center' });
    }));
  } else if (card === CTC) {
    const g = kit.plot(canvas, { x: [0, 64], y: [0, 6.5], pad: [8, 8, 6, 6] });
    words.forEach(w => g.rect(w + 0.1, 0, w + 0.9, 0.2 + weight(w ^ ground), w === n ? amber : cyan, { alpha: w === n ? 0.95 : 0.5 }));
  } else if (card === HELIX) {
    const g = kit.plot(canvas, { x: [0, 63], y: [0, 63], pad: [14, 14, 9, 9] });
    g.line([[0, 0], [63, 63]], cyan, { width: 2 });
    g.line([[ground, 0], [ground, ground]], magenta, { width: 2 });
    g.dot(ground, 0, magenta, 4);
    g.dot(n, n, amber, 6);
  } else {
    const g = kit.plot(canvas, { x: [0, 3], y: [0, 1], pad: [8, 8, 6, 6] });
    ['E₃₇(21) = 1', 'Δτ = 0', '2730 ≠ 2688'].forEach((text, i) => {
      g.rect(i + 0.03, 0.05, i + 0.97, 0.95, i === 2 ? cyan : magenta, { alpha: i === n ? 0.36 : 0.14 });
      g.text(i + 0.5, 0.5, text, ink, { align: 'center' });
    });
  }
}

function update() {
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    const { start, tick } = button.dataset;
    button.setAttribute('aria-pressed', start ? +start === w0 : +tick === n);
  }
  $('tick').value = n;
  $('slider').value = n + firstStep();
  $('tick').setAttribute('aria-valuetext', value(n));
  $('slider').setAttribute('aria-valuetext', value(n));
  $('selected').textContent = value(n);
  $('w0').value = w0;
  $('w0Value').textContent = w0;
  handle.setAttribute('aria-valuemax', presets[card].max);
  handle.setAttribute('aria-valuenow', n);
  handle.setAttribute('aria-valuetext', value(n));
  handle.title = param() + ' · ' + value(n);
  describe();
  paint();
}
const paint = kit.painter(() => {
  trend();
  TRV.hudFit();
  sc.begin();
  measure();
  placedLabels.length = 0;
  const anchor = presets[card].draw();
  // Keep the marker on the anchor's sightline, in front of the solids.
  // The dark rim separates amber and cyan at antialiased edges.
  const [x, y, depth] = sc.p(anchor);
  const marker = add(anchor, scale(sc.facing(), 4 - depth));
  sc.ring(marker, { color: P.void, r: 13 });
  sc.bead(marker, { key: 'active', color: amber, r: 10, glow: 0.1 });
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
  play: $('play'), label: $('tau'), max: presets[card].max,
  step: 1,
  format: (t, max) => Math.floor(t) + firstStep() + ' <small>/ ' + (max + firstStep()) + '</small>',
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
  $('caption').textContent = L(...p.caption);
  $('parameter').textContent = param();
  $('plotTitle').textContent = L(...p.plot);
  $('legend').innerHTML = p.legend.map(([c, zh, en]) =>
    '<span><i class="sw box ' + c + '"></i>' + L(zh, en) + '</span>').join('');
  // One language only: a hidden description is read with all its text.
  $('controlsHelp').textContent = L('拖动圆环调节选值。拖动画布或按 A D W S 旋转，+/− 缩放，R 复位。',
    'Drag the ring to adjust the value. Drag the canvas or use A D W S to orbit, +/− to zoom and R to reset.');
  const others = words.filter(w => w !== ground && w !== trap).map(w => energies.glass[w]);
  $('counts').textContent = L('晶体 ', 'Crystal ') + basins.crystal[ground] + '/64 → 42 · E₃₇(42, 21) = (0, 1) · ' +
    L('其余 62 态 E₃₇ ≥ ', 'other 62 states E₃₇ ≥ ') + Math.min(...others) + ' · Δτ ' + list(depths.map(d => d.foldedRate)) + ' | ' +
    list(depths.map(d => d.bruteRate)) + ' · |im f| = ' + new Set(words.map(oracle)).size + ' · 64 × 42 + 42 = ' + pack(ground, ground) + '.';
  update();
}
function reset() {
  sc.view([...presets[card].view, 1], 0);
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
    w0 = trap;
    $('start').hidden = id !== LAND;
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    n = play ? 0 : p.still;
    clock.rate = p.rate;
    clock.setMax(p.max, true);
    clock.set(n, true);
    $('slider').min = firstStep();
    $('slider').max = p.max + firstStep();
    $('tick').max = p.max;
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
  const { start, tick } = button.dataset;
  if (start) w0 = +start;
  else n = +tick;
  clock.set(n, true);
  update();
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = reset;
$('tick').oninput = e => seek(+e.target.value);
$('slider').oninput = e => seek(+e.target.value - firstStep());
$('w0').oninput = e => {
  clock.pause();
  w0 = +e.target.value;
  update();
};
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
cards.pick(cards.initial(LAND));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.PNP_PHYS_DEBUG = Object.freeze({
  get state() { return { card, n, w0, t: clock.t, playing: clock.playing }; },
  get audit() { return structuredClone({ crystal, glass, energies, paths, basins, depths, preimages }); },
  oracle, exchange, pack, worldline,
});
