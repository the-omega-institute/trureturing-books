/* OMEGA//OCTANT-TAIJI · 八分球极小圆弧信息原胞、三正交维各向同性、三维太极球双鱼眼核环与有理自相似嵌套 · the one-eighth
   octant information atom, three-axis isotropy, the 3D Taiji sphere core ring and rational self-similar nesting
   (Chapter 30, §30.7)
   World (kit.solid): z up, the unit ball at the origin, and five pictures of it:
     cuts      the ball cut by x = 0, y = 0 and z = 0 in turn: the kept piece lit violet, the pieces cut away set aside in
               dim violet along the normals of their cuts, the eight sign copies of (3, 4, 12)/13 on the sphere and an
               ink reading screen with the simplex κ₁ + κ₂ + κ₃ = 1 on which every copy lands;
     atom      the positive octant atom ℰ_{1/8} in a glass sphere: its three right-angled corners, a ray and the arcs of
               its three readings, the magenta vector carried by parallel transport round e₁ → e₂ → e₃ → e₁, and the
               violet circle on which the rotor r = [1:1:1:1] carries the three axes about the barycentre [0:1:1:1];
     assembly  the eight octant cells, four cyan Yang and four magenta Yin, moved in along their diagonals by λ: the inner
               walls and the 3 + 3 inner edges of each class fade, the six seam arcs glow violet;
     eye       a glass ball sliced by the ink plane z = 0: the eye balls 𝒪± of radius ρ (lower halves opaque), the Yang
               and Yin halves of the slice, the violet dividing curve and the ink core ring Γ_eye;
     nest      the depth L of three nestings: the midpoint quadtree of the octant cap (cyan corner cells, magenta
               inverted cells), a chain of 2^L spindles along the diagonal, or the octree of 8^L Taiji sub-balls.
   Fractions are pairs of big integers [p, q], q > 0; a number is printed after “=” only when the printed digits are the
   value and after “≈” when they round it. A rail value between two stations is a real state of its own: its numbers are
   computed in floating point and printed after “≈”. Colours are read from the CSS tokens at every frame, so a change of
   theme repaints at once; amber stays with the HTML handle and the active controls, red stays in the OPEN boxes.
   Probe and controls: window.OCTANT_TAIJI_DEBUG. */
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
  const ease = (x) => x * x * (3 - 2 * x);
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
  const C0 = [0, 0, 0],
    UP = [0, 0, 1];
  /** Rotation of v by the angle a about the unit axis n (Rodrigues). */
  const rotAbout = (v, n, a) => add(add(scale(v, cs(a)), scale(cross(n, v), sn(a))), scale(n, dot(n, v) * (1 - cs(a))));
  /** The point at the fraction t of the great arc from the unit vector a to the unit vector b. */
  function slerp(a, b, t) {
    const w = Math.acos(clamp(dot(a, b), -1, 1));
    if (w < 0.000001) return a.slice();
    const s = sn(w);
    return add(scale(a, sn((1 - t) * w) / s), scale(b, sn(t * w) / s));
  }
  const arcPts = (a, b, n = 24, r = 1) => sample(n, (t) => scale(slerp(unit(a), unit(b), t), r));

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
    HALF = frac(1n, 2n);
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
  const fstr = ([p, q]) => String(p).replace('-', '−') + (q === 1n ? '' : '/' + q);
  /** A fraction in d decimals, rounded to the nearest: the text, and whether the decimal is the fraction itself. */
  function decimals([p, q], d) {
    const a = (p < 0n ? -p : p) * 10n ** BigInt(d),
      k = (2n * a + q) / (2n * q),
      s = String(k).padStart(d + 1, '0');
    return { text: (p < 0n && k > 0n ? '−' : '') + s.slice(0, s.length - d) + (d ? '.' + s.slice(s.length - d) : ''), exact: a === k * q };
  }
  /** The relation before a printed number: “=” before digits that are the value, “≈” before digits that round it. */
  function relQ(q, d = 4) {
    const { text, exact } = decimals(q, d);
    return `${exact ? '=' : '≈'} ${text}`;
  }
  const approx = (x, d = 4) => `≈ ${fix(x, d)}`;
  const SUPS = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /** A small positive deviation in scientific notation with a true superscript exponent; 0 stays 0. */
  const sci = (x) => {
    if (!(x > 0)) return '0';
    const [mant, e] = x.toExponential(1).split('e');
    return `${mant} × 10${[...e.replace('+', '')].map((c) => SUPS[c]).join('')}`;
  };
  const tuple = (t) => `⟨${t.map(fstr).join(', ')}⟩`;
  const fracs = (t) => `(${t.map(fstr).join(', ')})`;
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;
  const gcd = (a, b) => (b ? gcd(b, a % b) : abs(a));

  /* ---------- integer quaternions and the normalized Gram determinant of the Lean modules ---------- */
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
  const qeq = (a, b) => a.every((x, i) => x === b[i]);
  const triad = (a, b, c) => qmul(qmul(a, qconj(b)), c);
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(TWO, barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  /** RayEquiv of OmegaTernionHeap: both nonzero and k·a = l·b for some nonzero integers k, l (a ∥ b over ℤ). */
  const rayEquiv = (a, b) => qnonzero(a) && qnonzero(b) && range(4).every((i) => range(4).every((j) => a[i] * b[j] === a[j] * b[i]));
  /** The pure quaternion (0, v) of an integer vector. */
  const pureQ = (v) => [0n, BigInt(v[0]), BigInt(v[1]), BigInt(v[2])];
  const Q_ONE = qv(1, 0, 0, 0),
    P_HALF = qv(1, 1, 0, 0),
    Q_HALF = qv(1, 0, 1, 0);
  const GRAM_HALF = detGram3(Q_ONE, P_HALF, Q_HALF);

  /* ---------- second-order jets ℚ[η]/(η³): the jet of κ = 1/(1 + x²) ---------- */
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const kappaJetAt = (x) => jinv([plus(ONE, sq(x)), times(TWO, x), ONE]);
  const JET1 = kappaJetAt(ONE);

  /* ---------- 3 × 3 rational matrices: orthogonal projections ---------- */
  const R3 = [0, 1, 2];
  const m3 = (f) => R3.map((i) => R3.map((j) => f(i, j)));
  const m3mul = (A, B) => m3((i, j) => sumQ(R3.map((k) => times(A[i][k], B[k][j]))));
  const m3add = (A, B) => m3((i, j) => plus(A[i][j], B[i][j]));
  const m3sub = (A, B) => m3((i, j) => minus(A[i][j], B[i][j]));
  const m3eq = (A, B) => R3.every((i) => R3.every((j) => equal(A[i][j], B[i][j])));
  const I3 = m3((i, j) => (i === j ? ONE : ZERO)),
    Z3 = m3(() => ZERO);
  /** The orthogonal projection p pᵀ/|p|² onto the line of an integer vector p. */
  const lineProj = (p) => {
    const n = p.reduce((s, x) => s + x * x, 0);
    return m3((i, j) => Qf(p[i] * p[j], n));
  };
  /** The six identities of orthogonal_complement_projection_identities for P and P⊥ = I − P. */
  const projOk = (P) => {
    const Q = m3sub(I3, P);
    return m3eq(m3mul(P, P), P) && m3eq(m3mul(Q, Q), Q) && m3eq(m3mul(P, Q), Z3) && m3eq(m3mul(Q, P), Z3) && m3eq(m3add(P, Q), I3);
  };

  /* ---------- card 1: three orthogonal cuts ---------- */
  const E = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ];
  const SIGNS = [];
  for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) SIGNS.push([sx, sy, sz]);
  const sgnKey = (s) => s.map((x) => (x > 0 ? '+' : '−')).join('');
  const RAY1 = [3, 4, 12];
  /** The readings κ_i = v_i²/|v|² of an integer vector. */
  const readings = (v) => {
    const n = v.reduce((s, x) => s + x * x, 0);
    return v.map((x) => Qf(x * x, n));
  };
  const KAP1 = readings(RAY1);
  const keptAfter = (s, k) => s.slice(0, k).every((x) => x > 0);
  const CUT1 = [0, 1, 2, 3].map((k) => {
    const kept = SIGNS.filter((s) => keptAfter(s, k)),
      images = new Set(kept.map((s) => readings(s.map((x, i) => x * RAY1[i])).map(fstr).join()));
    return { k, copies: kept.length, share: Qf(1, 2 ** k), images: images.size, ok: kept.length === 2 ** (3 - k) && images.size === 1 };
  });
  const AXIS_P = R3.map((a) => lineProj(E[a]));
  const PROJ1 = {
    ok: [...AXIS_P, lineProj(RAY1)].filter(projOk).length,
    sum: m3eq(AXIS_P.reduce(m3add, Z3), I3),
    parseval: equal(sumQ(KAP1), ONE)
  };

  /* ---------- card 2: the octant atom ---------- */
  const RAYS2 = [
    [3, 4, 12],
    [3, -4, 12],
    [1, 1, 1],
    [1, 2, 2],
    [2, 3, 6],
    [1, 0, 0]
  ].map((v, k) => {
    const kap = readings(v);
    return { k, v, kap, dir: unit(v), label: `[0:${v.map((x) => String(x).replace('-', '−')).join(':')}]`, inside: v.every((x) => x >= 0), sum: sumQ(kap), ok: equal(sumQ(kap), ONE), proj: projOk(lineProj(v)) };
  });
  const GRAM_E = detGram3(pureQ(E[0]), pureQ(E[1]), pureQ(E[2]));
  const CORNER = Qf(1, 4);
  const EXCESS = minus(sumQ([CORNER, CORNER, CORNER]), HALF);
  /** The share of the sphere: area 2π·E (E in turns) over 4π. */
  const AREA8 = quo(EXCESS, TWO);
  /** Parallel transport along the quarter arc from a to b (orthonormal): the part along b turns into −a, the part along a × b stays. */
  const carry = (v, a, b) => {
    const n = cross(a, b);
    return add(scale(a, -dot(v, b)), scale(n, dot(v, n))).map((x) => x + 0);
  };
  const LOOP = [0, 1, 2, 0];
  const TRANSPORT = (() => {
    const vs = [E[1]];
    for (let i = 0; i < 3; i++) vs.push(carry(vs[i], E[LOOP[i]], E[LOOP[i + 1]]));
    return vs;
  })();
  /** The signed angle from the first to the last transported vector about the outward normal e₁. */
  const HOLONOMY = Math.atan2(dot(cross(TRANSPORT[0], TRANSPORT[3]), E[0]), dot(TRANSPORT[0], TRANSPORT[3]));
  const vecName = (v) => {
    const i = v.findIndex((x) => x !== 0);
    return (v[i] < 0 ? '−' : '+') + 'e' + '₁₂₃'[i];
  };
  /** The rotor r = (1, 1, 1, 1)/2: its powers as numerators over the radius 2ⁿ (PythSpinor). */
  const ROTOR = qv(1, 1, 1, 1);
  const BEAT_EXPECT = [qv(1, 1, 1, 1), qv(-1, 1, 1, 1), qv(-1, 0, 0, 0), qv(-1, -1, -1, -1), qv(1, -1, -1, -1), qv(1, 0, 0, 0)];
  const BEAT_RADIUS = [2n, 2n, 1n, 2n, 2n, 1n];
  const BEATS = range(7).map((n) => {
    const num = range(n).reduce((s) => qmul(s, ROTOR), Q_ONE),
      rad = 2n ** BigInt(n),
      e = n ? BEAT_EXPECT[n - 1] : Q_ONE,
      er = n ? BEAT_RADIUS[n - 1] : 1n;
    return { n, num, rad, ok: n === 0 || num.every((x, i) => er * x === rad * e[i]), kSpin: frac(rad + num[0], 2n * rad), kProj: frac(num[0] ** 2n, qn2(num)) };
  });
  /** r x r̄ / |r|² on the three axes: e₁ → e₂ → e₃ → e₁. */
  const ROT_IMG = R3.map((i) => {
    const y = qmul(qmul(ROTOR, pureQ(E[i])), qconj(ROTOR)),
      n = qn2(ROTOR);
    return [y[1] / n, y[2] / n, y[3] / n].map(Number);
  });
  const ROT_OK = R3.every((i) => ROT_IMG[i].every((x, j) => x === E[(i + 1) % 3][j]));
  const HURWITZ = [[2, 0, 0, 0], ...SIGNS.map((s) => [1, ...s]), [0, 2, 0, 0], [0, 0, 2, 0], [0, 0, 0, 2]];
  const HUR_OK = HURWITZ.filter((q) => q.reduce((s, x) => s + x * x, 0) === 4).length;
  const HUR_HAS_ROTOR = HURWITZ.some((q) => q.every((x) => x === 1));
  const BARY = qv(0, 1, 1, 1);
  const BARY_K = R3.map((i) => kapQ(pureQ(E[i]), BARY));
  const K_ROTOR = kapQ(Q_ONE, ROTOR);
  /* the ray kernel of QuaternionRayKernel on rational unit quaternions, with fractions */
  const fq = (q, d) => q.map((x) => Qf(x, d));
  const fqmul = (a, b) => [
    minus(minus(minus(times(a[0], b[0]), times(a[1], b[1])), times(a[2], b[2])), times(a[3], b[3])),
    minus(plus(plus(times(a[0], b[1]), times(a[1], b[0])), times(a[2], b[3])), times(a[3], b[2])),
    plus(plus(minus(times(a[0], b[2]), times(a[1], b[3])), times(a[2], b[0])), times(a[3], b[1])),
    plus(minus(plus(times(a[0], b[3]), times(a[1], b[2])), times(a[2], b[1])), times(a[3], b[0]))
  ];
  const fqconj = ([w, x, y, z]) => [w, neg(x), neg(y), neg(z)];
  const fqdot = (a, b) => sumQ(a.map((x, i) => times(x, b[i])));
  const FQ_I = [ZERO, ONE, ZERO, ZERO];
  const kapUnit = (x, y) => quo(plus(ONE, fqdot(x, y)), TWO);
  const rayKernel = (x, y) => plus(sq(minus(times(TWO, kapUnit(x, y)), ONE)), sq(minus(times(TWO, kapUnit(x, fqmul(y, FQ_I))), ONE)));
  const hopf = (x) => fqmul(fqmul(x, FQ_I), fqconj(x));
  const UNITS = [fq([1, 0, 0, 0], 1), fq([1, 1, 1, 1], 2), fq([-1, 1, 1, 1], 2), fq([1, 2, 2, 4], 5), fq([3, 4, 0, 0], 5), fq([0, 0, 3, 4], 5)];
  const RAYK = (() => {
    let ok = 0,
      pairs = 0,
      unitOk = UNITS.filter((x) => equal(fqdot(x, x), ONE)).length;
    for (const x of UNITS)
      for (const y of UNITS) {
        pairs++;
        if (equal(rayKernel(x, y), quo(plus(ONE, fqdot(hopf(x), hopf(y))), TWO))) ok++;
      }
    return { ok, pairs, unitOk, oneR: rayKernel(UNITS[0], UNITS[1]), hopfR: hopf(UNITS[1]).map(fstr) };
  })();

  /* ---------- card 3: eight octant cells, the boundary of each half and the seam ---------- */
  const YANG = new Set(['−++', '+++', '++−', '+−−']);
  const isYang = (s) => YANG.has(sgnKey(s));
  const vid = (axis, sign) => 2 * axis + (sign > 0 ? 0 : 1);
  const VERT = range(6).map((i) => scale(E[i >> 1], i & 1 ? -1 : 1).map((x) => x + 0));
  const VNAME = ['+x', '−x', '+y', '−y', '+z', '−z'];
  /** The faces of the octahedral sphere, oriented outwards: (e₁, e₂, e₃) for an even number of minus signs. */
  const FACES = SIGNS.map((s) => {
    const t = [vid(0, s[0]), vid(1, s[1]), vid(2, s[2])];
    return { s, yang: isYang(s), v: s[0] * s[1] * s[2] > 0 ? t : [t[0], t[2], t[1]] };
  });
  const EDGES = [];
  for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) if (a >> 1 !== b >> 1) EDGES.push([a, b]);
  const edgeIndex = (a, b) => EDGES.findIndex(([u, v]) => (u === a && v === b) || (u === b && v === a));
  const boundary2 = (faces) => {
    const c = new Array(EDGES.length).fill(0);
    for (const f of faces)
      for (let i = 0; i < 3; i++) {
        const a = f.v[i],
          b = f.v[(i + 1) % 3],
          e = edgeIndex(a, b);
        c[e] += EDGES[e][0] === a ? 1 : -1;
      }
    return c;
  };
  const boundary1 = (chain) => {
    const c = new Array(6).fill(0);
    chain.forEach((x, e) => {
      c[EDGES[e][1]] += x;
      c[EDGES[e][0]] -= x;
    });
    return c;
  };
  const SEAM3 = (() => {
    const all = boundary2(FACES),
      yang = boundary2(FACES.filter((f) => f.yang)),
      yin = boundary2(FACES.filter((f) => !f.yang)),
      d1d2 = FACES.filter((f) => boundary1(boundary2([f])).every((x) => x === 0)).length;
    const facesOf = (e) => FACES.filter((f) => f.v.includes(EDGES[e][0]) && f.v.includes(EDGES[e][1]));
    const kinds = EDGES.map((_, e) => {
      const fs = facesOf(e);
      return fs.every((f) => f.yang) ? 'yang' : fs.every((f) => !f.yang) ? 'yin' : 'seam';
    });
    // walk the seam as the oriented boundary of the Yang half, from +x
    const next = {};
    yang.forEach((c, e) => {
      if (c > 0) next[EDGES[e][0]] = EDGES[e][1];
      else if (c < 0) next[EDGES[e][1]] = EDGES[e][0];
    });
    const loop = [0];
    while (loop.length < 8 && next[loop[loop.length - 1]] != null && next[loop[loop.length - 1]] !== 0) loop.push(next[loop[loop.length - 1]]);
    const closed = next[loop[loop.length - 1]] === 0;
    // the turn at each vertex of the loop, in quarter turns, signed about the outward normal
    const turns = loop.map((v, i) => {
      const u = VERT[loop[(i + loop.length - 1) % loop.length]],
        w = VERT[loop[(i + 1) % loop.length]],
        tin = scale(u, -1),
        tout = w,
        c = dot(tin, tout),
        s = dot(VERT[v], cross(tin, tout));
      return c === 1 ? 0 : s > 0 ? 1 : -1;
    });
    const rotOk = FACES.filter((f) => f.yang).filter((f) => !isYang([-f.s[0], -f.s[1], f.s[2]])).length;
    // the 0-cochain f(v) = 3x + 5y + 7z + index² summed along the closed seam
    const f0 = (v) => BigInt(3 * VERT[v][0] + 5 * VERT[v][1] + 7 * VERT[v][2] + v * v);
    const loopSum = loop.reduce((s, v, i) => s + (f0(loop[(i + 1) % loop.length]) - f0(v)), 0n);
    return {
      euler: 6 - EDGES.length + FACES.length,
      allZero: all.every((x) => x === 0),
      yang,
      seamN: yang.filter((x) => x !== 0).length,
      unitCoef: yang.every((x) => abs(x) <= 1),
      anti: yang.every((x, e) => x === -yin[e]),
      d1d2,
      kinds,
      innerYang: kinds.filter((k) => k === 'yang').length,
      innerYin: kinds.filter((k) => k === 'yin').length,
      loop,
      closed: closed && loop.length === 6,
      turns,
      turnSum: turns.reduce((s, x) => s + x, 0),
      rotOk,
      loopSum
    };
  })();
  /** The twelve pairs of neighbouring cells: c x c is the mirror cell, and the wall walked from both sides is absorbed. */
  const ABSORB = (() => {
    let ok = 0,
      pairs = 0;
    for (const s of SIGNS)
      for (let i = 0; i < 3; i++) {
        if (s[i] < 0) continue;
        pairs++;
        const t = s.map((x, j) => (j === i ? -x : x)),
          x = pureQ(s),
          c = pureQ(E[i]),
          mirror = qmul(qmul(c, x), c);
        if (qeq(mirror, pureQ(t)) && qeq(qmul(qmul(c, mirror), c), x) && rayEquiv(triad(x, c, c), x) && rayEquiv(triad(c, c, x), x)) ok++;
      }
    return { ok, pairs };
  })();
  /** d₀, d₁, d₂ of OmegaSimplicialExactness on the six axis points with values in ℤ, and the cone from base = +x. */
  const COCH = (() => {
    const V = 6,
      f = (x) => BigInt(x * x - 4 * x + 7),
      e0 = (x, y) => BigInt(2 * x - 3 * y + x * y + 5),
      d0 = (g) => (x, y) => g(y) - g(x),
      d1 = (e) => (x, y, z) => e(y, z) + e(x, y) - e(x, z),
      d2 = (F) => (x, y, z, w) => F(y, z, w) + F(x, y, w) - (F(x, z, w) + F(x, y, z));
    const F = d1(e0),
      cone = (x, y) => F(0, x, y),
      dCone = d1(cone),
      G = (x, y, z) => (x === 0 && y === 2 && z === 4 ? F(x, y, z) + 1n : F(x, y, z)),
      df = d1(d0(f)),
      dF = d2(F),
      dG = d2(G);
    let d1d0 = 0,
      d2d1 = 0,
      coneBad = 0,
      broken = 0;
    for (let x = 0; x < V; x++)
      for (let y = 0; y < V; y++)
        for (let z = 0; z < V; z++) {
          if (df(x, y, z) !== 0n) d1d0++;
          if (dCone(x, y, z) !== F(x, y, z)) coneBad++;
          for (let w = 0; w < V; w++) {
            if (dF(x, y, z, w) !== 0n) d2d1++;
            if (dG(x, y, z, w) !== 0n) broken++;
          }
        }
    return { d1d0, d2d1, coneBad, broken, triples: V ** 3, quads: V ** 4 };
  })();
  /** The five real d orbitals: uniform sphere moments of degree four and six (units of 1/105) and the quadrupoles. */
  const ORB = (() => {
    const M4 = (a, b) => (a === b ? 21 : 7),
      M6 = (a) => (b, c) => {
        const n = [0, 0, 0];
        [a, b, c].forEach((i) => n[i]++);
        const mx = Math.max(...n);
        return mx === 3 ? 15 : mx === 2 ? 3 : 1;
      },
      density = (o, m) => {
        const xx = m(0, 0),
          yy = m(1, 1),
          zz = m(2, 2),
          xy = m(0, 1),
          xz = m(0, 2),
          yz = m(1, 2);
        return [xx + yy + 4 * zz + 2 * xy - 4 * (xz + yz), xz, yz, xy, xx + yy - 2 * xy][o];
      },
      diag = (o, a) => {
        const mass = density(o, M4);
        return Qf(3 * density(o, M6(a)) - mass, abs(mass));
      };
    const full = R3.map((a) => sumQ(range(5).map((o) => diag(o, a)))),
      deleted = R3.map((a) => times(TWO, sumQ(range(4).map((o) => diag(o, a)))));
    return { full, deleted, delSum: sumQ(deleted), dz2: R3.map((a) => diag(0, a)) };
  })();
  /** The Haar moments (2k)!/(4ᵏ (k + 1)! k!) and the even characters χ_{n+1} = (4κ − 2)χ_n − χ_{n−1}. */
  const HAAR = (() => {
    const factB = (n) => {
      let f = 1n;
      for (let i = 2n; i <= BigInt(n); i++) f *= i;
      return f;
    };
    const moment = (k) => frac(factB(2 * k), 4n ** BigInt(k) * factB(k + 1) * factB(k));
    const ch = [[ONE], [whole(-1), whole(4)]];
    for (let n = 1; n < 5; n++) {
      const a = ch[n],
        b = ch[n - 1],
        c = new Array(a.length + 1).fill(ZERO);
      a.forEach((x, i) => {
        c[i + 1] = plus(c[i + 1], times(whole(4), x));
        c[i] = minus(c[i], times(TWO, x));
      });
      b.forEach((x, i) => (c[i] = minus(c[i], x)));
      ch.push(c);
    }
    return ch.map((p, r) => ({ r, E: sumQ(p.map((c, k) => times(c, moment(k)))), dim: sumQ(p) }));
  })();

  /* ---------- card 4: the slice z = h through the Taiji ball, the two eye balls and the core ring ---------- */
  /** The heights of the slice, from the top of the core ring down to z = 0, and the radius r of the eye-ball sections
      there (r² + h² = 1/4, all rational: 3, 4, 5 scaled). */
  const HS = [HALF, Qf(2, 5), Qf(3, 10), ZERO],
    RS = [ZERO, Qf(3, 10), Qf(2, 5), HALF];
  const EYE4 = HS.map((h, k) => {
    const r = RS[k],
      R2 = minus(ONE, sq(h));
    return {
      k,
      h,
      r,
      onSphere: equal(plus(sq(r), sq(h)), Qf(1, 4)),
      gapEyes: minus(ONE, times(TWO, r)),
      toCentre: minus(HALF, r),
      R2,
      corners: isZero(r) || equal(r, HALF) ? 0 : 4,
      // the Yang half of the slice: half the disc of radius² R², minus the upper half of D₋, plus the lower half of D₊
      yang: quo(plus(minus(quo(R2, TWO), quo(sq(r), TWO)), quo(sq(r), TWO)), R2),
      closed: equal(r, HALF)
    };
  });
  const HF = HS.map(fval);
  const TANGENT = { rim: plus(HALF, HALF), centres: times(TWO, HALF) };
  const RING_PQ = [
    [0, 1],
    [1, 2],
    [1, 1],
    [2, 1],
    [1, 0],
    [2, -1],
    [1, -1],
    [1, -2]
  ];
  const RING = RING_PQ.map(([p0, q0]) => {
    const p = BigInt(p0),
      q = BigInt(q0),
      n = p * p + q * q,
      x = frac(q * q - p * p, 2n * n),
      z = frac(p * q, n),
      kappa = frac(q * q, n),
      spread = frac(p * p, n);
    return { label: `[${p0}:${String(q0).replace('-', '−')}]`, x, z, onRing: equal(plus(sq(x), sq(z)), Qf(1, 4)), ks: equal(plus(kappa, spread), ONE), onPlane: isZero(z) };
  });

  /* ---------- card 5: three nestings ---------- */
  const reduceV = (v) => {
    const g = v.reduce((a, x) => gcd(a, x), 0) || 1;
    return v.map((x) => x / g);
  };
  /** The excess of the spherical triangle of three directions, in turns (Van Oosterom and Strackee). */
  const excessTurns = (vs) => {
    const [a, b, c] = vs.map(unit);
    return (2 * Math.atan2(abs(dot(a, cross(b, c))), 1 + dot(a, b) + dot(b, c) + dot(c, a))) / TAU;
  };
  /** The angle at the vertex a of the spherical triangle a, b, c, in turns. */
  const angleAt = (a, b, c) => {
    const A = unit(a),
      tb = sub(unit(b), scale(A, dot(A, unit(b)))),
      tc = sub(unit(c), scale(A, dot(A, unit(c))));
    return Math.acos(clamp(dot(tb, tc) / (norm(tb) * norm(tc)), -1, 1)) / TAU;
  };
  const QUAD = (() => {
    let cells = [{ v: [E[0], E[1], E[2]], inv: false }];
    const levels = [cells];
    for (let l = 1; l <= 3; l++) {
      const next = [];
      for (const c of cells) {
        const [a, b, d] = c.v,
          ab = reduceV(add(a, b)),
          bd = reduceV(add(b, d)),
          da = reduceV(add(d, a));
        next.push({ v: [a, ab, da], inv: c.inv, corner: 0 }, { v: [ab, b, bd], inv: c.inv, corner: 1 }, { v: [da, bd, d], inv: c.inv, corner: 2 }, { v: [bd, da, ab], inv: !c.inv, corner: -1 });
      }
      levels.push((cells = next));
    }
    return levels.map((list) =>
      list.map((c) => ({ ...c, gram: detGram3(pureQ(c.v[0]), pureQ(c.v[1]), pureQ(c.v[2])), excess: excessTurns(c.v) }))
    );
  })();
  const QUAD_STATS = QUAD.map((list, l) => {
    const total = list.reduce((s, c) => s + c.excess, 0),
      grams = list.map((c) => c.gram),
      gmin = grams.reduce((m, g) => (cmp(g, m) < 0 ? g : m)),
      gmax = grams.reduce((m, g) => (cmp(g, m) > 0 ? g : m));
    return { l, count: list.length, total, dev: abs(total - 0.25), gmin, gmax, nonneg: grams.filter((g) => cmp(g, ZERO) >= 0).length, gsum: sumQ(grams), biggest: Math.max(...list.map((c) => c.excess)) / 0.25 };
  });
  const SPLIT1 = (() => {
    const [k0, k1, k2, cen] = QUAD[1],
      mids = cen.v,
      alpha = angleAt(mids[0], mids[1], mids[2]),
      beta = angleAt(k0.v[1], k0.v[0], k0.v[2]);
    return {
      central: cen.gram,
      centralK: kapQ(pureQ(mids[0]), pureQ(mids[1])),
      edgesK: [0, 1, 2].every((i) => equal(kapQ(pureQ(mids[i]), pureQ(mids[(i + 1) % 3])), Qf(1, 4))),
      corners: [k0, k1, k2].map((c) => c.gram),
      cornersHalf: [k0, k1, k2].every((c) => equal(c.gram, GRAM_HALF)),
      alpha,
      cosAlpha: cs(TAU * alpha),
      beta,
      betaOk: abs(beta - (0.5 - alpha) / 2) < TINY,
      exCentral: cen.excess,
      exCorner: k0.excess,
      identity: abs(cen.excess - (3 * alpha - 0.5)) < TINY && abs(k0.excess - (0.25 - alpha)) < TINY,
      kMid: kapQ(pureQ(E[0]), pureQ([1, 1, 0]))
    };
  })();
  const NEST = {
    quad: QUAD_STATS.map((s) => ({ count: s.count, ok: s.dev < 0.000000001 })),
    spindle: range(4).map((l) => ({ count: 2 ** l, span: Qf(1, 2 ** l), total: times(whole(2 ** l), Qf(1, 2 ** l)), vol: Qf(1, 4 ** l), ok: equal(times(whole(2 ** l), Qf(1, 2 ** l)), ONE) })),
    octree: range(4).map((l) => ({ count: 8 ** l, radius: Qf(1, 2 ** l), total: times(whole(8 ** l), powQ(Qf(1, 2 ** l), 3)), surface: times(whole(8 ** l), sq(Qf(1, 2 ** l))), ok: equal(times(whole(8 ** l), powQ(Qf(1, 2 ** l), 3)), ONE) }))
  };
  const EPS_SELF = Qf(1, 8);
  /** The FRACTRAN program [2/3] from 27 = 3³: a level per step, 2^L·3^(3−L), halting at 8 = 2³. */
  const PROG = [[2, 3]];
  const fractranStep = (n) => {
    for (const [a, b] of PROG) if (n % b === 0) return (n / b) * a;
    return null;
  };
  const runF = (k, n) => {
    let x = n;
    for (let i = 0; i < k; i++) {
      const m = fractranStep(x);
      if (m == null) break;
      x = m;
    }
    return x;
  };
  const HALT = (() => {
    const states = range(4).map((k) => runF(k, 27)),
      haltsAt = states[3],
      halted = PROG.every(([, b]) => haltsAt % b !== 0),
      stable = range(5).filter((x) => runF(3 + x + 1, 27) === haltsAt).length;
    return { states, haltsAt, halted, stable };
  })();

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['cuts', 'atom', 'assembly', 'eye', 'nest'];
  const RAILS = {
    cuts: { max: 3, rate: 0.75 },
    atom: { max: 3, rate: 0.6 },
    assembly: { max: 4, rate: 1 },
    eye: { max: 3, rate: 0.75 },
    nest: { max: 3, rate: 0.6 }
  };
  const STILL = { cuts: 3, atom: 3, assembly: 4, eye: 3, nest: 1 };
  const MODES = ['quad', 'spindle', 'octree'];
  const FRESH = () => ({ at: { ...STILL }, ray: 0, mode: 'quad' });
  const state = { scene: 'cuts', ...FRESH(), lens: 0, cam: 'panorama', from: null, blend: 1 };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  const LAMS = [ZERO, Qf(1, 4), HALF, Qf(3, 4), ONE];
  const lerpAt = (arr, { k, f }) => lerp(arr[k], arr[Math.min(k + 1, arr.length - 1)], f);
  /** The point and the carried vector of the transport at the rail value t ∈ [0, 3]. */
  function transportAt(t) {
    const leg = Math.min(2, Math.floor(t + TINY)),
      s = (clamp(t - leg, 0, 1) * PI) / 2,
      a = E[LOOP[leg]],
      b = E[LOOP[leg + 1]],
      n = cross(a, b),
      v0 = TRANSPORT[leg],
      al = dot(v0, b),
      be = dot(v0, n),
      T = add(scale(a, -sn(s)), scale(b, cs(s)));
    return { leg, P: add(scale(a, cs(s)), scale(b, sn(s))), V: add(scale(T, al), scale(n, be)) };
  }
  /** Everything the page shows of a state. */
  function compute(s) {
    const c = split(s.at.cuts, RAILS.cuts.max),
      a = split(s.at.atom, RAILS.atom.max),
      m = split(s.at.assembly, RAILS.assembly.max),
      e = split(s.at.eye, RAILS.eye.max),
      n = split(s.at.nest, RAILS.nest.max);
    const h = lerpAt(HF, e),
      r = Math.sqrt(Math.max(0, 0.25 - h * h)),
      lam = s.at.assembly / 4;
    return {
      cuts: { v: s.at.cuts, ...c, st: c.f ? null : CUT1[c.k], share: 2 ** -s.at.cuts },
      atom: { v: s.at.atom, ...a, ray: RAYS2[s.ray], tr: transportAt(s.at.atom), phi: (s.at.atom * TAU) / 3, exactCorner: !a.f },
      assembly: { v: s.at.assembly, ...m, lam, exact: m.f ? null : LAMS[m.k] },
      eye: { v: s.at.eye, ...e, h, r, R: Math.sqrt(1 - h * h), st: e.f ? null : EYE4[e.k], gapEyes: 1 - 2 * r, toCentre: 0.5 - r, corners: r < TINY || r > 0.5 - TINY ? 0 : 4 },
      nest: { v: s.at.nest, ...n, mode: s.mode, depth: s.at.nest }
    };
  }
  const calc = () => compute(state);

  /* ---------- scenes and their layers; a card change blends the layers ---------- */
  const layerOf = (scene) => Object.fromEntries(SCENES.map((x) => [x, x === scene ? 1 : 0]));
  function layers() {
    const to = layerOf(state.scene);
    if (!state.from || state.blend >= 1) return to;
    return Object.fromEntries(SCENES.map((x) => [x, lerp(state.from[x], to[x], state.blend)]));
  }
  const PRESETS = {
    'three-cuts-to-one-eighth-octant': { scene: 'cuts', cam: 'panorama', play: true, still: STILL.cuts },
    'octant-extremality-holonomy-and-triality': { scene: 'atom', cam: 'panorama', play: true, still: STILL.atom },
    'eight-octant-assembly-and-taiji-seam': { scene: 'assembly', cam: 'panorama', play: true, still: STILL.assembly },
    'fisheye-core-ring-and-inner-spheres-slice': { scene: 'eye', cam: 'panorama', play: true, still: STILL.eye },
    'dyadic-quadtree-octree-self-similar-nesting': { scene: 'nest', cam: 'panorama', play: true, still: STILL.nest }
  };
  const DEFAULT = 'three-cuts-to-one-eighth-octant';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer of each scene, and the pitch of its three views. */
  const AZ_OF = { cuts: 34 * DEG, atom: 45 * DEG, assembly: -20 * DEG, eye: -64 * DEG, nest: 45 * DEG };
  const PITCH = { cuts: [0.42, 0.1, 1.1], atom: [0.6, 0.14, 1.2], assembly: [0.55, 0.1, 1.15], eye: [0.66, 0.12, 1.3], nest: [0.56, 0.12, 1.2] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ: R then points to θ + 90°. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  /** The nest card looks at each of its three nestings from its own side: the spindle chain lies on the diagonal. */
  const NEST_VIEW = { quad: [45 * DEG, PITCH.nest], spindle: [-45 * DEG, [0.24, 0.05, 1.0]], octree: [30 * DEG, [0.42, 0.1, 1.1]] };
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name],
      [az, pitch] = scene === 'nest' ? NEST_VIEW[state.mode] || NEST_VIEW.quad : [AZ_OF[scene], PITCH[scene]];
    return [yawAt(az) + [0, 0.5, 0][i], pitch[i], 1];
  }
  const START = camFor('cuts', 'panorama');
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
  function farBowl(key, c, r, a, tint = 0.2, nu = 18, nv = 64) {
    if (a < 0.01) return;
    const D = sc.facing(),
      e1 = unit(abs(D[2]) < 0.9 ? cross(D, UP) : cross(D, [1, 0, 0])),
      e2 = cross(D, e1);
    surf(
      key,
      (u, v) => add(c, scale(add(scale(D, -cs(u)), add(scale(e1, sn(u) * cs(v)), scale(e2, sn(u) * sn(v)))), r)),
      { u: [0, PI / 2], v: [0, TAU], nu, nv, colors: [P.stage, P.violet], range: [0, 1], value: () => tint, grid: { every: [Math.max(1, Math.round(nu / 3)), 8], alpha: 0.1 } },
      a
    );
  }
  const glass = (key, c, r, a, alpha = 0.03) => a > 0.01 && sc.glass(key, c, r, { color: P.violet, alpha: alpha * a, rim: 0.22 * a });

  /* ---------- pieces of the ball ---------- */
  const OTHER = [
    [1, 2],
    [2, 0],
    [0, 1]
  ];
  const sph = (th, ph) => [sn(th) * cs(ph), sn(th) * sn(ph), cs(th)];
  /** The interval of the angle from the first to the second axis allowed by their signs (0: free). */
  function phiRange(cx, cy) {
    if (!cx && !cy) return [0, TAU];
    if (!cy) return cx > 0 ? [-PI / 2, PI / 2] : [PI / 2, 1.5 * PI];
    if (!cx) return cy > 0 ? [0, PI] : [PI, TAU];
    const a = Math.atan2(cy, cx);
    return [a - PI / 4, a + PI / 4];
  }
  const thetaRange = (cz) => (!cz ? [0, PI] : cz > 0 ? [0, PI / 2] : [PI / 2, PI]);
  /** A piece of the ball cut by coordinate planes (c: −1, 0 or 1 per axis), moved by o: its sphere part and its flat faces. */
  function piece(key, c, o, a, look) {
    if (a < 0.01) return;
    const [p0, p1] = phiRange(c[0], c[1]),
      [t0, t1] = thetaRange(c[2]);
    surf(key + '-s', (u, v) => add(o, sph(u, v)), { u: [t0, t1], v: [p0, p1], nu: Math.max(8, Math.round(((t1 - t0) / PI) * 20)), nv: Math.max(8, Math.round(((p1 - p0) / TAU) * 44)), colors: [P.stage, P.violet], range: [0, 1], value: () => look.cap, grid: { every: [4, 4], alpha: look.grid, color: P.ink } }, a);
    for (let i = 0; i < 3; i++) {
      if (!c[i]) continue;
      const [j, k] = OTHER[i],
        [q0, q1] = phiRange(c[j], c[k]);
      surf(`${key}-f${i}`, (r, q) => add(o, add(scale(E[j], r * cs(q)), scale(E[k], r * sn(q)))), { u: [0, 1], v: [q0, q1], nu: 4, nv: Math.max(6, Math.round(((q1 - q0) / TAU) * 32)), colors: [P.stage, P.violet], range: [0, 1], value: () => look.face, grid: { every: [2, 4], alpha: look.grid, color: P.ink } }, a);
    }
  }
  /** The spherical triangle with corners A, B, C, as a map of the unit square (u = 0 is the corner A). */
  const triPt = (A, B, C) => (u, v) => unit(add(scale(A, 1 - u), scale(add(scale(B, 1 - v), scale(C, v)), u)));
  /** An octant cell of the ball (signs s), moved by o: its cap and its three quarter-disc walls (opacity look.faces). */
  function octant(key, s, o, a, look) {
    if (a < 0.01) return;
    const A = scale(E[0], s[0]),
      B = scale(E[1], s[1]),
      C = scale(E[2], s[2]),
      f = triPt(A, B, C),
      n = look.n || 18;
    surf(key + '-s', (u, v) => add(o, scale(f(u, v), look.r || 1)), { u: [0, 1], v: [0, 1], nu: n, nv: n, colors: [P.stage, look.color], range: [0, 1], value: () => look.cap, grid: look.grid ? { every: [6, 6], alpha: look.grid } : false, alpha: look.alpha == null ? 1 : look.alpha, occlude: look.alpha == null || look.alpha >= 0.99 ? undefined : false }, a);
    const fa = a * (look.faces == null ? 1 : look.faces);
    if (fa < 0.01) return;
    for (let i = 0; i < 3; i++) {
      const [j, k] = OTHER[i],
        J = scale(E[j], s[j]),
        K = scale(E[k], s[k]);
      surf(`${key}-f${i}`, (r, q) => add(o, add(scale(J, r * cs(q)), scale(K, r * sn(q)))), { u: [0, 1], v: [0, PI / 2], nu: 5, nv: 10, colors: [P.stage, look.color], range: [0, 1], value: () => look.face, grid: false }, fa);
    }
  }

  /* ---------- card 1: the cuts, the sign copies and the reading screen ---------- */
  const GAP = 0.42;
  const PB = basis(yawAt(AZ_OF.cuts), PITCH.cuts[0]);
  const PLATE_C = add(scale(PB.R, 2.05), scale(PB.U, 0.1));
  const plateXY = (x, y, lift = 0) => add(add(PLATE_C, add(scale(PB.R, x), scale(PB.U, y))), scale(PB.D, lift));
  const SIMPLEX = [
    [-0.5, -0.2887],
    [0.5, -0.2887],
    [0, 0.5774]
  ];
  const simplexAt = (k) => [0, 1].map((j) => k.reduce((s, x, i) => s + x * SIMPLEX[i][j], 0));
  const KAP1F = KAP1.map(fval);
  /** Where the sign copy s sits after k whole cuts and the fraction f of the next: the offset of its piece. */
  function copyOffset(s, k, f) {
    for (let j = 0; j < k; j++) if (s[j] < 0) return scale(E[j], -GAP);
    if (f > 0 && k < 3 && s[k] < 0) return scale(E[k], -GAP * ease(f));
    return C0;
  }
  const LIVE = { cap: 0.92, face: 0.6, grid: 0.3 },
    DIM = { cap: 0.13, face: 0.09, grid: 0.12 };
  const mixLook = (a, b, t) => ({ cap: lerp(a.cap, b.cap, t), face: lerp(a.face, b.face, t), grid: lerp(a.grid, b.grid, t) });
  const CUT_COL = [() => P.cyan, () => P.cyan, () => P.magenta];
  const PLANE_TAG = [
    [0, -0.78, 0.86],
    [0.86, 0, -0.78],
    [-0.62, 0.92, 0]
  ];
  function drawCuts(m, a) {
    if (a < 0.01) return;
    const g = m.cuts,
      k = g.k,
      f = g.f,
      keep = R3.map((i) => (i < k ? 1 : 0));
    if (f > 0 && k < 3) {
      const stay = keep.slice(),
        go = keep.slice();
      stay[k] = 1;
      go[k] = -1;
      piece('c-keep', stay, C0, a, LIVE);
      piece('c-go', go, scale(E[k], -GAP * ease(f)), a, mixLook(LIVE, DIM, ease(f)));
    } else piece('c-keep', keep, C0, a, LIVE);
    for (let j = 0; j < k; j++) piece('c-cut' + j, R3.map((i) => (i < j ? 1 : i === j ? -1 : 0)), scale(E[j], -GAP), a, DIM);
    // the cut planes: great circles where the knife went, x = 0 and y = 0 cyan, z = 0 magenta
    for (let j = 0; j <= Math.min(k, 2); j++) {
      const al = j < k ? 0.85 : f > 0 ? 0.85 * ease(f) : 0;
      if (al > 0.01) sc.circle(C0, E[j], 1.14, { color: CUT_COL[j](), width: 1.8, dash: [6, 4], alpha: al * a, fade: false });
    }
    // the reading screen: an opaque plate, the simplex κ₁ + κ₂ + κ₃ = 1 and the reading of the ray
    surf('c-plate', (u, v) => plateXY(lerp(-0.68, 0.68, u), lerp(-0.5, 0.8, v)), { u: [0, 1], v: [0, 1], nu: 4, nv: 4, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.12, grid: { every: [1, 1], alpha: 0.2, color: P.ink } }, a);
    const tri = SIMPLEX.map(([x, y]) => plateXY(x, y, 0.01));
    sc.fan(tri, { fill: P.ink, alpha: 0.1 * a, color: P.ink, strokeAlpha: 0.85 * a, width: 1.4 });
    for (let i = 0; i < 3; i++) {
      // the level line κ_i = κ_i of the ray, faint
      const t = KAP1F[i],
        o1 = (i + 1) % 3,
        o2 = (i + 2) % 3,
        A = SIMPLEX[i].map((x, j) => t * x + (1 - t) * SIMPLEX[o1][j]),
        B = SIMPLEX[i].map((x, j) => t * x + (1 - t) * SIMPLEX[o2][j]);
      sc.line([plateXY(A[0], A[1], 0.012), plateXY(B[0], B[1], 0.012)], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.5 * a });
    }
    const kp = simplexAt(KAP1F),
      K = plateXY(kp[0], kp[1], 0.016);
    sc.bead(K, { color: P.cyan, r: 6, alpha: a, key: 'c-reading' });
    // the eight sign copies of (3, 4, 12)/13 and their lines to the screen
    for (const s of SIGNS) {
      const alive = keptAfter(s, k),
        pos = add(scale(unit(s.map((x, i) => x * RAY1[i])), 1.012), copyOffset(s, k, f)),
        positive = s.every((x) => x > 0),
        fading = alive && f > 0 && k < 3 && s[k] < 0,
        al = alive ? (fading ? 1 - 0.65 * ease(f) : 1) : 0.35;
      sc.bead(pos, { color: positive ? P.cyan : P.magenta, r: positive ? 6 : alive ? 5 : 3.6, alpha: al * a, key: 'c-copy' + sgnKey(s) });
      if (alive) sc.line([pos, K], { color: positive ? P.cyan : P.ink, width: positive ? 1.4 : 1, dash: [4, 4], alpha: (positive ? 0.8 : 0.45) * al * a });
    }
  }

  /* ---------- card 2: the octant atom, its transport and its rotor ---------- */
  const BH = unit([1, 1, 1]);
  const ROTOR_C = [1 / 3, 1 / 3, 1 / 3],
    ROTOR_R = Math.sqrt(2 / 3);
  const rotorCircle = (t) => {
    const u = unit(sub(E[0], ROTOR_C)),
      w = cross(BH, u);
    return add(ROTOR_C, scale(add(scale(u, cs(TAU * t)), scale(w, sn(TAU * t))), ROTOR_R));
  };
  const ATOM_LOOK = { color: P.violet, cap: 0.58, face: 0.36, grid: 0.12, n: 20 };
  function drawAtom(m, a) {
    if (a < 0.01) return;
    const g = m.atom,
      lift = 1.008;
    glass('a-glass', C0, 1, a);
    octant('a-cell', [1, 1, 1], C0, a, { ...ATOM_LOOK, color: P.violet });
    for (let i = 0; i < 3; i++) tube('a-edge' + i, arcPts(E[i], E[(i + 1) % 3], 36, 1.004), P.cyan, 0.008, 0.9 * a, 0.3);
    // the three right angles: a small square at each corner, and the axes beyond
    for (let i = 0; i < 3; i++) {
      const A = E[i],
        B = E[(i + 1) % 3],
        C = E[(i + 2) % 3],
        d = 0.12;
      sc.line([unit(add(A, scale(B, d))), unit(add(add(A, scale(B, d)), scale(C, d))), unit(add(A, scale(C, d)))].map((p) => scale(p, 1.01)), { color: P.ink, width: 1.4, alpha: 0.9 * a });
      sc.arrow(scale(E[i], 1.03), scale(E[i], 1.34), { color: P.ink, width: 1.6, headSize: 9, alpha: 0.8 * a });
    }
    // the rotor: the circle through e₁, e₂, e₃ about the barycentre, and the three axes carried round it
    sc.line(sample(96, (t) => rotorCircle(t)), { color: P.violet, width: 1.6, dash: [6, 5], alpha: 0.85 * a });
    sc.arrow(scale(BH, 1.01), scale(BH, 1.36), { color: P.violet, width: 1.8, headSize: 10, alpha: 0.85 * a });
    sc.bead(scale(BH, 1.008), { color: P.violet, r: 5, alpha: a, key: 'a-bary' });
    for (let i = 0; i < 3; i++) sc.bead(scale(rotAbout(E[i], BH, g.phi), 1.012), { color: P.violet, r: i === 0 ? 5 : 3.8, alpha: a, key: 'a-tri' + i });
    // the ray and the arcs of its three readings (to the corners s_i e_i)
    const ray = g.ray,
      p = scale(ray.dir, lift);
    for (let i = 0; i < 3; i++) {
      const s = ray.v[i] < 0 ? -1 : 1,
        corner = scale(E[i], s);
      if (abs(dot(ray.dir, corner) - 1) > 0.000001) sc.line(arcPts(ray.dir, corner, 28, lift), { color: P.cyan, width: 1.3, dash: [4, 3], alpha: 0.85 * a });
    }
    sc.bead(p, { color: P.cyan, r: 6, alpha: a, key: 'a-ray' });
    // the transport: the magenta vector, its starting direction at e₁ (ink, dashed) and, back at e₁, the turn it made
    const tr = g.tr,
      base = scale(tr.P, 1.012);
    sc.line([scale(E[0], 1.012), add(scale(E[0], 1.012), scale(E[1], 0.42))], { color: P.cyan, width: 1.8, dash: [4, 4], alpha: 0.9 * a });
    sc.arrow(base, add(base, scale(tr.V, 0.42)), { color: P.magenta, width: 2.8, headSize: 12, alpha: a });
    if (g.v > 3 - 0.001) sc.line(sample(24, (t) => add(scale(E[0], 1.012), scale(add(scale(E[1], cs((t * PI) / 2)), scale(E[2], sn((t * PI) / 2))), 0.25))), { color: P.magenta, width: 2, alpha: a });
  }

  /* ---------- card 3: eight cells come together ---------- */
  const GAP3 = 0.5;
  const CELLS3 = SIGNS.map((s) => {
    const key = sgnKey(s).replace(/−/g, 'm').replace(/\+/g, 'p');
    // the three cap edges of the cell, each with the neighbour across it (the third axis flipped)
    const edges = R3.map((k) => {
      const [i, j] = OTHER[k],
        a = scale(E[i], s[i]),
        b = scale(E[j], s[j]),
        nb = s.map((x, q) => (q === k ? -x : x));
      return { id: k, a, b, pts: arcPts(a, b, 18, 1.006), seam: isYang(nb) !== isYang(s) };
    });
    return { s, key, yang: isYang(s), edges };
  });
  function drawAssembly(m, a) {
    if (a < 0.01) return;
    const lam = ease(m.assembly.lam),
      d = GAP3 * (1 - lam);
    for (const cell of CELLS3) {
      const o = scale(unit(cell.s), d);
      octant('as-' + cell.key, cell.s, o, a, { color: cell.yang ? P.cyan : P.magenta, cap: 0.74, face: 0.42, grid: 0, faces: 1 - lam, n: 12 });
      for (const ed of cell.edges) {
        const pts = ed.pts.map((p) => add(p, o));
        if (ed.seam) tube(`as-seam-${cell.key}${ed.id}`, pts, P.violet, 0.012, a * (0.25 + 0.75 * lam), 0.25 + 0.55 * lam);
        if (!ed.seam || lam < 0.5) {
          const al = (ed.seam ? 1 - 2 * lam : 1 - lam) * 0.85 * a;
          if (al > 0.01) sc.line(pts, { color: P.ink, width: 1.4, alpha: al });
        }
      }
    }
  }

  /* ---------- card 4: the Taiji ball sliced by z = h ---------- */
  const ringPt = (t) => [0.5 * cs(t), 0, 0.5 * sn(t)];
  function drawEye(m, a) {
    if (a < 0.01) return;
    const g = m.eye,
      h = g.h,
      r = g.r,
      R = g.R;
    farBowl('e-bowl', C0, 1, a, 0.12, 10, 40);
    glass('e-glass', C0, 1, a);
    sc.circle([0, 0, h], UP, R + 0.002, { color: P.ink, width: 1.6, alpha: 0.85 * a, fade: false });
    // the halves of the slice: Yang = (upper half outside D₋) + (lower half of D₊); Yin = (lower half outside D₊) + (upper half of D₋)
    const X = (u) => -R * cs(PI * u),
      Y = (x) => Math.sqrt(Math.max(0, R * R - x * x)),
      cap = (x, c) => (abs(x - c) < r ? Math.sqrt(Math.max(0, r * r - (x - c) ** 2)) : 0),
      Z = h + 0.003,
      sliceS = { u: [0, 1], v: [0, 1], nu: 64, nv: 4, alpha: 0.5, occlude: false };
    surf('e-yang', (u, v) => {
      const x = X(u);
      return [x, lerp(cap(x, -0.5), Y(x), v), Z];
    }, { ...sliceS, color: P.cyan }, a);
    surf('e-yin', (u, v) => {
      const x = X(u);
      return [x, -lerp(cap(x, 0.5), Y(x), v), Z];
    }, { ...sliceS, color: P.magenta }, a);
    if (r > 0.004) {
      surf('e-yanghead', (u, v) => {
        const x = 0.5 - r * cs(PI * u);
        return [x, -v * cap(x, 0.5), Z];
      }, { ...sliceS, nu: 24, color: P.cyan }, a);
      surf('e-yinhead', (u, v) => {
        const x = -0.5 - r * cs(PI * u);
        return [x, v * cap(x, -0.5), Z];
      }, { ...sliceS, nu: 24, color: P.magenta }, a);
    }
    // the eye balls of radius 1/2: below the slice opaque, above it glass (cos θ = 2h on the section circle)
    const th = Math.acos(clamp(2 * h, -1, 1));
    for (const [sgn, col, key] of [
      [1, P.cyan, 'e-op'],
      [-1, P.magenta, 'e-om']
    ]) {
      const c = [sgn * 0.5, 0, 0];
      if (PI - th > 0.01) surf(key + '-lo', (u, v) => add(c, scale(sph(u, v), 0.5)), { u: [th, PI], v: [0, TAU], nu: 10, nv: 28, colors: [P.stage, col], range: [0, 1], value: () => 0.72, grid: { every: [3, 7], alpha: 0.12, color: P.ink } }, a);
      if (th > 0.01) surf(key + '-up', (u, v) => add(c, scale(sph(u, v), 0.5)), { u: [0, th], v: [0, TAU], nu: 8, nv: 24, color: col, alpha: 0.14, occlude: false }, a);
    }
    // the dividing curve (violet): the upper semicircle of D₋, the lower one of D₊, and the straight pieces between them
    const lift = [0, 0, h + 0.008];
    const semi = (c, sgn) => sample(32, (t) => add([c + r * cs(PI * (1 - t)), sgn * r * sn(PI * t), 0], lift));
    const segs = [];
    if (r > 0.004) {
      segs.push(sample(2, (t) => add([lerp(-R, -0.5 - r, t), 0, 0], lift)));
      segs.push(semi(-0.5, 1));
      segs.push(sample(2, (t) => add([lerp(-0.5 + r, 0.5 - r, t), 0, 0], lift)));
      segs.push(semi(0.5, -1));
      segs.push(sample(2, (t) => add([lerp(0.5 + r, R, t), 0, 0], lift)));
    } else segs.push(sample(2, (t) => add([lerp(-R, R, t), 0, 0], lift)));
    segs.forEach((pts, i) => {
      if (pts.length > 3 || norm(sub(pts[0], pts[pts.length - 1])) > 0.004) tube('e-s' + i, pts, P.violet, 0.011, a, 0.4);
    });
    // the other halves of the two section circles, which are no border, and the corners of the curve
    if (r > 0.004) {
      sc.line(semi(-0.5, -1), { color: P.ink, width: 1.1, dash: [4, 4], alpha: 0.6 * a });
      sc.line(semi(0.5, 1), { color: P.ink, width: 1.1, dash: [4, 4], alpha: 0.6 * a });
      if (g.corners) [-0.5 - r, -0.5 + r, 0.5 - r, 0.5 + r].forEach((x, i) => sc.bead(add([x, 0, 0], lift), { color: P.ink, r: 3.4, alpha: a, key: 'e-corner' + i }));
    }
    // the core ring Γ_eye: x² + z² = 1/4 in y = 0 (violet), and the two points where it pierces the slice
    tube('e-ring', sample(72, (t) => ringPt(TAU * t)), P.violet, 0.011, 0.95 * a, 0.45);
    if (r > 0.004) {
      sc.bead([r, 0, h + 0.012], { color: P.magenta, r: 6, alpha: a, key: 'e-eyeP' });
      sc.bead([-r, 0, h + 0.012], { color: P.cyan, r: 6, alpha: a, key: 'e-eyeM' });
    } else sc.bead([0, 0, h + 0.012], { color: P.ink, r: 5, alpha: a, key: 'e-top' });
  }

  /* ---------- card 5: three nestings ---------- */
  /** One polyhedron for the cap cells of a quadtree level: each spherical triangle split into m² small facets. */
  function quadPoly(list, m, rad) {
    const vertices = [],
      faces = [],
      colors = [];
    for (const c of list) {
      const [A, B, C] = c.v.map(unit),
        id = [];
      for (let i = 0; i <= m; i++) {
        id.push([]);
        for (let j = 0; j <= m - i; j++) {
          id[i].push(vertices.length);
          vertices.push(scale(unit(add(add(scale(A, m - i - j), scale(B, i)), scale(C, j))), rad));
        }
      }
      const col = c.inv ? P.cyan : P.violet;
      for (let i = 0; i < m; i++)
        for (let j = 0; j < m - i; j++) {
          faces.push([id[i][j], id[i + 1][j], id[i][j + 1]]);
          colors.push(col);
          if (j < m - i - 1) {
            faces.push([id[i + 1][j], id[i + 1][j + 1], id[i][j + 1]]);
            colors.push(col);
          }
        }
    }
    return { mesh: { vertices, faces }, colors };
  }
  /** One polyhedron for a set of balls { c, r }: each face coloured by the octant class of its direction (Yang / Yin). */
  function ballsPoly(balls, nu, nv) {
    const vertices = [],
      faces = [],
      colors = [];
    for (const b of balls) {
      const base = vertices.length;
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) vertices.push(add(b.c, scale(sph((PI * i) / nu, (TAU * j) / nv), b.r)));
      for (let i = 0; i < nu; i++)
        for (let j = 0; j < nv; j++) {
          const q = (ii, jj) => base + ii * (nv + 1) + jj;
          faces.push([q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)]);
          const dir = sph((PI * (i + 0.5)) / nu, (TAU * (j + 0.5)) / nv);
          colors.push(isYang(dir.map((x) => (x >= 0 ? 1 : -1))) ? P.cyan : P.magenta);
        }
    }
    return { mesh: { vertices, faces }, colors };
  }
  const OCT_RES = [
    [16, 32],
    [8, 16],
    [6, 8],
    [4, 8]
  ];
  /** The balls of the octree at level l: centres of the 8^l sub-cubes of [−1, 1]³, radius 2^−l, and their colour. */
  function octBalls(l) {
    let list = [{ c: C0, r: 1 }];
    for (let i = 0; i < l; i++) list = list.flatMap((b) => SIGNS.map((s) => ({ c: add(b.c, scale(s, b.r / 2)), r: b.r / 2 })));
    return list;
  }
  const OCT_BALLS = range(4).map(octBalls);
  const SP_AXIS = BH,
    SP_P = unit([1, -1, 0]),
    SP_Q = cross(BH, SP_P),
    SP_K = 0.62;
  /** The radius of the minimal-arc spindle of span 1 at u ∈ [0, 1] (as ℬ_Ω of §30.4–30.5). */
  const spindleR = (u) => 2 * (Math.sqrt(Math.max(0, 0.5 - (u - 0.5) ** 2)) - 0.5);
  /** The spindles of the chain at the rail value v: 2^k of span 2^−k, each splitting in two for the fraction of the next. */
  function spindles(v) {
    const k = Math.min(3, Math.floor(v + TINY)),
      f = k >= 3 ? 0 : clamp(v - k, 0, 1),
      n = 2 ** k,
      span = 1 / n,
      out = [];
    for (let j = 0; j < n; j++) {
      const c = (j + 0.5) * span;
      if (f > 0.0001)
        for (const sg of [-1, 1]) out.push({ c: c + sg * (span / 4) * ease(f), span: span * (1 - ease(f) / 2) });
      else out.push({ c, span });
    }
    return out;
  }
  const spindlePt = (sp) => (u, v) => {
    const t = sp.c + (u - 0.5) * sp.span,
      rr = SP_K * sp.span * spindleR(u);
    return add(scale(SP_AXIS, t), add(scale(SP_P, rr * cs(v)), scale(SP_Q, rr * sn(v))));
  };
  function drawNest(m, a) {
    if (a < 0.01) return;
    const g = m.nest,
      k = g.k,
      f = g.f,
      mode = g.mode;
    if (mode === 'quad') {
      // the walls of the atom, the cells of level k on the cap, and the new edges of level k + 1 fading in
      octant('n-atom', [1, 1, 1], C0, a, { color: P.violet, cap: 0.3, face: 0.4, grid: 0, n: 6, faces: 1, r: 0.996 });
      const poly = quadPoly(QUAD[k], [12, 6, 4, 2][k], 1.0);
      sc.poly('n-quad', poly.mesh, { colors: poly.colors, edges: false, alpha: 1 });
      const edgesOf = (list, rad) => {
        const seen = new Set(),
          out = [];
        for (const c of list)
          for (let i = 0; i < 3; i++) {
            const p = c.v[i],
              q = c.v[(i + 1) % 3],
              key = [p.join(), q.join()].sort().join('|');
            if (!seen.has(key)) {
              seen.add(key);
              out.push(arcPts(p, q, 12, rad));
            }
          }
        return out;
      };
      for (const pts of edgesOf(QUAD[k], 1.006)) sc.line(pts, { color: P.ink, width: 1.3, alpha: 0.9 * a });
      if (f > 0 && k < 3) for (const pts of edgesOf(QUAD[k + 1], 1.008)) sc.line(pts, { color: P.ink, width: 1, alpha: 0.85 * ease(f) * a });
      for (const [i, v] of [[0, [1, 1, 0]], [1, [0, 1, 1]], [2, [1, 0, 1]]]) if (k >= 1) sc.bead(scale(unit(v), 1.012), { color: P.ink, r: 3.6, alpha: a, key: 'n-mid' + i });
    } else if (mode === 'spindle') {
      octant('n-atom', [1, 1, 1], C0, a, { color: P.violet, cap: 0.5, face: 0.3, grid: 0, n: 14, faces: 0.35, alpha: 0.16 });
      sc.line([C0, scale(SP_AXIS, 1.12)], { color: P.ink, width: 1.3, alpha: 0.8 * a });
      const list = spindles(g.v);
      list.forEach((sp, i) => surf('n-sp' + i, spindlePt(sp), { u: [0, 1], v: [0, TAU], nu: 20, nv: 28, colors: [P.stage, i % 2 ? P.magenta : P.cyan], range: [0, 1], value: () => 0.78, grid: { every: [5, 7], alpha: 0.12, color: P.ink } }, a));
      for (let j = 0; j <= 2 ** Math.min(3, k + (f > 0.5 ? 1 : 0)); j++) {
        const t = j / 2 ** Math.min(3, k + (f > 0.5 ? 1 : 0));
        sc.bead(scale(SP_AXIS, t), { color: P.ink, r: j === 0 || t === 1 ? 4.4 : 3, alpha: a, key: 'n-tick' + j });
      }
    } else {
      // the octree: the cube [−1, 1]³, its grid at level k, and the Taiji balls (one polyhedron)
      const box = [-1, 1];
      for (const x of box)
        for (const y of box) {
          sc.line([[x, y, -1], [x, y, 1]], { color: P.ink, width: 1.1, alpha: 0.6 * a });
          sc.line([[x, -1, y], [x, 1, y]], { color: P.ink, width: 1.1, alpha: 0.6 * a });
          sc.line([[-1, x, y], [1, x, y]], { color: P.ink, width: 1.1, alpha: 0.6 * a });
        }
      const lvl = f > 0.5 && k < 3 ? k + 1 : k,
        balls = f > 0 && k < 3
          ? OCT_BALLS[k].flatMap((b) => SIGNS.map((s) => ({ c: add(b.c, scale(s, (b.r / 2) * ease(f))), r: b.r * (1 - ease(f) / 2) })))
          : OCT_BALLS[k],
        [nu, nv] = OCT_RES[lvl],
        poly = ballsPoly(balls, nu, nv);
      sc.poly('n-oct', poly.mesh, { colors: poly.colors, edges: false, alpha: 1 });
      if (k >= 1) {
        const h = 2 ** (1 - k);
        for (let i = 1; i < 2 ** k; i++) {
          const c = -1 + i * h;
          for (const y of box) {
            sc.line([[c, y, -1], [c, y, 1]], { color: P.ink, width: 0.9, alpha: 0.3 * a });
            sc.line([[y, c, -1], [y, c, 1]], { color: P.ink, width: 0.9, alpha: 0.3 * a });
          }
        }
      }
    }
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['OmegaMath 八分原胞', 'OMEGAMATH OCTANT ATOM'],
    ['三维太极球（MODEL）', '3D TAIJI SPHERE (MODEL)']
  ];
  const SCENE_NAME = {
    cuts: [['三刀正交切口 · ℰ<sub>1/8</sub>', 'THREE ORTHOGONAL CUTS · ℰ<sub>1/8</sub>'], ['记忆平面 · 符号混叠', 'MEMORY PLANES · SIGN ALIASING']],
    atom: [['八分原胞 · 3 × 90°', 'OCTANT ATOM · 3 × 90°'], ['时间 · 空间 · 相位', 'TIME · SPACE · PHASE']],
    assembly: [['八胞拼合 · 缝', 'EIGHT CELLS · SEAM'], ['阴阳八分 · 网球缝', 'YIN–YANG OCTANTS · TENNIS-BALL SEAM']],
    eye: [['核环 Γ<sub>eye</sub> · 𝒪<sub>±</sub>', 'CORE RING Γ<sub>eye</sub> · 𝒪<sub>±</sub>'], ['太极球 · 双鱼眼', 'TAIJI SPHERE · TWIN FISH-EYES']],
    nest: [['有理嵌套 · 深度 L', 'RATIONAL NESTING · DEPTH L'], ['自相似太极 · ε<sub>self</sub>', 'SELF-SIMILAR TAIJI · ε<sub>self</sub>']]
  };
  const MODE_NAME = { quad: ['整数射线四分 4<sup>L</sup>', 'integer-ray quadtree 4<sup>L</sup>'], spindle: ['纺锤链 2<sup>L</sup>', 'spindle chain 2<sup>L</sup>'], octree: ['太极子球 8<sup>L</sup>', 'Taiji sub-balls 8<sup>L</sup>'] };
  const CUT_NAME = ['x = 0', 'y = 0', 'z = 0'];
  const CORNER_NAME = ['e₁', 'e₂', 'e₃', 'e₁ ↺'];
  /** The live regime of the scene: the HUD line and the card note both read it. */
  function regimeOf(m) {
    const g = m[state.scene];
    const extra = state.scene === 'atom' ? '-r' + state.ray : state.scene === 'nest' ? '-' + state.mode : '';
    return (g.f ? 'moving' : state.scene[0] + g.k) + extra;
  }
  function keyOf(m, s = state.scene) {
    switch (s) {
      case 'cuts': {
        const g = m.cuts;
        return g.st ? `${g.st.copies} ${L('个副本', g.st.copies === 1 ? 'copy' : 'copies')} · ${L('保留', 'kept')} ${fstr(g.st.share)}` : `${L('保留', 'kept')} ${approx(g.share, 3)}`;
      }
      case 'atom':
        return `3/4 − 1/2 = 1/4 ${L('圈', 'turn')}`;
      case 'assembly': {
        const g = m.assembly;
        return g.exact ? `λ = ${fstr(g.exact)}` : `λ ${approx(g.lam, 3)}`;
      }
      case 'eye': {
        const g = m.eye;
        return g.st ? `h = ${fstr(g.st.h)}` : `h ${approx(g.h, 3)}`;
      }
      default: {
        const g = m.nest;
        return g.f ? `L ${approx(g.v, 2)}` : `L = ${g.k}`;
      }
    }
  }
  function bigline(m) {
    return `${L(...SCENE_NAME[state.scene][state.lens])} · <span class="nb">${keyOf(m)}</span>`;
  }
  const kapText = (r) => r.kap.map(fstr).join(' + ');
  function subline(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens;
    if (s === 'cuts') {
      const g = m.cuts,
        st = g.st;
      if (!st) return L(`第 ${g.k + 1} 刀 ${CUT_NAME[g.k]} 正在切下：保留体积 ${approx(g.share, 3)}；读数 κ₁ + κ₂ + κ₃ 仍是 1。`, `Cut ${g.k + 1}, ${CUT_NAME[g.k]}, is coming off: kept volume ${approx(g.share, 3)}; the readings κ₁ + κ₂ + κ₃ still add up to 1.`);
      if (tiny) return `k = ${st.k} · ${st.copies} ${L('个副本', st.copies === 1 ? 'copy' : 'copies')} · κ₁ + κ₂ + κ₃ = 1`;
      if (lens)
        return L(
          `记忆平面（MODEL）：读数 κ<sub>i</sub> = x<sub>i</sub>² 记不住符号，(3, 4, 12)/13 的 8 个副本读数相同；每一刀记住一个坐标的符号，副本减半。k = ${st.k}：还剩 ${st.copies} 个。`,
          `Memory planes (MODEL): the readings κ<sub>i</sub> = x<sub>i</sub>² forget signs, so the 8 copies of (3, 4, 12)/13 read alike; each cut remembers the sign of one coordinate and halves the copies. k = ${st.k}: ${st.copies} left.`
        );
      if (st.k === 3) return L('三刀之后只剩正八分原胞 ℰ<sub>1/8</sub>：一个副本对一个读数点，κ = (9/169, 16/169, 144/169)，和为 1。', 'After three cuts only the positive octant atom ℰ<sub>1/8</sub> is left: one copy for one reading point, κ = (9/169, 16/169, 144/169), adding up to 1.');
      return L(`k = ${st.k}：保留 ${fstr(st.share)}，${st.copies} 个符号副本落在同一个读数点 κ = (9/169, 16/169, 144/169) 上。`, `k = ${st.k}: ${fstr(st.share)} kept, and ${st.copies} sign copies land on one reading point κ = (9/169, 16/169, 144/169).`);
    }
    if (s === 'atom') {
      const g = m.atom,
        ray = g.ray;
      if (g.f) return L(`平移正走在 ${CORNER_NAME[g.k]} → ${CORNER_NAME[g.k + 1]} 上（${approx(g.f * 90, 0)}°）；射线 ${ray.label}：${kapText(ray)} = 1。`, `The transport is on ${CORNER_NAME[g.k]} → ${CORNER_NAME[g.k + 1]} (${approx(g.f * 90, 0)}°); ray ${ray.label}: ${kapText(ray)} = 1.`);
      if (tiny) return `${ray.label} · ${kapText(ray)} = 1`;
      if (lens) return L('时间—空间—相位（MODEL）：旋子 [1:1:1:1] 每拍把时间 e₁ 送到空间 e₂、空间送到相位 e₃、相位送回时间；绕一圈平移的向量转过 +90°，读作交换门。', 'Time–Space–Phase (MODEL): each beat of the rotor [1:1:1:1] sends Time e₁ to Space e₂, Space to Phase e₃ and Phase back to Time; carried once round, the vector turns by +90°, read as a swap gate.');
      if (g.k === 3) return L(`回到 e₁：品红向量从 e₂ 转到 +e₃，转过 +90° = 原胞的超额 1/4 圈；射线 ${ray.label}：${kapText(ray)} = 1。`, `Back at e₁: the magenta vector has turned from e₂ to +e₃, +90° = the excess of the atom, 1/4 turn; ray ${ray.label}: ${kapText(ray)} = 1.`);
      return L(`在 ${CORNER_NAME[g.k]}：品红向量是 ${vecName(TRANSPORT[g.k])}，旋子走了 ${g.k} 拍；射线 ${ray.label}：${kapText(ray)} = 1。`, `At ${CORNER_NAME[g.k]}: the magenta vector is ${vecName(TRANSPORT[g.k])} and the rotor has made ${g.k} beats; ray ${ray.label}: ${kapText(ray)} = 1.`);
    }
    if (s === 'assembly') {
      const g = m.assembly;
      if (g.f) return L(`λ ${approx(g.lam, 3)}：原胞正在靠拢，同类内边与内壁正在淡出，6 段缝弧亮起。`, `λ ${approx(g.lam, 3)}: the cells are closing in, the same-class inner edges and walls fade, the six seam arcs light up.`);
      if (tiny) return `λ = ${fstr(g.exact)} · 3 + 3 → 0 · 6 ${L('段缝弧', 'seam arcs')}`;
      if (lens) return L('阴阳八分（MODEL）：四个阳胞 𝒴₊ 与四个阴胞 𝒴₋ 各自首尾相接；同类之间的内壁从两侧各走一次而相消，剩下的边界就是网球缝。', 'Yin–Yang octants (MODEL): the four Yang cells 𝒴₊ and the four Yin cells 𝒴₋ each join head to tail; a wall between cells of one class is walked once from each side and cancels, and what is left of the border is the tennis-ball seam.');
      if (g.k === 4) return L('λ = 1：12 面内壁与 3 + 3 条同类内边都消失，6 段四分之一大圆弧连成一条闭合的紫色缝，阳与阴各占半个球面。', 'λ = 1: the 12 inner walls and the 3 + 3 same-class inner edges are gone, six quarter arcs close into one violet seam, and Yang and Yin take half the sphere each.');
      return L(`λ = ${fstr(g.exact)}：八个原胞沿对角线移开 ${fix(GAP3 * (1 - ease(g.lam)), 3)}，同类内边与内壁还看得见。`, `λ = ${fstr(g.exact)}: the eight cells stand ${fix(GAP3 * (1 - ease(g.lam)), 3)} out along their diagonals, the same-class inner edges and walls still showing.`);
    }
    if (s === 'eye') {
      const g = m.eye,
        st = g.st;
      if (!st) return L(`截面 h ${approx(g.h, 3)}：截圆半径 r ${approx(g.r, 3)}，两圆间隙 ${approx(g.gapEyes, 3)}，刺点离圆心 ${approx(g.toCentre, 3)}；阳半边仍占截面的 1/2。`, `Slice h ${approx(g.h, 3)}: section radius r ${approx(g.r, 3)}, gap between the circles ${approx(g.gapEyes, 3)}, piercing points ${approx(g.toCentre, 3)} from the centres; the Yang half still covers 1/2 of the slice.`);
      if (tiny) return `h = ${fstr(st.h)} · r = ${fstr(st.r)} · ${L('拐角', 'corners')} ${st.corners}`;
      if (lens) return L('太极球（MODEL）：两颗鱼眼球是阴阳两鱼的头，各自中心是一只颜色相反的鱼眼；z = 0 截面上的两只鱼眼，是同一条核环 Γ<sub>eye</sub> 穿过截面的两点。', 'Taiji sphere (MODEL): the two eye balls are the heads of the Yang and Yin fish, each centred on an eye of the opposite colour; the two eyes on the slice z = 0 are the two points where the one core ring Γ<sub>eye</sub> crosses it.');
      if (st.closed) return L('h = 0：两个截圆半径都是 1/2，在球心相切、在 (±1, 0, 0) 碰到外圈；分界线是两段半圆，在球心同切于 y 轴，没有拐角。核环正好在两颗球心 (±1/2, 0, 0) 穿过截面。', 'h = 0: both sections have radius 1/2, touch at the centre and reach the rim at (±1, 0, 0); the dividing curve is two semicircles sharing the tangent y axis at the centre, with no corner. The core ring crosses the slice exactly at the two centres (±1/2, 0, 0).');
      if (isZero(st.r)) return L('h = 1/2：截面只碰到核环的顶点 (0, 0, 1/2) 和两颗鱼眼球的顶点，直径 y = 0 把截面分成上阳下阴两半。', 'h = 1/2: the slice only touches the top (0, 0, 1/2) of the core ring and the tops of the eye balls, and the diameter y = 0 splits it into Yang above and Yin below.');
      return L(`h = ${fstr(st.h)}：截圆半径 r = ${fstr(st.r)}（r² + h² = 1/4），两圆间隙 ${fstr(st.gapEyes)}，核环的刺点 (±${fstr(st.r)}, 0, ${fstr(st.h)}) 离圆心 ${fstr(st.toCentre)}；分界线有 4 个直角拐角。`, `h = ${fstr(st.h)}: section radius r = ${fstr(st.r)} (r² + h² = 1/4), gap between the circles ${fstr(st.gapEyes)}, and the core ring pierces the slice at (±${fstr(st.r)}, 0, ${fstr(st.h)}), ${fstr(st.toCentre)} from the centres; the dividing curve has 4 right-angled corners.`);
    }
    const g = m.nest,
      mode = g.mode,
      k = g.k;
    if (g.f) return L(`L ${approx(g.v, 2)}：第 ${k + 1} 层正在长出来。`, `L ${approx(g.v, 2)}: level ${k + 1} is growing in.`);
    if (mode === 'quad') {
      const S = QUAD_STATS[k];
      if (tiny) return `L = ${k} · ${S.count} ${L('块', 'cells')} · Σ ${approx(S.total, 6)} ${L('圈', 'turn')}`;
      if (lens) return L('自相似四分（MODEL）把边两端的本原整数代表相加后归一化，第一层的分点恰为弧中点。中心胞换色，三个角胞保留母胞的颜色。超额之和始终是原胞的 1/4 圈。', 'The self-similar split (MODEL) normalizes the sum of the two primitive integer endpoint vectors, giving arc midpoints at level 1. The central child switches colour and the three corner children keep the parent colour. The excesses add up to 1/4 turn.');
      if (k === 0) return L('L = 0：原胞 ℰ<sub>1/8</sub> 本身，detGram3(e₁, e₂, e₃) = 1，超额 1/4 圈。', 'L = 0: the atom ℰ<sub>1/8</sub> itself, detGram3(e₁, e₂, e₃) = 1, excess 1/4 turn.');
      if (k === 1) return L('L = 1：青色中心胞 detGram3 = 1/2、三边 κ = 1/4，三个紫色角胞 detGram3 = 1/4；超额 (3α − 1/2) + 3(1/4 − α) = 1/4 圈。', 'L = 1: the cyan central cell has detGram3 = 1/2 and κ = 1/4 on its edges, the three violet corner cells detGram3 = 1/4; excesses (3α − 1/2) + 3(1/4 − α) = 1/4 turn.');
      return L(`L = ${k}：${S.count} 块，detGram3 从 ${fstr(S.gmin)} 到 ${fstr(S.gmax)}，超额之和 ${approx(S.total, 6)} 圈。`, `L = ${k}: ${S.count} cells, detGram3 from ${fstr(S.gmin)} to ${fstr(S.gmax)}, excesses adding up to ${approx(S.total, 6)} turn.`);
    }
    if (mode === 'spindle') {
      if (tiny) return `L = ${k} · 2<sup>L</sup> · 2<sup>−L</sup> = 1`;
      return L(`L = ${k}：${2 ** k} 个纺锤，每个跨度 1/${2 ** k}，跨度之和 = 1；体积之和只剩 1/${4 ** k}。`, `L = ${k}: ${2 ** k} spindles of span 1/${2 ** k} each, spans adding up to 1; their volumes add up to only 1/${4 ** k}.`);
    }
    if (tiny) return `L = ${k} · 8<sup>L</sup> · (2<sup>−L</sup>)³ = 1`;
    if (lens) return L(`分辨率视界（MODEL）：子球半径 1/${2 ** k}${k === 3 ? '，等于 ε<sub>self</sub> = 1/8，嵌套在这里停机' : '，仍大于 ε<sub>self</sub> = 1/8'}。`, `Resolution horizon (MODEL): sub-ball radius 1/${2 ** k}${k === 3 ? ', equal to ε<sub>self</sub> = 1/8, where the nesting halts' : ', still above ε<sub>self</sub> = 1/8'}.`);
    return L(`L = ${k}：${8 ** k} 个半径 1/${2 ** k} 的太极子球，体积之和 = 1，表面积之和 = ${2 ** k}（单位：外球）。`, `L = ${k}: ${8 ** k} Taiji sub-balls of radius 1/${2 ** k}, volumes adding up to 1 and surfaces to ${2 ** k} (in units of the outer ball).`);
  }
  /** The legend entry of the current point: the amber handle on a live stage, the ink ring that replaces it on a still. */
  const HANDLE_ITEM = () => (TRV.still ? ['ik', L('墨色圆环 · 当前', 'ink ring · current')] : ['am', L('琥珀手柄 · 当前', 'amber handle · current')]);
  function legendItems() {
    const lens = state.lens;
    switch (state.scene) {
      case 'cuts':
        return [
          ['vi', L('保留的原胞 · 切下的部分（暗）', 'kept piece · cut-off pieces (dim)')],
          ['cy', L('切面 x = 0、y = 0 · 正卦限的副本 · 读数点', 'cuts x = 0, y = 0 · copy in the positive octant · reading point')],
          ['mg', lens ? L('切面 z = 0 · 混叠的符号副本', 'cut z = 0 · aliased sign copies') : L('切面 z = 0 · 其余符号副本', 'cut z = 0 · other sign copies')],
          ['ik', L('经纬线 · 读数屏', 'grid lines · reading screen')],
          HANDLE_ITEM()
        ];
      case 'atom':
        return [
          ['vi', L('原胞 · 旋子圆 [1:1:1:1]', 'atom · rotor circle [1:1:1:1]')],
          ['cy', L('三条边 · 起始方向 e₂ · 射线读数', 'three edges · starting direction e₂ · ray readings')],
          ['mg', L('平移的向量 · +90°', 'transported vector · +90°')],
          ['ik', L('直角 · 轴', 'right angles · axes')],
          HANDLE_ITEM()
        ];
      case 'assembly':
        return [
          ['cy', lens ? L('阳 𝒴₊', 'Yang 𝒴₊') : L('原胞 𝒴₊', 'cells 𝒴₊')],
          ['mg', lens ? L('阴 𝒴₋', 'Yin 𝒴₋') : L('原胞 𝒴₋', 'cells 𝒴₋')],
          ['vi', lens ? L('网球缝 · 6 段', 'tennis-ball seam · 6 arcs') : L('缝 · 6 段弧', 'seam · 6 arcs')],
          ['ik', L('同类内边 3 + 3', 'same-class inner edges 3 + 3')],
          HANDLE_ITEM()
        ];
      case 'eye':
        return [
          ['cy', lens ? L('阳 · 阳鱼的头 𝒪₊', 'Yang · head 𝒪₊') : L('阳半边 · 𝒪₊', 'Yang half · 𝒪₊')],
          ['mg', lens ? L('阴 · 阴鱼的头 𝒪₋', 'Yin · head 𝒪₋') : L('阴半边 · 𝒪₋', 'Yin half · 𝒪₋')],
          ['vi', L('核环 Γ<sub>eye</sub> · 分界线', 'core ring Γ<sub>eye</sub> · dividing curve')],
          ['ik', L('截面 z = h 的外圈', 'rim of the slice z = h')],
          HANDLE_ITEM()
        ];
      default:
        if (state.mode === 'quad')
          return [
            ['cy', L('奇数次选中心胞', 'odd number of central-child choices')],
            ['vi', L('偶数次选中心胞', 'even number of central-child choices')],
            ['ik', L('胞的边 · 第 1 层弧中点', 'cell edges · level 1 arc midpoints')],
            HANDLE_ITEM()
          ];
        if (state.mode === 'spindle')
          return [
            ['cy', L('偶序号纺锤', 'even spindles')],
            ['mg', L('奇序号纺锤', 'odd spindles')],
            ['ik', L('对角轴 · 分点', 'diagonal axis · division points')],
            HANDLE_ITEM()
          ];
        return [
          ['cy', L('子球的阳面', 'Yang faces of the sub-balls')],
          ['mg', L('子球的阴面', 'Yin faces of the sub-balls')],
          ['ik', L('八叉格', 'octree grid')],
          HANDLE_ITEM()
        ];
    }
  }
  /** The note of a frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m, scene = state.scene) {
    const two = (zh, en) => [zh, en];
    if (scene === 'cuts') {
      const g = m.cuts,
        st = g.st;
      if (!st)
        return {
          long: two(`第 ${g.k + 1} 刀 ${CUT_NAME[g.k]} 正在把一半切下：暗紫的部分沿切面法向移开，带走它上面的品红副本；保留体积 ${approx(g.share, 3)}。右侧读数屏上的青色点不动。`, `Cut ${g.k + 1}, ${CUT_NAME[g.k]}, is taking off one half: the dim violet part moves away along the normal of the cut and carries its magenta copies with it; kept volume ${approx(g.share, 3)}. The cyan point on the reading screen on the right does not move.`),
          fig: two(`第 ${g.k + 1} 刀正在切下：保留 ${approx(g.share, 3)}，读数点不动。`, `Cut ${g.k + 1} is coming off: ${approx(g.share, 3)} kept, the reading point stays.`)
        };
      if (st.k === 0)
        return {
          long: two('还没有切口：整颗紫色的球上有 (3, 4, 12)/13 的 8 个符号副本（青色是全正的那个，其余品红），墨色虚线把它们全部连到右侧读数屏上的同一个青色点 κ = (9/169, 16/169, 144/169)：读数看不出符号。', 'No cut yet: the whole violet ball carries the 8 sign copies of (3, 4, 12)/13 (cyan the all-positive one, the others magenta), and ink dashed lines join all of them to one cyan point κ = (9/169, 16/169, 144/169) on the reading screen on the right: the readings cannot see signs.'),
          fig: two('整球：8 个符号副本落在同一个读数点 κ = (9, 16, 144)/169。', 'Whole ball: 8 sign copies land on one reading point κ = (9, 16, 144)/169.')
        };
      if (st.k === 3)
        return {
          long: two('三刀 x = 0、y = 0、z = 0 之后，只剩亮紫的正八分原胞 ℰ<sub>1/8</sub>（体积 1/8）；暗紫的三块（1/2、1/4、1/8）带走了 7 个副本。留下的青色副本 (3, 4, 12)/13 与读数屏上的点 κ = (9/169, 16/169, 144/169) 一一对应，9/169 + 16/169 + 144/169 = 1。', 'After the three cuts x = 0, y = 0 and z = 0 only the bright violet positive octant atom ℰ<sub>1/8</sub> is left (volume 1/8); the three dim violet pieces (1/2, 1/4, 1/8) carried away 7 copies. The cyan copy (3, 4, 12)/13 that stays matches the point κ = (9/169, 16/169, 144/169) on the reading screen one to one, and 9/169 + 16/169 + 144/169 = 1.'),
          fig: two('三刀之后：1/8 原胞只留 1 个副本，对应读数 κ = (9, 16, 144)/169，和为 1。', 'After three cuts: the 1/8 atom keeps 1 copy, matching κ = (9, 16, 144)/169, sum 1.')
        };
      return {
        long: two(`${st.k} 刀之后保留亮紫的 ${fstr(st.share)}，上面还有 ${st.copies} 个符号副本，墨色虚线把它们都连到同一个读数点；暗紫的部分是切下来的。`, `After ${st.k} cut${st.k > 1 ? 's' : ''} the bright violet ${fstr(st.share)} is kept with ${st.copies} sign copies on it, all joined by ink dashed lines to one reading point; the dim violet parts are cut off.`),
        fig: two(`${st.k} 刀：保留 ${fstr(st.share)}，${st.copies} 个副本，同一个读数点。`, `${st.k} cut${st.k > 1 ? 's' : ''}: ${fstr(st.share)} kept, ${st.copies} copies, one reading point.`)
      };
    }
    if (scene === 'atom') {
      const g = m.atom,
        ray = g.ray,
        rayLong = two(`青色射线 ${ray.label}${ray.inside ? '' : '（在原胞外，是一个符号副本）'}到三个角的虚弧给出读数 ${kapText(ray)} = 1。`, `The dashed cyan arcs of the ray ${ray.label}${ray.inside ? '' : ' (outside the atom: a sign copy)'} to the three corners give the readings ${kapText(ray)} = 1.`);
      if (g.f)
        return {
          long: two(`品红向量正沿边 ${CORNER_NAME[g.k]} → ${CORNER_NAME[g.k + 1]} 平行移动（${approx(g.f * 90, 0)}°），紫色旋子把三根轴同时转了 ${approx(g.v, 2)} 拍。` + rayLong[0], `The magenta vector is carried along the edge ${CORNER_NAME[g.k]} → ${CORNER_NAME[g.k + 1]} (${approx(g.f * 90, 0)}°) while the violet rotor has turned the three axes by ${approx(g.v, 2)} beats. ` + rayLong[1]),
          fig: two(`平移在 ${CORNER_NAME[g.k]} → ${CORNER_NAME[g.k + 1]} 上，旋子 ${approx(g.v, 2)} 拍。`, `Transport on ${CORNER_NAME[g.k]} → ${CORNER_NAME[g.k + 1]}, rotor at ${approx(g.v, 2)} beats.`)
        };
      if (g.k === 3)
        return {
          long: two('原胞 ℰ<sub>1/8</sub> 的三个角都是 90°（墨色小方块），detGram3(e₁, e₂, e₃) = 1。品红向量从 e₁ 出发时沿青色虚线指向 e₂，沿 e₁ → e₂ → e₃ → e₁ 平行移动后变成 +e₃：转过 +90°，正是超额 3/4 − 1/2 = 1/4 圈。紫色旋子 [1:1:1:1] 同时绕重心 [0:1:1:1] 走了三拍，把三根轴转回原位。' + rayLong[0], 'The atom ℰ<sub>1/8</sub> has three 90° corners (small ink squares) and detGram3(e₁, e₂, e₃) = 1. The magenta vector starts at e₁ along the cyan dashed direction e₂ and comes back from e₁ → e₂ → e₃ → e₁ as +e₃: a turn of +90°, exactly the excess 3/4 − 1/2 = 1/4 turn. Meanwhile the violet rotor [1:1:1:1] has made three beats about the barycentre [0:1:1:1] and brought the three axes back. ' + rayLong[1]),
          fig: two('绕原胞一圈：品红向量 e₂ ↦ +e₃，转过 +90° = 超额 1/4 圈；旋子三拍回原位。', 'Once round the atom: the magenta vector e₂ ↦ +e₃, +90° = the excess 1/4 turn; three rotor beats return.')
        };
      return {
        long: two(`在角 ${CORNER_NAME[g.k]}：品红向量是 ${vecName(TRANSPORT[g.k])}，紫色旋子把 e₁ 送到了 ${['e₁', 'e₂', 'e₃'][g.k]}。` + rayLong[0], `At the corner ${CORNER_NAME[g.k]}: the magenta vector is ${vecName(TRANSPORT[g.k])} and the violet rotor has carried e₁ to ${['e₁', 'e₂', 'e₃'][g.k]}. ` + rayLong[1]),
        fig: two(`在 ${CORNER_NAME[g.k]}：品红向量 ${vecName(TRANSPORT[g.k])}，射线读数之和为 1。`, `At ${CORNER_NAME[g.k]}: magenta vector ${vecName(TRANSPORT[g.k])}, the readings of the ray add up to 1.`)
      };
    }
    if (scene === 'assembly') {
      const g = m.assembly;
      if (g.f)
        return {
          long: two(`λ ${approx(g.lam, 3)}：四个青色原胞与四个品红原胞正沿对角线靠拢，内壁与墨色的同类内边在淡出，紫色缝弧在变亮。`, `λ ${approx(g.lam, 3)}: four cyan and four magenta cells are closing in along their diagonals, the inner walls and the ink same-class edges fade and the violet seam arcs brighten.`),
          fig: two(`λ ${approx(g.lam, 3)}：原胞靠拢，内边淡出，缝变亮。`, `λ ${approx(g.lam, 3)}: cells close in, inner edges fade, the seam brightens.`)
        };
      if (g.k === 4)
        return {
          long: two('λ = 1：八个原胞合成一颗无缝的球。同类相邻的 3 + 3 条内边与 12 面内壁都消失了，只剩 6 段四分之一大圆弧（共 6 × 90° = 540°）连成的紫色闭合缝：它在 ±z 处直行、在 ±x、±y 处各拐 90°，左右交替，把球面分成面积相等的青色 𝒴₊ 与品红 𝒴₋，绕 z 轴转半圈正好互换这两半。', 'λ = 1: the eight cells form one seamless ball. The 3 + 3 same-class inner edges and the 12 inner walls are gone; only the closed violet seam of six quarter arcs (6 × 90° = 540° in all) remains. It runs straight through ±z and turns by 90° at ±x and ±y, alternately left and right, and splits the sphere into equal areas of cyan 𝒴₊ and magenta 𝒴₋, which a half-turn about z exchanges.'),
          fig: two('拼合：3 + 3 条同类内边相消，6 段弧连成闭合的缝，青与品红各占半个球面。', 'Assembled: 3 + 3 inner edges cancel, six arcs close into the seam, cyan and magenta take half the sphere each.')
        };
      return {
        long: two(`λ = ${fstr(g.exact)}：八个原胞沿各自对角线移开，四个青色 𝒴₊、四个品红 𝒴₋；墨色是将要相消的同类内边，紫色是将要连成缝的 6 段弧。`, `λ = ${fstr(g.exact)}: the eight cells stand out along their diagonals, four cyan 𝒴₊ and four magenta 𝒴₋; ink marks the same-class inner edges that will cancel, violet the six arcs that will close into the seam.`),
        fig: two(`λ = ${fstr(g.exact)}：墨色内边将相消，紫色弧将连成缝。`, `λ = ${fstr(g.exact)}: ink inner edges will cancel, violet arcs will form the seam.`)
      };
    }
    if (scene === 'eye') {
      const g = m.eye,
        st = g.st;
      if (!st)
        return {
          long: two(`墨色截面正在下降（h ${approx(g.h, 3)}）：两颗鱼眼球截出半径 r ${approx(g.r, 3)} 的圆，两圆间隙 ${approx(g.gapEyes, 3)}；紫色核环刺穿截面的两点离圆心还有 ${approx(g.toCentre, 3)}。阳半边始终占截面的 1/2。`, `The ink slice is coming down (h ${approx(g.h, 3)}): the eye balls cut circles of radius r ${approx(g.r, 3)}, ${approx(g.gapEyes, 3)} apart, and the two points where the violet core ring pierces the slice are still ${approx(g.toCentre, 3)} from their centres. The Yang half always covers 1/2 of the slice.`),
          fig: two(`截面 h ${approx(g.h, 3)} 正在下降，阳半边仍占 1/2。`, `Slice h ${approx(g.h, 3)} coming down, Yang still covers 1/2.`)
        };
      if (st.closed)
        return {
          long: two('墨色截面降到 z = 0：青色 𝒪₊ 与品红 𝒪₋ 的截圆半径都是 1/2，在球心相切、在 (±1, 0, 0) 碰到外圈，拼成紫色的 S：两段半圆在球心有同一条切线（y 轴），没有拐角。紫色核环 Γ<sub>eye</sub>：x² + z² = 1/4 正好在两颗球心 (±1/2, 0, 0) 刺穿截面，两只鱼眼颜色相反。', 'The ink slice has come down to z = 0: the sections of the cyan 𝒪₊ and the magenta 𝒪₋ both have radius 1/2, touch at the centre, reach the rim at (±1, 0, 0) and make the violet S: two semicircles sharing one tangent (the y axis) at the centre, with no corner. The violet core ring Γ<sub>eye</sub>: x² + z² = 1/4 pierces the slice exactly at the two centres (±1/2, 0, 0), two eyes of opposite colour.'),
          fig: two('z = 0：两个截圆在球心相切，S 没有拐角；核环正好在球心 (±1/2, 0, 0) 刺穿截面。', 'z = 0: the two sections touch at the centre, the S has no corner; the core ring pierces the slice at the centres (±1/2, 0, 0).')
        };
      if (isZero(st.r))
        return {
          long: two('墨色截面在 z = 1/2：它只碰到紫色核环的顶点 (0, 0, 1/2) 和两颗鱼眼球的顶点，紫色直径 y = 0 把截面分成上青下品红两半。', 'The ink slice at z = 1/2 only touches the top (0, 0, 1/2) of the violet core ring and the tops of the two eye balls; the violet diameter y = 0 splits it into cyan above and magenta below.'),
          fig: two('z = 1/2：截面只碰到核环顶点，直径把它分成两半。', 'z = 1/2: the slice only touches the top of the core ring; a diameter halves it.')
        };
      return {
        long: two(`墨色截面在 z = ${fstr(st.h)}：两颗鱼眼球截出半径 r = ${fstr(st.r)} 的圆（r² + h² = 1/4），两圆间隙 ${fstr(st.gapEyes)}；紫色核环在 (±${fstr(st.r)}, 0, ${fstr(st.h)}) 刺穿截面，离圆心还有 ${fstr(st.toCentre)}。紫色分界线由两段半圆与三段直线拼成，在墨色小点处有 4 个直角拐角；阳半边仍占截面的 1/2。`, `The ink slice at z = ${fstr(st.h)}: the eye balls cut circles of radius r = ${fstr(st.r)} (r² + h² = 1/4), ${fstr(st.gapEyes)} apart; the violet core ring pierces the slice at (±${fstr(st.r)}, 0, ${fstr(st.h)}), still ${fstr(st.toCentre)} from the centres. The violet dividing curve is two semicircles and three straight pieces, with 4 right-angled corners at the small ink dots; the Yang half still covers 1/2 of the slice.`),
        fig: two(`z = ${fstr(st.h)}：截圆半径 ${fstr(st.r)}，分界线有 4 个拐角。`, `z = ${fstr(st.h)}: sections of radius ${fstr(st.r)}, the dividing curve has 4 corners.`)
      };
    }
    const g = m.nest,
      k = g.k,
      mode = g.mode;
    if (g.f)
      return {
        long: two(`深度 L ${approx(g.v, 2)}：第 ${k + 1} 层正在长出来。`, `Depth L ${approx(g.v, 2)}: level ${k + 1} is growing in.`),
        fig: two(`L ${approx(g.v, 2)}：下一层正在长出。`, `L ${approx(g.v, 2)}: the next level grows in.`)
      };
    if (mode === 'quad') {
      const S = QUAD_STATS[k];
      if (k === 0)
        return {
          long: two('深度 L = 0：一个紫色原胞 ℰ<sub>1/8</sub>，detGram3(e₁, e₂, e₃) = 1，超额 1/4 圈。', 'Depth L = 0: one violet atom ℰ<sub>1/8</sub>, detGram3(e₁, e₂, e₃) = 1, excess 1/4 turn.'),
          fig: two('L = 0：原胞 detGram3 = 1，超额 1/4 圈。', 'L = 0: the atom, detGram3 = 1, excess 1/4 turn.')
        };
      if (k === 1)
        return {
          long: two('深度 L = 1：三条边的中点（墨色小点）m₁₂ = [0:1:1:0]、m₂₃ = [0:0:1:1]、m₃₁ = [0:1:0:1] 把原胞 ℰ<sub>1/8</sub>（detGram3 = 1）分成青色的倒置中心胞（detGram3 = 1/2，三边 κ = 1/4）与三个紫色角胞（detGram3 = 1/4）。超额 (3α − 1/2) + 3(1/4 − α) = 1/4 圈，α ≈ 0.19591。', 'Depth L = 1: the midpoints of the three edges (small ink dots) m₁₂ = [0:1:1:0], m₂₃ = [0:0:1:1] and m₃₁ = [0:1:0:1] split the atom ℰ<sub>1/8</sub> (detGram3 = 1) into the cyan inverted central cell (detGram3 = 1/2, κ = 1/4 on its edges) and three violet corner cells (detGram3 = 1/4). Excesses (3α − 1/2) + 3(1/4 − α) = 1/4 turn, α ≈ 0.19591.'),
          fig: two('L = 1：青色中心胞 detGram3 = 1/2，三个紫色角胞 detGram3 = 1/4；超额之和 1/4 圈。', 'L = 1: cyan central cell detGram3 = 1/2, three violet corner cells 1/4; excesses add up to 1/4 turn.')
        };
      return {
        long: two(`深度 L = ${k}：${S.count} 块，青色表示奇数次选中心胞，紫色表示偶数次；detGram3 从 ${fstr(S.gmin)} 到 ${fstr(S.gmax)}，超额之和 ${approx(S.total, 6)} 圈。`, `Depth L = ${k}: ${S.count} cells, cyan for an odd number of central-child choices and violet for an even number; detGram3 from ${fstr(S.gmin)} to ${fstr(S.gmax)}, excesses adding up to ${approx(S.total, 6)} turn.`),
        fig: two(`L = ${k}：${S.count} 块，超额之和 ${approx(S.total, 6)} 圈。`, `L = ${k}: ${S.count} cells, excesses adding up to ${approx(S.total, 6)} turn.`)
      };
    }
    if (mode === 'spindle')
      return {
        long: two(`深度 L = ${k}：对角轴上 ${2 ** k} 个青色与品红交替的纺锤，每个跨度 1/${2 ** k}，跨度之和 2<sup>L</sup> · 2<sup>−L</sup> = 1；每个纺锤是上一层的一半大小，体积之和只剩 1/${4 ** k}。`, `Depth L = ${k}: ${2 ** k} spindles on the diagonal axis, cyan and magenta in turn, each of span 1/${2 ** k}, spans adding up to 2<sup>L</sup> · 2<sup>−L</sup> = 1; each spindle is half the size of the level above, and their volumes add up to only 1/${4 ** k}.`),
        fig: two(`L = ${k}：${2 ** k} 个纺锤，跨度之和 = 1。`, `L = ${k}: ${2 ** k} spindles, spans adding up to 1.`)
      };
    return {
      long: two(`深度 L = ${k}：墨色立方体的八叉格里有 ${8 ** k} 个半径 1/${2 ** k} 的太极子球，每个都按同一条缝分成青色与品红两半；体积之和 8<sup>L</sup> · (2<sup>−L</sup>)³ = 1。${k === 3 ? '半径 1/8 = ε<sub>self</sub>：嵌套在这一层停机。' : ''}`, `Depth L = ${k}: the octree of the ink cube holds ${8 ** k} Taiji sub-balls of radius 1/${2 ** k}, each split by the same seam into cyan and magenta halves; volumes add up to 8<sup>L</sup> · (2<sup>−L</sup>)³ = 1.${k === 3 ? ' Radius 1/8 = ε<sub>self</sub>: the nesting halts at this level.' : ''}`),
      fig: two(`L = ${k}：${8 ** k} 个子球，体积之和 = 1。`, `L = ${k}: ${8 ** k} sub-balls, volumes adding up to 1.`)
    };
  }

  /* ---------- labels ---------- */
  /** ℰ, 𝒴, 𝒪 and ‖ fall back in the body fonts: the page sets them in the data face. */
  const marks = (html) => String(html).replace(/ℰ|𝒴|𝒪|‖/gu, '<span class="nm">$&</span>');
  /** A relation and its digits stay on one line. */
  const kept = (html) => marks(html).replace(/(?:&lt;|[=≈≥≤]) −?\d[\d./]*/g, '<span class="nb">$&</span>');
  function tags(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens === 1;
    const N = (key, p, html, cls) => sc.tag(key, p, marks(html), 'raw backed ' + cls, { occlude: false });
    if (s === 'cuts') {
      const g = m.cuts,
        k = g.k;
      for (let j = 0; j < 3; j++) if (j < k || (j === k && g.f > 0.3)) N('pl' + j, PLANE_TAG[j], lens ? L(`记忆面 ${CUT_NAME[j]}`, `memory plane ${CUT_NAME[j]}`) : CUT_NAME[j], j < 2 ? 'c-cy' : 'c-mg');
      const keepDir = [[0, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]][k];
      N('keep', offOut(scale(unit(keepDir), 1.0), C0, 26), g.st ? (k === 3 ? 'ℰ<sub>1/8</sub> · 1/8' : fstr(g.st.share)) : approx(g.share, 3), 'c-vi');
      if (!tiny) N('copy', offOut(scale(unit(RAY1), 1.01), C0, 22), '(3, 4, 12)/13', 'c-cy');
      SIMPLEX.forEach(([x, y], i) => N('k' + i, offOut(plateXY(x, y), PLATE_C, 16), 'κ' + '₁₂₃'[i], 'c-ik'));
      const kp = simplexAt(KAP1F);
      if (!tiny) N('kp', off(plateXY(kp[0], kp[1]), 46, -14), '(9, 16, 144)/169', 'c-cy');
      N('ksum', plateXY(0, -0.43), 'κ₁ + κ₂ + κ₃ = 1', 'c-ik');
    }
    if (s === 'atom') {
      const g = m.atom;
      const names = lens ? [L('时间 e₁', 'Time e₁'), L('空间 e₂', 'Space e₂'), L('相位 e₃', 'Phase e₃')] : ['e₁', 'e₂', 'e₃'];
      for (let i = 0; i < 3; i++) N('ax' + i, offOut(scale(E[i], 1.36), C0, 12), names[i], 'c-ik');
      N('bary', off(scale(BH, 1.36), 14, 12), lens ? L('重心 [0:1:1:1]', 'barycentre [0:1:1:1]') : '[0:1:1:1] · κ = 1/3', 'c-vi');
      if (!tiny) N('rotor', offOut(rotorCircle(0.58), ROTOR_C, 24), 'r = [1:1:1:1] · κ = 1/4', 'c-vi');
      N('ray', offOut(scale(g.ray.dir, 1.01), BH, 20), g.ray.label, 'c-cy');
      const tip = add(scale(g.tr.P, 1.012), scale(g.tr.V, 0.42));
      N('vec', off(tip, 10, 10), g.f ? 'v' : 'v = ' + vecName(TRANSPORT[g.k]), 'c-mg');
      if (g.v > 3 - 0.001) N('hol', off(add(scale(E[0], 1.012), scale(add(E[1], E[2]), 0.2)), -6, 18), lens ? L('交换门 +90°', 'swap gate +90°') : '+90° = 1/4', 'c-mg');
    }
    if (s === 'assembly') {
      const g = m.assembly,
        d = GAP3 * (1 - ease(g.lam));
      const yang = unit([1, -1, -1]);
      N('yang', offOut(add(yang, scale(yang, d)), C0, 18), lens ? L('阳 𝒴₊', 'Yang 𝒴₊') : '𝒴₊', 'c-cy');
      const yin = unit([1, -1, 1]);
      N('yin', offOut(add(yin, scale(yin, d)), C0, 18), lens ? L('阴 𝒴₋', 'Yin 𝒴₋') : '𝒴₋', 'c-mg');
      const seamMid = scale(unit([1, -1, 0]), 1.0);
      if (g.lam > 0.4) N('seam', offOut(add(seamMid, scale(unit([1, -1, 1]), d * 0.5)), C0, 26), lens ? L('网球缝 · 6 段', 'tennis-ball seam · 6 arcs') : L('缝 · 6 段弧', 'seam · 6 arcs'), 'c-vi');
      if (g.lam < 0.7 && !tiny) N('inner', offOut(add(scale(unit([1, 0, -1]), 1.0), scale(unit([1, -1, -1]), d)), C0, 22), L('同类内边 3 + 3', 'inner edges 3 + 3'), 'c-ik');
    }
    if (s === 'eye') {
      const g = m.eye,
        st = g.st,
        rt = st ? fstr(st.r) : fix(g.r, 2),
        ht = st ? fstr(st.h) : fix(g.h, 2),
        rel = st ? '=' : '≈';
      N('ring', offOut(ringPt(0.62 * PI), C0, 18), lens ? L('核环 Γ<sub>eye</sub>', 'core ring Γ<sub>eye</sub>') : 'Γ<sub>eye</sub>: x² + z² = 1/4', 'c-vi');
      if (g.r > 0.004) {
        N('eyeP', off([g.r, 0, g.h], 10, -18), lens ? L('阴色的眼', 'Yin-coloured eye') : `(${rt}, 0, ${ht})`, 'c-mg');
        N('eyeM', off([-g.r, 0, g.h], -10, -18), lens ? L('阳色的眼', 'Yang-coloured eye') : `(−${rt}, 0, ${ht})`, 'c-cy');
      }
      N('Op', offOut([0.5, 0, -0.5], [0.5, 0, 0], 12), lens ? L('阳鱼的头 𝒪₊', 'Yang head 𝒪₊') : '𝒪₊', 'c-cy');
      N('Om', offOut([-0.5, 0, -0.5], [-0.5, 0, 0], 12), lens ? L('阴鱼的头 𝒪₋', 'Yin head 𝒪₋') : '𝒪₋', 'c-mg');
      if (!tiny) N('yang', [0.3 * g.R, 0.8 * g.R, g.h], lens ? L('阳', 'Yang') : L('阳半边 1/2', 'Yang half 1/2'), 'c-cy');
      if (!tiny) N('yin', [-0.3 * g.R, -0.8 * g.R, g.h], lens ? L('阴', 'Yin') : L('阴半边 1/2', 'Yin half 1/2'), 'c-mg');
      N('plane', off([-g.R, 0, g.h], -10, 0), `z ${rel} ${ht}`, 'c-ik');
    }
    if (s === 'nest') {
      const g = m.nest,
        k = g.k;
      if (g.mode === 'quad') {
        if (k === 0) N('atom', offOut(scale(BH, 1.0), C0, 20), 'ℰ<sub>1/8</sub> · detGram3 = 1', 'c-vi');
        if (k >= 1) {
          const cen = QUAD[1][3];
          N('cen', offOut(scale(unit(add(add(unit(cen.v[0]), unit(cen.v[1])), unit(cen.v[2]))), 1.0), C0, 30, [0, 10]), k === 1 ? 'detGram3 = 1/2' : L('倒置', 'inverted'), 'c-cy');
          if (!tiny) N('cor', offOut(scale(unit([3, 1, 1]), 1.0), C0, 22), k === 1 ? 'detGram3 = 1/4' : L('角胞', 'corner'), 'c-vi');
          if (k === 1 && !tiny) N('m12', offOut(scale(unit([1, 1, 0]), 1.0), C0, 14), 'm₁₂', 'c-ik');
        }
        if (k >= 2) N('count', offOut(scale(E[2], 1.0), C0, 18), `${4 ** k} ${L('块', 'cells')}`, 'c-ik');
      } else if (g.mode === 'spindle') {
        N('s0', offOut(C0, scale(BH, 0.5), 14), '0', 'c-ik');
        N('s1', offOut(BH, scale(BH, 0.5), 14), '1', 'c-ik');
        N('span', off(scale(BH, 0.5 / 2 ** k), 0, 22 + 40 / 2 ** k), `1/${2 ** k}`, 'c-vi');
      } else {
        N('eps', off([1, -1, 1], 10, 12), k === 3 ? 'r = 1/8 = ε<sub>self</sub>' : `r = 1/${2 ** k}`, 'c-ik');
      }
      if (k === 3 && !g.f) N('lmax', off(g.mode === 'octree' ? [-1, 1, -1] : C0, -12, -18), L('L<sub>max</sub> = 3 · 停机', 'L<sub>max</sub> = 3 · halt'), 'c-ik');
    }
  }
  const ACTS = {
    cuts: ['下一刀 ▸', 'Next cut ▸'],
    atom: ['下一个角 ▸', 'Next corner ▸'],
    assembly: ['下一站 ▸', 'Next station ▸'],
    eye: ['下一个截面 ▸', 'Next slice ▸'],
    nest: ['下一层 ▸', 'Next level ▸']
  };
  function hud(m) {
    $('hudBig').innerHTML = marks(bigline(m));
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${marks(s)}</span>`)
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
  const grow = ([x0, x1, y0, y1], d) => [x0 - d, x1 + d, y0 - d, y1 + d];
  const ball = (c, r, n = 16) => [
    ...range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), 0])),
    ...range(n).map((k) => add(c, [r * cs((TAU * k) / n), 0, r * sn((TAU * k) / n)])),
    ...range(n).map((k) => add(c, [0, r * cs((TAU * k) / n), r * sn((TAU * k) / n)])),
    ...SIGNS.map((s) => add(c, scale(unit(s), r)))
  ];
  const OCT_PTS = [C0, ...E.map((e) => scale(e, 1.36)), scale(BH, 1.36), ...sample(12, (t) => slerp(E[0], E[1], t)), ...sample(12, (t) => slerp(E[1], E[2], t)), ...sample(12, (t) => slerp(E[2], E[0], t))];
  /* each card's outline does not depend on its rail, so the picture keeps its place while the rail moves */
  const SIDE = {
    cuts: () => grow(around([...ball(C0, 1), ...E.flatMap((e) => ball(scale(e, -GAP), 1, 12)), ...[-0.68, 0.68].flatMap((x) => [-0.5, 0.8].map((y) => plateXY(x, y)))]), 0.06),
    atom: () => grow(around([...ball(C0, 1, 12), ...OCT_PTS]), 0.06),
    assembly: () => grow(around(ball(C0, 1 + GAP3, 16)), 0.04),
    eye: () => grow(around(ball(C0, 1.02)), 0.06),
    nest: () =>
      state.mode === 'octree'
        ? grow(around(SIGNS.map((s) => s)), 0.06)
        : grow(around(OCT_PTS.concat(sample(16, (t) => scale(slerp(unit([1, 1, 0]), unit([0, 1, 1]), t), 1)))), 0.06)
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
    const key = [state.scene, state.lens, state.mode, document.documentElement.dataset.lang, W, H, TRV.still].join();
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
    switch (state.scene) {
      case 'cuts': {
        const pts = [[0, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]].map(unit),
          { k, f } = split(v, 3);
        return scale(k >= 3 ? pts[3] : slerp(pts[k], pts[k + 1], f), 1.04);
      }
      case 'atom':
        return scale(transportAt(v).P, 1.012);
      case 'assembly':
        return add(scale(unit([1, -1, 0]), 1.008), scale(unit([1, -1, -1]), GAP3 * (1 - ease(v / 4))));
      case 'eye': {
        const h = lerpAt(HF, split(v, RAILS.eye.max));
        return [Math.sqrt(Math.max(0, 0.25 - h * h)), 0, h];
      }
      default: {
        if (state.mode === 'spindle') return scale(BH, 2 ** -v);
        if (state.mode === 'octree') return scale([1, 1, 1], 1 - 2 ** -v);
        return scale(unit([1 + 2 * v, 1, 1]), 1.012);
      }
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawCuts(m, w.cuts);
    drawAtom(m, w.atom);
    drawAssembly(m, w.assembly);
    drawEye(m, w.eye);
    drawNest(m, w.nest);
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
  /** One strip plot: the legend items, the ranges and the drawing. */
  function strip(cv, items, x, lo, hi, axesOpt, draw) {
    const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12);
    const g = kit.plot(cv, { x, y: [lo, headroom(cv, PAD, rows.length, lo, hi)], pad: PAD });
    g.axes(axesOpt);
    draw(g);
    drawLegend(g, rows);
  }
  /** The present value on a strip: a neutral sigma line and ring (amber stays with the handle on the stage). */
  const nowMark = (g, x, y) => {
    g.vline(x, P.sigma, { width: 1.2, dash: [3, 3] });
    g.dot(x, y, P.sigma, 5, { ring: true, width: 2 });
  };
  /** A step curve through the points (k, y_k) for k = 0 … n−1, flat between whole values. */
  const steps = (ys) => ys.flatMap((y, k) => (k ? [[k, ys[k - 1]], [k, y]] : [[0, y]])).concat([[ys.length - 1, ys[ys.length - 1]]]);
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot'),
      s = state.scene;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const narrow = cv.clientWidth < 300;
    const NOW = [P.sigma, L('当前', 'current'), 'ring'];
    if (s === 'cuts') {
      const g0 = m.cuts;
      $('plotTitle').innerHTML = marks(L('每一刀把保留体积与符号副本都减半，读数之和 κ₁ + κ₂ + κ₃ = 1 不动', 'Each cut halves the kept volume and the sign copies; the sum of readings κ₁ + κ₂ + κ₃ = 1 does not move'));
      $('plotMeta').innerHTML = marks(g0.st ? `${g0.st.copies} ${L('个副本', g0.st.copies === 1 ? 'copy' : 'copies')}` : `${L('保留', 'kept')} ${approx(g0.share, 3)}`);
      strip(cv, [[P.cyan, 'κ₁ + κ₂ + κ₃'], [P.violet, L('保留体积', 'kept volume')], [P.magenta, L('副本数 ÷ 8', 'copies ÷ 8'), 'dot'], NOW], [-0.1, 3.1], 0, 1.04, { xTicks: [[0, '0'], [1, 'x = 0'], [2, 'y = 0'], [3, 'z = 0']], yTicks: [[0.125, '1/8'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.line([[-0.1, 1], [3.1, 1]], P.cyan, { width: 2 });
        g.line(sample(120, (t) => [3 * t, 2 ** (-3 * t)]), P.violet, { width: 2 });
        CUT1.forEach((c) => g.dot(c.k, c.copies / 8, P.magenta, 3.6));
        nowMark(g, g0.v, g0.share);
      });
    } else if (s === 'atom') {
      const g0 = m.atom,
        th = (t) => (t * TAU) / 3;
      $('plotTitle').innerHTML = marks(L('旋子节拍：三根轴三拍回原位，旋量 kappa_spin(1, rⁿ) 要六拍才回到 1（r³ = −1）', 'Rotor beats: the axes return after three beats, the spinor kappa_spin(1, rⁿ) only after six (r³ = −1)'));
      $('plotMeta').innerHTML = marks(g0.f ? `n ${approx(g0.v, 2)}` : `n = ${g0.k} · kappa_spin = ${fstr(BEATS[g0.k].kSpin)}`);
      strip(cv, [[P.violet, 'kappa_spin(1, rⁿ)'], [P.cyan, L('κ(1, rⁿ) 射影', 'κ(1, rⁿ) projective')], [P.ink, L('页面的时间轴 0–3', 'rail of the page 0–3'), 'dash'], NOW], [0, 6], 0, 1.04, { xTicks: range(7).map((n) => [n, String(n)]), yTicks: [[0, '0'], [0.25, '1/4'], [0.75, '3/4'], [1, '1']] }, (g) => {
        g.line(sample(240, (t) => [6 * t, (1 + cs(th(6 * t) / 2)) / 2]), P.violet, { width: 2 });
        g.line(sample(240, (t) => [6 * t, cs(th(6 * t) / 2) ** 2]), P.cyan, { width: 1.8 });
        g.vline(3, P.ink, { width: 1.2, dash: [4, 3] });
        BEATS.forEach((b) => {
          g.dot(b.n, fval(b.kSpin), P.violet, 3.4);
          g.dot(b.n, fval(b.kProj), P.cyan, 3);
        });
        nowMark(g, g0.v, (1 + cs(th(g0.v) / 2)) / 2);
      });
    } else if (s === 'assembly') {
      const g0 = m.assembly;
      $('plotTitle').innerHTML = marks(L('拼合参数 λ 上：原胞间隙与内边淡出，缝亮起；阳半边始终占球面的 1/2', 'Over the assembly parameter λ: the gap and the inner edges fade, the seam lights up; the Yang half always covers 1/2 of the sphere'));
      $('plotMeta').innerHTML = marks(g0.exact ? `λ = ${fstr(g0.exact)}` : `λ ${approx(g0.lam, 3)}`);
      strip(cv, [[P.magenta, L('间隙 ÷ 0.5', 'gap ÷ 0.5')], [P.ink, L('内边', 'inner edges'), 'dash'], [P.violet, L('缝', 'seam')], [P.cyan, L('阳的份额', 'Yang share')], NOW], [0, 1], 0, 1.04, { xTicks: (narrow ? [[0, '0'], [0.5, '1/2'], [1, '1']] : LAMS.map((q) => [fval(q), fstr(q)])), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.line(sample(80, (t) => [t, 1 - ease(t)]), P.magenta, { width: 2 });
        g.line(sample(80, (t) => [t, 1 - ease(t)]), P.ink, { width: 1.3, dash: [5, 4] });
        g.line(sample(80, (t) => [t, 0.25 + 0.75 * ease(t)]), P.violet, { width: 2 });
        g.line([[0, 0.5], [1, 0.5]], P.cyan, { width: 2 });
        nowMark(g, g0.lam, 1 - ease(g0.lam));
      });
    } else if (s === 'eye') {
      const g0 = m.eye,
        rOf = (h) => Math.sqrt(Math.max(0, 0.25 - h * h));
      $('plotTitle').innerHTML = marks(L('截面高度 h 上：两截圆的间隙 1 − 2r 与核环刺点到圆心的距离 1/2 − r 只在 h = 0 同时为 0（r² + h² = 1/4）；阳半边始终占截面的 1/2', 'Over the slice height h: the gap 1 − 2r between the sections and the distance 1/2 − r from the piercing points of the core ring to the centres vanish together only at h = 0 (r² + h² = 1/4); the Yang half always covers 1/2 of the slice'));
      $('plotMeta').innerHTML = marks(g0.st ? `h = ${fstr(g0.st.h)}` : `h ${approx(g0.h, 3)}`);
      strip(cv, [[P.magenta, '1 − 2r'], [P.ink, '1/2 − r', 'dash'], [P.violet, L('截圆半径 r', 'section radius r')], [P.cyan, L('阳的份额', 'Yang share')], NOW], [0, 0.5], 0, 1.04, { xTicks: (narrow ? [[0, '0'], [0.3, '3/10'], [0.5, '1/2']] : HS.map((q) => [fval(q), fstr(q)])), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
        g.line(sample(80, (t) => [0.5 * t, 1 - 2 * rOf(0.5 * t)]), P.magenta, { width: 2 });
        g.line(sample(80, (t) => [0.5 * t, 0.5 - rOf(0.5 * t)]), P.ink, { width: 1.4, dash: [5, 4] });
        g.line(sample(80, (t) => [0.5 * t, rOf(0.5 * t)]), P.violet, { width: 2 });
        g.line([[0, 0.5], [0.5, 0.5]], P.cyan, { width: 2 });
        EYE4.forEach((e) => g.dot(fval(e.h), fval(e.r), P.violet, 3.2));
        nowMark(g, g0.h, g0.gapEyes);
      });
    } else {
      const g0 = m.nest,
        mode = g0.mode;
      $('plotMeta').innerHTML = marks(g0.f ? `L ${approx(g0.v, 2)}` : `L = ${g0.k}`);
      if (mode === 'quad') {
        $('plotTitle').innerHTML = marks(L('整数射线四分的超额之和始终是 1/4 圈；块越来越小，detGram3 的范围越来越窄', 'In the integer-ray quadtree, the excesses always add up to 1/4 turn. The cells shrink and the range of detGram3 narrows'));
        strip(cv, [[P.cyan, L('超额之和 ÷ 1/4', 'sum of excesses ÷ 1/4')], [P.magenta, L('最大块 ÷ 1/4', 'largest cell ÷ 1/4'), 'dot'], [P.violet, L('最大 detGram3', 'largest detGram3'), 'dot'], [P.ink, L('最小 detGram3', 'smallest detGram3'), 'dot'], NOW], [-0.1, 3.1], 0, 1.04, { xTicks: range(4).map((l) => [l, 'L = ' + l]), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
          g.line(QUAD_STATS.map((q) => [q.l, q.total / 0.25]), P.cyan, { width: 2 });
          QUAD_STATS.forEach((q) => {
            g.dot(q.l, q.biggest, P.magenta, 3.6);
            g.dot(q.l, fval(q.gmax), P.violet, 3.4);
            g.dot(q.l, fval(q.gmin), P.ink, 3);
          });
          nowMark(g, g0.v, 1);
        });
      } else if (mode === 'spindle') {
        $('plotTitle').innerHTML = marks(L('纺锤链：跨度之和 2<sup>L</sup> · 2<sup>−L</sup> = 1 不变，单个跨度与体积之和缩小', 'Spindle chain: the sum of spans 2<sup>L</sup> · 2<sup>−L</sup> = 1 stays, one span and the sum of volumes shrink'));
        strip(cv, [[P.cyan, L('跨度之和', 'sum of spans')], [P.magenta, L('单个跨度', 'one span')], [P.violet, L('体积之和', 'sum of volumes')], NOW], [-0.1, 3.1], 0, 1.04, { xTicks: range(4).map((l) => [l, 'L = ' + l]), yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] }, (g) => {
          g.line([[-0.1, 1], [3.1, 1]], P.cyan, { width: 2 });
          g.line(sample(120, (t) => [3 * t, 2 ** (-3 * t)]), P.magenta, { width: 2 });
          g.line(sample(120, (t) => [3 * t, 4 ** (-3 * t)]), P.violet, { width: 2 });
          nowMark(g, g0.v, 2 ** -g0.v);
        });
      } else {
        $('plotTitle').innerHTML = marks(L('太极子球：体积之和 8<sup>L</sup> · (2<sup>−L</sup>)³ = 1 不变，半径减半直到 ε<sub>self</sub> = 1/8，表面积之和翻倍', 'Taiji sub-balls: the sum of volumes 8<sup>L</sup> · (2<sup>−L</sup>)³ = 1 stays, the radius halves down to ε<sub>self</sub> = 1/8, the sum of surfaces doubles'));
        strip(cv, [[P.cyan, L('体积之和', 'sum of volumes')], [P.magenta, L('半径', 'radius')], [P.violet, L('表面积之和 ÷ 8', 'sum of surfaces ÷ 8')], [P.ink, L('分辨率 ε = 1/8', 'resolution ε = 1/8'), 'dash'], NOW], [-0.1, 3.1], 0, 1.04, { xTicks: range(4).map((l) => [l, 'L = ' + l]), yTicks: [[0.125, '1/8'], [0.5, '1/2'], [1, '1']] }, (g) => {
          g.line([[-0.1, 1], [3.1, 1]], P.cyan, { width: 2 });
          g.line(sample(120, (t) => [3 * t, 2 ** (-3 * t)]), P.magenta, { width: 2 });
          g.line(sample(120, (t) => [3 * t, 2 ** (3 * t) / 8]), P.violet, { width: 2 });
          g.hline(0.125, P.ink, { width: 1.3, dash: [5, 4] });
          nowMark(g, g0.v, 2 ** -g0.v);
        });
      }
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'cuts':
        return L('一刀 x<sub>i</sub> = 0 是投影 P<sub>i</sub> = e<sub>i</sub>e<sub>i</sub>ᵀ 与它的补 I − P<sub>i</sub> 的分界；三个 P<sub>i</sub> 之和为 I，所以任何射线的读数 κ<sub>i</sub> = ‖P<sub>i</sub>v‖² 加起来都是 1。读数是平方，看不见符号：只有记住三个符号之后，读数点与球面上的点才一一对应。', 'A cut x<sub>i</sub> = 0 separates the projection P<sub>i</sub> = e<sub>i</sub>e<sub>i</sub>ᵀ from its complement I − P<sub>i</sub>; the three P<sub>i</sub> add up to I, so the readings κ<sub>i</sub> = ‖P<sub>i</sub>v‖² of any ray add up to 1. Readings are squares and cannot see signs: only once all three signs are remembered do reading points and points of the sphere match one to one.');
      case 'atom':
        return L('原胞的三个角都是 1/4 圈，超额 3/4 − 1/2 = 1/4 圈 = 面积 π/2；沿测地三角形平行移动一圈，向量转过的角就是这块面积。旋子 [1:1:1:1] 在赫尔维茨核心里，它的六次幂才回到 +1。', 'The atom has three corners of 1/4 turn, so its excess is 3/4 − 1/2 = 1/4 turn = area π/2; transport once round a geodesic triangle turns a vector by exactly this area. The rotor [1:1:1:1] belongs to the Hurwitz core, and only its sixth power returns to +1.');
      case 'assembly':
        return L('把八个面加起来，每条边被两侧以相反方向各走一次，边界为 0；只加阳的四个面，同类内边仍成对相消，剩下的边界恰好是 6 段缝弧。这与 triad(x, c, c) ~ x 是同一种相消：一面墙走过去再走回来等于没走。', 'Add up all eight faces and every edge is walked once in each direction, so the boundary is 0; add up only the four Yang faces and the same-class inner edges still cancel in pairs, leaving exactly the six seam arcs. It is the same cancelling as triad(x, c, c) ~ x: a wall crossed and crossed back is not crossed at all.');
      case 'eye':
        return L('两颗鱼眼球心在 (±1/2, 0, 0)、半径 1/2：平面 z = h 截出半径 r 的圆，r² + h² = 1/4；两圆间隙 1 − 2r 与核环刺点 (±r, 0, h) 到圆心的距离 1/2 − r 只在 h = 0 同时为 0，这时两段半圆在原点都与 y 轴相切，S 没有拐角。h = 2/5、3/10 给出有理的 r = 3/10、2/5；核环上的有理点 x = (q² − p²)/(2(p² + q²))、z = pq/(p² + q²) 满足 x² + z² = 1/4。', 'The eye balls are centred at (±1/2, 0, 0) with radius 1/2: the plane z = h cuts circles of radius r with r² + h² = 1/4; the gap 1 − 2r between them and the distance 1/2 − r from the piercing points (±r, 0, h) of the core ring to the centres vanish together only at h = 0, where both semicircles are tangent to the y axis at the origin and the S has no corner. h = 2/5 and 3/10 give the rational r = 3/10 and 2/5; the rational points x = (q² − p²)/(2(p² + q²)), z = pq/(p² + q²) of the core ring satisfy x² + z² = 1/4.');
      default:
        return L('超额可加、detGram3 不可加：第 1 层 1/2 + 3 · 1/4 = 5/4 ≠ 1，而超额之和仍是 1/4 圈。纺锤的跨度、子球的体积在每一层守恒；FRACTRAN [2/3] 从 27 走到 8 后停机，再走也不变。', 'Excess adds up, detGram3 does not: at level 1, 1/2 + 3 · 1/4 = 5/4 ≠ 1, while the excesses still add up to 1/4 turn. The spans of the spindles and the volumes of the sub-balls are conserved at every level; FRACTRAN [2/3] runs from 27 to 8 and halts, and further steps change nothing.');
    }
  }
  function readings2(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      gc = m.cuts,
      ga = m.atom,
      gs = m.assembly,
      ge = m.eye,
      gn = m.nest;
    const key = {
      cuts: 'κ₁ + κ₂ + κ₃ = 1',
      atom: `3/4 − 1/2 = ${fstr(EXCESS)} ${L('圈', 'turn')}`,
      assembly: `∂(𝒴₊) = 6 ${L('段弧', 'arcs')}`,
      eye: `${L('阳', 'Yang')} = 1/2 · r² + h² = 1/4`,
      nest: gn.mode === 'quad' ? `Σ ${L('超额', 'excess')} ${approx(QUAD_STATS[gn.k].total, 6)} ${L('圈', 'turn')}` : gn.mode === 'spindle' ? '2<sup>L</sup> · 2<sup>−L</sup> = 1' : '8<sup>L</sup> · (2<sup>−L</sup>)³ = 1'
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roCuts', gc.st ? `k = ${gc.st.k} · ${gc.st.copies} ${L('个副本', gc.st.copies === 1 ? 'copy' : 'copies')} · ${fstr(gc.st.share)} · ${KAP1.map(fstr).join(' + ')} = 1` : `k ${approx(gc.v, 2)} · ${L('保留', 'kept')} ${approx(gc.share, 3)} · ${KAP1.map(fstr).join(' + ')} = 1`);
    const ray = ga.ray;
    put('roAtom', `${ray.label} · ${kapText(ray)} = 1 · v ${ga.f ? `≈ (${ga.tr.V.map((x) => fix(x, 2)).join(', ')})` : `= ${vecName(TRANSPORT[ga.k])}`} · ${ga.f ? `n ${approx(ga.v, 2)}` : `r<sup>${ga.k}</sup>`}`);
    put('roSeam', `${gs.exact ? `λ = ${fstr(gs.exact)}` : `λ ${approx(gs.lam, 3)}`} · ${SEAM3.innerYang} + ${SEAM3.innerYin} · ${SEAM3.seamN} · ${L('拐角', 'turns')} ${SEAM3.turns.map((t) => (t > 0 ? '+' : t < 0 ? '−' : '0')).join(' ')}`);
    put('roEye', ge.st ? `h = ${fstr(ge.st.h)} · r = ${fstr(ge.st.r)} · ${fstr(ge.st.gapEyes)} · ${fstr(ge.st.toCentre)} · ${ge.st.corners}` : `h ${approx(ge.h, 3)} · r ${approx(ge.r, 3)} · ${fix(ge.gapEyes, 3)} · ${fix(ge.toCentre, 3)} · ${ge.corners}`);
    const nk = gn.k;
    put('roNest', `${L(...MODE_NAME[gn.mode])} · ${gn.f ? `L ${approx(gn.v, 2)}` : `L = ${nk}`} · ${gn.mode === 'quad' ? 4 ** nk : gn.mode === 'spindle' ? 2 ** nk : 8 ** nk} · ${gn.mode === 'quad' ? `Σ ${approx(QUAD_STATS[nk].total, 6)}` : gn.mode === 'spindle' ? `${2 ** nk} · 1/${2 ** nk} = 1` : `${8 ** nk} · (1/${2 ** nk})³ = 1`}`);
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      cuts: [L('副本', 'copies'), gc.st ? String(gc.st.copies) : '≈ ' + fix(8 * gc.share, 2)],
      atom: ['κ₁ + κ₂ + κ₃', '1'],
      assembly: ['λ', gs.exact ? fstr(gs.exact) : '≈ ' + fix(gs.lam, 3)],
      eye: ['h', ge.st ? fstr(ge.st.h) : '≈ ' + fix(ge.h, 3)],
      nest: ['L', gn.f ? '≈ ' + fix(gn.v, 2) : String(nk)]
    }[s];
    put('keyPill', `${pillKey[0]} <strong>${pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = marks({
      cuts: 'P<sub>i</sub> + (I − P<sub>i</sub>) = I · κ<sub>i</sub> = ‖P<sub>i</sub>v‖² · κ₁ + κ₂ + κ₃ = 1',
      atom: 'detGram3 = 1 + 2·bargmann3 − Σκ · E = Σ∠ − 1/2 · r<sup>6</sup> = 1',
      assembly: '∂(Σ ℰ) = 0 · ∂(𝒴₊) = −∂(𝒴₋) · triad(x, c, c) ~ x',
      eye: '(x ∓ 1/2)² + y² + z² = 1/4 · z = h · r² + h² = 1/4 · Γ<sub>eye</sub>: x² + z² = 1/4, y = 0',
      nest: 'Σ E = 1/4 · 2<sup>L</sup> · 2<sup>−L</sup> = 1 · 8<sup>L</sup> · 8<sup>−L</sup> = 1 · ε<sub>self</sub> = 1/8'
    }[s]);
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    cutChips.set(gc.st ? String(gc.k) : null, true);
    rayChips.set(String(state.ray), true);
    legChips.set(ga.f ? null : String(ga.k), true);
    lamChips.set(gs.exact ? String(gs.k) : null, true);
    hChips.set(ge.st ? String(ge.k) : null, true);
    modeChips.set(state.mode, true);
    depthChips.set(gn.f ? null : String(gn.k), true);
  }
  let syncNotes = null;
  const paint = kit.painter(() => {
    readPalette();
    const m = calc();
    hud(m);
    if (syncNotes) syncNotes(m);
    TRV.hudFit();
    drawStage(m);
    readings2(m);
    drawPlots(m);
  }, [stage, $('plot')]);
  // a change of theme (palette attribute, class or style of the root, or the colour scheme) repaints with the new tokens
  new MutationObserver(() => paint()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tr-palette', 'data-theme', 'class', 'style'] });
  if (window.matchMedia) {
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    if (scheme.addEventListener) scheme.addEventListener('change', () => paint());
  }

  /* ---------- the rail ---------- */
  const playBtn = $('playBtn');
  let stopAt = null;
  const rail = () => RAILS[state.scene];
  function settled(v) {
    const back = Math.round(v);
    return abs(v - back) < TINY ? back : v;
  }
  /** The rail label: an exact station, or the rounded value between two stations (never a bare ellipsis). */
  function railLabel(scene, v) {
    const { k, f } = split(v, RAILS[scene].max);
    switch (scene) {
      case 'cuts':
        return f > 0 ? `k ${approx(v, 2)}` : `k = ${k} · ${k ? CUT_NAME[k - 1] : L('整球', 'whole ball')}`;
      case 'atom':
        return f > 0 ? `${CORNER_NAME[k]} → ${CORNER_NAME[k + 1]} ${approx(f * 90, 0)}°` : CORNER_NAME[k];
      case 'assembly':
        return f > 0 ? `λ ${approx(v / 4, 3)}` : `λ = ${fstr(LAMS[k])}`;
      case 'eye':
        return f > 0 ? `h ${approx(lerpAt(HF, { k, f }), 3)}` : `h = ${fstr(HS[k])}`;
      default:
        return f > 0 ? `L ${approx(v, 2)}` : `L = ${k}`;
    }
  }
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.cuts.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: RAILS.cuts.max,
    t: STILL.cuts,
    format: (t) => marks(railLabel(state.scene, settled(t))),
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
  const stationIn = (scene, k) => clamp(Math.round(Number(k)) || 0, 0, RAILS[scene].max);
  const cutChips = kit.chips($('cutChips'), 'cut', (v) => steer('cuts', () => clock.set(stationIn('cuts', v))));
  const rayChips = kit.chips($('rayChips'), 'ray', (v) => steer('atom', () => (state.ray = clamp(Math.round(Number(v)) || 0, 0, RAYS2.length - 1))));
  const legChips = kit.chips($('legChips'), 'leg', (v) => steer('atom', () => clock.set(stationIn('atom', v))));
  const lamChips = kit.chips($('lamChips'), 'lam', (v) => steer('assembly', () => clock.set(stationIn('assembly', v))));
  const hChips = kit.chips($('hChips'), 'hs', (v) => steer('eye', () => clock.set(stationIn('eye', v))));
  const normMode = (mode) => {
    const s = String(mode).toLowerCase();
    if (MODES.includes(s)) return s;
    if (s === '2' || s === 'chain') return 'spindle';
    if (s === '8' || s === 'balls' || s === 'oct') return 'octree';
    return 'quad';
  };
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => {
    steer('nest', () => (state.mode = normMode(v)));
    aim(600);
  });
  const depthChips = kit.chips($('depthChips'), 'depth', (v) => steer('nest', () => clock.set(stationIn('nest', v))));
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
    Object.assign(state, FRESH());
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
      two = (shortNotes() ? n.fig : n.long).map(marks);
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
    if (ev.key === 'Home') clock.set(0);
    else if (ev.key === 'End') clock.set(clock.max);
    else clock.stepBy(ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1);
  };

  /* ---------- the NUM box and the numbers of the drawer: computed once, when the page opens ---------- */
  function benchmarks() {
    return {
      cuts: CUT1.map((c) => ({ k: c.k, copies: c.copies, share: fstr(c.share), images: c.images, ok: c.ok })),
      kappa: KAP1.map(fstr),
      parseval: PROJ1.parseval,
      proj: PROJ1.ok,
      projSum: PROJ1.sum,
      gramE: fstr(GRAM_E),
      excess: fstr(EXCESS),
      area: fstr(AREA8),
      transport: TRANSPORT.map(vecName),
      holonomyDeg: Math.round(HOLONOMY / DEG),
      rays: RAYS2.filter((r) => r.ok && r.proj).length,
      beats: BEATS.filter((b) => b.n > 0 && b.ok).length,
      kSpin: BEATS.map((b) => fstr(b.kSpin)),
      kProj: fstr(K_ROTOR),
      rotImages: ROT_IMG.map(vecName),
      rotOk: ROT_OK,
      hurwitz: HUR_OK,
      hurwitzHasRotor: HUR_HAS_ROTOR,
      bary: BARY_K.map(fstr),
      baryOk: equal(sumQ(BARY_K), ONE) && BARY_K.every((k) => equal(k, Qf(1, 3))),
      rayKernel: { ok: RAYK.ok, pairs: RAYK.pairs, units: RAYK.unitOk, oneR: fstr(RAYK.oneR), hopfR: RAYK.hopfR },
      euler: SEAM3.euler,
      d1d2: SEAM3.d1d2,
      allZero: SEAM3.allZero,
      seamN: SEAM3.seamN,
      unitCoef: SEAM3.unitCoef,
      innerYang: SEAM3.innerYang,
      innerYin: SEAM3.innerYin,
      anti: SEAM3.anti,
      loop: SEAM3.loop.map((v) => VNAME[v]),
      closed: SEAM3.closed,
      turns: SEAM3.turns.map((t) => (t < 0 ? '−' : '') + abs(t)),
      turnSum: SEAM3.turnSum,
      halfTurn: SEAM3.rotOk,
      loopSum: String(SEAM3.loopSum),
      absorb: ABSORB,
      coch: COCH,
      orbitals: { full: ORB.full.map(fstr), deleted: ORB.deleted.map(fstr), sum: fstr(ORB.delSum), dz2: ORB.dz2.map(fstr) },
      haar: HAAR.map((h) => fstr(h.E)),
      haarDims: HAAR.map((h) => fstr(h.dim)),
      eye: EYE4.map((e) => ({ h: fstr(e.h), r: fstr(e.r), onSphere: e.onSphere, gapEyes: fstr(e.gapEyes), toCentre: fstr(e.toCentre), corners: e.corners, yang: fstr(e.yang) })),
      tangent: { rim: fstr(TANGENT.rim), centres: fstr(TANGENT.centres) },
      ring: { n: RING.length, onRing: RING.filter((r) => r.onRing).length, ks: RING.filter((r) => r.ks).length, onPlane: RING.filter((r) => r.onPlane).map((r) => fstr(r.x)) },
      quad: QUAD_STATS.map((q) => ({ count: q.count, total: q.total, dev: q.dev, gmin: fstr(q.gmin), gmax: fstr(q.gmax), nonneg: q.nonneg, gsum: fstr(q.gsum) })),
      split: { central: fstr(SPLIT1.central), centralK: fstr(SPLIT1.centralK), edgesK: SPLIT1.edgesK, corners: SPLIT1.corners.map(fstr), cornersHalf: SPLIT1.cornersHalf, half: fstr(GRAM_HALF), alpha: SPLIT1.alpha, cosAlpha: SPLIT1.cosAlpha, beta: SPLIT1.beta, betaOk: SPLIT1.betaOk, exCentral: SPLIT1.exCentral, exCorner: SPLIT1.exCorner, identity: SPLIT1.identity, kMid: fstr(SPLIT1.kMid), jet: JET1.map(fstr) },
      spindle: NEST.spindle.map((s) => ({ count: s.count, span: fstr(s.span), total: fstr(s.total), vol: fstr(s.vol), ok: s.ok })),
      octree: NEST.octree.map((s) => ({ count: s.count, radius: fstr(s.radius), total: fstr(s.total), surface: fstr(s.surface), ok: s.ok })),
      eps: fstr(EPS_SELF),
      halt: HALT
    };
  }
  const BENCH = benchmarks();
  const runText = (r) => r.join(' → ');
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    cuts: () => BENCH.cuts.map((c) => `k = ${c.k}: ${c.copies}, ${c.share}`).join(L('；', '; ')),
    parseval: () => `${BENCH.kappa.join(' + ')} ${BENCH.parseval ? '= 1' : '≠ 1'}`,
    proj: () => `${BENCH.proj}/4`,
    gramE: () => `= ${BENCH.gramE}`,
    excess: () => `3/4 − 1/2 = ${BENCH.excess}`,
    transport: () => `${BENCH.transport.join(' ↦ ')} (+${BENCH.holonomyDeg}°)`,
    beats: () => `${BENCH.beats}/6`,
    hurwitz: () => `${BENCH.hurwitz}/12`,
    euler: () => `6 − 12 + 8 = ${BENCH.euler}`,
    boundary: () => L(`∂(全球) ${BENCH.allZero ? '= 0' : '≠ 0'}，∂(阳) 落在 ${BENCH.seamN} 条弧上`, `∂(sphere) ${BENCH.allZero ? '= 0' : '≠ 0'}, ∂(Yang) on ${BENCH.seamN} arcs`),
    turns: () => `${SEAM3.turns.map((t) => (t > 0 ? '+1/4' : t < 0 ? '−1/4' : '0')).join(', ')} → ${BENCH.turnSum}`,
    absorb: () => `${BENCH.absorb.ok}/${BENCH.absorb.pairs}`,
    tangent: () => `1/2 + 1/2 = ${BENCH.tangent.rim}, 2 · 1/2 = ${BENCH.tangent.centres}; r² + h² = 1/4 ${BENCH.eye.filter((e) => e.onSphere).length}/4`,
    ring: () => `${BENCH.ring.onRing}/${BENCH.ring.n}`,
    halves: () => BENCH.eye.map((e) => e.yang).join(', '),
    nest: () => `${BENCH.quad.map((q) => q.count).join(', ')} · ${BENCH.spindle.map((s) => s.total).join(', ')} · ${BENCH.octree.map((s) => s.total).join(', ')}`,
    split: () => `(3α − 1/2) + 3(1/4 − α) ≈ ${fix(BENCH.split.exCentral + 3 * BENCH.split.exCorner, 6)}`,
    halt: () => runText(BENCH.halt.states)
  };
  /** The text of the NUM box. */
  function numText(say) {
    const B = BENCH,
      list = (xs) => xs.join(say('、', ', ')),
      C = B.coch,
      sp = B.split;
    return say(
      `打开页面时由脚本用整数与分数现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。卡 1：k = 0、1、2、3 刀之后 (3, 4, 12)/13 的符号副本依次为 ${list(B.cuts.map((c) => c.copies))} 个，保留体积 ${list(B.cuts.map((c) => c.share))}，每一步留下的副本都只有一个读数点 ${B.cuts.filter((c) => c.ok).length}/4；κ = (${B.kappa.join(', ')})，和 ${B.parseval ? '= 1' : '≠ 1'}；三个坐标投影与射线投影 p pᵀ/169 满足 P² = P、(I − P)² = I − P、P(I − P) = (I − P)P = 0、P + (I − P) = I 的有 ${B.proj}/4，三个坐标投影之和 ${B.projSum ? '= I' : '≠ I'}。卡 2：detGram3(e₁, e₂, e₃) = ${B.gramE}，超额 ${B.excess} 圈，占球面 ${B.area}；e₂ 沿 e₁ → e₂ → e₃ → e₁ 平移依次为 ${B.transport.join('、')}，转角 +${B.holonomyDeg}°；六条射线的读数之和为 1、射线投影满足上述恒等式 ${B.rays}/6；r = (1, 1, 1, 1)/2 的 r¹ 到 r⁶ 与 SixBeatOrbit 所列相符 ${B.beats}/6，kappa_spin(1, rⁿ)（n = 0 到 6）依次为 ${list(B.kSpin)}，κ(1, r) = ${B.kProj}；r e<sub>i</sub> r̄/4 把 e₁、e₂、e₃ 送到 ${list(B.rotImages)}；十二个赫尔维茨代表的范数平方是 4 的有 ${B.hurwitz}/12，其中${B.hurwitzHasRotor ? '有' : '没有'} (1, 1, 1, 1)；κ(e<sub>i</sub>, [0:1:1:1]) = ${list(B.bary)}；rayKernel 与 (1 + ⟨hopf x, hopf y⟩)/2 在 ${B.rayKernel.units} 个有理单位四元数的 ${B.rayKernel.pairs} 对上相等 ${B.rayKernel.ok}/${B.rayKernel.pairs}，rayKernel(1, r) = ${B.rayKernel.oneR}，hopf(r) = (${B.rayKernel.hopfR.join(', ')})。卡 3：八面体 V − E + F = ${B.euler}；∂₁∂₂ = 0 ${B.d1d2}/8，八个面之和的边界${B.allZero ? '为 0' : '不为 0'}，阳四面之和的边界落在 ${B.seamN} 条弧上${B.unitCoef ? '（系数 ±1）' : ''}，阳的内边 ${B.innerYang} 条、阴的内边 ${B.innerYin} 条，∂(阳) = −∂(阴) ${B.anti ? '成立' : '不成立'}；缝依次经过 ${B.loop.join(' → ')}${B.closed ? ' 回到 +x' : ''}，各点的拐角（单位 1/4 圈）${B.turns.join(', ')}，和为 ${B.turnSum}；绕 z 轴转半圈把阳四胞换成阴四胞 ${B.halfTurn}/4；12 对相邻原胞中 c x c 是镜像邻胞、再镜像回到 x、triad(x, c, c) 与 triad(c, c, x) 都与 x 射线等价 ${B.absorb.ok}/${B.absorb.pairs}；0 上链沿缝走一圈的边差之和为 ${B.loopSum}；六点上 d₁(d₀f) 在 ${C.triples} 个三元组上非零 ${C.d1d0} 处，d₂(d₁e) 在 ${C.quads} 个四元组上非零 ${C.d2d1} 处，以 base = +x 的锥还原 F 时不符 ${C.coneBad} 处，改动一面后 d₂ 非零 ${C.broken} 处；满壳层 d 轨道 fullShell(x, y, z) = ${list(B.orbitals.full)}，删去 d<sub>x²−y²</sub> 后 ${list(B.orbitals.deleted)}，和为 ${B.orbitals.sum}；χ₀ 到 χ₅ 的哈尔期望 ${list(B.haar)}（维数 ${list(B.haarDims)}）。卡 4：截面 h = ${list(B.eye.map((e) => e.h))} 截两颗鱼眼球得半径 r = ${list(B.eye.map((e) => e.r))} 的圆，r² + h² = 1/4 成立 ${B.eye.filter((e) => e.onSphere).length}/4，两圆间隙 ${list(B.eye.map((e) => e.gapEyes))}，核环刺点到圆心 ${list(B.eye.map((e) => e.toCentre))}，分界线的拐角 ${list(B.eye.map((e) => e.corners))}，阳半边占截面 ${list(B.eye.map((e) => e.yang))}；h = 0 时球心距原点 1/2 加半径 1/2 = ${B.tangent.rim}、两球心距 = 2 · 1/2 = ${B.tangent.centres}；核环的 ${B.ring.n} 个有理点上 x² + z² = 1/4 成立 ${B.ring.onRing}/${B.ring.n}、κ + spread = 1 成立 ${B.ring.ks}/${B.ring.n}，落在 z = 0 上的只有 x = ${list(B.ring.onPlane)}。卡 5：整数射线四分在 L = 0、1、2、3 有 ${list(B.quad.map((q) => q.count))} 块，超额之和与 1/4 圈的最大偏差 ${sci(Math.max(...B.quad.map((q) => q.dev)))}（浮点），detGram3 在各层 ≥ 0 的有 ${list(B.quad.map((q) => q.nonneg + '/' + q.count))}；L = 1 的中心胞 detGram3 = ${sp.central}${sp.edgesK ? '、三边 κ = ' + sp.centralK : ''}，三个角胞 detGram3 = ${list(sp.corners)}${sp.cornersHalf ? '，与 detGram3(1, pHalf, qHalf) = ' + sp.half + ' 相同（四个坐标右移一位）' : ''}；detGram3 之和 ${B.quad[1].gsum} ≠ 1，它不是面积；α ≈ ${fix(sp.alpha, 6)}，cos 2πα ≈ ${fix(sp.cosAlpha, 6)}，角胞在中点处的角${sp.betaOk ? '等于 (1/2 − α)/2' : ''} ≈ ${fix(sp.beta, 6)}，中心胞超额 ≈ ${fix(sp.exCentral, 6)}、角胞超额 ≈ ${fix(sp.exCorner, 6)}${sp.identity ? '，分别等于 3α − 1/2 与 1/4 − α' : ''}；κ(e₁, m₁₂) = ${sp.kMid}，是 kappaJetAt(1) = ⟨${sp.jet.join(', ')}⟩ 的常数项；纺锤链跨度之和 ${list(B.spindle.map((s) => s.total))}，体积之和（以 L = 0 的纺锤为 1）${list(B.spindle.map((s) => s.vol))}；八叉子球 ${list(B.octree.map((s) => s.count))} 个，体积之和 ${list(B.octree.map((s) => s.total))}、表面积之和 ${list(B.octree.map((s) => s.surface))}（以外球为 1）；FRACTRAN [2/3] 从 27 走 ${runText(B.halt.states)}${B.halt.halted ? '，8 处没有规则可用' : ''}，再走 1 到 5 步仍是 ${B.halt.haltsAt}（${B.halt.stable}/5），L = 3 的半径 1/8 等于 ε<sub>self</sub> = ${B.eps}。数值演示，不是证明。`,
      `Computed in integers and fractions by the script when the page opens, single instances of the theorems and literature results above; it does not check their hypotheses. Card 1: after k = 0, 1, 2 and 3 cuts the sign copies of (3, 4, 12)/13 number ${list(B.cuts.map((c) => c.copies))}, the kept volume is ${list(B.cuts.map((c) => c.share))}, and the copies left have a single reading point at ${B.cuts.filter((c) => c.ok).length}/4 steps; κ = (${B.kappa.join(', ')}) with sum ${B.parseval ? '= 1' : '≠ 1'}; the three coordinate projections and the ray projection p pᵀ/169 satisfy P² = P, (I − P)² = I − P, P(I − P) = (I − P)P = 0 and P + (I − P) = I at ${B.proj}/4, and the three coordinate projections add up ${B.projSum ? 'to I' : 'to something else than I'}. Card 2: detGram3(e₁, e₂, e₃) = ${B.gramE}, excess ${B.excess} turn, ${B.area} of the sphere; e₂ transported along e₁ → e₂ → e₃ → e₁ becomes ${B.transport.join(', ')} in turn, a turn of +${B.holonomyDeg}°; the readings of the six rays add up to 1 and the ray projections satisfy the identities above at ${B.rays}/6; r¹ to r⁶ of r = (1, 1, 1, 1)/2 match SixBeatOrbit at ${B.beats}/6, kappa_spin(1, rⁿ) for n = 0 to 6 is ${list(B.kSpin)}, and κ(1, r) = ${B.kProj}; r e<sub>i</sub> r̄/4 sends e₁, e₂ and e₃ to ${list(B.rotImages)}; ${B.hurwitz}/12 Hurwitz representatives have squared norm 4, (1, 1, 1, 1) ${B.hurwitzHasRotor ? 'among them' : 'not among them'}; κ(e<sub>i</sub>, [0:1:1:1]) = ${list(B.bary)}; rayKernel equals (1 + ⟨hopf x, hopf y⟩)/2 on ${B.rayKernel.ok}/${B.rayKernel.pairs} pairs of ${B.rayKernel.units} rational unit quaternions, rayKernel(1, r) = ${B.rayKernel.oneR} and hopf(r) = (${B.rayKernel.hopfR.join(', ')}). Card 3: the octahedron has V − E + F = ${B.euler}; ∂₁∂₂ = 0 at ${B.d1d2}/8 faces, the boundary of all eight faces is ${B.allZero ? '0' : 'not 0'}, the boundary of the four Yang faces lies on ${B.seamN} arcs${B.unitCoef ? ' (coefficients ±1)' : ''}, with ${B.innerYang} Yang and ${B.innerYin} Yin inner edges, and ∂(Yang) = −∂(Yin) ${B.anti ? 'holds' : 'fails'}; the seam runs ${B.loop.join(' → ')}${B.closed ? ' and back to +x' : ''}, turning at its points by ${B.turns.join(', ')} quarter turns, which add up to ${B.turnSum}; a half-turn about z carries the Yang cells onto the Yin cells at ${B.halfTurn}/4; for ${B.absorb.ok}/${B.absorb.pairs} pairs of neighbouring cells c x c is the mirror cell, mirroring again gives x back, and triad(x, c, c) and triad(c, c, x) are ray equivalent to x; the edge differences of a 0-cochain once round the seam add up to ${B.loopSum}; on the six points d₁(d₀f) is nonzero on ${C.d1d0} of ${C.triples} triples and d₂(d₁e) on ${C.d2d1} of ${C.quads} quadruples, the cone from base = +x rebuilds F with ${C.coneBad} failures, and after one face is changed d₂ is nonzero on ${C.broken} quadruples; the full d shell has fullShell(x, y, z) = ${list(B.orbitals.full)}, with d<sub>x²−y²</sub> deleted ${list(B.orbitals.deleted)}, adding up to ${B.orbitals.sum}; the Haar expectations of χ₀ to χ₅ are ${list(B.haar)} (dimensions ${list(B.haarDims)}). Card 4: the slices h = ${list(B.eye.map((e) => e.h))} cut the eye balls in circles of radius r = ${list(B.eye.map((e) => e.r))}, with r² + h² = 1/4 at ${B.eye.filter((e) => e.onSphere).length}/4, the circles ${list(B.eye.map((e) => e.gapEyes))} apart, the piercing points of the core ring ${list(B.eye.map((e) => e.toCentre))} from the centres, the dividing curve with ${list(B.eye.map((e) => e.corners))} corners and the Yang half covering ${list(B.eye.map((e) => e.yang))} of the slice; at h = 0 the distance 1/2 of a centre from the origin plus the radius 1/2 is ${B.tangent.rim} and the centres are 2 · 1/2 = ${B.tangent.centres} apart; on the ${B.ring.n} rational points of the core ring x² + z² = 1/4 holds at ${B.ring.onRing}/${B.ring.n} and κ + spread = 1 at ${B.ring.ks}/${B.ring.n}, and the only ones on z = 0 have x = ${list(B.ring.onPlane)}. Card 5: the integer-ray quadtree has ${list(B.quad.map((q) => q.count))} cells at L = 0, 1, 2 and 3, the excesses differ from 1/4 turn by at most ${sci(Math.max(...B.quad.map((q) => q.dev)))} (floating point), and detGram3 ≥ 0 at ${list(B.quad.map((q) => q.nonneg + '/' + q.count))} cells by level; at L = 1 the central cell has detGram3 = ${sp.central}${sp.edgesK ? ' and κ = ' + sp.centralK + ' on its edges' : ''}, the three corner cells ${list(sp.corners)}${sp.cornersHalf ? ', the same as detGram3(1, pHalf, qHalf) = ' + sp.half + ' (the four coordinates shifted one place to the right)' : ''}; the detGram3 add up to ${B.quad[1].gsum} ≠ 1, so detGram3 is not an area; α ≈ ${fix(sp.alpha, 6)}, cos 2πα ≈ ${fix(sp.cosAlpha, 6)}, the angle of a corner cell at a midpoint${sp.betaOk ? ' equals (1/2 − α)/2' : ' is'} ≈ ${fix(sp.beta, 6)}, the central excess ≈ ${fix(sp.exCentral, 6)} and a corner excess ≈ ${fix(sp.exCorner, 6)}${sp.identity ? ', equal to 3α − 1/2 and 1/4 − α' : ''}; κ(e₁, m₁₂) = ${sp.kMid} is the constant term of kappaJetAt(1) = ⟨${sp.jet.join(', ')}⟩; the spans of the spindle chain add up to ${list(B.spindle.map((s) => s.total))} and their volumes to ${list(B.spindle.map((s) => s.vol))} (the L = 0 spindle taken as 1); the octree has ${list(B.octree.map((s) => s.count))} sub-balls with volumes adding up to ${list(B.octree.map((s) => s.total))} and surfaces to ${list(B.octree.map((s) => s.surface))} (the outer ball taken as 1); FRACTRAN [2/3] from 27 runs ${runText(B.halt.states)}${B.halt.halted ? ', no rule applies at 8' : ''}, and 1 to 5 further steps still give ${B.halt.haltsAt} (${B.halt.stable}/5); the radius 1/8 at L = 3 equals ε<sub>self</sub> = ${B.eps}. A numerical illustration, not a proof.`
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
      c = m.cuts,
      a = m.atom,
      s = m.assembly,
      e = m.eye,
      n = m.nest;
    return plain({
      preset: cards.current || null,
      scene: state.scene,
      at: state.at,
      lens: state.lens ? 'taiji' : 'omega',
      lang: TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh',
      camera: { ...sc.cam, view: state.cam },
      palette: { ...P },
      regime: regimeOf(m),
      cuts: { k: c.k, moving: c.f > 0, share: c.share, exact: c.st ? { copies: c.st.copies, share: fstr(c.st.share) } : null, alive: SIGNS.filter((x) => keptAfter(x, c.k)).map(sgnKey), kappa: KAP1.map(fstr) },
      atom: { k: a.k, moving: a.f > 0, ray: { label: a.ray.label, kappa: a.ray.kap.map(fstr), sum: fstr(a.ray.sum), inside: a.ray.inside }, point: a.tr.P, vector: a.tr.V, vectorName: a.f ? null : vecName(TRANSPORT[a.k]), rotorAngle: a.phi, rotorBeat: a.v },
      assembly: { k: s.k, moving: s.f > 0, lambda: s.lam, exact: s.exact ? fstr(s.exact) : null, gap: GAP3 * (1 - ease(s.lam)), seamArcs: SEAM3.seamN, inner: [SEAM3.innerYang, SEAM3.innerYin] },
      eye: { k: e.k, moving: e.f > 0, h: e.h, r: e.r, gapEyes: e.gapEyes, toCentre: e.toCentre, corners: e.corners, pierce: [[e.r, 0, e.h], [-e.r, 0, e.h]], exact: e.st ? { h: fstr(e.st.h), r: fstr(e.st.r), gapEyes: fstr(e.st.gapEyes), toCentre: fstr(e.st.toCentre), yang: fstr(e.st.yang) } : null },
      nest: { k: n.k, moving: n.f > 0, mode: n.mode, depth: n.v, count: n.mode === 'quad' ? 4 ** n.k : n.mode === 'spindle' ? 2 ** n.k : 8 ** n.k },
      layers: layers(),
      clock: clock.t,
      max: clock.max,
      playing: clock.playing,
      t: clock.t,
      blending: !!(state.from && state.blend < 1),
      hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
    });
  };
  /** The note of the present scene at the rail value t, without changing the state: the long and the short form. */
  const noteAt = (t) => {
    const v = clamp(Number(t) || 0, 0, RAILS[state.scene].max),
      nn = noteOf(compute({ ...state, at: { ...state.at, [state.scene]: v } }));
    return { scene: state.scene, t: v, long: { zh: nn.long[0], en: nn.long[1] }, fig: { zh: nn.fig[0], en: nn.fig[1] } };
  };
  const after = (fn) => (...args) => {
    fn(...args);
    paint.now();
    return snapshot();
  };
  /* state() gives the whole snapshot; state.t, state.playing, state.scene … read one live field of it */
  const stateFn = () => snapshot();
  for (const key of Object.keys(snapshot())) Object.defineProperty(stateFn, key, { get: () => snapshot()[key], enumerable: true });
  window.OCTANT_TAIJI_DEBUG = Object.freeze({
    state: stateFn,
    snapshot,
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
    setLens: after((on) => setLens(on && on !== 'omega' ? 1 : 0)),
    setCam: after((name) => {
      state.cam = CAMI[name] == null ? 'panorama' : name;
      camChips.set(state.cam, true);
      aim(0);
    }),
    setStation: after((k) => steer(state.scene, () => clock.set(stationIn(state.scene, k)))),
    setRail: after((v) => steer(state.scene, () => clock.set(clamp(Number(v) || 0, 0, RAILS[state.scene].max)))),
    setRay: after((k) => steer('atom', () => (state.ray = clamp(Math.round(Number(k)) || 0, 0, RAYS2.length - 1)))),
    setMode: after((mode) => {
      steer('nest', () => (state.mode = normMode(mode)));
      aim(0);
    }),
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
    clock.set(STILL.cuts);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
