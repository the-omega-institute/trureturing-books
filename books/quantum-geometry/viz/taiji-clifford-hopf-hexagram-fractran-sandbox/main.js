/* OMEGA//TAIJI-64 · 三维真太极克利福德—霍普夫流形、零 π S 弧与 64 卦双侧旋子 Ω-FRACTRAN · the three-dimensional true
   Taiji on the Clifford–Hopf manifold, the pi-free S-arc and the 64 bilateral hexagram rotors (Chapter 38, §38.18)
   World (kit.solid): z up. One S³, one disc and one small projective ball, five pictures:
     clifford  S³ projected stereographically from (0, 0, 0, 1) and halved: the Clifford torus κ₊ = 1/2 (R = √2, r = 1),
               a wedge cut out at azimuth 0, its face towards V₋ violet and its face towards V₊ cyan, the cyan spine C₊
               (the unit circle), the magenta spine C₋ (the Z axis, closed through ∞) and the rational stations
               [w:0:y:0] on the great arc from C₊ to C₋;
     hopf      the same S³: the Clifford torus as glass, and one spanning disc D_β of C₊ (a V₊ band at the rim and a V₋
               disc in the middle), crossed once by C₋;
     taiji     the planar Taiji of diameter 1 on u ∈ [0, 1], tilted towards the viewer: the two fish, the S-line of two
               semicircles of diameter 1/2, the outer horizon, the inscribed light-cone diamond and two runners;
     hexagram  the small projective ball (representatives with z ≤ 0): the twelve Hurwitz core nodes, the eight trigram
               nodes on the inner band of the Clifford torus, and the bilateral rotor H(q) = u_α q ū_β;
     fractran  the six-prime register (six line bars, bottom up 2, 3, 5, 7, 11, 13) beside the small ball, where the
               left gates L_g₁, L_g₂ and the right gates R_ḡ₁, R_ḡ₂ walk the word of the hexagram.
   Fractions are pairs of big integers [p, q], q > 0; quaternions are quadruples of big integers. A number is printed
   after “=” only when the printed digits are the value and after “≈” when they round it. The drawing uses floating-
   point roots and trigonometry; the readings use integers and fractions. Read-only probe: window.TAIJI64_DEBUG. */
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
  const norm = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => scale(a, 1 / norm(a));
  const mix = (a, b, u) => a.map((x, i) => lerp(x, b[i], u));
  const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const bigText = (_, v) => (typeof v === 'bigint' ? String(v) : v);
  /** A fixed-point decimal that never prints −0. */
  const fix = (x, d) => {
    const s = abs(x).toFixed(d);
    return (x < 0 && Number(s) !== 0 ? '−' : '') + s;
  };
  const C0 = [0, 0, 0];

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
    ONE = whole(1),
    HALF = frac(1n, 2n),
    QUARTER = frac(1n, 4n);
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
  const SUPS = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /** A small positive deviation in scientific notation with a true superscript exponent; 0 stays 0. */
  const sci = (x) => {
    if (!(x > 0)) return '0';
    const [mant, e] = x.toExponential(1).split('e');
    return `${mant} × 10${[...e.replace('+', '')].map((c) => SUPS[c]).join('')}`;
  };
  const int = (n) => String(n).replace('-', '−');
  const tuple = (t) => `⟨${t.map(fstr).join(', ')}⟩`;
  const quad = (q) => `(${q.map(int).join(', ')})`;
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;

  /* ---------- integer quaternions (w, x, y, z) as big integers ---------- */
  const B = (n) => BigInt(n);
  const qmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const qconj = ([w, x, y, z]) => [w, -x, -y, -z];
  const qdot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  const qn2 = (a) => qdot(a, a);
  const qneg = (a) => a.map((v) => -v);
  const qkey = (a) => a.join(',');
  const qnum = (a) => a.map(Number);
  const Q1 = [1n, 0n, 0n, 0n],
    QI = [0n, 1n, 0n, 0n],
    QJ = [0n, 0n, 1n, 0n],
    QK = [0n, 0n, 0n, 1n];
  /** Projective fidelity κ(a, b) = ⟨a, b⟩²/(‖a‖²‖b‖²) and the split κ₊ = (w² + x²)/N, κ₋ = (y² + z²)/N. */
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const kPlus = (q) => frac(q[0] * q[0] + q[1] * q[1], qn2(q));
  const kMinus = (q) => frac(q[2] * q[2] + q[3] * q[3], qn2(q));
  /** The ray kernel of the Lean module, homogeneous: (⟨a, b⟩² + ⟨a, b·i⟩²)/(‖a‖²‖b‖²) … */
  const rayInner = (a, b) => frac(qdot(a, b) ** 2n + qdot(a, qmul(b, QI)) ** 2n, qn2(a) * qn2(b));
  /** … and its Hopf side (1 + ⟨hopf a, hopf b⟩/(‖a‖²‖b‖²))/2 with hopf(a) = a·i·ā. */
  const hopfQ = (a) => qmul(qmul(a, QI), qconj(a));
  const rayHopf = (a, b) => frac(qn2(a) * qn2(b) + qdot(hopfQ(a), hopfQ(b)), 2n * qn2(a) * qn2(b));
  /* the heap triad and the normalized Gram determinant (the first evidence boxes) */
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(whole(2), barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  const GRAM_ORTHO = detGram3(Q1, [1n, 1n, 0n, 0n], [1n, 0n, 1n, 0n]);

  /* ---------- second-order jets (ℚ[η]/(η³)): kappaJetAt(1) ---------- */
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const kappaJetAt = (x0) => jinv([plus(ONE, times(x0, x0)), times(whole(2), x0), ONE]);
  const JET1 = kappaJetAt(ONE);

  /* ---------- card 1: the rational stations [w:0:y:0] on the great arc from C₊ to C₋ ---------- */
  const ST1 = [
    [1, 0, 0, 0],
    [2, 0, 1, 0],
    [1, 0, 1, 0],
    [1, 0, 2, 0],
    [0, 0, 1, 0]
  ].map((t, k) => {
    const q = t.map(B),
      kp = kPlus(q),
      km = kMinus(q);
    // Lean's projective circle: (p, q) = (y, w) gives κ(p, q) = w²/(w² + y²) = κ₊ and spread(p, q) = κ₋
    const p0 = q[2],
      q0 = q[0],
      n = p0 * p0 + q0 * q0;
    return {
      k,
      q,
      label: `[${t.join(':')}]`,
      kp,
      km,
      sum: plus(kp, km),
      sumOk: equal(plus(kp, km), ONE),
      /** the angle of the station on the circle (cos t, 0, sin t) of the XZ plane */
      t: Math.atan2(t[2], t[0]),
      lean: { p: p0, q: q0, kappa: frac(q0 * q0, n), spread: frac(p0 * p0, n), X: frac(q0 * q0 - p0 * p0, n), Y: frac(2n * p0 * q0, n) },
      ray: rayInner(Q1, q),
      rayOk: equal(rayInner(Q1, q), rayHopf(Q1, q)) && equal(rayInner(Q1, q), kp)
    };
  });
  /** The edge differences of κ₊ out along the stations and back: the open chain and the closed one. */
  const LOOP1 = (() => {
    const f = [0, 1, 2, 3, 4, 3, 2, 1, 0].map((k) => ST1[k].kp),
      d = (i) => minus(f[i + 1], f[i]),
      open = [0, 1, 2, 3].reduce((s, i) => plus(s, d(i)), ZERO),
      closed = range(8).reduce((s, i) => plus(s, d(i)), ZERO);
    return { open, closed, ok: equal(open, whole(-1)) && isZero(closed) };
  })();
  /** Squares of integers up to 24: how many points have κ₊ = 1/4 (y² + z² = 3(w² + x²)), 3/4, and 1/5 for contrast. */
  const SQUARES = (() => {
    const M = 24,
      H = new Map();
    for (let a = -M; a <= M; a++) for (let b = -M; b <= M; b++) H.set(a * a + b * b, (H.get(a * a + b * b) || 0) + 1);
    const count = (ratio) => {
      let c = 0;
      for (const [n, h] of H) if (n > 0) c += h * (H.get(ratio * n) || 0);
      return c;
    };
    return { M, quarter: count(3), threeQuarters: count(3), fifth: count(4) };
  })();

  /* ---------- the S³ picture: stereographic projection from (0, 0, 0, 1), halved ---------- */
  const SK = 0.5,
    R2 = Math.SQRT2;
  /** The image of a homogeneous point (w, x, y, z) of S³ (any scale), times k. */
  const stereo = (q, k = SK) => {
    const n = hypot(q[0], q[1], q[2], q[3]),
      d = 1 - q[3] / n;
    return [(k * q[0]) / n / d, (k * q[1]) / n / d, (k * q[2]) / n / d];
  };
  /** The torus κ₊ = cos²η at the Hopf angles (ξ₁, ξ₂). */
  const torusAt = (eta, a, b, k = SK) => stereo([cs(eta) * cs(a), cs(eta) * sn(a), sn(eta) * cs(b), sn(eta) * sn(b)], k);
  /** The meridian section of the Clifford torus: the circle (ρ − √2)² + Z² = 1 at azimuth a, at the angle th. */
  const tubeAt = (a, th, r = 1, k = SK) => {
    const rho = R2 + r * cs(th);
    return [k * rho * cs(a), k * rho * sn(a), k * r * sn(th)];
  };
  const onArc = (t, k = SK) => [k * cs(t), 0, k * sn(t)];

  /* ---------- card 2: the spanning discs D_β of C₊, crossed by C₋ at height Z = cos β/(1 − sin β) ---------- */
  const PAGES = [
    [0, -1, 1],
    [3, -4, 5],
    [12, -5, 13],
    [1, 0, 1],
    [12, 5, 13]
  ].map(([c, s, r], k) => {
    const C = B(c),
      S = B(s),
      Rr = B(r);
    const centre = [0n, 0n, C, S],
      waist = [Rr, 0n, C, S],
      rim = Q1;
    const pts = [rim, waist, centre];
    return {
      k,
      c,
      s,
      r,
      beta: Math.atan2(s, c),
      Z: frac(C, Rr - S),
      label: `(${int(c)}/${r}, ${int(s)}/${r})`.replace('(0/1, −1/1)', '(0, −1)').replace('(1/1, 0/1)', '(1, 0)'),
      centre,
      waist,
      ray: pts.map((q) => rayInner(Q1, q)),
      rayJ: pts.map((q) => rayInner(QJ, q)),
      rayOk: pts.every((q) => equal(rayInner(Q1, q), rayHopf(Q1, q)) && equal(rayInner(QJ, q), rayHopf(QJ, q)) && equal(plus(rayInner(Q1, q), rayInner(QJ, q)), ONE))
    };
  });
  /** The point of D_β at radius σ (κ₋ = σ²) and angle ψ. */
  const pagePt = (beta, sig, psi, k = SK) => {
    const r = sqrt(Math.max(0, 1 - sig * sig));
    return stereo([r * cs(psi), r * sn(psi), sig * cs(beta), sig * sn(beta)], k);
  };
  /** How many times C₋ = {(0, 0, cos φ, sin φ)} meets D_β: points of C₋ with w = x = 0 lie on D_β only where σ = 1,
      i.e. (cos φ, sin φ) = (cos β, sin β); counted by the sign changes of sin(φ − β) where cos(φ − β) > 0. */
  const crossings = (beta) => {
    let n = 0;
    const N = 3600;
    for (let i = 0; i < N; i++) {
      const a = (TAU * i) / N - beta + TINY * 7,
        b = (TAU * (i + 1)) / N - beta + TINY * 7;
      if (sn(a) <= 0 && sn(b) > 0 && cs(a) > 0) n++;
    }
    return n;
  };
  /** The Gauss linking integral of C₊ (the unit circle) and C₋ (the Z axis, through ∞), on a 256 × 512 grid. */
  const GAUSS = (() => {
    const nT = 256,
      nP = 512;
    let s = 0;
    for (let i = 0; i < nT; i++) {
      const th = ((i + 0.5) * TAU) / nT,
        r1 = [cs(th), sn(th), 0],
        d1 = [-sn(th), cs(th), 0];
      for (let j = 0; j < nP; j++) {
        const ph = -PI / 2 + ((j + 0.5) * PI) / nP,
          t = Math.tan(ph),
          r2 = [0, 0, t],
          d2 = [0, 0, 1 / cs(ph) ** 2],
          v = sub(r1, r2);
        s += dot(v, cross(d1, d2)) / norm(v) ** 3;
      }
    }
    return (s * (TAU / nT) * (PI / nP)) / (4 * PI);
  })();

  /* ---------- card 3: the planar Taiji of diameter 1 on u ∈ [0, 1] ---------- */
  /** The S-line: the upper semicircle about (1/4, 0) for u ≤ 1/2, the lower about (3/4, 0) beyond. */
  const sLine = (u) => (u <= 0.5 ? sqrt(Math.max(0, 1 / 16 - (u - 0.25) ** 2)) : -sqrt(Math.max(0, 1 / 16 - (u - 0.75) ** 2)));
  const topOf = (u) => sqrt(Math.max(0, 0.25 - (u - 0.5) ** 2));
  /** Runner A on the S-line and runner B on the outer upper semicircle at progress s, and their unit tangents. */
  function runnerA(s) {
    if (s <= 0.5) {
      const a = PI * (1 - 2 * s);
      return { p: [0.25 + cs(a) / 4, sn(a) / 4], t: [sn(a), -cs(a)], arc: 0 };
    }
    const b = TAU * s;
    return { p: [0.75 + cs(b) / 4, sn(b) / 4], t: [-sn(b), cs(b)], arc: 1 };
  }
  function runnerB(s) {
    const c = PI * (1 - s);
    return { p: [0.5 + cs(c) / 2, sn(c) / 2], t: [sn(c), -cs(c)] };
  }
  /** Tangent angles in degrees, unwrapped: the S-line turns down and back up, the outer arc turns once by 180°, the
      inscribed diamond keeps 45° and jumps to −45° at u = 1/2. */
  const thetaS = (s) => (s <= 0.5 ? 90 - 360 * s : -90 + 360 * (s - 0.5));
  const thetaOut = (s) => 90 - 180 * s;
  const thetaDia = (s) => (s < 0.5 ? 45 : -45);
  const STEPS3 = range(9).map((k) => frac(B(k), 8n));
  /** The exact tangents at the junction (1/2, 0): the radius vector p − c turned by −90° (clockwise, upper arc) and by
      +90° (counter-clockwise, lower arc), divided by the radius 1/4. */
  const JUNCTION = (() => {
    const p = [HALF, ZERO],
      up = [QUARTER, ZERO],
      low = [frac(3n, 4n), ZERO],
      r = QUARTER;
    const dU = [minus(p[0], up[0]), minus(p[1], up[1])],
      dL = [minus(p[0], low[0]), minus(p[1], low[1])];
    const tU = [quo(dU[1], r), quo(minus(ZERO, dU[0]), r)],
      tL = [quo(minus(ZERO, dL[1]), r), quo(dL[0], r)];
    return { tU, tL, same: equal(tU[0], tL[0]) && equal(tU[1], tL[1]), kU: quo(whole(-1), r), kL: quo(ONE, r), kOut: quo(whole(-1), HALF) };
  })();

  /* ---------- card 4: the trigrams, the Hurwitz core and the 64 bilateral rotors ---------- */
  /** Lines bottom up (σ₁, σ₂, σ₃), + for a solid line; the order is the “Before Heaven” order, binary 7 down to 0. */
  const TRIGRAMS = [
    { key: 'qian', zh: '乾', en: 'Qian', s: [1, 1, 1] },
    { key: 'dui', zh: '兑', en: 'Dui', s: [1, 1, -1] },
    { key: 'li', zh: '离', en: 'Li', s: [1, -1, 1] },
    { key: 'zhen', zh: '震', en: 'Zhen', s: [1, -1, -1] },
    { key: 'xun', zh: '巽', en: 'Xun', s: [-1, 1, 1] },
    { key: 'kan', zh: '坎', en: 'Kan', s: [-1, 1, -1] },
    { key: 'gen', zh: '艮', en: 'Gen', s: [-1, -1, 1] },
    { key: 'kun', zh: '坤', en: 'Kun', s: [-1, -1, -1] }
  ].map((t, i) => ({ ...t, i, d: [1n, ...t.s.map(B)], bits: t.s.map((x) => (x > 0 ? 1 : 0)) }));
  const triOfBits = (b) => TRIGRAMS.findIndex((t) => t.bits.every((x, i) => x === b[i]));
  /** The glyph of a trigram as three bars, top line first (style.css .tri). */
  const triHTML = (t) => `<span class="tri">${[2, 1, 0].map((i) => `<span class="${t.s[i] > 0 ? 'y' : 'n'}"></span>`).join('')}</span>`;
  const signs = (t) => t.s.map((x) => (x > 0 ? '+' : '−')).join('');
  /** The twelve projective Hurwitz core nodes, doubled (the order of hurwitz_core_unit). */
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
  ].map((t) => t.map(B));
  /** The product of two units in doubled coordinates: D(uv) = D(u)·D(v)/2, exact for Hurwitz units. */
  const dmul = (a, b) => qmul(a, b).map((v) => v / 2n);
  /** The projective representative drawn in the small ball: z ≤ 0, and on z = 0 the first nonzero coordinate > 0. */
  function canon(d) {
    let flip = d[3] > 0n;
    if (d[3] === 0n) flip = d.find((v) => v !== 0n) < 0n;
    return flip ? qneg(d) : d;
  }
  const NODE_OF = new Map(CORE.map((d, i) => [qkey(canon(d)), i]));
  /** The position of a node in the small ball of radius k about c. */
  const ballAt = (d, k = 1, c = C0) => add(c, stereo(qnum(canon(d)), k));
  /** The node names: 1, i, j, k on the spines, and the trigram of an octant node. */
  const NODE_TRI = CORE.map((d) => TRIGRAMS.findIndex((t) => qkey(t.d) === qkey(d)));
  const AXIS_NAME = { 0: '1', 9: 'i', 10: 'j', 11: 'k' };
  const hamming = (a, b) => a.s.reduce((n, x, i) => n + (x !== b.s[i] ? 1 : 0), 0);
  /** The 4 × 4 integer matrix of q ↦ D(u_α)·q·D(ū_β) = 4·H(q): its columns are the images of 1, i, j and k. */
  const opMatrix = (Da, Db) => [Q1, QI, QJ, QK].map((e) => qmul(qmul(Da, e), qconj(Db)));
  const det4 = (m) => {
    // Laplace along the first column (m is a list of columns)
    const at = (r, c) => m[c][r];
    const det3 = (rows, cols) =>
      at(rows[0], cols[0]) * (at(rows[1], cols[1]) * at(rows[2], cols[2]) - at(rows[1], cols[2]) * at(rows[2], cols[1])) -
      at(rows[0], cols[1]) * (at(rows[1], cols[0]) * at(rows[2], cols[2]) - at(rows[1], cols[2]) * at(rows[2], cols[0])) +
      at(rows[0], cols[2]) * (at(rows[1], cols[0]) * at(rows[2], cols[1]) - at(rows[1], cols[1]) * at(rows[2], cols[0]));
    let s = 0n;
    for (let r = 0; r < 4; r++) {
      const rows = [0, 1, 2, 3].filter((x) => x !== r),
        sign = r % 2 ? -1n : 1n;
      s += sign * at(r, 0) * det3(rows, [1, 2, 3]);
    }
    return s;
  };
  const OPS = TRIGRAMS.map((a) =>
    TRIGRAMS.map((b) => {
      const H1 = dmul(a.d, qconj(b.d)),
        d = hamming(a, b),
        M = opMatrix(a.d, b.d);
      const gram = M.every((c1, i) => M.every((c2, j) => qdot(c1, c2) === (i === j ? 16n : 0n)));
      return { a: a.i, b: b.i, d, H1, kappa: frac(H1[0] * H1[0], 4n), node: NODE_OF.get(qkey(canon(H1))), scalar: frac(H1[0], 2n), M, orth: gram, det: det4(M) };
    })
  );
  const ALL_OPS = OPS.flat();
  const STRATA = [0, 1, 2, 3].map((d) => {
    const xs = ALL_OPS.filter((o) => o.d === d);
    return { d, n: xs.length, kappa: xs[0].kappa, same: xs.every((o) => equal(o.kappa, xs[0].kappa)) };
  });
  const MEAN64 = ALL_OPS.reduce((s, o) => plus(s, o.kappa), ZERO);
  const MEAN = quo(MEAN64, whole(64));
  /** haarKappaMoment(k) = (2k)!/(4^k (k + 1)! k!), the moments of κ in the Lean module. */
  const factorial = (n) => (n <= 1n ? 1n : n * factorial(n - 1n));
  const haarMoment = (k) => frac(factorial(2n * B(k)), 4n ** B(k) * factorial(B(k) + 1n) * factorial(B(k)));
  /** Hexagrams the page names (inner, outer): the cards, and the sweep of the outer trigram over Qian. */
  const HEXNAME = {
    '0,0': ['乾', 'Qian', 1],
    '7,7': ['坤', 'Kun', 2],
    '0,7': ['泰', 'Tai', 11],
    '7,0': ['否', 'Pi', 12],
    '2,0': ['同人', 'Tongren', 13],
    '2,1': ['革', 'Ge', 49],
    '2,5': ['既济', 'Jiji', 63],
    '5,2': ['未济', 'Weiji', 64],
    '2,2': ['离', 'Li', 30],
    '5,5': ['坎', 'Kan', 29],
    '0,1': ['夬', 'Guai', 43],
    '0,2': ['大有', 'Dayou', 14],
    '0,3': ['大壮', 'Dazhuang', 34],
    '0,4': ['小畜', 'Xiaoxu', 9],
    '0,5': ['需', 'Xu', 5],
    '0,6': ['大畜', 'Daxu', 26]
  };
  const hexName = (a, b) => HEXNAME[`${a},${b}`] || null;
  const HEX_PRESETS = { qian: [0, 0], tongren: [2, 0], ge: [2, 1], tai: [0, 7], jiji: [2, 5] };

  /* ---------- card 5: the six-prime register, the toggle programs and the four chiral gates ---------- */
  const PRIMES = [2n, 3n, 5n, 7n, 11n, 13n];
  const TOKEN = 17n;
  const M6 = PRIMES.reduce((s, p) => s * p, 1n);
  const bitsOf = (a, b) => [...TRIGRAMS[a].bits, ...TRIGRAMS[b].bits];
  const regOf = (bits) => bits.reduce((n, x, k) => (x ? n * PRIMES[k] : n), 1n);
  /** One FRACTRAN step: the first rule num/den of the program whose denominator divides n, or null (halt). */
  function fractranStep(prog, n) {
    for (const [num, den] of prog) if (n % den === 0n) return { next: (n / den) * num, rule: [num, den] };
    return null;
  }
  /** The toggle program of the prime p: the rules 1/(17p) and p/17, in this order. */
  const toggleProg = (p) => [
    [1n, TOKEN * p],
    [p, TOKEN]
  ];
  /** Run the toggle of the k-th prime on the register N: one step from 17N, then the halt. */
  function toggle(N, k) {
    const p = PRIMES[k],
      prog = toggleProg(p),
      first = fractranStep(prog, TOKEN * N),
      after = first ? fractranStep(prog, first.next) : null;
    return { p, from: N, to: first ? first.next : null, rule: first ? first.rule : null, halts: !!first && after === null, cleared: !!first && first.rule[1] !== TOKEN };
  }
  /** The four chiral gates: g₁ = (1 + i + j + k)/2 (Qian), g₂ = (1 + i + j − k)/2 (Dui), doubled. */
  const G1 = [1n, 1n, 1n, 1n],
    G2 = [1n, 1n, 1n, -1n],
    GATES = [G1, G2],
    D_ONE = [2n, 0n, 0n, 0n];
  const GATE_FACTS = { g1g2: dmul(G1, G2), g2g1: dmul(G2, G1), g1cube: dmul(dmul(G1, G1), G1) };
  /** Shortest positive words in g₁, g₂ by left multiplication from 1 (breadth first, g₁ before g₂): the word of a unit u
      is a list [n₁, …, n_L] with u = g_{n₁} ⋯ g_{n_L}; projective lengths identify u with −u. */
  const WORDS = (() => {
    const spin = new Map([[qkey(D_ONE), []]]),
      proj = new Map([[qkey(canon(D_ONE)), 0]]);
    let frontier = [[D_ONE, []]];
    while (frontier.length) {
      const next = [];
      for (const [q, w] of frontier)
        GATES.forEach((g, n) => {
          const r = dmul(g, q),
            key = qkey(r),
            pk = qkey(canon(r)),
            word = [n + 1, ...w];
          if (!proj.has(pk)) proj.set(pk, word.length);
          if (!spin.has(key)) {
            spin.set(key, word);
            next.push([r, word]);
          }
        });
      frontier = next;
    }
    const lens = [...spin.values()].map((w) => w.length),
      plens = [...proj.values()];
    const triSpin = TRIGRAMS.map((t) => spin.get(qkey(t.d)).length),
      triProj = TRIGRAMS.map((t) => proj.get(qkey(canon(t.d))));
    return { spin, proj, units: spin.size, classes: proj.size, maxSpin: Math.max(...lens), maxProj: Math.max(...plens), triSpin, triProj, maxTriSpin: Math.max(...triSpin), maxTriProj: Math.max(...triProj) };
  })();
  const wordOf = (t) => WORDS.spin.get(qkey(TRIGRAMS[t].d));
  const projLenOf = (t) => WORDS.proj.get(qkey(canon(TRIGRAMS[t].d)));
  /** The walk of H_{α,β} from 1: left gates apply the word of u_α from its right end, then the right gates ḡ apply the
      word of ū_β = ḡ_{m_M} ⋯ ḡ_{m₁} from its left end. Each state is a unit in doubled coordinates, and its raw product
      (the gates multiplied without halving) is 2^k times it. */
  function gateWalk(a, b) {
    const wl = wordOf(a),
      wr = wordOf(b),
      steps = [{ q: D_ONE, side: 0, gate: 0, raw: [1n, 0n, 0n, 0n], scale: 0 }];
    let q = D_ONE,
      raw = [1n, 0n, 0n, 0n];
    for (let i = wl.length - 1; i >= 0; i--) {
      const g = GATES[wl[i] - 1];
      q = dmul(g, q);
      raw = qmul(g, raw);
      steps.push({ q, side: 1, gate: wl[i], raw, scale: steps.length });
    }
    for (let i = wr.length - 1; i >= 0; i--) {
      const gb = qconj(GATES[wr[i] - 1]);
      q = dmul(q, gb);
      raw = qmul(raw, gb);
      steps.push({ q, side: 2, gate: wr[i], raw, scale: steps.length });
    }
    const end = steps[steps.length - 1].q,
      target = dmul(TRIGRAMS[a].d, qconj(TRIGRAMS[b].d));
    // the raw product of k doubled gates is 2^k times the unit, and the unit is half its doubled coordinates
    const rawOk = steps.every((s) => s.raw.every((v, i) => 2n * v === s.q[i] * 2n ** B(s.scale)));
    return { wl, wr, steps, end, ok: qkey(end) === qkey(target), rawOk };
  }
  /** Paths of line flips: between waypoints (inner, outer) the differing lines flip bottom up, one per step. */
  function expand(points) {
    const path = [bitsOf(...points[0])];
    for (let w = 1; w < points.length; w++) {
      const goal = bitsOf(...points[w]);
      for (let k = 0; k < 6; k++) {
        const now = path[path.length - 1];
        if (now[k] !== goal[k]) path.push(now.map((x, i) => (i === k ? 1 - x : x)));
      }
    }
    return path;
  }
  const PATHS = {
    'kun-qian': expand([
      [7, 7],
      [0, 0]
    ]),
    'tai-pi': expand([
      [0, 7],
      [7, 0]
    ]),
    'jiji-weiji': expand([
      [2, 5],
      [5, 2]
    ]),
    'qian-li-kan': expand([
      [0, 0],
      [2, 2],
      [5, 5]
    ])
  };
  /** Everything card 5 shows at one entry of the path. */
  function regAt(path, k) {
    const bits = path[k],
      a = triOfBits(bits.slice(0, 3)),
      b = triOfBits(bits.slice(3)),
      N = regOf(bits);
    let flip = null;
    if (k > 0) {
      const prev = path[k - 1],
        j = bits.findIndex((x, i) => x !== prev[i]);
      flip = { j, ...toggle(regOf(prev), j) };
      flip.ok = flip.to === N && flip.halts;
    }
    return { k, bits, a, b, N, flip, walk: gateWalk(a, b), name: hexName(a, b) };
  }

  /* ---------- the cochain instance of the exactness theorem (as in §30.4) ---------- */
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
    return { d2d1, coneBad, broken, quads: V ** 4, loop: walk([0, 1, 2, 3, 0]) };
  })();

  /* ---------- the state: one rail value per card, the inner trigram, the path of card 5 ---------- */
  const SCENES = ['clifford', 'hopf', 'taiji', 'hexagram', 'fractran'];
  const STILL = { clifford: 2, hopf: 3, taiji: 8, hexagram: 7, fractran: 6 };
  const state = { scene: 'clifford', at: { ...STILL }, alpha: 0, path: PATHS['kun-qian'], pathId: 'kun-qian', lens: 0, cam: 'panorama', from: null, blend: 1 };
  const RAILS = {
    clifford: { max: () => 4, rate: 1.2 },
    hopf: { max: () => 4, rate: 1 },
    taiji: { max: () => 8, rate: 2.4 },
    hexagram: { max: () => 7, rate: 1.6 },
    fractran: { max: () => state.path.length - 1, rate: 1.4 }
  };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  /** Everything the page shows of the present state. */
  function compute(s) {
    const c1 = split(s.at.clifford, 4),
      c2 = split(s.at.hopf, 4),
      c3 = split(s.at.taiji, 8),
      c4 = split(s.at.hexagram, 7),
      K5 = s.path.length - 1,
      c5 = split(Math.min(s.at.fractran, K5), K5);
    const nx = (k, max) => Math.min(k + 1, max);
    return {
      clifford: { v: s.at.clifford, ...c1, st: c1.f ? null : ST1[c1.k], t: lerp(ST1[c1.k].t, ST1[nx(c1.k, 4)].t, c1.f), kp: cs(lerp(ST1[c1.k].t, ST1[nx(c1.k, 4)].t, c1.f)) ** 2 },
      hopf: { v: s.at.hopf, ...c2, pg: c2.f ? null : PAGES[c2.k], beta: lerp(PAGES[c2.k].beta, PAGES[nx(c2.k, 4)].beta, c2.f) },
      taiji: { v: s.at.taiji, ...c3, s: s.at.taiji / 8, sq: c3.f ? null : STEPS3[c3.k] },
      hexagram: { v: s.at.hexagram, ...c4, a: s.alpha, b: c4.k, op: c4.f ? null : OPS[s.alpha][c4.k] },
      fractran: { v: Math.min(s.at.fractran, K5), ...c5, K: K5, reg: regAt(s.path, c5.k), next: c5.f ? regAt(s.path, nx(c5.k, K5)) : null }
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
    'clifford-torus-dual-solid-tori-split': { scene: 'clifford', cam: 'panorama', play: true, still: STILL.clifford },
    'hopf-linked-spines-and-fisheye-slice': { scene: 'hopf', cam: 'panorama', play: true, still: STILL.hopf },
    'pi-free-s-arc-constant-rate-divider': { scene: 'taiji', cam: 'panorama', play: true, still: STILL.taiji },
    'eight-trigrams-and-sixty-four-bilateral-rotors': { scene: 'hexagram', cam: 'panorama', play: true, still: STILL.hexagram },
    'six-prime-primorial-and-four-gate-omega-fractran': { scene: 'fractran', cam: 'panorama', play: true, still: STILL.fractran }
  };
  const DEFAULT = 'clifford-torus-dual-solid-tori-split';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer of each scene, and its pitch for the three views. */
  const AZ_OF = { clifford: -54 * DEG, hopf: -60 * DEG, taiji: -74 * DEG, hexagram: -52 * DEG, fractran: -90 * DEG };
  const PITCH = { clifford: [0.5, 0.1, 1.0], hopf: [0.3, 0.06, 0.95], taiji: [0.3, 0.08, 0.9], hexagram: [0.32, 0.06, 0.95], fractran: [0.16, 0.04, 0.8] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ: R then points to θ + 90°. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(AZ_OF[scene]) + [0, 0.55, 0][i], PITCH[scene][i], 1];
  }
  const START = camFor('clifford', 'panorama');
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
  /** A surface at opacity a (times its own alpha, a number or a function of (u, v)); a translucent one takes a key of
      its own. */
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
  const glass = (key, c, r, a, color = P.violet) => a > 0.01 && sc.glass(key, c, r, { color, alpha: 0.03 * a, rim: 0.22 * a });
  /* the weights of the two readings in the two lenses: exact objects bright in the OmegaMath lens, the bodies, eyes and
     lines of the classical lens a little brighter in the other */
  const weight = () => (state.lens ? { exact: 0.7, body: 1 } : { exact: 1, body: 0.85 });

  /* ---------- card 1: the Clifford torus, cut open, and the two spines ---------- */
  const CUT = 50 * DEG;
  /** The C₋ spine (the Z axis) as a tube that fades out at both ends, towards ∞. */
  function spineMinus(key, z0, z1, a, r = 0.018, c = C0) {
    const pts = sample(40, (t) => add(c, [0, 0, lerp(z0, z1, t)]));
    sc.tube(key + '~', pts, { color: P.magenta, r, glow: 0.45, occlude: false, pick: false, alpha: (t) => a * Math.min(1, t / 0.12, (1 - t) / 0.12) });
  }
  /** The meridian half-plane at azimuth az, bounded by C₋ (the Z axis): its part in V₋ as fading magenta glass. */
  function halfPlane(key, az, a, alpha = 0.22) {
    // a halo round the disc of V₊ that fades out within about one tube radius, reaching in to the axis C₋
    const fade = (r, z) => clamp(1 - (hypot(r - R2, z) - 1) / 1.05, 0, 1) * clamp(Math.min((2.7 - r) / 0.5, (1.3 - abs(z)) / 0.4), 0, 1);
    surf(key, (r, z) => [SK * r * cs(az), SK * r * sn(az), SK * z], { u: [0, 2.7], v: [-1.3, 1.3], nu: 36, nv: 32, color: P.magenta, alpha: (r, z) => alpha * fade(r, z), occlude: false }, a);
  }
  /** The disc of V₊ in the meridian half-plane at azimuth az, lifted a little towards the viewer. */
  function tubeDisc(key, az, a, value = 0.6) {
    const n = [-sn(az), cs(az), 0],
      lift = scale(n, dot(n, sc.facing()) >= 0 ? 0.006 : -0.006);
    surf(key, (r, th) => add(tubeAt(az, th, r), lift), { u: [0, 1], v: [0, TAU], nu: 10, nv: 48, colors: [P.stage, P.cyan], range: [0, 1], value: (r) => value + 0.25 * (1 - r), grid: { every: [5, 12], alpha: 0.14 } }, a);
  }
  function drawClifford(m, a) {
    if (a < 0.01) return;
    const { exact, body } = weight();
    // the Clifford torus (violet) without the wedge |azimuth| < CUT; its face towards V₊, inside the tube, is cyan
    surf('cl-torus', (u, v) => tubeAt(u, v), { u: [CUT, TAU - CUT], v: [0, TAU], nu: 84, nv: 40, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.72 * body + 0.1, back: P.cyan, grid: { every: [7, 5], alpha: 0.16 } }, a);
    // the two cut faces: discs of V₊ (cyan), with the point of C₊ off their centre (ρ = 1, not √2), in the magenta V₋
    for (const [key, az] of [
      ['cl-cut0', CUT],
      ['cl-cut1', -CUT]
    ]) {
      tubeDisc(key, az, a, 0.5);
      halfPlane(key + 'h', az, a, 0.5 * body + 0.06);
    }
    // the cyan spine C₊ (κ₊ = 1, the unit circle) and the magenta spine C₋ (κ₋ = 1, the Z axis)
    tube('cl-cp', sample(120, (t) => [SK * cs(t * TAU), SK * sn(t * TAU), 0]), P.cyan, 0.016, a * exact, 0.5);
    spineMinus('cl-cm', -0.82, 0.82, a * exact);
    // the Clifford circle of the meridian at azimuth 0, where the wedge is open: κ₊ = κ₋ = 1/2
    sc.line(sample(72, (t) => tubeAt(0, t * TAU)), { color: P.ink, width: 1.4, dash: [5, 4], alpha: 0.85 * a });
    // the great circle through C₊ and C₋ in the XZ plane, the arc of the stations stronger
    sc.line(sample(96, (t) => onArc(t * TAU)), { color: P.ink, width: 1, alpha: 0.32 * a });
    sc.line(sample(32, (t) => onArc((t * PI) / 2)), { color: P.ink, width: 1.6, alpha: 0.8 * a });
    ST1.forEach((s, k) => sc.bead(onArc(s.t), { color: k === 0 ? P.cyan : k === 4 ? P.magenta : k === 2 ? P.violet : P.ink, r: k === 2 ? 5 : 3.6, alpha: a, key: 'st' + k }));
    sc.arrow([0, 0, 0.62], [0, 0, 0.8], { color: P.magenta, width: 2, headSize: 9, alpha: 0.8 * a * exact });
    sc.arrow([0, 0, -0.62], [0, 0, -0.8], { color: P.magenta, width: 2, headSize: 9, alpha: 0.8 * a * exact });
  }

  /* ---------- card 2: the turning spanning disc of C₊ ---------- */
  const S_WAIST = Math.SQRT1_2;
  /** The half-plane D₋ spanned by C₋, at the azimuth that faces the viewer of the scene. */
  const D_MINUS = 30 * DEG;
  const eyePlus = () => [SK * cs(D_MINUS), SK * sn(D_MINUS), 0];
  function drawHopf(m, a) {
    if (a < 0.01) return;
    const { exact, body } = weight(),
      beta = m.hopf.beta;
    // the Clifford torus as violet glass: both slices cross it along their waist κ₊ = 1/2
    surf('hp-torus', (u, v) => tubeAt(u, v), { u: [0, TAU], v: [0, TAU], nu: 72, nv: 36, color: P.violet, alpha: 0.07, occlude: false }, a);
    // D₊, spanned by C₊: the Yang ring at its rim (cyan) around a Yin centre (magenta), the eye that C₋ crosses
    surf('hp-band', (s, psi) => pagePt(beta, s, psi), { u: [0, S_WAIST], v: [0, TAU], nu: 14, nv: 72, colors: [P.stage, P.cyan], range: [0, 1], value: (s) => (0.55 + 0.25 * (1 - s / S_WAIST)) * body, grid: { every: [7, 9], alpha: 0.16 } }, a);
    surf('hp-disc', (s, psi) => pagePt(beta, s, psi), { u: [S_WAIST, 1], v: [0, TAU], nu: 14, nv: 72, colors: [P.stage, P.magenta], range: [0, 1], value: () => 0.62 * body, grid: { every: [7, 9], alpha: 0.16 } }, a);
    sc.line(sample(96, (t) => pagePt(beta, S_WAIST, t * TAU)), { color: P.ink, width: 1.9, alpha: 0.95 * a });
    // D₋, spanned by C₋: the Yin half-plane (magenta glass) around a Yang disc (cyan), the eye that C₊ crosses
    halfPlane('hp-half', D_MINUS, a, 0.5 * body + 0.06);
    tubeDisc('hp-eye', D_MINUS, a, 0.55);
    sc.line(sample(72, (t) => tubeAt(D_MINUS, t * TAU)), { color: P.ink, width: 1.6, alpha: 0.9 * a });
    // the spines: C₊ is the rim of D₊ and crosses D₋ once; C₋ is the edge of D₋ and crosses D₊ once
    tube('hp-cp', sample(120, (t) => [SK * cs(t * TAU), SK * sn(t * TAU), 0]), P.cyan, 0.016, a * exact, 0.5);
    spineMinus('hp-cm', -0.86, 0.98, a * exact);
    const centre = pagePt(beta, 1, 0);
    sc.bead(centre, { color: P.magenta, r: 5.4, alpha: a, key: 'pierce' });
    sc.ring(centre, { color: P.ink, r: 9, normal: cam.D, key: 'pierceR', alpha: 0.85 * a });
    sc.bead(eyePlus(), { color: P.cyan, r: 5.4, alpha: a, key: 'pierce2' });
    sc.ring(eyePlus(), { color: P.ink, r: 9, normal: cam.D, key: 'pierce2R', alpha: 0.85 * a });
    sc.arrow(add(centre, [0, 0, -0.14]), add(centre, [0, 0, 0.1]), { color: P.magenta, width: 2.2, headSize: 10, alpha: 0.9 * a * exact });
  }

  /* ---------- card 3: the planar Taiji ---------- */
  const TD = 2.1,
    TILT = 28 * DEG,
    EU = [1, 0, 0],
    EW = [0, sn(TILT), cs(TILT)],
    NRM = cross(EU, EW);
  /** The world point of (u, w) on the disc, lifted along its normal. */
  const E = (u, w, lift = 0) => add(add(scale(EU, (u - 0.5) * TD), scale(EW, w * TD)), scale(NRM, lift));
  const RELIEF = 0.035;
  /** u packed towards the ends of [0, 1], where the fish narrow to a point. */
  const uAt = (x) => (1 - cs(PI * x)) / 2;
  function drawTaiji(m, a) {
    if (a < 0.01) return;
    const { exact, body } = weight(),
      s = m.taiji.s;
    // the two fish: Yang above the S-line (raised by RELIEF), Yin below it
    surf('tj-yang', (x, t) => {
      const u = uAt(x),
        lo = sLine(u);
      return E(u, lo + t * (topOf(u) - lo), RELIEF);
    }, { u: [0, 1], v: [0, 1], nu: 72, nv: 12, colors: [P.stage, P.cyan], range: [0, 1], value: () => 0.46 * body + 0.1, grid: { every: [12, 12], alpha: 0.1 } }, a);
    surf('tj-yin', (x, t) => {
      const u = uAt(x),
        hi = sLine(u);
      return E(u, -topOf(u) + t * (hi + topOf(u)), 0);
    }, { u: [0, 1], v: [0, 1], nu: 72, nv: 12, colors: [P.stage, P.magenta], range: [0, 1], value: () => 0.46 * body + 0.08, grid: { every: [12, 12], alpha: 0.1 } }, a);
    // the wall along the S-line between the two heights, and the rim of the medallion
    surf('tj-wall', (x, t) => {
      const u = uAt(x);
      return E(u, sLine(u), t * RELIEF);
    }, { u: [0, 1], v: [0, 1], nu: 96, nv: 2, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.3 }, a);
    surf('tj-rim', (x, t) => E(0.5 + 0.5 * cs(x), 0.5 * sn(x), lerp(-0.07, x < PI ? RELIEF : 0, t)), { u: [0, TAU], v: [0, 1], nu: 96, nv: 2, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.24 }, a);
    // the eyes: a disc of the Yang colour at (1/4, 0) in the Yin fish, of the Yin colour at (3/4, 0) in the Yang fish
    const EYE = 1 / 16;
    surf('tj-eye0', (r, th) => E(0.25 + r * EYE * cs(th), r * EYE * sn(th), RELIEF + 0.006), { u: [0, 1], v: [0, TAU], nu: 4, nv: 36, colors: [P.stage, P.cyan], range: [0, 1], value: () => 0.85 }, a);
    surf('tj-eye1', (r, th) => E(0.75 + r * EYE * cs(th), r * EYE * sn(th), RELIEF + 0.006), { u: [0, 1], v: [0, TAU], nu: 4, nv: 36, colors: [P.stage, P.magenta], range: [0, 1], value: () => 0.85 }, a);
    const H = RELIEF + 0.012;
    // the outer horizon (ink) and the S-line: the cyan semicircle about 1/4 and the violet one about 3/4
    sc.line(sample(120, (t) => E(0.5 + 0.5 * cs(t * TAU), 0.5 * sn(t * TAU), H)), { color: P.ink, width: 1.3, alpha: 0.7 * a });
    tube('tj-sl', sample(48, (t) => E(0.25 - cs(t * PI) / 4, sn(t * PI) / 4, H)), P.cyan, 0.014, a * exact, 0.55);
    tube('tj-sr', sample(48, (t) => E(0.75 - cs(t * PI) / 4, -sn(t * PI) / 4, H)), P.magenta, 0.016, a * exact, 0.6);
    // the present cut u = 1/2 and the diameter w = 0
    sc.line([E(0.5, -0.5, H), E(0.5, 0.5, H)], { color: P.ink, width: 1, dash: [3, 4], alpha: 0.55 * a });
    sc.line([E(0, 0, H), E(1, 0, H)], { color: P.ink, width: 1, dash: [2, 5], alpha: 0.4 * a });
    // the inscribed light-cone diamond of §30.4: its 90° crease at u = 1/2
    sc.line([E(0, 0, H + 0.004), E(0.5, 0.5, H + 0.004), E(1, 0, H + 0.004), E(0.5, -0.5, H + 0.004), E(0, 0, H + 0.004)], { color: P.ink, width: 1.5, dash: [6, 4], alpha: 0.9 * a * body });
    for (const sgn of [1, -1]) sc.line(sample(12, (t) => E(0.5 + 0.06 * cs(-PI / 4 - (t * PI) / 2) * sgn, sgn * 0.5 + 0.06 * sn(-PI / 4 - (t * PI) / 2) * sgn, H + 0.004)), { color: P.ink, width: 2, alpha: 0.95 * a * body });
    // the shared tangent T = (0, −1) at the junction (1/2, 0)
    sc.arrow(E(0.5, 0.11, H + 0.01), E(0.5, -0.13, H + 0.01), { color: P.ink, width: 2, headSize: 9, alpha: 0.95 * a });
    // what the runners have run: the S-line and the outer arc up to s
    const ran = (fn, n) => sample(n, (t) => fn(t * s).p);
    if (s > 0.004) {
      const sA = Math.min(s, 0.5);
      tube('tj-ranL', sample(24, (t) => E(...runnerA(t * sA).p, H + 0.006)), P.cyan, 0.024, a, 0.6);
      if (s > 0.5) tube('tj-ranR', sample(24, (t) => E(...runnerA(0.5 + t * (s - 0.5)).p, H + 0.006)), P.magenta, 0.024, a, 0.6);
      tube('tj-ranB', ran(runnerB, 32).map((p) => E(p[0], p[1], H + 0.006)), P.ink, 0.018, 0.9 * a, 0.4);
    }
    const B0 = runnerB(s);
    sc.bead(E(B0.p[0], B0.p[1], H + 0.012), { color: P.ink, r: 5.2, alpha: a, key: 'runB' });
    sc.ring(E(B0.p[0], B0.p[1], H + 0.014), { color: P.ink, r: 8, normal: NRM, key: 'runBr', alpha: 0.8 * a });
    for (const [k, u] of [
      ['p0', 0],
      ['p1', 1]
    ])
      sc.bead(E(u, 0, H), { color: P.ink, r: 3.6, alpha: a, key: k });
  }

  /* ---------- card 4: the small projective ball, its twelve nodes and the rotor ---------- */
  const HB = 1;
  /** The inner band of the Clifford torus that lies in the ball: tube angles 3π/4 … 5π/4. */
  const bandAt = (az, th, k = HB, c = C0) => add(c, [k * (R2 + cs(th)) * cs(az), k * (R2 + cs(th)) * sn(az), k * sn(th)]);
  /** The great arc of S³ from the unit 1 to the node d, drawn in the ball (both ends with z ≤ 0, so it stays inside). */
  function arcFromOne(d, k = HB, c = C0) {
    const q = qnum(canon(d)).map((v) => v / 2),
      w = q[0],
      perp = [0, q[1], q[2], q[3]],
      pn = hypot(...perp);
    if (pn < TINY) return null;
    const ang = Math.atan2(pn, w),
      e = perp.map((v) => v / pn);
    return sample(32, (t) => add(c, stereo([cs(t * ang), e[1] * sn(t * ang), e[2] * sn(t * ang), e[3] * sn(t * ang)], k)));
  }
  /** The ball with its spines and nodes; shared by cards 4 and 5. mark: { alpha, beta, result } node indices or null. */
  function drawBall(prefix, c, k, a, mark) {
    const { exact, body } = weight();
    farBowl(prefix + 'bowl', c, k, a, 0.16);
    glass(prefix + 'glass', c, k, a);
    surf(prefix + 'band', (az, th) => bandAt(az, th, k, c), { u: [0, TAU], v: [0.75 * PI, 1.25 * PI], nu: 72, nv: 12, color: P.violet, alpha: 0.26 * body, occlude: false, grid: { every: [6, 3], alpha: 0.22 } }, a);
    tube(prefix + 'cp', sample(120, (t) => add(c, [k * cs(t * TAU), k * sn(t * TAU), 0])), P.cyan, 0.009 * k, a * exact, 0.25);
    tube(prefix + 'cm', [add(c, [0, 0, -k]), add(c, [0, 0, k])], P.magenta, 0.014 * k, a * exact, 0.45);
    CORE.forEach((d, i) => {
      const p = ballAt(d, k, c),
        tri = NODE_TRI[i] >= 0;
      sc.bead(p, { color: tri ? P.cyan : P.magenta, r: tri ? 5.4 : 4.4, alpha: a, key: prefix + 'n' + i });
      // 1, i and j lie on the boundary of the ball, where antipodes are glued: a faint twin marks the other copy
      if (d[3] === 0n) sc.bead(add(c, scale(sub(p, c), -1)), { color: P.magenta, r: 3, alpha: 0.4 * a, key: prefix + 'g' + i });
    });
    if (!mark) return;
    if (mark.alpha != null) sc.ring(ballAt(CORE[mark.alpha], k, c), { color: P.cyan, r: 10, normal: cam.D, key: prefix + 'ra', alpha: a });
    if (mark.result != null) {
      sc.ring(ballAt(CORE[mark.result], k, c), { color: P.violet, r: 14, normal: cam.D, key: prefix + 'rr', alpha: a });
      const arc = arcFromOne(CORE[mark.result], k, c);
      if (arc) tube(prefix + 'arc', arc, P.violet, 0.02 * k, 0.95 * a, 0.5);
    }
  }
  const TRI_NODE = TRIGRAMS.map((t) => NODE_OF.get(qkey(canon(t.d))));
  function drawHexagram(m, a) {
    if (a < 0.01) return;
    const g = m.hexagram;
    drawBall('hx-', C0, HB, a, { alpha: TRI_NODE[g.a], result: g.op ? g.op.node : null });
  }

  /* ---------- card 5: the six-prime register and the gate chamber ---------- */
  const RACK_X = -1.3,
    BAR_W = 1.08,
    BAR_H = 0.13,
    BAR_D = 0.2,
    GAP = 0.22,
    CH_C = [1.05, 0, 0.06],
    CH_K = 0.82,
    // the gate-word label floats WORD_UP pixels over the top of the chamber (the tip of C₋); the fit keeps WORD_ROOM
    // pixels more under the title for it, so that the label never has to dodge the title back down onto the tip
    WORD_UP = 26,
    WORD_ROOM = 16;
  const barZ = (j) => -0.8 + 0.28 * j + (j >= 3 ? 0.12 : 0);
  /** A box from x0 to x1 at height z (a line bar of the register). */
  function box(x0, x1, z) {
    const y0 = -BAR_D / 2,
      y1 = BAR_D / 2,
      z0 = z - BAR_H / 2,
      z1 = z + BAR_H / 2;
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
        [0, 1, 5, 4],
        [1, 2, 6, 5],
        [2, 3, 7, 6],
        [3, 0, 4, 7],
        [4, 5, 6, 7],
        [3, 2, 1, 0]
      ]
    };
  }
  const dialAt = (v, K) => [RACK_X - 0.62 + (1.24 * v) / Math.max(1, K), 0, -1.06];
  function drawFractran(m, a) {
    if (a < 0.01) return;
    const g = m.fractran,
      r = g.reg;
    // the six bars, bottom up 2, 3, 5 (inner, cyan) and 7, 11, 13 (outer, violet); a broken bar is exponent 0
    for (let j = 0; j < 6; j++) {
      const z = barZ(j),
        color = P.cyan;
      // while the clock runs between two entries, the flipping bar opens or closes its gap
      let gap = r.bits[j] ? 0 : GAP;
      if (g.next && g.next.bits[j] !== r.bits[j]) gap = lerp(gap, g.next.bits[j] ? 0 : GAP, g.f);
      const x0 = RACK_X - BAR_W / 2,
        x1 = RACK_X + BAR_W / 2;
      // a translucent poly takes a key of its own (a key keeps the material it was first drawn with)
      const pk = a < 0.99 ? '~' : '',
        st = { color, edges: P.ink, alpha: a < 0.99 ? a : 1 };
      if (gap < 0.01) sc.poly('bar' + j + pk, box(x0, x1, z), st);
      else {
        sc.poly('bar' + j + pk, box(x0, RACK_X - gap / 2, z), st);
        sc.poly('bar' + j + 'b' + pk, box(RACK_X + gap / 2, x1, z), st);
      }
    }
    // the dial of the steps under the rack
    sc.line([dialAt(0, g.K), dialAt(g.K, g.K)], { color: P.violet, width: 1.4, alpha: 0.8 * a });
    for (let k = 0; k <= g.K; k++) sc.bead(dialAt(k, g.K), { color: P.violet, r: 3.2, alpha: a, key: 'dial' + k });
    // the chamber: the walk of the gate word from 1, left gates cyan, right gates violet
    const walk = r.walk;
    drawBall('fr-', CH_C, CH_K, a, { alpha: TRI_NODE[r.a], result: NODE_OF.get(qkey(canon(walk.end))) });
    walk.steps.slice(1).forEach((st, i) => {
      const pieces = geoPath(walk.steps[i].q, st.q, CH_K, CH_C),
        color = P.violet,
        dash = st.side === 1 ? null : [5, 4],
        // the right gates run a little below the left ones, so that a step and its way back stay apart
        lift = scale(cam.U, st.side === 1 ? 0.012 : -0.012);
      pieces.forEach((pc, j) => {
        const pts = pc.map((p) => add(p, lift));
        if (j < pieces.length - 1 || pts.length < 3) sc.line(pts, { color, width: 2.2, dash, alpha: 0.95 * a });
        else {
          sc.line(pts.slice(0, -2), { color, width: 2.2, dash, alpha: 0.95 * a });
          sc.arrow(pts[pts.length - 3], pts[pts.length - 1], { color, width: 2, headSize: 9, alpha: 0.95 * a });
        }
      });
    });
  }
  /** The great arc of S³ between two units (doubled), the shorter way, drawn in the small ball: a list of pieces, cut
      where the arc leaves the half z ≤ 0 and comes back at the antipode (the boundary points are glued). */
  function geoPath(aD, bD, k, c) {
    const a = qnum(aD).map((v) => v / 2);
    let b = qnum(bD).map((v) => v / 2);
    if (dot(a, b) < 0) b = scale(b, -1);
    const om = Math.acos(clamp(dot(a, b), -1, 1));
    if (om < TINY) return [];
    const qs = sample(32, (t) => add(scale(a, sn((1 - t) * om) / sn(om)), scale(b, sn(t * om) / sn(om))));
    // a point with z > 0 is drawn as its antipode; an end on the boundary z = 0 (glued to its antipode) takes the side of
    // its neighbour, so that the arc leaves from the copy of the node it actually touches
    const flips = qs.map((q) => (abs(q[3]) <= TINY ? null : q[3] > 0));
    if (flips[0] == null) flips[0] = flips.find((f) => f != null) || false;
    for (let i = 1; i < flips.length; i++) if (flips[i] == null) flips[i] = flips[i - 1];
    const pts = qs.map((q, i) => add(c, stereo(flips[i] ? scale(q, -1) : q, k)));
    const pieces = [[pts[0]]];
    for (let i = 1; i < pts.length; i++) {
      if (norm(sub(pts[i], pts[i - 1])) > 0.5 * k) pieces.push([]);
      pieces[pieces.length - 1].push(pts[i]);
    }
    return pieces.filter((pc) => pc.length > 1);
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['OmegaMath 门码', 'OMEGAMATH GATE CODE'],
    ['古典太极（MODEL）', 'CLASSICAL TAIJI (MODEL)']
  ];
  const SCENE_NAME = {
    clifford: [['克利福德环面', 'CLIFFORD TORUS'], ['阴阳两体 V₊、V₋', 'YIN AND YANG BODIES V₊, V₋']],
    hopf: [['互锁的脊线', 'LINKED SPINES'], ['阴中有阳，阳中有阴', 'YANG IN YIN, YIN IN YANG']],
    taiji: [['零 π S 弧', 'PI-FREE S-ARC'], ['太极图的 S 线', 'THE S-LINE OF THE TAIJI']],
    hexagram: [['64 个双侧旋子', '64 BILATERAL ROTORS'], ['八卦与六十四卦', 'TRIGRAMS AND HEXAGRAMS']],
    fractran: [['四门 Ω-FRACTRAN', 'FOUR-GATE Ω-FRACTRAN'], ['爻变与门字', 'CHANGING LINES AND GATE WORDS']]
  };
  /** Gate words: ḡ with a bar that the fonts place (style.css .ob). */
  const GB = (n) => `<span class="ob">g</span>${n === 1 ? '₁' : '₂'}`;
  const wordText = (w, bar = false) => (w.length ? (bar ? [...w].reverse().map(GB) : w.map((n) => (n === 1 ? 'g₁' : 'g₂'))).join('') : '1');
  const triName = (i, lens = state.lens) => {
    const t = TRIGRAMS[i];
    return lens ? `${triHTML(t)}${L(t.zh, t.en)}` : `${triHTML(t)}(${signs(t)})`;
  };
  const hexText = (a, b) => {
    const n = hexName(a, b);
    return n ? L(`${n[0]}（第 ${n[2]} 卦）`, `${n[1]} (no. ${n[2]})`) : L(`内${TRIGRAMS[a].zh}外${TRIGRAMS[b].zh}`, `${TRIGRAMS[a].en} below ${TRIGRAMS[b].en}`);
  };
  const regimeOf = (m) => {
    const g = m[state.scene];
    return g.f ? 'moving' : state.scene[0] + g.k + (state.scene === 'hexagram' ? '.' + state.alpha : state.scene === 'fractran' ? '.' + state.pathId + state.path.length : '');
  };
  const kpTag = (x) => (x > 0.5 + TINY ? 'V₊' : x < 0.5 - TINY ? 'V₋' : L('环面上', 'on the torus'));
  function keyOf(m, s = state.scene) {
    switch (s) {
      case 'clifford': {
        const g = m.clifford;
        return g.st ? `${g.st.label} · κ₊ = ${fstr(g.st.kp)}` : `κ₊ ${approx(g.kp, 3)}`;
      }
      case 'hopf': {
        const g = m.hopf;
        return g.pg ? `Z = ${fstr(g.pg.Z)} · Lk = +1` : `Lk = +1`;
      }
      case 'taiji': {
        const g = m.taiji;
        return g.sq ? `s = ${fstr(g.sq)} · L<sub>S</sub> = L` : `s ${approx(g.s, 2)}`;
      }
      case 'hexagram': {
        const g = m.hexagram;
        return g.op ? `d<sub>H</sub> = ${g.op.d} · κ = ${fstr(g.op.kappa)}` : `β → ${L(TRIGRAMS[Math.min(g.b + 1, 7)].zh, TRIGRAMS[Math.min(g.b + 1, 7)].en)}`;
      }
      default: {
        const g = m.fractran;
        return g.f ? `N → ${g.next.N}` : `N = ${g.reg.N}`;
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
    if (s === 'clifford') {
      const st = m.clifford.st;
      if (!st) return L('沿大圆弧走向下一个有理站。', 'On the way to the next rational station of the great arc.');
      if (tiny) return `${st.label} · κ₊ = ${fstr(st.kp)} · κ₋ = ${fstr(st.km)}`;
      if (lens)
        return L(
          `阴阳两体（MODEL）：紫色的 κ₊ = 1/2 环面读作三维的 S 面，切口里青色的是阳鱼体 V₊，品红的是阴鱼体 V₋；两体全同，各占 S³ 的一半。当前 ${st.label}：κ₊ = ${fstr(st.kp)}、κ₋ = ${fstr(st.km)}。`,
          `Yin and Yang bodies (MODEL): the violet torus κ₊ = 1/2 is read as the three-dimensional S-surface; in the cut the cyan is the Yang body V₊ and the magenta the Yin body V₋; the two are congruent and each takes half of S³. Now at ${st.label}: κ₊ = ${fstr(st.kp)}, κ₋ = ${fstr(st.km)}.`
        );
      if (st.k === 0) return L('[1:0:0:0] 在青色脊线 C₊ 上：κ₊ = 1、κ₋ = 0。切口里青色的圆盘是 V₊ 的截面，C₊ 穿过它却不在圆心（ρ = 1，圆心在 ρ = √2）。', '[1:0:0:0] lies on the cyan spine C₊: κ₊ = 1, κ₋ = 0. The cyan discs in the cut are cross-sections of V₊; C₊ crosses them away from their centre (ρ = 1, the centre is at ρ = √2).');
      if (st.k === 4) return L('[0:0:1:0] 在品红脊线 C₋ 上：κ₊ = 0、κ₋ = 1。C₋ 是 Z 轴，经过 ∞ 闭合成圆；它是品红 V₋ 的中轴。', '[0:0:1:0] lies on the magenta spine C₋: κ₊ = 0, κ₋ = 1. C₋ is the Z axis, closed into a circle through ∞; it is the core of the magenta V₋.');
      if (st.k === 2)
        return L(
          `[1:0:1:0] 落在紫色的克利福德环面上：κ₊ = κ₋ = 1/2。环面把 S³ 分成全同的青色 V₊ 与品红 V₋，各占一半体积：1/2 + 1/2 = 1。以 x = y/w 为参数，κ₊ = 1/(1 + x²) 在 x = 1 的二阶射流是 ${tuple(JET1)}。`,
          `[1:0:1:0] lies on the violet Clifford torus: κ₊ = κ₋ = 1/2. The torus splits S³ into the congruent cyan V₊ and magenta V₋, half of the volume each: 1/2 + 1/2 = 1. In the parameter x = y/w, the second-order jet of κ₊ = 1/(1 + x²) at x = 1 is ${tuple(JET1)}.`
        );
      return L(
        `${st.label}：κ₊ = ${fstr(st.kp)}、κ₋ = ${fstr(st.km)}，κ₊ + κ₋ = 1，这一站在 ${kpTag(fval(st.kp))} 里。墨色的大圆弧从 C₊ 连到 C₋，在虚线圆处穿过环面。`,
        `${st.label}: κ₊ = ${fstr(st.kp)}, κ₋ = ${fstr(st.km)}, κ₊ + κ₋ = 1; the station is in ${kpTag(fval(st.kp))}. The ink great arc joins C₊ to C₋ and crosses the torus at the dashed circle.`
      );
    }
    if (s === 'hopf') {
      const pg = m.hopf.pg;
      if (!pg) return L('切片 D₊ 正绕着 C₊ 翻动；C₋ 一直只穿过它一次。', 'The slice D₊ is turning about C₊; C₋ keeps crossing it exactly once.');
      if (tiny) return `Z = ${fstr(pg.Z)} · ${L('各穿过 1 次', 'each crossed once')} · Lk = +1`;
      if (lens)
        return L(
          '阴中有阳，阳中有阴（MODEL）：C₊ 张成的切片 D₊ 是青色阳环围着品红的阳中之眼，C₋ 从那里穿过；C₋ 张成的半平面 D₋ 是品红阴面围着青色的阴中之眼，C₊ 从那里穿过。青眼读作核内保留的停机盲区 ε<sub>self</sub>，品红眼读作视界里的有理种子。',
          'Yang in Yin, Yin in Yang (MODEL): the slice D₊ spanned by C₊ is a cyan Yang ring round a magenta eye, where C₋ crosses; the half-plane D₋ spanned by C₋ is magenta Yin round a cyan eye, where C₊ crosses. The cyan eye is read as the halting reserve ε<sub>self</sub> kept in the memory core, the magenta eye as the rational seed in the horizon.'
        );
      return L(
        `两张切片：C₊ 张成的 D₊（边上 κ₊ = 1，青色环在 V₊ 里，墨色线 κ₊ = 1/2，品红盘心 [0:0:${int(pg.c)}:${int(pg.s)}] 处 κ₊ = 0）被 C₋ 恰好穿过一次（Z = ${fstr(pg.Z)}）；C₋ 张成的半平面 D₋（品红，在 V₋ 里）被 C₊ 在青色圆盘里恰好穿过一次。Lk(C₊, C₋) = +1。`,
        `Two slices: D₊, spanned by C₊ (κ₊ = 1 on its rim, the cyan ring in V₊, the ink line κ₊ = 1/2, κ₊ = 0 at the magenta centre [0:0:${int(pg.c)}:${int(pg.s)}]), is crossed by C₋ exactly once (Z = ${fstr(pg.Z)}); the half-plane D₋ spanned by C₋ (magenta, in V₋) is crossed by C₊ exactly once, inside its cyan disc. Lk(C₊, C₋) = +1.`
      );
    }
    if (s === 'taiji') {
      const g = m.taiji,
        q = g.sq;
      if (!q) return L('两名跑者正以同一速率前进。', 'The two runners are moving at the same rate.');
      if (tiny) return `s = ${fstr(q)} · L<sub>S</sub>(s) = L<sub>out</sub>(s) = ${fstr(q)} · L`;
      if (lens)
        return L(
          '太极图（MODEL）：S 线由两段直径 1/2 的半圆在 (1/2, 0) 相切而成，与外圈的半圆等长；青色的阳鱼与品红的阴鱼由绕圆心的半周旋转互换，各占一半，各含一只对方颜色的鱼眼。',
          'The Taiji (MODEL): the S-line is two semicircles of diameter 1/2 touching at (1/2, 0), as long as the outer semicircle; a half-turn about the centre exchanges the cyan Yang fish and the magenta Yin fish, so each has half, and each carries an eye of the other colour.'
        );
      if (equal(q, HALF)) return L('两名跑者同时越过 u = 1/2：琥珀色的沿 S 线、墨色的沿外半圆，都走了一半。S 线在 (1/2, 0) 两侧的切向量都是 (0, −1)（Δϑ = 0°），曲率由 −4 变成 +4；墨色虚线的光锥菱形在 u = 1/2 折 90°。', 'The two runners cross u = 1/2 together: the amber one along the S-line, the ink one along the outer semicircle, each halfway. On both sides of (1/2, 0) the S-line has the tangent (0, −1) (Δϑ = 0°) and its curvature turns from −4 to +4; the dashed ink light-cone diamond folds by 90° at u = 1/2.');
      if (equal(q, ONE)) return L('两名跑者同一时刻到达 u = 1：每段小半圆是外半圆按比例 1/2 缩小，所以 L<sub>S</sub> = L/2 + L/2 = L，不必知道 π。S 线在 (1/2, 0) 不折（切向量 (0, −1)），墨色虚线菱形在 u = 1/2 折 90°。', 'The two runners reach u = 1 at the same instant: each small semicircle is the outer semicircle scaled by 1/2, so L<sub>S</sub> = L/2 + L/2 = L without knowing π. The S-line does not fold at (1/2, 0) (tangent (0, −1)); the dashed ink diamond folds by 90° at u = 1/2.');
      if (isZero(q)) return L('两名跑者从 (0, 0) 出发：琥珀色的走 S 线（先青色半圆、后品红半圆），墨色的走外半圆；两者每单位 s 都走 L。', 'The two runners start from (0, 0): the amber one takes the S-line (the cyan semicircle, then the magenta one), the ink one the outer semicircle; both run L per unit of s.');
      return L(
        `s = ${fstr(q)}：S 线已走 ${fstr(q)} · L，外半圆也已走 ${fstr(q)} · L；所在半圆的有号曲率 κ<sub>g</sub> = ${g.s < 0.5 ? '−4' : '+4'}，外半圆是 −2。`,
        `s = ${fstr(q)}: ${fstr(q)} · L of the S-line has been run, and ${fstr(q)} · L of the outer semicircle too; the signed curvature of the present semicircle is κ<sub>g</sub> = ${g.s < 0.5 ? '−4' : '+4'}, that of the outer semicircle −2.`
      );
    }
    if (s === 'hexagram') {
      const g = m.hexagram,
        op = g.op;
      if (!op) return L('外卦正移向下一个八卦节点。', 'The outer trigram is moving to the next trigram node.');
      const A = TRIGRAMS[g.a],
        Bt = TRIGRAMS[g.b];
      if (tiny) return `${hexText(g.a, g.b)} · d<sub>H</sub> = ${op.d} · κ = ${fstr(op.kappa)}`;
      if (lens)
        return L(
          `${hexText(g.a, g.b)}（MODEL）：内卦${A.zh}、外卦${Bt.zh}，${op.d} 爻不同。读成双侧旋子 H(q) = u<sub>α</sub> q <span class="ob">u</span><sub>β</sub>，它把 1 转到紫色环，κ(1, H(1)) = ${fstr(op.kappa)}。`,
          `${hexText(g.a, g.b)} (MODEL): inner trigram ${A.en}, outer ${Bt.en}, ${op.d} line${op.d === 1 ? '' : 's'} different. Read as the bilateral rotor H(q) = u<sub>α</sub> q <span class="ob">u</span><sub>β</sub>, it turns 1 to the violet ring, κ(1, H(1)) = ${fstr(op.kappa)}.`
        );
      return L(
        `内卦 α = (${signs(A)})（青色环）、外卦 β = (${signs(Bt)})（琥珀）：H(q) = u<sub>α</sub> q <span class="ob">u</span><sub>β</sub> 把 1 送到紫色环，H(1) 的标量是 1 − d<sub>H</sub>/2 = ${fstr(op.scalar)}，κ(1, H(1)) = ${fstr(op.kappa)}。八个青色八卦节点都在克利福德环带上（κ₊ = 1/2），κ(1, u) = 1/4。`,
        `Inner trigram α = (${signs(A)}) (cyan ring), outer β = (${signs(Bt)}) (amber): H(q) = u<sub>α</sub> q <span class="ob">u</span><sub>β</sub> sends 1 to the violet ring, the scalar part of H(1) is 1 − d<sub>H</sub>/2 = ${fstr(op.scalar)} and κ(1, H(1)) = ${fstr(op.kappa)}. The eight cyan trigram nodes lie on the Clifford band (κ₊ = 1/2) with κ(1, u) = 1/4.`
      );
    }
    const g = m.fractran,
      r = g.reg,
      w = r.walk;
    if (g.f) return L('一爻正在翻转。', 'A line is flipping.');
    if (tiny) return `N = ${r.N} · |W<sub>L</sub>| = ${w.wl.length} · |W<sub>R</sub>| = ${w.wr.length}`;
    const words = L(`左门 ${wordText(w.wl)}、右门 ${wordText(w.wr, true)}`, `left gates ${wordText(w.wl)}, right gates ${wordText(w.wr, true)}`);
    if (lens)
      return L(
        `${hexText(r.a, r.b)}（MODEL）：六爻自下而上读作 2、3、5、7、11、13 的指数，阳爻是 1；寄存器 N = ${r.N}。同一卦在旋量室里写成${words}。`,
        `${hexText(r.a, r.b)} (MODEL): the six lines, bottom up, are read as the exponents of 2, 3, 5, 7, 11 and 13, a solid line being 1; the register is N = ${r.N}. In the spinor chamber the same hexagram is written as ${words}.`
      );
    const fl = r.flip;
    const head = fl
      ? L(`第 ${r.k} 步翻转 p = ${fl.p}：程序 (1/${TOKEN * fl.p}, ${fl.p}/17) 把 17 · ${fl.from} 一步变成 ${fl.to}（${fl.cleared ? '清掉' : '置上'} ${fl.p}），然后 17 不再整除而停机。`, `Step ${r.k} flips p = ${fl.p}: the program (1/${TOKEN * fl.p}, ${fl.p}/17) turns 17 · ${fl.from} into ${fl.to} in one step (${fl.cleared ? 'clearing' : 'setting'} ${fl.p}), and halts, since 17 no longer divides it.`)
      : L(`起点 N = ${r.N}。`, `Start: N = ${r.N}.`);
    return `${head}${L('', ' ')}${L(`紫色的旋量室里${words}，从 1 走到紫色环 H(1)。`, `In the violet spinor chamber ${words} walk from 1 to the violet ring H(1).`)}`;
  }
  function legendItems() {
    const lens = state.lens;
    switch (state.scene) {
      case 'clifford':
        return [
          ['cy', lens ? L('阳鱼体 V₊ · 阳脊 C₊', 'Yang body V₊ · Yang spine C₊') : 'V₊ · C₊'],
          ['vi', L('克利福德环面', 'Clifford torus')],
          ['mg', lens ? L('阴鱼体 V₋ · 阴脊 C₋', 'Yin body V₋ · Yin spine C₋') : L('V₋ · C₋ 经过 ∞', 'V₋ · C₋ through ∞')],
          ['ik', L('大圆弧 · κ₊ = 1/2 圆', 'great arc · circle κ₊ = 1/2')],
          ['am', L('当前站', 'current station')]
        ];
      case 'hopf':
        return [
          ['cy', lens ? L('阳 · C₊ · 阴中青眼', 'Yang · C₊ · cyan eye') : L('V₊ · C₊ · C₊ 的穿点', 'V₊ · C₊ · crossing of C₊')],
          ['mg', lens ? L('阴 · C₋ · 阳中品红眼', 'Yin · C₋ · magenta eye') : L('V₋ · C₋ · C₋ 的穿点', 'V₋ · C₋ · crossing of C₋')],
          ['vi', L('环面玻璃', 'torus glass')],
          ['ik', L('切片的腰 κ₊ = 1/2', 'waist κ₊ = 1/2 of the slices')],
          ['am', L('当前切片', 'current slice')]
        ];
      case 'taiji':
        return [
          ['cy', lens ? L('阳鱼 · 左半圆', 'Yang fish · left semicircle') : L('左半圆 · κ<sub>g</sub> = −4', 'left semicircle · κ<sub>g</sub> = −4')],
          ['mg', lens ? L('阴鱼 · 右半圆', 'Yin fish · right semicircle') : L('右半圆 · κ<sub>g</sub> = +4', 'right semicircle · κ<sub>g</sub> = +4')],
          ['ik', L('外半圆 · 跑者 B · 虚线菱形 ♢', 'outer semicircle · runner B · dashed diamond ♢')],
          ['am', L('跑者 A', 'runner A')]
        ];
      case 'hexagram':
        return [
          ['cy', L('八卦节点 · C₊ · 内卦 α', 'trigram nodes · C₊ · inner α')],
          ['mg', L('坐标轴单位 1、i、j、k · C₋', 'axis units 1, i, j, k · C₋')],
          ['vi', L('小球 · 环带 · H(1)', 'ball · band · H(1)')],
          ['am', L('外卦 β', 'outer β')]
        ];
      default:
        return [
          ['cy', L('六爻 2、3、5 · 7、11、13', 'six lines 2, 3, 5 · 7, 11, 13')],
          ['vi', L('门：左实线、右虚线 · H(1)', 'gates: left solid, right dashed · H(1)')],
          ['mg', L('C₋ · j、k', 'C₋ · j, k')],
          ['am', L('当前步', 'current step')]
        ];
    }
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    const s = state.scene,
      two = (zh, en) => [zh, en];
    if (s === 'clifford') {
      const st = m.clifford.st,
        text = st ? `${st.label} · κ₊ = ${fstr(st.kp)} · κ₋ = ${fstr(st.km)}` : '…';
      return {
        long: two(`紫色的克利福德环面 κ₊ = 1/2 切开一角：切口里青色的圆盘是 V₊，围着它的品红是 V₋。青色脊线 C₊ 是单位圆，品红脊线 C₋ 是 Z 轴。琥珀点沿墨色大圆弧从 C₊ 走到环面：${text}，κ₊ + κ₋ = 1。`, `The violet Clifford torus κ₊ = 1/2 with a wedge cut out: in the cut the cyan discs are V₊ and the magenta round them is V₋. The cyan spine C₊ is the unit circle and the magenta spine C₋ the Z axis. The amber point walks along the ink great arc from C₊ to the torus: ${text}, κ₊ + κ₋ = 1.`),
        fig: two(`${text}：两者之和为 1，紫色环面把 S³ 平分为青色 V₊ 与品红 V₋。`, `${text}: they add to 1, and the violet torus halves S³ into the cyan V₊ and the magenta V₋.`)
      };
    }
    if (s === 'hopf') {
      const pg = m.hopf.pg,
        z = pg ? fstr(pg.Z) : '…';
      return {
        long: two(`两张切片：C₊ 张成的 D₊ 绕 C₊ 翻动，青色环在 V₊ 里、品红盘心在 V₋ 里，品红的 C₋ 每次只从盘心穿过一次（现在 Z = ${z}）；C₋ 张成的半平面 D₋ 是品红的，青色的 C₊ 只从它的青色圆盘里穿过一次。墨色线是 κ₊ = 1/2。Lk = +1。`, `Two slices: D₊, spanned by C₊, turns about C₊, its cyan ring in V₊ and its magenta centre in V₋, and the magenta C₋ crosses it once at the centre every time (now Z = ${z}); the half-plane D₋ spanned by C₋ is magenta, and the cyan C₊ crosses it once, inside its cyan disc. The ink lines are κ₊ = 1/2. Lk = +1.`),
        fig: two(`C₋ 穿过 D₊ 一次（品红点，Z = ${z}），C₊ 穿过 D₋ 一次（青色点）：Lk = +1。`, `C₋ crosses D₊ once (magenta dot, Z = ${z}) and C₊ crosses D₋ once (cyan dot): Lk = +1.`)
      };
    }
    if (s === 'taiji') {
      const q = m.taiji.sq,
        t = q ? fstr(q) : '…';
      return {
        long: two(`琥珀跑者沿 S 线（青色半圆再品红半圆），墨色跑者沿外半圆，两者每单位 s 都走外半圆的全长 L；s = ${t}。S 线在 (1/2, 0) 的切向量 (0, −1) 两侧相同，墨色虚线菱形在 u = 1/2 折 90°。`, `The amber runner takes the S-line (the cyan semicircle, then the magenta one), the ink runner the outer semicircle, and both run the whole length L of the outer semicircle per unit of s; s = ${t}. The S-line has the same tangent (0, −1) on both sides of (1/2, 0), while the dashed ink diamond folds by 90° at u = 1/2.`),
        fig: two(`s = ${t}：两名跑者走过同样的份额；S 线在 (1/2, 0) 不折，虚线菱形折 90°。`, `s = ${t}: both runners have run the same share; the S-line does not fold at (1/2, 0), the dashed diamond folds by 90°.`)
      };
    }
    if (s === 'hexagram') {
      const g = m.hexagram,
        op = g.op,
        t = op ? `d = ${op.d} · κ = ${fstr(op.kappa)}` : '…';
      return {
        long: two(`紫色小球里是十二个胡尔维茨节点：八个青色八卦节点在克利福德环带上，四个品红的坐标轴单位 1、i、j、k 在两根脊线上。青色环是内卦 α，琥珀是外卦 β，紫色环是 H(1) = u<sub>α</sub><span class="ob">u</span><sub>β</sub>：${t}。`, `The violet ball holds the twelve Hurwitz nodes: the eight cyan trigram nodes on the Clifford band, and the four magenta axis units 1, i, j and k on the two spines. The cyan ring is the inner trigram α, the amber the outer β, and the violet ring H(1) = u<sub>α</sub><span class="ob">u</span><sub>β</sub>: ${t}.`),
        fig: two(`紫色环 H(1)：${t}；64 个按 8 + 24 + 24 + 8 分层，平均 1/4。`, `The violet ring H(1): ${t}; the 64 fall into 8 + 24 + 24 + 8, with mean 1/4.`)
      };
    }
    const r = m.fractran.reg;
    return {
      long: two(`左边青色的六条爻自下而上是 2、3、5、7、11、13 的指数，断开的是 0；寄存器 N = ${r.N}。右边紫色的旋量室里，实线箭头是左门 L<sub>g</sub>、虚线箭头是右门 R<sub><span class="ob">g</span></sub>，从 1 走到紫色环。`, `On the left the six cyan lines, bottom up, are the exponents of 2, 3, 5, 7, 11 and 13, a broken line being 0; the register is N = ${r.N}. In the violet spinor chamber on the right the solid arrows are left gates L<sub>g</sub> and the dashed arrows right gates R<sub><span class="ob">g</span></sub>, walking from 1 to the violet ring.`),
      fig: two(`N = ${r.N}；紫色实线左门与虚线右门从 1 走到紫色环。`, `N = ${r.N}; violet left gates (solid) and right gates (dashed) walk from 1 to the violet ring.`)
    };
  }

  /* ---------- labels ---------- */
  function tags(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens === 1;
    const N = (key, p, html, cls) => sc.tag(key, p, html, 'raw backed ' + cls, { occlude: false });
    if (s === 'clifford') {
      const g = m.clifford,
        now = g.st ? g.st.k : -1;
      N('cp', off([SK * cs(-24 * DEG), SK * sn(-24 * DEG), 0], 0, -18), lens ? L('阳脊 C₊', 'Yang spine C₊') : 'C₊ · κ₊ = 1', 'c-cy');
      N('cm', off([0, 0, 0.82], 0, 14), lens ? L('阴脊 C₋', 'Yin spine C₋') : 'C₋ · κ₋ = 1', 'c-mg');
      N('vp', offOut(tubeAt(CUT, -PI / 2, 0.2), [0, 0, 0], 28, [0, -6]), lens ? L('阳鱼体 V₊', 'Yang body V₊') : 'V₊ · κ₊ ≥ 1/2', 'c-cy');
      N('vm', off(tubeAt(CUT, 0, 1.25), 6, 0), lens ? L('阴鱼体 V₋', 'Yin body V₋') : 'V₋ · κ₋ ≥ 1/2', 'c-mg');
      if (!tiny) N('tor', offOut(tubeAt(PI + 0.3, PI / 2), [0, 0, 0], 22, [0, 8]), lens ? L('三维 S 面', 'three-dimensional S-surface') : 'κ₊ = κ₋ = 1/2', 'c-vi');
      N('now', offOut(onArc(g.t), [SK * 0.4, 0, SK * 0.4], 30, [12, 0]), g.st ? `${g.st.label} · κ₊ = ${fstr(g.st.kp)}` : `κ₊ ${approx(g.kp, 3)}`, 'c-am');
      if (now === 2 && !tiny) N('jet', off(onArc(g.t), -64, 26), `${tuple(JET1)}`, 'c-ik');
    }
    if (s === 'hopf') {
      const g = m.hopf,
        beta = g.beta,
        centre = pagePt(beta, 1, 0);
      N('cp', offOut([SK * cs(-150 * DEG), SK * sn(-150 * DEG), 0], C0, 26), lens ? L('阳脊 C₊', 'Yang spine C₊') : 'C₊ · κ₊ = 1', 'c-cy');
      N('cm', off([0, 0, -0.86], 0, -14), lens ? L('阴脊 C₋', 'Yin spine C₋') : 'C₋ · κ₋ = 1', 'c-mg');
      if (!tiny) N('waist', offOut(pagePt(beta, S_WAIST, -110 * DEG), centre, 24), 'κ₊ = 1/2', 'c-ik');
      N('eyeM', off(centre, -40, 20), lens ? L('阳中品红眼', 'magenta eye in Yang') : L('C₋ 穿过 D₊', 'C₋ crosses D₊'), 'c-mg');
      N('eyeC', off(eyePlus(), 34, -22), lens ? L('阴中青眼 · ε<sub>self</sub>', 'cyan eye in Yin · ε<sub>self</sub>') : L('C₊ 穿过 D₋', 'C₊ crosses D₋'), 'c-cy');
      if (!tiny) N('dm', off([SK * 2.3 * cs(D_MINUS), SK * 2.3 * sn(D_MINUS), SK * 0.9], 0, 0), lens ? L('阴面 D₋', 'Yin plane D₋') : 'D₋', 'c-mg');
      N('lk', off(centre, -40, -22), 'Lk = +1', 'c-ik');
      N('now', off(centre, 40, 6), g.pg ? `Z = ${fstr(g.pg.Z)}` : `Z ${approx(cs(beta) / (1 - sn(beta)), 2)}`, 'c-am');
    }
    if (s === 'taiji') {
      const g = m.taiji,
        H = RELIEF + 0.012,
        A = runnerA(g.s),
        Bp = runnerB(g.s).p;
      if (!tiny) N('arcL', off(E(0.25, 0.25, H), -6, 20), lens ? L('阳 · 小半圆', 'Yang · small semicircle') : '(u − 1/4)² + w² = 1/16', 'c-cy');
      if (!tiny) N('arcR', off(E(0.75, -0.25, H), 6, -20), lens ? L('阴 · 小半圆', 'Yin · small semicircle') : '(u − 3/4)² + w² = 1/16', 'c-mg');
      N('T', off(E(0.5, -0.13, H), 46, -10), 'T = (0, −1) · Δϑ = 0°', 'c-ik');
      N('kink', off(E(0.5, 0.5, H), 0, 18), '♢ · Δϑ = 90°', 'c-ik');
      N('u0', off(E(0, 0, H), -16, 0), '0', 'c-ik');
      N('u1', off(E(1, 0, H), 16, 0), '1', 'c-ik');
      N('runB', offOut(E(Bp[0], Bp[1], H), E(0.5, 0, H), 24), g.sq ? `B · ${fstr(g.sq)} L` : 'B', 'c-ik');
      N('now', offOut(E(A.p[0], A.p[1], H), E(A.arc ? 0.75 : 0.25, 0, H), 28, [0, 4]), g.sq ? `A · s = ${fstr(g.sq)}` : `A · s ${approx(g.s, 2)}`, 'c-am');
    }
    if (s === 'hexagram') {
      const g = m.hexagram;
      CORE.forEach((d, i) => {
        const p = ballAt(d, HB),
          t = NODE_TRI[i];
        if (t === g.b && !g.f) return;
        const html = t >= 0 ? (tiny ? triHTML(TRIGRAMS[t]) : triName(t)) : AXIS_NAME[i];
        N('n' + i, offOut(p, C0, tiny ? 14 : 18), html, t >= 0 ? 'c-cy' : 'c-mg');
      });
      if (g.op) N('h1', off(ballAt(CORE[g.op.node], HB), 0, -24), `H(1) · κ = ${fstr(g.op.kappa)}`, 'c-vi');
      N('now', offOut(handleWorld(g.v), C0, 30, [0, 10]), g.f ? 'β' : `β = ${tiny ? triHTML(TRIGRAMS[g.b]) : triName(g.b)}`, 'c-am');
    }
    if (s === 'fractran') {
      const g = m.fractran,
        r = g.reg;
      for (let j = 0; j < 6; j++) {
        // the names of the lines in the classical lens: 初 / 上 for the bottom and top, 九 for a solid line, 六 for a broken one
        const n = r.bits[j] ? '九' : '六',
          yao = j === 0 ? '初' + n : j === 5 ? '上' + n : n + '二三四五'[j - 1];
        const html = lens ? L(yao, `line ${j + 1} · ${r.bits[j] ? 'solid' : 'broken'}`) : `${PRIMES[j]}${SUPS[r.bits[j]]}`;
        N('p' + j, off([RACK_X - BAR_W / 2, -BAR_D / 2, barZ(j)], lens && L(0, 1) ? -46 : -22, 0), html, 'c-cy');
      }
      N('reg', off([RACK_X, 0, barZ(5) + BAR_H / 2], 0, 30), lens ? `${hexText(r.a, r.b)} · N = ${r.N}` : `N = ${r.N}`, 'c-cy');
      const w = r.walk;
      if (!tiny) N('word', off(add(CH_C, [0, 0, CH_K]), 0, WORD_UP), `W<sub>L</sub> = ${wordText(w.wl)} · W<sub>R</sub> = ${wordText(w.wr, true)}`, 'c-vi');
      N('one', offOut(ballAt(D_ONE, CH_K, CH_C), CH_C, 18, [11, 0]), '1', 'c-mg');
      N('now', off(dialAt(g.v, g.K), 52, 0), g.f ? '…' : L(`第 ${r.k}/${g.K} 步`, `step ${r.k}/${g.K}`), 'c-am');
    }
  }
  /** A relation and its digits stay on one line. */
  const kept = (html) => html.replace(/(?:&lt;|[=≈≥]) −?\d[\d./]*/g, '<span class="nb">$&</span>').replace(/‖|𝕋/g, '<span class="nm">$&</span>');
  const ACTS = {
    clifford: ['下一站 ▸', 'Next station ▸'],
    hopf: ['翻下一张圆盘 ▸', 'Next disc ▸'],
    taiji: ['下一步 ▸', 'Next step ▸'],
    hexagram: ['下一个外卦 ▸', 'Next outer trigram ▸'],
    fractran: ['下一爻 ▸', 'Next line ▸']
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
  const rim = (c, r, n = 16, z = 0) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), z]));
  const ball = (c, r) => [...rim(c, r, 12), ...range(12).map((k) => add(c, [r * cs((TAU * k) / 12), 0, r * sn((TAU * k) / 12)])), ...range(12).map((k) => add(c, [0, r * cs((TAU * k) / 12), r * sn((TAU * k) / 12)]))];
  const TORUS_OUT = SK * (R2 + 1);
  /** The largest disc of card 2 (Z = 3/2), sampled once: the frame of the card holds every disc of the rail. */
  const PAGE_HULL = (() => {
    const out = [];
    for (const pg of PAGES) for (let i = 0; i <= 6; i++) for (let j = 0; j < 12; j++) out.push(pagePt(pg.beta, i / 6, (TAU * j) / 12));
    return out;
  })();
  const SIDE = {
    clifford: () => grow(around([...rim(C0, TORUS_OUT, 24), ...rim(C0, SK * R2, 16, SK), ...rim(C0, SK * R2, 16, -SK), [0, 0, 0.9], [0, 0, -0.9]]), 0.06),
    hopf: () => grow(around([...rim(C0, TORUS_OUT, 24), ...PAGE_HULL, [0, 0, 1.02], [0, 0, -0.92]]), 0.06),
    taiji: () => grow(around([...range(24).map((k) => E(0.5 + 0.56 * cs((TAU * k) / 24), 0.56 * sn((TAU * k) / 24))), E(0.5, -0.5, -0.07)]), 0.05),
    hexagram: () => grow(around(ball(C0, HB)), 0.16),
    fractran: () => grow(around([[RACK_X - BAR_W / 2 - 0.12, 0, barZ(5) + 0.24], [RACK_X + BAR_W / 2, 0, barZ(0) - 0.4], dialAt(0, 1), ...ball(CH_C, CH_K)]), 0.08)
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
    const top = title.top + (small() ? 0 : WORD_ROOM * (w.fractran || 0));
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
    switch (state.scene) {
      case 'clifford': {
        const { k, f } = split(v, 4);
        return onArc(lerp(ST1[k].t, ST1[Math.min(k + 1, 4)].t, f));
      }
      case 'hopf': {
        const { k, f } = split(v, 4);
        return pagePt(lerp(PAGES[k].beta, PAGES[Math.min(k + 1, 4)].beta, f), 1, 0);
      }
      case 'taiji': {
        const p = runnerA(clamp(v / 8, 0, 1)).p;
        return E(p[0], p[1], RELIEF + 0.02);
      }
      case 'hexagram': {
        const { k, f } = split(v, 7),
          p0 = ballAt(TRIGRAMS[k].d, HB),
          p1 = ballAt(TRIGRAMS[Math.min(k + 1, 7)].d, HB);
        return mix(p0, p1, f);
      }
      default: {
        const K = state.path.length - 1;
        return dialAt(clamp(v, 0, K), K);
      }
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawClifford(m, w.clifford);
    drawHopf(m, w.hopf);
    drawTaiji(m, w.taiji);
    drawHexagram(m, w.hexagram);
    drawFractran(m, w.fractran);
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
  /** The top of the y range that leaves the legend rows in open headroom above the highest mark. */
  function headroom(cv, pad, rows, lo, hi) {
    const ih = Math.max(1, cv.clientHeight - pad[2] - pad[3]),
      need = 9 + ROW * (rows - 1) + 22,
      share = clamp(need / ih, 0.3, 0.75);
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
  const PAD = [46, 14, 10, 22];
  /** The plot of card 4, kept so that a click on a cell of its grid picks that hexagram. */
  let hexGrid = null;
  /** One strip plot: the legend items, the ranges and the drawing. */
  function strip(cv, items, x, lo, hi, axesOpt, draw) {
    const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12);
    const g = kit.plot(cv, { x, y: [lo, headroom(cv, PAD, rows.length, lo, hi)], pad: PAD });
    g.axes(axesOpt);
    draw(g);
    drawLegend(g, rows);
  }
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot'),
      s = state.scene;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const narrow = cv.clientWidth < 300;
    if (s === 'clifford') {
      const g0 = m.clifford;
      $('plotTitle').textContent = L('沿大圆弧 κ₊ + κ₋ = 1；两者在克利福德环面上都是 1/2', 'Along the great arc κ₊ + κ₋ = 1; both are 1/2 on the Clifford torus');
      $('plotMeta').textContent = g0.st ? g0.st.label : '…';
      strip(cv, [[P.cyan, 'κ₊'], [P.violet, 'κ₋', 'dash'], [P.ink, L('有理站', 'rational stations'), 'dot'], [P.amber, L('当前站', 'current'), 'dot']], [0, 90], 0, 1.02, { xTicks: [[0, 'C₊ · 0°'], [45, narrow ? '45°' : L('环面 · 45°', 'torus · 45°')], [90, 'C₋ · 90°']], yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.hline(0.5, P.dim, { dash: [2, 3] });
        g.vline(45, P.dim, { dash: [2, 3] });
        g.line(sample(90, (t) => [90 * t, cs((PI / 2) * t) ** 2]), P.cyan, { width: 2 });
        g.line(sample(90, (t) => [90 * t, sn((PI / 2) * t) ** 2]), P.violet, { width: 1.8, dash: [5, 4] });
        for (const st of ST1) {
          g.dot(st.t / DEG, fval(st.kp), P.cyan, 3);
          g.dot(st.t / DEG, fval(st.km), P.violet, 3);
        }
        const d = g0.t / DEG;
        g.vline(d, P.amber, { width: 1.2 });
        g.dot(d, g0.kp, P.amber, 4.5);
      });
    } else if (s === 'hopf') {
      $('plotTitle').textContent = L('D₊ 半径上的射线核（u = κ₋，边到心）：每张都一样，u = 1/2 是腰', 'Ray kernel along a radius of D₊ (u = κ₋, rim to centre): the same on every disc, waist at 1/2');
      $('plotMeta').textContent = m.hopf.pg ? `Z = ${fstr(m.hopf.pg.Z)}` : '…';
      strip(cv, [[P.cyan, 'R(1, q) = κ₊'], [P.violet, 'R(j, q) = κ₋', 'dash'], [P.magenta, '⟨hopf 1, hopf q⟩'], [P.amber, L('C₋ 的穿点', 'crossing of C₋'), 'dot']], [0, 1], -1.05, 1.05, { xTicks: [[0, narrow ? '0' : L('边 C₊', 'rim C₊')], [0.25, '1/4'], [0.5, '1/2'], [0.75, '3/4'], [1, narrow ? '1' : L('心 C₋', 'centre C₋')]], yTicks: [[-1, '−1'], [0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.hline(0, P.dim, { dash: [2, 3] });
        for (const u of [0.25, 0.75]) g.vline(u, P.ink, { dash: [3, 3], alpha: 0.6 });
        g.vline(0.5, P.ink, { width: 1.2, alpha: 0.85 });
        g.line([[0, 1], [1, 0]], P.cyan, { width: 2 });
        g.line([[0, 0], [1, 1]], P.violet, { width: 1.8, dash: [5, 4] });
        g.line([[0, 1], [1, -1]], P.magenta, { width: 1.6 });
        g.dot(0.5, 0.5, P.ink, 3.4);
        g.dot(1, 0, P.amber, 4.5);
      });
    } else if (s === 'taiji') {
      const g0 = m.taiji;
      $('plotTitle').innerHTML = L('切线角 ϑ(s)：S 线在 s = 1/2 连续（κ<sub>g</sub> −4 → +4），菱形跳 90°', 'Tangent angle ϑ(s): the S-line is continuous at s = 1/2 (κ<sub>g</sub> −4 → +4), the diamond jumps 90°');
      $('plotMeta').textContent = g0.sq ? `s = ${fstr(g0.sq)}` : '…';
      strip(cv, [[P.cyan, L('S 线 · 左半圆', 'S-line · left')], [P.magenta, L('S 线 · 右半圆', 'S-line · right')], [P.ink, L('外半圆', 'outer')], [P.ink, '♢', 'dash'], [P.amber, L('当前 s', 'current s'), 'dot']], [0, 1], -105, 105, { xTicks: [[0, '0'], [0.25, '1/4'], [0.5, '1/2'], [0.75, '3/4'], [1, '1']], yTicks: [[-90, '−90°'], [-45, '−45°'], [0, '0°'], [45, '45°'], [90, '90°']] }, (g) => {
        g.hline(0, P.dim, { dash: [2, 3] });
        g.line([[0, 45], [0.5, 45]], P.ink, { width: 1.6, dash: [6, 4] });
        g.line([[0.5, -45], [1, -45]], P.ink, { width: 1.6, dash: [6, 4] });
        g.line([[0.5, 45], [0.5, -45]], P.ink, { width: 1, dash: [2, 3], alpha: 0.7 });
        g.line(sample(40, (t) => [t, thetaOut(t)]), P.ink, { width: 1.5 });
        g.line(sample(40, (t) => [t / 2, thetaS(t / 2)]), P.cyan, { width: 2.2 });
        g.line(sample(40, (t) => [0.5 + t / 2, thetaS(0.5 + t / 2)]), P.magenta, { width: 2.2 });
        if (!narrow) {
          g.text(0.12, -70, 'κ_{g} = −4', P.cyan, { size: 10 });
          g.text(0.7, -70, 'κ_{g} = +4', P.magenta, { size: 10 });
          g.text(0.53, 30, 'Δϑ = 90°', P.ink, { size: 10 });
        }
        g.vline(g0.s, P.amber, { width: 1.2 });
        g.dot(g0.s, thetaS(g0.s), P.amber, 4.5);
      });
    } else if (s === 'hexagram') {
      const g0 = m.hexagram,
        d = g0.op ? g0.op.d : -1;
      $('plotTitle').textContent = L('64 卦：行 α、列 β，亮度 κ(1, H(1))；按 d 分层 8 + 24 + 24 + 8，平均 1/4', 'The 64: rows α, columns β, brightness κ(1, H(1)); by d 8 + 24 + 24 + 8, mean 1/4');
      $('plotMeta').textContent = g0.op ? `d = ${g0.op.d}` : '…';
      const items = [[P.violet, L('κ(1, H(1))：1、1/4、0', 'κ(1, H(1)): 1, 1/4, 0'), 'box'], [P.amber, L('当前卦 · 当前层', 'current hexagram · stratum'), 'box']];
      const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12),
        top = headroom(cv, PAD, rows.length, 0, 8.4),
        iw = Math.max(1, cv.clientWidth - PAD[0] - PAD[1]),
        ih = Math.max(1, cv.clientHeight - PAD[2] - PAD[3]),
        span = Math.max(14.5, (iw / ih) * top);
      const g = kit.plot(cv, { x: [-0.2, span - 0.2], y: [0, top], pad: PAD });
      g.axes({ xTicks: [], yTicks: [] });
      // the grid: cell (α, β) at column β, row 7 − α (Qian on top), brightness by κ
      for (let a = 0; a < 8; a++)
        for (let b = 0; b < 8; b++) {
          const o = OPS[a][b],
            now = g0.op && a === g0.a && b === g0.b;
          g.rect(b + 0.06, 7 - a + 0.06, b + 0.94, 8 - a - 0.06, P.violet, { alpha: 0.12 + 0.68 * fval(o.kappa), stroke: now ? P.amber : P.violet, strokeAlpha: now ? 1 : 0.25, width: now ? 2 : 0.6 });
        }
      // the strata in the rest of the width: bars of height count/3
      const x0 = 9.2,
        slot = (span - 0.6 - x0) / 4,
        hw = Math.min(0.42 * slot, 1.4);
      for (const st of STRATA) {
        const now = st.d === d,
          xc = x0 + slot * (st.d + 0.5);
        g.rect(xc - hw, 0, xc + hw, st.n / 3, P.violet, { alpha: now ? 0.55 : 0.3, stroke: now ? P.amber : P.violet, strokeAlpha: now ? 1 : 0.6, width: now ? 2 : 1 });
        g.text(xc, -0.55, `d = ${st.d}`, P.dim, { align: 'center', size: 9.5 });
        if (!narrow || now) g.text(xc, st.n / 3 + 0.6, narrow ? fstr(st.kappa) : `${st.n} · ${fstr(st.kappa)}`, now ? P.amber : P.ink, { align: 'center', size: 9.5 });
      }
      drawLegend(g, rows);
      hexGrid = g;
    } else {
      const g0 = m.fractran,
        K = g0.K;
      $('plotTitle').textContent = L('爻变：六个素数的指数；列下是左 · 右门字长', 'Line flips: six prime exponents; left · right word lengths below');
      $('plotMeta').textContent = `N = ${g0.reg.N}`;
      strip(cv, [[P.cyan, L('指数 1（空心是 0）', 'exponent 1 (hollow: 0)'), 'dot'], [P.ink, L('列下：左 · 右门字长', 'below: left · right word length')], [P.amber, L('当前步', 'current step'), 'box']], [-0.6, K + 0.6], -1.2, 5.6, { xTicks: range(K + 1).map((k) => [k, String(k)]), yTicks: [[0, '2'], [2, '5'], [3, '7'], [5, '13']] }, (g) => {
        for (let k = 0; k <= K; k++) {
          const r = regAt(state.path, k),
            now = k === g0.k;
          if (now) g.rect(k - 0.42, -1.1, k + 0.42, 5.45, P.amber, { alpha: 0.1, stroke: P.amber, strokeAlpha: 0.9, width: 1.4 });
          r.bits.forEach((b, j) => g.dot(k, j, P.cyan, b ? 3.4 : 2.2, b ? {} : { ring: true, width: 1.1 }));
          if (!narrow || now) g.text(k, -0.75, `${r.walk.wl.length} · ${r.walk.wr.length}`, now ? P.amber : P.ink, { align: 'center', size: 9.5 });
        }
        g.hline(2.5, P.dim, { dash: [2, 3] });
      });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'clifford':
        return L(`κ₊ = 1/4 在有理点上取不到：y² + z² = 3(w² + x²) 模 3 无穷下降；坐标 |·| ≤ ${SQUARES.M} 的整数点里一个也没有（κ₊ = 1/5 有 ${SQUARES.fifth} 个）。所以有理站取 1、4/5、1/2、1/5、0。`, `κ₊ = 1/4 is taken at no rational point: y² + z² = 3(w² + x²) has only the zero solution, by descent mod 3; none of the integer points with |·| ≤ ${SQUARES.M} has it (κ₊ = 1/5 has ${SQUARES.fifth}). So the rational stations are 1, 4/5, 1/2, 1/5 and 0.`);
      case 'hopf':
        return L(`hopf(1) = i、hopf(j) = −i 是对径点，所以 R(1, q) + R(j, q) = κ₊ + κ₋ = 1。高斯环绕积分 ${approx(GAUSS, 4)}。`, `hopf(1) = i and hopf(j) = −i are antipodal, so R(1, q) + R(j, q) = κ₊ + κ₋ = 1. The Gauss linking integral is ${approx(GAUSS, 4)}.`);
      case 'taiji':
        return L('两段小半圆的切向量在 (1/2, 0) 都是 (0, −1)，曲率 ∓1/(1/4) = ∓4；外半圆 −1/(1/2) = −2。菱形的切线在 u = 1/2 由 45° 跳到 −45°。', 'At (1/2, 0) both small semicircles have the tangent (0, −1), curvature ∓1/(1/4) = ∓4; the outer semicircle −1/(1/2) = −2. The tangent of the diamond jumps from 45° to −45° at u = 1/2.');
      case 'hexagram':
        return L(`64 个 4 × 4 矩阵都满足 MᵀM = 16·I、det M = 256（即 det H = +1），两两不同；把 (u<sub>α</sub>, <span class="ob">u</span><sub>β</sub>) 换成 (−u<sub>α</sub>, −<span class="ob">u</span><sub>β</sub>) 得到同一个 H。哈尔平均 haarKappaMoment(1) = ${fstr(haarMoment(1))}。`, `All 64 matrices 4 × 4 have MᵀM = 16·I and det M = 256 (so det H = +1) and are all different; replacing (u<sub>α</sub>, <span class="ob">u</span><sub>β</sub>) by (−u<sub>α</sub>, −<span class="ob">u</span><sub>β</sub>) gives the same H. The Haar mean is haarKappaMoment(1) = ${fstr(haarMoment(1))}.`);
      default: {
        const N = calc().fractran.reg.N;
        return L(
          `六爻全变的错卦寄存器是 N′ = 30030/N = ${M6 / N}，N · N′ = ${M6}（泰 30 × 否 1001 = 既济 110 × 未济 273）。g₁g₂ = ${quad(GATE_FACTS.g1g2)}/2 = j，g₂g₁ = ${quad(GATE_FACTS.g2g1)}/2 = i，g₁³ = ${quad(GATE_FACTS.g1cube)}/2 = −1；正字生成 ${WORDS.units} 个单位，八卦的最短字长 ≤ ${WORDS.maxTriSpin}（射影 ≤ ${WORDS.maxTriProj}）。`,
          `With all six lines changed the register becomes N′ = 30030/N = ${M6 / N}, and N · N′ = ${M6} (Tai 30 × Pi 1001 = Jiji 110 × Weiji 273). g₁g₂ = ${quad(GATE_FACTS.g1g2)}/2 = j, g₂g₁ = ${quad(GATE_FACTS.g2g1)}/2 = i, g₁³ = ${quad(GATE_FACTS.g1cube)}/2 = −1; positive words generate ${WORDS.units} units, and the shortest word of a trigram has length ≤ ${WORDS.maxTriSpin} (projectively ≤ ${WORDS.maxTriProj}).`
        );
      }
    }
  }
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      g1 = m.clifford,
      g2 = m.hopf,
      g3 = m.taiji,
      g4 = m.hexagram,
      g5 = m.fractran;
    const key = {
      clifford: g1.st ? `κ₊ + κ₋ = ${fstr(g1.st.sum)} · ${kpTag(fval(g1.st.kp))}` : '…',
      hopf: g2.pg ? `${L('各穿过', 'each crossed')} ${crossings(g2.pg.beta)} · Lk = +1` : '…',
      taiji: g3.sq ? `L<sub>S</sub>(s) = L<sub>out</sub>(s) = ${fstr(g3.sq)} · L` : '…',
      hexagram: g4.op ? `κ(1, H(1)) = ${fstr(g4.op.kappa)} · ⟨κ⟩ = ${fstr(MEAN)}` : '…',
      fractran: g5.f ? '…' : `N = ${g5.reg.N} · |W<sub>L</sub>| + |W<sub>R</sub>| = ${g5.reg.walk.wl.length + g5.reg.walk.wr.length}`
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roSplit', g1.st ? `${g1.st.label} · ${fstr(g1.st.kp)} · ${fstr(g1.st.km)} · ${fstr(g1.st.sum)}${g1.st.k === 2 ? ` · ${tuple(JET1)}` : ''}` : `κ₊ ${approx(g1.kp, 3)}`);
    put('roLink', g2.pg ? `Z = ${fstr(g2.pg.Z)} · ${crossings(g2.pg.beta)} · ${crossings(D_MINUS)} · ${g2.pg.ray.map(fstr).join(', ')}` : '…');
    put('roArc', g3.sq ? `s = ${fstr(g3.sq)} · ${fstr(g3.sq)} · ${fstr(g3.sq)} · ${equal(g3.sq, HALF) ? '−4 → +4' : g3.s < 0.5 ? '−4' : '+4'}` : `s ${approx(g3.s, 2)}`);
    put('roHex', g4.op ? `${triName(g4.a, 1)} · ${triName(g4.b, 1)} · ${g4.op.d} · ${fstr(g4.op.kappa)} · ${fstr(MEAN)}` : '…');
    put('roReg', g5.f ? '…' : `${g5.reg.N} · (${g5.reg.bits.join(', ')}) · ${g5.reg.walk.wl.length} · ${g5.reg.walk.wr.length}`);
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      clifford: ['κ₊', g1.st ? fstr(g1.st.kp) : '…'],
      hopf: ['Lk', '+1'],
      taiji: ['s', g3.sq ? fstr(g3.sq) : '…'],
      hexagram: ['κ', g4.op ? fstr(g4.op.kappa) : '…'],
      fractran: ['N', g5.f ? '…' : String(g5.reg.N)]
    }[s];
    put('keyPill', `${pillKey[0]} <strong>${pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      clifford: 'κ₊ = (w² + x²)/N · κ₋ = (y² + z²)/N · N = w² + x² + y² + z²',
      hopf: 'R(x, y) = (2κ(x, y) − 1)² + (2κ(x, y·i) − 1)² = (1 + ⟨hopf x, hopf y⟩)/2',
      taiji: '(u − 1/4)² + w² = 1/16 · (u − 3/4)² + w² = 1/16 · L<sub>S</sub> = L/2 + L/2',
      hexagram: 'H(q) = u<sub>α</sub> q <span class="ob">u</span><sub>β</sub> · Re H(1) = 1 − d<sub>H</sub>/2',
      fractran: 'Ĝ<sub>p</sub> = (1/(17p), p/17) · N = 2<sup>a₁</sup>3<sup>a₂</sup>5<sup>a₃</sup>7<sup>b₁</sup>11<sup>b₂</sup>13<sup>b₃</sup>'
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    stationChips.set(g1.st ? String(g1.st.k) : null, true);
    pageChips.set(g2.pg ? String(g2.pg.k) : null, true);
    runChips.set(g3.sq && g3.k % 2 === 0 ? String(g3.k) : null, true);
    innerChips.set(String(state.alpha), true);
    const hx = Object.entries(HEX_PRESETS).find(([, [a, b]]) => a === state.alpha && g4.op && b === g4.b);
    hexChips.set(hx ? hx[0] : null, true);
    dhChips.set(g4.op ? String(g4.op.d) : null, true);
    pathChips.set(PATHS[state.pathId] ? state.pathId : null, true);
    const bits = g5.reg.bits;
    for (const b of $('yaoChips').querySelectorAll('[data-yao]')) b.setAttribute('aria-pressed', String(!!bits[Number(b.dataset.yao)]));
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
    rate: RAILS.clifford.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: 4,
    t: STILL.clifford,
    format: (t) => {
      const v = settled(t),
        sc0 = state.scene,
        max = RAILS[sc0].max(),
        { k, f } = split(Math.min(v, max), max);
      switch (sc0) {
        case 'clifford':
          return f > 0 ? `${ST1[k].label} → ${ST1[k + 1].label}` : `${ST1[k].label} · κ₊ = ${fstr(ST1[k].kp)}`;
        case 'hopf':
          return f > 0 ? `Z → ${fstr(PAGES[k + 1].Z)}` : `Z = ${fstr(PAGES[k].Z)}`;
        case 'taiji':
          return f > 0 ? `s ${approx(v / 8, 2)}` : `s = ${fstr(STEPS3[k])}`;
        case 'hexagram':
          return f > 0 ? `β → ${L(TRIGRAMS[k + 1].zh, TRIGRAMS[k + 1].en)}` : `β = ${L(TRIGRAMS[k].zh, TRIGRAMS[k].en)} (${signs(TRIGRAMS[k])})`;
        default:
          return f > 0 ? `${k} → ${k + 1}` : `${k}/${max} · N = ${regOf(state.path[k])}`;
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
  const stationChips = kit.chips($('stationChips'), 'st', (v) => steer('clifford', () => clock.set(Number(v))));
  const pageChips = kit.chips($('pageChips'), 'pg', (v) => steer('hopf', () => clock.set(Number(v))));
  const runChips = kit.chips($('runChips'), 'rn', (v) => steer('taiji', () => clock.set(Number(v))));
  /** The entry of the path card 5 shows now: between two entries it is the lower one, as the register and the lines read it. */
  const presentEntry = () => clamp(Math.floor(clock.t + TINY), 0, state.path.length - 1);
  const innerChips = kit.chips($('innerChips'), 'al', (v) => {
    const go = state.scene === 'fractran' ? 'fractran' : 'hexagram';
    steer(go, () => {
      state.alpha = Number(v);
      if (go === 'fractran') {
        // the inner trigram of the present entry of the path becomes α; a new path starts from there
        const now = state.path[presentEntry()],
          bits = [...TRIGRAMS[state.alpha].bits, ...now.slice(3)];
        state.path = [bits];
        state.pathId = 'free';
        setRail();
        clock.set(0);
      }
    });
  });
  const hexChips = kit.chips($('hexChips'), 'hx', (v) =>
    steer('hexagram', () => {
      const [a, b] = HEX_PRESETS[v];
      state.alpha = a;
      clock.set(b);
    })
  );
  const dhChips = kit.chips($('dhChips'), 'dh', (v) =>
    steer('hexagram', () => {
      const b = TRIGRAMS.findIndex((t) => hamming(TRIGRAMS[state.alpha], t) === Number(v));
      clock.set(b);
    })
  );
  const pathChips = kit.chips($('pathChips'), 'tr', (v) =>
    steer('fractran', () => {
      state.pathId = v;
      state.path = PATHS[v];
      setRail();
      clock.set(state.path.length - 1);
    })
  );
  /** Flip one line: the path goes on from the present entry with the flipped register (at most twelve steps). */
  function flipLine(j) {
    steer('fractran', () => {
      const k = presentEntry(),
        now = state.path[k],
        next = now.map((x, i) => (i === j ? 1 - x : x));
      state.path = [...state.path.slice(0, k + 1), next].slice(-13);
      state.pathId = 'free';
      state.alpha = triOfBits(next.slice(0, 3));
      setRail();
      clock.set(state.path.length - 1);
    });
  }
  for (const b of $('yaoChips').querySelectorAll('[data-yao]'))
    b.addEventListener('click', () => {
      flipLine(Number(b.dataset.yao));
      stage.focus({ preventScroll: true });
    });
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
    Object.assign(state, { at: { ...STILL }, alpha: 0, path: PATHS['kun-qian'], pathId: 'kun-qian' });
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
  function writeNotes(m) {
    const n = noteOf(m),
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

  $('plot').addEventListener('click', (ev) => {
    if (state.scene !== 'hexagram' || !hexGrid) return;
    const r = $('plot').getBoundingClientRect(),
      x = hexGrid.invX(ev.clientX - r.left),
      y = hexGrid.invY(ev.clientY - r.top),
      b = Math.floor(x),
      a = 7 - Math.floor(y);
    if (b < 0 || b > 7 || a < 0 || a > 7) return;
    steer('hexagram', () => {
      state.alpha = a;
      clock.set(b);
    });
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
  function benchmarks() {
    /* card 1: the share of S³ with κ₊ ≥ 1/2, by Simpson's rule on the volume element sin η cos η dη of the Hopf angle η */
    const simpson = (f, a, b, n = 2048) => {
      const h = (b - a) / n;
      let s = f(a) + f(b);
      for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
      return (s * h) / 3;
    };
    const el = (eta) => sn(eta) * cs(eta),
      vol = simpson(el, 0, PI / 4) / simpson(el, 0, PI / 2);
    /* card 3: the lengths of the S-line and the outer semicircle by polygons, the area of one fish by Simpson */
    const poly = (fn) => {
      let L0 = 0,
        prev = fn(0).p;
      for (let i = 1; i <= 4000; i++) {
        const p = fn(i / 4000).p;
        L0 += hypot(p[0] - prev[0], p[1] - prev[1]);
        prev = p;
      }
      return L0;
    };
    const lenS = poly(runnerA),
      lenOut = poly(runnerB),
      fish = simpson((u) => topOf(u) - sLine(u), 0, 0.5, 4096) + simpson((u) => topOf(u) - sLine(u), 0.5, 1, 4096),
      fishShare = fish / (PI / 4);
    /* card 4 */
    const keys = new Set(ALL_OPS.map((o) => o.M.flat().join(','))),
      units = ALL_OPS.filter((o) => qn2(o.H1) === 4n && o.node != null).length;
    const sameSign = (() => {
      const a = TRIGRAMS[2].d,
        b = TRIGRAMS[5].d,
        M1 = opMatrix(a, b).flat().join(','),
        M2 = opMatrix(qneg(a), qneg(b)).flat().join(','),
        M3 = opMatrix(a, qneg(b)).flat().join(',');
      return M1 === M2 && M1 !== M3;
    })();
    /* card 5 */
    const regs = [];
    for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) regs.push(regOf(bitsOf(a, b)));
    const regsOk = new Set(regs.map(String)).size === 64 && regs.every((n) => M6 % n === 0n);
    let toggles = 0,
      toggleOk = 0;
    for (const N of regs)
      for (let j = 0; j < 6; j++) {
        const t = toggle(N, j);
        toggles++;
        const expect = N % PRIMES[j] === 0n ? N / PRIMES[j] : N * PRIMES[j];
        if (t.to === expect && t.halts) toggleOk++;
      }
    // the exponents read back from each register by trial division: the ledger of the 64 is a bijection
    const ledger = regs.every((N, i) => {
      const bits = PRIMES.map((p) => (N % p === 0n ? 1 : 0));
      return regOf(bits) === N && qkey(bits.map(B)) === qkey(bitsOf(Math.floor(i / 8), i % 8).map(B));
    });
    const walks = ALL_OPS.map((o) => gateWalk(o.a, o.b)),
      walksOk = walks.every((w) => w.ok && w.rawOk);
    /* the order separation of the Lean module, recomputed */
    const psiX = [1n, 2n, 0n, 0n],
      psiY = [1n, 0n, 2n, 0n],
      psiXY = qmul(psiX, psiY),
      psiYX = qmul(psiY, psiX),
      gate = qconj(psiY),
      outXY = qmul(psiXY, gate),
      outYX = qmul(psiYX, gate);
    const order = { psiXY, psiYX, n: [qn2(psiXY), qn2(psiYX)], outXY, outYX, step: qkey(outXY) === qkey(psiX.map((v) => 5n * v)), blocked: outYX.some((v) => v % 5n !== 0n) };
    /* the six-beat orbit of g₁ */
    const beats = [];
    let g = D_ONE;
    for (let k = 1; k <= 6; k++) {
      g = dmul(G1, g);
      beats.push(g);
    }
    const kSpin = (d) => frac(2n + d[0], 4n);
    return {
      split: ST1.filter((s) => s.sumOk).length,
      lean1: ST1.filter((s) => equal(plus(s.lean.kappa, s.lean.spread), ONE) && equal(s.lean.kappa, s.kp)).length,
      anti: (() => {
        const l = ST1[4].lean;
        return isZero(l.kappa) && equal(l.spread, ONE) && equal(l.X, whole(-1)) && isZero(l.Y);
      })(),
      vol,
      quarter: SQUARES.quarter,
      cross: PAGES.map((pg) => crossings(pg.beta)),
      crossMinus: crossings(D_MINUS),
      rayAll: [Q1, QJ, QI].flatMap((a) => ST1.map((s) => equal(rayInner(a, s.q), rayHopf(a, s.q)))).filter(Boolean).length,
      lenS,
      lenOut,
      lenDev: abs(lenS / lenOut - 1),
      fishShare,
      fishDev: abs(fishShare - 0.5) / 0.5,
      core: CORE.filter((d) => qn2(d) === 4n).length,
      onTorus: TRIGRAMS.filter((t) => equal(kPlus(t.d), HALF) && equal(kapQ(Q1, t.d), QUARTER)).length,
      strata: STRATA.map((s) => s.n),
      strataOk: STRATA.every((s) => s.same),
      so4: ALL_OPS.filter((o) => o.orth && o.det === 256n).length,
      distinct: keys.size,
      units,
      sameSign,
      haar1: haarMoment(1),
      haar2: haarMoment(2),
      evenChar1: plus(times(whole(4), haarMoment(1)), whole(-1)),
      evenChar2: plus(minus(times(whole(16), haarMoment(2)), times(whole(12), haarMoment(1))), ONE),
      regsOk,
      ledger,
      toggles,
      toggleOk,
      walksOk,
      order,
      beats,
      beatsOk: qkey(beats[2]) === qkey([-2n, 0n, 0n, 0n]) && qkey(beats[5]) === qkey(D_ONE) && isZero(kSpin(beats[2])) && equal(kSpin(beats[5]), ONE),
      loop: LOOP1,
      coch: COCH,
      gauss: GAUSS
    };
  }
  const BENCH = benchmarks();
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    split: () => `${BENCH.split}/5`,
    vol: () => approx(BENCH.vol, 6),
    quarter: () => String(BENCH.quarter),
    cross: () => `${BENCH.cross.join(', ')}; ${BENCH.crossMinus}`,
    gauss: () => approx(BENCH.gauss, 6),
    ray: () => `${BENCH.rayAll}/15`,
    len: () => approx(BENCH.lenS / BENCH.lenOut, 6),
    area: () => approx(BENCH.fishShare, 6),
    tan: () => `(${fstr(JUNCTION.tU[0])}, ${fstr(JUNCTION.tU[1])}), (${fstr(JUNCTION.tL[0])}, ${fstr(JUNCTION.tL[1])})`,
    core: () => `${BENCH.core}/12`,
    strata: () => BENCH.strata.join(' + '),
    mean: () => fstr(MEAN),
    so4: () => `${BENCH.so4}/64`,
    distinct: () => `${BENCH.distinct}/64`,
    regs: () => (BENCH.regsOk ? '64/64' : '≠'),
    toggles: () => `${BENCH.toggleOk}/${BENCH.toggles}`,
    gates: () => `j, i, −1`,
    words: () => `${WORDS.units} · ≤ ${WORDS.maxSpin} · ≤ ${WORDS.maxProj}`
  };
  /** The text of the NUM box. */
  function numText(say) {
    const Bn = BENCH,
      list = (xs) => xs.join(say('、', ', ')),
      o = Bn.order,
      C = Bn.coch;
    return say(
      `打开页面时由脚本用整数与分数现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。卡 1：五个有理站 [w:0:y:0] 上 κ₊ + κ₋ = 1 成立 ${Bn.split}/5，取 (p, q) = (y, w) 时 κ(p, q) = κ₊、κ(p, q) + spread(p, q) = 1 成立 ${Bn.lean1}/5；[0:0:1:0] 即 (p, q) = (1, 0)，κ、spread、cayleyX、cayleyY ${Bn.anti ? '为 0、1、−1、0' : '不符'}；κ₊ 沿站点出去再回来，边差之和 ${fstr(Bn.loop.open)} 与 ${fstr(Bn.loop.closed)}；κ₊ ≥ 1/2 占 S³ 体积的份额（辛普森，2048 段）${approx(Bn.vol, 6)}；坐标 |·| ≤ ${SQUARES.M} 的整数点里 κ₊ = 1/4 的有 ${SQUARES.quarter} 个、κ₊ = 3/4 的有 ${SQUARES.threeQuarters} 个、κ₊ = 1/5 的有 ${SQUARES.fifth} 个。卡 2：五张圆盘 D₊ 被 C₋ 穿过的次数 ${list(Bn.cross.map(String))}，半平面 D₋ 被 C₊ 穿过 ${Bn.crossMinus} 次；高斯环绕积分（256 × 512 网格）${approx(Bn.gauss, 6)}；R(a, q) 的两种算法在 a = 1、j、i 与五个站上相同 ${Bn.rayAll}/15，五张圆盘的边、腰、心上 R(1, ·) + R(j, ·) = 1 ${PAGES.filter((pg) => pg.rayOk).length}/5。卡 3：S 线与外半圆的折线长度比 ${approx(Bn.lenS / Bn.lenOut, 8)}（4000 段），一条鱼占圆盘的份额 ${approx(Bn.fishShare, 6)}，(1/2, 0) 处两段的单位切向量 (${fstr(JUNCTION.tU[0])}, ${fstr(JUNCTION.tU[1])}) 与 (${fstr(JUNCTION.tL[0])}, ${fstr(JUNCTION.tL[1])})，曲率 ${fstr(JUNCTION.kU)}、${fstr(JUNCTION.kL)}，外半圆 ${fstr(JUNCTION.kOut)}。卡 4：十二个核元的二倍模方为 4 ${Bn.core}/12；八卦节点 κ₊ = 1/2 且 κ(1, u) = 1/4 ${Bn.onTorus}/8；64 个 H(1) 的分层 ${Bn.strata.join(' + ')}，同层 κ 相同${Bn.strataOk ? '' : '（不符）'}，κ 之和 ${fstr(MEAN64)}、平均 ${fstr(MEAN)}；MᵀM = 16·I 且 det M = 256 的矩阵 ${Bn.so4}/64，两两不同 ${Bn.distinct}/64，H(1) 是胡尔维茨单位 ${Bn.units}/64；同时换号给出同一矩阵、只换一侧不同：${Bn.sameSign ? '是' : '否'}；haarKappaMoment(1) = ${fstr(Bn.haar1)}、haarKappaMoment(2) = ${fstr(Bn.haar2)}，偶特征 4κ − 1 与 16κ² − 12κ + 1 的期望 ${fstr(Bn.evenChar1)}、${fstr(Bn.evenChar2)}。卡 5：64 个寄存器两两不同且整除 ${M6}：${Bn.regsOk ? '是' : '否'}，试除读回的指数与卦相符：${Bn.ledger ? '是' : '否'}；翻转程序一步后停机 ${Bn.toggleOk}/${Bn.toggles}；64 个门字从 1 走到 u<sub>α</sub><span class="ob">u</span><sub>β</sub>，且 k 个门的原始乘积是 2<sup>k</sup> 倍的单位：${Bn.walksOk ? '是' : '否'}；g₁ 的六拍 ${Bn.beats.map(quad).join(' → ')}（二倍坐标），g₁³ = −1、κ<sub>spin</sub>(1, g₁³) = 0、g₁⁶ = 1：${Bn.beatsOk ? '是' : '否'}；正字生成 ${WORDS.units} 个单位、${WORDS.classes} 个射影类，最短字长 ≤ ${WORDS.maxSpin}（射影 ≤ ${WORDS.maxProj}），八卦 ${list(WORDS.triSpin.map(String))}（射影 ${list(WORDS.triProj.map(String))}）；ψ<sub>XY</sub> = ${quad(o.psiXY)}、ψ<sub>YX</sub> = ${quad(o.psiYX)}，模方 ${o.n.join('、')}，ψ<sub>XY</sub>·(1 − 2j) = ${quad(o.outXY)} = 5·ψ<sub>X</sub>：${o.step ? '是' : '否'}，ψ<sub>YX</sub>·(1 − 2j) = ${quad(o.outYX)}，5 不整除它：${o.blocked ? '是' : '否'}。detGram3(1, pHalf, qHalf) = ${fstr(GRAM_ORTHO)}，kappaJetAt(1) = ${tuple(JET1)}。四点上的 d₂(d₁e) 在 ${C.quads} 个四元组上非零 ${C.d2d1} 处，以 base = 0 的锥还原 F 不符 ${C.coneBad} 处，改动一面后 d₂ 非零 ${C.broken} 处，闭链 0 → 1 → 2 → 3 → 0 上 d₀f 之和 ${C.loop}。数值演示，不是证明。`,
      `Computed in integers and fractions by the script when the page opens, single instances of the theorems and literature results above; it does not check their hypotheses. Card 1: κ₊ + κ₋ = 1 holds at ${Bn.split}/5 rational stations [w:0:y:0]; with (p, q) = (y, w), κ(p, q) = κ₊ and κ(p, q) + spread(p, q) = 1 hold at ${Bn.lean1}/5; [0:0:1:0] is (p, q) = (1, 0), where κ, spread, cayleyX and cayleyY ${Bn.anti ? 'are 0, 1, −1 and 0' : 'disagree'}; out along the stations and back, the edge differences of κ₊ add up to ${fstr(Bn.loop.open)} and ${fstr(Bn.loop.closed)}; the share of the volume of S³ with κ₊ ≥ 1/2 (Simpson, 2048 panels) is ${approx(Bn.vol, 6)}; among the integer points with |·| ≤ ${SQUARES.M}, ${SQUARES.quarter} have κ₊ = 1/4, ${SQUARES.threeQuarters} have κ₊ = 3/4 and ${SQUARES.fifth} have κ₊ = 1/5. Card 2: the five discs D₊ are crossed by C₋ ${list(Bn.cross.map(String))} times and the half-plane D₋ by C₊ ${Bn.crossMinus} time${Bn.crossMinus === 1 ? '' : 's'}; the Gauss linking integral (a 256 × 512 grid) is ${approx(Bn.gauss, 6)}; the two ways of computing R(a, q) agree for a = 1, j, i at the five stations, ${Bn.rayAll}/15, and R(1, ·) + R(j, ·) = 1 at the rim, the waist and the centre of ${PAGES.filter((pg) => pg.rayOk).length}/5 discs. Card 3: the polygonal lengths of the S-line and the outer semicircle have ratio ${approx(Bn.lenS / Bn.lenOut, 8)} (4000 segments), one fish takes ${approx(Bn.fishShare, 6)} of the disc, the unit tangents of the two halves at (1/2, 0) are (${fstr(JUNCTION.tU[0])}, ${fstr(JUNCTION.tU[1])}) and (${fstr(JUNCTION.tL[0])}, ${fstr(JUNCTION.tL[1])}), the curvatures ${fstr(JUNCTION.kU)} and ${fstr(JUNCTION.kL)}, the outer semicircle ${fstr(JUNCTION.kOut)}. Card 4: the twelve core elements have doubled squared norm 4, ${Bn.core}/12; the trigram nodes have κ₊ = 1/2 and κ(1, u) = 1/4, ${Bn.onTorus}/8; the strata of the 64 values H(1) are ${Bn.strata.join(' + ')}, with one κ per stratum${Bn.strataOk ? '' : ' (disagrees)'}, the sum of κ is ${fstr(MEAN64)} and the mean ${fstr(MEAN)}; ${Bn.so4}/64 matrices have MᵀM = 16·I and det M = 256, ${Bn.distinct}/64 are different, and H(1) is a Hurwitz unit for ${Bn.units}/64; changing both signs gives the same matrix and changing one side alone does not: ${Bn.sameSign ? 'yes' : 'no'}; haarKappaMoment(1) = ${fstr(Bn.haar1)} and haarKappaMoment(2) = ${fstr(Bn.haar2)}, and the even characters 4κ − 1 and 16κ² − 12κ + 1 have expectations ${fstr(Bn.evenChar1)} and ${fstr(Bn.evenChar2)}. Card 5: the 64 registers are different and divide ${M6}: ${Bn.regsOk ? 'yes' : 'no'}, and the exponents read back by trial division match the hexagrams: ${Bn.ledger ? 'yes' : 'no'}; the toggle programs halt after one step ${Bn.toggleOk}/${Bn.toggles}; the 64 gate words walk from 1 to u<sub>α</sub><span class="ob">u</span><sub>β</sub>, the raw product of k gates being 2<sup>k</sup> times the unit: ${Bn.walksOk ? 'yes' : 'no'}; the six beats of g₁ are ${Bn.beats.map(quad).join(' → ')} (doubled), and g₁³ = −1, κ<sub>spin</sub>(1, g₁³) = 0, g₁⁶ = 1: ${Bn.beatsOk ? 'yes' : 'no'}; positive words generate ${WORDS.units} units and ${WORDS.classes} projective classes, the shortest word has length ≤ ${WORDS.maxSpin} (projectively ≤ ${WORDS.maxProj}), for the trigrams ${list(WORDS.triSpin.map(String))} (projectively ${list(WORDS.triProj.map(String))}); ψ<sub>XY</sub> = ${quad(o.psiXY)} and ψ<sub>YX</sub> = ${quad(o.psiYX)} have squared norms ${o.n.join(' and ')}, ψ<sub>XY</sub>·(1 − 2j) = ${quad(o.outXY)} = 5·ψ<sub>X</sub>: ${o.step ? 'yes' : 'no'}, and ψ<sub>YX</sub>·(1 − 2j) = ${quad(o.outYX)}, not divisible by 5: ${o.blocked ? 'yes' : 'no'}. detGram3(1, pHalf, qHalf) = ${fstr(GRAM_ORTHO)} and kappaJetAt(1) = ${tuple(JET1)}. On four points d₂(d₁e) is nonzero on ${C.d2d1} of ${C.quads} quadruples, the cone from base 0 rebuilds F with ${C.coneBad} failures, after one face is changed d₂ is nonzero on ${C.broken} quadruples, and along the closed chain 0 → 1 → 2 → 3 → 0 the sum of d₀f is ${C.loop}. A numerical illustration, not a proof.`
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
    const m = calc(),
      r = m.fractran.reg;
    return plain({
      scene: state.scene,
      at: state.at,
      regime: regimeOf(m),
      lens: state.lens ? 'classical' : 'omega',
      clifford: m.clifford.st ? { k: m.clifford.st.k, q: m.clifford.st.q, kPlus: m.clifford.st.kp, kMinus: m.clifford.st.km, sum: m.clifford.st.sum } : { moving: true, kPlus: m.clifford.kp },
      hopf: m.hopf.pg ? { k: m.hopf.pg.k, c: m.hopf.pg.c, s: m.hopf.pg.s, r: m.hopf.pg.r, Z: m.hopf.pg.Z, centre: m.hopf.pg.centre, waist: m.hopf.pg.waist, ray: m.hopf.pg.ray, rayJ: m.hopf.pg.rayJ, crossings: crossings(m.hopf.pg.beta), crossingsMinus: crossings(D_MINUS) } : { moving: true, beta: m.hopf.beta },
      taiji: { s: m.taiji.s, exact: m.taiji.sq, A: runnerA(m.taiji.s), B: runnerB(m.taiji.s), thetaS: thetaS(m.taiji.s), kappaG: m.taiji.s < 0.5 ? -4 : 4 },
      hexagram: { alpha: state.alpha, beta: m.hexagram.b, moving: m.hexagram.f > 0, op: m.hexagram.op ? { d: m.hexagram.op.d, H1: m.hexagram.op.H1, kappa: m.hexagram.op.kappa, node: m.hexagram.op.node, M: m.hexagram.op.M } : null, mean: MEAN },
      fractran: { pathId: state.pathId, path: state.path, k: r.k, K: m.fractran.K, bits: r.bits, N: r.N, alpha: r.a, beta: r.b, flip: r.flip, wordL: r.walk.wl, wordR: r.walk.wr, end: r.walk.end, steps: r.walk.steps.map((s) => ({ q: s.q, side: s.side, gate: s.gate, raw: s.raw })) },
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
    lens: () => (state.lens ? 'classical' : 'omega'),
    lang: () => (TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh'),
    camera: () => ({ ...sc.cam, view: state.cam }),
    scene: () => state.scene,
    stations: () => plain(ST1.map((s) => ({ k: s.k, q: s.q, kPlus: s.kp, kMinus: s.km, t: s.t }))),
    pages: () => plain(PAGES.map((p) => ({ k: p.k, c: p.c, s: p.s, r: p.r, Z: p.Z, beta: p.beta }))),
    trigrams: () => plain(TRIGRAMS.map((t) => ({ key: t.key, s: t.s, d: t.d, node: TRI_NODE[t.i] }))),
    core: () => plain(CORE),
    strata: () => plain(STRATA),
    mean: () => plain(MEAN),
    words: () => plain({ units: WORDS.units, classes: WORDS.classes, maxSpin: WORDS.maxSpin, maxProj: WORDS.maxProj, triSpin: WORDS.triSpin, triProj: WORDS.triProj, trigramWords: TRIGRAMS.map((t) => wordOf(t.i)) }),
    paths: () => plain(PATHS),
    bench: () => plain({ ...BENCH, beats: BENCH.beats, words: null }),
    presets: () => plain(PRESETS),
    /** Viewport coordinates of the amber handle at the rail value v of the present card, for drag targets. */
    dragTarget: () => viewportPoint
  };
  for (const [k, get] of Object.entries(getters)) Object.defineProperty(DEBUG, k, { get, enumerable: true });
  Object.defineProperty(DEBUG, 'state', { value: snapshot, enumerable: true });
  window.TAIJI64_DEBUG = Object.freeze(DEBUG);
  window.TRV_THUMB = () => {
    cards.pick('clifford-torus-dual-solid-tori-split');
    clock.pause();
    clock.set(STILL.clifford);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
