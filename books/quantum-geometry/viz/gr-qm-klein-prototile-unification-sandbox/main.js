/* OMEGA//GR-QM-UNIFY · 广义相对论与量子力学在 QΩ 上的几何统一 · General relativity and quantum mechanics on QΩ
   (Chapter 39, §39.10)
   World (kit.solid): z up. Five scenes, one per card:
     unify    the 8 × 8 density matrix ρ(η) = (1 − η)J/8 + ηI/8 drawn three times over: as 64 columns (8 violet diagonal
              pillars ρ_ii = 1/8, 56 cyan off-diagonal columns ρ_ij = (1 − η)/8, magenta ghosts for the height lost to
              dephasing), as 56 cyan arcs between 8 clocks perched on the convex dome of the 64 octant leaves, and as the
              clock rate (1 − η²)/(1 + η²) of those clocks; a translucent figure-eight Klein bottle wraps it all;
     path     the Cayley layers ν = 0 … 1 of a spindle between the past pole 0 and the future pole 1 (sagitta ν times the
              half-chord), clock rate (1 − ν²)/(1 + ν²) and R = 2ν/(1 + ν²); below, the Flamm funnel of Schwarzschild with a
              static clock at r = r_s/R², and the energy voucher v that lifts it to the turning point √(1 − r_s/r′) = rate + v;
     horizon  the same matrix at the horizon side: as η → 1 the arcs go out, the purity falls to its floor 1/8, the spectrum
              becomes eight times 1/8 (7 + 1 = 8 streams out of the Flamm throat r ≥ 2M), and the 64 leaves pass the throat
              U = [b, a, c] with 64/64 detGram3 > 0 (64 → 64);
     spin     a Möbius band carries the frame Ψ round n times; the lift of the double cover flips sign each turn: Ψ − Ψ = 0
              after odd n (six quanta in six distinct prime modes, register 30030, squarefree) and Ψ + Ψ = 2Ψ after even n
              (six quanta in one mode, register 2⁶ = 64, μ(64) = 0);
     wheel    nine spokes round the Klein waist κ* = 1/2, one row of the GR ↔ QM ↔ Ω dictionary each, with its exact invariant
              and its Lean anchors.
   The rail is η, ν, η, n or the row. Fractions are pairs of big integers [p, q], q > 0; a number is printed after = only
   when the printed decimal is the value, after ≈ when it rounds it. The drawing uses floating point; the readings use
   integers and fractions. Read-only probe: window.__GR_QM_UNIFY__ (also window.__viz). */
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
  /** The clock rate dτ/dt, written as τ with a dot above (a spacing dot, no combining character). */
  const TD = '<span class="dot">τ</span>';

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
  const sq = (q) => times(q, q);
  /** The sign of a − b. */
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const sign = (q) => (q[0] > 0n ? 1 : q[0] < 0n ? -1 : 0);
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
  const approx = (x, d = 4) => rel(null, x, d);
  const relQ = (q, d = 4) => rel(q, fval(q), d);
  /** A fraction and its decimal: 1/2 = 0.5000, 11/32 = 0.34375 → 11/32 ≈ 0.3438. */
  const both = (q, d = 4) => (q[1] === 1n ? fstr(q) : `${fstr(q)} ${relQ(q, d)}`);
  const sqs = (q) => `(${fstr(q)})²`;
  const binom = (n, k) => {
    let r = 1n;
    for (let i = 0; i < k; i++) r = (r * BigInt(n - i)) / BigInt(i + 1);
    return r;
  };

  /* ---------- the Cayley circle: (1 − ν²)/(1 + ν²) and 2ν/(1 + ν²) for ν = p/q are cayleyX(p, q), cayleyY(p, q) ---------- */
  const cayleyX = (p, q) => frac(q * q - p * p, p * p + q * q);
  const cayleyY = (p, q) => frac(p * q + q * p, p * p + q * q);
  const STOPS = range(5).map((k) => frac(BigInt(k), 4n));
  const STOP_TEXT = STOPS.map(fstr);
  /** The layer ν = p/q: clock rate X, R = Y, X² + Y², and r/r_s = 1/R² (r = ∞ at R = 0). */
  const CAYLEY = STOPS.map(([p, q]) => {
    const X = cayleyX(p, q),
      Y = cayleyY(p, q);
    return { nu: [p, q], X, Y, sum: plus(sq(X), sq(Y)), rOver: sign(Y) ? quo(ONE, sq(Y)) : null };
  });
  const tauF = (nu) => (1 - nu * nu) / (1 + nu * nu),
    rF = (nu) => (2 * nu) / (1 + nu * nu);

  /* ---------- cards 1 and 3: the 8 × 8 density matrix ρ(η) = (1 − η)J/8 + ηI/8 in exact fractions ---------- */
  const D8 = 8;
  const rhoOf = (eta) => {
    const diag = frac(1n, 8n),
      off = quo(minus(ONE, eta), whole(D8));
    return range(D8).map((i) => range(D8).map((j) => (i === j ? diag : off)));
  };
  /** The ledger of ρ(η): the sum of squares of its 64 entries split into the diagonal (the pinching) and the rest, the
      spectrum checked as eigenvectors (1, …, 1) and e₁ − e_k, and P_QM + S_GR with S_GR = 1 − Σλ². */
  function ledgerOf(eta) {
    const rho = rhoOf(eta);
    let all = ZERO,
      diag = ZERO,
      off = ZERO,
      trace = ZERO;
    rho.forEach((row, i) =>
      row.forEach((x, j) => {
        const s2 = sq(x);
        all = plus(all, s2);
        if (i === j) {
          diag = plus(diag, s2);
          trace = plus(trace, x);
        } else off = plus(off, s2);
      })
    );
    const lam0 = minus(ONE, times(frac(7n, 8n), eta)),
      lam1 = quo(eta, whole(D8));
    const mv = (v) => rho.map((row) => row.reduce((s, x, j) => plus(s, times(x, v[j])), ZERO));
    let eigOk = mv(range(D8).map(() => ONE)).every((x) => same(x, lam0));
    for (let k = 1; k < D8; k++) {
      const v = range(D8).map((i) => (i === 0 ? ONE : i === k ? whole(-1) : ZERO));
      eigOk = eigOk && mv(v).every((x, i) => same(x, times(lam1, v[i])));
    }
    const spec2 = plus(sq(lam0), times(whole(7), sq(lam1))),
      S = minus(ONE, spec2);
    return { eta, P: all, diag, off, lost: minus(frac(7n, 8n), off), S, sum: plus(all, S), lam: [lam0, lam1], spec2, eigOk, trace, match: same(all, spec2) };
  }
  const LEDGER = STOPS.map(ledgerOf);
  const pF = (eta) => 1 / 8 + (7 / 8) * (1 - eta) ** 2;
  const EPS_SELF = frac(1n, 8n);

  /* ---------- card 2: the energy voucher lifts a static clock to its turning point ---------- */
  const VOUCHERS = range(4).map((k) => frac(BigInt(k), 4n));
  /** A static clock of rate X at r = r_s/R² that receives the energy v (per unit rest energy, measured far away) moves
      on a radial geodesic with E/m = X + v: it turns at √(1 − r_s/r′) = X + v while X + v < 1, else it escapes with
      (E − m)/m = X + v − 1 left over. */
  function liftOf(layer, v) {
    const a = plus(layer.X, v);
    if (cmp(a, ONE) < 0) return { a, escape: false, rOver: quo(ONE, minus(ONE, sq(a))), left: null };
    return { a, escape: sign(v) > 0, rOver: null, left: minus(a, ONE) };
  }

  /* ---------- card 3: the 64 octant leaves through the Klein throat, in exact integers ---------- */
  const det3 = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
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
  const TEMPLATE = (() => {
    let leaves = [OCTANT];
    for (let k = 0; k < 3; k++) leaves = leaves.flatMap(split);
    return leaves;
  })();
  /** The throat of the host (a, b, c): v ↦ v.x·b + v.y·a + v.z·c, the matrix U = [b, a, c]. */
  const throatVec = ([a, b, c], v) => b.map((_, i) => v[0] * b[i] + v[1] * a[i] + v[2] * c[i]);
  const tdet = (t) => det3(...t);
  const tGram = (t) => {
    const d = tdet(t);
    return frac(d * d, bn2(t[0]) * bn2(t[1]) * bn2(t[2]));
  };
  const HOST = 24;
  const GENS = (() => {
    const gens = [TEMPLATE];
    for (let g = 0; g < 2; g++) {
      const host = gens[g][g ? 0 : HOST];
      gens.push(TEMPLATE.map((leaf) => leaf.map((v) => throatVec(host, v))));
    }
    return gens.map((leaves, g) => {
      const dets = leaves.map(tdet),
        grams = leaves.map(tGram);
      return { g, count: leaves.length, positive: grams.filter((q) => sign(q) > 0).length, polarity: dets.every((d) => d > 0n) ? 1 : dets.every((d) => d < 0n) ? -1 : 0 };
    });
  })();
  /** The Einstein–Rosen bridge on the slice T = 0: U = −X, V = X, so (1 − x)eˣ = −X² with x = r/(2M) ≥ 1 (Newton). */
  const bridgeAt = (X) => {
    let x = 1 + abs(X);
    for (let k = 0; k < 60; k++) {
      const f = (1 - x) * Math.exp(x) + X * X,
        d = -x * Math.exp(x);
      const nx = x - f / d;
      if (abs(nx - x) < 1e-15) break;
      x = Math.max(1, nx);
    }
    return x;
  };
  const BRIDGE = [0, 0.5, 1, 2].map((X) => ({ X, x: bridgeAt(X) }));
  const DOTTIE = (() => {
    let x = 1;
    for (let k = 0; k < 300; k++) x = cs(x);
    return x;
  })();

  /* ---------- card 4: six prime modes, the Möbius function and the fermionic register ---------- */
  const PRIMES = [2n, 3n, 5n, 7n, 11n, 13n];
  const PRIMORIAL = PRIMES.reduce((a, b) => a * b, 1n);
  /** The squarefree divisors of 2·3·5·7·11·13 = 30030 (the fermionic Fock states of six modes) and μ on them. */
  const PRIMON = (() => {
    const divs = range(64).map((m) => {
      let d = 1n,
        w = 0;
      PRIMES.forEach((p, i) => {
        if ((m >> i) & 1) {
          d *= p;
          w++;
        }
      });
      return { d, mu: w % 2 ? -1 : 1 };
    });
    const divides = divs.every(({ d }) => PRIMORIAL % d === 0n);
    return { count: divs.length, divides, sum: divs.reduce((s, x) => s + x.mu, 0), even: divs.filter((x) => x.mu > 0).length, odd: divs.filter((x) => x.mu < 0).length };
  })();
  /** μ(n) for a positive integer: 0 if a square divides it, else (−1)^(number of primes). */
  const mobius = (n) => {
    let k = 0;
    for (let p = 2n; p * p <= n; p++)
      if (n % p === 0n) {
        n /= p;
        if (n % p === 0n) return 0;
        k++;
      }
    if (n > 1n) k++;
    return k % 2 ? -1 : 1;
  };
  const FERMI = { register: PRIMORIAL, mu: mobius(PRIMORIAL), states: 2n ** 6n };
  const BOSE = { register: 2n ** 6n, mu: mobius(2n ** 6n), states: binom(11, 6) };

  /* ---------- card 5: the exact invariants of the nine rows ---------- */
  const B = (x) => BigInt(x);
  const qdot = (a, b) => a.reduce((s, x, i) => s + B(x) * B(b[i]), 0n);
  const qn2 = (a) => qdot(a, a);
  const kappaQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg3 = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  /** detGram3(a, b, c) = 1 + 2·bargmann3(a, b, c) − κ(a, b) − κ(b, c) − κ(c, a). */
  const detGram3 = (a, b, c) => minus(minus(minus(plus(ONE, times(whole(2), barg3(a, b, c))), kappaQ(a, b)), kappaQ(b, c)), kappaQ(c, a));
  const TRIAD = detGram3([1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 1, 0]);
  /** κ(p, q) = q²/(p² + q²) and spread(p, q) = p²/(p² + q²). */
  const KP = { kappa: frac(16n, 25n), spread: frac(9n, 25n) };
  KP.sum = plus(KP.kappa, KP.spread);
  /** ℚ(√2): a + b√2 as [a, b]; bell = √2 + √2 and its square. */
  const qsMul = ([a, b], [c, d]) => [plus(times(a, c), times(whole(2), times(b, d))), plus(times(a, d), times(b, c))];
  const BELL = (() => {
    const s2 = [ZERO, ONE],
      bell = [plus(s2[0], s2[0]), plus(s2[1], s2[1])];
    return qsMul(bell, bell);
  })();
  /** The twelve Hurwitz core representatives in doubled coordinates and their squared norms. */
  const HURWITZ = (() => {
    const reps = [[2, 0, 0, 0]];
    for (const s of range(8)) reps.push([1, s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1]);
    reps.push([0, 2, 0, 0], [0, 0, 2, 0], [0, 0, 0, 2]);
    return { count: reps.length, unit: reps.filter((u) => qn2(u) === 4n).length };
  })();
  /** d₂(d₁e) on V = {0, 1, 2, 3} for an integer 1-cochain e: all 256 values. */
  const D2D1 = (() => {
    const e = (x, y) => ((3 * x * x - 2 * y + x * y) % 7) - 3;
    const d1 = (f) => (x, y, z) => f(y, z) + f(x, y) - f(x, z);
    const d2 = (F) => (x, y, z, w) => F(y, z, w) + F(x, y, w) - (F(x, z, w) + F(x, y, z));
    const g = d2(d1(e));
    let zero = 0;
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) for (let w = 0; w < 4; w++) if (g(x, y, z, w) === 0) zero++;
    return { zero, total: 256 };
  })();
  /** gravitonPolarizationCount(D) = (D − 2)(D − 1)/2 − 1 in natural numbers (truncated subtraction). */
  const GRAV = [3, 4, 5].map((D) => Math.max(0, Math.floor(((D - 2) * (D - 1)) / 2) - 1));
  /** The jets ℚ[η]/(η³): ⟨a₀, a₁, a₂⟩; kappaJetAt(1) is the inverse of ⟨2, 2, 1⟩. */
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const ETA_J = [ZERO, ONE, ZERO];
  const JET = { kappa1: jinv([whole(2), whole(2), ONE]), cube: jmul(jmul(ETA_J, ETA_J), ETA_J) };
  /** FRACTRAN with the single rule 3/2 from 8: 8 → 12 → 18 → 27, and then no denominator divides the state. */
  const FRAC = (() => {
    const run = (k, n) => {
      for (let i = 0; i < k && n % 2n === 0n; i++) n = (n / 2n) * 3n;
      return n;
    };
    return { halt: run(3, 8n), later: run(3 + 5, 8n) };
  })();
  /** The isotropic areal radius A(r) = r(1 + M/(2r))² at the throat r = M/2 (M = 1), and the inversion M²/(4r). */
  const ISO = (() => {
    const M = ONE,
      r = frac(1n, 2n),
      psi = plus(ONE, quo(M, times(whole(2), r)));
    return { A: times(r, sq(psi)), inv: quo(sq(M), times(whole(4), r)) };
  })();
  const ANTIPODE = cayleyX(1n, 0n);
  const ROWS = [
    {
      key: 'cone',
      name: ['光锥与配对', 'Light cone and pairing'],
      gr: ['零锥定出度规（至多差一个比例）', 'the null cone fixes the metric up to scale'],
      qm: ['玻恩配对 κ + spread = 1，贝尔值 (2√2)² = 8', 'Born pairing κ + spread = 1, Bell value (2√2)² = 8'],
      om: ['射影圆上的整数比', 'integer ratios on the projective circle'],
      inv: () => `κ(3, 4) + spread(3, 4) = ${fstr(KP.kappa)} + ${fstr(KP.spread)} = ${fstr(KP.sum)} · (2√2)² = ${fstr(BELL[0])}${sign(BELL[1]) ? ' + …' : ''}`,
      anchors: ['eq_smul_minkowski_of_null', 'kappa_add_spread_eq_one', 'sqrt_two_bell']
    },
    {
      key: 'spinor',
      name: ['洛伦兹群与旋量', 'Lorentz group and spinors'],
      gr: ['SL(2, ℂ) 保持 η = diag(1, −1, −1, −1)', 'SL(2, ℂ) preserves η = diag(1, −1, −1, −1)'],
      qm: ['旋量转 720° 才回到原样', 'a spinor returns only after 720°'],
      om: ['圆的二重覆盖与赫维茨单位', 'the double cover of the circle and the Hurwitz units'],
      inv: () => `${L('提升', 'lift')} 1 → −1 → 1 · ${HURWITZ.unit}/${HURWITZ.count} ${L('个核代表', 'core representatives')} 4`,
      anchors: ['lorentzOfSL2C_preserves_minkowski', 'circle_double_cover_history_lift', 'hurwitz_core_unit']
    },
    {
      key: 'clock',
      name: ['固有时与红移', 'Proper time and redshift'],
      gr: ['红移因子在 0 与 1 之间，视界处趋于 0', 'the redshift factor lies in (0, 1) and tends to 0 at the horizon'],
      qm: [`相位钟速 ${TD}`, `phase clock rate ${TD}`],
      om: ['有理凯莱圆', 'the rational Cayley circle'],
      inv: () => `${sqs(CAYLEY[2].X)} + ${sqs(CAYLEY[2].Y)} = ${fstr(CAYLEY[2].sum)} · r = ${fstr(CAYLEY[2].rOver)} r<sub>s</sub>`,
      anchors: ['schwarzschild_redshift_factor', 'schwarzschild_redshift_horizon_limit', 'cayley_circle_unit']
    },
    {
      key: 'throat',
      name: ['喉与下限', 'Throat and floor'],
      gr: ['爱因斯坦—罗森桥 r ≥ 2M，各向同性反演', 'Einstein–Rosen bridge r ≥ 2M, isotropic inversion'],
      qm: ['纯度下限 Tr ρ² ≥ 1/8', 'purity floor Tr ρ² ≥ 1/8'],
      om: ['射影无穷点闭合到对径点', 'the point at infinity closes on the antipode'],
      inv: () => `A(M/2) = ${fstr(ISO.A)}M · cayleyX(1, 0) = ${fstr(ANTIPODE)} · P<sub>QM</sub>(1) = ${fstr(LEDGER[4].P)}`,
      anchors: ['einstein_rosen_bridge_minimal_throat', 'isotropic_schwarzschild_throat_and_inversion_isometry', 'cayley_antipodal_closure']
    },
    {
      key: 'entropy',
      name: ['熵与面积', 'Entropy and area'],
      gr: ['T dS = κ/(8πG) dA', 'T dS = κ/(8πG) dA'],
      qm: ['线性熵 1 − Tr ρ²', 'linear entropy 1 − Tr ρ²'],
      om: ['捏合的勾股分账', 'the Pythagorean ledger of the pinching'],
      inv: () => `${fstr(LEDGER[2].P)} + ${fstr(LEDGER[2].S)} = ${fstr(LEDGER[2].sum)} · ℏκ/(2π) · 1/(4Gℏ) = κ/(8πG)`,
      anchors: ['hawking_entropy_differential', 'pinching_hilbert_schmidt_pythagorean']
    },
    {
      key: 'field',
      name: ['场方程与正合', 'Field equations and exactness'],
      gr: ['局部视界的克劳修斯关系给出爱因斯坦方程，G = 1/(4ℏη)', 'the Clausius relation of local horizons gives the Einstein equation, G = 1/(4ℏη)'],
      qm: ['粗粒化的热流', 'coarse-grained heat flow'],
      om: ['上边缘两次为零', 'the coboundary twice is zero'],
      inv: () => `d₂d₁e = 0 · ${D2D1.zero}/${D2D1.total}`,
      anchors: ['jacobson_einstein_on', 'd2_d1', 'd2_eq_zero_iff']
    },
    {
      key: 'dimension',
      name: ['维数与引力子', 'Dimension and graviton'],
      gr: ['四条条件同时成立恰在 D = 4', 'four conditions hold together exactly at D = 4'],
      qm: ['引力子的两个极化', 'the two polarizations of the graviton'],
      om: ['自然数计数', 'counting in natural numbers'],
      inv: () => `(D − 2)(D − 1)/2 − 1 = ${GRAV.join(', ')} (D = 3, 4, 5)`,
      anchors: ['graviton_polarizations_three_four_five', 'grand_unification_unique_dimension_four']
    },
    {
      key: 'convex',
      name: ['正性与外凸', 'Positivity and convexity'],
      gr: ['64 块补片的外凸穹顶', 'the convex dome of 64 leaves'],
      qm: ['格拉姆行列式非负', 'Gram determinants are nonnegative'],
      om: ['detGram3 ≥ 0 与正交三元组的 1/4', 'detGram3 ≥ 0 and the 1/4 of the orthogonal triad'],
      inv: () => `detGram3(1, pHalf, qHalf) = ${fstr(TRIAD)} · ${GENS[0].positive}/${GENS[0].count} > 0`,
      anchors: ['detGram3_nonneg', 'orthogonal_triad_excess_quarter']
    },
    {
      key: 'fixed',
      name: ['不动点与停机', 'Fixed point and halting'],
      gr: ['κ* = 1/2 的克莱因腰（读法）', 'the Klein waist κ* = 1/2 (a reading)'],
      qm: ['ψ = ψ(ψ)', 'ψ = ψ(ψ)'],
      om: ['余弦不动点 θ*、二阶射流与停机', 'the cosine fixed point θ*, second-order jets and halting'],
      inv: () => `θ* ${approx(DOTTIE, 4)} · κ* = 1/2 · κ(1 + η) = ⟨${JET.kappa1.map(fstr).join(', ')}⟩ · 8 → ${FRAC.halt}`,
      anchors: ['cos_iterate_tendsto', 'kappa_jet_one', 'var_cube', 'fractran_stable']
    }
  ];
  const ROW_MAX = ROWS.length - 1;

  /* ---------- state, rails and cards ---------- */
  const RAILS = {
    unify: { max: 4, rate: 0.9 },
    path: { max: 4, rate: 0.9 },
    horizon: { max: 4, rate: 0.9 },
    spin: { max: 4, rate: 0.55 },
    wheel: { max: ROW_MAX, rate: 1.2 }
  };
  const STILL = { unify: 2, path: 2, horizon: 4, spin: 2, wheel: ROW_MAX };
  const FRESH = () => ({ voucher: 1 });
  const state = { scene: 'unify', at: { ...STILL }, ...FRESH(), lens: 0, cam: 'panorama' };
  const PRESETS = {
    'co-origin-qm-shell-gr-octant-density-matrix': { scene: 'unify', cam: 'panorama', still: STILL.unify },
    'path-spindle-geodesic-funnel-and-theta-voucher': { scene: 'path', cam: 'panorama', still: STILL.path },
    'horizon-one-eighth-firewall-and-klein-throat-reflux': { scene: 'horizon', cam: 'panorama', still: STILL.horizon },
    'klein-spin-statistics-matter-field-bifurcation': { scene: 'spin', cam: 'panorama', still: STILL.spin },
    'nine-spoke-gr-qm-omega-unification-wheel': { scene: 'wheel', cam: 'panorama', still: STILL.wheel }
  };
  const DEFAULT = 'co-origin-qm-shell-gr-octant-density-matrix';
  /** The whole part and the rest of a rail value. */
  function split2(t) {
    const k = Math.floor(t + 1e-9);
    return { k, f: t - k < 1e-9 ? 0 : t - k };
  }
  function compute(s) {
    const etaPart = (t) => {
      const { k, f } = split2(t),
        kk = Math.min(k, 4),
        eta = t / 4;
      return { t, k: kk, f: kk >= 4 ? 0 : f, exact: f === 0 || kk >= 4, eta, led: LEDGER[kk], P: pF(eta), S: 1 - pF(eta), rate: tauF(eta), clock: CAYLEY[kk] };
    };
    const unify = etaPart(s.at.unify),
      horizon = etaPart(s.at.horizon);
    const pv = split2(s.at.path),
      pk = Math.min(pv.k, 4),
      nu = s.at.path / 4;
    const layer = CAYLEY[pk],
      v = VOUCHERS[s.voucher];
    const path = { t: s.at.path, k: pk, f: pk >= 4 ? 0 : pv.f, exact: pv.f === 0 || pk >= 4, nu, rate: tauF(nu), R: rF(nu), layer, v, lift: liftOf(layer, v) };
    const st = s.at.spin,
      n = Math.min(4, split2(st).k);
    const spin = { t: st, n, exact: split2(st).f === 0, sign: n % 2 ? -1 : 1, amp: n % 2 ? 0 : 2, reg: n % 2 ? FERMI : BOSE };
    const wk = Math.min(Math.round(s.at.wheel), ROW_MAX);
    const wheel = { t: s.at.wheel, k: wk, row: ROWS[wk] };
    return { unify, path, horizon, spin, wheel };
  }
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    unify: { panorama: [-0.5, 0.4], side: [-0.5, 0.14], above: [-0.5, 1.25] },
    path: { panorama: [-0.32, 0.42], side: [-0.02, 0.06], above: [-0.32, 1.2] },
    horizon: { panorama: [-0.5, 0.38], side: [-0.5, 0.12], above: [-0.5, 1.25] },
    spin: { panorama: [-0.45, 0.5], side: [-0.45, 0.12], above: [-0.45, 1.3] },
    wheel: { panorama: [0, 0.6], side: [0, 0.16], above: [0, 1.35] }
  };
  const camFor = (scene, name) => [...(CAMS[scene][name] || CAMS[scene].panorama), 1];
  const START = camFor('unify', 'panorama');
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
  /** A circle as a keyed tube (centre c, unit normal n, radius r, tube radius w). */
  const loop = (key, c, n, r, color, w, alpha = 1, glow = 0.3, from = 0, to = 1) => {
    const e1 = unit(cross(n, abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])),
      e2 = cross(n, e1);
    return tube(key, sample(Math.max(6, Math.round(72 * (to - from))), (t) => add(c, add(scale(e1, r * cs(TAU * lerp(from, to, t))), scale(e2, r * sn(TAU * lerp(from, to, t)))))), color, w, alpha, glow);
  };
  const surf = (key, f, s, alpha = 1) => alpha > 0.01 && sc.surface(alpha < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: alpha < 0.99 ? alpha : s.alpha == null ? 1 : s.alpha, occlude: alpha >= 0.99 && s.occlude !== false });
  const solid = (key, mesh, s, alpha = 1) => alpha > 0.01 && mesh.faces.length > 0 && sc.poly(alpha < 0.99 ? key + '~' : key, mesh, { edges: P.ink, pick: false, ...s, alpha, occlude: alpha >= 0.99 });
  /* the lens weights: the exact ledger brightens the columns and the clocks, the MODEL reading the arcs, shell and throat */
  const weight = () => (state.lens ? { exact: 0.7, model: 1 } : { exact: 1, model: 0.72 });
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
  /** An axis-aligned box over the footprint centre c (half sizes hx, hy) from z0 to z1. */
  function boxMesh(c, hx, hy, z0, z1) {
    const q = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1]
    ];
    return {
      vertices: [...q.map(([a, b]) => [c[0] + a * hx, c[1] + b * hy, z0]), ...q.map(([a, b]) => [c[0] + a * hx, c[1] + b * hy, z1])],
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
  function discMesh(c, r, h, n = 18) {
    const ring = (z) => range(n).map((k) => [c[0] + r * cs((TAU * k) / n), c[1] + r * sn((TAU * k) / n), c[2] + z]);
    return { vertices: [...ring(-h / 2), ...ring(h / 2)], faces: [range(n).reverse(), range(n).map((k) => n + k), ...range(n).map((k) => [k, (k + 1) % n, n + ((k + 1) % n), n + k])] };
  }
  function octaMesh(c, s) {
    const v = [
      [s, 0, 0],
      [-s, 0, 0],
      [0, s, 0],
      [0, -s, 0],
      [0, 0, s * 1.35],
      [0, 0, -s * 1.35]
    ].map((d) => add(c, d));
    return {
      vertices: v,
      faces: [
        [0, 2, 4],
        [2, 1, 4],
        [1, 3, 4],
        [3, 0, 4],
        [2, 0, 5],
        [1, 2, 5],
        [3, 1, 5],
        [0, 3, 5]
      ]
    };
  }
  const rim = (c, r, n = 24, z = 0) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), z]));

  /* ---------- the octant dome, its clocks and arcs, the shell and the matrix (cards 1 and 3) ---------- */
  const rodrigues = (v, k, a) => add(add(scale(v, cs(a)), scale(cross(k, v), sn(a))), scale(k, dot(k, v) * (1 - cs(a))));
  const OCT_AXIS = unit([1, 1, 1]);
  const ROT_K = unit(cross(OCT_AXIS, [0, 0, 1])),
    ROT_A = Math.acos(OCT_AXIS[2]);
  /** Turn the octant so that its diagonal [1, 1, 1] points up, then a little about z so that no edge is seen edge-on. */
  const ROT = (p) => rodrigues(rodrigues(p, ROT_K, ROT_A), [0, 0, 1], 0.35);
  const RD = 1.1,
    DOME_C = [0, 0, -0.46];
  const domePt = (d, r = RD) => add(DOME_C, scale(ROT(unit(d)), r));
  const DOME_MESH = (() => {
    const vertices = [],
      faces = [];
    TEMPLATE.forEach((leaf) => {
      const o = vertices.length;
      leaf.forEach((v) => vertices.push(domePt(v.map(Number))));
      faces.push([o, o + 1, o + 2]);
    });
    return { vertices, faces };
  })();
  /** The eight clocks: one on the diagonal [1, 1, 1] and seven round it at 26° (inside the octant, whose edges are
      35.26° from the diagonal). */
  const CLOCK_DIRS = (() => {
    const e1 = unit([1, -1, 0]),
      e2 = cross(OCT_AXIS, e1),
      a = (26 * PI) / 180;
    return [OCT_AXIS, ...range(7).map((k) => add(scale(OCT_AXIS, cs(a)), scale(add(scale(e1, cs((TAU * k) / 7 + 0.4)), scale(e2, sn((TAU * k) / 7 + 0.4))), sn(a))))];
  })();
  const DIAL_LIFT = 0.24,
    DIAL_R = 0.075;
  const dialAt = (k) => domePt(CLOCK_DIRS[k], RD + DIAL_LIFT);
  /** A clock dial facing the viewer: its face, a hand that sweeps 270° at rate 1, and the cyan arc it has swept. */
  function dial(key, c, rate, color, on) {
    loop(key + 'f', c, cam.D, DIAL_R, color, on ? 0.007 : 0.0045, 1, on ? 0.6 : 0.3);
    const ph = clamp(rate, 0, 1) * 1.5 * PI,
      at = (r, a) => add(c, add(scale(cam.R, r * sn(a)), scale(cam.U, r * cs(a))));
    tube(key + 'h', [c, at(DIAL_R * 0.86, ph)], on ? P.amber : P.ink, on ? 0.006 : 0.0045, 1, 0.4);
    if (ph > 0.05) tube(key + 'a', sample(24, (u) => at(DIAL_R * 0.55, u * ph)), P.cyan, 0.0045, 0.9, 0.6);
  }
  /** The great arc from clock i to clock j, lifted off the dome; the two orders of a pair take two heights. */
  const arcPts = (i, j) => {
    const a = unit(CLOCK_DIRS[i]),
      b = unit(CLOCK_DIRS[j]),
      om = Math.acos(clamp(dot(a, b), -1, 1)),
      lift = i < j ? 0.1 : 0.2;
    return sample(18, (s) => {
      const d = add(scale(a, sn((1 - s) * om)), scale(b, sn(s * om)));
      return domePt(d, RD + 0.02 + lift * sn(PI * s));
    });
  };
  const ARCS = (() => {
    const out = [];
    for (let i = 0; i < D8; i++) for (let j = 0; j < D8; j++) if (i !== j) out.push({ i, j, pts: arcPts(i, j) });
    return out;
  })();
  /* the figure-eight Klein bottle: (u + 2π, v) and (u, −v) are the same point; cos v > 0 and cos v < 0 are its two
     Möbius bands, and the curve v = π/2 run over u ∈ [0, 4π] is the seam where they are sewn */
  const SH_A = 2.45,
    SH_S = 0.53,
    SH_C = [0, 0, 0.12];
  const shellAt = (u, v) => {
    const r = SH_A + cs(u / 2) * sn(v) - sn(u / 2) * sn(2 * v);
    return add(SH_C, scale([r * cs(u), r * sn(u), sn(u / 2) * sn(v) + cs(u / 2) * sn(2 * v)], SH_S));
  };
  const SHELL_OUT = (SH_A + 1.35) * SH_S;
  /** A cutaway: the half of the shell away from the viewer is an opaque wall behind the dome, the half towards the viewer
      is glass, so that the dome, the clocks and the matrix inside stay in view. */
  function drawShell(alpha) {
    const away = Math.atan2(-cam.D[1], -cam.D[0]),
      look = { v: [0, TAU], nv: 36, colors: [P.violet, P.cyan], range: [-1, 1], value: (u, v) => cs(v) };
    surf('shellBack', shellAt, { ...look, u: [away - PI / 2, away + PI / 2], nu: 48, grid: { every: [6, 6], color: P.ink, alpha: 0.2 } });
    surf('shellFront', shellAt, { ...look, u: [away + PI / 2, away + 1.5 * PI], nu: 48, grid: { every: [6, 6], color: P.ink, alpha: 0.12 }, occlude: false }, alpha);
    tube('seam', sample(160, (s) => shellAt(4 * PI * s, PI / 2)), P.ink, 0.006, 0.45 * alpha * 4, 0.3);
  }
  /* the matrix: 8 × 8 columns on a plate below the dome */
  const MAT_C = [0, -0.55, -1.2],
    CELL = 0.2,
    HALF = 0.084,
    H0 = 0.5;
  const cellAt = (i, j) => [MAT_C[0] + (j - 3.5) * CELL, MAT_C[1] + (3.5 - i) * CELL, MAT_C[2]];
  const RULER_Y = MAT_C[1] - 4.4 * CELL;
  const rulerAt = (t) => [lerp(-0.7, 0.7, t / 4), RULER_Y, MAT_C[2]];
  function drawMatrix(eta) {
    const { exact } = weight();
    const off = Math.max(0.012, H0 * (1 - eta)),
      boxes = [],
      colors = [],
      ghosts = [];
    for (let i = 0; i < D8; i++)
      for (let j = 0; j < D8; j++) {
        const c = cellAt(i, j),
          h = i === j ? H0 : off;
        boxes.push(boxMesh(c, HALF, HALF, MAT_C[2], MAT_C[2] + h));
        for (let f = 0; f < 6; f++) colors.push(i === j ? P.violet : P.cyan);
        if (i !== j && eta > 1e-6) ghosts.push(boxMesh(c, HALF * 0.92, HALF * 0.92, MAT_C[2] + off, MAT_C[2] + H0));
      }
    sc.poly('matrix', merge(boxes), { colors, edges: P.ink, pick: false });
    if (ghosts.length) solid('lost', merge(ghosts), { color: P.magenta, edges: P.magenta }, 0.07 + 0.04 * exact);
    sc.fan(
      [
        [MAT_C[0] - 4.2 * CELL, MAT_C[1] - 4.2 * CELL, MAT_C[2] - 0.004],
        [MAT_C[0] + 4.2 * CELL, MAT_C[1] - 4.2 * CELL, MAT_C[2] - 0.004],
        [MAT_C[0] + 4.2 * CELL, MAT_C[1] + 4.2 * CELL, MAT_C[2] - 0.004],
        [MAT_C[0] - 4.2 * CELL, MAT_C[1] + 4.2 * CELL, MAT_C[2] - 0.004]
      ],
      { fill: P.ink, alpha: 0.06, color: P.ink, width: 1 }
    );
    // the ruler of η along the front edge: five ticks, the current one carries the amber handle
    tube('ruler', [rulerAt(0), rulerAt(4)], P.ink, 0.006, 0.7, 0.2);
    for (let k = 0; k <= 4; k++) sc.bead(rulerAt(k), { color: P.ink, r: 3.2, key: 'tick' + k });
  }
  function drawDomeScene(m, side) {
    const { exact, model } = weight(),
      e = side.eta,
      horizon = state.scene === 'horizon';
    drawShell(horizon ? 0.1 : 0.14 + 0.06 * model);
    if (horizon) sc.poly('dome~', DOME_MESH, { colors: DOME_MESH.faces.map(() => P.cyan), edges: P.ink, pick: false, alpha: 0.32, occlude: false });
    else sc.poly('dome', DOME_MESH, { colors: DOME_MESH.faces.map(() => P.cyan), edges: P.ink, pick: false });
    // the eight clocks on stalks; clock 0 on the diagonal is the chosen one
    CLOCK_DIRS.forEach((d, k) => {
      tube('stalk' + k, [domePt(d, RD * 0.98), domePt(d, RD + DIAL_LIFT - DIAL_R)], P.ink, 0.003, 0.7, 0.2);
      dial('clk' + k, dialAt(k), side.rate, k === 0 ? P.amber : P.ink, k === 0);
    });
    // the 56 coherence arcs, one per ordered pair; they fade with the coherence (1 − η)
    const a = (0.12 + 0.78 * (1 - e)) * (0.7 + 0.3 * model) * (1 - e > 1e-6 ? 1 : 0);
    ARCS.forEach((arc, n) => tube('arc' + n, arc.pts, P.cyan, 0.0036, a, 0.7));
    drawMatrix(e);
    if (horizon) drawThroat(m, side, exact, model);
  }

  /* ---------- card 3: the Flamm throat r ≥ 2M, the θ* cone and the 7 + 1 streams ---------- */
  const RT = 0.13,
    T_C = add(DOME_C, [0, 0, RD * 0.78]),
    WMAX = 1.8;
  /** The Flamm neck: radius RT(1 + w²/4) at height 0.2w (in units of r_s: r = 1 + w²/4, the paraboloid w = 2√(r − 1)). */
  const throatAt = (w, phi) => add(T_C, [RT * (1 + (w * w) / 4) * cs(phi), RT * (1 + (w * w) / 4) * sn(phi), 0.2 * w]);
  const STREAM_END_R = (SH_A - 0.2) * SH_S,
    STREAM_END_Z = SH_C[2] + 0.62;
  const streamPt = (k, s) => {
    const top = throatAt(WMAX, 0),
      phi = (TAU * k) / 8 + TAU * s,
      r = lerp(RT * (1 + (WMAX * WMAX) / 4), STREAM_END_R, s);
    return [r * cs(phi), r * sn(phi), lerp(top[2], STREAM_END_Z, s) + 0.75 * sn(PI * s)];
  };
  function drawThroat(m, side, exact, model) {
    surf('throat', (w, phi) => throatAt(w, phi), { u: [-WMAX, WMAX], v: [0, TAU], nu: 24, nv: 36, colors: [P.violet, P.cyan], range: [0, WMAX], value: (w) => abs(w), grid: { every: [4, 6], color: P.violet, alpha: 0.3 } }, 0.55);
    loop('waist', T_C, [0, 0, 1], RT + 0.006, P.violet, 0.008, 1, 0.8);
    // the θ* fisheye: an opaque core and the cone of half-angle θ* (cos θ* = θ*) opening upwards
    surf('core', (u, v) => add(T_C, scale([sn(u) * cs(v), sn(u) * sn(v), cs(u)], 0.075)), { u: [0, PI], v: [0, TAU], nu: 12, nv: 18, colors: [P.violet, P.cyan], range: [-1, 1], value: (u) => cs(u) });
    range(10).forEach((k) => {
      const ph = (TAU * k) / 10,
        d = [sn(DOTTIE) * cs(ph), sn(DOTTIE) * sn(ph), cs(DOTTIE)];
      tube('ray' + k, [add(T_C, scale(d, 0.09)), add(T_C, scale(d, 0.52))], P.cyan, 0.0028, 0.55 * model + 0.2, 0.6);
    });
    loop('cone', add(T_C, [0, 0, 0.52 * cs(DOTTIE)]), [0, 0, 1], 0.52 * sn(DOTTIE), P.cyan, 0.004, 0.7, 0.6);
    // the streams: cross-section area by the share of the spectrum, stream 0 the eigenvalue 1 − 7η/8, the seven others η/8
    const e = side.eta,
      lam = [1 - (7 * e) / 8, e / 8];
    range(8).forEach((k) => {
      const l = k ? lam[1] : lam[0];
      if (l < 1e-6) return;
      tube('stream' + k, sample(60, (s) => streamPt(k, s)), k ? P.violet : P.cyan, 0.004 + 0.03 * Math.sqrt(l), 0.92, 0.7);
      sc.bead(streamPt(k, 1), { color: k ? P.violet : P.cyan, r: 3.6, key: 'seed' + k });
    });
  }

  /* ---------- card 2: the Cayley spindle above, the Flamm funnel below ---------- */
  const SP_L = 0.95,
    SP_Z = 0.95;
  const P0 = [-SP_L, 0, SP_Z],
    P1 = [SP_L, 0, SP_Z];
  /** The point at λ ∈ [0, 1] of the layer ν in the plane turned by ψ about the chord: sagitta ν·SP_L. */
  function arcPoint(nu, psi, lam) {
    if (nu < 1e-9) return [lerp(-SP_L, SP_L, lam), 0, SP_Z];
    const s = nu * SP_L,
      rho = (SP_L * SP_L + s * s) / (2 * s),
      al = 2 * Math.atan(nu),
      ph = lerp(-al, al, lam),
      off = rho * cs(ph) - (rho - s);
    return [rho * sn(ph), off * cs(psi), SP_Z + off * sn(psi)];
  }
  const FUN_C = [0, 0.05, -0.6],
    SF = 0.4,
    DF = 0.32,
    R_MAX = 5;
  const funnelAt = (r, phi) => {
    const w = 2 * Math.sqrt(Math.max(0, r - 1));
    return add(FUN_C, [SF * r * cs(phi), SF * r * sn(phi), -DF * (4 - w)]);
  };
  /** The static clock sits on the far wall of the funnel, whose inner side faces the viewer. */
  const PHI_P = PI / 2 - 0.55;
  /** Where the static clock of a layer sits: r = r_s/R², or the rim for r = ∞. */
  const layerR = (layer) => (layer.rOver ? Math.min(R_MAX, fval(layer.rOver)) : R_MAX);
  const BEAM = unit([1, 1, 1]);
  /** The violet turning point r′ of the voucher on the funnel, or null when there is no voucher or the beam escapes. */
  const turnAt = (p) => (fval(p.v) > 0 && !p.lift.escape && p.lift.rOver ? add(funnelAt(Math.min(R_MAX, fval(p.lift.rOver)), PHI_P), [0, 0, 0.03]) : null);
  function drawPath(m) {
    const { exact, model } = weight(),
      p = m.path;
    // the funnel: violet deep in the throat, cyan towards the rim (r from r_s to 5 r_s, denser near the throat)
    surf('funnel', (u, v) => funnelAt(1 + 4 * u * u, v), { u: [0, 1], v: [0, TAU], nu: 30, nv: 56, colors: [P.violet, P.cyan], range: [0, 1], value: (u) => u ** 3, grid: { every: [5, 7], color: P.ink, alpha: 0.28 } });
    loop('horizonRing', funnelAt(1, 0).map((x, i) => (i === 2 ? x : FUN_C[i])), [0, 0, 1], SF + 0.004, P.violet, 0.01, 1, 0.7);
    // the five layers of the spindle: eight planes each; the chosen layer cyan, the others faint ink
    const psiF = Math.atan2(cam.D[2], cam.D[1]);
    for (let k = 0; k <= 4; k++) {
      const nu = k / 4,
        on = k === p.k;
      const planes = nu < 1e-9 ? 1 : 8;
      for (let j = 0; j < planes; j++) tube(`L${k}-${j}`, sample(28, (l) => arcPoint(nu, (TAU * j) / 8 + 0.2, l)), on ? P.cyan : P.ink, on ? 0.0042 : 0.0026, on ? 0.75 * exact + 0.1 : 0.28, on ? 0.6 : 0.2);
    }
    if (p.nu > 1e-6) surf('spindle', (l, psi) => arcPoint(p.nu, psi, l), { u: [0, 1], v: [0, TAU], nu: 24, nv: 40, color: P.cyan, grid: { every: [6, 5], color: P.cyan, alpha: 0.18 } }, 0.13 + 0.05 * model);
    // the current path: the layer in the plane facing the viewer, and five clocks along it
    const front = sample(40, (l) => arcPoint(p.nu, psiF, l));
    tube('path', front, P.amber, 0.009, 1, 0.6);
    for (let k = 1; k <= 5; k++) {
      const l = k / 6,
        q = arcPoint(p.nu, psiF, l),
        c = add(q, [0, 0, 0.2]);
      tube('pstalk' + k, [q, add(c, [0, 0, -DIAL_R])], P.ink, 0.003, 0.6, 0.2);
      dial('pclk' + k, c, p.rate * l, P.ink, false);
    }
    sc.bead(P0, { color: P.cyan, r: 7.5, key: 'past' });
    sc.bead(P1, { color: P.amber, r: 7.5, key: 'future' });
    // the static clock in the funnel and the voucher
    const r = layerR(p.layer),
      here = funnelAt(r, PHI_P);
    dial('fclk', add(here, [0, 0, 0.3]), fval(p.layer.X), P.amber, true);
    tube('fstalk', [here, add(here, [0, 0, 0.3 - DIAL_R])], P.ink, 0.003, 0.7, 0.2);
    const v = fval(p.v);
    if (v > 0) tube('beam', [add(here, scale(BEAM, -0.32)), add(here, scale(BEAM, 0.4 + 1.3 * v))], P.cyan, 0.022, 1, 1);
    const lift = p.lift,
      turn = turnAt(p);
    if (turn) {
      const r2 = Math.min(R_MAX, fval(lift.rOver));
      tube('climb', sample(30, (s) => add(funnelAt(lerp(r, r2, s), PHI_P), [0, 0, 0.03])), P.violet, 0.006, 0.9, 0.6);
      sc.bead(turn, { color: P.violet, r: 6, key: 'turn' });
    } else if (lift.escape && v > 0) {
      const out = funnelAt(R_MAX + 0.9, PHI_P);
      sc.arrow(add(here, [0, 0, 0.03]), [out[0], out[1], FUN_C[2] + 0.06], { color: P.violet, width: 2, headSize: 10, alpha: 0.95 });
    }
  }

  /* ---------- card 4: the Möbius band, the lift and the six prime pillars ---------- */
  const MB_R = 1.0,
    MB_W = 0.42;
  const mob = (u, w) => [(MB_R + w * cs(u / 2)) * cs(u), (MB_R + w * cs(u / 2)) * sn(u), w * sn(u / 2)];
  const mobNormal = (u) => [cs(u / 2) * cs(u), cs(u / 2) * sn(u), sn(u / 2)];
  const HX_R = 0.36,
    HX_Z0 = -0.55,
    HX_DZ = 0.27;
  const helixAt = (t) => [HX_R * cs(TAU * t), HX_R * sn(TAU * t), HX_Z0 + HX_DZ * t];
  const PR = 1.78,
    PILLAR_Z = [-0.62, 0.3];
  const pillarAt = (i) => {
    const a = -PI / 2 + (TAU * i) / 6 + PI / 6;
    return [PR * cs(a), PR * sn(a), 0];
  };
  function drawSpin(m) {
    const { model } = weight(),
      s = m.spin;
    surf('band', (u, v) => mob(u * TAU, lerp(-MB_W, MB_W, v)), { u: [0, 1], v: [0, 1], nu: 120, nv: 6, colors: [P.violet, P.cyan], range: [-1, 1], value: (u) => cs(PI * u), grid: { every: [10, 3], color: P.ink, alpha: 0.25 } });
    // the start frame (ink, dashed) and the frame carried round the band (amber)
    const ghost = mob(0, 0);
    sc.arrow(ghost, add(ghost, scale(mobNormal(0), 0.46)), { color: P.ink, width: 1.6, headSize: 8, dash: [5, 4], alpha: 0.9 });
    const u = TAU * s.t,
      base = mob(u, 0);
    sc.arrow(base, add(base, scale(mobNormal(u), 0.46)), { color: P.amber, width: 3, headSize: 11 });
    // the lift: a helix, one storey per turn; storeys with an even count are cyan (+1), odd ones violet (−1)
    for (let k = 0; k < 4; k++) tube('hx' + k, sample(48, (x) => helixAt(k + x)), k % 2 ? P.violet : P.cyan, 0.008, 0.9, 0.6);
    for (let k = 0; k <= 4; k++) sc.bead(helixAt(k), { color: k % 2 ? P.violet : P.cyan, r: 4, key: 'hb' + k });
    sc.line([helixAt(s.t), base], { color: P.ink, width: 1, dash: [3, 4], alpha: 0.6 });
    // the six prime pillars: odd turns crystallize one quantum in each (fermions, 30030), even turns stack all six in the
    // mode of 2 and weave a coherent ring through the tops (bosons, 2⁶ = 64)
    const crystals = [],
      discs = [];
    PRIMES.forEach((_, i) => {
      const b = pillarAt(i);
      tube('pil' + i, [add(b, [0, 0, PILLAR_Z[0]]), add(b, [0, 0, PILLAR_Z[1]])], P.ink, 0.007, 0.75, 0.2);
      discs.push(discMesh(add(b, [0, 0, PILLAR_Z[0]]), 0.11, 0.05));
      if (s.sign < 0) crystals.push(octaMesh(add(b, [0, 0, PILLAR_Z[1] + 0.13]), 0.1));
    });
    solid('pilBase', merge(discs), { color: P.violet }, 1);
    if (s.sign < 0) solid('crystals', merge(crystals), { color: P.violet }, 1);
    else {
      const b = pillarAt(0);
      solid('stack', merge(range(6).map((k) => discMesh(add(b, [0, 0, PILLAR_Z[0] + 0.12 + 0.13 * k]), 0.13, 0.07))), { color: P.cyan }, 1);
      tube('weave', sample(144, (x) => {
        const a = TAU * x,
          r = PR + 0.05 * sn(6 * a);
        return [r * cs(a), r * sn(a), PILLAR_Z[1] + 0.12 + 0.07 * cs(6 * a)];
      }), P.cyan, 0.01, 0.6 + 0.35 * model, 0.8);
    }
  }

  /* ---------- card 5: the nine-spoke wheel round the Klein waist ---------- */
  const RW = 1.62,
    RT5 = 0.5;
  const spokeAngle = (k, t) => -PI / 2 + (TAU * (k - t)) / ROWS.length;
  const spokePt = (k, t, r) => [r * cs(spokeAngle(k, t)), r * sn(spokeAngle(k, t)), 0];
  const RING_TAG = 0.32;
  const outward = (p) => {
    const x = dot(p, cam.R),
      y = dot(p, cam.U),
      d = hypot(x, y) || 1;
    return add(p, add(scale(cam.R, (x / d) * RING_TAG), scale(cam.U, (y / d) * RING_TAG)));
  };
  function drawWheel(m) {
    const { model } = weight(),
      w = m.wheel,
      t = w.t;
    surf('waist5', (x, phi) => [RT5 * (1 + (x * x) / 4) * cs(phi), RT5 * (1 + (x * x) / 4) * sn(phi), 0.3 * x], { u: [-WMAX, WMAX], v: [0, TAU], nu: 22, nv: 40, colors: [P.violet, P.cyan], range: [0, WMAX], value: (x) => abs(x), grid: { every: [4, 8], color: P.ink, alpha: 0.25 } });
    loop('kstar', [0, 0, 0], [0, 0, 1], RT5 + 0.012, P.cyan, 0.009, 0.7 + 0.3 * model, 0.8);
    loop('rim5', [0, 0, 0], [0, 0, 1], RW, P.ink, 0.006, 0.55, 0.2);
    const pucks = [],
      colors = [];
    ROWS.forEach((_, k) => {
      const on = k === w.k;
      tube('spoke' + k, [spokePt(k, t, RT5 * 1.5), spokePt(k, t, RW)], P.ink, on ? 0.008 : 0.005, on ? 0.9 : 0.5, 0.2);
      const g = discMesh(spokePt(k, t, RW * 0.55), on ? 0.16 : 0.135, 0.16, 14),
        q = discMesh(spokePt(k, t, RW * 0.82), on ? 0.18 : 0.15, 0.16, 14);
      pucks.push(g, q);
      g.faces.forEach(() => colors.push(P.violet));
      q.faces.forEach(() => colors.push(P.cyan));
      sc.bead(spokePt(k, t, RW), { color: P.ink, r: on ? 5 : 3.6, key: 'om' + k });
    });
    sc.poly('pucks', merge(pucks), { colors, edges: P.ink, pick: false });
    loop('halo', spokePt(w.k, t, RW), cam.D, 0.13, P.amber, 0.008, 1, 0.6);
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
  const MAT_BOX = [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [MAT_C[2], MAT_C[2] + H0].map((z) => [MAT_C[0] + a * 4.2 * CELL, MAT_C[1] + b * 4.2 * CELL, z])));
  const EXTENT = {
    unify: () => grow(around([...rim(SH_C, SHELL_OUT, 24, 0.7), ...rim(SH_C, SHELL_OUT, 24, -0.7), ...MAT_BOX, rulerAt(0), rulerAt(4), add(DOME_C, [0, 0, RD + DIAL_LIFT + 0.12])]), 0.05),
    horizon: () => grow(around([...rim(SH_C, SHELL_OUT, 24, 0.7), ...rim(SH_C, SHELL_OUT, 24, -0.7), ...MAT_BOX, rulerAt(0), rulerAt(4), ...range(8).flatMap((k) => sample(6, (s) => streamPt(k, s)))]), 0.05),
    path: () => grow(around([...rim([0, 0, 0], SP_L, 16).map((q) => [0, q[0], SP_Z + q[1]]), P0, P1, [0, 0, SP_Z + SP_L + 0.28], ...rim(FUN_C, SF * R_MAX + 0.1, 24), funnelAt(1, 0), add(funnelAt(layerR(CAYLEY[0]), PHI_P), scale(BEAM, 1.2))]), 0.06),
    spin: () => grow(around([...rim([0, 0, 0], PR + 0.16, 24, PILLAR_Z[0] - 0.05), ...rim([0, 0, 0], PR + 0.16, 24, PILLAR_Z[1] + 0.3), helixAt(4), helixAt(0)]), 0.06),
    wheel: () => grow(around([...rim([0, 0, 0], RW + 0.2, 24), [0, 0, 0.6], [0, 0, -0.6], ...rim([0, 0, 0], RW, 18).map(outward)]), 0.12)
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
    const key = [state.scene, state.lens, document.documentElement.dataset.lang, W, H, TRV.still].join();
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
    unify: [
      ['纯度分账', 'Purity ledger'],
      ['QM 相融壳 ↔ GR 度规核', 'QM coherence shell ↔ GR metric core']
    ],
    path: [
      ['凯莱圆与漏斗', 'Cayley circle and funnel'],
      ['路径纺锤与 θ* 凭证', 'Path spindle and θ* voucher']
    ],
    horizon: [
      ['纯度下限与谱', 'Purity floor and spectrum'],
      ['1/8 防火墙与喉回流', '1/8 firewall and throat reflux']
    ],
    spin: [
      ['提升的符号', 'Sign of the lift'],
      ['物质与场的分岔', 'Matter and field part ways']
    ],
    wheel: [
      ['九行精确不变量', 'Exact invariants of nine rows'],
      ['GR—QM—Ω 九辐轮', 'GR–QM–Ω nine-spoke wheel']
    ]
  };
  const PQ = 'P<sub>QM</sub>',
    SG = 'S<sub>GR</sub>';
  /** The ledger line of a side (card 1 or 3) at its rail value: exact at a stop, decimals between. */
  const ledgerLine = (side) =>
    side.exact ? `${PQ} + ${SG} = ${fstr(side.led.P)} + ${fstr(side.led.S)} = ${fstr(side.led.sum)}` : `${PQ} ${approx(side.P, 3)} · ${SG} ${approx(side.S, 3)}`;
  const etaText = (side) => (side.exact ? `η = ${STOP_TEXT[side.k]}` : `η ${approx(side.eta, 2)}`);
  const rateText = (side) => (side.exact ? `${TD} = ${fstr(side.clock.X)}` : `${TD} ${approx(side.rate, 3)}`);
  function bigline(m) {
    const s = state.scene;
    const key = {
      unify: () => `${etaText(m.unify)} · ${ledgerLine(m.unify)}`,
      path: () => (m.path.exact ? `ν = ${STOP_TEXT[m.path.k]} · ${TD} = ${fstr(m.path.layer.X)} · R = ${fstr(m.path.layer.Y)}` : `ν ${approx(m.path.nu, 2)} · ${TD} ${approx(m.path.rate, 3)}`),
      horizon: () => `${etaText(m.horizon)} · ${m.horizon.exact ? `${PQ} = ${fstr(m.horizon.led.P)}` : `${PQ} ${approx(m.horizon.P, 3)}`}${m.horizon.exact && m.horizon.k === 4 ? ' = ε<sub>self</sub>' : ''}`,
      spin: () => `n = ${m.spin.n} · (−1)<sup>n</sup> = ${m.spin.sign > 0 ? '+1' : '−1'} · ${m.spin.sign > 0 ? 'Ψ + Ψ = 2Ψ' : 'Ψ − Ψ = 0'}`,
      wheel: () => `${m.wheel.k + 1} · ${L(...m.wheel.row.name)}`
    };
    const readings = key[s]().split(' · ').map((value) => `<span class="nb">${value}</span>`);
    return [L(...SCENE_NAME[s][state.lens]), ...readings].join(' · ');
  }
  function subline(m) {
    const lens = state.lens;
    switch (state.scene) {
      case 'unify': {
        const u = m.unify;
        if (!u.exact) return L('η 在两档之间：柱高、光弧亮度与钟速一起连续变化。', 'η between two stops: the columns, the arcs and the clocks change together.');
        const led = u.led;
        return lens
          ? L(`对角八根紫柱是度规核，Σρ<sub>ii</sub>² = ${fstr(led.diag)}；五十六条青色光弧还剩 ${fstr(led.off)}；品红虚柱丢掉的那份正是 ${SG} = ${fstr(led.S)}。钟速 ${TD} = ${fstr(u.clock.X)}。`, `The eight violet diagonal pillars are the metric core, Σρ<sub>ii</sub>² = ${fstr(led.diag)}; the fifty-six cyan arcs keep ${fstr(led.off)}; the magenta ghosts lose exactly ${SG} = ${fstr(led.S)}. Clock rate ${TD} = ${fstr(u.clock.X)}.`)
          : L(`Tr ρ² = 对角 ${fstr(led.diag)} + 非对角 ${fstr(led.off)} = ${fstr(led.P)}；谱 ${fstr(led.lam[0])}、${fstr(led.lam[1])} ×7 的平方和也是 ${fstr(led.spec2)}，${SG} = 1 − Σλ² = ${fstr(led.S)}。`, `Tr ρ² = diagonal ${fstr(led.diag)} + off-diagonal ${fstr(led.off)} = ${fstr(led.P)}; the spectrum ${fstr(led.lam[0])}, ${fstr(led.lam[1])} ×7 has the same sum of squares ${fstr(led.spec2)}, and ${SG} = 1 − Σλ² = ${fstr(led.S)}.`);
      }
      case 'path': {
        const p = m.path,
          ly = p.layer;
        if (!p.exact) return L('ν 在两层之间：纺锤与漏斗上的钟一起移动。', 'ν between two layers: the spindle and the clock in the funnel move together.');
        const at = ly.rOver ? `r = ${fstr(ly.rOver)} r<sub>s</sub>` : 'r = ∞';
        const lift = p.lift,
          v = fstr(p.v);
        const tail = sign(p.v) === 0
          ? L('没有凭证，钟静止不动。', 'No voucher: the clock stays where it is.')
          : lift.escape
          ? L(`凭证 v = ${v}：${TD} + v = ${fstr(lift.a)} ≥ 1，钟逃到无穷远，剩 (E − m)/m = ${fstr(lift.left)}。`, `Voucher v = ${v}: ${TD} + v = ${fstr(lift.a)} ≥ 1, the clock escapes with (E − m)/m = ${fstr(lift.left)} to spare.`)
          : L(`凭证 v = ${v}：${TD} + v = ${fstr(lift.a)}，升到转折点 r′ = ${fstr(lift.rOver)} r<sub>s</sub>。`, `Voucher v = ${v}: ${TD} + v = ${fstr(lift.a)}, the clock climbs to its turning point r′ = ${fstr(lift.rOver)} r<sub>s</sub>.`);
        const head = p.k === 4
          ? L(`ν = 1：${TD} = 0、R = 1，是视界 r = r<sub>s</sub> 的极限，那里没有静止的钟。`, `ν = 1: ${TD} = 0 and R = 1, the limit at the horizon r = r<sub>s</sub>, where no clock can stay at rest.`)
          : L(`${sqs(ly.X)} + ${sqs(ly.Y)} = ${fstr(ly.sum)}；漏斗上的静止钟在 ${at}，它的逃逸速度就是 R。`, `${sqs(ly.X)} + ${sqs(ly.Y)} = ${fstr(ly.sum)}; the static clock of the funnel sits at ${at}, and its escape speed is R.`);
        return `${head} ${tail}`;
      }
      case 'horizon': {
        const h = m.horizon;
        if (!h.exact) return L('η 在两档之间：七条紫色流线随 η/8 变粗，青色那条随 1 − 7η/8 变细。', 'η between two stops: the seven violet streams thicken with η/8 and the cyan one thins with 1 − 7η/8.');
        const led = h.led;
        if (h.k === 4)
          return lens
            ? L(`视界极值：光弧全灭，只剩八根 1/8 的对角柱，${PQ} = ε<sub>self</sub> = ${fstr(led.P)}；八条流线一样粗（7 + 1 = 8），从喉口 r ≥ 2M 回流到外壳。`, `Horizon limit: every arc is out, only the eight diagonal pillars of 1/8 remain, ${PQ} = ε<sub>self</sub> = ${fstr(led.P)}; the eight streams are equally thick (7 + 1 = 8) and flow from the throat r ≥ 2M back to the shell.`)
            : L(`η = 1：ρ = I/8，谱是 8 个 ${fstr(led.lam[1])}，Tr ρ² = ${fstr(led.P)} 是八维密度矩阵的下限；64 块补片穿喉后 ${GENS[1].positive}/64 detGram3 &gt; 0。`, `η = 1: ρ = I/8, the spectrum is eight times ${fstr(led.lam[1])}, and Tr ρ² = ${fstr(led.P)} is the floor for eight dimensions; through the throat the 64 leaves keep ${GENS[1].positive}/64 detGram3 &gt; 0.`);
        return L(`η = ${STOP_TEXT[h.k]}：谱 ${fstr(led.lam[0])} 与 ${fstr(led.lam[1])} ×7，${PQ} = ${fstr(led.P)}，离下限 1/8 还有 ${fstr(minus(led.P, EPS_SELF))}。`, `η = ${STOP_TEXT[h.k]}: spectrum ${fstr(led.lam[0])} and ${fstr(led.lam[1])} ×7, ${PQ} = ${fstr(led.P)}, still ${fstr(minus(led.P, EPS_SELF))} above the floor 1/8.`);
      }
      case 'spin': {
        const s = m.spin;
        if (!s.exact) return L(`Ψ 正绕着克莱因喉走第 ${s.n + 1} 圈；提升沿螺旋往上一层。`, `Ψ is on its turn ${s.n + 1} round the Klein throat; the lift climbs one storey of the helix.`);
        return s.sign < 0
          ? L(`奇数圈：提升到了 −1 层，Ψ 与起点反向，Ψ − Ψ = 0。同一模式放不下两份，六份只能各占一根素数柱：寄存器 30030，无平方因子，μ = ${int(FERMI.mu)}。`, `Odd turns: the lift is on storey −1, Ψ points against the start, Ψ − Ψ = 0. One mode cannot hold two, so six quanta take six prime pillars: register 30030, squarefree, μ = ${int(FERMI.mu)}.`)
          : L(`偶数圈：提升回到 +1 层，Ψ 与起点同向，Ψ + Ψ = 2Ψ。六份可以挤在模式 2 里：寄存器 2⁶ = 64，μ(64) = ${int(BOSE.mu)}，费米子做不到。`, `Even turns: the lift is back on storey +1, Ψ points with the start, Ψ + Ψ = 2Ψ. Six quanta may share the mode of 2: register 2⁶ = 64, μ(64) = ${int(BOSE.mu)}, which fermions cannot do.`);
      }
      default: {
        const r = m.wheel.row;
        const colon = L('：', ': ');
        return `GR${colon}${L(...r.gr)} · QM${colon}${L(...r.qm)} · Ω${colon}${L(...r.om)}`;
      }
    }
  }
  function legendItems() {
    switch (state.scene) {
      case 'unify':
        return [
          ['cy', L('相干 ρ<sub>ij</sub> · 56 条光弧 · 外凸补片', 'coherence ρ<sub>ij</sub> · 56 arcs · convex leaves')],
          ['vi', L('对角 ρ<sub>ii</sub> = 1/8 · 度规核', 'diagonal ρ<sub>ii</sub> = 1/8 · metric core')],
          ['mg', L('退相干丢掉的那份', 'share lost to dephasing')],
          ['ik', L('钟面 · η 尺', 'clock faces · η ruler')],
          ['am', L('当前 η · 选中的钟', 'current η · chosen clock')]
        ];
      case 'path':
        return [
          ['cy', L('当前凯莱层 · 凭证光束 · 漏斗外缘', 'current Cayley layer · voucher beam · funnel rim')],
          ['vi', L('漏斗深处 · 视界 r = r<sub>s</sub> · 转折点', 'funnel depth · horizon r = r<sub>s</sub> · turning point')],
          ['ik', L('其余四层 · 钟面', 'other four layers · clock faces')],
          ['am', L('当前路径 · 静止钟 · 目标 1', 'current path · static clock · target 1')]
        ];
      case 'horizon':
        return [
          ['vi', L('对角 1/8 · 喉 r ≥ 2M · 七条流线', 'diagonal 1/8 · throat r ≥ 2M · seven streams')],
          ['cy', L('相干的一条 · θ* 视锥 · 补片', 'the coherent stream · θ* cone · leaves')],
          ['mg', L('丢掉的相干', 'lost coherence')],
          ['am', L('当前 η · 选中的钟', 'current η · chosen clock')]
        ];
      case 'spin':
        return [
          ['cy', L('+1 层 · 玻色堆叠与相干环', 'storey +1 · bosonic stack and ring')],
          ['vi', L('−1 层 · 费米晶体', 'storey −1 · fermionic crystals')],
          ['ik', L('起点的 Ψ · 素数柱', 'starting Ψ · prime pillars')],
          ['am', L('当前 Ψ · 提升点', 'current Ψ · point of the lift')]
        ];
      default:
        return [
          ['vi', L('GR 节点 · 克莱因腰', 'GR node · Klein waist')],
          ['cy', L('QM 节点 · κ* = 1/2', 'QM node · κ* = 1/2')],
          ['ik', L('Ω 节点 · 轮架', 'Ω node · armature')],
          ['am', L('当前一行', 'current row')]
        ];
    }
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    switch (state.scene) {
      case 'unify':
        return {
          long: [
            '同一个 8 × 8 密度矩阵画了三遍：下面是 64 根柱（八根紫色对角柱永远是 1/8，五十六根青柱是相干 (1 − η)/8），中间是穹顶上 8 个钟之间的 56 条青色光弧，外面是克莱因壳。η 往上推，青柱变矮、光弧变暗、钟变慢，品红虚柱就是丢掉的那份。',
            'One 8 × 8 density matrix drawn three times: below, 64 columns (the eight violet diagonal pillars always 1/8, the fifty-six cyan columns the coherence (1 − η)/8); in the middle, 56 cyan arcs between 8 clocks on the dome; outside, the Klein shell. Push η up and the cyan columns shrink, the arcs dim and the clocks slow down; the magenta ghosts are the share that is lost.'
          ],
          fig: ['紫柱 1/8 不动，青柱与光弧随 1 − η 变弱，品红是丢掉的那份；η = 1/2 时 11/32 + 21/32 = 1。', 'The violet pillars stay at 1/8, the cyan columns and arcs fade with 1 − η, magenta is what is lost; at η = 1/2, 11/32 + 21/32 = 1.']
        };
      case 'path':
        return {
          long: [
            '上面是纺锤：从过去极 0（青）到未来极 1 的五层圆弧，矢高是半弦的 ν 倍，琥珀色是当前路径，路上的钟按 (1 − ν²)/(1 + ν²) 走。下面是施瓦西漏斗：同一个钟静止在 r = r<sub>s</sub>/R² 处；青色凭证光束沿 [1, 1, 1] 给它能量 v，紫色的点是它爬到的转折点。',
            'Above, the spindle: five layers of arcs from the past pole 0 (cyan) to the future pole 1, sagitta ν times the half-chord, the amber one the current path, its clocks running at (1 − ν²)/(1 + ν²). Below, the Schwarzschild funnel: the same clock at rest at r = r<sub>s</sub>/R²; the cyan voucher beam along [1, 1, 1] gives it the energy v, and the violet point is the turning point it climbs to.'
          ],
          fig: ['同一个圆：纺锤上的钟速与漏斗上的静止钟都满足 (钟速)² + R² = 1；凭证把钟送到紫色的转折点。', 'One circle: the clocks of the spindle and the static clock of the funnel both obey (rate)² + R² = 1; the voucher sends the clock to the violet turning point.']
        };
      case 'horizon':
        return {
          long: [
            'η → 1：光弧全灭，青柱降到地面，只剩八根 1/8 的紫柱，纯度停在下限 1/8。穹顶中央的弗拉姆喉最窄处 r = 2M，不收成 0；θ* 视锥里涌出 8 条流线，截面积按谱的一份：η = 1 时 7 + 1 = 8 条一样粗，旋 360° 回到外壳。',
            'η → 1: every arc goes out, the cyan columns sink to the floor, only the eight violet pillars of 1/8 remain, and the purity stops at its floor 1/8. The Flamm throat in the dome is narrowest at r = 2M and never closes to 0; 8 streams leave the θ* cone, each as thick as its share of the spectrum: at η = 1 the 7 + 1 = 8 streams are equal and turn 360° back to the shell.'
          ],
          fig: ['η = 1：只剩八根 1/8 的紫柱，纯度停在 1/8；7 + 1 = 8 条同粗的流线从 r ≥ 2M 的喉回流。', 'η = 1: only the eight violet pillars of 1/8 remain and the purity stops at 1/8; 7 + 1 = 8 equal streams flow back from the throat r ≥ 2M.']
        };
      case 'spin':
        return {
          long: [
            '琥珀箭头 Ψ 绕莫比乌斯带走一圈，回到起点时翻了面；中间的螺旋是提升，每圈上一层，青色层 +1、紫色层 −1。奇数圈 Ψ − Ψ = 0：六份各占一根素数柱，长成紫色晶体；偶数圈 Ψ + Ψ = 2Ψ：六份挤进模式 2，青环把柱顶连成场。',
            'The amber arrow Ψ goes once round the Möbius band and comes back flipped; the helix in the middle is the lift, one storey per turn, cyan storeys +1 and violet ones −1. Odd turns, Ψ − Ψ = 0: six quanta take one prime pillar each and grow violet crystals; even turns, Ψ + Ψ = 2Ψ: the six crowd into the mode of 2 and a cyan ring joins the pillar tops into a field.'
          ],
          fig: ['奇数圈：Ψ − Ψ = 0，六根素数柱各一份（紫）；偶数圈：Ψ + Ψ = 2Ψ，六份同在一柱，青环成场。', 'Odd turns: Ψ − Ψ = 0, one quantum per prime pillar (violet); even turns: Ψ + Ψ = 2Ψ, six in one pillar and a cyan ring of field.']
        };
      default:
        return {
          long: ['九根辐条围着 κ* = 1/2 的克莱因腰，每根是 GR ↔ QM ↔ Ω 词典的一行：紫色是 GR 节点，青色是 QM 节点，墨色是 Ω 节点。转到哪一行，读数就给出它的精确不变量与 Lean 锚点。', 'Nine spokes round the Klein waist κ* = 1/2, each one row of the GR ↔ QM ↔ Ω dictionary: violet the GR node, cyan the QM node, ink the Ω node. The row you turn to gives its exact invariant and its Lean anchors in the readouts.'],
          fig: ['转到哪一行，就读出它的 GR、QM、Ω 三端与精确不变量。', 'The row you turn to shows its GR, QM and Ω ends and its exact invariant.']
        };
    }
  }
  const kept = (html) => html.replace(/(^|[\s(])((?:&lt;|&gt;|[=≈≥≤<>]) −?\d[\d./]*(?:×10)?[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]*)/g, '$1<span class="nb">$2</span>').replace(/ℚ/g, '<span class="nm">ℚ</span>');
  const ACTS = {
    unify: ['下一档 η', 'Next η'],
    path: ['下一层 ν', 'Next layer'],
    horizon: ['下一档 η', 'Next η'],
    spin: ['再绕一圈', 'One more turn'],
    wheel: ['下一行', 'Next row']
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
      unify: [PQ, m.unify.exact ? fstr(m.unify.led.P) : '≈ ' + kit.fix(m.unify.P, 3)],
      path: [TD, m.path.exact ? fstr(m.path.layer.X) : '≈ ' + kit.fix(m.path.rate, 3)],
      horizon: [PQ, m.horizon.exact ? fstr(m.horizon.led.P) : '≈ ' + kit.fix(m.horizon.P, 3)],
      spin: ['(−1)<sup>n</sup>', m.spin.sign > 0 ? '+1' : '−1'],
      wheel: [L('行', 'Row'), `${m.wheel.k + 1}/9`]
    }[state.scene];
    $('scenePill').innerHTML = `${pill[0]} <strong>${pill[1]}</strong>`;
    $('keyPill').innerHTML = `${L('透镜', 'Lens')} <strong>${state.lens ? 'MODEL' : 'LEAN ✓ / NUM'}</strong>`;
  }
  /* labels on the stage */
  /** A label beside its anchor: its near edge `gap` pixels from the anchor on the side `side` (+1 right, −1 left of the
      screen), measured on the label itself, so that a long reading never reaches back over what it names; `dy` pixels
      lower (negative: higher). */
  function sideTag(key, at, html, cls, side, gap = 8, dy = 0) {
    const c = `${cls} k-${key}`;
    sc.tag(key, at, html, c, { occlude: false, dy });
    const el = stage.querySelector(`.tags .tag.k-${key}`),
      w = el ? el.getBoundingClientRect().width : 60;
    sc.tag(key, at, html, c, { occlude: false, dx: side * (w / 2 + gap), dy });
  }
  function tags(m) {
    if (TRV.thumbMode) return;
    const s = state.scene;
    if (s === 'unify' || s === 'horizon') {
      const side = m[s];
      const diagTop = add(cellAt(7, 7), [0, 0, H0]);
      sideTag('diag', diagTop, `8 · ρ<sub>ii</sub> = 1/8`, 'raw backed c-vi', 1, 12);
      sideTag('clock', dialAt(0), rateText(side), 'raw backed c-am', dot(dialAt(0), cam.R) < 0 ? -1 : 1, 16);
      // the ends of the ruler named outside the front corners of the plate (rulerAt(−0.4) and rulerAt(4.4) lie at
      // x = ∓4.2 CELL), clear of the corner lines and of the amber ring a still draws round an end tick; on the dark
      // ground there they need no backing, whose taller box would not fit between the ruler and the legend. The ruler
      // falls to the right on the screen, so η = 1 stands 4 px higher to keep 3 px off the legend, and 26 px out to stay
      // below the right edge of the plate, which climbs from its corner at about 35°.
      sideTag('eta0', rulerAt(-0.4), 'η = 0', 'raw c-ik', -1, 16);
      sideTag('eta1', rulerAt(4.4), 'η = 1', 'raw c-ik', 1, 26, -4);
      if (s === 'unify') {
        if (side.eta < 1 - 1e-6) sideTag('arcs', add(domePt(OCT_AXIS, RD + 0.3), scale(cam.R, -0.42)), `56 · ρ<sub>ij</sub> ${side.exact ? '= ' + fstr(quo(minus(ONE, STOPS[side.k]), whole(8))) : approx((1 - side.eta) / 8, 3)}`, 'raw backed c-cy', -1, 10);
        if (side.eta > 1e-6) sideTag('lost', add(cellAt(0, 7), [0, 0, H0]), `${SG} ${side.exact ? '= ' + fstr(side.led.S) : approx(side.S, 3)}`, 'raw backed c-mg', 1, 10);
      } else {
        sideTag('floor', add(cellAt(0, 7), [0, 0, H0]), `${PQ} ≥ 1/8`, 'raw backed c-vi', 1, 10);
        sideTag('throat', add(T_C, scale(cam.R, -RT)), 'r ≥ 2M', 'raw backed c-vi', -1, 12);
        sideTag('core', add(T_C, [0, 0, 0.52 * cs(DOTTIE)]), 'θ* = cos θ*', 'raw backed c-cy', 1, 22);
        if (side.eta > 1e-6) sc.tag('streams', streamPt(2, 0.45), '7 + 1 = 8', 'raw backed c-vi', { occlude: false });
        sc.tag('reflux', streamPt(5, 1), '64 → 64', 'raw backed c-vi', { occlude: false, dy: -14 });
      }
    } else if (s === 'path') {
      const p = m.path;
      sideTag('past', P0, L('0 · 过去', '0 · past'), 'raw c-cy', -1, 12);
      sideTag('future', P1, L('1 · 未来', '1 · future'), 'raw c-am', 1, 12);
      sideTag('layer', arcPoint(p.nu, Math.atan2(cam.D[2], cam.D[1]), 0.5), p.exact ? `ν = ${STOP_TEXT[p.k]} · ${TD} = ${fstr(p.layer.X)}` : `ν ${approx(p.nu, 2)}`, 'raw backed c-cy', 1, 14);
      const here = funnelAt(layerR(p.layer), PHI_P);
      // gaps beyond 21 px: fitLabels keeps 3 px off the handle (30 px) and the still's ring box (36 px) round `here`
      sideTag('where', here, p.layer.rOver ? `r = ${fstr(p.layer.rOver)} r<sub>s</sub>` : 'r → ∞', 'raw backed c-am', -1, 22);
      sideTag('hor', add(FUN_C, [SF, 0, -DF * 4]), 'r = r<sub>s</sub>', 'raw backed c-vi', 1, 10);
      const v = fval(p.v);
      // the voucher stands on the lower side of the beam's forward half: the violet climb to r′ leaves `here` steeper,
      // above the beam, and the gap keeps the corner of the label some 7 px off the rising beam
      if (v > 0) sideTag('beam', add(here, scale(BEAM, 0.2 + 0.65 * v)), `[1, 1, 1] · v = ${fstr(p.v)}`, 'raw backed c-cy', 1, 22);
      const turn = turnAt(p);
      if (turn) sideTag('turn', turn, `r′ = ${fstr(p.lift.rOver)} r<sub>s</sub>`, 'raw backed c-vi', 1, 18);
    } else if (s === 'spin') {
      const sp = m.spin;
      // a prime names its pillar at the end that stands clear of the band and the lift: below the foot of a pillar in
      // front of the axis, above the crystal or the woven ring (crest PILLAR_Z[1] + 0.19) of a pillar behind it, whose
      // foot projects into the hole of the band and onto the helix
      PRIMES.forEach((p, i) => {
        const b = pillarAt(i);
        sc.tag('p' + i, add(b, [0, 0, dot(b, cam.D) > 0 ? PILLAR_Z[0] - 0.12 : PILLAR_Z[1] + 0.34]), String(p), 'raw c-ik', { occlude: false });
      });
      const base = mob(TAU * sp.t, 0);
      sideTag('sign', add(base, scale(mobNormal(TAU * sp.t), 0.5)), `(−1)<sup>n</sup> = ${sp.sign > 0 ? '+1' : '−1'}`, 'raw backed c-am', 1, 10);
      const front = pillarAt(1);
      sc.tag('reg', add(front, [0, 0, PILLAR_Z[1] + 0.62]), sp.sign < 0 ? `30030 · μ = ${int(FERMI.mu)}` : `2⁶ = 64 · μ = ${int(BOSE.mu)}`, `raw backed ${sp.sign < 0 ? 'c-vi' : 'c-cy'}`, { occlude: false });
    } else {
      const t = m.wheel.t;
      ROWS.forEach((_, k) => sc.tag('row' + k, outward(spokePt(k, t, RW)), String(k + 1), 'raw ' + (k === m.wheel.k ? 'c-am' : 'c-ik'), { occlude: false }));
      sideTag('waist', add([0, 0, 0], scale(cam.R, RT5 + 0.02)), 'κ* = 1/2', 'raw backed c-cy', 1, 8);
    }
  }
  /** Labels keep near their anchors and stay off the title, the buttons, the legend, the handle, each other and the
      marks `keep` lists as [x, y, half side] squares in stage pixels. */
  function fitLabels(keep = []) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('legend'), $('stageAct'), handle].filter((el) => !el.hidden && el.getClientRects().length).map((el) => el.getBoundingClientRect());
    for (const [x, y, h] of keep) occupied.push({ left: bounds.left + x - h, right: bounds.left + x + h, top: bounds.top + y - h, bottom: bounds.top + y + h });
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
  /** The world point of the amber handle for a rail value v. On card 5 the wheel turns with the rail, so the spoke is
      placed on the wheel as it stands at `wheel` (by default the live rail value). */
  function handleWorld(v, wheel = state.at.wheel) {
    switch (state.scene) {
      case 'unify':
      case 'horizon':
        return rulerAt(clamp(v, 0, 4));
      case 'path':
        return funnelAt(layerR(CAYLEY[clamp(Math.round(v), 0, 4)]), PHI_P);
      case 'spin':
        return helixAt(clamp(v, 0, 4));
      default:
        return spokePt(clamp(Math.round(v), 0, ROW_MAX), wheel, RW);
    }
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    sc.begin();
    if (state.scene === 'unify') drawDomeScene(m, m.unify);
    else if (state.scene === 'horizon') drawDomeScene(m, m.horizon);
    else if (state.scene === 'path') drawPath(m);
    else if (state.scene === 'spin') drawSpin(m);
    else drawWheel(m);
    // the rail value as continuous position: between stops of card 2 the clock stands on the nearer layer
    const here = state.scene === 'path' ? funnelAt(lerp(layerR(CAYLEY[m.path.k]), layerR(CAYLEY[Math.min(4, m.path.k + 1)]), m.path.f), PHI_P) : handleWorld(state.at[state.scene]);
    // the projection is orthographic, so a mark slid towards the viewer along cam.D keeps its screen point. On card 4 the
    // point sits in the hole of the Möbius band, whose front sheet lies some 0.8 nearer the viewer (the nearest pillar
    // some 1.6), and a still has no handle button over the point: there the dot and the ring stand 1.75 in front of it,
    // so that the band cannot cut them.
    const toward = TRV.still || state.scene === 'spin' ? 1.75 : 0.12;
    sc.bead(add(here, scale(cam.D, toward)), { color: P.amber, r: 6, key: 'current' });
    // a still has no handle button: an amber ring round the point takes its place
    if (TRV.still) sc.ring(add(here, scale(cam.D, toward + 0.05)), { color: P.amber, r: 11, normal: cam.D, key: 'stillHalo' });
    tags(m);
    sc.end();
    handle.hidden = TRV.still;
    const q = sc.p(here);
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    // no label covers the still's ring (outer radius 11 · 1.28 px) or the violet turning point of card 2 (r 6 px)
    const keep = TRV.still ? [[q[0], q[1], 18]] : [];
    const turn = state.scene === 'path' ? turnAt(m.path) : null;
    if (turn) keep.push([...sc.p(turn).slice(0, 2), 14]);
    fitLabels(keep);
  }

  /* ---------- the strip ---------- */
  const PAD = [46, 14, 10, 22];
  function drawPlot(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot');
    if (!cv.clientWidth || !cv.clientHeight) return;
    const s = state.scene,
      titleEl = $('plotTitle'),
      meta = $('plotMeta');
    const etaTicks = STOP_TEXT.map((x, k) => [k, x]);
    if (s === 'unify') {
      titleEl.textContent = L('纯度分账：对角 1/8 + 留下的相干 + 丢掉的那份 = 1', 'Purity ledger: diagonal 1/8 + kept coherence + lost share = 1');
      meta.textContent = `η = ${STOP_TEXT[m.unify.k]}`;
      const g = kit.plot(cv, { x: [-0.6, 4.6], y: [0, 1.1], pad: PAD });
      g.axes({ xTicks: etaTicks, yTicks: [[0, '0'], [0.125, '1/8'], [0.5, '1/2'], [1, '1']] });
      LEDGER.forEach((led, k) => {
        const on = k === m.unify.k,
          a = on ? 0.92 : 0.42,
          d = fval(led.diag),
          o = fval(led.off),
          l = fval(led.S);
        g.rect(k - 0.3, 0, k + 0.3, d, P.violet, { alpha: a });
        if (o > 0) g.rect(k - 0.3, d, k + 0.3, d + o, P.cyan, { alpha: a });
        if (l > 0) g.rect(k - 0.3, d + o, k + 0.3, d + o + l, P.magenta, { alpha: a });
      });
      g.hline(1, P.ink, { alpha: 0.6, dash: [4, 4] });
      g.vline(m.unify.t, P.amber, { width: 1.6 });
    } else if (s === 'path') {
      titleEl.textContent = L('凯莱圆上的五层与凭证的落点（横轴 R，纵轴钟速）', 'Five layers on the Cayley circle and where the voucher lands (R across, clock rate up)');
      meta.textContent = `ν = ${STOP_TEXT[m.path.k]} · v = ${fstr(m.path.v)}`;
      const g = kit.plot(cv, { x: [-0.08, 1.12], y: [-0.08, 1.12], pad: PAD });
      g.axes({ xTicks: [[0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] });
      g.line(sample(60, (u) => [sn((PI / 2) * u), cs((PI / 2) * u)]), P.ink, { width: 1.4, alpha: 0.8 });
      CAYLEY.forEach((ly, k) => g.dot(fval(ly.Y), fval(ly.X), P.cyan, k === m.path.k ? 3 : 4));
      const ly = m.path.layer,
        lift = m.path.lift;
      g.dot(fval(ly.Y), fval(ly.X), P.amber, 5);
      if (sign(m.path.v) > 0) {
        if (!lift.escape) {
          const a = fval(lift.a),
            R2 = Math.sqrt(1 - a * a);
          g.line([[fval(ly.Y), fval(ly.X)], [R2, a]], P.violet, { width: 1.4, dash: [4, 3] });
          g.dot(R2, a, P.violet, 4.5);
        } else g.arrow([fval(ly.Y), fval(ly.X)], [0, 1.08], { color: P.violet, width: 1.4 });
      }
    } else if (s === 'horizon') {
      titleEl.textContent = L('纯度与谱随 η：下限 1/8', 'Purity and spectrum against η: the floor 1/8');
      meta.textContent = `${STOP_TEXT[m.horizon.k]} · Tr ρ² = ${fstr(m.horizon.led.P)}`;
      const g = kit.plot(cv, { x: [-0.2, 4.2], y: [0, 1.08], pad: PAD });
      g.axes({ xTicks: etaTicks, yTicks: [[0, '0'], [0.125, '1/8'], [0.5, '1/2'], [1, '1']] });
      g.hline(0.125, P.violet, { width: 1.4, dash: [5, 4] });
      g.line(sample(80, (u) => [4 * u, pF(u)]), P.cyan, { width: 2 });
      g.line(sample(40, (u) => [4 * u, 1 - (7 * u) / 8]), P.cyan, { width: 1.2, dash: [3, 3], alpha: 0.8 });
      g.line(sample(40, (u) => [4 * u, u / 8]), P.violet, { width: 1.6 });
      LEDGER.forEach((led, k) => g.dot(k, fval(led.P), k === m.horizon.k ? P.amber : P.cyan, k === m.horizon.k ? 5 : 3.2));
      g.vline(m.horizon.t, P.amber, { width: 1.6 });
    } else if (s === 'spin') {
      titleEl.textContent = L('提升的符号随绕圈数：1 → −1 → 1', 'Sign of the lift against the turns: 1 → −1 → 1');
      meta.textContent = `n = ${m.spin.n} · ${m.spin.sign > 0 ? '+1' : '−1'}`;
      const g = kit.plot(cv, { x: [-0.2, 4.2], y: [-1.35, 1.35], pad: PAD });
      g.axes({ xTicks: range(5).map((k) => [k, String(k)]), yTicks: [[-1, '−1'], [0, '0'], [1, '+1']] });
      g.hline(0, P.ink, { alpha: 0.5 });
      g.line(sample(160, (u) => [4 * u, cs(4 * PI * u)]), P.ink, { width: 1.4 });
      range(5).forEach((k) => g.dot(k, k % 2 ? -1 : 1, k % 2 ? P.violet : P.cyan, 4));
      g.vline(m.spin.t, P.amber, { width: 1.6 });
      g.dot(m.spin.t, cs(PI * m.spin.t), P.amber, 4.5);
    } else {
      titleEl.textContent = L('九行各自的 Lean 锚点数（共 25 条）', 'Lean anchors of each of the nine rows (25 in all)');
      meta.textContent = `${m.wheel.k + 1}/9`;
      const g = kit.plot(cv, { x: [0.4, 9.6], y: [0, 4.8], pad: PAD });
      g.axes({ xTicks: ROWS.map((_, k) => [k + 1, String(k + 1)]), yTicks: [[0, '0'], [2, '2'], [4, '4']] });
      ROWS.forEach((r, k) => g.rect(k + 1 - 0.3, 0, k + 1 + 0.3, r.anchors.length, P.cyan, { alpha: k === m.wheel.k ? 0.92 : 0.4 }));
      g.vline(m.wheel.k + 1, P.amber, { width: 1.6 });
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  function readings(m) {
    const u = m.unify,
      led = u.led;
    put('roUnify', `η = ${STOP_TEXT[u.k]} · ρ<sub>ii</sub> = 1/8 · ρ<sub>ij</sub> = ${fstr(quo(minus(ONE, STOPS[u.k]), whole(8)))} · ${PQ} = ${fstr(led.diag)} + ${fstr(led.off)} = ${fstr(led.P)} · ${SG} = ${fstr(led.S)} · Σ = ${fstr(led.sum)} · ${TD} = ${fstr(u.clock.X)} · θ* ${approx(DOTTIE, 4)} ${approx((DOTTIE * 180) / PI, 2)}° · κ* = 1/2`);
    const p = m.path,
      ly = p.layer,
      lift = p.lift;
    const fate = sign(p.v) === 0 ? L('不动', 'at rest') : lift.escape ? `${L('逃逸', 'escape')}, (E − m)/m = ${fstr(lift.left)}` : `r′/r<sub>s</sub> = ${both(lift.rOver, 3)}`;
    put('roPath', `ν = ${STOP_TEXT[p.k]} · ${TD} = ${fstr(ly.X)} · R = ${fstr(ly.Y)} · ${TD}² + R² = ${fstr(ly.sum)} · r/r<sub>s</sub> ${ly.rOver ? '= ' + fstr(ly.rOver) : '= ∞'} · v = ${fstr(p.v)} · ${TD} + v = ${fstr(lift.a)} · ${fate}`);
    const h = m.horizon,
      hl = h.led;
    put('roHorizon', `η = ${STOP_TEXT[h.k]} · λ = ${fstr(hl.lam[0])} ×1, ${fstr(hl.lam[1])} ×7 · Σλ² = ${fstr(hl.spec2)} · ${PQ} − 1/8 = ${fstr(minus(hl.P, EPS_SELF))} · r/(2M) = ${kit.fix(BRIDGE[0].x, 4)} ${L('在 X = 0', 'at X = 0')} · 64 → 64: ${GENS[1].positive}/64 detGram3 &gt; 0, det₃ ${GENS[1].polarity < 0 ? '&lt; 0' : '&gt; 0'}`);
    const s = m.spin;
    put('roSpin', `n = ${s.n} · (−1)<sup>n</sup> = ${s.sign > 0 ? '+1' : '−1'} · Ψ ${s.sign > 0 ? '+' : '−'} Ψ = ${s.amp ? '2Ψ' : '0'} · Ψ<sub>0</sub> = 4: 4 ${s.sign > 0 ? '+' : '−'} 4 = ${s.sign > 0 ? 8 : 0} · ${s.sign < 0 ? `30030 = 2·3·5·7·11·13, μ = ${int(FERMI.mu)}` : `2⁶ = 64, μ(64) = ${int(BOSE.mu)}`} · ${L('费米态', 'fermionic states')} ${FERMI.states} (Σμ = ${PRIMON.sum}) · ${L('六份玻色态', 'bosonic states of six')} C(11, 6) = ${BOSE.states}`);
    const r = m.wheel.row;
    put('roWheel', `${m.wheel.k + 1} · GR ${L(...r.gr)} · QM ${L(...r.qm)} · Ω ${L(...r.om)} · ${r.inv()} · ${r.anchors.join(', ')}`);
    const key = {
      unify: () => [`${PQ} + ${SG} = ${fstr(led.sum)}`, `${fstr(led.P)} + ${fstr(led.S)}`],
      path: () => [`${TD}² + R² = ${fstr(ly.sum)}`, `${sqs(ly.X)} + ${sqs(ly.Y)}`],
      horizon: () => [`${PQ} = ${fstr(hl.P)}`, h.k === 4 ? L('= ε<sub>self</sub>，八维的下限', '= ε<sub>self</sub>, the floor in eight dimensions') : L(`离下限还有 ${fstr(minus(hl.P, EPS_SELF))}`, `${fstr(minus(hl.P, EPS_SELF))} above the floor`)],
      spin: () => [s.sign > 0 ? 'Ψ + Ψ = 2Ψ' : 'Ψ − Ψ = 0', `${s.sign > 0 ? L('玻色：同一模式可以挤', 'bosons: one mode may be shared') : L('费米：一个模式只放一份', 'fermions: one quantum per mode')} · Ψ<sub>0</sub> = 4: 4 ${s.sign > 0 ? '+ 4 = 8' : '− 4 = 0'}`],
      wheel: () => [r.inv().split(' · ')[0], L(...r.name)]
    }[state.scene]();
    put('roKey', key[0]);
    put('roKeySub', ' · ' + key[1]);
    put('roNote', L(`${L(...SCENE_NAME[state.scene][state.lens])}：读数由页面用整数与分数现算；θ*、桥的 r/(2M) 与画面的小数是浮点。`, `${L(...SCENE_NAME[state.scene][state.lens])}: readings computed by the page in integers and fractions; θ*, r/(2M) of the bridge and the decimals of the picture are floating point.`));
    // the dials of the cards follow the state
    etaChips.set(String(Math.round(state.at.unify)), true);
    nuChips.set(String(Math.round(state.at.path)), true);
    voucherChips.set(String(state.voucher), true);
    horizonChips.set(String(Math.round(state.at.horizon)), true);
    passChips.set(String(Math.round(state.at.spin)), true);
    spokeChips.set(String(Math.round(state.at.wheel)), true);
    $('hint').textContent =
      state.scene === 'wheel'
        ? L('拖琥珀手柄转到另一行 · 拖空白处转视角 · 空格播放', 'drag the amber handle to another row · drag empty space to orbit · Space plays')
        : L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      unify: `Tr ρ² = Σρ<sub>ii</sub>² + Σ<sub>i≠j</sub>ρ<sub>ij</sub>² = 1/8 + (7/8)(1 − η)² · ${SG} = 1 − Σλ² · ${TD} = (1 − η²)/(1 + η²)`,
      path: `${TD} = (1 − ν²)/(1 + ν²) · R = 2ν/(1 + ν²) · r = r<sub>s</sub>/R² · √(1 − r<sub>s</sub>/r′) = ${TD} + v`,
      horizon: 'λ = 1 − 7η/8, η/8 (×7) · Tr ρ² ≥ 1/8 · r ≥ 2M',
      spin: 'Ψ + (−1)<sup>n</sup>Ψ · Σ<sub>d | 30030</sub> μ(d) = 0',
      wheel: ROWS[m.wheel.k].inv()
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
    rate: RAILS.unify.rate,
    step: 1,
    max: RAILS.unify.max,
    t: STILL.unify,
    format: (t) => {
      const v = settled(t),
        { k, f } = split2(v);
      switch (state.scene) {
        case 'unify':
        case 'horizon':
          return f > 0 ? `η ${STOP_TEXT[k]} → ${STOP_TEXT[Math.min(k + 1, 4)]}` : `η = ${STOP_TEXT[Math.min(k, 4)]}`;
        case 'path':
          return f > 0 ? `ν ${STOP_TEXT[k]} → ${STOP_TEXT[Math.min(k + 1, 4)]}` : `ν = ${STOP_TEXT[Math.min(k, 4)]}`;
        case 'spin':
          return f > 0 ? `n ${approx(v, 2)}` : `n = ${Math.min(k, 4)}`;
        default:
          return f > 0 ? `${L('行', 'row')} ${k + 1} → ${k + 2}` : `${L('行', 'row')} ${Math.min(k, ROW_MAX) + 1}`;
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
     leaves; the first touch of the reader ends this for good. The whole lab embedded without a card (?embed=1 alone)
     parks on its still like the full page */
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
  const etaChips = kit.chips($('etaChips'), 'eta', (v) => steer('unify', () => clock.set(Number(v))));
  const nuChips = kit.chips($('nuChips'), 'nu', (v) => steer('path', () => clock.set(Number(v))));
  const voucherChips = kit.chips($('voucherChips'), 'voucher', (v) => steer('path', () => (state.voucher = Number(v))));
  const horizonChips = kit.chips($('horizonChips'), 'heta', (v) => steer('horizon', () => clock.set(Number(v))));
  const passChips = kit.chips($('passChips'), 'pass', (v) => steer('spin', () => clock.set(Number(v))));
  const spokeChips = kit.chips($('spokeChips'), 'spoke', (v) => steer('wheel', () => clock.set(Number(v))));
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
  /* Card 5: the wheel turns as the rail moves, so a drag compares the pointer with the nine spokes where they stood when
     the drag began (dragBase); measured against the turning wheel, the nearest spoke would keep running away */
  let dragBase = null;
  handle.onpointerdown = (ev) => {
    if (ev.button !== 0 || TRV.still) return;
    ev.preventDefault();
    leave();
    dragging = ev.pointerId;
    dragBase = state.at.wheel;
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
    const base = dragBase == null ? state.at.wheel : dragBase;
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
    ledger: LEDGER.map((l) => ({ eta: fstr(l.eta), P: fstr(l.P), diag: fstr(l.diag), off: fstr(l.off), lost: fstr(l.lost), S: fstr(l.S), sum: fstr(l.sum), spec2: fstr(l.spec2), lam: l.lam.map(fstr), eigOk: l.eigOk, match: l.match, trace: fstr(l.trace) })),
    cayley: CAYLEY.map((c) => ({ nu: fstr(c.nu), X: fstr(c.X), Y: fstr(c.Y), sum: fstr(c.sum), rOver: c.rOver ? fstr(c.rOver) : null })),
    vouchers: VOUCHERS.map((v) => {
      const l = liftOf(CAYLEY[2], v);
      return { v: fstr(v), a: fstr(l.a), escape: l.escape, rOver: l.rOver ? fstr(l.rOver) : null, left: l.left ? fstr(l.left) : null };
    }),
    firewall: { P: fstr(LEDGER[4].P), floor: fstr(EPS_SELF), lam: LEDGER[4].lam.map(fstr), gens: GENS.map((g) => ({ g: g.g, positive: g.positive, count: g.count, polarity: g.polarity })) },
    bridge: BRIDGE,
    primon: { ...PRIMON, fermi: { register: String(FERMI.register), mu: FERMI.mu, states: String(FERMI.states) }, bose: { register: String(BOSE.register), mu: BOSE.mu, states: String(BOSE.states) } },
    rows: ROWS.map((r) => ({ key: r.key, anchors: r.anchors.slice() })),
    triad: fstr(TRIAD),
    bell: BELL.map(fstr),
    hurwitz: HURWITZ,
    d2d1: D2D1,
    graviton: GRAV,
    jet: { kappa1: JET.kappa1.map(fstr), cube: JET.cube.map(fstr) },
    fractran: { halt: String(FRAC.halt), later: String(FRAC.later) },
    iso: { A: fstr(ISO.A), inv: fstr(ISO.inv) },
    antipode: fstr(ANTIPODE),
    dottie: DOTTIE
  };
  const NUMBERS = {
    purity: () => BENCH.ledger.map((l) => `η = ${l.eta}: ${l.diag} + ${l.off} = ${l.P}${l.match && l.eigOk ? ` = Σλ²` : L('（与谱不符）', ' (does not match the spectrum)')}, ${PQ} + ${SG} = ${l.P} + ${l.S} = ${l.sum}`).join(L('；', '; ')),
    cayley: () => BENCH.cayley.map((c) => `ν = ${c.nu}: (${c.X})² + (${c.Y})² = ${c.sum}, r/r<sub>s</sub> = ${c.rOver || '∞'}`).join(L('；', '; ')),
    voucher: () => BENCH.vouchers.map((v) => `v = ${v.v}: ${TD} + v = ${v.a}, ${v.v === '0' ? L('不动', 'at rest') : v.escape ? `${L('逃逸', 'escape')}, (E − m)/m = ${v.left}` : `r′/r<sub>s</sub> = ${v.rOver}`}`).join(L('；', '; ')),
    firewall: () => `η = 1: λ = ${BENCH.firewall.lam.join(', ')} ×7, Tr ρ² = ${BENCH.firewall.P} = ε<sub>self</sub>; ${BENCH.firewall.gens.map((g) => `Gen ${g.g}: ${g.positive}/${g.count} detGram3 &gt; 0, det₃ ${g.polarity > 0 ? '&gt; 0' : '&lt; 0'}`).join(', ')}`,
    bridge: () => BENCH.bridge.map((b) => `X = ${b.X}: ${approx(b.x, 4)}`).join(', '),
    primon: () => `${L('30030 的无平方因子因数', 'squarefree divisors of 30030')} ${BENCH.primon.count}${L('，μ = +1 与 −1 各', ', μ = +1 and −1 on')} ${BENCH.primon.even}${L(' 与 ', ' and ')}${BENCH.primon.odd}${L('，', ', ')}Σμ(d) = ${BENCH.primon.sum}; μ(30030) = ${int(BENCH.primon.fermi.mu)}, μ(64) = ${int(BENCH.primon.bose.mu)}, C(11, 6) = ${BENCH.primon.bose.states}`,
    rows: () => ROWS.map((r, k) => `${k + 1}: ${r.inv()}`).join(L('；', '; '))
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
    get state() {
      const m = calc();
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
        voucher: state.voucher,
        unify: { eta: STOPS[m.unify.k], P: m.unify.led.P, S: m.unify.led.S, sum: m.unify.led.sum, diag: m.unify.led.diag, off: m.unify.led.off, rate: m.unify.clock.X, exact: m.unify.exact },
        path: { nu: STOPS[m.path.k], rate: m.path.layer.X, R: m.path.layer.Y, sum: m.path.layer.sum, rOver: m.path.layer.rOver, v: m.path.v, a: m.path.lift.a, rLift: m.path.lift.rOver, escape: m.path.lift.escape, left: m.path.lift.left },
        horizon: { eta: STOPS[m.horizon.k], P: m.horizon.led.P, lam: m.horizon.led.lam, floor: EPS_SELF, aboveFloor: minus(m.horizon.led.P, EPS_SELF) },
        spin: { n: m.spin.n, t: m.spin.t, sign: m.spin.sign, amp: m.spin.amp, register: m.spin.reg.register, mu: m.spin.reg.mu, states: m.spin.reg.states },
        wheel: { row: m.wheel.k + 1, key: m.wheel.row.key, anchors: m.wheel.row.anchors, inv: m.wheel.row.inv() },
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    /** The mathematics of the page, without touching it. */
    ledger: () => plain(LEDGER.map(({ eta, P, diag, off, lost, S, sum, lam, spec2, eigOk, match, trace }) => ({ eta, P, diag, off, lost, S, sum, lam, spec2, eigOk, match, trace }))),
    rho: (k = 2) => plain(rhoOf(STOPS[clamp(k, 0, 4)])),
    cayley: () => plain(CAYLEY),
    lift: (k = 2, v = 1) => plain(liftOf(CAYLEY[clamp(k, 0, 4)], VOUCHERS[clamp(v, 0, 3)])),
    generations: () => plain(GENS),
    bridge: () => BRIDGE.map((b) => ({ ...b })),
    primon: () => plain({ ...PRIMON, fermi: FERMI, bose: BOSE }),
    rows: () => ROWS.map((r) => ({ key: r.key, inv: r.inv(), anchors: r.anchors.slice() })),
    presets: plain(PRESETS),
    bench: () => plain(BENCH),
    setPreset: (id) => cards.pick(id),
    setLens: (v) => setLens(v),
    /** Viewport coordinates of the amber handle at the rail value v, for drag targets. */
    dragTarget: (v) => viewport(handleWorld(v))
  });
  window.__GR_QM_UNIFY__ = PROBE;
  window.__viz = PROBE;
  window.TRV_THUMB = () => {
    cards.pick(DEFAULT);
    clock.pause();
    clock.set(STILL.unify);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
