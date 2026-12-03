/* OMEGA//TAIJI-KLEIN · 五重欧氏投影脱魅、双莫比乌斯缝合太极克莱因瓶、喉道尺度回流与 720° 旋量闭环 · five Euclidean shadows
   unmasked, the twin-Möbius Taiji Klein bottle, throat scale reflux and the 720° spinor loop (Chapter 30, §30.8)
   World (kit.solid): z up. Five pictures of one projective object without inside or outside:
     shadows  the projective plane [0:x:y:z] drawn by Steiner's map f(p) = (yz, xz, xy) (violet, one colour on both faces),
              a glass ball where the cyan p and the magenta −p land on the same ink point f(p), and five ink screens around
              it with the drawing of each Euclidean shadow in its own (u, v) plane: a dot, a cut line, a two-sided patch, a
              disc with an inside and an outside, nested circles;
     sewing   the yang band ℳ₊ (cyan) and the yin band ℳ₋ (magenta), the two halves of a Klein immersion that are Möbius
              bands, sewn by λ along their common boundary circle S¹ (violet); each band has one colour on both faces, so
              no seam is painted where the band meets its own back; the walker, an ink bead at the foot of its ink normal,
              runs φ along the core of ℳ₊ and is back at the start after 360° with the normal reversed; ink arrows are
              the field ∂/∂u;
     reflux   nested shells (far halves) whose equators slide onto the funnel of the isotropic Schwarzschild slice as λ
              grows; shells k and 1/k meet the same areal radius on the two sheets, joined at the violet throat ring;
     octant   the octant ℰ_{1/8} and its antipodal twin turned by a rotor path about the ink axis; a violet Möbius band
              round the axis carries the spinor: its bead, coloured by the sign of cos(θ/2) like the "spinor ±1" tag
              (cyan +, magenta −, ink at 0), is on the other edge after 360° and back after 720°;
     lift     the bottle immersion (violet) with its double curve (ink), and in a glass magnifier the wall sheet (cyan)
              and the neck sheet (magenta) near that curve, lifted apart along the ink w axis by λ·w with w = sin 2u.
   Fractions are pairs of big integers [p, q], q > 0; a number is printed after "=" only when the printed digits are the
   value and after "≈" when they round it. A rail value between two stations is a real state of its own: its numbers are
   computed in floating point and printed after "≈". Colours are read from the CSS tokens at every frame; amber stays with
   the HTML handle and the active controls (no mark on the canvas is amber; on a still a neutral ink ring stands in for
   the hidden handle); red stays in the OPEN boxes.
   Probe: window.TAIJI_KLEIN_DEBUG. */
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
  const unit = (a) => scale(a, 1 / (norm(a) || 1));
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

  /* ---------- colours: the CSS tokens, read afresh at every frame ---------- */
  const TOKENS = { ink: 'ink', dim: 'dim', cyan: 'cyan', magenta: 'magenta', violet: 'violet', sigma: 'sigma', stage: 'stage', lineHot: 'line-hot' };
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
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const equal = (a, b) => cmp(a, b) === 0;
  const isZero = (a) => a[0] === 0n;
  const Qf = (p, q) => frac(BigInt(p), BigInt(q));
  /** A fraction as a double. */
  const fval = ([p, q]) => Number(p) / Number(q);
  const fstr = ([p, q]) => String(p).replace('-', '−') + (q === 1n ? '' : '/' + q);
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
  const SUPS = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /** A whole number as a superscript. */
  const sup = (n) => [...String(n)].map((c) => SUPS[c]).join('');
  const bigAbs = (x) => (x < 0n ? -x : x);
  const gcdBig = (a, b) => {
    [a, b] = [bigAbs(a), bigAbs(b)];
    while (b) [a, b] = [b, a % b];
    return a;
  };
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;

  /* ---------- integer quaternions (w, x, y, z) and the normalized readings of the Lean modules ---------- */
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
  const qneg = (a) => a.map((x) => -x);
  const qeq = (a, b) => a.every((x, i) => x === b[i]);
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(TWO, barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  const qpow = (q, n) => range(n).reduce((s) => qmul(s, q), qv(1, 0, 0, 0));
  const Q_ONE = qv(1, 0, 0, 0),
    Q_I = qv(0, 1, 0, 0),
    P_HALF = qv(1, 1, 0, 0),
    Q_HALF = qv(1, 0, 1, 0);
  const GRAM_ORTHO = detGram3(Q_ONE, P_HALF, Q_HALF);
  const qstr = (q) => `(${q.map((x) => String(x).replace('-', '−')).join(', ')})`;
  /** The projective class [w:x:y:z] of a nonzero integer quaternion: divided by the gcd, first nonzero entry positive. */
  function projOf(q) {
    const g = q.reduce((s, x) => gcdBig(s, x), 0n) || 1n,
      r = q.map((x) => x / g),
      lead = r.find((x) => x !== 0n),
      s = lead < 0n ? -1n : 1n;
    return r.map((x) => x * s);
  }
  const projStr = (q) => `[${projOf(q).map((x) => String(x).replace('-', '−')).join(':')}]`;
  /** 𝒥(q) = q̄ i, and the other order i q̄ for comparison. */
  const Jmap = (q) => qmul(qconj(q), Q_I);
  const Jother = (q) => qmul(Q_I, qconj(q));
  /** The determinant of a 4 × 4 integer matrix (rows), by cofactors. */
  function det4(M) {
    const det3 = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    return [0, 1, 2, 3].reduce((s, j) => {
      const minor = M.slice(1).map((r) => r.filter((_, c) => c !== j));
      const term = M[0][j] * det3(minor);
      return j % 2 ? s - term : s + term;
    }, 0n);
  }

  /* ---------- second-order jets ℚ[η]/(η³) ---------- */
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  const jadd = (a, b) => a.map((x, i) => plus(x, b[i]));
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const jeq = (a, b) => a.every((x, i) => equal(x, b[i]));
  /** kappaJetAt(x): the inverse of 1 + (x + η)² = ⟨1 + x², 2x, 1⟩. */
  const kappaJetAt = (x) => jinv([plus(ONE, sq(x)), times(TWO, x), ONE]);
  const tuple = (t) => `⟨${t.map(fstr).join(', ')}⟩`;
  const JET1 = kappaJetAt(ONE);
  /* the fidelity to the throat near k = 1: f(1 + η) = 1/2 + (1 + η)·κ(1 + η) */
  const THROAT_JET = jadd([HALF, ZERO, ZERO], jmul([ONE, ONE, ZERO], JET1));

  /* ---------- ℚ(√2): numbers a + b√2 as pairs of fractions, and ℚ(√2)[i] ---------- */
  const r2 = (a, b = ZERO) => [a, b];
  const r2mul = ([a, b], [c, d]) => [plus(times(a, c), times(TWO, times(b, d))), plus(times(a, d), times(b, c))];
  const r2add = ([a, b], [c, d]) => [plus(a, c), plus(b, d)];
  const r2neg = ([a, b]) => [neg(a), neg(b)];
  const r2eq = (x, y) => equal(x[0], y[0]) && equal(x[1], y[1]);
  const r2val = ([a, b]) => fval(a) + fval(b) * Math.SQRT2;
  const lcm = (a, b) => (a / gcdBig(a, b)) * b;
  /** a + b√2 as text: 1, −√2/2, (2 + √2)/4. */
  function r2str([a, b]) {
    const root = (p) => (p === 1n ? '√2' : p === -1n ? '−√2' : String(p).replace('-', '−') + '√2');
    if (isZero(b)) return fstr(a);
    if (isZero(a)) return root(b[0]) + (b[1] === 1n ? '' : '/' + b[1]);
    const D = lcm(a[1], b[1]),
      A = (a[0] * D) / a[1],
      B = (b[0] * D) / b[1],
      body = `${String(A).replace('-', '−')} ${B < 0n ? '−' : '+'} ${bigAbs(B) === 1n ? '' : bigAbs(B)}√2`;
    return D === 1n ? body : `(${body})/${D}`;
  }
  const cmul2 = ([x1, y1], [x2, y2]) => [r2add(r2mul(x1, x2), r2neg(r2mul(y1, y2))), r2add(r2mul(x1, y2), r2mul(y1, x2))];
  const S2H = r2(ZERO, HALF);
  const U90 = [S2H, S2H];
  const U90_N2 = r2add(r2mul(S2H, S2H), r2mul(S2H, S2H));
  const u90pow = (n) => range(n).reduce((s) => cmul2(s, U90), [r2(ONE), r2(ZERO)]);

  /* ---------- card 1: five shadows of one projective point ---------- */
  /** Five rational points p = (a, b, c)/d of the unit sphere, one per station. */
  const PYTH = [
    [1, 2, 2, 3],
    [2, 3, 6, 7],
    [1, 4, 8, 9],
    [2, 6, 9, 11],
    [6, 6, 7, 11]
  ];
  /** Steiner's map f(p) = (yz, xz, xy): f(−p) = f(p). */
  const steinerQ = ([a, b, c, d]) => {
    const dd = BigInt(d * d);
    return [frac(BigInt(b * c), dd), frac(BigInt(a * c), dd), frac(BigInt(a * b), dd)];
  };
  const STEINER = PYTH.map((p) => {
    const img = steinerQ(p),
      opp = steinerQ([-p[0], -p[1], -p[2], p[3]]);
    return { p, img, ok: img.every((x, i) => equal(x, opp[i])) && p[0] ** 2 + p[1] ** 2 + p[2] ** 2 === p[3] ** 2 };
  });
  /* the octahedron: vertex 2i is +eᵢ, 2i + 1 is −eᵢ; the antipode flips the last bit; faces are the eight sign triples */
  const OCT_FACES = [];
  for (const sx of [0, 1]) for (const sy of [0, 1]) for (const sz of [0, 1]) OCT_FACES.push([sx, 2 + sy, 4 + sz]);
  const antipode = (v) => v ^ 1;
  const ekey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  /** Faces, edges and vertices of a surface given by its faces, modulo an involution σ of the vertices (or none). */
  function quotient(faces, sigma) {
    const vKey = (v) => String(sigma ? Math.min(v, sigma(v)) : v);
    const eKeyQ = (a, b) => (sigma ? [ekey(a, b), ekey(sigma(a), sigma(b))].sort()[0] : ekey(a, b));
    const fKeyQ = (f) => {
      const own = [...f].sort((x, y) => x - y).join(',');
      return sigma ? [own, f.map(sigma).sort((x, y) => x - y).join(',')].sort()[0] : own;
    };
    const V = new Set(),
      E = new Set(),
      F = new Set();
    for (const f of faces) {
      F.add(fKeyQ(f));
      f.forEach((v, i) => {
        V.add(vKey(v));
        E.add(eKeyQ(v, f[(i + 1) % f.length]));
      });
    }
    return { V: V.size, E: E.size, F: F.size, chi: V.size - E.size + F.size, eKeyQ, fKeyQ };
  }
  /** The regions a cycle (a set of edges) leaves: components of faces across the edges not on the cycle. */
  function regions(faces, sigma, cycle) {
    const Q = quotient(faces, sigma),
      cut = new Set(cycle.map(([a, b]) => Q.eKeyQ(a, b))),
      fk = faces.map((f) => Q.fKeyQ(f)),
      uniq = [...new Set(fk)],
      byEdge = new Map();
    faces.forEach((f, i) =>
      f.forEach((v, j) => {
        const e = Q.eKeyQ(v, f[(j + 1) % f.length]);
        if (cut.has(e)) return;
        if (!byEdge.has(e)) byEdge.set(e, new Set());
        byEdge.get(e).add(fk[i]);
      })
    );
    const parent = new Map(uniq.map((k) => [k, k])),
      find = (k) => (parent.get(k) === k ? k : find(parent.get(k)));
    for (const set of byEdge.values()) {
      const list = [...set];
      for (let i = 1; i < list.length; i++) parent.set(find(list[i]), find(list[0]));
    }
    const groups = new Map();
    for (const k of uniq) {
      const r = find(k);
      groups.set(r, (groups.get(r) || 0) + 1);
    }
    /* each region taken as a closed surface piece: its own vertices, edges and faces */
    const sides = [...groups.keys()].map((root) => {
      const own = faces.filter((f, i) => find(fk[i]) === root);
      const q = quotient(own, sigma);
      return { faces: q.F, chi: q.chi };
    });
    return { count: groups.size, sides };
  }
  const EQUATOR = [
    [0, 2],
    [2, 1],
    [1, 3],
    [3, 0]
  ];
  const SPHERE = { ...quotient(OCT_FACES), split: regions(OCT_FACES, null, EQUATOR) };
  const RP2 = { ...quotient(OCT_FACES, antipode), split: regions(OCT_FACES, antipode, EQUATOR) };
  /** The orientation cochain of the hemi-octahedron: 1 on a shared edge that two faces run the same way. */
  const RP2_ORIENT = (() => {
    /* an edge of ℝP² is an antipodal pair of octahedron edges; a face runs it forwards when it runs the representative
       pair (p, q) as p → q or as σp → σq */
    const orbit = (a, b) => [ekey(a, b), ekey(antipode(a), antipode(b))].sort()[0],
      // representatives: the four faces with +z, each run counter-clockwise seen from outside
      reps = OCT_FACES.filter((f) => f[2] === 4).map((f) => {
        const [x, y, z] = f,
          sx = x === 0 ? 1 : -1,
          sy = y === 2 ? 1 : -1;
        return sx * sy > 0 ? [x, y, z] : [y, x, z];
      }),
      runs = new Map();
    reps.forEach((f, fi) =>
      f.forEach((a, j) => {
        const b = f[(j + 1) % 3],
          k = orbit(a, b),
          [p, q] = k.split('-').map(Number),
          forward = (a === p && b === q) || (antipode(a) === p && antipode(b) === q);
        if (!runs.has(k)) runs.set(k, []);
        runs.get(k).push({ fi, dir: forward ? 1 : -1 });
      })
    );
    const t = [];
    for (const list of runs.values()) if (list.length === 2) t.push({ f: list[0].fi, g: list[1].fi, t: list[0].dir === list[1].dir ? 1 : 0 });
    /* try a global orientation s with s(f) + s(g) = t (mod 2) on every shared edge */
    const s = new Array(reps.length).fill(null);
    s[0] = 0;
    let ok = true;
    for (let round = 0; round < 8; round++)
      for (const e of t) {
        if (s[e.f] != null && s[e.g] == null) s[e.g] = (s[e.f] + e.t) % 2;
        else if (s[e.g] != null && s[e.f] == null) s[e.f] = (s[e.g] + e.t) % 2;
        else if (s[e.f] != null && s[e.g] != null && (s[e.f] + s[e.g]) % 2 !== e.t) ok = false;
      }
    return { shared: t.length, flips: t.filter((e) => e.t).length, orientable: ok };
  })();
  const SCALE_P = 1,
    SCALE_Q = 2;
  const kapPQ = (p, q) => frac(BigInt(q * q), BigInt(p * p + q * q));
  const SCALES = [1, 2, 3, 4].map((k) => ({ k, kap: kapPQ(SCALE_P * k, SCALE_Q * k), ok: equal(kapPQ(SCALE_P * k, SCALE_Q * k), kapPQ(SCALE_P, SCALE_Q)) }));
  /** The point at infinity [3:0] of the projective circle (the two ends of the cut line). */
  const CLOSURE = (() => {
    const p = 3n,
      q = 0n,
      n = p * p + q * q;
    return { kappa: frac(q * q, n), spread: frac(p * p, n), x: frac(q * q - p * p, n), y: frac(2n * p * q, n) };
  })();
  /** κ(q, −q) and the signed reading (1 + ⟨q̂, −q̂⟩)/2 of the point q = (1, 2, 2, 4). */
  const POINT = (() => {
    const q = qv(1, 2, 2, 4),
      m = qneg(q);
    return { q, kap: kapQ(q, m), signed: frac(qn2(q) + qdot(q, m), 2n * qn2(q)) };
  })();
  const SHADOW_PIECES = [1, 2, 2, 2, 4];
  /** What each station keeps, as exact text in both languages. */
  const SHADOW_FACT = [
    (say) => say(`q = ${qstr(POINT.q)} 与 −q：κ(q, −q) = ${fstr(POINT.kap)}，带符号读数 ${fstr(POINT.signed)}`, `q = ${qstr(POINT.q)} and −q: κ(q, −q) = ${fstr(POINT.kap)}, signed reading ${fstr(POINT.signed)}`),
    (say) => say(`断点 [3:0]：κ = ${fstr(CLOSURE.kappa)}，凯莱像 (${fstr(CLOSURE.x)}, ${fstr(CLOSURE.y)})`, `the cut [3:0]: κ = ${fstr(CLOSURE.kappa)}, Cayley image (${fstr(CLOSURE.x)}, ${fstr(CLOSURE.y)})`),
    (say) => say(`ℝP²：V − E + F = ${RP2.V} − ${RP2.E} + ${RP2.F} = ${RP2.chi}，${RP2_ORIENT.orientable ? '可定向' : '只有一面'}`, `ℝP²: V − E + F = ${RP2.V} − ${RP2.E} + ${RP2.F} = ${RP2.chi}, ${RP2_ORIENT.orientable ? 'orientable' : 'one side only'}`),
    (say) => say(`S² 上 ${SPHERE.split.sides.map((x) => x.faces).join(' + ')} 块面、各 χ = ${SPHERE.split.sides.map((x) => x.chi).join('、')}；ℝP² 上 ${RP2.split.count} 块`, `S²: ${SPHERE.split.sides.map((x) => x.faces).join(' + ')} faces, χ = ${SPHERE.split.sides.map((x) => x.chi).join(', ')}; ℝP²: ${RP2.split.count} region`),
    (say) => say(`κ(k·1, k·2) = ${fstr(SCALES[0].kap)}，k = 1、2、3、4 同一条射线`, `κ(k·1, k·2) = ${fstr(SCALES[0].kap)} for k = 1, 2, 3, 4: one ray`)
  ];
  const SHADOW_NAME = [
    [
      ['0D 点', '0D DOT'],
      ['1D 断线', '1D CUT LINE'],
      ['2D 两面片', '2D TWO-SIDED PATCH'],
      ['S² 内 | 外', 'S² INSIDE | OUTSIDE'],
      ['S² ⊂ S² 套娃', 'S² ⊂ S² NESTED']
    ],
    [
      ['孤立粒子', 'ISOLATED PARTICLE'],
      ['断开的时间线', 'CUT TIMELINE'],
      ['两面的墙', 'TWO-FACED WALL'],
      ['内与外', 'INSIDE AND OUTSIDE'],
      ['套娃宇宙', 'NESTED WORLDS']
    ]
  ];
  const STATION_LABEL = ['0D', '1D', '2D', 'S²', 'S² ⊂ S²'];
  const ILLUSION = [
    ['孤立粒子', 'an isolated particle'],
    ['断开的时间线', 'a cut timeline'],
    ['两面的墙', 'a two-faced wall'],
    ['内与外', 'an inside and an outside'],
    ['套娃宇宙', 'nested worlds']
  ];
  const PYTHF = PYTH.map(([a, b, c, d]) => [a / d, b / d, c / d]);

  /* ---------- card 2: the bottle and the figure-8 Klein immersions, and their grid models ---------- */
  /** The bottle immersion (u ∈ [0, π), v ∈ [0, 2π)): B(u + π, v) = B(u, π − v). */
  function bottle(u, v) {
    const c = cs(u),
      s = sn(u),
      cv = cs(v),
      sv = sn(v),
      c2 = c * c,
      c4 = c2 * c2,
      c6 = c4 * c2;
    const x = -(2 / 15) * c * (3 * cv - 30 * s + 90 * c4 * s - 60 * c6 * s + 5 * c * cv * s);
    const y = -(1 / 15) * s * (3 * cv - 3 * c2 * cv - 48 * c4 * cv + 48 * c6 * cv - 60 * s + 5 * c * cv * s - 5 * c2 * c * cv * s - 80 * c4 * c * cv * s + 80 * c6 * c * cv * s);
    const z = (2 / 15) * (3 + 5 * c * s) * sv;
    return [x, y, z];
  }
  const SB = 0.5;
  /** The bottle in the world: upright (its height along z), its mirror plane y = 0. */
  const Bw = (u, v) => {
    const p = bottle(u, v);
    return [SB * (p[0] - 0.15), SB * p[2], SB * (p[1] - 2.1)];
  };
  const R8 = 1.15,
    RHO8 = 0.42;
  /** The figure-8 immersion, 4π-periodic in u: F(u + 2π, v) = F(u, −v). */
  const F8 = (u, v) => {
    const a = sn(v),
      b = sn(2 * v),
      c2 = cs(u / 2),
      s2 = sn(u / 2),
      r = RHO8 * (c2 * a - s2 * b),
      z = RHO8 * (s2 * a + c2 * b);
    return [(R8 + r) * cs(u), (R8 + r) * sn(u), z];
  };
  const HD = 0.00001;
  const dU = (f, u, v) => scale(sub(f(u + HD, v), f(u - HD, v)), 1 / (2 * HD));
  const dV = (f, u, v) => scale(sub(f(u, v + HD), f(u, v - HD)), 1 / (2 * HD));
  const normalAt = (f, u, v) => unit(cross(dU(f, u, v), dV(f, u, v)));
  const IMM = {
    bottle: { f: Bw, lap: PI, core: PI / 2, start: 2.05, plus: [0, PI], minus: [PI, TAU], edge: 0, u: [0, PI], shift: [0, 1, 0], gapLen: 0.78 },
    figure8: { f: F8, lap: TAU, core: 0, start: 0, plus: [-PI / 2, PI / 2], minus: [PI / 2, 1.5 * PI], edge: PI / 2, u: [0, TAU], shift: [0, 0, 1], gapLen: 0.85 }
  };
  /** A Klein grid of n columns and m rows (m/2 odd) glued as the bottle: column n is column 0 with row j ↦ m/2 − j. */
  function kleinGrid(n, m, twist = true) {
    const V = (i, j) => {
      if (i >= n) return V(i - n, twist ? m / 2 - j : j);
      return `${i},${((j % m) + m) % m}`;
    };
    const faces = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) faces.push({ i, j, v: [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)] });
    return { n, m, faces };
  }
  /** V − E + F of a set of quadrilaterals given by vertex keys; boundary edges and their circles. */
  function gridEuler(faces) {
    const Vs = new Set(),
      Es = new Map(),
      key = (a, b) => (a < b ? a + '|' + b : b + '|' + a);
    for (const f of faces)
      f.v.forEach((a, i) => {
        const b = f.v[(i + 1) % 4];
        Vs.add(a);
        Es.set(key(a, b), (Es.get(key(a, b)) || 0) + 1);
      });
    const bound = [...Es].filter(([, c]) => c === 1).map(([k]) => k.split('|'));
    const parent = new Map(),
      find = (x) => (parent.get(x) === x ? x : find(parent.get(x)));
    for (const [a, b] of bound) {
      if (!parent.has(a)) parent.set(a, a);
      if (!parent.has(b)) parent.set(b, b);
      parent.set(find(a), find(b));
    }
    const loops = new Set([...parent.keys()].map(find)).size;
    const bv = new Set(bound.flat());
    return { V: Vs.size, E: Es.size, F: faces.length, chi: Vs.size - Es.size + faces.length, boundaryEdges: bound.length, boundaryChi: bv.size - bound.length, loops };
  }
  /** The orientation cochain of a grid: 1 on an edge that its two faces run the same way; its sum along the core row. */
  function orientation(grid, row) {
    const runs = new Map();
    grid.faces.forEach((f, fi) =>
      f.v.forEach((a, i) => {
        const b = f.v[(i + 1) % 4],
          k = a < b ? a + '|' + b : b + '|' + a;
        if (!runs.has(k)) runs.set(k, []);
        runs.get(k).push({ fi, dir: a < b ? 1 : -1 });
      })
    );
    const t = new Map();
    for (const [k, list] of runs) if (list.length === 2) t.set(k, list[0].dir === list[1].dir ? 1 : 0);
    /* the dual loop of the core row: from face (i, row) to the next face across its right edge, n steps */
    let sum = 0;
    for (let i = 0; i < grid.n; i++) {
      const f = grid.faces.find((x) => x.i === i && x.j === row),
        a = f.v[1],
        b = f.v[2];
      sum += t.get(a < b ? a + '|' + b : b + '|' + a);
    }
    /* a global orientation exists iff s(f) + s(g) = t on every shared edge has a solution */
    const nb = grid.faces.map(() => []);
    for (const [k, list] of runs) if (list.length === 2) {
      nb[list[0].fi].push([list[1].fi, t.get(k)]);
      nb[list[1].fi].push([list[0].fi, t.get(k)]);
    }
    const s = new Array(grid.faces.length).fill(null);
    s[0] = 0;
    const queue = [0];
    let ok = true;
    while (queue.length) {
      const f = queue.shift();
      for (const [g, tt] of nb[f]) {
        const want = (s[f] + tt) % 2;
        if (s[g] == null) {
          s[g] = want;
          queue.push(g);
        } else if (s[g] !== want) ok = false;
      }
    }
    return { sum: sum % 2, flips: [...t.values()].filter((x) => x).length, orientable: ok };
  }
  const KG = kleinGrid(8, 6);
  const KG_PLUS = KG.faces.filter((f) => f.j < 3),
    KG_MINUS = KG.faces.filter((f) => f.j >= 3);
  const TORUS = kleinGrid(8, 6, false);
  const EULER = {
    klein: gridEuler(KG.faces),
    plus: gridEuler(KG_PLUS),
    minus: gridEuler(KG_MINUS),
    torus: gridEuler(TORUS.faces),
    orient: orientation(KG, 1),
    orientMinus: orientation(KG, 4),
    torusOrient: orientation(TORUS, 1)
  };
  EULER.seam = EULER.plus.boundaryChi;
  EULER.sum = EULER.plus.chi + EULER.minus.chi - EULER.seam;
  /** The shortest arrow of the field ∂/∂u on a 240 × 240 grid of each immersion (world units). */
  const FIELD = Object.fromEntries(
    Object.entries(IMM).map(([k, im]) => {
      let low = Infinity;
      for (let i = 0; i < 240; i++)
        for (let j = 0; j < 240; j++) {
          const u = lerp(im.u[0], im.u[1], i / 240),
            v = (TAU * j) / 240;
          low = Math.min(low, norm(dU(im.f, u, v)));
        }
      return [k, low];
    })
  );
  /** The normal carried once and twice round the core, against the start (n · n₀). */
  const RETURN = Object.fromEntries(
    Object.entries(IMM).map(([k, im]) => {
      const n0 = normalAt(im.f, im.start, im.core),
        p0 = im.f(im.start, im.core);
      return [k, [1, 2].map((laps) => ({ laps, dot: dot(normalAt(im.f, im.start + laps * im.lap, im.core), n0), gap: norm(sub(im.f(im.start + laps * im.lap, im.core), p0)) }))];
    })
  );

  /* ---------- card 3: the reflection 𝒥 and the throat ---------- */
  const K_LIST = [1, 2, 3, 4, 8];
  const FLOW = K_LIST.map((k, idx) => {
    const a = qv(1, k, 0, 0),
      b = qv(k, 1, 0, 0),
      t = qv(1, 1, 0, 0),
      kin = kapQ(a, t),
      kout = kapQ(b, t),
      closed = frac(BigInt((1 + k) ** 2), BigInt(2 * (1 + k * k))),
      // areal radius with M = 2 (so the throat sits at r = M/2 = 1): A(r) = r (1 + 1/r)² = (1 + r)²/r
      A = (r) => quo(sq(plus(ONE, r)), r),
      kq = whole(k),
      inv = quo(ONE, kq),
      psi = (r) => plus(ONE, quo(ONE, r)),
      isoOk = equal(times(powQ(psi(inv), 4), sq(quo(ONE, sq(kq)))), powQ(psi(kq), 4));
    return { idx, k, kin, kout, closed, ok: equal(kin, closed) && equal(kout, closed), J: qeq(Jmap(a), b), A: A(kq), Ainv: A(inv), areal: equal(A(kq), A(inv)) && cmp(A(kq), whole(4)) >= 0, isoOk, throat: equal(A(kq), whole(4)) };
  });
  function powQ(a, n) {
    return range(n).reduce((s) => times(s, a), ONE);
  }
  const J_MATRIX = [qv(1, 0, 0, 0), qv(0, 1, 0, 0), qv(0, 0, 1, 0), qv(0, 0, 0, 1)].map(Jmap);
  /* the matrix with the images of the basis as columns: transpose the list of images */
  const J_DET = det4([0, 1, 2, 3].map((r) => J_MATRIX.map((col) => col[r])));
  const J_TESTS = [qv(1, 2, 2, 4), qv(3, 1, 0, 2), qv(1, 1, 1, 1), qv(2, 0, 1, 5), qv(1, 8, 0, 0), qv(0, 1, 3, 1)];
  const J_KEEP = (() => {
    let ok = 0,
      all = 0;
    for (const a of J_TESTS) for (const b of J_TESTS) {
      all++;
      if (equal(kapQ(Jmap(a), Jmap(b)), kapQ(a, b))) ok++;
    }
    return { ok, all, formula: qstr(Jmap(qv(1, 2, 3, 4))), other: qstr(Jother(qv(1, 2, 3, 4))) };
  })();
  const fidF = (k) => (1 + k) ** 2 / (2 * (1 + k * k));
  const SHELLS = [1 / 8, 1 / 4, 1 / 3, 1 / 2, 1, 2, 3, 4, 8];
  const SHELL_TEXT = ['1/8', '1/4', '1/3', '1/2', '1', '2', '3', '4', '8'];

  /* ---------- card 4: rotor paths, their integer powers and the spinor sign ---------- */
  const PATHS = {
    i: { q: Q_I, per: 2, deg: 180, axis: [1, 0, 0], name: 'i', radius: () => 1n },
    onePlusI: { q: P_HALF, per: 4, deg: 90, axis: [1, 0, 0], name: '1 + i', radius: null },
    g120: { q: qv(1, 1, 1, 1), per: 3, deg: 120, axis: unit([1, 1, 1]), name: '(1 + i + j + k)/2', radius: (n) => 2n ** BigInt(n) }
  };
  const PATH_KEYS = ['i', 'onePlusI', 'g120'];
  /** Exact data of the n-th power on a path: the integer power, its class, and κ_spin(1, ·) of the unit rotor. */
  function octStation(key, n) {
    const pa = PATHS[key],
      num = qpow(pa.q, n);
    let kspin, re;
    if (key === 'onePlusI') {
      const u = u90pow(n);
      re = u[0];
      kspin = [times(HALF, plus(ONE, re[0])), times(HALF, re[1])];
    } else {
      const r = pa.radius(n);
      re = frac(num[0], r);
      kspin = r2(frac(r + num[0], 2n * r));
    }
    const full = n % pa.per === 0,
      sign = full ? ((n / pa.per) % 2 ? -1 : 1) : 0,
      // q and −q give the same turn x ↦ q x q̄ (both pairs of mul_mul_eq_mul_mul_iff): checked on i, j, k
      same = [qv(0, 1, 0, 0), qv(0, 0, 1, 0), qv(0, 0, 0, 1)].every((v) => qeq(qmul(qmul(num, v), qconj(num)), qmul(qmul(qneg(num), v), qconj(qneg(num)))));
    return { key, n, num, proj: projStr(num), kspin, re, full, sign, same, deg: n * pa.deg };
  }
  const OCT = Object.fromEntries(PATH_KEYS.map((k) => [k, range(2 * PATHS[k].per + 1).map((n) => octStation(k, n))]));
  const SPIN_CHECK = {
    g3: OCT.g120[3],
    g6: OCT.g120[6],
    u4: OCT.onePlusI[4],
    u8: OCT.onePlusI[8],
    i2: OCT.i[2],
    i4: OCT.i[4],
    u90unit: r2eq(U90_N2, r2(ONE)),
    u90eight: r2eq(u90pow(8)[0], r2(ONE)) && r2eq(u90pow(8)[1], r2(ZERO))
  };

  /* ---------- card 5: the double curve of the bottle and the fourth coordinate ---------- */
  const wOf = (u) => sn(2 * u);
  const det3 = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  /** Solve bottle(u₁, v₁) = bottle(u₂, v₂) for (u₁, v₁, u₂) at a given neck angle v₂ (Newton, from a guess). */
  function crossing(v2, g) {
    let [u1, v1, u2] = g;
    for (let it = 0; it < 40; it++) {
      const F = sub(bottle(u1, v1), bottle(u2, v2));
      if (norm(F) < 1e-14) break;
      const c = [dU(bottle, u1, v1), dV(bottle, u1, v1), scale(dU(bottle, u2, v2), -1)],
        M = [0, 1, 2].map((i) => [c[0][i], c[1][i], c[2][i]]),
        D = det3(M),
        s = [0, 1, 2].map((k) => det3(M.map((r, i) => r.map((x, j) => (j === k ? -F[i] : x)))) / D);
      u1 += s[0];
      v1 += s[1];
      u2 += s[2];
    }
    return [u1, v1, u2, norm(sub(bottle(u1, v1), bottle(u2, v2)))];
  }
  const DC = (() => {
    const K = 96,
      pts = [];
    let g = [0.5124239, 0, 2.5506965];
    for (let k = 0; k <= K; k++) {
      const v2 = (TAU * k) / K,
        r = crossing(v2, g);
      pts.push({ v2, u1: r[0], v1: r[1], u2: r[2], res: r[3], dw: wOf(r[0]) - wOf(r[2]) });
      g = r.slice(0, 3);
    }
    const dws = pts.map((p) => p.dw);
    return { pts, res: Math.max(...pts.map((p) => p.res)), dwMin: Math.min(...dws), dwMax: Math.max(...dws), wWall: [Math.min(...pts.map((p) => wOf(p.u1))), Math.max(...pts.map((p) => wOf(p.u1)))], wNeck: [Math.min(...pts.map((p) => wOf(p.u2))), Math.max(...pts.map((p) => wOf(p.u2)))] };
  })();
  /** Near pairs on a 360 × 180 grid of the bottle: in ℝ³ and with w as a fourth coordinate (identified pairs skipped). */
  const PAIRS = (() => {
    const N = 360,
      M = 180,
      pts = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
      const u = (PI * i) / N,
        v = (TAU * j) / M;
      pts.push([u, v, ...bottle(u, v), wOf(u)]);
    }
    const h = 0.012,
      dv = (x) => {
        x = ((x % TAU) + TAU) % TAU;
        return Math.min(x, TAU - x);
      };
    const count = (dim) => {
      const grid = new Map();
      pts.forEach((p, i) => {
        const k = p.slice(2, 2 + dim).map((x) => Math.floor(x / h)).join();
        if (!grid.has(k)) grid.set(k, []);
        grid.get(k).push(i);
      });
      let n = 0;
      for (const list of grid.values())
        for (let a = 0; a < list.length; a++)
          for (let b = a + 1; b < list.length; b++) {
            const p = pts[list[a]],
              q = pts[list[b]],
              t1 = hypot(p[0] - q[0], dv(p[1] - q[1])),
              t2 = hypot(PI - abs(p[0] - q[0]), dv(p[1] + q[1] - PI));
            if (Math.min(t1, t2) < 0.3) continue;
            if (hypot(...p.slice(2, 2 + dim).map((x, k) => x - q[2 + k])) < h) n++;
          }
      return n;
    };
    return { grid: `${N} × ${M}`, h, three: count(3), four: count(4) };
  })();
  /* the magnifier: centre of the crossing on the bottle, its wall normal, the glass and the scale */
  const DC_CENTRE = scale(DC.pts.slice(0, -1).reduce((s, p) => add(s, Bw(p.u2, p.v2)), C0), 1 / (DC.pts.length - 1));
  const DC_TOP = DC.pts.reduce((best, p) => (Bw(p.u1, p.v1)[2] > Bw(best.u1, best.v1)[2] ? p : best), DC.pts[0]);
  const W_HAT = (() => {
    const n = normalAt(Bw, 0.5124, 0);
    return n[0] < 0 ? scale(n, -1) : n;
  })();
  const CI = [-2.05, 0, -0.2],
    MG = 5,
    HI = 0.4,
    RGL = 1;

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['shadows', 'sewing', 'reflux', 'octant', 'lift'];
  const RAILS = {
    shadows: { max: 4, rate: 0.8 },
    sewing: { max: 6, rate: 1.1 },
    reflux: { max: 4, rate: 0.9 },
    octant: { max: 8, rate: 1.4 },
    lift: { max: 4, rate: 0.9 }
  };
  const octMax = (path) => 2 * PATHS[path].per;
  const railMax = (scene) => (scene === 'octant' ? octMax(state.path) : RAILS[scene].max);
  const STILL = { shadows: 4, sewing: 4, reflux: 4, octant: 4, lift: 4 };
  const FRESH = () => ({ at: { ...STILL }, show: 'all', imm: 'bottle', k: 4, path: 'onePlusI' });
  const state = { scene: 'shadows', ...FRESH(), lens: 0, cam: 'panorama', from: null, blend: 1 };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  /** The unit vector of card 1 at a rail value: a great-circle step between the rational points of two stations. */
  function pointAt(v) {
    const { k, f } = split(v, 4),
      a = PYTHF[k],
      b = PYTHF[Math.min(k + 1, 4)];
    if (!f) return a.slice();
    const om = Math.acos(clamp(dot(a, b), -1, 1)),
      s = sn(om);
    return s < 1e-9 ? a.slice() : add(scale(a, sn((1 - f) * om) / s), scale(b, sn(f * om) / s));
  }
  /** Everything the page shows of a state. */
  function compute(s) {
    const sh = split(s.at.shadows, 4),
      sw = split(s.at.sewing, 6),
      rf = split(s.at.reflux, 4),
      oMax = octMax(s.path),
      oc = split(s.at.octant, oMax),
      lf = split(s.at.lift, 4),
      pa = PATHS[s.path];
    const tw = s.at.sewing,
      lam2 = Math.min(1, tw / 2),
      phi = 180 * Math.max(0, tw - 2),
      theta = s.at.octant * pa.deg;
    return {
      shadows: { v: s.at.shadows, ...sh, st: sh.f ? null : sh.k, p: pointAt(s.at.shadows), show: s.show },
      sewing: { v: tw, ...sw, st: sw.f ? null : sw.k, lam: lam2, phi, imm: s.imm },
      reflux: { v: s.at.reflux, ...rf, st: rf.f ? null : rf.k, lam: s.at.reflux / 4, kIdx: s.k, kv: K_LIST[s.k], fl: FLOW[s.k] },
      octant: { v: s.at.octant, ...oc, st: oc.f ? null : OCT[s.path][oc.k], theta, path: s.path, q0: cs((theta * DEG) / 2) },
      lift: { v: s.at.lift, ...lf, st: lf.f ? null : lf.k, lam: s.at.lift / 4 }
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
    'five-euclidean-projections-unmasked': { scene: 'shadows', cam: 'panorama', play: true, still: STILL.shadows },
    'twin-mobius-sewing-taiji-klein-bottle': { scene: 'sewing', cam: 'panorama', play: true, still: STILL.sewing },
    'klein-throat-reflux-dissolving-nested-spheres': { scene: 'reflux', cam: 'panorama', play: true, still: STILL.reflux },
    'antipodal-octant-twist-and-720-spinor-loop': { scene: 'octant', cam: 'panorama', play: true, still: STILL.octant },
    'lawson-s3-lift-zero-self-intersection': { scene: 'lift', cam: 'panorama', play: true, still: STILL.lift }
  };
  const DEFAULT = 'five-euclidean-projections-unmasked';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer of each scene, and the pitch of its three views. */
  const AZ_OF = { shadows: -90 * DEG, sewing: 40 * DEG, reflux: -72 * DEG, octant: -30 * DEG, lift: -64 * DEG };
  const PITCH = { shadows: [0.12, 0.03, 0.9], sewing: [0.42, 0.08, 1.05], reflux: [0.34, 0.06, 1.0], octant: [0.3, 0.06, 1.0], lift: [0.16, 0.04, 0.95] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ: R then points to θ + 90°. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(AZ_OF[scene]) + [0, 0.5, 0][i], PITCH[scene][i], 1];
  }
  const START = camFor('shadows', 'panorama');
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
  /** One colour on both faces: a one-sided band shows no seam where it meets its own back. */
  const oneColour = (c) => ({ color: c, back: c });
  /** The far hemisphere of a sphere about the view direction, rebuilt from the camera each frame. */
  function farBowl(key, c, r, a, color, value = 0.7) {
    if (a < 0.01) return;
    const D = sc.facing(),
      e1 = unit(abs(D[2]) < 0.9 ? cross(D, UP) : cross(D, [1, 0, 0])),
      e2 = cross(D, e1);
    surf(key, (u, v) => add(c, scale(add(scale(D, -cs(u)), add(scale(e1, sn(u) * cs(v)), scale(e2, sn(u) * sn(v)))), r)), { u: [0, PI / 2], v: [0, TAU], nu: 10, nv: 40, colors: [P.stage, color], range: [0, 1], value: () => value, grid: { every: [7, 8], alpha: 0.12 } }, a);
  }
  const glass = (key, c, r, a) => a > 0.01 && sc.glass(key, c, r, { color: P.violet, alpha: 0.03 * a, rim: 0.22 * a });
  const liftOf = (n) => 0.008 * (dot(n, sc.facing()) >= 0 ? 1 : -1);
  /** The two lens weights: the exact objects of the OmegaMath lens, the illusions and names of the MODEL lens. */
  const weight = () => (state.lens ? { exact: 0.66, model: 1 } : { exact: 1, model: 0.7 });

  /* ---------- card 1: the projective plane and five screens ---------- */
  const SR = 1.9,
    RG = 1.22,
    SCR_R = 2.42,
    SCR_H = 0.6,
    SCR_Y = 0.35;
  /** The turn of the central object for the picture: its lobe (1, 1, 1) towards the viewer of the card (Rodrigues). */
  const TURN_SH = (() => {
    const a = unit([1, 1, 1]),
      b = unit([0.35, -1, 0.42]),
      k = cross(a, b),
      s = norm(k),
      c = dot(a, b),
      K = unit(k);
    return (v) => add(add(scale(v, c), scale(cross(K, v), s)), scale(K, dot(K, v) * (1 - c)));
  })();
  const SCR_ANG = [90, 18, -54, -126, 162].map((d) => d * DEG);
  const romanRaw = (p) => [SR * p[1] * p[2], SR * p[0] * p[2], SR * p[0] * p[1]];
  const roman = (p) => TURN_SH(romanRaw(p));
  const SCREENS = SCR_ANG.map((ang) => {
    const c = [SCR_R * cs(ang), SCR_Y, SCR_R * sn(ang)],
      n = unit(add([0, -1, 0], scale(unit(sub(C0, c)), 0.35))),
      eu = unit(cross(UP, n)),
      ev = cross(n, eu);
    return { c, n, eu, ev, out: unit([cs(ang), 0, sn(ang)]) };
  });
  const onScreen = (k, x, y, lift = 0) => {
    const S = SCREENS[k];
    return add(add(add(S.c, scale(S.eu, x * SCR_H)), scale(S.ev, y * SCR_H)), scale(S.n, lift));
  };
  const circlePts = (k, r, n, lift, cx = 0, cy = 0) => sample(n, (t) => onScreen(k, cx + r * cs(TAU * t), cy + r * sn(TAU * t), lift));
  /** How strongly screen k shows: the station under the rail glows; with all five on, the others stay readable. */
  const screenWeight = (g, k) => {
    const near = Math.max(0, 1 - abs(g.v - k));
    return g.show === 'all' ? 0.55 + 0.45 * near : Math.max(0.1, near);
  };
  function drawShadows(m, a) {
    if (a < 0.01) return;
    const { exact, model } = weight(),
      g = m.shadows;
    surf('sh-roman', (th, ph) => roman([sn(th) * cs(ph), sn(th) * sn(ph), cs(th)]), { u: [0, PI / 2], v: [0, TAU], nu: 48, nv: 128, ...oneColour(P.violet) }, a);
    // its three double segments meet at the triple point: the places where the plane passes through itself
    for (const e of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) sc.line([TURN_SH(scale(e, -SR / 2)), TURN_SH(scale(e, SR / 2))], { color: P.ink, width: 1.3, alpha: 0.75 * a });
    glass('sh-glass', C0, RG, a);
    // the antipodal pair on the glass ball and their one image f(p) = f(−p)
    const p = g.p,
      P1 = TURN_SH(scale(p, RG)),
      P2 = TURN_SH(scale(p, -RG)),
      F = roman(p);
    sc.line([P1, P2], { color: P.ink, width: 1.1, dash: [4, 4], alpha: 0.6 * a });
    sc.line([P1, F], { color: P.cyan, width: 1.3, dash: [3, 3], alpha: 0.85 * a * exact });
    sc.line([P2, F], { color: P.magenta, width: 1.3, dash: [3, 3], alpha: 0.85 * a * exact });
    sc.bead(P1, { color: P.cyan, r: 5, alpha: a, key: 'sh-p' });
    sc.bead(P2, { color: P.magenta, r: 5, alpha: a, key: 'sh-mp' });
    sc.bead(F, { color: P.ink, r: 4.6, alpha: a, key: 'sh-f' });
    SCREENS.forEach((S, k) => {
      const w = screenWeight(g, k) * a,
        hot = Math.max(0, 1 - abs(g.v - k)),
        lift = liftOf(S.n);
      if (w < 0.01) return;
      // the plate is an opaque body; only what is drawn on it fades with the station
      surf('sh-plate' + k, (s, t) => onScreen(k, 2 * s - 1, 2 * t - 1, -lift * 0.5), { u: [0, 1], v: [0, 1], nu: 4, nv: 4, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.16, grid: { every: [2, 2], alpha: 0.16, color: P.ink } }, a);
      sc.line([onScreen(k, -1, -1, lift), onScreen(k, 1, -1, lift), onScreen(k, 1, 1, lift), onScreen(k, -1, 1, lift)], { color: P.ink, width: 1 + 1.6 * hot, alpha: w, close: true });
      // the beam from the image point to the screen
      sc.line([F, onScreen(k, 0, 0, lift)], { color: P.ink, width: 1 + 0.8 * hot, dash: [5, 5], alpha: (0.35 + 0.5 * hot) * w });
      const L2 = lift * 2,
        L3 = lift * 3;
      if (k === 0) {
        sc.bead(onScreen(k, 0, 0, L2), { color: P.cyan, r: 7, alpha: w, key: 'sh-dot' });
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) sc.line([onScreen(k, 0.28 * dx, 0.28 * dy, L2), onScreen(k, 0.42 * dx, 0.42 * dy, L2)], { color: P.ink, width: 1.2, alpha: 0.8 * w });
      } else if (k === 1) {
        sc.line([onScreen(k, -0.85, 0, L2), onScreen(k, -0.14, 0, L2)], { color: P.cyan, width: 3.6, alpha: w });
        sc.line([onScreen(k, 0.14, 0, L2), onScreen(k, 0.85, 0, L2)], { color: P.cyan, width: 3.6, alpha: w });
        for (const x of [-0.14, 0.14]) sc.line([onScreen(k, x, -0.26, L2), onScreen(k, x, 0.26, L2)], { color: P.ink, width: 1.8, alpha: w });
      } else if (k === 2) {
        const quad = [onScreen(k, -0.7, -0.55, L2), onScreen(k, 0.55, -0.55, L2), onScreen(k, 0.7, 0.55, L2), onScreen(k, -0.15, 0.55, L2)];
        sc.fan(quad, { fill: P.cyan, alpha: 0.4 * w, color: P.ink, strokeAlpha: 0.9 * w });
        sc.fan([onScreen(k, -0.15, 0.55, L3), onScreen(k, -0.7, -0.55, L3), onScreen(k, -0.72, 0.42, L3)], { fill: P.magenta, alpha: 0.55 * w, color: P.ink, strokeAlpha: 0.9 * w });
      } else if (k === 3) {
        sc.fan([onScreen(k, -0.92, -0.92, L2), onScreen(k, 0.92, -0.92, L2), onScreen(k, 0.92, 0.92, L2), onScreen(k, -0.92, 0.92, L2)], { fill: P.magenta, alpha: 0.22 * w });
        sc.fan([onScreen(k, 0, 0, L3), ...circlePts(k, 0.58, 48, L3)], { fill: P.cyan, alpha: 0.45 * w });
        sc.line(circlePts(k, 0.58, 64, L3), { color: P.ink, width: 2.2, alpha: w });
      } else {
        for (const r of [0.2, 0.4, 0.6, 0.8]) sc.line(circlePts(k, r, 64, L2), { color: P.violet, width: 2.6, alpha: w * Math.max(model, 0.85) });
        sc.bead(onScreen(k, 0, 0, L3), { color: P.violet, r: 3.4, alpha: w, key: 'sh-nest' });
      }
    });
  }

  /* ---------- card 2: twin Möbius bands sewn into the Klein bottle ---------- */
  /** The offset of the band of sign sg while the seam is open (1 − λ of the full gap). */
  const bandShift = (im, lam, sg) => scale(im.shift, sg * (1 - lam) * im.gapLen);
  /** The walker: point and normal on the core of ℳ₊ after φ degrees (the formula of each immersion carries it on). */
  function walkerAt(im, phi, lam) {
    const u = im.start + (phi / 360) * im.lap,
      p = add(im.f(u, im.core), bandShift(im, lam, 1)),
      n = normalAt(im.f, u, im.core);
    return { p, n, u };
  }
  function drawSewing(m, a) {
    if (a < 0.01) return;
    const { exact } = weight(),
      g = m.sewing,
      im = IMM[g.imm],
      sP = bandShift(im, g.lam, 1),
      sM = bandShift(im, g.lam, -1);
    /* the figure-8 has the cores of both bands on its central crossing circle, where the walker runs: there the bands
       are drawn a little translucent so that the walker and its normal stay in sight */
    const see = g.imm === 'figure8' ? 0.74 : 1;
    surf('sw-' + g.imm + '-p', (u, v) => add(im.f(u, v), sP), { u: im.u, v: im.plus, nu: g.imm === 'bottle' ? 112 : 128, nv: 26, ...oneColour(P.cyan), alpha: see, grid: { every: [8, 13], alpha: 0.12 } }, a);
    surf('sw-' + g.imm + '-m', (u, v) => add(im.f(u, v), sM), { u: im.u, v: im.minus, nu: g.imm === 'bottle' ? 112 : 128, nv: 26, ...oneColour(P.magenta), alpha: see, grid: { every: [8, 13], alpha: 0.12 } }, a);
    // the shared boundary circle S¹ (violet): one copy on each band while open, one circle once sewn
    const edge = (s) => im.f(s, im.edge);
    const ring = sample(200, (t) => edge(t * 2 * im.lap));
    if (1 - g.lam > 0.004) {
      tube('sw-s1p', ring.map((q) => add(q, sP)), P.violet, 0.011, a, 0.4);
      tube('sw-s1m', ring.map((q) => add(q, sM)), P.violet, 0.011, a, 0.4);
    } else tube('sw-s1', ring, P.violet, 0.014, a, 0.45);
    // the tangent field ∂/∂u, nowhere zero: it fades in as the seam closes
    const fieldA = a * g.lam * 0.7 * exact;
    if (fieldA > 0.02) {
      const vs = g.imm === 'bottle' ? [PI / 3, (2 * PI) / 3, (4 * PI) / 3, (5 * PI) / 3] : [-PI / 4, PI / 4, (3 * PI) / 4, (5 * PI) / 4];
      for (let i = 0; i < 8; i++) {
        const u = lerp(im.u[0], im.u[1], (i + 0.5) / 8);
        for (const v of vs) {
          const sh = v > im.plus[0] && v < im.plus[1] ? sP : sM,
            base = add(im.f(u, v), sh),
            t = unit(dU(im.f, u, v)),
            nn = normalAt(im.f, u, v),
            lifted = add(base, scale(nn, liftOf(nn) * 1.6));
          sc.arrow(lifted, add(lifted, scale(t, 0.15)), { color: P.ink, width: 1.4, headSize: 7, alpha: fieldA });
        }
      }
    }
    // the walker: its trail on the core, the start normal n₀ (dashed) and the present normal n
    const w = walkerAt(im, g.phi, g.lam),
      w0 = walkerAt(im, 0, g.lam);
    if (g.phi > 0.5) sc.line(sample(Math.max(8, Math.ceil(g.phi / 6)), (t) => add(im.f(im.start + (t * g.phi * im.lap) / 360, im.core), sP)), { color: P.ink, width: 1.6, alpha: 0.8 * a });
    if (g.phi > 0.5) sc.arrow(w0.p, add(w0.p, scale(w0.n, 0.34)), { color: P.ink, width: 1.4, dash: [4, 3], headSize: 9, alpha: 0.75 * a });
    sc.arrow(w.p, add(w.p, scale(w.n, 0.34)), { color: P.ink, width: 2.6, headSize: 12, alpha: a });
    // the walker is the ink foot of its ink normal: it stands out on both bands, and amber stays with the HTML handle
    sc.bead(add(w.p, scale(w.n, 0.012)), { color: P.ink, r: 6.2, alpha: a, key: 'sw-walker' });
  }

  /* ---------- card 3: nested shells and the throat funnel ---------- */
  const A4 = 0.42,
    SMAX = Math.log(8);
  const funnelAt = (s, v) => {
    const rho = A4 * Math.cosh(s / 2) ** 2;
    return [rho * cs(v), rho * sn(v), A4 * 2 * Math.sinh(s / 2)];
  };
  const shellR = (s) => 0.22 + (0.86 * (s + SMAX)) / (2 * SMAX);
  const shellColour = (kk) => (kk > 1 + TINY ? P.cyan : kk < 1 - TINY ? P.magenta : P.violet);
  /** The ring of shell kk at reflux λ: from the sphere's equator to its circle on the funnel. */
  const shellRing = (kk, lam) => {
    const s = Math.log(kk);
    return { r: lerp(shellR(s), A4 * Math.cosh(s / 2) ** 2, lam), z: lam * A4 * 2 * Math.sinh(s / 2), s };
  };
  function drawReflux(m, a) {
    if (a < 0.01) return;
    const { exact, model } = weight(),
      g = m.reflux,
      lam = g.lam,
      kk = g.kv,
      pick = (x) => abs(x - kk) < TINY || abs(x - 1 / kk) < TINY;
    // the shells: far halves, outermost first, fading as they dissolve
    [...SHELLS].reverse().forEach((x, i) => farBowl('rf-bowl' + i, C0, shellR(Math.log(x)), a * (1 - lam) * (pick(x) ? 0.92 : 0.5), shellColour(x), pick(x) ? 0.8 : 0.55));
    surf('rf-funnel', funnelAt, { u: [-SMAX, SMAX], v: [0, TAU], nu: 42, nv: 64, colors: [P.magenta, P.violet, P.cyan], range: [-SMAX, SMAX], value: (s) => s, grid: { every: [7, 9], alpha: 0.14 } }, a * lam);
    // the rings of all shells; the chosen pair k and 1/k thick
    SHELLS.forEach((x, i) => {
      const { r, z } = shellRing(x, lam),
        hot = pick(x) || abs(x - 1) < TINY;
      tube('rf-ring' + i, sample(72, (t) => [r * cs(TAU * t), r * sn(TAU * t), z]), shellColour(x), hot ? 0.016 : 0.008, a * (hot ? 1 : 0.6), hot ? 0.45 : 0.25);
    });
    // 𝒥 sends [1:k] to [k:1]: the path along the funnel meridian through the throat ring
    if (kk !== 1 && lam > 0.02) {
      const az = AZ_OF.reflux + 0.35,
        s0 = Math.log(kk);
      tube('rf-path', sample(48, (t) => add(funnelAt(lerp(s0, -s0, t), az), scale([cs(az), sn(az), 0], 0.02))), P.ink, 0.007, a * lam * model, 0.3);
    }
  }

  /* ---------- card 4: the antipodal octant and the spinor band ---------- */
  const RO = 0.8,
    RB = 1.42,
    WB = 0.24;
  const quatOf = (axis, thetaDeg) => {
    const h = (thetaDeg * DEG) / 2;
    return [cs(h), ...scale(axis, sn(h))];
  };
  const rotM = ([w, x, y, z]) => [
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]
  ];
  const apply = (M, v) => M.map((r) => dot(r, v));
  const bandFrame = (axis) => {
    const e1 = unit(abs(axis[2]) < 0.9 ? cross(axis, UP) : cross(axis, [1, 0, 0])),
      e2 = cross(axis, e1);
    return { e1, e2 };
  };
  /** The spinor band about the axis: core point at angle φ and its width direction, turned by φ/2. */
  const bandAt = (axis, phi) => {
    const { e1, e2 } = bandFrame(axis),
      rad = add(scale(e1, cs(phi)), scale(e2, sn(phi)));
    return { core: scale(rad, RB), W: add(scale(axis, cs(phi / 2)), scale(rad, sn(phi / 2))) };
  };
  /** The colour role of the spinor bead: the sign of cos(θ/2), the axial component of its width direction W, so the
      side of the core plane it is on; the same cyan + / magenta − as the "spinor ±1" tag, and ink in the core plane. */
  const spinRole = (q0) => (q0 > TINY ? 'cy' : q0 < -TINY ? 'mg' : 'ik');
  const roleColour = (r) => (r === 'cy' ? P.cyan : r === 'mg' ? P.magenta : P.ink);
  /** The four faces of an octant wedge (sign sg) after the turn M. */
  function wedge(key, M, sg, a, colour) {
    const T = (v) => apply(M, scale(v, sg * RO));
    const cap = (s, t) => unit([1 - s, s * (1 - t), s * t]);
    surf(key + 'c', (s, t) => T(cap(s, t)), { u: [0, 1], v: [0, 1], nu: 16, nv: 16, colors: [P.stage, colour], range: [0, 1], value: () => 0.82, grid: { every: [4, 4], alpha: 0.12 } }, a);
    const flat = (i, j) => (r, ang) => {
      const v = [0, 0, 0];
      v[i] = r * cs(ang);
      v[j] = r * sn(ang);
      return T(v);
    };
    surf(key + 'x', flat(1, 2), { u: [0, 1], v: [0, PI / 2], nu: 6, nv: 12, colors: [P.stage, colour], range: [0, 1], value: () => 0.6 }, a);
    surf(key + 'y', flat(0, 2), { u: [0, 1], v: [0, PI / 2], nu: 6, nv: 12, colors: [P.stage, colour], range: [0, 1], value: () => 0.6 }, a);
    surf(key + 'z', flat(0, 1), { u: [0, 1], v: [0, PI / 2], nu: 6, nv: 12, colors: [P.stage, colour], range: [0, 1], value: () => 0.6 }, a);
  }
  const octEdges = (M, sg) => {
    const T = (v) => apply(M, scale(v, sg * RO)),
      arc = (i, j) => sample(24, (t) => {
        const v = [0, 0, 0];
        v[i] = cs((t * PI) / 2);
        v[j] = sn((t * PI) / 2);
        return T(v);
      });
    return [arc(0, 1), arc(1, 2), arc(2, 0), [T(C0), T([1, 0, 0])], [T(C0), T([0, 1, 0])], [T(C0), T([0, 0, 1])]];
  };
  function drawOctant(m, a) {
    if (a < 0.01) return;
    const { exact, model } = weight(),
      g = m.octant,
      pa = PATHS[g.path],
      M = rotM(quatOf(pa.axis, g.theta)),
      M0 = rotM([1, 0, 0, 0]);
    wedge('oc-plus', M, 1, a, P.violet);
    wedge('oc-twin', M, -1, a, P.violet);
    for (const sg of [1, -1]) for (const e of octEdges(M, sg)) sc.line(e, { color: P.ink, width: 1.2, alpha: 0.8 * a });
    // the start position, dashed, so that a return at 360° reads as a return
    if (abs(g.theta) > 0.5) for (const e of octEdges(M0, 1)) sc.line(e, { color: P.ink, width: 1, dash: [4, 4], alpha: 0.55 * a });
    // the antipodal identification (+,+,+) ≡ (−,−,−): the tips of the octant joined to the tips of its twin
    for (const e of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) sc.line([apply(M, scale(e, RO)), apply(M, scale(e, -RO))], { color: P.ink, width: 1, dash: [2, 5], alpha: 0.5 * a * exact });
    sc.arrow(scale(pa.axis, -1.3), scale(pa.axis, 1.32), { color: P.ink, width: 1.8, headSize: 12, alpha: 0.9 * a });
    // the spinor band: one colour on both faces; its one boundary curve goes round twice
    surf('oc-band', (phi, s) => {
      const b = bandAt(pa.axis, phi);
      return add(b.core, scale(b.W, s * WB));
    }, { u: [0, TAU], v: [-1, 1], nu: 144, nv: 6, ...oneColour(P.violet), alpha: 0.9, grid: { every: [12, 6], alpha: 0.12 } }, a * model);
    sc.line(sample(240, (t) => {
      const b = bandAt(pa.axis, 2 * TAU * t);
      return add(b.core, scale(b.W, WB));
    }), { color: P.ink, width: 1, dash: [3, 4], alpha: 0.4 * a });
    const ph = g.theta * DEG,
      b = bandAt(pa.axis, ph),
      bead = add(b.core, scale(b.W, WB));
    // the trail of the bead along the one boundary curve: once round it ends on the other edge
    if (ph > 0.02) tube('oc-trail', sample(Math.max(8, Math.ceil(g.theta / 4)), (t) => {
      const q = bandAt(pa.axis, t * ph);
      return add(q.core, scale(q.W, WB * 1.02));
    }), P.ink, 0.013, a, 0.35);
    sc.arrow(b.core, add(b.core, scale(b.W, WB * 1.05)), { color: P.ink, width: 2.2, headSize: 9, alpha: a });
    sc.bead(bead, { color: roleColour(spinRole(g.q0)), r: 6, alpha: a, key: 'oc-spinor' });
    const b0 = bandAt(pa.axis, 0);
    sc.bead(add(b0.core, scale(b0.W, WB)), { color: P.ink, r: 3.4, alpha: 0.8 * a, key: 'oc-start' });
  }

  /* ---------- card 5: the double curve and the lift by the fourth coordinate ---------- */
  /** A world point of the bottle near the crossing, magnified into the glass and lifted by λ·w along ŵ. */
  const magnify = (p, u, lam) => add(add(CI, scale(sub(p, DC_CENTRE), MG)), scale(W_HAT, lam * wOf(u) * HI));
  function drawLift(m, a) {
    if (a < 0.01) return;
    const { exact, model } = weight(),
      g = m.lift,
      lam = g.lam;
    surf('lf-bottle', Bw, { u: [0, PI], v: [0, TAU], nu: 112, nv: 48, ...oneColour(P.violet), grid: { every: [8, 8], alpha: 0.12 } }, a);
    const ringOnBottle = DC.pts.map((p) => Bw(p.u2, p.v2));
    tube('lf-dc', ringOnBottle, P.ink, 0.013, a, 0.6);
    sc.circle(DC_CENTRE, sc.facing(), 0.15, { color: P.ink, width: 1.4, dash: [3, 3], fade: false, alpha: 0.85 * a });
    // the magnifier: glass, two dashed beams and the patches of the two sheets
    glass('lf-glass', CI, RGL, a);
    const D = sc.facing(),
      side = unit(cross(sub(CI, DC_CENTRE), D));
    for (const sg of [1, -1]) sc.line([add(DC_CENTRE, scale(side, sg * 0.06)), add(CI, scale(side, sg * RGL))], { color: P.ink, width: 1, dash: [4, 4], alpha: 0.55 * a });
    surf('lf-wall', (u, v) => magnify(Bw(u, v), u, lam), { u: [0.45, 0.53], v: [-0.18, 0.18], nu: 16, nv: 16, ...oneColour(P.cyan), grid: { every: [4, 4], alpha: 0.14 } }, a);
    surf('lf-neck', (u, v) => magnify(Bw(u, v), u, lam), { u: [2.53, 2.605], v: [0, TAU], nu: 10, nv: 56, ...oneColour(P.magenta), grid: { every: [5, 7], alpha: 0.14 } }, a);
    const wallRing = DC.pts.map((p) => magnify(Bw(p.u1, p.v1), p.u1, lam)),
      neckRing = DC.pts.map((p) => magnify(Bw(p.u2, p.v2), p.u2, lam));
    tube('lf-wring', wallRing, P.cyan, 0.012, a, 0.55);
    tube('lf-nring', neckRing, P.magenta, 0.012, a, 0.55);
    if (lam > 0.01) for (let i = 0; i < 96; i += 12) sc.line([wallRing[i], neckRing[i]], { color: P.ink, width: 1.1, dash: [3, 3], alpha: 0.8 * a * exact });
    // the w axis beside the patches: ticks at w = −1, 0, 1 and the w of the two sheets at λ = 1
    const base = add(CI, scale(side, -0.78));
    sc.arrow(add(base, scale(W_HAT, -1.18 * HI)), add(base, scale(W_HAT, 1.3 * HI)), { color: P.ink, width: 1.5, headSize: 9, alpha: 0.9 * a * model });
    for (const w of [-1, 0, 1]) sc.line([add(base, add(scale(W_HAT, w * HI), scale(side, -0.04))), add(base, add(scale(W_HAT, w * HI), scale(side, 0.04)))], { color: P.ink, width: 1.3, alpha: 0.8 * a });
    sc.bead(add(base, scale(W_HAT, wOf(DC_TOP.u1) * HI)), { color: P.cyan, r: 4.2, alpha: a, key: 'lf-wwall' });
    sc.bead(add(base, scale(W_HAT, wOf(DC_TOP.u2) * HI)), { color: P.magenta, r: 4.2, alpha: a, key: 'lf-wneck' });
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['OmegaMath 射影无内外', 'OMEGAMATH INSIDE-FREE'],
    ['欧氏脱魅（MODEL）', 'UNMASKING (MODEL)']
  ];
  const SCENE_NAME = {
    shadows: [['五种影子 · 一个射影点', 'FIVE SHADOWS · ONE PROJECTIVE POINT'], ['五种欧氏错觉', 'FIVE EUCLIDEAN ILLUSIONS']],
    sewing: [['双莫比乌斯缝合 · 𝒦', 'TWIN-MÖBIUS SEWING · 𝒦'], ['阴阳缝 · 没有内外', 'YIN–YANG SEAM · NO INSIDE']],
    reflux: [['喉道回流 · 𝒥 反射', 'THROAT REFLUX · 𝒥 REFLECTION'], ['虫洞喉部 · 里外翻转', 'WORMHOLE THROAT · INSIDE OUT']],
    octant: [['对径八分体 · 旋子路径', 'ANTIPODAL OCTANT · ROTOR PATH'], ['自旋 720° · 双覆叠', 'SPIN 720° · DOUBLE COVER']],
    lift: [['第四坐标 w · 抬升', 'FOURTH COORDINATE w · LIFT'], ['ℝ³ 影子 · ℝ⁴ 抬升', 'ℝ³ SHADOW · ℝ⁴ LIFT']]
  };
  const IMM_NAME = { bottle: ['瓶形浸入', 'bottle immersion'], figure8: ['8 字克莱因环面', 'figure-8 Klein torus'] };
  const pathName = (key) => PATHS[key].name;
  const sampledMin = (quantity) => L(`采样最小 ${quantity}`, `sampled min ${quantity}`);
  const degText = (x) => `${fix(x, abs(x - Math.round(x)) < 0.05 ? 0 : 1)}°`;
  /** The walker angle as text: exact at a whole station, rounded otherwise. */
  const phiText = (g) => (g.st != null ? `φ = ${Math.round(g.phi)}°` : `φ ≈ ${degText(g.phi)}`);
  const lamText = (g, dmax) => {
    if (g.st != null) {
      const q = Qf(Math.round(g.lam * dmax), dmax);
      return `λ = ${fstr(q)}`;
    }
    return `λ ${approx(g.lam, 3)}`;
  };
  function regimeOf(m) {
    const g = m[state.scene];
    const extra = state.scene === 'shadows' ? '-' + state.show : state.scene === 'sewing' ? '-' + state.imm : state.scene === 'reflux' ? '-k' + state.k : state.scene === 'octant' ? '-' + state.path : '';
    return (g.f ? 'moving' : state.scene[0] + g.k) + extra;
  }
  function keyOf(m) {
    switch (state.scene) {
      case 'shadows': {
        const g = m.shadows;
        return g.st != null ? `${STATION_LABEL[g.st]} · κ(q, −q) = 1` : `≈ ${STATION_LABEL[Math.round(g.v)]} · κ(q, −q) = 1`;
      }
      case 'sewing':
        return `χ(𝒦) = 0 + 0 − 0 · ${phiText(m.sewing)}`;
      case 'reflux': {
        const g = m.reflux;
        return `κ([1:${g.kv}], [1:1]) = ${fstr(g.fl.closed)}`;
      }
      case 'octant': {
        const g = m.octant;
        return g.st ? `${pathName(g.path)} · θ = ${g.st.deg}°` : `${pathName(g.path)} · θ ≈ ${degText(g.theta)}`;
      }
      default: {
        const g = m.lift;
        return `Δx = 0 · ${sampledMin('Δw')} ${approx(DC.dwMin, 2)} · ${lamText(g, 4)}`;
      }
    }
  }
  function bigline(m) {
    const key = keyOf(m);
    const reading = state.scene === 'lift' && small() ? kept(key) : `<span class="nb">${key}</span>`;
    return `${L(...SCENE_NAME[state.scene][state.lens])} · ${reading}`;
  }
  /** The fact of the station under the rail of card 1. */
  const shadowFact = (k, say = L) => SHADOW_FACT[k](say);
  function subline(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens;
    if (s === 'shadows') {
      const g = m.shadows,
        k = Math.round(g.v);
      if (g.st == null) return L(`正在从 ${STATION_LABEL[g.k]} 屏移向 ${STATION_LABEL[Math.min(g.k + 1, 4)]} 屏；p 与 −p 仍落在同一个 f(p)。`, `Moving from the ${STATION_LABEL[g.k]} screen to the ${STATION_LABEL[Math.min(g.k + 1, 4)]} screen; p and −p still land on one f(p).`);
      if (tiny) return shadowFact(k);
      if (lens) return L(`${ILLUSION[k][0]}的错觉：欧氏屏把一个射影点画成了 ${SHADOW_PIECES[k]} 块；射影读数仍是 κ(q, −q) = 1。`, `The illusion of ${ILLUSION[k][1]}: the Euclidean screen draws one projective point as ${SHADOW_PIECES[k]} piece${SHADOW_PIECES[k] > 1 ? 's' : ''}; the projective reading is still κ(q, −q) = 1.`);
      return shadowFact(k) + L('。', '.');
    }
    if (s === 'sewing') {
      const g = m.sewing;
      if (g.st == null) return L(`${lamText(g, 2)}，${phiText(g)}：两条带的 χ 仍是 0 与 0。`, `${lamText(g, 2)}, ${phiText(g)}: the two bands still have χ = 0 and 0.`);
      if (tiny) return `${lamText(g, 2)} · ${phiText(g)} · χ = 0 + 0 − 0`;
      if (lens) return L('阴阳缝（MODEL）：阳带与阴带各有一面、一条边，缝在一起就没有边，也分不出内外；行者绕一圈，法向从“外”到了“内”。', 'Yin–yang seam (MODEL): the yang and the yin band each have one face and one edge; sewn together there is no edge and no inside to tell from an outside, and one lap takes the walker normal from outside to inside.');
      if (g.st <= 2) return L(`${lamText(g, 2)}：χ(ℳ₊) = χ(ℳ₋) = 0，公共边界 χ(S¹) = 0${g.st === 2 ? '，缝合后 χ(𝒦) = 0 + 0 − 0 = 0' : ''}。`, `${lamText(g, 2)}: χ(ℳ₊) = χ(ℳ₋) = 0 and the common boundary has χ(S¹) = 0${g.st === 2 ? '; sewn, χ(𝒦) = 0 + 0 − 0 = 0' : ''}.`);
      const lapsDone = g.phi / 360;
      return L(`φ = ${Math.round(g.phi)}°：${lapsDone === 1 ? '回到起点，n · n₀ = −1' : lapsDone === 2 ? '回到起点，n · n₀ = +1' : '行者在半路'}。`, `φ = ${Math.round(g.phi)}°: ${lapsDone === 1 ? 'back at the start with n · n₀ = −1' : lapsDone === 2 ? 'back at the start with n · n₀ = +1' : 'the walker is halfway'}.`);
    }
    if (s === 'reflux') {
      const g = m.reflux;
      if (g.st == null) return L(`${lamText(g, 4)}：球壳正在化开；κ([1:${g.kv}], [1:1]) = ${fstr(g.fl.closed)} 不随 λ 变。`, `${lamText(g, 4)}: the shells are dissolving; κ([1:${g.kv}], [1:1]) = ${fstr(g.fl.closed)} does not change with λ.`);
      if (tiny) return `k = ${g.kv} · κ = ${fstr(g.fl.closed)} · A(k) = A(1/k)`;
      if (lens) return L('虫洞喉部（MODEL）：外侧的大球壳与内侧的小球壳是喉部两边同样大小的圈，穿过喉环就里外翻转。', 'Wormhole throat (MODEL): a large outer shell and a small inner shell are circles of the same size on the two sides of the throat; through the throat ring inside turns into outside.');
      return L(`${lamText(g, 4)}：κ([1:${g.kv}], [1:1]) = κ([${g.kv}:1], [1:1]) = ${fstr(g.fl.closed)}，A(${g.kv}) = A(1/${g.kv}) = ${fstr(g.fl.A)}。`, `${lamText(g, 4)}: κ([1:${g.kv}], [1:1]) = κ([${g.kv}:1], [1:1]) = ${fstr(g.fl.closed)} and A(${g.kv}) = A(1/${g.kv}) = ${fstr(g.fl.A)}.`);
    }
    if (s === 'octant') {
      const g = m.octant,
        st = g.st;
      if (!st) return L(`θ ≈ ${degText(g.theta)}：旋子标量部分 ${approx(g.q0, 3)}。`, `θ ≈ ${degText(g.theta)}: the scalar part of the rotor is ${approx(g.q0, 3)}.`);
      const pw = `(${pathName(g.path)})${sup(st.n)}`;
      if (tiny) return `${pathName(g.path)} · n = ${st.n} · ${st.proj}${st.full ? ` · ${st.sign > 0 ? '+1' : '−1'}` : ''}`;
      if (lens) return L('莫比乌斯带示意（MODEL）：定轴转动 360° 时，空间姿态归位，小旗翻向。720° 时，旋量珠回到起点。', 'Möbius-band illustration (MODEL): the frame returns at 360° about the fixed axis and the flag reverses. At 720° the bead returns to its starting point.');
      return L(`${pw} = ${qstr(st.num)} ~ ${st.proj}${st.full ? `，旋量读 ${st.sign > 0 ? '+1' : '−1'}` : ''}。`, `${pw} = ${qstr(st.num)} ~ ${st.proj}${st.full ? `; the spinor reads ${st.sign > 0 ? '+1' : '−1'}` : ''}.`);
    }
    const g = m.lift;
    if (g.st == null) return `${lamText(g, 4)} · ${sampledMin('λ·Δw')} ${approx(g.lam * DC.dwMin, 3)}`;
    if (tiny) return `${lamText(g, 4)} · Δx = 0 · ${sampledMin('Δw')} ${approx(DC.dwMin, 3)}`;
    if (lens) return L('放大镜中，随 λ 增大，第四坐标 λ·w = λ sin 2u 把所画的瓶颈与瓶壁分开（MODEL）。', 'As λ increases, the fourth coordinate λ·w = λ sin 2u pulls the two sheets apart in the magnifier (MODEL).');
    return L(`${lamText(g, 4)}。追踪的交线上，ℝ³ 中 Δx = 0，Δw 的采样范围约为 [${fix(DC.dwMin, 3)}, ${fix(DC.dwMax, 3)}]。`, `${lamText(g, 4)}. Along the traced crossing, Δx = 0 in ℝ³ and the sampled Δw ranges from about ${fix(DC.dwMin, 3)} to ${fix(DC.dwMax, 3)}.`);
  }
  /** The legend entry of the current point: the amber handle on a live stage, the ink ring that replaces it on a still. */
  const HANDLE_ITEM = () => (TRV.still ? ['ik', L('墨色圆环 · 当前', 'ink ring · active')] : ['am', L('琥珀手柄 · 当前', 'amber handle · current')]);
  function legendItems(m) {
    switch (state.scene) {
      case 'shadows':
        return [
          ['vi', L('射影平面 [0:x:y:z]', 'projective plane [0:x:y:z]')],
          ['cy', L('p · 内 · 正面', 'p · inside · front face')],
          ['mg', L('−p · 外 · 背面', '−p · outside · back face')],
          ['ik', L('f(p) · 屏与投影线', 'f(p) · screens and beams')],
          HANDLE_ITEM()
        ];
      case 'sewing':
        return [
          ['cy', L('阳带 ℳ₊', 'yang band ℳ₊')],
          ['mg', L('阴带 ℳ₋', 'yin band ℳ₋')],
          ['vi', L('太极 S 界 S¹', 'Taiji S-boundary S¹')],
          ['ik', L('行者 · 法向 n、n₀ · 切向场', 'walker · normals n, n₀ · tangent field')],
          HANDLE_ITEM()
        ];
      case 'reflux':
        return [
          ['cy', L('外侧 k > 1', 'outer sheet k > 1')],
          ['mg', L('内侧 k < 1', 'inner sheet k < 1')],
          ['vi', L('喉环 k = 1 · 鱼眼', 'throat ring k = 1 · fish eye')],
          ['ik', L('𝒥 回流路径（墨色细线）', '𝒥 reflux path (thin ink line)')],
          HANDLE_ITEM()
        ];
      case 'octant': {
        // the bead's own colour now: the sign of cos(θ/2), as on the canvas and the "spinor ±1" tag
        const r = spinRole(m.octant.q0),
          rel = { cy: '&gt;', mg: '&lt;', ik: '=' }[r];
        return [
          ['vi', L('八分体 · 孪生体 · 旋量带', 'octant · twin · spinor band')],
          [r, L(`旋量珠 · cos(θ/2) ${rel} 0`, `spinor bead · cos(θ/2) ${rel} 0`)],
          ['ik', L('转轴 · 原位虚框 · 小旗', 'axis · start frame · flag')],
          HANDLE_ITEM()
        ];
      }
      default:
        return [
          ['vi', L('瓶形浸入 · ℝ³ 影子', 'bottle immersion · ℝ³ shadow')],
          ['cy', L('瓶壁一叶 w > 0', 'wall sheet w > 0')],
          ['mg', L('瓶颈一叶 w < 0', 'neck sheet w < 0')],
          ['ik', L('追踪的交线 · w 轴 · Δw', 'traced crossing · w axis · Δw')],
          HANDLE_ITEM()
        ];
    }
  }
  const SCREEN_SAY = [
    ['0D 屏上只剩一个孤立的青点', 'the 0D screen keeps one isolated cyan dot'],
    ['1D 屏上是一条在中间断开的青线', 'the 1D screen shows a cyan line cut in the middle'],
    ['2D 屏上是一块青色正面、品红背面的平片', 'the 2D screen shows a flat patch, cyan in front and magenta behind'],
    ['S² 屏上墨色圆把青色的内与品红的外分开', 'on the S² screen an ink circle splits a cyan inside from a magenta outside'],
    ['套娃屏上是四层紫色同心圆', 'the nested screen shows four violet concentric circles']
  ];
  /** The note of a frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m, scene = state.scene) {
    const two = (zh, en) => [zh, en];
    if (scene === 'shadows') {
      const g = m.shadows;
      if (g.st == null)
        return {
          long: two(`玻璃球上青色的 p 与品红的 −p 正沿大圆移动，始终落到同一个墨色点 f(p) = f(−p)；墨色虚线把它投到正从 ${STATION_LABEL[g.k]} 移向 ${STATION_LABEL[Math.min(g.k + 1, 4)]} 的屏上。`, `On the glass ball the cyan p and the magenta −p move along a great circle and always land on one ink point f(p) = f(−p); the dashed ink beam casts it on the screens, moving from ${STATION_LABEL[g.k]} to ${STATION_LABEL[Math.min(g.k + 1, 4)]}.`),
          fig: two(`p 与 −p 落到同一个 f(p)，影子正从 ${STATION_LABEL[g.k]} 移向 ${STATION_LABEL[Math.min(g.k + 1, 4)]}。`, `p and −p land on one f(p); the shadow moves from ${STATION_LABEL[g.k]} to ${STATION_LABEL[Math.min(g.k + 1, 4)]}.`)
        };
      const k = g.st,
        [a0, b0, c0, d0] = PYTH[k],
        img = STEINER[k].img.map(fstr).join(', '),
        all = g.show === 'all';
      return {
        long: two(
          `中央紫色曲面是射影平面 [0:x:y:z] 的斯坦纳像（同一种颜色、两面无缝）。玻璃球上青色的 p = (${a0}, ${b0}, ${c0})/${d0} 与品红的 −p 落到同一个墨色点 f(p) = f(−p) = (${img})。${all ? '五块屏同时亮着，加粗的那块是' : '只亮着'} ${STATION_LABEL[k]} 屏：${SCREEN_SAY[k][0]}。守住的读数：${shadowFact(k, ZH)}。`,
          `The violet surface in the middle is Steiner's image of the projective plane [0:x:y:z] (one colour, no seam between its faces). On the glass ball the cyan p = (${a0}, ${b0}, ${c0})/${d0} and the magenta −p land on one ink point f(p) = f(−p) = (${img}). ${all ? 'All five screens are lit; the bold one is' : 'Only lit:'} the ${STATION_LABEL[k]} screen: ${SCREEN_SAY[k][1]}. The reading it cannot split: ${shadowFact(k, EN)}.`
        ),
        fig: two(`p 与 −p 落到同一个 f(p)；${SCREEN_SAY[k][0]}。`, `p and −p land on one f(p); ${SCREEN_SAY[k][1]}.`)
      };
    }
    if (scene === 'sewing') {
      const g = m.sewing,
        bottleImm = g.imm === 'bottle',
        through = bottleImm ? two('瓶颈穿过瓶壁的那一点', 'the point where the neck passes through the wall') : two('8 字截面交叉的中心圆', 'the central circle where the figure-8 section crosses itself');
      if (g.st == null)
        return {
          long: two(`${lamText(g, 2)}，${phiText(g)}：青色阳带与品红阴带${g.lam < 1 ? '正在靠拢' : '已经缝合'}，墨色行者带着墨色法向沿阳带的中心线走。`, `${lamText(g, 2)}, ${phiText(g)}: the cyan yang band and the magenta yin band are ${g.lam < 1 ? 'closing in' : 'sewn'}, and the ink walker carries its ink normal along the core of the yang band.`),
          fig: two(`${lamText(g, 2)}，${phiText(g)}。`, `${lamText(g, 2)}, ${phiText(g)}.`)
        };
      const k = g.st;
      if (k === 0)
        return {
          long: two(`${IMM_NAME[g.imm][0]}的两半分开：青色阳带 ℳ₊ 与品红阴带 ℳ₋ 各是一条莫比乌斯带，各自只有一条紫色边界圆，一种颜色涂满两面也没有接缝。χ(ℳ₊) = χ(ℳ₋) = 0。`, `The two halves of the ${IMM_NAME[g.imm][1]} apart: the cyan yang band ℳ₊ and the magenta yin band ℳ₋ are Möbius bands, each with one violet boundary circle, and one colour covers both faces of each without a seam. χ(ℳ₊) = χ(ℳ₋) = 0.`),
          fig: two('阳带 ℳ₊ 与阴带 ℳ₋ 分开，各有一条紫色边界圆。', 'The yang band ℳ₊ and the yin band ℳ₋ apart, each with one violet boundary circle.')
        };
      if (k === 1)
        return {
          long: two('λ = 1/2：两条带彼此靠拢，两条紫色边界圆一前一后，还差一半就重合。', 'λ = 1/2: the two bands close in; their violet boundary circles, one ahead of the other, are halfway to meeting.'),
          fig: two('λ = 1/2：两条紫色边界圆正在靠拢。', 'λ = 1/2: the two violet boundary circles close in.')
        };
      if (k === 2)
        return {
          long: two('λ = 1：两条带沿同一条紫色太极 S 界缝成没有边的克莱因瓶 𝒦，χ(𝒦) = 0 + 0 − 0 = 0；墨色小箭头是处处不为零的切向场 ∂/∂u。墨色行者站在阳带中心线的起点，墨色法向 n₀ 指向一侧。', 'λ = 1: the two bands are sewn along one violet Taiji S-boundary into the edgeless Klein bottle 𝒦, χ(𝒦) = 0 + 0 − 0 = 0; the small ink arrows are the tangent field ∂/∂u, nowhere zero. The ink walker stands at the start of the core of the yang band with its ink normal n₀ pointing to one side.'),
          fig: two('缝成克莱因瓶 𝒦：χ = 0 + 0 − 0 = 0，墨色切向场处处不为零。', 'Sewn into the Klein bottle 𝒦: χ = 0 + 0 − 0 = 0, the ink tangent field nowhere zero.')
        };
      if (k === 4)
        return {
          long: two(`φ = 360°：行者走满一圈，经过${through[0]}，回到出发的同一点；墨色法向 n 却与虚线 n₀ 相反，n · n₀ = −1。这张面上没有“外”与“内”之分。`, `φ = 360°: the walker has gone once round, through ${through[1]}, and is back at the very point it started from; the ink normal n is opposite to the dashed n₀, n · n₀ = −1. This surface has no outside to tell from an inside.`),
          fig: two('φ = 360°：回到同一点，法向 n 与虚线 n₀ 相反。', 'φ = 360°: back at the same point, the normal n opposite to the dashed n₀.')
        };
      if (k === 6)
        return {
          long: two('φ = 720°：第二圈走完，墨色法向 n 与虚线 n₀ 重合，n · n₀ = +1。', 'φ = 720°: the second lap is done and the ink normal n lies on the dashed n₀, n · n₀ = +1.'),
          fig: two('φ = 720°：法向 n 回到 n₀。', 'φ = 720°: the normal n is back on n₀.')
        };
      return {
        long: two(`${phiText(g)}：行者在第 ${k < 5 ? '一' : '二'} 圈的半路，墨色法向随曲面连续转动。`, `${phiText(g)}: the walker is halfway through its ${k < 5 ? 'first' : 'second'} lap, the ink normal turning smoothly with the surface.`),
        fig: two(`${phiText(g)}：行者在半路。`, `${phiText(g)}: the walker is halfway.`)
      };
    }
    if (scene === 'reflux') {
      const g = m.reflux,
        kk = g.kv,
        fid = fstr(g.fl.closed);
      if (g.st == null)
        return {
          long: two(`${lamText(g, 4)}：套娃球壳正在化开，赤道环向喉道漏斗滑去；[1:${kk}] 与 [${kk}:1] 到喉环的保真度都是 ${fid}。`, `${lamText(g, 4)}: the nested shells are dissolving and their equators slide towards the throat funnel; [1:${kk}] and [${kk}:1] both have fidelity ${fid} to the throat ring.`),
          fig: two(`${lamText(g, 4)}：球壳正在化开。`, `${lamText(g, 4)}: the shells are dissolving.`)
        };
      if (g.st === 0)
        return {
          long: two(`λ = 0：九层套娃球壳（只画远离你的那半），品红的在内（k < 1），紫色的是 k = 1，青色的在外（k > 1）；加粗的一对是 [1:${kk}] 与 [${kk}:1]。`, `λ = 0: nine nested shells (only their far halves), magenta inside (k < 1), violet at k = 1 and cyan outside (k > 1); the bold pair is [1:${kk}] and [${kk}:1].`),
          fig: two(`λ = 0：套娃球壳，加粗的是 [1:${kk}] 与 [${kk}:1]。`, `λ = 0: nested shells, the bold pair [1:${kk}] and [${kk}:1].`)
        };
      if (g.st === 4)
        return {
          long: two(`λ = 1：球壳的赤道都落到同一张喉道漏斗上，品红的内侧一叶与青色的外侧一叶在紫色喉环（k = 1）相接。𝒥 沿墨色细线把青环 [1:${kk}] 换成品红环 [${kk}:1]：两环一样大，到喉环的保真度都是 ${fid}。`, `λ = 1: the equators of the shells all lie on one throat funnel, the magenta inner sheet and the cyan outer sheet joined at the violet throat ring (k = 1). Along the thin ink path 𝒥 exchanges the cyan ring [1:${kk}] and the magenta ring [${kk}:1]: the two rings are equally large and both have fidelity ${fid} to the throat ring.`),
          fig: two(`λ = 1：[1:${kk}] 与 [${kk}:1] 是喉部两侧一样大的环，保真度都是 ${fid}。`, `λ = 1: [1:${kk}] and [${kk}:1] are equal rings on the two sides of the throat, both of fidelity ${fid}.`)
        };
      return {
        long: two(`${lamText(g, 4)}：球壳变淡，赤道环正滑向漏斗；漏斗渐显。`, `${lamText(g, 4)}: the shells fade, their equators slide towards the funnel, and the funnel appears.`),
        fig: two(`${lamText(g, 4)}：球壳化向漏斗。`, `${lamText(g, 4)}: the shells turn into the funnel.`)
      };
    }
    if (scene === 'octant') {
      const g = m.octant,
        st = g.st;
      if (!st)
        return {
          long: two(`θ ≈ ${degText(g.theta)}：紫色八分体与对径孪生体一起绕墨色轴转动，紫色带的小旗在横截面内转过半角：cos(θ/2) > 0 时青色，cos(θ/2) < 0 时品红。`, `θ ≈ ${degText(g.theta)}: the violet octant and its antipodal twin turn together about the ink axis, while the flag on the violet band turns through half the angle in its cross-section: cyan while cos(θ/2) > 0, magenta while cos(θ/2) < 0.`),
          fig: two(`θ ≈ ${degText(g.theta)}。`, `θ ≈ ${degText(g.theta)}.`)
        };
      const pw = `(${pathName(g.path)})${sup(st.n)}`;
      // the bead's colour at this station, by the sign of cos(θ/2) (exactly 0 at 180° and 540°)
      const bead = {
        cy: ['青色旋量珠（cos(θ/2) > 0）', 'the cyan spinor bead (cos(θ/2) > 0)'],
        mg: ['品红旋量珠（cos(θ/2) < 0）', 'the magenta spinor bead (cos(θ/2) < 0)'],
        ik: ['墨色旋量珠（cos(θ/2) = 0，正在中心圆所在的平面上）', 'the ink spinor bead (cos(θ/2) = 0, in the plane of the core circle)']
      }[spinRole(g.q0)];
      if (st.n === 0)
        return {
          long: two('θ = 0：紫色八分体 (+,+,+) 与它的对径孪生体 (−,−,−) 由墨色虚线连接，对应视界上的同一组射影方向；青色旋量珠在紫色带边界的起点，cos(θ/2) = 1。', 'θ = 0: the violet octant (+,+,+) and its antipodal twin (−,−,−) have tips joined by dashed ink lines to mark the same projective directions on the horizon; the cyan spinor bead, cos(θ/2) = 1, sits at the starting point on the boundary of the violet band.'),
          fig: two('θ = 0：八分体与对径孪生体，旋量珠在边界的起点。', 'θ = 0: the octant and its twin, the spinor bead at its starting point on the boundary.')
        };
      if (st.full && st.sign < 0)
        return {
          long: two(`θ = ${st.deg}°：八分体回到墨色虚框的原位，${pw} = ${qstr(st.num)} ~ ${st.proj} 是出发时的同一个射影点；紫色带上的旋量珠到了核心圈的另一侧，成了品红（cos(θ/2) = −1），小旗反向，旋量读 −1。`, `θ = ${st.deg}°: the octant is back in the dashed ink frame, and ${pw} = ${qstr(st.num)} ~ ${st.proj} is the projective point it started from; the spinor bead has moved to the opposite side of the band's core and is magenta (cos(θ/2) = −1), its flag reversed, and the spinor reads −1.`),
          fig: two(`θ = ${st.deg}°：八分体回到原位，旋量珠在核心圈的另一侧，读 −1。`, `θ = ${st.deg}°: the octant is back in place, the spinor bead on the opposite side of the core, reading −1.`)
        };
      if (st.full)
        return {
          long: two(`θ = ${st.deg}°：${pw} = ${qstr(st.num)} ~ ${st.proj}，八分体在原位，旋量珠也回到边界的起点、重新是青色（cos(θ/2) = 1），旋量读 +1。`, `θ = ${st.deg}°: ${pw} = ${qstr(st.num)} ~ ${st.proj}; the octant is in place and the spinor bead is back at its starting point on the boundary and cyan again (cos(θ/2) = 1), the spinor reading +1.`),
          fig: two(`θ = ${st.deg}°：八分体与旋量珠都回到起点，读 +1。`, `θ = ${st.deg}°: the octant and the spinor bead are both back, reading +1.`)
        };
      return {
        long: two(`θ = ${st.deg}°：${pw} = ${qstr(st.num)} ~ ${st.proj}；八分体与孪生体绕墨色轴转到新的位置，${bead[0]}在带上走了 ${st.deg}°。`, `θ = ${st.deg}°: ${pw} = ${qstr(st.num)} ~ ${st.proj}; the octant and its twin have turned about the ink axis to a new place, and ${bead[1]} has run ${st.deg}° along the band.`),
        fig: two(`θ = ${st.deg}°：${st.proj}。`, `θ = ${st.deg}°: ${st.proj}.`)
      };
    }
    const g = m.lift;
    if (g.st == null)
      return {
        long: two(`${lamText(g, 4)}：放大镜里青色瓶壁与品红瓶颈正沿墨色 w 轴分开。`, `${lamText(g, 4)}: in the magnifier the cyan wall and the magenta neck move apart along the ink w axis.`),
        fig: two(`${lamText(g, 4)}：两叶正在分开。`, `${lamText(g, 4)}: the sheets move apart.`)
      };
    if (g.st === 0)
      return {
        long: two('λ = 0：紫色瓶形浸入的瓶颈从瓶壁穿过，墨色小圈是追踪的交线，两叶在 ℝ³ 里重合，Δx = 0。放大镜里青色瓶壁与品红瓶颈正相交。', 'λ = 0: the neck of the violet bottle immersion passes through the wall; the small ink ring traces the crossing where the two sheets coincide in ℝ³, Δx = 0. In the magnifier the cyan wall and the magenta neck cross.'),
        fig: two('λ = 0：瓶颈穿墙，Δx = 0。', 'λ = 0: the neck pierces the wall, Δx = 0.')
      };
    return {
      long: two(`${lamText(g, 4)}：放大镜里用 λ·w（w = sin 2u）把两叶沿墨色 w 轴抬开。青色瓶壁的 w ≈ ${fix(wOf(DC_TOP.u1), 2)}，品红瓶颈的 w ≈ ${fix(wOf(DC_TOP.u2), 2)}。墨色虚线标出 λ·Δw。追踪交线的采样最小 Δw 约为 ${fix(DC.dwMin, 3)}。`, `${lamText(g, 4)}: the magnifier shows the two sheets displaced along the ink w axis by λ·w, with w = sin 2u. The cyan wall has w ≈ ${fix(wOf(DC_TOP.u1), 2)} and the magenta neck has w ≈ ${fix(wOf(DC_TOP.u2), 2)}. Dashed ink lines mark λ·Δw. The smallest sampled Δw on the traced crossing is about ${fix(DC.dwMin, 3)}.`),
      fig: two(`${lamText(g, 4)} · 两叶沿 w 轴分开，采样最小 Δw ${approx(DC.dwMin, 3)}`, `${lamText(g, 4)} · Sheets separated along w, sampled min Δw ${approx(DC.dwMin, 3)}`)
    };
  }

  /* ---------- labels ---------- */
  function tags(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens;
    const N = (key, p, html, cls) => sc.tag(key, p, kept(html), 'raw backed ' + cls, { occlude: false });
    if (s === 'shadows') {
      const g = m.shadows,
        p = g.p;
      N('p', offOut(TURN_SH(scale(p, RG)), C0, 16), 'p', 'c-cy');
      N('mp', offOut(TURN_SH(scale(p, -RG)), C0, 16), '−p', 'c-mg');
      if (!tiny) N('f', off(roman(p), 0, -16), 'f(p) = f(−p)', 'c-ik');
      SCREENS.forEach((S, k) => {
        const w = screenWeight(g, k);
        if (w < 0.3) return;
        N('scr' + k, add(add(S.c, scale(S.out, SCR_H * 1.12)), scale(S.ev, k === 0 ? SCR_H * 0.3 : 0)), L(...SHADOW_NAME[lens][k]), 'c-ik');
      });
      if (!tiny) N('rp2', off([0, 0, RG], 0, 16), lens ? L('同一个射影点', 'one projective point') : 'ℝP² · [w:x:y:z] ≡ [−w:−x:−y:−z]', 'c-vi');
    }
    if (s === 'sewing') {
      const g = m.sewing,
        im = IMM[g.imm],
        sP = bandShift(im, g.lam, 1),
        sM = bandShift(im, g.lam, -1),
        mid = g.imm === 'bottle' ? [0.9, PI / 2] : [PI * 0.75, PI / 3],
        midM = g.imm === 'bottle' ? [0.9, 1.5 * PI] : [PI * 1.75, PI + PI / 3];
      N('mp', offOut(add(im.f(mid[0], mid[1]), sP), C0, 26), lens ? L('阳 ℳ₊', 'yang ℳ₊') : 'ℳ₊ · χ = 0', 'c-cy');
      N('mm', offOut(add(im.f(midM[0], midM[1]), sM), C0, 26), lens ? L('阴 ℳ₋', 'yin ℳ₋') : 'ℳ₋ · χ = 0', 'c-mg');
      N('s1', offOut(im.f(g.imm === 'bottle' ? 2.1 : PI * 1.25, im.edge), C0, 30), lens ? L('太极 S 界 · 两半各 1/2', 'Taiji S-boundary · halves of 1/2') : 'S¹ · χ = 0', 'c-vi');
      const w = walkerAt(im, g.phi, g.lam);
      N('n', add(w.p, scale(w.n, 0.44)), g.st != null && g.phi % 360 === 0 && g.phi > 0 ? (g.phi === 360 ? 'n = −n₀' : 'n = n₀') : 'n', 'c-ik');
      if (g.lam > 0.99 && !tiny) N('chi', off([0, 0, g.imm === 'bottle' ? 1.12 : 0.62], 0, 18), lens ? L('没有内外', 'no inside, no outside') : '𝒦 · χ = 0 + 0 − 0', 'c-vi');
    }
    if (s === 'reflux') {
      const g = m.reflux,
        kk = g.kv,
        az = AZ_OF.reflux;
      const at = (x) => {
        const { r, z } = shellRing(x, g.lam);
        return [r * cs(az), r * sn(az), z];
      };
      N('kout', offOut(at(kk), C0, 22), `[1:${kk}]`, 'c-cy');
      if (kk !== 1) N('kin', offOut(at(1 / kk), C0, 22), `[${kk}:1]`, 'c-mg');
      N('throat', offOut(funnelAt(0, az + PI * 0.75), C0, 26), lens ? L('喉环 · 鱼眼', 'throat ring · fish eye') : L('喉环 [1:1]', 'throat [1:1]'), 'c-vi');
      if (!tiny) N('fid', off([0, 0, -1.15], 0, -10), `κ = ${fstr(g.fl.closed)}`, 'c-ik');
    }
    if (s === 'octant') {
      const g = m.octant,
        pa = PATHS[g.path],
        M = rotM(quatOf(pa.axis, g.theta));
      N('oct', offOut(apply(M, scale(unit([1, 1, 1]), RO * 0.9)), C0, 22), lens ? L('八分体', 'octant') : 'ℰ<sub>1/8</sub> (+,+,+)', 'c-vi');
      if (!tiny) N('twin', offOut(apply(M, scale(unit([1, 1, 1]), -RO * 0.9)), C0, 22), '(−,−,−)', 'c-vi');
      N('axis', off(scale(pa.axis, 1.34), 0, 14), pathName(g.path), 'c-ik');
      const b = bandAt(pa.axis, g.theta * DEG),
        bead = add(b.core, scale(b.W, WB));
      const st = g.st;
      N('sign', offOut(bead, C0, 22), st && st.full ? (st.sign > 0 ? L('旋量 +1', 'spinor +1') : L('旋量 −1', 'spinor −1')) : st ? `κ<sub>spin</sub> = ${r2str(st.kspin)}` : `κ<sub>spin</sub> ${approx((1 + g.q0) / 2, 3)}`, st && st.full ? (st.sign > 0 ? 'c-cy' : 'c-mg') : 'c-ik');
    }
    if (s === 'lift') {
      const g = m.lift,
        D = sc.facing(),
        side = unit(cross(sub(CI, DC_CENTRE), D));
      N('dc', offOut(DC_CENTRE, [0.4, 0, 0.2], 34), 'Δx = 0', 'c-ik');
      N('wall', offOut(magnify(Bw(0.47, 0.16), 0.47, g.lam), CI, 26), lens ? L('瓶壁 · w > 0', 'wall · w > 0') : `w ≈ ${fix(wOf(DC_TOP.u1), 2)}`, 'c-cy');
      N('neck', offOut(magnify(Bw(2.6, PI), 2.6, g.lam), CI, 30), lens ? L('瓶颈 · w < 0', 'neck · w < 0') : `w ≈ ${fix(wOf(DC_TOP.u2), 2)}`, 'c-mg');
      N('w', off(add(add(CI, scale(side, -0.78)), scale(W_HAT, 1.34 * HI)), 0, 12), 'w', 'c-ik');
      if (!tiny) N('mag', off(add(CI, [0, 0, RGL]), 0, 14), L(`放大 ×${fix(MG, 0)}`, `magnified ×${fix(MG, 0)}`), 'c-ik');
    }
  }
  /** A relation and its digits stay on one line; ‖ and the script capitals use the data face. */
  const kept = (html) => String(html).replace(/(?:&lt;|[=≈≥≤]) −?\d[\d./]*/g, '<span class="nb">$&</span>');
  const ACTS = {
    shadows: ['下一块影子 ▸', 'Next shadow ▸'],
    sewing: ['下一站 ▸', 'Next station ▸'],
    reflux: ['下一个 λ ▸', 'Next λ ▸'],
    octant: ['下一步 ▸', 'Next step ▸'],
    lift: ['下一个抬升 ▸', 'Next lift ▸']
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
  const grow = ([x0, x1, y0, y1], d) => [x0 - d, x1 + d, y0 - d, y1 + d];
  const ball = (c, r) => [
    ...range(12).map((k) => add(c, [r * cs((TAU * k) / 12), r * sn((TAU * k) / 12), 0])),
    ...range(12).map((k) => add(c, [r * cs((TAU * k) / 12), 0, r * sn((TAU * k) / 12)])),
    ...range(12).map((k) => add(c, [0, r * cs((TAU * k) / 12), r * sn((TAU * k) / 12)]))
  ];
  /** The outline of each immersion with both bands at their widest gap, sampled once. */
  const IMM_HULL = Object.fromEntries(
    Object.entries(IMM).map(([k, im]) => {
      const pts = [];
      for (let i = 0; i <= 24; i++)
        for (let j = 0; j < 24; j++) {
          const u = lerp(im.u[0], im.u[1], i / 24),
            v = (TAU * j) / 24,
            p = im.f(u, v),
            inPlus = v > im.plus[0] + TINY && v < im.plus[1] - TINY || (k === 'figure8' && (v < PI / 2 || v > 1.5 * PI));
          pts.push(add(p, scale(im.shift, (inPlus ? 1 : -1) * im.gapLen)));
          pts.push(p);
        }
      return [k, pts];
    })
  );
  const BOTTLE_HULL = (() => {
    const pts = [];
    for (let i = 0; i <= 24; i++) for (let j = 0; j < 24; j++) pts.push(Bw((PI * i) / 24, (TAU * j) / 24));
    return pts;
  })();
  /* each card's outline does not depend on its rail, so the picture keeps its place while the rail moves */
  const SIDE = {
    shadows: () => grow(around([...SCREENS.flatMap((S, k) => [onScreen(k, -1, -1), onScreen(k, 1, -1), onScreen(k, 1, 1), onScreen(k, -1, 1), add(S.c, scale(S.out, SCR_H * 1.35))]), ...ball(C0, RG)]), 0.05),
    sewing: () => grow(around(IMM_HULL[state.imm]), 0.12),
    reflux: () => grow(around([...ball(C0, 1.1), ...range(16).flatMap((k) => [funnelAt(SMAX, (TAU * k) / 16), funnelAt(-SMAX, (TAU * k) / 16)])]), 0.08),
    octant: () => grow(around([...ball(C0, RB + WB), [0, 0, 1.4], [0, 0, -1.4]]), 0.06),
    lift: () => grow(around([...BOTTLE_HULL, ...ball(CI, RGL)]), 0.08)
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
    const key = [state.scene, state.lens, state.imm, document.documentElement.dataset.lang, W, H, TRV.still].join();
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
      case 'shadows': {
        const { k, f } = split(v, 4),
          a = onScreen(k, 0, -0.62),
          b = onScreen(Math.min(k + 1, 4), 0, -0.62);
        return add(scale(a, 1 - f), scale(b, f));
      }
      case 'sewing': {
        const g = ms.sewing,
          w = walkerAt(IMM[g.imm], g.phi, g.lam);
        return add(w.p, scale(w.n, 0.012));
      }
      case 'reflux': {
        const { r, z } = shellRing(ms.reflux.kv, ms.reflux.lam),
          az = AZ_OF.reflux;
        return [r * cs(az), r * sn(az), z];
      }
      case 'octant': {
        const pa = PATHS[state.path],
          b = bandAt(pa.axis, ms.octant.theta * DEG);
        return add(b.core, scale(b.W, WB));
      }
      default:
        return magnify(Bw(DC_TOP.u1, DC_TOP.v1), DC_TOP.u1, ms.lift.lam);
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawShadows(m, w.shadows);
    drawSewing(m, w.sewing);
    drawReflux(m, w.reflux);
    drawOctant(m, w.octant);
    drawLift(m, w.lift);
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
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot'),
      s = state.scene;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const narrow = cv.clientWidth < 300;
    const NOW = [P.sigma, L('当前', 'current'), 'ring'];
    if (s === 'shadows') {
      const g0 = m.shadows;
      $('plotTitle').innerHTML = L('每块欧氏影子把一个射影点拆成几块，射影读数 κ(q, −q) 始终是 1', 'How many pieces each Euclidean shadow splits one projective point into; the projective reading κ(q, −q) stays 1');
      $('plotMeta').innerHTML = kept(g0.st != null ? `${STATION_LABEL[g0.st]} · ${SHADOW_PIECES[g0.st]}` : `≈ ${STATION_LABEL[Math.round(g0.v)]}`);
      strip(cv, [[P.magenta, L('影子块数', 'pieces'), 'dot'], [P.cyan, 'κ(q, −q) = 1'], NOW], [-0.3, 4.3], 0, 4.4, { xTicks: STATION_LABEL.map((t, i) => [i, narrow && i === 4 ? 'S²⊂' : t]), yTicks: [[0, '0'], [1, '1'], [2, '2'], [4, '4']] }, (g) => {
        g.hline(1, P.cyan, { width: 2 });
        SHADOW_PIECES.forEach((n, i) => {
          g.line([[i - 0.32, n], [i + 0.32, n]], P.magenta, { width: 2.2 });
          g.dot(i, n, P.magenta, 3.6);
        });
        const k = Math.round(g0.v);
        nowMark(g, g0.v, SHADOW_PIECES[clamp(k, 0, 4)]);
      });
    } else if (s === 'sewing') {
      const g0 = m.sewing;
      $('plotTitle').innerHTML = L('缝合与行者：缝隙 1 − λ 闭合，χ 守在 0；回到起点时 n · n₀ 依次是 −1、+1', 'Sewing and the walker: the gap 1 − λ closes while χ stays 0; on return n · n₀ is −1, then +1');
      $('plotMeta').innerHTML = kept(`${lamText(g0, 2)} · ${phiText(g0)}`);
      strip(cv, [[P.magenta, L('缝隙 1 − λ', 'gap 1 − λ')], [P.violet, 'χ = 0'], [P.ink, L('回到起点的 n · n₀', 'n · n₀ on return'), 'dot'], [P.cyan, L('半角 cos(φ/2)', 'half angle cos(φ/2)'), 'dash'], NOW], [0, 6], -1.15, 1.15, { xTicks: narrow ? [[0, '0'], [2, 'λ = 1'], [4, '360°'], [6, '720°']] : [[0, 'λ = 0'], [1, '1/2'], [2, 'λ = 1'], [3, '180°'], [4, '360°'], [5, '540°'], [6, '720°']], yTicks: [[-1, '−1'], [0, '0'], [1, '1']] }, (g) => {
        g.hline(0, P.violet, { width: 2 });
        g.line(sample(60, (t) => [2 * t, 1 - t]).concat([[6, 0]]), P.magenta, { width: 2 });
        g.line(sample(120, (t) => [2 + 4 * t, cs((4 * t * PI) / 2)]), P.cyan, { width: 1.6, dash: [5, 4] });
        RETURN[g0.imm].forEach((r) => g.dot(2 + 2 * r.laps, r.dot, P.ink, 4));
        g.dot(2, 1, P.ink, 4);
        nowMark(g, g0.v, g0.v <= 2 ? 1 - g0.lam : cs((g0.phi * DEG) / 2));
      });
    } else if (s === 'reflux') {
      const g0 = m.reflux;
      $('plotTitle').innerHTML = L('喉道两侧：保真度 κ([1:k], [1:1]) 在 k 与 1/k 相同，喉部 k = 1 处取到 1，射流 1 − η²/4', 'Both sides of the throat: the fidelity κ([1:k], [1:1]) is the same at k and 1/k and reaches 1 at the throat k = 1, with jet 1 − η²/4');
      $('plotMeta').innerHTML = kept(`k = ${g0.kv} · κ = ${fstr(g0.fl.closed)}`);
      strip(cv, [[P.cyan, L('保真度 · k > 1', 'fidelity · k > 1')], [P.magenta, 'k < 1', 'dot'], [P.ink, L('喉部射流', 'throat jet'), 'dash'], NOW], [-SMAX - 0.1, SMAX + 0.1], 0.4, 1.04, { xTicks: (narrow ? [1 / 8, 1, 8] : [1 / 8, 1 / 4, 1 / 2, 1, 2, 4, 8]).map((x) => [Math.log(x), SHELL_TEXT[SHELLS.indexOf(x)]]), yTicks: [[0.5, '1/2'], [1, '1']] }, (g) => {
        g.line(sample(160, (t) => { const s0 = lerp(-SMAX, SMAX, t); return [s0, fidF(Math.exp(s0))]; }), P.cyan, { width: 2 });
        g.line(sample(60, (t) => { const s0 = lerp(-0.9, 0.9, t), k = Math.exp(s0); return [s0, 1 - (k - 1) ** 2 / 4]; }), P.ink, { width: 1.3, dash: [4, 3] });
        SHELLS.forEach((x) => g.dot(Math.log(x), fidF(x), x < 1 ? P.magenta : x > 1 ? P.cyan : P.violet, 3.4));
        nowMark(g, Math.log(g0.kv), fidF(g0.kv));
      });
    } else if (s === 'octant') {
      const g0 = m.octant,
        mx = octMax(g0.path) * PATHS[g0.path].deg;
      $('plotTitle').innerHTML = L('沿定轴路径，空间姿态在 360° 归位，cos(θ/2) 在 720° 回到 +1', 'On the fixed-axis path, the frame returns at 360° and cos(θ/2) returns to +1 at 720°');
      $('plotMeta').innerHTML = kept(g0.st ? `θ = ${g0.st.deg}°` : `θ ≈ ${degText(g0.theta)}`);
      strip(cv, [[P.violet, L('八分体转动 (1 + 2cos θ)/3', 'octant turn (1 + 2cos θ)/3')], [P.cyan, L('旋子标量 cos(θ/2)', 'rotor scalar cos(θ/2)')], NOW], [0, mx], -1.1, 1.1, { xTicks: [[0, '0°'], [360, '360°'], [720, '720°']].concat(narrow ? [] : [[180, '180°'], [540, '540°']]), yTicks: [[-1, '−1'], [0, '0'], [1, '1']] }, (g) => {
        g.hline(0, P.dim, { dash: [2, 3] });
        g.line(sample(240, (t) => [mx * t, (1 + 2 * cs(mx * t * DEG)) / 3]), P.violet, { width: 2 });
        g.line(sample(240, (t) => [mx * t, cs((mx * t * DEG) / 2)]), P.cyan, { width: 2 });
        OCT[g0.path].forEach((st) => g.dot(st.deg, cs((st.deg * DEG) / 2), P.cyan, 3));
        nowMark(g, g0.theta, g0.q0);
      });
    } else {
      const g0 = m.lift;
      $('plotTitle').innerHTML = L('追踪交线上的采样 · 两叶在 ℝ³ 重合（Δx = 0）', 'Samples along the traced crossing · The sheets coincide in ℝ³ (Δx = 0)');
      $('plotMeta').innerHTML = kept(`${lamText(g0, 4)} · ${sampledMin('λ·Δw')} ${approx(g0.lam * DC.dwMin, 3)}`);
      strip(cv, [[P.cyan, 'Δw'], [P.magenta, 'Δx'], [P.ink, 'λ·Δw', 'dash'], NOW], [0, 360], 0, 2, { xTicks: [[0, '0°'], [90, '90°'], [180, '180°'], [270, '270°'], [360, '360°']], yTicks: [[0, '0'], [1, '1'], [2, '2']] }, (g) => {
        g.line(DC.pts.map((p) => [p.v2 / DEG, p.dw]), P.cyan, { width: 2 });
        g.line([[0, 0], [360, 0]], P.magenta, { width: 2.4 });
        g.line(DC.pts.map((p) => [p.v2 / DEG, g0.lam * p.dw]), P.ink, { width: 1.3, dash: [4, 3] });
        nowMark(g, DC_TOP.v2 / DEG, g0.lam * DC_TOP.dw);
      });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'shadows':
        return L(`射影点是 q 与 −q 的同一类：κ(q, −q) = 1，而带符号的读数 (1 + ⟨q̂, −q̂⟩)/2 = 0 说明 q 与 −q 是两个不同的单位四元数，x ↦ p x q 只在公共符号下决定 (p, q)。八面体是球面：赤道圈分出两块，各 V − E + F = 1；模去对径后是 ℝP²（V − E + F = ${RP2.chi}），同一条圈只留下 ${RP2.split.count} 块，定向上链有 ${RP2_ORIENT.flips} 处翻转、找不到整体定向。`, `A projective point is the class of q and −q: κ(q, −q) = 1, while the signed reading (1 + ⟨q̂, −q̂⟩)/2 = 0 shows that q and −q are two distinct unit quaternions, and x ↦ p x q fixes (p, q) only up to a common sign. The octahedron is a sphere: its equator cycle leaves two regions with V − E + F = 1 each; modulo antipodes it is ℝP² (V − E + F = ${RP2.chi}), where the same cycle leaves ${RP2.split.count} region and the orientation cochain has ${RP2_ORIENT.flips} flip${RP2_ORIENT.flips === 1 ? '' : 's'} with no global orientation.`);
      case 'sewing':
        return L(`网格模型 8 × 6：χ(𝒦) = ${EULER.klein.V} − ${EULER.klein.E} + ${EULER.klein.F} = ${EULER.klein.chi}，χ(ℳ₊) = ${EULER.plus.chi}、χ(ℳ₋) = ${EULER.minus.chi}，公共边界 ${EULER.plus.loops} 条圈、χ = ${EULER.seam}。定向上链沿 ℳ₊ 中心行之和为 ${EULER.orient.sum}（mod 2）；若它是 d₀s，闭链和应为 0，所以没有整体定向。`, `Grid model 8 × 6: χ(𝒦) = ${EULER.klein.V} − ${EULER.klein.E} + ${EULER.klein.F} = ${EULER.klein.chi}, χ(ℳ₊) = ${EULER.plus.chi} and χ(ℳ₋) = ${EULER.minus.chi}, with a common boundary of ${EULER.plus.loops} circle and χ = ${EULER.seam}. The orientation cochain sums to ${EULER.orient.sum} (mod 2) along the core row of ℳ₊; were it d₀s, its sum round a closed chain would be 0, so there is no global orientation.`);
      case 'reflux':
        return L(`𝒥(q) = q̄ i 把 (1, 2, 3, 4) 送到 ${J_KEEP.formula}（另一种次序 i q̄ 给出 ${J_KEEP.other}），det 𝒥 = ${String(J_DET).replace('-', '−')}，在 ${J_KEEP.all} 对整数四元数上保持 κ ${J_KEEP.ok}/${J_KEEP.all}。喉部射流 f(1 + η) ≡ ${tuple(THROAT_JET)}（mod η³）：k = 1 是驻定的极大。`, `𝒥(q) = q̄ i sends (1, 2, 3, 4) to ${J_KEEP.formula} (the other order i q̄ gives ${J_KEEP.other}), det 𝒥 = ${String(J_DET).replace('-', '−')}, and it keeps κ on ${J_KEEP.ok}/${J_KEEP.all} pairs of integer quaternions. The jet at the throat is f(1 + η) ≡ ${tuple(THROAT_JET)} (mod η³): k = 1 is a stationary maximum.`);
      case 'octant':
        return L(`八分体的 x、y 两条棱上的四分之一转子 1 + i、1 + j 与 1 组成的三元组 detGram3 = ${fstr(GRAM_ORTHO)}。单位旋子 q 与 −q 给出同一个转动 x ↦ q x q̄。沿所选定轴路径转过 360° 时 κ<sub>spin</sub>(1, q) = 0，720° 时为 1。`, `The triad of 1 with the quarter-turn rotors 1 + i and 1 + j about the x and y edges of the octant has detGram3 = ${fstr(GRAM_ORTHO)}. Unit rotors q and −q give the same turn x ↦ q x q̄. On the chosen fixed-axis path, at 360° κ<sub>spin</sub>(1, q) = 0, and at 720° it is 1.`);
      default:
        return L(`以 ${DC.pts.length - 1} 个等分步长追踪一圈，首尾都取样。牛顿残差的最大值约为 ${sciText(DC.res)}。样本中瓶壁 w 的范围约为 [${fix(DC.wWall[0], 3)}, ${fix(DC.wWall[1], 3)}]，瓶颈约为 [${fix(DC.wNeck[0], 3)}, ${fix(DC.wNeck[1], 3)}]。在 ${PAIRS.grid} 参数网格上，按像坐标分别在 ℝ³ 和 ℝ⁴ 中分桶。只计入同一边长为 ${PAIRS.h} 的桶内、按接缝粘合计算的参数距离 ≥ 0.3、欧氏距离 &lt; ${PAIRS.h} 的点对。ℝ³ 有 ${PAIRS.three} 对，λ = 1 的 ℝ⁴ 有 ${PAIRS.four} 对。`, `One circuit is sampled in ${DC.pts.length - 1} equal angular steps, including both endpoints. The largest Newton residual is about ${sciText(DC.res)}. The sampled w ranges are about [${fix(DC.wWall[0], 3)}, ${fix(DC.wWall[1], 3)}] for the wall and [${fix(DC.wNeck[0], 3)}, ${fix(DC.wNeck[1], 3)}] for the neck. On the ${PAIRS.grid} parameter grid, the image points are bucketed separately in ℝ³ and ℝ⁴. A pair counts if both points fall in the same bucket of side ${PAIRS.h}, their parameter distance accounting for the seam is ≥ 0.3, and their Euclidean distance is &lt; ${PAIRS.h}. The counts are ${PAIRS.three} in ℝ³ and ${PAIRS.four} in ℝ⁴ at λ = 1.`);
    }
  }
  /** A small positive number in scientific notation with a true superscript exponent; 0 stays 0. */
  function sciText(x) {
    if (!(x > 0)) return '0';
    const [mant, e] = x.toExponential(1).split('e');
    return `${mant} × 10${[...e.replace('+', '')].map((c) => SUPS[c]).join('')}`;
  }
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      a = m.shadows,
      b = m.sewing,
      c = m.reflux,
      d = m.octant,
      e = m.lift;
    const key = {
      shadows: a.st != null ? `${STATION_LABEL[a.st]} · κ(q, −q) = ${fstr(POINT.kap)}` : `≈ ${STATION_LABEL[Math.round(a.v)]} · κ(q, −q) = 1`,
      sewing: `χ(𝒦) = 0 + 0 − 0 = ${EULER.sum}`,
      reflux: `κ([1:${c.kv}], [1:1]) = κ([${c.kv}:1], [1:1]) = ${fstr(c.fl.closed)}`,
      octant: d.st ? `${d.st.proj}${d.st.full ? ` · ${d.st.sign > 0 ? '+1' : '−1'}` : ''}` : `cos(θ/2) ${approx(d.q0, 4)}`,
      lift: `Δx = 0 · ${sampledMin('Δw')} ${approx(DC.dwMin, 3)}`
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roShadow', a.st != null ? `${STATION_LABEL[a.st]} · f(p) = (${STEINER[a.st].img.map(fstr).join(', ')}) · ${shadowFact(a.st)}` : `≈ ${STATION_LABEL[Math.round(a.v)]} · f(p) = f(−p)`);
    put('roSew', `${lamText(b, 2)} · ${phiText(b)} · ${EULER.plus.chi} + ${EULER.minus.chi} − ${EULER.seam} = ${EULER.sum}` + (b.st === 4 ? ' · n · n₀ = −1' : b.st === 6 ? ' · n · n₀ = +1' : ''));
    put('roFlow', `${lamText(c, 4)} · k = ${c.kv} · ${fstr(c.fl.kin)} = ${fstr(c.fl.kout)} · A = ${fstr(c.fl.A)} = ${fstr(c.fl.Ainv)}`);
    put('roOctant', `${pathName(d.path)} · ` + (d.st ? `θ = ${d.st.deg}° · ${qstr(d.st.num)} ~ ${d.st.proj} · κ<sub>spin</sub> = ${r2str(d.st.kspin)}` : `θ ≈ ${degText(d.theta)} · cos(θ/2) ${approx(d.q0, 3)}`));
    put('roLift', `${lamText(e, 4)} · Δx = 0 · ${sampledMin('Δw')} ${approx(DC.dwMin, 3)} · ${PAIRS.three} → ${PAIRS.four}`);
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      shadows: ['κ(q, −q)', '1'],
      sewing: ['χ(𝒦)', '0'],
      reflux: ['κ', fstr(c.fl.closed)],
      octant: [d.st && d.st.full ? L('旋量', 'spinor') : 'cos(θ/2)', d.st && d.st.full ? (d.st.sign > 0 ? '+1' : '−1') : fix(d.q0, 3)],
      lift: [sampledMin('Δw'), fix(DC.dwMin, 3)]
    }[s];
    put('keyPill', `${pillKey[0]} <strong>${(s === 'lift' || (s === 'octant' && !(d.st && d.st.full)) ? '≈ ' : '') + pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      shadows: 'f(x, y, z) = (yz, xz, xy) = f(−x, −y, −z) · κ(q, −q) = 1 · κ(kp, kq) = κ(p, q)',
      sewing: '𝒦 = ℳ₊ ∪<sub>S¹</sub> ℳ₋ · χ(𝒦) = χ(ℳ₊) + χ(ℳ₋) − χ(S¹) = 0',
      reflux: '𝒥(q) = q̄ i = (x, w, −z, y) · κ([1:k], [1:1]) = (1 + k)²/(2(1 + k²))',
      octant: 'q(θ) = cos(θ/2) + n̂ sin(θ/2) · (1 + i)⁴ = −4 · (1 + i)⁸ = 16',
      lift: 'w = sin 2u · (B, λ·w) · Δw = w<sub>wall</sub> − w<sub>neck</sub>'
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    shadowChips.set(a.st != null ? String(a.st) : null, true);
    showChips.set(state.show, true);
    sewChips.set(b.st != null ? String(b.st) : null, true);
    immChips.set(state.imm, true);
    flowChips.set(c.st != null ? String(c.st) : null, true);
    kChips.set(String(state.k), true);
    pathChips.set(state.path, true);
    liftChips.set(e.st != null ? String(e.st) : null, true);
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
  const playBtn = $('playBtn');
  let stopAt = null;
  function settled(v) {
    const back = Math.round(v);
    return abs(v - back) < TINY ? back : v;
  }
  /** The rail label: an exact station, or the rounded value between two stations (never a bare ellipsis). */
  function railLabel(scene, v) {
    const m = compute({ ...state, at: { ...state.at, [scene]: v } });
    switch (scene) {
      case 'shadows': {
        const g = m.shadows;
        return g.st != null ? STATION_LABEL[g.st] : `≈ ${STATION_LABEL[Math.round(v)]}`;
      }
      case 'sewing': {
        const g = m.sewing;
        return g.v <= 2 ? lamText(g, 2) : phiText(g);
      }
      case 'reflux':
        return lamText(m.reflux, 4);
      case 'octant': {
        const g = m.octant;
        return g.st ? `θ = ${g.st.deg}°` : `θ ≈ ${degText(g.theta)}`;
      }
      default:
        return lamText(m.lift, 4);
    }
  }
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.shadows.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: RAILS.shadows.max,
    t: STILL.shadows,
    format: (t) => railLabel(state.scene, settled(t)),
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
    const max = railMax(state.scene);
    clock.rate = RAILS[state.scene].rate;
    clock.step = 1;
    $('now').step = '0.01';
    const at = Math.min(state.at[state.scene], max);
    clock.setMax(max, true);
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
  const stationIn = (scene, k) => clamp(Math.round(Number(k)) || 0, 0, railMax(scene));
  const shadowChips = kit.chips($('shadowChips'), 'shadow', (v) => steer('shadows', () => clock.set(stationIn('shadows', v))));
  const showChips = kit.chips($('showChips'), 'show', (v) => steer('shadows', () => (state.show = v === 'one' ? 'one' : 'all')));
  const sewChips = kit.chips($('sewChips'), 'sew', (v) => steer('sewing', () => clock.set(stationIn('sewing', v))));
  const immChips = kit.chips($('immChips'), 'imm', (v) =>
    steer('sewing', () => {
      state.imm = v === 'figure8' ? 'figure8' : 'bottle';
    })
  );
  const flowChips = kit.chips($('flowChips'), 'flow', (v) => steer('reflux', () => clock.set(stationIn('reflux', v))));
  const kChips = kit.chips($('kChips'), 'k', (v) => steer('reflux', () => (state.k = clamp(Math.round(Number(v)) || 0, 0, K_LIST.length - 1))));
  /** A new rotor path keeps the angle turned so far (to the nearest of its own stations). */
  function setPath(key) {
    const next = PATHS[key] ? key : 'onePlusI',
      theta = state.at.octant * PATHS[state.path].deg;
    state.path = next;
    state.at.octant = clamp(Math.round(theta / PATHS[next].deg), 0, octMax(next));
    if (state.scene === 'octant') setRail();
  }
  const pathChips = kit.chips($('pathChips'), 'path', (v) => steer('octant', () => setPath(v)));
  const liftChips = kit.chips($('liftChips'), 'lift', (v) => steer('lift', () => clock.set(stationIn('lift', v))));
  /** One step forward on the rail of the card, from the start again once the rail has ended. */
  function nextStep() {
    stopBootPlay();
    clock.pause();
    // the station at or just below the present value: from between two stations the next one is the upper of them
    const k = Math.floor(state.at[state.scene] + TINY),
      end = railMax(state.scene);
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
    if (ev.key === 'Home') clock.set(0);
    else if (ev.key === 'End') clock.set(clock.max);
    else clock.stepBy(ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1);
  };

  /* ---------- the NUM box and the numbers of the drawer: computed once, when the page opens ---------- */
  const BENCH = {
    steiner: STEINER.filter((x) => x.ok).length,
    sphere: { V: SPHERE.V, E: SPHERE.E, F: SPHERE.F, chi: SPHERE.chi, regions: SPHERE.split.count, sides: SPHERE.split.sides },
    rp2: { V: RP2.V, E: RP2.E, F: RP2.F, chi: RP2.chi, regions: RP2.split.count, orientable: RP2_ORIENT.orientable, flips: RP2_ORIENT.flips },
    scales: SCALES.map((x) => ({ k: x.k, kap: fstr(x.kap), ok: x.ok })),
    point: { kap: fstr(POINT.kap), signed: fstr(POINT.signed) },
    closure: { kappa: fstr(CLOSURE.kappa), spread: fstr(CLOSURE.spread), x: fstr(CLOSURE.x), y: fstr(CLOSURE.y) },
    euler: { klein: EULER.klein, plus: EULER.plus, minus: EULER.minus, torus: EULER.torus, seam: EULER.seam, sum: EULER.sum, orient: EULER.orient, orientMinus: EULER.orientMinus, torusOrient: EULER.torusOrient },
    field: FIELD,
    returns: RETURN,
    fidelity: FLOW.map((x) => ({ k: x.k, kin: fstr(x.kin), kout: fstr(x.kout), closed: fstr(x.closed), ok: x.ok, J: x.J, A: fstr(x.A), Ainv: fstr(x.Ainv), areal: x.areal, iso: x.isoOk, throat: x.throat })),
    jDet: String(J_DET),
    jKeep: J_KEEP,
    jet1: tuple(JET1),
    jet1Ok: jeq(JET1, [HALF, Qf(-1, 2), Qf(1, 4)]),
    throatJet: tuple(THROAT_JET),
    throatJetOk: jeq(THROAT_JET, [ONE, ZERO, Qf(-1, 4)]),
    octant: Object.fromEntries(PATH_KEYS.map((k) => [k, OCT[k].map((st) => ({ n: st.n, deg: st.deg, num: qstr(st.num), proj: st.proj, kspin: r2str(st.kspin), sign: st.sign, same: st.same }))])),
    spin: { g3: r2str(SPIN_CHECK.g3.kspin), g6: r2str(SPIN_CHECK.g6.kspin), u4: qstr(SPIN_CHECK.u4.num), u8: qstr(SPIN_CHECK.u8.num), i2: qstr(SPIN_CHECK.i2.num), i4: qstr(SPIN_CHECK.i4.num), u90unit: SPIN_CHECK.u90unit, u90eight: SPIN_CHECK.u90eight },
    gram: fstr(GRAM_ORTHO),
    lift: { res: DC.res, dwMin: DC.dwMin, dwMax: DC.dwMax, wWall: DC.wWall, wNeck: DC.wNeck, samples: DC.pts.length },
    pairs: PAIRS
  };
  const yes = (b, say) => (b ? say('是', 'yes') : say('否', 'no'));
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    steiner: () => `${BENCH.steiner}/5`,
    split: () => L(`八面体 V − E + F = ${SPHERE.V} − ${SPHERE.E} + ${SPHERE.F} = ${SPHERE.chi}，赤道圈分出 ${SPHERE.split.count} 块；半八面体 ${RP2.V} − ${RP2.E} + ${RP2.F} = ${RP2.chi}，${RP2.split.count} 块`, `octahedron V − E + F = ${SPHERE.V} − ${SPHERE.E} + ${SPHERE.F} = ${SPHERE.chi}, the equator leaves ${SPHERE.split.count} regions; hemi-octahedron ${RP2.V} − ${RP2.E} + ${RP2.F} = ${RP2.chi}, ${RP2.split.count} region`),
    scale: () => SCALES.map((x) => fstr(x.kap)).join(', '),
    euler: () => `𝒦 ${EULER.klein.chi} · ℳ₊ ${EULER.plus.chi} · ℳ₋ ${EULER.minus.chi} · S¹ ${EULER.seam} · T² ${EULER.torus.chi}`,
    cocycle: () => L(`ℳ₊ ${EULER.orient.sum}、ℳ₋ ${EULER.orientMinus.sum}、环面 ${EULER.torusOrient.sum}（mod 2）`, `ℳ₊ ${EULER.orient.sum}, ℳ₋ ${EULER.orientMinus.sum}, torus ${EULER.torusOrient.sum} (mod 2)`),
    field: () => `${fix(FIELD.bottle, 3)}, ${fix(FIELD.figure8, 3)}`,
    fidelity: () => FLOW.map((x) => fstr(x.closed)).join(', '),
    reflect: () => `det = ${String(J_DET).replace('-', '−')}, ${J_KEEP.ok}/${J_KEEP.all}`,
    jet: () => tuple(THROAT_JET),
    powers: () => `i² = ${BENCH.spin.i2}, i⁴ = ${BENCH.spin.i4}, (1 + i)⁴ = ${BENCH.spin.u4}, (1 + i)⁸ = ${BENCH.spin.u8}, (1 + i + j + k)³ = ${qstr(OCT.g120[3].num)}, (1 + i + j + k)⁶ = ${qstr(OCT.g120[6].num)}`,
    spin: () => `κ<sub>spin</sub>(1, g³) = ${BENCH.spin.g3}, κ<sub>spin</sub>(1, g⁶) = ${BENCH.spin.g6}`,
    lift: () => `≈ [${fix(DC.dwMin, 4)}, ${fix(DC.dwMax, 4)}]`,
    pairs: () => `${PAIRS.three} → ${PAIRS.four}`
  };
  /** The text of the NUM box. */
  function numText(say) {
    const list = (xs) => xs.join(say('、', ', ')),
      E = EULER,
      sides = SPHERE.split.sides;
    return say(
      `页面用整数与分数精确计算有理基准。卡 2 的切向和法向采样、卡 5 的牛顿跟踪和近碰距离筛选用浮点运算。卡 1：五个有理点 p = (a, b, c)/d 的斯坦纳像满足 f(p) = f(−p) ${BENCH.steiner}/5；q = (1, 2, 2, 4) 有 κ(q, −q) = ${fstr(POINT.kap)}、带符号读数 ${fstr(POINT.signed)}；[3:0] 的 κ = ${fstr(CLOSURE.kappa)}、spread = ${fstr(CLOSURE.spread)}、凯莱像 (${fstr(CLOSURE.x)}, ${fstr(CLOSURE.y)})；八面体 V − E + F = ${SPHERE.chi}，赤道圈分出 ${sides.map((x) => x.faces).join(' + ')} 块、各 V − E + F = ${list(sides.map((x) => x.chi))}；半八面体 ${RP2.V} − ${RP2.E} + ${RP2.F} = ${RP2.chi}，同一条圈只留下 ${RP2.split.count} 块，定向上链 ${RP2_ORIENT.flips} 处翻转，可定向：${yes(RP2_ORIENT.orientable, say)}；κ(k·1, k·2) 在 k = 1、2、3、4 依次为 ${list(SCALES.map((x) => fstr(x.kap)))}。卡 2：8 × 6 网格上 χ(𝒦) = ${E.klein.V} − ${E.klein.E} + ${E.klein.F} = ${E.klein.chi}，χ(ℳ₊) = ${E.plus.chi}、χ(ℳ₋) = ${E.minus.chi}，公共边界 ${E.plus.boundaryEdges} 条边、${E.plus.loops} 条圈、χ = ${E.seam}，环面网格 χ = ${E.torus.chi}；定向上链沿中心行之和：ℳ₊ ${E.orient.sum}、ℳ₋ ${E.orientMinus.sum}、环面 ${E.torusOrient.sum}（mod 2），可定向：克莱因 ${yes(E.orient.orientable, say)}、环面 ${yes(E.torusOrient.orientable, say)}；240 × 240 网格上 |∂/∂u| 的最小值：瓶形 ${fix(FIELD.bottle, 3)}、8 字 ${fix(FIELD.figure8, 3)}（浮点）；绕一圈、两圈回到起点时 n · n₀：瓶形 ${list(RETURN.bottle.map((r) => fix(r.dot, 6)))}，8 字 ${list(RETURN.figure8.map((r) => fix(r.dot, 6)))}。卡 3：k = 1、2、3、4、8 时 κ([1:k], [1:1]) = κ([k:1], [1:1]) = ${list(FLOW.map((x) => fstr(x.closed)))}，与闭式相符 ${FLOW.filter((x) => x.ok).length}/5，𝒥 把 [1:k] 送到 [k:1] ${FLOW.filter((x) => x.J).length}/5；det 𝒥 = ${String(J_DET).replace('-', '−')}，在 ${J_KEEP.all} 对整数四元数上保持 κ ${J_KEEP.ok}/${J_KEEP.all}；取 M = 2，A(k) = A(1/k) 且 A ≥ 2M ${FLOW.filter((x) => x.areal).length}/5、ψ(ι r)⁴ ι′(r)² = ψ(r)⁴ ${FLOW.filter((x) => x.isoOk).length}/5，k = 1 时 A = 2M；kappaJetAt(1) = ${tuple(JET1)}，喉部射流 ${tuple(THROAT_JET)}。卡 4：i² = ${BENCH.spin.i2}、i⁴ = ${BENCH.spin.i4}，(1 + i)⁴ = ${BENCH.spin.u4}、(1 + i)⁸ = ${BENCH.spin.u8}，(1 + i + j + k)³ = ${qstr(OCT.g120[3].num)}、(1 + i + j + k)⁶ = ${qstr(OCT.g120[6].num)}；κ<sub>spin</sub>(1, g³) = ${BENCH.spin.g3}、κ<sub>spin</sub>(1, g⁶) = ${BENCH.spin.g6}；ℚ(√2) 中 normSq(u₉₀) = 1：${yes(SPIN_CHECK.u90unit, say)}，u₉₀⁸ = 1：${yes(SPIN_CHECK.u90eight, say)}；q 与 −q 给出同一个转动，在三条路径的 ${PATH_KEYS.reduce((s, k) => s + OCT[k].filter((x) => x.same).length, 0)}/${PATH_KEYS.reduce((s, k) => s + OCT[k].length, 0)} 站成立；detGram3(1, 1 + i, 1 + j) = ${fstr(GRAM_ORTHO)}。卡 5 沿追踪的交线等分 ${DC.pts.length - 1} 步，共 ${DC.pts.length} 个样本，含两个端点。牛顿残差的最大值约为 ${sciText(DC.res)}。采样的 Δw = sin 2u₁ − sin 2u₂ 的范围约为 [${fix(DC.dwMin, 4)}, ${fix(DC.dwMax, 4)}]。在 ${PAIRS.grid} 参数网格上，按像坐标分别在 ℝ³ 和 ℝ⁴ 中分桶。只计入同一边长为 ${PAIRS.h} 的桶内、按接缝粘合计算的参数距离 ≥ 0.3、欧氏距离 &lt; ${PAIRS.h} 的点对。ℝ³ 有 ${PAIRS.three} 对，λ = 1 的 ℝ⁴ 有 ${PAIRS.four} 对。这些数值只描述本次采样和筛选。`,
      `Rational benchmarks are computed exactly with integers and fractions. Card 2's tangent and normal sampling and Card 5's Newton tracing and near-pair distance filters use floating-point arithmetic. Card 1: the Steiner images of five rational points p = (a, b, c)/d satisfy f(p) = f(−p) at ${BENCH.steiner}/5; q = (1, 2, 2, 4) has κ(q, −q) = ${fstr(POINT.kap)} and signed reading ${fstr(POINT.signed)}; [3:0] has κ = ${fstr(CLOSURE.kappa)}, spread = ${fstr(CLOSURE.spread)} and Cayley image (${fstr(CLOSURE.x)}, ${fstr(CLOSURE.y)}); the octahedron has V − E + F = ${SPHERE.chi} and its equator leaves ${sides.map((x) => x.faces).join(' + ')} faces with V − E + F = ${list(sides.map((x) => x.chi))}; the hemi-octahedron has ${RP2.V} − ${RP2.E} + ${RP2.F} = ${RP2.chi}, the same cycle leaves ${RP2.split.count} region, the orientation cochain has ${RP2_ORIENT.flips} flip${RP2_ORIENT.flips === 1 ? '' : 's'} and orientable: ${yes(RP2_ORIENT.orientable, say)}; κ(k·1, k·2) at k = 1, 2, 3 and 4 is ${list(SCALES.map((x) => fstr(x.kap)))}. Card 2: on the 8 × 6 grid χ(𝒦) = ${E.klein.V} − ${E.klein.E} + ${E.klein.F} = ${E.klein.chi}, χ(ℳ₊) = ${E.plus.chi} and χ(ℳ₋) = ${E.minus.chi}, the common boundary has ${E.plus.boundaryEdges} edges, ${E.plus.loops} circle and χ = ${E.seam}, the torus grid χ = ${E.torus.chi}; the orientation cochain summed along the core row is ${E.orient.sum} on ℳ₊, ${E.orientMinus.sum} on ℳ₋ and ${E.torusOrient.sum} on the torus (mod 2), orientable: Klein ${yes(E.orient.orientable, say)}, torus ${yes(E.torusOrient.orientable, say)}; the least |∂/∂u| on a 240 × 240 grid is ${fix(FIELD.bottle, 3)} for the bottle and ${fix(FIELD.figure8, 3)} for the figure-8 (floating point); n · n₀ on return after one and two laps is ${list(RETURN.bottle.map((r) => fix(r.dot, 6)))} for the bottle and ${list(RETURN.figure8.map((r) => fix(r.dot, 6)))} for the figure-8. Card 3: at k = 1, 2, 3, 4 and 8, κ([1:k], [1:1]) = κ([k:1], [1:1]) = ${list(FLOW.map((x) => fstr(x.closed)))}, matching the closed form at ${FLOW.filter((x) => x.ok).length}/5, and 𝒥 sends [1:k] to [k:1] at ${FLOW.filter((x) => x.J).length}/5; det 𝒥 = ${String(J_DET).replace('-', '−')} and it keeps κ on ${J_KEEP.ok}/${J_KEEP.all} pairs of integer quaternions; with M = 2, A(k) = A(1/k) with A ≥ 2M at ${FLOW.filter((x) => x.areal).length}/5 and ψ(ι r)⁴ ι′(r)² = ψ(r)⁴ at ${FLOW.filter((x) => x.isoOk).length}/5, with A = 2M at k = 1; kappaJetAt(1) = ${tuple(JET1)} and the jet at the throat is ${tuple(THROAT_JET)}. Card 4: i² = ${BENCH.spin.i2} and i⁴ = ${BENCH.spin.i4}, (1 + i)⁴ = ${BENCH.spin.u4} and (1 + i)⁸ = ${BENCH.spin.u8}, (1 + i + j + k)³ = ${qstr(OCT.g120[3].num)} and (1 + i + j + k)⁶ = ${qstr(OCT.g120[6].num)}; κ<sub>spin</sub>(1, g³) = ${BENCH.spin.g3} and κ<sub>spin</sub>(1, g⁶) = ${BENCH.spin.g6}; in ℚ(√2), normSq(u₉₀) = 1: ${yes(SPIN_CHECK.u90unit, say)}, u₉₀⁸ = 1: ${yes(SPIN_CHECK.u90eight, say)}; q and −q give the same turn at ${PATH_KEYS.reduce((s, k) => s + OCT[k].filter((x) => x.same).length, 0)}/${PATH_KEYS.reduce((s, k) => s + OCT[k].length, 0)} stations of the three paths; detGram3(1, 1 + i, 1 + j) = ${fstr(GRAM_ORTHO)}. Card 5 traces the crossing in ${DC.pts.length - 1} equal angular steps, with ${DC.pts.length} samples including both endpoints. The largest Newton residual is about ${sciText(DC.res)}. The sampled range of Δw = sin 2u₁ − sin 2u₂ is about [${fix(DC.dwMin, 4)}, ${fix(DC.dwMax, 4)}]. On the ${PAIRS.grid} parameter grid, the image points are bucketed separately in ℝ³ and ℝ⁴. A pair counts if both points fall in the same bucket of side ${PAIRS.h}, their parameter distance accounting for the seam is ≥ 0.3, and their Euclidean distance is &lt; ${PAIRS.h}. The counts are ${PAIRS.three} in ℝ³ and ${PAIRS.four} in ℝ⁴ at λ = 1. These readings describe the sampled crossing and filtered grid.`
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
      a = m.shadows,
      b = m.sewing,
      c = m.reflux,
      d = m.octant,
      e = m.lift,
      im = IMM[b.imm],
      walker = walkerAt(im, b.phi, b.lam),
      start = walkerAt(im, 0, b.lam);
    return plain({
      preset: cards.current || null,
      scene: state.scene,
      at: state.at,
      lens: state.lens ? 'unmasking' : 'omega',
      lang: TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh',
      camera: { ...sc.cam, view: state.cam },
      palette: { ...P },
      regime: regimeOf(m),
      shadows: { k: a.k, moving: a.f > 0, v: a.v, show: state.show, p: a.p, image: roman(a.p).map((x) => x / SR), exact: a.st != null ? { label: STATION_LABEL[a.st], point: PYTH[a.st], image: STEINER[a.st].img.map(fstr), pieces: SHADOW_PIECES[a.st] } : null },
      sewing: { k: b.k, moving: b.f > 0, v: b.v, lambda: b.lam, phi: b.phi, immersion: b.imm, walker: walker.p, normal: walker.n, startNormal: start.n, normalDot: dot(walker.n, start.n), exact: b.st != null ? { station: b.st, chi: EULER.sum, chiPlus: EULER.plus.chi, chiMinus: EULER.minus.chi, chiSeam: EULER.seam } : null },
      reflux: { k: c.k, moving: c.f > 0, lambda: c.lam, shell: c.kv, exact: { kin: fstr(c.fl.kin), kout: fstr(c.fl.kout), closed: fstr(c.fl.closed), A: fstr(c.fl.A), Ainv: fstr(c.fl.Ainv) } },
      octant: { k: d.k, moving: d.f > 0, path: d.path, theta: d.theta, q0: d.q0, rotor: quatOf(PATHS[d.path].axis, d.theta), exact: d.st ? { n: d.st.n, deg: d.st.deg, num: d.st.num.map(String), proj: d.st.proj, kspin: r2str(d.st.kspin), sign: d.st.sign, full: d.st.full } : null },
      lift: { k: e.k, moving: e.f > 0, lambda: e.lam, dwMin: DC.dwMin, dwMax: DC.dwMax, gap: e.lam * DC.dwMin, pairs3: PAIRS.three, pairs4: PAIRS.four },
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
    const v = clamp(Number(t) || 0, 0, railMax(state.scene)),
      n = noteOf(compute({ ...state, at: { ...state.at, [state.scene]: v } }));
    return { scene: state.scene, t: v, long: { zh: n.long[0], en: n.long[1] }, fig: { zh: n.fig[0], en: n.fig[1] } };
  };
  const after = (fn) => (...args) => {
    fn(...args);
    paint.now();
    return snapshot();
  };
  const probe = {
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
    setRail: after((v) => steer(state.scene, () => clock.set(clamp(Number(v) || 0, 0, railMax(state.scene))))),
    setShow: after((v) => steer('shadows', () => (state.show = v === 'one' ? 'one' : 'all'))),
    setImmersion: after((v) => steer('sewing', () => (state.imm = v === 'figure8' ? 'figure8' : 'bottle'))),
    setShell: after((k) => steer('reflux', () => (state.k = clamp(K_LIST.indexOf(Number(k)) >= 0 ? K_LIST.indexOf(Number(k)) : Math.round(Number(k)) || 0, 0, K_LIST.length - 1)))),
    setPath: after((key) => steer('octant', () => setPath(key))),
    noteAt,
    benchmarks: () => plain(BENCH),
    /** Viewport coordinates of the handle at the rail value v of the present card, for drag targets. */
    handleAt: (v) => {
      const q = sc.p(handleWorld(v)),
        bx = $('cv').getBoundingClientRect();
      return { x: bx.left + q[0], y: bx.top + q[1] };
    }
  };
  Object.defineProperty(probe, 'state', { get: snapshot, enumerable: true });
  window.TAIJI_KLEIN_DEBUG = Object.freeze(probe);
  window.TRV_THUMB = () => {
    cards.pick('twin-mobius-sewing-taiji-klein-bottle');
    clock.pause();
    clock.set(STILL.sewing);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
