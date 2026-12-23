/* OMEGA//PNP-CREATION · P/NP、超越不动点与凸包造物 · P/NP, a transcendental fixed point and convex-hull creation
   One rail, λ ∈ [0, 1], and one choice per scene drive five scenes drawn as lit solids (kit.solid):
     pnp        an 8 × 8 table of 64 violet columns, cell w at row ⌊w/8⌋ and column w mod 8, height ∝ (aw + b) mod 64;
                the magenta blind scan checks w = 0, 1, 2, … and the cyan path walks the 6-level halving address tree
                above it down to the unique zero w*. Both share one step clock k = λ · (w* + 1) (choice: the table).
     transcend  on the back wall the violet curve y = cos x, the ink diagonal y = x and the magenta cobweb from x = 1
                closing in on θ* = cos θ*; in front the cyan band of a polynomial (height 0.28 · arsinh P, a drawing
                choice) crossing the zero plane at its algebraic root, and a front row of violet bars P(d) on the rational
                root candidates d, none of them zero (choice: P₃, 2x² − 1, x² − x − 1, or the convergents p/q of θ*).
     convex     the anchors c₁ = (1, 0, 0), c₂ = (0, 2, 0), c₃ = (2, 1, 0) at their exact coordinates, their cyan hull on
                z = 0 inside a glass cage, the violet wall x + y = 3, and the cyan output y(λ) = (1 − λ)c₁ + λ Σ αᵢcᵢ, always
                at an exact point [x, y, 0] (choice: the weights α).
     cross      c₁ and c₂ in the plane, the third vector t(λ) = (1 − λ)y + λ(u × v) turning up out of the plane and the
                violet parallelepiped inflating: det G = 16λ², the normalized detGram₃ grows 0 → 1 (choice: the order).
     synthesis  the hemisphere of reality, three corpus anchors on it at height 3/5 and their cyan hull, the
                interpolated point on the hypotenuse, the magenta great-circle point rising to the pole Δz = 2/5 above
                it, and the new axis erected at the midpoint (choice: Conv, Δz, detGram₃ or all).
   Every number is computed on the page; rationals are exact (BigInt). Colours come from TRV.palette at every frame:
   cyan, violet, magenta, ink and dim on the stage; amber only for the current choice, the rail and the handle.
   Read-only probe: window.PNP_CREATION_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI;
  const O3 = [0, 0, 0];
  const SCENES = ['pnp', 'transcend', 'convex', 'cross', 'synthesis'];
  const VIEWS = { pnp: [-0.52, 0.5], transcend: [-0.3, 0.3], convex: [0.62, 0.74], cross: [0.62, 0.36], synthesis: [-0.55, 0.38] };
  const SKY = v3.unit([0.35, -0.3, 0.88]);                 // a world-fixed direction that shades the lit bodies
  const sci = (x, d = 1) => {                              // 1.9 × 10⁻⁴ in display form
    if (x === 0) return '0';
    const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e;
    const SUPD = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    return `${m.toFixed(d)} × 10${String(e).split('').map((c) => SUPD[c]).join('')}`;
  };

  /* ---------- exact rationals (BigInt) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  function Q(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d === 0n) throw new RangeError('zero denominator');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  /** A rational from '−3/10', '-2', '0.2', 3, 3n or { n, d }. */
  function qparse(s) {
    if (s && typeof s === 'object' && 'n' in s) return Q(s.n, s.d);
    if (typeof s === 'bigint') return Q(s);
    const t = String(s).replace(/−/g, '-').trim();
    let m = /^(-?\d+)(?:\/(\d+))?$/.exec(t);
    if (m) return Q(m[1], m[2] || 1);
    m = /^(-?)(\d*)\.(\d+)$/.exec(t);
    if (m) return Q(`${m[1]}${m[2] || '0'}${m[3]}`, 10n ** BigInt(m[3].length));
    throw new RangeError(`not a rational: ${s}`);
  }
  const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
  const qsub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
  const qmul = (a, b) => Q(a.n * b.n, a.d * b.d);
  const qdiv = (a, b) => Q(a.n * b.d, a.d * b.n);
  const qneg = (a) => Q(-a.n, a.d);
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qsign = (a) => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);
  const qcmp = (a, b) => qsign(qsub(a, b));
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qstr = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`).replace(/-/g, '−');   // display: true minus sign
  const qasc = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);                      // audits: ASCII hyphen-minus
  const QZ = Q(0), Q1 = Q(1);
  const qsum = (xs) => xs.reduce((s, x) => qadd(s, x), QZ);
  /** x / 0 = 0: the convention of the Lean definitions of κ and bargmann3. */
  const qdiv0 = (a, b) => (b.n === 0n ? QZ : qdiv(a, b));
  const qdot = (a, b) => a.reduce((s, x, i) => qadd(s, qmul(x, b[i])), QZ);
  const qcross = (a, b) => [qsub(qmul(a[1], b[2]), qmul(a[2], b[1])), qsub(qmul(a[2], b[0]), qmul(a[0], b[2])), qsub(qmul(a[0], b[1]), qmul(a[1], b[0]))];
  const qdet3 = (a, b, c) => qdot(a, qcross(b, c));
  const qvec = (v) => v.map(qparse);
  /** The three-anchor Gram determinant ‖u‖²‖v‖²‖w‖² + 2⟨u,v⟩⟨u,w⟩⟨v,w⟩ − ‖u‖²⟨v,w⟩² − ‖v‖²⟨u,w⟩² − ‖w‖²⟨u,v⟩². */
  function gramDet(u, v, w) {
    const uu = qdot(u, u), vv = qdot(v, v), ww = qdot(w, w), uv = qdot(u, v), uw = qdot(u, w), vw = qdot(v, w);
    return qsub(qsub(qsub(qadd(qmul(qmul(uu, vv), ww), qmul(Q(2), qmul(qmul(uv, uw), vw))), qmul(uu, qmul(vw, vw))), qmul(vv, qmul(uw, uw))), qmul(ww, qmul(uv, uv)));
  }
  const kappa = (a, b) => qdiv0(qmul(qdot(a, b), qdot(a, b)), qmul(qdot(a, a), qdot(b, b)));
  const bargmann3 = (a, b, c) => qdiv0(qmul(qmul(qdot(a, b), qdot(b, c)), qdot(c, a)), qmul(qmul(qdot(a, a), qdot(b, b)), qdot(c, c)));
  /** detGram3(a, b, c) = 1 + 2·bargmann3 − κ(a, b) − κ(b, c) − κ(c, a), any number of components. */
  const detGram3 = (a, b, c) => qsub(qsub(qsub(qadd(Q1, qmul(Q(2), bargmann3(a, b, c))), kappa(a, b)), kappa(b, c)), kappa(c, a));
  /** The same in floating point, for the frames in between. */
  const fdot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const fdiv0 = (a, b) => (b === 0 ? 0 : a / b);
  const fGram3 = (a, b, c) => {
    const k = (x, y) => fdiv0(fdot(x, y) ** 2, fdot(x, x) * fdot(y, y));
    const b3 = fdiv0(fdot(a, b) * fdot(b, c) * fdot(c, a), fdot(a, a) * fdot(b, b) * fdot(c, c));
    return 1 + 2 * b3 - k(a, b) - k(b, c) - k(c, a);
  };
  const fDetG = (u, v, w) => { const d = fdot(u, v3.cross(v, w)); return d * d; };

  /* ---------- 1. the scrambled table and the address tree ---------- */
  const MOD = 64, DEPTH = 6;
  const TARGETS = { 41: { a: 37, b: 19 }, 13: { a: 5, b: 63 }, 54: { a: 29, b: 34 }, 63: { a: 1, b: 1 } };
  const TARGET_KEYS = ['41', '13', '54', '63'];
  const eqText = (a, b) => `${a === 1 ? '' : a}w + ${b} ≡ 0`;
  function invMod(a, m) {
    let [r0, r1, s0, s1] = [((a % m) + m) % m, m, 1, 0];
    while (r1) { const q = Math.floor(r0 / r1); [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; }
    return r0 === 1 ? ((s0 % m) + m) % m : null;
  }
  const auditCache = new Map();
  const clone = (o) => JSON.parse(JSON.stringify(o));
  /** The table w ↦ (aw + b) mod m: its zeros, the cost of a blind scan from w = 0, and the halving trace to w*.
      (The page reads the cached record; the probe hands out copies.) */
  function scrambledCore(a, b, mod = 64) {
    a = Math.trunc(Number(a)); b = Math.trunc(Number(b)); mod = Math.trunc(Number(mod));
    if (!Number.isFinite(a) || !Number.isFinite(b) || !(mod >= 2)) throw new RangeError('scrambledTableAudit(a, b, mod ≥ 2)');
    const key = `${a}|${b}|${mod}`;
    if (auditCache.has(key)) return auditCache.get(key);
    const res = (w) => (((a * w + b) % mod) + mod) % mod;
    const residues = Array.from({ length: mod }, (_, w) => res(w)), zeros = [];
    residues.forEach((r, w) => { if (r === 0) zeros.push(w); });
    const uniqueTarget = zeros.length === 1 ? zeros[0] : null;
    const inv = invMod(a, mod), viaInverse = inv == null ? null : ((((-b * inv) % mod) + mod) % mod);
    const traceIntervals = [];
    if (uniqueTarget != null) {
      let lo = 0, hi = mod;
      traceIntervals.push([lo, hi]);
      while (hi - lo > 1) { const mid = lo + ((hi - lo) >> 1); if (uniqueTarget >= mid) lo = mid; else hi = mid; traceIntervals.push([lo, hi]); }
    }
    const pow2 = (mod & (mod - 1)) === 0, bitsN = Math.ceil(Math.log2(mod));
    // Hensel lifting mod 2, 4, …, 2^k reads the same address from the low bit up (a odd)
    const henselLifts = pow2 && (a & 1) && uniqueTarget != null ? Array.from({ length: bitsN }, (_, k) => uniqueTarget % (2 ** (k + 1))) : null;
    const th = Math.asin(1 / Math.sqrt(mod)), gk = Math.floor(PI / (4 * th));
    const out = {
      a, b, mod, equation: `${a}w + ${b} = 0 (mod ${mod})`, zeros, uniqueTarget,
      blindSteps: zeros.length ? zeros[0] + 1 : mod, worstCaseSteps: mod,
      groverScaleSteps: Math.round(Math.sqrt(mod)), groverOptimalIterations: gk, groverSuccess: Math.sin((2 * gk + 1) * th) ** 2,
      originGeodesicSteps: uniqueTarget != null ? traceIntervals.length - 1 : bitsN, traceIntervals,
      bits: uniqueTarget != null ? uniqueTarget.toString(2).padStart(bitsN, '0') : null,
      inverse: inv, viaInverse, inverseAgrees: viaInverse === uniqueTarget, henselLifts,
      check: uniqueTarget != null ? { lhs: a * uniqueTarget + b, quotient: (a * uniqueTarget + b) / mod } : null, residues
    };
    auditCache.set(key, out);
    return out;
  }
  const scrambledTableAudit = (a, b, mod = 64) => clone(scrambledCore(a, b, mod));
  const tableOf = (key) => { const t = TARGETS[key]; return scrambledCore(t.a, t.b, MOD); };
  // the table on the floor: cell w at row ⌊w/8⌋, column w mod 8
  const CELL = 0.22, CELL_H = 0.085;
  const cellXY = (w) => [((w % 8) - 3.5) * CELL, (Math.floor(w / 8) - 3.5) * CELL];
  const cellH = (r) => 0.04 + 0.28 * r / (MOD - 1);
  const levelZ = (d) => 1.62 - d * 0.19;
  const nodeCache = new Map();
  /** The tree node of the interval [lo, hi): the centroid of its cells, at the height of its level. */
  function nodeAt(lo, hi) {
    const k = `${lo}|${hi}`;
    if (nodeCache.has(k)) return nodeCache.get(k);
    let x = 0, y = 0;
    for (let w = lo; w < hi; w++) { const c = cellXY(w); x += c[0]; y += c[1]; }
    const d = Math.round(Math.log2(MOD / (hi - lo))), p = [x / (hi - lo), y / (hi - lo), levelZ(d)];
    nodeCache.set(k, p);
    return p;
  }
  const TREE_EDGES = (() => {
    const out = [];
    for (let d = 0; d < DEPTH; d++) {
      const len = MOD >> d;
      for (let lo = 0; lo < MOD; lo += len) { const mid = lo + len / 2; out.push([nodeAt(lo, lo + len), nodeAt(lo, mid)], [nodeAt(lo, lo + len), nodeAt(mid, lo + len)]); }
    }
    return out;
  })();
  /** The step clock: k checks; the scan has checked ⌊k⌋ cells, the tree has descended min(6, k) levels. */
  function pnpState(key, lam) {
    const T = tableOf(key), K = T.blindSteps, k = clamp(lam, 0, 1) * K;
    const checked = Math.min(K, Math.floor(k + 1e-9)), depth = Math.min(DEPTH, k);
    return { T, K, k, checked, depth, levels: Math.min(DEPTH, Math.floor(depth + 1e-9)), found: depth >= DEPTH - 1e-9, scanHit: checked >= K };
  }
  function pnpPathPoint(T, depth) {
    const iv = T.traceIntervals, i = Math.min(DEPTH, Math.floor(depth)), f = depth - i;
    const a = nodeAt(iv[i][0], iv[i][1]);
    if (i >= DEPTH || f <= 0) return a;
    return v3.lerp(a, nodeAt(iv[i + 1][0], iv[i + 1][1]), f);
  }
  function pnpAnchor(lam) {
    const T = tableOf(S.pnp), u = clamp(lam, 0, 1) * T.blindSteps, w = T.uniqueTarget;
    const i = Math.min(w, Math.floor(u)), j = Math.min(w, i + 1), f = Math.min(1, u - i);
    const top = (n) => { const c = cellXY(n); return [c[0], c[1], cellH(T.residues[n]) + 0.012]; };
    return i === j ? top(i) : v3.lerp(top(i), top(j), f);
  }

  /* ---------- 2. algebraic roots against the transcendental fixed point ---------- */
  const fpoly = (c, x) => c.reduceRight((s, a) => s * x + a, 0);
  const qpoly = (c, x) => c.reduceRight((s, a) => qadd(qmul(s, x), Q(a)), QZ);
  function rootIn(c, lo, hi) {                               // bisection on a sign change
    let a = lo, b = hi, fa = fpoly(c, a);
    for (let i = 0; i < 80; i++) { const m = (a + b) / 2, fm = fpoly(c, m); if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m; }
    return (a + b) / 2;
  }
  const THETA = (() => { let x = 0.739; for (let i = 0; i < 60; i++) x -= (Math.cos(x) - x) / (-Math.sin(x) - 1); return x; })();
  const POLYS = {
    p3: { name: 'P₃ = x³ + 5x² + 12x − 12', short: 'P₃', coef: [-12, 12, 5, 1], cands: ['-12', '-6', '-4', '-3', '-2', '-1', '1', '2', '3', '4', '6', '12'], range: [0.5, 1] },
    sqrt2: { name: '2x² − 1', short: '2x² − 1', coef: [-1, 0, 2], cands: ['-1', '-1/2', '1/2', '1'], range: [0.5, 1] },
    phi: { name: 'x² − x − 1', short: 'x² − x − 1', coef: [-1, -1, 1], cands: ['-1', '1'], range: [1.5, 1.7] }
  };
  Object.values(POLYS).forEach((p) => { p.root = rootIn(p.coef, p.range[0], p.range[1]); });
  const POLY_KEYS = ['p3', 'sqrt2', 'phi', 'conv'];
  const polyOf = (key) => POLYS[key === 'conv' ? 'p3' : key];
  /** Continued-fraction digits of θ* and its convergents. */
  const CF = (() => {
    const digits = []; let x = THETA;
    for (let i = 0; i < 7; i++) { const a = Math.floor(x); digits.push(a); x = 1 / (x - a); }
    const conv = []; let [p0, q0, p1, q1] = [1, 0, digits[0], 1];
    for (let i = 1; i < digits.length; i++) { const p = digits[i] * p1 + p0, q = digits[i] * q1 + q0; [p0, q0, p1, q1] = [p1, q1, p, q]; conv.push({ p, q }); }
    return { digits, conv };
  })();
  const convText = (c) => `${c.p}/${c.q}`;
  /** The cobweb x₀ = 1, xₙ₊₁ = cos xₙ. */
  const COBWEB_N = 14;
  const COBWEB = (() => { const xs = [1]; for (let n = 0; n < 24; n++) xs.push(Math.cos(xs[n])); return xs; })();
  let padeCache = null;
  function padeCubicRationalRootAudit() {
    if (padeCache) return clone(padeCache);
    const c = POLYS.p3.coef, divisors = POLYS.p3.cands.map(Number), vals = POLYS.p3.cands.map((d) => qpoly(c, qparse(d)));
    const values = vals.map((v) => Number(v.n)), absMin = Math.min(...values.map(Math.abs));
    // the Padé step: (12 − 5x²)/(12 + x²) = x ⟺ x³ + 5x² + 12x − 12 = 0, checked at a rational sample x = 2/7
    const xs = Q(2, 7), lhs = qsub(qmul(qadd(Q(12), qmul(xs, xs)), xs), qsub(Q(12), qmul(Q(5), qmul(xs, xs))));
    const evalAt = (p, q) => { const v = qpoly(c, Q(p, q)); return { text: `${p}/${q}`, value: qasc(v), sign: qsign(v), gap: Math.abs(THETA - p / q), belowInverseSquare: Math.abs(THETA - p / q) < 1 / (q * q) }; };
    padeCache = {
      polynomial: 'x^3 + 5x^2 + 12x - 12', pade: '(12 - 5x^2)/(12 + x^2) = x', padeIdentity: qeq(lhs, qpoly(c, xs)),
      divisors, values, hasRationalRoot: values.some((v) => v === 0), minAbsValue: absMin, minAt: divisors[values.findIndex((v) => Math.abs(v) === absMin)],
      derivativeDiscriminant: 10 * 10 - 4 * 3 * 12, singleRealRoot: 10 * 10 - 4 * 3 * 12 < 0,
      realRoot: POLYS.p3.root, thetaStar: THETA, rootGap: THETA - POLYS.p3.root, cosResidualAtRoot: Math.cos(POLYS.p3.root) - POLYS.p3.root,
      continuedFraction: CF.digits.slice(),
      convergents: CF.conv.map(({ p, q }) => Object.assign(evalAt(p, q), { isConvergent: true })),
      notConvergent: Object.assign(evalAt(71, 96), { isConvergent: false, legendreTest: Math.abs(THETA - 71 / 96) < 1 / (2 * 96 * 96) })
    };
    return clone(padeCache);
  }
  // the scene: x ∈ [0, 1.7] across, the back wall at y = WALL_Y, cos values at height 1.1 · v
  const TX = (x) => (x - 0.85) * 1.45, TZ = (v) => 1.1 * v, WALL_Y = 0.46, COB_Y = WALL_Y - 0.03, PIL_Y = -0.72, RIB = [-0.13, 0.13];
  const pz = (p) => 0.28 * Math.asinh(p);
  const pilH = (v) => Math.sign(v) * 0.085 * Math.log2(1 + Math.abs(v));
  const cobwebPts = () => { const out = []; for (let n = 0; n < COBWEB_N; n++) out.push([COBWEB[n], COBWEB[n]], [COBWEB[n], COBWEB[n + 1]]); out.push([COBWEB[COBWEB_N], COBWEB[COBWEB_N]]); return out.map(([x, v]) => [TX(x), COB_Y, TZ(v)]); };
  const COB_PTS = cobwebPts();
  function cobwebAt(lam) {
    const s = clamp(lam, 0, 1) * (COB_PTS.length - 1), i = Math.min(COB_PTS.length - 2, Math.floor(s));
    return { s, i, p: v3.lerp(COB_PTS[i], COB_PTS[i + 1], s - i), n: Math.floor(s / 2 + 1e-9) };
  }
  const convIndex = (lam) => Math.min(CF.conv.length - 1, Math.floor(clamp(lam, 0, 1) * CF.conv.length + 1e-9));

  /* ---------- 3. the Softmax convex hull ---------- */
  const C1 = qvec([1, 0, 0]), C2 = qvec([0, 2, 0]), C3 = qvec([2, 1, 0]);
  const C1F = [1, 0, 0], C2F = [0, 2, 0], C3F = [2, 1, 0];
  const WEIGHT_KEYS = ['1/5,3/10,1/2', '1/3,1/3,1/3', '1/2,1/2,0', '0,0,1'];
  const hullCache = new Map();
  /** y = w₁c₁ + w₂c₂ + w₃c₃ exactly: where it lands, x + y, and the Gram determinant of (c₁, c₂, y). */
  function hullCore(w1, w2, w3) {
    const w = [w1, w2, w3].map(qparse), key = w.map(qasc).join(',');
    if (hullCache.has(key)) return hullCache.get(key);
    const sum = qsum(w), weightsValid = w.every((x) => qsign(x) >= 0) && qeq(sum, Q1);
    const y = [0, 1, 2].map((i) => qsum([C1, C2, C3].map((c, k) => qmul(w[k], c[i]))));
    const s = qadd(y[0], y[1]), ceiling = qsum([w[0], qmul(Q(2), w[1]), qmul(Q(3), w[2])]);
    const out = {
      weights: w.map(qasc), weightsValid, weightSum: qasc(sum), point: y.map(qasc), pointF: y.map(qnum), zIsZero: qsign(y[2]) === 0,
      hyperplaneSum: qasc(s), ceilingFormula: qeq(s, ceiling), withinCeiling3: qcmp(s, Q(3)) <= 0, onCeiling3: qeq(s, Q(3)),
      euclideanGramDet: qasc(gramDet(C1, C2, y)), normalizedBargmannGram: qasc(detGram3(C1, C2, y)),
      kappas: { c1c2: qasc(kappa(C1, C2)), c2y: qasc(kappa(C2, y)), yc1: qasc(kappa(y, C1)) }, tripleProduct: qasc(qdet3(C1, C2, y))
    };
    hullCache.set(key, out);
    return out;
  }
  const softmaxConvexHullAudit = (w1, w2, w3) => clone(hullCore(w1, w2, w3));
  const hullByKey = new Map();
  const hullOf = (key) => { if (!hullByKey.has(key)) hullByKey.set(key, hullCore(...key.split(','))); return hullByKey.get(key); };
  const hullPoint = (key, lam) => { const yF = hullOf(key).pointF, t = clamp(lam, 0, 1); return [(1 - t) * C1F[0] + t * yF[0], (1 - t) * C1F[1] + t * yF[1], 0]; };
  const WALL_A = 0.3, WALL_H = 0.95, CAGE_H = 0.55;

  /* ---------- 4. the cross product creates an axis ---------- */
  const ORDERS = {
    c1c2: { u: ['1', '0', '0'], v: ['0', '2', '0'], un: 'c₁', vn: 'c₂' },
    c2c1: { u: ['0', '2', '0'], v: ['1', '0', '0'], un: 'c₂', vn: 'c₁' },
    unit: { u: ['1', '0', '0'], v: ['0', '1', '0'], un: 'ê₁', vn: 'ê₂' },
    collinear: { u: ['1', '0', '0'], v: ['2', '0', '0'], un: 'c₁', vn: '2c₁' }
  };
  const ORDER_KEYS = ['c1c2', 'c2c1', 'unit', 'collinear'];
  const crossCache = new Map();
  /** e = u × v exactly: anticommutativity, orthogonality and the Gram determinant of (u, v, e). */
  function crossCore(u = ['1', '0', '0'], v = ['0', '2', '0']) {
    const U = qvec(u), V = qvec(v), key = `${U.map(qasc)}|${V.map(qasc)}`;
    if (crossCache.has(key)) return crossCache.get(key);
    const e = qcross(U, V), r = qcross(V, U), g = gramDet(U, V, e), d = qdet3(U, V, e);
    const out = {
      u: U.map(qasc), v: V.map(qasc), eNew: e.map(qasc), reversed: r.map(qasc), anticommutative: e.every((x, i) => qeq(x, qneg(r[i]))),
      orthogonalToU: qsign(qdot(e, U)) === 0, orthogonalToV: qsign(qdot(e, V)) === 0, eNormSq: qasc(qdot(e, e)),
      tripleProduct: qasc(d), euclideanGramDet: qasc(g), gramIsSquaredTriple: qeq(g, qmul(d, d)), linearlyIndependent: qsign(g) > 0,
      normalizedBargmannGram: qasc(detGram3(U, V, e)), degenerate: qsign(qdot(e, e)) === 0
    };
    crossCache.set(key, out);
    return out;
  }
  const orthogonalCrossCreationAudit = (u, v) => clone(crossCore(u, v));
  const crossOf = (key) => { const o = ORDERS[key]; return crossCore(o.u, o.v); };
  const Y_DEF = hullOf('1/5,3/10,1/2').pointF;              // the Softmax output of card 3, the in-plane start of card 4
  /** The third vector t(λ) = (1 − λ)y + λ(u × v) and the measures of (u, v, t). */
  function crossState(key, lam) {
    const A = crossOf(key), u = A.u.map(Number), v = A.v.map(Number), e = A.eNew.map(Number), l = clamp(lam, 0, 1);
    const t = v3.add(v3.scale(Y_DEF, 1 - l), v3.scale(e, l));
    return { A, u, v, e, t, lam: l, detG: fDetG(u, v, t), gram3: fGram3(u, v, t) };
  }

  /* ---------- 5. the hemisphere: interpolation, the arc gap and the new axis ---------- */
  const RW = 1.3;                                          // world radius of the unit sphere
  const ANCH = [qvec(['4/5', '0', '3/5']), qvec(['0', '4/5', '3/5']), qvec(['-4/5', '0', '3/5'])];
  const ANCH_F = ANCH.map((a) => a.map(qnum));
  const MID_F = [0, 0, 0.6], POLE_F = [0, 0, 1];
  const MODE_KEYS = ['conv', 'arc', 'axis', 'all'];
  let synthCache = null;
  function synthesisAudit() {
    if (synthCache) return clone(synthCache);
    const mid = [0, 1, 2].map((i) => qadd(qmul(Q(1, 2), ANCH[0][i]), qmul(Q(1, 2), ANCH[2][i])));
    const pole = qvec([0, 0, 1]), a = ANCH[0].map((x, i) => qsub(x, ANCH[1][i])), b = ANCH[2].map((x, i) => qsub(x, ANCH[1][i]));
    const e = pole.map((x, i) => qsub(x, mid[i]));
    synthCache = {
      anchors: ANCH.map((p) => p.map(qasc)), anchorsOnSphere: ANCH.every((p) => qeq(qdot(p, p), Q1)), midpoint: mid.map(qasc), midpointWeights: ['1/2', '0', '1/2'],
      pole: pole.map(qasc), deltaZ: qasc(qsub(pole[2], mid[2])), legs: [a.map(qasc), b.map(qasc)], legsOrthogonal: qsign(qdot(a, b)) === 0,
      newAxis: e.map(qasc), axisOrthogonal: qsign(qdot(e, a)) === 0 && qsign(qdot(e, b)) === 0,
      euclideanGramDet: qasc(gramDet(a, b, e)), normalizedBargmannGram: qasc(detGram3(a, b, e)), legsCross: qcross(a, b).map(qasc)
    };
    return clone(synthCache);
  }
  const LEG_A = v3.sub(ANCH_F[0], ANCH_F[1]), LEG_B = v3.sub(ANCH_F[2], ANCH_F[1]);
  /** λ along the hypotenuse from A₀ to its midpoint (Conv), up the great circle from A₀ to the pole (Δz), and the
      third vector t(λ) = (1 − λ)(A₁ − M) + λ(N − M) erected at the midpoint M (axis), in unit-sphere coordinates. */
  function synthState(lam) {
    const l = clamp(lam, 0, 1), x = 0.8 * (1 - l);
    const conv = [x, 0, 0.6], arc = [x, 0, Math.sqrt(1 - x * x)], dz = arc[2] - 0.6;
    const t = v3.add(v3.scale(v3.sub(ANCH_F[1], MID_F), 1 - l), v3.scale(v3.sub(POLE_F, MID_F), l));
    return { lam: l, conv, arc, dz, t, tip: v3.add(MID_F, t), gram3: fGram3(LEG_A, LEG_B, t), detG: fDetG(LEG_A, LEG_B, t) };
  }
  const SW = (p) => v3.scale(p, RW);

  /* ---------- state ---------- */
  const S = { scene: 'pnp', lens: 'math', lam: 1, pnp: '41', poly: 'p3', wt: '1/5,3/10,1/2', order: 'c1c2', mode: 'all' };
  function model() {
    return { lam: S.lam, pn: pnpState(S.pnp, S.lam), poly: polyOf(S.poly), cob: cobwebAt(S.lam), ci: convIndex(S.lam), hull: hullOf(S.wt), yl: hullPoint(S.wt, S.lam),
      cr: crossState(S.order, S.lam), sy: synthState(S.lam) };
  }

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probe = document.createElement('div'); probe.hidden = true; probe.style.position = 'absolute'; tagBox.appendChild(probe);
  const options = { canvas: $('cv'), yaw: VIEWS.pnp[0], pitch: VIEWS.pnp[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
  const sc = kit.solid(stageEl, options);
  if (TRV.still) stageEl.classList.add('still');

  function boxOf(el, sr) {
    if (!el || el.hidden || !el.getClientRects().length) return null;
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return null;
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return null;
    return { x: r.left - sr.left, y: r.top - sr.top, w: r.width, h: r.height };
  }
  function hudBoxes() {
    const sr = stageEl.getBoundingClientRect(), out = [];
    const legend = $('legend');
    for (const el of [$('hudTl'), $('targetChips')]) { const b = boxOf(el, sr); if (b) out.push(b); }
    if (legend.textContent.trim()) for (const it of legend.children) { const b = boxOf(it, sr); if (b) out.push(Object.assign(b, { legend: true })); }
    return out;
  }
  /** The largest band between the title row and the legend, clear of the HUD. */
  function safeRect(W, H, huds) {
    let top = 10, bottom = H - 10;
    for (const b of huds) { if (b.y + b.h / 2 < H / 2) top = Math.max(top, b.y + b.h + 6); else bottom = Math.min(bottom, b.y - 6); }
    return { x: 14, y: top, w: Math.max(40, W - 28), h: Math.max(60, bottom - top) };
  }

  /* labels: placed after drawing by priority, off each other, the HUD and the handle */
  const sizes = new Map();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { sizes.clear(); paint(); });
  TRV.onLang(() => sizes.clear());
  function sizeOf(html, cls) {
    const k = `${TRV.lang()}|${cls}|${html}`;
    let s = sizes.get(k);
    if (!s) { probe.className = 'tag ' + cls; probe.innerHTML = html; probe.hidden = false; s = [probe.offsetWidth, probe.offsetHeight]; probe.hidden = true; if (s[0] > 0) sizes.set(k, s); }
    return s;
  }
  let LB = [], OBST = [], BOUNDS = null, PLACED = [];
  const meets = (a, b, m) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;
  function placeLabels() {
    const placed = [];
    LB.sort((a, b) => b.pri - a.pri);
    for (const l of LB) {
      const [w, h] = sizeOf(l.html, l.cls);
      if (!w) continue;
      const base = Math.atan2(l.dir[1], l.dir[0]), cands = [];
      for (const r of l.near ? [l.r, l.r + 8] : [l.r, l.r + 10, l.r + 22, l.r + 36, l.r + 54]) for (const da of [0, 0.45, -0.45, 0.9, -0.9, 1.4, -1.4, 2.0, -2.0, 2.6, -2.6, PI]) {
        const ux = Math.cos(base + da), uy = Math.sin(base + da), ext = Math.abs(ux) * w / 2 + Math.abs(uy) * h / 2;
        cands.push([ux * (r + ext), uy * (r + ext)]);
      }
      let ok = null;
      for (const [dx, dy] of cands) {
        const b = { x: l.q[0] + dx - w / 2, y: l.q[1] + dy - h / 2, w, h };
        if (b.x < BOUNDS.x || b.y < BOUNDS.y || b.x + w > BOUNDS.x + BOUNDS.w || b.y + h > BOUNDS.y + BOUNDS.h) continue;
        if (placed.some((p) => meets(p, b, 3)) || OBST.some((p) => meets(p, b, 2))) continue;
        ok = b; break;
      }
      if (!ok) continue;
      placed.push(Object.assign({ key: l.key }, ok));
      sc.tag(l.key, [ok.x + w / 2, ok.y + h / 2], l.html, l.cls, { screen: true });
    }
    PLACED = placed;
  }

  /** Fixed places in the frame of a view: x along screen right, y up, z towards the viewer. */
  function inView(view, x, y, z) {
    const [yaw, pitch] = view, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const R = [cy, -sy, 0], U = [sy * sp, cy * sp, cp], D = [-sy * cp, -cy * cp, sp];
    return v3.add(v3.add(v3.scale(R, x), v3.scale(U, y)), v3.scale(D, z));
  }
  function camAxes() {
    const cy = Math.cos(sc.cam.yaw), sy = Math.sin(sc.cam.yaw), cp = Math.cos(sc.cam.pitch), sp = Math.sin(sc.cam.pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  }
  /** A box [x0, x1] × [y0, y1] × [z0, z1] appended to a vertex/face list. */
  function pushBox(m, x0, x1, y0, y1, z0, z1) {
    const b = m.vertices.length;
    m.vertices.push([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    m.faces.push([b, b + 3, b + 2, b + 1], [b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7]);
  }
  /** The parallelepiped on the edge vectors u, v, t from o. */
  function pushSpat(m, o, u, v, t) {
    const b = m.vertices.length, p = (a, c, d) => v3.add(o, v3.add(v3.add(v3.scale(u, a), v3.scale(v, c)), v3.scale(t, d)));
    m.vertices.push(p(0, 0, 0), p(1, 0, 0), p(1, 1, 0), p(0, 1, 0), p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1));
    m.faces.push([b, b + 3, b + 2, b + 1], [b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7]);
  }
  const mesh = () => ({ vertices: [], faces: [] });

  /* scene layouts: the fit points of each scene (independent of λ, so the frame holds while the rail plays) */
  const SPHERE_DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat(
    [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]].map((v) => v3.unit(v)));
  const FIT = {
    pnp: () => [[-0.92, -0.92, 0], [0.92, -0.92, 0], [0.92, 0.92, 0], [-0.92, 0.92, 0], [-0.92, -0.92, 0.33], [0.92, 0.92, 0.33], [0, -0.45, levelZ(0) + 0.08], [0, 0.45, levelZ(0) + 0.08]],
    transcend: () => { const out = []; for (const x of [TX(0), TX(1.7)]) for (const y of [PIL_Y - 0.1, WALL_Y]) for (const z of [-0.95, 1.3]) out.push([x, y, z]); return out; },
    convex: () => [[0, 0, 0], [3 + WALL_A, -WALL_A, 0], [-WALL_A, 3 + WALL_A, 0], [3 + WALL_A, -WALL_A, WALL_H], [-WALL_A, 3 + WALL_A, WALL_H], [0, 0, 1.05], [2, 1, CAGE_H], [1, 0, -0.1]],
    cross: () => {
      // the product and its reversed ghost: symmetric about the plane unless the product vanishes
      const A = crossOf(S.order), h = Math.abs(Number(A.eNew[2])) + 0.25, top = A.degenerate ? 0.9 : h, bot = A.degenerate ? -0.15 : -h;
      return [[0, 0, 0], [2.3, 0, 0], [0, 2.3, 0], [2.2, 2.2, 0], [1.2, 1.1, top], [1.2, 1.1, bot], [0, 0, top], [0, 0, bot], [-0.3, -0.3, 0]];
    },
    synthesis: () => SPHERE_DIRS.filter((d) => d[2] >= -0.01).map((d) => v3.scale(d, RW)).concat([[0, 0, -0.08], [RW, 0, -0.08], [-RW, 0, -0.08], [0, RW, -0.08], [0, -RW, -0.08]])
  };
  const fitCache = new Map();
  const fitPts = () => { const k = `${S.scene}|${S.scene === 'cross' ? S.order : ''}`; if (!fitCache.has(k)) fitCache.set(k, FIT[S.scene]()); return fitCache.get(k); };
  function fitTo(area, W, H) {
    const { R, U } = camAxes();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of fitPts()) { const x = v3.dot(p, R), y = v3.dot(p, U); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const px = 0.04 * (x1 - x0), py = 0.04 * (y1 - y0);
    const unit = Math.max(16, Math.min(area.w / (x1 - x0 + 2 * px), area.h / (y1 - y0 + 2 * py)));
    const u = unit * (sc.cam.zoom || 1);
    options.radius = unit / Math.max(1, Math.min(W, H));
    options.cx = (area.x + area.w / 2 - u * (x0 + x1) / 2) / Math.max(1, W);
    options.cy = (area.y + area.h / 2 + u * (y0 + y1) / 2) / Math.max(1, H);
    return unit;
  }
  function sceneCentre() { const pts = fitPts(); return v3.scale(pts.reduce((s, p) => v3.add(s, p), O3), 1 / pts.length); }

  let FRAME = null, FITTED = null, dragging = null;
  function drawStage(Mx) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight, thumb = TRV.thumbMode;
    const huds = thumb ? [] : hudBoxes();
    const area = thumb ? { x: 24, y: 24, w: W - 48, h: H - 48 } : safeRect(W, H, huds);
    if (!dragging || !FITTED) { FITTED = { area }; fitTo(area, W, H); }
    OBST = huds.slice(); BOUNDS = { x: 6, y: 6, w: W - 12, h: H - 12 }; LB = [];
    const tags = [];
    const at = (p, html, cls, pri, dir, near) => { if (!thumb) tags.push({ p, html, cls, pri, dir, near }); };
    sc.begin();
    const anchor = S.scene === 'pnp' ? drawPnp(Mx, at) : S.scene === 'transcend' ? drawTranscend(Mx, at) : S.scene === 'convex' ? drawConvex(Mx, at) : S.scene === 'cross' ? drawCross(Mx, at) : drawSynthesis(Mx, at);
    sc.end();
    const hq = anchor && !thumb ? sc.p(anchor) : null;
    if (hq) OBST.push({ x: hq[0] - 18, y: hq[1] - 18, w: 36, h: 36 });
    placeHandle(hq);
    if (!thumb) {
      const cen = sc.p(sceneCentre());
      tags.forEach((t, k) => {
        const q = sc.p(t.p), dir = t.dir ? [t.dir[0], t.dir[1]] : [q[0] - cen[0] || 0.01, q[1] - cen[1] || -1];
        LB.push({ key: `t${k}`, q, html: t.html, cls: t.cls, pri: t.pri || 0, dir, r: 10, near: !!t.near });
      });
      placeLabels();
    } else PLACED = [];
    FRAME = { W, H, area: FITTED.area, handle: hq ? { x: hq[0], y: hq[1] } : null, unit: sc.unit, cx: sc.cx, cy: sc.cy };
  }

  /* -- scene 1: the scrambled table and the address tree -- */
  function drawPnp(Mx, at) {
    const { T, K, checked, depth, found, scanHit } = Mx.pn, w = T.uniqueTarget, ai = S.lens === 'ai';
    // the floor plate under the table, shaded by a slanted ramp and a grid
    sc.surface('pn-floor', (u, v) => [-0.98 + 1.96 * u, -0.98 + 1.96 * v, -0.008], { u: [0, 1], v: [0, 1], nu: 8, nv: 8,
      value: (u, v) => u - 0.7 * v, colors: [P.faint, P.dim], range: [-0.8, 1], grid: { every: [1, 1], color: P.ink, alpha: 0.12 }, pick: false });
    // the 64 columns: violet unchecked, magenta checked by the scan, cyan once the tree has reached w*
    const groups = { vi: mesh(), mg: mesh(), cy: mesh() }, hb = CELL_H;
    for (let n = 0; n < MOD; n++) {
      const [x, y] = cellXY(n), h = cellH(T.residues[n]);
      const g = n === w && found ? groups.cy : n < checked ? groups.mg : groups.vi;
      pushBox(g, x - hb, x + hb, y - hb, y + hb, 0, h);
    }
    if (groups.vi.faces.length) sc.poly('pn-vi', groups.vi, { color: P.violet, edges: P.ink });
    if (groups.mg.faces.length) sc.poly('pn-mg', groups.mg, { color: P.magenta, edges: P.ink });
    if (groups.cy.faces.length) sc.poly('pn-cy', groups.cy, { color: P.cyan, edges: P.ink });
    // the full address tree (faint) and the cyan path walked so far
    for (const [a, b] of TREE_EDGES) sc.line([a, b], { color: P.dim, width: 1, alpha: 0.45 });
    const iv = T.traceIntervals, pts = [];
    for (let d = 0; d <= Math.floor(depth); d++) pts.push(nodeAt(iv[d][0], iv[d][1]));
    const head = pnpPathPoint(T, depth);
    if (depth > Math.floor(depth) + 1e-6) pts.push(head);
    if (pts.length >= 2) sc.tube('pn-path', pts, { color: P.cyan, width: 5, glow: 0.3, pick: false });
    pts.forEach((p, i) => sc.bead(p, { key: `pn-node-${i}`, color: P.cyan, r: i === 0 ? 5 : 3.6 }));
    const leaf = nodeAt(iv[DEPTH][0], iv[DEPTH][1]), [tx, ty] = cellXY(w), tTop = [tx, ty, cellH(0)];
    if (found) sc.line([leaf, tTop], { color: P.cyan, width: 2, dash: [3, 3] });
    if (scanHit) sc.ring(tTop, { color: P.magenta, r: 11, normal: [0, 0, 1] });
    // labels
    at(nodeAt(0, MOD), ai ? L('本源：已锚定 w*', 'origin: anchors w*') : '[0, 64)', 'raw c-cy backed small', 8, [0, -1]);
    const d0 = Math.min(DEPTH, Math.floor(depth + 1e-9));
    if (d0 > 0 && !found) at(nodeAt(iv[d0][0], iv[d0][1]), `[${iv[d0][0]}, ${iv[d0][1]}) · ${d0} / 6`, 'raw c-cy backed small', 7, [1, -0.4]);
    at(tTop, found ? L(`w* = ${w} · 6 步`, `w* = ${w} · 6 steps`) : `w* = ${w}`, `raw ${found ? 'c-cy' : 'c-ik'} backed`, 10, [0.6, 1]);
    if (checked > 0 && !scanHit) at(pnpAnchor(S.lam), ai ? L(`盲查第 ${checked} 格`, `blind check ${checked}`) : L(`盲查 ${checked} / ${K}`, `scan ${checked} / ${K}`), 'raw c-mg backed small', 9, [-0.7, 1]);
    if (scanHit) at(cellXY(0).concat([0.05]), L(`盲查 ${K} 步才命中`, `blind scan: hit after ${K}`), 'raw c-mg backed small', 9, [-0.7, 1]);
    at([0.95, -0.95, 0], ai ? L('乱序表 · 8 × 8', 'scrambled table · 8 × 8') : `${eqText(TARGETS[S.pnp].a, TARGETS[S.pnp].b)} (mod 64)`, 'raw c-vi backed small', 5, [1, 0.6]);
    return pnpAnchor(S.lam);
  }

  /* -- scene 2: algebraic roots against θ* -- */
  function drawTranscend(Mx, at) {
    const poly = Mx.poly, key = S.poly, conv = key === 'conv', ai = S.lens === 'ai', cob = Mx.cob;
    const x0 = TX(0), x1 = TX(1.7);
    // the back wall, the zero plane and the axis
    sc.surface('tr-wall', (u, v) => [x0 + (x1 - x0) * u, WALL_Y, -0.2 + 1.5 * v], { u: [0, 1], v: [0, 1], nu: 10, nv: 8,
      value: (u, v) => 0.8 * u - v, colors: [P.faint, P.dim], range: [-1, 0.8], grid: { every: [2, 2], color: P.ink, alpha: 0.12 }, pick: false });
    sc.surface('tr-zero', (u, v) => [x0 + (x1 - x0) * u, PIL_Y - 0.14 + (WALL_Y - PIL_Y + 0.12) * v, 0], { u: [0, 1], v: [0, 1], nu: 8, nv: 6,
      color: P.dim, alpha: 0.22, grid: { every: [2, 2], color: P.ink, alpha: 0.18 }, pick: false });
    sc.line([[x0, COB_Y, 0], [x1, COB_Y, 0]], { color: P.ink, width: 1.2, alpha: 0.7 });
    // y = cos x (violet tube) and y = x (ink) on the wall
    const xs = Array.from({ length: 49 }, (_, i) => 1.7 * i / 48);
    sc.tube('tr-cos', xs.map((x) => [TX(x), COB_Y, TZ(Math.cos(x))]), { color: P.violet, width: 4, glow: 0.15, pick: false });
    sc.line([[TX(0), COB_Y, TZ(0)], [TX(1.15), COB_Y, TZ(1.15)]], { color: P.ink, width: 1.4, alpha: 0.85 });
    at([TX(1.55), COB_Y, TZ(Math.cos(1.55))], 'y = cos x', 'raw c-vi backed small', 5, [0.6, -1]);
    at([TX(1.15), COB_Y, TZ(1.15)], 'y = x', 'raw c-ik small', 4, [0.6, -1]);
    // the magenta cobweb up to λ and θ*
    const drawn = COB_PTS.slice(0, cob.i + 1).concat([cob.p]);
    sc.line(drawn, { color: P.magenta, width: 1.8, alpha: 0.95 });
    const tq = [TX(THETA), COB_Y, TZ(THETA)];
    sc.bead(tq, { key: 'tr-theta', color: P.magenta, r: 5.4 });
    sc.line([tq, [TX(THETA), COB_Y, 0]], { color: P.magenta, width: 1.2, dash: [3, 3], alpha: 0.8 });
    at(tq, ai ? L('θ*：表外锚点', 'θ*: outside the table') : `θ* = cos θ* ≈ ${fix(THETA, 6)}`, 'raw c-mg backed', 10, [-1, 0.7]);
    // the polynomial band and its algebraic root on the zero plane
    const pc = poly.coef, ribX = (u) => 1.7 * u;
    sc.surface('tr-ribbon', (u, v) => [TX(ribX(u)), RIB[0] + (RIB[1] - RIB[0]) * v, pz(fpoly(pc, ribX(u)))], { u: [0, 1], v: [0, 1], nu: 48, nv: 2,
      value: (u, v) => 0.6 * v + 0.4 * u, colors: [P.dim, P.cyan], range: [0, 1], alpha: conv ? 0.45 : 1, grid: { every: [6, 1], color: P.ink, alpha: 0.16 }, pick: false });
    const rq = [TX(poly.root), 0, 0];
    sc.bead(rq, { key: 'tr-root', color: P.cyan, r: 5 });
    sc.ring(rq, { color: P.cyan, r: 9, normal: [0, 0, 1] });
    const rootName = key === 'sqrt2' ? `1/√2 ≈ ${fix(poly.root, 6)}` : key === 'phi' ? `φ ≈ ${fix(poly.root, 6)}` : `r₃ ≈ ${fix(poly.root, 6)}`;
    at(rq, ai ? L(`代数根 ${rootName}`, `algebraic root ${rootName}`) : rootName, 'raw c-cy backed small', 9, [0.6, 1]);
    at([TX(1.62), 0, pz(fpoly(pc, 1.62))], poly.short, 'raw c-cy backed small', 6, [0.7, -0.6]);
    // the candidate bars P(d) for the rational root test: none reaches zero height
    const cands = poly.cands, nC = cands.length, span = nC > 6 ? 2.3 : 0.32 * nC, bars = mesh(), hb = 0.045;
    let minBar = null;
    cands.forEach((d, i) => {
      const vq = qpoly(pc, qparse(d)), v = qnum(vq), x = nC === 1 ? 0 : -span / 2 + span * i / (nC - 1), h = pilH(v);
      pushBox(bars, x - hb, x + hb, PIL_Y - hb, PIL_Y + hb, Math.min(0, h), Math.max(0, h));
      if (!minBar || Math.abs(v) < Math.abs(minBar.v)) minBar = { v, vq, d, p: [x, PIL_Y, h] };
    });
    sc.poly('tr-bars', bars, { color: P.violet, edges: P.ink, alpha: conv ? 0.55 : 1 });
    at(minBar.p, `${poly.short === 'P₃' ? 'P₃' : 'P'}(${qstr(qparse(minBar.d))}) = ${qstr(minBar.vq)} ≠ 0`, 'raw c-vi backed small', 8, [0, minBar.v > 0 ? -1 : 1]);
    at([-span / 2 - 0.05, PIL_Y, 0], ai ? L(`${nC} 个有理候选都不是根`, `${nC} rational candidates, no root`) : L(`有理根候选 ${nC} 个`, `${nC} rational root candidates`), 'raw c-vi backed small', 7, [-1, 0.5]);
    // the convergents p/q of θ* on the zero plane
    if (conv) {
      const k = Mx.ci;
      CF.conv.forEach((c, i) => {
        const q = [TX(c.p / c.q), -0.32, 0];
        sc.line([q, v3.add(q, [0, 0, 0.12 + 0.06 * i])], { color: P.cyan, width: i === k ? 2.6 : 1.4, alpha: i <= k ? 0.95 : 0.35 });
        sc.bead(q, { key: `tr-cv-${i}`, color: P.cyan, r: i === k ? 4.6 : 3, alpha: i <= k ? 1 : 0.4 });
      });
      const c = CF.conv[k], cq = [TX(c.p / c.q), -0.32, 0.12 + 0.06 * k];
      sc.line([[TX(THETA), -0.36, 0], [TX(THETA), -0.36, 0.5]], { color: P.magenta, width: 1.4, dash: [3, 3] });
      at(cq, `${convText(c)} · |θ* − p/q| = ${sci(Math.abs(THETA - c.p / c.q))}`, 'raw c-cy backed small', 9, [-0.8, -1]);
    }
    return cob.p;
  }

  /* -- scene 3: the Softmax convex hull (every point on z = 0 sits at its exact [x, y, 0]) -- */
  function drawConvex(Mx, at) {
    const hull = Mx.hull, y = Mx.yl, ai = S.lens === 'ai';
    // floor grid and axes on z = 0
    for (let i = 0; i <= 3; i++) { sc.line([[i, 0, 0], [i, 3, 0]], { color: P.dim, width: 1, alpha: 0.35 }); sc.line([[0, i, 0], [3, i, 0]], { color: P.dim, width: 1, alpha: 0.35 }); }
    sc.arrow(O3, [3.35, 0, 0], { color: P.dim, width: 1.4, headSize: 8 });
    sc.arrow(O3, [0, 3.35, 0], { color: P.dim, width: 1.4, headSize: 8 });
    sc.arrow(O3, [0, 0, 1.05], { color: P.dim, width: 1.4, headSize: 8 });
    at([3.4, 0, 0], 'x', 'raw c-dm', 2, null); at([0, 3.4, 0], 'y', 'raw c-dm', 2, null); at([0, 0, 1.1], 'z', 'raw c-dm', 2, null);
    // the wall x + y = 3 (an opaque violet slab whose front face is exactly x + y = 3)
    const t = 0.05, n = [t, t, 0], A = [3 + WALL_A, -WALL_A, 0], B = [-WALL_A, 3 + WALL_A, 0];
    const wall = { vertices: [A, B, [B[0], B[1], WALL_H], [A[0], A[1], WALL_H], v3.add(A, n), v3.add(B, n), v3.add([B[0], B[1], WALL_H], n), v3.add([A[0], A[1], WALL_H], n)],
      faces: [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [3, 7, 6, 2], [0, 4, 7, 3], [1, 2, 6, 5]] };
    sc.poly('cv-wall', wall, { color: P.violet, edges: P.ink });
    at([0.6, 2.4, WALL_H], ai ? L('墙 x + y = 3：语料的天花板', 'wall x + y = 3: the corpus ceiling') : 'x + y = 3', 'raw c-vi backed small', 7, [0, -1]);
    // the hull on z = 0 and the glass cage over its edges
    const H = [C1F, C2F, C3F];
    sc.fan(H, { fill: P.cyan, alpha: 0.2, color: P.cyan, strokeAlpha: 0.95, width: 1.8 });
    [[0, 1], [1, 2], [2, 0]].forEach(([i, j], k) => {
      const a = H[i], b = H[j];
      sc.surface(`cv-cage-${k}`, (u, v) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, CAGE_H * v], { u: [0, 1], v: [0, 1], nu: 4, nv: 2, color: P.cyan, alpha: 0.16, grid: { every: [1, 1], color: P.cyan, alpha: 0.4 }, pick: false });
      sc.line([[a[0], a[1], CAGE_H], [b[0], b[1], CAGE_H]], { color: P.cyan, width: 1.2, alpha: 0.7 });
    });
    // the flat parallelogram of c₁, c₂ (det G = 0: y adds no height)
    sc.line([O3, C1F, v3.add(C1F, C2F), C2F], { color: P.violet, width: 1.3, dash: [4, 3], alpha: 0.75, close: true });
    // the level line x + y = s through y, and the λ path from c₁
    const s = y[0] + y[1], yEnd = hull.pointF;
    if (s > 0.05) sc.line([[Math.min(s, 3.2), Math.max(0, s - 3.2), 0], [Math.max(0, s - 3.2), Math.min(s, 3.2), 0]], { color: P.ink, width: 1.2, dash: [5, 4], alpha: 0.8 });
    sc.line([C1F, yEnd], { color: P.ink, width: 1.1, dash: [2, 4], alpha: 0.6 });
    // the anchors and the output, at their exact coordinates
    [C1F, C2F, C3F].forEach((c, i) => sc.bead(c, { key: `cv-c${i + 1}`, color: P.violet, r: 6 }));
    sc.bead(y, { key: 'cv-y', color: P.cyan, r: 6.4 });
    const nm = ['c₁ = (1, 0, 0)', 'c₂ = (0, 2, 0)', 'c₃ = (2, 1, 0)'];
    [C1F, C2F, C3F].forEach((c, i) => at(c, ai ? L(`语料锚点 ${nm[i].slice(0, 2)}`, `corpus anchor ${nm[i].slice(0, 2)}`) : nm[i], 'raw c-vi backed small', 8, i === 0 ? [0.6, 1] : i === 1 ? [-1, 0.3] : [1, 0.3]));
    const done = S.lam >= 0.999, yText = done ? `(${hull.point.map((v) => qstr(qparse(v))).join(', ')})` : `(${fix(y[0], 3)}, ${fix(y[1], 3)}, 0)`;
    at(y, ai ? L(`Softmax 输出 y = ${yText}`, `Softmax output y = ${yText}`) : `y = ${yText}`, 'raw c-cy backed', 10, [-0.5, -1]);
    at(v3.scale(v3.add(C1F, C2F), 0.5), 'det G = 0', 'raw c-vi backed small', 6, [-1, -0.2]);
    return y;
  }

  /* -- scene 4: the cross product erects an axis -- */
  function drawCross(Mx, at) {
    const cr = Mx.cr, o = ORDERS[S.order], ai = S.lens === 'ai', { u, v, e, t } = cr;
    for (let i = -1; i <= 2; i++) { sc.line([[i, -1, 0], [i, 2.2, 0]], { color: P.dim, width: 1, alpha: 0.3 }); sc.line([[-1, i, 0], [2.2, i, 0]], { color: P.dim, width: 1, alpha: 0.3 }); }
    sc.surface('cx-floor', (a, b) => [-1 + 3.2 * a, -1 + 3.2 * b, -0.01], { u: [0, 1], v: [0, 1], nu: 6, nv: 6, value: (a, b) => a - 0.6 * b, colors: [P.faint, P.dim], range: [-0.6, 1], alpha: 0.55, grid: { every: [1, 1], color: P.ink, alpha: 0.1 }, pick: false });
    // the plane of u and v
    if (!cr.A.degenerate) sc.fan([O3, u, v3.add(u, v), v], { fill: P.cyan, alpha: 0.18, color: P.cyan, strokeAlpha: 0.6, width: 1.2 });
    // the ghost of the reversed product (dashed): the same length, the other side
    const rev = cr.A.reversed.map(Number);
    if (!cr.A.degenerate) {
      sc.line([O3, e], { color: P.magenta, width: 1.2, dash: [4, 4], alpha: 0.55 });
      sc.line([O3, rev], { color: P.dim, width: 1.2, dash: [4, 4], alpha: 0.8 });
      at(rev, `${o.vn} × ${o.un} = (${cr.A.reversed.map((x) => qstr(qparse(x))).join(', ')})`, 'raw c-dm small', 5, null);
    }
    // the parallelepiped on u, v, t (violet glass) and its three edges
    const box = mesh(); pushSpat(box, O3, u, v, t);
    sc.poly('cx-spat', box, { color: P.violet, alpha: 0.32, edges: P.violet });
    sc.arrow(O3, u, { color: P.cyan, width: 2.6, headSize: 10 });
    sc.arrow(O3, v, { color: P.cyan, width: 2.6, headSize: 10 });
    if (v3.len(t) > 0.02) sc.arrow(O3, t, { color: P.magenta, width: 3, headSize: 11 });
    sc.bead(t, { key: 'cx-tip', color: P.magenta, r: 4.6 });
    const vecTxt = (a) => `(${a.map((x) => qstr(qparse(x))).join(', ')})`;
    at(u, `${o.un} = ${vecTxt(cr.A.u)}`, 'raw c-cy backed small', 8, [0.7, 0.8]);
    at(v, `${o.vn} = ${vecTxt(cr.A.v)}`, 'raw c-cy backed small', 8, [-0.8, 0.6]);
    if (cr.A.degenerate) at([1.4, 0.15, 0.2], ai ? L('共线：什么也立不起来', 'collinear: nothing is erected') : `${o.un} × ${o.vn} = 0 · det G = 0`, 'raw c-mg backed', 10, [0.4, -1]);
    else at(e, ai ? L(`新轴 ${o.un} × ${o.vn} = ${vecTxt(cr.A.eNew)}`, `new axis ${o.un} × ${o.vn} = ${vecTxt(cr.A.eNew)}`) : `${o.un} × ${o.vn} = ${vecTxt(cr.A.eNew)}`, 'raw c-mg backed', 10, [0.6, e[2] >= 0 ? -1 : 1]);
    at(v3.add(v3.scale(v3.add(u, v), 0.5), v3.scale(t, 0.5)), `det G = ${fix(cr.detG, 2)}`, 'raw c-vi backed small', 7, [1, 0]);
    return t;
  }

  /* -- scene 5: interpolation, the arc gap and the new axis on the hemisphere -- */
  const SY_FRONT = (() => { const D = inView(VIEWS.synthesis, 0, 0, 1); return Math.atan2(D[1], D[0]); })();
  function drawSynthesis(Mx, at) {
    const sy = Mx.sy, mode = S.mode, ai = S.lens === 'ai';
    const showConv = mode === 'conv' || mode === 'all', showArc = mode === 'arc' || mode === 'all', showAxis = mode === 'axis' || mode === 'all';
    const hemi = (u, ph) => SW([Math.sin(u) * Math.cos(ph), Math.sin(u) * Math.sin(ph), Math.cos(u)]);
    // the far half of the hemisphere opaque, the near half glass
    sc.surface('sy-far', (u, v) => hemi(u * PI / 2, SY_FRONT + PI / 2 + PI * v), { u: [0, 1], v: [0, 1], nu: 14, nv: 24,
      value: (u, v) => v3.dot(hemi(u * PI / 2, SY_FRONT + PI / 2 + PI * v), SKY) / RW, colors: [P.dim, P.violet], range: [-0.3, 1], grid: { every: [3, 4], color: P.ink, alpha: 0.14 }, pick: false });
    sc.surface('sy-near', (u, v) => hemi(u * PI / 2, SY_FRONT - PI / 2 + PI * v), { u: [0, 1], v: [0, 1], nu: 14, nv: 24, color: P.violet, alpha: 0.16, grid: { every: [3, 4], color: P.violet, alpha: 0.32 }, pick: false });
    sc.line(Array.from({ length: 65 }, (_, k) => SW([Math.cos(2 * PI * k / 64), Math.sin(2 * PI * k / 64), 0])), { color: P.dim, width: 1.2, alpha: 0.7 });
    sc.line(Array.from({ length: 65 }, (_, k) => SW([0.8 * Math.cos(2 * PI * k / 64), 0.8 * Math.sin(2 * PI * k / 64), 0.6])), { color: P.dim, width: 1, dash: [3, 4], alpha: 0.6 });
    at(SW([0.95, -0.3, 0]), ai ? L('现实：半球', 'reality: the hemisphere') : L('单位球面', 'unit sphere'), 'raw c-vi backed small', 4, [1, 0.6]);
    // the corpus hull at z = 3/5 and its anchors
    const A = ANCH_F.map(SW);
    sc.fan(A, { fill: P.cyan, alpha: 0.24, color: P.cyan, strokeAlpha: 0.95, width: 1.8 });
    A.forEach((p, i) => sc.bead(p, { key: `sy-a${i}`, color: P.violet, r: 5.4 }));
    at(A[1], ai ? L('语料锚点 · 直角', 'corpus anchor · right angle') : '(0, 4/5, 3/5)', 'raw c-vi backed small', 6, [0.3, -1]);
    at(A[0], '(4/5, 0, 3/5)', 'raw c-vi backed small', 5, [1, 0.3]);
    // the great circle through A₀, the pole and A₂ (dashed) and the pole
    sc.line(Array.from({ length: 49 }, (_, k) => { const a = Math.asin(0.8) * (1 - 2 * k / 48); return SW([Math.sin(a), 0, Math.cos(a)]); }), { color: P.magenta, width: 1.2, dash: [4, 4], alpha: 0.6 });
    const pole = SW(POLE_F), mid = SW(MID_F);
    sc.bead(pole, { key: 'sy-pole', color: P.magenta, r: 5.6 });
    at(pole, ai ? L('第一现场：极点', 'first hand: the pole') : '(0, 0, 1)', 'raw c-mg backed small', 8, [0.5, -1]);
    sc.bead(mid, { key: 'sy-mid', color: P.cyan, r: 4.4, alpha: 0.85 });
    if (showConv) {
      const p = SW(sy.conv);
      sc.line([A[0], p], { color: P.cyan, width: 2.4 });
      sc.bead(p, { key: 'sy-conv', color: P.cyan, r: 6 });
      at(p, ai ? L('二手内插：z = 3/5', 'second-hand interpolation: z = 3/5') : `(${fix(sy.conv[0], 3)}, 0, 3/5)`, 'raw c-cy backed small', 9, [-0.6, 1]);
    }
    if (showArc) {
      const q = SW(sy.arc), base = SW([sy.arc[0], 0, 0.6]);
      sc.line(Array.from({ length: 33 }, (_, k) => { const a = Math.asin(0.8) - (Math.asin(0.8) - Math.asin(sy.arc[0])) * k / 32; return SW([Math.sin(a), 0, Math.cos(a)]); }), { color: P.magenta, width: 2.6 });
      if (sy.dz > 0.004) sc.line([base, q], { color: P.magenta, width: 2, dash: [3, 2] });
      sc.bead(q, { key: 'sy-arc', color: P.magenta, r: 6 });
      at(q, `Δz = ${fix(sy.dz, 3)}`, 'raw c-mg backed', 10, [1, -0.5]);
    }
    if (showAxis) {
      const tip = SW(sy.tip);
      if (v3.len(sy.t) > 0.02) sc.arrow(mid, tip, { color: P.magenta, width: 2.8, headSize: 10 });
      sc.line([SW(ANCH_F[1]), SW(ANCH_F[0])], { color: P.cyan, width: 2.2, alpha: 0.9 });
      sc.line([SW(ANCH_F[1]), SW(ANCH_F[2])], { color: P.cyan, width: 2.2, alpha: 0.9 });
      at(tip, ai ? L(`新轴 · detGram₃ = ${fix(sy.gram3, 3)}`, `new axis · detGram₃ = ${fix(sy.gram3, 3)}`) : `detGram₃ = ${fix(sy.gram3, 3)}`, 'raw c-mg backed small', mode === 'axis' ? 10 : 7, [-1, -0.3]);
    }
    return synthAnchor(S.lam);
  }
  function synthAnchor(lam) {
    const sy = synthState(lam);
    return SW(S.mode === 'conv' ? sy.conv : S.mode === 'axis' ? sy.tip : sy.arc);
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'pnp' ? pnpAnchor(lam) : S.scene === 'transcend' ? cobwebAt(lam).p : S.scene === 'convex' ? hullPoint(S.wt, lam) : S.scene === 'cross' ? crossState(S.order, lam).t : synthAnchor(lam));
  function placeHandle(q) {
    const show = !!q && !TRV.still;
    handle.hidden = !show;
    if (!show) return;
    handle.style.left = `${q[0].toFixed(1)}px`; handle.style.top = `${q[1].toFixed(1)}px`;
  }
  function pointerXY(ev) { const b = stageEl.getBoundingClientRect(); return [ev.clientX - b.left - stageEl.clientLeft, ev.clientY - b.top - stageEl.clientTop]; }
  function valueAtPoint(x, y) {
    let best = S.lam, bd = Infinity;
    for (let k = 0; k <= 200; k++) { const a = anchorAt(k / 200); if (!a) continue; const q = sc.p(a), dd = Math.hypot(q[0] - x, q[1] - y); if (dd < bd - 1e-9) { bd = dd; best = k / 200; } }
    return best;
  }
  const endDrag = (ev) => {
    if (!dragging || (ev && ev.pointerId != null && ev.pointerId !== dragging.pointer)) return;
    try { if (handle.hasPointerCapture(dragging.pointer)) handle.releasePointerCapture(dragging.pointer); } catch (e) { /* already released */ }
    dragging = null; handle.classList.remove('dragging'); paint();
  };
  handle.addEventListener('pointerdown', (ev) => {
    if (ev.button > 0 || TRV.still) return;
    ev.preventDefault(); ev.stopPropagation();
    leave();
    // Keep the grab offset: an off-centre press must not snap λ to the pointer's nearest path point.
    const [px, py] = pointerXY(ev), a = anchorAt(S.lam), qa = a ? sc.p(a) : [px, py];
    dragging = { pointer: ev.pointerId, startX: px, startY: py, startLam: S.lam, offsetX: qa[0] - px, offsetY: qa[1] - py };
    handle.classList.add('dragging');
    try { handle.setPointerCapture(ev.pointerId); } catch (e) { /* synthetic events carry no capture */ }
  });
  handle.addEventListener('pointermove', (ev) => {
    if (!dragging || ev.pointerId !== dragging.pointer) return;
    ev.preventDefault();
    const [px, py] = pointerXY(ev);
    if (Math.hypot(px - dragging.startX, py - dragging.startY) < 0.5) clock.set(dragging.startLam);
    else clock.set(Math.round(valueAtPoint(px + dragging.offsetX, py + dragging.offsetY) * 100) / 100);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, endDrag);
  handle.addEventListener('keydown', (ev) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(ev.key)) return;
    ev.preventDefault(); ev.stopPropagation(); leave();
    const k = ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1;
    clock.set(clamp(Math.round((S.lam + 0.02 * k) * 100) / 100, 0, 1));
  });

  /* ---------- HUD, legend, readouts ---------- */
  const weightText = (key) => `(${key.split(',').join(', ')})`;
  const LEGENDS = {
    pnp: () => [['vi', L('表的方柱（高 = 余数）', 'table columns (height = residue)')], ['mg', L('盲查过的格', 'cells checked blind')], ['cy', L('地址树路径 · 命中格', 'address-tree path · hit cell')]],
    transcend: () => [['vi', L('y = cos x · 有理候选柱', 'y = cos x · rational candidate bars')], ['mg', L('蛛网 · θ*', 'cobweb · θ*')], ['cy', L('多项式带 · 代数根', 'polynomial band · algebraic root')]],
    convex: () => [['vi', L('锚点 c₁ c₂ c₃ · 墙 x + y = 3', 'anchors c₁ c₂ c₃ · wall x + y = 3')], ['cy', L('凸包 · 输出 y', 'hull · output y')], ['ik', L('层线 x + y', 'level line x + y')]],
    cross: () => [['cy', L('平面里的 u、v', 'u, v in the plane')], ['mg', L('第三向量 → u × v', 'third vector → u × v')], ['vi', L('平行六面体', 'parallelepiped')]],
    synthesis: () => [['vi', L('半球 · 语料锚点', 'hemisphere · corpus anchors')], ['cy', L('凸包 · 内插点', 'hull · interpolated point')], ['mg', L('弧上的点 · Δz · 新轴', 'arc point · Δz · new axis')]]
  };
  function hudText(Mx) {
    const ai = S.lens === 'ai';
    let big, sub;
    if (S.scene === 'pnp') {
      const { T, K, checked, levels } = Mx.pn, t = TARGETS[S.pnp];
      big = `${eqText(t.a, t.b)} (mod 64) → w* = ${T.uniqueTarget}`;
      sub = ai ? L('只握着表的人逐格盲查；已锚定 w* 的本源沿它的 6 位地址路由直达', 'one holding only the table checks cell by cell; the origin that anchors w* routes straight down its 6 address bits')
        : L(`盲查 ${checked} / ${K} 格 · 地址树 ${levels} / 6 层 · 64、√64 = 8、log₂ 64 = 6 是三种增长阶`, `blind scan ${checked} / ${K} cells · address tree ${levels} / 6 levels · 64, √64 = 8 and log₂ 64 = 6 are three growth orders`);
    } else if (S.scene === 'transcend') {
      const poly = Mx.poly;
      if (S.poly === 'conv') {
        const c = CF.conv[Mx.ci];
        big = `${convText(c)} · |θ* − p/q| = ${sci(Math.abs(THETA - c.p / c.q))}`;
        sub = ai ? L('有理数一个比一个近，却没有一个等于 θ*', 'each rational comes closer, yet none equals θ*') : L(`θ* = [0; ${CF.digits.slice(1).join(', ')}, …] 的第 ${Mx.ci + 1} 个渐近分数`, `convergent ${Mx.ci + 1} of θ* = [0; ${CF.digits.slice(1).join(', ')}, …]`);
      } else {
        const rn = S.poly === 'sqrt2' ? '1/√2' : S.poly === 'phi' ? 'φ' : 'r₃';
        big = `${poly.name} · ${rn} ≈ ${fix(poly.root, 6)} · θ* ≈ ${fix(THETA, 6)}`;
        sub = ai ? L('多项式的根留在代数表里；θ* = cos θ* 在表外（林德曼—魏尔斯特拉斯，ARGUED）', 'polynomial roots stay in the algebraic table; θ* = cos θ* lies outside it (Lindemann–Weierstrass, ARGUED)')
          : S.poly === 'p3' ? L(`12 个有理候选 P₃(d) 都不为零（最小 |P₃(1)| = 6）· θ* − r₃ ≈ ${sci(THETA - poly.root)}`, `none of the 12 rational candidates P₃(d) is zero (smallest |P₃(1)| = 6) · θ* − r₃ ≈ ${sci(THETA - poly.root)}`)
            : L(`${poly.cands.length} 个有理候选都不为零：根是无理的代数数`, `none of the ${poly.cands.length} rational candidates is zero: the root is an irrational algebraic number`);
      }
    } else if (S.scene === 'convex') {
      const h = Mx.hull, y = Mx.yl, done = S.lam >= 0.999;
      big = done ? `y = (${h.point.map((v) => qstr(qparse(v))).join(', ')}) · x + y = ${qstr(qparse(h.hyperplaneSum))} ≤ 3` : `y = (${fix(y[0], 3)}, ${fix(y[1], 3)}, 0) · x + y = ${fix(y[0] + y[1], 3)} ≤ 3`;
      sub = ai ? L('Softmax 输出只是语料锚点的凸组合：z 恒为 0，过不了墙 x + y = 3', 'a Softmax output is only a convex combination of corpus anchors: z stays 0 and x + y never passes 3')
        : L(`权重 ${weightText(S.wt)} · det G(c₁, c₂, y) = 0 · y 在 span{c₁, c₂} 里`, `weights ${weightText(S.wt)} · det G(c₁, c₂, y) = 0 · y lies in span{c₁, c₂}`);
    } else if (S.scene === 'cross') {
      const cr = Mx.cr, o = ORDERS[S.order];
      big = `${o.un} × ${o.vn} = (${cr.A.eNew.map((x) => qstr(qparse(x))).join(', ')}) · det G = ${fix(cr.detG, 2)} · detGram₃ = ${fix(cr.gram3, 3)}`;
      sub = cr.A.degenerate ? L('共线的两个向量没有叉积：平面外什么也立不起来', 'collinear vectors have a zero cross product: nothing rises off the plane')
        : ai ? L('叉积在语料平面外立起一根新轴；换序它就指向反面', 'the cross product erects a new axis off the corpus plane; swap the order and it points the other way')
          : L(`t(λ) = (1 − λ)y + λ(${o.un} × ${o.vn}) · 新轴与 ${o.un}、${o.vn} 都正交`, `t(λ) = (1 − λ)y + λ(${o.un} × ${o.vn}) · the new axis is orthogonal to ${o.un} and ${o.vn}`);
    } else {
      const sy = Mx.sy;
      big = S.mode === 'conv' ? `p = (${fix(sy.conv[0], 3)}, 0, 3/5) · z = 3/5` : S.mode === 'axis' ? `detGram₃ = ${fix(sy.gram3, 3)} · det G = ${fix(sy.detG, 4)}` : `Δz = ${fix(sy.dz, 3)} · ${L('极点处', 'at the pole')} Δz = 2/5`;
      sub = ai ? L('二手内插留在 z = 3/5；第一现场的弧差 Δz 立起新轴', 'second-hand interpolation stays at z = 3/5; the first-hand arc gap Δz erects a new axis')
        : L('锚点 (4/5, 0, 3/5)、(0, 4/5, 3/5)、(−4/5, 0, 3/5) · 斜边中点 (0, 0, 3/5) · 极点 (0, 0, 1)', 'anchors (4/5, 0, 3/5), (0, 4/5, 3/5), (−4/5, 0, 3/5) · hypotenuse midpoint (0, 0, 3/5) · pole (0, 0, 1)');
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub;
    $('legend').innerHTML = LEGENDS[S.scene]().map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    pnp: ['盲查对地址树：已用步数', 'Blind scan against the address tree: steps used'],
    transcend: ['根与 θ* 的距离', 'Distance from the root to θ*'],
    convex: ['x + y 与墙 3', 'x + y against the wall 3'],
    cross: ['格拉姆行列式 det G(u, v, t)', 'Gram determinant det G(u, v, t)'],
    synthesis: ['弧差 Δz 与 detGram₃', 'Arc gap Δz and detGram₃']
  };
  const NOTES_RO = {
    pnp: ['两条路共用一条步数时钟 k = λ(w* + 1)：盲查每步查一格，地址树每步下一层。地址树按已给定的目标地址 w* 路由（默认表 w* = 41 = 101001₂，或白盒下先另行算出 37⁻¹ ≡ 45），这 6 步不含只凭黑盒表找出 w* 的代价。√64 = 8 是量子搜索的增长阶；N = 64 时 Grover 标准首个成功峰迭代是 6 次。', 'Both share one step clock k = λ(w* + 1): the scan checks one cell per step, the tree descends one level per step. The tree routes with the supplied target address w* (w* = 41 = 101001₂ for the default table, or computed first by white-box inversion 37⁻¹ ≡ 45), so its 6 steps exclude finding w* from the black-box table alone. √64 = 8 is the growth order of quantum search; at N = 64 the standard first-peak Grover count is 6 iterations.'],
    transcend: ['有理根定理：首一整系数多项式的有理根只能是常数项的整数因数。P₃′ = 3x² + 10x + 12 恒正，P₃ 只有一个实根。', 'The rational root theorem: a rational root of a monic integer polynomial must be an integer dividing the constant term. P₃′ = 3x² + 10x + 12 is always positive, so P₃ has a single real root.'],
    convex: ['x + y = α₁ + 2α₂ + 3α₃ ≤ 3，只在 α = (0, 0, 1) 时取到 3；y 的第三个坐标恒为 0，所以 c₁、c₂、y 张不出体积。', 'x + y = α₁ + 2α₂ + 3α₃ ≤ 3, reaching 3 only at α = (0, 0, 1); the third coordinate of y is always 0, so c₁, c₂ and y span no volume.'],
    cross: ['det[u, v, t] = λ ‖u × v‖²，所以 det G = λ²‖u × v‖⁴：c₁、c₂ 时是 16λ²。归一化的 detGram₃ 不看长度，只看方向。', 'det[u, v, t] = λ ‖u × v‖², so det G = λ²‖u × v‖⁴: 16λ² for c₁ and c₂. The normalized detGram₃ ignores lengths and sees only directions.'],
    synthesis: ['斜边的两端在球面上，弦停在 z = 3/5，弧在中点处升到 1：Δz = 1 − 3/5 = 2/5。两条直角边正交，所以竖直的新轴给出 detGram₃ = 1。', 'Both ends of the hypotenuse lie on the sphere; the chord stays at z = 3/5 while the arc rises to 1 above its midpoint: Δz = 1 − 3/5 = 2/5. The legs are orthogonal, so the vertical new axis gives detGram₃ = 1.']
  };
  const FORMULA = {
    pnp: 'w* ≡ −b · a⁻¹ (mod 64) · 64 → 2⁶: 6 halvings',
    transcend: '(12 − 5x²)/(12 + x²) = x ⟺ x³ + 5x² + 12x − 12 = 0',
    convex: 'y = Σ αᵢcᵢ, αᵢ ≥ 0, Σ αᵢ = 1 · x + y = α₁ + 2α₂ + 3α₃',
    cross: 'detGram₃ = 1 + 2·bargmann3 − κ₁₂ − κ₂₃ − κ₃₁',
    synthesis: 'Δz = 1 − 3/5 = 2/5 · a ⟂ b ⟂ e ⟹ detGram₃ = 1'
  };
  const CTL_NOTES = {
    pnp: ['λ 是共用的步数时钟，k = λ(w* + 1)：到 λ = 1 盲查正好查到 w*。右上角换一张表。', 'λ is the shared step clock, k = λ(w* + 1): at λ = 1 the scan reaches w* exactly. Choose another table top right.'],
    transcend: ['λ 推动蛛网，从 x = 1 起取 14 次余弦；选 p/q 时 λ 也逐个点亮渐近分数。右上角换多项式。', 'λ drives the cobweb through 14 cosines from x = 1; with p/q chosen, λ also lights the convergents one by one. Choose the polynomial top right.'],
    convex: ['λ 把权重从 (1, 0, 0) 线性推到所选权重：y 从 c₁ 沿直线走过去，始终在凸包里。右上角换权重。', 'λ moves the weights linearly from (1, 0, 0) to the chosen ones: y walks straight from c₁ and stays in the hull. Choose the weights top right.'],
    cross: ['λ 把第三个向量从平面里的 y 转到 u × v。右上角换次序，或看共线时的退化。', 'λ turns the third vector from y in the plane to u × v. Choose the order top right, or see the collinear degeneration.'],
    synthesis: ['λ 同时推动内插点（沿斜边到中点）、弧上的点（沿大圆到极点）与新轴。右上角只看其中一条，或看总览。', 'λ drives the interpolated point (along the hypotenuse to its midpoint), the arc point (along the great circle to the pole) and the new axis together. Show one of them top right, or all.']
  };
  const PILLS = {
    pnp: () => `w* <strong>${S.pnp}</strong>`,
    transcend: () => `<strong>${S.poly === 'conv' ? 'p/q' : POLYS[S.poly].short}</strong>`,
    convex: () => `α <strong>${weightText(S.wt)}</strong>`,
    cross: () => `<strong>${ORDERS[S.order].un} × ${ORDERS[S.order].vn}</strong>`,
    synthesis: () => `<strong>${{ conv: 'Conv', arc: 'Δz', axis: 'detGram₃', all: 'Δz · detGram₃' }[S.mode]}</strong>`
  };
  function drawText(Mx) {
    const ai = S.lens === 'ai', { pn, cr, sy } = Mx;
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'pnp') { key = `${pn.checked} : ${pn.levels}`; ksub = ` · ${L('盲查', 'scan')} ${pn.K} · ${L('地址树', 'tree')} 6 · √64 = 8`; }
    else if (S.scene === 'transcend') { const r = S.poly === 'conv' ? CF.conv[Mx.ci].p / CF.conv[Mx.ci].q : Mx.poly.root; key = sci(Math.abs(THETA - r)); ksub = ` · ${L('不为零', 'nonzero')}`; }
    else if (S.scene === 'convex') { key = S.lam >= 0.999 ? qstr(qparse(Mx.hull.hyperplaneSum)) : fix(Mx.yl[0] + Mx.yl[1], 3); ksub = ` ≤ 3 · z = 0 · det G = 0`; }
    else if (S.scene === 'cross') { key = fix(cr.detG, 2); ksub = ` · detGram₃ = ${fix(cr.gram3, 3)}`; }
    else { key = S.mode === 'axis' ? fix(sy.gram3, 3) : fix(sy.dz, 3); ksub = S.mode === 'axis' ? ' · detGram₃' : ` · Δz · ${L('极点', 'pole')} 2/5`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    const T = pn.T, t = TARGETS[S.pnp];
    $('roScan').innerHTML = `${eqText(t.a, t.b)} (mod 64) → w* = ${T.uniqueTarget} · ${L('盲查', 'blind')} ${pn.checked} / ${T.blindSteps} · ${L('最坏', 'worst')} 64 · ${t.a} · ${T.uniqueTarget} + ${t.b} = ${T.check.lhs} = ${T.check.quotient} · 64`;
    $('roTree').innerHTML = `${T.traceIntervals.map(([a, b]) => `[${a}, ${b})`).join(' → ')} · ${L('地址', 'address')} ${T.bits} · ${pn.levels} / 6`;
    const p3 = padeCubicRationalRootAudit();
    $('roTheta').innerHTML = `P₃(d) ≠ 0 ${L('对全部 12 个', 'for all 12')} d | 12 · min |P₃(d)| = ${p3.minAbsValue} · r₃ ≈ ${fix(p3.realRoot, 6)} · θ* ≈ ${fix(THETA, 6)} · θ* − r₃ ≈ ${sci(p3.rootGap)}`;
    const h = Mx.hull;
    $('roHull').innerHTML = `α = ${weightText(S.wt)} → y = (${h.point.map((v) => qstr(qparse(v))).join(', ')}) · x + y = ${qstr(qparse(h.hyperplaneSum))} ≤ 3 · det G = ${h.euclideanGramDet} · detGram₃ = ${h.normalizedBargmannGram}`;
    const o = ORDERS[S.order], A = cr.A;
    $('roCross').innerHTML = `${o.un} × ${o.vn} = (${A.eNew.map((x) => qstr(qparse(x))).join(', ')}) = −(${o.vn} × ${o.un}) · det G(${o.un}, ${o.vn}, ${o.un} × ${o.vn}) = ${qstr(qparse(A.euclideanGramDet))} · detGram₃ = ${qstr(qparse(A.normalizedBargmannGram))} · ${L('当前', 'now')} ${fix(cr.detG, 2)}`;
    const sa = synthesisAudit();
    $('roSynth').innerHTML = `Δz = ${fix(sy.dz, 3)} (${L('极点', 'pole')} ${sa.deltaZ}) · detGram₃ = ${fix(sy.gram3, 3)} (${L('立起后', 'erected')} ${sa.normalizedBargmannGram}) · ${L('内插点', 'interpolated')} z = 3/5`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = ai ? '<span class="zh">本源与造物读法</span><span class="en">ORIGIN READING</span>' : '<span class="zh">复杂性透镜</span><span class="en">COMPLEXITY LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const tabs = TARGET_KEYS.map(tableOf), p3 = padeCubicRationalRootAudit(), hulls = WEIGHT_KEYS.map(hullOf), crs = ORDER_KEYS.map(crossOf), sa = synthesisAudit();
    const tri = qasc(detGram3(qvec([1, 0, 0, 0]), qvec([1, 1, 0, 0]), qvec([1, 0, 1, 0])));
    const allOk = tabs.every((t) => t.uniqueTarget != null && t.inverseAgrees), t41 = tabs[0];
    const mn = (x) => String(x).replace(/-/g, '−');            // a true minus sign in the readable text
    const zh = {
      pnp: `四张表各只有一个零：w* = ${tabs.map((t) => t.uniqueTarget).join('、')}，用逆元 −b · a⁻¹ 求得${allOk ? '一致' : '不一致'}；盲查步数 ${tabs.map((t) => t.blindSteps).join('、')}，地址树都是 ${t41.originGeodesicSteps} 步；w* = 41 的二进制 ${t41.bits}，亨泽尔提升 ${t41.henselLifts.join(' → ')}；N = 64 时 Grover 首峰迭代 ${t41.groverOptimalIterations} 次，成功率 ${fix(t41.groverSuccess, 4)}`,
      theta: `P₃ 在 12 个候选上的值 ${p3.values.map(mn).join('、')}，最小绝对值 ${p3.minAbsValue}；帕德恒等式${p3.padeIdentity ? '成立' : '不成立'}；θ* = ${fix(THETA, 10)}，连分数 [${p3.continuedFraction[0]}; ${p3.continuedFraction.slice(1).join(', ')}, …]，P₃ 在渐近分数上的值 ${p3.convergents.map((c) => `${c.text} ↦ ${mn(c.value)}`).join('、')}；71/96 的距离 ${sci(p3.notConvergent.gap)}`,
      hull: `四组权重的 y：${hulls.map((h) => `(${h.point.map(mn).join(', ')})`).join('、')}，x + y = ${hulls.map((h) => h.hyperplaneSum).join('、')}，z 全为 0：${hulls.every((h) => h.zIsZero && h.withinCeiling3) ? '成立' : '不成立'}；det G 与 detGram₃ 都是 ${hulls.every((h) => h.euclideanGramDet === '0' && h.normalizedBargmannGram === '0') ? '0' : '非零'}`,
      cross: `${crs.map((c, i) => `${['c₁ × c₂', 'c₂ × c₁', 'ê₁ × ê₂', 'c₁ × 2c₁'][i]} = (${c.eNew.map(mn).join(', ')})，det G = ${c.euclideanGramDet}，detGram₃ = ${c.normalizedBargmannGram}`).join('；')}；反交换${crs.every((c) => c.anticommutative) ? '成立' : '不成立'}；四元数三射线 detGram3(1, pHalf, qHalf) = ${tri}`,
      synth: `三个锚点${sa.anchorsOnSphere ? '都在单位球面上' : '不在球面上'}，斜边中点 (${sa.midpoint.map(mn).join(', ')})，Δz = ${sa.deltaZ}，两条直角边${sa.legsOrthogonal ? '正交' : '不正交'}，新轴 (${sa.newAxis.map(mn).join(', ')})，det G = ${sa.euclideanGramDet}，detGram₃ = ${sa.normalizedBargmannGram}`
    };
    const en = {
      pnp: `each of the four tables has one zero: w* = ${tabs.map((t) => t.uniqueTarget).join(', ')}, ${allOk ? 'agreeing' : 'disagreeing'} with the inverse −b · a⁻¹; blind checks ${tabs.map((t) => t.blindSteps).join(', ')}, the address tree always ${t41.originGeodesicSteps} steps; w* = 41 is ${t41.bits} in binary, Hensel lifting ${t41.henselLifts.join(' → ')}; at N = 64 the first-peak Grover count is ${t41.groverOptimalIterations} iterations with success ${fix(t41.groverSuccess, 4)}`,
      theta: `P₃ on the 12 candidates: ${p3.values.map(mn).join(', ')}, smallest absolute value ${p3.minAbsValue}; the Padé identity ${p3.padeIdentity ? 'holds' : 'fails'}; θ* = ${fix(THETA, 10)} with continued fraction [${p3.continuedFraction[0]}; ${p3.continuedFraction.slice(1).join(', ')}, …], and P₃ on the convergents ${p3.convergents.map((c) => `${c.text} ↦ ${mn(c.value)}`).join(', ')}; 71/96 misses by ${sci(p3.notConvergent.gap)}`,
      hull: `y for the four weights: ${hulls.map((h) => `(${h.point.map(mn).join(', ')})`).join(', ')}, x + y = ${hulls.map((h) => h.hyperplaneSum).join(', ')}, z always 0: ${hulls.every((h) => h.zIsZero && h.withinCeiling3) ? 'holds' : 'fails'}; det G and detGram₃ are ${hulls.every((h) => h.euclideanGramDet === '0' && h.normalizedBargmannGram === '0') ? 'both 0' : 'nonzero'}`,
      cross: `${crs.map((c, i) => `${['c₁ × c₂', 'c₂ × c₁', 'ê₁ × ê₂', 'c₁ × 2c₁'][i]} = (${c.eNew.map(mn).join(', ')}), det G = ${c.euclideanGramDet}, detGram₃ = ${c.normalizedBargmannGram}`).join('; ')}; anticommutativity ${crs.every((c) => c.anticommutative) ? 'holds' : 'fails'}; the quaternion triad detGram3(1, pHalf, qHalf) = ${tri}`,
      synth: `the three anchors ${sa.anchorsOnSphere ? 'lie on the unit sphere' : 'are off the sphere'}, the hypotenuse midpoint is (${sa.midpoint.map(mn).join(', ')}), Δz = ${sa.deltaZ}, the legs are ${sa.legsOrthogonal ? 'orthogonal' : 'not orthogonal'}, the new axis is (${sa.newAxis.map(mn).join(', ')}), det G = ${sa.euclideanGramDet} and detGram₃ = ${sa.normalizedBargmannGram}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.textContent = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    pnp: ['当前表的精确步数（盲查与地址树）对比量子 √N 阶', 'Exact counts on this table (blind scan & tree) vs quantum √N scale'],
    transcend: ['蛛网的误差 |xₙ − θ*| 与 Lean 界 (sin 1)ⁿ⁻²(1 − θ*)（n ≥ 2）', 'The cobweb error |xₙ − θ*| and the Lean bound (sin 1)ⁿ⁻²(1 − θ*) (n ≥ 2)'],
    convex: ['沿 λ 的 x + y 与墙 3；z 恒为 0', 'x + y along λ against the wall 3; z stays 0'],
    cross: ['det G / ‖u × v‖⁴ 与归一化 detGram₃', 'det G / ‖u × v‖⁴ and the normalized detGram₃'],
    synthesis: ['弧差 Δz(λ) 与 detGram₃(λ)', 'Arc gap Δz(λ) and detGram₃(λ)']
  };
  const PLOT_CONV = ['渐近分数 p/q 与 θ* 的距离对 1/q²', 'Distance of the convergents p/q from θ* against 1/q²'];
  const PLOT_CROSS_COLLINEAR = [
    '共线 u × v = 0：未归一 det G ≡ 0 与归一化 detGram₃ ≡ 0（‖u × v‖⁴ 商未定义）',
    'Collinear u × v = 0: unnormalized det G ≡ 0 and detGram₃ ≡ 0 (quotient by ‖u × v‖⁴ undefined)'
  ];
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sc0 = S.scene;
    const plotPair = sc0 === 'transcend' && S.poly === 'conv' ? PLOT_CONV
      : (sc0 === 'cross' && Mx.cr.A.degenerate ? PLOT_CROSS_COLLINEAR : PLOTS[sc0]);
    $('plotTitle').innerHTML = L(...plotPair);
    let meta = '';
    if (sc0 === 'pnp') {
      // the blind bar can reach 64, so its label sits above the bar at the left, not after its end
      const { T, k } = Mx.pn, g = kit.plot(cv, { x: [0, 66], y: [-0.6, 4.3], pad });
      g.axes({ xTicks: [0, 8, 16, 32, 48, 64], yTicks: [], xLabel: L('步', 'steps') });
      g.rect(0, 2.7, 64, 3.3, P.dim, { alpha: 0.5 });
      g.rect(0, 2.7, T.blindSteps, 3.3, P.magenta, { alpha: 0.85 });
      g.rect(0, 1.7, 8, 2.3, P.violet, { alpha: 0.85 });
      g.rect(0, 0.7, 6, 1.3, P.cyan, { alpha: 0.85 });
      g.rect(0, -0.3, Math.min(k, T.blindSteps), 0.3, P.ink, { alpha: 0.55 });
      g.text(0.5, 3.8, L(`精确盲查 ${T.blindSteps}（最坏 64）`, `exact blind ${T.blindSteps} (worst 64)`), P.magenta, { align: 'left', size: 10.5 });
      g.text(9, 2, L('√64 = 8 · √N 量子阶', '√64 = 8 · √N quantum scale'), P.violet, { align: 'left', size: 10.5 });
      g.text(7, 1, L('精确路由 6 步（给定 w*）', 'exact route 6 (given w*)'), P.cyan, { align: 'left', size: 10.5 });
      meta = `k = ${fix(k, 1)} · ${L(`N = 64 时 Grover 首峰 ${T.groverOptimalIterations} 次`, `Grover first peak at N = 64: ${T.groverOptimalIterations}`)}`;
    } else if (sc0 === 'transcend' && S.poly === 'conv') {
      const g = kit.plot(cv, { x: [-0.2, 3.2], y: [-7.2, 0.2], pad });
      g.axes({ xTicks: [0, 1, 2, 3], yTicks: [-6, -4, -2, 0], xLabel: 'log₁₀ q' });
      g.line([[0, 0], [3.2, -6.4]], P.violet, { width: 1.8, dash: [4, 3] });
      CF.conv.forEach((c, i) => { const x = Math.log10(c.q), y = Math.log10(Math.abs(THETA - c.p / c.q)); g.dot(x, y, i === Mx.ci ? P.ink : P.cyan, i === Mx.ci ? 4.2 : 3.2); });
      g.dot(Math.log10(96), Math.log10(Math.abs(THETA - 71 / 96)), P.dim, 3);
      g.text(2.5, -4.3, '1/q²', P.violet, { align: 'left', size: 10.5 });
      g.text(Math.log10(96) + 0.06, Math.log10(Math.abs(THETA - 71 / 96)) + 0.35, '71/96', P.dim, { align: 'left', size: 9.5 });
      g.text(0.05, -6.6, 'log_{10} |θ* − p/q|', P.cyan, { align: 'left', size: 10 });
      const c = CF.conv[Mx.ci];
      meta = `${convText(c)} · ${sci(Math.abs(THETA - c.p / c.q))}`;
    } else if (sc0 === 'transcend') {
      const g = kit.plot(cv, { x: [0, COBWEB_N + 0.5], y: [-4.4, 0.2], pad });
      g.axes({ xTicks: [0, 2, 4, 6, 8, 10, 12, 14], yTicks: [-4, -3, -2, -1, 0], xLabel: 'n' });
      const bound = []; for (let n = 2; n <= COBWEB_N; n++) bound.push([n, Math.log10(Math.sin(1) ** (n - 2) * (1 - THETA))]);
      g.line(bound, P.violet, { width: 2 });
      const nNow = Mx.cob.n;
      for (let n = 0; n <= COBWEB_N; n++) g.dot(n, Math.log10(Math.abs(COBWEB[n] - THETA)), n <= nNow ? P.magenta : P.dim, n === nNow ? 4 : 2.8);
      g.text(COBWEB_N + 0.3, Math.log10(Math.sin(1) ** (COBWEB_N - 2) * (1 - THETA)) + 0.35, '(sin 1)^{n−2}(1 − θ*)', P.violet, { align: 'right', size: 10 });
      g.text(0.2, -3.9, 'log_{10} |x_{n} − θ*|', P.magenta, { align: 'left', size: 10 });
      meta = `n = ${nNow} · x = ${fix(COBWEB[nNow], 6)}`;
    } else if (sc0 === 'convex') {
      const g = kit.plot(cv, { x: [0, 1], y: [-0.3, 3.75], pad });
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [0, 1, 2, 3], xLabel: 'λ' });
      g.hline(3, P.violet, { dash: [4, 3] });
      g.hline(0, P.ink, { dash: [2, 3] });
      const yE = Mx.hull.pointF, s1 = yE[0] + yE[1];
      g.line([[0, 1], [1, s1]], P.cyan, { width: 2.4 });
      WEIGHT_KEYS.filter((k) => k !== S.wt).forEach((k) => { const p = hullOf(k).pointF; g.line([[0, 1], [1, p[0] + p[1]]], P.dim, { width: 1.2, dash: [3, 3] }); });
      g.vline(S.lam, P.ink, { alpha: 0.8 }); g.dot(S.lam, 1 + (s1 - 1) * S.lam, P.ink, 3.6);
      g.text(0.02, 3.4, L('墙 x + y = 3', 'wall x + y = 3'), P.violet, { align: 'left', size: 10.5 });
      g.text(0.98, 0.35, 'z = 0', P.ink, { align: 'right', size: 10.5 });
      meta = `x + y = ${fix(1 + (s1 - 1) * S.lam, 3)} · ${L('终点', 'end')} ${qstr(qparse(Mx.hull.hyperplaneSum))}`;
    } else if (sc0 === 'cross') {
      const g = kit.plot(cv, { x: [0, 1], y: [-0.05, 1.12], pad });
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [0, 0.5, 1], xLabel: 'λ' });
      const A = Mx.cr.A, e4 = Number(A.eNormSq) ** 2, xs = Array.from({ length: 101 }, (_, i) => i / 100);
      const cs = xs.map((l) => crossState(S.order, l));
      // collinear u × v = 0: ‖u × v‖⁴ = 0, so plot the exact unnormalized det G instead of an undefined quotient
      g.line(cs.map((c, i) => [xs[i], A.degenerate ? c.detG : c.detG / e4]), P.violet, { width: 2.2 });
      g.line(cs.map((c, i) => [xs[i], c.gram3]), P.cyan, { width: 2.2 });
      g.vline(S.lam, P.ink, { alpha: 0.8 });
      g.dot(S.lam, Mx.cr.gram3, P.ink, 3.6);
      g.text(A.degenerate ? 0.04 : 0.62, 0.2,
        A.degenerate ? L('未归一 det G ≡ 0（‖u × v‖ = 0）', 'det G ≡ 0 (‖u × v‖ = 0, no quotient)') : `det G / ${e4} = λ²`,
        P.violet, { align: 'left', size: A.degenerate ? 9.5 : 10.5 });
      g.text(0.04, 0.95, A.degenerate ? 'detGram₃ ≡ 0' : 'detGram₃', P.cyan, { align: 'left', size: 10.5 });
      meta = A.degenerate
        ? `det G = 0 · detGram₃ = 0 · ${L('‖u × v‖ = 0（无归一化商）', '‖u × v‖ = 0 (no quotient)')}`
        : `det G = ${fix(Mx.cr.detG, 2)} · detGram₃ = ${fix(Mx.cr.gram3, 3)}`;
    } else {
      const g = kit.plot(cv, { x: [0, 1], y: [-0.05, 1.12], pad });
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [0, 0.4, 0.8, 1], xLabel: 'λ' });
      const xs = Array.from({ length: 101 }, (_, i) => i / 100), ss = xs.map(synthState);
      g.hline(0.4, P.magenta, { dash: [3, 3], alpha: 0.6 });
      g.hline(0, P.cyan, { dash: [2, 3] });
      g.line(ss.map((s, i) => [xs[i], s.dz]), P.magenta, { width: 2.2 });
      g.line(ss.map((s, i) => [xs[i], s.gram3]), P.violet, { width: 2.2 });
      g.vline(S.lam, P.ink, { alpha: 0.8 });
      g.text(0.04, 0.52, 'Δz → 2/5', P.magenta, { align: 'left', size: 10.5 });
      g.text(0.04, 0.95, 'detGram₃', P.violet, { align: 'left', size: 10.5 });
      g.text(0.98, 0.12, L('内插 Δz = 0', 'interpolation Δz = 0'), P.cyan, { align: 'right', size: 10 });
      meta = `Δz = ${fix(Mx.sy.dz, 3)} · detGram₃ = ${fix(Mx.sy.gram3, 3)}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const tauText = (t) => `λ ${fix(clamp(t, 0, 1), 2)} <small>/ 1</small>`;
  const fLam = kit.field($('lamField'), { fmt: (v) => fix(v, 2), onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const paint = kit.painter(() => {
    const Mx = model();
    hudText(Mx); TRV.hudFit();
    drawStage(Mx); drawText(Mx); drawPlot(Mx);
  }, [stageEl, $('plot')]);

  /* ---------- the rail: λ ---------- */
  const playBtn = $('playBtn');
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.2, step: 0.05, loop: true,
    format: tauText,
    onChange: (t, C) => {
      S.lam = clamp(t, 0, 1);
      fLam.set(S.lam);
      playBtn.textContent = C.playing ? '❚❚' : '▷'; playBtn.setAttribute('aria-pressed', String(C.playing)); paint();
    }
  });
  playBtn.addEventListener('click', () => { stopBootPlay(); clock.toggle(); });
  $('rewindBtn').addEventListener('click', () => { leave(); clock.set(0); });
  $('rew').addEventListener('click', () => { leave(); clock.set(0); });
  // a reader who touches the rail ends the boot autoplay (its observer would otherwise restart the clock)
  let bootIO = null;
  function bootPlay() {
    if (TRV.still || TRV.figure) return;
    if (!TRV.embed || !window.IntersectionObserver) { clock.play(); return; }
    let started = false;
    bootIO = new IntersectionObserver((entries) => {
      const seen = entries[entries.length - 1].intersectionRatio >= 0.5;
      if (seen && !started) { started = true; clock.play(); } else if (!seen && clock.playing) clock.pause();
    }, { threshold: [0, 0.5, 1] });
    bootIO.observe(stageEl);
  }
  function stopBootPlay() { if (bootIO) { bootIO.disconnect(); bootIO = null; } }
  $('play').addEventListener('click', stopBootPlay, true);
  document.querySelector('footer.rail').addEventListener('pointerdown', stopBootPlay, true);
  $('now').addEventListener('pointerdown', stopBootPlay, true);
  // a manual seek on the rail leaves the card like #lamField does; clock.set and play ticks write the range without an input event
  $('now').addEventListener('input', () => { stopBootPlay(); cards.mark(null); }, true);
  document.addEventListener('keydown', (ev) => {
    if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (ev.key === ' ') { stopBootPlay(); return; }
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) {
      const t = ev.target, tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable) || document.querySelector('.drawer:not([hidden])')) return;
      stopBootPlay(); cards.mark(null);
    }
  }, true);

  /* ---------- controls ---------- */
  let booting = true;
  function leave() { stopBootPlay(); cards.mark(null); clock.pause(); }
  function showGroup() { document.querySelectorAll('#targetChips .grp').forEach((g) => { g.hidden = g.dataset.for !== S.scene; }); }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'pnp'; sceneChips.set(S.scene, true); showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'ai' ? 'ai' : 'math'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'ai')); if (!quiet) paint(); }
  function setPnp(v) { S.pnp = TARGET_KEYS.includes(String(v)) ? String(v) : '41'; wChips.set(S.pnp, true); }
  function setPoly(v) { S.poly = POLY_KEYS.includes(v) ? v : 'p3'; polyChips.set(S.poly, true); }
  function setWt(v) { const k = String(v).replace(/\s+/g, '').replace(/^\(|\)$/g, ''); S.wt = WEIGHT_KEYS.includes(k) ? k : '1/5,3/10,1/2'; wtChips.set(S.wt, true); }
  function setOrder(v) { S.order = ORDER_KEYS.includes(v) ? v : 'c1c2'; orderChips.set(S.order, true); FITTED = null; }
  function setMode(v) { S.mode = MODE_KEYS.includes(v) ? v : 'all'; modeChips.set(S.mode, true); }
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  const wChips = kit.chips($('targetChipsPnp'), 'w', (v) => { stopBootPlay(); cards.mark(null); setPnp(v); paint(); });
  const polyChips = kit.chips($('polyChips'), 'poly', (v) => { stopBootPlay(); cards.mark(null); setPoly(v); paint(); });
  const wtChips = kit.chips($('weightChips'), 'wt', (v) => { stopBootPlay(); cards.mark(null); setWt(v); paint(); });
  const orderChips = kit.chips($('orderChips'), 'order', (v) => { stopBootPlay(); cards.mark(null); setOrder(v); paint(); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { stopBootPlay(); cards.mark(null); setMode(v); paint(); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'math' ? 'ai' : 'math'); });
  kit.keys({ l: () => setLens(S.lens === 'math' ? 'ai' : 'math') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'scrambled-np-table-vs-origin-6step-lock': { scene: 'pnp', pnp: '41', play: true, still: 'end' },
    'algebraic-polynomial-roots-vs-transcendental-theta-star': { scene: 'transcend', poly: 'p3', play: true, still: 'end' },
    'softmax-convex-hull-cage-zero-gram-volume': { scene: 'convex', wt: '1/5,3/10,1/2', play: true, still: 'end' },
    'nonabelian-cross-product-orthogonal-creation': { scene: 'cross', order: 'c1c2', play: true, still: 'end' },
    'firsthand-curvature-anomaly-to-new-axiom-synthesis': { scene: 'synthesis', mode: 'all', play: true, still: 'end' }
  };
  const NOTES = {
    'scrambled-np-table-vs-origin-6step-lock': ['8 × 8 的紫色方柱是一张 64 格的表，柱高是 37w + 19 模 64 的余数，只有一格为 0。品红是只握着表的逐格盲查：从 w = 0 起一格一格查，到 w* = 41 才命中，用了 42 步。上方的地址树沿给定的目标地址 w* = 41（101001，或白盒下先另行算出 37⁻¹ ≡ 45）每层把区间对半分，青色路径 [0, 64) → [32, 64) → [32, 48) → [40, 48) → [40, 44) → [40, 42) → [41, 42) 用 6 步落到同一格；这 6 步不含只凭黑盒表找出 w* 的代价。两条路共用一条步数时钟：树到底时，盲查才查完 6 格。', 'The violet 8 × 8 columns are a table of 64 cells; each height is the residue of 37w + 19 mod 64, and only one cell has residue 0. Magenta is the blind scan holding only the table: it checks w = 0, 1, 2, … and hits w* = 41 after 42 checks. The address tree above routes along the supplied target address w* = 41 (101001, or computed first by white-box inversion 37⁻¹ ≡ 45), halving the interval at each level, and its cyan path [0, 64) → [32, 64) → [32, 48) → [40, 48) → [40, 44) → [40, 42) → [41, 42) reaches the same cell in 6 steps; these 6 steps exclude finding w* from the black-box table alone. Both run on one step clock: when the tree reaches the bottom, the scan has checked only 6 cells.'],
    'algebraic-polynomial-roots-vs-transcendental-theta-star': ['后墙上紫色曲线是 y = cos x，墨色直线是 y = x；品红蛛网从 x = 1 出发反复取余弦，收向两线的交点 θ* ≈ 0.739085。前面青色的带是 P₃ = x³ + 5x² + 12x − 12（由 cos x 的帕德近似 (12 − 5x²)/(12 + x²) = x 化成），它在 r₃ ≈ 0.738896 穿过半透明的零平面。最前排 12 根紫柱是 P₃(d)，d = ±1、±2、±3、±4、±6、±12：没有一根为零，P₃ 没有有理根。', 'On the back wall the violet curve is y = cos x and the ink line y = x; the magenta cobweb starts at x = 1, takes cosines again and again and closes in on their crossing θ* ≈ 0.739085. The cyan band in front is P₃ = x³ + 5x² + 12x − 12 (from the Padé approximation (12 − 5x²)/(12 + x²) = x of cos x), crossing the translucent zero plane at r₃ ≈ 0.738896. The 12 violet bars in the front row are P₃(d) for d = ±1, ±2, ±3, ±4, ±6, ±12: none is zero, so P₃ has no rational root.'],
    'softmax-convex-hull-cage-zero-gram-volume': ['三颗紫珠是语料锚点 c₁ = (1, 0, 0)、c₂ = (0, 2, 0)、c₃ = (2, 1, 0)，青色三角是它们的凸包，青色玻璃在三条边上围成笼子，紫墙是 x + y = 3。λ 把权重从 (1, 0, 0) 线性推到 (1/5, 3/10, 1/2)，青珠 y 从 c₁ 走到 (6/5, 11/10, 0)：一直在 z = 0 上，墨色层线 x + y = 23/10 碰不到墙。紫色虚线平行四边形没有高度：det G(c₁, c₂, y) = 0。', 'The three violet beads are the corpus anchors c₁ = (1, 0, 0), c₂ = (0, 2, 0) and c₃ = (2, 1, 0), the cyan triangle is their convex hull, cyan glass walls on its three edges form a cage, and the violet wall is x + y = 3. λ moves the weights linearly from (1, 0, 0) to (1/5, 3/10, 1/2), and the cyan bead y walks from c₁ to (6/5, 11/10, 0): it stays on z = 0, and the ink level line x + y = 23/10 never reaches the wall. The dashed violet parallelogram has no height: det G(c₁, c₂, y) = 0.'],
    'nonabelian-cross-product-orthogonal-creation': ['青色箭头 c₁ = (1, 0, 0) 与 c₂ = (0, 2, 0) 躺在平面 z = 0 上。λ 把品红的第三根箭头从平面里的 y = (6/5, 11/10, 0) 转到 c₁ × c₂ = (0, 0, 2)：紫色平行六面体从扁平鼓起来，格拉姆行列式从 0 长到 16，归一化的 detGram₃ 从 0 长到 1。灰色虚线是 c₂ × c₁ = (0, 0, −2)。按 c₂ × c₁，新轴指向下方；按 c₁ × 2c₁，叉积为零，什么也立不起来。', 'The cyan arrows c₁ = (1, 0, 0) and c₂ = (0, 2, 0) lie in the plane z = 0. λ turns the third, magenta arrow from y = (6/5, 11/10, 0) in the plane to c₁ × c₂ = (0, 0, 2): the violet parallelepiped inflates from flat, the Gram determinant grows from 0 to 16 and the normalized detGram₃ from 0 to 1. The grey dashed line is c₂ × c₁ = (0, 0, −2). Press c₂ × c₁ and the new axis points down; press c₁ × 2c₁ and the cross product is zero, so nothing rises.'],
    'firsthand-curvature-anomaly-to-new-axiom-synthesis': ['紫色半球是现实，三颗紫珠 (4/5, 0, 3/5)、(0, 4/5, 3/5)、(−4/5, 0, 3/5) 是球面上的语料锚点，青色三角是它们在 z = 3/5 上的凸包。青珠沿斜边做二手内插，停在中点 (0, 0, 3/5)；品红珠沿过极点的大圆走到 (0, 0, 1)，比内插点高 Δz = 2/5。品红箭头从中点立起新轴，与两条青色直角边都正交，detGram₃ = 1。', 'The violet hemisphere is reality; the violet beads (4/5, 0, 3/5), (0, 4/5, 3/5) and (−4/5, 0, 3/5) are corpus anchors on the sphere, and the cyan triangle is their hull at z = 3/5. The cyan bead interpolates along the hypotenuse and stops at its midpoint (0, 0, 3/5); the magenta bead climbs the great circle through the pole to (0, 0, 1), Δz = 2/5 higher. The magenta arrow erects a new axis at the midpoint, orthogonal to both cyan legs, with detGram₃ = 1.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'scrambled-np-table-vs-origin-6step-lock': ['w* = 41：品红盲查用 42 步，青色地址树用 6 步。', 'w* = 41: the magenta scan takes 42 checks, the cyan address tree 6 steps.'],
    'algebraic-polynomial-roots-vs-transcendental-theta-star': ['12 根候选柱都不为零；蛛网收向 θ* ≈ 0.739085。', 'None of the 12 candidate bars is zero; the cobweb closes in on θ* ≈ 0.739085.'],
    'softmax-convex-hull-cage-zero-gram-volume': ['y = (6/5, 11/10, 0) 留在凸包里：z = 0，x + y = 23/10 ≤ 3。', 'y = (6/5, 11/10, 0) stays in the hull: z = 0 and x + y = 23/10 ≤ 3.'],
    'nonabelian-cross-product-orthogonal-creation': ['c₁ × c₂ = (0, 0, 2) 立起新轴，det G 从 0 长到 16。', 'c₁ × c₂ = (0, 0, 2) erects a new axis; det G grows from 0 to 16.'],
    'firsthand-curvature-anomaly-to-new-axiom-synthesis': ['极点比内插中点高 Δz = 2/5，新轴的 detGram₃ = 1。', 'The pole is Δz = 2/5 above the interpolated midpoint; the new axis has detGram₃ = 1.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.pnp != null) setPnp(p.pnp);
    if (p.poly != null) setPoly(p.poly);
    if (p.wt != null) setWt(p.wt);
    if (p.order != null) setOrder(p.order);
    if (p.mode != null) setMode(p.mode);
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、在舞台右上角换表、多项式、权重、次序或视角，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play: switch the scene, change the table, the polynomial, the weights, the order or the view top right on the stage, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
  });
  const tourBody = $('tourBody');
  const markStep = () => { const b = tourBody.querySelector('b'); if (b && b.id !== 'tourStep') b.id = 'tourStep'; };
  if (window.MutationObserver) new MutationObserver(markStep).observe(tourBody, { childList: true });
  // the pinned commit named in the evidence note and the drawer is read from the Lean links the build points at the lock,
  // before the drawer copies the evidence boxes
  function syncLockCommit() {
    const a = document.querySelector('a[data-lean-gid]');
    const m = a && /\/blob\/([0-9a-f]{40})\//.exec(a.getAttribute('href') || '');
    if (m) document.querySelectorAll('[data-lock-commit]').forEach((el) => { el.textContent = m[1]; });
  }
  syncLockCommit();
  // the drawer carries a copy of the evidence boxes, so a reader on a phone or in a book sees every layer there too
  const drawerEv = $('drawerEvidence');
  document.querySelectorAll('#basis .lean').forEach((b) => drawerEv.appendChild(b.cloneNode(true)));
  function syncMeta() {
    const m = document.querySelector('meta[name="description"]');
    if (!m || !m.dataset.contentEn) return;
    if (!m.dataset.contentZh) m.dataset.contentZh = m.getAttribute('content') || '';
    m.setAttribute('content', TRV.lang() === 'en' ? m.dataset.contentEn : m.dataset.contentZh);
  }
  syncMeta();
  benches();
  TRV.onLang(() => { syncMeta(); benches(); });
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  // The drawer is a modal dialog: while it is open the page behind it is inert and Tab stays inside the sheet.
  const drawerEl = $('drawer'), appEl = $('app');
  function syncDrawerModal() {
    const wasInert = appEl.inert;
    if (!drawerEl.hidden) { appEl.inert = true; appEl.setAttribute('aria-hidden', 'true'); return; }
    appEl.inert = false; appEl.removeAttribute('aria-hidden');
    // The shell's close() focuses #infoBtn while #app is still inert, so that focus is lost; give it back once #app is live.
    const active = document.activeElement;
    if (wasInert && (!active || active === document.body || drawerEl.contains(active))) $('infoBtn').focus();
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
  syncDrawerModal();
  const DRAWER_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  document.addEventListener('keydown', (ev) => {
    if (drawerEl.hidden || ev.key !== 'Tab' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    // Only what the reader can reach in the active language: links in the hidden .zh or .en block have no client rects.
    const list = [...drawerEl.querySelectorAll(DRAWER_FOCUSABLE)]
      .filter((el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
    if (!list.length) { ev.preventDefault(); $('drawerClose').focus(); return; }
    const first = list[0], last = list[list.length - 1], active = document.activeElement;
    if (ev.shiftKey && (active === first || !drawerEl.contains(active))) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && (active === last || !drawerEl.contains(active))) { ev.preventDefault(); first.focus(); }
  }, true);
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe, cover, start ---------- */
  const stateNow = () => ({ preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing,
    pnpChoice: S.pnp, polyChoice: S.poly, weightChoice: S.wt, orderChoice: S.order, modeChoice: S.mode });
  function activePoints() {
    const T = tableOf(S.pnp), w = T.uniqueTarget, c = cellXY(w), cr = crossState(S.order, S.lam);
    return {
      c1: C1F.slice(), c2: C2F.slice(), c3: C3F.slice(), convexPoint: hullPoint(S.wt, S.lam), convexEnd: hullOf(S.wt).point,
      crossVector: cr.t, crossTarget: cr.A.eNew,
      targetCell: { w, row: Math.floor(w / 8), col: w % 8, centre: [c[0], c[1], 0], top: [c[0], c[1], cellH(0)] },
      thetaPoint: { x: THETA, world: [TX(THETA), COB_Y, TZ(THETA)], root: polyOf(S.poly).root, rootWorld: [TX(polyOf(S.poly).root), 0, 0] }
    };
  }
  window.PNP_CREATION_DEBUG = Object.freeze({
    get state() {
      return JSON.parse(JSON.stringify(Object.assign(stateNow(), {
        activePoints: activePoints(), camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME
      })));
    },
    get snapshot() {
      return JSON.parse(JSON.stringify({ state: stateNow(), hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }, key: $('roKey').textContent,
        readouts: ['roScan', 'roTree', 'roTheta', 'roHull', 'roCross', 'roSynth'].map((id) => $(id).textContent), labels: PLACED }));
    },
    scrambledTableAudit, padeCubicRationalRootAudit, softmaxConvexHullAudit, orthogonalCrossCreationAudit, synthesisAudit,
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      leave();
      if (o.scene != null) setScene(o.scene, true);
      if (o.lens != null) setLens(o.lens, true);
      if (o.pnpChoice != null) setPnp(o.pnpChoice);
      if (o.polyChoice != null) setPoly(o.polyChoice);
      if (o.weightChoice != null) setWt(o.weightChoice);
      if (o.orderChoice != null) setOrder(o.orderChoice);
      if (o.modeChoice != null) setMode(o.modeChoice);
      if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      paint();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle's anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; }
  });
  window.TRV_THUMB = () => { cards.pick('scrambled-np-table-vs-origin-6step-lock'); clock.pause(); clock.set(1); sc.view([VIEWS.pnp[0], VIEWS.pnp[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial('scrambled-np-table-vs-origin-6step-lock'));
  booting = false;
  paint();
})();
