/* OMEGA//PATH-VOLUME · 极小圆弧体有理路径积分、区域时间流速分异与空间体积—时钟反比守恒 · the rational path integral on
   the minimal arc body, regional clock rates and volume–clock reciprocity (Chapter 30, §30.5)
   World (kit.solid): z up. One spindle ℬ_Ω, its axis along x from the pole 0 (x = −1) to the pole 1 (x = +1), and five
   pictures:
     bundle   the far half of ℬ_Ω and its meridian section y = 0, the paths z_h(u) = 4h·u(1 − u) drawn at height 2·z_h in
              that section: the ink chord h = 0, the cyan stationary geodesic h* = 3/20, the magenta trial arc and the faint
              violet rest of the bundle; a magenta valley floor below (the mass) and an ink gauge of the arrival readings;
     rotor    the three rays h₀ − 1/8, h₀, h₀ + 1/8 in a smaller ℬ_Ω beside a dial: their Cayley rotors ψ(t) on the unit
              circle, the mean of the three and a violet disc whose area is K_Ω of the dial's;
     spindle  the spindle ℬ_Ω(ν) of aperture ν inside the glass of ℬ_Ω(1), its cyan waist ring, and a dial where the cyan
              bar R = 2ν/(1 + ν²) and the magenta column τ̇ = (1 − ν²)/(1 + ν²) end on the ink unit circle;
     schwarz  the magenta embedding of the isotropic Schwarzschild slice, a funnel through its throat (ρ = cosh²(s/2),
              ζ = 2·sinh(s/2), μ = e^(−s)), the ring of μ and its mirror 1/μ, an ink and a violet cell, and the lune
              between the meridians m₁ (cyan) and m₂ (magenta) on the violet mother sphere;
     memory   ℬ_Ω with the twin paths round its waist, the ink cut plane 𝒲_M through the waist, the arc tangent v split into
              its cyan time part P_M v and magenta space part P_M⊥ v, and the two detector columns P₊ and P₋.
   Fractions are pairs of big integers [p, q], q > 0; a number is printed after “=” only when the printed digits are the
   value and after “≈” when they round it. A rail value between two stations is a real state of its own: its numbers are
   computed in floating point and printed after “≈”. Colours are read from the CSS tokens at every frame, so a change of
   theme repaints at once; amber stays with the HTML handle and the active controls, red stays in the OPEN box.
   Probe and controls: window.__pathVolumeLab. */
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
    quo = ([a, b], [c, d]) => frac(a * d, b * c),
    neg = ([a, b]) => [-a, b];
  const ZERO = whole(0),
    ONE = whole(1),
    TWO = whole(2),
    HALF = frac(1n, 2n);
  const sq = (a) => times(a, a);
  const powQ = (a, n) => range(n).reduce((s) => times(s, a), ONE);
  const sumQ = (xs) => xs.reduce((s, x) => plus(s, x), ZERO);
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const equal = (a, b) => cmp(a, b) === 0;
  const isZero = (a) => a[0] === 0n;
  const Qf = (p, q) => frac(BigInt(p), BigInt(q));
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
  /** The relation before a printed number: “=” before digits that are the value, “≈” before digits that round it. */
  function relQ(q, d = 4) {
    const { text, exact } = decimals(q, d);
    return `${exact ? '=' : '≈'} ${text}`;
  }
  /** “= p/q” and, when the fraction is not a whole number, its decimal after = or ≈. */
  const both = (q, d = 4) => (q[1] === 1n ? `= ${fstr(q)}` : `= ${fstr(q)} ${relQ(q, d)}`);
  const approx = (x, d = 4) => `≈ ${fix(x, d)}`;
  const SUPS = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /** A small positive deviation in scientific notation with a true superscript exponent; 0 stays 0. */
  const sci = (x) => {
    if (!(x > 0)) return '0';
    const [mant, e] = x.toExponential(1).split('e');
    return `${mant} × 10${[...e.replace('+', '')].map((c) => SUPS[c]).join('')}`;
  };
  const tuple = (t) => `⟨${t.map(fstr).join(', ')}⟩`;
  const fracs = (t) => `(${t.map(fstr).join(', ')})`;
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;

  /* ---------- integer quaternions, the heap triad and the normalized Gram determinant of the Lean modules ---------- */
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
  const qneg = (a) => a.map((x) => -x);
  const qnonzero = (a) => a.some((x) => x !== 0n);
  const triad = (a, b, c) => qmul(qmul(a, qconj(b)), c);
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(TWO, barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  /** RayEquiv of OmegaTernionHeap: both nonzero and k·a = l·b for some nonzero integers k, l (a ∥ b over ℤ). */
  const rayEquiv = (a, b) => qnonzero(a) && qnonzero(b) && range(4).every((i) => range(4).every((j) => a[i] * b[j] === a[j] * b[i]));
  const Q_ONE = qv(1, 0, 0, 0),
    P_HALF = qv(1, 1, 0, 0),
    Q_HALF = qv(1, 0, 1, 0);
  const GRAM_ORTHO = detGram3(Q_ONE, P_HALF, Q_HALF);

  /* ---------- second-order jets ℚ[η]/(η³) ---------- */
  const jadd = (a, b) => a.map((x, i) => plus(x, b[i]));
  const jscale = (k, a) => a.map((x) => times(k, x));
  const jconst = (c) => [c, ZERO, ZERO];
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const jeq = (a, b) => a.every((x, i) => equal(x, b[i]));
  /** kappaJetAt(x): the inverse of 1 + (x + η)² = ⟨1 + x², 2x, 1⟩. */
  const kappaJetAt = (x) => jinv([plus(ONE, sq(x)), times(TWO, x), ONE]);
  /** The closed form of kappa_jet: ⟨1/(1 + x²), −2x/(1 + x²)², (3x² − 1)/(1 + x²)³⟩. */
  const kappaJetClosed = (x) => {
    const d = plus(ONE, sq(x));
    return [quo(ONE, d), quo(neg(times(TWO, x)), sq(d)), quo(minus(times(whole(3), sq(x)), ONE), powQ(d, 3))];
  };
  /** compose(g, f) = g₀ + g₁ f + g₂ f², first = linear coefficient, second = twice the quadratic one (Jet2). */
  const compose = (g, f) => jadd(jadd(jconst(g[0]), jscale(g[1], f)), jscale(g[2], jmul(f, f)));
  const first = (f) => f[1],
    second = (f) => times(TWO, f[2]);
  const ETA = [ZERO, ONE, ZERO];
  const ETA_CUBE = jmul(jmul(ETA, ETA), ETA);
  const JET1 = kappaJetAt(ONE);
  /* near ν = 1: τ̇ = 2κ(ν) − 1 and R = 2ν·κ(ν) with κ the jet above and ν = 1 + η */
  const TD_JET = jadd(jscale(TWO, JET1), jconst(whole(-1)));
  const R_JET = jscale(TWO, jmul([ONE, ONE, ZERO], JET1));
  const CIRCLE_JET = jadd(jmul(TD_JET, TD_JET), jmul(R_JET, R_JET));

  /* ---------- card 1: one span, many clocks ---------- */
  const MU0 = Qf(1, 5),
    GAM = Qf(6, 5);
  const H1 = [Qf(-3, 10), ZERO, Qf(3, 20), Qf(9, 20), Qf(3, 5)];
  const H1F = H1.map(fval),
    STAR = 2,
    H_STAR = fval(H1[STAR]);
  const zh = (h, s) => times(times(whole(4), h), times(s, minus(ONE, s)));
  const zdot = (h, s) => times(times(whole(4), h), minus(ONE, times(TWO, s)));
  /** Simpson's rule on [0, 1] with one panel: exact for polynomials of degree at most three. */
  const simpsonQ = (f) => times(Qf(1, 6), plus(plus(f(ZERO), times(whole(4), f(HALF))), f(ONE)));
  /** The three shares of the clock ledger at s on the arc z_h: kinetic ½ż², potential μ₀ − γ_g z, clock 1 − both. */
  const kinAt = (h, s) => times(HALF, sq(zdot(h, s)));
  const massAt = (h, s) => minus(MU0, times(GAM, zh(h, s)));
  const selfAt = (h, s) => minus(minus(ONE, kinAt(h, s)), massAt(h, s));
  /* the Schur form of τ: a + 2b·h + c·h² with a = 1 − μ₀, b = γ_g/3, c = −8/3, at x = 1, y = h */
  const SA = minus(ONE, MU0),
    SB = quo(GAM, whole(3)),
    SC = Qf(-8, 3);
  const scalarForm = (a, b, c, x, y) => plus(plus(times(a, sq(x)), times(times(TWO, b), times(x, y))), times(c, sq(y)));
  const schurValue = (a, b, c, x) => times(minus(a, quo(sq(b), c)), sq(x));
  const schurSquare = (b, c, x, y) => times(c, sq(plus(y, times(quo(b, c), x))));
  const SCHUR_PEAK = schurValue(SA, SB, SC, ONE);
  const tau1Closed = (h) => plus(plus(SA, times(Qf(4, 5), h)), times(SC, sq(h)));
  const B1 = H1.map((h, k) => {
    const tau = simpsonQ((s) => selfAt(h, s)),
      kin = simpsonQ((s) => kinAt(h, s)),
      mass = simpsonQ((s) => massAt(h, s)),
      j1 = minus(Qf(4, 5), times(Qf(16, 3), h)),
      schur = plus(schurValue(SA, SB, SC, ONE), schurSquare(SB, SC, ONE, h));
    return {
      k,
      h,
      tau,
      kin,
      mass,
      j1,
      closed: equal(tau, tau1Closed(h)),
      schurOk: equal(schur, tau) && equal(scalarForm(SA, SB, SC, ONE, h), tau),
      sharesOk: equal(plus(plus(tau, kin), mass), ONE)
    };
  });
  const tau1F = (h) => 0.8 + 0.8 * h - (8 / 3) * h * h;
  const j1F = (h) => 0.8 - (16 / 3) * h;
  /** The chain of vertices u = 0, 1/4, 1/2, 3/4, 1 along a path and its edge differences of u (a 0-cochain). */
  const U_CHAIN = [0, 1, 2, 3, 4].map((i) => Qf(i, 4));
  const edgeSum = (f, chain) => chain.slice(1).reduce((s, v, i) => plus(s, minus(f(v), f(chain[i]))), ZERO);
  const SPAN = (() => {
    const id = (u) => u,
      out = edgeSum(id, U_CHAIN),
      loop = edgeSum(id, [...U_CHAIN, ...U_CHAIN.slice(0, -1).reverse()]);
    return { out, loop, paths: H1.length, ok: equal(out, ONE) && isZero(loop) };
  })();
  /** The triad instances: out along z and back along z returns to the ray of x (right absorption), and the same on the left. */
  const ABSORB = H1.map((h) => {
    const z = qv(Number(h[1]), 0, Number(h[0]), 0),
      x = P_HALF,
      right = triad(x, z, z),
      left = triad(z, z, x);
    return { z, right, left, ok: rayEquiv(right, x) && rayEquiv(left, x) && right.every((c, i) => c === qn2(z) * x[i]) };
  });
  /** d₀, d₁, d₂ of OmegaSimplicialExactness on V = {0, 1, 2, 3} with values in ℤ, and the cone from base = 0. */
  const COCH = (() => {
    const V = 4,
      f = (x) => BigInt(x * x - 2 * x + 3),
      e0 = (x, y) => BigInt(3 * x - 2 * y + x * y + 1),
      d0 = (g) => (x, y) => g(y) - g(x),
      d1 = (e) => (x, y, z) => e(y, z) + e(x, y) - e(x, z),
      d2 = (F) => (x, y, z, w) => F(y, z, w) + F(x, y, w) - (F(x, z, w) + F(x, y, z));
    const F = d1(e0),
      base = 0,
      cone = (x, y) => F(base, x, y),
      dCone = d1(cone),
      G = (x, y, z) => (x === 0 && y === 1 && z === 2 ? F(x, y, z) + 1n : F(x, y, z)),
      df = d1(d0(f)),
      dF = d2(F),
      dG = d2(G);
    let d1d0 = 0,
      d2d1 = 0,
      coneBad = 0,
      broken = 0;
    for (let x = 0; x < V; x++)
      for (let y = 0; y < V; y++)
        for (let z = 0; z < V; z++) {
          if (df(x, y, z) !== 0n) d1d0++;
          if (dCone(x, y, z) !== F(x, y, z)) coneBad++;
          for (let w = 0; w < V; w++) {
            if (dF(x, y, z, w) !== 0n) d2d1++;
            if (dG(x, y, z, w) !== 0n) broken++;
          }
        }
    return { d1d0, d2d1, coneBad, broken, triples: V ** 3, quads: V ** 4 };
  })();

  /* ---------- card 2: Cayley rotors of three rays ---------- */
  const DELTA = Qf(1, 8),
    EPS0 = Qf(1, 32);
  const tau2 = (h) => minus(plus(HALF, times(HALF, h)), sq(h));
  const H2 = [ZERO, Qf(1, 8), Qf(1, 4), Qf(3, 8), HALF, Qf(3, 4)];
  const H2F = H2.map(fval),
    STAT2 = 2;
  /** The Cayley rotor ψ(t) = ((1 − t²)/(1 + t²), 2t/(1 + t²)). */
  const cayleyQ = (t) => {
    const d = plus(ONE, sq(t));
    return [quo(minus(ONE, sq(t)), d), quo(times(TWO, t), d)];
  };
  /** The integer quaternion of the rotor of t = p/q: (q² − p², 2pq, 0, 0). */
  const rotorQuat = ([p, q]) => [q * q - p * p, 2n * p * q, 0n, 0n];
  const HEAP_U = qv(1, 1, 1, 0),
    HEAP_V = qv(2, 0, 1, 1);
  const R2 = H2.map((h0, k) => {
    const hs = [minus(h0, DELTA), h0, plus(h0, DELTA)],
      tau = tau2(h0),
      ts = hs.map((hk) => quo(minus(tau2(hk), tau), EPS0)),
      psis = ts.map(cayleyQ),
      X = sumQ(psis.map((p) => p[0])),
      Y = sumQ(psis.map((p) => p[1])),
      K = quo(plus(sq(X), sq(Y)), whole(9)),
      auto = quo(sumQ(psis.flatMap((a) => psis.map((b) => plus(times(a[0], b[0]), times(a[1], b[1]))))), whole(9)),
      unitOk = psis.filter((p) => equal(plus(sq(p[0]), sq(p[1])), ONE)).length,
      j1 = minus(HALF, times(TWO, h0)),
      quats = ts.map(rotorQuat);
    let heap = 0;
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) if (equal(kapQ(triad(quats[i], HEAP_U, HEAP_V), triad(quats[j], HEAP_U, HEAP_V)), kapQ(quats[i], quats[j]))) heap++;
    /* the phase as a jet in η at h₀ + η: t = (J₁η − η²)/ε₀, and the rotor's first component 2κ(t) − 1 through compose */
    const tJet = [ZERO, quo(j1, EPS0), quo(whole(-1), EPS0)],
      kap0 = kappaJetAt(ZERO),
      comp = compose(kap0, tJet),
      chainOk = equal(first(comp), times(first(kap0), first(tJet))) && equal(second(comp), plus(times(second(kap0), sq(first(tJet))), times(first(kap0), second(tJet)))),
      xJet = jadd(jscale(TWO, comp), jconst(whole(-1)));
    return { k, h0, hs, tau, j1, j2: whole(-1), jet: [tau, j1, whole(-1)], ts, psis, X, Y, K, auto, autoOk: equal(auto, K), unitOk, heap, tJet, comp, chainOk, xJet };
  });
  const tau2F = (h) => 0.5 + h / 2 - h * h;
  const psiF = (t) => [(1 - t * t) / (1 + t * t), (2 * t) / (1 + t * t)];
  /** The floating-point rotors and fidelity of the bundle centred at h₀ (any real h₀). */
  function rotorF(h0) {
    const d = 1 / 8,
      e = 1 / 32,
      t0 = tau2F(h0),
      ts = [h0 - d, h0, h0 + d].map((hk) => (tau2F(hk) - t0) / e),
      psis = ts.map(psiF),
      X = psis.reduce((s, p) => s + p[0], 0),
      Y = psis.reduce((s, p) => s + p[1], 0);
    return { ts, psis, X, Y, K: (X * X + Y * Y) / 9, j1: 0.5 - 2 * h0, tau: t0 };
  }

  /* ---------- card 3: the aperture ν of the spindle ---------- */
  const NU_PQ = [
    [0, 1],
    [1, 3],
    [1, 2],
    [3, 4],
    [1, 1]
  ];
  const W_HALF = (Math.SQRT2 - 1) / 2,
    R_WAIST = 2 * W_HALF;
  /** The arc-to-chord ratio of a circular arc of unit chord and sagitta s. */
  const arcRatio = (s) => (s < 0.0000001 ? 1 : ((1 + 4 * s * s) / (2 * s)) * Math.atan(2 * s));
  const N3 = NU_PQ.map(([p0, q0], k) => {
    const p = BigInt(p0),
      q = BigInt(q0),
      n = p * p + q * q,
      nu = frac(p, q),
      R = frac(2n * p * q, n),
      Td = frac(q * q - p * p, n),
      V = powQ(R, 3),
      kTime = frac(q * q, n),
      spread = frac(p * p, n),
      vol3 = powQ(spread, 3);
    return {
      k,
      p,
      q,
      nu,
      R,
      Td,
      V,
      kTime,
      spread,
      vol3,
      circleOk: equal(plus(sq(Td), sq(R)), ONE),
      vOk: equal(sq(V), powQ(sq(R), 3)),
      sumOk: equal(plus(kTime, spread), ONE),
      ratio: arcRatio(W_HALF * fval(R))
    };
  });
  const NUF = N3.map((s) => fval(s.nu)),
    STAT3 = 2;
  const RF = (nu) => (2 * nu) / (1 + nu * nu),
    TdF = (nu) => (1 - nu * nu) / (1 + nu * nu);

  /* ---------- card 4: the isotropic Schwarzschild throat and the lune ---------- */
  const MU = [ZERO, Qf(1, 5), Qf(1, 3), HALF, ONE];
  const MUF = MU.map(fval),
    STAT4 = 2,
    MU_REF = 1;
  const clockQ = (mu) => quo(minus(ONE, mu), plus(ONE, mu));
  const S4 = MU.map((mu, k) => {
    const clock = clockQ(mu),
      stretch = sq(plus(ONE, mu)),
      vol = powQ(plus(ONE, mu), 6),
      volClock = powQ(quo(TWO, plus(ONE, clock)), 6),
      pos = !isZero(mu);
    /* M = 1 and R = 1/(2μ): ψ(R) = 1 + μ, ι(R) = μ/2, ψ(ι R) = 1 + 1/μ, ι′(R) = −μ², A(R) = R·ψ(R)² */
    let inv = null;
    if (pos) {
      const R = quo(ONE, times(TWO, mu)),
        psi = (r) => plus(ONE, quo(ONE, times(TWO, r))),
        iota = (r) => quo(ONE, times(whole(4), r)),
        A = (r) => times(r, sq(psi(r))),
        dIota = neg(quo(ONE, times(whole(4), sq(R)))),
        isoOk = equal(times(powQ(psi(iota(R)), 4), sq(dIota)), powQ(psi(R), 4)),
        arealOk = equal(A(iota(R)), A(R)),
        backOk = equal(iota(iota(R)), R),
        horizonOk = equal(minus(ONE, quo(TWO, A(R))), sq(clock)),
        throat = equal(A(R), TWO),
        aboveOk = cmp(A(R), TWO) >= 0;
      inv = { R, A: A(R), areal: quo(A(R), TWO), partner: quo(ONE, mu), isoOk, arealOk, backOk, horizonOk, throat, aboveOk, ok: isoOk && arealOk && backOk && horizonOk && aboveOk };
    }
    return { k, mu, clock, stretch, vol, volOk: equal(vol, volClock), inv, redshift: k > MU_REF ? quo(clock, clockQ(MU[MU_REF])) : null };
  });
  const clockF = (mu) => (1 - mu) / (1 + mu);
  const LUNE_PQ = [
    [0, 1],
    [1, 2],
    [1, 1],
    [2, 1],
    [1, 0]
  ];
  const LUNES = LUNE_PQ.map(([p0, q0], k) => {
    const p = BigInt(p0),
      q = BigInt(q0),
      n = p * p + q * q,
      kappa = frac(q * q, n),
      spread = frac(p * p, n),
      Q = [n, q * q - p * p, 2n * p * q, 0n],
      gram = detGram3(Q_ONE, P_HALF, Q),
      gramNeg = detGram3(Q_ONE, P_HALF, qneg(Q)),
      gramFlip = detGram3(Q_ONE, P_HALF, [n, p * p - q * q, 2n * p * q, 0n]);
    return {
      k,
      p,
      q,
      label: `[${p0}:${q0}]`,
      phi: 2 * Math.atan2(p0, q0),
      kappa,
      spread,
      Q,
      gram,
      gramNeg,
      gramFlip,
      wedge: frac(2n * p * q, n),
      ok: equal(gram, times(kappa, spread)),
      nonneg: cmp(gram, ZERO) >= 0,
      signOk: equal(gram, gramNeg) && equal(gram, gramFlip)
    };
  });
  const STAT_LUNE = 2;

  /* ---------- card 5: the observer's choice and the memory-window cut ---------- */
  const CUT_PQ = [
    [0, 1],
    [1, 3],
    [3, 4],
    [1, 1],
    [4, 3],
    [1, 0]
  ];
  /** A 2 × 2 matrix of fractions and the complex 2 × 2 matrices of the pinching (entries [re, im]). */
  const mmul = (A, B) => [0, 1].map((i) => [0, 1].map((j) => plus(times(A[i][0], B[0][j]), times(A[i][1], B[1][j]))));
  const meq = (A, B) => [0, 1].every((i) => [0, 1].every((j) => equal(A[i][j], B[i][j])));
  const msub = (A, B) => [0, 1].map((i) => [0, 1].map((j) => minus(A[i][j], B[i][j])));
  const madd = (A, B) => [0, 1].map((i) => [0, 1].map((j) => plus(A[i][j], B[i][j])));
  const ID2 = [
    [ONE, ZERO],
    [ZERO, ONE]
  ];
  const Z2 = [
    [ZERO, ZERO],
    [ZERO, ZERO]
  ];
  const cmulQ = (a, b) => [minus(times(a[0], b[0]), times(a[1], b[1])), plus(times(a[0], b[1]), times(a[1], b[0]))];
  const cmm = (A, B) => [0, 1].map((i) => [0, 1].map((j) => [0, 1].reduce((s, k) => {
    const c = cmulQ(A[i][k], B[k][j]);
    return [plus(s[0], c[0]), plus(s[1], c[1])];
  }, [ZERO, ZERO])));
  const ceq = (A, B) => [0, 1].every((i) => [0, 1].every((j) => equal(A[i][j][0], B[i][j][0]) && equal(A[i][j][1], B[i][j][1])));
  /** The pinching of the record {|1⟩⟨1|, |2⟩⟨2|}: keep the diagonal. */
  const pinch = (rho) => [0, 1].map((i) => [0, 1].map((j) => (i === j ? rho[i][j] : [ZERO, ZERO])));
  const CUTS = CUT_PQ.map(([p0, q0], k) => {
    const p = BigInt(p0),
      q = BigInt(q0),
      n = p * p + q * q,
      kTime = frac(q * q, n),
      kSpace = frac(p * p, n),
      PM = [
        [frac(q * q, n), frac(p * q, n)],
        [frac(p * q, n), frac(p * p, n)]
      ],
      PP = msub(ID2, PM),
      projOk = meq(mmul(PM, PM), PM) && meq(mmul(PP, PP), PP) && meq(mmul(PM, PP), Z2) && meq(mmul(PP, PM), Z2) && meq(madd(PM, PP), ID2),
      /* P_M v with v = (1, 0): its squared length is the time share */
      pv = [PM[0][0], PM[1][0]],
      pvOk = equal(plus(sq(pv[0]), sq(pv[1])), kTime),
      X = frac(q * q - p * p, n),
      Y = frac(2n * p * q, n),
      h = (x) => times(HALF, x),
      rho = [
        [
          [HALF, ZERO],
          [h(X), neg(h(Y))]
        ],
        [
          [h(X), h(Y)],
          [HALF, ZERO]
        ]
      ],
      pure = ceq(cmm(rho, rho), rho),
      once = pinch(rho),
      twice = pinch(once),
      pPlus = h(plus(ONE, X)),
      pMinus = h(minus(ONE, X));
    return {
      k,
      p,
      q,
      label: `[${p0}:${q0}]`,
      th: Math.atan2(p0, q0),
      kTime,
      kSpace,
      PM,
      PP,
      projOk,
      pvOk,
      X,
      Y,
      pure,
      pinchOk: ceq(twice, once) && !ceq(once, rho) === !(isZero(X) && isZero(Y)),
      pPlus,
      pMinus,
      bornOk: equal(pPlus, kTime) && equal(pMinus, kSpace),
      vol3: powQ(kSpace, 3),
      sumOk: equal(plus(kTime, kSpace), ONE)
    };
  });
  const CUTF = CUTS.map((c) => c.th),
    STAT5 = 2;
  /** The FRACTRAN program [5/6, 3/2, 7/11]: step = the first rule whose denominator divides n; Step as a relation. */
  const PROG = [
    [5, 6],
    [3, 2],
    [7, 11]
  ];
  const fractranStep = (n) => {
    for (const [a, b] of PROG) if (n % b === 0) return (n / b) * a;
    return null;
  };
  /** Every m with Step(n, m): rule i fires (its denominator divides n), no earlier rule does, m = (n/b)·a. */
  const fractranRelation = (n) =>
    PROG.map(([a, b], i) => (n % b === 0 && PROG.slice(0, i).every(([, c]) => n % c !== 0) ? (n / b) * a : null)).filter((m) => m != null);
  const fractranRun = (n) => {
    const out = [n];
    for (let i = 0; i < 12; i++) {
      const m = fractranStep(out[out.length - 1]);
      if (m == null) break;
      out.push(m);
    }
    return out;
  };
  const GATES = {
    6: { n: 6, m: fractranStep(6), rule: '5/6', path: 1, enabled: PROG.filter(([, b]) => 6 % b === 0).length, relation: fractranRelation(6), run: fractranRun(6) },
    4: { n: 4, m: fractranStep(4), rule: '3/2', path: 2, enabled: PROG.filter(([, b]) => 4 % b === 0).length, relation: fractranRelation(4), run: fractranRun(4) }
  };
  const gateOk = (g) => g.relation.length === 1 && g.relation[0] === g.m;
  const MODES = ['coherent', 'fractran-6', 'fractran-4'];
  const gateOf = (mode) => (mode === 'fractran-6' ? GATES[6] : mode === 'fractran-4' ? GATES[4] : null);

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['bundle', 'rotor', 'spindle', 'schwarz', 'memory'];
  const RAILS = {
    bundle: { max: 4, rate: 1 },
    rotor: { max: 5, rate: 1.25 },
    spindle: { max: 4, rate: 1 },
    schwarz: { max: 4, rate: 1 },
    memory: { max: 5, rate: 1.25 }
  };
  const STILL = { bundle: STAR, rotor: STAT2, spindle: STAT3, schwarz: STAT4, memory: STAT5 };
  const FRESH = () => ({ at: { ...STILL }, lune: STAT_LUNE, sign: 1, mode: 'coherent' });
  const state = { scene: 'bundle', ...FRESH(), lens: 0, cam: 'panorama', from: null, blend: 1 };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  const lerpAt = (arr, { k, f }) => lerp(arr[k], arr[Math.min(k + 1, arr.length - 1)], f);
  /** Everything the page shows of a state. */
  function compute(s) {
    const b = split(s.at.bundle, RAILS.bundle.max),
      r = split(s.at.rotor, RAILS.rotor.max),
      n = split(s.at.spindle, RAILS.spindle.max),
      w = split(s.at.schwarz, RAILS.schwarz.max),
      c = split(s.at.memory, RAILS.memory.max);
    const h = lerpAt(H1F, b),
      h0 = lerpAt(H2F, r),
      nu = lerpAt(NUF, n),
      mu = lerpAt(MUF, w),
      th = lerpAt(CUTF, c);
    return {
      bundle: { v: s.at.bundle, ...b, st: b.f ? null : B1[b.k], h, tau: tau1F(h), j1: j1F(h), kin: (8 / 3) * h * h, mass: 0.2 - 0.8 * h },
      rotor: { v: s.at.rotor, ...r, st: r.f ? null : R2[r.k], h0, ...rotorF(h0) },
      spindle: { v: s.at.spindle, ...n, st: n.f ? null : N3[n.k], nu, R: RF(nu), Td: TdF(nu), ratio: arcRatio(W_HALF * RF(nu)), kTime: 1 / (1 + nu * nu) },
      schwarz: { v: s.at.schwarz, ...w, st: w.f ? null : S4[w.k], mu, clock: clockF(mu), stretch: (1 + mu) ** 2, vol: (1 + mu) ** 6, lune: LUNES[s.lune], sign: s.sign },
      memory: { v: s.at.memory, ...c, st: c.f ? null : CUTS[c.k], th, kT: cs(th) ** 2, kS: sn(th) ** 2, mode: s.mode, gate: gateOf(s.mode) }
    };
  }
  const calc = () => compute(state);

  /* ---------- scenes and their layers; a card change blends the layers ---------- */
  const layerOf = (scene) => Object.fromEntries(SCENES.map((s) => [s, s === scene ? 1 : 0]));
  function layers() {
    const to = layerOf(state.scene);
    if (!state.from || state.blend >= 1) return to;
    return Object.fromEntries(SCENES.map((s) => [s, lerp(state.from[s], to[s], state.blend)]));
  }
  const PRESETS = {
    'global-span-regional-clock-path-bundle': { scene: 'bundle', cam: 'panorama', play: true, still: STILL.bundle },
    'cayley-rotor-jet2-stationary-geodesic': { scene: 'rotor', cam: 'panorama', play: true, still: STILL.rotor },
    'plucker-volume-clock-spindle-reciprocity': { scene: 'spindle', cam: 'panorama', play: true, still: STILL.spindle },
    'schwarzschild-excess-volume-and-lune-phase': { scene: 'schwarz', cam: 'panorama', play: true, still: STILL.schwarz },
    'observer-delayed-choice-and-memory-cut': { scene: 'memory', cam: 'panorama', play: true, still: STILL.memory }
  };
  const DEFAULT = 'global-span-regional-clock-path-bundle';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer of each scene, and the pitch of its three views. */
  const AZ_OF = { bundle: -72 * DEG, rotor: -80 * DEG, spindle: -70 * DEG, schwarz: -84 * DEG, memory: -58 * DEG };
  const PITCH = { bundle: [0.2, 0.04, 1.0], rotor: [0.16, 0.03, 0.95], spindle: [0.24, 0.05, 1.0], schwarz: [0.3, 0.06, 1.0], memory: [0.42, 0.08, 1.1] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ: R then points to θ + 90°. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(AZ_OF[scene]) + [0, 0.5, 0][i], PITCH[scene][i], 1];
  }
  const START = camFor('bundle', 'panorama');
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
  /** The side of the plane y = 0 the viewer is on. */
  const towardY = () => (cam.D[1] >= 0 ? 1 : -1);
  /** A unit horizontal vector at azimuth a. */
  const az = (a) => [cs(a), sn(a), 0];

  /** A tube; a translucent one takes a key of its own, because a key keeps the shader it was first drawn with. */
  const tube = (key, pts, color, r, alpha = 1, glow = 0.3) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, r, glow, occlude: false, pick: false, alpha });
  /** A surface at opacity a (times its own alpha); a translucent one takes a key of its own. */
  function surf(key, f, s, a = 1) {
    const al = (s.alpha == null ? 1 : s.alpha) * a;
    if (al < 0.01) return;
    sc.surface(al < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: al < 0.99 ? al : 1 });
  }
  /** The far hemisphere of a sphere about the view direction: an opaque inner wall, rebuilt from the camera each frame. */
  function farBowl(key, c, r, a, tint = 0.2) {
    if (a < 0.01) return;
    const D = sc.facing(),
      e1 = unit(abs(D[2]) < 0.9 ? cross(D, UP) : cross(D, [1, 0, 0])),
      e2 = cross(D, e1);
    surf(
      key,
      (u, v) => add(c, scale(add(scale(D, -cs(u)), add(scale(e1, sn(u) * cs(v)), scale(e2, sn(u) * sn(v)))), r)),
      { u: [0, PI / 2], v: [0, TAU], nu: 18, nv: 64, colors: [P.stage, P.violet], range: [0, 1], value: () => tint, grid: { every: [6, 8], alpha: 0.1 } },
      a
    );
  }
  const glass = (key, c, r, a) => a > 0.01 && sc.glass(key, c, r, { color: P.violet, alpha: 0.03 * a, rim: 0.22 * a });
  /* the weights of the two readings in the two lenses: the exact objects cyan, the detours, the throat and the gate magenta */
  const weight = () => (state.lens ? { exact: 0.62, flat: 1 } : { exact: 1, flat: 0.78 });
  /* ℬ_Ω along the x axis: u ∈ [0, 1] runs from x = −1 to x = 1, the radius is 2w₊(u) */
  const xOf = (u) => 2 * u - 1;
  const wPlus = (u) => Math.sqrt(Math.max(0, 0.5 - (u - 0.5) ** 2)) - 0.5;
  const bodyR = (u) => 2 * wPlus(u);
  /** A surface of revolution about the x axis with radius r(u), scaled by k about the centre c. */
  const axialX = (r, k = 1, c = C0) => (u, v) => {
    const rr = r(u) * k;
    return [c[0] + xOf(u) * k, c[1] + rr * cs(v), c[2] + rr * sn(v)];
  };
  /** The far half of a body about x (the side away from the viewer), its meridian face y = 0 and the near half as glass. */
  function halfBody(key, r, k, c, a, face = true) {
    const ty = towardY(),
      v0 = ty > 0 ? PI / 2 : -PI / 2,
      body = axialX(r, k, c);
    surf(key + '-far', body, { u: [0, 1], v: [v0, v0 + PI], nu: 48, nv: 36, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.78, grid: { every: [8, 6], alpha: 0.14 } }, a);
    surf(key + '-near', body, { u: [0, 1], v: [v0 + PI, v0 + TAU], nu: 40, nv: 24, color: P.violet, alpha: 0.09, occlude: false }, a);
    if (face) surf(key + '-face', (u, s) => [c[0] + xOf(u) * k, c[1], c[2] + s * r(u) * k], { u: [0, 1], v: [-1, 1], nu: 48, nv: 12, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.32, grid: { every: [12, 12], alpha: 0.1 } }, a);
  }

  /* ---------- card 1: the bundle in the meridian section ---------- */
  const K1 = 2,
    FLOOR_Z = -0.9,
    GX = 1.34,
    GH = 1;
  const path1 = (h, u, y = 0) => [xOf(u), y, K1 * 4 * h * u * (1 - u)];
  function drawBundle(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.bundle,
      ly = 0.014 * towardY();
    halfBody('b', bodyR, 1, C0, a);
    // the mass valley below: a magenta channel under the paths, deepest under the axis, with an ink grid
    surf('b-floor', (s, t) => [lerp(-1.3, 1.3, s), lerp(-0.62, 0.62, t), FLOOR_Z + 0.18 * (2 * t - 1) ** 2], { u: [0, 1], v: [0, 1], nu: 26, nv: 16, colors: [P.stage, P.magenta], range: [0, 1], value: (s, t) => 0.2 + 0.16 * (1 - abs(2 * t - 1)), grid: { every: [2, 2], alpha: 0.22, color: P.ink } }, a);
    // the potential grows upwards: Φ = −μ₀ + γ_g·z, so a clock runs faster higher up
    sc.arrow([-1.36, 0, FLOOR_Z + 0.12], [-1.36, 0, 1.02], { color: P.ink, width: 1.6, headSize: 10, alpha: 0.85 * a });
    // the bundle: the stations other than the chord and the geodesic, faint violet
    H1F.forEach((h, k) => {
      if (k !== 1 && k !== STAR) sc.line(sample(40, (u) => path1(h, u, ly)), { color: P.violet, width: 1.8, alpha: 0.85 * a });
    });
    // the ink chord h = 0: the axial baseline [0 ↦ 1]; the cyan geodesic h* = 3/20; the magenta trial arc
    tube('b-chord', [path1(0, 0, ly), path1(0, 1, ly)], P.ink, 0.011, 0.9 * a, 0.2);
    tube('b-geo', sample(48, (u) => path1(H_STAR, u, ly * 1.6)), P.cyan, 0.022, a * exact, 0.45);
    const trial = abs(g.h - H_STAR) > 0.004;
    if (trial) tube('b-cur', sample(48, (u) => path1(g.h, u, ly * 2.2)), P.magenta, 0.02, a * flat, 0.45);
    sc.arrow(path1(H_STAR, 0.7, ly * 1.6), path1(H_STAR, 0.8, ly * 1.6), { color: P.cyan, width: 2.4, headSize: 11, alpha: a * exact });
    if (trial) sc.arrow(path1(g.h, 0.62, ly * 2.2), path1(g.h, 0.72, ly * 2.2), { color: P.magenta, width: 2.4, headSize: 11, alpha: a * flat });
    for (const [k, x] of [
      [0, -1],
      [1, 1]
    ])
      sc.bead([x, ly, 0], { color: P.violet, r: 5, alpha: a, key: 'b-pole' + k });
    // the gauge of the arrival readings: an ink post from the level of 1, ticks every 1/4
    sc.line([[GX, 0, 0], [GX, 0, GH * 1.04]], { color: P.ink, width: 1.4, alpha: 0.8 * a });
    for (const t of [0, 0.25, 0.5, 0.75, 1]) sc.line([[GX - 0.035, 0, t * GH], [GX + 0.035, 0, t * GH]], { color: P.ink, width: 1.2, alpha: 0.7 * a });
    sc.bead([GX, 0, 0.8 * GH], { color: P.ink, r: 4, alpha: a, key: 'g-chord' });
    sc.bead([GX, 0, fval(B1[STAR].tau) * GH], { color: P.cyan, r: 5, alpha: a, key: 'g-geo' });
    if (trial) sc.bead([GX, 0, g.tau * GH], { color: P.magenta, r: 5, alpha: a, key: 'g-cur' });
  }

  /* ---------- card 2: three rays and their Cayley rotors ---------- */
  const CB2 = [-0.98, 0, -0.24],
    SB2 = 0.8,
    K2 = 1.2,
    CD2 = [1.1, 0, 0.08],
    RD2 = 0.7;
  const E2 = az(AZ_OF.rotor + PI / 2 - 22 * DEG),
    N2 = cross(E2, UP);
  const path2 = (h, u, y = 0) => add(CB2, scale([xOf(u), y, K2 * 4 * h * u * (1 - u)], SB2));
  const liftOf = (n) => 0.008 * (dot(n, sc.facing()) >= 0 ? 1 : -1);
  const dialPt = (x, y, lift = 0) => add(add(CD2, add(scale(E2, x * RD2), [0, 0, y * RD2])), scale(N2, lift));
  function drawRotor(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.rotor,
      ly = 0.014 * towardY(),
      still = abs(g.j1) < 0.01,
      col = still ? P.cyan : P.magenta,
      wgt = still ? exact : flat,
      lift = liftOf(N2);
    halfBody('r', bodyR, SB2, CB2, a);
    sc.line([path2(0, 0, ly), path2(0, 1, ly)], { color: P.ink, width: 1.2, alpha: 0.7 * a });
    const hs = [g.h0 - 1 / 8, g.h0, g.h0 + 1 / 8];
    hs.forEach((h, i) => tube('r-arc' + i, sample(44, (u) => path2(h, u, ly * (1.4 + 0.4 * i))), col, i === 1 ? 0.02 : 0.013, a * wgt * (i === 1 ? 1 : 0.85), 0.4));
    for (const [k, x] of [
      [0, 0],
      [1, 1]
    ])
      sc.bead(path2(0, x, ly), { color: P.violet, r: 4.4, alpha: a, key: 'r-pole' + k });
    // the dial: an opaque plate, the ink unit circle and axes, the violet disc of area K_Ω, the rotors and their mean
    surf('r-plate', (r, v) => dialPt(1.1 * r * cs(v), 1.1 * r * sn(v), -lift * 0.5), { u: [0, 1], v: [0, TAU], nu: 6, nv: 64, colors: [P.stage, P.violet], range: [0, 1], value: (r) => 0.04 + 0.05 * r, grid: { every: [2, 8], alpha: 0.16, color: P.ink } }, a);
    sc.line(sample(96, (t) => dialPt(cs(TAU * t), sn(TAU * t), lift)), { color: P.ink, width: 1.5, alpha: 0.85 * a });
    sc.line([dialPt(-1.08, 0, lift), dialPt(1.08, 0, lift)], { color: P.ink, width: 1, alpha: 0.45 * a });
    sc.line([dialPt(0, -1.08, lift), dialPt(0, 1.08, lift)], { color: P.ink, width: 1, alpha: 0.45 * a });
    const rK = Math.sqrt(Math.max(0, g.K));
    if (rK > 0.01) sc.fan([dialPt(0, 0, lift), ...sample(64, (t) => dialPt(rK * cs(TAU * t), rK * sn(TAU * t), lift))], { fill: P.violet, alpha: 0.42 * a, color: P.violet, strokeAlpha: 0.9 * a });
    g.psis.forEach((p, i) => sc.arrow(dialPt(0, 0, lift * 2), dialPt(0.97 * p[0], 0.97 * p[1], lift * 2), { color: col, width: i === 1 ? 2.6 : 2.2, headSize: 11, alpha: a * wgt }));
    const mx = g.X / 3,
      my = g.Y / 3,
      big = g.K >= 0.5;
    if (hypot(mx, my) > 0.04) sc.arrow(dialPt(0, 0, lift * 3), dialPt(mx, my, lift * 3), { color: big ? P.cyan : P.magenta, width: 3.6, headSize: 13, alpha: a * (big ? exact : flat) });
    sc.bead(dialPt(0, 0, lift * 3), { color: P.ink, r: 3.4, alpha: a, key: 'r-centre' });
  }

  /* ---------- card 3: the aperture of the spindle and the Pythagorean dial ---------- */
  const CB3 = [-0.9, 0, 0.14],
    SB3 = 0.95,
    O3 = [0.4, 0, -0.72],
    RQ = 1;
  const E3 = az(AZ_OF.spindle + PI / 2 - 18 * DEG),
    N3V = cross(E3, UP);
  /** The radius of ℬ_Ω(ν): the minor arc through (±1, 0) with sagitta S (world units before scaling). */
  const apR = (S) => (u) => {
    const x = xOf(u);
    if (S < 0.0001) return S * (1 - x * x);
    const rho = (1 + S * S) / (2 * S);
    return Math.sqrt(Math.max(0, rho * rho - x * x)) - (rho - S);
  };
  const quadPt = (x, y, lift = 0) => add(add(O3, add(scale(E3, x * RQ), [0, 0, y * RQ])), scale(N3V, lift));
  function drawSpindle(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.spindle,
      S = R_WAIST * g.R,
      lift = liftOf(N3V);
    // the glass of ℬ_Ω(1) shows how far the spindle can open; ℬ_Ω(ν) is opaque inside it
    surf('s-env', axialX(bodyR, SB3, CB3), { u: [0, 1], v: [0, TAU], nu: 40, nv: 36, color: P.violet, alpha: 0.08, occlude: false }, a);
    if (S > 0.004) surf('s-body', axialX(apR(S), SB3, CB3), { u: [0, 1], v: [0, TAU], nu: 48, nv: 48, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.8, grid: { every: [8, 8], alpha: 0.14 } }, a);
    sc.line([add(CB3, [-SB3 * 1.08, 0, 0]), add(CB3, [SB3 * 1.08, 0, 0])], { color: P.ink, width: 1.4, alpha: 0.8 * a });
    for (const [k, x] of [
      [0, -1],
      [1, 1]
    ])
      sc.bead(add(CB3, [x * SB3, 0, 0]), { color: P.violet, r: 4.6, alpha: a, key: 's-pole' + k });
    // the cyan waist ring of radius S(ν) = (√2 − 1)·R(ν), scaled with the body
    const rr = SB3 * S + 0.014;
    if (rr > 0.02) tube('s-waist', sample(72, (t) => add(CB3, [0, rr * cs(TAU * t), rr * sn(TAU * t)])), P.cyan, 0.013, a * exact, 0.45);
    // the dial: plate, ink grid and unit circle, cyan bar R, magenta column τ̇ ending on the circle
    surf('s-plate', (s, t) => quadPt(1.14 * s, 1.14 * t, -lift * 0.5), { u: [0, 1], v: [0, 1], nu: 8, nv: 8, colors: [P.stage, P.violet], range: [0, 1], value: (s, t) => 0.12 + 0.08 * (s + t), grid: { every: [2, 2], alpha: 0.2, color: P.ink } }, a);
    sc.line(sample(64, (t) => quadPt(cs((t * PI) / 2), sn((t * PI) / 2), lift)), { color: P.ink, width: 1.8, alpha: 0.9 * a });
    sc.arrow(quadPt(0, 0, lift), quadPt(1.2, 0, lift), { color: P.ink, width: 1.3, headSize: 9, alpha: 0.75 * a });
    sc.arrow(quadPt(0, 0, lift), quadPt(0, 1.2, lift), { color: P.ink, width: 1.3, headSize: 9, alpha: 0.75 * a });
    if (g.R > 0.01) tube('s-bar', [quadPt(0, 0, lift * 2), quadPt(g.R, 0, lift * 2)], P.cyan, 0.016, a * exact, 0.45);
    if (g.Td > 0.01) tube('s-col', [quadPt(g.R, 0, lift * 2), quadPt(g.R, g.Td, lift * 2)], P.magenta, 0.032, a * flat, 0.5);
    sc.line([quadPt(0, 0, lift * 2), quadPt(g.R, g.Td, lift * 2)], { color: P.ink, width: 1.1, dash: [5, 4], alpha: 0.7 * a });
    sc.bead(quadPt(g.R, g.Td, lift * 2), { color: P.ink, r: 3.6, alpha: a, key: 's-tip' });
  }

  /* ---------- card 4: the throat funnel, two cells and the lune ---------- */
  const CF4 = [-1.02, 0, 0.04],
    A4 = 0.34,
    SMAX = 1.83,
    CUBE4 = [-0.1, 0, -0.66],
    E0 = 0.085,
    CS4 = [1.12, 0, 0.06],
    RS4 = 0.7;
  /** The embedding of the isotropic slice: μ = e^(−s), areal radius cosh²(s/2), height 2·sinh(s/2) (throat units). */
  const funnelAt = (s, v) => {
    const rho = Math.cosh(s / 2) ** 2;
    return add(CF4, [A4 * rho * cs(v), A4 * rho * sn(v), A4 * 2 * Math.sinh(s / 2)]);
  };
  const sOfMu = (mu) => (mu <= Math.exp(-SMAX) ? SMAX : Math.min(SMAX, -Math.log(mu)));
  const A1 = AZ_OF.schwarz - 45 * DEG;
  const onSphere = (u, v, r = RS4) => add(CS4, [r * sn(u) * cs(v), r * sn(u) * sn(v), r * cs(u)]);
  /** The cube of edge e standing on the point c (its base centre), as a polyhedron. */
  const cube = (c, e) => {
    const h = e / 2,
      vs = [];
    for (const z of [0, e]) for (const [x, y] of [[-h, -h], [h, -h], [h, h], [-h, h]]) vs.push(add(c, [x, y, z]));
    return { vertices: vs, faces: [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
  };
  function drawSchwarz(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.schwarz,
      s = sOfMu(g.mu);
    // the funnel: brighter magenta where the clock is slower (|τ̇| = |tanh(s/2)|)
    surf('w-funnel', funnelAt, { u: [-SMAX, SMAX], v: [0, TAU], nu: 56, nv: 64, colors: [P.stage, P.magenta], range: [0, 1], value: (t) => 0.32 + 0.5 * (1 - abs(Math.tanh(t / 2))), grid: { every: [7, 8], alpha: 0.16 } }, a);
    sc.circle(CF4, UP, A4 + 0.008, { color: P.ink, width: 2, alpha: 0.95 * a, back: 0.4 });
    const ring = (t) => add(CF4, [0, 0, A4 * 2 * Math.sinh(t / 2)]),
      rad = (t) => A4 * Math.cosh(t / 2) ** 2 + 0.01;
    sc.circle(ring(s), UP, rad(s), { color: P.magenta, width: 2.6, alpha: a, back: 0.45 });
    if (g.mu > 0.0001 && s > 0.02) sc.circle(ring(-s), UP, rad(-s), { color: P.magenta, width: 1.6, dash: [6, 5], alpha: 0.85 * a, back: 0.35 });
    // the cells: an ink Euclidean cell of edge E0 and the violet proper cell of edge (1 + μ)²·E0
    const wire = cube(add(CUBE4, [-0.15, 0, 0]), E0);
    for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) sc.line([wire.vertices[i], wire.vertices[j]], { color: P.ink, width: 1.3, alpha: 0.9 * a });
    sc.poly('w-cell', cube(add(CUBE4, [0.06 + 0.5 * E0 * g.stretch, 0, 0]), E0 * g.stretch), { color: P.violet, alpha: a < 0.99 ? a : 1, edges: P.ink });
    // the lune on the mother sphere between m₁ (cyan) and m₂ (magenta); −m₁ is the meridian opposite m₁
    farBowl('w-bowl', CS4, RS4, a, 0.12);
    glass('w-glass', CS4, RS4, a);
    const L5 = g.lune,
      phi = L5.phi,
      plus1 = g.sign > 0,
      v0 = plus1 ? A1 : A1 + phi,
      v1 = plus1 ? A1 + phi : A1 + PI;
    if (v1 - v0 > 0.01) surf('w-lune', (u, v) => onSphere(u, v, RS4 * 1.004), { u: [0, PI], v: [v0, v1], nu: 40, nv: 24, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.78, grid: { every: [8, 6], alpha: 0.16 } }, a);
    const meridian = (v) => sample(40, (u) => onSphere(u * PI, v, RS4 * 1.012));
    if (plus1) tube('w-m1', meridian(A1), P.cyan, 0.014, a * exact, 0.45);
    else {
      sc.line(meridian(A1), { color: P.cyan, width: 1.3, dash: [5, 4], alpha: 0.7 * a });
      tube('w-m1n', meridian(A1 + PI), P.cyan, 0.014, a * exact, 0.45);
    }
    tube('w-m2', meridian(A1 + phi), P.magenta, 0.014, a * flat, 0.45);
    // the orientation: an arrow along the equator inside the lune, and the dual of m₁ ∧ m₂ on the axis (violet)
    if (v1 - v0 > 0.12) {
      const eq = sample(24, (t) => onSphere(PI / 2, lerp(v0 + 0.08, v1 - 0.08, t), RS4 * 1.02));
      sc.line(eq.slice(0, -2), { color: P.violet, width: 2, alpha: a });
      sc.arrow(eq[eq.length - 3], eq[eq.length - 1], { color: P.violet, width: 2, headSize: 10, alpha: a });
    }
    const w = sn(phi) * g.sign;
    if (abs(w) > 0.02) {
      const pole = add(CS4, [0, 0, (w > 0 ? 1 : -1) * RS4]);
      sc.arrow(pole, add(pole, [0, 0, w * 0.55]), { color: P.violet, width: 2.6, headSize: 11, alpha: a });
    }
    for (const z of [-1, 1]) sc.bead(add(CS4, [0, 0, z * RS4]), { color: P.violet, r: 3.6, alpha: a, key: 'w-pole' + z });
  }

  /* ---------- card 5: the twin paths, the cut plane and the detectors ---------- */
  const DX5 = 1.4,
    DY5 = 0.34,
    HD5 = 0.85,
    PL5 = 0.72,
    LV5 = 0.7;
  const path5 = (sgn, u) => [xOf(u), sgn * (bodyR(u) + 0.024), 0.006];
  const cutAxes = (th) => ({ n: [cs(th), 0, sn(th)], e: [-sn(th), 0, cs(th)] });
  const cutBase = () => [0, towardY() * (R_WAIST + 0.035), 0];
  function drawMemory(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.memory,
      gate = g.gate,
      body = axialX(bodyR);
    // ℬ_Ω: the lower half opaque, the upper half glass; the twin paths run round the waist in the plane z = 0
    surf('m-low', body, { u: [0, 1], v: [PI, TAU], nu: 48, nv: 30, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.78, grid: { every: [8, 6], alpha: 0.14 } }, a);
    surf('m-up', body, { u: [0, 1], v: [0, PI], nu: 40, nv: 24, color: P.violet, alpha: 0.1, occlude: false }, a);
    sc.line([[-1.1, 0, 0], [1.1, 0, 0]], { color: P.ink, width: 1.2, alpha: 0.7 * a });
    for (const sgn of [1, -1]) {
      const chosen = gate ? (gate.path === 1 ? sgn > 0 : sgn < 0) : true,
        pts = sample(48, (u) => path5(sgn, u));
      if (!gate) tube('m-path' + sgn, pts, P.cyan, 0.016, a * exact, 0.45);
      else if (chosen) tube('m-path' + sgn, pts, P.magenta, 0.019, a * flat, 0.5);
      else sc.line(pts, { color: P.ink, width: 1.2, dash: [5, 5], alpha: 0.55 * a });
    }
    for (const [k, x] of [
      [0, -1],
      [1, 1]
    ])
      sc.bead([x, 0, 0], { color: P.violet, r: 5, alpha: a, key: 'm-pole' + k });
    // the cut plane 𝒲_M through the waist: normal m̂ = (cos θ, 0, sin θ), in-plane axes y and e = (−sin θ, 0, cos θ)
    const { n, e } = cutAxes(g.th),
      Y = [0, 1, 0],
      plane = (s, t) => add(scale(Y, (2 * s - 1) * PL5), scale(e, (2 * t - 1) * PL5));
    surf('m-cut', plane, { u: [0, 1], v: [0, 1], nu: 6, nv: 6, color: P.ink, alpha: 0.1, occlude: false, grid: { every: [1, 1], alpha: 0.3, color: P.ink } }, a);
    sc.line([plane(0, 0), plane(1, 0), plane(1, 1), plane(0, 1), plane(0, 0)], { color: P.ink, width: 1.6, alpha: 0.9 * a });
    // the arc tangent v at the waist, split into P_M v along m̂ and P_M⊥ v inside the plane
    const B = cutBase(),
      v = [LV5, 0, 0],
      pm = scale(n, LV5 * cs(g.th)),
      pp = sub(v, pm);
    sc.arrow(B, add(B, v), { color: P.violet, width: 2.4, headSize: 11, alpha: a });
    if (norm(pm) > 0.02) sc.arrow(B, add(B, pm), { color: P.cyan, width: 2.6, headSize: 11, alpha: a * exact });
    if (norm(pp) > 0.02) sc.arrow(B, add(B, pp), { color: P.magenta, width: 2.6, headSize: 11, alpha: a * flat });
    if (norm(pm) > 0.02 && norm(pp) > 0.02) {
      sc.line([add(B, pm), add(B, v), add(B, pp)], { color: P.ink, width: 1, dash: [4, 4], alpha: 0.7 * a });
      const k = 0.07;
      sc.line([add(B, scale(unit(pm), k)), add(add(B, scale(unit(pm), k)), scale(unit(pp), k)), add(B, scale(unit(pp), k))], { color: P.ink, width: 1.2, alpha: 0.85 * a });
    }
    sc.bead(B, { color: P.ink, r: 3.6, alpha: a, key: 'm-base' });
    // the detectors beyond 1: P₊ (cyan) and P₋ (magenta); after the gate's record both are 1/2
    const pPlus = gate ? 0.5 : g.kT,
      pMinus = gate ? 0.5 : g.kS;
    for (const [sgn, p, col, w, key] of [
      [1, pPlus, P.cyan, exact, 'm-dp'],
      [-1, pMinus, P.magenta, flat, 'm-dm']
    ]) {
      const base = [DX5, sgn * DY5, 0];
      sc.circle(base, UP, 0.07, { color: P.ink, width: 1.3, alpha: 0.8 * a, fade: false });
      if (p > 0.01) tube(key, [base, add(base, [0, 0, p * HD5])], col, 0.03, a * w, 0.5);
      sc.line([base, add(base, [0, 0, HD5])], { color: P.ink, width: 1, dash: [3, 4], alpha: 0.45 * a });
      sc.circle(add(base, [0, 0, HD5]), UP, 0.05, { color: P.ink, width: 1.2, alpha: 0.7 * a, fade: false });
    }
    sc.line([[DX5, DY5, HD5 * 0.5], [DX5, -DY5, HD5 * 0.5]], { color: P.ink, width: 1, dash: [3, 4], alpha: 0.55 * a });
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['OmegaMath 有理路径积分', 'OMEGAMATH RATIONAL PATH INTEGRAL'],
    ['相对论时钟（MODEL）', 'RELATIVISTIC CLOCK (MODEL)']
  ];
  const SCENE_NAME = {
    bundle: [['同一跨度 · 路径束', 'ONE SPAN · PATH BUNDLE'], ['最大固有时 · 双生子路径', 'MAXIMAL PROPER TIME · TWIN PATHS']],
    rotor: [['凯莱旋子 · 三射线', 'CAYLEY ROTORS · THREE RAYS'], ['驻相 · 路径积分', 'STATIONARY PHASE · PATH INTEGRAL']],
    spindle: [['开口 ν · 勾股圆', 'APERTURE ν · PYTHAGOREAN CIRCLE'], ['体积—时钟互换', 'VOLUME–CLOCK TRADE']],
    schwarz: [['喉部体积 · 月牙格拉姆余量', 'THROAT VOLUME · LUNE GRAM EXCESS'], ['引力红移 · 爱因斯坦—罗森喉', 'REDSHIFT · EINSTEIN–ROSEN THROAT']],
    memory: [['记忆窗切口 𝒲<sub>M</sub>', 'MEMORY-WINDOW CUT 𝒲<sub>M</sub>'], ['延迟选择 · 观察者', 'DELAYED CHOICE · OBSERVER']]
  };
  /** An exact fraction when the state sits on a station, else a rounded decimal after ≈. */
  const qOr = (q, x, d = 4) => (q ? `= ${fstr(q)}` : approx(x, d));
  const degOf = (th) => `${fix(th / DEG, 1)}°`;
  const muPartner = (st) => (st && st.inv ? fstr(st.inv.partner) : null);
  /** The live regime of the scene: the HUD line and the card note both read it. */
  function regimeOf(m) {
    const g = m[state.scene];
    const extra = state.scene === 'schwarz' ? `-l${state.lune}${state.sign}` : state.scene === 'memory' ? '-' + state.mode : '';
    return (g.f ? 'moving' : state.scene[0] + g.k) + extra;
  }
  function keyOf(m, s = state.scene) {
    switch (s) {
      case 'bundle': {
        const g = m.bundle;
        return `τ(h) ${qOr(g.st && g.st.tau, g.tau)}`;
      }
      case 'rotor': {
        const g = m.rotor;
        return `K<sub>Ω</sub> ${qOr(g.st && g.st.K, g.K)}`;
      }
      case 'spindle': {
        const g = m.spindle;
        return g.st ? `τ̇ = ${fstr(g.st.Td)} · R = ${fstr(g.st.R)}` : `τ̇ ${approx(g.Td, 3)} · R ${approx(g.R, 3)}`;
      }
      case 'schwarz': {
        const g = m.schwarz;
        return `(1 + μ)⁶ ${qOr(g.st && g.st.vol, g.vol)}`;
      }
      default: {
        const g = m.memory;
        return `κ<sub>time</sub> ${qOr(g.st && g.st.kTime, g.kT)}`;
      }
    }
  }
  function bigline(m) {
    return `${L(...SCENE_NAME[state.scene][state.lens])} · <span class="nb">${keyOf(m)}</span>`;
  }
  const modeName = (mode, say = L) =>
    mode === 'coherent' ? say('延迟选择 · 开腰相干', 'delayed choice · open waist') : mode === 'fractran-6' ? say('FRACTRAN 门 N = 6', 'FRACTRAN gate N = 6') : say('FRACTRAN 门 N = 4', 'FRACTRAN gate N = 4');
  function subline(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens;
    if (s === 'bundle') {
      const g = m.bundle,
        st = g.st;
      if (!st) return L(`h ${approx(g.h, 4)}：τ ${approx(g.tau, 4)}，J₁ ${approx(g.j1, 3)}；跨度 Δu 仍是 1。`, `h ${approx(g.h, 4)}: τ ${approx(g.tau, 4)}, J₁ ${approx(g.j1, 3)}; the span Δu is still 1.`);
      if (tiny) return `h = ${fstr(st.h)} · τ = ${fstr(st.tau)} · J₁ = ${fstr(st.j1)}`;
      if (lens)
        return L(
          `双生子读法（MODEL）：两只钟在 0 分开、在 1 重逢，跨度相同；青色的驻定世界线 h* = 3/20 读得最多（43/50），绕进品红深谷或爬得太高都读得少。当前 h = ${fstr(st.h)}：τ = ${fstr(st.tau)}。`,
          `Twin reading (MODEL): two clocks part at 0 and meet at 1 over the same span; the cyan stationary worldline h* = 3/20 reads the most (43/50), and dipping into the magenta valley or climbing too high reads less. Now h = ${fstr(st.h)}: τ = ${fstr(st.tau)}.`
        );
      if (st.k === STAR)
        return L(
          '驻定测地线 h* = 3/20：J₁ = 0，τ = 43/50 是整族路径中最大的；时钟 + 动能 + 势能份额 = 43/50 + 3/50 + 2/25 = 1，跨度 Δu = 1 与直弦相同。',
          'The stationary geodesic h* = 3/20: J₁ = 0 and τ = 43/50 is the largest of the whole family; clock + kinetic + potential shares = 43/50 + 3/50 + 2/25 = 1, with the same span Δu = 1 as the chord.'
        );
      return L(
        `h = ${fstr(st.h)}：τ = ${fstr(st.tau)}，J₁ = ${fstr(st.j1)}；时钟 + 动能 + 势能份额 = ${fstr(st.tau)} + ${fstr(st.kin)} + ${fstr(st.mass)} = 1，跨度 Δu 仍是 1。`,
        `h = ${fstr(st.h)}: τ = ${fstr(st.tau)}, J₁ = ${fstr(st.j1)}; clock + kinetic + potential shares = ${fstr(st.tau)} + ${fstr(st.kin)} + ${fstr(st.mass)} = 1, and the span Δu is still 1.`
      );
    }
    if (s === 'rotor') {
      const g = m.rotor,
        st = g.st;
      if (!st) return L(`h₀ ${approx(g.h0, 4)}：J₁ ${approx(g.j1, 3)}，K<sub>Ω</sub> ${approx(g.K, 4)}。`, `h₀ ${approx(g.h0, 4)}: J₁ ${approx(g.j1, 3)}, K<sub>Ω</sub> ${approx(g.K, 4)}.`);
      if (tiny) return `h₀ = ${fstr(st.h0)} · t = ${fracs(st.ts)} · K<sub>Ω</sub> = ${fstr(st.K)}`;
      if (lens)
        return L(
          '驻相（MODEL）：在驻定路径附近，相邻路径的相位只差二阶，旋子同向叠加；离开驻定点后一阶相位差让旋子张开、彼此抵消，路径积分只剩驻定路径附近的贡献。',
          'Stationary phase (MODEL): near the stationary path the phases of neighbouring paths differ only at second order and the rotors add up; away from it a first-order phase difference fans them out and they cancel, so the path integral keeps only the neighbourhood of the stationary path.'
        );
      if (st.k === STAT2)
        return L(
          '驻定 h₀ = 1/4：J₁ = 0，τ 的射流 ⟨9/16, 0, −1⟩；三个相位 (−1/2, 0, −1/2) 只差二阶，青色旋子几乎同向，合成 K<sub>Ω</sub> = 37/45 ≈ 0.8222。',
          'Stationary h₀ = 1/4: J₁ = 0 and the jet of τ is ⟨9/16, 0, −1⟩; the three phases (−1/2, 0, −1/2) differ only at second order, the cyan rotors nearly align and K<sub>Ω</sub> = 37/45 ≈ 0.8222.'
        );
      return L(
        `h₀ = ${fstr(st.h0)}：J₁ = ${fstr(st.j1)}，相位 t = ${fracs(st.ts)}，品红旋子张开，K<sub>Ω</sub> = ${fstr(st.K)} ${relQ(st.K, 6)}。`,
        `h₀ = ${fstr(st.h0)}: J₁ = ${fstr(st.j1)}, phases t = ${fracs(st.ts)}; the magenta rotors fan out and K<sub>Ω</sub> = ${fstr(st.K)} ${relQ(st.K, 6)}.`
      );
    }
    if (s === 'spindle') {
      const g = m.spindle,
        st = g.st;
      if (!st) return L(`ν ${approx(g.nu, 3)}：R ${approx(g.R, 4)}，τ̇ ${approx(g.Td, 4)}，τ̇² + R² = 1。`, `ν ${approx(g.nu, 3)}: R ${approx(g.R, 4)}, τ̇ ${approx(g.Td, 4)}, τ̇² + R² = 1.`);
      if (tiny) return `ν = ${fstr(st.nu)} · R = ${fstr(st.R)} · τ̇ = ${fstr(st.Td)}`;
      if (lens)
        return L(
          `体积—时钟互换（MODEL）：开口把弧推离直弦，腰的空间半径 R 越大，沿轴的时钟速率 τ̇ 越小，二者始终在同一个单位圆上。ν = ${fstr(st.nu)}：R = ${fstr(st.R)}、τ̇ = ${fstr(st.Td)}。`,
          `Volume–clock trade (MODEL): the aperture pushes the arc away from the chord; the larger the space radius R of the waist, the smaller the clock rate τ̇ along the axis, both always on one unit circle. ν = ${fstr(st.nu)}: R = ${fstr(st.R)}, τ̇ = ${fstr(st.Td)}.`
        );
      return L(
        `ν = ${fstr(st.nu)}：R = ${fstr(st.R)}，τ̇ = ${fstr(st.Td)}，τ̇² + R² = ${fstr(sq(st.Td))} + ${fstr(sq(st.R))} = 1；Ṽ = R³ = ${fstr(st.V)}，弧弦比 ≈ ${fix(st.ratio, 6)}。`,
        `ν = ${fstr(st.nu)}: R = ${fstr(st.R)}, τ̇ = ${fstr(st.Td)}, τ̇² + R² = ${fstr(sq(st.Td))} + ${fstr(sq(st.R))} = 1; Ṽ = R³ = ${fstr(st.V)}, arc to chord ≈ ${fix(st.ratio, 6)}.`
      );
    }
    if (s === 'schwarz') {
      const g = m.schwarz,
        st = g.st,
        ln = g.lune,
        luneText = L(`月牙 ${ln.label}：detGram3 = ${fstr(ln.gram)}。`, `Lune ${ln.label}: detGram3 = ${fstr(ln.gram)}.`);
      if (!st) return L(`μ ${approx(g.mu, 3)}：τ̇ ${approx(g.clock, 4)}，(1 + μ)⁶ ${approx(g.vol, 4)}。`, `μ ${approx(g.mu, 3)}: τ̇ ${approx(g.clock, 4)}, (1 + μ)⁶ ${approx(g.vol, 4)}.`) + ' ' + luneText;
      if (tiny) return `μ = ${fstr(st.mu)} · τ̇ = ${fstr(st.clock)} · (1 + μ)⁶ = ${fstr(st.vol)}`;
      if (lens)
        return L(
          '引力红移（MODEL 读法）：各向同性坐标里静止的钟走 (1 − μ)/(1 + μ)，在 μ = 1 的爱因斯坦—罗森喉处停住，红移因子趋于 0；μ ↔ 1/μ 把漏斗翻到另一张面上，面积半径不变。',
          'Gravitational redshift (MODEL reading): a clock at rest in isotropic coordinates runs at (1 − μ)/(1 + μ) and stops at the Einstein–Rosen throat μ = 1, where the redshift factor tends to 0; μ ↔ 1/μ turns the funnel onto its other sheet with the same areal radius.'
        );
      if (isZero(st.mu)) return L('μ = 0：平直的远处，τ̇ = 1，体积元 ×1；漏斗画在 μ ≈ 0.16 处的边缘，μ 增大时收窄到喉部。', 'μ = 0: flat and far away, τ̇ = 1, volume element ×1; the funnel is drawn out to μ ≈ 0.16 at its rim and narrows to the throat as μ grows.') + ' ' + luneText;
      if (st.inv && st.inv.throat) return L('喉部 μ = 1：τ̇ = 0，时钟停止，体积元 ×64，面积半径 = 2M；反演 μ ↔ 1/μ 在这里不动。', 'The throat μ = 1: τ̇ = 0 and the clock stops, the volume element is ×64 and the areal radius is 2M; the inversion μ ↔ 1/μ leaves it in place.') + ' ' + luneText;
      return L(
        `μ = ${fstr(st.mu)}：τ̇ = ${fstr(st.clock)}，线元 ×${fstr(st.stretch)}，体积元 ×(1 + μ)⁶ = ${fstr(st.vol)} ${relQ(st.vol, 6)}；反演像 μ′ = ${muPartner(st)} 在喉部另一侧。`,
        `μ = ${fstr(st.mu)}: τ̇ = ${fstr(st.clock)}, line element ×${fstr(st.stretch)}, volume element ×(1 + μ)⁶ = ${fstr(st.vol)} ${relQ(st.vol, 6)}; its mirror μ′ = ${muPartner(st)} lies across the throat.`
      ) + ' ' + luneText;
    }
    const g = m.memory,
      st = g.st,
      gate = g.gate;
    const gateText = gate
      ? L(`FRACTRAN 门在 N = ${gate.n} 触发 ${gate.rule} → ${gate.m}，选中路径 ${gate.path}；捏合记录后 P₊ = P₋ = 1/2。`, `the FRACTRAN gate fires ${gate.rule} at N = ${gate.n}, giving ${gate.m}, and selects path ${gate.path}; after the pinching record P₊ = P₋ = 1/2.`)
      : st
        ? L(`相干：P₊ = ${fstr(st.pPlus)}、P₋ = ${fstr(st.pMinus)}。`, `coherent: P₊ = ${fstr(st.pPlus)}, P₋ = ${fstr(st.pMinus)}.`)
        : L(`相干：P₊ ${approx(g.kT, 4)}、P₋ ${approx(g.kS, 4)}。`, `coherent: P₊ ${approx(g.kT, 4)}, P₋ ${approx(g.kS, 4)}.`);
    if (!st) return L(`θ ${approx(g.th / DEG, 1)}°：κ<sub>time</sub> ${approx(g.kT, 4)}，κ<sub>space</sub> ${approx(g.kS, 4)}；`, `θ ${approx(g.th / DEG, 1)}°: κ<sub>time</sub> ${approx(g.kT, 4)}, κ<sub>space</sub> ${approx(g.kS, 4)}; `) + gateText;
    if (tiny) return `${st.label} · κ<sub>time</sub> = ${fstr(st.kTime)} · κ<sub>space</sub> = ${fstr(st.kSpace)}`;
    if (lens)
      return L(
        '延迟选择（MODEL）：腰口开着时两条路径都在，探测读出干涉份额；门在事后只放过一条并留下记录，交叉项被捏掉，两只探测器各读 1/2。',
        'Delayed choice (MODEL): with the waist open both paths are there and the detectors read the interference shares; a gate that lets only one path through afterwards leaves a record, the cross term is pinched away and each detector reads 1/2.'
      );
    return L(`切口 ${st.label}：κ<sub>time</sub> = ${fstr(st.kTime)}、κ<sub>space</sub> = ${fstr(st.kSpace)}，和为 1；`, `Cut ${st.label}: κ<sub>time</sub> = ${fstr(st.kTime)}, κ<sub>space</sub> = ${fstr(st.kSpace)}, adding up to 1; `) + gateText;
  }
  /** The legend entry of the current point: the amber handle on a live stage, the ink ring that replaces it on a still. */
  const HANDLE_ITEM = () => (TRV.still ? ['ik', L('墨色圆环 · 当前', 'ink ring · current')] : ['am', L('琥珀手柄 · 当前', 'amber handle · current')]);
  function legendItems() {
    const lens = state.lens;
    switch (state.scene) {
      case 'bundle':
        return [
          ['vi', L('ℬ<sub>Ω</sub> · 路径束', 'ℬ<sub>Ω</sub> · path bundle')],
          ['cy', lens ? L('自由下落世界线', 'free-fall worldline') : L('驻定测地线 h*', 'stationary geodesic h*')],
          ['mg', L('试探弧 · 质量谷', 'trial arc · mass valley')],
          ['ik', L('直弦 [0 ↦ 1] · 读数刻度', 'chord [0 ↦ 1] · reading gauge')],
          HANDLE_ITEM()
        ];
      case 'rotor':
        return [
          ['vi', L('ℬ<sub>Ω</sub> · 面积 K<sub>Ω</sub> 的圆盘', 'ℬ<sub>Ω</sub> · disc of area K<sub>Ω</sub>')],
          ['cy', L('驻定射线 · 相长旋子', 'stationary rays · constructive rotors')],
          ['mg', L('偏离射线 · 相消旋子', 'off-geodesic rays · destructive rotors')],
          ['ik', L('单位圆 · 直弦', 'unit circle · chord')],
          HANDLE_ITEM()
        ];
      case 'spindle':
        return [
          ['vi', 'ℬ<sub>Ω</sub>(ν) · ℬ<sub>Ω</sub>(1)'],
          ['cy', L('腰环 · 空间半径 R', 'waist ring · space radius R')],
          ['mg', L('时钟速率柱 τ̇', 'clock-rate column τ̇')],
          ['ik', L('单位圆 · 参考网格', 'unit circle · reference grid')],
          HANDLE_ITEM()
        ];
      case 'schwarz':
        return [
          ['mg', L('喉部漏斗 · m₂', 'throat funnel · m₂')],
          ['vi', L('母球 · 月牙 · 原胞', 'mother sphere · lune · proper cell')],
          ['cy', L('子午线 m₁', 'meridian m₁')],
          ['ik', L('喉部环 · 欧氏原胞', 'throat ring · Euclidean cell')],
          HANDLE_ITEM()
        ];
      default:
        return [
          ['vi', L('ℬ<sub>Ω</sub> · 弧切向 v', 'ℬ<sub>Ω</sub> · arc tangent v')],
          ['cy', L('相干双路径 · 时间 P<sub>M</sub>v', 'coherent paths · time P<sub>M</sub>v')],
          ['mg', L('选中的路径 · 空间 P<sub>M⊥</sub>v', 'selected path · space P<sub>M⊥</sub>v')],
          ['ik', L('切面 𝒲<sub>M</sub>', 'cut plane 𝒲<sub>M</sub>')],
          HANDLE_ITEM()
        ];
    }
  }
  /** The note of a frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m, scene = state.scene) {
    const two = (zh, en) => [zh, en];
    if (scene === 'bundle') {
      const g = m.bundle,
        st = g.st;
      if (!st)
        return {
          long: two(`所有路径都从 0 走到 1，跨度 Δu = 1 相同。品红试探弧正移向下一站：h ${approx(g.h, 4)}，τ ${approx(g.tau, 4)}，比青色测地线的 43/50 少 ${fix(0.86 - g.tau, 4)}；右侧墨色刻度上是各钟到达 1 时的读数。`, `Every path runs from 0 to 1 over the same span Δu = 1. The magenta trial arc is moving to the next station: h ${approx(g.h, 4)}, τ ${approx(g.tau, 4)}, ${fix(0.86 - g.tau, 4)} short of the 43/50 of the cyan geodesic; the ink gauge on the right holds the readings of the clocks on arrival at 1.`),
          fig: two(`h ${approx(g.h, 4)}：τ ${approx(g.tau, 4)}；测地线 h* = 3/20 读 43/50。`, `h ${approx(g.h, 4)}: τ ${approx(g.tau, 4)}; the geodesic h* = 3/20 reads 43/50.`)
        };
      if (st.k === STAR)
        return {
          long: two('所有路径都从 0 走到 1，跨度 Δu = 1 相同（墨色直弦是轴向基线 [0 ↦ 1]）。试探弧停在青色驻定测地线 h* = 3/20 上：J₁ = 0，τ = 43/50 是整族路径中最长的固有时；墨色刻度上它高过直弦的 4/5，紫色的其余路径（深入品红质量谷的 h = −3/10、爬得过高的 9/20 与 3/5）都读得更少。', 'Every path runs from 0 to 1 over the same span Δu = 1 (the ink chord is the axial baseline [0 ↦ 1]). The trial arc rests on the cyan stationary geodesic h* = 3/20: J₁ = 0 and τ = 43/50 is the longest proper time of the whole family; on the ink gauge it stands above the 4/5 of the chord, and the violet rest of the bundle (h = −3/10 down in the magenta mass valley, 9/20 and 3/5 climbing too high) all read less.'),
          fig: two('同一跨度 Δu = 1：青色驻定测地线 h* = 3/20 读出最长的 τ = 43/50，墨色直弦读 4/5。', 'One span Δu = 1: the cyan stationary geodesic h* = 3/20 reads the longest τ = 43/50, the ink chord 4/5.')
        };
      return {
        long: two(`所有路径都从 0 走到 1，跨度 Δu = 1 相同。品红试探弧 h = ${fstr(st.h)} 读 τ = ${fstr(st.tau)}，J₁ = ${fstr(st.j1)} ≠ 0；青色驻定测地线 h* = 3/20 读 43/50。墨色刻度上两只钟到达 1 时的读数相差 ${fstr(minus(B1[STAR].tau, st.tau))}。`, `Every path runs from 0 to 1 over the same span Δu = 1. The magenta trial arc h = ${fstr(st.h)} reads τ = ${fstr(st.tau)} with J₁ = ${fstr(st.j1)} ≠ 0; the cyan stationary geodesic h* = 3/20 reads 43/50. On the ink gauge the two clocks arrive at 1 differing by ${fstr(minus(B1[STAR].tau, st.tau))}.`),
        fig: two(`h = ${fstr(st.h)}：τ = ${fstr(st.tau)}；测地线 h* = 3/20 读 43/50。`, `h = ${fstr(st.h)}: τ = ${fstr(st.tau)}; the geodesic h* = 3/20 reads 43/50.`)
      };
    }
    if (scene === 'rotor') {
      const g = m.rotor,
        st = g.st;
      if (!st)
        return {
          long: two(`三条弧 h₀ − 1/8、h₀、h₀ + 1/8 正随 h₀ ${approx(g.h0, 4)} 移动；右边盘上是它们的凯莱旋子与平均合成矢量，紫色圆盘的面积是盘面的 K<sub>Ω</sub> ${approx(g.K, 4)}。`, `The three arcs h₀ − 1/8, h₀ and h₀ + 1/8 are moving with h₀ ${approx(g.h0, 4)}; the dial on the right holds their Cayley rotors and their mean, and the violet disc covers K<sub>Ω</sub> ${approx(g.K, 4)} of the dial.`),
          fig: two(`h₀ ${approx(g.h0, 4)}：K<sub>Ω</sub> ${approx(g.K, 4)}。`, `h₀ ${approx(g.h0, 4)}: K<sub>Ω</sub> ${approx(g.K, 4)}.`)
        };
      if (st.k === STAT2)
        return {
          long: two('左边是 ℬ<sub>Ω</sub> 里的三条青色弧 1/8、1/4、3/8；右边盘上是它们的凯莱旋子 ψ(−1/2)、ψ(0)、ψ(−1/2)，两条外侧射线的旋子重合。h₀ = 1/4 是驻定点（J₁ = 0），三者几乎同向，青色平均矢量长，紫色圆盘的面积是盘面的 K<sub>Ω</sub> = 37/45。', 'On the left, the three cyan arcs 1/8, 1/4 and 3/8 in ℬ<sub>Ω</sub>; on the right their Cayley rotors ψ(−1/2), ψ(0) and ψ(−1/2), the two outer ones coinciding. h₀ = 1/4 is stationary (J₁ = 0): the three nearly align, the cyan mean is long and the violet disc covers K<sub>Ω</sub> = 37/45 of the dial.'),
          fig: two('驻定 h₀ = 1/4：t = (−1/2, 0, −1/2)，K<sub>Ω</sub> = 37/45 ≈ 0.8222。', 'Stationary h₀ = 1/4: t = (−1/2, 0, −1/2), K<sub>Ω</sub> = 37/45 ≈ 0.8222.')
        };
      return {
        long: two(`h₀ = ${fstr(st.h0)} 偏离驻定点（J₁ = ${fstr(st.j1)}）：三条弧变成品红，相位 t = ${fracs(st.ts)} 让旋子张开，平均矢量缩短，紫色圆盘只剩盘面的 K<sub>Ω</sub> = ${fstr(st.K)} ${relQ(st.K, 6)}。`, `h₀ = ${fstr(st.h0)} is off the stationary point (J₁ = ${fstr(st.j1)}): the three arcs turn magenta, the phases t = ${fracs(st.ts)} fan the rotors out, the mean shrinks and the violet disc covers only K<sub>Ω</sub> = ${fstr(st.K)} ${relQ(st.K, 6)} of the dial.`),
        fig: two(`h₀ = ${fstr(st.h0)}：t = ${fracs(st.ts)}，K<sub>Ω</sub> = ${fstr(st.K)}。`, `h₀ = ${fstr(st.h0)}: t = ${fracs(st.ts)}, K<sub>Ω</sub> = ${fstr(st.K)}.`)
      };
    }
    if (scene === 'spindle') {
      const g = m.spindle,
        st = g.st;
      if (!st)
        return {
          long: two(`开口 ν ${approx(g.nu, 3)} 正在变：青色腰半径 R ${approx(g.R, 4)}，品红时钟柱 τ̇ ${approx(g.Td, 4)}，柱顶始终在墨色单位圆上（τ̇² + R² = 1）。`, `The aperture ν ${approx(g.nu, 3)} is changing: the cyan waist radius R ${approx(g.R, 4)} and the magenta clock column τ̇ ${approx(g.Td, 4)}, whose top stays on the ink unit circle (τ̇² + R² = 1).`),
          fig: two(`ν ${approx(g.nu, 3)}：R ${approx(g.R, 4)}，τ̇ ${approx(g.Td, 4)}。`, `ν ${approx(g.nu, 3)}: R ${approx(g.R, 4)}, τ̇ ${approx(g.Td, 4)}.`)
        };
      return {
        long: two(`开口 ν = ${fstr(st.nu)}：紫色纺锤 ℬ<sub>Ω</sub>(ν) 在 ℬ<sub>Ω</sub>(1) 的玻璃里张开，青色腰环的半径 R = ${fstr(st.R)}；右边盘上青色横杠是 R，品红时钟柱 τ̇ = ${fstr(st.Td)} 的顶端落在墨色单位圆上：${fstr(sq(st.Td))} + ${fstr(sq(st.R))} = 1。归一体积 Ṽ = R³ = ${fstr(st.V)}。`, `Aperture ν = ${fstr(st.nu)}: the violet spindle ℬ<sub>Ω</sub>(ν) opens inside the glass of ℬ<sub>Ω</sub>(1) and the cyan waist ring has radius R = ${fstr(st.R)}; on the dial the cyan bar is R and the top of the magenta clock column τ̇ = ${fstr(st.Td)} sits on the ink unit circle: ${fstr(sq(st.Td))} + ${fstr(sq(st.R))} = 1. The normalized volume is Ṽ = R³ = ${fstr(st.V)}.`),
        fig: two(`ν = ${fstr(st.nu)}：R = ${fstr(st.R)}，τ̇ = ${fstr(st.Td)}，τ̇² + R² = 1。`, `ν = ${fstr(st.nu)}: R = ${fstr(st.R)}, τ̇ = ${fstr(st.Td)}, τ̇² + R² = 1.`)
      };
    }
    if (scene === 'schwarz') {
      const g = m.schwarz,
        st = g.st,
        ln = g.lune,
        sgn = g.sign > 0 ? 'm₁ ∧ m₂' : '−m₁ ∧ m₂',
        lune = two(`右边母球上的紫色月牙夹在青色 m₁ 与品红 m₂ 之间（${ln.label}，${sgn}），detGram3 = ${fstr(ln.gram)}；翻转定向只改紫色箭头的方向。`, `On the right the violet lune lies between the cyan m₁ and the magenta m₂ (${ln.label}, ${sgn}) with detGram3 = ${fstr(ln.gram)}; flipping the orientation only turns the violet arrow.`);
      if (!st)
        return {
          long: two(`品红环正沿漏斗移动：μ ${approx(g.mu, 3)}，τ̇ ${approx(g.clock, 4)}，体积元 ×${fix(g.vol, 4)}。` + lune[0], `The magenta ring is moving along the funnel: μ ${approx(g.mu, 3)}, τ̇ ${approx(g.clock, 4)}, volume element ×${fix(g.vol, 4)}. ` + lune[1]),
          fig: two(`μ ${approx(g.mu, 3)}：τ̇ ${approx(g.clock, 4)}，(1 + μ)⁶ ${approx(g.vol, 4)}。`, `μ ${approx(g.mu, 3)}: τ̇ ${approx(g.clock, 4)}, (1 + μ)⁶ ${approx(g.vol, 4)}.`)
        };
      const where = isZero(st.mu)
        ? two('μ = 0 在漏斗外缘以外（平直的远处）：τ̇ = 1，紫色原胞与墨色原胞一样大。', 'μ = 0 lies beyond the rim of the funnel (flat, far away): τ̇ = 1 and the violet cell is as large as the ink one.')
        : st.inv.throat
          ? two('品红环在喉部 μ = 1：τ̇ = 0，紫色原胞是墨色原胞的 4 倍边长、64 倍体积；虚线镜像与它重合。', 'The magenta ring sits on the throat μ = 1: τ̇ = 0 and the violet cell has 4 times the edge and 64 times the volume of the ink one; its dashed mirror coincides with it.')
          : two(`品红环在 μ = ${fstr(st.mu)}：τ̇ = ${fstr(st.clock)}，紫色原胞的边长是墨色的 ${fstr(st.stretch)} 倍、体积 ${fstr(st.vol)} ${relQ(st.vol, 4)} 倍；虚线是它在喉部另一侧的反演像 μ′ = ${muPartner(st)}。`, `The magenta ring is at μ = ${fstr(st.mu)}: τ̇ = ${fstr(st.clock)}, and the violet cell has ${fstr(st.stretch)} times the edge and ${fstr(st.vol)} ${relQ(st.vol, 4)} times the volume of the ink one; the dashed ring is its mirror μ′ = ${muPartner(st)} across the throat.`);
      return {
        long: two(where[0] + lune[0], where[1] + ' ' + lune[1]),
        fig: two(`μ = ${fstr(st.mu)}：τ̇ = ${fstr(st.clock)}，(1 + μ)⁶ = ${fstr(st.vol)}；月牙 ${ln.label} 的 detGram3 = ${fstr(ln.gram)}。`, `μ = ${fstr(st.mu)}: τ̇ = ${fstr(st.clock)}, (1 + μ)⁶ = ${fstr(st.vol)}; the lune ${ln.label} has detGram3 = ${fstr(ln.gram)}.`)
      };
    }
    const g = m.memory,
      st = g.st,
      gate = g.gate;
    const sel = gate
      ? two(`FRACTRAN 门在 N = ${gate.n} 触发第一条可用规则 ${gate.rule}（得 ${gate.m}），只留下品红的路径 ${gate.path}，另一条成了墨色虚线；捏合记录后两根探测柱都是 1/2。`, `The FRACTRAN gate fires the first applicable rule ${gate.rule} at N = ${gate.n} (giving ${gate.m}) and keeps only the magenta path ${gate.path}, the other turning into an ink dashed line; after the pinching record both detector columns read 1/2.`)
      : two('两条青色路径都开着，探测柱读出干涉份额：青色 P₊ 等于时间份额，品红 P₋ 等于空间份额。', 'Both cyan paths are open and the detector columns read the interference shares: the cyan P₊ equals the time share, the magenta P₋ the space share.');
    if (!st)
      return {
        long: two(`墨色切面 𝒲<sub>M</sub> 正在转动（θ ${approx(g.th / DEG, 1)}°）：弧切向 v 分成青色时间部分（κ<sub>time</sub> ${approx(g.kT, 4)}）与品红空间部分（κ<sub>space</sub> ${approx(g.kS, 4)}）。` + sel[0], `The ink cut plane 𝒲<sub>M</sub> is turning (θ ${approx(g.th / DEG, 1)}°): the arc tangent v splits into a cyan time part (κ<sub>time</sub> ${approx(g.kT, 4)}) and a magenta space part (κ<sub>space</sub> ${approx(g.kS, 4)}). ` + sel[1]),
        fig: two(`θ ${approx(g.th / DEG, 1)}°：κ<sub>time</sub> ${approx(g.kT, 4)}，κ<sub>space</sub> ${approx(g.kS, 4)}。`, `θ ${approx(g.th / DEG, 1)}°: κ<sub>time</sub> ${approx(g.kT, 4)}, κ<sub>space</sub> ${approx(g.kS, 4)}.`)
      };
    return {
      long: two(`墨色切面 𝒲<sub>M</sub> 在切口 ${st.label} 处穿过腰部，把紫色弧切向 v 分成青色时间部分 P<sub>M</sub>v 与品红空间部分 P<sub>M⊥</sub>v：κ<sub>time</sub> = ${fstr(st.kTime)}、κ<sub>space</sub> = ${fstr(st.kSpace)}，和为 1。` + sel[0], `The ink cut plane 𝒲<sub>M</sub> crosses the waist at the cut ${st.label} and splits the violet arc tangent v into a cyan time part P<sub>M</sub>v and a magenta space part P<sub>M⊥</sub>v: κ<sub>time</sub> = ${fstr(st.kTime)}, κ<sub>space</sub> = ${fstr(st.kSpace)}, adding up to 1. ` + sel[1]),
      fig: two(`切口 ${st.label}：κ<sub>time</sub> = ${fstr(st.kTime)}，κ<sub>space</sub> = ${fstr(st.kSpace)}；${gate ? 'P₊ = P₋ = 1/2' : `P₊ = ${fstr(st.pPlus)}、P₋ = ${fstr(st.pMinus)}`}。`, `Cut ${st.label}: κ<sub>time</sub> = ${fstr(st.kTime)}, κ<sub>space</sub> = ${fstr(st.kSpace)}; ${gate ? 'P₊ = P₋ = 1/2' : `P₊ = ${fstr(st.pPlus)}, P₋ = ${fstr(st.pMinus)}`}.`)
    };
  }

  /* ---------- labels ---------- */
  function tags(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens === 1;
    const N = (key, p, html, cls) => sc.tag(key, p, marks(html), 'raw backed ' + cls, { occlude: false });
    if (s === 'bundle') {
      const g = m.bundle,
        st = g.st;
      N('p0', off([-1, 0, 0], -16, -16), '0', 'c-vi');
      N('p1', off([1, 0, 0], 4, -18), '1', 'c-vi');
      N('geo', off(path1(H_STAR, 0.5), 0, 22), lens ? L('自由下落 · τ 最大', 'free fall · largest τ') : 'h* = 3/20 · τ = 43/50', 'c-cy');
      if (abs(g.h - H_STAR) > 0.004) N('cur', offOut(path1(g.h, 0.34), [0, 0, 0.3], 30), st ? `h = ${fstr(st.h)} · τ = ${fstr(st.tau)}` : `h ${approx(g.h, 3)} · τ ${approx(g.tau, 3)}`, 'c-mg');
      if (!tiny) N('chord', off(path1(0, 0.3), 0, -14), lens ? L('静止的钟 · 4/5', 'clock at rest · 4/5') : 'h = 0 · τ = 4/5', 'c-ik');
      N('valley', off([0, 0, FLOOR_Z], 0, -18), lens ? L('质量谷 · 钟慢', 'mass valley · slow clocks') : L('质量 M 在下 · Φ 低', 'mass M below · low Φ'), 'c-mg');
      if (!tiny) N('phi', off([-1.36, 0, 1.02], 0, 14), 'Φ = −μ₀ + γ<sub>g</sub>z', 'c-ik');
      N('gauge', off([GX, 0, GH * 1.04], 0, 14), L('到达 1 时的读数 τ', 'reading τ on arrival'), 'c-ik');
    }
    if (s === 'rotor') {
      const g = m.rotor,
        st = g.st;
      N('h-', off(path2(g.h0 - 1 / 8, 0.5), 0, -16), 'h₀ − δ', 'c-ik');
      N('h+', off(path2(g.h0 + 1 / 8, 0.5), 0, 16), 'h₀ + δ', 'c-ik');
      N('r0', off(path2(0, 0), -14, -14), '0', 'c-vi');
      N('r1', off(path2(0, 1), 12, -14), '1', 'c-vi');
      const still = abs(g.j1) < 0.01,
        cl = still ? 'c-cy' : 'c-mg';
      const names = ['ψ(t₋)', 'ψ(t₀)', 'ψ(t₊)'];
      g.psis.forEach((p, i) => {
        if (i === 2 && st && equal(st.ts[0], st.ts[2])) return;
        N('psi' + i, offOut(dialPt(p[0], p[1]), CD2, 22), i === 0 && st && equal(st.ts[0], st.ts[2]) ? 'ψ(t₋) = ψ(t₊)' : names[i], cl);
      });
      N('K', off(dialPt(0, -1.1), 0, -18), st ? `K<sub>Ω</sub> = ${fstr(st.K)}` : `K<sub>Ω</sub> ${approx(g.K, 3)}`, 'c-vi');
      if (!tiny) N('unit', off(dialPt(-0.78, 0.78), -26, 8), 'X² + Y² = 1', 'c-ik');
      if (!tiny && lens) N('stat', off(path2(g.h0, 0.5), 0, 34), L('驻相', 'stationary phase'), cl);
    }
    if (s === 'spindle') {
      const g = m.spindle,
        st = g.st;
      N('body', off(add(CB3, [-0.5 * SB3, 0, 0]), 0, 34), st ? `ℬ<sub>Ω</sub>(${fstr(st.nu)})` : `ℬ<sub>Ω</sub>(ν ${approx(g.nu, 2)})`, 'c-vi');
      N('waist', off(add(CB3, [0, 0, SB3 * R_WAIST * g.R]), 0, 18), st ? `R = ${fstr(st.R)}` : `R ${approx(g.R, 3)}`, 'c-cy');
      N('col', off(quadPt(g.R, g.Td * 0.5), 34, 0), st ? `τ̇ = ${fstr(st.Td)}` : `τ̇ ${approx(g.Td, 3)}`, 'c-mg');
      N('circle', off(quadPt(cs(0.3), sn(0.3)), 40, 0), 'τ̇² + R² = 1', 'c-ik');
      if (!tiny) N('ax-r', off(quadPt(1.2, 0), 4, -14), lens ? L('空间', 'space') : 'R', 'c-ik');
      if (!tiny) N('ax-t', off(quadPt(0, 1.2), -16, 4), lens ? L('时钟', 'clock') : 'τ̇', 'c-ik');
      N('s0', off(add(CB3, [-SB3, 0, 0]), -14, -14), '0', 'c-vi');
      N('s1', off(add(CB3, [SB3, 0, 0]), 12, -14), '1', 'c-vi');
    }
    if (s === 'schwarz') {
      const g = m.schwarz,
        st = g.st,
        sp = sOfMu(g.mu),
        ringP = funnelAt(sp, AZ_OF.schwarz);
      N('mu', offOut(ringP, CF4, 34), st ? `μ = ${fstr(st.mu)} · τ̇ = ${fstr(st.clock)}` : `μ ${approx(g.mu, 3)} · τ̇ ${approx(g.clock, 3)}`, 'c-mg');
      if (st && st.inv && !st.inv.throat) N('mirror', offOut(funnelAt(-sp, AZ_OF.schwarz + 0.6), CF4, 26), `μ′ = ${muPartner(st)}`, 'c-mg');
      N('throat', off(funnelAt(0, AZ_OF.schwarz + PI), -34, 0), lens ? L('喉部 · 钟停', 'throat · clock stops') : L('喉部 μ = 1', 'throat μ = 1'), 'c-ik');
      N('cell', off(add(CUBE4, [0.1, 0, E0 * g.stretch]), 0, 16), st ? `×${fstr(st.vol)}` : `×${fix(g.vol, 2)}`, 'c-vi');
      const ln = g.lune;
      N('m1', offOut(onSphere(PI / 2 - 0.5, g.sign > 0 ? A1 : A1 + PI, RS4), CS4, 18), g.sign > 0 ? 'm₁' : '−m₁', 'c-cy');
      N('m2', offOut(onSphere(PI / 2 - 0.5, A1 + ln.phi, RS4), CS4, 18), 'm₂', 'c-mg');
      N('gram', off(add(CS4, [0, 0, -RS4]), 0, -18), `detGram3 = ${fstr(ln.gram)}`, 'c-vi');
      if (!tiny && abs(sn(ln.phi)) > 0.02) N('wedge', off(add(CS4, [0, 0, g.sign * (RS4 + 0.55 * abs(sn(ln.phi)))]), 26, 0), g.sign > 0 ? 'm₁ ∧ m₂' : '−m₁ ∧ m₂', 'c-vi');
    }
    if (s === 'memory') {
      const g = m.memory,
        st = g.st,
        { n, e } = cutAxes(g.th),
        B = cutBase(),
        pm = scale(n, LV5 * cs(g.th)),
        pp = sub([LV5, 0, 0], pm);
      N('cut', off(add(scale(e, PL5), [0, PL5 * towardY(), 0]), 0, 12), '𝒲<sub>M</sub>', 'c-ik');
      N('v', off(add(B, [LV5, 0, 0]), 14, -10), 'v', 'c-vi');
      if (norm(pm) > 0.02) N('pm', offOut(add(B, pm), B, 22), st ? `P<sub>M</sub>v · ${fstr(st.kTime)}` : `P<sub>M</sub>v ${approx(g.kT, 3)}`, 'c-cy');
      if (norm(pp) > 0.02) N('pp', offOut(add(B, pp), B, 22), st ? `P<sub>M⊥</sub>v · ${fstr(st.kSpace)}` : `P<sub>M⊥</sub>v ${approx(g.kS, 3)}`, 'c-mg');
      const gate = g.gate,
        pPlus = gate ? '1/2' : st ? fstr(st.pPlus) : fix(g.kT, 3),
        pMinus = gate ? '1/2' : st ? fstr(st.pMinus) : fix(g.kS, 3),
        rel = gate || st ? '=' : '≈';
      N('dp', off([DX5, DY5, (gate ? 0.5 : g.kT) * HD5], 0, 14), `P₊ ${rel} ${pPlus}`, 'c-cy');
      N('dm', off([DX5, -DY5, (gate ? 0.5 : g.kS) * HD5], 0, 14), `P₋ ${rel} ${pMinus}`, 'c-mg');
      if (gate) N('gate', off([-1, 0, 0], -10, 22), `N = ${gate.n} → ${gate.m} · ${gate.rule}`, 'c-mg');
      else if (!tiny) N('open', off([-1, 0, 0], -10, 22), lens ? L('腰口开着', 'waist open') : L('两条路径都在', 'both paths open'), 'c-cy');
    }
  }
  /** τ̇ and Ṽ: combining marks land beside the letter in the body fonts, so the page sets them as overlay spans. */
  const marks = (html) => String(html).replace(/τ̇/g, '<span class="dot">τ</span>').replace(/Ṽ/g, '<span class="tld">V</span>');
  /** A relation and its digits stay on one line. */
  const kept = (html) => marks(html).replace(/(?:&lt;|[=≈≥≤]) −?\d[\d./]*/g, '<span class="nb">$&</span>').replace(/‖|𝒲|𝕋/g, '<span class="nm">$&</span>');
  const ACTS = {
    bundle: ['下一站 ▸', 'Next station ▸'],
    rotor: ['下一个中心 ▸', 'Next centre ▸'],
    spindle: ['下一个开口 ▸', 'Next aperture ▸'],
    schwarz: ['下一个 μ ▸', 'Next μ ▸'],
    memory: ['下一个切口 ▸', 'Next cut ▸']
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
  const rimZ = (c, r, n = 16) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), 0]));
  const rimX = (c, r, n = 12) => range(n).map((k) => add(c, [0, r * cs((TAU * k) / n), r * sn((TAU * k) / n)]));
  const ball = (c, r) => [...rimZ(c, r, 12), ...range(12).map((k) => add(c, [r * cs((TAU * k) / 12), 0, r * sn((TAU * k) / 12)])), ...range(12).map((k) => add(c, [0, r * cs((TAU * k) / 12), r * sn((TAU * k) / 12)]))];
  /* each card's outline does not depend on its rail, so the picture keeps its place while the rail moves */
  const SIDE = {
    bundle: () => grow(around([[-1.4, 0, 1.06], [GX + 0.06, 0, GH * 1.04], [0, 0, K1 * 0.6], [0, 0, -K1 * 0.3], ...[-1.3, 1.3].flatMap((x) => [-0.62, 0.62].map((y) => [x, y, FLOOR_Z + 0.18])), [0, 0, FLOOR_Z]]), 0.06),
    rotor: () => grow(around([path2(0, 0), path2(0, 1), path2(7 / 8, 0.5), path2(-1 / 8, 0.5), add(CB2, [0, 0.4, 0.4]), add(CB2, [0, -0.4, -0.4]), ...sample(16, (t) => dialPt(1.1 * cs(TAU * t), 1.1 * sn(TAU * t)))]), 0.06),
    spindle: () => grow(around([add(CB3, [-SB3 * 1.08, 0, 0]), add(CB3, [SB3 * 1.08, 0, 0]), ...rimX(CB3, SB3 * R_WAIST + 0.02), quadPt(0, 0), quadPt(1.22, 0), quadPt(0, 1.22), quadPt(1.14, 1.14)]), 0.06),
    schwarz: () => {
      const top = add(CF4, [0, 0, A4 * 2 * Math.sinh(SMAX / 2)]),
        bot = add(CF4, [0, 0, -A4 * 2 * Math.sinh(SMAX / 2)]),
        r = A4 * Math.cosh(SMAX / 2) ** 2;
      return grow(around([...rimZ(top, r), ...rimZ(bot, r), ...ball(CS4, RS4), add(CS4, [0, 0, RS4 + 0.58]), add(CS4, [0, 0, -RS4 - 0.58]), add(CUBE4, [0.4, 0, 0.3])]), 0.06);
    },
    memory: () => grow(around([[-1.1, 0, 0], [1.1, 0, 0], ...rimX(C0, R_WAIST + 0.05), [DX5, DY5, HD5 * 1.02], [DX5, -DY5, HD5 * 1.02], [DX5, DY5, 0], [DX5, -DY5, 0], ...[0, PI / 4, PI / 2].flatMap((th) => { const { e } = cutAxes(th); return [1, -1].flatMap((sy) => [1, -1].map((se) => add(scale([0, 1, 0], sy * PL5), scale(e, se * PL5)))); })]), 0.06)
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
    const ms = compute({ ...state, at: { ...state.at, [state.scene]: v } });
    switch (state.scene) {
      case 'bundle':
        return path1(ms.bundle.h, 0.5, 0.03 * towardY());
      case 'rotor':
        return path2(ms.rotor.h0, 0.5, 0.03 * towardY());
      case 'spindle':
        return quadPt(ms.spindle.R, ms.spindle.Td, liftOf(N3V) * 3);
      case 'schwarz':
        return funnelAt(sOfMu(ms.schwarz.mu), AZ_OF.schwarz);
      default: {
        const { e } = cutAxes(ms.memory.th);
        return add(cutBase(), scale(e, PL5 * 0.86));
      }
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawBundle(m, w.bundle);
    drawRotor(m, w.rotor);
    drawSpindle(m, w.spindle);
    drawSchwarz(m, w.schwarz);
    drawMemory(m, w.memory);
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
        } else if (kind === 'box') {
          ctx.fillRect(x + 2, y - 4, 10, 8);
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
    if (s === 'bundle') {
      const g0 = m.bundle;
      $('plotTitle').innerHTML = marks(L('同一跨度上的固有时 τ(h) = 43/50 − (8/3)(h − 3/20)²：只在 h* = 3/20 处取到最大', 'Proper time over one span, τ(h) = 43/50 − (8/3)(h − 3/20)²: largest only at h* = 3/20'));
      $('plotMeta').innerHTML = marks(g0.st ? `τ = ${fstr(g0.st.tau)}` : `τ ${approx(g0.tau, 4)}`);
      strip(cv, [[P.cyan, 'τ(h)'], [P.magenta, L('其余站', 'other stations'), 'dot'], [P.ink, L('直弦 h = 0', 'chord h = 0'), 'dot'], NOW], [-0.4, 0.7], 0.2, 0.92, { xTicks: (narrow ? [[-0.3, '−3/10'], [0.15, '3/20'], [0.6, '3/5']] : [[-0.3, '−3/10'], [0, '0'], [0.15, '3/20'], [0.45, '9/20'], [0.6, '3/5']]), yTicks: [[0.4, '0.4'], [0.6, '0.6'], [0.8, '0.8']] }, (g) => {
        g.hline(0.86, P.cyan, { dash: [2, 3], alpha: 0.7 });
        g.line(sample(160, (t) => { const h = lerp(-0.4, 0.7, t); return [h, tau1F(h)]; }), P.cyan, { width: 2 });
        B1.forEach((b) => g.dot(fval(b.h), fval(b.tau), b.k === STAR ? P.cyan : b.k === 1 ? P.ink : P.magenta, b.k === STAR ? 4.4 : 3.4));
        if (!narrow) g.text(0.19, 0.885, '43/50', P.cyan, { size: 10 });
        nowMark(g, g0.h, g0.tau);
      });
    } else if (s === 'rotor') {
      const g0 = m.rotor;
      $('plotTitle').innerHTML = marks(L('三射线的玻恩保真度 K<sub>Ω</sub>(h₀) = ‖Σψ‖²/9：驻定点 h₀ = 1/4 处最大，为 37/45', 'Born fidelity of the three rays K<sub>Ω</sub>(h₀) = ‖Σψ‖²/9: largest, 37/45, at the stationary h₀ = 1/4'));
      $('plotMeta').innerHTML = marks(g0.st ? `K<sub>Ω</sub> = ${fstr(g0.st.K)}` : `K<sub>Ω</sub> ${approx(g0.K, 4)}`);
      strip(cv, [[P.cyan, L('保真度 K(h₀)', 'fidelity K(h₀)')], [P.magenta, L('偏离驻定点', 'off stationary'), 'dot'], NOW], [-0.06, 0.82], 0, 0.9, { xTicks: (narrow ? [[0, '0'], [0.25, '1/4'], [0.5, '1/2'], [0.75, '3/4']] : H2.map((h) => [fval(h), fstr(h)])), yTicks: [[0, '0'], [0.5, '1/2'], [37 / 45, '37/45']] }, (g) => {
        g.area(sample(240, (t) => { const h = lerp(-0.06, 0.82, t); return [h, rotorF(h).K]; }), P.cyan, { alpha: 0.12 });
        g.line(sample(240, (t) => { const h = lerp(-0.06, 0.82, t); return [h, rotorF(h).K]; }), P.cyan, { width: 2 });
        R2.forEach((r) => g.dot(fval(r.h0), fval(r.K), r.k === STAT2 ? P.cyan : P.magenta, r.k === STAT2 ? 4.4 : 3.4));
        nowMark(g, g0.h0, g0.K);
      });
    } else if (s === 'spindle') {
      const g0 = m.spindle;
      $('plotTitle').innerHTML = marks(L('开口 ν 上：空间半径 R 与体积 Ṽ = R³ 上升，时钟速率 τ̇ 下降，τ̇² + R² = 1', 'Over the aperture ν: the space radius R and volume Ṽ = R³ rise, the clock rate τ̇ falls, τ̇² + R² = 1'));
      $('plotMeta').innerHTML = marks(g0.st ? `ν = ${fstr(g0.st.nu)}` : `ν ${approx(g0.nu, 3)}`);
      strip(cv, [[P.cyan, 'R'], [P.violet, L('体积 R³', 'volume R³')], [P.magenta, L('时钟速率', 'clock rate')], [P.ink, L('弧弦比', 'arc/chord'), 'dash'], NOW], [0, 1], 0, 1.16, { xTicks: (narrow ? [[0, '0'], [0.5, '1/2'], [1, '1']] : N3.map((st) => [fval(st.nu), fstr(st.nu)])), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.hline(1, P.dim, { dash: [2, 3] });
        g.line(sample(120, (t) => [t, arcRatio(W_HALF * RF(t))]), P.ink, { width: 1.4, dash: [5, 4] });
        g.line(sample(120, (t) => [t, RF(t)]), P.cyan, { width: 1.8 });
        g.line(sample(120, (t) => [t, RF(t) ** 3]), P.violet, { width: 2 });
        g.line(sample(120, (t) => [t, TdF(t)]), P.magenta, { width: 2 });
        N3.forEach((st) => {
          g.dot(fval(st.nu), fval(st.V), P.violet, 3.2);
          g.dot(fval(st.nu), fval(st.Td), P.magenta, 3.2);
        });
        nowMark(g, g0.nu, g0.Td);
      });
    } else if (s === 'schwarz') {
      const g0 = m.schwarz;
      $('plotTitle').innerHTML = marks(L('各向同性施瓦西：时钟速率 τ̇ = (1 − μ)/(1 + μ) 在喉部降到 0，体积元 (1 + μ)⁶ 升到 64（画成 ÷ 64）', 'Isotropic Schwarzschild: the clock rate τ̇ = (1 − μ)/(1 + μ) falls to 0 at the throat while the volume element (1 + μ)⁶ climbs to 64 (drawn ÷ 64)'));
      $('plotMeta').innerHTML = marks(g0.st ? `(1 + μ)⁶ = ${fstr(g0.st.vol)}` : `(1 + μ)⁶ ${approx(g0.vol, 3)}`);
      strip(cv, [[P.magenta, L('时钟速率', 'clock rate')], [P.violet, '(1 + μ)⁶ ÷ 64'], NOW], [0, 1], 0, 1.04, { xTicks: (narrow ? [[0, '0'], [1 / 3, '1/3'], [1, '1']] : MU.map((mu) => [fval(mu), fstr(mu)])), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.line(sample(120, (t) => [t, clockF(t)]), P.magenta, { width: 2 });
        g.line(sample(120, (t) => [t, (1 + t) ** 6 / 64]), P.violet, { width: 2 });
        S4.forEach((st) => {
          g.dot(fval(st.mu), fval(st.clock), P.magenta, 3.2);
          g.dot(fval(st.mu), fval(st.vol) / 64, P.violet, 3.2);
          if (!narrow && st.k > 0) g.text(fval(st.mu) - (st.k === 4 ? 0.012 : 0), fval(st.vol) / 64 + (st.k === 4 ? 0 : 0.08), `×${fix(fval(st.vol), 2)}`, P.violet, { align: st.k === 4 ? 'right' : 'center', size: 9.5 });
        });
        nowMark(g, g0.mu, g0.clock);
      });
    } else {
      const g0 = m.memory,
        gate = g0.gate;
      $('plotTitle').innerHTML = L('切口角 θ 上：时间份额 cos²θ 与空间份额 sin²θ 互补，Vol₃² = sin⁶θ；记录之后 P₊ = P₋ = 1/2', 'Over the angle θ of the cut: the time share cos²θ and the space share sin²θ are complementary, Vol₃² = sin⁶θ; after a record P₊ = P₋ = 1/2');
      $('plotMeta').innerHTML = marks(g0.st ? `κ<sub>time</sub> = ${fstr(g0.st.kTime)}` : `κ<sub>time</sub> ${approx(g0.kT, 4)}`);
      const items = [[P.cyan, L('时间份额 = P₊', 'time share = P₊')], [P.magenta, L('空间份额 = P₋', 'space share = P₋')], [P.violet, 'Vol₃²'], NOW];
      if (gate) items.splice(3, 0, [P.ink, L('捏合后 1/2', 'pinched 1/2'), 'dash']);
      strip(cv, items, [0, 90], 0, 1.04, { xTicks: (narrow ? [[0, '0°'], [45, '45°'], [90, '90°']] : CUTS.map((c) => [c.th / DEG, c.label])), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.line(sample(90, (t) => [90 * t, cs((PI / 2) * t) ** 2]), P.cyan, { width: 2, alpha: gate ? 0.45 : 1 });
        g.line(sample(90, (t) => [90 * t, sn((PI / 2) * t) ** 2]), P.magenta, { width: 2, alpha: gate ? 0.45 : 1 });
        g.line(sample(90, (t) => [90 * t, sn((PI / 2) * t) ** 6]), P.violet, { width: 1.8 });
        if (gate) g.hline(0.5, P.ink, { width: 1.6, dash: [5, 4] });
        CUTS.forEach((c) => g.dot(c.th / DEG, fval(c.kTime), P.cyan, 3.2));
        nowMark(g, g0.th / DEG, gate ? 0.5 : g0.kT);
      });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'bundle':
        return L(`τ(h) = ∫₀¹ [1 − μ₀ + γ<sub>g</sub> z<sub>h</sub> − ½ ż<sub>h</sub>²] du；配方得 τ(h) = ${fstr(SCHUR_PEAK)} − (8/3)(h − 3/20)²，所以 h* = 3/20 是唯一的极大。u 是 0 上链：沿任何路径边差之和都是 Δu = 1，绕回 0 为 0；τ 不是：两条路径之间差 τ(h*) − τ(h)。`, `τ(h) = ∫₀¹ [1 − μ₀ + γ<sub>g</sub> z<sub>h</sub> − ½ ż<sub>h</sub>²] du; completing the square gives τ(h) = ${fstr(SCHUR_PEAK)} − (8/3)(h − 3/20)², so h* = 3/20 is the only maximum. u is a 0-cochain: along any path its edge differences add up to Δu = 1, and to 0 round a loop; τ is not: two paths differ by τ(h*) − τ(h).`);
      case 'rotor':
        return L('t = (J₁η − η²)/ε₀ 是 η 的射流，复合 κ(t) = 1/(1 + t²) 后由链式法则得 first = 0、second = −2(J₁/ε₀)²：只有 J₁ = 0 时邻近射线的旋子在二阶上也不转。', 't = (J₁η − η²)/ε₀ is a jet in η; composed with κ(t) = 1/(1 + t²), the chain rule gives first = 0 and second = −2(J₁/ε₀)²: only for J₁ = 0 do the rotors of nearby rays stay put to second order as well.');
      case 'spindle':
        return L(`ν = p/q 时 R = 2pq/(p² + q²)、τ̇ = (q² − p²)/(p² + q²) 正是凯莱圆上的点；ν = 1 处 τ̇ ≡ ${tuple(TD_JET)}、R ≡ ${tuple(R_JET)}（mod η³）：时钟以斜率 −1 穿过 0，腰半径在那里取极大。`, `For ν = p/q, R = 2pq/(p² + q²) and τ̇ = (q² − p²)/(p² + q²) are exactly a point of the Cayley circle; at ν = 1, τ̇ ≡ ${tuple(TD_JET)} and R ≡ ${tuple(R_JET)} (mod η³): the clock passes through 0 with slope −1 and the waist radius is at its maximum there.`);
      case 'schwarz':
        return L('面积半径 A = R(1 + μ)²，反演 R ↦ M²/(4R) 即 μ ↦ 1/μ，A 不变；A ≥ 2M，等号只在喉部 μ = 1。月牙两边取反只改 m₁ ∧ m₂ 的符号，detGram3 只看平方，不变。', 'The areal radius is A = R(1 + μ)²; the inversion R ↦ M²/(4R) is μ ↦ 1/μ and keeps A; A ≥ 2M with equality only at the throat μ = 1. Reversing a side of the lune changes only the sign of m₁ ∧ m₂; detGram3 sees only squares and stays.');
      default:
        return L('P<sub>M</sub> 与 P<sub>M⊥</sub> = I − P<sub>M</sub> 都幂等、彼此相乘为 0；捏合 Φ(ρ) = Σ P<sub>k</sub>ρP<sub>k</sub> 去掉交叉项，再捏一次不变。FRACTRAN 在 N = 6 时 5/6 与 3/2 都可用，Step 只取第一条，所以一步只有一个结果。', 'P<sub>M</sub> and P<sub>M⊥</sub> = I − P<sub>M</sub> are idempotent and multiply to 0; the pinching Φ(ρ) = Σ P<sub>k</sub>ρP<sub>k</sub> removes the cross terms, and pinching again changes nothing. At N = 6 both 5/6 and 3/2 apply in FRACTRAN; Step takes only the first, so a step has exactly one outcome.');
    }
  }
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      gb = m.bundle,
      gr = m.rotor,
      gs = m.spindle,
      gw = m.schwarz,
      gm = m.memory;
    const key = {
      bundle: gb.st ? `Δu = 1 · τ ${both(gb.st.tau)}` : `Δu = 1 · τ ${approx(gb.tau, 4)}`,
      rotor: gr.st ? `K<sub>Ω</sub> ${both(gr.st.K, 6)}` : `K<sub>Ω</sub> ${approx(gr.K, 6)}`,
      spindle: gs.st ? `τ̇² + R² = ${fstr(sq(gs.st.Td))} + ${fstr(sq(gs.st.R))} = 1` : `τ̇² + R² = 1 · τ̇ ${approx(gs.Td, 4)}`,
      schwarz: gw.st ? `(1 + μ)⁶ = (2/(1 + τ̇))⁶ ${both(gw.st.vol, 6)}` : `(1 + μ)⁶ ${approx(gw.vol, 4)}`,
      memory: gm.st ? `κ<sub>time</sub> + κ<sub>space</sub> = ${fstr(gm.st.kTime)} + ${fstr(gm.st.kSpace)} = 1` : `κ<sub>time</sub> ${approx(gm.kT, 4)} · κ<sub>space</sub> ${approx(gm.kS, 4)}`
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roBundle', gb.st ? `h = ${fstr(gb.st.h)} · τ = ${fstr(gb.st.tau)} · J₁ = ${fstr(gb.st.j1)} · ${fstr(gb.st.tau)} + ${fstr(gb.st.kin)} + ${fstr(gb.st.mass)} = 1` : `h ${approx(gb.h, 4)} · τ ${approx(gb.tau, 4)} · J₁ ${approx(gb.j1, 3)} · ${fix(gb.tau, 3)} + ${fix(gb.kin, 3)} + ${fix(gb.mass, 3)} = 1`);
    put('roRotor', gr.st ? `h₀ = ${fstr(gr.st.h0)} · t = ${fracs(gr.st.ts)} · K<sub>Ω</sub> = ${fstr(gr.st.K)}` : `h₀ ${approx(gr.h0, 4)} · t ≈ (${gr.ts.map((t) => fix(t, 2)).join(', ')}) · K<sub>Ω</sub> ${approx(gr.K, 4)}`);
    put('roSpindle', gs.st ? `ν = ${fstr(gs.st.nu)} · R = ${fstr(gs.st.R)} · Ṽ = ${fstr(gs.st.V)} · τ̇ = ${fstr(gs.st.Td)} · ≈ ${fix(gs.st.ratio, 6)} · Vol₃² = ${fstr(gs.st.vol3)}` : `ν ${approx(gs.nu, 3)} · R ${approx(gs.R, 4)} · Ṽ ${approx(gs.R ** 3, 4)} · τ̇ ${approx(gs.Td, 4)} · ≈ ${fix(gs.ratio, 6)} · Vol₃² ${approx((gs.nu * gs.nu / (1 + gs.nu * gs.nu)) ** 3, 4)}`);
    const ln = gw.lune;
    put('roSchwarz', (gw.st ? `μ = ${fstr(gw.st.mu)} · τ̇ = ${fstr(gw.st.clock)} · ${fstr(gw.st.vol)}` : `μ ${approx(gw.mu, 3)} · τ̇ ${approx(gw.clock, 4)} · ${approx(gw.vol, 4)}`) + ` · ${ln.label} ${gw.sign > 0 ? '+' : '−'} · detGram3 = ${fstr(ln.gram)}`);
    const gate = gm.gate;
    put('roMemory', `${modeName(gm.mode)} · ` + (gm.st ? `${gm.st.label} · ${fstr(gm.st.kTime)} + ${fstr(gm.st.kSpace)} = 1 · ${gate ? '1/2 / 1/2' : `${fstr(gm.st.pPlus)} / ${fstr(gm.st.pMinus)}`}` : `θ ${approx(gm.th / DEG, 1)}° · ${fix(gm.kT, 3)} + ${fix(gm.kS, 3)} = 1 · ${gate ? '1/2 / 1/2' : `${fix(gm.kT, 3)} / ${fix(gm.kS, 3)}`}`));
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      bundle: ['τ', gb.st ? fstr(gb.st.tau) : fix(gb.tau, 3)],
      rotor: ['K<sub>Ω</sub>', gr.st ? fstr(gr.st.K) : fix(gr.K, 3)],
      spindle: ['τ̇', gs.st ? fstr(gs.st.Td) : fix(gs.Td, 3)],
      schwarz: ['(1 + μ)⁶', gw.st ? fstr(gw.st.vol) : fix(gw.vol, 2)],
      memory: ['κ<sub>time</sub>', gm.st ? fstr(gm.st.kTime) : fix(gm.kT, 3)]
    }[s];
    put('keyPill', `${pillKey[0]} <strong>${(m[s].st ? '' : '≈ ') + pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = marks({
      bundle: 'τ(h) = ∫₀¹ (1 − μ₀ + γ<sub>g</sub> z<sub>h</sub> − ½ ż<sub>h</sub>²) du = 43/50 − (8/3)(h − 3/20)²',
      rotor: 't<sub>k</sub> = (τ(h<sub>k</sub>) − τ(h₀))/ε₀ · ψ(t) = ((1 − t²)/(1 + t²), 2t/(1 + t²)) · K<sub>Ω</sub> = ‖Σψ‖²/9',
      spindle: 'R = 2ν/(1 + ν²) · τ̇ = (1 − ν²)/(1 + ν²) · τ̇² + Ṽ<sup>2/3</sup> = 1',
      schwarz: 'τ̇ = (1 − μ)/(1 + μ) · dV<sub>prop</sub>/dV = (1 + μ)⁶ · detGram3 = κ · spread',
      memory: 'P<sub>M</sub> + P<sub>M⊥</sub> = I · κ<sub>time</sub> = q²/(p² + q²) · Vol₃² = κ<sub>space</sub>³'
    }[s]);
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    hChips.set(gb.st ? String(gb.k) : null, true);
    h0Chips.set(gr.st ? String(gr.k) : null, true);
    nuChips.set(gs.st ? String(gs.k) : null, true);
    muChips.set(gw.st ? String(gw.k) : null, true);
    luneChips.set(String(state.lune), true);
    signChips.set(String(state.sign), true);
    modeChips.set(state.mode, true);
    cutChips.set(gm.st ? String(gm.k) : null, true);
  }
  let syncNotes = null;
  const paint = kit.painter(() => {
    readPalette();
    const m = calc();
    hud(m);
    if (syncNotes) syncNotes(m);
    TRV.hudFit();
    drawStage(m);
    readings(m);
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
    const at = { ...state.at, [scene]: v },
      m = compute({ ...state, at });
    switch (scene) {
      case 'bundle':
        return f > 0 ? `h ${approx(m.bundle.h, 3)}` : `h = ${fstr(H1[k])}`;
      case 'rotor':
        return f > 0 ? `h₀ ${approx(m.rotor.h0, 3)}` : `h₀ = ${fstr(H2[k])}`;
      case 'spindle':
        return f > 0 ? `ν ${approx(m.spindle.nu, 3)}` : `ν = ${fstr(N3[k].nu)}`;
      case 'schwarz':
        return f > 0 ? `μ ${approx(m.schwarz.mu, 3)}` : `μ = ${fstr(MU[k])}`;
      default:
        return f > 0 ? `θ ${approx(m.memory.th / DEG, 1)}°` : CUTS[k].label;
    }
  }
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.bundle.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: RAILS.bundle.max,
    t: STILL.bundle,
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
  const hChips = kit.chips($('hChips'), 'hs', (v) => steer('bundle', () => clock.set(stationIn('bundle', v))));
  const h0Chips = kit.chips($('h0Chips'), 'hz', (v) => steer('rotor', () => clock.set(stationIn('rotor', v))));
  const nuChips = kit.chips($('nuChips'), 'nu', (v) => steer('spindle', () => clock.set(stationIn('spindle', v))));
  const muChips = kit.chips($('muChips'), 'mu', (v) => steer('schwarz', () => clock.set(stationIn('schwarz', v))));
  const luneChips = kit.chips($('luneChips'), 'lune', (v) => steer('schwarz', () => (state.lune = clamp(Math.round(Number(v)) || 0, 0, LUNES.length - 1))));
  const signChips = kit.chips($('signChips'), 'sign', (v) => steer('schwarz', () => (state.sign = Number(v) < 0 ? -1 : 1)));
  const normMode = (mode) => {
    const s = String(mode).toLowerCase();
    if (MODES.includes(s)) return s;
    if (s === '6' || s === 'fractran' || s === 'gate' || s === 'gate6') return 'fractran-6';
    if (s === '4' || s === 'gate4') return 'fractran-4';
    return 'coherent';
  };
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => steer('memory', () => (state.mode = normMode(v))));
  const cutChips = kit.chips($('cutChips'), 'cut', (v) => steer('memory', () => clock.set(stationIn('memory', v))));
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
  function benchmarks() {
    /* the arc length of a unit chord with sagitta s by the midpoint rule, against the closed form */
    const arcQuad = (s) => {
      if (s <= 0) return 1;
      const rho = (0.25 + s * s) / (2 * s),
        n = 20000,
        h = 1 / n;
      let acc = 0;
      for (let i = 0; i < n; i++) {
        const x = -0.5 + (i + 0.5) * h;
        acc += h * Math.sqrt(1 + (x * x) / (rho * rho - x * x));
      }
      return acc;
    };
    const arcDev = Math.max(...N3.map((st) => abs(arcQuad(W_HALF * fval(st.R)) - st.ratio) / st.ratio));
    const posS4 = S4.filter((st) => st.inv);
    return {
      span: SPAN,
      taus: B1.map((b) => fstr(b.tau)),
      closed: B1.filter((b) => b.closed).length,
      schur: B1.filter((b) => b.schurOk).length,
      shares: B1.filter((b) => b.sharesOk).length,
      peak: fstr(SCHUR_PEAK),
      absorb: ABSORB.filter((x) => x.ok).length,
      fidelity: R2.map((r) => fstr(r.K)),
      unit: R2.reduce((s, r) => s + r.unitOk, 0),
      auto: R2.filter((r) => r.autoOk).length,
      heap: R2.reduce((s, r) => s + r.heap, 0),
      chain: R2.filter((r) => r.chainOk).length,
      tauJet: tuple(R2[STAT2].jet),
      kj0: tuple(kappaJetAt(ZERO)),
      kjClosed: [ZERO, ONE, HALF, Qf(-3, 7), whole(2)].filter((x) => jeq(kappaJetAt(x), kappaJetClosed(x))).length,
      xJet: tuple(R2[STAT2].xJet),
      cube: ETA_CUBE.every(isZero),
      jetOne: tuple(JET1),
      jetOneOk: jeq(JET1, [HALF, Qf(-1, 2), Qf(1, 4)]),
      circle: N3.filter((st) => st.circleOk).length,
      vTwo: N3.filter((st) => st.vOk).length,
      ratios: N3.map((st) => fix(st.ratio, 6)),
      arcDev,
      tdJet: tuple(TD_JET),
      rJet: tuple(R_JET),
      circleJet: tuple(CIRCLE_JET),
      swell: S4.filter((st) => st.volOk).length,
      inv: posS4.filter((st) => st.inv.ok).length,
      invTotal: posS4.length,
      throat: S4[4].inv && S4[4].inv.throat,
      redshift: S4.filter((st) => st.redshift).map((st) => fstr(st.redshift)),
      lune: LUNES.filter((x) => x.ok).length,
      nonneg: LUNES.filter((x) => x.nonneg).length,
      signOk: LUNES.filter((x) => x.signOk).length,
      grams: LUNES.map((x) => fstr(x.gram)),
      quarter: fstr(LUNES[STAT_LUNE].gram),
      ortho: fstr(GRAM_ORTHO),
      cuts: CUTS.filter((c) => c.sumOk).length,
      proj: CUTS.filter((c) => c.projOk && c.pvOk).length,
      pure: CUTS.filter((c) => c.pure).length,
      pinch: CUTS.filter((c) => c.pinchOk).length,
      born: CUTS.filter((c) => c.bornOk).length,
      gates: [GATES[6], GATES[4]].map((g) => ({ n: g.n, m: g.m, rule: g.rule, enabled: g.enabled, ok: gateOk(g), run: g.run })),
      coch: COCH
    };
  }
  const BENCH = benchmarks();
  const runText = (r) => r.join(' → ');
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    span: () => `Δu = ${fstr(BENCH.span.out)} (${BENCH.span.paths}/${BENCH.span.paths})`,
    loop: () => `= ${fstr(BENCH.span.loop)}`,
    tau: () => BENCH.taus.join(', '),
    schur: () => `${BENCH.schur}/5`,
    fidelity: () => BENCH.fidelity.join(', '),
    autocorr: () => `${BENCH.auto}/6`,
    taujet: () => BENCH.tauJet,
    circle: () => `${BENCH.circle}/5`,
    arc: () => BENCH.ratios.join(', '),
    nujet: () => `${BENCH.tdJet}, ${BENCH.rJet}`,
    swell: () => `${BENCH.swell}/5`,
    inversion: () => `${BENCH.inv}/${BENCH.invTotal}`,
    lune: () => BENCH.grams.join(', '),
    fractran: () => BENCH.gates.map((g) => runText(g.run)).join(L('；', '; ')),
    projection: () => `${BENCH.proj}/6`,
    pinch: () => `${BENCH.pinch}/6`
  };
  /** The text of the NUM box. */
  function numText(say) {
    const B = BENCH,
      list = (xs) => xs.join(say('、', ', ')),
      C = B.coch,
      g6 = B.gates[0],
      g4 = B.gates[1];
    return say(
      `打开页面时由脚本用整数与分数现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。卡 1：五条路径上 u 的边差之和都是 ${fstr(B.span.out)}，出去再沿原路回到 0 为 ${fstr(B.span.loop)}；τ(h) 在 h = −3/10、0、3/20、9/20、3/5 依次为 ${list(B.taus)}，单段辛普森积分与闭式相符 ${B.closed}/5，与配方 ${B.peak} − (8/3)(h − 3/20)² 相符 ${B.schur}/5，三份额之和为 1 成立 ${B.shares}/5；triad(pHalf, z, z) 与 triad(z, z, pHalf) 都是 ‖z‖²·pHalf、与 pHalf 射线等价 ${B.absorb}/5。卡 2：六站的 K<sub>Ω</sub> 依次为 ${list(B.fidelity)}；18 个旋子都在单位圆上 ${B.unit}/18，‖Σψ‖² 与 Σ<sub>j</sub>Σ<sub>k</sub>⟨ψ<sub>j</sub>, ψ<sub>k</sub>⟩ 相等 ${B.auto}/6；以 u = (1, 1, 1, 0)、v = (2, 0, 1, 1) 作堆平移，两两 κ 不变 ${B.heap}/54；h₀ = 1/4 的 τ 射流 ${B.tauJet}，kappaJetAt(0) = ${B.kj0}，kappaJetAt 与 kappa_jet 的闭式在五个 x 上相符 ${B.kjClosed}/5，复合射流的 first、second 与链式法则相符 ${B.chain}/6，驻定点上旋子第一分量的射流 ${B.xJet}，η³ ${B.cube ? '= 0' : '≠ 0'}，kappaJetAt(1) = ${B.jetOne}。卡 3：五个开口上 τ̇² + R² = 1 成立 ${B.circle}/5，Ṽ² = (R²)³ 成立 ${B.vTwo}/5，弧弦比 ${list(B.ratios)}，闭式与 20000 段中点求积的最大相对偏差 ${sci(B.arcDev)}（浮点）；ν = 1 处 τ̇ ≡ ${B.tdJet}、R ≡ ${B.rJet}，τ̇² + R² ≡ ${B.circleJet}（mod η³）。卡 4：(1 + μ)⁶ = (2/(1 + τ̇))⁶ 成立 ${B.swell}/5；取 M = 1，ψ(ι R)⁴ · ι′(R)² = ψ(R)⁴、A(ι R) = A(R)、ι(ι R) = R、A ≥ 2M 与 1 − 2M/A = τ̇² 在 μ > 0 的站上成立 ${B.inv}/${B.invTotal}，μ = 1 处 A ${B.throat ? '= 2M' : '≠ 2M'}；以 μ = 1/5 为参考的红移比在 μ = 1/3、1/2、1 依次为 ${list(B.redshift)}；五个月牙 detGram3 = κ · spread 成立 ${B.lune}/5、非负 ${B.nonneg}/5、Q 取反或 [p:q] 换成 [q:p] 不变 ${B.signOk}/5，依次为 ${list(B.grams)}，[1:1] 与 detGram3(1, pHalf, qHalf) 都是 ${B.ortho}。卡 5：六个切口 κ<sub>time</sub> + κ<sub>space</sub> = 1 成立 ${B.cuts}/6，2 × 2 有理投影的恒等式与 ‖P<sub>M</sub>v‖² = κ<sub>time</sub> 成立 ${B.proj}/6，相干态 ρ² = ρ 成立 ${B.pure}/6，P₊、P₋ 等于 κ<sub>time</sub>、κ<sub>space</sub> 成立 ${B.born}/6，捏合两次等于一次 ${B.pinch}/6；FRACTRAN [5/6, 3/2, 7/11]：N = 6 有 ${g6.enabled} 条规则可用、Step 只给出 ${g6.m}（${g6.rule}），N = 4 给出 ${g4.m}（${g4.rule}），一步结果唯一 ${[g6, g4].filter((g) => g.ok).length}/2，运行 ${runText(g6.run)} 与 ${runText(g4.run)} 后停机。四点上 d₁(d₀f) 在 ${C.triples} 个三元组上非零 ${C.d1d0} 处，d₂(d₁e) 在 ${C.quads} 个四元组上非零 ${C.d2d1} 处；以 base = 0 的锥 e(x, y) = F(0, x, y) 还原 F = d₁e₀ 时不符 ${C.coneBad} 处，改动一面后 d₂ 非零 ${C.broken} 处。数值演示，不是证明。`,
      `Computed in integers and fractions by the script when the page opens, single instances of the theorems and literature results above; it does not check their hypotheses. Card 1: along all five paths the edge differences of u add up to ${fstr(B.span.out)}, and out and back to 0 along the same path to ${fstr(B.span.loop)}; τ(h) at h = −3/10, 0, 3/20, 9/20 and 3/5 is ${list(B.taus)}, the one-panel Simpson integral agrees with the closed form at ${B.closed}/5 stations and with the completed square ${B.peak} − (8/3)(h − 3/20)² at ${B.schur}/5, and the three shares add up to 1 at ${B.shares}/5; triad(pHalf, z, z) and triad(z, z, pHalf) are both ‖z‖²·pHalf and ray equivalent to pHalf at ${B.absorb}/5. Card 2: K<sub>Ω</sub> at the six stations is ${list(B.fidelity)}; all 18 rotors lie on the unit circle (${B.unit}/18), ‖Σψ‖² equals Σ<sub>j</sub>Σ<sub>k</sub>⟨ψ<sub>j</sub>, ψ<sub>k</sub>⟩ at ${B.auto}/6; translated by the heap with u = (1, 1, 1, 0) and v = (2, 0, 1, 1), the pairwise κ stay at ${B.heap}/54; the jet of τ at h₀ = 1/4 is ${B.tauJet}, kappaJetAt(0) = ${B.kj0}, kappaJetAt agrees with the closed form of kappa_jet at ${B.kjClosed}/5 values of x, first and second of the composed jet agree with the chain rule at ${B.chain}/6, the jet of the first rotor component at the stationary point is ${B.xJet}, η³ ${B.cube ? '= 0' : '≠ 0'} and kappaJetAt(1) = ${B.jetOne}. Card 3: τ̇² + R² = 1 at ${B.circle}/5 apertures, Ṽ² = (R²)³ at ${B.vTwo}/5, the arc-to-chord ratios are ${list(B.ratios)} and the closed form differs from a 20000-panel midpoint rule by at most ${sci(B.arcDev)} relatively (floating point); at ν = 1, τ̇ ≡ ${B.tdJet}, R ≡ ${B.rJet} and τ̇² + R² ≡ ${B.circleJet} (mod η³). Card 4: (1 + μ)⁶ = (2/(1 + τ̇))⁶ at ${B.swell}/5 stations; with M = 1, ψ(ι R)⁴ · ι′(R)² = ψ(R)⁴, A(ι R) = A(R), ι(ι R) = R, A ≥ 2M and 1 − 2M/A = τ̇² hold at ${B.inv}/${B.invTotal} stations with μ > 0, and at μ = 1, A ${B.throat ? '= 2M' : '≠ 2M'}; against the reference μ = 1/5 the redshift ratio at μ = 1/3, 1/2 and 1 is ${list(B.redshift)}; the five lunes have detGram3 = κ · spread at ${B.lune}/5, nonnegative at ${B.nonneg}/5 and unchanged when Q is negated or [p:q] becomes [q:p] at ${B.signOk}/5, namely ${list(B.grams)}, and [1:1] as well as detGram3(1, pHalf, qHalf) give ${B.ortho}. Card 5: κ<sub>time</sub> + κ<sub>space</sub> = 1 at ${B.cuts}/6 cuts, the identities of the 2 × 2 rational projections and ‖P<sub>M</sub>v‖² = κ<sub>time</sub> at ${B.proj}/6, the coherent state has ρ² = ρ at ${B.pure}/6, P₊ and P₋ equal κ<sub>time</sub> and κ<sub>space</sub> at ${B.born}/6, and pinching twice equals pinching once at ${B.pinch}/6; FRACTRAN [5/6, 3/2, 7/11]: at N = 6, ${g6.enabled} rules apply and Step gives only ${g6.m} (${g6.rule}), at N = 4 it gives ${g4.m} (${g4.rule}), one outcome per step at ${[g6, g4].filter((g) => g.ok).length}/2, and the runs ${runText(g6.run)} and ${runText(g4.run)} halt. On four points d₁(d₀f) is nonzero on ${C.d1d0} of ${C.triples} triples and d₂(d₁e) on ${C.d2d1} of ${C.quads} quadruples; the cone e(x, y) = F(0, x, y) from base 0 rebuilds F = d₁e₀ with ${C.coneBad} failures, and after one face is changed d₂ is nonzero on ${C.broken} quadruples. A numerical illustration, not a proof.`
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
  const exact = (q) => (q ? fstr(q) : null);
  const snapshot = () => {
    const m = calc(),
      b = m.bundle,
      r = m.rotor,
      n = m.spindle,
      w = m.schwarz,
      c = m.memory;
    return plain({
      preset: cards.current || null,
      scene: state.scene,
      at: state.at,
      lens: state.lens ? 'relativity' : 'omega',
      lang: TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh',
      camera: { ...sc.cam, view: state.cam },
      palette: { ...P },
      regime: regimeOf(m),
      bundle: { k: b.k, moving: b.f > 0, h: b.h, tau: b.tau, j1: b.j1, exact: b.st ? { h: exact(b.st.h), tau: exact(b.st.tau), j1: exact(b.st.j1), kin: exact(b.st.kin), mass: exact(b.st.mass) } : null },
      rotor: { k: r.k, moving: r.f > 0, h0: r.h0, ts: r.ts, K: r.K, exact: r.st ? { h0: exact(r.st.h0), ts: r.st.ts.map(fstr), K: exact(r.st.K), jet: r.st.jet.map(fstr), psis: r.st.psis.map((p) => p.map(fstr)) } : null },
      spindle: { k: n.k, moving: n.f > 0, nu: n.nu, R: n.R, Td: n.Td, ratio: n.ratio, exact: n.st ? { nu: exact(n.st.nu), R: exact(n.st.R), V: exact(n.st.V), Td: exact(n.st.Td), vol3: exact(n.st.vol3), kTime: exact(n.st.kTime) } : null },
      schwarz: { k: w.k, moving: w.f > 0, mu: w.mu, clock: w.clock, vol: w.vol, exact: w.st ? { mu: exact(w.st.mu), clock: exact(w.st.clock), stretch: exact(w.st.stretch), vol: exact(w.st.vol), partner: w.st.inv ? exact(w.st.inv.partner) : null } : null, lune: { k: state.lune, label: w.lune.label, sign: state.sign, gram: fstr(w.lune.gram), wedge: (state.sign < 0 ? '−' : '') + fstr(w.lune.wedge) } },
      memory: { k: c.k, moving: c.f > 0, theta: c.th, kTime: c.kT, kSpace: c.kS, mode: state.mode, gate: c.gate ? { n: c.gate.n, m: c.gate.m, rule: c.gate.rule, path: c.gate.path } : null, exact: c.st ? { label: c.st.label, kTime: exact(c.st.kTime), kSpace: exact(c.st.kSpace), pPlus: c.gate ? '1/2' : exact(c.st.pPlus), pMinus: c.gate ? '1/2' : exact(c.st.pMinus), vol3: exact(c.st.vol3) } : null },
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
      n = noteOf(compute({ ...state, at: { ...state.at, [state.scene]: v } }));
    return { scene: state.scene, t: v, long: { zh: n.long[0], en: n.long[1] }, fig: { zh: n.fig[0], en: n.fig[1] } };
  };
  const after = (fn) => (...args) => {
    fn(...args);
    paint.now();
    return snapshot();
  };
  window.__pathVolumeLab = Object.freeze({
    state: snapshot,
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
    setMu: after((k) => steer('schwarz', () => clock.set(stationIn('schwarz', k)))),
    setLune: after((k) => steer('schwarz', () => (state.lune = clamp(Math.round(Number(k)) || 0, 0, LUNES.length - 1)))),
    setLuneSign: after((sign) => steer('schwarz', () => (state.sign = Number(sign) < 0 || sign === '-' || sign === '−' ? -1 : 1))),
    setChoiceMode: after((mode) => steer('memory', () => (state.mode = normMode(mode)))),
    setCut: after((k) => steer('memory', () => clock.set(stationIn('memory', k)))),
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
    cards.pick('global-span-regional-clock-path-bundle');
    clock.pause();
    clock.set(STILL.bundle);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
