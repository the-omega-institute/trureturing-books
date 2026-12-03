/* OMEGA//RH-POS · 黎曼猜想正性的三代路线、四步非对称链与输入—输出反转 · three generations of Riemann-Hypothesis
   positivity, the four-step asymmetric chain and the input-to-output reversal (Chapter 31, §31.10)
   World (kit.solid): z up, one translucent zero plane z = 0 under every card: what stands above it is nonnegative, what
   hangs below it is negative. Five pictures on that plane:
     gens      three plinths: the torus C × C with the diagonal Δ and the Frobenius graph Γ_F (Weil), the funnel of
               Deligne's bounds 5^(1/2k) round the cyan purity cylinder (Rankin–Selberg + Landau), and on Spec ℤ the cyan
               archimedean column against the magenta prime column of the Weil functional W(f * f~*) for the triangle
               g(x) = (a − |x|)₊, with the four violet stepping stones of the 2026 chain going round it;
     ramp      step 1: a wall over log x with U(x)/√x, its cyan one-sided margin under x^κ, the ink Fejér band and the
               window [Y, Y^(3/2)]; on the floor the violet twisted weights Λ(ν)(1 − (ν/d)) ≥ 0, the Mellin ridge of
               order k and the cyan column L(1, χ₋d) = πh/√d;
     heights   steps 2 and 3: the columns of the product formula log|q| + Σ log|q|ₚ = 0, the magenta staircase ⌊x/p⌋
               against the violet line x/p, and the violet line wx/p² truncated at w into the cyan ramp w(x/p² − 1)₊;
     tower     step 4: a magenta base X/m paid once and m violet θ-lift layers, each with a cyan gain ring, against the
               cyan floor 2√X;
     reversal  the Li helix of the Cayley images uⁿ = ((ρ − 1)/ρ)ⁿ: on the cyan cylinder |u| = 1 for zeros on the line,
               flaring out (magenta) and in (violet) for a counterfactual off-line δ, against the positivity wall
               Re uⁿ = 1.
   Fractions are pairs of big integers [p, q], q > 0; a number is printed after "=" only when the printed digits are the
   value and after "≈" when they round it. The drawing uses floating point; the rational readings use integers and
   fractions. Read-only probe: window.__viz. */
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
  const SUBS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  const subN = (n) => String(n).split('').map((c) => SUBS[Number(c)]).join('');
  const SUPS = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /** A positive number in scientific notation with a true superscript exponent; 0 stays 0. */
  const sci = (x) => {
    if (!(x > 0)) return '0';
    const [mant, e] = x.toExponential(1).split('e');
    return `${mant} × 10${[...e.replace('+', '')].map((c) => SUPS[c]).join('')}`;
  };
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;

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
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const equal = (a, b) => cmp(a, b) === 0;
  const isZero = (a) => a[0] === 0n;
  const posPart = (a) => (a[0] > 0n ? a : ZERO);
  /** ⌊a⌋ of a fraction. */
  const ffloor = ([p, q]) => (p >= 0n ? p / q : -((-p + q - 1n) / q));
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

  /* ---------- complex numbers and the digamma function ---------- */
  const cx = (re, im = 0) => ({ re, im });
  const cadd = (a, b) => cx(a.re + b.re, a.im + b.im),
    csub = (a, b) => cx(a.re - b.re, a.im - b.im),
    cmul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re),
    cdiv = (a, b) => {
      const d = b.re * b.re + b.im * b.im;
      return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
    },
    cabs = (a) => hypot(a.re, a.im),
    clog = (a) => cx(Math.log(cabs(a)), Math.atan2(a.im, a.re));
  /** B₂, B₄, …, B₁₄. */
  const BERN = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66, -691 / 2730, 7 / 6];
  /** Re ψ(x + iy): ψ(z) = ψ(z + n) − Σ_{j<n} 1/(z + j), then ψ(w) ~ log w − 1/(2w) − Σ B₂ₖ/(2k w²ᵏ) for Re w ≥ 12. */
  function digammaRe(x, y) {
    let acc = 0;
    while (x < 12) {
      acc -= x / (x * x + y * y);
      x += 1;
    }
    const w = cx(x, y),
      inv = cdiv(cx(1), w),
      inv2 = cmul(inv, inv);
    let s = csub(clog(w), cmul(cx(0.5), inv)),
      p = inv2;
    for (let k = 1; k <= BERN.length; k++) {
      s = csub(s, cmul(cx(BERN[k - 1] / (2 * k)), p));
      p = cmul(p, inv2);
    }
    return s.re + acc;
  }
  /** The Cayley ratio (s − 1)/s. */
  const cayley = (s) => cdiv(csub(s, cx(1)), s);

  /* ---------- the first six zeros (ordinates from the zero tables of Odlyzko) ---------- */
  const GAMMA = [14.134725141734693, 21.022039638771555, 25.010857580145688, 30.424876125859513, 32.935061587739189, 37.586178158825671];
  const EULER = 0.5772156649015329;
  /** Σ over all zeros of 1/(ρ(1 − ρ)) = 2 + γ − log 4π (literature): the mass of the Fejér ceiling. */
  const ZERO_MASS = 2 + EULER - Math.log(4 * PI);
  /** κ(x) = 1/(1 + x²); a zero on the line weighs 1/(ρ(1 − ρ)) = 1/(1/4 + γ²) = 4κ(2γ). */
  const kappa = (x) => 1 / (1 + x * x);

  /* ---------- prime powers, ψ and the ramp sum U ---------- */
  const P_MAX = 1000;
  const IS_P = (() => {
    const isP = new Uint8Array(P_MAX + 1).fill(1);
    isP[0] = isP[1] = 0;
    for (let i = 2; i * i <= P_MAX; i++) if (isP[i]) for (let j = i * i; j <= P_MAX; j += i) isP[j] = 0;
    return isP;
  })();
  const PP = (() => {
    const out = [];
    for (let p = 2; p <= P_MAX; p++) if (IS_P[p]) for (let q = p; q <= P_MAX; q *= p) out.push({ n: q, p, log: Math.log(p) });
    return out.sort((a, b) => a.n - b.n);
  })();
  /** Λ(n) for n ≤ P_MAX. */
  const LAMBDA = (() => {
    const out = new Float64Array(P_MAX + 1);
    for (const e of PP) out[e.n] = e.log;
    return out;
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
  /** U(x) = Σ_{n≤x} Λ(n)(x/n − 1) − x log x + (1 + γ)x, the sum of the ramps of U_eq_complete_ramps. */
  const Uof = (x) => {
    const i = lastAt(x);
    return (i < 0 ? 0 : x * S_AT[i] - PSI_AT[i]) - x * Math.log(x) + (1 + EULER) * x;
  };
  /** U by the ramps one at a time, for the check of the closed form. */
  const Uramps = (x) => PP.filter((e) => e.n <= x).reduce((s, e) => s + e.log * Math.max(x / e.n - 1, 0), 0) - x * Math.log(x) + (1 + EULER) * x;
  const trivialT = (y) => {
    let s = 0;
    for (let j = 1; j < 40; j++) s += Math.exp(-2 * j * y) / (2 * j * (2 * j + 1));
    return s;
  };
  /** The centre of the Fejér band: by the integrated explicit formula U(x) − log 2π + trivialT(log x) is the zero sum. */
  const fejerCentre = (x) => Math.log(2 * PI) - trivialT(Math.log(x));
  /** The exponent margin κ of the window criterion drawn on the page. */
  const KAPPA = [1n, 10n];
  const KAPPA_F = fval(KAPPA);

  /* ---------- card 1: the Weil functional of the triangle g(x) = (a − |x|)₊ ---------- */
  /** h(r) = ∫ g(x)e^{irx} dx = 4 sin²(ar/2)/r² ≥ 0. */
  const hTri = (r, a) => {
    const t = (a * r) / 2;
    if (abs(t) < 0.0001) return a * a * (1 - (t * t) / 3);
    const s = sn(t);
    return (4 * s * s) / (r * r);
  };
  /** Re ψ(1/4 + ir/2) on the Simpson grid r = 0, 0.02, …, 400, computed once. */
  const W_R = 400,
    W_DR = 0.02,
    W_STEPS = Math.round(W_R / W_DR);
  const PSI_RE = (() => {
    const out = new Float64Array(W_STEPS + 1);
    for (let i = 0; i <= W_STEPS; i++) out[i] = digammaRe(0.25, (i * W_DR) / 2);
    return out;
  })();
  /** (1/2π) ∫ h(r) Re ψ(1/4 + ir/2) dr over ℝ: Simpson on [0, 400] and the tail (2/π)(log(R/2) + 1)/R. */
  function archIntegral(a) {
    let s = 0;
    for (let i = 0; i <= W_STEPS; i++) {
      const w = i === 0 || i === W_STEPS ? 1 : i % 2 ? 4 : 2;
      s += w * hTri(i * W_DR, a) * PSI_RE[i];
    }
    return (s * W_DR) / 3 / PI + ((2 / PI) * (Math.log(W_R / 2) + 1)) / W_R;
  }
  /** The two sides of W(g) = h(i/2) + h(−i/2) − g(0) log π + (1/2π)∫ h Re ψ − 2Σ Λ(n)n^(−1/2) g(log n) = Σ_ρ h(γ_ρ). */
  function weilPieces(a) {
    const pole = 32 * Math.sinh(a / 4) ** 2,
      gam = -a * Math.log(PI),
      arch0 = archIntegral(a);
    let prime = 0,
      count = 0;
    for (const e of PP) {
      if (Math.log(e.n) >= a) break;
      prime += ((2 * e.log) / Math.sqrt(e.n)) * (a - Math.log(e.n));
      count++;
    }
    const arch = pole + gam + arch0,
      W = arch - prime,
      six = GAMMA.reduce((s, g) => s + 2 * hTri(g, a), 0);
    return { a, pole, gam, arch0, arch, prime, count, W, six };
  }
  const WIDTHS = [2, 4, 6];
  const WEIL = Object.fromEntries(WIDTHS.map((a) => [a, weilPieces(a)]));
  /** The curve stops at a = 6.75: e^6.75 ≈ 854 keeps every prime power of the sum inside the table (n ≤ 1000). */
  const WEIL_CURVE = sample(52, (t) => weilPieces(0.25 + t * 6.5));

  /* ---------- card 1: the Fermat cubic over F_p, Deligne's bounds and the LPS traces ---------- */
  const FERMAT = (() => {
    const rows = [];
    for (let p = 7; p < 200; p++) {
      if (!IS_P[p] || p % 3 !== 1) continue;
      const count = new Uint32Array(p);
      for (let x = 0; x < p; x++) count[(x * x * x) % p]++;
      let aff = 0;
      for (let x = 0; x < p; x++) {
        const cx3 = (x * x * x) % p;
        for (let y = 0; y < p; y++) aff += count[(cx3 + ((y * y * y) % p)) % p];
      }
      const N = (aff - 1) / (p - 1),
        err = N - (p + 1),
        bound = 2 * Math.sqrt(p);
      rows.push({ p, N, err, bound, share: abs(err) / bound });
    }
    return rows;
  })();
  const FERMAT_WORST = FERMAT.reduce((b, r) => (r.share > b.share ? r : b), FERMAT[0]);
  /** Deligne: |α|^{2k} ≤ q^{kw + 1}, so the excess of the weight is at most ε_k = 1/(2k); drawn as the radius q^{ε_k}, q = 5. */
  const DELIGNE = range(8).map((i) => {
    const k = i + 1,
      eps = frac(1n, BigInt(2 * k));
    return { k, eps, radius: 5 ** fval(eps) };
  });
  const LPS = (() => {
    const a = [1n, -1n];
    for (let n = 2; n <= 24; n++) a.push(-6n * a[n - 1] - 25n * a[n - 2]);
    const table = a.map((v, n) => frac(v, 5n ** BigInt(n)));
    const LEAN = [frac(-1n, 5n), frac(-19n, 25n), frac(139n, 125n), frac(-359n, 625n), frac(-1321n, 3125n), frac(16901n, 15625n)];
    // a_n = cαⁿ + conj(c)·conj(α)ⁿ with α = −3 + 4i, |α|² = 25 = 5², c = 1/2 − i/4, so |a_n/5ⁿ| ≤ 2|c| = √5/2
    const rootNorm = (-3n) * (-3n) + 4n * 4n;
    const bound = Math.sqrt(5) / 2;
    return { table, lean: LEAN.every((q, i) => equal(q, table[i + 1])), rootNorm, bound, within: table.every((q) => abs(fval(q)) <= bound + TINY) };
  })();

  /* ---------- card 2: twisted weights, class numbers and the Mellin window ---------- */
  const powMod = (b, e, m) => {
    let r = 1n,
      x = BigInt(b) % BigInt(m);
    let k = BigInt(e);
    const M = BigInt(m);
    if (x < 0n) x += M;
    while (k > 0n) {
      if (k & 1n) r = (r * x) % M;
      x = (x * x) % M;
      k >>= 1n;
    }
    return r;
  };
  /** The Legendre symbol (a/q) for an odd prime q, by Euler's criterion. */
  const legendre = (a, q) => {
    const r = ((a % q) + q) % q;
    if (r === 0) return 0;
    return powMod(r, (q - 1) / 2, q) === 1n ? 1 : -1;
  };
  /** The class number h(−d) of the forms of discriminant −d (d > 4, d ≡ 3 mod 4): the reduced primitive forms. */
  function classNumber(d) {
    let count = 0;
    for (let a = 1; 3 * a * a <= d; a++)
      for (let b = -a + 1; b <= a; b++) {
        if ((b * b + d) % (4 * a) !== 0) continue;
        const c = (b * b + d) / (4 * a);
        if (c < a || (b < 0 && a === c)) continue;
        const g = (x, y) => (y ? g(y, x % y) : x);
        if (g(g(a, abs(b)), c) !== 1) continue;
        count++;
      }
    return count;
  }
  const TWISTS = [7, 23, 31, 47].map((d) => {
    const h = classNumber(d),
      weights = [];
    for (let nu = 2; nu <= 64; nu++) {
      if (!LAMBDA[nu]) continue;
      const chi = legendre(nu, d);
      weights.push({ nu, chi, lam: LAMBDA[nu], w: LAMBDA[nu] * (1 - chi) });
    }
    return { d, h, L1: (PI * h) / Math.sqrt(d), weights, mod8: d % 8, nonneg: weights.every((x) => x.w >= 0) };
  });
  const twistOf = (d) => TWISTS.find((t) => t.d === d) || TWISTS[0];
  /** The window [Y, Y^(3/2)] with Y = 100, and the k-th Mellin weight v^k e^{−kv/v₀} in v = log x, v₀ = 5/4 · log Y. */
  const WIN_Y = 100,
    WIN_LO = Math.log(WIN_Y),
    WIN_HI = 1.5 * Math.log(WIN_Y),
    V0 = 1.25 * Math.log(WIN_Y);
  const mellinLog = (k, v) => (v <= 0 ? -Infinity : k * Math.log(v / V0) - (k * (v - V0)) / V0);
  /** The share of the weight in the window: Simpson inside the window over the whole mass, which in closed form is
      ∫₀^∞ (v/v₀)^k e^{−k(v − v₀)/v₀} dv = k! · v₀ · e^k / k^(k+1). */
  function windowShare(k) {
    let logFact = 0;
    for (let j = 2; j <= k; j++) logFact += Math.log(j);
    const all = Math.exp(logFact + Math.log(V0) + k - (k + 1) * Math.log(k));
    const m = 2000,
      g = (WIN_HI - WIN_LO) / m;
    let inside = 0;
    for (let i = 0; i <= m; i++) inside += (i === 0 || i === m ? 1 : i % 2 ? 4 : 2) * Math.exp(mellinLog(k, WIN_LO + i * g));
    return (inside * g) / 3 / all;
  }
  const ORDERS = [1, 4, 16, 64];
  const SHARE = Object.fromEntries(ORDERS.map((k) => [k, windowShare(k)]));
  const SHARE_CURVE = [1, 2, 4, 8, 16, 32, 64].map((k) => [k, windowShare(k)]);
  /** The rail of card 2: v ∈ [0, 2], x = 10^(1 + v); the three stations x = 10, 100, 1000. */
  const RAMP_X = [10, 100, 1000];
  const RAMP_ST = RAMP_X.map((x) => {
    const U = Uof(x);
    return { x, U, ramps: Uramps(x), ratio: U / Math.sqrt(x), ceil: x ** (0.5 + KAPPA_F), margin: x ** (0.5 + KAPPA_F) - U, H: U - fejerCentre(x), fejer: ZERO_MASS * Math.sqrt(x) };
  });
  /** x samples of the strip and the wall: log-spaced from 2 to 1000. */
  const XS = sample(360, (t) => 2 * 500 ** t);
  const FEJER_OK = (() => {
    let worst = 0;
    for (let x = 2; x <= P_MAX; x += 0.25) worst = Math.max(worst, abs(Uof(x) - fejerCentre(x)) / (ZERO_MASS * Math.sqrt(x)));
    return worst;
  })();

  /* ---------- card 3: the product formula, χ_K(7, p), the staircase and the truncated ramp ---------- */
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
  /** |q| · ∏ₚ |q|ₚ for a rational q ≠ 0, place by place, and its logarithms. */
  function adelic(q) {
    const [num, den] = q,
      fn = factor(num),
      fd = factor(den),
      primes = [...new Set([...fn.keys(), ...fd.keys()])].sort((x, y) => (x < y ? -1 : 1));
    const real = frac(num < 0n ? -num : num, den);
    const parts = primes.map((p) => {
      const v = (fn.get(p) || 0) - (fd.get(p) || 0),
        pv = p ** BigInt(abs(v));
      const value = v >= 0 ? frac(1n, pv) : frac(pv, 1n);
      return { p, v, value, log: Math.log(fval(value)) };
    });
    const product = parts.reduce((s, e) => times(s, e.value), real);
    const logSum = parts.reduce((s, e) => s + e.log, Math.log(fval(real)));
    return { q, real, realLog: Math.log(fval(real)), parts, product, ok: equal(product, ONE), logSum };
  }
  const RATS = [whole(7), frac(1n, 4n), frac(360n, 7n)].map(adelic);
  /** χ_K(d, p) = (−d/p) for an odd prime p, by Euler's criterion; 0 when p divides d. */
  const chiK = (d, p) => legendre(-d, p);
  const PRIMES3 = [5, 11, 13];
  const WEIGHTS = { 1: frac(1n, 2n), 2: ONE };
  /** The station j of card 3: x = j·p²/2, and its exact readings. */
  function heightStation(p, w, j) {
    const P2 = BigInt(p * p),
      x = frac(BigInt(j) * P2, 2n),
      line = quo(x, whole(p)),
      fl = whole(ffloor(line)),
      loss = minus(line, fl),
      ramp = times(w, posPart(minus(quo(x, [P2, 1n]), ONE))),
      a = times(w, x),
      cut = posPart(minus(quo(a, [P2, 1n]), w));
    return { j, x, line, floor: fl, loss, ramp, a, cut, identity: equal(cut, ramp) };
  }
  /** (a/p² − w)₊ = w(x/p² − 1)₊ at a = wx, on every station and every integer x ≤ 2p², exactly. */
  const RAMP_ID = (() => {
    let ok = 0,
      all = 0;
    for (const p of PRIMES3)
      for (const w of Object.values(WEIGHTS)) {
        for (let j = 0; j <= 4; j++) {
          all++;
          if (heightStation(p, w, j).identity) ok++;
        }
        for (let x = 0; x <= 2 * p * p; x++) {
          const X = whole(x),
            P2 = whole(p * p);
          all++;
          if (equal(posPart(minus(quo(times(w, X), P2), w)), times(w, posPart(minus(quo(X, P2), ONE))))) ok++;
        }
      }
    return { ok, all };
  })();
  /** Legendre: v_p(n!) = Σ_h ⌊n/p^h⌋ = (n − s_p(n))/(p − 1), the staircase summed over the levels. */
  const LEGENDRE_OK = PRIMES3.every((p) =>
    range(200).every((n) => {
      let v = 0;
      for (let q = p; q <= n; q *= p) v += Math.floor(n / q);
      let s = 0,
        m = n;
      while (m) {
        s += m % p;
        m = Math.floor(m / p);
      }
      return v * (p - 1) === n - s;
    })
  );

  /* ---------- card 4: the θ-lift tower ---------- */
  const X_LIST = [16, 64, 256];
  const M_MAX_EXP = 6;
  const rootOf = (X) => Math.round(Math.sqrt(X));
  function towerExact(X, m) {
    const end = frac(BigInt(X), BigInt(m)),
      mid = whole(m),
      total = plus(end, mid),
      floor = whole(2 * rootOf(X));
    return { X, m, end, mid, total, floor, excess: minus(total, floor), amgm: equal(minus(times(total, total), whole(4 * X)), times(minus(end, mid), minus(end, mid))) };
  }
  const TOWER = X_LIST.map((X) => {
    const rows = range(M_MAX_EXP + 1).map((k) => towerExact(X, 2 ** k)),
      best = rows.reduce((b, r) => (cmp(r.total, b.total) < 0 ? r : b), rows[0]),
      balance = towerExact(X, rootOf(X));
    return { X, rows, best, balance };
  });
  /** A closed chain base → 1 → … → m → base of level normalizations f(j) = j² + 3: the edge differences add up to 0. */
  const chainSum = (m) => {
    const f = (j) => BigInt(j * j + 3),
      path = [...range(m + 1), 0];
    return path.slice(1).reduce((s, v, i) => s + (f(v) - f(path[i])), 0n);
  };

  /* ---------- card 5: the counterfactual quartet, its Toeplitz matrix and its Li terms ---------- */
  const DELTAS = [frac(0n, 1n), frac(1n, 12n), frac(1n, 6n), frac(1n, 3n)];
  const DELTA_F = DELTAS.map(fval);
  /** δ on the rail v ∈ [0, 3]: the stations 0, 1/12, 1/6, 1/3 and straight lines between them. */
  const deltaAt = (v) => {
    const k = Math.min(Math.floor(v + TINY), 2),
      f = clamp(v - k, 0, 1);
    return lerp(DELTA_F[k], DELTA_F[k + 1], f);
  };
  /** The Cayley image u = (ρ − 1)/ρ of ρ = 1/2 − δ + iγ: log|u| = a and arg u = θ. */
  function cayleyPair(delta, g) {
    const a = 0.5 * Math.log1p((2 * delta) / ((0.5 - delta) ** 2 + g * g)),
      u = cayley(cx(0.5 - delta, g));
    return { a, r: Math.exp(a), theta: Math.atan2(u.im, u.re) };
  }
  /** The smallest eigenvalue of the (N + 1) × (N + 1) Toeplitz matrix [p(j − k)] of the quartet u, 1/conj(u), conj(u), 1/u, with
      p(k) = 4 cosh(ka) cos(kθ): by parity the form splits into the pairs (A, D) and (B, C), and the negative eigenvalue
      of vvᵀ − wwᵀ is −2G/((vv − ww) + √((vv − ww)² + 4G)), G = vv·ww − (vw)². */
  const TOEPLITZ_N = 95;
  function toeplitzMin(delta, g = GAMMA[0], N = TOEPLITZ_N) {
    if (delta <= 0) return 0;
    const { a, theta } = cayleyPair(delta, g);
    const js = range(N + 1).map((j) => j - N / 2);
    const A = js.map((j) => Math.cosh(a * j) * cs(theta * j)),
      B = js.map((j) => Math.cosh(a * j) * sn(theta * j)),
      C = js.map((j) => Math.sinh(a * j) * cs(theta * j)),
      D = js.map((j) => Math.sinh(a * j) * sn(theta * j));
    const least = (v, w) => {
      const vv = dot(v, v),
        ww = dot(w, w),
        vw = dot(v, w),
        G = Math.max(0, vv * ww - vw * vw);
      return (4 * (-2 * G)) / (vv - ww + Math.sqrt((vv - ww) ** 2 + 4 * G));
    };
    return Math.min(0, least(A, D), least(B, C));
  }
  /** The Li terms of the quartet, Σ Re(1 − uⁿ) = 4 − 4 cosh(na) cos(nθ), n = 1 … N. */
  function liQuartet(delta, N = 2000) {
    const { a, theta } = cayleyPair(delta, GAMMA[0]);
    let min = Infinity,
      at = 0,
      first = null,
      neg = 0;
    for (let n = 1; n <= N; n++) {
      const v = 4 - 4 * Math.cosh(n * a) * cs(n * theta);
      if (v < min) {
        min = v;
        at = n;
      }
      if (v < -TINY) {
        neg++;
        if (first == null) first = n;
      }
    }
    return { min, at, first, neg };
  }
  /** The x at which the moduli of a single counterfactual quartet, 2(x^δ + x^{−δ})√x/|ρ(1 − ρ)|, pass the whole
      ceiling (2 + γ − log 4π)√x of the zeros on the line. */
  function fejerCross(delta) {
    if (delta <= 0) return null;
    const rho = cx(0.5 + delta, GAMMA[0]),
      w = 1 / cabs(cmul(rho, csub(cx(1), rho)));
    const f = (x) => 2 * w * (x ** delta + x ** -delta) - ZERO_MASS;
    let lo = 1,
      hi = 1e30;
    if (f(hi) <= 0) return null;
    for (let i = 0; i < 400; i++) {
      const mid = Math.sqrt(lo * hi);
      if (f(mid) > 0) hi = mid;
      else lo = mid;
    }
    return hi;
  }
  const REV = DELTAS.map((dq, k) => {
    const d = DELTA_F[k];
    return { k, delta: dq, d, pair: cayleyPair(d, GAMMA[0]), lamMin: toeplitzMin(d), li: liQuartet(d), cross: fejerCross(d), kreinZero: d === 0 };
  });
  const TOEPLITZ_CURVE = sample(48, (t) => [t / 3, toeplitzMin(t / 3)]);
  const LI_N = 600;

  /* ---------- the axiom-free boxes, recomputed: triad, jets, Hurwitz units, closed chains, FRACTRAN ---------- */
  const qdot = (a, b) => a.reduce((s, x, i) => s + BigInt(x) * BigInt(b[i]), 0n);
  const qn2 = (a) => qdot(a, a);
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(whole(2), barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  const TRIAD = detGram3([1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 1, 0]);
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const JET1 = jinv([whole(2), whole(2), ONE]);
  const ETA = [ZERO, ONE, ZERO];
  const ETA_CUBE = jmul(jmul(ETA, ETA), ETA);
  const HURWITZ = [[2, 0, 0, 0], ...[-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [1, x, y, z]))), [0, 2, 0, 0], [0, 0, 2, 0], [0, 0, 0, 2]];
  /** FRACTRAN: one step of a program of fractions [n, d], or null when no fraction applies. */
  const fracStep = (prog, n) => {
    for (const [a, b] of prog) if ((n * a) % b === 0n) return (n * a) / b;
    return null;
  };
  const FRACTRAN = (() => {
    const prog = [[3n, 2n]],
      runs = [16n];
    for (let k = 0; k < 8; k++) {
      const next = fracStep(prog, runs[runs.length - 1]);
      runs.push(next == null ? runs[runs.length - 1] : next);
    }
    const haltAt = runs.findIndex((n) => fracStep(prog, n) == null);
    return { runs, haltAt, value: runs[haltAt], stable: runs.slice(haltAt).every((n) => n === runs[haltAt]) };
  })();

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['gens', 'ramp', 'heights', 'tower', 'reversal'];
  const RAILS = {
    gens: { max: 2, rate: 0.8 },
    ramp: { max: 2, rate: 0.8 },
    heights: { max: 4, rate: 1.2 },
    tower: { max: M_MAX_EXP, rate: 1.5 },
    reversal: { max: 3, rate: 1 }
  };
  /** The still of every card; card 5 opens on the proved line δ = 0 and the reader pushes δ off it. */
  const STILL = { gens: 2, ramp: 2, heights: 4, tower: 3, reversal: 0 };
  const DEFAULTS = { a: 6, d: 7, k: 16, p: 5, w2: 2, rq: 1, X: 64 };
  const state = { scene: 'gens', at: { ...STILL }, ...DEFAULTS, lens: 0, cam: 'panorama', from: null, blend: 1 };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  /** Everything the page shows of the present state. */
  function compute(s) {
    const gv = split(s.at.gens, 2),
      rv = split(s.at.ramp, 2),
      hv = split(s.at.heights, 4),
      mv = split(s.at.tower, M_MAX_EXP),
      dv = split(s.at.reversal, 3);
    // card 2: x = 10^(1 + v)
    const x = 10 ** (1 + s.at.ramp),
      U = Uof(x);
    // card 3
    const p = s.p,
      w = WEIGHTS[s.w2],
      xh = (s.at.heights * p * p) / 2,
      wF = fval(w),
      inert = chiK(7, p) === -1;
    // card 4: m = 2^v; exact at a power of two (the balance m = √X of the three scales is one)
    const X = s.X,
      mF = 2 ** s.at.tower,
      root = rootOf(X),
      mExact = mv.f === 0 ? 2 ** mv.k : null,
      endF = X / mF;
    // card 5
    const delta = deltaAt(s.at.reversal),
      rst = dv.f ? null : REV[dv.k];
    return {
      gens: { v: s.at.gens, ...gv, st: gv.f ? null : gv.k, cur: Math.round(s.at.gens), weil: WEIL[s.a], a: s.a },
      ramp: { v: s.at.ramp, ...rv, st: rv.f ? null : RAMP_ST[rv.k], x, U, ratio: U / Math.sqrt(x), ceil: x ** KAPPA_F, margin: x ** (0.5 + KAPPA_F) - U, H: U - fejerCentre(x), tw: twistOf(s.d), k: s.k, share: SHARE[s.k] },
      heights: { v: s.at.heights, ...hv, p, w, wF, inert, chi: chiK(7, p), x: xh, st: hv.f ? null : heightStation(p, w, hv.k), floor: Math.floor(xh / p + TINY), line: xh / p, ramp: wF * Math.max(0, xh / (p * p) - 1), rat: RATS[s.rq] },
      tower: { v: s.at.tower, ...mv, X, root, m: mF, exact: mExact != null ? towerExact(X, mExact) : null, end: endF, mid: mF, total: endF + mF },
      reversal: { v: s.at.reversal, ...dv, delta, st: rst, pair: cayleyPair(delta, GAMMA[0]), lamMin: rst ? rst.lamMin : toeplitzMin(delta), li: rst ? rst.li : liQuartet(delta) }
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
    'symmetric-weil-subtraction-bottleneck-vs-three-generations': { scene: 'gens', cam: 'panorama', play: true, still: STILL.gens },
    'windowed-landau-ramp-and-nonvanishing-twist': { scene: 'ramp', cam: 'panorama', play: true, still: STILL.ramp },
    'arakelov-product-formula-and-cm-height2-smooth-ramp': { scene: 'heights', cam: 'panorama', play: true, still: STILL.heights },
    'theta-lift-tower-signal-amplification-and-amortization': { scene: 'tower', cam: 'panorama', play: true, still: STILL.tower },
    'positivity-input-to-output-weil-li-suzuki-reversal': { scene: 'reversal', cam: 'panorama', play: false, still: STILL.reversal }
  };
  const DEFAULT = 'symmetric-weil-subtraction-bottleneck-vs-three-generations';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer, the same for every scene. */
  const AZ = -60 * DEG;
  const FRONT0 = [cs(AZ), sn(AZ), 0],
    RIGHT0 = [-sn(AZ), cs(AZ), 0],
    UP = [0, 0, 1];
  /** A world point from screen-aligned coordinates: px to the right, py towards the viewer, z up. */
  const W = (px, py, z = 0) => add(add(scale(RIGHT0, px), scale(FRONT0, py)), [0, 0, z]);
  const PITCH = { gens: [0.38, 0.08, 1.05], ramp: [0.4, 0.08, 1.05], heights: [0.44, 0.1, 1.05], tower: [0.26, 0.05, 1.0], reversal: [0.3, 0.06, 1.05] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(AZ) + [0, 0.55, 0][i], PITCH[scene][i], 1];
  }
  const START = camFor('gens', 'panorama');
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

  /** A tube; a translucent one takes a key of its own, because a key keeps the shader it was first drawn with. */
  const tube = (key, pts, color, r, alpha = 1, glow = 0.3) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, r, glow, occlude: false, pick: false, alpha });
  /** A surface at opacity a (times its own alpha); a translucent one takes a key of its own. */
  function surf(key, f, s, a = 1) {
    const al = (s.alpha == null ? 1 : s.alpha) * a;
    if (al < 0.01) return;
    sc.surface(al < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: al < 0.99 ? al : 1 });
  }
  /** A solid cylinder about the vertical through c from height z0 to z1, with its cap at z1. */
  function column(key, c, r, z0, z1, style, a = 1) {
    if (abs(z1 - z0) < 0.002) return;
    surf(key + '-s', (u, v) => add(c, [r * cs(u * TAU), r * sn(u * TAU), lerp(z0, z1, v)]), { u: [0, 1], v: [0, 1], nu: 32, nv: 2, ...style }, a);
    surf(key + '-c', (u, v) => add(c, [r * v * cs(u * TAU), r * v * sn(u * TAU), z1]), { u: [0, 1], v: [0, 1], nu: 32, nv: 2, ...style }, a);
  }
  /** The faces of the boxes [corner, e1, e2, e3] as one polyhedron. */
  function boxes(list) {
    const vertices = [],
      faces = [];
    for (const [o, e1, e2, e3] of list) {
      const b = vertices.length;
      for (const i of [0, 1]) for (const j of [0, 1]) for (const k of [0, 1]) vertices.push(add(add(add(o, scale(e1, i)), scale(e2, j)), scale(e3, k)));
      faces.push([b, b + 2, b + 6, b + 4], [b + 1, b + 5, b + 7, b + 3], [b, b + 4, b + 5, b + 1], [b + 2, b + 3, b + 7, b + 6], [b, b + 1, b + 3, b + 2], [b + 4, b + 6, b + 7, b + 5]);
    }
    return { vertices, faces };
  }
  /** A polyhedron at opacity a; a translucent one takes a key of its own. */
  function poly(key, mesh, style, a = 1) {
    const al = (style.alpha == null ? 1 : style.alpha) * a;
    if (al < 0.01) return;
    sc.poly(al < 0.99 ? key + '~' : key, mesh, { pick: false, ...style, alpha: al < 0.99 ? al : 1 });
  }
  /* the weights of the two readings in the two lenses: the exact cyan outputs, the magenta threats */
  const weight = () => (state.lens ? { exact: 0.66, threat: 1 } : { exact: 1, threat: 0.78 });

  /* ---------- the zero plane, the same under every card ---------- */
  const PW = 1.38,
    PD = 0.9;
  function drawPlate() {
    surf('plate', (u, v) => W((u - 0.5) * 2 * PW, (v - 0.5) * 2 * PD, 0), { u: [0, 1], v: [0, 1], nu: 12, nv: 8, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.14, alpha: 0.42, occlude: false, grid: { every: [2, 2], alpha: 0.16 } });
    const c = [W(-PW, -PD), W(PW, -PD), W(PW, PD), W(-PW, PD), W(-PW, -PD)];
    sc.line(c, { color: P.ink, width: 1.2, alpha: 0.55 });
  }

  /* ---------- card 1: three plinths ---------- */
  const GX = [-0.9, 0, 0.9],
    GY = -0.16,
    TL_Y = 0.6;
  const genAt = (v) => W(lerp(GX[0], GX[2], v / 2), TL_Y, 0.012);
  const TOR_R = 0.31,
    TOR_r = 0.135;
  const torusPt = (c, u, v, lift = 0) => add(c, [(TOR_R + (TOR_r + lift) * cs(v)) * cs(u), (TOR_R + (TOR_r + lift) * cs(v)) * sn(u), (TOR_r + lift) * sn(v)]);
  const CYL_R = 0.17;
  const ringZ = (k) => 0.07 + 0.105 * (k - 1);
  const COL_R = 0.105,
    COL_DX = 0.12,
    COL_H = 0.86,
    STONE_R = 0.38,
    OUT_Z = 1.02;
  const STONES = [200, 290, 20, 110].map((deg, i) => ({ ang: AZ + deg * DEG, z: 0.16 + 0.2 * i }));
  function gensEmph(m, k) {
    return 1 - 0.58 * Math.min(1, abs(m.gens.v - k));
  }
  /** The shade of a plinth: the current generation is lit, the other two are darker but stay solid. */
  const shade = (e) => 0.32 + 0.56 * e;
  function drawGens(m, a) {
    if (a < 0.01) return;
    const { exact, threat } = weight(),
      g = m.gens,
      wl = g.weil;
    // the timeline of the three generations
    sc.line([W(-1.18, TL_Y, 0.012), W(1.18, TL_Y, 0.012)], { color: P.ink, width: 1.6, alpha: 0.8 * a });
    for (let k = 0; k < 3; k++) sc.bead(W(GX[k], TL_Y, 0.012), { color: P.ink, r: 3.6, alpha: 0.9 * a, key: 'tl' + k });
    // Gen 1: the torus C × C with Δ and Γ_F
    const e1 = gensEmph(m, 0),
      c1 = W(GX[0], GY, TOR_r + 0.012);
    surf('torus', (u, v) => torusPt(c1, u * TAU, v * TAU), { u: [0, 1], v: [0, 1], nu: 56, nv: 22, colors: [P.stage, P.violet], range: [0, 1], value: () => shade(e1), grid: { every: [7, 11], alpha: 0.14 } }, a);
    tube('diag', sample(120, (t) => torusPt(c1, t * TAU, t * TAU, 0.012)), P.cyan, 0.012, a * e1 * exact, 0.45);
    tube('frob', sample(240, (t) => torusPt(c1, t * TAU, 3 * t * TAU, 0.012)), P.cyan, 0.009, 0.8 * a * e1 * exact, 0.35);
    // Gen 2: the cyan purity cylinder, the violet rings of the bounds 5^{1/(2k)} and the magenta excess funnel
    const e2 = gensEmph(m, 1),
      c2 = W(GX[1], GY, 0);
    column('pure', c2, CYL_R, 0, ringZ(8) + 0.06, { colors: [P.stage, P.cyan], range: [0, 1], value: () => shade(e2) }, a);
    surf('funnel', (u, v) => {
      const k = 1 + 7 * v,
        r = CYL_R * 5 ** (1 / (2 * k));
      return add(c2, [r * cs(u * TAU), r * sn(u * TAU), ringZ(k)]);
    }, { u: [0, 1], v: [0, 1], nu: 48, nv: 28, color: P.magenta, alpha: 0.2, occlude: false }, a * e2 * threat);
    for (const d of DELIGNE) tube('ring' + d.k, sample(64, (t) => add(c2, [CYL_R * d.radius * cs(t * TAU), CYL_R * d.radius * sn(t * TAU), ringZ(d.k)])), P.violet, 0.01, a * (0.4 + 0.6 * e2), 0.4);
    // Gen 3: the archimedean column and the prime column side by side, the remainder W on top, the four stones round them
    const e3 = gensEmph(m, 2),
      c3 = W(GX[2], GY, 0),
      top = Math.max(wl.arch, wl.prime),
      hc = (COL_H * wl.arch) / top,
      hm = (COL_H * wl.prime) / top;
    column('arch', add(c3, scale(RIGHT0, -COL_DX)), COL_R, 0, hc, { colors: [P.stage, P.cyan], range: [0, 1], value: () => shade(e3) }, a);
    column('prime', add(c3, scale(RIGHT0, COL_DX)), COL_R, 0, hm, { colors: [P.stage, P.magenta], range: [0, 1], value: () => shade(e3) }, a);
    column('rest', add(c3, scale(RIGHT0, -COL_DX)), COL_R + 0.025, hc, hc + 0.045, { color: P.cyan }, a);
    sc.line([add(add(c3, scale(RIGHT0, -COL_DX - COL_R)), [0, 0, hm]), add(add(c3, scale(RIGHT0, COL_DX + COL_R + 0.05)), [0, 0, hm])], { color: P.ink, width: 1.2, dash: [3, 3], alpha: 0.8 * a * e3 });
    // the prime comb in front: one tooth per prime power n < e^a, its height the share of n in the prime side
    for (const e of PP) {
      if (Math.log(e.n) >= wl.a) break;
      const t = Math.log(e.n) / wl.a,
        len = (((2 * e.log) / Math.sqrt(e.n)) * (wl.a - Math.log(e.n))) / wl.prime,
        b = W(GX[2] - 0.3 + 0.6 * t, GY + 0.3, 0);
      sc.line([b, add(b, [0, 0, Math.min(0.3, 1.6 * len)])], { color: P.magenta, width: 1.6, alpha: 0.8 * a * e3 * threat });
    }
    const stoneFoot = (s) => add(c3, [STONE_R * cs(s.ang), STONE_R * sn(s.ang), 0]),
      stoneAt = (s) => add(stoneFoot(s), [0, 0, s.z]);
    STONES.forEach((s, i) => column('stone' + i, stoneFoot(s), 0.055, s.z - 0.03, s.z, { colors: [P.stage, P.violet], range: [0, 1], value: () => shade(e3) }, a));
    sc.line([add(c3, [STONE_R, 0, 0.0]), ...STONES.map((s) => stoneAt(s)), add(c3, [0, 0, OUT_Z])], { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.75 * a * e3 });
    sc.circle(add(c3, [0, 0, OUT_Z]), UP, 0.2, { color: P.cyan, width: 2.4, alpha: a * e3 * exact, back: 0.5 });
  }

  /* ---------- card 2: the windowed ramp ---------- */
  const RW_X0 = -1.22,
    RW_X1 = 1.22,
    RW_Y = -0.5,
    RW_ZS = 0.48,
    LX0 = Math.log10(2),
    LX1 = 3;
  const lx = (x) => RW_X0 + ((Math.log10(x) - LX0) / (LX1 - LX0)) * (RW_X1 - RW_X0);
  const onWall = (x, y, lift = 0) => W(lx(x), RW_Y + lift, RW_ZS * y);
  const RIDGE_Y = 0.32,
    RIDGE_W = 0.26,
    RIDGE_H = 0.3;
  function drawRamp(m, a) {
    if (a < 0.01) return;
    const { exact, threat } = weight(),
      g = m.ramp,
      lift = dot(FRONT0, sc.facing()) >= 0 ? 0.012 : -0.012;
    surf('wall', (u, v) => W(lerp(RW_X0, RW_X1, u), RW_Y, v * 1.12), { u: [0, 1], v: [0, 1], nu: 8, nv: 4, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.16, alpha: 0.5, occlude: false, grid: { every: [1, 1], alpha: 0.12 } }, a);
    sc.line([onWall(2, 0, lift), onWall(1000, 0, lift)], { color: P.ink, width: 1.2, alpha: 0.75 * a });
    sc.line([onWall(2, 0, lift), onWall(2, 2.3, lift)], { color: P.ink, width: 1.2, alpha: 0.75 * a });
    // the one-sided margin under the ceiling x^κ, the ceiling, the Fejér band and U(x)/√x
    surf('margin', (u, v) => {
      const x = 2 * 500 ** u,
        y0 = Uof(x) / Math.sqrt(x),
        y1 = x ** KAPPA_F;
      return onWall(x, lerp(y0, y1, v), lift * 0.5);
    }, { u: [0, 1], v: [0, 1], nu: 90, nv: 2, color: P.cyan, alpha: 0.16, occlude: false }, a * exact);
    sc.line(XS.map((x) => onWall(x, x ** KAPPA_F, lift)), { color: P.cyan, width: 2, alpha: 0.9 * a * exact });
    for (const sgn of [-1, 1]) sc.line(XS.map((x) => onWall(x, fejerCentre(x) / Math.sqrt(x) + sgn * ZERO_MASS, lift)), { color: P.ink, width: 1.1, dash: [4, 3], alpha: 0.8 * a });
    tube('uline', XS.map((x) => onWall(x, Uof(x) / Math.sqrt(x), lift * 1.4)), P.cyan, 0.011, a * exact, 0.5);
    // the window [Y, Y^{3/2}] = [100, 1000]
    for (const x of [WIN_Y, 1000]) sc.line([onWall(x, 0, lift), onWall(x, 2.25, lift)], { color: P.ink, width: 1.4, alpha: 0.85 * a });
    sc.line([onWall(WIN_Y, 2.25, lift), onWall(1000, 2.25, lift)], { color: P.ink, width: 1.4, alpha: 0.85 * a });
    // on the floor: the twisted weights Λ(ν)(1 − (ν/d)) ≥ 0, never below the plane
    const tw = g.tw,
      bars = tw.weights.filter((x) => x.w > 0).map((x) => [W(lx(x.nu) - 0.012, -0.28, 0), scale(RIGHT0, 0.024), scale(FRONT0, 0.06), [0, 0, 0.034 * x.w]]);
    if (bars.length) poly('twist-bars', boxes(bars), { color: P.violet, edges: false }, a);
    for (const x of tw.weights.filter((q) => q.w === 0)) sc.bead(W(lx(x.nu), -0.25, 0.006), { color: P.violet, r: 2.4, alpha: 0.7 * a, key: 'tw0-' + x.nu });
    // the Mellin ridge of order k: violet outside the window, cyan inside
    const peak = 1;
    surf('ridge', (u, v) => {
      const lv = Math.log(2) + u * Math.log(500),
        h = Math.exp(mellinLog(g.k, lv)) / peak,
        x = Math.exp(lv);
      return W(lx(x), RIDGE_Y + (v - 0.5) * RIDGE_W, RIDGE_H * h * Math.sin(v * PI) ** 0.35);
    }, { u: [0, 1], v: [0, 1], nu: 140, nv: 8, colors: [P.violet, P.cyan], range: [0, 1], value: (u) => {
      const lv = Math.log(2) + u * Math.log(500);
      return lv >= WIN_LO && lv <= WIN_HI ? 1 : 0;
    }, grid: { every: [14, 8], alpha: 0.12 } }, a);
    // the cyan column L(1, χ₋d) = πh/√d: the twisted L-function does not vanish at s = 1
    column('lone', W(-1.08, 0.62, 0), 0.07, 0, 0.2 * tw.L1, { colors: [P.stage, P.cyan], range: [0, 1], value: () => 0.8 }, a);
  }

  /* ---------- card 3: the product formula, the staircase and the truncated ramp ---------- */
  const AR_C = [-0.92, -0.02],
    AR_S = 0.2;
  const HX0 = -0.22,
    HX1 = 1.26,
    BACK_Y = -0.5,
    FRONT_Y = 0.18,
    LANE_D = 0.16,
    RAMP_H = 0.42;
  const hx = (x, p) => HX0 + ((HX1 - HX0) * x) / (2 * p * p);
  function drawHeights(m, a) {
    if (a < 0.01) return;
    const { exact, threat } = weight(),
      g = m.heights,
      p = g.p,
      P2 = p * p,
      hs = 0.56 / (2 * p),
      rat = g.rat;
    // the product formula: the archimedean column and one column per prime, heights log|q|_v, sum 0
    const cA = W(AR_C[0] - 0.16, AR_C[1] + 0.16, 0);
    column('ar-real', cA, 0.07, 0, AR_S * rat.realLog, { colors: [P.stage, P.cyan], range: [0, 1], value: () => 0.8 }, a);
    rat.parts.forEach((e, i) => column('ar-p' + i, W(AR_C[0] + 0.02 + 0.16 * i, AR_C[1] - 0.14, 0), 0.055, 0, AR_S * e.log, { colors: [P.stage, P.magenta], range: [0, 1], value: () => 0.8 }, a));
    sc.circle(W(AR_C[0] + 0.05, AR_C[1], 0.006), UP, 0.44, { color: P.cyan, width: 1.6, alpha: 0.75 * a * exact, back: 0.6 });
    // the back lane: the magenta staircase ⌊x/p⌋ and the violet line x/p over it
    const steps = [];
    for (let j = 1; j < 2 * p; j++) steps.push([W(hx(j * p, p), BACK_Y - LANE_D, 0), scale(RIGHT0, hx((j + 1) * p, p) - hx(j * p, p)), scale(FRONT0, LANE_D), [0, 0, hs * j]]);
    poly('stairs', boxes(steps), { color: P.magenta }, a);
    sc.line(sample(2, (t) => W(hx(t * 2 * P2, p), BACK_Y + 0.004, (hs * t * 2 * P2) / p)), { color: P.violet, width: 2.2, alpha: a });
    // the front lane: the violet line wx/p², the ink cut at w, and the cyan ramp w(x/p² − 1)₊ on the floor
    const al = g.inert ? 1 : 0.22,
      wz = RAMP_H * g.wF;
    sc.line([W(hx(0, p), FRONT_Y, 0.004), W(hx(2 * P2, p), FRONT_Y, 2 * wz)], { color: P.violet, width: 2.4, alpha: a * al });
    sc.line([W(hx(0, p), FRONT_Y, wz), W(hx(2 * P2, p), FRONT_Y, wz)], { color: P.ink, width: 1.4, dash: [5, 4], alpha: 0.85 * a * al });
    const wedge = (lift) => ({
      vertices: [W(hx(P2, p), FRONT_Y - LANE_D, lift), W(hx(2 * P2, p), FRONT_Y - LANE_D, lift), W(hx(2 * P2, p), FRONT_Y - LANE_D, lift + wz), W(hx(P2, p), FRONT_Y, lift), W(hx(2 * P2, p), FRONT_Y, lift), W(hx(2 * P2, p), FRONT_Y, lift + wz)],
      faces: [[0, 1, 2], [3, 5, 4], [0, 3, 4, 1], [1, 4, 5, 2], [0, 2, 5, 3]]
    });
    poly('ramp-floor', wedge(0), { color: P.cyan }, a * al);
    poly('ramp-cut', wedge(wz), { color: P.cyan, alpha: 0.32, edges: false }, a * al * exact);
    sc.line([W(hx(2 * P2, p), FRONT_Y, wz), W(hx(2 * P2, p), FRONT_Y, 0)], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.6 * a * al });
    sc.line([W(hx(P2, p), FRONT_Y + 0.03, 0.004), W(hx(P2, p), FRONT_Y + 0.03, wz)], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.6 * a * al });
  }

  /* ---------- card 4: the θ-lift tower ---------- */
  const TW_C = [0, -0.06],
    BASE_R = 0.4,
    LAYER_R = 0.35,
    GAP_R = 0.29,
    TOWER_H = 1.6;
  const towerScale = (X) => TOWER_H / (X + 1);
  function drawTower(m, a) {
    if (a < 0.01) return;
    const { exact, threat } = weight(),
      g = m.tower,
      s = towerScale(g.X),
      M = Math.max(1, Math.round(g.m)),
      hb = s * g.end,
      ht = s * g.mid,
      c = W(TW_C[0], TW_C[1], 0);
    column('base', c, BASE_R, 0, hb, { colors: [P.stage, P.magenta], range: [0, 1], value: () => 0.78 }, a);
    // the stack: m violet layers in one surface of revolution, each layer 70% of its slot
    const prof = [];
    for (let j = 0; j < M; j++) {
      const z0 = hb + (ht * j) / M,
        z1 = z0 + (0.7 * ht) / M,
        z2 = hb + (ht * (j + 1)) / M;
      prof.push([GAP_R, z0], [LAYER_R, z0], [LAYER_R, z1], [GAP_R, z1], [GAP_R, z2]);
    }
    const n = prof.length - 1;
    surf('stack' + M, (u, v) => {
      const [r, z] = prof[Math.round(v * n)];
      return add(c, [r * cs(u * TAU), r * sn(u * TAU), z]);
    }, { u: [0, 1], v: [0, 1], nu: 40, nv: n, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.85 }, a);
    surf('stack-cap', (u, v) => add(c, [GAP_R * v * cs(u * TAU), GAP_R * v * sn(u * TAU), hb + ht]), { u: [0, 1], v: [0, 1], nu: 32, nv: 1, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.85 }, a);
    // a cyan gain ring on every layer
    for (let j = 0; j < M; j++) sc.circle(add(c, [0, 0, hb + (ht * j) / M + (0.7 * ht) / M]), UP, LAYER_R + 0.006, { color: P.cyan, width: M > 24 ? 1 : 1.6, alpha: 0.85 * a * exact, back: 0.35 });
    // the cyan floor 2√X and the ink mark of the total X/m + m
    sc.circle(add(c, [0, 0, s * 2 * g.root]), UP, BASE_R + 0.2, { color: P.cyan, width: 2.4, alpha: a * exact, back: 0.45 });
    sc.circle(add(c, [0, 0, hb + ht]), UP, BASE_R + 0.12, { color: P.ink, width: 1.4, dash: [4, 3], alpha: 0.85 * a, back: 0.45 });
    // the connector up the side: the level normalizations telescope along a closed chain
    sc.line([add(c, scale(RIGHT0, -(BASE_R + 0.08))), add(add(c, scale(RIGHT0, -(BASE_R + 0.08))), [0, 0, hb + ht])], { color: P.ink, width: 1.2, alpha: 0.7 * a });
  }

  /* ---------- card 5: the Li helix and the positivity wall ---------- */
  const RV_C = [0, -0.04],
    HEL_R = 0.42,
    HEL_Z0 = 0.05,
    HEL_H = 1.2;
  const ER = unit(add(scale(RIGHT0, cs(-35 * DEG)), scale(FRONT0, sn(-35 * DEG)))),
    EI = cross(UP, ER);
  function drawReversal(m, a) {
    if (a < 0.01) return;
    const { exact, threat } = weight(),
      g = m.reversal,
      pr = g.pair,
      c0 = W(RV_C[0], RV_C[1], 0),
      offLine = g.delta > 0.0005;
    // the cylinder |u| = 1 and the helix of the zeros on the line
    surf('cyl', (u, v) => add(c0, [HEL_R * cs(u * TAU), HEL_R * sn(u * TAU), HEL_Z0 + v * HEL_H]), { u: [0, 1], v: [0, 1], nu: 48, nv: 4, color: P.cyan, alpha: 0.1, occlude: false }, a);
    sc.circle(add(c0, [0, 0, 0.006]), UP, HEL_R, { color: P.cyan, width: 2.4, alpha: a * exact, back: 0.6 });
    const at = (n, r, th) => add(W(RV_C[0], RV_C[1], HEL_Z0 + (HEL_H * n) / LI_N), add(scale(ER, r * cs(th)), scale(EI, r * sn(th))));
    tube('hel0', sample(LI_N, (t) => at(t * LI_N, HEL_R, pr.theta * t * LI_N)), P.cyan, 0.008, a * exact * (offLine ? 0.45 : 1), 0.45);
    if (offLine) {
      tube('hel-out', sample(LI_N, (t) => at(t * LI_N, HEL_R * Math.exp(pr.a * t * LI_N), pr.theta * t * LI_N)), P.magenta, 0.009, a * threat, 0.45);
      tube('hel-in', sample(LI_N, (t) => at(t * LI_N, HEL_R * Math.exp(-pr.a * t * LI_N), pr.theta * t * LI_N)), P.violet, 0.008, a, 0.4);
      // the stretches where the Li term of the quartet is negative, thickened on the outward helix
      let run = [],
        segs = 0;
      const flush = () => {
        if (run.length > 1) tube('neg' + segs++, run, P.magenta, 0.02, a * threat, 0.6);
        run = [];
      };
      for (let n = 1; n <= LI_N; n++) {
        if (4 - 4 * Math.cosh(n * pr.a) * cs(n * pr.theta) < 0) run.push(at(n, HEL_R * Math.exp(pr.a * n), pr.theta * n));
        else flush();
      }
      flush();
    }
    // the positivity wall Re uⁿ = 1: the tangent plane of the cylinder facing the real direction
    const wc = add(c0, scale(ER, HEL_R));
    surf('wall5', (u, v) => add(add(wc, scale(EI, (u - 0.5) * 1.3)), [0, 0, v * (HEL_Z0 + HEL_H + 0.08)]), { u: [0, 1], v: [0, 1], nu: 4, nv: 4, colors: [P.stage, P.cyan], range: [0, 1], value: () => 0.35, alpha: 0.2, occlude: false, grid: { every: [1, 1], alpha: 0.15 } }, a);
    sc.line([add(wc, scale(EI, -0.65)), add(wc, scale(EI, 0.65))], { color: P.ink, width: 1.4, alpha: 0.8 * a });
    sc.line([c0, add(c0, scale(ER, 1.25))], { color: P.ink, width: 1, alpha: 0.5 * a });
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['四步链 · LEAN ✓', 'FOUR-STEP CHAIN · LEAN ✓'],
    ['输出反转 · MODEL', 'OUTPUT REVERSAL · MODEL']
  ];
  const SCENE_NAME = {
    gens: [['三代正性与对称减法', 'THREE GENERATIONS OF POSITIVITY'], ['正性作为输入的三座台', 'POSITIVITY AS INPUT: THREE PLINTHS']],
    ramp: [['第一步 · 加窗斜坡与二次扭', 'STEP 1 · WINDOWED RAMP & TWIST'], ['圆弧体的单侧余量', 'ONE-SIDED MARGIN OF THE ARC BODY']],
    heights: [['第二、三步 · 高度与 CM 斜坡', 'STEPS 2 & 3 · HEIGHTS & CM RAMP'], ['乘积公式与光滑整除', 'PRODUCT FORMULA & SMOOTH DIVISIBILITY']],
    tower: [['第四步 · θ 提升塔', 'STEP 4 · θ-LIFT TOWER'], ['放大与只付一次', 'AMPLIFY & PAY ONCE']],
    reversal: [['输出：Krein、托普利茨与李', 'OUTPUT: KREIN, TOEPLITZ & LI'], ['正性从输入变成输出', 'POSITIVITY FROM INPUT TO OUTPUT']]
  };
  const GEN_NAME = [
    ['第一代 · 韦伊', 'Gen 1 · Weil'],
    ['第二代 · 德利涅', 'Gen 2 · Deligne'],
    ['第三代 · 2026', 'Gen 3 · 2026']
  ];
  /** The short names of the rail readout: a 320px frame has room for these. */
  const GEN_SHORT = [
    ['第一代', 'Gen 1'],
    ['第二代', 'Gen 2'],
    ['第三代', 'Gen 3']
  ];
  const GEN_YEAR = ['1940–48', '1974', '2026'];
  const deltaText = (g) => (g.st ? `δ = ${fstr(g.st.delta)}` : `δ ${approx(g.delta, 3)}`);
  const mText = (g) => (g.exact ? `m = ${g.exact.m}` : `m ${approx(g.m, 2)}`);
  const xText = (g) => (g.st ? `x = ${g.st.x}` : `x ${approx(g.x, 0)}`);
  const hxText = (g) => (g.st ? `x = ${fstr(g.st.x)}` : `x ${approx(g.x, 1)}`);
  const chiText = (g) => `χ<sub>K</sub>(7, ${g.p}) = ${g.chi < 0 ? '−1' : g.chi > 0 ? '+1' : '0'}`;
  const wText = (g) => fstr(g.w);
  /** The live regime of the scene: the HUD line and the card note both read it. */
  function regimeOf(m) {
    const s = state.scene,
      g = m[s];
    if (s === 'tower') return g.exact ? 't' + g.exact.m + '-' + g.X : 'moving';
    return g.f ? 'moving' : s[0] + g.k;
  }
  function keyOf(m, s = state.scene) {
    switch (s) {
      case 'gens': {
        const g = m.gens;
        if (g.st == null) return L(...GEN_NAME[g.cur]);
        if (g.st === 0) return `|N − (p + 1)| ≤ 2√p`;
        if (g.st === 1) return `ε<sub>k</sub> ≤ 1/(2k)`;
        return `W ${approx(g.weil.W, 4)}`;
      }
      case 'ramp': {
        const g = m.ramp;
        return g.st ? `U(${g.st.x}) ${approx(g.st.U, 4)}` : xText(g);
      }
      case 'heights': {
        const g = m.heights;
        return g.st ? `w(x/p² − 1)₊ = ${g.inert ? fstr(g.st.ramp) : '—'}` : hxText(g);
      }
      case 'tower': {
        const g = m.tower;
        return g.exact ? `${fstr(g.exact.end)} + ${g.exact.m} = ${fstr(g.exact.total)}` : mText(g);
      }
      default: {
        const g = m.reversal;
        return g.st ? (g.st.d === 0 ? 'κ<sub>T</sub> = 0 · T<sub>N</sub> ⪰ 0' : `λ<sub>min</sub> ${approx(g.st.lamMin, 4)}`) : deltaText(g);
      }
    }
  }
  function bigline(m) {
    return `${L(...SCENE_NAME[state.scene][state.lens])} · <span class="nb">${keyOf(m)}</span>`;
  }
  const pct = (x, d = 1) => `${fix(100 * x, d)}%`;
  function subline(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens;
    if (s === 'gens') {
      const g = m.gens,
        wl = g.weil;
      if (g.st == null) return L('正在换到下一代的台子。', 'Moving to the plinth of the next generation.');
      if (g.st === 0) {
        if (tiny) return L('C × C · 迹正性 · |N − (p + 1)| ≤ 2√p', 'C × C · trace positivity · |N − (p + 1)| ≤ 2√p');
        if (lens) return L(`正性作为输入（MODEL 读法）：曲面 C × C 上的交叉配对现成地正定，对角线 Δ 与弗罗贝尼乌斯图 Γ<sub>F</sub> 的交数给出点数；费马三次曲线在 ${FERMAT.length} 个素数上最紧处用掉了界的 ${pct(FERMAT_WORST.share)}。`, `Positivity as input (MODEL reading): the intersection pairing on the surface C × C is positive definite as it stands, and the intersection of the diagonal Δ with the Frobenius graph Γ<sub>F</sub> counts the points; at the tightest of ${FERMAT.length} primes the Fermat cubic uses ${pct(FERMAT_WORST.share)} of its bound.`);
        return L(`第一代（韦伊 1940–48）：曲线的平方 C × C 是一块曲面，罗萨蒂对合给出迹正性 Tr(φφ′) ≥ 0，正性是现成的输入。费马三次曲线 x³ + y³ = z³ 在 p ≡ 1 (mod 3)、p &lt; 200 的 ${FERMAT.length} 个素数上 |N<sub>p</sub> − (p + 1)| ≤ 2√p，最紧处 p = ${FERMAT_WORST.p} 用掉 ${pct(FERMAT_WORST.share)}。`, `Gen 1 (Weil 1940–48): the square C × C of a curve is a surface, and the Rosati involution gives trace positivity Tr(φφ′) ≥ 0, ready to use as input. The Fermat cubic x³ + y³ = z³ has |N<sub>p</sub> − (p + 1)| ≤ 2√p at the ${FERMAT.length} primes p ≡ 1 (mod 3) below 200; the tightest, p = ${FERMAT_WORST.p}, uses ${pct(FERMAT_WORST.share)}.`);
      }
      if (g.st === 1) {
        if (tiny) return L('|a|² ≥ 0 · 朗道 · 5<sup>1/(2k)</sup> → 1', '|a|² ≥ 0 · Landau · 5<sup>1/(2k)</sup> → 1');
        if (lens) return L('正性作为输入（MODEL 读法）：张量平方 F ⊗ <span class="ov cap">F</span> 的系数是模的平方，天生非负；第 k 次方把偏差放大 2k 倍，朗道引理却只允许 1/(2k)，漏斗收进纯度圆柱。', `Positivity as input (MODEL reading): the coefficients of the tensor square F ⊗ <span class="ov cap">F</span> are squared moduli, nonnegative by birth; the k-th power multiplies an excess by 2k while Landau's lemma allows only 1/(2k), and the funnel closes onto the purity cylinder.`);
        return L(`第二代（德利涅 1974）：兰金—塞尔伯格把系数换成 |a|² ≥ 0，朗道引理让第 k 次张量幂只留下偏差 ε<sub>k</sub> ≤ 1/(2k)；紫环半径 5<sup>1/(2k)</sup> 从 k = 1 的 ${fix(DELIGNE[0].radius, 3)} 收到 k = 8 的 ${fix(DELIGNE[7].radius, 3)}。LPS 迹的特征根 −3 ± 4i 的模平方是 ${LPS.rootNorm} = 5²，正落在纯度圆柱上。`, `Gen 2 (Deligne 1974): Rankin–Selberg turns the coefficients into |a|² ≥ 0, and Landau's lemma leaves the k-th tensor power an excess ε<sub>k</sub> ≤ 1/(2k); the violet rings of radius 5<sup>1/(2k)</sup> shrink from ${fix(DELIGNE[0].radius, 3)} at k = 1 to ${fix(DELIGNE[7].radius, 3)} at k = 8. The characteristic roots −3 ± 4i of the LPS traces have squared modulus ${LPS.rootNorm} = 5², right on the purity cylinder.`);
      }
      if (tiny) return `a = ${wl.a} · ${fix(wl.arch, 2)} − ${fix(wl.prime, 2)} ${approx(wl.W, 3)}`;
      if (lens) return L(`正性很难当作输入（MODEL 读法）：Spec ℤ 没有曲面 ℤ × ℤ，对称的 W(f * <span class="td">f</span>*) 只能是两座几乎等高的柱子之差；a = ${wl.a} 时余量只占阿基米德一侧的 ${pct(wl.W / wl.arch, 3)}。2026 年的链改为先得 Re ρ = 1/2。`, `Positivity is hard to use as input (MODEL reading): Spec ℤ has no surface ℤ × ℤ, and the symmetric W(f * <span class="td">f</span>*) can only be the difference of two nearly equal columns; at a = ${wl.a} the remainder is ${pct(wl.W / wl.arch, 3)} of the archimedean side. The 2026 chain reaches Re ρ = 1/2 first instead.`);
      return L(`第三代（Spec ℤ，a = ${wl.a}）：对称的 W(f * <span class="td">f</span>*) 是青色阿基米德一侧 ${approx(wl.arch, 2)} 减品红素数一侧 ${approx(wl.prime, 2)}，只剩 W ${approx(wl.W, 4)}；直接证明一切这样的 W ≥ 0 就是魏尔的 RH 判据。紫色踏石是 2026 年的四步链，绕过这道减法。`, `Gen 3 (Spec ℤ, a = ${wl.a}): the symmetric W(f * <span class="td">f</span>*) is the cyan archimedean side ${approx(wl.arch, 2)} minus the magenta prime side ${approx(wl.prime, 2)}, leaving W ${approx(wl.W, 4)}; proving every such W ≥ 0 directly is Weil's criterion for RH. The violet stones are the four-step chain of 2026, going round it.`);
    }
    if (s === 'ramp') {
      const g = m.ramp,
        st = g.st,
        tw = g.tw;
      if (!st) return L(`${xText(g)}：U(x)/√x ${approx(g.ratio, 3)}，余量 x<sup>1/2+ε</sup> − U(x) ${approx(g.margin, 2)}。`, `${xText(g)}: U(x)/√x ${approx(g.ratio, 3)}, margin x<sup>1/2+ε</sup> − U(x) ${approx(g.margin, 2)}.`);
      if (tiny) return `U(${st.x}) ${approx(st.U, 4)} · L(1, χ<sub>−${tw.d}</sub>) ${approx(tw.L1, 4)}`;
      if (lens) return L(`圆弧体的单侧余量（MODEL 读法）：每个素数幂只往上加一段斜坡 Λ(n)(x/n − 1)₊，从不往下减，所以只需要一侧的界 U(x) ≤ x<sup>1/2+ε</sup>；x = ${st.x} 时余量 ${approx(st.margin, 3)}。`, `The one-sided margin of the arc body (MODEL reading): every prime power only adds a ramp Λ(n)(x/n − 1)₊ and never subtracts, so one side of the bound, U(x) ≤ x<sup>1/2+ε</sup>, is all that is needed; at x = ${st.x} the margin is ${approx(st.margin, 3)}.`);
      return L(`x = ${st.x}：U(x) ${approx(st.U, 4)}，其中斜坡和 Σ Λ(n)(x/n − 1)₊ 的每一项都非负，余量 x<sup>1/2+ε</sup> − U(x) ${approx(st.margin, 3)} ≥ 0（ε = 1/10）。d = ${tw.d} ≡ 7 (mod 8) 的扭权 Λ(ν)(1 − (ν/d)) ≥ 0，L(1, χ<sub>−${tw.d}</sub>) = ${tw.h > 1 ? tw.h : ''}π/√${tw.d} ${approx(tw.L1, 4)} ≠ 0；k = ${g.k} 阶梅林权有 ${pct(g.share)} 落在窗口 [100, 1000]。`, `x = ${st.x}: U(x) ${approx(st.U, 4)}, every term of its ramp sum Σ Λ(n)(x/n − 1)₊ nonnegative, with margin x<sup>1/2+ε</sup> − U(x) ${approx(st.margin, 3)} ≥ 0 (ε = 1/10). The twisted weights Λ(ν)(1 − (ν/d)) of d = ${tw.d} ≡ 7 (mod 8) are ≥ 0, and L(1, χ<sub>−${tw.d}</sub>) = ${tw.h > 1 ? tw.h : ''}π/√${tw.d} ${approx(tw.L1, 4)} ≠ 0; the Mellin weight of order k = ${g.k} puts ${pct(g.share)} of its mass in the window [100, 1000].`);
    }
    if (s === 'heights') {
      const g = m.heights,
        st = g.st;
      if (!st) return L(`${hxText(g)}：⌊x/p⌋ = ${g.floor}，x/p ${approx(g.line, 2)}。`, `${hxText(g)}: ⌊x/p⌋ = ${g.floor}, x/p ${approx(g.line, 2)}.`);
      if (tiny) return `${chiText(g)} · ⌊x/p⌋ = ${st.floor[0]} · ${g.inert ? `w(x/p² − 1)₊ = ${fstr(st.ramp)}` : L('分裂', 'split')}`;
      const pf = L(`乘积公式：q = ${fstr(g.rat.q)} 时 log|q| + Σ log|q|<sub>p</sub> = 0`, `product formula: log|q| + Σ log|q|<sub>p</sub> = 0 for q = ${fstr(g.rat.q)}`);
      if (lens) return L(`光滑整除（MODEL 读法）：数倍数的 ⌊x/p⌋ 每过一个 p 就跳一次，跳损 ${fstr(st.loss)}；二阶高的形式群把整除读成直线 wx/p²，截在 w 处正好是第一步的斜坡 w(x/p² − 1)₊ = ${g.inert ? fstr(st.ramp) : '—'}。${pf}。`, `Smooth divisibility (MODEL reading): counting multiples, ⌊x/p⌋ jumps at every p, here with loss ${fstr(st.loss)}; the height-two formal group reads divisibility as the line wx/p², and cut at w it is exactly the ramp of step 1, w(x/p² − 1)₊ = ${g.inert ? fstr(st.ramp) : '—'}. The ${pf}.`);
      return L(`p = ${g.p}，${chiText(g)}${g.inert ? '（惰性）' : '（分裂）'}，x = ${fstr(st.x)}：阶梯 ⌊x/p⌋ = ${st.floor[0]}，直线 x/p = ${fstr(st.line)}，跳损 ${fstr(st.loss)}；${g.inert ? `二阶高（e = 2，q = p²）的直线 wx/p² 截在 w = ${wText(g)} 处，(a/p² − w)₊ = w(x/p² − 1)₊ = ${fstr(st.ramp)}` : 'p 分裂，惰性素数的形式参数不适用，前排变暗'}。${pf}。`, `p = ${g.p}, ${chiText(g)} (${g.inert ? 'inert' : 'split'}), x = ${fstr(st.x)}: the staircase ⌊x/p⌋ = ${st.floor[0]}, the line x/p = ${fstr(st.line)}, the jump loss ${fstr(st.loss)}; ${g.inert ? `the height-two (e = 2, q = p²) line wx/p² cut at w = ${wText(g)} gives (a/p² − w)₊ = w(x/p² − 1)₊ = ${fstr(st.ramp)}` : 'p splits, the formal parameter of an inert prime does not apply, and the front lane is dimmed'}. The ${pf}.`);
    }
    if (s === 'tower') {
      const g = m.tower,
        e = g.exact;
      if (!e) return L(`${mText(g)}：X/m ${approx(g.end, 2)}，X/m + m ${approx(g.total, 2)}，2√X = ${2 * g.root}。`, `${mText(g)}: X/m ${approx(g.end, 2)}, X/m + m ${approx(g.total, 2)}, 2√X = ${2 * g.root}.`);
      const eq = isZero(e.excess);
      if (tiny) return `X = ${g.X} · ${fstr(e.end)} + ${e.m} = ${fstr(e.total)}${eq ? ` = 2√${g.X}` : ` > ${2 * g.root}`}`;
      if (lens) return L(`放大与只付一次（MODEL 玩具）：m 层 θ 提升叠出 m 份增益，各层的归一化沿闭链相消，只在底座付一次 X，再平摊成 X/m；${eq ? `m = √X = ${e.m} 时底座与塔身等高` : `此刻 ${fstr(e.end)} + ${e.m} = ${fstr(e.total)}，比 2√X 多 ${fstr(e.excess)}`}。`, `Amplify and pay once (MODEL toy): m θ-lift layers stack m gains, the normalizations of the levels cancel along a closed chain, and X is paid once at the base and spread as X/m; ${eq ? `at m = √X = ${e.m} the base and the tower are equally tall` : `now ${fstr(e.end)} + ${e.m} = ${fstr(e.total)}, ${fstr(e.excess)} above 2√X`}.`);
      return L(`X = ${g.X}，m = ${e.m}：品红底座 X/m = ${fstr(e.end)}，紫色塔身 m = ${e.m} 层，每层一圈青色增益；总高 ${fstr(e.total)}${eq ? ` = 2√${g.X}，墨色总高圈落在青色地板圈上` : ` > 2√X = ${2 * g.root}`}。`, `X = ${g.X}, m = ${e.m}: the magenta base X/m = ${fstr(e.end)}, the violet tower of m = ${e.m} layers, a cyan gain ring on each; total ${fstr(e.total)}${eq ? ` = 2√${g.X}, and the ink ring of the total lies on the cyan floor ring` : ` > 2√X = ${2 * g.root}`}.`);
    }
    const g = m.reversal,
      st = g.st;
    if (!st) return L(`${deltaText(g)}：螺线正在变形。`, `${deltaText(g)}: the helix is changing.`);
    if (st.d === 0) {
      if (tiny) return 'δ = 0 · κ<sub>T</sub> = 0 · T<sub>N</sub> ⪰ 0';
      if (lens) return L('正性是输出（MODEL 读法）：经典路线想先证 W ≥ 0 或 λ<sub>n</sub> ≥ 0 再推出 Re ρ = 1/2，被对称减法挡住；2026 年先证 Re ρ = 1/2，这些正性都成了推论。', 'Positivity is an output (MODEL reading): the classical route tries to prove W ≥ 0 or λ<sub>n</sub> ≥ 0 first and derive Re ρ = 1/2, and is blocked by the symmetric subtraction; 2026 proves Re ρ = 1/2 first, and these positivities become corollaries.');
      return L('δ = 0：零点在临界线上，凯莱像 |u| = 1，螺线贴着青色圆柱，从不越过正性墙 Re uⁿ = 1；κ<sub>T</sub> = 0，T<sub>N</sub> ⪰ 0（λ<sub>min</sub> = 0），李项 4 − 4 cos(nθ) ≥ 0。', 'δ = 0: the zeros are on the critical line, the Cayley images have |u| = 1, and the helix stays on the cyan cylinder, never past the positivity wall Re uⁿ = 1; κ<sub>T</sub> = 0, T<sub>N</sub> ⪰ 0 (λ<sub>min</sub> = 0), and the Li terms 4 − 4 cos(nθ) are ≥ 0.');
    }
    if (tiny) return `${deltaText(g)} · λ<sub>min</sub> ${approx(st.lamMin, 4)} · Li ${approx(st.li.min, 2)}`;
    return L(`δ = ${fstr(st.delta)}（反事实，不是 ζ 的零点）：|u| ${approx(st.pair.r, 5)}，品红螺线外卷越过正性墙，李项在 n = ${st.li.first} 首次变负，n ≤ 2000 内最低 ${approx(st.li.min, 2)}；托普利茨 λ<sub>min</sub> ${approx(st.lamMin, 4)} &lt; 0；按惯性定理的等价式，Krein 负指数会 &gt; 0。`, `δ = ${fstr(st.delta)} (counterfactual, not zeros of ζ): |u| ${approx(st.pair.r, 5)}, the magenta helix flares past the positivity wall, the Li term first turns negative at n = ${st.li.first} and reaches ${approx(st.li.min, 2)} for n ≤ 2000; the Toeplitz λ<sub>min</sub> ${approx(st.lamMin, 4)} &lt; 0, and by the equivalence of the inertia theorem the Krein negative index would be &gt; 0.`);
  }
  function legendItems() {
    const lens = state.lens;
    switch (state.scene) {
      case 'gens':
        return [
          ['vi', L('C × C · 兰金环 · 四步链', 'C × C · Rankin rings · four-step chain')],
          ['cy', lens ? L('正性输入 · 阿基米德侧', 'positivity input · archimedean side') : L('Δ、Γ<sub>F</sub> · 纯度 · 阿基米德侧', 'Δ, Γ<sub>F</sub> · purity · archimedean side')],
          ['mg', L('超出纯度 · 素数侧', 'excess · prime side')],
          ['am', L('当前一代', 'current generation')]
        ];
      case 'ramp':
        return [
          ['cy', L('U(x)/√x · 余量 · L(1, χ)', 'U(x)/√x · margin · L(1, χ)')],
          ['vi', L('扭权 · 梅林权', 'twisted weights · Mellin weight')],
          ['ik', L('费耶尔带 · 窗口', 'Fejér band · window')],
          ['am', L('当前 x', 'current x')]
        ];
      case 'heights':
        return [
          ['cy', L('|q|<sub>∞</sub> · 斜坡', '|q|<sub>∞</sub> · ramp')],
          ['mg', L('|q|<sub>p</sub> · 阶梯 ⌊x/p⌋', '|q|<sub>p</sub> · staircase ⌊x/p⌋')],
          ['vi', L('直线 x/p、wx/p²', 'lines x/p, wx/p²')],
          ['am', L('当前 x', 'current x')]
        ];
      case 'tower':
        return [
          ['mg', L('底座 X/m', 'base X/m')],
          ['vi', L('m 层 θ 提升', 'm θ-lift layers')],
          ['cy', L('增益 · 地板 2√X', 'gains · floor 2√X')],
          ['am', L('当前 m', 'current m')]
        ];
      default:
        return [
          ['cy', L('|u| = 1 · 正性墙', '|u| = 1 · positivity wall')],
          ['mg', L('外卷 · 李项 &lt; 0', 'flare · Li term &lt; 0')],
          ['vi', L('内卷 1/<span class="ov">u</span>', 'inward 1/<span class="ov">u</span>')],
          ['am', L('当前 δ', 'current δ')]
        ];
    }
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m, live = m) {
    const s = state.scene,
      two = (zh, en) => [zh, en];
    if (s === 'gens') {
      const g = m.gens,
        wl = g.weil,
        // the amber point is where the live frame is, not where a moving card parks
        now = live.gens,
        amber =
          now.st == null
            ? [`琥珀点正从${GEN_NAME[now.k][0]}走向${GEN_NAME[now.k + 1][0]}。`, `The amber point is on its way from ${GEN_NAME[now.k][1]} to ${GEN_NAME[now.k + 1][1]}.`]
            : [`琥珀点标着当前的${GEN_NAME[now.st][0]}。`, `The amber point marks the current ${GEN_NAME[now.st][1]}.`];
      return {
        long: two(
          `左起三座台：紫色环面 C × C 上两条青色曲线 Δ、Γ<sub>F</sub>（韦伊）；青色纯度圆柱外收拢的紫环与品红漏斗（德利涅）；Spec ℤ 上并排的青色柱与品红柱几乎等高，青色柱顶的薄片是余量 W ${approx(wl.W, 3)}，四块紫色踏石绕开它们（a = ${wl.a}）。${amber[0]}`,
          `Three plinths from the left: two cyan curves Δ and Γ<sub>F</sub> on the violet torus C × C (Weil); violet rings closing in on the cyan purity cylinder, inside a magenta funnel (Deligne); on Spec ℤ a cyan column and a magenta column side by side, nearly equal, with the thin cyan cap W ${approx(wl.W, 3)} on the cyan one and four violet stepping stones going round them (a = ${wl.a}). ${amber[1]}`
        ),
        fig: two(`Spec ℤ 上青色柱与品红柱几乎等长，余量 W ${approx(wl.W, 3)}；紫色踏石绕开这道减法。`, `On Spec ℤ the cyan and magenta columns are nearly equal, W ${approx(wl.W, 3)}; the violet stones go round the subtraction.`)
      };
    }
    if (s === 'ramp') {
      const g = m.ramp,
        st = g.st,
        x = st ? st.x : '…';
      return {
        long: two(
          `墙上：青色管是 U(x)/√x，青色薄面是它到天花板 x<sup>ε</sup> 的单侧余量，墨色虚线是费耶尔带，墨色括号是窗口 [100, 1000]；当前 x = ${x}。地上：紫色柱是 d = ${g.tw.d} 的扭权，全在零平面以上；梅林权的脊在窗口里变青；左前的青色柱是 L(1, χ<sub>−${g.tw.d}</sub>)。`,
          `On the wall: the cyan tube is U(x)/√x, the thin cyan sheet its one-sided margin under the ceiling x<sup>ε</sup>, the ink dashes the Fejér band and the ink bracket the window [100, 1000]; now x = ${x}. On the floor: the violet bars are the twisted weights of d = ${g.tw.d}, all above the zero plane; the Mellin ridge turns cyan in the window; the cyan column at the front left is L(1, χ<sub>−${g.tw.d}</sub>).`
        ),
        fig: two(`x = ${x}：U(x)/√x 守在天花板下，扭权全在零平面以上。`, `x = ${x}: U(x)/√x stays under the ceiling, the twisted weights all above the zero plane.`)
      };
    }
    if (s === 'heights') {
      const g = m.heights,
        st = g.st,
        r = st && g.inert ? fstr(st.ramp) : '—';
      return {
        long: two(
          `左：青色柱 log|q|<sub>∞</sub> 与品红柱 log|q|<sub>p</sub>（q = ${fstr(g.rat.q)}）高低相抵，和为 0。右后：品红阶梯 ⌊x/p⌋ 与紫色直线 x/p 之间的锯齿是跳损。右前：紫色直线 wx/p² 截在墨色虚线 w 处，截下的浅青楔与地上的青色斜坡一样大，此刻 w(x/p² − 1)₊ = ${r}（p = ${g.p}）。`,
          `Left: the cyan column log|q|<sub>∞</sub> and the magenta columns log|q|<sub>p</sub> (q = ${fstr(g.rat.q)}) cancel, sum 0. Right, back: the teeth between the magenta staircase ⌊x/p⌋ and the violet line x/p are the jump loss. Right, front: the violet line wx/p² is cut at the ink dashes w, and the pale cyan wedge cut off is as large as the cyan ramp on the floor, now w(x/p² − 1)₊ = ${r} (p = ${g.p}).`
        ),
        fig: two(`阶梯跳，截断的直线给出斜坡 w(x/p² − 1)₊ = ${r}。`, `The staircase jumps; the cut line gives the ramp w(x/p² − 1)₊ = ${r}.`)
      };
    }
    if (s === 'tower') {
      const g = m.tower,
        e = g.exact,
        text = e ? `${fstr(e.end)} + ${e.m} = ${fstr(e.total)}` : '…';
      return {
        long: two(
          `X = ${g.X}：品红底座是只付一次、平摊后的 X/m，紫色塔身有 m 层，每层一圈青色增益；墨色虚圈标总高 X/m + m，青色圈是地板 2√X。${text}${e && isZero(e.excess) ? '，两圈重合' : ''}。`,
          `X = ${g.X}: the magenta base is X/m, paid once and spread, the violet tower has m layers with a cyan gain ring each; the ink dashed ring marks the total X/m + m and the cyan ring the floor 2√X. ${text}${e && isZero(e.excess) ? ', and the two rings coincide' : ''}.`
        ),
        fig: two(`X = ${g.X}：${text}${e && isZero(e.excess) ? ' = 2√X' : ''}。`, `X = ${g.X}: ${text}${e && isZero(e.excess) ? ' = 2√X' : ''}.`)
      };
    }
    const g = m.reversal,
      st = g.st,
      dt = st ? fstr(st.delta) : '…';
    return {
      long: two(
        `青色螺线是线上的零点：凯莱像 |u| = 1，绕着青色圆柱上升，碰不到浅青的正性墙 Re uⁿ = 1。δ = ${dt}：${st && st.d > 0 ? '品红螺线向外卷、紫色向内卷，加粗的品红段是李项为负的 n。' : '没有外卷，李项全非负。'}`,
        `The cyan helix is the zeros on the line: Cayley images with |u| = 1 climbing the cyan cylinder, never reaching the pale cyan positivity wall Re uⁿ = 1. δ = ${dt}: ${st && st.d > 0 ? 'the magenta helix flares out, the violet one winds in, and the thick magenta stretches are the n with a negative Li term.' : 'no flare, and every Li term is nonnegative.'}`
      ),
      fig: two(`δ = ${dt}：${st && st.d > 0 ? '品红螺线越过正性墙，李项变负。' : '螺线贴着青色圆柱，李项非负。'}`, `δ = ${dt}: ${st && st.d > 0 ? 'the magenta helix crosses the positivity wall and the Li terms turn negative.' : 'the helix stays on the cyan cylinder and the Li terms are nonnegative.'}`)
    };
  }

  /* ---------- labels ---------- */
  function tags(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens === 1;
    const N = (key, p, html, cls) => sc.tag(key, p, html, 'raw backed ' + cls, { occlude: false });
    if (s === 'gens') {
      const g = m.gens,
        wl = g.weil,
        cur = g.st == null ? g.cur : g.st,
        top = Math.max(wl.arch, wl.prime);
      N('g1', off(W(GX[0], GY, 2 * TOR_r + 0.02), 0, 22), 'C × C', 'c-vi');
      if (!tiny || cur === 0) N('g1b', off(W(GX[0], GY + 0.3, 0.02), 0, -14), lens ? 'Δ · Γ<sub>F</sub>' : 'Tr(φφ′) ≥ 0', 'c-cy');
      N('g2', off(W(GX[1], GY, ringZ(8) + 0.08), 0, 18), lens ? '|a|² ≥ 0' : '5<sup>1/(2k)</sup> → 1', 'c-vi');
      if (!tiny || cur === 1) N('g2b', off(W(GX[1] + CYL_R * DELIGNE[0].radius, GY, ringZ(1)), 26, -6), '|−3 ± 4i| = 5', 'c-cy');
      N('g3', off(W(GX[2] - COL_DX, GY, (COL_H * wl.arch) / top + 0.06), -10, 16), `W ${approx(wl.W, 3)}`, 'c-cy');
      if (!tiny || cur === 2) N('g3b', off(W(GX[2] + COL_DX + COL_R, GY, (COL_H * wl.prime) / top * 0.55), 30, 0), lens ? '−Σ Λ(n)' : `${fix(wl.prime, 2)}`, 'c-mg');
      if (!tiny || cur === 2) N('g3c', off(W(GX[2] - COL_DX - COL_R, GY, (COL_H * wl.arch) / top * 0.55), -34, 0), `${fix(wl.arch, 2)}`, 'c-cy');
      if (!tiny) N('g3d', off(add(W(GX[2], GY, 0), [0, 0, OUT_Z]), 34, 12), 'Re ρ = 1/2', 'c-cy');
      for (let k = 0; k < 3; k++) if (!tiny || k === cur) N('tl' + k, off(W(GX[k], TL_Y, 0.012), 0, -16), ['1940–48', '1974', '2026'][k], k === cur ? 'c-am' : 'c-ik');
    }
    if (s === 'ramp') {
      const g = m.ramp,
        tw = g.tw;
      N('ceil', off(onWall(1000, 1000 ** KAPPA_F), -30, 14), lens ? 'x<sup>1/2+ε</sup>' : 'U ≤ x<sup>1/2+ε</sup>', 'c-cy');
      N('win', off(onWall(Math.sqrt(WIN_Y * 1000), 2.25), 0, 12), '[Y, Y<sup>3/2</sup>]', 'c-ik');
      if (!tiny) N('fej', off(onWall(4, fejerCentre(4) / 2 - ZERO_MASS), 34, -12), L('费耶尔带', 'Fejér band'), 'c-ik');
      N('tw', off(W(lx(8), -0.28, 0.5), 0, 8), `Λ(ν)(1 − (ν/${tw.d})) ≥ 0`, 'c-vi');
      if (!tiny) N('ridge', off(W(lx(Math.exp(V0)), RIDGE_Y + RIDGE_W / 2, RIDGE_H), 24, 10), `k = ${g.k} · ${pct(g.share, 0)}`, 'c-vi');
      N('lone', off(W(-1.08, 0.62, 0.2 * tw.L1), 0, 16), `L(1, χ<sub>−${tw.d}</sub>) ${approx(tw.L1, 3)}`, 'c-cy');
      N('now', off(onWall(g.x, g.ratio), 18, 18), g.st ? `U(${g.st.x}) ${approx(g.st.U, 4)}` : xText(g), 'c-am');
    }
    if (s === 'heights') {
      const g = m.heights,
        p = g.p,
        P2 = p * p,
        wz = RAMP_H * g.wF;
      N('ar', off(W(AR_C[0] - 0.16, AR_C[1] + 0.16, AR_S * g.rat.realLog), -6, g.rat.realLog >= 0 ? 16 : -16), `log|${fstr(g.rat.q)}| ${approx(g.rat.realLog, 2)}`, 'c-cy');
      if (!tiny) N('arsum', off(W(AR_C[0] + 0.05, AR_C[1] + 0.44, 0), 0, -14), 'Σ<sub>v</sub> log|q|<sub>v</sub> = 0', 'c-cy');
      if (!tiny) g.rat.parts.forEach((e, i) => N('arp' + i, off(W(AR_C[0] + 0.02 + 0.16 * i, AR_C[1] - 0.14, AR_S * e.log), 0, e.log >= 0 ? 14 : -14), `p = ${e.p}`, 'c-mg'));
      N('stair', off(W(hx(2 * P2, p), BACK_Y - LANE_D / 2, 0.56), 6, 14), '⌊x/p⌋', 'c-mg');
      if (!tiny) N('line', off(W(hx(1.3 * P2, p), BACK_Y, 0.56 * 0.65), -40, 14), 'x/p', 'c-vi');
      N('cut', off(W(hx(0.25 * P2, p), FRONT_Y, wz), 0, 12), `w = ${wText(g)}`, 'c-ik');
      if (g.inert) N('ramp', off(W(hx(2 * P2, p), FRONT_Y, wz * 0.5), 44, -10), 'w(x/p² − 1)₊', 'c-cy');
      else N('split', off(W(hx(1.5 * P2, p), FRONT_Y, wz), 0, 18), L(`χ<sub>K</sub>(7, ${p}) = +1：分裂`, `χ<sub>K</sub>(7, ${p}) = +1: split`), 'c-ik');
      if (!tiny) N('chi', off(W(hx(0, p), FRONT_Y + 0.1, 0), 0, -14), chiText(g), 'c-vi');
      const x = g.x,
        hz = g.inert ? RAMP_H * g.ramp : 0;
      N('now', off(W(hx(x, p), FRONT_Y, hz), -10, 22), g.st ? `x = ${fstr(g.st.x)}` : hxText(g), 'c-am');
    }
    if (s === 'tower') {
      const g = m.tower,
        e = g.exact,
        sc0 = towerScale(g.X),
        c = W(TW_C[0], TW_C[1], 0);
      N('base', off(add(c, scale(RIGHT0, BASE_R)), 30, Math.max(12, (sc0 * g.end * sc.unit) / 2)), e ? `X/m = ${fstr(e.end)}` : `X/m ${approx(g.end, 2)}`, 'c-mg');
      N('floor', off(add(add(c, scale(RIGHT0, -(BASE_R + 0.2))), [0, 0, sc0 * 2 * g.root]), -36, 0), `2√X = ${2 * g.root}`, 'c-cy');
      if (!tiny) N('layers', off(add(add(c, scale(RIGHT0, LAYER_R)), [0, 0, sc0 * (g.end + g.mid / 2)]), 46, 0), lens ? 'm · G' : L(`${Math.round(g.m)} 层`, `${Math.round(g.m)} layers`), 'c-vi');
      N('now', off(add(add(c, scale(RIGHT0, BASE_R + 0.12)), [0, 0, sc0 * (g.end + g.mid)]), 34, 10), e ? `m = ${e.m}${e.m === g.root ? ' = √X' : ''}` : mText(g), 'c-am');
    }
    if (s === 'reversal') {
      const g = m.reversal,
        pr = g.pair,
        c0 = W(RV_C[0], RV_C[1], 0);
      N('unit', off(add(c0, scale(ER, -HEL_R)), -30, -12), lens ? 'Re ρ = 1/2' : '|u| = 1', 'c-cy');
      N('wall', off(add(add(c0, scale(ER, HEL_R)), add(scale(EI, 0.62), [0, 0, HEL_Z0 + HEL_H + 0.06])), 0, 10), 'Re uⁿ = 1', 'c-cy');
      if (g.delta > 0.0005) {
        if (!tiny) N('neg', off(at5(LI_N, HEL_R * Math.exp(pr.a * LI_N), pr.theta * LI_N), 30, 22), L('李项 &lt; 0', 'Li term &lt; 0'), 'c-mg');
        if (!tiny) N('in', off(at5(LI_N, HEL_R * Math.exp(-pr.a * LI_N), pr.theta * LI_N), -10, -18), '1/<span class="ov">u</span>', 'c-vi');
      }
      N('krein', off(add(c0, [0, 0, HEL_Z0 + HEL_H + 0.1]), 0, 16), g.delta > 0.0005 ? L('κ &gt; 0 · λ<sub>min</sub> &lt; 0', 'κ &gt; 0 · λ<sub>min</sub> &lt; 0') : 'κ<sub>T</sub> = 0 · T<sub>N</sub> ⪰ 0', g.delta > 0.0005 ? 'c-mg' : 'c-cy');
      N('now', off(handleWorld(state.at.reversal), 28, -14), deltaText(g), 'c-am');
    }
  }
  const at5 = (n, r, th) => add(W(RV_C[0], RV_C[1], HEL_Z0 + (HEL_H * n) / LI_N), add(scale(ER, r * cs(th)), scale(EI, r * sn(th))));
  /** A relation and its digits stay on one line. */
  const kept = (html) => html.replace(/(?:&lt;|&gt;|[=≈≥≤]) −?\d[\d./]*/g, '<span class="nb">$&</span>').replace(/‖/g, '<span class="nm">$&</span>');
  const ACTS = {
    gens: ['下一代 ▸', 'Next generation ▸'],
    ramp: ['x 的下一站 ▸', 'Next x ▸'],
    heights: ['下一站 ▸', 'Next station ▸'],
    tower: ['平衡 m = √X', 'Balance m = √X'],
    reversal: ['下一个 δ ▸', 'Next δ ▸']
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
      const cv = opts.canvas.getBoundingClientRect(),
        r = HALO_R * 1.28 * sc.lw;
      occupied.push({ left: cv.left + q[0] - r, right: cv.left + q[0] + r, top: cv.top + q[1] - r, bottom: cv.top + q[1] + r });
    }
    const list = [...stage.querySelectorAll('.tags .tag:not([hidden])')];
    for (const tag of list) tag.style.translate = '';
    const boxesNow = list.map((tag) => tag.getBoundingClientRect());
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
    for (const [i, box] of boxesNow.entries()) {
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
  const rim = (c, r, n = 16, z = 0) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), z]));
  const plateCorners = () => [W(-PW, -PD), W(PW, -PD), W(PW, PD), W(-PW, PD)];
  const SIDE = {
    gens: () => grow(around([...plateCorners(), W(GX[0], GY, 2 * TOR_r + 0.03), W(GX[1], GY, ringZ(8) + 0.1), W(GX[2], GY, OUT_Z + 0.04)]), 0.05),
    ramp: () => grow(around([...plateCorners(), W(RW_X0, RW_Y, 1.14), W(RW_X1, RW_Y, 1.14)]), 0.05),
    heights: () => grow(around([...plateCorners(), W(HX1, BACK_Y, 0.6), W(AR_C[0], AR_C[1], 0.8), W(AR_C[0], AR_C[1], -0.5)]), 0.05),
    // the tower alone: the plate runs on beyond the frame
    tower: () => grow(around([...rim(W(TW_C[0], TW_C[1], 0), BASE_R + 0.24, 16, 0), ...rim(W(TW_C[0], TW_C[1], 0), BASE_R + 0.24, 16, TOWER_H + 0.04)]), 0.1),
    reversal: () => grow(around([...plateCorners(), ...rim(W(RV_C[0], RV_C[1], 0), 1.2, 16, HEL_Z0 + HEL_H + 0.1)]), 0.05)
  };
  /* the room of the title: while a card, a lens and a size last, a line that gets shorter gives none of it back, so that
     the picture keeps its place under a drag */
  const title = { key: '', top: 0 };
  let dragging = null;
  function fit(w) {
    const Wd = stage.clientWidth,
      H = stage.clientHeight;
    if (!Wd || !H || dragging != null) return;
    const box = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend');
    const key = [state.scene, state.lens, document.documentElement.dataset.lang, Wd, H, TRV.still].join();
    if (key !== title.key || TRV.still) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, box.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    const list = SCENES.filter((k) => w[k] > 0).map((k) => [w[k], SIDE[k]()]),
      total = list.reduce((s, [k]) => s + k, 0) || 1,
      [x0, x1, y0, y1] = range(4).map((i) => list.reduce((s, [k, b]) => s + (k / total) * b[i], 0));
    const u = Math.max(8, Math.min((Wd - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(Wd, H);
    opts.cx = (Wd / 2 - (u * (x0 + x1)) / 2) / Wd;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- the stage ---------- */
  /** The world point of the amber mark for a rail value v of the present scene. */
  function handleWorld(v) {
    const m = compute({ ...state, at: { ...state.at, [state.scene]: v } });
    switch (state.scene) {
      case 'gens':
        return genAt(v);
      case 'ramp':
        return onWall(m.ramp.x, m.ramp.ratio, dot(FRONT0, sc.facing()) >= 0 ? 0.02 : -0.02);
      case 'heights': {
        const g = m.heights;
        return W(hx(g.x, g.p), FRONT_Y, g.inert ? RAMP_H * g.ramp : 0);
      }
      case 'tower': {
        const g = m.tower;
        return add(W(TW_C[0], TW_C[1], 0), add(scale(RIGHT0, BASE_R + 0.12), [0, 0, towerScale(g.X) * (g.end + g.mid)]));
      }
      default: {
        const pr = m.reversal.pair;
        return at5(LI_N, HEL_R * Math.exp(pr.a * LI_N), pr.theta * LI_N);
      }
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawPlate();
    drawGens(m, w.gens);
    drawRamp(m, w.ramp);
    drawHeights(m, w.heights);
    drawTower(m, w.tower);
    drawReversal(m, w.reversal);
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
      const wd = 19 + ctx.measureText(label).width;
      if (row.length && x + wd > width) {
        rows.push(row);
        row = [];
        x = 0;
      }
      row.push([color, label, kind, x]);
      x += wd + 16;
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
    const Wd = cv.clientWidth;
    if (Wd < 440) return { one: [46, 14, 10, 22] };
    const cut = Math.round(Wd * 0.56);
    return { left: [46, Wd - cut + 12, 10, 22], right: [cut + 46, 14, 10, 22] };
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
    if (s === 'gens') {
      const g0 = m.gens,
        k = g0.st == null ? g0.cur : g0.st;
      $('plotMeta').innerHTML = L(...GEN_NAME[k]);
      if (k === 0) {
        $('plotTitle').textContent = L('第一代：费马三次曲线的点数误差 N − (p + 1) 守在 ±2√p 之内', 'Gen 1: the point-count errors N − (p + 1) of the Fermat cubic stay within ±2√p');
        strip(cv, main, [[P.violet, 'N − (p + 1)', 'dot'], [P.cyan, '±2√p', 'dash']], [0, 200], -30, 30, { xTicks: [0, 50, 100, 150, 200].map((x) => [x, String(x)]), yTicks: [[-25, '−25'], [0, '0'], [25, '25']] }, (g) => {
          g.hline(0, P.dim, { dash: [2, 3] });
          const ps = sample(80, (t) => 1 + t * 199);
          g.line(ps.map((p) => [p, 2 * Math.sqrt(p)]), P.cyan, { width: 1.6, dash: [5, 4] });
          g.line(ps.map((p) => [p, -2 * Math.sqrt(p)]), P.cyan, { width: 1.6, dash: [5, 4] });
          for (const r of FERMAT) g.dot(r.p, r.err, P.violet, r === FERMAT_WORST ? 4 : 3);
          nowDot(g, FERMAT_WORST.p, FERMAT_WORST.err);
        });
        if (side)
          strip(cv, side, [[P.violet, L('|N − (p + 1)| / 2√p', '|N − (p + 1)| / 2√p'), 'box']], [0, 200], 0, 1.05, { xTicks: [0, 100, 200].map((x) => [x, String(x)]), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
            g.hline(1, P.cyan, { dash: [4, 3] });
            for (const r of FERMAT) g.rect(r.p - 2, 0, r.p + 2, r.share, P.violet, { alpha: 0.6 });
          }, { clear: false });
      } else if (k === 1) {
        $('plotTitle').innerHTML = L('第二代：德利涅的界 5<sup>1/(2k)</sup> 收向 1；LPS 迹 a<sub>n</sub>/5ⁿ 守在 ±√5/2 之内', 'Gen 2: Deligne\'s bounds 5<sup>1/(2k)</sup> close in on 1; the LPS traces a<sub>n</sub>/5ⁿ stay within ±√5/2');
        strip(cv, main, [[P.violet, '5^(1/2k)', 'dot'], [P.cyan, L('纯度 1', 'purity 1'), 'dash']], [0.5, 8.5], 0.9, 2.3, { xTicks: DELIGNE.map((d) => [d.k, 'k = ' + d.k]).filter((_, i) => i % 2 === 0 || !pp.one), yTicks: [[1, '1'], [1.5, '1.5'], [2, '2']] }, (g) => {
          g.hline(1, P.cyan, { dash: [5, 4], width: 1.6 });
          g.line(sample(60, (t) => [1 + 7 * t, 5 ** (1 / (2 * (1 + 7 * t)))]), P.violet, { width: 1.8 });
          for (const d of DELIGNE) g.dot(d.k, d.radius, P.violet, 3.4);
        });
        if (side)
          strip(cv, side, [[P.violet, 'a_n/5^n', 'dot'], [P.cyan, '±√5/2', 'dash']], [-0.5, 24.5], -1.3, 1.3, { xTicks: [0, 6, 12, 18, 24].map((n) => [n, String(n)]), yTicks: [[-1, '−1'], [0, '0'], [1, '1']] }, (g) => {
            g.hline(LPS.bound, P.cyan, { dash: [4, 3] });
            g.hline(-LPS.bound, P.cyan, { dash: [4, 3] });
            g.hline(0, P.dim, { dash: [2, 3] });
            LPS.table.forEach((q, n) => g.dot(n, fval(q), P.violet, n >= 1 && n <= 6 ? 3.6 : 2.6));
          }, { clear: false });
      } else {
        const wl = g0.weil;
        $('plotTitle').textContent = L(`第三代：魏尔泛函的两侧随 a 一起长大，余量 W = Σ h(γ) 一直很小（a = ${wl.a}）`, `Gen 3: both sides of the Weil functional grow with a, while the remainder W = Σ h(γ) stays small (a = ${wl.a})`);
        strip(cv, main, [[P.cyan, L('阿基米德一侧', 'archimedean side')], [P.magenta, L('素数一侧', 'prime side'), 'dash'], [P.ink, L('当前 a', 'current a'), 'ring']], [0, 7], 0, 160, { xTicks: [1, 2, 3, 4, 5, 6, 7].map((a) => [a, String(a)]), yTicks: [[0, '0'], [50, '50'], [100, '100'], [150, '150']] }, (g) => {
          g.line(WEIL_CURVE.map((r) => [r.a, r.arch]), P.cyan, { width: 2.2 });
          g.line(WEIL_CURVE.map((r) => [r.a, r.prime]), P.magenta, { width: 1.8, dash: [5, 4] });
          nowDot(g, wl.a, wl.arch);
        });
        if (side)
          strip(cv, side, [[P.cyan, 'W(a) = Σ h(γ)'], [P.ink, L('前六个零点', 'first six zeros'), 'dash']], [0, 7], 0, 0.14, { xTicks: [0, 2, 4, 6].map((a) => [a, String(a)]), yTicks: [[0, '0'], [0.05, '0.05'], [0.1, '0.1']] }, (g) => {
            g.line(WEIL_CURVE.map((r) => [r.a, r.W]), P.cyan, { width: 2 });
            g.line(WEIL_CURVE.map((r) => [r.a, r.six]), P.ink, { width: 1.3, dash: [4, 3] });
            nowDot(g, wl.a, wl.W);
          }, { clear: false });
      }
    } else if (s === 'ramp') {
      const g0 = m.ramp;
      $('plotTitle').innerHTML = L('U(x)/√x 落在费耶尔带里，远在天花板 x<sup>ε</sup> 之下；梅林导数的阶越高，权越集中到窗口', 'U(x)/√x lies in the Fejér band, far under the ceiling x<sup>ε</sup>; the higher the order of the Mellin derivative, the more its weight sits in the window');
      $('plotMeta').textContent = g0.st ? `U(${g0.st.x}) ${approx(g0.st.U, 4)}` : '…';
      strip(cv, main, [[P.cyan, 'U(x)/√x'], [P.cyan, 'x^ε', 'dash'], [P.ink, L('费耶尔带', 'Fejér band'), 'dash'], [P.ink, L('当前 x', 'current x'), 'ring']], [2, 1000], -0.1, 2.1, { xTicks: [2, 10, 100, 1000].map((x) => [x, String(x)]), yTicks: [[0, '0'], [1, '1'], [2, '2']] }, (g) => {
          g.rect(WIN_Y, -0.1, 1000, 2.05, P.ink, { alpha: 0.06 });
          g.hline(0, P.dim, { dash: [2, 3] });
          g.line(XS.map((x) => [x, x ** KAPPA_F]), P.cyan, { width: 1.6, dash: [5, 4] });
          for (const sgn of [-1, 1]) g.line(XS.map((x) => [x, fejerCentre(x) / Math.sqrt(x) + sgn * ZERO_MASS]), P.ink, { width: 1.1, dash: [4, 3] });
          g.line(XS.map((x) => [x, Uof(x) / Math.sqrt(x)]), P.cyan, { width: 2 });
          nowDot(g, g0.x, g0.ratio);
        }, { logX: true });
      if (side)
        strip(cv, side, [[P.violet, L('窗口里的份额', 'share in the window'), 'dot'], [P.ink, L('当前 k', 'current k'), 'ring']], [0.8, 80], 0, 1.05, { xTicks: [1, 4, 16, 64].map((k) => [k, 'k = ' + k]), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
          g.hline(1, P.cyan, { dash: [4, 3] });
          g.line(SHARE_CURVE, P.violet, { width: 1.6 });
          for (const [k, v] of SHARE_CURVE) g.dot(k, v, P.violet, 3);
          nowDot(g, g0.k, g0.share);
        }, { logX: true, clear: false });
    } else if (s === 'heights') {
      const g0 = m.heights,
        p = g0.p,
        P2 = p * p,
        xs = range(2 * P2 * 4 + 1).map((i) => i / 4);
      $('plotTitle').textContent = L(`p = ${p}：阶梯 ⌊x/p⌋ 在每个 p 跳一次；截在 w 处的直线给出没有跳变的斜坡 w(x/p² − 1)₊`, `p = ${p}: the staircase ⌊x/p⌋ jumps at every p; the line cut at w gives the ramp w(x/p² − 1)₊ with no jump`);
      $('plotMeta').textContent = g0.st ? `x = ${fstr(g0.st.x)}` : '…';
      const hr = 2 * p;
      strip(cv, main, [[P.magenta, '⌊x/p⌋'], [P.violet, 'x/p', 'dash'], [P.cyan, `${2 * p}·w(x/p² − 1)₊`], [P.ink, L('当前 x', 'current x'), 'ring']], [0, 2 * P2], 0, 2 * p + 0.5, { xTicks: [0, P2 / 2, P2, 1.5 * P2, 2 * P2].map((x) => [x, String(x)]), yTicks: [[0, '0'], [p, String(p)], [2 * p, String(2 * p)]] }, (g) => {
          const stair = [];
          for (let j = 0; j < 2 * p; j++) stair.push([j * p, j], [(j + 1) * p - 0.0001, j]);
          g.line(stair, P.magenta, { width: 1.8 });
          g.line([[0, 0], [2 * P2, 2 * p]], P.violet, { width: 1.4, dash: [5, 4] });
          if (g0.inert) g.line(xs.map((x) => [x, hr * g0.wF * Math.max(0, x / P2 - 1)]), P.cyan, { width: 2.2 });
          nowDot(g, g0.x, g0.floor);
        });
      if (side) {
        const rat = g0.rat,
          list = [{ label: '∞', v: rat.realLog, c: P.cyan }, ...rat.parts.map((e) => ({ label: 'p = ' + e.p, v: e.log, c: P.magenta }))];
        strip(cv, side, [[P.cyan, 'log|q|∞', 'box'], [P.magenta, 'log|q|p', 'box'], [P.ink, L('和 = 0', 'sum = 0'), 'dot']], [-0.6, list.length + 0.6], -4.2, 4.2, { xTicks: [...list.map((e, i) => [i, e.label]), [list.length, 'Σ']], yTicks: [[-4, '−4'], [0, '0'], [4, '4']] }, (g) => {
          g.hline(0, P.dim, { dash: [2, 3] });
          list.forEach((e, i) => g.rect(i - 0.3, 0, i + 0.3, e.v, e.c, { alpha: 0.65 }));
          g.dot(list.length, rat.logSum, P.ink, 4);
        }, { clear: false });
      }
    } else if (s === 'tower') {
      const g0 = m.tower,
        X = g0.X;
      $('plotTitle').textContent = L(`θ 提升塔（X = ${X}）：X/m + m 在 m = √X = ${g0.root} 取到最小值 2√X = ${2 * g0.root}`, `The θ-lift tower (X = ${X}): X/m + m takes its least value 2√X = ${2 * g0.root} at m = √X = ${g0.root}`);
      $('plotMeta').textContent = g0.exact ? `${fstr(g0.exact.end)} + ${g0.exact.m} = ${fstr(g0.exact.total)}` : '…';
      const ms = sample(120, (t) => 2 ** (t * M_MAX_EXP));
      strip(cv, main, [[P.magenta, 'X/m'], [P.violet, 'm'], [P.cyan, 'X/m + m'], [P.cyan, '2√X', 'dash'], [P.ink, L('当前 m', 'current m'), 'ring']], [1, 64], 0.9, 400, { xTicks: [1, 2, 4, 8, 16, 32, 64].map((v) => [v, String(v)]), yTicks: [[1, '1'], [10, '10'], [100, '100']] }, (g) => {
        g.hline(2 * g0.root, P.cyan, { dash: [4, 3], alpha: 0.85 });
        g.vline(g0.root, P.dim, { dash: [3, 3] });
        g.line(ms.map((v) => [v, X / v]), P.magenta, { width: 1.8 });
        g.line(ms.map((v) => [v, v]), P.violet, { width: 1.8 });
        g.line(ms.map((v) => [v, X / v + v]), P.cyan, { width: 2.2 });
        for (const r of TOWER.find((e) => e.X === X).rows) g.dot(r.m, fval(r.total), P.cyan, 2.8);
        nowDot(g, g0.m, g0.total);
      }, { logX: true, logY: true });
    } else {
      const g0 = m.reversal,
        pr = g0.pair,
        LI_STRIP = 2000,
        ns = range(LI_STRIP).map((i) => i + 1),
        vals = ns.map((n) => 4 - 4 * Math.cosh(n * pr.a) * cs(n * pr.theta)),
        lo = Math.min(-0.5, ...vals);
      $('plotTitle').innerHTML = L('四元组的李项 4 − 4 cosh(na) cos(nθ)：δ = 0 时全非负，δ &gt; 0 时变负；托普利茨 λ<sub>min</sub> 只在 δ = 0 不为负', 'The Li terms 4 − 4 cosh(na) cos(nθ) of the quartet: all nonnegative at δ = 0, negative for δ &gt; 0; the Toeplitz λ<sub>min</sub> is negative except at δ = 0');
      $('plotMeta').textContent = g0.st ? `δ = ${fstr(g0.st.delta)}` : '…';
      const tickLo = lo < -4 ? -Math.floor(-lo / 4) * 4 : null;
      strip(cv, main, [[P.cyan, L('李项 ≥ 0', 'Li term ≥ 0'), 'dot'], [P.magenta, L('李项 < 0', 'Li term < 0'), 'dot']], [0, LI_STRIP], lo, 9, { xTicks: [0, 500, 1000, 1500, 2000].map((n) => [n, 'n = ' + n]).filter((_, i) => !pp.one || i % 2 === 0), yTicks: [[0, '0'], [8, '8'], ...(tickLo != null ? [[tickLo, fix(tickLo, 0)]] : [])] }, (g) => {
        g.hline(0, P.dim, { dash: [2, 3] });
        ns.forEach((n, i) => {
          if (i % 2) return;
          g.dot(n, vals[i], vals[i] < 0 ? P.magenta : P.cyan, 1.5);
        });
      });
      if (side)
        strip(cv, side, [[P.cyan, 'λ_min(T)'], [P.ink, L('当前 δ', 'current δ'), 'ring']], [0, 1 / 3], -0.6, 0.08, { xTicks: [[0, '0'], [1 / 12, '1/12'], [1 / 6, '1/6'], [1 / 3, '1/3']], yTicks: [[-0.5, '−0.5'], [0, '0']] }, (g) => {
          g.hline(0, P.dim, { dash: [2, 3] });
          g.line(TOEPLITZ_CURVE, P.cyan, { width: 2 });
          for (const r of REV) g.dot(r.d, r.lamMin, P.cyan, 2.8);
          nowDot(g, g0.delta, g0.lamMin);
        }, { clear: false });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'gens':
        return L('检验函数 g = (a − |x|)₊ 是 1<sub>[0, a]</sub> 与它的反射的卷积，傅里叶变换 h(r) = 4 sin²(ar/2)/r² ≥ 0；所以零点都在线上时 W = Σ<sub>ρ</sub> h(γ<sub>ρ</sub>) ≥ 0；反过来，要求一切这样的 W ≥ 0 正是魏尔的 RH 判据。2026 年的路线先证 Re ρ = 1/2，这里的正性随之成立。', 'The test function g = (a − |x|)₊ is 1<sub>[0, a]</sub> convolved with its reflection, with Fourier transform h(r) = 4 sin²(ar/2)/r² ≥ 0; so W = Σ<sub>ρ</sub> h(γ<sub>ρ</sub>) ≥ 0 once all zeros lie on the line; conversely, asking W ≥ 0 for every such g is the Weil criterion for RH. The 2026 route proves Re ρ = 1/2 first, and this positivity follows.');
      case 'ramp':
        return L('权 λ(ν) = Λ(ν)(1 − (ν/d)) 只取 0、Λ(ν) 或 2Λ(ν)，从不为负：这是 primeError_eq_sum 的斜坡和里唯一出现的系数。', 'The weight λ(ν) = Λ(ν)(1 − (ν/d)) only takes the values 0, Λ(ν) and 2Λ(ν), never a negative one: it is the only coefficient in the ramp sum of primeError_eq_sum.');
      case 'heights':
        return L(`n! 的 p 进赋值 v<sub>p</sub>(n!) = Σ<sub>h</sub> ⌊n/p<sup>h</sup>⌋ = (n − s<sub>p</sub>(n))/(p − 1) 是各层阶梯之和（n &lt; 200 全部核对${LEGENDRE_OK ? '无误' : '有误'}）；配对引理的指数里正有 Σ v<sub>p</sub>(τ<sub>x</sub>!)。`, `The p-adic valuation v<sub>p</sub>(n!) = Σ<sub>h</sub> ⌊n/p<sup>h</sup>⌋ = (n − s<sub>p</sub>(n))/(p − 1) is the sum of the staircases of all levels (checked for every n &lt; 200: ${LEGENDRE_OK ? 'all agree' : 'disagreement'}); the exponent of the pairing lemma contains exactly Σ v<sub>p</sub>(τ<sub>x</sub>!).`);
      case 'tower':
        return L(`(X/m + m)² − 4X = (X/m − m)²：两边都按分数精确算，等号只在 X/m = m。闭链 base → 1 → … → m → base 上归一化的边差之和 = ${chainSum(8)}。`, `(X/m + m)² − 4X = (X/m − m)²: both sides in exact fractions, with equality only at X/m = m. Along the closed chain base → 1 → … → m → base the edge differences of the normalizations add up to ${chainSum(8)}.`);
      default:
        return L('零点 ρ、1 − <span class="ov">ρ</span>、<span class="ov">ρ</span>、1 − ρ 的凯莱像是 u、1/<span class="ov">u</span>、<span class="ov">u</span>、1/u；李系数里它们贡献 Σ Re(1 − uⁿ) = 4 − 4 cosh(na) cos(nθ)，a = log|u|。线上的零点权 1/(ρ(1 − ρ)) = 4κ(2γ)，κ = 1/(1 + x²)。', 'The Cayley images of the zeros ρ, 1 − <span class="ov">ρ</span>, <span class="ov">ρ</span> and 1 − ρ are u, 1/<span class="ov">u</span>, <span class="ov">u</span> and 1/u; in the Li coefficients they contribute Σ Re(1 − uⁿ) = 4 − 4 cosh(na) cos(nθ), a = log|u|. A zero on the line weighs 1/(ρ(1 − ρ)) = 4κ(2γ), κ = 1/(1 + x²).');
    }
  }
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      gg = m.gens,
      gr = m.ramp,
      gh = m.heights,
      gt = m.tower,
      gv = m.reversal,
      wl = gg.weil;
    const key = {
      gens: gg.st == null ? '…' : gg.st === 0 ? `|N − (p + 1)| ≤ 2√p · ${pct(FERMAT_WORST.share)}` : gg.st === 1 ? `ε<sub>k</sub> ≤ 1/(2k) · |−3 ± 4i|² = ${LPS.rootNorm}` : `W ${approx(wl.W, 4)} ≥ 0`,
      ramp: gr.st ? `x<sup>1/2+ε</sup> − U(x) ${approx(gr.st.margin, 3)} ≥ 0` : '…',
      heights: gh.st ? (gh.inert ? `(a/p² − w)₊ = w(x/p² − 1)₊ = ${fstr(gh.st.ramp)}` : `χ<sub>K</sub>(7, ${gh.p}) = +1`) : '…',
      tower: gt.exact ? `${fstr(gt.exact.end)} + ${gt.exact.m} = ${fstr(gt.exact.total)} ${isZero(gt.exact.excess) ? '=' : '>'} 2√${gt.X}` : '…',
      reversal: gv.st ? (gv.st.d === 0 ? 'κ<sub>T</sub> = 0 · λ<sub>min</sub> = 0 · Li ≥ 0' : `λ<sub>min</sub> ${approx(gv.st.lamMin, 4)} &lt; 0`) : '…'
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roWeil', `a = ${wl.a} · ${approx(wl.arch, 3)} − ${approx(wl.prime, 3)} · W ${approx(wl.W, 4)}`);
    put('roRamp', gr.st ? `x = ${gr.st.x} · U ${approx(gr.st.U, 4)} · ${approx(gr.st.margin, 3)} · L(1, χ<sub>−${gr.tw.d}</sub>) ${approx(gr.tw.L1, 4)}` : `${xText(gr)} · U ${approx(gr.U, 3)}`);
    put('roHeight', gh.st ? `p = ${gh.p} · ${st3(gh)}` : `${hxText(gh)} · ⌊x/p⌋ = ${gh.floor}`);
    put('roTower', gt.exact ? `X = ${gt.X} · m = ${gt.exact.m} · ${fstr(gt.exact.total)} vs ${2 * gt.root}` : `X = ${gt.X} · ${mText(gt)}`);
    put('roRev', gv.st ? `δ = ${fstr(gv.st.delta)} · κ ${gv.st.d === 0 ? '= 0' : '&gt; 0'} · ${gv.st.lamMin === 0 ? '= 0' : approx(gv.st.lamMin, 4)} · ${approx(gv.st.li.min, 3)}` : deltaText(gv));
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      gens: ['W', wl ? fix(wl.W, 3) : '…'],
      ramp: ['U', gr.st ? fix(gr.st.U, 4) : '…'],
      heights: ['⌊x/p⌋', gh.st ? String(gh.st.floor[0]) : '…'],
      tower: ['X/m + m', gt.exact ? fstr(gt.exact.total) : '…'],
      reversal: ['λ<sub>min</sub>', gv.st ? (gv.st.lamMin === 0 ? '0' : fix(gv.st.lamMin, 4)) : '…']
    }[s];
    put('keyPill', `${pillKey[0]} <strong>${pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      gens: 'W = h(i/2) + h(−i/2) − g(0) log π + (1/2π)∫ h Re ψ − 2Σ Λ(n)n<sup>−1/2</sup>g(log n) = Σ<sub>ρ</sub> h(γ<sub>ρ</sub>)',
      ramp: 'U(x) = Σ Λ(n)(x/n − 1)₊ − x log x + (1 + γ)x · U ≤ x<sup>1/2+ε</sup> on [Y, Y<sup>b</sup>]',
      heights: 'log|q| + Σ<sub>p</sub> log|q|<sub>p</sub> = 0 · (a/p² − w)₊ = w(x/p² − 1)₊',
      tower: '𝔷 = |c|<sup>D</sup> ∏<sub>j ≤ m</sub> λ<sub>j</sub> · X/m + m − 2√X = (√(X/m) − √m)² ≥ 0',
      reversal: 'u = (ρ − 1)/ρ · Σ Re(1 − uⁿ) = 4 − 4 cosh(na) cos(nθ) · T = [p(j − k)]'
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    genChips.set(gg.st == null ? null : String(gg.st), true);
    widthChips.set(String(state.a), true);
    twistChips.set(String(state.d), true);
    orderChips.set(String(state.k), true);
    primeChips.set(String(state.p), true);
    weightChips.set(String(state.w2), true);
    ratChips.set(String(state.rq), true);
    xChips.set(String(state.X), true);
    deltaChips.set(gv.st ? String(gv.k) : null, true);
  }
  const st3 = (g) => `${g.st.floor[0]} · ${fstr(g.st.loss)} · ${g.inert ? fstr(g.st.ramp) : L('分裂', 'split')}`;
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
    rate: RAILS.gens.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: RAILS.gens.max,
    t: STILL.gens,
    format: (t) => {
      const v = settled(t),
        sc0 = state.scene,
        max = RAILS[sc0].max,
        { k, f } = split(v, max);
      switch (sc0) {
        case 'gens':
          return f > 0 ? `${L(...GEN_SHORT[k])} → ${L(...GEN_SHORT[k + 1])}` : `${L(...GEN_SHORT[k])} · ${GEN_YEAR[k]}`;
        case 'ramp':
          return f > 0 ? `x ${approx(10 ** (1 + v), 0)}` : `x = ${RAMP_X[k]}`;
        case 'heights':
          return f > 0 ? `x/p² ${approx(v / 2, 2)}` : `x/p² = ${fstr(frac(BigInt(k), 2n))}`;
        case 'tower': {
          const mm = 2 ** v,
            root = rootOf(state.X);
          return f > 0 ? `m ${approx(mm, 2)}` : `m = ${2 ** k}${2 ** k === root ? ' = √X' : ''}`;
        }
        default:
          return f > 0 ? `δ ${approx(deltaAt(v), 3)}` : `δ = ${fstr(DELTAS[k])}`;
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

  /* a cited figure that plays inside a book starts once the stage is half in view and pauses where it is when it leaves
     (as kit.autoplay does); the full lab, embedded or not, stays parked on its still. The first touch of the reader,
     on the transport, the rail or the keyboard, ends this for good */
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
  // a pointer that lands on the transport or the rail owns the clock before the stage can scroll out of view under it
  for (const el of [document.querySelector('footer.rail'), $('now')]) el.addEventListener('pointerdown', stopBootPlay, true);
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
  const genChips = kit.chips($('genChips'), 'gen', (v) => steer('gens', () => clock.set(Number(v))));
  const widthChips = kit.chips($('widthChips'), 'wa', (v) => steer('gens', () => {
    state.a = Number(v);
    clock.set(2);
  }));
  const twistChips = kit.chips($('twistChips'), 'tw', (v) => steer('ramp', () => (state.d = Number(v))));
  const orderChips = kit.chips($('orderChips'), 'mk', (v) => steer('ramp', () => (state.k = Number(v))));
  const primeChips = kit.chips($('primeChips'), 'pp', (v) => steer('heights', () => (state.p = Number(v))));
  const weightChips = kit.chips($('weightChips'), 'ww', (v) => steer('heights', () => (state.w2 = Number(v))));
  const ratChips = kit.chips($('ratChips'), 'rq', (v) => steer('heights', () => (state.rq = Number(v))));
  const xChips = kit.chips($('xChips'), 'xs', (v) => steer('tower', () => (state.X = Number(v))));
  const deltaChips = kit.chips($('deltaChips'), 'dl', (v) => steer('reversal', () => clock.set(Number(v))));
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
  const balance = () => steer('tower', () => clock.set(Math.log2(rootOf(state.X))));
  $('stageAct').addEventListener('click', () => (state.scene === 'tower' ? balance() : nextStep()));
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
    Object.assign(state, { at: { ...STILL }, ...DEFAULTS });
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
    } else if (booting && p.play && TRV.figure && !TRV.still && !TRV.reduceMotion) bootAutoplay(p.still);
    // kit.cards wrote the card's note from the previous visit before this ran: rewrite it for the new frame at once
    if (syncNotes) syncNotes(calc());
    paint();
  }
  /* the notes follow the live frame, as the HUD line does (regimeOf): the marked card and the free-play line are rewritten
     in place when their text changes. A cited figure and a phone carry the short form. */
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  /** The frame a moving card is heading for (where it parks, else the nearest station): the notes describe it. */
  function goalOf(m) {
    const s = state.scene,
      g = m[s],
      moving = s === 'tower' ? !g.exact : g.f > 0;
    if (!moving) return m;
    const v = stopAt != null ? stopAt : Math.round(state.at[s]);
    return compute({ ...state, at: { ...state.at, [s]: v } });
  }
  function writeNotes(m) {
    const n = noteOf(goalOf(m), m),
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
    const zeroWeights = Math.max(...GAMMA.map((g) => abs(1 / (0.25 + g * g) - 4 * kappa(2 * g))));
    return {
      fermat: { n: FERMAT.length, worst: FERMAT_WORST, all: FERMAT.every((r) => abs(r.err) <= r.bound) },
      deligne: DELIGNE,
      lps: LPS,
      weil: WIDTHS.map((a) => WEIL[a]),
      weilAllPos: WEIL_CURVE.every((r) => r.W >= r.six - TINY && r.W > 0),
      ramp: RAMP_ST,
      rampForms: Math.max(...RAMP_ST.map((r) => abs(r.U - r.ramps))),
      fejer: FEJER_OK,
      twists: TWISTS,
      shares: ORDERS.map((k) => [k, SHARE[k]]),
      rats: RATS,
      chi: PRIMES3.map((p) => [p, chiK(7, p)]),
      rampId: RAMP_ID,
      legendre: LEGENDRE_OK,
      tower: TOWER.map((e) => ({ X: e.X, best: e.best, balance: e.balance, amgm: e.rows.every((r) => r.amgm) && e.balance.amgm })),
      chain: [1, 8, 64].map((m) => chainSum(m)),
      rev: REV,
      triad: TRIAD,
      jet: JET1,
      cube: ETA_CUBE.every(isZero),
      hurwitz: HURWITZ.every((v) => qn2(v) === 4n) && HURWITZ.length === 12,
      fractran: FRACTRAN,
      zeroWeights
    };
  }
  const BENCH = benchmarks();
  const tuple = (t) => `⟨${t.map(fstr).join(', ')}⟩`;
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    fermatN: () => String(BENCH.fermat.n),
    fermat: () => `${pct(BENCH.fermat.worst.share)} (p = ${BENCH.fermat.worst.p})`,
    deligne: () => BENCH.deligne.map((d) => fix(d.radius, 3)).join(', '),
    weil: () => BENCH.weil.map((r) => `${fix(r.arch, 2)} − ${fix(r.prime, 2)} ${approx(r.W, 4)}`).join('; '),
    ramp: () => BENCH.ramp.map((r) => approx(r.U, 4)).join(', '),
    twist: () => BENCH.twists.map((t) => `d = ${t.d}: ${t.h}π/√${t.d} ${approx(t.L1, 4)}`).join('; '),
    window: () => BENCH.shares.map(([, v]) => pct(v)).join(', '),
    adelic: () => BENCH.rats.map((r) => `${fstr(r.q)}: ${r.ok ? '1' : '≠ 1'}`).join('; '),
    chi: () => BENCH.chi.map(([p, c]) => `p = ${p}: ${c < 0 ? '−1' : '+1'}`).join(', '),
    ramps: () => `${BENCH.rampId.ok}/${BENCH.rampId.all}`,
    tower: () => BENCH.tower.map((e) => `${fstr(e.best.total)} · ${2 * rootOf(e.X)}`).join('; '),
    toeplitz: () => BENCH.rev.map((r) => (r.lamMin === 0 ? '0' : fix(r.lamMin, 4))).join(', '),
    li: () => BENCH.rev.map((r) => fix(r.li.min, 3)).join(', '),
    fejer: () => BENCH.rev.filter((r) => r.cross).map((r) => `δ = ${fstr(r.delta)}: ${r.cross < 100000 ? approx(r.cross, 1) : `≈ ${sci(r.cross)}`}`).join('; ')
  };
  /** The text of the NUM box. */
  function numText(say) {
    const B = BENCH,
      list = (xs) => xs.join(say('、', ', '));
    const weil = list(B.weil.map((r) => say(`a = ${r.a} 时阿基米德一侧 ${approx(r.arch, 4)}（极点 ${approx(r.pole, 3)}、−a log π ${approx(r.gam, 3)}、ψ 积分 ${approx(r.arch0, 3)}），素数一侧 ${approx(r.prime, 4)}（${r.count} 个素数幂），W ${approx(r.W, 4)} ≥ 前六个零点的 ${approx(r.six, 4)}`, `a = ${r.a}: archimedean side ${approx(r.arch, 4)} (pole ${approx(r.pole, 3)}, −a log π ${approx(r.gam, 3)}, ψ integral ${approx(r.arch0, 3)}), prime side ${approx(r.prime, 4)} (${r.count} prime powers), W ${approx(r.W, 4)} ≥ ${approx(r.six, 4)} from the first six zeros`)));
    const twists = list(B.twists.map((t) => say(`d = ${t.d}（≡ ${t.mod8} mod 8）h = ${t.h}、L(1, χ) ${approx(t.L1, 4)}、ν ≤ 64 的扭权${t.nonneg ? '都 ≥ 0' : '有负'}`, `d = ${t.d} (≡ ${t.mod8} mod 8): h = ${t.h}, L(1, χ) ${approx(t.L1, 4)}, twisted weights for ν ≤ 64 ${t.nonneg ? 'all ≥ 0' : 'not all ≥ 0'}`)));
    const tower = list(B.tower.map((e) => say(`X = ${e.X} 时站上最小 ${fstr(e.best.total)}（m = ${e.best.m}）= 2√X`, `X = ${e.X}: least on the stations ${fstr(e.best.total)} (m = ${e.best.m}) = 2√X`)));
    const rev = list(B.rev.map((r) => `δ = ${fstr(r.delta)}: |u| ${approx(r.pair.r, 6)}, λ_min ${r.lamMin === 0 ? '= 0' : approx(r.lamMin, 4)}, Li ${approx(r.li.min, 3)}${r.li.first ? ` (n = ${r.li.first})` : ''}`));
    return say(
      `打开页面时由脚本用整数、分数与浮点现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。第一代：费马三次曲线在 ${B.fermat.n} 个素数 p ≡ 1 (mod 3)、p &lt; 200 上 ${B.fermat.all ? '都满足' : '并非都满足'} |N − (p + 1)| ≤ 2√p（d = 3 时 (d − 1)(d − 2) = 2），最紧的 p = ${B.fermat.worst.p} 用掉 ${pct(B.fermat.worst.share)}。第二代：LPS 迹表 a<sub>n</sub>/5ⁿ 的前六项与冻结的 S5.traceTable ${B.lps.lean ? '逐项相等' : '不符'}，特征根的模平方 ${B.lps.rootNorm} = 5²，n ≤ 24 ${B.lps.within ? '都在' : '不都在'} ±√5/2 之内。第三代（三角检验函数，Simpson 在 [0, 400] 上步长 0.02 求 ψ 积分，加尾项）：${weil}。第一步：U(10)、U(100)、U(1000) ${list(B.ramp.map((r) => approx(r.U, 4)))}，闭式与逐个斜坡相加之差至多 ${sci(B.rampForms)}；x ∈ [2, 1000] 上 |U(x) − log 2π + trivialT(log x)| 至多占 (2 + γ − log 4π)√x 的 ${pct(B.fejer)}；${twists}；k = 1、4、16、64 阶梅林权在 [100, 1000] 的份额 ${list(B.shares.map(([, v]) => pct(v)))}。第二、三步：乘积公式 ${list(B.rats.map((r) => `${fstr(r.q)} ${r.ok ? '= 1' : '≠ 1'}`))}；χ<sub>K</sub>(7, p) = ${list(B.chi.map(([p, c]) => `${c < 0 ? '−1' : '+1'}（p = ${p}）`))}；(a/p² − w)₊ = w(x/p² − 1)₊ 成立 ${B.rampId.ok}/${B.rampId.all}；勒让德公式 n &lt; 200 ${B.legendre ? '全部成立' : '有误'}。第四步：${tower}；(X/m + m)² − 4X = (X/m − m)² ${B.tower.every((e) => e.amgm) ? '在全部站上成立' : '不成立'}；m = 1、8、64 的闭链边差之和 ${list(B.chain.map(String))}。反转（γ₁，96 × 96 托普利茨，n ≤ 2000 的李项）：${rev}。无公理诸框：detGram3(1, pHalf, qHalf) = ${fstr(B.triad)}，kappaJetAt(1) = ${tuple(B.jet)}，η³ ${B.cube ? '= 0' : '≠ 0'}，十二个赫维茨代表元 ${B.hurwitz ? '的平方范数都是 4' : '不符'}，FRACTRAN 程序 (3/2) 从 16 出发 ${B.fractran.runs.slice(0, B.fractran.haltAt + 1).join(' → ')} 停机，之后 ${B.fractran.stable ? '不再变' : '仍在变'}；零点权 1/(1/4 + γ²) 与 4κ(2γ) 之差至多 ${sci(B.zeroWeights)}。数值演示，不是证明。`,
      `Computed in integers, fractions and floating point by the script when the page opens, single instances of the theorems and literature results above; it does not check their hypotheses. Gen 1: at the ${B.fermat.n} primes p ≡ 1 (mod 3) below 200 the Fermat cubic ${B.fermat.all ? 'always satisfies' : 'does not always satisfy'} |N − (p + 1)| ≤ 2√p ((d − 1)(d − 2) = 2 for d = 3), and the tightest, p = ${B.fermat.worst.p}, uses ${pct(B.fermat.worst.share)}. Gen 2: the first six LPS traces a<sub>n</sub>/5ⁿ ${B.lps.lean ? 'equal' : 'differ from'} the frozen S5.traceTable term by term, the characteristic roots have squared modulus ${B.lps.rootNorm} = 5², and for n ≤ 24 they ${B.lps.within ? 'all stay' : 'do not all stay'} within ±√5/2. Gen 3 (triangle test function, the ψ integral by Simpson on [0, 400] with step 0.02 plus its tail): ${weil}. Step 1: U(10), U(100) and U(1000) are ${list(B.ramp.map((r) => approx(r.U, 4)))}, the closed form and the ramps added one by one differ by at most ${sci(B.rampForms)}; on x ∈ [2, 1000], |U(x) − log 2π + trivialT(log x)| takes at most ${pct(B.fejer)} of (2 + γ − log 4π)√x; ${twists}; the Mellin weights of order k = 1, 4, 16 and 64 put ${list(B.shares.map(([, v]) => pct(v)))} of their mass in [100, 1000]. Steps 2 and 3: the product formula ${list(B.rats.map((r) => `${fstr(r.q)} ${r.ok ? '= 1' : '≠ 1'}`))}; χ<sub>K</sub>(7, p) = ${list(B.chi.map(([p, c]) => `${c < 0 ? '−1' : '+1'} (p = ${p})`))}; (a/p² − w)₊ = w(x/p² − 1)₊ holds ${B.rampId.ok}/${B.rampId.all}; Legendre's formula for n &lt; 200 ${B.legendre ? 'holds throughout' : 'fails'}. Step 4: ${tower}; (X/m + m)² − 4X = (X/m − m)² ${B.tower.every((e) => e.amgm) ? 'holds at every station' : 'fails'}; along closed chains of m = 1, 8 and 64 the edge differences add up to ${list(B.chain.map(String))}. The reversal (γ₁, 96 × 96 Toeplitz, Li terms for n ≤ 2000): ${rev}. The axiom-free boxes: detGram3(1, pHalf, qHalf) = ${fstr(B.triad)}, kappaJetAt(1) = ${tuple(B.jet)}, η³ ${B.cube ? '= 0' : '≠ 0'}, the twelve Hurwitz representatives ${B.hurwitz ? 'all have squared norm 4' : 'disagree'}, the FRACTRAN program (3/2) from 16 halts after ${B.fractran.runs.slice(0, B.fractran.haltAt + 1).join(' → ')} and then ${B.fractran.stable ? 'stays put' : 'keeps moving'}; the zero weights 1/(1/4 + γ²) and 4κ(2γ) differ by at most ${sci(B.zeroWeights)}. A numerical illustration, not a proof.`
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
      lens: state.lens ? 'reversal-model' : 'chain-lean',
      dials: { a: state.a, d: state.d, k: state.k, p: state.p, w: WEIGHTS[state.w2], q: RATS[state.rq].q, X: state.X },
      gens: { station: m.gens.st, weil: m.gens.weil },
      ramp: { x: m.ramp.x, U: m.ramp.U, ratio: m.ramp.ratio, ceil: m.ramp.ceil, margin: m.ramp.margin, H: m.ramp.H, exact: m.ramp.st, twist: { d: m.ramp.tw.d, h: m.ramp.tw.h, L1: m.ramp.tw.L1 }, k: m.ramp.k, share: m.ramp.share },
      heights: { p: m.heights.p, chi: m.heights.chi, inert: m.heights.inert, x: m.heights.x, floor: m.heights.floor, line: m.heights.line, ramp: m.heights.ramp, exact: m.heights.st, rat: { q: m.heights.rat.q, ok: m.heights.rat.ok, logSum: m.heights.rat.logSum } },
      tower: { X: m.tower.X, m: m.tower.m, exact: m.tower.exact ? { m: m.tower.exact.m, end: m.tower.exact.end, total: m.tower.exact.total, excess: m.tower.exact.excess } : null, end: m.tower.end, total: m.tower.total },
      reversal: { delta: m.reversal.delta, exact: m.reversal.st ? m.reversal.st.delta : null, a: m.reversal.pair.a, r: m.reversal.pair.r, theta: m.reversal.pair.theta, lamMin: m.reversal.lamMin, li: m.reversal.li, krein: m.reversal.delta === 0 ? 0 : 'positive' },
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
  const VIZ = {};
  const getters = {
    preset: () => cards.current || null,
    lens: () => (state.lens ? 'reversal-model' : 'chain-lean'),
    lang: () => (TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh'),
    camera: () => ({ ...sc.cam, view: state.cam }),
    scene: () => state.scene,
    state: snapshot,
    fermat: () => FERMAT.map((r) => ({ ...r })),
    deligne: () => plain(DELIGNE),
    lps: () => plain(LPS),
    weil: () => WIDTHS.map((a) => ({ ...WEIL[a] })),
    weilCurve: () => WEIL_CURVE.map((r) => ({ a: r.a, arch: r.arch, prime: r.prime, W: r.W, six: r.six })),
    ramp: () => RAMP_ST.map((r) => ({ ...r })),
    twists: () => TWISTS.map((t) => ({ d: t.d, h: t.h, L1: t.L1, weights: t.weights.map((x) => ({ ...x })) })),
    shares: () => ({ ...SHARE }),
    rationals: () => plain(RATS.map((r) => ({ q: r.q, parts: r.parts, product: r.product, logSum: r.logSum }))),
    heightStations: () => plain(PRIMES3.map((p) => ({ p, chi: chiK(7, p), stations: range(5).map((j) => heightStation(p, WEIGHTS[state.w2], j)) }))),
    rampIdentity: () => ({ ...RAMP_ID }),
    tower: () => plain(TOWER.map((e) => ({ X: e.X, rows: e.rows.map((r) => ({ m: r.m, end: r.end, total: r.total })), best: e.best.total, balance: e.balance.total }))),
    reversal: () => plain(REV.map((r) => ({ k: r.k, delta: r.delta, a: r.pair.a, r: r.pair.r, theta: r.pair.theta, lamMin: r.lamMin, li: r.li, cross: r.cross }))),
    axiomFree: () => plain({ triad: TRIAD, jet: JET1, etaCube: ETA_CUBE, hurwitz: HURWITZ.map((v) => qn2(v)), fractran: FRACTRAN, chain: [1, 8, 64].map(chainSum) }),
    presets: () => plain(PRESETS),
    /** Viewport coordinates of the amber handle at the rail value v of the present card, for drag targets. */
    dragTarget: () => viewportPoint
  };
  for (const [k, get] of Object.entries(getters)) Object.defineProperty(VIZ, k, { get, enumerable: true });
  Object.defineProperty(VIZ, 'snapshot', { value: snapshot, enumerable: true });
  window.__viz = Object.freeze(VIZ);
  window.TRV_THUMB = () => {
    cards.pick(DEFAULT);
    clock.pause();
    clock.set(STILL.gens);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
