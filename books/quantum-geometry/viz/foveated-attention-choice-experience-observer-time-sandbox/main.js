'use strict';
const { kit, L, palette: P } = window.TRV;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const words = indices(64);
const bits = (w, width = 6) => w.toString(2).padStart(width, '0');
const xor = values => values.reduce((a, b) => a ^ b, 0);

// Each refinement replaces the selected cell, leaving its siblings folded.
const attentionAlignMask = s => s ^ 42;
const choiceRewriteMask = s => 42 ^ s;
const toAttentionFoveaChart = (focusTarget, w) => w ^ attentionAlignMask(focusTarget);
const ambientShell = s => words.filter(w => w !== s);
const unfoldedFoveaShell63 = s => ambientShell(s).map(w => toAttentionFoveaChart(s, w));
const foveatedResolvedCount = K => 63 * K + 1;
const cellCounts = indices(5).map(foveatedResolvedCount);
const uniformCounts = indices(5).map(K => 64 ** K);
const gates = words.map(s => {
  const align = attentionAlignMask(s), rewrite = choiceRewriteMask(s);
  const inner = 42 ^ rewrite;
  return { align, rewrite, inner, gate: (42 << 6) | inner, residual: align ^ rewrite };
});
const matched = gates.filter(g => g.residual === 0).length;

// Three base-4 digits, low bit = past, high bit = now.
const pairs = w => [w & 3, (w >> 2) & 3, w >> 4];
function mapPairs(w, table) {
  return pairs(w).reduce((out, q, i) => out | (table[q] << (2 * i)), 0);
}
const rotOmega42 = w => mapPairs(w, [1, 3, 2, 0]);
const invRotOmega42 = w => rotOmega42(rotOmega42(w));
const mountMasks = words.map(g => 42 ^ invRotOmega42(g));
const sliceStaticCrystal = (choiceDelta, cur) => rotOmega42(cur ^ choiceDelta);
function traceRawFrames(seq, start) {
  const frames = [start];
  for (const delta of seq) frames.push(sliceStaticCrystal(delta, frames.at(-1)));
  return frames;
}
const livedExperience = frames => frames.filter((w, i) => i === 0 || w !== frames[i - 1]);
const experiencedProperTime = frames => livedExperience(frames).length - 1;
const stasisSeq = [0, 0, 0, 0], directSeq = [42, 0, 0, 0], exploreSeq = [62, 56, 10, 63];
const zeroFromOrigin = traceRawFrames(stasisSeq, 0);
const paths = [stasisSeq, directSeq, exploreSeq].map((seq, i) => {
  const frames = traceRawFrames(seq, i === 0 ? 42 : 0);
  const ticks = frames.map((_, k) => experiencedProperTime(frames.slice(0, k + 1)));
  return { seq, frames, lived: livedExperience(frames), ticks };
});
const phase = (w, shift) => pairs(w).reduce((out, q, i) => out | (((q >> shift) & 1) << i), 0);
const temporalTransitionAxes6 = w => pairs(w).filter(q => q === 1 || q === 2).length;
const staticNounAxes6 = w => 3 - temporalTransitionAxes6(w);
const shells = indices(4).map(n => words.filter(w => temporalTransitionAxes6(w) === n));
const census = shells.map(shell => shell.length);

const kleinFlip6 = w => mapPairs(w, [3, 1, 2, 0]);
const pack24 = (a, b, c, d) => a | (b << 6) | (c << 12) | (d << 18);
const shiftGauge24 = w => (w >>> 6) | (kleinFlip6(w & 63) << 18);
const seedLoop24 = pack24(0, 1, 2, 43);
const timelessClosedOrbit8 = [seedLoop24];
for (let i = 1; i < 8; i++) timelessClosedOrbit8.push(shiftGauge24(timelessClosedOrbit8.at(-1)));
const isFiniteObserverWindow = W => W > 0 && W < 24;
function windowObserverSnapshot(W, k, closeOrbit) {
  // With no exterior reference a full window sees the whole unpointed orbit.
  if (closeOrbit && W === 24) return Math.min(...timelessClosedOrbit8);
  return timelessClosedOrbit8[k % 8] & ((1 << W) - 1);
}
const snapshots = (W, closeOrbit = true) => indices(9).map(k => windowObserverSnapshot(W, k, closeOrbit));
const widths = [0, 6, 12, 18, 24];
const windowTicks = widths.map(w => experiencedProperTime(snapshots(w)));
const pointwiseTicks = widths.map(w => experiencedProperTime(snapshots(w, false)));

const [FOCUS, GATE, PATH, AXES, LOOP] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [FOCUS]: {
    start: 0, play: true, still: 4, max: 4, rate: 0.8, param: ['深度 K', 'Depth K'],
    comparisons: ['depth', 'focus'],
    title: ['只展开焦点', 'Unfold the focus'],
    caption: ['每层留住 63 格，只放大其中一个开口。', 'Each layer keeps 63 cells and opens a single aperture.'],
    note: ['每次只把焦点替换成 64 格。四次之后共 253 格，若全部展开则有 16,777,216 格。',
      'Replace just the focus with 64 cells. Four levels take 253 cells. Opening every cell would take 16,777,216.'],
    legend: [['vi', '折叠', 'Folded'], ['cy', '展开层', 'Open layer'], ['am', '焦点', 'Focus']],
    plot: ['深度与格数', 'Cells by depth'], draw: fovea,
  },
  [GATE]: {
    comparisons: ['gate'],
    start: 0, play: true, still: 19, max: 63, rate: 7, param: ['目标 s', 'Target s'],
    title: ['同一组翻转位', 'The same bits flip'],
    caption: ['上排把 s 移到 42，下排从 42 转向旋前目标 s。', 'The top row centers s on 42. The bottom row steers 42 to s before rotation.'],
    note: ['注意与旋前转向掩码逐位相同。要让旋后门落在同一编号，先对目标逆旋。', 'Attention and steering match bit for bit. To reach the same target after rotation, first invert the rotation on the target.'],
    legend: [['cy', '注意', 'Attention'], ['mg', '选择', 'Choice'], ['am', '目标', 'Target']],
    plot: ['掩码对照', 'Mask comparison'], draw: gate,
  },
  [PATH]: {
    comparisons: ['path'],
    start: 0, play: true, still: 4, max: 4, rate: 0.8, param: ['原始帧 k', 'Raw frame k'],
    title: ['静止的晶格 · 全局 Δt = 0', 'Static crystal · Global Δt = 0'],
    caption: ['从 0 到 42，直达走一拍，探索走四拍。', 'From 0 to 42 the direct path takes one tick, the detour four.'],
    note: ['相邻两帧相同时，钟停一拍。一直停在 42 的观察者一拍也没走。', 'An identical adjacent frame adds no tick. Staying at 42 gives zero ticks.'],
    legend: [['cy', '直达', 'Direct'], ['mg', '探索', 'Explore'], ['am', '当前帧', 'Frame']],
    plot: ['已走拍数', 'Elapsed ticks'], draw: crystal,
  },
  [AXES]: {
    comparisons: ['axes'],
    start: 0, play: true, still: 42, max: 63, rate: 6, param: ['状态 w', 'State w'],
    title: ['六位超立方体', 'Six-bit hypercube'],
    caption: ['比较过去与现在。42 的三条轴全部改变。', 'Compare past with present. All three axes change at 42.'],
    note: ['8 个静态名词的三对位都相同。42 的每对位都从 0 变为 1。', 'Eight static nouns have three matching bit pairs. At 42 every pair goes from 0 to 1.'],
    legend: [['vi', '静态', 'Static'], ['cy', '1–2 轴', '1–2 axes'], ['mg', '3 轴', '3 axes'], ['am', '选中', 'Selected']],
    plot: ['各层状态数', 'States per shell'], draw: hypercube,
  },
  [LOOP]: {
    comparisons: ['loop'],
    start: 0, play: true, still: 2, max: 4, rate: 0.7, param: ['窗宽 W', 'Width W'],
    title: ['四壳克莱因环', 'Four-shell Klein loop'],
    caption: ['一圈八步。每条环带记录六位，接缝处翻转。', 'Eight steps per orbit. Each six-bit band flips at the seam.'],
    note: ['全窗把移位前后视为同一系综，计 0 拍。若逐点读出，仍有 8 拍。', 'At full width the ensemble stays unchanged. Tracking each point instead gives eight ticks.'],
    legend: [['cy', '窗内', 'Inside'], ['vi', '窗外', 'Outside'], ['am', '窗沿', 'Window edge']],
    plot: ['每圈拍数', 'Ticks per orbit'], draw: loop,
  },
};
let card = FOCUS, focusTarget = 42, path = 2, n = 4;
const value = i => card === LOOP ? widths[i] : i;
const param = () => L(...presets[card].param);

// Fit the projected vertices, reserving the two live HUD bands before zoom.
// Boxes with a common material share one geometry, including the 252 siblings.
const { add, scale } = kit.v3;
const corners = indices(8).map(i => [1, 2, 4].map(bit => i & bit ? 1 : -1));
const faces = [[0, 4, 6, 2], [1, 3, 7, 5], [0, 1, 5, 4], [2, 6, 7, 3], [0, 2, 3, 1], [4, 5, 7, 6]];
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
function fit(points, margin, anchor) {
  const title = $('caption').parentElement;
  const top = TRV.thumbMode ? 0 : Math.max(title.offsetTop + title.offsetHeight, stops.offsetTop + stops.offsetHeight);
  const bottom = TRV.thumbMode ? sc.H : $('legend').parentElement.offsetTop;
  stage.style.setProperty('--above', top + 'px');
  stage.style.setProperty('--below', sc.H - bottom + 'px');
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
function blocks(cells, at, alpha = 1) {
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [p, r, color] of cells) {
    const base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(add(p, c.map((x, j) => x * (r[j] ?? r)))));
    for (const f of faces) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  if (cells.length) sc.poly('cells', mesh, { colors, alpha, edges: false });
}
const tau = Math.PI * 2;
const polar = (a, r, z) => [r * Math.cos(a), r * Math.sin(a), z];
const grid = w => [(w % 8) - 3.5, (w >> 3) - 3.5, 0];
function fovea() {
  if (!n) {
    const at = fit(corners, 32, [0, 0, 1]);
    blocks([[[0, 0, 0], 1, P.violet]], at);
    return at([0, 0, 1]);
  }
  const center = level => [0, 0, (level - (n - 1) / 2) * 2.7];
  const size = level => 1 - 0.11 * level;
  const cell = (level, w) => add(center(level), scale(grid(w), size(level)));
  const focus = cell(n - 1, focusTarget);
  const anchor = add(focus, [0, 0, 0.46 * size(n - 1)]);
  const at = fit(indices(n).flatMap(i => corners.map(c =>
    add(center(i), [4 * c[0] * size(i), 4 * c[1] * size(i), 0.3 * c[2]]))), 15, anchor);
  const cells = [];
  for (let i = 0; i < n; i++) {
    const r = 0.41 * size(i);
    for (const w of ambientShell(focusTarget)) {
      cells.push([cell(i, w), [r, r, r * 0.51], i === n - 1 ? P.cyan : P.violet]);
    }
    if (i === n - 1) break;
    const focus = cell(i, focusTarget);
    for (const w of [0, 7, 56, 63]) {
      const corner = scale(grid(w), 1 / 7);
      sc.line([at(add(focus, corner)), at(cell(i + 1, w))], { color: P.cyan, alpha: 0.68, width: 1.6 });
    }
    sc.ring(at(focus), { color: P.cyan, normal: axes[2], r: 7 });
  }
  cells.push([focus, 0.46 * size(n - 1), P.sigma]);
  blocks(cells, at);
  return at(anchor);
}
function gate() {
  const rim = (w, r = 4.5) => polar(tau * w / 64, r, 0);
  const at = fit(words.map(w => rim(w, 5)), 23, rim(n));
  const { align, rewrite, gate } = gates[n];
  const cells = words.map(w => [rim(w), [0.16, 0.16, w === n ? 0.55 : 0.26], w === n ? P.sigma : P.violet]);
  for (const i of indices(6)) {
    const x = (2.5 - i) * 0.96;
    for (const [mask, z, tint] of [[align, 1.25, P.cyan], [rewrite, -1.25, P.magenta]]) {
      const on = (mask >> i) & 1;
      cells.push([[x, 0, z], [0.38, 0.36, on ? 0.45 : 0.12], on ? tint : P.dim]);
    }
    sc.line([at([x, 0, -1.25]), at([x, 0, 1.25])], { color: P.sigma, alpha: 0.55 });
  }
  for (const i of indices(12)) {
    const on = (gate >> i) & 1;
    cells.push([[(5.5 - i) * 0.53, -2.3, 0], [0.21, 0.2, on ? 0.34 : 0.1], on ? P.sigma : P.dim]);
  }
  blocks(cells, at);
  sc.line([...words, 0].map(w => at(rim(w))), { color: P.violet, width: 2 });
  sc.line([at(rim(n)), at([0, 0, 0])], { color: P.cyan, width: 2 });
  return at(rim(n));
}

const lattice = words.map(w => pairs(w).map(q => q - 1.5));
function crystal() {
  const current = paths[path].frames[n];
  const at = fit(lattice, 31, lattice[current]);
  const point = w => at(lattice[w]);
  const detour = paths[2].lived;
  for (const axis of [1, 4, 16]) {
    for (const w of words) if (!(w & (3 * axis))) {
      sc.line([point(w), point(w + 3 * axis)], { color: P.violet, alpha: 0.42 });
    }
  }
  blocks(lattice.map((p, i) => [p, detour.includes(i) ? 0.14 : 0.09, P.violet]), at);
  for (const i of [1, 2]) {
    const route = paths[i].lived, color = i === 1 ? P.cyan : P.magenta;
    const curve = route.map(point);
    sc.tube('path-' + i, curve, { color, width: path === i ? 8 : 5 });
    for (const w of route) {
      if (w !== current) sc.bead(point(w), { color, r: 9, key: i + '-' + w });
    }
  }
  sc.ring(point(42), { r: 15, color: P.sigma });
  return point(current);
}
const hyper = words.map(w => add(scale(corners[phase(w, 0)], 1.17), scale(corners[phase(w, 1)], 0.52)));
function hypercube() {
  const at = fit(hyper, 31, hyper[n]);
  const point = w => at(hyper[w]);
  for (const w of words) {
    for (let bit = 1; bit < 64; bit <<= 1) {
      if (w & bit) continue;
      const active = w === n || (w | bit) === n;
      sc.line([point(w), point(w | bit)], { color: active ? P.sigma : P.violet, width: active ? 3 : 1.4, alpha: active ? 1 : 0.34 });
    }
  }
  const colors = [P.violet, P.cyan, P.cyan, P.magenta];
  blocks(hyper.map((p, w) => [p, w === n ? 0.19 : 0.125, w === n ? P.sigma : colors[temporalTransitionAxes6(w)]]), at);
  return point(n);
}
function loop() {
  const rail = (i, t) => polar(tau * t / 8, 3.65, (i - 1.5) * 1.25);
  const boundary = n - 0.5;
  const at = fit(indices(64).flatMap(j => [rail(0, j / 8), rail(3, j / 8)]), 36, rail(boundary, 6));
  const cells = [];
  for (const i of indices(4)) {
    const color = i < n ? P.cyan : P.violet;
    sc.tube('shell-' + i, indices(81).map(j => at(rail(i, j / 10))), { color, width: 4 });
    for (const [j, word] of timelessClosedOrbit8.entries()) {
      const digit = (word >> (i * 6)) & 63;
      for (const bit of indices(6)) {
        const on = digit & (1 << bit);
        const p = rail(i, j + (bit - 2.5) * 0.12);
        cells.push([p, [0.112, 0.112, on ? 0.39 : 0.14], on ? color : P.dim]);
      }
      if (i === 0) sc.line([at(rail(0, j + 0.5)), at(rail(3, j + 0.5))], { color: P.sigma, alpha: 0.4 });
    }
  }
  blocks(cells, at);
  sc.line(indices(81).map(j => at(rail(boundary, j / 10))), { color: P.sigma, width: 2 });
  return at(rail(boundary, 6));
}

function readouts(result, rows, insight, plot) {
  $('result').textContent = result;
  $('readouts').innerHTML = rows.map(([label, number], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + number + '</dd></div>').join('');
  $('insight').textContent = insight;
  $('plotValue').textContent = plot;
}
function update() {
  const p = presets[card];
  const v = value(n);
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    const { tick, sector, route } = button.dataset;
    const pressed = tick != null ? +tick === n : sector != null ? +sector === focusTarget : +route === path;
    button.setAttribute('aria-pressed', pressed);
  }
  $('tick').value = n;
  $('slider').value = v;
  $('selected').textContent = v;
  $('focusTarget').value = focusTarget;
  $('focusValue').textContent = focusTarget;
  handle.setAttribute('aria-valuemax', value(p.max));
  handle.setAttribute('aria-valuenow', v);
  handle.title = param() + ' · ' + v;
  if (card === FOCUS) {
    const s = focusTarget;
    const count = cellCounts[n], full = uniformCounts[n].toLocaleString('en-US');
    const shell = xor(unfoldedFoveaShell63(s));
    const residue = n ? '  ·  ⨁₆₃ = ' + shell : '';
    readouts('K = ' + n + '  ·  s = ' + s + '  ·  ' + count + ' / ' + full + residue, [
      [L('焦点展开', 'Foveated'), '63 × ' + n + ' + 1 = ' + count],
      [L('全域展开', 'Uniform'), '64^' + n + ' = ' + full],
      [L('焦点映射', 'Focus map'), s + ' → ' + toAttentionFoveaChart(s, s)],
      [L('外壳异或 · 原坐标 / 焦点坐标', 'Shell XOR · ambient / focal'), xor(ambientShell(s)) + ' / ' + shell]],
    L('焦点移动，余下 63 格的异或值在焦点坐标中始终是 42。', 'Move the aperture. The XOR of its 63 siblings stays at 42 in the focal chart.'), cellCounts.join(' → '));
  } else if (card === GATE) {
    const { align, rewrite, inner, gate, residual } = gates[n];
    readouts(bits(align) + ' = ' + bits(rewrite) + '  ·  ' + matched + ' / 64', [
      [L('逐位相符', 'Matching targets'), matched + ' / 64'],
      ['Δ_attn = s ⊕ 42', bits(align)], ['Δ_steer = 42 ⊕ s', bits(rewrite)],
      [L('旋前目标', 'Before rotation'), '42 ⊕ ' + rewrite + ' = ' + inner],
      [L('基准与旋前目标', 'Baseline and target'), bits(gate, 12)], [L('剩余差位', 'Residual bits'), bits(residual)],
      [L('旋后挂载', 'After rotation') + ' · g = ' + n, 'Δ_mount = ' + bits(mountMasks[n])]],
    L('高块表示 1，低块表示 0。', 'Raised blocks denote 1 and low blocks denote 0.'), bits(align) + ' / ' + bits(rewrite));
  } else if (card === PATH) {
    const { frames, seq, ticks } = paths[path];
    const lived = livedExperience(frames.slice(0, n + 1)).join(' → ');
    readouts(lived + '  ·  τ = ' + ticks[n], [
      [L('固有时', 'Proper time'), 'τ = ' + ticks[n]], [L('选择序列', 'Choices'), seq.join(' · ')],
      [L('原始帧', 'Raw frames'), frames.slice(0, n + 1).join(' → ')], [L('经历', 'Lived frames'), lived],
      [L('静止 / 直达 / 探索', 'Still / direct / explore'), paths.map(p => p.ticks[n]).join(' / ')]],
    L('四次零选择从 42 出发得 0 拍。从 0 出发得 4 拍。', 'Four zero masks give 0 ticks from 42 and 4 from 0.') + ' ' + zeroFromOrigin.join(' → '), 'τ = ' + ticks[n]);
  } else if (card === AXES) {
    const delta = temporalTransitionAxes6(n);
    const transition = bits(phase(n, 0), 3) + ' → ' + bits(phase(n, 1), 3);
    readouts(bits(n) + '₂  ·  ' + transition + '  ·  ' + delta + ' / 3', [
      [L('变化轴', 'Transition axes'), delta + ' / 3'], [L('静态轴', 'Static axes'), staticNounAxes6(n)],
      [L('过去 → 现在', 'Past → now'), transition],
      [L('分层', 'Shells'), census.join(' + ') + ' = ' + words.length],
      [L('八个静态名词', 'Static nouns'), shells[0].join(' · ')]],
    L('每条边只翻转一位。选中 0 再与 42 比较。', 'Each edge flips one bit. Compare state 0 with state 42.'), census.join(' + '));
  } else {
    const finite = isFiniteObserverWindow(v);
    const hex = x => '0x' + x.toString(16).toUpperCase().padStart(6, '0');
    readouts('W = ' + v + '  ·  τ = ' + windowTicks[n] + '  ·  ' + hex(seedLoop24), [
      [L('固有时', 'Proper time'), 'τ = ' + windowTicks[n]],
      [L('有限观察窗', 'Finite window'), finite ? L('是', 'Yes') : L('否', 'No')],
      [L('起点', 'Seed'), hex(seedLoop24)], [L('八步后', 'After eight steps'), hex(shiftGauge24(timelessClosedOrbit8.at(-1)))],
      [L('窗内读数', 'Window snapshots'), v === 24 ? '[Ω]' : snapshots(v).join(' · ')]],
    L('全窗系综移位不变。逐点计数为 ', 'The full ensemble is shift-invariant. Pointwise ticks are ') + pointwiseTicks.join(' → '), windowTicks.join(' → '));
  }
  paint();
}
function trend() {
  if (!$('trend').clientWidth) return;
  if (card === GATE) {
    const g = kit.plot($('trend'), { x: [0, 6], y: [0, 2], pad: [12, 12, 6, 6] });
    const { align, rewrite } = gates[n];
    [align, rewrite].forEach((mask, row) => {
      for (const i of indices(6)) {
        const bit = (mask >> (5 - i)) & 1;
        const y = 1.5 - row;
        g.line([[i + 0.08, y], [i + 0.92, y]], row ? P.magenta : P.cyan, { width: 15, alpha: bit ? 0.55 : 0.15 });
        g.text(i + 0.5, y, String(bit), P.sigma, { align: 'center' });
      }
    });
    return;
  }
  const data = card === PATH ? paths[path].ticks : card === AXES ? census : card === LOOP ? windowTicks : cellCounts;
  const index = card === AXES ? temporalTransitionAxes6(n) : n;
  const maximum = card === PATH ? Math.max(...paths.flatMap(p => p.ticks)) : Math.max(...data);
  const g = kit.plot($('trend'), { x: [0, data.length - 1], y: [0, maximum], pad: [20, 20, 12, 22] });
  const line = a => a.map((y, i) => [i, y]);
  if (card === PATH) {
    g.line(line(paths[0].ticks), P.violet, { width: 2 });
    g.line(line(paths[2].ticks), P.magenta, { width: 2 });
    g.line(line(paths[1].ticks), P.cyan, { width: 2 });
  } else g.line(line(data), P.cyan, { width: 2 });
  data.forEach((y, i) => {
    if (i === index) g.dot(i, y, P.void, 7);
    g.dot(i, y, i === index ? P.amber : P.sigma, i === index ? 5 : 3);
    g.text(i, 0, String(value(i)), P.ink, { align: 'center', dy: 14 });
  });
}

const paint = kit.painter(() => {
  trend();
  TRV.hudFit();
  sc.begin();
  const anchor = presets[card].draw();
  // Keep the marker on the anchor's sightline, in front of the solids.
  // The dark rim separates amber and cyan at antialiased edges.
  const [x, y, depth] = sc.p(anchor);
  const marker = add(anchor, scale(sc.facing(), 4 - depth));
  sc.ring(marker, { color: P.void, r: 11.5 });
  sc.bead(marker, { key: 'active', color: P.amber, r: 12 });
  handle.style.left = x + 'px';
  handle.style.top = y + 'px';
  sc.end();
}, [stage, stops, $('trend'), $('caption').parentElement, $('legend').parentElement]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
const clock = kit.clock({
  play: $('play'), label: $('tau'), max: 4,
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
  update();
}
const routes = kit.chips($('paths'), 'path', choice => {
  clock.pause();
  path = Number(choice);
  update();
});
function reset() {
  const view = card === GATE ? [-0.22, 0.87] : card === FOCUS ? [-0.52, 0.43] : [-0.53, 0.48];
  sc.view([...view, 1], 0);
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(Object.entries(presets).map(([key, p]) => [key, p.note])),
  onPick(id) {
    clock.pause();
    card = id;
    const p = presets[card];
    for (const group of stops.children) group.hidden = !p.comparisons.includes(group.dataset.compare);
    $('focusControls').hidden = id !== FOCUS;
    $('paths').hidden = id !== PATH;
    focusTarget = 42;
    path = 2;
    routes.set(path, true);
    const play = p.play && !TRV.still && (!opening || TRV.figure);
    n = play ? p.start : p.still;
    clock.rate = p.rate;
    clock.setMax(p.max, true);
    clock.set(n, true);
    Object.assign($('tick'), { min: 0, max: p.max, step: 1 });
    Object.assign($('slider'), { max: value(p.max), step: value(1) });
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
  const { sector, route, tick } = button.dataset;
  if (sector != null) {
    clock.pause();
    focusTarget = +sector;
    update();
  } else if (route != null) {
    routes.set(route);
    seek(clock.max);
  } else seek(+tick);
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = reset;
$('tick').oninput = e => seek(+e.target.value);
$('slider').oninput = e => seek(+e.target.value / value(1));
$('focusTarget').oninput = e => {
  clock.pause();
  focusTarget = +e.target.value;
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
cards.pick(cards.initial(FOCUS));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.OBSERVER_TIME_DEBUG = Object.freeze({
  get state() {
    return { card, n, focusTarget, path, value: value(n), t: clock.t, playing: clock.playing };
  },
  get audit() {
    return structuredClone({ gates, cellCounts, uniformCounts, paths, census, shells, seedLoop24,
      timelessClosedOrbit8, windowTicks, pointwiseTicks, mountMasks, zeroFromOrigin, snapshots: widths.map(w => snapshots(w)),
      finite: widths.map(isFiniteObserverWindow), rotations: words.map(rotOmega42), inverse: words.map(invRotOmega42),
      flips: words.map(kleinFlip6), noun: words.map(staticNounAxes6), axes: words.map(temporalTransitionAxes6),
      focus: words.map(s => toAttentionFoveaChart(s, s)), peripheral: words.map(unfoldedFoveaShell63) });
  },
});
