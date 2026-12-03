/* OMEGA//ENTROPY-LEDGER · 观察者相对时间、有理纯度亏损熵账与高层能量券 · Observer-relative time, the rational
   purity-deficit entropy ledger and higher-tier energy vouchers (Chapter 38, §38.19)
   World (kit.solid): z up. Five scenes, one per card:
     ledger   the 8 × 8 cells of ρ = ψψᵀ/Σψ² for four integer states ψ; each off-diagonal column is split into the
              coherence still there (violet, share (1 − η)², on top) and the share deleted and booked on the entropy
              ledger (magenta, η(2 − η), from the floor up); the diagonal clock core is cyan; beside the cells the
              double-entry columns Δτ and S_Ω and the gauge of η;
     voucher  an upper tier hands a voucher v down along [1:1:1] to a lower cell sitting in a well; the lower ledger
              falls to 7/8 − v, the upper one books v + τ, and the FRACTRAN program [3/14, 15/11] posts the books;
     wigner   nested bubbles: the friend O_A inside books (S_A, Δτ_A) on the reduced state, the outer observer O_B keeps
              the eight joint branches and their coherence;
     walsh    one ontic state e₀ between two slices: O₁ in the computational basis, O₂ turned through the integer
              slices R(a, b) = [[a, b], [b, −a]] up to R(1, 1) = H₂, so that its threefold tensor product is H₈;
     root     the ledger tree of the uniform state on three bits, tiers k = 3 … 0 up to the root θ*, four pillars.
   The rail is η, v, η_A, the stop of the slice or the tier. Fractions are pairs of big integers [p, q], q > 0; a number
   is printed after = only when the printed decimal is the value, after ≈ when it rounds it. The drawing uses floating
   point; the readings use integers and fractions. Read-only probe: window.__ENTROPY_LEDGER__ (also window.__viz). */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI,
    TAU = 2 * PI;
  const cs = Math.cos,
    sin = Math.sin,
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

  /* ---------- exact numbers: fractions [p, q] of big integers, q > 0 ---------- */
  const B = (x) => BigInt(x);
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
  const same = (a, b) => cmp(a, b) === 0;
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
  /** A fraction for a narrow place (pills, titles): itself when short, else its rounded decimal after ≈. */
  const short = (q, d = 3) => (fstr(q).length <= 7 ? `= ${fstr(q)}` : relQ(q, d));
  const SEVEN8 = frac(7n, 8n);

  /* ---------- card 1: the purity deficit of integer states on eight cells ---------- */
  const STATES = [
    { psi: [1, 1, 1, 1, 1, 1, 1, 1], text: '[1⁸]' },
    { psi: [2, 1, 1, 1, 1, 1, 1, 0], text: '[2, 1⁶, 0]' },
    { psi: [1, 1, 0, 0, 0, 0, 0, 0], text: '[1², 0⁶]' },
    { psi: [1, 0, 0, 0, 0, 0, 0, 0], text: '[1, 0⁷]' }
  ].map((s) => {
    const q = s.psi.map(B),
      n2 = q.reduce((t, x) => t + x * x, 0n),
      N4 = n2 * n2,
      D4 = q.reduce((t, x) => t + x ** 4n, 0n),
      max = q.reduce((m, x) => (x * x > m ? x * x : m), 0n),
      support = q.filter((x) => x !== 0n).length;
    return { ...s, q, n2, N4, D4, max, support, coherent: support * (support - 1), cap: frac(N4 - D4, N4), diag: frac(D4, N4) };
  });
  const ETAS = range(5).map((k) => frac(B(k), 4n));
  const ETA_TEXT = ['0', '1/4', '1/2', '3/4', '1'];
  /** S_Ω(ψ, η) = η(2 − η)(N⁴ − D₄)/N⁴. */
  const sOmega = (cap, eta) => times(times(eta, minus(whole(2), eta)), cap);
  /** The entry (i, j) of ρ(η): ψ_iψ_j/Σψ², the off-diagonal entries times 1 − η (phase damping with c = 1 − η). */
  const rhoAt = (st, eta, i, j) => {
    const r = frac(st.q[i] * st.q[j], st.n2);
    return i === j ? r : times(minus(ONE, eta), r);
  };
  const rhoOf = (st, eta) => range(8).map((i) => range(8).map((j) => rhoAt(st, eta, i, j)));
  /** Π keeps the diagonal. */
  const pinch = (M) => M.map((row, i) => row.map((x, j) => (i === j ? x : ZERO)));
  const sameMatrix = (A, Bm) => A.every((row, i) => row.every((x, j) => same(x, Bm[i][j])));
  /** Tr ρ² summed over the 64 cells, split into the diagonal and the off-diagonal Hilbert–Schmidt mass. */
  function hsSplit(M) {
    let diag = ZERO,
      off = ZERO;
    M.forEach((row, i) =>
      row.forEach((x, j) => {
        const m = times(x, x);
        if (i === j) diag = plus(diag, m);
        else off = plus(off, m);
      })
    );
    return { total: plus(diag, off), diag, off };
  }
  /** The books of every state at every stop of η, from the 64 cells; S_Ω from the closed form must agree. */
  const LEDGER = STATES.map((st) =>
    ETAS.map((eta, k) => {
      const M = rhoOf(st, eta),
        hs = hsSplit(M),
        S = sOmega(st.cap, eta),
        keep = times(minus(ONE, eta), minus(ONE, eta)),
        gone = times(eta, minus(whole(2), eta));
      return {
        k,
        eta,
        S,
        purity: hs.total,
        diag: hs.diag,
        off: hs.off,
        closed: same(plus(S, hs.total), ONE) && same(hs.off, times(keep, st.cap)) && same(hs.diag, st.diag),
        evicted: times(whole(st.coherent), gone)
      };
    })
  );
  /** Recording once more: Π(Π(ρ)) = Π(ρ), and dephasing at η = 1 is the pinching itself. */
  const PINCH = STATES.map((st) => {
    const M0 = rhoOf(st, ZERO),
      once = pinch(M0);
    return { idempotent: sameMatrix(pinch(once), once), full: sameMatrix(rhoOf(st, ONE), once) };
  });
  /** Cauchy–Schwarz with u = (1, …, 1), v = the diagonal p: (Σp)² ≤ 8Σp², so Σp² ≥ 1/8. */
  const CAUCHY = STATES.map((st) => {
    const p = st.q.map((x) => frac(x * x, st.n2)),
      sum = p.reduce(plus, ZERO),
      sq = p.reduce((t, x) => plus(t, times(x, x)), ZERO);
    return { sum, sq, holds: cmp(times(sum, sum), times(whole(8), sq)) <= 0, floor: cmp(sq, frac(1n, 8n)) >= 0 };
  });

  /* ---------- card 2: vouchers, the throat tax and the FRACTRAN books ---------- */
  const VOUCH = range(4).map((k) => frac(B(k), 4n));
  const V_TEXT = ['0', '1/4', '1/2', '3/4'];
  const TAXES = [frac(1n, 16n), frac(1n, 8n), frac(1n, 4n)];
  /** The program [3/14, 15/11]: a lower unit (2) and a voucher unit (7) become an upper unit (3); a tax unit (11)
      becomes an upper unit and a unit of produced entropy (5). */
  const PROGRAM = [
    [3n, 14n],
    [15n, 11n]
  ];
  function fractran(n0) {
    let n = n0,
      steps = 0;
    for (; steps < 400; steps++) {
      const r = PROGRAM.find(([, q]) => n % q === 0n);
      if (!r) break;
      n = (n / r[1]) * r[0];
    }
    const halted = !PROGRAM.some(([, q]) => n % q === 0n);
    return { n0, n, steps, halted, stays: halted };
  }
  const expOf = (n, p) => {
    let e = 0;
    while (n % p === 0n && n > 0n) {
      n /= p;
      e++;
    }
    return e;
  };
  const sixteenths = (q) => Number((q[0] * 16n) / q[1]);
  function bookOf(vk, tk) {
    const v = VOUCH[vk],
      tau = TAXES[tk],
      V = sixteenths(v),
      T = sixteenths(tau);
    const lower0 = SEVEN8,
      lower1 = minus(SEVEN8, v),
      upper = plus(v, tau),
      first = minus(v, v),
      dS = plus(minus(lower1, lower0), upper),
      fund = minus(SEVEN8, upper);
    const run = fractran(2n ** 14n * 7n ** B(V) * 11n ** B(T)),
      ex = { two: expOf(run.n, 2n), three: expOf(run.n, 3n), five: expOf(run.n, 5n), seven: expOf(run.n, 7n), eleven: expOf(run.n, 11n) };
    // the closed chain upper → lower → upper of the voucher balance f (upper −v, lower +v)
    const f = { upper: minus(ZERO, v), lower: v },
      loop = plus(minus(f.lower, f.upper), minus(f.upper, f.lower));
    return {
      vk,
      tk,
      v,
      tau,
      V,
      T,
      lower0,
      lower1,
      upper,
      first,
      dS,
      fund,
      over: cmp(upper, SEVEN8) > 0,
      run,
      ex,
      posted: ex.two === 14 - V && ex.three === V + T && ex.five === T && ex.seven === 0 && ex.eleven === 0,
      loop
    };
  }
  const BOOKS = VOUCH.map((_, vk) => TAXES.map((__, tk) => bookOf(vk, tk)));

  /* ---------- card 3: two envelopes ---------- */
  const ETA3 = [ZERO, frac(1n, 2n), ONE];
  const ETA3_TEXT = ['0', '1/2', '1'];
  const WIGNER = ETA3.map((eta) => {
    const S = sOmega(SEVEN8, eta);
    return { eta, S, dtau: S, purity: minus(ONE, S) };
  });
  /** The controlled copy of one qubit: J[(i, a), (j, b)] = ρ_ij when a = i and b = j; the reduced state traces a = b. */
  const HALF = frac(1n, 2n);
  const PLUS = [
    [HALF, HALF],
    [HALF, HALF]
  ];
  const MINUS = [
    [HALF, minus(ZERO, HALF)],
    [minus(ZERO, HALF), HALF]
  ];
  const jointOf = (rho) => range(4).map((r) => range(4).map((c) => {
    const i = r >> 1, a = r & 1, j = c >> 1, b = c & 1;
    return a === i && b === j ? rho[i][j] : ZERO;
  }));
  const reducedOf = (J) => range(2).map((i) => range(2).map((j) => range(2).reduce((t, a) => plus(t, J[2 * i + a][2 * j + a]), ZERO)));
  const ACCESS = (() => {
    const Jp = jointOf(PLUS),
      Jm = jointOf(MINUS),
      Rp = reducedOf(Jp),
      Rm = reducedOf(Jm);
    return { reducedSame: sameMatrix(Rp, Rm), reduced: Rp, jointDiffer: !sameMatrix(Jp, Jm), corner: [Jp[0][3], Jm[0][3]] };
  })();

  /* ---------- card 4: integer slices, H₈ and the Walsh characters ---------- */
  const kron = (A, Bm) => A.flatMap((ra) => Bm.map((rb) => ra.flatMap((x) => rb.map((y) => x * y))));
  const matT = (A) => A[0].map((_, j) => A.map((r) => r[j]));
  const matMul = (A, Bm) => A.map((r) => Bm[0].map((_, j) => r.reduce((s, x, k) => s + x * Bm[k][j], 0n)));
  const scaledId = (M, c) => M.every((r, i) => r.every((x, j) => x === (i === j ? c : 0n)));
  const sameInt = (A, Bm) => A.every((r, i) => r.every((x, j) => x === Bm[i][j]));
  const H2 = [
    [1n, 1n],
    [1n, -1n]
  ];
  const H8 = kron(kron(H2, H2), H2);
  const popcount = (x) => (x & 1) + ((x >> 1) & 1) + ((x >> 2) & 1);
  /** The Walsh characters on three gates: χ_S(o) = Π_{i∈S}(±1), with o the mask of the gates that disagree. */
  const WALSH = range(8).map((s) => range(8).map((o) => (popcount(s & o) % 2 ? -1n : 1n)));
  const HAD = {
    gram: scaledId(matMul(matT(H8), H8), 8n),
    psi: H8.map((r) => r[0]),
    twice: matMul(H8, H8.map((r) => [r[0]])).map((r) => r[0]),
    walsh: sameInt(WALSH, H8)
  };
  const SLICE_AB = [
    [1, 0],
    [3, 1],
    [2, 1],
    [3, 2],
    [1, 1]
  ];
  const COS_TEXT = ['1', '4/5', '3/5', '5/13', '0'];
  const SLICES = SLICE_AB.map(([a, b]) => {
    const R = [
        [B(a), B(b)],
        [B(b), -B(a)]
      ],
      Bm = kron(kron(R, R), R),
      n = B(a * a + b * b),
      coords = Bm.map((r) => r[0]),
      N2 = coords.reduce((t, x) => t + x * x, 0n),
      p = coords.map((x) => frac(x * x, N2)),
      purity = p.reduce((t, x) => plus(t, times(x, x)), ZERO),
      S = minus(ONE, purity),
      per = frac(B(a ** 4 + b ** 4), n * n),
      closed = minus(ONE, times(times(per, per), per)),
      cosA = frac(B(a * a - b * b), n);
    return { a, b, R, coords, p, purity, S, cosA, alpha: Math.acos(fval(cosA)), gram: scaledId(matMul(matT(Bm), Bm), n ** 3n), closed: same(S, closed), isH8: sameInt(Bm, H8) };
  });
  const S1 = (() => {
    const p = [ONE, ...range(7).map(() => ZERO)];
    return minus(ONE, p.reduce((t, x) => plus(t, times(x, x)), ZERO));
  })();
  /** One qubit: the Hadamard coordinates of |0⟩⟨0| (as in PointerBasis.hadamardCoordinates), the pinching split of
      |+⟩⟨+|, and tr(AB) = tr(BA) for A = R(2, 1) and the integer record B = [[4, 2], [2, 1]]. */
  const QUBIT = (() => {
    const r = [
      [ONE, ZERO],
      [ZERO, ZERO]
    ];
    const h = (x) => times(x, HALF);
    const hc = [
      [h(plus(plus(r[0][0], r[0][1]), plus(r[1][0], r[1][1]))), h(minus(plus(r[0][0], r[1][0]), plus(r[0][1], r[1][1])))],
      [h(minus(plus(r[0][0], r[0][1]), plus(r[1][0], r[1][1]))), h(plus(minus(minus(r[0][0], r[0][1]), r[1][0]), r[1][1]))]
    ];
    const hs = hsSplit(PLUS);
    const A = [
        [2n, 1n],
        [1n, -2n]
      ],
      Bq = [
        [4n, 2n],
        [2n, 1n]
      ],
      tr = (M) => M[0][0] + M[1][1];
    return { hc, offZero: same(hc[0][1], ZERO) && same(hc[1][0], ZERO), hs, trAB: tr(matMul(A, Bq)), trBA: tr(matMul(Bq, A)) };
  })();

  /* ---------- card 5: the ledger tree of the uniform state on three bits ---------- */
  /** Tier k reads the top k bits: ρ_xy = 1/8 kept when x and y agree on them. The H slice sees e₀ and keeps purity 1. */
  const TIERS = range(4).map((k) => {
    let purity = ZERO;
    for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) if ((x ^ y) >> (3 - k) === 0) purity = plus(purity, frac(1n, 64n));
    const S = minus(ONE, purity);
    return { k, nodes: 2 ** k, purity, S, tau: S, E: minus(SEVEN8, S), dual: { z: S, h: ZERO } };
  });
  const PILLARS = [
    { key: 'tau', name: ['时间 τ', 'Time τ'], of: (t) => t.tau },
    { key: 'S', name: ['熵 S<sub>Ω</sub>', 'Entropy S<sub>Ω</sub>'], of: (t) => t.S },
    { key: 'E', name: ['能量凭证 E', 'Energy voucher E'], of: (t) => t.E },
    { key: 'dual', name: ['对偶相对性', 'Dual relativity'], of: (t) => t.dual.z }
  ];
  /** The Jet2 inverse ⟨a₀, a₁, a₂⟩⁻¹ = ⟨1/a₀, −a₁/a₀², (a₁² − a₀a₂)/a₀³⟩: κ(1 + η) = ⟨1 + 1, 2, 1⟩⁻¹. */
  const JET = (() => {
    const [a0, a1, a2] = [whole(2), whole(2), ONE],
      i0 = quo(ONE, a0);
    return [i0, minus(ZERO, times(a1, times(i0, i0))), times(minus(times(a1, a1), times(a0, a2)), times(i0, times(i0, i0)))];
  })();
  const KSTAR = JET[0];
  /** detGram3(1, pHalf, qHalf) of integer quaternions (as in OmegaComposeAndWitnesses). */
  const TRIAD = (() => {
    const qd = (a, b) => a.reduce((s, x, i) => s + B(x) * B(b[i]), 0n),
      n2 = (a) => qd(a, a),
      kap = (a, b) => frac(qd(a, b) ** 2n, n2(a) * n2(b)),
      barg = (a, b, c) => frac(qd(a, b) * qd(b, c) * qd(c, a), n2(a) * n2(b) * n2(c)),
      one = [1, 0, 0, 0],
      ph = [1, 1, 0, 0],
      qh = [1, 0, 1, 0];
    return minus(minus(minus(plus(ONE, times(whole(2), barg(one, ph, qh))), kap(one, ph)), kap(ph, qh)), kap(qh, one));
  })();
  const DOTTIE = (() => {
    let x = 1;
    for (let k = 0; k < 100; k++) x = cs(x);
    return x;
  })();

  /* ---------- state, rails and cards ---------- */
  const SCENES = ['ledger', 'voucher', 'wigner', 'walsh', 'root'];
  const RAILS = {
    ledger: { max: 4, rate: 1.6 },
    voucher: { max: 3, rate: 1.2 },
    wigner: { max: 2, rate: 0.8 },
    walsh: { max: 4, rate: 1.6 },
    root: { max: 3, rate: 1.2 }
  };
  const STILL = { ledger: 4, voucher: 3, wigner: 2, walsh: 4, root: 3 };
  const FRESH = () => ({ psi: 0, tax: 1, etaB: 0, pillar: 0 });
  const state = { scene: 'ledger', at: { ...STILL }, ...FRESH(), lens: 0, cam: 'panorama' };
  const PRESETS = {
    'decoherence-double-entry-entropy-ledger': { scene: 'ledger', cam: 'panorama', still: STILL.ledger },
    'theta-energy-voucher-redemption-and-throat-tax': { scene: 'voucher', cam: 'panorama', still: STILL.voucher },
    'wigner-friend-envelope-relativity': { scene: 'wigner', cam: 'panorama', still: STILL.wigner },
    'walsh-hadamard-dual-slice-relativity': { scene: 'walsh', cam: 'panorama', still: STILL.walsh },
    'root-theta-ledger-and-thermodynamic-dictionary': { scene: 'root', cam: 'panorama', still: STILL.root }
  };
  const DEFAULT = 'decoherence-double-entry-entropy-ledger';
  /** The whole part and the rest of a rail value. */
  function split2(t) {
    const k = Math.floor(t + 1e-9);
    return { k, f: t - k < 1e-9 ? 0 : t - k };
  }
  function compute(s) {
    const st = STATES[s.psi];
    const lv = split2(s.at.ledger),
      lnear = Math.min(4, Math.round(s.at.ledger)),
      eta = s.at.ledger / 4;
    const vv = split2(s.at.voucher),
      vnear = Math.min(3, Math.round(s.at.voucher));
    const wv = split2(s.at.wigner),
      wnear = Math.min(2, Math.round(s.at.wigner));
    const sv = split2(s.at.walsh),
      sk = Math.min(sv.k, 4),
      snear = Math.min(4, Math.round(s.at.walsh)),
      alpha = sk >= 4 ? SLICES[4].alpha : lerp(SLICES[sk].alpha, SLICES[Math.min(sk + 1, 4)].alpha, sv.f);
    const rv = split2(s.at.root),
      rnear = Math.min(3, Math.round(s.at.root));
    return {
      ledger: { t: s.at.ledger, f: lv.f, near: lnear, exact: lv.f === 0, st, eta, row: LEDGER[s.psi][lnear], Sx: eta * (2 - eta) * fval(st.cap) },
      voucher: { t: s.at.voucher, f: vv.f, near: vnear, exact: vv.f === 0, v: s.at.voucher / 4, book: BOOKS[vnear][s.tax], tk: s.tax },
      wigner: { t: s.at.wigner, f: wv.f, near: wnear, exact: wv.f === 0, etaA: s.at.wigner / 2, etaB: s.etaB / 2, A: WIGNER[wnear], B: WIGNER[s.etaB] },
      walsh: { t: s.at.walsh, f: sv.f, near: snear, exact: sv.f === 0, alpha, slice: SLICES[snear] },
      root: { t: s.at.root, f: rv.f, near: rnear, exact: rv.f === 0, k: 3 - rnear, kf: 3 - s.at.root, tier: TIERS[3 - rnear], pillar: s.pillar }
    };
  }
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    ledger: { panorama: [-0.58, 0.62], side: [-0.58, 0.2], above: [-0.58, 1.3] },
    voucher: { panorama: [-0.5, 0.7], side: [-0.5, 0.28], above: [-0.5, 1.3] },
    wigner: { panorama: [-0.42, 0.42], side: [0.3, 0.12], above: [-0.42, 1.25] },
    walsh: { panorama: [-0.35, 0.5], side: [-0.35, 0.14], above: [-0.35, 1.25] },
    root: { panorama: [-0.5, 0.4], side: [-0.5, 0.08], above: [-0.5, 1.3] }
  };
  const camFor = (scene, name) => [...(CAMS[scene][name] || CAMS[scene].panorama), 1];
  const START = camFor('ledger', 'panorama');
  const opts = { canvas: $('cv'), yaw: START[0], pitch: START[1], radius: 0.3, wheel: false, onChange: () => paint() };
  const sc = kit.solid(stage, opts);
  if (TRV.still) stage.classList.add('still');
  const basis = (yaw, pitch) => {
    const cy = cs(yaw),
      sy = sin(yaw),
      cp = cs(pitch),
      sp = sin(pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  };
  let cam = basis(START[0], START[1]);
  /** A tube; a translucent one takes a key of its own, because a key keeps the shader it was first drawn with. */
  const tube = (key, pts, color, r, alpha = 1, glow = 0.3) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, r, glow, occlude: false, pick: false, alpha });
  /** A circle as a keyed tube (centre c, unit normal n, radius r, tube radius w): it keeps its buffers from frame to frame. */
  const loop = (key, c, n, r, color, w, alpha = 1, glow = 0.3) => {
    const e1 = unit(cross(n, Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])),
      e2 = cross(n, e1);
    return tube(key, sample(64, (t) => add(c, add(scale(e1, r * cs(TAU * t)), scale(e2, r * sin(TAU * t))))), color, w, alpha, glow);
  };
  /** A horizontal square ring of side s round (x, y) at height z: the ceiling of a ledger column. */
  const square = (key, [x, y], s, z, color, w = 0.006, alpha = 0.85) => {
    const h = s / 2;
    return tube(key, [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z], [x - h, y - h, z]], color, w, alpha, 0.25);
  };
  const surf = (key, f, s, alpha = 1) => alpha > 0.01 && sc.surface(alpha < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: alpha < 0.99 ? alpha : s.alpha == null ? 1 : s.alpha, occlude: alpha >= 0.99 && s.occlude !== false });
  const solid = (key, mesh, s, alpha = 1) => alpha > 0.01 && mesh.faces.length > 0 && sc.poly(alpha < 0.99 ? key + '~' : key, mesh, { edges: P.ink, pick: false, ...s, alpha, occlude: alpha >= 0.99 });
  /** An axis-parallel box over the rectangle w × d centred on (x, y), from z0 to z1. */
  function boxMesh(x, y, w, z0, z1, d = w) {
    const a = w / 2,
      b = d / 2,
      v = [
        [x - a, y - b, z0],
        [x + a, y - b, z0],
        [x + a, y + b, z0],
        [x - a, y + b, z0],
        [x - a, y - b, z1],
        [x + a, y - b, z1],
        [x + a, y + b, z1],
        [x - a, y + b, z1]
      ];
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
  /* the lens weights: the exact lens keeps the ceilings and frames bright, the MODEL lens the clocks and envelopes */
  const weight = () => (state.lens ? { exact: 0.55, model: 1 } : { exact: 1, model: 0.6 });

  /* ---------- card 1: the 64 cells and the double-entry columns ---------- */
  const PITCH = 0.25,
    BAR = 0.2,
    HBAR = 0.95;
  const cellXY = (i, j) => [(j - 3.5) * PITCH, (3.5 - i) * PITCH];
  const COL_T = [1.55, 0.3],
    COL_S = [1.55, 0.72],
    GAUGE = [1.55, 1.14],
    HC = 1.2,
    CW = 0.24;
  /** The 8 × 8 cells of a state at η, drawn at (x0, y0) with pitch, bar width and height scale: the cyan diagonal
      core, and each off-diagonal column split into the coherence share (1 − η)² still in the violet shell (on top)
      and the share η(2 − η) deleted and booked as magenta entropy (from the floor up). */
  function cells(prefix, st, eta, at, pitch, bar, hmax) {
    const gone = eta * (2 - eta),
      mx = Number(st.max),
      diag = [],
      coh = [],
      ev = [];
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const r = abs(Number(st.q[i] * st.q[j])) / mx;
        if (!r) continue;
        const x = at[0] + (j - 3.5) * pitch,
          y = at[1] + (3.5 - i) * pitch,
          h = hmax * r;
        if (i === j) {
          diag.push(boxMesh(x, y, bar, at[2], at[2] + h));
          continue;
        }
        const hv = h * gone;
        if (hv > 1e-4) ev.push(boxMesh(x, y, bar, at[2], at[2] + hv));
        if (h - hv > 1e-4) coh.push(boxMesh(x, y, bar, at[2] + hv, at[2] + h));
      }
    solid(prefix + 'Diag', merge(diag), { color: P.cyan });
    solid(prefix + 'Coh', merge(coh), { color: P.violet });
    solid(prefix + 'Ev', merge(ev), { color: P.magenta });
  }
  function drawLedger(m) {
    const { exact } = weight(),
      lm = m.ledger,
      st = lm.st,
      eta = lm.eta,
      gone = eta * (2 - eta);
    cells('cell', st, eta, [0, 0, 0], PITCH, BAR, HBAR);
    // the 64-cell window: an ink grid on the floor
    for (let k = 0; k <= 8; k++) {
      const u = (k - 4) * PITCH;
      tube('gridX' + k, [[u, -4 * PITCH, 0.003], [u, 4 * PITCH, 0.003]], P.ink, 0.003, 0.4, 0.15);
      tube('gridY' + k, [[-4 * PITCH, u, 0.003], [4 * PITCH, u, 0.003]], P.ink, 0.003, 0.4, 0.15);
    }
    // the double entry: every beat of cyan time Δτ books an equal magenta entry S_Ω; the ink rails stand at 7/8
    const S = gone * fval(st.cap);
    if (S > 1e-4) solid('colT', boxMesh(COL_T[0], COL_T[1], CW, 0, HC * S), { color: P.cyan });
    if (S > 1e-4) solid('colS', boxMesh(COL_S[0], COL_S[1], CW, 0, HC * S), { color: P.magenta });
    for (const [k, at] of [['T', COL_T], ['S', COL_S]]) {
      square('ceil' + k, at, CW + 0.07, HC * 0.875, P.ink, 0.006, 0.5 + 0.4 * exact);
      square('floor' + k, at, CW + 0.07, 0.003, P.ink, 0.005, 0.5);
    }
    // the gauge of η: an ink post with five ticks
    tube('gauge', [[GAUGE[0], GAUGE[1], 0], [GAUGE[0], GAUGE[1], HC]], P.ink, 0.008, 0.8, 0.2);
    range(5).forEach((k) => loop('gTick' + k, [GAUGE[0], GAUGE[1], (HC * k) / 4], [0, 0, 1], 0.055, P.ink, 0.005, 0.7, 0.2));
  }

  /* ---------- card 2: the well, the two ledgers, the voucher and the tax ---------- */
  const WELL = [-0.5, -0.45, 0],
    WR = 0.82,
    WH = 0.5,
    HV = 0.9;
  const WTOP = add(WELL, [0, 0, 0.25]);
  const PB = add(WTOP, scale([1, 1, 1], 1.15));
  const LOWER = [-1.85, -0.35];
  const wellZ = (r) => -WH * Math.max(0, 1 - (r / WR) ** 2) ** 2;
  /** The particle on the axis of the well: at the bottom for S = 7/8, out over the rim as S falls to 0. */
  const particleAt = (S) => [WELL[0], WELL[1], -WH + (WH + 0.3) * (1 - S / 0.875) + 0.07];
  const TAX0 = add(PB, [0.5, -0.05, 0.035]),
    TAX1 = add(PB, [1.15, -0.5, -0.4]);
  function drawVoucher(m) {
    const { exact } = weight(),
      vm = m.voucher,
      v = vm.v,
      tau = fval(TAXES[vm.tk]),
      lower = 0.875 - v,
      upper = v + tau;
    surf('well', (u, a) => [WELL[0] + u * WR * cs(a), WELL[1] + u * WR * sin(a), wellZ(u * WR)], { u: [0, 1], v: [0, TAU], nu: 18, nv: 48, color: P.violet, grid: { every: [3, 6], color: P.ink, alpha: 0.4 } });
    loop('wellRim', WELL, [0, 0, 1], WR, P.ink, 0.006, 0.75, 0.2);
    // the lower ledger: its entropy 7/8 − v, cyan once the voucher has lowered it
    if (lower > 1e-4) solid('lowerS', boxMesh(LOWER[0], LOWER[1], 0.26, 0, HV * lower), { color: P.cyan });
    square('lowerCap', LOWER, 0.33, HV * 0.875, P.ink, 0.006, 0.5 + 0.4 * exact);
    square('lowerFloor', LOWER, 0.33, 0.003, P.ink, 0.005, 0.5);
    // the upper tier: a violet slab, its magenta debit v (principal) + τ (tax) split by an ink rail, the fund left cyan
    solid('slab', boxMesh(PB[0], PB[1], 0.95, PB[2], PB[2] + 0.07), { color: P.violet });
    const z0 = PB[2] + 0.07,
      zv = z0 + HV * v,
      zt = zv + HV * tau;
    if (v > 1e-4) solid('upperV', boxMesh(PB[0], PB[1], 0.28, z0, zv), { color: P.magenta });
    solid('upperT', boxMesh(PB[0], PB[1], 0.28, zv, zt), { color: P.magenta });
    if (v > 1e-4) square('upperSplit', PB, 0.31, zv, P.ink, 0.006, 0.9);
    if (upper < 0.875 - 1e-4) solid('upperF', boxMesh(PB[0], PB[1], 0.28, zt, z0 + HV * 0.875), { color: P.cyan });
    square('upperCap', PB, 0.35, z0 + HV * 0.875, P.ink, 0.007, 0.55 + 0.4 * exact);
    // the voucher path along [1:1:1], with one cyan token for each quarter handed down
    tube('path', [PB, WTOP], P.ink, 0.004, 0.6, 0.2);
    const tokens = Math.round(4 * v + 1e-9);
    solid('tokens', merge(range(tokens).map((j) => {
      const p = mix(PB, WTOP, (j + 1) / (tokens + 1));
      return boxMesh(p[0], p[1], 0.1, p[2] - 0.05, p[2] + 0.05);
    })), { color: P.cyan });
    // the throat tax: magenta units leaving the upper tier
    tube('taxPath', [TAX0, TAX1], P.magenta, 0.004, 0.7, 0.3);
    const T = Math.round(16 * tau);
    solid('tax', merge(range(T).map((j) => {
      const p = mix(TAX0, TAX1, (j + 1) / (T + 1));
      return boxMesh(p[0], p[1], 0.055, p[2] - 0.0275, p[2] + 0.0275);
    })), { color: P.magenta });
  }

  /* ---------- card 3: nested bubbles ---------- */
  const WO = [0, 0, 0.75],
    RIN = 0.72,
    ROUT = 1.5,
    COL_A = [0.98, -0.1],
    COL_B = [-2.05, -0.2],
    HA = 0.7,
    BRANCH_R = 1.12,
    BRANCH_Z = 0.42;
  const zA0 = WO[2] - 0.62;
  const branchAt = (j) => [WO[0] + BRANCH_R * cs((TAU * j) / 8 + 0.2), WO[1] + BRANCH_R * sin((TAU * j) / 8 + 0.2), WO[2] + BRANCH_Z];
  function drawWigner(m) {
    const { model } = weight(),
      w = m.wigner,
      sA = w.etaA * (2 - w.etaA) * 0.875,
      sB = w.etaB * (2 - w.etaB) * 0.875,
      keepB = (1 - w.etaB) ** 2;
    // the friend's view of the system: the 64 cells of [1⁸] at η_A, inside the inner bubble
    cells('inner', STATES[0], w.etaA, [WO[0], WO[1], WO[2] - 0.38], 0.1, 0.08, 0.4);
    sc.glass('innerGlass', WO, RIN, { color: P.magenta, alpha: 0.08, rim: 0.45 });
    sc.glass('outerGlass', WO, ROUT, { color: P.cyan, alpha: 0.05, rim: 0.35 + 0.1 * model });
    // the friend's ledger and clock, between the bubbles
    if (sA > 1e-4) solid('colA', boxMesh(COL_A[0], COL_A[1], 0.2, zA0, zA0 + HA * sA), { color: P.magenta });
    square('capA', COL_A, 0.27, zA0 + HA * 0.875, P.ink, 0.006, 0.75);
    square('floorA', COL_A, 0.27, zA0 + 0.003, P.ink, 0.005, 0.5);
    // the eight joint branches the outer observer keeps, and the coherence between them (violet share (1 − η_B)², the
    // deleted share magenta)
    solid('branches', merge(range(8).map((j) => {
      const p = branchAt(j);
      return boxMesh(p[0], p[1], 0.1, p[2] - 0.05, p[2] + 0.05);
    })), { color: P.cyan });
    range(8).forEach((j) => {
      const a0 = (TAU * j) / 8 + 0.2,
        a1 = (TAU * (j + 1)) / 8 + 0.2,
        am = lerp(a0, a1, keepB),
        arc = (u0, u1) => sample(12, (t) => [WO[0] + BRANCH_R * cs(lerp(u0, u1, t)), WO[1] + BRANCH_R * sin(lerp(u0, u1, t)), WO[2] + BRANCH_Z]);
      if (keepB > 1e-3) tube('arcV' + j, arc(a0 + 0.07, Math.max(a0 + 0.07, am)), P.violet, 0.012, 1, 0.45);
      if (keepB < 1 - 1e-3) tube('arcM' + j, arc(Math.min(am, a1 - 0.07), a1 - 0.07), P.magenta, 0.012, 1, 0.35);
    });
    // the outer observer's ledger, outside both bubbles
    if (sB > 1e-4) solid('colB', boxMesh(COL_B[0], COL_B[1], 0.2, 0, HA * sB), { color: P.magenta });
    square('capB', COL_B, 0.27, HA * 0.875, P.ink, 0.006, 0.75);
    square('floorB', COL_B, 0.27, 0.003, P.ink, 0.005, 0.5);
  }

  /* ---------- card 4: the ontic state between two slices ---------- */
  const QC = [0, 0, 0.6],
    QH = 0.26,
    ST1 = [1.5, 0, 0],
    ST2 = [-1.5, 0, 0],
    LED1 = [2.45, 0],
    LED2 = [-2.45, 0],
    DISC_Z = 1.42,
    DISC_R = 0.44,
    HP = 0.75,
    HL = 0.9;
  /** The vertex of basis state x on the cube: bit 0 along x, bit 1 along y, bit 2 along z (e₀ at the −, −, − corner). */
  const vertexAt = (x) => add(QC, [(x & 1 ? 1 : -1) * QH, (x & 2 ? 1 : -1) * QH, (x & 4 ? 1 : -1) * QH]);
  /** The disc of a slice turned by α about the x axis (the axis towards the state): normal and the in-plane direction. */
  const discAxes = (alpha) => ({ n: [0, sin(alpha), cs(alpha)], e2: [0, -cs(alpha), sin(alpha)] });
  const discCentre = (st) => [st[0], st[1], DISC_Z];
  const handleOnDisc = (alpha) => add(discCentre(ST2), scale(discAxes(alpha).e2, DISC_R + 0.04));
  /** Probabilities of e₀ in the slice turned by α on the Bloch sphere: per bit cos²(α/2) or sin²(α/2). */
  const sliceProbs = (alpha) => {
    const c2 = cs(alpha / 2) ** 2,
      s2 = sin(alpha / 2) ** 2;
    return range(8).map((x) => [1, 2, 4].reduce((t, b) => t * (x & b ? s2 : c2), 1));
  };
  /** A slice station in its colour (cyan O₁, magenta O₂): plate, the probabilities it reads, its ledger, its disc. */
  function drawStation(prefix, st, led, probs, alpha, colour) {
    const pmax = Math.max(...probs);
    solid(prefix + 'Plate', boxMesh(st[0], st[1], 1.3, -0.05, 0, 0.38), { color: colour });
    solid(prefix + 'Bars', merge(probs.map((p, x) => (p / pmax > 1e-3 ? boxMesh(st[0] + (x - 3.5) * 0.155, st[1], 0.11, 0, (HP * p) / pmax) : null)).filter(Boolean)), { color: colour });
    // the ledger: S = Δτ at the bottom (magenta), the purity Σp² left on top (violet), together 1
    const pur = probs.reduce((t, p) => t + p * p, 0),
      S = 1 - pur;
    if (S > 1e-4) solid(prefix + 'S', boxMesh(led[0], led[1], 0.22, 0, HL * S), { color: P.magenta });
    solid(prefix + 'Pur', boxMesh(led[0], led[1], 0.22, HL * S, HL), { color: P.violet });
    square(prefix + 'Cap', led, 0.29, HL * 0.875, P.ink, 0.006, 0.8);
    // the disc of the slice and its axis (violet), and the ray from the state
    const { n } = discAxes(alpha),
      c = discCentre(st),
      e1 = [1, 0, 0],
      e2 = discAxes(alpha).e2;
    surf(prefix + 'Disc', (u, a) => add(c, add(scale(e1, u * DISC_R * cs(a)), scale(e2, u * DISC_R * sin(a)))), { u: [0, 1], v: [0, TAU], nu: 4, nv: 40, color: colour, grid: { every: [2, 5], color: P.ink, alpha: 0.4 } }, 0.42);
    tube(prefix + 'Rim', sample(48, (t) => add(c, add(scale(e1, DISC_R * cs(TAU * t)), scale(e2, DISC_R * sin(TAU * t))))), P.ink, 0.006, 0.8, 0.2);
    tube(prefix + 'Axis', [c, add(c, scale(n, 0.42))], P.violet, 0.012, 1, 0.45);
    tube(prefix + 'Ray', [vertexAt(0), c], P.ink, 0.004, 0.55, 0.2);
  }
  function drawWalsh(m) {
    const wm = m.walsh;
    // the ontic state: e₀ on the cube of three bits
    for (let x = 0; x < 8; x++)
      for (const b of [1, 2, 4])
        if (!(x & b)) tube('edge' + x + '-' + b, [vertexAt(x), vertexAt(x | b)], P.ink, 0.006, 0.7, 0.2);
    solid('vertices', merge(range(7).map((k) => {
      const p = vertexAt(k + 1);
      return boxMesh(p[0], p[1], 0.07, p[2] - 0.035, p[2] + 0.035);
    })), { color: P.ink });
    const e0 = vertexAt(0);
    solid('e0', boxMesh(e0[0], e0[1], 0.17, e0[2] - 0.085, e0[2] + 0.085), { color: P.cyan });
    drawStation('o1', ST1, LED1, sliceProbs(0), 0, P.cyan);
    drawStation('o2', ST2, LED2, sliceProbs(wm.alpha), wm.alpha, P.magenta);
    // the arc the handle travels: from the front edge of the disc (cos α = 1) over to its top (cos α = 0)
    tube('turnArc', sample(24, (t) => handleOnDisc((t * PI) / 2)), P.ink, 0.004, 0.45, 0.2);
  }

  /* ---------- card 5: the ledger tree ---------- */
  const TZ = [2.25, 1.5, 0.75, 0],
    TR = [0, 0.5, 0.92, 1.32],
    TW = [0.3, 0.24, 0.2, 0.17],
    HR = 0.6,
    PHI0 = -0.95;
  const FUNNEL_R = 0.72;
  const funnelZ = (r) => TZ[0] + 0.62 * Math.max(0, (r - 0.1) / (FUNNEL_R - 0.1)) ** 1.5;
  const nodeAt = (k, j) => (k === 0 ? [0, 0, TZ[0]] : [TR[k] * cs(PHI0 + (TAU * (j + 0.5)) / 2 ** k), TR[k] * sin(PHI0 + (TAU * (j + 0.5)) / 2 ** k), TZ[k]]);
  /** The colour of a pillar's column. */
  const pillarColour = (p) => [P.cyan, P.magenta, P.cyan, P.cyan][p];
  const nodeTop = (k, p) => {
    const t = TIERS[k],
      h = p === 1 ? HR : HR * fval(PILLARS[p].of(t));
    return TZ[k] + Math.max(h, 0.02);
  };
  function drawRoot(m) {
    const { model } = weight(),
      rm = m.root,
      p = rm.pillar;
    const main = [],
      cap = [],
      flat = [];
    for (let k = 0; k < 4; k++) {
      const t = TIERS[k],
        val = fval(PILLARS[p].of(t)),
        w = TW[k];
      for (let j = 0; j < 2 ** k; j++) {
        const [x, y, z] = nodeAt(k, j);
        if (val > 1e-4) main.push(boxMesh(x, y, w, z, z + HR * val));
        if (p === 1) cap.push(boxMesh(x, y, w, z + HR * val, z + HR));
        if (p === 3 || (val <= 1e-4 && p !== 1)) flat.push(boxMesh(x + (p === 3 ? w * 0.95 : 0), y, w * 0.9, z, z + 0.02));
        if (k > 0) {
          const parent = nodeAt(k - 1, j >> 1);
          tube('branch' + k + '-' + j, [[x, y, nodeTop(k, p)], parent], P.cyan, 0.006, 0.7, 0.3);
        }
      }
      // the envelope of tier k: an outer observer round it; the root has none
      if (k > 0) loop('env' + k, [0, 0, TZ[k] + 0.01], [0, 0, 1], TR[k] + 0.3, P.ink, 0.005, 0.35 + 0.3 * model, 0.2);
    }
    solid('pillarMain', merge(main), { color: pillarColour(p) });
    solid('pillarCap', merge(cap), { color: P.violet });
    solid('pillarFlat', merge(flat), { color: p === 3 ? P.magenta : pillarColour(p) });
    // the root θ*: a violet funnel opening upward from the root, with a ring at radius 0.6 θ*
    surf('funnel', (u, a) => {
      const r = lerp(0.1, FUNNEL_R, u);
      return [r * cs(a), r * sin(a), funnelZ(r)];
    }, { u: [0, 1], v: [0, TAU], nu: 10, nv: 48, color: P.violet, grid: { every: [2, 6], color: P.ink, alpha: 0.45 } }, 0.3);
    loop('thetaRing', [0, 0, funnelZ(0.6 * DOTTIE)], [0, 0, 1], 0.6 * DOTTIE, P.violet, 0.01, 1, 0.5);
    // the tier on the rail: its envelope in amber (the root: a small amber ring round its column)
    const k = rm.k;
    loop('tierHalo', [0, 0, TZ[k] + 0.012], [0, 0, 1], k ? TR[k] + 0.3 : 0.3, P.amber, 0.008, 1, 0.5);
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
  const rim = (c, r, n = 24, z = 0) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sin((TAU * k) / n), z]));
  const ball = (c, r) => [add(c, scale(cam.R, r)), add(c, scale(cam.R, -r)), add(c, scale(cam.U, r)), add(c, scale(cam.U, -r))];
  const corners = (x0, x1, y0, y1, z0, z1) => [x0, x1].flatMap((x) => [y0, y1].flatMap((y) => [[x, y, z0], [x, y, z1]]));
  const EXTENT = {
    ledger: () => grow(around([...corners(-1.0, 1.0, -1.0, 1.0, 0, HBAR), ...corners(1.4, 1.7, 0.15, 1.3, 0, HC + 0.12)]), 0.06),
    voucher: () => grow(around([...rim(WELL, WR, 24, 0), add(WELL, [0, 0, -WH]), ...corners(LOWER[0] - 0.2, LOWER[0] + 0.2, LOWER[1] - 0.2, LOWER[1] + 0.2, 0, HV + 0.05), ...corners(PB[0] - 0.5, PB[0] + 0.5, PB[1] - 0.5, PB[1] + 0.5, PB[2], PB[2] + 0.07 + HV * 1.02), TAX1]), 0.08),
    wigner: () => grow(around([...ball(WO, ROUT), ...corners(COL_B[0] - 0.15, COL_B[0] + 0.15, COL_B[1] - 0.15, COL_B[1] + 0.15, 0, HA)]), 0.06),
    walsh: () => grow(around([...corners(-2.6, 2.6, -0.25, 0.25, -0.05, 1.0), ...ball(discCentre(ST1), DISC_R + 0.08), ...ball(discCentre(ST2), DISC_R + 0.08), ...corners(-0.3, 0.3, -0.3, 0.3, 0.3, 0.9)]), 0.06),
    root: () => grow(around([...rim([0, 0, 0], TR[3] + 0.32, 24, 0), ...rim([0, 0, 0], TR[3] + 0.32, 12, HR), [0, 0, TZ[0] + HR + 0.05], ...rim([0, 0, funnelZ(FUNNEL_R)], FUNNEL_R, 12)]), 0.08)
  };
  /* the room of the title: while a card, a lens and a size last, a line that gets shorter gives none of it back, so that
     the picture keeps its place under a drag */
  const title = { key: '', top: 0 };
  /* pixels kept free between the title and the picture for the labels that stand over its top (card 4: O₂ over its
     disc, whose rim is the top of the frame, and over the handle when the slice has turned to H₈); the same at every
     stop, so the frame does not move with the rail. The cover has no labels */
  const LABEL_ROOM = { walsh: 30 };
  let dragging = null;
  function fit() {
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
    const top = title.top + (TRV.thumbMode ? 0 : LABEL_ROOM[state.scene] || 0);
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
    ledger: [
      ['复式熵账', 'Double-entry ledger'],
      ['退相干的时钟', 'The clock of decoherence']
    ],
    voucher: [
      ['能量券账目', 'Voucher books'],
      ['θ* 能量券与喉道税', 'θ* voucher and throat tax']
    ],
    wigner: [
      ['两层包络的账', 'Books of two envelopes'],
      ['维格纳之友', "Wigner's friend"]
    ],
    walsh: [
      ['两个切面', 'Two slices'],
      ['正交基相对性', 'Basis relativity']
    ],
    root: [
      ['账树四层', 'Four tiers of the tree'],
      ['根 θ* 与四柱', 'Root θ* and four pillars']
    ]
  };
  const pillarName = (p) => L(...PILLARS[p].name);
  function bigline(m) {
    const s = state.scene;
    const key = {
      ledger: () => (m.ledger.exact ? `S<sub>Ω</sub> = ${fstr(m.ledger.row.S)}` : `S<sub>Ω</sub> ${approx(m.ledger.Sx, 3)}`),
      voucher: () => `S = 7/8 − ${V_TEXT[m.voucher.near]} = ${fstr(m.voucher.book.lower1)}`,
      wigner: () => `S<sub>A</sub> = ${fstr(m.wigner.A.S)} · S<sub>B</sub> = ${fstr(m.wigner.B.S)}`,
      walsh: () => `S₁ = 0 · S₂ ${short(m.walsh.slice.S)}`,
      root: () => `k = ${m.root.k} · ${pillarName(m.root.pillar)} = ${fstr(PILLARS[m.root.pillar].of(m.root.tier))}`
    };
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${key[s]()}</span>`;
  }
  function subline(m) {
    const lens = state.lens;
    switch (state.scene) {
      case 'ledger': {
        const lm = m.ledger,
          st = lm.st,
          row = lm.row;
        if (!lm.exact) return L('η 在两档之间：每一格的紫色一段按 (1 − η)² 缩短，品红一段按 η(2 − η) 长高。', 'η between two stops: the violet part of each cell shrinks by (1 − η)², the magenta part grows by η(2 − η).');
        if (st.coherent === 0) return L(`ψ = ${st.text} 没有相干可删：S<sub>Ω</sub> 始终是 0，Tr ρ² = 1。`, `ψ = ${st.text} has no coherence to delete: S<sub>Ω</sub> stays 0 and Tr ρ² = 1.`);
        return lens
          ? L(`时钟走了 Δτ = S<sub>Ω</sub> = ${fstr(row.S)}：对角 ${fstr(st.diag)} 是时钟内核，${st.coherent} 格相干里有 ${fstr(row.evicted)} 格的量记进了熵账。`, `The clock has run Δτ = S<sub>Ω</sub> = ${fstr(row.S)}: the diagonal ${fstr(st.diag)} is the clock core, and ${fstr(row.evicted)} cells' worth of the ${st.coherent} coherent cells is booked on the ledger.`)
          : L(`ψ = ${st.text}，η = ${ETA_TEXT[lm.near]}：S<sub>Ω</sub> = η(2 − η)·${fstr(st.cap)} = ${fstr(row.S)}，Tr ρ² = ${fstr(row.purity)}，两者之和为 1。`, `ψ = ${st.text}, η = ${ETA_TEXT[lm.near]}: S<sub>Ω</sub> = η(2 − η)·${fstr(st.cap)} = ${fstr(row.S)}, Tr ρ² = ${fstr(row.purity)}, and the two add to 1.`);
      }
      case 'voucher': {
        const b = m.voucher.book;
        if (b.over) return L(`上层要记 v + τ = ${fstr(b.v)} + ${fstr(b.tau)} = ${fstr(b.upper)} > 7/8：八维态的熵不能超过 7/8，这张券兑付不了（反事实）。`, `The upper tier would book v + τ = ${fstr(b.v)} + ${fstr(b.tau)} = ${fstr(b.upper)} > 7/8: no state in eight dimensions has entropy above 7/8, so this voucher cannot clear (counterfactual).`);
        return lens
          ? L(`券把粒子从阱里举高：下层 ${fstr(b.lower1)}，上层付 ${fstr(b.v)} 另交喉道税 ${fstr(b.tau)}，总熵多出 ${fstr(b.dS)}。`, `The voucher lifts the particle up the well: the lower tier keeps ${fstr(b.lower1)}, the upper tier pays ${fstr(b.v)} plus the throat tax ${fstr(b.tau)}, and the total entropy gains ${fstr(b.dS)}.`)
          : L(`上层记 v + τ = ${fstr(b.v)} + ${fstr(b.tau)} = ${fstr(b.upper)}；券 v − v = 0，ΔS = +τ = ${fstr(b.dS)} > 0。`, `The upper tier books v + τ = ${fstr(b.v)} + ${fstr(b.tau)} = ${fstr(b.upper)}; the voucher v − v = 0, ΔS = +τ = ${fstr(b.dS)} > 0.`);
      }
      case 'wigner': {
        const A = m.wigner.A,
          Bw = m.wigner.B;
        return lens
          ? L(`朋友 O<sub>A</sub> 在房间里看到结果，钟走了 ${fstr(A.dtau)}；把房间整个包住的 O<sub>B</sub> 的钟走了 ${fstr(Bw.dtau)}。`, `The friend O<sub>A</sub> sees an outcome in the room, and the clock of the friend runs ${fstr(A.dtau)}; the clock of O<sub>B</sub>, wrapping the whole room, runs ${fstr(Bw.dtau)}.`)
          : L(`O<sub>A</sub> 的账 (S, Δτ) = (${fstr(A.S)}, ${fstr(A.dtau)})，O<sub>B</sub> 的账 (${fstr(Bw.S)}, ${fstr(Bw.dtau)})，Tr ρ<sub>AB</sub>² = ${fstr(Bw.purity)}。`, `O<sub>A</sub> books (S, Δτ) = (${fstr(A.S)}, ${fstr(A.dtau)}), O<sub>B</sub> books (${fstr(Bw.S)}, ${fstr(Bw.dtau)}), Tr ρ<sub>AB</sub>² = ${fstr(Bw.purity)}.`);
      }
      case 'walsh': {
        const sl = m.walsh.slice;
        if (!m.walsh.exact) return L('切面在两站之间转动：O₂ 读到的概率随转角连续摊开。', 'The slice turns between two stops: the probabilities O₂ reads spread out with the angle.');
        return sl.isH8
          ? L(`同一个 ψ = e₀：O₁ 读 S₁ = 0；O₂ 转到 H₈ 切面，H₈ψ = (1, …, 1)，读 S₂ = ${fstr(sl.S)}。`, `The same ψ = e₀: O₁ reads S₁ = 0; O₂ turned to the H₈ slice, H₈ψ = (1, …, 1), reads S₂ = ${fstr(sl.S)}.`)
          : L(`cos α = ${COS_TEXT[m.walsh.near]}，切面 R(${sl.a}, ${sl.b})：O₂ 读 S₂ = ${fstr(sl.S)}，O₁ 仍是 0。`, `cos α = ${COS_TEXT[m.walsh.near]}, slice R(${sl.a}, ${sl.b}): O₂ reads S₂ = ${fstr(sl.S)}, and O₁ still 0.`);
      }
      default: {
        const t = m.root.tier,
          p = m.root.pillar;
        const tail = [
          L(`第 ${t.k} 层的钟走了 Δτ = ${fstr(t.tau)}`, `tier ${t.k} has run Δτ = ${fstr(t.tau)}`),
          L(`第 ${t.k} 层 S<sub>Ω</sub> = ${fstr(t.S)}，剩下的纯度 ${fstr(t.purity)}，两者之和为 1`, `tier ${t.k}: S<sub>Ω</sub> = ${fstr(t.S)} and the purity ${fstr(t.purity)} add to 1`),
          L(`第 ${t.k} 层还能发出的券 E = 7/8 − S = ${fstr(t.E)}`, `tier ${t.k} can still issue E = 7/8 − S = ${fstr(t.E)}`),
          L(`第 ${t.k} 层：计算基切面 S = ${fstr(t.dual.z)}，H 切面 S = 0，两边 Tr ρ² 合起来都是 1`, `tier ${t.k}: the computational slice reads S = ${fstr(t.dual.z)}, the H slice S = 0, and Tr ρ² of the whole state is 1 in both`)
        ][p];
        return t.k === 0 ? L(`根：没有更外层的观察者，S = 0；θ* ${approx(DOTTIE, 6)}，κ* = ${fstr(KSTAR)}；${tail}。`, `The root: no outer observer, S = 0; θ* ${approx(DOTTIE, 6)}, κ* = ${fstr(KSTAR)}; ${tail}.`) : L(`${tail}。`, `${tail[0].toUpperCase()}${tail.slice(1)}.`);
      }
    }
  }
  function legendItems() {
    switch (state.scene) {
      case 'ledger':
        return [
          ['cy', L('对角记忆核 · 时间 Δτ', 'diagonal core · time Δτ')],
          ['vi', L('相干外壳', 'coherence shell')],
          ['mg', L('删去的相干 · 熵 S<sub>Ω</sub>', 'deleted · entropy S<sub>Ω</sub>')],
          ['am', L('当前 η', 'current η')]
        ];
      case 'voucher':
        return [
          ['cy', L('能量凭证 v · 下层 S′', 'vouchers v · lower S′')],
          ['mg', L('上层记账 v + τ · 税', 'upper debit v + τ · tax')],
          ['vi', L('母注意力层 · 阱', 'parent tier · well')],
          ['am', L('无腿球', 'legless ball')]
        ];
      case 'wigner':
        return [
          ['cy', L('外层相干包络 · 联合分支', 'outer coherent envelope · branches')],
          ['mg', L('朋友腔体 · 熵账', 'friend chamber · ledgers')],
          ['vi', L('仍握着的相干', 'coherence still held')],
          ['am', L('当前 η<sub>A</sub>', 'current η<sub>A</sub>')]
        ];
      case 'walsh':
        return [
          ['cy', L('计算基切面 O₁ · e₀', 'basis slice O₁ · e₀')],
          ['mg', L('H₈ 切面 O₂ · 熵 S', 'H₈ slice O₂ · entropy S')],
          ['vi', L('转轴 · 剩下的纯度', 'axes · purity left')],
          ['am', L('基底手柄', 'basis handle')]
        ];
      default:
        return [
          [state.pillar === 1 ? 'mg' : 'cy', pillarName(state.pillar)],
          ['vi', L('θ* 漏斗', 'θ* funnel')],
          ['ik', L('层的包络', 'tier envelopes')],
          ['am', L('当前层', 'current tier')]
        ];
    }
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    switch (state.scene) {
      case 'ledger':
        return {
          long: [
            '六十四格是 ρ = ψψᵀ/Σψ²：青色的 8 格对角是记忆核，紫色的 56 格是相干外壳。η 往上走，每一格相干就有 η(2 − η) 的份额被删去、从下往上变成品红，柱高不变；右边青色的时间柱 Δτ 与品红的熵柱一样高：时间每走一拍，熵账就核销等量的一笔。',
            'The sixty-four cells are ρ = ψψᵀ/Σψ²: the 8 cyan diagonal cells are the memory core, the 56 violet cells the coherence shell. As η rises, a share η(2 − η) of every coherent cell is deleted and turns magenta from the floor up while the column keeps its height; on the right the cyan time column Δτ stands as high as the magenta entropy column: every beat of time books an equal entry of entropy.'
          ],
          fig: ['外壳删去多少（紫变品红），时间就走多少：青柱与品红柱一样高。', 'As much of the shell is deleted (violet turning magenta) as time runs: the cyan and magenta columns stand equal.']
        };
      case 'voucher':
        return {
          long: [
            '紫色的母层沿 [1:1:1] 把青色的券一枚一枚交给下层：下层的熵（青柱）从 7/8 降到 7/8 − v，无腿球被举出阱；母层的品红账记下本金 v 与喉道税 τ。券收付相抵，总熵只多出 τ。',
            'The violet parent tier hands the cyan vouchers down along [1:1:1] one by one: the entropy of the lower tier (cyan column) falls from 7/8 to 7/8 − v and the legless ball is lifted out of the well; the magenta ledger of the parent books the principal v and the throat tax τ. The vouchers balance, and the total entropy gains only τ.'
          ],
          fig: ['券举起无腿球：下层 7/8 − v，上层 v + τ，总熵多出 τ。', 'The voucher lifts the legless ball: the lower tier 7/8 − v, the upper v + τ, the total gains τ.']
        };
      case 'wigner':
        return {
          long: [
            '品红的内层腔体里，朋友 A 对系统的记录把六十四格的相干删成品红，A 的账与钟都走到 7/8。青色的外层包络把 A 和系统整个包住，B 看到的是八条联合分支和它们之间仍然完整的紫色相干：B 的账与钟都是 0。',
            'In the magenta inner chamber the record of the friend A turns the coherence of the sixty-four cells magenta, and both the ledger and the clock of A reach 7/8. The cyan outer envelope wraps A and the system whole, and B sees eight joint branches with their violet coherence intact: the ledger and the clock of B read 0.'
          ],
          fig: ['朋友 A 的账走到 7/8，包住房间的 B 仍是 0：同一事件，两本账。', 'The friend A books 7/8 while B, wrapping the room, still books 0: one event, two ledgers.']
        };
      case 'walsh':
        return {
          long: [
            '中间是同一个本体态 e₀。右边青色的 O₁ 用计算基去切：只有一根柱，熵账为 0。左边品红的 O₂ 把切面盘转到 cos α = 0，那正是整数矩阵 H₈：八根柱一样高，熵账 7/8，再作用一次 H₈ 回到 8e₀，全程不需要 √2。',
            'In the middle is one ontic state e₀. The cyan O₁ on the right slices it in the computational basis: one column, an empty ledger. The magenta O₂ on the left turns its disc to cos α = 0, which is the integer matrix H₈: eight equal columns and a ledger of 7/8, and one more H₈ returns 8e₀, with no √2 anywhere.'
          ],
          fig: ['同一个 e₀：青色的计算基切面读 0，品红的 H₈ 切面读 7/8。', 'One e₀: the cyan basis slice reads 0, the magenta H₈ slice reads 7/8.']
        };
      default:
        return {
          long: [
            '账树从八片叶子往上收进紫色的 θ* 漏斗：每一层只读三个比特中的几个，层越低熵账越满，青色的枝是向下发放的能量凭证。根上没有更外层的观察者，熵为 0，凭证余额最多。用四柱切换时间、熵、能量凭证与对偶读数。',
            'The ledger tree gathers from eight leaves up into the violet θ* funnel: each tier reads some of the three bits, the lower the tier the fuller its ledger, and the cyan branches carry the vouchers down. The root has no outer observer, entropy 0 and the largest voucher fund. The four pillars switch between time, entropy, the energy voucher and the dual readings.'
          ],
          fig: ['越往根上熵越少、凭证越多；根上没有外层观察者。', 'Towards the root the entropy falls and the voucher fund grows; the root has no outer observer.']
        };
    }
  }
  const kept = (html) => html.replace(/(?:&lt;|[=≈≥≤<>]) [−+]?\d[\d./]*(?:×10)?[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]*/g, '<span class="nb">$&</span>').replace(/‖|ℚ/g, '<span class="nm">$&</span>');
  const ACTS = {
    ledger: ['下一档 η', 'Next η'],
    voucher: ['加一张券', 'Add a voucher'],
    wigner: ['朋友再记一次', 'Friend records more'],
    walsh: ['再转一档', 'Turn the slice'],
    root: ['上一层', 'Up one tier']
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
      ledger: ['S<sub>Ω</sub>', m.ledger.exact ? fstr(m.ledger.row.S) : '≈ ' + kit.fix(m.ledger.Sx, 2)],
      voucher: ['ΔS', '+' + fstr(m.voucher.book.dS)],
      wigner: ['S<sub>A</sub> | S<sub>B</sub>', `${fstr(m.wigner.A.S)} | ${fstr(m.wigner.B.S)}`],
      walsh: ['S₂', short(m.walsh.slice.S, 2).replace('= ', '')],
      root: [L('层', 'Tier'), `k = ${m.root.k}`]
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
  /* the current point (the amber bead) keeps a square of half-side HALO pixels free of labels, on a live page (its
     handle button is 30 px wide) as in a still (its amber ring has radius 11 px); a label beside it starts HALO + 6
     pixels from its centre */
  const HALO = 18,
    BESIDE = HALO + 6;
  /** The corners of the stage rectangle centred on (x, y) with half-sides hw, hh: a body, or a box for fitLabels. */
  const rectBody = (x, y, hw, hh) => [[x - hw, y - hh], [x + hw, y - hh], [x + hw, y + hh], [x - hw, y + hh]];
  const haloBody = (q) => rectBody(q[0], q[1], HALO, HALO);
  const proj = (pts) => pts.map((v) => sc.p(v));
  /** How high (up) or how low (down) on the screen any of the bodies reaches over the columns x0 … x1. A body is a
      list of stage points standing for their convex hull: each segment between two of them, cut to the columns,
      offers its two ends, and the hull reaches no further than the segments do. */
  function reach(bodies, x0, x1, up) {
    let y = up ? Infinity : -Infinity;
    const take = (v) => {
      y = up ? Math.min(y, v) : Math.max(y, v);
    };
    for (const pts of bodies)
      for (let i = 0; i < pts.length; i++)
        for (let j = i; j < pts.length; j++) {
          const [a, b] = pts[i][0] <= pts[j][0] ? [pts[i], pts[j]] : [pts[j], pts[i]],
            lo = Math.max(a[0], x0),
            hi = Math.min(b[0], x1);
          if (lo > hi) continue;
          if (b[0] - a[0] < 1e-9) {
            take(a[1]);
            take(b[1]);
          } else for (const x of [lo, hi]) take(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]));
        }
    return y;
  }
  /** Labels side by side in one row ([key, html, cls] each, left to right, 8 px apart), the row centred at stage x
      `cx` (slid to stay 6 px inside the stage) and standing `gap` pixels clear of the bodies, over them (dir = −1) or
      under them (dir = +1); at stage y `y` if nothing lies over or under it. Returns the box of the row, a body for
      the next one. */
  function clearRow(labels, cx, y, bodies, dir, gap = 6) {
    const sizes = labels.map(([key, html, cls]) => {
      sc.tag(key, [cx, y], html, `${cls} k-${key}`, { screen: true, occlude: false });
      const el = stage.querySelector(`.tags .tag.k-${key}`);
      return el ? el.getBoundingClientRect() : { width: 60, height: 18 };
    });
    const w = sizes.reduce((s, r) => s + r.width, 0) + 8 * (labels.length - 1),
      h = Math.max(...sizes.map((r) => r.height)),
      x = clamp(cx, 6 + w / 2, stage.clientWidth - 6 - w / 2),
      edge = reach(bodies, x - w / 2 - 2, x + w / 2 + 2, dir < 0),
      yc = Number.isFinite(edge) ? edge + dir * (gap + h / 2) : y;
    let left = x - w / 2;
    labels.forEach(([key, html, cls], k) => {
      sc.tag(key, [left + sizes[k].width / 2, yc], html, `${cls} k-${key}`, { screen: true, occlude: false });
      left += sizes[k].width + 8;
    });
    return rectBody(x, yc, w / 2, h / 2);
  }
  function tags(m, here) {
    if (TRV.thumbMode) return;
    const s = state.scene;
    if (s === 'ledger') {
      const lm = m.ledger,
        row = lm.row,
        st = lm.st;
      // what the labels keep clear of: the hull of the 64 columns, the two ledger columns up to their 7/8 rails, the
      // gauge of η and the current point on it
      const box = (at, w, z1) => proj(corners(at[0] - w / 2, at[0] + w / 2, at[1] - w / 2, at[1] + w / 2, 0, z1)),
        block = proj(corners(-4 * PITCH, 4 * PITCH, -4 * PITCH, 4 * PITCH, 0, HBAR)),
        bodies = [block, box(COL_T, CW + 0.07, HC * 0.875), box(COL_S, CW + 0.07, HC * 0.875), box(GAUGE, 0.11, HC), haloBody(here)];
      // the double entry in one row over the two columns: Δτ on the left (the cyan column stands left), S_Ω on the
      // right, clear of the cells, the 7/8 rails, the gauge and the current point
      const mid = sc.p([(COL_T[0] + COL_S[0]) / 2, (COL_T[1] + COL_S[1]) / 2, HC * 0.875]);
      clearRow(
        [
          ['tTag', lm.exact ? `Δτ = ${fstr(row.S)}` : `Δτ ${approx(lm.Sx, 2)}`, 'raw c-cy'],
          ['sTag', lm.exact ? `S<sub>Ω</sub> = ${fstr(row.S)}` : `S<sub>Ω</sub> ${approx(lm.Sx, 2)}`, 'raw c-mg']
        ],
        mid[0], mid[1], bodies, -1
      );
      if (lm.exact) sideTag('gTag', [GAUGE[0], GAUGE[1], (HC * lm.t) / 4], `η = ${ETA_TEXT[lm.near]}`, 'raw c-am', 1, BESIDE);
      // the evicted count hangs under the corner of the floor that is furthest left, below the front edge of the cells
      if (lm.exact && st.coherent) {
        const corner = proj(corners(-4 * PITCH, 4 * PITCH, -4 * PITCH, 4 * PITCH, 0, 0)).reduce((a, b) => (b[0] < a[0] ? b : a));
        clearRow([['evTag', L(`清出 ${fstr(row.evicted)}/64 格`, `${fstr(row.evicted)}/64 cells evicted`), 'raw c-mg']], corner[0], corner[1], [block], 1);
      }
    } else if (s === 'voucher') {
      const b = m.voucher.book;
      sideTag('lowTag', [LOWER[0], LOWER[1], HV * Math.max(0.875 - m.voucher.v, 0) + 0.08], m.voucher.exact ? `7/8 − ${fstr(b.v)} = ${fstr(b.lower1)}` : `S ${approx(0.875 - m.voucher.v, 2)}`, 'raw c-cy', -1, 24);
      sideTag('upTag', [PB[0], PB[1], PB[2] + 0.07 + HV * Math.max(0.875, fval(b.upper)) + 0.06], `${fstr(b.v)} + ${fstr(b.tau)} = ${fstr(b.upper)}${b.over ? ' > 7/8' : ''}`, 'raw c-mg', 1, 26);
      sc.tag('taxTag', add(TAX1, scale(cam.U, -0.12)), `ΔS = +${fstr(b.tau)}`, 'raw c-mg', { occlude: false });
      sc.tag('pathTag', add(mix(PB, WTOP, 0.5), scale(cam.R, -0.32)), '[1:1:1]', 'raw c-cy', { occlude: false });
    } else if (s === 'wigner') {
      const A = m.wigner.A,
        Bw = m.wigner.B;
      // the handle rides the top of this column: the label starts clear of its square
      sideTag('aTag', [COL_A[0], COL_A[1], zA0 + HA * Math.max(fval(A.S), 0.05) + 0.05], `O<sub>A</sub> · (${fstr(A.S)}, ${fstr(A.dtau)})`, 'raw c-mg', 1, BESIDE + 2);
      sideTag('bTag', [COL_B[0], COL_B[1], HA * 0.875 + 0.06], `O<sub>B</sub> · (${fstr(Bw.S)}, ${fstr(Bw.dtau)})`, 'raw c-mg', 1, 22);
      sc.tag('jointTag', add(branchAt(2), [0, 0, 0.18]), `Tr ρ<sub>AB</sub>² = ${fstr(Bw.purity)}`, 'raw c-cy', { occlude: false });
    } else if (s === 'walsh') {
      const sl = m.walsh.slice;
      // each observer's reading stands over its slice disc: clear of the rim, of the violet axis and (O₂) of the handle
      const disc = (st, alpha) => {
        const c = discCentre(st),
          { n, e2 } = discAxes(alpha);
        return proj([...range(24).map((k) => add(c, add([DISC_R * cs((TAU * k) / 24), 0, 0], scale(e2, DISC_R * sin((TAU * k) / 24))))), add(c, scale(n, 0.42))]);
      };
      const q1 = sc.p(discCentre(ST1)),
        q2 = sc.p(discCentre(ST2));
      const o1 = clearRow([['o1Tag', 'O₁ · (S₁, Δτ₁) = (0, 0)', 'raw c-cy']], q1[0], q1[1], [disc(ST1, 0)], -1);
      const o2Text = m.walsh.exact ? (sl.isH8 ? `O₂ · (S₂, Δτ₂) = (${fstr(sl.S)}, ${fstr(sl.S)})` : `O₂ · S₂ ${short(sl.S, 3)}`) : `O₂ · S₂ ${approx(1 - sliceProbs(m.walsh.alpha).reduce((t, p) => t + p * p, 0), 2)}`;
      clearRow([['o2Tag', o2Text, 'raw c-mg']], q2[0], q2[1], [disc(ST2, m.walsh.alpha), haloBody(here), o1], -1);
      sc.tag('e0Tag', add(vertexAt(0), add(scale(cam.U, -0.2), scale(cam.R, 0.05))), 'ψ = e₀', 'raw c-cy', { occlude: false });
      if (m.walsh.exact && sl.isH8) sc.tag('h8Tag', [ST2[0], ST2[1] - 0.3, -0.12], 'H₈ψ = (1, …, 1)', 'raw c-mg', { occlude: false });
    } else {
      const rm = m.root;
      sideTag('rootTag', add([0, 0, funnelZ(FUNNEL_R)], scale(cam.R, FUNNEL_R + 0.04)), `θ* ${approx(DOTTIE, 4)} · κ* = ${fstr(KSTAR)}`, 'raw c-vi', 1, 6);
      const [x, y] = nodeAt(rm.k, 0);
      if (rm.k > 0) sideTag('tierTag', [x, y, nodeTop(rm.k, rm.pillar) + 0.05], `k = ${rm.k} · ${fstr(PILLARS[rm.pillar].of(rm.tier))}`, 'raw c-am', 1, BESIDE);
    }
  }
  // labels keep near their anchors and stay off the title, the buttons, the legend, each other and the square round
  // the current point `here` (stage pixels), which holds the handle on a live page and the amber ring in a still
  function fitLabels(here) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('legend'), $('stageAct')].filter((el) => !el.hidden && el.getClientRects().length).map((el) => el.getBoundingClientRect());
    const hx = bounds.left + stage.clientLeft + here[0],
      hy = bounds.top + stage.clientTop + here[1];
    occupied.push({ left: hx - HALO, right: hx + HALO, top: hy - HALO, bottom: hy + HALO });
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
  /** The world point of the amber handle for a rail value v of the scene on the rail. */
  function handleWorld(v) {
    switch (state.scene) {
      case 'ledger':
        return [GAUGE[0], GAUGE[1], (HC * clamp(v, 0, 4)) / 4];
      case 'voucher':
        return particleAt(0.875 - clamp(v, 0, 3) / 4);
      case 'wigner': {
        const e = clamp(v, 0, 2) / 2;
        return [COL_A[0], COL_A[1], zA0 + HA * e * (2 - e) * 0.875 + 0.05];
      }
      case 'walsh': {
        const { k, f } = split2(clamp(v, 0, 4)),
          kk = Math.min(k, 4);
        return handleOnDisc(kk >= 4 ? SLICES[4].alpha : lerp(SLICES[kk].alpha, SLICES[Math.min(kk + 1, 4)].alpha, f));
      }
      default: {
        const k = 3 - Math.round(clamp(v, 0, 3)),
          [x, y] = nodeAt(k, 0);
        return [x, y, nodeTop(k, state.pillar) + 0.04];
      }
    }
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    sc.begin();
    ({ ledger: drawLedger, voucher: drawVoucher, wigner: drawWigner, walsh: drawWalsh, root: drawRoot })[state.scene](m);
    const here = handleWorld(state.at[state.scene]),
      q = sc.p(here);
    sc.bead(here, { color: P.amber, r: 6.2, key: 'current' });
    // a still has no handle button: an amber ring round the point takes its place
    if (TRV.still) sc.ring(add(here, scale(cam.D, 0.1)), { color: P.amber, r: 11, normal: cam.D, key: 'halo' });
    tags(m, q);
    sc.end();
    handle.hidden = TRV.still;
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels(q);
  }

  /* ---------- the strip ---------- */
  const PAD = [46, 14, 10, 22];
  function drawPlot(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot');
    if (!cv.clientWidth || !cv.clientHeight) return;
    const s = state.scene,
      head = $('plotTitle'),
      meta = $('plotMeta');
    if (s === 'ledger') {
      const lm = m.ledger,
        cap = fval(lm.st.cap);
      head.innerHTML = L(`S<sub>Ω</sub> = Δτ 与 Tr ρ² 随 η（ψ = ${lm.st.text}）`, `S<sub>Ω</sub> = Δτ and Tr ρ² against η (ψ = ${lm.st.text})`);
      meta.textContent = `${L('封顶', 'cap')} ${fstr(lm.st.cap)}`;
      const g = kit.plot(cv, { x: [-0.04, 1.04], y: [-0.05, 1.08], pad: PAD });
      g.axes({ xTicks: ETA_TEXT.map((t, k) => [k / 4, t]), yTicks: [[0, '0'], [0.5, '1/2'], [0.875, '7/8'], [1, '1']] });
      g.hline(0.875, P.ink, { alpha: 0.45, dash: [4, 4] });
      const curve = sample(80, (e) => [e, e * (2 - e) * cap]);
      g.area(curve, P.magenta, { alpha: 0.16, base: 0 });
      g.line(curve, P.magenta, { width: 2 });
      g.line(sample(80, (e) => [e, 1 - e * (2 - e) * cap]), P.violet, { width: 1.6 });
      ETAS.forEach((eta, k) => g.dot(k / 4, fval(LEDGER[state.psi][k].S), P.magenta, 3.2));
      g.vline(lm.eta, P.amber, { width: 1.6 });
      g.dot(lm.eta, lm.Sx, P.amber, 4.5);
    } else if (s === 'voucher') {
      const tau = fval(TAXES[state.tax]);
      head.innerHTML = L(`下层 7/8 − v、上层 v + τ 与总熵增 τ（τ = ${fstr(TAXES[state.tax])}）`, `Lower 7/8 − v, upper v + τ and the total gain τ (τ = ${fstr(TAXES[state.tax])})`);
      meta.textContent = `v = ${V_TEXT[m.voucher.near]}`;
      const g = kit.plot(cv, { x: [-0.04, 0.79], y: [-0.05, 1.1], pad: PAD });
      g.axes({ xTicks: V_TEXT.map((t, k) => [k / 4, t]), yTicks: [[0, '0'], [0.5, '1/2'], [0.875, '7/8'], [1, '1']] });
      g.hline(0.875, P.ink, { alpha: 0.6, dash: [4, 4] });
      g.line([[0, 0.875], [0.75, 0.125]], P.cyan, { width: 2 });
      g.line([[0, tau], [0.75, 0.75 + tau]], P.magenta, { width: 2 });
      g.line([[0, tau], [0.75, tau]], P.magenta, { width: 1.2, dash: [3, 3] });
      VOUCH.forEach((v, k) => {
        g.dot(k / 4, fval(BOOKS[k][state.tax].lower1), P.cyan, 3.2);
        g.dot(k / 4, fval(BOOKS[k][state.tax].upper), P.magenta, 3.2);
      });
      g.vline(m.voucher.v, P.amber, { width: 1.6 });
      g.dot(m.voucher.v, 0.875 - m.voucher.v, P.amber, 4.5);
    } else if (s === 'wigner') {
      const sB = fval(m.wigner.B.S);
      head.innerHTML = L('朋友 A 的账随 η<sub>A</sub>，外层 B 的账与 Tr ρ<sub>AB</sub>²', 'The ledger of the friend A against η<sub>A</sub>, the ledger of B and Tr ρ<sub>AB</sub>²');
      meta.innerHTML = `η<sub>B</sub> = ${ETA3_TEXT[state.etaB]}`;
      const g = kit.plot(cv, { x: [-0.03, 1.03], y: [-0.05, 1.08], pad: PAD });
      g.axes({ xTicks: ETA3_TEXT.map((t, k) => [k / 2, t]), yTicks: [[0, '0'], [0.5, '1/2'], [0.875, '7/8'], [1, '1']] });
      g.hline(0.875, P.ink, { alpha: 0.45, dash: [4, 4] });
      g.line(sample(60, (e) => [e, e * (2 - e) * 0.875]), P.magenta, { width: 2 });
      g.line([[0, sB], [1, sB]], P.magenta, { width: 1.4, dash: [5, 4] });
      g.line([[0, 1 - sB], [1, 1 - sB]], P.cyan, { width: 1.4 });
      WIGNER.forEach((w, k) => g.dot(k / 2, fval(w.S), P.magenta, 3.2));
      g.vline(m.wigner.etaA, P.amber, { width: 1.6 });
      g.dot(m.wigner.etaA, m.wigner.etaA * (2 - m.wigner.etaA) * 0.875, P.amber, 4.5);
    } else if (s === 'walsh') {
      head.innerHTML = L('O₂ 的 S₂ 与 Σp² 随转角 α，O₁ 的 S₁ = 0', 'S₂ and Σp² of O₂ against the angle α, and S₁ = 0 of O₁');
      meta.textContent = `cos α = ${COS_TEXT[m.walsh.near]}`;
      const deg = (a) => (a * 180) / PI;
      const g = kit.plot(cv, { x: [-3, 93], y: [-0.05, 1.08], pad: PAD });
      g.axes({ xTicks: [[0, '0°'], [45, '45°'], [90, '90°']], yTicks: [[0, '0'], [0.5, '1/2'], [0.875, '7/8'], [1, '1']] });
      g.hline(0.875, P.ink, { alpha: 0.45, dash: [4, 4] });
      const purity = (a) => ((1 + cs(a) ** 2) / 2) ** 3;
      g.line(sample(90, (u) => [90 * u, 1 - purity((u * PI) / 2)]), P.magenta, { width: 2 });
      g.line(sample(90, (u) => [90 * u, purity((u * PI) / 2)]), P.violet, { width: 1.6 });
      g.line([[0, 0], [90, 0]], P.cyan, { width: 1.4, dash: [5, 4] });
      SLICES.forEach((sl) => g.dot(deg(sl.alpha), fval(sl.S), P.magenta, 3.2));
      g.vline(deg(m.walsh.alpha), P.amber, { width: 1.6 });
      g.dot(deg(m.walsh.alpha), 1 - purity(m.walsh.alpha), P.amber, 4.5);
    } else {
      const p = state.pillar;
      head.innerHTML = L(`账树四层的${pillarName(p)}`, `${pillarName(p)} on the four tiers`);
      meta.textContent = `k = ${m.root.k}`;
      const g = kit.plot(cv, { x: [-0.6, 3.6], y: [-0.05, 1.08], pad: PAD });
      g.axes({ xTicks: range(4).map((t) => [t, `k = ${3 - t}`]), yTicks: [[0, '0'], [0.5, '1/2'], [0.875, '7/8'], [1, '1']] });
      g.hline(0.875, P.ink, { alpha: 0.45, dash: [4, 4] });
      range(4).forEach((t) => {
        const tier = TIERS[3 - t],
          val = fval(PILLARS[p].of(tier)),
          on = t === m.root.near;
        if (p === 3) {
          g.rect(t - 0.3, 0, t - 0.02, Math.max(val, 0.012), P.cyan, { alpha: on ? 0.9 : 0.45 });
          g.rect(t + 0.02, 0, t + 0.3, 0.012, P.magenta, { alpha: on ? 0.9 : 0.45 });
        } else {
          g.rect(t - 0.26, 0, t + 0.26, Math.max(val, 0.012), pillarColour(p), { alpha: on ? 0.9 : 0.45 });
          if (p === 1) g.rect(t - 0.26, val, t + 0.26, 1, P.violet, { alpha: on ? 0.55 : 0.22 });
        }
      });
      g.vline(m.root.t, P.amber, { width: 1.6 });
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  function readings(m) {
    const lm = m.ledger,
      st = lm.st,
      row = lm.row;
    put('roLedger', `ψ = ${st.text} · N⁴ = ${int(st.N4)} · D₄ = ${int(st.D4)} · η = ${ETA_TEXT[lm.near]} · S<sub>Ω</sub> = η(2 − η)·${fstr(st.cap)} = ${fstr(row.S)} · Tr ρ² = ${fstr(row.purity)} · ${L('清出', 'evicted')} ${int(st.coherent)} × ${fstr(times(ETAS[lm.near], minus(whole(2), ETAS[lm.near])))} = ${fstr(row.evicted)}/64`);
    const b = m.voucher.book;
    put('roVoucher', `v = ${fstr(b.v)} · τ = ${fstr(b.tau)} · ${L('下层', 'lower')} 7/8 − ${fstr(b.v)} = ${fstr(b.lower1)} · ${L('上层', 'upper')} ${fstr(b.v)} + ${fstr(b.tau)} = ${fstr(b.upper)}${b.over ? ' > 7/8' : ''} · v − v = ${fstr(b.first)} · ΔS = ${fstr(b.dS)} · ${L('闭链', 'loop')} Σd₀f = ${fstr(b.loop)} · 2¹⁴·7${superscript(b.V)}·11${superscript(b.T)} → ${b.run.steps} ${L('步', 'steps')} → 2${superscript(b.ex.two)}·3${superscript(b.ex.three)}·5${superscript(b.ex.five)}`);
    const A = m.wigner.A,
      Bw = m.wigner.B;
    put('roWigner', `η<sub>A</sub> = ${ETA3_TEXT[m.wigner.near]} · (${fstr(A.S)}, ${fstr(A.dtau)}) · η<sub>B</sub> = ${ETA3_TEXT[state.etaB]} · (${fstr(Bw.S)}, ${fstr(Bw.dtau)}) · Tr ρ<sub>AB</sub>² = ${fstr(Bw.purity)}`);
    const sl = m.walsh.slice;
    put('roWalsh', `(${sl.a}, ${sl.b}) · cos α = ${fstr(sl.cosA)} · α ${approx((sl.alpha * 180) / PI, 2)}° · O₁: S₁ = ${fstr(S1)} · O₂: S₂ = ${fstr(sl.S)} · BᵀB = ${sl.a * sl.a + sl.b * sl.b}³I₈${sl.isH8 ? ` · B = H₈ · H₈(H₈ψ) = (${HAD.twice.map(int).join(', ')})` : ''}`);
    const t = m.root.tier;
    put('roRoot', `k = ${t.k} · τ = ${fstr(t.tau)} · S<sub>Ω</sub> = ${fstr(t.S)} · E = ${fstr(t.E)} · ${L('对偶', 'dual')} (${fstr(t.dual.z)}, ${fstr(t.dual.h)}) · θ* ${approx(DOTTIE, 6)} · κ* = ${fstr(KSTAR)}`);
    const key = {
      ledger: () => [`S<sub>Ω</sub> + Tr ρ² = ${fstr(plus(row.S, row.purity))}`, `S<sub>Ω</sub> = ${fstr(row.S)} ≤ 7/8`],
      voucher: () => [`v − v = ${fstr(b.first)} · ΔS = +${fstr(b.dS)}`, b.over ? L('超出 7/8，兑付不了', 'beyond 7/8, cannot clear') : L('第一定律与第二定律', 'first and second law')],
      wigner: () => [`(${fstr(A.S)}, ${fstr(A.dtau)}) | (${fstr(Bw.S)}, ${fstr(Bw.dtau)})`, `Tr ρ<sub>AB</sub>² = ${fstr(Bw.purity)}`],
      walsh: () => [`S₁ = 0 | S₂ = ${fstr(sl.S)}`, L('同一个 ψ = e₀', 'one ψ = e₀')],
      root: () => [`${pillarName(m.root.pillar)} = ${fstr(PILLARS[m.root.pillar].of(t))}`, `k = ${t.k}${t.k === 0 ? ' · θ*' : ''}`]
    }[state.scene]();
    put('roKey', key[0]);
    put('roKeySub', ' · ' + key[1]);
    put('roNote', L(`${L(...SCENE_NAME[state.scene][state.lens])}：读数由页面用整数与分数现算；θ* 与角度的小数是浮点。`, `${L(...SCENE_NAME[state.scene][state.lens])}: readings computed by the page in integers and fractions; the decimals of θ* and of the angles are floating point.`));
    // the dials of the cards follow the state
    psiChips.set(String(state.psi), true);
    etaChips.set(String(Math.round(state.at.ledger)), true);
    voucherChips.set(String(Math.round(state.at.voucher)), true);
    taxChips.set(String(state.tax), true);
    etaAChips.set(String(Math.round(state.at.wigner)), true);
    etaBChips.set(String(state.etaB), true);
    sliceChips.set(String(Math.round(state.at.walsh)), true);
    tierChips.set(String(Math.round(state.at.root)), true);
    pillarChips.set(String(state.pillar), true);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      ledger: 'S<sub>Ω</sub> = 1 − Tr ρ² = η(2 − η)(N⁴ − D₄)/N⁴ ≤ 7/8',
      voucher: 'S′ = 7/8 − v · S<sub>up</sub> = v + τ · ΔS = τ',
      wigner: 'S<sub>A</sub> = η<sub>A</sub>(2 − η<sub>A</sub>)·7/8 · Tr ρ<sub>AB</sub>² = 1 − S<sub>B</sub>',
      walsh: 'S₂ = 1 − ((a⁴ + b⁴)/(a² + b²)²)³ · H₈ᵀH₈ = 8I₈',
      root: 'S<sub>k</sub> = 1 − 2<sup>−k</sup> · E<sub>k</sub> = 7/8 − S<sub>k</sub> · cos θ* = θ*'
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
    rate: RAILS.ledger.rate,
    step: 1,
    max: RAILS.ledger.max,
    t: STILL.ledger,
    format: (t) => {
      const v = settled(t),
        { k, f } = split2(v);
      switch (state.scene) {
        case 'ledger':
          return f > 0 ? `η ${ETA_TEXT[k]} → ${ETA_TEXT[Math.min(k + 1, 4)]}` : `η = ${ETA_TEXT[Math.min(k, 4)]}`;
        case 'voucher':
          return f > 0 ? `v ${V_TEXT[k]} → ${V_TEXT[Math.min(k + 1, 3)]}` : `v = ${V_TEXT[Math.min(k, 3)]}`;
        case 'wigner':
          return f > 0 ? `η<sub>A</sub> ${ETA3_TEXT[k]} → ${ETA3_TEXT[Math.min(k + 1, 2)]}` : `η<sub>A</sub> = ${ETA3_TEXT[Math.min(k, 2)]}`;
        case 'walsh':
          return f > 0 ? `cos α ${COS_TEXT[k]} → ${COS_TEXT[Math.min(k + 1, 4)]}` : `cos α = ${COS_TEXT[Math.min(k, 4)]}`;
        default:
          return f > 0 ? `k ${3 - k} → ${Math.max(2 - k, 0)}` : `k = ${3 - Math.min(k, 3)}`;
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
     leaves; the first touch of the reader ends this for good. The whole lab embedded without a card (?embed=1) parks
     on its still like the full page */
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
  const psiChips = kit.chips($('psiChips'), 'psi', (v) => steer('ledger', () => (state.psi = Number(v))));
  const etaChips = kit.chips($('etaChips'), 'eta', (v) => steer('ledger', () => clock.set(Number(v))));
  const voucherChips = kit.chips($('voucherChips'), 'voucher', (v) => steer('voucher', () => clock.set(Number(v))));
  const taxChips = kit.chips($('taxChips'), 'tax', (v) => steer('voucher', () => (state.tax = Number(v))));
  const etaAChips = kit.chips($('etaAChips'), 'eta-a', (v) => steer('wigner', () => clock.set(Number(v))));
  const etaBChips = kit.chips($('etaBChips'), 'eta-b', (v) => steer('wigner', () => (state.etaB = Number(v))));
  const sliceChips = kit.chips($('sliceChips'), 'slice', (v) => steer('walsh', () => clock.set(Number(v))));
  const tierChips = kit.chips($('tierChips'), 'tier', (v) => steer('root', () => clock.set(Number(v))));
  const pillarChips = kit.chips($('pillarChips'), 'pillar', (v) => steer('root', () => (state.pillar = Number(v))));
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
  $('stageAct').addEventListener('click', nextStep);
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

  /* ---------- the amber handle ---------- */
  const viewport = (p) => {
    const q = sc.p(p),
      b = $('cv').getBoundingClientRect();
    return { x: b.left + q[0], y: b.top + q[1], depth: q[2] };
  };
  /* The drag base: on pointerdown the handle takes a snapshot of where every whole step of the rail stands on the
     canvas, and a drag compares the pointer with that snapshot only. The picture does not refit while a drag lasts
     (fit() waits), so the snapshot stays true, and a handle that moves with the rail (the turning disc of card 4) never
     chases the pointer. */
  let dragBase = null;
  handle.onpointerdown = (ev) => {
    if (ev.button !== 0 || TRV.still) return;
    ev.preventDefault();
    leave();
    dragging = ev.pointerId;
    dragBase = { scene: state.scene, t: clock.t, targets: range(Math.round(clock.max) + 1).map((k) => sc.p(handleWorld(k))) };
    handle.setPointerCapture(dragging);
    handle.classList.add('dragging');
  };
  handle.onpointermove = (ev) => {
    if (ev.pointerId !== dragging || !dragBase || dragBase.scene !== state.scene) return;
    const b = $('cv').getBoundingClientRect(),
      x = ev.clientX - b.left,
      y = ev.clientY - b.top;
    // the whole step of the rail nearest the pointer, the present one before others at the same distance
    let best = clock.t,
      gap = Infinity;
    dragBase.targets.forEach((p, k) => {
      const d = hypot(p[0] - x, p[1] - y) + abs(clock.t - k) * 1e-4;
      if (d < gap) {
        gap = d;
        best = k;
      }
    });
    if (best !== clock.t) clock.set(best);
  };
  handle.onpointerup = (ev) => {
    if (handle.hasPointerCapture(ev.pointerId)) handle.releasePointerCapture(ev.pointerId);
  };
  handle.onpointercancel = handle.onpointerup;
  handle.onlostpointercapture = () => {
    dragging = null;
    dragBase = null;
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

  /* ---------- the numbers of the drawer: computed once, when the page opens ---------- */
  const BENCH = {
    ledger: STATES.map((st, s) => ({ psi: st.text, N4: String(st.N4), D4: String(st.D4), cap: fstr(st.cap), S: LEDGER[s].map((r) => fstr(r.S)), purity: LEDGER[s].map((r) => fstr(r.purity)), evicted: fstr(LEDGER[s][4].evicted), closed: LEDGER[s].every((r) => r.closed) })),
    split: { closed: LEDGER.every((rows) => rows.every((r) => r.closed)), frames: LEDGER.length * ETAS.length, idempotent: PINCH.every((p) => p.idempotent), full: PINCH.every((p) => p.full) },
    cauchy: CAUCHY.map((c, s) => ({ psi: STATES[s].text, sq: fstr(c.sq), holds: c.holds, floor: c.floor })),
    voucher: BOOKS.flat().map((b) => ({ v: fstr(b.v), tau: fstr(b.tau), lower: fstr(b.lower1), upper: fstr(b.upper), first: fstr(b.first), dS: fstr(b.dS), over: b.over, posted: b.posted, halted: b.run.halted, steps: b.run.steps, loop: fstr(b.loop), exps: b.ex })),
    hadamard8: { gram: HAD.gram, psi: HAD.psi.map(String), twice: HAD.twice.map(String), walsh: HAD.walsh, isH8: SLICES[4].isH8 },
    slices: SLICES.map((sl) => ({ ab: [sl.a, sl.b], cos: fstr(sl.cosA), alpha: (sl.alpha * 180) / PI, S: fstr(sl.S), purity: fstr(sl.purity), gram: sl.gram, closed: sl.closed, isH8: sl.isH8, coords: sl.coords.map(String) })),
    S1: fstr(S1),
    wigner: WIGNER.map((w) => ({ eta: fstr(w.eta), S: fstr(w.S), dtau: fstr(w.dtau), purity: fstr(w.purity) })),
    access: { reducedSame: ACCESS.reducedSame, reduced: ACCESS.reduced.map((r) => r.map(fstr)), jointDiffer: ACCESS.jointDiffer, corner: ACCESS.corner.map(fstr) },
    qubit: { hc: QUBIT.hc.map((r) => r.map(fstr)), offZero: QUBIT.offZero, hs: { total: fstr(QUBIT.hs.total), diag: fstr(QUBIT.hs.diag), off: fstr(QUBIT.hs.off) }, trAB: String(QUBIT.trAB), trBA: String(QUBIT.trBA) },
    root: TIERS.map((t) => ({ k: t.k, nodes: t.nodes, S: fstr(t.S), tau: fstr(t.tau), purity: fstr(t.purity), E: fstr(t.E), dual: [fstr(t.dual.z), fstr(t.dual.h)] })),
    theta: { dottie: DOTTIE, jet: JET.map(fstr), kstar: fstr(KSTAR), triad: fstr(TRIAD) }
  };
  const holds = (ok) => (ok ? L('成立', 'holds') : L('不成立', 'fails'));
  const NUMBERS = {
    ledger: () => BENCH.ledger.map((r) => `${r.psi}${L('：', ': ')}N⁴ = ${r.N4}, D₄ = ${r.D4}, S = ${r.S.join(', ')}`).join(L('；', '; ')),
    split: () => L(`20 帧上 Tr ρ² = Σρ<sub>ii</sub>² + Σ<sub>i≠j</sub>ρ<sub>ij</sub>² 与 S + Tr ρ² = 1 ${holds(BENCH.split.closed)}；四个态上 Π(Π(ρ)) = Π(ρ) ${holds(BENCH.split.idempotent)}，η = 1 的退相干就是 Π ${holds(BENCH.split.full)}`, `on 20 frames Tr ρ² = Σρ<sub>ii</sub>² + Σ<sub>i≠j</sub>ρ<sub>ij</sub>² and S + Tr ρ² = 1 ${holds(BENCH.split.closed)}; on the four states Π(Π(ρ)) = Π(ρ) ${holds(BENCH.split.idempotent)}, and dephasing at η = 1 is Π ${holds(BENCH.split.full)}`),
    cauchy: () => BENCH.cauchy.map((c) => `${c.psi}${L('：', ': ')}Σp² = ${c.sq} ≥ 1/8 ${holds(c.holds && c.floor)}`).join(L('；', '; ')),
    voucher: () => {
      const def = BENCH.voucher.filter((b) => b.tau === '1/8'),
        over = BENCH.voucher.filter((b) => b.over);
      return L(
        `τ = 1/8 时 v = 0、1/4、1/2、3/4 给出下层 ${def.map((b) => b.lower).join('、')}，上层 ${def.map((b) => b.upper).join('、')}；12 对 (v, τ) 上 v − v = 0、ΔS = τ ${holds(BENCH.voucher.every((b) => b.first === '0' && b.dS === b.tau))}，超出 7/8 的只有 ${over.map((b) => `(${b.v}, ${b.tau})：${b.upper}`).join('、')}`,
        `at τ = 1/8, v = 0, 1/4, 1/2, 3/4 give the lower tier ${def.map((b) => b.lower).join(', ')} and the upper ${def.map((b) => b.upper).join(', ')}; on the 12 pairs (v, τ), v − v = 0 and ΔS = τ ${holds(BENCH.voucher.every((b) => b.first === '0' && b.dS === b.tau))}, and only ${over.map((b) => `(${b.v}, ${b.tau}): ${b.upper}`).join(', ')} goes beyond 7/8`
      );
    },
    fractran: () => {
      const b = BENCH.voucher.find((x) => x.v === '3/4' && x.tau === '1/8');
      return L(
        `[3/14, 15/11] 从 2¹⁴·7¹²·11² 走 ${b.steps} 步停在 2${superscript(b.exps.two)}·3${superscript(b.exps.three)}·5${superscript(b.exps.five)}，停机后不再变；12 对 (v, τ) 都停在 2<sup>14−16v</sup>·3<sup>16(v+τ)</sup>·5<sup>16τ</sup> ${holds(BENCH.voucher.every((x) => x.posted && x.halted))}`,
        `[3/14, 15/11] runs from 2¹⁴·7¹²·11² for ${b.steps} steps and halts at 2${superscript(b.exps.two)}·3${superscript(b.exps.three)}·5${superscript(b.exps.five)}, which then stays; all 12 pairs (v, τ) halt at 2<sup>14−16v</sup>·3<sup>16(v+τ)</sup>·5<sup>16τ</sup>: ${holds(BENCH.voucher.every((x) => x.posted && x.halted))}`
      );
    },
    hadamard8: () => L(`H₈ᵀH₈ = 8I₈ ${holds(BENCH.hadamard8.gram)}，H₈ψ = (${BENCH.hadamard8.psi.join(', ')})，H₈(H₈ψ) = (${BENCH.hadamard8.twice.join(', ')})，三门沃尔什特征表等于 H₈ ${holds(BENCH.hadamard8.walsh)}，B(1, 1) = H₈ ${holds(BENCH.hadamard8.isH8)}`, `H₈ᵀH₈ = 8I₈ ${holds(BENCH.hadamard8.gram)}, H₈ψ = (${BENCH.hadamard8.psi.join(', ')}), H₈(H₈ψ) = (${BENCH.hadamard8.twice.join(', ')}), the Walsh character table of three gates equals H₈: ${holds(BENCH.hadamard8.walsh)}, B(1, 1) = H₈: ${holds(BENCH.hadamard8.isH8)}`),
    slices: () => BENCH.slices.map((s) => `(${s.ab.join(', ')}) cos α = ${s.cos}${L('：', ': ')}S₂ = ${s.S}`).join(L('；', '; ')) + L(`；五站都有 BᵀB = (a² + b²)³I₈ ${holds(BENCH.slices.every((s) => s.gram && s.closed))}，O₁ 的 S₁ = ${BENCH.S1}`, `; all five have BᵀB = (a² + b²)³I₈: ${holds(BENCH.slices.every((s) => s.gram && s.closed))}, and O₁ reads S₁ = ${BENCH.S1}`),
    qubit: () => L(`|0⟩⟨0| 的阿达马坐标 [[${BENCH.qubit.hc[0].join(', ')}], [${BENCH.qubit.hc[1].join(', ')}]]；|+⟩⟨+| 的 ⟨ρ, ρ⟩ = ${BENCH.qubit.hs.total} = ${BENCH.qubit.hs.diag} + ${BENCH.qubit.hs.off}；tr(R(2, 1)·B) = ${BENCH.qubit.trAB} = tr(B·R(2, 1)) = ${BENCH.qubit.trBA}`, `the Hadamard coordinates of |0⟩⟨0| are [[${BENCH.qubit.hc[0].join(', ')}], [${BENCH.qubit.hc[1].join(', ')}]]; for |+⟩⟨+|, ⟨ρ, ρ⟩ = ${BENCH.qubit.hs.total} = ${BENCH.qubit.hs.diag} + ${BENCH.qubit.hs.off}; tr(R(2, 1)·B) = ${BENCH.qubit.trAB} = tr(B·R(2, 1)) = ${BENCH.qubit.trBA}`),
    wigner: () => L(`η = 0、1/2、1 时 S = Δτ = ${BENCH.wigner.map((w) => w.S).join('、')}，Tr ρ<sub>AB</sub>² = ${BENCH.wigner.map((w) => w.purity).join('、')}`, `at η = 0, 1/2, 1, S = Δτ = ${BENCH.wigner.map((w) => w.S).join(', ')} and Tr ρ<sub>AB</sub>² = ${BENCH.wigner.map((w) => w.purity).join(', ')}`),
    access: () => L(`|+⟩⟨+| 与 |−⟩⟨−| 复制后约化态相同 ${holds(BENCH.access.reducedSame)}（diag(${BENCH.access.reduced[0][0]}, ${BENCH.access.reduced[1][1]})），联合态不同 ${holds(BENCH.access.jointDiffer)}（角上 ${BENCH.access.corner.join(' 对 ')}）`, `after the copy, |+⟩⟨+| and |−⟩⟨−| have the same reduced state: ${holds(BENCH.access.reducedSame)} (diag(${BENCH.access.reduced[0][0]}, ${BENCH.access.reduced[1][1]})), and different joint states: ${holds(BENCH.access.jointDiffer)} (corner ${BENCH.access.corner.join(' against ')})`),
    root: () => L(`k = 0、1、2、3 时 S = τ = ${BENCH.root.map((t) => t.S).join('、')}，Tr ρ² = ${BENCH.root.map((t) => t.purity).join('、')}，E = ${BENCH.root.map((t) => t.E).join('、')}，H 切面每层 S = 0`, `for k = 0, 1, 2, 3, S = τ = ${BENCH.root.map((t) => t.S).join(', ')}, Tr ρ² = ${BENCH.root.map((t) => t.purity).join(', ')}, E = ${BENCH.root.map((t) => t.E).join(', ')}, and S = 0 on every tier of the H slice`),
    theta: () => L(`θ* ${approx(BENCH.theta.dottie, 6)}（从 1 起迭代 cos 100 次，浮点），κ(1 + η) = ⟨${BENCH.theta.jet.join(', ')}⟩，detGram3(1, pHalf, qHalf) = ${BENCH.theta.triad}`, `θ* ${approx(BENCH.theta.dottie, 6)} (cos iterated 100 times from 1, floating point), κ(1 + η) = ⟨${BENCH.theta.jet.join(', ')}⟩, detGram3(1, pHalf, qHalf) = ${BENCH.theta.triad}`)
  };
  const fillBench = () => {
    for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = kept(NUMBERS[el.dataset.bench]());
  };
  fillBench();
  TRV.onLang(fillBench);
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
    state: () => {
      const m = calc(),
        b = m.voucher.book,
        sl = m.walsh.slice,
        t = m.root.tier;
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
        ledger: { psi: STATES[state.psi].psi, eta: fstr(ETAS[m.ledger.near]), N4: STATES[state.psi].N4, D4: STATES[state.psi].D4, cap: fstr(STATES[state.psi].cap), S: fstr(m.ledger.row.S), purity: fstr(m.ledger.row.purity), evicted: fstr(m.ledger.row.evicted), exact: m.ledger.exact },
        voucher: { v: fstr(b.v), tau: fstr(b.tau), lower: fstr(b.lower1), upper: fstr(b.upper), first: fstr(b.first), dS: fstr(b.dS), over: b.over, steps: b.run.steps, n: b.run.n, exps: b.ex },
        wigner: { etaA: fstr(m.wigner.A.eta), etaB: fstr(m.wigner.B.eta), SA: fstr(m.wigner.A.S), dtauA: fstr(m.wigner.A.dtau), SB: fstr(m.wigner.B.S), dtauB: fstr(m.wigner.B.dtau), purityAB: fstr(m.wigner.B.purity) },
        walsh: { ab: [sl.a, sl.b], cos: fstr(sl.cosA), alpha: m.walsh.alpha, S1: fstr(S1), S2: fstr(sl.S), coords: sl.coords, isH8: sl.isH8 },
        root: { k: t.k, pillar: PILLARS[state.pillar].key, value: fstr(PILLARS[state.pillar].of(t)), S: fstr(t.S), E: fstr(t.E), purity: fstr(t.purity), dottie: DOTTIE, kstar: fstr(KSTAR) },
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    /** The mathematics of the page, without touching it. */
    bench: () => plain(BENCH),
    states: () => plain(STATES.map((s) => ({ psi: s.psi, N4: s.N4, D4: s.D4, cap: fstr(s.cap) }))),
    hadamard8: () => plain(H8),
    walshTable: () => plain(WALSH),
    presets: plain(PRESETS),
    /** Pick a card as a reader does (the card's button). */
    setPreset: (id) => {
      cards.pick(id);
      return cards.current;
    },
    /** Viewport coordinates of the amber handle at the rail value v, for drag targets. */
    dragTarget: (v) => viewport(handleWorld(v))
  });
  window.__ENTROPY_LEDGER__ = PROBE;
  window.__viz = PROBE;
  window.TRV_THUMB = () => {
    cards.pick(DEFAULT);
    clock.pause();
    clock.set(2);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
