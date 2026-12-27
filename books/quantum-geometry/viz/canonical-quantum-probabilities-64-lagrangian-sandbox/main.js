'use strict';
const { kit, L, palette: P } = window.TRV;
const { sigma, ink, cyan, magenta, amber, violet, dim } = P;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const indices = n => Array.from({ length: n }, (_, i) => i);
const words = indices(64);
const parity = m => { let r = 0; for (let x = m; x; x &= x - 1) r ^= 1; return r; };
const ratio = (a, b) => a + '/' + b;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const lowest = ([a, b]) => { const g = gcd(a, b); return [a / g, b / g]; };
// Exact percentages, rounded half up to two decimals.
function percent([a, b]) {
  const hundredths = (BigInt(a) * 20000n + BigInt(b)) / (2n * BigInt(b));
  const text = (Number(hundredths) / 100).toFixed(2).replace(/\.?0+$/, '');
  return (hundredths * BigInt(b) === BigInt(a) * 10000n ? '' : '≈ ') + text + '%';
}

// A cell w holds three lanes 2q + p, one per axis. Masks q and p are 3 bits.
const lanes = w => [w & 3, (w >> 2) & 3, (w >> 4) & 3];
const gather = (w, shift) => lanes(w).reduce((m, lane, i) => m | (((lane >> shift) & 1) << i), 0);
const Q = words.map(w => gather(w, 1)), Z = words.map(w => gather(w, 0));
const cell = (q, p) => indices(3).reduce((w, i) => w | ((((q >> i) & 1) * 2 + ((p >> i) & 1)) << (2 * i)), 0);
const omega = (u, v) => parity(Q[u] & Z[v]) ^ parity(Z[u] & Q[v]);
const name = w => lanes(w).map(lane => 'IZXY'[lane]).join('');
const split = v => words.filter(w => !omega(v, w));

// A basis fiber fixes q on the axes measured in Z and p on those in X.
const fiberOf = (xAxes, value) => words.filter(w => (((Q[w] & ~xAxes) | (Z[w] & xAxes)) ^ value) === 0);
const PREPARED = fiberOf(0, 0);
const experiments = {
  same: { fiber: fiberOf(0, 0), name: ['复测', 'Repeat'] },
  flip: { fiber: fiberOf(0, 1), name: ['正交', 'Opposite'] },
  x1: { fiber: fiberOf(1, 0), name: ['1 X', '1 X'] },
  x2: { fiber: fiberOf(3, 0), name: ['2 X', '2 X'] },
  x3: { fiber: fiberOf(7, 0), name: ['3 X', '3 X'] },
};
for (const e of Object.values(experiments)) e.hits = e.fiber.filter(w => PREPARED.includes(w)).length;
// After X reads +, the fiber locks p on axis x. The second Z sorts it by q.
const afterX = experiments.x1.fiber;
const reset = [0, 1].map(q => afterX.filter(w => (Q[w] & 1) === q).length);

// cos θ is rational at every stop. Only the Cayley stops have rational u/v.
const angles = [
  { pair: [0, 1] }, { pair: [1, 3] }, { pair: [1, 2] }, { cos: [1, 2], name: '60°' },
  { pair: [1, 1] }, { cos: [-1, 2], name: '120°' }, { pair: [1, 0] },
].map(({ pair, cos, name }) => {
  const [u, v] = pair || [];
  const share = pair ? [v * v, u * u + v * v] : lowest([cos[1] + cos[0], 2 * cos[1]]);
  return { pair, share, name: name || '[' + pair.join(':') + ']', cos: lowest([2 * share[0] - share[1], share[1]]) };
});
const watched = [1, 2, 4, 10];
const survival = (N, k = N) => [BigInt(N * N) ** BigInt(k), BigInt(N * N + 1) ** BigInt(k)];
const survivalText = N => N < 10 ? survival(N).join('/') : '(100/101)¹⁰';

// Pointer overlap c/r. The arm x = 1 leaves the detector at (c, s)/r.
const pointers = [[1, 0, 1], [4, 3, 5], [3, 4, 5], [5, 12, 13], [0, 1, 1]];
// Amplitudes are integers up to one common scale. Index 2x + y.
function interferometer(i, erase) {
  const [c, s, r] = pointers[i];
  const arms = [r, 0, c, s];
  let out = [arms[0] + arms[2], arms[1] + arms[3], arms[0] - arms[2], arms[1] - arms[3]];
  if (erase) out = [out[0] + out[1], out[0] - out[1], out[2] + out[3], out[2] - out[3]];
  const amplitudes = out, squares = out.map(a => a * a);
  const total = squares.reduce((a, b) => a + b);
  return { amplitudes, squares, total, ports: [squares[0] + squares[1], squares[2] + squares[3]] };
}
// Expectation of each of the 64 Pauli operators, as an integer over the total.
// Axis z holds a spare qubit in state 0. YY picks up i² against (XZ)(XZ).
function paulis({ amplitudes }) {
  return words.map(w => {
    const q = Q[w], p = Z[w];
    if (q >> 2) return 0;
    const sum = indices(4).reduce((t, k) => {
      const at = (k >> 1) | ((k & 1) << 1), to = at ^ q;
      return t + (parity(p & at) ? -1 : 1) * amplitudes[k] * amplitudes[((to & 1) << 1) | (to >> 1)];
    }, 0);
    return (q & p) === 3 ? -sum : sum;
  });
}

const BELL = words.filter(w => {
  const [x, y, z] = lanes(w);
  return x === y && z < 2;
});
const PRODUCT = PREPARED;
const readings = {
  'Z₁': w => Q[w] & 1, 'X₁': w => Z[w] & 1,
  ZZ: w => parity(Q[w] & 3), XX: w => parity(Z[w] & 3),
};
const agree = (fiber, key) => fiber.filter(w => !readings[key](w)).length;

// Strategy i lists a(0), a(1), b(0), b(1). The game asks for a ⊕ b = x ∧ y.
const games = indices(16).map(i => {
  const wins = indices(4).filter(k => (((i >> (k >> 1)) ^ (i >> (2 + (k & 1)))) & 1) === ((k >> 1) & k & 1)).length;
  return { name: i.toString(2).padStart(4, '0').split('').reverse().join(''), share: [wins, 4], classical: true };
});
for (const [s, c, r] of [[3, 4, 5], [20, 21, 29]]) {
  // Alice measures Z and X. Bob tilts by the arc (c, s)/r either way.
  const alice = [[c, c], [s, -s]];
  const total = alice.flatMap((row, x) => row.map((e, y) => x & y ? r - e : r + e)).reduce((a, b) => a + b);
  games.push({ name: [s, c, r].join('-'), share: lowest([total, 8 * r]), classical: false });
}
const TSIRELSON = (2 + Math.SQRT2) / 4;
const ceiling = Math.max(...games.filter(g => g.classical).map(g => g.share[0]));

// Tests XYY, YXY, YYX must read +1 and XXX −1. Bits x and y are preset signs.
const tests = [[1, 0], [2, 0], [4, 0], [7, 1]];
const mermin = words.map(w => tests.filter(([xs, sign]) =>
  (parity(Q[w] & xs) ^ parity(Z[w] & ~xs & 7)) === sign).length);
// Ordered Pauli products i^k X^q Z^p. Moving Z past X costs a sign.
const pauli = word => [...word].reduce((o, ch, i) => ({
  k: (o.k + (ch === 'Y')) % 4, q: o.q | (ch !== 'Z') << i, p: o.p | (ch !== 'X') << i }), { k: 0, q: 0, p: 0 });
const times = (a, b) => ({ k: (a.k + b.k + 2 * parity(a.p & b.q)) % 4, q: a.q ^ b.q, p: a.p ^ b.p });
const ghzProduct = ['XYY', 'YXY', 'YYX'].map(pauli).reduce(times);
const XXX = pauli('XXX');
// The product of three +1 readings fixes XXX. It must be the −1 the last test asks for.
const ghzPasses = 3 + Number(ghzProduct.q === XXX.q && ghzProduct.p === XXX.p && (ghzProduct.k - XXX.k + 4) % 4 === 2);

// Two particles. The symmetric block keeps u ≤ v, the antisymmetric u > v.
const symmetric = words.flatMap(u => words.filter(v => u <= v).map(v => [u, v]));
const antisymmetric = words.flatMap(u => words.filter(v => u > v).map(v => [u, v]));
const difference = (u, v) => u === v ? 0 : 1;
// Beam splitter rows (1, 1) and (1, −1). Two ways to leave by separate ports.
const paths = [1 * -1, 1 * 1];
const statistics = {
  coin: { bunched: [paths.reduce((n, a) => n - a * a, 4), 4], name: ['硬币', 'Coin'] },
  boson: { bunched: [2 - (paths[0] + paths[1]) ** 2 / 2, 2], name: ['玻色', 'Boson'] },
  fermion: { bunched: [2 - (paths[0] - paths[1]) ** 2 / 2, 2], name: ['费米', 'Fermion'] },
};
const twoModes = [[2, 0], [1, 1], [0, 2]];
const restShare = [twoModes.filter(([a, b]) => !a || !b).length, twoModes.length];

const [FIBER, MALUS, ERASER, BELLS, SWAP] = [...$('presets').children].map(b => b.dataset.preset);
const presets = {
  [FIBER]: {
    stop: 'fiber', still: 41, max: 62, rate: 9, view: [-0.5, 0.42], base: 1,
    param: ['可观测量 v', 'Observable v'], plot: ['测量概率 · 八分之几', 'Outcome probability · in eighths'],
    title: ['64 格 · 两束纤维', '64 cells · two fibers'],
    caption: ['左边按对易分色，右边是制备与测量两束 8 格纤维。', 'Left, cells colored by commutation with v. Right, the prepared and the measured fiber.'],
    note: ['换任何一个 v，左边总是 32 对 32。再把一到三条轴改测 X，交集逐次减半。', 'Whatever v you choose, the left cube splits 32 to 32. Measure one, two or three axes in X and the overlap halves each time.'],
    legend: [['cy', '对易 / 交集', 'Commutes / shared'], ['mg', '反对易 / 只在测量纤维', 'Anticommutes / measured only'], ['vi', '只在制备纤维', 'Prepared only'], ['am', 'v', 'v']],
    draw: fiberScene,
  },
  [MALUS]: {
    stop: 'malus', still: 2, max: 6, rate: 0.9, view: [-0.34, 0.3],
    param: ['转角 [u:v]', 'Turn [u:v]'], plot: ['通过率 · 芝诺留存率', 'Pass rate · Zeno survival'],
    title: ['有理圆弧 · 芝诺', 'Rational arc · Zeno'],
    caption: ['竖直直径在落点处分成两段，青色占比就是通过率。右边每根柱是一次观察后的留存率。', 'The tip splits the vertical diameter. The cyan share is the pass rate. Each column on the right is the survival after one more look.'],
    note: ['转动琥珀色的态，看青色段变短。再把 N 从 1 加到 10，最后一根柱反而更高。', 'Turn the amber state and the cyan part shrinks. Raise N from 1 to 10 and the last column gets taller.'],
    legend: [['cy', '通过', 'Passes'], ['mg', '挡下', 'Blocked'], ['am', '态', 'State']],
    draw: malusScene,
  },
  [ERASER]: {
    stop: 'eraser', still: 4, max: 4, rate: 0.7, view: [-0.46, 0.44],
    param: ['指针重叠 c/r', 'Pointer overlap c/r'], plot: ['屏幕总数 · 按探测器分组', 'Screen total · sorted by detector'],
    title: ['两条路 · 一根指针', 'Two paths · one pointer'],
    caption: ['两臂各带一根指针。柱高是出口 x 与探测器 y 的概率，右边是同一个态的 64 格。', 'Each arm carries a pointer. Column height gives the odds of port x and detector y. The cube shows the same state in 64 cells.'],
    note: ['把第二根指针转到垂直，条纹消失。按下擦除，两组互补的条纹各自出现。', 'Turn the second pointer to a right angle and the fringes vanish. Press Eraser and two complementary fringes appear.'],
    legend: [['cy', '路径 0 / 正值', 'Path 0 / positive'], ['mg', '路径 1 / 负值', 'Path 1 / negative'], ['vi', '计数', 'Counts'], ['am', '指针 1', 'Pointer 1']],
    draw: eraserScene,
  },
  [BELLS]: {
    stop: 'bell', still: 16, max: 17, rate: 3.2, view: [-0.42, 0.42],
    param: ['CHSH 策略', 'CHSH strategy'], plot: ['胜率 · 经典与量子', 'Win rate · classical and quantum'],
    title: ['贝尔纤维 · 两场游戏', 'Bell fiber · two games'],
    caption: ['左边是 8 格贝尔纤维，另一块列出 64 种 GHZ 赋值。长排是 16 种经典策略加两段有理圆弧。', 'One cube holds the Bell fiber, the other all 64 GHZ assignments. The row holds 16 classical strategies and two rational arcs.'],
    note: ['沿长排拖动。经典柱最高到 3/4，最后两根越过白线。再把读数换成 ZZ 和 XX。', 'Drag along the row. Classical columns stop at 3/4 and the last two cross the white line. Then switch the reading to ZZ and XX.'],
    legend: [['cy', '胜 / 一致 / 过 3 项', 'Win / agree / 3 tests'], ['mg', '负 / 不一致 / 过 1 项', 'Lose / disagree / 1 test'], ['am', '当前策略', 'Current strategy']],
    draw: bellScene,
  },
  [SWAP]: {
    stop: 'swap', still: 42, max: 63, rate: 9, view: [-0.62, 0.62],
    param: ['第一颗粒子 u', 'First particle u'], plot: ['同出一口的比例', 'Share leaving together'],
    title: ['4096 = 2080 + 2016', '4096 = 2080 + 2016'],
    caption: ['第二颗粒子停在 v = 42。白柱标出这一对在两块里的位置，右边是分束镜的结果。', 'The second particle stays at v = 42. White posts mark the pair in both blocks. The columns show the beam splitter.'],
    note: ['把 u 推到 42，两颗粒子处在同一个态，品红块里的白柱消失。', 'Slide u to 42. The two states coincide and the post in the magenta block vanishes.'],
    legend: [['cy', '对称 / 同出一口', 'Symmetric / together'], ['mg', '反对称 / 各走一口', 'Antisymmetric / apart'], ['vi', '对角元 u = v', 'Diagonal u = v'], ['am', '当前的一对', 'Current pair']],
    draw: swapScene,
  },
};
const PARTNER = 42;
let card = FIBER, n = 41, fiber = 'x1', zeno = 4, erase = true, reading = 'ZZ', kind = 'boson';
const base = () => presets[card].base || 0;
const overlapName = i => pointers[i][0] === pointers[i][2] ? '1' : pointers[i][0] ? ratio(pointers[i][0], pointers[i][2]) : '0';
const value = i => card === MALUS ? angles[i].name : card === ERASER ? overlapName(i) : card === BELLS ? games[i].name : i + base();
const param = () => L(...presets[card].param);
function readouts(result, rows, insight, plot) {
  $('result').textContent = result;
  $('readouts').innerHTML = rows.map(([label, data], i) =>
    '<div class="' + (i ? 'wide' : 'key') + '"><dt>' + label + '</dt><dd>' + data + '</dd></div>').join('');
  $('insight').textContent = insight;
  $('plotValue').textContent = plot;
}
const eq = share => { const [a, b] = lowest(share); return ratio(...share) + (b === share[1] && b > 1 ? '' : ' = ' + (b === 1 ? a : ratio(a, b))); };
const list = row => '(' + row.join(', ') + ')';
function describe() {
  $('title').textContent = L(...presets[card].title);
  if (card === FIBER) {
    const v = value(n), commuting = split(v).length, e = experiments[fiber];
    const probability = e ? eq([e.hits, 8]) : reset.map(k => ratio(k, 8)).join(' : ');
    readouts('v = ' + name(v) + ' · ' + commuting + ' : ' + (64 - commuting) + ' · P = ' + probability, [
      [L('测量概率 |A ∩ B| / 8', 'Probability |A ∩ B| / 8'), probability],
      [L('对易 : 反对易', 'Commuting : anticommuting'), commuting + ' : ' + (64 - commuting)],
      ['v', v + ' = ' + name(v)], [L('各分一半的 v', 'Observables that split evenly'), words.slice(1).filter(w => split(w).length === 32).length + ' / 63'],
      [L('转 0、1、2、3 条轴', '0, 1, 2, 3 axes in X'), ['same', 'x1', 'x2', 'x3'].map(k => experiments[k].hits + '/8').join(' → ')],
      ['Z → X → Z', reset.map(k => ratio(k, 8)).join(' : ')]],
    fiber === 'reset' ? L('测过 X，q 又放开了。这束纤维在 q = 0 与 q = 1 上各占 4 格。', 'After X, q is free again. The fiber has four cells at q = 0 and four at q = 1.')
      : L('两束纤维都是 8 格。改测 X 的轴越多，共有的格子越少。', 'Both fibers have eight cells. The more axes are measured in X, the fewer cells they share.'), name(v));
  } else if (card === MALUS) {
    const a = angles[n], final = survival(zeno);
    readouts(a.name + ' · P = ' + eq(a.share) + ' · N = ' + zeno + ' → ' + percent(final), [
      [L('通过率 P', 'Pass rate P'), eq(a.share)], [L('百分比', 'Percent'), percent(a.share)],
      ['cos θ', a.cos[1] === 1 ? a.cos[0] : ratio(...a.cos)],
      [L('半角正切 u/v', 'Half-angle tangent u/v'), a.pair ? (a.pair[1] ? ratio(...a.pair) : '∞') : L('无理数', 'irrational')],
      [L('芝诺留存率', 'Zeno survival'), survivalText(zeno) + ' ' + percent(final).replace(/^(?!≈)/, '= ')],
      ['N = 1, 2, 4, 10', watched.map(N => percent(survival(N))).join(' · ')]],
    L('每步转得越小，单次损失约按 1/N² 缩小。步数虽多，总损失仍在变小。', 'Smaller steps cut the loss per look roughly as 1/N². There are more looks, yet the total loss still falls.'), 'N = ' + zeno);
  } else if (card === ERASER) {
    const r = interferometer(n, erase), [zero, one] = [0, 1].map(y => lowest([r.squares[y], r.squares[y] + r.squares[2 + y] || 1]));
    const group = ([a, b]) => percent([a, b]) + ' : ' + percent([b - a, b]);
    readouts('c/r = ' + overlapName(n) + ' · ' + L('屏幕 ', 'screen ') + group([r.ports[0], r.total]) + ' · ' + (erase ? L('已擦除', 'erased') : L('读路径', 'path read')), [
      [L('出口 x = 0 : 1', 'Port x = 0 : 1'), group([r.ports[0], r.total])],
      [L('振幅 00, 01, 10, 11', 'Amplitudes 00, 01, 10, 11'), list(r.amplitudes)],
      [L('平方', 'Squares'), list(r.squares) + ' / ' + r.total],
      [L('y = 0 这一组', 'Group y = 0'), group(zero)],
      [L('y = 1 这一组', 'Group y = 1'), r.squares[1] + r.squares[3] ? group(one) : '—'],
      [L('探测器读法', 'Detector basis'), erase ? L('对角', 'Diagonal') + ' H<sub>Y</sub>' : L('路径', 'Path') + ' Z<sub>Y</sub>']],
    erase ? L('怎样读探测器都不改变屏幕总数。条纹只在分组之后出现。', 'The detector basis never changes the screen total. Fringes appear only after sorting.')
      : L('指针越接近垂直，路径记得越清，出口越接近各半。', 'The closer the pointers are to a right angle, the clearer the path record and the nearer the ports to half and half.'), 'c/r = ' + overlapName(n));
  } else if (card === BELLS) {
    const g = games[n], hits = agree(BELL, reading);
    readouts('CHSH ' + g.name + ' : ' + ratio(...g.share) + ' · ' + reading + ' : ' + ratio(hits, 8) + ' · GHZ ' + ratio(Math.max(...mermin), 4) + ' → ' + ratio(ghzPasses, 4), [
      [L('CHSH 胜率', 'CHSH win rate'), ratio(...g.share) + ' ' + percent(g.share).replace(/^(?!≈)/, '= ')],
      [L('16 种经典策略最高', 'Best of 16 classical'), ratio(ceiling, 4)],
      ['Z₁ · X₁', agree(BELL, 'Z₁') + '/8 · ' + agree(BELL, 'X₁') + '/8'],
      ['ZZ · XX', agree(BELL, 'ZZ') + '/8 · ' + agree(BELL, 'XX') + '/8'],
      [L('未纠缠态的 XX', 'XX without entanglement'), agree(PRODUCT, 'XX') + '/8'],
      [L('GHZ：64 种赋值 → 泡利乘积', 'GHZ: 64 assignments → Pauli'), Math.max(...mermin) + '/4 → ' + ghzPasses + '/4']],
    g.classical ? L('四问里总有奇数问答错，所以经典策略赢 1 问或 3 问。', 'An odd number of the four questions always fails, so a classical strategy wins one or three.')
      : L('有理圆弧越过了 3/4，仍低于齐雷尔森上限。', 'The rational arc beats 3/4 and stays below the Tsirelson bound.'), g.name);
  } else {
    const s = statistics[kind], alive = difference(n, PARTNER);
    readouts('(u, v) = ' + list([n, PARTNER]) + ' · ' + L('反对称 ', 'antisymmetric ') + alive + ' · ' + L(...s.name) + ' ' + ratio(...s.bunched), [
      [L('同出一口', 'Leaving together'), eq(s.bunched)], ['|u,v⟩ + |v,u⟩', L('存在', 'allowed')],
      ['|u,v⟩ − |v,u⟩', alive ? L('存在', 'allowed') : L('0，被禁止', '0, forbidden')],
      [L('对称 + 反对称', 'Symmetric + antisymmetric'), symmetric.length + ' + ' + antisymmetric.length + ' = ' + (symmetric.length + antisymmetric.length)],
      [L('两块里的对角元', 'Diagonal in each block'), [symmetric, antisymmetric].map(b => b.filter(([u, v]) => u === v).length).join(' · ')],
      [L('两模三态等权混合', 'Equal mix of three states'), ratio(...restShare)]],
    alive ? L('两态不同，对称与反对称的组合各有一个。', 'The states differ, so there is one symmetric and one antisymmetric combination.')
      : L('两态相同，相减得 0。这就是泡利不相容。', 'The states coincide and the difference is 0. This is Pauli exclusion.'), L(...s.name));
  }
}

// Fit in the space between the HUD bands. Pan only when zoom would push
// the draggable selection under a caption or outside the viewport.
const { add, scale, lerp } = kit.v3;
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
  // Center the projected bounds.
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
// Each cell is [centre, half size, color]. The half size is one number or one per axis.
function blocks(cells, at) {
  const mesh = { vertices: [], faces: [] }, colors = [];
  for (const [p, r, color] of cells) {
    const base = mesh.vertices.length;
    for (const c of corners) mesh.vertices.push(at(add(p, c.map((v, i) => v * (r[i] ?? r)))));
    for (const f of faces) {
      mesh.faces.push(f.map(i => base + i));
      colors.push(color);
    }
  }
  if (cells.length) sc.poly('cells', mesh, { colors, edges: false });
}

// The two halves q = 0 and q = 1 stand a little apart on every axis.
const lattice = words.map(w => lanes(w).map(lane => lane - 1.5 + (lane > 1 ? 0.16 : -0.16)));
const front = (p, depth) => add(p, scale(sc.facing(), depth - sc.p(p)[2]));
const samples = (count, f) => indices(count + 1).map(i => f(i / count));
const boxPoints = (center, half) => corners.map(c => add(center, c.map((v, i) => v * half[i])));
// Use opposite margins within the live HUD bounds. A leader joins the label to its point.
function label(key, point, text, side, level, color, cls) {
  const span = band.bottom - band.top - 34;
  if (TRV.thumbMode || span < 0 || sc.cam.zoom > 1.05) return;
  const tag = (x, y) => sc.tag(key, [x, y], text, 'num backed label-' + key + ' ' + cls, { screen: true });
  tag(sc.cx, sc.cy);
  const el = stage.querySelector('.label-' + key);
  const w = el.offsetWidth / 2, h = el.offsetHeight / 2;
  const inset = sc.W < 540 ? 40 : 58;
  for (const edge of side ? [side, -side] : [0]) for (const row of [level, 1 - level, 0.5]) {
    const slot = edge === 0 ? sc.cx : edge < 0 ? inset : sc.W - inset;
    const x = kit.clamp(slot, w + 6, sc.W - w - 6);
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
    sc.line([front(point, 6), front(add(point, end), 6)], { color, width: 1, alpha: 0.65 });
    return;
  }
  el.hidden = true;
}

// Lay three or two objects side by side, or stack them on a tall stage.
const tall = () => band.bottom - band.top > sc.W;
const cube = (center, size, paintCell) => words.map(w => {
  const [color, r = 0.38] = [].concat(paintCell(w));
  return [add(center, scale(lattice[w], size)), size * r, color];
});
const cubeExtent = (center, size) => boxPoints(center, [2.1 * size, 2.1 * size, 2.1 * size]);
const crown = (at, center, size) => at(add(center, [0, 0, 2.1 * size]));

function fiberScene() {
  const v = value(n), [a, b] = tall() ? [[0, 0, 2.5], [0, 0, -2.5]] : [[-3, 0, 0], [3, 0, 0]];
  const anchor = add(a, lattice[v]);
  const at = fit([...cubeExtent(a, 1), ...cubeExtent(b, 1)], 12, anchor);
  const resetting = fiber === 'reset';
  const measured = resetting ? afterX : experiments[fiber].fiber;
  const shared = w => resetting ? !(Q[w] & 1) : PREPARED.includes(w);
  blocks([
    ...cube(a, 1, w => omega(v, w) ? magenta : cyan),
    ...cube(b, 1, w => measured.includes(w) ? shared(w) ? cyan : magenta
      : !resetting && PREPARED.includes(w) ? violet : [dim, 0.2]),
  ], at);
  label('split', crown(at, a, 1), '32 : 32', -1, 0.04, sigma, '');
  label('overlap', crown(at, b, 1), resetting ? reset.join(' : ') : ratio(experiments[fiber].hits, 8), 1, tall() ? 0.96 : 0.04, cyan, 'c-cy');
  return at(anchor);
}

// Height on the unit sphere turns into a share of the vertical diameter.
function malusScene() {
  const a = angles[n], [top, bottom] = a.share, up = 2 * top / bottom - 1;
  const [s, z] = tall() ? [[0, 0, 1.9], [0, 0, -1.9]] : [[-2, 0, 0], [2, 0, -0.1]];
  const R = 1.55, side = Math.sqrt(1 - up * up);
  const on = (x, h, y = 0) => add(s, scale([x, y, h], R));
  const circle = samples(96, t => on(Math.sin(kit.TAU * t), Math.cos(kit.TAU * t)));
  const height = 2.6, floor = z[2] - height / 2;
  const post = k => {
    const x = 2 * k / zeno - 1;
    return [z[0] + 1.55 * x, 0.55 - 0.6 * x * x];
  };
  const tip = on(side, up);
  const at = fit([...circle, on(0, 0, 1), ...boxPoints(z, [1.8, 0.9, height / 2 + 0.15])], 18, tip);
  sc.surface('bowl', (u, v) => at(on(Math.cos(u) * Math.cos(v), Math.sin(v), Math.sin(u) * Math.cos(v))), {
    u: [0, Math.PI], v: [-Math.PI / 2, Math.PI / 2], nu: 48, nv: 48, color: violet,
    grid: { every: [6, 6], color: ink, alpha: 0.18 },
  });
  sc.tube('circle', circle.map(at), { color: violet, width: 4 });
  const foot = on(0, up, -0.02);
  if (top) sc.tube('pass', [at(on(0, -1, -0.02)), at(foot)], { color: cyan, width: 11 });
  if (top < bottom) sc.tube('block', [at(foot), at(on(0, 1, -0.02))], { color: magenta, width: 11 });
  sc.line([at(tip), at(foot)], { color: sigma, width: 2, dash: [6, 4] });
  sc.arrow(at(s), at(tip), { color: amber, width: 4 });
  angles.forEach((q, i) => {
    const h = 2 * q.share[0] / q.share[1] - 1;
    sc.bead(at(on(Math.sqrt(1 - h * h), h)), { key: 'angle-' + i, color: sigma, r: 4 });
  });
  const cells = [[[z[0], -0.05, floor - 0.08], [1.8, 0.8, 0.07], dim]];
  for (const k of indices(zeno + 1)) {
    const [num, den] = survival(zeno, k), h = height * Number(num) / Number(den), [x, y] = post(k);
    cells.push([[x, y, floor + h / 2], [0.13, 0.17, h / 2], cyan]);
    if (k) cells.push([[x, y, floor + (h + height) / 2], [0.13, 0.17, (height - h) / 2], magenta]);
  }
  blocks(cells, at);
  const [x, y] = post(zeno);
  label('pass', at(on(0, (up - 1) / 2)), 'P = ' + ratio(top, bottom), -1, 0.94, cyan, 'c-cy');
  label('zeno', at([x, y, floor + height]), 'N = ' + zeno + ' · ' + percent(survival(zeno)), 1, 0.04, cyan, 'c-cy');
  return at(tip);
}

function eraserScene() {
  const r = interferometer(n, erase), [c, s, unit] = pointers[n];
  const [a, b, d] = tall() ? [[0, 0, 3.1], [-1.75, 0, -1.2], [1.75, 0, -1.2]] : [[-4.2, 0, 0], [0, 0, 0], [3.7, 0, 0]];
  const half = 1.5, floor = b[2] - half;
  const arm = i => add(a, [0, i ? 0.95 : -0.95, -0.7]);
  const length = 1.35, tip = add(arm(1), [0, length * s / unit, length * c / unit]);
  const at = fit([...boxPoints(a, [1.9, 1.3, 1]), add(arm(1), [0, length, 0]), ...boxPoints(b, [1.1, 1.1, half + 0.1]), ...cubeExtent(d, 0.66)], 12, tip);
  const start = add(a, [-1.9, 0, -0.7]), first = add(a, [-1.2, 0, -0.7]), last = add(a, [1.2, 0, -0.7]);
  sc.tube('in', [at(start), at(first)], { color: sigma, width: 6 });
  [0, 1].forEach(i => {
    const bend = [first, add(arm(i), [-0.75, 0, 0]), add(arm(i), [0.75, 0, 0]), last];
    sc.tube('arm' + i, bend.map(at), { color: i ? magenta : cyan, width: 7 });
    sc.bead(at(arm(i)), { key: 'arm-' + i, color: i ? magenta : cyan, r: 6 });
  });
  sc.tube('out', [at(last), at(add(a, [1.9, 0, -0.7]))], { color: sigma, width: 6 });
  sc.arrow(at(arm(0)), at(add(arm(0), [0, 0, length])), { color: cyan, width: 5 });
  sc.arrow(at(arm(1)), at(tip), { color: amber, width: 5 });
  const cells = [[add(a, [0, 0, -0.95]), [1.9, 1.3, 0.1], dim], [first, [0.1, 0.34, 0.34], violet], [last, [0.1, 0.34, 0.34], violet]];
  // Four outcome columns: port x to the right, detector y to the back.
  cells.push([[b[0], 0, floor - 0.08], [1.1, 1.1, 0.07], dim]);
  const corner = k => [b[0] + ((k >> 1) - 0.5) * 1.06, ((k & 1) - 0.5) * 1.06];
  for (const k of indices(4)) {
    const [x, y] = corner(k), h = 2 * half * r.squares[k] / r.total;
    cells.push([[x, y, floor + h / 2 + 0.03], [0.42, 0.42, h / 2 + 0.03], violet]);
  }
  const expected = paulis(r);
  cells.push(...cube(d, 0.66, w => expected[w]
    ? [expected[w] > 0 ? cyan : magenta, 0.18 + 0.22 * Math.abs(expected[w]) / r.total] : [dim, 0.14]));
  blocks(cells, at);
  label('port0', at([...corner(0), floor]), 'x = 0 · ' + percent([r.ports[0], r.total]), tall() ? -1 : 0, 0.96, sigma, '');
  label('overlap', at(tip), 'c/r = ' + overlapName(n), -1, 0.04, amber, 'c-am');
  label('cells', crown(at, d, 0.66), expected.filter(Boolean).length + ' / 64', 1, tall() ? 0.96 : 0.04, cyan, 'c-cy');
  return at(tip);
}

function bellScene() {
  // A shallow stage puts the row between the cubes, a deeper one in front.
  const shallow = sc.W > 2.2 * (band.bottom - band.top);
  const size = shallow ? 0.7 : 0.62;
  const [a, b, row] = shallow ? [[-4.7, 0, 0], [4.8, 0, 0], [0, 0, 0]] : [[-1.6, 2.1, 0.9], [1.7, 2.1, 0.9], [0, -0.9, -0.9]];
  const step = shallow ? 0.3 : 0.42, height = shallow ? 2.4 : 1.9, floor = row[2] - height / 2;
  const x = i => (i - 8.5) * step + (i > 15 ? 0.16 : -0.04);
  const share = i => games[i].share[0] / games[i].share[1];
  const anchor = [x(n), row[1], floor + height * share(n)];
  const at = fit([...cubeExtent(a, size), ...cubeExtent(b, size), ...boxPoints(row, [9.2 * step, 0.4, height / 2 + 0.1])], 12, anchor);
  const cells = [
    ...cube(a, size, w => BELL.includes(w) ? [readings[reading](w) ? magenta : cyan, 0.42] : [dim, 0.17]),
    ...cube(b, size, w => mermin[w] === ceiling ? cyan : magenta),
    [[row[0], row[1], floor - 0.08], [9.2 * step, 0.4, 0.07], dim],
  ];
  games.forEach((g, i) => {
    const h = height * share(i), w = step * 0.4;
    cells.push([[x(i), row[1], floor + h / 2], [w, 0.26, h / 2], cyan]);
    cells.push([[x(i), row[1], floor + (h + height) / 2], [w, 0.26, (height - h) / 2], magenta]);
  });
  blocks(cells, at);
  const limit = floor + height * ceiling / 4;
  sc.line([at([-9.2 * step, row[1] - 0.29, limit]), at([9.2 * step, row[1] - 0.29, limit])], { color: sigma, width: 2.4 });
  label('bell', crown(at, a, size), reading + ' · ' + agree(BELL, reading) + '/8', -1, 0.04, cyan, 'c-cy');
  label('ghz', crown(at, b, size), 'GHZ ≤ ' + ceiling + '/4', 1, 0.04, cyan, 'c-cy');
  label('win', at([x(n), row[1], floor + height]), ratio(...games[n].share), 1, 0.96, sigma, '');
  return at(anchor);
}

// Each block is one run of cells per row u. A gap opens along the diagonal.
function swapScene() {
  const high = tall(), unit = 4.2 / 64, gap = 0.28;
  const [t, h] = high ? [[0, 0, 1.1], [0, 0, -3.2]] : [[-1.9, 0, 0], [2.9, 0, 0]];
  const thick = 0.42;
  const place = (u, v) => {
    const shift = u <= v ? gap : -gap;
    return [t[0] + (v - 31.5) * unit + shift, t[1] + (31.5 - u) * unit + shift, t[2] + (u <= v ? 0.12 : -0.12)];
  };
  const low = Math.min(n, PARTNER), up = Math.max(n, PARTNER), alive = difference(n, PARTNER);
  const tower = 0.7;
  const anchor = add(place(low, up), [0, 0, thick / 2 + tower]);
  const width = 0.42, tallness = 2.2, foot = h[2] - tallness / 2;
  const at = fit([...boxPoints(t, [2.45, 2.45, 0.5]), anchor, ...boxPoints(h, [1.5, 0.5, tallness / 2 + 0.1])], 16, anchor);
  const cells = [];
  for (const u of words) {
    const run = (from, to, color) => {
      const [x0, y, z] = place(u, from), [x1] = place(u, to);
      cells.push([[(x0 + x1) / 2, y, z], [(to - from + 1) * unit / 2, unit / 2, thick / 2], color]);
    };
    if (u < 63) run(u + 1, 63, cyan);
    if (u) run(0, u - 1, magenta);
    cells.push([add(place(u, u), [0, 0, 0.14]), [unit / 2, unit / 2, thick / 2 + 0.14], violet]);
  }
  const mark = (u, v) => cells.push([add(place(u, v), [0, 0, thick / 2 + tower / 2]), [0.06, 0.06, tower / 2], sigma]);
  mark(low, up);
  if (alive) {
    mark(up, low);
    sc.line([[low, up], [up, low]].map(([u, v]) => at(add(place(u, v), [0, 0, thick / 2 + tower]))), { color: sigma, width: 2, dash: [6, 4] });
    sc.bead(at(add(place(up, low), [0, 0, thick / 2 + tower])), { key: 'antisymmetric', color: magenta, r: 6 });
  }
  cells.push([[h[0], h[1], foot - 0.08], [1.5, 0.6, 0.07], dim]);
  Object.keys(statistics).forEach((key, i) => {
    const [num, den] = statistics[key].bunched, x = h[0] + (i - 1) * 1, r = tallness * num / den;
    const w = key === kind ? [width, 0.42] : [width * 0.72, 0.3];
    if (num) cells.push([[x, h[1], foot + r / 2], [...w, r / 2], cyan]);
    if (num < den) cells.push([[x, h[1], foot + (r + tallness) / 2], [...w, (tallness - r) / 2], magenta]);
  });
  blocks(cells, at);
  label('odd', at(add(place(46, 14), [0, 0, thick / 2])), antisymmetric.length, -1, 0.04, magenta, 'c-mg');
  label('even', at(add(place(10, 50), [0, 0, thick / 2])), symmetric.length, 1, 0.04, cyan, 'c-cy');
  const at0 = h[0] + Object.keys(statistics).indexOf(kind) - 1;
  label('kind', at([at0, h[1], foot + tallness]), L(...statistics[kind].name) + ' ' + ratio(...statistics[kind].bunched), 1, 0.96, sigma, '');
  return at(anchor);
}

// Every bar is one exact share: [name, share, text, selected].
function bars() {
  if (card === FIBER) {
    return [...Object.entries(experiments).map(([key, e]) => [L(...e.name), [e.hits, 8], ratio(e.hits, 8), key === fiber]),
      ['Z → X → Z', [reset[0], 8], reset.join(' : '), fiber === 'reset']];
  }
  if (card === MALUS) {
    const malus = angles.map((a, i) => [a.name, a.share, ratio(...a.share), i === n]);
    return $('trend').clientWidth < 560 ? malus
      : [...malus, ...watched.map(N => ['N = ' + N, survival(N).map(Number), percent(survival(N)).replace('≈ ', ''), N === zeno])];
  }
  if (card === ERASER) {
    const { ports, squares, total } = interferometer(n, erase);
    const show = (name, k) => [name, [k, total], ratio(...lowest([k, total])), false];
    return [show('x = 0', ports[0]), show('x = 1', ports[1]), ...['00', '10', '01', '11'].map(xy => show('xy ' + xy, squares[parseInt(xy, 2)]))];
  }
  if (card === BELLS) {
    return [[L('经典', 'Classical'), [ceiling, 4], ceiling + '/4', games[n].classical],
      ...games.slice(16).map((g, i) => [g.name, g.share, ratio(...g.share), n === 16 + i]),
      ['GHZ', [Math.max(...mermin), 4], Math.max(...mermin) + '/4', false], ['Pauli', [ghzPasses, 4], ghzPasses + '/4', false]];
  }
  return [...Object.entries(statistics).map(([key, s]) => [L(...s.name), s.bunched, ratio(...s.bunched), key === kind]),
    [L('等权三态', 'Equal mix'), restShare, ratio(...restShare), false]];
}
function trend() {
  if (!$('trend').clientWidth) return;
  const rows = bars(), g = kit.plot($('trend'), { x: [0, rows.length], y: [0, 1], pad: [6, 6, 4, 18] });
  g.axes({ xTicks: rows.map(([name], i) => [i + 0.5, name]), frame: false });
  rows.forEach(([, [a, b], text, chosen], i) => {
    g.rect(i + 0.06, 0, i + 0.94, 1, magenta, { alpha: 0.2 });
    g.rect(i + 0.06, 0, i + 0.94, a / b, cyan, { alpha: 0.5 });
    g.text(i + 0.5, 0.5, text, sigma, { align: 'center' });
    if (chosen) g.line([[i + 0.06, 0], [i + 0.94, 0]], amber, { width: 4 });
  });
  if (card === BELLS) g.line([[0.06, TSIRELSON], [2.94, TSIRELSON]], sigma, { width: 1.4, dash: [5, 4] });
}

// Coherent, which-way and eraser: the pointer stop and the detector basis.
const MODES = [[0, false], [4, false], [4, true]];
function selected(button) {
  const data = button.dataset;
  if (data.fiber) return data.fiber === fiber;
  if (data.zeno) return +data.zeno === zeno;
  if (data.mode) return MODES[data.mode][0] === n && MODES[data.mode][1] === erase;
  if (data.reading) return data.reading === reading;
  if (data.kind) return data.kind === kind;
  return +data.tick === n;
}
function update() {
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    button.setAttribute('aria-pressed', selected(button));
  }
  $('tick').value = n;
  $('slider').value = n + base();
  $('tick').setAttribute('aria-valuetext', value(n));
  $('slider').setAttribute('aria-valuetext', value(n));
  $('selected').textContent = value(n);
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
  format: (t, max) => Math.floor(t) + ' <small>/ ' + max + '</small>',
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
  $('counts').textContent = [
    '32 + 32 = 64 × ' + words.slice(1).filter(v => split(v).length === 32).length,
    '|A ∩ B|: ' + ['same', 'x1', 'x2', 'x3', 'flip'].map(k => experiments[k].hits).join(', '),
    'P: ' + angles.map(a => ratio(...a.share)).join(', '),
    'CHSH: ' + ratio(ceiling, 4) + ' < ' + games.slice(16).map(g => ratio(...g.share)).join(' < '),
    'GHZ: ' + Math.max(...mermin) + '/4 → ' + ghzPasses + '/4',
    symmetric.length + ' + ' + antisymmetric.length + ' = ' + (symmetric.length + antisymmetric.length),
  ].join(' · ');
  update();
}
function resetView() {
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
    fiber = 'x1';
    zeno = 4;
    erase = true;
    reading = 'ZZ';
    kind = 'boson';
    const play = !TRV.still && !TRV.reduceMotion && (!opening || TRV.figure);
    n = play ? 0 : p.still;
    clock.rate = p.rate;
    clock.setMax(p.max, true);
    clock.set(n, true);
    $('slider').min = base();
    $('slider').max = p.max + base();
    $('tick').max = p.max;
    resetView();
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
  const data = button.dataset;
  if (data.fiber) fiber = data.fiber;
  else if (data.zeno) zeno = +data.zeno;
  else if (data.mode) [n, erase] = MODES[data.mode];
  else if (data.reading) reading = data.reading;
  else if (data.kind) kind = data.kind;
  else n = +data.tick;
  clock.set(n, true);
  update();
  if (event.detail) stage.focus({ preventScroll: true });
};
$('prev').onclick = () => clock.stepBy(-1);
$('next').onclick = () => clock.stepBy(1);
$('reset').onclick = resetView;
$('tick').oninput = e => seek(+e.target.value);
$('slider').oninput = e => seek(+e.target.value - base());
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
  else if (key === 'r') resetView();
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
cards.pick(cards.initial(FIBER));
copyEvidence();
window.TRV_THUMB = async () => { await kit.ready(); paint.now(); };
window.QPROB_DEBUG = Object.freeze({
  get state() { return { card, n, fiber, zeno, erase, reading, kind, t: clock.t, playing: clock.playing }; },
  get audit() {
    return structuredClone({
      names: words.map(name), prepared: PREPARED, bell: BELL, afterX, reset, angles, watched, games, mermin, ghzProduct, ghzPasses,
      experiments: Object.fromEntries(Object.entries(experiments).map(([k, e]) => [k, { fiber: e.fiber, hits: e.hits }])),
      statistics: Object.fromEntries(Object.entries(statistics).map(([k, s]) => [k, s.bunched])),
      restShare, pointers, symmetric, antisymmetric, readings: Object.keys(readings).map(k => [k, agree(BELL, k), agree(PRODUCT, k)]),
    });
  },
  cell, omega, split, interferometer, paulis: (i, e) => paulis(interferometer(i, e)),
  survival: (N, k) => survival(N, k).map(String), percent: (a, b) => percent([BigInt(a), BigInt(b)]),
});
