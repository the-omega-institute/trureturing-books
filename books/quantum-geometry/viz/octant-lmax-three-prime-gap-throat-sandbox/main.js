/* OMEGA//LMAX-3 · 八分之一球的三层模型截止、连续六素数前缀与克莱因喉道重整 · the octant three-level model cutoff, the
   contiguous six-prime prefix and Klein throat renormalization (Chapter 30, §30.11)
   World (kit.solid): z up, and five pictures:
     aperture  the unit ball cut by x = 0, y = 0 and z = 0 one after another: the kept violet solid shrinks 1 → 1/2 → 1/4
               → 1/8 to the octant ℰ_{1/8}, the ink ruler halves with it, and two cyan prime registers 3 and 2 carry the
               FRACTRAN run of [2/3] from 27 = 3³ to 8 = 2³, where no rule applies any more;
     jet       integer midpoint subdivision of the octant, level L = 0 … 3: each triangle (a, b, c) splits into
               (a, a + b, c + a), (a + b, b, b + c), (c + a, b + c, c) and the centre (a + b, b + c, c + a); cells are
               coloured by their symmetry (cyan S₃, pale violet C_s, violet or magenta C₁ by hand), the chiral triangle
               T₁,₂ and its four children sit in a magnifier, and a ladder 1, η, η², η³ ≡ 0 stands beside;
     register  the 64 cells of level 3; the base-4 address (d₁, d₂, d₃) of cell n gives d_l = 2a_l + b_l, the left
               spinor α = (a₁, a₂, a₃) on the cyan column 8_L, the right spinor β = (b₁, b₂, b₃) on the magenta column
               8_R and the divisor 2^a₁ 3^a₂ 5^a₃ 7^b₁ 11^b₂ 13^b₃ of 30030 on six prime bits; the violet column over the
               cell is its 8 radial sub-cores (8 × 64 = 512);
     corridor  the octant at level L inside a ring of the 16 prime pillars 2 … 53: a prime is lit when it divides the
               norm x² + y² + z² of a vertex; L = 0 … 3 light a gap-free prefix (2 … 13 at L = 3), the unrenormalized
               L = 4 lights 17 … 53 but skips 31, 37 and 47 (magenta broken pillars);
     throat    the areal radius A(r) = (1 + r)²/r of isotropic Schwarzschild with M = 2, revolved over ln r: a chosen
               cell of level 3 enters at r = 1/8 ([8:1:0:0]), passes the waist r = 1 ([1:1:0:0]) and leaves at r = 8
               ([1:8:0:0]) as a fresh cyan octant atom.
   Fractions are pairs of big integers [p, q], q > 0; a number is printed after "=" only when the printed digits are the
   value and after "≈" when they round it. A rail value between two stations is a real state of its own, computed in
   floating point and printed after "≈". Colours are read from the CSS tokens at every frame; amber stays with the HTML
   handle and the active controls, red and green stay in the evidence boxes.
   Probe and controls: window.__LMAX3_TEST__ (also window.__viz). */
(() => {
  'use strict';
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI,
    TAU = 2 * PI,
    DEG = PI / 180;
  const cs = Math.cos,
    sn = Math.sin,
    hypot = Math.hypot,
    abs = Math.abs;
  /** A tolerance for floating-point comparisons (one part in a billion). */
  const TINY = 0.000000001;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, u) => a + (b - a) * u;
  const ease = (x) => x * x * (3 - 2 * x);
  const add = (a, b) => a.map((x, i) => x + b[i]);
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  const scale = (a, k) => a.map((x) => x * k);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => scale(a, 1 / norm(a));
  const mixv = (a, b, t) => add(scale(a, 1 - t), scale(b, t));
  const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const bigText = (_, v) => (typeof v === 'bigint' ? String(v) : v);
  /** A fixed-point decimal that never prints −0. */
  const fix = (x, d) => {
    const s = abs(x).toFixed(d);
    return (x < 0 && Number(s) !== 0 ? '−' : '') + s;
  };
  const C0 = [0, 0, 0],
    UP = [0, 0, 1];
  const E = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ];
  /** The point at the fraction t of the great arc from the unit vector a to the unit vector b. */
  function slerp(a, b, t) {
    const w = Math.acos(clamp(dot(a, b), -1, 1));
    if (w < 0.000001) return a.slice();
    const s = sn(w);
    return add(scale(a, sn((1 - t) * w) / s), scale(b, sn(t * w) / s));
  }
  const arcPts = (a, b, n = 24, r = 1) => sample(n, (t) => scale(slerp(unit(a), unit(b), t), r));
  const sph = (r, th, ph) => [r * sn(th) * cs(ph), r * sn(th) * sn(ph), r * cs(th)];

  /* ---------- colours: the CSS tokens, read afresh at every frame ---------- */
  const TOKENS = { ink: 'ink', dim: 'dim', cyan: 'cyan', magenta: 'magenta', violet: 'violet', sigma: 'sigma', stage: 'stage', void: 'void', lineHot: 'line-hot' };
  const P = {};
  function readPalette() {
    for (const [k, token] of Object.entries(TOKENS)) P[k] = TRV.css('--tr-' + token) || TRV.palette[token];
    return P;
  }
  readPalette();
  /** The red, green and blue channels of a token colour written as #rgb, #rrggbb or rgb(); null for anything else. */
  function channels(c) {
    const s = String(c || '').trim();
    let m = /^#([0-9a-f]{6})$/i.exec(s);
    if (m) {
      const n = parseInt(m[1], 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    m = /^#([0-9a-f]{3})$/i.exec(s);
    if (m) return [...m[1]].map((h) => parseInt(h + h, 16));
    m = /^rgba?\(([^)]+)\)$/i.exec(s);
    if (m) return m[1].split(',').slice(0, 3).map((x) => Number(x.trim()));
    return null;
  }
  /** A blend of two token colours: t = 0 gives a, t = 1 gives b (both read from the theme, never written out). */
  function mix(a, b, t) {
    const x = channels(a),
      y = channels(b);
    if (!x || !y) return t < 0.5 ? a : b;
    return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], clamp(t, 0, 1)))).join(', ')})`;
  }

  /* ---------- exact numbers: fractions [p, q] of big integers, q > 0 ---------- */
  const frac = (p, q = 1n) => {
    if (q < 0n) [p, q] = [-p, -q];
    let [a, b] = [p < 0n ? -p : p, q];
    while (b) [a, b] = [b, a % b];
    return a ? [p / a, q / a] : [0n, 1n];
  };
  const whole = (n) => [BigInt(n), 1n],
    plus = ([a, b], [c, d]) => frac(a * d + c * b, b * d),
    minus = ([a, b], [c, d]) => frac(a * d - c * b, b * d),
    times = ([a, b], [c, d]) => frac(a * c, b * d),
    quo = ([a, b], [c, d]) => frac(a * d, b * c);
  const ZERO = whole(0),
    ONE = whole(1),
    TWO = whole(2),
    HALF = frac(1n, 2n);
  const sq = (a) => times(a, a);
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const equal = (a, b) => cmp(a, b) === 0;
  const Qf = (p, q = 1) => frac(BigInt(p), BigInt(q));
  /** A fraction as a double. */
  const fval = ([p, q]) => Number(p) / Number(q);
  const fstr = ([p, q]) => String(p).replace('-', '−') + (q === 1n ? '' : '/' + q);
  const approx = (x, d = 4) => `≈ ${fix(x, d)}`;
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;
  /** A rational given to the probe: a fraction [p, q], a whole number or a string "p/q"; null for anything else. */
  function toQ(x) {
    if (Array.isArray(x) && x.length === 2) return frac(BigInt(x[0]), BigInt(x[1]));
    if (typeof x === 'number' && Number.isInteger(x)) return whole(x);
    if (typeof x === 'string' && /^\s*-?\d+\s*(\/\s*\d+\s*)?$/.test(x)) {
      const [p, q] = x.split('/').map((s) => s.trim());
      return q ? (BigInt(q) === 0n ? null : frac(BigInt(p), BigInt(q))) : whole(Number(p));
    }
    return null;
  }

  /* ---------- integer vectors ---------- */
  const igcd = (a, b) => {
    a = abs(a);
    b = abs(b);
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const gcd3 = (v) => igcd(igcd(v[0], v[1]), v[2]);
  const iadd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const idot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const n2i = (v) => idot(v, v);
  const det3 = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  /** detGram3 of three integer 3-vectors by the cofactor form det[a b c]²/(‖a‖²‖b‖²‖c‖²), exactly. */
  const gram3 = (a, b, c) => Qf(det3(a, b, c) ** 2, n2i(a) * n2i(b) * n2i(c));
  /** detGram3 written as in Lean: 1 + 2·bargmann3 − κ(a, b) − κ(b, c) − κ(c, a), exactly. */
  function leanGram(a, b, c) {
    const na = n2i(a),
      nb = n2i(b),
      nc = n2i(c),
      ab = idot(a, b),
      bc = idot(b, c),
      ca = idot(c, a);
    const barg = Qf(ab * bc * ca, na * nb * nc);
    return minus(minus(minus(plus(ONE, times(TWO, barg)), Qf(ab * ab, na * nb)), Qf(bc * bc, nb * nc)), Qf(ca * ca, nc * na));
  }
  const vtext = (v) => `(${v.map((x) => String(x).replace('-', '−')).join(', ')})`;
  const vkey = (v) => v.join(',');
  const PRIME_LIST = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
  const PRIMES6 = PRIME_LIST.slice(0, 6);
  const M6 = PRIMES6.reduce((m, p) => m * p, 1);
  function factors(n) {
    const out = [];
    let x = n;
    for (let d = 2; d * d <= x; d++) while (x % d === 0) {
      if (!out.includes(d)) out.push(d);
      x /= d;
    }
    if (x > 1 && !out.includes(x)) out.push(x);
    return out;
  }

  /* ---------- the subdivision: exact integer midpoints, levels 0 … 4 ---------- */
  const PERMS = [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0]
  ];
  const permute = (p, v) => [v[p[0]], v[p[1]], v[p[2]]];
  const cellKey = (vs) => vs.map(vkey).sort().join('|');
  /** The four children of (a, b, c): three corners and the centre, in the orientation of the parent. */
  function split4([a, b, c]) {
    const ab = iadd(a, b),
      bc = iadd(b, c),
      ca = iadd(c, a);
    return [
      [a, ab, ca],
      [ab, b, bc],
      [ca, bc, c],
      [ab, bc, ca]
    ];
  }
  const LEVELS = [[{ v: E.map((e) => e.slice()), addr: [], parent: -1 }]];
  for (let l = 1; l <= 4; l++) LEVELS.push(LEVELS[l - 1].flatMap((cell, i) => split4(cell.v).map((v, d) => ({ v, addr: [...cell.addr, d], parent: i }))));
  for (const cells of LEVELS) {
    const orbits = new Map();
    for (const cell of cells) {
      const key = cellKey(cell.v),
        images = PERMS.map((p) => cellKey(cell.v.map((x) => permute(p, x)))),
        stab = images.filter((k) => k === key).length;
      cell.key = key;
      cell.cls = stab === 6 ? 'S3' : stab === 2 ? 'Cs' : 'C1';
      const orbit = images.slice().sort()[0];
      if (!orbits.has(orbit)) orbits.set(orbit, orbits.size);
      cell.orbit = orbits.get(orbit);
      cell.gram = gram3(...cell.v);
      cell.det = det3(...cell.v);
      cell.units = cell.v.map((x) => unit(x));
      cell.centroid = unit(add(add(cell.units[0], cell.units[1]), cell.units[2]));
      // the hand of a scalene cell: the sign of det with the corners ordered by their norms
      const byNorm = cell.v.slice().sort((x, y) => n2i(x) - n2i(y));
      cell.distinctNorms = new Set(cell.v.map(n2i)).size === 3;
      cell.hand = cell.cls === 'C1' ? Math.sign(det3(...byNorm)) : 0;
    }
  }
  const T_KEY = cellKey([
    [1, 1, 0],
    [2, 1, 1],
    [2, 1, 0]
  ]);
  const T_INDEX = LEVELS[2].findIndex((c) => c.key === T_KEY);
  const T_CELL = LEVELS[2][T_INDEX];
  const T_HAND = T_CELL.hand;
  const T_KIDS = range(4).map((d) => T_INDEX * 4 + d);
  /** Everything a level shows: vertices, norms, primes, gaps, the three kinds of cells and the curvature species. */
  const LEVEL = LEVELS.map((cells, l) => {
    const V = new Map();
    for (const c of cells) for (const x of c.v) V.set(vkey(x), x);
    const verts = [...V.values()];
    const norms = [...new Set(verts.map(n2i))].sort((a, b) => a - b);
    const primes = [...new Set(norms.flatMap(factors))].sort((a, b) => a - b);
    const maxP = primes.length ? primes[primes.length - 1] : 0;
    const gaps = PRIME_LIST.filter((p) => p < maxP && !primes.includes(p));
    const grams = [];
    for (const c of cells) if (!grams.some((g) => equal(g, c.gram))) grams.push(c.gram);
    grams.sort((a, b) => -cmp(a, b));
    const count = (k) => cells.filter((c) => c.cls === k).length;
    return {
      l,
      cells: cells.length,
      verts,
      vertexCount: verts.length,
      expected: ((2 ** l + 2) * (2 ** l + 1)) / 2,
      primitive: verts.filter((x) => gcd3(x) === 1).length,
      norms,
      primes,
      maxP,
      gaps,
      contiguous: primes.every((p, i) => p === PRIME_LIST[i]),
      S3: count('S3'),
      Cs: count('Cs'),
      C1: count('C1'),
      species: new Set(cells.map((c) => c.orbit)).size,
      grams,
      speciesDistinct: grams.length === new Set(cells.map((c) => c.orbit)).size,
      handT: cells.filter((c) => c.cls === 'C1' && c.hand === T_HAND).length,
      handOther: cells.filter((c) => c.cls === 'C1' && c.hand === -T_HAND).length,
      nonneg: cells.filter((c) => cmp(c.gram, ZERO) >= 0).length,
      leanForm: cells.filter((c) => equal(c.gram, leanGram(...c.v))).length,
      scalene: cells.filter((c) => c.cls !== 'C1' || c.distinctNorms).length
    };
  });
  /** Adding the oriented boundaries of the four children of every parent: the inner edges cancel in pairs. */
  const CANCEL = (() => {
    let parents = 0,
      ok = 0;
    for (let l = 1; l <= 4; l++)
      LEVELS[l - 1].forEach((parent) => {
        parents++;
        const tally = new Map();
        const put = (x, y, s) => {
          const k = vkey(x) + '>' + vkey(y),
            r = vkey(y) + '>' + vkey(x);
          if (tally.has(r)) tally.set(r, tally.get(r) - s);
          else tally.set(k, (tally.get(k) || 0) + s);
        };
        for (const ch of split4(parent.v)) for (let i = 0; i < 3; i++) put(ch[i], ch[(i + 1) % 3], 1);
        const left = [...tally.entries()].filter(([, s]) => s !== 0);
        // what is left is the parent boundary, each parent edge in two halves, in the parent direction
        const [a, b, c] = parent.v,
          halves = [
            [a, iadd(a, b)],
            [iadd(a, b), b],
            [b, iadd(b, c)],
            [iadd(b, c), c],
            [c, iadd(c, a)],
            [iadd(c, a), a]
          ].map(([x, y]) => vkey(x) + '>' + vkey(y));
        if (left.length === 6 && left.every(([k, s]) => s === 1 && halves.includes(k))) ok++;
      });
    return { parents, ok };
  })();
  /** The vertices whose norms bring 7 in at level 3, and the largest norm at level 4. */
  const findVertex = (l, v) => LEVEL[l].verts.find((x) => vkey(x) === vkey(v)) || null;
  const WITNESS = {
    1: [{ v: [1, 1, 0], text: '2' }],
    2: [
      { v: [2, 1, 0], text: '5' },
      { v: [2, 1, 1], text: '6 = 2·3' }
    ],
    3: [
      { v: [1, 2, 3], text: '(1, 2, 3) ↦ 14 = 2·7' },
      { v: [1, 2, 4], text: '(1, 2, 4) ↦ 21 = 3·7' }
    ],
    4: [{ v: [5, 5, 6], text: '(5, 5, 6) ↦ 86 = 2·43' }]
  };
  // each witness is a vertex of its level and its norm is the number after ↦ (or the whole text)
  for (const [l, list] of Object.entries(WITNESS)) for (const w of list) w.ok = !!findVertex(Number(l), w.v) && n2i(w.v) === Number(w.text.split('↦ ').pop().split(' ')[0]);

  /* ---------- the bilateral register: addresses, octant spinors, gates and divisors ---------- */
  /** The eight Hurwitz units (1 ± i ± j ± k)/2 with real part 1/2, by the signs of i, j and k; doubled coordinates. */
  const SPIN = range(8).map((A) => {
    const a = [(A >> 2) & 1, (A >> 1) & 1, A & 1],
      s = a.map((x) => (x ? -1 : 1));
    return { A, a, s, doubled: [1, ...s], text: s.map((x) => (x > 0 ? '+' : '−')).join('') };
  });
  const qmul = ([a1, b1, c1, d1], [a2, b2, c2, d2]) => [a1 * a2 - b1 * b2 - c1 * c2 - d1 * d2, a1 * b2 + b1 * a2 + c1 * d2 - d1 * c2, a1 * c2 - b1 * d2 + c1 * a2 + d1 * b2, a1 * d2 + b1 * c2 - c1 * b2 + d1 * a2];
  const BASIS4 = [
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1, 0],
    [0, 0, 0, 1]
  ];
  /** The columns of the integer matrix of x ↦ p x q for the doubled units p = q_α, q = q_β: 4 times the rotation. */
  const gateCols = (A, B) => BASIS4.map((e) => qmul(qmul(SPIN[A].doubled, e), SPIN[B].doubled));
  function det4(m) {
    const minor = (mm, r) => mm.filter((_, i) => i !== r);
    const d3 = (x) => x[0][0] * (x[1][1] * x[2][2] - x[1][2] * x[2][1]) - x[0][1] * (x[1][0] * x[2][2] - x[1][2] * x[2][0]) + x[0][2] * (x[1][0] * x[2][1] - x[1][1] * x[2][0]);
    let s = 0;
    for (let c = 0; c < 4; c++) s += (c % 2 ? -1 : 1) * m[0][c] * d3(minor(m, 0).map((row) => row.filter((_, j) => j !== c)));
    return s;
  }
  const GATES = (() => {
    const all = [];
    for (let A = 0; A < 8; A++) for (let B = 0; B < 8; B++) all.push({ A, B, cols: gateCols(A, B) });
    const keys = new Set(all.map((g) => JSON.stringify(g.cols)));
    const orth = all.filter((g) => g.cols.every((u, i) => g.cols.every((w, j) => u.reduce((s, x, k) => s + x * w[k], 0) === (i === j ? 16 : 0)))).length;
    const rows = (g) => range(4).map((i) => g.cols.map((c) => c[i]));
    const unimodular = all.filter((g) => det4(rows(g)) === 256).length;
    // the sign pair (−p, −q) of every gate has real parts −1/2, so it is not among the 64
    const signFree = all.filter((g) => SPIN[g.A].doubled[0] > 0 && SPIN[g.B].doubled[0] > 0).length;
    return { all, distinct: keys.size, orth, unimodular, signFree };
  })();
  const HURWITZ = SPIN.filter((s) => s.doubled.reduce((t, x) => t + x * x, 0) === 4).length;
  /** Cell n of level 3: its address, the spinor pair and the divisor of 30030. */
  function cellInfo(n) {
    const d = [(n >> 4) & 3, (n >> 2) & 3, n & 3],
      a = d.map((x) => x >> 1),
      b = d.map((x) => x & 1);
    const A = 4 * a[0] + 2 * a[1] + a[2],
      B = 4 * b[0] + 2 * b[1] + b[2],
      bits = [...a, ...b],
      divisor = bits.reduce((m, bit, i) => m * (bit ? PRIMES6[i] : 1), 1);
    return { n, d, a, b, A, B, bits, divisor, omega: bits.reduce((s, x) => s + x, 0) };
  }
  const nOf = (A, B) => {
    const a = [(A >> 2) & 1, (A >> 1) & 1, A & 1],
      b = [(B >> 2) & 1, (B >> 1) & 1, B & 1];
    return 16 * (2 * a[0] + b[0]) + 4 * (2 * a[1] + b[1]) + (2 * a[2] + b[2]);
  };
  const CELLINFO = range(64).map(cellInfo);
  const BIJ = {
    divisors: new Set(CELLINFO.map((c) => c.divisor)).size,
    divide: CELLINFO.filter((c) => M6 % c.divisor === 0).length,
    addresses: CELLINFO.filter((c) => LEVELS[3][c.n].addr.join() === c.d.join()).length,
    inverse: CELLINFO.filter((c) => nOf(c.A, c.B) === c.n).length,
    omegaSum: CELLINFO.reduce((s, c) => s + c.omega, 0)
  };
  /** The joint residue reading modulo 2, 3, 5, 7, 11 and 13 on 0 … 30029, and the first collision. */
  const RESIDUE = (() => {
    const code = (x) => PRIMES6.reduce((s, p) => s * p + (x % p), 0),
      seen = new Set();
    for (let x = 0; x < M6; x++) seen.add(code(x));
    return { size: seen.size, injective: seen.size === M6, collision: code(M6) === code(0) };
  })();
  const EUCLID = (() => {
    const n = M6 + 1,
      f = factors(n);
    return { n, f, outside: f.every((p) => !PRIMES6.includes(p)), product: f.reduce((m, p) => m * p, 1) === n };
  })();

  /* ---------- FRACTRAN [2/3] from 27 ---------- */
  const PROG = [[2n, 3n]];
  /** One step: the first rule p/q whose denominator divides n gives (n/q)·p; null when none does (the halt). */
  const fstep = (prog, n) => {
    for (const [p, q] of prog) if (n % q === 0n) return (n / q) * p;
    return null;
  };
  /** The relation Step written apart from fstep: some rule fires, no earlier rule could, and m is its result. */
  const stepRel = (prog, n, m) => prog.some(([p, q], i) => n % q === 0n && prog.slice(0, i).every(([, r]) => n % r !== 0n) && m === (n / q) * p);
  const runF = (prog, k, n) => {
    let x = n;
    for (let i = 0; i < k; i++) {
      const y = fstep(prog, x);
      if (y == null) break;
      x = y;
    }
    return x;
  };
  const FR = (() => {
    const trace = [0, 1, 2, 3].map((k) => runF(PROG, k, 27n));
    let iff = 0,
      det = 0;
    for (let n = 1n; n <= 64n; n++)
      for (let m = 1n; m <= 64n; m++) {
        if ((fstep(PROG, n) === m) === stepRel(PROG, n, m)) iff++;
        // determinism: two successors of one n are equal
        if (!(stepRel(PROG, n, m) && [...range(64)].some((j) => stepRel(PROG, n, BigInt(j + 1)) && BigInt(j + 1) !== m))) det++;
      }
    const exps = trace.map((n) => {
      let x = n,
        e2 = 0,
        e3 = 0;
      while (x % 2n === 0n) (x /= 2n), e2++;
      while (x % 3n === 0n) (x /= 3n), e3++;
      return [e2, e3];
    });
    return { trace, halted: fstep(PROG, 8n) == null, stable: range(6).filter((e) => runF(PROG, 3 + e, 27n) === 8n).length, iff, det, exps };
  })();
  /** The kept share after k cuts: (1/2)^k up to three cuts. */
  const SHARE = [ONE, HALF, Qf(1, 4), Qf(1, 8), Qf(1, 8)];

  /* ---------- the jet ℚ[η]/(η³) ---------- */
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  const jinv = (a) => {
    const b0 = quo(ONE, a[0]),
      b1 = quo(minus(ZERO, a[1]), sq(a[0])),
      b2 = quo(minus(sq(a[1]), times(a[0], a[2])), times(a[0], sq(a[0])));
    return [b0, b1, b2];
  };
  const JET = (() => {
    const eta = [ZERO, ONE, ZERO],
      cube = jmul(jmul(eta, eta), eta),
      base = [TWO, TWO, ONE],
      inv = jinv(base),
      check = jmul(base, inv);
    return { cube, inv, unitOk: equal(check[0], ONE) && equal(check[1], ZERO) && equal(check[2], ZERO), cubeZero: cube.every((x) => equal(x, ZERO)) };
  })();

  /* ---------- the throat: isotropic Schwarzschild with M = 2, r = x₁/x₀ ---------- */
  const PT_ST = [
    [8, 1],
    [2, 1],
    [1, 1],
    [1, 2],
    [1, 8]
  ];
  const LAM_TEXT = ['0', '1/4', '1/2', '3/4', '1'];
  /** The areal radius A(r) = r·(1 + M/(2r))² = (1 + r)²/r for M = 2. */
  const areal = (r) => quo(sq(plus(ONE, r)), r);
  const arealF = (r) => (1 + r) ** 2 / r;
  const fidelityQ = ([x0, x1]) => Qf((x0 + x1) ** 2, 2 * (x0 * x0 + x1 * x1));
  const kappaPQ = (p, q) => Qf(q * q, p * p + q * q);
  const spreadPQ = (p, q) => Qf(p * p, p * p + q * q);
  const THROAT = PT_ST.map((pt, k) => {
    const r = Qf(pt[1], pt[0]);
    return { k, pt, r, A: areal(r), Ainv: areal(quo(ONE, r)), fid: fidelityQ(pt), wspread: minus(ONE, fidelityQ(pt)), kap: kappaPQ(pt[0], pt[1]), spr: spreadPQ(pt[0], pt[1]), J: qmul([pt[0], -pt[1], 0, 0], [0, 1, 0, 0]), scale: [Qf(1, 8), Qf(1, 4), null, HALF, ONE][k] };
  });
  const LN8 = Math.log(8);
  const U_ST = [-LN8, -Math.log(2), 0, Math.log(2), LN8];
  /** ln r at the rail value v ∈ [0, 4]: linear in ln r between the five rational stations. */
  const uAt = (v) => {
    const k = Math.min(3, Math.floor(clamp(v, 0, 4))),
      f = clamp(v, 0, 4) - k;
    return lerp(U_ST[k], U_ST[k + 1], f);
  };
  const fidelityF = (r) => (1 + r) ** 2 / (2 * (1 + r * r));
  /** The display scale of the carried cell, s = √(r/8) (MODEL): 1/8 at r = 1/8, 1 at r = 8. */
  const scaleF = (r) => Math.sqrt(r / 8);
  const THROAT_CHECK = {
    inversion: THROAT.filter((t) => equal(t.A, t.Ainv)).length,
    waist: equal(THROAT[2].A, whole(4)),
    jSwap: equal(fidelityQ([8, 1]), fidelityQ([1, 8])) && THROAT[0].J.join() === [1, 8, 0, 0].join() && THROAT[2].J.join() === [1, 1, 0, 0].join(),
    spreadSum: THROAT.filter((t) => equal(plus(t.kap, t.spr), ONE)).length,
    scaleFree: [2, 3, -1, 5].filter((k) => equal(kappaPQ(8 * k, k), kappaPQ(8, 1))).length
  };
  /** The rational matrix that carries a cell (a, b, c) back to (e₁, e₂, e₃): adj[a b c]/det, columns a, b, c. */
  function renorm(cell) {
    const [a, b, c] = cell.v,
      M = [
        [a[0], b[0], c[0]],
        [a[1], b[1], c[1]],
        [a[2], b[2], c[2]]
      ];
    const det = det3(a, b, c),
      cof = (i, j) => {
        const r = [0, 1, 2].filter((x) => x !== i),
          k = [0, 1, 2].filter((x) => x !== j);
        return (((i + j) % 2 ? -1 : 1) * (M[r[0]][k[0]] * M[r[1]][k[1]] - M[r[0]][k[1]] * M[r[1]][k[0]]));
      };
    const adj = range(3).map((i) => range(3).map((j) => cof(j, i)));
    const prod = range(3).map((i) => range(3).map((j) => range(3).reduce((s, k) => s + adj[i][k] * M[k][j], 0)));
    return { det, adj, ok: prod.every((row, i) => row.every((x, j) => x === (i === j ? det : 0))), unimodular: abs(det) === 1 };
  }
  const CORE = LEVELS[3].findIndex((c) => c.cls === 'S3');
  const CHIRAL = T_KIDS[3];
  const CORNER = T_KIDS.find((i) => equal(LEVELS[3][i].gram, Qf(1, 364)));
  const CELL_CHOICE = { chiral: CHIRAL, corner: CORNER, core: CORE };

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['aperture', 'jet', 'register', 'corridor', 'throat'];
  const RAILS = {
    aperture: { max: 4, rate: 0.75 },
    jet: { max: 3, rate: 0.55 },
    register: { max: 63, rate: 9 },
    corridor: { max: 4, rate: 0.6 },
    throat: { max: 4, rate: 0.6 }
  };
  const STILL = { aperture: 4, jet: 3, register: 63, corridor: 4, throat: 4 };
  const FRESH = () => ({ at: { ...STILL }, throatCell: CHIRAL });
  const state = { scene: 'aperture', ...FRESH(), lens: 0, cam: 'panorama', from: null, blend: 1 };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  /** The kept solid after the rail value v of card 1: azimuth range [φ₀, φ₁], polar range [0, θ₁] and its share. */
  function apertureShape(v) {
    const t = clamp(v, 0, 3);
    const phi0 = t <= 1 ? lerp(-PI, -PI / 2, t) : t <= 2 ? lerp(-PI / 2, 0, t - 1) : 0;
    const phi1 = t <= 1 ? lerp(PI, PI / 2, t) : PI / 2;
    const th1 = t <= 2 ? PI : lerp(PI, PI / 2, t - 2);
    return { phi0, phi1, th1, share: ((phi1 - phi0) / TAU) * ((1 - cs(th1)) / 2) };
  }
  /** Everything the page shows of a state. */
  function compute(s) {
    const sa = split(s.at.aperture, 4),
      sj = split(s.at.jet, 3),
      so = split(s.at.corridor, 4),
      st = split(s.at.throat, 4);
    const n = clamp(Math.round(s.at.register), 0, 63),
      v = s.at.throat,
      u = uAt(v),
      r = Math.exp(u);
    return {
      aperture: { v: s.at.aperture, ...sa, shape: apertureShape(s.at.aperture), exact: sa.f ? null : { share: SHARE[sa.k], n: FR.trace[Math.min(3, sa.k)], exps: FR.exps[Math.min(3, sa.k)] }, halted: s.at.aperture > 3 - TINY },
      jet: { v: s.at.jet, ...sj, stats: LEVEL[sj.k] },
      register: { v: s.at.register, n, info: CELLINFO[n], cell: LEVELS[3][n], gate: GATES.all[8 * CELLINFO[n].A + CELLINFO[n].B] },
      corridor: { v: s.at.corridor, ...so, stats: LEVEL[so.k], override: so.k === 4 },
      throat: { v, ...st, lam: v / 4, u, r, A: arealF(r), fid: fidelityF(r), s: scaleF(r), exact: st.f ? null : THROAT[st.k], cell: LEVELS[3][s.throatCell], index: s.throatCell, ren: renorm(LEVELS[3][s.throatCell]) }
    };
  }
  const calc = () => compute(state);

  /* ---------- scenes and their layers; a card change blends the layers ---------- */
  const layerOf = (scene) => Object.fromEntries(SCENES.map((x) => [x, x === scene ? 1 : 0]));
  function layers() {
    const to = layerOf(state.scene);
    if (!state.from || state.blend >= 1) return to;
    return Object.fromEntries(SCENES.map((x) => [x, lerp(state.from[x], to[x], state.blend)]));
  }
  const PRESETS = {
    'aperture-eighth-and-fractran-halting-lock': { scene: 'aperture', cam: 'panorama', play: true, still: STILL.aperture },
    'jet-cubic-nilpotency-and-chiral-c1-floor': { scene: 'jet', cam: 'panorama', play: true, still: STILL.jet },
    'bilateral-sixty-four-gate-register-bijection': { scene: 'register', cam: 'panorama', play: true, still: STILL.register },
    'contiguous-six-prime-ceiling-vs-l4-fracture': { scene: 'corridor', cam: 'panorama', play: true, still: STILL.corridor },
    'klein-throat-renormalization-breathing-cycle': { scene: 'throat', cam: 'panorama', play: true, still: STILL.throat }
  };
  const DEFAULT = 'aperture-eighth-and-fractran-halting-lock';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer of each scene, and the pitch of its three views. The corridor's panorama looks down
      steeply enough (0.86) that the far pillars of the ring rise clear above the sphere (see RING). */
  const AZ_OF = { aperture: 30 * DEG, jet: 45 * DEG, register: 26 * DEG, corridor: 45 * DEG, throat: 6 * DEG };
  const PITCH = { aperture: [0.36, 0.1, 1.05], jet: [0.5, 0.14, 1.1], register: [0.24, 0.08, 1.0], corridor: [0.86, 0.2, 1.15], throat: [0.4, 0.12, 1.1] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ: R then points to θ + 90°. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(AZ_OF[scene]) + [0, 0.5, 0][i], PITCH[scene][i], 1];
  }
  const basis = (yaw, pitch) => {
    const cy = cs(yaw),
      sy = sn(yaw),
      cp = cs(pitch),
      sp = sn(pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  };
  /** The screen-right direction of the default view of a scene, as a fixed world vector (for placing things). */
  const RIGHT_OF = (scene) => basis(yawAt(AZ_OF[scene]), 0).R;
  const START = camFor('aperture', 'panorama');
  /* picking a cell: on cards 3 and 5 a pointer on the octant selects the cell under it; elsewhere the canvas orbits */
  let pickCell = null;
  const opts = {
    canvas: $('cv'),
    yaw: START[0],
    pitch: START[1],
    radius: 0.3,
    wheel: false,
    onChange: () => paint(),
    onPick: (ev) => !TRV.still && !!pickCell && pickCell(ev, true),
    onDrag: (ev) => {
      if (pickCell && state.scene === 'register') pickCell(ev, false);
    }
  };
  const sc = kit.solid(stage, opts);
  if (TRV.still) stage.classList.add('still');
  let cam = basis(START[0], START[1]);
  const small = () => stage.clientWidth < 480;
  /** The pixel offset (right, up) of a world point, for labels. */
  const off = (p, right, up) => add(add(p, scale(cam.R, right / sc.unit)), scale(cam.U, up / sc.unit));
  /** A label anchor pushed px pixels away from the screen position of a centre c, plus an extra (right, up). */
  const offOut = (p, c, px, extra = [0, 0]) => {
    const a = sc.p(p),
      b = sc.p(c),
      dx = a[0] - b[0],
      dy = b[1] - a[1],
      n = hypot(dx, dy) || 1;
    return off(p, (dx / n) * px + extra[0], (dy / n) * px + extra[1]);
  };

  /** A tube; a translucent one takes a key of its own, because a key keeps the shader it was first drawn with. */
  const tube = (key, pts, color, r, alpha = 1, glow = 0.3) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, r, glow, occlude: false, pick: false, alpha });
  /** A surface at opacity a (times its own alpha); a translucent one takes a key of its own. */
  function surf(key, f, s, a = 1) {
    const al = (s.alpha == null ? 1 : s.alpha) * a;
    if (al < 0.01) return;
    sc.surface(al < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: al < 0.99 ? al : 1 });
  }
  /** A polyhedron at opacity a; a translucent one takes a key of its own. */
  function poly(key, mesh, s, a = 1) {
    const al = (s.alpha == null ? 1 : s.alpha) * a;
    if (al < 0.01 || !mesh.faces.length) return;
    sc.poly(al < 0.99 ? key + '~' : key, mesh, { pick: false, ...s, alpha: al < 0.99 ? al : 1 });
  }
  /** Only the edges of a mesh (ink, the reference grid): its faces are fully transparent. */
  const edgesOnly = (key, mesh) => mesh.faces.length && sc.poly(key + '~', mesh, { alpha: 0, edges: P.ink, pick: false });
  /** A thin line at opacity a. */
  const line = (pts, color, width, a, alpha = 1) => a * alpha > 0.01 && sc.line(pts, { color, width, alpha: a * alpha });
  /** The far hemisphere of a sphere about the view direction: an opaque inner wall, rebuilt from the camera each frame. */
  function farBowl(key, c, r, a, tint = 0.16, nu = 16, nv = 56) {
    if (a < 0.01) return;
    const D = sc.facing(),
      e1 = unit(abs(D[2]) < 0.9 ? cross(D, UP) : cross(D, [1, 0, 0])),
      e2 = cross(D, e1);
    surf(
      key,
      (u, v) => add(c, scale(add(scale(D, -cs(u)), add(scale(e1, sn(u) * cs(v)), scale(e2, sn(u) * sn(v)))), r)),
      { u: [0, PI / 2], v: [0, TAU], nu, nv, colors: [P.stage, P.violet], range: [0, 1], value: () => tint, grid: { every: [Math.max(1, Math.round(nu / 3)), 8], alpha: 0.1 } },
      a
    );
  }
  const glass = (key, c, r, a, alpha = 0.03) => a > 0.01 && sc.glass(key, c, r, { color: P.violet, alpha: alpha * a, rim: 0.22 * a });
  /** An axis-aligned box into a mesh (vertices, faces) with one colour per face. */
  function boxInto(mesh, colors, c, half, color) {
    const [hx, hy, hz] = half,
      b = mesh.vertices.length;
    for (const sz of [-1, 1]) for (const sy of [-1, 1]) for (const sx of [-1, 1]) mesh.vertices.push([c[0] + sx * hx, c[1] + sy * hy, c[2] + sz * hz]);
    for (const f of [
      [0, 1, 3, 2],
      [4, 6, 7, 5],
      [0, 4, 5, 1],
      [2, 3, 7, 6],
      [0, 2, 6, 4],
      [1, 5, 7, 3]
    ]) {
      mesh.faces.push(f.map((i) => b + i));
      colors.push(color);
    }
  }
  /** A vertical hexagonal prism from z0 to z1 at (x, y). */
  function prismInto(mesh, colors, x, y, z0, z1, r, color) {
    const b = mesh.vertices.length;
    for (const z of [z0, z1]) for (let k = 0; k < 6; k++) mesh.vertices.push([x + r * cs((k * TAU) / 6 + PI / 6), y + r * sn((k * TAU) / 6 + PI / 6), z]);
    mesh.faces.push([5, 4, 3, 2, 1, 0].map((i) => b + i));
    colors.push(color);
    mesh.faces.push(range(6).map((i) => b + 6 + i));
    colors.push(color);
    for (let k = 0; k < 6; k++) {
      mesh.faces.push([b + k, b + ((k + 1) % 6), b + 6 + ((k + 1) % 6), b + 6 + k]);
      colors.push(color);
    }
  }

  /* ---------- the cells of a level as flat-shaded spherical triangles ---------- */
  const baryPt = (U3, w0, w1, w2) => unit(add(add(scale(U3[0], w0), scale(U3[1], w1)), scale(U3[2], w2)));
  /** The sub-triangles of the given cells, m per side, on the unit sphere: vertices, faces and the cell of each face. */
  function triMesh(cells, m) {
    const vertices = [],
      faces = [],
      cellOf = [];
    cells.forEach(([ci, U3]) => {
      const base = vertices.length,
        idx = (i, j) => base + (i * (2 * m + 3 - i)) / 2 + j;
      for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) vertices.push(baryPt(U3, m - i - j, i, j));
      for (let i = 0; i < m; i++)
        for (let j = 0; j < m - i; j++) {
          faces.push([idx(i, j), idx(i + 1, j), idx(i, j + 1)]);
          cellOf.push(ci);
          if (j < m - i - 1) {
            faces.push([idx(i + 1, j), idx(i + 1, j + 1), idx(i, j + 1)]);
            cellOf.push(ci);
          }
        }
    });
    return { vertices, faces, cellOf };
  }
  /** The boundary polygon of each given cell, k samples per edge: only its edges are drawn (the reference grid). */
  function gridMesh(cells, k) {
    const vertices = [],
      faces = [];
    cells.forEach(([, U3]) => {
      const face = [];
      for (let e = 0; e < 3; e++)
        for (let i = 0; i < k; i++) {
          face.push(vertices.length);
          vertices.push(unit(mixv(U3[e], U3[(e + 1) % 3], i / k)));
        }
      faces.push(face);
    });
    return { vertices, faces };
  }
  const MESH = new Map();
  const levelCells = (l) => LEVELS[l].map((c, i) => [i, c.units]);
  const levelMesh = (l) => MESH.get('m' + l) || (MESH.set('m' + l, triMesh(levelCells(l), Math.max(1, 2 ** (4 - l)))), MESH.get('m' + l));
  const levelGrid = (l) => MESH.get('g' + l) || (MESH.set('g' + l, gridMesh(levelCells(l), Math.max(2, 2 ** (4 - l)))), MESH.get('g' + l));
  /** Place unit-sphere points at an origin with a radius. */
  const placed = (mesh, origin, R) => ({ ...mesh, vertices: mesh.vertices.map((v) => add(origin, scale(v, R))) });
  /** The cells of level l, coloured cell by cell, at an origin and radius; pickable when an id is given. */
  function drawCells(key, l, origin, R, colorOf, a, id = null) {
    const mesh = levelMesh(l),
      colors = mesh.cellOf.map(colorOf);
    poly(key, placed(mesh, origin, R), { colors, edges: false, pick: !!id, id: id || key }, a);
  }
  function drawGrid(key, l, origin, R, a) {
    if (a < 0.5) return;
    edgesOnly(key, placed(levelGrid(l), origin, R * 1.004));
  }
  /** The closed great-arc boundary of a cell at an origin and radius. */
  const cellLoop = (U3, origin, R, n = 16) => [0, 1, 2].flatMap((e) => arcPts(U3[e], U3[(e + 1) % 3], n, R).slice(e ? 1 : 0)).map((p) => add(origin, p));
  /** The sphere points of an octant outline at an origin and radius (for framing). */
  const octPts = (o, R) => [o, ...E.map((e) => add(o, scale(e, R * 1.32))), ...[0, 1, 2].flatMap((i) => sample(8, (t) => add(o, scale(slerp(E[i], E[(i + 1) % 3], t), R))))];
  const OCT_C = unit([1, 1, 1]);
  /** The ink axes e₁, e₂, e₃ of an octant at an origin. */
  function axes(o, R, a) {
    for (let i = 0; i < 3; i++) sc.arrow(add(o, scale(E[i], R * 1.03)), add(o, scale(E[i], R * 1.3)), { color: P.ink, width: 1.6, headSize: 9, alpha: 0.75 * a });
  }

  /* ---------- card 1: the eighth aperture and the FRACTRAN halt ---------- */
  const RULER_Y = 1.55;
  const RULER_X = 0.15;
  const rulerPt = (share) => [RULER_X, RULER_Y, -1 + 2 * share];
  const NOTCH = [RULER_X, RULER_Y - 0.3, -1 + 2 / 8];
  const REG = { three: [0.1, 2.3, -0.98], two: [0.1, 2.8, -0.98] };
  const CUBE = 0.13,
    GAP = 0.035;
  const slot = (base, i) => add(base, [0, 0, 0.06 + CUBE + i * (2 * CUBE + GAP)]);
  function drawAperture(m, a) {
    if (a < 0.01) return;
    const g = m.aperture,
      sh = g.shape,
      t = clamp(g.v, 0, 3),
      span = sh.phi1 - sh.phi0;
    farBowl('ap-bowl', C0, 1, a, 0.05, 14, 52);
    glass('ap-glass', C0, 1, a, 0.03);
    // the kept solid: its spherical cap, the meridian walls of the first two cuts and the cone (then plane) of the third
    surf('ap-cap', (u, w) => sph(0.998, w, u), { u: [sh.phi0, sh.phi1], v: [0.0001, sh.th1], nu: Math.max(10, Math.round((44 * span) / TAU) + 6), nv: 30, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.94, grid: { every: [3, 5], alpha: 0.13, color: P.ink } }, a);
    // the rim of the kept cap: the two meridians of the cuts and the parallel of the third, a violet line
    if (span < TAU - 0.01) {
      const rim = [...sample(20, (x) => sph(1.008, sh.th1 * x, sh.phi0)), ...sample(Math.max(4, Math.round((30 * span) / TAU)), (x) => sph(1.008, sh.th1, lerp(sh.phi0, sh.phi1, x))), ...sample(20, (x) => sph(1.008, sh.th1 * (1 - x), sh.phi1))];
      tube('ap-rim', rim, P.violet, 0.011, a, 0.8);
    }
    if (span < TAU - 0.01)
      for (const [k, ph] of [
        ['a', sh.phi0],
        ['b', sh.phi1]
      ])
        surf('ap-wall-' + k, (r, w) => sph(r, w, ph), { u: [0, 0.996], v: [0.0001, sh.th1], nu: 6, nv: 22, colors: [P.stage, P.ink], range: [0, 1], value: () => 0.22, grid: { every: [2, 5], alpha: 0.12, color: P.ink } }, a);
    if (sh.th1 < PI - 0.01) surf('ap-cone', (r, u) => sph(r, sh.th1, u), { u: [0, 0.996], v: [sh.phi0, sh.phi1], nu: 6, nv: Math.max(8, Math.round((40 * span) / TAU)), colors: [P.stage, P.ink], range: [0, 1], value: () => 0.22, grid: { every: [2, 6], alpha: 0.12, color: P.ink } }, a);
    // the three orthogonal cuts, each as the ink great circle of its plane, appearing as its cut is made
    for (let i = 0; i < 3; i++) {
      const al = clamp(t - i, 0, 1);
      if (al > 0.01) {
        const [e1, e2] = [E[(i + 1) % 3], E[(i + 2) % 3]];
        line(sample(96, (s) => add(scale(e1, 1.004 * cs(TAU * s)), scale(e2, 1.004 * sn(TAU * s)))), P.ink, 1.2, a, 0.45 * al);
      }
    }
    // the ink ruler: the whole length, the kept part, the ticks 1, 1/2, 1/4, 1/8 and the notch of the extra step
    const tickDir = RIGHT_OF('aperture');
    line([rulerPt(0), rulerPt(1)], P.ink, 1.2, a, 0.45);
    tube('ap-kept', [rulerPt(0), rulerPt(Math.max(0.004, sh.share))], P.ink, 0.024, a, 0.2);
    for (let j = 0; j <= 3; j++) {
      const p = rulerPt(1 / 2 ** j);
      line([sub(p, scale(tickDir, 0.07)), add(p, scale(tickDir, 0.07))], P.ink, 1.3, a, 0.8);
    }
    line([rulerPt(1 / 8), NOTCH], P.ink, 1, a, g.v > 3 ? 0.6 : 0.25);
    // the two prime registers: pedestals, the cubes of 3 and of 2, one cube in flight while a rule fires
    const mesh = { vertices: [], faces: [] },
      cols = [],
      ped = { vertices: [], faces: [] },
      pcols = [];
    for (const base of [REG.two, REG.three]) boxInto(ped, pcols, add(base, [0, 0, 0.025]), [0.2, 0.2, 0.025], mix(P.stage, P.ink, 0.42));
    const k = Math.min(3, g.k),
      f = g.k < 3 ? g.f : 0;
    const threes = 3 - k - (f > 0 ? 1 : 0),
      twos = k;
    for (let i = 0; i < threes; i++) boxInto(mesh, cols, slot(REG.three, i), [CUBE, CUBE, CUBE], P.cyan);
    for (let i = 0; i < twos; i++) boxInto(mesh, cols, slot(REG.two, i), [CUBE, CUBE, CUBE], P.cyan);
    if (f > 0) {
      const from = slot(REG.three, 3 - k - 1),
        to = slot(REG.two, k),
        e = ease(f);
      boxInto(mesh, cols, add(mixv(from, to, e), [0, 0, 0.42 * sn(PI * e)]), [CUBE, CUBE, CUBE], P.cyan);
    }
    poly('ap-ped', ped, { colors: pcols }, a);
    poly('ap-reg', mesh, { colors: cols }, a);
  }

  /* ---------- card 2: subdivision, symmetry and the jet ladder ---------- */
  const R_JET = RIGHT_OF('jet');
  const LAD = add(add(scale(OCT_C, 0.3), scale(R_JET, 1.62)), [0, 0, -0.55]);
  const ladPt = (i) => add(LAD, [0, 0, i * 0.38]);
  const INSET = add(add(scale(OCT_C, 0.55), scale(R_JET, -1.42)), [0, 0, 0.2]);
  const INSET_Z = 3.6;
  const insetPt = (p) => add(INSET, scale(sub(p, T_CELL.centroid), INSET_Z));
  const INSET_MESH = {
    2: triMesh([[T_INDEX, T_CELL.units]], 8),
    3: triMesh(T_KIDS.map((i) => [i, LEVELS[3][i].units]), 4)
  };
  const INSET_GRID = {
    2: gridMesh([[T_INDEX, T_CELL.units]], 12),
    3: gridMesh(T_KIDS.map((i) => [i, LEVELS[3][i].units]), 6)
  };
  /** The rank of each child of T₁,₂ by curvature (largest first), for its shade in the magnifier. */
  const KID_RANK = (() => {
    const order = T_KIDS.slice().sort((x, y) => -cmp(LEVELS[3][x].gram, LEVELS[3][y].gram));
    return Object.fromEntries(order.map((i, r) => [i, r]));
  })();
  const paleViolet = () => mix(P.stage, P.violet, 0.5);
  function classColor(cell, focus) {
    if (focus) return P.violet;
    if (cell.cls === 'S3') return P.cyan;
    if (cell.cls === 'Cs') return paleViolet();
    return cell.hand === T_HAND ? P.violet : P.magenta;
  }
  function drawJet(m, a) {
    if (a < 0.01) return;
    const g = m.jet,
      l = g.k,
      focusOf = (lv, ci) => (lv === 2 && ci === T_INDEX) || (lv === 3 && T_KIDS.includes(ci));
    farBowl('jet-bowl', C0, 1, a, 0.12, 14, 52);
    glass('jet-glass', C0, 1, a);
    drawCells('jet-cells', l, C0, 1, (ci) => classColor(LEVELS[l][ci], focusOf(l, ci)), a);
    if (g.f > 0.02 && l < 3) {
      // the next level fades in over this one: each cell splits into four
      drawCells('jet-next', l + 1, C0, 1.002, (ci) => classColor(LEVELS[l + 1][ci], focusOf(l + 1, ci)), a * g.f);
      drawGrid('jet-grid', g.f >= 0.5 ? l + 1 : l, C0, 1, a);
    } else drawGrid('jet-grid', l, C0, 1, a);
    axes(C0, 1, a);
    // the chiral triangle T₁,₂: a violet outline from L = 2 on, and the magnifier with T or its four children
    const show = clamp(g.v - 1.5, 0, 1) * a;
    if (show > 0.01) {
      tube('jet-T', cellLoop(T_CELL.units, C0, 1.012, 14), P.violet, 0.009, show, 0.6);
      const lv = l >= 3 || (l === 2 && g.f >= 0.5) ? 3 : 2,
        mesh = INSET_MESH[lv];
      const colors = mesh.cellOf.map((ci) => (lv === 2 ? P.violet : mix(P.stage, P.violet, 1 - 0.14 * KID_RANK[ci])));
      poly('jet-inset', { ...mesh, vertices: mesh.vertices.map(insetPt) }, { colors, edges: false }, show);
      if (show > 0.5) edgesOnly('jet-inset-grid', { ...INSET_GRID[lv], vertices: INSET_GRID[lv].vertices.map((p) => insetPt(scale(p, 1.002))) });
      for (const i of [0, 1, 2]) line([scale(T_CELL.units[i], 1.012), insetPt(T_CELL.units[i])], P.violet, 1, show, 0.32);
    }
    // the ladder 1, η, η², η³ ≡ 0: a lit block for each jet order that a level has reached
    const lit = { vertices: [], faces: [] },
      litCols = [],
      ghost = { vertices: [], faces: [] },
      ghostCols = [];
    const LAD_COL = [P.cyan, P.violet, P.magenta];
    for (let i = 0; i < 4; i++) {
      const on = i < 3 && i <= l;
      boxInto(on ? lit : ghost, on ? litCols : ghostCols, ladPt(i), [0.13, 0.13, 0.13], on ? LAD_COL[i] : P.ink);
    }
    poly('jet-lad', lit, { colors: litCols }, a);
    poly('jet-ghost', ghost, { colors: ghostCols, alpha: 0.18, edges: P.ink }, a);
  }

  /* ---------- card 3: 64 cells, 8 × 8 gates, 64 divisors ---------- */
  const R_REG = RIGHT_OF('register');
  const SQ = 0.15;
  const BOARD = add(add(scale(OCT_C, 0.3), scale(R_REG, 1.3)), [0, 0, 0.78]);
  /** The centre of square (row α, column β) of the 8 × 8 gate board: rows go down, columns to the right. */
  const squarePt = (A, B) => add(BOARD, add(scale(R_REG, SQ * (B + 0.5)), [0, 0, -SQ * (A + 0.5)]));
  /** The bead of α on the left edge (8_L) and of β on the top edge (8_R). */
  const alphaPt = (A) => add(BOARD, add(scale(R_REG, -0.13), [0, 0, -SQ * (A + 0.5)]));
  const betaPt = (B) => add(BOARD, add(scale(R_REG, SQ * (B + 0.5)), [0, 0, 0.13]));
  const BITS = add(scale(OCT_C, 0.25), [0, 0, -1.02]);
  const bitPt = (i) => add(BITS, scale(R_REG, (i - 2.5) * 0.27));
  const COLUMN = { r0: 1.0, dr: 0.07, layers: 8 };
  const colTop = (n) => scale(LEVELS[3][n].centroid, COLUMN.r0 + COLUMN.layers * COLUMN.dr + 0.03);
  function columnMesh(n) {
    const U3 = LEVELS[3][n].units,
      mesh = { vertices: [], faces: [] },
      colors = [];
    for (let k = 0; k < COLUMN.layers; k++) {
      const r0 = COLUMN.r0 + k * COLUMN.dr + 0.004,
        r1 = r0 + COLUMN.dr - 0.008,
        b = mesh.vertices.length,
        c = k % 2 ? mix(P.stage, P.violet, 0.6) : P.violet;
      for (const r of [r0, r1]) for (const u of U3) mesh.vertices.push(scale(u, r));
      for (const f of [
        [0, 2, 1],
        [3, 4, 5],
        [0, 1, 4, 3],
        [1, 2, 5, 4],
        [2, 0, 3, 5]
      ]) {
        mesh.faces.push(f.map((i) => b + i));
        colors.push(c);
      }
    }
    return { mesh, colors };
  }
  function drawRegister(m, a) {
    if (a < 0.01) return;
    const g = m.register,
      info = g.info;
    farBowl('reg-bowl', C0, 1, a, 0.12, 14, 52);
    glass('reg-glass', C0, 1, a);
    drawCells('reg-cells', 3, C0, 1, (ci) => (ci === g.n ? P.violet : LEVELS[3][ci].cls === 'S3' ? mix(P.stage, P.cyan, 0.55) : mix(P.stage, P.violet, 0.4)), a, a > 0.5 ? 'cells' : null);
    drawGrid('reg-grid', 3, C0, 1, a);
    axes(C0, 1, a);
    const col = columnMesh(g.n);
    poly('reg-col', col.mesh, { colors: col.colors }, a);
    // the 8 × 8 board of gates: row α of 8_L (cyan), column β of 8_R (magenta), the gate of the cell where they cross
    const top = colTop(g.n),
      board = { vertices: [], faces: [] },
      bcols = [];
    for (let A = 0; A < 8; A++)
      for (let B = 0; B < 8; B++) {
        const c = squarePt(A, B),
          h = SQ * 0.46,
          b0 = board.vertices.length;
        for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) board.vertices.push(add(c, add(scale(R_REG, x * h), [0, 0, y * h])));
        board.faces.push([b0, b0 + 1, b0 + 2, b0 + 3]);
        bcols.push(A === info.A && B === info.B ? P.violet : A === info.A ? mix(P.stage, P.cyan, 0.42) : B === info.B ? mix(P.stage, P.magenta, 0.42) : mix(P.stage, P.violet, 0.16));
      }
    poly('reg-board', board, { colors: bcols }, a);
    tube('reg-railL', [alphaPt(0), alphaPt(7)], P.cyan, 0.007, a * 0.6, 0.2);
    tube('reg-railR', [betaPt(0), betaPt(7)], P.magenta, 0.007, a * 0.6, 0.2);
    for (let i = 0; i < 8; i++) {
      sc.bead(alphaPt(i), { color: P.cyan, r: i === info.A ? 7 : 4, alpha: a, glow: i === info.A ? 0.7 : 0.35, key: 'aL' + i });
      sc.bead(betaPt(i), { color: P.magenta, r: i === info.B ? 7 : 4, alpha: a, glow: i === info.B ? 0.7 : 0.35, key: 'bR' + i });
    }
    line([squarePt(info.A, info.B), top], P.violet, 1.5, a, 0.7);
    // six prime bits: a lit cyan pillar for each prime of the divisor, an ink pedestal for the others
    const bits = { vertices: [], faces: [] },
      bcol = [];
    info.bits.forEach((bit, i) => {
      const p = bitPt(i);
      prismInto(bits, bcol, p[0], p[1], p[2], p[2] + (bit ? 0.34 : 0.05), 0.065, bit ? P.cyan : mix(P.stage, P.ink, 0.45));
    });
    poly('reg-bits', bits, { colors: bcol }, a);
  }

  /* ---------- card 4: the prime corridor ---------- */
  /* The ring stands on the vertical axis of the sphere. Seen from the panorama (pitch 0.86, unit sphere of screen radius
     1) its far pillar 43 starts 1.23 above the centre, every pillar behind the centre stays at least 1.17 from it on the
     screen, so none passes behind the far bowl, and the near pillars stand wholly outside the sphere (at least 1.03). */
  const RING = { c: [0, 0, -0.2], r: 1.8 };
  /** The angle of pillar i (fractional between pillars) round the ring, and the point at that angle and height z. */
  const ringAngle = (i) => (157.5 - i * 22.5) * DEG;
  const onRing = (i, z = RING.c[2]) => [RING.c[0] + RING.r * cs(ringAngle(i)), RING.c[1] + RING.r * sn(ringAngle(i)), z];
  const pillarAt = (i) => onRing(i);
  /** The horizontal unit vector from the axis of the ring out through pillar i. */
  const pillarOut = (i) => [cs(ringAngle(i)), sn(ringAngle(i)), 0];
  const H_LIT = 0.62,
    H_GAP = 0.86,
    H_OFF = 0.05;
  /** The state of pillar p at level l: 'low' (cyan, ≤ 13), 'high' (violet), 'gap' (magenta) or 'off' (ink). */
  function pillarState(l, p) {
    const S = LEVEL[l];
    if (S.primes.includes(p)) return p <= 13 ? 'low' : 'high';
    if (p < S.maxP) return 'gap';
    return 'off';
  }
  const PILLAR_H = { low: H_LIT, high: H_LIT, gap: H_GAP, off: H_OFF };
  const pillarColor = (st) => (st === 'low' ? P.cyan : st === 'high' ? P.violet : st === 'gap' ? P.magenta : mix(P.stage, P.ink, 0.45));
  /** The height of pillar i at the rail value of card 4 (continuous between levels). */
  function pillarHeight(g, i) {
    const p = PRIME_LIST[i],
      h0 = PILLAR_H[pillarState(g.k, p)],
      h1 = g.k < 4 ? PILLAR_H[pillarState(g.k + 1, p)] : h0;
    return lerp(h0, h1, ease(g.f));
  }
  /** The runs of consecutive lit primes (indices into the list of sixteen). */
  function litRuns(l) {
    const runs = [];
    let cur = null;
    PRIME_LIST.forEach((p, i) => {
      if (LEVEL[l].primes.includes(p)) {
        if (cur && cur[1] === i - 1) cur[1] = i;
        else runs.push((cur = [i, i]));
      } else cur = null;
    });
    return runs;
  }
  const ringArc = (i0, i1, z, n = 10) => sample(Math.max(2, n * (i1 - i0)), (t) => onRing(lerp(i0, i1, t), z));
  function drawCorridor(m, a) {
    if (a < 0.01) return;
    const g = m.corridor,
      l = g.k,
      lv = g.f >= 0.5 && l < 4 ? l + 1 : l;
    farBowl('cor-bowl', C0, 1, a, 0.12, 14, 52);
    drawCells('cor-cells', lv, C0, 1, (ci) => (LEVELS[lv][ci].cls === 'S3' ? mix(P.stage, P.cyan, 0.5) : mix(P.stage, P.violet, 0.5)), a);
    drawGrid('cor-grid', lv, C0, 1, a);
    axes(C0, 1, a);
    // the witnesses: vertices whose norms bring the newest primes
    for (const w of WITNESS[lv] || []) sc.bead(scale(unit(w.v), 1.012), { color: lv === 4 ? P.violet : P.cyan, r: 5, alpha: a, key: 'w' + w.text });
    // sixteen pillars: lit cyan (2 … 13) or violet (17 … 53), magenta broken where a prime below the largest is missing
    const mesh = { vertices: [], faces: [] },
      cols = [];
    PRIME_LIST.forEach((p, i) => {
      const [x, y, z] = pillarAt(i),
        h = pillarHeight(g, i),
        st = pillarState(lv, p),
        c = pillarColor(st);
      if (st === 'gap') {
        // a fracture: the pillar splits, the upper half shifted outwards
        const crack = z + h * 0.44,
          out = scale(pillarOut(i), 0.05);
        prismInto(mesh, cols, x, y, z, crack, 0.08, c);
        prismInto(mesh, cols, x + out[0], y + out[1], crack + 0.09, z + h, 0.08, c);
      } else prismInto(mesh, cols, x, y, z, z + h, st === 'off' ? 0.085 : 0.075, c);
    });
    poly('cor-pillars', mesh, { colors: cols }, a);
    // the zero-gap arcs over runs of consecutive lit primes: cyan up to 13, violet beyond
    const zTop = RING.c[2] + H_LIT + 0.03;
    litRuns(lv).forEach(([i0, i1], k) => {
      const mid = Math.min(i1, 5);
      if (i0 <= 5 && mid > i0) tube('cor-arc-c' + k, ringArc(i0, mid, zTop), P.cyan, 0.016, a, 0.55);
      if (i1 > 5 && i1 > Math.max(i0, 5)) tube('cor-arc-v' + k, ringArc(Math.max(i0, 5), i1, zTop), P.violet, 0.016, a, 0.55);
    });
    // a magenta ring on each broken pillar
    PRIME_LIST.forEach((p, i) => {
      if (pillarState(lv, p) === 'gap') sc.ring(add(pillarAt(i), [0, 0, H_GAP + 0.08]), { color: P.magenta, r: 9, normal: UP, alpha: a, key: 'gap' + p });
    });
  }

  /* ---------- card 5: the Klein throat ---------- */
  const Y_K = 0.5,
    R_K = 0.058,
    OS = 0.72;
  const LEFT = [-0.24, -2.02, -0.3],
    RIGHT = [-0.24, 1.3, -0.3];
  const N_TOP = unit([0.62, 0, 0.78]);
  const rhoAt = (u) => R_K * (2 + 2 * Math.cosh(u));
  const throatPt = (u, lift = 0.02) => add([rhoAt(u) * N_TOP[0], Y_K * u, rhoAt(u) * N_TOP[2]], scale(N_TOP, lift));
  const ATOM_C = add(RIGHT, scale(OCT_C, OS));
  /** The three broken pillars of the untaken L = 4 branch, below the octant of level 3. */
  const BRANCH = [0, 1, 2].map((i) => add(LEFT, [0.75, -0.05 + 0.22 * i, -0.42]));
  /** The mean chord of a triangle of unit directions, relative to the chord √2 of the octant. */
  const spread3 = (V) => (norm(sub(V[0], V[1])) + norm(sub(V[1], V[2])) + norm(sub(V[2], V[0]))) / (3 * Math.SQRT2);
  /** The carried cell at the rail value v: its corner directions, centre and drawn size. */
  function glyphAt(cell, v) {
    const lam = clamp(v / 4, 0, 1),
      mu = ease(clamp((lam - 0.1) / 0.85, 0, 1)),
      V = [0, 1, 2].map((i) => unit(mixv(cell.units[i], E[i], mu)));
    const s = scaleF(Math.exp(uAt(v))),
      s0 = spread3(cell.units),
      size = s0 + (1 - s0) * ((s - 1 / 8) / (7 / 8));
    const cellPos = add(LEFT, scale(cell.centroid, OS * 1.012)),
      w0 = 1 - ease(clamp(lam / 0.25, 0, 1)),
      w1 = ease(clamp((lam - 0.75) / 0.25, 0, 1));
    // on the throat in between; the cell itself at λ = 0 and the new atom at λ = 1 (w₀ and w₁ never overlap)
    const c0 = throatPt(uAt(v), 0.04 + 0.05 * size),
      c = add(c0, add(scale(sub(cellPos, c0), w0), scale(sub(ATOM_C, c0), w1)));
    return { V, c, size, lam };
  }
  const glyphPoint = (G, w0, w1, w2) => add(G.c, scale(sub(baryPt(G.V, w0, w1, w2), unit(add(add(G.V[0], G.V[1]), G.V[2]))), (OS * G.size) / spread3(G.V)));
  function drawThroat(m, a) {
    if (a < 0.01) return;
    const g = m.throat,
      cell = g.cell;
    // the throat: the areal radius A(r) over ln r, its waist ring and its two mouths
    surf('th-tube', (u, ph) => [rhoAt(u) * cs(ph), Y_K * u, rhoAt(u) * sn(ph)], { u: [-LN8, LN8], v: [0, TAU], nu: 44, nv: 48, colors: [P.stage, P.violet], range: [0, 1], value: (u) => 0.42 + 0.3 * (1 - abs(u) / LN8), grid: { every: [4, 6], alpha: 0.15, color: P.ink } }, a);
    const ringAt = (u, k = 1.012) => sample(64, (t) => [rhoAt(u) * k * cs(TAU * t), Y_K * u, rhoAt(u) * k * sn(TAU * t)]);
    tube('th-waist', ringAt(0, 1.03), P.violet, 0.012, a, 0.7);
    line(ringAt(-LN8), P.ink, 1.2, a, 0.6);
    line(ringAt(LN8), P.ink, 1.2, a, 0.6);
    // the octant of level 3 on the left, the chosen cell bright; the place of the new atom on the right
    drawCells('th-cells', 3, LEFT, OS, (ci) => (ci === g.index ? P.violet : LEVELS[3][ci].cls === 'S3' ? mix(P.stage, P.cyan, 0.5) : mix(P.stage, P.violet, 0.4)), a, a > 0.5 ? 'cells' : null);
    drawGrid('th-grid', 3, LEFT, OS, a);
    tube('th-slot', cellLoop(cell.units, LEFT, OS * 1.008, 6), P.violet, 0.006, a, 0.6);
    const arrived = clamp((g.lam - 0.9) / 0.1, 0, 1);
    if (arrived < 0.99 && a > 0.5) edgesOnly('th-ghost', placed(levelGrid(0), RIGHT, OS));
    // the branch not taken: a fourth level without renormalization, its three magenta broken pillars 31, 37 and 47
    const gaps = { vertices: [], faces: [] },
      gcols = [];
    BRANCH.forEach(([x, y, z]) => {
      prismInto(gaps, gcols, x, y, z, z + 0.13, 0.045, P.magenta);
      prismInto(gaps, gcols, x + 0.02, y - 0.02, z + 0.18, z + 0.32, 0.045, P.magenta);
    });
    poly('th-gaps', gaps, { colors: gcols }, a * 0.85);
    // the carried cell: its shape opens from the cell to the octant while it rides the throat, violet turning cyan
    const G = glyphAt(cell, g.v),
      k = 10;
    surf('th-glyph', (u, t) => glyphPoint(G, 1 - u, u * (1 - t), u * t), { u: [0, 1], v: [0, 1], nu: k, nv: k, colors: [P.violet, P.cyan], range: [0, 1], value: () => clamp((g.lam - 0.5) / 0.45, 0, 1), grid: { every: [5, 5], alpha: 0.18, color: P.ink } }, a);
    // (u, t) ↦ weights (1 − u, u(1 − t), ut): the unit square onto the triangle, its corner u = 0 at the first vertex
    if (arrived > 0.01) {
      for (let i = 0; i < 3; i++) {
        const [j, kk] = [i, (i + 1) % 3];
        surf('th-wall' + i, (r, t) => add(RIGHT, scale(unit(mixv(E[j], E[kk], t)), r * OS)), { u: [0, 0.996], v: [0, 1], nu: 5, nv: 12, colors: [P.stage, P.cyan], range: [0, 1], value: () => 0.32, grid: { every: [2, 4], alpha: 0.12, color: P.ink } }, a * arrived);
      }
    }
  }

  /* ---------- the HUD ---------- */
  const LENS_NAME = [
    ['OmegaMath 有理四叉树与素数谱', 'OMEGAMATH RATIONAL QUADTREE & PRIME SPECTRUM'],
    ['克莱因喉道与四拍呼吸（MODEL）', 'KLEIN THROAT & FOUR-BEAT BREATH (MODEL)']
  ];
  const SCENE_NAME = {
    aperture: [['八分之一的孔径 · (1/2)³ = 1/8', 'THE EIGHTH APERTURE · (1/2)³ = 1/8'], ['三拍到截止 · L<sub>max</sub> = 3', 'THREE BEATS TO THE CUTOFF · L<sub>max</sub> = 3']],
    jet: [['有理四叉树 · 4<sup>L</sup> 个胞', 'RATIONAL QUADTREE · 4<sup>L</sup> CELLS'], ['射流截断 · η³ ≡ 0', 'JET TRUNCATION · η³ ≡ 0']],
    register: [['六十四个胞 · 4³ = 2⁶', 'SIXTY-FOUR CELLS · 4³ = 2⁶'], ['双侧卦门 · 8<sub>L</sub> × 8<sub>R</sub>', 'BILATERAL HEXAGRAM GATES · 8<sub>L</sub> × 8<sub>R</sub>']],
    corridor: [['素数谱 · P<sub>L</sub>', 'PRIME SPECTRUM · P<sub>L</sub>'], ['寄存器天花板 · M₆ = 30030', 'REGISTER CEILING · M₆ = 30030']],
    throat: [['射影喉道 · J(q) = <span class="ov">q</span> i', 'PROJECTIVE THROAT · J(q) = <span class="ov">q</span> i'], ['重整呼吸 · L = 3 → L′ = 0', 'RENORMALIZATION BREATH · L = 3 → L′ = 0']]
  };
  const setText = (P3) => `{${P3.join(', ')}}`;
  const gapText = (gs) => gs.join(L('、', ', '));
  const addrText = (d) => `(${d.join(', ')})`;
  const spinText = (S) => `(1, ${S.s.map((x) => (x > 0 ? '1' : '−1')).join(', ')})/2`;
  /** The live regime of the scene: the HUD line and the card note both read it. */
  function regimeOf(m) {
    const s = state.scene;
    if (s === 'register') return 'n' + m.register.n;
    const g = m[s];
    return (g.f ? 'moving' : s[0] + g.k) + (s === 'throat' ? '-c' + state.throatCell : '');
  }
  function keyOf(m, s = state.scene) {
    switch (s) {
      case 'aperture': {
        const g = m.aperture;
        return g.exact ? `${fstr(g.exact.share)} · n = ${g.exact.n}` : L(`份额 ${approx(g.shape.share, 3)}`, `share ${approx(g.shape.share, 3)}`);
      }
      case 'jet': {
        const g = m.jet;
        return g.f ? `L ${approx(g.v, 2)}` : L(`L = ${g.k} · ${g.stats.species} 种曲率`, `L = ${g.k} · ${g.stats.species} species`);
      }
      case 'register': {
        const g = m.register;
        return `n = ${g.n} · d = ${g.info.divisor}`;
      }
      case 'corridor': {
        const g = m.corridor;
        if (g.f) return `L ${approx(g.v, 2)}`;
        return g.stats.gaps.length ? L(`缺口 ${gapText(g.stats.gaps)}`, `gaps ${gapText(g.stats.gaps)}`) : `P<sub>${g.k}</sub> = ${g.stats.primes.length ? setText(g.stats.primes) : '∅'}`;
      }
      default: {
        const g = m.throat;
        return g.exact ? `[${g.exact.pt.join(':')}:0:0]` : `λ ${approx(g.lam, 2)}`;
      }
    }
  }
  function bigline(m) {
    return `${L(...SCENE_NAME[state.scene][state.lens])} · <span class="nb">${keyOf(m)}</span>`;
  }
  function subline(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens;
    if (s === 'aperture') {
      const g = m.aperture,
        x = g.exact;
      if (!x) return L(`第 ${g.k + 1} 刀正在切入：保留份额 ${approx(g.shape.share, 3)}，一颗方块正从 3 号寄存器移到 2 号。`, `Cut ${g.k + 1} is going in: kept share ${approx(g.shape.share, 3)}, and one block is moving from register 3 to register 2.`);
      const [e2, e3] = x.exps;
      if (tiny) return `${fstr(x.share)} · n = ${x.n} = 2<sup>${e2}</sup>·3<sup>${e3}</sup>${g.halted ? L(' · 停机', ' · halted') : ''}`;
      if (lens) return g.halted ? L(`三拍走完（MODEL）：第 ${Math.min(3, g.k)} 拍之后 3 号寄存器空了，因子 3 用尽，FRACTRAN 程序停机${g.k === 4 ? '，再走一拍仍是 8' : ''}；原子只画到选定的截止 L<sub>max</sub> = 3，细分本身还能继续。`, `Three beats done (MODEL): after beat ${Math.min(3, g.k)} register 3 is empty, the factor 3 is used up and the FRACTRAN program halts${g.k === 4 ? '; one more beat still gives 8' : ''}. The atom is drawn only to the chosen cutoff L<sub>max</sub> = 3; the subdivision itself could go on.`) : L(`第 ${g.k} 拍（MODEL）：切 ${g.k} 刀、标尺减半 ${g.k} 次、规则 2/3 触发 ${g.k} 次，三者同步。`, `Beat ${g.k} (MODEL): ${g.k} cut${g.k === 1 ? '' : 's'}, ${g.k} halving${g.k === 1 ? '' : 's'} of the ruler and ${g.k} firing${g.k === 1 ? '' : 's'} of the rule 2/3, in step.`);
      return L(`切 ${Math.min(3, g.k)} 刀，保留份额 (1/2)<sup>${Math.min(3, g.k)}</sup> = ${fstr(x.share)}；FRACTRAN 状态 ${x.n} = 2<sup>${e2}</sup>·3<sup>${e3}</sup>${g.halted ? '，没有分母整除 8，停机' + (g.k === 4 ? '；再走一步仍是 8' : '') : ''}。`, `${Math.min(3, g.k)} cut${g.k === 1 ? '' : 's'}, kept share (1/2)<sup>${Math.min(3, g.k)}</sup> = ${fstr(x.share)}; FRACTRAN state ${x.n} = 2<sup>${e2}</sup>·3<sup>${e3}</sup>${g.halted ? ', no denominator divides 8, halted' + (g.k === 4 ? '; one more step still gives 8' : '') : ''}.`);
    }
    if (s === 'jet') {
      const g = m.jet,
        S = g.stats;
      if (g.f) return L(`从 L = ${g.k} 细分到 L = ${g.k + 1}：每个胞分成四个，内部三条边成对相消。`, `From L = ${g.k} to L = ${g.k + 1}: each cell splits into four, and the three inner edges cancel in pairs.`);
      if (tiny) return `${S.cells} · ${S.species} · ${S.S3}/${S.Cs}/${S.C1}`;
      const ladder = ['1', 'η', 'η²', 'η³ ≡ 0'][g.k];
      if (lens) return L(`射流截断（MODEL）：L = ${g.k} 对着 ${ladder}；${g.k < 3 ? '这一层长出新的对称类型' : '这一层没有新的对称类型，C₁ → C₁'}。`, `Jet truncation (MODEL): L = ${g.k} sits beside ${ladder}; ${g.k < 3 ? 'this level brings a new kind of symmetry' : 'this level brings no new kind of symmetry, C₁ → C₁'}.`);
      return L(`${S.cells} 个胞、${S.species} 种曲率：S₃ ${S.S3}、C<sub>s</sub> ${S.Cs}、C₁ ${S.C1}（紫 ${S.handT}，品红 ${S.handOther}）。`, `${S.cells} cell${S.cells === 1 ? '' : 's'}, ${S.species} curvature species: S₃ ${S.S3}, C<sub>s</sub> ${S.Cs}, C₁ ${S.C1} (violet ${S.handT}, magenta ${S.handOther}).`);
    }
    if (s === 'register') {
      const g = m.register,
        i = g.info;
      if (tiny) return `${addrText(i.d)} · α ${SPIN[i.A].text} · β ${SPIN[i.B].text} · d = ${i.divisor}`;
      if (lens) return L(`卦门 (α, β)（MODEL）：下卦 α = ${SPIN[i.A].text}，上卦 β = ${SPIN[i.B].text}，门 x ↦ q<sub>α</sub> x q<sub>β</sub> 是 64 个互不相同的旋转之一。`, `Gate (α, β) (MODEL): lower trigram α = ${SPIN[i.A].text}, upper trigram β = ${SPIN[i.B].text}; the gate x ↦ q<sub>α</sub> x q<sub>β</sub> is one of 64 different rotations.`);
      return L(`地址 ${addrText(i.d)}，d<sub>l</sub> = 2a<sub>l</sub> + b<sub>l</sub>：α = ${SPIN[i.A].text}，β = ${SPIN[i.B].text}，约数 d = ${i.divisor}，有 ${i.omega} 个素因子。`, `Address ${addrText(i.d)}, d<sub>l</sub> = 2a<sub>l</sub> + b<sub>l</sub>: α = ${SPIN[i.A].text}, β = ${SPIN[i.B].text}, divisor d = ${i.divisor} with ${i.omega} prime factor${i.omega === 1 ? '' : 's'}.`);
    }
    if (s === 'corridor') {
      const g = m.corridor,
        S = g.stats;
      if (g.f) return L(`从 L = ${g.k} 细分到 L = ${g.k + 1}：新顶点的范数正在点亮新的素数。`, `From L = ${g.k} to L = ${g.k + 1}: the norms of the new vertices are lighting new primes.`);
      if (tiny) return `|V| = ${S.vertexCount} · |N| = ${S.norms.length} · ${S.gaps.length ? L('缺 ', 'gaps ') + gapText(S.gaps) : S.primes.length + L(' 个素数', ' primes')}`;
      if (lens)
        return S.gaps.length
          ? L(`没有重整的第四层（MODEL）：寄存器不再连续，31、37、47 缺席，乘积不再是 M<sub>r</sub>。`, `A fourth level without renormalization (MODEL): the register is no longer contiguous, 31, 37 and 47 are missing, and its product is no primorial.`)
          : L(`寄存器（MODEL）：P<sub>${g.k}</sub> 是素数表的前 ${S.primes.length} 项${g.k === 3 ? '，乘积 M₆ = 30030' : ''}，没有缺口。`, `The register (MODEL): P<sub>${g.k}</sub> is the first ${S.primes.length} prime${S.primes.length === 1 ? '' : 's'}${g.k === 3 ? ', with product M₆ = 30030' : ''}, without a gap.`);
      if (g.k === 4) return L(`L = 4：${S.vertexCount} 个顶点、${S.norms.length} 个范数（最大 86 = 5² + 5² + 6²），点亮 17 到 53 中的七个，跳过 ${gapText(S.gaps)}。`, `L = 4: ${S.vertexCount} vertices and ${S.norms.length} norms (largest 86 = 5² + 5² + 6²) light seven of 17 to 53 and skip ${gapText(S.gaps)}.`);
      return L(`L = ${g.k}：${S.vertexCount} 个顶点全部本原，范数 ${setText(S.norms)}，P<sub>${g.k}</sub> = ${S.primes.length ? setText(S.primes) : '∅'}${g.k === 3 ? '；7 经 14 = 2·7 与 21 = 3·7 进入' : ''}。`, `L = ${g.k}: all ${S.vertexCount} vertices are primitive, norms ${setText(S.norms)}, P<sub>${g.k}</sub> = ${S.primes.length ? setText(S.primes) : '∅'}${g.k === 3 ? '; 7 enters through 14 = 2·7 and 21 = 3·7' : ''}.`);
    }
    const g = m.throat,
      x = g.exact;
    if (!x) return L(`λ ${approx(g.lam, 2)}：r ${approx(g.r, 3)}，A ${approx(g.A, 3)}，对腰的保真度 ${approx(g.fid, 3)}，尺度 ${approx(g.s, 3)}。`, `λ ${approx(g.lam, 2)}: r ${approx(g.r, 3)}, A ${approx(g.A, 3)}, fidelity to the waist ${approx(g.fid, 3)}, scale ${approx(g.s, 3)}.`);
    if (tiny) return `[${x.pt.join(':')}:0:0] · A = ${fstr(x.A)} · ${fstr(x.fid)}`;
    if (lens) {
      const beat = [L('模型选定在第三层重置，胞在左口等待重整', 'the model resets at the third level, and the cell waits at the left mouth'), L('穿过喉道的四分之一', 'a quarter of the way through the throat'), L('在腰部，J 固定这一点', 'at the waist, the point J fixes'), L('J 的镜像一侧', 'on the mirror side of J'), L('成了新原子，可以再走 0 → 1 → 2 → 3', 'a fresh atom, ready for 0 → 1 → 2 → 3 again')][x.k];
      return L(`重整呼吸（MODEL）：${beat}。`, `Renormalization breath (MODEL): ${beat}.`);
    }
    return L(`[${x.pt.join(':')}:0:0]：r = ${fstr(x.r)}，A = ${fstr(x.A)}，对腰的保真度 ${fstr(x.fid)}${x.k === 2 ? '' : '（展度 ' + fstr(x.wspread) + '）'}${x.scale ? '，尺度 ' + fstr(x.scale) : ''}。`, `[${x.pt.join(':')}:0:0]: r = ${fstr(x.r)}, A = ${fstr(x.A)}, fidelity to the waist ${fstr(x.fid)}${x.k === 2 ? '' : ' (spread ' + fstr(x.wspread) + ')'}${x.scale ? ', scale ' + fstr(x.scale) : ''}.`);
  }
  /** The legend entry of the current point: the amber handle on a live stage, the ink ring that replaces it on a still. */
  const HANDLE_ITEM = () => (TRV.still ? ['ik', L('墨色圆环 · 当前', 'ink ring · active')] : ['am', L('琥珀手柄 · 当前', 'amber handle · active')]);
  function legendItems() {
    const lens = state.lens;
    switch (state.scene) {
      case 'aperture':
        return [['vi', lens ? L('原子 ℰ<sub>1/8</sub> · 保留的球体', 'atom ℰ<sub>1/8</sub> · kept solid') : L('八分体 ℰ<sub>1/8</sub> · 保留的球体', 'octant ℰ<sub>1/8</sub> · kept solid')], ['ik', L('正交切口 · 1/8 标尺', 'orthogonal cuts · 1/8 ruler')], ['cy', L('素数寄存器 2 与 3', 'prime registers 2 and 3')], HANDLE_ITEM()];
      case 'jet':
        return [['cy', L('S₃ 胞 · 1', 'S₃ cell · 1')], ['vi', L('C<sub>s</sub>（淡）· C₁ 与 T₁,₂', 'C<sub>s</sub> (pale) · C₁ and T₁,₂')], ['mg', L('反手的 C₁ · η²', 'opposite-hand C₁ · η²')], ['ik', lens ? L('η³ ≡ 0 · 胞边', 'η³ ≡ 0 · cell edges') : L('胞边 · η³ ≡ 0', 'cell edges · η³ ≡ 0')], HANDLE_ITEM()];
      case 'register':
        return [['vi', L('选中的胞 · 8 层子核 · 它的门', 'chosen cell · 8 sub-cores · its gate')], ['cy', lens ? L('下卦 8<sub>L</sub> 一行 · 素数位', 'lower trigram 8<sub>L</sub> row · prime bits') : L('左旋量 8<sub>L</sub> 一行 · 素数位', 'left spinor 8<sub>L</sub> row · prime bits')], ['mg', lens ? L('上卦 8<sub>R</sub> 一列', 'upper trigram 8<sub>R</sub> column') : L('右旋量 8<sub>R</sub> 一列', 'right spinor 8<sub>R</sub> column')], ['ik', L('胞边 · 未点亮的位', 'cell edges · unlit bits')], HANDLE_ITEM()];
      case 'corridor':
        return [['cy', L('连续的 2 到 13 · 零缺口弧', 'contiguous 2 to 13 · zero-gap arc')], ['vi', L('八分体 · L = 4 才点亮的柱', 'octant · pillars lit only at L = 4')], ['mg', L('缺席的 31、37、47', 'missing 31, 37, 47')], ['ik', L('未点亮的底座', 'unlit pedestals')], HANDLE_ITEM()];
      default:
        return [['vi', lens ? L('鱼眼喉道 · 第三层的胞', 'fish-eye throat · third-level cell') : L('喉道 A(r) · 所选的胞', 'throat A(r) · chosen cell')], ['cy', L('新的原子 L′ = 0', 'new atom L′ = 0')], ['mg', L('不走的 L = 4 断柱', 'untaken L = 4 gaps')], ['ik', L('喉口 · 新原子的位置', 'mouths · place of the new atom')], HANDLE_ITEM()];
    }
  }
  /** The note of a frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m, scene = state.scene) {
    const two = (zh, en) => [zh, en];
    if (scene === 'aperture') {
      const g = m.aperture;
      if (g.f)
        return {
          long: two(`第 ${g.k + 1} 刀正在切入，保留份额 ${approx(g.shape.share, 3)}；规则 2/3 正把一颗青色方块从 3 号寄存器移到 2 号。`, `Cut ${g.k + 1} is going in, kept share ${approx(g.shape.share, 3)}; the rule 2/3 is moving one cyan block from register 3 to register 2.`),
          fig: two(`第 ${g.k + 1} 刀正在切入。`, `Cut ${g.k + 1} is going in.`)
        };
      const LONG = [
        two('整个球，保留份额 1；FRACTRAN 状态 27 = 3³，三颗青色方块都在 3 号寄存器里，墨色标尺满格。', 'The whole ball, kept share 1; the FRACTRAN state is 27 = 3³, all three cyan blocks sit in register 3, and the ink ruler is full.'),
        two('第一刀 x = 0 留下半球，份额 1/2；规则 2/3 触发一次，27 → 18 = 2·3²，一颗方块从 3 号移到 2 号。', 'The first cut x = 0 leaves half the ball, share 1/2; the rule 2/3 fires once, 27 → 18 = 2·3², and one block moves from register 3 to register 2.'),
        two('第二刀 y = 0 留下四分之一，份额 1/4；18 → 12 = 2²·3。', 'The second cut y = 0 leaves a quarter, share 1/4; 18 → 12 = 2²·3.'),
        two('第三刀 z = 0 留下八分体 ℰ<sub>1/8</sub>，份额 (1/2)³ = 1/8；12 → 8 = 2³，3 号寄存器空了，因子 3 用尽，没有分母整除 8，程序走完三步后停机。标尺上的 1/8 对应本书选定的截止 L = 3。', 'The third cut z = 0 leaves the octant ℰ<sub>1/8</sub>, share (1/2)³ = 1/8; 12 → 8 = 2³, register 3 is empty, the factor 3 is used up, no denominator divides 8, and the program halts after its three steps. The 1/8 on the ruler marks the cutoff L = 3 chosen by the book.'),
        two('停机之后再走一步：状态仍是 8（run(prog, 3 + 1, 27) = 8）。三刀已经切完，画面不变；停机只冻结程序的状态，不让细分停下。', 'One more step after the halt: the state is still 8 (run(prog, 3 + 1, 27) = 8). The three cuts are done and the picture stays; the halt freezes the state of the program, not the subdivision.')
      ];
      const FIG = [two('整个球，状态 27 = 3³。', 'The whole ball, state 27 = 3³.'), two('一刀：份额 1/2，27 → 18。', 'One cut: share 1/2, 27 → 18.'), two('两刀：份额 1/4，18 → 12。', 'Two cuts: share 1/4, 18 → 12.'), two('三刀：ℰ<sub>1/8</sub>，12 → 8，停机。', 'Three cuts: ℰ<sub>1/8</sub>, 12 → 8, halted.'), two('停机后再走一步，仍是 8 与 1/8。', 'One step after the halt: still 8 and 1/8.')];
      return { long: LONG[g.k], fig: FIG[g.k] };
    }
    if (scene === 'jet') {
      const g = m.jet;
      if (g.f) return { long: two(`正从 L = ${g.k} 细分到 L = ${g.k + 1}：每个胞分成四个，内部三条边成对相消。`, `Subdividing from L = ${g.k} to L = ${g.k + 1}: each cell splits into four, and the three inner edges cancel in pairs.`), fig: two(`L = ${g.k} → ${g.k + 1}。`, `L = ${g.k} → ${g.k + 1}.`) };
      const LONG = [
        two('L = 0：一个青色 S₃ 胞，就是整个八分体，detGram3 = 1；射流只有常数项 1。', 'L = 0: one cyan S₃ cell, the whole octant, detGram3 = 1; the jet has only its constant term 1.'),
        two('L = 1：4 个胞，青色 S₃ 中心胞 1/2 与三个淡紫的 C<sub>s</sub> 角胞 1/4，还没有手性胞；射流长出 η。', 'L = 1: 4 cells, the cyan S₃ core 1/2 and three pale violet C<sub>s</sub> corners 1/4, no chiral cell yet; the jet grows η.'),
        two('L = 2：16 个胞、5 种曲率 2/27、1/18、1/25、2/75、1/60；第一个手性三角形 T₁,₂ 出现，detGram3 = 1/60，6 个这样的胞分成紫、品红两个镜像轨道；射流长出 η²。', 'L = 2: 16 cells and 5 curvatures 2/27, 1/18, 1/25, 2/75 and 1/60; the first chiral triangle T₁,₂ appears with detGram3 = 1/60, and six such cells form two mirror orbits, violet and magenta; the jet grows η².'),
        two('L = 3：64 个胞、15 种曲率（1 S₃ + 21 C<sub>s</sub> + 42 C₁）；T₁,₂ 的四个子胞仍是 C₁，曲率 2/1911、1/364、1/1764、1/1365 两两不同；η³ ≡ 0，没有新的对称类型。', 'L = 3: 64 cells and 15 curvatures (1 S₃ + 21 C<sub>s</sub> + 42 C₁); the four children of T₁,₂ are still C₁, with four different curvatures 2/1911, 1/364, 1/1764 and 1/1365; η³ ≡ 0, and no new kind of symmetry appears.')
      ];
      const FIG = [two('L = 0：一个 S₃ 胞。', 'L = 0: one S₃ cell.'), two('L = 1：S₃ 中心 1/2，三个 C<sub>s</sub> 角 1/4。', 'L = 1: the S₃ core 1/2, three C<sub>s</sub> corners 1/4.'), two('L = 2：五种曲率，T₁,₂ = 1/60。', 'L = 2: five curvatures, T₁,₂ = 1/60.'), two('L = 3：十五种，四个子胞 2/1911、1/364、1/1764、1/1365。', 'L = 3: fifteen, children 2/1911, 1/364, 1/1764, 1/1365.')];
      return { long: LONG[g.k], fig: FIG[g.k] };
    }
    if (scene === 'register') {
      const g = m.register,
        i = g.info;
      return {
        long: two(`第 ${g.n} 个胞，地址 ${addrText(i.d)}：左旋量 α = ${SPIN[i.A].text}（青色一行），右旋量 β = ${SPIN[i.B].text}（品红一列），交点是它的门；约数 ${i.divisor}；紫色柱是它的 8 个径向子核。`, `Cell ${g.n}, address ${addrText(i.d)}: left spinor α = ${SPIN[i.A].text} (the cyan row), right spinor β = ${SPIN[i.B].text} (the magenta column), and their crossing is its gate; divisor ${i.divisor}; the violet column is its 8 radial sub-cores.`),
        fig: two(`胞 ${g.n} · α ${SPIN[i.A].text} · β ${SPIN[i.B].text} · ${i.divisor}`, `Cell ${g.n} · α ${SPIN[i.A].text} · β ${SPIN[i.B].text} · ${i.divisor}`)
      };
    }
    if (scene === 'corridor') {
      const g = m.corridor;
      if (g.f) return { long: two(`正从 L = ${g.k} 细分到 L = ${g.k + 1}，新的范数点亮新的素数柱。`, `Subdividing from L = ${g.k} to L = ${g.k + 1}; new norms light new prime pillars.`), fig: two(`L = ${g.k} → ${g.k + 1}。`, `L = ${g.k} → ${g.k + 1}.`) };
      const LONG = [
        two('L = 0：三个顶点就是 e₁、e₂、e₃，范数只有 1，没有素数柱点亮。', 'L = 0: the three vertices are e₁, e₂ and e₃, the only norm is 1, and no prime pillar is lit.'),
        two('L = 1：6 个顶点，范数 {1, 2}，点亮 2。', 'L = 1: 6 vertices, norms {1, 2}, and 2 is lit.'),
        two('L = 2：15 个顶点，范数 {1, 2, 5, 6}，点亮 2、3、5。', 'L = 2: 15 vertices, norms {1, 2, 5, 6}, and 2, 3 and 5 are lit.'),
        two('L = 3：45 个顶点全部本原，范数 {1, 2, 5, 6, 10, 13, 14, 18, 21, 22}，点亮连续的 2 到 13；7 由 14 = 2·7 与 21 = 3·7 带进来，青色零缺口弧连起六根柱。', 'L = 3: all 45 vertices are primitive, the norms {1, 2, 5, 6, 10, 13, 14, 18, 21, 22} light the contiguous run 2 to 13; 7 comes in through 14 = 2·7 and 21 = 3·7, and the cyan zero-gap arc joins the six pillars.'),
        two('越过截止、未重整的 L = 4：256 个胞、153 个顶点、28 个范数（最大 86 = 5² + 5² + 6²），点亮 17、19、23、29、41、43、53，却跳过 31、37、47：三根品红断柱。', 'The unrenormalized L = 4 past the cutoff: 256 cells, 153 vertices and 28 norms (largest 86 = 5² + 5² + 6²) light 17, 19, 23, 29, 41, 43 and 53 but skip 31, 37 and 47: three magenta broken pillars.')
      ];
      const FIG = [two('L = 0：没有素数。', 'L = 0: no prime.'), two('L = 1：P₁ = {2}。', 'L = 1: P₁ = {2}.'), two('L = 2：P₂ = {2, 3, 5}。', 'L = 2: P₂ = {2, 3, 5}.'), two('L = 3：连续的 2 到 13，7 经 14 与 21 进入。', 'L = 3: the run 2 to 13, 7 through 14 and 21.'), two('L = 4：点亮 17 到 53 中的七根，缺 31、37、47。', 'L = 4: seven of 17 to 53 lit, 31, 37, 47 missing.')];
      return { long: LONG[g.k], fig: FIG[g.k] };
    }
    const g = m.throat;
    if (g.f) return { long: two(`λ ${approx(g.lam, 2)}：胞在喉道里，r ${approx(g.r, 3)}，面积半径 ${approx(g.A, 3)}。`, `λ ${approx(g.lam, 2)}: the cell is in the throat, r ${approx(g.r, 3)}, areal radius ${approx(g.A, 3)}.`), fig: two(`λ ${approx(g.lam, 2)}，胞在喉道里。`, `λ ${approx(g.lam, 2)}, the cell is in the throat.`) };
    const LONG = [
      two('所选的 L = 3 胞以 [8:1:0:0] 停在喉道左口，尺度 1/8，面积半径 A = 81/8。', 'The chosen L = 3 cell sits at the left mouth of the throat as [8:1:0:0], scale 1/8, areal radius A = 81/8.'),
      two('[2:1:0:0]：A = 9/2，对腰的保真度 9/10，尺度 1/4。', '[2:1:0:0]: A = 9/2, fidelity to the waist 9/10, scale 1/4.'),
      two('腰部 [1:1:0:0]：A = 4 = 2M 最小，J(q) = <span class="ov">q</span> i 固定这一点；两端看腰的保真度都是 81/130。', 'The waist [1:1:0:0]: A = 4 = 2M is least and J(q) = <span class="ov">q</span> i fixes this point; both ends see the waist with fidelity 81/130.'),
      two('[1:2:0:0]：J 把它与 [2:1:0:0] 交换，A = 9/2 相同，尺度 1/2。', '[1:2:0:0]: J swaps it with [2:1:0:0], A = 9/2 is the same, scale 1/2.'),
      two('[1:8:0:0]：胞出了右口。模型在这里重置，把它记作青色的 L′ = 0 原子，尺度 1，可以重新走 0 → 1 → 2 → 3。', '[1:8:0:0]: the cell leaves the right mouth. The model resets here and counts it as a cyan atom at L′ = 0, scale 1, ready to run 0 → 1 → 2 → 3 again.')
    ];
    const FIG = [two('左口 [8:1:0:0]，尺度 1/8。', 'Left mouth [8:1:0:0], scale 1/8.'), two('[2:1:0:0]，A = 9/2。', '[2:1:0:0], A = 9/2.'), two('腰部 [1:1:0:0]，A = 4。', 'Waist [1:1:0:0], A = 4.'), two('[1:2:0:0]，A = 9/2。', '[1:2:0:0], A = 9/2.'), two('右口 [1:8:0:0]：新的 L′ = 0 原子。', 'Right mouth [1:8:0:0]: a new atom at L′ = 0.')];
    return { long: LONG[g.k], fig: FIG[g.k] };
  }

  /* ---------- labels ---------- */
  /** ℰ and ‖ fall back in the body fonts: the page sets them in the data face. */
  const marks = (html) => String(html).replace(/ℰ|‖/gu, '<span class="nm">$&</span>');
  /** A relation and its digits stay on one line. */
  const kept = (html) => marks(html).replace(/(?:&lt;|&gt;|[=≈≥≤]) −?\d[\d./]*/g, '<span class="nb">$&</span>');
  function tags(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens === 1;
    const N = (key, p, html, cls, occlude = false) => sc.tag(key, p, marks(html), 'raw backed ' + cls, { occlude });
    if (s === 'aperture') {
      const g = m.aperture,
        sh = g.shape;
      N('ap-share', sph(1.16, sh.th1 / 2, (sh.phi0 + sh.phi1) / 2), g.exact ? (g.k >= 3 ? 'ℰ<sub>1/8</sub> = (1/2)³' : fstr(g.exact.share)) : approx(sh.share, 3), 'c-vi');
      // the ruler 2^−L: its four ticks 1, 1/2, 1/4, 1/8 (on a narrow stage only the two ends)
      N('ap-rt', add(rulerPt(1), [0, 0, 0.2]), '2<sup>−L</sup>', 'c-ik');
      ['1', '1/2', '1/4', '1/8'].forEach((txt, j) => {
        if (!tiny || j === 0 || j === 3) N('ap-t' + j, add(rulerPt(1 / 2 ** j), scale(RIGHT_OF('aperture'), 0.24)), txt, 'c-ik');
      });
      N('ap-p3', add(REG.three, [0, 0, -0.14]), '3', 'c-ik');
      N('ap-p2', add(REG.two, [0, 0, -0.14]), '2', 'c-ik');
      const ex = g.exact ? g.exact.exps : null;
      N('ap-n', add(mixv(REG.two, REG.three, 0.5), [0, 0, 1.32]), g.exact ? `n = ${g.exact.n} = 2<sup>${ex[0]}</sup>·3<sup>${ex[1]}</sup>` : '× 2/3', 'c-cy');
      if (g.halted) N('ap-halt', add(NOTCH, [0, 0, -0.2]), lens ? L('截止 L = 3 · 程序已停', 'cutoff L = 3 · program halted') : L('停机 · 仍是 8', 'halted · still 8'), 'c-ik');
      return;
    }
    if (s === 'jet') {
      const g = m.jet;
      for (let i = 0; i < 3; i++) N('ax' + i, offOut(scale(E[i], 1.32), C0, 12), ['e₁', 'e₂', 'e₃'][i], 'c-ik');
      const LAD_TEXT = ['1', 'η', 'η²', 'η³ ≡ 0'],
        LAD_CLS = ['c-cy', 'c-vi', 'c-mg', 'c-ik'];
      for (let i = 0; i < 4; i++) N('lad' + i, add(ladPt(i), scale(R_JET, 0.34)), LAD_TEXT[i], LAD_CLS[i]);
      if (g.v >= 1.75) {
        const lv = g.k >= 3 || (g.k === 2 && g.f >= 0.5) ? 3 : 2;
        if (lv === 2) {
          N('jet-T', add(insetPt(T_CELL.centroid), [0, 0, 0.02]), 'T₁,₂ · 1/60', 'c-vi');
          if (!tiny) T_CELL.v.forEach((v, i) => N('jet-v' + i, offOut(insetPt(T_CELL.units[i]), insetPt(T_CELL.centroid), 18), vtext(v), 'c-ik'));
        } else {
          N('jet-T', offOut(insetPt(T_CELL.units[1]), insetPt(T_CELL.centroid), 26), 'T₁,₂ → 4 × C₁', 'c-vi');
          T_KIDS.forEach((ci) => N('kid' + ci, insetPt(LEVELS[3][ci].centroid), fstr(LEVELS[3][ci].gram), 'c-vi'));
        }
      }
      if (!tiny && g.k === 1 && !g.f) {
        N('jet-q', scale(LEVELS[1][0].centroid, 1.08), '1/4', 'c-vi');
        N('jet-h', scale(LEVELS[1][3].centroid, 1.08), '1/2', 'c-cy');
      }
      return;
    }
    if (s === 'register') {
      const g = m.register,
        i = g.info;
      N('rL', add(alphaPt(7), [0, 0, -0.17]), lens ? L('下卦 8<sub>L</sub>', 'lower 8<sub>L</sub>') : '8<sub>L</sub>', 'c-cy');
      N('rR', add(betaPt(7), scale(R_REG, 0.22)), lens ? L('上卦 8<sub>R</sub>', 'upper 8<sub>R</sub>') : '8<sub>R</sub>', 'c-mg');
      N('rA', add(alphaPt(i.A), scale(R_REG, -0.3)), `α ${SPIN[i.A].text}`, 'c-cy');
      N('rB', add(betaPt(i.B), [0, 0, 0.16]), `β ${SPIN[i.B].text}`, 'c-mg');
      N('rN', add(colTop(g.n), [0, 0, 0.16]), `n = ${g.n} · ${addrText(i.d)}`, 'c-vi');
      if (!tiny) PRIMES6.forEach((p, k) => N('bit' + k, add(bitPt(k), [0, 0, -0.14]), String(p), i.bits[k] ? 'c-cy' : 'c-ik'));
      N('rD', add(bitPt(5), scale(R_REG, 0.5)), `d = ${i.divisor}`, 'c-cy');
      if (!tiny) N('r512', add(bitPt(0), scale(R_REG, -0.62)), '8 × 64 = 512', 'c-ik');
      return;
    }
    if (s === 'corridor') {
      const g = m.corridor,
        lv = g.f >= 0.5 && g.k < 4 ? g.k + 1 : g.k;
      // each number stands just off its own pillar, away from the centre of the ring on the screen: under the base on the
      // near side, beside the column at the two ends, over the cap on the far side, so neither on a neighbour nor on the
      // sphere. In screen pixels (up positive) from the base: the column spans |x| ≤ w and −b ≤ y ≤ H + b, the label
      // is a box of half-size (hw, hh); it starts level with the part of the column that faces o and walks out along o
      // until the first side of the box is clear.
      const ctr = sc.p(RING.c),
        sp = sn(sc.cam.pitch),
        GAP_PX = 3,
        HW = 12,
        HH = 10;
      PRIME_LIST.forEach((p, i) => {
        const st = pillarState(lv, p);
        if (tiny && st === 'off') return;
        const base = pillarAt(i),
          q = sc.p(base),
          dx = q[0] - ctr[0],
          dy = ctr[1] - q[1],
          n = hypot(dx, dy) || 1,
          ox = dx / n,
          oy = dy / n;
        // a broken pillar's upper half stands 0.05 further out, and its magenta ring (9 px) tops it at H_GAP + 0.08
        const gap = st === 'gap',
          w = Math.max((gap ? 0.135 : 0.085) * sc.unit, gap ? 9 : 0),
          b = w * sp,
          H = (gap ? H_GAP + 0.08 : pillarHeight(g, i)) * cs(sc.cam.pitch) * sc.unit,
          y0 = (H * (1 + oy)) / 2,
          walk = [abs(ox) > 1e-6 ? (w + GAP_PX + HW) / abs(ox) : Infinity, oy < -1e-6 ? (y0 + HH + b + GAP_PX) / -oy : oy > 1e-6 ? (H + b + GAP_PX + HH - y0) / oy : Infinity],
          t = Math.max(0, Math.min(...walk));
        N('p' + p, off(base, ox * t, y0 + oy * t), String(p), st === 'low' ? 'c-cy' : st === 'high' ? 'c-vi' : st === 'gap' ? 'c-mg' : 'c-ik', true);
      });
      for (const w of WITNESS[lv] || []) N('w' + w.text, offOut(scale(unit(w.v), 1.012), C0, 16), w.text, lv === 4 ? 'c-vi' : 'c-cy');
      return;
    }
    const g = m.throat,
      G = glyphAt(g.cell, g.v);
    N('th-l', add(throatPt(-LN8, 0.12), [0, 0, 0.16]), lens ? L('第三层 · [8:1:0:0]', 'third level · [8:1:0:0]') : '[8:1:0:0] · A = 81/8', 'c-vi');
    N('th-r', add(throatPt(LN8, 0.12), [0, 0, 0.16]), lens ? L('新原子 · [1:8:0:0]', 'new atom · [1:8:0:0]') : '[1:8:0:0] · A = 81/8', 'c-vi');
    N('th-w', add(throatPt(0, 0.1), [0, 0, 0.12]), lens ? L('腰 · J 固定', 'waist · J fixes it') : '[1:1:0:0] · A = 4', 'c-vi');
    if (!tiny) N('th-j', [0.25, 0, -0.52], 'J(q) = <span class="ov">q</span> i · 81/130', 'c-ik');
    N('th-cell', add(G.c, scale(N_TOP, 0.08 + 0.36 * G.size)), g.exact ? (g.exact.k === 4 ? 'L′ = 0' : `${L('尺度', 'scale')} ${g.exact.scale ? fstr(g.exact.scale) : approx(g.s, 3)}`) : `s ${approx(g.s, 3)}`, g.lam > 0.9 ? 'c-cy' : 'c-vi');
    if (g.lam > 0.95 && !tiny) N('th-beats', add(RIGHT, [0, 0.36, -0.2]), '0 → 1 → 2 → 3', 'c-cy');
    // the curvature of the chosen cell stands beside that cell's slot on the octant of level 3: out from the centre of the
    // octant's sphere through the slot, just past the handle that rides the cell at λ = 0 (15 px and its border), as far
    // as the label's half-size (24 × 10 px) along that direction
    const slot = add(LEFT, scale(g.cell.centroid, OS * 1.012)),
      s0 = sc.p(LEFT),
      s1 = sc.p(slot),
      sn0 = hypot(s1[0] - s0[0], s0[1] - s1[1]) || 1,
      fx = (s1[0] - s0[0]) / sn0,
      fy = (s0[1] - s1[1]) / sn0,
      reach = 17 + 3 + Math.min(abs(fx) > 1e-6 ? 24 / abs(fx) : Infinity, abs(fy) > 1e-6 ? 10 / abs(fy) : Infinity);
    N('th-from', off(slot, fx * reach, fy * reach), fstr(g.cell.gram), 'c-vi');
    if (!tiny) N('th-gap', add(BRANCH[1], [0, 0, -0.16]), lens ? L('不走的 L = 4 · 31、37、47', 'L = 4 not taken · 31, 37, 47') : 'L = 4 · 31, 37, 47', 'c-mg');
  }
  const ACTS = {
    aperture: ['下一刀 ▸', 'Next cut ▸'],
    jet: ['下一层 ▸', 'Next level ▸'],
    register: ['下一个胞 ▸', 'Next cell ▸'],
    corridor: ['下一层 ▸', 'Next level ▸'],
    throat: ['重整 ▸', 'Renormalize ▸']
  };
  function hud(m) {
    $('hudBig').innerHTML = marks(bigline(m));
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${marks(s)}</span>`)
      .join('');
    const b = $('stageAct'),
      html = L(...ACTS[state.scene]);
    b.hidden = TRV.still;
    if (b.innerHTML !== html) b.innerHTML = html;
  }
  /** The pixel radius of the ink ring that stands in for the handle on a still. */
  const HALO_R = 11;
  // labels keep near their anchors and stay off the title, the buttons, the legend, the handle and each other; on a
  // still the handle is hidden and they stay off the ring round the current point q (canvas pixels) instead
  function fitLabels(q) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('legend'), $('stageAct'), handle].filter((el) => !el.hidden && el.getClientRects().length).map((el) => el.getBoundingClientRect());
    if (TRV.still && q) {
      const cv = opts.canvas.getBoundingClientRect(),
        r = HALO_R * 1.28 * sc.lw;
      occupied.push({ left: cv.left + q[0] - r, right: cv.left + q[0] + r, top: cv.top + q[1] - r, bottom: cv.top + q[1] + r });
    }
    const list = [...stage.querySelectorAll('.tags .tag:not([hidden])')];
    for (const tag of list) tag.style.translate = '';
    const boxes = list.map((tag) => tag.getBoundingClientRect());
    const free = (box, dx, dy) => {
      const left = box.left + dx,
        right = box.right + dx,
        top = box.top + dy,
        bottom = box.bottom + dy;
      if (left < bounds.left + 4 || right > bounds.right - 4 || top < bounds.top + 4 || bottom > bounds.bottom - 4) return null;
      if (occupied.some((r) => left < r.right + 3 && right > r.left - 3 && top < r.bottom + 3 && bottom > r.top - 3)) return null;
      return { left, right, top, bottom };
    };
    const place = (i, dx, dy, at) => {
      list[i].style.translate = dx + 'px ' + dy + 'px';
      occupied.push(at);
    };
    const STEP_X = 20,
      cols = 2 * Math.ceil(bounds.width / STEP_X);
    for (const [i, box] of boxes.entries()) {
      const dx = clamp(0, bounds.left + 5 - box.left, bounds.right - 5 - box.right);
      const here = free(box, dx, 0);
      if (here) {
        place(i, dx, 0, here);
        continue;
      }
      const row = box.height + 4,
        rows = 2 * Math.ceil(bounds.height / row);
      let best = null;
      for (let k = 0; k <= cols; k++) {
        const sx = Math.ceil(k / 2) * STEP_X * (k % 2 ? -1 : 1),
          extra = sx === 0 ? 0 : 0.5;
        if (best && abs(dx + sx) + extra >= best.cost) continue;
        for (let j = 0; j <= rows; j++) {
          const dy = Math.ceil(j / 2) * row * (j % 2 ? 1 : -1),
            cost = hypot(dx + sx, dy) + extra;
          if (best && cost >= best.cost) break;
          const at = free(box, dx + sx, dy);
          if (at) {
            best = { cost, dx: dx + sx, dy, at };
            break;
          }
        }
      }
      if (best) place(i, best.dx, best.dy, best.at);
      else list[i].hidden = true;
    }
  }

  /* ---------- the frame: fit what the card draws between the title and the legend ---------- */
  const around = (pts) =>
    pts.reduce(
      (b, p) => {
        const x = dot(p, cam.R),
          y = dot(p, cam.U);
        return [Math.min(b[0], x), Math.max(b[1], x), Math.min(b[2], y), Math.max(b[3], y)];
      },
      [Infinity, -Infinity, Infinity, -Infinity]
    );
  const grow = ([x0, x1, y0, y1], d) => [x0 - d, x1 + d, y0 - d, y1 + d];
  const SIGNS8 = [];
  for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) SIGNS8.push([sx, sy, sz]);
  const ball = (c, r, n = 16) => [
    ...range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), 0])),
    ...range(n).map((k) => add(c, [r * cs((TAU * k) / n), 0, r * sn((TAU * k) / n)])),
    ...range(n).map((k) => add(c, [0, r * cs((TAU * k) / n), r * sn((TAU * k) / n)])),
    ...SIGNS8.map((s) => add(c, scale(unit(s), r)))
  ];
  const OCT_PTS = octPts(C0, 1);
  /* each card's outline does not depend on its rail, so the picture keeps its place while the rail moves */
  const SIDE = {
    aperture: () => grow(around([...ball(C0, 1, 12), rulerPt(0), rulerPt(1), NOTCH, add(rulerPt(1), scale(RIGHT_OF('aperture'), 0.3)), ...[REG.two, REG.three].flatMap((b) => [add(b, [0, 0.22, 0]), add(b, [0, -0.22, 0]), add(b, [0, 0, 1.4])])]), 0.06),
    jet: () => grow(around([...OCT_PTS, ...ball(C0, 1, 8).filter((p) => dot(p, OCT_C) > -0.2), ladPt(0), ladPt(3), add(ladPt(0), [0, 0, -0.2]), add(ladPt(3), scale(R_JET, 0.62)), ...T_CELL.units.map(insetPt)]), 0.06),
    register: () => grow(around([...OCT_PTS, alphaPt(0), alphaPt(7), add(alphaPt(0), scale(R_REG, -0.4)), add(betaPt(0), [0, 0, 0.3]), add(betaPt(7), scale(R_REG, 0.4)), squarePt(7, 7), add(squarePt(7, 0), [0, 0, -0.25]), bitPt(0), bitPt(5), add(bitPt(0), [0, 0, -0.18]), add(bitPt(0), scale(R_REG, -0.9)), scale(OCT_C, 1.6)]), 0.06),
    // each pillar from its base to its magenta ring, grown by the width of a pillar; its number has LABEL_PAD round that
    corridor: () => grow(around([...OCT_PTS, ...range(16).flatMap((i) => [onRing(i), onRing(i, RING.c[2] + H_GAP + 0.08)])]), 0.1),
    throat: () => grow(around([...octPts(LEFT, OS), ...octPts(RIGHT, OS), ...BRANCH.map((b) => add(b, [0, 0, -0.25])), ...[-LN8, LN8].flatMap((u) => [[rhoAt(u), Y_K * u, 0], [-rhoAt(u), Y_K * u, 0], [0, Y_K * u, rhoAt(u)], [0, Y_K * u, -rhoAt(u)]])]), 0.06)
  };
  /** Room in screen pixels (sideways, up and down) round a card's outline for labels that keep their pixel size: the
      numbers of the pillars stand under, beside or over them (tags()), at any size of the stage. */
  const LABEL_PAD = { corridor: [30, 26] };
  /* the room of the title: while a card, a lens and a size last, a line that gets shorter gives none of it back, so that
     the picture keeps its place under a drag */
  const title = { key: '', top: 0 };
  let dragging = null;
  function fit(w) {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H || dragging != null) return;
    const box = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend');
    const key = [state.scene, state.lens, document.documentElement.dataset.lang, W, H, TRV.still].join();
    if (key !== title.key || TRV.still) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, box.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    const boxes = SCENES.filter((k) => w[k] > 0).map((k) => [w[k], SIDE[k]()]),
      total = boxes.reduce((s, [k]) => s + k, 0) || 1,
      [x0, x1, y0, y1] = range(4).map((i) => boxes.reduce((s, [k, b]) => s + (k / total) * b[i], 0)),
      [padX, padY] = [0, 1].map((i) => SCENES.reduce((s, k) => s + (w[k] > 0 && LABEL_PAD[k] ? (w[k] / total) * LABEL_PAD[k][i] : 0), 0));
    const u = Math.max(8, Math.min((W - 2 * side - 2 * padX) / (x1 - x0), (room - 2 * padY) / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /** The world point of the handle for a rail value v of the present scene. */
  function handleWorld(v) {
    switch (state.scene) {
      case 'aperture':
        return v <= 3 ? rulerPt(apertureShape(v).share) : mixv(rulerPt(1 / 8), NOTCH, clamp(v - 3, 0, 1));
      case 'jet': {
        const x = clamp(v, 0, 3),
          k = Math.min(2, Math.floor(x));
        return add(mixv(ladPt(k), ladPt(k + 1), x - k), scale(cam.D, 0.15));
      }
      case 'register':
        return colTop(clamp(Math.round(v), 0, 63));
      case 'corridor': {
        const top = (k) => {
          const S = LEVEL[k],
            i = S.maxP ? PRIME_LIST.indexOf(S.maxP) : 0;
          return add(pillarAt(i), [0, 0, S.maxP ? H_LIT + 0.05 : H_OFF + 0.05]);
        };
        const x = clamp(v, 0, 4),
          k = Math.min(3, Math.floor(x));
        return mixv(top(k), top(k + 1), x - k);
      }
      default:
        return glyphAt(LEVELS[3][state.throatCell], v).c;
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawAperture(m, w.aperture);
    drawJet(m, w.jet);
    drawRegister(m, w.register);
    drawCorridor(m, w.corridor);
    drawThroat(m, w.throat);
    const here = handleWorld(state.at[state.scene]);
    // a still has no handle button: a neutral ink ring round the point takes its place (amber stays with the button)
    if (TRV.still) sc.ring(add(here, scale(cam.D, 0.16)), { color: P.ink, r: HALO_R, normal: cam.D, key: 'halo' });
    tags(m);
    sc.end();
    const q = sc.p(here);
    handle.hidden = TRV.still;
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels(q);
  }

  /* ---------- the strip ---------- */
  const LEGEND_PX = 10.5,
    ROW = 14;
  /** Legend entries laid out in rows of the given width: rows of [colour, label, kind, x] entries. */
  function legendRows(cv, items, width) {
    const ctx = cv.getContext('2d');
    ctx.font = `${LEGEND_PX}px ${TRV.fonts.body}`;
    const rows = [];
    let row = [],
      x = 0;
    for (const [color, label, kind] of items) {
      const w = 19 + ctx.measureText(label).width;
      if (row.length && x + w > width) {
        rows.push(row);
        row = [];
        x = 0;
      }
      row.push([color, label, kind, x]);
      x += w + 16;
    }
    rows.push(row);
    return rows;
  }
  /** The top of the y range that leaves the legend rows in open headroom above the highest mark. */
  function headroom(cv, pad, rows, lo, hi) {
    const ih = Math.max(1, cv.clientHeight - pad[2] - pad[3]),
      need = 9 + ROW * (rows - 1) + 22,
      share = clamp(need / ih, 0.3, 0.75);
    return lo + (hi - lo) / (1 - share);
  }
  function drawLegend(g, rows) {
    const ctx = g.ctx;
    ctx.save();
    ctx.font = `${LEGEND_PX}px ${TRV.fonts.body}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    rows.forEach((row, k) => {
      const y = g.pt + 9 + ROW * k;
      for (const [color, label, kind, dx] of row) {
        const x = g.pl + 10 + dx;
        ctx.strokeStyle = ctx.fillStyle = color;
        ctx.lineWidth = 2;
        ctx.setLineDash(kind === 'dash' ? [4, 3] : []);
        ctx.beginPath();
        if (kind === 'dot') {
          ctx.arc(x + 7, y, 3.5, 0, TAU);
          ctx.fill();
        } else if (kind === 'ring') {
          ctx.arc(x + 7, y, 3.5, 0, TAU);
          ctx.stroke();
        } else if (kind === 'bar') {
          ctx.fillRect(x + 3, y - 4, 8, 8);
        } else {
          ctx.moveTo(x, y);
          ctx.lineTo(x + 14, y);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.fillStyle = P.ink;
        ctx.fillText(label, x + 19, y);
      }
    });
    ctx.restore();
  }
  const PAD = [46, 14, 10, 22];
  /** One strip plot: the legend items, the ranges and the drawing. */
  function strip(cv, items, x, lo, hi, axesOpt, draw) {
    const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12);
    const g = kit.plot(cv, { x, y: [lo, headroom(cv, PAD, rows.length, lo, hi)], pad: PAD });
    g.axes(axesOpt);
    draw(g);
    drawLegend(g, rows);
  }
  /** The present value on a strip: a neutral sigma line and ring (amber stays with the handle on the stage). */
  const nowMark = (g, x, y) => {
    g.vline(x, P.sigma, { width: 1.2, dash: [3, 3] });
    g.dot(x, y, P.sigma, 5, { ring: true, width: 2 });
  };
  const bar = (g, x, w, h, color, alpha = 0.55) => g.poly([[x - w / 2, 0], [x + w / 2, 0], [x + w / 2, h], [x - w / 2, h]], color, { alpha });
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot'),
      s = state.scene;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const narrow = cv.clientWidth < 300;
    const NOW = [P.sigma, L('当前', 'current'), 'ring'];
    if (s === 'aperture') {
      const g0 = m.aperture,
        kk = (v) => clamp(v, 0, 3);
      $('plotTitle').innerHTML = marks(L('沿步数：2 的指数与切口数 −log₂(保留份额) 一起涨到 3，3 的指数落到 0，两个指数之和恒为 3', 'Along the steps: the exponent of 2 and the number of cuts −log₂(kept share) rise together to 3, the exponent of 3 falls to 0, and the two exponents always add up to 3'));
      $('plotMeta').innerHTML = marks(g0.exact ? `n = ${g0.exact.n}` : `k ${approx(g0.v, 2)}`);
      strip(cv, [[P.cyan, L('2 的指数', 'exponent of 2')], [P.violet, L('3 的指数', 'exponent of 3')], [P.ink, '−log₂(' + L('份额', 'share') + ')', 'dot'], [P.ink, L('指数和 3', 'sum 3'), 'dash'], NOW], [-0.15, 4.15], 0, 3.3, { xTicks: [[0, 'k = 0'], [1, '1'], [2, '2'], [3, '3'], [4, '3 + 1']], yTicks: [[0, '0'], [1, '1'], [2, '2'], [3, '3']] }, (g) => {
        g.line(sample(80, (t) => [4 * t, kk(4 * t)]), P.cyan, { width: 2 });
        g.line(sample(80, (t) => [4 * t, 3 - kk(4 * t)]), P.violet, { width: 2 });
        g.hline(3, P.ink, { width: 1.2, dash: [5, 4] });
        [0, 1, 2, 3, 4].forEach((k) => g.dot(k, -Math.log2(fval(SHARE[k])), P.ink, 3.4));
        nowMark(g, g0.v, kk(g0.v));
      });
    } else if (s === 'jet') {
      const g0 = m.jet;
      $('plotTitle').innerHTML = marks(L('沿细分层：胞数 4<sup>L</sup> 里三类胞各有多少，曲率种数 1、2、5、15；S₃ 始终只有 1 个', 'Over the levels: how many of the 4<sup>L</sup> cells are of each kind, and the curvature species 1, 2, 5, 15; S₃ stays a single cell'));
      $('plotMeta').innerHTML = marks(g0.f ? `L ${approx(g0.v, 2)}` : `L = ${g0.k} · ${g0.stats.S3}/${g0.stats.Cs}/${g0.stats.C1}`);
      const ser = (key) => [0, 1, 2, 3].map((l) => [l, LEVEL[l][key]]);
      strip(cv, [[P.cyan, 'S₃'], [P.violet, 'Cₛ'], [P.magenta, 'C₁'], [P.ink, L('曲率种数', 'species'), 'dot'], [P.ink, L('胞数', 'cells'), 'dash'], NOW], [-0.15, 3.15], 0, 66, { xTicks: [[0, 'L = 0'], [1, '1'], [2, '2'], [3, '3']], yTicks: [[0, '0'], [16, '16'], [32, '32'], [64, '64']] }, (g) => {
        g.line([0, 1, 2, 3].map((l) => [l, 4 ** l]), P.ink, { width: 1.2, dash: [5, 4] });
        g.line(ser('S3'), P.cyan, { width: 2 });
        g.line(ser('Cs'), P.violet, { width: 2 });
        g.line(ser('C1'), P.magenta, { width: 2 });
        [0, 1, 2, 3].forEach((l) => g.dot(l, LEVEL[l].species, P.ink, 3.4));
        const k = Math.min(3, Math.round(g0.v));
        nowMark(g, g0.v, LEVEL[k].species);
      });
    } else if (s === 'register') {
      const g0 = m.register;
      $('plotTitle').innerHTML = marks(L(`64 个胞依次对应 30030 的 64 个约数：柱高是约数的素因子个数，合计 ${BIJ.omegaSum} = 6 × 32`, `The 64 cells match the 64 divisors of 30030 in turn: a bar is the number of prime factors of its divisor, ${BIJ.omegaSum} = 6 × 32 in all`));
      $('plotMeta').innerHTML = marks(`n = ${g0.n} · d = ${g0.info.divisor}`);
      strip(cv, [[P.violet, L('素因子个数', 'prime factors'), 'bar'], NOW], [-1, 64], 0, 6.3, { xTicks: narrow ? [[0, '0'], [63, '63']] : [0, 16, 32, 48, 63].map((n) => [n, 'n = ' + n]), yTicks: [[0, '0'], [3, '3'], [6, '6']] }, (g) => {
        CELLINFO.forEach((c) => bar(g, c.n, 0.72, c.omega, P.violet, c.n === g0.n ? 0.95 : 0.4));
        nowMark(g, g0.n, g0.info.omega);
      });
    } else if (s === 'corridor') {
      const g0 = m.corridor;
      const piOf = (p) => (p ? PRIME_LIST.indexOf(p) + 1 : 0);
      $('plotTitle').innerHTML = marks(L('沿细分层：点亮的素数个数与最大素数的序号在 L ≤ 3 重合（寄存器连续），到 L = 4 相差 3 个缺口', 'Over the levels: the number of lit primes and the index of the largest one agree for L ≤ 3 (a contiguous register) and differ by 3 gaps at L = 4'));
      $('plotMeta').innerHTML = marks(g0.f ? `L ${approx(g0.v, 2)}` : `L = ${g0.k} · ${g0.stats.primes.length} / ${piOf(g0.stats.maxP)}`);
      strip(cv, [[P.cyan, L('点亮的素数个数', 'lit primes'), 'dot'], [P.violet, L('最大素数的序号', 'index of the largest'), 'dot'], [P.magenta, L('缺口', 'gaps'), 'dot'], NOW], [-0.2, 4.2], 0, 17, { xTicks: [[0, 'L = 0'], [1, '1'], [2, '2'], [3, '3'], [4, L('4 反事实', '4 override')]], yTicks: [[0, '0'], [6, '6'], [13, '13'], [16, '16']] }, (g) => {
        g.line([0, 1, 2, 3, 4].map((l) => [l, piOf(LEVEL[l].maxP)]), P.violet, { width: 1.6 });
        g.line([0, 1, 2, 3, 4].map((l) => [l, LEVEL[l].primes.length]), P.cyan, { width: 2 });
        [0, 1, 2, 3, 4].forEach((l) => {
          g.dot(l, piOf(LEVEL[l].maxP), P.violet, 4.2);
          g.dot(l, LEVEL[l].primes.length, P.cyan, 3.2);
          g.dot(l, LEVEL[l].gaps.length, P.magenta, 3.4);
        });
        const k = Math.min(4, Math.round(g0.v));
        nowMark(g, g0.v, LEVEL[k].primes.length);
      });
    } else {
      const g0 = m.throat;
      $('plotTitle').innerHTML = marks(L('沿 λ：对腰的保真度从 81/130 升到 1 又落回 81/130，面积半径 A 对称地在腰部最小，胞的尺度从 1/8 长到 1', 'Along λ: the fidelity to the waist rises from 81/130 to 1 and falls back to 81/130, the areal radius A is least at the waist symmetrically, and the scale of the cell grows from 1/8 to 1'));
      $('plotMeta').innerHTML = marks(g0.exact ? `[${g0.exact.pt.join(':')}:0:0]` : `λ ${approx(g0.lam, 2)}`);
      const at = (fn) => sample(160, (t) => [t, fn(Math.exp(uAt(4 * t)))]);
      strip(cv, [[P.violet, L('对腰的保真度', 'fidelity to the waist')], [P.ink, 'A ÷ (81/8)', 'dash'], [P.cyan, L('尺度 s', 'scale s')], NOW], [-0.02, 1.02], 0, 1.04, { xTicks: LAM_TEXT.map((t, k) => [k / 4, narrow && k % 2 ? '' : 'λ = ' + t]), yTicks: [[0.125, '1/8'], [81 / 130, '81/130'], [1, '1']] }, (g) => {
        g.line(at(fidelityF), P.violet, { width: 2 });
        g.line(at((r) => arealF(r) / (81 / 8)), P.ink, { width: 1.3, dash: [5, 4] });
        g.line(at(scaleF), P.cyan, { width: 2 });
        THROAT.forEach((t) => g.dot(t.k / 4, fval(t.fid), P.violet, 3.4));
        nowMark(g, g0.lam, g0.fid);
      });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'aperture':
        return L('三刀把单位球切成 (1/2)³ = 1/8。FRACTRAN [2/3] 每一步把一个 3 换成一个 2：27 = 3³ → 18 → 12 → 8 = 2³。没有分母整除 8 时程序停机，之后再走多少步状态都不变。2 的指数、切口数与标尺的减半次数一起走到 3。三者是同步并排的画法：L = 3 是本书选定的截止，程序停机不让细分停下。', 'Three cuts leave (1/2)³ = 1/8 of the unit ball. FRACTRAN [2/3] trades one 3 for one 2 at each step: 27 = 3³ → 18 → 12 → 8 = 2³. When no denominator divides 8 the program halts, and any number of further steps leaves the state alone. The exponent of 2, the number of cuts and the number of halvings of the ruler reach 3 together. They are drawn in step: L = 3 is the cutoff chosen by the book, and the halt of the program does not stop the subdivision.');
      case 'jet':
        return L('整数中点：三角形 (a, b, c) 的边中点取 a + b、b + c、c + a，不约分也都是本原向量。detGram3 = det[a b c]²/(‖a‖²‖b‖²‖c‖²)。对称类型按坐标置换的稳定子数：6 是 S₃，2 是 C<sub>s</sub>，1 是 C₁；C₁ 的手性按范数排序后 det 的符号。射流 ℚ[η]/(η³) 里 η³ = 0。', 'Integer midpoints: the midpoints of a triangle (a, b, c) are a + b, b + c and c + a, all primitive without reduction. detGram3 = det[a b c]²/(‖a‖²‖b‖²‖c‖²). The kind of symmetry counts the coordinate permutations fixing the cell: 6 for S₃, 2 for C<sub>s</sub>, 1 for C₁; the hand of a C₁ cell is the sign of det with its corners ordered by norm. In the jet ℚ[η]/(η³), η³ = 0.');
      case 'register':
        return L('第 n 个胞的地址是它在三层里各取哪一个子胞（0、1、2 为角，3 为中心），n = 16d₁ + 4d₂ + d₃。d<sub>l</sub> = 2a<sub>l</sub> + b<sub>l</sub> 拆出 α = (a₁, a₂, a₃) 与 β = (b₁, b₂, b₃)；q<sub>α</sub> = (1 ± i ± j ± k)/2 按 α 取负号。约数 2<sup>a₁</sup>3<sup>a₂</sup>5<sup>a₃</sup>7<sup>b₁</sup>11<sup>b₂</sup>13<sup>b₃</sup>。', 'The address of cell n says which child it takes at each of the three levels (0, 1, 2 for the corners, 3 for the centre), n = 16d₁ + 4d₂ + d₃. d<sub>l</sub> = 2a<sub>l</sub> + b<sub>l</sub> splits off α = (a₁, a₂, a₃) and β = (b₁, b₂, b₃); q<sub>α</sub> = (1 ± i ± j ± k)/2 takes its minus signs from α. The divisor is 2<sup>a₁</sup>3<sup>a₂</sup>5<sup>a₃</sup>7<sup>b₁</sup>11<sup>b₂</sup>13<sup>b₃</sup>.');
      case 'corridor':
        return L('一个素数点亮，当它整除某个顶点的范数 x² + y² + z²。L = 3 时点亮的恰好是前六个素数，乘积 M₆ = 30030；L = 4 时点亮的最大素数是 53，却缺了比它小的 31、37、47。M₆ + 1 = 30031 = 59 × 509，两个素因子都在寄存器之外。', 'A prime is lit when it divides the norm x² + y² + z² of some vertex. At L = 3 the lit primes are exactly the first six, with product M₆ = 30030; at L = 4 the largest lit prime is 53, but 31, 37 and 47 below it are missing. M₆ + 1 = 30031 = 59 × 509, both prime factors outside the register.');
      default:
        return L('以 M = 2 计，面积半径 A(r) = (1 + r)²/r 满足 A(1/r) = A(r)，在 r = 1 取最小值 4 = 2M。射影点 [x₀:x₁:0:0] 取 r = x₁/x₀；J(q) = <span class="ov">q</span> i 把 (a, b, 0, 0) 送到 (b, a, 0, 0)。对腰的保真度 κ([x₀:x₁], [1:1]) = (x₀ + x₁)²/(2(x₀² + x₁²))。', 'With M = 2 the areal radius A(r) = (1 + r)²/r has A(1/r) = A(r) and is least, 4 = 2M, at r = 1. The projective point [x₀:x₁:0:0] has r = x₁/x₀; J(q) = <span class="ov">q</span> i sends (a, b, 0, 0) to (b, a, 0, 0). The fidelity to the waist is κ([x₀:x₁], [1:1]) = (x₀ + x₁)²/(2(x₀² + x₁²)).');
    }
  }
  function readings2(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      ga = m.aperture,
      gj = m.jet,
      gr = m.register,
      gc = m.corridor,
      gt = m.throat;
    const key = {
      aperture: 'run(prog, 3 + extra, 27) = 8',
      jet: 'η³ ≡ 0 · C₁ → C₁',
      register: '4³ = 8 × 8 = 2⁶ = 64',
      corridor: L('P₃ = {2, 3, 5, 7, 11, 13} · 无缺口', 'P₃ = {2, 3, 5, 7, 11, 13} · gap-free'),
      throat: 'A(1/r) = A(r) · 81/130'
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    const ax = ga.exact;
    put('roAperture', ax ? `k = ${ga.k === 4 ? '3 + 1' : ga.k} · ${fstr(ax.share)} · ${ax.n} = 2<sup>${ax.exps[0]}</sup>·3<sup>${ax.exps[1]}</sup> · ${ga.halted ? L('停机', 'halted') : L('运行', 'running')}` : `k ${approx(ga.v, 2)} · ${approx(ga.shape.share, 3)} · ${L('一步之中', 'mid-step')}`);
    const S = gj.stats,
      focus = gj.k === 2 ? 'T₁,₂ = 1/60' : gj.k === 3 ? T_KIDS.map((i) => fstr(LEVELS[3][i].gram)).join(', ') : gj.k === 1 ? '1/2, 1/4' : '1';
    put('roJet', gj.f ? `L ${approx(gj.v, 2)} · ${S.cells} → ${LEVEL[gj.k + 1].cells}` : `L = ${gj.k} · ${S.cells} · ${S.species} · ${S.S3}/${S.Cs}/${S.C1} · ${focus}`);
    const ri = gr.info;
    put('roRegister', `n = ${gr.n} · ${addrText(ri.d)} · α ${SPIN[ri.A].text} · β ${SPIN[ri.B].text} · d = ${ri.divisor}`);
    const C = gc.stats;
    put('roCorridor', gc.f ? `L ${approx(gc.v, 2)}` : `L = ${gc.k} · ${C.vertexCount} (gcd = 1: ${C.primitive}/${C.vertexCount}) · ${C.norms.length} · ${C.primes.length ? setText(C.primes) : '∅'} · ${C.gaps.length ? gapText(C.gaps) : L('无', 'none')}`);
    const tx = gt.exact;
    put('roThroat', tx ? `λ = ${LAM_TEXT[tx.k]} · [${tx.pt.join(':')}:0:0] · A = ${fstr(tx.A)} · ${fstr(tx.fid)} · ${tx.scale ? fstr(tx.scale) : approx(gt.s, 4)}` : `λ ${approx(gt.lam, 2)} · r ${approx(gt.r, 3)} · A ${approx(gt.A, 3)} · ${approx(gt.fid, 3)} · ${approx(gt.s, 3)}`);
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      aperture: ['ℰ', ax ? fstr(ax.share) : '≈ ' + fix(ga.shape.share, 3)],
      jet: ['L', gj.f ? '≈ ' + fix(gj.v, 2) : String(gj.k)],
      register: ['d', String(ri.divisor)],
      corridor: ['|P<sub>L</sub>|', gc.f ? '≈ ' + fix(gc.v, 2) : String(C.primes.length)],
      throat: ['λ', tx ? LAM_TEXT[tx.k] : '≈ ' + fix(gt.lam, 2)]
    }[s];
    put('keyPill', `${pillKey[0]} <strong>${pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 卡 3、5 点胞即选 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · click a cell on cards 3 and 5 · drag empty space to orbit · Space plays');
    $('formula').innerHTML = marks({
      aperture: '(1/2)³ = 1/8 · [2/3]: 27 → 18 → 12 → 8 · Halts(prog, 8)',
      jet: '(a, b, c) → (a, a + b, c + a), (a + b, b, b + c), (c + a, b + c, c), (a + b, b + c, c + a) · η³ = 0',
      register: 'n = 16d₁ + 4d₂ + d₃ · d<sub>l</sub> = 2a<sub>l</sub> + b<sub>l</sub> · x ↦ q<sub>α</sub> x q<sub>β</sub>',
      corridor: 'p ∈ P<sub>L</sub> ⇔ p | x² + y² + z² · M₆ = 30030 · 30031 = 59 · 509',
      throat: 'A(r) = (1 + r)²/r · J(q) = <span class="ov">q</span> i · κ([8:1], [1:1]) = 81/130'
    }[s]);
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    stepChips.set(ga.f ? null : String(ga.k), true);
    levelChips.set(gj.f ? null : String(gj.k), true);
    alphaChips.set(String(ri.A), true);
    betaChips.set(String(ri.B), true);
    layerChips.set(gc.f || gc.k > 3 ? null : String(gc.k), true);
    $('overrideBtn').setAttribute('aria-pressed', String(state.at.corridor > 3.5));
    const ck = Object.keys(CELL_CHOICE).find((k) => CELL_CHOICE[k] === state.throatCell);
    cellChips.set(ck || null, true);
  }
  let syncNotes = null;
  const paint = kit.painter(() => {
    readPalette();
    const m = calc();
    hud(m);
    if (syncNotes) syncNotes(m);
    TRV.hudFit();
    drawStage(m);
    readings2(m);
    drawPlots(m);
  }, [stage, $('plot')]);
  // a change of theme (palette attribute, class or style of the root, or the colour scheme) repaints with the new tokens
  new MutationObserver(() => paint()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tr-palette', 'data-theme', 'class', 'style'] });
  if (window.matchMedia) {
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    if (scheme.addEventListener) scheme.addEventListener('change', () => paint());
  }

  /* ---------- the rail ---------- */
  const playBtn = $('playBtn');
  let stopAt = null;
  const rail = () => RAILS[state.scene];
  function settled(v) {
    const back = Math.round(v);
    return abs(v - back) < TINY ? back : v;
  }
  /** The rail label: an exact station, or the rounded value between two stations (never a bare ellipsis). */
  function railLabel(scene, v) {
    const { k, f } = split(v, RAILS[scene].max);
    switch (scene) {
      case 'aperture':
        return f > 0 ? `k ${approx(v, 2)}` : k === 4 ? 'k = 3 + 1' : `k = ${k}`;
      case 'jet':
        return f > 0 ? `L ${approx(v, 2)}` : `L = ${k}`;
      case 'register':
        return `n = ${clamp(Math.round(v), 0, 63)}`;
      case 'corridor':
        return f > 0 ? `L ${approx(v, 2)}` : k === 4 ? L('L = 4 · 越过截止', 'L = 4 · override') : `L = ${k}`;
      default:
        return f > 0 ? `λ ${approx(v / 4, 2)}` : `λ = ${LAM_TEXT[k]}`;
    }
  }
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.aperture.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: RAILS.aperture.max,
    t: STILL.aperture,
    format: (t) => marks(railLabel(state.scene, settled(t))),
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      // the rail is continuous: a value between two stations stays there and reads as ≈; only a whole station is exact
      state.at[state.scene] = settled(t);
      // a card plays from its start up to its still and parks there; a step button plays one step
      if (stopAt != null && c.playing && t >= stopAt - TINY) {
        const s = stopAt;
        stopAt = null;
        c.pause();
        c.set(s);
        return;
      }
      if (!c.playing) stopAt = null;
      paint();
    }
  };
  const clock = kit.clock(clockOpts);
  /** Give the rail to the scene: its length and speed, and the value it drives. */
  function setRail() {
    const r = rail();
    clock.rate = r.rate;
    clock.step = 1;
    $('now').step = '0.01';
    const at = Math.min(state.at[state.scene], r.max);
    clock.setMax(r.max, true);
    clock.set(at, true);
    state.at[state.scene] = at;
  }
  // a focused slider steps by whole stations from the keyboard (the clock's step), not by the 0.01 of its drag
  const RAIL_KEYS = { ArrowRight: 1, ArrowUp: 1, PageUp: 1, ArrowLeft: -1, ArrowDown: -1, PageDown: -1, Home: 0, End: 0 };
  $('now').addEventListener('keydown', (ev) => {
    if (!(ev.key in RAIL_KEYS) || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    ev.preventDefault();
    stopBootPlay();
    clock.pause();
    if (ev.key === 'Home') clock.set(0);
    else if (ev.key === 'End') clock.set(clock.max);
    else clock.stepBy(RAIL_KEYS[ev.key]);
  });
  playBtn.addEventListener('click', () => {
    stopBootPlay();
    clock.toggle();
  });
  for (const id of ['rew', 'rewindBtn'])
    $(id).addEventListener('click', () => {
      stopBootPlay();
      clock.pause();
      clock.set(0);
    });

  /* a card that plays inside a book starts once the stage is half in view and pauses when it leaves; the first touch
     of the reader ends this for good */
  let bootIO = null;
  function bootAutoplay(target) {
    if (TRV.still || !window.IntersectionObserver) return;
    let started = false;
    bootIO = new IntersectionObserver(
      (entries) => {
        const inView = entries[entries.length - 1].intersectionRatio >= 0.5;
        if (inView && !started) {
          started = true;
          clock.set(0);
          stopAt = target;
          clock.play();
        } else if (!inView && clock.playing) {
          // the reader did not choose this frame: the card waits on the nearest whole station
          clock.pause();
          clock.set(Math.round(clock.t));
        }
      },
      { threshold: [0, 0.5, 1] }
    );
    bootIO.observe(stage);
  }
  function stopBootPlay() {
    if (bootIO) {
      bootIO.disconnect();
      bootIO = null;
    }
  }
  $('play').addEventListener('click', stopBootPlay, true);
  $('now').addEventListener('input', stopBootPlay, true);
  document.addEventListener(
    'keydown',
    (ev) => {
      if ([' ', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) stopBootPlay();
    },
    true
  );

  /* ---------- controls ---------- */
  let transition = null,
    booting = true;
  function startBlend(from, ms) {
    if (transition) transition.cancel();
    state.from = from;
    state.blend = 0;
    const token = {};
    transition = token;
    const end = () => {
      state.blend = 1;
      state.from = null;
    };
    token.cancel = () => {
      if (token.run) token.run.cancel();
      end();
    };
    token.run = kit.tween(
      ms,
      (x) => {
        state.blend = x;
        paint();
      },
      () => {
        if (transition === token) transition = null;
        end();
        paint();
      }
    );
  }
  function setScene(scene, ms) {
    const before = { ...layers() };
    clock.pause();
    const changed = scene !== state.scene;
    state.scene = scene;
    setRail();
    if (changed && ms > 0 && !TRV.still) startBlend(before, ms);
    else {
      if (transition) transition.cancel();
      transition = null;
      state.from = null;
      state.blend = 1;
    }
  }
  /** The reader takes over: the clock pauses and no card is marked; the scene stays. */
  function leave() {
    stopBootPlay();
    stopAt = null;
    cards.mark(null);
    clock.pause();
    if (transition) {
      transition.cancel();
      transition = null;
    }
  }
  function aim(ms) {
    sc.view(camFor(state.scene, state.cam), TRV.still || booting ? 0 : ms);
  }
  function show(scene) {
    if (state.scene === scene) return;
    setScene(scene, 0);
    state.cam = 'panorama';
    camChips.set(state.cam, true);
    aim(0);
  }
  /** A control of a card shows the card and changes it. */
  function steer(scene, change) {
    leave();
    show(scene);
    change();
    paint();
  }
  const stationIn = (scene, k) => clamp(Math.round(Number(k)) || 0, 0, RAILS[scene].max);
  const stepChips = kit.chips($('stepChips'), 'step', (v) => steer('aperture', () => clock.set(stationIn('aperture', v))));
  const levelChips = kit.chips($('levelChips'), 'level', (v) => steer('jet', () => clock.set(stationIn('jet', v))));
  const alphaChips = kit.chips($('alphaChips'), 'alpha', (v) => steer('register', () => clock.set(nOf(clamp(Number(v) || 0, 0, 7), CELLINFO[clamp(Math.round(state.at.register), 0, 63)].B))));
  const betaChips = kit.chips($('betaChips'), 'beta', (v) => steer('register', () => clock.set(nOf(CELLINFO[clamp(Math.round(state.at.register), 0, 63)].A, clamp(Number(v) || 0, 0, 7)))));
  const layerChips = kit.chips($('layerChips'), 'layer', (v) => steer('corridor', () => clock.set(stationIn('corridor', v))));
  const cellChips = kit.chips($('cellChips'), 'cell', (v) =>
    steer('throat', () => {
      if (CELL_CHOICE[v] != null) state.throatCell = CELL_CHOICE[v];
      clock.set(0);
    })
  );
  $('overrideBtn').addEventListener('click', () => steer('corridor', () => clock.set(state.at.corridor > 3.5 ? 3 : 4)));
  /** One step forward on the rail of the card, from the start again once the rail has ended. */
  function nextStep() {
    stopBootPlay();
    clock.pause();
    // the station at or just below the present value: from between two stations the next one is the upper of them
    const k = Math.floor(state.at[state.scene] + TINY),
      end = rail().max;
    if (state.scene === 'throat') {
      // renormalize: run the whole breath from the third level to the new atom
      clock.set(0);
      stopAt = end;
      clock.play();
      return;
    }
    if (k >= end) clock.set(0);
    stopAt = (k >= end ? 0 : k) + 1;
    clock.play();
  }
  $('stageAct').addEventListener('click', nextStep);
  $('renormBtn').addEventListener('click', () => {
    leave();
    show('throat');
    clock.set(0);
    stopAt = RAILS.throat.max;
    clock.play();
  });
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = CAMI[v] == null ? 'panorama' : v;
    aim(600);
    paint();
  });
  // the lens renames the picture and keeps the state; the switch in the right column and its mirror in the tour bar
  // (narrow pages and embeds) both flip it
  function setLens(v) {
    state.lens = v ? 1 : 0;
    paint();
  }
  for (const id of ['lens', 'lensMirror']) $(id).addEventListener('click', () => setLens(state.lens ? 0 : 1));
  /* a pointer on the octant of card 3 or 5 picks the cell under it: card 3 scrubs while the pointer moves, card 5
     takes the cell to the left mouth (λ = 0) */
  pickCell = (ev, first) => {
    if (state.scene !== 'register' && state.scene !== 'throat') return false;
    const h = sc.hit(ev);
    if (!h || h.id !== 'cells' || h.face == null) return false;
    const mesh = levelMesh(3),
      n = mesh.cellOf[h.face];
    if (n == null) return false;
    if (first) leave();
    if (state.scene === 'register') {
      if (Math.round(state.at.register) !== n) clock.set(n);
    } else if (state.throatCell !== n || state.at.throat !== 0) {
      state.throatCell = n;
      clock.set(0);
    }
    paint();
    return true;
  };

  /* ---------- experiment cards ---------- */
  const CARD_OF = Object.fromEntries(Object.entries(PRESETS).map(([id, p]) => [p.scene, id]));
  function applyPreset(id) {
    const p = PRESETS[id];
    stopBootPlay();
    stopAt = null;
    clock.pause();
    Object.assign(state, FRESH());
    // a still, a reader who asked for reduced motion and a freshly opened page park on the declared frame
    const parked = TRV.still || TRV.reduceMotion || booting || !p.play;
    if (!parked) state.at[p.scene] = 0;
    setScene(p.scene, booting || TRV.still ? 0 : 600);
    state.cam = p.cam;
    camChips.set(p.cam, true);
    aim(600);
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && p.play && TRV.embed && !TRV.still && !TRV.reduceMotion) bootAutoplay(p.still);
    paint();
  }
  /* the notes follow the live frame, as the HUD line does (regimeOf): the marked card and the free-play line are rewritten
     in place when their text changes. A cited figure and a phone carry the short form. */
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  function writeNotes(m) {
    const n = noteOf(m),
      two = (shortNotes() ? n.fig : n.long).map(marks);
    notesObj[CARD_OF[state.scene]] = two;
    idlePair[0] = '自由探索：' + two[0];
    idlePair[1] = 'Free play: ' + two[1];
    return two;
  }
  writeNotes(calc());
  const cards = kit.cards($('presets'), {
    presets: PRESETS,
    notes: notesObj,
    noteEl: $('presetNote'),
    tour: $('tour'),
    onPick: applyPreset,
    idle: idlePair
  });
  let noteKey = null;
  syncNotes = (m) => {
    const two = writeNotes(m),
      key = (cards.current || 'idle') + '|' + regimeOf(m) + '|' + two.join('|');
    if (key === noteKey) return;
    noteKey = key;
    cards.mark(cards.current);
  };

  /* ---------- the amber handle ---------- */
  handle.onpointerdown = (ev) => {
    if (ev.button !== 0 || TRV.still) return;
    ev.preventDefault();
    leave();
    dragging = ev.pointerId;
    handle.setPointerCapture(dragging);
    handle.classList.add('dragging');
  };
  handle.onpointermove = (ev) => {
    if (ev.pointerId !== dragging) return;
    const b = $('cv').getBoundingClientRect(),
      x = ev.clientX - b.left,
      y = ev.clientY - b.top;
    // the whole step of the rail nearest the pointer, the present one before others at the same distance
    let best = clock.t,
      gap = Infinity;
    for (let k = 0; k <= clock.max; k++) {
      const p = sc.p(handleWorld(k)),
        d = hypot(p[0] - x, p[1] - y) + abs(clock.t - k) * 0.0001;
      if (d < gap) {
        gap = d;
        best = k;
      }
    }
    if (best !== clock.t) clock.set(best);
  };
  handle.onpointerup = (ev) => {
    if (handle.hasPointerCapture(ev.pointerId)) handle.releasePointerCapture(ev.pointerId);
  };
  handle.onpointercancel = handle.onpointerup;
  handle.onlostpointercapture = () => {
    dragging = null;
    handle.classList.remove('dragging');
    paint();
  };
  handle.onkeydown = (ev) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(ev.key)) return;
    ev.stopPropagation();
    ev.preventDefault();
    leave();
    if (ev.key === 'Home') clock.set(0);
    else if (ev.key === 'End') clock.set(clock.max);
    else clock.stepBy(ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1);
  };

  /* ---------- the NUM box and the numbers of the drawer: computed once, when the page opens ---------- */
  function benchmarks() {
    const lv = (l) => LEVEL[l];
    return {
      aperture: SHARE.slice(0, 4).map(fstr),
      fractran: { trace: FR.trace.map(String), halted: FR.halted, stable: FR.stable, iff: FR.iff, det: FR.det, exps: FR.exps },
      levels: LEVEL.map((S) => ({ l: S.l, cells: S.cells, species: S.species, S3: S.S3, Cs: S.Cs, C1: S.C1, handT: S.handT, handOther: S.handOther, vertices: S.vertexCount, expected: S.expected, primitive: S.primitive, norms: S.norms.length, maxNorm: S.norms[S.norms.length - 1], primes: S.primes, gaps: S.gaps, contiguous: S.contiguous, nonneg: S.nonneg, leanForm: S.leanForm, speciesDistinct: S.speciesDistinct, scalene: S.scalene })),
      five: lv(2).grams.map(fstr),
      children: T_KIDS.map((i) => fstr(LEVELS[3][i].gram)),
      childrenDistinct: new Set(T_KIDS.map((i) => fstr(LEVELS[3][i].gram))).size,
      childrenChiral: T_KIDS.filter((i) => LEVELS[3][i].cls === 'C1').length,
      T: { gram: fstr(T_CELL.gram), count: LEVELS[2].filter((c) => equal(c.gram, T_CELL.gram)).length, orbitsOf3: new Set(LEVELS[2].filter((c) => equal(c.gram, T_CELL.gram)).map((c) => c.hand)).size },
      quarter: fstr(gram3([1, 0, 0], [1, 1, 0], [1, 0, 1])),
      quarterLean: fstr(leanGram([1, 0, 0], [1, 1, 0], [1, 0, 1])),
      cancel: CANCEL,
      jet: { inv: JET.inv.map(fstr), unitOk: JET.unitOk, cubeZero: JET.cubeZero },
      hurwitz: HURWITZ,
      gates: { distinct: GATES.distinct, orth: GATES.orth, unimodular: GATES.unimodular, signFree: GATES.signFree },
      bij: BIJ,
      residue: RESIDUE,
      euclid: EUCLID,
      throat: THROAT.map((t) => ({ pt: t.pt, r: fstr(t.r), A: fstr(t.A), Ainv: fstr(t.Ainv), fid: fstr(t.fid), kap: fstr(t.kap), spr: fstr(t.spr), J: t.J })),
      throatCheck: THROAT_CHECK,
      renorm: Object.entries(CELL_CHOICE).map(([k, i]) => ({ k, n: i, gram: fstr(LEVELS[3][i].gram), det: renorm(LEVELS[3][i]).det, ok: renorm(LEVELS[3][i]).ok, adj: renorm(LEVELS[3][i]).adj })),
      renormAll: { ok: LEVELS[3].filter((c) => renorm(c).ok).length, dets: [...new Set(LEVELS[3].map((c) => abs(c.det)))].sort((a, b) => a - b), unimodular: LEVELS[3].filter((c) => abs(c.det) === 1).length }
    };
  }
  const BENCH = benchmarks();
  const lst = (xs) => xs.join(L('、', ', '));
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    aperture: () => lst(BENCH.aperture),
    fractran: () => `${BENCH.fractran.trace.join(' → ')}${BENCH.fractran.halted ? L('，停机', ', halted') : ''}`,
    stable: () => `${BENCH.fractran.stable}/6`,
    ledger: () => BENCH.fractran.exps.map(([a, b]) => `(${a}, ${b})`).join(' → '),
    species: () => BENCH.levels.map((S) => `${S.cells}:${S.species}`).join(', '),
    classes: () => BENCH.levels.slice(0, 4).map((S) => `${S.S3}/${S.Cs}/${S.C1}`).join(', '),
    five: () => lst(BENCH.five),
    children: () => `${lst(BENCH.children)} (${BENCH.childrenDistinct}/4)`,
    quarter: () => `${BENCH.quarter} = ${BENCH.quarterLean}`,
    nonneg: () => `${BENCH.levels.reduce((s, S) => s + S.nonneg, 0)}/341 · ${BENCH.cancel.ok}/${BENCH.cancel.parents}`,
    jet: () => `⟨${BENCH.jet.inv.join(', ')}⟩${BENCH.jet.cubeZero ? ' · η³ = 0' : ''}`,
    hurwitz: () => `${BENCH.hurwitz}/8`,
    gates: () => `${BENCH.gates.distinct}/64`,
    divisors: () => `${BENCH.bij.divisors}/64`,
    residue: () => `${BENCH.residue.size}/${M6}`,
    vertices: () => BENCH.levels.map((S) => `${S.primitive}/${S.vertices}`).join(', '),
    primes: () => BENCH.levels.slice(0, 4).map((S) => (S.primes.length ? `{${S.primes.join(', ')}}` : '∅')).join(', '),
    gaps: () => lst(BENCH.levels[4].gaps),
    euclid: () => `${BENCH.euclid.n} = ${BENCH.euclid.f.join(' × ')}`,
    areal: () => BENCH.throat.map((t) => t.A).join(', '),
    fidelity: () => BENCH.throat.map((t) => t.fid).join(', '),
    spread: () => `${BENCH.throat[0].kap} + ${BENCH.throat[0].spr} = 1`,
    renorm: () => BENCH.renorm.map((r) => `det = ${String(r.det).replace('-', '−')}`).join(', ')
  };
  /** The text of the NUM box. */
  function numText(say) {
    const B = BENCH,
      list = (xs) => xs.join(say('、', ', ')),
      lv = B.levels,
      th = B.throat,
      ren = B.renorm;
    const adjText = (a) => `[${a.map((row) => row.map((x) => String(x).replace('-', '−')).join(' ')).join('; ')}]`;
    return say(
      `打开页面时由脚本用整数与分数现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。卡 1：保留份额依次为 ${list(B.aperture)}；FRACTRAN [2/3] 从 27 出发的轨迹 ${B.fractran.trace.join(' → ')}，8 处${B.fractran.halted ? '没有规则可用' : '仍可继续'}，再走 0 到 5 步都是 8 的有 ${B.fractran.stable}/6；n、m ≤ 64 时 step 与另写的 Step 一致 ${B.fractran.iff}/4096，没有两个不同后继 ${B.fractran.det}/4096；指数账本 ${B.fractran.exps.map(([a, b]) => `(${a}, ${b})`).join(' → ')}，规则 2/3 是 (+1, −1)。卡 2：L = 0 到 4 的胞数 ${list(lv.map((S) => S.cells))}，曲率种数 ${list(lv.map((S) => S.species))}，每种曲率恰好是一个置换轨道的有 ${lv.filter((S) => S.speciesDistinct).length}/5；S₃/C<sub>s</sub>/C₁ 依次为 ${list(lv.map((S) => `${S.S3}/${S.Cs}/${S.C1}`))}，C₁ 中与 T₁,₂ 同手、反手的依次为 ${list(lv.map((S) => `${S.handT}/${S.handOther}`))}；L = 2 的五种曲率 ${list(B.five)}，detGram3 = ${B.T.gram} 的胞有 ${B.T.count} 个，按手性分成 ${B.T.orbitsOf3} 组；T₁,₂ 的四个子胞 ${list(B.children)}，两两不同 ${B.childrenDistinct}/4，都是 C₁ 的有 ${B.childrenChiral}/4；detGram3(e₁, e₁ + e₂, e₁ + e₃) 按余子式得 ${B.quarter}，按 Lean 的写法得 ${B.quarterLean}；两种写法在 341 个胞上一致 ${lv.reduce((s, S) => s + S.leanForm, 0)}/341，≥ 0 的 ${lv.reduce((s, S) => s + S.nonneg, 0)}/341；四个子胞的有向边界相加只剩父胞边界的父胞 ${B.cancel.ok}/${B.cancel.parents}；在 η³ = 0 下 ⟨2, 2, 1⟩ 的逆是 ⟨${B.jet.inv.join(', ')}⟩${B.jet.unitOk ? '（乘回去是 1）' : ''}，η · η · η ${B.jet.cubeZero ? '= 0' : '≠ 0'}。卡 3：八个旋量的二倍坐标 (1, ±1, ±1, ±1) 模方为 4 的有 ${B.hurwitz}/8；64 个门 x ↦ q<sub>α</sub> x q<sub>β</sub> 的整数矩阵（4 倍）两两不同 ${B.gates.distinct}/64，列两两正交、模方 16 的 ${B.gates.orth}/64，行列式 256 的 ${B.gates.unimodular}/64；(−q<sub>α</sub>, −q<sub>β</sub>) 的实部为 −1/2，不在这 64 对之中（${B.gates.signFree}/64）；64 个约数两两不同 ${B.bij.divisors}/64、都整除 30030 的 ${B.bij.divide}/64，地址与细分次序一致 ${B.bij.addresses}/64，由 (α, β) 反求 n 一致 ${B.bij.inverse}/64，素因子个数之和 ${B.bij.omegaSum}；模 2、3、5、7、11、13 的余数在 0 到 30029 上给出 ${B.residue.size} 个不同的读数，30030 与 0 读数${B.residue.collision ? '相同' : '不同'}。卡 4：顶点数 ${list(lv.map((S) => S.vertices))}，与 (2<sup>L</sup> + 2)(2<sup>L</sup> + 1)/2 相符，gcd = 1 的依次为 ${list(lv.map((S) => `${S.primitive}/${S.vertices}`))}；范数个数 ${list(lv.map((S) => S.norms))}，最大范数 ${list(lv.map((S) => S.maxNorm))}；P<sub>L</sub> 依次为 ${list(lv.map((S) => (S.primes.length ? `{${S.primes.join(', ')}}` : '∅')))}，L = 4 低于 53 而缺席的素数 ${list(lv[4].gaps)}；30030 + 1 = ${B.euclid.n} = ${B.euclid.f.join(' × ')}，${B.euclid.outside ? '两个素因子都不在 {2, …, 13} 中' : ''}。卡 5：以 M = 2 计，[8:1]、[2:1]、[1:1]、[1:2]、[1:8] 的 r 依次为 ${list(th.map((t) => t.r))}，A(r) = ${list(th.map((t) => t.A))}，A(1/r) = ${list(th.map((t) => t.Ainv))}；对腰的保真度 ${list(th.map((t) => t.fid))}；κ(p, q) + spread(p, q) = 1 的 ${B.throatCheck.spreadSum}/5，如 κ(8, 1) + spread(8, 1) = ${th[0].kap} + ${th[0].spr}；κ(8k, k) = κ(8, 1) 对 k = 2、3、−1、5 成立 ${B.throatCheck.scaleFree}/4；<span class="ov">q</span> i 把 (8, 1, 0, 0) 送到 (${th[0].J.join(', ')})、(1, 1, 0, 0) 送到 (${th[2].J.join(', ')})；三个可选的胞（T₁,₂ 的中心子胞、角子胞、中心 S₃ 胞）的 detGram3 依次为 ${list(ren.map((r) => r.gram))}，det[a b c] = ${list(ren.map((r) => String(r.det).replace('-', '−')))}，伴随矩阵 ${list(ren.map((r) => adjText(r.adj)))} 乘 [a b c] 都等于 det · I（${ren.filter((r) => r.ok).length}/3）；L = 3 的 64 个胞中 |det| = 1 的 ${B.renormAll.unimodular} 个，|det| 取值 ${list(B.renormAll.dets)}。数值演示，不是证明。`,
      `Computed in integers and fractions by the script when the page opens, single instances of the theorems and literature results above; it does not check their hypotheses. Card 1: the kept shares are ${list(B.aperture)}; FRACTRAN [2/3] runs ${B.fractran.trace.join(' → ')} from 27, ${B.fractran.halted ? 'no rule applies at 8' : 'a rule still applies at 8'}, and 0 to 5 further steps give 8 at ${B.fractran.stable}/6; for n, m ≤ 64, step agrees with a separately written Step at ${B.fractran.iff}/4096 and no n has two different successors at ${B.fractran.det}/4096; the exponent ledger runs ${B.fractran.exps.map(([a, b]) => `(${a}, ${b})`).join(' → ')}, the rule 2/3 being (+1, −1). Card 2: at L = 0 to 4 there are ${list(lv.map((S) => S.cells))} cells and ${list(lv.map((S) => S.species))} curvature species, each species being exactly one permutation orbit at ${lv.filter((S) => S.speciesDistinct).length}/5; S₃/C<sub>s</sub>/C₁ are ${list(lv.map((S) => `${S.S3}/${S.Cs}/${S.C1}`))}, and the C₁ cells of the hand of T₁,₂ and of the other hand are ${list(lv.map((S) => `${S.handT}/${S.handOther}`))}; the five curvatures at L = 2 are ${list(B.five)}, ${B.T.count} cells have detGram3 = ${B.T.gram}, in ${B.T.orbitsOf3} groups by hand; the four children of T₁,₂ have ${list(B.children)}, pairwise different at ${B.childrenDistinct}/4 and C₁ at ${B.childrenChiral}/4; detGram3(e₁, e₁ + e₂, e₁ + e₃) is ${B.quarter} by cofactors and ${B.quarterLean} as written in Lean; the two forms agree on ${lv.reduce((s, S) => s + S.leanForm, 0)}/341 cells and are ≥ 0 on ${lv.reduce((s, S) => s + S.nonneg, 0)}/341; adding the oriented boundaries of the four children leaves only the boundary of the parent for ${B.cancel.ok}/${B.cancel.parents} parents; with η³ = 0 the inverse of ⟨2, 2, 1⟩ is ⟨${B.jet.inv.join(', ')}⟩${B.jet.unitOk ? ' (multiplying back gives 1)' : ''}, and η · η · η ${B.jet.cubeZero ? '= 0' : '≠ 0'}. Card 3: the doubled coordinates (1, ±1, ±1, ±1) of the eight spinors have squared norm 4 at ${B.hurwitz}/8; the integer matrices (4 times) of the 64 gates x ↦ q<sub>α</sub> x q<sub>β</sub> are pairwise different at ${B.gates.distinct}/64, have orthogonal columns of squared norm 16 at ${B.gates.orth}/64 and determinant 256 at ${B.gates.unimodular}/64; (−q<sub>α</sub>, −q<sub>β</sub>) has real parts −1/2 and is not among the 64 pairs (${B.gates.signFree}/64); the 64 divisors are pairwise different at ${B.bij.divisors}/64 and divide 30030 at ${B.bij.divide}/64, the addresses match the order of subdivision at ${B.bij.addresses}/64, n is recovered from (α, β) at ${B.bij.inverse}/64, and the numbers of prime factors add up to ${B.bij.omegaSum}; the residues modulo 2, 3, 5, 7, 11 and 13 give ${B.residue.size} different readings on 0 to 30029, and 30030 reads ${B.residue.collision ? 'the same as' : 'differently from'} 0. Card 4: there are ${list(lv.map((S) => S.vertices))} vertices, matching (2<sup>L</sup> + 2)(2<sup>L</sup> + 1)/2, with gcd = 1 at ${list(lv.map((S) => `${S.primitive}/${S.vertices}`))}; ${list(lv.map((S) => S.norms))} norms, the largest being ${list(lv.map((S) => S.maxNorm))}; P<sub>L</sub> is ${list(lv.map((S) => (S.primes.length ? `{${S.primes.join(', ')}}` : '∅')))}, and the primes below 53 missing at L = 4 are ${list(lv[4].gaps)}; 30030 + 1 = ${B.euclid.n} = ${B.euclid.f.join(' × ')}${B.euclid.outside ? ', both prime factors outside {2, …, 13}' : ''}. Card 5: with M = 2, the points [8:1], [2:1], [1:1], [1:2] and [1:8] have r = ${list(th.map((t) => t.r))}, A(r) = ${list(th.map((t) => t.A))} and A(1/r) = ${list(th.map((t) => t.Ainv))}; the fidelities to the waist are ${list(th.map((t) => t.fid))}; κ(p, q) + spread(p, q) = 1 at ${B.throatCheck.spreadSum}/5, for instance κ(8, 1) + spread(8, 1) = ${th[0].kap} + ${th[0].spr}; κ(8k, k) = κ(8, 1) for k = 2, 3, −1 and 5 at ${B.throatCheck.scaleFree}/4; <span class="ov">q</span> i sends (8, 1, 0, 0) to (${th[0].J.join(', ')}) and (1, 1, 0, 0) to (${th[2].J.join(', ')}); the three cells offered (the centre and a corner child of T₁,₂ and the central S₃ cell) have detGram3 ${list(ren.map((r) => r.gram))} and det[a b c] = ${list(ren.map((r) => String(r.det).replace('-', '−')))}, and their adjugates ${list(ren.map((r) => adjText(r.adj)))} times [a b c] give det · I at ${ren.filter((r) => r.ok).length}/3; among the 64 cells of L = 3, ${B.renormAll.unimodular} have |det| = 1, and |det| takes the values ${list(B.renormAll.dets)}. A numerical illustration, not a proof.`
    );
  }
  for (const [lang, say] of [
    ['zh', ZH],
    ['en', EN]
  ])
    document.querySelector(`#basis .lean.num .${lang}`).innerHTML = kept(numText(say));
  const fillBench = () => {
    for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = kept(NUMBERS[el.dataset.bench]());
  };
  fillBench();
  // the drawer repeats every evidence box of the panel, filled
  $('drawerEvidence').append(...[...document.querySelectorAll('#basis .lean')].map((el) => el.cloneNode(true)));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));
  TRV.onLang(() => {
    fillBench();
    paint();
  });
  // the first frames may be set in a fallback font: measure the title afresh once the fonts are in
  if (document.fonts)
    document.fonts.ready.then(() => {
      title.key = '';
      paint();
    });

  /* ---------- probe and controls, cover, start ---------- */
  /** Big integers as strings, so that the probe survives JSON. */
  const plain = (x) => JSON.parse(JSON.stringify(x, bigText));
  /** A fraction for the probe, in ASCII: "p/q", or "p" for a whole number. */
  const qs = (q) => (q ? `${q[0]}${q[1] === 1n ? '' : '/' + q[1]}` : null);
  const cellOut = (l, c, i) => ({ index: i, address: c.addr, vertices: c.v, cls: c.cls, hand: c.hand, detGram3: qs(c.gram), det: c.det });
  const snapshot = () => {
    const m = calc(),
      a = m.aperture,
      j = m.jet,
      r = m.register,
      o = m.corridor,
      t = m.throat;
    return plain({
      preset: cards.current || null,
      scene: state.scene,
      at: state.at,
      lens: state.lens ? 'klein-breath' : 'omega',
      lang: TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh',
      camera: { ...sc.cam, view: state.cam },
      palette: { ...P },
      regime: regimeOf(m),
      aperture: { k: a.k, moving: a.f > 0, share: a.shape.share, halted: a.halted, exact: a.exact ? { share: qs(a.exact.share), n: String(a.exact.n), exponents: a.exact.exps } : null },
      jet: { level: j.k, moving: j.f > 0, cells: j.stats.cells, species: j.stats.species, S3: j.stats.S3, Cs: j.stats.Cs, C1: j.stats.C1, focus: j.k === 2 ? [qs(T_CELL.gram)] : j.k === 3 ? T_KIDS.map((i) => qs(LEVELS[3][i].gram)) : [] },
      register: { n: r.n, address: r.info.d, alpha: r.info.A, beta: r.info.B, alphaSigns: SPIN[r.info.A].text, betaSigns: SPIN[r.info.B].text, divisor: r.info.divisor, primes: PRIMES6.filter((_, i) => r.info.bits[i]) },
      corridor: { level: o.k, moving: o.f > 0, override: o.override, vertices: o.stats.vertexCount, norms: o.stats.norms.length, primes: o.stats.primes, maxPrime: o.stats.maxP, gaps: o.stats.gaps, gapCount: o.stats.gaps.length, pillars: PRIME_LIST.map((p) => ({ p, state: pillarState(o.f >= 0.5 && o.k < 4 ? o.k + 1 : o.k, p) })) },
      throat: { lambda: t.lam, moving: t.f > 0, r: t.r, areal: t.A, fidelity: t.fid, scale: t.s, cell: cellOut(3, t.cell, t.index), exact: t.exact ? { point: `[${t.exact.pt.join(':')}:0:0]`, r: qs(t.exact.r), areal: qs(t.exact.A), fidelity: qs(t.exact.fid), scale: t.exact.scale ? qs(t.exact.scale) : null } : null, renorm: { det: t.ren.det, adjugate: t.ren.adj, ok: t.ren.ok } },
      layers: layers(),
      clock: clock.t,
      max: clock.max,
      playing: clock.playing,
      t: clock.t,
      blending: !!(state.from && state.blend < 1),
      hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
    });
  };
  /** The note of the present scene at the rail value t, without changing the state: the long and the short form. */
  const noteAt = (t) => {
    const v = clamp(Number(t) || 0, 0, RAILS[state.scene].max),
      nn = noteOf(compute({ ...state, at: { ...state.at, [state.scene]: v } }));
    return { scene: state.scene, t: v, long: { zh: nn.long[0], en: nn.long[1] }, fig: { zh: nn.fig[0], en: nn.fig[1] } };
  };
  const after = (fn) => (...args) => {
    fn(...args);
    paint.now();
    return snapshot();
  };
  /* state() gives the whole snapshot; state.t, state.playing, state.scene … read one live field of it */
  const stateFn = () => snapshot();
  for (const key of Object.keys(snapshot())) Object.defineProperty(stateFn, key, { get: () => snapshot()[key], enumerable: true });
  const PROBE = Object.freeze({
    /* pure mathematics, exact where the page is exact */
    /** detGram3 of three integer 3-vectors, exactly, by cofactors and as written in Lean. */
    detGram3: (a, b, c) => qs(gram3(a, b, c)),
    detGram3Lean: (a, b, c) => qs(leanGram(a, b, c)),
    /** The cells of level l (0 … 4): address, integer corners, symmetry, hand, curvature and det. */
    cells: (l) => LEVELS[clamp(Math.round(Number(l)) || 0, 0, 4)].map((c, i) => cellOut(l, c, i)),
    level: (l) => {
      const S = LEVEL[clamp(Math.round(Number(l)) || 0, 0, 4)];
      return plain({ level: S.l, cells: S.cells, vertices: S.vertexCount, expected: S.expected, primitive: S.primitive, norms: S.norms, primes: S.primes, maxPrime: S.maxP, gaps: S.gaps, contiguous: S.contiguous, S3: S.S3, Cs: S.Cs, C1: S.C1, species: S.species, curvatures: S.grams.map(qs), handT: S.handT, handOther: S.handOther });
    },
    vertices: (l) => LEVEL[clamp(Math.round(Number(l)) || 0, 0, 4)].verts.map((v) => v.slice()),
    T12: () => plain({ index: T_INDEX, vertices: T_CELL.v, detGram3: qs(T_CELL.gram), hand: T_HAND, children: T_KIDS.map((i) => cellOut(3, LEVELS[3][i], i)) }),
    /** The address, spinors and divisor of cell n of level 3, and the gate matrix (4 times x ↦ q_α x q_β), columns. */
    register: (n) => {
      const c = CELLINFO[clamp(Math.round(Number(n)) || 0, 0, 63)];
      return plain({ ...c, alphaDoubled: SPIN[c.A].doubled, betaDoubled: SPIN[c.B].doubled, gate: gateCols(c.A, c.B) });
    },
    cellOf: (alpha, beta) => nOf(clamp(Math.round(Number(alpha)) || 0, 0, 7), clamp(Math.round(Number(beta)) || 0, 0, 7)),
    spinors: () => SPIN.map((s) => ({ index: s.A, signs: s.text, doubled: s.doubled })),
    gateCount: () => ({ distinct: GATES.distinct, orthogonal: GATES.orth, unimodular: GATES.unimodular }),
    fractran: Object.freeze({ program: PROG.map(([p, q]) => `${p}/${q}`), run: (k, n = 27) => String(runF(PROG, Math.max(0, Math.floor(Number(k) || 0)), BigInt(n))), step: (n) => { const s = fstep(PROG, BigInt(n)); return s == null ? null : String(s); }, halts: (n) => fstep(PROG, BigInt(n)) == null, trace: FR.trace.map(String) }),
    keptShare: (k) => qs(SHARE[clamp(Math.round(Number(k)) || 0, 0, 4)]),
    jetInverse: (a0, a1, a2) => jinv([toQ(a0) || ONE, toQ(a1) || ZERO, toQ(a2) || ZERO]).map(qs),
    /** The throat with M = 2: A(r) = (1 + r)²/r exactly for a rational r; the fidelity of [x0:x1] to [1:1]. */
    areal: (r) => {
      const q = toQ(r);
      return q && q[0] > 0n ? qs(areal(q)) : arealF(Number(r));
    },
    fidelity: (x0, x1) => qs(fidelityQ([Number(x0), Number(x1)])),
    kappa: (p, q) => qs(kappaPQ(Number(p), Number(q))),
    spread: (p, q) => qs(spreadPQ(Number(p), Number(q))),
    J: (a, b) => qmul([Number(a), -Number(b), 0, 0], [0, 1, 0, 0]),
    stations: () => THROAT.map((t) => ({ k: t.k, point: `[${t.pt.join(':')}:0:0]`, r: qs(t.r), areal: qs(t.A), fidelity: qs(t.fid), scale: t.scale ? qs(t.scale) : null })),
    renorm: (n) => plain(renorm(LEVELS[3][clamp(Math.round(Number(n)) || 0, 0, 63)])),
    cellChoices: () => ({ ...CELL_CHOICE }),
    residueInjective: () => ({ ...RESIDUE }),
    euclid: () => ({ ...EUCLID }),
    /* the live page */
    state: stateFn,
    snapshot,
    /* deterministic: the card applies and parks on its declared still, with the blend and the camera already done */
    setPreset: after((id) => {
      if (!PRESETS[id]) return;
      cards.pick(id);
      stopBootPlay();
      stopAt = null;
      clock.pause();
      clock.set(PRESETS[id].still);
      if (transition) transition.cancel();
      transition = null;
      aim(0);
    }),
    setLens: after((on) => setLens(on && on !== 'omega' ? 1 : 0)),
    setCam: after((name) => {
      state.cam = CAMI[name] == null ? 'panorama' : name;
      camChips.set(state.cam, true);
      aim(0);
    }),
    setStation: after((k) => steer(state.scene, () => clock.set(stationIn(state.scene, k)))),
    setRail: after((v) => steer(state.scene, () => clock.set(clamp(Number(v) || 0, 0, RAILS[state.scene].max)))),
    setCell: after((n) => steer('register', () => clock.set(clamp(Math.round(Number(n)) || 0, 0, 63)))),
    setThroatCell: after((n) =>
      steer('throat', () => {
        state.throatCell = typeof n === 'string' && CELL_CHOICE[n] != null ? CELL_CHOICE[n] : clamp(Math.round(Number(n)) || 0, 0, 63);
        clock.set(0);
      })
    ),
    setOverride: after((on) => steer('corridor', () => clock.set(on ? 4 : 3))),
    noteAt,
    benchmarks: () => plain(BENCH),
    /** Viewport coordinates of the handle at the rail value v of the present card, for drag targets. */
    handleAt: (v) => {
      const q = sc.p(handleWorld(v)),
        bx = $('cv').getBoundingClientRect();
      return { x: bx.left + q[0], y: bx.top + q[1] };
    },
    /** Viewport coordinates of the centre of cell n of level 3 on the octant of the present card (3 or 5). */
    cellAt: (n) => {
      const c = LEVELS[3][clamp(Math.round(Number(n)) || 0, 0, 63)],
        p = state.scene === 'throat' ? add(LEFT, scale(c.centroid, OS)) : scale(c.centroid, 1),
        q = sc.p(p),
        bx = $('cv').getBoundingClientRect();
      return { x: bx.left + q[0], y: bx.top + q[1] };
    }
  });
  window.__LMAX3_TEST__ = PROBE;
  window.__viz = PROBE;
  window.TRV_THUMB = () => {
    cards.pick(DEFAULT);
    clock.pause();
    clock.set(STILL.aperture);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
