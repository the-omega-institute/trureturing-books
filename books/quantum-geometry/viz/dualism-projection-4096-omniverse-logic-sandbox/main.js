'use strict';

// Exact finite algebra. This block also runs without a browser for offline audits.
function dualismMath() {
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const axis = [0, 1, 2];
  const words = range(64);
  const digit = (w, k) => (w >> (2 * k)) & 3;
  const ellDual = (h) => ((h >> 3) ^ (h >> 7) ^ (h >> 11)) & 1;
  const packPair = (wOut, wIn) => 64 * wOut + wIn;
  const pairToAxis = (pair) => {
    const wOut = pair >> 6, wIn = pair & 63;
    return axis.reduce((h, k) => h | ((4 * digit(wOut, k) + digit(wIn, k)) << (4 * k)), 0);
  };
  const axisToPair = (h) => {
    let wOut = 0, wIn = 0;
    for (const k of axis) {
      wOut |= digit(h, 2 * k + 1) << (2 * k);
      wIn |= digit(h, 2 * k) << (2 * k);
    }
    return packPair(wOut, wIn);
  };
  const psiST = (pair) => [pair >> 6, (pair & 63) ^ (pair >> 6)];
  const psiSTInverse = (r, q) => packPair(r, r ^ q);
  const isClassical8 = (w) => ((w ^ (w >> 1)) & 21) === 0;
  const sectorOf = (wOut, wIn) => Number(!isClassical8(wOut)) + Number(!isClassical8(wIn));
  const kleinNeg64 = (w) => axis.reduce((v, k) => v | ([3, 1, 2, 0][digit(w, k)] << (2 * k)), 0);
  const designated = (w) => axis.every((k) => digit(w, k) !== 0);
  const classical = words.filter(isClassical8);
  const quantum = words.filter((w) => !isClassical8(w));
  const kleinFixed = words.filter((w) => kleinNeg64(w) === w);

  function inspect(pair) {
    const [wOut, time] = psiST(pair);
    const wIn = pair & 63, hAxis = pairToAxis(pair);
    return { hPair: pair, hAxis, wOut, wIn, space: wOut, time, fixed: time === 0,
      fiber: ellDual(hAxis), sector: sectorOf(wOut, wIn), roundTrip: axisToPair(hAxis) };
  }

  // Subspaces of Q² represented by integer spanning vectors. Determinants test
  // independence and line equality exactly for these small rational witnesses.
  function span(vectors) {
    const first = vectors.find(([x, y]) => x !== 0 || y !== 0);
    if (!first) return [];
    return vectors.some(([x, y]) => first[0] * y !== first[1] * x) ? [[1, 0], [0, 1]] : [first];
  }
  function intersect(a, b) {
    if (!a.length || !b.length) return [];
    if (a.length === 2) return b;
    if (b.length === 2) return a;
    return span([...a, ...b]).length === 1 ? a : [];
  }
  const pX = [[1, 1]], pZ = [[1, 0]], pNotZ = [[0, 1]];
  const latticeSides = (p) => [
    intersect(p, span([...pZ, ...pNotZ])).length,
    span([...intersect(p, pZ), ...intersect(p, pNotZ)]).length
  ];
  const truthTables = range(16).map((mask) => range(4).map((i) => (mask >> i) & 1));

  const conjugate = ([scalar, ...imaginary]) => [scalar, ...imaginary.map((x) => x === 0 ? 0 : -x)];
  const add = (a, b, sign = 1) => a.map((x, i) => x + sign * b[i]);
  // Low half first: (a,b)(c,d) = (ac − conjugate(d)b, da + b conjugate(c)).
  function multiply(left, right) {
    if (left.length === 1) {
      const product = left[0] * right[0];
      return [product === 0 ? 0 : product];
    }
    const n = left.length / 2;
    const a = left.slice(0, n), b = left.slice(n), c = right.slice(0, n), d = right.slice(n);
    return [
      ...add(multiply(a, c), multiply(conjugate(d), b), -1),
      ...add(multiply(d, a), multiply(b, conjugate(c)))
    ];
  }
  const basis = (i) => range(16).map((j) => Number(i === j));
  const A = add(basis(1), basis(10));
  const B = add(basis(4), basis(15), -1);
  const AA = multiply(A, A), AB = multiply(A, B);
  const sedenion = {
    A, B, AA, AB,
    associativeLeft: multiply(multiply(basis(1), basis(2)), basis(4)),
    associativeRight: multiply(basis(1), multiply(basis(2), basis(4))),
    alternativeLeft: multiply(AA, B), alternativeRight: multiply(A, AB)
  };

  function audit() {
    const fibers = [0, 0], sectors = [0, 0, 0], productCounts = [[0, 0], [0, 0]];
    const radix = 1 << 12;
    const seen = new Set();
    let fixed = 0, inverse = true, linear = true;
    const generators = range(12).map((bit) => psiST(1 << bit));
    for (let pair = 0; pair < radix; pair++) {
      const row = inspect(pair);
      fibers[row.fiber]++;
      sectors[row.sector]++;
      productCounts[Number(!isClassical8(row.wOut))][Number(!isClassical8(row.wIn))]++;
      fixed += Number(row.fixed);
      seen.add(packPair(row.space, row.time));
      inverse &&= psiSTInverse(row.space, row.time) === pair && row.roundTrip === pair;
      let r = 0, q = 0;
      generators.forEach(([gr, gq], bit) => {
        if (pair & (1 << bit)) { r ^= gr; q ^= gq; }
      });
      linear &&= r === row.space && q === row.time;
    }
    const rank = Number(fibers.every((count) => count > 0));
    const p = 42, q = 0, notP = kleinNeg64(p);
    return {
      projection: { fibers, rank, nullity: 12 - rank, witness: { word: 8, value: ellDual(8) } },
      spacetime: { fixed, dynamic: radix - fixed, inverse, linear, unique: seen.size, hub: inspect(packPair(42, 42)) },
      partition: { classical: [...classical], quantum: quantum.length, sectors, productCounts, shares: sectors.map((n) => n / 64) },
      logic: {
        boolean: { count: truthTables.length, truthTables: truthTables.map((table) => [...table]) },
        orthomodular: { ray: [1, 1], dimensions: latticeSides(pX), commuting: latticeSides(pZ) },
        klein: {
          involutive: words.every((w) => kleinNeg64(kleinNeg64(w)) === w),
          fixed: [...kleinFixed], classicalFixed: kleinFixed.filter(isClassical8),
          designated: words.filter(designated),
          nonExplosion: { p, notP, q, refutes: designated(p) && designated(notP) && !designated(q) }
        },
        sedenion: Object.fromEntries(Object.entries(sedenion).map(([key, coefficients]) => [key, [...coefficients]]))
      }
    };
  }

  return Object.freeze({ ellDual, psiST, psiSTInverse, packPair, pairToAxis, axisToPair, isClassical8,
    sectorOf, kleinNeg64, designated, multiply, inspect, audit });
}

globalThis.__DUALISM_4096_MATH__ = dualismMath();

if (typeof window !== 'undefined') {
  const math = window.__DUALISM_4096_MATH__;
  const exact = math.audit();
  const { TRV } = window;
  const { kit, L, palette: P } = TRV;
  const { clamp } = kit;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage'), canvas = $('cv'), handle = $('stageHandle');
  const presets = {
    'rank-one-projection': { start: 0, still: 1, view: [-0.43, 0.46] },
    'spacetime-bijection': { start: 7 / 63, still: 7 / 63, view: [-0.30, 0.91] },
    'visible-dark-tripartition': { start: 0.68, still: 0.68, view: [-0.28, 0.97] },
    'four-tier-logic': { start: 42 / 63, still: 42 / 63, view: [-0.38, 0.68] },
    'formal-audit': { start: 2709 / 4095, still: 2709 / 4095, view: [-0.29, 0.94] }
  };
  const notes = {
    'rank-one-projection': [
      '推动滑块，让八个高位块叠成两个读数。每边始终有 2048 态。',
      'Scrub to fold the eight high-bit blocks into two readouts, each with 2,048 states.'
    ],
    'spacetime-bijection': [
      '对角线上的 64 个点有零时间差。选一条弦查看它的两个端点。',
      'The 64 diagonal states have zero time delta. Select a chord to inspect its endpoints.'
    ],
    'visible-dark-tripartition': [
      '按端点类型将矩阵分成四块。两条混合带合计 896 态。',
      'Endpoint type divides the matrix into four blocks. The two mixed bands total 896 states.'
    ],
    'four-tier-logic': [
      '依次改变真值表、子空间、克莱因否定与乘积括号。',
      'Explore truth tables, subspace operations, Klein negation and product brackets.'
    ],
    'formal-audit': [
      '选一个跃迁，同时核对它的两种编码、奇偶读数、时间差与端点分区。',
      'Select a transition and check both encodings, its parity, time delta and endpoint sector.'
    ]
  };
  const modelNames = {
    'rank-one-projection': ['二元压缩', 'Binary compression'],
    'spacetime-bijection': ['空间脊与时间流', 'Space spine and time flow'],
    'visible-dark-tripartition': ['可见岛与暗海', 'Visible island and dark sea'],
    'four-tier-logic': ['从布尔岛到四级逻辑', 'From the Boolean island to four logic tiers'],
    'formal-audit': ['形式导航', 'Formal navigation']
  };
  const logicViews = {
    boolean: [-0.24, 0.94], orthomodular: [-0.30, 0.92],
    klein: presets['four-tier-logic'].view, sedenion: [-0.28, 0.86]
  };
  const S = { preset: 'rank-one-projection', lens: 'num', logic: 'klein', wOut: 42 };
  const isScene = (id) => S.preset === id;
  const isLogic = (id) => isScene('four-tier-logic') && S.logic === id;
  const hex = (n) => '0x' + n.toString(16).toUpperCase().padStart(3, '0');
  const sectorNames = () => [L('可见', 'Visible'), L('视界', 'Horizon'), L('暗海', 'Dark sea')];
  const indexAt = (t, n) => Math.round(t * (n - 1));
  const currentPair = () => isScene('spacetime-bijection') ?
    math.packPair(S.wOut, indexAt(clock.t, 64)) : indexAt(clock.t, 4096);
  const logicIndex = () => indexAt(clock.t, { boolean: 16, orthomodular: 2, klein: 64, sedenion: 2 }[S.logic]);
  const currentBracket = () => logicIndex() === 0 ? 'left' : 'right';

  const solidOptions = { canvas, onChange: () => paint() };
  const sc = kit.solid(stage, solidOptions);
  const boxFaces = [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
  function box(id, [x, y, z], [w, d, h], color, options = {}) {
    const x0 = x - w / 2, x1 = x + w / 2, y0 = y - d / 2, y1 = y + d / 2;
    const z0 = z - h / 2, z1 = z + h / 2;
    sc.poly(id, {
      vertices: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
      faces: boxFaces
    }, { color, edges: P.panelEdge, ...options });
  }
  const tick = (i) => -1.04 + (i + 0.5) * 2.08 / 64;
  const untick = (x) => clamp(Math.floor((x + 1.04) * 64 / 2.08), 0, 63);
  const chordPickPrefix = 'time-chord:';
  const sectorColor = (k) => [P.cyan, P.magenta, P.violet][k];
  const selected = (point, r = 0.045) => sc.bead(point, { color: P.amber, r, key: 'selected' });
  const classes = exact.partition.classical;
  const endpoints = [...classes, ...Array.from({ length: 64 }, (_, w) => w).filter((w) => !math.isClassical8(w))];
  const slot = (word) => endpoints.indexOf(word);
  let handlePoint = null;

  function drawProjection(t) {
    const fiberColors = [P.cyan, P.magenta];
    for (let bits = 0; bits < 8; bits++) {
      const x = bits & 1, y = (bits >> 1) & 1, z = bits >> 2;
      const fiber = math.ellDual((x << 3) | (y << 7) | (z << 11));
      const start = [(x - .5) * .96, (y - .5) * .96, (z - .5) * .96];
      const end = [(fiber - .5) * 1.45, 0, (bits >> 1) * .37 - .54];
      const c = start.map((v, i) => v + t * (end[i] - v));
      const size = [0.84 + .24 * t, 0.84 + .12 * t, .84 - .48 * t];
      box('fiber-' + bits, c, size, fiberColors[fiber], { pick: false });
      if (bits === 1) handlePoint = [c[0] + size[0] / 2, c[1] - size[1] / 2, c[2] + size[2] / 2];
    }
    if (t >= .55 && !TRV.thumbMode) {
      for (const fiber of [0, 1]) {
        const x = (fiber - .5) * 1.45;
        sc.tag('fiber-label-' + fiber, [x, -.54, -.82], String(fiber), 'num backed', { occlude: false });
      }
    }
  }

  function drawSpacetime() {
    const row = math.inspect(currentPair());
    const level = -.37;
    box('pair-grid', [0, 0, level - .08], [2.08, 2.08, .16], P.violet);
    drawGrid(level);
    const spine = (w) => [tick(w), tick(w), level + .022];
    sc.line([spine(0), spine(63)], { color: P.cyan, width: 3 });
    for (let w = 0; w < 64; w++) {
      const [x, y, z] = spine(w);
      sc.line([[x - .014, y + .014, z], [x + .014, y - .014, z]], { color: P.sigma, width: 1 });
    }
    const a = spine(row.wIn), b = spine(row.wOut);
    const cell = [tick(row.wIn), tick(row.wOut), level + .03];
    if (!row.fixed) {
      const path = Array.from({ length: 25 }, (_, i) => {
        const u = i / 24;
        return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + .68 * Math.sin(Math.PI * u)];
      });
      sc.tube('time-chord', path, { r: .023, color: P.magenta, id: chordPickPrefix + row.hPair });
      sc.line([a, cell, b], { color: P.amber, dash: [4, 3] });
    }
    selected(b);
    handlePoint = cell;
  }

  function drawGrid(z) {
    for (let k = 8; k < 64; k += 8) {
      const t = -1.04 + k * 2.08 / 64;
      sc.line([[t, -1.04, z + .006], [t, 1.04, z + .006]], { color: P.sigma, alpha: .30 });
      sc.line([[-1.04, t, z + .006], [1.04, t, z + .006]], { color: P.sigma, alpha: .30 });
    }
  }

  function drawPartition(t, row) {
    const counts = exact.partition.productCounts;
    const edges = [-1.04, -1.04 + 2.08 * classes.length / 64, 1.04];
    const gap = row ? 0 : .072 * t;
    for (const out of [0, 1]) {
      for (const input of [0, 1]) {
        const x = (edges[input] + edges[input + 1]) / 2 + (input - .5) * gap;
        const y = (edges[out] + edges[out + 1]) / 2 + (out - .5) * gap;
        const z = -.25 + gap * (2 - out - input);
        const color = sectorColor(out + input);
        box('sector-' + out + '-' + input, [x, y, z - .09],
          [edges[input + 1] - edges[input], edges[out + 1] - edges[out], .18], color);
        if (!row && !TRV.thumbMode) {
          sc.tag('area-' + out + '-' + input, [x, y, z + .025], String(counts[out][input]), 'num backed', { occlude: false });
        }
      }
    }
    if (row) {
      drawGrid(-.25);
      const z = -.22;
      handlePoint = [tick(slot(row.wIn)), tick(slot(row.wOut)), z];
      sc.line([[handlePoint[0], -1.04, z], [handlePoint[0], 1.04, z]], { color: P.amber, width: 1 });
      sc.line([[-1.04, handlePoint[1], z], [1.04, handlePoint[1], z]], { color: P.amber, width: 1 });
      selected(handlePoint);
    } else {
      handlePoint = [1.04 + gap / 2, -.07, -.22];
    }
  }

  function drawBoolean(mask) {
    exact.logic.boolean.truthTables.forEach((table, i) => {
      const x = (i % 4 - 1.5) * .53, y = (1.5 - (i >> 2)) * .53;
      const z = i === mask ? -.02 : -.22;
      box('truth-' + i, [x, y, z - .10], [.49, .49, .20], P.violet);
      table.forEach((bit, k) => {
        box('bit-' + i + '-' + k, [x + (k % 2 - .5) * .22, y + (.5 - (k >> 1)) * .22, z + .025],
          [.18, .18, .05], bit ? P.cyan : P.faint, { edges: false, pick: false });
      });
      if (i === mask) handlePoint = [x, y, z + .10];
    });
  }

  function drawOrthomodular(side) {
    const z = -.20, a = [-.92, -.92, z + .045], b = [.92, .92, z + .045];
    box('rational-plane', [0, 0, z - .09], [2.08, 2.08, .18], P.violet, { pick: false });
    drawGrid(z);
    const color = side === 0 ? P.cyan : P.sigma;
    sc.line([[-1.03, 0, z + .018], [1.03, 0, z + .018]], { color: P.sigma, width: 1 });
    sc.line([[0, -1.03, z + .018], [0, 1.03, z + .018]], { color: P.sigma, width: 1 });
    sc.line([a, b], { color, width: side === 0 ? 4 : 1.5, dash: side === 0 ? null : [4, 3] });
    handlePoint = side === 0 ? b : [0, 0, z + .045];
    if (side === 1) selected(handlePoint, .08);
  }

  const kleinPosition = (w) => [0, 2, 4].map((k) => (((w >> k) & 3) - 1.5) * .39);
  function drawKlein(w) {
    const fixed = exact.logic.klein.fixed;
    const target = math.kleinNeg64(w);
    box('klein-footprint', [0, 0, -.82], [2.16, 2.16, .14], P.violet, { pick: false });
    for (let k = -2; k <= 2; k++) {
      const x = k * .39;
      sc.line([[x, -.78, -.743], [x, .78, -.743]], { color: P.sigma, alpha: .5 });
      sc.line([[-.78, x, -.743], [.78, x, -.743]], { color: P.sigma, alpha: .5 });
    }
    for (let i = 0; i < 64; i++) {
      const on = i === w || i === target;
      box('klein-' + i, kleinPosition(i), [.34, .34, .34],
        on ? P.amber : fixed.includes(i) ? P.cyan : P.violet,
        { alpha: on || fixed.includes(i) ? 1 : .10, pick: on || fixed.includes(i) });
    }
    const a = kleinPosition(w), b = kleinPosition(target);
    handlePoint = [a[0], a[1] - .18, a[2] + .19];
    if (w !== target) sc.line([a, b], { color: P.amber, dash: [5, 4], width: 1.5 });
    else sc.ring(handlePoint, { r: .13, color: P.amber });
  }

  function drawSedenion(side) {
    const y = .41;
    const { alternativeLeft, alternativeRight } = exact.logic.sedenion;
    box('bracket-board', [0, 0, -.28], [2.08, 1.96, .16], P.violet, { pick: false });
    ['A', 'A', 'B'].forEach((factor, i) => {
      const x = (i - 1) * .64;
      box('factor-' + i, [x, y, -.10], [.52, .43, .20], i === 2 ? P.magenta : P.cyan, { pick: false });
      if (!TRV.thumbMode) sc.tag('factor-label-' + i, [x, y, .045], factor, 'num backed', { occlude: false });
      const groupX = side === 0 ? -.32 : .32;
      const joined = side === 0 ? i < 2 : i > 0;
      sc.line([[x, y - .23, -.04], [joined ? groupX : x, -.09, -.04], [0, -.53, -.04]], { color: P.sigma, width: 2 });
    });
    const result = side === 0 ? alternativeLeft : alternativeRight;
    for (const [i, basis] of [4, 15].entries()) {
      const coefficient = result[basis];
      const height = .03 + .14 * Math.abs(coefficient);
      const x = .33 * (i - .5) * 2;
      box('result-' + basis, [x, -.58, -.20 + height / 2], [.48, .34, height],
        coefficient === 0 ? P.faint : coefficient > 0 ? P.cyan : P.magenta, { pick: false });
      if (!TRV.thumbMode) sc.tag('coefficient-' + basis, [x, -.61, -.16 + height],
        coefficient + 'e<sub>' + basis + '</sub>', 'num backed', { occlude: false });
    }
    handlePoint = [side === 0 ? -.32 : .32, -.09, .03];
  }

  function pickStage(event) {
    const hit = sc.hit(event);
    if (!hit) return false;
    const [x, y, z] = hit.point;
    if (isScene('spacetime-bijection') && hit.id.startsWith(chordPickPrefix)) {
      const { wOut, wIn } = math.inspect(Number(hit.id.slice(chordPickPrefix.length)));
      choosePair(wOut, wIn);
    } else if (isScene('spacetime-bijection') && hit.id === 'pair-grid' && z > -.38) {
      choosePair(untick(y), untick(x));
    } else if (isScene('formal-audit') && hit.id.startsWith('sector-') && z > -.26) {
      seek(math.packPair(endpoints[untick(y)], endpoints[untick(x)]) / 4095);
    } else if (isLogic('boolean') && hit.id.startsWith('truth-')) {
      seek(Number(hit.id.slice(6)) / 15);
    } else if (isLogic('klein') && hit.id.startsWith('klein-')) {
      seek(Number(hit.id.slice(6)) / 63);
    } else return false;
    return true;
  }

  function labels(items) {
    $('legend').innerHTML = items.map(([color, text]) => '<span><i class="sw ' + color + '"></i>' + text + '</span>').join('');
  }
  function readouts(title, value, detail, subLabel, subValue, help, legend) {
    $('hudTitle').textContent = S.lens === 'model' ? L(...modelNames[S.preset]) : title;
    $('hudValue').textContent = value;
    $('hudDetail').textContent = detail;
    $('readLabel').textContent = title;
    $('readValue').textContent = value;
    $('detailLabel').textContent = subLabel;
    $('detailValue').textContent = subValue;
    $('stageHelp').textContent = help;
    labels(legend);
  }
  const boardLegend = () => [
    ['cy', L('可见', 'Visible')], ['mg', L('视界', 'Horizon')], ['vi', L('暗海', 'Dark sea')]
  ];
  const mathLabel = () => L('整数读数', 'Exact readout');
  const stagePickHelp = () => L('点矩阵选跃迁；在外侧拖动可旋转。', 'Select a transition on the matrix. Drag outside it to orbit.');

  function projectionReadout() {
    const { fibers, rank, nullity, witness } = exact.projection;
    readouts(L('秩一投影', 'Rank-one projection'), fibers.join(' : '),
      '2048 : 1 · ' + L('秩', 'rank') + ' ' + rank + ' · ' + L('零度', 'nullity') + ' ' + nullity,
      'ℓdual(hₐₓᵢₛ)', 'b₀,₃ ⊕ b₁,₃ ⊕ b₂,₃ · ' + hex(witness.word) + ' → ' + witness.value,
      L(...notes[S.preset]), [['cy', L('纤维 0', 'Fiber 0')], ['mg', L('纤维 1', 'Fiber 1')]]);
  }

  function spacetimeReadout() {
    const { fixed, dynamic } = exact.spacetime;
    const row = math.inspect(currentPair());
    const title = row.fixed ? L('静态空间点', 'Static space point') : L('动态时间弦', 'Dynamic time chord');
    const encoding = row.hPair === exact.spacetime.hub.hPair ? '0xAAA = 2730 = 42 × 65' : hex(row.hPair);
    readouts(title, row.wIn + ' → ' + row.wOut,
      'ΨST = (' + row.space + ', ' + row.time + ') · ' + encoding,
      L('对角线与其余跃迁', 'Diagonal and off-diagonal'), fixed + ' + ' + dynamic + ' = 4096 · ' + dynamic + ' = 96 × 42',
      stagePickHelp(), [['cy', fixed + L(' 个固定点', ' fixed points')], ['mg', dynamic + L(' 个时间弦', ' time chords')],
        ['am', L('所选跃迁', 'Selection')]]);
  }

  function partitionReadout() {
    const { sectors, shares } = exact.partition;
    const help = S.lens === 'model'
      ? L('若暗海对应引力曲率与惯性静质量背景，这一分区便与宇宙中可见重子占少数、暗成分占多数的格局定性呼应。由 1 : 14 : 49 推导宇宙密度仍是开放问题。',
        'If the dark sea represents gravitational curvature and inertial rest mass, the partition qualitatively echoes the small baryon share and dominant dark sector. Deriving cosmological densities from 1 : 14 : 49 remains open.')
      : L('两条品红带各有 448 态。比例是有限计数，宇宙密度的推导仍是开放问题。',
        'Each magenta band contains 448 states. The ratios count finite states. Cosmological density derivation remains open.');
    readouts(L('端点分区', 'Endpoint partition'), sectors.join(' + '),
      shares.map((n) => n + '/64').join(' + ') + ' = 1',
      L('经典端点与壳层端点', 'Classical and shell endpoints'), '(8 + 56)² = ' + sectors.reduce((a, b) => a + b),
      help, boardLegend());
  }

  function logicReadout(i) {
    const { boolean, orthomodular, klein, sedenion } = exact.logic;
    if (S.logic === 'boolean') {
      readouts(L('布尔联结词', 'Boolean connectives'), '2⁴ = ' + boolean.count, '00 · 01 · 10 · 11 → ' + boolean.truthTables[i].join(' · '),
        L('所选真值表', 'Selected truth table'), i.toString(2).padStart(4, '0') + '₂ · f = ' + i,
        L('每块以从上到下、从左到右的顺序列出四个输出。', 'Each tile maps the four inputs to outputs in row order.'),
        [['cy', '1'], ['dm', '0']]);
    } else if (S.logic === 'orthomodular') {
      const equation = i === 0 ? 'Pₓ ∩ (P𝓏 + P¬𝓏) = Pₓ' : '(Pₓ ∩ P𝓏) + (Pₓ ∩ P¬𝓏) = {0}';
      readouts(L('有理子空间格', 'Rational subspace lattice'), i === 0 ? 'Pₓ = span(1,1)' : '{0}', equation,
        mathLabel(), 'dim ' + orthomodular.dimensions.join(' ≠ '),
        L('滑块切换等式两边。青色斜线表示 Pₓ，琥珀色点表示零子空间。', 'Scrub between the two expressions. The cyan diagonal is Pₓ, and the amber point is the zero subspace.'),
        [['cy', 'Pₓ'], ['ik', 'P𝓏, P¬𝓏'], ['am', '{0}']]);
    } else if (S.logic === 'klein') {
      const n = math.kleinNeg64(i), { p, notP, q } = klein.nonExplosion;
      readouts(L('克莱因双端否定', 'Klein bilateral negation'), i + (n === i ? ' = ¬' : ' → ¬ = ') + n,
        klein.classicalFixed.length + L(' 个经典不动点 · ', ' classical fixed points · ') + klein.fixed.length + L(' 个自反点', ' reflexive fixed points'),
        L('自反值', 'Reflexive values'), klein.fixed.join(', '),
        'Tdes = {1₄, 2₄, 3₄}³ · v(P) = v(¬P) = ' + p + (notP === p ? ' ∈ Tdes' : '') + ' · v(Q) = ' + q + ' ∉ Tdes',
        [['cy', L('不动点', 'Fixed points')], ['vi', L('互换点', 'Exchanged points')], ['am', L('所选点', 'Selection')]]);
    } else {
      const equation = i === 0 ? '(A·A)·B = ' + sedenion.AA[0] + 'B' : 'A·(A·B) = ' + sedenion.alternativeRight[4];
      const signs = (sedenion.associativeLeft[7] > 0 ? '+e₇' : '−e₇') + ' ≠ ' + (sedenion.associativeRight[7] > 0 ? '+e₇' : '−e₇');
      readouts(L('低半部优先倍增', 'Low-half-first doubling'), equation, 'A = e₁ + e₁₀ · B = e₄ − e₁₅',
        L('结合律反例', 'Associativity witness'), '(e₁e₂)e₄ = ' + signs + ' = e₁(e₂e₄)',
        L('切换括号，跟踪相同的 A、A、B 如何产生两个结果。', 'Switch brackets to trace two outputs from the same A, A and B.'),
        [['cy', 'A'], ['mg', 'B'], ['ik', L('乘积路径', 'Product path')]]);
    }
  }

  function formalReadout(row) {
    readouts(L('两种编码', 'Two encodings'), hex(row.hAxis) + ' ↔ ' + hex(row.hPair),
      'ℓdual = ' + row.fiber + ' · ΨST = (' + row.space + ', ' + row.time + ')',
      L('端点分区', 'Endpoint partition'), sectorNames()[row.sector] + ' · ' + row.wIn + ' → ' + row.wOut,
      stagePickHelp(), [...boardLegend(), ['am', L('所选跃迁', 'Selection')]]);
  }


  function railCaption(t) {
    if (isScene('spacetime-bijection')) return 'wᵢₙ ' + indexAt(t, 64);
    if (isScene('formal-audit')) return 'hₚₐᵢᵣ ' + hex(indexAt(t, 4096));
    if (isLogic('boolean')) return 'f ' + indexAt(t, 16);
    if (isLogic('orthomodular')) return indexAt(t, 2) === 0 ? L('左式', 'Left side') : L('右式', 'Right side');
    if (isLogic('klein')) return 'w ' + indexAt(t, 64);
    if (isLogic('sedenion')) return indexAt(t, 2) === 0 ? '(AA)B' : 'A(AB)';
    return 'λ ' + t.toFixed(2);
  }

  function railLabel() {
    if (isScene('spacetime-bijection')) return L('输入端点', 'Input endpoint');
    if (isScene('formal-audit')) return L('跃迁编码', 'Packed transition');
    if (isLogic('boolean')) return L('真值表编号', 'Truth table index');
    if (isLogic('orthomodular')) return L('分配律两侧', 'Distributivity expressions');
    if (isLogic('klein')) return L('克莱因否定的输入', 'Input to Klein negation');
    if (isLogic('sedenion')) return L('乘积括号', 'Product bracketing');
    if (isScene('rank-one-projection')) return L('投影折叠进度', 'Projection fold');
    return L('分区展开进度', 'Sector separation');
  }

  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), max: 1, step: .05,
    rate: .32, format: railCaption, onChange: () => paint()
  });
  function seek(t) {
    clock.pause();
    clock.set(t);
  }
  function choosePair(wOut, wIn) {
    S.wOut = wOut;
    seek(wIn / 63);
  }
  function pickSpacetimeExample(event, wIn) {
    choosePair(42, wIn);
    if (event.detail > 0) stage.focus({ preventScroll: true });
  }
  function setLogic(tier, changeView = true) {
    S.logic = tier;
    logicChips.set(tier, true);
    configureRail();
    if (changeView) sc.view(logicViews[tier], 0);
    seek({ boolean: 8 / 15, orthomodular: 0, klein: 42 / 63, sedenion: 0 }[tier]);
  }
  const lensChips = kit.chips($('lensToggle'), 'lens', (lens) => {
    S.lens = lens;
    $('lensPill').textContent = lens.toUpperCase();
    paint();
  });
  const logicChips = kit.chips($('logicToggle'), 'logic', setLogic);
  const bracketChips = kit.chips($('brackets'), 'bracket', (bracket) => seek(bracket === 'left' ? 0 : 1));
  $('spineBtn').addEventListener('click', (event) => pickSpacetimeExample(event, 42));
  $('chordBtn').addEventListener('click', (event) => pickSpacetimeExample(event, 7));
  $('rew').addEventListener('click', () => seek(0));

  function paintHandle(offset) {
    handle.hidden = TRV.still || !handlePoint;
    if (handle.hidden) return;
    const [x, y] = sc.p(handlePoint);
    handle.style.left = clamp(x, 17, sc.W - 17) + 'px';
    const top = stage.querySelector('.hud-tl').getBoundingClientRect().bottom - stage.getBoundingClientRect().top + 16;
    handle.style.top = clamp(y + offset, top, Math.max(top, sc.H - 38)) + 'px';
    handle.setAttribute('aria-label', railLabel() + ' · ' + L('拖动或按方向键调整，按空格播放或暂停',
      'Drag or use arrow keys to adjust. Press Space to play or pause.'));
    handle.setAttribute('aria-valuetext', railCaption(clock.t));
  }

  function frameStage() {
    const aspect = stage.clientWidth / stage.clientHeight;
    const portrait = aspect < 1.15;
    const wide = aspect >= 1.55;
    solidOptions.radius = portrait ? .33 : wide ? (isLogic('klein') ? .43 : .41) : .36;
    solidOptions.cy = isScene('rank-one-projection') ? (portrait ? .53 : .48) : (portrait ? .48 : .43);
  }

  const paint = kit.painter(() => {
    const t = clock.t;
    const axisRange = $('now');
    axisRange.setAttribute('aria-label', railLabel());
    axisRange.setAttribute('aria-valuetext', railCaption(t));
    $('logicToggle').hidden = !isScene('four-tier-logic');
    $('spacetimeControls').hidden = !isScene('spacetime-bijection');
    $('brackets').hidden = !isLogic('sedenion');

    frameStage();
    sc.begin();
    if (isScene('rank-one-projection')) {
      drawProjection(t);
      projectionReadout();
    } else if (isScene('spacetime-bijection')) {
      drawSpacetime();
      spacetimeReadout();
    } else if (isScene('visible-dark-tripartition')) {
      drawPartition(t);
      partitionReadout();
    } else if (isScene('four-tier-logic')) {
      const i = logicIndex();
      if (S.logic === 'boolean') drawBoolean(i);
      if (S.logic === 'orthomodular') drawOrthomodular(i);
      if (S.logic === 'klein') drawKlein(i);
      if (S.logic === 'sedenion') {
        drawSedenion(i);
        bracketChips.set(currentBracket(), true);
      }
      logicReadout(i);
    } else {
      const row = math.inspect(currentPair());
      drawPartition(t, row);
      formalReadout(row);
    }
    sc.end();
    paintHandle(isScene('formal-audit') ? -15 : 0);
  }, [stage]);

  function configureRail() {
    const count = isScene('spacetime-bijection') || isLogic('klein') ? 64 :
      isScene('formal-audit') ? 4096 : isLogic('boolean') ? 16 :
      isLogic('orthomodular') || isLogic('sedenion') ? 2 : 0;
    clock.step = count ? 1 / (count - 1) : .05;
    $('now').step = count > 0 && count < 4096 ? String(clock.step) : 'any';
  }
  let press = null;
  stage.addEventListener('pointerdown', (event) => {
    press = event.button === 0 && !event.target.closest('button') ? [event.clientX, event.clientY] : null;
  });
  stage.addEventListener('click', (event) => {
    if (press && !event.target.closest('button') && Math.hypot(event.clientX - press[0], event.clientY - press[1]) < 5) {
      pickStage(event);
    }
    press = null;
  });
  // The native range and the stage handle share the same rail.
  let grab = null;
  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    handle.setPointerCapture(event.pointerId);
    clock.pause();
    grab = { id: event.pointerId, x: event.clientX, t: clock.t };
  });
  handle.addEventListener('pointermove', (event) => {
    if (grab?.id !== event.pointerId) return;
    seek(grab.t + (event.clientX - grab.x) / Math.max(110, sc.W * .50));
  });
  handle.addEventListener('lostpointercapture', () => { grab = null; });
  handle.addEventListener('click', (event) => {
    if (event.detail === 0) clock.toggle();
  });
  handle.addEventListener('keydown', (event) => {
    const delta = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key];
    if (delta == null) return;
    event.preventDefault();
    seek(clock.t + delta * clock.step);
  });

  function applyPreset(id) {
    const preset = presets[id];
    S.preset = id;
    S.wOut = 42;
    S.logic = 'klein';
    logicChips.set(S.logic, true);
    configureRail();
    sc.view(preset.view, 0);
    seek(TRV.still || TRV.embed ? preset.still : preset.start);
    sc.refresh();
  }
  const cards = kit.cards($('presets'), { presets, notes, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset });

  // Both languages live in each box. Copy the resolved links before the drawer can open.
  const drawerEl = $('drawer'), appEl = $('app'), infoBtn = $('infoBtn');
  function syncEvidence() {
    const boxes = [...$('evidence').querySelectorAll('.lean')].map((box) => {
      const copy = box.cloneNode(true);
      copy.removeAttribute('id');
      copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      return copy;
    });
    $('drawerEvidence').replaceChildren(...boxes);
  }
  syncEvidence();
  new MutationObserver(() => {
    if (!drawerEl.hidden) syncEvidence();
  }).observe($('evidence'), { childList: true, subtree: true, characterData: true, attributes: true });
  infoBtn.addEventListener('click', syncEvidence);
  TRV.drawer({ drawer: drawerEl, open: infoBtn, close: $('drawerClose') });

  function syncDrawerModal() {
    const wasInert = appEl.inert;
    appEl.inert = !drawerEl.hidden;
    if (!drawerEl.hidden) {
      appEl.setAttribute('aria-hidden', 'true');
    } else {
      appEl.removeAttribute('aria-hidden');
      // TRV.drawer tries to restore focus while the opener is still inert.
      if (wasInert) infoBtn.focus();
    }
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
  syncDrawerModal();
  document.addEventListener('keydown', (event) => {
    if (drawerEl.hidden || event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const targets = [...drawerEl.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')]
      .filter((el) => el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
    const first = targets[0], last = targets.at(-1);
    if (!targets.includes(document.activeElement) || document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }, true);

  window.__VIZ_API__ = Object.freeze({
    math, audit: math.audit,
    presets: Object.freeze(Object.keys(presets)),
    leanGids: Object.freeze([...$('evidence').querySelectorAll('[data-lean-gid]')].map((a) => a.dataset.leanGid)),
    get state() {
      return { preset: S.preset, lens: S.lens, logic: S.logic, bracket: isLogic('sedenion') ? currentBracket() : null,
        progress: clock.t, playing: clock.playing, logicIndex: logicIndex(),
        transition: isScene('spacetime-bijection') || isScene('formal-audit') ? math.inspect(currentPair()) : null };
    },
    pickPreset(id) { if (Object.hasOwn(presets, id)) cards.pick(id); },
    setLogic(tier) {
      if (!isScene('four-tier-logic') || !Object.hasOwn(logicViews, tier)) return;
      setLogic(tier);
    },
    setLens(lens) { if (lens === 'num' || lens === 'model') lensChips.set(lens); },
    setBracket(bracket) { if (isLogic('sedenion') && (bracket === 'left' || bracket === 'right')) bracketChips.set(bracket); },
    seek
  });
  window.TRV_THUMB = () => { seek(presets['rank-one-projection'].still); paint.now(); };
  cards.pick(cards.initial('rank-one-projection'));
  paint();
}
