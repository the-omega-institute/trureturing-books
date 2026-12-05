/* OMEGA//ARC-RH · 极小圆弧体与黎曼临界线赤道自对偶谱、m 步 θ 提升拉锯与离轴破缺 · the minimal arc body, the Riemann
   critical-line equatorial law, the m-step θ-lift seesaw and off-line breaking (Chapter 31, §31.9)
   World (kit.solid): z up. One spindle ℬ_Ω and five pictures:
     waist    ℬ_Ω inside a far bowl, its conjugate arcs Γ₊, Γ₋ on the two silhouettes, the cyan critical waist ring
              u = 1/2 and the standing waves of the first six zeros ρₙ = 1/2 + iγₙ riding the body round the waist;
     ramp     the body w_λ = (1 − λ)·min(u, 1 − u) + λ·w₊ between the light-cone diamond (λ = 0) and ℬ_Ω (λ = 1), its
              magenta crease ring and cyan smooth ring, and a plate with the kernels 1[t ≥ 1] and (t − 1)₊;
     gram     a triple of integer quaternions drawn in the three-space it spans: the unit vectors, their opaque
              parallelotope, the ink Hadamard cube, the cyan integer floor and the great 2-sphere of S³ through them;
     seesaw   an m-step chain on ℬ_Ω with magenta end flares X/m, violet rungs m, a cyan gap to the body that closes at
              m = √X, and an ink beam that levels there;
     tear     the counterfactual zeros 1/2 ± δ + iγ₁: the two halves of the spindle grow and shrink, the arcs part at
              the far end, a ghost δ = 0 spindle stays in cyan, and a Cayley dial shows u₊ outside and u₋ inside.
   In the (u, w) plane of the spindle, u ∈ [0, 1] runs up the axis (z = 2u − 1) and the radius is 2w. Fractions are pairs
   of big integers [p, q], q > 0; a number is printed after “=” only when the printed digits are the value and after “≈”
   when they round it. The drawing uses floating-point roots and trigonometry; the readings use integers and fractions.
   Read-only probe: window.ARC_RH_DEBUG. */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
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
  const C0 = [0, 0, 0];
  const SUBS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  const subN = (n) => String(n).split('').map((c) => SUBS[Number(c)]).join('');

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
    ONE = whole(1);
  const sq = (a) => times(a, a);
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const equal = (a, b) => cmp(a, b) === 0;
  const isZero = (a) => a[0] === 0n;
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
  const approx = (x, d = 2) => `≈ ${fix(x, d)}`;
  /** “= digits” when the digits are the value of x, else “≈ digits”. */
  const rel = (x, d = 4) => {
    const k = Math.round(x * 10 ** d);
    return abs(x * 10 ** d - k) < 0.000001 ? `= ${fix(k / 10 ** d, Number.isInteger(x) ? 0 : d)}` : `≈ ${fix(x, d)}`;
  };
  const SUPS = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /** A small positive number in scientific notation with a true superscript exponent; 0 stays 0. */
  const sci = (x) => {
    if (!(x > 0)) return '0';
    const [mant, e] = x.toExponential(1).split('e');
    return `${mant} × 10${[...e.replace('+', '')].map((c) => SUPS[c]).join('')}`;
  };
  const tuple = (t) => `⟨${t.map(fstr).join(', ')}⟩`;
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;

  /* ---------- complex numbers and ζ by Euler–Maclaurin summation ---------- */
  const cx = (re, im = 0) => ({ re, im });
  const cadd = (a, b) => cx(a.re + b.re, a.im + b.im),
    csub = (a, b) => cx(a.re - b.re, a.im - b.im),
    cmul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re),
    cdiv = (a, b) => {
      const d = b.re * b.re + b.im * b.im;
      return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
    },
    cexp = (a) => {
      const e = Math.exp(a.re);
      return cx(e * cs(a.im), e * sn(a.im));
    },
    cabs = (a) => hypot(a.re, a.im);
  /** n^(−s) for a natural n. */
  const nPow = (n, s) => cexp(cx(-s.re * Math.log(n), -s.im * Math.log(n)));
  /** B₂, B₄, …, B₂₀. */
  const BERN = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66, -691 / 2730, 7 / 6, -3617 / 510, 43867 / 798, -174611 / 330];
  /** ζ(s) = Σ_{n<N} n^(−s) + N^(1−s)/(s − 1) + N^(−s)/2 + Σ_k B₂ₖ/(2k)! · s(s + 1)…(s + 2k − 2) · N^(−s−2k+1). */
  function zeta(s, N = 30) {
    let z = cx(0);
    for (let n = 1; n < N; n++) z = cadd(z, nPow(n, s));
    const Ns = nPow(N, s);
    z = cadd(z, cdiv(cmul(cx(N), Ns), csub(s, cx(1))));
    z = cadd(z, cmul(cx(0.5), Ns));
    let poch = s,
      fact = 2,
      term = cdiv(Ns, cx(N));
    for (let k = 1; k <= BERN.length; k++) {
      if (k > 1) {
        poch = cmul(poch, cmul(cadd(s, cx(2 * k - 3)), cadd(s, cx(2 * k - 2))));
        fact *= (2 * k - 1) * (2 * k);
      }
      z = cadd(z, cmul(cx(BERN[k - 1] / fact), cmul(poch, term)));
      term = cdiv(term, cx(N * N));
    }
    return z;
  }
  /** The Cayley ratio (s − 1)/s of the Lean module. */
  const cayley = (s) => cdiv(csub(s, cx(1)), s);
  /** ‖(σ + iγ − 1)/(σ + iγ)‖. */
  const cayNorm = (sig, g) => Math.sqrt(((sig - 1) ** 2 + g * g) / (sig * sig + g * g));

  /* ---------- the first six zeros (ordinates from the zero tables of Odlyzko; checked below) ---------- */
  const GAMMA = [14.134725141734693, 21.022039638771555, 25.010857580145688, 30.424876125859513, 32.935061587739189, 37.586178158825671];
  const ZEROS = GAMMA.map((g, k) => {
    const rho = cx(0.5, g),
      u = cayley(rho);
    return { n: k + 1, g, rho, size: cabs(rho), u, norm: cabs(u), angle: Math.atan2(u.im, u.re), zeta: cabs(zeta(rho)), weight: 1 / (0.25 + g * g) };
  });
  /** The amplitude of the wave of zero k round the waist, in units of u: proportional to 1/|ρ|. */
  const AMP = (k) => (0.11 * ZEROS[0].size) / ZEROS[k].size;

  /* ---------- prime powers, ψ, the ramp sum U and the integrated explicit formula ---------- */
  const EULER = 0.5772156649015329;
  const P_MAX = 1000;
  const PP = (() => {
    const isP = new Uint8Array(P_MAX + 1).fill(1);
    isP[0] = isP[1] = 0;
    for (let i = 2; i * i <= P_MAX; i++) if (isP[i]) for (let j = i * i; j <= P_MAX; j += i) isP[j] = 0;
    const out = [];
    for (let p = 2; p <= P_MAX; p++) if (isP[p]) for (let q = p; q <= P_MAX; q *= p) out.push({ n: q, p, log: Math.log(p) });
    return out.sort((a, b) => a.n - b.n);
  })();
  const PSI_AT = [],
    S_AT = [];
  PP.reduce((acc, e) => {
    acc[0] += e.log;
    acc[1] += e.log / e.n;
    PSI_AT.push(acc[0]);
    S_AT.push(acc[1]);
    return acc;
  }, [0, 0]);
  /** The last index i with PP[i].n ≤ x, or −1. */
  function lastAt(x) {
    let lo = 0,
      hi = PP.length - 1,
      best = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (PP[mid].n <= x) {
        best = mid;
        lo = mid + 1;
      } else hi = mid - 1;
    }
    return best;
  }
  const psi = (x) => {
    const i = lastAt(x);
    return i < 0 ? 0 : PSI_AT[i];
  };
  /** U(x) = x·Σ_{n≤x} Λ(n)/n − ψ(x) − x log x + (1 + γ)x = Σ_{n≤x} Λ(n)(x/n − 1) − x log x + (1 + γ)x. */
  const Uof = (x) => {
    const i = lastAt(x);
    return (i < 0 ? 0 : x * S_AT[i] - PSI_AT[i]) - x * Math.log(x) + (1 + EULER) * x;
  };
  const trivialT = (y) => {
    let s = 0;
    for (let j = 1; j < 40; j++) s += Math.exp(-2 * j * y) / (2 * j * (2 * j + 1));
    return s;
  };
  /** The staircase (λ = 0) and the ramp (λ = 1) residuals, and the line between them. */
  const residual = (x, lam) => (1 - lam) * (psi(x) - x) + lam * Uof(x);
  const X_PLOT = 160;
  /** x samples of the strip: an even grid and, at every prime power, a point just before it, so the jump is drawn. */
  const XS_PLOT = (() => {
    const xs = sample(520, (t) => 2 + t * (X_PLOT - 2));
    for (const e of PP) if (e.n > 2 && e.n <= X_PLOT) xs.push(e.n - 0.000001, e.n);
    return xs.sort((a, b) => a - b);
  })();
  /** Σ over all ρ of 1/(ρ(1 − ρ)) = 2 + γ − log 4π (literature), and the part of the first six zeros. */
  const ZERO_MASS = 2 + EULER - Math.log(4 * PI),
    MASS6 = ZEROS.reduce((s, z) => s + 2 * z.weight, 0);
  /** With the six zeros on the line, 2Re(x^ρ/(ρ(1 − ρ))) = 2√x cos(γ log x)/(1/4 + γ²). */
  const H6 = (x) => ZEROS.reduce((s, z) => s + 2 * Math.sqrt(x) * cs(z.g * Math.log(x)) * z.weight, 0);
  const EXPLICIT = (() => {
    let worst = 0,
      count = 0;
    for (let x = 2; x <= 1000; x += 0.37) {
      const rest = abs(Uof(x) - Math.log(2 * PI) + trivialT(Math.log(x)) - H6(x)),
        bound = (ZERO_MASS - MASS6) * Math.sqrt(x);
      worst = Math.max(worst, rest / bound);
      count++;
    }
    return { worst, count };
  })();

  /* ---------- the profiles ---------- */
  const W_HALF = (Math.SQRT2 - 1) / 2;
  const wPlus = (u) => Math.sqrt(Math.max(0, 0.5 - (u - 0.5) ** 2)) - 0.5;
  const wDia = (u) => Math.min(u, 1 - u);
  /** λ = 0 is the diamond, λ = 1 the spindle. */
  const wLam = (u, lam) => (1 - lam) * wDia(u) + lam * wPlus(u);
  const R_WAIST = 2 * W_HALF;
  const zOf = (u) => 2 * u - 1;
  const LAMBDAS = [0, 1, 2, 3, 4].map((k) => frac(BigInt(k), 4n));
  const jumpOf = (lamQ) => times(whole(-2), minus(ONE, lamQ));

  /* ---------- integer quaternions, Gram volumes and the integer floor ---------- */
  const qmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const qconj = ([w, x, y, z]) => [w, -x, -y, -z];
  const qdot = (a, b) => a.reduce((s, x, i) => s + BigInt(x) * BigInt(b[i]), 0n);
  const qn2 = (a) => qdot(a, a);
  const triad = (a, b, c) => qmul(qmul(a, qconj(b)), c);
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(whole(2), barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  const Q_ONE = [1, 0, 0, 0],
    P_HALF = [1, 1, 0, 0],
    Q_HALF = [1, 0, 1, 0];
  const DOUBLED = triad(P_HALF, Q_ONE, P_HALF);
  /** The integer Gram determinant det[⟨vᵢ, vⱼ⟩]. */
  const gramInt = (a, b, c) => {
    const g = [a, b, c].map((x) => [a, b, c].map((y) => qdot(x, y)));
    return g[0][0] * (g[1][1] * g[2][2] - g[1][2] * g[2][1]) - g[0][1] * (g[1][0] * g[2][2] - g[1][2] * g[2][0]) + g[0][2] * (g[1][0] * g[2][1] - g[1][1] * g[2][0]);
  };
  const GRAM = [
    { key: 'ortho', a: [1, 0, 0, 0], b: [0, 1, 0, 0], c: [0, 0, 1, 0], names: ['1', 'i', 'j'], chip: ['(1, i, j)', '(1, i, j)'], short: ['正交', 'ortho'], what: ['标准正交三元组', 'orthonormal triple'] },
    { key: 'lps', a: [1, 2, 0, 0], b: [1, 0, 2, 0], c: [1, 0, 0, 2], names: ['1 + 2i', '1 + 2j', '1 + 2k'], chip: ['LPS · p = 5', 'LPS · p = 5'], short: ['LPS', 'LPS'], what: ['范数 5 的三个生成元', 'three generators of norm 5'] },
    { key: 'hurwitz', a: [2, 0, 0, 0], b: [1, 1, 1, 1], c: [0, 2, 0, 0], names: ['2', '1 + i + j + k', '2i'], chip: ['赫维茨', 'Hurwitz'], short: ['赫维茨', 'Hurwitz'], what: ['赫维茨单位（加倍坐标）', 'Hurwitz units in doubled coordinates'] },
    { key: 'triad', a: Q_ONE, b: P_HALF, c: Q_HALF, names: ['1', 'pHalf', 'qHalf'], chip: ['(1, pHalf, qHalf)', '(1, pHalf, qHalf)'], short: ['pHalf', 'pHalf'], what: ['三元组', 'triple'] },
    { key: 'collinear', a: Q_ONE, b: P_HALF, c: DOUBLED, names: ['1', 'pHalf', 'pHalf²'], chip: ['共线倍增', 'collinear doubling'], short: ['共线', 'collinear'], what: ['共线倍增', 'collinear doubling'] }
  ].map((g, k) => {
    const Na = qn2(g.a),
      Nb = qn2(g.b),
      Nc = qn2(g.c),
      det = gramInt(g.a, g.b, g.c),
      value = frac(det, Na * Nb * Nc),
      formula = detGram3(g.a, g.b, g.c),
      floor = frac(1n, Na * Nb * Nc);
    return { ...g, k, Na, Nb, Nc, det, value, formula, floor, agrees: equal(value, formula), onFloor: det === 1n, hadamard: cmp(value, ONE) <= 0, above: det === 0n || cmp(value, floor) >= 0 };
  });
  const GRAM_LAST = GRAM.length - 1;
  /** A 4-vector as a unit double vector. */
  const unit4 = (v) => {
    const n = Math.sqrt(v.reduce((s, x) => s + x * x, 0));
    return v.map((x) => x / n);
  };
  /** Spherical interpolation of unit vectors of ℝ⁴. */
  function slerp4(a, b, t) {
    const c = clamp(a.reduce((s, x, i) => s + x * b[i], 0), -1, 1),
      th = Math.acos(c);
    if (th < 0.000001) return a.map((x, i) => lerp(x, b[i], t));
    const s0 = sn((1 - t) * th) / sn(th),
      s1 = sn(t * th) / sn(th);
    return a.map((x, i) => s0 * x + s1 * b[i]);
  }
  /** The three unit vectors in the orthonormal frame of the three-space they span: â on x, b̂ in the xy plane, ĉ above. */
  function frameOf(a, b, c) {
    const d4 = (x, y) => x.reduce((s, v, i) => s + v * y[i], 0),
      ax = (x, y, k) => x.map((v, i) => v - k * y[i]),
      n4 = (x) => Math.sqrt(d4(x, x));
    const e1 = a,
      b1 = ax(b, e1, d4(b, e1)),
      nb = n4(b1),
      e2 = nb > TINY ? b1.map((v) => v / nb) : [0, 0, 0, 0];
    const c1 = ax(ax(c, e1, d4(c, e1)), e2, d4(c, e2)),
      h = n4(c1);
    return { A: [1, 0, 0], B: [d4(b, e1), nb, 0], C: [d4(c, e1), d4(c, e2), h] };
  }
  const gramFloat = (A, B, C) => {
    const v = dot(A, cross(B, C));
    return v * v;
  };

  /* ---------- the product formula: |q| · ∏ₚ |q|ₚ = 1 for rational q ≠ 0 ---------- */
  function factor(n) {
    const out = new Map();
    let m = n < 0n ? -n : n;
    for (let p = 2n; p * p <= m; p++)
      while (m % p === 0n) {
        out.set(p, (out.get(p) || 0) + 1);
        m /= p;
      }
    if (m > 1n) out.set(m, (out.get(m) || 0) + 1);
    return out;
  }
  function adelic(q) {
    const [num, den] = q,
      fn = factor(num),
      fd = factor(den),
      primes = [...new Set([...fn.keys(), ...fd.keys()])].sort((x, y) => (x < y ? -1 : 1));
    const real = frac(num < 0n ? -num : num, den);
    const parts = primes.map((p) => {
      const v = (fn.get(p) || 0) - (fd.get(p) || 0),
        pv = p ** BigInt(abs(v));
      return { p, v, value: v >= 0 ? frac(1n, pv) : frac(pv, 1n) };
    });
    const product = parts.reduce((s, e) => times(s, e.value), real);
    return { q, real, parts, product, ok: equal(product, ONE) };
  }
  const WITNESS = [6, 15, 30, 42, 210].map((N) => ({ N, ...adelic(whole(N)) }));
  GRAM.forEach((g) => (g.adelic = isZero(g.value) ? null : adelic(g.value)));

  /* ---------- second-order jets (ℚ[η]/(η³)) ---------- */
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  /** kappaJetAt(x₀): the inverse of 1 + (x₀ + η)² = ⟨1 + x₀², 2x₀, 1⟩. */
  const kappaJetAt = (x0) => jinv([plus(ONE, times(x0, x0)), times(whole(2), x0), ONE]);
  const JET1 = kappaJetAt(ONE),
    JET2 = kappaJetAt(whole(2));
  const ETA = [ZERO, ONE, ZERO];
  const ETA_CUBE = jmul(jmul(ETA, ETA), ETA);

  /* ---------- cochains of OmegaSimplicialExactness on V = {0, 1, 2, 3} with values in ℤ ---------- */
  const COCH = (() => {
    const V = 4,
      f = (x) => BigInt(x * x - 2 * x + 3),
      e0 = (x, y) => BigInt(3 * x - 2 * y + x * y + 1),
      d0 = (g) => (x, y) => g(y) - g(x),
      d1 = (e) => (x, y, z) => e(y, z) + e(x, y) - e(x, z),
      d2 = (F) => (x, y, z, w) => F(y, z, w) + F(x, y, w) - (F(x, z, w) + F(x, y, z));
    const F = d1(e0),
      cone = (x, y) => F(0, x, y),
      dCone = d1(cone),
      G = (x, y, z) => (x === 0 && y === 1 && z === 2 ? F(x, y, z) + 1n : F(x, y, z)),
      dF = d2(F),
      dG = d2(G);
    let d2d1 = 0,
      coneBad = 0,
      broken = 0;
    for (let x = 0; x < V; x++)
      for (let y = 0; y < V; y++)
        for (let z = 0; z < V; z++) {
          if (dCone(x, y, z) !== F(x, y, z)) coneBad++;
          for (let w = 0; w < V; w++) {
            if (dF(x, y, z, w) !== 0n) d2d1++;
            if (dG(x, y, z, w) !== 0n) broken++;
          }
        }
    const walk = (path) => path.slice(1).reduce((s, v, i) => s + d0(f)(path[i], v), 0n);
    return { d2d1, coneBad, broken, triples: V ** 3, quads: V ** 4, loop: walk([0, 1, 2, 3, 0]) };
  })();
  /** u along Γ₊ (0 → 1/2 → 1) and back along Γ₋ (1 → 1/2 → 0): the edge differences of a closed chain. */
  const LOOP = (() => {
    const half = frac(1n, 2n),
      f = [ZERO, half, ONE, half, ZERO],
      d = (i) => minus(f[i + 1], f[i]);
    return { open: plus(d(0), d(1)), closed: [0, 1, 2, 3].reduce((s, i) => plus(s, d(i)), ZERO) };
  })();

  /* ---------- the seesaw: X/m at the two ends, m in the middle ---------- */
  const X_LIST = [16, 36, 64, 100];
  const M_MAX_EXP = 6;
  const rootOf = (X) => Math.round(Math.sqrt(X));
  function seesawExact(X, m) {
    const end = frac(BigInt(X), BigInt(m)),
      mid = whole(m),
      total = plus(end, mid),
      floor = whole(2 * rootOf(X));
    return { X, m, end, mid, total, floor, excess: minus(total, floor), amgm: equal(minus(sq(total), whole(4 * X)), sq(minus(end, mid))) };
  }
  const SEESAW = X_LIST.map((X) => {
    const rows = range(M_MAX_EXP + 1).map((k) => seesawExact(X, 2 ** k)),
      best = rows.reduce((b, r) => (cmp(r.total, b.total) < 0 ? r : b), rows[0]),
      balance = seesawExact(X, rootOf(X));
    return { X, rows, best, balance };
  });

  /* ---------- the tear: the counterfactual zeros 1/2 ± δ + iγ₁ at X = 64 ---------- */
  const TEAR_X = 64;
  const DELTA_STEPS = 4;
  /** 64^(1/2 ± k/12) = 2^((6 ± k)/2): its text and value; e2 is twice the exponent of 2. */
  const pow2Half = (e2) => {
    const value = 2 ** (e2 / 2);
    return { e2, value, text: e2 % 2 === 0 ? String(2 ** (e2 / 2)) : `${2 ** ((e2 - 1) / 2)}√2`, rational: e2 % 2 === 0 };
  };
  /** The modulus of the Cayley image of 1/2 − δ + iγ (outside) and of 1/2 + δ + iγ (inside), and its angle. */
  function cayleyPair(delta, g) {
    const aOut = 0.5 * Math.log1p((2 * delta) / ((0.5 - delta) ** 2 + g * g)),
      u = cayley(cx(0.5 - delta, g));
    return { a: aOut, rOut: Math.exp(aOut), rIn: Math.exp(-aOut), theta: Math.atan2(u.im, u.re) };
  }
  /** The smallest eigenvalue of the (N + 1) × (N + 1) Toeplitz matrix [p(j − k)] of the quartet u, 1/ū, ū, 1/u, where
      p(k) = 4 cosh(ka) cos(kθ). With centred indices the form 4(AAᵀ + BBᵀ − CCᵀ − DDᵀ) splits by parity into the even
      pair (A, D) and the odd pair (B, C), and the negative eigenvalue of vvᵀ − wwᵀ is −2·G/((vv − ww) + √((vv − ww)² + 4G))
      with the Lagrange sum G = Σ_{i<k}(vᵢwₖ − vₖwᵢ)² = vv·ww − (vw)². */
  const TOEPLITZ_N = 95;
  function toeplitzMin(delta, g = GAMMA[0], N = TOEPLITZ_N) {
    const { a, theta } = cayleyPair(delta, g);
    if (delta === 0) return 0;
    const js = range(N + 1).map((j) => j - N / 2);
    const A = js.map((j) => Math.cosh(a * j) * cs(theta * j)),
      B = js.map((j) => Math.cosh(a * j) * sn(theta * j)),
      C = js.map((j) => Math.sinh(a * j) * cs(theta * j)),
      D = js.map((j) => Math.sinh(a * j) * sn(theta * j));
    const least = (v, w) => {
      const vv = dot(v, v),
        ww = dot(w, w);
      let G = 0;
      for (let i = 0; i < v.length; i++) for (let k = i + 1; k < v.length; k++) G += (v[i] * w[k] - v[k] * w[i]) ** 2;
      return (4 * (-2 * G)) / (vv - ww + Math.sqrt((vv - ww) ** 2 + 4 * G));
    };
    return Math.min(0, least(A, D), least(B, C));
  }
  const TEAR = range(DELTA_STEPS + 1).map((k) => {
    const delta = frac(BigInt(k), 12n),
      up = pow2Half(6 + k),
      dn = pow2Half(6 - k),
      t = frac(2n ** BigInt(k) - 1n, 2n ** BigInt(k) + 1n),
      lp = plus(ONE, times(t, frac(1n, 2n))),
      lm = minus(ONE, times(t, frac(1n, 2n)));
    const gapText = up.rational ? String(up.value - dn.value) : `${2 ** ((5 + k) / 2) - 2 ** ((5 - k) / 2)}√2`;
    const pair = cayleyPair(k / 12, GAMMA[0]);
    return { k, delta, up, dn, gap: up.value - dn.value, gapText, gapRational: up.rational, t, lp, lm, ...pair, lamMin: toeplitzMin(k / 12) };
  });
  /** λ_min over δ ∈ [0, 1/3] for the strip, computed once. */
  const TOEPLITZ_CURVE = sample(48, (t) => [t / 3, toeplitzMin(t / 3)]);

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['waist', 'ramp', 'gram', 'seesaw', 'tear'];
  const RAILS = {
    waist: { max: 5, rate: 1.2 },
    ramp: { max: 4, rate: 1 },
    gram: { max: GRAM_LAST, rate: 1 },
    seesaw: { max: M_MAX_EXP, rate: 1.5 },
    tear: { max: DELTA_STEPS, rate: 1 }
  };
  const STILL = { waist: 5, ramp: 4, gram: 3, seesaw: 3, tear: 2 };
  const state = { scene: 'waist', at: { ...STILL }, X: 64, lens: 0, cam: 'panorama', from: null, blend: 1 };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  /** Everything the page shows of the present state. */
  function compute(s) {
    const wv = split(s.at.waist, 5),
      rv = split(s.at.ramp, 4),
      gv = split(s.at.gram, GRAM_LAST),
      mv = split(s.at.seesaw, M_MAX_EXP),
      tv = split(s.at.tear, DELTA_STEPS);
    // card 3: the unit vectors of two stations, interpolated on S³, and their frame
    const g0 = GRAM[gv.k],
      g1 = GRAM[Math.min(gv.k + 1, GRAM_LAST)],
      va = slerp4(unit4(g0.a), unit4(g1.a), gv.f),
      vb = slerp4(unit4(g0.b), unit4(g1.b), gv.f),
      vc = slerp4(unit4(g0.c), unit4(g1.c), gv.f),
      fr = frameOf(va, vb, vc),
      floorF = lerp(fval(g0.floor), fval(g1.floor), gv.f),
      baseArea = abs(fr.B[1]);
    // card 4: m = 2^v; exact at a power of two and at the balance m = √X
    const X = s.X,
      mF = 2 ** s.at.seesaw,
      root = rootOf(X),
      balanced = abs(mF - root) < 0.000001,
      mExact = mv.f === 0 ? 2 ** mv.k : balanced ? root : null,
      endF = X / mF,
      totalF = endF + mF;
    // card 5: δ = v/12
    const delta = s.at.tear / 12,
      upF = TEAR_X ** (0.5 + delta),
      dnF = TEAR_X ** (0.5 - delta),
      tF = Math.tanh(delta * Math.log(TEAR_X)),
      tst = tv.f ? null : TEAR[tv.k];
    return {
      waist: { v: s.at.waist, ...wv, st: wv.f ? null : ZEROS[wv.k], cur: wv.f > 0.5 ? wv.k + 1 : wv.k },
      ramp: { v: s.at.ramp, ...rv, lam: s.at.ramp / 4, lamQ: rv.f ? null : LAMBDAS[rv.k] },
      gram: { v: s.at.gram, ...gv, st: gv.f ? null : g0, frame: fr, det: gramFloat(fr.A, fr.B, fr.C), floor: floorF, hFloor: baseArea > TINY ? Math.sqrt(floorF) / baseArea : 0 },
      seesaw: { v: s.at.seesaw, ...mv, X, root, m: mF, exact: mExact != null ? seesawExact(X, mExact) : null, end: endF, mid: mF, total: totalF, shareEnd: endF / totalF, shareMid: mF / totalF, gap: 0.32 * (1 - (2 * root) / totalF), tilt: 0.38 * ((endF - mF) / totalF) },
      tear: { v: s.at.tear, ...tv, delta, st: tst, up: upF, dn: dnF, gap: upF - dnF, lp: 1 + tF / 2, lm: 1 - tF / 2, pair: cayleyPair(delta, GAMMA[0]), lamMin: tst ? tst.lamMin : toeplitzMin(delta) }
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
    'equatorial-waist-standing-wave-modes': { scene: 'waist', cam: 'panorama', play: true, still: STILL.waist },
    'landau-ramp-smoothing-vs-diamond-crease': { scene: 'ramp', cam: 'panorama', play: true, still: STILL.ramp },
    'gram-covolume-adelic-product-floor': { scene: 'gram', cam: 'panorama', play: true, still: STILL.gram },
    'theta-lift-m-step-seesaw-sqrt-balance': { scene: 'seesaw', cam: 'panorama', play: true, still: STILL.seesaw, X: 64 },
    'counterfactual-offline-delta-spindle-tear': { scene: 'tear', cam: 'panorama', play: true, still: STILL.tear }
  };
  const DEFAULT = 'equatorial-waist-standing-wave-modes';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer, the same for every scene: the side objects sit to its right and left. */
  const AZ = -60 * DEG;
  const FRONT0 = [cs(AZ), sn(AZ), 0],
    RIGHT0 = [-sn(AZ), cs(AZ), 0],
    UP = [0, 0, 1];
  const PITCH = { waist: [0.22, 0.05, 0.95], ramp: [0.2, 0.05, 0.95], gram: [0.36, 0.08, 1.0], seesaw: [0.16, 0.04, 0.9], tear: [0.18, 0.04, 0.9] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ: R then points to θ + 90°. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(AZ) + [0, 0.55, 0][i], PITCH[scene][i], 1];
  }
  const START = camFor('waist', 'panorama');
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
  function farBowl(key, c, r, a, tint = 0.2) {
    if (a < 0.01) return;
    const D = sc.facing(),
      e1 = unit(abs(D[2]) < 0.9 ? cross(D, [0, 0, 1]) : cross(D, [1, 0, 0])),
      e2 = cross(D, e1);
    surf(
      key,
      (u, v) => add(c, scale(add(scale(D, -cs(u)), add(scale(e1, sn(u) * cs(v)), scale(e2, sn(u) * sn(v)))), r)),
      { u: [0, PI / 2], v: [0, TAU], nu: 18, nv: 64, colors: [P.stage, P.violet], range: [0, 1], value: () => tint, grid: { every: [6, 8], alpha: 0.1 } },
      a
    );
  }
  const glass = (key, c, r, a) => a > 0.01 && sc.glass(key, c, r, { color: P.violet, alpha: 0.03 * a, rim: 0.22 * a });
  /* the weights of the two readings in the two lenses: exact objects cyan, the diamond, staircase and tear magenta */
  const weight = () => (state.lens ? { exact: 0.62, flat: 1 } : { exact: 1, flat: 0.78 });
  /** A surface of revolution about the z axis with profile w(u): radius 2w, height 2u − 1. */
  const axial = (w) => (u, v) => {
    const r = 2 * w(u);
    return [r * cs(v), r * sn(v), zOf(u)];
  };
  /** A point of the meridian of ℬ_Ω at azimuth az, lifted off the body. */
  const arcAt = (az, u, lift = 0.012) => {
    const r = 2 * wPlus(u) + lift;
    return [r * cs(az), r * sn(az), zOf(u)];
  };
  const dirAt = (az) => [cs(az), sn(az), 0];

  /* ---------- card 1: the zero waves round the critical waist ---------- */
  const BOWL_R = 1.12;
  /** The wave of zero k at azimuth φ: k + 1 crests, the first facing the viewer, riding the body. */
  const ringPoint = (k, phi) => {
    const u = 0.5 + AMP(k) * cs((k + 1) * (phi - AZ)),
      r = 2 * wPlus(u) + 0.014;
    return [r * cs(phi), r * sn(phi), zOf(u)];
  };
  const crestOf = (k) => ringPoint(k, AZ);
  function drawWaist(m, a) {
    if (a < 0.01) return;
    const { exact } = weight(),
      g = m.waist;
    farBowl('bowl-w', C0, BOWL_R, a, 0.09);
    glass('t3-w', C0, BOWL_R, a);
    surf('w-body', axial(wPlus), { u: [0, 1], v: [0, TAU], nu: 48, nv: 72, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.8, grid: { every: [8, 9], alpha: 0.14 } }, a);
    // the conjugate arcs Γ₊ and Γ₋ on the two silhouettes, closing at the poles
    tube('w-gp', sample(48, (u) => arcAt(AZ + PI / 2, u, 0.016)), P.violet, 0.016, a, 0.55);
    tube('w-gm', sample(48, (u) => arcAt(AZ - PI / 2, u, 0.016)), P.violet, 0.016, a, 0.55);
    // the ink axial baseline from the past pole 0 to the future pole 1 (it runs inside the body between them)
    sc.line([[0, 0, -1.22], [0, 0, 1.22]], { color: P.ink, width: 1.5, alpha: 0.85 * a });
    sc.circle(C0, [0, 0, 1], R_WAIST + 0.012, { color: P.cyan, width: 2.4, alpha: a * exact, back: 0.35 });
    for (let k = 0; k < ZEROS.length; k++) {
      const al = k <= g.k ? 1 : k === g.k + 1 ? g.f : 0;
      if (al < 0.01) continue;
      const pts = sample(180, (t) => ringPoint(k, AZ + t * TAU));
      if (k === g.cur) tube('ring' + k, pts, P.cyan, 0.011, a * al * exact, 0.5);
      else sc.line(pts, { color: P.cyan, width: 1.2, alpha: 0.5 * a * al * exact });
    }
    for (const z of [-1, 1]) sc.bead([0, 0, z], { color: P.violet, r: 4.8, alpha: a, key: 'wpole' + z });
  }

  /* ---------- card 2: the ramp smooths the crease of the diamond ---------- */
  const PLATE_A = AZ + PI / 2 - 24 * DEG,
    E_T = dirAt(PLATE_A),
    N_P = cross(E_T, UP),
    PL_O = add(scale(RIGHT0, 1.18), [0, 0, -0.62]),
    T_MAX = 2.5,
    K_MAX = 1.6,
    T_SC = 0.5,
    K_SC = 0.6;
  /** A point (t, K) of the kernel plate, lifted along its normal toward the viewer. */
  const onPlate = (t, K, lift = 0) => add(add(PL_O, add(scale(E_T, t * T_SC), scale(UP, K * K_SC))), scale(N_P, lift));
  const plateLift = () => 0.01 * (dot(N_P, sc.facing()) >= 0 ? 1 : -1);
  const kernel = (t, lam) => (t < 1 ? 0 : (1 - lam) + lam * (t - 1));
  function drawRamp(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      lam = m.ramp.lam,
      lift = plateLift();
    surf('r-body', axial((u) => wLam(u, lam)), { u: [0, 1], v: [0, TAU], nu: 64, nv: 72, colors: [P.magenta, P.violet], range: [0, 1], value: () => lam, grid: { every: [16, 9], alpha: 0.14 } }, a);
    if (lam > 0.02) {
      surf('r-dia', axial(wDia), { u: [0, 1], v: [0, TAU], nu: 64, nv: 48, color: P.magenta, alpha: 0.07 + 0.04 * flat, occlude: false }, a);
      // the 90° crease of the diamond itself, Δw′ = −2, stays as a guide while the body leaves it
      sc.circle(C0, [0, 0, 1], 1, { color: P.magenta, width: 1.4, alpha: 0.7 * a * flat, back: 0.3 });
    }
    const rw = 2 * wLam(0.5, lam) + 0.012;
    if (lam < 0.99) tube('crease', sample(96, (t) => [rw * cs(t * TAU), rw * sn(t * TAU), 0]), P.magenta, 0.015, a * (1 - lam) * flat, 0.5);
    if (lam > 0.01) sc.circle(C0, [0, 0, 1], rw + 0.004, { color: P.cyan, width: 2.2, alpha: a * lam * exact, back: 0.35 });
    for (const z of [-1, 1]) sc.bead([0, 0, z], { color: P.violet, r: 4.6, alpha: a, key: 'rpole' + z });
    // the plate of the two kernels: the staircase step 1[t ≥ 1] and the ramp (t − 1)₊, and the kernel at λ
    surf('r-plate', (s, b) => onPlate(s * T_MAX, b * K_MAX), { u: [0, 1], v: [0, 1], nu: 4, nv: 4, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.14, grid: { every: [1, 1], alpha: 0.18 } }, a);
    sc.line([onPlate(0, 0, lift), onPlate(T_MAX, 0, lift)], { color: P.ink, width: 1.2, alpha: 0.75 * a });
    sc.line([onPlate(0, 0, lift), onPlate(0, K_MAX, lift)], { color: P.ink, width: 1.2, alpha: 0.75 * a });
    sc.line([onPlate(1, -0.06, lift), onPlate(1, 0.06, lift)], { color: P.ink, width: 1.2, alpha: 0.75 * a });
    sc.line([onPlate(0, 0, lift), onPlate(1, 0, lift)], { color: P.ink, width: 2, alpha: a });
    sc.line([onPlate(1, 1, lift), onPlate(T_MAX, 1, lift)], { color: P.magenta, width: 1.6, dash: [5, 4], alpha: 0.8 * a * flat });
    sc.line([onPlate(1, 0, lift), onPlate(1, 1, lift)], { color: P.magenta, width: 1.3, dash: [3, 3], alpha: 0.7 * a * flat });
    sc.line([onPlate(1, 0, lift), onPlate(T_MAX, T_MAX - 1, lift)], { color: P.cyan, width: 1.6, dash: [5, 4], alpha: 0.8 * a * exact });
    // the jump of the kernel at t = 1 is 1 − λ: a magenta spike, gone at λ = 1
    if (lam < 0.99) tube('spike', [onPlate(1, 0, lift), onPlate(1, 1 - lam, lift)], P.magenta, 0.012, a * flat, 0.5);
    sc.line(sample(60, (t) => onPlate(1 + t * (T_MAX - 1), kernel(1 + t * (T_MAX - 1), lam), lift * 1.5)), { color: P.ink, width: 2.4, alpha: a });
  }

  /* ---------- card 3: the Gram volume between the floor and the Hadamard bound ---------- */
  const GW3 = UP,
    GW1 = dirAt(AZ - 40 * DEG),
    GW2 = cross(GW3, GW1),
    O3 = add([0, 0, -0.42], scale(add(GW1, GW2), -0.3));
  /** A point in the frame of the triple (x along â, y in the plane of â and b̂, z up) in the world. */
  const W3 = (p) => add(O3, add(add(scale(GW1, p[0]), scale(GW2, p[1])), scale(GW3, p[2])));
  const CUBE = [0, 1].flatMap((x) => [0, 1].flatMap((y) => [0, 1].map((z) => [x, y, z])));
  const CUBE_EDGES = CUBE.flatMap((p, i) => CUBE.map((q, j) => [i, j]).filter(([, j]) => j > i && p.reduce((s, x, k) => s + abs(x - CUBE[j][k]), 0) === 1));
  /** A unit vector on the great circle between two unit vectors of the frame. */
  const slerp3 = (a, b, t) => {
    const c = clamp(dot(a, b), -1, 1),
      th = Math.acos(c);
    if (th < 0.000001) return a;
    return add(scale(a, sn((1 - t) * th) / sn(th)), scale(b, sn(t * th) / sn(th)));
  };
  function drawGram(m, a) {
    if (a < 0.01) return;
    const { exact } = weight(),
      g = m.gram,
      { A, B, C } = g.frame;
    farBowl('bowl-g', O3, 1.02, a, 0.18);
    glass('s2-g', O3, 1.02, a);
    for (const [i, j] of CUBE_EDGES) sc.line([W3(CUBE[i]), W3(CUBE[j])], { color: P.ink, width: 1.3, dash: [5, 4], alpha: 0.8 * a });
    const V = [C0, A, B, C, add(A, B), add(A, C), add(B, C), add(add(A, B), C)].map(W3);
    sc.poly('ppd', { vertices: V, faces: [[0, 2, 4, 1], [3, 5, 7, 6], [0, 1, 5, 3], [2, 6, 7, 4], [0, 3, 6, 2], [1, 4, 7, 5]] }, { color: P.violet, pick: false });
    // the floor: the plane parallel to the base at the height a volume² of 1/(‖a‖²‖b‖²‖c‖²) needs
    const h = Math.min(g.hFloor, 0.98),
      rf = Math.sqrt(Math.max(0, 1 - h * h)) * 0.98;
    if (rf > 0.02) {
      surf('g-floor', (r, t) => W3([r * rf * cs(t), r * rf * sn(t), h]), { u: [0, 1], v: [0, TAU], nu: 4, nv: 48, color: P.cyan, alpha: 0.16 * exact, occlude: false }, a);
      sc.circle(W3([0, 0, h]), GW3, rf, { color: P.cyan, width: 1.6, alpha: 0.85 * a * exact, back: 0.4 });
    }
    for (const [p, q] of [
      [A, B],
      [B, C],
      [C, A]
    ])
      if (norm(sub(p, q)) > 0.01) sc.line(sample(32, (t) => W3(scale(slerp3(p, q, t), 1.006))), { color: P.cyan, width: 1.2, alpha: 0.6 * a * exact });
    for (const [key, p] of [
      ['ga', A],
      ['gb', B],
      ['gc', C]
    ])
      sc.arrow(W3(C0), W3(p), { color: P.cyan, width: 2.2, headSize: 10, alpha: a * exact, key });
    sc.bead(W3(C0), { color: P.violet, r: 4, alpha: a, key: 'g-o' });
  }

  /* ---------- card 4: the m-step chain and the seesaw beam ---------- */
  const AZC = AZ + 40 * DEG,
    BEAM_Z = -1.42,
    BEAM_HALF = 0.85;
  const beamEnd = (tilt, side) => add([0, 0, BEAM_Z], add(scale(RIGHT0, side * BEAM_HALF * cs(tilt)), [0, 0, side * BEAM_HALF * sn(tilt)]));
  const flareDir = (top) => unit([cs(AZC), sn(AZC), top ? -1 : 1]);
  const flareLen = (share) => 0.12 + 0.7 * share;
  /** The seesaw plate: log₂ m from 0 to 6 across, log₂ of the error from 0 to 7 up. */
  const SP_O = add(scale(RIGHT0, 1.02), [0, 0, -0.62]),
    SP_W = 6,
    SP_H = 7,
    SP_SX = 0.2,
    SP_SY = 0.16;
  const onSee = (v, e, lift = 0) => add(add(SP_O, add(scale(E_T, v * SP_SX), scale(UP, e * SP_SY))), scale(N_P, lift));
  function drawSeesaw(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.seesaw,
      M = Math.max(1, Math.round(g.m)),
      lift = 0.014 + g.gap;
    surf('s-body', axial(wPlus), { u: [0, 1], v: [0, TAU], nu: 48, nv: 72, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.8, grid: { every: [8, 9], alpha: 0.14 } }, a);
    const verts = range(M + 1).map((k) => arcAt(AZC, k / M, lift));
    tube('chain' + M, verts, P.cyan, 0.012, a * exact, 0.45);
    // m violet rungs, one at the middle of every link
    const across = [-sn(AZC), cs(AZC), 0];
    for (let k = 0; k < M; k++) {
      const c = scale(add(verts[k], verts[k + 1]), 0.5);
      sc.line([add(c, scale(across, -0.06)), add(c, scale(across, 0.06))], { color: P.violet, width: 2, alpha: 0.95 * a });
    }
    // the magenta end flares: the entry tangents at the two poles, longer as X/m takes more of the total
    const fl = flareLen(g.shareEnd);
    for (const top of [false, true]) {
      const pole = [0, 0, top ? 1 : -1],
        tip = add(pole, scale(flareDir(top), fl)),
        side = arcAt(AZC, top ? 1 - fl / 2.9 : fl / 2.9, 0.012);
      tube(top ? 'flare1' : 'flare0', [pole, tip], P.magenta, 0.013, a * flat, 0.5);
      sc.fan([pole, tip, side], { fill: P.magenta, alpha: 0.24 * a * flat });
    }
    for (const z of [-1, 1]) sc.bead([0, 0, z], { color: P.violet, r: 4.6, alpha: a, key: 'spole' + z });
    // the beam: X/m on the left, m on the right; level exactly when they are equal
    const left = beamEnd(g.tilt, -1),
      right = beamEnd(g.tilt, 1),
      pivot = [0, 0, BEAM_Z];
    sc.line([left, right], { color: P.ink, width: 2.4, alpha: a });
    sc.line([pivot, add(pivot, add(scale(RIGHT0, -0.09), [0, 0, -0.14]))], { color: P.ink, width: 1.6, alpha: 0.85 * a });
    sc.line([pivot, add(pivot, add(scale(RIGHT0, 0.09), [0, 0, -0.14]))], { color: P.ink, width: 1.6, alpha: 0.85 * a });
    sc.line([add(pivot, add(scale(RIGHT0, -0.12), [0, 0, -0.14])), add(pivot, add(scale(RIGHT0, 0.12), [0, 0, -0.14]))], { color: P.ink, width: 1.6, alpha: 0.85 * a });
    sc.bead(left, { color: P.magenta, r: 4 + 7 * g.shareEnd, alpha: a, key: 'b-end' });
    sc.bead(right, { color: P.violet, r: 4 + 7 * g.shareMid, alpha: a, key: 'b-mid' });
    // the plate: X/m (magenta), m (violet) and X/m + m (cyan) over m, with the floor 2√X and the saddle m = √X
    const lift2 = plateLift(),
      lx = Math.log2(g.X),
      vs = sample(48, (t) => t * SP_W);
    surf('s-plate', (s, b) => onSee(s * SP_W, b * SP_H), { u: [0, 1], v: [0, 1], nu: 6, nv: 7, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.14, grid: { every: [1, 1], alpha: 0.16 } }, a);
    sc.line([onSee(0, 0, lift2), onSee(SP_W, 0, lift2)], { color: P.ink, width: 1.2, alpha: 0.75 * a });
    sc.line([onSee(0, 0, lift2), onSee(0, SP_H, lift2)], { color: P.ink, width: 1.2, alpha: 0.75 * a });
    const floor = Math.log2(2 * g.root),
      saddle = Math.log2(g.root);
    sc.line([onSee(0, floor, lift2), onSee(SP_W, floor, lift2)], { color: P.cyan, width: 1.3, dash: [5, 4], alpha: 0.8 * a * exact });
    sc.line([onSee(saddle, 0, lift2), onSee(saddle, floor, lift2)], { color: P.ink, width: 1.1, dash: [3, 3], alpha: 0.6 * a });
    sc.line(vs.map((v) => onSee(v, lx - v, lift2)), { color: P.magenta, width: 2, alpha: a * flat });
    sc.line(vs.map((v) => onSee(v, v, lift2)), { color: P.violet, width: 2, alpha: a });
    sc.line(vs.map((v) => onSee(v, Math.log2(g.X / 2 ** v + 2 ** v), lift2 * 1.4)), { color: P.cyan, width: 2.4, alpha: a * exact });
    sc.bead(onSee(g.v, Math.log2(g.total), lift2 * 2), { color: P.ink, r: 4, alpha: a, key: 's-now' });
  }

  /* ---------- card 5: the counterfactual tear ---------- */
  const DIAL_C = add(scale(RIGHT0, -1.34), [0, 0, 0.5]),
    DIAL_N = unit(add(scale(FRONT0, 0.75), scale(UP, 0.66))),
    DIAL_E1 = RIGHT0,
    DIAL_E2 = cross(DIAL_N, DIAL_E1),
    DIAL_R = 0.46,
    DIAL_RAD = 150,
    DIAL_ANG = 8;
  const onDial = (rho, ang, lift = 0.008) => add(add(DIAL_C, scale(DIAL_N, lift)), add(scale(DIAL_E1, DIAL_R * rho * cs(ang)), scale(DIAL_E2, DIAL_R * rho * sn(ang))));
  /** The display radius of a Cayley modulus r on the dial: the offset from 1 magnified. */
  const dialRho = (r) => 1 + DIAL_RAD * (r - 1);
  const tipOf = (l) => [0, 0, -1 + 2 * l];
  const halfArc = (l, az, lift = 0.014) => (t) => {
    const r = 2 * l * wPlus(t) + lift;
    return [r * cs(az), r * sn(az), -1 + 2 * l * t];
  };
  function drawTear(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.tear;
    surf('t-ghost', axial(wPlus), { u: [0, 1], v: [0, TAU], nu: 40, nv: 60, color: P.cyan, alpha: 0.1, occlude: false }, a);
    for (const az of [AZ + PI / 2, AZ - PI / 2]) sc.line(sample(48, (u) => arcAt(az, u, 0.004)), { color: P.cyan, width: 1.3, dash: [5, 4], alpha: 0.7 * a * exact });
    const half = (key, l, v0, color) =>
      surf(
        key,
        (t, v) => {
          const r = 2 * l * wPlus(t);
          return [r * cs(v), r * sn(v), -1 + 2 * l * t];
        },
        { u: [0, 1], v: [v0, v0 + PI], nu: 48, nv: 36, colors: [P.stage, color], range: [0, 1], value: () => 0.78, grid: { every: [8, 6], alpha: 0.14 } },
        a
      );
    half('t-plus', g.lp, AZ, P.magenta);
    half('t-minus', g.lm, AZ - PI, P.violet);
    tube('t-gp', sample(48, halfArc(g.lp, AZ + PI / 2)), P.magenta, 0.016, a * flat, 0.5);
    tube('t-gm', sample(48, halfArc(g.lm, AZ - PI / 2)), P.violet, 0.016, a, 0.5);
    if (g.lp - g.lm > 0.01) sc.line([tipOf(g.lm), tipOf(g.lp)], { color: P.magenta, width: 1.8, dash: [4, 3], alpha: 0.95 * a * flat });
    sc.bead([0, 0, -1], { color: P.violet, r: 4.6, alpha: a, key: 't-p0' });
    sc.bead(tipOf(g.lm), { color: P.violet, r: 4.6, alpha: a, key: 't-dn' });
    sc.bead([0, 0, 1], { color: P.cyan, r: 3.6, alpha: 0.8 * a, key: 't-ghost1' });
    // the Cayley dial: the unit circle, u₊ and its conjugate outside, u₋ and its conjugate inside
    surf('t-dial', (r, t) => onDial(r * 1.32, t, 0), { u: [0, 1], v: [0, TAU], nu: 4, nv: 48, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.16 }, a);
    sc.circle(add(DIAL_C, scale(DIAL_N, 0.008)), DIAL_N, DIAL_R, { color: P.cyan, width: 2, alpha: a * exact, back: 1 });
    const ang = DIAL_ANG * g.pair.theta,
      ro = dialRho(g.pair.rOut),
      ri = dialRho(g.pair.rIn);
    for (const s of [1, -1]) {
      sc.bead(onDial(ro, s * ang, 0.012), { color: g.delta > 0 ? P.magenta : P.cyan, r: 4.2, alpha: a, key: 'uo' + s });
      sc.bead(onDial(ri, s * ang, 0.012), { color: g.delta > 0 ? P.violet : P.cyan, r: 4.2, alpha: a, key: 'ui' + s });
    }
    sc.line([onDial(0, 0), onDial(1.25, 0)], { color: P.ink, width: 1, alpha: 0.5 * a });
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['OmegaMath', 'OMEGAMATH'],
    ['2026 拉锯', '2026 SEESAW']
  ];
  const SCENE_NAME = {
    waist: [['临界腰环与零点驻波', 'CRITICAL WAIST & ZERO WAVES'], ['ξ 带与临界线', 'ξ STRIP & CRITICAL LINE']],
    ramp: [['斜坡磨光与菱形折痕', 'RAMP VS DIAMOND CREASE'], ['朗道斜坡与切比雪夫阶梯', 'LANDAU RAMP VS CHEBYSHEV STEP']],
    gram: [['格拉姆体积与整性地板', 'GRAM VOLUME & INTEGER FLOOR'], ['阿代尔乘积公式', 'ADELIC PRODUCT FORMULA']],
    seesaw: [['m 步拉锯', 'm-STEP SEESAW'], ['θ 提升的体积夹逼', 'θ-LIFT COVOLUME SQUEEZE']],
    tear: [['离轴撕裂', 'OFF-LINE TEAR'], ['反事实零点 1/2 ± δ', 'COUNTERFACTUAL ZEROS 1/2 ± δ']]
  };
  const gText = (z) => `γ${subN(z.n)} ${approx(z.g, 4)}`;
  const lamText = (g) => (g.lamQ ? `λ = ${fstr(g.lamQ)}` : `λ ${approx(g.lam, 2)}`);
  const deltaText = (g) => (g.st ? `δ = ${fstr(g.st.delta)}` : `δ ${approx(g.delta, 3)}`);
  const mText = (g) => (g.exact ? `m = ${g.exact.m}` : `m ${approx(g.m, 2)}`);
  /** The live regime of the scene: the HUD line and the card note both read it. */
  function regimeOf(m) {
    const s = state.scene,
      g = m[s];
    if (s === 'seesaw') return g.exact ? 's' + g.exact.m + '-' + g.X : 'moving';
    return g.f ? 'moving' : s[0] + g.k;
  }
  function keyOf(m, s = state.scene) {
    switch (s) {
      case 'waist': {
        const g = m.waist;
        return g.st ? `ρ${subN(g.st.n)} = 1/2 + iγ${subN(g.st.n)}` : `ρ${subN(g.k + 1)} → ρ${subN(g.k + 2)}`;
      }
      case 'ramp': {
        const g = m.ramp;
        return g.lamQ ? `Δw′(1/2) = ${fstr(jumpOf(g.lamQ))}` : lamText(g);
      }
      case 'gram': {
        const g = m.gram;
        return g.st ? `detGram3 = ${fstr(g.st.value)}` : `detGram3 ${approx(g.det, 3)}`;
      }
      case 'seesaw': {
        const g = m.seesaw;
        return g.exact ? `${fstr(g.exact.end)} + ${g.exact.m} = ${fstr(g.exact.total)}` : mText(g);
      }
      default: {
        const g = m.tear;
        return g.st ? `${g.st.up.text} − ${g.st.dn.text} = ${g.st.gapText}` : deltaText(g);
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
    if (s === 'waist') {
      const g = m.waist,
        z = g.st;
      if (!z) return L('下一个零点的驻波正绕腰升起。', 'The wave of the next zero is rising round the waist.');
      if (tiny) return `${gText(z)} · ‖(ρ − 1)/ρ‖ = 1`;
      if (lens)
        return L(
          `ξ 带（MODEL 读法）：ξ(1 − s) = ξ(s) 把 u 换成 1 − u，两端 ξ(0) = ξ(1) = 1/2 落在两极；ρ${subN(z.n)} = 1/2 + iγ${subN(z.n)}（${gText(z)}）的凯莱比 (ρ − 1)/ρ 模为 1，正因为 Re ρ = 1/2。`,
          `The ξ strip (MODEL reading): ξ(1 − s) = ξ(s) turns u into 1 − u, and the ends ξ(0) = ξ(1) = 1/2 sit at the poles; the Cayley ratio (ρ − 1)/ρ of ρ${subN(z.n)} = 1/2 + iγ${subN(z.n)} (${gText(z)}) has norm 1 exactly because Re ρ = 1/2.`
        );
      return L(
        `第 ${z.n} 个零点（${gText(z)}）绕腰 u = 1/2 成 ${z.n} 个波峰的驻波，振幅与 1/|ρ${subN(z.n)}| 成比例；腰的斜率 w₊′(1/2) = 0，两支紫色圆弧 Γ₊、Γ₋ 在两极闭合。`,
        `Zero ${z.n} (${gText(z)}) stands round the waist u = 1/2 as a wave with ${z.n} crest${z.n > 1 ? 's' : ''} and an amplitude proportional to 1/|ρ${subN(z.n)}|; the waist has slope w₊′(1/2) = 0, and the violet arcs Γ₊ and Γ₋ close at the poles.`
      );
    }
    if (s === 'ramp') {
      const g = m.ramp,
        q = g.lamQ;
      if (!q) return L(`${lamText(g)}：剖面正从菱形推向纺锤。`, `${lamText(g)}: the profile is moving from the diamond to the spindle.`);
      const jump = fstr(jumpOf(q));
      if (tiny) return `λ = ${fstr(q)} · Δw′(1/2) = ${jump}`;
      if (lens)
        return L(
          `切比雪夫阶梯 ψ(x) 给每个素数幂 n 一个台阶 1[x ≥ n]，在 x = n 跳 log p；朗道斜坡给它 (x/n − 1)₊ ≥ 0，非负、连续，只在 x = n 折一下。λ = ${fstr(q)} 时台阶还剩 ${fstr(minus(ONE, q))}，腰的斜率跳 ${jump}。`,
          `The Chebyshev staircase ψ(x) gives every prime power n a step 1[x ≥ n] that jumps by log p at x = n; the Landau ramp gives it (x/n − 1)₊ ≥ 0, nonnegative and continuous, with only a bend at x = n. At λ = ${fstr(q)} the step keeps ${fstr(minus(ONE, q))} of its height, and the slope at the waist jumps by ${jump}.`
        );
      if (isZero(q)) return L('λ = 0：剖面就是光锥菱形 min(u, 1 − u)，u = 1/2 处 90° 折痕，Δw′ = −2；右边的核是阶梯 1[t ≥ 1]，在 t = 1 跳 1。', 'λ = 0: the profile is the light-cone diamond min(u, 1 − u) with a 90° crease at u = 1/2, Δw′ = −2; the kernel on the right is the step 1[t ≥ 1], which jumps by 1 at t = 1.');
      if (equal(q, ONE)) return L('λ = 1：剖面是纺锤 ℬ<sub>Ω</sub>，青色腰环光滑，Δw′ = 0；核是斜坡 (t − 1)₊，在 t = 1 连续，品红的尖刺消失。', 'λ = 1: the profile is the spindle ℬ<sub>Ω</sub> and the cyan waist ring is smooth, Δw′ = 0; the kernel is the ramp (t − 1)₊, continuous at t = 1, and the magenta spike is gone.');
      return L(
        `λ = ${fstr(q)}：剖面 (1 − λ)·min(u, 1 − u) + λ·w₊ 在 u = 1/2 的斜率跳 −2(1 − λ) = ${jump}；核在 t = 1 的品红尖刺高 1 − λ = ${fstr(minus(ONE, q))}。`,
        `λ = ${fstr(q)}: the profile (1 − λ)·min(u, 1 − u) + λ·w₊ jumps in slope by −2(1 − λ) = ${jump} at u = 1/2, and the magenta spike of the kernel at t = 1 is 1 − λ = ${fstr(minus(ONE, q))} high.`
      );
    }
    if (s === 'gram') {
      const g = m.gram,
        st = g.st;
      if (!st) return L(`三个单位向量正在 S³ 上移向下一组，detGram3 ${approx(g.det, 3)}。`, `The three unit vectors are moving on S³ to the next triple, detGram3 ${approx(g.det, 3)}.`);
      if (tiny) return `${L(...st.chip)} · detGram3 = ${fstr(st.value)}`;
      if (lens && st.adelic && !st.adelic.parts.length)
        return L('乘积公式：detGram3 = 1 没有素因子，|1| = 1 本身就是积；整数 det G = 1 已是非零整数能取的最小绝对值。', 'The product formula: detGram3 = 1 has no prime factor, and |1| = 1 is the product itself; the integer det G = 1 is already the least absolute value a nonzero integer can take.');
      if (lens && st.adelic)
        return L(
          `乘积公式：detGram3 = ${fstr(st.value)} 的实绝对值乘以各 p 进绝对值 ${st.adelic.parts.map((e) => `|·|${subN(Number(e.p))} = ${fstr(e.value)}`).join('、')}，积为 1。整数 det G = ${st.det} ≠ 0 的 p 进绝对值都不超过 1，所以 |det G| ≥ 1：体积塌不到地板以下。`,
          `The product formula: the real absolute value of detGram3 = ${fstr(st.value)} times its p-adic absolute values ${st.adelic.parts.map((e) => `|·|${subN(Number(e.p))} = ${fstr(e.value)}`).join(', ')} is 1. The integer det G = ${st.det} ≠ 0 has every p-adic absolute value at most 1, so |det G| ≥ 1: the volume cannot sink below the floor.`
        );
      if (st.key === 'collinear') return L('共线倍增：pHalf² = 2i 落在 1 与 pHalf 张成的平面里，整数 det G = 0，detGram3 = 0；正下界不适用，1/8 仅为参考值。', 'Collinear doubling: pHalf² = 2i lies in the plane of 1 and pHalf, the integer det G = 0 and detGram3 = 0; the positive floor does not apply, and 1/8 is a reference value.');
      return L(
        `${st.what[0]} (${st.names.join(', ')})：整数格拉姆行列式 det G = ${st.det}，范数平方 ${st.Na}、${st.Nb}、${st.Nc}，detGram3 = ${fracOf(st)}；青色地板 1/(‖a‖²‖b‖²‖c‖²) = ${fstr(st.floor)}${st.onFloor ? '，det G = 1，c 的尖正落在地板上' : ''}，墨色阿达马上界 1。`,
        `The ${st.what[1]} (${st.names.join(', ')}): the integer Gram determinant det G = ${st.det}, squared norms ${st.Na}, ${st.Nb} and ${st.Nc}, detGram3 = ${fracOf(st)}; the cyan floor 1/(‖a‖²‖b‖²‖c‖²) = ${fstr(st.floor)}${st.onFloor ? ', det G = 1 and the tip of c lies right on the floor' : ''}, the ink Hadamard bound 1.`
      );
    }
    if (s === 'seesaw') {
      const g = m.seesaw,
        e = g.exact;
      if (!e) return L(`${mText(g)}：X/m ${approx(g.end, 2)}，X/m + m ${approx(g.total, 2)}，2√X = ${2 * g.root}。`, `${mText(g)}: X/m ${approx(g.end, 2)}, X/m + m ${approx(g.total, 2)}, 2√X = ${2 * g.root}.`);
      const eq = isZero(e.excess);
      if (tiny) return `X = ${g.X} · ${fstr(e.end)} + ${e.m} = ${fstr(e.total)}${eq ? ` = 2√${g.X}` : ` > ${2 * g.root}`}`;
      if (lens)
        return L(
          `θ 提升的体积夹逼（MODEL 玩具）：两端的进入误差 X/m 随步数下降，中段的分母曲率 m 随步数上升，总和 X/m + m ≥ 2√X；${eq ? `m = √X = ${e.m} 时正好打平，模型总代价为 2√X` : `此刻 ${fstr(e.end)} + ${e.m} = ${fstr(e.total)}，比 2√X = ${2 * g.root} 多 ${fstr(e.excess)}`}。`,
          `The covolume squeeze of the θ-lift (MODEL toy): the entry error X/m at the two ends falls with the step count, the denominator curvature m in the middle rises, and X/m + m ≥ 2√X; ${eq ? `at m = √X = ${e.m} they balance exactly with model total cost 2√X` : `now ${fstr(e.end)} + ${e.m} = ${fstr(e.total)}, ${fstr(e.excess)} above 2√X = ${2 * g.root}`}.`
        );
      return L(
        `X = ${g.X}，m = ${e.m}：品红喇叭 X/m = ${fstr(e.end)}，紫色横档 m = ${e.m}，青色总和 ${fstr(e.total)}${eq ? ` = 2√${g.X}，链条贴上纺锤，横梁持平` : ` > 2√X = ${2 * g.root}，链条离开纺锤，横梁向${cmp(e.end, e.mid) > 0 ? '品红' : '紫色'}一侧倾斜`}。`,
        `X = ${g.X}, m = ${e.m}: magenta flares X/m = ${fstr(e.end)}, violet rungs m = ${e.m}, cyan total ${fstr(e.total)}${eq ? ` = 2√${g.X}; the chain lies on the spindle and the beam is level` : ` > 2√X = ${2 * g.root}; the chain stands off the spindle and the beam tips to the ${cmp(e.end, e.mid) > 0 ? 'magenta' : 'violet'} side`}.`
      );
    }
    const g = m.tear,
      st = g.st;
    if (!st) return L(`${deltaText(g)}：两支正在分开。`, `${deltaText(g)}: the two branches are parting.`);
    if (tiny) return st.k ? `${st.up.text} vs ${st.dn.text} · λ<sub>min</sub> ${approx(st.lamMin, 4)}` : L('δ = 0：两支闭合，8 = 8。', 'δ = 0: the branches close, 8 = 8.');
    if (!st.k) return L('δ = 0：零点在线上，X<sup>1/2+δ</sup> = X<sup>1/2−δ</sup> = 8，两支在终点闭合，凯莱四元组都在单位圆上，托普利茨矩阵半正定，λ<sub>min</sub> = 0。', 'δ = 0: the zero is on the line, X<sup>1/2+δ</sup> = X<sup>1/2−δ</sup> = 8, the two branches close at the far end, the Cayley quartet lies on the unit circle and the Toeplitz matrix is positive semidefinite, λ<sub>min</sub> = 0.');
    if (lens)
      return L(
        `反事实零点 1/2 ± ${fstr(st.delta)} + iγ₁（MODEL）：前向一支长成 64<sup>1/2+δ</sup> = ${st.up.text}，回程一支缩成 64<sup>1/2−δ</sup> = ${st.dn.text}，在终点差 ${st.gapText}；u₊ 出了单位圆，u₋ 进了单位圆，λ<sub>min</sub> ${approx(st.lamMin, 4)} &lt; 0。`,
        `Counterfactual zeros 1/2 ± ${fstr(st.delta)} + iγ₁ (MODEL): the forward branch grows to 64<sup>1/2+δ</sup> = ${st.up.text}, the return branch shrinks to 64<sup>1/2−δ</sup> = ${st.dn.text}, and they miss each other by ${st.gapText} at the far end; u₊ leaves the unit circle, u₋ falls inside it, λ<sub>min</sub> ${approx(st.lamMin, 4)} &lt; 0.`
      );
    return L(
      `δ = ${fstr(st.delta)}：品红一支 X<sup>1/2+δ</sup> = ${st.up.text}，紫色一支 X<sup>1/2−δ</sup> = ${st.dn.text}，撕开 ${st.gapText}；青色虚影是 δ = 0 的纺锤（8 = 8）。凯莱盘上 ‖u₊‖ ${approx(st.rOut, 4)}、‖u₋‖ ${approx(st.rIn, 4)}，96 × 96 托普利茨矩阵 λ<sub>min</sub> ${approx(st.lamMin, 4)}。`,
      `δ = ${fstr(st.delta)}: the magenta branch X<sup>1/2+δ</sup> = ${st.up.text}, the violet branch X<sup>1/2−δ</sup> = ${st.dn.text}, torn apart by ${st.gapText}; the cyan ghost is the spindle of δ = 0 (8 = 8). On the Cayley dial ‖u₊‖ ${approx(st.rOut, 4)} and ‖u₋‖ ${approx(st.rIn, 4)}; the 96 × 96 Toeplitz matrix has λ<sub>min</sub> ${approx(st.lamMin, 4)}.`
    );
  }
  /** det G over the product of the squared norms, reduced when it reduces. */
  const fracOf = (st) => {
    const raw = `${st.det}/${st.Na * st.Nb * st.Nc}`;
    return raw === fstr(st.value) ? raw : `${raw} = ${fstr(st.value)}`;
  };
  function legendItems() {
    const lens = state.lens;
    switch (state.scene) {
      case 'waist':
        return [
          ['vi', L('ℬ<sub>Ω</sub> · Γ₊ Γ₋ · 母球', 'ℬ<sub>Ω</sub> · Γ₊ Γ₋ · mother sphere')],
          ['cy', lens ? L('临界线 Re s = 1/2 · 零点', 'critical line Re s = 1/2 · zeros') : L('腰环 u = 1/2 · 零点驻波', 'waist u = 1/2 · zero waves')],
          ['am', L('当前零点', 'current zero')]
        ];
      case 'ramp':
        return [
          ['vi', 'ℬ<sub>Ω</sub>'],
          ['cy', lens ? L('朗道斜坡 · 光滑腰环', 'Landau ramp · smooth waist') : L('斜坡 · 光滑腰环', 'ramp · smooth waist')],
          ['mg', lens ? L('切比雪夫阶梯 · 折痕 · ♢', 'Chebyshev step · crease · ♢') : L('阶梯 · 折痕 · ♢', 'step · crease · ♢')],
          ['ik', L('λ 处的核', 'kernel at λ')],
          ['am', L('当前 λ', 'current λ')]
        ];
      case 'gram':
        return [
          ['vi', L('平行体 · 体积² = detGram3', 'parallelotope · volume² = detGram3')],
          ['cy', L('单位向量 · 地板/参考面', 'unit vectors · floor/reference plane')],
          ['ik', L('阿达马上界 1', 'Hadamard bound 1')],
          ['am', L('当前三元组', 'current triple')]
        ];
      case 'seesaw':
        return [
          ['mg', L('两端喇叭 X/m', 'end flares X/m')],
          ['vi', L('中段横档 m', 'middle rungs m')],
          ['cy', L('总误差链', 'total error chain')],
          ['ik', L('横梁', 'beam')],
          ['am', L('当前 m', 'current m')]
        ];
      default:
        return [
          ['mg', 'X<sup>1/2+δ</sup> · u₊'],
          ['vi', 'X<sup>1/2−δ</sup> · u₋'],
          ['cy', L('δ = 0 的纺锤 · 单位圆', 'spindle of δ = 0 · unit circle')],
          ['am', L('当前 δ', 'current δ')]
        ];
    }
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    const s = state.scene,
      two = (zh, en) => [zh, en];
    if (s === 'waist') {
      const z = m.waist.st,
        n = z ? z.n : '…';
      return {
        long: two(
          `紫色纺锤 ℬ<sub>Ω</sub> 的两支圆弧在两极闭合，ξ(0) = ξ(1) = 1/2。青色腰环 u = 1/2 是最宽处，斜率为 0；前 ${n} 个零点的驻波绕着它，第 n 个有 n 个波峰，越往后越矮（振幅与 1/|ρₙ| 成比例），每个零点的凯莱模都恰为 1。`,
          `The two arcs of the violet spindle ℬ<sub>Ω</sub> close at the poles, ξ(0) = ξ(1) = 1/2. The cyan waist ring u = 1/2 is the widest place, with slope 0; the waves of the first ${n} zeros stand round it, the n-th with n crests and lower as n grows (amplitude proportional to 1/|ρₙ|), and every zero has Cayley norm exactly 1.`
        ),
        fig: two(`前 ${n} 个零点的驻波绕着青色腰环 u = 1/2，凯莱模都为 1。`, `The waves of the first ${n} zeros stand round the cyan waist u = 1/2, all of Cayley norm 1.`)
      };
    }
    if (s === 'ramp') {
      const q = m.ramp.lamQ,
        lt = q ? fstr(q) : '…',
        jt = q ? fstr(jumpOf(q)) : '…';
      return {
        long: two(
          `λ = ${lt}：剖面在品红菱形（λ = 0）与紫色纺锤（λ = 1）之间，品红折痕环的斜率跳 ${jt}，λ = 1 时只剩光滑的青色腰环。右边的板上，品红虚线是阶梯 1[t ≥ 1]，青色虚线是斜坡 (t − 1)₊，墨色是 λ 处的核，t = 1 处的品红尖刺高 1 − λ。`,
          `λ = ${lt}: the profile lies between the magenta diamond (λ = 0) and the violet spindle (λ = 1); the magenta crease ring jumps in slope by ${jt}, and at λ = 1 only the smooth cyan waist ring is left. On the plate to the right the magenta dashed line is the step 1[t ≥ 1], the cyan dashed line the ramp (t − 1)₊, the ink line the kernel at λ, and the magenta spike at t = 1 is 1 − λ high.`
        ),
        fig: two(`λ = ${lt}：腰的斜率跳 ${jt}，核在 t = 1 的尖刺高 1 − λ。`, `λ = ${lt}: the waist jumps in slope by ${jt}, the kernel spike at t = 1 is 1 − λ high.`)
      };
    }
    if (s === 'gram') {
      const g = m.gram,
        st = g.st,
        text = st ? `detGram3 = ${fstr(st.value)}` : `detGram3 ${approx(g.det, 3)}`;
      const floor = !st
        ? two('青色为插值参考面，整性下界不适用。', 'The cyan plane is an interpolated reference. The integer floor does not apply.')
        : st.det > 0n
          ? two(`N = ${st.det} > 0，青色地板 1/P = ${fstr(st.floor)} 是 N/P 的下界。`, `N = ${st.det} > 0, so the cyan floor 1/P = ${fstr(st.floor)} is a lower bound for N/P.`)
          : two(`N = 0，青色 1/P = ${fstr(st.floor)} 仅为参考值，正下界不适用。`, `N = 0. The cyan 1/P = ${fstr(st.floor)} is a reference value only, and the positive floor does not apply.`);
      return {
        long: two(
          `三个青色单位向量张成紫色平行体，体积的平方是 ${text}，墨色阿达马立方体给出上界 1。${floor[0]} 地板对应整数格拉姆行列式取 1 时 c 需要的高度，(1, pHalf, qHalf) 的 c 正落在地板上，共线倍增一步塌到 0。`,
          `The three cyan unit vectors span the violet parallelotope, whose squared volume is ${text}. The ink Hadamard cube gives the upper bound 1. ${floor[1]} The floor is the height c needs when the integer Gram determinant is 1. The c of (1, pHalf, qHalf) lies right on it, and collinear doubling collapses all the way to 0.`
        ),
        fig: two(`${text}，墨色上界 1。${floor[0]}`, `${text}, ink bound 1. ${floor[1]}`)
      };
    }
    if (s === 'seesaw') {
      const e = m.seesaw.exact,
        X = m.seesaw.X,
        text = e ? `${fstr(e.end)} + ${e.m} = ${fstr(e.total)}` : '…';
      return {
        long: two(
          `X = ${X}：品红喇叭是两端的 X/m，紫色横档有 m 根，青色链条离开纺锤的间隙随 X/m + m 超出 2√X 的部分变化，墨色横梁两端挂着 X/m 与 m。${text}${e && isZero(e.excess) ? `，正好等于 2√X：链条贴上纺锤，横梁持平` : ''}。`,
          `X = ${X}: the magenta flares are the X/m at the two ends, there are m violet rungs, the gap between the cyan chain and the spindle follows how far X/m + m exceeds 2√X, and the ink beam carries X/m and m at its ends. ${text}${e && isZero(e.excess) ? ', exactly 2√X: the chain lies on the spindle and the beam is level' : ''}.`
        ),
        fig: two(`X = ${X}：${text}${e && isZero(e.excess) ? ' = 2√X，横梁持平' : ''}。`, `X = ${X}: ${text}${e && isZero(e.excess) ? ' = 2√X, the beam is level' : ''}.`)
      };
    }
    const st = m.tear.st,
      text = st ? `${st.up.text} vs ${st.dn.text}` : '…';
    return {
      long: two(
        `X = 64，δ = ${st ? fstr(st.delta) : '…'}：右半个纺锤与品红圆弧长成 X<sup>1/2+δ</sup>，左半个与紫色圆弧缩成 X<sup>1/2−δ</sup>，${text}，在终点撕开；青色虚影是 δ = 0 的完整纺锤。左上的凯莱盘上，品红点在单位圆外，紫色点在圆内。`,
        `X = 64, δ = ${st ? fstr(st.delta) : '…'}: the right half of the spindle and the magenta arc grow to X<sup>1/2+δ</sup>, the left half and the violet arc shrink to X<sup>1/2−δ</sup>, ${text}, torn apart at the far end; the cyan ghost is the whole spindle of δ = 0. On the Cayley dial at the upper left the magenta points lie outside the unit circle and the violet points inside.`
      ),
      fig: two(`δ = ${st ? fstr(st.delta) : '…'}：${text}，两支在终点撕开；青色是 δ = 0。`, `δ = ${st ? fstr(st.delta) : '…'}: ${text}, the branches tear apart; cyan is δ = 0.`)
    };
  }

  /* ---------- labels ---------- */
  function tags(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens === 1;
    const N = (key, p, html, cls) => sc.tag(key, p, html, 'raw backed ' + cls, { occlude: false });
    if (s === 'waist') {
      const g = m.waist;
      N('p0', off([0, 0, -1], 0, -16), 'ξ(0) = 1/2', 'c-vi');
      N('p1', off([0, 0, 1], 0, 16), 'ξ(1) = 1/2', 'c-vi');
      N('waist', off(scale(RIGHT0, -R_WAIST), -46, 18), lens ? 'Re s = 1/2' : 'u = 1/2 · w′ = 0', 'c-cy');
      if (!tiny) N('cay', off(scale(RIGHT0, -R_WAIST), -46, -16), '‖(ρ − 1)/ρ‖ = 1', 'c-cy');
      if (!tiny) N('mirror', off(arcAt(AZ + PI / 2, 0.78), 40, 0), lens ? 'ξ(1 − s) = ξ(s)' : 'u ↔ 1 − u', 'c-ik');
      N('gp', off(arcAt(AZ + PI / 2, 0.3), 30, 0), 'Γ₊', 'c-vi');
      N('gm', off(arcAt(AZ - PI / 2, 0.3), -30, 0), 'Γ₋', 'c-vi');
      const k = g.st ? g.k : g.cur;
      N('now', off(crestOf(k), 34, 16), g.st ? gText(g.st) : gText(ZEROS[Math.min(k, 5)]), 'c-am');
    }
    if (s === 'ramp') {
      const g = m.ramp,
        rw = 2 * wLam(0.5, g.lam);
      N('r0', off([0, 0, -1], 0, -16), '0', 'c-vi');
      N('r1', off([0, 0, 1], 0, 16), '1', 'c-vi');
      if (g.lam < 0.99) N('crease', off(scale(RIGHT0, -rw), -30, -18), g.lamQ ? `Δw′ = ${fstr(jumpOf(g.lamQ))}` : `Δw′ ${approx(-2 * (1 - g.lam), 2)}`, 'c-mg');
      if (g.lam > 0.5) N('smooth', off(scale(RIGHT0, -rw), -30, 18), 'Δw′ = 0', 'c-cy');
      if (!tiny) N('dia', off(scale(RIGHT0, -1), -30, 0), (lens ? 'I⁺(0) ∩ I⁻(1)' : '♢') + (g.lam > 0.02 ? ' · Δw′ = −2' : ''), 'c-mg');
      N('kstep', off(onPlate(T_MAX, 1), 6, 14), lens ? 'ψ · 1[x ≥ n]' : '1[t ≥ 1]', 'c-mg');
      N('kramp', off(onPlate(T_MAX, T_MAX - 1), 6, 14), lens ? 'U · (x/n − 1)₊' : '(t − 1)₊', 'c-cy');
      if (!tiny) N('kn', off(onPlate(1, 0), 0, -16), lens ? 'x = n' : 't = 1', 'c-ik');
      N('now', off(scale(RIGHT0, rw), 30, 14), lamText(g), 'c-am');
    }
    if (s === 'gram') {
      const g = m.gram,
        { A, B, C } = g.frame,
        st = g.st;
      const named = (i, x) => (st ? `${x} = ${st.names[i]}` : x);
      N('ta', offOut(W3(A), W3(C0), 26), named(0, 'a'), 'c-cy');
      N('tb', offOut(W3(B), W3(C0), 26), named(1, 'b'), 'c-cy');
      N('det', off(W3(scale(add(add(A, B), C), 0.5)), 0, 0), st ? `detGram3 = ${fstr(st.value)}` : `detGram3 ${approx(g.det, 3)}`, 'c-vi');
      if (!tiny) N('had', off(W3([1, 1, 1]), 30, 10), L('阿达马 ≤ 1', 'Hadamard ≤ 1'), 'c-ik');
      if (g.hFloor < 0.97 || (st && st.key === 'ortho')) {
        const label = !st
          ? L('插值参考面', 'interpolated reference')
          : st.det > 0n
            ? (lens ? `N ≥ 1 · N/P ≥ ${fstr(st.floor)}` : `${L('地板', 'floor')} ${fstr(st.floor)} · N ≥ 1`)
            : `N = 0 · ${L('参考值', 'reference')} ${fstr(st.floor)}`;
        N('floor', off(W3([0, -0.62, Math.min(g.hFloor, 0.98)]), -40, 0), label, 'c-cy');
      }
      N('now', offOut(W3(C), W3(C0), 30, [0, 12]), named(2, 'c'), 'c-am');
    }
    if (s === 'seesaw') {
      const g = m.seesaw,
        e = g.exact,
        L0 = flareLen(g.shareEnd);
      N('end0', off(add([0, 0, -1], scale(flareDir(false), L0)), 34, -4), e ? `X/m = ${fstr(e.end)}` : `X/m ${approx(g.end, 2)}`, 'c-mg');
      if (!tiny) N('end1', off(add([0, 0, 1], scale(flareDir(true), L0)), 34, 4), e ? `X/m = ${fstr(e.end)}` : `X/m ${approx(g.end, 2)}`, 'c-mg');
      N('tot', off(arcAt(AZC, 0.5, 0.014 + g.gap), 56, 0), e ? `${fstr(e.total)} ${isZero(e.excess) ? '=' : '>'} 2√${g.X}` : `X/m + m ${approx(g.total, 2)}`, 'c-cy');
      if (!tiny) N('rung', off(arcAt(AZC, 0.68, 0.014 + g.gap), 56, 0), lens ? L('分母曲率 · m 根', 'denominator curvature · m rungs') : L('m 根横档', 'm rungs'), 'c-vi');
      N('bend', off(beamEnd(g.tilt, -1), -10, -20), 'X/m', 'c-mg');
      if (!tiny) N('p-end', off(onSee(0, Math.log2(g.X)), -14, 10), 'X/m', 'c-mg');
      if (!tiny) N('p-mid', off(onSee(SP_W, SP_W), 10, 10), 'm', 'c-vi');
      N('p-floor', off(onSee(SP_W, Math.log2(2 * g.root)), 30, -8), `2√X = ${2 * g.root}`, 'c-cy');
      N('now', off(beamEnd(g.tilt, 1), 20, -22), e ? `m = ${e.m}${e.m === g.root ? ' = √X' : ''}` : mText(g), 'c-am');
    }
    if (s === 'tear') {
      const g = m.tear,
        st = g.st;
      N('up', off(tipOf(g.lp), 40, 6), st ? `X<sup>1/2+δ</sup> = ${st.up.text}` : `X<sup>1/2+δ</sup> ${approx(g.up, 2)}`, 'c-mg');
      N('dn', off(tipOf(g.lm), -48, 0), st ? `X<sup>1/2−δ</sup> = ${st.dn.text}` : `X<sup>1/2−δ</sup> ${approx(g.dn, 2)}`, 'c-vi');
      if (g.lp - g.lm > 0.12) N('gap', off(tipOf((g.lp + g.lm) / 2), -40, 0), st ? `Δ = ${st.gapText}` : `Δ ${approx(g.gap, 2)}`, 'c-mg');
      if (!tiny) N('ghost', off([0, 0, 1], 44, -4), 'δ = 0 · 8 = 8', 'c-cy');
      N('dial', off(onDial(1.32, -PI / 2), 0, -14), g.lamMin === 0 ? 'λ<sub>min</sub> = 0' : `λ<sub>min</sub> ${approx(g.lamMin, 4)}`, 'c-cy');
      if (!tiny && g.delta > 0) N('uo', off(onDial(dialRho(g.pair.rOut), DIAL_ANG * g.pair.theta), 18, 10), 'u₊', 'c-mg');
      if (!tiny && g.delta > 0) N('ui', off(onDial(dialRho(g.pair.rIn), -DIAL_ANG * g.pair.theta), -18, -8), 'u₋', 'c-vi');
      N('now', off(tipOf(g.lp), 34, -18), deltaText(g), 'c-am');
    }
  }
  /** A relation and its digits stay on one line. */
  const kept = (html) => html.replace(/(?:&lt;|[=≈≥]) −?\d[\d./]*/g, '<span class="nb">$&</span>').replace(/‖/g, '<span class="nm">$&</span>');
  const ACTS = {
    waist: ['下一个零点 ▸', 'Next zero ▸'],
    ramp: ['λ：0 ↔ 1', 'λ: 0 ↔ 1'],
    gram: ['下一组 ▸', 'Next triple ▸'],
    seesaw: ['平衡 m = √X', 'Balance m = √X'],
    tear: ['下一个 δ ▸', 'Next δ ▸']
  };
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const b = $('stageAct'),
      html = L(...ACTS[state.scene]);
    b.hidden = TRV.still;
    if (b.innerHTML !== html) b.innerHTML = html;
  }
  /** The pixel radius of the amber halo that stands in for the handle on a still. */
  const HALO_R = 11;
  // labels keep near their anchors and stay off the title, the buttons, the legend, the handle and each other; on a
  // still the handle is hidden and they stay off the halo round the current point q (canvas pixels) instead
  function fitLabels(q) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('legend'), $('stageAct'), handle].filter((el) => !el.hidden && el.getClientRects().length).map((el) => el.getBoundingClientRect());
    if (TRV.still && q) {
      // the halo is a torus of radius HALO_R and tube 0.28 HALO_R facing the viewer: its outer edge, in a square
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
  const rim = (c, r, n = 16) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), 0]));
  const ball = (c, r) => [...rim(c, r, 12), ...range(12).map((k) => add(c, [r * cs((TAU * k) / 12), 0, r * sn((TAU * k) / 12)])), ...range(12).map((k) => add(c, [0, r * cs((TAU * k) / 12), r * sn((TAU * k) / 12)]))];
  const SIDE = {
    waist: () => grow(around(ball(C0, BOWL_R)), 0.06),
    ramp: () => grow(around([...rim(C0, 1, 16), [0, 0, -1.08], [0, 0, 1.08], onPlate(0, 0), onPlate(T_MAX, 0), onPlate(T_MAX, K_MAX), onPlate(0, K_MAX)]), 0.06),
    gram: () => grow(around([...ball(O3, 1.02), ...CUBE.map(W3)]), 0.08),
    seesaw: () => grow(around([...rim(C0, 0.62, 16), [0, 0, -1.12], [0, 0, 1.12], beamEnd(0.38, -1), beamEnd(-0.38, -1), beamEnd(0.38, 1), beamEnd(-0.38, 1), [0, 0, BEAM_Z - 0.18], add([0, 0, 1], scale(flareDir(true), 0.82)), add([0, 0, -1], scale(flareDir(false), 0.82)), onSee(0, 0), onSee(SP_W, 0), onSee(SP_W, SP_H), onSee(0, SP_H)]), 0.06),
    tear: () => grow(around([...rim(C0, 0.62, 16), [0, 0, -1.08], [0, 0, 1.95], ...range(12).map((k) => onDial(1.32, (TAU * k) / 12, 0))]), 0.06)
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

  /* ---------- the stage ---------- */
  /** The world point of the amber mark for a rail value v of the present scene. */
  function handleWorld(v) {
    const m = compute({ ...state, at: { ...state.at, [state.scene]: v } });
    switch (state.scene) {
      case 'waist': {
        const g = m.waist;
        return g.f ? add(scale(crestOf(g.k), 1 - g.f), scale(crestOf(Math.min(g.k + 1, 5)), g.f)) : crestOf(g.k);
      }
      case 'ramp':
        return scale(RIGHT0, 2 * wLam(0.5, m.ramp.lam) + 0.012);
      case 'gram':
        return W3(m.gram.frame.C);
      case 'seesaw':
        return beamEnd(m.seesaw.tilt, 1);
      default:
        return tipOf(m.tear.lp);
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawWaist(m, w.waist);
    drawRamp(m, w.ramp);
    drawGram(m, w.gram);
    drawSeesaw(m, w.seesaw);
    drawTear(m, w.tear);
    const here = handleWorld(state.at[state.scene]);
    sc.bead(here, { color: P.amber, r: 6.4, key: 'current' });
    // a still has no handle button: an amber ring round the point takes its place
    if (TRV.still) sc.ring(add(here, scale(cam.D, 0.16)), { color: P.amber, r: HALO_R, normal: cam.D, key: 'halo' });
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
  /** Legend entries laid out in rows of the given width: [[[colour, label, kind, x], …], …]. */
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
  /** The top of the y range that leaves the legend rows in open headroom above the highest mark (log10 when logY). */
  function headroom(cv, pad, rows, lo, hi, logY) {
    const ih = Math.max(1, cv.clientHeight - pad[2] - pad[3]),
      need = 9 + ROW * (rows - 1) + 22,
      share = clamp(need / ih, 0.3, 0.75);
    if (logY) {
      const a = Math.log10(lo),
        b = Math.log10(hi);
      return 10 ** (a + (b - a) / (1 - share));
    }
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
          ctx.arc(x + 7, y, 4, 0, TAU);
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
  /** The pads of one plot or of two side by side (left [l, r, t, b], right …) on a strip canvas. */
  function panels(cv) {
    const W = cv.clientWidth;
    if (W < 440) return { one: [46, 14, 10, 22] };
    const cut = Math.round(W * 0.56);
    return { left: [46, W - cut + 12, 10, 22], right: [cut + 46, 14, 10, 22] };
  }
  /** One strip plot: the legend items, the ranges and the drawing. */
  function strip(cv, pad, items, x, lo, hi, axesOpt, draw, o = {}) {
    const rows = legendRows(cv, items, cv.clientWidth - pad[0] - pad[1] - 12);
    const g = kit.plot(cv, { x, y: [lo, headroom(cv, pad, rows.length, lo, hi, o.logY)], pad, logX: o.logX, logY: o.logY, clear: o.clear });
    g.axes(axesOpt);
    draw(g);
    drawLegend(g, rows);
  }
  /** The current marker of a strip: an ink ring (amber stays on the stage handle). */
  const nowDot = (g, x, y) => g.dot(x, y, P.ink, 5, { ring: true, width: 2 });
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot'),
      s = state.scene;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const pp = panels(cv),
      main = pp.one || pp.left,
      side = pp.right;
    if (s === 'waist') {
      const g0 = m.waist,
        cur = g0.st ? g0.k : g0.cur;
      $('plotTitle').textContent = L('母线 w₊(u) 关于 u = 1/2 对称；每个零点的凯莱模在 σ = 1/2 处恰为 1', 'The generator w₊(u) is symmetric about u = 1/2; the Cayley norm of every zero is exactly 1 at σ = 1/2');
      $('plotMeta').textContent = g0.st ? gText(g0.st) : '…';
      const cayPlot = (pad, clear) =>
        strip(cv, pad, [[P.cyan, L('‖(σ + iγₙ − 1)/(σ + iγₙ)‖，n = 1 … 6', '‖(σ + iγₙ − 1)/(σ + iγₙ)‖, n = 1 … 6')], [P.ink, L('当前零点', 'current zero'), 'ring']], [0, 1], 0.9968, 1.0028, { xTicks: [[0, '0'], [0.5, 'σ = 1/2'], [1, '1']], yTicks: [[0.998, '0.998'], [1, '1'], [1.002, '1.002']] }, (g) => {
          g.hline(1, P.dim, { dash: [2, 3] });
          g.vline(0.5, P.dim, { dash: [3, 3] });
          ZEROS.forEach((z, k) => g.line(sample(60, (t) => [t, cayNorm(t, z.g)]), P.cyan, { width: k === cur ? 2.2 : 1.2, alpha: k === cur ? 1 : 0.45 }));
          for (const z of ZEROS) g.dot(0.5, z.norm, P.cyan, 2.6);
          nowDot(g, 0.5, 1);
        }, { clear });
      if (side) {
        strip(cv, main, [[P.violet, 'w₊(u)'], [P.cyan, 'w₊(1 − u)', 'dash']], [0, 1], 0, 0.235, { xTicks: [[0, '0'], [0.5, 'u = 1/2'], [1, '1']], yTicks: [[0, '0'], [W_HALF, '0.2071']] }, (g) => {
          g.vline(0.5, P.dim, { dash: [3, 3] });
          g.line(sample(120, (u) => [u, wPlus(u)]), P.violet, { width: 2.4 });
          g.line(sample(120, (u) => [u, wPlus(1 - u)]), P.cyan, { width: 1.4, dash: [5, 4] });
          g.line([[0.38, W_HALF], [0.62, W_HALF]], P.cyan, { width: 1.4 });
          g.dot(0, 0, P.violet, 3.4);
          g.dot(1, 0, P.violet, 3.4);
        });
        cayPlot(side, false);
      } else cayPlot(main);
    } else if (s === 'ramp') {
      const g0 = m.ramp,
        lam = g0.lam;
      $('plotTitle').innerHTML = L('G<sub>λ</sub>(x)/√x = ((1 − λ)(ψ(x) − x) + λU(x))/√x：阶梯在素数幂处跳 log p，斜坡连续', 'G<sub>λ</sub>(x)/√x = ((1 − λ)(ψ(x) − x) + λU(x))/√x: the staircase jumps by log p at prime powers, the ramp is continuous');
      $('plotMeta').textContent = g0.lamQ ? `Δw′(1/2) = ${fstr(jumpOf(g0.lamQ))}` : '…';
      strip(cv, main, [[P.magenta, '(ψ(x) − x)/√x'], [P.cyan, 'U(x)/√x'], [P.ink, L('λ 处', 'at λ')]], [2, X_PLOT], -1.7, 1.7, { xTicks: [2, 40, 80, 120, 160].map((x) => [x, String(x)]), yTicks: [[-1, '−1'], [0, '0'], [1, '1']] }, (g) => {
        g.hline(0, P.dim, { dash: [2, 3] });
        const ptsAt = (l) => XS_PLOT.map((x) => [x, residual(x, l) / Math.sqrt(x)]);
        g.line(ptsAt(0), P.magenta, { width: 1.1, alpha: 0.4 });
        g.line(ptsAt(1), P.cyan, { width: 1.4, alpha: 0.55 });
        g.line(ptsAt(lam), P.ink, { width: 1.8 });
      });
      if (side)
        strip(cv, side, [[P.magenta, 'Δw′(1/2) = −2(1 − λ)'], [P.ink, L('当前 λ', 'current λ'), 'ring']], [0, 1], -2.1, 0.15, { xTicks: [[0, '0'], [0.5, '1/2'], [1, 'λ = 1']], yTicks: [[-2, '−2'], [-1, '−1'], [0, '0']] }, (g) => {
          g.hline(0, P.cyan, { dash: [3, 3], alpha: 0.8 });
          g.line([[0, -2], [1, 0]], P.magenta, { width: 2 });
          for (const q of LAMBDAS) g.dot(fval(q), fval(jumpOf(q)), P.magenta, 3);
          nowDot(g, lam, -2 * (1 - lam));
        }, { clear: false });
    } else if (s === 'gram') {
      const g0 = m.gram;
      $('plotTitle').textContent = L('五个三元组的 detGram3：在整性地板与阿达马上界 1 之间，或者恰为 0', 'detGram3 of the five triples: between the integer floor and the Hadamard bound 1, or exactly 0');
      $('plotMeta').textContent = g0.st ? `detGram3 = ${fstr(g0.st.value)}` : '…';
      strip(cv, main, [[P.violet, 'detGram3', 'box'], [P.cyan, L('地板', 'floor'), 'dash'], [P.ink, L('上界 1', 'bound 1')]], [-0.6, GRAM_LAST + 0.6], 0, 1.05, { xTicks: GRAM.map((r) => [r.k, L(...r.short)]), yTicks: [[0, '0'], [0.25, '1/4'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.hline(1, P.ink, { width: 1.4 });
        for (const r of GRAM) {
          const now = g0.st && g0.st.k === r.k;
          g.rect(r.k - 0.3, 0, r.k + 0.3, fval(r.value), P.violet, { alpha: now ? 0.75 : 0.4, stroke: now ? P.ink : P.violet, strokeAlpha: now ? 1 : 0.6, width: now ? 2 : 1 });
          if (r.det !== 0n) g.line([[r.k - 0.38, fval(r.floor)], [r.k + 0.38, fval(r.floor)]], P.cyan, { width: 1.8, dash: [4, 3] });
        }
      });
      if (side) {
        const list = [...WITNESS.map((w) => ({ label: String(w.N), ad: w })), ...(g0.st && g0.st.adelic ? [{ label: fstr(g0.st.value), ad: g0.st.adelic, now: true }] : [])];
        strip(cv, side, [[P.cyan, 'log₂|N|', 'box'], [P.magenta, 'log₂|N|ₚ', 'box'], [P.ink, L('和为 0', 'sum 0'), 'dot']], [-0.6, list.length - 0.4], -8.5, 8.5, { xTicks: list.map((e, i) => [i, e.label]), yTicks: [[-8, '−8'], [0, '0'], [8, '8']] }, (g) => {
          g.hline(0, P.dim, { dash: [2, 3] });
          list.forEach((e, i) => {
            const up = Math.log2(fval(e.ad.real));
            g.rect(i - 0.28, 0, i + 0.28, up, P.cyan, { alpha: e.now ? 0.75 : 0.45, stroke: e.now ? P.ink : undefined, width: e.now ? 2 : 1 });
            let y = up;
            for (const part of e.ad.parts) {
              const d = Math.log2(fval(part.value));
              g.rect(i - 0.2, y, i + 0.2, y + d, P.magenta, { alpha: 0.6 });
              y += d;
            }
            g.dot(i, y, P.ink, 3);
          });
        }, { clear: false });
      }
    } else if (s === 'seesaw') {
      const g0 = m.seesaw,
        X = g0.X;
      $('plotTitle').textContent = L(`拉锯 X/m 与 m（X = ${X}）：总和 X/m + m 在 m = √X = ${g0.root} 取到最小值 2√X = ${2 * g0.root}`, `The seesaw X/m and m (X = ${X}): the total X/m + m takes its least value 2√X = ${2 * g0.root} at m = √X = ${g0.root}`);
      $('plotMeta').textContent = g0.exact ? `${fstr(g0.exact.end)} + ${g0.exact.m} = ${fstr(g0.exact.total)}` : '…';
      const ms = sample(120, (t) => 2 ** (t * M_MAX_EXP));
      strip(cv, main, [[P.magenta, 'X/m'], [P.violet, 'm'], [P.cyan, 'X/m + m'], [P.cyan, '2√X', 'dash'], [P.ink, L('当前 m', 'current m'), 'ring']], [1, 64], 0.9, 130, { xTicks: [1, 2, 4, 8, 16, 32, 64].map((v) => [v, String(v)]), yTicks: [[1, '1'], [10, '10'], [100, '100']] }, (g) => {
        g.hline(2 * g0.root, P.cyan, { dash: [4, 3], alpha: 0.85 });
        g.vline(g0.root, P.dim, { dash: [3, 3] });
        g.line(ms.map((v) => [v, X / v]), P.magenta, { width: 1.8 });
        g.line(ms.map((v) => [v, v]), P.violet, { width: 1.8 });
        g.line(ms.map((v) => [v, X / v + v]), P.cyan, { width: 2.2 });
        for (const r of SEESAW.find((e) => e.X === X).rows) g.dot(r.m, fval(r.total), P.cyan, 2.8);
        nowDot(g, g0.m, g0.total);
      }, { logX: true, logY: true });
    } else {
      const g0 = m.tear;
      $('plotTitle').innerHTML = L('X = 64：两支 X<sup>1/2 ± δ</sup> 随 δ 分开；幂和托普利茨矩阵的 λ<sub>min</sub> 只在 δ = 0 不为负', 'X = 64: the branches X<sup>1/2 ± δ</sup> part as δ grows; the λ<sub>min</sub> of the power-sum Toeplitz matrix is negative except at δ = 0');
      $('plotMeta').textContent = g0.st ? `δ = ${fstr(g0.st.delta)}` : '…';
      const ds = sample(80, (t) => t / 3);
      strip(cv, main, [[P.magenta, 'X^(1/2+δ)'], [P.violet, 'X^(1/2−δ)'], [P.ink, 'Δ', 'dash']], [0, 1 / 3], 0, 34, { xTicks: [[0, '0'], [1 / 12, '1/12'], [1 / 6, '1/6'], [1 / 4, '1/4'], [1 / 3, '1/3']], yTicks: [[0, '0'], [8, '8'], [16, '16'], [32, '32']] }, (g) => {
        g.hline(8, P.cyan, { dash: [3, 3], alpha: 0.7 });
        g.line(ds.map((d) => [d, TEAR_X ** (0.5 + d)]), P.magenta, { width: 2 });
        g.line(ds.map((d) => [d, TEAR_X ** (0.5 - d)]), P.violet, { width: 2 });
        g.line(ds.map((d) => [d, TEAR_X ** (0.5 + d) - TEAR_X ** (0.5 - d)]), P.ink, { width: 1.4, dash: [4, 3] });
        g.vline(g0.delta, P.ink, { width: 1.2, alpha: 0.7 });
        nowDot(g, g0.delta, g0.up);
        nowDot(g, g0.delta, g0.dn);
      });
      if (side)
        strip(cv, side, [[P.cyan, 'λ_min(T)'], [P.ink, L('当前 δ', 'current δ'), 'ring']], [0, 1 / 3], -0.6, 0.08, { xTicks: [[0, '0'], [1 / 6, '1/6'], [1 / 3, '1/3']], yTicks: [[-0.5, '−0.5'], [0, '0']] }, (g) => {
          g.hline(0, P.dim, { dash: [2, 3] });
          g.line(TOEPLITZ_CURVE, P.cyan, { width: 2 });
          for (const t of TEAR) g.dot(t.k / 12, t.lamMin, P.cyan, 2.8);
          nowDot(g, g0.delta, g0.lamMin);
        }, { clear: false });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'waist':
        return L(`s = σ + iγ ≠ 0 时 ‖(s − 1)/s‖² = 1 + (1 − 2σ)/(σ² + γ²)：σ = 1/2 时恰为 1，σ < 1/2 在圆外，σ > 1/2 在圆内。沿 Γ₊ 出去再沿 Γ₋ 回来，u 的边差之和 = ${fstr(LOOP.closed)}。`, `For s = σ + iγ ≠ 0, ‖(s − 1)/s‖² = 1 + (1 − 2σ)/(σ² + γ²): exactly 1 at σ = 1/2, outside the circle for σ < 1/2 and inside for σ > 1/2. Out along Γ₊ and back along Γ₋, the edge differences of u add up to ${fstr(LOOP.closed)}.`);
      case 'ramp':
        return L('U(x) = Σ<sub>n ≤ x</sub> Λ(n)(x/n − 1) − x log x + (1 + γ)x：每个素数幂的权 (x/n − 1)₊ 非负，在 x = n 连续；ψ(x) 的权 1[x ≥ n] 在那里跳 1。', 'U(x) = Σ<sub>n ≤ x</sub> Λ(n)(x/n − 1) − x log x + (1 + γ)x: every prime power carries the weight (x/n − 1)₊, nonnegative and continuous at x = n; ψ(x) carries 1[x ≥ n], which jumps by 1 there.');
      case 'gram':
        return L(`κ(1, pHalf) = 1/2 是 kappaJetAt(1) = ${tuple(JET1)} 的常数项，κ(1, 1 + 2i) = 1/5 是 kappaJetAt(2) = ${tuple(JET2)} 的常数项。`, `κ(1, pHalf) = 1/2 is the constant term of kappaJetAt(1) = ${tuple(JET1)}, and κ(1, 1 + 2i) = 1/5 that of kappaJetAt(2) = ${tuple(JET2)}.`);
      case 'seesaw':
        return L('(X/m + m)² − 4X = (X/m − m)²：两边按分数精确计算，所得共同值在 X/m = m 时为零，其余情况为正。', '(X/m + m)² − 4X = (X/m − m)²: both sides have the same exact fractional value. It is zero at X/m = m and positive elsewhere.');
      default:
        return L('零点 ρ、1 − ρ̄、ρ̄、1 − ρ 的凯莱像 u、1/ū、ū、1/u 在 z ↦ 1/z̄ 下封闭；幂和 p(k) = 4 cosh(ka) cos(kθ)，a = log‖u‖。', 'The Cayley images u, 1/ū, ū and 1/u of the zeros ρ, 1 − ρ̄, ρ̄ and 1 − ρ are closed under z ↦ 1/z̄; the power sums are p(k) = 4 cosh(ka) cos(kθ) with a = log‖u‖.');
    }
  }
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      gw = m.waist,
      gr = m.ramp,
      gg = m.gram,
      gs = m.seesaw,
      gt = m.tear;
    const key = {
      waist: gw.st ? `‖(ρ${subN(gw.st.n)} − 1)/ρ${subN(gw.st.n)}‖ = 1 · w₊′(1/2) = 0` : '…',
      ramp: gr.lamQ ? `Δw′(1/2) = ${fstr(jumpOf(gr.lamQ))}` : '…',
      gram: gg.st ? `detGram3 = ${fstr(gg.st.value)} ${gg.st.det === 0n ? '' : `≥ ${fstr(gg.st.floor)}`}`.trim() : '…',
      seesaw: gs.exact ? `${fstr(gs.exact.end)} + ${gs.exact.m} = ${fstr(gs.exact.total)} ${isZero(gs.exact.excess) ? '=' : '>'} 2√${gs.X}` : '…',
      tear: gt.st ? `${gt.st.up.text} − ${gt.st.dn.text} = ${gt.st.gapText}` : '…'
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roWaist', gw.st ? `${gText(gw.st)} · ‖(ρ − 1)/ρ‖ = 1 · w₊′(1/2) = 0` : L('换零点中', 'changing zero'));
    put('roRamp', gr.lamQ ? `λ = ${fstr(gr.lamQ)} · ${fstr(jumpOf(gr.lamQ))} · (1 − λ)·log p = ${fstr(minus(ONE, gr.lamQ))}·log p` : lamText(gr));
    put('roGram', gg.st ? `${fstr(gg.st.value)} · ${gg.st.det === 0n ? L('det G = 0，地板不适用', 'det G = 0, no floor') : fstr(gg.st.floor)} · 1` : `${approx(gg.det, 3)}`);
    put('roSeesaw', gs.exact ? `X = ${gs.X} · m = ${gs.exact.m} · ${fstr(gs.exact.total)} vs ${2 * gs.root}` : `X = ${gs.X} · ${mText(gs)}`);
    put('roTear', gt.st ? `δ = ${fstr(gt.st.delta)} · ${gt.st.gapText} · ${gt.st.lamMin === 0 ? '= 0' : approx(gt.st.lamMin, 4)}` : deltaText(gt));
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      waist: ['‖(ρ − 1)/ρ‖', gw.st ? '1' : '…'],
      ramp: ['Δw′', gr.lamQ ? fstr(jumpOf(gr.lamQ)) : '…'],
      gram: ['detGram3', gg.st ? fstr(gg.st.value) : '…'],
      seesaw: ['X/m + m', gs.exact ? fstr(gs.exact.total) : '…'],
      tear: ['Δ', gt.st ? gt.st.gapText : '…']
    }[s];
    put('keyPill', `${pillKey[0]} <strong>${pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      waist: 'ξ(1 − s) = ξ(s) · ξ(0) = ξ(1) = 1/2 · ‖(s − 1)/s‖ = 1 ⇔ Re s = 1/2',
      ramp: 'G<sub>λ</sub> = (1 − λ)(ψ(x) − x) + λU(x) · w<sub>λ</sub> = (1 − λ)·min(u, 1 − u) + λw₊ · Δw′(1/2) = −2(1 − λ)',
      gram: 'detGram3 = det G/(‖a‖²‖b‖²‖c‖²) · det G ∈ ℤ · |x| · ∏<sub>p</sub> |x|<sub>p</sub> = 1',
      seesaw: 'X/m + m − 2√X = (√(X/m) − √m)² ≥ 0',
      tear: 'X<sup>1/2 ± δ</sup> · p(k) = 4 cosh(ka) cos(kθ) · T = [p(j − k)], 96 × 96'
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    zeroChips.set(gw.st ? String(gw.k) : null, true);
    lamChips.set(gr.lamQ ? String(gr.k) : null, true);
    gramChips.set(gg.st ? String(gg.k) : null, true);
    xChips.set(String(state.X), true);
    deltaChips.set(gt.st ? String(gt.k) : null, true);
  }
  let syncNotes = null;
  const paint = kit.painter(() => {
    const m = calc();
    hud(m);
    if (syncNotes) syncNotes(m);
    TRV.hudFit();
    drawStage(m);
    readings(m);
    drawPlots(m);
  }, [stage, $('plot')]);

  /* ---------- the rail ---------- */
  const playBtn = $('playBtn');
  let stopAt = null;
  const rail = () => RAILS[state.scene];
  function settled(v) {
    const back = Math.round(v);
    return abs(v - back) < TINY ? back : v;
  }
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.waist.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: RAILS.waist.max,
    t: STILL.waist,
    format: (t) => {
      const v = settled(t),
        sc0 = state.scene,
        max = RAILS[sc0].max,
        { k, f } = split(v, max);
      switch (sc0) {
        case 'waist':
          return f > 0 ? `γ${subN(k + 1)} → γ${subN(k + 2)}` : `ρ${subN(k + 1)} · γ${subN(k + 1)} ${approx(GAMMA[k], 2)}`;
        case 'ramp':
          return f > 0 ? `λ ${approx(v / 4, 2)}` : `λ = ${fstr(LAMBDAS[k])}`;
        case 'gram':
          return f > 0 ? `${L(...GRAM[k].short)} → ${L(...GRAM[k + 1].short)}` : L(...GRAM[k].short);
        case 'seesaw': {
          const mm = 2 ** v,
            root = rootOf(state.X);
          return abs(mm - root) < 0.000001 ? `m = ${root} = √X` : f > 0 ? `m ${approx(mm, 2)}` : `m = ${2 ** k}`;
        }
        default:
          return f > 0 ? `δ ${approx(v / 12, 3)}` : `δ = ${fstr(TEAR[k].delta)}`;
      }
    },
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
  const zeroChips = kit.chips($('zeroChips'), 'zr', (v) => steer('waist', () => clock.set(Number(v))));
  const lamChips = kit.chips($('lamChips'), 'lm', (v) => steer('ramp', () => clock.set(Number(v))));
  const gramChips = kit.chips($('gramChips'), 'gr', (v) => steer('gram', () => clock.set(Number(v))));
  const xChips = kit.chips($('xChips'), 'xs', (v) =>
    steer('seesaw', () => {
      state.X = Number(v);
      paint();
    })
  );
  const deltaChips = kit.chips($('deltaChips'), 'dl', (v) => steer('tear', () => clock.set(Number(v))));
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
  const flipLambda = () => steer('ramp', () => clock.set(state.at.ramp >= 2 ? 0 : 4));
  const balance = () => steer('seesaw', () => clock.set(Math.log2(rootOf(state.X))));
  $('stageAct').addEventListener('click', () => (state.scene === 'ramp' ? flipLambda() : state.scene === 'seesaw' ? balance() : nextStep()));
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
    Object.assign(state, { at: { ...STILL }, X: 64 });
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
  /** For cards other than Gram, the notes describe the destination or nearest station. Gram notes use the live frame. */
  function goalOf(m) {
    const s = state.scene,
      g = m[s],
      moving = s === 'seesaw' ? !g.exact : g.f > 0;
    if (!moving) return m;
    const v = stopAt != null ? stopAt : s === 'seesaw' ? Math.round(state.at.seesaw) : Math.round(state.at[s]);
    return compute({ ...state, at: { ...state.at, [s]: v } });
  }
  function writeNotes(m) {
    const n = noteOf(state.scene === 'gram' ? m : goalOf(m)),
      two = shortNotes() ? n.fig : n.long;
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
  const viewportPoint = (v) => {
    const q = sc.p(handleWorld(v)),
      b = $('cv').getBoundingClientRect();
    return { x: b.left + q[0], y: b.top + q[1] };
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
    const zetaMax = Math.max(...ZEROS.map((z) => z.zeta)),
      cayleyMax = Math.max(...ZEROS.map((z) => abs(z.norm - 1))),
      // the exact identity behind it: (γ² − 1/4)² + γ² = (γ² + 1/4)², checked in floating point
      idMax = Math.max(...ZEROS.map((z) => abs(((z.g * z.g - 0.25) ** 2 + z.g * z.g) / (z.g * z.g + 0.25) ** 2 - 1)));
    const slopeHalf = (wPlus(0.5 + 0.0001) - wPlus(0.5 - 0.0001)) / 0.0002;
    return {
      zetaMax,
      cayleyMax,
      idMax,
      slopeHalf,
      symmetric: sample(40, (u) => abs(wPlus(u) - wPlus(1 - u))).every((d) => d < TINY),
      explicit: EXPLICIT,
      grams: GRAM.map((g) => ({ chip: g.chip, value: g.value, det: g.det, floor: g.floor, agrees: g.agrees, hadamard: g.hadamard, above: g.above })),
      adelicOk: [...WITNESS, ...GRAM.filter((g) => g.adelic).map((g) => g.adelic)].filter((e) => e.ok).length,
      adelicAll: WITNESS.length + GRAM.filter((g) => g.adelic).length,
      hurwitz: [[2, 0, 0, 0], [1, 1, 1, 1], [0, 2, 0, 0]].every((v) => qn2(v) === 4n),
      lps: GRAM[1].a && [GRAM[1].a, GRAM[1].b, GRAM[1].c].every((v) => qn2(v) === 5n && equal(kapQ(Q_ONE, v), frac(1n, 5n))),
      seesaw: SEESAW.map((e) => ({ X: e.X, best: e.best, balance: e.balance, amgm: e.rows.every((r) => r.amgm) && e.balance.amgm })),
      tears: TEAR,
      cube: ETA_CUBE.every(isZero),
      jetOk: jmul(JET1, [whole(2), whole(2), ONE]).every((v, i) => equal(v, i ? ZERO : ONE)),
      coch: COCH
    };
  }
  const BENCH = benchmarks();
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    zeta: () => sci(BENCH.zetaMax),
    cayley: () => sci(BENCH.cayleyMax),
    explicit: () => `${fix(BENCH.explicit.worst * 100, 1)}%`,
    jumps: () => LAMBDAS.map((q) => fstr(jumpOf(q))).join(', '),
    grams: () => BENCH.grams.map((g) => fstr(g.value)).join(', '),
    ints: () => BENCH.grams.map((g) => String(g.det)).join(', '),
    adelic: () => `${BENCH.adelicOk}/${BENCH.adelicAll}`,
    seesaw: () => BENCH.seesaw.map((e) => `${fstr(e.best.total)} · ${2 * rootOf(e.X)}`).join('; '),
    tears: () => BENCH.tears.map((t) => t.gapText).join(', '),
    toeplitz: () => BENCH.tears.map((t) => (t.lamMin === 0 ? '0' : fix(t.lamMin, 4))).join(', ')
  };
  /** The text of the NUM box. */
  function numText(say) {
    const B = BENCH,
      list = (xs) => xs.join(say('、', ', ')),
      C = B.coch;
    const grams = list(B.grams.map((g) => `${say(...g.chip)} ${fstr(g.value)}`)),
      seesaw = list(B.seesaw.map((e) => say(`X = ${e.X} 时站上最小 ${fstr(e.best.total)}（m = ${e.best.m}），m = √X = ${rootOf(e.X)} 时 ${fstr(e.balance.total)} = 2√X`, `X = ${e.X}: least on the stations ${fstr(e.best.total)} (m = ${e.best.m}), and ${fstr(e.balance.total)} = 2√X at m = √X = ${rootOf(e.X)}`))),
      tears = list(B.tears.map((t) => `δ = ${fstr(t.delta)}: ${t.up.text} − ${t.dn.text} = ${t.gapText}, ‖u₊‖ ${approx(t.rOut, 6)}, λ_min ${t.lamMin === 0 ? '= 0' : approx(t.lamMin, 4)}`));
    return say(
      `打开页面时由脚本用整数、分数与浮点现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。零点：用欧拉—麦克劳林求和（N = 30，十个伯努利项），前六个零点的 |ζ(1/2 + iγₙ)| 至多 ${sci(B.zetaMax)}；凯莱模与 1 之差至多 ${sci(B.cayleyMax)}，恒等式 (γ² − 1/4)² + γ² = (γ² + 1/4)² 的浮点偏差至多 ${sci(B.idMax)}；母线 ${B.symmetric ? '满足' : '不满足'} w₊(1 − u) = w₊(u)，u = 1/2 处差商斜率 ${sci(abs(B.slopeHalf))}。积分显式公式：x ∈ [2, 1000] 的 ${B.explicit.count} 个样本上，U(x) − log 2π + trivialT(log x) 与前六个零点之和 Σ 2√x cos(γ log x)/(1/4 + γ²) 的差，占余下零点质量 (2 + γ − log 4π − Σₙ≤₆ 2/(1/4 + γₙ²))·√x 的比例至多 ${fix(B.explicit.worst * 100, 1)}%（余下零点由冻结定理 riemannHypothesis 保证在临界线上）。格拉姆：${grams}；整数格拉姆行列式 ${list(B.grams.map((g) => String(g.det)))}，与 detGram3 的公式 ${B.grams.every((g) => g.agrees) ? '一致' : '不一致'}，都 ${B.grams.every((g) => g.hadamard) ? '≤ 1' : '有 > 1'}，非零者都 ${B.grams.every((g) => g.above) ? '≥ 地板' : '有低于地板'}；赫维茨三个加倍坐标的范数平方 ${B.hurwitz ? '都是 4' : '不符'}，LPS 三个生成元 ${B.lps ? '范数 5、κ(1, g) = 1/5' : '不符'}；乘积公式在 6、15、30、42、210 与四个非零 detGram3 上成立 ${B.adelicOk}/${B.adelicAll}。kappaJetAt(1) = ${tuple(JET1)}${B.jetOk ? '，与 ⟨2, 2, 1⟩ 相乘得 1' : ''}，kappaJetAt(2) = ${tuple(JET2)}，η³ ${B.cube ? '= 0' : '≠ 0'}。拉锯：${seesaw}；(X/m + m)² − 4X = (X/m − m)² 在全部站上 ${B.seesaw.every((e) => e.amgm) ? '成立' : '不成立'}。撕裂（X = 64，γ₁，96 × 96）：${tears}。四点上的 d₂(d₁e) 在 ${C.quads} 个四元组上非零 ${C.d2d1} 处，以 base = 0 的锥还原 F = d₁e₀ 时不符 ${C.coneBad} 处，改动一面后 d₂ 非零 ${C.broken} 处，闭链 0 → 1 → 2 → 3 → 0 上 d₀f 之和 ${C.loop}。数值演示，不是证明。`,
      `Computed in integers, fractions and floating point by the script when the page opens, single instances of the theorems and literature results above; it does not check their hypotheses. Zeros: by Euler–Maclaurin summation (N = 30, ten Bernoulli terms), |ζ(1/2 + iγₙ)| of the first six zeros is at most ${sci(B.zetaMax)}; the Cayley norms differ from 1 by at most ${sci(B.cayleyMax)}, and the identity (γ² − 1/4)² + γ² = (γ² + 1/4)² is off by at most ${sci(B.idMax)} in floating point; the generator ${B.symmetric ? 'satisfies' : 'fails'} w₊(1 − u) = w₊(u), with a difference slope of ${sci(abs(B.slopeHalf))} at u = 1/2. The integrated explicit formula: on ${B.explicit.count} samples of x ∈ [2, 1000], U(x) − log 2π + trivialT(log x) differs from the sum Σ 2√x cos(γ log x)/(1/4 + γ²) of the first six zeros by at most ${fix(B.explicit.worst * 100, 1)}% of the remaining zero mass (2 + γ − log 4π − Σₙ≤₆ 2/(1/4 + γₙ²))·√x (with the remaining zeros on the critical line by the frozen theorem riemannHypothesis). Gram: ${grams}; the integer Gram determinants are ${list(B.grams.map((g) => String(g.det)))}, ${B.grams.every((g) => g.agrees) ? 'agreeing' : 'disagreeing'} with the formula for detGram3, all ${B.grams.every((g) => g.hadamard) ? '≤ 1' : 'not ≤ 1'}, and the nonzero ones ${B.grams.every((g) => g.above) ? 'all on or above their floor' : 'not all above their floor'}; the three doubled Hurwitz coordinates ${B.hurwitz ? 'all have squared norm 4' : 'disagree'}, the three LPS generators ${B.lps ? 'have norm 5 and κ(1, g) = 1/5' : 'disagree'}; the product formula holds for 6, 15, 30, 42, 210 and the four nonzero values of detGram3, ${B.adelicOk}/${B.adelicAll}. kappaJetAt(1) = ${tuple(JET1)}${B.jetOk ? ', which times ⟨2, 2, 1⟩ is 1' : ''}, kappaJetAt(2) = ${tuple(JET2)}, η³ ${B.cube ? '= 0' : '≠ 0'}. The seesaw: ${seesaw}; (X/m + m)² − 4X = (X/m − m)² ${B.seesaw.every((e) => e.amgm) ? 'holds' : 'fails'} at every station. The tear (X = 64, γ₁, 96 × 96): ${tears}. On four points d₂(d₁e) is nonzero on ${C.d2d1} of ${C.quads} quadruples, the cone from base 0 rebuilds F = d₁e₀ with ${C.coneBad} failures, after one face is changed d₂ is nonzero on ${C.broken} quadruples, and along the closed chain 0 → 1 → 2 → 3 → 0 the sum of d₀f is ${C.loop}. A numerical illustration, not a proof.`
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

  /* ---------- probe, cover, start ---------- */
  /** Big integers as strings, so that the probe survives JSON. */
  const plain = (x) => JSON.parse(JSON.stringify(x, bigText));
  const snapshot = () => {
    const m = calc();
    return plain({
      scene: state.scene,
      at: state.at,
      regime: regimeOf(m),
      lens: state.lens ? 'seesaw2026' : 'omega',
      waist: m.waist.st ? { n: m.waist.st.n, gamma: m.waist.st.g, cayleyNorm: m.waist.st.norm, zetaAbs: m.waist.st.zeta, amplitude: AMP(m.waist.k) } : { moving: true, v: m.waist.v },
      ramp: { lambda: m.ramp.lam, exact: m.ramp.lamQ, jump: m.ramp.lamQ ? jumpOf(m.ramp.lamQ) : null, waistRadius: wLam(0.5, m.ramp.lam), spike: 1 - m.ramp.lam },
      gram: m.gram.st ? { key: m.gram.st.key, names: m.gram.st.names, value: m.gram.st.value, det: m.gram.st.det, floor: m.gram.st.floor, onFloor: m.gram.st.onFloor, float: m.gram.det, hFloor: m.gram.hFloor, frame: m.gram.frame } : { moving: true, float: m.gram.det },
      seesaw: { X: m.seesaw.X, m: m.seesaw.m, exact: m.seesaw.exact ? { m: m.seesaw.exact.m, end: m.seesaw.exact.end, total: m.seesaw.exact.total, excess: m.seesaw.exact.excess } : null, tilt: m.seesaw.tilt, gap: m.seesaw.gap },
      tear: { delta: m.tear.delta, exact: m.tear.st ? { delta: m.tear.st.delta, up: m.tear.st.up.text, dn: m.tear.st.dn.text, gap: m.tear.st.gapText, lp: m.tear.st.lp, lm: m.tear.st.lm } : null, up: m.tear.up, dn: m.tear.dn, rOut: m.tear.pair.rOut, rIn: m.tear.pair.rIn, lamMin: m.tear.lamMin },
      layers: layers(),
      clock: clock.t,
      max: clock.max,
      playing: clock.playing,
      t: clock.t,
      blending: !!(state.from && state.blend < 1),
      camera: { ...sc.cam },
      hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
    });
  };
  const DEBUG = {};
  const getters = {
    preset: () => cards.current || null,
    lens: () => (state.lens ? 'seesaw2026' : 'omega'),
    lang: () => (TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh'),
    camera: () => ({ ...sc.cam, view: state.cam }),
    scene: () => state.scene,
    state: snapshot,
    zeros: () => ZEROS.map((z) => ({ n: z.n, gamma: z.g, cayleyNorm: z.norm, cayleyAngle: z.angle, zetaAbs: z.zeta, amplitude: AMP(z.n - 1) })),
    grams: () => plain(GRAM.map((g) => ({ key: g.key, a: g.a, b: g.b, c: g.c, value: g.value, det: g.det, floor: g.floor, adelic: g.adelic ? { parts: g.adelic.parts, product: g.adelic.product } : null }))),
    witnesses: () => plain(WITNESS.map((w) => ({ N: w.N, parts: w.parts, product: w.product }))),
    seesawTable: () => plain(SEESAW.map((e) => ({ X: e.X, rows: e.rows.map((r) => ({ m: r.m, end: r.end, total: r.total })), best: e.best.total, balance: e.balance.total }))),
    tears: () => plain(TEAR.map((t) => ({ k: t.k, delta: t.delta, up: t.up.value, dn: t.dn.value, upText: t.up.text, dnText: t.dn.text, gapText: t.gapText, lp: t.lp, lm: t.lm, rOut: t.rOut, rIn: t.rIn, theta: t.theta, lamMin: t.lamMin }))),
    explicit: () => ({ ...EXPLICIT, zeroMass: ZERO_MASS, mass6: MASS6 }),
    presets: () => plain(PRESETS),
    /** Viewport coordinates of the amber handle at the rail value v of the present card, for drag targets. */
    dragTarget: () => viewportPoint
  };
  for (const [k, get] of Object.entries(getters)) Object.defineProperty(DEBUG, k, { get, enumerable: true });
  Object.defineProperty(DEBUG, 'snapshot', { value: snapshot, enumerable: true });
  window.ARC_RH_DEBUG = Object.freeze(DEBUG);
  window.TRV_THUMB = () => {
    cards.pick(DEFAULT);
    clock.pause();
    clock.set(STILL.waist);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
