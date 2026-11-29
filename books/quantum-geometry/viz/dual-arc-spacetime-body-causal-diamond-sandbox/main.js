/* OMEGA//DIAMOND-ARC · 时间双圆弧闭合、极小圆弧时空体 ℬ_Ω 与光锥小菱形切线包络 · dual-arc temporal closure, the minimal
   circular-arc spacetime body and the causal-diamond envelope (Chapter 30, §30.4)
   World (kit.solid): z up. One projective circle and one spindle, five pictures:
     meridian  the mother sphere 𝕋₃ (an opaque far bowl, a glass shell and a vertical meridian disc); its rim is the Cayley
               circle ℚℙ¹, the point [p:q] at the angle φ = 2·atan(p/q) from the bottom pole [0:1]; the cyan short arc
               Γ_in = [0:1] → [1:2] → [1:1] (a quarter turn), the magenta long arc Γ_out through [−1:1], [1:0], [2:1]
               (three quarters), and the ink flat axis t = p/q tangent at [0:1], reached by projecting from [1:0];
     spindle   the conjugate arcs Γ₊ (cyan, azimuth A₊) and Γ₋ (magenta, azimuth A₊ + φ) on the spindle ℬ_Ω, the opaque
               body swept between them and the rest as glass, the opening fan at the waist and the ink axial baseline;
     cayley    half of ℬ_Ω cut along its meridian plane; on the cut face the rational chords w = m·u and the Cayley pairs
               (u(m), ±w(m)) and (1 − u(m), ±w(m));
     envelope  ℬ_Ω inside the circumscribed light-cone diamond ♢ (far half opaque, near half glass), the homotopy shell
               w_λ = (1 − λ)w₊ + λw♢, the ears ♢ \ ℬ_Ω in the plane that faces the viewer, the crease and the waist ring;
     penrose   ℬ_Ω cut into three wedges inside the mother sphere, beside the Penrose–Carter diagram of dimension d.
   In the (u, w) plane of the spindle, u ∈ [0, 1] runs up the axis (z = 2u − 1) and the radius is 2w. Fractions are pairs
   of big integers [p, q], q > 0; a number is printed after “=” only when the printed digits are the value and after “≈”
   when they round it. The drawing uses floating-point roots and trigonometry; the readings use integers and fractions.
   Read-only probe: window.DIAMOND_ARC_DEBUG. */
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
    HALF = frac(1n, 2n);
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
  const approx = (x, d = 2) => `≈ ${fix(x, d)}`;
  const SUPS = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /** A small positive deviation in scientific notation with a true superscript exponent; 0 stays 0. */
  const sci = (x) => {
    if (!(x > 0)) return '0';
    const [mant, e] = x.toExponential(1).split('e');
    return `${mant} × 10${[...e.replace('+', '')].map((c) => SUPS[c]).join('')}`;
  };
  const int = (n) => String(n).replace('-', '−');
  const pair = (a, b) => `(${fstr(a)}, ${fstr(b)})`;
  const tuple = (t) => `⟨${t.map(fstr).join(', ')}⟩`;
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;
  /** The dual slope m̃, set with a tilde that the fonts place (style.css .mt). */
  const MT = '<span class="mt">m</span>',
    UT = '<span class="mt">u</span>';

  /* ---------- ℚℙ¹: the rational stations [p:q] of the Cayley circle, counter-clockwise from [0:1] ---------- */
  const ST_PQ = [
    [0, 1],
    [1, 3],
    [1, 2],
    [1, 1],
    [2, 1],
    [3, 1],
    [1, 0],
    [-3, 1],
    [-2, 1],
    [-1, 1],
    [-1, 2],
    [-1, 3],
    [0, 1]
  ];
  const LAST = ST_PQ.length - 1;
  /* integer quaternions (w, x, y, z), the heap triad and the normalized Gram determinant of the Lean module */
  const qmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const qconj = ([w, x, y, z]) => [w, -x, -y, -z];
  const qdot = (a, b) => a.reduce((s, x, i) => s + BigInt(x) * BigInt(b[i]), 0n);
  const qn2 = (a) => qdot(a, a);
  const triad = (a, b, c) => qmul(qmul(a, qconj(b)), c);
  const kapQ = (a, b) => frac(qdot(a, b) ** 2n, qn2(a) * qn2(b));
  const barg = (a, b, c) => frac(qdot(a, b) * qdot(b, c) * qdot(c, a), qn2(a) * qn2(b) * qn2(c));
  const detGram3 = (a, b, c) => minus(plus(ONE, times(whole(2), barg(a, b, c))), plus(plus(kapQ(a, b), kapQ(b, c)), kapQ(c, a)));
  const Q_ONE = [1, 0, 0, 0],
    P_HALF = [1, 1, 0, 0],
    Q_HALF = [1, 0, 1, 0];
  const GRAM_ORTHO = detGram3(Q_ONE, P_HALF, Q_HALF);
  const DOUBLED = triad(P_HALF, Q_ONE, P_HALF);
  const GRAM_COLLINEAR = detGram3(Q_ONE, P_HALF, DOUBLED);
  const STATIONS = ST_PQ.map(([p0, q0], k) => {
    const p = BigInt(p0),
      q = BigInt(q0),
      n = p * p + q * q;
    const kappa = frac(q * q, n),
      spread = frac(p * p, n),
      X = frac(q * q - p * p, n),
      Y = frac(2n * p * q, n);
    const angle = k === LAST ? TAU : (((Math.atan2(fval(Y), fval(X)) % TAU) + TAU) % TAU);
    /* the bulge of the return arc at this opening: the quaternion (1, cos φ, sin φ, 0) times p² + q² */
    const quat = [Number(n), Number(q * q - p * p), Number(2n * p * q), 0],
      gram = detGram3(Q_ONE, P_HALF, quat);
    return {
      k,
      p,
      q,
      n,
      kappa,
      spread,
      X,
      Y,
      angle,
      label: `[${int(p0)}:${int(q0)}]`,
      x: q === 0n ? null : frac(p, q),
      flat: q === 0n ? null : frac(n, q * q),
      unitOk: equal(plus(sq(X), sq(Y)), ONE),
      sumOk: equal(plus(kappa, spread), ONE),
      quat,
      gram,
      gramOk: equal(gram, times(kappa, spread)),
      arc: k === 0 || k === 3 || k === LAST ? 'end' : k < 3 ? 'in' : 'out'
    };
  });
  /** The angle of a station in whole degrees when it is one, else rounded. */
  const degText = (phi, exact) => {
    const d = phi / DEG,
      r = Math.round(d);
    return exact && abs(d - r) < 0.000001 ? `= ${r}°` : `≈ ${fix(d, 2)}°`;
  };
  /** The edge differences of u out along Γ₊ (0 → 1/2 → 1) and back along Γ₋ (1 → 1/2 → 0). */
  const LOOP = (() => {
    const f = [ZERO, HALF, ONE, HALF, ZERO],
      d = (i) => minus(f[i + 1], f[i]),
      open = [0, 1].reduce((s, i) => plus(s, d(i)), ZERO),
      closed = [0, 1, 2, 3].reduce((s, i) => plus(s, d(i)), ZERO);
    return { open, closed, ok: equal(open, ONE) && isZero(closed) };
  })();

  /* ---------- second-order jets (ℚ[η]/(η³)) ---------- */
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  /** kappaJetAt(x₀): the inverse of 1 + (x₀ + η)² = ⟨1 + x₀², 2x₀, 1⟩. */
  const kappaJetAt = (x0) => jinv([plus(ONE, times(x0, x0)), times(whole(2), x0), ONE]);
  const JET1 = kappaJetAt(ONE);
  const ETA = [ZERO, ONE, ZERO];
  const ETA_CUBE = jmul(jmul(ETA, ETA), ETA);
  /* near the tangent slope m = 1 + η: u = (1 − m)·κ(m) and w = m(1 − m)·κ(m), with κ(m) = 1/(1 + m²) the jet above */
  const U_JET = jmul([ZERO, whole(-1), ZERO], JET1);
  const W_JET = jmul(jmul([ONE, ONE, ZERO], [ZERO, whole(-1), ZERO]), JET1);

  /* ---------- the generator of ℬ_Ω and the rational chords through (0, 0) ---------- */
  const uOf = (m) => quo(minus(ONE, m), plus(ONE, sq(m)));
  const wOf = (m) => times(m, uOf(m));
  const dualOf = (m) => quo(minus(ONE, m), plus(ONE, m));
  /** (u − 1/2)² + (w + 1/2)² − 1/2: zero exactly on the circle of the upper generator. */
  const resid = (u, w) => minus(plus(sq(minus(u, HALF)), sq(plus(w, HALF))), HALF);
  const PAIR_M = [frac(1n), frac(2n, 3n), frac(1n, 2n), frac(3n, 7n), frac(5n, 12n)];
  const PAIRS = PAIR_M.map((m, k) => {
    const mt = dualOf(m),
      u = uOf(m),
      w = wOf(m),
      ut = uOf(mt),
      wt = wOf(mt),
      two = whole(2);
    return {
      k,
      m,
      mt,
      u,
      w,
      ut,
      wt,
      res: resid(u, w),
      resT: resid(ut, wt),
      sum: plus(u, ut),
      sameW: equal(w, wt),
      back: equal(dualOf(mt), m),
      poly: equal(plus(sq(minus(minus(ONE, times(two, m)), sq(m))), sq(minus(plus(ONE, times(two, m)), sq(m)))), times(two, sq(plus(ONE, sq(m)))))
    };
  });
  PAIRS.forEach((r) => (r.ok = isZero(r.res) && isZero(r.resT) && equal(r.sum, ONE) && r.sameW && r.back && r.poly));
  const W_HALF = (Math.SQRT2 - 1) / 2;
  const wPlus = (u) => Math.sqrt(Math.max(0, 0.5 - (u - 0.5) ** 2)) - 0.5;
  const wDia = (u) => Math.min(u, 1 - u);
  const wLam = (u, lam) => (1 - lam) * wPlus(u) + lam * wDia(u);
  /** The floats of the chord of slope m: the exit point and its Cayley dual. */
  const chordF = (m) => {
    const u = (1 - m) / (1 + m * m),
      mt = (1 - m) / (1 + m),
      ut = (1 - mt) / (1 + mt * mt);
    return { m, mt, u, w: m * u, ut, wt: mt * ut };
  };

  /* ---------- the flat tangent patch: λ in quarters, the measures of d = 1 … 4 ---------- */
  const LAMBDAS = [0, 1, 2, 3, 4].map((k) => frac(BigInt(k), 4n));
  const BLOAT = [
    { d: 1, body: W_HALF, dia: 0.5, bodyText: '(√2 − 1)/2', diaText: '1/2', ratioText: '√2 + 1', what: ['腰半宽 w(1/2)', 'waist half-width w(1/2)'] },
    { d: 2, body: (PI - 2) / 4, dia: 0.5, bodyText: '(π − 2)/4', diaText: '1/2', ratioText: '2/(π − 2)', what: ['子午截面积 2∫w du', 'meridian section 2∫w du'] },
    { d: 3, body: (PI * (10 - 3 * PI)) / 24, dia: PI / 12, bodyText: 'π(10 − 3π)/24', diaText: 'π/12', ratioText: '2/(10 − 3π)', what: ['三维体积 π∫w² du', 'volume π∫w² du'] },
    { d: 4, body: (PI * (9 * PI - 28)) / 48, dia: PI / 24, bodyText: 'π(9π − 28)/48', diaText: 'π/24', ratioText: '2/(9π − 28)', what: ['四维体积 (4π/3)∫w³ du', '4-volume (4π/3)∫w³ du'] }
  ].map((b) => ({ ...b, ratio: b.dia / b.body }));
  /** Simpson's rule on [a, b] with n (even) panels. */
  const simpson = (f, a, b, n = 2048) => {
    const h = (b - a) / n;
    let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
    return (s * h) / 3;
  };
  /** The measure of d of a profile w(u) by quadrature: the waist, 2∫w, π∫w², (4π/3)∫w³ (kinks at 1/2 split). */
  const measure = (w, d) => {
    if (d === 1) return w(0.5);
    const k = [0, 0, 2, PI, (4 * PI) / 3][d],
      f = (u) => w(u) ** (d - 1);
    return k * (simpson(f, 0, 0.5) + simpson(f, 0.5, 1));
  };

  /* ---------- the three-wedge complex of ℬ_Ω and the cochains of the Lean module ---------- */
  /** Two poles P0, P1; the axis A and the outer meridians M0 … M2; the seams S0 … S2 and the outer patches O0 … O2;
      the wedges W0 … W2. ∂A = ∂M = P1 − P0, ∂S_k = M_k − A, ∂O_k = M_{k+1} − M_k, ∂W_k = O_k + S_k − S_{k+1}. */
  const CELLS = (() => {
    const nx = (k) => (k + 1) % 3,
      d1 = { A: { P1: 1, P0: -1 } },
      d2 = {},
      d3 = {};
    for (let k = 0; k < 3; k++) {
      d1['M' + k] = { P1: 1, P0: -1 };
      d2['S' + k] = { ['M' + k]: 1, A: -1 };
      d2['O' + k] = { ['M' + nx(k)]: 1, ['M' + k]: -1 };
      d3['W' + k] = { ['O' + k]: 1, ['S' + k]: 1, ['S' + nx(k)]: -1 };
    }
    const apply = (d, chain) => {
      const out = {};
      for (const [c, a] of Object.entries(chain)) for (const [b, s] of Object.entries(d[c] || {})) out[b] = (out[b] || 0) + a * s;
      return out;
    };
    const nonzero = (ch) => Object.values(ch).filter((x) => x !== 0).length;
    let dd = 0;
    for (const f of Object.keys(d2)) dd += nonzero(apply(d1, { [f]: 1 }));
    for (const c of Object.keys(d3)) dd += nonzero(apply(d2, { [c]: 1 }));
    const total = apply(d3, { W0: 1, W1: 1, W2: 1 });
    return {
      counts: [2, 4, 6, 3],
      euler: 2 - 4 + 6 - 3,
      dd,
      seamSum: ['S0', 'S1', 'S2'].reduce((s, f) => s + abs(total[f] || 0), 0),
      outer: ['O0', 'O1', 'O2'].every((f) => total[f] === 1),
      rim: nonzero(apply(d2, { O0: 1, O1: 1, O2: 1 }))
    };
  })();
  /** d₀, d₁, d₂ of OmegaSimplicialExactness on V = {0, 1, 2, 3} with values in ℤ. */
  const COCH = (() => {
    const V = 4,
      f = (x) => BigInt(x * x - 2 * x + 3),
      e0 = (x, y) => BigInt(3 * x - 2 * y + x * y + 1),
      d0 = (g) => (x, y) => g(y) - g(x),
      d1 = (e) => (x, y, z) => e(y, z) + e(x, y) - e(x, z),
      d2 = (F) => (x, y, z, w) => F(y, z, w) + F(x, y, w) - (F(x, z, w) + F(x, y, z));
    const F = d1(e0),
      base = 0,
      cone = (x, y) => F(base, x, y),
      dCone = d1(cone),
      G = (x, y, z) => (x === 0 && y === 1 && z === 2 ? F(x, y, z) + 1n : F(x, y, z)),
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
    const walk = (path) => path.slice(1).reduce((s, v, i) => s + d0(f)(path[i], v), 0n);
    return { d1d0, d2d1, coneBad, broken, triples: V ** 3, quads: V ** 4, loop: walk([0, 1, 2, 3, 0]), open: walk([0, 1, 2]), ends: f(2) - f(0) };
  })();

  /* ---------- the Penrose–Carter map of the Lean module ---------- */
  const mT = (t, r) => Math.atan(t + r) + Math.atan(t - r);
  const mR = (t, r) => Math.atan(t + r) - Math.atan(t - r);
  const omegaOf = (T, R) => cs(T) + cs(R);
  const CORNERS = [
    { key: 'ip', T: PI, R: 0 },
    { key: 'im', T: -PI, R: 0 },
    { key: 'i0', T: 0, R: PI }
  ].map((c) => ({ ...c, omega: omegaOf(c.T, c.R) }));
  const PENROSE = (() => {
    const ts = [-40, -8, -3, -1, -0.5, 0, 0.5, 1, 3, 8, 40],
      rs = [0, 0.25, 0.5, 1, 2, 5, 20, 60];
    let inside = 0,
      worst = 0;
    for (const t of ts)
      for (const r of rs) {
        const T = mT(t, r),
          R = mR(t, r),
          W = omegaOf(T, R);
        if (R >= 0 && abs(T) + R < PI) inside++;
        worst = Math.max(worst, abs(sn(T) / W - t) / (1 + abs(t)), abs(sn(R) / W - r) / (1 + r));
      }
    return { inside, total: ts.length * rs.length, worst };
  })();
  /** The widths of the right (r ≥ 0) and left (x < 0) halves of the diagram for d = 1 … 4. */
  const HALVES = [
    [0, 0],
    [1, 1],
    [1, 0],
    [1, 0]
  ];

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['meridian', 'spindle', 'cayley', 'envelope', 'penrose'];
  const RAILS = {
    meridian: { max: LAST, rate: 2 },
    spindle: { max: LAST, rate: 2 },
    cayley: { max: 4, rate: 1 },
    envelope: { max: 4, rate: 1.25 },
    penrose: { max: 3, rate: 1 }
  };
  const STILL = { meridian: 6, spindle: 3, cayley: 4, envelope: 4, penrose: 3 };
  const state = { scene: 'meridian', at: { ...STILL }, lens: 0, cam: 'panorama', from: null, blend: 1 };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  const angleAt = (v) => {
    const { k, f } = split(v, LAST);
    return lerp(STATIONS[k].angle, STATIONS[Math.min(k + 1, LAST)].angle, f);
  };
  /** Everything the page shows of the present state. */
  function compute(s) {
    const mv = split(s.at.meridian, LAST),
      sv = split(s.at.spindle, LAST),
      cv = split(s.at.cayley, 4),
      ev = split(s.at.envelope, 4),
      pv = split(s.at.penrose, 3);
    const mF = lerp(fval(PAIRS[cv.k].m), fval(PAIRS[Math.min(cv.k + 1, 4)].m), cv.f);
    const hv = (i) => lerp(HALVES[pv.k][i], HALVES[Math.min(pv.k + 1, 3)][i], pv.f);
    return {
      meridian: { v: s.at.meridian, ...mv, st: mv.f ? null : STATIONS[mv.k], angle: angleAt(s.at.meridian) },
      spindle: { v: s.at.spindle, ...sv, st: sv.f ? null : STATIONS[sv.k], phi: angleAt(s.at.spindle) },
      cayley: { v: s.at.cayley, ...cv, pair: cv.f ? null : PAIRS[cv.k], ...chordF(mF) },
      envelope: { v: s.at.envelope, ...ev, lam: s.at.envelope / 4, lamQ: ev.f ? null : LAMBDAS[ev.k] },
      penrose: { v: s.at.penrose, ...pv, d: pv.f ? null : pv.k + 1, wR: hv(0), wL: hv(1) }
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
    'meridian-short-and-antipodal-time-arcs': { scene: 'meridian', cam: 'panorama', play: true, still: STILL.meridian },
    'conjugate-double-arc-spindle-volume': { scene: 'spindle', cam: 'panorama', play: true, still: STILL.spindle },
    'rational-cayley-slope-and-self-dual-pairs': { scene: 'cayley', cam: 'panorama', play: true, still: STILL.cayley },
    'flat-tangent-patch-and-causal-diamond-ears': { scene: 'envelope', cam: 'panorama', play: true, still: STILL.envelope },
    'penrose-compactification-and-uv-seam-audit': { scene: 'penrose', cam: 'panorama', play: true, still: STILL.penrose }
  };
  const DEFAULT = 'meridian-short-and-antipodal-time-arcs';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  /** The azimuth of the viewer of each scene. */
  const AZ_OF = { meridian: -62 * DEG, spindle: -62 * DEG, cayley: -58 * DEG, envelope: -62 * DEG, penrose: -76 * DEG };
  const PITCH = { meridian: [0.22, 0.06, 0.95], spindle: [0.26, 0.06, 1.0], cayley: [0.16, 0.04, 0.9], envelope: [0.22, 0.05, 1.0], penrose: [0.2, 0.05, 0.9] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  /** The yaw that puts the viewer at azimuth θ: R then points to θ + 90°. */
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(AZ_OF[scene]) + [0, 0.55, 0][i], PITCH[scene][i], 1];
  }
  const START = camFor('meridian', 'panorama');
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
  /** The horizontal direction of the screen's right: the plane through the axis that faces the viewer. */
  const sideDir = () => unit([cam.R[0], cam.R[1], 0]);
  /** The side of the plane y = 0 the viewer is on. */
  const towardY = () => (cam.D[1] >= 0 ? 1 : -1);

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
      e1 = unit(abs(D[2]) < 0.9 ? cross(D, [0, 0, 1]) : cross(D, [1, 0, 0])),
      e2 = cross(D, e1);
    surf(
      key,
      (u, v) => add(c, scale(add(scale(D, -cs(u)), add(scale(e1, sn(u) * cs(v)), scale(e2, sn(u) * sn(v)))), r)),
      { u: [0, PI / 2], v: [0, TAU], nu: 18, nv: 64, colors: [P.stage, P.violet], range: [0, 1], value: () => tint, grid: { every: [6, 8], alpha: 0.1 } },
      a
    );
  }
  const glass = (key, c, r, a) => a > 0.01 && sc.glass(key, c, r, { color: P.violet, alpha: 0.03 * a, rim: 0.22 * a });
  /* the weights of the two readings in the two lenses: exact objects cyan, the diamond, the long arc and the corners magenta */
  const weight = () => (state.lens ? { exact: 0.62, flat: 1 } : { exact: 1, flat: 0.78 });
  const zOf = (u) => 2 * u - 1;
  /** A surface of revolution about the z axis with profile w(u): radius 2w·k, height (2u − 1)·k, centre c. */
  const axial = (w, k = 1, c = C0) => (u, v) => {
    const r = 2 * w(u) * k;
    return [c[0] + r * cs(v), c[1] + r * sn(v), c[2] + zOf(u) * k];
  };
  const R_WAIST = 2 * W_HALF;

  /* ---------- card 1: two arcs on the meridian ℚℙ¹ of the mother sphere ---------- */
  const RING_R = 0.95,
    PLATE_R = 0.9,
    AX = 2.05,
    AXIS_Z = -RING_R - 0.035;
  /** The point at angle φ from the bottom pole on the meridian circle (in the plane y = 0, or lifted to y). */
  const onRing = (phi, r = RING_R, y = 0) => [r * sn(phi), y, -r * cs(phi)];
  /** The stereographic image of the point at angle φ on the flat axis tangent at the bottom, projected from the top. */
  const flatX = (phi) => 2 * RING_R * Math.tan(phi / 2);
  const axisAt = (X, y) => [X, y, AXIS_Z];
  function drawMeridian(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.meridian,
      ly = 0.012 * towardY();
    farBowl('bowl-m', C0, 1, a);
    glass('t3-m', C0, 1, a);
    surf('plate-m', (u, v) => [PLATE_R * u * sn(v), 0, -PLATE_R * u * cs(v)], { u: [0, 1], v: [0, TAU], nu: 8, nv: 96, colors: [P.stage, P.violet], range: [0, 1], value: (u) => 0.18 + 0.16 * u, grid: { every: [2, 96], alpha: 0.24 } }, a);
    // spokes from the centre to the twelve rational stations
    for (const s of STATIONS.slice(0, LAST)) sc.line([[0, ly * 0.5, 0], onRing(s.angle, PLATE_R, ly * 0.5)], { color: P.violet, width: 1, alpha: 0.4 * a });
    sc.line(sample(96, (t) => onRing(t * TAU, RING_R, ly)), { color: P.violet, width: 1.2, alpha: 0.55 * a });
    // the cyan short arc and the magenta long arc, both arriving at [1:1]
    tube('g-in', sample(40, (t) => onRing((t * PI) / 2, RING_R, ly)), P.cyan, 0.02, a * exact, 0.45);
    tube('g-out', sample(120, (t) => onRing(TAU - t * 1.5 * PI, RING_R, ly)), P.magenta, 0.02, a * flat, 0.45);
    sc.arrow(onRing(0.36 * PI, RING_R, ly), onRing(0.47 * PI, RING_R, ly), { color: P.cyan, width: 2.4, headSize: 12, alpha: a * exact });
    sc.arrow(onRing(0.66 * PI, RING_R, ly), onRing(0.53 * PI, RING_R, ly), { color: P.magenta, width: 2.4, headSize: 12, alpha: a * flat });
    STATIONS.slice(0, LAST).forEach((s, k) => {
      const end = s.arc === 'end';
      sc.bead(onRing(s.angle, RING_R, ly * 1.6), { color: end ? P.violet : s.arc === 'in' ? P.cyan : P.magenta, r: end || k === 6 ? 5 : 3.4, alpha: a, key: 'st' + k });
    });
    // the ink flat axis t = p/q tangent at [0:1], its ticks at 2R·t, and the arrows to ±∞
    sc.line([axisAt(-AX + 0.22, ly), axisAt(AX - 0.22, ly)], { color: P.ink, width: 1.6, alpha: 0.85 * a });
    for (const sgn of [1, -1]) sc.arrow(axisAt(sgn * (AX - 0.32), ly), axisAt(sgn * AX, ly), { color: P.ink, width: 1.6, headSize: 9, alpha: 0.85 * a });
    for (const s of STATIONS.slice(0, LAST)) {
      if (!s.x) continue;
      const X = 2 * RING_R * fval(s.x);
      if (abs(X) <= AX - 0.3) sc.line([axisAt(X, ly), add(axisAt(X, ly), [0, 0, 0.07])], { color: P.ink, width: 1.3, alpha: 0.8 * a });
    }
    // the projection of the present point from [1:0] onto the flat axis; [1:0] itself has no image
    const phi = g.angle,
      top = onRing(PI, RING_R, ly);
    if (abs(phi - PI) > 0.03) {
      const X = flatX(phi),
        image = axisAt(X, ly);
      if (abs(X) <= AX) {
        sc.line([top, image], { color: P.ink, width: 1.1, dash: [5, 4], alpha: 0.75 * a });
        sc.bead(image, { color: P.ink, r: 4, alpha: a, key: 'image' });
      } else sc.line([top, mix(top, image, AX / abs(X))], { color: P.ink, width: 1.1, dash: [5, 4], alpha: 0.6 * a });
    }
  }

  /* ---------- card 2: the conjugate arcs sweep the spindle ---------- */
  /** The azimuth of Γ₊: 45° before the far side of the viewer, so that a quarter turn of Γ₋ sweeps the back. */
  const A_PLUS = AZ_OF.spindle + PI - 45 * DEG;
  const arcAt = (az, u, lift = 0.012) => {
    const r = 2 * wPlus(u) + lift;
    return [r * cs(az), r * sn(az), zOf(u)];
  };
  function drawSpindle(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      phi = m.spindle.phi,
      body = axial(wPlus);
    if (phi > 0.02) surf('sp-swept', body, { u: [0, 1], v: [A_PLUS, A_PLUS + phi], nu: 48, nv: 64, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.8, grid: { every: [8, 8], alpha: 0.14 } }, a);
    if (phi < TAU - 0.02) surf('sp-rest', body, { u: [0, 1], v: [A_PLUS + phi, A_PLUS + TAU], nu: 48, nv: 64, color: P.violet, alpha: 0.15, occlude: false }, a);
    // the ink axial baseline: collinear doubling, 0 → 1 → 0 along one line, encloses nothing
    sc.line([[0, 0, -1.24], [0, 0, 1.24]], { color: P.ink, width: 1.5, alpha: 0.85 * a });
    if (phi > 0.02) sc.fan([C0, ...sample(Math.max(2, Math.ceil((phi / TAU) * 64)), (t) => [R_WAIST * 0.97 * cs(A_PLUS + t * phi), R_WAIST * 0.97 * sn(A_PLUS + t * phi), 0])], { fill: P.violet, alpha: 0.26 * a });
    tube('gp', sample(48, (u) => arcAt(A_PLUS, u)), P.cyan, 0.02, a * exact, 0.45);
    tube('gm', sample(48, (u) => arcAt(A_PLUS + phi, u)), P.magenta, 0.02, a * flat, 0.45);
    // ket goes up from 0 to 1, bra comes back down
    sc.arrow(arcAt(A_PLUS, 0.7), arcAt(A_PLUS, 0.8), { color: P.cyan, width: 2.4, headSize: 12, alpha: a * exact });
    sc.arrow(arcAt(A_PLUS + phi, 0.3), arcAt(A_PLUS + phi, 0.2), { color: P.magenta, width: 2.4, headSize: 12, alpha: a * flat });
    sc.arrow(C0, scale(arcAt(A_PLUS, 0.5, 0), 0.92), { color: P.cyan, width: 1.8, headSize: 9, alpha: 0.9 * a * exact });
    if (phi > 0.05 && phi < TAU - 0.05) sc.arrow(C0, scale(arcAt(A_PLUS + phi, 0.5, 0), 0.92), { color: P.magenta, width: 1.8, headSize: 9, alpha: 0.9 * a * flat });
    sc.circle(C0, [0, 0, 1], R_WAIST + 0.012, { color: P.cyan, width: 2, alpha: a * exact, back: 0.35 });
    for (const z of [-1, 1]) sc.bead([0, 0, z], { color: P.violet, r: 4.6, alpha: a, key: 'pole' + z });
  }

  /* ---------- card 3: the rational chords on the meridian section ---------- */
  function drawCayley(m, a) {
    if (a < 0.01) return;
    const { exact } = weight(),
      g = m.cayley,
      ly = 0.012 * towardY(),
      v0 = towardY() < 0 ? 0 : PI;
    surf('ca-half', axial(wPlus), { u: [0, 1], v: [v0, v0 + PI], nu: 48, nv: 48, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.8, grid: { every: [8, 8], alpha: 0.14 } }, a);
    surf('ca-face', (u, s) => [s * 2 * wPlus(u), 0, zOf(u)], { u: [0, 1], v: [-1, 1], nu: 48, nv: 16, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.34, grid: { every: [12, 16], alpha: 0.1 } }, a);
    const F = (u, w, sgn = 1) => [sgn * 2 * w, ly, zOf(u)];
    // the rims of the face: the two arcs of (u − 1/2)² + (|w| + 1/2)² = 1/2
    for (const sgn of [1, -1]) sc.line(sample(48, (u) => F(u, wPlus(u), sgn)), { color: P.violet, width: 1.6, alpha: 0.9 * a });
    // the waist u = 1/2: across the face and round the half body
    sc.line([F(0.5, -W_HALF), F(0.5, W_HALF)], { color: P.cyan, width: 1.2, dash: [4, 4], alpha: 0.8 * a * exact });
    tube('ca-waist', sample(40, (t) => [(R_WAIST + 0.012) * cs(v0 + t * PI), (R_WAIST + 0.012) * sn(v0 + t * PI), 0]), P.cyan, 0.012, a * exact, 0.45);
    const pole0 = [0, ly, -1],
      pole1 = [0, ly, 1],
      pm = F(g.u, g.w),
      pt = F(g.ut, g.wt);
    if (g.m > 0.999) {
      // m = 1: the chord is the tangent w = u at 0, and the pair is the two poles
      for (const sgn of [1, -1]) sc.line([pole0, F(0.3, 0.3, sgn)], { color: P.cyan, width: 1.3, dash: [5, 4], alpha: 0.85 * a * exact });
    } else {
      sc.line([pole0, pm], { color: P.cyan, width: 1.8, alpha: a * exact });
      sc.line([pm, F(g.u * 1.24, g.w * 1.24)], { color: P.cyan, width: 1.1, dash: [4, 4], alpha: 0.6 * a });
      sc.line([pole0, pt], { color: P.cyan, width: 1.2, dash: [6, 4], alpha: 0.8 * a * exact });
      sc.line([pm, pt], { color: P.cyan, width: 1.2, dash: [2, 3], alpha: 0.85 * a });
      sc.line([pole0, F(g.u, g.w, -1)], { color: P.cyan, width: 1.1, alpha: 0.55 * a * exact });
    }
    for (const [key, p] of [
      ['pt', pt],
      ['pmL', F(g.u, g.w, -1)],
      ['ptL', F(g.ut, g.wt, -1)]
    ])
      sc.bead(p, { color: P.cyan, r: 4.2, alpha: a, key });
    for (const [key, p] of [
      ['c0', pole0],
      ['c1', pole1]
    ])
      sc.bead(p, { color: P.violet, r: 3.6, alpha: a, key });
  }

  /* ---------- card 4: ℬ_Ω inside the light-cone diamond ---------- */
  function drawEnvelope(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      lam = m.envelope.lam,
      D = sc.facing(),
      az = Math.atan2(D[1], D[0]),
      Rh = sideDir();
    surf('en-body', axial(wPlus), { u: [0, 1], v: [0, TAU], nu: 48, nv: 72, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.8, grid: { every: [8, 9], alpha: 0.14 } }, a);
    // ♢: the far half an opaque inner wall, the near half glass; u = 1/2 is a grid row, so the crease stays sharp
    surf('en-back', axial(wDia), { u: [0, 1], v: [az + PI / 2, az + 1.5 * PI], nu: 64, nv: 36, colors: [P.stage, P.magenta], range: [0, 1], value: () => 0.22, grid: { every: [16, 6], alpha: 0.24 } }, a);
    surf('en-front', axial(wDia), { u: [0, 1], v: [az - PI / 2, az + PI / 2], nu: 64, nv: 36, color: P.magenta, alpha: 0.06 + 0.05 * flat, occlude: false }, a);
    if (lam > 0.02 && lam < 0.98) surf('en-shell', axial((u) => wLam(u, lam)), { u: [0, 1], v: [0, TAU], nu: 64, nv: 60, color: P.magenta, alpha: 0.16, occlude: false }, a);
    // the ears ♢ \ ℬ_Ω as far as w_λ reaches, in the plane through the axis that faces the viewer
    const sil = (r, z, s) => [s * r * Rh[0], s * r * Rh[1], z];
    if (lam > 0.01)
      for (const s of [1, -1])
        surf(
          s > 0 ? 'ear-r' : 'ear-l',
          (u, t) => {
            const r0 = 2 * wPlus(u);
            return sil(r0 + t * (2 * wLam(u, lam) - r0), zOf(u), s);
          },
          { u: [0, 1], v: [0, 1], nu: 64, nv: 2, color: P.magenta, alpha: 0.36 * flat, occlude: false },
          a
        );
    // the tangent rays w = ±u from 0 and w = ±(1 − u) from 1; past the crease they run on and never close
    for (const s of [1, -1]) {
      sc.line([sil(0, -1, s), sil(1, 0, s)], { color: P.magenta, width: 1.4, alpha: 0.85 * a * flat });
      sc.line([sil(0, 1, s), sil(1, 0, s)], { color: P.magenta, width: 1.4, alpha: 0.85 * a * flat });
      sc.line([sil(1, 0, s), sil(1.56, 0.56, s)], { color: P.magenta, width: 1.1, dash: [5, 4], alpha: 0.65 * a * flat });
      sc.line([sil(1, 0, s), sil(1.56, -0.56, s)], { color: P.magenta, width: 1.1, dash: [5, 4], alpha: 0.65 * a * flat });
    }
    sc.circle(C0, [0, 0, 1], R_WAIST + 0.012, { color: P.cyan, width: 2.2, alpha: a * exact, back: 0.35 });
    if (lam > 0.01) {
      const rc = 2 * wLam(0.5, lam) - 0.02;
      tube('crease', sample(96, (t) => [rc * cs(t * TAU), rc * sn(t * TAU), 0]), P.magenta, 0.015, a * flat, 0.5);
    }
    for (const z of [-1, 1]) sc.bead([0, 0, z], { color: P.violet, r: 4.6, alpha: a, key: 'epole' + z });
  }

  /* ---------- card 5: the seams of ℬ_Ω and the Penrose–Carter diagram ---------- */
  const CL = [-1.32, 0, 0],
    K5 = 0.94,
    OP = [0.62, 0, 0];
  /** The plate of the diagram is turned 24° from the screen of its scene, so that it catches the light. */
  const PLATE_A = AZ_OF.penrose + PI / 2 - 24 * DEG,
    E_R = [cs(PLATE_A), sn(PLATE_A), 0],
    N_P = cross(E_R, [0, 0, 1]);
  /** A point (T, R) of the diagram on its plate, T up and R along E_R, both divided by π; lifted along its normal. */
  const toW = (T, R, lift = 0) => add(add(OP, add(scale(E_R, R / PI), [0, 0, T / PI])), scale(N_P, lift));
  const dialAt = (v) => add(toW(-1.22 * PI, 0), scale(E_R, 0.08 + 0.28 * v));
  /** The first seam, 25° off the line of sight of the scene, so that the front gap shows its faces. */
  const TH0 = AZ_OF.penrose + 25 * DEG;
  function drawPenrose(m, a) {
    if (a < 0.01) return;
    const { exact, flat } = weight(),
      g = m.penrose,
      lift = 0.008 * (dot(N_P, sc.facing()) >= 0 ? 1 : -1);
    farBowl('bowl-p', CL, 1, a, 0.05);
    glass('t3-p', CL, 1, a);
    for (let k = 0; k < 3; k++) {
      const a0 = TH0 + (k * TAU) / 3,
        a1 = a0 + TAU / 3,
        mid = (a0 + a1) / 2,
        o = add(CL, [0.11 * cs(mid), 0.11 * sn(mid), 0]),
        rim = (al) => (u) => {
          const r = 2 * wPlus(u) * K5;
          return add(o, [r * cs(al), r * sn(al), zOf(u) * K5]);
        };
      surf('wedge' + k, axial(wPlus, K5, o), { u: [0, 1], v: [a0, a1], nu: 40, nv: 28, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.8, grid: { every: [8, 7], alpha: 0.14 } }, a);
      for (const [j, al] of [
        [0, a0],
        [1, a1]
      ]) {
        surf(`seam${k}${j}`, (u, s) => add(o, scale(sub(rim(al)(u), o), s)).map((x, i) => (i === 2 ? o[2] + zOf(u) * K5 : x)), { u: [0, 1], v: [0, 1], nu: 32, nv: 4, colors: [P.stage, P.violet], range: [0, 1], value: () => 0.16, grid: { every: [8, 4], alpha: 0.2 } }, a);
        sc.line(sample(32, rim(al)), { color: P.ink, width: 1.2, alpha: 0.85 * a });
        // the seam as a face of this wedge points out of it; the two faces of a gap point at each other
        const out = j ? [-sn(al), cs(al), 0] : [sn(al), -cs(al), 0],
          c = add(o, [0.5 * R_WAIST * K5 * cs(al), 0.5 * R_WAIST * K5 * sn(al), 0]);
        sc.arrow(c, add(c, scale(out, 0.13)), { color: P.ink, width: 1.6, headSize: 8, alpha: 0.95 * a });
      }
      sc.line([add(o, [0, 0, -K5]), add(o, [0, 0, K5])], { color: P.ink, width: 1.1, alpha: 0.7 * a });
    }
    // the diagram: the right half r ≥ 0, the left half x < 0 for d = 2, only the T axis for d = 1
    const wR = g.wR,
      wL = g.wL,
      half = (key, sgn, w) =>
        w > 0.01 &&
        surf(
          key,
          (s, b) => {
            const T = PI * (2 * s - 1);
            return toW(T, sgn * w * b * (PI - abs(T)));
          },
          {
            u: [0, 1],
            v: [0, 1],
            nu: 64,
            nv: 20,
            colors: [P.stage, P.magenta],
            range: [0, 1],
            value: (s, b) => {
              const T = PI * (2 * s - 1);
              return 0.12 + 0.09 * omegaOf(T, b * (PI - abs(T)));
            }
          },
          a
        );
    half('pen-r', 1, wR);
    half('pen-l', -1, wL);
    if (wR < 0.02 && wL < 0.02) tube('pen-t', [toW(-PI, 0), toW(PI, 0)], P.magenta, 0.014, a * flat, 0.4);
    // Minkowski lines t = const and r = const, carried through (T, R) = (minkowskiT, minkowskiR)
    const rays = sample(36, (x) => Math.tan(x * 1.545)),
      both = [...rays.slice(1).reverse().map((r) => -r), ...rays];
    for (const [w, sgn] of [
      [wR, 1],
      [wL, -1]
    ]) {
      if (w < 0.05) continue;
      for (const t of [-2, -0.8, 0, 0.8, 2]) sc.line(rays.map((r) => toW(mT(t, r), sgn * w * mR(t, r), lift)), { color: P.ink, width: 1, alpha: 0.5 * a });
      for (const r of [0.5, 1.2, 3]) sc.line(both.map((t) => toW(mT(t, r), sgn * w * mR(t, r), lift)), { color: P.ink, width: 1, alpha: 0.5 * a });
      sc.line([toW(-PI, 0, lift), toW(0, sgn * w * PI, lift), toW(PI, 0, lift)], { color: P.magenta, width: 1.8, alpha: 0.95 * a * flat });
    }
    if (wL < 0.5) sc.line([toW(-PI, 0, lift), toW(PI, 0, lift)], { color: P.ink, width: 1.6, alpha: 0.85 * a });
    sc.bead(toW(PI, 0, lift), { color: P.magenta, r: 5, alpha: a, key: 'ip' });
    sc.bead(toW(-PI, 0, lift), { color: P.magenta, r: 5, alpha: a, key: 'im' });
    if (wR > 0.5) sc.bead(toW(0, PI * wR, lift), { color: P.magenta, r: 5, alpha: a, key: 'i0' });
    if (wL > 0.5) sc.bead(toW(0, -PI * wL, lift), { color: P.magenta, r: 5, alpha: a, key: 'i0l' });
    // the dial of d under the plate
    sc.line([dialAt(0), dialAt(3)], { color: P.violet, width: 1.4, alpha: 0.8 * a });
    for (let k = 0; k < 4; k++) sc.bead(dialAt(k), { color: P.violet, r: 3.4, alpha: a, key: 'dial' + k });
    if (exact > 0.9) sc.circle(add(CL, [0, 0, 0]), [0, 0, 1], R_WAIST * K5 + 0.08, { color: P.cyan, width: 1.4, alpha: 0.6 * a, back: 0.3 });
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['OmegaMath 双圆弧', 'OMEGAMATH DUAL ARCS'],
    ['相对论菱形（MODEL）', 'RELATIVISTIC DIAMOND (MODEL)']
  ];
  const SCENE_NAME = {
    meridian: [['ℚℙ¹ 上的两条弧', 'TWO ARCS ON ℚℙ¹'], ['闭合时间路径 C₊ ∪ C₋', 'CLOSED TIME PATH C₊ ∪ C₋']],
    spindle: [['共轭双弧与 ℬ<sub>Ω</sub>', 'CONJUGATE ARCS & ℬ<sub>Ω</sub>'], ['ket 支与 bra 支', 'KET & BRA BRANCHES']],
    cayley: [['有理凯莱对偶点', 'RATIONAL CAYLEY PAIRS'], ['速度 m 的世界线', 'WORLDLINES OF SPEED m']],
    envelope: [['平直切线补丁', 'FLAT TANGENT PATCH'], ['因果菱形 I⁺(0) ∩ I⁻(1)', 'CAUSAL DIAMOND I⁺(0) ∩ I⁻(1)']],
    penrose: [['接缝对消与共形角点', 'SEAMS & CONFORMAL CORNERS'], ['彭罗斯—卡特图', 'PENROSE–CARTER DIAGRAM']]
  };
  const pairText = (r) => `${fstr(r.m)} ↔ ${fstr(r.mt)}`;
  const kappaF = (phi) => cs(phi / 2) ** 2;
  const gapText = () => {
    const r = PAIRS[4],
      gap = W_HALF - fval(r.w);
    return `${fix(gap * 1000000, 2)} × 10⁻⁶`;
  };
  /** The live regime of the scene: the HUD line and the card note both read it. */
  function regimeOf(m) {
    const g = m[state.scene];
    return g.f ? 'moving' : state.scene[0] + g.k;
  }
  function keyOf(m, s = state.scene) {
    switch (s) {
      case 'meridian': {
        const g = m.meridian;
        return g.st ? `${g.st.label} · κ = ${fstr(g.st.kappa)}` : `κ ${approx(kappaF(g.angle), 3)}`;
      }
      case 'spindle': {
        const g = m.spindle;
        return g.st ? `detGram3 = ${fstr(g.st.gram)}` : `φ ${degText(g.phi, false)}`;
      }
      case 'cayley': {
        const g = m.cayley;
        return g.pair ? `m = ${pairText(g.pair)}` : `m ${approx(g.m, 3)}`;
      }
      case 'envelope': {
        const g = m.envelope;
        return g.lamQ ? `Δw′(1/2) = ${fstr(times(whole(-2), g.lamQ))}` : `λ ${approx(g.lam, 2)}`;
      }
      default: {
        const g = m.penrose;
        return g.d ? `d = ${g.d} · ♢/ℬ<sub>Ω</sub> ≈ ${fix(BLOAT[g.d - 1].ratio, 4)}×` : `d ${g.k + 1} → ${g.k + 2}`;
      }
    }
  }
  function bigline(m) {
    const s = state.scene;
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${keyOf(m)}</span>`;
  }
  /** The penrose case of d in a sentence. */
  const dCase = (d, say = L) =>
    d === 1
      ? say('d = 1：没有空间，只剩时间轴 T = 2·arctan t，两端 i⁻、i⁺。', 'd = 1: no space, only the time axis T = 2·arctan t with the ends i⁻ and i⁺.')
      : d === 2
        ? say('d = 2：x ∈ ℝ，整块菱形 |T| + |X| < π，左右各一个 i⁰。', 'd = 2: x ∈ ℝ, the whole diamond |T| + |X| < π with an i⁰ on each side.')
        : say(`d = ${d}：径向 r ≥ 0，半块菱形 0 ≤ R、|T| + R < π，即 Lean 的 diamond T R。`, `d = ${d}: radial r ≥ 0, the half diamond 0 ≤ R, |T| + R < π, the diamond T R of Lean.`);
  function subline(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens;
    if (s === 'meridian') {
      const g = m.meridian,
        st = g.st;
      if (!st) return L('沿 ℚℙ¹ 走向下一个有理站。', 'On the way to the next rational station of ℚℙ¹.');
      const isAnti = st.k === 6,
        isPast = st.k === 0 || st.k === LAST;
      if (tiny) return isAnti ? L('[1:0]：κ = 0、spread = 1，平直切轴上没有像。', '[1:0]: κ = 0, spread = 1, no image on the flat axis.') : `${st.label} · κ = ${fstr(st.kappa)} · spread = ${fstr(st.spread)}`;
      if (lens)
        return L(
          `闭合时间路径（MODEL）：前向支 C₊ 沿青色短弧从 [0:1] 走到 [1:1]，回程支 C₋ 沿品红长弧走回 [0:1]；平直时间 t = p/q 把 [1:0] 撕成 ±∞，长弧在那里被读成逆时或超前（Stueckelberg、Feynman、Wheeler）。当前 ${st.label}：κ = ${fstr(st.kappa)}。`,
          `Closed time path (MODEL): the forward branch C₊ runs along the cyan short arc from [0:1] to [1:1], the backward branch C₋ returns along the magenta long arc; flat time t = p/q tears [1:0] into ±∞, where the long arc is read as running backwards or advanced (Stueckelberg, Feynman, Wheeler). Now at ${st.label}: κ = ${fstr(st.kappa)}.`
        );
      if (isAnti) return L('对径点 [1:0]：κ = 0、spread = 1，凯莱点 (−1, 0)，品红长弧平滑穿过它；墨色平直切轴 t = p/q 在这里没有像（±∞），从 [1:0] 投出的线与切轴平行。', 'The antipode [1:0]: κ = 0, spread = 1 and the Cayley point (−1, 0); the magenta long arc passes through it smoothly, while the ink flat axis t = p/q has no image here (±∞): the line from [1:0] runs parallel to it.');
      if (isPast) return L('过去锚点 [0:1]：κ = 1、spread = 0，凯莱点 (1, 0)。青色短弧 Γ<sub>in</sub> 经 [1:2] 到 [1:1] 走 90°，品红长弧 Γ<sub>out</sub> 经 [−1:1]、[1:0]、[2:1] 到 [1:1] 走 270°。', 'The past anchor [0:1]: κ = 1, spread = 0 and the Cayley point (1, 0). The cyan short arc Γ<sub>in</sub> reaches [1:1] through [1:2] in 90°, the magenta long arc Γ<sub>out</sub> through [−1:1], [1:0] and [2:1] in 270°.');
      const arcWord = st.arc === 'in' ? L('青色短弧上', 'on the cyan short arc') : st.arc === 'out' ? L('品红长弧上', 'on the magenta long arc') : L('两弧的终点', 'where the two arcs meet');
      return L(
        `${st.label}（${arcWord}）：κ = ${fstr(st.kappa)}、spread = ${fstr(st.spread)}，凯莱点 ${pair(st.X, st.Y)}，X² + Y² = 1；墨色平直切轴上 t = ${fstr(st.x)}，弧长被放大 1 + t² = ${fstr(st.flat)} 倍。`,
        `${st.label} (${arcWord}): κ = ${fstr(st.kappa)}, spread = ${fstr(st.spread)}, the Cayley point ${pair(st.X, st.Y)} with X² + Y² = 1; on the ink flat axis t = ${fstr(st.x)}, and arc length is stretched by 1 + t² = ${fstr(st.flat)}.`
      );
    }
    if (s === 'spindle') {
      const g = m.spindle,
        st = g.st;
      if (!st) return L(`Γ₋ 正绕轴转过 φ ${degText(g.phi, false)}，紫色的 ℬ<sub>Ω</sub> 跟着扫出来。`, `Γ₋ is turning about the axis, φ ${degText(g.phi, false)}; the violet ℬ<sub>Ω</sub> is swept behind it.`);
      if (tiny) return `φ ${degText(st.angle, true)} · P = ${fstr(st.kappa)} · detGram3 = ${fstr(st.gram)}`;
      if (lens)
        return L(
          `两路径干涉（MODEL）：ket 支 Γ₊ 与 bra 支 Γ₋ 的相位差读作 φ ${degText(st.angle, true)}，拉姆齐条纹 P = cos²(φ/2) = κ = ${fstr(st.kappa)}；条纹的 P(1 − P) 正是 detGram3 = ${fstr(st.gram)}。`,
          `Two-path interference (MODEL): the phase difference of the ket branch Γ₊ and the bra branch Γ₋ is read as φ ${degText(st.angle, true)}; the Ramsey fringe is P = cos²(φ/2) = κ = ${fstr(st.kappa)}, and its P(1 − P) is exactly detGram3 = ${fstr(st.gram)}.`
        );
      return L(
        `Γ₋ 张开 φ ${degText(st.angle, true)}（${st.label}）：鼓出方向 Q(φ) = (${st.quat.join(', ')})，detGram3(1, pHalf, Q) = κ · spread = ${fstr(st.gram)}；正交（[1:1]，90°）时为 1/4，共线（φ = 0°、180°）时为 0，和墨色轴线的单路倍增一样张不开体积。`,
        `Γ₋ opened by φ ${degText(st.angle, true)} (${st.label}): its bulge Q(φ) = (${st.quat.join(', ')}) gives detGram3(1, pHalf, Q) = κ · spread = ${fstr(st.gram)}; it is 1/4 when orthogonal ([1:1], 90°) and 0 when collinear (φ = 0°, 180°), like the collinear doubling along the ink axis, which encloses nothing.`
      ).replace(/-/g, '−');
    }
    if (s === 'cayley') {
      const g = m.cayley,
        r = g.pair;
      if (!r) return L('弦的斜率正走向下一个有理值。', 'The chord slope is on the way to the next rational value.');
      if (tiny) return r.k ? `${pair(r.u, r.w)} ↔ ${pair(r.ut, r.wt)}` : L('m = 1：弦就是切线，两极互为对偶。', 'm = 1: the chord is the tangent; the poles are dual.');
      if (lens)
        return L(
          `速度 m 的世界线（MODEL，c = 1）：从 0 出发、速度 m = ${fstr(r.m)} 的世界线在 P(m) ${pair(r.u, r.w)} 离开 ℬ<sub>Ω</sub>；m = 1 是光线，正好是 0 处的切线。对偶 ${MT} = (1 − m)/(1 + m) = ${fstr(r.mt)} 的世界线在镜像点 ${pair(r.ut, r.wt)} 离开。`,
          `Worldlines of speed m (MODEL, c = 1): the worldline from 0 at speed m = ${fstr(r.m)} leaves ℬ<sub>Ω</sub> at P(m) ${pair(r.u, r.w)}; m = 1 is a light ray, exactly the tangent at 0. The worldline of the dual speed ${MT} = (1 − m)/(1 + m) = ${fstr(r.mt)} leaves at the mirror point ${pair(r.ut, r.wt)}.`
        );
      if (!r.k) return L(`m = 1 是 (0, 0) 处的切线斜率：弦退化为切线 w = u，P(1) = (0, 0)；对偶 ${MT} = 0 落在 (1, 0)：两极互为对偶。`, `m = 1 is the slope of the tangent at (0, 0): the chord degenerates into the tangent w = u and P(1) = (0, 0); the dual ${MT} = 0 lands on (1, 0): the two poles are dual.`);
      const crest = r.k === 4 ? L(`；w = 35/169 与腰半宽 (√2 − 1)/2 只差约 ${gapText()}`, `; w = 35/169 misses the waist half-width (√2 − 1)/2 by about ${gapText()}`) : '';
      return L(
        `斜率 m = ${fstr(r.m)} 的弦再交母线于 P(m) = ${pair(r.u, r.w)}；${MT} = (1 − m)/(1 + m) = ${fstr(r.mt)} 给出 P(${MT}) = ${pair(r.ut, r.wt)}：u + ${UT} = 1，w 相同，两点关于腰 u = 1/2 镜像，(u − 1/2)² + (w + 1/2)² − 1/2 = 0${crest}。`,
        `The chord of slope m = ${fstr(r.m)} meets the generator again at P(m) = ${pair(r.u, r.w)}; ${MT} = (1 − m)/(1 + m) = ${fstr(r.mt)} gives P(${MT}) = ${pair(r.ut, r.wt)}: u + ${UT} = 1 with the same w, the two points mirror each other across the waist u = 1/2, and (u − 1/2)² + (w + 1/2)² − 1/2 = 0${crest}.`
      );
    }
    if (s === 'envelope') {
      const g = m.envelope,
        q = g.lamQ;
      if (!q) return L(`λ ${approx(g.lam, 2)}：剖面正从 w₊ 推向 min(u, 1 − u)。`, `λ ${approx(g.lam, 2)}: the profile is moving from w₊ towards min(u, 1 − u).`);
      const jump = fstr(times(whole(-2), q));
      if (tiny) return `λ = ${fstr(q)} · Δw′(1/2) = ${jump}`;
      if (lens)
        return L(
          `因果菱形 ♢ = I⁺(0) ∩ I⁻(1)（MODEL 读法）：0 的未来光锥与 1 的过去光锥之交，两锥的交线就是 u = 1/2 处的折角环（菱形的边缘球面）。λ = ${fstr(q)} 时斜率跳变 Δw′ = ${jump}。`,
          `The causal diamond ♢ = I⁺(0) ∩ I⁻(1) (MODEL reading): the future light cone of 0 meets the past light cone of 1, and the two cones cross in the crease ring at u = 1/2, the edge sphere of the diamond. At λ = ${fstr(q)} the slope jumps by Δw′ = ${jump}.`
        );
      if (isZero(q)) return L('λ = 0：只有纺锤 ℬ<sub>Ω</sub>，u = 1/2 的青色腰环光滑（w₊′ = 0，Δw′ = 0）；外面的品红菱形 ♢ 在两极与它相切。', 'λ = 0: only the spindle ℬ<sub>Ω</sub>; the cyan waist ring at u = 1/2 is smooth (w₊′ = 0, Δw′ = 0), and the magenta diamond ♢ outside touches it tangentially at the poles.');
      if (equal(q, ONE)) return L('λ = 1：剖面就是菱形 min(u, 1 − u)，u = 1/2 处 90° 折角，Δw′ = −2；腰半宽 1/2 是纺锤 (√2 − 1)/2 的 √2 + 1 ≈ 2.4142 倍，三维体积是 2/(10 − 3π) ≈ 3.4769 倍。', 'λ = 1: the profile is the diamond min(u, 1 − u) with a 90° crease at u = 1/2, Δw′ = −2; the waist half-width 1/2 is √2 + 1 ≈ 2.4142 times the (√2 − 1)/2 of the spindle and the volume 2/(10 − 3π) ≈ 3.4769 times.');
      return L(
        `λ = ${fstr(q)}：剖面 w<sub>λ</sub> = (1 − λ)w₊ + λ·min(u, 1 − u) 在 u = 1/2 处斜率跳 Δw′ = −2λ = ${jump}，品红折角环半径 w<sub>λ</sub>(1/2) ${approx(wLam(0.5, fval(q)), 4)}；品红耳朵是 w<sub>λ</sub> 多出纺锤的部分。`,
        `λ = ${fstr(q)}: the profile w<sub>λ</sub> = (1 − λ)w₊ + λ·min(u, 1 − u) jumps in slope by Δw′ = −2λ = ${jump} at u = 1/2, and the magenta crease ring has radius w<sub>λ</sub>(1/2) ${approx(wLam(0.5, fval(q)), 4)}; the magenta ears are what w<sub>λ</sub> adds to the spindle.`
      );
    }
    const g = m.penrose;
    if (!g.d) return L('彭罗斯图正在换维数。', 'The Penrose diagram is changing dimension.');
    const b = BLOAT[g.d - 1];
    if (tiny) return `d = ${g.d} · ♢/ℬ<sub>Ω</sub> ≈ ${fix(b.ratio, 4)}× · Ω(i) = 0`;
    if (lens)
      return L(
        `共形紧化（MODEL 读法）：无限的闵可夫斯基 (t, r) 由 arctan(t ± r) 收进有限菱形，代价是 i⁺、i⁻、i⁰ 上 Ω = 0，品红斜边是零性无穷远 ℐ⁺、ℐ⁻；ℬ<sub>Ω</sub> 在紧致的 𝕋₃ 里本来就有限。${dCase(g.d, ZH)}`,
        `Conformal compactification (MODEL reading): the infinite Minkowski (t, r) is brought into a finite diamond by arctan(t ± r), at the price of Ω = 0 at i⁺, i⁻ and i⁰; the magenta slanted edges are null infinity ℐ⁺ and ℐ⁻, while ℬ<sub>Ω</sub> is finite in the compact 𝕋₃ from the start. ${dCase(g.d, EN)}`
      );
    return L(
      `左：ℬ<sub>Ω</sub> 剖成三块楔形，每道接缝被两侧以相反的定向计入，相加时对消（1 轴 · 3 缝 · 3 楔 · 1 体），外表面闭合无边，∂∂ = 0。右：Ω = cos T + cos R 在三个角上为 0。${dCase(g.d, ZH)}♢/ℬ<sub>Ω</sub> ≈ ${fix(b.ratio, 4)}。`,
      `Left: ℬ<sub>Ω</sub> cut into three wedges; each seam is counted by its two sides with opposite orientations and cancels in the sum (1 axis · 3 seams · 3 wedges · 1 body), and the outer surface closes without a rim, ∂∂ = 0. Right: Ω = cos T + cos R is 0 at the three corners. ${dCase(g.d, EN)} ♢/ℬ<sub>Ω</sub> ≈ ${fix(b.ratio, 4)}.`
    );
  }
  function legendItems() {
    const lens = state.lens;
    switch (state.scene) {
      case 'meridian':
        return [
          ['vi', L('母球 𝕋₃ · 子午圆盘', 'mother sphere 𝕋₃ · meridian disc')],
          ['cy', lens ? L('C₊ 前向支', 'C₊ forward branch') : L('Γ<sub>in</sub> 短弧', 'Γ<sub>in</sub> short arc')],
          ['mg', lens ? L('C₋ 回程支', 'C₋ backward branch') : L('Γ<sub>out</sub> 长弧', 'Γ<sub>out</sub> long arc')],
          ['ik', L('平直切轴 t = p/q', 'flat axis t = p/q')],
          ['am', L('当前点', 'current point')]
        ];
      case 'spindle':
        return [
          ['vi', L('ℬ<sub>Ω</sub> · 张开的扇面', 'ℬ<sub>Ω</sub> · opening fan')],
          ['cy', L('Γ₊ · 光滑腰环', 'Γ₊ · smooth waist ring')],
          ['mg', 'Γ₋'],
          ['ik', L('共线基线', 'collinear baseline')],
          ['am', L('当前张角', 'current opening')]
        ];
      case 'cayley':
        return [
          ['vi', L('半个 ℬ<sub>Ω</sub> 与切面', 'half of ℬ<sub>Ω</sub> and its cut')],
          ['cy', L('弦 · 对偶点 · 腰', 'chords · dual points · waist')],
          ['am', 'P(m)']
        ];
      case 'envelope':
        return [
          ['vi', 'ℬ<sub>Ω</sub>'],
          ['cy', L('光滑腰环 Δw′ = 0', 'smooth waist Δw′ = 0')],
          ['mg', L('♢ · 折角环 · 切线耳朵', '♢ · crease ring · tangent ears')],
          ['am', L('当前 λ', 'current λ')]
        ];
      default:
        return [
          ['vi', L('ℬ<sub>Ω</sub> 的三楔 · 母球', 'wedges of ℬ<sub>Ω</sub> · mother sphere')],
          ['ik', L('接缝与轴 · 闵氏网格', 'seams and axis · Minkowski grid')],
          ['mg', L('共形菱形 · i⁺ i⁻ i⁰', 'conformal diamond · i⁺ i⁻ i⁰')],
          ['am', L('当前 d', 'current d')]
        ];
    }
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    const s = state.scene,
      two = (zh, en) => [zh, en];
    if (s === 'meridian') {
      const st = m.meridian.st;
      if (st && st.k === 6)
        return {
          long: two('青色短弧 Γ<sub>in</sub>（90°）与品红长弧 Γ<sub>out</sub>（270°）都从 [0:1] 走到 [1:1]，合起来是整个 ℚℙ¹。琥珀点停在对径点 [1:0]：κ = 0、spread = 1，长弧平滑穿过；墨色平直切轴在这里没有像。', 'The cyan short arc Γ<sub>in</sub> (90°) and the magenta long arc Γ<sub>out</sub> (270°) both run from [0:1] to [1:1] and together make the whole ℚℙ¹. The amber point rests on the antipode [1:0]: κ = 0, spread = 1, and the long arc passes through smoothly; the ink flat axis has no image here.'),
          fig: two('青色短弧 90°、品红长弧 270° 都到 [1:1]；在 [1:0]，κ = 0，平直切轴没有像。', 'The cyan short arc (90°) and the magenta long arc (270°) both reach [1:1]; at [1:0], κ = 0 and the flat axis has no image.')
        };
      const text = st ? `${st.label} · κ = ${fstr(st.kappa)} · spread = ${fstr(st.spread)}` : '…';
      return {
        long: two(`琥珀点沿 ℚℙ¹ 走：${text}，κ + spread = 1；墨色虚线从 [1:0] 把它投到平直切轴上，越靠近 [1:0] 投得越远。`, `The amber point walks along ℚℙ¹: ${text}, κ + spread = 1; the ink dashed line from [1:0] projects it onto the flat axis, and the closer it gets to [1:0] the farther its image runs.`),
        fig: two(`${text}：两者之和为 1。`, `${text}: they add up to 1.`)
      };
    }
    if (s === 'spindle') {
      const st = m.spindle.st,
        text = st ? `φ ${degText(st.angle, true)} · detGram3 = ${fstr(st.gram)}` : '…';
      return {
        long: two(`青色 Γ₊ 从 0 上到 1，品红 Γ₋ 从 1 回到 0，两者在腰 u = 1/2 处张开 ${st ? degText(st.angle, true).replace('= ', '') : '…'}；不透明的紫色是 Γ₋ 扫过的 ℬ<sub>Ω</sub>，紫色扇面是张角。${text}；墨色轴线是共线倍增，体积为 0。`, `The cyan Γ₊ goes up from 0 to 1 and the magenta Γ₋ comes back from 1 to 0; at the waist u = 1/2 they open by ${st ? degText(st.angle, true).replace('= ', '') : '…'}. The opaque violet is the part of ℬ<sub>Ω</sub> swept by Γ₋ and the violet fan is the opening. ${text}; the ink axis is collinear doubling, with volume 0.`),
        fig: two(`${text}；墨色共线基线为 0。`, `${text}; the ink collinear baseline gives 0.`)
      };
    }
    if (s === 'cayley') {
      const r = m.cayley.pair,
        text = r ? (r.k ? `${pair(r.u, r.w)} ↔ ${pair(r.ut, r.wt)}` : '(0, 0) ↔ (1, 0)') : '…';
      return {
        long: two(`切面上：青色实线是斜率 m 的弦，琥珀点 P(m) 是它再交母线的点，青色点 P(${MT}) 是它关于腰的镜像（虚线连接），下半边是 w 取负的同一对。${text}。`, `On the cut face: the cyan solid line is the chord of slope m, the amber point P(m) is where it meets the generator again, and the cyan point P(${MT}) is its mirror across the waist (joined by a dashed line); the lower half shows the same pair with w negative. ${text}.`),
        fig: two(`${text}：u 相加为 1，w 相同，都在圆上。`, `${text}: the u add up to 1, the w agree, both on the circle.`)
      };
    }
    if (s === 'envelope') {
      const q = m.envelope.lamQ,
        lt = q ? fstr(q) : '…',
        jt = q ? fstr(times(whole(-2), q)) : '…';
      return {
        long: two(`紫色纺锤 ℬ<sub>Ω</sub> 嵌在品红菱形 ♢ 里，两者在两极相切。青色腰环光滑（Δw′ = 0）；λ = ${lt} 时品红折角环的斜率跳 ${jt}，品红耳朵是剖面 w<sub>λ</sub> 多出纺锤的部分，品红虚线是出了折角还在延伸、不再闭合的切线。`, `The violet spindle ℬ<sub>Ω</sub> sits inside the magenta diamond ♢, tangent to it at the poles. The cyan waist ring is smooth (Δw′ = 0); at λ = ${lt} the magenta crease ring jumps in slope by ${jt}, the magenta ears are what the profile w<sub>λ</sub> adds to the spindle, and the magenta dashed lines are the tangents running on past the crease, never closing.`),
        fig: two(`λ = ${lt}：品红折角环 Δw′ = ${jt}，青色腰环 Δw′ = 0。`, `λ = ${lt}: the magenta crease ring has Δw′ = ${jt}, the cyan waist ring 0.`)
      };
    }
    const d = m.penrose.d;
    return {
      long: two(`左边母球里的紫色 ℬ<sub>Ω</sub> 剖成三楔，墨色接缝成对，箭头相向：两侧的定向相反，求和时对消。右边是 d = ${d || '…'} 的品红彭罗斯—卡特图，墨色曲线是闵氏 t、r 网格，品红点 i⁺、i⁻、i⁰ 上 Ω = 0。`, `On the left the violet ℬ<sub>Ω</sub> in the mother sphere is cut into three wedges; the ink seams come in pairs with arrows facing each other: the two sides carry opposite orientations and cancel in the sum. On the right is the magenta Penrose–Carter diagram of d = ${d || '…'}, with the Minkowski t and r lines in ink and Ω = 0 at the magenta points i⁺, i⁻ and i⁰.`),
      fig: two(`d = ${d || '…'}：Ω 在 i⁺、i⁻、i⁰ 为 0；三道接缝成对对消。`, `d = ${d || '…'}: Ω = 0 at i⁺, i⁻ and i⁰; the three seams cancel in pairs.`)
    };
  }

  /* ---------- labels ---------- */
  function tags(m) {
    const s = state.scene,
      tiny = small(),
      lens = state.lens === 1;
    const N = (key, p, html, cls) => sc.tag(key, p, html, 'raw backed ' + cls, { occlude: false });
    if (s === 'meridian') {
      const g = m.meridian,
        now = g.st ? g.st.k % LAST : -1;
      if (now !== 0) N('past', off(onRing(0), -20, -14), lens ? '[0:1] · 0' : '[0:1] · κ = 1', 'c-vi');
      if (now !== 3) N('target', off(onRing(PI / 2), 40, 0), '[1:1] · κ = 1/2', 'c-vi');
      if (now !== 6) N('anti', off(onRing(PI), 0, 18), lens ? '[1:0] · t = ±∞' : '[1:0] · κ = 0', 'c-mg');
      N('gin', offOut(onRing(PI / 4), C0, 30), lens ? 'C₊ · 90°' : 'Γ<sub>in</sub> · 90°', 'c-cy');
      N('gout', offOut(onRing(1.32 * PI), C0, 34), lens ? 'C₋ · 270°' : 'Γ<sub>out</sub> · 270°', 'c-mg');
      if (!tiny) N('axis', off(axisAt(AX, 0), -12, -16), lens ? 't ∈ ℝ → ±∞' : 't = p/q → ±∞', 'c-ik');
      const here = onRing(g.angle);
      N('now', offOut(here, C0, 34), g.st ? `${g.st.label} · κ = ${fstr(g.st.kappa)}` : `κ ${approx(kappaF(g.angle), 3)}`, 'c-am');
    }
    if (s === 'spindle') {
      const g = m.spindle,
        st = g.st;
      N('p0', off([0, 0, -1], 0, -16), '0', 'c-vi');
      N('p1', off([0, 0, 1], 0, 16), '1', 'c-vi');
      N('gp', offOut(arcAt(A_PLUS, 0.62), [0, 0, 0.24], 30), lens ? 'Γ₊ · ket' : 'Γ₊', 'c-cy');
      N('gm', offOut(arcAt(A_PLUS + g.phi, 0.36), [0, 0, -0.28], 30), lens ? 'Γ₋ · bra' : 'Γ₋', 'c-mg');
      N('gram', off([0, 0, 0], 0, -30), st ? `detGram3 = ${fstr(st.gram)}` : '…', 'c-vi');
      if (!tiny) N('axis', off([0, 0, 1.24], 0, 14), L('共线 · detGram3 = 0', 'collinear · detGram3 = 0'), 'c-ik');
      if (!tiny) N('waist', offOut([R_WAIST * cs(AZ_OF.spindle), R_WAIST * sn(AZ_OF.spindle), 0], C0, 40), 'u = 1/2 · w₊ ≈ 0.2071', 'c-cy');
      N('now', offOut(arcAt(A_PLUS + g.phi, 0.5), C0, 30, [0, -14]), st ? `φ ${degText(st.angle, true)}` : `φ ${degText(g.phi, false)}`, 'c-am');
    }
    if (s === 'cayley') {
      const g = m.cayley,
        r = g.pair,
        ly = 0.012 * towardY();
      const pm = [2 * g.w, ly, zOf(g.u)],
        pt = [2 * g.wt, ly, zOf(g.ut)];
      N('pm', off(pm, 70, -10), r ? (r.k ? `P(m) = ${pair(r.u, r.w)}` : 'P(1) = (0, 0)') : 'P(m)', 'c-am');
      N('pt', off(pt, 70, 12), r ? (r.k ? `P(${MT}) = ${pair(r.ut, r.wt)}` : `P(${MT}) = (1, 0)`) : `P(${MT})`, 'c-cy');
      N('m', off([2 * g.w * 0.45, ly, zOf(g.u * 0.45)], 34, -6), r ? `m = ${fstr(r.m)} ↔ ${MT} = ${fstr(r.mt)}` : `m ${approx(g.m, 3)}`, 'c-cy');
      if (!tiny) N('rim', off([-2 * wPlus(0.3), ly, zOf(0.3)], -40, 0), lens ? 'r ≤ ℬ<sub>Ω</sub>' : '(u − 1/2)² + (|w| + 1/2)² = 1/2', 'c-vi');
      if (!tiny) N('waist', off([-R_WAIST, ly, 0], -34, 10), 'u = 1/2', 'c-cy');
    }
    if (s === 'envelope') {
      const g = m.envelope,
        Rh = sideDir();
      N('e0', off([0, 0, -1], 0, -16), '0', 'c-vi');
      N('e1', off([0, 0, 1], 0, 16), '1', 'c-vi');
      N('smooth', off(scale(Rh, -R_WAIST), -24, 22), 'Δw′ = 0', 'c-cy');
      const rc = 2 * wLam(0.5, g.lam);
      if (g.lam > 0.01) N('corner', off(scale(Rh, -rc), -26, -18), g.lamQ ? `Δw′ = ${fstr(times(whole(-2), g.lamQ))}` : `Δw′ ${approx(-2 * g.lam, 2)}`, 'c-mg');
      N('dia', off([0.5 * Rh[0], 0.5 * Rh[1], 0.52], 50, 6), lens ? 'I⁺(0) ∩ I⁻(1)' : '♢', 'c-mg');
      if (!tiny && g.lam > 0.25) N('ear', off([-0.75 * Rh[0], -0.75 * Rh[1], -0.42], -36, -8), '♢ \\ ℬ<sub>Ω</sub>', 'c-mg');
      if (!tiny) N('body', off([0, 0, 0.62], 30, 0), 'ℬ<sub>Ω</sub>', 'c-vi');
      N('now', off(scale(Rh, rc), 24, 16), g.lamQ ? `λ = ${fstr(g.lamQ)}` : `λ ${approx(g.lam, 2)}`, 'c-am');
    }
    if (s === 'penrose') {
      const g = m.penrose,
        lift = 0.008;
      // i⁺ sits to the right of the top corner, level with its bead and above the edge that runs down from it: the title
      // leaves no room over the corner, and a label pushed down from there covers the corner and its bead
      N('ip', off(toW(PI, 0, lift), lens ? 20 : 44, 2), lens ? 'i⁺' : 'i⁺ · Ω = 0', 'c-mg');
      N('im', off(toW(-PI, 0, lift), lens ? -22 : -44, 0), lens ? 'i⁻' : 'i⁻ · Ω = 0', 'c-mg');
      if (g.wR > 0.5) N('i0', off(toW(0, PI * g.wR, lift), 26, 0), lens ? 'i⁰' : 'i⁰ · Ω = 0', 'c-mg');
      if (lens && !tiny && g.wR > 0.5) N('scri', off(toW(PI / 2, (PI / 2) * g.wR, lift), 22, 10), 'ℐ⁺', 'c-mg');
      N('body', off(add(CL, [0, 0, K5]), 0, 18), 'ℬ<sub>Ω</sub> · ∂∂ = 0', 'c-vi');
      if (!tiny) N('seam', off(add(CL, [0, 0, -K5]), 0, -18), L('1 轴 · 3 缝 · 3 楔 · 1 体', '1 axis · 3 seams · 3 wedges · 1 body'), 'c-ik');
      // d sits above and to the right of the current dial point: under it is the legend, round it the handle or the
      // amber halo of a still (both inside a 30 px square), and up and to the left the corner i⁻
      N('now', off(dialAt(g.v), 26, 30), g.d ? `d = ${g.d}` : `d ≈ ${fix(g.v + 1, 1)}`, 'c-am');
    }
  }
  /** A relation and its digits stay on one line. */
  const kept = (html) => html.replace(/(?:&lt;|[=≈≥]) −?\d[\d./]*/g, '<span class="nb">$&</span>').replace(/‖|ℚℙ¹|ℚ/g, '<span class="nm">$&</span>');
  const ACTS = {
    meridian: ['下一站 ▸', 'Next station ▸'],
    spindle: ['下一个张角 ▸', 'Next opening ▸'],
    cayley: ['下一组斜率 ▸', 'Next slope ▸'],
    envelope: ['λ：0 ↔ 1', 'λ: 0 ↔ 1'],
    penrose: ['下一维 ▸', 'Next d ▸']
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
  const rim = (c, r, n = 16) => range(n).map((k) => add(c, [r * cs((TAU * k) / n), r * sn((TAU * k) / n), 0]));
  const ball = (c, r) => [...rim(c, r, 12), ...range(12).map((k) => add(c, [r * cs((TAU * k) / 12), 0, r * sn((TAU * k) / 12)])), ...range(12).map((k) => add(c, [0, r * cs((TAU * k) / 12), r * sn((TAU * k) / 12)]))];
  const SIDE = {
    meridian: () => grow(around([...ball(C0, 1), axisAt(-AX, 0), axisAt(AX, 0), [0, 0, 1.12]]), 0.08),
    spindle: () => grow(around([...rim(C0, 0.5, 16), [0, 0, -1.3], [0, 0, 1.3]]), 0.08),
    cayley: () => grow(around([...rim(C0, 0.46, 16), [0.5, 0, -1.06], [-0.5, 0, 1.06], [0.5, 0, 1.06], [-0.5, 0, -1.06]]), 0.08),
    envelope: () => {
      const Rh = sideDir();
      return grow(around([...rim(C0, 1, 16), [0, 0, -1.08], [0, 0, 1.08], ...[1, -1].flatMap((s) => [[s * 1.56 * Rh[0], s * 1.56 * Rh[1], 0.56], [s * 1.56 * Rh[0], s * 1.56 * Rh[1], -0.56]])]), 0.06);
    },
    penrose: () => grow(around([...ball(CL, 1), toW(PI, 0), toW(-PI, 0), toW(0, PI), toW(0, -PI * 0.15), dialAt(0), dialAt(3), add(dialAt(0), [0, 0, -0.1])]), 0.06)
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

  /* ---------- the stage ---------- */
  /** The world point of the amber mark for a rail value v of the present scene. */
  function handleWorld(v) {
    switch (state.scene) {
      case 'meridian':
        return onRing(angleAt(v), RING_R, 0.02 * towardY());
      case 'spindle':
        return arcAt(A_PLUS + angleAt(v), 0.5);
      case 'cayley': {
        const { k, f } = split(v, 4),
          g = chordF(lerp(fval(PAIRS[k].m), fval(PAIRS[Math.min(k + 1, 4)].m), f));
        return [2 * g.w, 0.02 * towardY(), zOf(g.u)];
      }
      case 'envelope':
        return scale(sideDir(), 2 * wLam(0.5, v / 4));
      default:
        return dialAt(v);
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawMeridian(m, w.meridian);
    drawSpindle(m, w.spindle);
    drawCayley(m, w.cayley);
    drawEnvelope(m, w.envelope);
    drawPenrose(m, w.penrose);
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
  /** One strip plot: the legend items, the ranges and the drawing. */
  function strip(cv, items, x, lo, hi, axesOpt, draw) {
    const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12);
    const g = kit.plot(cv, { x, y: [lo, headroom(cv, PAD, rows.length, lo, hi)], pad: PAD });
    g.axes(axesOpt);
    draw(g);
    drawLegend(g, rows);
  }
  const DEG_TICKS = (labels) => [0, 90, 180, 270, 360].map((d, i) => [d, labels[i]]);
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot'),
      s = state.scene;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const narrow = cv.clientWidth < 300;
    if (s === 'meridian') {
      const g0 = m.meridian;
      $('plotTitle').textContent = L('κ + spread = 1 处处成立；平直放大率 1 + x² = 1/κ 在 [1:0] 处发散', 'κ + spread = 1 everywhere; the flat magnification 1 + x² = 1/κ blows up at [1:0]');
      $('plotMeta').textContent = g0.st ? g0.st.label : '…';
      strip(cv, [[P.cyan, 'κ'], [P.violet, 'spread', 'dash'], [P.magenta, '1/κ = 1 + x²'], [P.amber, L('当前点', 'current'), 'dot']], [0, 360], 0, 3.4, { xTicks: DEG_TICKS(narrow ? ['0', '[1:1]', '[1:0]', '', ''] : ['[0:1]', '[1:1]', '[1:0]', '[−1:1]', '[0:1]']), yTicks: [[0, '0'], [1, '1'], [2, '2'], [3, '3']] }, (g) => {
        g.rect(0, 0, 90, 0.12, P.cyan, { alpha: 0.5 });
        g.rect(90, 0, 360, 0.12, P.magenta, { alpha: 0.35 });
        g.hline(1, P.dim, { dash: [2, 3] });
        g.line(sample(180, (t) => [360 * t, cs(PI * t) ** 2]), P.cyan, { width: 2 });
        g.line(sample(180, (t) => [360 * t, sn(PI * t) ** 2]), P.violet, { width: 1.6, dash: [5, 4] });
        g.line(sample(360, (t) => { const k = 1 / cs(PI * t) ** 2; return k > 3.3 ? null : [360 * t, k]; }), P.magenta, { width: 1.8 });
        g.arrow([180, 2.6], [180, 3.3], { color: P.magenta, width: 1.4, headSize: 7, dash: [3, 3] });
        for (const st of STATIONS) g.dot(st.angle / DEG, fval(st.kappa), P.cyan, 2.6);
        const d = g0.angle / DEG;
        g.vline(d, P.amber, { width: 1.2 });
        g.dot(d, kappaF(g0.angle), P.amber, 4.5);
      });
    } else if (s === 'spindle') {
      const g0 = m.spindle;
      $('plotTitle').textContent = L('拉姆齐条纹 P = cos²(φ/2) 与 detGram3 = P(1 − P)：正交时最大 1/4，共线时为 0', 'Ramsey fringe P = cos²(φ/2) and detGram3 = P(1 − P): largest, 1/4, when orthogonal, 0 when collinear');
      $('plotMeta').textContent = g0.st ? `detGram3 = ${fstr(g0.st.gram)}` : '…';
      strip(cv, [[P.cyan, 'P = cos²(φ/2)'], [P.violet, 'detGram3', 'box'], [P.ink, L('共线 · 0', 'collinear · 0'), 'dot'], [P.amber, L('当前张角', 'current'), 'dot']], [0, 360], 0, 1.04, { xTicks: DEG_TICKS(['0°', '90°', '180°', '270°', '360°']), yTicks: [[0, '0'], [0.25, '1/4'], [1, '1']] }, (g) => {
        g.area(sample(180, (t) => [360 * t, sn(TAU * t) ** 2 / 4]), P.violet, { alpha: 0.32 });
        g.line(sample(180, (t) => [360 * t, sn(TAU * t) ** 2 / 4]), P.violet, { width: 1.6 });
        g.hline(0.25, P.violet, { dash: [2, 3], alpha: 0.7 });
        g.line(sample(180, (t) => [360 * t, cs(PI * t) ** 2]), P.cyan, { width: 2 });
        for (const st of STATIONS) g.dot(st.angle / DEG, fval(st.gram), P.violet, 2.6);
        for (const d of [0, 180, 360]) g.dot(d, 0, P.ink, 4, { ring: true, width: 1.6 });
        const d = g0.phi / DEG;
        g.vline(d, P.amber, { width: 1.2 });
        g.dot(d, sn(g0.phi) ** 2 / 4, P.amber, 4.5);
      });
    } else if (s === 'cayley') {
      const g0 = m.cayley;
      $('plotTitle').textContent = L('五组有理对偶点都在 (u − 1/2)² + (w + 1/2)² = 1/2 上，并关于 u = 1/2 对称', 'The five rational pairs lie on (u − 1/2)² + (w + 1/2)² = 1/2, mirrored across u = 1/2');
      $('plotMeta').textContent = g0.pair ? L('残差 0', 'residual 0') : '…';
      strip(cv, [[P.violet, 'w₊(u)'], [P.cyan, L('有理对偶点', 'rational pairs'), 'dot'], [P.amber, L('当前一对', 'current pair'), 'dot']], [-0.03, 1.03], 0, 0.235, { xTicks: [[0, '0'], [0.5, 'u = 1/2'], [1, '1']], yTicks: [[0, '0'], [0.1, '0.1'], [0.2, '0.2']] }, (g) => {
        g.vline(0.5, P.dim, { dash: [3, 3] });
        g.line(sample(120, (u) => [u, wPlus(u)]), P.violet, { width: 2 });
        if (g0.m < 0.999) g.line([[0, 0], [g0.u, g0.w]], P.cyan, { width: 1.2, alpha: 0.8 });
        for (const r of PAIRS) {
          g.dot(fval(r.u), fval(r.w), P.cyan, 3.4);
          g.dot(fval(r.ut), fval(r.wt), P.cyan, 3.4);
        }
        g.dot(g0.u, g0.w, P.amber, 5.5, { ring: true, width: 2 });
        g.dot(g0.ut, g0.wt, P.amber, 5.5, { ring: true, width: 2 });
      });
    } else if (s === 'envelope') {
      const g0 = m.envelope,
        lam = g0.lam;
      $('plotTitle').innerHTML = L('剖面 w<sub>λ</sub> = (1 − λ)w₊ + λ·min(u, 1 − u)：u = 1/2 处斜率跳 −2λ', 'Profile w<sub>λ</sub> = (1 − λ)w₊ + λ·min(u, 1 − u): the slope jumps by −2λ at u = 1/2');
      $('plotMeta').textContent = g0.lamQ ? `Δw′(1/2) = ${fstr(times(whole(-2), g0.lamQ))}` : '…';
      strip(cv, [[P.violet, 'w₊'], [P.magenta, L('插值剖面', 'profile at λ')], [P.magenta, 'min(u, 1 − u)', 'dash'], [P.amber, L('当前 λ', 'current λ'), 'dot']], [0, 1], 0, 0.54, { xTicks: [[0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[0, '0'], [W_HALF, '0.2071'], [0.5, '1/2']] }, (g) => {
        const up = sample(100, (u) => [u, wLam(u, lam)]),
          low = sample(100, (u) => [u, wPlus(u)]);
        if (lam > 0.01) g.poly([...up, ...low.reverse()], P.magenta, { alpha: 0.22 });
        g.line(sample(100, (u) => [u, wDia(u)]), P.magenta, { width: 1.4, dash: [5, 4] });
        g.line(sample(100, (u) => [u, wPlus(u)]), P.violet, { width: 2 });
        if (lam > 0.01) g.line(up, P.magenta, { width: 2 });
        g.dot(0.5, wLam(0.5, lam), P.amber, 4.5);
        if (!narrow && lam > 0.01) g.text(0.53, wLam(0.5, lam) + 0.03, g0.lamQ ? `Δw′ = ${fstr(times(whole(-2), g0.lamQ))}` : `Δw′ ${approx(-2 * lam, 2)}`, P.magenta, { size: 10 });
      });
    } else {
      const g0 = m.penrose;
      $('plotTitle').innerHTML = L('菱形与纺锤之比 ♢/ℬ<sub>Ω</sub>，d = 1 … 4', 'The ratio ♢/ℬ<sub>Ω</sub> for d = 1 … 4');
      $('plotMeta').textContent = g0.d ? `d = ${g0.d}` : '…';
      strip(cv, [[P.magenta, '♢/ℬΩ', 'box'], [P.violet, 'ℬΩ = 1'], [P.amber, L('当前 d', 'current d'), 'box']], [0.4, 4.6], 0, 8.4, { xTicks: [1, 2, 3, 4].map((d) => [d, `d = ${d}`]), yTicks: [[0, '0'], [1, '1'], [4, '4'], [8, '8']] }, (g) => {
        g.hline(1, P.violet, { width: 1.4 });
        for (const b of BLOAT) {
          const now = g0.d === b.d;
          g.rect(b.d - 0.28, 0, b.d + 0.28, b.ratio, P.magenta, { alpha: now ? 0.55 : 0.3, stroke: now ? P.amber : P.magenta, strokeAlpha: now ? 1 : 0.6, width: now ? 2 : 1 });
          if (!narrow || now) g.text(b.d, b.ratio + 0.35, `${fix(b.ratio, 4)}×`, now ? P.amber : P.ink, { align: 'center', size: 10 });
        }
      });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'meridian':
        return L('κ(p, q) = q²/(p² + q²) 与 spread(p, q) = p²/(p² + q²) 都只用整数；[1:0] 处 q = 0 也不出问题，平直坐标 t = p/q 却没有定义。', 'κ(p, q) = q²/(p² + q²) and spread(p, q) = p²/(p² + q²) use integers only; q = 0 at [1:0] is no trouble for them, while the flat coordinate t = p/q is undefined there.');
      case 'spindle':
        return L(`detGram3(1, pHalf, qHalf) = ${fstr(GRAM_ORTHO)}；共线倍增 triad(pHalf, 1, pHalf) = (${DOUBLED.join(', ')}) 给出 detGram3 = ${fstr(GRAM_COLLINEAR)}。沿 Γ₊ 出去再沿 Γ₋ 回来，u 的边差之和 = ${fstr(LOOP.closed)}。`, `detGram3(1, pHalf, qHalf) = ${fstr(GRAM_ORTHO)}; collinear doubling, triad(pHalf, 1, pHalf) = (${DOUBLED.join(', ')}), gives detGram3 = ${fstr(GRAM_COLLINEAR)}. Out along Γ₊ and back along Γ₋, the edge differences of u add up to ${fstr(LOOP.closed)}.`).replace(/\(-/g, '(−').replace(/, -/g, ', −');
      case 'cayley':
        return L(`κ(m) = 1/(1 + m²) 在 m = 1 的射流是 ${tuple(JET1)}，所以 m = 1 + η 时 u ≡ ${tuple(U_JET)}、w ≡ ${tuple(W_JET)}（mod η³）：点沿 w = u 离开 0。`, `The jet of κ(m) = 1/(1 + m²) at m = 1 is ${tuple(JET1)}, so at m = 1 + η, u ≡ ${tuple(U_JET)} and w ≡ ${tuple(W_JET)} (mod η³): the point leaves 0 along w = u.`);
      case 'envelope':
        return L('纺锤与菱形在两极同以斜率 ±1 出发（相切），只在 u = 1/2 分开：纺锤的斜率连续地过 0，菱形的斜率从 +1 跳到 −1。', 'The spindle and the diamond leave the poles with the same slopes ±1 (tangent) and part only at u = 1/2: the slope of the spindle passes through 0 continuously, that of the diamond jumps from +1 to −1.');
      default:
        return L(`三楔剖分：∂∂ 的非零项 ${CELLS.dd} 个，接缝系数之和 ${CELLS.seamSum}，外表面的边 ${CELLS.rim} 条，欧拉数 ${CELLS.euler}。`, `The three-wedge complex: ${CELLS.dd} nonzero entries of ∂∂, the seams add up to ${CELLS.seamSum}, the outer surface has ${CELLS.rim} rim edges, Euler number ${CELLS.euler}.`);
    }
  }
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      gm = m.meridian,
      gs = m.spindle,
      gc = m.cayley,
      ge = m.envelope,
      gp = m.penrose;
    const key = {
      meridian: gm.st ? `κ + spread = ${fstr(plus(gm.st.kappa, gm.st.spread))} · X² + Y² = ${fstr(plus(sq(gm.st.X), sq(gm.st.Y)))}` : '…',
      spindle: gs.st ? `detGram3 = ${fstr(gs.st.gram)} · P = ${fstr(gs.st.kappa)}` : '…',
      cayley: gc.pair ? `u + ${UT} = ${fstr(gc.pair.sum)} · w = ${fstr(gc.pair.w)}` : '…',
      envelope: ge.lamQ ? `Δw′(1/2) = ${fstr(times(whole(-2), ge.lamQ))}` : '…',
      penrose: gp.d ? `♢/ℬ<sub>Ω</sub> ≈ ${fix(BLOAT[gp.d - 1].ratio, 4)}× · Ω(i) = 0` : '…'
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roCircle', gm.st ? `${gm.st.label} · ${fstr(gm.st.kappa)} · ${fstr(gm.st.spread)} · ${pair(gm.st.X, gm.st.Y)}` : `κ ${approx(kappaF(gm.angle), 3)}`);
    put('roGram', gs.st ? `φ ${degText(gs.st.angle, true)} · P = ${fstr(gs.st.kappa)} · ${fstr(gs.st.gram)}` : `φ ${degText(gs.phi, false)}`);
    put('roPair', gc.pair ? `${pairText(gc.pair)} · ${fstr(gc.pair.u)} + ${fstr(gc.pair.ut)} = ${fstr(gc.pair.sum)} · ${fstr(gc.pair.res)}` : `m ${approx(gc.m, 3)}`);
    put('roPatch', ge.lamQ ? `λ = ${fstr(ge.lamQ)} · ${equal(ge.lamQ, ONE) ? '= 1/2' : approx(wLam(0.5, ge.lam), 4)} · ${fstr(times(whole(-2), ge.lamQ))}` : `λ ${approx(ge.lam, 2)}`);
    put('roPenrose', gp.d ? `d = ${gp.d} · ≈ ${fix(BLOAT[gp.d - 1].ratio, 4)}× · ${CORNERS.map((c) => (c.omega === 0 ? '0' : fix(c.omega, 3))).join(', ')}` : '…');
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pillKey = {
      meridian: ['κ', gm.st ? fstr(gm.st.kappa) : '…'],
      spindle: ['detGram3', gs.st ? fstr(gs.st.gram) : '…'],
      cayley: [`u + ${UT}`, gc.pair ? fstr(gc.pair.sum) : '…'],
      envelope: ['Δw′', ge.lamQ ? fstr(times(whole(-2), ge.lamQ)) : '…'],
      penrose: ['♢/ℬ', gp.d ? `${fix(BLOAT[gp.d - 1].ratio, 2)}×` : '…']
    }[s];
    put('keyPill', `${pillKey[0]} <strong>${pillKey[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      meridian: 'κ = q²/(p² + q²) · spread = p²/(p² + q²) · X = (q² − p²)/(p² + q²) · Y = 2pq/(p² + q²)',
      spindle: 'detGram3(1, pHalf, Q(φ)) = κ · spread = sin²φ/4',
      cayley: `u(m) = (1 − m)/(1 + m²) · w(m) = m(1 − m)/(1 + m²) · ${MT} = (1 − m)/(1 + m)`,
      envelope: 'w<sub>λ</sub> = (1 − λ)w₊ + λ·min(u, 1 − u) · Δw′(1/2) = −2λ',
      penrose: 'T = arctan(t + r) + arctan(t − r) · R = arctan(t + r) − arctan(t − r) · Ω = cos T + cos R'
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    const ptNow = gm.st ? String(gm.st.k % LAST) : null;
    pointChips.set(ptNow != null && ['0', '2', '3', '6', '9'].includes(ptNow) ? ptNow : null, true);
    const phNow = gs.st ? String(gs.st.k % LAST) : null;
    phiChips.set(phNow != null && ['0', '2', '3', '6'].includes(phNow) ? phNow : null, true);
    slopeChips.set(gc.pair ? String(gc.k) : null, true);
    lamChips.set(ge.lamQ ? String(ge.k) : null, true);
    dimChips.set(gp.d ? String(gp.k) : null, true);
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
  const rail = () => RAILS[state.scene];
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
    rate: RAILS.meridian.rate,
    // the arrow keys and the step button move by whole stations; the slider itself is continuous
    step: 1,
    rangeStep: '0.01',
    max: RAILS.meridian.max,
    t: STILL.meridian,
    format: (t) => {
      const v = settled(t),
        sc0 = state.scene,
        max = RAILS[sc0].max,
        { k, f } = split(v, max);
      switch (sc0) {
        case 'meridian':
          // the loop closes on [0:1]: its two ends carry the turn, 0° and 360°
          return f > 0 ? `${STATIONS[k].label} → ${STATIONS[k + 1].label}` : k === 0 || k === LAST ? `${STATIONS[k].label} · ${k ? 360 : 0}°` : STATIONS[k].label;
        case 'spindle':
          return f > 0 ? `φ ${degText(angleAt(v), false)}` : `${STATIONS[k].label} · φ ${degText(STATIONS[k].angle, true)}`;
        case 'cayley':
          return f > 0 ? `m ${fstr(PAIRS[k].m)} → ${fstr(PAIRS[k + 1].m)}` : `m = ${fstr(PAIRS[k].m)}`;
        case 'envelope':
          return f > 0 ? `λ ${approx(v / 4, 2)}` : `λ = ${fstr(LAMBDAS[k])}`;
        default:
          return f > 0 ? `d ${k + 1} → ${k + 2}` : `d = ${k + 1}`;
      }
    },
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
  const pointChips = kit.chips($('pointChips'), 'pt', (v) => steer('meridian', () => clock.set(Number(v))));
  const phiChips = kit.chips($('phiChips'), 'ph', (v) => steer('spindle', () => clock.set(Number(v))));
  const slopeChips = kit.chips($('slopeChips'), 'sl', (v) => steer('cayley', () => clock.set(Number(v))));
  const lamChips = kit.chips($('lamChips'), 'lm', (v) => steer('envelope', () => clock.set(Number(v))));
  const dimChips = kit.chips($('dimChips'), 'dm', (v) => steer('penrose', () => clock.set(Number(v))));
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
  const flipLambda = () => steer('envelope', () => clock.set(state.at.envelope >= 2 ? 0 : 4));
  $('stageAct').addEventListener('click', () => (state.scene === 'envelope' ? flipLambda() : nextStep()));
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
    Object.assign(state, { at: { ...STILL } });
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
    const ring = STATIONS.slice(0, LAST),
      anti = STATIONS[6];
    const bloat = BLOAT.map((b) => {
      const body = measure(wPlus, b.d),
        dia = measure(wDia, b.d);
      return { d: b.d, body, dia, dev: Math.max(abs(body - b.body) / b.body, abs(dia - b.dia) / b.dia) };
    });
    const slice = simpson((t) => ((4 * PI) / 3) * (0.5 - abs(t)) ** 3, -0.5, 0) + simpson((t) => ((4 * PI) / 3) * (0.5 - abs(t)) ** 3, 0, 0.5);
    return {
      circle: ring.filter((s) => s.unitOk && s.sumOk).length,
      stations: ring.length,
      anti: isZero(anti.kappa) && equal(anti.spread, ONE) && equal(anti.X, whole(-1)) && isZero(anti.Y),
      gramFamily: ring.filter((s) => s.gramOk).length,
      gramMax: ring.filter((s) => equal(s.gram, frac(1n, 4n))).map((s) => s.label),
      pairs: PAIRS.filter((r) => r.ok).length,
      bloat,
      slice,
      sliceDev: abs(slice - PI / 24) / (PI / 24),
      penrose: PENROSE,
      corners: CORNERS.every((c) => c.omega === 0),
      cells: CELLS,
      coch: COCH,
      cube: ETA_CUBE.every(isZero),
      jetOk: jmul(JET1, [whole(2), whole(2), ONE]).every((v, i) => equal(v, i ? ZERO : ONE))
    };
  }
  const BENCH = benchmarks();
  /** The numbers of the drawer, by the data-bench of the spans that show them. */
  const NUMBERS = {
    circle: () => `${BENCH.circle}/${BENCH.stations}`,
    anti: () => (BENCH.anti ? 'κ = 0, spread = 1, (X, Y) = (−1, 0)' : '≠'),
    ortho: () => fstr(GRAM_ORTHO),
    collinear: () => fstr(GRAM_COLLINEAR),
    loop: () => `= ${fstr(LOOP.closed)}`,
    pairs: () => `${BENCH.pairs}/5`,
    ujet: () => tuple(U_JET),
    wjet: () => tuple(W_JET),
    bloat: () => BLOAT.map((b) => `${fix(b.ratio, 4)}×`).join(', '),
    corners: () => (BENCH.corners ? '0, 0, 0' : '≠ 0'),
    cells: () => String(CELLS.dd),
    seams: () => String(CELLS.seamSum)
  };
  /** The text of the NUM box. */
  function numText(say) {
    const B = BENCH,
      list = (xs) => xs.join(say('、', ', ')),
      C = B.coch,
      worst = Math.max(...B.bloat.map((b) => b.dev));
    return say(
      `打开页面时由脚本用整数与分数现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。ℚℙ¹：十二个有理站上 κ + spread = 1 与 X² + Y² = 1 成立 ${B.circle}/${B.stations}；[1:0] 处 κ、spread、X、Y ${B.anti ? '为 0、1、−1、0' : '不符'}。Γ₋ 的鼓出 Q(φ) = (p² + q², q² − p², 2pq, 0) 给出 detGram3(1, pHalf, Q) = κ · spread 成立 ${B.gramFamily}/${B.stations}，取到 1/4 的站是 ${list(B.gramMax)}；detGram3(1, pHalf, qHalf) = ${fstr(GRAM_ORTHO)}，triad(pHalf, 1, pHalf) = (${DOUBLED.join(', ')})，detGram3(1, pHalf, triad(pHalf, 1, pHalf)) = ${fstr(GRAM_COLLINEAR)}；沿 Γ₊ 出去 u 的边差之和 ${fstr(LOOP.open)}，再沿 Γ₋ 回来 ${fstr(LOOP.closed)}。kappaJetAt(1) = ${tuple(JET1)}${B.jetOk ? '，与 ⟨2, 2, 1⟩ 相乘得 1' : ''}，η³ ${B.cube ? '= 0' : '≠ 0'}，m = 1 + η 时 u ≡ ${tuple(U_JET)}、w ≡ ${tuple(W_JET)}。五组凯莱对偶：残差为零、u + ũ = 1、w 相同、对合两次回到 m 与多项式恒等式全部成立 ${B.pairs}/5。d = 1 … 4 的闭式与辛普森求积（2 × 2048 段，u = 1/2 处分段）的最大相对偏差 ${sci(worst)}，切片积分 ∫(4π/3)(1/2 − |t|)³ dt 与 π/24 的相对偏差 ${sci(B.sliceDev)}（浮点）。三楔剖分：胞数 ${list(B.cells.counts.map(String))}，欧拉数 ${B.cells.euler}，∂∂ 的非零项 ${B.cells.dd}，接缝系数之和 ${B.cells.seamSum}，外表面 ${B.cells.outer ? '各计一次' : '不符'}、它的边 ${B.cells.rim} 条。四点上的 d₁(d₀f) 在 ${C.triples} 个三元组上非零 ${C.d1d0} 处，d₂(d₁e) 在 ${C.quads} 个四元组上非零 ${C.d2d1} 处；以 base = 0 的锥 e(x, y) = F(0, x, y) 还原 F = d₁e₀ 时不符 ${C.coneBad} 处，改动一面后 d₂ 非零 ${C.broken} 处；闭链 0 → 1 → 2 → 3 → 0 上 d₀f 之和 ${C.loop}，链 0 → 1 → 2 上 ${C.open} = f(2) − f(0) = ${C.ends}。彭罗斯：${B.penrose.total} 个 (t, r ≥ 0) 样本落进 diamond ${B.penrose.inside}/${B.penrose.total}，用 sin T/Ω、sin R/Ω 还原 (t, r) 的最大相对误差 ${sci(B.penrose.worst)}；三个角上 Ω ${B.corners ? '= 0' : '≠ 0'}（浮点）。数值演示，不是证明。`,
      `Computed in integers and fractions by the script when the page opens, single instances of the theorems and literature results above; it does not check their hypotheses. ℚℙ¹: κ + spread = 1 and X² + Y² = 1 hold at ${B.circle}/${B.stations} rational stations; at [1:0], κ, spread, X and Y ${B.anti ? 'are 0, 1, −1 and 0' : 'disagree'}. The bulge Q(φ) = (p² + q², q² − p², 2pq, 0) of Γ₋ gives detGram3(1, pHalf, Q) = κ · spread at ${B.gramFamily}/${B.stations} stations, and the stations where it is 1/4 are ${list(B.gramMax)}; detGram3(1, pHalf, qHalf) = ${fstr(GRAM_ORTHO)}, triad(pHalf, 1, pHalf) = (${DOUBLED.join(', ')}) and detGram3(1, pHalf, triad(pHalf, 1, pHalf)) = ${fstr(GRAM_COLLINEAR)}; out along Γ₊ the edge differences of u add up to ${fstr(LOOP.open)}, and back along Γ₋ to ${fstr(LOOP.closed)}. kappaJetAt(1) = ${tuple(JET1)}${B.jetOk ? ', which times ⟨2, 2, 1⟩ is 1' : ''}, η³ ${B.cube ? '= 0' : '≠ 0'}, and at m = 1 + η, u ≡ ${tuple(U_JET)} and w ≡ ${tuple(W_JET)}. The five Cayley pairs: zero residuals, u + ũ = 1, equal w, the involution twice giving m back and the polynomial identity, all holding for ${B.pairs}/5. The closed forms of d = 1 … 4 against Simpson quadrature (2 × 2048 panels, split at u = 1/2) differ by at most ${sci(worst)} relatively, and the slice integral ∫(4π/3)(1/2 − |t|)³ dt differs from π/24 by ${sci(B.sliceDev)} (floating point). The three-wedge complex: cells ${list(B.cells.counts.map(String))}, Euler number ${B.cells.euler}, ${B.cells.dd} nonzero entries of ∂∂, the seams add up to ${B.cells.seamSum}, the outer patches ${B.cells.outer ? 'counted once each' : 'disagree'} with ${B.cells.rim} rim edges. On four points d₁(d₀f) is nonzero on ${C.d1d0} of ${C.triples} triples and d₂(d₁e) on ${C.d2d1} of ${C.quads} quadruples; the cone e(x, y) = F(0, x, y) from base 0 rebuilds F = d₁e₀ with ${C.coneBad} failures, and after one face is changed d₂ is nonzero on ${C.broken} quadruples; along the closed chain 0 → 1 → 2 → 3 → 0 the sum of d₀f is ${C.loop}, along 0 → 1 → 2 it is ${C.open} = f(2) − f(0) = ${C.ends}. Penrose: ${B.penrose.inside}/${B.penrose.total} samples (t, r ≥ 0) land in the diamond, sin T/Ω and sin R/Ω give (t, r) back with relative error at most ${sci(B.penrose.worst)}, and Ω ${B.corners ? '= 0' : '≠ 0'} at the three corners (floating point). A numerical illustration, not a proof.`
    )
      .replace(/\(-/g, '(−')
      .replace(/, -/g, ', −');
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
  const stationPlain = (s) => (s ? { k: s.k, label: s.label, p: s.p, q: s.q, kappa: s.kappa, spread: s.spread, X: s.X, Y: s.Y, gram: s.gram, quat: s.quat } : null);
  const snapshot = () => {
    const m = calc();
    return plain({
      scene: state.scene,
      at: state.at,
      regime: regimeOf(m),
      lens: state.lens ? 'relativity' : 'omega',
      meridian: { station: stationPlain(m.meridian.st), angle: m.meridian.angle, moving: m.meridian.f > 0 },
      spindle: { station: stationPlain(m.spindle.st), phi: m.spindle.phi, moving: m.spindle.f > 0 },
      cayley: m.cayley.pair ? { k: m.cayley.k, m: m.cayley.pair.m, mt: m.cayley.pair.mt, u: m.cayley.pair.u, w: m.cayley.pair.w, ut: m.cayley.pair.ut, wt: m.cayley.pair.wt, res: m.cayley.pair.res, resT: m.cayley.pair.resT } : { moving: true, m: m.cayley.m },
      envelope: { lambda: m.envelope.lam, exact: m.envelope.lamQ, jump: m.envelope.lamQ ? times(whole(-2), m.envelope.lamQ) : null, waist: wLam(0.5, m.envelope.lam) },
      penrose: { d: m.penrose.d, wR: m.penrose.wR, wL: m.penrose.wL, ratio: m.penrose.d ? BLOAT[m.penrose.d - 1].ratio : null },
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
  const cayleyNow = () => {
    const c = calc().cayley;
    return c.pair || null;
  };
  const DEBUG = {};
  const getters = {
    preset: () => cards.current || null,
    lens: () => (state.lens ? 'relativity' : 'omega'),
    lang: () => (TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh'),
    camera: () => ({ ...sc.cam, view: state.cam }),
    scene: () => state.scene,
    mIndex: () => (cayleyNow() ? cayleyNow().k : null),
    mPair: () => (cayleyNow() ? cayleyNow().m.slice() : null),
    mDualPair: () => (cayleyNow() ? cayleyNow().mt.slice() : null),
    uExact: () => (cayleyNow() ? cayleyNow().u.slice() : null),
    wExact: () => (cayleyNow() ? cayleyNow().w.slice() : null),
    uDualExact: () => (cayleyNow() ? cayleyNow().ut.slice() : null),
    quadranceCheck: () => {
      const r = cayleyNow();
      return r ? { residual: r.res.slice(), dualResidual: r.resT.slice(), sum: r.sum.slice(), sameW: r.sameW, ok: r.ok } : null;
    },
    lambdaPatch: () => {
      const e = calc().envelope;
      return { value: e.lam, exact: e.lamQ ? e.lamQ.slice() : null, slopeJump: e.lamQ ? times(whole(-2), e.lamQ) : null, waistRadius: wLam(0.5, e.lam) };
    },
    dimD: () => calc().penrose.d,
    bloatRatios: () => BLOAT.map((b) => ({ d: b.d, body: b.body, diamond: b.dia, ratio: b.ratio, bodyText: b.bodyText, diamondText: b.diaText, ratioText: b.ratioText })),
    detGramOrthogonal: () => GRAM_ORTHO.slice(),
    detGramCollinear: () => GRAM_COLLINEAR.slice(),
    stations: () => plain(STATIONS.map(stationPlain)),
    pairs: () => plain(PAIRS.map((r) => ({ m: r.m, mt: r.mt, u: r.u, w: r.w, ut: r.ut, wt: r.wt }))),
    presets: () => plain(PRESETS),
    /** Viewport coordinates of the amber handle at the rail value v of the present card, for drag targets. */
    dragTarget: () => viewportPoint
  };
  for (const [k, get] of Object.entries(getters)) Object.defineProperty(DEBUG, k, { get, enumerable: true });
  Object.defineProperty(DEBUG, 'state', { value: snapshot, enumerable: true });
  window.DIAMOND_ARC_DEBUG = Object.freeze(DEBUG);
  window.TRV_THUMB = () => {
    cards.pick('flat-tangent-patch-and-causal-diamond-ears');
    clock.pause();
    clock.set(STILL.envelope);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
