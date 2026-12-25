/* OMEGA//OCTARCON-64 · 八分弧元 Octarcon（Klein64）全息结构蓝图解剖仪 · Octarcon (Klein64) holographic blueprint
   dissector (Chapter 39, §39.11)
   World (kit.solid): z up. One assembly in three layers that switch on and off, and one cut:
     mesh    the octant E1/8 turned so that its diagonal [1:1:1] points up: a solid wedge (three quarter-disc walls) under
             the cap of 4^L cells of L integer midpoint splits; at L = 3 the 64 cells all have detGram3 > 0, fall into
             15 curvatures and 19 edge overlaps, and their angle excesses add to a quarter turn; the vertex norms light the
             contiguous primes 2 … 13 (the counterfactual L = 4 misses 31, 37 and 47); cell 0 is the fish-eye;
     klein   the figure-eight Klein bottle round the wedge, its two Möbius bands cyan and violet, sewn along the seam
             v = π/2 that closes only after two turns (u ∈ [0, 4π]): the waist κ* = 1/2; the Flamm throat through the
             fish-eye with the θ* core at its waist, eight reflux streams [1:k] ↔ [k:1] and the spin parity: after p
             passes the lift has the sign (−1)^p, r^(3p) = (−1)^p for the rotor r = (1, 1, 1, 1)/2;
     chair   the deck below: the 8 × 8 bar prisms of ρ_η and the 4 × 4 × 4 Superchair44 (56 carrier cells for the 56
             off-diagonal entries, 8 [1:1:1] socket cells for the diagonal), and the unimodular clock M = [[7, 6], [1, 1]];
     cut     the meridian plane through the [1:1:1] axis that faces the viewer: the near half of the shells goes.
   Five cards, one scene each: the rail is L, the passes p, η, η or the station. Fractions are pairs of big integers
   [p, q], q > 0; a number is printed after = only when the printed digits are the value, after ≈ when they round it.
   The drawing uses floating point; the readings use integers and fractions. Colours come from TRV.palette at every
   frame: cyan, violet, magenta and ink on the stage; amber only for the current quantity, its handle and halo.
   Read-only probe: window.__OCTARCON_64__ (also window.__viz). */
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
    ONE = whole(1),
    TWO = whole(2);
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
  const int = (n) => String(n).replace('-', '−');
  const fstr = ([p, q]) => int(p) + (q === 1n ? '' : '/' + q);
  /** A fraction in d decimals, rounded to the nearest: the text, and whether the decimal is the fraction itself. */
  function decimals([p, q], d) {
    const a = babs(p) * 10n ** BigInt(d),
      k = (2n * a + q) / (2n * q),
      s = String(k).padStart(d + 1, '0');
    return { text: (p < 0n && k > 0n ? '−' : '') + s.slice(0, s.length - d) + (d ? '.' + s.slice(s.length - d) : ''), exact: a === k * q };
  }
  /* The relation before a printed number, one rule for the whole page: = stands before digits that are the value
     itself; digits that only round the value stand after ≈. */
  function rel(q, x, d = 4) {
    if (q && !(abs(fval(q) - x) <= 1e-9 * Math.max(1, abs(x)))) q = null;
    const { text, exact } = q ? decimals(q, d) : { text: fmt(x, d), exact: false };
    return exact ? `= ${text}` : `≈ ${text}`;
  }
  const approx = (x, d = 4) => rel(null, x, d);
  const relQ = (q, d = 4) => rel(q, fval(q), d);
  const both = (q, d = 4) => (q[1] === 1n ? fstr(q) : `${fstr(q)} ${relQ(q, d)}`);
  const sqs = (q) => `(${fstr(q)})²`;
  const QUARTERS = range(5).map((k) => frac(BigInt(k), 4n));
  const Q_TEXT = QUARTERS.map(fstr);
  const VOUCHERS = [frac(0n), frac(1n, 8n), frac(1n, 4n), frac(1n, 2n), frac(3n, 4n)];

  /* ---------- layer 1: the octant E1/8 and its integer midpoint splits, L = 0 … 4 ---------- */
  const vadd = (a, b) => a.map((x, i) => x + b[i]);
  const bdot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0n);
  const bn2 = (v) => bdot(v, v);
  const det3 = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  /** One midpoint split: the middle child first (so cell 0 of every level is the fish-eye round [1:1:1]), then the
      corners at a, b and c; every child keeps the orientation of its parent. */
  const splitTri = ([a, b, c]) => {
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
  const OCT = [
    [1n, 0n, 0n],
    [0n, 1n, 0n],
    [0n, 0n, 1n]
  ];
  const LEVELS = [[{ v: OCT, addr: '' }]];
  for (let l = 1; l <= 4; l++) LEVELS.push(LEVELS[l - 1].flatMap((c) => splitTri(c.v).map((v, d) => ({ v, addr: c.addr + d }))));
  /** detGram3 of the three directions of a cell: det²/(‖a‖²‖b‖²‖c‖²). */
  const cellGram = (t) => {
    const d = det3(...t);
    return frac(d * d, bn2(t[0]) * bn2(t[1]) * bn2(t[2]));
  };
  const edgeKappa = (a, b) => frac(bdot(a, b) ** 2n, bn2(a) * bn2(b));
  const vkey = (v) => v.join(',');
  const cellKey = (t) => t.map(vkey).sort().join('|');
  const PRIME_LIST = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
  const SIX = PRIME_LIST.slice(0, 6);
  const factorsOf = (n) => {
    const out = [];
    let x = n;
    for (let d = 2; d * d <= x; d++)
      while (x % d === 0) {
        if (!out.includes(d)) out.push(d);
        x /= d;
      }
    if (x > 1 && !out.includes(x)) out.push(x);
    return out;
  };
  /** The spherical excess of a cell (floating point): tan(E/2) = |a·(b × c)| / (|a||b||c| + (a·b)|c| + (b·c)|a| + (c·a)|b|). */
  function excessOf(t) {
    const [a, b, c] = t.map((v) => v.map(Number));
    const la = norm(a),
      lb = norm(b),
      lc = norm(c);
    return 2 * Math.atan2(abs(Number(det3(...t))), la * lb * lc + dot(a, b) * lc + dot(b, c) * la + dot(c, a) * lb);
  }
  /** Everything a level shows: cells, detGram3 > 0, the curvature and edge species, the excess, the vertex norms, the
      primes they light and the gaps below the largest, and the closed loops of d₀f for f = ‖v‖². */
  const LEVEL = LEVELS.map((cells, l) => {
    const V = new Map(),
      E = new Map();
    for (const c of cells)
      c.v.forEach((x, i) => {
        V.set(vkey(x), x);
        const y = c.v[(i + 1) % 3];
        E.set([vkey(x), vkey(y)].sort().join('|'), [x, y]);
      });
    const verts = [...V.values()];
    const norms = [...new Set(verts.map((x) => Number(bn2(x))))].sort((a, b) => a - b);
    const primes = [...new Set(norms.flatMap(factorsOf))].sort((a, b) => a - b);
    const maxP = primes.length ? primes[primes.length - 1] : 0;
    const f = (v) => bn2(v);
    return {
      l,
      cells: cells.length,
      vertices: verts.length,
      edges: E.size,
      verts,
      norms,
      primes,
      maxP,
      gaps: PRIME_LIST.filter((p) => p < maxP && !primes.includes(p)),
      contiguous: primes.every((p, i) => p === PRIME_LIST[i]),
      positive: cells.filter((c) => det3(...c.v) > 0n && sign(cellGram(c.v)) > 0).length,
      species: new Set(cells.map((c) => fstr(cellGram(c.v)))).size,
      edgeSpecies: new Set([...E.values()].map(([a, b]) => fstr(edgeKappa(a, b)))).size,
      excess: cells.reduce((s, c) => s + excessOf(c.v), 0) / TAU,
      loops: cells.filter((c) => c.v.reduce((s, x, i) => s + f(c.v[(i + 1) % 3]) - f(x), 0n) === 0n).length
    };
  });
  /** Where each prime first lights: the least level, and at every level the vertex of least norm it divides. */
  const LIGHT = Object.fromEntries(PRIME_LIST.map((p) => [p, LEVEL.findIndex((lv) => lv.primes.includes(p))]));
  const SOURCES = LEVEL.map((lv) =>
    Object.fromEntries(
      SIX.map((p) => {
        const hits = lv.verts.filter((v) => Number(bn2(v)) % p === 0).sort((a, b) => Number(bn2(a) - bn2(b)) || vkey(a).localeCompare(vkey(b)));
        return [p, hits[0] || null];
      })
    )
  );
  /** Adding the oriented boundaries of the four children of a parent: the inner edges cancel in pairs and the six halves
      of the parent's boundary remain, in its direction. */
  const CANCEL = (() => {
    let parents = 0,
      ok = 0;
    for (let l = 1; l <= 3; l++)
      for (const par of LEVELS[l - 1]) {
        parents++;
        const tally = new Map();
        const put = (x, y) => {
          const k = vkey(x) + '>' + vkey(y),
            r = vkey(y) + '>' + vkey(x);
          if (tally.has(r)) {
            const n = tally.get(r) - 1;
            if (n) tally.set(r, n);
            else tally.delete(r);
          } else tally.set(k, (tally.get(k) || 0) + 1);
        };
        for (const ch of splitTri(par.v)) for (let i = 0; i < 3; i++) put(ch[i], ch[(i + 1) % 3]);
        const [a, b, c] = par.v,
          ab = vadd(a, b),
          bc = vadd(b, c),
          ca = vadd(c, a);
        const halves = [
          [a, ab],
          [ab, b],
          [b, bc],
          [bc, c],
          [c, ca],
          [ca, a]
        ];
        if (tally.size === 6 && halves.every(([x, y]) => tally.get(vkey(x) + '>' + vkey(y)) === 1)) ok++;
      }
    return { parents, ok };
  })();
  /** detGram3 of integer quaternions, as in the Lean boxes: 1 + 2·bargmann3 − κ(a, b) − κ(b, c) − κ(c, a). */
  const B = (x) => BigInt(x);
  const qdot = (a, b) => a.reduce((s, x, i) => s + B(x) * B(b[i]), 0n);
  const kq = (a, b) => frac(qdot(a, b) ** 2n, qdot(a, a) * qdot(b, b));
  const detGram3Q = (a, b, c) => minus(minus(minus(plus(ONE, times(TWO, frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qdot(a, a) * qdot(b, b) * qdot(c, c)))), kq(a, b)), kq(b, c)), kq(c, a));
  const TRIAD = detGram3Q([1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 1, 0]);
  /** The six norm-five generators (1, ±2, 0, 0), (1, 0, ±2, 0), (1, 0, 0, ±2): ‖g‖² and κ(g) = w²/‖g‖². */
  const LPS = (() => {
    const gens = [];
    for (let k = 1; k <= 3; k++)
      for (const s of [2, -2]) {
        const g = [1, 0, 0, 0];
        g[k] = s;
        gens.push(g);
      }
    return { count: gens.length, norm5: gens.filter((g) => qdot(g, g) === 5n).length, kappa: gens.map((g) => frac(B(g[0]) ** 2n, qdot(g, g))).filter((q) => same(q, frac(1n, 5n))).length };
  })();
  /** The jets ℚ[η]/(η³): ⟨a₀, a₁, a₂⟩; kappaJetAt(1) is the inverse of ⟨2, 2, 1⟩, and η³ = 0. */
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const ETA_J = [ZERO, ONE, ZERO];
  const JET = { kappa1: jinv([TWO, TWO, ONE]), cube: jmul(jmul(ETA_J, ETA_J), ETA_J) };
  /** d₂(d₁e) on V = {0, 1, 2, 3} for an integer 1-cochain e: all 256 values. */
  const D2D1 = (() => {
    const e = (x, y) => ((3 * x * x - 2 * y + x * y) % 7) - 3;
    const d1 = (g) => (x, y, z) => g(y, z) + g(x, y) - g(x, z);
    const d2 = (F) => (x, y, z, w) => F(y, z, w) + F(x, y, w) - (F(x, z, w) + F(x, y, z));
    const h = d2(d1(e));
    let zero = 0;
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) for (let w = 0; w < 4; w++) if (h(x, y, z, w) === 0) zero++;
    return { zero, total: 256 };
  })();

  /* ---------- the halting lock: a FRACTRAN run whose register is the product of the primes lit at level L ---------- */
  const TOKENS = [59n, 61n, 67n];
  const PROG = [
    [2n * 61n, 59n],
    [3n * 5n * 67n, 61n],
    [7n * 11n * 13n, 67n]
  ];
  const PROG_TEXT = '[2·61/59, 3·5·67/61, 7·11·13/67]';
  /** One step: the first rule in program order whose denominator divides n, or null (halted). */
  const fstep = (n) => {
    for (const [num, den] of PROG) if (n % den === 0n) return (n / den) * num;
    return null;
  };
  const frun = (k, n) => {
    for (let i = 0; i < k; i++) {
      const m = fstep(n);
      if (m === null) break;
      n = m;
    }
    return n;
  };
  const register = (n) => TOKENS.reduce((x, t) => (x % t === 0n ? x / t : x), n);
  const HALT = (() => {
    const runs = range(8).map((k) => frun(k, 59n));
    const haltAt = runs.findIndex((n) => fstep(n) === null);
    const regs = runs.map(register);
    const primesOf = (n) => factorsOf(Number(n)).sort((a, b) => a - b).join(',');
    return {
      runs,
      regs,
      haltAt,
      stable: range(5).every((x) => runs[haltAt + x] === runs[haltAt]),
      matches: range(4).every((l) => primesOf(regs[l]) === LEVEL[l].primes.join(',')),
      firstRule: runs.slice(0, haltAt).map((n) => PROG.findIndex(([, den]) => n % den === 0n))
    };
  })();
  const HURWITZ = (() => {
    const reps = [[2, 0, 0, 0]];
    for (const s of range(8)) reps.push([1, s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1]);
    reps.push([0, 2, 0, 0], [0, 0, 2, 0], [0, 0, 0, 2]);
    return { count: reps.length, unit: reps.filter((u) => qdot(u, u) === 4n).length, rotor: reps.some((u) => u.join() === '1,1,1,1') };
  })();

  /* ---------- layer 2: the Klein throat, the spin parity and the reflux ---------- */
  const qmul = ([a1, b1, c1, d1], [a2, b2, c2, d2]) => [a1 * a2 - b1 * b2 - c1 * c2 - d1 * d2, a1 * b2 + b1 * a2 + c1 * d2 - d1 * c2, a1 * c2 - b1 * d2 + c1 * a2 + d1 * b2, a1 * d2 + b1 * c2 - c1 * b2 + d1 * a2];
  /** r = (1, 1, 1, 1)/2, the rotor of 120° about [1:1:1]: rⁿ = num/2ⁿ, reduced; kappa_spin(1, rⁿ) = (den + num₀)/(2·den). */
  const BEATS = (() => {
    let q = [1n, 0n, 0n, 0n],
      den = 1n;
    const out = [];
    for (let n = 0; n <= 12; n++) {
      const g = q.reduce((x, y) => bgcd(x, y), den);
      const num = q.map((x) => x / g),
        d = den / g;
      out.push({ n, num, den: d, unitNorm: bdot(num, num) === d * d, kspin: frac(d + num[0], 2n * d) });
      q = qmul(q, [1n, 1n, 1n, 1n]);
      den *= 2n;
    }
    return out;
  })();
  const PASSES = range(5).map((p) => {
    const b = BEATS[3 * p],
      s = p % 2 ? -1 : 1;
    return { p, turn: 360 * p, sign: s, rotorOk: b.den === 1n && b.num[0] === BigInt(s) && b.num.slice(1).every((x) => x === 0n), amp: s > 0 ? 2 : 0 };
  });
  const PRIMORIAL = SIX.reduce((a, b) => a * BigInt(b), 1n);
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
  const BOSE = { register: 2n ** 6n, mu: mobius(2n ** 6n) };
  /** Jordan–Wigner on N = 3 modes (8 × 8, rows and columns indexed by three bits): fullC(j) = Z ⊗ … ⊗ |0⟩⟨1| ⊗ 1 ⊗ …,
      with c c† + c† c = 1, c² = 0, and {c_i, c_j} = 0 for i ≠ j, all in integers. */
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
  /** The throat swap (x, y, z) ↦ (y, x, z) on the 64 cells of L = 3: onto the same 64 cells, each turned over (det < 0)
      with its detGram3 kept. */
  const SWAP = (() => {
    const cells = LEVELS[3],
      keys = new Set(cells.map((c) => cellKey(c.v)));
    const img = cells.map((c) => c.v.map(([x, y, z]) => [y, x, z]));
    return { count: cells.length, onto: new Set(img.map(cellKey)).size === cells.length && img.every((t) => keys.has(cellKey(t))) ? cells.length : 0, flipped: img.filter((t) => det3(...t) < 0n).length, kept: img.filter((t, i) => same(cellGram(t), cellGram(cells[i].v))).length };
  })();
  /** κ(p, q) = q²/(p² + q²) and spread(p, q) = p²/(p² + q²): the throat sends [1:k] to [k:1]. */
  const kappaPQ = (p, q) => frac(q * q, p * p + q * q),
    spreadPQ = (p, q) => frac(p * p, p * p + q * q);
  const FLIPS = [1n, 2n, 3n, 4n].map((k) => ({ k, up: kappaPQ(1n, k), down: kappaPQ(k, 1n), spread: spreadPQ(1n, k), sum: plus(kappaPQ(1n, k), spreadPQ(1n, k)) }));
  const KSTAR = kappaPQ(1n, 1n),
    KSCALE = kappaPQ(2n, 2n);
  /** Isotropic Schwarzschild with M = 1: A(r) = r(1 + 1/(2r))², ι(r) = 1/(4r). */
  const ISO = (() => {
    const A = (r) => times(r, sq(plus(ONE, quo(ONE, times(TWO, r)))));
    const inv = (r) => quo(ONE, times(whole(4), r));
    const rs = [frac(1n, 8n), frac(1n, 4n), frac(1n, 2n), ONE, TWO];
    const rows = rs.map((r) => ({ r, A: A(r), inv: inv(r), mirror: same(A(inv(r)), A(r)), back: same(inv(inv(r)), r) }));
    return { rows, min: A(frac(1n, 2n)), floorOk: rows.every((x) => cmp(x.A, TWO) >= 0), onlyHalf: rows.filter((x) => same(x.A, TWO)).map((x) => fstr(x.r)) };
  })();
  /** The Euler characteristic by counting a grid: a 24 × 12 Klein grid, two 24 × 6 Möbius strips and their seam. */
  const CHI = (() => {
    const nu = 24,
      nv = 12,
      m = 6;
    const klein = nu * nv - 2 * nu * nv + nu * nv;
    const mob = nu * (m + 1) - (nu * m + nu * (m + 1)) + nu * m;
    const seam = nu - nu;
    return { klein, mob, seam, glued: mob + mob - seam };
  })();
  const DOTTIE = (() => {
    let x = 1;
    for (let k = 0; k < 400; k++) x = cs(x);
    return x;
  })();

  /* ---------- layer 3: the density field ρ_η of an integer state, Superchair44 and the unimodular clock ---------- */
  const PSIS = [
    [1, 1, 1, 1, 1, 1, 1, 1],
    [2, 1, 1, 1, 1, 1, 1, 0],
    [2, 2, 1, 1, 1, 1, 0, 0]
  ].map((a) => a.map(BigInt));
  const PSI_TEXT = ['[1<sup>8</sup>]', '[2,1,1,1,1,1,1,0]', '[2,2,1,1,1,1,0,0]'];
  const DENS = PSIS.map((psi) => {
    const N2 = psi.reduce((s, x) => s + x * x, 0n),
      D4 = psi.reduce((s, x) => s + x ** 4n, 0n);
    return { psi, N2, N4: N2 * N2, D4, rho0: psi.map((a) => psi.map((b) => frac(a * b, N2))) };
  });
  const rhoAt = (d, eta) => d.rho0.map((row, i) => row.map((x, j) => (i === j ? x : times(x, minus(ONE, eta)))));
  /** The ledger of ρ_η: P = Σ entries² split into the diagonal (the pinching Φρ) and the rest, S_Ω = 1 − P and its closed
      form η(2 − η)(N⁴ − D₄)/N⁴, Φ(Φρ) = Φρ, and the Hadamard coordinates H₈ρ₀H₈/8 of the state. */
  function ledgerOf(k, e) {
    const d = DENS[k],
      eta = QUARTERS[e],
      rho = rhoAt(d, eta);
    let diag = ZERO,
      off = ZERO;
    rho.forEach((row, i) => row.forEach((x, j) => (i === j ? (diag = plus(diag, sq(x))) : (off = plus(off, sq(x))))));
    const P = plus(diag, off),
      S = minus(ONE, P);
    const closed = times(times(eta, minus(TWO, eta)), frac(d.N4 - d.D4, d.N4));
    const pinch = rho.map((row, i) => row.map((x, j) => (i === j ? x : ZERO)));
    const idem = pinch.every((row, i) => row.every((x, j) => same(x, i === j ? pinch[i][i] : ZERO)));
    const trace = rho.reduce((t, row, i) => plus(t, row[i]), ZERO);
    return { k, e, eta, rho, diag, off, P, S, closed, match: same(S, closed), idem, sum: plus(P, S), floor: frac(d.D4, d.N4), trace };
  }
  const LEDGERS = PSIS.map((_, k) => range(5).map((e) => ledgerOf(k, e)));
  const pF = (k, eta) => {
    const f = fval(LEDGERS[k][4].floor);
    return f + (1 - eta) ** 2 * (1 - f);
  };
  const EPS_SELF = frac(1n, 8n);
  /** The Sylvester H₈ (the characters χ_S on three gates): H₈H₈ᵀ = 8I; the Hadamard coordinates of each state. */
  const H8 = range(8).map((i) => range(8).map((j) => {
    let x = i & j,
      c = 0;
    while (x) {
      c += x & 1;
      x >>= 1;
    }
    return c % 2 ? -1n : 1n;
  }));
  const WALSH = (() => {
    const ortho = H8.every((r, i) => H8.every((s, j) => r.reduce((t, x, k) => t + x * s[k], 0n) === (i === j ? 8n : 0n)));
    const coords = DENS.map((d) => {
      const Hr = H8.map((row) => range(8).map((j) => row.reduce((s, x, k) => plus(s, times(whole(x), d.rho0[k][j])), ZERO)));
      const C = Hr.map((row) => range(8).map((j) => quo(row.reduce((s, x, k) => plus(s, times(x, whole(H8[k][j]))), ZERO), whole(8))));
      return C.every((row, i) => row.every((x, j) => i === j || sign(x) === 0));
    });
    return { ortho, diagonal: coords };
  })();
  /** The 4 × 4 × 4 grid: the 56 carrier cells (not all coordinates ≥ 2) and the 8 cells of the [1:1:1] socket. */
  const CARRIER = [],
    SOCKET = [];
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) (x >= 2 && y >= 2 && z >= 2 ? SOCKET : CARRIER).push([x, y, z]);
  /** The off-diagonal places (i, j), i ≠ j, in lexicographic order: carrier cell k holds entry OFFS[k]. */
  const OFFS = [];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if (i !== j) OFFS.push([i, j]);
  /** The unimodular clock M = [[7, 6], [1, 1]]: trace 8, determinant 1, the orbit of [7:1] and its cross determinants. */
  const CLOCK = (() => {
    const M = [
      [7n, 6n],
      [1n, 1n]
    ];
    const orbit = [[7n, 1n]];
    for (let k = 0; k < 2; k++) {
      const [x, y] = orbit[k];
      orbit.push([M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y]);
    }
    const crossDet = range(2).map((k) => orbit[k][0] * orbit[k + 1][1] - orbit[k + 1][0] * orbit[k][1]);
    return { M, trace: M[0][0] + M[1][1], det: M[0][0] * M[1][1] - M[0][1] * M[1][0], orbit, crossDet, ratios: orbit.map(([x, y]) => frac(x, y)), slope: 3 + Math.sqrt(15) };
  })();
  const ORBIT_TEXT = CLOCK.orbit.map(([x, y]) => `[${x}:${y}]`).join(' → ');

  /* ---------- card 4: the Cayley layers, the static clock on the Flamm throat and the θ* voucher ---------- */
  const cayleyX = (p, q) => frac(q * q - p * p, p * p + q * q);
  const cayleyY = (p, q) => frac(p * q + q * p, p * p + q * q);
  /** The layer ν = p/q: clock rate X, R = Y, X² + Y², r/r_s = 1/R² and the Flamm coordinate w = 2X/R of r. */
  const CAYLEY = QUARTERS.map(([p, q]) => {
    const X = cayleyX(p, q),
      Y = cayleyY(p, q);
    return { nu: [p, q], X, Y, sum: plus(sq(X), sq(Y)), rOver: sign(Y) ? quo(ONE, sq(Y)) : null, w: sign(Y) ? quo(times(TWO, X), Y) : null };
  });
  /** A static clock of rate X that receives the energy v climbs to √(1 − r_s/r′) = X + v while X + v < 1, else escapes. */
  function liftOf(layer, v) {
    const a = plus(layer.X, v);
    if (cmp(a, ONE) < 0) return { a, escape: false, rOver: quo(ONE, minus(ONE, sq(a))) };
    return { a, escape: sign(v) > 0, rOver: null, left: minus(a, ONE) };
  }
  const TAX = frac(1n, 8n);
  /** The two ledgers of a voucher v drawn on the entropy S: covered while v ≤ S; then S − v below, v + τ_tax above and
      ΔS = τ_tax. Without a voucher nothing moves. */
  function voucherOf(S, v) {
    if (sign(v) === 0) return { issued: false, covered: true, low: S, up: ZERO, dS: ZERO };
    if (cmp(v, S) > 0) return { issued: false, covered: false, low: S, up: ZERO, dS: ZERO };
    const low = minus(S, v),
      up = plus(v, TAX);
    return { issued: true, covered: true, low, up, dS: minus(plus(low, up), S) };
  }

  /* ---------- card 5: four names, one common factor; the nine stations ---------- */
  const NAMES = [
    { key: 'octarcon', name: 'Octarcon Q<sub>Ω</sub>', from: ['4³ 个胞、κ 射流的常数项', '4³ cells, the constant term of the κ jet'], factor: [LEVELS[3].length, JET.kappa1[0]] },
    { key: 'klein64', name: 'Klein64 K<sub>64</sub>', from: ['穿喉的 64 → 64、[1:1] 的翻面不动点', 'the 64 → 64 of the throat, the fixed point [1:1] of the flip'], factor: [SWAP.onto, FLIPS[0].up] },
    { key: 'kleinoplex', name: 'Kleinoplex Δ<sub>Ω</sub>', from: ['30030 的无平方因子因数、κ(2, 2)', 'the squarefree divisors of 30030, κ(2, 2)'], factor: [Number(FERMI.states), KSCALE] },
    { key: 'taiji', name: 'Taiji Prototile T<sub>Ω</sub>', from: ['56 + 8 个胞、spread(1, 1)', '56 + 8 cells, spread(1, 1)'], factor: [CARRIER.length + SOCKET.length, spreadPQ(1n, 1n)] }
  ];
  const COMMON = NAMES.every((n) => n.factor[0] === 64 && same(n.factor[1], KSTAR));
  const STATIONS = [
    { key: 'qp3', name: ['底层流形 QP³', 'Carrier manifold QP³'], inv: () => `κ(3, 4) + spread(3, 4) = ${fstr(kappaPQ(3n, 4n))} + ${fstr(spreadPQ(3n, 4n))} = ${fstr(plus(kappaPQ(3n, 4n), spreadPQ(3n, 4n)))} · κ(2, 2) = ${fstr(KSCALE)}`, anchors: ['kappa_add_spread_eq_one', 'kappa_scale'] },
    { key: 'e18', name: ['局部原胞 E₁/₈', 'Local prototile E₁/₈'], inv: () => `detGram3(1, pHalf, qHalf) = ${fstr(TRIAD)} · Σ E = 1/4 ${L('圈', 'turn')}`, anchors: ['orthogonal_triad_excess_quarter', 'detGram3_nonneg'] },
    { key: 'l3', name: ['停机微格 L = 3', 'Halting micro-mesh L = 3'], inv: () => `${LEVEL[3].positive}/${LEVEL[3].cells} detGram3 > 0 · ${HALT.runs.slice(0, HALT.haltAt + 1).join(' → ')} · η³ = 0 · ‖(1, 2, 0, 0)‖² = 5`, anchors: ['fractran_step_iff', 'fractran_stable', 'var_cube', 'lps_norm_five', 'sum_d0_loop', 'd2_d1', 'd2_eq_zero_iff'] },
    { key: 'kOmega', name: ['全局拓扑 K<sub>Ω</sub>', 'Global topology K<sub>Ω</sub>'], inv: () => `χ = ${CHI.mob} + ${CHI.mob} − ${CHI.seam} = ${CHI.glued} · A(M/2) = ${fstr(ISO.min)}M · κ* = ${fstr(KSTAR)}`, anchors: ['isotropic_schwarzschild_throat_and_inversion_isometry', 'riemannHypothesis'] },
    { key: 'spin', name: ['自旋统计 ±1', 'Spin–statistics ±1'], inv: () => `r³ = −1 · r⁶ = 1 · c c† + c† c = 1 (${JW.car}/${JW.N})`, anchors: ['g120_spin_six_beat_orbit', 'circle_double_cover_history_lift', 'fullC_CAR', 'hurwitz_core_unit'] },
    { key: 'split', name: ['代数分账 56 + 8', 'Algebraic split 56 + 8'], inv: () => `${CARRIER.length} + ${SOCKET.length} = 64 · ${fstr(LEDGERS[0][0].diag)} + ${fstr(LEDGERS[0][0].off)} = ${fstr(LEDGERS[0][0].P)} · H₈H₈ᵀ = 8I`, anchors: ['pinching_hilbert_schmidt_pythagorean', 'pinching_discarded_coherence_mass', 'agreement_walsh_moments'] },
    { key: 'clock', name: ['跨级生时 M', 'Cross-scale clock M'], inv: () => `Tr M = ${CLOCK.trace} · det M = ${CLOCK.det} · ${ORBIT_TEXT}`, anchors: [] },
    { key: 'thermo', name: ['热力引力 P + S = 1', 'Thermo-gravity P + S = 1'], inv: () => `P(1) = ${fstr(LEDGERS[0][4].P)} · S(1) = ${fstr(LEDGERS[0][4].S)} · ${sqs(CAYLEY[2].X)} + ${sqs(CAYLEY[2].Y)} = 1 · ΔS = +${fstr(TAX)}`, anchors: ['finite_record_pinching_idempotent', 'fourier_phase_damping_fixed_iff'] },
    { key: 'theta', name: ['本源引擎 θ*', 'Root engine θ*'], inv: () => `θ* = cos θ* ${approx(DOTTIE, 4)} · κ(1 + η) = ⟨${JET.kappa1.map(fstr).join(', ')}⟩ · ${L('四名公因子', 'common factor of four names')} (64, 1/2)`, anchors: ['cos_iterate_tendsto', 'kappa_jet_one', 'diagonal_landing_fixed', 'objective_claim_requires_invariant_common_factor'] }
  ];
  const ST_MAX = STATIONS.length - 1;

  /* ---------- state, rails and cards ---------- */
  const RAILVAR = { mesh: 'L', klein: 'p', chair: 'eta', metric: 'eta', blueprint: 'station' };
  const RAILS = { mesh: { max: 4, rate: 0.8 }, klein: { max: 4, rate: 0.55 }, chair: { max: 4, rate: 0.9 }, metric: { max: 4, rate: 0.9 }, blueprint: { max: ST_MAX, rate: 1.5 } };
  const FRESH = () => ({ L: 3, p: 2, eta: 2, nu: 2, v: 2, psi: 0, station: ST_MAX });
  const state = { scene: 'mesh', ...FRESH(), layers: { mesh: true, klein: false, chair: false }, cut: false, lens: 0, cam: 'panorama' };
  const PRESETS = {
    'octant-convex-64-mesh-and-six-prime-lock': { scene: 'mesh', layers: ['mesh'], cut: false, still: 3 },
    'taiji-klein-waist-parity-and-throat-reflux': { scene: 'klein', layers: ['klein', 'mesh'], cut: false, still: 2 },
    'chair44-density-matrix-and-unimodular-clock': { scene: 'chair', layers: ['chair'], cut: false, still: 2 },
    'coupled-metric-horizon-and-theta-voucher-flow': { scene: 'metric', layers: ['mesh', 'klein'], cut: true, still: 4, set: { nu: 2, v: 2 } },
    'nine-tier-octarcon-klein64-master-blueprint': { scene: 'blueprint', layers: ['mesh', 'klein', 'chair'], cut: false, still: ST_MAX }
  };
  const DEFAULT = 'octant-convex-64-mesh-and-six-prime-lock',
    COVER = 'nine-tier-octarcon-klein64-master-blueprint';
  const split2 = (t) => {
    const k = Math.floor(t + 1e-9);
    return { k, f: t - k < 1e-9 ? 0 : t - k };
  };
  function compute(s) {
    const { k: lk, f: lf } = split2(s.L),
      l = Math.min(lk, 4);
    const mesh = { t: s.L, l, f: l >= 4 ? 0 : lf, exact: lf === 0 || l >= 4, lv: LEVEL[l], reg: HALT.regs[Math.min(l, 7)], run: HALT.runs[Math.min(l, 7)] };
    const { k: pk, f: pf } = split2(s.p),
      p = Math.min(pk, 4);
    const klein = { t: s.p, p, exact: pf === 0, pass: PASSES[p], reg: p % 2 ? FERMI : BOSE };
    const { k: ek, f: ef } = split2(s.eta),
      e = Math.min(ek, 4),
      etaF = s.eta / 4;
    const led = LEDGERS[s.psi][e];
    const density = { t: s.eta, e, exact: ef === 0 || e >= 4, eta: etaF, led, P: pF(s.psi, etaF), S: 1 - pF(s.psi, etaF), psi: s.psi };
    const layer = CAYLEY[s.nu],
      v = VOUCHERS[s.v];
    const metric = { layer, v, lift: liftOf(layer, v), ledger: voucherOf(led.S, v) };
    const st = Math.min(Math.round(s.station), ST_MAX);
    return { mesh, klein, density, metric, station: { t: s.station, k: st, row: STATIONS[st] } };
  }
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    mesh: { panorama: [-0.5, 0.58], side: [-0.5, 0.16], above: [-0.5, 1.25] },
    klein: { panorama: [-0.5, 0.42], side: [-0.5, 0.12], above: [-0.5, 1.2] },
    chair: { panorama: [-0.5, 0.48], side: [-0.5, 0.14], above: [-0.5, 1.2] },
    metric: { panorama: [-0.5, 0.32], side: [-0.5, 0.1], above: [-0.5, 1.15] },
    blueprint: { panorama: [-0.5, 0.36], side: [-0.5, 0.12], above: [-0.5, 1.2] }
  };
  const camFor = (scene, name) => [...(CAMS[scene][name] || CAMS[scene].panorama), 1];
  const START = camFor('mesh', 'panorama');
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
  /* the lens weights: the exact lens brightens the cells, the matrix and the rulers, the MODEL lens the shell and the streams */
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
  function boxMesh(lo, hi) {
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
  }
  const cubeAt = (c, h) => boxMesh(sub(c, [h, h, h]), add(c, [h, h, h]));
  const rim = (c, r, n = 24, z = 0) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), z]));
  const rodrigues = (v, k, a) => add(add(scale(v, cs(a)), scale(cross(k, v), sn(a))), scale(k, dot(k, v) * (1 - cs(a))));
  /** The direction towards the viewer, flattened: the cut removes what lies on its positive side. */
  const nearSide = () => unit([cam.D[0], cam.D[1], 0]);

  /* ---------- layer 1 drawn: the wedge E1/8 with its cap of cells ---------- */
  const OCT_AXIS = unit([1, 1, 1]);
  const ROT_K = unit(cross(OCT_AXIS, [0, 0, 1])),
    ROT_A = Math.acos(OCT_AXIS[2]);
  /** Turn the octant so that [1:1:1] points up, then a little about z so that no wall is seen edge-on. */
  const ROT = (p) => rodrigues(rodrigues(p, ROT_K, ROT_A), [0, 0, 1], 0.35);
  const RD = 1.12,
    ZA = -0.62,
    APEX = [0, 0, ZA],
    Z_CAP = ZA + RD,
    Z_RIM = ZA + RD / Math.sqrt(3);
  const octPt = (d, r = RD) => add(APEX, scale(ROT(unit(d)), r));
  const CORNERS = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ];
  const slerpDir = (a, b, t) => {
    const ua = unit(a),
      ub = unit(b),
      om = Math.acos(clamp(dot(ua, ub), -1, 1));
    if (om < 1e-9) return ua;
    return add(scale(ua, sn((1 - t) * om) / sn(om)), scale(ub, sn(t * om) / sn(om)));
  };
  /** The cap of a level, for drawing: every cell split into display triangles on the sphere (1024 in all), the owner of
      each, the boundary of every cell along its great arcs, and the centre of every cell. */
  const CAP = LEVELS.map((cells, l) => {
    const depth = Math.max(1, 5 - l);
    const vertices = [],
      faces = [],
      owner = [],
      outline = { vertices: [], faces: [] },
      centres = [];
    const splitF = ([a, b, c]) => {
      const ab = unit(add(a, b)),
        bc = unit(add(b, c)),
        ca = unit(add(c, a));
      return [
        [ab, bc, ca],
        [a, ab, ca],
        [b, bc, ab],
        [c, ca, bc]
      ];
    };
    const seg = 1 << Math.max(1, 4 - l);
    cells.forEach((cell, ci) => {
      const tri = cell.v.map((v) => unit(v.map(Number)));
      let parts = [tri];
      for (let k = 0; k < depth; k++) parts = parts.flatMap(splitF);
      for (const t of parts) {
        const o = vertices.length;
        t.forEach((d) => vertices.push(octPt(d)));
        faces.push([o, o + 1, o + 2]);
        owner.push(ci);
      }
      const o = outline.vertices.length,
        ring = [];
      for (let e = 0; e < 3; e++)
        for (let s = 0; s < seg; s++) {
          outline.vertices.push(octPt(slerpDir(tri[e], tri[(e + 1) % 3], s / seg), RD * 1.004));
          ring.push(o + ring.length);
        }
      outline.faces.push(ring);
      centres.push(octPt(add(add(tri[0], tri[1]), tri[2])));
    });
    return { vertices, faces, owner, outline, centres };
  });
  /** A wall of the wedge: the quarter disc between two corner directions. */
  const wallAt = (i, j) => (u, v) => add(APEX, scale(ROT(slerpDir(CORNERS[i], CORNERS[j], v)), u * RD));
  const WALLS = [
    [0, 1],
    [1, 2],
    [2, 0]
  ];
  function drawMesh(m, mode) {
    const { exact } = weight(),
      ms = m.mesh,
      cap = CAP[ms.l],
      near = nearSide(),
      cut = state.cut;
    const keep = (ci) => !cut || dot(sub(cap.centres[ci], APEX), near) < 0.02;
    const faces = [],
      colors = [];
    cap.faces.forEach((f, i) => {
      if (!keep(cap.owner[i])) return;
      faces.push(f);
      colors.push(cap.owner[i] === 0 ? P.violet : P.cyan);
    });
    const wire = mode === 'wire';
    const capMesh = { vertices: cap.vertices, faces };
    if (wire) sc.poly('cap~', capMesh, { colors, edges: false, pick: false, alpha: 0.12, occlude: false });
    else sc.poly(cut ? 'capCut' : 'cap', capMesh, { colors, edges: false, pick: false });
    const outline = { vertices: cap.outline.vertices, faces: cap.outline.faces.filter((_, ci) => keep(ci)) };
    sc.poly(wire ? 'capEdge~w' : 'capEdge~', outline, { color: P.ink, edges: P.ink, alpha: 0, pick: false, occlude: false });
    // the three walls of the wedge (the quarter discs on x = 0, y = 0 and z = 0)
    WALLS.forEach(([i, j], k) => {
      const mid = ROT(unit(add(CORNERS[i], CORNERS[j])));
      if (cut && dot(mid, near) > 0) return;
      surf('wall' + k, wallAt(i, j), { u: [0, 1], v: [0, 1], nu: 6, nv: 18, color: P.violet, grid: { every: [3, 6], color: P.ink, alpha: 0.25 } }, wire ? 0.1 : 1);
    });
    // the three boundary arcs and the right angle at each corner: three quarter turns, excess one quarter turn
    CORNERS.forEach((c, i) => {
      const nx = CORNERS[(i + 1) % 3];
      tube('rimArc' + i, sample(32, (t) => octPt(slerpDir(c, nx, t), RD * 1.006)), P.cyan, 0.006, 0.55 + 0.4 * exact, 0.5);
      const t1 = unit(sub(nx, c)),
        t2 = unit(sub(CORNERS[(i + 2) % 3], c));
      tube('corner' + i, sample(16, (t) => octPt(add(c, add(scale(t1, 0.16 * cs((PI / 2) * t)), scale(t2, 0.16 * sn((PI / 2) * t)))), RD * 1.008)), P.cyan, 0.009, 0.95, 0.8);
    });
  }
  /* the prime register of card 1: sixteen posts round the foot of the wedge, and the vertices that bring the six primes */
  const PR_R = 1.12,
    PR_Z = ZA + 0.2;
  const postAt = (i) => {
    const a = -PI / 2 - 0.75 + (TAU * i) / PRIME_LIST.length;
    return [PR_R * cs(a), PR_R * sn(a), PR_Z];
  };
  /** The state of prime p at level l: 'low' (lit, ≤ 13), 'high' (lit, above 13), 'gap' (unlit below the largest) or 'off'. */
  const primeState = (l, p) => {
    const lv = LEVEL[l];
    if (lv.primes.includes(p)) return p <= 13 ? 'low' : 'high';
    return p < lv.maxP ? 'gap' : 'off';
  };
  const POST_H = { low: 0.3, high: 0.3, gap: 0.14, off: 0.05 };
  function drawPrimes(m) {
    const l = m.mesh.l;
    PRIME_LIST.forEach((p, i) => {
      const st = primeState(l, p),
        b = postAt(i),
        col = st === 'low' ? P.cyan : st === 'high' ? P.violet : st === 'gap' ? P.magenta : P.ink;
      tube('post' + p, [b, add(b, [0, 0, POST_H[st]])], col, st === 'off' ? 0.008 : 0.016, st === 'off' ? 0.45 : 1, 0.6);
      if (st === 'gap') sc.ring(add(b, [0, 0, POST_H.gap + 0.05]), { color: P.magenta, r: 8, normal: [0, 0, 1], key: 'gap' + p });
    });
    loop('postRing', [0, 0, PR_Z], [0, 0, 1], PR_R, P.ink, 0.003, 0.4, 0.2);
    // the vertex of least norm that each of the six primes divides (when the level has one)
    SIX.forEach((p) => {
      const v = SOURCES[l][p];
      if (v) sc.bead(octPt(v.map(Number), RD * 1.012), { color: P.ink, r: 4, key: 'src' + p });
    });
  }
  /* the level ladder of card 1 on the axis above the cap: 1, η, η², η³ and the counterfactual fourth rung */
  const ladderZ0 = () => (state.layers.klein ? 0.84 : 0.62);
  const ladderAt = (t) => [0, 0, ladderZ0() + 0.11 * t];
  function drawLadder() {
    tube('ladder', [ladderAt(0), ladderAt(4)], P.ink, 0.005, 0.7, 0.2);
    for (let k = 0; k <= 4; k++) sc.bead(ladderAt(k), { color: k === 4 ? P.magenta : P.ink, r: 3.4, key: 'rung' + k });
  }

  /* ---------- layer 2 drawn: the figure-eight Klein bottle, the throat, the core and the streams ---------- */
  const SH_A = 3.3,
    SH_S = 0.5,
    ZK = Z_RIM,
    SH_C = [0, 0, ZK],
    K_ROT = -0.6;
  /** The figure-eight immersion: (u + 2π, v) and (u, −v) are the same point; cos v > 0 and cos v < 0 are its two Möbius
      bands, and the seam v = π/2 over u ∈ [0, 4π] is the circle where they are sewn. */
  const shellAt = (u, v) => {
    const r = SH_A + cs(u / 2) * sn(v) - sn(u / 2) * sn(2 * v),
      az = u + K_ROT;
    return add(SH_C, scale([r * cs(az), r * sn(az), sn(u / 2) * sn(v) + cs(u / 2) * sn(2 * v)], SH_S));
  };
  const seamAt = (u) => shellAt(u, PI / 2);
  /** The outward normal of the tube along the seam: it turns over after one turn and comes back after two. */
  const seamNormal = (u) => [cs(u / 2) * cs(u + K_ROT), cs(u / 2) * sn(u + K_ROT), sn(u / 2)];
  const SHELL_OUT = (SH_A + 1.35) * SH_S,
    WAIST_R = SH_A * SH_S;
  /* the Flamm throat through the fish-eye: radius RT·r and height 1.4·RT·w with r = 1 + w²/4 (r in units of r_s),
     w from −2 (r = 2) below to 4 (r = 5) above; the θ* core sits at its waist */
  const RT = 0.085,
    VX = 1.4,
    T_C = [0, 0, ZA + DOTTIE * RD],
    W_TOP = 4,
    W_BOT = -2,
    R_MAX = 5;
  const throatAt = (w, phi) => {
    const r = 1 + (w * w) / 4;
    return add(T_C, [RT * r * cs(phi), RT * r * sn(phi), VX * RT * w]);
  };
  const Z_TOP = T_C[2] + VX * RT * W_TOP,
    Z_BOT = T_C[2] + VX * RT * W_BOT;
  /** Stream k: from the rim of the top mouth out through the waist circle (κ = 1/2 at α = π/2) and round below the wedge,
      then back up into the bottom mouth. α ∈ [0, π] on the arc: the height is ZK + H cos α, so the place of κ on it is
      cos α = 2κ − 1, and [1:k] above and [k:1] below are mirror images. */
  const ST_H = Z_TOP - ZK,
    ST_R0 = RT * R_MAX;
  const streamArc = (k, a) => {
    const phi = (TAU * k) / 8 + 0.3 + (0.5 * a) / PI,
      rho = ST_R0 + (WAIST_R - ST_R0) * sn(a);
    return [rho * cs(phi), rho * sn(phi), ZK + ST_H * cs(a)];
  };
  const streamPts = (k) => {
    const arc = sample(56, (s) => streamArc(k, PI * s)),
      end = arc[arc.length - 1],
      phi = (TAU * k) / 8 + 0.8,
      mouth = [RT * 2 * cs(phi), RT * 2 * sn(phi), Z_BOT];
    return [...arc, ...sample(10, (t) => [lerp(end[0], mouth[0], t), lerp(end[1], mouth[1], t), lerp(end[2], mouth[2], t)]).slice(1)];
  };
  const kappaOnStream = (k, kappa) => streamArc(k, Math.acos(clamp(2 * fval(kappa) - 1, -1, 1)));
  /** The share of the reflux: S_Ω over its largest value 7/8, so that the streams light up as η goes to 1. */
  const refluxShare = (m) => clamp((m.density.exact ? fval(m.density.led.S) : m.density.S) / (7 / 8), 0, 1);
  function drawKlein(m) {
    const { model } = weight(),
      away = Math.atan2(-cam.D[1], -cam.D[0]) - K_ROT,
      look = { v: [0, TAU], nv: 36, colors: [P.violet, P.cyan], range: [-1, 1], value: (u, v) => cs(v) };
    surf('shellBack', shellAt, { ...look, u: [away - PI / 2, away + PI / 2], nu: 48, grid: { every: [6, 6], color: P.ink, alpha: 0.2 } });
    if (!state.cut) surf('shellFront', shellAt, { ...look, u: [away + PI / 2, away + 1.5 * PI], nu: 48, grid: { every: [6, 6], color: P.ink, alpha: 0.1 }, occlude: false }, 0.11 + 0.05 * model);
    // the seam: v = π/2 over two turns, the waist κ* = 1/2 where the two Möbius bands are sewn
    tube('seam', sample(220, (s) => seamAt(4 * PI * s)), P.cyan, 0.008, 0.8 + 0.2 * model, 0.7);
    // the throat, its horizon ring r = r_s (w = 0) and the θ* core
    surf('throat', throatAt, { u: [W_BOT, W_TOP], v: [0, TAU], nu: 30, nv: 40, colors: [P.violet, P.cyan], range: [0, W_TOP], value: (w) => abs(w), grid: { every: [5, 8], color: P.violet, alpha: 0.35 } }, 0.5);
    loop('horizon', T_C, [0, 0, 1], RT + 0.004, P.violet, 0.007, 1, 0.8);
    surf('core', (u, v) => add(T_C, scale([sn(u) * cs(v), sn(u) * sn(v), cs(u)], 0.065)), { u: [0, PI], v: [0, TAU], nu: 12, nv: 18, colors: [P.violet, P.cyan], range: [-1, 1], value: (u) => cs(u) });
    // the eight reflux streams, as bright as the entropy share
    const share = refluxShare(m),
      a = (0.16 + 0.78 * share) * (0.75 + 0.25 * model);
    range(8).forEach((k) => tube('stream' + k, streamPts(k), P.violet, 0.0035 + 0.009 * share, a, 0.6 + 0.4 * share));
    // [1:2] above the waist and [2:1] below on stream 1: κ = 4/5 and 1/5
    sc.bead(kappaOnStream(1, FLIPS[1].up), { color: P.cyan, r: 4.6, key: 'flipUp' });
    sc.bead(kappaOnStream(1, FLIPS[1].down), { color: P.violet, r: 4.6, key: 'flipDown' });
  }
  /* the spin parity of card 2: the frame Ψ along the seam, the lift above the throat and the six prime modes */
  const HX_R = 0.5,
    HX_Z0 = Z_TOP + 0.1,
    HX_DZ = 0.13,
    HX_PH = -1.0;
  const helixAt = (t) => [HX_R * cs(TAU * t + HX_PH), HX_R * sn(TAU * t + HX_PH), HX_Z0 + HX_DZ * t];
  const MODE_R = 0.66,
    MODE_Z = Z_TOP - 0.02;
  const modeAt = (i) => [MODE_R * cs(HX_PH + 0.6 + (TAU * i) / 6), MODE_R * sn(HX_PH + 0.6 + (TAU * i) / 6), MODE_Z];
  function drawSpin(m) {
    const kl = m.klein,
      u0 = 0,
      u = TAU * kl.t;
    const ghost = seamAt(u0);
    sc.arrow(ghost, add(ghost, scale(seamNormal(u0), 0.42)), { color: P.ink, width: 1.6, headSize: 8, dash: [5, 4], alpha: 0.9 });
    const base = seamAt(u);
    sc.arrow(base, add(base, scale(seamNormal(u), 0.42)), { color: P.amber, width: 3, headSize: 11 });
    // the lift: one storey of the helix per pass; even storeys cyan (+1), odd ones violet (−1)
    for (let k = 0; k < 4; k++) tube('hx' + k, sample(48, (x) => helixAt(k + x)), k % 2 ? P.violet : P.cyan, 0.008, 0.9, 0.6);
    for (let k = 0; k <= 4; k++) sc.bead(helixAt(k), { color: k % 2 ? P.violet : P.cyan, r: 4, key: 'hb' + k });
    sc.line([helixAt(kl.t), [0, 0, HX_Z0 + HX_DZ * kl.t]], { color: P.ink, width: 1, dash: [3, 4], alpha: 0.6 });
    // six prime modes: an odd pass puts one quantum in each (violet), an even pass stacks all six in the mode of 2 (cyan)
    const odd = kl.pass.sign < 0;
    range(6).forEach((i) => {
      const b = modeAt(i);
      sc.bead(b, { color: P.ink, r: 2.6, key: 'mode' + i, alpha: 0.7 });
      if (odd) sc.bead(add(b, [0, 0, 0.07]), { color: P.violet, r: 5, key: 'fq' + i });
      else sc.bead(add(modeAt(0), [0, 0, 0.07 + 0.075 * i]), { color: P.cyan, r: 5, key: 'bq' + i });
    });
  }

  /* ---------- layer 3 drawn: the deck with the 8 × 8 prisms, Superchair44 and the clock M ---------- */
  const ZD = -2.55,
    MAT_C = [-1.25, 0.4, ZD],
    CELL = 0.16,
    HALF = 0.058,
    HM = 2.4,
    CUBE_C = [1.25, -0.25, ZD + 0.62],
    CS = 0.3;
  const entryAt = (i, j) => [MAT_C[0] + (j - 3.5) * CELL, MAT_C[1] + (3.5 - i) * CELL, MAT_C[2]];
  const rulerAt = (t) => [MAT_C[0] + lerp(-0.62, 0.62, t / 4), MAT_C[1] - 4.7 * CELL, MAT_C[2]];
  /** The cell (gx, gy, gz) of the 4 × 4 × 4 grid, turned so that the [1:1:1] socket stands at the front, top right. */
  const gridCentre = ([x, y, z]) => add(CUBE_C, scale([x - 1.5, 1.5 - y, z - 1.5], CS));
  const DIAG = unit([1, -1, 1]);
  const SOCKET_TIP = add(CUBE_C, scale([2, -2, 2], CS));
  const clockBead = (k) => add(SOCKET_TIP, scale(DIAG, 0.34 + 0.26 * k));
  /** The density field at the current rail value: exact at a stop, linear in η between. */
  const rhoNow = (m) => {
    const d = DENS[m.density.psi],
      keep = 1 - m.density.eta;
    return d.rho0.map((row, i) => row.map((x, j) => fval(x) * (i === j ? 1 : keep)));
  };
  function drawChair(m) {
    const { exact, model } = weight(),
      rho = rhoNow(m),
      rho0 = DENS[m.density.psi].rho0;
    // the plate and the 64 prisms: violet diagonal, cyan coherence, magenta ghosts for what dephasing took
    const boxes = [],
      colors = [],
      ghosts = [];
    let maxAbs = 0;
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const c = entryAt(i, j),
          h = Math.max(0.008, HM * rho[i][j]),
          h0 = HM * fval(rho0[i][j]);
        maxAbs = Math.max(maxAbs, abs(rho[i][j]));
        boxes.push(boxMesh([c[0] - HALF, c[1] - HALF, MAT_C[2]], [c[0] + HALF, c[1] + HALF, MAT_C[2] + h]));
        for (let f = 0; f < 6; f++) colors.push(i === j ? P.violet : P.cyan);
        if (i !== j && h0 - h > 0.004) ghosts.push(boxMesh([c[0] - HALF * 0.9, c[1] - HALF * 0.9, MAT_C[2] + h], [c[0] + HALF * 0.9, c[1] + HALF * 0.9, MAT_C[2] + h0]));
      }
    sc.poly('matrix', merge(boxes), { colors, edges: P.ink, pick: false });
    if (ghosts.length) solid('lost', merge(ghosts), { color: P.magenta, edges: P.magenta }, 0.08 + 0.05 * exact);
    const pl = 4.3 * CELL;
    sc.fan(
      [
        [MAT_C[0] - pl, MAT_C[1] - pl - 0.5 * CELL, MAT_C[2] - 0.004],
        [MAT_C[0] + pl, MAT_C[1] - pl - 0.5 * CELL, MAT_C[2] - 0.004],
        [MAT_C[0] + pl, MAT_C[1] + pl, MAT_C[2] - 0.004],
        [MAT_C[0] - pl, MAT_C[1] + pl, MAT_C[2] - 0.004]
      ],
      { fill: P.ink, alpha: 0.06, color: P.ink, width: 1 }
    );
    tube('ruler', [rulerAt(0), rulerAt(4)], P.ink, 0.006, 0.7, 0.2);
    for (let k = 0; k <= 4; k++) sc.bead(rulerAt(k), { color: P.ink, r: 3.2, key: 'tick' + k });
    // Superchair44: carrier cell k holds the off-diagonal entry OFFS[k], socket cell i the diagonal entry i; a cube of
    // volume ∝ |ρ_ij|. The cut removes the carrier cells on the near side of the plane through the [1:1:1] diagonal.
    const nCut = unit(sub(cam.D, scale(DIAG, dot(cam.D, DIAG))));
    const cells = [],
      slots = [];
    CARRIER.forEach((g, k) => {
      const [i, j] = OFFS[k],
        a = abs(rho[i][j]),
        c = gridCentre(g);
      if (state.cut && dot(sub(c, CUBE_C), nCut) > 0.02) return;
      if (a > 1e-9 && maxAbs > 0) cells.push(cubeAt(c, 0.44 * CS * Math.cbrt(a / maxAbs)));
    });
    SOCKET.forEach((g, i) => {
      const a = abs(rho[i][i]);
      if (a > 1e-9 && maxAbs > 0) slots.push(cubeAt(gridCentre(g), 0.44 * CS * Math.cbrt(a / maxAbs)));
    });
    if (cells.length) solid('carrier', merge(cells), { color: P.cyan }, 1);
    if (slots.length) solid('socket', merge(slots), { color: P.violet }, 1);
    // the frame of the 4 × 4 × 4 block and the socket corner
    const lo = add(CUBE_C, [-2 * CS, -2 * CS, -2 * CS]),
      hi = add(CUBE_C, [2 * CS, 2 * CS, 2 * CS]);
    solid('chairFrame', boxMesh(lo, hi), { color: P.ink, edges: P.ink }, 0.04 + 0.03 * model);
    // the unimodular clock along the [1:1:1] diagonal out of the socket: [7:1] → [55:8] → [433:63]
    tube('clockAxis', [add(CUBE_C, scale(DIAG, -0.1)), clockBead(2.4)], P.ink, 0.004, 0.6, 0.2);
    for (let k = 0; k < 3; k++) sc.bead(clockBead(k), { color: P.cyan, r: 5 - k * 0.6, key: 'M' + k });
  }

  /* ---------- card 4 drawn: the spindle, the static clock on the throat, the voucher and the ledger gauge ---------- */
  const SP_L = 0.3,
    SP_Z0 = Z_TOP + 0.16;
  const P0 = [0, 0, SP_Z0],
    P1 = [0, 0, SP_Z0 + 2 * SP_L];
  /** The point at λ ∈ [0, 1] of the layer ν in the half-plane of azimuth ψ: a circular arc of sagitta ν·SP_L over the
      vertical chord from P0 to P1. */
  function arcPoint(nu, psi, lam) {
    if (nu < 1e-9) return [0, 0, lerp(P0[2], P1[2], lam)];
    const s = nu * SP_L,
      rho = (SP_L * SP_L + s * s) / (2 * s),
      al = 2 * Math.atan(nu),
      ph = lerp(-al, al, lam),
      off = rho * cs(ph) - (rho - s);
    return [off * cs(psi), off * sn(psi), P0[2] + SP_L + rho * sn(ph)];
  }
  const PHI_CLOCK = -1.05;
  /** The Flamm coordinate of r ≥ r_s on the upper sheet, capped at the drawn mouth r = 5 r_s. */
  const wOfR = (r) => (r == null ? W_TOP : Math.min(W_TOP, 2 * Math.sqrt(Math.max(0, r - 1))));
  const clockWorld = (m) => throatAt(wOfR(m.metric.layer.rOver ? fval(m.metric.layer.rOver) : null), PHI_CLOCK);
  const turnWorld = (m) => {
    const lf = m.metric.lift;
    if (sign(m.metric.v) === 0 || lf.escape || !lf.rOver) return null;
    const r = fval(lf.rOver);
    return r <= R_MAX ? throatAt(wOfR(r), PHI_CLOCK) : null;
  };
  const GAUGE_R = scale(basis(CAMS.metric.panorama[0], CAMS.metric.panorama[1]).R, 1);
  const G0 = add(scale(GAUGE_R, SHELL_OUT + 0.36), [0, 0, ZK - 0.6]),
    HG = 1.2;
  const gaugeAt = (t) => add(G0, [0, 0, (HG * t) / 4]);
  const colAt = (k) => add(G0, scale(GAUGE_R, 0.24 + 0.2 * k));
  function drawMetric(m) {
    const { exact } = weight(),
      mt = m.metric,
      nu = fval(mt.layer.nu);
    // the spindle above the throat: five Cayley layers, the chosen one cyan
    for (let k = 0; k <= 4; k++) {
      const on = k === state.nu,
        planes = k === 0 ? 1 : 8;
      for (let j = 0; j < planes; j++) tube(`L${k}-${j}`, sample(24, (l) => arcPoint(k / 4, (TAU * j) / 8 + 0.2, l)), on ? P.cyan : P.ink, on ? 0.0045 : 0.0024, on ? 0.6 + 0.35 * exact : 0.25, on ? 0.6 : 0.2);
    }
    if (nu > 1e-6) surf('spindle', (l, psi) => arcPoint(nu, psi, l), { u: [0, 1], v: [0, TAU], nu: 20, nv: 36, color: P.cyan, grid: { every: [5, 6], color: P.cyan, alpha: 0.2 } }, 0.12);
    sc.bead(P0, { color: P.violet, r: 5, key: 'past' });
    sc.bead(P1, { color: P.cyan, r: 5, key: 'future' });
    // the static clock on the upper sheet of the throat at r = r_s/R², and the voucher beam up the [1:1:1] axis
    const here = clockWorld(m);
    sc.ring(here, { color: P.violet, r: 8, normal: cam.D, key: 'clock' });
    const v = fval(mt.v);
    if (v > 0) tube('beam', [here, add(here, [0, 0, 0.25 + 1.1 * v])], P.cyan, 0.016, 1, 1);
    const turn = turnWorld(m);
    if (turn) {
      const w0 = wOfR(mt.layer.rOver ? fval(mt.layer.rOver) : null),
        w1 = wOfR(fval(mt.lift.rOver));
      tube('climb', sample(24, (s) => add(throatAt(lerp(w0, w1, s), PHI_CLOCK), scale(unit([cs(PHI_CLOCK), sn(PHI_CLOCK), 0]), 0.02))), P.violet, 0.006, 0.95, 0.6);
      sc.bead(turn, { color: P.violet, r: 6, key: 'turn' });
    }
    // the gauge: the η ruler, S_Ω before the voucher (magenta) and after it S − v below (magenta) with v + τ_tax above
    // (violet); the ink line is 1 = P + S
    tube('gauge', [gaugeAt(0), gaugeAt(4)], P.ink, 0.005, 0.75, 0.2);
    for (let k = 0; k <= 4; k++) sc.bead(gaugeAt(k), { color: P.ink, r: 3, key: 'g' + k });
    const S = m.density.exact ? fval(m.density.led.S) : m.density.S;
    const ledger = mt.ledger,
      hw = 0.065,
      col = (k, z0, z1, color, key, alpha = 1) => {
        const c = colAt(k);
        if (z1 - z0 > 0.004) solid(key, boxMesh([c[0] - hw, c[1] - hw, c[2] + HG * z0], [c[0] + hw, c[1] + hw, c[2] + HG * z1]), { color, edges: color }, alpha);
      };
    col(0, 0, S, P.magenta, 'colS');
    const low = m.density.exact ? fval(ledger.low) : ledger.issued ? S - v : S;
    col(1, 0, low, P.magenta, 'colLow');
    if (ledger.issued) col(1, low, low + v + fval(TAX), P.violet, 'colUp');
    const one = [colAt(-0.3), colAt(1.5)].map((p) => add(p, [0, 0, HG]));
    sc.line(one, { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.75 });
  }

  /* ---------- card 5 drawn: the nine stations on an ellipse round the assembly, facing the reader ---------- */
  /** The part each station names (world points that do not move with the camera). */
  const STATION_ANCHOR = [
    () => shellAt(PI * 1.2, PI / 2 + 0.6),
    () => octPt(CORNERS[0], RD * 1.01),
    () => octPt([1, 1, 1], RD * 1.01),
    () => seamAt(PI / 2),
    () => seamAt(TAU),
    () => gridCentre([3, 3, 3]),
    () => clockBead(1),
    () => add(entryAt(3, 3), [0, 0, 0.3]),
    () => T_C
  ];
  const ST_C = [0, 0, -0.98],
    ST_RX = SHELL_OUT + 0.62,
    ST_RY = 2.05,
    ST_TOWARD = 2.6;
  /** The angle of each station on the ellipse: the nine slots 40° apart, turned so that, seen from the panorama camera,
      each station stands as close as it can to the direction of its part (fewer crossing leaders). */
  const SLOT = (() => {
    const b = basis(CAMS.blueprint.panorama[0], CAMS.blueprint.panorama[1]);
    const ang = STATION_ANCHOR.map((f) => {
      const d = sub(f(), ST_C);
      return Math.atan2(dot(d, b.U) / ST_RY, dot(d, b.R) / ST_RX);
    });
    const order = range(9).sort((i, j) => ang[i] - ang[j]);
    const wrap = (x) => Math.atan2(sn(x), cs(x));
    let best = null;
    for (let o = 0; o < 360; o++) {
      const off = (o * PI) / 180,
        cost = order.reduce((c, i, j) => c + abs(wrap(off + (TAU * j) / 9 - ang[i])), 0);
      if (!best || cost < best.cost) best = { cost, off };
    }
    const slot = [];
    order.forEach((i, j) => (slot[i] = best.off + (TAU * j) / 9));
    return slot;
  })();
  const ellipsePt = (a, grow = 0) => add(ST_C, add(add(scale(cam.R, (ST_RX + grow) * cs(a)), scale(cam.U, (ST_RY + grow) * sn(a))), scale(cam.D, ST_TOWARD)));
  const stationAt = (k) => ellipsePt(SLOT[k]);
  /** Between two stations the marker runs along the ellipse, the short way round. */
  const stationHere = (t) => {
    const { k, f } = split2(clamp(t, 0, ST_MAX)),
      a = SLOT[Math.min(k, ST_MAX)],
      b = SLOT[Math.min(k + 1, ST_MAX)];
    return ellipsePt(f > 0 ? a + Math.atan2(sn(b - a), cs(b - a)) * f : a);
  };
  function drawStations(m) {
    const k = m.station.k;
    sc.line(sample(96, (t) => ellipsePt(TAU * t)), { color: P.ink, width: 1, alpha: 0.3 });
    // the leaders and the mark on the named part are slid towards the viewer as far as the stations: the projection is
    // orthographic, so they keep their place on the screen and no shell or cube can cut them
    const front = (q) => add(q, scale(cam.D, ST_TOWARD));
    STATIONS.forEach((_, i) => {
      const p = stationAt(i),
        on = i === k;
      sc.bead(p, { color: P.ink, r: on ? 5 : 4, key: 'st' + i });
      sc.line([p, front(STATION_ANCHOR[i]())], { color: P.ink, width: on ? 1.4 : 0.9, dash: [3, 4], alpha: on ? 0.95 : 0.4 });
    });
    sc.ring(front(STATION_ANCHOR[k]()), { color: P.cyan, r: 7, normal: cam.D, key: 'stAnchor' });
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
  /** The world points the visible layers and the scene reach. */
  function extentPts(m) {
    const s = state.scene,
      pts = [];
    if (state.layers.mesh) pts.push(APEX, ...rim([0, 0, Z_RIM], RD * Math.sqrt(2 / 3), 12), [0, 0, Z_CAP]);
    if (state.layers.klein) pts.push(...rim(SH_C, SHELL_OUT, 24, 0.66), ...rim(SH_C, SHELL_OUT, 24, -0.66), [0, 0, Z_TOP], [0, 0, ZK - 0.75]);
    if (state.layers.chair) {
      const pl = 4.3 * CELL;
      pts.push(add(MAT_C, [-pl, -pl - 0.5 * CELL, 0]), add(MAT_C, [pl, pl, 0]), add(MAT_C, [pl, -pl, 0]), add(MAT_C, [-pl, pl, 0.9]), rulerAt(0), rulerAt(4));
      pts.push(add(CUBE_C, [-2 * CS, -2 * CS, -2 * CS]), add(CUBE_C, [2 * CS, 2 * CS, 2 * CS]), add(CUBE_C, [2 * CS, -2 * CS, -2 * CS]), add(CUBE_C, [-2 * CS, 2 * CS, 2 * CS]), clockBead(2.6));
    }
    // the prime numbers stand 0.2 outside their posts (below the ring at the front): the frame takes in their anchors
    if (s === 'mesh' && state.layers.mesh)
      pts.push(...rim([0, 0, PR_Z], PR_R + 0.1, 16), ...rim([0, 0, PR_Z + 0.32], PR_R + 0.1, 16), ...PRIME_LIST.map((_, i) => outward(add(postAt(i), [0, 0, 0.1]), 0.2)), ladderAt(4.5));
    if (s === 'klein' && state.layers.klein) pts.push(helixAt(4), add(helixAt(4), [0, 0, 0.12]), ...rim([0, 0, HX_Z0], HX_R + 0.05, 8));
    if (s === 'metric') pts.push(gaugeAt(0), add(gaugeAt(4), [0, 0, 0.08]), colAt(1.6), add(colAt(1.6), [0, 0, HG + 0.05]), add(P1, [0, 0, 0.12]));
    if (s === 'blueprint') pts.push(...sample(36, (t) => ellipsePt(TAU * t, 0.3)));
    if (!pts.length) pts.push(APEX, [0, 0, Z_CAP]);
    return pts;
  }
  /* the room of the title: while a card, a lens and a size last, a line that gets shorter gives none of it back, so that
     the picture keeps its place under a drag */
  const title = { key: '', top: 0 };
  let dragging = null;
  function fit(m) {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H || dragging != null) return;
    const box = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend'),
      tr = $('hudTr');
    const key = [state.scene, state.lens, state.layers.mesh, state.layers.klein, state.layers.chair, document.documentElement.dataset.lang, W, H, TRV.still].join();
    if (key !== title.key || TRV.still) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    if (shown(tr)) title.top = Math.max(title.top, tr.getBoundingClientRect().bottom - box.top + 6);
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, box.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    const [x0, x1, y0, y1] = grow(around(extentPts(m)), 0.08);
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- words: names, title, legend, notes and labels ---------- */
  const SCENE_NAME = {
    mesh: [
      ['外凸网 · 素数寄存器', 'Convex mesh · prime register'],
      ['停机微格与六素数锁', 'Halting lattice and six-prime lock']
    ],
    klein: [
      ['缝合圈与提升符号', 'Seam and sign of the lift'],
      ['太极克莱因喉与奇偶门', 'Taiji Klein throat and parity gate']
    ],
    chair: [
      ['纯度分账', 'Purity ledger'],
      ['Superchair44 密度分账', 'Superchair44 density split']
    ],
    metric: [
      ['凯莱层与熵账', 'Cayley layer and entropy ledger'],
      ['视界回流与 θ* 凭证', 'Horizon reflux and θ* voucher']
    ],
    blueprint: [
      ['九站精确不变量', 'Exact invariants of nine stations'],
      ['九行总规格表', 'Nine-row specification table']
    ]
  };
  const PQ = 'P',
    SO = 'S<sub>Ω</sub>';
  const etaText = (d) => (d.exact ? `η = ${Q_TEXT[d.e]}` : `η ${approx(d.eta, 2)}`);
  const pText = (d) => (d.exact ? `${PQ} = ${fstr(d.led.P)}` : `${PQ} ${approx(d.P, 3)}`);
  const sText = (d) => (d.exact ? `${SO} = ${fstr(d.led.S)}` : `${SO} ${approx(d.S, 3)}`);
  const gapText = (lv) => (lv.gaps.length ? L(`缺 ${lv.gaps.join('、')}`, `missing ${lv.gaps.join(', ')}`) : L('无缺口', 'no gap'));
  function bigline(m) {
    const s = state.scene,
      ms = m.mesh,
      kl = m.klein,
      d = m.density,
      mt = m.metric;
    const key = {
      mesh: () => (ms.exact ? `L = ${ms.l} · ${ms.lv.positive}/${ms.lv.cells} detGram3 &gt; 0 · ${gapText(ms.lv)}` : `L ${approx(ms.t, 2)}`),
      klein: () => (kl.exact ? `p = ${kl.p} · ${kl.pass.turn}° · (−1)<sup>p</sup> = ${kl.pass.sign > 0 ? '+1' : '−1'}` : `p ${approx(kl.t, 2)} · ${Math.round(360 * kl.t)}°`),
      chair: () => (d.exact ? `${etaText(d)} · ${PQ} + ${SO} = ${fstr(d.led.P)} + ${fstr(d.led.S)} = 1` : `${etaText(d)} · ${pText(d)}`),
      metric: () => (d.exact ? `${etaText(d)} · ${pText(d)} · ΔS = ${mt.ledger.issued ? '+' : ''}${fstr(mt.ledger.dS)}` : `${etaText(d)} · ${sText(d)}`),
      blueprint: () => `${m.station.k + 1} · ${L(...m.station.row.name)}`
    };
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${key[s]()}</span>`;
  }
  function subline(m) {
    const lens = state.lens;
    switch (state.scene) {
      case 'mesh': {
        const ms = m.mesh,
          lv = ms.lv;
        if (!ms.exact) return L('L 在两层之间：下一层的胞随时间轴出现。', 'L between two levels: the cells of the next level appear with the rail.');
        if (ms.l === 4)
          return lens
            ? L(`没有停机的第四层（反事实）：寄存器不再连续，31、37、47 是三根品红断柱；L = 3 的锁不放它进来。`, `A fourth level without halting (counterfactual): the register is no longer contiguous, and 31, 37 and 47 are three broken magenta posts; the lock of L = 3 does not let it in.`)
            : L(`L = 4：${lv.cells} 个胞，${lv.positive}/${lv.cells} detGram3 &gt; 0，${lv.species} 种胞曲率；顶点范数点亮 ${lv.primes.join('、')}，缺 ${lv.gaps.join('、')}。`, `L = 4: ${lv.cells} cells, ${lv.positive}/${lv.cells} detGram3 &gt; 0, ${lv.species} cell curvatures; the vertex norms light ${lv.primes.join(', ')} and miss ${lv.gaps.join(', ')}.`);
        const reg = HALT.regs[ms.l];
        return lens
          ? L(`停机锁：寄存器 ${reg}${ms.l === 3 ? ' = 2·3·5·7·11·13' : ''}，没有缺口；FRACTRAN 走到第 ${HALT.haltAt} 步停下，之后不再变。`, `Halting lock: register ${reg}${ms.l === 3 ? ' = 2·3·5·7·11·13' : ''}, no gap; the FRACTRAN run halts after ${HALT.haltAt} steps and stays.`)
          : L(`${lv.cells} 个胞全部外凸（${lv.positive}/${lv.cells} detGram3 &gt; 0），${lv.species} 种胞曲率、${lv.edgeSpecies} 种边重叠；角盈之和 = 1/4 圈；点亮的素数 {${lv.primes.join(', ')}}。`, `All ${lv.cells} cells are convex (${lv.positive}/${lv.cells} detGram3 &gt; 0), ${lv.species} cell curvatures and ${lv.edgeSpecies} edge overlaps; the excesses add to 1/4 turn; lit primes {${lv.primes.join(', ')}}.`);
      }
      case 'klein': {
        const kl = m.klein;
        if (!kl.exact) return L(`Ψ 沿缝合圈走第 ${kl.p + 1} 次穿喉；提升沿螺旋往上一层。`, `Ψ is on pass ${kl.p + 1} along the seam; the lift climbs one storey of the helix.`);
        const both360 = L('360° 时提升是 −1，720° 时回到 +1', 'at 360° the lift is −1, at 720° it is +1 again');
        if (kl.p === 0) return L(`起点：Ψ 在缝合圈上，提升 +1。${both360}。`, `Start: Ψ on the seam, lift +1; ${both360}.`);
        return kl.pass.sign < 0
          ? L(`奇数次（${kl.pass.turn}°）：r<sup>${3 * kl.p}</sup> = −1，Ψ − Ψ = 0；六份量子只能各占一个素数模式：30030，无平方因子，μ = ${int(FERMI.mu)}。`, `Odd (${kl.pass.turn}°): r<sup>${3 * kl.p}</sup> = −1, Ψ − Ψ = 0; six quanta must take one prime mode each: 30030, squarefree, μ = ${int(FERMI.mu)}.`)
          : L(`偶数次（${kl.pass.turn}°）：r<sup>${3 * kl.p}</sup> = +1，Ψ + Ψ = 2Ψ；六份挤进模式 2：2⁶ = 64，μ(64) = ${int(BOSE.mu)}。${both360}。`, `Even (${kl.pass.turn}°): r<sup>${3 * kl.p}</sup> = +1, Ψ + Ψ = 2Ψ; six quanta share the mode of 2: 2⁶ = 64, μ(64) = ${int(BOSE.mu)}; ${both360}.`);
      }
      case 'chair': {
        const d = m.density,
          led = d.led;
        if (!d.exact) return L('η 在两档之间：青色载体胞与非对角柱一起变小，紫色角槽与对角柱不动。', 'η between two stops: the cyan carrier cells and the off-diagonal prisms shrink together; the violet socket and the diagonal stay.');
        return lens
          ? L(`Superchair44：56 个青色载体胞存相干，8 个紫色角槽存对角；${SO} = ${fstr(led.S)} 是品红那份。幺模钟 ${ORBIT_TEXT}，Tr M = 8、det M = 1。`, `Superchair44: the 56 cyan carrier cells hold the coherence, the 8 violet socket cells the diagonal; ${SO} = ${fstr(led.S)} is the magenta share. Unimodular clock ${ORBIT_TEXT}, Tr M = 8, det M = 1.`)
          : L(`Tr ρ<sub>η</sub> = ${fstr(led.trace)}；${PQ} = 对角 ${fstr(led.diag)} + 非对角 ${fstr(led.off)} = ${fstr(led.P)}，${SO} = η(2 − η)(N⁴ − D₄)/N⁴ = ${fstr(led.closed)}；η = 1 时 ${PQ} 停在 ${fstr(led.floor)}。`, `Tr ρ<sub>η</sub> = ${fstr(led.trace)}; ${PQ} = diagonal ${fstr(led.diag)} + off-diagonal ${fstr(led.off)} = ${fstr(led.P)}, ${SO} = η(2 − η)(N⁴ − D₄)/N⁴ = ${fstr(led.closed)}; at η = 1, ${PQ} stops at ${fstr(led.floor)}.`);
      }
      case 'metric': {
        const d = m.density,
          mt = m.metric,
          ly = mt.layer,
          lg = mt.ledger;
        if (!d.exact) return L('η 在两档之间：流线随熵变亮，账柱一起长高。', 'η between two stops: the streams brighten with the entropy and the ledger columns grow.');
        const at = ly.rOver ? `r = ${fstr(ly.rOver)} r<sub>s</sub>` : 'r → ∞';
        const head = L(`${TD} = ${fstr(ly.X)}，R = ${fstr(ly.Y)}，${sqs(ly.X)} + ${sqs(ly.Y)} = ${fstr(ly.sum)}；钟在 ${at}。`, `${TD} = ${fstr(ly.X)}, R = ${fstr(ly.Y)}, ${sqs(ly.X)} + ${sqs(ly.Y)} = ${fstr(ly.sum)}; the clock sits at ${at}.`);
        const tail = !lg.covered
          ? L(`凭证 v = ${fstr(mt.v)} 大于 ${SO} = ${fstr(d.led.S)}：下账付不出，凭证不发。`, `Voucher v = ${fstr(mt.v)} exceeds ${SO} = ${fstr(d.led.S)}: the lower ledger cannot pay, no voucher.`)
          : !lg.issued
          ? L('没有凭证，账不动。', 'No voucher: the ledger stays.')
          : lens
          ? L(`凭证 v = ${fstr(mt.v)}：下账 ${fstr(lg.low)}、上账 ${fstr(lg.up)}，喉税让 ΔS = +${fstr(lg.dS)}，回流不经奇点。`, `Voucher v = ${fstr(mt.v)}: ${fstr(lg.low)} below, ${fstr(lg.up)} above; the throat tax makes ΔS = +${fstr(lg.dS)}, and the reflux passes no singularity.`)
          : L(`v = ${fstr(mt.v)}：${fstr(d.led.S)} − ${fstr(mt.v)} = ${fstr(lg.low)}，${fstr(mt.v)} + 1/8 = ${fstr(lg.up)}，ΔS = +${fstr(lg.dS)}。`, `v = ${fstr(mt.v)}: ${fstr(d.led.S)} − ${fstr(mt.v)} = ${fstr(lg.low)}, ${fstr(mt.v)} + 1/8 = ${fstr(lg.up)}, ΔS = +${fstr(lg.dS)}.`);
        return `${head} ${tail}`;
      }
      default: {
        const r = m.station.row;
        return `${r.inv()}${r.anchors.length ? '' : L('（页面现算，无 Lean 锚点）', ' (computed by the page, no Lean anchor)')}`;
      }
    }
  }
  function legendItems() {
    const out = [],
      s = state.scene,
      lay = state.layers;
    if (lay.mesh) out.push(['cy', s === 'mesh' ? L('外凸胞 · 角盈弧 · 点亮的 2 … 13', 'convex cells · excess arcs · lit 2 … 13') : L('外凸胞', 'convex cells')], ['vi', L('鱼眼胞 0 · 侧墙', 'fish-eye cell 0 · walls')]);
    if (lay.klein) {
      out.push(['cy', s === 'klein' ? L('缝合圈 κ* = 1/2 · 偶数层 +1', 'seam κ* = 1/2 · even storey +1') : L('缝合圈 κ* = 1/2', 'seam κ* = 1/2')]);
      out.push(['vi', s === 'klein' ? L('喉 · 回流 · 奇数层 −1', 'throat · reflux · odd storey −1') : s === 'metric' ? L('喉 · 回流 · 静止钟 · 转折点', 'throat · reflux · static clock · turning point') : L('喉 · 回流', 'throat · reflux')]);
    }
    if (lay.chair) out.push(['cy', L('56 个载体胞 · 相干', '56 carrier cells · coherence')], ['vi', L('8 个角槽 · 对角', '8 socket cells · diagonal')], ['mg', L('丢掉的相干', 'lost coherence')]);
    if (s === 'mesh' && lay.mesh && m4()) out.push(['mg', L('缺席的 31、37、47', 'missing 31, 37, 47')]);
    if (s === 'metric') out.push(['cy', L('凯莱层 · θ* 凭证', 'Cayley layer · θ* voucher')], ['mg', L('S<sub>Ω</sub> · 下账', 'S<sub>Ω</sub> · lower ledger')], ['vi', L('上账', 'upper ledger')]);
    out.push(['am', L('当前的量', 'current quantity')]);
    // one swatch per colour: merge the words of repeated colours
    const merged = [];
    for (const [k, t] of out) {
      const hit = merged.find((x) => x[0] === k);
      if (hit) hit[1] += ' · ' + t;
      else merged.push([k, t]);
    }
    return merged;
  }
  const m4 = () => Math.min(split2(state.L).k, 4) === 4;
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    switch (state.scene) {
      case 'mesh':
        return {
          long: [
            '八分球 E₁/₈ 的 [1:1:1] 朝上：青色的胞是一次次中点细分的结果，紫色的鱼眼胞 0 在正中。L = 3 时 64 个胞全部外凸，三个角的直角弧加起来多出 1/4 圈；外圈的柱是素数寄存器，L = 3 点亮连续的 2 到 13。把时间轴推到 L = 4，31、37、47 成了三根品红断柱。',
            'The octant E1/8 with [1:1:1] up: the cyan cells come from repeated midpoint splits, and the violet fish-eye cell 0 sits in the middle. At L = 3 all 64 cells are convex, and the right angles at the three corners exceed a half turn by 1/4 turn; the posts round the foot are the prime register, lit without a gap from 2 to 13 at L = 3. Push the rail to L = 4 and 31, 37 and 47 become three broken magenta posts.'
          ],
          fig: ['L = 3：64 个胞全部外凸，素数寄存器点亮连续的 2 到 13。', 'L = 3: all 64 cells are convex, and the prime register lights 2 to 13 without a gap.']
        };
      case 'klein':
        return {
          long: [
            '青色缝合圈是克莱因瓶两条莫比乌斯带的接缝，要绕两圈才闭合。琥珀箭头 Ψ 沿它穿喉一次（360°）就翻到另一面，提升落到紫色的 −1 层；穿两次（720°）才回到青色的 +1 层。上方六个珠子是素数模式：奇数次各放一份，偶数次全堆在模式 2。紫色流线经过喉回流，[1:2] 与 [2:1] 在腰的两侧互为镜像。',
            'The cyan seam is where the two Möbius bands of the Klein bottle are sewn, and it closes only after two turns. The amber arrow Ψ goes along it: one pass (360°) turns it over and the lift drops to the violet storey −1; only two passes (720°) bring it back to the cyan storey +1. The six beads above are prime modes: an odd pass puts one quantum in each, an even pass stacks them all in the mode of 2. The violet streams flow back through the throat, with [1:2] and [2:1] mirror images across the waist.'
          ],
          fig: ['360° 时提升是 −1，720° 时回到 +1；奇数次六份各占一个模式，偶数次挤在一起。', 'At 360° the lift is −1, at 720° +1 again; after odd passes six quanta take six modes, after even ones they share one.']
        };
      case 'chair':
        return {
          long: [
            '左边是 8 × 8 密度矩阵 ρ<sub>η</sub> 的 64 根柱，右边是同一个矩阵放进 Superchair44：56 个青色载体胞存非对角的相干，8 个紫色角槽胞存对角。η 往上推，青色变小、品红虚柱是丢掉的那份，紫色不动。对角线上的三个珠子是幺模钟 M 的三步 [7:1] → [55:8] → [433:63]。',
            'On the left, the 64 prisms of the 8 × 8 density matrix ρ<sub>η</sub>; on the right, the same matrix placed in Superchair44: the 56 cyan carrier cells hold the off-diagonal coherence, the 8 violet socket cells the diagonal. Push η up and the cyan shrinks, the magenta ghosts are the share that is lost, and the violet stays. The three beads on the diagonal are three steps of the unimodular clock M, [7:1] → [55:8] → [433:63].'
          ],
          fig: ['η = 1/2：紫色对角不动，青色相干缩小；P + S = 11/32 + 21/32 = 1。', 'η = 1/2: the violet diagonal stays and the cyan coherence shrinks; P + S = 11/32 + 21/32 = 1.']
        };
      case 'metric':
        return {
          long: [
            '外壳与外凸网沿 [1:1:1] 子午面剖开：紫色的弗拉姆喉里坐着 θ* 核，喉上的紫环是 r = r<sub>s</sub>/R² 处的静止钟，青色光束是沿 [1:1:1] 的凭证，紫点是它爬到的转折点。上方的纺锤是凯莱层 ν。右边的账柱：品红是 S<sub>Ω</sub>，凭证后下账品红、上账紫色，总和比原来多出喉税 1/8。',
            'The shell and the mesh are cut open along the [1:1:1] meridian: the θ* core sits in the violet Flamm throat, the violet ring on the throat is the static clock at r = r<sub>s</sub>/R², the cyan beam is the voucher along [1:1:1], and the violet point is the turning point it climbs to. The spindle above is the Cayley layer ν. The ledger columns on the right: magenta is S<sub>Ω</sub>; after the voucher the lower ledger is magenta and the upper violet, and together they exceed the old one by the throat tax 1/8.'
          ],
          fig: ['η = 1：P = 1/8、S = 7/8；凭证 1/4 后下账 5/8、上账 3/8，ΔS = +1/8。', 'η = 1: P = 1/8 and S = 7/8; after the voucher 1/4, 5/8 below and 3/8 above, ΔS = +1/8.']
        };
      default:
        return {
          long: ['三层同时打开：上面是剖开的八分球与克莱因喉，下面是 Superchair44 的甲板。外面一圈九个规格站，每个用细线指回它说的部件；转到哪一站，标题就给出那一站的精确不变量与 Lean 锚点。四个名字 Octarcon、Klein64、Kleinoplex、太极原砖各自算出同一对不变量 (64, 1/2)。', 'All three layers at once: the octant and the Klein throat above, the deck of Superchair44 below. Nine stations stand on a ring outside, each with a thin line back to the part it names; the station you turn to gives its exact invariant and Lean anchors in the title. The four names Octarcon, Klein64, Kleinoplex and Taiji Prototile each compute the same pair of invariants (64, 1/2).'],
          fig: ['九个规格站围着三层：第 9 站是 θ* 核，κ* = 1/2。', 'Nine stations round the three layers: station 9 is the θ* core, κ* = 1/2.']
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
    const d = m.density;
    const pill = {
      mesh: ['L', m.mesh.exact ? `${m.mesh.l} · ${m.mesh.lv.cells}` : '≈ ' + kit.fix(m.mesh.t, 2)],
      klein: ['(−1)<sup>p</sup>', m.klein.pass.sign > 0 ? '+1' : '−1'],
      chair: [PQ, d.exact ? fstr(d.led.P) : '≈ ' + kit.fix(d.P, 3)],
      metric: ['ΔS', d.exact ? (m.metric.ledger.issued ? '+' : '') + fstr(m.metric.ledger.dS) : '—'],
      blueprint: [L('站', 'Station'), `${m.station.k + 1}/9`]
    }[state.scene];
    $('scenePill').innerHTML = `${pill[0]} <strong>${pill[1]}</strong>`;
    $('keyPill').innerHTML = `${L('透镜', 'Lens')} <strong>${state.lens ? 'MODEL' : 'LEAN ✓ / NUM'}</strong>`;
  }
  /* labels on the stage */
  /** A label beside its anchor: its near edge `gap` pixels from the anchor on the side `side` (+1 right, −1 left of the
      screen), measured on the label itself; `dy` pixels lower (negative: higher). */
  function sideTag(key, at, html, cls, side, gap = 8, dy = 0) {
    const c = `${cls} k-${key}`;
    sc.tag(key, at, html, c, { occlude: false, dy });
    const el = stage.querySelector(`.tags .tag.k-${key}`),
      w = el ? el.getBoundingClientRect().width : 60;
    sc.tag(key, at, html, c, { occlude: false, dx: side * (w / 2 + gap), dy });
  }
  /** A point pushed away from the axis in screen space by d world units (for labels round a ring). */
  const outward = (p, d) => {
    const x = dot(p, cam.R),
      y = dot(p, cam.U) - dot([0, 0, p[2]], cam.U),
      n = hypot(x, y) || 1;
    return add(p, add(scale(cam.R, (x / n) * d), scale(cam.U, (y / n) * d)));
  };
  const screenSide = (p) => (dot(p, cam.R) < 0 ? -1 : 1);
  /** A label moved off its anchor by (dx, dy) world units along the screen axes, joined to it by a thin ink line, so
      that labels round a dense part stand in the clear and still point at what they name. */
  function callout(key, at, html, cls, dx, dy) {
    const to = add(at, add(scale(cam.R, dx), scale(cam.U, dy)));
    sc.line([at, to], { color: P.ink, width: 0.9, alpha: 0.6 });
    sc.tag(key, to, html, cls, { occlude: false });
  }
  function tags(m) {
    if (TRV.thumbMode) return;
    const s = state.scene,
      lay = state.layers;
    if (s === 'mesh' && lay.mesh) {
      const ms = m.mesh,
        lv = ms.lv,
        cap = CAP[ms.l];
      sideTag('cells', octPt(CORNERS[1], RD * 1.02), `${lv.positive}/${lv.cells} detGram3 &gt; 0`, 'raw backed c-cy', screenSide(octPt(CORNERS[1])), 14);
      sideTag('fish', cap.centres[0], L('鱼眼胞 0', 'fish-eye 0'), 'raw backed c-vi', -1, 14, -6);
      sideTag('excess', octPt(CORNERS[0], RD * 1.02), L('Σ 角盈 = 1/4 圈', 'Σ excess = 1/4 turn'), 'raw backed c-cy', screenSide(octPt(CORNERS[0])), 16);
      sideTag('level', ladderAt(ms.t), ms.exact ? `L = ${ms.l}${ms.l === 3 ? ' · η³ = 0' : ms.l === 4 ? L(' · 反事实', ' · counterfactual') : ''}` : `L ${approx(ms.t, 2)}`, 'raw backed c-am', 1, 22);
      PRIME_LIST.forEach((p, i) => {
        const st = primeState(ms.l, p);
        // the six lit primes up to 13 and the gaps carry numbers; the posts lit only at L = 4 are named in the subline
        if (st === 'off' || st === 'high') return;
        sc.tag('pr' + p, outward(add(postAt(i), [0, 0, 0.1]), 0.2), String(p), `raw small ${st === 'low' ? 'c-cy' : 'c-mg'}`, { occlude: false });
      });
    } else if (s === 'klein' && lay.klein) {
      const kl = m.klein;
      sideTag('waist', seamAt(PI * 0.55), 'κ* = 1/2 · S¹', 'raw backed c-cy', screenSide(seamAt(PI * 0.55)), 12);
      sideTag('p360', add(seamAt(TAU), scale(seamNormal(TAU), 0.2)), '360° · −1', 'raw backed c-vi', -1, 12);
      sideTag('p720', add(seamAt(0), scale(seamNormal(0), 0.24)), '720° · +1', 'raw backed c-cy', 1, 12);
      sideTag('sign', helixAt(kl.t), kl.exact ? `p = ${kl.p} · (−1)<sup>p</sup> = ${kl.pass.sign > 0 ? '+1' : '−1'}` : `p ${approx(kl.t, 2)}`, 'raw backed c-am', screenSide(helixAt(kl.t)), 22);
      sideTag('flip', kappaOnStream(1, FLIPS[1].up), '[1:2] ↔ [2:1]', 'raw backed c-cy', screenSide(kappaOnStream(1, FLIPS[1].up)), 10);
      sideTag('reflux', streamArc(5, PI * 0.72), '64 → 64', 'raw backed c-vi', screenSide(streamArc(5, PI * 0.72)), 10);
      sideTag('reg', add(modeAt(3), [0, 0, 0.1]), kl.pass.sign < 0 ? '30030 = 2·3·5·7·11·13' : '2⁶ = 64', `raw backed ${kl.pass.sign < 0 ? 'c-vi' : 'c-cy'}`, screenSide(modeAt(3)), 10);
    } else if (s === 'chair' && lay.chair) {
      const d = m.density;
      sideTag('diag', add(entryAt(0, 0), [0, 0, HM * fval(DENS[d.psi].rho0[0][0])]), '8 · ρ<sub>ii</sub>', 'raw backed c-vi', -1, 12);
      sideTag('off', add(entryAt(0, 7), [0, 0, 0.12]), '56 · ρ<sub>ij</sub>', 'raw backed c-cy', 1, 10);
      if (d.eta > 1e-6) sideTag('lost', add(entryAt(7, 0), [0, 0, 0.1]), d.exact ? `${SO} = ${fstr(d.led.S)}` : `${SO} ${approx(d.S, 3)}`, 'raw backed c-mg', -1, 12);
      sideTag('split', add(CUBE_C, [-2 * CS, 2 * CS, 2 * CS]), '56 + 8 = 64', 'raw backed c-ik', -1, 8, -8);
      callout('clockM', clockBead(2), ORBIT_TEXT, 'raw backed c-cy', 0.5, 0.62);
      sideTag('eta0', rulerAt(-0.3), 'η = 0', 'raw c-ik', -1, 14);
      sideTag('eta1', rulerAt(4.3), 'η = 1', 'raw c-ik', 1, 14);
    } else if (s === 'metric') {
      const mt = m.metric,
        ly = mt.layer,
        d = m.density;
      if (lay.klein) {
        const here = clockWorld(m);
        callout('clock', here, ly.rOver ? `r = ${fstr(ly.rOver)} r<sub>s</sub>` : 'r → ∞', 'raw backed c-vi', -1.05, -0.12);
        const turn = turnWorld(m);
        if (turn) callout('turn', turn, `r′ = ${fstr(mt.lift.rOver)} r<sub>s</sub>`, 'raw backed c-vi', -1.0, 0.32);
        else if (mt.lift.escape) callout('turn', add(here, [0, 0, 0.5]), L('逃逸', 'escape'), 'raw backed c-vi', -0.9, 0.3);
        if (fval(mt.v) > 0) callout('beam', add(here, [0, 0, 0.18 + 0.8 * fval(mt.v)]), `[1:1:1] · v = ${fstr(mt.v)}`, 'raw backed c-cy', 0.95, 0.42);
        sideTag('spindle', arcPoint(fval(ly.nu), PI * 0.1, 0.62), `ν = ${Q_TEXT[state.nu]} · ${TD} = ${fstr(ly.X)} · R = ${fstr(ly.Y)}`, 'raw backed c-cy', 1, 16);
        callout('core', T_C, 'θ* = cos θ*', 'raw backed c-cy', 1.0, -0.42);
        const k = range(8).reduce((b, i) => (dot(streamArc(i, PI / 2), cam.R) > dot(streamArc(b, PI / 2), cam.R) ? i : b), 0);
        sideTag('reflux', streamArc(k, PI * 0.62), '64 → 64 · A ≥ 2M', 'raw backed c-vi', 1, 10);
      }
      const lg = mt.ledger;
      sideTag('eta', gaugeAt(d.t), d.exact ? `η = ${Q_TEXT[d.e]}` : `η ${approx(d.eta, 2)}`, 'raw backed c-am', -1, 22);
      sideTag('ledger', add(colAt(1), [0, 0, HG + 0.02]), lg.issued && d.exact ? `${fstr(lg.low)} + ${fstr(lg.up)} · ΔS = +${fstr(lg.dS)}` : d.exact ? `${SO} = ${fstr(d.led.S)}` : `${SO} ${approx(d.S, 3)}`, 'raw backed c-mg', 1, 12, -10);
    } else if (s === 'blueprint') {
      STATIONS.forEach((_, i) => sc.tag('st' + i, ellipsePt(SLOT[i], 0.24), String(i + 1), 'raw ' + (i === m.station.k ? 'c-am' : 'c-ik'), { occlude: false }));
      // the four names, each beside the part its common factor (64, 1/2) is computed from
      if (lay.mesh) sideTag('nmOct', [0, 0, Z_CAP + 0.02], NAMES[0].name, 'raw backed small c-ik', -1, 10, -10);
      if (lay.klein) sideTag('nmKlein', shellAt(PI * 0.15, 0.35), NAMES[1].name, 'raw backed small c-ik', screenSide(shellAt(PI * 0.15, 0.35)), 10);
      if (lay.chair) sideTag('nmPlex', add(entryAt(7, 0), [0, 0, 0.05]), NAMES[2].name, 'raw backed small c-ik', -1, 10);
      // beside the middle of the cube's right edge: station 7 takes the number below its front corner
      if (lay.chair) sideTag('nmTaiji', add(CUBE_C, [2 * CS, 2 * CS, 0]), NAMES[3].name, 'raw backed small c-ik', 1, 10);
    }
  }
  /** Labels keep near their anchors and stay off the title, the buttons, the legend, the handle, each other and the
      marks `keep` lists as [x, y, half side] squares in stage pixels. */
  function fitLabels(keep = []) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    // the legend box spans the stage between its side insets; only its item spans hold ink, so they are what labels avoid
    const occupied = [$('hudTl'), ...Array.from($('legend')?.children || []), $('hudTr'), handle].filter((el) => !el.hidden && el.getClientRects().length && getComputedStyle(el).display !== 'none').map((el) => el.getBoundingClientRect());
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
  /** The world point of the amber handle for a rail value v of the scene. */
  function handleWorld(v) {
    switch (state.scene) {
      case 'mesh':
        return ladderAt(clamp(v, 0, 4));
      case 'klein':
        return helixAt(clamp(v, 0, 4));
      case 'chair':
        return rulerAt(clamp(v, 0, 4));
      case 'metric':
        return gaugeAt(clamp(v, 0, 4));
      default:
        return stationHere(v);
    }
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(m);
    sc.begin();
    const s = state.scene,
      lay = state.layers;
    if (lay.mesh) {
      drawMesh(m, s === 'klein' ? 'wire' : 'solid');
      if (s === 'mesh') {
        drawPrimes(m);
        drawLadder();
      }
    }
    if (lay.klein) {
      drawKlein(m);
      if (s === 'klein') drawSpin(m);
    }
    if (lay.chair) drawChair(m);
    if (s === 'metric') drawMetric(m);
    if (s === 'blueprint') drawStations(m);
    // the current quantity: the projection is orthographic, so a mark slid 1.8 towards the viewer along cam.D keeps its
    // screen point and no solid in front can cut it; a still has no handle button, and an amber ring takes its place
    const here = handleWorld(state[RAILVAR[s]]),
      fwd = add(here, scale(cam.D, 1.8));
    sc.bead(fwd, { color: P.amber, r: 6, key: 'current' });
    if (TRV.still) sc.ring(fwd, { color: P.amber, r: 11, normal: cam.D, key: 'stillHalo' });
    tags(m);
    sc.end();
    handle.hidden = TRV.still;
    const q = sc.p(here);
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    // no label covers the handle or the still's ring (outer radius 11 · 1.28 px), in either mode
    const keep = [[q[0], q[1], 18]];
    const turn = s === 'metric' && lay.klein ? turnWorld(m) : null;
    if (turn) keep.push([...sc.p(turn).slice(0, 2), 12]);
    // on card 1 no number is pushed onto a lit or broken post: squares as wide as the post (radius 0.016), 4 px apart
    // from its foot to its top; fitLabels keeps its usual 3 px off them
    if (s === 'mesh' && lay.mesh) {
      const o = sc.p([0, 0, 0]),
        e = sc.p(cam.R),
        h = Math.max(1, 0.016 * hypot(e[0] - o[0], e[1] - o[1]));
      PRIME_LIST.forEach((p, i) => {
        const st = primeState(m.mesh.l, p);
        if (st === 'off') return;
        const [x0, y0] = sc.p(postAt(i)),
          [x1, y1] = sc.p(add(postAt(i), [0, 0, POST_H[st] + (st === 'gap' ? 0.05 : 0)])),
          n = Math.max(2, Math.ceil(hypot(x1 - x0, y1 - y0) / 4));
        for (let k = 0; k <= n; k++) keep.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n, h]);
      });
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
      titleEl = $('plotTitle'),
      meta = $('plotMeta');
    const etaTicks = Q_TEXT.map((x, k) => [k, x]);
    if (s === 'mesh') {
      titleEl.textContent = L('每层点亮的素数：L = 3 连续到 13，L = 4 缺 31、37、47', 'Primes lit at each level: L = 3 runs to 13 without a gap, L = 4 misses 31, 37, 47');
      meta.textContent = `L = ${m.mesh.l}`;
      const g = kit.plot(cv, { x: [-0.7, 15.7], y: [-0.7, 4.7], pad: PAD });
      g.axes({ xTicks: PRIME_LIST.map((p, i) => [i, String(p)]), yTicks: range(5).map((l) => [l, 'L ' + l]) });
      g.hline(m.mesh.l, P.amber, { alpha: 0.55, width: 1.4 });
      for (let l = 0; l <= 4; l++)
        PRIME_LIST.forEach((p, i) => {
          const st = primeState(l, p);
          g.dot(i, l, st === 'low' ? P.cyan : st === 'high' ? P.violet : st === 'gap' ? P.magenta : P.ink, st === 'off' ? 1.6 : 3.6);
        });
    } else if (s === 'klein') {
      titleEl.textContent = L('提升的符号随穿喉次数：360° 为 −1，720° 回到 +1', 'Sign of the lift against the passes: −1 at 360°, +1 again at 720°');
      meta.textContent = `p = ${m.klein.p} · ${m.klein.pass.sign > 0 ? '+1' : '−1'}`;
      const g = kit.plot(cv, { x: [-0.2, 4.2], y: [-1.35, 1.35], pad: PAD });
      g.axes({ xTicks: range(5).map((k) => [k, `${k} · ${360 * k}°`]), yTicks: [[-1, '−1'], [0, '0'], [1, '+1']] });
      g.hline(0, P.ink, { alpha: 0.5 });
      g.line(sample(160, (u) => [4 * u, cs(4 * PI * u)]), P.ink, { width: 1.4 });
      range(5).forEach((k) => g.dot(k, k % 2 ? -1 : 1, k % 2 ? P.violet : P.cyan, 4));
      g.vline(m.klein.t, P.amber, { width: 1.6 });
      g.dot(m.klein.t, cs(PI * m.klein.t), P.amber, 4.5);
    } else if (s === 'chair' || s === 'metric') {
      const k = state.psi,
        floor = fval(LEDGERS[k][4].floor);
      if (s === 'chair') {
        titleEl.textContent = L(`纯度 P 与熵 S 随 η：P + S = 1，η = 1 时 P = D₄/N⁴ = ${fstr(LEDGERS[k][4].floor)}`, `Purity P and entropy S against η: P + S = 1, at η = 1 P = D₄/N⁴ = ${fstr(LEDGERS[k][4].floor)}`);
        meta.innerHTML = `ψ = ${PSI_TEXT[k]}`;
        const g = kit.plot(cv, { x: [-0.2, 4.2], y: [0, 1.08], pad: PAD });
        g.axes({ xTicks: etaTicks, yTicks: [[0, '0'], [0.125, '1/8'], [0.5, '1/2'], [1, '1']] });
        g.hline(1, P.ink, { alpha: 0.5, dash: [4, 4] });
        g.hline(floor, P.violet, { width: 1.2, dash: [5, 4] });
        g.line(sample(80, (u) => [4 * u, pF(k, u)]), P.cyan, { width: 2 });
        g.line(sample(80, (u) => [4 * u, 1 - pF(k, u)]), P.magenta, { width: 2 });
        LEDGERS[k].forEach((led, e) => {
          g.dot(e, fval(led.P), e === m.density.e ? P.amber : P.cyan, e === m.density.e ? 5 : 3.2);
          g.dot(e, fval(led.S), P.magenta, 3.2);
        });
        g.vline(m.density.t, P.amber, { width: 1.6 });
      } else {
        titleEl.textContent = L('熵账：左柱是凭证前的 SΩ，右柱是凭证后的下账 + 上账，两者恒差喉税 1/8', 'Entropy ledger: the left column is SΩ before the voucher, the right one the lower + upper ledgers after it, always 1/8 apart');
        meta.textContent = `v = ${fstr(m.metric.v)}`;
        const g = kit.plot(cv, { x: [-0.6, 4.6], y: [0, 1.2], pad: PAD });
        g.axes({ xTicks: etaTicks, yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] });
        g.hline(1, P.ink, { alpha: 0.5, dash: [4, 4] });
        LEDGERS[k].forEach((led, e) => {
          const lg = voucherOf(led.S, m.metric.v),
            on = e === m.density.e,
            a = on ? 0.92 : 0.45,
            S = fval(led.S);
          g.rect(e - 0.36, 0, e - 0.04, S, P.magenta, { alpha: a * 0.7 });
          const low = fval(lg.low);
          g.rect(e + 0.04, 0, e + 0.36, low, P.magenta, { alpha: a });
          if (lg.issued) g.rect(e + 0.04, low, e + 0.36, low + fval(lg.up), P.violet, { alpha: a });
        });
        g.vline(m.density.t, P.amber, { width: 1.6 });
      }
    } else {
      titleEl.textContent = L('九个规格站各自的 Lean 锚点数（共 26 条；第 7 站由页面现算）', 'Lean anchors of each of the nine stations (26 in all; station 7 is computed by the page)');
      meta.textContent = `${m.station.k + 1}/9`;
      const g = kit.plot(cv, { x: [0.4, 9.6], y: [0, 7.8], pad: PAD });
      g.axes({ xTicks: STATIONS.map((_, k) => [k + 1, String(k + 1)]), yTicks: [[0, '0'], [2, '2'], [4, '4'], [7, '7']] });
      STATIONS.forEach((r, k) => g.rect(k + 1 - 0.3, 0, k + 1 + 0.3, Math.max(0.12, r.anchors.length), r.anchors.length ? P.cyan : P.ink, { alpha: k === m.station.k ? 0.92 : 0.4 }));
      g.vline(m.station.k + 1, P.amber, { width: 1.6 });
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  function readings(m) {
    const ms = m.mesh,
      lv = ms.lv;
    put('roMesh', `L = ${ms.l} · ${lv.cells} ${L('个胞', 'cells')} · ${lv.positive}/${lv.cells} detGram3 &gt; 0 · ${lv.species} / ${lv.edgeSpecies} · Σ E ${rel(frac(1n, 4n), lv.excess, 4)} ${L('圈', 'turn')} · {${lv.primes.join(', ')}} · ${gapText(lv)} · ${L('寄存器', 'register')} ${HALT.regs[Math.min(ms.l, 3)]}`);
    const kl = m.klein;
    put('roKlein', `p = ${kl.p} · ${kl.pass.turn}° · (−1)<sup>p</sup> = ${kl.pass.sign > 0 ? '+1' : '−1'} · Ψ ${kl.pass.sign > 0 ? '+' : '−'} Ψ = ${kl.pass.amp ? '2Ψ' : '0'} · r<sup>${3 * kl.p}</sup> = ${kl.pass.sign > 0 ? '1' : '−1'} · ${kl.pass.sign < 0 ? `30030, μ = ${int(FERMI.mu)}` : `2⁶ = 64, μ = ${int(BOSE.mu)}`} · [1:2] ↔ [2:1]: ${fstr(FLIPS[1].up)} + ${fstr(FLIPS[1].down)} = ${fstr(FLIPS[1].sum)} · 64 → 64: ${SWAP.flipped}/${SWAP.count} det &lt; 0`);
    const d = m.density,
      led = d.led;
    put('roChair', `ψ = ${PSI_TEXT[d.psi]} · η = ${Q_TEXT[d.e]} · Tr ρ<sub>η</sub> = ${fstr(led.trace)} · ${PQ} = ${fstr(led.diag)} + ${fstr(led.off)} = ${fstr(led.P)} · ${SO} = ${fstr(led.closed)} · N² = ${DENS[d.psi].N2}, D₄ = ${DENS[d.psi].D4} · M: ${ORBIT_TEXT}, Tr = ${CLOCK.trace}, det = ${CLOCK.det}`);
    const mt = m.metric,
      ly = mt.layer,
      lg = mt.ledger,
      lf = mt.lift;
    const fate = sign(mt.v) === 0 ? L('不动', 'at rest') : lf.escape ? L('逃逸', 'escape') : `r′/r<sub>s</sub> = ${both(lf.rOver, 3)}`;
    const ledgerText = !lg.covered ? L('凭证未发（v &gt; S<sub>Ω</sub>）', 'no voucher (v &gt; S<sub>Ω</sub>)') : lg.issued ? `${fstr(lg.low)} + ${fstr(lg.up)} · ΔS = +${fstr(lg.dS)}` : 'ΔS = 0';
    put('roMetric', `ν = ${Q_TEXT[state.nu]} · ${TD} = ${fstr(ly.X)} · R = ${fstr(ly.Y)} · ${TD}² + R² = ${fstr(ly.sum)} · r/r<sub>s</sub> ${ly.rOver ? '= ' + fstr(ly.rOver) : '= ∞'} · v = ${fstr(mt.v)} · ${ledgerText} · ${fate}`);
    const r = m.station.row;
    put('roStation', `${m.station.k + 1} · ${L(...r.name)} · ${r.inv()} · ${r.anchors.length ? r.anchors.join(', ') : 'NUM'} · ${NAMES.map((n) => n.name).join(' · ')}: (64, 1/2) ${COMMON ? '<span class="nummark">✓</span>' : '✗'}`);
    const key = {
      mesh: () => [`${lv.positive}/${lv.cells} detGram3 &gt; 0`, ms.l === 3 ? L('素数寄存器 2 … 13 没有缺口', 'prime register 2 … 13 without a gap') : gapText(lv)],
      klein: () => [kl.pass.sign > 0 ? 'Ψ + Ψ = 2Ψ' : 'Ψ − Ψ = 0', `${kl.pass.turn}° · r<sup>${3 * kl.p}</sup> = ${kl.pass.sign > 0 ? '+1' : '−1'}`],
      chair: () => [`${PQ} + ${SO} = ${fstr(led.sum)}`, `${fstr(led.P)} + ${fstr(led.S)} · Tr ρ<sub>η</sub> = ${fstr(led.trace)}`],
      metric: () => [lg.issued ? `ΔS = +${fstr(lg.dS)}` : `${PQ} = ${fstr(led.P)}`, `${PQ} = ${fstr(led.P)} · ${SO} = ${fstr(led.S)} · ${sqs(ly.X)} + ${sqs(ly.Y)} = 1`],
      blueprint: () => [r.inv().split(' · ')[0], L(...r.name)]
    }[state.scene]();
    put('roKey', key[0]);
    put('roKeySub', ' · ' + key[1]);
    put('roNote', L(`${L(...SCENE_NAME[state.scene][state.lens])}：读数由页面用整数与分数现算；角盈之和、θ* 与画面的小数是浮点。`, `${L(...SCENE_NAME[state.scene][state.lens])}: readings computed by the page in integers and fractions; the sum of excesses, θ* and the decimals of the picture are floating point.`));
    psiChips.set(String(state.psi), true);
    etaChips.set(String(Math.round(state.eta)), true);
    nuChips.set(String(state.nu), true);
    vChips.set(String(state.v), true);
    syncLayers();
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      mesh: `4<sup>L</sup> ${L('个胞', 'cells')} · detGram3 = det²/(‖a‖²‖b‖²‖c‖²) · ${PROG_TEXT}`,
      klein: `r = (1, 1, 1, 1)/2 · r<sup>3p</sup> = (−1)<sup>p</sup> · κ(1, k) + κ(k, 1) = 1`,
      chair: `${PQ}(η) = D₄/N⁴ + (1 − η)²(1 − D₄/N⁴) · M = [[7, 6], [1, 1]]`,
      metric: `${TD} = (1 − ν²)/(1 + ν²) · R = 2ν/(1 + ν²) · (S − v) + (v + 1/8) − S = 1/8`,
      blueprint: STATIONS[m.station.k].inv()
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
    rate: RAILS.mesh.rate,
    step: 1,
    max: RAILS.mesh.max,
    t: 3,
    format: (t) => {
      const v = settled(t),
        { k, f } = split2(v);
      switch (state.scene) {
        case 'mesh':
          return f > 0 ? `L ${k} → ${k + 1}` : `L = ${Math.min(k, 4)}`;
        case 'klein':
          return f > 0 ? `p ${approx(v, 2)}` : `p = ${Math.min(k, 4)} · ${360 * Math.min(k, 4)}°`;
        case 'chair':
        case 'metric':
          return f > 0 ? `η ${Q_TEXT[k]} → ${Q_TEXT[Math.min(k + 1, 4)]}` : `η = ${Q_TEXT[Math.min(k, 4)]}`;
        default:
          return f > 0 ? `${L('站', 'station')} ${k + 1} → ${k + 2}` : `${L('站', 'station')} ${Math.min(k, ST_MAX) + 1}`;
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
      state[RAILVAR[state.scene]] = settled(t);
      // a card plays from its start up to its still and parks there; a step plays one step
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
     leaves; the first touch of the reader ends this for good. The whole lab embedded without a card parks on its still */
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
  /** After a click with the pointer on one of the page's own switches, hand the focus to the stage, so that Space plays
      and pauses the clock instead of pressing the switch again (as kit does for its chips and cards). */
  function giveFocus(ev) {
    if (!ev || !(ev.detail > 0)) return;
    if (!stage.hasAttribute('tabindex')) stage.setAttribute('tabindex', '-1');
    stage.focus({ preventScroll: true });
  }
  /** A parameter: on the rail of the scene it moves the clock, otherwise it is set directly. */
  function setParam(name, v) {
    leave();
    if (RAILVAR[state.scene] === name) clock.set(v);
    else state[name] = v;
    paint();
  }
  const psiChips = kit.chips($('psiChips'), 'psi', (v) => setParam('psi', Number(v)));
  const etaChips = kit.chips($('etaChips'), 'eta', (v) => setParam('eta', Number(v)));
  const nuChips = kit.chips($('nuChips'), 'nu', (v) => setParam('nu', Number(v)));
  const vChips = kit.chips($('vChips'), 'v', (v) => setParam('v', Number(v)));
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = v;
    aim(600);
    paint();
  });
  /* the three layers and the cut: switches, not an exclusive group; one layer at least stays on */
  const LAYER_KEYS = ['mesh', 'klein', 'chair'];
  function syncLayers() {
    for (const b of document.querySelectorAll('[data-layer], [data-hud-layer]')) {
      const k = b.dataset.layer || b.dataset.hudLayer;
      b.setAttribute('aria-pressed', String(!!state.layers[k]));
    }
    for (const id of ['cutBtn', 'hudCut']) $(id).setAttribute('aria-pressed', String(state.cut));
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
  function toggleCut(ev) {
    leave();
    state.cut = !state.cut;
    syncLayers();
    giveFocus(ev);
    paint();
  }
  for (const b of document.querySelectorAll('[data-layer], [data-hud-layer]')) b.addEventListener('click', (ev) => toggleLayer(b.dataset.layer || b.dataset.hudLayer, ev));
  for (const id of ['cutBtn', 'hudCut']) $(id).addEventListener('click', toggleCut);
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
    Object.assign(state, FRESH(), p.set || {});
    state.layers = { mesh: p.layers.includes('mesh'), klein: p.layers.includes('klein'), chair: p.layers.includes('chair') };
    state.cut = p.cut;
    // a still, a reader who asked for reduced motion and a freshly opened page park on the declared frame
    const parked = TRV.still || TRV.reduceMotion || booting;
    state[RAILVAR[p.scene]] = parked ? p.still : 0;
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
    mesh: () =>
      LEVEL.map((lv) => `L = ${lv.l}: ${lv.cells} ${L('胞', 'cells')}, ${lv.positive}/${lv.cells} detGram3 &gt; 0, ${lv.species}/${lv.edgeSpecies}, Σ E/2π ${approx(lv.excess, 6)}, {${lv.primes.join(', ')}}${lv.gaps.length ? ` ${L('缺', 'missing')} ${lv.gaps.join(', ')}` : ''}`).join(L('；', '; ')) +
      `${L('；', '; ')}d₀ ${L('闭链', 'loops')} ${LEVEL[3].loops}/64 = 0, ${L('内边相消', 'inner edges cancel')} ${CANCEL.ok}/${CANCEL.parents}, d₂d₁e = 0 ${D2D1.zero}/${D2D1.total}, detGram3(1, pHalf, qHalf) = ${fstr(TRIAD)}, ${L('范数 5 生成元', 'norm-five generators')} ${LPS.norm5}/${LPS.count}, κ = 1/5 ${LPS.kappa}/${LPS.count}`,
    halt: () => `${PROG_TEXT}: ${HALT.runs.slice(0, HALT.haltAt + 1).join(' → ')}${L('，停在第 ', ', halts after step ')}${HALT.haltAt}${L(' 步', '')}, run(${HALT.haltAt} + x) = ${HALT.runs[HALT.haltAt]} ${HALT.stable ? '(x = 0 … 4)' : '✗'}; ${L('寄存器', 'registers')} ${HALT.regs.slice(0, 4).join(', ')} ${HALT.matches ? L('= 各层点亮的素数之积', '= the products of the lit primes') : '✗'}; η³ = ⟨${JET.cube.map(fstr).join(', ')}⟩`,
    klein: () => `r³ = ${BEATS[3].num[0] < 0n ? '−1' : '?'}, r⁶ = ${BEATS[6].num[0] > 0n ? '1' : '?'}, kappa_spin(1, r³) = ${fstr(BEATS[3].kspin)}, kappa_spin(1, r⁶) = ${fstr(BEATS[6].kspin)}; r<sup>3p</sup> = (−1)<sup>p</sup> ${PASSES.filter((x) => x.rotorOk).length}/5; ${L('赫维茨单位', 'Hurwitz units')} ${HURWITZ.unit}/${HURWITZ.count}${HURWITZ.rotor ? L('，含 (1, 1, 1, 1)', ', including (1, 1, 1, 1)') : ''}; JW N = 3: c c† + c† c = 1 ${JW.car}/${JW.N}, c² = 0 ${JW.nil}/${JW.N}, {c<sub>i</sub>, c<sub>j</sub>} = 0 ${JW.anti}/${JW.pairs}; 64 → 64: ${SWAP.onto}/${SWAP.count}, det &lt; 0 ${SWAP.flipped}/${SWAP.count}, detGram3 ${L('不变', 'kept')} ${SWAP.kept}/${SWAP.count}; ${FLIPS.map((f) => `κ(1, ${f.k}) + κ(${f.k}, 1) = ${fstr(f.up)} + ${fstr(f.down)} = ${fstr(f.sum)}`).join(', ')}; κ(2, 2) = ${fstr(KSCALE)}; A(r) ${L('在', 'at')} r = ${ISO.rows.map((x) => fstr(x.r)).join(', ')}: ${ISO.rows.map((x) => fstr(x.A)).join(', ')}, A(ι(r)) = A(r) ${ISO.rows.filter((x) => x.mirror).length}/5, ι(ι(r)) = r ${ISO.rows.filter((x) => x.back).length}/5, A = 2 ${L('恰在', 'exactly at')} r = ${ISO.onlyHalf.join(', ')}; χ = ${CHI.klein} (${L('网格', 'grid')}), ${CHI.mob} + ${CHI.mob} − ${CHI.seam} = ${CHI.glued}; μ(30030) = ${int(FERMI.mu)}, μ(64) = ${int(BOSE.mu)}`,
    chair: () =>
      PSIS.map((_, k) => `ψ = ${PSI_TEXT[k]}: ${LEDGERS[k].map((led) => `${fstr(led.P)} + ${fstr(led.S)}${led.match ? '' : ' ✗'}`).join(', ')} (η = 0 … 1)${L('，下限 ', ', floor ')}${fstr(LEDGERS[k][4].floor)}${WALSH.diagonal[k] ? L('，阿达马坐标对角', ', diagonal in Hadamard coordinates') : ''}`).join(L('；', '; ')) +
      `${L('；', '; ')}Φ(Φρ) = Φρ ${LEDGERS.flat().filter((x) => x.idem).length}/15; H₈H₈ᵀ = 8I ${WALSH.ortho ? '✓' : '✗'}; ${CARRIER.length} + ${SOCKET.length} = 64; M: ${ORBIT_TEXT}, Tr = ${CLOCK.trace}, det = ${CLOCK.det}, ${L('相邻行列式', 'cross determinants')} ${CLOCK.crossDet.join(', ')}, ${CLOCK.ratios.map(fstr).join(', ')} → 3 + √15 ${approx(CLOCK.slope, 4)}`,
    metric: () =>
      CAYLEY.map((c) => `ν = ${fstr(c.nu)}: ${sqs(c.X)} + ${sqs(c.Y)} = ${fstr(c.sum)}, r/r<sub>s</sub> = ${c.rOver ? fstr(c.rOver) : '∞'}${c.w ? `, w = ${fstr(c.w)}` : ''}`).join(L('；', '; ')) +
      `${L('；', '; ')}ν = 1/2: ${VOUCHERS.map((v) => {
        const lf = liftOf(CAYLEY[2], v);
        return `v = ${fstr(v)} → ${sign(v) === 0 ? L('不动', 'at rest') : lf.escape ? L('逃逸', 'escape') : `r′/r<sub>s</sub> = ${fstr(lf.rOver)}`}`;
      }).join(', ')}${L('；', '; ')}η = 1, S<sub>Ω</sub> = 7/8: ${VOUCHERS.slice(1).map((v) => {
        const lg = voucherOf(LEDGERS[0][4].S, v);
        return `v = ${fstr(v)}: ${fstr(lg.low)} + ${fstr(lg.up)}, ΔS = +${fstr(lg.dS)}`;
      }).join(', ')}`,
    stations: () => STATIONS.map((r, k) => `${k + 1}: ${r.inv()}`).join(L('；', '; ')) + `${L('；', '; ')}${NAMES.map((n) => `${n.name} (${L(...n.from)}) → (${n.factor[0]}, ${fstr(n.factor[1])})`).join(', ')}`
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
      const d = m.density;
      return plain({
        scene: state.scene,
        L: state.L,
        p: state.p,
        eta: state.eta,
        nu: state.nu,
        v: state.v,
        psi: state.psi,
        station: state.station,
        layers: { ...state.layers },
        cut: state.cut,
        t: clock.t,
        max: clock.max,
        playing: clock.playing,
        preset: cards.current,
        lens: state.lens,
        cam: state.cam,
        camera: { ...sc.cam },
        mesh: { level: m.mesh.l, exact: m.mesh.exact, cells: m.mesh.lv.cells, positive: m.mesh.lv.positive, species: m.mesh.lv.species, edgeSpecies: m.mesh.lv.edgeSpecies, excessTurn: m.mesh.lv.excess, primes: m.mesh.lv.primes, gaps: m.mesh.lv.gaps, register: HALT.regs[Math.min(m.mesh.l, 3)] },
        klein: { p: m.klein.p, exact: m.klein.exact, turn: m.klein.pass.turn, sign: m.klein.pass.sign, amp: m.klein.pass.amp, rotorOk: m.klein.pass.rotorOk, register: m.klein.reg.register, mu: m.klein.reg.mu },
        density: { psi: PSIS[d.psi], eta: QUARTERS[d.e], exact: d.exact, P: d.led.P, S: d.led.S, diag: d.led.diag, off: d.led.off, closed: d.led.closed, floor: d.led.floor, sum: d.led.sum },
        metric: { nu: m.metric.layer.nu, rate: m.metric.layer.X, R: m.metric.layer.Y, sum: m.metric.layer.sum, rOver: m.metric.layer.rOver, v: m.metric.v, a: m.metric.lift.a, rLift: m.metric.lift.rOver, escape: m.metric.lift.escape, low: m.metric.ledger.low, up: m.metric.ledger.up, dS: m.metric.ledger.dS, issued: m.metric.ledger.issued, covered: m.metric.ledger.covered },
        station: { index: m.station.k + 1, key: m.station.row.key, anchors: m.station.row.anchors, inv: m.station.row.inv() },
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    /** The mathematics of the page, without touching it. */
    levels: () => plain(LEVEL.map(({ verts, ...rest }) => ({ ...rest, vertexList: verts }))),
    cells: (l = 3) => plain(LEVELS[clamp(l, 0, 4)].map((c) => ({ v: c.v, addr: c.addr, gram: cellGram(c.v) }))),
    halt: () => plain(HALT),
    beats: () => plain(BEATS),
    jordanWigner: () => plain(JW),
    swap: () => plain(SWAP),
    flips: () => plain(FLIPS),
    iso: () => plain(ISO),
    ledgers: () => plain(LEDGERS.map((row) => row.map(({ rho, ...rest }) => rest))),
    rho: (k = 0, e = 2) => plain(rhoAt(DENS[clamp(k, 0, 2)], QUARTERS[clamp(e, 0, 4)])),
    walsh: () => plain({ H8, ...WALSH }),
    clockM: () => plain(CLOCK),
    cayley: () => plain(CAYLEY),
    lift: (nu = 2, v = 2) => plain(liftOf(CAYLEY[clamp(nu, 0, 4)], VOUCHERS[clamp(v, 0, 4)])),
    voucher: (psi = 0, e = 4, v = 2) => plain(voucherOf(LEDGERS[clamp(psi, 0, 2)][clamp(e, 0, 4)].S, VOUCHERS[clamp(v, 0, 4)])),
    names: () => plain({ names: NAMES.map(({ key, factor }) => ({ key, factor })), common: COMMON }),
    stations: () => STATIONS.map((r) => ({ key: r.key, inv: r.inv(), anchors: r.anchors.slice() })),
    presets: plain(PRESETS),
    setPreset: (id) => cards.pick(id),
    setLens: (v) => setLens(v),
    setLayer: (k, on) => {
      if (!!state.layers[k] !== !!on) toggleLayer(k);
    },
    setCut: (on) => {
      if (state.cut !== !!on) toggleCut();
    },
    /** Viewport coordinates of the amber handle at the rail value v, for drag targets. */
    dragTarget: (v) => viewport(handleWorld(v))
  });
  window.__OCTARCON_64__ = PROBE;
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
