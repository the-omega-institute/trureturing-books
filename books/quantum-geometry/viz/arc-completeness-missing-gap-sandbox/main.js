/* OMEGA//ARC-GAP · 信息不可生成之墙、素旋子完备生成与四类缺弧拓扑缺口 · walls of non-generability, prime-rotor
   completeness and missing-arc topological gaps (Chapter 30, §30.6)
   World (kit.solid): z up. Five pictures:
     gram     the elliptope of the 3 × 3 correlation matrices with off-diagonal (a, b, c) = (⟨1, 2⟩, ⟨2, 3⟩, ⟨3, 1⟩),
              cut open at a = 1/√2: the violet pillow, its cut face (legal ledgers, faint cyan) and the magenta rest of
              the square (rejected ledgers); the probe (1/√2, 1/2, s/√2) walks from the cyan orthogonal triad (s = 1,
              detGram3 = 1/4) to the magenta pseudo-ledger (s = −1, detGram3 = −3/4); beside it the CHSH column (cyan up
              to 2√2, the magenta PR box at 4) and a 4 × 4 Lawvere table with its flipped diagonal and the ink ε_self rings;
     fill     the glass unit sphere with the ink p = 2 frame, the violet nodes w·e₁ of the p = 5 words of length ≤ L,
              the cyan shortest word to the node nearest the target T = (3, 4, 12)/13 along the turning arcs of its
              letters, the magenta blind cap round T and the ink p = 13 step that reaches T at once;
     cage     the same sphere round a lit octahedron, the points reached by the p = 2 words of length ≤ L,
              the magenta cap for that layer, and a depth gauge with the violet count column;
     collapse (a) the sphere shaded by |x| with the cyan great circle x = 0 that traps the co-axial words, or (b) the
              spindle ℬ_Ω(ν) held open by the cyan arc γ and its magenta conjugate partner γ*;
     bridge   a hexagonal umbrella over the hub H: its heights are the potential rebuilt along the ring from v₁; the
              bridge arc v₃ → v₄ carries λ·d₀f, the seam at v₁ shows the loop sum, unlocked nodes turn magenta.
   Fractions are pairs of big integers [p, q] with q > 0. Between stations, the bridge labels use exact fractions
   of the binary64 rail input to round their values or show strict endpoint bounds. Other continuous readouts use
   floating-point approximations. Colours are read from the CSS tokens at every frame, so a change of
   theme repaints at once; amber stays with the HTML handle and the active controls, red stays in the OPEN boxes.
   Probe and controls: window.ARC_GAP_DEBUG. */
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
  /** v turned about the unit axis n by the angle t (right-handed). */
  const rot = (v, n, t) => {
    const c = cs(t),
      s = sn(t),
      d = dot(n, v),
      x = cross(n, v);
    return [v[0] * c + x[0] * s + n[0] * d * (1 - c), v[1] * c + x[1] * s + n[1] * d * (1 - c), v[2] * c + x[2] * s + n[2] * d * (1 - c)];
  };
  const lerp3 = (p, q, t) => p.map((x, i) => lerp(x, q[i], t));
  const C0 = [0, 0, 0],
    UP = [0, 0, 1];
  /** A unit horizontal vector at azimuth a. */
  const az = (a) => [cs(a), sn(a), 0];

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
    HALF = frac(1n, 2n),
    QUARTER = frac(1n, 4n);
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
  const bstr = (x) => String(x).replace('-', '−');
  const fstr = ([p, q]) => bstr(p) + (q === 1n ? '' : '/' + q);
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
  /** An angle in degrees after ≈ (angles of rational cosines are irrational). */
  const degText = (rad, d = 2) => `≈ ${fix(rad / DEG, d)}°`;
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
  const qnonzero = (a) => a.some((x) => x !== 0n);
  const triad = (a, b, c) => qmul(qmul(a, qconj(b)), c);
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(TWO, barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  /** RayEquiv of OmegaTernionHeap: both nonzero and k·a = l·b for some nonzero integers k, l (a ∥ b over ℤ). */
  const rayEquiv = (a, b) => qnonzero(a) && qnonzero(b) && range(4).every((i) => range(4).every((j) => a[i] * b[j] === a[j] * b[i]));
  const Q_ONE = qv(1, 0, 0, 0),
    P_HALF = qv(1, 1, 0, 0),
    Q_HALF = qv(1, 0, 1, 0),
    Q_ZERO_S = qv(0, 1, 1, 0);
  const bgcd = (a, b) => {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b) [a, b] = [b, a % b];
    return a;
  };
  /** A projective quaternion as a key: divided by the gcd of its coordinates, first nonzero coordinate positive. */
  const projKey = (q) => {
    const g = q.reduce((s, x) => bgcd(s, x), 0n) || 1n;
    let r = q.map((x) => x / g);
    const i = r.findIndex((x) => x !== 0n);
    if (i >= 0 && r[i] < 0n) r = r.map((x) => -x);
    return r.join(',');
  };

  /* ---------- rational points of S²: numerators over one positive denominator ---------- */
  const ptReduce = (num, den) => {
    const g = num.reduce((s, x) => bgcd(s, x), den);
    return { num: num.map((x) => x / g), den: den / g };
  };
  const ptKey = (p) => p.num.join(',') + '/' + p.den;
  const ptF = (p) => p.num.map((x) => Number(x) / Number(p.den));
  const ptStr = (p) => `(${p.num.map(bstr).join(', ')})` + (p.den === 1n ? '' : '/' + p.den);
  /** The turn of a rational point p of S² by the integer quaternion q: q p q̄ / ‖q‖². */
  const turnQ = (q, p) => ptReduce(qmul(qmul(q, [0n, ...p.num]), qconj(q)).slice(1), p.den * qn2(q));
  const E1 = { num: [1n, 0n, 0n], den: 1n },
    E3 = { num: [0n, 0n, 1n], den: 1n },
    G236 = { num: [2n, 3n, 6n], den: 7n },
    TARGET = { num: [3n, 4n, 12n], den: 13n };
  const TF = ptF(TARGET);
  /** The cosine of the angle from a rational point to the target, as a fraction. */
  const cosT = (p) => frac(p.num.reduce((s, x, i) => s + x * TARGET.num[i], 0n), p.den * TARGET.den);
  const angleOf = (c) => Math.acos(clamp(fval(c), -1, 1));

  /* ---------- the rotor sets: p = 5 (LPS) and p = 2 (quarter turns), and their words ---------- */
  const GEN5 = [qv(1, 2, 0, 0), qv(1, -2, 0, 0), qv(1, 0, 2, 0), qv(1, 0, -2, 0), qv(1, 0, 0, 2), qv(1, 0, 0, -2)];
  const GEN2 = [qv(1, 1, 0, 0), qv(1, -1, 0, 0), qv(1, 0, 1, 0), qv(1, 0, -1, 0), qv(1, 0, 0, 1), qv(1, 0, 0, -1)];
  const LETTER = ['x+', 'x−', 'y+', 'y−', 'z+', 'z−'];
  const INV6 = [1, 0, 3, 2, 5, 4];
  /** The axis and angle of the turn of an integer quaternion (w, v): axis v/‖v‖, angle 2·atan2(‖v‖, w). */
  const axisAngle = (q) => {
    const v = q.slice(1).map(Number),
      l = norm(v);
    return { axis: l ? scale(v, 1 / l) : [0, 0, 1], angle: 2 * Math.atan2(l, Number(q[0])) };
  };
  const AXES5 = GEN5.map(axisAngle),
    AXES2 = GEN2.map(axisAngle);
  /** Breadth-first growth of the reduced words in the letters gens up to length maxL, one letter prepended per layer,
      and the nodes w·seed they reach: each new node remembers its parent node and the letter that turned it there. */
  function grow(gens, axes, seed, maxL) {
    const id = qv(1, 0, 0, 0),
      rots = new Map([[projKey(id), { word: [], q: id }]]),
      first = { pt: seed, f: ptF(seed), word: [], depth: 0, parent: ptF(seed), g: -1 },
      nodes = new Map([[ptKey(seed), first]]),
      layers = [[first]],
      rotCount = [1],
      nodeCount = [1];
    let frontier = [{ word: [], q: id, pt: seed }];
    for (let d = 1; d <= maxL; d++) {
      const next = [],
        layer = [];
      for (const it of frontier)
        for (let g = 0; g < gens.length; g++) {
          if (it.word.length && INV6[it.word[0]] === g) continue;
          const q = qmul(gens[g], it.q),
            k = projKey(q);
          if (rots.has(k)) continue;
          const word = [g, ...it.word],
            pt = turnQ(gens[g], it.pt);
          rots.set(k, { word, q });
          next.push({ word, q, pt });
          const pk = ptKey(pt);
          if (!nodes.has(pk)) {
            const n = { pt, f: ptF(pt), word, depth: d, parent: ptF(it.pt), g };
            nodes.set(pk, n);
            layer.push(n);
          }
        }
      frontier = next;
      layers.push(layer);
      rotCount.push(rots.size);
      nodeCount.push(nodes.size);
    }
    const all = [...nodes.values()],
      best = range(maxL + 1).map((d) => {
        let b = null;
        for (const n of all)
          if (n.depth <= d) {
            const c = cosT(n.pt);
            if (!b || cmp(c, b.cos) > 0) b = { node: n, cos: c };
          }
        return { ...b, gap: angleOf(b.cos) };
      });
    return { gens, axes, seed, layers, rotCount, nodeCount, best, rots, nodes: all, maxL };
  }
  /** The points of the turning arcs of a word, applied from its right end to the seed. */
  function wordPath(axes, word, seedF, steps = 18) {
    let p = seedF;
    const out = [p];
    for (let i = word.length - 1; i >= 0; i--) {
      const { axis, angle } = axes[word[i]];
      for (let j = 1; j <= steps; j++) out.push(rot(p, axis, (angle * j) / steps));
      p = rot(p, axis, angle);
    }
    return out;
  }
  const wordText = (word) => (word.length ? word.map((g) => LETTER[g]).join(' ') : '1');
  const FILL = grow(GEN5, AXES5, E1, 3);
  const CAGE = { e1: grow(GEN2, AXES2, E1, 5), g236: grow(GEN2, AXES2, G236, 5) };
  const RING = grow(GEN5.slice(0, 2), AXES5, E3, 4);
  /** (3·5^L − 1)/2: the reduced words of length ≤ L in three free letters and their inverses. */
  const freeCount = (n) => (3n * 5n ** BigInt(n) - 1n) / 2n;
  /** The p = 13 rotor that reaches the target from e₁ in one letter. */
  const Q13 = qv(2, 2, -1, 2),
    AX13 = axisAngle(Q13),
    P13 = turnQ(Q13, E1);

  /* ---------- card 1: the Gram pillow, the CHSH bound and the diagonal ---------- */
  const A0 = 1 / Math.SQRT2;
  const S_ST = [ONE, HALF, ZERO, Qf(-1, 2), whole(-1)];
  const S_STF = S_ST.map(fval);
  /** The probe (1/√2, 1/2, s/√2): κ₁₂ = 1/2, κ₂₃ = 1/4, κ₃₁ = s²/2, B = abc = s/4. */
  const G1 = S_ST.map((s, k) => {
    const k12 = HALF,
      k23 = QUARTER,
      k31 = times(HALF, sq(s)),
      B = times(QUARTER, s),
      det = minus(plus(ONE, times(TWO, B)), plus(plus(k12, k23), k31)),
      closed = minus(plus(QUARTER, times(HALF, s)), times(HALF, sq(s))),
      /* LDLᵀ of [[1, a, c], [a, 1, b], [c, b, 1]]: d₁ = 1, d₂ = 1 − a², d₃ = 1 − c² − (b − ac)²/d₂ with ac = s/2 */
      d2 = minus(ONE, k12),
      d3 = minus(minus(ONE, k31), quo(sq(minus(HALF, times(HALF, s))), d2));
    return { k, s, k12, k23, k31, B, det, closedOk: equal(det, closed), pivots: [ONE, d2, d3], pivotOk: equal(d3, times(TWO, det)), legal: cmp(det, ZERO) >= 0, ledgerOk: equal(sq(B), times(times(k12, k23), k31)) };
  });
  const detF = (s) => 0.25 + s / 2 - (s * s) / 2;
  const S_WALL = (1 - Math.sqrt(3)) / 2;
  /** Two triads of integer quaternions on the probe path: (1, pHalf, qHalf) at s = 1 and (1, pHalf, (0, 1, 1, 0)) at s = 0. */
  const QTRIADS = [
    { s: ONE, c: Q_HALF, k: 0 },
    { s: ZERO, c: Q_ZERO_S, k: 2 }
  ].map((t) => {
    const gram = detGram3(Q_ONE, P_HALF, t.c),
      st = G1[t.k];
    return { ...t, gram, ok: equal(gram, st.det) && equal(kapQ(Q_ONE, P_HALF), st.k12) && equal(kapQ(P_HALF, t.c), st.k23) && equal(kapQ(t.c, Q_ONE), st.k31) && equal(barg(Q_ONE, P_HALF, t.c), st.B) };
  });
  const GRAM_ORTHO = QTRIADS[0].gram;
  /** ℚ(√2) as pairs [a, b] = a + b√2: bell = δ + δ = [0, 2]. */
  const QS2 = {
    mul: ([a, b], [c, d]) => [plus(times(a, c), times(TWO, times(b, d))), plus(times(a, d), times(b, c))]
  };
  const BELL = [ZERO, TWO],
    BELL_SQ = QS2.mul(BELL, BELL);
  const BELL_OK = equal(BELL_SQ[0], whole(8)) && isZero(BELL_SQ[1]);
  /** The largest A₀B₀ + A₀B₁ + A₁B₀ − A₁B₁ over the sixteen deterministic ±1 assignments. */
  const LHV_MAX = Math.max(...range(16).map((m) => {
    const [a0, a1, b0, b1] = [0, 1, 2, 3].map((i) => ((m >> i) & 1 ? 1 : -1));
    return a0 * b0 + a0 * b1 + a1 * b0 - a1 * b1;
  }));
  /** Z ⊗ Z + X ⊗ X splits into the blocks [[1, 1], [1, 1]] on |00⟩, |11⟩ and [[−1, 1], [1, −1]] on |01⟩, |10⟩:
      eigenvalues from trace and determinant; CHSH = √2(Z ⊗ Z + X ⊗ X). */
  const ZZXX = (() => {
    const blocks = [
        [1, 1, 1, 1],
        [-1, 1, 1, -1]
      ],
      eig = blocks.flatMap(([a, b, c, d]) => {
        const t = a + d,
          det = a * d - b * c,
          r = Math.sqrt(t * t - 4 * det);
        return [(t + r) / 2, (t - r) / 2];
      });
    return { eig: eig.sort((x, y) => y - x), top: Math.max(...eig) };
  })();
  /** The Lawvere table g(a, b) on A = {0, 1, 2, 3} with values in Bool, its flipped diagonal and the escape. */
  const TABLE = [
    [1, 0, 1, 1],
    [0, 0, 1, 0],
    [1, 1, 0, 1],
    [0, 1, 0, 0]
  ];
  const DIAG = TABLE.map((row, a) => 1 - row[a]);
  const ESCAPE = {
    row: DIAG,
    mismatches: TABLE.filter((row, a) => row[a] !== DIAG[a]).length,
    inRange: TABLE.some((row) => row.every((x, b) => x === DIAG[b]))
  };

  /* ---------- card 2: prime-rotor completeness, the Hecke traces, the unwinding gates ---------- */
  const TRACE = (() => {
    const N = [1n, -1n];
    for (let n = 2; n <= 6; n++) N.push(-6n * N[n - 1] - 25n * N[n - 2]);
    const rep = N.map((x, n) => frac(x, 5n ** BigInt(n)));
    /* independent: the even Chebyshev values at κ = 1/5, E₀ = 1, E₁ = 4κ − 1, E(n + 1) = (4κ − 2)E(n) − E(n − 1) */
    const k = Qf(1, 5),
      q = minus(times(whole(4), k), TWO),
      E = [ONE, minus(times(whole(4), k), ONE)];
    for (let n = 2; n <= 6; n++) E.push(minus(times(q, E[n - 1]), E[n - 2]));
    const th = Math.acos(1 / Math.sqrt(5)),
      dev = Math.max(...range(7).map((n) => abs(sn((2 * n + 1) * th) / sn(th) - fval(rep[n])))),
      table = ['−1/5', '−19/25', '139/125', '−359/625', '−1321/3125', '16901/15625'];
    return { rep, ok: range(7).every((n) => equal(rep[n], E[n])), tableOk: rep.slice(1).every((r, i) => fstr(r) === table[i]), dev };
  })();
  const MARGIN = minus(whole(20), sq(Qf(-2, 5)));
  const NORM5 = GEN5.filter((g) => qn2(g) === 5n && equal(frac(g[0] * g[0], qn2(g)), Qf(1, 5))).length;
  /** Every word of length 1…3 is unwound by exactly one of the six right gates conj(g): q·conj(g) ≡ 0 mod 5. */
  const UNWIND = (() => {
    let words = 0,
      one = 0;
    for (const { word, q } of FILL.rots.values()) {
      if (!word.length) continue;
      words++;
      const open = range(6).filter((h) => qmul(q, qconj(GEN5[h])).every((x) => x % 5n === 0n));
      if (open.length === 1 && open[0] === word[word.length - 1]) one++;
    }
    const psiXY = qmul(GEN5[0], GEN5[2]),
      psiYX = qmul(GEN5[2], GEN5[0]),
      gate = qconj(GEN5[2]),
      stepXY = qmul(psiXY, gate),
      stepYX = qmul(psiYX, gate);
    return {
      words,
      one,
      psiXY,
      psiYX,
      order: qn2(psiXY) === 25n && qn2(psiYX) === 25n && stepXY.every((x, i) => x === 5n * GEN5[0][i]) && !stepYX.every((x) => x % 5n === 0n)
    };
  })();
  /** The FRACTRAN program [1/5] from 5³: one letter unwound per step, then it halts and stays. */
  const FRACTRAN = (() => {
    const prog = [[1, 5]],
      step = (n) => {
        for (const [a, b] of prog) if (n % b === 0) return (n / b) * a;
        return null;
      },
      run = [125];
    for (let i = 0; i < 5; i++) {
      const m = step(run[run.length - 1]);
      run.push(m == null ? run[run.length - 1] : m);
    }
    return { run, halted: step(1) == null, stable: run.slice(3).every((x) => x === 1) };
  })();
  /** The prime ledger of a positive integer (trial division; the denominators here are small). */
  const ledger = (n) => {
    const out = {};
    let m = n;
    for (let p = 2n; p * p <= m; p++)
      while (m % p === 0n) {
        out[p] = (out[p] || 0) + 1;
        m /= p;
      }
    if (m > 1n) out[m] = (out[m] || 0) + 1;
    return out;
  };
  const LEDGER = (() => {
    const fives = FILL.nodes.filter((n) => Object.keys(ledger(n.pt.den)).every((p) => p === '5')).length,
      hits = FILL.nodes.filter((n) => ptKey(n.pt) === ptKey(TARGET)).length;
    return { fives, total: FILL.nodes.length, hits, target: ledger(TARGET.den), p13: ptKey(P13) === ptKey(TARGET) };
  })();
  /** The float path of a word ends on its exact node: the turning arcs are the rotations of the quaternions. */
  const PATH_DEV = Math.max(...FILL.nodes.map((n) => norm(sub(wordPath(AXES5, n.word, ptF(E1), 2).pop(), n.f))));

  /* ---------- card 3: the cage of the quarter turns ---------- */
  const CORE = [
    [2, 0, 0, 0],
    [1, 1, 1, 1],
    [1, -1, 1, 1],
    [1, 1, -1, 1],
    [1, 1, 1, -1],
    [1, -1, -1, 1],
    [1, -1, 1, -1],
    [1, 1, -1, -1],
    [1, -1, -1, -1],
    [0, 2, 0, 0],
    [0, 0, 2, 0],
    [0, 0, 0, 2]
  ].map((a) => qv(...a));
  const CAGE_INFO = (() => {
    const set = CAGE.e1.rots,
      keys = new Set(set.keys()),
      classes = { id: 0, vertex180: 0, quarter: 0, edge180: 0, third: 0 };
    for (const { q } of set.values()) {
      const n = qn2(q),
        w2 = frac(q[0] * q[0], n),
        support = q.slice(1).filter((x) => x !== 0n).length;
      if (equal(w2, ONE)) classes.id++;
      else if (isZero(w2)) classes[support === 1 ? 'vertex180' : 'edge180']++;
      else if (equal(w2, HALF)) classes.quarter++;
      else if (equal(w2, QUARTER)) classes.third++;
    }
    const coreKeys = CORE.map(projKey),
      coset = CORE.map((c) => projKey(qmul(GEN2[0], c))),
      union = new Set([...coreKeys, ...coset]);
    return {
      classes,
      coreUnit: CORE.filter((c) => qn2(c) === 4n).length,
      coreIn: coreKeys.filter((k) => keys.has(k)).length,
      cosetOk: union.size === 24 && [...union].every((k) => keys.has(k)),
      free: [0, 1, 2, 3, 4, 5].map((n) => freeCount(n))
    };
  })();

  /* ---------- card 4: co-axial words and the conjugate partner ---------- */
  const ALPHA = AXES5[0].angle;
  const RING_INFO = (() => {
    const pts = RING.nodes.map((n) => n.pt.num),
      qs = [...RING.rots.values()].map((r) => r.q);
    const det3 = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
    let triples = 0,
      flat = 0,
      quatFlat = 0;
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        for (let k = j + 1; k < pts.length; k++) {
          triples++;
          if (det3(pts[i], pts[j], pts[k]) === 0n) flat++;
          if (isZero(detGram3(qs[i], qs[j], qs[k]))) quatFlat++;
        }
    /* great-circle doubling on all ordered pairs of the p = 5 words of length ≤ 1 and on the co-axial words */
    const pairs = [...[...FILL.rots.values()].filter((r) => r.word.length <= 1).map((r) => r.q), ...qs];
    let doubling = 0,
      doublingOk = 0;
    for (const a of pairs)
      for (const b of pairs) {
        doubling++;
        if (isZero(detGram3(a, b, triad(b, a, b)))) doublingOk++;
      }
    const axisCross = cross(AXES5[0].axis, AXES5[1].axis),
      bound = frac(160n, 169n),
      under = RING.nodes.filter((n) => cmp(sq(cosT(n.pt)), bound) <= 0).length;
    return { triples, flat, quatFlat, doubling, doublingOk, axisCross: norm(axisCross), onCircle: RING.nodes.filter((n) => n.pt.num[0] === 0n).length, under, floor: Math.asin(3 / 13) };
  })();
  const NU_PQ = [
    [1, 1],
    [3, 4],
    [1, 2],
    [1, 3],
    [0, 1]
  ];
  const W_HALF = (Math.SQRT2 - 1) / 2,
    R_WAIST = 2 * W_HALF;
  const SPINDLE = NU_PQ.map(([p0, q0], k) => {
    const p = BigInt(p0),
      q = BigInt(q0),
      n = p * p + q * q,
      R = frac(2n * p * q, n),
      kappa = frac(q * q, n),
      spread = frac(p * p, n),
      Q = [n, q * q - p * p, 2n * p * q, 0n],
      gram = detGram3(Q_ONE, P_HALF, Q);
    return { k, p, q, nu: frac(p, q), R, V: powQ(R, 3), kappa, spread, gram, ok: equal(gram, times(kappa, spread)) && equal(gram, quo(sq(R), whole(4))) };
  });
  const NUF = SPINDLE.map((s) => fval(s.nu));
  const RF = (nu) => (2 * nu) / (1 + nu * nu);
  function spindleAt(t) {
    const k = Math.floor(t),
      st = Number.isInteger(t) ? SPINDLE[k] : null;
    // Interpolate from the right station to keep the opening positive up to the zero station.
    const nu = st ? NUF[k] : NUF[k + 1] + (NUF[k] - NUF[k + 1]) * (k + 1 - t);
    const R = RF(nu);
    return { st, nu, R, V: R ** 3, gram: R ** 2 / 4, dphi: nu > 0 ? 2 * Math.atan(nu) : null };
  }

  /* ---------- card 5: the bridge arc, the loop sum and the downstream nodes ---------- */
  const F_RING = [1, 2, 2, -1, 0, 1];
  const BRIDGE = 2;
  const D_BRIDGE = F_RING[BRIDGE + 1] - F_RING[BRIDGE];
  const LAM = [ONE, Qf(3, 4), HALF, QUARTER, ZERO];
  const bridgeLocks = (intact) => F_RING.map((_, i) => intact || i <= BRIDGE);
  /* exact at the stations, on the full simplex of the hub 0 and the ring 1…6 (values scaled by 4, so integers) */
  const BR = LAM.map((lam, k) => {
    const l4 = Number(lam[0]) * (4 / Number(lam[1])),
      f = [0, ...F_RING].map((x) => 4 * x),
      V = 7,
      e = (x, y) => (x === BRIDGE + 1 && y === BRIDGE + 2 ? (l4 * D_BRIDGE) : x === BRIDGE + 2 && y === BRIDGE + 1 ? -(l4 * D_BRIDGE) : f[y] - f[x]),
      d1 = (h) => (x, y, z) => h(y, z) + h(x, y) - h(x, z),
      d2 = (F) => (x, y, z, w) => F(y, z, w) + F(x, y, w) - (F(x, z, w) + F(x, y, z)),
      F = d1(e),
      dF = d2(F),
      cone = (x, y) => F(0, x, y),
      dCone = d1(cone);
    let faces = 0,
      d2bad = 0,
      coneBad = 0;
    for (let x = 0; x < V; x++)
      for (let y = 0; y < V; y++)
        for (let z = 0; z < V; z++) {
          if (F(x, y, z) !== 0) faces++;
          if (dCone(x, y, z) !== F(x, y, z)) coneBad++;
          for (let w = 0; w < V; w++) if (dF(x, y, z, w) !== 0) d2bad++;
        }
    const loop = minus(sumQ(range(6).map((i) => (i === BRIDGE ? times(lam, whole(D_BRIDGE)) : whole(F_RING[(i + 1) % 6] - F_RING[i])))), ZERO),
      face = times(minus(lam, ONE), whole(D_BRIDGE)),
      shift = times(minus(lam, ONE), whole(D_BRIDGE));
    return { k, lam, loop, face, shift, locked: bridgeLocks(isZero(loop)).filter(Boolean).length, faces, d2bad, coneBad, triples: V ** 3, quads: V ** 4 };
  });
  /** The ring rotors: the six LPS letters in the order x+, y+, z+, x−, y−, z−; the bridge closes as [y, x, x] = ‖x‖² y. */
  const RING_ROTORS = [0, 2, 4, 1, 3, 5].map((i) => GEN5[i]);
  const ABSORB = range(6).map((i) => {
    const x = RING_ROTORS[i],
      y = RING_ROTORS[(i + 1) % 6],
      right = triad(y, x, x),
      left = triad(x, x, y);
    return rayEquiv(right, y) && rayEquiv(left, y) && right.every((c, j) => c === qn2(x) * y[j]) && left.every((c, j) => c === qn2(x) * y[j]);
  });

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['gram', 'fill', 'cage', 'collapse', 'bridge'];
  const RAILS = {
    gram: { max: 4, rate: 1 },
    fill: { max: 3, rate: 0.8 },
    cage: { max: 5, rate: 1.25 },
    collapse: { max: 4, rate: 1 },
    bridge: { max: 4, rate: 1 }
  };
  const STILL = { gram: 4, fill: 3, cage: 5, collapse: 4, bridge: 4 };
  const SEEDS = ['e1', 'g236'];
  const MODES = ['transverse', 'conjugate'];
  const FRESH = () => ({ at: { ...STILL }, seed: 'e1', mode: 'transverse' });
  const state = { scene: 'gram', ...FRESH(), lens: 0, cam: 'panorama', from: null, blend: 1 };
  const strictRail = (scene, mode) => scene === 'bridge' || (scene === 'collapse' && mode === 'conjugate');
  function split(t, max, tolerance = TINY) {
    const k = Math.min(Math.floor(t + tolerance), max);
    return { k, f: k >= max || t - k < tolerance ? 0 : t - k };
  }
  const lerpAt = (arr, { k, f }) => lerp(arr[k], arr[Math.min(k + 1, arr.length - 1)], f);
  function bridgeDefectLabel(p, q, loop) {
    // Keep the sign-only readout when the geometry's binary64 loop is subnormal.
    if (loop < 2 ** -1022) return '&gt; 0';
    if (100n * p >= q) return `≈ ${decimals([p, q], 3).text}`;

    // Use the float to locate the decade, then normalize the exact fraction.
    let exponent = Number(loop.toExponential().split('e')[1]),
      scaled = p * 10n ** BigInt(-exponent);
    if (scaled < q) {
      exponent--;
      scaled *= 10n;
    } else if (scaled >= 10n * q) {
      exponent++;
      scaled /= 10n;
    }
    let { text } = decimals([scaled, q], 1);
    if (text === '10.0') {
      text = '1.0';
      exponent++;
    }
    if (exponent < -6) return `≈ ${text}e${exponent}`;
    return `≈ 0.${'0'.repeat(-exponent - 1)}${text.replace('.', '')}`;
  }

  const bridgeRailBits = new DataView(new ArrayBuffer(8));
  let lastBridgeT, lastBridgeLabels;
  function bridgeLabels(t, st, loop) {
    if (t === lastBridgeT) return lastBridgeLabels;
    if (st) {
      lastBridgeLabels = { lambdaLabel: `= ${fstr(st.lam)}`, defectLabel: `= ${fstr(st.loop)}` };
    } else {
      // p/q is exactly t/4. Subnormals have the smallest normal exponent and no implicit bit.
      bridgeRailBits.setFloat64(0, t);
      const bits = bridgeRailBits.getBigUint64(0),
        exponent = Number(bits >> 52n),
        implicitBit = 1n << 52n,
        p = (bits & (implicitBit - 1n)) + (exponent ? implicitBit : 0n),
        q = 4n << BigInt(1023 + 52 - (exponent || 1)),
        lambdaDecimal = decimals([q - p, q], 4).text;
      // Only the endpoints attain 0 or 1.
      let lambdaLabel = `≈ ${lambdaDecimal}`;
      if (lambdaDecimal === '1.0000') lambdaLabel = '&lt; 1';
      else if (lambdaDecimal === '0.0000') lambdaLabel = '&gt; 0';
      lastBridgeLabels = { lambdaLabel, defectLabel: bridgeDefectLabel(BigInt(-D_BRIDGE) * p, q, loop) };
    }
    lastBridgeT = t;
    return lastBridgeLabels;
  }

  function bridgeAt(t) {
    const k = Math.floor(t),
      f = t - k,
      st = f === 0 ? BR[k] : null,
      intact = t === 0,
      max = RAILS.bridge.max,
      lam = (max - t) / max;
    // The unchanged edges telescope. The weakened edge shifts the downstream nodes,
    // the return and the face curl by the same amount. Multiply by 3/4 in one operation.
    const loop = t * (-D_BRIDGE / max),
      g = F_RING.map((h, i) => i <= BRIDGE ? h : h + loop),
      back = g[0] + loop,
      locked = bridgeLocks(intact);
    return { v: t, k, f, st, intact, lam, g, back, loop, face: loop, locked, ...bridgeLabels(t, st, loop) };
  }
  /** Everything the page shows of a state. */
  function compute(s) {
    const g = split(s.at.gram, RAILS.gram.max),
      f = split(s.at.fill, RAILS.fill.max),
      c = split(s.at.cage, RAILS.cage.max),
      o = split(s.at.collapse, RAILS.collapse.max, s.mode === 'conjugate' ? 0 : TINY);
    const sF = lerpAt(S_STF, g),
      det = detF(sF),
      cage = CAGE[s.seed];
    return {
      gram: { v: s.at.gram, ...g, st: g.f ? null : G1[g.k], s: sF, c: sF * A0, det, B: sF / 4, k31: (sF * sF) / 2, legal: det >= -TINY },
      fill: { v: s.at.fill, ...f, st: f.f ? null : f.k, best: FILL.best[f.k], rots: FILL.rotCount[f.k], nodes: FILL.nodeCount[f.k], next: f.f ? FILL.layers[f.k + 1].length : 0 },
      cage: { v: s.at.cage, ...c, st: c.f ? null : c.k, seed: s.seed, set: cage, best: cage.best[c.k], rots: cage.rotCount[c.k], nodes: cage.nodeCount[c.k], next: c.f ? cage.layers[c.k + 1].length : 0 },
      collapse: {
        v: s.at.collapse,
        ...o,
        st: o.f ? null : o.k,
        mode: s.mode,
        ring: { best: RING.best[o.k], nodes: RING.nodeCount[o.k], next: o.f ? RING.layers[o.k + 1].length : 0, turn: s.at.collapse * ALPHA },
        spin: spindleAt(s.at.collapse)
      },
      bridge: bridgeAt(s.at.bridge)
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
    'non-generable-gram-and-blindspot-walls': { scene: 'gram', cam: 'panorama', play: true, still: STILL.gram },
    'complete-prime-rotor-spherical-filling': { scene: 'fill', cam: 'panorama', play: true, still: STILL.fill },
    'missing-odd-prime-clifford-24-cage': { scene: 'cage', cam: 'panorama', play: true, still: STILL.cage, seed: 'e1' },
    'missing-transverse-and-conjugate-collapse': { scene: 'collapse', cam: 'panorama', play: true, still: STILL.collapse, mode: 'transverse' },
    'missing-bridge-arc-holonomy-and-dag-gap': { scene: 'bridge', cam: 'panorama', play: true, still: STILL.bridge }
  };
  const DEFAULT = 'non-generable-gram-and-blindspot-walls';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer of each scene (the collapse card turns with its mode), and the pitch of its three views. */
  const AZ_BASE = { gram: -64 * DEG, fill: 24 * DEG, cage: 30 * DEG, transverse: 62 * DEG, conjugate: -66 * DEG, bridge: -95 * DEG };
  const azOf = (scene) => (scene === 'collapse' ? AZ_BASE[state.mode] : AZ_BASE[scene]);
  const PITCH = { gram: [0.3, 0.05, 1.05], fill: [0.42, 0.08, 1.2], cage: [0.4, 0.08, 1.2], collapse: [0.3, 0.05, 1.1], bridge: [0.55, 0.12, 1.25] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ: R then points to θ + 90°. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(azOf(scene)) + [0, 0.5, 0][i], PITCH[scene][i], 1];
  }
  const START = camFor('gram', 'panorama');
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
  /* the weights of the two readings in the two lenses: the exact objects cyan, the gaps magenta */
  const weight = () => (state.lens ? { exact: 0.62, flat: 1 } : { exact: 1, flat: 0.78 });
  /** A small circle as a polyline: centre c, unit normal n, radius r. */
  const loopPts = (c, n, r, k = 40) => {
    const e1 = unit(abs(n[2]) < 0.9 ? cross(n, UP) : cross(n, [1, 0, 0])),
      e2 = cross(n, e1);
    return sample(k, (t) => add(c, add(scale(e1, r * cs(TAU * t)), scale(e2, r * sn(TAU * t)))));
  };
  /** The spherical cap of angular radius ρ round the unit vector T on the sphere of radius r about c. */
  function capAt(T, rho, r, c = C0) {
    const e1 = unit(abs(T[2]) < 0.9 ? cross(T, UP) : cross(T, [1, 0, 0])),
      e2 = cross(T, e1);
    return (u, v) => add(c, scale(add(scale(T, cs(u * rho)), add(scale(e1, sn(u * rho) * cs(v)), scale(e2, sn(u * rho) * sn(v)))), r));
  }

  /* ---------- card 1: the Gram pillow cut open, the CHSH column and the Lawvere table ---------- */
  const CG = [0, 0, 0.02],
    KG = 0.76,
    AH = az(AZ_BASE.gram - 38 * DEG),
    BH = az(AZ_BASE.gram + 52 * DEG),
    RG = az(AZ_BASE.gram + 90 * DEG),
    FG = az(AZ_BASE.gram);
  /** Correlation coordinates (a, b, c) to the world. */
  const gw = (a, b, c) => add(CG, scale(add(add(scale(AH, a), scale(BH, b)), scale(UP, c)), KG));
  const LIFT = 0.012;
  const probeAt = (s) => gw(A0 + LIFT, 0.5, s * A0);
  /* the CHSH column: value × 0.28 above its base */
  const HB = 0.28,
    BB = add(add(CG, scale(RG, 1.6)), [0, 0, -0.62]),
    bellPt = (v) => add(BB, [0, 0, v * HB]);
  /* the Lawvere table: cells of 0.15 in the plane of RG and UP facing the viewer, the escape row below */
  const CELL = 0.15,
    TB = add(add(CG, scale(RG, -1.7)), [0, 0, 0.42]);
  const cellPt = (row, col, du = 0, dv = 0, lift = 0) => add(add(add(TB, scale(RG, (col - 1.5 + du) * CELL)), [0, 0, -(row + dv) * CELL - (row >= 4 ? 0.14 : 0)]), scale(FG, lift));
  const cellQuad = (row, col, inset = 0.08, lift = 0.006) => [
    cellPt(row, col, -0.5 + inset, -0.5 + inset, lift),
    cellPt(row, col, 0.5 - inset, -0.5 + inset, lift),
    cellPt(row, col, 0.5 - inset, 0.5 - inset, lift),
    cellPt(row, col, -0.5 + inset, 0.5 - inset, lift)
  ];
  function drawGram(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.gram;
    // the pillow: opaque for a ≤ 1/√2, a glass cap beyond the cut
    surf('g-pillow', (u, v) => gw(cs(u), cs(v), cs(u + v)), { u: [PI / 4, PI], v: [-PI, PI], nu: 40, nv: 96, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.8, grid: { every: [8, 12], alpha: 0.14 } }, a);
    surf('g-cap', (u, v) => gw(cs(u), cs(v), cs(u + v)), { u: [0, PI / 4], v: [-PI, PI], nu: 10, nv: 72, color: P.violet, alpha: 0.12, occlude: false }, a);
    // the cut face: the legal ledgers at a = 1/√2 (faint cyan), and the rejected rest of the square (magenta)
    const ell = (v) => [cs(v), cs(PI / 4 + v)];
    surf('g-face', (s, v) => gw(A0 + 0.002, s * ell(v)[0], s * ell(v)[1]), { u: [0, 1], v: [-PI, PI], nu: 8, nv: 72, colors: [P.stage, P.cyan], range: [0, 1], value: (s) => 0.16 + 0.06 * (1 - s), grid: { every: [2, 12], alpha: 0.1, color: P.cyan } }, a);
    surf(
      'g-out',
      (t, v) => {
        const [b, c] = ell(v),
          k = 1 / Math.max(abs(b), abs(c));
        return gw(A0 + 0.004, b * lerp(1, k, t), c * lerp(1, k, t));
      },
      { u: [0, 1], v: [-PI, PI], nu: 4, nv: 96, color: P.magenta, alpha: 0.2 * flat, occlude: false },
      a
    );
    sc.line(sample(96, (t) => gw(A0 + 0.006, ...ell(-PI + TAU * t))), { color: P.ink, width: 2, alpha: 0.95 * a });
    const sqr = [[1, 1], [-1, 1], [-1, -1], [1, -1], [1, 1]].map(([b, c]) => gw(A0 + 0.004, b, c));
    sc.line(sqr, { color: P.ink, width: 1.1, dash: [5, 4], alpha: 0.6 * a });
    // the cube [−1, 1]³ and the four rank-one vertices of the pillow
    const C = (i) => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1];
    for (let i = 0; i < 8; i++)
      for (const bit of [1, 2, 4])
        if (!(i & bit)) sc.line([gw(...C(i)), gw(...C(i | bit))], { color: P.ink, width: 1, alpha: 0.32 * a });
    for (const v of [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]) sc.bead(gw(...v), { color: P.ink, r: 3, alpha: 0.85 * a });
    // the probe path b = 1/2 on the face, the cyan legal triad, the magenta pseudo-ledger, the ink ring on the wall
    sc.line([probeAt(1), probeAt(-1)], { color: P.ink, width: 1.3, dash: [5, 4], alpha: 0.85 * a });
    sc.bead(probeAt(1), { color: P.cyan, r: 6, alpha: a * exact, key: 'g-legal' });
    sc.bead(probeAt(-1), { color: P.magenta, r: 6, alpha: a * flat, key: 'g-rejected' });
    sc.ring(probeAt(S_WALL), { color: P.ink, r: 7, normal: AH, alpha: a, key: 'g-wall' });
    sc.bead(probeAt(g.s), { color: g.legal ? P.cyan : P.magenta, r: 3.6, alpha: a, key: 'g-probe' });
    // the CHSH column: cyan up to 2√2, the magenta wall above it and the PR box at 4, ink ticks at 0, 2, 2√2 and 4
    const ts = 2 * Math.SQRT2;
    tube('g-bell', [bellPt(0), bellPt(ts)], P.cyan, 0.03, a * exact, 0.45);
    sc.line([bellPt(ts), bellPt(4)], { color: P.magenta, width: 2, dash: [5, 4], alpha: 0.9 * a * flat });
    sc.fan([bellPt(ts), ...sample(40, (t) => add(bellPt(ts), [0.16 * cs(TAU * t), 0.16 * sn(TAU * t), 0]))], { fill: P.magenta, alpha: 0.28 * a, color: P.ink, strokeAlpha: 0.9 * a });
    for (const v of [0, 2, 4]) sc.line([add(bellPt(v), scale(RG, -0.09)), add(bellPt(v), scale(RG, 0.09))], { color: P.ink, width: 1.4, alpha: 0.85 * a });
    sc.bead(bellPt(ts), { color: P.cyan, r: 5.4, alpha: a * exact, key: 'g-tsirelson' });
    sc.bead(bellPt(4), { color: P.magenta, r: 5.4, alpha: a * flat, key: 'g-pr' });
    // the Lawvere table: a lit plate, the violet entries 1, the ink rings on the diagonal and the magenta flipped row
    surf('g-plate', (s, t) => add(add(add(TB, scale(RG, (s - 0.5) * 4.6 * CELL)), [0, 0, -(t * 6.2 - 0.62) * CELL]), scale(FG, -0.004)), { u: [0, 1], v: [0, 1], nu: 4, nv: 6, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.14, grid: { every: [1, 1], alpha: 0.12 } }, a);
    TABLE.forEach((row, r) =>
      row.forEach((x, col) => {
        if (x) sc.fan(cellQuad(r, col), { fill: P.violet, alpha: 0.85 * a });
        else sc.fan(cellQuad(r, col), { color: P.ink, width: 1, strokeAlpha: 0.35 * a });
      })
    );
    DIAG.forEach((x, col) => {
      if (x) sc.fan(cellQuad(4, col), { fill: P.magenta, alpha: 0.85 * a * flat });
      else sc.fan(cellQuad(4, col), { color: P.magenta, width: 1.4, strokeAlpha: 0.9 * a * flat });
      sc.line(loopPts(cellPt(col, col, 0, 0, 0.01), FG, CELL * 0.47, 32), { color: P.ink, width: 1.8, alpha: 0.95 * a });
      sc.line([cellPt(col, col, 0, 0.5, 0.01), cellPt(4, col, 0, -0.5, 0.01)], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.55 * a });
    });
  }

  /* ---------- cards 2 and 3: the sphere, the nodes and the blind cap ---------- */
  const RS = 1;
  const nodeR = (d) => (d <= 1 ? 4.6 : d === 2 ? 3.6 : 2.8);
  const OCT_FACES = [[0, 2, 4], [2, 1, 4], [1, 3, 4], [3, 0, 4], [2, 0, 5], [1, 2, 5], [3, 1, 5], [0, 3, 5]];
  /** Small lit octahedra at the points [{ p, r }] (r in pixels), all in one polyhedron: one mesh, not a bead each. */
  function nodePoly(key, pts, color, alpha) {
    if (!pts.length || alpha < 0.01) return;
    const vertices = [],
      faces = [];
    for (const { p, r } of pts) {
      const h = (1.2 * r * sc.lw) / sc.unit,
        b = vertices.length;
      vertices.push(add(p, [h, 0, 0]), add(p, [-h, 0, 0]), add(p, [0, h, 0]), add(p, [0, -h, 0]), add(p, [0, 0, h]), add(p, [0, 0, -h]));
      for (const f of OCT_FACES) faces.push(f.map((i) => b + i));
    }
    sc.poly(alpha < 0.99 ? key + '~' : key, { vertices, faces }, { color, alpha: alpha < 0.99 ? alpha : 1, edges: false, pick: false, occlude: false });
  }
  /** The nodes of a grown set up to depth k, and the next layer turning out along its arcs by the fraction f. */
  function drawNodes(key, set, k, f, color, a) {
    nodePoly(key, set.nodes.filter((n) => n.depth <= k).map((n) => ({ p: scale(n.f, RS * 1.006), r: nodeR(n.depth) })), color, a);
    if (f > 0 && set.layers[k + 1])
      nodePoly(
        key + '-next',
        set.layers[k + 1].map((n) => ({ p: scale(rot(n.parent, set.axes[n.g].axis, f * set.axes[n.g].angle), RS * 1.006), r: nodeR(n.depth) })),
        color,
        a * (0.35 + 0.65 * f)
      );
  }
  /** A great circle of normal n as a few polylines: the half facing the viewer full, the far half faint. */
  function frameCircle(n, r, color, alpha) {
    const D = sc.facing(),
      pts = loopPts(C0, n, r, 96),
      runs = [];
    for (const p of pts) {
      const front = dot(p, D) >= 0,
        last = runs[runs.length - 1];
      if (last && last.front === front) last.pts.push(p);
      else runs.push({ front, pts: last ? [last.pts[last.pts.length - 1], p] : [p] });
    }
    for (const run of runs) if (run.pts.length > 1) sc.line(run.pts, { color, width: 1.1, alpha: alpha * (run.front ? 1 : 0.22) });
  }
  /** The target: an ink ring and bead, and the magenta blind cap of angular radius gap round it. */
  function drawTarget(prefix, gap, a, flat) {
    const T = TF;
    if (gap > 0.004) {
      surf(prefix + '-cap', capAt(T, gap, RS * 1.004), { u: [0, 1], v: [0, TAU], nu: 10, nv: 64, color: P.magenta, alpha: 0.3 * flat, occlude: false }, a);
      sc.line(sample(72, (t) => capAt(T, gap, RS * 1.008)(1, TAU * t)), { color: P.magenta, width: 1.8, alpha: 0.95 * a * flat });
    }
    sc.ring(scale(T, RS * 1.01), { color: P.ink, r: 9, normal: T, alpha: a, key: prefix + '-target' });
    sc.bead(scale(T, RS * 1.01), { color: P.ink, r: 2.6, alpha: a });
  }
  function drawSphere(prefix, a) {
    farBowl(prefix + '-bowl', C0, RS, a, 0.12);
    glass(prefix + '-glass', C0, RS, a);
    for (const n of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) frameCircle(n, RS * 1.002, P.ink, 0.5 * a);
  }
  function drawFill(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.fill,
      b = g.best;
    drawSphere('f', a);
    drawNodes('f-nodes', FILL, g.k, g.f, P.violet, a);
    // the shortest word to the nearest node, along the turning arcs of its letters, and the node itself
    if (b.node.word.length) tube('f-word', wordPath(AXES5, b.node.word, ptF(E1)).map((p) => scale(p, RS * 1.012)), P.cyan, 0.011, a * exact, 0.45);
    sc.bead(scale(b.node.f, RS * 1.012), { color: P.cyan, r: 6, alpha: a * exact, key: 'f-best' });
    sc.bead(scale(ptF(E1), RS * 1.012), { color: P.violet, r: 6.4, alpha: a, key: 'f-seed' });
    drawTarget('f', b.gap, a, flat);
    // the p = 13 rotor (2, 2, −1, 2): one turn from e₁ onto the target
    sc.line(sample(40, (t) => scale(rot(ptF(E1), AX13.axis, t * AX13.angle), RS * 1.014)), { color: P.ink, width: 1.4, dash: [5, 4], alpha: 0.7 * a });
  }
  /* the depth gauge of the cage: a post with the ticks L = 0…5 and the violet column of the rotation count */
  const RC = az(AZ_BASE.cage + 90 * DEG),
    GB = add(scale(RC, 1.55), [0, 0, -0.85]),
    GSTEP = 0.32,
    HG = 1.6,
    GCOL = add(GB, scale(RC, 0.2));
  const gaugePt = (v) => add(GB, [0, 0, v * GSTEP]);
  function drawCage(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.cage,
      set = g.set;
    drawSphere('c', a);
    // the lit octahedron of the poles ±e₁, ±e₂, ±e₃: the 24 turns of the cage are its rotations
    const O = 0.985,
      V6 = [[O, 0, 0], [-O, 0, 0], [0, O, 0], [0, -O, 0], [0, 0, O], [0, 0, -O]];
    sc.poly('c-oct', { vertices: V6, faces: [[0, 2, 4], [2, 1, 4], [1, 3, 4], [3, 0, 4], [2, 0, 5], [1, 2, 5], [3, 1, 5], [0, 3, 5]] }, { color: P.violet, alpha: a < 0.99 ? a : 1, edges: P.ink });
    drawNodes('c-nodes', set, g.k, g.f, P.violet, a);
    const b = g.best;
    if (b.node.word.length) tube('c-word', wordPath(AXES2, b.node.word, ptF(set.seed)).map((p) => scale(p, RS * 1.012)), P.cyan, 0.01, a * exact, 0.45);
    sc.bead(scale(b.node.f, RS * 1.012), { color: P.cyan, r: 6, alpha: a * exact, key: 'c-best' });
    sc.bead(scale(ptF(set.seed), RS * 1.012), { color: P.violet, r: 6.4, alpha: a, key: 'c-seed' });
    drawTarget('c', b.gap, a, flat);
    // the gauge: post, ticks, the violet count column under the ink ceiling of 24
    sc.line([gaugePt(0), gaugePt(5.15)], { color: P.ink, width: 1.4, alpha: 0.8 * a });
    for (let k = 0; k <= 5; k++) sc.line([add(gaugePt(k), scale(RC, -0.06)), add(gaugePt(k), scale(RC, 0.06))], { color: P.ink, width: 1.2, alpha: 0.75 * a });
    const count = g.f ? lerp(set.rotCount[g.k], set.rotCount[g.k + 1], g.f) : g.rots;
    tube('c-col', [GCOL, add(GCOL, [0, 0, (HG * count) / 24])], P.violet, 0.034, a, 0.35);
    sc.line(loopPts(add(GCOL, [0, 0, HG]), UP, 0.07, 28), { color: P.ink, width: 1.6, alpha: 0.9 * a });
  }

  /* ---------- card 4: the trapping great circle, or the spindle and its partner ---------- */
  const SB4 = 1.05,
    SPINDLE_MESH_CUTOFF = 0.004;
  const xOf = (u) => 2 * u - 1;
  /** The radius of ℬ_Ω(ν): the minor arc through (±1, 0) with sagitta S (world units before scaling). */
  const apR = (S) => {
    const a = 1 + S * S,
      b = 1 - S * S;
    return (u) => {
      const x = xOf(u);
      // Rationalize the circular profile and scale by 2S so it also covers S = 0.
      return (2 * S * (1 - x * x)) / (Math.sqrt(a * a - (2 * S * x) ** 2) + b);
    };
  };
  const spindlePoint = (profile, u, sign = 1) => [xOf(u) * SB4, 0, sign * profile(u) * SB4];
  const circlePt = (t, r = RS * 1.01) => scale(rot([0, 0, 1], [1, 0, 0], t), r);
  const T_FOOT = unit([0, TF[1], TF[2]]);
  function drawCollapse(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.collapse;
    if (g.mode === 'transverse') {
      // the sphere shaded from violet on the circle x = 0 to magenta at the starving poles ±e₁
      surf('o-sphere', (u, v) => scale([cs(u), sn(u) * cs(v), sn(u) * sn(v)], RS), { u: [0, PI], v: [0, TAU], nu: 48, nv: 72, colors: [P.violet, P.magenta], range: [0, 1], value: (u) => cs(u) ** 2 * flat, grid: { every: [6, 9], alpha: 0.12 } }, a);
      tube('o-ring', sample(120, (t) => circlePt(TAU * t, RS * 1.012)), P.cyan, 0.012, a * exact, 0.45);
      const r = g.ring;
      for (const n of RING.nodes) if (n.depth <= g.k) sc.bead(scale(n.f, RS * 1.02), { color: P.cyan, r: n.depth ? 4.4 : 5.4, alpha: a * exact });
      if (g.f > 0)
        for (const n of RING.layers[g.k + 1]) {
          const { axis, angle } = AXES5[n.g];
          sc.bead(scale(rot(n.parent, axis, g.f * angle), RS * 1.02), { color: P.cyan, r: 4.4, alpha: a * exact * (0.35 + 0.65 * g.f) });
        }
      sc.arrow([-1.4, 0, 0], [1.45, 0, 0], { color: P.ink, width: 1.6, headSize: 11, alpha: 0.85 * a });
      for (const x of [-1, 1]) sc.bead([x * RS * 1.01, 0, 0], { color: P.magenta, r: 4, alpha: a * flat, key: 'o-pole' + (x > 0 ? '+' : '-') });
      // the target and the shortest way from it to the circle: an ink dashed meridian of length arcsin(3/13)
      sc.ring(scale(TF, RS * 1.02), { color: P.ink, r: 9, normal: TF, alpha: a, key: 'o-target' });
      sc.bead(scale(TF, RS * 1.02), { color: P.ink, r: 2.6, alpha: a });
      sc.line(sample(20, (t) => scale(unit(lerp3(TF, T_FOOT, t)), RS * 1.022)), { color: P.magenta, width: 1.8, dash: [4, 3], alpha: 0.95 * a * flat });
      sc.bead(scale(r.best.node.f, RS * 1.024), { color: P.cyan, r: 6.4, alpha: a * exact, key: 'o-best' });
    } else {
      const s = g.spin,
        open = s.dphi !== null,
        S = R_WAIST * s.R,
        profile = apR(S),
        body = (rr) => (u, v) => [xOf(u) * SB4, rr(u) * SB4 * cs(v), rr(u) * SB4 * sn(v)];
      surf('o-env', body(apR(R_WAIST)), { u: [0, 1], v: [0, TAU], nu: 40, nv: 36, color: P.violet, alpha: 0.08, occlude: false }, a);
      if (S > SPINDLE_MESH_CUTOFF) surf('o-body', body(profile), { u: [0, 1], v: [0, TAU], nu: 48, nv: 48, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.8, grid: { every: [8, 8], alpha: 0.14 } }, a);
      sc.line([[-SB4 * 1.1, 0, 0], [SB4 * 1.1, 0, 0]], { color: P.ink, width: 1.3, alpha: 0.75 * a });
      const meridianRadius = 0.014;
      tube('o-gamma', sample(60, (u) => spindlePoint(profile, u)), P.cyan, meridianRadius, a * exact, 0.45);
      if (open) {
        const partner = sample(60, (u) => spindlePoint(profile, u, -1));
        if (S > SPINDLE_MESH_CUTOFF) tube('o-partner', partner, P.magenta, meridianRadius, a * flat, 0.45);
        else {
          // Ink the whole partner over the cyan tube, with cyan still visible along its sides.
          const width = Math.min(1.4, meridianRadius * sc.unit / sc.lw);
          const ink = sc.tube('o-partner-overlay', partner, { color: P.magenta, width, alpha: 0.8 * a * flat, occlude: false, pick: false });
          if (ink) {
            ink.material.depthTest = false;
            ink.renderOrder = 3;
          }
        }
        sc.bead(spindlePoint(profile, 0.5), { color: P.cyan, r: 4.4, alpha: a * exact, key: 'o-waist' });
      }
      for (const x of [-1, 1]) sc.bead([x * SB4, 0, 0], { color: P.violet, r: 5, alpha: a, key: 'o-end' + (x > 0 ? '1' : '0') });
    }
  }
  /* ---------- card 5: the umbrella over the hub, the bridge arc and the seam ---------- */
  const RR = 1.05,
    ZB = -0.32,
    HS = 0.16,
    BETA0 = AZ_BASE.bridge - 190 * DEG;
  const betaAt = (t) => BETA0 + (t * PI) / 3;
  /** The ring height at the continuous sector parameter t ∈ [0, 6]: the rebuilt g at the nodes, the return at 6. */
  const heightAt = (hs, t) => {
    const k = Math.min(5, Math.floor(t)),
      f = t - k;
    return lerp(hs[k], hs[k + 1], f);
  };
  const umbrella = (hs) => (r, t) => [RR * r * cs(betaAt(t)), RR * r * sn(betaAt(t)), ZB + HS * r * heightAt(hs, t)];
  const nodeAt = (i, h) => [RR * cs(betaAt(i)), RR * sn(betaAt(i)), ZB + HS * h];
  const HUB = [0, 0, ZB];
  function drawBridge(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.bridge,
      hs = [...g.g, g.back],
      cut = 1 - g.lam,
      bump = (t) => (t > BRIDGE && t < BRIDGE + 1 ? sn(PI * (t - BRIDGE)) : 0);
    surf('b-umbrella', umbrella(hs), { u: [0, 1], v: [0, 6], nu: 12, nv: 72, colors: [P.stage, P.violet, P.magenta], range: [0, 1], value: (r, t) => 0.42 + 0.58 * cut * bump(t) * flat, grid: { every: [3, 12], alpha: 0.14 } }, a);
    // the seam at v₁: the loop sum opens a vertical magenta sheet between the start and the return of the ring
    if (abs(g.back - g.g[0]) > 0.002)
      surf('b-seam', (r, s) => [RR * r * cs(BETA0), RR * r * sn(BETA0), ZB + HS * r * lerp(g.g[0], g.back, s)], { u: [0, 1], v: [0, 1], nu: 8, nv: 4, color: P.magenta, alpha: 0.4 * flat, occlude: false }, a);
    // the ring arcs along the rim: cyan between locked nodes, magenta downstream of the bridge; the bridge itself fades
    for (let i = 0; i < 6; i++) {
      const pts = sample(16, (t) => [RR * 1.004 * cs(betaAt(i + t)), RR * 1.004 * sn(betaAt(i + t)), ZB + HS * heightAt(hs, i + t) + 0.006]);
      if (i === BRIDGE) {
        tube('b-arc' + i, pts, P.cyan, 0.016, a * exact * g.lam, 0.45);
        if (cut > 0.002) sc.line(pts, { color: P.magenta, width: 1.8, dash: [5, 4], alpha: 0.95 * a * flat });
      } else {
        const ok = g.locked[i] && (i === 5 ? cut < 0.002 : g.locked[i + 1]);
        tube('b-arc' + i, pts, ok ? P.cyan : P.magenta, 0.012, a * (ok ? exact : flat), 0.4);
      }
    }
    // spokes from the hub to the spoke readings f(vᵢ); unlocked nodes keep an ink ghost there, joined by magenta
    for (let i = 0; i < 6; i++) {
      const spoke = nodeAt(i, F_RING[i]),
        here = nodeAt(i, g.g[i]);
      sc.line([HUB, spoke], { color: P.ink, width: 1.1, alpha: 0.55 * a });
      if (!g.locked[i]) {
        sc.ring(spoke, { color: P.ink, r: 6, normal: UP, alpha: a, key: 'b-ghost' + i });
        sc.line([spoke, here], { color: P.magenta, width: 1.8, alpha: 0.95 * a * flat });
      }
      sc.bead(here, { color: g.locked[i] ? P.cyan : P.magenta, r: 5.6, alpha: a * (g.locked[i] ? exact : flat), key: 'b-v' + (i + 1) });
    }
    if (abs(g.back - g.g[0]) > 0.002) sc.bead(nodeAt(6, g.back), { color: P.magenta, r: 4.4, alpha: a * flat, key: 'b-return' });
    sc.bead(HUB, { color: P.violet, r: 6, alpha: a, key: 'b-hub' });
    if (cut > 0.002) {
      const c = umbrella(hs)(0.62, BRIDGE + 0.5);
      sc.ring(add(c, [0, 0, 0.01]), { color: P.magenta, r: 5 + 9 * cut, normal: UP, alpha: a * flat, key: 'b-puncture' });
    }
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['OmegaMath 有理生成', 'OMEGAMATH RATIONAL GENERATION'],
    ['门编译（MODEL）', 'GATE COMPILATION (MODEL)']
  ];
  const SCENE_NAME = {
    gram: [['不可生成之墙 · 格拉姆枕', 'NON-GENERABILITY WALLS · GRAM PILLOW'], ['态制备上限 · 齐雷尔松', 'STATE PREPARATION · TSIRELSON']],
    fill: [['素旋子 p = 5 · 逐层逼近', 'PRIME ROTORS p = 5 · FINITE WORDS'], ['通用门集 · 逼近目标', 'UNIVERSAL GATES · APPROACH']],
    cage: [['仅用 p = 2 · 24 元笼', 'p = 2 ONLY · 24-CAGE'], ['克利福德群 · 不通用', 'CLIFFORD GROUP · NOT UNIVERSAL']],
    collapse: [['同轴轨道 · 共轭纺锤', 'CO-AXIAL ORBIT · CONJUGATE SPINDLE'], ['单轴门 · 路径相位', 'ONE-AXIS GATES · PATH PHASE']],
    bridge: [['桥弧权重 · 闭链和', 'BRIDGE WEIGHT · LOOP SUM'], ['闭链和 · 和乐模型', 'LOOP SUM · HOLONOMY MODEL']]
  };
  const seedName = (seed) => (seed === 'e1' ? 'e₁' : '(2, 3, 6)/7');
  const pct = (f) => `${Math.round(f * 100)}%`;
  /** The live regime of the scene: the HUD line and the card note both read it. */
  function regimeOf(m) {
    const g = m[state.scene];
    const extra = state.scene === 'cage' ? '-' + state.seed : state.scene === 'collapse' ? '-' + state.mode : '';
    return (g.f ? 'moving' : state.scene[0] + g.k) + extra;
  }
  // Positive spindle readings can be smaller than the last displayed decimal.
  function spindleDecimal(value, digits) {
    const rounded = fix(value, digits);
    return Number(rounded) === 0 && value > 0 ? value.toExponential(1) : rounded;
  }
  const spindleApprox = (value, digits) => `≈ ${spindleDecimal(value, digits)}`;
  function keyOf(m, s = state.scene) {
    switch (s) {
      case 'gram': {
        const g = m.gram;
        return g.st ? `detGram3 = ${fstr(g.st.det)}` : `detGram3 ${approx(g.det, 4)}`;
      }
      case 'fill': {
        const g = m.fill;
        return g.st != null ? `${L(`${g.rots} 个转动`, `${g.rots} rotations`)} · cos = ${fstr(g.best.cos)}` : `L ${approx(g.v, 2)}`;
      }
      case 'cage': {
        const g = m.cage;
        return g.st != null ? `${L(`${g.rots} 个转动 ≤ 24`, `${g.rots} rotations ≤ 24`)} · cos = ${fstr(g.best.cos)}` : `L ${approx(g.v, 2)}`;
      }
      case 'collapse': {
        const g = m.collapse;
        if (g.mode === 'transverse') return g.st != null ? `detGram3 = 0 · ${nodeCount(g.ring.nodes)}` : `L ${approx(g.v, 2)}`;
        return g.spin.st ? `detGram3 = ${fstr(g.spin.st.gram)}` : `detGram3 ${spindleApprox(g.spin.gram, 4)}`;
      }
      default: {
        const g = m.bridge;
        return `Σ e_λ ${g.defectLabel}`;
      }
    }
  }
  function bigline(m) {
    return `${L(...SCENE_NAME[state.scene][state.lens])} · <span class="nb">${keyOf(m)}</span>`;
  }
  const nodeCount = (n) => L(`${n} 个节点`, `${n} node${n === 1 ? '' : 's'}`);
  function subline(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens;
    if (s === 'gram') {
      const g = m.gram,
        st = g.st;
      if (!st) return L(`s ${approx(g.s, 3)}：B ${approx(g.B, 4)}，detGram3 ${approx(g.det, 4)}${g.legal ? '，仍在枕内' : '，已在枕外'}。`, `s ${approx(g.s, 3)}: B ${approx(g.B, 4)}, detGram3 ${approx(g.det, 4)}${g.legal ? ', still inside the pillow' : ', outside the pillow'}.`);
      if (tiny) return `s = ${fstr(st.s)} · B = ${fstr(st.B)} · detGram3 = ${fstr(st.det)}`;
      if (lens)
        return L(
          '态制备（MODEL）：三个态能否同时制备，只看格拉姆矩阵是否半正定；CHSH 关联最多到 2√2，翻转的对角行不在任何目录里。墙外的账本无论怎样排列都造不出来。',
          'State preparation (MODEL): three states can be prepared together exactly when their Gram matrix is positive semidefinite; CHSH correlations reach at most 2√2, and the flipped diagonal row is in no catalogue. A ledger outside the wall cannot be produced in any arrangement.'
        );
      return st.legal
        ? L(`s = ${fstr(st.s)}：κ₃₁ = ${fstr(st.k31)}，B = ${fstr(st.B)}，detGram3 = ${fstr(st.det)} ≥ 0，在枕内。`, `s = ${fstr(st.s)}: κ₃₁ = ${fstr(st.k31)}, B = ${fstr(st.B)}, detGram3 = ${fstr(st.det)} ≥ 0, inside the pillow.`)
        : L(`s = ${fstr(st.s)}：κ₃₁ = ${fstr(st.k31)}，B = ${fstr(st.B)}，detGram3 = ${fstr(st.det)} < 0，没有三个向量给出这本账。`, `s = ${fstr(st.s)}: κ₃₁ = ${fstr(st.k31)}, B = ${fstr(st.B)}, detGram3 = ${fstr(st.det)} < 0; no three vectors give this ledger.`);
    }
    if (s === 'fill') {
      const g = m.fill,
        b = g.best;
      if (g.st == null) return L(`L ${approx(g.v, 2)}：${g.nodes} 个节点之外，第 ${g.k + 1} 层的 ${g.next} 个正沿旋子圆弧转出（${pct(g.f)}）。`, `L ${approx(g.v, 2)}: beyond ${g.nodes} nodes, the ${g.next} of layer ${g.k + 1} are turning out along their rotor arcs (${pct(g.f)}).`);
      if (tiny) return L(`L = ${g.k} · ${g.rots} 转动 · ${g.nodes} 点 · cos = ${fstr(b.cos)}`, `L = ${g.k} · ${g.rots} rot. · ${g.nodes} pts · cos = ${fstr(b.cos)}`);
      if (lens)
        return L(
          `门编译（MODEL）中，每个紫色端点都由长度不超过 ${g.k} 的门词到达。最近点距目标 ${degText(b.gap)}。逐层可以逼近，但这些端点的最简分母都是 5 的幂，任何词都无法精确到达分母为 13 的目标。`,
          `In gate compilation (MODEL), each violet endpoint is reached by a gate word of length at most ${g.k}. The nearest is ${degText(b.gap)} from the target. More layers give closer approximations. Every such endpoint has a power of 5 as its least denominator, so no word reaches the target of denominator 13 exactly.`
        );
      return L(`L = ${g.k}：${g.rots} 个转动、${nodeCount(g.nodes)}，最近节点 ${ptStr(b.node.pt)}，余弦 ${fstr(b.cos)}（${degText(b.gap)}）。`, `L = ${g.k}: ${g.rots} rotations, ${nodeCount(g.nodes)}; nearest node ${ptStr(b.node.pt)}, cosine ${fstr(b.cos)} (${degText(b.gap)}).`);
    }
    if (s === 'cage') {
      const g = m.cage,
        b = g.best;
      if (g.st == null) return L(`L ${approx(g.v, 2)}：第 ${g.k} 层有 ${g.rots} 个转动，第 ${g.k + 1} 层有 ${g.set.rotCount[g.k + 1]} 个。`, `L ${approx(g.v, 2)}: ${g.rots} rotations at layer ${g.k}, ${g.set.rotCount[g.k + 1]} at layer ${g.k + 1}.`);
      if (tiny) return L(`L = ${g.k} · ${g.rots} ≤ 24 转动 · ${g.nodes} 点 · cos = ${fstr(b.cos)}`, `L = ${g.k} · ${g.rots} ≤ 24 rot. · ${g.nodes} pts · cos = ${fstr(b.cos)}`);
      if (lens)
        return L(
          '克利福德群（MODEL）模去相位有 24 个单量子比特转动，只用这类门的线路可由经典计算机高效模拟。品红球冠按当前整数层绘制。两个起点在词长不限时都仍有正的角距。',
          'The single-qubit Clifford group (MODEL) has 24 rotations up to phase. Circuits using only these gates can be simulated efficiently on a classical computer. The magenta cap shows the gap at the current integer layer. Both seeds retain a positive gap at unrestricted word length.'
        );
      return L(`L = ${g.k}：${g.rots} 个转动${g.k >= 3 ? '（已封顶）' : ''}，从 ${seedName(g.seed)} 只到 ${nodeCount(g.nodes)}；当前最近点的余弦为 ${fstr(b.cos)}（${degText(b.gap)}）。`, `L = ${g.k}: ${g.rots} rotations${g.k >= 3 ? ' (the ceiling)' : ''}, only ${nodeCount(g.nodes)} from ${seedName(g.seed)}; current nearest cosine ${fstr(b.cos)} (${degText(b.gap)}).`);
    }
    if (s === 'collapse') {
      const g = m.collapse;
      if (g.mode === 'transverse') {
        const r = g.ring;
        if (g.st == null) return L(`L ${approx(g.v, 2)}：${r.nodes} 个节点都在 x = 0 的大圆上，新的 ${r.next} 个正沿这条圆转来。`, `L ${approx(g.v, 2)}: all ${r.nodes} nodes lie on the great circle x = 0; ${r.next} more are turning along it.`);
        if (tiny) return `L = ${g.k} · ${r.nodes} · detGram3 = 0 · cos = ${fstr(r.best.cos)}`;
        if (lens)
          return L(
            '单轴门（MODEL）：门全绕同一根轴转，只能生成这根轴的相位；态在一条圆上来回，两个半球永远够不着。',
            'One-axis gates (MODEL): gates that all turn about one axis generate only that axis\'s phase; the state runs to and fro on one circle and never reaches either hemisphere.'
          );
        return L(`同轴（u × u = 0）：${nodeCount(r.nodes)}，全在 x = 0 上，任三点 detGram3 = 0；余弦 ${fstr(r.best.cos)}，间隙不小于 arcsin(3/13)。`, `Co-axial (u × u = 0): ${nodeCount(r.nodes)}, all on x = 0, any three with detGram3 = 0; cosine ${fstr(r.best.cos)}, never closer than arcsin(3/13).`);
      }
      const sp = g.spin,
        st = sp.st;
      if (sp.dphi === null) return L('ν = 0 · 只剩一条路径 · ΔΦ 无定义', 'ν = 0 · one path left · ΔΦ undefined');
      if (lens || tiny) return L(`两条路径 · ΔΦ = 2 arctan ν ${spindleApprox(sp.dphi, 4)}`, `two paths · ΔΦ = 2 arctan ν ${spindleApprox(sp.dphi, 4)}`);
      if (!st) return `ν ${spindleApprox(sp.nu, 3)} · R ${spindleApprox(sp.R, 4)} · detGram3 ${spindleApprox(sp.gram, 4)}`;
      return `ν = ${fstr(st.nu)} · R = ${fstr(st.R)} · Ṽ = R³ = ${fstr(st.V)} · detGram3 = R²/4 = ${fstr(st.gram)}`;
    }
    const g = m.bridge,
      st = g.st;
    if (!st) {
      const locked = g.locked.filter(Boolean).length;
      return L(`λ ${g.lambdaLabel}，锁住 ${locked}/6。`, `λ ${g.lambdaLabel}, ${locked}/6 locked.`);
    }
    if (tiny) return `λ = ${fstr(st.lam)} · Σ e_λ = ${fstr(st.loop)} · ${st.locked}/6`;
    if (lens && !g.intact)
      return L(
        '桥弧减弱后，沿环重建的回程值与起点值之差等于桥面旋度。这个差值就是本模型的和乐。',
        'Weakening the bridge makes the reconstructed return differ from the starting value by the curl on the bridge face. This difference is the holonomy of the model.'
      );
    return g.intact
      ? L('λ = 1：桥弧完整，Σ e_λ = 0，伞面闭合，六个节点全部锁住。[y, x, x] = 5y，与 y 在同一条射影射线上。', 'At λ = 1 the bridge is whole, Σ e_λ = 0, the umbrella closes and all six nodes are locked. The result [y, x, x] = 5y lies on the same projective ray as y.')
      : L(`λ = ${fstr(st.lam)}：Σ e_λ = ${fstr(st.loop)}，桥面 d₁e_λ = ${fstr(st.face)}，下游三个节点失锁。`, `λ = ${fstr(st.lam)}: Σ e_λ = ${fstr(st.loop)}, d₁e_λ = ${fstr(st.face)} on the bridge face, three downstream nodes unlocked.`);
  }
  /** The legend entry of the current point: the amber handle on a live stage, the ink ring that replaces it on a still. */
  const HANDLE_ITEM = () => (TRV.still ? ['ik', L('墨色圆环 · 当前', 'ink ring · current')] : ['am', L('琥珀手柄 · 当前', 'amber handle · current')]);
  function legendItems(m) {
    const lens = state.lens;
    switch (state.scene) {
      case 'gram':
        return [
          ['vi', lens ? L('可制备的态 · 表', 'preparable states · table') : L('格拉姆枕 · 表中的 1', 'Gram pillow · entries 1')],
          ['cy', L('合法三元组 · 2√2 以下', 'legal triad · up to 2√2')],
          ['mg', L('伪账本 · PR 盒 · 翻转对角', 'pseudo-ledger · PR box · flipped diagonal')],
          ['ik', L('墙 detGram3 = 0 · ε<sub>self</sub> 环', 'wall detGram3 = 0 · ε<sub>self</sub> rings')],
          HANDLE_ITEM()
        ];
      case 'fill': {
        const g = m.fill,
          endpoints = lens ? L('门词终点', 'gate endpoints') : L('p = 5 有理端点', 'p = 5 rational endpoints');
        return [
          ['vi', g.next ? endpoints + L(' · 转动中的点', ' · points in transit') : endpoints],
          ['cy', L('最短的词 · 最近端点', 'shortest word · nearest endpoint')],
          ['mg', L(`L = ${g.k} 时的空球冠`, `empty cap at L = ${g.k}`)],
          ['ik', L('目标 [0:3:4:12] · p = 13 一步', 'target [0:3:4:12] · one p = 13 step')],
          HANDLE_ITEM()
        ];
      }
      case 'cage': {
        const g = m.cage,
          items = L('八面体 · 计数柱 · 端点', 'cage · count · endpoints');
        return [
          ['vi', g.next ? items + L(' · 转动中的点', ' · points in transit') : items],
          ['cy', L('最短的词 · 最近端点', 'shortest word · nearest endpoint')],
          ['mg', L(`L = ${g.k} 时的空球冠`, `empty cap at L = ${g.k}`)],
          ['ik', L('目标 · 词长刻度 · 24 封顶', 'target · word-length gauge · ceiling 24')],
          HANDLE_ITEM()
        ];
      }
      case 'collapse':
        return state.mode === 'transverse'
          ? [
              ['cy', L('被困的大圆 x = 0 · 节点', 'trapping great circle x = 0 · nodes')],
              ['mg', L('饥饿的半球 · 到圆的距离', 'starving hemispheres · distance to the circle')],
              ['vi', L('态的球面', 'sphere of states')],
              ['ik', L('共同的轴 · 目标', 'shared axis · target')],
              HANDLE_ITEM()
            ]
          : m.collapse.spin.dphi === null
            ? [
                ['vi', L('参照轮廓 ℬ<sub>Ω</sub>(1)', 'reference outline ℬ<sub>Ω</sub>(1)')],
                ['cy', L('弦上的路径 γ', 'path γ on the chord')],
                HANDLE_ITEM()
              ]
            : [
                ['vi', R_WAIST * m.collapse.spin.R > SPINDLE_MESH_CUTOFF ? 'ℬ<sub>Ω</sub>(ν) · ℬ<sub>Ω</sub>(1)' : L('参照轮廓 ℬ<sub>Ω</sub>(1)', 'reference outline ℬ<sub>Ω</sub>(1)')],
                ['cy', L('弧 γ · 腰', 'arc γ · waist')],
                ['mg', L('共轭伙伴 γ*', 'conjugate partner γ*')],
                ['ik', L('弦 [0 ↦ 1]', 'chord [0 ↦ 1]')],
                HANDLE_ITEM()
              ];
      default:
        return [
          ['vi', lens ? L('编译图 · 根 H', 'compiler graph · root H') : L('单纯伞面 · 中心 H', 'simplicial umbrella · hub H')],
          ['cy', L('锁住的节点 · 完整的弧', 'locked nodes · whole arcs')],
          ['mg', L('减弱的桥弧 · 接缝 · 失锁', 'weakened bridge · seam · unlocked')],
          ['ik', L('辐条读数', 'spoke readings')],
          HANDLE_ITEM()
        ];
    }
  }
  /** The note of a frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m, scene = state.scene) {
    const two = (zh, en) => [zh, en];
    if (scene === 'gram') {
      const g = m.gram,
        st = g.st,
        walls = two(
          '右边青色 CHSH 柱止于 2√2，品红珠 4 在墙上方；左边品红的翻转对角行在每个墨色环处与那一行不同，所以不在表中。',
          'On the right the cyan CHSH column stops at 2√2 and the magenta bead 4 sits above the wall; on the left the magenta flipped diagonal differs from each row at its ink ring, so it is not a row of the table.'
        );
      if (!st)
        return {
          long: two(`探针正沿 b = 1/2 往下走：s ${approx(g.s, 3)}，B ${approx(g.B, 4)}，detGram3 ${approx(g.det, 4)}${g.legal ? '，仍在紫色枕内' : '，已越过墨色墙'}。` + walls[0], `The probe is moving down along b = 1/2: s ${approx(g.s, 3)}, B ${approx(g.B, 4)}, detGram3 ${approx(g.det, 4)}${g.legal ? ', still inside the violet pillow' : ', past the ink wall'}. ` + walls[1]),
          fig: two(`s ${approx(g.s, 3)}：detGram3 ${approx(g.det, 4)}。`, `s ${approx(g.s, 3)}: detGram3 ${approx(g.det, 4)}.`)
        };
      if (st.k === 4)
        return {
          long: two('紫色格拉姆枕在 a = 1/√2 处剖开。青色珠是正交三元组：κ₁₂ = 1/2、κ₂₃ = 1/4、κ₃₁ = 1/2、B = 1/4，detGram3 = 1/4。品红珠的三个 κ 与它一样，只把 B 翻成 −1/4：detGram3 = −3/4 < 0，落在墨色墙外的品红区。墨色小环是探针越墙之处 s* = (1 − √3)/2。' + walls[0], 'The violet Gram pillow is cut open at a = 1/√2. The cyan bead is the orthogonal triad: κ₁₂ = 1/2, κ₂₃ = 1/4, κ₃₁ = 1/2, B = 1/4, detGram3 = 1/4. The magenta bead has the same three κ with B turned to −1/4: detGram3 = −3/4 < 0, in the magenta region outside the ink wall. The small ink ring is where the probe crosses the wall, s* = (1 − √3)/2. ' + walls[1]),
          fig: two('同样的 κ，B = −1/4：detGram3 = −3/4 < 0，在枕外；CHSH 止于 2√2；翻转的对角行不在表中。', 'Same κ, B = −1/4: detGram3 = −3/4 < 0, outside the pillow; CHSH stops at 2√2; the flipped diagonal is no row.')
        };
      return {
        long: two(`探针在 s = ${fstr(st.s)}：κ₁₂ = 1/2、κ₂₃ = 1/4、κ₃₁ = ${fstr(st.k31)}、B = ${fstr(st.B)}，detGram3 = ${fstr(st.det)}${st.legal ? '，在紫色枕的剖面里（淡青色区域），三个向量造得出这本账' : ' < 0，在墨色墙外的品红区，三个向量造不出这本账'}。` + walls[0], `The probe is at s = ${fstr(st.s)}: κ₁₂ = 1/2, κ₂₃ = 1/4, κ₃₁ = ${fstr(st.k31)}, B = ${fstr(st.B)}, detGram3 = ${fstr(st.det)}${st.legal ? ', on the cut face of the violet pillow (the faint cyan region): three vectors produce this ledger' : ' < 0, in the magenta region outside the ink wall: no three vectors produce this ledger'}. ` + walls[1]),
        fig: two(`s = ${fstr(st.s)}：detGram3 = ${fstr(st.det)}${st.legal ? '，在枕内' : '，在枕外'}。`, `s = ${fstr(st.s)}: detGram3 = ${fstr(st.det)}${st.legal ? ', inside the pillow' : ', outside the pillow'}.`)
      };
    }
    if (scene === 'fill') {
      const g = m.fill,
        b = g.best;
      if (g.st == null)
        return {
          long: two(`第 ${g.k + 1} 层正在长出：${g.nodes} 个紫色节点之外，${g.next} 个新节点从各自的父节点沿旋子的转动圆弧转出（${pct(g.f)}）。青色的词仍指向 ${ptStr(b.node.pt)}。`, `Layer ${g.k + 1} is growing: beyond ${g.nodes} violet nodes, ${g.next} new ones turn out of their parents along the arcs of their rotors (${pct(g.f)}). The cyan word still points at ${ptStr(b.node.pt)}.`),
          fig: two(`L ${approx(g.v, 2)}：第 ${g.k + 1} 层正在长出。`, `L ${approx(g.v, 2)}: layer ${g.k + 1} is growing.`)
        };
      const why = two('目标 (3, 4, 12)/13 的分母含 13，p = 5 的词只造出分母 5 的幂，所以只能逼近；墨色虚线是 p = 13 的旋子 (2, 2, −1, 2)，一步就到。', 'The target (3, 4, 12)/13 has 13 in its denominator while p = 5 words make only powers of 5, so they can only approach it; the ink dashed arc is the p = 13 rotor (2, 2, −1, 2), which arrives in one step.');
      if (g.k === 0)
        return {
          long: two('L = 0：只有紫色的起点 e₁，离墨色目标环的余弦 3/13（≈ 76.66°），品红盲洞几乎盖住半个前球。' + why[0], 'L = 0: only the violet seed e₁, at cosine 3/13 (≈ 76.66°) from the ink target ring; the magenta void covers nearly half the front of the sphere. ' + why[1]),
          fig: two('L = 0：只有 e₁，余弦 3/13。', 'L = 0: only e₁, cosine 3/13.')
        };
      return {
        long: two(`长度 ≤ ${g.k} 的 p = 5 旋子词给出 ${g.rots} 个转动、${g.nodes} 个紫色有理节点。青色的词 ${wordText(b.node.word)} 沿各字母的转动圆弧从 e₁ 走到最近的节点 ${ptStr(b.node.pt)}，余弦 ${fstr(b.cos)}（${degText(b.gap)}）；品红盲洞的半径就是这个间隙。` + why[0], `The p = 5 rotor words of length ≤ ${g.k} give ${g.rots} rotations and ${g.nodes} violet rational nodes. The cyan word ${wordText(b.node.word)} walks along the turning arcs of its letters from e₁ to the nearest node ${ptStr(b.node.pt)}, cosine ${fstr(b.cos)} (${degText(b.gap)}); the magenta void has that gap as its radius. ` + why[1]),
        fig: two(`L = ${g.k}：${g.rots} 个转动、${g.nodes} 个节点，最近余弦 ${fstr(b.cos)}（${degText(b.gap)}）。`, `L = ${g.k}: ${g.rots} rotations, ${g.nodes} nodes, nearest cosine ${fstr(b.cos)} (${degText(b.gap)}).`)
      };
    }
    if (scene === 'cage') {
      const g = m.cage,
        b = g.best;
      if (g.st == null)
        return {
          long: two(`正在从第 ${g.k} 层过渡到第 ${g.k + 1} 层（${pct(g.f)}），这两层的转动数分别为 ${g.rots} 和 ${g.set.rotCount[g.k + 1]}。`, `Moving from layer ${g.k} to layer ${g.k + 1} (${pct(g.f)}). The two layers have ${g.rots} and ${g.set.rotCount[g.k + 1]} rotations.`),
          fig: two(`L ${approx(g.v, 2)}，正在过渡到下一层。`, `L ${approx(g.v, 2)}, moving to the next layer.`)
        };
      const fullOrbitBest = g.set.best.at(-1);
      const orbit = g.seed === 'e1' ? two('（均为八面体的轴极点）', ' (among the six axial poles of the octahedron)') : two('（任一起点最多 24 个）', ' (at most 24 from any seed)');
      return {
        long: two(`长度 ≤ ${g.k} 的 p = 2 词给出 ${g.rots} 个转动${g.k >= 3 ? '，紫色计数柱已顶到墨色的 24' : ''}；从 ${seedName(g.seed)} 出发只到 ${g.nodes} 个紫色节点${orbit[0]}。当前最近节点与墨色目标环之间的夹角余弦为 ${fstr(b.cos)}（${degText(b.gap)}）。词长不限时，该起点的最小角距为 ${degText(fullOrbitBest.gap)}，余弦为 ${fstr(fullOrbitBest.cos)}。所有 p = 2 词都只对起点做带符号的坐标置换，保持其最简分母。`, `The p = 2 words of length ≤ ${g.k} give ${g.rots} rotations${g.k >= 3 ? ', and the violet count column has reached the ink ceiling 24' : ''}; from ${seedName(g.seed)} they reach only ${g.nodes} violet nodes${orbit[1]}. The cosine of the angle from the current nearest node to the ink target ring is ${fstr(b.cos)} (${degText(b.gap)}). At unrestricted word length the minimum gap for this seed is ${degText(fullOrbitBest.gap)} at cosine ${fstr(fullOrbitBest.cos)}. The p = 2 turns act by signed coordinate permutations of the seed and preserve its least common denominator.`),
        fig: two(`L = ${g.k}：${g.rots} 个转动（上限 24），${g.nodes} 个节点，余弦 ${fstr(b.cos)}。`, `L = ${g.k}: ${g.rots} rotations (ceiling 24), ${g.nodes} nodes, cosine ${fstr(b.cos)}.`)
      };
    }
    if (scene === 'collapse') {
      const g = m.collapse;
      if (g.mode === 'transverse') {
        const r = g.ring;
        if (g.st == null)
          return {
            long: two(`只用绕 x 轴的两个旋子：${r.nodes} 个青色节点都在 x = 0 的大圆上，新的 ${r.next} 个正沿这条圆转来（${pct(g.f)}），两个品红半球仍是空的。`, `With the two rotors about the x axis only: all ${r.nodes} cyan nodes lie on the great circle x = 0, ${r.next} more are turning along it (${pct(g.f)}), and both magenta hemispheres stay empty.`),
            fig: two(`L ${approx(g.v, 2)}：节点只沿 x = 0 的大圆增加。`, `L ${approx(g.v, 2)}: the nodes grow only along the great circle x = 0.`)
          };
        return {
          long: two(`缺横向弧：两个旋子都绕墨色的 x 轴转（u × u = 0）。长度 ≤ ${g.k} 的词给出 ${r.nodes} 个青色节点，全在 x = 0 的大圆上，任取三点 detGram3 = 0；朝向 ±e₁ 的两个品红半球一个节点也得不到。离墨色目标环最近的余弦 ${fstr(r.best.cos)}（${degText(r.best.gap)}），品红虚线是目标到这条圆的最短距离 arcsin(3/13) ≈ 13.34°，再长的词也近不过它。`, `Missing transverse arc: both rotors turn about the ink x axis (u × u = 0). The words of length ≤ ${g.k} give ${r.nodes} cyan nodes, all on the great circle x = 0, any three with detGram3 = 0; the two magenta hemispheres towards ±e₁ never get a node. The nearest cosine to the ink target ring is ${fstr(r.best.cos)} (${degText(r.best.gap)}); the magenta dashes are the shortest way from the target to the circle, arcsin(3/13) ≈ 13.34°, and no longer word gets closer.`),
          fig: two(`同轴：${r.nodes} 个节点都在 x = 0 上，detGram3 = 0；间隙不小于 arcsin(3/13)。`, `Co-axial: ${r.nodes} nodes all on x = 0, detGram3 = 0; the gap is at least arcsin(3/13).`)
        };
      }
      const sp = g.spin,
        st = sp.st;
      if (sp.dphi === null)
        return {
          long: two('ν = 0 时，品红伙伴 γ* 并入青色的 γ，纺锤在墨色弦上只剩一条路径。R、立方体积代理量 Ṽ 和 detGram3 均为零，路径间相位差 ΔΦ 无定义。', 'At ν = 0 the magenta partner γ* merges into the cyan γ, leaving one path along the ink chord. R, the cubic volume proxy Ṽ and detGram3 are all zero. The phase difference ΔΦ is undefined.'),
          fig: two('ν = 0 时只剩一条路径，Ṽ = 0，detGram3 = 0，ΔΦ 无定义。', 'At ν = 0 one path remains, Ṽ = 0 and detGram3 = 0. ΔΦ is undefined.')
        };
      const phase = `ΔΦ = 2 arctan ν ${spindleApprox(sp.dphi, 4)}`;
      if (!st)
        return {
          long: two(`两条共轭路径仍分开。ν ${spindleApprox(sp.nu, 3)}，R ${spindleApprox(sp.R, 4)}，立方体积代理量 Ṽ ${spindleApprox(sp.V, 4)}，detGram3 ${spindleApprox(sp.gram, 4)}，${phase}。`, `The two conjugate paths remain distinct. ν ${spindleApprox(sp.nu, 3)}, R ${spindleApprox(sp.R, 4)}, cubic volume proxy Ṽ ${spindleApprox(sp.V, 4)}, detGram3 ${spindleApprox(sp.gram, 4)}, ${phase}.`),
          fig: two(`两条路径 · ${phase}。`, `Two paths · ${phase}.`)
        };
      return {
        long: two(`青色弧 γ 和品红伙伴 γ* 撑开紫色纺锤。开口 ν = ${fstr(st.nu)} 时，归一化腰半径 R = ${fstr(st.R)}，立方体积代理量 Ṽ = R³ = ${fstr(st.V)}，detGram3 = R²/4 = ${fstr(st.gram)}，${phase}。`, `The cyan arc γ and its magenta partner γ* hold the violet spindle open. At aperture ν = ${fstr(st.nu)}, the normalized waist radius is R = ${fstr(st.R)}, the cubic volume proxy is Ṽ = R³ = ${fstr(st.V)}, detGram3 = R²/4 = ${fstr(st.gram)}, and ${phase}.`),
        fig: two(`ν = ${fstr(st.nu)} 时有两条路径，${phase}。`, `At ν = ${fstr(st.nu)} there are two paths, with ${phase}.`)
      };
    }
    const g = m.bridge,
      st = g.st;
    if (!st)
      return {
        long: two(`桥弧权重 λ ${g.lambdaLabel}。闭链和等于桥面上的旋度，Σ e_λ = d₁e_λ ${g.defectLabel}。`, `Bridge weight λ ${g.lambdaLabel}. The loop sum equals the curl on the bridge face, Σ e_λ = d₁e_λ ${g.defectLabel}.`),
        fig: two(`λ ${g.lambdaLabel}，Σ e_λ ${g.defectLabel}。`, `λ ${g.lambdaLabel}, Σ e_λ ${g.defectLabel}.`)
      };
    if (g.intact)
      return {
        long: two('桥弧 v₃ → v₄ 完整（λ = 1）：沿环一圈的边差之和 Σ e_λ = Σ d₀f = 0，紫色伞面在 v₁ 处闭合；六个节点经环重建的值与墨色辐条读数一致，全部青色锁住。沿桥弧往返得到 [y, x, x] = ‖x‖² y = 5y，与 y 在同一条射影射线上。', 'The bridge arc v₃ → v₄ is whole (λ = 1): the ring circulation is Σ e_λ = Σ d₀f = 0 and the violet umbrella closes at v₁; the six nodes rebuilt along the ring agree with the ink spoke readings and are all locked in cyan. The round trip gives [y, x, x] = ‖x‖² y = 5y, on the same projective ray as y.'),
        fig: two('λ = 1 时 Σ e_λ = 0，伞面闭合，六个节点锁住。[y, x, x] = 5y，与 y 在同一条射影射线上。', 'At λ = 1, Σ e_λ = 0, the umbrella closes and all six nodes lock. The result [y, x, x] = 5y shares the projective ray of y.')
      };
    return {
      long: two(`桥弧权重 λ = ${fstr(st.lam)}：闭链和 Σ e_λ = ${fstr(st.loop)}，伞面在 v₁ 处撕开一道品红接缝；桥面上 d₁e_λ = ${fstr(st.face)} ≠ 0（品红环）。桥下游的 v₄、v₅、v₆ 经环重建的值比墨色辐条读数高 ${fstr(st.shift)}，变成品红、失锁；v₁、v₂、v₃ 仍锁住。`, `The bridge has weight λ = ${fstr(st.lam)}: the loop sum is Σ e_λ = ${fstr(st.loop)} and the umbrella tears open at v₁ in a magenta seam; on the bridge face d₁e_λ = ${fstr(st.face)} ≠ 0 (the magenta ring). Downstream of the bridge, v₄, v₅ and v₆ rebuilt along the ring sit ${fstr(st.shift)} above their ink spoke readings and turn magenta, unlocked; v₁, v₂ and v₃ stay locked.`),
      fig: two(`λ = ${fstr(st.lam)}：Σ e_λ = ${fstr(st.loop)}，锁住 ${st.locked}/6。`, `λ = ${fstr(st.lam)}: Σ e_λ = ${fstr(st.loop)}, ${st.locked}/6 locked.`)
    };
  }

  /* ---------- labels ---------- */
  function tags(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens === 1;
    const N = (key, p, html, cls, dx = 0, dy = 0) => sc.tag(key, p, kept(html), 'raw backed ' + cls, { occlude: false, dx, dy });
    if (s === 'gram') {
      const g = m.gram;
      N('legal', offOut(probeAt(1), gw(A0, 0, 0), 30), lens ? L('可制备 · 1/4', 'preparable · 1/4') : 'detGram3 = 1/4', 'c-cy');
      N('rejected', offOut(probeAt(-1), gw(A0, 0, 0), 30), lens ? L('造不出 · −3/4', 'unpreparable · −3/4') : 'detGram3 = −3/4', 'c-mg');
      if (!tiny) N('wall', off(probeAt(S_WALL), 44, 0), 'detGram3 = 0', 'c-ik');
      N('pillow', off(gw(-0.2, -0.6, 0.95), 0, 18), lens ? L('可制备的态', 'preparable states') : L('格拉姆枕', 'Gram pillow'), 'c-vi');
      N('ts', off(bellPt(2 * Math.SQRT2), 66, 0), lens ? 'Tsirelson 2√2' : '2√2 · bell² = 8', 'c-cy');
      N('pr', off(bellPt(4), 0, 16), lens ? 'PR · 4' : '4 · 16 > 8', 'c-mg');
      if (!tiny) N('lhv', off(bellPt(2), -26, 0), '2', 'c-ik');
      N('eps', off(cellPt(0, 0, -0.5, 0), -22, 12), 'ε<sub>self</sub>', 'c-ik');
      N('esc', off(cellPt(4, 1.5, 0, 0.5), 0, -14), L('翻转的对角', 'flipped diagonal'), 'c-mg');
      if (!g.st && !tiny) N('probe', off(probeAt(g.s), -40, 0), `s ${approx(g.s, 2)}`, g.legal ? 'c-cy' : 'c-mg');
    }
    if (s === 'fill') {
      const g = m.fill,
        b = g.best;
      N('seed', offOut(scale(ptF(E1), 1.01), C0, 20), 'e₁', 'c-vi');
      N('target', offOut(scale(TF, 1.01), C0, 24), '[0:3:4:12]', 'c-ik');
      if (b.node.word.length) N('best', offOut(scale(b.node.f, 1.01), C0, 30, [0, -8]), tiny ? `cos ${fstr(b.cos)}` : `${ptStr(b.node.pt)} · cos = ${fstr(b.cos)}`, 'c-cy');
      if (!tiny) N('p13', offOut(scale(rot(ptF(E1), AX13.axis, 0.5 * AX13.angle), 1.02), C0, 22), 'p = 13', 'c-ik');
      N('gap', offOut(capAt(TF, b.gap, 1.01)(1, 0.6), C0, 18), lens ? L(`误差 ${degText(b.gap)}`, `error ${degText(b.gap)}`) : degText(b.gap), 'c-mg');
    }
    if (s === 'cage') {
      const g = m.cage,
        b = g.best;
      N('seed', offOut(scale(ptF(g.set.seed), 1.01), C0, 20), seedName(g.seed), 'c-vi');
      N('target', offOut(scale(TF, 1.01), C0, 24), '[0:3:4:12]', 'c-ik');
      N('gap', offOut(capAt(TF, b.gap, 1.01)(1, 0.6), C0, 18), degText(b.gap), 'c-mg');
      N('count', off(add(GCOL, [0, 0, HG]), 0, 18), tiny ? '24' : '24 = 1 + 3 + 6 + 6 + 8', 'c-vi');
      if (!tiny) N('gauge', off(gaugePt(0), 0, -16), 'L', 'c-ik');
    }
    if (s === 'collapse') {
      const g = m.collapse;
      if (g.mode === 'transverse') {
        N('ring', off(circlePt(0.9, 1.02), 0, 18), lens ? L('单轴相位', 'one-axis phase') : 'x = 0 · detGram3 = 0', 'c-cy');
        N('axis', off([1.45, 0, 0], 16, 10), 'u × u = 0', 'c-ik');
        N('pole', offOut([1.01, 0, 0], C0, 26, [0, -14]), lens ? L('够不着', 'unreachable') : L('x > 0 · 无节点', 'x > 0 · no node'), 'c-mg');
        N('target', offOut(scale(TF, 1.02), C0, 24), '[0:3:4:12]', 'c-ik');
        if (!tiny) N('floor', off(scale(unit(lerp3(TF, T_FOOT, 0.5)), 1.03), 40, 0), '≥ arcsin(3/13)', 'c-mg');
      } else {
        const sp = g.spin,
          S = R_WAIST * sp.R,
          profile = apR(S),
          open = sp.dphi !== null;
        N('gamma', spindlePoint(profile, 0.25), 'γ', 'c-cy', 0, -16);
        if (open) N('partner', spindlePoint(profile, 0.75, -1), 'γ*', 'c-mg', 0, 16);
        N('R', spindlePoint(profile, 0.5), sp.st ? `R = ${fstr(sp.st.R)}` : `R ${spindleApprox(sp.R, 3)}`, 'c-cy', 30, -12);
        if (!open || S > SPINDLE_MESH_CUTOFF)
          N('body', spindlePoint(profile, 0.15, -1), open ? (sp.st ? `ℬ<sub>Ω</sub>(${fstr(sp.st.nu)})` : 'ℬ<sub>Ω</sub>(ν)') : L('一条路径 · Ṽ = 0', 'one path · Ṽ = 0'), 'c-vi', 0, 18);
        if (!tiny) N('phase', [0.62 * SB4, 0, 0], open ? `ΔΦ ${spindleApprox(sp.dphi, 3)}` : L('ΔΦ 无定义', 'ΔΦ undefined'), 'c-ik', 0, -44);
      }
    }
    if (s === 'bridge') {
      const g = m.bridge,
        hs = [...g.g, g.back];
      for (let i = 0; i < 6; i++) N('v' + i, offOut(nodeAt(i, g.g[i]), HUB, 20, [0, 6]), `v${'₁₂₃₄₅₆'[i]}`, g.locked[i] ? 'c-cy' : 'c-mg');
      N('hub', off(HUB, 0, -16), 'H', 'c-vi');
      const mid = [RR * 1.02 * cs(betaAt(BRIDGE + 0.5)), RR * 1.02 * sn(betaAt(BRIDGE + 0.5)), ZB + HS * heightAt(hs, BRIDGE + 0.5)];
      const cls = g.intact ? 'c-cy' : 'c-mg';
      N('bridge', offOut(mid, HUB, 26, [0, -10]), `λ ${g.lambdaLabel}`, cls);
      if (!tiny || !g.intact) {
        const anchor = abs(g.back - g.g[0]) > 0.002
          ? offOut(nodeAt(6, (g.g[0] + g.back) / 2), HUB, 30)
          : offOut(nodeAt(0, g.g[0]), HUB, 34, [0, -14]);
        N('seam', anchor, `Σ e_λ ${g.defectLabel}`, cls);
      }
    }
  }
  /** A relation and its digits stay on one line; ‖ in the data face. */
  const kept = (html) => String(html).replace(/(?:&lt;|[=≈≥≤]) −?\d[\d./]*(?:e[+-]\d+)?/g, '<span class="nb">$&</span>').replace(/‖/g, '<span class="nm">$&</span>');
  const ACTS = {
    gram: ['下一站 ▸', 'Next station ▸'],
    fill: ['下一层 ▸', 'Next layer ▸'],
    cage: ['下一层 ▸', 'Next layer ▸'],
    collapse: ['下一站 ▸', 'Next station ▸'],
    bridge: ['下一个 λ ▸', 'Next λ ▸']
  };
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems(m)
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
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
  const grow3 = ([x0, x1, y0, y1], d) => [x0 - d, x1 + d, y0 - d, y1 + d];
  const ball = (c, r) => [...range(12).map((k) => add(c, [r * cs((TAU * k) / 12), r * sn((TAU * k) / 12), 0])), ...range(12).map((k) => add(c, [r * cs((TAU * k) / 12), 0, r * sn((TAU * k) / 12)])), ...range(12).map((k) => add(c, [0, r * cs((TAU * k) / 12), r * sn((TAU * k) / 12)]))];
  /* each card's outline does not depend on its rail, so the picture keeps its place while the rail moves */
  const SIDE = {
    gram: () => {
      const C = range(8).map((i) => gw(i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1));
      return grow3(around([...C, bellPt(-0.3), bellPt(4.5), add(bellPt(4), scale(RG, 0.3)), cellPt(-0.6, -0.7), cellPt(-0.6, 3.7), cellPt(4.7, -0.7), cellPt(4.7, 3.7)]), 0.06);
    },
    fill: () => grow3(around(ball(C0, RS * 1.05)), 0.08),
    cage: () => grow3(around([...ball(C0, RS * 1.05), gaugePt(-0.3), gaugePt(5.4), add(GCOL, [0, 0, HG + 0.2]), add(GCOL, scale(RC, 0.25))]), 0.06),
    collapse: () => (state.mode === 'transverse' ? grow3(around([...ball(C0, RS * 1.05), [-1.45, 0, 0], [1.5, 0, 0]]), 0.06) : grow3(around([[-SB4 * 1.12, 0, 0], [SB4 * 1.12, 0, 0], ...range(12).map((k) => [0, R_WAIST * SB4 * 1.15 * cs((TAU * k) / 12), R_WAIST * SB4 * 1.15 * sn((TAU * k) / 12)])]), 0.12)),
    bridge: () => grow3(around([HUB, ...range(12).flatMap((k) => [ZB + HS * -1.6, ZB + HS * 4.6].map((z) => [RR * 1.05 * cs((TAU * k) / 12), RR * 1.05 * sn((TAU * k) / 12), z]))]), 0.06)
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
    const key = [state.scene, state.mode, state.lens, document.documentElement.dataset.lang, W, H, TRV.still].join();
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
      case 'gram':
        return probeAt(ms.gram.s);
      case 'fill': {
        const g = ms.fill,
          p = g.f ? unit(lerp3(FILL.best[g.k].node.f, FILL.best[g.k + 1].node.f, g.f)) : g.best.node.f;
        return scale(p, RS * 1.02);
      }
      case 'cage':
        return gaugePt(v);
      case 'collapse': {
        const g = ms.collapse;
        if (g.mode !== 'transverse') return spindlePoint(apR(R_WAIST * g.spin.R), 0.5);
        // the newest nodes sit at ±Lα on the circle: the handle takes the one that faces the viewer
        const a = circlePt(v * ALPHA, RS * 1.03),
          b = circlePt(-v * ALPHA, RS * 1.03);
        return dot(a, cam.D) >= dot(b, cam.D) ? a : b;
      }
      default: {
        const g = ms.bridge;
        return nodeAt(BRIDGE + 1, g.g[BRIDGE + 1]);
      }
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawGram(m, w.gram);
    drawFill(m, w.fill);
    drawCage(m, w.cage);
    drawCollapse(m, w.collapse);
    drawBridge(m, w.bridge);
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
  /** The share of the plot height the legend rows need above the highest mark. */
  function legendShare(cv, pad, rows) {
    const ih = Math.max(1, cv.clientHeight - pad[2] - pad[3]),
      need = 9 + ROW * (rows - 1) + 22;
    return clamp(need / ih, 0.3, 0.75);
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
  /** One strip plot: the legend items, the ranges and the drawing; a log axis keeps the legend's share in log units. */
  function strip(cv, items, x, lo, hi, axesOpt, draw, logY = false) {
    const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12),
      share = legendShare(cv, PAD, rows.length),
      top = logY ? 10 ** (Math.log10(lo) + (Math.log10(hi) - Math.log10(lo)) / (1 - share)) : lo + (hi - lo) / (1 - share);
    const g = kit.plot(cv, { x, y: [lo, top], pad: PAD, logY });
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
    if (s === 'gram') {
      const g0 = m.gram;
      $('plotTitle').innerHTML = kept(L('探针路径上的 detGram3 = 1/4 + s/2 − s²/2：s < s* = (1 − √3)/2 时变负，账本落到墙外', 'detGram3 = 1/4 + s/2 − s²/2 along the probe: negative for s < s* = (1 − √3)/2, where the ledger falls outside the wall'));
      $('plotMeta').innerHTML = kept(g0.st ? `detGram3 = ${fstr(g0.st.det)}` : `detGram3 ${approx(g0.det, 4)}`);
      strip(cv, [[P.cyan, L('墙内 ≥ 0', 'inside ≥ 0')], [P.magenta, L('墙外 < 0', 'outside < 0')], [P.ink, 's*', 'dash'], NOW], [-1.08, 1.08], -0.85, 0.45, { xTicks: narrow ? [[-1, '−1'], [0, '0'], [1, '1']] : [[-1, '−1'], [-0.5, '−1/2'], [0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[-0.75, '−3/4'], [0, '0'], [0.25, '1/4']] }, (g) => {
        g.hline(0, P.ink, { width: 1.2, alpha: 0.8 });
        g.vline(S_WALL, P.ink, { width: 1.2, dash: [4, 3] });
        g.line(sample(80, (t) => { const x = lerp(S_WALL, 1.08, t); return [x, detF(x)]; }), P.cyan, { width: 2 });
        g.line(sample(80, (t) => { const x = lerp(-1.08, S_WALL, t); return [x, detF(x)]; }), P.magenta, { width: 2 });
        G1.forEach((st) => g.dot(fval(st.s), fval(st.det), st.legal ? P.cyan : P.magenta, 3.6));
        nowMark(g, g0.s, g0.det);
      });
    } else if (s === 'fill') {
      const g0 = m.fill;
      $('plotTitle').innerHTML = kept(L('各整数词长上限下，从 e₁ 出发的最小角距。p = 5 逐层逼近，p = 2 从 L = 1 起保持 arccos(12/13) ≈ 22.62°', 'Minimum angle to the target from e₁ at each integer word-length cap. The p = 5 words close in layer by layer. The p = 2 cage stays at arccos(12/13) ≈ 22.62° from L = 1 on.'));
      $('plotMeta').innerHTML = kept(g0.st != null ? `cos = ${fstr(g0.best.cos)}` : `L ${approx(g0.v, 2)}`);
      strip(cv, [[P.cyan, 'p = 5'], [P.ink, L('p = 2 笼', 'p = 2 cage'), 'dash'], NOW], [-0.15, 3.15], 0, 82, { xTicks: [[0, '0'], [1, '1'], [2, '2'], [3, '3']], yTicks: [[0, '0°'], [22.62, '22.6°'], [45, '45°'], [76.66, '76.7°']] }, (g) => {
        const cage = CAGE.e1.best.slice(0, 4).map((b, k) => [k, b.gap / DEG]);
        g.line(cage, P.ink, { width: 1.4, dash: [5, 4] });
        const pts = FILL.best.map((b, k) => [k, b.gap / DEG]);
        g.line(pts, P.cyan, { width: 2 });
        pts.forEach(([x, y]) => g.dot(x, y, P.cyan, 3.6));
        nowMark(g, g0.v, g0.best.gap / DEG);
      });
    } else if (s === 'cage') {
      const g0 = m.cage;
      $('plotTitle').innerHTML = kept(L('各整数词长上限的转动数（对数轴）。p = 2 停在 24，p = 5 按 (3·5^L − 1)/2 增长。两站之间的读图标记取插值。', 'Rotation counts at integer word-length caps (log axis). The p = 2 count stops at 24 and p = 5 grows as (3·5^L − 1)/2. The current marker interpolates between stations.'));
      $('plotMeta').innerHTML = kept(g0.st != null ? `${g0.rots} ≤ 24` : `L ${approx(g0.v, 2)}`);
      strip(
        cv,
        [[P.violet, 'p = 2'], [P.cyan, 'p = 5'], [P.ink, '24', 'dash'], NOW],
        [-0.2, 5.2],
        0.8,
        5000,
        { xTicks: range(6).map((k) => [k, String(k)]), yTicks: [[1, '1'], [24, '24'], [187, '187'], [4687, '4687']] },
        (g) => {
          g.hline(24, P.ink, { width: 1.2, dash: [5, 4] });
          const free = CAGE_INFO.free.map((n, k) => [k, Number(n)]);
          g.line(free, P.cyan, { width: 1.8 });
          free.forEach(([x, y]) => g.dot(x, y, P.cyan, 3));
          const cage = g0.set.rotCount.map((n, k) => [k, n]);
          g.line(cage, P.violet, { width: 2 });
          cage.forEach(([x, y]) => g.dot(x, y, P.violet, 3.4));
          nowMark(g, g0.v, g0.f ? lerp(g0.set.rotCount[g0.k], g0.set.rotCount[g0.k + 1], g0.f) : g0.rots);
        },
        true
      );
    } else if (s === 'collapse') {
      const g0 = m.collapse;
      if (g0.mode === 'transverse') {
        $('plotTitle').innerHTML = kept(L('只用同轴旋子：离目标的间隙随 L 下降，但永远在 arcsin(3/13) ≈ 13.34° 之上', 'Co-axial rotors only: the gap to the target falls with L but stays above arcsin(3/13) ≈ 13.34°'));
        $('plotMeta').innerHTML = kept(g0.st != null ? `cos = ${fstr(g0.ring.best.cos)}` : `L ${approx(g0.v, 2)}`);
        strip(cv, [[P.magenta, L('同轴的间隙', 'co-axial gap')], [P.ink, 'arcsin(3/13)', 'dash'], NOW], [-0.15, 4.15], 0, 26, { xTicks: range(5).map((k) => [k, String(k)]), yTicks: [[0, '0°'], [13.34, '13.3°'], [22.62, '22.6°']] }, (g) => {
          g.hline(RING_INFO.floor / DEG, P.ink, { width: 1.4, dash: [5, 4] });
          const pts = RING.best.map((b, k) => [k, b.gap / DEG]);
          g.line(pts, P.magenta, { width: 2 });
          pts.forEach(([x, y]) => g.dot(x, y, P.magenta, 3.4));
          nowMark(g, g0.v, g0.ring.best.gap / DEG);
        });
      } else {
        const sp = g0.spin;
        $('plotTitle').innerHTML = kept(L('伙伴并入 γ 时，归一化腰半径 R、立方体积代理量 Ṽ = R³ 和 detGram3 = R²/4 在 ν = 0 一起归零', 'The normalized waist radius R, cubic volume proxy Ṽ = R³ and detGram3 = R²/4 vanish when the partner merges into γ at ν = 0'));
        $('plotMeta').innerHTML = kept(sp.st ? `R = ${fstr(sp.st.R)}` : `R ${spindleApprox(sp.R, 3)}`);
        strip(cv, [[P.cyan, 'R'], [P.violet, 'Ṽ = R³'], [P.magenta, 'detGram3'], NOW], [0, 1], 0, 1.04, { xTicks: narrow ? [[0, '0'], [0.5, '1/2'], [1, '1']] : SPINDLE.map((st) => [fval(st.nu), fstr(st.nu)]), yTicks: [[0, '0'], [0.25, '1/4'], [1, '1']] }, (g) => {
          g.line(sample(100, (t) => [t, RF(t)]), P.cyan, { width: 2 });
          g.line(sample(100, (t) => [t, RF(t) ** 3]), P.violet, { width: 2 });
          g.line(sample(100, (t) => [t, RF(t) ** 2 / 4]), P.magenta, { width: 2 });
          SPINDLE.forEach((st) => g.dot(fval(st.nu), fval(st.gram), P.magenta, 3));
          nowMark(g, sp.nu, sp.R);
        });
      }
    } else {
      const g0 = m.bridge;
      $('plotTitle').innerHTML = kept(L('闭链和 Σ e_λ = 3(1 − λ)：只有桥弧完整（λ = 1）时为 0', 'The loop sum Σ e_λ = 3(1 − λ): zero only with the bridge arc whole (λ = 1)'));
      $('plotMeta').innerHTML = kept(`Σ e_λ ${g0.defectLabel}`);
      strip(cv, [[P.magenta, 'Σ e_λ'], [P.cyan, L('完整 λ = 1', 'whole λ = 1'), 'dot'], NOW], [-0.05, 1.05], 0, 3.2, { xTicks: LAM.map((l) => [fval(l), fstr(l)]), yTicks: [[0, '0'], [1.5, '3/2'], [3, '3']] }, (g) => {
        g.hline(0, P.ink, { width: 1.1, alpha: 0.7 });
        g.line(sample(40, (t) => [t, 3 * (1 - t)]), P.magenta, { width: 2 });
        BR.forEach((st) => g.dot(fval(st.lam), fval(st.loop), st.locked === 6 ? P.cyan : P.magenta, st.locked === 6 ? 4.4 : 3.4));
        nowMark(g, g0.lam, g0.loop);
      });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'gram':
        return L('detGram3 = 1 + 2B − (κ₁₂ + κ₂₃ + κ₃₁) 是相关矩阵的行列式；它非负恰好等于三个向量存在（格拉姆可实现）。正交三元组的三个 κ 配 B = 1/4 在墙内，配 B = −1/4 在墙外：只看两两重叠，分不出能造与不能造。', 'detGram3 = 1 + 2B − (κ₁₂ + κ₂₃ + κ₃₁) is the determinant of the correlation matrix; it is nonnegative exactly when three vectors exist (Gram realizability). The three κ of the orthogonal triad with B = 1/4 lie inside the wall and with B = −1/4 outside: the pairwise overlaps alone cannot tell what can be made from what cannot.');
      case 'fill':
        return L('L = 0 只有一个空词。整数 L ≥ 1 时，恰长 L 的约化词有 6·5^(L − 1) 个。在卡中 L = 0 至 3 的整数站，长度不超过 L 的词给出 (3·5^L − 1)/2 个射影转动。从 e₁ 出发有 5^L 个不同的球面点，最简分母都是 5 的幂。绕 x 轴的字母固定 e₁。', 'At L = 0 there is one empty word. At integer L ≥ 1 there are 6·5^(L − 1) reduced words of length exactly L. At the displayed integer stations L = 0 to 3, words of length at most L give (3·5^L − 1)/2 projective rotations. From e₁ they reach 5^L distinct sphere points, with powers of 5 as their least denominators. The letters about the x axis fix e₁.');
      case 'cage':
        return L('词长不限时，四分之一转生成八面体的 24 个转动：恒等转动 1 个，绕连接相对顶点的坐标轴转 180° 的 3 个、转 ±90° 的 6 个，绕连接相对棱中点的轴转 180° 的 6 个，绕连接相对三角面中心的轴转 ±120° 的 8 个。其中 12 个是赫维茨核，其余 12 个由 1 + i 左乘核中的元素得到。', 'At unrestricted word length, the quarter turns generate the 24 rotations of the octahedron: the identity, 3 half turns and 6 quarter turns about the coordinate axes joining opposite vertices, 6 half turns about axes through opposite edge midpoints, and 8 turns of ±120° about axes through the centers of opposite triangular faces. The Hurwitz core contains 12 of these rotations. The other 12 are obtained by left multiplication by 1 + i.');
      case 'collapse':
        return state.mode === 'transverse'
          ? L('同一根轴上的旋子彼此对易，它们的词只是绕 x 轴的转动 kα（cos α = −3/5）；所以节点留在 x = 0 上，三个节点的行列式为 0，detGram3 = 0。', 'Rotors about one axis commute, and their words are only the turns kα about x (cos α = −3/5); so the nodes stay on x = 0, any three have determinant 0 and detGram3 = 0.')
          : L('ν = p/q 时 R = 2pq/(p² + q²)，月牙 detGram3 = κ · spread = R²/4；ν = 1 时为 1/4，正是正交三元组的格拉姆超额。', 'For ν = p/q, R = 2pq/(p² + q²) and the lune has detGram3 = κ · spread = R²/4; at ν = 1 it is 1/4, the Gram excess of the orthogonal triad.');
      default:
        return L('未修改的梯度 d₀f 沿任何闭链求和为 0。e_λ 只把桥弧 v₃ → v₄ 上的边差 −3 乘以 λ，反向边取相反数。闭链和 Σ e_λ = 3(1 − λ)，等于桥面 (H, v₃, v₄) 上的 d₁e_λ。λ < 1 时，非零闭链和排除了任何生成 e_λ 的节点势。d₂(d₁e_λ) 仍处处为 0，从中心 H 取锥可重建面值。', 'The unmodified gradient d₀f sums to 0 around every closed chain. The cochain e_λ scales the edge difference −3 on the bridge v₃ → v₄ by λ, with the opposite sign on the reverse edge. The loop sum Σ e_λ = 3(1 − λ) equals d₁e_λ on the bridge face (H, v₃, v₄). For λ < 1, the nonzero loop sum rules out any vertex potential with gradient e_λ. The cone from H still recovers the face values because d₂(d₁e_λ) vanishes everywhere.');
    }
  }
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      gg = m.gram,
      gf = m.fill,
      gc = m.cage,
      go = m.collapse,
      gb = m.bridge;
    const key = {
      gram: gg.st ? `detGram3 = ${fstr(gg.st.det)} ${gg.st.legal ? '≥' : '<'} 0` : `detGram3 ${approx(gg.det, 4)}`,
      fill: gf.st != null ? L(`${gf.rots} 个转动 · 余弦 ${fstr(gf.best.cos)}`, `${gf.rots} rotations · cosine ${fstr(gf.best.cos)}`) : `L ${approx(gf.v, 2)}`,
      cage: gc.st != null ? L(`${gc.rots} 个转动 ≤ 24`, `${gc.rots} rotations ≤ 24`) : `L ${approx(gc.v, 2)}`,
      collapse: go.mode === 'transverse' ? (go.st != null ? `detGram3 = 0 · ${nodeCount(go.ring.nodes)}` : `L ${approx(go.v, 2)}`) : go.spin.st ? `detGram3 = R²/4 = ${fstr(go.spin.st.gram)}` : `detGram3 ${spindleApprox(go.spin.gram, 4)}`,
      bridge: `Σ e_λ ${gb.defectLabel}`
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roGram', gg.st ? `s = ${fstr(gg.st.s)} · 1/2, 1/4, ${fstr(gg.st.k31)} · B = ${fstr(gg.st.B)} · detGram3 = ${fstr(gg.st.det)} · 2√2` : `s ${approx(gg.s, 3)} · 1/2, 1/4, ${fix(gg.k31, 3)} · B ${approx(gg.B, 3)} · detGram3 ${approx(gg.det, 4)} · 2√2`);
    put('roFill', `L = ${gf.k} · ${gf.rots} · ${gf.nodes} · ${ptStr(gf.best.node.pt)} · ${fstr(gf.best.cos)}` + (gf.next ? L(` · 转动中 ${gf.next}`, ` · ${gf.next} in transit`) : ''));
    put('roCage', `L = ${gc.k} · ${seedName(gc.seed)} · ${gc.rots} · ${gc.nodes} · ${fstr(gc.best.cos)}` + (gc.next ? L(` · 转动中 ${gc.next}`, ` · ${gc.next} in transit`) : ''));
    put(
      'roCollapse',
      go.mode === 'transverse'
        ? `${L('缺横向', 'no transverse')} · ${go.st != null ? `L = ${go.k}` : `L ${approx(go.v, 2)}`} · ${nodeCount(go.ring.nodes)} · detGram3 = 0`
        : `${L('共轭模式', 'conjugate mode')} · ${go.spin.st ? `ν = ${fstr(go.spin.st.nu)} · R = ${fstr(go.spin.st.R)} · ${fstr(go.spin.st.gram)}` : `ν ${spindleApprox(go.spin.nu, 3)} · R ${spindleApprox(go.spin.R, 4)} · ${spindleApprox(go.spin.gram, 4)}`}`
    );
    const locked = gb.st ? gb.st.locked : gb.locked.filter(Boolean).length;
    put('roBridge', `λ ${gb.lambdaLabel} · Σ e_λ ${gb.defectLabel} · ${locked}/6 · d₁e_λ ${gb.defectLabel}`);
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      gram: ['detGram3', gg.st ? fstr(gg.st.det) : fix(gg.det, 3)],
      fill: ['cos', fstr(gf.best.cos)],
      cage: [L('转动', 'turns'), String(gc.rots)],
      collapse: go.mode === 'transverse' ? ['detGram3', '0'] : ['R', go.spin.st ? fstr(go.spin.st.R) : spindleDecimal(go.spin.R, 3)]
    }[s];
    const exactPill = { gram: !!gg.st, fill: true, cage: true, collapse: go.mode === 'transverse' || !!go.spin.st }[s];
    put('keyPill', s === 'bridge' ? `Σ e_λ <strong>${gb.defectLabel}</strong>` : `${pillKey[0]} <strong>${(exactPill ? '' : '≈ ') + pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = kept({
      gram: 'detGram3 = 1 + 2B − (κ₁₂ + κ₂₃ + κ₃₁) ≥ 0 · bell² = 8 · diag ∉ range g',
      fill: L('整数 L · κ(g) = 1/5 · 约化词（≤ L）= (3·5^L − 1)/2 · e₁ 的球面端点 = 5^L', 'integer L · κ(g) = 1/5 · reduced words (≤ L) = (3·5^L − 1)/2 · e₁ sphere endpoints = 5^L'),
      cage: '24 = 1 + 3 + 6 + 6 + 8 · ‖u.doubled‖² = 4',
      collapse: state.mode === 'transverse' ? 'u × u = 0 ⇒ detGram3 = 0 · gap ≥ arcsin(3/13)' : 'R = 2ν/(1 + ν²) · detGram3 = κ · spread = R²/4',
      bridge: 'Σ e_λ = 3(1 − λ) · [y, x, x] = ‖x‖² y = 5y · d₂F = 0 ⇔ ∃e (F = d₁e)'
    }[s]);
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    sChips.set(gg.st ? String(gg.k) : null, true);
    fillChips.set(gf.st != null ? String(gf.k) : null, true);
    cageChips.set(gc.st != null ? String(gc.k) : null, true);
    seedChips.set(state.seed, true);
    modeChips.set(state.mode, true);
    trChips.set(state.mode === 'transverse' && go.st != null ? String(go.k) : null, true);
    cjChips.set(state.mode === 'conjugate' && go.st != null ? String(go.k) : null, true);
    bridgeChips.set(gb.st ? String(gb.k) : null, true);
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
  const playButtons = [$('play'), $('playBtn')];
  let stopAt = null,
    exactPlayStart = null,
    exactWasPlaying = false;
  const rail = () => RAILS[state.scene];
  /** The first station strictly in the chosen direction, bounded by the rail ends. */
  function adjacentStation(t, direction, max) {
    const next = direction > 0 ? Math.floor(t) + 1 : Math.ceil(t) - 1;
    return clamp(next, 0, max);
  }
  function settled(v) {
    if (strictRail(state.scene, state.mode)) return v;
    const back = Math.round(v);
    return abs(v - back) < TINY ? back : v;
  }
  /** The rail label: an exact station, or the rounded value between two stations (never a bare ellipsis). */
  function railLabel(scene, v) {
    const { k, f } = split(v, RAILS[scene].max);
    const at = { ...state.at, [scene]: v },
      m = compute({ ...state, at });
    switch (scene) {
      case 'gram':
        return f > 0 ? `s ${approx(m.gram.s, 2)}` : `s = ${fstr(S_ST[k])}`;
      case 'fill':
      case 'cage':
        return f > 0 ? `L ${approx(v, 2)}` : `L = ${k}`;
      case 'collapse':
        if (state.mode === 'transverse') return f > 0 ? `L ${approx(v, 2)}` : `L = ${k}`;
        return m.collapse.spin.st ? `ν = ${fstr(m.collapse.spin.st.nu)}` : `ν ${spindleApprox(m.collapse.spin.nu, 3)}`;
      default:
        return `λ ${m.bridge.lambdaLabel}`;
    }
  }
  const clockOpts = {
    range: $('now'),
    speeds: $('speedChips'),
    label: $('tau'),
    keys: false,
    loop: false,
    rate: RAILS.gram.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: RAILS.gram.max,
    t: STILL.gram,
    format: (t) => railLabel(state.scene, settled(t)),
    onChange: (t, c) => {
      const strict = strictRail(state.scene, state.mode);
      if (strict) {
        let exact = t;
        const previous = state.at[state.scene];
        if (exactPlayStart != null) {
          exact = exactPlayStart;
          exactPlayStart = null;
        } else if (TRV.reduceMotion && exactWasPlaying && t > previous) {
          // Correct a reduced-motion tick before the shared clock either schedules the next frame or stops.
          exact = adjacentStation(previous, 1, c.max);
          c.playing = exact < c.max;
        }
        if (exact !== t) c.set(exact, true);
        t = exact;
      }
      exactWasPlaying = strict && c.playing;
      for (const button of playButtons) {
        button.textContent = c.playing ? '❚❚' : button.id === 'play' ? '▶' : '▷';
        button.setAttribute('aria-pressed', String(c.playing));
      }
      // The bridge and conjugate rails keep values immediately beside a station.
      state.at[state.scene] = settled(t);
      // a card plays from its start up to its still and parks there; a step button plays one step
      if (stopAt != null && c.playing && t >= (strict ? stopAt : stopAt - TINY)) {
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
    $('now').step = state.scene === 'bridge' ? 'any' : '0.01';
    const at = Math.min(state.at[state.scene], r.max);
    clock.setMax(r.max, true);
    clock.set(at, true);
    state.at[state.scene] = at;
  }
  function playRail() {
    // The shared clock restarts near its end. On strict rails only the endpoint restarts.
    if (strictRail(state.scene, state.mode) && !clock.playing) exactPlayStart = clock.t === clock.max ? 0 : clock.t;
    clock.play();
  }
  function toggleRail() {
    stopBootPlay();
    if (clock.playing) clock.pause();
    else playRail();
  }
  function seekRail(key) {
    clock.pause();
    if (key === 'Home') clock.set(0);
    else if (key === 'End') clock.set(clock.max);
    else if (strictRail(state.scene, state.mode)) clock.set(adjacentStation(clock.t, RAIL_KEYS[key], clock.max));
    else clock.stepBy(RAIL_KEYS[key]);
  }
  // The focused rail adds vertical arrows and PageUp/PageDown to the document shortcuts.
  const RAIL_KEYS = { ArrowRight: 1, ArrowUp: 1, PageUp: 1, ArrowLeft: -1, ArrowDown: -1, PageDown: -1, Home: 0, End: 0 };
  $('now').addEventListener('keydown', (ev) => {
    if (!(ev.key in RAIL_KEYS) || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    ev.preventDefault();
    stopBootPlay();
    seekRail(ev.key);
  });
  kit.keys({
    ' ': toggleRail,
    ArrowRight: () => seekRail('ArrowRight'),
    ArrowLeft: () => seekRail('ArrowLeft'),
    Home: () => seekRail('Home'),
    End: () => seekRail('End')
  });
  for (const button of playButtons) button.addEventListener('click', toggleRail);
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
          playRail();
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
  $('now').addEventListener('input', () => {
    stopBootPlay();
    exactWasPlaying = false;
  }, true);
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
  const normSeed = (v) => (SEEDS.includes(String(v)) ? String(v) : String(v).startsWith('g') || String(v).includes('236') ? 'g236' : 'e1');
  const normMode = (v) => (MODES.includes(String(v)) ? String(v) : String(v).startsWith('c') || v === 'b' ? 'conjugate' : 'transverse');
  /** The missing-arc mode of card 4: the camera turns to the object of the mode. */
  function setMode(mode) {
    const next = normMode(mode);
    if (next === state.mode) return;
    state.mode = next;
    if (state.scene === 'collapse') clock.set(clock.t, true);
    aim(600);
  }
  const sChips = kit.chips($('sChips'), 's', (v) => steer('gram', () => clock.set(stationIn('gram', v))));
  const fillChips = kit.chips($('fillChips'), 'fl', (v) => steer('fill', () => clock.set(stationIn('fill', v))));
  const cageChips = kit.chips($('cageChips'), 'cl', (v) => steer('cage', () => clock.set(stationIn('cage', v))));
  const seedChips = kit.chips($('seedChips'), 'seed', (v) => steer('cage', () => (state.seed = normSeed(v))));
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => steer('collapse', () => setMode(v)));
  const trChips = kit.chips($('trChips'), 'tr', (v) =>
    steer('collapse', () => {
      setMode('transverse');
      clock.set(stationIn('collapse', v));
    })
  );
  const cjChips = kit.chips($('cjChips'), 'cj', (v) =>
    steer('collapse', () => {
      setMode('conjugate');
      clock.set(stationIn('collapse', v));
    })
  );
  const bridgeChips = kit.chips($('bridgeChips'), 'br', (v) => steer('bridge', () => clock.set(stationIn('bridge', v))));
  /** One step forward on the rail of the card, from the start again once the rail has ended. */
  function nextStep() {
    stopBootPlay();
    clock.pause();
    if (strictRail(state.scene, state.mode)) {
      if (clock.t === clock.max) clock.set(0);
      stopAt = adjacentStation(clock.t, 1, clock.max);
    } else {
      const k = Math.floor(state.at[state.scene] + TINY),
        end = rail().max;
      if (k >= end) clock.set(0);
      stopAt = (k >= end ? 0 : k) + 1;
    }
    playRail();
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
    if (p.seed) state.seed = p.seed;
    if (p.mode) state.mode = p.mode;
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
      playRail();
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
      two = (shortNotes() ? n.fig : n.long).map(kept);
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
    seekRail(ev.key);
  };

  /* ---------- the NUM box and the numbers of the drawer: computed once, when the page opens ---------- */
  function benchmarks() {
    return {
      probe: G1.map((st) => fstr(st.det)),
      closed: G1.filter((st) => st.closedOk).length,
      bLedger: G1.filter((st) => st.ledgerOk).length,
      pivots: G1.map((st) => st.pivots.map(fstr)),
      pivotOk: G1.filter((st) => st.pivotOk).length,
      legal: G1.filter((st) => st.legal).length,
      wall: S_WALL,
      triads: QTRIADS.map((t) => ({ s: fstr(t.s), gram: fstr(t.gram), ok: t.ok })),
      ortho: fstr(GRAM_ORTHO),
      bellSq: fstr(BELL_SQ[0]),
      bellOk: BELL_OK,
      lhv: LHV_MAX,
      zzxx: ZZXX.eig,
      tsirelson: Math.SQRT2 * ZZXX.top,
      diag: DIAG,
      mismatches: ESCAPE.mismatches,
      inRange: ESCAPE.inRange,
      words: FILL.rotCount,
      free: CAGE_INFO.free.slice(0, 4).map(Number),
      nodes: FILL.nodeCount,
      gaps: FILL.best.map((b) => fstr(b.cos)),
      gapDeg: FILL.best.map((b) => b.gap / DEG),
      bestNodes: FILL.best.map((b) => ptStr(b.node.pt)),
      bestWords: FILL.best.map((b) => wordText(b.node.word)),
      pathDev: PATH_DEV,
      norm5: NORM5,
      traces: TRACE.rep.slice(1).map(fstr),
      traceOk: TRACE.ok && TRACE.tableOk,
      traceDev: TRACE.dev,
      margin: fstr(MARGIN),
      unwind: { words: UNWIND.words, one: UNWIND.one, order: UNWIND.order, psiXY: UNWIND.psiXY.map(String), psiYX: UNWIND.psiYX.map(String) },
      fractran: FRACTRAN,
      ledger: { fives: LEDGER.fives, total: LEDGER.total, hits: LEDGER.hits, target: LEDGER.target, p13: LEDGER.p13 },
      cage: CAGE.e1.rotCount,
      classes: CAGE_INFO.classes,
      coreUnit: CAGE_INFO.coreUnit,
      coreIn: CAGE_INFO.coreIn,
      cosetOk: CAGE_INFO.cosetOk,
      orbits: { e1: CAGE.e1.nodeCount, g236: CAGE.g236.nodeCount },
      cageGaps: { e1: fstr(CAGE.e1.best[5].cos), g236: fstr(CAGE.g236.best[5].cos) },
      ring: { nodes: RING.nodeCount, onCircle: RING_INFO.onCircle, triples: RING_INFO.triples, flat: RING_INFO.flat, quatFlat: RING_INFO.quatFlat, axisCross: RING_INFO.axisCross, under: RING_INFO.under, gaps: RING.best.map((b) => fstr(b.cos)), floor: RING_INFO.floor },
      doubling: { pairs: RING_INFO.doubling, zero: RING_INFO.doublingOk },
      spindle: SPINDLE.map((s) => ({ nu: fstr(s.nu), R: fstr(s.R), V: fstr(s.V), gram: fstr(s.gram), ok: s.ok })),
      loop: BR.map((b) => fstr(b.loop)),
      locked: BR.map((b) => b.locked),
      faces: BR.map((b) => b.faces),
      d2bad: BR.map((b) => b.d2bad),
      coneBad: BR.map((b) => b.coneBad),
      triples: BR[0].triples,
      quads: BR[0].quads,
      absorb: ABSORB.filter(Boolean).length
    };
  }
  const BENCH = benchmarks();
  const ledgerText = (l) => `{${Object.entries(l).map(([p, e]) => `${p} ↦ ${e}`).join(', ')}}`;
  const yes = (b, say) => (b ? say('成立', 'holds') : say('不成立', 'fails'));
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    probe: () => BENCH.probe.join(', '),
    chol: () => `${BENCH.legal}/5 (s = 1, 1/2, 0)`,
    quatTriads: () => BENCH.triads.map((t) => `s = ${t.s}: ${t.gram}`).join(L('；', '; ')),
    bell: () => `bell² = ${BENCH.bellSq}, LHV ≤ ${BENCH.lhv}`,
    diag: () => `${BENCH.mismatches}/4 ${L('处不同', 'mismatches')}, ${BENCH.inRange ? '∈' : '∉'} range g`,
    words: () => BENCH.words.join(', '),
    nodes: () => BENCH.nodes.join(', '),
    gaps: () => BENCH.gaps.join(', '),
    unwind: () => `${BENCH.unwind.one}/${BENCH.unwind.words}`,
    traces: () => BENCH.traces.join(', '),
    p13: () => `(2, 2, −1, 2) · e₁ = ${ptStr(P13)}`,
    cage: () => BENCH.cage.join(', '),
    classes: () => `${BENCH.classes.id} + ${BENCH.classes.vertex180} + ${BENCH.classes.quarter} + ${BENCH.classes.edge180} + ${BENCH.classes.third} = 24`,
    hurwitz: () => `${BENCH.coreUnit}/12, ${BENCH.coreIn}/12`,
    orbits: () => `e₁: ${BENCH.orbits.e1[5]}, (2, 3, 6)/7: ${BENCH.orbits.g236[5]}`,
    ring: () => `${BENCH.ring.onCircle}/${BENCH.ring.nodes[4]}, ${BENCH.ring.flat}/${BENCH.ring.triples}`,
    doubling: () => `${BENCH.doubling.zero}/${BENCH.doubling.pairs}`,
    spindle: () => BENCH.spindle.map((s) => s.gram).join(', '),
    loop: () => BENCH.loop.join(', '),
    locked: () => BENCH.locked.map((n) => `${n}/6`).join(', '),
    exact: () => `d₂F = 0: ${BENCH.d2bad.every((n) => n === 0) ? '5/5' : '—'}, ${L('锥', 'cone')} ${BENCH.coneBad.every((n) => n === 0) ? '5/5' : '—'}`,
    absorb: () => `[y, x, x] = [x, x, y] = 5y (${BENCH.absorb}/6)`
  };
  /** The text of the NUM box. */
  function numText(say) {
    const B = BENCH,
      list = (xs) => xs.join(say('、', ', ')),
      u = B.unwind,
      fr = B.fractran,
      c = B.classes,
      r = B.ring;
    return say(
      `打开页面时由脚本用整数与分数现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。卡 1：探针 s = 1、1/2、0、−1/2、−1 的 detGram3 依次为 ${list(B.probe)}，与 1/4 + s/2 − s²/2 相符 ${B.closed}/5，B² = κ₁₂κ₂₃κ₃₁ 成立 ${B.bLedger}/5；LDLᵀ 第三个主元等于 2·detGram3 ${B.pivotOk}/5，三个主元全非负 ${B.legal}/5；整四元数三元组 (1, pHalf, qHalf) 与 (1, pHalf, (0, 1, 1, 0)) 的 detGram3 依次为 ${B.triads.map((t) => t.gram).join(say('、', ' and '))}，κ 与 B 和探针在 s = 1、0 处相符 ${B.triads.filter((t) => t.ok).length}/2；在 ℚ(√2) 中 bell² = ${B.bellSq} ${yes(B.bellOk, say)}；十六个确定性 ±1 赋值的 CHSH 最大为 ${B.lhv}；Z ⊗ Z + X ⊗ X 的特征值为 ${list(B.zzxx.map((x) => fix(x, 0)))}，所以 CHSH 的最大期望是 2√2 ≈ ${fix(B.tsirelson, 6)}；4 × 4 表的翻转对角 (${B.diag.join(', ')}) 与每一行在对角处不同 ${B.mismatches}/4，${B.inRange ? '在' : '不在'}行集合中。卡 2：六个生成元范数 5、κ = 1/5 成立 ${B.norm5}/6；长度 ≤ 0、1、2、3 的词给出 ${list(B.words)} 个转动，与 (3·5^L − 1)/2 = ${list(B.free)} 相符，从 e₁ 出发的节点 ${list(B.nodes)} 个；最近节点 ${list(B.bestNodes)}，余弦 ${list(B.gaps)}；转动圆弧的终点与精确节点的最大偏差 ${B.pathDev.toExponential(1)}（浮点）；长度 1–3 的 ${u.words} 个词都恰有一个右门 conj(g) 使 q·conj(g) 的坐标全被 5 整除且就是末字母 ${u.one}/${u.words}，ψ<sub>XY</sub> = (${u.psiXY.join(', ')})、ψ<sub>YX</sub> = (${u.psiYX.join(', ')}) 的分辨 ${yes(u.order, say)}；FRACTRAN [1/5] 从 125 走 ${fr.run.join(' → ')}，在 1 停机后不变 ${yes(fr.stable, say)}；迹代表 ${list(B.traces)} 与 κ = 1/5 的偶切比雪夫值相符 ${yes(B.traceOk, say)}，与 sin((2n + 1)θ)/sin θ 的最大偏差 ${B.traceDev.toExponential(1)}（浮点）；20 − (−2/5)² = ${B.margin}；${B.ledger.fives}/${B.ledger.total} 个节点的分母只含素数 5，等于目标的节点 ${B.ledger.hits} 个，目标分母的账本为 ${ledgerText(B.ledger.target)}，(2, 2, −1, 2) 把 e₁ 送到目标 ${yes(B.ledger.p13, say)}。卡 3：在 L = 0 至 5，p = 2 的词依次给出 ${list(B.cage)} 个转动；按转角与转轴分类 ${c.id} + ${c.vertex180} + ${c.quarter} + ${c.edge180} + ${c.third} = 24；十二个赫维茨核代表模方为 4 ${B.coreUnit}/12、都在笼中 ${B.coreIn}/12，核与 (1 + i)·核合起来恰为笼 ${yes(B.cosetOk, say)}；从 e₁ 出发 ${list(B.orbits.e1)} 个节点，从 (2, 3, 6)/7 出发 ${list(B.orbits.g236)} 个；词长不限时，最近点的余弦分别为 ${B.cageGaps.e1}（e₁）和 ${B.cageGaps.g236}（(2, 3, 6)/7）。卡 4：同轴的词给出 ${list(r.nodes)} 个节点，在 x = 0 上 ${r.onCircle}/${r.nodes[4]}，三点行列式为 0 ${r.flat}/${r.triples}，对应四元数的 detGram3 = 0 ${r.quatFlat}/${r.triples}，两轴叉积的长度 ${fix(r.axisCross, 0)}；余弦 ${list(r.gaps)}，余弦平方都不超过 160/169 ${r.under}/${r.nodes[4]}；大圆倍增 detGram3(a, b, triad(b, a, b)) = 0 ${B.doubling.zero}/${B.doubling.pairs}；纺锤五站的 detGram3 = κ · spread = R²/4 依次为 ${list(B.spindle.map((s) => s.gram))}，相符 ${B.spindle.filter((s) => s.ok).length}/5。卡 5：五站的闭链和 Σ e_λ 为 ${list(B.loop)}，锁住的节点 ${list(B.locked.map((n) => n + '/6'))}；在中心与六个节点的全单纯形上，d₁e_λ 非零的三元组 ${list(B.faces)} 个（共 ${B.triples}），d₂(d₁e_λ) 非零的四元组 ${list(B.d2bad)} 个（共 ${B.quads}），从中心的锥重建面值不符 ${list(B.coneBad)} 处；环弧上 [y, x, x] = [x, x, y] = 5y，与 y 在同一条射影射线上（${B.absorb}/6 条）。数值演示，不是证明。`,
      `Computed in integers and fractions by the script when the page opens, single instances of the theorems and literature results above; it does not check their hypotheses. Card 1: detGram3 at the probe stations s = 1, 1/2, 0, −1/2 and −1 is ${list(B.probe)}, agreeing with 1/4 + s/2 − s²/2 at ${B.closed}/5, with B² = κ₁₂κ₂₃κ₃₁ at ${B.bLedger}/5; the third LDLᵀ pivot equals 2·detGram3 at ${B.pivotOk}/5 and all three pivots are nonnegative at ${B.legal}/5; the integer-quaternion triads (1, pHalf, qHalf) and (1, pHalf, (0, 1, 1, 0)) have detGram3 ${B.triads.map((t) => t.gram).join(' and ')}, with κ and B matching the probe at s = 1 and 0 for ${B.triads.filter((t) => t.ok).length}/2; in ℚ(√2), bell² = ${B.bellSq} ${yes(B.bellOk, say)}; the largest CHSH value of the sixteen deterministic ±1 assignments is ${B.lhv}; Z ⊗ Z + X ⊗ X has eigenvalues ${list(B.zzxx.map((x) => fix(x, 0)))}, so the largest CHSH expectation is 2√2 ≈ ${fix(B.tsirelson, 6)}; the flipped diagonal (${B.diag.join(', ')}) of the 4 × 4 table differs from each row on the diagonal at ${B.mismatches}/4 and is ${B.inRange ? '' : 'not '}a row. Card 2: the six generators have norm 5 and κ = 1/5 at ${B.norm5}/6; the words of length ≤ 0, 1, 2, 3 give ${list(B.words)} rotations, agreeing with (3·5^L − 1)/2 = ${list(B.free)}, and ${list(B.nodes)} nodes from e₁; the nearest nodes are ${list(B.bestNodes)} with cosines ${list(B.gaps)}; the turning arcs end on the exact nodes within ${B.pathDev.toExponential(1)} (floating point); each of the ${u.words} words of length 1 to 3 has exactly one right gate conj(g) for which every coordinate of q·conj(g) is divisible by 5, its last letter, at ${u.one}/${u.words}, and the separation of ψ<sub>XY</sub> = (${u.psiXY.join(', ')}) from ψ<sub>YX</sub> = (${u.psiYX.join(', ')}) ${yes(u.order, say)}; FRACTRAN [1/5] runs ${fr.run.join(' → ')} from 125 and stays at 1 after halting: ${yes(fr.stable, say)}; the trace representatives ${list(B.traces)} agree with the even Chebyshev values at κ = 1/5: ${yes(B.traceOk, say)}, and differ from sin((2n + 1)θ)/sin θ by at most ${B.traceDev.toExponential(1)} (floating point); 20 − (−2/5)² = ${B.margin}; ${B.ledger.fives}/${B.ledger.total} nodes have only the prime 5 in their denominators, ${B.ledger.hits} node equals the target, the target's denominator has the ledger ${ledgerText(B.ledger.target)}, and (2, 2, −1, 2) takes e₁ to the target: ${yes(B.ledger.p13, say)}. Card 3: across L = 0 to 5 the p = 2 words give ${list(B.cage)} rotations; by angle and axis ${c.id} + ${c.vertex180} + ${c.quarter} + ${c.edge180} + ${c.third} = 24; the twelve Hurwitz core representatives have squared norm 4 at ${B.coreUnit}/12 and lie in the cage at ${B.coreIn}/12, and the core with (1 + i)·core is exactly the cage: ${yes(B.cosetOk, say)}; ${list(B.orbits.e1)} nodes from e₁ and ${list(B.orbits.g236)} from (2, 3, 6)/7; at unrestricted word length the nearest points have cosines ${B.cageGaps.e1} (e₁) and ${B.cageGaps.g236} ((2, 3, 6)/7). Card 4: the co-axial words give ${list(r.nodes)} nodes, on x = 0 at ${r.onCircle}/${r.nodes[4]}, with a zero three-point determinant at ${r.flat}/${r.triples} triples and detGram3 = 0 of their quaternions at ${r.quatFlat}/${r.triples}; the cross product of the two axes has length ${fix(r.axisCross, 0)}; cosines ${list(r.gaps)}, every squared cosine at most 160/169 at ${r.under}/${r.nodes[4]}; great-circle doubling detGram3(a, b, triad(b, a, b)) = 0 at ${B.doubling.zero}/${B.doubling.pairs}; the spindle's detGram3 = κ · spread = R²/4 at the five stations is ${list(B.spindle.map((s) => s.gram))}, agreeing at ${B.spindle.filter((s) => s.ok).length}/5. Card 5: the loop sums Σ e_λ at the five stations are ${list(B.loop)}, the locked nodes ${list(B.locked.map((n) => n + '/6'))}; on the full simplex of the hub and the six nodes, d₁e_λ is nonzero on ${list(B.faces)} triples (of ${B.triples}), d₂(d₁e_λ) on ${list(B.d2bad)} quadruples (of ${B.quads}), and the cone from the hub rebuilds the face values with ${list(B.coneBad)} failures; on the ring arcs, [y, x, x] = [x, x, y] = 5y, on the same projective ray as y (${B.absorb}/6 arcs). A numerical illustration, not a proof.`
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
  const snapshot = () => {
    const m = calc(),
      g = m.gram,
      f = m.fill,
      c = m.cage,
      o = m.collapse,
      b = m.bridge;
    return plain({
      preset: cards.current || null,
      scene: state.scene,
      at: state.at,
      seed: state.seed,
      mode: state.mode,
      lens: state.lens ? 'compilation' : 'omega',
      lang: TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh',
      camera: { ...sc.cam, view: state.cam },
      palette: { ...P },
      regime: regimeOf(m),
      gram: { k: g.k, moving: g.f > 0, s: g.s, det: g.det, B: g.B, legal: g.legal, exact: g.st ? { s: fstr(g.st.s), k12: fstr(g.st.k12), k23: fstr(g.st.k23), k31: fstr(g.st.k31), B: fstr(g.st.B), det: fstr(g.st.det), pivots: g.st.pivots.map(fstr) } : null, legalBead: fstr(G1[0].det), rejectedBead: fstr(G1[4].det), wall: S_WALL, bellSq: fstr(BELL_SQ[0]), lhv: LHV_MAX, diag: DIAG, table: TABLE },
      fill: { k: f.k, moving: f.f > 0, L: f.v, rotations: f.rots, nodes: f.nodes, arriving: f.next, best: { node: ptStr(f.best.node.pt), word: wordText(f.best.node.word), length: f.best.node.word.length, cos: fstr(f.best.cos), gapDeg: f.best.gap / DEG }, nodePoints: FILL.nodes.filter((n) => n.depth <= f.k).map((n) => ptStr(n.pt)) },
      cage: { k: c.k, moving: c.f > 0, L: c.v, seed: c.seed, rotations: c.rots, nodes: c.nodes, best: { node: ptStr(c.best.node.pt), cos: fstr(c.best.cos), gapDeg: c.best.gap / DEG }, nodePoints: c.set.nodes.filter((n) => n.depth <= c.k).map((n) => ptStr(n.pt)) },
      collapse: {
        k: o.k,
        moving: o.f > 0,
        mode: o.mode,
        transverse: { L: o.v, nodes: o.ring.nodes, best: { node: ptStr(o.ring.best.node.pt), cos: fstr(o.ring.best.cos), gapDeg: o.ring.best.gap / DEG }, nodePoints: RING.nodes.filter((n) => n.depth <= o.k).map((n) => ptStr(n.pt)) },
        conjugate: { nu: o.spin.nu, R: o.spin.R, V: o.spin.V, gram: o.spin.gram, dphi: o.spin.dphi, exact: o.spin.st ? { nu: fstr(o.spin.st.nu), R: fstr(o.spin.st.R), V: fstr(o.spin.st.V), gram: fstr(o.spin.st.gram) } : null }
      },
      bridge: { k: b.k, moving: b.f > 0, lam: b.lam, loop: b.loop, g: b.g, back: b.back, locked: b.locked, lockedCount: b.locked.filter(Boolean).length, face: b.face, exact: b.st ? { lam: fstr(b.st.lam), loop: fstr(b.st.loop), face: fstr(b.st.face), locked: b.st.locked } : null, f: F_RING, bridge: [BRIDGE + 1, BRIDGE + 2] },
      layers: layers(),
      clock: clock.t,
      max: clock.max,
      playing: clock.playing,
      t: clock.t,
      blending: !!(state.from && state.blend < 1),
      hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent },
      marks: sc.marks ? sc.marks().filter((k) => k.key).map((k) => ({ key: k.key, x: k.x, y: k.y, hidden: k.hidden })) : []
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
  const setStation = (k) => steer(state.scene, () => clock.set(stationIn(state.scene, k)));
  window.ARC_GAP_DEBUG = Object.freeze({
    get state() {
      return snapshot();
    },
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
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState: after((o) => {
      if (o.scene && SCENES.includes(o.scene)) steer(o.scene, () => {});
      if (o.seed != null) steer('cage', () => (state.seed = normSeed(o.seed)));
      if (o.mode != null) steer('collapse', () => setMode(o.mode));
      if (o.station != null) setStation(o.station);
      if (o.t != null) steer(state.scene, () => clock.set(clamp(Number(o.t) || 0, 0, rail().max)));
      if (o.lens != null) setLens(o.lens && o.lens !== 'omega');
      if (o.cam != null) {
        state.cam = CAMI[o.cam] == null ? 'panorama' : o.cam;
        camChips.set(state.cam, true);
        aim(0);
      }
    }),
    setLens: after((on) => setLens(on && on !== 'omega' ? 1 : 0)),
    setCam: after((name) => {
      state.cam = CAMI[name] == null ? 'panorama' : name;
      camChips.set(state.cam, true);
      aim(0);
    }),
    setStation: after(setStation),
    setSeed: after((seed) => steer('cage', () => (state.seed = normSeed(seed)))),
    setMode: after((mode) => steer('collapse', () => setMode(mode))),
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
    clock.set(STILL.gram);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
