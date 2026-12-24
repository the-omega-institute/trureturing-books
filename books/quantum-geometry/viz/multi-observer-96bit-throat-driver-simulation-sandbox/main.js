// §38.54. The transition kernel uses bounded integer words only.
const range = count => Array.from({ length: count }, (_, i) => i);
const nodes = range(8);
const pack12 = (p3, n3, u6) => p3 | (n3 << 3) | (u6 << 6);
const vac = pack12(0, 0, 42);
const past3 = h => h & 7;
const now3 = h => (h >> 3) & 7;
const throat6 = h => h >> 6;
const swapXY3 = n => ((n & 1) << 1) | ((n & 2) >> 1) | (n & 4);
const swapYZ3 = n => (n & 1) | ((n & 2) << 1) | ((n & 4) >> 1);
const rotL3 = n => ((n << 1) & 7) | (n >> 2);
const popcnt3 = n => (n & 1) + ((n >> 1) & 1) + ((n >> 2) & 1);
const popcnt6 = n => popcnt3(n) + popcnt3(n >> 3);
// §38.53. Each pair selects a gate. R₄₂ cycles 0 → 1 → 3 → 0 and fixes 2.
function force(n, u) {
  let result = 0;
  for (let i = 0; i < 3; i++) {
    const next = (n >> ((i + 1) % 3)) & 1, prev = (n >> ((i + 2) % 3)) & 1;
    const mode = (u >> (2 * i)) & 3;
    result |= [0, 1, next, 1 ^ (next & prev)][mode] << i;
  }
  return result;
}
function rotate42(u) {
  const cycle = [1, 3, 2, 0];
  return cycle[u & 3] | (cycle[(u >> 2) & 3] << 2) | (cycle[u >> 4] << 4);
}

function neighborFlux(world, i, read) {
  return swapXY3(read(world[i ^ 1])) ^ swapYZ3(read(world[i ^ 2])) ^ rotL3(read(world[i ^ 4]));
}
const neighborFluxNow3 = (world, idx) => neighborFlux(world, idx, now3);
const neighborFluxFromPast3 = (worldNext, idx) => neighborFlux(worldNext, idx, past3);

function stepCell(ext, d, h) {
  if (!Number.isInteger(d) || d < 0 || d > 63) throw new RangeError('Δ ∉ [0,63]');
  const n = now3(h), u = throat6(h);
  return pack12(n, past3(h) ^ force(n, u) ^ ext, rotate42(u ^ d));
}
function invertCell(ext, d, next) {
  const n = past3(next);
  const u = rotate42(rotate42(throat6(next))) ^ d;
  return pack12(now3(next) ^ force(n, u) ^ ext, n, u);
}
function stepCubeWorld8(ctrls8, world) {
  return world.map((h, i) => stepCell(neighborFluxNow3(world, i), ctrls8[i], h));
}
function invertCubeWorld8(ctrls8, worldNext) {
  return worldNext.map((h, i) => invertCell(neighborFluxFromPast3(worldNext, i), ctrls8[i], h));
}
function compileIntentMinTax(h, extNow, extNext, targetDir3) {
  const fibers = [];
  let bestD, minTax = 7;
  for (let d = 0; d < 64; d++) {
    const first = stepCell(extNow, d, h);
    if (now3(stepCell(extNext, 0, first)) !== targetDir3) continue;
    fibers.push(d);
    const tax = popcnt6(d);
    if (tax < minTax) { bestD = d; minTax = tax; }
  }
  return { bestD, minTax, validCount: fibers.length, fibers };
}
const intents = nodes.map(target => {
  const result = compileIntentMinTax(vac, 0, 0, target);
  return { ...result, beats: Number(12n / BigInt(1 + result.minTax)) };
});

// Two child steps share the parent's old n. The resulting throat determines
// the same control in both directions, without storing the previous pair.
const childControl = subNext => throat6(subNext) ^ 42;
function stepCoupled2Layer(extMacro3, [macroH, subH]) {
  const input = now3(macroH);
  const subNext = stepCell(input, 0, stepCell(input, 0, subH));
  return [stepCell(extMacro3, childControl(subNext), macroH), subNext];
}
function invertCoupled2Layer(extMacro3, [macroNext, subNext]) {
  const input = past3(macroNext);
  return [invertCell(extMacro3, childControl(subNext), macroNext),
    invertCell(input, 0, invertCell(input, 0, subNext))];
}
const exception = compileIntentMinTax(64, 0, 0, 7);
const otherDirection = now3(stepCell(0, 0, stepCell(0, 42, 64)));
const arbitraryWorld = [123, 2730, 4095, 42, 1024, 511, 3333, 77];
const arbitraryCtrls = [63, 42, 0, 17, 33, 5, 21, 9];
const vacuum = nodes.map(() => vac);
const initialPair = [vac, 1361];
const idle = nodes.map(() => 0);
const impulse = (a, b = 0) => [a, b, 0, 0, 0, 0, 0, 0];
const mask = world => world.reduce((m, h, i) => now3(h) ? m | (1 << i) : m, 0);
function matchedBits(world, original) {
  return world.reduce((count, h, i) => {
    const delta = h ^ original[i];
    return count + 12 - popcnt6(delta) - popcnt6(delta >> 6);
  }, 0);
}
function guard(h, ext, proposal) {
  const boundary = stepCell(ext, 0, h);
  if (past3(proposal) !== now3(h)) return 'past';
  if (now3(proposal) !== now3(boundary)) return 'now';
  return 'allow';
}

const { kit, L, palette: P } = window.TRV;
const $ = id => document.getElementById(id);
const stage = $('stage'), handle = $('stageHandle');
const CONE = 'dual-observer-96bit-lightcone-and-rewind';
const WALL = 'four-kernel-firewalls-and-anti-teleport-guard';
const INTENT = 'intent-compiler-kinematic-bandwidth-dilation';
const DRIVER = 'pluggable-throat-driver-hotswap-24bit';
const LAB = 'arbitrary-96bit-multi-agent-time-reversal-lab';
const presets = {
  [CONE]: {
    max: 5, still: 5, title: ['对角光锥', 'Across the diagonal'],
    note: ['第一拍只改变喉口。第二拍信号显现，再过三拍抵达对角。', 'Only the throat changes on tick one. The signal appears on tick two and crosses three edges to Bob.'],
    trend: ['哪些节点收到信号？', 'Which nodes see the pulse?'],
  },
  [WALL]: {
    max: 3, still: 3, title: ['四道防火墙', 'Four causal guards'],
    note: ['鲍勃移至相邻的 1 号。第二拍爱丽丝的读数相同，第三拍才分开。', 'Bob moves to node 1. Alice sees the same value on tick two. The traces diverge on tick three.'],
    trend: ['爱丽丝何时看见差异？', 'When does Alice see a difference?'],
  },
  [INTENT]: {
    max: 7, still: 7, title: ['八个方向', 'Eight directions'],
    note: ['真空零场下，每个方向有八个码。环上每个亮格代表预算内的一次滴答。', 'In vacuum with zero field, eight codes reach each direction. Each bright sector buys one local beat.'],
    trend: ['每个方向还能走几拍？', 'How many beats fit each direction?'],
  },
  [DRIVER]: {
    max: 12, still: 6, title: ['42 号喉口', 'Throat 42'],
    note: ['同一喉口依次接收外部码、最小税指令和子胞反馈。手动切换时保留当前状态。', 'One port takes raw input, minimum-tax commands, then child feedback. Manual switches preserve both cells.'],
    trend: ['每拍送入哪个码？', 'Which code entered the port?'],
  },
  [LAB]: {
    max: 16, still: 8, title: ['八节点逆演', 'Eight-node reversal'],
    note: ['每个节点都有独立的控制码。逆演按相反顺序使用每拍的控制码。', 'Each node has its own control. Reversal applies the controls in reverse order.'],
    trend: ['哪些位偏离初态？', 'Which bits differ from the seed?'],
  },
};
const ids = [CONE, WALL, INTENT, DRIVER, LAB];
let card, tick, world, solo, pair, history, ctrls, dual, selected, override, raw, target, verdict;
let sweepEvidence;
const seed = () => card === LAB ? arbitraryWorld : vacuum;
const binary = (n, size) => n.toString(2).padStart(size, '0');
const hex = n => '0x' + n.toString(16).toUpperCase().padStart(2, '0');
const xyz = i => [i & 1, (i >> 1) & 1, i >> 2];
const point = i => '(' + xyz(i).join(',') + ')';

// The raw inputs leave H = 2048. Compiling q = 0 twice returns the parent
// to vacuum for the nested example without resetting either register.
const driver = () => override ?? (tick < 2 ? 'A' : tick < 4 ? 'B' : 'C');
const rawCode = () => raw ?? (override ? 22 : tick === 0 ? 1 : 7);
const direction = () => target ?? (override ? 7 : 0);
function port() {
  const mode = driver();
  if (mode === 'C') return { d: childControl(stepCoupled2Layer(0, pair)[1]) };
  if (mode === 'A') return { d: rawCode() };
  const { bestD, validCount } = compileIntentMinTax(pair[0], 0, 0, direction());
  return { d: bestD, validCount };
}
function movePair(values, command, forward) {
  if (command.mode === 'C') return (forward ? stepCoupled2Layer : invertCoupled2Layer)(0, values);
  return [(forward ? stepCell : invertCell)(0, command.d, values[0]), values[1]];
}
// Retain inputs, never a stack of earlier worlds. Rewinding computes every bit.
function advance(forward) {
  const k = forward ? tick : tick - 1;
  if (card === DRIVER) {
    if (forward) history.push({ mode: driver(), d: port().d });
    pair = movePair(pair, forward ? history[k] : history.pop(), forward);
  } else if (card !== INTENT) {
    const move = forward ? stepCubeWorld8 : invertCubeWorld8;
    let controls;
    if (card === LAB) {
      if (forward) history.push(ctrls.slice());
      controls = forward ? history[k] : history.pop();
    } else if (card === WALL) {
      solo = move(k === 0 ? impulse(2) : idle, solo);
      controls = k === 0 ? impulse(2, 2) : idle;
    } else controls = k === 0 ? impulse(22) : idle;
    world = move(controls, world);
  }
  tick += forward ? 1 : -1;
}
function recovery() {
  if (card === INTENT) return null;
  if (card === DRIVER) {
    const back = history.reduceRight((v, command) => movePair(v, command, false), pair);
    return matchedBits(back, initialPair);
  }
  let back = world;
  for (let k = tick - 1; k >= 0; k--) {
    const inputs = card === LAB ? history[k] : k ? idle : card === WALL ? impulse(2, 2) : impulse(22);
    back = invertCubeWorld8(inputs, back);
  }
  return matchedBits(back, seed());
}
const observed = () => card === WALL && !dual ? solo : world;

const text = (id, value) => { $(id).textContent = value; };
const codes = range(64);
const firstTick = codes.map(d => stepCubeWorld8(impulse(d), vacuum).map(now3));
const publicStates = new Set(firstTick.map(ns => ns.join(', ')));
const zeros = firstTick.filter(ns => ns.every(n => n === 0)).length;
const collapse = firstTick.length + ' → ' + publicStates.size;
text('firstTickCounts', collapse);
text('firstTickVector', '(' + [...publicStates].join('), (') + ')');
const count = () => card === INTENT ? L('方向', 'Target') : L('拍', 'Tick');
function report(caption, result, legend, rows, detail) {
  text('caption', caption);
  text('stageResult', result);
  $('legend').innerHTML = legend.map(([color, name]) => '<span><i class="sw box ' + color + '"></i>' + name + '</span>').join('');
  $('readouts').innerHTML = rows.map(([label, value], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + value + '</dd></div>').join('');
  text('detail', detail);
}
// shell.js applies data-aria-en on DOMContentLoaded and before language callbacks.
function localizeControls() {
  for (const button of document.querySelectorAll('.tbtn[aria-label], #resetView')) button.title = button.getAttribute('aria-label');
  for (const option of $('mode').options) {
    option.text = option.value + ' · ' + L(option.dataset.zh, option.dataset.en);
  }
}
function render() {
  const current = observed(), ns = current.map(now3);
  const config = presets[card];
  $('guardSummary').hidden = card !== WALL;
  $('stageResult').className = card === INTENT && intents[tick].beats < 6 ? 'c-mg' : 'c-cy';
  text('stageTitle', L(...config.title) + ' · ' + count() + ' ' + tick);
  text('trendTitle', L(...config.trend));
  text('trendValue', tick + ' / ' + config.max);
  text('dialLabel', count());
  text('position', card === INTENT ? tick + ' · ' + point(tick) : tick + ' / ' + config.max);
  $('dial').value = $('tick').value = tick;
  for (const button of $('ticks').children) {
    button.setAttribute('aria-pressed', +button.dataset.stop === tick);
    button.title = count() + ' ' + button.dataset.stop;
  }
  $('back').disabled = tick === 0;
  $('step').disabled = tick === config.max;
  handle.title = L('左右拖动或按方向键', 'Drag left or right or use arrow keys') + ' · ' + count() + ' ' + tick;
  const inverse = L('逆演复原位数', 'Bits recovered by inverse');
  const vector = L('各节点的现在', 'Present at nodes 0–7');
  if (card === CONE) {
    const wave = [L('真空', 'Vacuum'), L('喉口已变，边界未变', 'Throat changed, boundary unchanged'),
      'Alice · 0', '{1, 2, 4}', '{3, 5, 6} → ' + [3, 5, 6].map(i => ns[i]).join(', '), 'Bob · 7'];
    report('t=1 Δ₀=22 · t>1 Δ₀=0 · ' + wave[tick], hex(mask(world)) + '   Alice ' + ns[0] + '   Bob ' + ns[7],
      [['cy', L('公开场与波前', 'Field & front')], ['vi', L('喉口', 'Throat')], ['dm', L('晶格', 'Lattice')], ['am', L('当前拍', 'Tick')]],
      [[inverse, recovery() + ' / 96'], ['Alice · 0 ' + point(0), ns[0]], ['Bob · 7 ' + point(7), ns[7]],
        [L('爱丽丝的喉口', 'Alice’s throat'), binary(throat6(world[0]), 6)], [vector, ns.join(' ')]],
      L('掩码的最低位对应 0 号节点。', 'The low bit of the mask belongs to node 0.'));
  } else if (card === WALL) {
    const a = now3(solo[0]), b = now3(world[0]);
    const h = current[0], ext = neighborFluxNow3(current, 0);
    const past = new Set(codes.map(d => past3(stepCell(ext, d, h))));
    const locked = past.size === 1 && past.has(now3(h));
    text('guardSummary', (locked ? 'p′₃ = n₃ = ' + now3(h) + L(' · 0 自由位', ' · 0 free bits') : 'p′₃ ≠ n₃') +
      '\n' + L('首拍', 'T1') + ' · ' + collapse + ' · n′₃ = 0 (' + zeros + ' / ' + codes.length + ')');
    text('verdict', verdict === 'past' ? L('因果锁拦截 · past′ 必须等于 now', 'Causal lock blocked the write · past′ must equal now') :
      verdict === 'now' ? L('边界锁拦截 · 当拍输出已定', 'Boundary lock blocked the write · output already fixed') :
      L('仅本地喉口可写，每拍最多一条棱。', 'Only the local port accepts input. Signals travel at most one edge per tick.'));
    const comparison = a === b ? a + ' = ' + b : a + ' ⊕ ' + b + ' = ' + (a ^ b) + ' ≠ 0';
    report('t=1 Δ=(2, ' + (dual ? 2 : 0) + ') · t>1 Δ=(0, 0)', 'Alice · T' + tick + ' · ' + comparison,
      [['cy', L('公开场', 'Field')], ['vi', L('喉口', 'Throat')], ['mg', L('防火墙', 'Guards')], ['am', L('当前拍', 'Tick')]],
      [[L('他者引起的差异', 'Deflection from Bob'), a ^ b], ['Alice', a], ['Alice + Bob', b], [vector, ns.join(' ')]],
      L('两次实验都读取 0 号。鲍勃只向 1 号喉口输入 2。', 'Both readings are at node 0. Bob injects 2 only at node 1.'));
  } else if (card === INTENT) {
    const { bestD, minTax, validCount, fibers, beats } = intents[tick];
    $('fibers').innerHTML = fibers.map(d => '<span' + (d === bestD ? ' class="best"' : '') + '>' + binary(d, 6) + '</span>').join('');
    report('2688 → ' + point(tick) + ' · Δ = ' + bestD, '⌊12 / (1 + ' + minTax + ')⌋ = ' + beats,
      [['cy', '12 / 6'], ['mg', '4 / 3'], ['dm', L('基准', 'Baseline')], ['am', L('目标', 'Target')]],
      [[L('固有时滴答', 'Proper-time beats'), beats + ' / 12'], [L('最小翻转数', 'Minimum flips'), minTax],
        [L('最优码', 'Best code'), bestD + ' · ' + binary(bestD, 6)], [L('同向码', 'Valid codes'), validCount + ' / 64']],
      L('真空零场下，每个方向有八个码。换成 H = 64，方向 7 有 ', 'Vacuum at zero field gives eight codes per direction. For H = 64, target 7 has ') +
        exception.validCount + L(' 个码。', ' codes. ') + 'Δ = ' + exception.bestD + ' → 7 (' +
        L('代价 ', 'cost ') + exception.minTax + '), Δ = 42 → ' + otherDirection + '.');
  } else if (card === DRIVER) {
    const mode = driver();
    $('mode').value = mode;
    for (const button of $('drivers').children) button.setAttribute('aria-pressed', button.dataset.mode === mode);
    $('external').hidden = mode === 'C';
    $('drive').max = mode === 'A' ? 63 : 7;
    $('drive').value = mode === 'A' ? rawCode() : direction();
    text('driveLabel', mode === 'A' ? L('外部码', 'Raw code') : L('目标方向', 'Target direction'));
    text('driveValue', $('drive').value);
    const subTicks = history.filter(h => h.mode === 'C').length * 2;
    const commands = [];
    if (tick) commands.push([L('本拍指令', 'applied') + ' Δ', history.at(-1).d]);
    const preview = port();
    commands.push([L('下拍预览', 'next') + ' Δ', preview.d]);
    const caption = commands.map(([label, d]) => label + ' = ' + d).join(' · ');
    const regime = mode === 'A' ? L('I · 外部 6 位直驱', 'I · Raw 6-bit input') :
      mode === 'B' ? L('II · 最小税编译', 'II · Min-tax compiler') + ' · q=' + direction() + ' · |F|=' +
        preview.validCount :
        L('III · 24 位母子回路 2×', 'III · 24-bit loop 2×');
    const recovered = recovery() + ' / 24';
    report(regime + '\n' + caption, '(' + pair.join(', ') + ') · ' + L('逆演 ', 'Inverse ') + recovered,
      [['vi', L('母子寄存器', 'Parent & child')], ['dm', L('零位', 'Zero')], ['am', L('当前拍', 'Tick')]],
      [[inverse, recovered], ...commands.map(([label, d]) => [label, d + ' · ' + binary(d, 6)]),
        [L('外层', 'Outer'), binary(pair[0], 12)], [L('子胞', 'Inner'), binary(pair[1], 12)],
        [L('子胞累计拍数', 'Inner ticks'), subTicks]],
      L('已用驱动', 'Drivers used') + ' · ' + (history.map(h => h.mode).join(' ') || '∅'));
  } else {
    text('ctrlValue', ctrls[selected] + ' · ' + binary(ctrls[selected], 6));
    $('ctrl').value = ctrls[selected];
    const same = matchedBits(world, arbitraryWorld);
    const recovered = (sweepEvidence?.verified ?? recovery()) + ' / 96';
    const result = sweepEvidence ? '0 → ' + config.max + ' → 0   ·   ' : L('逆演', 'Inverse') + '   ';
    const detail = sweepEvidence ? count() + ' ' + config.max + ' · ' + sweepEvidence.words.join(' ') + ' · ' + recovered :
      L('控制码从下一步生效。', 'Control changes take effect on the next step.');
    report('H' + selected + ' = ' + binary(world[selected], 12), result + recovered,
      [['cy', L('相同', 'Match')], ['dm', L('不同', 'Changed')], ['vi', L('喉口', 'Throat')], ['am', L('选中', 'Selected')]],
      [[L('当前与初态相同', 'Bits matching the seed now'), same + ' / 96'], [inverse, recovered],
        [L('八个控制码', 'Eight controls'), ctrls.join(' ')], [L('八个字', 'Eight words'), world.join(' ')]],
      detail);
  }
  paint();
}

const { add, scale } = kit.v3;
const camera = [-0.56, 0.48, 1];
const origin = [0, 0, 0], zAxis = [0, 0, 1];
const vertices = nodes.map(i => xyz(i).map(c => c * 2 - 1));
const orbit = (angle, r, z = 0) => [r * Math.cos(angle), r * Math.sin(angle), z];
const stageTop = stage.querySelector('.hud-tl'), stageBottom = stage.querySelector('.hud-bl');
let picks = [];

// Fit the cube to the free rectangle between the measured HUDs, even in a
// short chapter iframe. Use the same transform for meshes and pointer anchors.
function frame() {
  const top = TRV.thumbMode ? 0 : stageTop.offsetTop + stageTop.offsetHeight + 6;
  const bottom = TRV.thumbMode ? sc.H : stageBottom.offsetTop - 6;
  const down = origin.map((_, i) => (sc.p(xyz(1 << i))[1] - sc.cy) / sc.unit);
  const offset = scale(down, ((top + bottom) / 2 - sc.cy) / sc.unit);
  const projected = vertices.map(sc.p);
  const extent = (axis, center) => Math.max(...projected.map(p => Math.abs(p[axis] - center))) / sc.unit;
  const isDial = card === DRIVER;
  const rx = isDial ? 1.48 : extent(0, sc.cx) * 1.39;
  const ry = isDial ? 1.48 : extent(1, sc.cy) * 1.39;
  const unit = Math.min((sc.W - 12) / (2 * rx), (bottom - top) / (2 * ry)) * sc.cam.zoom;
  const size = unit / sc.unit;
  return { top, bottom, unit, size, at: p => add(offset, scale(p, size)) };
}

// Three separated, chamfered register plates per cell.
const rim = [[-0.76,-1],[0.76,-1],[1,-0.76],[1,0.76],[0.76,1],[-0.76,1],[-1,0.76],[-1,-0.76]];
const faces = [nodes.slice().reverse(), nodes.map(i => i + 8),
  ...nodes.map(i => [i, (i + 1) % 8, (i + 1) % 8 + 8, i + 8])];
function plates(key, center, r, color) {
  for (const j of [-1, 0, 1]) {
    const points = [-1, 1].flatMap(side => rim.map(([x, y]) =>
      add(center, scale([x, y, j * 0.63 + side * 0.27], r))));
    sc.poly(key + ':' + j, { vertices: points, faces }, { color: j === 0 ? P.dim : color, edges: false });
  }
}
function arc(key, r, z, start, length, radius, color, f) {
  const points = range(13).map(i => f.at(orbit(start + length * i / 12, r, z)));
  sc.tube(key, points, { r: radius * f.size, color, sides: 12 });
}
function sectors(f, key, r, z, active, color) {
  const interval = kit.TAU / 12;
  for (let k = 0; k < 12; k++) {
    arc(key + k, r, z, k * interval, interval * 0.86, r * 0.09, active(k) ? color : P.dim, f);
  }
}
function drawPort(f) {
  const countC = history.filter(h => h.mode === 'C').length;
  const outer = tick * kit.TAU / 12, inner = 2 * countC * kit.TAU / 12;
  sectors(f, 'macro', 1.27, 0, i => pair[0] & (1 << i), P.violet);
  sectors(f, 'micro', 0.76, 0, i => pair[1] & (1 << i), P.violet);
  plates('throat', f.at(origin), 0.34 * f.size, P.violet);
  const cursor = f.at(orbit(outer, 1.27, 0.13));
  const sub = f.at(orbit(inner, 0.76, 0.09));
  sc.bead(sub, { key: 'inner', color: P.ink, r: f.unit * 0.067 / sc.lw });
  sc.tube('port', [cursor, sub, f.at([0, 0, 0.35])], { color: driver() === 'C' ? P.violet : P.dim, r: f.size * 0.022 });
  return cursor;
}
const rateColor = beats => beats >= 6 ? P.cyan : P.magenta;
function nodeColor(i) {
  if (card === INTENT) return P.dim;
  if (card === LAB) return world[i] === arbitraryWorld[i] ? P.cyan : P.dim;
  return now3(observed()[i]) ? P.cyan : P.dim;
}
// A dark keyline separates amber from cyan, even when the camera projects
// the selected cell over a lit neighbor or the arrow across a clock sector.
function highlight(center, radius, start) {
  const cv = sc.overlay(), dpr = TRV.fitCanvas(cv), ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, sc.W, sc.H);
  if (!center) return;
  const [x, y] = sc.p(center);
  const r = Math.max(24, radius * sc.unit * 1.65);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, kit.TAU);
  if (start) {
    const [a, b] = sc.p(start);
    const angle = Math.atan2(y - b, x - a);
    const length = Math.hypot(x - a, y - b) - r;
    if (length > 12) {
      ctx.save();
      ctx.translate(a, b);
      ctx.rotate(angle);
      ctx.moveTo(0, 0);
      ctx.lineTo(length, 0);
      ctx.moveTo(length - 9, -5);
      ctx.lineTo(length, 0);
      ctx.lineTo(length - 9, 5);
      ctx.restore();
    }
  }
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.lineWidth = 7;
  ctx.strokeStyle = TRV.css('--tr-void-deep');
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = P.amber;
  ctx.stroke();
}
function drawCube(f) {
  const intent = card === INTENT;
  const span = intent ? 1 : 0.91;
  const centers = vertices.map(p => f.at(scale(p, span)));
  const focus = card === CONE ? [0, 0, 0, 1, 3, 7][tick] :
    card === WALL ? (dual && tick === 2 ? 1 : 0) : intent ? tick : selected;
  const radius = (intent ? 0.24 : 0.45) * f.size;
  const current = observed();
  for (const i of nodes) {
    for (const bit of [1, 2, 4]) {
      if (i & bit) continue;
      const j = i ^ bit;
      const sent = !intent && card !== LAB && (past3(current[i]) || past3(current[j]));
      const color = sent ? P.cyan : P.dim;
      sc.tube('link' + i + j, [centers[i], centers[j]], { r: (sent ? 0.037 : 0.015) * f.size, color });
      if (sent) sc.ring(scale(add(centers[i], centers[j]), 0.5),
        { color, normal: xyz(bit), r: f.unit * 0.065 / sc.lw });
    }
    plates('cell' + i, centers[i], radius, nodeColor(i));
    if (!intent) {
      // Six lamps on the upper plate expose even a gauge-only throat write.
      for (const k of range(6)) {
        const p = add(centers[i], scale([(k % 3 - 1) * 0.5, k < 3 ? -0.28 : 0.28, 0.94], radius));
        sc.bead(p, { key: i + '/' + k, glow: 0, color: throat6(current[i]) & (1 << k) ? P.violet : P.faint,
          r: radius * sc.unit * 0.092 / sc.lw });
      }
    }
  }
  if (intent) {
    const { beats } = intents[tick];
    sectors(f, 'clock', 0.94, 0, i => i < beats, rateColor(beats));
  } else if (card === WALL && (verdict || tick === 1)) {
    sc.circle(centers[0], sc.facing(), radius * 1.65, { color: P.magenta, width: 3, fade: false });
  }
  if (intent || card === LAB) highlight(centers[focus], radius, intent && f.at(origin));
  picks = centers.map(c => add(c, scale(sc.facing(), radius * 1.6)));
  const shown = [];
  for (const i of [focus, 0, 7, 1, 2, 3, 4, 5, 6]) {
    const [x, y] = sc.p(picks[i]);
    if (shown.some(([a, b]) => Math.abs(a - x) < 48 && Math.abs(b - y) < 44)) continue;
    if (x < 20 || x > sc.W - 20 || y < f.top + 20 || y > f.bottom - 20) continue;
    shown.push([x, y]);
    if (!TRV.thumbMode && (i !== focus || TRV.still)) sc.tag('node' + i, picks[i], String(i), 'num node');
  }
  return picks[focus];
}
function draw() {
  drawTrend();
  // In embeds kit.solid handles offscreen card requests and parks the updated frame.
  if (!TRV.embed && !stageVisible()) return;
  sc.begin();
  const f = frame();
  if (card !== INTENT && card !== LAB && stage.querySelector('.solid-overlay')) highlight(null);
  picks = [];
  const anchor = card === DRIVER ? drawPort(f) : drawCube(f);
  if (card === DRIVER) {
    sc.bead(anchor, { key: 'rim', r: 9, color: P.void });
    sc.bead(add(anchor, scale(sc.facing(), 9 * sc.lw / sc.unit)), { key: 'cursor', r: 6, color: P.amber });
  }
  const [x, y] = sc.p(anchor);
  handle.style.left = kit.clamp(x, 20, sc.W - 20) + 'px';
  handle.style.top = kit.clamp(y, f.top + 20, f.bottom - 20) + 'px';
  handle.textContent = card === DRIVER ? driver() : picks.indexOf(anchor);
  sc.end();
}

function drawTrend() {
  const cv = $('trend');
  if (!cv.clientWidth) return;
  const dpr = TRV.fitCanvas(cv);
  const ctx = cv.getContext('2d'), w = cv.clientWidth, h = cv.clientHeight;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const columns = card === LAB ? 8 : presets[card].max + 1;
  const dx = (w - 20) / columns;
  let a = vacuum, b = vacuum;
  for (let i = 0; i < columns; i++) {
    const x = 10 + i * dx;
    const mark = (row, n, color) => {
      const dy = (h - 23) / n;
      ctx.fillStyle = color;
      ctx.fillRect(x + 2, h - 17 - (row + 1) * dy, dx - 4, Math.max(1, dy - 1));
    };
    if (card === CONE) {
      for (const j of nodes) mark(j, 8, now3(a[j]) ? P.cyan : P.faint);
      a = stepCubeWorld8(i ? idle : impulse(22), a);
    } else if (card === WALL) {
      mark(now3(a[0]), 8, P.ink);
      mark(now3(b[0]), 8, P.cyan);
      a = stepCubeWorld8(i ? idle : impulse(2), a);
      b = stepCubeWorld8(i ? idle : impulse(2, 2), b);
    } else if (card === INTENT) {
      for (let j = 0; j < intents[i].beats; j++) mark(j, 12, rateColor(intents[i].beats));
    } else if (card === DRIVER) {
      const code = history[i - 1]?.d;
      if (code != null) for (let j = 0; j < 6; j++) mark(j, 6, code & (1 << j) ? P.violet : P.dim);
    } else {
      const diff = world[i] ^ arbitraryWorld[i];
      for (let j = 0; j < 12; j++) mark(j, 12, diff & (1 << j) ? P.dim : P.cyan);
    }
    const active = i === (card === LAB ? selected : tick);
    ctx.fillStyle = ctx.strokeStyle = active ? P.amber : P.ink;
    if (active) ctx.strokeRect(x + 0.5, 3.5, dx - 1, h - 19);
    ctx.font = '11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(i, x + dx / 2, h - 3);
  }
}

const paint = kit.painter(draw, [stage, stageTop, stageBottom, $('trend')]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint, yaw: camera[0], pitch: camera[1] });
function stageVisible() {
  const r = stage.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
}
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
// A book iframe can be outside the parent viewport even when its own stage fills it.
let inView = !TRV.embed || !window.IntersectionObserver;
let playOnEntry = false;
const discreteTick = Math.round;
function update(t) {
  playOnEntry = false;
  const next = discreteTick(t);
  if (!clock.playing && t !== next) clock.set(next, true);
  $('tick').value = next;
  if (tick === next) return;
  sweepEvidence = null;
  while (tick !== next) advance(tick < next);
  verdict = '';
  render();
}
const clock = kit.clock({ play: $('play'), label: $('tau'), range: $('tick'), rangeStep: 1, max: 5, rate: 1.5, keys: false,
  format: (t, max) => discreteTick(t) + ' <small>/ ' + max + '</small>', onChange: update });
function pauseOffscreen() {
  clock.pause();
  if (clock.t < clock.max && !TRV.still && !reducedMotion.matches) playOnEntry = 'resume';
}
if (window.IntersectionObserver) {
  new IntersectionObserver(entries => {
    const entry = entries.at(-1);
    inView = TRV.embed ? entry.intersectionRatio >= 0.5 : entry.isIntersecting;
    if (inView) {
      if (!TRV.embed) paint();
      if (playOnEntry === 'resume' && !reducedMotion.matches) clock.play();
    } else if (clock.playing) pauseOffscreen();
  }, { threshold: [0, 0.5] }).observe(stage);
}
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    playOnEntry = false;
    clock.pause();
  }
});
function seek(t) {
  clock.pause();
  clock.set(t);
}
kit.keys({ ' ': clock.toggle, ArrowRight: () => seek(tick + 1), ArrowLeft: () => seek(tick - 1),
  Home: () => seek(0), End: () => seek(clock.max) });
const sources = kit.chips($('sources'), 'dual', value => {
  dual = value === '1';
  verdict = '';
  render();
});
for (const i of nodes) $('node').add(new Option(i + ' · ' + point(i), i));
const home = (ms = 220) => sc.view(card === DRIVER ? [-0.56, 1, 1] : camera, ms);
let opening = true;
const cards = kit.cards($('presets'), {
  presets, notes: Object.fromEntries(ids.map(id => [id, presets[id].note])),
  noteEl: $('presetNote'), tour: $('tour'),
  onPick(id) {
    clock.pause();
    playOnEntry = false;
    sweepEvidence = null;
    card = id;
    tick = 0;
    world = seed().slice();
    solo = vacuum.slice();
    pair = initialPair.slice();
    history = [];
    ctrls = arbitraryCtrls.slice();
    selected = 0;
    $('node').value = selected;
    dual = true;
    sources.set(1, true);
    override = raw = target = undefined;
    verdict = '';
    $('audit').hidden = card !== WALL;
    $('compiler').hidden = card !== INTENT;
    $('bench').hidden = card !== DRIVER;
    $('agents').hidden = card !== LAB;
    home(opening ? 0 : 250);
    const config = presets[id];
    $('drivers').hidden = card !== DRIVER;
    $('sweep').hidden = card !== LAB;
    const stops = card === DRIVER ? [] : card === LAB ? [0, 8, config.max] : range(config.max + 1);
    $('ticks').replaceChildren(...stops.map(n => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.dataset.stop = n;
      button.textContent = (card === INTENT ? 'q' : 't') + n;
      button.onclick = () => seek(n);
      return button;
    }));
    $('dial').max = config.max;
    clock.setMax(config.max, true);
    if ((opening && !TRV.embed) || TRV.still || reducedMotion.matches) {
      clock.set(config.still, true);
      update(config.still);
    } else {
      clock.set(0, true);
      render();
      if (opening) {
        // Register once. A seek, new selection or reduced motion cancels the pending start.
        playOnEntry = 'open';
        kit.autoplay({
          get playing() { return clock.playing; },
          play() { if (playOnEntry === 'open' && !reducedMotion.matches) clock.play(); },
          pause: pauseOffscreen,
        }, stage);
      } else if (inView && stageVisible()) clock.play();
      else playOnEntry = 'resume';
    }
    opening = false;
  },
});
$('stops').addEventListener('click', e => {
  if (e.detail > 0 && e.target.closest('button')) stage.focus({ preventScroll: true });
});
$('dial').oninput = e => seek(+e.target.value);
$('rew').onclick = () => seek(0);
$('step').onclick = () => seek(tick + 1);
$('back').onclick = () => seek(tick - 1);
$('resetView').onclick = () => home();
for (const field of ['past', 'now']) {
  $(field).onclick = () => {
    clock.pause();
    const input = observed(), h = input[0], ext = neighborFluxNow3(input, 0);
    const proposal = stepCell(ext, tick ? 0 : 2, h) ^ (field === 'past' ? 1 : 8);
    verdict = guard(h, ext, proposal);
    render();
  };
}
function setMode(value) {
  if (TRV.figure) return;
  clock.pause();
  playOnEntry = false;
  sweepEvidence = null;
  override = value;
  render();
}
$('mode').onchange = e => setMode(e.target.value);
for (const button of $('drivers').children) button.onclick = () => setMode(button.dataset.mode);
$('drive').oninput = e => {
  if (driver() === 'A') raw = +e.target.value;
  else target = +e.target.value;
  render();
};
function selectNode(i) {
  selected = i;
  $('node').value = i;
  render();
}
$('node').onchange = e => selectNode(+e.target.value);
$('ctrl').oninput = e => {
  ctrls[selected] = +e.target.value;
  sweepEvidence = null;
  render();
};
$('sweep').onclick = () => {
  seek(0);
  const initial = world.slice();
  seek(presets[LAB].max);
  const words = world.slice();
  seek(0);
  sweepEvidence = { words, verified: matchedBits(world, initial) };
  render();
};

let drag, pointer;
handle.onpointerdown = e => {
  clock.pause();
  handle.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, start: tick };
};
handle.onpointermove = e => {
  if (!drag || !handle.hasPointerCapture(e.pointerId)) return;
  const distance = e.clientX - drag.x + drag.y - e.clientY;
  const stride = kit.clamp(sc.W * 0.65 / clock.max, 14, 44);
  seek(drag.start + Math.round(distance / stride));
};
handle.onlostpointercapture = () => { drag = null; };
handle.onkeydown = e => {
  const dest = { ArrowLeft: tick - 1, ArrowDown: tick - 1, ArrowRight: tick + 1, ArrowUp: tick + 1, Home: 0, End: clock.max };
  if (!(e.key in dest)) return;
  e.preventDefault();
  seek(dest[e.key]);
};
handle.onclick = e => { if (e.detail === 0) seek(tick === clock.max ? 0 : tick + 1); };
stage.addEventListener('pointerdown', e => {
  pointer = e.target === handle ? null : [e.clientX, e.clientY];
});
stage.addEventListener('pointerup', e => {
  if (!pointer || Math.hypot(e.clientX - pointer[0], e.clientY - pointer[1]) > 5) return;
  if (card !== INTENT && card !== LAB) return;
  const i = sc.nearest(e, picks, 26);
  if (i !== -1) card === INTENT ? seek(i) : selectNode(i);
});
stage.addEventListener('keydown', e => {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
  const key = e.key.toLowerCase(), { yaw, pitch, zoom } = sc.cam;
  const delta = { a: [0.18, 0], d: [-0.18, 0], w: [0, 0.15], s: [0, -0.15] }[key];
  if (delta) sc.view([yaw + delta[0], kit.clamp(pitch + delta[1], -1.5, 1.5), zoom], 150);
  else if (['+', '=', '-'].includes(key)) sc.view([yaw, pitch, kit.clamp(zoom * (key === '-' ? 1 / 1.12 : 1.12), 0.6, 2.6)], 150);
  else if (key === 'r') home();
  else return;
  e.preventDefault();
});

const appEl = $('app'), drawerEl = $('drawer'), infoBtn = $('infoBtn'), closeBtn = $('closeInfo');
const focusable = 'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])';
$('evidence').addEventListener('keydown', e => {
  if (!e.altKey && !e.ctrlKey && !e.metaKey && (e.key === ' ' || e.key === 'Enter') &&
      e.target.closest && e.target.closest('summary')) e.stopPropagation();
});
let cloneToSource = new WeakMap();
function syncEvidence() {
  const evidence = $('drawerEvidence');
  const active = document.activeElement;
  const restore = !drawerEl.hidden && evidence.contains(active);
  const activeSrc = restore ? cloneToSource.get(active) : null;
  const gid = restore && active.dataset ? active.dataset.leanGid : '';
  const nextCloneToSource = new WeakMap(), sourceToClone = new Map();
  const boxes = [...$('evidence').querySelectorAll(':scope > .lean')].map(box => {
    const copy = box.cloneNode(true);
    const sourceNodes = [box, ...box.querySelectorAll('*')];
    const copyNodes = [copy, ...copy.querySelectorAll('*')];
    copyNodes.forEach((copyNode, i) => {
      const srcNode = sourceNodes[i];
      nextCloneToSource.set(copyNode, srcNode);
      sourceToClone.set(srcNode, copyNode);
    });
    copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    copy.querySelectorAll('details').forEach(el => { el.open = true; });
    return copy;
  });
  cloneToSource = nextCloneToSource;
  evidence.replaceChildren(...boxes);
  if (restore) {
    const target = (activeSrc && sourceToClone.get(activeSrc)) ||
      (gid ? evidence.querySelector(`[data-lean-gid="${CSS.escape(gid)}"]`) : null);
    if (target && target.isConnected) target.focus({ preventScroll: true });
    if (!drawerEl.contains(document.activeElement)) closeBtn.focus();
  }
}
syncEvidence();
infoBtn.addEventListener('click', syncEvidence);
new MutationObserver(() => {
  if (!drawerEl.hidden) syncEvidence();
}).observe($('evidence'), { childList: true, subtree: true, characterData: true, attributes: true });
const drawer = TRV.drawer({ drawer: drawerEl, open: infoBtn, close: closeBtn });
function syncDrawerModal() {
  const wasInert = appEl.inert;
  appEl.inert = !drawerEl.hidden;
  if (appEl.inert) {
    appEl.setAttribute('aria-hidden', 'true');
  } else {
    appEl.removeAttribute('aria-hidden');
    // The shell tries to restore focus while the opener is still inert.
    if (wasInert && (document.activeElement === document.body || drawerEl.contains(document.activeElement))) infoBtn.focus();
  }
}
new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();
document.addEventListener('keydown', e => {
  if (drawerEl.hidden || e.key !== 'Tab' || e.altKey || e.ctrlKey || e.metaKey) return;
  const targets = [...drawerEl.querySelectorAll(focusable)]
    .filter(el => el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length &&
      getComputedStyle(el).visibility === 'visible');
  const first = targets[0] || closeBtn, last = targets.at(-1) || closeBtn;
  if (!drawerEl.contains(document.activeElement) || document.activeElement === (e.shiftKey ? first : last)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
}, true);
infoBtn.addEventListener('click', () => clock.pause());
drawerEl.addEventListener('keydown', e => {
  if (e.key.toLowerCase() === 'e' && !e.altKey && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    drawer.close();
  }
});
kit.keys({ e: () => { if (!TRV.figure) infoBtn.click(); },
  ...Object.fromEntries(ids.map((id, i) => [i + 1, () => cards.pick(id)])) });
document.addEventListener('DOMContentLoaded', localizeControls);
TRV.onLang(localizeControls);
TRV.onLang(render);
cards.pick(cards.initial(CONE));
window.TRV_THUMB = async () => { cards.pick(CONE); await kit.ready(); paint.now(); };
window.MULTI96_DEBUG = Object.freeze({
  pack12, stepCell, swapXY3, swapYZ3, rotL3, neighborFluxNow3, neighborFluxFromPast3, stepCubeWorld8, invertCubeWorld8,
  compileIntentMinTax, stepCoupled2Layer, invertCoupled2Layer, guard,
  get state() {
    const recoveredBits = recovery();
    return structuredClone({ card, tick, t: clock.t, playing: clock.playing, world, solo, pair, mode: driver(), history,
      selected, ctrls, dual, verdict, intent: intents[tick], recovered: recoveredBits, recoveredBits });
  },
});
