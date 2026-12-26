'use strict';
const { kit, L, palette: P } = window.TRV;
const $ = id => document.getElementById(id);
const seq = n => Array.from({ length: n }, (_, i) => i);
const sum = a => a.reduce((s, x) => s + x, 0);
const TAU = Math.PI * 2;
const smooth = t => t * t * (3 - 2 * t);
const types = ['kleinCell', 'logicTower', 'spaceBrick', 'polarity'];
const sizes = [2 ** 3 * 2, 2 ** (2 ** 2), 2 ** 3, 2];
const offsets = sizes.map((_, i) => sum(sizes.slice(0, i)));
const total = sum(sizes);
const colors = ['cyan', 'violet', 'magenta', 'sigma'];
const tone = i => P[colors[i]];

function decodeOntology42(i) {
  const block = offsets.findLastIndex(start => start <= i);
  return { type: types[block], local: i - offsets[block] };
}
function encodeOntology42({ type, local }) {
  return offsets[types.indexOf(type)] + local;
}
const records = seq(total).map(i => {
  const item = decodeOntology42(i);
  return { ...item, back: encodeOntology42(item) };
});
const group = i => types.indexOf(records[i].type);
// §38.51.3 swaps bit 4 below address 32. Mask selectors stay in physical order.
const slabType = offsets.map(i => group(i < 32 ? i ^ 16 : i));
const passed = records.filter((item, i) => item.back === i).length;

const capacity = d => 2 ** d * 2;
const kleinCellToLogicGate = ({ corner, polarity }) => corner + 8 * polarity;
const logicGateToKleinCell = gate => ({ corner: gate & 7, polarity: gate >> 3 });
const gateNames = ['0', 'NOR', '¬a ∧ b', '¬a', 'a ∧ ¬b', '¬b', 'XOR', 'NAND',
  'AND', 'XNOR', 'b', 'a → b', 'a', 'b → a', 'OR', '1'];
const gates = seq(sizes[1]).map(gate => {
  const cell = logicGateToKleinCell(gate);
  const outputs = seq(4).map(row => (gate >> row) & 1);
  return { name: gateNames[gate], hex: '0x' + gate.toString(16).toUpperCase(), cell,
    outputs, back: kleinCellToLogicGate(cell) };
});

const coord = i => [i % 4, (i >> 2) % 4, i >> 4];
const bit = i => 1n << BigInt(i);
const hex = n => '0x' + n.toString(16).toUpperCase().padStart(16, '0');
const tile = seq(64).map(coord);
const masks = [0n, 0n, 0n, 0n];
tile.forEach(([x, y, z], i) => {
  if (z < 2) masks[z] |= bit(i);
  else if (z === 2 && y < 2) masks[2] |= bit(i);
  else if (z === 2 && y === 2 && x < 2) masks[3] |= bit(i);
});
const prefix = masks.reduce((a, b) => a | b);
// At step k the low k bits have cleared. The next carry is still pending.
const ripple = [prefix];
for (let i = 0; i < total; i++) {
  const rest = ripple[i] ^ bit(i);
  ripple.push(i + 1 === total ? rest | bit(i + 1) : rest);
}
const groups = [sizes[0] + sizes[3], sizes[1] + sizes[2]];
const half = sum(groups) / 2;
const pairType = [];
for (const b of [0, 3, 1, 2]) pairType.push(...Array(sizes[b] / 2).fill(b));

const [ASSEMBLY, LOCK, STAIR, SPLIT, INSPECT] = [...$('presets').querySelectorAll('[data-preset]')].map(b => b.dataset.preset);
const presets = {
  [ASSEMBLY]: { panel: 'assembly', max: 100, start: 0, still: 18, play: false, rate: 16, step: 5,
    note: ['两个 16 分属微胞和逻辑塔。合上四块，格数始终是 42。', 'The two 16s are cells and gates. Moving the blocks leaves the total at 42.'] },
  [LOCK]: { panel: 'lock', max: 15, start: 0, still: 7, play: false, rate: 2, step: 1,
    note: ['左侧每个角有两极，右侧每个点是一张真值表。仅在三维时一一配对。', 'Each corner on the left has two poles. Only in three dimensions do they match all the truth tables on the right.'] },
  [STAIR]: { panel: 'stair', max: total, start: 0, still: 0, play: false, rate: 7, step: 1,
    note: ['进位依次熄灭四层的低位，最后只留下 (2,2,2)。', 'The carry clears each occupied bit in order. Only (2,2,2) remains.'] },
  [SPLIT]: { panel: 'split', max: half - 1, start: 0, still: 4, play: false, rate: 3, step: 1,
    note: ['直径两端总相差 21。每个半环分得 9 格与 12 格。', 'Opposite cells stay 21 places apart. Each semicircle contains nine cells from one group and twelve from the other.'] },
  [INSPECT]: { panel: 'inspect', max: total - 1, start: 0, still: 21, play: false, rate: 6, step: 1,
    note: ['同一颜色的地址共享类型。局部编号加回起点，就回到原地址。', 'Each color has its own type. Add its starting offset to the local index to recover the address.'] }
};
let card = ASSEMBLY, d = 3, form = 2, slab = -1, plane = false;
let entrance = 1, tween, targets = [];
const cv = $('cv');
const paint = kit.painter(draw, [$('stage'), $('track')]);
const clock = kit.clock({ range: $('tick'), label: $('time'), play: $('play'), max: 100, rate: 16, step: 5,
  format: (t, max) => Math.round(t) + ' <small>/ ' + max + '</small>', onChange: () => paint() });
const tick = () => Math.round(clock.t);
const solidMode = () => card !== INSPECT && !(card === SPLIT && plane);
const sc = kit.solid($('stage'), { canvas: cv, onChange: () => paint(), yaw: -.64, pitch: .51, radius: .36, cy: .53,
  onPick: () => !solidMode(), onDrag: pickPlot });

function seek(n) {
  clock.pause();
  clock.set(n);
}
function pickPlot(ev) {
  const rect = cv.getBoundingClientRect();
  const x = ev.clientX - rect.left, y = ev.clientY - rect.top;
  const distance = p => Math.hypot(p.x - x, p.y - y);
  const hit = targets.filter(p => distance(p) < p.radius).sort((a, b) => distance(a) - distance(b))[0];
  if (hit) seek(hit.i);
}

const faces = [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]];
const cube = seq(8).map(i => [i & 1, i >> 1 & 1, i >> 2]);
function box(id, center, size, color, alpha = 1) {
  const vertices = cube.map(v => v.map((x, j) => center[j] + (x - .5) * size));
  sc.poly(id, { vertices, faces }, { color, alpha, edges: alpha < .2 ? P.faint : P.ink, pick: false });
}
function line(a, b, color, alpha = .5, width = 1) {
  sc.line([a, b], { color, alpha, width });
}
function assembly() {
  const gap = 1 - smooth(clock.t / 100);
  const offsets3 = [[-.35, -.17, -.48], [0, 0, .06], [.65, .1, .44], [.3, .62, .56]];
  const place = i => {
    const block = form < 2 && group(i) === 1 ? 0 : group(i);
    return tile[i].map((x, k) => (x - (k === 2 ? 1 : 1.5)) * .33 + offsets3[block][k] * gap);
  };
  for (const i of [0, 3, 12, 15]) line(place(i), place(i + 16), P.ink, .32);
  records.forEach((_, i) => {
    const b = group(i);
    const color = form === 2 ? tone(b) : tone(b < 2 ? 0 : b);
    const size = .30 * (.88 + .12 * entrance);
    const pos = place(i);
    box('cell' + i, pos, size, color);
    box('shell' + i, pos, size * 1.08, color, .14);
  });
}

// Project each dimension onto an independent edge direction. The two layers
// of the 4-cube on the right differ in the high truth-table bit.
function lock() {
  const selected = tick();
  const vectors = [[.37, 0, 0], [0, .38, 0], [0, 0, .47], [.14, -.12, .15]];
  function network(n, right) {
    const points = seq(2 ** n).map(i => {
      const center = right ? [.59, .39, 0] : [-.59, -.39, 0];
      if (right) {
        const r = (i & 8) ? .42 : .21;
        return center.map((c, k) => c + (cube[i & 7][k] * 2 - 1) * r);
      }
      for (let k = 0; k < d; k++) {
        const sign = (i & 1 << k) ? 1 : -1;
        vectors[k].forEach((x, j) => { center[j] += x * sign; });
      }
      center[2] += i >> d ? .1 : -.1;
      return center;
    });
    points.forEach((point, i) => {
      for (let k = 0; k < n; k++) {
        const j = i ^ (1 << k);
        if (i < j) line(point, points[j], tone(+right), k === n - 1 ? .95 : .53, k === n - 1 ? 2 : 1.4);
      }
      const active = right ? i === selected : capacity(d) === sizes[1] && i === gates[selected].back;
      box((right ? 'gate' : 'pole') + i, point, active ? .16 : .113, active ? P.amber : tone(+right), active ? 1 : .82);
    });
    return points;
  }
  const left = network(d + 1, false), right = network(4, true);
  if (capacity(d) === sizes[1]) {
    const a = left[gates[selected].back], b = right[selected];
    const curve = seq(33).map(i => a.map((x, k) => x + (b[k] - x) * smooth(i / 32) + (k === 2 ? .31 * Math.sin(Math.PI * i / 32) : 0)));
    sc.tube('match', curve, { color: P.amber, width: 3, alpha: .9 });
  }
}

function staircase() {
  const step = tick(), word = ripple[step];
  const at = i => tile[i].map(x => (x - 1.5) * .39);
  tile.forEach((_, i) => {
    const lit = !!(word & bit(i));
    const show = slab < 0 || i === total || (i < total && group(i) === slab);
    const active = i === step && step > 0;
    const color = active ? P.amber : i < total ? tone(slabType[group(i)]) : P.dim;
    box('voxel' + i, at(i), lit ? .344 : .323, lit ? color : P.faint,
      !lit ? .026 : !show ? .085 : active || i === 21 ? 1 : .48);
  });
  line(at(21), at(42), P.ink, .95, 2);
  const facing = sc.facing();
  const pin = at(21).map((x, k) => x + facing[k] * .30);
  sc.ring(pin, { normal: facing, color: P.ink, r: 12 });
  const a = sc.p(at(21)), b = sc.p(at(total));
  if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 48) {
    sc.tag('pin', pin, '21', 'num backed', { dx: -27 });
    sc.tag('target', at(total), '42', 'num backed', { dx: 29, occlude: false });
  }
  // A smooth periodic throat around the landing site. The flare and its
  // first derivative vanish at the waist. It never changes the bit count.
  const [x, y, z] = at(total);
  const R = .17 + .09 * smooth(step / total);
  sc.surface('throat', (u, v) => {
    const r = R * (1 + .62 * v * v);
    return [x + r * Math.cos(u), y + r * Math.sin(u), z + .33 * v];
  }, { u: [0, TAU], v: [-1, 1], nu: 48, nv: 20, color: step === total ? P.amber : P.sigma,
    alpha: (_, v) => .58 * (1 - v * v) ** 2, grid: { every: [6, 5], alpha: .22 }, pick: false });
}

const opposite = i => (i + half) % total;
const angle = i => TAU * (i + .5) / total;
function ring() {
  const n = tick();
  // Periodic ribbon. Translating by half a turn negates the centre line.
  function point(u, v) {
    const radius = .99 + v * .16;
    return [radius * Math.cos(u), radius * Math.sin(u), .16 * Math.sin(3 * u)];
  }
  sc.surface('orbit', point, { u: [0, TAU], v: [-1, 1], nu: 168, nv: 8, color: P.violet, alpha: .35 });
  const at = i => point(angle(i), 0);
  for (let i = 0; i < half; i++) {
    const color = i === n ? P.amber : tone(pairType[i]);
    line(at(i), at(opposite(i)), color, i === n ? 1 : .16, i === n ? 3 : 1);
    for (const id of [i, opposite(i)]) {
      const p = at(id);
      box('pair' + id, p, i === n ? .158 : .108, color);
      if (i === n) sc.ring(p, { normal: sc.facing(), color, r: 18 });
    }
  }
}

function plotPairs() {
  const g = kit.plot(cv, { x: [-.9, half - .1], y: [-1, 1], pad: [6, 6, 70, 38] });
  const radius = Math.min(cv.clientWidth / 55, 12);
  for (let i = 0; i < half; i++) {
    const y = i < groups[0] / 2 ? .52 : .7;
    const color = i === tick() ? P.amber : tone(pairType[i]);
    g.line([[i, y], [i, -y]], color, { alpha: i === tick() ? 1 : .4, width: i === tick() ? 3 : 1 });
    for (const sign of [-1, 1]) {
      g.dot(i, y * sign, color, radius);
      targets.push({ x: g.X(i), y: g.Y(sign * y), radius: radius * 1.4, i });
    }
  }
  for (const [x, a, b] of [[4, 9, 18], [14.5, 12, 24]]) {
    g.text(x, 0, a + ' + ' + a + ' = ' + b, P.ink, { size: 13, align: 'center' });
  }
}

function inspector() {
  const g = kit.plot(cv, { x: [-1.28, 1.28], y: [-1.28, 1.28], pad: [8, 8, 65, 38], equal: true });
  const n = tick(), cell = records[n];
  const point = (a, r) => [r * Math.sin(a), r * Math.cos(a)];
  const step = TAU / total;
  for (let i = 0; i < total; i++) {
    const a = angle(i), r = i === n ? 1.13 : 1.03;
    const color = i === n ? P.amber : tone(group(i));
    const wedge = [point(a - step * .43, .68), point(a - step * .43, r),
      point(a + step * .43, r), point(a + step * .43, .68)];
    g.poly(wedge, color, { alpha: i === n ? 1 : .66 + .22 * entrance });
    const [x, y] = point(a, .87);
    targets.push({ x: g.X(x), y: g.Y(y), i, radius: Math.abs(g.X(.21) - g.X(0)) });
    if (offsets.includes(i) || i === total - 1) {
      g.text(...point(a, 1.21), String(i), P.ink, { align: 'center', size: 11 });
    }
  }
  const size = cv.clientWidth < 480 || cv.clientHeight < 410 ? 12 : 17;
  g.text(0, .18, 'idx ' + n, P.amber, { size: size * 1.4, align: 'center' });
  g.text(0, 0, cell.type + '[' + cell.local + ']', tone(group(n)), { size, align: 'center' });
  g.text(0, -.18, offsets[group(n)] + ' + ' + cell.local + ' = ' + cell.back, P.ink, { size, align: 'center' });
}
function timeline() {
  const track = $('track');
  if (!track.clientWidth || !track.clientHeight) return;
  const count = card === LOCK ? gates.length : card === STAIR ? total + 1 : total;
  const g = kit.plot(track, { x: [-.5, count - .5], y: [0, 1], pad: [13, 13, 4, 7] });
  for (let i = 0; i < count; i++) {
    const b = card === SPLIT ? pairType[i % half] : card === LOCK ? 1 : i === total ? 3 : group(i);
    let height = .56, current = i === tick(), alpha = .88;
    if (card === ASSEMBLY) {
      height = .38 + (1 - clock.t / 100) * b * .15;
      current = false;
      if (form < 2 && b === 1) height = .38;
    } else if (card === STAIR) {
      height = .38 + b * .14;
      alpha = ripple[tick()] & bit(i) ? .92 : .17;
    } else if (card === LOCK) {
      height = .18 + sum(gates[i].outputs) * .15;
    } else if (card === SPLIT) {
      current ||= i === opposite(tick());
      height = i % half < groups[0] / 2 ? .45 : .72;
    }
    const color = card === STAIR ? tone(slabType[b]) : card === ASSEMBLY && form < 2 && b < 2 ? tone(0) : tone(b);
    g.rect(i - .43, .05, i + .43, height, current ? P.amber : color, { alpha });
  }
  if (card === ASSEMBLY) g.vline((count - 1) * clock.t / 100, P.amber, { width: 2 });
}

function show(id, value) {
  if ($(id).textContent !== value) $(id).textContent = value;
}
function display(title, sub, legend, question, summary, rows, insight) {
  show('title', title);
  show('subtitle', sub);
  show('question', question);
  show('summary', summary);
  show('insight', insight);
  $('legend').innerHTML = legend.map(([color, text]) => '<span><i class="sw box ' + color + '"></i>' + text + '</span>').join('');
  $('values').innerHTML = rows.map(([label, value, cls], i) => '<div class="' + (i ? cls || 'wide' : 'key') +
    '"><dt>' + label + '</dt><dd>' + (i ? value : '<b>' + value + '</b>') + '</dd></div>').join('');
}
function readouts() {
  const n = tick();
  const typed = [['cy', L('微胞','Cells') + ' ×16'], ['vi', L('逻辑塔','Gates') + ' ×16'],
    ['mg', L('空间砖','Brick') + ' ×8'], ['ik', L('极性','Poles') + ' ×2']];
  if (card === ASSEMBLY) {
    $('morph').value = n;
    show('amount', n + '%');
    const labels = [L('位值式','Positional'), 'Goodstein', 'Ontology42'];
    const formulas = ['2⁵ + 2³ + 2¹', '2^(2²+1) + 2^(2+1) + 2', '(2³×2) ⊔ 2^(2²) ⊔ 2³ ⊔ 2'];
    const explanations = [
      L('32 的指数引入了素数 5。两个 16 合为一块。','The exponent of 32 introduces an extra prime, 5. The two 16s merge.'),
      L('递归展开指数，5 = 2² + 1，3 = 2 + 1。','Expand the exponents recursively. 5 = 2² + 1 and 3 = 2 + 1.'),
      L('第一层的每个角有两极。第二层的每格是一种布尔门。','The first floor pairs two poles per corner. The second has one cell per Boolean gate.')];
    display(labels[form] + ' · ' + total, formulas[form] + ' = ' + total,
      form === 2 ? typed : [['cy', '32'], ['mg','8'], ['ik','2']],
      L('拼合改变总数吗？','Does the sum change?'), sizes.join(' + ') + ' = ' + total,
      [[L('总格数','Total cells'), String(total)], [labels[0], formulas[0]], [labels[1], formulas[1]],
        [labels[2], formulas[2]], [L('拼合进度','Assembly'), n + '%', 'v wide']], explanations[form]);
  } else if (card === LOCK) {
    const gate = gates[n], match = capacity(d) === gates.length;
    $('gate').value = n;
    display('d = ' + d + ' · ' + capacity(d) + (match ? ' = ' : ' ≠ ') + gates.length,
      gate.name + ' = ' + gate.hex + ' · 00 01 10 11 → ' + gate.outputs.join(''),
      [['cy', 'Klein ×' + capacity(d)], ['vi', 'LogicGate16'], ['am', gate.hex]],
      L('每个门有几个真输出？','How many true outputs?'), gate.name + ' · ' + sum(gate.outputs) + ' / 4',
      [[L('容量','Capacity'), capacity(d) + (match ? ' = ' : ' ≠ ') + gates.length],
        [L('微胞','Microcells'), '2^' + d + ' × 2', 'c'], [L('布尔门','Gates'), '2^(2²)', 'v'],
        [L('唯一解','Unique match'), 'd + 1 = 2² ⇔ d = 3'],
        [L('角、极性与门','Corner, pole and gate'), match ? '(' + gate.cell.corner + ', ' + gate.cell.polarity + ') ↔ ' + gate.hex : '∅'],
        [L('真值表','Truth table'), gate.name + ' · ' + gate.outputs.join(' ')]],
      match ? L('NUM · 四位编码逐项可逆。','NUM · The four-bit encoding is reversible.') :
        L('左右点数不同，无法逐项配对。','The two sets have different sizes. No bijection exists.'));
  } else if (card === STAIR) {
    const names = [L('逻辑底层','Logic floor'), L('针孔层','Pinhole'), L('空间砖','Brick'), L('双极引线','Lead')];
    const landed = n === total;
    display('ChairTile64 · ' + (landed ? 'bit 42' : n + ' / ' + total),
      landed ? '1 << 42 = ' + hex(ripple[n]) : '21 = (1,1,1) · 42 = (2,2,2)',
      slabType.map((type, b) => [typed[type][0], names[b]]), L('哪些位仍亮着？','Which bits remain lit?'), hex(ripple[n]),
      [[L('置位数','Set bits'), String(ripple[n].toString(2).replaceAll('0', '').length)],
        ...masks.map((mask, b) => [names[b] + ' · ' + offsets[b] + '–' + (offsets[b] + sizes[b] - 1), hex(mask)]),
        [L('并集','Union'), hex(prefix)]],
      (landed ? L('进位到达虫洞。','The carry reaches the wormhole.') : L('低位先清零。','The low bits clear first.')) +
        ' i = x + 4y + 16z. ' + hex(ripple[n]));
    const options = [L('全部','All'), ...names];
    options.forEach((s, i) => { $('slab').options[i].text = s; });
  } else if (card === SPLIT) {
    const halves = groups.map(x => x / 2);
    display(groups.join(' + ') + ' = ' + total, halves.join(' + ') + ' = ' + half + ' = ' + half.toString(2).padStart(6,'0') + '₂',
      [['cy','8'], ['ik','1'], ['vi','8'], ['mg','4'], ['am',n + ' ↔ ' + opposite(n)]],
      L('对径相距多远？','How far apart?'), opposite(n) + ' − ' + n + ' = ' + half,
      [[L('每个半环','Each semicircle'), halves.join(' + ') + ' = ' + half],
        [L('微胞与极性','Cells and poles'), '2(2³+1) = 2·3² = ' + groups[0]],
        [L('逻辑塔与空间砖','Gates and brick'), '3·2³ = ' + groups[1]],
        [L('对径位置','Opposite positions'), n + ' ↔ ' + opposite(n)]],
      '(2³×2 + 2) + (2^(2²) + 2³) = ' + groups.join(' + ') + '. ' +
      L('环上的位置按两组重排。','Ring positions follow the regrouped order.'));
  } else {
    const item = records[n], b = group(n);
    $('idx').value = n;
    show('address', String(n));
    display('Ontology42 · ' + passed + ' / ' + total, n + ' → ' + item.type + '[' + item.local + '] → ' + item.back, typed,
      L('地址属于哪一段？','Which interval?'), offsets[b] + ' … ' + (offsets[b] + sizes[b] - 1),
      [[L('往返相符','Round trips'), passed + ' / ' + total], ['decodeOntology42', item.type + '[' + item.local + ']'],
        ['encodeOntology42', offsets[b] + ' + ' + item.local + ' = ' + item.back]],
      L('四类地址互不重叠。颜色给出类型，扇区给出编号。','The four address ranges are disjoint. Color identifies the type and each sector identifies an index.'));
  }
}

function draw() {
  const isSolid = solidMode();
  sc.active(isSolid);
  $('stage').classList.toggle('still', !isSolid);
  $('reset').hidden = !isSolid;
  targets = [];
  if (isSolid) {
    sc.begin();
    if (card === ASSEMBLY) assembly();
    else if (card === LOCK) lock();
    else if (card === STAIR) staircase();
    else ring();
    sc.end();
  } else if (card === SPLIT) plotPairs();
  else inspector();
  readouts();
  timeline();
}

const notation = kit.chips($('notation'), 'form', value => { form = +value; paint(); });
const dimensions = kit.chips($('dimensions'), 'd', value => { d = +value; paint(); });
const projection = kit.chips($('projection'), 'plane', value => { plane = value === '1'; paint(); });
gates.forEach((g, i) => $('gate').add(new Option(g.name + ' · ' + g.hex, i)));
for (let b = -1; b < sizes.length; b++) $('slab').add(new Option('', b));
$('gate').onchange = e => seek(+e.target.value);
$('slab').onchange = e => { slab = +e.target.value; paint(); };
$('idx').oninput = $('morph').oninput = e => seek(+e.target.value);
$('plus').onclick = () => {
  slab = -1;
  $('slab').value = slab;
  seek(0);
  clock.play();
};
$('prefix').onclick = () => seek(0);
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
function home() {
  const portrait = cv.clientWidth < cv.clientHeight;
  if (card === SPLIT) return [0, portrait ? 1.1 : 1, 1];
  if (card === LOCK) return portrait ? [-.2, .66, .97] : [-.55, .35, .92];
  return [-.64, .51, .92];
}
$('reset').onclick = () => sc.view(home());
const resetTitle = () => { $('reset').title = $('reset').getAttribute('aria-label'); };
document.addEventListener('DOMContentLoaded', resetTitle);
TRV.onLang(resetTitle);
$('stage').addEventListener('keydown', e => {
  if (!solidMode() || !e.shiftKey || !e.key.startsWith('Arrow')) return;
  e.preventDefault();
  e.stopPropagation();
  const { yaw, pitch, zoom } = sc.cam;
  sc.view([yaw + .12 * ((e.key === 'ArrowRight') - (e.key === 'ArrowLeft')),
    Math.max(-1.5, Math.min(1.5, pitch + .12 * ((e.key === 'ArrowUp') - (e.key === 'ArrowDown')))), zoom], 0);
});

const appEl = $('app'), drawerEl = $('drawer'), infoBtn = $('infoBtn'), closeBtn = $('close');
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
TRV.drawer({ drawer: drawerEl, open: infoBtn, close: closeBtn });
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

let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(Object.entries(presets).map(([id, p]) => [id, p.note])),
  onPick(id) {
    clock.pause();
    card = id;
    const p = presets[id];
    for (const spec of Object.values(presets)) $(spec.panel).hidden = spec !== p;
    notation.set(2);
    dimensions.set(3);
    projection.set(0);
    $('slab').value = slab = -1;
    clock.setMax(p.max, true);
    clock.rate = p.rate;
    clock.step = p.step;
    clock.set(TRV.still || !p.play ? p.still : p.start);
    tween?.cancel();
    entrance = 1;
    const animate = !opening && !TRV.still;
    if (animate) tween = kit.tween(350, t => { entrance = t; paint(); });
    sc.view(home(), animate ? 380 : 0);
    if (p.play && !TRV.still) kit.autoplay(clock, $('stage'));
    opening = false;
  }
});
cards.pick(cards.initial(ASSEMBLY));
window.TRV_THUMB = () => { seek(presets[card].still); kit.flush(); };
window.FORMULA42_DEBUG = Object.freeze({
  get state() {
    return structuredClone({ card, t: tick(), playing: clock.playing, solid: solidMode(), form, d, slab,
      sizes, total, gates, capacity: capacity(d), locked: capacity(d) === gates.length,
      tile, masks: masks.map(hex), prefix: hex(prefix), word: hex(ripple[tick()] ?? prefix),
      groups, half, pairType, partner: opposite(tick()), records, passed });
  }
});
paint();
