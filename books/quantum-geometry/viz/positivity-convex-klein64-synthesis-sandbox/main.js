/* OMEGA//CONVEX-64 · 正定外凸、黎曼—赫克凸盾、射影常曲率与 Base-64 克莱因穿喉七环总串联 · Positivity and convexity,
   the Hecke–Riemann shield, projective constant curvature and the Base-64 Klein throat (Chapter 39, §39.9)
   World (kit.solid): z up. Five scenes, one per card:
     curv    a patch whose curvature follows the ternary Gram determinant detGram3 of six stops on a dial: the octant
             frame (1), (e1, e1 + e2, e3) (1/2), the frozen triad (1, pHalf, qHalf) (1/4), the doubling triad (a, b, bāb)
             (0, a flat frame), and two counterfactual Gram matrices that no real vectors realize (−1/4 Hermitian,
             −25/27 real symmetric with the eigenvalue −1/3);
     hecke   a spindle whose rings are the bound |λ| ≤ 2√5 on the spin shells j = 0 … 2 of the six rotors of norm 5,
             their eigenvalues computed from the substitution matrices, the critical meridian Re ρ = 1/2 with the
             first zeros of ζ (Riemann–Siegel), and a counterfactual δ > 0 that dents the spindle (MODEL);
     duel    the bottle immersion of the Klein bottle in ℝ³ coloured by its Gaussian curvature K (∫K dA = 0, a neck
             with K < 0, a double curve) against S² with its antipodes glued into ℝP², K ≡ +1;
     klein   the 64 leaves of three midpoint splits of the octant, as integer triples (BigInt), carried through the
             Klein throat U = [b, a, c] of a chosen host leaf twice: polarity +, −, + and detGram3 > 0 throughout;
     wheel   seven rings around the Base-64 engine, each with a miniature, an exact invariant and its Lean anchors.
   The rail is the stop, the spin shell, the walker, the generation or the ring. Fractions are pairs of big integers
   [p, q], q > 0; a number is printed after = only when the printed decimal is the value, after ≈ when it rounds it.
   The drawing uses floating point; the readings use integers and fractions. Read-only probe: window.__viz (also
   window.CONVEX64_DEBUG). */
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
  const mix = (a, b, u) => a.map((x, i) => lerp(x, b[i], u));
  const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const bigText = (_, v) => (typeof v === 'bigint' ? String(v) : v);
  const fmt = (x, d = 4) => (!Number.isFinite(x) ? '∞' : kit.fix(x, d));
  const ZH = (zh) => zh,
    EN = (zh, en) => en;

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
    ONE = whole(1);
  /** The sign of a − b. */
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const sign = (q) => (q[0] > 0n ? 1 : q[0] < 0n ? -1 : 0);
  /** A fraction as a double: its first 64 bits, then the power of two in two steps. */
  const fval = ([p, q]) => {
    if (p === 0n) return 0;
    const a = babs(p),
      shift = q.toString(2).length - a.toString(2).length + 64,
      m = Number(shift >= 0 ? (a << BigInt(shift)) / q : a / (q << BigInt(-shift))),
      half = Math.trunc(shift / 2);
    return (p < 0n ? -m : m) * 2 ** -half * 2 ** (half - shift);
  };
  /** The double x itself: an integer over a power of two. */
  const ratio = (x) => {
    let s = 0n;
    for (; !Number.isInteger(x); s++) x *= 2;
    return frac(BigInt(x), 1n << s);
  };
  const int = (n) => String(n).replace('-', '−');
  const fstr = ([p, q]) => int(p) + (q === 1n ? '' : '/' + q);
  /** A fraction in d decimals, rounded to the nearest: the text, and whether the decimal is the fraction itself. */
  function decimals([p, q], d) {
    const a = babs(p) * 10n ** BigInt(d),
      k = (2n * a + q) / (2n * q),
      s = String(k).padStart(d + 1, '0');
    return { text: (p < 0n && k > 0n ? '−' : '') + s.slice(0, s.length - d) + (d ? '.' + s.slice(s.length - d) : ''), exact: a === k * q };
  }
  const superscript = (n) => String(n).replace('-', '⁻').replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
  const sci = (x, d = 3) => {
    const [m, e] = x.toExponential(d).split('e').map(Number);
    return `${kit.fix(m, d)}×10${superscript(e)}`;
  };
  /* The relation before a printed number, one rule for the whole page: = stands before digits that are the value
     itself; digits that only round the value stand after ≈. A value that is not one of the landmarks 0, 1/2, 1 never
     prints as one of them. */
  const LANDMARKS = [
    [0, ''],
    [0.5, '1/2'],
    [1, '1']
  ];
  /** q: the value as a fraction (or null); x: the value as computed, a double. */
  function rel(q, x, d = 4) {
    if (q && !(abs(fval(q) - x) <= 1e-9 * Math.max(1, abs(x)))) q = null;
    const { text, exact } = q ? decimals(q, d) : { text: fmt(x, d), exact: false };
    if (exact) return `= ${text}`;
    const mark = LANDMARKS.find(([v]) => Number(text.replace('−', '-')) === v);
    if (mark) {
      const [v, name] = mark,
        gap = q ? fval(minus(q, ratio(v))) : x - v;
      if (gap !== 0) return name ? `≈ ${name} ${gap < 0 ? '−' : '+'} ${sci(abs(gap))}` : `≈ ${sci(gap)}`;
    }
    return `≈ ${text}`;
  }
  const relQ = (q, d = 4) => rel(q, fval(q), d);
  const approx = (x, d = 4) => rel(null, x, d);
  /** A fraction and its decimal: 1/2 = 0.5000, −25/27 ≈ −0.9259. */
  const both = (q, d = 4) => (q[1] === 1n ? fstr(q) : `${fstr(q)} ${relQ(q, d)}`);
  const tupleB = (t) => `(${t.map(int).join(', ')})`;

  /* ---------- integer quaternions and the ternary Gram determinant (as in OmegaBargmannHaarHecke) ---------- */
  const B = (x) => BigInt(x);
  const qdot = (a, b) => a.reduce((s, x, i) => s + B(x) * B(b[i]), 0n);
  const qn2 = (a) => qdot(a, a);
  const kappaQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg3 = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  /** detGram3(a, b, c) = 1 + 2·bargmann3(a, b, c) − κ(a, b) − κ(b, c) − κ(c, a). */
  const detGram3 = (a, b, c) => minus(minus(minus(plus(ONE, times(whole(2), barg3(a, b, c))), kappaQ(a, b)), kappaQ(b, c)), kappaQ(c, a));
  const qmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const qconj = ([w, x, y, z]) => [w, -x, -y, -z];
  /** triad(b, a, b) = (b ā) b: one step of the heap geodesic through a and b. */
  const doubling = (a, b) => qmul(qmul(b, qconj(a)), b);
  /** The determinant of three integer 3-vectors (big integers). */
  const det3 = (a, b, c) => {
    const [a0, a1, a2] = a.map(B),
      [b0, b1, b2] = b.map(B),
      [c0, c1, c2] = c.map(B);
    return a0 * (b1 * c2 - b2 * c1) - a1 * (b0 * c2 - b2 * c0) + a2 * (b0 * c1 - b1 * c0);
  };
  /** The eigenvalues of a symmetric 3 × 3 matrix (floating point, trigonometric form), in increasing order. */
  function eigSym3(m) {
    const p1 = m[0][1] ** 2 + m[0][2] ** 2 + m[1][2] ** 2,
      q = (m[0][0] + m[1][1] + m[2][2]) / 3;
    if (p1 < 1e-15) return [m[0][0], m[1][1], m[2][2]].sort((x, y) => x - y);
    const p2 = (m[0][0] - q) ** 2 + (m[1][1] - q) ** 2 + (m[2][2] - q) ** 2 + 2 * p1,
      p = Math.sqrt(p2 / 6),
      Bm = m.map((row, i) => row.map((x, j) => (x - (i === j ? q : 0)) / p)),
      r = clamp((Bm[0][0] * (Bm[1][1] * Bm[2][2] - Bm[1][2] * Bm[2][1]) - Bm[0][1] * (Bm[1][0] * Bm[2][2] - Bm[1][2] * Bm[2][0]) + Bm[0][2] * (Bm[1][0] * Bm[2][1] - Bm[1][1] * Bm[2][0])) / 2, -1, 1),
      phi = Math.acos(r) / 3,
      e1 = q + 2 * p * cs(phi),
      e3 = q + 2 * p * cs(phi + (2 * PI) / 3);
    return [e3, 3 * q - e1 - e3, e1].sort((x, y) => x - y);
  }

  /* ---------- card 1: six stops of the Gram dial, in rail order from the saddle to the dome ---------- */
  const realStop = (key, name, vecs) => {
    const [a, b, c] = vecs,
      k = [kappaQ(a, b), kappaQ(b, c), kappaQ(c, a)],
      det = detGram3(a, b, c),
      dU = det3(a.slice(0, 3), b.slice(0, 3), c.slice(0, 3)),
      n2 = vecs.map(qn2),
      units = vecs.map((v) => unit(v.slice(0, 3))),
      g = [dot(units[0], units[1]), dot(units[1], units[2]), dot(units[2], units[0])],
      G = [
        [1, g[0], g[2]],
        [g[0], 1, g[1]],
        [g[2], g[1], 1]
      ],
      // the solid angle of the triangle with vertices u, v, w (Van Oosterom–Strackee): the Girard excess
      E = 2 * Math.atan2(abs(Number(dU)) / Math.sqrt(Number(n2[0] * n2[1] * n2[2])), 1 + g[0] + g[1] + g[2]);
    return { key, name, real: true, vecs, kappa: k, b3: barg3(a, b, c), det, detU: dU, n2, units, sag: k.map((x) => minus(ONE, x)), eig: eigSym3(G), E, heuristic: null };
  };
  const STOPS = (() => {
    const g = frac(-2n, 3n),
      kReal = times(g, g),
      b3Real = times(times(g, g), g),
      detReal = minus(plus(ONE, times(whole(2), b3Real)), times(whole(3), kReal)),
      eigReal = [plus(ONE, times(whole(2), g)), minus(ONE, g), minus(ONE, g)];
    const kH = frac(1n, 2n),
      b3H = frac(1n, 8n),
      detH = minus(plus(ONE, times(whole(2), b3H)), times(whole(3), kH)),
      // a circulant Hermitian Gram with g12 = g23 = g31 = r·e^{iφ}: |g|² = 1/2 and r³ cos 3φ = 1/8
      r = Math.sqrt(fval(kH)),
      phi = Math.acos(fval(b3H) / r ** 3) / 3,
      eigH = range(3)
        .map((k) => 1 + 2 * r * cs(phi + (TAU * k) / 3))
        .sort((x, y) => x - y);
    const a = [1, 0, 0, 0],
      b = [1, 1, 0, 0];
    return [
      { key: 'real', name: ['实对称反事实 g = −2/3', 'real symmetric counterfactual g = −2/3'], real: false, g, kappa: [kReal, kReal, kReal], b3: b3Real, det: detReal, eigQ: eigReal, eig: eigReal.map(fval), E: 3 * Math.acos(-fval(g)) - PI },
      { key: 'herm', name: ['厄米反事实 κ = 1/2、b₃ = 1/8', 'Hermitian counterfactual κ = 1/2, b₃ = 1/8'], real: false, kappa: [kH, kH, kH], b3: b3H, det: detH, eigQ: null, eig: eigH, E: null, phi },
      realStop('collapse', ['倍增三元组 (a, b, bāb)', 'doubling triad (a, b, bāb)'], [a, b, doubling(a, b)]),
      realStop('quarter', ['冻结三元组 (1, pHalf, qHalf)', 'frozen triad (1, pHalf, qHalf)'], [a, b, [1, 0, 1, 0]]),
      realStop('half', ['(e₁, e₁ + e₂, e₃)', '(e₁, e₁ + e₂, e₃)'], [a, b, [0, 0, 1, 0]]),
      realStop('octant', ['八分体 (e₁, e₂, e₃)', 'octant (e₁, e₂, e₃)'], [a, [0, 1, 0, 0], [0, 0, 1, 0]])
    ];
  })();
  const STOP_TEXT = STOPS.map((s) => fstr(s.det));
  const CURV_MAX = STOPS.length - 1;

  /* ---------- card 2: the six rotors of norm 5 on Sym^d(ℂ²) and the zeros on the critical line ---------- */
  const ROTORS = [
    [1, 2, 0, 0],
    [1, -2, 0, 0],
    [1, 0, 2, 0],
    [1, 0, -2, 0],
    [1, 0, 0, 2],
    [1, 0, 0, -2]
  ];
  const HP = 5;
  /* Gaussian integers [re, im] of big integers */
  const gadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const gmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const G0 = [0n, 0n];
  /** Products of homogeneous polynomials in (u, v): coefficient arrays by the power of v. */
  const pmul = (A, Bp) => {
    const C = range(A.length + Bp.length - 1).map(() => G0);
    A.forEach((a, i) => Bp.forEach((b, j) => (C[i + j] = gadd(C[i + j], gmul(a, b)))));
    return C;
  };
  /** The matrix of q = w + xi + yj + zk on Sym^d: substitute (u, v) ↦ (u, v)·[[w + ix, y + iz], [−y + iz, w − ix]]. */
  function symMatrix(q, d) {
    const [w, x, y, z] = q.map(BigInt),
      U = [
        [w, x],
        [-y, z]
      ],
      V = [
        [y, z],
        [w, -x]
      ];
    const cols = range(d + 1).map((r) => {
      let p = [[1n, 0n]];
      for (let k = 0; k < d - r; k++) p = pmul(p, U);
      for (let k = 0; k < r; k++) p = pmul(p, V);
      return p;
    });
    return range(d + 1).map((s) => range(d + 1).map((r) => cols[r][s]));
  }
  /** The characteristic polynomial of an integer matrix (Faddeev–LeVerrier, exact): coefficients c[0 … n] of λ^i. */
  function charPoly(A) {
    const n = A.length,
      c = range(n + 1).map(() => ZERO);
    c[n] = ONE;
    let M = range(n).map(() => range(n).map(() => ZERO));
    for (let k = 1; k <= n; k++) {
      M = range(n).map((i) => range(n).map((j) => plus(range(n).reduce((s, t) => plus(s, times(whole(A[i][t]), M[t][j])), ZERO), i === j ? c[n - k + 1] : ZERO)));
      const AM = range(n).map((i) => range(n).reduce((s, t) => plus(s, times(whole(A[i][t]), M[t][i])), ZERO)).reduce(plus, ZERO);
      c[n - k] = quo(minus(ZERO, AM), whole(k));
    }
    return c;
  }
  /** The integer roots of a polynomial with their multiplicities (synthetic division, exact). */
  function intRoots(c, bound) {
    let p = c.slice();
    const out = [];
    const at = (poly, r) => poly.reduceRight((s, a) => plus(times(s, whole(r)), a), ZERO);
    for (let r = -bound; r <= bound; r++) {
      let mult = 0;
      while (p.length > 1 && sign(at(p, r)) === 0) {
        // divide by (λ − r)
        const q = range(p.length - 1).map(() => ZERO);
        let carry = ZERO;
        for (let i = p.length - 1; i >= 1; i--) {
          carry = plus(p[i], times(carry, whole(r)));
          q[i - 1] = carry;
        }
        p = q;
        mult++;
      }
      if (mult) out.push({ e: r, mult });
    }
    return out;
  }
  const SPINS = ['0', '1/2', '1', '3/2', '2'];
  const SHELLS = SPINS.map((j, d) => {
    let S = range(d + 1).map(() => range(d + 1).map(() => G0));
    for (const q of ROTORS) {
      const A = symMatrix(q, d);
      S = S.map((row, i) => row.map((x, k) => gadd(x, A[i][k])));
    }
    const integral = S.every((row) => row.every((x) => x[1] === 0n)),
      M = S.map((row) => row.map((x) => Number(x[0]))),
      bound = Math.max(...M.map((row) => row.reduce((s, x) => s + abs(x), 0))),
      roots = intRoots(charPoly(M), bound),
      den = BigInt(HP) ** BigInt(d);
    const levels = roots
      .map(({ e, mult }) => {
        const lam2 = frac(BigInt(e) ** 2n, den);
        return { e, mult, lam: e / Math.sqrt(HP ** d), lam2, margin: minus(whole(4 * HP), lam2) };
      })
      .sort((x, y) => cmp(x.margin, y.margin));
    return { j, d, M, integral, levels, count: roots.reduce((s, r) => s + r.mult, 0) };
  });
  const minMargin = (sh) => sh.levels[0].margin;
  /* the Riemann–Siegel main sum with its first correction term; zeros by bisection on sign changes of Z(t) */
  const rsTheta = (t) => (t / 2) * Math.log(t / TAU) - t / 2 - PI / 8 + 1 / (48 * t) + 7 / (5760 * t ** 3);
  function rsZ(t) {
    const a = Math.sqrt(t / TAU),
      N = Math.floor(a),
      p = a - N,
      th = rsTheta(t);
    let s = 0;
    for (let n = 1; n <= N; n++) s += cs(th - t * Math.log(n)) / Math.sqrt(n);
    let den = cs(TAU * p);
    if (abs(den) < 1e-9) den = 1e-9;
    return 2 * s + (N % 2 ? 1 : -1) * (t / TAU) ** -0.25 * (cs(TAU * (p * p - p - 1 / 16)) / den);
  }
  const ZEROS = (() => {
    const out = [];
    let t = 10,
      z = rsZ(t);
    while (t < 35 && out.length < 5) {
      const t2 = t + 0.02,
        z2 = rsZ(t2);
      if (z * z2 < 0) {
        let lo = t,
          hi = t2;
        for (let k = 0; k < 60; k++) {
          const m = (lo + hi) / 2;
          if (rsZ(lo) * rsZ(m) <= 0) hi = m;
          else lo = m;
        }
        out.push((lo + hi) / 2);
      }
      t = t2;
      z = z2;
    }
    return out;
  })();
  const DELTAS = [0, 0.05, 0.1, 0.2];

  /* ---------- card 3: the bottle immersion of the Klein bottle and the two sheets of ℝP² ---------- */
  /** The bottle immersion (u ∈ [0, π), v ∈ [0, 2π)): B(u + π, v) = B(u, π − v). */
  function bottle(u, v) {
    const c = cs(u),
      s = sn(u),
      cv = cs(v),
      sv = sn(v),
      c2 = c * c,
      c4 = c2 * c2,
      c6 = c4 * c2;
    const x = -(2 / 15) * c * (3 * cv - 30 * s + 90 * c4 * s - 60 * c6 * s + 5 * c * cv * s);
    const y = -(1 / 15) * s * (3 * cv - 3 * c2 * cv - 48 * c4 * cv + 48 * c6 * cv - 60 * s + 5 * c * cv * s - 5 * c2 * c * cv * s - 80 * c4 * c * cv * s + 80 * c6 * c * cv * s);
    const z = (2 / 15) * (3 + 5 * c * s) * sv;
    return [x, y, z];
  }
  const HD = 1e-4;
  /** The Gaussian curvature and the area element of the bottle at (u, v), by central differences. */
  function curvature(u, v) {
    const f = bottle,
      p = f(u, v),
      pu = scale(sub(f(u + HD, v), f(u - HD, v)), 1 / (2 * HD)),
      pv = scale(sub(f(u, v + HD), f(u, v - HD)), 1 / (2 * HD)),
      puu = scale(add(sub(f(u + HD, v), scale(p, 2)), f(u - HD, v)), 1 / HD ** 2),
      pvv = scale(add(sub(f(u, v + HD), scale(p, 2)), f(u, v - HD)), 1 / HD ** 2),
      puv = scale(sub(sub(f(u + HD, v + HD), f(u + HD, v - HD)), sub(f(u - HD, v + HD), f(u - HD, v - HD))), 1 / (4 * HD * HD)),
      E = dot(pu, pu),
      F = dot(pu, pv),
      G = dot(pv, pv),
      n = cross(pu, pv),
      dA = norm(n),
      nn = scale(n, 1 / dA);
    return { K: (dot(puu, nn) * dot(pvv, nn) - dot(puv, nn) ** 2) / (E * G - F * F), dA };
  }
  /** ∫K dA, the share of the area with K < 0, and the two signed totals, on a midpoint grid. */
  const GB = (() => {
    const nu = 240,
      nv = 120,
      du = PI / nu,
      dv = TAU / nv;
    let total = 0,
      area = 0,
      neg = 0,
      kNeg = 0,
      kPos = 0;
    for (let i = 0; i < nu; i++)
      for (let j = 0; j < nv; j++) {
        const { K, dA } = curvature((i + 0.5) * du, (j + 0.5) * dv),
          w = dA * du * dv;
        total += K * w;
        area += w;
        if (K < 0) {
          neg += w;
          kNeg += K * w;
        } else kPos += K * w;
      }
    return { total, area, negShare: neg / area, kNeg, kPos, grid: [nu, nv] };
  })();
  /* the drawing grid of the bottle and its curvature there, computed once */
  const KN = [96, 48];
  const KGRID = range(KN[0] + 1).map((i) => range(KN[1] + 1).map((j) => curvature(clamp((PI * i) / KN[0], 1e-3, PI - 1e-3), (TAU * j) / KN[1]).K));
  const kAt = (u, v) => KGRID[clamp(Math.round((u / PI) * KN[0]), 0, KN[0])][clamp(Math.round((v / TAU) * KN[1]), 0, KN[1])];
  const det3f = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const dU = (u, v) => scale(sub(bottle(u + HD, v), bottle(u - HD, v)), 1 / (2 * HD));
  const dV = (u, v) => scale(sub(bottle(u, v + HD), bottle(u, v - HD)), 1 / (2 * HD));
  /** Solve bottle(u₁, v₁) = bottle(u₂, v₂) for (u₁, v₁, u₂) at a given neck angle v₂ (Newton, from a guess). */
  function crossing(v2, g) {
    let [u1, v1, u2] = g;
    for (let it = 0; it < 40; it++) {
      const F = sub(bottle(u1, v1), bottle(u2, v2));
      if (norm(F) < 1e-14) break;
      const c = [dU(u1, v1), dV(u1, v1), scale(dU(u2, v2), -1)],
        M = [0, 1, 2].map((i) => [c[0][i], c[1][i], c[2][i]]),
        D = det3f(M),
        s = [0, 1, 2].map((k) => det3f(M.map((r, i) => r.map((x, j) => (j === k ? -F[i] : x)))) / D);
      u1 += s[0];
      v1 += s[1];
      u2 += s[2];
    }
    return [u1, v1, u2, norm(sub(bottle(u1, v1), bottle(u2, v2)))];
  }
  const DC = (() => {
    const K = 72,
      pts = [];
    let g = [0.5124239, 0, 2.5506965];
    for (let k = 0; k <= K; k++) {
      const v2 = (TAU * k) / K,
        r = crossing(v2, g);
      pts.push({ v2, u1: r[0], v1: r[1], u2: r[2], res: r[3] });
      g = r.slice(0, 3);
    }
    return { pts, res: Math.max(...pts.map((p) => p.res)) };
  })();
  /* The walker runs along v = 3π/2: there sin v = −1, so the loop lies on the −y side of the mirror plane, the side
     the panorama camera faces. The bottle is symmetric in that plane (x and y depend on cos v, z on sin v), so K along
     this loop equals K along v = π/2 step by step, and the neck of the still is the same step. */
  const WALK_N = 16,
    WALK_V = (3 * PI) / 2;
  const WALK = range(WALK_N + 1).map((k) => ({ u: (PI * k) / WALK_N, K: curvature(clamp((PI * k) / WALK_N, 1e-3, PI - 1e-3), WALK_V).K }));
  /** Canonical rational points [0 : x : y : z] of the equatorial slice and their antipodes. */
  const RP_POINTS = [
    [0, 2, 1, 2],
    [0, 1, 2, 2],
    [0, 2, 2, 1],
    [0, -2, 1, 2],
    [0, 1, -2, 2],
    [0, 0, 3, 4],
    [0, 4, 0, 3]
  ];

  /* ---------- card 4: the 64 leaves and the Klein throat, in exact integers ---------- */
  const vadd = (a, b) => a.map((x, i) => x + b[i]);
  const bn2 = (v) => v.reduce((s, x) => s + x * x, 0n);
  /** One midpoint split: the middle child first, then the corners at a, b and c (each keeps the orientation). */
  const split = ([a, b, c]) => {
    const ab = vadd(a, b),
      bc = vadd(b, c),
      ca = vadd(c, a);
    return [
      [ab, bc, ca],
      [a, ab, ca],
      [b, bc, ab],
      [c, ca, bc]
    ];
  };
  const OCTANT = [
    [1n, 0n, 0n],
    [0n, 1n, 0n],
    [0n, 0n, 1n]
  ];
  /** split64: three splits of the octant, 4³ = 64 leaves. */
  const TEMPLATE = (() => {
    let leaves = [OCTANT];
    for (let k = 0; k < 3; k++) leaves = leaves.flatMap(split);
    return leaves;
  })();
  /** kleinThroatMapVec(host, v) = v.x·b + v.y·a + v.z·c for host = (a, b, c): the matrix U = [b, a, c]. */
  const throatVec = ([a, b, c], v) => b.map((_, i) => v[0] * b[i] + v[1] * a[i] + v[2] * c[i]);
  const throat = (host, leaf) => leaf.map((v) => throatVec(host, v));
  const tdet = (t) => det3(...t);
  const tGram = (t) => {
    const d = tdet(t);
    return frac(d * d, bn2(t[0]) * bn2(t[1]) * bn2(t[2]));
  };
  const primitive = (v) => v.reduce((g, x) => bgcd(g, x), 0n) === 1n;
  /** The prime factors of a positive big integer, in increasing order (trial division: the squared norms are small). */
  const primeFactors = (n) => {
    const out = [];
    for (let p = 2n; p * p <= n; p++)
      if (n % p === 0n) {
        out.push(p);
        while (n % p === 0n) n /= p;
      }
    if (n > 1n) out.push(n);
    return out;
  };
  /** The prime prefix of the splits L = 0 … 4 of the octant: leaves, distinct vertices, whether every vertex is primitive,
      and the primes that divide a squared norm of a vertex. */
  const PRIME_LEDGER = (() => {
    let leaves = [OCTANT];
    return range(5).map((L) => {
      if (L) leaves = leaves.flatMap(split);
      const verts = [...new Map(leaves.flatMap((t) => t.map((v) => [v.join(','), v]))).values()],
        primes = [...new Set(verts.flatMap((v) => primeFactors(bn2(v))))].sort((a, b) => (a < b ? -1 : 1));
      return { L, leaves: leaves.length, vertices: verts.length, primitive: verts.every(primitive), primes };
    });
  })();
  /** The three generations for the chosen hosts: gen 0 is the template, gen g + 1 = U(host of gen g) · template. */
  function generations(sel) {
    const gens = [TEMPLATE];
    const hosts = [];
    for (let g = 0; g < 2; g++) {
      const host = gens[g][sel[g]];
      hosts.push(host);
      gens.push(TEMPLATE.map((leaf) => throat(host, leaf)));
    }
    return gens.map((leaves, g) => {
      const dets = leaves.map(tdet),
        grams = leaves.map(tGram),
        counts = new Map();
      for (const d of dets) counts.set(String(d), (counts.get(String(d)) || 0) + 1);
      const species = new Set(grams.map(fstr)).size;
      const U = g ? hosts[g - 1] : null;
      return {
        g,
        leaves,
        dets,
        grams,
        counts: [...counts].map(([d, n]) => [BigInt(d), n]).sort((x, y) => (babs(x[0]) < babs(y[0]) ? -1 : 1)),
        positive: grams.every((q) => sign(q) > 0),
        polarity: dets.every((d) => d > 0n) ? 1 : dets.every((d) => d < 0n) ? -1 : 0,
        species,
        vertices: new Set(leaves.flatMap((t) => t.map((v) => v.join(',')))).size,
        primitive: leaves.every((t) => t.every(primitive)),
        host: U,
        detU: U ? -tdet(U) : 1n,
        scaleMin: dets.reduce((m, d) => (babs(d) < m ? babs(d) : m), babs(dets[0]))
      };
    });
  }
  const MEMO = new Map();
  const gensFor = (sel) => {
    const key = sel.join(',');
    if (!MEMO.has(key)) MEMO.set(key, generations(sel));
    return MEMO.get(key);
  };

  /* ---------- card 5: the seven rings and their exact invariants ---------- */
  /** The jets ℚ[η]/(η³): ⟨a₀, a₁, a₂⟩ = a₀ + a₁η + a₂η². */
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const ETA = [ZERO, ONE, ZERO];
  const JET = { kappa1: jinv([whole(2), whole(2), ONE]), cube: jmul(jmul(ETA, ETA), ETA), eps: frac(1n, 8n) };
  /* the five real d orbitals as polynomials and the exact moments on the unit sphere: the quadrupole of 5d⁸ */
  const dfact = (n) => {
    let r = 1n;
    for (let k = n; k > 0; k -= 2) r *= BigInt(k);
    return r;
  };
  const moment = (i, j, k) => (i % 2 || j % 2 || k % 2 ? ZERO : frac(dfact(i - 1) * dfact(j - 1) * dfact(k - 1), dfact(i + j + k + 1)));
  const polyOf = (o) => new Map(Object.entries(o).map(([k, v]) => [k, whole(v)]));
  function ppmul(A, Bp) {
    const C = new Map();
    for (const [ka, va] of A)
      for (const [kb, vb] of Bp) {
        const e = ka
          .split(',')
          .map((x, i) => Number(x) + Number(kb.split(',')[i]))
          .join(',');
        C.set(e, plus(C.get(e) || ZERO, times(va, vb)));
      }
    return C;
  }
  const meanOf = (A) => [...A].reduce((t, [k, v]) => plus(t, times(v, moment(...k.split(',').map(Number)))), ZERO);
  const ORB = {
    z2: polyOf({ '0,0,2': 2, '2,0,0': -1, '0,2,0': -1 }),
    xz: polyOf({ '1,0,1': 1 }),
    yz: polyOf({ '0,1,1': 1 }),
    xy: polyOf({ '1,1,0': 1 }),
    x2y2: polyOf({ '2,0,0': 1, '0,2,0': -1 })
  };
  const AXIS = [polyOf({ '1,0,0': 1 }), polyOf({ '0,1,0': 1 }), polyOf({ '0,0,1': 1 })];
  /** diagonal(o, a) = ⟨o²(3x_a² − 1)⟩/⟨o²⟩; the shell without d(x² − y²): 2 Σ over the other four orbitals. */
  const QUAD = (() => {
    const diag = (o) => {
      const p2 = ppmul(ORB[o], ORB[o]),
        N = meanOf(p2);
      return range(3).map((a) => quo(minus(times(whole(3), meanOf(ppmul(p2, ppmul(AXIS[a], AXIS[a])))), N), N));
    };
    const all = Object.keys(ORB).map(diag),
      closed = range(3).map((a) => times(whole(2), all.reduce((s, d) => plus(s, d[a]), ZERO))),
      deleted = range(3).map((a) => times(whole(2), all.slice(0, 4).reduce((s, d) => plus(s, d[a]), ZERO)));
    return { closed, deleted, trace: deleted.reduce(plus, ZERO) };
  })();
  const dottie = (() => {
    let x = 1;
    for (let k = 0; k < 200; k++) x = cs(x);
    return x;
  })();
  const MSPEC = [
    [7n, 6n],
    [1n, 1n]
  ];
  const mm2 = (A, Bm) => [0, 1].map((i) => [0, 1].map((j) => A[i][0] * Bm[0][j] + A[i][1] * Bm[1][j]));
  const MTR = MSPEC[0][0] + MSPEC[1][1],
    MDET = MSPEC[0][0] * MSPEC[1][1] - MSPEC[0][1] * MSPEC[1][0],
    MCH = (() => {
      const M2 = mm2(MSPEC, MSPEC);
      return [0, 1].map((i) => [0, 1].map((j) => M2[i][j] - MTR * MSPEC[i][j] + (i === j ? MDET : 0n)));
    })();
  const PQ = [3n, 4n];
  const CIRCLE = { kappa: frac(PQ[1] ** 2n, PQ[0] ** 2n + PQ[1] ** 2n), spread: frac(PQ[0] ** 2n, PQ[0] ** 2n + PQ[1] ** 2n) };
  CIRCLE.sum = plus(CIRCLE.kappa, CIRCLE.spread);
  /** κ* solves κ = 1 − κ: 2κ = 1. */
  const KSTAR = quo(ONE, whole(2));
  const HECKE_J1 = SHELLS[2].levels[0];
  const RINGS = [
    { key: 'axiom', name: ['AXIOM-Ω · ℰ<sub>1/8</sub>', 'AXIOM-Ω · ℰ<sub>1/8</sub>'], inv: () => `Vol = ${fstr(frac(1n, 8n))} · detGram3 = ${fstr(STOPS[5].det)}`, value: 1 / 8, anchors: ['orthogonal_triad_excess_quarter', 'detGram3_nonneg', 'exists_unitQuaternion_equiv'] },
    { key: 'jet', name: ['Jet2 ℚ[η]/(η³)', 'Jet2 ℚ[η]/(η³)'], inv: () => `2⁻³ = ${fstr(JET.eps)} · η³ = ${JET.cube.every((x) => sign(x) === 0) ? '0' : '≠ 0'} · κ(1 + η) = ⟨${JET.kappa1.map(fstr).join(', ')}⟩`, value: 1 / 8, anchors: ['kappa_jet_one', 'var_cube'] },
    { key: 'primes', name: ['素数 {2..13} 与 RH 1/2', 'Primes {2..13} and RH 1/2'], inv: () => `4p − λ² = ${fstr(HECKE_J1.margin)} > 0 · Re ρ = 1/2`, value: fval(HECKE_J1.margin), anchors: ['lps_norm_five', 'lps_hecke_traces', 'heckeT5_ramanujan_margin', 'lps_ramanujan_margins', 'riemannHypothesis', 'LFunction_eq_zero_re', 'HeightLe.nonneg'] },
    { key: 'gates', name: ['Ω-FRACTRAN 与 64 卦门', 'Ω-FRACTRAN and 64 hexagram gates'], inv: () => `4³ = ${4 ** 3} = 8<sub>L</sub> × 8<sub>R</sub> = ${8 * 8}`, value: 64, anchors: ['hurwitz_core_unit', 'fractran_stable', 'sum_d0_loop', 'd2_eq_zero_iff'] },
    { key: 'taiji', name: ['太极—克莱因与 Spectre / Chair44', 'Taiji–Klein and Spectre / Chair44'], inv: () => `Tr(M) = ${MTR} · det(M) = ${MDET} · M² − 8M + I = ${MCH.every((r) => r.every((x) => x === 0n)) ? '0' : '≠ 0'}`, value: Number(MTR), anchors: ['mul_mul_eq_mul_mul_iff', 'circle_double_cover_history_lift', 'cayley_hamilton'] },
    { key: 'clock', name: ['有理路径积分与凯莱喉道引力', 'Path integral &amp; Cayley throat gravity'], inv: () => `κ<sub>time</sub> + κ<sub>space</sub> = ${fstr(CIRCLE.kappa)} + ${fstr(CIRCLE.spread)} = ${fstr(CIRCLE.sum)}`, value: 1, anchors: ['isotropic_schwarzschild_throat_and_inversion_isometry', 'kappa_add_spread_eq_one', 'sqrt_two_bell'] },
    { key: 'auric', name: ['三价 Auric 5d⁸ 与根 θ*', 'Trivalent Auric 5d⁸ and root θ*'], inv: () => `κ* = 1 − κ* = ${fstr(KSTAR)} · Q = diag(${QUAD.deleted.map(fstr).join(', ')})`, value: 0.5, anchors: ['orbital_quadrupole', 'cos_iterate_tendsto'] }
  ];
  const RING_MAX = RINGS.length - 1;

  /* ---------- state, rails and cards ---------- */
  const SCENES = ['curv', 'hecke', 'duel', 'klein', 'wheel'];
  const RAILS = {
    curv: { max: CURV_MAX, rate: 1.1 },
    hecke: { max: 4, rate: 1 },
    duel: { max: WALK_N, rate: 3.2 },
    klein: { max: 2, rate: 0.55 },
    wheel: { max: RING_MAX, rate: 1.2 }
  };
  /** The walker step with the most negative K on the bottle: the still of card 3. */
  const NECK_STEP = WALK.reduce((best, w, k) => (w.K < WALK[best].K ? k : best), 0);
  const STILL = { curv: CURV_MAX, hecke: 2, duel: NECK_STEP, klein: 2, wheel: RING_MAX };
  const FRESH = () => ({ sel: [24, 0, 0], frame: 'intrinsic', delta: 0, side: 'both' });
  const state = { scene: 'curv', at: { ...STILL }, ...FRESH(), lens: 0, cam: 'panorama' };
  const PRESETS = {
    'positivity-convex-dome-vs-hyperbolic-saddle': { scene: 'curv', cam: 'panorama', still: STILL.curv },
    'hecke-riemann-arithmetic-convexity-shield': { scene: 'hecke', cam: 'panorama', still: STILL.hecke },
    'liebmann-euclidean-saddle-vs-projective-convexity': { scene: 'duel', cam: 'panorama', still: STILL.duel },
    'klein-sixty-four-two-generation-flip-drilling': { scene: 'klein', cam: 'panorama', still: STILL.klein },
    'seven-ring-grand-unified-klein-engine': { scene: 'wheel', cam: 'panorama', still: STILL.wheel }
  };
  const DEFAULT = 'positivity-convex-dome-vs-hyperbolic-saddle';
  /** The whole part and the rest of a rail value. */
  function split2(t) {
    const k = Math.floor(t + 1e-9);
    return { k, f: t - k < 1e-9 ? 0 : t - k };
  }
  function compute(s) {
    const cv = split2(s.at.curv),
      ck = Math.min(cv.k, CURV_MAX),
      cf = ck >= CURV_MAX ? 0 : cv.f,
      c = lerp(fval(STOPS[ck].det), fval(STOPS[Math.min(ck + 1, CURV_MAX)].det), cf),
      near = Math.round(s.at.curv);
    const hv = split2(s.at.hecke),
      hk = Math.min(hv.k, 4);
    const wv = split2(s.at.duel),
      wk = Math.min(wv.k, WALK_N),
      wu = (PI * s.at.duel) / WALK_N,
      wK = curvature(clamp(wu, 1e-3, PI - 1e-3), WALK_V).K;
    const gv = split2(s.at.klein),
      gk = Math.min(gv.k, 2),
      gens = gensFor(s.sel);
    const rv = split2(s.at.wheel),
      rk = Math.min(Math.round(s.at.wheel), RING_MAX);
    return {
      curv: { t: s.at.curv, k: ck, f: cf, c, stop: STOPS[near], near, exact: cf === 0 },
      hecke: { t: s.at.hecke, k: hk, f: hk >= 4 ? 0 : hv.f, shell: SHELLS[hk], delta: s.delta },
      duel: { t: s.at.duel, k: wk, f: wk >= WALK_N ? 0 : wv.f, u: wu, K: wK, exact: wv.f === 0, psi: wu },
      klein: { t: s.at.klein, k: gk, f: gk >= 2 ? 0 : gv.f, gens, gen: gens[gk], sel: s.sel[gk], leaf: gens[gk].leaves[s.sel[gk]], frame: s.frame },
      wheel: { t: s.at.wheel, k: rk, f: rv.f, ring: RINGS[rk] }
    };
  }
  const calc = () => compute(state);
  /** The frame card 1 draws for its reading c, or null. A negative Gram determinant has no real vectors, so no frame;
      at a stop the stop's own unit vectors (the coplanar doubling triad at c = 0); between two stops with c > 0,
      u = e₁, v turned along the great circle from one stop's v to the next, and w tilted out of the plane of u and v
      by exactly the angle that makes det[u, v, w]² = c, so the drawn frame always has the Gram determinant on the dial
      (c never exceeds ‖u × v‖² on these legs: it is 1/2 there up to 1/2, and sin² of the turned angle above). */
  function curvFrame(cm) {
    const c = cm.c;
    if (c < -1e-9) return null;
    const A = STOPS[cm.k];
    if (cm.f === 0) return A.real ? { units: A.units, flat: abs(c) < 1e-6 } : null;
    const Bn = STOPS[Math.min(cm.k + 1, CURV_MAX)];
    if (!A.real || !Bn.real) return null;
    const u = kit.v3.slerp(A.units[0], Bn.units[0], cm.f),
      v = kit.v3.slerp(A.units[1], Bn.units[1], cm.f),
      x = cross(u, v),
      s = norm(x),
      n = scale(x, 1 / s),
      wr = kit.v3.slerp(A.units[2], Bn.units[2], cm.f),
      inPlane = sub(wr, scale(n, dot(wr, n))),
      e = norm(inPlane) > 1e-6 ? unit(inPlane) : unit(cross(n, u)),
      ca = clamp(Math.sqrt(c) / s, 0, 1),
      w = add(scale(n, ca), scale(e, Math.sqrt(1 - ca * ca)));
    return { units: [u, v, w], flat: false };
  }
  /** The Gram determinant of a frame of unit vectors: det[u, v, w]². */
  const frameGram = (fr) => (fr ? dot(cross(fr.units[0], fr.units[1]), fr.units[2]) ** 2 : null);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    curv: { panorama: [-0.58, 0.6], side: [-0.58, 0.16], above: [-0.58, 1.25] },
    hecke: { panorama: [-0.42, 0.2], side: [0.35, 0.06], above: [-0.42, 0.92] },
    duel: { panorama: [-0.14, 0.28], side: [0.55, 0.14], above: [-0.14, 1.05] },
    klein: { panorama: [-0.62, 0.8], side: [-0.62, 0.32], above: [-0.62, 1.42] },
    wheel: { panorama: [0.28, 0.64], side: [0, 0.2], above: [0, 1.35] }
  };
  const camFor = (scene, name) => [...(CAMS[scene][name] || CAMS[scene].panorama), 1];
  const START = camFor('curv', 'panorama');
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
  /** A tube; a translucent one takes a key of its own, because a key keeps the shader it was first drawn with. */
  const tube = (key, pts, color, r, alpha = 1, glow = 0.3) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, r, glow, occlude: false, pick: false, alpha });
  /** A circle as a keyed tube (centre c, unit normal n, radius r, tube radius w): it keeps its buffers from frame to frame. */
  const loop = (key, c, n, r, color, w, alpha = 1, glow = 0.3) => {
    const e1 = unit(cross(n, Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])),
      e2 = cross(n, e1);
    return tube(key, sample(72, (t) => add(c, add(scale(e1, r * cs(TAU * t)), scale(e2, r * sn(TAU * t))))), color, w, alpha, glow);
  };
  const surf = (key, f, s, alpha = 1) => alpha > 0.01 && sc.surface(alpha < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: alpha < 0.99 ? alpha : s.alpha == null ? 1 : s.alpha, occlude: alpha >= 0.99 && s.occlude !== false });
  const solid = (key, mesh, s, alpha = 1) => alpha > 0.01 && sc.poly(alpha < 0.99 ? key + '~' : key, mesh, { edges: P.ink, pick: false, ...s, alpha, occlude: alpha >= 0.99 });
  /* the lens weights: the exact reading brightens cyan and the Gram objects, the MODEL reading the violet throat and rings */
  const weight = () => (state.lens ? { exact: 0.62, model: 1 } : { exact: 1, model: 0.7 });

  /* ---------- card 1: the curvature patch and the Gram frame ---------- */
  const RP = 1.25,
    AH = 0.55;
  /** The height of the patch at radius r and angle θ for the curvature reading c (dome for c > 0, harmonic saddle below). */
  const patchH = (r, th, c) => (c >= 0 ? AH * c * (1 - (r / RP) ** 2) : AH * -c * ((r / RP) ** 3 * -sn(3 * th) - 1));
  const patchAt = (r, th, c) => [r * cs(th), r * sn(th), patchH(r, th, c)];
  const TRI = [90, 210, 330].map((d) => (d * PI) / 180);
  const TRI_R = 0.86 * RP;
  const curvApex = (c) => [0, 0, AH * c + 0.004];
  /** The colour reading of a curvature value: magenta below 0, the dark stage at 0 (drawn with an ink grid), cyan above. */
  const CURV_RAMP = () => [P.magenta, P.stage, P.cyan];
  function drawCurv(m) {
    const { exact } = weight(),
      cm = m.curv,
      c = cm.c;
    surf('patch', (u, v) => patchAt(u * RP, v, c), { u: [0, 1], v: [0, TAU], nu: 28, nv: 96, colors: CURV_RAMP(), range: [-1.15, 1.15], value: () => c, grid: { every: [4, 8], color: P.ink, alpha: 0.18 + 0.3 * (1 - Math.min(1, Math.abs(c) * 3)) } });
    sc.circle([0, 0, 0], [0, 0, 1], RP + 0.02, { color: P.ink, width: 1, alpha: 0.18, fade: false });
    // the geodesic triangle of the patch: its corners on the inscribed circle, its edges lifted onto the patch
    const corner = TRI.map((th) => patchAt(TRI_R, th, c));
    const tone = P.ink;
    TRI.forEach((th, i) => {
      const t2 = TRI[(i + 1) % 3],
        a = [TRI_R * cs(th), TRI_R * sn(th)],
        b = [TRI_R * cs(t2), TRI_R * sn(t2)];
      const pts = sample(40, (s) => {
        const x = lerp(a[0], b[0], s),
          y = lerp(a[1], b[1], s),
          r = hypot(x, y);
        return [x, y, patchH(r, Math.atan2(y, x), c) + 0.012];
      });
      tube('tri' + i, pts, tone, 0.011, 1, 0.45);
      sc.bead(add(corner[i], [0, 0, 0.012]), { color: P.ink, r: 4, key: 'corner' + i });
    });
    // the dial: the six stops on the axis through the apex
    tube('dial', [
      [0, 0, AH * fval(STOPS[0].det) - 0.08],
      [0, 0, AH + 0.1]
    ], P.ink, 0.006, 0.55 * exact, 0.2);
    STOPS.forEach((s, k) => sc.bead([0, 0, AH * fval(s.det)], { color: P.ink, r: k === cm.near ? 3.6 : 2.6, alpha: 0.8 }));
    // the frame of the reading: three unit vectors and their parallelepiped (volume² = detGram3 = c); none while c < 0,
    // because no real vectors have a negative Gram determinant; at c = 0 the three arrows lie in one parallelogram
    const fr = curvFrame(cm);
    if (fr) {
      const O = add(curvApex(c), [0, 0, 0.03]),
        S = 0.62,
        [u, v, w] = fr.units.map((x) => scale(x, S));
      const V = [[0, 0, 0], u, v, w, add(u, v), add(v, w), add(w, u), add(add(u, v), w)].map((p) => add(O, p));
      if (fr.flat) sc.fan([V[0], V[1], V[4], V[2]], { fill: P.ink, alpha: 0.22, color: P.ink, width: 1.2 });
      else
        solid(
          'frameBox',
          {
            vertices: V,
            faces: [
              [0, 2, 4, 1],
              [3, 6, 7, 5],
              [0, 1, 6, 3],
              [2, 5, 7, 4],
              [0, 3, 5, 2],
              [1, 4, 7, 6]
            ]
          },
          { color: P.cyan },
          0.32 * exact
        );
      [u, v, w].forEach((x, i) => sc.arrow(O, add(O, x), { color: P.ink, width: 2, headSize: 9, alpha: 0.9 }));
      // between the tips: the great arc (cyan, outward) over the Euclidean chord (ink, dashed); the gap is the sagitta
      [
        [u, v],
        [v, w],
        [w, u]
      ].forEach(([x, y], i) => {
        const om = Math.acos(clamp(dot(unit(x), unit(y)), -1, 1));
        if (om < 1e-6) return;
        const arcPts = sample(24, (t) => add(O, scale(add(scale(unit(x), sn((1 - t) * om)), scale(unit(y), sn(t * om))), S / sn(om))));
        tube('arc' + i, arcPts, P.cyan, 0.007, 0.95 * exact, 0.6);
        sc.line([add(O, x), add(O, y)], { color: P.ink, width: 1.2, dash: [4, 4], alpha: 0.85 });
      });
    }
  }

  /* ---------- card 2: the spindle, its spin-shell rings and the critical meridian ---------- */
  const ZS = 1.25,
    RS0 = 0.8;
  const spindleR = (z) => RS0 * Math.max(0, 1 - (z / ZS) ** 2) ** 0.8;
  const SHELL_Z = range(5).map((k) => ZS * (0.78 - 0.37 * k));
  /** The azimuth of the critical meridian: towards the viewer of the panorama. */
  const MERID = -PI / 2 - 0.42;
  const zeroZ = (g) => ZS * (0.66 - (1.34 * (g - 12)) / 23);
  /** The dent of a counterfactual zero at 1/2 ± δ: a Gaussian pit on the spindle (MODEL), and its centre. */
  const DENT_K = 3.2;
  function dentAt(z, phi, delta) {
    if (delta <= 0) return 0;
    let s = 0;
    for (const g of ZEROS) {
      const zc = zeroZ(g);
      for (const sgn of [1, -1]) {
        let dp = phi - (MERID + sgn * DENT_K * delta);
        dp = Math.atan2(sn(dp), cs(dp));
        s += Math.exp(-((z - zc) ** 2) / 0.012 - dp * dp / 0.06);
      }
    }
    return Math.min(1, s) * Math.min(1, delta / 0.1);
  }
  const spindleAt = (z, phi, delta) => {
    const r = spindleR(z) * (1 - 0.22 * dentAt(z, phi, delta));
    return [r * cs(phi), r * sn(phi), z];
  };
  /** The front point of shell k: on its ring, on the side of the viewer. */
  const shellFront = (k) => {
    const az = Math.atan2(cam.D[1], cam.D[0]),
      r = spindleR(SHELL_Z[k]) + 0.02;
    return [r * cs(az), r * sn(az), SHELL_Z[k]];
  };
  function drawHecke(m) {
    const { exact } = weight(),
      h = m.hecke,
      delta = h.delta;
    // a cutaway: the half away from the viewer is solid, the half towards the viewer is glass, so that the shells inside show
    const az = Math.atan2(cam.D[1], cam.D[0]),
      spin = { colors: [P.stage, P.cyan, P.magenta], range: [-0.6, 1.4], grid: { every: [9, 6], alpha: 0.12 } };
    surf('spindleBack', (u, v) => spindleAt(lerp(-ZS, ZS, u), v, delta), { ...spin, u: [0, 1], v: [az + PI / 2, az + 1.5 * PI], nu: 90, nv: 36, value: (u, v) => dentAt(lerp(-ZS, ZS, u), v, delta) });
    surf('spindleFront', (u, v) => spindleAt(lerp(-ZS, ZS, u), v, delta), { ...spin, u: [0, 1], v: [az - PI / 2, az + PI / 2], nu: 90, nv: 36, value: (u, v) => dentAt(lerp(-ZS, ZS, u), v, delta), occlude: false }, 0.34);
    // the critical meridian Re ρ = 1/2 and the zeros on it; at δ > 0 each zero leaves as a pair at 1/2 ± δ
    const merid = sample(80, (u) => {
      const z = lerp(-ZS * 0.985, ZS * 0.985, u),
        r = spindleR(z) + 0.012;
      return [r * cs(MERID), r * sn(MERID), z];
    });
    tube('meridian', merid, P.cyan, 0.008, exact, 0.6);
    ZEROS.forEach((g, n) => {
      const z = zeroZ(g);
      for (const sgn of delta > 0 ? [1, -1] : [0]) {
        const phi = MERID + sgn * DENT_K * delta,
          p = spindleAt(z, phi, delta);
        sc.bead(add(p, scale(unit([cs(phi), sn(phi), 0]), 0.02)), { color: delta > 0 ? P.magenta : P.cyan, r: 4, key: `zero${n}${sgn}` });
      }
    });
    // the five shells: the ring is the bound |λ| = 2√5 (the spindle itself), the beads are the eigenvalues λ
    SHELLS.forEach((shell, k) => {
      const z = SHELL_Z[k],
        R = spindleR(z),
        on = k === h.k,
        over = sign(minMargin(shell)) < 0;
      loop('shell' + k, [0, 0, z], [0, 0, 1], R + 0.012, over ? P.magenta : P.cyan, on ? 0.011 : 0.006, on ? 1 : 0.7, 0.5);
      sc.fan(rim([0, 0, z], R, 36), { fill: over ? P.magenta : P.cyan, alpha: on ? 0.2 : 0.08 });
      const az = Math.atan2(cam.D[1], cam.D[0]) + PI / 2;
      shell.levels.forEach((lv, i) => {
        const rr = (R * abs(lv.lam)) / Math.sqrt(4 * HP),
          dir = lv.lam >= 0 ? 1 : -1,
          p = [dir * rr * cs(az), dir * rr * sn(az), z];
        if (over) {
          tube('spike' + k, [[dir * R * cs(az), dir * R * sn(az), z], p], P.magenta, 0.012, 1, 0.6);
          sc.bead(p, { color: P.magenta, r: on ? 5.5 : 4.2, key: `lam${k}-${i}` });
        } else {
          tube(`spoke${k}-${i}`, [[0, 0, z], p], P.ink, 0.004, 0.7, 0.2);
          sc.bead(p, { color: P.ink, r: on ? 4.6 : 3.4, key: `lam${k}-${i}` });
        }
      });
    });
    tube('axis', [
      [0, 0, -ZS - 0.12],
      [0, 0, ZS + 0.12]
    ], P.ink, 0.005, 0.4, 0.2);
  }

  /* ---------- card 3: the bottle against the hemisphere of ℝP² ---------- */
  const BOT_AT = [-1.18, 0, 0],
    SB = 0.5;
  /** The bottle in the world: upright (its height along z), its mirror plane y = 0, left of the centre. */
  const Bw = (u, v) => {
    const p = bottle(u, v);
    return [BOT_AT[0] + SB * (p[0] - 0.15), SB * p[2], SB * (p[1] - 2.1)];
  };
  const RPC = [1.2, 0, -0.32],
    RPR = 0.92;
  const rpAt = (d) => add(RPC, scale(unit(d), RPR));
  const sideWeights = () => ({ bottle: state.side === 'rp' ? 0.25 : 1, rp: state.side === 'bottle' ? 0.25 : 1 });
  /** The point of ℝP² of the walker: (sin ψ, 0, cos ψ), shown on the upper hemisphere (its antipode below the equator). */
  const rpWalker = (psi) => {
    const p = [sn(psi), 0, cs(psi)];
    return p[2] < 0 ? scale(p, -1) : p;
  };
  function drawDuel(m) {
    const { exact, model } = weight(),
      w = sideWeights(),
      d = m.duel;
    // the bottle, coloured by its Gaussian curvature (magenta K < 0, ink K ≈ 0, cyan K > 0), half glass
    surf('bottle', Bw, { u: [0, PI], v: [0, TAU], nu: KN[0], nv: KN[1], colors: [P.magenta, P.ink, P.cyan], range: [-1, 1], value: (u, v) => Math.tanh(kAt(u, v) / 1.4), grid: { every: [8, 8], alpha: 0.12 }, occlude: false }, 0.78 * w.bottle);
    tube('double', DC.pts.map((p) => Bw(p.u2, p.v2)), P.magenta, 0.012, w.bottle, 0.7);
    // the walker on the bottle: the loop v = 3π/2 closes at u = π, where B(π, v) = B(0, π − v) = B(0, −π/2)
    tube('walk', sample(80, (s) => Bw(PI * s, WALK_V)), P.ink, 0.005, 0.55 * w.bottle, 0.2);
    // ℝP²: the upper hemisphere (K ≡ +1) with the equator glued to itself by antipodes; the lower half is glass
    surf('rp', (u, v) => rpAt([sn(u) * cs(v), sn(u) * sn(v), cs(u)]), { u: [0, PI / 2], v: [0, TAU], nu: 24, nv: 72, colors: [P.stage, P.cyan], range: [-0.7, 1], value: (u) => cs(u), grid: { every: [4, 9], alpha: 0.16 } }, w.rp);
    surf('rpLow', (u, v) => rpAt([sn(u) * cs(v), sn(u) * sn(v), cs(u)]), { u: [PI / 2, PI], v: [0, TAU], nu: 24, nv: 72, colors: [P.stage, P.violet], range: [-0.9, 0.6], value: (u) => -cs(u), grid: { every: [4, 9], alpha: 0.16 } }, w.rp);
    loop('equator', RPC, [0, 0, 1], RPR + 0.01, P.violet, 0.009, w.rp, 0.5);
    range(6).forEach((k) => {
      const a = (PI * k) / 6 + 0.26,
        p = rpAt([cs(a), sn(a), 0]),
        q = rpAt([-cs(a), -sn(a), 0]);
      sc.line([p, q], { color: P.violet, width: 1.1, dash: [4, 4], alpha: 0.55 * model * w.rp });
      sc.bead(p, { color: P.violet, r: 3, alpha: w.rp });
      sc.bead(q, { color: P.violet, r: 3, alpha: w.rp });
    });
    RP_POINTS.forEach((q, k) => {
      const v = q.slice(1),
        top = v[2] >= 0 ? v : scale(v, -1);
      sc.bead(rpAt(top), { color: P.cyan, r: 3.4, alpha: w.rp, key: 'rq' + k });
    });
    // the walker on ℝP²: past the equator it reappears at the antipode, on the same upper hemisphere
    const psi = d.psi,
      raw = [sn(psi), 0, cs(psi)];
    if (raw[2] < 0) sc.line([rpAt(raw), rpAt(scale(raw, -1))], { color: P.violet, width: 1.3, dash: [3, 3], alpha: 0.8 * w.rp });
  }

  /* ---------- card 4: the dome of 64 leaves and the Klein throat ---------- */
  const RD = 1.3;
  const C0 = unit([1, 1, 1]);
  /** The rotation that takes the centre of the octant (1, 1, 1)/√3 to the zenith. */
  const ROT = (() => {
    const axis = unit(cross(C0, [0, 0, 1])),
      ang = Math.acos(clamp(dot(C0, [0, 0, 1]), -1, 1));
    return (v) => kit.v3.rot(v, axis, ang);
  })();
  const tangentFrame = (m, toward) => {
    const f1 = unit(sub(toward, scale(m, dot(toward, m))));
    return [f1, cross(m, f1)];
  };
  const OCT_FRAME = tangentFrame(C0, [1, 0, 0]);
  const gnom = (d, m, [f1, f2]) => [dot(d, f1) / dot(d, m), dot(d, f2) / dot(d, m)];
  const ungnom = ([X, Y], m, [f1, f2]) => unit(add(m, add(scale(f1, X), scale(f2, Y))));
  const circumR = (pts) => {
    const c = scale(pts.reduce((s, p) => add(s, p), [0, 0]), 1 / pts.length);
    return Math.max(...pts.map((p) => hypot(p[0] - c[0], p[1] - c[1])));
  };
  const OCT_R = circumR(OCTANT.map((v) => gnom(v.map(Number), C0, OCT_FRAME)));
  const fl = (v) => v.map(Number);
  /** The drawn directions of the three corners of every leaf of a generation, in the dome's own frame (before ROT). */
  function leafDirs(gen, frame) {
    if (gen.g === 0) return gen.leaves.map((t) => t.map((v) => unit(fl(v))));
    if (frame === 'intrinsic') {
      // the frame reset: the host leaf is the new input frame, the throat leaves the column swap P = [e₂, e₁, e₃] per pass
      const swap = gen.g % 2 === 1;
      return TEMPLATE.map((t) => t.map((v) => unit(swap ? [Number(v[1]), Number(v[0]), Number(v[2])] : fl(v))));
    }
    // the ambient embedding: the true directions, magnified about the image of the octant by a similarity of the chart
    const U = gen.host,
      imgs = [throatVec(U, OCTANT[0]), throatVec(U, OCTANT[1]), throatVec(U, OCTANT[2])].map((v) => unit(fl(v))),
      m = unit(imgs.reduce((s, p) => add(s, p), [0, 0, 0])),
      fr = tangentFrame(m, imgs[0]),
      k = OCT_R / circumR(imgs.map((d) => gnom(d, m, fr))),
      c0 = scale(imgs.map((d) => gnom(d, m, fr)).reduce((s, p) => add(s, p), [0, 0]), 1 / 3),
      o0 = scale(OCTANT.map((v) => gnom(fl(v), C0, OCT_FRAME)).reduce((s, p) => add(s, p), [0, 0]), 1 / 3);
    return gen.leaves.map((t) => t.map((v) => ungnom(add(o0, scale(sub(gnom(unit(fl(v)), m, fr), c0), k)), C0, OCT_FRAME)));
  }
  const DIRS = new Map();
  const dirsFor = (gen, frame, sel) => {
    const key = [gen.g, frame, sel.join(',')].join('|');
    if (!DIRS.has(key)) DIRS.set(key, leafDirs(gen, frame));
    return DIRS.get(key);
  };
  const NSUB = 3;
  /** The mesh of a dome: each leaf as NSUB² small spherical triangles on the sphere of radius RD. */
  function domeMesh(gen, dirs, place) {
    const vertices = [],
      faces = [],
      owner = [];
    const lift = () => 1;
    dirs.forEach((tri, k) => {
      const rr = RD * lift(k),
        at = (i, j) => place(scale(unit(add(add(scale(tri[0], NSUB - i - j), scale(tri[1], i)), scale(tri[2], j))), rr)),
        idx = new Map();
      for (let i = 0; i <= NSUB; i++)
        for (let j = 0; j <= NSUB - i; j++) {
          idx.set(i + ',' + j, vertices.length);
          vertices.push(at(i, j));
        }
      for (let i = 0; i < NSUB; i++)
        for (let j = 0; j < NSUB - i; j++) {
          faces.push([idx.get(i + ',' + j), idx.get(i + 1 + ',' + j), idx.get(i + ',' + (j + 1))]);
          owner.push(k);
          if (i + j < NSUB - 1) {
            faces.push([idx.get(i + 1 + ',' + j), idx.get(i + 1 + ',' + (j + 1)), idx.get(i + ',' + (j + 1))]);
            owner.push(k);
          }
        }
    });
    return { vertices, faces, owner };
  }
  const polColor = (gen) => (gen.polarity < 0 ? P.violet : P.cyan);
  /** The world point of the centroid of leaf k of a generation (with its relief), as drawn at rest. */
  function leafCentroid(gen, dirs, k, place = (p) => ROT(p)) {
    const tri = dirs[k],
      lift = 1;
    return place(scale(unit(add(add(tri[0], tri[1]), tri[2])), RD * lift + 0.015));
  }
  function leafOutline(gen, dirs, k, place = (p) => ROT(p)) {
    const tri = dirs[k],
      lift = 1;
    return [0, 1, 2, 0].flatMap((i, n) => (n === 3 ? [] : sample(10, (s) => place(scale(unit(mix(tri[i], tri[(i + 1) % 3], s)), RD * lift + 0.012)))));
  }
  /* Gen 2 shows the pass that made it: Gen 1 (violet), small, on the left of the panorama, and the throat of its host
     leaf arching over onto the restored cyan dome of Gen 2, as Gen 0 and Gen 1 show their throat into the next one */
  const SRC_S = 0.45,
    SRC_DIR = (() => {
      const R = basis(...CAMS.klein.panorama).R;
      return unit([-R[0], -R[1], 0]);
    })(),
    SRC_C = add(scale(SRC_DIR, 2.05), [0, 0, 0.3]);
  const placeSrc = (p) => add(scale(ROT(p), SRC_S), SRC_C);
  /** The second throat as a cubic Bézier: it leaves the host leaf of Gen 1 along the leaf's normal and lands along the
      normal on the dome of Gen 2, 28° from its apex towards Gen 1 (inside the octant cap, whose inscribed radius is 35.3°). */
  function archOf(src, sdirs, host) {
    const P0 = leafCentroid(src, sdirs, host, placeSrc),
      n0 = unit(sub(P0, SRC_C)),
      d3 = unit(add([0, 0, 1], scale(SRC_DIR, Math.tan((28 * PI) / 180)))),
      P3 = scale(d3, RD + 0.01);
    return [P0, add(P0, scale(n0, 0.85)), add(P3, scale(d3, 0.75)), P3];
  }
  const bez = ([a, b, c, d], u) => {
    const v = 1 - u;
    return add(add(scale(a, v * v * v), scale(b, 3 * v * v * u)), add(scale(c, 3 * v * u * u), scale(d, u * u * u)));
  };
  const bezD = ([a, b, c, d], u) => {
    const v = 1 - u;
    return add(add(scale(sub(b, a), 3 * v * v), scale(sub(c, b), 6 * v * u)), scale(sub(d, c), 3 * u * u));
  };
  /** The source of Gen 2 as drawn: Gen 1, its dome directions and the arch of its host leaf. */
  const kleinSource = () => {
    const src = gensFor(state.sel)[1],
      sdirs = dirsFor(src, state.frame, state.sel);
    return { src, sdirs, host: state.sel[1], arch: archOf(src, sdirs, state.sel[1]) };
  };
  let kleinPick = null;
  function drawKlein(m) {
    const { model } = weight(),
      kl = m.klein,
      g = kl.k,
      f = kl.f,
      gen = kl.gen,
      dirs = dirsFor(gen, kl.frame, state.sel);
    // the main dome: generation g; while the rail moves on it shrinks and sinks, the next one comes out of the throat
    const s0 = 1 - 0.78 * f,
      d0 = [0, 0, -1.1 * f],
      placeMain = (p) => add(scale(ROT(p), s0), d0);
    const mesh = domeMesh(gen, dirs, placeMain);
    sc.poly('dome' + g, mesh, { colors: mesh.faces.map(() => polColor(gen)), edges: P.ink, pick: f === 0, id: 'dome' });
    kleinPick = f === 0 ? { owner: mesh.owner } : null;
    // the chosen leaf: an amber outline and ring (no fill)
    const sel = kl.sel,
      cen = leafCentroid(gen, dirs, sel, placeMain);
    tube('selLine', leafOutline(gen, dirs, sel, placeMain), P.amber, 0.009 * s0 + 0.002, 1, 0.6);
    sc.ring(cen, { color: P.amber, r: 9, normal: unit(sub(cen, d0)), key: 'selRing' });
    if (g < 2) {
      // the throat: an hourglass of revolution along the normal of the chosen leaf, U = [b, a, c] with det U < 0
      const next = kl.gens[g + 1],
        n = unit(sub(cen, d0)),
        base = cen,
        H = 0.95 * s0 + 0.12,
        [e1, e2] = tangentFrame(n, Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]),
        rad = (s) => (0.035 + 0.12 * (2 * s - 1) ** 2) * (0.6 + 0.4 * s0);
      surf('throat', (u, v) => add(add(base, scale(n, u * H)), add(scale(e1, rad(u) * cs(v)), scale(e2, rad(u) * sn(v)))), { u: [0, 1], v: [0, TAU], nu: 24, nv: 36, color: P.violet, grid: { every: [6, 6], alpha: 0.18 } }, Math.max(0.35, model));
      // the next generation: a small dome on the throat that grows into the main place as the rail moves
      const top = add(base, scale(n, H)),
        s1 = lerp(0.3, 1, f),
        ax = unit(mix(n, [0, 0, 1], f)),
        c1 = mix(add(top, scale(ax, -RD * 0.58 * 0.3)), [0, 0, 0], f),
        spin = (p) => {
          // carry the zenith of the dome onto the axis ax
          const a = unit(cross([0, 0, 1], ax)),
            ang = Math.acos(clamp(ax[2], -1, 1));
          return ang < 1e-6 ? p : kit.v3.rot(p, a, ang);
        },
        placeNext = (p) => add(c1, scale(spin(ROT(p)), s1));
      const ndirs = dirsFor(next, kl.frame, state.sel),
        nmesh = domeMesh(next, ndirs, placeNext);
      sc.poly('next' + (g + 1), nmesh, { colors: nmesh.faces.map(() => polColor(next)), edges: P.ink, pick: false });
    } else {
      // Gen 2: Gen 1 (yin, violet) on the left with its host leaf outlined in ink; the violet throat U = [b, a, c] of
      // that leaf narrows at its waist and opens onto the cyan dome of Gen 2 (yang)
      const { src, sdirs, host, arch } = kleinSource(),
        smesh = domeMesh(src, sdirs, placeSrc);
      sc.poly('source1', smesh, { colors: smesh.faces.map(() => polColor(src)), edges: P.ink, pick: false });
      tube('srcHost', leafOutline(src, sdirs, host, placeSrc), P.ink, 0.006, 1, 0.5);
      const N = unit(cross(sub(arch[3], arch[0]), [0, 0, 1])),
        rad = (u) => 0.03 + (u < 0.5 ? 0.035 : 0.1) * (2 * u - 1) ** 2;
      surf(
        'throat2',
        (u, v) => {
          const c = bez(arch, u),
            e2 = unit(cross(bezD(arch, u), N));
          return add(c, add(scale(N, rad(u) * cs(v)), scale(e2, rad(u) * sn(v))));
        },
        { u: [0, 1], v: [0, TAU], nu: 40, nv: 28, color: P.violet, grid: { every: [8, 7], alpha: 0.18 } },
        Math.max(0.35, model)
      );
    }
  }

  /* ---------- card 5: the seven-ring wheel around the Base-64 engine ---------- */
  const RW = 1.78;
  /** The place of ring k on the wheel when the rail stands at t: ring t faces the viewer. */
  const ringAt = (k, t) => {
    const a = -PI / 2 + (TAU * (k - t)) / RINGS.length;
    return [RW * cs(a), RW * sn(a), 0];
  };
  const GLYPH = 0.3;
  /** The number of ring k stands outside its circle (outside the amber halo, the larger of the two circles), on the
      line from the centre of the wheel to the ring as seen on the screen: off the circles, the rim and the spokes. */
  const RING_TAG = GLYPH * 1.75 + 0.2;
  const outward = (p) => {
    const x = dot(p, cam.R),
      y = dot(p, cam.U),
      d = hypot(x, y) || 1;
    return add(p, add(scale(cam.R, (x / d) * RING_TAG), scale(cam.U, (y / d) * RING_TAG)));
  };
  const ringTagAt = (k, t) => outward(ringAt(k, t));
  function discMesh(c, r, h, n = 24) {
    const ring = (z) => range(n).map((k) => [c[0] + r * cs((TAU * k) / n), c[1] + r * sn((TAU * k) / n), c[2] + z]);
    return { vertices: [...ring(-h / 2), ...ring(h / 2)], faces: [range(n).reverse(), range(n).map((k) => n + k), ...range(n).map((k) => [k, (k + 1) % n, n + ((k + 1) % n), n + k])] };
  }
  function cubeMesh(c, s, turn = (d) => d) {
    const h = s / 2,
      v = [
        [-1, -1, -1],
        [1, -1, -1],
        [1, 1, -1],
        [-1, 1, -1],
        [-1, -1, 1],
        [1, -1, 1],
        [1, 1, 1],
        [-1, 1, 1]
      ].map((d) => add(c, turn(scale(d, h))));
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
  }
  const merge = (meshes) => {
    const vertices = [],
      faces = [];
    for (const mm of meshes) {
      const o = vertices.length;
      vertices.push(...mm.vertices);
      faces.push(...mm.faces.map((f) => f.map((i) => i + o)));
    }
    return { vertices, faces };
  };
  function drawGlyph(k, p, s, on) {
    const a = on ? 1 : 0.8;
    switch (RINGS[k].key) {
      case 'axiom':
        // the octant of the sphere, its bounding box [0, 1]³ centred on the ring's place
        surf('g-axiom', (u, v) => add(p, scale([sn(u) * cs(v) - 0.5, sn(u) * sn(v) - 0.5, cs(u) - 0.5], s * 1.2)), { u: [0, PI / 2], v: [0, PI / 2], nu: 10, nv: 10, color: P.cyan, grid: { every: [5, 5], alpha: 0.3 } }, a);
        break;
      case 'jet':
        solid('g-jet', merge([0, 1, 2].map((i) => discMesh(add(p, [0, 0, s * (0.55 * i - 0.5)]), s * [1, 1, 0.5][i] * 0.9, s * 0.22))), { color: P.cyan }, a);
        loop('g-jet-cube', add(p, [0, 0, s * 1.15]), [0, 0, 1], s * 0.3, P.ink, 0.005, 0.6, 0.2);
        break;
      case 'primes':
        surf('g-primes', (u, v) => {
          const z = lerp(-1, 1, u),
            r = 0.55 * Math.max(0, 1 - z * z) ** 0.8;
          return add(p, scale([r * cs(v), r * sn(v), z], s * 1.1));
        }, { u: [0, 1], v: [0, TAU], nu: 20, nv: 24, color: P.cyan, grid: { every: [5, 6], alpha: 0.2 } }, a);
        break;
      case 'gates': {
        // the 4 × 4 × 4 lattice turned a little about z and x, so that its depth layers do not hide behind its front
        // columns and the 64 gates read as a cube of cubes
        const turn = (d) => kit.v3.rot(kit.v3.rot(d, [0, 0, 1], 0.55), [1, 0, 0], 0.32),
          cubes = [];
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let l = 0; l < 4; l++) cubes.push(cubeMesh(add(p, turn(scale([i - 1.5, j - 1.5, l - 1.5], s * 0.46))), s * 0.27, turn));
        solid('g-gates', merge(cubes), { color: P.cyan }, a);
        break;
      }
      case 'taiji':
        surf('g-taiji', (u, v) => add(p, scale([(1 + 0.42 * v * cs(u / 2)) * cs(u), (1 + 0.42 * v * cs(u / 2)) * sn(u), 0.42 * v * sn(u / 2)], s)), { u: [0, TAU], v: [-1, 1], nu: 48, nv: 6, color: P.violet, grid: { every: [8, 3], alpha: 0.2 } }, a);
        break;
      case 'clock': {
        const share = fval(CIRCLE.kappa),
          arc = (a0, a1) => sample(24, (t) => add(p, scale([cs(lerp(a0, a1, t)), 0, sn(lerp(a0, a1, t))], s * 1.05)));
        tube('g-clock-k', arc(0, (PI / 2) * share), P.cyan, 0.022, a, 0.5);
        tube('g-clock-s', arc((PI / 2) * share, PI / 2), P.violet, 0.022, a, 0.5);
        tube('g-clock-r', arc(PI / 2, TAU), P.ink, 0.008, 0.7 * a, 0.2);
        sc.bead(add(p, scale([cs((PI / 2) * share), 0, sn((PI / 2) * share)], s * 1.05)), { color: P.ink, r: 3.6 });
        break;
      }
      default: {
        [0, 1, 2].forEach((i) => {
          const a2 = (TAU * i) / 3 + PI / 2;
          tube('g-tri' + i, [p, add(p, scale([cs(a2), sn(a2), 0], s * 1.15))], P.ink, 0.012, a, 0.3);
        });
        const q = QUAD.deleted.map(fval);
        surf('g-quad', (u, v) => add(p, scale([sn(u) * cs(v) * (1 + 0.4 * q[0]), sn(u) * sn(v) * (1 + 0.4 * q[1]), cs(u) * (1 + 0.4 * q[2])], s * 0.62)), { u: [0, PI], v: [0, TAU], nu: 14, nv: 20, color: P.cyan, grid: { every: [7, 5], alpha: 0.2 } }, a);
      }
    }
  }
  function drawWheel(m) {
    const { model } = weight(),
      wh = m.wheel,
      t = wh.t;
    // the Base-64 engine at the centre: the template dome, small, and its violet throat ring
    const gen0 = gensFor(state.sel)[0],
      dirs = dirsFor(gen0, 'intrinsic', state.sel),
      place = (p) => add(scale(ROT(p), 0.34), [0, 0, -0.16]),
      mesh = domeMesh(gen0, dirs, place);
    sc.poly('engine', mesh, { colors: mesh.faces.map(() => P.cyan), edges: P.ink, pick: false });
    const gen1 = gensFor(state.sel)[1],
      dirs1 = dirsFor(gen1, 'intrinsic', state.sel),
      place1 = (p) => {
        const q = ROT(p);
        return add(scale([q[0], q[1], -q[2]], 0.34), [0, 0, 0.86]);
      },
      mesh1 = domeMesh(gen1, dirs1, place1);
    sc.poly('engineYin', mesh1, { colors: mesh1.faces.map(() => P.violet), edges: P.ink, pick: false });
    loop('waist', [0, 0, 0.35], [0, 0, 1], 0.5, P.cyan, 0.005, 0.8, 0.4);
    tube('engineThroat', sample(40, (s) => [0.13 * cs(TAU * s), 0.13 * sn(TAU * s), 0.35]), P.violet, 0.018, 0.6 + 0.4 * model, 0.5);
    tube('engineAxis', [[0, 0, 0.29], [0, 0, 0.41]], P.violet, 0.01, 0.6 + 0.4 * model, 0.4);
    // the ink armature: the rim and seven spokes
    loop('wheelRim', [0, 0, 0], [0, 0, 1], RW, P.ink, 0.006, 0.55, 0.2);
    RINGS.forEach((_, k) => {
      const p = ringAt(k, t),
        on = k === wh.k;
      tube('spoke' + k, [scale(unit(p), 0.62), scale(unit(p), RW - 0.34)], P.ink, 0.005, 0.5, 0.2);
      drawGlyph(k, p, GLYPH * (on ? 1.15 : 0.9), on);
      if (!on) loop('node' + k, p, cam.D, GLYPH * 1.45, P.ink, 0.004, 0.35, 0.2);
    });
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
  const rim = (c, r, n = 24, z = 0) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), z]));
  const EXTENT = {
    curv: () => grow(around([...rim([0, 0, 0], RP, 24, 0), [0, 0, AH + 0.66], [0, 0, -AH - 0.1], ...rim([0, 0, 0], RP, 12, -0.5)]), 0.05),
    hecke: () => grow(around([...rim([0, 0, 0], RS0 * 1.4, 16), [0, 0, ZS + 0.15], [0, 0, -ZS - 0.15], ...rim([0, 0, SHELL_Z[0]], spindleR(SHELL_Z[0]) * 1.45, 8)]), 0.06),
    duel: () => grow(around([...[0, 0.5, 1].flatMap((s) => rim([BOT_AT[0], 0, lerp(-1.05, 1.05, s)], 0.88, 10)), ...rim(RPC, RPR, 16), add(RPC, [0, 0, RPR]), add(RPC, [0, 0, -RPR])]), 0.05),
    klein: () =>
      grow(
        around([
          ...rim([0, 0, RD * 0.5], RD * 0.86, 16),
          [0, 0, RD * 1.02],
          ...(state.at.klein >= 2
            ? [...rim(add(SRC_C, [0, 0, 0.42]), RD * SRC_S * 0.9, 12), add(SRC_C, [0, 0, -0.3]),...sample(12, (u) => bez(kleinSource().arch, u)).map((p) => add(p, [0, 0, 0.12]))]
            : [[0, 0, RD + 1.25], ...rim([0, 0, RD + 0.9], 0.5, 8)])
        ]),
        0.06
      ),
    wheel: () => grow(around([...rim([0, 0, 0], RW + 0.45, 24), [0, 0, 1.0], [0, 0, -0.75], add([0, -RW, 0], scale(cam.U, -0.62)), add([0, -RW, 0], scale(cam.U, 0.62)), ...rim([0, 0, 0], RW, 28).map(outward)]), 0.12)
  };
  /* the room of the title: while a card, a lens and a size last, a line that gets shorter gives none of it back, so that
     the picture keeps its place under a drag */
  const title = { key: '', top: 0 };
  let dragging = null;
  function fit() {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H || dragging != null) return;
    const box = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend');
    const key = [state.scene, state.lens, state.side, state.scene === 'klein' && state.at.klein >= 2, document.documentElement.dataset.lang, W, H, TRV.still].join();
    if (key !== title.key || TRV.still) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, box.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    const [x0, x1, y0, y1] = EXTENT[state.scene]();
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- words: names, title, legend, notes and labels ---------- */
  const SCENE_NAME = {
    curv: [
      ['格拉姆正定表盘', 'Gram positivity dial'],
      ['外凸穹顶 · 平面 · 鞍面', 'Dome · plane · saddle']
    ],
    hecke: [
      ['赫克—黎曼凸盾', 'Hecke–Riemann shield'],
      ['极小圆弧纺锤 <span class="nm">ℬ</span><sub>Ω</sub>', 'Minimal-arc spindle <span class="nm">ℬ</span><sub>Ω</sub>']
    ],
    duel: [
      ['高斯—博内对决', 'Gauss–Bonnet duel'],
      ['欧氏鞍颈 · 射影常曲率', 'Euclidean neck · projective curvature']
    ],
    klein: [
      ['64 补片钻探', '64-patch drilling'],
      ['Base-64 克莱因喉', 'Base-64 Klein throat']
    ],
    wheel: [
      ['七环总串联', 'Seven-ring synthesis'],
      ['七环克莱因引擎', 'Seven-ring Klein engine']
    ]
  };
  const pol = (n) => (n > 0 ? L('阳 +', 'yang +') : L('阴 −', 'yin −'));
  const genWord = (g) => `Gen ${g}`;
  /** The determinants of a generation by class, as +1:27 · +2:27 · …. */
  const countsText = (gen) => gen.counts.map(([d, n]) => `${d > 0n ? '+' : '−'}${babs(d)}:${n}`).join(' · ');
  function bigline(m) {
    const s = state.scene;
    const key = {
      curv: () => (m.curv.exact ? `detGram3 = ${fstr(m.curv.stop.det)}` : `detGram3 ${approx(m.curv.c, 3)}`),
      hecke: () => `j = ${m.hecke.shell.j} · 20 − λ² ${sign(minMargin(m.hecke.shell)) < 0 ? '= ' : '≥ '}${fstr(minMargin(m.hecke.shell))}`,
      duel: () => `K ${approx(m.duel.K, 2)} · ℝP²: K = 1`,
      klein: () => `${genWord(m.klein.k)} · #${m.klein.sel} · det₃ = ${int(m.klein.gen.dets[m.klein.sel])}`,
      wheel: () => `${m.wheel.k + 1} · ${L(...m.wheel.ring.name)}`
    };
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${key[s]()}</span>`;
  }
  function subline(m) {
    const lens = state.lens;
    switch (state.scene) {
      case 'curv': {
        const st = m.curv.stop,
          c = m.curv.c;
        if (!m.curv.exact) return L(`表盘在两站之间：曲面跟着 detGram3 连续变形。`, `Between two stops: the patch deforms with detGram3.`);
        if (st.real)
          return lens
            ? L(`${L(...st.name)}：detGram3 ${sign(st.det) > 0 ? '> 0，补片向外鼓（K > 0）' : '= 0，三条方向共面，补片压成平面'}。`, `${L(...st.name)}: detGram3 ${sign(st.det) > 0 ? '> 0, the patch bulges outward (K > 0)' : '= 0, the three directions are coplanar and the patch is flat'}.`)
            : L(`${L(...st.name)}：det U = ${int(st.detU)}，detGram3 = det U²/(${st.n2.map(int).join('·')}) = ${fstr(st.det)}。`, `${L(...st.name)}: det U = ${int(st.detU)}, detGram3 = det U²/(${st.n2.map(int).join('·')}) = ${fstr(st.det)}.`);
        return L(`${L(...st.name)}：detGram3 = ${fstr(st.det)} < 0，最小特征值 ${st.eigQ ? '= ' + fstr(st.eigQ[0]) : approx(st.eig[0], 4)}，没有实向量能实现它（反事实）。`, `${L(...st.name)}: detGram3 = ${fstr(st.det)} < 0, least eigenvalue ${st.eigQ ? '= ' + fstr(st.eigQ[0]) : approx(st.eig[0], 4)}; no real vectors realize it (counterfactual).`) + (c < 0 ? '' : '');
      }
      case 'hecke': {
        const sh = m.hecke.shell,
          over = sign(minMargin(sh)) < 0;
        const lam = sh.levels.map((lv) => `λ² = ${fstr(lv.lam2)}`).join(L('、', ', '));
        if (over) return L(`j = 0 是常值壳：六枚旋子之和为 6，${lam}，超出 4p = 20，余量 −16（被 f ⊥ 常数排除）。`, `j = 0 is the constant shell: the six rotors add to 6, ${lam}, beyond 4p = 20, margin −16 (excluded by f ⊥ constants).`);
        return (
          L(`j = ${sh.j}：${lam}，都在 4p = 20 之内。`, `j = ${sh.j}: ${lam}, all within 4p = 20.`) +
          (m.hecke.delta > 0 ? L(` 反事实 δ = ${kit.fix(m.hecke.delta, 2)}：零点成对离开 Re ρ = 1/2，纺锤被压出品红凹坑（MODEL）。`, ` Counterfactual δ = ${kit.fix(m.hecke.delta, 2)}: the zeros leave Re ρ = 1/2 in pairs and dent the spindle magenta (MODEL).`) : L(' 零点都在 Re ρ = 1/2 上（冻结定理）。', ' The zeros lie on Re ρ = 1/2 (frozen theorem).'))
        );
      }
      case 'duel':
        return L(`克莱因瓶在 ℝ³ 里：∫K dA ${approx(GB.total, 3)}，K < 0 的面积占 ${kit.fix(100 * GB.negShare, 1)}%，还有一条自交曲线；ℝP² 的每一块都是 K = +1。`, `The Klein bottle in ℝ³: ∫K dA ${approx(GB.total, 3)}, K < 0 on ${kit.fix(100 * GB.negShare, 1)}% of the area, and a double curve; every patch of ℝP² has K = +1.`);
      case 'klein': {
        const kl = m.klein,
          gen = kl.gen;
        return L(`${genWord(gen.g)}：64/64 detGram3 > 0，极性 ${pol(gen.polarity)}，det₃ ∈ {${countsText(gen)}}。`, `${genWord(gen.g)}: 64/64 detGram3 > 0, polarity ${pol(gen.polarity)}, det₃ ∈ {${countsText(gen)}}.`);
      }
      default:
        return `${RINGS[m.wheel.k].inv()}`;
    }
  }
  function legendItems() {
    switch (state.scene) {
      case 'curv':
        return [
          ['cy', L('外凸 detGram3 > 0', 'convex detGram3 > 0')],
          ['ik', L('平面 detGram3 = 0 · 坐标架', 'flat detGram3 = 0 · frame')],
          ['mg', L('反事实鞍面 detGram3 < 0', 'counterfactual saddle detGram3 < 0')],
          ['am', L('当前一站', 'current stop')]
        ];
      case 'hecke':
        return [
          ['cy', L('外凸纺锤 · 20 − λ² > 0', 'convex spindle · 20 − λ² > 0')],
          ['mg', L('j = 0 越界 · δ > 0 凹坑', 'j = 0 excess · δ > 0 dent')],
          ['ik', L('特征值 λ', 'eigenvalue λ')],
          ['am', L('当前自旋壳', 'current shell')]
        ];
      case 'duel':
        return [
          ['mg', L('K < 0 鞍颈 · 自交曲线', 'K < 0 neck · double curve')],
          ['cy', L('K > 0 · ℝP² 的 K = +1', 'K > 0 · K = +1 on ℝP²')],
          ['vi', L('对径粘合 · 下叶 K = +1', 'antipodal gluing · lower sheet K = +1')],
          ['am', L('行者', 'walker')]
        ];
      case 'klein':
        return [
          ['cy', L('阳 det₃ > 0', 'yang det₃ > 0')],
          ['vi', L('阴 det₃ < 0 · 喉 U = [b, a, c]', 'yin det₃ < 0 · throat U = [b, a, c]')],
          ...(state.at.klein >= 2 ? [['ik', L('Gen 1 的宿主补片', 'host leaf of Gen 1')]] : []),
          ['am', L('选中的补片', 'chosen leaf')]
        ];
      default:
        return [
          ['ik', L('七环轮架', 'seven-ring armature')],
          ['cy', L('外凸微缩件', 'convex miniature')],
          ['vi', L('喉 · 认同桥', 'throat · identification bridge')],
          ['am', L('当前环', 'current ring')]
        ];
    }
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    switch (state.scene) {
      case 'curv':
        return {
          long: [
            '表盘从反事实鞍面走到八分体穹顶：detGram3 为正时补片向外鼓（青），为零时三条方向共面、平行六面体压平（墨），为负的格拉姆在实数里画不出来，只剩内凹的鞍面（品红）。',
            'The dial runs from the counterfactual saddle to the octant dome: with detGram3 > 0 the patch bulges outward (cyan), at 0 the three directions are coplanar and the parallelepiped is flat (ink), and a negative Gram has no real picture, only an inward saddle (magenta).'
          ],
          fig: ['detGram3 > 0 外鼓（青），= 0 压平（墨），< 0 只是反事实鞍面（品红）。', 'detGram3 > 0 bulges (cyan), = 0 is flat (ink), < 0 is only a counterfactual saddle (magenta).']
        };
      case 'hecke':
        return {
          long: [
            '每一圈是一个自旋壳，圈本身是上界 |λ| = 2√5：j ≥ 1/2 的特征值（墨珠）都在圈内，余量 20 − λ² 为正；j = 0 的常值壳越出纺锤（品红）。青色经线上是 ζ 的零点，Re ρ = 1/2。',
            'Each ring is a spin shell and the ring itself is the bound |λ| = 2√5: for j ≥ 1/2 the eigenvalues (ink beads) stay inside and 20 − λ² > 0; the constant shell j = 0 sticks out (magenta). The zeros of ζ sit on the cyan meridian, Re ρ = 1/2.'
          ],
          fig: ['j ≥ 1/2 的特征值都在圈内，j = 0 越界（品红）；零点在 Re ρ = 1/2 上。', 'For j ≥ 1/2 the eigenvalues stay inside, j = 0 sticks out (magenta); the zeros sit on Re ρ = 1/2.']
        };
      case 'duel':
        return {
          long: [
            '左边是 ℝ³ 里的克莱因瓶：曲率的正负两部分相抵，∫K dA = 0，所以一定有品红的鞍颈，还穿过自己一次。右边是 S² 的两叶（青色上叶、紫色下叶）：对径点粘在一起就是 ℝP²，每一块都是 K = +1，没有鞍点。',
            'Left, the Klein bottle in ℝ³: its positive and negative curvature cancel, ∫K dA = 0, so a magenta saddle neck is forced, and it passes through itself once. Right, the two sheets of S² (cyan above, violet below): glued at antipodes they make ℝP², and every patch has K = +1, no saddle point.'
          ],
          fig: ['瓶子：∫K dA = 0，品红鞍颈与自交；ℝP²：处处 K = +1，对径粘合。', 'Bottle: ∫K dA = 0, magenta neck and a double curve; ℝP²: K = +1 everywhere, antipodes glued.']
        };
      case 'klein':
        return {
          long: [
            '八分体三次中点细分成 64 块补片（青，全是 det₃ > 0）。选一块作宿主，穿过它的克莱因喉 U = [b, a, c]（det U < 0）：64 块子补片都翻成紫色，却仍然 detGram3 > 0；再穿一次，64 块孙补片回到青色。',
            'Three midpoint splits turn the octant into 64 leaves (cyan, all det₃ > 0). Pick one as the host and pass its Klein throat U = [b, a, c] (det U < 0): all 64 children turn violet yet keep detGram3 > 0; one more pass brings all 64 grandchildren back to cyan.'
          ],
          fig: ['穿喉一次：64 块翻成紫色，仍全部外凸；再穿一次回到青色。', 'One pass: all 64 turn violet and stay convex; a second pass brings them back to cyan.']
        };
      default:
        return {
          long: ['七个环绕着 Base-64 引擎排成一圈：转到哪一环，舞台就把它的微缩件、精确不变量与 Lean 锚点推到前面。', 'Seven rings around the Base-64 engine: the ring you turn to comes to the front with its miniature, its exact invariant and its Lean anchors.'],
          fig: ['转到哪一环，它的微缩件与精确不变量就在前面。', 'The ring you turn to comes to the front with its miniature and exact invariant.']
        };
    }
  }
  const kept = (html) => html.replace(/(?:&lt;|[=≈≥<>]) −?\d[\d./]*(?:×10)?[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]*/g, '<span class="nb">$&</span>').replace(/‖|ℚ/g, '<span class="nm">$&</span>');
  const ACTS = {
    curv: ['下一站', 'Next stop'],
    hecke: ['下一自旋壳', 'Next shell'],
    duel: ['换一侧', 'Other side'],
    klein: ['钻入下一代', 'Drill on'],
    wheel: ['下一环', 'Next ring']
  };
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const b = $('stageAct'),
      text = L(...ACTS[state.scene]);
    b.hidden = TRV.still;
    if (b.textContent !== text) b.textContent = text;
    const pill = {
      curv: ['detGram3', m.curv.exact ? fstr(m.curv.stop.det) : '≈ ' + kit.fix(m.curv.c, 2)],
      hecke: ['20 − λ²', fstr(minMargin(m.hecke.shell))],
      duel: ['∫K dA', '≈ 0'],
      klein: ['det₃', `${m.klein.gen.polarity > 0 ? '+' : '−'} · ${genWord(m.klein.k)}`],
      wheel: [L('环', 'Ring'), `${m.wheel.k + 1}/7`]
    }[state.scene];
    $('scenePill').innerHTML = `${pill[0]} <strong>${pill[1]}</strong>`;
    $('keyPill').innerHTML = `${L('透镜', 'Lens')} <strong>${state.lens ? 'MODEL' : 'LEAN ✓ / NUM'}</strong>`;
  }
  /* labels on the stage */
  /** A label beside its anchor: its near edge `gap` pixels from the anchor on the side `side` (+1 right, −1 left of the
      screen), measured on the label itself, so that a long reading never reaches back over what it names. */
  function sideTag(key, at, html, cls, side, gap = 8) {
    const c = `${cls} k-${key}`;
    sc.tag(key, at, html, c, { occlude: false });
    const el = stage.querySelector(`.tags .tag.k-${key}`),
      w = el ? el.getBoundingClientRect().width : 60;
    sc.tag(key, at, html, c, { occlude: false, dx: side * (w / 2 + gap) });
  }
  function tags(m) {
    if (TRV.thumbMode) return;
    const s = state.scene;
    if (s === 'curv') {
      // the sign of K on the rim, in the middle between two corners of the triangle (60° from each corner bead), on
      // the side of the patch that faces the right of the screen
      const c = m.curv.c,
        right = Math.atan2(cam.R[1], cam.R[0]),
        th = TRI.map((a) => a + PI / 3).reduce((b, a) => (cs(a - right) > cs(b - right) ? a : b)),
        cls = c > 0.02 ? 'c-cy' : c < -0.02 ? 'c-mg' : 'c-ik';
      sc.tag('kSign', patchAt(RP * 0.98, th, c), c > 0.02 ? 'K &gt; 0' : c < -0.02 ? 'K &lt; 0' : 'K = 0', 'raw ' + cls);
      const st = m.curv.stop;
      // det U only at a stop, where the frame is the stop's integer frame; a negative reading has no real frame, said
      // beside the dial (right of its axis and its beads) where the saddle leaves the space above it empty
      if (c < -1e-6) sc.tag('frame', add([0, 0, AH * 0.75], scale(cam.R, 0.9)), L('无实坐标架', 'no real frame'), 'raw c-mg', { occlude: false });
      else if (m.curv.exact && st.real) sc.tag('frame', add(curvApex(c), [0, 0, 0.82]), `det U = ${int(st.detU)}`, 'raw c-ik');
    } else if (s === 'hecke') {
      // the shell's reading right of its ring: past the right end of the ring, or past the magenta spike of j = 0,
      // which leaves the ring on that side (the eigenvalue beads lie on the screen's horizontal through the axis)
      const sh = m.hecke.shell,
        k = m.hecke.k,
        over = sign(minMargin(sh)) < 0,
        R = spindleR(SHELL_Z[k]),
        reach = Math.max(R, ...sh.levels.filter((lv) => lv.lam > 0).map((lv) => (R * lv.lam) / Math.sqrt(4 * HP))),
        rightDir = unit(cross([0, 0, 1], cam.D));
      sideTag('shell', add([0, 0, SHELL_Z[k]], scale(rightDir, reach + 0.03)), `j = ${sh.j} · ${fstr(minMargin(sh))}`, 'raw ' + (over ? 'c-mg' : 'c-cy'), 1, 10);
      // Re ρ = 1/2 beside the lower end of the critical meridian, on its outer side, above the tip of the spindle and
      // below the last spin shell
      const zc = lerp(SHELL_Z[4], -ZS, 0.55),
        rc = spindleR(zc) + 0.012,
        pc = [rc * cs(MERID), rc * sn(MERID), zc];
      sideTag('crit', pc, 'Re ρ = 1/2', 'raw c-cy', dot(pc, cam.R) < 0 ? -1 : 1, 12);
    } else if (s === 'duel') {
      const w = sideWeights();
      // the bottle's two labels sit on dark pills, so that magenta reads over the glass, and away from the walker: ∫K dA
      // in the open space left of the lower handle (the neck of the still is at the bottom tip), 自交 beside the crossing
      if (w.bottle > 0.5) sc.tag('gb', [BOT_AT[0] - 0.87, -0.2, -0.71], `∫K dA ${approx(GB.total, 2)}`, 'num backed c-mg', { occlude: false });
      if (w.rp > 0.5) sc.tag('rpK', add(RPC, [0, 0, RPR + 0.16]), 'ℝP² · K = +1', 'raw c-cy');
      if (w.bottle > 0.5) sc.tag('dc', Bw(DC.pts[18].u2, DC.pts[18].v2), L('自交', 'double curve'), 'num backed c-mg', { occlude: false });
    } else if (s === 'klein') {
      const kl = m.klein,
        gen = kl.gen,
        dirs = dirsFor(gen, kl.frame, state.sel);
      if (kl.f === 0) {
        // the chosen leaf's label on the side away from the throat: left while the throat rises to the right of it,
        // right on Gen 2, whose throat comes in from Gen 1 on the left
        sc.tag('sel', add(leafCentroid(gen, dirs, kl.sel), scale(cam.R, kl.k < 2 ? -0.55 : 0.55)), `#${kl.sel} · det₃ = ${int(gen.dets[kl.sel])}`, 'raw c-am', { occlude: false });
        if (kl.k < 2) {
          const cen = leafCentroid(gen, dirs, kl.sel);
          sc.tag('throatTag', add(add(cen, scale(unit(cen), 0.55)), scale(cam.R, 0.62)), `U = [b, a, c] · det U = ${int(kl.gens[kl.k + 1].detU)}`, 'raw c-vi', { occlude: false });
        } else {
          const { host, arch } = kleinSource();
          sc.tag('throatTag', add(bez(arch, 0.5), scale(cam.U, 0.2)), `U = [b, a, c] · det U = ${int(kl.gens[2].detU)}`, 'raw c-vi', { occlude: false });
          sc.tag('srcTag', add(SRC_C, [0, 0, -0.17]), `Gen 1 · #${host} · ${pol(kl.gens[1].polarity)}`, 'raw c-vi', { occlude: false });
        }
      }
    } else {
      const t = m.wheel.t;
      RINGS.forEach((_, k) => sc.tag('ring' + k, ringTagAt(k, t), String(k + 1), 'raw ' + (k === m.wheel.k ? 'c-am' : 'c-ik'), { occlude: false }));
      // κ* beside the right end of the waist loop and above it, clear of the loop and of the spokes in the plane below
      sideTag('waist', add(add([0, 0, 0.35], scale(cam.R, 0.5)), scale(cam.U, 0.28)), `κ* = ${fstr(KSTAR)}`, 'raw c-cy', 1, 3);
    }
  }
  // labels keep near their anchors and stay off the title, the buttons, the legend, the handle and each other
  function fitLabels() {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('legend'), $('stageAct'), handle].filter((el) => !el.hidden && el.getClientRects().length).map((el) => el.getBoundingClientRect());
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

  /* ---------- the stage, frame by frame ---------- */
  /** The world point of the amber handle for a rail value v (card 4: the chosen leaf). On card 5 the wheel turns with
      the rail, so the ring is placed on the wheel as it stands at `wheel` (by default the live rail value). */
  function handleWorld(v, wheel = state.at.wheel) {
    switch (state.scene) {
      case 'curv': {
        const k = Math.min(Math.floor(v + 1e-9), CURV_MAX),
          f = v - k;
        return curvApex(lerp(fval(STOPS[k].det), fval(STOPS[Math.min(k + 1, CURV_MAX)].det), k >= CURV_MAX ? 0 : f));
      }
      case 'hecke':
        return shellFront(Math.min(Math.round(v), 4));
      case 'duel':
        return Bw(clamp((PI * v) / WALK_N, 0, PI), WALK_V);
      case 'klein': {
        const m = calc().klein;
        return leafCentroid(m.gen, dirsFor(m.gen, m.frame, state.sel), m.sel);
      }
      default:
        return add(ringAt(Math.round(v), wheel), [0, 0, 0.5]);
    }
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    sc.begin();
    ({ curv: drawCurv, hecke: drawHecke, duel: drawDuel, klein: drawKlein, wheel: drawWheel })[state.scene](m);
    const here = state.scene === 'klein' && m.klein.f > 0 ? null : handleWorld(state.at[state.scene]);
    if (here) {
      // on card 3 the walkers lie on glass walls that lean towards the viewer; moved 0.3 towards the viewer (the same
      // pixel in this orthographic view, and more than a bead's radius off the wall), they stand wholly in front of them
      const front = state.scene === 'duel' ? add(here, scale(cam.D, 0.3)) : here;
      if (state.scene !== 'klein') sc.bead(front, { color: P.amber, r: 6.2, key: 'current' });
      if (state.scene === 'duel') {
        const w = sideWeights();
        sc.bead(add(rpAt(rpWalker(m.duel.psi)), scale(cam.D, 0.3)), { color: P.amber, r: 5.4, alpha: w.rp, key: 'rpWalker' });
      }
      // a still has no handle button: an amber ring round the point takes its place
      if (TRV.still) sc.ring(add(front, scale(cam.D, 0.1)), { color: P.amber, r: 11, normal: cam.D, key: 'halo' });
    }
    if (state.scene === 'wheel') loop('ringHalo', ringAt(m.wheel.k, m.wheel.t), cam.D, GLYPH * 1.75, P.amber, 0.008, 1, 0.5);
    tags(m);
    sc.end();
    handle.hidden = TRV.still || !here;
    if (here) {
      const q = sc.p(here);
      handle.style.left = q[0] + 'px';
      handle.style.top = q[1] + 'px';
    }
    fitLabels();
  }

  /* ---------- the strip ---------- */
  const PAD = [46, 14, 10, 22];
  function drawPlot(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot');
    if (!cv.clientWidth || !cv.clientHeight) return;
    const s = state.scene,
      title = $('plotTitle'),
      meta = $('plotMeta');
    if (s === 'curv') {
      title.textContent = L('表盘六站的 detGram3', 'detGram3 at the six stops of the dial');
      meta.textContent = `${m.curv.near + 1}/6`;
      const g = kit.plot(cv, { x: [-0.6, CURV_MAX + 0.6], y: [-1.15, 1.25], pad: PAD });
      g.axes({ xTicks: STOPS.map((st, k) => [k, STOP_TEXT[k]]), yTicks: [[-1, '−1'], [0, '0'], [1, '1']] });
      g.hline(0, P.ink, { alpha: 0.6 });
      STOPS.forEach((st, k) => {
        const v = fval(st.det),
          col = v > 1e-9 ? P.cyan : v < -1e-9 ? P.magenta : P.ink;
        g.rect(k - 0.28, 0, k + 0.28, Math.abs(v) < 1e-9 ? 0.02 : v, col, { alpha: k === m.curv.near ? 0.9 : 0.45 });
      });
      g.vline(m.curv.t, P.amber, { width: 1.6 });
      g.dot(m.curv.t, m.curv.c, P.amber, 4);
    } else if (s === 'hecke') {
      title.textContent = L('五个自旋壳上的 20 − λ²', '20 − λ² on the five spin shells');
      meta.textContent = `j = ${m.hecke.shell.j}`;
      const g = kit.plot(cv, { x: [-0.6, 4.6], y: [-19, 24], pad: PAD });
      g.axes({ xTicks: SPINS.map((j, k) => [k, 'j = ' + j]), yTicks: [[-16, '−16'], [0, '0'], [20, '20']] });
      g.hline(0, P.ink, { alpha: 0.6 });
      g.hline(20, P.cyan, { alpha: 0.5, dash: [4, 4] });
      SHELLS.forEach((sh, k) => {
        const n = sh.levels.length;
        sh.levels.forEach((lv, i) => {
          const v = fval(lv.margin),
            x = k + (n > 1 ? (i - (n - 1) / 2) * 0.3 : 0);
          g.rect(x - 0.13, 0, x + 0.13, v, v < 0 ? P.magenta : P.cyan, { alpha: k === m.hecke.k ? 0.9 : 0.45 });
        });
      });
      g.vline(m.hecke.k, P.amber, { width: 1.6 });
    } else if (s === 'duel') {
      title.textContent = L('行者沿途的 K：克莱因瓶与 ℝP²', 'K along the walker: Klein bottle against ℝP²');
      meta.textContent = `∫K dA ${approx(GB.total, 3)}`;
      const ks = WALK.map((w) => w.K),
        lo = Math.min(-1, ...ks) - 0.4,
        hi = Math.max(1.5, ...ks) + 0.4;
      const g = kit.plot(cv, { x: [0, WALK_N], y: [lo, hi], pad: PAD });
      g.axes({ xTicks: [[0, '0'], [WALK_N / 2, 'π/2'], [WALK_N, 'π']], yTicks: [[0, '0'], [1, '1']] });
      g.hline(0, P.ink, { alpha: 0.6 });
      const pts = sample(160, (u) => [u * WALK_N, curvature(clamp(u * PI, 1e-3, PI - 1e-3), WALK_V).K]);
      g.area(pts.map(([x, y]) => [x, Math.min(0, y)]), P.magenta, { alpha: 0.28, base: 0 });
      g.area(pts.map(([x, y]) => [x, Math.max(0, y)]), P.cyan, { alpha: 0.2, base: 0 });
      g.line(pts, P.ink, { width: 1.4 });
      g.line([[0, 1], [WALK_N, 1]], P.cyan, { width: 1.8, dash: [5, 4] });
      g.vline(m.duel.t, P.amber, { width: 1.6 });
      g.dot(m.duel.t, m.duel.K, P.amber, 4);
    } else if (s === 'klein') {
      title.textContent = L('每一代的 det₃ 分布', 'det₃ classes of each generation');
      const gens = m.klein.gens;
      meta.textContent = gens.map((gn) => `${genWord(gn.g)} ${gn.polarity > 0 ? '+' : '−'}`).join(' · ');
      const g = kit.plot(cv, { x: [-0.6, 3.6], y: [0, 34], pad: PAD });
      g.axes({ xTicks: [0, 1, 2, 3].map((k) => [k, `|det₃|/m = ${2 ** k}`]), yTicks: [[0, '0'], [9, '9'], [27, '27']] });
      gens.forEach((gn) => {
        gn.counts.forEach(([d, n]) => {
          const k = Math.round(Math.log2(Number(babs(d) / gn.scaleMin))),
            x = k + (gn.g - 1) * 0.26;
          g.rect(x - 0.11, 0, x + 0.11, n, gn.polarity > 0 ? P.cyan : P.violet, { alpha: gn.g === m.klein.k ? 0.92 : 0.35 });
        });
      });
    } else {
      title.textContent = L('七环的精确不变量（对数刻度）', 'Exact invariants of the seven rings (log scale)');
      meta.textContent = `${m.wheel.k + 1}/7`;
      const g = kit.plot(cv, { x: [0.4, 7.6], y: [0.05, 200], logY: true, pad: PAD });
      g.axes({ xTicks: RINGS.map((_, k) => [k + 1, String(k + 1)]), yTicks: [[0.1, '0.1'], [1, '1'], [10, '10'], [100, '100']] });
      RINGS.forEach((r, k) => g.dot(k + 1, r.value, k === m.wheel.k ? P.amber : P.cyan, k === m.wheel.k ? 5 : 3.6));
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  function readings(m) {
    const c = m.curv,
      st = c.stop;
    const ePrint = (st) => (st.E == null ? L('— 无实三角形', '— no real triangle') : `E ${approx(st.E, 4)}`);
    put('roCurv', `${L(...st.name)} · κ = ${st.kappa.map(fstr).join(', ')} · b₃ = ${fstr(st.b3)} · detGram3 = ${fstr(st.det)} · ${st.real ? 'det U = ' + int(st.detU) : 'λ<sub>min</sub> ' + (st.eigQ ? '= ' + fstr(st.eigQ[0]) : approx(st.eig[0], 4))} · ${ePrint(st)}`);
    const sh = m.hecke.shell;
    put('roHecke', `j = ${sh.j} · ${sh.levels.map((lv) => `λ = ${lv.e}/√5${sh.d > 1 ? superscript(sh.d) : ''}${lv.mult > 1 ? ' ×' + lv.mult : ''} · λ² = ${fstr(lv.lam2)} · 20 − λ² = ${fstr(lv.margin)}`).join(' ; ')} · δ = ${kit.fix(m.hecke.delta, 2)}`);
    put('roDuel', `∫K dA ${approx(GB.total, 4)} · K < 0: ${kit.fix(100 * GB.negShare, 1)}% · ${L('行者', 'walker')} K ${approx(m.duel.K, 3)} · ${L('自交残差', 'double-curve residual')} ${approx(DC.res, 2)} · ℝP² ⊂ ℝP³ = S³/{±1} · K ≡ +1 · ${L('0 处自交', '0 self-intersections')}`);
    const kl = m.klein,
      leaf = kl.leaf;
    put('roKlein', `${genWord(kl.k)} · #${kl.sel} · ${leaf.map(tupleB).join(', ')} · ${L('模方', 'norms')} ${leaf.map((v) => int(bn2(v))).join(', ')} · det₃ = ${int(kl.gen.dets[kl.sel])} · detGram3 = ${fstr(kl.gen.grams[kl.sel])}`);
    const r = m.wheel.ring;
    put('roWheel', `${m.wheel.k + 1} · ${L(...r.name)} · ${r.inv()} · ${r.anchors.join(', ')}`);
    const key = {
      curv: () => [`detGram3 = ${fstr(st.det)}`, st.real ? (sign(st.det) > 0 ? L('外凸', 'convex') : L('压平', 'flat')) : L('反事实', 'counterfactual')],
      hecke: () => [`20 − λ² = ${fstr(minMargin(sh))}`, sign(minMargin(sh)) < 0 ? L('常值壳越界', 'constant shell beyond') : L('严格为正', 'strictly positive')],
      duel: () => [`∫K dA ${approx(GB.total, 3)}`, L('ℝP²：K ≡ +1', 'ℝP²: K ≡ +1')],
      klein: () => [`64/64 detGram3 > 0`, `${genWord(kl.k)} · ${pol(kl.gen.polarity)} · ${L('种类', 'species')} ${kl.gen.species} · ${L('本原顶点', 'primitive vertices')} ${kl.gen.vertices} · gcd = 1`],
      wheel: () => [r.inv(), L(...r.name)]
    }[state.scene]();
    put('roKey', key[0]);
    put('roKeySub', ' · ' + key[1]);
    put('roNote', L(`${L(...SCENE_NAME[state.scene][state.lens])}：读数由页面用整数与分数现算；零点高度、曲率与特征值的小数是浮点。`, `${L(...SCENE_NAME[state.scene][state.lens])}: readings computed by the page in integers and fractions; decimals of zero heights, curvature and eigenvalues are floating point.`));
    // the dials of the cards follow the state
    stopChips.set(String(Math.round(state.at.curv)), true);
    spinChips.set(String(Math.round(state.at.hecke)), true);
    deltaChips.set(String(DELTAS.indexOf(state.delta)), true);
    sideChips.set(state.side, true);
    genChips.set(String(Math.round(state.at.klein)), true);
    frameChips.set(state.frame, true);
    ringChips.set(String(Math.round(state.at.wheel)), true);
    $('patchOut').textContent = `#${kl.sel}`;
    $('hint').textContent =
      state.scene === 'klein'
        ? L('点穹顶选补片 · 拖琥珀手柄换补片 · 拖空白处转视角 · 空格播放', 'click the dome to pick a leaf · drag the amber handle to move it · drag empty space to orbit · Space plays')
        : L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      curv: 'detGram3 = 1 + 2b₃ − κ<sub>ab</sub> − κ<sub>bc</sub> − κ<sub>ca</sub> = det U²/(<span class="nm">‖</span>a<span class="nm">‖</span>²<span class="nm">‖</span>b<span class="nm">‖</span>²<span class="nm">‖</span>c<span class="nm">‖</span>²)',
      hecke: '20 − λ² > 0 (j ≥ 1/2) · 20 − 6² = −16 (j = 0)',
      duel: '∫K dA = 2πχ = 0 · ℝP² = S²/{±1}, K ≡ +1',
      klein: 'U = [b, a, c] · det U = −det(a, b, c) · det₃ ↦ det U · det₃',
      wheel: RINGS[m.wheel.k].inv()
    }[state.scene];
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
  const rail = () => RAILS[state.scene];
  const settled = (v) => (abs(v - Math.round(v)) < 1e-10 ? Math.round(v) : v);
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.curv.rate,
    step: 1,
    max: RAILS.curv.max,
    t: STILL.curv,
    format: (t) => {
      const v = settled(t),
        { k, f } = split2(v);
      switch (state.scene) {
        case 'curv':
          return f > 0 ? `${STOP_TEXT[k]} → ${STOP_TEXT[Math.min(k + 1, CURV_MAX)]}` : `detGram3 = ${STOP_TEXT[Math.min(k, CURV_MAX)]}`;
        case 'hecke':
          return f > 0 ? `j ${SPINS[k]} → ${SPINS[Math.min(k + 1, 4)]}` : `j = ${SPINS[Math.min(k, 4)]}`;
        case 'duel':
          return Number.isInteger(v) ? `u = ${v}π/${WALK_N}` : `u ${approx((PI * v) / WALK_N, 2)}`;
        case 'klein':
          return f > 0 ? `Gen ${k} → ${k + 1}` : `Gen ${Math.min(k, 2)}`;
        default:
          return f > 0 ? `${L('环', 'ring')} ${k + 1} → ${k + 2}` : `${L('环', 'ring')} ${Math.min(k, RING_MAX) + 1}`;
      }
    },
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      // a rail that counts comes to rest on a whole number
      if (!c.playing && abs(t - Math.round(t)) > 1e-9) {
        c.set(Math.round(t));
        return;
      }
      state.at[state.scene] = settled(t);
      // a card plays from its start up to its still and parks there; a step button plays one step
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
  /** Give the rail to the scene: its length and speed, and the value it drives. */
  function setRail() {
    const r = rail();
    clock.rate = r.rate;
    clock.step = 1;
    $('now').step = '1';
    const at = Math.min(state.at[state.scene], r.max);
    clock.setMax(r.max, true);
    clock.set(at, true);
    state.at[state.scene] = at;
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
  /* a figure a chapter cites (?embed=1&preset=…) plays its card once the stage is half in view and pauses when it
     leaves, as kit.autoplay does; the first touch of the reader ends this for good. The whole lab embedded without a
     card parks on its still like the full page */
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
  // a press anywhere on the rail ends the boot play before kit.clock sees it; a press on the slider also stops the
  // clock at once, so that the thumb stays under the pointer instead of being carried on by a running card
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
  /** The reader takes over: the clock pauses and no card is marked; the scene stays. */
  function leave() {
    stopBootPlay();
    stopAt = null;
    cards.mark(null);
    clock.pause();
  }
  function aim(ms) {
    sc.view(camFor(state.scene, state.cam), TRV.still || booting ? 0 : ms);
  }
  function show(scene) {
    if (state.scene === scene) return;
    setScene(scene);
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
  const stopChips = kit.chips($('stopChips'), 'stop', (v) => steer('curv', () => clock.set(Number(v))));
  const spinChips = kit.chips($('spinChips'), 'spin', (v) => steer('hecke', () => clock.set(Number(v))));
  const deltaChips = kit.chips($('deltaChips'), 'delta', (v) => steer('hecke', () => (state.delta = DELTAS[Number(v)])));
  const sideChips = kit.chips($('sideChips'), 'side', (v) =>
    steer('duel', () => {
      state.side = v;
      title.key = '';
    })
  );
  const genChips = kit.chips($('genChips'), 'gen', (v) => steer('klein', () => clock.set(Number(v))));
  const frameChips = kit.chips($('frameChips'), 'frame', (v) => steer('klein', () => (state.frame = v)));
  const ringChips = kit.chips($('ringChips'), 'ring', (v) => steer('wheel', () => clock.set(Number(v))));
  /** Choose leaf k of the generation on the rail (a new host changes the generations after it). */
  function choose(k) {
    const g = Math.min(Math.round(state.at.klein), 2);
    state.sel = state.sel.slice();
    state.sel[g] = ((k % 64) + 64) % 64;
  }
  for (const b of document.querySelectorAll('[data-patch-step]'))
    b.addEventListener('click', () =>
      steer('klein', () => {
        const g = Math.min(Math.round(state.at.klein), 2);
        choose(state.sel[g] + Number(b.dataset.patchStep));
      })
    );
  /** One step forward on the rail of the card, from the start again once the rail has ended. The card stays marked. */
  function nextStep() {
    stopBootPlay();
    clock.pause();
    const k = Math.round(state.at[state.scene]),
      end = rail().max;
    if (k >= end) clock.set(0);
    stopAt = (k >= end ? 0 : k) + 1;
    clock.play();
  }
  $('drillBtn').addEventListener('click', () => steer('klein', nextStep));
  $('stageAct').addEventListener('click', () => {
    if (state.scene === 'duel') steer('duel', () => (state.side = state.side === 'rp' ? 'bottle' : 'rp'));
    else nextStep();
  });
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = v;
    aim(600);
    paint();
  });
  // the lens renames the picture and keeps the state; the switch and its mirror in the tour bar both flip it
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
    Object.assign(state, FRESH(), { at: { ...STILL } });
    // a still, a reader who asked for reduced motion and a freshly opened page park on the declared frame
    const parked = TRV.still || TRV.reduceMotion || booting;
    if (!parked) state.at[p.scene] = 0;
    setScene(p.scene);
    state.cam = p.cam;
    camChips.set(p.cam, true);
    aim(600);
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.figure && !TRV.still && !TRV.reduceMotion) bootAutoplay(p.still);
    paint();
  }
  /* the notes follow the live frame: the marked card and the free-play line are rewritten in place when their text
     changes. A cited figure and a phone carry the short form. */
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

  /* ---------- the amber handle, and picking a leaf on the dome ---------- */
  const viewport = (p) => {
    const q = sc.p(p),
      b = $('cv').getBoundingClientRect();
    return { x: b.left + q[0], y: b.top + q[1], depth: q[2] };
  };
  /** The leaf centroids of the generation on the rail, in canvas pixels. */
  const leafPixels = () => {
    const kl = calc().klein,
      dirs = dirsFor(kl.gen, kl.frame, state.sel);
    return range(64).map((k) => sc.p(leafCentroid(kl.gen, dirs, k)));
  };
  /* Card 5: the wheel turns as the rail moves, so a drag compares the pointer with the seven rings where they stood when
     the drag began; measured against the turning wheel, the nearest ring would keep running away from the pointer */
  let wheelDragBase = null;
  handle.onpointerdown = (ev) => {
    if (ev.button !== 0 || TRV.still) return;
    ev.preventDefault();
    leave();
    dragging = ev.pointerId;
    wheelDragBase = state.at.wheel;
    handle.setPointerCapture(dragging);
    handle.classList.add('dragging');
  };
  handle.onpointermove = (ev) => {
    if (ev.pointerId !== dragging) return;
    const b = $('cv').getBoundingClientRect(),
      x = ev.clientX - b.left,
      y = ev.clientY - b.top;
    if (state.scene === 'klein') {
      const px = leafPixels(),
        cur = state.sel[Math.min(Math.round(state.at.klein), 2)];
      let best = cur,
        gap = Infinity;
      px.forEach((p, k) => {
        const d = hypot(p[0] - x, p[1] - y) + (k === cur ? -1e-4 : 0);
        if (d < gap) {
          gap = d;
          best = k;
        }
      });
      if (best !== cur) {
        choose(best);
        paint();
      }
      return;
    }
    // the whole step of the rail nearest the pointer, the present one before others at the same distance
    let best = clock.t,
      gap = Infinity;
    const base = wheelDragBase == null ? state.at.wheel : wheelDragBase;
    for (let k = 0; k <= clock.max; k++) {
      const p = sc.p(handleWorld(k, base)),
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
    wheelDragBase = null;
    handle.classList.remove('dragging');
    paint();
  };
  handle.onkeydown = (ev) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(ev.key)) return;
    ev.stopPropagation();
    ev.preventDefault();
    leave();
    if (state.scene === 'klein' && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) {
      const g = Math.min(Math.round(state.at.klein), 2);
      choose(ev.key === 'Home' ? 0 : ev.key === 'End' ? 63 : state.sel[g] + (ev.key === 'ArrowRight' ? 1 : -1));
      paint();
      return;
    }
    if (ev.key === 'Home') clock.set(0);
    else if (ev.key === 'End') clock.set(clock.max);
    else clock.stepBy(ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1);
  };
  /* a click on the dome (a press that does not move) picks the leaf under it; a drag still orbits the camera */
  let press = null;
  stage.addEventListener('pointerdown', (ev) => {
    press = ev.target.closest('button, a, input, .chip') ? null : { x: ev.clientX, y: ev.clientY, id: ev.pointerId };
  });
  stage.addEventListener('pointerup', (ev) => {
    const p = press;
    press = null;
    if (!p || p.id !== ev.pointerId || hypot(ev.clientX - p.x, ev.clientY - p.y) > 5 || state.scene !== 'klein' || !kleinPick || TRV.still) return;
    const hit = sc.hit(ev);
    if (!hit || hit.id !== 'dome' || hit.face == null) return;
    leave();
    choose(kleinPick.owner[hit.face]);
    paint();
  });

  /* ---------- the numbers of the drawer: computed once, when the page opens ---------- */
  const BENCH = (() => {
    const g = gensFor([24, 0, 0]),
      t = TEMPLATE[24];
    return {
      stops: STOPS.map((s) => fstr(s.det)),
      quarter: fstr(STOPS[3].det),
      collapse: { c: STOPS[2].vecs[2], det: fstr(STOPS[2].det), detU: String(STOPS[2].detU) },
      realEig: STOPS[0].eigQ.map(fstr),
      realProduct: fstr(STOPS[0].eigQ.reduce(times, ONE)),
      herm: { eig: STOPS[1].eig, product: STOPS[1].eig.reduce((a, b) => a * b, 1) },
      shells: SHELLS.map((sh) => ({ j: sh.j, integral: sh.integral, count: sh.count, levels: sh.levels.map((lv) => ({ e: lv.e, mult: lv.mult, lam2: fstr(lv.lam2), margin: fstr(lv.margin) })) })),
      zeros: ZEROS,
      gb: GB,
      dcRes: DC.res,
      target: { leaf: t.map((v) => v.map(String)), norms: t.map((v) => String(bn2(v))), det: String(tdet(t)), gram: fstr(tGram(t)) },
      gens: g.map((gn) => ({ g: gn.g, counts: gn.counts.map(([d, n]) => [String(d), n]), positive: gn.positive, polarity: gn.polarity, species: gn.species, vertices: gn.vertices, primitive: gn.primitive, detU: String(gn.detU) })),
      first1: { det: String(g[1].dets[0]), gram: fstr(g[1].grams[0]) },
      quad: { closed: QUAD.closed.map(fstr), deleted: QUAD.deleted.map(fstr), trace: fstr(QUAD.trace) },
      jet: { kappa1: JET.kappa1.map(fstr), cube: JET.cube.map(fstr) },
      spectre: { trace: String(MTR), det: String(MDET), cayley: MCH.map((r) => r.map(String)) },
      circle: { kappa: fstr(CIRCLE.kappa), spread: fstr(CIRCLE.spread), sum: fstr(CIRCLE.sum) },
      primes: PRIME_LEDGER.map((r) => ({ ...r, primes: r.primes.map(String) })),
      dottie
    };
  })();
  const NUMBERS = {
    stops: () => BENCH.stops.join(' · '),
    quarter: () => BENCH.quarter,
    collapse: () => `bāb = ${tupleB(BENCH.collapse.c)}, detGram3 = ${BENCH.collapse.det}, det U = ${BENCH.collapse.detU}`,
    ghost: () => `${BENCH.realEig.join(', ')} (${L('乘积', 'product')} ${BENCH.realProduct})`,
    herm: () => `${BENCH.herm.eig.map((x) => approx(x, 4)).join(', ')}`,
    margins: () => BENCH.shells.map((s) => `j = ${s.j}: ${s.levels.map((l) => l.margin).join(L('、', ', '))}`).join(L('；', '; ')),
    primes: () =>
      BENCH.primes
        .map((r) => {
          const verts = r.primitive ? L(`${r.vertices} 个本原顶点`, `${r.vertices} primitive vertices`) : L(`${r.vertices} 个顶点`, `${r.vertices} vertices`);
          return `L = ${r.L}${L('：', ': ')}${r.leaves} ${L('块', r.leaves === 1 ? 'leaf' : 'leaves')}${L('，', ', ')}${verts}${L('，', ', ')}${r.primes.length ? `{${r.primes.join(', ')}}` : '∅'}`;
        })
        .join(L('；', '; ')),
    ledger64: () => {
      const pos = BENCH.gens.map((g) => (g.positive ? '64/64' : L('不足 64/64', 'fewer than 64/64'))).join(' → '),
        prim = BENCH.gens.every((g) => g.primitive);
      return [
        `#24 = targetLeaf0 · detGram3 = ${BENCH.target.gram}`,
        `Gen 1 #0 · detGram3 = ${BENCH.first1.gram}`,
        `detGram3 > 0${L('：', ': ')}${pos}`,
        prim ? L('三代每个顶点的坐标 gcd = 1', 'every vertex of the three generations has coordinates with gcd = 1') : L('有顶点的坐标 gcd ≠ 1', 'some vertex has coordinates with gcd ≠ 1')
      ].join(L('；', '; '));
    },
    zeros: () => BENCH.zeros.map((x) => approx(x, 1)).join(', '),
    gb: () => `∫K dA ${approx(GB.total, 4)}, ∫K⁺ ${approx(GB.kPos, 3)}, ∫K⁻ ${approx(GB.kNeg, 3)}, K < 0 ${kit.fix(100 * GB.negShare, 1)}%`,
    target: () => `${BENCH.target.leaf.map((v) => tupleB(v)).join(', ')} · ${L('模方', 'norms')} (${BENCH.target.norms.join(', ')}) · det₃ = ${BENCH.target.det} · detGram3 = ${BENCH.target.gram}`,
    gen0: () => `{${countsText(gensFor([24, 0, 0])[0])}}, ${gensFor([24, 0, 0])[0].species} ${L('种 detGram3', 'species of detGram3')}, ${gensFor([24, 0, 0])[0].vertices} ${L('个本原顶点', 'primitive vertices')}`,
    gen1: () => `{${countsText(gensFor([24, 0, 0])[1])}}`,
    gen2: () => `{${countsText(gensFor([24, 0, 0])[2])}}`,
    first1: () => `det₃ = ${int(BENCH.first1.det)}, detGram3 = ${BENCH.first1.gram}`,
    rings: () => RINGS.map((r, k) => `${k + 1}: ${r.inv()}`).join(L('；', '; '))
  };
  for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = kept(NUMBERS[el.dataset.bench]());
  TRV.onLang(() => {
    for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = kept(NUMBERS[el.dataset.bench]());
  });
  // the drawer repeats every evidence box of the panel
  $('drawerEvidence').append(...[...document.querySelectorAll('#basis .lean')].map((el) => el.cloneNode(true)));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));
  TRV.onLang(paint);
  // the first frames may be set in a fallback font: measure the title afresh once the fonts are in
  if (document.fonts)
    document.fonts.ready.then(() => {
      title.key = '';
      paint();
    });

  /* ---------- probe, cover, start ---------- */
  /** Big integers as strings, so that the probe survives JSON. */
  const plain = (x) => JSON.parse(JSON.stringify(x, bigText));
  const PROBE = Object.freeze({
    get state() {
      const m = calc(),
        kl = m.klein;
      return plain({
        scene: state.scene,
        at: state.at,
        t: clock.t,
        max: clock.max,
        playing: clock.playing,
        preset: cards.current,
        lens: state.lens,
        cam: state.cam,
        camera: { ...sc.cam },
        curv: { stop: m.curv.stop.key, near: m.curv.near, c: m.curv.c, det: m.curv.stop.det, detU: m.curv.stop.detU ?? null, E: m.curv.stop.E, frameGram: frameGram(curvFrame(m.curv)) },
        hecke: { j: m.hecke.shell.j, levels: m.hecke.shell.levels.map((l) => ({ e: l.e, mult: l.mult, lam2: l.lam2, margin: l.margin })), delta: state.delta },
        duel: { step: m.duel.t, u: m.duel.u, K: m.duel.K, side: state.side },
        klein: {
          gen: kl.k,
          f: kl.f,
          frame: state.frame,
          sel: state.sel,
          leaf: kl.leaf,
          det: kl.gen.dets[kl.sel],
          gram: kl.gen.grams[kl.sel],
          polarity: kl.gen.polarity,
          positive: kl.gen.positive,
          species: kl.gen.species,
          vertices: kl.gen.vertices,
          primitive: kl.gen.primitive,
          counts: kl.gen.counts,
          detU: kl.gen.detU
        },
        wheel: { ring: m.wheel.k + 1, key: m.wheel.ring.key, anchors: m.wheel.ring.anchors },
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    /** The mathematics of the page, without touching it. */
    stops: () => plain(STOPS),
    shells: () => plain(SHELLS),
    /** Azimuthal section through the first zero, using the surface on the stage. */
    spindleSection: () => range(144).map((i) => spindleAt(zeroZ(ZEROS[0]), (TAU * i) / 144, state.delta)),
    zeros: ZEROS.slice(),
    gaussBonnet: () => ({ ...GB }),
    doubleCurve: () => plain(DC),
    walk: () => WALK.map((w) => ({ ...w })),
    template: () => plain(TEMPLATE),
    generations: (sel = state.sel) => plain(gensFor(sel).map((g) => ({ g: g.g, leaves: g.leaves, dets: g.dets, grams: g.grams, counts: g.counts, polarity: g.polarity, positive: g.positive, species: g.species, vertices: g.vertices, primitive: g.primitive, host: g.host, detU: g.detU }))),
    rings: () => RINGS.map((r) => ({ key: r.key, inv: r.inv(), anchors: r.anchors.slice() })),
    quad: () => plain(QUAD),
    presets: plain(PRESETS),
    bench: () => plain(BENCH),
    /** Viewport coordinates of the amber handle at the rail value v, for drag targets. */
    dragTarget: (v) => viewport(handleWorld(v)),
    /** Viewport coordinates of the centroid of leaf k of the generation on the rail. */
    leafTarget: (k) => {
      const kl = calc().klein;
      return viewport(leafCentroid(kl.gen, dirsFor(kl.gen, kl.frame, state.sel), k));
    }
  });
  window.__viz = PROBE;
  window.CONVEX64_DEBUG = PROBE;
  window.TRV_THUMB = () => {
    cards.pick('klein-sixty-four-two-generation-flip-drilling');
    clock.pause();
    clock.set(1);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
