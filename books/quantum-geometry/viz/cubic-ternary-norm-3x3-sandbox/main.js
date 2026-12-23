/* OMEGA//CUBIC-3X3 · 二次度规对比三次体范数 · Quadratic metric against cubic volume norm
   One rail, λ ∈ [0, 1], and one choice per scene drive five scenes drawn as lit solids (kit.solid):
     shell        the octant shells x₁ᵖ + x₂ᵖ + x₃ᵖ = 1 with p = 2 + λ (a transition, MODEL): the violet glass sphere
                  (p = 2) and the cyan Fermat shell (p = 3, cut open along the meridian of the diagonal so that the
                  diagonal stays visible). The amber handle rides the diagonal [1:1:1] from 3x² = 1 (x = 1/√3) to
                  3x³ = 1 (x = 3^(−1/3)). Rational points of the shell, Plato's P = (1/2, 2/3, 5/6) and the secant
                  through P and Q(s) = (1, s, −s), whose third point R(s) is rational (choice: s).
     primes       left, the quadratic sphere x² + y² + z² = N and a ring of eight bars: the 3,840 primitive classes
                  (a, b, c, d) mod 8 sorted by a² + b² + c² − N d² mod 8, scanned as λ runs (the bar of residue 0 is
                  empty for N ≡ 7 mod 8); right, the cubic shell x³ + y³ + z³ = N (normalized by N^(1/3)) with the
                  active N's positive rational witness for N ∈ {1, 7, 31, 37, 47} (choice: N).
     confinement  ℛ₃ = ℚ[x]/(3x³ − 1) ≅ ℚ³ drawn as (c₁, c₂) in the horizontal colour plane and c₀ up the cyan scalar
                  column ℚ · 1. The chosen element grows with λ; x · 3x² = 1 fills the column; three tubes x³ = 1/3
                  turn up from the colour plane and stack to 1 (choice: q, qq, q̄, q q̄, RGB). Beside it the traceless
                  ledgers Q_em = diag(−1/3, −1/3, −1/3, 1, 0) and (−4/7, −4/7, 8/7).
     lorentz      the circulant determinant N₃ = x₁³ + x₂³ + x₃³ − 3x₁x₂x₃, drawn in a rotated orthonormal frame with the
                  diagonal null line x₁ = x₂ = x₃ vertical: its unit level set (a horn of revolution about that line, opening onto
                  the null plane x₁ + x₂ + x₃ = 0, the floor), and at e₁ = (1, 0, 0)
                  the null cone of δt² + δv² − δu² (one sixth of the second directional derivative). The probe
                  δ(λ) = (6λ/5, 8λ/5, 1) crosses the cone at λ = 1/2 (choice: timelike, null, spacelike).
     hyperboloid  the lattice points n₁n₂n₃ ≤ X in log coordinates ln n / ln X (MODEL drawing): violet core [1, m]³,
                  cyan wings, the magenta plane n₁n₂n₃ = Y = X^λ sweeping out; inclusion–exclusion live; beside it the
                  3 × 3 × 3 trilinear kernel 𝒯 whose diagonal sums to 3 (choice: X).
   Every number is computed on the page; rationals are exact (BigInt). Colours come from TRV.palette at every frame:
   cyan, violet, magenta, ink and dim on the stage; amber only for the current choice, the handle and the current λ.
   Read-only probe: window.CUBIC_TERNARY_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI;
  const O3 = [0, 0, 0];
  const SCENES = ['shell', 'primes', 'confinement', 'lorentz', 'hyperboloid'];
  const VIEWS = { shell: [-2.32, 0.42], primes: [-2.28, 0.5], confinement: [-0.62, 0.5], lorentz: [-0.614, 0.3], hyperboloid: [-1.95, 0.38] };
  const SKY = v3.unit([0.35, -0.3, 0.88]);                 // a world-fixed direction that shades the lit bodies
  const SUP = (s) => `<sup>${s}</sup>`, SUB = (s) => `<sub>${s}</sub>`;
  const smooth = (t) => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };
  const OCT_C = v3.unit([1, 1, 1]);

  /* ---------- exact rationals (BigInt) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  function Q(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d === 0n) throw new RangeError('zero denominator');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  /** A rational from '−29/10', '-2', '0.6', 3 or { n, d }. */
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
  const qcube = (a) => qmul(qmul(a, a), a);
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qsign = (a) => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qstr = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`).replace(/-/g, '−');
  const QZ = Q(0), Q1 = Q(1), Q3 = Q(3), QTHIRD = Q(1, 3);
  const qsum = (xs) => xs.reduce((s, x) => qadd(s, x), QZ);
  const n3q = (x) => qsub(qsum(x.map(qcube)), qmul(Q3, qmul(qmul(x[0], x[1]), x[2])));
  const n3f = (x) => x[0] ** 3 + x[1] ** 3 + x[2] ** 3 - 3 * x[0] * x[1] * x[2];
  const icbrt = (X) => { let m = Math.max(0, Math.floor(Math.cbrt(X))); while ((m + 1) ** 3 <= X) m++; while (m ** 3 > X) m--; return m; };

  /* ---------- 1. the Fermat shell: rational points and secants ---------- */
  const UNIT_PTS = [[3, 4, 5, 6], [1, 6, 8, 9], [3, 10, 18, 19], [7, 14, 17, 20]].map(([a, b, c, d]) => {
    const q = [Q(a, d), Q(b, d), Q(c, d)];
    return { q, f: q.map(qnum), text: `(${q.map(qstr).join(', ')})`, sum: qsum(q.map(qcube)) };
  });
  const PLATO = UNIT_PTS[0].q;
  const S_CHOICES = ['-2', '-5/2', '-29/10', '-4'];
  const secantCache = new Map();
  /** The line through P = (1/2, 2/3, 5/6) and Q(s) = (1, s, −s) meets the shell again at R(s) = P + μ(Q − P), μ = A/C. */
  function secantOf(sIn) {
    const s = qparse(sIn), key = qstr(s);
    if (secantCache.has(key)) return secantCache.get(key);
    const A = qsub(qmul(Q(-3, 4), s), Q(9, 4));
    const C = qsub(qsub(qmul(Q(-9, 2), qmul(s, s)), qmul(Q(3, 4), s)), Q(3, 4));
    const mu = qdiv(A, C), Qs = [Q1, s, qsub(QZ, s)];
    const R = PLATO.map((p, i) => qadd(p, qmul(mu, qsub(Qs[i], p))));
    const sum = qsum(R.map(qcube)), qsumQ = qsum(Qs.map(qcube));
    // the cubic along the line: F(P + μ(Q − P)) − 1 = μ(μ − 1)(Cμ − A), checked at μ = 2 and at μ = 1/3
    const along = (m) => qsub(qsum(PLATO.map((p, i) => qcube(qadd(p, qmul(m, qsub(Qs[i], p)))))), Q1);
    const fact = (m) => qmul(qmul(m, qsub(m, Q1)), qsub(qmul(C, m), A));
    const lineOk = qeq(along(Q(2)), fact(Q(2))) && qeq(along(Q(1, 3)), fact(Q(1, 3)));
    const den = R.reduce((l, r) => { const g = bgcd(l, r.d); return l / g * r.d; }, 1n);
    const out = { s: key, A: qstr(A), C: qstr(C), mu: qstr(mu), Q: Qs.map(qstr), R: R.map(qstr), Rf: R.map(qnum), Qf: Qs.map(qnum),
      onShell: qeq(sum, Q1), qOnShell: qeq(qsumQ, Q1), positive: R.every((r) => qsign(r) > 0), lineOk,
      integer: { num: R.map((r) => String(r.n * (den / r.d))), den: String(den) } };
    secantCache.set(key, out);
    return out;
  }
  /** R(s) in floating point for the curve of third points (real s). */
  const secantF = (s) => { const A = -0.75 * s - 2.25, C = -4.5 * s * s - 0.75 * s - 0.75, mu = A / C, q = [1, s, -s], p = PLATO.map(qnum); return p.map((x, i) => x + mu * (q[i] - x)); };
  const NECKLACE = Array.from({ length: 61 }, (_, k) => secantF(-1.5 - 4.5 * k / 60));
  const pnorm = (d, p) => Math.pow(Math.pow(d[0], p) + Math.pow(d[1], p) + Math.pow(d[2], p), 1 / p);
  const octDir = (u, v) => { const th = u * PI / 2, ph = v * PI / 2; return [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)]; };
  const onShell = (d, p) => v3.scale(d, 1 / pnorm(d, p));
  const cubeNormal = (x) => v3.unit([x[0] * x[0], x[1] * x[1], x[2] * x[2]]);
  const detG3 = (x) => 1 - 3 * x * x + 2 * x * x * x;
  const kappa2 = (x) => (3 * x * x - 1) / (1 + x * x) ** 3;     // the second jet coefficient of κ(x) = 1/(1 + x²)
  function shellOf(lam) {
    const p = 2 + lam, t2 = 1 / Math.sqrt(3), t3 = Math.cbrt(1 / 3), tp = Math.pow(3, -1 / p);
    return { p, tp, t2, t3, t1: Math.SQRT1_2, share2: tp * tp, share3: tp * tp * tp, det: detG3(tp), detAt: { half: detG3(0.5), t2: detG3(t2), t3: detG3(t3) },
      jet2: kappa2(tp), jet2At1: kappa2(1), bulge: t3 / t2 };
  }

  /* ---------- 2. three squares against three cubes ---------- */
  const N_CHOICES = [1, 7, 31, 37, 47];
  const WITNESS = { 1: [3, 4, 5, 6], 7: [23, 13, 21, 15], 31: [9, 29, 43, 15], 37: [378, 401, 814, 261], 47: [1, 19, 21, 7] };
  const SQ3 = { 1: [1, 0, 0], 37: [6, 1, 0] };
  const SIGNED47 = [6, 7, -8];
  /** Exact check of p₁³ + p₂³ + p₃³ = N q³ for the page's witness of N. */
  function checkCubeWitness(n) {
    const w = WITNESS[n];
    if (!w) return null;
    const [a, b, c, d] = w.map(BigInt), sum = a ** 3n + b ** 3n + c ** 3n, rhs = BigInt(n) * d ** 3n;
    const coords = [Q(a, d), Q(b, d), Q(c, d)], rat = qsum(coords.map(qcube));
    return { N: n, numerators: [a, b, c].map(String), denominator: String(d), coords: coords.map(qstr), coordsF: coords.map(qnum),
      sumOfCubes: String(sum), target: String(rhs), holds: sum === rhs, rational: qstr(rat), rationalHolds: qeq(rat, Q(n)), positive: coords.every((q) => qsign(q) > 0),
      signed: n === 47 ? { xs: SIGNED47, sum: SIGNED47.reduce((s, x) => s + x ** 3, 0) } : null };
  }
  /** The 3,840 primitive classes (a, b, c, d) mod 8 (not all even), in lexicographic order: the order of the scan. */
  const MOD8 = (() => { const out = []; for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) for (let c = 0; c < 8; c++) for (let d = 0; d < 8; d++) if ((a | b | c | d) & 1) out.push([a, b, c, d]); return out; })();
  const mod8Cache = new Map();
  function mod8Scan(N, k) {
    k = clamp(Math.round(k), 0, MOD8.length);
    const key = `${N}|${k}`;
    if (mod8Cache.has(key)) return mod8Cache.get(key);
    const hist = Array(8).fill(0);
    for (let i = 0; i < k; i++) { const [a, b, c, d] = MOD8[i]; hist[(((a * a + b * b + c * c - N * d * d) % 8) + 8) % 8]++; }
    const out = { N, checked: k, total: MOD8.length, hist, solutions: hist[0] };
    mod8Cache.set(key, out);
    if (mod8Cache.size > 800) mod8Cache.delete(mod8Cache.keys().next().value);
    return out;
  }
  const isTwoSquares = (n) => { for (let a = 0; a * a <= n; a++) { const b = Math.round(Math.sqrt(n - a * a)); if (b * b === n - a * a) return true; } return false; };
  function mod8Certificate(n) {
    const s = mod8Scan(n, MOD8.length), sq = SQ3[n] || null;
    return { N: n, residue: ((n % 8) + 8) % 8, classes: MOD8.length, solutions: s.hist[0], hist: s.hist.slice(), obstructed: s.hist[0] === 0,
      threeSquareWitness: sq, threeSquareHolds: sq ? sq[0] ** 2 + sq[1] ** 2 + sq[2] ** 2 === n : null, twoSquares: isTwoSquares(n),
      rationalThreeSquares: s.hist[0] === 0 ? false : sq ? true : null };
  }

  /* ---------- 3. the cubic field ℛ₃ = ℚ[x]/(3x³ − 1) ---------- */
  const r3add = (u, v) => u.map((a, i) => qadd(a, v[i]));
  /** (a + bx + cx²)(d + ex + fx²) with x³ = 1/3. */
  const r3mul = ([a, b, c], [d, e, f]) => [
    qadd(qmul(a, d), qmul(QTHIRD, qadd(qmul(b, f), qmul(c, e)))),
    qadd(qadd(qmul(a, e), qmul(b, d)), qmul(QTHIRD, qmul(c, f))),
    qadd(qadd(qmul(a, f), qmul(b, e)), qmul(c, d))];
  const r3norm = ([a, b, c]) => qadd(qsub(qcube(a), qmul(qmul(a, b), c)), qadd(qmul(QTHIRD, qcube(b)), qmul(Q(1, 9), qcube(c))));
  function r3inv(u) {
    const [a, b, c] = u, nrm = r3norm(u);
    const num = [qsub(qmul(a, a), qmul(QTHIRD, qmul(b, c))), qadd(qsub(QZ, qmul(a, b)), qmul(QTHIRD, qmul(c, c))), qsub(qmul(b, b), qmul(a, c))];
    return num.map((x) => qdiv(x, nrm));
  }
  const R3_X = [QZ, Q1, QZ];
  const R3_KEYS = ['q', 'qq', 'qbar', 'meson', 'rgb'];
  const QB = '<span class="ovl">q</span>';                  // q̄ with a drawn bar (a combining macron drifts in the data face)
  const R3_NAME = { q: 'q = x', qq: 'qq = x²', qbar: `${QB} = x⁻¹ = 3x²`, meson: `q · ${QB} = 3x³`, rgb: 'x³ + x³ + x³' };
  const r3Cache = new Map();
  function r3Eval(key) {
    if (!R3_KEYS.includes(key)) return null;
    if (r3Cache.has(key)) return r3Cache.get(key);
    const x3 = r3mul(r3mul(R3_X, R3_X), R3_X);
    let c, parts;
    if (key === 'q') { c = R3_X; parts = [R3_X]; }
    else if (key === 'qq') { c = r3mul(R3_X, R3_X); parts = [R3_X, R3_X]; }
    else if (key === 'qbar') { c = r3inv(R3_X); parts = [c]; }
    else if (key === 'meson') { const qb = r3inv(R3_X); c = r3mul(R3_X, qb); parts = [R3_X, qb]; }
    else { c = r3add(r3add(x3, x3), x3); parts = [x3, x3, x3]; }
    const nrm = r3norm(c), observable = qsign(c[1]) === 0 && qsign(c[2]) === 0;
    // the norm is multiplicative: N(uv) = N(u)N(v), checked on the parts of a product
    const prodNorm = key === 'meson' || key === 'qq' ? qeq(nrm, parts.map(r3norm).reduce((s, x) => qmul(s, x), Q1)) : null;
    const out = { key, name: R3_NAME[key], c: c.map(qstr), cf: c.map(qnum), norm: qstr(nrm), normF: qnum(nrm), observable, confined: !observable,
      parts: parts.map((p) => p.map(qstr)), partNorms: parts.map((p) => qstr(r3norm(p))), x3: x3.map(qstr), normMultiplicative: prodNorm };
    r3Cache.set(key, out);
    return out;
  }
  const QEM = [Q(-1, 3), Q(-1, 3), Q(-1, 3), Q1, QZ];
  const QUAD = [Q(-4, 7), Q(-4, 7), Q(8, 7)];

  /* ---------- 4. the circulant determinant and its Hessian cone ---------- */
  /** δ = (δt, δu + δv, δu − δv) at e₁: N₃(e₁ + εδ) = 1 + 3δt ε + 3(δt² + δv² − δu²) ε² + N₃(δ) ε³. */
  function hessianProbe(dt, du, dv) {
    const t = qparse(dt), u = qparse(du), v = qparse(dv);
    const form = qsub(qadd(qmul(t, t), qmul(v, v)), qmul(u, u)), sg = qsign(form);
    const d = [t, qadd(u, v), qsub(u, v)];
    const c1 = qmul(Q3, t), c2 = qmul(Q3, qsub(qmul(t, t), qmul(d[1], d[2]))), c3 = n3q(d);
    return { dt: qstr(t), du: qstr(u), dv: qstr(v), delta: d.map(qstr), Q: qstr(form), QF: qnum(form), sign: sg, kind: sg < 0 ? 'timelike' : sg === 0 ? 'null' : 'spacelike',
      jet: ['1', qstr(c1), qstr(c2), qstr(c3)], secondIsThreeQ: qeq(c2, qmul(Q3, form)) };
  }
  /** Eigenvalues of a symmetric matrix (cyclic Jacobi), ascending. */
  function eigSym(Min) {
    const n = Min.length, A = Min.map((r) => r.slice());
    for (let sweep = 0; sweep < 60; sweep++) {
      let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2;
      if (off < 1e-26) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const a = A[k][p], b = A[k][q]; A[k][p] = c * a - s * b; A[k][q] = s * a + c * b; }
        for (let k = 0; k < n; k++) { const a = A[p][k], b = A[q][k]; A[p][k] = c * a - s * b; A[q][k] = s * a + c * b; }
      }
    }
    return A.map((r, i) => r[i]).sort((a, b) => a - b);
  }
  /** The Hessian of N₃ at x (exact integers for integer x). */
  const hessN3 = (x) => [[6 * x[0], -3 * x[2], -3 * x[1]], [-3 * x[2], 6 * x[1], -3 * x[0]], [-3 * x[1], -3 * x[0], 6 * x[2]]];
  const CONE = (() => {
    const H = hessN3([1, 0, 0]), H3 = H.map((r) => r.map((x) => x / 3)), eig = eigSym(H3);
    // the factorization N₃ = ½(x₁ + x₂ + x₃)[(x₁ − x₂)² + (x₂ − x₃)² + (x₃ − x₁)²] on rational samples
    const samples = [['2/3', '-1/2', '5/4'], ['3', '1', '-7/3'], ['1/5', '1/5', '1/5'], ['4', '-1', '-3']].map((r) => r.map(qparse));
    const factor = samples.every((x) => qeq(n3q(x), qmul(Q(1, 2), qmul(qsum(x), qsum([qsub(x[0], x[1]), qsub(x[1], x[2]), qsub(x[2], x[0])].map((y) => qmul(y, y)))))));
    const zeros = { ray: qstr(n3q([Q(5, 7), Q(5, 7), Q(5, 7)])), plane: qstr(n3q([Q(2), Q(-3, 4), Q(-5, 4)])) };
    // the Freudenthal cubic I₃(A, B, C) = det A + det B + det C − tr(ABC) on rational 3 × 3 matrices: scalar matrices give
    // N₃, a general sample is cubic-homogeneous and cyclic
    const det3 = (M) => qsub(qadd(qadd(qmul(M[0][0], qsub(qmul(M[1][1], M[2][2]), qmul(M[1][2], M[2][1]))), qmul(M[0][2], qsub(qmul(M[1][0], M[2][1]), qmul(M[1][1], M[2][0])))), QZ), qmul(M[0][1], qsub(qmul(M[1][0], M[2][2]), qmul(M[1][2], M[2][0]))));
    const mm = (A, B) => A.map((r) => B[0].map((_, j) => qsum(r.map((x, k) => qmul(x, B[k][j])))));
    const tr = (M) => qadd(qadd(M[0][0], M[1][1]), M[2][2]);
    const I3 = (A, B, C) => qsub(qadd(qadd(det3(A), det3(B)), det3(C)), tr(mm(mm(A, B), C)));
    const sm = (k, M) => M.map((r) => r.map((x) => qmul(k, x)));
    const scal = (x) => [[x, QZ, QZ], [QZ, x, QZ], [QZ, QZ, x]];
    const xs = samples[0];
    const scalar = qeq(I3(scal(xs[0]), scal(xs[1]), scal(xs[2])), n3q(xs));
    const M = (rows) => rows.map((r) => r.map(qparse));
    const A = M([['1', '2', '0'], ['-1', '1/2', '3'], ['0', '1', '-2']]), B = M([['2', '0', '1'], ['1', '1', '0'], ['-1/3', '2', '1']]), Cm = M([['0', '1', '1'], ['3', '-1', '0'], ['1', '1/4', '2']]);
    const z = Q(3, 2);
    const homog = qeq(I3(sm(z, A), sm(z, B), sm(z, Cm)), qmul(qcube(z), I3(A, B, Cm)));
    const cyclic = qeq(I3(B, Cm, A), I3(A, B, Cm));
    return { H, H3, eig, factor, zeros, freudenthal: { scalar, homog, cyclic, value: qstr(I3(A, B, Cm)) } };
  })();
  const PROBE_DIR = [Q(3, 5), Q(4, 5)];                       // the Pythagorean direction (3/5, 4/5) of the probe
  const PROBE_AT = { time: 0.25, null: 0.5, space: 1 };
  const lamSnap = (l) => Math.round(clamp(l, 0, 1) * 100) / 100;
  /** The live λ shared by the rail label and the progress field: the Lorentz probe moves in rational hundredths. */
  const lamLive = (t) => S.scene === 'lorentz' ? lamSnap(t) : clamp(t, 0, 1);
  /** λ as text: the other scenes show an off-hundredth λ to 3 places. */
  const lamText = (t) => {
    const v = lamLive(t);
    return S.scene !== 'lorentz' && Math.abs(v - lamSnap(v)) > 1e-6 ? fix(v, 3) : fix(lamSnap(v), 2);
  };
  const tauText = (t) => `λ ${lamText(t)} <small>/ 1</small>`;
  /** The probe at λ: δ = (2λ · 3/5, 1, 2λ · 4/5) as (δt, δu, δv), λ taken to hundredths so that δ is rational. */
  function probeOf(lam) {
    const lq = Q(Math.round(clamp(lam, 0, 1) * 100), 100), r = qmul(Q(2), lq);
    const dt = qmul(r, PROBE_DIR[0]), dv = qmul(r, PROBE_DIR[1]), du = Q1;
    return Object.assign(hessianProbe(dt, du, dv), { lambda: qstr(lq), lamF: qnum(lq), f: [qnum(dt), qnum(du), qnum(dv)] });
  }
  const probeKeyOf = (pr) => (pr.sign < 0 ? 'time' : pr.sign === 0 ? 'null' : 'space');

  /* ---------- 5. the ternary hyperboloid and the trilinear kernel ---------- */
  const X_CHOICES = [8, 27, 64, 125];
  const D2 = (Y) => { let s = 0; for (let a = 1; a <= Y; a++) s += Math.floor(Y / a); return s; };
  const hyperCache = new Map();
  /** Σ_{n ≤ X} d₃(n) by direct enumeration and by the hyperbola identity with m = ⌊X^(1/3)⌋. */
  function hyperboloidD3(X) {
    X = Math.max(0, Math.floor(X));
    if (hyperCache.has(X)) return hyperCache.get(X);
    const m = icbrt(X);
    let direct = 0; const exact = [0, 0, 0, 0];
    for (let a = 1; a <= X; a++) for (let b = 1; a * b <= X; b++) for (let c = 1; a * b * c <= X; c++) { direct++; exact[(a <= m) + (b <= m) + (c <= m)]++; }
    let single = 0, pair = 0;
    for (let a = 1; a <= m; a++) { single += D2(Math.floor(X / a)); for (let b = 1; b <= m; b++) pair += Math.floor(X / (a * b)); }
    const triple = m ** 3, formula = 3 * single - 3 * pair + triple;
    const out = { X, m, direct, single, pair, triple, formula, holds: formula === direct, exact, balance2: Math.sqrt(X), balance3: Math.cbrt(X) };
    hyperCache.set(X, out);
    return out;
  }
  const latticeCache = new Map();
  /** The lattice points n₁n₂n₃ ≤ X sorted by their product, with their multiplicity k = #{i : n_i ≤ m}. */
  function latticeOf(X) {
    if (latticeCache.has(X)) return latticeCache.get(X);
    const m = icbrt(X), pts = [];
    for (let a = 1; a <= X; a++) for (let b = 1; a * b <= X; b++) for (let c = 1; a * b * c <= X; c++) pts.push({ n: [a, b, c], prod: a * b * c, k: (a <= m) + (b <= m) + (c <= m) });
    pts.sort((p, q) => p.prod - q.prod);
    const out = { X, m, pts, lnX: Math.log(X) };
    latticeCache.set(X, out);
    return out;
  }
  /** 𝒯_ijk = Σ_m Q_im K_jm V_km with Q = K = V = W, whose three columns are rational points of the shell. */
  const TRI = (() => {
    const cols = UNIT_PTS.slice(0, 3).map((p) => p.q);            // column m = (W_0m, W_1m, W_2m)
    const W = (i, m) => cols[m][i];
    const T = [0, 1, 2].map((i) => [0, 1, 2].map((j) => [0, 1, 2].map((k) => qsum([0, 1, 2].map((m) => qmul(qmul(W(i, m), W(j, m)), W(k, m)))))));
    const diag = [0, 1, 2].map((i) => T[i][i][i]), diagSum = qsum(diag);
    const total = qsum(T.flat(2));
    const sym = [0, 1, 2].every((i) => [0, 1, 2].every((j) => [0, 1, 2].every((k) => qeq(T[i][j][k], T[j][k][i]) && qeq(T[i][j][k], T[j][i][k]))));
    const Tf = T.map((a) => a.map((b) => b.map(qnum))), max = Math.max(...Tf.flat(2));
    return { cols: cols.map((c) => c.map(qstr)), T: T.map((a) => a.map((b) => b.map(qstr))), Tf, max, diag: diag.map(qstr), diagSum: qstr(diagSum), normalized: qstr(qdiv(diagSum, Q3)), total: qstr(total), symmetric: sym,
      columnCubes: cols.map((c) => qstr(qsum(c.map(qcube)))) };
  })();
  const trilinearSample = () => JSON.parse(JSON.stringify(TRI));

  /* ---------- state ---------- */
  const S = { scene: 'shell', lens: 'math', lam: 1, s: '-2', N: 31, r3: 'rgb', probe: 'null', X: 64 };
  function model() {
    const H = hyperboloidD3(S.X), Y = Math.pow(S.X, S.lam), Yi = Math.max(1, Math.floor(Y + 1e-9));
    return { lam: S.lam, sh: shellOf(S.lam), sec: secantOf(S.s), cw: checkCubeWitness(S.N), m8: mod8Scan(S.N, S.lam * MOD8.length), cert: mod8Certificate(S.N),
      r3: r3Eval(S.r3), pr: probeOf(S.lam), H, Y, Yi, Hy: hyperboloidD3(Yi), lat: latticeOf(S.X) };
  }

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probe = document.createElement('div'); probe.hidden = true; probe.style.position = 'absolute'; tagBox.appendChild(probe);
  const options = { canvas: $('cv'), yaw: VIEWS.shell[0], pitch: VIEWS.shell[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  let LB = [], OBST = [], BOUNDS = null, PLACED = [], FIXED = [];
  const meets = (a, b, m) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;
  /** A group of labels pinned at their world points: all of them or none (dropped when one leaves the stage or meets
      another box); pinned boxes are obstacles for the labels placed later. Returns whether the group was placed. */
  function pinGroup(items) {
    if (TRV.thumbMode) return false;
    const boxes = items.map((it) => {
      const q = sc.p(it.p), [w, h] = sizeOf(it.html, it.cls), x = it.align === 'right' ? q[0] - w / 2 - 3 : it.align === 'left' ? q[0] + w / 2 + 3 : q[0];
      return { it, c: [x, q[1]], b: { x: x - w / 2, y: q[1] - h / 2, w, h } };
    });
    const inside = (b) => b.x >= BOUNDS.x && b.y >= BOUNDS.y && b.x + b.w <= BOUNDS.x + BOUNDS.w && b.y + b.h <= BOUNDS.y + BOUNDS.h;
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i].b;
      if (!b.w || !inside(b) || FIXED.some((f) => meets(f, b, 1)) || OBST.some((o) => meets(o, b, 1))) return false;
      for (let j = 0; j < i; j++) if (meets(boxes[j].b, b, 1)) return false;
    }
    boxes.forEach(({ it, c, b }) => { sc.tag(it.key, c, it.html, it.cls, { screen: true }); FIXED.push(b); });
    return true;
  }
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
  const viewAxes = (view) => ({ R: inView(view, 1, 0, 0), U: inView(view, 0, 1, 0), D: inView(view, 0, 0, 1) });
  const groundAxes = (view) => { const cy = Math.cos(view[0]), sy = Math.sin(view[0]); return { Rh: [cy, -sy, 0], Fh: [sy, cy, 0] }; };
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
  /** A box on the horizontal unit axes a, b about c (half-widths ha, hb) from height z0 to z1. */
  function pushOBox(m, c, a, b, ha, hb, z0, z1) {
    const q = (sa, sb, z) => [c[0] + sa * ha * a[0] + sb * hb * b[0], c[1] + sa * ha * a[1] + sb * hb * b[1], z];
    const bse = m.vertices.length;
    m.vertices.push(q(-1, -1, z0), q(1, -1, z0), q(1, 1, z0), q(-1, 1, z0), q(-1, -1, z1), q(1, -1, z1), q(1, 1, z1), q(-1, 1, z1));
    m.faces.push([bse, bse + 3, bse + 2, bse + 1], [bse + 4, bse + 5, bse + 6, bse + 7], [bse, bse + 1, bse + 5, bse + 4], [bse + 1, bse + 2, bse + 6, bse + 5], [bse + 2, bse + 3, bse + 7, bse + 6], [bse + 3, bse, bse + 4, bse + 7]);
  }
  const mesh = () => ({ vertices: [], faces: [] });

  /* scene layouts: where each exhibit stands (independent of λ, so the frame holds while the rail plays) */
  const PRIME_PLACE = (() => {
    const q = inView(VIEWS.primes, -1.18, 0.32, 0), c = inView(VIEWS.primes, 1.18, 0.32, 0), { Rh, Fh } = groundAxes(VIEWS.primes);
    const quad = v3.sub(q, v3.scale(OCT_C, 0.55)), cube = v3.sub(c, v3.scale(OCT_C, 0.62));
    const r = v3.add(v3.add(quad, [0.45, 0.45, 0]), v3.add(v3.scale(Fh, -1.45), v3.scale(Rh, -0.2)));
    return { quad, cube, ring: [r[0], r[1], quad[2] - 0.02], ringR: 0.42, handleR: 0.64 };
  })();
  const CF = { axisH: 1.38, ledger: 0.55 };
  const discR = (key) => (key === 'qbar' || key === 'meson' ? 3.35 : key === 'rgb' ? 1.15 : 1.35);
  function ledgerPlaces(key) {
    const { Rh, Fh } = groundAxes(VIEWS.confinement), R0 = discR(key) + 0.5;
    return { qem: v3.add(v3.scale(Fh, -R0), v3.scale(Rh, -0.62)), quad: v3.add(v3.scale(Fh, -R0), v3.scale(Rh, 0.78)), Rh, Fh };
  }
  // the Lorentz scene, drawn in the orthonormal frame WX = (2, −1, −1)/√6, WY = (0, 1, −1)/√2, WZ = (1, 1, 1)/√3 (a rotation:
  // the diagonal null line x₁ = x₂ = x₃ stands vertical and the null plane x₁ + x₂ + x₃ = 0 is the floor). The horn N₃ = 1 is the
  // surface of revolution z ρ² = 2/(3√3) about the vertical axis, cut into a far half (opaque) and a near half (glass).
  const WX = v3.unit([2, -1, -1]), WY = v3.unit([0, 1, -1]), WZ = OCT_C;
  const toW = (x) => [v3.dot(x, WX), v3.dot(x, WY), v3.dot(x, WZ)];
  const HORN = (() => {
    const D = inView(VIEWS.lorentz, 0, 0, 1), f = v3.unit([D[0], D[1], 0]);
    return { front: f, side: [-f[1], f[0], 0], s0: 0.3, s1: 1.35 };
  })();
  const hornAt = (s, ph) => { const rho = Math.sqrt(2 / (3 * Math.sqrt(3) * s)); return v3.add([0, 0, s], v3.add(v3.scale(HORN.front, rho * Math.cos(ph)), v3.scale(HORN.side, rho * Math.sin(ph)))); };
  const E1 = [1, 0, 0], EV = [0, 1, -1], EU = [0, 1, 1], KC = 0.5, E1W = toW(E1);
  const coneMap = (dt, dv, du) => toW(v3.add(E1, v3.scale(v3.add(v3.add(v3.scale(E1, dt), v3.scale(EV, dv)), v3.scale(EU, du)), KC)));
  const probeTip = (lam) => { const r = 2 * lamSnap(lam); return coneMap(0.6 * r, 0.8 * r, 1); };
  // the hyperboloid: normalized log coordinates ln n / ln X scaled by HS
  const HS = 1.6;
  const TB = (() => { const c = v3.scale([0.42, 0.42, 0.42], HS), { R, U } = viewAxes(VIEWS.hyperboloid); return v3.add(c, v3.add(v3.scale(R, 1.75), v3.scale(U, 0.15))); })();
  const TB_CELL = 0.17;

  const SPHERE_DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat(
    [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]].map((v) => v3.unit(v)));
  const ballPts = (c, r) => SPHERE_DIRS.map((d) => v3.add(c, v3.scale(d, r)));
  const FIT = {
    shell: () => [O3, [1.45, 0, 0], [0, 1.45, 0], [0, 0, 1.45], [1.05, 1.05, 0], [0.75, 0.75, 0.75], [0.2, 0.2, 1.25]],
    primes: () => { const { quad, cube, ring, ringR } = PRIME_PLACE; return [...ballPts(v3.add(quad, v3.scale(OCT_C, 0.55)), 0.75), ...ballPts(v3.add(cube, v3.scale(OCT_C, 0.62)), 0.8), ...ballPts(ring, ringR + 0.28), v3.add(ring, [0, 0, 0.5])]; },
    confinement: () => { const R = discR(S.r3), lp = ledgerPlaces(S.r3); return [...Array.from({ length: 8 }, (_, k) => [R * Math.cos(k * PI / 4), R * Math.sin(k * PI / 4), 0]), [0, 0, CF.axisH + 0.12], ...[lp.qem, lp.quad].flatMap((c) => ballPts(c, 0.62))]; },
    lorentz: () => [...ballPts(O3, 1.25), hornAt(HORN.s1, 0), hornAt(HORN.s1, PI), [0, 0, 1.6], probeTip(1), coneMap(0, 0, 1.05), coneMap(0, 0, -1.05), coneMap(1, 0, 1), coneMap(-1, 0, -1)],
    hyperboloid: () => [O3, [HS, 0, 0], [0, HS, 0], [0, 0, HS], ...ballPts(TB, 0.42)]
  };
  const fitCache = new Map();
  const fitPts = () => { const k = `${S.scene}|${S.scene === 'confinement' ? S.r3 : ''}`; if (!fitCache.has(k)) fitCache.set(k, FIT[S.scene]()); return fitCache.get(k); };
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
  let LAST_PRIME_WITNESS_KEYS = [];                          // Card 2 witness beads drawn in the latest frame (empty off the primes scene)
  function drawStage(Mx) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight, thumb = TRV.thumbMode;
    const huds = thumb ? [] : hudBoxes();
    const area = thumb ? { x: 24, y: 24, w: W - 48, h: H - 48 } : safeRect(W, H, huds);
    if (!dragging || !FITTED) { FITTED = { area }; fitTo(area, W, H); }
    OBST = huds.slice(); BOUNDS = { x: 6, y: 6, w: W - 12, h: H - 12 }; LB = []; FIXED = [];
    const tags = [];
    const at = (p, html, cls, pri, dir, near) => { if (!thumb) tags.push({ p, html, cls, pri, dir, near }); };
    LAST_PRIME_WITNESS_KEYS = [];
    sc.begin();
    const anchor = S.scene === 'shell' ? drawShell(Mx, at) : S.scene === 'primes' ? drawPrimes(Mx, at) : S.scene === 'confinement' ? drawConfinement(Mx, at) : S.scene === 'lorentz' ? drawLorentz(Mx, at) : drawHyper(Mx, at);
    sc.end();
    const hq = anchor && !thumb ? sc.p(anchor) : null;
    if (hq) OBST.push({ x: hq[0] - 18, y: hq[1] - 18, w: 36, h: 36 });
    OBST.push(...FIXED);
    placeHandle(hq);
    if (!thumb) {
      const cen = sc.p(sceneCentre());
      tags.forEach((t, k) => {
        const q = sc.p(t.p), dir = t.dir ? [t.dir[0], t.dir[1]] : [q[0] - cen[0] || 0.01, q[1] - cen[1] || -1];
        LB.push({ key: `t${k}`, q, html: t.html, cls: t.cls, pri: t.pri || 0, dir, r: 10, near: !!t.near });
      });
      placeLabels();
    }
    FRAME = { W, H, area: FITTED.area, handle: hq ? { x: hq[0], y: hq[1] } : null, unit: sc.unit, cx: sc.cx, cy: sc.cy };
  }

  /* -- scene 1: the sphere and the Fermat shell -- */
  const GAP = 0.075;                                     // half-width (in v) of the cut along the meridian of the diagonal
  function drawShell(Mx, at) {
    const { sh, sec } = Mx, p = sh.p, phys = S.lens === 'phys', lam = S.lam, diag = (t) => [t, t, t];
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => { sc.arrow(O3, v3.scale(e, 1.42), { color: P.dim, width: 1.5, headSize: 9 }); at(v3.scale(e, 1.47), `x${SUB(i + 1)}`, 'raw c-dm', 3, null); });
    // the floor z = 0: the planar circle (2x² = 1 on its diagonal) and the planar cubic x³ + y³ = 1
    const arc = (q) => Array.from({ length: 49 }, (_, k) => { const ph = PI / 2 * k / 48; return onShell([Math.cos(ph), Math.sin(ph), 0], q); });
    sc.line(arc(2), { color: P.violet, width: 1.6, alpha: 0.9 });
    sc.line(arc(3), { color: P.cyan, width: 1.4, alpha: 0.85, dash: [5, 3] });
    sc.ring([sh.t1, sh.t1, 0], { color: P.violet, r: 6, normal: [0, 0, 1] });
    at([sh.t1, sh.t1, 0], phys ? L('平面：x² = 1/2', 'plane: x² = 1/2') : '2x² = 1', 'raw c-vi backed small', 5, [1, 0.6]);
    // the sphere: violet glass; the shell of exponent p: cyan, cut along the meridian of the diagonal
    sc.surface('sh-sphere', (u, v) => v3.scale(octDir(u, v), 0.996), { u: [0, 1], v: [0, 1], nu: 22, nv: 22, color: P.violet, alpha: 0.3, pick: false });
    const shellAt = (u, v) => onShell(octDir(u, v), p);
    const sopt = { u: [0, 1], nu: 30, nv: 14, value: (u, v) => v3.dot(octDir(u, v), SKY), colors: [P.dim, P.cyan], range: [-0.15, 1], grid: { every: [5, 7], color: P.ink, alpha: 0.14 }, pick: false };
    sc.surface('sh-a', shellAt, Object.assign({}, sopt, { v: [0, 0.5 - GAP] }));
    sc.surface('sh-b', shellAt, Object.assign({}, sopt, { v: [0.5 + GAP, 1] }));
    // the diagonal [1:1:1] and its two crossings
    sc.line([O3, diag(0.9)], { color: P.ink, width: 1.3, dash: [5, 4], alpha: 0.85 });
    sc.ring(diag(sh.t2), { color: P.violet, r: 7, normal: OCT_C });
    sc.ring(diag(sh.t3), { color: P.cyan, r: 7, normal: OCT_C });
    at(diag(sh.t2), phys ? L(`带宽份额 x² = 1/3`, 'bandwidth share x² = 1/3') : `3x² = 1 · x = ${fix(sh.t2, 4)}`, 'raw c-vi backed', 9, [-1, 0.25]);
    at(diag(sh.t3), phys ? L(`体积份额 x³ = 1/3`, 'volume share x³ = 1/3') : `3x³ = 1 · x = ${fix(sh.t3, 4)}`, 'raw c-cy backed', 9, [1, -0.5]);
    // rational points of the Fermat shell (they sit on the shell of p = 3), the curve of third points R(s) and the secant
    const fade = 0.35 + 0.65 * lam, lift = (x, h) => v3.add(x, v3.scale(cubeNormal(x), h));
    UNIT_PTS.forEach((w, k) => sc.bead(w.f, { key: `up-${k}`, color: k === 0 ? P.violet : P.cyan, r: k === 0 ? 5 : 4, alpha: fade }));
    sc.line(NECKLACE.map((x) => lift(x, 0.006)), { color: P.cyan, width: 1.3, alpha: 0.55 * fade, dash: [3, 3] });
    S_CHOICES.forEach((s) => { if (s !== S.s) sc.bead(secantOf(s).Rf, { key: `rs-${s}`, color: P.cyan, r: 3.2, alpha: 0.75 * fade }); });
    const Pf = UNIT_PTS[0].f, Rf = sec.Rf, dir = v3.unit(v3.sub(sec.Qf, Pf));
    let tEnd = 0; for (let t = 0; t < 1.2; t += 0.01) { const q = v3.add(Pf, v3.scale(dir, t)); if (q.some((x) => x < -0.06 || x > 1.4)) break; tEnd = t; }
    const from = v3.add(Pf, v3.scale(dir, -0.28)), to = v3.add(Pf, v3.scale(dir, tEnd));
    sc.line([from, to], { color: P.ink, width: 1.3, dash: [4, 3], alpha: 0.85 * fade });
    if (tEnd > 0.12) sc.arrow(v3.add(Pf, v3.scale(dir, tEnd - 0.1)), to, { color: P.ink, width: 1.3, headSize: 8, alpha: 0.85 * fade });
    sc.bead(Rf, { key: 'rs-now', color: P.cyan, r: 4.6, alpha: fade });
    sc.ring(Rf, { color: P.amber, r: 8, normal: cubeNormal(Rf) });
    at(Pf, phys ? L('柏拉图 P', "Plato's P") : 'P = (1/2, 2/3, 5/6)', 'raw c-vi backed small', 7, [-0.6, -1]);
    at(Rf, `R(${sec.s}) = (${sec.R.join(', ')})`, 'raw c-cy backed small', 8, [0.7, -1]);
    if (tEnd > 0.12) at(to, `→ Q(s) = (1, s, −s)`, 'raw c-ik small', 4, null);
    return diag(sh.tp);
  }
  const shellAnchor = (lam) => { const t = Math.pow(3, -1 / (2 + lam)); return [t, t, t]; };

  /* -- scene 2: three squares against three cubes -- */
  /** The residue-0 slot: 'hit' once a class solves, 'obstructed' for N ≡ 7 (mod 8), 'pending' before the first hit. */
  const r0State = (Mx) => Mx.m8.hist[0] > 0 ? 'hit' : (Mx.cert.obstructed ? 'obstructed' : 'pending');
  function drawPrimes(Mx, at) {
    const { quad, cube, ring, ringR } = PRIME_PLACE, phys = S.lens === 'phys', N = S.N, m8 = Mx.m8, cert = Mx.cert, cw = Mx.cw;
    const axes = (o, s) => [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e) => sc.line([o, v3.add(o, v3.scale(e, s))], { color: P.dim, width: 1.2, alpha: 0.8 }));
    // left: the quadratic sphere x² + y² + z² = N (normalized)
    axes(quad, 1.22);
    sc.surface('pq-sphere', (u, v) => v3.add(quad, octDir(u, v)), { u: [0, 1], v: [0, 1], nu: 22, nv: 22, value: (u, v) => v3.dot(octDir(u, v), SKY), colors: [P.dim, P.violet], range: [-0.15, 1], grid: { every: [5, 5], color: P.ink, alpha: 0.13 }, pick: false });
    const qTop = v3.add(quad, v3.scale(OCT_C, 1.0));
    at(v3.add(quad, [0.2, 0.2, 1.18]), `x² + y² + z² = ${N}`, 'raw c-vi backed', 10, [0, -1]);
    if (SQ3[N]) {
      const w = SQ3[N], k = Math.sqrt(N), pt = v3.add(quad, w.map((c) => c / k));
      sc.bead(pt, { key: 'pq-w', color: P.cyan, r: 5 });
      at(pt, N === 1 ? '1² + 0² + 0² = 1' : '6² + 1² + 0² = 37', 'raw c-cy backed small', 9, [0.8, 0.5]);
    } else if (m8.checked === m8.total) at(qTop, phys ? L('素数缺口：球面上没有有理点', 'prime gap: no rational point on the sphere') : L(`ℚ³ 中无解 · 0 / 3,840`, `no point in ℚ³ · 0 / 3,840`), 'raw c-mg backed', 9, [-0.4, 1]);
    // the ring of residues mod 8: one bar per residue r of a² + b² + c² − N d²
    const groups = { cy: mesh(), vi: mesh() }, hb = 0.075;
    const slot = (r) => { const a = -PI / 2 + 2 * PI * r / 8; return v3.add(ring, [ringR * Math.cos(a), ringR * Math.sin(a), 0]); };
    for (let r = 0; r < 8; r++) {
      if (m8.hist[r] > 0) {
        const h = Math.max(0.012, 0.45 * m8.hist[r] / 768), c = slot(r);
        pushBox(r === 0 ? groups.cy : groups.vi, c[0] - hb, c[0] + hb, c[1] - hb, c[1] + hb, ring[2], ring[2] + h);
      }
    }
    sc.surface('pq-plate', (u, v) => v3.add(ring, [(ringR + 0.2) * u * Math.cos(2 * PI * v), (ringR + 0.2) * u * Math.sin(2 * PI * v), -0.006]),
      { u: [0, 1], v: [0, 1], nu: 4, nv: 40, value: (u, v) => u * Math.cos(2 * PI * v - 0.8), colors: [P.faint, P.dim], range: [-1, 1], grid: { every: [2, 5], color: P.ink, alpha: 0.12 }, pick: false });
    if (groups.cy.faces.length) sc.poly('pq-bars-cy', groups.cy, { color: P.cyan, edges: P.ink });
    if (groups.vi.faces.length) sc.poly('pq-bars-vi', groups.vi, { color: P.violet, edges: P.ink });
    const s0 = slot(0), st0 = r0State(Mx);
    if (st0 !== 'hit') {
      const framePts = [[s0[0] - hb, s0[1] - hb, ring[2] + 0.004], [s0[0] + hb, s0[1] - hb, ring[2] + 0.004], [s0[0] + hb, s0[1] + hb, ring[2] + 0.004], [s0[0] - hb, s0[1] + hb, ring[2] + 0.004]];
      sc.line(framePts, st0 === 'obstructed' ? { color: P.magenta, width: 2, close: true } : { color: P.ink, alpha: 0.55, width: 1.8, close: true });
    }
    at(s0, st0 === 'pending' ? `r = 0 · 0 (${L('待扫', 'pending')})` : `r = 0 · ${m8.hist[0]}`, `raw ${st0 === 'hit' ? 'c-cy' : st0 === 'obstructed' ? 'c-mg' : 'c-ik'} backed small`, 8, [0, 1]);
    at(v3.add(ring, [0, 0, 0.52]), `${m8.checked} / ${m8.total}`, 'raw c-ik small', 6, [0, -1]);
    // right: the cubic shell x³ + y³ + z³ = N, normalized by N^(1/3); only the active N's exact positive rational witness sits on it
    // (another target's witness rescaled to this N would have irrational coordinates, so it is not drawn)
    axes(cube, 1.38);
    sc.surface('pc-shell', (u, v) => v3.add(cube, onShell(octDir(u, v), 3)), { u: [0, 1], v: [0, 1], nu: 26, nv: 26, value: (u, v) => v3.dot(octDir(u, v), SKY), colors: [P.dim, P.cyan], range: [-0.15, 1], grid: { every: [5, 5], color: P.ink, alpha: 0.13 }, pick: false });
    at(v3.add(cube, [0.25, 0.25, 1.34]), `x³ + y³ + z³ = ${N}`, 'raw c-cy backed', 10, [0, -1]);
    {
      const k = Math.cbrt(N), x = cw.coordsF.map((c) => c / k), nrm = cubeNormal(x), pt = v3.add(cube, x), key = `pc-${N}`;
      sc.bead(pt, { key, color: P.cyan, r: 5.4, alpha: 1 });
      sc.ring(pt, { color: P.amber, r: 9, normal: nrm });
      at(pt, `${cw.numerators.map((a) => `${a}³`).join(' + ')} = ${N} · ${cw.denominator}³`, 'raw c-cy backed small', 9, [0.6, 1]);
      LAST_PRIME_WITNESS_KEYS.push(key);
    }
    if (Mx.cert.obstructed) {
      if (phys) at(v3.add(cube, v3.scale(OCT_C, 0.4)), L('8b + 7 缺口在三次壳上补上', '8b + 7 gap heals on the cubic shell'), 'raw c-cy backed small', 6, [-1, 0]);
    } else if (N === 37) {
      at(v3.add(cube, v3.scale(OCT_C, 0.4)), phys ? L('37 ≡ 5 (mod 8)：仅 L = 4 有限层缺口，球面已有 6² + 1² + 0²', '37 ≡ 5 (mod 8): finite L = 4 gap only; sphere already has 6² + 1² + 0²') : L('37 ≡ 5 (mod 8)：球面 6² + 1² + 0² 与三立方皆有解', '37 ≡ 5 (mod 8): sphere 6² + 1² + 0² and three-cubes both solve'), 'raw c-cy backed small', 6, [-1, 0]);
    } else {
      at(v3.add(cube, v3.scale(OCT_C, 0.4)), phys ? L('N = 1：球面 1² + 0² + 0² 与三次壳皆有有理点', 'N = 1: rational points on both sphere 1² + 0² + 0² and cubic shell') : L('1 ≡ 1 (mod 8)：球面 1² + 0² + 0² 与三立方皆有解', '1 ≡ 1 (mod 8): sphere 1² + 0² + 0² and three-cubes both solve'), 'raw c-cy backed small', 6, [-1, 0]);
    }
    return primesAnchor(S.lam);
  }
  const primesAnchor = (lam) => { const { ring, handleR } = PRIME_PLACE, s = clamp(Math.round(lam * MOD8.length), 0, MOD8.length) / MOD8.length, a = PI / 2 + 1.8 * PI * s; return v3.add(ring, [handleR * Math.cos(a), handleR * Math.sin(a), 0]); };

  /* -- scene 3: the cubic field ℚ[x]/(3x³ − 1) -- */
  const R3W = (c) => [c[1], c[2], c[0]];                     // world: x = c₁, y = c₂, z = c₀
  const RGB_DIRS = [0, 1, 2].map((i) => { const a = PI / 2 + 2 * PI * i / 3; return [Math.cos(a), Math.sin(a), 0]; });
  function rgbTube(i, lam) {
    const t = smooth(lam), base = [0, 0, i / 3 * t], dir = v3.unit(v3.add(v3.scale(RGB_DIRS[i], Math.cos(t * PI / 2)), [0, 0, Math.sin(t * PI / 2)]));
    const off = v3.scale(RGB_DIRS[i], 0.05 * (1 - t));
    return [v3.add(base, off), v3.add(v3.add(base, off), v3.scale(dir, 1 / 3))];
  }
  function confAnchor(lam) {
    const key = S.r3, ev = r3Eval(key);
    if (key === 'rgb') return rgbTube(2, lam)[1];
    if (key === 'meson') return [0, 0, smooth(lam)];
    return v3.scale(R3W(ev.cf), smooth(lam));
  }
  function drawConfinement(Mx, at) {
    const ev = Mx.r3, key = S.r3, phys = S.lens === 'phys', lam = S.lam, R = discR(key);
    // the colour plane (x, x²) and the scalar column ℚ · 1
    sc.surface('cf-plane', (u, v) => [R * u * Math.cos(2 * PI * v), R * u * Math.sin(2 * PI * v), -0.006], { u: [0, 1], v: [0, 1], nu: 6, nv: 48,
      value: (u, v) => u * Math.cos(2 * PI * v - 0.7), colors: [P.faint, P.dim, P.magenta], range: [-1, 1.5], grid: { every: [2, 6], color: P.ink, alpha: 0.14 }, pick: false });
    sc.line([[-R, 0, 0], [R, 0, 0]], { color: P.magenta, width: 1.3, alpha: 0.75 });
    sc.line([[0, -R, 0], [0, R, 0]], { color: P.violet, width: 1.3, alpha: 0.75 });
    at([R * 0.94, 0, 0], phys ? L('色 x', 'colour x') : 'x', 'raw c-mg small', 4, null);
    at([0, R * 0.94, 0], phys ? L('色 x²', 'colour x²') : 'x²', 'raw c-vi small', 4, null);
    sc.tube('cf-axis', [[0, 0, 0], [0, 0, CF.axisH]], { color: P.dim, width: 5, glow: 0.05, pick: false });
    sc.ring([0, 0, 1], { color: P.ink, r: 8, normal: [0, 0, 1] });
    at([0, 0, CF.axisH + 0.06], phys ? L('色单态 ℚ · 1', 'colour singlet ℚ · 1') : L('标量轴 ℚ · 1', 'scalar axis ℚ · 1'), 'raw c-cy backed', 9, [0, -1]);
    at([0, 0, 1], 'c₀ = 1', 'raw c-ik small', 5, [-1, 0]);
    let anchor = null;
    if (key === 'rgb') {
      const names = ['r', 'g', 'b'];
      [0, 1, 2].forEach((i) => {
        const [a, b] = rgbTube(i, lam), landed = smooth(lam) > 0.985;
        sc.tube(`cf-rgb-${i}`, [a, v3.lerp(a, b, 0.5), b], { color: landed ? P.cyan : P.magenta, width: 12, glow: 0.3, pick: false });
        sc.bead(b, { key: `cf-rgb-b-${i}`, color: landed ? P.cyan : P.magenta, r: 3.6 });
        at(v3.lerp(a, b, 0.5), `x${SUB(names[i])}³ = 1/3`, `raw ${landed ? 'c-cy' : 'c-mg'} backed small`, 8 - i, landed ? [1, 0] : null);
      });
      anchor = rgbTube(2, lam)[1];
      if (smooth(lam) > 0.985) at([0, 0, 0.5], phys ? L('三色重子落在标量轴上', 'the RGB baryon lands on the axis') : '1/3 + 1/3 + 1/3 = 1', 'raw c-cy backed', 10, [-1, 0.2]);
    } else if (key === 'meson') {
      const g = smooth(lam / 0.4), fill = smooth(lam), parts = [R3W([0, 1, 0]), R3W([0, 0, 3])], fadeP = 1 - 0.6 * smooth((lam - 0.5) / 0.5);
      parts.forEach((p, k) => {
        const tip = v3.scale(p, g);
        if (g > 0.02) sc.tube(`cf-m-${k}`, [O3, v3.scale(tip, 0.5), tip], { color: P.magenta, width: 6, glow: 0.2, pick: false, alpha: fadeP });
        sc.bead(tip, { key: `cf-mb-${k}`, color: P.magenta, r: 4.2, alpha: fadeP });
        if (fill > 0.01 && g > 0.02) sc.line([tip, [0, 0, fill]], { color: P.violet, width: 1.3, dash: [4, 3], alpha: 0.8 });
        at(tip, k === 0 ? (phys ? L('夸克 q = x', 'quark q = x') : 'q = x') : (phys ? L(`反夸克 ${QB} = 3x²`, `antiquark ${QB} = 3x²`) : `${QB} = 3x²`), 'raw c-mg backed small', 7, null);
      });
      if (fill > 0.01) sc.tube('cf-fill', [O3, [0, 0, fill / 2], [0, 0, fill]], { color: P.cyan, width: 12, glow: 0.35, pick: false });
      if (fill > 0.98) at([0, 0, 0.55], phys ? L('介子：色单态', 'meson: colour singlet') : 'x · 3x² = 3x³ = 1', 'raw c-cy backed', 10, [-1, 0.2]);
      anchor = [0, 0, fill];
    } else {
      const tip = v3.scale(R3W(ev.cf), smooth(lam));
      if (lam > 0.02) sc.tube(`cf-s-${key}`, [O3, v3.scale(tip, 0.5), tip], { color: P.magenta, width: 7, glow: 0.25, pick: false });
      sc.bead(tip, { key: 'cf-s-b', color: P.magenta, r: 4.6 });
      at(tip, `${ev.name} · N = ${ev.norm}`, 'raw c-mg backed', 9, null);
      if (lam > 0.85) { sc.ring([0, 0, 0], { color: P.magenta, r: 8, normal: [0, 0, 1] }); at([0, 0, 0], phys ? L('c₀ = 0：禁闭', 'c₀ = 0: confined') : L('c₀ = 0：不在标量轴上', 'c₀ = 0: off the scalar axis'), 'raw c-mg backed small', 8, [-1, -0.4]); }
      anchor = tip;
    }
    // the traceless ledgers: Q_em = diag(−1/3, −1/3, −1/3, 1, 0) and the deleted-shell quadrupole (−4/7, −4/7, 8/7)
    const lp = ledgerPlaces(key), hb = 0.07, bars = { cy: mesh(), mg: mesh(), vi: mesh(), dm: mesh() };
    QEM.forEach((q, i) => { const v = qnum(q), c = v3.add(lp.qem, v3.scale(lp.Rh, (i - 2) * 0.2)), z = 0.6 * v; pushOBox(v === 0 ? bars.dm : v > 0 ? bars.cy : bars.mg, c, lp.Rh, lp.Fh, hb, hb, Math.min(0, z) - (v === 0 ? 0.01 : 0), Math.max(0, z) + (v === 0 ? 0.01 : 0)); });
    QUAD.forEach((q, i) => { const v = qnum(q), c = v3.add(lp.quad, v3.scale(lp.Rh, (i - 1) * 0.22)), z = 0.45 * v; pushOBox(bars.vi, c, lp.Rh, lp.Fh, hb, hb, Math.min(0, z), Math.max(0, z)); });
    for (const [k, col] of [['cy', P.cyan], ['mg', P.magenta], ['vi', P.violet], ['dm', P.dim]]) if (bars[k].faces.length) sc.poly(`cf-led-${k}`, bars[k], { color: col, edges: P.ink });
    at(v3.add(lp.qem, [0, 0, -0.42]), phys ? L('三色 −1/3 + 轻子 1 = 0', 'three colours −1/3 + lepton 1 = 0') : 'Q<sub>em</sub> · tr = 0', 'raw c-ik backed small', 6, [0, 1]);
    at(v3.add(lp.quad, [0, 0, -0.42]), '−4/7, −4/7, 8/7 · tr = 0', 'raw c-vi backed small', 5, [0, 1]);
    return anchor;
  }

  /* -- scene 4: the circulant determinant and the Hessian cone at e₁ -- */
  function drawLorentz(Mx, at) {
    const pr = Mx.pr, phys = S.lens === 'phys';
    // the null plane x₁ + x₂ + x₃ = 0 (the opaque floor) and the diagonal null line x₁ = x₂ = x₃ (the vertical axis)
    sc.surface('lz-plane', (u, v) => [1.25 * u * Math.cos(2 * PI * v), 1.25 * u * Math.sin(2 * PI * v), 0], { u: [0, 1], v: [0, 1], nu: 6, nv: 48,
      value: (u, v) => u * Math.cos(2 * PI * v - 1.1), colors: [P.faint, P.dim, P.magenta], range: [-1, 1.6], grid: { every: [2, 6], color: P.ink, alpha: 0.13 }, pick: false });
    sc.line([[0, 0, -0.15], [0, 0, 1.6]], { color: P.violet, width: 2, alpha: 0.95 });
    at([0, 0, 1.6], phys ? L('对角零线：三者相等', 'null line: all three equal') : 'x₁ = x₂ = x₃ · N₃ = 0', 'raw c-vi backed small', 7, [0, -1]);
    at(v3.add(v3.scale(HORN.front, 0.95), v3.scale(HORN.side, -0.55)), 'x₁ + x₂ + x₃ = 0 · N₃ = 0', 'raw c-mg backed small', 6, [0, 1]);
    // the horn N₃ = 1: the far half opaque, the near half glass
    const hs = (u) => HORN.s0 + (HORN.s1 - HORN.s0) * u;
    sc.surface('lz-horn-far', (u, v) => hornAt(hs(u), PI / 2 + PI * v), { u: [0, 1], v: [0, 1], nu: 26, nv: 22, pick: false,
      value: (u, v) => Math.cos(PI / 2 + PI * v - 2.2) * (0.6 + 0.4 * u), colors: [P.dim, P.cyan], range: [-1, 1], grid: { every: [4, 4], color: P.ink, alpha: 0.13 } });
    sc.surface('lz-horn-near', (u, v) => hornAt(hs(u), -PI / 2 + PI * v), { u: [0, 1], v: [0, 1], nu: 26, nv: 22, pick: false, color: P.cyan, alpha: 0.2, grid: { every: [4, 4], color: P.cyan, alpha: 0.3 } });
    at(hornAt(1.2, PI), phys ? L('N₃ = 1：单位体积面', 'N₃ = 1: unit volume surface') : 'N₃ = 1', 'raw c-cy backed small', 6, null);
    // the null cone of δt² + δv² − δu² at e₁ (glass violet), its eigendirections, the probe and its path
    sc.surface('lz-cone', (u, v) => { const h = -1 + 2 * u, ph = 2 * PI * v; return coneMap(Math.abs(h) * Math.cos(ph), Math.abs(h) * Math.sin(ph), h); }, { u: [0, 1], v: [0, 1], nu: 20, nv: 36,
      color: P.violet, alpha: 0.42, grid: { every: [5, 6], color: P.violet, alpha: 0.5 }, pick: false });
    sc.bead(E1W, { key: 'lz-e1', color: P.ink, r: 4.4 });
    at(E1W, phys ? L('e₁：此处的光锥', 'e₁: the light cone here') : 'e₁ = (1, 0, 0) · N₃ = 1', 'raw c-ik backed small', 8, [1, 0.6]);
    const arrows = [[E1, '+2', 'c-ik'], [v3.unit(EV), '+1', 'c-ik'], [v3.unit(EU), '−1', 'c-cy']];
    arrows.forEach(([d, lab, cls], k) => { const tip = v3.add(E1W, v3.scale(toW(d), 0.34)); sc.arrow(E1W, tip, { color: k === 2 ? P.cyan : P.ink, width: 1.6, headSize: 8, alpha: 0.9 }); at(tip, phys && k === 2 ? L('−1 · 时间', '−1 · time') : lab, `raw ${cls} small`, 5, null, true); });
    sc.line([probeTip(0), probeTip(1)], { color: P.ink, width: 1.1, dash: [3, 4], alpha: 0.6 });
    const tip = probeTip(S.lam), col = pr.sign < 0 ? P.cyan : pr.sign === 0 ? P.violet : P.magenta, cls = pr.sign < 0 ? 'c-cy' : pr.sign === 0 ? 'c-vi' : 'c-mg';
    sc.arrow(E1W, tip, { color: col, width: 2.6, headSize: 11 });
    const kind = pr.sign < 0 ? L('类时', 'timelike') : pr.sign === 0 ? L('类光', 'null') : L('类空', 'spacelike');
    at(tip, `(δt, δv, δu) = (${pr.dt}, ${pr.dv}, ${pr.du}) · Q = ${pr.Q} · ${phys ? kind : pr.sign < 0 ? L('锥内', 'inside') : pr.sign === 0 ? L('锥面上', 'on the cone') : L('锥外', 'outside')}`, `raw ${cls} backed small`, 10, [1, -0.8]);
    return tip;
  }

  /* -- scene 5: the ternary hyperboloid and the trilinear kernel -- */
  function drawHyper(Mx, at) {
    const lat = Mx.lat, X = S.X, m = lat.m, lam = S.lam, phys = S.lens === 'phys';
    const pos = (n) => n.map((a) => HS * Math.log(a) / lat.lnX);
    // the three walls of the corner (opaque), the core cube [1, m]³ and the sweeping plane n₁n₂n₃ = Y
    const wall = (key, f) => sc.surface(key, f, { u: [0, 1], v: [0, 1], nu: 10, nv: 10, value: (u, v) => u - 0.6 * v, colors: [P.faint, P.dim], range: [-0.8, 1], grid: { every: [5, 5], color: P.ink, alpha: 0.12 }, pick: false });
    const tri = (a, b, u, v) => { const w = 1.08 * HS; return v3.add(v3.scale(a, w * u * (1 - v)), v3.scale(b, w * u * v)); };
    wall('hy-wz', (u, v) => tri([1, 0, 0], [0, 1, 0], u, v));
    wall('hy-wx', (u, v) => tri([0, 1, 0], [0, 0, 1], u, v));
    wall('hy-wy', (u, v) => tri([0, 0, 1], [1, 0, 0], u, v));
    const groups = { vi: mesh(), cy: mesh() }, hsz = X >= 125 ? 0.016 : X >= 64 ? 0.019 : 0.024;
    let lit = 0;
    for (const pt of lat.pts) {
      if (pt.prod > Mx.Yi) break;
      lit++;
      const c = pos(pt.n);
      const r = pt.k === 3 ? 1.5 * hsz : hsz;
      pushBox(pt.k === 3 ? groups.vi : groups.cy, c[0] - r, c[0] + r, c[1] - r, c[1] + r, c[2] - r, c[2] + r);
    }
    if (groups.cy.faces.length) sc.poly('hy-cy', groups.cy, { color: P.cyan, edges: false });
    if (groups.vi.faces.length) sc.poly('hy-vi', groups.vi, { color: P.violet, edges: false });
    const c3 = HS / 3, cube = [[0, 0, 0], [c3, 0, 0], [c3, c3, 0], [0, c3, 0], [0, 0, c3], [c3, 0, c3], [c3, c3, c3], [0, c3, c3]];
    [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([a, b]) => sc.line([cube[a], cube[b]], { color: P.violet, width: 1.4, alpha: 0.8 }));
    const h = HS * lam;
    if (lam > 0.01) {
      const A = [h, 0, 0], B = [0, h, 0], C = [0, 0, h];
      sc.fan([A, B, C], { fill: P.magenta, alpha: 0.1, color: P.magenta, strokeAlpha: 0.9, width: 1.4 });
    }
    sc.ring([c3, c3, c3], { color: lam > 0.985 ? P.violet : P.dim, r: 7, normal: OCT_C });
    at([c3, c3, c3], phys ? L(`目标联合块 m<sub>X</sub>³ = ${m ** 3} (m<sub>X</sub> = ${m})`, `target joint block m<sub>X</sub>³ = ${m ** 3} (m<sub>X</sub> = ${m})`) : L(`目标中心块 [1, m<sub>X</sub>]³ · m<sub>X</sub> = ⌊X¹ᐟ³⌋ = ${m}`, `target core [1, m<sub>X</sub>]³ · m<sub>X</sub> = ⌊X¹ᐟ³⌋ = ${m}`), 'raw c-vi backed', 9, [-1, 0.4]);
    if (lam > 0.05) at([h * 0.62, h * 0.1, h * 0.28], `n₁n₂n₃ ≤ ${Mx.Yi}`, 'raw c-mg backed small', 7, [1, -0.3]);
    at([HS * 1.02, 0, 0], `(${X}, 1, 1)`, 'raw c-dm small', 3, null);
    at([0, 0, HS * 1.02], `(1, 1, ${X})`, 'raw c-dm small', 3, null);
    at([HS * 0.55, HS * 0.05, 0.02], phys ? L(`单通道翼 (n₁ ≤ m<sub>X</sub> = ${m})`, `single-channel wing (n₁ ≤ m<sub>X</sub> = ${m})`) : L(`翼 n₁ ≤ m<sub>X</sub> = ${m}`, `wing n₁ ≤ m<sub>X</sub> = ${m}`), 'raw c-cy backed small', 6, [0.4, 1]);
    // the trilinear kernel 𝒯: a 3 × 3 × 3 block, voxel side ∝ ∛(𝒯 / max), diagonal voxels violet
    const vox = { vi: mesh(), cy: mesh() };
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
      const v = TRI.Tf[i][j][k], s = 0.5 * TB_CELL * Math.cbrt(v / TRI.max) * 0.9, c = v3.add(TB, [(i - 1) * TB_CELL, (j - 1) * TB_CELL, (k - 1) * TB_CELL]);
      pushBox(i === j && j === k ? vox.vi : vox.cy, c[0] - s, c[0] + s, c[1] - s, c[1] + s, c[2] - s, c[2] + s);
    }
    sc.poly('hy-tri-cy', vox.cy, { color: P.cyan, edges: P.ink });
    sc.poly('hy-tri-vi', vox.vi, { color: P.violet, edges: P.ink });
    at(v3.add(TB, [0, 0, 1.7 * TB_CELL + 0.05]), phys ? L('三段论核 𝒯 · 对角和 = 3', 'syllogism kernel 𝒯 · diagonal sum 3') : `Σ 𝒯${SUB('iii')} = ${TRI.diagSum}`, 'raw c-vi backed small', 7, [0, -1]);
    void lit;
    return [h / 3, h / 3, h / 3];
  }
  const hyperAnchor = (lam) => { const h = HS * lam; return [h / 3, h / 3, h / 3]; };

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'shell' ? shellAnchor(lam) : S.scene === 'primes' ? primesAnchor(lam) : S.scene === 'confinement' ? confAnchor(lam) : S.scene === 'lorentz' ? probeTip(lam) : hyperAnchor(lam));
  function placeHandle(q) {
    const show = !!q && !TRV.still;
    handle.hidden = !show;
    if (!show) return;
    handle.style.left = `${q[0].toFixed(1)}px`; handle.style.top = `${q[1].toFixed(1)}px`;
  }
  function pointerXY(ev) { const b = stageEl.getBoundingClientRect(); return [ev.clientX - b.left - stageEl.clientLeft, ev.clientY - b.top - stageEl.clientTop]; }
  function valueAt(ev) {
    const [x, y] = pointerXY(ev);
    let best = S.lam, bd = Infinity;
    for (let k = 0; k <= 200; k++) { const a = anchorAt(k / 200); if (!a) continue; const q = sc.p(a), dd = Math.hypot(q[0] - x, q[1] - y); if (dd < bd) { bd = dd; best = k / 200; } }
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
    dragging = { pointer: ev.pointerId }; handle.classList.add('dragging');
    try { handle.setPointerCapture(ev.pointerId); } catch (e) { /* synthetic events carry no capture */ }
  });
  handle.addEventListener('pointermove', (ev) => {
    if (!dragging || ev.pointerId !== dragging.pointer) return;
    ev.preventDefault();
    clock.set(Math.round(valueAt(ev) * 100) / 100);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, endDrag);
  handle.addEventListener('keydown', (ev) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(ev.key)) return;
    ev.preventDefault(); ev.stopPropagation(); leave();
    const k = ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1;
    clock.set(clamp(Math.round((S.lam + 0.02 * k) * 100) / 100, 0, 1));
  });

  /* ---------- HUD, legend, readouts ---------- */
  const r3Label = (key) => (S.lens === 'phys' ? { q: L('单夸克 q', 'quark q'), qq: L('双夸克 qq', 'diquark qq'), qbar: L(`反夸克 ${QB}`, `antiquark ${QB}`), meson: L(`介子 q${QB}`, `meson q${QB}`), rgb: L('三色重子', 'RGB baryon') }[key] : R3_NAME[key]);
  // exact hundredths print with 2 decimals; an interior 2 < p < 3 never rounds onto an endpoint
  function fmtP(p) {
    if (p === 2 || p === 3) return fix(p, 2);
    const r2 = fix(p, 2);
    if (Math.abs(p - Number(r2)) <= 1e-12 && r2 !== '2.00' && r2 !== '3.00') return r2;
    for (let d = 3; d <= 7; d++) {
      const s = p.toFixed(d).replace(/0+$/, '');
      if (s !== '2.' && s !== '3.' && Number(s) !== 2 && Number(s) !== 3 && Math.abs(p - Number(s)) <= 0.5 * 10 ** (-d)) return s;
    }
    return p > 2.5 ? `3 − ${(3 - p).toExponential(1)}` : `2 + ${(p - 2).toExponential(1)}`;
  }
  const LEGENDS = {
    // below p = 3 the cyan surface is the moving p-shell, drawn beside the p = 3 Fermat beads and ring
    shell: (Mx) => {
      const p = Mx.sh.p, at3 = p === 3, ps = fmtP(p);
      const cy = at3
        ? L('费马体壳 x³ = 1/3', 'Fermat shell x³ = 1/3')
        : L(`p-体壳 (p = ${ps}) · 费马点 x³ = 1/3`, `p-shell (p = ${ps}) · Fermat pts x³ = 1/3`);
      return [['vi', L('球面 x² = 1/3', 'sphere x² = 1/3')], ['cy', cy], ['am', L('当前 R(s) · 手柄 λ', 'current R(s) · handle λ')]];
    },
    primes: (Mx) => {
      const st0 = r0State(Mx);
      if (st0 === 'hit') return [['vi', L('三平方 · 其余非零余数', 'three squares · other nonzero residues')], ['cy', L('余数 0 命中柱 · 当前 N 的三平方与三立方有理点', 'residue-0 hit bar · active N rational 3-square & 3-cube points')], ['am', L('当前 N · 手柄', 'current N · handle')]];
      if (st0 === 'obstructed') return [['vi', L('三平方 · 其余非零余数', 'three squares · other nonzero residues')], ['mg', L('余数 0 空格（8b + 7 绝壁）', 'empty residue 0 (8b + 7 obstruction)')], ['cy', L('当前 N 的有理三立方点', 'active N rational three-cube point')], ['am', L('当前 N · 手柄', 'current N · handle')]];
      return [['vi', L('三平方 · 其余非零余数', 'three squares · other nonzero residues')], ['ik', L('余数 0 待扫空槽', 'pending residue-0 slot')], ['cy', L('当前 N 的三平方与三立方有理点', 'active N rational 3-square & 3-cube points')], ['am', L('当前 N · 手柄', 'current N · handle')]];
    },
    confinement: () => [['cy', S.lens === 'phys' ? L('色单态', 'colour singlet') : L('标量轴 ℚ · 1', 'scalar axis ℚ · 1')], ['mg', S.lens === 'phys' ? L('禁闭', 'confined') : L('色平面 (x, x²)', 'colour plane (x, x²)')], ['vi', L('四极读数', 'quadrupole')], ['am', L('手柄 λ', 'handle λ')]],
    lorentz: () => [['cy', L('锥内 Q &lt; 0', 'inside Q &lt; 0')], ['vi', L('零锥 · 对角零线', 'null cone · null line')], ['mg', L('锥外 Q &gt; 0 · 零平面', 'outside Q &gt; 0 · null plane')], ['am', L('手柄 λ', 'handle λ')]],
    hyperboloid: (Mx) => [['vi', L(`目标中心 [1, m<sub>X</sub>]³ (m<sub>X</sub> = ${Mx.lat.m})`, `target core [1, m<sub>X</sub>]³ (m<sub>X</sub> = ${Mx.lat.m})`)], ['cy', L('三个翼', 'three wings')], ['mg', L('面 n₁n₂n₃ = Y', 'plane n₁n₂n₃ = Y')], ['am', L('手柄 λ', 'handle λ')]]
  };
  function hudText(Mx) {
    const phys = S.lens === 'phys', { sh, sec, m8, cw, r3, pr, H, Hy } = Mx;
    let big, sub;
    if (S.scene === 'shell') {
      big = `x₁${SUP('p')} + x₂${SUP('p')} + x₃${SUP('p')} = 1 · p = ${fmtP(sh.p)} · x = ${fix(sh.tp, 4)}`;
      sub = phys ? L(`带宽份额 x² = 1/3 在 ${fix(sh.t2, 4)}，体积份额 x³ = 1/3 在 ${fix(sh.t3, 4)}`, `bandwidth share x² = 1/3 at ${fix(sh.t2, 4)}, volume share x³ = 1/3 at ${fix(sh.t3, 4)}`)
        : L(`球面 3x² = 1 在 ${fix(sh.t2, 4)} · 体壳 3x³ = 1 在 ${fix(sh.t3, 4)} · R(${sec.s}) 是有理点`, `sphere 3x² = 1 at ${fix(sh.t2, 4)} · shell 3x³ = 1 at ${fix(sh.t3, 4)} · R(${sec.s}) is rational`);
    } else if (S.scene === 'primes') {
      big = m8.checked === m8.total ? `N = ${S.N} ≡ ${S.N % 8} (mod 8) · ${m8.solutions} / ${m8.total}` : `N = ${S.N} ≡ ${S.N % 8} (mod 8) · ${m8.solutions} / ${m8.checked} (${L('已扫', 'scanned')} ${m8.checked} / ${m8.total})`;
      sub = Mx.cert.obstructed ? (phys ? L('二次球面在这里有素数缺口，三次体壳把它补上', 'the quadratic sphere has a prime gap here; the cubic shell heals it') : L('x² + y² + z² = N 在 ℚ³ 中无解；x³ + y³ + z³ = N 有正有理解', 'x² + y² + z² = N has no solution in ℚ³; x³ + y³ + z³ = N has a positive rational one'))
        : L(`两边都有解：${S.N === 37 ? '6² + 1² + 0² = 37' : '1² + 0² + 0² = 1'}，三立方也有`, `both sides solve: ${S.N === 37 ? '6² + 1² + 0² = 37' : '1² + 0² + 0² = 1'}, and three cubes too`);
    } else if (S.scene === 'confinement') {
      big = `${r3Label(S.r3)} = (${r3.c.join(', ')}) · N = ${r3.norm}`;
      sub = r3.observable ? (phys ? L('落在标量轴上：可观测的色单态', 'on the scalar axis: an observable colour singlet') : L('c₁ = c₂ = 0：落在标量轴 ℚ · 1 上', 'c₁ = c₂ = 0: on the scalar axis ℚ · 1'))
        : (phys ? L('离开标量轴：禁闭', 'off the scalar axis: confined') : L('c₁ 或 c₂ 不为零：不在标量轴上', 'c₁ or c₂ nonzero: off the scalar axis'));
    } else if (S.scene === 'lorentz') {
      big = `${L('海森 H/3 谱', 'Hessian H/3 spectrum')} (+2, +1, −1) · Q = ${pr.Q}`;
      sub = phys ? L(`(2, 1) 光锥：探针${pr.sign < 0 ? '类时' : pr.sign === 0 ? '类光' : '类空'}，没有手填负号`, `(2, 1) light cone: the probe is ${pr.kind}, no sign put in by hand`)
        : L(`δt² + δv² − δu² ${pr.sign < 0 ? '&lt;' : pr.sign === 0 ? '=' : '&gt;'} 0 · 负号来自 −3x₁x₂x₃`, `δt² + δv² − δu² ${pr.sign < 0 ? '&lt;' : pr.sign === 0 ? '=' : '&gt;'} 0 · the minus sign comes from −3x₁x₂x₃`);
    } else {
      big = `n₁n₂n₃ ≤ ${Mx.Yi} · ${Hy.direct} ${L('个格点', 'points')}`;
      sub = `3 × ${Hy.single} − 3 × ${Hy.pair} + ${Hy.triple} = ${Hy.formula} · m<sub>Y</sub> = ⌊${Mx.Yi}¹ᐟ³⌋ = ${Hy.m} (${L('目标', 'target')} m<sub>X</sub> = ${H.m})`;
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub;
    const items = LEGENDS[S.scene](Mx).filter(([k]) => !(k === 'am' && TRV.still && S.scene !== 'shell' && S.scene !== 'primes'));
    $('legend').innerHTML = items.map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
    void sec; void cw;
  }
  const KEYS = {
    shell: ['对角线交点 x = 3^(−1/p)', 'Diagonal crossing x = 3^(−1/p)'],
    primes: ['模 8 剩余类里的解（N 的）', 'Solutions among the classes mod 8 (of N)'],
    confinement: ['元素与它的范数', 'The element and its norm'],
    lorentz: ['探针的二阶型 Q', 'Quadratic form Q of the probe'],
    hyperboloid: ['n₁n₂n₃ ≤ ⌊Y⌋ 的格点数', 'Lattice points with n₁n₂n₃ ≤ ⌊Y⌋']
  };
  const NOTES_RO = {
    shell: ['正八分体里 x³ ≤ x²，所以体壳在球面外；对角线上 0.6934 / 0.5774 = 1.2009。det G₃(x) = 1 − 3x² + 2x³ 把二次的 −3x² 与三次的 +2x³ 放在一起。', 'In the positive octant x³ ≤ x², so the shell lies outside the sphere; on the diagonal 0.6934 / 0.5774 = 1.2009. det G₃(x) = 1 − 3x² + 2x³ puts the quadratic −3x² and the cubic +2x³ together.'],
    primes: ['N ≡ 7 (mod 8) 时 3,840 个原始类里没有一个满足 a² + b² + c² ≡ N d²，所以三平方在 ℚ 里也无解；三立方的恒等式用 BigInt 逐位核对。', 'For N ≡ 7 (mod 8) none of the 3,840 primitive classes satisfies a² + b² + c² ≡ N d², so there is no rational three-square solution; the three-cube identities are checked digit by digit in BigInt.'],
    confinement: ['乘法按 x³ = 1/3 约化：x · x = x²，x · 3x² = 1；范数 N(c₀ + c₁x + c₂x²) = c₀³ − c₀c₁c₂ + c₁³/3 + c₂³/9 可乘。', 'Products are reduced by x³ = 1/3: x · x = x², x · 3x² = 1; the norm N(c₀ + c₁x + c₂x²) = c₀³ − c₀c₁c₂ + c₁³/3 + c₂³/9 is multiplicative.'],
    lorentz: ['δ = (δt, δu + δv, δu − δv)：N₃(e₁ + εδ) = 1 + 3δt ε + 3Q ε² + N₃(δ) ε³。Q 的三个系数来自缩放海森 H/3 = ⅓∇²N₃ 的谱 (+2, +1, −1)。', 'δ = (δt, δu + δv, δu − δv): N₃(e₁ + εδ) = 1 + 3δt ε + 3Q ε² + N₃(δ) ε³. The three coefficients of Q come from the scaled Hessian H/3 = ⅓∇²N₃ spectrum (+2, +1, −1).'],
    hyperboloid: ['在目标截断 X 处每个格点至少有一个坐标不超过 m<sub>X</sub> = ⌊X<sup>1/3</sup>⌋（扫掠面 ⌊Y⌋ 处的当前支点记作 m<sub>Y</sub> = ⌊⌊Y⌋<sup>1/3</sup>⌋）；三个翼各数一次、两两重叠减去、中心立方体加回，与直接枚举相同。', 'At the target cutoff X every lattice point has a coordinate at most m<sub>X</sub> = ⌊X<sup>1/3</sup>⌋ (the current sweep pivot at ⌊Y⌋ is written m<sub>Y</sub> = ⌊⌊Y⌋<sup>1/3</sup>⌋); count each wing once, subtract the pairwise overlaps, add the core back, and the result equals direct enumeration.']
  };
  const FORMULA = {
    shell: 'det G₃(x) = 1 − 3x² + 2x³ = (1 − x)²(1 + 2x)',
    primes: 'a² + b² + c² ≢ 7d² (mod 8) · p₁³ + p₂³ + p₃³ = N q³',
    confinement: 'x³ = 1/3 · N(u) = c₀³ − c₀c₁c₂ + c₁³/3 + c₂³/9',
    lorentz: 'N₃ = ½(x₁ + x₂ + x₃)[(x₁ − x₂)² + (x₂ − x₃)² + (x₃ − x₁)²]',
    hyperboloid: 'Σ<sub>n≤X</sub> d₃(n) = 3Σ<sub>a≤m<sub>X</sub></sub> D₂(⌊X/a⌋) − 3Σ<sub>a,b≤m<sub>X</sub></sub> ⌊X/(ab)⌋ + m<sub>X</sub>³ · m<sub>X</sub> = ⌊X¹ᐟ³⌋'
  };
  function formulaOf(Mx) {
    if (S.scene === 'primes') {
      if (Mx.cert.obstructed) return L(`本原类 gcd(a,b,c,d,2)=1: a²+b²+c² ≢ ${S.N}d² ≡ 7d² (mod 8) · p₁³+p₂³+p₃³ = ${S.N}q³`, `primitive gcd(a,b,c,d,2)=1: a²+b²+c² ≢ ${S.N}d² ≡ 7d² (mod 8) · p₁³+p₂³+p₃³ = ${S.N}q³`);
      return S.N === 37 ? 'N = 37 ≡ 5 (mod 8): 6² + 1² + 0² = 37 · p₁³ + p₂³ + p₃³ = 37q³' : 'N = 1 ≡ 1 (mod 8): 1² + 0² + 0² = 1 · p₁³ + p₂³ + p₃³ = 1q³';
    }
    return FORMULA[S.scene];
  }
  const CTL_NOTES = {
    shell: ['λ 把指数 p 从 2 推到 3（中间的体壳只为过渡）：手柄沿对角线从 1/√3 走到 3<sup>−1/3</sup>。右上角选割线的 s。', 'λ moves the exponent p from 2 to 3 (the shells in between are only a transition): the handle rides the diagonal from 1/√3 to 3<sup>−1/3</sup>. Choose the s of the secant top right.'],
    primes: ['λ 是扫过的模 8 原始类所占的份额（共 3,840 个）。右上角选 N。', 'λ is the share of the 3,840 primitive classes mod 8 scanned so far. Choose N top right.'],
    confinement: ['λ 让元素从原点长出来；q q̄ 随 λ 填满标量轴，三份 1/3 转上去叠起来。右上角选元素。', 'λ grows the element from the origin; q q̄ fills the scalar axis as λ runs, three shares of 1/3 turn up and stack. Choose the element top right.'],
    lorentz: ['λ（按 1/100 取有理步）推动探针 (δt, δv, δu) = (6λ/5, 8λ/5, 1)：λ = 1/2 时 (3/5, 4/5, 1) 在锥面上。右上角三个按钮跳到锥内、锥面、锥外。', 'λ (in 1/100 rational steps) moves the probe (δt, δv, δu) = (6λ/5, 8λ/5, 1): at λ = 1/2, (3/5, 4/5, 1) lies on the cone. The three buttons top right jump inside, onto and outside the cone.'],
    hyperboloid: ['λ 让 Y = X<sup>λ</sup> 从 1 长到 X，对数切面 n₁n₂n₃ = Y 扫出去，点亮 n₁n₂n₃ ≤ ⌊Y⌋ 的格点。右上角选 X。', 'λ lets Y = X<sup>λ</sup> grow from 1 to X; the log-space plane n₁n₂n₃ = Y sweeps out and lights the lattice points with n₁n₂n₃ ≤ ⌊Y⌋. Choose X top right.']
  };
  const PILLS = {
    shell: () => `s <strong>${secantOf(S.s).s}</strong>`, primes: () => `N <strong>${S.N}</strong>`, confinement: () => `<strong>${{ q: 'q', qq: 'qq', qbar: QB, meson: `q${QB}`, rgb: 'RGB' }[S.r3]}</strong>`,
    lorentz: () => `Q <strong>${probeOf(S.lam).Q}</strong>`, hyperboloid: () => `X <strong>${S.X}</strong>`
  };
  function drawText(Mx) {
    const { sh, sec, m8, cert, cw, r3, pr, Hy } = Mx, phys = S.lens === 'phys';
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'shell') { key = `p = ${fmtP(sh.p)} · x = ${fix(sh.tp, 4)}`; ksub = ` · x${SUP('p')} = 1/3`; }
    else if (S.scene === 'primes') { key = `${m8.solutions} / ${m8.checked}`; ksub = cert.obstructed ? ` · ${L('三平方无有理解', 'no rational three squares')}` : ` · ${L('有解', 'solvable')}`; }
    else if (S.scene === 'confinement') { key = `(${r3.c.join(', ')})`; ksub = ` · N = ${r3.norm} · ${r3.observable ? L('在标量轴上', 'on the scalar axis') : L('不在标量轴上', 'off the scalar axis')}`; }
    else if (S.scene === 'lorentz') { key = `Q = ${pr.Q}`; ksub = ` · ${pr.sign < 0 ? L('锥内（类时）', 'inside (timelike)') : pr.sign === 0 ? L('锥面上（类光）', 'on the cone (null)') : L('锥外（类空）', 'outside (spacelike)')}`; }
    else { key = `${Hy.direct}`; ksub = ` · 3 × ${Hy.single} − 3 × ${Hy.pair} + ${Hy.triple}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    $('roShell').innerHTML = `${L('球面', 'sphere')} 3x² = 1: ${fix(sh.t2, 4)} · ${L('体壳', 'shell')} 3x³ = 1: ${fix(sh.t3, 4)} · det G₃ = ${fix(sh.det, 4)} · R(${sec.s}) = (${sec.R.join(', ')})`;
    $('roPrimes').innerHTML = `N = ${S.N}: ${cert.solutions} / ${cert.classes} · ${cw.numerators.map((a) => `${a}³`).join(' + ')} = ${cw.sumOfCubes} = ${S.N} · ${cw.denominator}³ <span class="nummark">✓</span>`;
    $('roRing').innerHTML = `${r3Label(S.r3)}: (${r3.c.join(', ')}) · N = ${r3.norm} · ${r3.observable ? (phys ? L('色单态', 'colour singlet') : L('在 ℚ · 1 上', 'on ℚ · 1')) : (phys ? L('禁闭', 'confined') : L('不在 ℚ · 1 上', 'off ℚ · 1'))}`;
    $('roCone').innerHTML = `λ = ${pr.lambda} · (δt, δv, δu) = (${pr.dt}, ${pr.dv}, ${pr.du}) · Q = ${pr.Q} · ${pr.sign < 0 ? L('类时', 'timelike') : pr.sign === 0 ? L('类光', 'null') : L('类空', 'spacelike')}`;
    $('roHyper').innerHTML = `X = ${S.X}, m<sub>X</sub> = ${Mx.H.m}:${Mx.H.direct} = 3 × ${Mx.H.single} − 3 × ${Mx.H.pair} + ${Mx.H.triple} <span class="nummark">✓</span>`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = phys ? '<span class="zh">RFOG 物理读法</span><span class="en">RFOG READING</span>' : '<span class="zh">算术透镜</span><span class="en">ARITHMETIC LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = formulaOf(Mx);
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(lamLive(S.lam));
  }
  /* the NUM box lists what the page computes, from the probes themselves */
  function benches() {
    const s2 = secantOf('-2'), s29 = secantOf('-29/10'), sh1 = shellOf(1), c7 = mod8Certificate(7), c31 = mod8Certificate(31), c47 = mod8Certificate(47), c37 = mod8Certificate(37);
    const ws = N_CHOICES.map(checkCubeWitness), mes = r3Eval('meson'), rgb = r3Eval('rgb'), qb = r3Eval('qbar'), nul = hessianProbe('3/5', '1', '4/5'), h64 = hyperboloidD3(64), h125 = hyperboloidD3(125);
    const unitOk = UNIT_PTS.every((u) => qeq(u.sum, Q1));
    const zh = {
      shell: `4 个单位体壳有理点的立方和${unitOk ? '都等于 1' : '有误'}；R(−2) = (${s2.R.join(', ')})、R(−29/10) = (${s29.R.join(', ')})，立方和都是 1，直线上 F − 1 = μ(μ − 1)(Cμ − A)${s2.lineOk && s29.lineOk ? '成立' : '不成立'}；det G₃(1/2) = ${fix(sh1.detAt.half, 4)}，κ 的二阶系数在 x = 1 为 ${fix(sh1.jet2At1, 4)}、在 x = 1/√3 为 ${fix(kappa2(1 / Math.sqrt(3)), 4)}`,
      primes: `模 8 原始类 ${c7.classes} 个，N = 7、31、47 的解数 ${c7.solutions}、${c31.solutions}、${c47.solutions}，N = 37 的解数 ${c37.solutions}；五个三立方恒等式 ${ws.every((w) => w.holds && w.positive) ? '全部成立且坐标为正' : '有误'}；6³ + 7³ + (−8)³ = ${ws[4].signed.sum}`,
      ring: `x · 3x² = (${mes.c.join(', ')})，x⁻¹ = (${qb.c.join(', ')})，3 · x³ = (${rgb.c.join(', ')})；范数 N(x) = 1/3、N(3x²) = ${qb.norm}、N(1) = ${mes.norm}，乘积范数${mes.normMultiplicative ? '可乘' : '不可乘'}`,
      cone: `H/3 的本征值 ${CONE.eig.map((e) => fix(e, 6)).join('、')}；N₃ 的因式分解在 4 个有理样本上${CONE.factor ? '成立' : '不成立'}；(3/5, 4/5, 1) 给 Q = ${nul.Q}，二阶系数 = 3Q ${nul.secondIsThreeQ ? '成立' : '不成立'}；Freudenthal 型在数量矩阵上等于 N₃ ${CONE.freudenthal.scalar ? '成立' : '不成立'}，一组有理矩阵上三次齐次与循环不变${CONE.freudenthal.homog && CONE.freudenthal.cyclic ? '成立' : '不成立'}`,
      hyper: `X = 64：直接枚举 ${h64.direct}，公式 3 × ${h64.single} − 3 × ${h64.pair} + ${h64.triple} = ${h64.formula}；X = 125：${h125.direct} = ${h125.formula}；𝒯 的三列立方和 ${TRI.columnCubes.join('、')}，对角和 ${TRI.diagSum}，全对称${TRI.symmetric ? '成立' : '不成立'}`
    };
    const en = {
      shell: `the cube sums of the 4 rational unit-shell points ${unitOk ? 'all equal 1' : 'fail'}; R(−2) = (${s2.R.join(', ')}) and R(−29/10) = (${s29.R.join(', ')}) have cube sum 1, and F − 1 = μ(μ − 1)(Cμ − A) on the line ${s2.lineOk && s29.lineOk ? 'holds' : 'fails'}; det G₃(1/2) = ${fix(sh1.detAt.half, 4)}; the second coefficient of κ is ${fix(sh1.jet2At1, 4)} at x = 1 and ${fix(kappa2(1 / Math.sqrt(3)), 4)} at x = 1/√3`,
      primes: `${c7.classes} primitive classes mod 8; solutions ${c7.solutions}, ${c31.solutions}, ${c47.solutions} for N = 7, 31, 47 and ${c37.solutions} for N = 37; the five three-cube identities ${ws.every((w) => w.holds && w.positive) ? 'all hold with positive coordinates' : 'fail'}; 6³ + 7³ + (−8)³ = ${ws[4].signed.sum}`,
      ring: `x · 3x² = (${mes.c.join(', ')}), x⁻¹ = (${qb.c.join(', ')}), 3 · x³ = (${rgb.c.join(', ')}); norms N(x) = 1/3, N(3x²) = ${qb.norm}, N(1) = ${mes.norm}, the norm of the product ${mes.normMultiplicative ? 'is multiplicative' : 'is not multiplicative'}`,
      cone: `eigenvalues of H/3 ${CONE.eig.map((e) => fix(e, 6)).join(', ')}; the factorization of N₃ ${CONE.factor ? 'holds' : 'fails'} on 4 rational samples; (3/5, 4/5, 1) gives Q = ${nul.Q} and the second coefficient equals 3Q ${nul.secondIsThreeQ ? 'exactly' : 'not'}; the Freudenthal cubic equals N₃ on scalar matrices ${CONE.freudenthal.scalar ? 'exactly' : 'not'}, and on one triple of rational matrices it is cubic-homogeneous and cyclic ${CONE.freudenthal.homog && CONE.freudenthal.cyclic ? 'exactly' : 'not'}`,
      hyper: `X = 64: direct count ${h64.direct}, formula 3 × ${h64.single} − 3 × ${h64.pair} + ${h64.triple} = ${h64.formula}; X = 125: ${h125.direct} = ${h125.formula}; the columns of 𝒯 have cube sums ${TRI.columnCubes.join(', ')}, the diagonal sums to ${TRI.diagSum}, and 𝒯 is ${TRI.symmetric ? 'fully symmetric' : 'not symmetric'}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.textContent = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    shell: ['1 − 3x²、1 − 3x³ 与 det G₃(x)：二次与三次在哪里过零', '1 − 3x², 1 − 3x³ and det G₃(x): where the quadratic and the cubic cross zero'],
    primes: ['五个 N：三平方的模 8 解数与三立方恒等式', 'Five N: three-square solutions mod 8 and three-cube identities'],
    confinement: ['五个元素的分量 (c₀, c₁, c₂) 与范数：只有 c₁ = c₂ = 0 在标量轴上', 'Components (c₀, c₁, c₂) and norms of five elements: only c₁ = c₂ = 0 lies on the scalar axis'],
    lorentz: ['探针的二阶型 Q(λ) = 4λ² − 1：λ = 1/2 过零', 'The quadratic form of the probe Q(λ) = 4λ² − 1: zero at λ = 1/2'],
    hyperboloid: ['二元平衡点 √X 与三元平衡点 X¹ᐟ³', 'The binary balance point √X and the ternary balance point X¹ᐟ³']
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sc0 = S.scene;
    $('plotTitle').innerHTML = L(...PLOTS[sc0]);
    let meta = '';
    if (sc0 === 'shell') {
      const g = kit.plot(cv, { x: [-0.5, 1.05], y: [-2.1, 1.5], pad });
      g.axes({ xTicks: [-0.5, 0, 0.5, 1], yTicks: [-2, -1, 0, 1], xLabel: 'x' });
      const xs = Array.from({ length: 156 }, (_, i) => -0.5 + i / 100);
      g.hline(0, P.dim, { dash: [3, 3] });
      g.line(xs.map((x) => [x, 1 - 3 * x * x]), P.violet, { width: 2 });
      g.line(xs.map((x) => [x, 1 - 3 * x * x * x]), P.cyan, { width: 2 });
      g.line(xs.map((x) => [x, detG3(x)]), P.ink, { width: 2.2 });
      g.vline(Mx.sh.t2, P.violet, { dash: [4, 3], alpha: 0.8 }); g.vline(Mx.sh.t3, P.cyan, { dash: [4, 3], alpha: 0.8 });
      g.vline(Mx.sh.tp, P.amber, { alpha: 0.85 }); g.dot(Mx.sh.tp, detG3(Mx.sh.tp), P.amber, 3.6);
      g.text(-0.2, 1.32, '1 − 3x³', P.cyan, { align: 'left', size: 10.5 });
      g.text(0.6, -1.05, '1 − 3x²', P.violet, { align: 'left', size: 10.5 });
      g.text(1.0, 0.3, 'det G₃', P.ink, { align: 'right', size: 10.5 });
      meta = `x = ${fix(Mx.sh.tp, 4)} · det G₃ = ${fix(Mx.sh.det, 4)}`;
    } else if (sc0 === 'primes') {
      const g = kit.plot(cv, { x: [-0.6, 4.6], y: [0, 1.25], pad });
      g.axes({ xTicks: [], yTicks: [0, 0.5, 1] });
      N_CHOICES.forEach((n, i) => {
        const c = mod8Certificate(n), share = c.solutions / c.classes, w = checkCubeWitness(n), cur = n === S.N;
        if (share > 0) g.rect(i - 0.34, 0, i - 0.04, share * 4, cur ? P.amber : P.cyan, { alpha: 0.85 });
        else g.rect(i - 0.34, 0, i - 0.04, 0.03, P.magenta, { alpha: 0.95 });
        g.rect(i + 0.04, 0, i + 0.34, w.holds ? 1 : 0, cur ? P.amber : P.violet, { alpha: 0.75 });
        g.text(i, 1.13, `N = ${n}`, cur ? P.amber : P.ink, { align: 'center', size: 10 });
        g.text(i + 0.19, 0.5, `q = ${w.denominator}`, P.ink, { align: 'center', size: 9 });
      });
      meta = L('左柱：模 8 解数份额 × 4；右柱：p₁³ + p₂³ + p₃³ = N q³ 成立', 'left bar: share of classes mod 8 that solve, × 4; right bar: p₁³ + p₂³ + p₃³ = N q³ holds');
    } else if (sc0 === 'confinement') {
      const g = kit.plot(cv, { x: [-0.6, 4.6], y: [0, 3.75], pad });
      g.axes({ xTicks: [], yTicks: [0, 1, 2, 3] });
      R3_KEYS.forEach((k, i) => {
        const ev = r3Eval(k), cur = k === S.r3;
        [[ev.cf[0], P.cyan, -0.27], [ev.cf[1], P.magenta, 0], [ev.cf[2], P.violet, 0.27]].forEach(([v, col, dx]) => { if (v > 0) g.rect(i + dx - 0.11, 0, i + dx + 0.11, v, col, { alpha: 0.85 }); });
        g.dot(i, ev.normF, cur ? P.amber : P.ink, cur ? 4 : 3);
        g.text(i, 3.5, { q: 'x', qq: 'x²', qbar: '3x²', meson: 'x · 3x²', rgb: '3 · x³' }[k], cur ? P.amber : P.ink, { align: 'center', size: 10.5 });
      });
      meta = L('青 c₀ · 品红 c₁ · 紫 c₂ · 点 = 范数', 'cyan c₀ · magenta c₁ · violet c₂ · dot = norm');
    } else if (sc0 === 'lorentz') {
      const g = kit.plot(cv, { x: [0, 1], y: [-1.15, 3.15], pad });
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [-1, 0, 1, 2, 3], xLabel: 'λ' });
      g.hline(0, P.violet, { dash: [4, 3] });
      const xs = Array.from({ length: 101 }, (_, i) => i / 100);
      g.line(xs.filter((x) => x <= 0.5).map((x) => [x, 4 * x * x - 1]), P.cyan, { width: 2.4 });
      g.line(xs.filter((x) => x >= 0.5).map((x) => [x, 4 * x * x - 1]), P.magenta, { width: 2.4 });
      g.dot(0.5, 0, P.violet, 4);
      const lp = Mx.pr.lamF;
      g.vline(lp, P.amber, { alpha: 0.85 }); g.dot(lp, Mx.pr.QF, P.amber, 3.6);
      g.text(0.04, -0.6, L('锥内 Q < 0', 'inside Q < 0'), P.cyan, { align: 'left', size: 10.5 });
      g.text(0.97, 2.2, L('锥外 Q > 0', 'outside Q > 0'), P.magenta, { align: 'right', size: 10.5 });
      meta = `λ = ${Mx.pr.lambda} · Q = ${Mx.pr.Q}`;
    } else {
      const g = kit.plot(cv, { x: [0, 130], y: [0, 12], pad });
      g.axes({ xTicks: [0, 8, 27, 64, 125], yTicks: [0, 4, 8, 12], xLabel: 'X' });
      const xs = Array.from({ length: 131 }, (_, i) => i);
      g.line(xs.map((x) => [x, Math.sqrt(x)]), P.magenta, { width: 2.2 });
      g.line(xs.map((x) => [x, Math.cbrt(x)]), P.cyan, { width: 2.2 });
      X_CHOICES.forEach((x) => { g.dot(x, Math.sqrt(x), x === S.X ? P.amber : P.magenta, 3); g.dot(x, Math.cbrt(x), x === S.X ? P.amber : P.cyan, 3); });
      g.vline(S.X, P.amber, { alpha: 0.7 });
      g.text(128, 10, 'm₂ = √X · θ₂ = 1/4', P.magenta, { align: 'right', size: 10.5 });
      g.text(128, 3.4, 'm₃ = X¹ᐟ³ · θ₃ = 1/3', P.cyan, { align: 'right', size: 10.5 });
      meta = `X = ${S.X} · √X = ${fix(Math.sqrt(S.X), 2)} · X¹ᐟ³ = ${Mx.H.m} · Re ρ = 1/2`;
    }
    $('plotMeta').innerHTML = meta;
  }

  // the progress field shares λ and its text with the rail label (#tau); drawText keeps both in step on scene changes
  const fLam = kit.field($('lamField'), { fmt: lamText, onInput: (v) => { leave(); clock.set(lamLive(v)); } });
  const paint = kit.painter(() => {
    const Mx = model();
    hudText(Mx); TRV.hudFit();
    drawStage(Mx); drawText(Mx); drawPlot(Mx);
  }, [stageEl, $('plot')]);

  /* ---------- the rail: λ ---------- */
  const playBtn = $('playBtn');
  // the lorentz probe publishes one λ on the 1/100 grid: the clock writes its raw t to #now, so put S.lam back
  const syncNowRange = () => { if (S.scene === 'lorentz' && $('now').value !== String(S.lam)) $('now').value = String(S.lam); };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.2, step: 0.05, loop: true,
    format: tauText,
    onChange: (t, C) => {
      // a paused lorentz probe lives on the 1/100 grid: snap the clock itself, so #now, #lamField and S.lam agree;
      // while playing the clock keeps its raw t (sub-hundredth frames accumulate) and only the published λ is snapped
      if (S.scene === 'lorentz' && !C.playing) {
        const ts = lamSnap(t);
        if (t !== ts) { C.set(ts); return; }
      }
      const eff = lamLive(t);
      S.lam = eff;
      syncNowRange();
      fLam.set(eff);
      if (S.scene === 'lorentz') { S.probe = probeKeyOf(probeOf(eff)); pChips.set(S.probe, true); }
      playBtn.textContent = C.playing ? '❚❚' : '▷'; playBtn.setAttribute('aria-pressed', String(C.playing)); paint();
    }
  });
  // kit.clock rewrites #now from its raw t on a language switch; keep the lorentz range on the published λ
  TRV.onLang(syncNowRange);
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
      // a key step from mid-playback starts from the λ on screen, not from the clock's raw sub-hundredth t
      if (S.scene === 'lorentz' && clock.playing && clock.t !== S.lam) clock.set(S.lam, true);
      stopBootPlay(); cards.mark(null);
    }
  }, true);

  /* ---------- controls ---------- */
  let booting = true;
  function leave() { stopBootPlay(); cards.mark(null); clock.pause(); }
  function showGroup() { document.querySelectorAll('#targetChips .grp').forEach((g) => { g.hidden = g.dataset.for !== S.scene; }); }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'shell'; sceneChips.set(S.scene, true); showGroup(); FITTED = null;
    if (S.scene === 'lorentz') {
      if (!clock.playing && clock.t !== lamSnap(clock.t)) clock.set(lamSnap(clock.t), true);
      S.lam = lamLive(clock.t);
      syncNowRange();
      fLam.set(S.lam);
      $('tau').innerHTML = tauText(S.lam);
      S.probe = probeKeyOf(probeOf(S.lam)); pChips.set(S.probe, true);
    } else {
      S.lam = clamp(clock.t, 0, 1);
      if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
      fLam.set(S.lam);
      $('tau').innerHTML = tauText(S.lam);
    }
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'math'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  function setS(v) { S.s = S_CHOICES.includes(String(v)) ? String(v) : '-2'; sChips.set(S.s, true); }
  function setN(v) { const n = Number(v); S.N = N_CHOICES.includes(n) ? n : 31; nChips.set(String(S.N), true); }
  function setR3(v) { S.r3 = R3_KEYS.includes(v) ? v : 'rgb'; rChips.set(S.r3, true); FITTED = null; }
  function setX(v) { const x = Number(v); S.X = X_CHOICES.includes(x) ? x : 64; xChips.set(String(S.X), true); }
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  const sChips = kit.chips($('sChips'), 's', (v) => { stopBootPlay(); cards.mark(null); setS(v); paint(); });
  const nChips = kit.chips($('nChips'), 'n', (v) => { stopBootPlay(); cards.mark(null); setN(v); paint(); });
  const rChips = kit.chips($('rChips'), 'r3', (v) => { stopBootPlay(); cards.mark(null); setR3(v); paint(); });
  const pChips = kit.chips($('pChips'), 'probe', (v) => { leave(); S.probe = PROBE_AT[v] != null ? v : 'null'; clock.set(PROBE_AT[S.probe]); });
  const xChips = kit.chips($('xChips'), 'x', (v) => { stopBootPlay(); cards.mark(null); setX(v); paint(); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'math' ? 'phys' : 'math'); });
  kit.keys({ l: () => setLens(S.lens === 'math' ? 'phys' : 'math') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'dimension-degree-split-fermat-cubic-shell': { scene: 'shell', s: '-2', play: true, still: 'end' },
    'legendre-mod8-gap-vs-rational-three-cubes': { scene: 'primes', N: 31, play: true, still: 'end' },
    'cubic-ring-r3-quark-triality-confinement': { scene: 'confinement', r3: 'rgb', play: true, still: 'end' },
    'circulant-determinant-emergent-lorentz-cone': { scene: 'lorentz', play: true, still: 0.5 },
    'zeta-cubed-hyperboloid-and-trilinear-attention': { scene: 'hyperboloid', X: 64, play: true, still: 'end' }
  };
  const NOTES = {
    'dimension-degree-split-fermat-cubic-shell': ['λ 把指数从 2 推到 3：青色体壳从紫色球面鼓出去，琥珀手柄沿虚线对角线从紫环 3x² = 1（x = 0.5774）走到青环 3x³ = 1（x = 0.6934）。地板上紫色四分之一圆的对角点是 2x² = 1。体壳上的青珠是有理点；过两个已知有理点——紫珠 P = (1/2, 2/3, 5/6) 与 Q(s) = (1, s, −s)——的虚线割线在琥珀环处交出第三个有理点 R(s)。', 'λ moves the exponent from 2 to 3: the cyan shell bulges out of the violet sphere, and the amber handle rides the dashed diagonal from the violet ring 3x² = 1 (x = 0.5774) to the cyan ring 3x³ = 1 (x = 0.6934). The diagonal point of the violet quarter circle on the floor is 2x² = 1. Cyan beads are rational points of the shell; the dashed secant through the two known rational points—the violet bead P = (1/2, 2/3, 5/6) and Q(s) = (1, s, −s)—meets the shell at a third rational point R(s) in the amber ring.'],
    'legendre-mod8-gap-vs-rational-three-cubes': ['左：紫色球面 x² + y² + z² = 31，下方的环把 3,840 个模 8 原始类按 a² + b² + c² − 31d² 的余数分成 8 根柱；扫完之后余数 0 的那一格（品红框）是空的，球面上没有有理点。右：青色体壳 x³ + y³ + z³ = 31，琥珀环圈出正有理点 (3/5, 29/15, 43/15)，9³ + 29³ + 43³ = 31 · 15³。按 N = 37，余数 0 的柱长出来，球面上出现 6² + 1² + 0² = 37。', 'Left: the violet sphere x² + y² + z² = 31 and below it a ring of 8 bars that sorts the 3,840 primitive classes mod 8 by the residue of a² + b² + c² − 31d²; after the scan the slot of residue 0 (magenta frame) is empty, and the sphere has no rational point. Right: the cyan shell x³ + y³ + z³ = 31, with the positive rational point (3/5, 29/15, 43/15) in the amber ring, 9³ + 29³ + 43³ = 31 · 15³. Press N = 37: the bar of residue 0 grows and 6² + 1² + 0² = 37 appears on the sphere.'],
    'cubic-ring-r3-quark-triality-confinement': ['竖直的柱是标量轴 ℚ · 1，品红圆盘是色平面 (x, x²)。三根各长 1/3 的管子 x³ 从色平面里转起来叠到柱上，变成青色，正好到 1：x³ + x³ + x³ = 1。按 q、qq、q̄，元素留在色平面里，柱是空的；按 qq̄，x · 3x² = 1 把柱填满。前面两排小柱是 Q<sub>em</sub> = diag(−1/3, −1/3, −1/3, 1, 0) 与 −4/7、−4/7、8/7，各自加起来为零。', 'The column is the scalar axis ℚ · 1, the magenta disc the colour plane (x, x²). Three tubes x³ of length 1/3 turn up out of the colour plane, stack on the column, turn cyan and reach exactly 1: x³ + x³ + x³ = 1. Press q, qq or q̄ and the element stays in the colour plane with the column empty; press qq̄ and x · 3x² = 1 fills the column. The two rows of small bars in front are Q<sub>em</sub> = diag(−1/3, −1/3, −1/3, 1, 0) and −4/7, −4/7, 8/7, each summing to zero.'],
    'circulant-determinant-emergent-lorentz-cone': ['青色的号角是 N₃ = 1，绕着紫色对角零直线 x₁ = x₂ = x₃ 转，向品红零平面 x₁ + x₂ + x₃ = 0 张开。e₁ = (1, 0, 0) 上的紫色双锥是 δt² + δv² − δu² = 0；它的轴是青色的 −1 本征方向。λ 推着探针从锥内（青）穿过锥面（λ = 1/2，(δt, δv, δu) = (3/5, 4/5, 1)，紫）到锥外（品红）。', 'The cyan horn is N₃ = 1; it turns about the violet diagonal null line x₁ = x₂ = x₃ and opens onto the magenta null plane x₁ + x₂ + x₃ = 0. The violet double cone at e₁ = (1, 0, 0) is δt² + δv² − δu² = 0, with the cyan eigendirection −1 as its axis. λ pushes the probe from inside the cone (cyan) through it (λ = 1/2, (δt, δv, δu) = (3/5, 4/5, 1), violet) to outside (magenta).'],
    'zeta-cubed-hyperboloid-and-trilinear-attention': ['格点 (n₁, n₂, n₃) 按 ln n / ln 64 画在三面墙围成的角里；品红三角面是 n₁n₂n₃ = Y，λ 让 Y 从 1 长到 64。紫色是中心立方体 [1, 4]³ 的 64 个点，远角 (4, 4, 4) 正好贴到面上；其余青色的点属于三个翼。一共 796 = 3 × 519 − 3 × 275 + 64 个。右边的 3 × 3 × 3 小块是三线性核 𝒯，紫色对角三块加起来是 3。', 'The lattice points (n₁, n₂, n₃) are drawn at ln n / ln 64 in a corner of three walls; the magenta triangle is n₁n₂n₃ = Y, and λ lets Y grow from 1 to 64. The 64 violet points form the core cube [1, 4]³, whose far corner (4, 4, 4) just touches the plane; the remaining cyan points belong to the three wings. In all there are 796 = 3 × 519 − 3 × 275 + 64. The 3 × 3 × 3 block on the right is the trilinear kernel 𝒯, whose three violet diagonal cells add up to 3.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'dimension-degree-split-fermat-cubic-shell': ['青色体壳在紫色球面外：对角线交球面于 0.5774、交体壳于 0.6934。', 'The cyan shell lies outside the violet sphere: the diagonal meets the sphere at 0.5774 and the shell at 0.6934.'],
    'legendre-mod8-gap-vs-rational-three-cubes': ['N = 31：余数 0 的格是空的，三立方却有正有理点。', 'N = 31: the residue 0 slot stays empty, yet three cubes have a positive rational point.'],
    'cubic-ring-r3-quark-triality-confinement': ['三份 1/3 从色平面转上标量轴，正好填到 1。', 'Three shares of 1/3 turn up from the colour plane and fill the scalar axis to 1.'],
    'circulant-determinant-emergent-lorentz-cone': ['e₁ 上的紫色零锥：探针 (δt, δv, δu) = (3/5, 4/5, 1) 正好在锥面上。', 'The violet null cone at e₁: the probe (δt, δv, δu) = (3/5, 4/5, 1) lies on it.'],
    'zeta-cubed-hyperboloid-and-trilinear-attention': ['n₁n₂n₃ ≤ 64：64 个紫色中心点加三个青色翼，共 796 个。', 'n₁n₂n₃ ≤ 64: 64 violet core points and three cyan wings, 796 in all.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.s != null) setS(p.s);
    if (p.N != null) setN(p.N);
    if (p.r3 != null) setR3(p.r3);
    if (p.X != null) setX(p.X);
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、在舞台右上角换 s、N、元素、探针或 X，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play: switch the scene, change s, N, the element, the probe or X top right on the stage, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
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
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe, cover, start ---------- */
  const stateNow = () => ({ preset: cards.current, scene: S.scene, lens: S.lens, targetN: S.N, r3StateKey: S.r3, probeKey: S.probe, cutoffX: S.X, sParam: secantOf(S.s).s, t: S.scene === 'lorentz' ? S.lam : clock.t, playing: clock.playing, lambda: S.lam });
  window.CUBIC_TERNARY_DEBUG = Object.freeze({
    get state() {
      const Mx = model();
      return JSON.parse(JSON.stringify(Object.assign(stateNow(), {
        shell: { p: Mx.sh.p, x: Mx.sh.tp, sphere: Mx.sh.t2, fermat: Mx.sh.t3, plane: Mx.sh.t1, det: Mx.sh.det, jet2: Mx.sh.jet2, secant: Mx.sec, unitPoints: UNIT_PTS.map((u) => ({ coords: u.q.map(qstr), sum: qstr(u.sum) })) },
        primes: { scan: Mx.m8, certificate: Mx.cert, witness: Mx.cw, r0State: r0State(Mx), plottedCubeWitnessKeys: LAST_PRIME_WITNESS_KEYS.slice() },
        ring: Mx.r3,
        cone: { probe: Mx.pr, eig: CONE.eig, H: CONE.H, factor: CONE.factor, zeros: CONE.zeros, freudenthal: CONE.freudenthal },
        hyper: { X: S.X, Y: Mx.Y, Yfloor: Mx.Yi, atY: Mx.Hy, atX: Mx.H, lit: Mx.lat.pts.filter((p) => p.prod <= Mx.Yi).length },
        camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME
      })));
    },
    get snapshot() {
      return JSON.parse(JSON.stringify({ state: stateNow(), frame: FRAME, labels: PLACED, hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }, key: $('roKey').textContent,
        readouts: ['roShell', 'roPrimes', 'roRing', 'roCone', 'roHyper'].map((id) => $(id).textContent) }));
    },
    checkCubeWitness, mod8Certificate, r3Eval, hessianProbe, hyperboloidD3, trilinearSample,
    secant: (s) => secantOf(s),
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      leave();
      if (o.scene != null) setScene(o.scene, true);
      if (o.lens != null) setLens(o.lens, true);
      if (o.sParam != null) setS(o.sParam);
      if (o.targetN != null) setN(o.targetN);
      if (o.r3StateKey != null) setR3(o.r3StateKey);
      if (o.cutoffX != null) setX(o.cutoffX);
      if (o.probeKey != null && PROBE_AT[o.probeKey] != null) clock.set(PROBE_AT[o.probeKey]);
      if (o.lambda != null) clock.set(clamp(o.lambda, 0, 1));
      paint();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle's anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; }
  });
  window.TRV_THUMB = () => { cards.pick('dimension-degree-split-fermat-cubic-shell'); clock.pause(); clock.set(1); sc.view([VIEWS.shell[0], VIEWS.shell[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial('dimension-degree-split-fermat-cubic-shell'));
  booting = false;
  paint();
})();
