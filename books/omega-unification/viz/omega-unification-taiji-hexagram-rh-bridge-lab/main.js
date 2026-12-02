/* OMEGA//UNIFY-BRIDGE · 跨账本投影桥、正交时空律、64 卦模 4 整除门与三大未闭合红线 · the cross-ledger projection
   bridge, the orthogonal space-time law, the mod-4 gates of the 64 hexagrams and the three unclosed red lines (§15.5)
   World (kit.solid): z up. Five pictures, one per card:
     bridge  a unit sphere standing on its tangent plane at S = (0, 0, 0): the meridian towards +x carries the rational
             stations κ = cos²ψ; the projection from the north pole N = (0, 0, 2) sends the point of half-angle ψ (polar
             angle 2ψ) to the distance 2 tan ψ = 2x on the flat scale, where the pillars stand 1 + x² = 1/κ tall; a coil
             of prime rotors (azimuth −γ₁ ln p, climbing steadily in ln p) winds over the sphere;
     seesaw  the four-step engine: m circular arcs relay 0 to 1 along a beam pivoted on a fulcrum, the endpoint
             remainder X/m stands at one end and the denominator tax m at the other; behind them the Gram brick spanned
             by 1, pHalf and qHalf, and in front the adelic ledger of r = X/m;
     heap    the rotation-vector ball of the projective quaternions: cos α + sin α·n̂ (α ∈ [0, π/2]) at radius
             RB·2α/π along n̂, antipodal points of the boundary glued; κ(q₀, ·) = 1/2 is the shell of radius RB/2;
     taiji   S³ projected stereographically from (0, 0, 0, 1): the Clifford torus κ₊ = 1/2 cut open, the spines C₊
             and C₋, the eight trigram nodes, the three-beat orbit of the rotor h and the planar Taiji on the base;
     gates   the ball of the heap card holding the twelve projective classes of Hurwitz units and the gate
             G_{a,b}(1) = h_a·h̄_b/4 of the current hexagram.
   Fractions are pairs of big integers [p, q], q > 0; quaternions are quadruples of big integers. A number is printed
   after “=” only when the printed digits are the value and after “≈” when they round it. The drawing uses floating-
   point roots and trigonometry; the readings use integers and fractions. Read-only probe: window.__omegaUnifyBridge. */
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
    abs = Math.abs,
    sqrt = Math.sqrt;
  /** A tolerance for floating-point comparisons (one part in a billion). */
  const TINY = 0.000000001;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, u) => a + (b - a) * u;
  const add = (a, b) => a.map((x, i) => x + b[i]);
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  const scale = (a, k) => a.map((x) => x * k);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => sqrt(dot(a, a));
  const unit = (a) => scale(a, 1 / norm(a));
  const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  /** A fixed-point decimal that never prints −0. */
  const fix = (x, d) => {
    const s = abs(x).toFixed(d);
    return (x < 0 && Number(s) !== 0 ? '−' : '') + s;
  };
  const C0 = [0, 0, 0];
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;

  /* ---------- exact numbers: fractions [p, q] of big integers, q > 0 ---------- */
  const B = (n) => BigInt(n);
  const babs = (a) => (a < 0n ? -a : a);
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
  const whole = (n) => [B(n), 1n],
    plus = ([a, b], [c, d]) => frac(a * d + c * b, b * d),
    minus = ([a, b], [c, d]) => frac(a * d - c * b, b * d),
    times = ([a, b], [c, d]) => frac(a * c, b * d),
    quo = ([a, b], [c, d]) => frac(a * d, b * c);
  const ZERO = whole(0),
    ONE = whole(1),
    HALF = frac(1n, 2n),
    QUARTER = frac(1n, 4n);
  const sq = (a) => times(a, a);
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const equal = (a, b) => cmp(a, b) === 0;
  /** A fraction as a double (all fractions of this page are small). */
  const fval = ([p, q]) => Number(p) / Number(q);
  const fstr = ([p, q]) => String(p).replace('-', '−') + (q === 1n ? '' : '/' + q);
  const approx = (x, d = 2) => `≈ ${fix(x, d)}`;
  const int = (n) => String(n).replace('-', '−');
  const quad = (q) => `(${q.map(int).join(', ')})`;
  const proj = (q) => `[${q.map(int).join(':')}]`;
  const tuple = (t) => `⟨${t.map(fstr).join(', ')}⟩`;

  /* ---------- integer quaternions (w, x, y, z) as big integers ---------- */
  const qmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const qconj = ([w, x, y, z]) => [w, -x, -y, -z];
  const qdot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  const qn2 = (a) => qdot(a, a);
  const qnum = (a) => a.map(Number);
  const Q1 = [1n, 0n, 0n, 0n],
    QI = [0n, 1n, 0n, 0n],
    QJ = [0n, 0n, 1n, 0n],
    QK = [0n, 0n, 0n, 1n];
  /** Projective fidelity κ(a, b) = ⟨a, b⟩²/(‖a‖²‖b‖²) and the Clifford split κ₊ = (w² + x²)/N, κ₋ = (y² + z²)/N. */
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const kPlus = (q) => frac(q[0] * q[0] + q[1] * q[1], qn2(q));
  const kMinus = (q) => frac(q[2] * q[2] + q[3] * q[3], qn2(q));
  /** The heap bracket [x, y, z] = x·ȳ·z of the Lean module (triad). */
  const triad = (x, y, z) => qmul(qmul(x, qconj(y)), z);
  const sameRay = (a, b) => equal(kapQ(a, b), ONE);
  /** The primitive representative of a projective point: coordinates without a common factor, first nonzero one positive. */
  const prim = (q) => {
    let g = 0n;
    for (const c of q) g = bgcd(g, c);
    if (!g) return q.slice();
    const r = q.map((c) => c / g),
      lead = r.find((c) => c !== 0n);
    return lead < 0n ? r.map((c) => -c) : r;
  };
  /* the orthogonal triad and the normalized Gram determinant (the first evidence box) */
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(whole(2), barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  const P_HALF = [1n, 1n, 0n, 0n],
    Q_HALF = [1n, 0n, 1n, 0n];
  const GRAM = detGram3(Q1, P_HALF, Q_HALF);

  /* ---------- second-order jets (ℚ[η]/(η³)): kappaJetAt(1) ---------- */
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const kappaJetAt = (x0) => jinv([plus(ONE, times(x0, x0)), times(whole(2), x0), ONE]);
  const JET1 = kappaJetAt(ONE);

  /* ---------- card 1: the rational stations of the projective line and the prime staircase ---------- */
  const ST1 = [[0n, 1n], [1n, 2n], [1n, 1n], [2n, 1n], [3n, 1n], null].map((x, k) => ({
    k,
    x,
    kap: x ? quo(ONE, plus(ONE, sq(x))) : ZERO,
    mag: x ? plus(ONE, sq(x)) : null,
    psi: x ? Math.atan(fval(x)) : PI / 2,
    xs: x ? fstr(x) : '∞'
  }));
  /** The height of the first zero of ζ (Odlyzko's tables; a literature value). */
  const GAMMA1 = 14.134725141734693;
  const PRIMES6 = [2, 3, 5, 7, 11, 13];
  const LN2 = Math.log(2),
    LN13 = Math.log(13);
  const PSI0 = 0.06 * PI,
    PSI1 = 0.4 * PI;
  const coilPsi = (t) => PSI0 + ((t - LN2) / (LN13 - LN2)) * (PSI1 - PSI0);
  const coilAz = (t) => -GAMMA1 * t;
  const PRIMES100 = range(99)
    .map((k) => k + 2)
    .filter((n) => range(n - 2).every((j) => n % (j + 2) !== 0));
  /** The prime powers up to 100 with the logarithm of their prime: the jumps of ψ. */
  const PP = PRIMES100.flatMap((p) => {
    const out = [];
    for (let v = p; v <= 100; v *= p) out.push([v, Math.log(p)]);
    return out;
  }).sort((a, b) => a[0] - b[0]);
  const chebPsi = (X) => PP.reduce((s, [v, l]) => (v <= X + TINY ? s + l : s), 0);
  const resid = (X) => abs(chebPsi(X) - X) / sqrt(X);
  /** The residual |ψ(X) − X|/√X on 2 ≤ X ≤ 100 as runs between consecutive jumps (null breaks the line); its supremum
      is reached at an end of a run, approached from the left before a jump. */
  const CHEB = (() => {
    const cuts = [2, ...PP.map(([v]) => v).filter((v) => v > 2 && v <= 100), 100];
    const pts = [];
    let sup = 0,
      at = 2;
    for (let i = 0; i + 1 < cuts.length; i++) {
      const a = cuts[i],
        b = cuts[i + 1],
        c = chebPsi(a);
      if (b - a < TINY) continue;
      for (let j = 0; j <= 8; j++) {
        const X = a + ((b - a) * j) / 8;
        pts.push([X, abs(c - X) / sqrt(X)]);
      }
      pts.push(null);
      for (const [X, r] of [[a, abs(c - a) / sqrt(a)], [b, abs(c - b) / sqrt(b)]]) if (r > sup) [sup, at] = [r, X];
    }
    return { pts, sup, at, at100: resid(100), psi100: chebPsi(100) };
  })();
  /** Schoenfeld's Theorem 10 applied with the frozen classical Riemann hypothesis theorem gives |ψ(X) − X| < √X ln² X/(8π) for X ≥ 73.2 (a literature result). */
  const SCHOENFELD = sample(40, (u) => {
    const X = 73.2 + (100 - 73.2) * u;
    return [X, Math.log(X) ** 2 / (8 * PI)];
  });

  /* ---------- card 2: the four-step seesaw X/m + m and the adelic ledger of r = X/m ---------- */
  const XS = [16, 36, 64, 100];
  const MS = { 16: [1, 2, 3, 4, 5, 8, 16], 36: [1, 2, 3, 4, 5, 6, 7, 9, 12, 18, 36], 64: [1, 2, 4, 7, 8, 9, 16, 32, 64], 100: [1, 2, 4, 5, 9, 10, 11, 20, 25, 50, 100] };
  const ROOT = { 16: 4, 36: 6, 64: 8, 100: 10 };
  const Eexact = (X, m) => plus(frac(B(X), B(m)), whole(m));
  const factor = (n) => {
    const out = new Map();
    let x = n;
    for (let p = 2; p * p <= x; p++)
      while (x % p === 0) {
        out.set(p, (out.get(p) || 0) + 1);
        x /= p;
      }
    if (x > 1) out.set(x, (out.get(x) || 0) + 1);
    return out;
  };
  /** The absolute values of r = X/m at the infinite place and at the primes of r, and their product. */
  function adelic(X, m) {
    const r = frac(B(X), B(m)),
      fn = factor(Number(r[0])),
      fd = factor(Number(r[1]));
    const places = [{ v: '∞', abs: r, ln: Math.log(fval(r)) }];
    for (const p of [...new Set([...fn.keys(), ...fd.keys()])].sort((a, b) => a - b)) {
      const e = (fn.get(p) || 0) - (fd.get(p) || 0),
        a = e >= 0 ? frac(1n, B(p) ** B(e)) : frac(B(p) ** B(-e), 1n);
      places.push({ v: String(p), abs: a, ln: -e * Math.log(p) });
    }
    return { r, places, prod: places.reduce((acc, pl) => times(acc, pl.abs), ONE) };
  }
  const SUBS = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '∞': '∞' };
  const subNum = (s) => [...String(s)].map((c) => SUBS[c] || c).join('');
  const placeStr = (ad) => ad.places.map((pl) => `|${fstr(ad.r)}|${subNum(pl.v)} = ${fstr(pl.abs)}`).join(' · ');

  /* ---------- card 3: the heap q₀ → q₁ → q₂ = [q₁, q₀, q₁] and the transport pairs ---------- */
  const AXES = [QI, QJ, QK];
  const AXIS_NAME = ['i', 'j', 'k'];
  const HS = [[0n, 1n], [1n, 2n], [1n, 1n], [2n, 1n], null].map((r, k) => ({ k, r, alpha: r ? Math.atan(fval(r)) : PI / 2, rs: r ? fstr(r) : '∞' }));
  const PAIRS = [
    { g: [1n, 0n, 0n, 0n], h: [1n, 1n, 0n, 0n], label: '(1, 1 + i)' },
    { g: [1n, 0n, 1n, 0n], h: [2n, 0n, 0n, 1n], label: '(1 + j, 2 + k)' },
    { g: [1n, 1n, 1n, 1n], h: [1n, 0n, -2n, 0n], label: '(1 + i + j + k, 1 − 2j)' },
    { g: [3n, -1n, 0n, 1n], h: [1n, 2n, 2n, 0n], label: '(3 − i + k, 1 + 2i + 2j)' }
  ];
  /** Everything the heap card reads at station k on axis u with transport pair p. */
  function heapAt(k, axis, pair) {
    const u = AXES[axis],
      r = HS[k].r,
      q0 = Q1,
      q1 = r ? [r[1], r[0] * u[1], r[0] * u[2], r[0] * u[3]] : u.slice(),
      q2 = triad(q1, q0, q1),
      k01 = kapQ(q0, q1),
      k12 = kapQ(q1, q2),
      k02 = kapQ(q0, q2),
      dbl = sq(minus(times(whole(2), k01), ONE)),
      bracket = triad(q0, q1, q2),
      { g, h } = PAIRS[pair],
      t0 = triad(q0, g, h),
      t1 = triad(q1, g, h),
      t2 = triad(q2, g, h);
    return { k, u, q0, q1: prim(q1), q2: prim(q2), raw1: q1, raw2: q2, k01, k12, k02, dbl, bracket, equiv: sameRay(bracket, q1), t0, t1, t2, kt01: kapQ(t0, t1), kt02: kapQ(t0, t2) };
  }

  /* ---------- card 4: the trigram rotors h = (1, ±1, ±1, ±1) and their three beats ---------- */
  const TRIGRAMS = [
    { zh: '乾', en: 'Qian', s: [1, 1, 1] },
    { zh: '兑', en: 'Dui', s: [1, 1, -1] },
    { zh: '离', en: 'Li', s: [1, -1, 1] },
    { zh: '震', en: 'Zhen', s: [1, -1, -1] },
    { zh: '巽', en: 'Xun', s: [-1, 1, 1] },
    { zh: '坎', en: 'Kan', s: [-1, 1, -1] },
    { zh: '艮', en: 'Gen', s: [-1, -1, 1] },
    { zh: '坤', en: 'Kun', s: [-1, -1, -1] }
  ].map((t, i) => {
    const h = [1n, ...t.s.map(B)],
      pw = [Q1];
    for (let k = 1; k <= 3; k++) pw.push(qmul(pw[k - 1], h));
    return { ...t, i, h, pw };
  });
  const triName = (i) => L(TRIGRAMS[i].zh, TRIGRAMS[i].en);
  /** The gate notation in HTML: d_H, h_a·h̄_b and the mirror pair. */
  const DH = 'd<sub>H</sub>',
    HAB = 'h<sub>a</sub>·<span class="ob">h</span><sub>b</sub>',
    MIRROR = 'G<sub>b,a</sub> ∘ G<sub>a,b</sub>';
  const triHTML = (t) => `<span class="tri">${[2, 1, 0].map((i) => `<span class="${t.s[i] > 0 ? 'y' : 'n'}"></span>`).join('')}</span>`;

  /* ---------- card 5: the 64 hexagram gates G_{a,b}(1) = h_a·h̄_b/4 ---------- */
  const GATES = [];
  for (let a = 0; a < 8; a++)
    for (let b = 0; b < 8; b++) {
      const ha = TRIGRAMS[a].h,
        hb = TRIGRAMS[b].h,
        raw = qmul(ha, qconj(hb)),
        d = TRIGRAMS[a].s.reduce((n, x, i) => n + (x !== TRIGRAMS[b].s[i] ? 1 : 0), 0),
        pass = raw.every((c) => c % 4n === 0n),
        comp = qmul(qmul(hb, raw), qconj(ha)).map((c) => c / 16n),
        bits = [...TRIGRAMS[a].s, ...TRIGRAMS[b].s].map((x) => (x > 0 ? 1 : 0)),
        N = bits.reduce((n, x, k) => (x ? n * PRIMES6[k] : n), 1);
      GATES.push({ a, b, d, raw, pass, comp, bits, N, kap: kapQ(Q1, raw), mod4: raw.map((c) => ((c % 4n) + 4n) % 4n), key: a * 8 + b });
    }
  const FILTERS = { all: () => true, 0: (g) => g.d === 0, 2: (g) => g.d === 2, odd: (g) => g.d % 2 === 1 };
  const LISTS = Object.fromEntries(Object.entries(FILTERS).map(([k, f]) => [k, GATES.filter(f)]));
  const gateList = (f) => LISTS[f] || LISTS.all;
  /** A gate target as a fraction quadruple: raw/4. */
  const quarterStr = (raw) => `(${raw.map((c) => fstr(frac(c, 4n))).join(', ')})`;
  const STRATA = [0, 1, 2, 3].map((d) => GATES.filter((g) => g.d === d).length);
  const PRIMORIALS = [6, 7, 8].map((k) => {
    const ps = [2, 3, 5, 7, 11, 13, 17, 19].slice(0, k),
      M = ps.reduce((a, p) => a * p, 1),
      ratio = ps.reduce((acc, p) => times(acc, frac(B(p + 1), B(p))), ONE),
      bound = Math.exp(0.5772156649015329) * Math.log(Math.log(M));
    return { k, ps, M, ratio, bound, ok: fval(ratio) < bound };
  });
  const SUB_K = { 6: '₆', 7: '₇', 8: '₈' };

  /* ---------- the state: one rail value per card and the dials of the cards ---------- */
  const SCENES = ['bridge', 'seesaw', 'heap', 'taiji', 'gates'];
  const gateIndex = (f, a, b) => gateList(f).findIndex((g) => g.a === a && g.b === b);
  const STILL = { bridge: 2, seesaw: MS[64].indexOf(8), heap: 2, taiji: 3, gates: gateIndex('all', 0, 3) };
  const DIALS = () => ({ X: 64, axis: 0, pair: 1, tri: 0, filter: 'all', compose: false, prim: 6 });
  const state = { scene: 'bridge', at: { ...STILL }, ...DIALS(), lens: 0 };
  const RAILS = {
    bridge: { max: () => 5, rate: 1.1 },
    seesaw: { max: () => MS[state.X].length - 1, rate: 1.5 },
    heap: { max: () => 4, rate: 1 },
    taiji: { max: () => 3, rate: 0.75 },
    gates: { max: () => gateList(state.filter).length - 1, rate: 2.5 }
  };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  /** Everything the page shows of the present state. */
  function compute(s) {
    const b1 = split(s.at.bridge, 5),
      n1 = Math.min(b1.k + 1, 5),
      psi = lerp(ST1[b1.k].psi, ST1[n1].psi, b1.f);
    const ms = MS[s.X],
      b2 = split(Math.min(s.at.seesaw, ms.length - 1), ms.length - 1),
      mv = lerp(ms[b2.k], ms[Math.min(b2.k + 1, ms.length - 1)], b2.f);
    const b3 = split(s.at.heap, 4),
      a1 = lerp(HS[b3.k].alpha, HS[Math.min(b3.k + 1, 4)].alpha, b3.f);
    const v4 = clamp(s.at.taiji, 0, 3),
      b4 = split(v4, 3);
    const list = gateList(s.filter),
      K5 = list.length - 1,
      b5 = split(Math.min(s.at.gates, K5), K5);
    return {
      bridge: { ...b1, st: b1.f ? null : ST1[b1.k], psi, kap: cs(psi) ** 2, x: Math.tan(psi) },
      seesaw: { ...b2, X: s.X, ms, mv, m: b2.f ? null : ms[b2.k], E: b2.f ? null : Eexact(s.X, ms[b2.k]), ad: b2.f ? null : adelic(s.X, ms[b2.k]) },
      heap: { ...b3, alpha: a1, st: b3.f ? null : heapAt(b3.k, s.axis, s.pair), axis: s.axis, pair: s.pair },
      taiji: { ...b4, v: v4, t: (v4 * PI) / 3, tri: TRIGRAMS[s.tri], beat: b4.f ? null : b4.k },
      gates: { ...b5, list, K: K5, g: list[b5.k], next: b5.f ? list[Math.min(b5.k + 1, K5)] : null, compose: s.compose, prim: PRIMORIALS[s.prim - 6] }
    };
  }
  const calc = () => compute(state);
  const PRESETS = {
    'nyquist-projection-bridge': { scene: 'bridge', still: STILL.bridge },
    'four-step-gram-adelic-seesaw': { scene: 'seesaw', still: STILL.seesaw },
    'heap-equivalence-double-orthogonality': { scene: 'heap', still: STILL.heap },
    'taiji-clifford-hopf-s-arc': { scene: 'taiji', still: STILL.taiji },
    'hexagram-mod4-gates-and-red-lines': { scene: 'gates', still: STILL.gates }
  };
  const DEFAULT = 'nyquist-projection-bridge';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The camera of each scene: [yaw, pitch]. */
  const CAM = { bridge: [-0.62, 0.3], seesaw: [-0.42, 0.3], heap: [-0.62, 0.36], taiji: [-0.5, 0.44], gates: [-0.7, 0.34] };
  const opts = { canvas: $('cv'), yaw: CAM.bridge[0], pitch: CAM.bridge[1], radius: 0.3, wheel: false, onChange: () => paint() };
  const sc = kit.solid(stage, opts);
  if (TRV.still) stage.classList.add('still');
  const basis = (yaw, pitch) => {
    const cy = cs(yaw),
      sy = sn(yaw),
      cp = cs(pitch),
      sp = sn(pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  };
  let cam = basis(opts.yaw, opts.pitch);
  const small = () => stage.clientWidth < 480;
  /** The point p moved (right, up) pixels on the screen, for labels. */
  const off = (p, right, up) => add(add(p, scale(cam.R, right / sc.unit)), scale(cam.U, up / sc.unit));
  /** A tube; a translucent one takes a key of its own, because a key keeps the shader it was first drawn with. */
  const tube = (key, pts, color, r, alpha = 1, glow = 0.3) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, r, glow, occlude: false, pick: false, alpha });
  /** A surface at opacity a (times its own alpha, a number or a function of (u, v)); a translucent one takes its own key. */
  function surf(key, f, s, a = 1) {
    if (typeof s.alpha === 'function') {
      if (a < 0.01) return;
      const fa = s.alpha;
      sc.surface(key + '~', f, { pick: false, ...s, alpha: (u, v) => fa(u, v) * a });
      return;
    }
    const al = (s.alpha == null ? 1 : s.alpha) * a;
    if (al < 0.01) return;
    sc.surface(al < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: al < 0.99 ? al : 1 });
  }
  /** The far hemisphere of a sphere about the view direction: an opaque inner wall, rebuilt from the camera each frame. */
  function farBowl(key, c, r, tint = 0.2) {
    const D = sc.facing(),
      e1 = unit(abs(D[2]) < 0.9 ? cross(D, [0, 0, 1]) : cross(D, [1, 0, 0])),
      e2 = cross(D, e1);
    surf(key, (u, v) => add(c, scale(add(scale(D, -cs(u)), add(scale(e1, sn(u) * cs(v)), scale(e2, sn(u) * sn(v)))), r)), {
      u: [0, PI / 2],
      v: [0, TAU],
      nu: 18,
      nv: 64,
      colors: [P.stage, P.violet],
      range: [0, 1],
      value: (u) => tint + 0.12 * (1 - u / (PI / 2)),
      grid: { every: [6, 8], alpha: 0.12 }
    });
  }
  const glass = (key, c, r, color, alpha = 0.04, rim = 0.24) => sc.glass(key, c, r, { color, alpha, rim });
  /** A parallelepiped with corner o and edge vectors u, v, w. */
  function brick(o, u, v, w) {
    const V = [o, add(o, u), add(add(o, u), v), add(o, v)];
    return { vertices: [...V, ...V.map((p) => add(p, w))], faces: [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
  }
  /** The weights of the two readings in the two lenses: exact objects bright in the OmegaMath lens, the model
      objects (pillars, columns, bars, the planar Taiji) a little brighter in the cross-ledger lens. */
  const weight = () => (state.lens ? { exact: 0.72, model: 1 } : { exact: 1, model: 0.82 });
  /** A label: raw text in a role colour, always drawn (the label fitter keeps it clear of the rest). */
  const tag = (key, p, html, cls) => sc.tag(key, p, html, 'raw backed ' + cls, { occlude: false });

  /* ---------- card 1: the sphere on its tangent plane, the flat scale and the error pillars ---------- */
  const onSphere = (psi, az, r = 1) => {
    const ph = 2 * psi;
    return [r * sn(ph) * cs(az), r * sn(ph) * sn(az), 1 - r * cs(ph)];
  };
  const NPOLE = [0, 0, 2];
  const RULER_END = 6.3,
    PILLAR_K = 0.2,
    PILLAR_W = 0.26,
    STEP = 0.05;
  const COIL = sample(360, (u) => {
    const t = LN2 + (LN13 - LN2) * u;
    return onSphere(coilPsi(t), coilAz(t), 1.016);
  });
  const COIL_BEADS = PRIMES6.map((p) => onSphere(coilPsi(Math.log(p)), coilAz(Math.log(p)), 1.02));
  const pillarH = (x) => PILLAR_K * (1 + x * x);
  function drawBridge(m) {
    const g = m.bridge,
      w = weight();
    surf('sphere', (u, v) => onSphere((v * PI) / 2, u), { u: [0, TAU], v: [0, 1], nu: 72, nv: 40, colors: [P.stage, P.violet], range: [0, 1], value: (u, v) => 0.5 + 0.32 * v, grid: { every: [6, 5], alpha: 0.16 } });
    // the self-dual waist κ = 1/2 is the equator; the meridian towards the scale carries the stations
    tube('waist', sample(120, (t) => onSphere(PI / 4, t * TAU, 1.014)), P.cyan, 0.026, 1, 0.8);
    tube('meridian', sample(64, (t) => onSphere((t * PI) / 2, 0, 1.008)), P.ink, 0.007, 0.75, 0.2);
    tube('coil', COIL, P.cyan, 0.0065, 0.9 * w.exact, 0.2);
    COIL_BEADS.forEach((p, i) => sc.bead(p, { color: P.cyan, r: 3.4, key: 'p' + PRIMES6[i] }));
    // the flat scale on the tangent plane at S, its ticks, the pillars 1 + x² and the arrow to x = ∞
    sc.poly('ruler', brick([-0.3, -0.3, -0.05], [RULER_END + 0.3, 0, 0], [0, 0.6, 0], [0, 0, 0.05]), { color: P.dim, edges: P.ink });
    const cur = g.st ? g.st.k : -1;
    ST1.forEach((st, k) => {
      if (!st.x) return void sc.bead(add(NPOLE, [0, 0, 0.012]), { color: P.violet, r: 3.2, key: 'st' + k });
      const x = fval(st.x),
        X = 2 * x;
      sc.line([[X, -0.3, 0.004], [X, 0.3, 0.004]], { color: P.ink, width: 1.2 });
      sc.bead(onSphere(st.psi, 0, 1.012), { color: P.violet, r: 3.2, key: 'st' + k });
      if (k === 0) return;
      sc.poly('pil' + k, brick([X - PILLAR_W / 2, 0.03, 0], [PILLAR_W, 0, 0], [0, PILLAR_W, 0], [0, 0, pillarH(x)]), { color: P.magenta, alpha: 1, edges: k === cur ? P.amber : k === 2 ? P.cyan : P.ink });
    });
    sc.ring([0, 0, 0.012], { color: P.cyan, r: 9, normal: [0, 0, 1], key: 'one' });
    sc.arrow([RULER_END - 0.15, 0, 0.1], [RULER_END + 0.55, 0, 0.1], { color: P.magenta, width: 2, dash: [5, 4], alpha: w.model });
    // the projection ray from N through the present point to the scale
    const here = onSphere(g.psi, 0, 1.012);
    if (g.psi < PI / 2 - 0.02) {
      const R = [2 * g.x, 0, 0.01];
      sc.line([here, R], { color: P.ink, width: 1.3, alpha: 0.85 });
      sc.line([NPOLE, here], { color: P.ink, width: 1, alpha: 0.35, dash: [3, 4] });
      sc.ring(R, { color: P.amber, r: 6, normal: [0, 0, 1], key: 'shadow' });
    } else sc.line([NPOLE, [RULER_END + 0.55, 0, 2]], { color: P.ink, width: 1.2, alpha: 0.6, dash: [5, 4] });
    // one step δψ on the sphere (cyan) and the same step on the scale (magenta): 1 against 1 + x²
    const a0 = Math.max(0, g.psi - STEP / 2),
      a1 = Math.min(PI / 2 - 0.004, g.psi + STEP / 2);
    tube('step1', sample(12, (t) => onSphere(lerp(a0, a1, t), 0, 1.02)), P.cyan, 0.03, 1, 0.6);
    const s0 = Math.min(2 * Math.tan(a0), RULER_END),
      s1 = Math.min(2 * Math.tan(a1), RULER_END + 0.4);
    if (s1 - s0 > 0.002) tube('stepN', [[s0, 0, 0.03], [s1, 0, 0.03]], P.magenta, 0.03, 1, 0.6);
  }
  function tagsBridge(m) {
    const g = m.bridge,
      lens = state.lens === 1,
      here = onSphere(g.psi, 0, 1.02);
    const kTxt = g.st ? `κ = ${fstr(g.st.kap)} · x = ${g.st.xs}` : `κ ${approx(g.kap, 2)}`;
    tag('now', off(here, 0, 20), kTxt, 'c-am');
    tag('waist', onSphere(PI / 4, -1.15, 1.04), lens ? L('奈奎斯特腰 κ = 1/2', 'Nyquist waist κ = 1/2') : L('赤道 κ = 1/2 · x = 1', 'equator κ = 1/2 · x = 1'), 'c-cy');
    tag('one', off([0, 0, 0], -26, -14), 'S · 1×', 'c-cy');
    if (g.st && g.st.k > 0 && g.st.x) tag('mag', off([2 * fval(g.st.x), 0.16, pillarH(fval(g.st.x))], 0, 16), `1 + x² = ${fstr(g.st.mag)}`, 'c-mg');
    else if (g.st && !g.st.x) tag('mag', off([RULER_END + 0.55, 0, 0.1], 0, 16), 'x → ∞ · 1 + x² → ∞', 'c-mg');
    tag('N', off(NPOLE, 0, 14), 'N · κ = 0', 'c-ik');
    tag('coil', off(COIL_BEADS[5], 18, 10), lens ? L('素旋子 p = 2 … 13', 'prime rotors p = 2 … 13') : 'p = 2 … 13', 'c-cy');
  }

  /* ---------- card 2: the seesaw, the relay chain, the Gram brick and the adelic ledger ---------- */
  const PIV = [0, 0, 0.62],
    BEAM = 1.5,
    CHAIN = 1.2,
    COL_W = 0.24,
    COL_CAP = 1.9;
  const colH = (v, X) => Math.min(COL_CAP, (0.42 * v) / sqrt(X));
  const tiltOf = (X, mv) => (0.3 * (X / mv - mv)) / (X / mv + mv);
  const BRICK_O = [-1.88, -1.0, 0.02];
  const BRICK_V = [[1, 0, 0], [1 / Math.SQRT2, 1 / Math.SQRT2, 0], [1 / Math.SQRT2, 0, 1 / Math.SQRT2]].map((v) => scale(v, 0.62));
  const LEDGER_Y = -0.8,
    LEDGER_Z = 0.36,
    LEDGER_K = 0.08;
  function drawSeesaw(m) {
    const g = m.seesaw,
      w = weight(),
      X = g.X,
      c = X / g.mv,
      tau = tiltOf(X, g.mv);
    const dir = [cs(tau), 0, -sn(tau)],
      up = [sn(tau), 0, cs(tau)];
    const beamAt = (s, h = 0) => add(add(PIV, scale(dir, s)), scale(up, h));
    // the adelic floor and the fulcrum
    surf('floor', (u, v) => [lerp(-1.95, 1.95, u), lerp(-1.05, 0.6, v), 0], { u: [0, 1], v: [0, 1], nu: 16, nv: 10, colors: [P.stage, P.violet], range: [0, 1], value: (u, v) => 0.22 + 0.1 * v, grid: { every: [2, 2], alpha: 0.18 } });
    sc.poly('fulcrum', { vertices: [[-0.32, -0.22, 0], [0.32, -0.22, 0], [0, -0.22, PIV[2]], [-0.32, 0.22, 0], [0.32, 0.22, 0], [0, 0.22, PIV[2]]], faces: [[0, 1, 2], [3, 5, 4], [0, 3, 4, 1], [1, 4, 5, 2], [2, 5, 3, 0]] }, { color: P.dim, edges: P.ink });
    // the beam, tilted towards the heavier side
    sc.poly('beam', brick(add(beamAt(-BEAM, 0), [0, -0.17, 0]), scale(dir, 2 * BEAM), [0, 0.34, 0], scale(up, 0.07)), { color: P.violet, edges: P.ink });
    // the columns: the denominator tax m (magenta) at 0 and the endpoint remainder X/m (cyan) at 1
    const hm = colH(g.mv, X),
      hc = colH(c, X),
      baseM = beamAt(-BEAM + 0.16, 0.07),
      baseC = beamAt(BEAM - 0.16, 0.07);
    sc.poly('colM', brick(add(baseM, [-COL_W / 2, -COL_W / 2, 0]), [COL_W, 0, 0], [0, COL_W, 0], [0, 0, hm]), { color: P.magenta, edges: g.m ? P.amber : P.ink, alpha: 1 });
    sc.poly('colC', brick(add(baseC, [-COL_W / 2, -COL_W / 2, 0]), [COL_W, 0, 0], [0, COL_W, 0], [0, 0, hc]), { color: P.cyan, edges: P.ink, alpha: 1 });
    // the relay chain of m circular arcs, each lifted by the same angle θ = 50°, from 0 to 1 along the beam
    const n = Math.max(1, Math.round(g.mv)),
      th = 50 * DEG,
      chord = (2 * CHAIN) / n,
      rho = chord / 2 / sn(th),
      per = n > 40 ? 4 : 10,
      pts = [];
    for (let k = 0; k < n; k++) {
      const mid = -CHAIN + chord * (k + 0.5);
      for (let j = k ? 1 : 0; j <= per; j++) {
        const a = lerp(-th, th, j / per);
        pts.push(beamAt(mid + rho * sn(a), 0.075 + 0.55 * (rho * cs(a) - rho * cs(th))));
      }
    }
    tube('chain', pts, P.cyan, 0.011, w.exact, 0.4);
    if (n <= 40) for (let k = 1; k < n; k++) sc.bead(beamAt(-CHAIN + chord * k, 0.075), { color: P.magenta, r: 2.6, key: 'tax' + k });
    sc.bead(beamAt(-CHAIN, 0.075), { color: P.ink, r: 3.4, key: 'zero' });
    sc.bead(beamAt(CHAIN, 0.075), { color: P.ink, r: 3.4, key: 'unit' });
    // the Gram brick spanned by 1, pHalf and qHalf (unit vectors): its squared volume is det G₃ = 1/4
    sc.poly('gram', brick(BRICK_O, ...BRICK_V), { color: P.violet, alpha: 1, edges: P.ink });
    BRICK_V.forEach((v) => sc.arrow(BRICK_O, add(BRICK_O, scale(v, 1.18)), { color: P.ink, width: 1.4, headSize: 7, alpha: 0.8 }));
    // the adelic ledger of r = X/m: ln|r|_v up (cyan) or down (magenta) from a rail; the bars add up to zero
    sc.line([[0.55, LEDGER_Y, LEDGER_Z], [1.9, LEDGER_Y, LEDGER_Z]], { color: P.ink, width: 1.2, alpha: 0.8 });
    if (g.ad)
      g.ad.places.forEach((pl, i) => {
        const x = 0.78 + i * 0.32,
          h = pl.ln * LEDGER_K;
        if (abs(h) < 0.004) return;
        sc.poly('bar' + i, brick([x - 0.07, LEDGER_Y - 0.07, Math.min(LEDGER_Z, LEDGER_Z + h)], [0.14, 0, 0], [0, 0.14, 0], [0, 0, abs(h)]), { color: h > 0 ? P.cyan : P.magenta, edges: P.ink, alpha: w.model });
      });
  }
  function tagsSeesaw(m) {
    const g = m.seesaw,
      X = g.X,
      c = X / g.mv,
      tau = tiltOf(X, g.mv),
      dir = [cs(tau), 0, -sn(tau)],
      up = [sn(tau), 0, cs(tau)],
      beamAt = (s, h) => add(add(PIV, scale(dir, s)), scale(up, h)),
      lens = state.lens === 1;
    const capped = (v) => (colH(v, X) >= COL_CAP - TINY ? ' ↑' : '');
    tag('tax', off(beamAt(-BEAM + 0.16, 0.07 + colH(g.mv, X)), 0, 16), `${lens ? L('分母税 ', 'tax ') : ''}m = ${g.m != null ? g.m : approx(g.mv, 1).slice(2)}${capped(g.mv)}`, 'c-mg');
    tag('rem', off(beamAt(BEAM - 0.16, 0.07 + colH(c, X)), 0, 16), `${lens ? L('端点余数 ', 'remainder ') : ''}X/m = ${g.m != null ? fstr(frac(B(X), B(g.m))) : approx(c, 1).slice(2)}${capped(c)}`, 'c-cy');
    tag('sum', off(PIV, 0, -26), g.E ? `X/m + m = ${fstr(g.E)}${g.m === ROOT[X] ? ` = 2√X` : ` > ${2 * ROOT[X]}`}` : `X/m + m ${approx(c + g.mv, 2)}`, 'c-ik');
    tag('gram', off(add(BRICK_O, scale(add(add(BRICK_V[0], BRICK_V[1]), BRICK_V[2]), 0.5)), 0, 36), 'det G₃ = 1/4', 'c-vi');
    if (g.ad) tag('ad', off([1.9, LEDGER_Y, LEDGER_Z], 0, -18), `∏ |r|ᵥ = ${fstr(g.ad.prod)}`, 'c-ik');
    tag('z0', off(beamAt(-CHAIN, 0.075), -4, -16), '0', 'c-ik');
    tag('z1', off(beamAt(CHAIN, 0.075), 4, -16), '1', 'c-ik');
  }

  /* ---------- cards 3 and 5: the rotation-vector ball of the projective quaternions ---------- */
  const RB = 1.2;
  /** cos α + sin α·n̂ (α ∈ [0, π/2], the representative with w ≥ 0) at radius RB·2α/π along n̂. */
  const ballOf = (q) => {
    let [w, x, y, z] = q.map(Number);
    const n = hypot(w, x, y, z);
    [w, x, y, z] = [w / n, x / n, y / n, z / n];
    if (w < 0) [w, x, y, z] = [-w, -x, -y, -z];
    const v = hypot(x, y, z);
    if (v < TINY) return [0, 0, 0];
    const k = (RB * ((2 * Math.atan2(v, w)) / PI)) / v;
    return [x * k, y * k, z * k];
  };
  /** The great circle s ↦ (cos s + sin s·û)·c of S³ for s in [s0, s1], drawn in the ball and cut where it crosses the
      boundary (where it re-enters from the antipode). c is a unit quaternion (floats), û a unit pure one. */
  function circleRuns(uh, c, s0, s1, n = 60) {
    const runs = [];
    let run = [],
      last = null;
    for (let i = 0; i <= n; i++) {
      const s = lerp(s0, s1, i / n),
        p = [cs(s), sn(s) * uh[0], sn(s) * uh[1], sn(s) * uh[2]],
        q = c ? fmul(p, c) : p,
        b = ballOf(q);
      if (last && norm(sub(b, last)) > RB) {
        if (run.length > 1) runs.push(run);
        run = [];
      }
      run.push(b);
      last = b;
    }
    if (run.length > 1) runs.push(run);
    return runs;
  }
  const fmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  function drawBall(outer, shell, shellColor) {
    farBowl('bowl', C0, RB * 1.004, 0.16);
    glass('rim', C0, RB, P.violet, 0.035, 0.26);
    sc.circle(C0, [0, 0, 1], RB, { color: P.violet, width: 1.3, alpha: 0.8 });
    glass('shell', C0, shell, shellColor, 0.06, 0.34);
    sc.circle(C0, [0, 0, 1], shell, { color: shellColor, width: 1.6, alpha: 0.9 });
    for (let a = 0; a < 3; a++) {
      const e = [0, 0, 0];
      e[a] = RB;
      sc.line([scale(e, -1), e], { color: P.ink, width: 1, alpha: 0.42 });
    }
  }

  /* ---------- card 3: q₀ → q₁ → q₂ along û, and the transported triple ---------- */
  function drawHeap(m) {
    const g = m.heap,
      w = weight(),
      uh = qnum(AXES[g.axis]).slice(1);
    drawBall(true, RB / 2, P.cyan);
    // the first step (cyan) and the second (magenta) along the great circle cos s + sin s·û
    circleRuns(uh, null, 0, g.alpha, 40).forEach((r, i) => tube('leg1-' + i, r, P.cyan, 0.022, w.exact, 0.5));
    circleRuns(uh, null, g.alpha, 2 * g.alpha, 40).forEach((r, i) => tube('leg2-' + i, r, P.magenta, 0.022, w.exact, 0.5));
    const at = (s) => ballOf([cs(s), sn(s) * uh[0], sn(s) * uh[1], sn(s) * uh[2]]);
    const p1 = at(g.alpha),
      p2 = at(2 * g.alpha);
    sc.bead(C0, { color: P.ink, r: 5, key: 'q0' });
    sc.bead(p2, { color: P.magenta, r: 5.4, key: 'q2' });
    if (norm(p2) > RB - 0.01) sc.ring(scale(p2, -1), { color: P.magenta, r: 6, key: 'q2twin' });
    if (norm(p1) > RB - 0.01) sc.ring(scale(p1, -1), { color: P.cyan, r: 6, key: 'q1twin' });
    // the transported triple [q, g, h] = q·ḡ·h: the same circle right-translated by c = ḡh/‖ḡh‖ (violet, dashed)
    const pr = PAIRS[g.pair],
      cq = qnum(qmul(qconj(pr.g), pr.h)),
      cn = scale(cq, 1 / norm(cq));
    circleRuns(uh, cn, 0, 2 * g.alpha, 48).forEach((r) => sc.line(r, { color: P.violet, width: 1.6, dash: [5, 4], alpha: w.exact }));
    [0, g.alpha, 2 * g.alpha].forEach((s, i) => sc.bead(ballOf(fmul([cs(s), sn(s) * uh[0], sn(s) * uh[1], sn(s) * uh[2]], cn)), { color: P.violet, r: 3.6, key: 't' + i }));
  }
  function tagsHeap(m) {
    const g = m.heap,
      uh = qnum(AXES[g.axis]).slice(1),
      lens = state.lens === 1,
      at = (s) => ballOf([cs(s), sn(s) * uh[0], sn(s) * uh[1], sn(s) * uh[2]]),
      st = g.st;
    tag('q0', off(C0, -30, -14), lens ? L('过去锚点 q₀', 'past anchor q₀') : 'q₀ = [1:0:0:0]', 'c-ik');
    tag('q1', off(at(g.alpha), 0, 18), st ? `q₁ = ${proj(st.q1)}` : 'q₁', 'c-am');
    tag('q2', off(at(2 * g.alpha), 0, -18), st ? `q₂ = ${proj(st.q2)} · κ = ${fstr(st.k02)}` : 'q₂', 'c-mg');
    tag('shell', off([0, 0, RB / 2], 0, 12), lens ? L('⊥¹ 空间切面 κ = 1/2', '⊥¹ spatial slice κ = 1/2') : 'κ = 1/2', 'c-cy');
    tag('rim', off([0, 0, RB], 0, 14), lens ? L('⊥² 未来极 κ = 0', '⊥² future pole κ = 0') : L('κ = 0 · 对径点粘合', 'κ = 0 · antipodes glued'), 'c-vi');
    const pr = PAIRS[g.pair],
      cq = qnum(qmul(qconj(pr.g), pr.h)),
      cn = scale(cq, 1 / norm(cq));
    tag('t0', off(ballOf(cn), 0, -16), `[q₀, g, h]`, 'c-vi');
  }

  /* ---------- card 4: the Clifford torus, the spines, the trigram nodes, the three beats and the planar Taiji ---------- */
  const SK = 0.6,
    R2 = Math.SQRT2;
  /** Stereographic projection of S³ from (0, 0, 0, 1), scaled by SK. */
  const stereo = (q) => {
    const n = hypot(...q),
      d = 1 - q[3] / n;
    return [(SK * q[0]) / n / d, (SK * q[1]) / n / d, (SK * q[2]) / n / d];
  };
  const tubeAt = (a, th, r = 1) => {
    const rho = SK * (R2 + r * cs(th));
    return [rho * cs(a), rho * sn(a), SK * r * sn(th)];
  };
  const CUT_C = -58 * DEG,
    CUT_H = 30 * DEG;
  const TORUS_OUT = SK * (R2 + 1);
  const ZB = -1.08,
    TB = 0.92;
  const sLine = (u) => (u <= 0.5 ? sqrt(Math.max(0, 1 / 16 - (u - 0.25) ** 2)) : -sqrt(Math.max(0, 1 / 16 - (u - 0.75) ** 2)));
  const topOf = (u) => sqrt(Math.max(0, 0.25 - (u - 0.5) ** 2));
  const baseAt = (u, w, lift = 0) => [(u - 0.5) * 2 * TB, w * 2 * TB, ZB + lift];
  const runnerS = (s) => (s <= 0.5 ? [0.25 - 0.25 * cs(TAU * s), 0.25 * sn(TAU * s)] : [0.75 - 0.25 * cs(TAU * (s - 0.5)), -0.25 * sn(TAU * (s - 0.5))]);
  const runnerO = (s) => [0.5 - 0.5 * cs(PI * s), 0.5 * sn(PI * s)];
  const orbitAt = (tri, t) => {
    const k = sn(t) / sqrt(3);
    return [cs(t), k * tri.s[0], k * tri.s[1], k * tri.s[2]];
  };
  function drawTaiji(m) {
    const g = m.taiji,
      w = weight(),
      tri = g.tri;
    // the Clifford torus κ₊ = 1/2 with a wedge cut out, and in the cut the cross-sections of V₊ (cyan) and V₋ (magenta)
    const a0 = CUT_C + CUT_H,
      a1 = CUT_C + TAU - CUT_H;
    surf('torus', (a, b) => stereo([cs(a), sn(a), cs(b), sn(b)]), { u: [a0, a1], v: [0, TAU], nu: 72, nv: 40, colors: [P.stage, P.cyan], range: [0, 1], value: () => 0.78, back: P.violet, grid: { every: [6, 5], alpha: 0.14 } });
    for (const [i, a] of [a0, a1].entries()) {
      const n = [-sn(a), cs(a), 0],
        lift = scale(n, (dot(n, sc.facing()) >= 0 ? 1 : -1) * 0.004);
      surf('cap' + i, (r, th) => add(tubeAt(a, th, r), lift), { u: [0, 1], v: [0, TAU], nu: 8, nv: 48, colors: [P.stage, P.cyan], range: [0, 1], value: (r) => 0.62 + 0.3 * (1 - r), back: P.cyan, grid: { every: [4, 12], alpha: 0.14 } });
      surf('halo' + i, (r, th) => add(tubeAt(a, th, r), lift), { u: [1.0, 1.55], v: [0, TAU], nu: 6, nv: 48, color: P.magenta, back: P.magenta, alpha: (r) => 0.32 * clamp((1.55 - r) / 0.55, 0, 1) });
    }
    // the spines: C₊ the circle of radius SK, C₋ the Z axis (through ∞)
    tube('cplus', sample(120, (t) => [SK * cs(t * TAU), SK * sn(t * TAU), 0]), P.cyan, 0.016, 1, 0.5);
    sc.tube('cminus~', sample(40, (t) => [0, 0, lerp(ZB, 1.5, t)]), { color: P.magenta, r: 0.016, glow: 0.45, occlude: false, pick: false, alpha: (t) => Math.min(1, (1 - t) / 0.15) });
    // the eight trigram nodes h/2 on the torus, the selected one ringed
    TRIGRAMS.forEach((t) => sc.bead(stereo(qnum(t.h)), { color: P.violet, r: t.i === tri.i ? 4.6 : 3.2, key: 'tg' + t.i }));
    sc.ring(stereo(qnum(tri.h)), { color: P.amber, r: 8, key: 'tgsel' });
    // the three-beat orbit 1 → h → h² → h³ = −8 on the great circle cos t + sin t·σ̂, and the glue −1 ~ 1
    tube('orbit', sample(90, (u) => stereo(orbitAt(tri, u * PI))), P.violet, 0.014, w.exact, 0.45);
    for (let k = 0; k <= 3; k++) sc.bead(stereo(orbitAt(tri, (k * PI) / 3)), { color: k % 3 ? P.violet : P.cyan, r: 4, key: 'beat' + k });
    sc.line([stereo([-1, 0, 0, 0]), stereo([1, 0, 0, 0])], { color: P.ink, width: 1.2, alpha: 0.55, dash: [4, 4] });
    // the planar Taiji on the base: the two fish, the S-line, the outer circle and the two runners
    surf('yang', (u, v) => baseAt(u, lerp(sLine(u), topOf(u), v), 0.004), { u: [0, 1], v: [0, 1], nu: 64, nv: 6, colors: [P.stage, P.cyan], range: [0, 1], value: () => 0.7 }, w.model);
    surf('yin', (u, v) => baseAt(u, lerp(-topOf(u), sLine(u), v)), { u: [0, 1], v: [0, 1], nu: 64, nv: 6, colors: [P.stage, P.magenta], range: [0, 1], value: () => 0.7 }, w.model);
    tube('sline', sample(96, (u) => baseAt(u, sLine(u), 0.012)), P.ink, 0.008, 1, 0.3);
    sc.line(sample(96, (t) => baseAt(0.5 + 0.5 * cs(t * TAU), 0.5 * sn(t * TAU), 0.01)), { color: P.ink, width: 1.2, alpha: 0.8 });
    const s = g.v / 3;
    sc.bead(baseAt(...runnerS(s), 0.03), { color: P.cyan, r: 4.6, key: 'runS' });
    sc.bead(baseAt(...runnerO(s), 0.03), { color: P.violet, r: 4.6, key: 'runO' });
    sc.bead(baseAt(0.5, 0, 0.02), { color: P.ink, r: 3, key: 'crease' });
  }
  function tagsTaiji(m) {
    const g = m.taiji,
      tri = g.tri,
      lens = state.lens === 1,
      k = g.beat;
    tag('cp', off([SK * cs(-150 * DEG), SK * sn(-150 * DEG), 0], 0, -16), lens ? L('阳脊 C₊', 'Yang spine C₊') : 'C₊', 'c-cy');
    tag('cm', off([0, 0, 1.36], 14, 0), lens ? L('阴脊 C₋ · Lk = +1', 'Yin spine C₋ · Lk = +1') : 'C₋ · Lk = +1', 'c-mg');
    tag('h', off(stereo(qnum(tri.h)), 0, 18), `${triName(tri.i)} h = ${quad(tri.h)}`, 'c-vi');
    tag('beat', off(stereo(orbitAt(tri, g.t)), 0, -20), k == null ? `t ${approx(g.v * 60, 0)}°` : k === 3 ? `h³ = ${quad(tri.pw[3])} ~ 1` : `h${['⁰', '¹', '²'][k]} · κ(1, ·) = ${fstr(kapQ(Q1, tri.pw[k]))}`, 'c-am');
    tag('torus', off(stereo([cs(CUT_C + PI), sn(CUT_C + PI), 1, 0]), 0, 22), lens ? L('真太极 S 面 κ₊ = κ₋ = 1/2', 'true Taiji S-surface κ₊ = κ₋ = 1/2') : 'κ₊ = κ₋ = 1/2', 'c-vi');
    tag('crease', off(baseAt(0.5, 0, 0.02), 0, -16), lens ? L('零折痕 u = 1/2', 'zero crease u = 1/2') : 'u = 1/2', 'c-ik');
  }

  /* ---------- card 5: the Hurwitz classes in the ball and the gate of the current hexagram ---------- */
  const OCT = TRIGRAMS.map((t) => ballOf([1, ...t.s]));
  const AXIAL = [QI, QJ, QK].flatMap((u) => [ballOf(qnum(u)), scale(ballOf(qnum(u)), -1)]);
  const CUBE_EDGES = [];
  for (let i = 0; i < 8; i++)
    for (let j = i + 1; j < 8; j++) if (TRIGRAMS[i].s.reduce((n, x, k) => n + (x !== TRIGRAMS[j].s[k] ? 1 : 0), 0) === 1) CUBE_EDGES.push([i, j]);
  const OCTA_EDGES = [];
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (abs(dot(AXIAL[i], AXIAL[j])) < TINY) OCTA_EDGES.push([i, j]);
  const targetOf = (g) => ballOf(qnum(g.raw));
  function drawGates(m) {
    const G = m.gates,
      g = G.g,
      w = weight();
    drawBall(false, (2 / 3) * RB, P.magenta);
    // the cube of the eight half-integer classes and the octahedron of the three axial ones
    sc.poly('cube', { vertices: OCT, faces: [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]] }, { color: P.magenta, alpha: 0.1, edges: P.magenta });
    OCTA_EDGES.forEach(([i, j]) => sc.line([AXIAL[i], AXIAL[j]], { color: P.violet, width: 1, alpha: 0.45 * w.exact }));
    OCT.forEach((p, i) => sc.bead(p, { color: P.magenta, r: 3.6, key: 'oct' + i }));
    AXIAL.forEach((p, i) => sc.bead(p, { color: P.violet, r: 3.8, key: 'ax' + i }));
    sc.bead(C0, { color: P.cyan, r: 5, key: 'one' });
    // the gate: 1 → G(1); PASS lands in ℤ⁴ (cyan at 1, violet on an axial pole), BLOCKED on the half-integer shell
    const T = targetOf(g),
      col = g.d === 0 ? P.cyan : g.d === 2 ? P.violet : P.magenta;
    if (g.d === 0) sc.ring(C0, { color: P.cyan, r: 11, key: 'pass0' });
    else sc.arrow(C0, scale(T, 1 - 0.06 / norm(T)), { color: col, width: 2.4, headSize: 11, dash: g.pass ? undefined : [6, 4], alpha: w.exact });
    if (!g.pass) sc.ring(T, { color: P.magenta, r: 8, key: 'blocked' });
    if (G.compose) {
      const C = ballOf(qnum(g.comp)),
        dc = norm(sub(C, T));
      if (dc > 0.05) sc.arrow(T, add(T, scale(sub(C, T), 1 - 0.06 / dc)), { color: norm(C) < TINY ? P.cyan : P.violet, width: 2, headSize: 10, dash: [3, 3] });
      sc.ring(C, { color: norm(C) < TINY ? P.cyan : P.violet, r: 9, key: 'comp' });
    }
  }
  function tagsGates(m) {
    const G = m.gates,
      g = G.g,
      lens = state.lens === 1;
    tag('one', off(C0, -34, 16), '1 · κ = 1', 'c-cy');
    tag('ax', off(AXIAL[0], 0, 16), L('i、j、k · κ = 0', 'i, j, k · κ = 0'), 'c-vi');
    tag('oct', off(OCT[7], 0, -18), '(±½, ±½, ±½, ±½) · κ = 1/4', 'c-mg');
    const T = targetOf(g),
      what = g.pass ? `G(1) = ${quarterStr(g.raw)} ∈ ℤ⁴` : `G(1) = ${quarterStr(g.raw)} <span class="nm">∉</span> ℤ⁴`;
    tag('gate', off(T, 0, g.d === 0 ? 30 : 22), `${what} · ${g.pass ? 'PASS' : 'BLOCKED'}`, 'c-am');
    if (G.compose) tag('comp', off(ballOf(qnum(g.comp)), 0, -22), `G<sub>b,a</sub> ∘ G<sub>a,b</sub>(1) = ${quad(g.comp)}`, 'c-ik');
    if (lens) tag('openLines', off([0, 0, -RB], 0, -18), L('三大红线：见依据栏 OPEN', 'three red lines: see OPEN in the evidence'), 'c-ik');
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
  const ball = (c, r) => [...rim(c, r, 16), ...range(16).map((k) => add(c, [r * cs((TAU * k) / 16), 0, r * sn((TAU * k) / 16)])), ...range(16).map((k) => add(c, [0, r * cs((TAU * k) / 16), r * sn((TAU * k) / 16)]))];
  const SIDE = {
    bridge: () => grow(around([...ball([0, 0, 1], 1), [-0.3, -0.3, 0], [-0.3, 0.3, 0], [RULER_END + 0.6, 0.3, 0], [RULER_END + 0.6, -0.3, 0], [6, 0.3, pillarH(3)], [4, 0.3, pillarH(2)], NPOLE]), 0.06),
    seesaw: () => grow(around([[-1.95, -1.05, 0], [1.95, -1.05, 0], [-1.95, 0.6, 0], [1.95, 0.6, 0], [-1.5, 0, 0.62 + 0.45 + COL_CAP], [1.5, 0, 0.62 + 0.45 + COL_CAP], [-1.5, 0, 0.18], [1.5, 0, 0.18], add(BRICK_O, scale(add(add(BRICK_V[0], BRICK_V[1]), BRICK_V[2]), 1.1))]), 0.06),
    heap: () => grow(around(ball(C0, RB)), 0.1),
    taiji: () => grow(around([...rim(C0, TORUS_OUT, 24, SK * 0.4), ...rim(C0, TORUS_OUT, 24, -SK * 0.4), [0, 0, 1.5], ...rim([0, 0, ZB], TB, 24)]), 0.05),
    gates: () => grow(around(ball(C0, RB)), 0.1)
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
    if (shown(tl) && !TRV.thumbMode) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    const top = TRV.thumbMode ? 18 : title.top;
    const bottom = !TRV.thumbMode && shown(bl) && bl.textContent.trim() ? Math.max(12, box.bottom - bl.getBoundingClientRect().top + 8) : 14;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    const [x0, x1, y0, y1] = SIDE[state.scene]();
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- the amber handle: the world point of the present quantity ---------- */
  function handleWorld(v) {
    switch (state.scene) {
      case 'bridge': {
        const { k, f } = split(v, 5);
        return onSphere(lerp(ST1[k].psi, ST1[Math.min(k + 1, 5)].psi, f), 0, 1.02);
      }
      case 'seesaw': {
        const ms = MS[state.X],
          K = ms.length - 1,
          { k, f } = split(Math.min(v, K), K),
          mv = lerp(ms[k], ms[Math.min(k + 1, K)], f),
          tau = tiltOf(state.X, mv);
        return add(add(PIV, scale([cs(tau), 0, -sn(tau)], -BEAM + 0.16)), scale([sn(tau), 0, cs(tau)], 0.07 + colH(mv, state.X)));
      }
      case 'heap': {
        const { k, f } = split(v, 4),
          a = lerp(HS[k].alpha, HS[Math.min(k + 1, 4)].alpha, f),
          uh = qnum(AXES[state.axis]).slice(1);
        return ballOf([cs(a), sn(a) * uh[0], sn(a) * uh[1], sn(a) * uh[2]]);
      }
      case 'taiji':
        return stereo(orbitAt(TRIGRAMS[state.tri], (clamp(v, 0, 3) * PI) / 3));
      default: {
        const list = gateList(state.filter),
          K = list.length - 1,
          { k, f } = split(clamp(v, 0, K), K),
          a = targetOf(list[k]),
          b = targetOf(list[Math.min(k + 1, K)]);
        return a.map((x, i) => lerp(x, b[i], f));
      }
    }
  }
  /** The pixel radius of the amber halo that stands in for the handle on a still. */
  const HALO_R = 11;
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    sc.begin();
    const s = state.scene;
    if (s === 'bridge') drawBridge(m);
    else if (s === 'seesaw') drawSeesaw(m);
    else if (s === 'heap') drawHeap(m);
    else if (s === 'taiji') drawTaiji(m);
    else drawGates(m);
    const here = handleWorld(state.at[s]);
    sc.bead(here, { color: P.amber, r: 6.4, key: 'current' });
    // a still has no handle button: an amber ring round the point takes its place
    if (TRV.still) sc.ring(add(here, scale(cam.D, 0.12)), { color: P.amber, r: HALO_R, normal: cam.D, key: 'halo' });
    if (!TRV.thumbMode) {
      if (s === 'bridge') tagsBridge(m);
      else if (s === 'seesaw') tagsSeesaw(m);
      else if (s === 'heap') tagsHeap(m);
      else if (s === 'taiji') tagsTaiji(m);
      else tagsGates(m);
    }
    sc.end();
    const q = sc.p(here);
    handle.hidden = TRV.still;
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels(q);
  }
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
    for (const t of list) t.style.translate = '';
    const boxes = list.map((t) => t.getBoundingClientRect());
    const free = (b, dx, dy) => {
      const left = b.left + dx,
        right = b.right + dx,
        top = b.top + dy,
        bottom = b.bottom + dy;
      if (left < bounds.left + 4 || right > bounds.right - 4 || top < bounds.top + 4 || bottom > bounds.bottom - 4) return null;
      if (occupied.some((r) => left < r.right + 3 && right > r.left - 3 && top < r.bottom + 3 && bottom > r.top - 3)) return null;
      return { left, right, top, bottom };
    };
    const STEP_X = 14;
    for (let i = 0; i < list.length; i++) {
      const b = boxes[i];
      if (!b.width) continue;
      const dx0 = clamp(0, bounds.left + 5 - b.left, bounds.right - 5 - b.right),
        row = b.height + 4,
        rows = 2 * Math.ceil(Math.min(bounds.height, 260) / row),
        cols = 2 * Math.ceil(Math.min(bounds.width, 320) / STEP_X);
      let best = null;
      for (let c = 0; c <= cols; c++) {
        const sx = Math.ceil(c / 2) * STEP_X * (c % 2 ? -1 : 1);
        if (best && abs(dx0 + sx) >= best.cost) continue;
        for (let j = 0; j <= rows; j++) {
          const dy = Math.ceil(j / 2) * row * (j % 2 ? 1 : -1),
            cost = hypot(dx0 + sx, dy);
          if (best && cost >= best.cost) break;
          const at = free(b, dx0 + sx, dy);
          if (at) {
            best = { cost, dx: dx0 + sx, dy, at };
            break;
          }
        }
      }
      if (best) {
        list[i].style.translate = best.dx + 'px ' + best.dy + 'px';
        occupied.push(best.at);
      } else list[i].hidden = true;
    }
  }

  /* ---------- the HUD, the legend and the notes ---------- */
  const SCENE_NAME = {
    bridge: [['零公理投影线 κ = 1/(1 + x²)', 'Zero-axiom projective line κ = 1/(1 + x²)'], ['切轴误差 1 + x² 与奈奎斯特腰', 'Flat-axis error 1 + x² and the Nyquist waist']],
    seesaw: [['格拉姆协体积与 X/m + m ≥ 2√X', 'Gram covolume and X/m + m ≥ 2√X'], ['四步拉锯 m* = √X', 'Four-step seesaw m* = √X']],
    heap: [['流群等价与正交倍弧', 'Heap equivalence and arc doubling'], ['空间切面 ⊥¹ → 时间一拍 ⊥²', 'Spatial slice ⊥¹ → time beat ⊥²']],
    taiji: [['克利福德分账与三拍归元', 'Clifford ledger and the three-beat return'], ['真太极与零 π S 弧', 'True Taiji and the pi-free S-arc']],
    gates: [['模 4 整除门 64 = 8 + 24 + 32', 'Mod-4 divisibility gates 64 = 8 + 24 + 32'], ['64 卦门与三大红线', '64 hexagram gates and the three red lines']]
  };
  const LENS_NAME = [['OmegaMath', 'OmegaMath'], ['跨账本', 'Cross-ledger']];
  const ACTS = { bridge: ['下一站 ▸', 'Next ▸'], seesaw: ['下一个 m ▸', 'Next m ▸'], heap: ['下一站 ▸', 'Next ▸'], taiji: ['下一拍 ▸', 'Next beat ▸'], gates: ['下一道门 ▸', 'Next gate ▸'] };
  /** Keep “= 1/2”, “≈ 0.5” and the like on one line; set ‖ in the data face. */
  const kept = (html) => html.replace(/(?:[=≈≥<>]|&lt;|&gt;) −?[\d∞][\d./]*/g, '<span class="nb">$&</span>').replace(/‖/g, '<span class="nm">‖</span>');
  function subline(m) {
    const s = state.scene,
      tiny = small();
    if (s === 'bridge') {
      const g = m.bridge;
      if (!g.st) return `κ ${approx(g.kap, 3)} · x ${approx(g.x, 2)} · 1 + x² ${approx(1 + g.x * g.x, 2)}`;
      if (!g.st.x) return L('κ = 0：x → ∞，切平面上的步长无界', 'κ = 0: x → ∞, the step on the tangent plane is unbounded');
      return tiny ? `κ = ${fstr(g.st.kap)} · 1 + x² = ${fstr(g.st.mag)} = 1/κ` : `κ = ${fstr(g.st.kap)} · x = ${g.st.xs} · ${L('球上 1×，切轴上', '1× on the sphere,')} ${fstr(g.st.mag)}× ${L('', 'on the scale')}`.replace(/ $/, '');
    }
    if (s === 'seesaw') {
      const g = m.seesaw;
      if (!g.E) return `X = ${g.X} · m ${approx(g.mv, 1)}`;
      const at = g.m === ROOT[g.X];
      return `X = ${g.X} · m = ${g.m} · X/m + m = ${fstr(g.E)} ${at ? `= 2√X` : `> ${2 * ROOT[g.X]}`}`;
    }
    if (s === 'heap') {
      const g = m.heap;
      if (!g.st) return `κ(q₀, q₁) ${approx(cs(g.alpha) ** 2, 3)}`;
      return tiny ? `κ₁ = ${fstr(g.st.k01)} · κ₂ = ${fstr(g.st.k02)}` : `κ(q₀, q₁) = ${fstr(g.st.k01)} · κ(q₀, q₂) = ${fstr(g.st.k02)} = (2κ₁ − 1)²`;
    }
    if (s === 'taiji') {
      const g = m.taiji;
      if (g.beat == null) return `t ${approx(g.v * 60, 0)}° · κ₊ + κ₋ = 1`;
      const q = g.tri.pw[g.beat];
      return tiny ? `h${['⁰', '¹', '²', '³'][g.beat]} = ${quad(q)}` : `${triName(g.tri.i)} · h${['⁰', '¹', '²', '³'][g.beat]} = ${quad(q)} · κ₊ + κ₋ = ${fstr(plus(kPlus(q), kMinus(q)))}`;
    }
    const g = m.gates.g;
    return tiny ? `d<sub>H</sub> = ${g.d} · ${g.pass ? 'PASS' : 'BLOCKED'}` : `${triName(g.a)} · ${triName(g.b)} · d<sub>H</sub> = ${g.d} · ${g.pass ? L('整除 4 · PASS', 'divisible by 4 · PASS') : L('余 2 · BLOCKED', 'remainder 2 · BLOCKED')}`;
  }
  function legendItems() {
    const lens = state.lens;
    switch (state.scene) {
      case 'bridge':
        return [['cy', lens ? L('内在一倍的测地步', 'intrinsic one-fold step') : L('球上一步 · 赤道 · 素旋子', 'sphere step · equator · prime rotors')], ['mg', lens ? L('切轴误差 1 + x²', 'flat-axis error 1 + x²') : L('切轴上同一步 · 1 + x²', 'same step on the scale · 1 + x²')], ['vi', L('射影球', 'projective sphere')], ['am', L('当前站', 'current station')]];
      case 'seesaw':
        return [['cy', 'X/m · ' + L('圆弧接力', 'arc relay')], ['mg', L('分母税 m', 'denominator tax m')], ['vi', L('横梁 · 格拉姆砖', 'beam · Gram brick')], ['am', L('当前 m', 'current m')]];
      case 'heap':
        return [['cy', L('第一步 q₀ → q₁ · κ = 1/2 壳', 'first step q₀ → q₁ · shell κ = 1/2')], ['mg', L('第二步 q₁ → q₂', 'second step q₁ → q₂')], ['vi', L('平移后的三点（虚线）', 'transported triple (dashed)')], ['am', 'q₁']];
      case 'taiji':
        return [['cy', lens ? L('阳体 V₊ · C₊', 'Yang body V₊ · C₊') : 'V₊ · C₊'], ['mg', lens ? L('阴体 V₋ · C₋', 'Yin body V₋ · C₋') : 'V₋ · C₋'], ['vi', L('环面 · 三拍轨道', 'torus · three-beat orbit')], ['am', L('当前拍', 'current beat')]];
      default:
        return [['cy', L('1 · PASS', '1 · PASS')], ['vi', L('轴极 · PASS', 'axial poles · PASS')], ['mg', L('半整数壳 · BLOCKED', 'half-integer shell · BLOCKED')], ['am', L('当前门', 'current gate')]];
    }
  }
  function hud(m) {
    $('hudBig').innerHTML = kept(L(...SCENE_NAME[state.scene][state.lens]));
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const b = $('stageAct'),
      html = L(...ACTS[state.scene]);
    b.hidden = TRV.still;
    if (b.innerHTML !== html) b.innerHTML = html;
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. Short
      notes carry no sub- or superscript markup (they would overflow the two-line note of a figure). */
  function noteOf(m) {
    const s = state.scene,
      two = (zh, en) => [zh, en];
    if (s === 'bridge') {
      const g = m.bridge,
        st = g.st,
        t = st ? (st.x ? `κ = ${fstr(st.kap)}，x = ${st.xs}，1 + x² = ${fstr(st.mag)}` : 'κ = 0，x = ∞') : `κ ≈ ${fix(g.kap, 2)}，x ≈ ${fix(g.x, 2)}，1 + x² ≈ ${fix(1 + g.x * g.x, 2)}`,
        te = st ? (st.x ? `κ = ${fstr(st.kap)}, x = ${st.xs}, 1 + x² = ${fstr(st.mag)}` : 'κ = 0, x = ∞') : `κ ≈ ${fix(g.kap, 2)}, x ≈ ${fix(g.x, 2)}, 1 + x² ≈ ${fix(1 + g.x * g.x, 2)}`;
      return {
        long: two(`紫色的球立在切平面上，从北极 N 投影：半角 ψ 的点落在平直刻度的 2x 处，x = tan ψ。青色短弧是球上的一步 δψ，品红短段是它在刻度上的像，长 1 + x² = 1/κ 倍；品红柱高与 1 + x² 成正比。现在 ${t}。青色赤道 κ = 1/2 是 x = 1 的自对偶腰，青色螺线是素旋子 p = 2 … 13。`, `The violet sphere stands on its tangent plane and is projected from the north pole N: the point of half-angle ψ lands at 2x on the flat scale, x = tan ψ. The short cyan arc is one step δψ on the sphere, the short magenta piece its image on the scale, 1 + x² = 1/κ times as long; the magenta pillars are proportional to 1 + x². Now ${te}. The cyan equator κ = 1/2 is the self-dual waist x = 1, and the cyan coil carries the prime rotors p = 2 … 13.`),
        fig: two(`${t}：球上的一步是 1 倍，刻度上的同一步是 1 + x² = 1/κ 倍。`, `${te}: a step counts once on the sphere and 1 + x² = 1/κ times on the scale.`)
      };
    }
    if (s === 'seesaw') {
      const g = m.seesaw,
        t = g.E ? `X = ${g.X}，m = ${g.m}，X/m + m = ${fstr(g.E)}` : `X = ${g.X}，m ≈ ${fix(g.mv, 1)}，X/m + m ≈ ${fix(g.X / g.mv + g.mv, 2)}`,
        te = g.E ? `X = ${g.X}, m = ${g.m}, X/m + m = ${fstr(g.E)}` : `X = ${g.X}, m ≈ ${fix(g.mv, 1)}, X/m + m ≈ ${fix(g.X / g.mv + g.mv, 2)}`;
      return {
        long: two(`m 段青色圆弧从 0 接力到 1；品红柱是中途分母税 m，青色柱是端点余数 X/m，横梁向重的一边倾。两者相等时 m = √X，X/m + m 取最小值 2√X。现在 ${t}。后面的紫色砖由 1、pHalf、qHalf 张成，体积平方 det G₃ = 1/4；前面的阿代尔账本把 ln|r|ᵥ 竖起，加起来为 0。`, `m cyan arcs relay 0 to 1; the magenta column is the mid-chain denominator tax m, the cyan column the endpoint remainder X/m, and the beam tilts towards the heavier side. They are equal at m = √X, where X/m + m takes its least value 2√X. Now ${te}. The violet brick behind is spanned by 1, pHalf and qHalf, with squared volume det G₃ = 1/4; the adelic ledger in front stands the ln|r|ᵥ up, and they add up to 0.`),
        fig: two(`${t}：X/m + m ≥ 2√X，等号恰在 m = √X。`, `${te}: X/m + m ≥ 2√X, with equality exactly at m = √X.`)
      };
    }
    if (s === 'heap') {
      const g = m.heap,
        st = g.st,
        u = AXIS_NAME[state.axis],
        k1 = cs(g.alpha) ** 2,
        k2 = (2 * k1 - 1) ** 2,
        t = st ? `κ(q₀, q₁) = ${fstr(st.k01)}，κ(q₀, q₂) = ${fstr(st.k02)}` : `r ≈ ${fix(Math.tan(g.alpha), 2)}，κ₁ ≈ ${fix(k1, 2)}，κ₂ ≈ ${fix(k2, 2)}`,
        te = st ? `κ(q₀, q₁) = ${fstr(st.k01)}, κ(q₀, q₂) = ${fstr(st.k02)}` : `r ≈ ${fix(Math.tan(g.alpha), 2)}, κ₁ ≈ ${fix(k1, 2)}, κ₂ ≈ ${fix(k2, 2)}`;
      return {
        long: two(`转动向量球：中心是 q₀ = [1:0:0:0]，青色壳是 κ = 1/2，紫色边界是 κ = 0（对径点粘合）。青色一步从 q₀ 沿 u = ${u} 走到 q₁ = [1 : r·u]，品红第二步 q₂ = [q₁, q₀, q₁] 把弧长加倍：κ₂ = (2κ₁ − 1)²。现在 ${t}。[q₀, q₁, q₂] 与 q₁ 同线，所以 (q₀, q₁) 与 (q₁, q₂) 等价；紫色虚线是平移对 (g, h) 搬过去的三点，κ 不变。`, `The rotation-vector ball: the centre is q₀ = [1:0:0:0], the cyan shell κ = 1/2 and the violet boundary κ = 0 (antipodes glued). The cyan step goes from q₀ along u = ${u} to q₁ = [1 : r·u], and the magenta second step q₂ = [q₁, q₀, q₁] doubles the arc: κ₂ = (2κ₁ − 1)². Now ${te}. [q₀, q₁, q₂] lies on the line of q₁, so (q₀, q₁) and (q₁, q₂) are equivalent; the dashed violet triple is carried by the transport pair (g, h), with κ kept.`),
        fig: two(`${t}：第二步把弧长加倍，κ₂ = (2κ₁ − 1)²。`, `${te}: the second step doubles the arc, κ₂ = (2κ₁ − 1)².`)
      };
    }
    if (s === 'taiji') {
      const g = m.taiji,
        t = g.beat != null ? `h 的第 ${g.beat} 拍 = ${quad(g.tri.pw[g.beat])}` : `${TRIGRAMS[state.tri].zh} · t ≈ ${fix(g.v * 60, 0)}°`,
        te = g.beat != null ? `beat ${g.beat} of h = ${quad(g.tri.pw[g.beat])}` : `${TRIGRAMS[state.tri].en} · t ≈ ${fix(g.v * 60, 0)}°`;
      return {
        long: two(`紫色克利福德环面 κ₊ = 1/2 切开一角：切口里青色圆盘是阳体 V₊，围着它的品红是阴体 V₋；青色 C₊ 与品红 C₋ 互锁一次。紫色八个点是八卦旋子 h/2，紫色圆是 ${triName(g.tri.i)} 的三拍轨道 1 → h → h² → h³ = −8 ~ 1。现在 ${t}。底盘上两名跑者同时越过 u = 1/2 的零折痕。`, `The violet Clifford torus κ₊ = 1/2 with a wedge cut out: in the cut the cyan discs are the Yang body V₊ and the magenta round them the Yin body V₋; the cyan C₊ and the magenta C₋ link once. The eight violet points are the trigram rotors h/2, and the violet circle is the three-beat orbit of ${triName(g.tri.i)}, 1 → h → h² → h³ = −8 ~ 1. Now ${te}. On the base the two runners cross the zero crease u = 1/2 together.`),
        fig: two(`${t}：三拍后 h³ = −8，与 1 同线；κ₊ + κ₋ = 1。`, `${te}: after three beats h³ = −8, on the line of 1; κ₊ + κ₋ = 1.`)
      };
    }
    const g = m.gates.g,
      t = `${triName(g.a)} · ${triName(g.b)}，d = ${g.d}，G(1) = ${quarterStr(g.raw)}`,
      te = `${triName(g.a)} · ${triName(g.b)}, d = ${g.d}, G(1) = ${quarterStr(g.raw)}`;
    return {
      long: two(`同一个转动向量球：中心青色是 1，紫色轴极是 i、j、k，品红立方体的八个角是半整数单位（κ = 1/4 的壳）。G(1) = h<sub>a</sub>·<span class="ob">h</span><sub>b</sub>/4：汉明距离为偶数时四个坐标都整除 4，落回 ℤ⁴（PASS）；为奇数时都是 ±2，挡在半整数壳上（BLOCKED）。现在 ${t}。64 = 8 + 24 + 32。`, `The same rotation-vector ball: the cyan centre is 1, the violet axial poles are i, j and k, and the eight corners of the magenta cube are the half-integer units (the shell κ = 1/4). G(1) = h<sub>a</sub>·<span class="ob">h</span><sub>b</sub>/4: at even Hamming distance all four coordinates divide by 4 and land back in ℤ⁴ (PASS); at odd distance all are ±2 and stop on the half-integer shell (BLOCKED). Now ${te}. 64 = 8 + 24 + 32.`),
      fig: two(`${t}：${g.pass ? '整除 4，落回整数格' : '余 2，挡在半整数壳上'}。`, `${te}: ${g.pass ? 'divisible by 4, back in the integer lattice' : 'remainder 2, stopped on the half-integer shell'}.`)
    };
  }

  /* ---------- the strip ---------- */
  const PAD = [42, 12, 10, 22];
  /** The plot of card 5, kept so that a click on a cell of its grid picks that gate. */
  let gateGrid = null;
  /** Clip later drawing to the inner box of a plot. */
  const clip = (g, fn) => {
    g.ctx.save();
    g.ctx.beginPath();
    g.ctx.rect(g.pl, g.pt, g.iw, g.ih);
    g.ctx.clip();
    fn();
    g.ctx.restore();
  };
  /** Two panels side by side on one canvas: [left pad, right pad]. */
  const halves = (cv, share = 0.5) => {
    const W = cv.clientWidth,
      cut = Math.round(W * share);
    return [[PAD[0], W - cut + 8, PAD[2], PAD[3]], [cut + PAD[0], PAD[1], PAD[2], PAD[3]]];
  };
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot'),
      s = state.scene;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const narrow = cv.clientWidth < 420;
    gateGrid = null;
    if (s === 'bridge') {
      const g0 = m.bridge;
      $('plotTitle').textContent = L('放大率 M(x) = 1 + x² = 1/κ · 切比雪夫阶梯 |ψ(X) − X|/√X', 'Magnification M(x) = 1 + x² = 1/κ · Chebyshev staircase |ψ(X) − X|/√X');
      $('plotMeta').textContent = g0.st ? `x = ${g0.st.xs}` : `x ${approx(g0.x, 2)}`;
      const [pa, pb] = halves(cv, 0.48);
      const g = kit.plot(cv, { x: [0, 3.3], y: [0, 12.5], pad: pa });
      g.axes({ xTicks: [[0, '0'], [0.5, '½'], [1, '1'], [2, '2'], [3, '3']], yTicks: [1, 2, 5, 10] });
      clip(g, () => {
        g.line(sample(80, (u) => [3.3 * u, 1 + (3.3 * u) ** 2]), P.magenta, { width: 2 });
        g.hline(1, P.cyan, { dash: [3, 3], alpha: 0.8 });
      });
      ST1.forEach((st) => st.x && g.dot(fval(st.x), fval(st.mag), st.k === 2 ? P.cyan : P.magenta, 3.6));
      if (g0.st && g0.st.x) g.dot(fval(g0.st.x), fval(g0.st.mag), P.amber, 6, { ring: true, width: 2 });
      else if (!g0.st) g.dot(Math.min(g0.x, 3.3), Math.min(1 + g0.x * g0.x, 12.4), P.amber, 6, { ring: true, width: 2 });
      g.text(3.25, 11.6, 'M(x) = 1 + x²', P.magenta, { align: 'right', size: 10 });
      g.text(3.25, 1.7, L('球上 1×', '1× on the sphere'), P.cyan, { align: 'right', size: 9.5 });
      const h = kit.plot(cv, { x: [0, 100], y: [0, 1.6], pad: pb, clear: false });
      h.axes({ xTicks: narrow ? [0, 50, 100] : [0, 25, 50, 75, 100], yTicks: [0, 0.5, 1, 1.5] });
      clip(h, () => {
        h.line(CHEB.pts, P.cyan, { width: 1.5 });
        h.line(SCHOENFELD, P.violet, { width: 1.5, dash: [4, 3] });
      });
      h.text(98, 1.48, '|ψ(X) − X|/√X', P.cyan, { align: 'right', size: 10 });
      if (!narrow) h.text(98, 1.0, L('舍恩菲尔德界（X ≥ 73.2）', 'Schoenfeld bound (X ≥ 73.2)'), P.violet, { align: 'right', size: 9.5 });
      return;
    }
    if (s === 'seesaw') {
      const g0 = m.seesaw,
        X = g0.X,
        r = ROOT[X],
        top = 3 * r;
      $('plotTitle').textContent = L(`E(m) = X/m + m（X = ${X}）：最小值 2√X = ${2 * r} 恰在 m = √X = ${r}`, `E(m) = X/m + m (X = ${X}): least value 2√X = ${2 * r} exactly at m = √X = ${r}`);
      $('plotMeta').textContent = g0.E ? `E = ${fstr(g0.E)}` : `m ${approx(g0.mv, 1)}`;
      const g = kit.plot(cv, { x: [1, X], y: [0, top], pad: PAD, logX: true });
      g.axes({ xTicks: g0.ms.filter((mm, i) => !narrow || i % 2 === 0 || mm === r).map((mm) => [mm, String(mm)]), yTicks: [0, r, 2 * r, 3 * r] });
      const curve = (f) => sample(120, (u) => {
        const mm = Math.exp(Math.log(X) * u);
        return [mm, f(mm)];
      });
      clip(g, () => {
        g.line(curve((mm) => X / mm), P.cyan, { width: 1.5 });
        g.line(curve((mm) => mm), P.magenta, { width: 1.5 });
        g.line(curve((mm) => X / mm + mm), P.ink, { width: 2.2 });
        g.hline(2 * r, P.ink, { dash: [3, 3], alpha: 0.6 });
        g.vline(r, P.ink, { dash: [3, 3], alpha: 0.6 });
      });
      g0.ms.forEach((mm) => X / mm + mm <= top && g.dot(mm, X / mm + mm, mm === r ? P.cyan : P.ink, 3.4));
      const ev = X / g0.mv + g0.mv;
      if (ev <= top) g.dot(g0.mv, ev, P.amber, 6.2, { ring: true, width: 2 });
      g.text(r, 2 * r - top * 0.08, `2√X = ${2 * r}`, P.ink, { align: 'center', size: 10 });
      g.text(X * 0.92, top * 0.92, 'X/m + m', P.ink, { align: 'right', size: 10 });
      if (!narrow) {
        g.text(X / (top * 0.85), top * 0.85, ' X/m', P.cyan, { size: 10 });
        g.text(top * 0.8, top * 0.8 + top * 0.07, 'm', P.magenta, { align: 'right', size: 10 });
      }
      return;
    }
    if (s === 'heap') {
      const g0 = m.heap;
      $('plotTitle').textContent = L('倍弧抛物线 κ₂ = (2κ₁ − 1)²：κ₁ = 1/2 ↦ κ₂ = 0', 'Doubling parabola κ₂ = (2κ₁ − 1)²: κ₁ = 1/2 ↦ κ₂ = 0');
      $('plotMeta').textContent = g0.st ? `κ₁ = ${fstr(g0.st.k01)} · κ₂ = ${fstr(g0.st.k02)}` : '…';
      const g = kit.plot(cv, { x: [0, 1], y: [0, 1.08], pad: PAD });
      g.axes({ xTicks: [[0, '0'], [0.2, '1/5'], [0.5, '1/2'], [0.8, '4/5'], [1, '1']], yTicks: [[0, '0'], [0.36, '9/25'], [1, '1']], xLabel: 'κ₁', yLabel: 'κ₂' });
      g.line(sample(100, (u) => [u, (2 * u - 1) ** 2]), P.violet, { width: 2 });
      HS.forEach((h) => {
        const k1 = cs(h.alpha) ** 2;
        g.dot(k1, (2 * k1 - 1) ** 2, P.cyan, 3.6);
      });
      g.dot(0.5, 0, P.magenta, 5);
      const k1 = cs(g0.alpha) ** 2;
      g.dot(k1, (2 * k1 - 1) ** 2, P.amber, 6.4, { ring: true, width: 2 });
      g.text(0.52, 0.12, L('⊥¹ ↦ ⊥²：κ₂ = 0', '⊥¹ ↦ ⊥²: κ₂ = 0'), P.magenta, { size: 10 });
      return;
    }
    if (s === 'taiji') {
      const g0 = m.taiji;
      $('plotTitle').textContent = L('κ₊ + κ₋ ≡ 1 与 κ(1, ·)：1 → 1/4 → 1/4 → 1 · 两名跑者同时越过 u = 1/2', 'κ₊ + κ₋ ≡ 1 and κ(1, ·): 1 → 1/4 → 1/4 → 1 · the two runners cross u = 1/2 together');
      $('plotMeta').textContent = g0.beat != null ? `h${['⁰', '¹', '²', '³'][g0.beat]}` : `t ${approx(g0.v * 60, 0)}°`;
      const [pa, pb] = halves(cv, 0.55);
      const g = kit.plot(cv, { x: [0, 3], y: [0, 1.12], pad: pa });
      g.axes({ xTicks: [[0, '1'], [1, 'h'], [2, 'h²'], [3, 'h³']], yTicks: [[0, '0'], [0.25, '1/4'], [0.5, '1/2'], [1, '1']] });
      const kp = (v) => cs((v * PI) / 3) ** 2 + sn((v * PI) / 3) ** 2 / 3;
      g.line(sample(90, (u) => [3 * u, kp(3 * u)]), P.cyan, { width: 1.6 });
      g.line(sample(90, (u) => [3 * u, 1 - kp(3 * u)]), P.magenta, { width: 1.6 });
      g.line(sample(90, (u) => [3 * u, cs(u * PI) ** 2]), P.violet, { width: 1.8 });
      g.hline(1, P.ink, { dash: [4, 3], alpha: 0.7 });
      [0, 1, 2, 3].forEach((k) => g.dot(k, cs((k * PI) / 3) ** 2, P.violet, 3.6));
      g.vline(g0.v, P.amber, { alpha: 0.9, width: 1.4 });
      if (!narrow) g.text(2.95, 1.06, 'κ₊ + κ₋ = 1', P.ink, { align: 'right', size: 9.5 });
      const h = kit.plot(cv, { x: [0, 1], y: [0, 1.12], pad: pb, clear: false });
      h.axes({ xTicks: [[0, '0'], [0.5, '½'], [1, '1']], yTicks: [[0, '0'], [0.5, '½'], [1, '1']] });
      h.line(sample(90, (u) => [u, runnerS(u)[0]]), P.cyan, { width: 1.8 });
      h.line(sample(90, (u) => [u, runnerO(u)[0]]), P.violet, { width: 1.6, dash: [5, 3] });
      h.dot(0.5, 0.5, P.ink, 3.6);
      const sv = g0.v / 3;
      h.vline(sv, P.amber, { alpha: 0.9, width: 1.4 });
      if (!narrow) h.text(0.04, 1.02, L('u(s)：S 线跑者 · 外圈跑者', 'u(s): S-line runner · outer runner'), P.dim, { size: 9.5 });
      return;
    }
    const G = m.gates,
      cur = G.g;
    $('plotTitle').textContent = L('8 × 8 卦门矩阵（点格子选门）· 罗宾余量 σ(M)/M < exp(γ)·ln ln M', '8 × 8 gate matrix (click a cell to pick a gate) · Robin margin σ(M)/M < exp(γ)·ln ln M');
    $('plotMeta').textContent = `${STRATA[0]} + ${STRATA[2]} PASS · ${STRATA[1] + STRATA[3]} BLOCKED`;
    const [pa, pb] = halves(cv, narrow ? 0.5 : 0.42);
    const g = kit.plot(cv, { x: [0, 8], y: [0, 8], pad: [pa[0] - 16, pa[1], pa[2], pa[3]], equal: true });
    const inList = new Set(G.list.map((x) => x.key));
    for (const x of GATES) {
      const col = x.d === 0 ? P.cyan : x.d === 2 ? P.violet : P.magenta,
        y = 7 - x.a;
      g.rect(x.b + 0.06, y + 0.06, x.b + 0.94, y + 0.94, col, { alpha: inList.has(x.key) ? 0.75 : 0.16 });
    }
    g.rect(cur.b + 0.02, 7 - cur.a + 0.02, cur.b + 0.98, 7 - cur.a + 0.98, P.amber, { fill: false, stroke: P.amber, width: 2 });
    for (let k = 0; k < 8; k++) {
      g.text(k + 0.5, -0.35, TRIGRAMS[k].en.slice(0, narrow ? 1 : 2), P.dim, { align: 'center', size: 8.5 });
      g.text(-0.15, 7 - k + 0.5, TRIGRAMS[k].en.slice(0, narrow ? 1 : 2), P.dim, { align: 'right', size: 8.5 });
    }
    gateGrid = g;
    const h = kit.plot(cv, { x: [0.4, 3.6], y: [0, 5.6], pad: pb, clear: false });
    h.axes({ xTicks: PRIMORIALS.map((p, i) => [i + 1, narrow ? `M${SUB_K[p.k]}` : `M${SUB_K[p.k]} = ${p.M}`]), yTicks: [0, 1, 2, 3, 4, 5] });
    PRIMORIALS.forEach((p, i) => {
      const x = i + 1,
        now = p.k === G.prim.k;
      h.rect(x - 0.22, 0, x + 0.22, fval(p.ratio), P.cyan, { alpha: now ? 0.75 : 0.35, stroke: now ? P.amber : P.cyan, width: now ? 2 : 1 });
      h.line([[x - 0.3, p.bound], [x + 0.3, p.bound]], P.ink, { width: 2 });
      if (!narrow || now) h.text(x, p.bound + 0.32, fix(p.bound, 4), P.ink, { align: 'center', size: 9 });
      if (!narrow || now) h.text(x, fval(p.ratio) - 0.32, fix(fval(p.ratio), 4), now ? P.amber : P.cyan, { align: 'center', size: 9 });
    });
  }

  /* ---------- readouts ---------- */
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      lens = state.lens;
    let rows;
    if (s === 'bridge') {
      const g = m.bridge,
        st = g.st;
      rows = {
        keyL: L('本卡守住的量', 'What the card keeps'),
        key: st ? (st.x ? `κ·(1 + x²) = ${fstr(times(st.kap, st.mag))}` : 'κ = 0 · x = ∞') : `κ ${approx(g.kap, 3)}`,
        sub: ` · ${L(...SCENE_NAME.bridge[lens])}`,
        l: [L('κ · x · 1 + x² = 1/κ', 'κ · x · 1 + x² = 1/κ'), L('球上一步 · 刻度上同一步', 'one step on the sphere · the same step on the scale'), 'kappaJetAt(1) = ⟨κ, κ′, κ″/2⟩', L('|ψ(X) − X|/√X：X = 100 · 2 ≤ X ≤ 100 的上确界', '|ψ(X) − X|/√X: X = 100 · supremum on 2 ≤ X ≤ 100'), L('素旋子相位 −γ₁ ln p（模 360°）', 'prime-rotor phases −γ₁ ln p (mod 360°)')],
        v: [
          st ? `${fstr(st.kap)} · ${st.xs} · ${st.mag ? fstr(st.mag) : '∞'}` : `${approx(g.kap, 3)} · ${approx(g.x, 2)}`,
          st ? `1× · ${st.mag ? fstr(st.mag) + '×' : '∞'}` : `1× · ${approx(1 + g.x * g.x, 2)}×`,
          tuple(JET1),
          `${approx(CHEB.at100, 4)} · ${approx(CHEB.sup, 3)} (X → ${fix(CHEB.at, 0)}⁻)`,
          PRIMES6.map((p) => `${p}: ≈ ${fix((((-GAMMA1 * Math.log(p)) % TAU) + TAU) % TAU / DEG, 0)}°`).join(' · ')
        ]
      };
    } else if (s === 'seesaw') {
      const g = m.seesaw,
        X = g.X,
        r = ROOT[X];
      rows = {
        keyL: L('本卡守住的量', 'What the card keeps'),
        key: g.E ? `X/m + m = ${fstr(g.E)} ${g.m === r ? '= 2√X' : `> 2√X = ${2 * r}`}` : `m ${approx(g.mv, 2)}`,
        sub: ` · ${L(...SCENE_NAME.seesaw[lens])}`,
        l: [L('端点余数 X/m · 中途分母税 m', 'endpoint remainder X/m · mid-chain tax m'), L('超出最小值 E − 2√X', 'excess over the least value E − 2√X'), 'detGram3(1, pHalf, qHalf)', L('r = X/m 的各位绝对值', 'absolute values of r = X/m'), L('乘积 |r|∞ ∏ |r|ₚ', 'product |r|∞ ∏ |r|ₚ')],
        v: [
          g.E ? `${fstr(frac(B(X), B(g.m)))} · ${g.m}` : `${approx(X / g.mv, 2)} · ${approx(g.mv, 2)}`,
          g.E ? fstr(minus(g.E, whole(2 * r))) : approx(X / g.mv + g.mv - 2 * r, 3),
          fstr(GRAM),
          g.ad ? placeStr(g.ad) : '…',
          g.ad ? fstr(g.ad.prod) : '…'
        ]
      };
    } else if (s === 'heap') {
      const g = m.heap,
        st = g.st;
      rows = {
        keyL: L('本卡守住的量', 'What the card keeps'),
        key: st ? `κ(q₀, q₂) = (2κ(q₀, q₁) − 1)² = ${fstr(st.k02)}` : `κ(q₀, q₁) ${approx(cs(g.alpha) ** 2, 3)}`,
        sub: ` · ${L(...SCENE_NAME.heap[lens])}`,
        l: ['q₀ · q₁ · q₂', 'κ(q₀, q₁) · κ(q₁, q₂) · κ(q₀, q₂)', '[q₀, q₁, q₂] = q₀·<span class="ob">q</span>₁·q₂', L(`平移对 (g, h) = ${PAIRS[g.pair].label} 后的 κ`, `κ after the transport pair (g, h) = ${PAIRS[g.pair].label}`), '[q₀, g, h] · [q₁, g, h] · [q₂, g, h]'],
        v: st
          ? [
              `${proj(st.q0)} · ${proj(st.q1)} · ${proj(st.q2)}`,
              `${fstr(st.k01)} · ${fstr(st.k12)} · ${fstr(st.k02)}`,
              `${quad(st.bracket)} ${st.equiv ? L('与 q₁ 同线', 'on the line of q₁') : L('不与 q₁ 同线', 'off the line of q₁')}`,
              `${fstr(st.kt01)} = κ(q₀, q₁) · ${fstr(st.kt02)} = κ(q₀, q₂)`,
              `${proj(prim(st.t0))} · ${proj(prim(st.t1))} · ${proj(prim(st.t2))}`
            ]
          : ['…', '…', '…', '…', '…']
      };
    } else if (s === 'taiji') {
      const g = m.taiji,
        k = g.beat,
        q = k != null ? g.tri.pw[k] : null;
      rows = {
        keyL: L('本卡守住的量', 'What the card keeps'),
        key: q ? (k === 3 ? `h³ = ${quad(q)} ~ [1:0:0:0]` : `κ₊ + κ₋ = ${fstr(plus(kPlus(q), kMinus(q)))}`) : `t ${approx(g.v * 60, 0)}°`,
        sub: ` · ${L(...SCENE_NAME.taiji[lens])}`,
        l: [L(`${triName(g.tri.i)} 的旋子 h 与当前拍`, `rotor h of ${triName(g.tri.i)} and the current beat`), 'κ₊ · κ₋ · κ₊ + κ₋', 'κ(1, hᵏ), k = 0, 1, 2, 3', L('S 线跑者 u · 外圈跑者 u（s = t/π）', 'S-line runner u · outer runner u (s = t/π)'), 'Lk(C₊, C₋)'],
        v: [
          `h = ${quad(g.tri.h)} · ${q ? `h${['⁰', '¹', '²', '³'][k]} = ${quad(q)}` : '…'}`,
          q ? `${fstr(kPlus(q))} · ${fstr(kMinus(q))} · ${fstr(plus(kPlus(q), kMinus(q)))}` : '…',
          g.tri.pw.map((p) => fstr(kapQ(Q1, p))).join(' → '),
          `${approx(runnerS(g.v / 3)[0], 3)} · ${approx(runnerO(g.v / 3)[0], 3)}`,
          '+1'
        ]
      };
    } else {
      const G = m.gates,
        g = G.g,
        p = G.prim;
      rows = {
        keyL: L('本卡守住的量', 'What the card keeps'),
        key: `G(1) = ${quarterStr(g.raw)} ${g.pass ? '∈ ℤ⁴ · PASS' : '<span class="nm">∉</span> ℤ⁴ · BLOCKED'}`,
        sub: ` · ${L(...SCENE_NAME.gates[lens])}`,
        l: [L('内卦 a · 外卦 b · d<sub>H</sub> · 寄存器 N', 'inner a · outer b · d<sub>H</sub> · register N'), L('h<sub>a</sub>·<span class="ob">h</span><sub>b</sub> · 模 4 余数', 'h<sub>a</sub>·<span class="ob">h</span><sub>b</sub> · remainder mod 4'), L('κ(1, G(1)) · 64 个门的分层', 'κ(1, G(1)) · strata of the 64 gates'), L('配对双门 G<sub>b,a</sub> ∘ G<sub>a,b</sub>(1)', 'paired gates G<sub>b,a</sub> ∘ G<sub>a,b</sub>(1)'), `σ(M${SUB_K[p.k]})/M${SUB_K[p.k]} · e<sup>γ</sup> ln ln M${SUB_K[p.k]}`],
        v: [
          `${triName(g.a)} · ${triName(g.b)} · ${g.d} · N = ${g.N}`,
          `${quad(g.raw)} · ${quad(g.mod4)}`,
          `${fstr(g.kap)} · ${STRATA.join(' + ')}`,
          `${quad(g.comp)} ∈ ℤ⁴${G.compose ? '' : L('（未显示）', ' (not shown)')}`,
          `${fstr(p.ratio)} ${approx(fval(p.ratio), 4)} &lt; e<sup>γ</sup> ln ln M${SUB_K[p.k]} ${approx(p.bound, 4)}`
        ]
      };
    }
    put('roKeyL', rows.keyL);
    put('roKey', rows.key);
    put('roKeySub', rows.sub);
    rows.l.forEach((x, i) => put('roL' + (i + 1), x));
    rows.v.forEach((x, i) => put('roV' + (i + 1), x));
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[lens])} <strong>${L(...SCENE_NAME[s][lens])}</strong>`);
    const pill = {
      bridge: ['κ', m.bridge.st ? fstr(m.bridge.st.kap) : '…'],
      seesaw: ['m', m.seesaw.m != null ? String(m.seesaw.m) : '…'],
      heap: ['κ₂', m.heap.st ? fstr(m.heap.st.k02) : '…'],
      taiji: ['h', m.taiji.beat != null ? ['⁰', '¹', '²', '³'][m.taiji.beat] : '…'],
      gates: ['d<sub>H</sub>', String(m.gates.g.d)]
    }[s];
    put('keyPill', `${pill[0]} <strong>${pill[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄或用方向键改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle or use the arrow keys · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      bridge: 'κ = cos²ψ = 1/(1 + x²) · x = tan ψ · dx/dψ = 1 + x²',
      seesaw: 'X/m + m − 2√X = (√(X/m) − √m)² ≥ 0',
      heap: 'q₂ = [q₁, q₀, q₁] = q₁·<span class="ob">q</span>₀·q₁ · κ₂ = (2κ₁ − 1)²',
      taiji: 'h = 1 + v, v² = −3 · h² = −2 + 2v · h³ = −8',
      gates: 'G<sub>a,b</sub>(1) = h<sub>a</sub>·<span class="ob">h</span><sub>b</sub>/4 · Re = (4 − 2d<sub>H</sub>)/4'
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(lens === 1));
    for (const el of document.querySelectorAll('#ctlPanel .grp')) el.hidden = el.dataset.scene !== s;
    stationChips.set(m.bridge.st ? String(m.bridge.st.k) : null, true);
    scaleChips.set(String(state.X), true);
    syncStepChips();
    stepChips.set(m.seesaw.m != null ? String(m.seesaw.k) : null, true);
    axisChips.set(String(state.axis), true);
    radChips.set(m.heap.st ? String(m.heap.k) : null, true);
    pairChips.set(String(state.pair), true);
    triChips.set(String(state.tri), true);
    beatChips.set(m.taiji.beat != null ? String(m.taiji.beat) : null, true);
    innerChips.set(String(m.gates.g.a), true);
    outerChips.set(String(m.gates.g.b), true);
    filterChips.set(state.filter, true);
    composeChips.set(state.compose ? 'on' : 'off', true);
    primChips.set(String(state.prim), true);
  }
  function readNote() {
    const lens = state.lens;
    switch (state.scene) {
      case 'bridge':
        return lens
          ? L('读法（MODEL）：κ = 1/2 是自对偶的腰，x ↦ 1/x 交换 κ 与 1 − κ；离腰越远，平直刻度把同一角误差放大 1 + x² 倍。Re(ρ) = 1/2 是冻结的黎曼猜想（依据栏），本页的 |ψ(X) − X|/√X 只是 X ≤ 100 的数值。', 'Reading (MODEL): κ = 1/2 is the self-dual waist, and x ↦ 1/x swaps κ and 1 − κ; away from the waist the flat scale stretches the same angular error 1 + x² times. Re(ρ) = 1/2 is the frozen Riemann hypothesis (evidence panel); |ψ(X) − X|/√X here is only numbers for X ≤ 100.')
          : L(`x = tan ψ，dx/dψ = 1 + x² = 1/κ；κ = 1/(1 + x²) 在 x = 1 处的二阶射流是 ${tuple(JET1)}。κ = 0 是无穷远点：cayley_antipodal_closure 给出 κ(p, 0) = 0。`, `x = tan ψ, dx/dψ = 1 + x² = 1/κ; the second-order jet of κ = 1/(1 + x²) at x = 1 is ${tuple(JET1)}. κ = 0 is the point at infinity: cayley_antipodal_closure gives κ(p, 0) = 0.`);
      case 'seesaw':
        return lens
          ? L('读法（MODEL）：端点余数 X/m 与中途分母税 m 是四步重整化引擎的账目；跷跷板的倾角只表示两边的轻重。阿代尔乘积恒为 1：分子分母的每个素数在 ∞ 处与在 p 处各记一次。', 'Reading (MODEL): the endpoint remainder X/m and the mid-chain tax m are the ledger of the four-step renormalization engine; the tilt of the seesaw only shows which side is heavier. The adelic product is always 1: every prime of the numerator and denominator is booked once at ∞ and once at p.')
          : L('X/m + m − 2√X = (√(X/m) − √m)²，所以等号恰在 m = √X；X = 64 时 64/7 + 7 = 113/7 与 64/9 + 9 = 145/9 都大于 16。detGram3(1, pHalf, qHalf) = 1/4 是冻结定理。', 'X/m + m − 2√X = (√(X/m) − √m)², so equality holds exactly at m = √X; at X = 64, 64/7 + 7 = 113/7 and 64/9 + 9 = 145/9 both exceed 16. detGram3(1, pHalf, qHalf) = 1/4 is a frozen theorem.');
      case 'heap':
        return lens
          ? L('读法（MODEL）：q₀ 是过去锚点，κ = 1/2 的壳是一次正交的空间切面（狄拉克一步 D），κ = 0 的边界是两次正交的未来极（D² = Δ，1 ↦ 0′ 的帧提交）。', 'Reading (MODEL): q₀ is the past anchor, the shell κ = 1/2 the spatial slice of one orthogonal step (the Dirac step D), the boundary κ = 0 the future pole of two (D² = Δ, the frame commit 1 ↦ 0′).')
          : L('q₂ = q₁² = (1 − r²) + 2r·u，κ₂ = (2κ₁ − 1)²（geodesic_doubling_kappa）；[q₀, q₁, q₂] = ‖q₁‖²·q₁。平移不改 κ（kappa_heap_invariant），所以平移后 κ = κ₁ 照旧。', 'q₂ = q₁² = (1 − r²) + 2r·u and κ₂ = (2κ₁ − 1)² (geodesic_doubling_kappa); [q₀, q₁, q₂] = ‖q₁‖²·q₁. A transport keeps κ (kappa_heap_invariant), so κ = κ₁ after it too.');
      case 'taiji':
        return lens
          ? L('读法（MODEL）：V₊、V₋ 是阳体与阴体，克利福德环面是三维的 S 面，C₊ 与 C₋ 互锁读作“阴中有阳，阳中有阴”；底盘的太极与三拍轨道共用一个时钟 s = t/π。', 'Reading (MODEL): V₊ and V₋ are the Yang and Yin bodies, the Clifford torus is the three-dimensional S-surface, and the link of C₊ and C₋ reads as "Yang within Yin, Yin within Yang"; the planar Taiji and the three-beat orbit share one clock s = t/π.')
          : L('h = 1 + v，v² = −3：h² = −2 + 2v，h³ = −8，与 g120_spin 的 g³ ≃ −1 一致（h = 2g）。κ₊(cos t + sin t·σ̂) = cos²t + sin²t/3，三拍上都是 1/2 或 1。', 'h = 1 + v with v² = −3: h² = −2 + 2v and h³ = −8, as g³ ≃ −1 for g120_spin (h = 2g). κ₊(cos t + sin t·σ̂) = cos²t + sin²t/3, which is 1/2 or 1 at the beats.');
      default:
        return lens
          ? L('三大红线（OPEN）：零公理隔离下不经 ζ 的罗宾桥、离散 OS 正性之后的洛伦兹延拓与 S 矩阵、以及 α⁻¹、G_N 与三代质量的 0/4 无参数推导，都没有闭合；本卡的 32 道整除门不推出它们。', 'Three red lines (OPEN): the ζ-free Robin bridge under zero-axiom isolation, the Lorentzian continuation and S-matrix beyond discrete OS positivity, and the 0/4 parameter-free derivations of α⁻¹, G_N and the three generations of masses are all unclosed; the 32 divisible gates of this card do not yield them.')
          : L(`Re(${HAB}) = 4 − 2${DH}；偶 ${DH} 的四个坐标都是 4 的倍数，奇 ${DH} 的都是 ±2。32 × 32 个“奇门接奇门”中恰有 ${BENCH.ooOk} 个落回 ℤ⁴（两门的 ℤ/3 类移相消），镜像配对 ${MIRROR} 全部落回。`, `Re(${HAB}) = 4 − 2${DH}; for even ${DH} all four coordinates are multiples of 4, for odd ${DH} all are ±2. Of the 32 × 32 odd-after-odd pairs exactly ${BENCH.ooOk} land back in ℤ⁴ (the ℤ/3 class shifts of the two gates cancel), and every mirror pair ${MIRROR} does.`);
    }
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
  const rail = () => ({ max: RAILS[state.scene].max(), rate: RAILS[state.scene].rate });
  const settled = (v) => {
    const back = Math.round(v);
    return abs(v - back) < TINY ? back : v;
  };
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.bridge.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: 5,
    t: STILL.bridge,
    format: (t) => {
      const v = settled(t),
        s0 = state.scene,
        max = RAILS[s0].max(),
        { k, f } = split(Math.min(v, max), max);
      switch (s0) {
        case 'bridge':
          return f > 0 ? `κ → ${fstr(ST1[k + 1].kap)}` : `κ = ${fstr(ST1[k].kap)} · x = ${ST1[k].xs}`;
        case 'seesaw': {
          const ms = MS[state.X];
          return f > 0 ? `m → ${ms[k + 1]}` : `m = ${ms[k]} <small>/ X = ${state.X}</small>`;
        }
        case 'heap':
          return f > 0 ? `r → ${HS[k + 1].rs}` : `r = ${HS[k].rs} · κ₁ = ${fstr(kapQ(Q1, heapAt(k, state.axis, state.pair).raw1))}`;
        case 'taiji':
          return f > 0 ? `t ${approx(v * 60, 0)}°` : `h${['⁰', '¹', '²', '³'][k]} · ${k * 60}°`;
        default: {
          const g = gateList(state.filter)[k];
          return f > 0 ? `${k + 1} → ${k + 2}` : `${triName(g.a)} · ${triName(g.b)} <small>${k + 1}/${max + 1}</small>`;
        }
      }
    },
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      // the rail is continuous: a value between two stations stays there and reads as ≈ or →; only a whole station is exact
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
    // disconnect() does not drop entries already queued for the callback: an observer that the reader has ended
    // (stopBootPlay) ignores them, or a late entry would restart the card after the reader moved the rail
    const io = new IntersectionObserver(
      (entries) => {
        if (bootIO !== io) return;
        const inView = entries[entries.length - 1].intersectionRatio >= 0.5;
        if (inView && !started) {
          started = true;
          clock.set(0);
          stopAt = target;
          clock.play();
        } else if (!inView && clock.playing) {
          // the reader did not choose this frame: the card waits on its still
          clock.pause();
          clock.set(target);
        }
      },
      { threshold: [0, 0.5, 1] }
    );
    bootIO = io;
    io.observe(stage);
  }
  function stopBootPlay() {
    if (bootIO) {
      bootIO.disconnect();
      bootIO = null;
    }
  }
  $('play').addEventListener('click', stopBootPlay, true);
  $('now').addEventListener('input', stopBootPlay, true);
  // pressing the slider takes the rail at once, also where the press lands on the value it already has (no input event)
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
    const c = CAM[state.scene];
    sc.view([c[0], c[1], 1], TRV.still || booting ? 0 : ms);
  }
  function show(scene) {
    if (state.scene === scene) return;
    setScene(scene);
    aim(500);
  }
  /** A control of a card shows the card and changes it. */
  function steer(scene, change) {
    leave();
    show(scene);
    change();
    paint();
  }
  const stationChips = kit.chips($('stationChips'), 'st', (v) => steer('bridge', () => clock.set(Number(v))));
  const scaleChips = kit.chips($('scaleChips'), 'sx', (v) =>
    steer('seesaw', () => {
      state.X = Number(v);
      state.at.seesaw = MS[state.X].indexOf(ROOT[state.X]);
      setRail();
      clock.set(state.at.seesaw);
    })
  );
  let stepFor = null;
  /** The chips of the step count follow the list of m of the present scale. */
  function syncStepChips() {
    if (stepFor === state.X) return;
    stepFor = state.X;
    $('stepChips').innerHTML = MS[state.X].map((mm, i) => `<button class="chip" data-sm="${i}" aria-pressed="false">m = ${mm}</button>`).join('');
  }
  syncStepChips();
  const stepChips = kit.chips($('stepChips'), 'sm', (v) => steer('seesaw', () => clock.set(Number(v))));
  const axisChips = kit.chips($('axisChips'), 'ax', (v) => steer('heap', () => (state.axis = Number(v))));
  const radChips = kit.chips($('radChips'), 'hr', (v) => steer('heap', () => clock.set(Number(v))));
  const pairChips = kit.chips($('pairChips'), 'tp', (v) => steer('heap', () => (state.pair = Number(v))));
  const triChips = kit.chips($('triChips'), 'tg', (v) => steer('taiji', () => (state.tri = Number(v))));
  const beatChips = kit.chips($('beatChips'), 'bt', (v) => steer('taiji', () => clock.set(Number(v))));
  /** Pick the gate (a, b): within the present filter when it holds the gate, else with the filter reset to all 64. */
  function pickGate(a, b) {
    if (gateIndex(state.filter, a, b) < 0) state.filter = 'all';
    setRail();
    clock.set(gateIndex(state.filter, a, b));
  }
  const presentGate = () => {
    const list = gateList(state.filter);
    return list[clamp(Math.floor(state.at.gates + TINY), 0, list.length - 1)];
  };
  const innerChips = kit.chips($('innerChips'), 'ia', (v) => {
    const b = presentGate().b;
    steer('gates', () => pickGate(Number(v), b));
  });
  const outerChips = kit.chips($('outerChips'), 'ob', (v) => {
    const a = presentGate().a;
    steer('gates', () => pickGate(a, Number(v)));
  });
  const filterChips = kit.chips($('filterChips'), 'df', (v) => {
    const g = presentGate();
    steer('gates', () => {
      state.filter = v in FILTERS ? v : 'all';
      const k = gateIndex(state.filter, g.a, g.b);
      state.at.gates = k < 0 ? 0 : k;
      setRail();
      clock.set(state.at.gates);
    });
  });
  const composeChips = kit.chips($('composeChips'), 'cp', (v) => steer('gates', () => (state.compose = v === 'on')));
  const primChips = kit.chips($('primChips'), 'pk', (v) => steer('gates', () => (state.prim = clamp(Number(v), 6, 8))));
  /** The button on the stage: one more whole step, played; from the end it starts again. */
  function nextStep() {
    leave();
    const k = Math.floor(clock.t + TINY),
      end = clock.max;
    if (k >= end) clock.set(0);
    stopAt = (k >= end ? 0 : k) + 1;
    clock.play();
  }
  $('stageAct').addEventListener('click', nextStep);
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
    Object.assign(state, { at: { ...STILL } }, DIALS());
    // a still, a reader who asked for reduced motion and a freshly opened page park on the declared frame
    const parked = TRV.still || TRV.reduceMotion || booting;
    if (!parked) state.at[p.scene] = 0;
    setScene(p.scene);
    aim(600);
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.embed && !TRV.still && !TRV.reduceMotion) bootAutoplay(p.still);
    paint();
  }
  /* the notes follow the live frame: the marked card and the free-play line are rewritten in place when their text
     changes. A cited figure and a phone carry the short form. */
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  function writeNotes(m) {
    const n = noteOf(m),
      two = shortNotes() ? n.fig : n.long;
    notesObj[CARD_OF[state.scene]] = two;
    idlePair[0] = '自由探索：' + two[0];
    idlePair[1] = 'Free play: ' + two[1];
    return two;
  }
  writeNotes(calc());
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: notesObj, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset, idle: idlePair });
  let noteKey = null;
  syncNotes = (m) => {
    const two = writeNotes(m),
      key = (cards.current || 'idle') + '|' + state.scene + '|' + state.lens + '|' + two.join('|');
    if (key === noteKey) return;
    noteKey = key;
    cards.mark(cards.current);
  };

  $('plot').addEventListener('click', (ev) => {
    if (state.scene !== 'gates' || !gateGrid) return;
    const r = $('plot').getBoundingClientRect(),
      x = gateGrid.invX(ev.clientX - r.left),
      y = gateGrid.invY(ev.clientY - r.top),
      b = Math.floor(x),
      a = 7 - Math.floor(y);
    if (b < 0 || b > 7 || a < 0 || a > 7) return;
    steer('gates', () => pickGate(a, b));
  });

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
  const BENCH = (() => {
    const stations = ST1.filter((st) => st.x && equal(times(st.kap, st.mag), ONE)).length;
    const seesaw = XS.map((X) => {
      const ms = MS[X],
        Es = ms.map((mm) => Eexact(X, mm)),
        least = Es.reduce((a, e) => (cmp(e, a) < 0 ? e : a)),
        at = ms.filter((mm, i) => equal(Es[i], least));
      return { X, at, least, ok: at.length === 1 && at[0] === ROOT[X] && equal(least, whole(2 * ROOT[X])) && Es.every((e) => cmp(e, whole(2 * ROOT[X])) >= 0) };
    });
    let adN = 0,
      adOk = 0;
    for (const X of XS)
      for (const mm of MS[X]) {
        adN++;
        if (equal(adelic(X, mm).prod, ONE)) adOk++;
      }
    let dN = 0,
      dOk = 0,
      eOk = 0,
      tN = 0,
      tOk = 0;
    for (let ax = 0; ax < 3; ax++)
      for (let k = 0; k < 5; k++) {
        const h0 = heapAt(k, ax, 0);
        dN++;
        if (equal(h0.k02, h0.dbl)) dOk++;
        if (h0.equiv) eOk++;
        for (let p = 0; p < PAIRS.length; p++) {
          const h = heapAt(k, ax, p);
          tN++;
          if (equal(h.kt01, h.k01) && equal(h.kt02, h.k02)) tOk++;
        }
      }
    const beats = TRIGRAMS.filter((t) => t.pw[3][0] === -8n && t.pw[3].slice(1).every((c) => c === 0n)).length;
    let ledger = 0;
    for (const t of TRIGRAMS) for (const q of t.pw) if (equal(plus(kPlus(q), kMinus(q)), ONE)) ledger++;
    const seq = TRIGRAMS[0].pw.map((q) => fstr(kapQ(Q1, q))).join(' → ');
    const seqAll = TRIGRAMS.every((t) => t.pw.map((q) => fstr(kapQ(Q1, q))).join(' → ') === seq);
    const passN = GATES.filter((g) => g.pass).length,
      passEven = GATES.every((g) => g.pass === (g.d % 2 === 0)),
      oddTwo = GATES.filter((g) => g.d % 2 === 1).every((g) => g.raw.every((c) => c === 2n || c === -2n));
    const odd = GATES.filter((g) => g.d % 2 === 1);
    let oo = 0,
      ooOk = 0;
    for (const g1 of odd)
      for (const g2 of odd) {
        oo++;
        const v = qmul(qmul(TRIGRAMS[g2.a].h, g1.raw), qconj(TRIGRAMS[g2.b].h));
        if (v.every((c) => c % 16n === 0n)) ooOk++;
      }
    const mirror = odd.filter((g) => g.comp.every((c, i) => qmul(qmul(TRIGRAMS[g.b].h, g.raw), qconj(TRIGRAMS[g.a].h))[i] === c * 16n) && qn2(g.comp) === 1n).length;
    const targets = new Set(GATES.map((g) => g.raw.join(','))).size;
    return { stations, seesaw, adN, adOk, dN, dOk, eOk, tN, tOk, beats, ledger, seq, seqAll, passN, passEven, oddTwo, oo, ooOk, mirror, nOdd: odd.length, targets };
  })();
  const NUMBERS = {
    stations: (say) => `${BENCH.stations}/5${say('，另有 x = ∞ 处 κ = 0', ', and κ = 0 at x = ∞')}`,
    jet: () => tuple(JET1),
    cheb: () => `${approx(CHEB.sup, 4)} (X → ${fix(CHEB.at, 0)}⁻) · ${approx(CHEB.at100, 4)} (ψ(100) ${approx(CHEB.psi100, 4)})`,
    seesaw: (say) => BENCH.seesaw.map((r) => `X = ${r.X}: m = ${r.at.join(', ')}, ${fstr(r.least)}`).join(' · ') + say(`（${BENCH.seesaw.filter((r) => r.ok).length}/4 唯一且等于 2√X）`, ` (${BENCH.seesaw.filter((r) => r.ok).length}/4 unique and equal to 2√X)`),
    gram: () => fstr(GRAM),
    adelic: (say) => `${BENCH.adOk}/${BENCH.adN} ${say('为 1', 'equal 1')}`,
    doubling: () => `${BENCH.dOk}/${BENCH.dN} · ${BENCH.eOk}/${BENCH.dN}`,
    heap: () => `${BENCH.tOk}/${BENCH.tN}`,
    beats: () => `${BENCH.beats}/8 = (−8, 0, 0, 0)`,
    ledger: (say) => `${BENCH.ledger}/32 · ${BENCH.seq}${BENCH.seqAll ? say('（八卦相同）', ' (the same for all eight)') : ''}`,
    gates: (say) => `${STRATA.join(' + ')} · PASS ${BENCH.passN}/64${BENCH.passEven ? say(`，恰为偶 ${DH}`, `, exactly the even ${DH}`) : ''}${BENCH.oddTwo ? say('；奇门的坐标全是 ±2', '; odd gates have all coordinates ±2') : ''}`,
    compose: (say) => `${BENCH.ooOk}/${BENCH.oo} · ${say('镜像', 'mirror')} ${BENCH.mirror}/${BENCH.nOdd}`,
    robin: () => PRIMORIALS.map((p) => `M${SUB_K[p.k]}: ${fstr(p.ratio)} ${approx(fval(p.ratio), 4)} &lt; e<sup>γ</sup> ln ln M${SUB_K[p.k]} ${approx(p.bound, 4)}`).join(' · ')
  };
  /** The text of the NUM box. */
  function numText(say) {
    const Bn = BENCH;
    return say(
      `打开页面时由脚本用整数与分数现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。卡 1：五个有限有理站上 κ·(1 + x²) = 1 成立 ${Bn.stations}/5，kappaJetAt(1) = ${tuple(JET1)}；|ψ(X) − X|/√X 在 2 ≤ X ≤ 100 上的上确界 ${approx(CHEB.sup, 4)}（X → ${fix(CHEB.at, 0)}⁻），X = 100 处 ${approx(CHEB.at100, 4)}。卡 2：四个尺度上 X/m + m 在列表里的最小点唯一且恰是 m = √X、最小值 2√X：${Bn.seesaw.filter((r) => r.ok).length}/4；detGram3(1, pHalf, qHalf) = ${fstr(GRAM)}；列表里 ${Bn.adN} 个 r = X/m 的阿代尔乘积为 1：${Bn.adOk}/${Bn.adN}。卡 3：三根轴、五个站上 κ(q₀, q₂) = (2κ(q₀, q₁) − 1)² ${Bn.dOk}/${Bn.dN}，[q₀, q₁, q₂] 与 q₁ 同线 ${Bn.eOk}/${Bn.dN}；四个平移对下两对 κ 都不变 ${Bn.tOk}/${Bn.tN}。卡 4：h³ = (−8, 0, 0, 0) ${Bn.beats}/8，κ₊ + κ₋ = 1 ${Bn.ledger}/32，κ(1, hᵏ) = ${Bn.seq}。卡 5：64 个门按 ${DH} 分层 ${STRATA.join(' + ')}，四个坐标都整除 4 的 ${Bn.passN} 个，恰是偶 ${DH}；G(1) 取 ${Bn.targets} 个不同的值；奇门接奇门落回 ℤ⁴ 的 ${Bn.ooOk}/${Bn.oo}，镜像配对 ${Bn.mirror}/${Bn.nOdd}；${PRIMORIALS.map((p) => `σ(M${SUB_K[p.k]})/M${SUB_K[p.k]} = ${fstr(p.ratio)} ${approx(fval(p.ratio), 4)} &lt; e<sup>γ</sup> ln ln M${SUB_K[p.k]} ${approx(p.bound, 4)}`).join('，')}。数值演示，不是证明。`,
      `Computed in integers and fractions by the script when the page opens, single instances of the theorems and literature results above; it does not check their hypotheses. Card 1: κ·(1 + x²) = 1 holds at ${Bn.stations}/5 finite rational stations, and kappaJetAt(1) = ${tuple(JET1)}; the supremum of |ψ(X) − X|/√X on 2 ≤ X ≤ 100 is ${approx(CHEB.sup, 4)} (X → ${fix(CHEB.at, 0)}⁻), and its value at X = 100 is ${approx(CHEB.at100, 4)}. Card 2: on the four scales the least X/m + m over the list is taken at m = √X alone with value 2√X, ${Bn.seesaw.filter((r) => r.ok).length}/4; detGram3(1, pHalf, qHalf) = ${fstr(GRAM)}; the adelic product of the ${Bn.adN} values r = X/m of the lists is 1 for ${Bn.adOk}/${Bn.adN}. Card 3: on three axes and five stations κ(q₀, q₂) = (2κ(q₀, q₁) − 1)² holds ${Bn.dOk}/${Bn.dN} and [q₀, q₁, q₂] lies on the line of q₁ ${Bn.eOk}/${Bn.dN}; the four transport pairs keep both κ ${Bn.tOk}/${Bn.tN}. Card 4: h³ = (−8, 0, 0, 0) for ${Bn.beats}/8, κ₊ + κ₋ = 1 at ${Bn.ledger}/32 beats, κ(1, hᵏ) = ${Bn.seq}. Card 5: the 64 gates fall by ${DH} into ${STRATA.join(' + ')}, ${Bn.passN} have all four coordinates divisible by 4, exactly the even ${DH}; G(1) takes ${Bn.targets} different values; ${Bn.ooOk}/${Bn.oo} odd-after-odd pairs and ${Bn.mirror}/${Bn.nOdd} mirror pairs land back in ℤ⁴; ${PRIMORIALS.map((p) => `σ(M${SUB_K[p.k]})/M${SUB_K[p.k]} = ${fstr(p.ratio)} ${approx(fval(p.ratio), 4)} &lt; e<sup>γ</sup> ln ln M${SUB_K[p.k]} ${approx(p.bound, 4)}`).join(', ')}. A numerical illustration, not a proof.`
    );
  }
  for (const [lang, say] of [
    ['zh', ZH],
    ['en', EN]
  ])
    document.querySelector(`#basis .lean.num .${lang}`).innerHTML = kept(numText(say));
  const fillBench = () => {
    for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = kept(NUMBERS[el.dataset.bench](el.closest('.en') ? EN : ZH));
  };
  fillBench();
  // the drawer repeats every evidence box of the panel, filled
  $('drawerEvidence').append(...[...document.querySelectorAll('#basis .lean')].map((el) => el.cloneNode(true)));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));
  TRV.onLang(() => {
    title.key = '';
    paint();
  });
  // the first frames may be set in a fallback font: measure the title afresh once the fonts are in
  if (document.fonts)
    document.fonts.ready.then(() => {
      title.key = '';
      paint();
    });

  /* ---------- probe, cover, start ---------- */
  const plainQ = (q) => (q ? q.map(Number) : null);
  const fracObj = (f) => (f ? { num: Number(f[0]), den: Number(f[1]) } : null);
  function snapshot() {
    const m = calc(),
      b = m.bridge,
      e = m.seesaw,
      h = m.heap,
      hs = h.st || heapAt(Math.round(h.k), state.axis, state.pair),
      t = m.taiji,
      g = m.gates.g;
    return {
      preset: cards.current || null,
      scene: state.scene,
      lens: state.lens ? 'cross-ledger' : 'omega',
      lang: TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh',
      clock: clock.t,
      max: clock.max,
      playing: clock.playing,
      exact: { bridge: !!b.st, seesaw: e.m != null, heap: !!h.st, taiji: t.beat != null, gates: m.gates.f === 0 },
      kappa: b.st ? fstr(b.st.kap) : null,
      kappaValue: b.kap,
      x: b.st ? b.st.xs : null,
      xValue: b.x,
      magnification: b.st && b.st.mag ? fstr(b.st.mag) : b.st ? '∞' : null,
      scaleX: e.X,
      stepM: e.m,
      seesawNum: e.E ? Number(e.E[0]) : null,
      seesawDen: e.E ? Number(e.E[1]) : null,
      seesawMin: 2 * ROOT[e.X],
      adelicProduct: e.ad ? fracObj(e.ad.prod) : null,
      gram: fracObj(GRAM),
      axis: AXIS_NAME[state.axis],
      station: hs.k,
      pair: PAIRS[state.pair].label,
      q0: plainQ(hs.q0),
      q1: plainQ(hs.q1),
      q2: plainQ(hs.q2),
      kappa01: fstr(hs.k01),
      kappa12: fstr(hs.k12),
      kappa02: fstr(hs.k02),
      doubling: equal(hs.k02, hs.dbl),
      arcEquiv: hs.equiv,
      transportKappa01: fstr(hs.kt01),
      transportKappa02: fstr(hs.kt02),
      trigram: TRIGRAMS[state.tri].en,
      beat: t.beat,
      rotor: plainQ(TRIGRAMS[state.tri].h),
      rotorPower: t.beat != null ? plainQ(TRIGRAMS[state.tri].pw[t.beat]) : null,
      innerA: g.a,
      outerB: g.b,
      dH: g.d,
      mod4Pass: g.pass,
      gateRaw: plainQ(g.raw),
      gateTarget: g.raw.map((c) => Number(c) / 4),
      gateKappa: fstr(g.kap),
      composed: plainQ(g.comp),
      compose: state.compose,
      filter: state.filter,
      register: g.N,
      all64Counts: { total: GATES.length, pass: BENCH.passN, d0: STRATA[0], d2: STRATA[2], odd: STRATA[1] + STRATA[3] },
      oddAfterOdd: { integral: BENCH.ooOk, of: BENCH.oo },
      primorial: m.gates.prim.M,
      robin: { num: Number(m.gates.prim.ratio[0]), den: Number(m.gates.prim.ratio[1]), value: fval(m.gates.prim.ratio), bound: m.gates.prim.bound },
      robin30030: { num: Number(PRIMORIALS[0].ratio[0]), den: Number(PRIMORIALS[0].ratio[1]) },
      camera: { ...sc.cam },
      hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
    };
  }
  const PROBE_KEYS = ['preset', 'scene', 'lens', 'kappa', 'x', 'scaleX', 'stepM', 'seesawNum', 'seesawDen', 'q0', 'q1', 'q2', 'kappa01', 'kappa02', 'arcEquiv', 'innerA', 'outerB', 'dH', 'mod4Pass', 'all64Counts', 'robin30030'];
  const PROBE = {};
  for (const k of PROBE_KEYS) Object.defineProperty(PROBE, k, { get: () => snapshot()[k], enumerable: true });
  Object.defineProperty(PROBE, 'state', { value: snapshot, enumerable: false });
  /** Viewport coordinates of the amber handle at the rail value v of the present card, for drag targets. */
  Object.defineProperty(PROBE, 'dragTarget', { value: viewportPoint, enumerable: false });
  Object.defineProperty(PROBE, 'stations', { value: () => ST1.map((st) => ({ k: st.k, kappa: fstr(st.kap), x: st.xs, magnification: st.mag ? fstr(st.mag) : '∞' })), enumerable: false });
  Object.defineProperty(PROBE, 'gates', { value: () => GATES.map((g) => ({ a: g.a, b: g.b, dH: g.d, pass: g.pass, raw: plainQ(g.raw), composed: plainQ(g.comp), N: g.N })), enumerable: false });
  Object.defineProperty(PROBE, 'presets', { value: () => JSON.parse(JSON.stringify(PRESETS)), enumerable: false });
  Object.freeze(PROBE);
  Object.defineProperty(window, '__omegaUnifyBridge', { value: PROBE, enumerable: false, configurable: false, writable: false });
  window.TRV_THUMB = () => {
    cards.pick(DEFAULT);
    clock.pause();
    clock.set(STILL.bridge);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
