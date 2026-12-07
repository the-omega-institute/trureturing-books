/* OMEGA//WORLD-OP64 · 8 × 8 有理世界算符与量子引力闭合沙盘 · Rational world operator and quantum-gravity closure
   sandbox (Chapter 39, §39.13)
   World (kit.solid): z up. One object, the 8 × 8 rational world operator Ω(ψ, η) with Ω_ii = ψ_i²/N² and
   Ω_ij = (1 − η)ψ_iψ_j/N², seen in five scenes, one per card:
     operator  the 64 bars of Ω on a plate: 8 violet diagonal bars that do not move, 56 cyan off-diagonal bars that
               shrink by (1 − η), translucent magenta blocks for the share lost; a ledger column of height 1 split into
               the diagonal purity, the off-diagonal purity and S = 1 − Tr Ω²; an η ruler with the amber handle;
     circle    seen from above: the unit square split into the cyan square (1 − η)² = E² and the magenta gnomon
               η(2 − η) = 2S_Bell, the unit quarter circle with the point (E, √(2S)) and the CHSH boundary η_c = 4/7;
     fold      the stereographic sphere of the momentum plane: 0 at the north pole, the throat t∞ at the south pole,
               d²(k, 0) + d²(k, t∞) = 1 as Thales' right angle, the 1/8 throat cap z < −3/4 (1/8 of the area); two small
               plates beside it: the basis state in the computational slice (S = 0) and in the Walsh slice H8 (S = 7/8);
     frame     the free-fall frame conj(a)·p as arrows (w_a x_p − w_p x_a − x_a × x_p), the area x_a ∧ x_p, and a Moebius
               band with an arrow carried along it: −1 after 360°, +1 after 720°;
     bounce    the operator at η → 1 with the 28 transposition arcs (64 → 64, det = (−1)^28 = 1), the ledger column
               with the floor P = 1/8 and the cap S = 7/8, and the isotropic Schwarzschild neck A = 2M cosh²(u/2).
   Fractions are pairs of big integers [p, q], q > 0; a number is printed after = only when the printed digits are the
   value, after ≈ when they round it. The drawing uses floating point; the readings use integers and fractions.
   Colours come from TRV.palette at every frame: violet, cyan, magenta and ink on the stage; amber only for the current
   quantity, its handle and halo. Read-only probe: window.__WORLD_OP64__ (also window.__viz). */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const $ = (id) => document.getElementById(id);
  /* ?still=1 parks on the declared frame like a cover or a labelled still, but keeps the page interactive */
  const STILL = TRV.still || new URLSearchParams(location.search).get('still') === '1';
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
  const F = (p, q = 1) => frac(BigInt(p), BigInt(q));
  const plus = ([a, b], [c, d]) => frac(a * d + c * b, b * d),
    minus = ([a, b], [c, d]) => frac(a * d - c * b, b * d),
    times = ([a, b], [c, d]) => frac(a * c, b * d),
    quo = ([a, b], [c, d]) => frac(a * d, b * c);
  const ZERO = F(0),
    ONE = F(1),
    TWO = F(2);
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
  /** The exact square root of a non-negative fraction, or null. */
  const isqrt = (n) => {
    if (n < 2n) return n;
    let x = BigInt(Math.floor(Math.sqrt(Number(n))));
    while (x * x > n) x--;
    while ((x + 1n) * (x + 1n) <= n) x++;
    return x;
  };
  const fsqrt = ([p, q]) => {
    const a = isqrt(p),
      b = isqrt(q);
    return a * a === p && b * b === q ? [a, b] : null;
  };

  /* ---------- the world operator Ω(ψ, η) ---------- */
  const PSIS = [
    { key: 'uniform', v: [1, 1, 1, 1, 1, 1, 1, 1], text: '[1<sup>8</sup>]', plain: '[1⁸]' },
    { key: 'ghz8', v: [1, 0, 0, 0, 0, 0, 0, 1], text: 'GHZ8 [1, 0<sup>6</sup>, 1]', plain: 'GHZ8' },
    { key: 'psi5', v: [1, 1, 1, 1, 1, 0, 0, 0], text: '[1<sup>5</sup>, 0<sup>3</sup>]', plain: '[1⁵, 0³]' },
    { key: 'bell', v: [1, 0, 0, 0, 0, 0, 1, 0], text: 'Bell [1, 0<sup>5</sup>, 1, 0]', plain: 'Bell' },
    { key: 'basis', v: [1, 0, 0, 0, 0, 0, 0, 0], text: '[1, 0<sup>7</sup>]', plain: '[1, 0⁷]' }
  ].map((s) => ({ ...s, b: s.v.map(BigInt) }));
  const BELL = 3;
  /** The η stops of the rail: 0, 1/8, 1/4, 1/3, 2/5, 1/2, 4/7, 3/4, 1. */
  const ETAS = [F(0), F(1, 8), F(1, 4), F(1, 3), F(2, 5), F(1, 2), F(4, 7), F(3, 4), F(1)];
  const ETA_TEXT = ETAS.map(fstr);
  const ETA_MAX = ETAS.length - 1;
  const DENS = PSIS.map(({ b }) => {
    const N2 = b.reduce((s, x) => s + x * x, 0n),
      D4 = b.reduce((s, x) => s + x ** 4n, 0n);
    return { N2, D4, N4: N2 * N2, floor: frac(D4, N2 * N2), rest: frac(N2 * N2 - D4, N2 * N2), top: frac(b.reduce((m, x) => (x * x > m ? x * x : m), 0n), N2) };
  });
  /** Ω(ψ, η) and its ledger: Tr Ω, P = Tr Ω² = diagonal + off-diagonal (the pinching Φ keeps the diagonal), S = 1 − P,
      its closed form η(2 − η)(N⁴ − D₄)/N⁴, Φ(Φ(Ω)) = Φ(Ω), Ω = Ωᵀ. */
  function operatorOf(k, e) {
    const { b } = PSIS[k],
      d = DENS[k],
      eta = ETAS[e],
      keep = minus(ONE, eta);
    const om = range(8).map((i) => range(8).map((j) => (i === j ? frac(b[i] * b[i], d.N2) : times(frac(b[i] * b[j], d.N2), keep))));
    let diag = ZERO,
      off = ZERO,
      trace = ZERO;
    om.forEach((row, i) =>
      row.forEach((x, j) => {
        if (i === j) {
          diag = plus(diag, sq(x));
          trace = plus(trace, x);
        } else off = plus(off, sq(x));
      })
    );
    const P = plus(diag, off),
      S = minus(ONE, P),
      closed = times(times(eta, minus(TWO, eta)), d.rest);
    const pinch = (m) => m.map((row, i) => row.map((x, j) => (i === j ? x : ZERO)));
    const once = pinch(om),
      twice = pinch(once);
    return {
      k,
      e,
      eta,
      om,
      diag,
      off,
      P,
      S,
      closed,
      trace,
      match: same(S, closed),
      sum: plus(P, S),
      idem: twice.every((row, i) => row.every((x, j) => same(x, once[i][j]))),
      symmetric: om.every((row, i) => row.every((x, j) => same(x, om[j][i]))),
      nonzero: om.flat().filter((x) => sign(x) !== 0).length
    };
  }
  const OPS = PSIS.map((_, k) => ETAS.map((_, e) => operatorOf(k, e)));
  const pF = (k, eta) => {
    const f = fval(DENS[k].floor);
    return f + (1 - eta) ** 2 * (1 - f);
  };
  /** η as a number at a rail value t (between two stops while the rail plays). */
  const etaAt = (t) => {
    const k = Math.min(Math.floor(t + 1e-9), ETA_MAX - 1),
      f = clamp(t - k, 0, 1);
    return lerp(fval(ETAS[k]), fval(ETAS[k + 1]), f);
  };

  /* ---------- card 2: the Bell seed, E² + 2S = 1 and CHSH with the triple (3, 4, 5) ---------- */
  const TRIPLE = [3n, 4n, 5n];
  const CHSH_K = frac(TRIPLE[0] + TRIPLE[1], TRIPLE[2]);
  const CIRCLE = ETAS.map((eta, e) => {
    const E = minus(ONE, eta),
      E2 = sq(E),
      S = OPS[BELL][e].S,
      twoS = times(TWO, S),
      chsh = times(CHSH_K, minus(TWO, eta));
    return { e, eta, E, E2, S, twoS, sum: plus(E2, twoS), chsh, back: minus(times(quo(F(5), F(7)), chsh), ONE), viol: cmp(chsh, TWO), root: fsqrt(twoS) };
  });
  const ETA_C = quo(minus(TWO, quo(TWO, CHSH_K)), ONE);
  const STATIONS = [0, 3, 6, 8];

  /* ---------- card 3: the UV–IR fold and the Walsh slice ---------- */
  const KSTOPS = [
    [F(0), F(0), F(0)],
    [F(1, 4), F(0), F(0)],
    [F(1, 2), F(0), F(0)],
    [F(1), F(0), F(0)],
    [F(2), F(0), F(0)],
    [F(3), F(0), F(0)],
    [F(4), F(0), F(0)],
    [F(3), F(4), F(0)]
  ];
  const K_MAX = KSTOPS.length - 1;
  const EPS = F(1, 8);
  const vecText = (v) => `(${v.map(fstr).join(', ')})`;
  const FOLD = KSTOPS.map((k, i) => {
    const n2 = k.reduce((s, x) => plus(s, sq(x)), ZERO),
      d0 = quo(n2, plus(ONE, n2)),
      dInf = quo(ONE, plus(ONE, n2));
    const inv = sign(n2) ? k.map((x) => quo(x, n2)) : null,
      invN2 = inv ? inv.reduce((s, x) => plus(s, sq(x)), ZERO) : null;
    return { i, k, n2, d0, dInf, sum: plus(d0, dInf), inv, invD0: inv ? quo(invN2, plus(ONE, invN2)) : null, cap: cmp(dInf, EPS) < 0, text: vecText(k) };
  });
  /** The point of the unit sphere that k folds to, for the picture: inverse stereographic projection of (k_x, k_y). */
  const foldPt = (k) => {
    const [x, y] = k.map(fval),
      n2 = x * x + y * y;
    return [(2 * x) / (1 + n2), (2 * y) / (1 + n2), (1 - n2) / (1 + n2)];
  };
  /** Telescoping shells: Σ_{k<K} (Φ0(k) − Φ0(k + 1)) with Φ0(k) = (1 − k²)/(1 + k²), next to 2K²/(1 + K²) < 2. */
  const SHELLS = range(8).map((K0) => {
    const K = BigInt(K0 + 1),
      phi = (k) => frac(1n - k * k, 1n + k * k);
    let s = ZERO;
    for (let k = 0n; k < K; k++) s = plus(s, minus(phi(k), phi(k + 1n)));
    return { K, s, closed: frac(2n * K * K, 1n + K * K), below: cmp(s, TWO) < 0 };
  });
  /** The Sylvester H8 (the characters on three gates) and the two slices of the basis state at η = 1. */
  const H8 = range(8).map((i) =>
    range(8).map((j) => {
      let x = i & j,
        c = 0;
      while (x) {
        c += x & 1;
        x >>= 1;
      }
      return c % 2 ? -1n : 1n;
    })
  );
  const WALSH = (() => {
    const ortho = H8.every((r, i) => H8.every((s, j) => r.reduce((t, x, k) => t + x * s[k], 0n) === (i === j ? 8n : 0n)));
    const rho = range(8).map((i) => range(8).map((j) => (i === 0 && j === 0 ? ONE : ZERO)));
    const mm = (A, B) => A.map((row) => range(8).map((j) => row.reduce((s, x, k) => plus(s, times(x, B[k][j])), ZERO)));
    const H = H8.map((row) => row.map((x) => frac(x)));
    const rw = mm(mm(H, rho), H).map((row) => row.map((x) => quo(x, F(8))));
    const ledger = (m, eta) => {
      let P = ZERO;
      m.forEach((row, i) => row.forEach((x, j) => (P = plus(P, sq(i === j ? x : times(x, minus(ONE, eta)))))));
      return { P, S: minus(ONE, P) };
    };
    const comp1 = ledger(rho, ONE),
      walsh1 = ledger(rw, ONE),
      walsh0 = ledger(rw, ZERO);
    const flat = rw.flat().every((x) => same(x, F(1, 8)));
    // von Neumann entropies (floating point): the pinched Walsh state is 1/8 on the diagonal; the state itself is pure
    const sPinch = -8 * (1 / 8) * Math.log(1 / 8);
    return { ortho, flat, comp1, walsh1, walsh0, sPinch, rel: 0 - Math.log(1 / 8) };
  })();

  /* ---------- card 4: the free-fall frame and the Klein parity ---------- */
  const qmul = ([a1, b1, c1, d1], [a2, b2, c2, d2]) => [a1 * a2 - b1 * b2 - c1 * c2 - d1 * d2, a1 * b2 + b1 * a2 + c1 * d2 - d1 * c2, a1 * c2 - b1 * d2 + c1 * a2 + d1 * b2, a1 * d2 + b1 * c2 - c1 * b2 + d1 * a2];
  const qconj = ([w, x, y, z]) => [w, -x, -y, -z];
  const qn2 = (q) => q.reduce((s, x) => s + x * x, 0n);
  const bcross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const FRAME = (() => {
    const a = [1n, 3n, -2n, 1n],
      p = [1n, 0n, 4n, 2n];
    const self = qmul(qconj(a), a),
      rel = qmul(qconj(a), p);
    const xa = a.slice(1),
      xp = p.slice(1),
      tide = bcross(xa, xp).map((x) => -x);
    const parts = [xp.map((x) => a[0] * x), xa.map((x) => -p[0] * x), tide];
    const sum3 = parts.reduce((s, v) => s.map((x, i) => x + v[i]), [0n, 0n, 0n]);
    return {
      a,
      p,
      self,
      rel,
      xa,
      xp,
      tide,
      parts,
      na: qn2(a),
      np: qn2(p),
      nrel: qn2(rel),
      multiplicative: qn2(rel) === qn2(a) * qn2(p),
      scalar: a[0] * p[0] + xa.reduce((s, x, i) => s + x * xp[i], 0n),
      decomposed: sum3.every((x, i) => x === rel[i + 1])
    };
  })();
  const Q_MAX = 8;
  const PSI0 = 7n;
  const kspin = (m) => PSI0 + (m % 2 ? -PSI0 : PSI0);
  /** The lift of the double cover z ↦ z²: after the base turns by θ = 90°·q, the lift has turned by θ/2; at whole
      turns the sign is (−1)^m. */
  const PARITY = range(Q_MAX + 1).map((q) => {
    const whole = q % 4 === 0,
      m = q / 4,
      base = 90 * q;
    return { q, base, lift: base / 2, whole, m: whole ? m : null, sign: whole ? (m % 2 ? -1 : 1) : null, K: whole ? kspin(m) : null };
  });
  /** Jordan–Wigner on N = 3 modes (8 × 8), all in integers: c c† + c† c = 1, c² = 0, {c_i, c_j} = 0. */
  const JW = (() => {
    const N = 3,
      D = 8;
    const Z = [
        [1n, 0n],
        [0n, -1n]
      ],
      LOW = [
        [0n, 1n],
        [0n, 0n]
      ],
      I2 = [
        [1n, 0n],
        [0n, 1n]
      ];
    const word = (j) => range(N).map((i) => (i < j ? Z : i === j ? LOW : I2));
    const bit = (s, i) => (s >> (N - 1 - i)) & 1;
    const tensor = (ws) => range(D).map((s) => range(D).map((t) => ws.reduce((p, w, i) => p * w[bit(s, i)][bit(t, i)], 1n)));
    const mm = (A, C) => A.map((row) => C[0].map((_, j) => row.reduce((s, x, k) => s + x * C[k][j], 0n)));
    const tp = (A) => A[0].map((_, j) => A.map((r) => r[j]));
    const madd = (A, C) => A.map((r, i) => r.map((x, j) => x + C[i][j]));
    const isId = (A) => A.every((r, i) => r.every((x, j) => x === (i === j ? 1n : 0n)));
    const isZero = (A) => A.every((r) => r.every((x) => x === 0n));
    const ops = range(N).map((j) => tensor(word(j)));
    let anti = 0,
      pairs = 0;
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++) {
        pairs++;
        if (isZero(madd(mm(ops[i], ops[j]), mm(ops[j], ops[i])))) anti++;
      }
    return { N, D, car: ops.filter((c) => isId(madd(mm(c, tp(c)), mm(tp(c), c)))).length, nil: ops.filter((c) => isZero(mm(c, c))).length, anti, pairs };
  })();

  /* ---------- card 5: the transposition map 64 → 64 and the isotropic Schwarzschild throat ---------- */
  const TPERM = range(64).map((b) => 8 * (b & 7) + (b >> 3));
  const BOUNCE = (() => {
    const seen = new Set();
    let two = 0,
      fixed = 0;
    for (let b = 0; b < 64; b++) {
      if (seen.has(b)) continue;
      const c = TPERM[b];
      seen.add(b);
      seen.add(c);
      if (c === b) fixed++;
      else two++;
    }
    const involution = range(64).every((b) => TPERM[TPERM[b]] === b);
    // det of the permutation matrix = (−1)^(number of 2-cycles)
    const det = two % 2 ? -1 : 1;
    // the operator does not see the swap: Ω = Ωᵀ for every state at every stop
    const kept = OPS.flat().every((o) => o.symmetric);
    return { two, fixed, involution, det, kept };
  })();
  /** Isotropic Schwarzschild with M = 1: A(r) = r(1 + 1/(2r))², ι(r) = 1/(4r). */
  const ISO = (() => {
    const A = (r) => times(r, sq(plus(ONE, quo(ONE, times(TWO, r)))));
    const inv = (r) => quo(ONE, times(F(4), r));
    const rs = [F(1, 8), F(1, 4), F(1, 2), F(1), F(2)];
    const rows = rs.map((r) => ({ r, A: A(r), inv: inv(r), mirror: same(A(inv(r)), A(r)), back: same(inv(inv(r)), r) }));
    return { rows, min: A(F(1, 2)), floorOk: rows.every((x) => cmp(x.A, TWO) >= 0), onlyHalf: rows.filter((x) => same(x.A, TWO)).map((x) => fstr(x.r)) };
  })();

  /* ---------- the instances of the evidence boxes ---------- */
  const B = (x) => BigInt(x);
  const qdot = (a, b) => a.reduce((s, x, i) => s + B(x) * B(b[i]), 0n);
  const kq = (a, b) => frac(qdot(a, b) ** 2n, qdot(a, a) * qdot(b, b));
  const detGram3Q = (a, b, c) => minus(minus(minus(plus(ONE, times(TWO, frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qdot(a, a) * qdot(b, b) * qdot(c, c)))), kq(a, b)), kq(b, c)), kq(c, a));
  const TRIAD = detGram3Q([1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 1, 0]);
  /** ℚ(√2) as pairs a + b√2. */
  const s2mul = ([a, b], [c, d]) => [plus(times(a, c), times(TWO, times(b, d))), plus(times(a, d), times(b, c))];
  const BELL2 = s2mul([ZERO, TWO], [ZERO, TWO]);
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const ETA_J = [ZERO, ONE, ZERO];
  const JET = { kappa1: jinv([TWO, TWO, ONE]), cube: jmul(jmul(ETA_J, ETA_J), ETA_J) };
  /** d₂(d₁e) on V = {0, 1, 2, 3} (256 values), and the cone e′(x, y) = F(0, x, y) for F = d₁e (64 triples). */
  const COCHAIN = (() => {
    const e = (x, y) => ((3 * x * x - 2 * y + x * y) % 7) - 3;
    const d1 = (g) => (x, y, z) => g(y, z) + g(x, y) - g(x, z);
    const d2 = (Fn) => (x, y, z, w) => Fn(y, z, w) + Fn(x, y, w) - (Fn(x, z, w) + Fn(x, y, z));
    const Fn = d1(e),
      h = d2(Fn);
    let zero = 0,
      cone = 0;
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) for (let w = 0; w < 4; w++) if (h(x, y, z, w) === 0) zero++;
    const e2 = (x, y) => Fn(0, x, y),
      back = d1(e2);
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) if (back(x, y, z) === Fn(x, y, z)) cone++;
    return { zero, total: 256, cone, triples: 64 };
  })();
  const HURWITZ = (() => {
    const reps = [[2, 0, 0, 0]];
    for (const s of range(8)) reps.push([1, s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1]);
    reps.push([0, 2, 0, 0], [0, 0, 2, 0], [0, 0, 0, 2]);
    return { count: reps.length, unit: reps.filter((u) => qdot(u, u) === 4n).length };
  })();
  /** gravitonPolarizationCount(D) = (D − 2)(D − 1)/2 − 1 with the truncated subtraction of natural numbers. */
  const GRAVITON = [3, 4, 5].map((D) => ({ D, n: Math.max(0, ((D - 2) * (D - 1)) / 2 - 1) }));
  /** The FRACTRAN adder [3/2] from 648 = 2³·3⁴: it halts at 3⁷ and stays there. */
  const FRAC = (() => {
    const prog = [[3n, 2n]];
    const step = (n) => {
      for (const [num, den] of prog) if (n % den === 0n) return (n / den) * num;
      return null;
    };
    const runs = [648n];
    for (let i = 0; i < 8; i++) {
      const m = step(runs[i]);
      runs.push(m === null ? runs[i] : m);
    }
    const haltAt = runs.findIndex((n) => step(n) === null);
    // a step is a function: at every n ≤ 400 at most one successor
    let single = 0;
    for (let n = 1n; n <= 400n; n++) {
      const fired = prog.filter(([, den]) => n % den === 0n).slice(0, 1);
      if (fired.length <= 1) single++;
    }
    return { runs, haltAt, stable: range(5).every((x) => runs[haltAt + x] === runs[haltAt]), single };
  })();
  /** The DeWitt kinetic form K(P) = Tr P² − ½(Tr P)² on 3 × 3 diagonal matrices. */
  const dewitt = (d) => minus(d.reduce((s, x) => plus(s, sq(x)), ZERO), times(F(1, 2), sq(d.reduce((s, x) => plus(s, x), ZERO))));
  const DEWITT = { trace: dewitt([ONE, ONE, ONE]), shear: dewitt([ONE, F(-1), ZERO]) };
  const DOTTIE = (() => {
    let x = 1;
    for (let k = 0; k < 400; k++) x = cs(x);
    const it = [1];
    for (let n = 0; n < 14; n++) it.push(cs(it[n]));
    const bound = range(10).every((n) => abs(it[n + 2] - x) <= Math.sin(1) ** n * (1 - x) + 1e-15);
    return { x, bound };
  })();

  /* ---------- state, rails and cards ---------- */
  const RAILVAR = { operator: 'eta', circle: 'eta', fold: 'k', frame: 'q', bounce: 'eta' };
  const RAILS = { operator: { max: ETA_MAX, rate: 1.6 }, circle: { max: ETA_MAX, rate: 1.6 }, fold: { max: K_MAX, rate: 1.4 }, frame: { max: Q_MAX, rate: 1.6 }, bounce: { max: ETA_MAX, rate: 1.8 } };
  const FRESH = () => ({ eta: 3, k: 5, q: 4, psi: 0 });
  const state = { scene: 'operator', ...FRESH(), lens: 0, cam: 'panorama', sel: null };
  const PRESETS = {
    'state-metric-world-operator-56-plus-8': { scene: 'operator', still: 3, set: { psi: 0 } },
    'entanglement-curvature-pythagorean-circle': { scene: 'circle', still: 6 },
    'uv-ir-folding-and-walsh-relative-time': { scene: 'fold', still: 5 },
    'free-fall-spinor-equivalence-and-klein-parity': { scene: 'frame', still: 4 },
    'unimodular-horizon-bounce-and-panorama': { scene: 'bounce', still: 8, set: { psi: 0 } }
  };
  const DEFAULT = 'state-metric-world-operator-56-plus-8',
    COVER = 'unimodular-horizon-bounce-and-panorama';
  const split2 = (t) => {
    const k = Math.floor(t + 1e-9);
    return { k, f: t - k < 1e-9 ? 0 : t - k };
  };
  function compute(s) {
    const { k: ek, f: ef } = split2(s.eta),
      e = Math.min(ek, ETA_MAX),
      etaF = etaAt(Math.min(s.eta, ETA_MAX));
    const op = OPS[s.psi][e];
    const density = { t: s.eta, e, exact: ef === 0 || e >= ETA_MAX, eta: etaF, op, P: pF(s.psi, etaF), S: 1 - pF(s.psi, etaF), psi: s.psi };
    const bell = { c: CIRCLE[e], E: 1 - etaF, S: 1 - pF(BELL, etaF) };
    const { k: kk, f: kf } = split2(s.k),
      ki = Math.min(kk, K_MAX);
    const fold = { t: s.k, i: ki, exact: kf === 0 || ki >= K_MAX, row: FOLD[ki] };
    const { k: qk, f: qf } = split2(s.q),
      qi = Math.min(qk, Q_MAX);
    const frame = { t: s.q, i: qi, exact: qf === 0 || qi >= Q_MAX, row: PARITY[qi] };
    return { density, bell, fold, frame };
  }
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    operator: { panorama: [-0.55, 0.62], side: [-0.55, 0.16], above: [-0.55, 1.3] },
    circle: { panorama: [-0.12, 1.12], side: [-0.3, 0.5], above: [0, 1.5] },
    fold: { panorama: [-0.5, 0.3], side: [-0.5, 0.06], above: [-0.5, 1.2] },
    frame: { panorama: [-0.62, 0.42], side: [-0.62, 0.1], above: [-0.62, 1.2] },
    bounce: { panorama: [-0.55, 0.48], side: [-0.55, 0.14], above: [-0.55, 1.25] }
  };
  const camFor = (scene, name) => [...(CAMS[scene][name] || CAMS[scene].panorama), 1];
  const START = camFor('operator', 'panorama');
  const opts = { canvas: $('cv'), yaw: START[0], pitch: START[1], radius: 0.3, wheel: false, onChange: () => paint() };
  const sc = kit.solid(stage, opts);
  if (STILL) stage.classList.add('still');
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
  const solid = (key, mesh, s, alpha = 1) => alpha > 0.01 && mesh.faces.length > 0 && sc.poly(alpha < 0.99 ? key + '~' : key, mesh, { edges: P.ink, pick: false, ...s, alpha, occlude: alpha >= 0.99 });
  const surf = (key, f, s, alpha = 1) => alpha > 0.01 && sc.surface(alpha < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: alpha < 0.99 ? alpha : 1, occlude: alpha >= 0.99 });
  /* the lens weights: the exact lens brightens the bars, rulers and arrows, the MODEL lens the ledger, throat and band */
  const weight = () => (state.lens ? { exact: 0.72, model: 1 } : { exact: 1, model: 0.72 });
  /** Boxes merged into one mesh, each with its colour on all six faces. */
  function boxes(list) {
    const vertices = [],
      faces = [],
      colors = [];
    for (const { lo, hi, color } of list) {
      const o = vertices.length;
      for (const z of [lo[2], hi[2]]) for (const [x, y] of [[lo[0], lo[1]], [hi[0], lo[1]], [hi[0], hi[1]], [lo[0], hi[1]]]) vertices.push([x, y, z]);
      for (const f of [
        [3, 2, 1, 0],
        [4, 5, 6, 7],
        [0, 1, 5, 4],
        [1, 2, 6, 5],
        [2, 3, 7, 6],
        [3, 0, 4, 7]
      ]) {
        faces.push(f.map((i) => i + o));
        colors.push(color);
      }
    }
    return { mesh: { vertices, faces }, colors };
  }
  const putBoxes = (key, list, alpha = 1, edges) => {
    if (!list.length) return;
    const { mesh, colors } = boxes(list);
    solid(key, mesh, { colors, edges: edges || P.ink }, alpha);
  };

  /* ---------- the operator drawn: the plate, 64 bars, the lost share, the ledger column and the η ruler ---------- */
  const CP = 0.25,
    BW = 0.088,
    PH = 4 * CP + 0.07,
    HMAX = 1.2,
    LED = [PH + 0.46, 0.0],
    LW = 0.13,
    HL = 1.2;
  const cellAt = (i, j, c = [0, 0, 0]) => add(c, [(j - 3.5) * CP, (3.5 - i) * CP, 0]);
  const rulerAt = (t, c = [0, 0, 0]) => add(c, [-PH + (2 * PH * clamp(t, 0, ETA_MAX)) / ETA_MAX, -PH - 0.24, 0.0]);
  /** The height of entry (i, j) at η (a number), and at η = 0. */
  function barH(k, i, j, eta) {
    const v = PSIS[k].v,
      top = fval(DENS[k].top),
      N2 = Number(DENS[k].N2);
    const x = (v[i] * v[j]) / N2;
    return { h: (HMAX * x * (i === j ? 1 : 1 - eta)) / top, h0: (HMAX * x) / top, zero: v[i] * v[j] === 0 };
  }
  function drawOperator(m, c = [0, 0, 0], ghosts = 0.34) {
    const w = weight(),
      k = m.density.psi,
      eta = m.density.eta;
    putBoxes('plate', [{ lo: add(c, [-PH, -PH, -0.07]), hi: add(c, [PH, PH, 0]), color: P.faint }]);
    const bars = [],
      lost = [];
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const { h, h0, zero } = barH(k, i, j, eta);
        if (zero) continue;
        const p = cellAt(i, j, c);
        if (h > 1e-4) bars.push({ lo: add(p, [-BW, -BW, 0]), hi: add(p, [BW, BW, h]), color: i === j ? P.violet : P.cyan });
        if (i !== j && h0 - h > 1e-4) lost.push({ lo: add(p, [-BW * 0.98, -BW * 0.98, h]), hi: add(p, [BW * 0.98, BW * 0.98, h0]), color: P.magenta });
      }
    putBoxes('bars', bars, 1);
    putBoxes('lost', lost, ghosts, P.magenta);
  }
  /** The ledger column of height 1: the diagonal purity (violet), the off-diagonal purity (cyan) and S (magenta). */
  function drawLedger(m, c = [0, 0, 0], marks = false) {
    const k = m.density.psi,
      floor = fval(DENS[k].floor),
      Pn = m.density.P;
    const base = add(c, [LED[0], LED[1], 0]);
    const seg = (z0, z1, color) => ({ lo: add(base, [-LW, -LW, z0 * HL]), hi: add(base, [LW, LW, z1 * HL]), color });
    const list = [seg(0, floor, P.violet)];
    if (Pn - floor > 1e-4) list.push(seg(floor, Pn, P.cyan));
    if (1 - Pn > 1e-4) list.push(seg(Pn, 1, P.magenta));
    putBoxes('ledger', list);
    if (marks) {
      // the floor of the purity and the cap of the entropy: thin ink frames round the column
      const ring = (z) => [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([x, y]) => add(base, [x * (LW + 0.05), y * (LW + 0.05), z * HL]));
      tube('floorRing', ring(floor), P.ink, 0.006, 0.9, 0.2);
    }
  }
  function drawRuler(c = [0, 0, 0]) {
    sc.line([rulerAt(0, c), rulerAt(ETA_MAX, c)], { color: P.ink, width: 1.4, alpha: 0.75 });
    for (let e = 0; e <= ETA_MAX; e++) {
      const p = rulerAt(e, c);
      sc.line([add(p, [0, -0.05, 0]), add(p, [0, 0.05, 0])], { color: P.ink, width: 1.2, alpha: 0.75 });
    }
  }

  /* ---------- card 2 drawn: the unit square, the gnomon and the quarter circle, from above ---------- */
  const US = 1.7,
    UO = [-US / 2, -US / 2, 0];
  const uv = (a, b, z = 0) => add(UO, [a * US, b * US, z]);
  const circlePt = (eta, z = 0.11) => uv(1 - eta, Math.sqrt(Math.max(0, eta * (2 - eta))), z);
  function drawCircle(m) {
    const E = m.bell.E,
      w = weight();
    const list = [];
    if (E > 1e-4) list.push({ lo: uv(0, 0, 0), hi: uv(E, E, 0.1), color: P.cyan });
    if (1 - E > 1e-4) {
      list.push({ lo: uv(E, 0, 0), hi: uv(1, 1, 0.05), color: P.magenta });
      if (E > 1e-4) list.push({ lo: uv(0, E, 0), hi: uv(E, 1, 0.05), color: P.magenta });
    }
    putBoxes('square', list, 1, P.ink);
    // the unit quarter circle, the classical CHSH boundary at E = 3/7 and the right triangle O, (E, 0), Q
    tube('arc', sample(64, (t) => uv(cs((PI / 2) * t), sn((PI / 2) * t), 0.11)), P.ink, 0.008, 0.9 * w.exact + 0.1, 0.2);
    const Ec = fval(minus(ONE, ETA_C));
    sc.line([uv(Ec, 0, 0.12), uv(Ec, 1, 0.12)], { color: P.ink, width: 1.2, dash: [5, 4], alpha: 0.85 });
    const Q = circlePt(m.density.eta);
    tube('legE', [uv(0, 0, 0.13), uv(E, 0, 0.13)], P.cyan, 0.016, 1, 0.45);
    tube('legK', [uv(E, 0, 0.13), Q], P.magenta, 0.016, 1, 0.45);
    tube('hyp', [uv(0, 0, 0.13), Q], P.violet, 0.012, 1, 0.35);
    for (const e of STATIONS) sc.bead(circlePt(fval(ETAS[e]), 0.13), { color: P.ink, r: 3.5, key: 'st' + e });
  }

  /* ---------- card 3 drawn: the stereographic sphere, the throat cap and the two slices ---------- */
  const SL = [2.25, 0, -0.4],
    SP = 0.1,
    SB = 0.036;
  const slicePlate = (row) => add(SL, [0, row ? -0.62 : 0.62, 0]);
  const lonOf = (k) => Math.atan2(fval(k[1]), fval(k[0]));
  /** The longitude of the meridian plane at a rail value t: 0 along the k_x axis, turning to (3, 4, 0) on the last step. */
  const lonAt = (t) => {
    const i = clamp(t, 0, K_MAX),
      k0 = Math.min(Math.floor(i), K_MAX - 1),
      f = i - k0;
    return lerp(lonOf(KSTOPS[k0]), lonOf(KSTOPS[k0 + 1]), f);
  };
  function drawFold(m) {
    const w = weight(),
      phi = lonAt(m.fold.t),
      e = [cs(phi), sn(phi), 0],
      n = [-sn(phi), cs(phi), 0];
    // a glass shell, so that the meridian disk and its chords inside stay visible
    sc.glass('ball', [0, 0, 0], 1, { color: P.cyan, alpha: 0.06, rim: 0.32 });
    // the meridian disk through the poles and the current point, coloured by d²(k, t∞) = (1 + z)/2: violet at the
    // throat, cyan at the infrared pole
    surf('disk', (u, v) => add(scale(e, v * cs(u)), [0, 0, v * sn(u)]), { u: [0, TAU], v: [0, 0.992], nu: 96, nv: 14, value: (u, v) => (1 + v * sn(u)) / 2, colors: [P.violet, P.cyan], range: [0, 1], grid: { every: [8, 7], alpha: 0.12 } });
    // the cap z < −3/4 (1/8 of the area) as an opaque violet shell
    const vc = Math.acos(-0.75);
    surf('cap', (u, v) => [sn(v) * cs(u), sn(v) * sn(u), cs(v)], { u: [0, TAU], v: [vc, PI], nu: 72, nv: 8, color: P.violet }, 0.5);
    sc.circle([0, 0, -0.75], [0, 0, 1], Math.sqrt(1 - 0.5625) * 1.01, { color: P.violet, width: 2.2 });
    sc.circle([0, 0, 0], [0, 0, 1], 1.004, { color: P.ink, width: 1.4, dash: [6, 5] });
    tube('rim', sample(96, (t) => add(scale(e, 1.0 * cs(TAU * t)), [0, 0, sn(TAU * t)])), P.ink, 0.006, 0.8, 0.2);
    FOLD.forEach((row, i) => i !== m.fold.i && sc.bead(foldPt(row.k), { color: P.ink, r: 3, key: 'k' + i }));
    const here = handleWorld(m.fold.t, 1);
    const N = [0, 0, 1],
      S = [0, 0, -1];
    tube('chordN', [N, here], P.cyan, 0.014, w.exact, 0.45);
    tube('chordS', [S, here], P.magenta, 0.014, w.exact, 0.45);
    // Thales: the right angle at the point, a small square in the disk
    const a1 = unit(sub(N, here)),
      a2 = unit(sub(S, here)),
      c1 = add(here, scale(a1, 0.09)),
      c2 = add(here, scale(a2, 0.09));
    sc.line([c1, add(c1, scale(a2, 0.09)), c2], { color: P.ink, width: 1.4 });
    const inv = m.fold.row.inv;
    if (m.fold.exact && inv && m.fold.i > 0 && m.fold.i !== 3) {
      const mirror = foldPt(inv);
      sc.bead(mirror, { color: P.violet, r: 4.5, key: 'mirror' });
      sc.line([here, mirror], { color: P.violet, width: 1.2, dash: [4, 4], alpha: 0.85 });
    }
    void n;
    // the two slices of the basis state at η = 1: computational (one bar, S = 0) and Walsh (8 bars + 56 lost, S = 7/8)
    for (const row of [0, 1]) {
      const c = slicePlate(row),
        hw = 4 * SP + 0.03;
      putBoxes('slicePlate' + row, [{ lo: add(c, [-hw, -hw, -0.04]), hi: add(c, [hw, hw, 0]), color: P.faint }]);
      const bars = [],
        lost = [];
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 8; j++) {
          const p = add(c, [(j - 3.5) * SP, (3.5 - i) * SP, 0]);
          if (row === 0) {
            if (i === 0 && j === 0) bars.push({ lo: add(p, [-SB, -SB, 0]), hi: add(p, [SB, SB, 0.45]), color: P.violet });
          } else if (i === j) bars.push({ lo: add(p, [-SB, -SB, 0]), hi: add(p, [SB, SB, 0.45]), color: P.violet });
          else lost.push({ lo: add(p, [-SB, -SB, 0]), hi: add(p, [SB, SB, 0.45]), color: P.magenta });
        }
      putBoxes('sliceBars' + row, bars);
      putBoxes('sliceLost' + row, lost, 0.3, P.magenta);
    }
  }

  /* ---------- card 4 drawn: the free-fall arrows and the Moebius band ---------- */
  const OF = [-1.6, 0.1, -0.3],
    FS = 1 / 8.5,
    OM = [1.25, 0.1, -0.05],
    RM = 0.72,
    BWM = 0.24;
  const fv = (v) => v.map((x) => Number(x) * FS);
  const mobC = (u) => add(OM, [RM * cs(u), RM * sn(u), 0]);
  const mobD = (u) => add(scale([cs(u), sn(u), 0], cs(u / 2)), [0, 0, sn(u / 2)]);
  const mobN = (u) => unit(cross([-sn(u), cs(u), 0], mobD(u)));
  const arrowAt = (q) => {
    const u = (q * PI) / 2,
      base = mobC(u);
    return { base, tip: add(base, scale(mobN(u), 0.42)) };
  };
  function drawFrame(m) {
    const w = weight();
    // the axes of the frame and its flat point: conj(a)·a = (15, 0, 0, 0)
    for (const e of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) sc.line([OF, add(OF, scale(e, 0.5))], { color: P.ink, width: 1, alpha: 0.55 });
    sc.bead(OF, { color: P.violet, r: 5, key: 'flat' });
    const [p1, p2, p3] = FRAME.parts.map(fv);
    const A1 = add(OF, p1),
      A2 = add(A1, p2),
      A3 = add(A2, p3);
    // the area spanned by x_a and x_p: the source of the cross term
    sc.fan([OF, add(OF, fv(FRAME.xa)), add(add(OF, fv(FRAME.xa)), fv(FRAME.xp)), add(OF, fv(FRAME.xp))], { fill: P.magenta, alpha: 0.18 * w.exact + 0.04, color: P.magenta, width: 1 });
    sc.arrow(OF, add(OF, fv(FRAME.xa)), { color: P.cyan, width: 1.3, dash: [4, 3], alpha: 0.8 });
    sc.arrow(OF, A1, { color: P.cyan, width: 2.4 });
    sc.arrow(A1, A2, { color: P.cyan, width: 2.4 });
    sc.arrow(A2, A3, { color: P.magenta, width: 2.6 });
    sc.arrow(OF, A3, { color: P.violet, width: 3.2 });
    // the Moebius band, one colour; light and shade come from the camera only
    surf('mobius', (u, v) => add(mobC(u), scale(mobD(u), v * BWM)), { u: [0, TAU], v: [-1, 1], nu: 120, nv: 10, color: P.violet, grid: { every: [10, 5], alpha: 0.14 } });
    tube('mobMid', sample(96, (t) => add(mobC(TAU * t), scale(mobN(TAU * t), 0.004))), P.ink, 0.006, 0.6, 0.2);
    const start = arrowAt(0);
    sc.arrow(start.base, start.tip, { color: P.cyan, width: 2.2, alpha: 0.85 });
    // the trail of the carried arrow tip
    const q = clamp(m.frame.t, 0, Q_MAX);
    if (q > 0.02) tube('trail', sample(Math.max(4, Math.round(24 * q)), (t) => arrowAt(q * t).tip), P.ink, 0.005, 0.55, 0.2);
  }

  /* ---------- card 5 drawn: the transposition arcs, the floor and the cap, and the throat ---------- */
  const OT = [-2.05, 0.15, 0.55],
    TZ = 0.3,
    TR = 0.15;
  const neck = (u, phi) => add(OT, [TR * Math.cosh(u / 2) ** 2 * cs(phi), TR * Math.cosh(u / 2) ** 2 * sn(phi), u * TZ]);
  function drawBounce(m) {
    const w = weight(),
      k = m.density.psi;
    // one arc per supported off-diagonal pair (28 for [1⁸], 0 for [1, 0⁷]): the transposition sends slot (i, j) to (j, i); the diagonal stays
    const top = (i, j) => {
      const { h, h0 } = barH(k, i, j, m.density.eta);
      return add(cellAt(i, j), [0, 0, Math.max(h, h0) + 0.02]);
    };
    for (let i = 0; i < 8; i++)
      for (let j = i + 1; j < 8; j++) {
        if (barH(k, i, j, 0).zero) continue;
        const a = top(i, j),
          b = top(j, i),
          lift = 0.18 + 0.05 * (j - i);
        tube(`tr${i}${j}`, sample(16, (t) => add(lerp3(a, b, t), [0, 0, lift * 4 * t * (1 - t)])), P.violet, 0.0045, 0.55 * w.exact + 0.25, 0.3);
      }
    // the neck of isotropic Schwarzschild: A = 2M cosh²(u/2), its waist A = 2M at u = 0
    surf('neck', (u, v) => neck(u, v), { u: [-2.1, 2.1], v: [0, TAU], nu: 48, nv: 48, color: P.violet, grid: { every: [6, 8], alpha: 0.14 } }, 1);
    sc.circle([OT[0], OT[1], OT[2]], [0, 0, 1], TR * 1.04, { color: P.ink, width: 2 });
  }
  const lerp3 = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));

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
  function extentPts(m) {
    const s = state.scene,
      pts = [];
    if (s === 'operator' || s === 'bounce') {
      for (const [x, y] of [[-PH, -PH], [PH, PH], [PH, -PH], [-PH, PH]]) pts.push([x, y, -0.07], [x, y, HMAX]);
      pts.push(rulerAt(-0.4), rulerAt(ETA_MAX + 0.4));
      pts.push([LED[0] + 0.2, 0.2, 0], [LED[0] + 0.2, -0.2, HL + 0.15], [LED[0] - 0.2, 0.2, HL + 0.15]);
      if (s === 'bounce') pts.push(neck(-2.1, 0), neck(-2.1, PI), neck(2.1, 0), neck(2.1, PI), neck(2.1, PI / 2), neck(-2.1, -PI / 2), [0, 0, HMAX + 0.62]);
    } else if (s === 'circle') pts.push(uv(-0.06, -0.08), uv(1.08, 1.08, 0.12), uv(1.08, -0.08), uv(-0.06, 1.08));
    else if (s === 'fold') {
      for (const p of [[1.1, 0, 0], [-1.1, 0, 0], [0, 1.1, 0], [0, -1.1, 0], [0, 0, 1.15], [0, 0, -1.15]]) pts.push(p);
      for (const row of [0, 1]) {
        const c = slicePlate(row),
          hw = 4 * SP + 0.05;
        pts.push(add(c, [hw, hw, 0.5]), add(c, [-hw, -hw, -0.05]), add(c, [hw, -hw, -0.05]), add(c, [-hw, hw, 0.5]));
      }
    } else if (s === 'frame') {
      const [p1, p2, p3] = FRAME.parts.map(fv);
      const A1 = add(OF, p1),
        A2 = add(A1, p2),
        A3 = add(A2, p3);
      pts.push(OF, A1, A2, A3, add(OF, fv(FRAME.xa)), add(OF, [0.5, 0.5, 0.5]));
      for (const u of sample(12, (t) => TAU * t)) pts.push(add(mobC(u), scale(mobD(u), BWM)), add(mobC(u), scale(mobD(u), -BWM)));
      for (let q = 0; q <= Q_MAX; q++) pts.push(arrowAt(q).tip);
    }
    return pts;
  }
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
    const key = [state.scene, state.lens, state.psi, document.documentElement.dataset.lang, W, H, STILL].join();
    if (key !== title.key || STILL) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, box.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    const [x0, x1, y0, y1] = grow(around(extentPts()), 0.1);
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- words: names, title, legend, notes and labels ---------- */
  const SCENE_NAME = {
    operator: [
      ['世界算符 · P + S', 'World operator · P + S'],
      ['态即度规 · 8<sub>GR</sub> + 56<sub>QM</sub>', 'State is metric · 8<sub>GR</sub> + 56<sub>QM</sub>']
    ],
    circle: [
      ['单位方形 · E² + 2S', 'Unit square · E² + 2S'],
      ['纠缠—曲率互补圆', 'Entanglement–curvature circle']
    ],
    fold: [
      ['球极折叠 · 两段弦距', 'Stereographic fold · two chords'],
      ['紫外—红外折叠与相对时间', 'UV–IR fold and relative time']
    ],
    frame: [
      ['conj(a)·p · 提升符号', 'conj(a)·p · sign of the lift'],
      ['自由落体与克莱因奇偶', 'Free fall and Klein parity']
    ],
    bounce: [
      ['η → 1 · 转置 64 → 64', 'η → 1 · transposition 64 → 64'],
      ['视界封顶、防火墙与反弹', 'Horizon cap, firewall and bounce']
    ]
  };
  const PQ = 'P',
    SQ = 'S';
  const etaText = (d) => (d.exact ? `η = ${ETA_TEXT[d.e]}` : `η ${approx(d.eta, 2)}`);
  function bigline(m) {
    const s = state.scene,
      d = m.density,
      op = d.op,
      c = m.bell.c,
      fo = m.fold,
      fr = m.frame;
    const key = {
      operator: () => (d.exact ? `${etaText(d)} · ${fstr(op.P)} + ${fstr(op.S)} = 1` : `${etaText(d)} · ${PQ} ${approx(d.P, 3)}`),
      circle: () => (d.exact ? `${etaText(d)} · ${fstr(c.E2)} + ${fstr(c.twoS)} = 1` : `${etaText(d)} · E ${approx(m.bell.E, 3)}`),
      fold: () => (fo.exact ? `k = ${fo.row.text} · ${fstr(fo.row.d0)} + ${fstr(fo.row.dInf)} = 1` : `k ${approx(fo.t, 2)}`),
      frame: () => (fr.exact && fr.row.whole ? `${fr.row.base}° · (−1)<sup>m</sup> = ${fr.row.sign > 0 ? '+1' : '−1'}` : `${fr.exact ? fr.row.base : Math.round(90 * fr.t)}°`),
      bounce: () => (d.exact ? `${etaText(d)} · ${SQ} = ${fstr(op.S)} · ${PQ} = ${fstr(op.P)}` : `${etaText(d)} · ${SQ} ${approx(d.S, 3)}`)
    };
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${key[s]()}</span>`;
  }
  function subline(m) {
    const lens = state.lens,
      d = m.density,
      op = d.op;
    switch (state.scene) {
      case 'operator': {
        if (!d.exact)
          return same(DENS[d.psi].floor, ONE)
            ? L('η 在两档之间：单格基态无青色非对角柱，紫色对角柱与账柱总高保持 1。', 'η between two stops: the single-slot basis seed has no cyan off-diagonal bars, so the violet diagonal bar and ledger keep height 1.')
            : L('η 在两档之间：青色柱一起变矮，紫色对角柱不动，账柱总高不变。', 'η between two stops: the cyan bars shrink together, the violet diagonal stays, the ledger keeps its height.');
        const ghz = OPS[1][4];
        return lens
          ? L(`8 个紫色对角格是度规核，56 个青色格是干涉壳；品红是退相干转成的曲率熵 S = ${fstr(op.S)}。选 GHZ8、推到 η = 2/5：${fstr(ghz.P)} + ${fstr(ghz.S)} = 1。`, `The 8 violet diagonal cells are the metric core, the 56 cyan cells the interference shell; magenta is the curvature entropy S = ${fstr(op.S)} that dephasing makes. Choose GHZ8 and push to η = 2/5: ${fstr(ghz.P)} + ${fstr(ghz.S)} = 1.`)
          : L(`Tr Ω = ${fstr(op.trace)}；${PQ} = Tr Ω² = 对角 ${fstr(op.diag)} + 非对角 ${fstr(op.off)} = ${fstr(op.P)}，${SQ} = η(2 − η)(N⁴ − D₄)/N⁴ = ${fstr(op.closed)}。`, `Tr Ω = ${fstr(op.trace)}; ${PQ} = Tr Ω² = diagonal ${fstr(op.diag)} + off-diagonal ${fstr(op.off)} = ${fstr(op.P)}, ${SQ} = η(2 − η)(N⁴ − D₄)/N⁴ = ${fstr(op.closed)}.`);
      }
      case 'circle': {
        const c = m.bell.c;
        if (!d.exact) return L('η 在两档之间：青色方块缩小，品红曲尺变宽，两块面积之和仍是单位方形。', 'η between two stops: the cyan square shrinks, the magenta gnomon widens, and together they still fill the unit square.');
        const tag = c.root ? L(`，Q = (${fstr(c.E)}, ${fstr(c.root)}) 是有理点`, `, and Q = (${fstr(c.E)}, ${fstr(c.root)}) is a rational point`) : '';
        const v = c.viol > 0 ? L('超过经典界 2', 'above the classical bound 2') : c.viol === 0 ? L('恰为经典界 2', 'exactly the classical bound 2') : L('低于 2', 'below 2');
        return lens
          ? L(`纠缠余量 E = 1 − η 与曲率 2S 在同一个单位圆上此消彼长；CHSH ⟨C⟩ = ${fstr(c.chsh)}，${v}${tag}。`, `The entanglement margin E = 1 − η and the curvature 2S trade along one unit circle; CHSH ⟨C⟩ = ${fstr(c.chsh)}, ${v}${tag}.`)
          : L(`E² = (1 − η)² = ${fstr(c.E2)}，2S<sub>Bell</sub> = η(2 − η) = ${fstr(c.twoS)}，和为 ${fstr(c.sum)}；⟨C⟩ = (7/5)(2 − η) = ${fstr(c.chsh)}，${v}${tag}。`, `E² = (1 − η)² = ${fstr(c.E2)}, 2S<sub>Bell</sub> = η(2 − η) = ${fstr(c.twoS)}, sum ${fstr(c.sum)}; ⟨C⟩ = (7/5)(2 − η) = ${fstr(c.chsh)}, ${v}${tag}.`);
      }
      case 'fold': {
        const fo = m.fold,
          r = fo.row;
        if (!fo.exact) return L('k 在两档之间：琥珀点沿经线滑向南极的喉道帽。', 'k between two stops: the amber point slides along the meridian towards the throat cap at the south pole.');
        const inv = r.inv && fo.i > 0 && fo.i !== 3 ? L(`；反演 k/‖k‖² 的 d²(·, 0) = ${fstr(r.invD0)}，与 d²(k, t<sub>∞</sub>) 相同`, `; the inversion k/‖k‖² has d²(·, 0) = ${fstr(r.invD0)}, the same as d²(k, t<sub>∞</sub>)`) : '';
        const cap = r.cap ? L(`${fstr(r.dInf)} &lt; 1/8：落进喉道帽`, `${fstr(r.dInf)} &lt; 1/8: inside the throat cap`) : L(`${fstr(r.dInf)} ≥ 1/8：在帽外`, `${fstr(r.dInf)} ≥ 1/8: outside the cap`);
        return lens
          ? L(`泰勒斯直角：青弦与品红弦的平方和是直径²。${cap}${inv}。右边两块板是同一个基态：计算基切片 S = 0（时钟冻结），沃尔什切片 S = 7/8。`, `A Thales right angle: the cyan and magenta chords square to the diameter². ${cap}${inv}. The two plates on the right are one basis state: S = 0 in the computational slice (the clock frozen), S = 7/8 in the Walsh slice.`)
          : L(`‖k‖² = ${fstr(r.n2)}：d²(k, 0) = ${fstr(r.d0)}，d²(k, t<sub>∞</sub>) = ${cap}${inv}。`, `‖k‖² = ${fstr(r.n2)}: d²(k, 0) = ${fstr(r.d0)}, d²(k, t<sub>∞</sub>) = ${cap}${inv}.`);
      }
      case 'frame': {
        const fr = m.frame,
          row = fr.row;
        const head = L(`conj(a)·a = (${FRAME.self.map(int).join(', ')})，conj(a)·p = (${FRAME.rel.map(int).join(', ')})，叉乘项 (${FRAME.tide.map(int).join(', ')})`, `conj(a)·a = (${FRAME.self.map(int).join(', ')}), conj(a)·p = (${FRAME.rel.map(int).join(', ')}), cross term (${FRAME.tide.map(int).join(', ')})`);
        if (!fr.exact || !row.whole) return `${head}${L('；箭头沿莫比乌斯带走，提升转过底角的一半。', '; the arrow travels along the Moebius band, and the lift turns by half the base angle.')}`;
        return lens
          ? L(`标架自己的位置是 [1:0:0:0]：局部的引力消失；邻近事件的潮汐留在叉乘项里。${row.base}°：K(7, ${row.m}) = ${row.K}${row.sign < 0 ? '（物质，相消）' : '（几何，相长）'}。`, `The frame sits at [1:0:0:0]: local gravity is gone; the tide of the nearby event stays in the cross term. ${row.base}°: K(7, ${row.m}) = ${row.K}${row.sign < 0 ? ' (matter, cancelling)' : ' (geometry, adding)'}.`)
          : `${head}${L(`；${row.base}°：提升符号 ${row.sign > 0 ? '+1' : '−1'}，K(7, ${row.m}) = 7 ${row.sign > 0 ? '+' : '−'} 7 = ${row.K}。`, `; ${row.base}°: sign of the lift ${row.sign > 0 ? '+1' : '−1'}, K(7, ${row.m}) = 7 ${row.sign > 0 ? '+' : '−'} 7 = ${row.K}.`)}`;
      }
      default: {
        const fl = DENS[d.psi].floor;
        if (!d.exact)
          return same(fl, ONE)
            ? L('η 在两档之间：单格基态没有非对角相干，账柱纯度恒为 1。', 'η between two stops: the single-slot basis seed has no off-diagonal coherence, so P stays at 1.')
            : L(`η 在两档之间：账柱的纯度向 ${fstr(fl)} 的地板下降。`, `η between two stops: the purity of the ledger falls towards the floor ${fstr(fl)}.`);
        return lens
          ? L(`${SQ} 封顶在 ${fstr(minus(ONE, fl))}、${PQ} 停在防火墙 ${fstr(fl)} &gt; 0；转置把 (i, j) 送到 (j, i)：28 对交换、8 个不动，det = (−1)<sup>28</sup> = 1。喉上 A ≥ 2M；r → 0 不是零面积的点，那里 A → ∞。`, `${SQ} stops at the cap ${fstr(minus(ONE, fl))} and ${PQ} at the firewall ${fstr(fl)} &gt; 0; the transposition sends (i, j) to (j, i): 28 swaps and 8 fixed slots, det = (−1)<sup>28</sup> = 1. On the throat A ≥ 2M; r → 0 is no point of zero area, there A → ∞.`)
          : L(`${PQ} = ${fstr(op.P)}，${SQ} = ${fstr(op.S)}；η = 1 时 ${PQ} = D₄/N⁴ = ${fstr(fl)}。转置置换 M：M² = 1，det M = 1，MΩ = Ω。A(r) = r(1 + M/(2r))² ≥ 2M，等号恰在 r = M/2。`, `${PQ} = ${fstr(op.P)}, ${SQ} = ${fstr(op.S)}; at η = 1, ${PQ} = D₄/N⁴ = ${fstr(fl)}. The transposition map M: M² = 1, det M = 1, MΩ = Ω. A(r) = r(1 + M/(2r))² ≥ 2M, with equality exactly at r = M/2.`);
      }
    }
  }
  function legendItems() {
    const s = state.scene,
      lens = state.lens,
      out = [];
    if (s === 'operator' || s === 'bounce') {
      out.push(['vi', lens ? L('8<sub>GR</sub> 对角格', '8<sub>GR</sub> diagonal') : L('对角 Ω<sub>ii</sub>', 'diagonal Ω<sub>ii</sub>')]);
      out.push(['cy', lens ? L('56<sub>QM</sub> 相干格', '56<sub>QM</sub> coherence') : L('非对角 Ω<sub>ij</sub>', 'off-diagonal Ω<sub>ij</sub>')]);
      out.push(['mg', L('丢掉的 · S', 'lost · S')]);
      if (s === 'bounce') {
        const nDiag = PSIS[state.psi].v.filter((x) => x !== 0).length,
          nArcs = (nDiag * (nDiag - 1)) / 2;
        out.push(['vi', nArcs === 0 ? L('0 条转置弧 · 施瓦西喉', '0 transpose arcs · throat') : L(`${nArcs} 条转置弧 · 喉`, `${nArcs} transpose ${nArcs === 1 ? 'arc' : 'arcs'} · throat`)]);
      }
    } else if (s === 'circle') {
      out.push(['cy', 'E² = (1 − η)²'], ['mg', '2S = η(2 − η)'], ['vi', L('半径 1', 'radius 1')], ['ik', L('η<sub>c</sub> = 4/7 · 站', 'η<sub>c</sub> = 4/7 · stations')]);
    } else if (s === 'fold') {
      out.push(['cy', 'd²(k, 0)'], ['mg', 'd²(k, t<sub>∞</sub>)'], ['vi', L('1/8 喉道帽 · 反演点 · 对角', '1/8 throat cap · inversion · diagonal')], ['mg', L('沃尔什切片丢掉的 7/8', '7/8 lost in the Walsh slice')]);
    } else {
      out.push(['cy', 'w<sub>a</sub>x<sub>p</sub>, −w<sub>p</sub>x<sub>a</sub>'], ['mg', '−x<sub>a</sub> × x<sub>p</sub>'], ['vi', L('conj(a)·p · 莫比乌斯带', 'conj(a)·p · Moebius band')]);
    }
    out.push(['am', s === 'operator' || s === 'bounce' ? L('当前的量 · 选中的格', 'current quantity · chosen entry') : L('当前的量', 'current quantity')]);
    const merged = [];
    for (const [k, t] of out) {
      const hit = merged.find((x) => x[0] === k);
      if (hit) hit[1] += ' · ' + t;
      else merged.push([k, t]);
    }
    return merged;
  }
  function noteOf() {
    switch (state.scene) {
      case 'operator':
        return {
          long: [
            '8 × 8 的世界算符立成 64 根柱：紫色的 8 根对角柱不随 η 变，青色的 56 根非对角柱按 (1 − η) 变矮，变矮的那一截成了品红的半透明块。右边的账柱总高恒为 1：紫 + 青是纯度 P，品红是 S。把时间轴推到 η = 1/3，均匀态读出 37/72 + 35/72 = 1。',
            'The 8 × 8 world operator stands as 64 bars: the 8 violet diagonal bars do not move with η, the 56 cyan off-diagonal bars shrink by (1 − η), and what they lose turns into translucent magenta blocks. The ledger column on the right always has height 1: violet plus cyan is the purity P, magenta is S. Push the rail to η = 1/3 and the uniform state reads 37/72 + 35/72 = 1.'
          ],
          fig: ['η = 1/3：紫色对角不动，青色相干变矮；P + S = 37/72 + 35/72 = 1。', 'η = 1/3: the violet diagonal stays and the cyan coherence shrinks; P + S = 37/72 + 35/72 = 1.']
        };
      case 'circle':
        return {
          long: [
            '从上往下看单位方形：青色方块的边长是 E = 1 − η，面积 E²；剩下的品红曲尺面积是 η(2 − η) = 2S<sub>Bell</sub>，两块合起来恰好是单位方形。青色与品红的两条边和紫色的半径 1 围成直角三角形，顶点 Q 在单位圆上。虚线是 CHSH 的经典界：η = 4/7 时 ⟨C⟩ = 2，9/49 + 40/49 = 1。',
            'The unit square from above: the cyan square has side E = 1 − η and area E²; the magenta gnomon left over has area η(2 − η) = 2S<sub>Bell</sub>, and together they fill the unit square exactly. The cyan and magenta legs and the violet radius 1 make a right triangle whose corner Q lies on the unit circle. The dashed line is the classical CHSH bound: at η = 4/7, ⟨C⟩ = 2 and 9/49 + 40/49 = 1.'
          ],
          fig: ['η = 4/7：⟨C⟩ = 2，青色 9/49 加品红 40/49 正好是 1。', 'η = 4/7: ⟨C⟩ = 2, and the cyan 9/49 plus the magenta 40/49 is exactly 1.']
        };
      case 'fold':
        return {
          long: [
            '动量平面折到球上：北极是 0，南极是喉 t<sub>∞</sub>。琥珀点到两极的青弦与品红弦在点上成直角，所以 d²(k, 0) + d²(k, t<sub>∞</sub>) = 1。南极的紫色帽是 d²(k, t<sub>∞</sub>) &lt; 1/8，恰占球面的 1/8；k = 3 时 1/10 &lt; 1/8，落进帽里。右边两块板是同一个基态在 η = 1：计算基里只有一根柱（S = 0），沃尔什切片里 56 份相干都丢掉（S = 7/8）。',
            'The momentum plane folded onto a sphere: 0 at the north pole, the throat t<sub>∞</sub> at the south pole. The cyan and magenta chords from the amber point to the two poles meet at a right angle, so d²(k, 0) + d²(k, t<sub>∞</sub>) = 1. The violet cap at the south pole is d²(k, t<sub>∞</sub>) &lt; 1/8, exactly 1/8 of the sphere; at k = 3, 1/10 &lt; 1/8 and the point is in the cap. The two plates on the right are one basis state at η = 1: one bar in the computational slice (S = 0), all 56 coherences lost in the Walsh slice (S = 7/8).'
          ],
          fig: ['k = 3：1/10 &lt; 1/8，琥珀点落进南极的紫色喉道帽。', 'k = 3: 1/10 &lt; 1/8, and the amber point lands in the violet throat cap at the south pole.']
        };
      case 'frame':
        return {
          long: [
            '左边：两段青色箭头 w<sub>a</sub>x<sub>p</sub> 与 −w<sub>p</sub>x<sub>a</sub> 接上品红的叉乘项 (8, 6, −12)，合成紫色的 conj(a)·p 的向量部 (5, 12, −11)；品红平行四边形是 x<sub>a</sub> 与 x<sub>p</sub> 张成的面积。右边：琥珀箭头立在莫比乌斯带上随时间轴绕行，转 360° 时与青色起始箭头反向（−1），转 720° 才回来（+1）。',
            'Left: the two cyan arrows w<sub>a</sub>x<sub>p</sub> and −w<sub>p</sub>x<sub>a</sub> join the magenta cross term (8, 6, −12) and add up to the violet vector part (5, 12, −11) of conj(a)·p; the magenta parallelogram is the area spanned by x<sub>a</sub> and x<sub>p</sub>. Right: the amber arrow stands on a Moebius band and travels round with the rail; after 360° it points against the cyan starting arrow (−1), and only after 720° is it back (+1).'
          ],
          fig: ['360°：琥珀箭头与青色起始箭头反向，K(7, 1) = 7 − 7 = 0。', '360°: the amber arrow points against the cyan starting arrow, K(7, 1) = 7 − 7 = 0.']
        };
      default: {
        const fl = DENS[state.psi].floor,
          sMax = minus(ONE, fl),
          nDiag = PSIS[state.psi].v.filter((x) => x !== 0).length,
          nArcs = (nDiag * (nDiag - 1)) / 2;
        if (same(fl, ONE))
          return {
            long: [
              'η 推到 1：单格基态 [1, 0⁷] 本无青色非对角相干，只立 1 根紫色对角柱，台上画出 0 条紫色转置细弧；账柱的纯度恒在 P = 1，熵保持 S = 0。全 64 格转置置换 M 仍交换全部 28 对非对角格、固定 8 个对角格，det M = 1，世界算符不变。左边的紫色颈是各向同性施瓦西的喉，面积半径最小 2M。',
              'Push η to 1: the single-slot basis seed [1, 0⁷] has no cyan off-diagonal coherence, stands as 1 violet diagonal bar, and draws 0 violet transpose arcs on stage; the ledger stays at P = 1 and S = 0. Across all 64 slots, the transposition map M still swaps all 28 off-diagonal pairs and fixes 8 diagonal slots, with det M = 1 and MΩ = Ω. The violet neck on the left is the throat of isotropic Schwarzschild, with least areal radius 2M.'
            ],
            fig: ['η = 1：单格基态台上 0 条转置弧，S = 0，P = 1；全 64 格转置 M（28 对交换、8 格固定）det = 1。', 'η = 1: single-slot seed draws 0 transpose arcs, keeps S = 0 and P = 1; full 64-slot M (28 swaps, 8 fixed) has det = 1.']
          };
        return {
          long: [
            `η 推到 1：青色相干全变成品红，只剩 ${nDiag} 根紫色对角柱；账柱的纯度停在 ${fstr(fl)} 的墨色地板上，S 封顶 ${fstr(sMax)}。台上画出支撑内的 ${nArcs} 条紫色细弧，把非零对 (i, j) 连到 (j, i)；全 64 格转置置换 M 交换全部 28 对非对角格、固定 8 个对角格，det M = 1，世界算符不变。左边的紫色颈是各向同性施瓦西的喉，面积半径最小 2M。`,
            `Push η to 1: all cyan coherence turns magenta and only the ${nDiag} violet diagonal bars remain; the purity of the ledger stops on the ink floor at ${fstr(fl)} and S at the cap ${fstr(sMax)}. On stage, ${nArcs} thin violet ${nArcs === 1 ? 'arc joins' : 'arcs join'} the supported nonzero ${nArcs === 1 ? 'pair' : 'pairs'} (i, j) to (j, i); across all 64 slots, the transposition map M swaps all 28 off-diagonal pairs and fixes 8 diagonal slots, with det M = 1 and MΩ = Ω. The violet neck on the left is the throat of isotropic Schwarzschild, with least areal radius 2M.`
          ],
          fig: [`η = 1：台上 ${nArcs} 条支撑转置弧，S 封顶 ${fstr(sMax)}，P 停在 ${fstr(fl)}；全 64 格转置 M（28 对交换、8 格固定）det = 1。`, `η = 1: ${nArcs} supported transpose ${nArcs === 1 ? 'arc' : 'arcs'}, S stops at ${fstr(sMax)} and P at ${fstr(fl)}; full 64-slot M (28 swaps, 8 fixed) has det = 1.`]
        };
      }
    }
  }
  const kept = (html) => html.replace(/(^|[\s(])((?:&lt;|&gt;|[=≈≥≤<>]) −?\d[\d./]*)/g, '$1<span class="nb">$2</span>').replace(/([ℚℂ‖])/g, '<span class="nm">$1</span>');
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const d = m.density;
    const pill = {
      operator: ['P + S', d.exact ? `${fstr(d.op.P)} + ${fstr(d.op.S)}` : '≈ 1'],
      circle: ['E² + 2S', d.exact ? `${fstr(m.bell.c.E2)} + ${fstr(m.bell.c.twoS)}` : '≈ 1'],
      fold: ['d² + d²', m.fold.exact ? `${fstr(m.fold.row.d0)} + ${fstr(m.fold.row.dInf)}` : '≈ 1'],
      frame: ['(−1)<sup>m</sup>', m.frame.exact && m.frame.row.whole ? (m.frame.row.sign > 0 ? '+1' : '−1') : '—'],
      bounce: ['S', d.exact ? fstr(d.op.S) : '≈ ' + kit.fix(d.S, 3)]
    }[state.scene];
    $('scenePill').innerHTML = `${pill[0]} <strong>${pill[1]}</strong>`;
    $('keyPill').innerHTML = `${L('透镜', 'Lens')} <strong>${state.lens ? 'MODEL' : 'LEAN ✓ / NUM'}</strong>`;
  }
  /** A label beside its anchor: its near edge `gap` pixels from the anchor on the side `side`. */
  function sideTag(key, at, html, cls, side, gap = 8, dy = 0) {
    const c = `${cls} k-${key}`;
    sc.tag(key, at, html, c, { occlude: false, dy });
    const el = stage.querySelector(`.tags .tag.k-${key}`),
      w = el ? el.getBoundingClientRect().width : 60;
    sc.tag(key, at, html, c, { occlude: false, dx: side * (w / 2 + gap), dy });
  }
  const screenSide = (p, o = [0, 0, 0]) => (dot(sub(p, o), cam.R) < 0 ? -1 : 1);
  /** A label moved off its anchor by (dx, dy) world units along the screen axes, joined to it by a thin ink line. */
  function callout(key, at, html, cls, dx, dy) {
    const to = add(at, add(scale(cam.R, dx), scale(cam.U, dy)));
    sc.line([at, to], { color: P.ink, width: 0.9, alpha: 0.6 });
    sc.tag(key, to, html, cls, { occlude: false });
  }
  function tags(m) {
    if (TRV.thumbMode) return;
    const s = state.scene,
      lens = state.lens,
      d = m.density;
    if (s === 'operator' || s === 'bounce') {
      const k = d.psi;
      const dg = barH(k, 0, 0, d.eta);
      sideTag('diag', add(cellAt(0, 0), [0, 0, dg.h]), lens ? L('8<sub>GR</sub> 对角格', '8<sub>GR</sub> slots') : L('8 格 · Ω<sub>ii</sub>', '8 slots · Ω<sub>ii</sub>'), 'raw backed c-vi', -1, 10);
      const offIdx = [[7, 0], [0, 7], [1, 0]].find(([i, j]) => !barH(k, i, j, 0).zero);
      if (offIdx && s === 'operator') {
        const o = barH(k, offIdx[0], offIdx[1], d.eta);
        callout('lost', add(cellAt(offIdx[0], offIdx[1]), [0, 0, (o.h + o.h0) / 2]), d.exact ? `${SQ} = ${fstr(d.op.S)}` : `${SQ} ${approx(d.S, 3)}`, 'raw backed c-mg', -0.55, -0.1);
        if (o.h > 0.05) sideTag('off', add(cellAt(offIdx[0], offIdx[1]), [0, 0, o.h * 0.5]), lens ? L('56<sub>QM</sub> 相干格', '56<sub>QM</sub> slots') : L('56 格 · Ω<sub>ij</sub>', '56 slots · Ω<sub>ij</sub>'), 'raw backed c-cy', -1, 10);
      }
      sideTag('ledger', [LED[0], LED[1], HL + 0.02], `${PQ} + ${SQ} = 1`, 'raw backed c-ik', 1, 8, -10);
      if (!(d.exact && d.e === 0)) sideTag('eta0', rulerAt(-0.15), 'η = 0', 'raw c-ik', -1, 8);
      if (!(d.exact && d.e === ETA_MAX)) sideTag('eta1', rulerAt(ETA_MAX + 0.15), 'η = 1', 'raw c-ik', 1, 8);
      sideTag('etaNow', rulerAt(d.t), d.exact ? `η = ${ETA_TEXT[d.e]}` : `η ${approx(d.eta, 2)}`, 'raw backed c-am', 1, 20, 18);
      if (s === 'bounce') {
        const fl = fval(DENS[k].floor);
        sideTag('floor', [LED[0], LED[1] - LW, fl * HL], lens ? L(`防火墙 ${PQ} = ${fstr(DENS[k].floor)}`, `firewall ${PQ} = ${fstr(DENS[k].floor)}`) : `${PQ}<sub>min</sub> = ${fstr(DENS[k].floor)}`, 'raw backed c-ik', 1, 18);
        sideTag('cap', [LED[0], LED[1], HL], lens ? L(`封顶 ${SQ} = ${fstr(minus(ONE, DENS[k].floor))}`, `cap ${SQ} = ${fstr(minus(ONE, DENS[k].floor))}`) : `${SQ}<sub>max</sub> = ${fstr(minus(ONE, DENS[k].floor))}`, 'raw backed c-mg', 1, 18, 14);
        callout('perm', [0, 0, HMAX + 0.45], 'M: 64 → 64 · det M = (−1)<sup>28</sup> = 1', 'raw backed c-vi', 0.2, 0.32);
        sideTag('throat', add(OT, [-TR, 0, 0]), 'A = 2M · r = M/2', 'raw backed c-vi', -1, 10);
        sideTag('upper', neck(1.9, PI * 0.9), 'r &gt; M/2', 'raw small c-ik', -1, 8);
        sideTag('lower', neck(-1.9, PI * 0.9), 'ι(r) = M²/(4r)', 'raw small c-ik', -1, 8);
      }
    } else if (s === 'circle') {
      const c = m.bell.c,
        E = m.bell.E;
      const ex = d.exact;
      if (E > 0.18) sc.tag('E2', uv(E / 2, E / 2, 0.1), ex ? `E² = ${fstr(c.E2)}` : `E² ${approx(E * E, 3)}`, 'raw backed c-cy', { occlude: false });
      sc.tag('K', uv((1 + E) / 2, Math.max(0.88, (1 + E) / 2), 0.06), ex ? `2S = ${fstr(c.twoS)}` : `2S ${approx(1 - E * E, 3)}`, 'raw backed c-mg', { occlude: false });
      const Ec = fval(minus(ONE, ETA_C));
      sideTag('chsh', uv(Ec, 1.0, 0.12), '⟨C⟩ = 2 · η<sub>c</sub> = 4/7', 'raw backed c-ik', -1, 8, -12);
      sideTag('Q', circlePt(d.eta), ex ? `η = ${ETA_TEXT[d.e]} · ⟨C⟩ = ${fstr(c.chsh)}` : `η ${approx(d.eta, 2)}`, 'raw backed c-am', 1, 22);
      sideTag('one', uv(0.02, 0.02, 0.12), 'O', 'raw small c-ik', -1, 6, 8);
      if (ex && c.root && d.e > 0 && d.e < ETA_MAX) sideTag('tri', uv(E, c.root ? fval(c.root) / 2 : 0, 0.13), `${fstr(c.E)} · ${fstr(c.root)} · 1`, 'raw backed small c-vi', 1, 10);
    } else if (s === 'fold') {
      const fo = m.fold,
        r = fo.row;
      sideTag('north', [0, 0, 1.04], lens ? L('0 · 红外', '0 · infrared') : 'k = 0', 'raw backed c-cy', 1, 10, -6);
      sideTag('south', [0, 0, -1.04], lens ? L('t<sub>∞</sub> · 紫外喉道', 't<sub>∞</sub> · UV throat') : 't<sub>∞</sub>', 'raw backed c-vi', 1, 10, 8);
      sideTag('waist', [-1.0, 0, 0], 'd² = 1/2', 'raw backed c-ik', -1, 10);
      sideTag('cap8', [Math.sqrt(1 - 0.5625) * -0.98, 0, -0.75], L('帽 = 面积的 1/8', 'cap = 1/8 of the area'), 'raw backed c-vi', -1, 10, 6);
      const here = handleWorld(fo.t, 1.04);
      sideTag('k', here, fo.exact ? `k = ${r.text} · ${fstr(r.dInf)} ${r.cap ? '&lt;' : '≥'} 1/8` : `k ${approx(fo.t, 2)}`, 'raw backed c-am', screenSide(here), 22);
      sideTag('slice0', add(slicePlate(0), [0, 0, 0.55]), lens ? L('计算基 · S = 0 · 冻结', 'computational · S = 0 · frozen') : `[1, 0<sup>7</sup>] · ${SQ} = ${fstr(WALSH.comp1.S)}`, 'raw backed c-vi', 1, 10);
      sideTag('slice1', add(slicePlate(1), [0, 0, 0.55]), lens ? L('沃尔什 · S = 7/8 · 时钟', 'Walsh · S = 7/8 · clock') : `H₈ · ${SQ} = ${fstr(WALSH.walsh1.S)}`, 'raw backed c-mg', 1, 10);
    } else if (s === 'frame') {
      const fr = m.frame,
        row = fr.row;
      const [p1, p2, p3] = FRAME.parts.map(fv);
      const A1 = add(OF, p1),
        A2 = add(A1, p2),
        A3 = add(A2, p3);
      callout('flat', OF, lens ? L('[1:0:0:0] · 无局部引力', '[1:0:0:0] · no local gravity') : 'conj(a)·a = (15, 0, 0, 0)', 'raw backed c-vi', -0.35, -0.42);
      sideTag('res', A3, `(${FRAME.rel.map(int).join(', ')})`, 'raw backed c-vi', screenSide(A3, OF), 10);
      sideTag('tide', lerp3(A2, A3, 0.5), lens ? L(`潮汐 (${FRAME.tide.map(int).join(', ')})`, `tide (${FRAME.tide.map(int).join(', ')})`) : `−x<sub>a</sub> × x<sub>p</sub> = (${FRAME.tide.map(int).join(', ')})`, 'raw backed c-mg', screenSide(lerp3(A2, A3, 0.5), OF), 10);
      sideTag('xp', lerp3(OF, A1, 0.6), 'w<sub>a</sub>x<sub>p</sub>', 'raw backed small c-cy', screenSide(lerp3(OF, A1, 0.6), OF), 8);
      const tip = arrowAt(clamp(fr.t, 0, Q_MAX)).tip;
      const txt = fr.exact && row.whole ? `${row.base}° · ${row.sign > 0 ? '+1' : '−1'} · K = ${row.K}` : `${Math.round(90 * fr.t)}°`;
      sideTag('turn', tip, txt, 'raw backed c-am', screenSide(tip, OM), 22);
      sideTag('start', arrowAt(0).tip, L('起点 +1', 'start +1'), 'raw backed small c-cy', 1, 8, -8);
    }
  }
  /** Labels keep near their anchors and stay off the title, the legend, the handle and each other. */
  function fitLabels(keep = []) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), ...Array.from($('legend')?.children || []), handle].filter((el) => !el.hidden && el.getClientRects().length && getComputedStyle(el).display !== 'none').map((el) => el.getBoundingClientRect());
    for (const [x, y, h] of keep) occupied.push({ left: bounds.left + x - h, right: bounds.left + x + h, top: bounds.top + y - h, bottom: bounds.top + y + h });
    const list = [...stage.querySelectorAll('.tags .tag:not([hidden])')];
    for (const tag of list) tag.style.translate = '';
    const boxesB = list.map((tag) => tag.getBoundingClientRect());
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
    for (const [i, box] of boxesB.entries()) {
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
  function handleWorld(v, r = 1.03) {
    switch (state.scene) {
      case 'circle':
        return circlePt(etaAt(clamp(v, 0, ETA_MAX)), 0.15);
      case 'fold': {
        const i = clamp(v, 0, K_MAX),
          k0 = Math.min(Math.floor(i), K_MAX - 1),
          f = i - k0;
        return scale(unit(lerp3(foldPt(KSTOPS[k0]), foldPt(KSTOPS[k0 + 1]), f)), r);
      }
      case 'frame':
        return arrowAt(clamp(v, 0, Q_MAX)).tip;
      default:
        return rulerAt(v);
    }
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    sc.begin();
    const s = state.scene;
    if (s === 'operator' || s === 'bounce') {
      drawOperator(m, [0, 0, 0], s === 'bounce' ? 0.22 : 0.24);
      drawLedger(m, [0, 0, 0], s === 'bounce');
      drawRuler();
      if (s === 'bounce') drawBounce(m);
    } else if (s === 'circle') drawCircle(m);
    else if (s === 'fold') drawFold(m);
    else drawFrame(m);
    if (state.sel && (s === 'operator' || s === 'bounce')) {
      const [i, j] = state.sel;
      for (const [a, b, r] of [[i, j, 9], [j, i, 6]]) {
        const { h, h0 } = barH(m.density.psi, a, b, m.density.eta);
        sc.ring(add(cellAt(a, b), [0, 0, Math.max(h, a === b ? h : h0) + 0.03]), { color: P.amber, r, normal: [0, 0, 1], key: `sel${a}${b}` });
      }
    }
    const here = handleWorld(state[RAILVAR[s]]);
    if (s === 'frame') {
      const { base } = arrowAt(clamp(m.frame.t, 0, Q_MAX));
      sc.arrow(base, here, { color: P.amber, width: 2.6 });
    }
    const fwd = add(here, scale(cam.D, 1.8));
    sc.bead(fwd, { color: P.amber, r: 6, key: 'current' });
    if (STILL) sc.ring(fwd, { color: P.amber, r: 11, normal: cam.D, key: 'stillHalo' });
    tags(m);
    sc.end();
    handle.hidden = TRV.still;
    const q = sc.p(here);
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels([[q[0], q[1], 18]]);
  }

  /* ---------- the strip ---------- */
  const PAD = [46, 14, 10, 22];
  function drawPlot(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot');
    if (!cv.clientWidth || !cv.clientHeight) return;
    const s = state.scene,
      titleEl = $('plotTitle'),
      meta = $('plotMeta'),
      d = m.density;
    const etaTicks = [0, 3, 6, 8].map((e) => [fval(ETAS[e]), ETA_TEXT[e]]);
    if (s === 'operator' || s === 'bounce') {
      const fl = DENS[d.psi].floor,
        sMax = minus(ONE, fl);
      titleEl.textContent =
        s === 'operator'
          ? L('纯度 P 与熵 S 随 η：两条曲线之和处处是 1', 'Purity P and entropy S against η: the two curves add up to 1 everywhere')
          : same(fl, ONE)
            ? L('η → 1：单格基态无非对角相干，P 恒为 1，S 恒为 0', 'η → 1: single-slot seed has no off-diagonal coherence, P stays 1 and S stays 0')
            : L(`η → 1：P 落到 ${fstr(fl)} 的地板，S 升到 ${fstr(sMax)} 的顶`, `η → 1: P falls to the floor ${fstr(fl)}, S rises to the cap ${fstr(sMax)}`);
      meta.textContent = `ψ = ${PSIS[d.psi].plain}`;
      const g = kit.plot(cv, { x: [0, 1], y: [0, 1.05], pad: PAD });
      g.axes({ xTicks: etaTicks, yTicks: [[0, '0'], [fval(DENS[d.psi].floor), fstr(DENS[d.psi].floor)], [1, '1']] });
      if (d.psi !== 1) g.line(sample(60, (t) => [t, pF(1, t)]), P.cyan, { width: 1, dash: [3, 3], alpha: 0.6 });
      g.line(sample(80, (t) => [t, pF(d.psi, t)]), P.cyan, { width: 2 });
      g.line(sample(80, (t) => [t, 1 - pF(d.psi, t)]), P.magenta, { width: 2 });
      g.hline(1, P.ink, { alpha: 0.4, width: 1, dash: [4, 4] });
      g.hline(fval(DENS[d.psi].floor), P.violet, { alpha: 0.6, width: 1 });
      g.vline(d.eta, P.amber, { alpha: 0.7, width: 1.4 });
      g.dot(fval(ETAS[3]), fval(OPS[0][3].P), P.cyan, 3);
      g.dot(fval(ETAS[4]), fval(OPS[1][4].P), P.cyan, 3);
      g.dot(d.eta, d.P, P.amber, 4);
    } else if (s === 'circle') {
      titleEl.textContent = L('CHSH 值随 η：(7/5)(2 − η) 在 η = 4/7 穿过经典界 2', 'The CHSH value against η: (7/5)(2 − η) crosses the classical bound 2 at η = 4/7');
      meta.textContent = d.exact ? `⟨C⟩ = ${fstr(m.bell.c.chsh)}` : '';
      const g = kit.plot(cv, { x: [0, 1], y: [1.2, 3], pad: PAD });
      g.axes({ xTicks: etaTicks, yTicks: [[1.4, '7/5'], [2, '2'], [2.8, '14/5']] });
      g.line([[0, 2.8], [1, 1.4]], P.violet, { width: 2 });
      g.hline(2, P.ink, { alpha: 0.7, width: 1, dash: [4, 4] });
      g.hline(2 * Math.SQRT2, P.ink, { alpha: 0.35, width: 1, dash: [2, 4] });
      g.vline(4 / 7, P.ink, { alpha: 0.5, width: 1 });
      g.dot(d.eta, 1.4 * (2 - d.eta), P.amber, 4);
    } else if (s === 'fold') {
      titleEl.textContent = L('两段弦距随 k：d²(k, t∞) 从 k = 3 起低于 1/8', 'The two chords against k: d²(k, t∞) is below 1/8 from k = 3 on');
      meta.textContent = `k = ${m.fold.row.text}`;
      const g = kit.plot(cv, { x: [-0.3, K_MAX + 0.3], y: [0, 1.05], pad: PAD });
      g.axes({ xTicks: FOLD.map((r, i) => [i, i === K_MAX ? '(3,4,0)' : fstr(r.k[0])]), yTicks: [[0, '0'], [0.125, '1/8'], [0.5, '1/2'], [1, '1']] });
      g.line(FOLD.map((r, i) => [i, fval(r.d0)]), P.cyan, { width: 2 });
      g.line(FOLD.map((r, i) => [i, fval(r.dInf)]), P.magenta, { width: 2 });
      g.hline(0.125, P.violet, { alpha: 0.8, width: 1.2 });
      FOLD.forEach((r, i) => g.dot(i, fval(r.dInf), r.cap ? P.violet : P.magenta, 3));
      g.vline(m.fold.t, P.amber, { alpha: 0.7, width: 1.4 });
    } else {
      titleEl.textContent = L('提升的符号随转角：360° 时 −1，720° 时 +1', 'The sign of the lift against the turn: −1 at 360°, +1 at 720°');
      meta.textContent = `${Math.round(90 * m.frame.t)}°`;
      const g = kit.plot(cv, { x: [-0.2, Q_MAX + 0.2], y: [-1.3, 1.3], pad: PAD });
      g.axes({ xTicks: [0, 2, 4, 6, 8].map((q) => [q, `${90 * q}°`]), yTicks: [[-1, '−1'], [0, '0'], [1, '+1']] });
      g.line(sample(120, (t) => [Q_MAX * t, cs((PI * Q_MAX * t) / 4)]), P.violet, { width: 2 });
      g.hline(0, P.ink, { alpha: 0.4, width: 1 });
      for (const q of [0, 4, 8]) g.dot(q, PARITY[q].sign, P.violet, 3.5);
      g.dot(clamp(m.frame.t, 0, Q_MAX), cs((PI * clamp(m.frame.t, 0, Q_MAX)) / 4), P.amber, 4);
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  function readings(m) {
    const d = m.density,
      op = d.op;
    const chosen = state.sel ? ` · Ω<sub>${state.sel[0]}${state.sel[1]}</sub> = Ω<sub>${state.sel[1]}${state.sel[0]}</sub> = ${fstr(op.om[state.sel[0]][state.sel[1]])}` : '';
    put('roOp', `ψ = ${PSIS[d.psi].text} · η = ${ETA_TEXT[d.e]} · Tr Ω = ${fstr(op.trace)} · ${PQ} = ${fstr(op.diag)} + ${fstr(op.off)} = ${fstr(op.P)} · ${SQ} = ${fstr(op.closed)} · N² = ${DENS[d.psi].N2}, D₄ = ${DENS[d.psi].D4}${chosen}`);
    const c = m.bell.c;
    put('roCircle', `η = ${ETA_TEXT[d.e]} · ${fstr(c.E2)} + ${fstr(c.twoS)} = ${fstr(c.sum)} · ⟨C⟩ = ${fstr(c.chsh)}${c.viol > 0 ? ' &gt; 2' : c.viol === 0 ? ' = 2' : ' &lt; 2'} · η<sub>c</sub> = ${fstr(ETA_C)}`);
    const r = m.fold.row;
    put('roFold', `k = ${r.text} · ${fstr(r.d0)} + ${fstr(r.dInf)} = ${fstr(r.sum)} · ${r.cap ? L('帽内', 'in the cap') : L('帽外', 'outside the cap')} · ${L('切片', 'slices')} ${SQ} = ${fstr(WALSH.comp1.S)} / ${fstr(WALSH.walsh1.S)}`);
    const row = m.frame.row;
    put('roFrame', `(${FRAME.self.map(int).join(', ')}) · (${FRAME.rel.map(int).join(', ')}) · ${FRAME.nrel} = ${FRAME.na} × ${FRAME.np} · (${FRAME.tide.map(int).join(', ')})${row.whole ? ` · K(7, ${row.m}) = ${row.K}` : ''}`);
    const fl = DENS[d.psi].floor;
    put('roBounce', `${SQ}<sub>max</sub> = ${fstr(minus(ONE, fl))} · ${PQ}<sub>min</sub> = ${fstr(fl)} · det M = ${BOUNCE.det} (${BOUNCE.two} ${L('对', 'swaps')}, ${BOUNCE.fixed} ${L('不动', 'fixed')}) · M² = 1 · A(M/2) = ${fstr(ISO.min)}M`);
    const key = {
      operator: () => [`${PQ} + ${SQ} = ${fstr(op.sum)}`, `${fstr(op.P)} + ${fstr(op.S)} · Tr Ω = ${fstr(op.trace)}`],
      circle: () => [`E² + 2S = ${fstr(c.sum)}`, `${fstr(c.E2)} + ${fstr(c.twoS)} · ⟨C⟩ = ${fstr(c.chsh)}`],
      fold: () => [`d²(k, 0) + d²(k, t<sub>∞</sub>) = ${fstr(r.sum)}`, `${fstr(r.d0)} + ${fstr(r.dInf)}`],
      frame: () => [`${FRAME.nrel} = ${FRAME.na} · ${FRAME.np}`, row.whole ? `${row.base}° · K(7, ${row.m}) = ${row.K}` : `${Math.round(90 * m.frame.t)}°`],
      bounce: () => [`${PQ} ≥ ${fstr(fl)} · ${SQ} ≤ ${fstr(minus(ONE, fl))}`, `det M = ${BOUNCE.det} · ${PQ} = ${fstr(op.P)}`]
    }[state.scene]();
    put('roKey', key[0]);
    put('roKeySub', ' · ' + key[1]);
    put('roNote', L(`${L(...SCENE_NAME[state.scene][state.lens])}：读数由页面用整数与分数现算；熵的对数、Dottie 不动点与画面的小数是浮点。`, `${L(...SCENE_NAME[state.scene][state.lens])}: readings computed by the page in integers and fractions; the logarithms of the entropy, the Dottie point and the decimals of the picture are floating point.`));
    psiChips.set(String(state.psi), true);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 点柱选格 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · click a bar to choose it · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      operator: `Ω<sub>ii</sub> = ψ<sub>i</sub>²/N² · Ω<sub>ij</sub> = (1 − η)ψ<sub>i</sub>ψ<sub>j</sub>/N² · ${PQ} + ${SQ} = 1`,
      circle: `(1 − η)² + η(2 − η) = 1 · ⟨C⟩<sub>η</sub> = (7/5)(2 − η)`,
      fold: `‖k‖²/(1 + ‖k‖²) + 1/(1 + ‖k‖²) = 1`,
      frame: `conj(a)·p = (w<sub>a</sub>w<sub>p</sub> + x<sub>a</sub>·x<sub>p</sub>, w<sub>a</sub>x<sub>p</sub> − w<sub>p</sub>x<sub>a</sub> − x<sub>a</sub> × x<sub>p</sub>)`,
      bounce: `M(i, j) = (j, i) · M² = 1 · A(r) = r(1 + M/(2r))²`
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
    rate: RAILS.operator.rate,
    step: 1,
    max: RAILS.operator.max,
    t: 3,
    format: (t) => {
      const v = settled(t),
        { k, f } = split2(v);
      switch (state.scene) {
        case 'fold':
          return f > 0 ? `k ${FOLD[Math.min(k, K_MAX)].text} → …` : `k = ${FOLD[Math.min(k, K_MAX)].text}`;
        case 'frame':
          return f > 0 ? `${Math.round(90 * v)}°` : `${90 * Math.min(k, Q_MAX)}°`;
        default:
          return f > 0 ? `η ${ETA_TEXT[Math.min(k, ETA_MAX)]} → ${ETA_TEXT[Math.min(k + 1, ETA_MAX)]}` : `η = ${ETA_TEXT[Math.min(k, ETA_MAX)]}`;
      }
    },
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      if (!c.playing && abs(t - Math.round(t)) > 1e-9) {
        c.set(Math.round(t));
        return;
      }
      state[RAILVAR[state.scene]] = settled(t);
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
    const r = rail(),
      v = RAILVAR[state.scene];
    clock.rate = r.rate;
    clock.step = 1;
    $('now').step = '1';
    const at = Math.min(Math.round(state[v]), r.max);
    clock.setMax(r.max, true);
    clock.set(at, true);
    state[v] = at;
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
     leaves; the first touch of the reader ends this for good */
  let bootIO = null;
  function bootAutoplay(target) {
    if (STILL || !TRV.figure || !window.IntersectionObserver) return;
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
    sc.view(camFor(state.scene, state.cam), STILL || booting ? 0 : ms);
  }
  const psiChips = kit.chips($('psiChips'), 'psi', (v) => {
    leave();
    state.psi = Number(v);
    title.key = '';
    paint();
  });
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = v;
    aim(600);
    paint();
  });
  function setLens(v) {
    state.lens = v ? 1 : 0;
    title.key = '';
    paint();
  }
  for (const id of ['lens', 'lensMirror']) $(id).addEventListener('click', () => setLens(state.lens ? 0 : 1));

  /* a tap on the stage (not a drag): on the operator a bar is chosen with its transposed partner; elsewhere the
     nearest stop of the rail near the tap is taken */
  let tap = null;
  stage.addEventListener('pointerdown', (ev) => {
    if (ev.target.closest('button, a, input, .chip')) return;
    tap = { x: ev.clientX, y: ev.clientY, t: performance.now(), id: ev.pointerId };
  });
  stage.addEventListener('pointerup', (ev) => {
    if (!tap || ev.pointerId !== tap.id || TRV.still) return;
    const moved = hypot(ev.clientX - tap.x, ev.clientY - tap.y),
      quick = performance.now() - tap.t < 600;
    tap = null;
    if (moved > 5 || !quick) return;
    const s = state.scene,
      m = calc();
    if (s === 'operator' || s === 'bounce') {
      const tops = [];
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 8; j++) {
          const { h, h0, zero } = barH(m.density.psi, i, j, m.density.eta);
          tops.push(zero ? [0, 0, -9] : add(cellAt(i, j), [0, 0, Math.max(h, i === j ? h : h0)]));
        }
      const k = sc.nearest(ev, tops, 14);
      if (k >= 0) {
        leave();
        state.sel = [k >> 3, k & 7];
        paint();
        return;
      }
    }
    const k = sc.nearest(ev, range(clock.max + 1).map((v) => handleWorld(v)), 22);
    if (k >= 0) {
      leave();
      clock.set(k);
    }
  });

  /* ---------- experiment cards ---------- */
  const CARD_OF = Object.fromEntries(Object.entries(PRESETS).map(([id, p]) => [p.scene, id]));
  function applyPreset(id) {
    const p = PRESETS[id];
    stopBootPlay();
    stopAt = null;
    clock.pause();
    Object.assign(state, FRESH(), p.set || {});
    state.sel = null;
    const parked = STILL || TRV.reduceMotion || booting;
    state[RAILVAR[p.scene]] = parked ? p.still : 0;
    setScene(p.scene);
    state.cam = 'panorama';
    camChips.set('panorama', true);
    aim(600);
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.figure && !STILL && !TRV.reduceMotion) bootAutoplay(p.still);
    paint();
  }
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  function writeNotes() {
    const n = noteOf(),
      pair = shortNotes() ? n.fig : n.long;
    notesObj[CARD_OF[state.scene]] = pair;
    idlePair[0] = '自由探索：' + pair[0];
    idlePair[1] = 'Free play: ' + pair[1];
    return pair;
  }
  writeNotes();
  const cards = kit.cards($('presets'), {
    presets: PRESETS,
    notes: notesObj,
    noteEl: $('presetNote'),
    tour: $('tour'),
    onPick: applyPreset,
    idle: idlePair
  });
  let noteKey = null;
  syncNotes = () => {
    const pair = writeNotes(),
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

  /* ---------- the numbers of the drawer: computed once, when the page opens ---------- */
  const NUMBERS = {
    operator: () =>
      PSIS.map((s, k) => `${s.text}: ${[3, 4, 8].map((e) => `η = ${ETA_TEXT[e]} → ${fstr(OPS[k][e].P)} + ${fstr(OPS[k][e].S)}${OPS[k][e].match ? '' : ' ✗'}`).join(', ')}`).join(L('；', '; ')) +
      `${L('；', '; ')}Tr Ω = 1 ${OPS.flat().filter((o) => same(o.trace, ONE)).length}/${OPS.flat().length}, Φ(Φ(Ω)) = Φ(Ω) ${OPS.flat().filter((o) => o.idem).length}/${OPS.flat().length}, Ω = Ωᵀ ${OPS.flat().filter((o) => o.symmetric).length}/${OPS.flat().length}`,
    circle: () => CIRCLE.filter((_, e) => STATIONS.includes(e) || e === 4).map((c) => `η = ${fstr(c.eta)}: ${fstr(c.E2)} + ${fstr(c.twoS)} = ${fstr(c.sum)}, ⟨C⟩ = ${fstr(c.chsh)}${c.root ? `, Q = (${fstr(c.E)}, ${fstr(c.root)})` : ''}`).join(L('；', '; ')) + `${L('；', '; ')}η<sub>c</sub> = ${fstr(ETA_C)}, E = (5/7)⟨C⟩ − 1 = 1 − η ${CIRCLE.filter((c) => same(c.back, c.E)).length}/${CIRCLE.length}`,
    fold: () =>
      FOLD.map((r) => `k = ${r.text}: ${fstr(r.d0)} + ${fstr(r.dInf)}${r.cap ? ' (&lt; 1/8)' : ''}`).join(', ') +
      `${L('；', '; ')}${L('反演交换两段弦', 'the inversion swaps the two chords')} ${FOLD.filter((r) => r.inv && same(r.invD0, r.dInf)).length}/${FOLD.filter((r) => r.inv).length}${L('；壳层和 ', '; shell sums ')}${SHELLS.map((x) => `K = ${x.K}: ${fstr(x.s)}`).join(', ')} ${SHELLS.every((x) => x.below && same(x.s, x.closed)) ? '&lt; 2' : '✗'}`,
    walsh: () => `H₈H₈ᵀ = 8I ${WALSH.ortho ? '✓' : '✗'}; H₈|0⟩⟨0|H₈/8 ${L('处处是', 'is everywhere')} 1/8 ${WALSH.flat ? '✓' : '✗'}; η = 1: ${L('计算基', 'computational')} ${fstr(WALSH.comp1.P)} + ${fstr(WALSH.comp1.S)}, ${L('沃尔什', 'Walsh')} ${fstr(WALSH.walsh1.P)} + ${fstr(WALSH.walsh1.S)}; S(Φρ) ${approx(WALSH.sPinch, 4)} = ln 8, D(ρ‖Φρ) ${approx(WALSH.rel, 4)}`,
    frame: () => `a = (${FRAME.a.map(int).join(', ')}), p = (${FRAME.p.map(int).join(', ')}): conj(a)·a = (${FRAME.self.map(int).join(', ')}), conj(a)·p = (${FRAME.rel.map(int).join(', ')}), ${FRAME.nrel} = ${FRAME.na}·${FRAME.np} ${FRAME.multiplicative ? '✓' : '✗'}, ${L('标量部', 'scalar part')} ${int(FRAME.scalar)}, ${L('分解', 'split')} (${FRAME.parts.map((v) => v.map(int).join(', ')).join(') + (')}) ${FRAME.decomposed ? '✓' : '✗'}; K(7, m) = ${[0, 1, 2].map((m) => kspin(m)).join(', ')} (m = 0, 1, 2)`,
    bounce: () => `M: ${BOUNCE.two} ${L('对交换', 'swaps')} + ${BOUNCE.fixed} ${L('不动', 'fixed')}, M² = 1 ${BOUNCE.involution ? '✓' : '✗'}, det M = ${BOUNCE.det}, MΩ = Ω ${BOUNCE.kept ? '✓' : '✗'}; A(r) (M = 1) ${L('在', 'at')} r = ${ISO.rows.map((x) => fstr(x.r)).join(', ')}: ${ISO.rows.map((x) => fstr(x.A)).join(', ')}, A(ι(r)) = A(r) ${ISO.rows.filter((x) => x.mirror).length}/5, ι(ι(r)) = r ${ISO.rows.filter((x) => x.back).length}/5, A = 2 ${L('恰在', 'exactly at')} r = ${ISO.onlyHalf.join(', ')}`,
    anchors: () =>
      [
        `detGram3(1, pHalf, qHalf) = ${fstr(TRIAD)}`,
        `(2√2)² = ${fstr(BELL2[0])} + ${fstr(BELL2[1])}√2`,
        `kappaJetAt(1) = ⟨${JET.kappa1.map(fstr).join(', ')}⟩, η³ = ⟨${JET.cube.map(fstr).join(', ')}⟩`,
        `d₂d₁e = 0 ${COCHAIN.zero}/${COCHAIN.total}, d₁(F(0, ·, ·)) = F ${COCHAIN.cone}/${COCHAIN.triples}`,
        `${L('赫维茨核', 'Hurwitz core')} ‖u‖² = 4 ${HURWITZ.unit}/${HURWITZ.count}`,
        `${L('引力子极化', 'graviton polarizations')} ${GRAVITON.map((g) => `D = ${g.D}: ${g.n}`).join(', ')}`,
        `[3/2] ${L('从', 'from')} 648: ${FRAC.runs.slice(0, FRAC.haltAt + 1).join(' → ')}, run(${FRAC.haltAt} + x) ${FRAC.stable ? L('不变', 'stays') : '✗'}`,
        `K(1) = ${fstr(DEWITT.trace)}, K(diag(1, −1, 0)) = ${fstr(DEWITT.shear)}`,
        `JW N = 3: c c† + c† c = 1 ${JW.car}/${JW.N}, c² = 0 ${JW.nil}/${JW.N}, {c<sub>i</sub>, c<sub>j</sub>} = 0 ${JW.anti}/${JW.pairs}`,
        `θ* ${approx(DOTTIE.x, 6)}${DOTTIE.bound ? L('，误差界 n = 0 … 9 成立', ', error bound holds for n = 0 … 9') : ''}`
      ].join(L('；', '; '))
  };
  const fillBench = () => {
    for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = kept(NUMBERS[el.dataset.bench]());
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
  const PROBE = Object.freeze({
    get state() {
      const m = calc(),
        d = m.density;
      return plain({
        scene: state.scene,
        eta: state.eta,
        k: state.k,
        q: state.q,
        psi: state.psi,
        t: clock.t,
        max: clock.max,
        playing: clock.playing,
        preset: cards.current,
        lens: state.lens,
        cam: state.cam,
        camera: { ...sc.cam },
        sel: state.sel,
        operator: { psi: PSIS[d.psi].v, eta: ETAS[d.e], exact: d.exact, P: d.op.P, S: d.op.S, diag: d.op.diag, off: d.op.off, trace: d.op.trace, closed: d.op.closed, sum: d.op.sum },
        circle: { E: m.bell.c.E, E2: m.bell.c.E2, twoS: m.bell.c.twoS, sum: m.bell.c.sum, chsh: m.bell.c.chsh, viol: m.bell.c.viol },
        fold: { k: m.fold.row.k, n2: m.fold.row.n2, d0: m.fold.row.d0, dInf: m.fold.row.dInf, cap: m.fold.row.cap, exact: m.fold.exact },
        frame: { turn: m.frame.row.base, whole: m.frame.row.whole, sign: m.frame.row.sign, K: m.frame.row.K, rel: FRAME.rel, self: FRAME.self, tide: FRAME.tide },
        bounce: { det: BOUNCE.det, swaps: BOUNCE.two, fixed: BOUNCE.fixed, floor: DENS[d.psi].floor },
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    operators: () => plain(OPS.map((row) => row.map(({ om, ...rest }) => rest))),
    omega: (k = 0, e = 3) => plain(OPS[clamp(k, 0, PSIS.length - 1)][clamp(e, 0, ETA_MAX)].om),
    circle: () => plain(CIRCLE),
    fold: () => plain(FOLD),
    shells: () => plain(SHELLS),
    walsh: () => plain({ H8, ...WALSH }),
    frame: () => plain(FRAME),
    parity: () => plain(PARITY),
    bounce: () => plain({ ...BOUNCE, perm: TPERM, iso: ISO }),
    anchors: () => plain({ triad: TRIAD, bell2: BELL2, jet: JET, cochain: COCHAIN, hurwitz: HURWITZ, graviton: GRAVITON, fractran: FRAC, dewitt: DEWITT, jw: JW, dottie: DOTTIE }),
    etas: plain(ETAS),
    kstops: plain(KSTOPS),
    presets: plain(PRESETS),
    setPreset: (id) => cards.pick(id),
    setLens: (v) => setLens(v),
    setPsi: (k) => psiChips.set(String(k)),
    /** Viewport coordinates of the amber handle at the rail value v, for drag targets. */
    dragTarget: (v) => viewport(handleWorld(v)),
    /** Viewport coordinates of the top of bar (i, j) of the operator. */
    barTarget: (i, j) => {
      const m = calc(),
        { h, h0 } = barH(m.density.psi, i, j, m.density.eta);
      return viewport(add(cellAt(i, j), [0, 0, Math.max(h, i === j ? h : h0)]));
    }
  });
  window.__WORLD_OP64__ = PROBE;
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
