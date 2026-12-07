/* OMEGA//RFOG-CORE · 有理折叠八分弧元几何动力学 · Rational Folded-Octarcon Geometrodynamics (Chapter 39, §39.12)
   World (kit.solid): z up. A unit quaternion (w, x, y, z) is drawn at its spatial part (x, y, z) inside the unit ball, so
   that |w| is given by the distance from the centre; the ring round a point gives the sign of w (cyan w ≥ 0, violet
   w < 0). Five scenes, one per card:
     atlas      the octant E1/8 (three walls, the glass cap split into 4³ = 64 cells) inside the glass carrier, with the
                five axioms as five stations: [q] ≡ [−q], the Hilbert-90 fold Φ(u) = q <span class="ol">q</span>⁻¹, the Gram triangle
                detGram3(1, pHalf, qHalf) = 1/4, the 64 cells of L = 3, the observer on the waist κ* = 1/2;
     inversion  two balls, the sheets w ≥ 0 and w < 0 glued along their outer spheres: u = (2, −1, 3), v = (1, 4, −2) on
                the w < 0 sheet and their inverses u/‖u‖², v/‖v‖² at the same places on the w ≥ 0 sheet, one chord
                d_F² = 17/110 in each; a probe on the x axis at r = 0, 1, 3, 15 and the throat neighbourhood d_F² < 1/8;
     spinor     one ball and four foci 1, a = (1, 2, 0, 0), p = (1, 0, 3, 0), t = (0, 1, 2, −1): at each focus F every
                point q is moved to <span class="ol">F</span>·q, which divides by nothing; κ between any two points stays;
     bell       the Pell staircase: one bar per near-isosceles triple at the height ⟨C⟩_η², the classical plane 4, the
                ceiling 8, and the measurement directions B₀ = (aZ + bX)/c, B₁ = (bZ − aX)/c of the chosen triple;
     predict    three stations: the rational deficit 4/c², the echo train (−1)^p at the purity floor 1/8, and the
                damping surface (1 + r²)⁻².
   The rail is the station, the stop of r, the focus, η or the prediction. Fractions are pairs of big integers [p, q],
   q > 0; a number follows = only when the printed digits are the value, ≈ when they round it. The CHSH traces are
   computed on the full 8 × 8 rational register. Colours come from TRV.palette at every frame: cyan for inner products,
   points inside the waist and coherence; violet for rotors, the throat, the far side of the waist and the ceiling;
   magenta for what escapes and the deficits; amber only for the current quantity and its handle.
   Read-only probe: window.__RFOG_CORE__ (also window.__viz). */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI,
    TAU = 2 * PI;
  const cs = Math.cos,
    sn = Math.sin,
    hypot = Math.hypot,
    abs = Math.abs;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, u) => a + (b - a) * u;
  const add = (a, b) => a.map((x, i) => x + b[i]);
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  const scale = (a, k) => a.map((x) => x * k);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => {
    const n = norm(a);
    return n > 1e-12 ? scale(a, 1 / n) : [0, 0, 1];
  };
  const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const bigText = (_, v) => (typeof v === 'bigint' ? String(v) : v);
  const fmt = (x, d = 4) => (!Number.isFinite(x) ? '∞' : kit.fix(x, d));
  const isWhole = (t) => abs(t - Math.round(t)) < 1e-9;

  /* ---------- exact numbers: fractions [p, q] of big integers, q > 0 ---------- */
  const babs = (n) => (n < 0n ? -n : n);
  const bgcd = (a, b) => {
    a = babs(a);
    b = babs(b);
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const frac = (p, q = 1n) => {
    if (q < 0n) [p, q] = [-p, -q];
    const g = bgcd(p, q);
    return g ? [p / g, q / g] : [0n, 1n];
  };
  const whole = (n) => [BigInt(n), 1n],
    plus = ([a, b], [c, d]) => frac(a * d + c * b, b * d),
    minus = ([a, b], [c, d]) => frac(a * d - c * b, b * d),
    times = ([a, b], [c, d]) => frac(a * c, b * d),
    quo = ([a, b], [c, d]) => frac(a * d, b * c);
  const ZERO = whole(0),
    ONE = whole(1),
    TWO = whole(2),
    EIGHTH = frac(1n, 8n);
  const sq = (q) => times(q, q);
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const sign = (q) => (q[0] > 0n ? 1 : q[0] < 0n ? -1 : 0);
  const same = (a, b) => cmp(a, b) === 0;
  const fval = ([p, q]) => {
    if (p === 0n) return 0;
    const a = babs(p),
      shift = q.toString(2).length - a.toString(2).length + 64,
      m = Number(shift >= 0 ? (a << BigInt(shift)) / q : a / (q << BigInt(-shift))),
      half = Math.trunc(shift / 2);
    return (p < 0n ? -m : m) * 2 ** -half * 2 ** (half - shift);
  };
  const int = (n) => String(n).replace('-', '−');
  const fstr = ([p, q]) => int(p) + (q === 1n ? '' : '/' + q);
  function decimals([p, q], d) {
    const a = babs(p) * 10n ** BigInt(d),
      k = (2n * a + q) / (2n * q),
      s = String(k).padStart(d + 1, '0');
    return { text: (p < 0n && k > 0n ? '−' : '') + s.slice(0, s.length - d) + (d ? '.' + s.slice(s.length - d) : ''), exact: a === k * q };
  }
  /* The relation before a printed number: = before digits that are the value itself, ≈ before digits that round it. */
  function rel(q, x, d = 4) {
    if (q && !(abs(fval(q) - x) <= 1e-9 * Math.max(1, abs(x)))) q = null;
    const { text, exact } = q ? decimals(q, d) : { text: fmt(x, d), exact: false };
    return exact ? `= ${text}` : `≈ ${text}`;
  }
  const approx = (x, d = 4) => rel(null, x, d);
  const relQ = (q, d = 4) => rel(q, fval(q), d);
  const qv = (a) => `(${a.map(int).join(', ')})`;
  const fv = (a) => `(${a.map(fstr).join(', ')})`;

  /* ---------- integer quaternions ---------- */
  const qmul = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
  const qconj = (a) => [a[0], -a[1], -a[2], -a[3]];
  const qn2 = (a) => a.reduce((s, x) => s + x * x, 0n);
  const qdot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0n);
  const kappaQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const Q = (...xs) => xs.map(BigInt);
  /* float quaternions, for drawing */
  const fmul = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
  const funit = (a) => {
    const n = Math.sqrt(a.reduce((s, x) => s + x * x, 0));
    return a.map((x) => x / n);
  };
  const toF = (a) => a.map(Number);
  /** Spherical interpolation of unit quaternions (the shorter way round). */
  const slerp = (a, b, t) => {
    let d = a.reduce((s, x, i) => s + x * b[i], 0);
    const bb = d < 0 ? b.map((x) => -x) : b;
    d = abs(d);
    if (d > 0.99995) return funit(a.map((x, i) => lerp(x, bb[i], t)));
    const om = Math.acos(clamp(d, -1, 1)),
      s0 = sn((1 - t) * om) / sn(om),
      s1 = sn(t * om) / sn(om);
    return a.map((x, i) => x * s0 + bb[i] * s1);
  };
  /** The point of the stage for a unit quaternion: its spatial part, and whether w < 0. */
  const ballOf = (u) => ({ p: [u[1], u[2], u[3]], beyond: u[0] < -1e-12, onEdge: abs(u[0]) <= 1e-12 });

  /* ---------- scene 1: the five axioms ---------- */
  const ONE_Q = Q(1, 0, 0, 0),
    P_HALF = Q(1, 1, 0, 0),
    Q_HALF = Q(1, 0, 1, 0);
  /** detGram3(a, b, c) = 1 + 2·bargmann3 − κ(a, b) − κ(b, c) − κ(c, a), exactly. */
  const detGram3 = (a, b, c) => {
    const bg = frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
    return minus(minus(minus(plus(ONE, times(TWO, bg)), kappaQ(a, b)), kappaQ(b, c)), kappaQ(c, a));
  };
  const GRAM = detGram3(ONE_Q, P_HALF, Q_HALF);
  /** Jet2 = ℚ[η]/(η³): the inverse of ⟨a0, a1, a2⟩ with a0 ≠ 0, and the product, both truncated after η². */
  const jetMul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  const jetInv = (a) => {
    const i0 = quo(ONE, a[0]),
      i1 = quo(minus(ZERO, times(a[1], i0)), a[0]),
      i2 = quo(minus(ZERO, plus(times(a[1], i1), times(a[2], i0))), a[0]);
    return [i0, i1, i2];
  };
  const JET = { one: jetInv([TWO, TWO, ONE]), cube: jetMul(jetMul([ZERO, ONE, ZERO], [ZERO, ONE, ZERO]), [ZERO, ONE, ZERO]) };
  /* the Hilbert-90 fold of u = (1, 1, 0): q = 1 + i + j, Φ = q²/‖q‖² */
  const FOLD_Q = Q(1, 1, 1, 0);
  const FOLD = (() => {
    const q2 = qmul(FOLD_Q, FOLD_Q),
      n = qn2(FOLD_Q),
      phi = q2.map((x) => frac(x, n)),
      viaConj = qmul(FOLD_Q, qconj(FOLD_Q)).map((x) => frac(x, n));
    const closed = (() => {
      const E = whole(2),
        D = plus(ONE, E);
      return [quo(minus(ONE, E), D), quo(TWO, D), quo(TWO, D), ZERO];
    })();
    return { q: FOLD_Q, phi, unit: same(phi.reduce((s, x) => plus(s, sq(x)), ZERO), ONE), matches: phi.every((x, i) => same(x, closed[i])), qqbar: viaConj };
  })();
  /* [q] ≡ [−q]: one ray, two spinors; κ(q, −q) = 1 */
  const SPIN_Q = Q(1, 1, 1, 1);
  const SPIN = { q: SPIN_Q, kappa: kappaQ(SPIN_Q, SPIN_Q.map((x) => -x)), kappaOne: kappaQ(ONE_Q, SPIN_Q) };
  /* the waist observer pHalf: κ(1, pHalf) = 1/2 */
  const WAIST = kappaQ(ONE_Q, P_HALF);
  /* the 64 cells of L = 3: midpoint splits of the octant triangle, every cell with det > 0 */
  const CELLS = (() => {
    const split = ([a, b, c]) => {
      const m = (x, y) => x.map((v, i) => v + y[i]);
      const ab = m(a, b),
        bc = m(b, c),
        ca = m(c, a);
      return [
        [ab, bc, ca],
        [a, ab, ca],
        [b, bc, ab],
        [c, ca, bc]
      ];
    };
    let cells = [
      [
        [1n, 0n, 0n],
        [0n, 1n, 0n],
        [0n, 0n, 1n]
      ]
    ];
    for (let l = 0; l < 3; l++) cells = cells.flatMap(split);
    const det3 = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
    return { cells, positive: cells.filter((c) => det3(...c) > 0n).length };
  })();
  const ATLAS = [
    { key: 'carrier', name: ['I 无外载体 [q] ≡ [−q]', 'I Exteriorless carrier [q] ≡ [−q]'], inv: () => `κ(q, −q) = ${fstr(SPIN.kappa)}`, short: () => `κ(q, −q) = ${fstr(SPIN.kappa)}` },
    { key: 'fold', name: ['II 希尔伯特 90 折叠', 'II Hilbert-90 fold'], inv: () => `Φ(1, 1, 0) = ${fv(FOLD.phi)}`, short: () => `<span class="nm">‖</span>Φ<span class="nm">‖</span>² = 1` },
    { key: 'gram', name: ['III 外凸格拉姆正性', 'III Outward Gram positivity'], inv: () => `detGram3(1, pHalf, qHalf) = ${fstr(GRAM)}`, short: () => `detGram3 = ${fstr(GRAM)}` },
    { key: 'jet', name: ['IV 三阶幂零射流与 L = 3 停机', 'IV Nilpotent jet and the L = 3 halt'], inv: () => `η³ = ${fv(JET.cube)} · 4³ = ${CELLS.cells.length} · ε = 1/8`, short: () => `4³ = ${CELLS.cells.length} · η³ = 0` },
    { key: 'waist', name: ['V 定带宽观察者与腰 κ* = 1/2', 'V Constant-bandwidth observer, waist κ* = 1/2'], inv: () => `κ(1, pHalf) = ${fstr(WAIST)} · kappaJetAt(1) = ${fv(JET.one)}`, short: () => `κ* = ${fstr(WAIST)}` }
  ];

  /* ---------- scene 2: reciprocal inversion and the throat ---------- */
  const n2v = (u) => u.reduce((s, x) => plus(s, sq(x)), ZERO);
  function phiQ(u) {
    const E = n2v(u),
      D = plus(ONE, E);
    return [quo(minus(ONE, E), D), ...u.map((c) => quo(times(TWO, c), D))];
  }
  const dF2Q = (u, v) => quo(n2v(u.map((x, i) => minus(x, v[i]))), times(plus(ONE, n2v(u)), plus(ONE, n2v(v))));
  const chordQ = (a, b) => quo(minus(ONE, a.reduce((s, x, i) => plus(s, times(x, b[i])), ZERO)), TWO);
  const invQ = (u) => {
    const E = n2v(u);
    return u.map((x) => quo(x, E));
  };
  const U_INV = [whole(2), whole(-1), whole(3)],
    V_INV = [whole(1), whole(4), whole(-2)];
  const INV = (() => {
    const iu = invQ(U_INV),
      iv = invQ(V_INV),
      pu = phiQ(U_INV),
      pv = phiQ(V_INV),
      piu = phiQ(iu),
      piv = phiQ(iv);
    const d = dF2Q(U_INV, V_INV),
      di = dF2Q(iu, iv);
    return { iu, iv, pu, pv, piu, piv, d, di, chord: chordQ(pu, pv), chordI: chordQ(piu, piv), flipW: same(piu[0], minus(ZERO, pu[0])) && same(piv[0], minus(ZERO, pv[0])), keepX: [1, 2, 3].every((i) => same(piu[i], pu[i]) && same(piv[i], pv[i])) };
  })();
  const PROBE_R = [0, 1, 3, 15];
  const T_INF = [whole(-1), ZERO, ZERO, ZERO];
  const probeAt = (k) => {
    const r = whole(PROBE_R[k]),
      u = [r, ZERO, ZERO],
      phi = phiQ(u);
    const toThroat = chordQ(phi, T_INF),
      toOrigin = dF2Q(u, [ZERO, ZERO, ZERO]);
    const bin = phi.map((x) => {
      const a = babs(x[0]),
        b = (8n * a) / x[1];
      return Number(b > 7n ? 7n : b);
    });
    return { r, phi, toThroat, toOrigin, inThroat: cmp(toThroat, EIGHTH) < 0, closed: same(toThroat, frac(1n, 1n + BigInt(PROBE_R[k]) ** 2n)), bin, lastW: bin[0] === 7 };
  };
  const probeR = (t) => {
    const k = Math.min(Math.floor(t + 1e-9), 2),
      f = clamp(t - k, 0, 1);
    return k === 0 ? f : PROBE_R[k] * (PROBE_R[k + 1] / PROBE_R[k]) ** f;
  };

  /* ---------- scene 3: the foveal connection ---------- */
  const A_FOC = Q(1, 2, 0, 0),
    P_EV = Q(1, 0, 3, 0),
    T_THROAT = Q(0, 1, 2, -1);
  const FOCI = [ONE_Q, A_FOC, P_EV, T_THROAT];
  const FOCUS_NAME = ['1', 'a', 'p', 't'];
  const PTS = [
    { key: 'a', q: A_FOC },
    { key: 'p', q: P_EV },
    { key: 't', q: T_THROAT }
  ];
  const PAIRS = [
    ['p', 't'],
    ['a', 'p'],
    ['a', 't']
  ];
  const focusAt = (k) => {
    const F = FOCI[k],
      Fb = qconj(F);
    const pts = Object.fromEntries(PTS.map(({ key, q }) => [key, { q: qmul(Fb, q), n2: qn2(qmul(Fb, q)), normOk: qn2(qmul(Fb, q)) === qn2(F) * qn2(q) }]));
    const kap = Object.fromEntries(PAIRS.map(([x, y]) => [`${x}${y}`, kappaQ(pts[x].q, pts[y].q)]));
    const kap0 = Object.fromEntries(PAIRS.map(([x, y]) => [`${x}${y}`, kappaQ(PTS.find((s) => s.key === x).q, PTS.find((s) => s.key === y).q)]));
    const kept = PAIRS.every(([x, y]) => same(kap[`${x}${y}`], kap0[`${x}${y}`]));
    // the Thomas-Wigner term of the chart formula: −x_F × x_p
    const xf = F.slice(1),
      xp = P_EV.slice(1),
      tw = [-(xf[1] * xp[2] - xf[2] * xp[1]), -(xf[2] * xp[0] - xf[0] * xp[2]), -(xf[0] * xp[1] - xf[1] * xp[0])];
    return { k, F, Fb, pts, kap, kept, tw, self: qmul(Fb, F), selfCentred: qmul(Fb, F).slice(1).every((x) => x === 0n) };
  };
  const FOCUS = FOCI.map((_, k) => focusAt(k));
  /** The frame of the stage between two foci: the unit quaternion <span class="ol">F</span>/‖F‖, spherically interpolated. */
  const frameOf = (k) => funit(toF(qconj(FOCI[k])));
  const frameAt = (t) => {
    const k = Math.min(Math.floor(t + 1e-9), 2),
      f = clamp(t - k, 0, 1);
    return f < 1e-9 ? frameOf(k) : slerp(frameOf(k), frameOf(k + 1), f);
  };

  /* ---------- scene 4: the rational CHSH value on the 8 × 8 register ---------- */
  const PELL = (() => {
    const out = [];
    let a = 3n,
      c = 5n;
    for (let k = 0; k < 6; k++) {
      out.push({ a, b: a + 1n, c });
      [a, c] = [3n * a + 2n * c + 1n, 4n * a + 3n * c + 2n];
    }
    return out;
  })();
  const ETAS = [ZERO, frac(1n, 3n), frac(4n, 7n), ONE];
  /* 8 × 8 matrices of fractions; the basis |b₁b₂b₃⟩ has index 4b₁ + 2b₂ + b₃ */
  const mzero = () => range(8).map(() => range(8).map(() => ZERO));
  const meye = () => range(8).map((i) => range(8).map((j) => (i === j ? ONE : ZERO)));
  const mmul = (A, B) => range(8).map((i) => range(8).map((j) => range(8).reduce((s, k) => (A[i][k][0] && B[k][j][0] ? plus(s, times(A[i][k], B[k][j])) : s), ZERO)));
  const madd = (A, B, s = 1) => A.map((row, i) => row.map((x, j) => (s > 0 ? plus(x, B[i][j]) : minus(x, B[i][j]))));
  const mscale = (A, q) => A.map((row) => row.map((x) => times(x, q)));
  const meq = (A, B) => A.every((row, i) => row.every((x, j) => same(x, B[i][j])));
  const mtr = (A) => range(8).reduce((s, i) => plus(s, A[i][i]), ZERO);
  /** The Pauli Z or X on cut j (1, 2 or 3) of the register. */
  const pauli = (kind, j) => {
    const M = mzero(),
      bit = 3 - j;
    for (let i = 0; i < 8; i++) {
      const b = (i >> bit) & 1;
      if (kind === 'Z') M[i][i] = whole(b ? -1 : 1);
      else M[i ^ (1 << bit)][i] = ONE;
    }
    return M;
  };
  const Z1 = pauli('Z', 1),
    X1 = pauli('X', 1),
    Z2 = pauli('Z', 2),
    X2 = pauli('X', 2);
  const rhoBell = (eta) => {
    const M = mzero(),
      h = frac(1n, 2n),
      off = times(minus(ONE, eta), h);
    M[0][0] = h;
    M[6][6] = h;
    M[0][6] = off;
    M[6][0] = off;
    return M;
  };
  const chshCache = new Map();
  /** For the triple k: B₀, B₁, the operator C and its checks; for η: ⟨C⟩ = Tr(ρC), its square and the purity of ρ. */
  function chshOp(k) {
    if (chshCache.has(k)) return chshCache.get(k);
    const { a, b, c } = PELL[k],
      A = frac(a, c),
      B = frac(b, c);
    const B0 = madd(mscale(Z2, A), mscale(X2, B)),
      B1 = madd(mscale(Z2, B), mscale(X2, A), -1);
    const C = madd(madd(mmul(Z1, B0), mmul(Z1, B1)), madd(mmul(X1, B0), mmul(X1, B1), -1));
    const I8 = meye(),
      comm = (X, Y) => madd(mmul(X, Y), mmul(Y, X), -1);
    const landau = meq(mmul(C, C), madd(mscale(I8, whole(4)), mmul(comm(Z1, X1), comm(B0, B1)), -1));
    const involutive = meq(mmul(B0, B0), I8) && meq(mmul(B1, B1), I8);
    const commuting = [Z1, X1].every((Aα) => [B0, B1].every((Bβ) => meq(mmul(Aα, Bβ), mmul(Bβ, Aα))));
    const out = { a, b, c, B0, B1, C, landau, involutive, commuting };
    chshCache.set(k, out);
    return out;
  }
  const bellCache = new Map();
  const bellAt = (k, e) => {
    const key = `${k}.${e}`;
    if (!bellCache.has(key)) bellCache.set(key, bellRow(k, e));
    return bellCache.get(key);
  };
  const bellRow = (k, e) => {
    const op = chshOp(k),
      rho = rhoBell(ETAS[e]);
    const val = mtr(mmul(rho, op.C)),
      closed = times(frac(op.a + op.b, op.c), minus(TWO, ETAS[e]));
    const sq0 = sq(times(frac(op.a + op.b, op.c), TWO)),
      deficit = frac(4n * (op.a - op.b) ** 2n, op.c * op.c);
    const etaC = minus(TWO, frac(2n * op.c, op.a + op.b));
    const purity = mtr(mmul(rho, rho));
    return { k, e, eta: ETAS[e], a: op.a, b: op.b, c: op.c, val, sqv: sq(val), closed, agree: same(val, closed), sq0, deficit, ceilingOk: same(plus(sq0, deficit), whole(8)), etaC, classical: cmp(abs2(val), TWO) > 0 ? 'quantum' : same(abs2(val), TWO) ? 'edge' : 'classical', purity, landau: op.landau, involutive: op.involutive, commuting: op.commuting };
  };
  const abs2 = (q) => [babs(q[0]), q[1]];
  /* the classical bound by enumeration: the 16 deterministic assignments a₀, a₁, b₀, b₁ ∈ {±1} */
  const CLASSICAL = (() => {
    let best = 0;
    for (let m = 0; m < 16; m++) {
      const s = range(4).map((i) => ((m >> i) & 1 ? 1 : -1));
      best = Math.max(best, abs(s[0] * (s[2] + s[3]) + s[1] * (s[2] - s[3])));
    }
    return best;
  })();
  /* Pell and companion Pell numbers: c = P(2k + 3), a + b = Q(2k + 3), coprime */
  const PELLPQ = (() => {
    const P = [0n, 1n],
      Qn = [1n, 1n];
    for (let n = 2; n < 14; n++) {
      P.push(2n * P[n - 1] + P[n - 2]);
      Qn.push(2n * Qn[n - 1] + Qn[n - 2]);
    }
    return PELL.map((t, k) => {
      const n = 2 * k + 3;
      return { n, P: P[n], Q: Qn[n], match: P[n] === t.c && Qn[n] === t.a + t.b, coprime: bgcd(P[n], Qn[n]) === 1n };
    });
  })();
  const S_UNI = ETAS.map((eta) => {
    const P = plus(frac(1n, 8n), times(frac(7n, 8n), sq(minus(ONE, eta))));
    return { eta, P, S: minus(ONE, P) };
  });
  /** Prediction II: the purity floor of the uniform state at η = 1, the one source of every P_min surface. */
  const P_UNI_FLOOR = fstr(S_UNI[3].P);

  /* ---------- scene 5: three predictions ---------- */
  const DAMP = [1, 3, 15].map((r) => ({ r, f: frac(1n, (1n + BigInt(r) ** 2n) ** 2n) }));
  const ECHO = range(6).map((p) => ({ p: p + 1, sign: (p + 1) % 2 ? -1 : 1 }));

  /* ---------- state, rails and cards ---------- */
  const RAILS = { atlas: { max: 4, rate: 0.9 }, inversion: { max: 3, rate: 0.7 }, spinor: { max: 3, rate: 0.6 }, bell: { max: 3, rate: 0.7 }, predict: { max: 2, rate: 0.7 } };
  const STILL = { atlas: 4, inversion: 3, spinor: 1, bell: 2, predict: 2 };
  const FRESH = () => ({ ts: { ...STILL }, pell: 0 });
  const state = { scene: 'atlas', ...FRESH(), layers: { carrier: true, octant: true, kappa: true }, lens: 0, cam: 'panorama' };
  const PRESETS = {
    'five-zero-irrational-axioms-atlas': { scene: 'atlas', still: 4 },
    'reciprocal-inversion-and-throat-isometry': { scene: 'inversion', still: 3 },
    'division-free-foveal-spinor-connection': { scene: 'spinor', still: 1 },
    'rational-pell-bell-tsirelson-staircase': { scene: 'bell', still: 2 },
    'octarcon64-predictions-and-falsifiability': { scene: 'predict', still: 2 }
  };
  const DEFAULT = 'five-zero-irrational-axioms-atlas',
    COVER = 'division-free-foveal-spinor-connection';
  const split2 = (t) => {
    const k = Math.floor(t + 1e-9);
    return { k, f: t - k < 1e-9 ? 0 : t - k };
  };
  function compute(s) {
    const t = s.ts[s.scene],
      exact = isWhole(t),
      k = Math.round(t);
    switch (s.scene) {
      case 'atlas':
        return { t, k, exact, st: ATLAS[k] };
      case 'inversion': {
        const r = probeR(t),
          ph = [(1 - r * r) / (1 + r * r), (2 * r) / (1 + r * r), 0, 0];
        return { t, k, exact, r, ph, row: exact ? probeAt(k) : null };
      }
      case 'spinor':
        return { t, k, exact, frame: frameAt(t), row: exact ? FOCUS[k] : null };
      case 'bell':
        return { t, k, exact, row: exact ? bellAt(s.pell, k) : null, etaF: etaAt(t), rows: PELL.slice(0, 4).map((_, j) => (exact ? bellAt(j, k) : null)) };
      default:
        return { t, k, exact };
    }
  }
  const etaAt = (t) => {
    const k = Math.min(Math.floor(t + 1e-9), 2),
      f = clamp(t - k, 0, 1);
    return lerp(fval(ETAS[k]), fval(ETAS[k + 1]), f);
  };
  const chshF = (j, eta) => {
    const { a, b, c } = PELL[j];
    return (Number(a + b) / Number(c)) * (2 - eta);
  };
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    atlas: { panorama: [-2.6, 0.5], side: [-2.95, 0.14], above: [-2.6, 1.25] },
    inversion: { panorama: [-0.5, 0.32], side: [-0.5, 0.06], above: [-0.5, 1.2] },
    spinor: { panorama: [-0.62, 0.4], side: [-0.62, 0.08], above: [-0.62, 1.25] },
    bell: { panorama: [-0.42, 0.24], side: [-0.05, 0.08], above: [-0.42, 1.05] },
    predict: { panorama: [-0.45, 0.3], side: [-0.45, 0.08], above: [-0.45, 1.1] }
  };
  const camFor = (scene, name) => [...(CAMS[scene][name] || CAMS[scene].panorama), 1];
  const START = camFor('atlas', 'panorama');
  const opts = { canvas: $('cv'), yaw: START[0], pitch: START[1], radius: 0.3, wheel: false, onChange: () => paint() };
  const sc = kit.solid(stage, opts);
  if (TRV.still) stage.classList.add('still');
  const basis = (yaw, pitch) => {
    const cy = cs(yaw),
      sy = sn(yaw),
      cp = cs(pitch),
      sp = sn(pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  };
  let cam = basis(START[0], START[1]);
  const tube = (key, pts, color, width, alpha = 1, glow = 0.35) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, width, glow, occlude: false, pick: false, alpha });
  const surf = (key, f, s, alpha = 1) => alpha > 0.01 && sc.surface(alpha < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: alpha < 0.99 ? alpha : 1, occlude: alpha >= 0.99 });
  const boxMesh = (lo, hi) => {
    const v = [];
    for (const z of [lo[2], hi[2]]) for (const [x, y] of [[lo[0], lo[1]], [hi[0], lo[1]], [hi[0], hi[1]], [lo[0], hi[1]]]) v.push([x, y, z]);
    return {
      vertices: v,
      faces: [
        [3, 2, 1, 0],
        [4, 5, 6, 7],
        [0, 1, 5, 4],
        [1, 2, 6, 5],
        [2, 3, 7, 6],
        [3, 0, 4, 7]
      ]
    };
  };
  const box = (key, lo, hi, color, alpha = 1, edges) => sc.poly(alpha < 0.99 ? key + '~' : key, boxMesh(lo, hi), { color, alpha, edges: edges || P.ink, pick: false, occlude: alpha >= 0.99 });
  const weight = () => (state.lens ? { exact: 0.72, model: 1 } : { exact: 1, model: 0.72 });
  /** A point with the ring of the sign of its w (cyan: w ≥ 0, violet: w < 0). */
  function mark(key, p, beyond, r = 5, color) {
    sc.bead(p, { color: color || (beyond ? P.violet : P.cyan), r, key });
    sc.ring(p, { color: beyond ? P.violet : P.cyan, r: r + 4, normal: cam.D, key: key + 'Ring' });
  }
  const arcPts = (r, a0, a1, plane, n = 32) => sample(n, (s) => {
    const a = lerp(a0, a1, s);
    return plane(r * cs(a), r * sn(a));
  });

  /* the octant and the carrier (scene 1) */
  const wallPt = (i, a, b, off = 0) => (i === 0 ? [a, b, off] : i === 1 ? [a, off, b] : [off, a, b]);
  const CAP_CELLS = (() => {
    const vertices = [],
      faces = [];
    for (const c of CELLS.cells) {
      const o = vertices.length;
      c.forEach((v) => vertices.push(scale(unit(v.map(Number)), 1.004)));
      faces.push([o, o + 1, o + 2]);
    }
    return { vertices, faces };
  })();
  function drawCarrier(alpha = 0.07) {
    if (!state.layers.carrier) return;
    sc.glass('carrier', [0, 0, 0], 1, { color: P.cyan, alpha, rim: 0.45 });
  }
  function drawOctant(hi) {
    if (!state.layers.octant) return;
    for (let i = 0; i < 3; i++) {
      surf(`wall${i}`, (u, v) => wallPt(i, u * cs((v * PI) / 2), u * sn((v * PI) / 2)), { u: [0, 1], v: [0, 1], nu: 16, nv: 16, colors: [P.lineHot, P.cyan], value: (u) => u, range: [-0.3, 2.2], grid: false });
      tube(`rim${i}`, sample(32, (s) => wallPt(i, cs((s * PI) / 2), sn((s * PI) / 2))), P.cyan, 2, 0.95, 0.5);
    }
    sc.poly(hi ? 'cells~hi' : 'cells~', CAP_CELLS, { color: P.cyan, alpha: hi ? 0.34 : 0.12, edges: P.cyan, pick: false, occlude: false });
  }

  /* the twin balls (scene 2) */
  const C2 = (() => {
    const b = basis(CAMS.inversion.panorama[0], CAMS.inversion.panorama[1]);
    return scale(b.R, 2.55);
  })();
  const inB = (p, beyond) => (beyond ? add(C2, p) : p);

  /* the focus dial (scene 3) */
  const DIAL = (() => {
    const b = basis(CAMS.spinor.panorama[0], CAMS.spinor.panorama[1]);
    return range(4).map((k) => add(scale(b.U, -1.32), scale(b.R, -0.75 + 0.5 * k)));
  })();
  const dialAt = (t) => {
    const k = Math.min(Math.floor(t + 1e-9), 2),
      f = clamp(t - k, 0, 1);
    return add(scale(DIAL[k], 1 - f), scale(DIAL[k + 1], f));
  };

  /* the staircase (scene 4, and small in scene 5) */
  const BAR_S = 0.2,
    BAR_W = 0.17,
    BAR_GAP = 0.52;
  const barX = (j, o = [0, 0, 0]) => add(o, [j * BAR_GAP, 0, 0]);
  const DISC_C = [2.65, 0, 0.95],
    DISC_R = 0.72;
  const discPt = (X, Zc) => add(DISC_C, [X * DISC_R, 0, Zc * DISC_R]);
  function drawStair(o, eta, sel, small) {
    const s = small ? 0.62 : 1,
      W = BAR_W * s,
      g = BAR_GAP * s;
    const bx = (j) => add(o, [j * g, 0, 0]);
    box(small ? 'floorS' : 'floor', add(o, [-0.34 * s, -0.32 * s, -0.07]), add(o, [3 * g + 0.34 * s, 0.32 * s, 0]), P.lineHot, 1, P.ink);
    const ceil = 8 * BAR_S * s,
      cl = 4 * BAR_S * s;
    const plane = (z) => [add(o, [-0.34 * s, -0.32 * s, z]), add(o, [3 * g + 0.34 * s, -0.32 * s, z]), add(o, [3 * g + 0.34 * s, 0.32 * s, z]), add(o, [-0.34 * s, 0.32 * s, z])];
    if (state.layers.carrier) {
      sc.fan(plane(ceil), { fill: P.violet, alpha: 0.16, color: P.violet, width: 1.4 });
      sc.fan(plane(cl), { fill: P.ink, alpha: 0.07, color: P.ink, width: 1, dash: [5, 4] });
    }
    for (let j = 0; j < 4; j++) {
      const h = chshF(j, eta) ** 2 * BAR_S * s,
        c = bx(j);
      box(`bar${small ? 'S' : ''}${j}`, add(c, [-W, -W, 0]), add(c, [W, W, h]), j === sel ? P.cyan : P.lineHot, 1, j === sel ? P.amber : P.ink);
      if (eta < 1e-9 && state.layers.kappa) {
        const gap = ceil - h;
        if (gap > 0.004) box(`gap${small ? 'S' : ''}${j}`, add(c, [-W * 0.6, -W * 0.6, h]), add(c, [W * 0.6, W * 0.6, ceil]), P.magenta, 0.85, P.magenta);
      }
    }
    return { ceil, cl, top: (j) => add(bx(j), [0, 0, chshF(j, eta) ** 2 * BAR_S * s]) };
  }
  function drawDisc(j) {
    const { a, b, c } = PELL[j],
      A = Number(a) / Number(c),
      B = Number(b) / Number(c);
    tube('disc', sample(64, (s) => discPt(cs(TAU * s), sn(TAU * s))), P.ink, 1.2, 0.6, 0.2);
    sc.fan(sample(48, (s) => discPt(cs(TAU * s), sn(TAU * s))), { fill: P.stage, alpha: 0.4 });
    // A₀ = Z (up), A₁ = X (right): cyan; B₀ = (aZ + bX)/c, B₁ = (bZ − aX)/c: violet; the 45° optimum dashed
    sc.arrow(DISC_C, discPt(0, 1), { color: P.cyan, width: 2.2, headSize: 9 });
    sc.arrow(DISC_C, discPt(1, 0), { color: P.cyan, width: 2.2, headSize: 9 });
    sc.arrow(DISC_C, discPt(B, A), { color: P.violet, width: 2.6, headSize: 10 });
    sc.arrow(DISC_C, discPt(-A, B), { color: P.violet, width: 2.6, headSize: 10 });
    for (const [x, z] of [
      [Math.SQRT1_2, Math.SQRT1_2],
      [-Math.SQRT1_2, Math.SQRT1_2]
    ])
      sc.line([DISC_C, discPt(x, z)], { color: P.ink, width: 1, alpha: 0.55, dash: [4, 4] });
  }

  /* the three predictions (scene 5) */
  const P1_O = [-2.35, 0, 0],
    P2_C = [0, 0, 0],
    P3_C = [2.15, 0, 0];
  const DAMP_R = 0.42,
    DAMP_H = 1.25;
  const dampPt = (r, a) => add(P3_C, [r * DAMP_R * cs(a), r * DAMP_R * sn(a), DAMP_H / (1 + r * r) ** 2]);
  const echoY = (p) => 0.18 + 0.27 * p;
  const ANCHORS5 = () => [add(P1_O, [3 * BAR_GAP * 0.62, 0, 8 * BAR_S * 0.62]), add(P2_C, [0, 0, echoY(6)]), dampPt(0, 0)];

  /* ---------- framing ---------- */
  const title = { key: '', top: 0 };
  let dragging = null;
  function extentPts() {
    const s = state.scene,
      ball = (c = [0, 0, 0], r = 1) => [-1, 1].flatMap((sx) => [add(c, [sx * r, 0, 0]), add(c, [0, sx * r, 0]), add(c, [0, 0, sx * r])]).concat(sample(16, (u) => add(c, [r * cs(TAU * u) * 0.71, r * sn(TAU * u) * 0.71, r * 0.71])), sample(16, (u) => add(c, [r * cs(TAU * u) * 0.71, r * sn(TAU * u) * 0.71, -r * 0.71])));
    if (s === 'atlas') return state.layers.carrier ? ball() : [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [0.6, 0.6, 0.6]];
    if (s === 'inversion') return [...ball(), ...ball(C2)];
    if (s === 'spinor') return [...ball(), ...DIAL.map((p) => add(p, [0, 0, -0.05]))];
    if (s === 'bell') return [[-0.4, -0.35, -0.08], [3 * BAR_GAP + 0.4, 0.35, -0.08], [-0.4, 0, 8 * BAR_S + 0.1], [3 * BAR_GAP + 0.4, 0, 8 * BAR_S + 0.1], discPt(-1.05, 1.05), discPt(1.05, -1.05), discPt(1.05, 1.05)];
    return [add(P1_O, [-0.25, -0.2, -0.07]), add(P1_O, [3 * BAR_GAP * 0.62 + 0.25, 0.2, 8 * BAR_S * 0.62 + 0.1]), [0, 0, echoY(6) + 0.2], [0, 0, 0], dampPt(3, 0), dampPt(3, PI), dampPt(3, PI / 2), dampPt(3, -PI / 2), dampPt(0, 0)];
  }
  function fit() {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H || dragging != null) return;
    const bx = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend'),
      tr = $('hudTr');
    const key = [state.scene, state.lens, state.layers.carrier, state.layers.octant, state.layers.kappa, state.pell, document.documentElement.dataset.lang, W, H, TRV.still].join();
    if (key !== title.key || TRV.still) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - bx.top + 8);
    if (shown(tr)) title.top = Math.max(title.top, tr.getBoundingClientRect().bottom - bx.top + 6);
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, bx.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    let x0 = Infinity,
      x1 = -Infinity,
      y0 = Infinity,
      y1 = -Infinity;
    for (const p of extentPts()) {
      const x = dot(p, cam.R),
        y = dot(p, cam.U);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    const gx = (x1 - x0) * 0.06,
      gy = (y1 - y0) * 0.06;
    x0 -= gx;
    x1 += gx;
    y0 -= gy;
    y1 += gy;
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- words ---------- */
  const SCENE_NAME = {
    atlas: [
      ['五条公理的精确不变量', 'Exact invariants of five axioms'],
      ['RFOG 五公理图集', 'RFOG five-axiom atlas']
    ],
    inversion: [
      ['反演只翻转 w', 'Inversion flips only w'],
      ['宏观与微观的喉等距', 'Macro-micro throat isometry']
    ],
    spinor: [
      ['<span class="ol">F</span>·q：不做除法的平移', '<span class="ol">F</span>·q: a shift with no division'],
      ['中央凹旋量联络', 'Foveal spinor connection']
    ],
    bell: [
      ['8 × 8 寄存器上的 Tr(ρC)', 'Tr(ρC) on the 8 × 8 register'],
      ['有理贝尔—齐雷尔松阶梯', 'Rational Bell-Tsirelson ladder']
    ],
    predict: [
      ['三条预言的可测量', 'Measurables of three predictions'],
      ['Octarcon-64 的可证伪预言', 'Falsifiable Octarcon-64 predictions']
    ]
  };
  const PRED = [
    { name: ['预言 I · 有理赤字', 'Prediction I · rational deficit'], inv: () => `8 − ⟨C⟩<sub>max</sub>² = 4/c<sub>max</sub>² = ${fstr(bellAt(state.pell, 0).deficit)}` },
    { name: ['预言 II · 喉回声的手性翻转', 'Prediction II · chiral throat echo'], inv: () => `${L('提升符号', 'lift sign')} ε<sub>p</sub> = (−1)<sup>p</sup>; P<sub>min</sub> = ${P_UNI_FLOOR}` },
    { name: ['预言 III · 超视界阻尼', 'Prediction III · super-horizon damping'], inv: () => `(1 + r²)<sup>−2</sup>: ${DAMP.map((d) => fstr(d.f)).join(', ')}` }
  ];
  const tripleText = (j) => `(${PELL[j].a}, ${PELL[j].b}, ${PELL[j].c})`;
  function bigline(m) {
    const s = state.scene;
    const key = {
      atlas: () => (m.exact ? `${['I', 'II', 'III', 'IV', 'V'][m.k]} · ${m.st.short()}` : `${L('站', 'station')} ${approx(m.t + 1, 2)}`),
      inversion: () => (m.row ? `r = ${fstr(m.row.r)} · d<sub>F</sub>²(u, t<sub>∞</sub>) = ${fstr(m.row.toThroat)}` : `r ${approx(m.r, 2)}`),
      spinor: () => (m.row ? `F = ${FOCUS_NAME[m.k]} · κ(p, t) = ${fstr(m.row.kap.pt)}` : `${L('在两个注视点之间', 'between two foci')} · κ(p, t) = 3/5`),
      bell: () => (m.row ? `${tripleText(state.pell)} · η = ${fstr(m.row.eta)} · ⟨C⟩ = ${fstr(m.row.val)}` : `η ${approx(m.etaF, 3)}`),
      predict: () => (m.exact ? `${L(...PRED[m.k].name)}` : `${L('站', 'station')} ${approx(m.t + 1, 2)}`)
    }[s]();
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${key}</span>`;
  }
  function subline(m) {
    const lens = state.lens;
    switch (state.scene) {
      case 'atlas': {
        if (!m.exact) return L('在两个公理站之间。', 'Between two axiom stations.');
        const k = m.k;
        const z = [
          [`单位四元数 q = (1, 1, 1, 1)/2 与 −q 是同一条射线：κ(q, −q) = ${fstr(SPIN.kappa)}；克莱因折叠后两者落在同一点，只差 w 的符号环。`, `The unit quaternion q = (1, 1, 1, 1)/2 and −q are one ray: κ(q, −q) = ${fstr(SPIN.kappa)}; after the Klein fold both land on one point and differ only in the ring of the sign of w.`],
          [`u = (1, 1, 0)：q = 1 + i + j，Φ(u) = q <span class="ol">q</span>⁻¹ = q²/<span class="nm">‖</span>q<span class="nm">‖</span>² = ${fv(FOLD.phi)}，模方为 1，不开方。`, `u = (1, 1, 0): q = 1 + i + j, Φ(u) = q <span class="ol">q</span>⁻¹ = q²/<span class="nm">‖</span>q<span class="nm">‖</span>² = ${fv(FOLD.phi)}, unit norm, no square root.`],
          [`青色三角形的三个顶点是 1、pHalf、qHalf：detGram3 = ${fstr(GRAM)} &gt; 0，弧面只能向外鼓。`, `The cyan triangle has the corners 1, pHalf and qHalf: detGram3 = ${fstr(GRAM)} &gt; 0, so the arc patch can only bulge outwards.`],
          [`三次中点细分把八分体的球冠切成 ${CELLS.cells.length} 个胞，${CELLS.positive}/${CELLS.cells.length} 个行列式为正；射流 η³ = 0，分辨率停在 1/8。`, `Three midpoint splits cut the cap of the octant into ${CELLS.cells.length} cells, ${CELLS.positive}/${CELLS.cells.length} with positive determinant; the jet has η³ = 0 and the resolution halts at 1/8.`],
          [`观察者 pHalf = (1, 1, 0, 0) 站在腰上：κ(1, pHalf) = ${fstr(WAIST)}，射流 kappaJetAt(1) = ${fv(JET.one)}，一阶变化 −1/2。`, `The observer pHalf = (1, 1, 0, 0) stands on the waist: κ(1, pHalf) = ${fstr(WAIST)}, the jet kappaJetAt(1) = ${fv(JET.one)}, first-order change −1/2.`]
        ][k];
        return lens ? L(`公理 ${['I', 'II', 'III', 'IV', 'V'][k]}（MODEL）：${z[0]}`, `Axiom ${['I', 'II', 'III', 'IV', 'V'][k]} (MODEL): ${z[1]}`) : L(...z);
      }
      case 'inversion': {
        const head = L(`u = (2, −1, 3)、v = (1, 4, −2) 在紫色的 w &lt; 0 球里，它们的反演在青色球的同一位置：d<sub>F</sub>² = ${fstr(INV.d)} = ${fstr(INV.di)}。`, `u = (2, −1, 3) and v = (1, 4, −2) sit in the violet w &lt; 0 ball, their inverses at the same places in the cyan ball: d<sub>F</sub>² = ${fstr(INV.d)} = ${fstr(INV.di)}.`);
        if (!m.row) return head;
        const r = m.row;
        const tail = r.r[0] === 0n ? L('探针在中央凹：到喉的距离平方是 1。', 'The probe is at the fovea: squared distance 1 to the throat.') : r.r[0] === 1n ? L('探针在腰上：到原点与到喉都是 1/2。', 'The probe is on the waist: 1/2 to the origin and to the throat.') : L(`探针 r = ${fstr(r.r)}：Φ₀ = ${fstr(r.phi[0])}，到喉 ${fstr(r.toThroat)} &lt; 1/8${r.lastW ? '，|w| 已在最后一格' : ''}。`, `Probe r = ${fstr(r.r)}: Φ₀ = ${fstr(r.phi[0])}, ${fstr(r.toThroat)} &lt; 1/8 to the throat${r.lastW ? ', |w| in its last bin' : ''}.`);
        return lens ? `${head} ${tail}` : `${head} ${tail}`;
      }
      case 'spinor': {
        if (!m.row) return L('在两个注视点之间：整幅图按单位四元数转动，三个 κ 不变。', 'Between two foci: the whole picture turns by a unit quaternion and the three κ stay.');
        const r = m.row,
          k = m.k;
        if (k === 0) return L('注视点在 1：a、p 在 w &gt; 0 的一侧，喉射线 t = (0, 1, 2, −1) 在外球面 w = 0 上；在它上面仿射图卡要除以 0。', 'The focus is 1: a and p lie on the side w &gt; 0 and the throat ray t = (0, 1, 2, −1) on the outer sphere w = 0, where the affine chart would divide by 0.');
        const f = FOCUS_NAME[k];
        const body = L(`注视 ${f}：${f} ↦ ${qv(r.self)} 回到球心；p ↦ ${qv(r.pts.p.q)}，t ↦ ${qv(r.pts.t.q)}，模方 ${r.pts.t.n2} = ${qn2(FOCI[k])} × 6，没有除法；κ(p, t) = ${fstr(r.kap.pt)} 不变。`, `Focus ${f}: ${f} ↦ ${qv(r.self)} back at the centre; p ↦ ${qv(r.pts.p.q)}, t ↦ ${qv(r.pts.t.q)}, norm ${r.pts.t.n2} = ${qn2(FOCI[k])} × 6, no division; κ(p, t) = ${fstr(r.kap.pt)} stays.`);
        return k === 1 ? `${body} ${L(`叉积项 −x<sub>a</sub> × x<sub>p</sub> = ${qv(r.tw)}：z = −6，${lens ? '托马斯—维格纳进动' : '离开 z = 0 平面'}。`, `The cross term −x<sub>a</sub> × x<sub>p</sub> = ${qv(r.tw)}: z = −6, ${lens ? 'Thomas-Wigner precession' : 'out of the plane z = 0'}.`)}` : body;
      }
      case 'bell': {
        if (!m.row) return L('η 在两档之间：所有柱一起变矮。', 'η between two stops: all bars shrink together.');
        const r = m.row,
          verdict = r.classical === 'quantum' ? L('高于经典界 2', 'above the classical bound 2') : r.classical === 'edge' ? L('恰在经典界 2 上', 'exactly on the classical bound 2') : L('落进经典区域', 'inside the classical region');
        return lens
          ? L(`${tripleText(state.pell)}：⟨C⟩ = ${fstr(r.val)}，${verdict}；η = 0 时平方 8 − 4/c² = ${fstr(r.sq0)}，相变点 η<sub>c</sub> = ${fstr(r.etaC)}。`, `${tripleText(state.pell)}: ⟨C⟩ = ${fstr(r.val)}, ${verdict}; at η = 0 the square is 8 − 4/c² = ${fstr(r.sq0)}, and the transition sits at η<sub>c</sub> = ${fstr(r.etaC)}.`)
          : L(`Tr(ρ<sub>η</sub>C) = ${fstr(r.val)} = (a + b)/c · (2 − η)，平方 ${fstr(r.sqv)}；η<sub>c</sub> = 2 − 2c/(a + b) = ${fstr(r.etaC)}；纯度 Tr ρ² = ${fstr(r.purity)}。`, `Tr(ρ<sub>η</sub>C) = ${fstr(r.val)} = (a + b)/c · (2 − η), squared ${fstr(r.sqv)}; η<sub>c</sub> = 2 − 2c/(a + b) = ${fstr(r.etaC)}; purity Tr ρ² = ${fstr(r.purity)}.`);
      }
      default: {
        if (!m.exact) return L('在两条预言之间。', 'Between two predictions.');
        return [
          L(`有限的三元组上限 c 留下严格为正的有理赤字：${tripleText(state.pell)} 给 4/c² = ${fstr(bellAt(state.pell, 0).deficit)}（MODEL：未经实验校准）。`, `A finite ceiling c on the triples leaves a strictly positive rational deficit: ${tripleText(state.pell)} gives 4/c² = ${fstr(bellAt(state.pell, 0).deficit)} (MODEL: not calibrated by experiment).`),
          L(`均匀态在 η = 1 处的纯度下限 ${P_UNI_FLOOR}；每次奇数穿喉提升反号 (−1)<sup>p</sup>，回声的圆偏振交替翻转（MODEL）。`, `The purity floor of the uniform state at η = 1 is ${P_UNI_FLOOR}; every odd pass through the throat flips the lift (−1)<sup>p</sup>, and the circular polarization of the echoes alternates (MODEL).`),
          L(`超视界模式按 (1 + r²)<sup>−2</sup> 衰减：r = 1、3、15 时为 ${DAMP.map((d) => fstr(d.f)).join('、')}（MODEL：低 ℓ 阻尼的预言）。`, `Super-horizon modes decay like (1 + r²)<sup>−2</sup>: ${DAMP.map((d) => fstr(d.f)).join(', ')} at r = 1, 3 and 15 (MODEL: a prediction of low-ℓ damping).`)
        ][m.k];
      }
    }
  }
  function legendItems() {
    const s = state.scene;
    const out = {
      atlas: [
        ['cy', L('八分体 · 64 胞 · w ≥ 0 · 格拉姆三角形', 'octant · 64 cells · w ≥ 0 · Gram triangle')],
        ['vi', L('w &lt; 0 · 折叠后的 Φ', 'w &lt; 0 · folded Φ')]
      ],
      inversion: [
        ['cy', L('w ≥ 0 球 · 反演后的点', 'w ≥ 0 ball · inverted points')],
        ['vi', L('w &lt; 0 球 · 喉邻域 d<sub>F</sub>² &lt; 1/8', 'w &lt; 0 ball · throat d<sub>F</sub>² &lt; 1/8')]
      ],
      spinor: [
        ['cy', L('w ≥ 0 的点 · κ 弦', 'points with w ≥ 0 · κ chords')],
        ['vi', L('w &lt; 0 · 喉射线 · 叉积项', 'w &lt; 0 · throat ray · cross term')]
      ],
      bell: [
        ['cy', L('⟨C⟩² 柱 · A₀ = Z、A₁ = X', '⟨C⟩² bars · A₀ = Z, A₁ = X')],
        ['vi', L('天花板 8 · B₀、B₁', 'ceiling 8 · B₀, B₁')],
        ['mg', L('赤字 4/c²', 'deficit 4/c²')]
      ],
      predict: [
        ['cy', L('偶数次回声 +1 · 阻尼曲面', 'even echoes +1 · damping surface')],
        ['vi', L('奇数次回声 −1 · 天花板 8', 'odd echoes −1 · ceiling 8')],
        ['mg', L('赤字 4/c²', 'deficit 4/c²')]
      ]
    }[s];
    out.push(['am', L('当前的量', 'current quantity')]);
    return out;
  }
  function noteOf(m) {
    switch (state.scene) {
      case 'atlas':
        return {
          long: [
            '一个玻璃球装下整个射影载体 T₃，里面是八分体 E<sub>1/8</sub>：三面墙与切成 64 个胞的玻璃球冠。五个公理站依次点亮：q 与 −q 落在同一点（I），q = 1 + i + j 折叠成 q <span class="ol">q</span>⁻¹（II），青色格拉姆三角形 detGram3 = 1/4（III），64 胞与 η³ = 0（IV），腰上的观察者 κ* = 1/2（V）。',
            'One glass ball holds the whole projective carrier T₃, and inside it the octant E<sub>1/8</sub>: three walls and a glass cap cut into 64 cells. Five axiom stations light up in turn: q and −q land on one point (I), q = 1 + i + j folds to q <span class="ol">q</span>⁻¹ (II), the cyan Gram triangle has detGram3 = 1/4 (III), the 64 cells with η³ = 0 (IV), and the observer on the waist κ* = 1/2 (V).'
          ],
          fig: ['五个公理站：腰上的观察者 κ(1, pHalf) = 1/2，青色三角形 detGram3 = 1/4。', 'Five axiom stations: the observer on the waist has κ(1, pHalf) = 1/2, the cyan triangle detGram3 = 1/4.']
        };
      case 'inversion':
        return {
          long: [
            '左边青色球是 w ≥ 0 的一张，右边紫色球是 w &lt; 0 的一张，两张沿外球面粘合。u = (2, −1, 3)、v = (1, 4, −2) 在紫色球里，它们的反演 u/<span class="nm">‖</span>u<span class="nm">‖</span>²、v/<span class="nm">‖</span>v<span class="nm">‖</span>² 在青色球的同一位置，两根弦一样长：d<sub>F</sub>² = 17/110。琥珀探针沿 x 轴走 r = 0、1、3、15，过了腰就进入紫色球，r = 3 起落进喉的 1/8 邻域。',
            'The cyan ball on the left is the sheet w ≥ 0, the violet ball on the right the sheet w &lt; 0, glued along their outer spheres. u = (2, −1, 3) and v = (1, 4, −2) are in the violet ball, their inverses u/<span class="nm">‖</span>u<span class="nm">‖</span>² and v/<span class="nm">‖</span>v<span class="nm">‖</span>² at the same places in the cyan ball, and the two chords are equally long: d<sub>F</sub>² = 17/110. The amber probe walks the x axis at r = 0, 1, 3 and 15, enters the violet ball past the waist, and from r = 3 lies inside the 1/8 neighbourhood of the throat.'
          ],
          fig: ['反演把紫色球的点送到青色球的同一位置，d<sub>F</sub>² = 17/110 不变；r = 15 时到喉 1/226。', 'The inversion sends the points of the violet ball to the same places in the cyan ball, d<sub>F</sub>² = 17/110 stays; at r = 15 the throat is 1/226 away.']
        };
      case 'spinor':
        return {
          long: [
            '球里是 a = (1, 2, 0, 0)、p = (1, 0, 3, 0) 与外球面上的喉射线 t = (0, 1, 2, −1)。下方的刻度依次把注视点换成 1、a、p、t：每一站都把所有点左乘 <span class="ol">F</span>，被注视的点回到球心，没有一次除法，连 w = 0 的 t 也一样。注视 a 时 p 变成 (1, −2, 3, −6)，叉积项把它推出 z = 0 平面；三根青色弦的 κ 始终是 3/5、1/50、2/15。',
            'In the ball are a = (1, 2, 0, 0), p = (1, 0, 3, 0) and the throat ray t = (0, 1, 2, −1) on the outer sphere. The dial below moves the focus through 1, a, p and t: each stop multiplies every point on the left by <span class="ol">F</span>, the point in focus returns to the centre, and nothing is divided, not even for t with w = 0. With the focus on a, p becomes (1, −2, 3, −6) and the cross term pushes it out of the plane z = 0; the three cyan chords keep κ = 3/5, 1/50 and 2/15 throughout.'
          ],
          fig: ['注视 a：a ↦ (5, 0, 0, 0)，p ↦ (1, −2, 3, −6)，t ↦ (2, 1, 0, −5)；κ(p, t) = 3/5 不变。', 'Focus on a: a ↦ (5, 0, 0, 0), p ↦ (1, −2, 3, −6), t ↦ (2, 1, 0, −5); κ(p, t) = 3/5 stays.']
        };
      case 'bell':
        return {
          long: [
            '四根青色柱是四个近等腰佩尔三元组的 ⟨C⟩²，紫色玻璃板是天花板 8，虚线板是经典界 4。η = 0 时柱顶到天花板的品红缝是 4/c²：4/25、4/841、…，越来越薄却不为零。把 η 推到 4/7，(3, 4, 5) 的柱顶正好落在 4 上；右边的圆盘画出所选三元组的测量方向 B₀、B₁ 与 45° 的最优方向。',
            'The four cyan bars are ⟨C⟩² for four near-isosceles Pell triples, the violet glass plate is the ceiling 8 and the dashed plate the classical bound 4. At η = 0 the magenta gap from a bar top to the ceiling is 4/c²: 4/25, 4/841, …, thinner and thinner but never zero. Push η to 4/7 and the bar of (3, 4, 5) stops exactly on 4; the disc on the right shows the measurement directions B₀ and B₁ of the chosen triple and the optimal 45° directions.'
          ],
          fig: ['η = 4/7：(3, 4, 5) 的 ⟨C⟩ 正好是 2，其余三根仍高于经典界。', 'η = 4/7: (3, 4, 5) has ⟨C⟩ exactly 2, the other three bars are still above the classical bound.']
        };
      default:
        return {
          long: [
            `三个预言站：左边的小阶梯留下有理赤字 4/c²；中间的回声列逐次穿喉，奇数次（紫）与偶数次（青）的圆偏振相反，纯度停在 ${P_UNI_FLOOR}；右边的曲面是 (1 + r²)<sup>−2</sup> 的阻尼，r 越大越平。三条都是本书的预言（MODEL），等待观测检验。`,
            `Three prediction stations: the small staircase on the left leaves the rational deficit 4/c²; the echo train in the middle passes the throat again and again, odd passes (violet) and even ones (cyan) with opposite circular polarization, the purity resting at ${P_UNI_FLOOR}; the surface on the right is the damping (1 + r²)<sup>−2</sup>, flatter as r grows. All three are predictions of this book (MODEL), awaiting observation.`
          ],
          fig: ['超视界阻尼 (1 + r²)<sup>−2</sup>：r = 1、3、15 时为 1/4、1/100、1/51076。', 'Super-horizon damping (1 + r²)<sup>−2</sup>: 1/4, 1/100 and 1/51076 at r = 1, 3 and 15.']
        };
    }
  }
  const kept = (html) => html.replace(/(^|[\s(])((?:&lt;|&gt;|[=≈≥≤<>]) −?\d[\d./]*)/g, '$1<span class="nb">$2</span>').replace(/ℚ/g, '<span class="nm">ℚ</span>');
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const pill = {
      atlas: () => [L('公理', 'Axiom'), m.exact ? ['I', 'II', 'III', 'IV', 'V'][m.k] : '—'],
      inversion: () => ['d<sub>F</sub>²', fstr(INV.d)],
      spinor: () => ['κ(p, t)', '3/5'],
      bell: () => ['⟨C⟩', m.row ? fstr(m.row.val) : '—'],
      predict: () => [L('预言', 'Prediction'), m.exact ? ['I', 'II', 'III'][m.k] : '—']
    }[state.scene]();
    $('scenePill').innerHTML = `${pill[0]} <strong>${pill[1]}</strong>`;
    $('keyPill').innerHTML = `${L('透镜', 'Lens')} <strong>${state.lens ? 'MODEL' : 'LEAN ✓ / NUM'}</strong>`;
  }

  /* ---------- labels on the stage ---------- */
  function sideTag(key, at, html, cls, side, gap = 8, dy = 0) {
    const c = `${cls} k-${key}`;
    sc.tag(key, at, html, c, { occlude: false, dy });
    const el = stage.querySelector(`.tags .tag.k-${key}`),
      w = el ? el.getBoundingClientRect().width : 60;
    sc.tag(key, at, html, c, { occlude: false, dx: side * (w / 2 + gap), dy });
  }
  const screenSide = (p, about = [0, 0, 0]) => (dot(sub(p, about), cam.R) < 0 ? -1 : 1);
  function tags(m) {
    if (TRV.thumbMode) return;
    const s = state.scene,
      lens = state.lens,
      showK = state.layers.kappa;
    if (s === 'atlas') {
      const k = m.exact ? m.k : -1;
      const anchors = ATLAS_ANCHOR();
      ATLAS.forEach((st, j) => {
        if (j === k) return;
        sc.tag(`st${j}`, anchors[j], ['I', 'II', 'III', 'IV', 'V'][j], 'raw backed small c-ik', { occlude: false });
      });
      if (k >= 0) sideTag('stNow', anchors[k], `${['I', 'II', 'III', 'IV', 'V'][k]} · ${ATLAS[k].short()}`, 'raw backed c-cy', screenSide(anchors[k], [0.3, 0.3, 0.3]), 18, -8);
      sc.tag('centre', [0, 0, 0], lens ? L('中央凹 [1:0:0:0]', 'fovea [1:0:0:0]') : '1', 'raw small c-ik', { occlude: false, dy: 12 });
    } else if (s === 'inversion') {
      const pu = INV.pu.slice(1).map(fval),
        pv = INV.pv.slice(1).map(fval);
      sc.tag('bPlus', [0, 0, 1.12], L('w ≥ 0', 'w ≥ 0'), 'raw backed small c-cy', { occlude: false });
      sc.tag('bMinus', add(C2, [0, 0, 1.12]), L('w &lt; 0 · 喉 t<sub>∞</sub> 在球心', 'w &lt; 0 · throat t<sub>∞</sub> at the centre'), 'raw backed small c-vi', { occlude: false });
      sideTag('uL', inB(pu, true), 'u', 'raw backed small c-vi', -1, 8);
      sideTag('vL', inB(pv, true), 'v', 'raw backed small c-vi', 1, 8);
      sideTag('iuL', pu, 'u/‖u‖²', 'raw backed small c-cy', -1, 8);
      sideTag('ivL', pv, 'v/‖v‖²', 'raw backed small c-cy', 1, 8);
      if (showK) sideTag('chordL', scale(add(pu, pv), 0.5), `d<sub>F</sub>² = ${fstr(INV.di)}`, 'raw backed c-cy', -1, 30, 20);
      if (showK) sideTag('chordR', inB(scale(add(pu, pv), 0.5), true), `d<sub>F</sub>² = ${fstr(INV.d)}`, 'raw backed c-vi', 1, 30, 20);
      const pr = probeWorld(m.t);
      sideTag('probe', pr, m.row ? `r = ${fstr(m.row.r)} · ${L('到喉', 'to throat')} ${fstr(m.row.toThroat)}` : `r ${approx(m.r, 2)}`, 'raw backed c-am', 1, 20, -14);
    } else if (s === 'spinor') {
      const fr = m.frame;
      PTS.forEach(({ key, q }) => {
        const b = ballOf(fmul(fr, funit(toF(q))));
        sideTag(`pt${key}`, b.p, key === 't' ? (lens ? L('喉射线 t', 'throat ray t') : 't') : key, `raw backed small ${b.beyond ? 'c-vi' : 'c-cy'}`, screenSide(b.p), 10, -8);
      });
      DIAL.forEach((p, k) => sc.tag(`dial${k}`, p, `F = ${FOCUS_NAME[k]}`, 'raw small c-ik', { occlude: false, dy: 16 }));
      if (m.row && m.k === 1) {
        const pp = ballOf(fmul(fr, funit(toF(P_EV)))).p;
        sideTag('tw', pp, `−x<sub>a</sub> × x<sub>p</sub> = (0, 0, −6)`, 'raw backed small c-vi', 1, 14, 18);
      }
      if (showK && m.row) sideTag('kpt', [0, 0, 1.1], `κ(p, t) = ${fstr(m.row.kap.pt)} · κ(a, p) = ${fstr(m.row.kap.ap)} · κ(a, t) = ${fstr(m.row.kap.at)}`, 'raw backed c-cy', 1, 4, -6);
    } else if (s === 'bell') {
      const eta = m.etaF,
        top = (j) => add(barX(j), [0, 0, chshF(j, eta) ** 2 * BAR_S]);
      for (let j = 0; j < 4; j++) sc.tag(`tri${j}`, add(barX(j), [0, 0, -0.12]), `c = ${PELL[j].c}`, `raw small ${j === state.pell ? 'c-am' : 'c-ik'}`, { occlude: false, dy: 10 });
      if (state.layers.carrier) {
        sideTag('ceil', add(barX(3), [0.3, 0, 8 * BAR_S]), L('天花板 8 = (2√2)²', 'ceiling 8 = (2√2)²'), 'raw backed small c-vi', 1, 8, -10);
        sideTag('class', add(barX(3), [0.3, 0, 4 * BAR_S]), L('经典界 4', 'classical bound 4'), 'raw backed small c-ik', 1, 8, 0);
      }
      const r = m.rows[state.pell];
      if (state.layers.kappa) sideTag('cval', top(state.pell), r ? `⟨C⟩ = ${fstr(r.val)} · ⟨C⟩² = ${fstr(r.sqv)}` : `⟨C⟩ ${approx(chshF(state.pell, eta), 4)}`, 'raw backed c-cy', -1, 22, -8);
      if (eta < 1e-9 && state.layers.kappa) sideTag('gap', add(barX(0), [0, 0, 8 * BAR_S]), `4/c² = ${fstr(bellAt(0, 0).deficit)}`, 'raw backed small c-mg', -1, 14, -6);
      if (!state.layers.octant) return;
      const { a, b, c } = PELL[state.pell],
        A = Number(a) / Number(c),
        B = Number(b) / Number(c);
      sc.tag('a0', discPt(0, 1.13), 'A₀ = Z', 'raw small c-cy', { occlude: false });
      sc.tag('a1', discPt(1.2, 0), 'A₁ = X', 'raw small c-cy', { occlude: false });
      sc.tag('b0', discPt(B * 1.16, A * 1.16), 'B₀', 'raw small c-vi', { occlude: false });
      sc.tag('b1', discPt(-A * 1.18, B * 1.18), 'B₁', 'raw small c-vi', { occlude: false });
      sideTag('discT', discPt(0, -1.1), `${tripleText(state.pell)} · 45° ${L('非有理', 'not rational')}`, 'raw backed small c-ik', 1, 2, 6);
    } else {
      const anc = ANCHORS5();
      const k = m.exact ? m.k : -1;
      const short = [`4/c² = ${fstr(bellAt(state.pell, 0).deficit)}`, `ε<sub>p</sub> = (−1)<sup>p</sup>; P<sub>min</sub> = ${P_UNI_FLOOR}`, '(1 + r²)<sup>−2</sup>'];
      if (state.layers.kappa) anc.forEach((p, j) => sideTag(`pr${j}`, p, `${['I', 'II', 'III'][j]} · ${short[j]}`, `raw backed ${j === k ? 'c-cy' : 'small c-ik'}`, j === 0 ? -1 : 1, 14, -10));
    }
  }
  const ATLAS_ANCHOR = () => [
    [0.5, 0.5, 0.5],
    [2 / 3, 2 / 3, 0],
    [0.24, 0.24, 0],
    scale([1, 1, 1], 1 / Math.sqrt(3)),
    [Math.SQRT1_2, 0, 0]
  ];
  function fitLabels(keep = []) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), ...Array.from($('legend')?.children || []), $('hudTr'), handle].filter((el) => !el.hidden && el.getClientRects().length && getComputedStyle(el).display !== 'none').map((el) => el.getBoundingClientRect());
    for (const [x, y, h] of keep) occupied.push({ left: bounds.left + x - h, right: bounds.left + x + h, top: bounds.top + y - h, bottom: bounds.top + y + h });
    const list = [...stage.querySelectorAll('.tags .tag:not([hidden])')];
    for (const tag of list) tag.style.translate = '';
    const boxes = list.map((tag) => tag.getBoundingClientRect());
    const free = (bx, dx, dy) => {
      const left = bx.left + dx,
        right = bx.right + dx,
        top = bx.top + dy,
        bottom = bx.bottom + dy;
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
    for (const [i, bx] of boxes.entries()) {
      const dx = clamp(0, bounds.left + 5 - bx.left, bounds.right - 5 - bx.right);
      const here = free(bx, dx, 0);
      if (here) {
        place(i, dx, 0, here);
        continue;
      }
      const row = bx.height + 4,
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
          const at = free(bx, dx + sx, dy);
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

  /* ---------- the stage, frame by frame ---------- */
  const probeWorld = (t) => {
    const r = probeR(clamp(t, 0, 3)),
      x = (2 * r) / (1 + r * r);
    return r > 1 + 1e-9 ? add(C2, [x, 0, 0]) : [x, 0, 0];
  };
  function handleWorld(v) {
    const t = clamp(v, 0, RAILS[state.scene].max);
    switch (state.scene) {
      case 'atlas': {
        const a = ATLAS_ANCHOR(),
          k = Math.min(Math.floor(t + 1e-9), 3),
          f = clamp(t - k, 0, 1);
        return add(scale(a[k], 1 - f), scale(a[Math.min(k + 1, 4)], f));
      }
      case 'inversion':
        return probeWorld(t);
      case 'spinor':
        return dialAt(t);
      case 'bell':
        return add(barX(state.pell), [0, 0, chshF(state.pell, etaAt(t)) ** 2 * BAR_S]);
      default: {
        const a = ANCHORS5(),
          k = Math.min(Math.floor(t + 1e-9), 1),
          f = clamp(t - k, 0, 1);
        return add(scale(a[k], 1 - f), scale(a[k + 1], f));
      }
    }
  }
  function drawAtlas(m) {
    const k = m.exact ? m.k : -1,
      wt = weight();
    drawCarrier(0.06);
    drawOctant(k === 3);
    // the waist κ = 1/2: three quarter arcs of radius 1/√2 on the walls
    for (let i = 0; i < 3; i++) tube(`waist${i}`, arcPts(Math.SQRT1_2, 0, PI / 2, (a, b) => wallPt(i, a, b, 0.004)), P.cyan, k === 4 ? 3 : 1.6, k === 4 ? 1 : 0.6 * wt.exact, 0.5);
    // I: q = (1, 1, 1, 1)/2 and −q: one point after the fold, two rings
    const qI = [0.5, 0.5, 0.5];
    sc.bead(qI, { color: P.cyan, r: k === 0 ? 5.5 : 3.5, key: 'qI' });
    sc.ring(qI, { color: P.cyan, r: k === 0 ? 9 : 7, normal: cam.D, key: 'qIr' });
    sc.ring(qI, { color: P.violet, r: k === 0 ? 13 : 10, normal: cam.D, key: 'qIr2' });
    if (k === 0) sc.line([[0, 0, 0], qI], { color: P.ink, width: 1, alpha: 0.6, dash: [4, 4] });
    // II: the ray q(u) for u = (1, 1, 0) and its fold Φ(u) (w < 0, drawn folded)
    const qII = scale([1, 1, 0], 1 / Math.sqrt(3)),
      phiII = [2 / 3, 2 / 3, 0];
    sc.bead(qII, { color: P.cyan, r: k === 1 ? 5 : 3.2, key: 'qII' });
    mark('phiII', phiII, true, k === 1 ? 5 : 3.2);
    if (k === 1 || state.layers.kappa) sc.arrow(qII, phiII, { color: P.violet, width: k === 1 ? 2.4 : 1.2, headSize: 8, alpha: k === 1 ? 1 : 0.6 });
    // III: the Gram triangle 1, pHalf, qHalf on the floor
    const tri = [[0, 0, 0.006], [Math.SQRT1_2, 0, 0.006], [0, Math.SQRT1_2, 0.006]];
    sc.fan(tri, { fill: P.cyan, alpha: k === 2 ? 0.55 : 0.2, color: P.cyan, width: k === 2 ? 2.2 : 1 });
    // V: the observer pHalf on the waist
    mark('obs', [Math.SQRT1_2, 0, 0], false, k === 4 ? 5.5 : 3.5);
    sc.bead([0, 0, 0], { color: P.ink, r: 3, key: 'centre' });
  }
  function drawInversion(m) {
    if (state.layers.carrier) {
      sc.glass('ballPlus', [0, 0, 0], 1, { color: P.cyan, alpha: 0.08, rim: 0.5 });
      sc.glass('ballMinus', C2, 1, { color: P.violet, alpha: 0.08, rim: 0.5 });
      // the throat neighbourhood d_F²(·, t∞) < 1/8 (w < −3/4, radius √7/4) and the last |w| bin (radius √15/8)
      sc.glass('throatBall', C2, Math.sqrt(7) / 4, { color: P.violet, alpha: 0.12, rim: 0.6 });
      surf('throatCore', (u, v) => add(C2, scale([sn(PI * u) * cs(TAU * v), sn(PI * u) * sn(TAU * v), cs(PI * u)], Math.sqrt(15) / 8)), { u: [0, 1], v: [0, 1], nu: 18, nv: 28, color: P.violet }, 0.22);
    }
    // the equators and the glued boundary point of the x axis
    for (const [c, col] of [
      [[0, 0, 0], P.cyan],
      [C2, P.violet]
    ])
      sc.circle(c, [0, 0, 1], 1, { color: col, width: 1.2, alpha: 0.6 });
    sc.line([[1, 0, 0], add(C2, [1, 0, 0])], { color: P.ink, width: 1, alpha: 0.5, dash: [3, 5] });
    tube('axisPlus', [[0, 0, 0], [1, 0, 0]], P.ink, 1, 0.5, 0.2);
    tube('axisMinus', [C2, add(C2, [1, 0, 0])], P.ink, 1, 0.5, 0.2);
    const pu = INV.pu.slice(1).map(fval),
      pv = INV.pv.slice(1).map(fval);
    mark('u', inB(pu, true), true, 4.5);
    mark('v', inB(pv, true), true, 4.5);
    mark('iu', pu, false, 4.5);
    mark('iv', pv, false, 4.5);
    if (state.layers.kappa) {
      sc.line([pu, pv], { color: P.cyan, width: 3, alpha: 0.95 });
      sc.line([inB(pu, true), inB(pv, true)], { color: P.violet, width: 3, alpha: 0.95 });
      sc.line([inB(pu, true), pu], { color: P.ink, width: 0.9, alpha: 0.4, dash: [4, 5] });
      sc.line([inB(pv, true), pv], { color: P.ink, width: 0.9, alpha: 0.4, dash: [4, 5] });
    }
    // the probe's track: out to the waist in the cyan ball, back in to the throat in the violet ball
    const pr = probeWorld(m.t);
    sc.bead(pr, { color: P.cyan, r: 3.5, key: 'probeDot' });
  }
  function drawSpinor(m) {
    const fr = m.frame;
    if (state.layers.carrier) {
      sc.glass('ball', [0, 0, 0], 1, { color: P.cyan, alpha: 0.08, rim: 0.5 });
      sc.circle([0, 0, 0], [0, 0, 1], 1, { color: P.cyan, width: 1.1, alpha: 0.55 });
      sc.circle([0, 0, 0], [0, 1, 0], 1, { color: P.ink, width: 0.9, alpha: 0.35 });
    }
    if (state.layers.octant) {
      for (const e of [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1]
      ])
        sc.line([scale(e, -1), e], { color: P.ink, width: 0.8, alpha: 0.35 });
      sc.fan(sample(24, (s) => [cs((s * PI) / 2), sn((s * PI) / 2), 0]).concat([[0, 0, 0]]), { fill: P.cyan, alpha: 0.08 });
    }
    const pos = {};
    PTS.forEach(({ key, q }) => {
      const b = ballOf(fmul(fr, funit(toF(q))));
      pos[key] = b.p;
      mark(`pt${key}`, b.p, b.beyond, key === 't' ? 5 : 4.5, key === 't' ? P.violet : undefined);
    });
    if (state.layers.kappa) PAIRS.forEach(([x, y], j) => sc.line([pos[x], pos[y]], { color: P.cyan, width: j === 0 ? 2.6 : 1.2, alpha: j === 0 ? 0.95 : 0.55 }));
    sc.bead([0, 0, 0], { color: P.ink, r: 3, key: 'fovea' });
    // the cross term at the focus a: p leaves the plane z = 0
    if (m.row && m.k === 1) {
      const pp = pos.p,
        foot = [pp[0], pp[1], 0];
      sc.line([foot, pp], { color: P.violet, width: 1.6, alpha: 0.9, dash: [5, 4] });
      sc.arrow(foot, pp, { color: P.violet, width: 2, headSize: 9 });
    }
    // the dial of the four foci
    tube('dial', DIAL, P.ink, 1.4, 0.6, 0.2);
    DIAL.forEach((p, k) => sc.bead(p, { color: k === Math.round(m.t) && m.exact ? P.cyan : P.ink, r: 3.5, key: `dial${k}` }));
  }
  function drawBell(m) {
    drawStair([0, 0, 0], m.etaF, state.pell, false);
    if (state.layers.octant) drawDisc(state.pell);
  }
  function drawPredict(m) {
    const k = m.exact ? m.k : -1;
    if (state.layers.octant) drawStair(P1_O, 0, state.pell, true);
    // II: the echo train along the throat axis, alternating sign per pass
    tube('echoAxis', [[0, 0, 0], [0, 0, echoY(6) + 0.18]], P.ink, 1.2, 0.5, 0.2);
    if (state.layers.carrier) ECHO.forEach(({ p, sign: sg }) => {
      const z = echoY(p),
        col = sg < 0 ? P.violet : P.cyan,
        r = 0.28 + 0.02 * p;
      tube(`echo${p}`, sample(40, (s) => [r * cs(TAU * s), r * sn(TAU * s), z]), col, k === 1 ? 2.6 : 1.8, 1, 0.5);
      // the sense of the circular polarization: an arrow along the ring, turned by the sign
      const a0 = 0.15 * TAU,
        a1 = a0 + sg * 0.12 * TAU;
      sc.arrow([r * cs(a0), r * sn(a0), z], [r * cs(a1), r * sn(a1), z], { color: col, width: 2, headSize: 8 });
    });
    sc.bead([0, 0, 0], { color: P.violet, r: 5, key: 'throatSeed' });
    // III: the damping surface (1 + r²)⁻², r from 0 to 3
    surf('damp', (u, v) => dampPt(3 * u, TAU * v), { u: [0, 1], v: [0, 1], nu: 30, nv: 36, colors: [P.violet, P.cyan], value: (u) => 1 / (1 + 9 * u * u) ** 2, range: [0, 1], grid: { every: [5, 6], alpha: 0.25 } });
    sc.circle(add(P3_C, [0, 0, DAMP_H / 4]), [0, 0, 1], DAMP_R, { color: P.cyan, width: 2, alpha: 0.9, fade: false });
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    sc.begin();
    const s = state.scene;
    if (s === 'atlas') drawAtlas(m);
    else if (s === 'inversion') drawInversion(m);
    else if (s === 'spinor') drawSpinor(m);
    else if (s === 'bell') drawBell(m);
    else drawPredict(m);
    const here = handleWorld(state.ts[s]),
      fwd = add(here, scale(cam.D, 1.6));
    sc.bead(fwd, { color: P.amber, r: 6, key: 'current' });
    if (TRV.still) sc.ring(fwd, { color: P.amber, r: 11, normal: cam.D, key: 'stillHalo' });
    tags(m);
    sc.end();
    handle.hidden = TRV.still;
    const q = sc.p(here);
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels([[q[0], q[1], 18]]);
  }

  /* ---------- the strip ---------- */
  const PAD = [50, 14, 10, 22];
  function drawPlot(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot');
    if (!cv.clientWidth || !cv.clientHeight) return;
    const s = state.scene,
      titleEl = $('plotTitle'),
      meta = $('plotMeta');
    if (s === 'atlas') {
      titleEl.textContent = L('五条公理各自的精确不变量：κ(q, −q) = 1、‖Φ‖² = 1、detGram3 = 1/4、ε = 1/8、κ* = 1/2', 'The exact invariant of each axiom: κ(q, −q) = 1, ‖Φ‖² = 1, detGram3 = 1/4, ε = 1/8, κ* = 1/2');
      meta.textContent = m.exact ? ['I', 'II', 'III', 'IV', 'V'][m.k] : '—';
      const vals = [fval(SPIN.kappa), FOLD.unit ? 1 : 0, fval(GRAM), 1 / 8, fval(WAIST)];
      const g = kit.plot(cv, { x: [0.4, 5.6], y: [0, 1.12], pad: PAD });
      g.axes({ xTicks: range(5).map((k) => [k + 1, ['I', 'II', 'III', 'IV', 'V'][k]]), yTicks: [[0, '0'], [0.125, '1/8'], [0.25, '1/4'], [0.5, '1/2'], [1, '1']] });
      vals.forEach((v, k) => g.rect(k + 1 - 0.28, 0, k + 1 + 0.28, v, k === m.k && m.exact ? P.amber : P.cyan, { alpha: k === m.k && m.exact ? 0.9 : 0.5 }));
    } else if (s === 'inversion') {
      titleEl.textContent = L('沿 x 轴：到喉的距离平方 1/(1 + r²)（紫）与到原点的 r²/(1 + r²)（青），r = 3 起到喉小于 1/8', 'Along the x axis: squared distance 1/(1 + r²) to the throat (violet) and r²/(1 + r²) to the origin (cyan); from r = 3 the throat is closer than 1/8');
      meta.textContent = m.row ? `r = ${fstr(m.row.r)}` : `r ${approx(m.r, 2)}`;
      const g = kit.plot(cv, { x: [0.05, 30], y: [1e-3, 1.5], logX: true, logY: true, pad: PAD });
      g.axes({ xTicks: [0.1, 1, 3, 15].map((r) => [r, String(r)]), yTicks: [[1e-3, '10⁻³'], [1 / 226, '1/226'], [0.125, '1/8'], [0.5, '1/2'], [1, '1']] });
      g.hline(0.125, P.violet, { dash: [5, 4], width: 1.1 });
      g.line(sample(160, (u) => {
        const r = 0.05 * 600 ** u;
        return [r, 1 / (1 + r * r)];
      }), P.violet, { width: 2 });
      g.line(sample(160, (u) => {
        const r = 0.05 * 600 ** u;
        return [r, (r * r) / (1 + r * r)];
      }), P.cyan, { width: 2 });
      [1, 3, 15].forEach((r, j) => g.dot(r, 1 / (1 + r * r), m.exact && m.k === j + 1 ? P.amber : P.violet, m.exact && m.k === j + 1 ? 5 : 3.5));
      if (m.r > 0.05) g.vline(m.r, P.amber, { width: 1.6 });
    } else if (s === 'spinor') {
      titleEl.textContent = L('四个注视点上的三个 κ：一条都不动', 'The three κ at the four foci: none of them moves');
      meta.textContent = m.exact ? `F = ${FOCUS_NAME[m.k]}` : '—';
      const g = kit.plot(cv, { x: [-0.3, 3.3], y: [0, 0.72], pad: PAD });
      g.axes({ xTicks: range(4).map((k) => [k, `F = ${FOCUS_NAME[k]}`]), yTicks: [[0, '0'], [1 / 50, '1/50'], [2 / 15, '2/15'], [0.6, '3/5']] });
      const cols = [P.cyan, P.violet, P.ink];
      PAIRS.forEach(([x, y], j) => {
        g.line(FOCUS.map((f, k) => [k, fval(f.kap[`${x}${y}`])]), cols[j], { width: 1.6, alpha: 0.8 });
        FOCUS.forEach((f, k) => g.dot(k, fval(f.kap[`${x}${y}`]), cols[j], 3.4));
      });
      g.vline(m.t, P.amber, { width: 1.6 });
    } else if (s === 'bell') {
      titleEl.textContent = L('⟨C⟩² 随 η 下降：四个三元组都从 8 以下出发，在各自的 η_c 穿过经典界 4', '⟨C⟩² falls with η: all four triples start below 8 and cross the classical bound 4 at their own η_c');
      meta.textContent = `${tripleText(state.pell)}`;
      const g = kit.plot(cv, { x: [-0.03, 1.03], y: [0.8, 8.4], pad: PAD });
      g.axes({ xTicks: [[0, '0'], [1 / 3, '1/3'], [4 / 7, '4/7'], [1, '1']], yTicks: [[2, '2'], [4, '4'], [7.84, '7.84'], [8, '8']] });
      g.hline(8, P.violet, { width: 1.2, dash: [5, 4] });
      g.hline(4, P.ink, { width: 1.2, dash: [4, 4], alpha: 0.7 });
      for (let j = 0; j < 4; j++) g.line(sample(60, (u) => [u, chshF(j, u) ** 2]), j === state.pell ? P.cyan : P.ink, { width: j === state.pell ? 2.2 : 1, alpha: j === state.pell ? 1 : 0.45 });
      const ec = fval(bellAt(state.pell, 0).etaC);
      g.dot(ec, 4, P.magenta, 4.5);
      g.vline(m.etaF, P.amber, { width: 1.6 });
      g.dot(m.etaF, chshF(state.pell, m.etaF) ** 2, P.amber, 4.5);
    } else {
      const k = m.exact ? m.k : Math.round(m.t);
      if (k === 0) {
        titleEl.textContent = L('预言 I：有理赤字 8 − ⟨C⟩² = 4/c² 随 c 缩小但不为零', 'Prediction I: the rational deficit 8 − ⟨C⟩² = 4/c² shrinks with c but is never zero');
        meta.textContent = `c ≤ ${PELL[5].c}`;
        const g = kit.plot(cv, { x: [3, 50000], y: [1e-9, 1], logX: true, logY: true, pad: PAD });
        g.axes({ xTicks: [0, 2, 4].map((j) => [Number(PELL[j].c), String(PELL[j].c)]), yTicks: [[1e-8, '10⁻⁸'], [1e-6, '10⁻⁶'], [1e-4, '10⁻⁴'], [1e-2, '10⁻²'], [0.16, '4/25']] });
        g.line(sample(80, (u) => {
          const c = 3 * (50000 / 3) ** u;
          return [c, 4 / (c * c)];
        }), P.magenta, { width: 2 });
        PELL.forEach((t, j) => g.dot(Number(t.c), fval(frac(4n, t.c * t.c)), j === state.pell ? P.amber : P.magenta, j === state.pell ? 5 : 3.5));
      } else if (k === 1) {
        titleEl.textContent = L('预言 II：第 p 次穿喉的提升符号 (−1)ᵖ，回声的圆偏振交替', 'Prediction II: the sign (−1)ᵖ of the lift after p passes; the circular polarization of the echoes alternates');
        meta.textContent = `ε_p = (−1)ᵖ; P_min = ${P_UNI_FLOOR}`;
        const g = kit.plot(cv, { x: [0.4, 6.6], y: [-1.4, 1.4], pad: PAD });
        g.axes({ xTicks: ECHO.map((e) => [e.p, `p = ${e.p}`]), yTicks: [[-1, '−1'], [0, '0'], [1, '+1']] });
        g.hline(0, P.ink, { alpha: 0.4 });
        ECHO.forEach((e) => g.rect(e.p - 0.22, 0, e.p + 0.22, e.sign, e.sign < 0 ? P.violet : P.cyan, { alpha: 0.75 }));
      } else {
        titleEl.textContent = L('预言 III：超视界阻尼 (1 + r²)⁻²，r = 15 时为 1/51076', 'Prediction III: the super-horizon damping (1 + r²)⁻², 1/51076 at r = 15');
        meta.textContent = 'MODEL';
        const g = kit.plot(cv, { x: [0.1, 30], y: [1e-6, 1.5], logX: true, logY: true, pad: PAD });
        g.axes({ xTicks: [0.1, 1, 3, 15].map((r) => [r, String(r)]), yTicks: [[1e-6, '10⁻⁶'], [1e-4, '10⁻⁴'], [1 / 100, '1/100'], [1 / 4, '1/4'], [1, '1']] });
        g.line(sample(160, (u) => {
          const r = 0.1 * 300 ** u;
          return [r, 1 / (1 + r * r) ** 2];
        }), P.cyan, { width: 2 });
        DAMP.forEach((d) => g.dot(d.r, fval(d.f), P.violet, 3.8));
      }
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  const ok = '<span class="nummark">✓</span>',
    okm = (b) => (b ? ok : '✗');
  function readings(m) {
    const s = state.scene;
    if (s === 'atlas') {
      put('roA', `I: q = ${qv(SPIN.q)}/2 · κ(q, −q) = ${fstr(SPIN.kappa)} · κ(1, q) = ${fstr(SPIN.kappaOne)} · II: q = 1 + i + j → q²/‖q‖² = ${fv(FOLD.phi)} · ‖Φ‖² = 1 ${okm(FOLD.unit)}`);
      put('roB', `III: detGram3(1, pHalf, qHalf) = ${fstr(GRAM)} · IV: ${CELLS.positive}/${CELLS.cells.length} det &gt; 0 · η³ = ${fv(JET.cube)}`);
      put('roC', `V: κ(1, pHalf) = ${fstr(WAIST)} = 1 − ${fstr(minus(ONE, WAIST))} · kappaJetAt(1) = ${fv(JET.one)}`);
      put('roD', `Φ = q <span class="ol">q</span>⁻¹ = q²/‖q‖² ${okm(FOLD.matches)} · Φ ${L('与闭式一致', 'matches the closed form')} ${okm(FOLD.matches)}`);
      put('roKey', m.exact ? ATLAS[m.k].short() : '—');
      put('roKeySub', m.exact ? ' · ' + L(...ATLAS[m.k].name) + ' · ' + ATLAS[m.k].inv() : '');
    } else if (s === 'inversion') {
      put('roA', `Φ(u) = ${fv(INV.pu)} · Φ(u/‖u‖²) = ${fv(INV.piu)} · ${L('只翻转 w', 'only w flips')} ${okm(INV.flipW && INV.keepX)}`);
      put('roB', `d<sub>F</sub>²(u, v) = ${fstr(INV.d)} · d<sub>F</sub>²(u/‖u‖², v/‖v‖²) = ${fstr(INV.di)} ${okm(same(INV.d, INV.di))}`);
      const r = m.row;
      put('roC', r ? `r = ${fstr(r.r)}: Φ₀ = ${fstr(r.phi[0])} · ${L('到原点', 'to origin')} ${fstr(r.toOrigin)} · ${L('到喉', 'to throat')} ${fstr(r.toThroat)} ${r.inThroat ? '&lt; 1/8' : '≥ 1/8'} · |w| ${L('格', 'bin')} ${r.bin[0]}` : `r ${approx(m.r, 2)}`);
      put('roD', `${L('闭式与四维弦', 'closed form and 4D chord')}: ${fstr(INV.d)} = ${fstr(INV.chord)} ${okm(same(INV.d, INV.chord))} · ${r ? `1/(1 + r²) = ${fstr(r.toThroat)} ${okm(r.closed)}` : ''}`);
      put('roKey', `d<sub>F</sub>² = ${fstr(INV.d)}`);
      put('roKeySub', ' · ' + L('反演前后相同', 'the same before and after the inversion'));
    } else if (s === 'spinor') {
      const r = m.row;
      if (r) {
        put('roA', `F = ${qv(r.F)} · <span class="ol">F</span>·F = ${qv(r.self)} ${okm(r.selfCentred)}`);
        put('roB', `a ↦ ${qv(r.pts.a.q)} · p ↦ ${qv(r.pts.p.q)} · t ↦ ${qv(r.pts.t.q)}`);
        put('roC', `‖<span class="ol">F</span>q‖² = ‖F‖²‖q‖²: ${PTS.map(({ key }) => `${r.pts[key].n2} ${okm(r.pts[key].normOk)}`).join(' · ')} · −x<sub>F</sub> × x<sub>p</sub> = ${qv(r.tw)}`);
        put('roD', `κ(p, t) = ${fstr(r.kap.pt)} · κ(a, p) = ${fstr(r.kap.ap)} · κ(a, t) = ${fstr(r.kap.at)} ${okm(r.kept)}`);
        put('roKey', `κ(p, t) = ${fstr(r.kap.pt)}`);
        put('roKeySub', ' · ' + L('四个注视点都不变', 'unchanged at all four foci'));
      } else {
        for (const id of ['roA', 'roB', 'roC']) put(id, L('时间轴停在整站时读数逐位精确。', 'The readings are exact digit by digit at a whole stop.'));
        put('roD', 'κ(p, t) = 3/5');
        put('roKey', 'κ(p, t) = 3/5');
        put('roKeySub', '');
      }
    } else if (s === 'bell') {
      const r = m.row;
      if (r) {
        put('roA', `${tripleText(state.pell)} · B₀ = (${r.a}Z₂ + ${r.b}X₂)/${r.c} · B₁ = (${r.b}Z₂ − ${r.a}X₂)/${r.c} · B₀² = B₁² = 1 ${okm(r.involutive)} · [A, B] = 0 ${okm(r.commuting)}`);
        put('roB', `η = ${fstr(r.eta)} · Tr(ρC) = ${fstr(r.val)} · ⟨C⟩² = ${fstr(r.sqv)} · Tr ρ² = ${fstr(r.purity)}`);
        put('roC', `η = 0: ⟨C⟩² = ${fstr(r.sq0)} = 8 − ${fstr(r.deficit)} ${okm(r.ceilingOk)} · η<sub>c</sub> = ${fstr(r.etaC)}`);
        put('roD', `Tr(ρC) = (a + b)/c · (2 − η) ${okm(r.agree)} · ${L('朗道', 'Landau')} C² = 4 − [A₀, A₁][B₀, B₁] ${okm(r.landau)} · ${L('经典枚举最大', 'classical maximum by enumeration')} ${CLASSICAL}`);
        put('roKey', `⟨C⟩ = ${fstr(r.val)}${r.val[1] === 1n ? '' : ' ' + relQ(r.val, 4)}`);
        put('roKeySub', ' · ' + (r.classical === 'quantum' ? L('高于经典界 2', 'above the classical bound 2') : r.classical === 'edge' ? L('恰为经典界 2', 'exactly the classical bound 2') : L('低于经典界 2', 'below the classical bound 2')));
      } else {
        for (const id of ['roA', 'roB', 'roC', 'roD']) put(id, approx(chshF(state.pell, m.etaF), 4));
        put('roKey', `⟨C⟩ ${approx(chshF(state.pell, m.etaF), 4)}`);
        put('roKeySub', '');
      }
    } else {
      put('roA', `I: ${PELL.slice(0, 4).map((t, j) => `4/${t.c}² = ${fstr(bellAt(j, 0).deficit)}`).join(' · ')}`);
      put('roB', `II: ${L('均匀态', 'uniform state')} P(η) = ${P_UNI_FLOOR} + ${fstr(S_UNI[3].S)}(1 − η)²: ${S_UNI.map((x) => `${fstr(x.P)} + ${fstr(x.S)} = 1`).join(' · ')}`);
      put('roC', `III: ${DAMP.map((d) => `r = ${d.r}: ${fstr(d.f)}`).join(' · ')}`);
      put('roD', `${L('佩尔', 'Pell')} P/Q: ${PELLPQ.slice(0, 4).map((x) => `${x.P}/${x.Q} ${okm(x.match && x.coprime)}`).join(' · ')}`);
      put('roKey', m.exact ? PRED[m.k].inv() : '—');
      put('roKeySub', m.exact ? ' · MODEL' : '');
    }
    put('roNote', L(`${L(...SCENE_NAME[s][state.lens])}：读数由页面用整数与分数现算；画面里的位置是浮点。`, `${L(...SCENE_NAME[s][state.lens])}: readings computed by the page in integers and fractions; the positions in the picture are floating point.`));
    pellChips.set(String(state.pell), true);
    if (s === 'bell' && m.exact) etaChips.set(String(m.k), true);
    syncLayers();
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      atlas: 'Φ(u) = q <span class="ol">q</span>⁻¹ · detGram3 = 1 + 2b − κ − κ − κ · η³ = 0 · κ* = 1/2',
      inversion: `I(u) = u/‖u‖² · Φ₀(I(u)) = −Φ₀(u) · d<sub>F</sub>²(u, t<sub>∞</sub>) = 1/(1 + r²)`,
      spinor: 'p ⊖ a = <span class="ol">a</span>·p = [w<sub>a</sub>w<sub>p</sub> + x<sub>a</sub>·x<sub>p</sub> : w<sub>a</sub>x<sub>p</sub> − w<sub>p</sub>x<sub>a</sub> − x<sub>a</sub> × x<sub>p</sub>]',
      bell: '⟨C⟩<sub>η</sub> = (a + b)/c · (2 − η) · ⟨C⟩₀² = 8 − 4(a − b)²/c² · η<sub>c</sub> = 2 − 2c/(a + b)',
      predict: `4/c<sub>max</sub>²; ε<sub>p</sub> = (−1)<sup>p</sup>, P<sub>min</sub> = ${P_UNI_FLOOR}; (1 + r²)<sup>−2</sup>`
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(!!state.lens));
  }
  let syncNotes = null;
  const paint = kit.painter(() => {
    const m = calc();
    hud(m);
    if (syncNotes) syncNotes(m);
    TRV.hudFit();
    drawStage(m);
    readings(m);
    drawPlot(m);
  }, [stage, $('plot')]);

  /* ---------- the rail ---------- */
  const playBtn = $('playBtn');
  let stopAt = null;
  const settled = (v) => (abs(v - Math.round(v)) < 1e-10 ? Math.round(v) : v);
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.atlas.rate,
    step: 1,
    max: RAILS.atlas.max,
    t: STILL.atlas,
    format: (t) => {
      const v = settled(t),
        { k, f } = split2(v);
      switch (state.scene) {
        case 'atlas':
          return f > 0 ? `${['I', 'II', 'III', 'IV', 'V'][k]} → ${['I', 'II', 'III', 'IV', 'V'][Math.min(k + 1, 4)]}` : `${L('公理', 'axiom')} ${['I', 'II', 'III', 'IV', 'V'][Math.min(k, 4)]}`;
        case 'inversion':
          return f > 0 ? `r ${approx(probeR(v), 2)}` : `r = ${PROBE_R[Math.min(k, 3)]}`;
        case 'spinor':
          return f > 0 ? `F: ${FOCUS_NAME[k]} → ${FOCUS_NAME[Math.min(k + 1, 3)]}` : `F = ${FOCUS_NAME[Math.min(k, 3)]}`;
        case 'bell':
          return f > 0 ? `η ${approx(etaAt(v), 3)}` : `η = ${fstr(ETAS[Math.min(k, 3)])}`;
        default:
          return f > 0 ? `${['I', 'II', 'III'][k]} → ${['I', 'II', 'III'][Math.min(k + 1, 2)]}` : `${L('预言', 'prediction')} ${['I', 'II', 'III'][Math.min(k, 2)]}`;
      }
    },
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      if (!c.playing && abs(t - Math.round(t)) > 1e-9) {
        c.set(Math.round(t));
        return;
      }
      state.ts[state.scene] = settled(t);
      if (stopAt != null && c.playing && t >= stopAt - 1e-12) {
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
  function setRail() {
    const r = RAILS[state.scene];
    clock.rate = r.rate;
    clock.step = 1;
    $('now').step = '1';
    const at = Math.min(Math.round(state.ts[state.scene]), r.max);
    clock.setMax(r.max, true);
    clock.set(at, true);
    state.ts[state.scene] = at;
  }
  $('now').addEventListener('input', () => {
    const v = Math.round(clock.t);
    if (v !== clock.t) clock.set(v);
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
  let bootIO = null;
  function bootAutoplay(target) {
    if (TRV.still || !TRV.figure || !window.IntersectionObserver) return;
    let started = false;
    bootIO = new IntersectionObserver(
      (entries) => {
        const inView = entries[entries.length - 1].intersectionRatio >= 0.5;
        if (inView && !started) {
          started = true;
          clock.set(0);
          stopAt = target;
          clock.play();
        } else if (!inView && clock.playing) clock.pause();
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
  document.querySelector('footer.rail').addEventListener('pointerdown', stopBootPlay, true);
  $('now').addEventListener(
    'pointerdown',
    () => {
      stopBootPlay();
      stopAt = null;
      clock.pause();
    },
    true
  );
  document.addEventListener(
    'keydown',
    (ev) => {
      if ([' ', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) stopBootPlay();
    },
    true
  );

  /* ---------- controls ---------- */
  let booting = true;
  function setScene(scene) {
    clock.pause();
    state.scene = scene;
    title.key = '';
    setRail();
  }
  function leave() {
    stopBootPlay();
    stopAt = null;
    cards.mark(null);
    clock.pause();
  }
  function aim(ms) {
    sc.view(camFor(state.scene, state.cam), TRV.still || booting ? 0 : ms);
  }
  function giveFocus(ev) {
    if (!ev || !(ev.detail > 0)) return;
    if (!stage.hasAttribute('tabindex')) stage.setAttribute('tabindex', '-1');
    stage.focus({ preventScroll: true });
  }
  const pellChips = kit.chips($('pellChips'), 'pell', (v) => {
    leave();
    state.pell = Number(v);
    title.key = '';
    paint();
  });
  const etaChips = kit.chips($('etaChips'), 'eta', (v) => {
    leave();
    if (state.scene === 'bell') clock.set(Number(v));
    else state.ts.bell = Number(v);
    paint();
  });
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = v;
    aim(600);
    paint();
  });
  const LAYER_KEYS = ['carrier', 'octant', 'kappa'];
  function syncLayers() {
    for (const b of document.querySelectorAll('[data-layer], [data-hud-layer]')) {
      const k = b.dataset.layer || b.dataset.hudLayer;
      b.setAttribute('aria-pressed', String(!!state.layers[k]));
    }
  }
  function toggleLayer(k, ev) {
    const on = !state.layers[k];
    if (!on && LAYER_KEYS.filter((x) => state.layers[x]).length === 1) {
      giveFocus(ev);
      return;
    }
    leave();
    state.layers[k] = on;
    title.key = '';
    syncLayers();
    giveFocus(ev);
    paint();
  }
  for (const b of document.querySelectorAll('[data-layer], [data-hud-layer]')) b.addEventListener('click', (ev) => toggleLayer(b.dataset.layer || b.dataset.hudLayer, ev));
  function setLens(v) {
    state.lens = v ? 1 : 0;
    title.key = '';
    paint();
  }
  for (const id of ['lens', 'lensMirror']) $(id).addEventListener('click', () => setLens(state.lens ? 0 : 1));

  /* ---------- experiment cards ---------- */
  const CARD_OF = Object.fromEntries(Object.entries(PRESETS).map(([id, p]) => [p.scene, id]));
  function applyPreset(id) {
    const p = PRESETS[id];
    stopBootPlay();
    stopAt = null;
    clock.pause();
    state.pell = FRESH().pell;
    state.layers = { carrier: true, octant: true, kappa: true };
    const parked = TRV.still || TRV.reduceMotion || booting;
    state.ts[p.scene] = parked ? p.still : 0;
    setScene(p.scene);
    state.cam = 'panorama';
    camChips.set('panorama', true);
    aim(600);
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.figure && !TRV.still && !TRV.reduceMotion) bootAutoplay(p.still);
    paint();
  }
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  function writeNotes(m) {
    const n = noteOf(m),
      pair = shortNotes() ? n.fig : n.long;
    notesObj[CARD_OF[state.scene]] = pair;
    idlePair[0] = '自由探索：' + pair[0];
    idlePair[1] = 'Free play: ' + pair[1];
    return pair;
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
    const pair = writeNotes(m),
      key = (cards.current || 'idle') + '|' + state.scene + '|' + pair.join('|');
    if (key === noteKey) return;
    noteKey = key;
    cards.mark(cards.current);
  };

  /* ---------- the amber handle ---------- */
  const viewport = (p) => {
    const q = sc.p(p),
      b = $('cv').getBoundingClientRect();
    return { x: b.left + q[0], y: b.top + q[1], depth: q[2] };
  };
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
    let best = clock.t,
      gap = Infinity;
    for (let k = 0; k <= clock.max; k++) {
      const p = sc.p(handleWorld(k)),
        d = hypot(p[0] - x, p[1] - y) + abs(clock.t - k) * 1e-4;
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

  /* ---------- the numbers of the drawer ---------- */
  const okt = (b) => (b ? '✓' : '✗');
  const NUMBERS = {
    atlas: () => `κ(q, −q) = ${fstr(SPIN.kappa)}; Φ(1, 1, 0) = ${fv(FOLD.phi)}, ‖Φ‖² = 1 ${okt(FOLD.unit)}; detGram3(1, pHalf, qHalf) = ${fstr(GRAM)}; ${CELLS.positive}/${CELLS.cells.length} ${L('胞行列式为正', 'cells with positive determinant')}; kappaJetAt(1) = ${fv(JET.one)}, η³ = ${fv(JET.cube)}; κ(1, pHalf) = ${fstr(WAIST)}`,
    inversion: () => `Φ(u) = ${fv(INV.pu)}, Φ(v) = ${fv(INV.pv)}, Φ(u/‖u‖²) = ${fv(INV.piu)}, Φ(v/‖v‖²) = ${fv(INV.piv)}; d<sub>F</sub>² = ${fstr(INV.d)} = ${fstr(INV.di)} = ${fstr(INV.chord)} = ${fstr(INV.chordI)}; ${PROBE_R.map((r, k) => {
      const p = probeAt(k);
      return `r = ${r}: Φ₀ = ${fstr(p.phi[0])}, ${fstr(p.toOrigin)} / ${fstr(p.toThroat)}`;
    }).join(', ')}`,
    spinor: () => FOCUS.map((f, k) => `F = ${FOCUS_NAME[k]}: a ↦ ${qv(f.pts.a.q)}, p ↦ ${qv(f.pts.p.q)}, t ↦ ${qv(f.pts.t.q)}, κ ${okt(f.kept)}`).join(L('；', '; ')) + `${L('；三个 κ：', '; the three κ: ')}${PAIRS.map(([x, y]) => `κ(${x}, ${y}) = ${fstr(FOCUS[0].kap[`${x}${y}`])}`).join(', ')}`,
    bell: () =>
      PELL.slice(0, 4).map((_, j) => {
        const r0 = bellAt(j, 0);
        return `${tripleText(j)}: ⟨C⟩₀ = ${fstr(r0.val)}, ⟨C⟩₀² = ${fstr(r0.sq0)} = 8 − ${fstr(r0.deficit)}, η<sub>c</sub> = ${fstr(r0.etaC)}, ${ETAS.map((e, i) => fstr(bellAt(j, i).val)).join(' → ')} (η = 0, 1/3, 4/7, 1), ${L('朗道', 'Landau')} ${okt(r0.landau)}`;
      }).join(L('；', '; ')) + `${L('；16 个确定性赋值的最大 |CHSH| = ', '; the largest |CHSH| over the 16 deterministic assignments = ')}${CLASSICAL}`,
    predict: () => `4/c²: ${PELL.slice(0, 4).map((_, j) => fstr(bellAt(j, 0).deficit)).join(', ')}; ${L('佩尔数 c = P(n)、a + b = Q(n)', 'Pell numbers c = P(n), a + b = Q(n)')} ${PELLPQ.slice(0, 4).map((x) => `P(${x.n}) = ${x.P}, Q(${x.n}) = ${x.Q} ${okt(x.match && x.coprime)}`).join(', ')}; ${L('均匀态纯度', 'purity of the uniform state')} ${S_UNI.map((x) => fstr(x.P)).join(', ')}; (1 + r²)⁻²: ${DAMP.map((d) => `${d.r} → ${fstr(d.f)}`).join(', ')}`
  };
  const fillBench = () => {
    for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = kept(NUMBERS[el.dataset.bench]());
    for (const el of document.querySelectorAll('[data-p-floor]')) el.textContent = P_UNI_FLOOR;
  };
  fillBench();
  TRV.onLang(fillBench);
  $('drawerEvidence').append(...[...document.querySelectorAll('#basis .lean')].map((el) => el.cloneNode(true)));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));
  TRV.onLang(paint);
  if (document.fonts)
    document.fonts.ready.then(() => {
      title.key = '';
      paint();
    });

  /* ---------- probe, cover, start ---------- */
  const plain = (x) => JSON.parse(JSON.stringify(x, bigText));
  const bellOut = (r) => r && { a: r.a, b: r.b, c: r.c, eta: r.eta, val: r.val, sq: r.sqv, sq0: r.sq0, deficit: r.deficit, etaC: r.etaC, purity: r.purity, landau: r.landau, agree: r.agree, classical: r.classical };
  const PROBE = Object.freeze({
    get state() {
      const m = calc();
      return plain({
        scene: state.scene,
        t: clock.t,
        ts: { ...state.ts },
        max: clock.max,
        playing: clock.playing,
        preset: cards.current,
        lens: state.lens,
        pell: state.pell,
        layers: { ...state.layers },
        cam: state.cam,
        camera: { ...sc.cam },
        exact: m.exact,
        probe: state.scene === 'inversion' && m.row ? { r: m.row.r, phi: m.row.phi, toThroat: m.row.toThroat, toOrigin: m.row.toOrigin, bin: m.row.bin } : null,
        focus: state.scene === 'spinor' && m.row ? { k: m.k, a: m.row.pts.a.q, p: m.row.pts.p.q, t: m.row.pts.t.q, kappa: m.row.kap, tw: m.row.tw } : null,
        bell: state.scene === 'bell' ? bellOut(m.row) : null,
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    /** The mathematics of the page, without touching it. */
    gram: () => plain(GRAM),
    jet: () => plain(JET),
    fold: () => plain(FOLD),
    cells: () => plain({ count: CELLS.cells.length, positive: CELLS.positive }),
    inversion: () => plain(INV),
    probe: (k) => plain(probeAt(clamp(k, 0, 3))),
    focus: (k) => plain(FOCUS[clamp(k, 0, 3)]),
    pell: () => plain(PELL),
    pellPQ: () => plain(PELLPQ),
    bell: (j, e) => plain(bellOut(bellAt(clamp(j, 0, 3), clamp(e, 0, 3)))),
    classical: () => CLASSICAL,
    uniform: () => plain(S_UNI),
    damping: () => plain(DAMP),
    presets: plain(PRESETS),
    setPreset: (id) => cards.pick(id),
    setLens: (v) => setLens(v),
    setLayer: (k, on) => {
      if (!!state.layers[k] !== !!on) toggleLayer(k);
    },
    dragTarget: (v) => viewport(handleWorld(v))
  });
  window.__RFOG_CORE__ = PROBE;
  window.__viz = PROBE;
  window.TRV_THUMB = () => {
    cards.pick(COVER);
    clock.pause();
    clock.set(PRESETS[COVER].still);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
