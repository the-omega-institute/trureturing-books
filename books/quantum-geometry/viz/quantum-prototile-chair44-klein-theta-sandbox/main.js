/* OMEGA//Q-PROTOTILE · 基本量子时空原胞 Q_Ω · The fundamental quantum spacetime prototile Q_Ω (Chapter 30, §30.12)
   World (kit.solid): z up. One exact core, the density matrix of a real state ψ of eight slots,
   ρ = ψ ψ^T / ‖ψ‖², read by five scenes, one per card:
     socket  ρ as an 8 × 8 bar-prism matrix (56 off-diagonal prisms cyan, 8 diagonal prisms violet) beside the Chair44
             heptacube of a 4 × 4 × 4 grid: the 56 cells of its seven outer subcubes and the 8 cells of the hollowed
             [1,1,1] corner socket; the cube in a cell has a volume proportional to |ρ_ij|;
     pinch   D_η ρ = (1 − η) ρ + η Φρ on the 64 cells of three midpoint splits of the octant, whose base-4 address of
             three digits is read as the six bits of a matrix position (4³ = 8²): the off-diagonal prisms and 28
             bridges shrink by 1 − η while the diagonal prisms keep the trace at 1;
     throat  the figure-eight immersion of the Klein bottle as a throat: p passes turn the spinor frame by p·180° of the
             lift, so the sign is (−1)^p; two packets fuse (5 + 5 = 10) or cancel (5 − 5 = 0), and k packets pile into
             one prime register (bosons) or fill the registers 2, 3, 5, 7, 11, 13 one by one (fermions);
     lift    the parent Superchair44 around the child Chair44 along [1,1,1] (MODEL): load μ = 2/5, clock rate
             (1 − μ)/(1 + μ) = 3/7, pull λΛ with Λ = 2κ* = 1, net force F = λΛ − μ moves the child along the axis;
     audit   Φ as an orthogonal projection (the right triangle of the Hilbert–Schmidt split), Φ∘Φ = Φ, the Bell squares
             S² = 4 and (2√2)² = 8, and the ring of the five components of Q_Ω.
   The rail is the slot, η, the number of packets, λ or the component. Fractions are pairs of big integers [p, q], q > 0;
   a number is printed after = only when the printed decimal is the value, after ≈ when it rounds it. The drawing uses
   floating point; the readings use integers and fractions. Read-only probe: window.__Q_PROTOTILE__ (also window.__viz). */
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
  const fabs = (q) => (q[0] < 0n ? [-q[0], q[1]] : q);
  const sumQ = (list) => list.reduce((s, q) => plus(s, q), ZERO);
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
  const sgnQ = (q) => (sign(q) > 0 ? '+' : '') + fstr(q);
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

  /* ---------- the core: ψ ↦ ρ = ψψ^T/‖ψ‖², exactly ---------- */
  const STATES = [
    { key: 'lead', psi: [2, 1, 1, 1, 1, 1, 1, 0] },
    { key: 'flat', psi: [1, 1, 1, 1, 1, 1, 1, 1] },
    { key: 'basis', psi: [1, 0, 0, 0, 0, 0, 0, 0] }
  ];
  const psiText = (psi) => `[${psi.join(',')}]`;
  const offOf = (rho) => range(8).flatMap((i) => range(8).filter((j) => j !== i).map((j) => ({ i, j, q: rho[i][j] })));
  function density(psi) {
    const v = psi.map(BigInt),
      n2 = v.reduce((s, x) => s + x * x, 0n),
      d4 = v.reduce((s, x) => s + x ** 4n, 0n),
      s1 = v.reduce((s, x) => s + x, 0n);
    const rho = range(8).map((i) => range(8).map((j) => frac(v[i] * v[j], n2)));
    const diag = range(8).map((i) => rho[i][i]),
      off = offOf(rho);
    const pDiag = sumQ(diag.map((q) => times(q, q))),
      pOff = sumQ(off.map((e) => times(e.q, e.q)));
    return {
      psi,
      n2,
      d4,
      s1,
      rho,
      diag,
      off,
      trace: sumQ(diag),
      coh: sumQ(off.map((e) => fabs(e.q))),
      pDiag,
      pOff,
      purity: plus(pDiag, pOff),
      // the closed forms of the manual derivation, checked against the sums above in the bench
      cohClosed: frac(s1 * s1 - n2, n2),
      pDiagClosed: frac(d4, n2 * n2),
      active: off.filter((e) => sign(e.q) !== 0).length,
      filled: diag.filter((q) => sign(q) !== 0).length,
      rowCoh: range(8).map((i) => sumQ(range(8).filter((j) => j !== i).map((j) => fabs(rho[i][j])))),
      maxOff: Math.max(0, ...off.map((e) => fval(fabs(e.q)))),
      maxDiag: Math.max(...diag.map(fval))
    };
  }
  const DENS = STATES.map((s) => density(s.psi));

  /* ---------- card 2: D_η = (1 − η) id + η Φ, exactly ---------- */
  const ETAS = [whole(0), frac(1n, 4n), frac(1n, 2n), frac(3n, 4n), whole(1)];
  const ETA_TEXT = ETAS.map(fstr);
  /** Φ: the off-diagonal entries set to zero (the unread pinching of the eight basis projections). */
  const pinchMap = (rho) => rho.map((row, i) => row.map((q, j) => (i === j ? q : ZERO)));
  /** D_η ρ = (1 − η) ρ + η Φρ. */
  const applyD = (rho, eta) => rho.map((row, i) => row.map((q, j) => (i === j ? q : times(minus(ONE, eta), q))));
  const sameMat = (A, Bm) => A.every((row, i) => row.every((q, j) => cmp(q, Bm[i][j]) === 0));
  function decohere(D, eta) {
    const rho = applyD(D.rho, eta),
      off = offOf(rho),
      offMass = sumQ(off.map((e) => times(e.q, e.q))),
      phi = pinchMap(rho);
    return {
      eta,
      keep: minus(ONE, eta),
      rho,
      trace: sumQ(range(8).map((i) => rho[i][i])),
      coh: sumQ(off.map((e) => fabs(e.q))),
      offMass,
      purity: plus(D.pDiag, offMass),
      // Φ(Φρ_η) = Φρ_η = Φρ: the projection is idempotent and does not see η
      idem: sameMat(pinchMap(phi), phi) && sameMat(phi, pinchMap(D.rho))
    };
  }
  const PINCH = DENS.map((D) => ETAS.map((eta) => decohere(D, eta)));
  /** D_a ∘ D_b = D_{1 − (1 − a)(1 − b)}, checked exactly on the first state for a = 1/4, b = 1/2. */
  const COMPOSE = (() => {
    const a = ETAS[1],
      b = ETAS[2],
      c = minus(ONE, times(minus(ONE, a), minus(ONE, b)));
    return { a, b, c, holds: sameMat(applyD(applyD(DENS[0].rho, a), b), applyD(DENS[0].rho, c)) };
  })();

  /* ---------- the octant at L = 3: 64 cells of three midpoint splits, in exact integers ---------- */
  const vadd = (a, b) => a.map((x, i) => x + b[i]);
  const splitTri = ([a, b, c]) => {
    const ab = vadd(a, b),
      bc = vadd(b, c),
      ca = vadd(c, a);
    return [
      [a, ab, ca],
      [ab, b, bc],
      [ca, bc, c],
      [ab, bc, ca]
    ];
  };
  const bn2 = (v) => v.reduce((s, x) => s + x * x, 0n);
  const det3 = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  const CELLS = (() => {
    let level = [{ tri: [[1n, 0n, 0n], [0n, 1n, 0n], [0n, 0n, 1n]], addr: 0 }];
    for (let l = 0; l < 3; l++) level = level.flatMap((c) => splitTri(c.tri).map((tri, d) => ({ tri, addr: 4 * c.addr + d })));
    return level
      .sort((x, y) => x.addr - y.addr)
      .map((c) => {
        const det = det3(...c.tri);
        // the Gram determinant of the three unit directions: det²/(‖a‖²‖b‖²‖c‖²)
        return { ...c, i: c.addr >> 3, j: c.addr & 7, digits: [c.addr >> 4, (c.addr >> 2) & 3, c.addr & 3], det, gram: frac(det * det, c.tri.map(bn2).reduce((p, x) => p * x, 1n)) };
      });
  })();
  const DET_CLASSES = (() => {
    const m = new Map();
    for (const c of CELLS) m.set(String(c.det), (m.get(String(c.det)) || 0) + 1);
    return [...m.entries()].sort((a, b) => Number(a[0]) - Number(b[0]));
  })();

  /* ---------- card 1: the Chair44 heptacube in a 4 × 4 × 4 grid ---------- */
  const CARRIER = [],
    SOCKET = [];
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) (x >= 2 && y >= 2 && z >= 2 ? SOCKET : CARRIER).push([x, y, z]);
  /** The seven outer subcubes and how many carrier cells each holds. */
  const SUBCUBES = (() => {
    const m = new Map();
    for (const c of CARRIER) {
      const k = c.map((x) => x >> 1).join('');
      m.set(k, (m.get(k) || 0) + 1);
    }
    return [...m.entries()];
  })();

  /* ---------- card 3: parity and prime registers ---------- */
  const PRIMES = [2n, 3n, 5n, 7n, 11n, 13n],
    AMP = 5n,
    PACKETS = 6;
  /** k packets after p passes each: a boson (+1) joins register 2 (5 + 5 = 10); a fermion (−1) cancels in every occupied
      register (5 − 5 = 0) and lands in the first empty one. n = Π p^e is the register state. */
  function registers(k, p) {
    const s = p % 2 ? -1n : 1n,
      exps = PRIMES.map(() => 0),
      steps = [];
    let n = 1n;
    for (let m = 0; m < k; m++) {
      let r = 0;
      const cancelled = [];
      if (s < 0n)
        while (exps[r] > 0) {
          cancelled.push(PRIMES[r]);
          r++;
        }
      exps[r] += 1;
      n *= PRIMES[r];
      steps.push({ q: PRIMES[r], n, r, cancelled });
    }
    return { p, s, fermion: s < 0n, k, n, exps, steps, pair: AMP + s * AMP, squarefree: exps.every((e) => e <= 1), turn: 360 * p };
  }
  const PRIMORIAL = PRIMES.reduce((a, b) => a * b, 1n);

  /* ---------- card 4: the lift ledger (MODEL) ---------- */
  const MU = frac(2n, 5n),
    KSTAR = frac(1n, 2n),
    LAMBDA_ROOT = times(whole(2), KSTAR),
    CLOCK_RATE = quo(minus(ONE, MU), plus(ONE, MU));
  /** Each stop of λ: the pull λΛ, the net force F = λΛ − μ and the root step Δτ_root(θ*) = μ + λΛ (§30.12). */
  const LIFTS = range(6).map((k) => {
    const lam = frac(BigInt(k), 5n),
      pull = times(lam, LAMBDA_ROOT);
    return { k, lam, pull, F: minus(pull, MU), tauRoot: plus(MU, pull) };
  });
  /** The elevation of [1, 1, 1] above a coordinate plane: sin² = 1/3, about 35.26°. */
  const ELEV = (Math.asin(1 / Math.sqrt(3)) * 180) / PI;
  /** κ at [1 : 1] and its spread: κ(1, 1) = 1/(1 + 1) and spread = 1 − κ, both 1/2. */
  const KAPPA11 = frac(1n, 2n),
    SPREAD11 = frac(1n, 2n);
  /** The cosine fixed point θ* (floating point) and the Lean bound |cos^[n+2] 0 − θ| ≤ (sin 1)^n (1 − θ), n = 0 … 20. */
  const DOTTIE = (() => {
    let x = 1;
    for (let n = 0; n < 400; n++) x = cs(x);
    const it = [0];
    for (let n = 0; n < 24; n++) it.push(cs(it[n]));
    const ok = range(21).every((n) => abs(it[n + 2] - x) <= sn(1) ** n * (1 - x) + 1e-15);
    return { theta: x, deg: (x * 180) / PI, ok };
  })();

  /* ---------- card 5: the Bell calibration in ℚ(√2) and the five components ---------- */
  const r2add = ([a, b], [c, d]) => [plus(a, c), plus(b, d)];
  const r2mul = ([a, b], [c, d]) => [plus(times(a, c), times(whole(2), times(b, d))), plus(times(a, d), times(b, c))];
  const SQRT2 = [ZERO, ONE],
    BELL = r2add(SQRT2, SQRT2),
    BELL_SQ = r2mul(BELL, BELL);
  /** Every deterministic assignment a₀, a₁, b₀, b₁ ∈ {±1}: S = a₀b₀ + a₀b₁ + a₁b₀ − a₁b₁. */
  const CLASSICAL = (() => {
    const vals = range(16).map((m) => {
      const [a0, a1, b0, b1] = range(4).map((b) => ((m >> b) & 1 ? -1n : 1n));
      return a0 * b0 + a0 * b1 + a1 * b0 - a1 * b1;
    });
    return { vals, max: vals.reduce((x, S) => (S * S > x ? S * S : x), 0n), all: vals.every((S) => S * S === 4n) };
  })();
  /** detGram3(a, b, c) = 1 + 2·bargmann3 − κ(a, b) − κ(b, c) − κ(c, a) for integer quaternions (as in the Lean boxes). */
  const qdot = (a, b) => a.reduce((s, x, i) => s + BigInt(x) * BigInt(b[i]), 0n),
    kq = (a, b) => frac(qdot(a, b) ** 2n, qdot(a, a) * qdot(b, b));
  const detGram3 = (a, b, c) => minus(minus(minus(plus(ONE, times(whole(2), frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qdot(a, a) * qdot(b, b) * qdot(c, c)))), kq(a, b)), kq(b, c)), kq(c, a));
  const TRIAD = detGram3([1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 1, 0]);
  const r2str = ([a, b]) => (sign(b) === 0 ? fstr(a) : `${sign(a) === 0 ? '' : fstr(a) + ' + '}${fstr(b)}√2`);

  /* ---------- state, rails and cards ---------- */
  const SCENES = ['socket', 'pinch', 'throat', 'lift', 'audit'];
  const RAILS = {
    socket: { max: 7, rate: 2.2 },
    pinch: { max: 4, rate: 1.1 },
    throat: { max: PACKETS, rate: 0.85 },
    lift: { max: 5, rate: 1.2 },
    audit: { max: 4, rate: 1.1 }
  };
  const STILL = { socket: 0, pinch: 4, throat: PACKETS, lift: 3, audit: 4 };
  const FRESH = () => ({ psi: 0, passes: 1 });
  const state = { scene: 'socket', at: { ...STILL }, ...FRESH(), lens: 0, cam: 'panorama' };
  const PRESETS = {
    'chair44-density-matrix-56-plus-8-anatomy': { scene: 'socket', cam: 'panorama', still: STILL.socket },
    'decoherence-pinching-octant-64-cell-lock': { scene: 'pinch', cam: 'panorama', still: STILL.pinch },
    'klein-throat-parity-boson-fermion-split': { scene: 'throat', cam: 'panorama', still: STILL.throat },
    'theta-star-supertile-antigravity-lift': { scene: 'lift', cam: 'panorama', still: STILL.lift },
    'attention-projector-and-bell-tsirelson-audit': { scene: 'audit', cam: 'panorama', still: STILL.audit }
  };
  const DEFAULT = 'chair44-density-matrix-56-plus-8-anatomy';
  /** The whole part and the rest of a rail value. */
  function split2(t) {
    const k = Math.floor(t + 1e-9);
    return { k, f: t - k < 1e-9 ? 0 : t - k };
  }
  /** The five components of Q_Ω and their exact invariants (m: the computed state). */
  const COMPONENTS = [
    { key: 'socket', name: ['Chair44 套座', 'Chair44 socket'], inv: () => '64 = 56 + 8', value: () => frac(56n, 64n) },
    { key: 'pinch', name: ['退相干锁', 'decoherence lock'], inv: (m) => `Tr ρ<sub>η</sub> = ${fstr(m.pinch.cur.trace)}`, value: (m) => m.pinch.cur.trace },
    { key: 'parity', name: ['克莱因喉宇称', 'Klein throat parity'], inv: (m) => `5 ${m.throat.R.s > 0n ? '+' : '−'} 5 = ${int(m.throat.R.pair)}`, value: (m) => frac(babs(m.throat.R.pair), 10n) },
    { key: 'lift', name: ['θ* 超砖升力', 'θ* supertile lift'], inv: (m) => `F = ${sgnQ(m.lift.L.F)}`, value: (m) => m.lift.L.F },
    { key: 'attention', name: ['注意力投影与贝尔校准', 'attention projector and Bell calibration'], inv: () => `Π² = Π · (2√2)² = ${r2str(BELL_SQ)}`, value: () => quo(BELL_SQ[0], whole(CLASSICAL.max)) }
  ];
  function compute(s) {
    const D = DENS[s.psi];
    const slot = clamp(Math.round(s.at.socket), 0, 7);
    const pt = s.at.pinch,
      pk = clamp(Math.round(pt), 0, 4);
    const tv = split2(s.at.throat),
      tk = Math.min(tv.k, PACKETS),
      tf = tk >= PACKETS ? 0 : tv.f;
    const lt = s.at.lift,
      lk = clamp(Math.round(lt), 0, 5);
    const ak = clamp(Math.round(s.at.audit), 0, 4);
    return {
      D,
      socket: { t: s.at.socket, slot },
      pinch: { t: pt, k: pk, exact: abs(pt - pk) < 1e-9, eta: pt / 4, keep: 1 - pt / 4, cur: PINCH[s.psi][pk] },
      throat: { t: s.at.throat, k: tk, f: tf, R: registers(tk, s.passes), next: registers(Math.min(tk + 1, PACKETS), s.passes), p: s.passes },
      lift: { t: lt, k: lk, exact: abs(lt - lk) < 1e-9, lam: lt / 5, F: (lt / 5) * fval(LAMBDA_ROOT) - fval(MU), tauRoot: fval(MU) + (lt / 5) * fval(LAMBDA_ROOT), L: LIFTS[lk] },
      audit: { t: s.at.audit, k: ak }
    };
  }
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    socket: { panorama: [-0.58, 0.62], side: [-0.58, 0.2], above: [-0.58, 1.22] },
    pinch: { panorama: [-0.62, 0.92], side: [-0.62, 0.36], above: [-0.62, 1.38] },
    throat: { panorama: [-0.22, 0.72], side: [-0.22, 0.3], above: [-0.22, 1.3] },
    lift: { panorama: [-0.68, 0.45], side: [-0.68, 0.12], above: [-0.68, 1.1] },
    audit: { panorama: [-0.5, 0.52], side: [-0.5, 0.18], above: [-0.5, 1.2] }
  };
  const camFor = (scene, name) => [...(CAMS[scene][name] || CAMS[scene].panorama), 1];
  const START = camFor('socket', 'panorama');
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
    const e1 = unit(cross(n, Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])),
      e2 = cross(n, e1);
    return tube(key, sample(64, (t) => {
      const a = TAU * lerp(from, to, t);
      return add(c, add(scale(e1, r * cs(a)), scale(e2, r * sn(a))));
    }), color, w, alpha, glow);
  };
  const surf = (key, f, s, alpha = 1) => alpha > 0.01 && sc.surface(alpha < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: alpha < 0.99 ? alpha : s.alpha == null ? 1 : s.alpha, occlude: alpha >= 0.99 && s.occlude !== false });
  const solid = (key, mesh, s, alpha = 1) => alpha > 0.01 && mesh.faces.length && sc.poly(alpha < 0.99 ? key + '~' : key, mesh, { edges: P.ink, pick: false, ...s, alpha, occlude: alpha >= 0.99 });
  /* the lens weights: the exact reading brightens the matrix and the ledgers, the MODEL reading the socket and the throat */
  const weight = () => (state.lens ? { exact: 0.62, model: 1 } : { exact: 1, model: 0.7 });
  /** An axis-aligned box from lo to hi. */
  const boxMesh = (lo, hi) => {
    const [x0, y0, z0] = lo,
      [x1, y1, z1] = hi;
    return {
      vertices: [
        [x0, y0, z0],
        [x1, y0, z0],
        [x1, y1, z0],
        [x0, y1, z0],
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1]
      ],
      faces: [
        [0, 3, 2, 1],
        [4, 5, 6, 7],
        [0, 1, 5, 4],
        [1, 2, 6, 5],
        [2, 3, 7, 6],
        [3, 0, 4, 7]
      ]
    };
  };
  const cubeAt = (c, h) => boxMesh(sub(c, [h, h, h]), add(c, [h, h, h]));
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

  /* ---------- card 1: the heptacube socket and the bar-prism matrix ---------- */
  const CS = 0.2,
    HC = [-0.75, -0.05, 0.55];
  /* the heptacube's own grid [0, 4]³ placed in the world turned by −90° about z, so that its hollowed [1,1,1] corner
     (x, y, z ≥ 2) faces the panorama camera: (x, y, z) ↦ HC + CS·(y − 2, 2 − x, z − 2) */
  const hp = ([x, y, z]) => add(HC, scale([y - 2, 2 - x, z - 2], CS));
  const hBox = (lo, hi) => {
    const a = hp(lo),
      b = hp(hi);
    return boxMesh(a.map((x, i) => Math.min(x, b[i])), a.map((x, i) => Math.max(x, b[i])));
  };
  const cellCenter = (c) => hp(c.map((x) => x + 0.5));
  const BLOCKS_MESH = merge(
    range(8)
      .filter((b) => b !== 7)
      .map((b) => {
        const o = [(b >> 2) & 1, (b >> 1) & 1, b & 1].map((x) => 2 * x);
        return hBox(o, add(o, [2, 2, 2]));
      })
  );
  const SOCKET_MESH = hBox([2, 2, 2], [4, 4, 4]);
  const MP = 0.19,
    MW = 0.15,
    MH = 1.5,
    MC = [0.55, -0.25, 0];
  const entryAt = (i, j) => [MC[0] + (j - 3.5) * MP, MC[1] + (3.5 - i) * MP, 0];
  const PLATE_MESH = boxMesh([MC[0] - 4 * MP - 0.05, MC[1] - 4 * MP - 0.05, -0.03], [MC[0] + 4 * MP + 0.05, MC[1] + 4 * MP + 0.05, -0.004]);
  const prismTop = (D, i, j) => add(entryAt(i, j), [0, 0, Math.max(0.006, MH * fval(fabs(D.rho[i][j])))]);
  function drawSocket(m) {
    const { exact, model } = weight(),
      D = m.D;
    solid('blocks', BLOCKS_MESH, { color: P.cyan }, 0.08 + 0.08 * model);
    solid('socketBox', SOCKET_MESH, { color: P.ink }, 0.05);
    // carrier cell k holds the off-diagonal entry k (lexicographic on both sides): a cube of volume ∝ |ρ_ij|
    const cells = [];
    D.off.forEach((e, k) => {
      const a = fval(fabs(e.q));
      if (a > 0) cells.push(cubeAt(cellCenter(CARRIER[k]), 0.43 * CS * Math.cbrt(a / D.maxOff)));
    });
    if (cells.length) solid('cells', merge(cells), { color: P.cyan }, 1);
    // the socket cell i holds ρ_ii: violet, volume ∝ ρ_ii
    const slots = [];
    D.diag.forEach((q, i) => {
      const a = fval(q);
      if (a > 0) slots.push(cubeAt(cellCenter(SOCKET[i]), 0.43 * CS * Math.cbrt(a / D.maxDiag)));
    });
    if (slots.length) solid('slots', merge(slots), { color: P.violet }, 1);
    // the 8 × 8 matrix: prism height ∝ |ρ_ij|; a zero entry stays as a flat tile so the grid reads as 64 places
    const boxes = [],
      colors = [];
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const c = entryAt(i, j),
          h = Math.max(0.006, MH * fval(fabs(D.rho[i][j])));
        boxes.push(boxMesh([c[0] - MW / 2, c[1] - MW / 2, 0], [c[0] + MW / 2, c[1] + MW / 2, h]));
        for (let f = 0; f < 6; f++) colors.push(i === j ? P.violet : P.cyan);
      }
    sc.poly('matrix', merge(boxes), { colors, edges: P.ink, id: 'matrix' });
    solid('plate', PLATE_MESH, { color: P.ink, edges: false }, 0.1 * exact + 0.04);
    // the selected slot: an amber ring round its socket cell, moved towards the viewer along cam.D so that the opaque
    // cubes in front of the cell never hide it; the projection is orthographic, so its place on the screen stays
    sc.ring(add(cellCenter(SOCKET[m.socket.slot]), scale(cam.D, 1.8)), { color: P.amber, r: 11, normal: cam.D, key: 'slotRing' });
  }

  /* ---------- card 2: the octant of 64 prisms, its bridges and the gauge of η ---------- */
  const RD = 1.15,
    HK = 0.8;
  const AX111 = unit(cross(unit([1, 1, 1]), [0, 0, 1])),
    ANG111 = Math.acos(1 / Math.sqrt(3)),
    SPIN = 0.42;
  const octRot = (v) => kit.v3.rot(kit.v3.rot(v, AX111, ANG111), [0, 0, 1], SPIN);
  const CELL_DIRS = CELLS.map((c) => c.tri.map((v) => octRot(unit(v.map(Number)))));
  const DIAG_DIRS = range(8).map((i) => unit(CELL_DIRS[9 * i].reduce((s, d) => add(s, d), [0, 0, 0])));
  /* the dome stands on z = 0: the three corners of the octant lie at height RD/√3 above its centre */
  const DZ = -RD / Math.sqrt(3);
  const dome = (d, r) => add(scale(d, r), [0, 0, DZ]);
  const domeTop = (D) => DZ + RD * (1.04 + HK * Math.max(D.maxDiag, D.maxOff));
  /* the gauge of η stands to the right of the dome as the panorama camera sees it */
  const GZ0 = scale(basis(CAMS.pinch.panorama[0], CAMS.pinch.panorama[1]).R, 1.45),
    GZL = 0.95;
  const gaugeAt = (t) => add(GZ0, [0, 0, GZL * (1 - t / 4)]);
  /** The height of the prism of cell a for the keep factor 1 − η (off-diagonal) or the trace slot (diagonal). */
  const cellHeight = (D, a, keep) => {
    const { i, j } = CELLS[a],
      v = fval(fabs(D.rho[i][j]));
    return i === j ? HK * v : HK * keep * v;
  };
  function drawPinch(m) {
    const { exact } = weight(),
      D = m.D,
      keep = m.pinch.keep;
    const verts = [],
      faces = [],
      colors = [];
    CELLS.forEach((cell, a) => {
      const dirs = CELL_DIRS[a],
        h = cellHeight(D, a, keep),
        col = cell.i === cell.j ? P.violet : P.cyan,
        o = verts.length;
      verts.push(...dirs.map((d) => dome(d, RD)), ...dirs.map((d) => dome(d, RD * (1 + Math.max(h, 0.004)))));
      faces.push([o + 3, o + 4, o + 5]);
      colors.push(col);
      if (h > 2e-3) {
        faces.push([o, o + 1, o + 4, o + 3], [o + 1, o + 2, o + 5, o + 4], [o + 2, o, o + 3, o + 5]);
        colors.push(col, col, col);
      }
    });
    sc.poly('octant', { vertices: verts, faces }, { colors, edges: P.ink, pick: false });
    // the bridges: one for each pair i < j, carrying the two equal entries ρ_ij = ρ_ji, lifted by (1 − η)|ρ_ij|
    for (let i = 0; i < 8; i++)
      for (let j = i + 1; j < 8; j++) {
        const amp = keep * fval(fabs(D.rho[i][j]));
        if (amp < 1e-4) continue;
        const hi = HK * fval(D.diag[i]),
          hj = HK * fval(D.diag[j]);
        const pts = sample(26, (s) => dome(kit.v3.slerp(DIAG_DIRS[i], DIAG_DIRS[j], s), RD * (1.01 + lerp(hi, hj, s) + 1.3 * amp * sn(PI * s))));
        tube(`br${i}${j}`, pts, P.cyan, 0.003 + 0.012 * amp, 0.8, 0.6);
      }
    // the gauge of η beside the dome: its cyan part is the share 1 − η that the off-diagonal entries keep
    tube('gauge', [GZ0, add(GZ0, [0, 0, GZL])], P.ink, 0.005, 0.5 + 0.3 * exact, 0.2);
    if (keep > 1e-4) tube('gaugeKeep', [GZ0, add(GZ0, [0, 0, GZL * keep])], P.cyan, 0.016, 1, 0.6);
    for (let k = 0; k <= 4; k++) sc.bead(gaugeAt(k), { color: P.ink, r: 2.6, alpha: 0.85 });
  }

  /* ---------- card 3: the Klein throat, the two packets and the prime registers ---------- */
  const KR = 1.0,
    KA = 0.27,
    U0 = -PI / 2;
  /** The figure-eight immersion of the Klein bottle: the cross-section turns by half the angle around the core. */
  const klein = (u, v) => {
    const c2 = cs(u / 2),
      s2 = sn(u / 2),
      w = c2 * sn(v) - s2 * sn(2 * v),
      z = s2 * sn(v) + c2 * sn(2 * v),
      r = KR + KA * w,
      a = u + U0;
    return [r * cs(a), r * sn(a), KA * z];
  };
  const radial = (u) => [cs(u + U0), sn(u + U0), 0];
  /** The packet on its way: the core circle, rising a little with each pass so that the passes stay apart. */
  const pathAt = (u) => add(scale(radial(u), KR), [0, 0, 0.05 * (u / TAU)]);
  /** The spinor frame turns by half the angle: after one pass it points the other way, after two it is back. */
  const frameDir = (u) => add(scale(radial(u), cs(u / 2)), [0, 0, sn(u / 2)]);
  const MEET = pathAt(0);
  const PSTEP = 0.42,
    PX = (m) => PSTEP * (m - 2.5),
    PY = 1.9,
    PH = 0.24,
    PW = 0.28;
  const rowAt = (t) => [PX(clamp(t, 0, PACKETS) - 1), PY - 0.42, 0];
  /** The prime labels float PRIME_PX pixels above the tops of their registers on the screen, at every size clear of the
      top faces and of the amber ring's keep-out square (16 px); n stands at the head of their row, left of 2. fit()
      keeps that many pixels free above the picture of card 3. */
  const PRIME_PX = 34;
  const primeAt = (R, r) => add([PX(r), PY, Math.max(0.012, R.exps[r] * PH)], scale(cam.U, PRIME_PX / sc.unit));
  /** The centre of the amber register ring of this frame (null when no register is marked), kept clear by fitLabels. */
  let regRingAt = null;
  function drawThroat(m) {
    const { exact, model } = weight(),
      th = m.throat,
      R = th.R,
      p = th.p;
    surf('klein', klein, { u: [0, TAU], v: [0, TAU], nu: 120, nv: 28, color: P.violet, grid: { every: [6, 4], color: P.ink, alpha: 0.3 } }, 0.2 + 0.12 * model);
    loop('core', [0, 0, 0], [0, 0, 1], KR, P.ink, 0.004, 0.45, 0.2);
    // the reference packet waits at the meeting point with its frame pointing out
    const out = radial(0);
    sc.arrow(MEET, add(MEET, scale(out, 0.34)), { color: P.ink, width: 2, headSize: 8, alpha: 0.9 });
    if (th.f > 0) {
      // the next packet on its way through the throat: p passes, the frame turning by half the angle
      const u = TAU * p * th.f;
      tube('plan', sample(40 * p, (t) => pathAt(TAU * p * t)), P.ink, 0.004, 0.4, 0.2);
      tube('trail', sample(Math.max(2, Math.ceil(40 * p * th.f)), (t) => pathAt(u * t)), P.violet, 0.011, 0.95, 0.6);
      const q = pathAt(u);
      sc.arrow(q, add(q, scale(frameDir(u), 0.34)), { color: P.violet, width: 2.4, headSize: 9 });
      sc.bead(q, { color: P.amber, r: 5, key: 'packet' });
    } else if (th.k > 0) {
      // the last packet has arrived: its frame is (−1)^p times the reference frame
      sc.arrow(add(MEET, [0, 0, 0.015]), add(MEET, add(scale(out, 0.34 * Number(R.s)), [0, 0, 0.015])), { color: P.violet, width: 2.4, headSize: 9 });
    }
    // the sum of two packets at the meeting point: a cyan field (5 + 5 = 10) or a magenta node (5 − 5 = 0)
    if (R.s > 0n) {
      loop('field', MEET, cam.D, 0.22, P.cyan, 0.012, 0.95, 0.9);
      sc.bead(MEET, { color: P.cyan, r: 6.5 });
    } else {
      sc.ring(MEET, { color: P.magenta, r: 11, normal: cam.D });
      sc.bead(MEET, { color: P.magenta, r: 4.2 });
    }
    // the registers 2, 3, 5, 7, 11, 13: a boson pillar cyan, an occupied fermion register violet, an empty one a tile
    const boxes = [],
      colors = [];
    R.exps.forEach((e, r) => {
      const c = [PX(r), PY, 0],
        h = e > 0 ? e * PH : 0.012,
        col = e === 0 ? P.ink : R.fermion ? P.violet : P.cyan;
      boxes.push(boxMesh([c[0] - PW / 2, c[1] - PW / 2, 0], [c[0] + PW / 2, c[1] + PW / 2, h]));
      for (let f = 0; f < 6; f++) colors.push(col);
    });
    sc.poly('pillars', merge(boxes), { colors, edges: P.ink, pick: false });
    // the register that takes the current packet: an amber ring on its top
    const target = th.f > 0 ? th.next.steps[th.k] : th.k > 0 ? R.steps[th.k - 1] : null;
    if (target) {
      const e = R.exps[target.r];
      regRingAt = [PX(target.r), PY, Math.max(0.012, e * PH) + 0.02];
      sc.ring(regRingAt, { color: P.amber, r: 11, normal: [0, 0, 1], key: 'regRing' });
    }
    // the row of the rail: one stop for each packet sent
    tube('row', [rowAt(0), rowAt(PACKETS)], P.ink, 0.004, 0.45 + 0.3 * exact, 0.2);
    for (let k = 0; k <= PACKETS; k++) sc.bead(rowAt(k), { color: P.ink, r: 2.6, alpha: 0.85 });
  }

  /* ---------- card 4: the Superchair44 around the Chair44, and the lift ledger (MODEL) ---------- */
  const GS = 0.36,
    gw = (g) => scale(sub(g, [2, 2, 2]), GS),
    D111 = unit([1, 1, 1]);
  /** The boundary of a chair, the cube [lo, lo + 2s]³ without its corner (lo + s, lo + 2s]³: twelve rectangles (a full
      square at the low side of each axis, an L of two rectangles at its high side, and a square of the notch). */
  function chairMesh(lo, s) {
    const vertices = [],
      faces = [];
    const at = (a, va, vb, vc) => {
      const p = [0, 0, 0];
      p[a] = va;
      p[(a + 1) % 3] = vb;
      p[(a + 2) % 3] = vc;
      return add(lo, scale(p, s));
    };
    const rect = (a, va, b0, b1, c0, c1) => {
      const o = vertices.length;
      vertices.push(at(a, va, b0, c0), at(a, va, b1, c0), at(a, va, b1, c1), at(a, va, b0, c1));
      faces.push([o, o + 1, o + 2, o + 3]);
    };
    for (let a = 0; a < 3; a++) {
      rect(a, 0, 0, 2, 0, 2);
      rect(a, 2, 0, 2, 0, 1);
      rect(a, 2, 0, 1, 1, 2);
      rect(a, 1, 1, 2, 1, 2);
    }
    return { vertices, faces };
  }
  const PARENT_MESH = chairMesh(gw([0, 0, 0]), 2 * GS);
  const CHILD_CELLS = range(8)
    .filter((b) => b !== 7)
    .map((b) => [1 + ((b >> 2) & 1), 1 + ((b >> 1) & 1), 1 + (b & 1)]);
  const CHILD_CENTROID = scale(CHILD_CELLS.reduce((s, c) => add(s, gw(add(c, [0.5, 0.5, 0.5]))), [0, 0, 0]), 1 / 7);
  const LS = 2.2 * GS,
    LG = 1.1;
  /* the gauge stands beside the supertile, parallel to [1, 1, 1], off to the side the panorama camera sees square on */
  const GW = unit(cross(D111, basis(CAMS.lift.panorama[0], CAMS.lift.panorama[1]).D)),
    G0 = scale(GW, 1.3);
  const liftGauge = (x) => add(G0, scale(D111, LG * x));
  function drawLift(m) {
    const { exact, model } = weight(),
      lf = m.lift;
    solid('parent', PARENT_MESH, { color: P.violet }, 0.16 + 0.1 * model);
    const delta = scale(D111, LS * lf.F);
    solid('child', chairMesh(add(gw([1, 1, 1]), delta), GS), { color: P.cyan }, 1);
    sc.line([sub(gw([0, 0, 0]), scale(D111, 0.25)), add(gw([4, 4, 4]), scale(D111, 0.3))], { color: P.ink, width: 1.2, dash: [5, 4], alpha: 0.7 });
    // the θ* root ring at the centre of the parent's empty corner; its tag reads the root step Δτ_root = μ + λΛ
    loop('root', gw([3, 3, 3]), D111, 0.22, P.cyan, 0.009, 0.95, 0.7);
    // the ledger beside it: load μ down the axis (magenta), pull λΛ up (cyan), the net force as an ink mark
    tube('gaugeAxis', [liftGauge(-0.55), liftGauge(1.08)], P.ink, 0.004, 0.45 + 0.3 * exact, 0.2);
    sc.arrow(G0, liftGauge(-fval(MU)), { color: P.magenta, width: 2.6, headSize: 9 });
    if (lf.lam > 1e-6) sc.arrow(G0, liftGauge(lf.lam * fval(LAMBDA_ROOT)), { color: P.cyan, width: 2.6, headSize: 9 });
    for (let k = 0; k <= 5; k++) sc.bead(liftGauge(k / 5), { color: P.ink, r: 2.4, alpha: 0.8 });
    sc.ring(liftGauge(lf.F), { color: P.ink, r: 7, normal: cam.D });
    // the clock of the child: dτ/dt = 3/7 of a turn (violet), the rest ink
    const share = fval(CLOCK_RATE);
    loop('clockRate', G0, D111, 0.2, P.violet, 0.012, 1, 0.6, 0, share);
    loop('clockRest', G0, D111, 0.2, P.ink, 0.004, 0.55, 0.2, share, 1);
  }

  /* ---------- card 5: the projection, the Bell squares and the ring of the five components ---------- */
  const PS = 1.25,
    PANG = 0.55;
  const BX = unit([0.88, 0.48, 0]),
    BZ = [0, 0, 1],
    BO = [0.85, 1.5, -0.25],
    BSC = 0.23;
  const bellAt = (x, z) => add(BO, add(scale(BX, x * BSC), scale(BZ, z * BSC)));
  const CLASSIC_SQ = [
    [0, 0],
    [2, 0],
    [2, 2],
    [0, 2]
  ].map(([x, z]) => bellAt(x, z));
  const QUANTUM_SQ = [
    [0, 0],
    [2, 2],
    [0, 4],
    [-2, 2]
  ].map(([x, z]) => bellAt(x, z));
  const RR = 1.62,
    RZ = -0.38,
    A0 = -PI / 2 + 0.5 + PI / 5;
  const nodeAt = (k) => [RR * cs(A0 + (TAU * k) / 5), RR * sn(A0 + (TAU * k) / 5), RZ];
  /** The right triangle of the split ‖ρ‖² = ‖Φρ‖² + ‖ρ − Φρ‖² in one plane: the corner Φρ and the tip ρ. */
  function triangleOf(D) {
    const d = Math.sqrt(fval(D.pDiag)),
      o = Math.sqrt(fval(D.pOff)),
      pd = [PS * d * cs(PANG), PS * d * sn(PANG), 0];
    return { pd, tip: add(pd, [0, 0, PS * o]), o };
  }
  function drawAudit(m) {
    const { exact, model } = weight(),
      D = m.D,
      k = m.audit.k;
    surf('plane', (u, v) => [lerp(-1.1, 1.1, u), lerp(-1.1, 1.1, v), 0], { u: [0, 1], v: [0, 1], nu: 8, nv: 8, color: P.violet, grid: { every: [2, 2], color: P.ink, alpha: 0.3 } }, 0.12 + 0.06 * exact);
    const O = [0, 0, 0],
      { pd, tip, o } = triangleOf(D);
    tube('legD', [O, pd], P.violet, 0.017, 1, 0.5);
    if (o > 1e-9) {
      tube('legO', [pd, tip], P.cyan, 0.017, 1, 0.6);
      tube('hyp', [O, tip], P.ink, 0.008, 0.9, 0.3);
      const back = scale(unit(pd), -0.09),
        up = [0, 0, 0.09];
      sc.line([add(pd, back), add(add(pd, back), up), add(pd, up)], { color: P.ink, width: 1.2, alpha: 0.85 });
    }
    sc.bead(tip, { color: P.ink, r: 4.4 });
    sc.bead(pd, { color: P.violet, r: 4.4 });
    // Φ applied again leaves Φρ in place: a violet ring lying in the plane round it
    sc.ring(pd, { color: P.violet, r: 12, normal: [0, 0, 1] });
    // the Bell squares: the classical square of side 2 (S² = 4) and the square on its diagonal (side 2√2, area 8)
    sc.fan(CLASSIC_SQ, { fill: P.ink, alpha: 0.1, color: P.ink, width: 1.4 });
    sc.fan(QUANTUM_SQ, { fill: P.cyan, alpha: 0.16 + 0.08 * exact, color: P.cyan, width: 1.8 });
    // the ring of the five components
    loop('compRing', [0, 0, RZ], [0, 0, 1], RR, P.ink, 0.004, 0.4 + 0.3 * model, 0.2);
    for (let c = 0; c < 5; c++) if (c !== k) sc.bead(nodeAt(c), { color: P.ink, r: 5, alpha: 0.9 });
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
  const boxCorners = (lo, hi) => range(8).map((b) => [b & 4 ? hi[0] : lo[0], b & 2 ? hi[1] : lo[1], b & 1 ? hi[2] : lo[2]]);
  const rim = (c, r, n = 24, z = 0) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), z]));
  /** Pixels kept free beside the fitted picture for labels that stand a fixed distance off it: above the primes of card 3,
      right of the classical square of card 5 (S² = 4). */
  const ROOM = { throat: { top: PRIME_PX + 12 }, audit: { right: 36 } };
  const EXTENT = {
    socket: () => {
      const top = MH * Math.max(DENS[state.psi].maxDiag, DENS[state.psi].maxOff) + 0.05;
      return grow(around([...boxCorners(hp([4, 0, 0]), hp([0, 4, 4])), ...boxCorners([MC[0] - 4 * MP, MC[1] - 4 * MP, 0], [MC[0] + 4 * MP, MC[1] + 4 * MP, top])]), 0.06);
    },
    pinch: () => {
      const D = DENS[state.psi],
        r = RD * (1.04 + HK * Math.max(D.maxDiag, D.maxOff));
      return grow(around([...CELL_DIRS.flatMap((ds) => ds.flatMap((d) => [dome(d, RD), dome(d, r)])), [0, 0, domeTop(D) + 0.22], GZ0, add(GZ0, [0, 0, GZL + 0.05]), add(GZ0, [0, 0, -0.2])]), 0.06);
    },
    throat: () => grow(around([...rim([0, 0, 0], KR + KA * 1.35, 24, KA * 1.1), ...rim([0, 0, 0], KR + KA * 1.35, 24, -KA * 1.1), add(MEET, [0, -0.36, 0]), rowAt(0), rowAt(PACKETS), ...boxCorners([PX(0) - PW, PY - PW, 0], [PX(5) + PW, PY + PW, (state.passes % 2 ? 1 : PACKETS) * PH + 0.03])]), 0.06),
    lift: () => grow(around([...boxCorners(gw([0, 0, 0]), gw([4, 4, 4])), add(gw([4, 4, 4]), scale(D111, 0.3)), liftGauge(-0.6), liftGauge(1.1), add(G0, scale(GW, 0.2))]), 0.08),
    audit: () => grow(around([...boxCorners([-1.1, -1.1, 0], [1.1, 1.1, PS]), ...CLASSIC_SQ, ...QUANTUM_SQ, ...rim([0, 0, 0], RR, 20, RZ)]), 0.08)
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
    const key = [state.scene, state.lens, state.psi, state.passes, document.documentElement.dataset.lang, W, H, TRV.still].join();
    if (key !== title.key || TRV.still) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    const pad = ROOM[state.scene] || {};
    const top = title.top + (pad.top || 0);
    const bottom = shown(bl) ? Math.max(12, box.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom),
      wide = W - (pad.right || 0);
    const [x0, x1, y0, y1] = EXTENT[state.scene]();
    const u = Math.max(8, Math.min((wide - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (wide / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- words: names, title, legend, notes and labels ---------- */
  const SCENE_NAME = {
    socket: [
      ['8 × 8 密度矩阵', '8 × 8 density matrix'],
      ['Chair44 七加一套座', 'Chair44 seven-plus-one socket']
    ],
    pinch: [
      ['退相干 D<sub>η</sub>', 'Decoherence D<sub>η</sub>'],
      ['L<sub>max</sub> = 3 的 64 格锁', 'The 64-cell lock of L<sub>max</sub> = 3']
    ],
    throat: [
      ['旋量符号 (−1)<sup>p</sup>', 'Spinor sign (−1)<sup>p</sup>'],
      ['克莱因喉宇称', 'Klein throat parity']
    ],
    lift: [
      ['升力账本', 'Lift ledger'],
      ['θ* 超砖反重力', 'θ* supertile anti-gravity']
    ],
    audit: [
      ['投影与贝尔校准', 'Projection and Bell calibration'],
      ['注意力投影 Π<sub>A</sub>', 'Attention projector Π<sub>A</sub>']
    ]
  };
  const sub2 = (i) => `<sub>${i}${i}</sub>`;
  const statWord = (R) => (R.fermion ? L('费米', 'fermion') : L('玻色', 'boson'));
  const expText = (R) => R.exps.map((e, r) => `${PRIMES[r]}<sup>${e}</sup>`).join('·');
  function bigline(m) {
    const s = state.scene,
      D = m.D;
    const key = {
      socket: () => `64 = 56 + 8 · ρ${sub2(m.socket.slot)} = ${fstr(D.diag[m.socket.slot])}`,
      pinch: () => (m.pinch.exact ? `η = ${ETA_TEXT[m.pinch.k]} · Tr = ${fstr(m.pinch.cur.trace)}` : `η ${approx(m.pinch.eta, 2)} · Tr = 1`),
      throat: () => `p = ${m.throat.p} · (−1)<sup>p</sup> = ${int(m.throat.R.s)} · n = ${m.throat.R.n}`,
      lift: () => (m.lift.exact ? `λ = ${fstr(m.lift.L.lam)} · F = ${sgnQ(m.lift.L.F)}` : `λ ${approx(m.lift.lam, 2)} · F ${approx(m.lift.F, 2)}`),
      audit: () => `Π² = Π · (2√2)² = ${r2str(BELL_SQ)} · ${m.audit.k + 1}/5`
    };
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${key[s]()}</span>`;
  }
  function subline(m) {
    const lens = state.lens,
      D = m.D;
    switch (state.scene) {
      case 'socket': {
        const i = m.socket.slot;
        return lens
          ? L(
              `七个外子立方体的 56 格装 56 个非对角元，[1,1,1] 角上挖空的 8 格装 8 个对角元：64 = 56 + 8；槽 ${i} 的 ρ${sub2(i)} = ${fstr(D.diag[i])}。`,
              `The 56 cells of the seven outer subcubes hold the 56 off-diagonal entries, the 8 hollowed cells at the [1,1,1] corner the 8 diagonal ones: 64 = 56 + 8; slot ${i} has ρ${sub2(i)} = ${fstr(D.diag[i])}.`
            )
          : L(
              `ψ = ${psiText(D.psi)}，‖ψ‖² = ${D.n2}：Tr ρ = ${fstr(D.trace)}，非对角之和 ${fstr(D.coh)}，活跃元 ${D.active}/56；槽 ${i} 的行相干 ${fstr(D.rowCoh[i])}。`,
              `ψ = ${psiText(D.psi)}, ‖ψ‖² = ${D.n2}: Tr ρ = ${fstr(D.trace)}, off-diagonal sum ${fstr(D.coh)}, ${D.active}/56 entries active; row coherence of slot ${i} ${fstr(D.rowCoh[i])}.`
            );
      }
      case 'pinch': {
        const pc = m.pinch,
          Pk = pc.cur;
        if (!pc.exact) return L(`η 在两档之间：非对角乘以 1 − η ${approx(pc.keep, 2)}，迹不动。`, `η between two stops: the off-diagonal part is multiplied by 1 − η ${approx(pc.keep, 2)}, the trace does not move.`);
        return lens
          ? L(
              `64 格 = 8²：地址的 6 个比特读成 (i, j)；8 个对角格的紫柱不动，56 个非对角格的青柱与相干桥按 1 − η = ${fstr(Pk.keep)} 收进穹顶。`,
              `64 cells = 8²: the 6 bits of an address read as (i, j); the violet prisms of the 8 diagonal cells stay, the cyan prisms of the 56 off-diagonal cells and the bridges sink into the dome by 1 − η = ${fstr(Pk.keep)}.`
            )
          : L(
              `η = ${ETA_TEXT[pc.k]}：非对角之和 ${fstr(D.coh)} → ${fstr(Pk.coh)}，Tr ρ<sub>η</sub> = ${fstr(Pk.trace)}，纯度 ${fstr(Pk.purity)} = ${fstr(D.pDiag)} + ${fstr(Pk.offMass)}。`,
              `η = ${ETA_TEXT[pc.k]}: off-diagonal sum ${fstr(D.coh)} → ${fstr(Pk.coh)}, Tr ρ<sub>η</sub> = ${fstr(Pk.trace)}, purity ${fstr(Pk.purity)} = ${fstr(D.pDiag)} + ${fstr(Pk.offMass)}.`
            );
      }
      case 'throat': {
        const th = m.throat,
          R = th.R;
        if (th.f > 0) return L(`第 ${th.k + 1} 个波包正在穿喉：${th.p} 圈，标架转半角，回来时乘以 ${int(R.s)}。`, `Packet ${th.k + 1} is passing the throat: ${th.p} ${th.p === 1 ? 'turn' : 'turns'}, the frame turning by the half angle, back with the factor ${int(R.s)}.`);
        const pair = R.s > 0n ? '5 + 5 = 10' : '5 − 5 = 0';
        return R.fermion
          ? L(
              `p = ${th.p}（${R.turn}°）：符号 −1，同一寄存器里的两个波包 ${pair}，所以 ${th.k} 个波包依次占 ${th.k} 个素数寄存器，n = ${R.n}，无平方因子。`,
              `p = ${th.p} (${R.turn}°): sign −1, two packets in one register give ${pair}, so ${th.k} packets take ${th.k} prime registers one by one, n = ${R.n}, squarefree.`
            )
          : L(`p = ${th.p}（${R.turn}°）：符号 +1，${pair}，${th.k} 个波包都进寄存器 2：n = 2<sup>${th.k}</sup> = ${R.n}。`, `p = ${th.p} (${R.turn}°): sign +1, ${pair}, all ${th.k} packets join register 2: n = 2<sup>${th.k}</sup> = ${R.n}.`);
      }
      case 'lift': {
        const lf = m.lift,
          Lk = lf.L;
        if (!lf.exact) return L(`λ 在两档之间：F = λΛ − μ ${approx(lf.F, 2)}。`, `λ between two stops: F = λΛ − μ ${approx(lf.F, 2)}.`);
        const verdict = sign(Lk.F) > 0 ? L('子砖沿 [1,1,1] 上浮', 'the child rises along [1,1,1]') : sign(Lk.F) < 0 ? L('子砖下沉', 'the child sinks') : L('子砖悬停', 'the child hovers');
        return L(
          `μ = ${fstr(MU)}，dτ/dt = ${fstr(CLOCK_RATE)}，Λ = 2κ* = ${fstr(LAMBDA_ROOT)}：F = ${fstr(Lk.pull)} − ${fstr(MU)} = ${sgnQ(Lk.F)}，${verdict}（MODEL）。`,
          `μ = ${fstr(MU)}, dτ/dt = ${fstr(CLOCK_RATE)}, Λ = 2κ* = ${fstr(LAMBDA_ROOT)}: F = ${fstr(Lk.pull)} − ${fstr(MU)} = ${sgnQ(Lk.F)}, ${verdict} (MODEL).`
        );
      }
      default: {
        const c = COMPONENTS[m.audit.k];
        return L(
          `Φ(Φρ) = Φρ；1 = ${fstr(D.pDiag)} + ${fstr(D.pOff)}；经典 16 种取值都是 S² = ${CLASSICAL.max}，量子 (2√2)² = ${r2str(BELL_SQ)}。分量 ${m.audit.k + 1}：${L(...c.name)}，${c.inv(m)}。`,
          `Φ(Φρ) = Φρ; 1 = ${fstr(D.pDiag)} + ${fstr(D.pOff)}; all 16 classical assignments give S² = ${CLASSICAL.max}, the quantum value (2√2)² = ${r2str(BELL_SQ)}. Component ${m.audit.k + 1}: ${L(...c.name)}, ${c.inv(m)}.`
        );
      }
    }
  }
  function legendItems(m) {
    switch (state.scene) {
      case 'socket':
        return [
          ['cy', L('56 非对角 ρ<sub>ij</sub>', '56 off-diagonal ρ<sub>ij</sub>')],
          ['vi', L('8 对角 ρ<sub>ii</sub>', '8 diagonal ρ<sub>ii</sub>')],
          ['ik', L('套座与底板', 'socket and plate')],
          ['am', L('选中的槽', 'selected slot')]
        ];
      case 'pinch':
        return [
          ['cy', L('非对角 × (1 − η)', 'off-diagonal × (1 − η)')],
          ['vi', L('对角：Tr = 1', 'diagonal: Tr = 1')],
          ['ik', L('η 刻度', 'scale of η')],
          ['am', L('当前 η', 'current η')]
        ];
      case 'throat':
        return [
          ['vi', L('喉与旋量标架', 'throat and spinor frame')],
          [m.throat.R.s > 0n ? 'cy' : 'mg', m.throat.R.s > 0n ? L('融合 5 + 5 = 10', 'fusion 5 + 5 = 10') : L('相消 5 − 5 = 0', 'cancellation 5 − 5 = 0')],
          ['ik', L('参照波包与空寄存器', 'reference packet and empty registers')],
          ['am', L('当前波包与寄存器', 'current packet and register')]
        ];
      case 'lift':
        return [
          ['vi', L('母超砖 · dτ/dt', 'parent supertile · dτ/dt')],
          ['cy', L('子砖 · 拉力 λΛ', 'child tile · pull λΛ')],
          ['mg', L('负载 μ', 'load μ')],
          ['am', L('当前 λ', 'current λ')]
        ];
      default:
        return [
          ['vi', L('对角平面 Φρ', 'diagonal plane Φρ')],
          ['cy', L('非对角 · (2√2)² = 8', 'off-diagonal · (2√2)² = 8')],
          ['ik', L('ρ · S² = 4 · 轮架', 'ρ · S² = 4 · ring')],
          ['am', L('当前分量', 'current component')]
        ];
    }
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    switch (state.scene) {
      case 'socket':
        return {
          long: [
            '左上是 Chair44：4 × 4 × 4 = 64 格里，七个外子立方体的 56 格（青）各装一个非对角元，[1,1,1] 角上挖空的 8 格（紫）各装一个对角元，小立方体的体积与 |ρ<sub>ij</sub>| 成正比。右下是同一个 ρ 的 8 × 8 柱阵：紫柱在对角线上，加起来是 Tr ρ = 1。',
            'Upper left is Chair44: of the 4 × 4 × 4 = 64 cells, the 56 cells of the seven outer subcubes (cyan) each hold one off-diagonal entry and the 8 hollowed cells at the [1,1,1] corner (violet) one diagonal entry; a small cube has a volume proportional to |ρ<sub>ij</sub>|. Lower right is the 8 × 8 prism matrix of the same ρ: the violet prisms stand on the diagonal and add up to Tr ρ = 1.'
          ],
          fig: ['56 个非对角元（青）住在七个外子立方体里，8 个对角元（紫）住在挖空的角上：64 = 56 + 8。', '56 off-diagonal entries (cyan) live in the seven outer subcubes, 8 diagonal entries (violet) in the hollowed corner: 64 = 56 + 8.']
        };
      case 'pinch':
        return {
          long: [
            '八分体细分三次成 64 格，格的地址就是矩阵位置 (i, j)。拉动 η：青色的非对角柱与相干桥按 1 − η 收进穹顶，紫色的 8 根对角柱一动不动，迹一直是 1；η = 1 时只剩对角，D<sub>1</sub> = Φ。',
            'Three splits turn the octant into 64 cells whose addresses are the matrix positions (i, j). Pull η: the cyan off-diagonal prisms and bridges sink into the dome by 1 − η, the 8 violet diagonal prisms do not move and the trace stays 1; at η = 1 only the diagonal is left, D<sub>1</sub> = Φ.'
          ],
          fig: ['青色的非对角柱与桥按 1 − η 收进穹顶，紫色的对角柱不动，迹始终为 1。', 'The cyan off-diagonal prisms and bridges sink by 1 − η, the violet diagonal prisms stay, the trace is always 1.']
        };
      case 'throat':
        return {
          long: [
            '波包沿紫色的喉走 p 圈，它的标架只转半角：一圈之后指向反面（−1），两圈之后复原（+1）。符号为 +1 时两个波包融合成青色的场 5 + 5 = 10，都挤进寄存器 2；为 −1 时同一寄存器里 5 − 5 = 0（品红节点），所以波包只能依次占 2、3、5、7、11、13。',
            'The packet runs p times round the violet throat and its frame turns by the half angle only: after one turn it points the other way (−1), after two it is back (+1). With the sign +1 two packets fuse into the cyan field 5 + 5 = 10 and all crowd into register 2; with −1 two packets in one register give 5 − 5 = 0 (the magenta node), so the packets can only take 2, 3, 5, 7, 11, 13 one by one.'
          ],
          fig: ['奇数圈：符号 −1，5 − 5 = 0，波包依次占满六个素数寄存器；偶数圈：5 + 5 = 10，全进寄存器 2。', 'Odd passes: sign −1, 5 − 5 = 0, the packets fill the six prime registers one by one; even passes: 5 + 5 = 10, all join register 2.']
        };
      case 'lift':
        return {
          long: [
            '紫色的母超砖 Superchair44 包着青色的子砖 Chair44，两者挖空的角都在 [1,1,1] 轴上。右侧账本：负载 μ = 2/5 向下（品红），上行相干 λ 借母层拉力 Λ = 2κ* = 1 向上（青）；F = λΛ − μ 为正时子砖向空角上浮。这是模型。',
            'The violet parent Superchair44 envelops the cyan child Chair44; both hollowed corners lie on the [1,1,1] axis. The ledger at the side: the load μ = 2/5 points down (magenta), the ascending coherence λ draws on the parent pull Λ = 2κ* = 1 upwards (cyan); when F = λΛ − μ is positive the child rises towards the empty corner. This is a model.'
          ],
          fig: ['λ = 0 时 F = −2/5，子砖下沉；λ = 3/5 时 F = +1/5，子砖沿 [1,1,1] 上浮（模型）。', 'At λ = 0, F = −2/5 and the child sinks; at λ = 3/5, F = +1/5 and it rises along [1,1,1] (model).']
        };
      default:
        return {
          long: [
            'Φ 把 ρ 正交地投到对角平面上（紫），丢掉的非对角部分竖在它上面（青）：直角三角形给出 1 = ‖Φρ‖² + ‖ρ − Φρ‖²，再投一次不动。后面的两个正方形：经典的边长 2，面积 S² = 4；以它的对角线为边的正方形面积 (2√2)² = 8。外圈是 Q<sub>Ω</sub> 的五个分量。',
            'Φ projects ρ orthogonally onto the diagonal plane (violet), and the discarded off-diagonal part stands on it (cyan): the right triangle gives 1 = ‖Φρ‖² + ‖ρ − Φρ‖², and a second projection does not move it. The two squares behind: the classical one of side 2, area S² = 4; the square on its diagonal, area (2√2)² = 8. The outer ring holds the five components of Q<sub>Ω</sub>.'
          ],
          fig: ['Φρ 落在对角平面上，再投一次不动；经典 S² = 4，对角线上的正方形 (2√2)² = 8。', 'Φρ lies in the diagonal plane and stays under a second projection; classical S² = 4, the square on the diagonal (2√2)² = 8.']
        };
    }
  }
  const kept = (html) => html.replace(/(?:&lt;|[=≈≥≤<>→]) [−+]?\d[\d./]*(?:×10)?[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]*/g, '<span class="nb">$&</span>').replace(/‖|ℚ/g, '<span class="nm">$&</span>');
  const ACTS = {
    socket: ['下一槽', 'Next slot'],
    pinch: ['下一档 η', 'Next η'],
    throat: ['下一个波包', 'Next packet'],
    lift: ['下一档 λ', 'Next λ'],
    audit: ['下一分量', 'Next component']
  };
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems(m)
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const b = $('stageAct'),
      text = L(...ACTS[state.scene]);
    b.hidden = TRV.still;
    if (b.textContent !== text) b.textContent = text;
    const pill = {
      socket: ['64', '56 + 8'],
      pinch: ['Tr ρ<sub>η</sub>', fstr(m.pinch.cur.trace)],
      throat: ['(−1)<sup>p</sup>', int(m.throat.R.s)],
      lift: ['F', m.lift.exact ? sgnQ(m.lift.L.F) : '≈ ' + kit.fix(m.lift.F, 2)],
      audit: ['(2√2)²', r2str(BELL_SQ)]
    }[state.scene];
    $('scenePill').innerHTML = `${pill[0]} <strong>${pill[1]}</strong>`;
    $('keyPill').innerHTML = `${L('透镜', 'Lens')} <strong>${state.lens ? 'MODEL' : 'LEAN ✓ / NUM'}</strong>`;
  }
  /** A label beside its anchor: its near edge `gap` pixels from the anchor on the side `side` (+1 right, −1 left). */
  function sideTag(key, at, html, cls, side, gap = 8) {
    const c = `${cls} k-${key}`;
    sc.tag(key, at, html, c, { occlude: false });
    const el = stage.querySelector(`.tags .tag.k-${key}`),
      w = el ? el.getBoundingClientRect().width : 60;
    sc.tag(key, at, html, c, { occlude: false, dx: side * (w / 2 + gap) });
  }
  function tags(m) {
    if (TRV.thumbMode) return;
    const s = state.scene,
      D = m.D;
    if (s === 'socket') {
      const corners = boxCorners(hp([4, 0, 0]), hp([0, 4, 4]));
      const left = corners.reduce((a, b) => (dot(b, cam.R) < dot(a, cam.R) ? b : a));
      // the rightmost corner of the heptacube's box, the upper one of a vertical edge: "8" sits beyond the silhouette,
      // above the tall diagonal prisms of the matrix
      const right = corners.reduce((a, b) => (dot(b, cam.R) > dot(a, cam.R) + 1e-9 || (abs(dot(b, cam.R) - dot(a, cam.R)) <= 1e-9 && dot(b, cam.U) > dot(a, cam.U)) ? b : a));
      sideTag('carrier', add(left, scale(cam.U, -0.12)), '56 = 7 × 8', 'raw backed c-cy', -1, 6);
      sideTag('sock', add(right, scale(cam.U, 0.18)), '8', 'raw backed c-vi', 1, 8);
      sc.tag('mat', add(MC, [0, -4 * MP - 0.22, 0]), '8 × 8 = 64', 'raw backed c-ik', { occlude: false });
      const i = m.socket.slot;
      sideTag('sel', prismTop(D, i, i), `ρ${sub2(i)} = ${fstr(D.diag[i])}`, 'raw backed c-am', 1, 24);
    } else if (s === 'pinch') {
      const pc = m.pinch;
      sc.tag('tr', add([0, 0, DZ + RD], scale(cam.U, RD * 1.05)), `Tr ρ<sub>η</sub> = ${fstr(pc.cur.trace)}`, 'raw c-vi', { occlude: false });
      sideTag('eta', gaugeAt(pc.t), pc.exact ? `η = ${ETA_TEXT[pc.k]}` : `η ${approx(pc.eta, 2)}`, 'raw c-am', 1, 24);
      sc.tag('coh', add(GZ0, [0, 0, -0.16]), pc.exact ? `Σ|ρ<sub>ij</sub>| = ${fstr(pc.cur.coh)}` : `Σ|ρ<sub>ij</sub>| ${approx(fval(D.coh) * pc.keep, 2)}`, 'raw c-cy', { occlude: false });
    } else if (s === 'throat') {
      const th = m.throat,
        R = th.R;
      sideTag('pair', add(MEET, [0, 0, -0.06]), R.s > 0n ? '5 + 5 = 10' : '5 − 5 = 0', 'raw backed ' + (R.s > 0n ? 'c-cy' : 'c-mg'), 1, 26);
      sideTag('turn', [-KR - KA * 1.4, 0, KA], `p = ${th.p} · ${R.turn}° · (−1)<sup>${th.p}</sup> = ${int(R.s)}`, 'raw backed c-vi', -1, 4);
      // each prime above its register, off the top face and above the amber ring, over the empty background; these six
      // ticks stand closer than a backed pill is wide, so they go without one. n heads their row, left of 2
      R.exps.forEach((e, r) => sc.tag('p' + r, primeAt(R, r), String(PRIMES[r]), 'raw ' + (e === 0 ? 'c-ik' : R.fermion ? 'c-vi' : 'c-cy'), { occlude: false }));
      sideTag('regN', primeAt(R, 0), `n = ${R.n}`, 'raw backed ' + (R.fermion ? 'c-vi' : 'c-cy'), -1, 14);
    } else if (s === 'lift') {
      const lf = m.lift;
      sideTag('mu', liftGauge(-fval(MU)), `μ = ${fstr(MU)}`, 'raw c-mg', 1, 10);
      if (lf.lam > 1e-6) sideTag('pull', liftGauge(lf.lam), lf.exact ? `λΛ = ${fstr(lf.L.pull)}` : `λΛ ${approx(lf.lam, 2)}`, 'raw c-cy', -1, 22);
      sc.tag('F', add(add(CHILD_CENTROID, scale(D111, LS * lf.F)), [0, 0, -0.62]), lf.exact ? `F = ${sgnQ(lf.L.F)}` : `F ${approx(lf.F, 2)}`, 'raw c-ik', { occlude: false });
      sideTag('clock', add(G0, scale(D111, -0.95 * LG)), `dτ/dt = ${fstr(CLOCK_RATE)}`, 'raw c-vi', 1, 4);
      sc.tag('root', add(gw([4, 4, 4]), [0, 0, 0.26]), lf.exact ? `θ* · Δτ<sub>root</sub> = ${fstr(lf.L.tauRoot)}` : `θ* · Δτ<sub>root</sub> ${approx(lf.tauRoot, 2)}`, 'raw c-cy', { occlude: false });
    } else {
      const { pd, tip, o } = triangleOf(D);
      sideTag('proj', pd, 'Φ(Φρ) = Φρ', 'raw backed c-vi', 1, 14);
      // the Pythagoras to the left of ρ, away from the Bell squares on the right
      if (o > 1e-9) sideTag('hs', tip, `1 = ${fstr(D.pDiag)} + ${fstr(D.pOff)}`, 'raw backed c-ik', -1, 12);
      // S² = 4 beside the right side of the classical square: the quantum square runs along its diagonal and meets that
      // side only at the top corner, and the space below the square is where Φ(Φρ) = Φρ reaches on a narrow stage
      sideTag('cl', bellAt(2, 1.6), `S² = ${CLASSICAL.max}`, 'raw backed c-ik', 1, 6);
      sc.tag('qs', bellAt(0, 4.45), `(2√2)² = ${r2str(BELL_SQ)}`, 'raw backed c-cy', { occlude: false });
      for (let c = 0; c < 5; c++) sc.tag('n' + c, add(nodeAt(c), [0, 0, -0.2]), String(c + 1), 'raw backed ' + (c === m.audit.k ? 'c-am' : 'c-ik'), { occlude: false });
    }
  }
  /* labels keep near their anchors and stay off the title, the buttons, the legend, the handle and each other; keep
     lists [x, y, r] in canvas pixels: squares of half-side r round points that no label may cover (the handle point,
     whose button a still hides behind an amber halo, and the amber register ring of card 3) */
  function fitLabels(keep = []) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('legend'), $('stageAct'), handle].filter((el) => !el.hidden && el.getClientRects().length).map((el) => el.getBoundingClientRect());
    for (const [x, y, r] of keep) occupied.push({ left: bounds.left + x - r, right: bounds.left + x + r, top: bounds.top + y - r, bottom: bounds.top + y + r });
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
  /** The world point of the amber handle for a rail value v. It depends on v and on the state that the cards' chips set
      (ψ, p), never on the camera framing of the moment, so a drag can compare the pointer with fixed stops. */
  function handleWorld(v, psi = state.psi) {
    switch (state.scene) {
      case 'socket': {
        const i = clamp(Math.round(v), 0, 7);
        return add(prismTop(DENS[psi], i, i), [0, 0, 0.03]);
      }
      case 'pinch':
        return gaugeAt(clamp(v, 0, 4));
      case 'throat':
        return rowAt(v);
      case 'lift':
        return liftGauge(clamp(v, 0, 5) / 5);
      default:
        return nodeAt(clamp(Math.round(v), 0, 4));
    }
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    regRingAt = null;
    sc.begin();
    ({ socket: drawSocket, pinch: drawPinch, throat: drawThroat, lift: drawLift, audit: drawAudit })[state.scene](m);
    const here = handleWorld(state.at[state.scene]);
    sc.bead(here, { color: P.amber, r: 6.2, key: 'current' });
    // a still has no handle button: an amber ring round the point takes its place
    if (TRV.still) sc.ring(add(here, scale(cam.D, 0.1)), { color: P.amber, r: 11, normal: cam.D, key: 'halo' });
    tags(m);
    sc.end();
    handle.hidden = TRV.still;
    const q = sc.p(here);
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    const keep = [[q[0], q[1], 18]];
    if (regRingAt) {
      const g = sc.p(regRingAt);
      keep.push([g[0], g[1], 16]);
    }
    fitLabels(keep);
  }

  /* ---------- the strip ---------- */
  const PAD = [46, 14, 10, 22];
  function drawPlot(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot');
    if (!cv.clientWidth || !cv.clientHeight) return;
    const s = state.scene,
      D = m.D,
      title = $('plotTitle'),
      meta = $('plotMeta');
    if (s === 'socket') {
      title.innerHTML = L('八个槽：对角 ρ<sub>ii</sub>（紫）与行相干 Σ<sub>j≠i</sub>|ρ<sub>ij</sub>|（青）', 'Eight slots: diagonal ρ<sub>ii</sub> (violet) and row coherence Σ<sub>j≠i</sub>|ρ<sub>ij</sub>| (cyan)');
      meta.textContent = `Tr ρ = ${fstr(D.trace)} · Σ = ${fstr(D.coh)}`;
      const g = kit.plot(cv, { x: [-0.6, 7.6], y: [0, 1.3], pad: PAD });
      g.axes({ xTicks: range(8).map((i) => [i, String(i)]), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] });
      range(8).forEach((i) => {
        const on = i === m.socket.slot;
        g.rect(i - 0.34, 0, i - 0.02, Math.max(0.004, fval(D.diag[i])), P.violet, { alpha: on ? 0.95 : 0.5 });
        g.rect(i + 0.02, 0, i + 0.34, Math.max(0.004, fval(D.rowCoh[i])), P.cyan, { alpha: on ? 0.95 : 0.45 });
      });
      g.vline(m.socket.t, P.amber, { width: 1.6 });
    } else if (s === 'pinch') {
      title.innerHTML = L('D<sub>η</sub>：迹（墨）、纯度（紫）与相干份额 1 − η（青）', 'D<sub>η</sub>: trace (ink), purity (violet) and coherence share 1 − η (cyan)');
      meta.textContent = `η ${m.pinch.exact ? '= ' + ETA_TEXT[m.pinch.k] : approx(m.pinch.eta, 2)}`;
      const g = kit.plot(cv, { x: [-0.05, 1.05], y: [0, 1.18], pad: PAD });
      g.axes({ xTicks: ETA_TEXT.map((t, k) => [k / 4, t]), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] });
      const pd = fval(D.pDiag),
        po = fval(D.pOff);
      g.line([[0, 1], [1, 1]], P.ink, { width: 1.6, dash: [5, 4] });
      g.line(sample(60, (e) => [e, pd + (1 - e) ** 2 * po]), P.violet, { width: 1.8 });
      g.line(sample(2, (e) => [e, sign(D.coh) ? 1 - e : 0]), P.cyan, { width: 1.8 });
      PINCH[state.psi].forEach((pc, k) => {
        g.dot(k / 4, fval(pc.purity), P.violet, 3);
        g.dot(k / 4, sign(D.coh) ? fval(quo(pc.coh, D.coh)) : 0, P.cyan, 3);
      });
      g.vline(m.pinch.eta, P.amber, { width: 1.6 });
      g.dot(m.pinch.eta, pd + m.pinch.keep ** 2 * po, P.amber, 4);
    } else if (s === 'throat') {
      const th = m.throat;
      title.innerHTML = L('log<sub>2</sub> n：费米依次占素数（紫）对玻色堆进 2（青）', 'log<sub>2</sub> n: fermions take primes one by one (violet) against bosons piling into 2 (cyan)');
      meta.textContent = `p = ${th.p} · ${statWord(th.R)}`;
      const g = kit.plot(cv, { x: [-0.3, PACKETS + 0.3], y: [0, 16], pad: PAD });
      g.axes({ xTicks: range(PACKETS + 1).map((k) => [k, String(k)]), yTicks: [[0, '0'], [6, '6'], [15, '15']] });
      const fer = range(PACKETS + 1).map((k) => [k, Math.log2(Number(registers(k, 1).n))]),
        bos = range(PACKETS + 1).map((k) => [k, k]);
      g.line(fer, P.violet, { width: th.R.fermion ? 2.2 : 1.2, alpha: th.R.fermion ? 1 : 0.45 });
      g.line(bos, P.cyan, { width: th.R.fermion ? 1.2 : 2.2, alpha: th.R.fermion ? 0.45 : 1 });
      fer.forEach(([x, y]) => g.dot(x, y, P.violet, 2.6, { alpha: th.R.fermion ? 1 : 0.45 }));
      bos.forEach(([x, y]) => g.dot(x, y, P.cyan, 2.6, { alpha: th.R.fermion ? 0.45 : 1 }));
      g.vline(th.t, P.amber, { width: 1.6 });
    } else if (s === 'lift') {
      title.innerHTML = L('升力账本 F = λΛ − μ（模型）', 'Lift ledger F = λΛ − μ (model)');
      meta.textContent = `μ = ${fstr(MU)} · dτ/dt = ${fstr(CLOCK_RATE)}`;
      const g = kit.plot(cv, { x: [-0.05, 1.05], y: [-0.55, 0.75], pad: PAD });
      g.axes({ xTicks: LIFTS.map((l) => [fval(l.lam), fstr(l.lam)]), yTicks: [[-0.4, '−2/5'], [0, '0'], [0.6, '3/5']] });
      g.hline(0, P.ink, { alpha: 0.6 });
      g.area([[0.4, 0], [1, 0.6]], P.cyan, { alpha: 0.2, base: 0 });
      g.area([[0, -0.4], [0.4, 0]], P.magenta, { alpha: 0.22, base: 0 });
      g.line([[0, -0.4], [1, 0.6]], P.ink, { width: 1.8 });
      LIFTS.forEach((l) => g.dot(fval(l.lam), fval(l.F), sign(l.F) > 0 ? P.cyan : sign(l.F) < 0 ? P.magenta : P.ink, 3));
      g.vline(m.lift.lam, P.amber, { width: 1.6 });
      g.dot(m.lift.lam, m.lift.F, P.amber, 4);
    } else {
      title.innerHTML = L('五个分量的精确不变量', 'Exact invariants of the five components');
      meta.textContent = `${m.audit.k + 1}/5`;
      const g = kit.plot(cv, { x: [0.4, 5.6], y: [-0.6, 2.3], pad: PAD });
      g.axes({ xTicks: range(5).map((k) => [k + 1, String(k + 1)]), yTicks: [[0, '0'], [1, '1'], [2, '2']] });
      g.hline(0, P.ink, { alpha: 0.6 });
      COMPONENTS.forEach((c, k) => {
        const v = fval(c.value(m));
        g.rect(k + 1 - 0.26, 0, k + 1 + 0.26, Math.abs(v) < 1e-9 ? 0.02 : v, v < 0 ? P.magenta : k === 0 || k === 2 ? P.cyan : P.violet, { alpha: k === m.audit.k ? 0.92 : 0.45 });
      });
      g.vline(m.audit.k + 1, P.amber, { width: 1.6 });
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  function readings(m) {
    const D = m.D,
      i = m.socket.slot;
    put('roSocket', `ψ = ${psiText(D.psi)} · ‖ψ‖² = ${D.n2} · Tr ρ = ${fstr(D.trace)} · ${L('槽', 'slot')} ${i} · ρ${sub2(i)} = ${fstr(D.diag[i])} · ${L('行相干', 'row')} ${fstr(D.rowCoh[i])} · Σ|ρ<sub>ij</sub>| = ${fstr(D.coh)} · ${D.active}/56 · ${D.filled}/8`);
    const pc = m.pinch.cur;
    put('roPinch', `η = ${ETA_TEXT[m.pinch.k]} · Tr ρ<sub>η</sub> = ${fstr(pc.trace)} · Σ|ρ<sub>ij</sub>| = ${fstr(pc.coh)} · ${L('纯度', 'purity')} ${fstr(pc.purity)} = ${fstr(D.pDiag)} + ${fstr(pc.offMass)} · Φ(Φρ) = Φρ ${pc.idem ? L('成立', 'holds') : L('不成立', 'fails')}`);
    const R = m.throat.R;
    put('roThroat', `p = ${R.p} · ${R.turn}° · (−1)<sup>p</sup> = ${int(R.s)} · 5 ${R.s > 0n ? '+' : '−'} 5 = ${int(R.pair)} · k = ${R.k} · n = ${R.n} · ${expText(R)}`);
    const Lk = m.lift.L;
    put('roLift', `λ = ${fstr(Lk.lam)} · μ = ${fstr(MU)} · dτ/dt = ${fstr(CLOCK_RATE)} · Λ = ${fstr(LAMBDA_ROOT)} · F = ${fstr(Lk.pull)} − ${fstr(MU)} = ${sgnQ(Lk.F)} · Δτ<sub>root</sub> = ${fstr(MU)} + ${fstr(Lk.pull)} = ${fstr(Lk.tauRoot)}`);
    const c = COMPONENTS[m.audit.k];
    put('roAudit', `${m.audit.k + 1} · ${L(...c.name)} · ${c.inv(m)} · S² ≤ ${CLASSICAL.max} · (2√2)² = ${r2str(BELL_SQ)}`);
    const key = {
      socket: () => ['64 = 56 + 8', `Tr ρ = ${fstr(D.trace)} · ${D.active}/56 ${L('活跃', 'active')}`],
      pinch: () => [`Tr ρ<sub>η</sub> = ${fstr(pc.trace)}`, `Σ|ρ<sub>ij</sub>| = ${fstr(pc.coh)} · ${L('纯度', 'purity')} ${fstr(pc.purity)}`],
      throat: () => [`(−1)<sup>p</sup> = ${int(R.s)}`, `${statWord(R)} · n = ${R.n}${R.fermion ? ' · ' + L('无平方因子', 'squarefree') : ''}`],
      lift: () => [`F = ${sgnQ(Lk.F)}`, `dτ/dt = ${fstr(CLOCK_RATE)} · MODEL`],
      audit: () => [`(2√2)² = ${r2str(BELL_SQ)} > ${CLASSICAL.max}`, 'Φ(Φρ) = Φρ']
    }[state.scene]();
    put('roKey', key[0]);
    put('roKeySub', ' · ' + key[1]);
    put('roNote', L(`${L(...SCENE_NAME[state.scene][state.lens])}：读数由页面用整数与分数现算；θ* 与 35.26° 是浮点。`, `${L(...SCENE_NAME[state.scene][state.lens])}: readings computed by the page in integers and fractions; θ* and 35.26° are floating point.`));
    // the dials of the cards follow the state
    psiChips.set(String(state.psi), true);
    etaChips.set(String(Math.round(state.at.pinch)), true);
    passChips.set(String(state.passes), true);
    lamChips.set(String(Math.round(state.at.lift)), true);
    compChips.set(String(Math.round(state.at.audit)), true);
    $('hint').textContent =
      state.scene === 'socket'
        ? L('点矩阵的柱子选行 · 拖琥珀手柄换槽 · 拖空白处转视角 · 空格播放', 'click a prism to pick its row · drag the amber handle to change the slot · drag empty space to orbit · Space plays')
        : L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      socket: 'ρ = ψψ<sup>T</sup>/‖ψ‖² · 64 = 4³ = 56 + 8',
      pinch: 'D<sub>η</sub> = (1 − η)·id + η·Φ · 4³ = 8²',
      throat: '(−1)<sup>p</sup> · 5 + (−1)<sup>p</sup>·5 · n = Π p<sup>e</sup>',
      lift: 'dτ/dt = (1 − μ)/(1 + μ) · F = λ·2κ* − μ',
      audit: 'Φ² = Φ · ‖ρ‖² = ‖Φρ‖² + ‖ρ − Φρ‖² · (2√2)² = 8'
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
    rate: RAILS.socket.rate,
    step: 1,
    max: RAILS.socket.max,
    t: STILL.socket,
    format: (t) => {
      const v = settled(t),
        { k, f } = split2(v);
      switch (state.scene) {
        case 'socket':
          return `${L('槽', 'slot')} ${Math.min(Math.round(v), 7)}`;
        case 'pinch':
          return f > 0 ? `η ${approx(v / 4, 2)}` : `η = ${ETA_TEXT[Math.min(k, 4)]}`;
        case 'throat':
          return f > 0 ? `${L('波包', 'packet')} ${k + 1}` : `k = ${Math.min(k, PACKETS)}`;
        case 'lift':
          return f > 0 ? `λ ${approx(v / 5, 2)}` : `λ = ${fstr(LIFTS[Math.min(k, 5)].lam)}`;
        default:
          return `${L('分量', 'component')} ${Math.min(Math.round(v), 4) + 1}`;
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
  const psiChips = kit.chips($('psiChips'), 'psi', (v) =>
    steer(['socket', 'pinch', 'audit'].includes(state.scene) ? state.scene : 'socket', () => {
      state.psi = Number(v);
      title.key = '';
    })
  );
  const etaChips = kit.chips($('etaChips'), 'eta', (v) => steer('pinch', () => clock.set(Number(v))));
  const passChips = kit.chips($('passChips'), 'pass', (v) => steer('throat', () => (state.passes = Number(v))));
  const lamChips = kit.chips($('lamChips'), 'lam', (v) => steer('lift', () => clock.set(Number(v))));
  const compChips = kit.chips($('compChips'), 'comp', (v) => steer('audit', () => clock.set(Number(v))));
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
    if (!parked && p.still > 0) {
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.figure && !TRV.still && !TRV.reduceMotion && p.still > 0) bootAutoplay(p.still);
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

  /* ---------- the amber handle, and picking a prism of the matrix ---------- */
  const viewport = (p) => {
    const q = sc.p(p),
      b = $('cv').getBoundingClientRect();
    return { x: b.left + q[0], y: b.top + q[1], depth: q[2] };
  };
  /* a drag compares the pointer with the stops of the rail where they stood when the drag began (dragBase); the stops do
     not follow the drag, so the value never feeds back into its own target */
  let dragBase = null;
  handle.onpointerdown = (ev) => {
    if (ev.button !== 0 || TRV.still) return;
    ev.preventDefault();
    leave();
    dragging = ev.pointerId;
    dragBase = range(rail().max + 1).map((k) => sc.p(handleWorld(k)));
    handle.setPointerCapture(dragging);
    handle.classList.add('dragging');
  };
  handle.onpointermove = (ev) => {
    if (ev.pointerId !== dragging || !dragBase) return;
    const b = $('cv').getBoundingClientRect(),
      x = ev.clientX - b.left,
      y = ev.clientY - b.top;
    // the whole step of the rail nearest the pointer, the present one before others at the same distance
    let best = clock.t,
      gap = Infinity;
    dragBase.forEach((p, k) => {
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
  /* a click on the matrix (a press that does not move) picks the row of the prism under it; a drag still orbits */
  let press = null;
  stage.addEventListener('pointerdown', (ev) => {
    press = ev.target.closest('button, a, input, .chip') ? null : { x: ev.clientX, y: ev.clientY, id: ev.pointerId };
  });
  stage.addEventListener('pointerup', (ev) => {
    const p = press;
    press = null;
    if (!p || p.id !== ev.pointerId || hypot(ev.clientX - p.x, ev.clientY - p.y) > 5 || state.scene !== 'socket' || TRV.still) return;
    const hit = sc.hit(ev);
    if (!hit || hit.id !== 'matrix' || hit.face == null) return;
    leave();
    clock.set(Math.floor(hit.face / 6) >> 3);
  });

  /* ---------- the numbers of the drawer: computed once, when the page opens ---------- */
  const BENCH = (() => {
    const lead = DENS[0];
    return {
      socket: { cells: 64, carrier: CARRIER.length, socket: SOCKET.length, subcubes: SUBCUBES.map(([k, n]) => [k, n]) },
      states: DENS.map((D) => ({
        psi: D.psi,
        n2: String(D.n2),
        trace: fstr(D.trace),
        diag: D.diag.map(fstr),
        coh: fstr(D.coh),
        cohClosed: fstr(D.cohClosed),
        purity: fstr(D.purity),
        pDiag: fstr(D.pDiag),
        pDiagClosed: fstr(D.pDiagClosed),
        pOff: fstr(D.pOff),
        active: D.active,
        filled: D.filled
      })),
      pinch: PINCH.map((row) => row.map((pc) => ({ eta: fstr(pc.eta), trace: fstr(pc.trace), coh: fstr(pc.coh), purity: fstr(pc.purity), offMass: fstr(pc.offMass), idem: pc.idem }))),
      semigroup: { a: fstr(COMPOSE.a), b: fstr(COMPOSE.b), c: fstr(COMPOSE.c), holds: COMPOSE.holds },
      triad: fstr(TRIAD),
      octant: { cells: CELLS.length, positive: CELLS.filter((c) => c.det > 0n).length, classes: DET_CLASSES, diagonal: range(8).map((i) => CELLS[9 * i].digits.join('')), gramPositive: CELLS.every((c) => sign(c.gram) > 0) },
      registers: [1, 2, 3, 4].map((p) => {
        const R = registers(PACKETS, p);
        return { p, s: String(R.s), pair: String(R.pair), n: String(R.n), exps: R.exps, squarefree: R.squarefree };
      }),
      primorial: String(PRIMORIAL),
      lift: { mu: fstr(MU), clock: fstr(CLOCK_RATE), kstar: fstr(KSTAR), kappa11: fstr(KAPPA11), spread11: fstr(SPREAD11), lambda: fstr(LAMBDA_ROOT), F: LIFTS.map((l) => [fstr(l.lam), fstr(l.F)]), tauRoot: LIFTS.map((l) => [fstr(l.lam), fstr(l.tauRoot)]), elev: ELEV, dottie: DOTTIE },
      bell: { bell: r2str(BELL), square: r2str(BELL_SQ), classical: CLASSICAL.vals.map(String), max: String(CLASSICAL.max), all: CLASSICAL.all },
      lead: { coh: fstr(lead.coh), purity: fstr(lead.purity) }
    };
  })();
  const NUMBERS = {
    socket: () => L(`4³ = ${BENCH.socket.cells} = ${BENCH.socket.carrier} + ${BENCH.socket.socket}，七个外子立方体各 ${BENCH.socket.subcubes[0][1]} 格`, `4³ = ${BENCH.socket.cells} = ${BENCH.socket.carrier} + ${BENCH.socket.socket}, ${BENCH.socket.subcubes[0][1]} cells in each of the seven outer subcubes`),
    states: () =>
      BENCH.states
        .map((s) => `ψ = ${psiText(s.psi)}${L('：', ': ')}Tr ρ = ${s.trace}, Σ|ρ<sub>ij</sub>| = ${s.coh} (= ${s.cohClosed}), ${L('纯度', 'purity')} ${s.purity} = ${s.pDiag} + ${s.pOff}, ${s.active}/56, ${s.filled}/8`)
        .join(L('；', '; ')),
    pinch: () =>
      `ψ = ${psiText(STATES[0].psi)}${L('：', ': ')}η = ${ETA_TEXT.join(', ')} → Σ|ρ<sub>ij</sub>| = ${BENCH.pinch[0].map((p) => p.coh).join(', ')}, Tr = ${BENCH.pinch[0].map((p) => p.trace).join(', ')}, ${L('纯度', 'purity')} ${BENCH.pinch[0].map((p) => p.purity).join(', ')}; Φ(Φρ) = Φρ ${BENCH.pinch.every((row) => row.every((p) => p.idem)) ? L('全部成立', 'in every case') : L('有不成立的', 'fails somewhere')}; D<sub>1/4</sub> ∘ D<sub>1/2</sub> = D<sub>${BENCH.semigroup.c}</sub> ${BENCH.semigroup.holds ? L('成立', 'holds') : L('不成立', 'fails')}`,
    octant: () => `detGram3(1, pHalf, qHalf) = ${BENCH.triad}; ${BENCH.octant.positive}/${BENCH.octant.cells} det₃ &gt; 0, det₃ ∈ {${BENCH.octant.classes.map(([d, n]) => `${d}: ${n}`).join(', ')}}, ${BENCH.octant.gramPositive ? '64/64' : L('并非 64/64', 'not 64/64')} detGram3 &gt; 0; ${L('对角格的地址', 'addresses of the diagonal cells')} ${BENCH.octant.diagonal.join(', ')}`,
    registers: () => BENCH.registers.map((r) => `p = ${r.p}: (−1)<sup>p</sup> = ${int(r.s)}, 5 ${r.s === '1' ? '+' : '−'} 5 = ${int(r.pair)}, n<sub>6</sub> = ${r.n}${r.squarefree ? L('（无平方因子）', ' (squarefree)') : ''}`).join(L('；', '; ')),
    lift: () =>
      `μ = ${BENCH.lift.mu}, dτ/dt = ${BENCH.lift.clock}, κ(1, 1) = ${BENCH.lift.kappa11} = 1 − spread, Λ = 2κ* = ${BENCH.lift.lambda}, F(λ) = ${BENCH.lift.F.map((x) => x[1]).join(', ')}, Δτ<sub>root</sub>(λ) = μ + λΛ = ${BENCH.lift.tauRoot.map((x) => x[1]).join(', ')} ${L('（λ = 0 … 1）', '(λ = 0 … 1)')}; [1,1,1] ${approx(BENCH.lift.elev, 2)}°; θ* ${approx(BENCH.lift.dottie.theta, 6)} (${approx(BENCH.lift.dottie.deg, 2)}°), ${L('Lean 的收缩界在 n ≤ 20 上', 'the Lean contraction bound for n ≤ 20')} ${BENCH.lift.dottie.ok ? L('成立', 'holds') : L('不成立', 'fails')}`,
    bell: () => `bell = ${BENCH.bell.bell}, bell² = ${BENCH.bell.square}; ${L('16 种确定性取值', '16 deterministic assignments')} S ∈ {${[...new Set(BENCH.bell.classical)].map(int).join(', ')}}, S² ≤ ${BENCH.bell.max}`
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
    /** The live state with its exact readings (fractions as [p, q] strings). */
    state() {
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
        psi: STATES[state.psi].psi,
        socket: { slot: m.socket.slot, diag: m.D.diag[m.socket.slot], row: m.D.rowCoh[m.socket.slot], trace: m.D.trace, coh: m.D.coh, active: m.D.active },
        pinch: { k: m.pinch.k, eta: ETAS[m.pinch.k], trace: m.pinch.cur.trace, coh: m.pinch.cur.coh, purity: m.pinch.cur.purity, offMass: m.pinch.cur.offMass, idem: m.pinch.cur.idem },
        throat: { p: m.throat.p, k: m.throat.k, f: m.throat.f, s: m.throat.R.s, pair: m.throat.R.pair, n: m.throat.R.n, exps: m.throat.R.exps, squarefree: m.throat.R.squarefree },
        lift: { k: m.lift.k, lam: m.lift.L.lam, F: m.lift.L.F, tauRoot: m.lift.L.tauRoot, mu: MU, clock: CLOCK_RATE, lambda: LAMBDA_ROOT },
        audit: { k: m.audit.k, key: COMPONENTS[m.audit.k].key, bellSq: BELL_SQ, classicalMax: CLASSICAL.max },
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    /** The numbers of the drawer. */
    bench: () => plain(BENCH),
    presets: plain(PRESETS),
    /** Open a card as a reader does. */
    setPreset: (id) => cards.pick(id),
    /** The mathematics of the page, without touching it. */
    density: (k = state.psi) => plain({ rho: DENS[k].rho, trace: DENS[k].trace, coh: DENS[k].coh, purity: DENS[k].purity }),
    decohere: (k = state.psi, e = 2) => plain(PINCH[k][e]),
    cells: () => plain(CELLS.map((c) => ({ addr: c.addr, i: c.i, j: c.j, det: c.det, gram: c.gram, tri: c.tri }))),
    chair: () => ({ carrier: CARRIER.map((c) => c.slice()), socket: SOCKET.map((c) => c.slice()) }),
    registers: (k, p) => plain(registers(k, p)),
    /** The stops of λ as { k, lam, pull, F }; the root step of each stop is bench().lift.tauRoot and state().lift.tauRoot. */
    lifts: () => plain(LIFTS.map(({ k, lam, pull, F }) => ({ k, lam, pull, F }))),
    classical: () => plain(CLASSICAL),
    /** Viewport coordinates of the amber handle at the rail value v, for drag targets. */
    dragTarget: (v) => viewport(handleWorld(v)),
    /** Viewport coordinates of the top of the prism (i, j) of the matrix on card 1. */
    prismTarget: (i, j) => viewport(prismTop(DENS[state.psi], i, j))
  });
  window.__Q_PROTOTILE__ = PROBE;
  window.__viz = PROBE;
  window.TRV_THUMB = () => {
    cards.pick(DEFAULT);
    clock.pause();
    clock.set(STILL.socket);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
