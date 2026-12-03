/* OMEGA//ATTN-THETA · 八分之一球极小圆弧贝里路径积分、分级注意力反重力与本源自指 θ* 时间引力 · the octant minimal-arc
   Berry path integral, hierarchical attention antigravity and root self-referential θ* temporal gravity (Chapter 30, §30.10)
   World (kit.solid): z up, and five pictures:
     berry   the octant ℰ_{1/8} of the unit sphere: the cyan floor geodesic e₁ → [1:1:0] → e₂, the magenta pole detour
             e₁ → e₃ → e₂, the violet path e₁ → [q:q:p] → e₂ with its shaded Berry sector, the five rational stations of
             the spectrum and ink tangent vectors carried by parallel transport round the loop e₁ → e₂ → [q:q:p] → e₁;
     well    a clock sheet z = −0.9 κ(r) over the attention lattice, κ(r) = κ_attn/(1 + (r/w)²): ink consensus nodes at
             the bottom, ink arrows along +∇κ = −∇g₀₀, and ten paths shot in from the left, cyan when they leave the sheet
             and magenta when the well captures them;
     escape  the octant again: the ink pull 3/5 along the floor towards e₁, the violet arch e₁ → [q:q:p] → e₂ that the
             borrowed share b₃ of e₃ pays for, and the walker: cyan over the arch to e₂, or magenta back down to e₁;
     funnel  a funnel of revolution with θ as its radius: the cyan ring θ*, magenta and violet spirals of the cosine
             iteration from four starts, and beside it an ink plate with y = cos θ, y = 1 − κ, the diagonal, the cobweb
             and the exact rational fixed point κ* = 1/2;
     lock    two tables side by side: a finite catalog over {0, 1} whose twisted diagonal escapes and is lifted to an
             outer level, and the root table over {0, 1/2, 1} in which row a₀ is the twisted diagonal, locking the cyan
             fixed cell g(a₀, a₀) = 1/2 on the violet self-application simplex.
   Fractions are pairs of big integers [p, q], q > 0; a number is printed after "=" only when the printed digits are the
   value and after "≈" when they round it. A rail value between two stations is a real state of its own: its numbers are
   computed in floating point and printed after "≈". Colours are read from the CSS tokens at every frame, so a change of
   theme repaints at once; amber stays with the HTML handle and the active controls, red stays in the OPEN boxes.
   Probe and controls: window.__ATTN_THETA_TEST__. */
(() => {
  'use strict';
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI,
    TAU = 2 * PI,
    DEG = PI / 180,
    SQ2 = Math.SQRT2;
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
  /** The point at the fraction t of the great arc from the unit vector a to the unit vector b. */
  function slerp(a, b, t) {
    const w = Math.acos(clamp(dot(a, b), -1, 1));
    if (w < 0.000001) return a.slice();
    const s = sn(w);
    return add(scale(a, sn((1 - t) * w) / s), scale(b, sn(t * w) / s));
  }
  const arcPts = (a, b, n = 24, r = 1) => sample(n, (t) => scale(slerp(unit(a), unit(b), t), r));

  /* ---------- colours: the CSS tokens, read afresh at every frame ---------- */
  const TOKENS = { ink: 'ink', dim: 'dim', cyan: 'cyan', magenta: 'magenta', violet: 'violet', sigma: 'sigma', stage: 'stage', void: 'void', lineHot: 'line-hot' };
  const P = {};
  function readPalette() {
    for (const [k, token] of Object.entries(TOKENS)) P[k] = TRV.css('--tr-' + token) || TRV.palette[token];
    return P;
  }
  readPalette();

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
  const sumQ = (xs) => xs.reduce((s, x) => plus(s, x), ZERO);
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const equal = (a, b) => cmp(a, b) === 0;
  const isZero = (a) => a[0] === 0n;
  const Qf = (p, q = 1) => frac(BigInt(p), BigInt(q));
  /** A fraction as a double. */
  const fval = ([p, q]) => {
    if (p === 0n) return 0;
    const a = p < 0n ? -p : p,
      shift = q.toString(2).length - a.toString(2).length + 64,
      m = Number(shift >= 0 ? (a << BigInt(shift)) / q : a / (q << BigInt(-shift))),
      half = Math.trunc(shift / 2);
    return (p < 0n ? -m : m) * 2 ** -half * 2 ** (half - shift);
  };
  const fstr = ([p, q]) => String(p).replace('-', '−') + (q === 1n ? '' : '/' + q);
  /** A fraction in d decimals, rounded to the nearest: the text, and whether the decimal is the fraction itself. */
  function decimals([p, q], d) {
    const a = (p < 0n ? -p : p) * 10n ** BigInt(d),
      k = (2n * a + q) / (2n * q),
      s = String(k).padStart(d + 1, '0');
    return { text: (p < 0n && k > 0n ? '−' : '') + s.slice(0, s.length - d) + (d ? '.' + s.slice(s.length - d) : ''), exact: a === k * q };
  }
  /** The relation before a printed number: "=" before digits that are the value, "≈" before digits that round it. */
  function relQ(q, d = 4) {
    const { text, exact } = decimals(q, d);
    return `${exact ? '=' : '≈'} ${text}`;
  }
  const approx = (x, d = 4) => `≈ ${fix(x, d)}`;
  const SUPS = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /** A small positive deviation in scientific notation with a true superscript exponent; 0 stays 0. */
  const sci = (x) => {
    if (!(x > 0)) return '0';
    const [mant, e] = x.toExponential(1).split('e');
    return `${mant} × 10${[...e.replace('+', '')].map((c) => SUPS[c]).join('')}`;
  };
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;
  /** A rational given to the probe: a fraction [p, q], a whole number or a string "p/q"; null for anything else. */
  function toQ(x) {
    if (Array.isArray(x) && x.length === 2 && x.every((y) => typeof y === 'bigint')) return frac(x[0], x[1]);
    if (typeof x === 'number' && Number.isInteger(x)) return whole(x);
    if (typeof x === 'bigint') return [x, 1n];
    if (typeof x === 'string') {
      const m = /^\s*([−-]?\d+)\s*(?:\/\s*(\d+))?\s*$/.exec(x);
      if (m && m[2] !== '0') return frac(BigInt(m[1].replace('−', '-')), BigInt(m[2] || 1));
    }
    return null;
  }

  /* ---------- integer quaternions and the normalized Gram determinant of the Lean modules ---------- */
  const qv = (...a) => a.map(BigInt);
  const qmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const qconj = ([w, x, y, z]) => [w, -x, -y, -z];
  const qdot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0n);
  const qn2 = (a) => qdot(a, a);
  const qnonzero = (a) => a.some((x) => x !== 0n);
  const triad = (a, b, c) => qmul(qmul(a, qconj(b)), c);
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(TWO, barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  /** The pure quaternion (0, v) of an integer vector. */
  const pureQ = (v) => [0n, BigInt(v[0]), BigInt(v[1]), BigInt(v[2])];
  const Q_ONE = qv(1, 0, 0, 0),
    P_HALF = qv(1, 1, 0, 0),
    Q_HALF = qv(1, 0, 1, 0);
  const GRAM_QUARTER = detGram3(Q_ONE, P_HALF, Q_HALF);
  /** detGram3 of three nonzero integer 3-vectors (as pure quaternions). */
  const gram3 = (a, b, c) => detGram3(pureQ(a), pureQ(b), pureQ(c));
  /** The three-anchor formula with integer vectors, and the cofactor determinant of their Gram matrix. */
  const idot = (a, b) => a.reduce((s, x, i) => s + BigInt(x) * BigInt(b[i]), 0n);
  function threeAnchor(u, v, w) {
    const uu = idot(u, u),
      vv = idot(v, v),
      ww = idot(w, w),
      uv = idot(u, v),
      uw = idot(u, w),
      vw = idot(v, w);
    const formula = uu * vv * ww + 2n * uv * uw * vw - uu * vw * vw - vv * uw * uw - ww * uv * uv;
    const G = [
      [uu, uv, uw],
      [uv, vv, vw],
      [uw, vw, ww]
    ];
    const cof = G[0][0] * (G[1][1] * G[2][2] - G[1][2] * G[2][1]) - G[0][1] * (G[1][0] * G[2][2] - G[1][2] * G[2][0]) + G[0][2] * (G[1][0] * G[2][1] - G[1][1] * G[2][0]);
    return { formula, cof, norms: uu * vv * ww };
  }

  /* ---------- the qubit: rational 2 × 2 complex matrices, projectors (I + r·σ)/2 and the triple Bargmann trace ---------- */
  const cq = (re, im = ZERO) => [re, im];
  const cadd = (a, b) => [plus(a[0], b[0]), plus(a[1], b[1])];
  const cmul = (a, b) => [minus(times(a[0], b[0]), times(a[1], b[1])), plus(times(a[0], b[1]), times(a[1], b[0]))];
  const mmul = (A, B) => [0, 1].map((i) => [0, 1].map((j) => cadd(cmul(A[i][0], B[0][j]), cmul(A[i][1], B[1][j]))));
  /** qubitProjector(r) = (I + r·σ)/2 for a rational Bloch vector r. */
  const projQ = ([x, y, z]) => [
    [cq(quo(plus(ONE, z), TWO)), cq(quo(x, TWO), quo(minus(ZERO, y), TWO))],
    [cq(quo(x, TWO), quo(y, TWO)), cq(quo(minus(ONE, z), TWO))]
  ];
  const tripleBargmann = (r1, r2, r3) => {
    const M = mmul(mmul(projQ(r1), projQ(r2)), projQ(r3));
    return cadd(M[0][0], M[1][1]);
  };
  const ctext = ([re, im]) => {
    const i = isZero(im) ? '' : `${cmp(im, ZERO) < 0 ? ' − ' : ' + '}${fstr(cmp(im, ZERO) < 0 ? minus(ZERO, im) : im)}i`;
    return fstr(re) + i;
  };
  const vq = (v) => v.map((x) => (Array.isArray(x) ? x : whole(x)));
  const qdot3 = (a, b) => sumQ(a.map((x, i) => times(x, b[i])));
  const qcross3 = (a, b) => [minus(times(a[1], b[2]), times(a[2], b[1])), minus(times(a[2], b[0]), times(a[0], b[2])), minus(times(a[0], b[1]), times(a[1], b[0]))];
  /** S = 1 + a·b + b·c + c·a and D = a·(b × c) of shortest_gate_triangle_holonomy, with fractions. */
  const triangleSD = (a, b, c) => ({ S: sumQ([ONE, qdot3(a, b), qdot3(b, c), qdot3(c, a)]), D: qdot3(a, qcross3(b, c)) });

  /* ---------- card 1: the path spectrum on the octant ---------- */
  const E = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ];
  const apexAt = (el) => [cs(el) / SQ2, cs(el) / SQ2, sn(el)];
  /** Length and arc-length clock rate for e₁ → apex → e₂, detGram3 = sin² el, and signed solid angle
      and Berry phase for the loop e₁ → e₂ → apex → e₁. */
  function pathGeom(el) {
    const c = cs(el),
      s = sn(el),
      om = 2 * Math.atan2(s, 1 + SQ2 * c),
      len = 2 * Math.acos(clamp(c / SQ2, -1, 1));
    return { el, apex: apexAt(el), omega: om, berry: -om / 2, len, rate: PI / 2 / len, gram: s * s, tanHalf: s / (1 + SQ2 * c) };
  }
  const TAN_TEXT = ['0', '1/7', '2 − √3', '√6 − 2', '1'],
    TAN_VAL = [0, 1 / 7, 2 - Math.sqrt(3), Math.sqrt(6) - 2, 1],
    OMEGA_TEXT = ['0', '2 arctan(1/7)', 'π/6', '2 arctan(√6 − 2)', 'π/2'],
    BERRY_TEXT = ['0', '−arctan(1/7)', '−π/12', '−arctan(√6 − 2)', '−π/4'];
  const APEX = [
    [1, 0],
    [2, 1],
    [1, 1],
    [1, 2],
    [0, 1]
  ].map(([q, p], k) => {
    const v = [q, q, p],
      tax = Qf(p * p, 2 * q * q + p * p),
      gram = gram3(E[0], v, E[1]),
      el = Math.atan2(p, q * SQ2),
      an = threeAnchor(E[0], v, E[1]),
      doubled = triad(pureQ(v), pureQ(E[0]), pureQ(v));
    // the floating-point geometry first: its gram (sin² el) gives way to the exact fraction below
    return {
      ...pathGeom(el),
      k,
      q,
      p,
      v,
      label: `[${q}:${q}:${p}]`,
      tax,
      gram,
      ok: equal(tax, gram),
      nonneg: cmp(gram, ZERO) >= 0,
      el,
      anchor: { formula: an.formula, cof: an.cof, ok: an.formula === an.cof, normalized: equal(frac(an.formula, an.norms), gram) },
      doubled: doubled.slice(1),
      doubledZero: qnonzero(doubled) && isZero(gram3(E[0], v, doubled.slice(1).map(Number))),
      tanOk: abs(pathGeom(el).tanHalf - TAN_VAL[k]) < TINY
    };
  });
  const APEX_EL = APEX.map((s) => s.el);
  /** Parallel transport of the tangent vector v along the great arc from a to c (unit vectors): n + 1 samples { P, V }. */
  function legTransport(a, c, v, n) {
    const w = Math.acos(clamp(dot(a, c), -1, 1)),
      N = unit(cross(a, c)),
      T0 = unit(sub(c, scale(a, dot(a, c)))),
      al = dot(v, T0),
      be = dot(v, N),
      out = [];
    for (let i = 0; i <= n; i++) {
      const s = (w * i) / n,
        P0 = add(scale(a, cs(s)), scale(T0, sn(s))),
        T = add(scale(a, -sn(s)), scale(T0, cs(s)));
      out.push({ P: P0, V: add(scale(T, al), scale(N, be)) });
    }
    return out;
  }
  /** Transport of e₃ (tangent at e₁) round e₁ → e₂ → apex → e₁, and the signed turn about the outward normal e₁. */
  function loopTransport(apex, n = 5) {
    const legs = [
      [E[0], E[1]],
      [E[1], apex],
      [apex, E[0]]
    ];
    let v = E[2];
    const pts = [];
    for (const [a, c] of legs) {
      if (norm(sub(a, c)) < 0.000001) continue;
      const seg = legTransport(a, c, v, n);
      pts.push(...(pts.length ? seg.slice(1) : seg));
      v = seg[seg.length - 1].V;
    }
    return { pts, end: v, turn: Math.atan2(dot(cross(E[2], v), E[0]), dot(E[2], v)) };
  }
  const HOLONOMY = APEX.map((s) => loopTransport(s.apex).turn);
  /* the Bargmann traces of explicit_qubit_orientation, and S, D of the pole loop and of the rational apex (2, 2, 1)/3 */
  const BARG = (() => {
    const e = E.map(vq),
      negE2 = vq([0, -1, 0]),
      b221 = [Qf(2, 3), Qf(2, 3), Qf(1, 3)];
    const lean1 = tripleBargmann(e[2], e[0], e[1]),
      lean2 = tripleBargmann(e[2], e[0], negE2);
    const loops = [
      { name: 'e₁ → e₂ → e₃', a: e[0], b: e[1], c: e[2] },
      { name: 'e₁ → e₂ → [2:2:1]', a: e[0], b: e[1], c: b221 }
    ].map((l) => {
      const { S, D } = triangleSD(l.a, l.b, l.c),
        rhs = times(times(times(TWO, plus(ONE, qdot3(l.a, l.b))), plus(ONE, qdot3(l.b, l.c))), plus(ONE, qdot3(l.c, l.a))),
        tr = tripleBargmann(l.a, l.b, l.c);
      return { name: l.name, S, D, lhs: plus(sq(S), sq(D)), rhs, ok: equal(plus(sq(S), sq(D)), rhs), trace: tr, traceOk: equal(tr[0], quo(S, whole(4))) && equal(tr[1], quo(D, whole(4))), phase: -Math.atan2(fval(D), fval(S)) };
    });
    return { lean1, lean2, ok1: equal(lean1[0], Qf(1, 4)) && equal(lean1[1], Qf(1, 4)), ok2: equal(lean2[0], Qf(1, 4)) && equal(lean2[1], Qf(-1, 4)), loops };
  })();
  /* a 0-cochain (the reading on e₁) cannot tell the paths apart: its edge differences add up to −1 along every path and
     to 0 round every loop (sum_d0, sum_d0_loop); the Berry phase of the loop does tell them apart */
  const COCHAIN = (() => {
    const f = (v) => kapQ(pureQ(v), pureQ(E[0])),
      d0 = (x, y) => minus(f(y), f(x));
    return APEX.map((s) => ({
      label: s.label,
      path: plus(d0(E[0], s.v), d0(s.v, E[1])),
      loop: sumQ([d0(E[0], E[1]), d0(E[1], s.v), d0(s.v, E[0])]),
      ends: d0(E[0], E[1])
    }));
  })();

  /* ---------- card 2: the attention clock well ---------- */
  const KAPS = [ZERO, Qf(1, 5), Qf(1, 3), HALF, Qf(4, 5)],
    KAPF = KAPS.map(fval);
  const WELL_W = 0.42,
    DEPTH = 0.9,
    SHEET = 1.36,
    PULL_G = 0.6,
    DRAG = 3.5,
    X_START = -1.3,
    Y_STARTS = [-1.15, -0.85, -0.6, -0.38, -0.18, 0.18, 0.38, 0.6, 0.85, 1.15];
  const kappaAt = (K, x, y) => K / (1 + (x * x + y * y) / (WELL_W * WELL_W));
  const sheetZ = (K, x, y) => -DEPTH * kappaAt(K, x, y);
  /** Ten paths shot in at unit speed from x = −1.3: RK4 for a = 0.6∇κ − 3.5κv; free once |x| or |y| passes 1.36. */
  const pathCache = new Map();
  function wellPaths(K) {
    const key = K.toFixed(6);
    if (pathCache.has(key)) return pathCache.get(key);
    const grad = (x, y) => {
      const d = 1 + (x * x + y * y) / (WELL_W * WELL_W),
        f = (-2 * K) / (WELL_W * WELL_W) / (d * d);
      return [f * x, f * y];
    };
    const acc = (s) => {
      const [gx, gy] = grad(s[0], s[1]),
        k = kappaAt(K, s[0], s[1]);
      return [s[2], s[3], PULL_G * gx - DRAG * k * s[2], PULL_G * gy - DRAG * k * s[3]];
    };
    const dt = 0.01,
      out = Y_STARTS.map((y0) => {
        let s = [X_START, y0, 1, 0];
        const pts = [[s[0], s[1]]];
        let free = false;
        for (let i = 1; i <= 500; i++) {
          const k1 = acc(s),
            k2 = acc(s.map((v, j) => v + (dt / 2) * k1[j])),
            k3 = acc(s.map((v, j) => v + (dt / 2) * k2[j])),
            k4 = acc(s.map((v, j) => v + dt * k3[j]));
          s = s.map((v, j) => v + (dt / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
          if (i % 4 === 0) pts.push([s[0], s[1]]);
          if (abs(s[0]) > SHEET || abs(s[1]) > SHEET) {
            free = true;
            pts.push([clamp(s[0], -SHEET, SHEET), clamp(s[1], -SHEET, SHEET)]);
            break;
          }
        }
        return { y0, pts, captured: !free, end: s };
      });
    if (pathCache.size > 400) pathCache.clear();
    pathCache.set(key, out);
    return out;
  }
  /** [p:q] with κ(p, q) = q²/(p² + q²) equal to k, searched over 0 ≤ p, q ≤ 6; null when there is none. */
  function kappaPQ(k) {
    for (let q = 0; q <= 6; q++) for (let p = 0; p <= 6; p++) if ((p || q) && equal(Qf(q * q, p * p + q * q), k)) return [p, q];
    return null;
  }
  /* the FRACTRAN program [3/2, 5/2] of the comparison budget: 30 units, the first rule always has priority */
  const PROG2 = [
    [3n, 2n],
    [5n, 2n]
  ];
  const BUDGET = 30;
  /** The first rule whose denominator divides n: its index and the next number, or null (the step function). */
  function fstep(prog, n) {
    for (let i = 0; i < prog.length; i++) if (n % prog[i][1] === 0n) return { rule: i, m: (n / prog[i][1]) * prog[i][0] };
    return null;
  }
  /** The relation Step(prog, n, m): some rule fires on n, every earlier rule does not, and m is its result. */
  const stepRel = (prog, n, m) => prog.some(([a, b], i) => n % b === 0n && (n / b) * a === m && prog.slice(0, i).every(([, d]) => n % d !== 0n));
  const runF = (prog, k, n) => {
    let x = n;
    for (let i = 0; i < k; i++) {
      const s = fstep(prog, x);
      if (!s) break;
      x = s.m;
    }
    return x;
  };
  const valuation = (n, p) => {
    let k = 0;
    while (n > 0n && n % p === 0n) {
      n /= p;
      k++;
    }
    return k;
  };
  const FR = (() => {
    const start = 2n ** BigInt(BUDGET);
    const stations = KAPS.map((k) => {
      const steps = Number(times(k, whole(BUDGET))[0]),
        n = runF(PROG2, steps, start);
      return { steps, n, two: valuation(n, 2n), three: valuation(n, 3n), five: valuation(n, 5n) };
    });
    let iffOk = 0,
      detOk = 0,
      x = start;
    for (let i = 0; i < BUDGET; i++) {
      const s = fstep(PROG2, x);
      if (s && stepRel(PROG2, x, s.m)) iffOk++;
      // no other candidate m is related to x: the m of the second rule is not (the first one has priority)
      const other = (x / PROG2[1][1]) * PROG2[1][0];
      if (s && !(other !== s.m && stepRel(PROG2, x, other))) detOk++;
      x = s ? s.m : x;
    }
    const end = runF(PROG2, BUDGET, start),
      halted = !fstep(PROG2, end),
      stable = range(5).filter((e) => runF(PROG2, BUDGET + e + 1, start) === end).length;
    return { start, stations, iffOk, detOk, end, endThree: valuation(end, 3n), halted, stable };
  })();
  /** The second-order jet of κ = 1/(1 + x²) at x, in ℚ[η]/(η³): the inverse of ⟨1 + x², 2x, 1⟩. */
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const JET1 = jinv([plus(ONE, sq(ONE)), times(TWO, ONE), ONE]);
  const WELL = KAPS.map((k, i) => {
    const g00 = minus(ONE, k),
      pq = kappaPQ(k),
      red2 = isZero(k) ? null : quo(times(whole(4), minus(ONE, k)), minus(whole(4), k)),
      paths = wellPaths(KAPF[i]);
    return {
      k,
      g00,
      budget: plus(k, g00),
      pq,
      spreadOk: pq ? equal(plus(Qf(pq[1] * pq[1], pq[0] ** 2 + pq[1] ** 2), Qf(pq[0] * pq[0], pq[0] ** 2 + pq[1] ** 2)), ONE) : null,
      red2,
      redOk: red2 ? cmp(red2, ZERO) > 0 && cmp(red2, ONE) < 0 : null,
      captured: paths.filter((p) => p.captured).length,
      jet: JET1.map((j) => times(k, j)),
      fr: FR.stations[i]
    };
  });

  /* ---------- card 3: hierarchical attention and the e₃ escape ---------- */
  const PULL = Qf(3, 5),
    LOCAL = Qf(1, 5),
    B3 = [ZERO, Qf(1, 4), HALF, Qf(3, 4)];
  const canEscapeSpatialGravity = (local, borrow, pull) => cmp(plus(local, borrow), pull) > 0;
  /** The arch a borrow pays for: the highest station of the spectrum whose tax Δκ₃ does not exceed b₃. */
  const archFor = (b) => APEX.reduce((best, s) => (cmp(s.tax, b) <= 0 ? s : best), APEX[0]);
  const ESC = B3.map((b, k) => {
    const drive = plus(LOCAL, b),
      arch = archFor(b);
    return { k, b, drive, can: canEscapeSpatialGravity(LOCAL, b, PULL), reach: quo(drive, times(TWO, PULL)), arch, tax: arch.tax, paid: cmp(arch.tax, b) <= 0 };
  });
  const ESC_EL = ESC.map((e) => e.arch.el);
  const THRESHOLD = minus(PULL, LOCAL);

  /* ---------- card 4: the cosine iteration and the rational lock ---------- */
  const THETA_STAR = (() => {
    let t = 0.7;
    for (let i = 0; i < 200; i++) t = cs(t);
    return t;
  })();
  const SIN_STAR = sn(THETA_STAR);
  const KSTAR = HALF;
  const involution = (k) => minus(ONE, k);
  const canAlterRootTimeGravity = (outer = ZERO, kStar = KSTAR) => cmp(outer, kStar) > 0;
  const ITER_N = 10;
  const iterate = (t0, n) => {
    const out = [t0];
    for (let i = 0; i < n; i++) out.push(cs(out[i]));
    return out;
  };
  const STARTS = [
    { t0: 0, phi: 200 * DEG, col: 'magenta', name: '0' },
    { t0: 1.2, phi: 300 * DEG, col: 'magenta', name: '1.2' },
    { t0: PI / 2, phi: 40 * DEG, col: 'violet', name: 'π/2', escape: true },
    { t0: Math.atan(1 / SQ2), phi: 120 * DEG, col: 'violet', name: 'arctan(1/√2)', escape: true }
  ].map((s) => ({ ...s, orbit: iterate(s.t0, ITER_N) }));
  const COBWEB_STARTS = [0, 1, 2];
  const BOUND = (() => {
    let ok = 0,
      all = 0,
      worst = 0;
    for (const s of STARTS)
      for (let n = 0; n + 2 <= ITER_N; n++) {
        all++;
        const err = abs(s.orbit[n + 2] - THETA_STAR),
          b = sn(1) ** n * (1 - THETA_STAR);
        if (err <= b + TINY) ok++;
        worst = Math.max(worst, err / b);
      }
    const far = iterate(0.3, 40),
      ratio = (far[31] - THETA_STAR) / (far[30] - THETA_STAR);
    return { ok, all, worst, ratio, ratioDev: abs(ratio + SIN_STAR), fixedDev: abs(cs(THETA_STAR) - THETA_STAR) };
  })();
  const LOCK4 = {
    kstar: KSTAR,
    fixed: equal(involution(KSTAR), KSTAR),
    cycle: [Qf(1, 5), involution(Qf(1, 5)), involution(involution(Qf(1, 5)))],
    waist: { kappa: Qf(1, 2), spread: Qf(1, 2), sum: plus(Qf(1, 2), Qf(1, 2)) },
    axis: APEX[2].gram,
    axisReadings: E.map((e) => kapQ(pureQ([1, 1, 1]), pureQ(e))),
    outer: ZERO,
    alter: canAlterRootTimeGravity(ZERO, KSTAR)
  };

  /* ---------- card 5: the twisted diagonal of a finite catalog and of the root table ---------- */
  const ROW_NAMES = ['a₁', 'a₂', 'a₃', 'a₀'];
  const fFlip = (y) => minus(ONE, y);
  const SUB = [
    [0, 1, 1, 0],
    [1, 1, 0, 0],
    [0, 0, 0, 1],
    [1, 0, 1, 1]
  ].map((r) => r.map((x) => whole(x)));
  const hq = (x) => (x === 0.5 ? HALF : whole(x));
  const ROOT = [
    [1, 0.5, 0, 0],
    [0.5, 0, 1, 1],
    [0, 1, 0.5, 1],
    [0, 1, 0.5, 0.5]
  ].map((r) => r.map(hq));
  const twisted = (T, f = fFlip) => T.map((row, a) => f(T[a][a]));
  const sameRow = (r, s) => r.every((x, i) => equal(x, s[i]));
  const deficits = (T, f = fFlip) => {
    const d = twisted(T, f);
    return T.map((row) => row.filter((x, i) => !equal(x, d[i])).length);
  };
  const landingRow = (T, f = fFlip) => {
    const d = twisted(T, f);
    return T.findIndex((row) => sameRow(row, d));
  };
  const isEscaped = (T, f = fFlip) => landingRow(T, f) < 0;
  const TABLES = (() => {
    const subD = deficits(SUB),
      rootD = deficits(ROOT),
      land = landingRow(ROOT);
    // every 3 × 3 and 4 × 4 table over {0, 1} escapes under the flip (f has no fixed point on {0, 1})
    const bitTables = (n) => {
      let esc = 0;
      const all = 2 ** (n * n);
      for (let m = 0; m < all; m++) {
        const bit = (i, j) => (m >> (i * n + j)) & 1;
        let lands = false;
        for (let r = 0; r < n && !lands; r++) {
          let same = true;
          for (let c = 0; c < n && same; c++) if (bit(r, c) !== 1 - bit(c, c)) same = false;
          lands = same;
        }
        if (!lands) esc++;
      }
      return { all, esc };
    };
    // every 2 × 2 table over {0, 1/2, 1}: whenever a row lands, its diagonal cell is the fixed point 1/2
    const VALS = [ZERO, HALF, ONE];
    let lands = 0,
      fixedOk = 0;
    for (let m = 0; m < 81; m++) {
      const T = [
        [VALS[m % 3], VALS[Math.floor(m / 3) % 3]],
        [VALS[Math.floor(m / 9) % 3], VALS[Math.floor(m / 27) % 3]]
      ];
      const a = landingRow(T);
      if (a >= 0) {
        lands++;
        if (equal(fFlip(T[a][a]), T[a][a]) && equal(T[a][a], HALF)) fixedOk++;
      }
    }
    // Lean (4): f₀ = id on Bool and g₀ = the constant true on Unit is not escaped
    const id = (y) => y,
      g0 = [[ONE]];
    return {
      sub: { twisted: twisted(SUB), deficits: subD, escaped: isEscaped(SUB), minDeficit: Math.min(...subD) },
      root: { twisted: twisted(ROOT), deficits: rootD, escaped: isEscaped(ROOT), landing: land, fixed: land >= 0 ? ROOT[land][land] : null, fixedOk: land >= 0 && equal(fFlip(ROOT[land][land]), ROOT[land][land]) },
      bits3: bitTables(3),
      bits4: bitTables(4),
      halves: { all: 81, lands, fixedOk },
      unit: { escaped: isEscaped(g0, id) }
    };
  })();
  /* quaternion_fractran_order_separation: the gate conj(ψ_Y) with denominator 5 tells ψ_X ψ_Y from ψ_Y ψ_X */
  const ORDER = (() => {
    const X = qv(1, 2, 0, 0),
      Y = qv(1, 0, 2, 0),
      XY = qmul(X, Y),
      YX = qmul(Y, X),
      A = qconj(Y),
      xa = qmul(XY, A),
      ya = qmul(YX, A);
    const div5 = (q) => q.every((x) => x % 5n === 0n);
    return { XY, YX, n2: [qn2(XY), qn2(YX)], stepXY: div5(xa) && xa.every((x, i) => x / 5n === X[i]), enabledYX: div5(ya), xa, ya };
  })();

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['berry', 'well', 'escape', 'funnel', 'lock'];
  const RAILS = {
    berry: { max: 4, rate: 0.7 },
    well: { max: 4, rate: 0.8 },
    escape: { max: 3, rate: 0.6 },
    funnel: { max: ITER_N, rate: 1.8 },
    lock: { max: 4, rate: 0.7 }
  };
  const STILL = { berry: 2, well: 4, escape: 2, funnel: ITER_N, lock: 4 };
  const FRESH = () => ({ at: { ...STILL }, start: 0 });
  const state = { scene: 'berry', ...FRESH(), lens: 0, cam: 'panorama', from: null, blend: 1 };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  const lerpAt = (arr, { k, f }) => lerp(arr[k], arr[Math.min(k + 1, arr.length - 1)], f);
  /** The angle θ of an orbit at the rail value v: the iterates at whole steps, linear in between. */
  const orbitAt = (s, v) => lerpAt(s.orbit, split(v, ITER_N));
  const phiAt = (s, v) => s.phi + v * 50 * DEG;
  /** Everything the page shows of a state. */
  function compute(s) {
    const sb = split(s.at.berry, RAILS.berry.max),
      sw = split(s.at.well, RAILS.well.max),
      se = split(s.at.escape, RAILS.escape.max),
      sf = split(s.at.funnel, RAILS.funnel.max),
      sl = split(s.at.lock, RAILS.lock.max);
    const K = lerpAt(KAPF, sw),
      b = s.at.escape / 4,
      main = STARTS[COBWEB_STARTS[s.start] || 0],
      theta = orbitAt(main, s.at.funnel),
      geoE = pathGeom(lerpAt(ESC_EL, se));
    const paths = wellPaths(K);
    return {
      berry: { v: s.at.berry, ...sb, st: sb.f ? null : APEX[sb.k], ...pathGeom(lerpAt(APEX_EL, sb)) },
      well: { v: s.at.well, ...sw, K, st: sw.f ? null : WELL[sw.k], paths, captured: paths.filter((p) => p.captured).length },
      escape: { v: s.at.escape, ...se, b, drive: 0.2 + b, can: se.f ? b > 0.4 : ESC[se.k].can, reach: (0.2 + b) / 1.2, st: se.f ? null : ESC[se.k], geo: geoE },
      funnel: { v: s.at.funnel, ...sf, main, theta, err: abs(theta - THETA_STAR), maxErr: Math.max(...STARTS.map((x) => abs(orbitAt(x, s.at.funnel) - THETA_STAR))) },
      lock: { v: s.at.lock, ...sl, row: Math.min(3, sl.k), lift: ease(clamp(s.at.lock - 3, 0, 1)), locked: s.at.lock > 4 - TINY }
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
    'octant-short-vs-long-berry-path-spectrum': { scene: 'berry', cam: 'panorama', play: true, still: STILL.berry },
    'attention-choice-as-gravitational-clock-well': { scene: 'well', cam: 'panorama', play: true, still: STILL.well },
    'hierarchical-attention-orthogonal-escape': { scene: 'escape', cam: 'panorama', play: true, still: STILL.escape },
    'root-attention-no-exterior-theta-funnel': { scene: 'funnel', cam: 'panorama', play: true, still: STILL.funnel },
    'psi-self-application-lawvere-fixed-point-lock': { scene: 'lock', cam: 'panorama', play: true, still: STILL.lock }
  };
  const DEFAULT = 'octant-short-vs-long-berry-path-spectrum';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer of each scene, and the pitch of its three views. */
  const AZ_OF = { berry: 45 * DEG, well: -58 * DEG, escape: 40 * DEG, funnel: -35 * DEG, lock: -72 * DEG };
  const PITCH = { berry: [0.5, 0.12, 1.15], well: [0.62, 0.18, 1.2], escape: [0.42, 0.1, 1.1], funnel: [0.72, 0.22, 1.3], lock: [0.6, 0.22, 1.25] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ: R then points to θ + 90°. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(AZ_OF[scene]) + [0, 0.5, 0][i], PITCH[scene][i], 1];
  }
  const START = camFor('berry', 'panorama');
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
  /** The far hemisphere of a sphere about the view direction: an opaque inner wall, rebuilt from the camera each frame. */
  function farBowl(key, c, r, a, tint = 0.2, nu = 18, nv = 64) {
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
  /** The spherical triangle with corners A, B, C, as a map of the unit square (u = 0 is the corner A). */
  const triPt = (A, B, C) => (u, v) => unit(add(scale(A, 1 - u), scale(add(scale(B, 1 - v), scale(C, v)), u)));
  /** The opaque cap of the octant, its three walls and the ink axes. */
  function octantCell(key, a, cap = 0.3) {
    surf(key + '-cap', (u, v) => scale(triPt(E[0], E[1], E[2])(u, v), 0.997), { u: [0, 1], v: [0, 1], nu: 24, nv: 24, colors: [P.stage, P.violet], range: [0, 1], value: () => cap, grid: { every: [4, 4], alpha: 0.14, color: P.ink } }, a);
    const OTHER = [
      [1, 2],
      [2, 0],
      [0, 1]
    ];
    for (let i = 0; i < 3; i++) {
      const [j, k] = OTHER[i];
      surf(`${key}-f${i}`, (r, q) => add(scale(E[j], r * cs(q)), scale(E[k], r * sn(q))), { u: [0, 0.996], v: [0, PI / 2], nu: 5, nv: 12, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.2, grid: { every: [2, 4], alpha: 0.1, color: P.ink } }, a);
    }
    for (let i = 0; i < 3; i++) sc.arrow(scale(E[i], 1.03), scale(E[i], 1.3), { color: P.ink, width: 1.6, headSize: 9, alpha: 0.8 * a });
  }
  /** The great-arc path e₁ → apex → e₂ at radius r, with n samples per leg. */
  const pathPts = (apex, n = 36, r = 1.01) => [...arcPts(E[0], apex, n, r), ...arcPts(apex, E[1], n, r).slice(1)];

  /* ---------- card 1: the path spectrum ---------- */
  function drawBerry(m, a) {
    if (a < 0.01) return;
    const g = m.berry;
    farBowl('b-bowl', C0, 1, a, 0.12, 14, 52);
    glass('b-glass', C0, 1, a);
    octantCell('b-cell', a, 0.3);
    // the Berry sector bounded by e₁ → e₂ → apex → e₁, shaded violet
    if (g.el > 0.01) surf('b-sector', (u, v) => scale(triPt(g.apex, E[1], E[0])(u, v), 1.002), { u: [0, 1], v: [0, 1], nu: 16, nv: 16, color: P.violet, alpha: 0.55, occlude: false }, a);
    // the five stations and, faint, the paths through the other four
    APEX.forEach((s) => {
      sc.bead(scale(unit(s.v), 1.014), { color: P.ink, r: 3.4, alpha: a, key: 'b-st' + s.k });
      if (g.st && s.k === g.st.k) return;
      if (s.k > 0 && s.k < 4) sc.line(pathPts(unit(s.v), 24, 1.005), { color: P.ink, width: 1, dash: [3, 4], alpha: 0.35 * a });
    });
    tube('b-floor', arcPts(E[0], E[1], 48, 1.007), P.cyan, 0.012, a, 0.35);
    tube('b-pole', [...arcPts(E[0], E[2], 40, 1.009), ...arcPts(E[2], E[1], 40, 1.009).slice(1)], P.magenta, 0.012, a, 0.35);
    if (g.el > 0.004 && g.el < PI / 2 - 0.004) tube('b-path', pathPts(g.apex, 36, 1.013), P.violet, 0.013, a, 0.4);
    // ink tangent vectors carried round e₁ → e₂ → apex → e₁, starting along e₃ (dashed) and coming back turned by Ω
    const tr = loopTransport(g.apex, 4);
    tr.pts.forEach((q, i) => {
      if (i === 0 || i === tr.pts.length - 1) return;
      const base = scale(q.P, 1.016);
      sc.arrow(base, add(base, scale(q.V, 0.17)), { color: P.ink, width: 1.4, headSize: 6, alpha: 0.7 * a });
    });
    const e1 = scale(E[0], 1.016);
    sc.line([e1, add(e1, scale(E[2], 0.3))], { color: P.ink, width: 1.6, dash: [4, 3], alpha: 0.9 * a });
    sc.arrow(e1, add(e1, scale(tr.end, 0.3)), { color: P.ink, width: 2.4, headSize: 10, alpha: a });
  }

  /* ---------- card 2: the clock sheet and the attention well ---------- */
  const NODES = [[0, 0], ...range(6).map((i) => [0.13 * cs((i * TAU) / 6), 0.13 * sn((i * TAU) / 6)])];
  function drawWell(m, a) {
    if (a < 0.01) return;
    const g = m.well,
      K = g.K,
      span = (u) => lerp(-SHEET, SHEET, u);
    surf(
      'w-sheet',
      (u, v) => {
        const x = span(u),
          y = span(v);
        return [x, y, sheetZ(K, x, y)];
      },
      { u: [0, 1], v: [0, 1], nu: 46, nv: 46, colors: [P.stage, P.violet], range: [0, 1], value: (u, v) => 0.16 + 0.8 * kappaAt(K, span(u), span(v)), grid: { every: [3, 3], alpha: 0.26, color: P.ink } },
      a
    );
    // the ring x = r/w = 1, where the well has value κ_attn/2
    if (K > 0.004) sc.line(sample(72, (t) => [WELL_W * cs(TAU * t), WELL_W * sn(TAU * t), sheetZ(K, WELL_W, 0) + 0.01]), { color: P.ink, width: 1.2, dash: [4, 4], alpha: 0.7 * a });
    // +∇κ = −∇g₀₀: inward arrows on the sheet, longer for a deeper well
    if (K > 0.004)
      for (let i = 0; i < 8; i++) {
        const t = (i * TAU) / 8 + TAU / 16,
          r0 = 0.86,
          r1 = r0 - 0.42 * K,
          p0 = [r0 * cs(t), r0 * sn(t), 0],
          p1 = [r1 * cs(t), r1 * sn(t), 0];
        p0[2] = sheetZ(K, p0[0], p0[1]) + 0.015;
        p1[2] = sheetZ(K, p1[0], p1[1]) + 0.015;
        sc.arrow(p0, p1, { color: P.ink, width: 1.5, headSize: 7, alpha: 0.75 * a });
      }
    // the paths: cyan when free, magenta when captured
    g.paths.forEach((p, i) => {
      const pts = p.pts.map(([x, y]) => [x, y, sheetZ(K, x, y) + 0.014]);
      tube('w-path' + i, pts, p.captured ? P.magenta : P.cyan, 0.0085, a, 0.3);
      sc.bead(pts[0], { color: P.ink, r: 2.6, alpha: 0.8 * a, key: 'w-src' + i });
    });
    // the magenta density kernel where the captured paths end, wider the more of them there are
    if (g.captured > 0) {
      const rk = 0.07 + 0.014 * g.captured;
      surf('w-kernel', (u, v) => {
        const x = rk * u * cs(TAU * v),
          y = rk * u * sn(TAU * v);
        return [x, y, sheetZ(K, x, y) + 0.008];
      }, { u: [0, 1], v: [0, 1], nu: 4, nv: 28, color: P.magenta, alpha: 0.55, occlude: false }, a);
    }
    NODES.forEach(([x, y], i) => sc.bead([x, y, sheetZ(K, x, y) + 0.02], { color: P.ink, r: i ? 3.2 : 4.4, alpha: a, key: 'w-node' + i }));
    // The rim dial marks the coordinate interval and the well dial shows its remaining model budget.
    // The static-metric clock rate appears in the strip plot.
    sc.line([[0, 0, sheetZ(K, 0, 0) + 0.03], add(WELL_CLOCK(K), [0, 0, -CLOCK_R])], { color: P.ink, width: 1.1, dash: [3, 3], alpha: 0.6 * a });
    clockFace('w-clock-well', WELL_CLOCK(K), 1 - K, a);
    clockFace('w-clock-rim', RIM_CLOCK, 1, a);
  }
  const RIM_TURNS = Qf(3, 4),
    CLOCK_R = 0.13,
    RIM_CLOCK = [-1.05, 1.05, 0.2],
    WELL_CLOCK = () => [0, 0, 0.34];
  /** A clock face turned to the viewer: rim, four ticks, and a hand at 3/4 · rate of a turn. */
  function clockFace(key, c, rate, a) {
    const R = cam.R,
      U = cam.U,
      at = (ang, r) => add(c, add(scale(R, r * sn(ang)), scale(U, r * cs(ang))));
    sc.line(sample(48, (t) => at(TAU * t, CLOCK_R)), { color: P.cyan, width: 1.8, alpha: a });
    for (let i = 0; i < 4; i++) sc.line([at((i * PI) / 2, CLOCK_R * 0.76), at((i * PI) / 2, CLOCK_R)], { color: P.cyan, width: 1.4, alpha: a });
    sc.line([c, at(TAU * fval(RIM_TURNS) * rate, CLOCK_R * 0.86)], { color: P.cyan, width: 2.4, alpha: a });
    sc.bead(c, { color: P.cyan, r: 2.6, alpha: a, key: key + '-hub' });
  }

  /* ---------- card 3: the pull of the floor and the e₃ arch ---------- */
  /** The point at the arc-length fraction t of a polyline, and the index before it. */
  function along(pts, t) {
    const lens = [0];
    for (let i = 1; i < pts.length; i++) lens.push(lens[i - 1] + norm(sub(pts[i], pts[i - 1])));
    const target = clamp(t, 0, 1) * lens[lens.length - 1];
    let i = 1;
    while (i < pts.length - 1 && lens[i] < target) i++;
    const u = (target - lens[i - 1]) / (lens[i] - lens[i - 1] || 1);
    return { p: add(pts[i - 1], scale(sub(pts[i], pts[i - 1]), u)), i };
  }
  function drawEscape(m, a) {
    if (a < 0.01) return;
    const g = m.escape,
      geo = g.geo;
    farBowl('e-bowl', C0, 1, a, 0.12, 14, 52);
    glass('e-glass', C0, 1, a);
    octantCell('e-cell', a, 0.26);
    // the pull of the floor: ink arrows along the floor arc, all pointing back to e₁
    for (const deg of [22, 44, 66]) {
      const t = deg * DEG,
        p0 = [cs(t) * 1.012, sn(t) * 1.012, 0],
        T = [sn(t), -cs(t), 0];
      sc.arrow(p0, add(p0, scale(T, 0.2)), { color: P.ink, width: 1.6, headSize: 7, alpha: 0.85 * a });
    }
    sc.line(arcPts(E[0], E[1], 36, 1.006), { color: P.ink, width: 1.1, dash: [5, 4], alpha: 0.6 * a });
    // the borrowed share b₃ of e₃: a violet arrow up the e₃ axis
    if (g.b > 0.004) sc.arrow(scale(E[2], 1.05), scale(E[2], 1.05 + 0.6 * (g.b / 0.75)), { color: P.violet, width: 2.4, headSize: 9, alpha: a });
    // the arch, its sector and the walker
    const pts = pathPts(geo.apex, 40, 1.012);
    if (geo.el > 0.004) {
      tube('e-arch', pts, P.violet, 0.022, a, 0.35);
      surf('e-sector', (u, v) => scale(triPt(geo.apex, E[1], E[0])(u, v), 1.002), { u: [0, 1], v: [0, 1], nu: 14, nv: 14, color: P.violet, alpha: 0.3, occlude: false }, a);
    }
    const walk = (k) => pts.map((p) => scale(p, k));
    if (g.can) {
      tube('e-walk', walk(1.026), P.cyan, 0.009, a, 0.45);
      sc.bead(scale(E[1], 1.03), { color: P.cyan, r: 6.5, alpha: a, key: 'e-arrive' });
    } else {
      const stop = along(walk(1.026), g.reach);
      tube('e-walk', [...walk(1.026).slice(0, stop.i), stop.p], P.magenta, 0.011, a, 0.45);
      sc.bead(stop.p, { color: P.magenta, r: 6, alpha: a, key: 'e-stall' });
      const back = along(walk(1.05), Math.max(0, g.reach - 0.14)).p;
      sc.arrow(scale(stop.p, 1.03), back, { color: P.magenta, width: 2, headSize: 9, alpha: a });
    }
    sc.bead(scale(E[0], 1.024), { color: P.ink, r: 4, alpha: a, key: 'e-start' });
  }

  /* ---------- card 4: the funnel, its spirals and the cobweb plate ---------- */
  const TH_MAX = 1.62,
    RS = 0.95;
  const funnelZ = (th) => 0.55 * (th - THETA_STAR) ** 2 - 0.3;
  const funnelPt = (th, ph, lift = 0) => [RS * th * cs(ph), RS * th * sn(ph), funnelZ(th) + lift];
  const PB4 = basis(yawAt(AZ_OF.funnel), PITCH.funnel[0]);
  const PLATE4 = add(scale(PB4.R, 2.45), scale(PB4.U, 0.12)),
    PS4 = 1.3,
    PR4 = 1.6;
  /** A point (x, y) of the cobweb plate, both in [0, 1.6], lifted towards the viewer of the panorama. */
  const plate4 = (x, y, lift = 0) => add(add(PLATE4, add(scale(PB4.R, (x / PR4 - 0.5) * PS4), scale(PB4.U, (y / PR4 - 0.5) * PS4))), scale(PB4.D, lift));
  /** The spiral of an orbit up to the rail value v: θ as the radius, 50° per iteration, lifted onto the funnel. */
  function spiral(s, v, per = 10) {
    const n = Math.max(1, Math.ceil(v * per));
    return sample(n, (t) => {
      const w = t * v;
      return funnelPt(orbitAt(s, w), phiAt(s, w), 0.024);
    });
  }
  function drawFunnel(m, a) {
    if (a < 0.01) return;
    const g = m.funnel,
      v = g.v;
    surf(
      'f-funnel',
      (u, w) => funnelPt(u * TH_MAX, w * TAU),
      { u: [0, 1], v: [0, 1], nu: 30, nv: 64, colors: [P.stage, P.violet], range: [0, 1], value: (u) => 0.14 + 0.4 * Math.max(0, 1 - abs(u * TH_MAX - THETA_STAR) / 0.9), grid: { every: [3, 8], alpha: 0.22, color: P.ink } },
      a
    );
    tube('f-ring', sample(96, (t) => funnelPt(THETA_STAR, TAU * t, 0.012)), P.cyan, 0.022, a, 0.55);
    STARTS.forEach((s, i) => {
      const col = s.col === 'violet' ? P.violet : P.magenta;
      if (v > 0.001) tube('f-sp' + i, spiral(s, v), col, 0.0085, a, 0.3);
      for (let n = 0; n <= Math.floor(v + TINY); n++) sc.bead(funnelPt(s.orbit[n], phiAt(s, n), 0.03), { color: col, r: n === 0 ? 4.4 : 2.8, alpha: a, key: `f-it${i}-${n}` });
    });
    // the plate: y = cos θ (cyan), y = 1 − κ (violet), the diagonal and the cobweb (ink)
    surf('f-plate', (x, y) => plate4(x * PR4, y * PR4), { u: [-0.05, 1.05], v: [-0.05, 1.05], nu: 4, nv: 4, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.12, grid: { every: [1, 1], alpha: 0.2, color: P.ink } }, a);
    sc.line([plate4(0, 0, 0.01), plate4(PR4, 0, 0.01)], { color: P.ink, width: 1.2, alpha: 0.8 * a });
    sc.line([plate4(0, 0, 0.01), plate4(0, PR4, 0.01)], { color: P.ink, width: 1.2, alpha: 0.8 * a });
    sc.line([plate4(0, 0, 0.012), plate4(PR4, PR4, 0.012)], { color: P.ink, width: 1.1, dash: [4, 4], alpha: 0.7 * a });
    sc.line(sample(60, (t) => plate4(PR4 * t, cs(PR4 * t), 0.014)), { color: P.cyan, width: 2.2, alpha: a });
    sc.line([plate4(0, 1, 0.014), plate4(1, 0, 0.014)], { color: P.violet, width: 2, alpha: a });
    const cyc = [0.2, 0.8];
    sc.line([[cyc[0], cyc[0]], [cyc[0], cyc[1]], [cyc[1], cyc[1]], [cyc[1], cyc[0]], [cyc[0], cyc[0]]].map(([x, y]) => plate4(x, y, 0.016)), { color: P.violet, width: 1.2, dash: [3, 3], alpha: 0.75 * a });
    const orbit = g.main.orbit,
      web = [plate4(orbit[0], 0, 0.018)];
    for (let n = 0; n < Math.floor(v + TINY); n++) {
      web.push(plate4(orbit[n], orbit[n + 1], 0.018));
      web.push(plate4(orbit[n + 1], orbit[n + 1], 0.018));
    }
    if (web.length > 1) sc.line(web, { color: P.ink, width: 1.4, alpha: 0.95 * a });
    sc.bead(plate4(THETA_STAR, THETA_STAR, 0.02), { color: P.cyan, r: 5.5, alpha: a, key: 'f-tstar' });
    sc.bead(plate4(0.5, 0.5, 0.02), { color: P.violet, r: 5.5, alpha: a, key: 'f-kstar' });
  }

  /* ---------- card 5: the two tables ---------- */
  const CW = 0.4,
    TAB_X = { sub: -1.15, root: 1.15 };
  const cellXY = (t, a, c) => [TAB_X[t] + (c - 1.5) * CW, (1.5 - a) * CW];
  const barH = (q) => 0.06 + 0.5 * fval(q);
  /** A box of footprint w × w at (x, y) from z0 to z1, as vertices and faces appended to a mesh. */
  function boxInto(mesh, colors, x, y, w, z0, z1, color) {
    const b = mesh.vertices.length,
      h = w / 2;
    for (const z of [z0, z1]) for (const [dx, dy] of [[-h, -h], [h, -h], [h, h], [-h, h]]) mesh.vertices.push([x + dx, y + dy, z]);
    const F = [
      [0, 3, 2, 1],
      [4, 5, 6, 7],
      [0, 1, 5, 4],
      [1, 2, 6, 5],
      [2, 3, 7, 6],
      [3, 0, 4, 7]
    ];
    for (const f of F) {
      mesh.faces.push(f.map((i) => b + i));
      colors.push(color);
    }
  }
  function drawLock(m, a) {
    if (a < 0.01) return;
    const g = m.lock,
      v = g.v,
      cmpRow = clamp(v, 0, 3);
    for (const t of ['sub', 'root']) {
      const T = t === 'sub' ? SUB : ROOT,
        c0 = TAB_X[t];
      surf('l-base-' + t, (u, w) => [c0 + lerp(-0.98, 0.98, u), lerp(-0.98, 0.98, w), 0], { u: [0, 1], v: [0, 1], nu: 4, nv: 4, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.18, grid: { every: [1, 1], alpha: 0.18, color: P.ink } }, a);
      const mesh = { vertices: [], faces: [] },
        colors = [];
      T.forEach((row, r) =>
        row.forEach((q, c) => {
          const [x, y] = cellXY(t, r, c),
            landedRow = t === 'root' && g.locked && r === TABLES.root.landing;
          boxInto(mesh, colors, x, y, 0.3, 0.002, barH(q), landedRow ? P.cyan : r === c ? P.ink : P.violet);
        })
      );
      // the twisted diagonal: a floating row of plates over the compared row (magenta: it escapes; cyan: it lands)
      const d = TABLES[t].twisted,
        yRow = (1.5 - cmpRow) * CW,
        landed = t === 'root',
        zFloat = t === 'sub' ? 0.95 + 0.85 * g.lift : lerp(0.95, 0.62, g.lift);
      // the root diagonal comes down onto row a₀ and, once there, is that row (drawn cyan in the table)
      if (!(landed && g.locked))
        d.forEach((q, c) => {
          const x = c0 + (c - 1.5) * CW;
          boxInto(mesh, colors, x, yRow, 0.26, zFloat, zFloat + 0.03 + 0.5 * fval(q), landed ? P.cyan : P.magenta);
        });
      sc.poly('l-tab-' + t, mesh, { colors, edges: false, alpha: 1 });
      // the compared row: ink outline; the separation deficits: ink rings on the cells that differ from the diagonal
      if (!g.locked) {
        const r = Math.round(cmpRow),
          [, y] = cellXY(t, r, 0);
        sc.line([[c0 - 0.82, y - 0.2, 0.01], [c0 + 0.82, y - 0.2, 0.01], [c0 + 0.82, y + 0.2, 0.01], [c0 - 0.82, y + 0.2, 0.01], [c0 - 0.82, y - 0.2, 0.01]], { color: P.ink, width: 1.4, alpha: 0.8 * a });
        T[r].forEach((q, c) => {
          if (equal(q, d[c])) return;
          const [x, yy] = cellXY(t, r, c);
          sc.ring([x, yy, barH(q) + 0.03], { color: P.ink, r: c === r ? 10 : 7, normal: UP, key: `l-ring-${t}${c}` });
        });
      }
    }
    // the self-application simplex of the root table: the start of row a₀, the start of the diagonal and their meeting cell
    const a0 = TABLES.root.landing;
    const top = (r, c) => [...cellXY('root', r, c), barH(ROOT[r][c]) + 0.04];
    if (g.v > 3 - TINY) {
      const al = clamp(v - 3, 0, 1);
      sc.fan([top(a0, 0), top(0, 0), top(a0, a0)], { fill: P.violet, alpha: 0.32 * al * a, color: P.violet, strokeAlpha: 0.9 * al * a, width: 1.6 });
    }
    if (g.locked) sc.bead(add(top(a0, a0), [0, 0, 0.04]), { color: P.cyan, r: 7, alpha: a, key: 'l-fixed' });
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['OmegaMath 有理曲率', 'OMEGAMATH RATIONAL CURVATURE'],
    ['时钟井与注意力（MODEL）', 'CLOCK WELL & ATTENTION (MODEL)']
  ];
  const SCENE_NAME = {
    berry: [['贝里路径谱 · detGram3 = p²/(2q² + p²)', 'BERRY PATH SPECTRUM · detGram3 = p²/(2q² + p²)'], ['时钟代价 · 绕得越远走得越慢', 'CLOCK TAX · LONGER DETOURS RUN SLOWER']],
    well: [['有理时钟面 · g₀₀ = 1 − κ<sub>attn</sub>', 'RATIONAL CLOCK SHEET · g₀₀ = 1 − κ<sub>attn</sub>'], ['注意力时钟井 · 引力的本体论反转', 'ATTENTION CLOCK WELL · GRAVITY INVERTED']],
    escape: [['e₃ 拱 · Δκ₃ = p²/(2q² + p²)', 'THE e₃ ARCH · Δκ₃ = p²/(2q² + p²)'], ['分级注意力 · A<sup>(1)</sup> &gt; A<sup>(2)</sup>', 'HIERARCHICAL ATTENTION · A<sup>(1)</sup> &gt; A<sup>(2)</sup>']],
    funnel: [['余弦压缩 · θ* 与 κ* = 1/2', 'COSINE CONTRACTION · θ* AND κ* = 1/2'], ['本源时间引力漏斗 · 没有外部', 'ROOT TEMPORAL-GRAVITY FUNNEL · NO EXTERIOR']],
    lock: [['对角逃逸与落地 · f(κ) = 1 − κ', 'DIAGONAL ESCAPE AND LANDING · f(κ) = 1 − κ'], ['自应用锁定 · ψ = ψ(ψ)', 'SELF-APPLICATION LOCK · ψ = ψ(ψ)']]
  };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const subN = (n) => [...String(n)].map((c) => SUBS[Number(c)]).join('');
  const rateText = (st) => (st.k === 0 ? '= 1' : st.k === 4 ? '= 1/2' : approx(st.rate, 4));
  const rel = (can) => (can ? '&gt;' : '&lt;');
  const floorFirstLoop = (apex) => `e₁ → e₂ → ${apex} → e₁`;
  const POLE_LOOP = floorFirstLoop('e₃');
  const POLE_PHASE = [
    `先走底边再经极点返回 ${POLE_LOOP} 有 Ω = π/2、贝里相位 ${BERRY_TEXT[4]}，反向为 +π/4。`,
    `Floor-first loop ${POLE_LOOP} back over the pole. Ω = π/2 and Berry phase ${BERRY_TEXT[4]}. Reverse phase +π/4.`
  ];
  const wellDialText = (g) => g.st
    ? `= ${fstr(times(RIM_TURNS, g.st.g00))}`
    : approx(fval(RIM_TURNS) * (1 - g.K), 3);
  /** The live regime of the scene: the HUD line and the card note both read it. */
  function regimeOf(m) {
    const g = m[state.scene];
    const extra = state.scene === 'funnel' ? '-s' + state.start : '';
    return (g.f ? 'moving' : state.scene[0] + g.k) + extra;
  }
  function keyOf(m, s = state.scene) {
    switch (s) {
      case 'berry': {
        const g = m.berry;
        return g.st ? `detGram3 = ${fstr(g.st.gram)}` : `detGram3 ${approx(g.gram, 3)}`;
      }
      case 'well': {
        const g = m.well;
        return g.st ? `g₀₀ = ${fstr(g.st.g00)}` : `g₀₀ ${approx(1 - g.K, 3)}`;
      }
      case 'escape': {
        const g = m.escape;
        return g.st ? `1/5 + ${fstr(g.st.b)} ${rel(g.st.can)} 3/5` : `b₃ ${approx(g.b, 3)}`;
      }
      case 'funnel': {
        const g = m.funnel;
        return g.f ? `n ${approx(g.v, 2)}` : g.k === 0 ? `θ₀ = ${g.main.name}` : `θ${subN(g.k)} ${approx(g.theta, 4)}`;
      }
      default: {
        const g = m.lock;
        if (g.locked) return 'f(1/2) = 1/2';
        if (g.f) return g.k < 3 ? `${ROW_NAMES[g.k]} → ${ROW_NAMES[g.k + 1]}` : `a₀ → ${L('锁定', 'lock')}`;
        return `${ROW_NAMES[g.row]} · ${TABLES.sub.deficits[g.row]} / ${TABLES.root.deficits[g.row]}`;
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
    if (s === 'berry') {
      const g = m.berry,
        st = g.st;
      if (!st) return L(`顶点在 ${APEX[g.k].label} 与 ${APEX[g.k + 1].label} 之间：detGram3 ${approx(g.gram, 3)}，底边先行闭环 Ω ${approx(g.omega / DEG, 1)}°，贝里相位 ${approx(g.berry, 4)}，时钟率 ${approx(g.rate, 3)}。`, `The apex is between ${APEX[g.k].label} and ${APEX[g.k + 1].label}: detGram3 ${approx(g.gram, 3)}, floor-first loop Ω ${approx(g.omega / DEG, 1)}°, Berry phase ${approx(g.berry, 4)}, clock rate ${approx(g.rate, 3)}.`);
      if (!lens && st.k === 4) return L(...POLE_PHASE);
      if (tiny) return `${st.label} · detGram3 = ${fstr(st.gram)} · Ω = ${OMEGA_TEXT[st.k]}`;
      if (lens) return L(`时钟代价（MODEL）：青色底边长 90°，时钟率 1；品红绕极路径长 180°，时钟率 1/2；紫色路径经过 ${st.label}，长 ${approx(st.len / DEG, 2)}°，时钟率 ${rateText(st)}。`, `Clock tax (MODEL): the cyan floor is 90° long, clock rate 1; the magenta pole detour is 180° long, clock rate 1/2; the violet path through ${st.label} is ${approx(st.len / DEG, 2)}° long, clock rate ${rateText(st)}.`);
      const loop = floorFirstLoop(st.label);
      return L(`紫色路径经过 ${st.label}，detGram3 = ${fstr(st.gram)}。底边先行闭环 ${loop} 有 Ω = ${OMEGA_TEXT[st.k]}，贝里相位 ${BERRY_TEXT[st.k]}。`, `The violet path via ${st.label} has detGram3 = ${fstr(st.gram)}. The floor-first loop ${loop} has Ω = ${OMEGA_TEXT[st.k]} and Berry phase ${BERRY_TEXT[st.k]}.`);
    }
    if (s === 'well') {
      const g = m.well,
        st = g.st;
      if (!st) return L(`焦点 κ<sub>attn</sub> ${approx(g.K, 3)}：井底 g₀₀ ${approx(1 - g.K, 3)}，十条路径中 ${g.captured} 条被捕获。`, `Focus κ<sub>attn</sub> ${approx(g.K, 3)}: g₀₀ ${approx(1 - g.K, 3)} at the bottom, ${g.captured} of ten paths captured.`);
      if (tiny) return `κ<sub>attn</sub> = ${fstr(st.k)} · g₀₀ = ${fstr(st.g00)} · ${st.captured}/10`;
      if (lens)
        return isZero(st.k)
          ? L('引力反转（MODEL）：没有注意力，时钟面是平的，g₀₀ = 1，十条路径都笔直穿过。', 'Gravity inverted (MODEL): no attention, the clock sheet is flat, g₀₀ = 1, and all ten paths go straight through.')
          : L(`引力反转（MODEL）：注意力 κ<sub>attn</sub> = ${fstr(st.k)} 吃掉比较预算，井底 g₀₀ = ${fstr(st.g00)}，静态度规下静止钟的固有时率是 √g₀₀。红移比的平方为 ${fstr(st.red2)}。路径沿 +∇κ<sub>attn</sub> 向内偏折。`, `Gravity inverted (MODEL): attention κ<sub>attn</sub> = ${fstr(st.k)} eats the comparison budget, g₀₀ = ${fstr(st.g00)} at the bottom and a clock at rest under the static metric has proper-time rate √g₀₀. The squared redshift ratio is ${fstr(st.red2)}. The paths bend inward along +∇κ<sub>attn</sub>.`);
      return L(`κ<sub>attn</sub> = ${fstr(st.k)}，g₀₀ = 1 − κ<sub>attn</sub> = ${fstr(st.g00)}，κ<sub>attn</sub> + g₀₀ = 1；十条入射路径中 ${st.captured} 条被捕获。`, `κ<sub>attn</sub> = ${fstr(st.k)}, g₀₀ = 1 − κ<sub>attn</sub> = ${fstr(st.g00)}, κ<sub>attn</sub> + g₀₀ = 1; ${st.captured} of ten incoming paths are captured.`);
    }
    if (s === 'escape') {
      const g = m.escape,
        st = g.st;
      if (!st) return L(`b₃ ${approx(g.b, 3)}：驱动 1/5 + b₃ ${approx(g.drive, 3)}，${g.can ? '已经超过' : '未超过'}拉力 3/5。`, `b₃ ${approx(g.b, 3)}: drive 1/5 + b₃ ${approx(g.drive, 3)} ${g.can ? 'clears' : 'does not clear'} the pull 3/5.`);
      if (tiny) return `b₃ = ${fstr(st.b)} · ${fstr(st.drive)} ${rel(st.can)} 3/5 · ${st.arch.label}`;
      if (lens) return L(`分级注意力（MODEL）：A<sup>(2)</sup> 只在底边上，本层反向注意力 1/5 抵不过拉力 3/5；向 A<sup>(1)</sup> 借 b₃ = ${fstr(st.b)} 的 e₃ 份额${st.can ? '，越过拱到达 e₂。' : '，仍滑回 e₁。'}`, `Hierarchical attention (MODEL): A<sup>(2)</sup> lives on the floor, and its counter-attention 1/5 cannot beat the pull 3/5; borrowing b₃ = ${fstr(st.b)} of e₃ from A<sup>(1)</sup>${st.can ? ', it clears the arch and reaches e₂.' : ', it still slides back to e₁.'}`);
      return st.can
        ? L(`b₃ = ${fstr(st.b)}：1/5 + ${fstr(st.b)} = ${fstr(st.drive)} &gt; 3/5，行者越过拱 e₁ → ${st.arch.label} → e₂，付出 Δκ₃ = ${fstr(st.tax)}。`, `b₃ = ${fstr(st.b)}: 1/5 + ${fstr(st.b)} = ${fstr(st.drive)} &gt; 3/5, and the walker clears the arch e₁ → ${st.arch.label} → e₂ at the price Δκ₃ = ${fstr(st.tax)}.`)
        : L(`b₃ = ${fstr(st.b)}：1/5 + ${fstr(st.b)} = ${fstr(st.drive)} &lt; 3/5，行者只被推到路长的 ${fstr(st.reach)} 处，又滑回 e₁。`, `b₃ = ${fstr(st.b)}: 1/5 + ${fstr(st.b)} = ${fstr(st.drive)} &lt; 3/5, so the walker gets only ${fstr(st.reach)} of the way and slides back to e₁.`);
    }
    if (s === 'funnel') {
      const g = m.funnel;
      if (g.f) return L(`第 ${g.k + 1} 次迭代：θ ${approx(g.theta, 4)}，离 θ* 还有 ${approx(g.err, 4)}。`, `Iteration ${g.k + 1}: θ ${approx(g.theta, 4)}, still ${approx(g.err, 4)} from θ*.`);
      if (tiny) return `n = ${g.k} · θ${subN(g.k)} ${approx(g.theta, 4)} · θ* ${approx(THETA_STAR, 4)}`;
      if (lens) return L(`模型将外部预算设为 0，低于阈值 κ* = 1/2。n = ${g.k} 时四条轨道离 θ* 至多 ${approx(g.maxErr, 4)}。`, `The model sets the outer budget to 0, below the threshold κ* = 1/2. At n = ${g.k} the four orbits are at most ${approx(g.maxErr, 4)} from θ*.`);
      const now = g.k === 0 ? `θ₀ = ${g.main.name}` : `θ${subN(g.k)} ${approx(g.theta, 4)}`;
      return L(`${now}${g.k ? `（θ₀ = ${g.main.name}）` : ''}，离 θ* ${approx(THETA_STAR, 6)} 还有 ${approx(g.err, 4)}；κ ↦ 1 − κ 的不动点 κ* = 1/2 是精确的。`, `${now}${g.k ? ` (θ₀ = ${g.main.name})` : ''}, still ${approx(g.err, 4)} from θ* ${approx(THETA_STAR, 6)}; the fixed point κ* = 1/2 of κ ↦ 1 − κ is exact.`);
    }
    const g = m.lock;
    if (g.f) return g.k < 3 ? L(`扭曲对角正从 ${ROW_NAMES[g.k]} 行移到 ${ROW_NAMES[g.k + 1]} 行。`, `The twisted diagonal is moving from row ${ROW_NAMES[g.k]} to row ${ROW_NAMES[g.k + 1]}.`) : L('目录表的对角正升到外一层，本源表的对角正落到 a₀ 行上。', 'The diagonal of the catalog is rising to the outer level, the diagonal of the root table is coming down onto row a₀.');
    if (tiny) return g.locked ? 'f(g(a₀, a₀)) = g(a₀, a₀) = 1/2' : `${ROW_NAMES[g.row]} · ${TABLES.sub.deficits[g.row]} / ${TABLES.root.deficits[g.row]}`;
    if (g.locked)
      return lens
        ? L('自应用模型中，目录表的扭曲对角逃到外一层 A<sup>(k−1)</sup>。右表的 a₀ 行恰与扭曲对角相同，所得不动格用 ψ = ψ(ψ) 表示。', 'In the self-application model, the catalog’s twisted diagonal escapes to the outer level A<sup>(k−1)</sup>. Row a₀ of the right-hand table matches its twisted diagonal, and ψ = ψ(ψ) represents the resulting fixed cell.')
        : L('锁定：目录表的扭曲对角不是它的任何一行，升到外一层；本源表的扭曲对角就是 a₀ 行，f(g(a₀, a₀)) = g(a₀, a₀) = 1/2。', 'Lock: the twisted diagonal of the catalog is none of its rows and rises to the outer level; the twisted diagonal of the root table is the row a₀, and f(g(a₀, a₀)) = g(a₀, a₀) = 1/2.');
    const r = g.row,
      ds = TABLES.sub.deficits[r],
      dr = TABLES.root.deficits[r];
    return L(`比较 ${ROW_NAMES[r]} 行：目录表差 ${ds} 格（对角格一定不同），本源表差 ${dr} 格${dr === 0 ? '：这一行就是扭曲对角' : ''}。`, `Comparing row ${ROW_NAMES[r]}: the catalog differs in ${ds} cell${ds === 1 ? '' : 's'} (always at the diagonal cell), the root table in ${dr}${dr === 0 ? ': this row is the twisted diagonal' : ''}.`);
  }
  /** The legend entry of the current point: the amber handle on a live stage, the ink ring that replaces it on a still. */
  const HANDLE_ITEM = () => (TRV.still ? { color: 'ink', text: L('墨色圆环 · 当前', 'ink ring · active') } : { color: 'amber', text: L('琥珀手柄 · 当前', 'amber handle · active') });
  const SWATCH = { ink: 'ik', amber: 'am' };
  const legendOf = (item) => [SWATCH[item.color], item.text];
  function legendItems() {
    const lens = state.lens;
    switch (state.scene) {
      case 'berry':
        return [
          ['cy', L('底边测地线 · Ω = 0', 'floor geodesic · Ω = 0')],
          ['mg', L('绕极路径 · 180°', 'pole detour · 180°')],
          ['vi', lens ? L('中间路径 · 时钟代价', 'intermediate path · clock tax') : L('中间路径 · 贝里扇形', 'intermediate path · Berry sector')],
          ['ik', L('平移的切向量 · 站点', 'transported vectors · stations')],
          legendOf(HANDLE_ITEM())
        ];
      case 'well':
        return [
          ['vi', lens ? L('注意力时钟井', 'attention clock well') : L('时钟面 g₀₀ = 1 − κ', 'clock sheet g₀₀ = 1 − κ')],
          ['cy', L('自由路径 · 模型预算盘', 'free paths · model budget dials')],
          ['mg', L('捕获路径 · 计数圆斑', 'captured paths · count marker')],
          ['ik', L('共识节点 · +∇κ', 'consensus nodes · +∇κ')],
          legendOf(HANDLE_ITEM())
        ];
      case 'escape':
        return [
          ['vi', lens ? L('向 A<sup>(1)</sup> 借的 e₃ · 拱', 'e₃ borrowed from A<sup>(1)</sup> · arch') : L('e₃ 拱 · 借用 b₃', 'e₃ arch · borrow b₃')],
          ['cy', L('逃逸路径 → e₂', 'escape path → e₂')],
          ['mg', L('滑回 e₁ 的路径', 'path sliding back to e₁')],
          ['ik', L('空间拉力 3/5', 'spatial pull 3/5')],
          legendOf(HANDLE_ITEM())
        ];
      case 'funnel':
        return [
          ['cy', L('吸引环 θ* · cos θ', 'attractor ring θ* · cos θ')],
          ['mg', L('螺线 θ₀ = 0、1.2', 'spirals θ₀ = 0, 1.2')],
          ['vi', L('局部逃逸螺线 · κ* = 1/2', 'local-escape spirals · κ* = 1/2')],
          ['ik', L('蛛网 · y = θ', 'cobweb · y = θ')],
          legendOf(HANDLE_ITEM())
        ];
      default:
        return [
          ['mg', L('逃出的扭曲对角', 'escaping twisted diagonal')],
          ['cy', L('落地的对角 · 不动格', 'landed diagonal · fixed cell')],
          ['vi', lens ? L('表格 · ψ = ψ(ψ) 单纯形', 'tables · ψ = ψ(ψ) simplex') : L('表格 · 自应用单纯形', 'tables · self-application simplex')],
          ['ik', L('对角格 · 分离缺口', 'diagonal cells · separation deficits')],
          legendOf(HANDLE_ITEM())
        ];
    }
  }
  /** The note of a frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m, scene = state.scene) {
    const two = (zh, en) => [zh, en];
    if (scene === 'berry') {
      const g = m.berry,
        st = g.st;
      if (!st)
        return {
          long: two(`紫色路径的顶点正在 ${APEX[g.k].label} 与 ${APEX[g.k + 1].label} 之间移动：detGram3 ${approx(g.gram, 3)}，底边先行闭环的立体角 Ω ${approx(g.omega / DEG, 1)}°，自旋 1/2 的贝里相位 ${approx(g.berry, 4)}，时钟率 ${approx(g.rate, 3)}。青色底边与品红绕极路径不动。`, `The apex of the violet path is moving between ${APEX[g.k].label} and ${APEX[g.k + 1].label}: detGram3 ${approx(g.gram, 3)}, floor-first loop solid angle Ω ${approx(g.omega / DEG, 1)}°, spin-1/2 Berry phase ${approx(g.berry, 4)}, clock rate ${approx(g.rate, 3)}. The cyan floor and the magenta pole detour stay.`),
          fig: two(`顶点在 ${APEX[g.k].label} 与 ${APEX[g.k + 1].label} 之间：detGram3 ${approx(g.gram, 3)}，Ω ${approx(g.omega / DEG, 1)}°。`, `Apex between ${APEX[g.k].label} and ${APEX[g.k + 1].label}: detGram3 ${approx(g.gram, 3)}, Ω ${approx(g.omega / DEG, 1)}°.`)
        };
      if (st.k === 0)
        return {
          long: two('顶点在 [1:1:0]：紫色路径与青色底边测地线 e₁ → [1:1:0] → e₂ 重合，长 90°，围住 Ω = 0，detGram3 = 0，贝里相位 0，时钟率 1；墨色切向量绕回 e₁ 时没有转动。品红绕极路径 e₁ → e₃ → e₂ 长 180°。沿底边去、经极点回的闭环围住整个八分体，Ω = π/2。', 'Apex at [1:1:0]: the violet path is the cyan floor geodesic e₁ → [1:1:0] → e₂, 90° long, enclosing Ω = 0, with detGram3 = 0, Berry phase 0 and clock rate 1; the ink tangent vector comes back to e₁ unturned. The magenta pole detour e₁ → e₃ → e₂ is 180° long. The floor-first loop returning over the pole encloses the whole octant, Ω = π/2.'),
          fig: two('[1:1:0]：紫色路径就是青色底边，Ω = 0，detGram3 = 0。', '[1:1:0]: the violet path is the cyan floor, Ω = 0, detGram3 = 0.')
        };
      if (st.k === 4)
        return {
          long: two(`品红绕极路径 e₁ → e₃ → e₂ 长 180°，detGram3 = 1，弧长时钟率为 1/2。墨色切向量沿闭环转过 90°。${POLE_PHASE[0]}`, `The magenta pole detour e₁ → e₃ → e₂ is 180° long, with detGram3 = 1 and arc-length clock rate 1/2. The loop turns the ink tangent vector by 90°. ${POLE_PHASE[1]}`),
          fig: POLE_PHASE
        };
      return {
        long: two(`顶点在 ${st.label}：紫色路径 e₁ → ${st.label} → e₂ 长 ${approx(st.len / DEG, 2)}°，与青色底边围出紫色的贝里扇形，Ω = ${OMEGA_TEXT[st.k]}（tan(Ω/2) = ${TAN_TEXT[st.k]}），detGram3 = ${st.p}²/(2·${st.q}² + ${st.p}²) = ${fstr(st.gram)}；墨色切向量绕 e₁ → e₂ → ${st.label} → e₁ 一圈转过 Ω，自旋 1/2 的贝里相位 ${BERRY_TEXT[st.k]}，时钟率 ${rateText(st)}。`, `Apex at ${st.label}: the violet path e₁ → ${st.label} → e₂ is ${approx(st.len / DEG, 2)}° long and closes with the cyan floor round the violet Berry sector, Ω = ${OMEGA_TEXT[st.k]} (tan(Ω/2) = ${TAN_TEXT[st.k]}), detGram3 = ${st.p}²/(2·${st.q}² + ${st.p}²) = ${fstr(st.gram)}; the ink tangent vector carried once round e₁ → e₂ → ${st.label} → e₁ turns by Ω, the spin-1/2 Berry phase is ${BERRY_TEXT[st.k]} and the clock rate ${rateText(st)}.`),
        fig: two(`底边先行闭环 ${floorFirstLoop(st.label)} 的 Ω = ${OMEGA_TEXT[st.k]}，贝里相位 ${BERRY_TEXT[st.k]}。`, `Floor-first loop ${floorFirstLoop(st.label)} with Ω = ${OMEGA_TEXT[st.k]} and Berry phase ${BERRY_TEXT[st.k]}.`)
      };
    }
    if (scene === 'well') {
      const g = m.well,
        st = g.st;
      const dial = wellDialText(g);
      const rim = fstr(RIM_TURNS);
      const dialNote = two(`井缘盘走 ${rim} 圈，井底预算盘读数 ${dial} 圈。`, `Rim dial ${rim} turn. Well budget dial ${dial} turns.`);
      if (!st)
        return {
          long: two(`注意力焦点在两档之间（κ<sub>attn</sub> ${approx(g.K, 3)}），井底 g₀₀ ${approx(1 - g.K, 3)}。十条入射路径中有 ${g.captured} 条到 t = 5 为止每个积分步都留在时钟面内，记为捕获。`, `The attention focus is between chips (κ<sub>attn</sub> ${approx(g.K, 3)}), with g₀₀ ${approx(1 - g.K, 3)} at the bottom. Through t = 5, ${g.captured} of ten paths stay inside the sheet at every integration step and count as captured.`),
          fig: two(`κ ${approx(g.K, 3)} · g₀₀ ${approx(1 - g.K, 3)}。${g.captured}/10 条路径到 t = 5 为止每步都留在时钟面内。`, `κ ${approx(g.K, 3)} · g₀₀ ${approx(1 - g.K, 3)}. ${g.captured}/10 paths stay inside the sheet at every step through t = 5.`)
        };
      if (isZero(st.k))
        return {
          long: two('没有注意力焦点：时钟面是平的，g₀₀ = 1，十条青色路径都笔直地越过墨色的共识节点，两只青色预算盘各走 3/4 圈。', 'No attention focus: the clock sheet is flat, g₀₀ = 1, all ten cyan paths run straight past the ink consensus nodes, and both cyan budget dials show 3/4 turn.'),
          fig: two('κ = 0：时钟面平直，g₀₀ = 1，十条路径都不弯。', 'κ = 0: a flat clock sheet, g₀₀ = 1, no path bends.')
        };
      return {
        long: two(`注意力焦点 κ<sub>attn</sub> = ${fstr(st.k)} 在时钟面上挖出紫色的井，井底 g₀₀ = 1 − κ<sub>attn</sub> = ${fstr(st.g00)}，κ<sub>attn</sub> + g₀₀ = 1。墨色箭头沿 +∇κ<sub>attn</sub> = −∇g₀₀ 指向井心；十条入射路径中有 ${st.captured} 条到 t = 5 为止每个积分步都留在时钟面内，记为捕获并以品红绘出。井底品红圆斑的大小标记捕获条数。离开时钟面的路径用青色绘出。${dialNote[0]}井底读数为 ${rim} × g₀₀。`, `The attention focus κ<sub>attn</sub> = ${fstr(st.k)} carves a violet well in the clock sheet with g₀₀ = 1 − κ<sub>attn</sub> = ${fstr(st.g00)} at the bottom, and κ<sub>attn</sub> + g₀₀ = 1. The ink arrows point along +∇κ<sub>attn</sub> = −∇g₀₀ to the centre. Through t = 5, ${st.captured} of ten paths stay inside the sheet at every integration step. These count as captured and are drawn in magenta. The size of the magenta patch at the bottom marks the count. Paths that leave the sheet are cyan. ${dialNote[1]} The well dial shows ${rim} × g₀₀.`),
        fig: two(`g₀₀ = ${fstr(st.g00)}。${st.captured}/10 条路径到 t = 5 为止每步都留在时钟面内。${dialNote[0]}`, `g₀₀ = ${fstr(st.g00)}. ${st.captured}/10 paths stay inside the sheet at every step through t = 5. ${dialNote[1]}`)
      };
    }
    if (scene === 'escape') {
      const g = m.escape,
        st = g.st;
      if (!st)
        return {
          long: two(`借用份额 b₃ ${approx(g.b, 3)}：驱动 1/5 + b₃ ${approx(g.drive, 3)}，${g.can ? '已经超过' : '未超过'}拉力 3/5。紫色拱顶的仰角在相邻档位之间线性插值。`, `Borrowed share b₃ ${approx(g.b, 3)}: drive 1/5 + b₃ ${approx(g.drive, 3)} ${g.can ? 'clears' : 'does not clear'} the pull 3/5. The violet apex elevation is interpolated linearly between adjacent chips.`),
          fig: two(`b₃ ${approx(g.b, 3)} · 驱动 ${approx(g.drive, 3)} · 拉力 3/5。拱顶仰角为插值。`, `b₃ ${approx(g.b, 3)} · drive ${approx(g.drive, 3)} · pull 3/5. The apex elevation is interpolated.`)
        };
      if (st.can)
        return {
          long: two(`b₃ = ${fstr(st.b)}：本层反向注意力 1/5 加上借来的 e₃ 份额，1/5 + ${fstr(st.b)} = ${fstr(st.drive)} &gt; 3/5。青色行者越过紫色的拱 e₁ → ${st.arch.label} → e₂ 到达 e₂；拱的代价 Δκ₃ = detGram3(e₁, ${st.arch.label}, e₂) = ${fstr(st.tax)}，不超过 b₃。`, `b₃ = ${fstr(st.b)}: the local counter-attention 1/5 plus the borrowed share of e₃ gives 1/5 + ${fstr(st.b)} = ${fstr(st.drive)} &gt; 3/5. The cyan walker clears the violet arch e₁ → ${st.arch.label} → e₂ and reaches e₂; the arch costs Δκ₃ = detGram3(e₁, ${st.arch.label}, e₂) = ${fstr(st.tax)}, no more than b₃.`),
          fig: two(`b₃ = ${fstr(st.b)}：${fstr(st.drive)} &gt; 3/5，越过拱 ${st.arch.label} 到 e₂，代价 ${fstr(st.tax)}。`, `b₃ = ${fstr(st.b)}: ${fstr(st.drive)} &gt; 3/5, over the arch ${st.arch.label} to e₂, tax ${fstr(st.tax)}.`)
        };
      return {
        long: two(`b₃ = ${fstr(st.b)}：1/5 + ${fstr(st.b)} = ${fstr(st.drive)} &lt; 3/5，墨色箭头把底边上的行者拉回 e₁。品红行者${isZero(st.b) ? '只能在底边上走（一维）' : `沿紫色的拱 e₁ → ${st.arch.label} 上升`}，被推到路长的 ${fstr(st.reach)} 处停下，又滑回 e₁。`, `b₃ = ${fstr(st.b)}: 1/5 + ${fstr(st.b)} = ${fstr(st.drive)} &lt; 3/5, and the ink arrows pull the walker on the floor back to e₁. The magenta walker ${isZero(st.b) ? 'can only move along the floor (one dimension)' : `climbs the violet arch e₁ → ${st.arch.label}`}, gets ${fstr(st.reach)} of the way, stops and slides back to e₁.`),
        fig: two(`b₃ = ${fstr(st.b)}：${fstr(st.drive)} &lt; 3/5，行者停在 ${fstr(st.reach)} 处，滑回 e₁。`, `b₃ = ${fstr(st.b)}: ${fstr(st.drive)} &lt; 3/5, the walker stops at ${fstr(st.reach)} and slides back.`)
      };
    }
    if (scene === 'funnel') {
      const g = m.funnel;
      if (g.f)
        return {
          long: two(`第 ${g.k + 1} 次迭代正在进行：四条螺线都在收向青色环 θ*；主轨道 θ ${approx(g.theta, 4)}。`, `Iteration ${g.k + 1} is under way: all four spirals close in on the cyan ring θ*; the main orbit is at θ ${approx(g.theta, 4)}.`),
          fig: two(`第 ${g.k + 1} 次迭代：θ ${approx(g.theta, 4)}。`, `Iteration ${g.k + 1}: θ ${approx(g.theta, 4)}.`)
        };
      if (g.k === 0)
        return {
          long: two('n = 0：四个起点停在漏斗上，θ₀ = 0、1.2（品红）与 π/2、arctan(1/√2)（紫色，八分体上局部逃逸的绕极角与 [1:1:1] 拱的仰角）；青色环是 θ* ≈ 0.739085。右侧的板上，y = cos θ 与对角线交于 θ*，y = 1 − κ 与对角线交于 κ* = 1/2。', 'n = 0: four starts sit on the funnel, θ₀ = 0 and 1.2 (magenta) and π/2 and arctan(1/√2) (violet: the pole angle of a local escape on the octant and the elevation of the [1:1:1] arch); the cyan ring is θ* ≈ 0.739085. On the plate to the right, y = cos θ meets the diagonal at θ*, and y = 1 − κ meets it at κ* = 1/2.'),
          fig: two('n = 0：四个起点，青色环 θ* ≈ 0.7391。', 'n = 0: four starts, the cyan ring θ* ≈ 0.7391.')
        };
      return {
        long: two(`n = ${g.k}：θₙ₊₁ = cos θₙ 把四条螺线收进青色环 θ* ≈ 0.739085（约 42.35°），整数步的带符号误差正负交替，接近 θ* 时相邻误差之比趋于 −sin θ* ≈ −0.6736。主轨道 θ${subN(g.k)} ${approx(g.theta, 4)}。墨色蛛网在 y = cos θ 与 y = θ 之间往返；紫色方框是 κ ↦ 1 − κ 从 1/5 出发的 2-循环，它不收敛，只有 κ* = 1/2 本身不动。`, `n = ${g.k}: θₙ₊₁ = cos θₙ draws the four spirals into the cyan ring θ* ≈ 0.739085 (about 42.35°); the signed errors alternate at integer steps. Near θ*, their successive ratio approaches −sin θ* ≈ −0.6736. The main orbit is at θ${subN(g.k)} ${approx(g.theta, 4)}. The ink cobweb runs between y = cos θ and y = θ; the violet square is the 2-cycle of κ ↦ 1 − κ from 1/5, which does not converge: only κ* = 1/2 itself stays.`),
        fig: two(`n = ${g.k}：四条螺线收向 θ* ≈ 0.7391，最远还差 ${approx(g.maxErr, 4)}。`, `n = ${g.k}: four spirals close in on θ* ≈ 0.7391, at most ${approx(g.maxErr, 4)} away.`)
      };
    }
    const g = m.lock;
    if (g.f)
      return g.k < 3
        ? { long: two(`扭曲对角正从 ${ROW_NAMES[g.k]} 行移到 ${ROW_NAMES[g.k + 1]} 行。`, `The twisted diagonal is moving from row ${ROW_NAMES[g.k]} to row ${ROW_NAMES[g.k + 1]}.`), fig: two('扭曲对角正在换行。', 'The twisted diagonal is changing rows.') }
        : { long: two('目录表的扭曲对角正升到外一层，本源表的扭曲对角正落到 a₀ 行上。', 'The twisted diagonal of the catalog is rising to the outer level, that of the root table is coming down onto row a₀.'), fig: two('目录表的对角升起，本源表的对角落下。', 'The catalog diagonal rises, the root diagonal comes down.') };
    if (g.locked)
      return {
        long: two('锁定：f(κ) = 1 − κ 在 {0, 1} 上没有不动点，目录表的扭曲对角不是它的任何一行（每行至少差一格），品红的对角升到外一层 A<sup>(k−1)</sup>；本源表含有 1/2，它的 a₀ 行正是扭曲对角，青色的不动格 f(g(a₀, a₀)) = g(a₀, a₀) = 1/2 落在紫色自应用单纯形的顶点上：ψ = ψ(ψ)。', 'Lock: f(κ) = 1 − κ has no fixed point on {0, 1}, so the twisted diagonal of the catalog is none of its rows (each differs in at least one cell) and the magenta diagonal rises to the outer level A<sup>(k−1)</sup>; the root table contains 1/2, its row a₀ is the twisted diagonal, and the cyan fixed cell f(g(a₀, a₀)) = g(a₀, a₀) = 1/2 sits at the corner of the violet self-application simplex: ψ = ψ(ψ).'),
        fig: two('锁定：目录表的对角逃出表外，本源表锁定 g(a₀, a₀) = 1/2。', 'Lock: the catalog diagonal escapes, the root table locks g(a₀, a₀) = 1/2.')
      };
    const r = g.row,
      ds = TABLES.sub.deficits[r],
      dr = TABLES.root.deficits[r],
      nm = ROW_NAMES[r];
    return {
      long: two(`把 ${nm} 行与扭曲对角 diagonal(f, g)(a) = f(g(a, a)) = 1 − g(a, a) 比较：左边的目录表只取 0、1，差 ${ds} 格，墨色圆环圈出不同的格，对角格一定不同；右边的本源表取 0、1/2、1，差 ${dr} 格${dr === 0 ? '：a₀ 行就是扭曲对角' : ''}。`, `Row ${nm} against the twisted diagonal diagonal(f, g)(a) = f(g(a, a)) = 1 − g(a, a): the catalog on the left takes only 0 and 1 and differs in ${ds} cell${ds === 1 ? '' : 's'}, ringed in ink, always including the diagonal cell; the root table on the right takes 0, 1/2 and 1 and differs in ${dr}${dr === 0 ? ': row a₀ is the twisted diagonal' : ''}.`),
      fig: two(`${nm} 行：目录表差 ${ds} 格，本源表差 ${dr} 格。`, `Row ${nm}: the catalog differs in ${ds}, the root table in ${dr}.`)
    };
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
    const N = (key, p, html, cls) => sc.tag(key, p, marks(html), 'raw backed ' + cls, { occlude: false });
    if (s === 'berry' || s === 'escape') for (let i = 0; i < 3; i++) N('ax' + i, offOut(scale(E[i], 1.32), C0, 12), ['e₁', 'e₂', 'e₃'][i], 'c-ik');
    if (s === 'berry') {
      const g = m.berry;
      N('floor', offOut(scale(unit([1, 1, 0]), 1.0), C0, 20), lens ? L('时钟率 1', 'clock rate 1') : 'Ω = 0', 'c-cy');
      N('pole', offOut(scale(unit([0.35, 0, 1]), 1.0), C0, 20), lens ? L('时钟率 1/2', 'clock rate 1/2') : 'e₁ → e₃ → e₂', 'c-mg');
      if (g.el > 0.02 && g.el < PI / 2 - 0.02) N('apex', offOut(scale(g.apex, 1.02), C0, 24, [0, 6]), g.st ? `${g.st.label} · detGram3 = ${fstr(g.st.gram)}` : `detGram3 ${approx(g.gram, 3)}`, 'c-vi');
      if (!tiny)
        APEX.forEach((st) => {
          if (st.k === 0 || st.k === 4 || (g.st && g.st.k === st.k)) return;
          N('st' + st.k, offOut(scale(unit(st.v), 1.01), C0, 12, [16, 0]), fstr(st.gram), 'c-ik');
        });
      if (!tiny) N('hol', off(scale(E[0], 1.02), -8, -26), `${L('转角', 'turn')} ${g.st && (g.st.k === 0 || g.st.k === 4) ? `= ${g.st.k ? 90 : 0}°` : approx(abs(loopTransport(g.apex, 4).turn) / DEG, 1) + '°'}`, 'c-ik');
    }
    if (s === 'well') {
      const g = m.well,
        K = g.K,
        bottom = [0, 0, sheetZ(K, 0, 0)];
      N('focus', off(bottom, 0, -30), g.st ? `κ<sub>attn</sub> = ${fstr(g.st.k)}` : `κ<sub>attn</sub> ${approx(K, 3)}`, 'c-vi');
      const dial = wellDialText(g), rim = fstr(RIM_TURNS);
      N('clockWell', off(WELL_CLOCK(K), 0, 24), L(`预算盘 ${dial} 圈`, `budget dial ${dial} turns`), 'c-cy');
      N('clockRim', off(RIM_CLOCK, 0, 24), L(`井缘盘 ${rim} 圈`, `rim dial ${rim} turn`), 'c-cy');
      N('budget', off([SHEET, SHEET, 0], 0, 16), 'κ<sub>attn</sub> + g₀₀ = 1', 'c-ik');
      if (K > 0.02 && !tiny) N('grad', off([0.86 * cs(TAU / 16), 0.86 * sn(TAU / 16), sheetZ(K, 0.8, 0.33)], 14, 12), lens ? '−∇g₀₀' : '+∇κ<sub>attn</sub>', 'c-ik');
      if (K > 0.02 && !tiny) N('jet', off([-WELL_W * 0.7, -WELL_W * 0.7, sheetZ(K, WELL_W, 0)], -10, -16), lens ? L('r = w 处的井坡', 'slope at r = w') : 'κ<sub>attn</sub> · ⟨1/2, −1/2, 1/4⟩', 'c-ik');
      const free = g.paths.find((p) => !p.captured),
        cap = g.paths.find((p) => p.captured);
      if (free) {
        const e = free.pts[free.pts.length - 1];
        N('free', off([e[0], e[1], sheetZ(K, e[0], e[1])], -8, 14), L('自由', 'free'), 'c-cy');
      }
      if (cap) N('cap', off([cap.end[0], cap.end[1], sheetZ(K, cap.end[0], cap.end[1])], 18, 18), lens ? L('被注意力捕获', 'captured by attention') : L('捕获', 'captured'), 'c-mg');
    }
    if (s === 'escape') {
      const g = m.escape;
      N('pull', offOut([cs(44 * DEG), sn(44 * DEG), 0], C0, 26, [0, -6]), lens ? 'spatialWellPull = 3/5' : L('拉力 3/5 → e₁', 'pull 3/5 → e₁'), 'c-ik');
      if (g.b > 0.004) N('b3', off(scale(E[2], 1.05 + 0.6 * (g.b / 0.75)), 16, 8), lens ? `A<sup>(1)</sup> · b₃ ${g.st ? '= ' + fstr(g.st.b) : approx(g.b, 3)}` : `b₃ ${g.st ? '= ' + fstr(g.st.b) : approx(g.b, 3)}`, 'c-vi');
      if (g.geo.el > 0.02) N('arch', offOut(scale(g.geo.apex, 1.02), C0, 26, [0, 8]), g.st ? `${g.st.arch.label} · Δκ₃ = ${fstr(g.st.tax)}` : `Δκ₃ ${approx(g.geo.gram, 3)}`, 'c-vi');
      if (g.can) N('walker', offOut(scale(E[1], 1.03), C0, 18, [0, -12]), L('到达 e₂', 'reaches e₂'), 'c-cy');
      else {
        const stop = along(pathPts(g.geo.apex, 40, 1.022), g.reach).p;
        N('walker', offOut(stop, C0, 22, [0, 10]), `${L('停在', 'stops at')} ${g.st ? fstr(g.st.reach) : approx(g.reach, 3)}`, 'c-mg');
      }
      if (!tiny) N('local', offOut(scale(unit([1, 0.12, 0]), 1.0), C0, 30, [0, -10]), lens ? 'A<sup>(2)</sup> · 1/5' : 'localCounterAttn = 1/5', 'c-ik');
    }
    if (s === 'funnel') {
      const g = m.funnel;
      N('ring', offOut(funnelPt(THETA_STAR, 250 * DEG), C0, 20), `θ* ${approx(THETA_STAR, 4)}`, 'c-cy');
      N('outer', offOut(funnelPt(TH_MAX, 160 * DEG), C0, 16), lens ? L('∂S = ∅ · 外部预算 0', '∂S = ∅ · outer budget 0') : 'outerMetaBudget = 0 &lt; κ* = 1/2', 'c-ik');
      N('esc', offOut(funnelPt(PI / 2, STARTS[2].phi, 0.03), C0, 16), lens ? L('局部逃逸 θ₀ = π/2', 'local escape θ₀ = π/2') : 'θ₀ = π/2', 'c-vi');
      N('cos', off(plate4(1.42, cs(1.42)), 4, 14), 'y = cos θ', 'c-cy');
      N('diag', off(plate4(1.42, 1.42), -24, 10), 'y = θ', 'c-ik');
      N('inv', off(plate4(0.06, 0.94), 34, 8), 'y = 1 − κ', 'c-vi');
      N('ts', off(plate4(THETA_STAR, THETA_STAR), 22, -12), 'θ*', 'c-cy');
      N('ks', off(plate4(0.5, 0.5), -34, -10), lens ? L('有理锁定 κ* = 1/2', 'rational lock κ* = 1/2') : 'κ* = 1/2 · [1:1]', 'c-vi');
      if (!tiny) N('axis', off(plate4(1.12, 0.22), 0, 0), '[1:1:1] · detGram3 = 1/3', 'c-vi');
      if (!tiny && g.v >= 1) N('main', offOut(funnelPt(g.theta, phiAt(g.main, g.v), 0.03), C0, 18), `θ${g.f ? '' : subN(g.k)} ${approx(g.theta, 3)}`, g.main.col === 'violet' ? 'c-vi' : 'c-mg');
    }
    if (s === 'lock') {
      const g = m.lock;
      N('subT', off([TAB_X.sub, 0.98, 0], 0, 16), lens ? 'A<sup>(k)</sup> · {0, 1}' : L('目录表 · {0, 1}', 'catalog · {0, 1}'), 'c-ik');
      N('rootT', off([TAB_X.root, 0.98, 0], 0, 16), lens ? 'A<sub>root</sub><sup>(0)</sup> · {0, 1/2, 1}' : L('本源表 · {0, 1/2, 1}', 'root table · {0, 1/2, 1}'), 'c-ik');
      if (!tiny) ROW_NAMES.forEach((nm, r) => N('row' + r, off([TAB_X.sub - 0.98, (1.5 - r) * CW, 0], -12, 0), nm, 'c-ik'));
      const yRow = (1.5 - clamp(g.v, 0, 3)) * CW;
      if (g.locked) {
        N('outer', off([TAB_X.sub, yRow, 1.95], 0, 14), lens ? L('外一层 A<sup>(k−1)</sup>', 'outer level A<sup>(k−1)</sup>') : L('逃到外一层', 'escapes outward'), 'c-mg');
        const a0 = TABLES.root.landing,
          [x, y] = cellXY('root', a0, a0);
        N('fixed', off([x, y, barH(ROOT[a0][a0]) + 0.1], 18, 16), lens ? 'ψ = ψ(ψ)' : 'g(a₀, a₀) = 1/2', 'c-cy');
      } else {
        N('dsub', off([TAB_X.sub + 0.62, yRow, 1.5], 8, 8), 'diagonal(f, g)', 'c-mg');
        if (!tiny) N('droot', off([TAB_X.root + 0.62, yRow, 1.5], 8, 8), 'diagonal(f, g)', 'c-cy');
      }
    }
  }
  const ACTS = {
    berry: ['下一站 ▸', 'Next station ▸'],
    well: ['下一档 ▸', 'Next focus ▸'],
    escape: ['下一份 ▸', 'Next share ▸'],
    funnel: ['下一步 ▸', 'Next step ▸'],
    lock: ['下一行 ▸', 'Next row ▸']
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
  const OCT_PTS = [C0, ...E.map((e) => scale(e, 1.34)), ...sample(12, (t) => slerp(E[0], E[1], t)), ...sample(12, (t) => slerp(E[1], E[2], t)), ...sample(12, (t) => slerp(E[2], E[0], t))];
  /* each card's outline does not depend on its rail, so the picture keeps its place while the rail moves */
  const SIDE = {
    berry: () => grow(around([...ball(C0, 1, 12), ...OCT_PTS]), 0.06),
    well: () => grow(around([[-SHEET, -SHEET, 0], [SHEET, -SHEET, 0], [SHEET, SHEET, 0], [-SHEET, SHEET, 0], [0, 0, -0.76], [-SHEET, -SHEET, -0.1], [SHEET, SHEET, -0.1], add(RIM_CLOCK, [0, 0, CLOCK_R]), [0, 0, 0.34 + CLOCK_R]]), 0.05),
    escape: () => grow(around([...ball(C0, 1, 12), ...OCT_PTS, scale(E[2], 1.72)]), 0.06),
    funnel: () => grow(around([...range(24).map((i) => funnelPt(TH_MAX, (i * TAU) / 24)), funnelPt(THETA_STAR, 0), [0, 0, -0.32], plate4(-0.1, -0.1), plate4(PR4 + 0.1, -0.1), plate4(-0.1, PR4 + 0.1), plate4(PR4 + 0.1, PR4 + 0.1)]), 0.04),
    lock: () => grow(around(['sub', 'root'].flatMap((t) => [[TAB_X[t] - 1, -1, 0], [TAB_X[t] + 1, -1, 0], [TAB_X[t] + 1, 1, 0], [TAB_X[t] - 1, 1, 0], [TAB_X[t], -0.7, 2.05], [TAB_X[t], 0.7, 2.05]])), 0.05)
  };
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
      [x0, x1, y0, y1] = range(4).map((i) => boxes.reduce((s, [k, b]) => s + (k / total) * b[i], 0));
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /** The world point of the handle for a rail value v of the present scene. */
  function handleWorld(v) {
    switch (state.scene) {
      case 'berry':
        return scale(apexAt(lerpAt(APEX_EL, split(v, RAILS.berry.max))), 1.035);
      case 'well':
        return [0, 0, sheetZ(lerpAt(KAPF, split(v, RAILS.well.max)), 0, 0) + 0.02];
      case 'escape':
        return scale(apexAt(lerpAt(ESC_EL, split(v, RAILS.escape.max))), 1.035);
      case 'funnel': {
        const s = STARTS[COBWEB_STARTS[state.start] || 0];
        return funnelPt(orbitAt(s, v), phiAt(s, v), 0.04);
      }
      default: {
        const r = clamp(v, 0, 3),
          lift = ease(clamp(v - 3, 0, 1));
        return [TAB_X.root + (r - 1.5) * CW, (1.5 - r) * CW, lerp(1.2, 0.72, lift)];
      }
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawBerry(m, w.berry);
    drawWell(m, w.well);
    drawEscape(m, w.escape);
    drawFunnel(m, w.funnel);
    drawLock(m, w.lock);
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
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot'),
      s = state.scene;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const narrow = cv.clientWidth < 300;
    const NOW = [P.sigma, L('当前', 'current'), 'ring'];
    if (s === 'berry') {
      const g0 = m.berry;
      $('plotTitle').innerHTML = marks(L('路径谱：顶点从 [1:1:0] 升到 [0:0:1]，detGram3 = p²/(2q² + p²) 与底边先行闭环的 Ω 一起从 0 增到满，时钟率从 1 降到 1/2', 'The path spectrum: as the apex rises from [1:1:0] to [0:0:1], detGram3 = p²/(2q² + p²) and the floor-first loop’s Ω grow from 0 to full while the clock rate falls from 1 to 1/2'));
      $('plotMeta').innerHTML = marks(g0.st ? `${g0.st.label} · detGram3 = ${fstr(g0.st.gram)}` : `detGram3 ${approx(g0.gram, 3)}`);
      const curve = (fn) => sample(160, (t) => [4 * t, fn(pathGeom(lerpAt(APEX_EL, split(4 * t, 4))))]);
      strip(cv, [[P.violet, 'detGram3'], [P.magenta, 'Ω ÷ (π/2)'], [P.cyan, L('时钟率', 'clock rate')], NOW], [-0.15, 4.15], 0, 1.04, { xTicks: narrow ? [[0, '[1:1:0]'], [2, '[1:1:1]'], [4, '[0:0:1]']] : APEX.map((st) => [st.k, st.label]), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.line(curve((p) => p.gram), P.violet, { width: 2 });
        g.line(curve((p) => p.omega / (PI / 2)), P.magenta, { width: 2 });
        g.line(curve((p) => p.rate), P.cyan, { width: 2 });
        APEX.forEach((st) => g.dot(st.k, fval(st.gram), P.violet, 3.4));
        nowMark(g, g0.v, g0.gram);
      });
    } else if (s === 'well') {
      const g0 = m.well;
      $('plotTitle').innerHTML = marks(L('比较预算 κ<sub>attn</sub> + g₀₀ = 1。静态度规下，静止钟的固有时率 dτ/dt = √g₀₀。', 'The comparison budget κ<sub>attn</sub> + g₀₀ = 1. A clock at rest under the static metric has dτ/dt = √g₀₀.'));
      const properRate = Math.sqrt(1 - g0.K);
      const rate = g0.K === 0 ? '= 1' : approx(properRate, 6);
      const rim = fstr(RIM_TURNS);
      const properTurns = g0.K === 0 ? `= ${rim}` : approx(fval(RIM_TURNS) * properRate, 6);
      $('plotMeta').innerHTML = kept(L(`dτ/dt ${rate} · ${rim} × √g₀₀ ${properTurns} 圈`, `dτ/dt ${rate} · ${rim} × √g₀₀ ${properTurns} turns`));
      strip(cv, [[P.violet, 'g₀₀ = 1 − κ'], [P.cyan, L('固有时率 √g₀₀', 'proper-time rate √g₀₀')], [P.magenta, L('捕获份额', 'captured share'), 'dot'], [P.ink, 'κ + g₀₀ = 1', 'dash'], NOW], [0, 0.85], 0, 1.04, { xTicks: narrow ? [[0, '0'], [0.5, '1/2'], [0.8, '4/5']] : KAPS.map((k) => [fval(k), fstr(k)]), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.line([[0, 1], [0.85, 0.15]], P.violet, { width: 2 });
        g.line(sample(80, (t) => [0.85 * t, Math.sqrt(1 - 0.85 * t)]), P.cyan, { width: 2 });
        g.hline(1, P.ink, { width: 1.2, dash: [5, 4] });
        WELL.forEach((w) => g.dot(fval(w.k), w.captured / 10, P.magenta, 3.6));
        nowMark(g, g0.K, 1 - g0.K);
      });
    } else if (s === 'escape') {
      const g0 = m.escape;
      $('plotTitle').innerHTML = marks(L('借用份额 b₃ 上：驱动 1/5 + b₃ 在 b₃ = 2/5 时等于拉力 3/5，只有 b₃ &gt; 2/5 才能逃逸。拱的代价 Δκ₃ 始终不超过 b₃', 'Over the borrowed share b₃: the drive 1/5 + b₃ equals the pull 3/5 at b₃ = 2/5. Escape requires b₃ &gt; 2/5. The tax Δκ₃ of the arch never exceeds b₃'));
      $('plotMeta').innerHTML = marks(g0.st ? `b₃ = ${fstr(g0.st.b)} · ${g0.st.can ? L('逃逸', 'escapes') : L('滑回', 'slides back')}` : `b₃ ${approx(g0.b, 3)}`);
      strip(cv, [[P.cyan, L('驱动 1/5 + b₃', 'drive 1/5 + b₃')], [P.magenta, L('拉力 3/5', 'pull 3/5')], [P.violet, L('拱的代价 Δκ₃', 'tax of the arch Δκ₃'), 'dot'], [P.ink, 'b₃ = 2/5', 'dash'], NOW], [-0.02, 0.77], 0, 1.04, { xTicks: narrow ? [[0, '0'], [0.4, '2/5'], [0.75, '3/4']] : [...B3.map((b) => [fval(b), fstr(b)]), [0.4, '2/5']], yTicks: [[0, '0'], [0.2, '1/5'], [0.6, '3/5'], [1, '1']] }, (g) => {
        g.line([[0, 0.2], [0.75, 0.95]], P.cyan, { width: 2 });
        g.line([[0, 0.6], [0.75, 0.6]], P.magenta, { width: 2 });
        g.vline(0.4, P.ink, { width: 1.2, dash: [4, 3] });
        ESC.forEach((e) => g.dot(fval(e.b), fval(e.tax), P.violet, 3.6));
        nowMark(g, g0.b, g0.drive);
      });
    } else if (s === 'funnel') {
      const g0 = m.funnel;
      $('plotTitle').innerHTML = marks(L('四条轨道的绝对误差 |θₙ − θ*| 在 n ≥ 2 时至多为 Lean 误差界 (sin 1)ⁿ⁻²(1 − θ*)', 'For n ≥ 2, the absolute errors |θₙ − θ*| of all four orbits are at most the Lean bound (sin 1)ⁿ⁻²(1 − θ*)'));
      $('plotMeta').innerHTML = marks(g0.f ? `n ${approx(g0.v, 2)}` : `n = ${g0.k}`);
      strip(cv, [[P.magenta, '|θₙ − θ*| · θ₀ = 0, 1.2'], [P.violet, '|θₙ − θ*| · θ₀ = π/2, arctan(1/√2)'], [P.ink, L('Lean 误差界', 'Lean error bound'), 'dash'], NOW], [-0.2, 10.2], 0, 0.9, { xTicks: [0, 2, 4, 6, 8, 10].map((n) => [n, String(n)]), yTicks: [[0, '0'], [0.25, '0.25'], [0.5, '0.5'], [0.75, '0.75']] }, (g) => {
        STARTS.forEach((st) => g.line(st.orbit.map((t, n) => [n, abs(t - THETA_STAR)]), st.col === 'violet' ? P.violet : P.magenta, { width: 1.6 }));
        g.line(range(ITER_N - 1).map((n) => [n + 2, sn(1) ** n * (1 - THETA_STAR)]), P.ink, { width: 1.3, dash: [5, 4] });
        nowMark(g, g0.v, g0.err);
      });
    } else {
      const g0 = m.lock;
      $('plotTitle').innerHTML = marks(L('逐行比较：目录表每一行都与扭曲对角至少差 1 格，所以对角逃出表外；本源表的 a₀ 行差 0 格，对角落地', 'Row by row: every row of the catalog differs from the twisted diagonal in at least 1 cell, so the diagonal escapes; row a₀ of the root table differs in 0 cells, and the diagonal lands'));
      $('plotMeta').innerHTML = marks(g0.locked ? L('锁定', 'lock') : g0.f ? `${approx(g0.v, 2)}` : ROW_NAMES[g0.row]);
      strip(cv, [[P.magenta, L('目录表的缺口', 'catalog deficit'), 'dot'], [P.cyan, L('本源表的缺口', 'root deficit'), 'dot'], [P.ink, L('至少 1 格', 'at least 1 cell'), 'dash'], NOW], [-0.3, 4.3], 0, 4.2, { xTicks: [...ROW_NAMES.map((nm, r) => [r, nm]), [4, L('锁定', 'lock')]], yTicks: [[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4']] }, (g) => {
        g.hline(1, P.ink, { width: 1.2, dash: [5, 4] });
        TABLES.sub.deficits.forEach((d, r) => g.dot(r, d, P.magenta, 4));
        TABLES.root.deficits.forEach((d, r) => g.dot(r, d, P.cyan, 3.4));
        nowMark(g, g0.v, g0.locked ? 0 : TABLES.root.deficits[g0.row]);
      });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'berry':
        return L('对 b = (q, q, p)、n² = 2q² + p²：detGram3(e₁, b, e₂) = 1 − 2q²/n² = p²/n²，这也是 b 在 e₃ 上的读数。沿 e₁ → e₂ → b/n → e₁ 的闭环，有向立体角满足 tan(Ω/2) = p/(n + 2q)，自旋 1/2 的贝里相位是 −Ω/2。读数 κ(·, e₁) 这样的 0 上链沿每条路径的边差之和都是 −1，分不出路径；曲率才分得出。', 'For b = (q, q, p) with n² = 2q² + p²: detGram3(e₁, b, e₂) = 1 − 2q²/n² = p²/n², which is also the reading of b on e₃. For the loop e₁ → e₂ → b/n → e₁, the oriented solid angle satisfies tan(Ω/2) = p/(n + 2q) and the spin-1/2 Berry phase is −Ω/2. A 0-cochain such as the reading κ(·, e₁) has edge differences adding up to −1 along every path and cannot tell the paths apart; the curvature can.');
      case 'well':
        return L('井形 κ(r) = κ<sub>attn</sub>/(1 + (r/w)²) 是射影圆读数 κ = 1/(1 + x²) 乘以 κ<sub>attn</sub>，x = r/w。在 r = w 处井形值为 κ<sub>attn</sub>/2。在 x = 1 处它的二阶射流是 κ<sub>attn</sub> · ⟨1/2, −1/2, 1/4⟩。五个注意力档位用 FRACTRAN [3/2, 5/2] 记账。只有 30κ<sub>attn</sub> 为整数时，才表示从质数 2 的指数向质数 3 的指数逐步转移的单位数。第二条规则永远轮不到，指数之和始终是 30。', 'The well κ(r) = κ<sub>attn</sub>/(1 + (r/w)²) is the projective-circle reading κ = 1/(1 + x²) times κ<sub>attn</sub>, with x = r/w. Its value at r = w is κ<sub>attn</sub>/2. Its second-order jet at x = 1 is κ<sub>attn</sub> · ⟨1/2, −1/2, 1/4⟩. FRACTRAN [3/2, 5/2] accounts for the comparison budget at the five attention chips. The value 30κ<sub>attn</sub> counts the units transferred from the exponent of 2 to the exponent of 3 when it is an integer. The second rule never fires, and the exponents always add up to 30.');
      case 'escape':
        return L('canEscape ⇔ localCounterAttn + higherDimBorrow &gt; spatialWellPull，即 1/5 + b₃ &gt; 3/5 ⇔ b₃ &gt; 2/5。四个借用份额档位各取代价 Δκ₃ = detGram3(e₁, [q:q:p], e₂) 不超过 b₃ 的最高拱顶。b₃ = 0、1/4、1/2、3/4 依次取 [1:1:0]、[2:2:1]、[1:1:1]、[1:1:2]，代价 0、1/9、1/3、2/3。两档之间，滑杆按仰角线性插值拱顶，再计算该拱的代价。', 'canEscape ⇔ localCounterAttn + higherDimBorrow &gt; spatialWellPull, that is 1/5 + b₃ &gt; 3/5 ⇔ b₃ &gt; 2/5. Each of the four borrow chips selects the highest arch apex whose tax Δκ₃ = detGram3(e₁, [q:q:p], e₂) is at most b₃. The chips b₃ = 0, 1/4, 1/2 and 3/4 select [1:1:0], [2:2:1], [1:1:1] and [1:1:2] at costs 0, 1/9, 1/3 and 2/3. Between chips, the slider interpolates the apex elevation linearly and calculates the tax from that elevation.');
      case 'funnel':
        return L('cos 在两步之内把任何实数送进 [cos 1, 1]，在那里是常数 sin 1 &lt; 1 的压缩，所以从任何起点出发都收敛到唯一的 θ*。若轨道始终未到达 θ*，相邻带符号误差之比趋于 −sin θ* ≈ −0.6736。有理映射 κ ↦ 1 − κ 的导数是 −1，不是压缩：它的不动点 κ* = 1/2 是精确的，别的起点却只会来回往返。', 'Within two steps cos sends every real number into [cos 1, 1], where it contracts with the constant sin 1 &lt; 1, so every start converges to the unique θ*. If the orbit never reaches θ*, the ratio of consecutive signed errors tends to −sin θ* ≈ −0.6736. The rational map κ ↦ 1 − κ has derivative −1 and is no contraction: its fixed point κ* = 1/2 is exact, but every other start only swings back and forth.');
      default:
        return L('扭曲对角 diagonal(f, g)(a) = f(g(a, a)) 与第 a 行在第 a 格一定不同，除非 g(a, a) 是 f 的不动点。f(κ) = 1 − κ 在 {0, 1} 上没有不动点，所以这样的表都让对角逃出（Lean 陈述的第 (3) 条）；在 {0, 1/2, 1} 上，只要有一行落在扭曲对角上，它的对角格就是 1/2。', 'The twisted diagonal diagonal(f, g)(a) = f(g(a, a)) differs from row a in cell a unless g(a, a) is a fixed point of f. f(κ) = 1 − κ has no fixed point on {0, 1}, so every such table lets the diagonal escape (part (3) of the Lean statement); on {0, 1/2, 1}, whenever a row lands on the twisted diagonal, its diagonal cell is 1/2.');
    }
  }
  function readings2(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      gb = m.berry,
      gw = m.well,
      ge = m.escape,
      gf = m.funnel,
      gl = m.lock;
    const key = {
      berry: 'detGram3(e₁, [q:q:p], e₂) = p²/(2q² + p²)',
      well: 'κ<sub>attn</sub> + g₀₀ = 1',
      escape: '1/5 + b₃ &gt; 3/5 ⇔ b₃ &gt; 2/5',
      funnel: `θ* ${approx(THETA_STAR, 6)} · κ* = 1/2`,
      lock: 'f(g(a₀, a₀)) = g(a₀, a₀)'
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roPath', gb.st ? `${gb.st.label} · ${fstr(gb.st.gram)} · Ω = ${OMEGA_TEXT[gb.st.k]} · ${BERRY_TEXT[gb.st.k]} · ${rateText(gb.st)}` : `${approx(gb.gram, 3)} · Ω ${approx(gb.omega / DEG, 1)}° · ${approx(gb.berry, 4)} · ${approx(gb.rate, 3)}`);
    put('roWell', gw.st ? `${fstr(gw.st.k)} · ${fstr(gw.st.g00)} · ${fstr(gw.st.budget)} · ${gw.st.captured}/10 · ${gw.st.red2 ? fstr(gw.st.red2) : L('无（M = 0）', 'none (M = 0)')}` : `${approx(gw.K, 3)} · ${approx(1 - gw.K, 3)} · 1 · ${gw.captured}/10 · ${gw.K > 0 ? approx((4 * (1 - gw.K)) / (4 - gw.K), 4) : '—'}`);
    put('roEscape', ge.st ? `${fstr(ge.st.b)} · ${fstr(ge.st.drive)} ${rel(ge.st.can)} 3/5 · ${ge.st.arch.label} · ${fstr(ge.st.tax)} · ${ge.st.can ? L('逃逸', 'escapes') : L('滑回 e₁', 'slides back to e₁')}` : `${approx(ge.b, 3)} · ${approx(ge.drive, 3)} · Δκ₃ ${approx(ge.geo.gram, 3)} · ${ge.can ? L('逃逸', 'escapes') : L('滑回 e₁', 'slides back to e₁')}`);
    put('roFunnel', `${gf.f ? `n ${approx(gf.v, 2)}` : `n = ${gf.k}`} · ${approx(gf.theta, 6)} · ${approx(gf.err, 4)} · ${!gf.f && gf.k >= 2 ? approx(sn(1) ** (gf.k - 2) * (1 - THETA_STAR), 4) : '—'} · ${L('否（0 &lt; 1/2）', 'no (0 &lt; 1/2)')}`);
    put('roLock', gl.locked ? `${L('锁定', 'lock')} · ${L('目录表逃逸', 'catalog escapes')} · ${L('落在', 'lands on')} a₀ · g(a₀, a₀) = 1/2` : gl.f ? `${approx(gl.v, 2)}` : `${ROW_NAMES[gl.row]} · ${TABLES.sub.deficits[gl.row]} / ${TABLES.root.deficits[gl.row]} · ${L('目录表逃逸', 'catalog escapes')} · ${TABLES.root.deficits[gl.row] === 0 ? L('落地', 'landing') : L('未落地', 'no landing yet')}`);
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      berry: ['detGram3', gb.st ? fstr(gb.st.gram) : '≈ ' + fix(gb.gram, 3)],
      well: ['g₀₀', gw.st ? fstr(gw.st.g00) : '≈ ' + fix(1 - gw.K, 3)],
      escape: ['b₃', ge.st ? fstr(ge.st.b) : '≈ ' + fix(ge.b, 3)],
      funnel: ['θ', '≈ ' + fix(gf.theta, 4)],
      lock: [L('行', 'row'), gl.locked ? L('锁定', 'lock') : gl.f ? '≈ ' + fix(gl.v, 2) : ROW_NAMES[gl.row]]
    }[s];
    put('keyPill', `${pillKey[0]} <strong>${pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = marks({
      berry: 'detGram3(e₁, b, e₂) = 1 − 2q²/n² = p²/n² · tan(Ω/2) = p/(n + 2q) · γ = −Ω/2',
      well: 'g₀₀ = 1 − κ<sub>attn</sub> · κ(r) = κ<sub>attn</sub>/(1 + (r/w)²) · a = 0.6∇κ − 3.5κv',
      escape: 'canEscape ⇔ 1/5 + b₃ &gt; 3/5 · Δκ₃ = p²/(2q² + p²) ≤ b₃',
      funnel: 'θ<sub>n+1</sub> = cos θ<sub>n</sub> · |cos<sup>[n+2]</sup>x − θ*| ≤ (sin 1)ⁿ(1 − θ*) · κ* = 1 − κ*',
      lock: 'diagonal(f, g)(a) = f(g(a, a)) · g(a₀) = diagonal(f, g) ⇒ f(g(a₀, a₀)) = g(a₀, a₀)'
    }[s]);
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    apexChips.set(gb.f ? null : String(gb.k), true);
    kapChips.set(gw.f ? null : String(gw.k), true);
    borrowChips.set(ge.f ? null : String(ge.k), true);
    startChips.set(String(state.start), true);
    iterChips.set(!gf.f && [0, 2, 5, 10].includes(gf.k) ? String(gf.k) : null, true);
    rowChips.set(gl.f ? null : String(gl.k), true);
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
      case 'berry':
        return f > 0 ? `${APEX[k].label} → ${APEX[k + 1].label}` : APEX[k].label;
      case 'well':
        return f > 0 ? `κ ${approx(lerpAt(KAPF, { k, f }), 3)}` : `κ = ${fstr(KAPS[k])}`;
      case 'escape':
        return f > 0 ? `b₃ ${approx(v / 4, 3)}` : `b₃ = ${fstr(B3[k])}`;
      case 'funnel':
        return f > 0 ? `n ${approx(v, 2)}` : `n = ${k}`;
      default:
        if (f > 0) return k < 3 ? `${ROW_NAMES[k]} → ${ROW_NAMES[k + 1]}` : `a₀ → ${L('锁定', 'lock')}`;
        return k < 4 ? ROW_NAMES[k] : L('锁定', 'lock');
    }
  }
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.berry.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: RAILS.berry.max,
    t: STILL.berry,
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
  const startIn = (v) => clamp(Math.round(Number(v)) || 0, 0, COBWEB_STARTS.length - 1);
  const apexChips = kit.chips($('apexChips'), 'apex', (v) => steer('berry', () => clock.set(stationIn('berry', v))));
  const kapChips = kit.chips($('kapChips'), 'kap', (v) => steer('well', () => clock.set(stationIn('well', v))));
  const borrowChips = kit.chips($('borrowChips'), 'borrow', (v) => steer('escape', () => clock.set(stationIn('escape', v))));
  const startChips = kit.chips($('startChips'), 'start', (v) => steer('funnel', () => (state.start = startIn(v))));
  const iterChips = kit.chips($('iterChips'), 'iter', (v) => steer('funnel', () => clock.set(stationIn('funnel', v))));
  const rowChips = kit.chips($('rowChips'), 'row', (v) => steer('lock', () => clock.set(stationIn('lock', v))));
  /** One step forward on the rail of the card, from the start again once the rail has ended. */
  function nextStep() {
    stopBootPlay();
    clock.pause();
    // the station at or just below the present value: from between two stations the next one is the upper of them
    const k = Math.floor(state.at[state.scene] + TINY),
      end = rail().max;
    if (k >= end) clock.set(0);
    stopAt = (k >= end ? 0 : k) + 1;
    clock.play();
  }
  $('stageAct').addEventListener('click', nextStep);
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
      key = (cards.current || 'idle') + '|' + regimeOf(m) + '|' + state.lens + '|' + two.join('|');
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
  const vecText = (v) => `(${v.map((x) => String(x).replace('-', '−')).join(', ')})`;
  function benchmarks() {
    return {
      spectrum: APEX.map((s) => ({ label: s.label, gram: fstr(s.gram), tax: fstr(s.tax), ok: s.ok, nonneg: s.nonneg })),
      anchor: APEX.map((s) => ({ label: s.label, formula: String(s.anchor.formula), cof: String(s.anchor.cof), ok: s.anchor.ok && s.anchor.normalized })),
      doubled: APEX.map((s) => ({ label: s.label, doubled: vecText(s.doubled), zero: s.doubledZero })),
      omega: APEX.map((s) => ({ label: s.label, omega: s.omega, deg: s.omega / DEG, tanOk: s.tanOk, turn: HOLONOMY[s.k], turnDeg: HOLONOMY[s.k] / DEG, berry: s.berry, len: s.len / DEG, rate: s.rate })),
      quarter: fstr(GRAM_QUARTER),
      bargmann: {
        lean1: ctext(BARG.lean1),
        lean2: ctext(BARG.lean2),
        ok1: BARG.ok1,
        ok2: BARG.ok2,
        loops: BARG.loops.map((l) => ({ name: l.name, S: fstr(l.S), D: fstr(l.D), lhs: fstr(l.lhs), rhs: fstr(l.rhs), ok: l.ok, trace: ctext(l.trace), traceOk: l.traceOk, phase: l.phase }))
      },
      cochain: COCHAIN.map((c) => ({ label: c.label, path: fstr(c.path), loop: fstr(c.loop), ends: fstr(c.ends) })),
      well: WELL.map((w) => ({ k: fstr(w.k), g00: fstr(w.g00), budget: fstr(w.budget), pq: w.pq, spreadOk: w.spreadOk, red2: w.red2 ? fstr(w.red2) : null, redOk: w.redOk, captured: w.captured, jet: w.jet.map(fstr), fr: w.fr })),
      jet: JET1.map(fstr),
      fractran: { iffOk: FR.iffOk, detOk: FR.detOk, endThree: FR.endThree, halted: FR.halted, stable: FR.stable, budget: BUDGET },
      escape: ESC.map((e) => ({ b: fstr(e.b), drive: fstr(e.drive), can: e.can, reach: fstr(e.reach), arch: e.arch.label, tax: fstr(e.tax), paid: e.paid })),
      threshold: fstr(THRESHOLD),
      theta: { star: THETA_STAR, deg: THETA_STAR / DEG, sin: SIN_STAR, fixedDev: BOUND.fixedDev, ratio: BOUND.ratio, ratioDev: BOUND.ratioDev },
      bound: { ok: BOUND.ok, all: BOUND.all, worst: BOUND.worst },
      kstar: { k: fstr(KSTAR), fixed: LOCK4.fixed, cycle: LOCK4.cycle.map(fstr), waist: fstr(LOCK4.waist.sum), axis: fstr(LOCK4.axis), axisReadings: LOCK4.axisReadings.map(fstr), outer: fstr(LOCK4.outer), alter: LOCK4.alter },
      tables: {
        sub: { twisted: TABLES.sub.twisted.map(fstr), deficits: TABLES.sub.deficits, escaped: TABLES.sub.escaped },
        root: { twisted: TABLES.root.twisted.map(fstr), deficits: TABLES.root.deficits, escaped: TABLES.root.escaped, landing: TABLES.root.landing, fixed: TABLES.root.fixed ? fstr(TABLES.root.fixed) : null, fixedOk: TABLES.root.fixedOk },
        bits3: TABLES.bits3,
        bits4: TABLES.bits4,
        halves: TABLES.halves,
        unitEscaped: TABLES.unit.escaped
      },
      order: { XY: vecText(ORDER.XY), YX: vecText(ORDER.YX), n2: ORDER.n2.map(String), stepXY: ORDER.stepXY, enabledYX: ORDER.enabledYX, xa: vecText(ORDER.xa), ya: vecText(ORDER.ya) }
    };
  }
  const BENCH = benchmarks();
  const count = (xs, f) => xs.filter(f).length;
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    spectrum: () => `${BENCH.spectrum.map((s) => `${s.label} ${s.gram}`).join(', ')} (${count(BENCH.spectrum, (s) => s.ok)}/5)`,
    anchor: () => `${count(BENCH.anchor, (s) => s.ok)}/5`,
    berry: () => `Ω ≈ ${BENCH.omega.map((o) => fix(o.deg, 2) + '°').join(', ')}; ${L('转角', 'turns')} ≈ ${BENCH.omega.map((o) => fix(abs(o.turnDeg), 2) + '°').join(', ')}`,
    bargmann: () => `${BENCH.bargmann.lean1}, ${BENCH.bargmann.lean2}; ${BENCH.bargmann.loops.map((l) => `${l.name}: S² + D² = ${l.lhs}`).join(L('；', '; '))}`,
    exact: () => `${BENCH.doubled.map((d) => d.doubled).join(', ')}; Σ d₀ = ${BENCH.cochain[0].path}, ${BENCH.cochain[0].loop}`,
    well: () => BENCH.well.map((w) => `${w.k} → ${w.g00}`).join(', '),
    capture: () => BENCH.well.map((w) => `${w.captured}/10`).join(', '),
    jet: () => `kappaJetAt(1) = ⟨${BENCH.jet.join(', ')}⟩`,
    fractran: () => `${BENCH.well.map((w) => `2^${w.fr.two}·3^${w.fr.three}`).join(', ')}; 3^${BENCH.fractran.endThree} ${BENCH.fractran.halted ? L('停机', 'halts') : ''}`,
    redshift: () => BENCH.well.filter((w) => w.red2).map((w) => w.red2).join(', '),
    escape: () => BENCH.escape.map((e) => `${e.drive} ${e.can ? '&gt;' : '&lt;'} 3/5`).join(', '),
    arch: () => BENCH.escape.map((e) => `${e.arch} ${e.tax}`).join(', '),
    theta: () => `θ* ≈ ${fix(BENCH.theta.star, 6)}, sin θ* ≈ ${fix(BENCH.theta.sin, 6)}`,
    bound: () => `${BENCH.bound.ok}/${BENCH.bound.all}`,
    kstar: () => `1 − 1/2 = ${BENCH.kstar.k}; ${BENCH.kstar.cycle.join(' → ')}`,
    escaped: () => `${BENCH.tables.sub.deficits.join(', ')}; ${BENCH.tables.bits4.esc}/${BENCH.tables.bits4.all}`,
    landing: () => `a₀, g(a₀, a₀) = ${BENCH.tables.root.fixed}; ${BENCH.tables.halves.fixedOk}/${BENCH.tables.halves.lands}`,
    order: () => `${BENCH.order.XY} · ${BENCH.order.YX}`
  };
  /** The text of the NUM box. */
  function numText(say) {
    const B = BENCH,
      list = (xs) => xs.join(say('、', ', ')),
      lp = B.bargmann.loops,
      w = B.well,
      e = B.escape,
      t = B.tables;
    return say(
      `页面打开时，脚本用整数和分数精确核对格拉姆行列式、巴格曼迹、时钟井预算、档位逃逸不等式、FRACTRAN 步进和有限表格等例子。三角函数、平行移动、弧长、贝里相位、余弦迭代和时钟井轨迹用浮点计算。卡 1：站点 ${list(B.spectrum.map((s) => s.label))} 的 detGram3(e₁, [q:q:p], e₂) 依次为 ${list(B.spectrum.map((s) => s.gram))}，与 p²/(2q² + p²) 相符 ${count(B.spectrum, (s) => s.ok)}/5，≥ 0 的有 ${count(B.spectrum, (s) => s.nonneg)}/5；三锚公式与格拉姆矩阵按余子式展开的行列式在整数向量上相等，除以范数之积又等于 detGram3 的有 ${count(B.anchor, (s) => s.ok)}/5（[1:1:1] 给出 ${B.anchor[2].formula}，[1:1:2] 给出 ${B.anchor[3].formula}）；triad(b, e₁, b) 依次为 ${list(B.doubled.map((d) => d.doubled))}，detGram3(e₁, b, triad(b, e₁, b)) = 0 的有 ${count(B.doubled, (d) => d.zero)}/5；detGram3(1, pHalf, qHalf) = ${B.quarter}；tan(Ω/2) 与 0、1/7、2 − √3、√6 − 2、1 相符 ${count(B.omega, (o) => o.tanOk)}/5，Ω ≈ ${list(B.omega.map((o) => fix(o.deg, 3) + '°'))}，墨色切向量绕 e₁ → e₂ → b → e₁ 一圈的转角 ≈ ${list(B.omega.map((o) => fix(o.turnDeg, 3) + '°'))}，路长 ≈ ${list(B.omega.map((o) => fix(o.len, 3) + '°'))}，时钟率 ≈ ${list(B.omega.map((o) => fix(o.rate, 4)))}；2 × 2 有理矩阵直接相乘得 tripleBargmann(e₃, e₁, e₂) = ${B.bargmann.lean1}、tripleBargmann(e₃, e₁, −e₂) = ${B.bargmann.lean2}；回路 ${lp[0].name} 的 S = ${lp[0].S}、D = ${lp[0].D}，S² + D² = ${lp[0].lhs}，2(1 + a·b)(1 + b·c)(1 + c·a) = ${lp[0].rhs}，三重迹 ${lp[0].trace}，回程相位 −arctan(D/S) ≈ ${fix(lp[0].phase, 6)}；回路 ${lp[1].name}（b = (2, 2, 1)/3）的 S = ${lp[1].S}、D = ${lp[1].D}，S² + D² = ${lp[1].lhs} = ${lp[1].rhs}，三重迹 ${lp[1].trace}；0 上链 κ(·, e₁) 沿五条路径的边差之和都是 ${B.cochain[0].path}（= κ(e₂, e₁) − κ(e₁, e₁)），绕五个回路都是 ${B.cochain[0].loop}。卡 2：κ<sub>attn</sub> = ${list(w.map((x) => x.k))} 时 g₀₀ = ${list(w.map((x) => x.g00))}，κ<sub>attn</sub> + g₀₀ = 1 的有 ${count(w, (x) => x.budget === '1')}/5；使 κ(p, q) = κ<sub>attn</sub> 的整数比 [p:q] 依次为 ${list(w.map((x) => (x.pq ? `[${x.pq[0]}:${x.pq[1]}]` : '—')))}（1/3 没有），在这些点上 κ + spread = 1；取 r₁ = 1、r₂ = 4、2M = κ<sub>attn</sub>，红移比的平方 4(1 − κ<sub>attn</sub>)/(4 − κ<sub>attn</sub>) = ${list(w.filter((x) => x.red2).map((x) => x.red2))}，都在 0 与 1 之间（${count(w, (x) => x.redOk)}/4）；每档对十条入射路径做浮点 RK4 积分，步长 0.01，每条最多 500 步。到第 500 步（t = 5）为止，每一步都留在时钟面内的路径才计为捕获，各档依次为 ${list(w.map((x) => x.captured))} 条。单位幅值的射流 kappaJetAt(1) = ⟨${B.jet.join(', ')}⟩；FRACTRAN [3/2, 5/2] 从 2³⁰ 走 ${list(w.map((x) => x.fr.steps))} 步后依次是 ${list(w.map((x) => `2^${x.fr.two} · 3^${x.fr.three}`))}，5 的指数都是 0；前 30 步中 step 与 Step 一致 ${B.fractran.iffOk}/30、第二条规则的候选不是后继 ${B.fractran.detOk}/30，30 步后是 3^${B.fractran.endThree}，${B.fractran.halted ? '没有规则可用' : '仍可继续'}，再走 1 到 5 步不变 ${B.fractran.stable}/5。卡 3：b₃ = ${list(e.map((x) => x.b))} 时驱动 1/5 + b₃ = ${list(e.map((x) => x.drive))}，大于 3/5 的有 ${list(e.map((x) => (x.can ? '是' : '否')))}，阈值 b₃ = ${B.threshold}；行者被推到路长的 ${list(e.map((x) => x.reach))}；拱依次取 ${list(e.map((x) => x.arch))}，代价 Δκ₃ = ${list(e.map((x) => x.tax))}，不超过 b₃ 的有 ${count(e, (x) => x.paid)}/4。卡 4：θ* ≈ ${fix(B.theta.star, 9)}（≈ ${fix(B.theta.deg, 4)}°），|cos θ* − θ*| ≈ ${sci(B.theta.fixedDev)}，sin θ* ≈ ${fix(B.theta.sin, 6)}；四个起点的误差 |cos<sup>[n+2]</sup> x − θ*| 在 n = 0 到 8 共 ${B.bound.all} 处不超过 (sin 1)ⁿ(1 − θ*) 的有 ${B.bound.ok}/${B.bound.all}；从 0.3 出发第 31 与第 30 步误差之比 ≈ ${fix(B.theta.ratio, 6)}，与 −sin θ* 相差 ${sci(B.theta.ratioDev)}；κ ↦ 1 − κ 把 ${B.kstar.k} 送回自己，从 1/5 出发 ${B.kstar.cycle.join(' → ')}；[1:1] 的 κ + spread = ${B.kstar.waist}；[1:1:1] 在 e₁、e₂、e₃ 上的读数 ${list(B.kstar.axisReadings)}，detGram3(e₁, [1:1:1], e₂) = ${B.kstar.axis}；外部预算 ${B.kstar.outer} &lt; κ* = 1/2，能否改动本源：${B.kstar.alter ? '能' : '否'}。卡 5：目录表的扭曲对角 (${t.sub.twisted.join(', ')})，四行的缺口 ${list(t.sub.deficits)}，${t.sub.escaped ? '逃出表外' : '落在表内'}；本源表的扭曲对角 (${t.root.twisted.join(', ')}) 就是 a₀ 行，四行的缺口 ${list(t.root.deficits)}，f(g(a₀, a₀)) = g(a₀, a₀) = ${t.root.fixed}；{0, 1} 上的 3 × 3 表 ${t.bits3.all} 张中逃逸的 ${t.bits3.esc} 张，4 × 4 表 ${t.bits4.all} 张中逃逸的 ${t.bits4.esc} 张；{0, 1/2, 1} 上的 2 × 2 表 ${t.halves.all} 张中有 ${t.halves.lands} 张落地，落地行的对角格是 1/2 的有 ${t.halves.fixedOk}/${t.halves.lands}；f₀ = id、g₀ = 常值 true 时${t.unitEscaped ? '逃逸' : '不逃逸'}；ψ<sub>X</sub>ψ<sub>Y</sub> = ${B.order.XY}、ψ<sub>Y</sub>ψ<sub>X</sub> = ${B.order.YX}，范数平方 ${list(B.order.n2)}，乘以门 (1, 0, −2, 0) 依次得 ${B.order.xa}${B.order.stepXY ? ' = 5ψ<sub>X</sub>' : ''} 与 ${B.order.ya}${B.order.enabledYX ? '' : '，后者不能被 5 整除'}。数值演示，不是证明。`,
      `At page load, the script uses exact integer and fraction arithmetic for checks such as Gram determinants, Bargmann traces, clock-well budgets, escape inequalities at the chips, FRACTRAN steps and finite tables. It uses floating-point arithmetic for trigonometry, parallel transport, arc lengths, Berry phases, cosine iteration and clock-well trajectories. Card 1: at the stations ${list(B.spectrum.map((s) => s.label))}, detGram3(e₁, [q:q:p], e₂) is ${list(B.spectrum.map((s) => s.gram))}, matching p²/(2q² + p²) at ${count(B.spectrum, (s) => s.ok)}/5 and ≥ 0 at ${count(B.spectrum, (s) => s.nonneg)}/5; the three-anchor formula equals the cofactor determinant of the Gram matrix of the integer vectors and, divided by the product of the norms, equals detGram3 at ${count(B.anchor, (s) => s.ok)}/5 ([1:1:1] gives ${B.anchor[2].formula}, [1:1:2] gives ${B.anchor[3].formula}); triad(b, e₁, b) is ${list(B.doubled.map((d) => d.doubled))}, and detGram3(e₁, b, triad(b, e₁, b)) = 0 at ${count(B.doubled, (d) => d.zero)}/5; detGram3(1, pHalf, qHalf) = ${B.quarter}; tan(Ω/2) matches 0, 1/7, 2 − √3, √6 − 2 and 1 at ${count(B.omega, (o) => o.tanOk)}/5, Ω ≈ ${list(B.omega.map((o) => fix(o.deg, 3) + '°'))}, the ink tangent vector carried once round e₁ → e₂ → b → e₁ turns by ≈ ${list(B.omega.map((o) => fix(o.turnDeg, 3) + '°'))}, the paths are ≈ ${list(B.omega.map((o) => fix(o.len, 3) + '°'))} long and the clock rates ≈ ${list(B.omega.map((o) => fix(o.rate, 4)))}; multiplying rational 2 × 2 matrices gives tripleBargmann(e₃, e₁, e₂) = ${B.bargmann.lean1} and tripleBargmann(e₃, e₁, −e₂) = ${B.bargmann.lean2}; the loop ${lp[0].name} has S = ${lp[0].S}, D = ${lp[0].D}, S² + D² = ${lp[0].lhs} and 2(1 + a·b)(1 + b·c)(1 + c·a) = ${lp[0].rhs}, triple trace ${lp[0].trace} and return phase −arctan(D/S) ≈ ${fix(lp[0].phase, 6)}; the loop ${lp[1].name} (b = (2, 2, 1)/3) has S = ${lp[1].S}, D = ${lp[1].D}, S² + D² = ${lp[1].lhs} = ${lp[1].rhs} and triple trace ${lp[1].trace}; the edge differences of the 0-cochain κ(·, e₁) add up to ${B.cochain[0].path} along each of the five paths (= κ(e₂, e₁) − κ(e₁, e₁)) and to ${B.cochain[0].loop} round each of the five loops. Card 2: for κ<sub>attn</sub> = ${list(w.map((x) => x.k))}, g₀₀ = ${list(w.map((x) => x.g00))}, with κ<sub>attn</sub> + g₀₀ = 1 at ${count(w, (x) => x.budget === '1')}/5; the integer ratios [p:q] with κ(p, q) = κ<sub>attn</sub> are ${list(w.map((x) => (x.pq ? `[${x.pq[0]}:${x.pq[1]}]` : '—')))} (none for 1/3), and κ + spread = 1 at them; with r₁ = 1, r₂ = 4 and 2M = κ<sub>attn</sub> the squared redshift ratio 4(1 − κ<sub>attn</sub>)/(4 − κ<sub>attn</sub>) is ${list(w.filter((x) => x.red2).map((x) => x.red2))}, between 0 and 1 at ${count(w, (x) => x.redOk)}/4. At each station the script integrates ten incoming paths with floating-point RK4, using a step size of 0.01 and at most 500 steps per path. It counts a path as captured if it stays inside the sheet at every step through step 500 (t = 5). The counts are ${list(w.map((x) => x.captured))}, respectively. The unit-amplitude profile has jet kappaJetAt(1) = ⟨${B.jet.join(', ')}⟩. FRACTRAN [3/2, 5/2] run from 2³⁰ for ${list(w.map((x) => x.fr.steps))} steps gives ${list(w.map((x) => `2^${x.fr.two} · 3^${x.fr.three}`))}, with exponent 0 on 5 every time; over the first 30 steps step agrees with Step at ${B.fractran.iffOk}/30 and the candidate of the second rule is not a successor at ${B.fractran.detOk}/30; after 30 steps the state is 3^${B.fractran.endThree}, ${B.fractran.halted ? 'no rule applies' : 'a rule still applies'}, and 1 to 5 further steps leave it at ${B.fractran.stable}/5. Card 3: for b₃ = ${list(e.map((x) => x.b))} the drive 1/5 + b₃ is ${list(e.map((x) => x.drive))}, above 3/5: ${list(e.map((x) => (x.can ? 'yes' : 'no')))}, the threshold being b₃ = ${B.threshold}; the walker gets ${list(e.map((x) => x.reach))} of the way; the arches are ${list(e.map((x) => x.arch))} at the taxes Δκ₃ = ${list(e.map((x) => x.tax))}, no more than b₃ at ${count(e, (x) => x.paid)}/4. Card 4: θ* ≈ ${fix(B.theta.star, 9)} (≈ ${fix(B.theta.deg, 4)}°), |cos θ* − θ*| ≈ ${sci(B.theta.fixedDev)}, sin θ* ≈ ${fix(B.theta.sin, 6)}; the errors |cos<sup>[n+2]</sup> x − θ*| of the four starts for n = 0 to 8 stay within (sin 1)ⁿ(1 − θ*) at ${B.bound.ok}/${B.bound.all}; from 0.3 the ratio of the errors at steps 31 and 30 is ≈ ${fix(B.theta.ratio, 6)}, ${sci(B.theta.ratioDev)} from −sin θ*; κ ↦ 1 − κ sends ${B.kstar.k} to itself and runs ${B.kstar.cycle.join(' → ')} from 1/5; [1:1] has κ + spread = ${B.kstar.waist}; [1:1:1] reads ${list(B.kstar.axisReadings)} on e₁, e₂ and e₃, and detGram3(e₁, [1:1:1], e₂) = ${B.kstar.axis}; the outer budget ${B.kstar.outer} &lt; κ* = 1/2, root alterable: ${B.kstar.alter ? 'yes' : 'no'}. Card 5: the twisted diagonal of the catalog is (${t.sub.twisted.join(', ')}), its four rows differ from it in ${list(t.sub.deficits)} cells, and it ${t.sub.escaped ? 'escapes the table' : 'lands in the table'}; the twisted diagonal (${t.root.twisted.join(', ')}) of the root table is its row a₀, the deficits are ${list(t.root.deficits)}, and f(g(a₀, a₀)) = g(a₀, a₀) = ${t.root.fixed}; over {0, 1}, ${t.bits3.esc} of ${t.bits3.all} tables of size 3 × 3 and ${t.bits4.esc} of ${t.bits4.all} of size 4 × 4 escape; over {0, 1/2, 1}, ${t.halves.lands} of the ${t.halves.all} tables of size 2 × 2 land, with the diagonal cell of the landing row equal to 1/2 at ${t.halves.fixedOk}/${t.halves.lands}; f₀ = id with the constant g₀ = true ${t.unitEscaped ? 'escapes' : 'does not escape'}; ψ<sub>X</sub>ψ<sub>Y</sub> = ${B.order.XY} and ψ<sub>Y</sub>ψ<sub>X</sub> = ${B.order.YX} have squared norms ${list(B.order.n2)}, and times the gate (1, 0, −2, 0) they give ${B.order.xa}${B.order.stepXY ? ' = 5ψ<sub>X</sub>' : ''} and ${B.order.ya}${B.order.enabledYX ? '' : ', the latter not divisible by 5'}. A numerical illustration, not a proof.`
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
  /** A table given to the probe: rows of "p/q" strings, whole numbers or 0.5. */
  const tableIn = (T) => T.map((r) => r.map((x) => toQ(x) || (x === 0.5 ? HALF : null)));
  const snapshot = () => {
    const m = calc(),
      b = m.berry,
      w = m.well,
      e = m.escape,
      f = m.funnel,
      l = m.lock;
    return plain({
      preset: cards.current || null,
      scene: state.scene,
      at: state.at,
      lens: state.lens ? 'gr-attention' : 'omega',
      lang: TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh',
      camera: { ...sc.cam, view: state.cam },
      palette: { ...P },
      regime: regimeOf(m),
      berry: { k: b.k, moving: b.f > 0, apex: b.apex, elevation: b.el, detGram3: b.gram, omega: b.omega, berryPhase: b.berry, clockRate: b.rate, lengthDeg: b.len / DEG, exact: b.st ? { label: b.st.label, detGram3: qs(b.st.gram), omega: OMEGA_TEXT[b.st.k], berryPhase: BERRY_TEXT[b.st.k] } : null, holonomy: loopTransport(b.apex, 4).turn },
      well: { k: w.k, moving: w.f > 0, kappa: w.K, g00: 1 - w.K, captured: w.captured, paths: w.paths.map((p) => ({ y0: p.y0, captured: p.captured })), exact: w.st ? { kappa: qs(w.st.k), g00: qs(w.st.g00), budget: qs(w.st.budget), red2: qs(w.st.red2) } : null },
      escape: { k: e.k, moving: e.f > 0, b3: e.b, drive: e.drive, canEscape: e.can, reach: e.reach, archElevation: e.geo.el, tax: e.geo.gram, exact: e.st ? { b3: qs(e.st.b), drive: qs(e.st.drive), reach: qs(e.st.reach), arch: e.st.arch.label, tax: qs(e.st.tax), canEscape: e.st.can } : null },
      funnel: { k: f.k, moving: f.f > 0, n: f.v, start: f.main.name, theta: f.theta, error: f.err, maxError: f.maxErr, thetaStar: THETA_STAR, canAlterRootTimeGravity: LOCK4.alter },
      lock: { k: l.k, moving: l.f > 0, row: ROW_NAMES[l.row], locked: l.locked, lift: l.lift, deficits: { catalog: TABLES.sub.deficits[l.row], root: TABLES.root.deficits[l.row] } },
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
  const AttentionHierarchy = Object.freeze({
    spatialWellPull: qs(PULL),
    localCounterAttn: qs(LOCAL),
    higherDimBorrows: B3.map(qs),
    threshold: qs(THRESHOLD),
    /** localCounterAttn + higherDimBorrow > spatialWellPull, exactly (fractions as "p/q" strings or whole numbers). */
    canEscapeSpatialGravity: (localCounterAttn = '1/5', higherDimBorrow = 0, spatialWellPull = '3/5') => {
      const a = toQ(localCounterAttn),
        b = toQ(higherDimBorrow),
        c = toQ(spatialWellPull);
      return a && b && c ? canEscapeSpatialGravity(a, b, c) : Number(localCounterAttn) + Number(higherDimBorrow) > Number(spatialWellPull);
    },
    /** The station of the arch that the borrow b₃ pays for, and the fraction of the way the walker is pushed. */
    archFor: (b3) => {
      const b = toQ(b3);
      return b ? { label: archFor(b).label, tax: qs(archFor(b).tax) } : null;
    },
    reachFraction: (b3) => {
      const b = toQ(b3);
      return b ? qs(quo(plus(LOCAL, b), times(TWO, PULL))) : null;
    },
    levels: ESC.map((x) => ({ b3: qs(x.b), drive: qs(x.drive), canEscape: x.can, reach: qs(x.reach), arch: x.arch.label, tax: qs(x.tax) }))
  });
  window.__ATTN_THETA_TEST__ = Object.freeze({
    /* pure mathematics, exact where the page is exact */
    /** detGram3 of three nonzero integer 3-vectors, exactly: detGram3([1,0,0], [q,q,p], [0,1,0]) = p²/(2q² + p²). */
    detGram3: (a, b, c) => qs(gram3(a, b, c)),
    archTax: (q, p) => qs(Qf(p * p, 2 * q * q + p * p)),
    stations: () => APEX.map((s) => ({ label: s.label, q: s.q, p: s.p, detGram3: qs(s.gram), tax: qs(s.tax), omega: s.omega, omegaText: OMEGA_TEXT[s.k], berryPhase: s.berry, clockRate: s.rate, lengthDeg: s.len / DEG, holonomy: HOLONOMY[s.k] })),
    /** Tr(P(r₁)P(r₂)P(r₃)) for integer Bloch vectors, from rational 2 × 2 matrices: { re, im } as "p/q". */
    tripleBargmann: (r1, r2, r3) => {
      const t = tripleBargmann(vq(r1), vq(r2), vq(r3));
      return { re: qs(t[0]), im: qs(t[1]) };
    },
    /** g₀₀ = 1 − κ_attn: exact for a fraction ("p/q" or a whole number), in floating point otherwise. */
    g00: (kappa) => {
      const k = toQ(kappa);
      return k ? qs(minus(ONE, k)) : 1 - Number(kappa);
    },
    kappaLevels: KAPS.map(qs),
    g00Levels: WELL.map((x) => qs(x.g00)),
    capturedAt: (kappa) => wellPaths(Number(toQ(kappa) ? fval(toQ(kappa)) : kappa)).filter((p) => p.captured).length,
    budget: (kappa) => {
      const k = toQ(kappa);
      return k ? qs(plus(k, minus(ONE, k))) : null;
    },
    kappaJetAtOne: JET1.map(qs),
    fractran: Object.freeze({ program: PROG2.map(([a, b]) => `${a}/${b}`), run: (k, n = 2n ** BigInt(BUDGET)) => String(runF(PROG2, Math.max(0, Math.floor(k)), BigInt(n))), step: (n) => { const s = fstep(PROG2, BigInt(n)); return s ? String(s.m) : null; }, halts: (n) => !fstep(PROG2, BigInt(n)) }),
    AttentionHierarchy,
    /** Root attention has no exterior: outerMetaBudget = 0 cannot exceed κ* = 1/2. */
    canAlterRootTimeGravity: (outerMetaBudget = 0, kStar = '1/2') => canAlterRootTimeGravity(toQ(outerMetaBudget) || ZERO, toQ(kStar) || KSTAR),
    outerMetaBudget: qs(ZERO),
    thetaStar: THETA_STAR,
    contraction: SIN_STAR,
    /** cos applied n times to θ₀ (floating point). */
    cosIterate: (theta0, n) => {
      const k = Math.max(0, Math.floor(Number(n) || 0));
      return iterate(Number(theta0), k)[k];
    },
    cosOrbit: (theta0, n) => iterate(Number(theta0), Math.max(0, Math.floor(Number(n) || 0))),
    errorBound: (n) => sn(1) ** Math.max(0, Number(n) - 2) * (1 - THETA_STAR),
    kappaStar: qs(KSTAR),
    involution: (k) => {
      const q = toQ(k);
      return q ? qs(involution(q)) : null;
    },
    diagonal: Object.freeze({
      catalog: SUB.map((r) => r.map(qs)),
      root: ROOT.map((r) => r.map(qs)),
      rows: ROW_NAMES.slice(),
      /** f(κ) = 1 − κ on each diagonal cell. */
      twisted: (T) => twisted(tableIn(T)).map(qs),
      deficits: (T) => deficits(tableIn(T)),
      isEscaped: (T) => isEscaped(tableIn(T)),
      landingRow: (T) => landingRow(tableIn(T)),
      /** The value of the landing row on its diagonal cell, and whether f fixes it; null when the table escapes. */
      fixedCell: (T) => {
        const t = tableIn(T),
          a = landingRow(t);
        return a < 0 ? null : { row: a, value: qs(t[a][a]), fixed: equal(fFlip(t[a][a]), t[a][a]) };
      }
    }),
    order: Object.freeze({ XY: ORDER.XY.map(String), YX: ORDER.YX.map(String), stepXY: ORDER.stepXY, enabledYX: ORDER.enabledYX }),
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
    setStart: after((k) => steer('funnel', () => (state.start = startIn(k)))),
    noteAt,
    benchmarks: () => plain(BENCH),
    /** Viewport coordinates of the handle at the rail value v of the present card, for drag targets. */
    handleAt: (v) => {
      const q = sc.p(handleWorld(v)),
        bx = $('cv').getBoundingClientRect();
      return { x: bx.left + q[0], y: bx.top + q[1] };
    }
  });
  window.TRV_THUMB = () => {
    cards.pick(DEFAULT);
    clock.pause();
    clock.set(STILL.berry);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
