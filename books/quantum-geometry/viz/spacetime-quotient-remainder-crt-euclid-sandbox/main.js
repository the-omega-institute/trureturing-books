/* OMEGA//SPACETIME-QR · 时空的商余创生 · Quotient–remainder generation of spacetime
   One rail, λ ∈ [0, 1], and one choice per scene drive five scenes drawn as lit solids (kit.solid):
     crt     the residue box of the moduli (m₁, m₂, m₃): cell (r₁, r₂, r₃) at x = r₃, y = r₂, z = r₁ (a wide, low box). λ places
             u = 0, 1, …, N − 1 one by one into its cell (u mod m₁, u mod m₂, u mod m₃); a click on a cell, the chips
             and the r + 1 buttons choose the inspected cell (choice: the moduli (3, 4, 5), (2, 3, 5) or (2, 4, 6)).
     proj    the probe v₀ = (2, 2, 3) and the blades dₓ = (1, 0, 0) and d: both orders Q_d Q_x and Q_x Q_d run two beats
             with d = (0, 1, 0), then d turns to the chosen direction and the remainders part by ΔR (choice: d).
     euclid  the a × b rectangle cut into squares by Euclidean division, beat k cutting q_k squares of side r_{k−1}
             (choice: (55, 34), (64, 8), (34, 21) or θ* against 1; Step and Reset walk the beats).
     sr      the rational Cayley split: the right triangle with legs (1 − u²)/(1 + u²) and 2u/(1 + u²) and hypotenuse 1,
             the squares on the legs, and a null cone with a worldline of speed 2u/(1 + u²) (λ = u).
     gr      the 64-slot board 64 = Q_grav + R_mass, the isotropic Schwarzschild throat drawn with its areal radius, the
             core 8 crossing it and expanding into 8 × 8 = 64 (a model), and a u64 die with parallel residue lanes
             against a serial division chain.
   Every number is computed on the page; integers and rationals are exact (BigInt). Colours come from TRV.palette at
   every frame: cyan, magenta, violet, ink and dim on the stage; amber only for the current choice (the ring of the
   inspected cell), the rail and the handle.
   Read-only probe: window.__SPACETIME_QR_LAB__ (also window.SPACETIME_QR_DEBUG). */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI;
  const O3 = [0, 0, 0];
  const SCENES = ['crt', 'proj', 'euclid', 'sr', 'gr'];
  const VIEWS = { crt: [-0.62, 0.55], proj: [0.52, 0.55], euclid: [-0.3, 0.84], sr: [-0.26, 0.2], gr: [-0.58, 0.3] };
  const SKY = v3.unit([0.35, -0.3, 0.88]);                 // a world-fixed direction that shades the lit bodies
  const SUBD = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).replace(/-/g, '₋').replace(/\d/g, (d) => SUBD[d]);
  const mn = (x) => String(x).replace(/-/g, '−');           // a true minus sign in the readable text
  const tup = (a) => `(${a.map(mn).join(', ')})`;
  const ease = (t) => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };
  const clone = (o) => JSON.parse(JSON.stringify(o));

  /* ---------- exact integers and rationals (BigInt) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  const bmod = (a, m) => ((a % m) + m) % m;
  /** The inverse of a mod m, or null when gcd(a, m) ≠ 1. */
  function binv(a, m) {
    let [r0, r1, s0, s1] = [bmod(a, m), m, 1n, 0n];
    while (r1) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; }
    return r0 === 1n ? bmod(s0, m) : null;
  }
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
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qsign = (a) => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);
  const qcmp = (a, b) => qsign(qsub(a, b));
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qstr = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`).replace(/-/g, '−');   // display: true minus sign
  const qasc = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);                      // audits: ASCII hyphen-minus
  const QZ = Q(0), Q1 = Q(1);
  const qdiv0 = (a, b) => (b.n === 0n ? QZ : qdiv(a, b));
  const qdot = (a, b) => a.reduce((s, x, i) => qadd(s, qmul(x, b[i])), QZ);
  const qvec = (v) => v.map(qparse);
  const kappa = (a, b) => qdiv0(qmul(qdot(a, b), qdot(a, b)), qmul(qdot(a, a), qdot(b, b)));
  const bargmann3 = (a, b, c) => qdiv0(qmul(qmul(qdot(a, b), qdot(b, c)), qdot(c, a)), qmul(qmul(qdot(a, a), qdot(b, b)), qdot(c, c)));
  /** detGram3(a, b, c) = 1 + 2·bargmann3 − κ(a, b) − κ(b, c) − κ(c, a), any number of components. */
  const detGram3 = (a, b, c) => qsub(qsub(qsub(qadd(Q1, qmul(Q(2), bargmann3(a, b, c))), kappa(a, b)), kappa(b, c)), kappa(c, a));
  /** A decimal expansion of a nonnegative rational, truncated to `digits` places. */
  function qdec(a, digits) {
    const s = 10n ** BigInt(digits), v = (a.n * s) / a.d, w = v / s, f = (v % s).toString().padStart(digits, '0');
    return `${w}.${f}`;
  }

  /* ---------- 1. the Chinese remainder lattice ---------- */
  const MODS = { 345: [3, 4, 5], 235: [2, 3, 5], 246: [2, 4, 6] };
  const MOD_KEYS = ['345', '235', '246'];
  const PAIR_IDX = [[0, 1], [0, 2], [1, 2]];
  const crtCache = new Map();
  /** The residue map u ↦ (u mod m₁, u mod m₂, u mod m₃) on u = 0 … m₁m₂m₃ − 1: its fibres, the pairwise gcds and,
      for pairwise-coprime moduli, the orthogonal idempotents eᵢ = (M/mᵢ)·((M/mᵢ)⁻¹ mod mᵢ) mod M. */
  function crtCore(m1, m2, m3) {
    const m = [m1, m2, m3].map((x) => Math.trunc(Number(x)));
    if (!m.every((x) => Number.isFinite(x) && x >= 2 && x <= 64)) throw new RangeError('crtAudit(m1, m2, m3) needs 2 <= mi <= 64');
    const key = m.join(',');
    if (crtCache.has(key)) return crtCache.get(key);
    const B = m.map(BigInt), N = B[0] * B[1] * B[2], n = Number(N);
    const gcds = PAIR_IDX.map(([i, j]) => bgcd(B[i], B[j]));
    const coprime = gcds.every((g) => g === 1n);
    const lcm2 = (a, b) => a / bgcd(a, b) * b, lcm = lcm2(lcm2(B[0], B[1]), B[2]);
    let cof = null, inv = null, idem = null;
    if (coprime) { cof = B.map((b) => N / b); inv = cof.map((c, i) => binv(c % B[i], B[i])); idem = cof.map((c, i) => (c * inv[i]) % N); }
    const pre = new Map();
    for (let u = 0; u < n; u++) { const k = `${u % m[0]},${u % m[1]},${u % m[2]}`; if (!pre.has(k)) pre.set(k, []); pre.get(k).push(u); }
    const cells = [], byKey = new Map();
    for (let a = 0; a < m[0]; a++) for (let b = 0; b < m[1]; b++) for (let c = 0; c < m[2]; c++) {
      const t = [a, b, c], k = t.join(','), compatible = PAIR_IDX.every(([i, j], q) => BigInt(t[i] - t[j]) % gcds[q] === 0n);
      const cell = { t, key: k, pre: pre.get(k) || [], compatible };
      cells.push(cell); byKey.set(k, cell);
    }
    const multiplicity = {};
    cells.forEach((c) => { multiplicity[c.pre.length] = (multiplicity[c.pre.length] || 0) + 1; });
    const C = {
      m, B, N, n, lcm, gcds, coprime, cof, inv, idem, cells, byKey, multiplicity,
      reached: pre.size, compatibleCount: cells.filter((c) => c.compatible).length, emptyCount: cells.filter((c) => !c.pre.length).length,
      maxMult: Math.max(...cells.map((c) => c.pre.length))
    };
    crtCache.set(key, C);
    return C;
  }
  const crtOf = (key) => crtCore(...MODS[key]);
  const resid = (C, u) => C.m.map((x) => ((u % x) + x) % x);
  /** What the inspected triple is: its preimages, its class mod lcm, the idempotent reconstruction (coprime moduli)
      or the first pair (i, j) with rᵢ ≢ rⱼ (mod gcd(mᵢ, mⱼ)). */
  function inspectCell(C, t) {
    const cell = C.byKey.get(t.join(','));
    if (!cell) return null;
    const out = { triple: t.slice(), compatible: cell.compatible, preimages: cell.pre.slice(), modulus: Number(C.lcm), residueClass: cell.pre.length ? cell.pre[0] % Number(C.lcm) : null, reconstruction: null, conflict: null };
    if (C.coprime) {
      const terms = C.idem.map((e, i) => e * BigInt(t[i])), sum = terms.reduce((s, x) => s + x, 0n);
      out.reconstruction = { idempotents: C.idem.map(String), terms: terms.map(String), sum: String(sum), value: Number(sum % C.N) };
    }
    if (!cell.compatible) {
      const q = PAIR_IDX.findIndex(([i, j], k) => BigInt(t[i] - t[j]) % C.gcds[k] !== 0n), [i, j] = PAIR_IDX[q];
      out.conflict = { i, j, mi: C.m[i], mj: C.m[j], gcd: Number(C.gcds[q]), ri: t[i], rj: t[j] };
    }
    return out;
  }
  function crtAudit(m1 = 3, m2 = 4, m3 = 5) {
    const C = crtCore(m1, m2, m3), out = {
      moduli: C.m.slice(), product: String(C.N), lcm: String(C.lcm), pairwiseGcd: C.gcds.map(String), pairwiseCoprime: C.coprime,
      cells: C.cells.length, reachedCells: C.reached, compatibleCells: C.compatibleCount, emptyCells: C.emptyCount, multiplicity: Object.assign({}, C.multiplicity),
      bijective: C.coprime && C.reached === C.cells.length && C.maxMult === 1, idempotents: null
    };
    if (C.coprime) {
      const N = C.N, e = C.idem;
      out.cofactors = C.cof.map(String); out.inverses = C.inv.map(String); out.idempotents = e.map(String);
      out.idempotentSum = String(e.reduce((s, x) => s + x, 0n)); out.idempotentSumModM = String(e.reduce((s, x) => s + x, 0n) % N);
      out.idempotentSquares = e.map((x) => (x * x) % N === x); out.idempotentProductsZero = PAIR_IDX.every(([i, j]) => (e[i] * e[j]) % N === 0n);
      out.unitVectors = e.map((x) => resid(C, Number(x)));
    }
    out.samples = [47, 55, 5, 17].map((u) => { const t = resid(C, u), I = inspectCell(C, t); return { u, triple: t, preimages: I.preimages, reconstruction: I.reconstruction }; });
    out.inconsistentExample = (() => { const c = C.cells.find((x) => !x.compatible); return c ? inspectCell(C, c.t) : null; })();
    return out;
  }
  const cellAudit = (m1, m2, m3, r1, r2, r3) => clone(inspectCell(crtCore(m1, m2, m3), [r1, r2, r3].map((x) => Math.trunc(Number(x)))));
  // the box: cell (r₁, r₂, r₃) at x = r₃, y = r₂, z = r₁, so the largest modulus runs across the stage (spacing CG, cube half-size CH)
  const CG = 0.36, CH = 0.15;
  const cellC = (C, t) => [(t[2] - (C.m[2] - 1) / 2) * CG, (t[1] - (C.m[1] - 1) / 2) * CG, t[0] * CG + CH];
  const boxOfMods = (C) => ({ x0: -C.m[2] * CG / 2, x1: C.m[2] * CG / 2, y0: -C.m[1] * CG / 2, y1: C.m[1] * CG / 2, z1: C.m[0] * CG });
  /** λ places u = 0 … filled − 1; the head is the last one placed (u = 0 before any). */
  function crtState(key, lam) {
    const C = crtOf(key), filled = Math.min(C.n, Math.floor(clamp(lam, 0, 1) * C.n + 1e-9));
    return { C, filled, head: Math.max(0, filled - 1) };
  }
  const crtAnchor = (lam) => { const st = crtState(S.mods, lam), p = cellC(st.C, resid(st.C, st.head)); return [p[0], p[1], p[2] + CH + 0.02]; };

  /* ---------- 2. commuting and tilted remainder blades ---------- */
  const BLADES = { ortho: ['0', '1', '0'], diag: ['1', '1', '0'], m2: ['1', '2', '0'] };
  const BLADE_KEYS = ['ortho', 'diag', 'm2'];
  const BLADE_ANGLE = { ortho: PI / 2, diag: PI / 4, m2: Math.atan2(2, 1) };
  const V0Q = qvec([2, 2, 3]), DXQ = qvec([1, 0, 0]);
  /** Q_d(v) = v − (⟨v, d⟩/⟨d, d⟩) d: the quotient ⟨v, d⟩/⟨d, d⟩ and the remainder. */
  const qproj = (v, d) => { const q = qdiv(qdot(v, d), qdot(d, d)); return { q, r: v.map((x, i) => qsub(x, qmul(q, d[i]))) }; };
  const projCache = new Map();
  function projCore(dIn) {
    const D = qvec(Array.isArray(dIn) ? dIn : BLADES[dIn] || BLADES.diag), key = D.map(qasc).join(',');
    if (qsign(qdot(D, D)) === 0) throw new RangeError('projectionAudit needs a nonzero direction');
    if (projCache.has(key)) return projCache.get(key);
    const a1 = qproj(V0Q, DXQ), a2 = qproj(a1.r, D), b1 = qproj(V0Q, D), b2 = qproj(b1.r, DXQ);
    const dR = a2.r.map((x, i) => qsub(x, b2.r[i]));
    // the commutator [Q_x, Q_d] on the standard basis
    const E = [qvec([1, 0, 0]), qvec([0, 1, 0]), qvec([0, 0, 1])];
    const commutes = E.every((e) => { const x = qproj(qproj(e, DXQ).r, D).r, y = qproj(qproj(e, D).r, DXQ).r; return x.every((c, i) => qeq(c, y[i])); });
    const idem = (d, v) => { const once = qproj(v, d).r, twice = qproj(once, d).r; return once.every((c, i) => qeq(c, twice[i])); };
    const out = {
      probe: V0Q.map(qasc), dx: DXQ.map(qasc), d: D.map(qasc), innerDxD: qasc(qdot(DXQ, D)), orthogonal: qsign(qdot(DXQ, D)) === 0,
      xFirst: { mid: a1.r.map(qasc), quotients: [qasc(a1.q), qasc(a2.q)], remainder: a2.r.map(qasc) },
      dFirst: { mid: b1.r.map(qasc), quotients: [qasc(b1.q), qasc(b2.q)], remainder: b2.r.map(qasc) },
      deltaR: dR.map(qasc), deltaRNormSq: qasc(qdot(dR, dR)), orderMatters: dR.some((x) => qsign(x) !== 0),
      commuteOnBasis: commutes, idempotentX: idem(DXQ, V0Q), idempotentD: idem(D, V0Q),
      quaternionTriadGram: qasc(detGram3(qvec([1, 0, 0, 0]), qvec([1, 1, 0, 0]), qvec([1, 0, 1, 0])))
    };
    projCache.set(key, out);
    return out;
  }
  const projectionAudit = (d = 'diag') => clone(projCore(d));
  const fproj = (v, d) => { const q = v3.dot(v, d) / v3.dot(d, d); return { q, r: v3.sub(v, v3.scale(d, q)) }; };
  const V0F = [2, 2, 3], DXF = [1, 0, 0];
  /** Two beats with d = (0, 1, 0) for λ ∈ [0, 0.4], a pause, then d turns to the chosen direction for λ ∈ [0.5, 1]. */
  function projState(key, lam) {
    const l = clamp(lam, 0, 1), beats = Math.min(2, l / 0.2), turn = ease((l - 0.5) / 0.5);
    const th = PI / 2 - (PI / 2 - BLADE_ANGLE[key]) * turn, d = [Math.cos(th), Math.sin(th), 0];
    const a1 = fproj(V0F, DXF), a2 = fproj(a1.r, d), b1 = fproj(V0F, d), b2 = fproj(b1.r, DXF);
    const head = (p0, p1, p2) => (beats <= 1 ? v3.lerp(p0, p1, beats) : v3.lerp(p1, p2, beats - 1));
    const dR = v3.sub(a2.r, b2.r);
    return { lam: l, beats, turn, th, d, a1, a2, b1, b2, aHead: head(V0F, a1.r, a2.r), bHead: head(V0F, b1.r, b2.r), dR, dR2: v3.dot(dR, dR) };
  }
  const SPW = 0.42;
  const PW = (p) => v3.scale(p, SPW);
  const projAnchor = (lam) => PW(projState(S.blade, lam).aHead);

  /* ---------- 3. the Euclidean clock ---------- */
  const PAIRS = { '55,34': [55, 34], '64,8': [64, 8], '34,21': [34, 21] };
  const PAIR_KEYS = ['55,34', '64,8', '34,21', 'theta'];
  const euCache = new Map();
  /** Euclidean division from (r₋₁, r₀) = (a, b): beat k does r_{k−2} = q_k · r_{k−1} + r_k, halting when r_L = 0. */
  function euclidCore(a, b) {
    const A = BigInt(Math.trunc(Number(a))), Bn = BigInt(Math.trunc(Number(b)));
    if (A < 1n || Bn < 1n) throw new RangeError('euclidAudit(a, b) needs a, b >= 1');
    const key = `${A},${Bn}`;
    if (euCache.has(key)) return euCache.get(key);
    const r = [A, Bn], beats = [];
    while (r[r.length - 1] !== 0n) {
      const k = beats.length + 1, dividend = r[k - 1], divisor = r[k], q = dividend / divisor, rem = dividend % divisor;
      beats.push({ k, dividend, divisor, q, r: rem }); r.push(rem);
    }
    const Ln = beats.length, gcd = r[Ln];
    // 1-based convergents [q₁; q₂, …, q_k] = p_k/Q_k
    const conv = []; let p0 = 1n, d0 = 0n, p1 = beats[0].q, d1 = 1n;
    conv.push([p1, d1]);
    for (let k = 2; k <= Ln; k++) { const q = beats[k - 1].q, p = q * p1 + p0, d = q * d1 + d0; [p0, d0, p1, d1] = [p1, d1, p, d]; conv.push([p, d]); }
    const dets = conv.map((c, i) => (i === 0 ? null : c[0] * conv[i - 1][1] - conv[i - 1][0] * c[1]));
    // the Bézout pair from the extended algorithm
    let [x0, y0, x1, y1, s0, s1] = [1n, 0n, 0n, 1n, A, Bn];
    while (s1) { const q = s0 / s1; [s0, s1] = [s1, s0 - q * s1]; [x0, x1] = [x1, x0 - q * x1]; [y0, y1] = [y1, y0 - q * y1]; }
    const E = { A, B: Bn, beats, r, L: Ln, gcd, conv, dets, bezout: [x0, y0] };
    euCache.set(key, E);
    return E;
  }
  function euclidAudit(a = 55, b = 34) {
    const E = euclidCore(a, b);
    return {
      start: [String(E.A), String(E.B)], beats: E.L, halted: true, gcd: String(E.gcd), lastNonzero: `r_${E.L - 1} = ${E.gcd}`,
      steps: E.beats.map((s) => ({ k: s.k, equation: `${s.dividend} = ${s.q} * ${s.divisor} + ${s.r}`, q: String(s.q), r: String(s.r) })),
      continuedFraction: E.beats.map((s) => String(s.q)), convergents: E.conv.map(([p, d]) => `${p}/${d}`),
      lastConvergentEqualsInput: E.conv[E.L - 1][0] * E.B === E.conv[E.L - 1][1] * E.A,
      determinants: E.dets.slice(1).map(String), determinantsAlternate: E.dets.slice(1).every((d, i) => d === ((i + 2) % 2 === 0 ? 1n : -1n)),
      convergentsCoprime: E.conv.every(([p, d]) => bgcd(p, d) === 1n),
      bezout: { x: String(E.bezout[0]), y: String(E.bezout[1]), holds: E.A * E.bezout[0] + E.B * E.bezout[1] === E.gcd }
    };
  }
  let histCache = null;
  /** Beat counts of every pair 1 ≤ b < a ≤ max (BigInt division, as in the audit). */
  function euclidHistogramCore(max = 64) {
    if (histCache && histCache.max === max) return histCache;
    const counts = [], maxPairs = []; let total = 0, maxL = 0;
    for (let a = 2; a <= max; a++) for (let b = 1; b < a; b++) {
      let x = BigInt(a), y = BigInt(b), Ln = 0;
      while (y) { [x, y] = [y, x % y]; Ln++; }
      counts[Ln] = (counts[Ln] || 0) + 1; total++;
      if (Ln > maxL) { maxL = Ln; maxPairs.length = 0; }
      if (Ln === maxL) maxPairs.push([a, b]);
    }
    histCache = { max, total, maxL, maxPairs, counts: Array.from({ length: maxL }, (_, i) => counts[i + 1] || 0) };
    return histCache;
  }
  const euclidHistogramAudit = (max = 64) => { const H = euclidHistogramCore(Math.max(2, Math.min(64, Math.trunc(Number(max))))); return { max: H.max, pairs: H.total, beatCounts: H.counts.slice(), maxBeats: H.maxL, maxPairs: H.maxPairs.map((p) => p.slice()), atLeastNine: H.counts.slice(8).reduce((s, x) => s + x, 0) }; };

  /* θ* = cos θ*: a rational interval from alternating Taylor partial sums, and the continued fraction both ends share */
  let dottieCache = null;
  function dottieCore() {
    if (dottieCache) return dottieCache;
    const SCALE = 1n << 60n, J = 14;
    /** [lower, upper] bounds of cos x for a rational x ∈ (0, 1): the partial sums S₁₃ ≤ cos x ≤ S₁₄. */
    const cosBounds = (x) => {
      const x2 = qmul(x, x); let term = Q1, s = Q1, lo = null, hi = null;
      for (let j = 1; j <= J; j++) {
        term = qdiv(qmul(term, x2), Q((2 * j - 1) * (2 * j)));
        s = j % 2 ? qsub(s, term) : qadd(s, term);
        if (j === J - 1) lo = s;
        if (j === J) hi = s;
      }
      return [lo, hi];
    };
    let lo = Q(1, 2), hi = Q1, steps = 0, undecided = false;
    for (let i = 0; i < 47; i++) {
      const mid = Q(((lo.n * SCALE) / lo.d + (hi.n * SCALE) / hi.d) / 2n, SCALE), [cl, cu] = cosBounds(mid);
      if (qcmp(cl, mid) > 0) lo = mid;                     // cos m > m: θ* lies above m
      else if (qcmp(cu, mid) < 0) hi = mid;                // cos m < m: θ* lies below m
      else { undecided = true; break; }
      steps++;
    }
    const cf = (a) => { let n = a.n, d = a.d; const out = []; while (d) { out.push(n / d); [n, d] = [d, n % d]; } return out; };
    const cl = cf(lo), ch = cf(hi);
    let k = 0;
    while (k < cl.length && k < ch.length && cl[k] === ch[k]) k++;
    // a prefix both ends continue past lies in one cylinder interval, and so does θ* between them
    const prefix = cl.slice(0, Math.min(k, cl.length - 1, ch.length - 1));
    const [l0, h0] = cosBounds(lo), [l1, h1] = cosBounds(hi);
    dottieCache = { lo, hi, width: qsub(hi, lo), steps, undecided, prefix, cfLo: cl, cfHi: ch, checks: { cosLoAboveLo: qcmp(l0, lo) > 0, cosHiBelowHi: qcmp(h1, hi) < 0 }, _b: [h0, l1] };
    return dottieCache;
  }
  function dottieCFAudit() {
    const D = dottieCore();
    return {
      lower: qasc(D.lo), upper: qasc(D.hi), lowerDecimal: qdec(D.lo, 18), upperDecimal: qdec(D.hi, 18), widthIsTwoToMinus48: qeq(D.width, Q(1n, 1n << 48n)),
      bisections: D.steps, undecided: D.undecided, certifiedPrefix: D.prefix.map(String), prefixLength: D.prefix.length,
      firstEight: D.prefix.slice(0, 8).map(String), cosLowerAboveLower: D.checks.cosLoAboveLo, cosUpperBelowUpper: D.checks.cosHiBelowHi
    };
  }
  const THETA = (() => { let x = 0.739; for (let i = 0; i < 60; i++) x -= (Math.cos(x) - x) / (-Math.sin(x) - 1); return x; })();
  const DOTTIE_Q8 = () => dottieCore().prefix.slice(0, 8).map(Number);
  /** The drawing of a pair: the quotients, the remainders r₋₁ … r_L (floats), and per beat its squares and the
      rectangle left after it, in rectangle units ([0, a] × [0, b]). θ* shows its first 8 beats. */
  const layCache = new Map();
  function euclidLayout(key) {
    if (layCache.has(key)) return layCache.get(key);
    let a, b, qs, rs, E = null;
    if (key === 'theta') {
      a = THETA; b = 1; qs = DOTTIE_Q8(); rs = [a, b];
      qs.forEach((q, i) => rs.push(rs[i] - q * rs[i + 1]));
    } else {
      [a, b] = PAIRS[key]; E = euclidCore(a, b); qs = E.beats.map((s) => Number(s.q)); rs = E.r.map(Number);
    }
    let x0 = 0, y0 = 0, w = a, h = b;
    const beats = qs.map((q, i) => {
      const k = i + 1, squares = [];
      if (k % 2) { const s = h; for (let j = 0; j < q; j++) squares.push([x0 + j * s, y0, s]); x0 += q * s; w = rs[k + 1]; }
      else { const s = w; for (let j = 0; j < q; j++) squares.push([x0, y0 + j * s, s]); y0 += q * s; h = rs[k + 1]; }
      return { k, q, squares, rect: [x0, y0, w, h] };
    });
    const lay = { key, a, b, qs, rs, beats, E, theta: key === 'theta', sc: 2.4 / Math.max(a, b) };
    layCache.set(key, lay);
    return lay;
  }
  const HK = (k) => 0.08 + 0.065 * k;                         // the height of the squares cut at beat k (a drawing choice)
  function euclidState(key, lam) {
    const lay = euclidLayout(key), n = lay.beats.length, s = clamp(lam, 0, 1) * n;
    const done = Math.min(n, Math.floor(s + 1e-9)), f = done >= n ? 0 : clamp(s - done, 0, 1);
    return { lay, n, done, f };
  }
  const EW = (lay, x, y, z) => [(x - lay.a / 2) * lay.sc, (y - lay.b / 2) * lay.sc, z];
  function euclidAnchor(lam) {
    const { lay, n, done, f } = euclidState(S.pair, lam);
    const k = done >= n ? n : done + 1, bt = lay.beats[k - 1], hgt = k <= done ? HK(k) : f * HK(k);
    if (!bt || !bt.squares.length) { const r = done ? lay.beats[done - 1].rect : [0, 0, lay.a, lay.b]; return EW(lay, r[0] + r[2] / 2, r[1] + r[3] / 2, 0.05); }
    const sq = bt.squares[bt.squares.length - 1];
    return EW(lay, sq[0] + sq[2] / 2, sq[1] + sq[2] / 2, Math.max(0.02, hgt) + 0.01);
  }

  /* ---------- 4. the constant dividend: the rational Cayley split ---------- */
  /** u = p/q: v/c = 2u/(1 + u²), Δτ/Δt = (1 − u²)/(1 + u²), κ_time + κ_space = 1 exactly. */
  function cayleyCore(uIn) {
    const u = qparse(uIn), u2 = qmul(u, u), den = qadd(Q1, u2);
    const tau = qdiv(qsub(Q1, u2), den), beta = qdiv(qmul(Q(2), u), den), kt = qmul(tau, tau), ks = qmul(beta, beta);
    return { u, tau, beta, kt, ks, sum: qadd(kt, ks) };
  }
  const cayleyAudit = (u = '1/3') => { const c = cayleyCore(u); return { u: qasc(c.u), beta: qasc(c.beta), properTimeRatio: qasc(c.tau), kappaTime: qasc(c.kt), kappaSpace: qasc(c.ks), sum: qasc(c.sum), sumIsOne: qeq(c.sum, Q1), inRange: qsign(c.u) >= 0 && qcmp(c.u, Q1) <= 0 }; };
  const U_KEYS = ['0', '1/3', '1/2', '1'];
  /** λ as an exact rational when it is one of small denominator (the chips and the still frame), else null. */
  function exactU(lam) {
    for (let d = 1; d <= 12; d++) { const n = Math.round(lam * d); if (Math.abs(lam - n / d) < 1e-9) return Q(n, d); }
    return null;
  }
  function srState(lam) {
    const u = clamp(lam, 0, 1), d = 1 + u * u;
    return { u, beta: 2 * u / d, tau: (1 - u * u) / d, exact: exactU(u) };
  }
  const KS = 1.25, CONE = { apex: [-2.65, 0, -0.9], h: 1.2 };
  const srAnchor = (lam) => { const s = srState(lam); return [s.beta * KS, 0, s.tau * KS]; };

  /* ---------- 5. the 64-slot frame, the throat and the u64 die ---------- */
  const GS = 0.2, GH = 0.08, ZB = 0.74, ZL = -0.84;
  const slotXY = (i) => [((i % 8) - 3.5) * GS, (Math.floor(i / 8) - 3.5) * GS];
  // time-quotient slots are the innermost ones: the core 8 is the central 2 × 4 block
  const SLOT_ORDER = Array.from({ length: 64 }, (_, i) => i).sort((a, b) => {
    const k = (i) => ((i % 8) - 3.5) ** 2 + 4 * (Math.floor(i / 8) - 3.5) ** 2;
    return k(a) - k(b) || a - b;
  });
  const CORE8 = SLOT_ORDER.slice(0, 8);
  function gravityCore(Rin) {
    const R = Math.trunc(Number(Rin));
    if (!(R >= 8 && R <= 56)) throw new RangeError('gravityAudit(R) needs 8 <= R <= 56');
    const Qg = 64 - R, eps = Q(Qg, 64);
    return { R, Q: Qg, sum: R + Qg, eps, atThroat: Qg === 8 };
  }
  /** The isotropic Schwarzschild slice with M = 1: areal radius r(1 + 1/(2r))² = (2r + 1)²/(4r), inversion 1/(4r). */
  const areal = (r) => qdiv(qmul(qadd(qmul(Q(2), r), Q1), qadd(qmul(Q(2), r), Q1)), qmul(Q(4), r));
  const inversion = (r) => qdiv(Q1, qmul(Q(4), r));
  const psi = (r) => qadd(Q1, qdiv(Q1, qmul(Q(2), r)));
  function gravityAudit(R = 56) {
    const g = gravityCore(R), q4 = (x) => qmul(qmul(x, x), qmul(x, x));
    const samples = ['1/16', '1/8', '1/4', '1/2', '1', '2', '4'].map((s) => {
      const r = qparse(s), i = inversion(r), di = qdiv(Q(-1), qmul(Q(4), qmul(r, r)));
      return {
        r: qasc(r), inverse: qasc(i), arealRadius: qasc(areal(r)), arealAtInverse: qasc(areal(i)), arealPreserved: qeq(areal(r), areal(i)),
        conformal: qeq(qmul(q4(psi(i)), qmul(di, di)), q4(psi(r))), involution: qeq(inversion(i), r), atLeast2M: qcmp(areal(r), Q(2)) >= 0
      };
    });
    return {
      rMass: g.R, qGrav: g.Q, total: g.sum, epsilon: qasc(g.eps), throatFrame: g.atThroat, renormalized: g.atThroat ? 8 * 8 : null,
      frames: [8, 32, 56].map((r) => ({ rMass: r, qGrav: 64 - r, epsilon: qasc(Q(64 - r, 64)) })),
      throat: { M: '1', minimumAt: '1/2', minimumArealRadius: qasc(areal(Q(1, 2))), equalsTwoM: qeq(areal(Q(1, 2)), Q(2)), samples },
      u64: { residuesOf55: resid(crtOf('345'), 55), parallelCycles: 1, serialDivisions: euclidCore(55, 34).L },
      gravitonPolarizations: [3, 4, 5].map((D) => ({ D, count: (D - 2) * (D - 1) / 2 - 1 }))
    };
  }
  function grState(lam) {
    const l = clamp(lam, 0, 1);
    const R = l <= 0.75 ? Math.min(56, 8 + Math.floor(64 * l + 1e-9)) : 56;
    const f = l <= 0.75 ? 0 : (l - 0.75) / 0.25;
    return { lam: l, R, Q: 64 - R, f, flipping: f > 0 };
  }
  // the throat: radius ST · areal(r), height ST · 1.2 · ln(2r), r from 1/16 to 4 (log-uniform, symmetric under r ↦ 1/(4r))
  const ST = 0.2, THZ = 1.2;
  const throatPt = (uu, ph) => { const r = 2 ** (-4 + 6 * uu), R = (2 * r + 1) ** 2 / (4 * r); return [ST * R * Math.cos(ph), ST * R * Math.sin(ph), ST * THZ * Math.log(2 * r)]; };
  const DIE = { x0: 1.34, x1: 2.34, y0: -0.98, y1: 0.98, z0: -0.46, z1: -0.3 };
  const cycleY = (c) => [DIE.y0 + 0.06 + c * 0.225, DIE.y0 + 0.06 + c * 0.225 + 0.19];
  /** Where the core cube i is during the flip, and where the child (i, c) of the expansion is. */
  function coreAt(i, f) {
    const [x, y] = slotXY(CORE8[i]), g = ease(f / 0.5);
    return [x, y, ZB + (ZL - ZB) * g];
  }
  function childAt(i, c, f) {
    const a = coreAt(i, 1), b = slotXY(i * 8 + c), g = ease((f - 0.5) / 0.5);
    return [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g, ZL];
  }
  function grAnchor(lam) {
    const st = grState(lam);
    if (!st.flipping) { const i = SLOT_ORDER[Math.min(63, st.Q)], [x, y] = slotXY(i); return [x, y, ZB + 0.2]; }
    if (st.f <= 0.5) { const p = coreAt(0, st.f); return [p[0], p[1], p[2] + 0.1]; }
    const p = childAt(0, 0, st.f); return [p[0], p[1], p[2] + 0.12];
  }

  /* ---------- state ---------- */
  const S = { scene: 'crt', lens: 'math', lam: 1, mods: '345', sel: [2, 3, 2], blade: 'diag', pair: '55,34' };
  function model() {
    return { lam: S.lam, cr: crtState(S.mods, S.lam), pj: projState(S.blade, S.lam), eu: euclidState(S.pair, S.lam), sr: srState(S.lam), gr: grState(S.lam) };
  }

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probe = document.createElement('div'); probe.hidden = true; probe.style.position = 'absolute'; tagBox.appendChild(probe);
  const options = { canvas: $('cv'), yaw: VIEWS.crt[0], pitch: VIEWS.crt[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
    for (const el of [$('hudTl'), $('choiceChips')]) { const b = boxOf(el, sr); if (b) out.push(b); }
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
  const pushCube = (m, c, h, z0, z1) => pushBox(m, c[0] - h, c[0] + h, c[1] - h, c[1] + h, z0 == null ? c[2] - h : z0, z1 == null ? c[2] + h : z1);
  const mesh = () => ({ vertices: [], faces: [] });
  const polyIf = (k, m, s) => { if (m.faces.length) sc.poly(k, m, s); };
  const floorRamp = { value: (u, v) => u - 0.7 * v, colors: [P.faint, P.dim], range: [-0.8, 1], grid: { every: [1, 1], color: P.ink, alpha: 0.12 }, pick: false };

  /* scene layouts: the fit points of each scene (independent of λ, so the frame holds while the rail plays) */
  const FIT = {
    crt: () => { const b = boxOfMods(crtOf(S.mods)), m = 0.16, out = []; for (const x of [b.x0 - m, b.x1 + m]) for (const y of [b.y0 - m, b.y1 + m]) for (const z of [-0.02, b.z1 + 0.05]) out.push([x, y, z]); return out; },
    proj: () => [[-1.5, -1.5, -0.45], [2.5, -1.5, -0.45], [2.5, 2.5, -0.45], [-1.5, 2.5, -0.45], [-1.5, -1.5, 3.3], [2.5, -1.5, 3.3], [2.5, 2.5, 3.3], [-1.5, 2.5, 3.3], [0, 0, 3.45], [2, 2, 3.2], [-1.2, 1.2, 3.1], [0, -1.5, 3.3], [0, 1.5, 3.3]].map(PW),
    euclid: () => { const lay = euclidLayout(S.pair), out = [], [x0, y0] = EW(lay, 0, 0, 0), [x1, y1] = EW(lay, lay.a, lay.b, 0); for (const x of [x0 - 0.3, x1 + 0.3]) for (const y of [y0 - 0.3, y1 + 0.3]) for (const z of [-0.075, HK(lay.beats.length) + 0.04]) out.push([x, y, z]); return out; },
    sr: () => [[-1.45, 0, -1.45], [1.95, 0, -1.45], [1.95, 0, 1.6], [-1.45, 0, 1.95], [CONE.apex[0] - CONE.h, 0, CONE.apex[2] + CONE.h], [CONE.apex[0] + CONE.h, 0, CONE.apex[2] + CONE.h], [CONE.apex[0], CONE.h, CONE.apex[2] + CONE.h], [CONE.apex[0], -CONE.h, CONE.apex[2] + CONE.h], CONE.apex],
    gr: () => { const out = []; for (const x of [-0.82, 0.82]) for (const y of [-0.82, 0.82]) out.push([x, y, ZB + 0.2], [x, y, ZL - 0.04]); for (const a of [0, PI / 2, PI, 1.5 * PI]) out.push(throatPt(1, a), throatPt(0, a)); out.push([DIE.x1, DIE.y0, DIE.z0], [DIE.x1, DIE.y1, DIE.z0], [DIE.x1, DIE.y1, DIE.z1 + 0.12]); return out; }
  };
  const fitCache = new Map();
  const fitPts = () => { const k = `${S.scene}|${S.scene === 'crt' ? S.mods : S.scene === 'euclid' ? S.pair : ''}`; if (!fitCache.has(k)) fitCache.set(k, FIT[S.scene]()); return fitCache.get(k); };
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

  let FRAME = null, FITTED = null, dragging = null, AVOID = [];
  function drawStage(Mx) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight, thumb = TRV.thumbMode;
    const huds = thumb ? [] : hudBoxes();
    const area = thumb ? { x: 24, y: 24, w: W - 48, h: H - 48 } : safeRect(W, H, huds);
    if (!dragging || !FITTED) { FITTED = { area }; fitTo(area, W, H); }
    OBST = huds.slice(); BOUNDS = { x: 6, y: 6, w: W - 12, h: H - 12 }; LB = []; AVOID = [];
    const tags = [];
    const at = (p, html, cls, pri, dir, near) => { if (!thumb) tags.push({ p, html, cls, pri, dir, near }); };
    sc.begin();
    const anchor = S.scene === 'crt' ? drawCrt(Mx, at) : S.scene === 'proj' ? drawProj(Mx, at) : S.scene === 'euclid' ? drawEuclid(Mx, at) : S.scene === 'sr' ? drawSr(Mx, at) : drawGr(Mx, at);
    sc.end();
    const hq = anchor && !thumb ? sc.p(anchor) : null;
    if (hq) OBST.push({ x: hq[0] - 18, y: hq[1] - 18, w: 36, h: 36 });
    for (const [p, r] of AVOID) { const q = sc.p(p); OBST.push({ x: q[0] - r, y: q[1] - r, w: 2 * r, h: 2 * r }); }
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

  /* -- scene 1: the residue lattice -- */
  const SEL_U = { u47: 47, u55: 55 }, SEL_T = { c115: [1, 1, 5], c100: [1, 0, 0] };
  const SEL_KEYS = ['u47', 'u55', 'c115', 'c100'];
  const selOfKey = (C, k) => (k in SEL_U ? resid(C, SEL_U[k]) : SEL_T[k] && SEL_T[k].every((x, i) => x < C.m[i]) ? SEL_T[k].slice() : null);
  function selKeyOf(C, t) {
    for (const k of SEL_KEYS) { if (k[0] === 'c' && S.mods !== '246') continue; const s = selOfKey(C, k); if (s && s.join(',') === t.join(',')) return k; }
    return null;
  }
  function drawCrt(Mx, at) {
    const { C, filled, head } = Mx.cr, b = boxOfMods(C), phys = S.lens === 'phys', sel = S.sel.join(',');
    sc.surface('crt-floor', (u, v) => [b.x0 - 0.14 + (b.x1 - b.x0 + 0.28) * u, b.y0 - 0.14 + (b.y1 - b.y0 + 0.28) * v, -0.012], Object.assign({ u: [0, 1], v: [0, 1], nu: 8, nv: 8 }, floorRamp));
    // the frame of the box
    const z1 = b.z1, E = [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]];
    for (const z of [0, z1]) sc.line(E.map(([x, y]) => [x, y, z]), { color: P.ink, width: 1, alpha: 0.5, close: true });
    for (const [x, y] of E) sc.line([[x, y, 0], [x, y, z1]], { color: P.ink, width: 1, alpha: 0.5 });
    const g = { cy: mesh(), mg: mesh(), vi: mesh(), gh: mesh(), mgh: mesh(), vgh: mesh() };
    const slab = (c, k, n) => { const h0 = c[2] - CH, span = 2 * CH, gap = 0.014, hh = (span - (n - 1) * gap) / n; return [h0 + k * (hh + gap), h0 + k * (hh + gap) + hh]; };
    for (const cell of C.cells) {
      const c = cellC(C, cell.t), isSel = cell.key === sel;
      if (!cell.pre.length) { pushCube(isSel ? g.vgh : g.mgh, c, CH); continue; }
      const n = cell.pre.length;
      cell.pre.forEach((u, k) => {
        const [z0, z1b] = n > 1 ? slab(c, k, n) : [c[2] - CH, c[2] + CH], hit = u < filled;
        const grp = isSel ? (hit ? g.vi : g.vgh) : !hit ? g.gh : k === 0 ? g.cy : g.mg;
        pushCube(grp, c, CH, z0, z1b);
      });
    }
    polyIf('crt-gh', g.gh, { color: P.dim, edges: P.ink });
    polyIf('crt-mgh', g.mgh, { color: P.magenta, alpha: 0.16, edges: P.magenta });
    polyIf('crt-vgh', g.vgh, { color: P.violet, alpha: 0.28, edges: P.violet });
    polyIf('crt-cy', g.cy, { color: P.cyan, edges: P.ink });
    polyIf('crt-mg', g.mg, { color: P.magenta, edges: P.ink });
    polyIf('crt-vi', g.vi, { color: P.violet, edges: P.ink });
    // the inspected cell (amber ring: the current choice) and the head of the sweep
    const sc0 = cellC(C, S.sel), top = [sc0[0], sc0[1], sc0[2] + CH + 0.01];
    sc.ring(top, { key: 'crt-sel', color: P.amber, r: 12, normal: [0, 0, 1] });
    AVOID.push([top, 13]);
    const ht = resid(C, head), hc = cellC(C, ht);
    if (filled > 0) sc.bead([hc[0], hc[1], hc[2] + CH + 0.02], { key: 'crt-head', color: P.violet, r: 3.6 });
    // labels
    const I = inspectCell(C, S.sel);
    let selText;
    if (C.coprime) selText = phys ? L(`空间点 ${tup(S.sel)} ← u = ${I.preimages[0]}`, `point ${tup(S.sel)} of space ← u = ${I.preimages[0]}`) : `${tup(S.sel)} ← u = ${I.preimages[0]}`;
    else if (I.compatible) selText = `${tup(S.sel)} ← ${I.preimages.join(', ')}`;
    else selText = L(`${tup(S.sel)}：无解`, `${tup(S.sel)}: no solution`);
    at(top, selText, 'raw c-vi backed', 10, [0.7, -1]);
    if (filled > 0 && ht.join(',') !== sel) at([hc[0], hc[1], hc[2] + CH], `u = ${head} ↦ ${tup(ht)}`, 'raw c-ik backed small', 8, [-0.8, -0.6]);
    if (S.mods === '345' && sel !== '1,3,0') { const c55 = cellC(C, [1, 3, 0]); at([c55[0], c55[1], c55[2] + CH], `55 ↦ (1, 3, 0)`, 'raw c-cy backed small', 6, [0.6, 0.8]); }
    at([(b.x0 + b.x1) / 2, b.y0 - 0.14, 0], phys ? `x = u mod ${C.m[2]}` : `r₃ = u mod ${C.m[2]}`, 'raw c-dm small', 3, [-0.3, 1]);
    at([b.x1 + 0.14, (b.y0 + b.y1) / 2, 0], phys ? `y = u mod ${C.m[1]}` : `r₂ = u mod ${C.m[1]}`, 'raw c-dm small', 3, [1, 0.4]);
    at([b.x0 - 0.04, b.y0 - 0.04, z1 / 2], phys ? `z = u mod ${C.m[0]}` : `r₁ = u mod ${C.m[0]}`, 'raw c-dm small', 3, [-1, 0]);
    return crtAnchor(S.lam);
  }

  /* -- scene 2: commuting and tilted blades -- */
  function drawProj(Mx, at) {
    const st = Mx.pj, phys = S.lens === 'phys', A = projCore(S.blade), O = projCore('ortho');
    sc.surface('pj-floor', (u, v) => PW([-1.5 + 4 * u, -1.5 + 4 * v, -0.04]), Object.assign({ u: [0, 1], v: [0, 1], nu: 8, nv: 8 }, floorRamp));
    const ped = mesh(), [px0, py0, pz0] = PW([-1.5, -1.5, -0.45]), [px1, py1, pz1] = PW([2.5, 2.5, -0.07]);
    pushBox(ped, px0, px1, py0, py1, pz0, pz1);
    sc.poly('pj-ped', ped, { color: P.dim, edges: P.ink });
    // two coordinate panes on the far side of the current view (they swap sides as the camera turns, so they never hide the vectors)
    const cam = camAxes().D, wx = cam[0] < 0 ? 2.5 : -1.5, wy = cam[1] < 0 ? 2.5 : -1.5;
    const pane = Object.assign({ u: [0, 1], v: [0, 1], nu: 8, nv: 7 }, floorRamp, { value: (u, v) => 0.7 * u - v });
    sc.surface('pj-wx', (u, v) => PW([wx, -1.5 + 4 * u, -0.04 + 3.34 * v]), pane);
    sc.surface('pj-wy', (u, v) => PW([-1.5 + 4 * u, wy, -0.04 + 3.34 * v]), pane);
    sc.arrow(O3, PW([2.9, 0, 0]), { color: P.dim, width: 1.3, headSize: 8 });
    sc.arrow(O3, PW([0, 2.9, 0]), { color: P.dim, width: 1.3, headSize: 8 });
    sc.arrow(O3, PW([0, 0, 3.4]), { color: P.dim, width: 1.3, headSize: 8 });
    // the two blades: the planes dₓ⊥ = {x = 0} and d⊥ (glass), and the directions dₓ and d (ink) on the floor
    const dp = [-st.d[1], st.d[0], 0], glass = { u: [0, 1], v: [0, 1], nu: 4, nv: 4, color: P.dim, alpha: 0.13, grid: { every: [1, 1], color: P.ink, alpha: 0.22 }, pick: false };
    sc.surface('pj-px', (u, v) => PW([0, -1.5 + 4 * u, 3.3 * v]), glass);
    sc.surface('pj-pd', (u, v) => PW(v3.add(v3.scale(dp, -1.8 + 3.6 * u), [0, 0, 3.3 * v])), glass);
    sc.arrow(O3, PW([1.35, 0, 0]), { color: P.ink, width: 2.4, headSize: 9 });
    sc.arrow(O3, PW(v3.scale(st.d, 1.35)), { color: P.ink, width: 2.4, headSize: 9 });
    // the probe
    sc.arrow(O3, PW(V0F), { color: P.violet, width: 3, headSize: 11 });
    sc.bead(PW(V0F), { key: 'pj-v0', color: P.violet, r: 5 });
    // order A (dₓ first, solid) and order B (d first, dashed): magenta = the component removed, cyan = what is left
    const chain = (p1, p2, head, dash, key) => {
      const done1 = st.beats >= 1, s = { color: P.magenta, width: 2.4, headSize: 9 };
      if (dash) s.dash = [5, 4];
      if (st.beats > 0.02) sc.arrow(PW(V0F), PW(done1 ? p1 : head), s);
      if (done1) sc.bead(PW(p1), { key: `${key}1`, color: P.cyan, r: 4 });
      if (st.beats > 1.02) sc.arrow(PW(p1), PW(st.beats >= 2 ? p2 : head), s);
      if (st.beats >= 2) { sc.arrow(O3, PW(p2), Object.assign({ color: P.cyan, width: 2.4, headSize: 9 }, dash ? { dash: [5, 4] } : {})); sc.bead(PW(p2), { key: `${key}2`, color: P.cyan, r: 5.4 }); }
    };
    chain(st.a1.r, st.a2.r, st.aHead, false, 'pj-a');
    chain(st.b1.r, st.b2.r, st.bHead, true, 'pj-b');
    if (st.beats >= 2 && st.dR2 > 1e-4) sc.arrow(PW(st.b2.r), PW(st.a2.r), { color: P.magenta, width: 3.4, headSize: 11 });
    // labels
    const exact = S.lam >= 0.999 ? A : st.beats >= 2 && st.turn <= 0 ? O : null;
    const vtx = (f, e) => (e ? tup(e) : `(${f.map((x) => fix(Math.abs(x) < 5e-4 ? 0 : x, 2)).join(', ')})`);
    const dName = S.lam >= 0.999 ? tup(A.d) : st.turn > 0 ? `θ = ${fix(st.th * 180 / PI, 1)}°` : '(0, 1, 0)';
    at(PW(V0F), phys ? L('输入 v₀ = (2, 2, 3)', 'input v₀ = (2, 2, 3)') : 'v₀ = (2, 2, 3)', 'raw c-vi backed small', 7, [0.6, -1]);
    at(PW([1.35, 0, 0]), 'dₓ = (1, 0, 0)', 'raw c-ik small', 4, [1, 0.6]);
    at(PW(v3.scale(st.d, 1.35)), `d = ${dName}`, 'raw c-ik small', 5, [-0.4, 1]);
    if (st.beats >= 2) {
      const same = st.dR2 <= 1e-4;
      at(PW(st.a2.r), same ? `Q<sub>d</sub>Q<sub>x</sub>v₀ = Q<sub>x</sub>Q<sub>d</sub>v₀ = ${vtx(st.a2.r, exact && exact.xFirst.remainder)}` : `Q<sub>d</sub>Q<sub>x</sub>v₀ = ${vtx(st.a2.r, exact && exact.xFirst.remainder)}`, 'raw c-cy backed', 10, [-1, -0.6]);
      if (!same) {
        at(PW(st.b2.r), `Q<sub>x</sub>Q<sub>d</sub>v₀ = ${vtx(st.b2.r, exact && exact.dFirst.remainder)}`, 'raw c-cy backed', 9, [1, -0.4]);
        at(PW(v3.lerp(st.a2.r, st.b2.r, 0.5)), `ΔR = ${vtx(st.dR, exact && exact.deltaR)}`, 'raw c-mg backed', 9, [0, 1]);
      }
    } else if (st.beats > 0.02) at(PW(st.aHead), L(`第 ${Math.min(2, Math.floor(st.beats) + 1)} 拍`, `beat ${Math.min(2, Math.floor(st.beats) + 1)}`), 'raw c-mg backed small', 8, [-1, 0]);
    return projAnchor(S.lam);
  }

  /* -- scene 3: the Euclidean clock -- */
  function drawEuclid(Mx, at) {
    const { lay, n, done, f } = Mx.eu, phys = S.lens === 'phys', X = (x, y, z) => EW(lay, x, y, z);
    const base = mesh(), [bx0, by0] = X(0, 0, 0), [bx1, by1] = X(lay.a, lay.b, 0);
    pushBox(base, bx0, bx1, by0, by1, -0.06, -0.004);
    sc.poly('eu-base', base, { color: P.violet, edges: P.ink });
    sc.surface('eu-floor', (u, v) => [bx0 - 0.3 + (bx1 - bx0 + 0.6) * u, by0 - 0.3 + (by1 - by0 + 0.6) * v, -0.075], Object.assign({ u: [0, 1], v: [0, 1], nu: 10, nv: 8 }, floorRamp));
    // the squares cut so far (magenta): beats 1 … done at full height, beat done + 1 rising
    const sq = mesh();
    for (let k = 1; k <= Math.min(n, done + 1); k++) {
      const hgt = k <= done ? HK(k) : f * HK(k);
      if (hgt < 0.004) continue;
      for (const [x, y, s] of lay.beats[k - 1].squares) {
        const [x0, y0] = X(x, y, 0), [x1, y1] = X(x + s, y + s, 0), ins = Math.min(0.012, (x1 - x0) * 0.08);
        pushBox(sq, x0 + ins, x1 - ins, y0 + ins, y1 - ins, 0.001, hgt);
      }
    }
    polyIf('eu-sq', sq, { color: P.magenta, edges: P.ink });
    // the remainder rectangle after `done` beats (cyan): its short side is the next divisor
    if (done >= 1) {
      const [x, y, w, h] = lay.beats[done - 1].rect;
      if (w > 1e-9 && h > 1e-9) { const rm = mesh(), [x0, y0] = X(x, y, 0), [x1, y1] = X(x + w, y + h, 0); pushBox(rm, x0, x1, y0, y1, 0, 0.034); sc.poly('eu-rem', rm, { color: P.cyan, edges: P.ink }); }
    }
    // convergents (violet beads on the last square of each finished beat) and the gcd ring
    for (let k = 1; k <= done; k++) {
      const bt = lay.beats[k - 1]; if (!bt.squares.length) continue;
      const [x, y, s] = bt.squares[bt.squares.length - 1];
      sc.bead(X(x + s / 2, y + s / 2, HK(k) + 0.012), { key: `eu-cv${k}`, color: P.violet, r: k === done ? 4.6 : 3.2 });
    }
    const finished = done >= n && !lay.theta;
    if (finished) {
      const bt = lay.beats[n - 1], [x, y, s] = bt.squares[bt.squares.length - 1];
      sc.ring(X(x + s / 2, y + s / 2, HK(n) + 0.014), { key: 'eu-gcd', color: P.cyan, r: 13, normal: [0, 0, 1] });
    }
    // labels
    const nm = lay.theta ? ['θ*', '1'] : [String(lay.a), String(lay.b)];
    at(X(lay.a / 2, 0, 0), lay.theta ? `r₋₁ = θ* ≈ ${fix(THETA, 6)}` : `r₋₁ = a = ${nm[0]}`, 'raw c-vi backed small', 6, [0, 1]);
    at(X(0, lay.b / 2, 0), `r₀ = b = ${nm[1]}`, 'raw c-vi backed small', 6, [-1, 0]);
    const k = done >= n ? n : done + 1, bt = lay.beats[k - 1];
    if (bt && (done > 0 || f > 0.05)) {
      const anchorSq = bt.squares.length ? bt.squares[bt.squares.length - 1] : null;
      const p = anchorSq ? X(anchorSq[0] + anchorSq[2] / 2, anchorSq[1] + anchorSq[2] / 2, k <= done ? HK(k) : f * HK(k)) : X(lay.a / 2, lay.b / 2, 0.04);
      let eq;
      if (lay.theta) eq = `q${sub(k)} = ${bt.q}`;
      else { const s = lay.E.beats[k - 1]; eq = `${s.dividend} = ${s.q} · ${s.divisor} + ${s.r}`; }
      at(p, phys ? L(`第 ${k} 拍 · ${eq}`, `beat ${k} · ${eq}`) : eq, 'raw c-mg backed', 9, [1, -1]);
    }
    if (done >= 1 && !lay.theta) {
      const c = lay.E.conv[done - 1], bt2 = lay.beats[done - 1];
      if (bt2.squares.length) { const [x, y, s] = bt2.squares[bt2.squares.length - 1]; at(X(x + s / 2, y + s / 2, HK(done)), `p${sub(done)}/q${sub(done)} = ${c[0]}/${c[1]}`, 'raw c-vi backed small', 7, [-1, -0.8]); }
    }
    if (finished) {
      const bt3 = lay.beats[n - 1], [x, y, s] = bt3.squares[bt3.squares.length - 1];
      at(X(x + s / 2, y + s / 2, HK(n)), `r${sub(n - 1)} = gcd = ${lay.E.gcd} · r${sub(n)} = 0`, 'raw c-cy backed small', 8, [0.4, 1]);
    }
    if (lay.theta && done >= n) at(X(lay.a * 0.75, lay.b * 0.85, 0.05), L(`r${sub(n)} ≈ ${fix(lay.rs[n + 1], 6)} ≠ 0：不停机`, `r${sub(n)} ≈ ${fix(lay.rs[n + 1], 6)} ≠ 0: no halt`), 'raw c-cy backed small', 8, [1, 0.6]);
    return euclidAnchor(S.lam);
  }

  /* -- scene 4: the constant dividend -- */
  const SR_FRONT = (() => { const D = inView(VIEWS.sr, 0, 0, 1); return Math.atan2(D[1], D[0]); })();
  function drawSr(Mx, at) {
    const s = Mx.sr, phys = S.lens === 'phys', b = s.beta * KS, t = s.tau * KS, ex = s.exact ? cayleyCore(s.exact) : null;
    // a wall behind the triangle, shaded like the floors
    sc.surface('sr-wall', (u, v) => [-1.45 + 3.4 * u, 0.12, -1.45 + 3.4 * v], Object.assign({ u: [0, 1], v: [0, 1], nu: 8, nv: 8 }, floorRamp, { value: (u, v) => 0.8 * u - v }));
    sc.arrow([-0.15, 0, 0], [1.9, 0, 0], { color: P.ink, width: 1.4, headSize: 8 });
    sc.arrow([0, 0, -0.15], [0, 0, 1.6], { color: P.ink, width: 1.4, headSize: 8 });
    // the quarter circle of radius 1 and the hypotenuse (violet)
    sc.tube('sr-arc', Array.from({ length: 41 }, (_, i) => { const a = PI / 2 * i / 40; return [KS * Math.sin(a), -0.01, KS * Math.cos(a)]; }), { color: P.violet, width: 2.4, glow: 0.2 });
    sc.tube('sr-hyp', [[0, -0.02, 0], [b, -0.02, t]], { color: P.violet, width: 3.4, glow: 0.25 });
    // the square on the hypotenuse (area 1, violet glass) and the squares on the legs
    if (Math.hypot(b, t) > 0.01) sc.fan([[0, -0.03, 0], [b, -0.03, t], [b - t, -0.03, t + b], [-t, -0.03, b]], { fill: P.violet, alpha: 0.16, color: P.violet, strokeAlpha: 0.6, width: 1.2 });
    if (t > 0.004) { const m = mesh(); pushBox(m, b, b + t, -0.07, 0.03, 0, t); sc.poly('sr-time', m, { color: P.magenta, edges: P.ink }); }
    if (b > 0.004) { const m = mesh(); pushBox(m, 0, b, -0.07, 0.03, -b, 0); sc.poly('sr-space', m, { color: P.cyan, edges: P.ink }); }
    sc.line([[0, -0.08, 0], [b, -0.08, 0], [b, -0.08, t]], { color: P.ink, width: 1.4 });
    sc.bead([b, -0.08, t], { key: 'sr-p', color: P.violet, r: 4.6 });
    // the null cone (glass) and a worldline of speed v/c = 2u/(1 + u²) (ink)
    const A = CONE.apex, h = CONE.h;
    sc.surface('sr-cone', (u, v) => [A[0] + h * u * Math.cos(SR_FRONT + 2 * PI * v), A[1] + h * u * Math.sin(SR_FRONT + 2 * PI * v), A[2] + h * u], { u: [0, 1], v: [0, 1], nu: 6, nv: 32, color: P.dim, alpha: 0.18, grid: { every: [2, 4], color: P.ink, alpha: 0.3 }, pick: false });
    sc.line([A, [A[0] + h, 0, A[2] + h]], { color: P.ink, width: 1.1, dash: [4, 4], alpha: 0.7 });
    sc.line([A, [A[0] - h, 0, A[2] + h]], { color: P.ink, width: 1.1, dash: [4, 4], alpha: 0.7 });
    const top = [A[0] + h * s.beta, 0, A[2] + h];
    sc.tube('sr-world', [A, top], { color: P.ink, width: 3, glow: 0.1 });
    sc.bead(top, { key: 'sr-wl', color: P.ink, r: 4 });
    // labels
    const val = (e, f) => (e ? qstr(e) : fix(f, 3));
    if (t > 0.05) at([b + t / 2, -0.07, t / 2], `${phys ? L('固有时', 'proper time') : 'κ<sub>time</sub>'} = ${val(ex && ex.kt, s.tau * s.tau)}`, 'raw c-mg backed', 9, [1, 0.3]);
    if (b > 0.05) at([b / 2, -0.07, -b / 2], `${phys ? L('空间位移', 'spatial share') : 'κ<sub>space</sub>'} = ${val(ex && ex.ks, s.beta * s.beta)}`, 'raw c-cy backed', 9, [0.3, 1]);
    at([(b - t) / 2, -0.03, (t + b) / 2], L('斜边上的正方形 = 1', 'square on the hypotenuse = 1'), 'raw c-vi backed small', 6, [-1, -0.6]);
    at([b, -0.08, t], `u = ${ex ? qstr(ex.u) : fix(s.u, 3)}`, 'raw c-vi backed small', 8, [0.7, -1]);
    at(top, `v/c = ${val(ex && ex.beta, s.beta)}`, 'raw c-ik backed small', 7, [0.4, -1]);
    at([A[0], 0, A[2]], L('零光锥', 'null cone'), 'raw c-dm small', 4, [0, 1]);
    return srAnchor(S.lam);
  }

  /* -- scene 5: the 64-slot frame, the throat and the u64 die -- */
  const GR_FRONT = (() => { const D = inView(VIEWS.gr, 0, 0, 1); return Math.atan2(D[1], D[0]); })();
  function drawGr(Mx, at) {
    const st = Mx.gr, phys = S.lens === 'phys';
    // the throat: the far half opaque, the near half glass; violet circle at the narrowest areal radius 2M
    sc.surface('gr-far', (u, v) => throatPt(u, GR_FRONT + PI / 2 + PI * v), { u: [0, 1], v: [0, 1], nu: 24, nv: 18,
      value: (u, v) => v3.dot(v3.unit(throatPt(u, GR_FRONT + PI / 2 + PI * v)), SKY), colors: [P.faint, P.dim], range: [-0.8, 0.8], grid: { every: [3, 3], color: P.ink, alpha: 0.18 }, pick: false });
    sc.surface('gr-near', (u, v) => throatPt(u, GR_FRONT - PI / 2 + PI * v), { u: [0, 1], v: [0, 1], nu: 24, nv: 18, color: P.dim, alpha: 0.12, grid: { every: [3, 3], color: P.ink, alpha: 0.26 }, pick: false });
    sc.line(Array.from({ length: 65 }, (_, k) => [2 * ST * Math.cos(2 * PI * k / 64), 2 * ST * Math.sin(2 * PI * k / 64), 0]), { color: P.violet, width: 2.4 });
    // the board: R_mass (cyan, tall) and Q_grav (magenta, flat); the core 8 turns violet and drops through the throat
    const qs = new Set(SLOT_ORDER.slice(0, st.Q)), cy = mesh(), mg = mesh(), vi = mesh();
    for (let i = 0; i < 64; i++) {
      const [x, y] = slotXY(i);
      if (!qs.has(i)) pushBox(cy, x - GH, x + GH, y - GH, y + GH, ZB, ZB + 0.17);
      else if (!st.flipping) pushBox(mg, x - GH, x + GH, y - GH, y + GH, ZB, ZB + 0.07);
    }
    if (st.flipping) {
      if (st.f <= 0.5) for (let i = 0; i < 8; i++) { const p = coreAt(i, st.f), k = 1 - 0.3 * Math.sin(PI * st.f / 0.5), h = GH * k; pushBox(vi, p[0] - h, p[0] + h, p[1] - h, p[1] + h, p[2], p[2] + 0.07); }
      else for (let i = 0; i < 8; i++) for (let c = 0; c < 8; c++) { const p = childAt(i, c, st.f); pushBox(vi, p[0] - GH, p[0] + GH, p[1] - GH, p[1] + GH, p[2] - 0.08, p[2]); }
    }
    polyIf('gr-cy', cy, { color: P.cyan, edges: P.ink });
    polyIf('gr-mg', mg, { color: P.magenta, edges: P.ink });
    polyIf('gr-vi', vi, { color: P.violet, edges: P.ink });
    // the u64 die: three parallel residue lanes in cycle 0 (cyan) against eight serial divisions (magenta)
    const die = mesh(); pushBox(die, DIE.x0, DIE.x1, DIE.y0, DIE.y1, DIE.z0, DIE.z1);
    sc.poly('gr-die', die, { color: P.dim, edges: P.ink });
    const lanes = mesh(), divs = mesh(), [c0a, c0b] = cycleY(0);
    for (const x of [1.44, 1.64, 1.84]) pushBox(lanes, x, x + 0.14, c0a, c0b, DIE.z1, DIE.z1 + 0.1);
    for (let c = 0; c < 8; c++) { const [ya, yb] = cycleY(c); pushBox(divs, 2.06, 2.22, ya, yb, DIE.z1, DIE.z1 + 0.1); }
    sc.poly('gr-lanes', lanes, { color: P.cyan, edges: P.ink });
    sc.poly('gr-div', divs, { color: P.magenta, edges: P.ink });
    for (let c = 0; c < 7; c++) { const [, yb] = cycleY(c), [ya] = cycleY(c + 1); sc.line([[2.14, yb, DIE.z1 + 0.11], [2.14, ya, DIE.z1 + 0.11]], { color: P.ink, width: 1.4 }); }
    // labels
    if (!st.flipping) at([0.82, -0.82, ZB + 0.17], `R<sub>mass</sub> = ${st.R} · Q<sub>grav</sub> = ${st.Q}`, 'raw c-cy backed', 10, [1, -0.4]);
    else at([0.82, -0.82, ZB + 0.17], `R<sub>mass</sub> = 56 · Q<sub>grav</sub> = 8 = 64/8`, 'raw c-cy backed', 10, [1, -0.4]);
    if (st.Q > 0 && !st.flipping) { const [x, y] = slotXY(SLOT_ORDER[0]); at([x, y, ZB + 0.07], phys ? L(`时间商 ${st.Q}`, `time quotient ${st.Q}`) : `Q<sub>grav</sub> = ${st.Q}`, 'raw c-mg backed small', 8, [-1, -1]); }
    at([2 * ST, 0, 0], phys ? L('喉道 R = 2M', 'throat R = 2M') : 'R = 2M ⟺ ρ = M/2', 'raw c-vi backed small', 7, [1, 0.2]);
    if (st.flipping) at(st.f <= 0.5 ? coreAt(0, st.f) : [-0.7, 0.7, ZL], st.f <= 0.5 ? L('余核 8（MODEL）', 'core 8 (MODEL)') : `8 × 8 = ${st.f >= 0.999 ? 64 : '…'} (MODEL)`, 'raw c-vi backed', 9, [-1, 0.6]);
    at([1.51, c0a, DIE.z1 + 0.1], L('55 mod (3, 4, 5) = (1, 3, 0) · 1 拍', '55 mod (3, 4, 5) = (1, 3, 0) · 1 cycle'), 'raw c-cy backed small', 6, [-0.3, 1]);
    at([2.14, cycleY(7)[1], DIE.z1 + 0.1], L('DIV × 8：(55, 34) 逐拍串行', 'DIV × 8: (55, 34) beat after beat'), 'raw c-mg backed small', 6, [0.4, -1]);
    return grAnchor(S.lam);
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'crt' ? crtAnchor(lam) : S.scene === 'proj' ? projAnchor(lam) : S.scene === 'euclid' ? euclidAnchor(lam) : S.scene === 'sr' ? srAnchor(lam) : grAnchor(lam));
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
    else clock.set(Math.round(valueAtPoint(px + dragging.offsetX, py + dragging.offsetY) * 200) / 200);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, endDrag);
  handle.addEventListener('keydown', (ev) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(ev.key)) return;
    ev.preventDefault(); ev.stopPropagation(); leave();
    const k = ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1;
    clock.set(clamp(Math.round((S.lam + 0.02 * k) * 100) / 100, 0, 1));
  });
  // a click (no drag) on a residue cell inspects it; a drag still turns the camera
  let tap = null;
  function cellAtPoint(x, y) {
    const C = crtOf(S.mods), rad = Math.max(8, sc.unit * (sc.cam.zoom || 1) * CH * 1.25);
    let best = null, bd = -Infinity;
    for (const c of C.cells) { const q = sc.p(cellC(C, c.t)); if (Math.hypot(q[0] - x, q[1] - y) <= rad && q[2] > bd) { bd = q[2]; best = c.t; } }
    return best;
  }
  stageEl.addEventListener('pointerdown', (ev) => {
    if (ev.button > 0 || TRV.still || ev.target.closest('button, a, input, .chip')) { tap = null; return; }
    const [x, y] = pointerXY(ev); tap = { id: ev.pointerId, x, y, t: performance.now() };
  });
  stageEl.addEventListener('pointerup', (ev) => {
    if (!tap || ev.pointerId !== tap.id) return;
    const [x, y] = pointerXY(ev), t0 = tap; tap = null;
    if (S.scene !== 'crt' || Math.hypot(x - t0.x, y - t0.y) > 5 || performance.now() - t0.t > 700) return;
    const t = cellAtPoint(x, y);
    if (t) { leave(); setSel(t); paint(); }
  });

  /* ---------- HUD, legend, readouts ---------- */
  const LEGENDS = {
    crt: () => (crtOf(S.mods).coprime
      ? [['cy', L('已放入的余数格', 'residue cells filled')], ['dm', L('还没放入', 'not yet filled')], ['vi', L('所查的格 · 刚放入的 u', 'inspected cell · the u just placed')]]
      : [['cy', L('第一次落入', 'first value to land')], ['mg', L('混叠层 · 无解格', 'aliased layers · empty cells')], ['dm', L('还没放入', 'not yet placed')], ['vi', L('所查的格', 'inspected cell')]]),
    proj: () => [['vi', L('探针 v₀', 'probe v₀')], ['mg', L('除掉的分量 · ΔR', 'removed components · ΔR')], ['cy', L('剩下的余数', 'remainders left')]],
    euclid: () => [['vi', L('a × b · 渐近分数', 'a × b · convergents')], ['mg', L('每拍切下的正方形', 'squares cut per beat')], ['cy', L('余数长方形 · gcd', 'remainder rectangle · gcd')]],
    sr: () => [['mg', L('固有时份额', 'proper-time share')], ['cy', L('空间份额', 'spatial share')], ['vi', L('单位圆 · 斜边 1', 'unit circle · hypotenuse 1')]],
    gr: () => [['cy', L('质量余数 · 并行通道', 'mass remainder · parallel lanes')], ['mg', L('时间商 · 串行 DIV', 'time quotient · serial DIV')], ['vi', L('余核 8 → 64 · 喉道', 'core 8 → 64 · throat')]]
  };
  function cellSentence(C, I, short) {
    if (C.coprime) {
      const r = I.reconstruction, terms = r.idempotents.map((e, i) => `${e} · ${I.triple[i]}`).join(' + ');
      return short ? `${tup(I.triple)} ← u = ${r.value}` : `${terms} = ${r.sum} ≡ ${r.value} (mod ${C.n})`;
    }
    if (I.compatible) return L(`u ≡ ${I.residueClass} (mod ${I.modulus})：${I.preimages.join('、')} 同落一格`, `u ≡ ${I.residueClass} (mod ${I.modulus}): ${I.preimages.join(', ')} share one cell`);
    const c = I.conflict;
    return L(`r${sub(c.i + 1)} = ${c.ri} ≢ r${sub(c.j + 1)} = ${c.rj} (mod gcd(${c.mi}, ${c.mj}) = ${c.gcd})：u ≡ ${c.ri} (mod ${c.mi}) 与 u ≡ ${c.rj} (mod ${c.mj}) 矛盾`,
      `r${sub(c.i + 1)} = ${c.ri} ≢ r${sub(c.j + 1)} = ${c.rj} (mod gcd(${c.mi}, ${c.mj}) = ${c.gcd}): u ≡ ${c.ri} (mod ${c.mi}) contradicts u ≡ ${c.rj} (mod ${c.mj})`);
  }
  const euclidEq = (lay, k) => (lay.theta ? `q${sub(k)} = ${lay.qs[k - 1]}` : (() => { const s = lay.E.beats[k - 1]; return `${s.dividend} = ${s.q} · ${s.divisor} + ${s.r}`; })());
  const cfText = (qs, n, more) => (n <= 0 ? '[ ]' : `[${qs[0]}${n > 1 ? '; ' + qs.slice(1, n).join(', ') : ''}${more ? ', …' : ''}]`);
  function hudText(Mx) {
    const phys = S.lens === 'phys';
    let big, sub2;
    if (S.scene === 'crt') {
      const { C, filled } = Mx.cr, I = inspectCell(C, S.sel);
      big = C.coprime ? `u = ${I.reconstruction.value} ↦ ${tup(S.sel)} · ${cellSentence(C, I)}` : `${tup(S.sel)} · ${cellSentence(C, I)}`;
      sub2 = phys ? (C.coprime ? L('同一个 u 在同一拍里同时求出三个余数：互素的模把它铺成三维余数盒里的一点，不同的 u 不会挤到同一点', 'one u yields its three remainders in the same beat: coprime moduli lay it out as one point of the 3D residue box, and no two values of u share a point')
        : L('模不互素：48 个 u 只铺出 12 个点、每点叠 4 个，另外 36 个点没有任何 u', 'moduli not coprime: 48 values of u reach only 12 points, 4 on each, and 36 points get none'))
        : C.coprime ? L(`${tup(C.m)} 两两互素 · M = ${C.n} · e = ${tup(C.idem.map(String))} · 已放 ${filled} / ${C.n} 个 u，${filled} 个格各 1 个`, `${tup(C.m)} pairwise coprime · M = ${C.n} · e = ${tup(C.idem.map(String))} · ${filled} of ${C.n} values placed, one per cell`)
          : L(`gcd = ${C.gcds.join('、')} · lcm = ${C.lcm} · 已放 ${filled} / ${C.n} 个 u · ${C.reached} / ${C.cells.length} 格可达、各 ${C.maxMult} 个 · ${C.emptyCount} 格无解`, `gcd = ${C.gcds.join(', ')} · lcm = ${C.lcm} · ${filled} of ${C.n} values placed · ${C.reached} of ${C.cells.length} cells reachable, ${C.maxMult} each · ${C.emptyCount} empty`);
    } else if (S.scene === 'proj') {
      const st = Mx.pj, A = projCore(S.blade);
      if (S.lam >= 0.999) big = A.orderMatters ? `Q<sub>d</sub>Q<sub>x</sub>v₀ = ${tup(A.xFirst.remainder)} ≠ ${tup(A.dFirst.remainder)} = Q<sub>x</sub>Q<sub>d</sub>v₀ · ΔR = ${tup(A.deltaR)}` : `Q<sub>d</sub>Q<sub>x</sub>v₀ = Q<sub>x</sub>Q<sub>d</sub>v₀ = ${tup(A.xFirst.remainder)} · ΔR = 0`;
      else if (st.beats < 2) big = L(`两种次序同时走第 ${Math.min(2, Math.floor(st.beats) + 1)} 拍 · d = (0, 1, 0)`, `both orders on beat ${Math.min(2, Math.floor(st.beats) + 1)} · d = (0, 1, 0)`);
      else big = `‖ΔR‖² = 2 sin² 2θ = ${fix(st.dR2, 3)} · θ = ${fix(st.th * 180 / PI, 1)}°`;
      sub2 = phys ? L('正交切刀两种次序复合都一样：同一拍里并存的余数读作空间；斜切刀两种次序复合不同，ΔR ≠ 0 只是复合的次序依赖，把它读作因果排队与时间先后是本书的读法（MODEL）', 'orthogonal blades compose alike in either order: remainders that coexist in one beat read as space; tilted blades compose differently, and ΔR ≠ 0 is only order dependence of the composite; reading it as causal queuing and temporal order is the reading of the book (MODEL)')
        : L(`d = ${tup(A.d)} · ⟨dₓ, d⟩ = ${A.innerDxD} · 商 ${tup(A.xFirst.quotients)} 对 ${tup(A.dFirst.quotients)} · ‖ΔR‖² = ${A.deltaRNormSq}`, `d = ${tup(A.d)} · ⟨dₓ, d⟩ = ${A.innerDxD} · quotients ${tup(A.xFirst.quotients)} against ${tup(A.dFirst.quotients)} · ‖ΔR‖² = ${A.deltaRNormSq}`);
    } else if (S.scene === 'euclid') {
      const { lay, n, done } = Mx.eu;
      if (lay.theta) {
        big = `θ* : 1 → ${cfText(lay.qs, done, true)} · ${L(`已走 ${done} 拍，余数从不为 0`, `${done} beats so far, no remainder is 0`)}`;
        sub2 = phys ? L('超越的 θ* 对单位尺：商永远有下一拍，时间不停', 'transcendental θ* against the unit ruler: there is always another quotient, and time never stops') : L('θ* = cos θ* 是超越数，连分数无限；页面只画前 8 拍', 'θ* = cos θ* is transcendental, so its continued fraction is infinite; the page draws the first 8 beats');
      } else {
        const E = lay.E;
        big = done >= n ? `${E.A}/${E.B} = ${cfText(lay.qs, n)} · r${sub(n - 1)} = gcd = ${E.gcd} · r${sub(n)} = 0` : done === 0 ? `(r₋₁, r₀) = (${E.A}, ${E.B})` : `${L('第', 'beat')} ${done}${L(' 拍', '')}: ${euclidEq(lay, done)} · ${cfText(lay.qs, done)}`;
        const H = euclidHistogramCore(64);
        sub2 = phys ? L('沿递推逐拍直接求值时，每拍的除数是上一拍的余数：第 k + 1 拍的除数 r<sub>k</sub> 要等第 k 拍输出，商一拍接一拍地吐出，读作时间（MODEL）', 'evaluated directly along the recurrence, each divisor is the remainder of the last beat: the divisor r<sub>k</sub> of beat k + 1 waits for the output of beat k, and the quotients that come out one beat at a time read as time (MODEL)')
          : L(`${done} / ${n} 拍 · 2,016 对中最长 ${H.maxL} 拍，只有 (${H.maxPairs.map((p) => p.join(', ')).join(')、(')})`, `${done} / ${n} beats · the longest of the 2,016 pairs takes ${H.maxL} beats, only (${H.maxPairs.map((p) => p.join(', ')).join('), (')})`);
      }
    } else if (S.scene === 'sr') {
      const s = Mx.sr, ex = s.exact ? cayleyCore(s.exact) : null;
      big = ex ? `u = ${qstr(ex.u)} · κ<sub>time</sub> + κ<sub>space</sub> = ${qstr(ex.kt)} + ${qstr(ex.ks)} = ${qstr(ex.sum)}` : `u = ${fix(s.u, 3)} · κ<sub>time</sub> + κ<sub>space</sub> = ${fix(s.tau * s.tau, 3)} + ${fix(s.beta * s.beta, 3)} = 1`;
      sub2 = phys ? L('单拍被除数恒为 1：跑得越快，分给空间位移的余数越多，留给固有时的商越少', 'the one-beat dividend is always 1: the faster the motion, the more goes to the spatial remainder and the less to the proper-time quotient')
        : `v/c = 2u/(1 + u²) = ${ex ? qstr(ex.beta) : fix(s.beta, 3)} · Δτ/Δt = (1 − u²)/(1 + u²) = ${ex ? qstr(ex.tau) : fix(s.tau, 3)}`;
    } else {
      const st = Mx.gr;
      big = st.flipping ? `Q<sub>grav</sub> = 8 = 64/8 · ε<sub>self</sub> = 1/8 · 8 → 8 × 8 = 64 (MODEL)` : `64 = Q<sub>grav</sub> + R<sub>mass</sub> = ${st.Q} + ${st.R} · Q<sub>grav</sub>/64 = ${qstr(Q(st.Q, 64))}`;
      sub2 = phys ? L('质量余数挤占时间商：引力钟慢；挤到只剩 8 个槽时，余核穿过喉道成为下一层的被除数（本书的类比，MODEL）', 'the mass remainder crowds out the time quotient: gravitational slowing; at 8 slots the core crosses the throat and becomes the dividend of the next level (an analogy of the book, MODEL)')
        : L('R<sub>mass</sub> 8 → 32 → 56 · Q<sub>grav</sub> 56 → 32 → 8 · 喉道的面积半径在 ρ = M/2 处取最小值 2M · u64 示意（MODEL）：3 路互不依赖的余数 1 拍，沿递推的 DIV 8 拍', 'R<sub>mass</sub> 8 → 32 → 56 · Q<sub>grav</sub> 56 → 32 → 8 · the areal radius of the throat is smallest, 2M, at ρ = M/2 · u64 sketch (MODEL): 3 independent residues in 1 cycle, DIV along the recurrence in 8');
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene]().map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    crt: ['已填的余数格 / 余数格总数', 'Residue cells filled / all cells'],
    proj: ['顺序差 ‖ΔR‖²', 'Order discrepancy ‖ΔR‖²'],
    euclid: ['辗转拍数', 'Euclidean beats'],
    sr: ['κ<sub>time</sub> + κ<sub>space</sub>', 'κ<sub>time</sub> + κ<sub>space</sub>'],
    gr: ['Q<sub>grav</sub> + R<sub>mass</sub>', 'Q<sub>grav</sub> + R<sub>mass</sub>']
  };
  const NOTES_RO = {
    crt: ['两两互素时 ℤ/Mℤ → ℤ/m₁ × ℤ/m₂ × ℤ/m₃ 是双射（把二元的中国剩余双射用两次）：每格恰好一个 u，幂等元把三元组还原成 u。模有公因数时只有 rᵢ ≡ rⱼ (mod gcd(mᵢ, mⱼ)) 的格可达，每格 M/lcm 个 u。', 'For pairwise-coprime moduli ℤ/Mℤ → ℤ/m₁ × ℤ/m₂ × ℤ/m₃ is a bijection (the two-factor Chinese remainder bijection used twice): each cell gets exactly one u, and the idempotents turn the triple back into u. With a common factor only cells with rᵢ ≡ rⱼ (mod gcd(mᵢ, mⱼ)) are reachable, each by M/lcm values.'],
    proj: ['Q_d(v) = v − (⟨v, d⟩/⟨d, d⟩)d。对单位方向 d = (cos θ, sin θ, 0)，ΔR = (−sin 2θ, sin 2θ, 0)，只在 θ = 0° 或 90° 时为零。', 'Q_d(v) = v − (⟨v, d⟩/⟨d, d⟩)d. For a unit direction d = (cos θ, sin θ, 0), ΔR = (−sin 2θ, sin 2θ, 0), zero only at θ = 0° or 90°.'],
    euclid: ['拉梅：L 拍需要 b ≥ F_{L+1}、a ≥ F_{L+2}；F₁₀ = 55 ≤ 64 &lt; 89 = F₁₁，所以 1 ≤ b &lt; a ≤ 64 里最多 8 拍，只有 (55, 34) 取到。', 'Lamé: L beats need b ≥ F_{L+1} and a ≥ F_{L+2}; F₁₀ = 55 ≤ 64 &lt; 89 = F₁₁, so 1 ≤ b &lt; a ≤ 64 allows at most 8 beats, reached only by (55, 34).'],
    sr: ['((1 − u²)² + 4u²)/(1 + u²)² = (1 + u²)²/(1 + u²)² = 1：有理的 u 给出有理的两份，和恒为 1。', '((1 − u²)² + 4u²)/(1 + u²)² = (1 + u²)²/(1 + u²)² = 1: a rational u gives two rational shares that always sum to 1.'],
    gr: ['喉道曲面按冻结定理里的面积半径 ρ(1 + M/(2ρ))² 画（ρ 是各向同性径向坐标，定理里写作 r；M = 1）：反演 ρ ↦ M²/(4ρ) 保持它，最窄处 2M 在 ρ = M/2。槽的翻面与展开是本书的类比。u64 芯片是示意（MODEL），串行只指沿辗转递推逐拍求值时的数据依赖。', 'The throat surface uses the areal radius ρ(1 + M/(2ρ))² of the frozen theorem (ρ is the isotropic radial coordinate, r in the theorem; M = 1): the inversion ρ ↦ M²/(4ρ) preserves it, and its narrowest value 2M is at ρ = M/2. The flip and expansion of the slots is an analogy of the book. The u64 die is an illustration (MODEL); serial means only the data dependence of evaluating the Euclidean recurrence beat by beat.']
  };
  const FORMULA = {
    crt: 'u ≡ Σ eᵢ rᵢ (mod M) · eᵢ² ≡ eᵢ, eᵢeⱼ ≡ 0, Σ eᵢ ≡ 1',
    proj: 'Q_d(v) = v − (⟨v, d⟩/⟨d, d⟩) d · ΔR = Q_d Q_x v₀ − Q_x Q_d v₀',
    euclid: 'r_{k−2} = q_k · r_{k−1} + r_k · p_k Q_{k−1} − p_{k−1} Q_k = (−1)^k',
    sr: '((1 − u²)/(1 + u²))² + (2u/(1 + u²))² = 1',
    gr: '64 = Q_grav + R_mass · R(M, ρ) = ρ(1 + M/(2ρ))², ρ ↦ M²/(4ρ)'
  };
  const CTL_NOTES = {
    crt: ['λ 依次放入 u = 0, 1, …, N − 1。点舞台上的格、按下面的按钮或 r + 1 查看一个格；舞台右上角换模。', 'λ places u = 0, 1, …, N − 1 in turn. Click a cell on the stage, press a chip below or r + 1 to inspect a cell; choose the moduli top right.'],
    proj: ['λ 的前段走两拍（d = (0, 1, 0)），后段把第二把切刀转到所选方向。舞台右上角换切刀。', 'The first part of λ runs the two beats (d = (0, 1, 0)); the rest turns the second blade to the chosen direction. Choose the blade top right.'],
    euclid: ['λ 走过每一拍；单步一次走一拍，重置回到第 0 拍。舞台右上角换初值。', 'λ runs through the beats; Step takes one beat, Reset goes back to beat 0. Choose the start top right.'],
    sr: ['λ 就是凯莱参数 u。舞台右上角直接跳到 u = 0、1/3、1/2、1。', 'λ is the Cayley parameter u. Jump to u = 0, 1/3, 1/2 or 1 top right.'],
    gr: ['λ 的前 3/4 让质量余数从 8 涨到 56，最后 1/4 是余核穿过喉道。舞台右上角跳到各帧。', 'The first three quarters of λ raise the mass remainder from 8 to 56; the last quarter takes the core through the throat. Jump to the frames top right.']
  };
  const PILLS = {
    crt: () => { const C = crtOf(S.mods); return C.coprime ? `M <strong>${C.n}</strong>` : `lcm <strong>${C.lcm}</strong> / ${C.n}`; },
    proj: () => `‖ΔR‖² <strong>${projCore(S.blade).deltaRNormSq}</strong>`,
    euclid: () => (S.pair === 'theta' ? '<strong>θ*</strong> · ∞' : `L <strong>${euclidCore(...PAIRS[S.pair]).L}</strong>`),
    sr: () => { const e = exactU(S.lam); return `u <strong>${e ? qstr(e) : fix(S.lam, 2)}</strong>`; },
    gr: () => `Q<sub>grav</sub> <strong>${grState(S.lam).Q}</strong>`
  };
  /** The discrete stops of the current scene (for Step, Reset and the step number). */
  function stopsOf() {
    if (S.scene === 'crt') { const n = crtOf(S.mods).n; return Array.from({ length: n + 1 }, (_, k) => k / n); }
    if (S.scene === 'proj') return [0, 0.2, 0.4, 1];
    if (S.scene === 'euclid') { const n = euclidLayout(S.pair).beats.length; return Array.from({ length: n + 1 }, (_, k) => k / n); }
    if (S.scene === 'sr') return [0, 1 / 3, 1 / 2, 1];
    return [0, 0.375, 0.75, 1];
  }
  const stepIndex = () => { const st = stopsOf(); let i = 0; st.forEach((x, k) => { if (x <= S.lam + 1e-9) i = k; }); return i; };
  function drawText(Mx) {
    const phys = S.lens === 'phys';
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    const { C, filled } = Mx.cr;
    if (S.scene === 'crt') {
      const hit = new Set(); for (let u = 0; u < filled; u++) hit.add(resid(C, u).join(','));
      key = `${hit.size} / ${C.cells.length}`; ksub = ` · ${C.coprime ? L('无碰撞', 'no collision') : L(`混叠 × ${C.maxMult}`, `aliasing × ${C.maxMult}`)}`;
    } else if (S.scene === 'proj') { key = S.lam >= 0.999 ? projCore(S.blade).deltaRNormSq : fix(Mx.pj.beats >= 2 ? Mx.pj.dR2 : 0, 3); ksub = ` · 2 sin² 2θ`; }
    else if (S.scene === 'euclid') { key = `${Mx.eu.done} / ${Mx.eu.lay.theta ? '∞' : Mx.eu.n}`; ksub = ` · ${cfText(Mx.eu.lay.qs, Mx.eu.done, Mx.eu.lay.theta)}`; }
    else if (S.scene === 'sr') { const ex = Mx.sr.exact ? cayleyCore(Mx.sr.exact) : null; key = '1'; ksub = ex ? ` = ${qstr(ex.kt)} + ${qstr(ex.ks)}` : ` = ${fix(Mx.sr.tau ** 2, 3)} + ${fix(Mx.sr.beta ** 2, 3)}`; }
    else { key = '64'; ksub = ` = ${Mx.gr.Q} + ${Mx.gr.R}${Mx.gr.flipping ? ' · 8 → 64' : ''}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    // the lattice and the inspected cell
    const I = inspectCell(C, S.sel);
    $('roCrt').innerHTML = C.coprime
      ? `${tup(C.m)} · M = ${C.n} · e = ${tup(C.idem.map(String))}, ${C.idem.join(' + ')} = ${C.idem.reduce((s, x) => s + x, 0n)} ≡ 1 · ${L('已放', 'placed')} ${filled} / ${C.n}`
      : `${tup(C.m)} · gcd ${C.gcds.join(', ')} · lcm ${C.lcm} · ${C.reached} / ${C.cells.length} ${L('格可达', 'reachable')} × ${C.maxMult} · ${C.emptyCount} ${L('格无解', 'empty')} · ${L('已放', 'placed')} ${filled} / ${C.n}`;
    const placed = I.preimages.filter((u) => u < filled);
    $('roCell').innerHTML = `${tup(S.sel)} · ${cellSentence(C, I)}${I.preimages.length ? ` · ${L('已放入', 'placed so far')} ${placed.length ? placed.join(', ') : '—'}` : ''}`;
    // the blades
    const A = projCore(S.blade);
    $('roProj').innerHTML = `d = ${tup(A.d)}: Q<sub>d</sub>Q<sub>x</sub>v₀ = ${tup(A.xFirst.remainder)} (${L('商', 'q')} ${A.xFirst.quotients.join(', ')}) · Q<sub>x</sub>Q<sub>d</sub>v₀ = ${tup(A.dFirst.remainder)} (${L('商', 'q')} ${A.dFirst.quotients.join(', ')}) · ΔR = ${tup(A.deltaR)}, ‖ΔR‖² = ${A.deltaRNormSq}`;
    // the Euclidean clock
    const { lay, n, done } = Mx.eu;
    if (lay.theta) $('roEuclid').innerHTML = `θ* : 1 · ${cfText(lay.qs, Math.max(1, done), true)} · r${sub(Math.max(1, done))} ≈ ${fix(lay.rs[Math.max(1, done) + 1], 6)} · ${L('永不停机', 'never halts')}`;
    else {
      const E = lay.E, c = done ? E.conv[done - 1] : null, dt = done >= 2 ? E.dets[done - 1] : null;
      $('roEuclid').innerHTML = `${done ? euclidEq(lay, done) : `(r₋₁, r₀) = (${E.A}, ${E.B})`} · ${cfText(lay.qs, done)}${c ? ` · p${sub(done)}/q${sub(done)} = ${c[0]}/${c[1]}` : ''}${dt != null ? ` · p${sub(done)}q${sub(done - 1)} − p${sub(done - 1)}q${sub(done)} = ${mn(dt)}` : ''} · ${done} / ${n}`;
    }
    // the Cayley split and the 64-slot frame
    const sv = Mx.sr, ex = sv.exact ? cayleyCore(sv.exact) : null;
    $('roSr').innerHTML = ex ? `u = ${qstr(ex.u)}: ${qstr(ex.kt)} + ${qstr(ex.ks)} = ${qstr(ex.sum)} · v/c = ${qstr(ex.beta)} · Δτ/Δt = ${qstr(ex.tau)}` : `u = ${fix(sv.u, 3)}: ${fix(sv.tau ** 2, 4)} + ${fix(sv.beta ** 2, 4)} = 1 · v/c = ${fix(sv.beta, 4)}`;
    const g = Mx.gr;
    $('roGr').innerHTML = `R<sub>mass</sub> = ${g.R}, Q<sub>grav</sub> = ${g.Q}, ${g.Q} + ${g.R} = 64 · Q<sub>grav</sub>/64 = ${qstr(Q(g.Q, 64))}${g.flipping ? ` · 8 → 8 × 8 = 64 (MODEL)` : ''} · u64 ${L('示意（MODEL）', 'sketch (MODEL)')}: 55 ↦ (1, 3, 0) ${L('并行 1 拍', 'in parallel, 1 cycle')}, DIV ${euclidCore(55, 34).L} ${L('拍沿递推逐拍相依', 'cycles, each awaiting the last remainder')}`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = phys ? '<span class="zh">相对论与硅片读法</span><span class="en">SPACETIME READING</span>' : '<span class="zh">数论与投影透镜</span><span class="en">ARITHMETIC LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 点余数格查看 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · click a residue cell · press L for the lens');
    $('formula').innerHTML = S.scene === 'crt' && !C.coprime ? 'rᵢ ≡ rⱼ (mod gcd(mᵢ, mⱼ)) · |π(ℤ/Mℤ)| = lcm(m₁, m₂, m₃), mult = M / lcm' : FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    $('stepNo').textContent = `${stepIndex()} / ${stopsOf().length - 1}`;
    $('inspectRow').hidden = S.scene !== 'crt';
    for (const k of ['c115', 'c100']) document.querySelector(`[data-sel="${k}"]`).hidden = S.mods !== '246';
    syncChoiceChips();
    fLam.set(S.lam);
  }
  /** The chips on the stage that name a frame (u, the mass frames) are pressed only on that frame. */
  function syncChoiceChips() {
    const e = exactU(S.lam);
    uChips.set(S.scene === 'sr' && e ? U_KEYS.find((k) => qeq(qparse(k), e)) || null : null, true);
    const gk = Object.keys(GR_LAM).find((k) => Math.abs(GR_LAM[k] - S.lam) < 1e-6);
    grChips.set(S.scene === 'gr' && gk ? gk : null, true);
    selChips.set(selKeyOf(crtOf(S.mods), S.sel), true);
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const c345 = crtAudit(3, 4, 5), c235 = crtAudit(2, 3, 5), c246 = crtAudit(2, 4, 6), ps = BLADE_KEYS.map(projCore), e = euclidAudit(55, 34), e64 = euclidAudit(64, 8), H = euclidHistogramAudit(64), D = dottieCFAudit();
    const cy = U_KEYS.map(cayleyAudit), gv = gravityAudit(56), s47 = c345.samples[0].reconstruction, s55 = c345.samples[1].reconstruction, inc = crtAudit(2, 4, 6).samples;
    const thr = gv.throat.samples.every((s) => s.arealPreserved && s.conformal && s.involution && s.atLeast2M);
    const zh = {
      crt: `(3, 4, 5)：60 个 u 落进 ${c345.reachedCells} 个不同的格${c345.bijective ? '，是双射' : ''}；幂等元 (${c345.idempotents.join(', ')})，平方${c345.idempotentSquares.every(Boolean) ? '都等于自身' : '不都等于自身'}、两两乘积${c345.idempotentProductsZero ? '都 ≡ 0' : '不都为 0'}、和 ${c345.idempotentSum} ≡ ${c345.idempotentSumModM}；47 ↦ (${c345.samples[0].triple.join(', ')})，重构 ${s47.sum} ≡ ${s47.value}；55 ↦ (${c345.samples[1].triple.join(', ')})，重构 ${s55.sum} ≡ ${s55.value}；(2, 3, 5)：幂等元 (${c235.idempotents.join(', ')})，${c235.reachedCells} 格各 1 个；(2, 4, 6)：48 个 u 只落到 ${c246.reachedCells} 格、每格 ${c246.multiplicity[4] ? 4 : '?'} 个，${c246.emptyCells} 格无解，(1, 1, 5) ← ${inc[2].preimages.join('、')}`,
      proj: `${ps.map((p) => `d = (${p.d.map(mn).join(', ')})：Q_d Q_x v₀ = (${p.xFirst.remainder.map(mn).join(', ')})，Q_x Q_d v₀ = (${p.dFirst.remainder.map(mn).join(', ')})，ΔR = (${p.deltaR.map(mn).join(', ')})，‖ΔR‖² = ${p.deltaRNormSq}，在基上${p.commuteOnBasis ? '可交换' : '不可交换'}`).join('；')}；两把切刀都幂等；四元数三射线 detGram3(1, pHalf, qHalf) = ${ps[0].quaternionTriadGram}`,
      euclid: `(55, 34)：${e.beats} 拍，商 [${e.continuedFraction.join(', ')}]，gcd = ${e.gcd}，渐近分数 ${e.convergents.join('、')}${e.lastConvergentEqualsInput ? '（末个等于 55/34）' : ''}，相邻行列式 ${e.determinants.map(mn).join('、')}${e.determinantsAlternate ? '（交替）' : ''}，都既约：${e.convergentsCoprime ? '是' : '否'}，贝祖 55 · (${mn(e.bezout.x)}) + 34 · ${mn(e.bezout.y)} = 1：${e.bezout.holds ? '成立' : '不成立'}；(64, 8)：${e64.beats} 拍，[${e64.continuedFraction.join(', ')}]，gcd = ${e64.gcd}；全部 ${H.pairs} 对的拍数 L = 1 … ${H.maxBeats}：${H.beatCounts.join('、')}，最长的只有 (${H.maxPairs.map((p) => p.join(', ')).join(')、(')})，≥ 9 拍的 ${H.atLeastNine} 对`,
      theta: `${D.bisections} 次二分（交错泰勒部分和 S₁₃ ≤ cos x ≤ S₁₄）把 θ* 夹在 [${D.lowerDecimal}…, ${D.upperDecimal}…] 里，宽度 2⁻⁴⁸：${D.widthIsTwoToMinus48 ? '是' : '否'}；两端共同的前 ${D.prefixLength} 项是 [${D.certifiedPrefix[0]}; ${D.certifiedPrefix.slice(1).join(', ')}, …]`,
      sr: `${cy.map((c) => `u = ${c.u}：${c.kappaTime} + ${c.kappaSpace} = ${c.sum}`).join('；')}`,
      gr: `R_mass = 8、32、56 时 Q_grav = ${gv.frames.map((f) => f.qGrav).join('、')}，Q_grav/64 = ${gv.frames.map((f) => f.epsilon).join('、')}，8 × 8 = ${gv.renormalized}；M = 1 时面积半径在 ρ = 1/2 处是 ${gv.throat.minimumArealRadius} = 2M，在 ρ = ${gv.throat.samples.map((s) => s.r).join('、')} 上反演保持面积半径与共形径向线元 ψ(ι(ρ))⁴(ι′(ρ))² = ψ(ρ)⁴、是对合、不小于 2M：${thr ? '都成立' : '不都成立'}；55 的三个余数 (${gv.u64.residuesOf55.join(', ')})，(55, 34) 的除法 ${gv.u64.serialDivisions} 拍；引力子偏振数 (D − 2)(D − 1)/2 − 1 在 D = 3、4、5 时是 ${gv.gravitonPolarizations.map((g) => g.count).join('、')}`
    };
    const en = {
      crt: `(3, 4, 5): 60 values of u land in ${c345.reachedCells} distinct cells${c345.bijective ? ', a bijection' : ''}; the idempotents (${c345.idempotents.join(', ')}) ${c345.idempotentSquares.every(Boolean) ? 'all square to themselves' : 'do not all square to themselves'}, ${c345.idempotentProductsZero ? 'multiply pairwise to 0' : 'do not all multiply to 0'} and sum to ${c345.idempotentSum} ≡ ${c345.idempotentSumModM}; 47 ↦ (${c345.samples[0].triple.join(', ')}) rebuilt as ${s47.sum} ≡ ${s47.value}; 55 ↦ (${c345.samples[1].triple.join(', ')}) rebuilt as ${s55.sum} ≡ ${s55.value}; (2, 3, 5): idempotents (${c235.idempotents.join(', ')}), one value in each of ${c235.reachedCells} cells; (2, 4, 6): 48 values reach only ${c246.reachedCells} cells, ${c246.multiplicity[4] ? 4 : '?'} on each, ${c246.emptyCells} cells empty, (1, 1, 5) ← ${inc[2].preimages.join(', ')}`,
      proj: `${ps.map((p) => `d = (${p.d.map(mn).join(', ')}): Q_d Q_x v₀ = (${p.xFirst.remainder.map(mn).join(', ')}), Q_x Q_d v₀ = (${p.dFirst.remainder.map(mn).join(', ')}), ΔR = (${p.deltaR.map(mn).join(', ')}), ‖ΔR‖² = ${p.deltaRNormSq}, ${p.commuteOnBasis ? 'commuting' : 'not commuting'} on the basis`).join('; ')}; both blades are idempotent; the quaternion triad detGram3(1, pHalf, qHalf) = ${ps[0].quaternionTriadGram}`,
      euclid: `(55, 34): ${e.beats} beats, quotients [${e.continuedFraction.join(', ')}], gcd = ${e.gcd}, convergents ${e.convergents.join(', ')}${e.lastConvergentEqualsInput ? ' (the last equals 55/34)' : ''}, adjacent determinants ${e.determinants.map(mn).join(', ')}${e.determinantsAlternate ? ' (alternating)' : ''}, all in lowest terms: ${e.convergentsCoprime ? 'yes' : 'no'}, Bézout 55 · (${mn(e.bezout.x)}) + 34 · ${mn(e.bezout.y)} = 1: ${e.bezout.holds ? 'holds' : 'fails'}; (64, 8): ${e64.beats} beat, [${e64.continuedFraction.join(', ')}], gcd = ${e64.gcd}; beat counts L = 1 … ${H.maxBeats} over all ${H.pairs} pairs: ${H.beatCounts.join(', ')}, the longest only (${H.maxPairs.map((p) => p.join(', ')).join('), (')}), ${H.atLeastNine} pairs with 9 or more`,
      theta: `${D.bisections} bisections (alternating Taylor partial sums S₁₃ ≤ cos x ≤ S₁₄) trap θ* in [${D.lowerDecimal}…, ${D.upperDecimal}…], width 2⁻⁴⁸: ${D.widthIsTwoToMinus48 ? 'yes' : 'no'}; the first ${D.prefixLength} terms both ends share are [${D.certifiedPrefix[0]}; ${D.certifiedPrefix.slice(1).join(', ')}, …]`,
      sr: `${cy.map((c) => `u = ${c.u}: ${c.kappaTime} + ${c.kappaSpace} = ${c.sum}`).join('; ')}`,
      gr: `R_mass = 8, 32, 56 give Q_grav = ${gv.frames.map((f) => f.qGrav).join(', ')}, Q_grav/64 = ${gv.frames.map((f) => f.epsilon).join(', ')}, and 8 × 8 = ${gv.renormalized}; for M = 1 the areal radius at ρ = 1/2 is ${gv.throat.minimumArealRadius} = 2M, and at ρ = ${gv.throat.samples.map((s) => s.r).join(', ')} the inversion preserves the areal radius and the conformal radial line element ψ(ι(ρ))⁴(ι′(ρ))² = ψ(ρ)⁴, is an involution and stays at least 2M: ${thr ? 'all hold' : 'not all hold'}; the three residues of 55 are (${gv.u64.residuesOf55.join(', ')}) and dividing (55, 34) takes ${gv.u64.serialDivisions} beats; graviton polarizations (D − 2)(D − 1)/2 − 1 for D = 3, 4, 5 are ${gv.gravitonPolarizations.map((g) => g.count).join(', ')}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.textContent = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    crt: ['每个余数格落入了几个 u（随 λ）', 'How many values of u each residue cell has received (along λ)'],
    proj: ['顺序差 ‖ΔR‖² = 2 sin² 2θ 随第二把切刀的倾角 θ', 'The order discrepancy ‖ΔR‖² = 2 sin² 2θ against the tilt θ of the second blade'],
    euclid: ['1 ≤ b < a ≤ 64 全部 2,016 对的辗转拍数', 'Euclidean beat counts of all 2,016 pairs 1 ≤ b < a ≤ 64'],
    sr: ['κ_time 与 κ_space 随 u 的分账，和恒为 1', 'κ_time and κ_space along u, always summing to 1'],
    gr: ['64 槽帧里的 R_mass 与 Q_grav（随 λ）', 'R_mass and Q_grav in the 64-slot frame (along λ)']
  };
  const PLOT_THETA = ['θ* 对 1 的余数 r_k：越来越小，却从不为 0', 'The remainders r_k of θ* against 1: ever smaller, never 0'];
  /** kit.plot sets an x-axis label inside the plot box (bottom right, just above the axis), where the right-hand bar or
      curve, the grid and the frame run through it. Here the label gets a row of its own under the tick labels: the
      bottom pad grows by XROW and the label sits on the canvas's bottom edge, right-aligned with the plot box, so no bar,
      curve, grid line or tick label can reach it at any width. */
  const XROW = 9;
  function axesWithLabelRow(g, a) {
    const { xLabel, ...rest } = a;
    g.axes(rest);
    if (!xLabel) return;
    const c = g.ctx;
    c.save();
    c.globalAlpha = 1; c.fillStyle = P.dim; c.font = `10.5px ${TRV.fonts.body}`; c.textAlign = 'right'; c.textBaseline = 'bottom';
    c.fillText(xLabel, g.pl + g.iw, g.H - 1);
    c.restore();
  }
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22 + XROW], s0 = S.scene;
    $('plotTitle').innerHTML = L(...(s0 === 'euclid' && S.pair === 'theta' ? PLOT_THETA : PLOTS[s0]));
    let meta = '';
    if (s0 === 'crt') {
      const { C, filled } = Mx.cr, cnt = new Map();
      for (let u = 0; u < filled; u++) { const k = resid(C, u).join(','); cnt.set(k, (cnt.get(k) || 0) + 1); }
      const K = C.maxMult, hist = Array(K + 1).fill(0);
      let emptyForever = 0;
      for (const c of C.cells) { const k = cnt.get(c.key) || 0; hist[k]++; if (!c.pre.length) emptyForever++; }
      const top = C.cells.length * 1.18, g = kit.plot(cv, { x: [-0.6, K + 0.6], y: [0, top], pad });
      axesWithLabelRow(g, { xTicks: Array.from({ length: K + 1 }, (_, k) => k), yTicks: [0, C.cells.length], xLabel: L('落入的 u 个数', 'values of u received') });
      for (let k = 0; k <= K; k++) {
        if (k === 0 && emptyForever) { g.rect(-0.34, 0, 0.34, emptyForever, P.magenta, { alpha: 0.55 }); g.rect(-0.34, emptyForever, 0.34, hist[0], P.dim, { alpha: 0.6 }); }
        else g.rect(k - 0.34, 0, k + 0.34, hist[k], k === 0 ? P.dim : k === 1 ? P.cyan : P.magenta, { alpha: 0.85 });
        if (hist[k]) g.text(k, hist[k] + top * 0.06, String(hist[k]), k === 1 ? P.cyan : k === 0 ? P.ink : P.magenta, { size: 10.5 });
      }
      meta = `${L('已放', 'placed')} ${filled} / ${C.n}${C.coprime ? '' : ` · ${C.emptyCount} ${L('格永远是空的', 'cells stay empty')}`}`;
    } else if (s0 === 'proj') {
      const g = kit.plot(cv, { x: [0, 90], y: [-0.08, 2.4], pad }), st = Mx.pj;
      axesWithLabelRow(g, { xTicks: [0, 15, 30, 45, 60, 75, 90], yTicks: [0, 1, 2], xLabel: 'θ (°)' });
      g.line(Array.from({ length: 91 }, (_, i) => [i, 2 * Math.sin(2 * i * PI / 180) ** 2]), P.magenta, { width: 2.2 });
      const marks = [[45, 2, '(1, 1, 0)'], [Math.atan2(2, 1) * 180 / PI, 32 / 25, '(1, 2, 0)'], [90, 0, '(0, 1, 0)']];
      marks.forEach(([x, y, t]) => { g.dot(x, y, P.magenta, 3.4); g.text(x + (x > 80 ? -2 : 2), y + 0.18, t, P.ink, { align: x > 80 ? 'right' : 'left', size: 10 }); });
      const th = st.th * 180 / PI;
      g.vline(th, P.ink, { alpha: 0.8 }); g.dot(th, st.beats >= 2 ? st.dR2 : 0, P.ink, 3.8);
      g.text(4, 2.18, '2 sin² 2θ', P.magenta, { align: 'left', size: 10.5 });
      meta = `θ = ${fix(th, 1)}° · ‖ΔR‖² = ${fix(st.beats >= 2 ? st.dR2 : 0, 3)}`;
    } else if (s0 === 'euclid' && S.pair === 'theta') {
      const { lay, done } = Mx.eu, g = kit.plot(cv, { x: [0.4, 8.6], y: [-4.6, 0.4], pad });
      axesWithLabelRow(g, { xTicks: [1, 2, 3, 4, 5, 6, 7, 8], yTicks: [-4, -3, -2, -1, 0], xLabel: 'k' });
      for (let k = 1; k <= 8; k++) g.dot(k, Math.log10(lay.rs[k + 1]), k <= done ? P.cyan : P.dim, k === done ? 4.2 : 3);
      g.text(0.6, -4.2, 'log_{10} r_{k}', P.cyan, { align: 'left', size: 10 });
      meta = `[0; ${lay.qs.slice(1, Math.max(1, done)).join(', ')}${done > 1 ? ', ' : ''}…]`;
    } else if (s0 === 'euclid') {
      const H = euclidHistogramCore(64), Lc = Mx.eu.n, g = kit.plot(cv, { x: [0.4, 8.6], y: [0, 640], pad });
      axesWithLabelRow(g, { xTicks: [1, 2, 3, 4, 5, 6, 7, 8], yTicks: [0, 200, 400, 600], xLabel: L('拍数 L', 'beats L') });
      H.counts.forEach((c, i) => { const k = i + 1; g.rect(k - 0.34, 0, k + 0.34, Math.max(c, 3), P.magenta, { alpha: k === Lc ? 0.95 : 0.5 }); g.text(k, Math.max(c, 3) + 34, String(c), k === Lc ? P.ink : P.dim, { size: 10 }); });
      meta = `(${PAIRS[S.pair].join(', ')}): L = ${Lc} · ${L('同拍数的对', 'pairs with this L')} ${H.counts[Lc - 1]}`;
    } else if (s0 === 'sr') {
      const g = kit.plot(cv, { x: [0, 1], y: [-0.05, 1.14], pad }), s = Mx.sr;
      axesWithLabelRow(g, { xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [0, 0.5, 1], xLabel: 'u' });
      const xs = Array.from({ length: 101 }, (_, i) => i / 100), kt = (u) => ((1 - u * u) / (1 + u * u)) ** 2;
      g.hline(1, P.violet, { dash: [4, 3] });
      g.line(xs.map((u) => [u, kt(u)]), P.magenta, { width: 2.2 });
      g.line(xs.map((u) => [u, 1 - kt(u)]), P.cyan, { width: 2.2 });
      [0, 1 / 3, 1 / 2, 1].forEach((u) => { g.dot(u, kt(u), P.magenta, 3); g.dot(u, 1 - kt(u), P.cyan, 3); });
      g.vline(s.u, P.ink, { alpha: 0.8 });
      g.text(0.03, 0.9, 'κ_{time}', P.magenta, { align: 'left', size: 10.5 });
      g.text(0.03, 0.12, 'κ_{space}', P.cyan, { align: 'left', size: 10.5 });
      g.text(0.97, 1.07, L('和 = 1', 'sum = 1'), P.violet, { align: 'right', size: 10 });
      meta = `u = ${s.exact ? qstr(s.exact) : fix(s.u, 3)}`;
    } else {
      const g = kit.plot(cv, { x: [0, 1], y: [0, 74], pad }), st = Mx.gr;
      axesWithLabelRow(g, { xTicks: [0, 0.375, 0.75, 1], yTicks: [0, 8, 32, 56, 64], xLabel: 'λ' });
      const xs = Array.from({ length: 201 }, (_, i) => i / 200);
      g.hline(64, P.ink, { dash: [4, 3] });
      g.hline(8, P.violet, { dash: [3, 3] });
      g.line(xs.map((l) => [l, grState(l).R]), P.cyan, { width: 2.2 });
      g.line(xs.map((l) => [l, grState(l).Q]), P.magenta, { width: 2.2 });
      g.vline(st.lam, P.ink, { alpha: 0.8 });
      g.text(0.02, 60, '64', P.ink, { align: 'left', size: 10 });
      g.text(0.98, 12, 'ε_{self} = 1/8', P.violet, { align: 'right', size: 10 });
      g.text(0.4, 46, 'R_{mass}', P.cyan, { align: 'left', size: 10.5 });
      g.text(0.4, 22, 'Q_{grav}', P.magenta, { align: 'left', size: 10.5 });
      meta = `R = ${st.R} · Q = ${st.Q}${st.flipping ? ' · 8 → 64' : ''}`;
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
  function showGroup() { document.querySelectorAll('#choiceChips .grp').forEach((g) => { g.hidden = g.dataset.for !== S.scene; }); }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'crt'; sceneChips.set(S.scene, true); showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'math'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  function setSel(t) {
    const C = crtOf(S.mods);
    if (Array.isArray(t) && t.length === 3 && t.every((x, i) => Number.isInteger(x) && x >= 0 && x < C.m[i])) S.sel = t.slice();
    selChips.set(selKeyOf(C, S.sel), true);
  }
  function setSelKey(k) { const s = selOfKey(crtOf(S.mods), k); if (s) setSel(s); }
  function setMods(v) {
    S.mods = MOD_KEYS.includes(String(v)) ? String(v) : '345'; modChips.set(S.mods, true); FITTED = null;
    setSelKey(S.mods === '246' ? 'c115' : 'u47');
  }
  function setBlade(v) { S.blade = BLADE_KEYS.includes(v) ? v : 'diag'; bladeChips.set(S.blade, true); }
  function setPair(v) { const k = String(v).replace(/\s+/g, '').replace(/^\(|\)$/g, ''); S.pair = PAIR_KEYS.includes(k) ? k : '55,34'; pairChips.set(S.pair, true); FITTED = null; }
  function goStop(next) {
    const st = stopsOf(), i = stepIndex();
    clock.set(next ? st[Math.min(st.length - 1, i + 1)] : 0);
  }
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  const modChips = kit.chips($('modChips'), 'mod', (v) => { stopBootPlay(); cards.mark(null); setMods(v); paint(); });
  const bladeChips = kit.chips($('bladeChips'), 'blade', (v) => { stopBootPlay(); cards.mark(null); setBlade(v); paint(); });
  const pairChips = kit.chips($('pairChips'), 'pair', (v) => { leave(); setPair(v); paint(); });
  const uChips = kit.chips($('uChips'), 'u', (v) => { leave(); clock.set(qnum(qparse(v))); });
  const GR_LAM = { 8: 0, 32: 0.375, 56: 0.75, flip: 1 };
  const grChips = kit.chips($('grChips'), 'gr', (v) => { leave(); clock.set(GR_LAM[v]); });
  const selChips = kit.chips($('selChips'), 'sel', (v) => { leave(); setSelKey(v); paint(); });
  document.querySelectorAll('[data-bump]').forEach((b) => b.addEventListener('click', () => {
    leave(); const C = crtOf(S.mods), i = Number(b.dataset.bump), t = S.sel.slice(); t[i] = (t[i] + 1) % C.m[i]; setSel(t); paint();
  }));
  $('resetBtn').addEventListener('click', () => { leave(); goStop(false); });
  $('stepBtn').addEventListener('click', () => { leave(); goStop(true); });
  $('resetChip').addEventListener('click', () => { leave(); goStop(false); });
  $('stepChip').addEventListener('click', () => { leave(); goStop(true); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'math' ? 'phys' : 'math'); });
  kit.keys({ l: () => setLens(S.lens === 'math' ? 'phys' : 'math') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'crt-coprime-60-spatial-remainder-lattice': { scene: 'crt', mods: '345', sel: 'u47', play: true, still: 'end' },
    'commuting-orthogonal-vs-tilted-45deg-slices': { scene: 'proj', blade: 'diag', play: true, still: 'end' },
    'euclidean-continued-fraction-55-34-clock': { scene: 'euclid', pair: '55,34', play: true, still: 'end' },
    'sr-constant-dividend-cayley-budget': { scene: 'sr', play: true, still: 1 / 3 },
    'gr-mass-congestion-and-klein-throat-flip': { scene: 'gr', play: true, still: 'end' }
  };
  const NOTES = {
    'crt-coprime-60-spatial-remainder-lattice': ['余数盒的三条棱是 u mod 3、u mod 4、u mod 5。λ 把 u = 0, 1, …, 59 依次放进它的格 (u mod 3, u mod 4, u mod 5)：放到的格变成青色，还没放到的是灰色方块；放完时 60 个格全是青色，没有一个格放了两次。紫色格是 u = 47 ↦ (2, 3, 2)，琥珀圆圈标着它，幂等元 (40, 45, 36) 把它还原：40 · 2 + 45 · 3 + 36 · 2 = 287 ≡ 47 (mod 60)。在舞台右上角换成 (2, 4, 6)：48 个 u 只落进 12 个格，每格叠成 4 层（1 层青色、3 层品红的混叠），其余 36 个格是品红的虚格，例如 (1, 0, 0) 无解。', 'The three edges of the residue box are u mod 3, u mod 4 and u mod 5. λ places u = 0, 1, …, 59 in turn into its cell (u mod 3, u mod 4, u mod 5): a filled cell turns cyan, one not yet filled is grey; at the end all 60 cells are cyan and no cell was filled twice. The violet cell is u = 47 ↦ (2, 3, 2), marked by the amber ring, and the idempotents (40, 45, 36) rebuild it: 40 · 2 + 45 · 3 + 36 · 2 = 287 ≡ 47 (mod 60). Switch to (2, 4, 6) top right: 48 values of u land in only 12 cells, each stacked in 4 layers (1 cyan, 3 magenta aliases), and the other 36 cells are magenta ghosts with no solution, such as (1, 0, 0).'],
    'commuting-orthogonal-vs-tilted-45deg-slices': ['紫色箭头是探针 v₀ = (2, 2, 3)，两块半透明的刀面是 dₓ 与 d 的正交补平面。λ 的前一段用两把正交切刀 dₓ = (1, 0, 0)、d = (0, 1, 0)：实线（先 dₓ）与虚线（先 d）两种次序的品红箭头各削两拍，青色余数落在同一点 (0, 0, 3)。之后第二把切刀转到 45° 的 (1, 1, 0)：先 dₓ 的余数停在 (−1, 1, 3)，先 d 的停在 (0, 0, 3)，两个青色余数之间的品红箭头是顺序差 ΔR = (−1, 1, 0)，‖ΔR‖² = 2。', 'The violet arrow is the probe v₀ = (2, 2, 3), and the two translucent blades are the orthogonal complements of dₓ and d. In the first part of λ the blades are orthogonal, dₓ = (1, 0, 0) and d = (0, 1, 0): the magenta arrows of both orders, solid (dₓ first) and dashed (d first), cut two beats each, and the cyan remainders land on the same point (0, 0, 3). Then the second blade turns to the 45° direction (1, 1, 0): with dₓ first the remainder stops at (−1, 1, 3), with d first at (0, 0, 3), and the magenta arrow between the two cyan remainders is the order discrepancy ΔR = (−1, 1, 0), ‖ΔR‖² = 2.'],
    'euclidean-continued-fraction-55-34-clock': ['紫色底板是 55 × 34 的长方形。每一拍从剩下的长方形里切下商数个正方形：品红方块是切下的正方形，越晚切下的越高；青色板是剩下的余数长方形，它的短边是下一拍的除数。8 拍依次切下 1, 1, 1, 1, 1, 1, 1, 2 个正方形，55/34 = [1; 1, 1, 1, 1, 1, 1, 2]；紫珠标出每拍的渐近分数 1/1, 2/1, 3/2, 5/3, 8/5, 13/8, 21/13, 55/34。最后切下的是两个边长 1 的正方形，青色圆环标着 r₇ = gcd(55, 34) = 1，r₈ = 0，停机。单步一次走一拍，重置回到开头。', 'The violet base is the 55 × 34 rectangle. Each beat cuts as many squares as the quotient from the rectangle left over: the magenta blocks are the squares cut, taller the later they come; the cyan plate is the remainder rectangle, whose short side is the divisor of the next beat. The 8 beats cut 1, 1, 1, 1, 1, 1, 1 and 2 squares, 55/34 = [1; 1, 1, 1, 1, 1, 1, 2]; the violet beads mark the convergents 1/1, 2/1, 3/2, 5/3, 8/5, 13/8, 21/13 and 55/34. The last cut is two squares of side 1, and the cyan ring marks r₇ = gcd(55, 34) = 1 with r₈ = 0: the division halts. Step takes one beat at a time and Reset goes back to the start.'],
    'sr-constant-dividend-cayley-budget': ['紫色的是半径 1 的四分之一圆和斜边：直角三角形的竖边是固有时比 (1 − u²)/(1 + u²)，横边是速度 v/c = 2u/(1 + u²)。品红方块画在竖边上，面积是固有时份额；青色方块画在横边下，面积是空间份额；紫色玻璃正方形画在斜边上，面积总是 1。u = 1/3 时两块是 16/25 与 9/25；u = 1/2 时对调成 9/25 与 16/25。左边玻璃锥是零光锥，墨色世界线随 u 倾斜，u = 1 时贴上锥面，品红方块消失。', 'In violet, the quarter circle of radius 1 and the hypotenuse: the vertical leg of the right triangle is the proper-time ratio (1 − u²)/(1 + u²) and the horizontal leg the speed v/c = 2u/(1 + u²). The magenta block stands on the vertical leg and its area is the proper-time share; the cyan block hangs under the horizontal leg and its area is the spatial share; the violet glass square on the hypotenuse always has area 1. At u = 1/3 the two blocks are 16/25 and 9/25; at u = 1/2 they swap to 9/25 and 16/25. The glass cone on the left is the null cone; the ink worldline tilts with u and lies on the cone at u = 1, where the magenta block vanishes.'],
    'gr-mass-congestion-and-klein-throat-flip': ['上方 8 × 8 的 64 个槽：青色高块是质量余数，品红扁块是时间商。λ 让质量余数从 8 涨到 32 再到 56，时间商从 56 降到 32 再到 8。只剩中央 8 个品红槽（8/64 = 1/8）时，它们变成紫色，穿过下方墨色喉道曲面的最窄处（紫色圆环，面积半径 2M），在下面展开成 8 × 8 = 64 个紫色槽：这一步是本书的类比（MODEL），标准喉道在这里并不翻转。右边的 u64 芯片是示意（MODEL）：3 条青色通道在 1 个周期里同时算出 55 的三个余数 (1, 3, 0)，它们互不依赖；品红的 8 段除法链沿辗转递推一段等一段，每段的除数是上一段的余数。', 'On top, 64 slots in an 8 × 8 board: cyan tall blocks are the mass remainder and magenta flat blocks the time quotient. λ raises the mass remainder from 8 to 32 to 56 and lowers the time quotient from 56 to 32 to 8. When only the central 8 magenta slots are left (8/64 = 1/8), they turn violet, pass the narrowest part of the ink throat surface below (the violet circle, areal radius 2M) and expand underneath into 8 × 8 = 64 violet slots: this step is an analogy of the book (MODEL), and the standard throat does not flip here. The u64 die to the right is an illustration (MODEL): 3 cyan lanes compute the three residues (1, 3, 0) of 55 together in 1 cycle, as none depends on another; the 8 magenta divisions follow the Euclidean recurrence, each waiting for the remainder of the last as its divisor.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'crt-coprime-60-spatial-remainder-lattice': ['60 个 u 填满 60 个青色格、不重不漏；紫色格 47 ↦ (2, 3, 2)。', 'The 60 values of u fill the 60 cyan cells once each; the violet cell is 47 ↦ (2, 3, 2).'],
    'commuting-orthogonal-vs-tilted-45deg-slices': ['45° 斜切后两种次序的余数相差 ΔR = (−1, 1, 0)。', 'With the 45° blade the two orders leave remainders ΔR = (−1, 1, 0) apart.'],
    'euclidean-continued-fraction-55-34-clock': ['(55, 34) 走满 8 拍：[1; 1, 1, 1, 1, 1, 1, 2]，gcd = 1。', '(55, 34) runs all 8 beats: [1; 1, 1, 1, 1, 1, 1, 2], gcd = 1.'],
    'sr-constant-dividend-cayley-budget': ['u = 1/3：品红 16/25 加青色 9/25，等于斜边上的 1。', 'u = 1/3: magenta 16/25 plus cyan 9/25 make the 1 on the hypotenuse.'],
    'gr-mass-congestion-and-klein-throat-flip': ['时间商挤到 8 个槽后，紫色余核穿过喉道展开成 64（MODEL）。', 'Once time is squeezed into 8 slots, the violet core crosses the throat into 64 (MODEL).']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.mods != null) setMods(p.mods);
    if (p.sel != null) setSelKey(p.sel);
    if (p.blade != null) setBlade(p.blade);
    if (p.pair != null) setPair(p.pair);
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、在舞台右上角换模、切刀、初值、u 或质量帧，点余数格，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play: switch the scene, change the moduli, the blade, the start, u or the mass frame top right on the stage, click a residue cell, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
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
    mods: S.mods, sel: S.sel.slice(), blade: S.blade, pair: S.pair, step: { index: stepIndex(), of: stopsOf().length - 1 } });
  function activePoints() {
    const C = crtOf(S.mods), st = euclidState(S.pair, S.lam), pj = projState(S.blade, S.lam), sr = srState(S.lam), gr = grState(S.lam);
    return {
      crt: { selected: S.sel.slice(), selectedCentre: cellC(C, S.sel), filled: crtState(S.mods, S.lam).filled, head: crtState(S.mods, S.lam).head },
      proj: { beats: pj.beats, thetaDeg: pj.th * 180 / PI, xFirst: pj.a2.r, dFirst: pj.b2.r, deltaR: pj.dR, deltaRNormSq: pj.dR2 },
      euclid: { done: st.done, of: st.n, quotients: st.lay.qs.slice(), remainders: st.lay.rs.slice() },
      sr: { u: sr.u, beta: sr.beta, tau: sr.tau, exact: sr.exact ? qasc(sr.exact) : null },
      gr: { rMass: gr.R, qGrav: gr.Q, flip: gr.f }
    };
  }
  /** Exact audits, computed in BigInt and handed out as strings and numbers. */
  const AUDITS = { crtAudit, cellAudit, projectionAudit, euclidAudit, euclidHistogramAudit, dottieCFAudit, cayleyAudit, gravityAudit };
  const LAB = Object.freeze(Object.assign({
    get state() {
      return JSON.parse(JSON.stringify(Object.assign(stateNow(), {
        activePoints: activePoints(), camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME
      })));
    },
    getState() { return this.state; },
    get snapshot() {
      return JSON.parse(JSON.stringify({ state: stateNow(), hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }, key: $('roKey').textContent,
        readouts: ['roCrt', 'roCell', 'roProj', 'roEuclid', 'roSr', 'roGr'].map((id) => $(id).textContent), labels: PLACED }));
    },
    /** The default audits of the five cards in one object (exact; BigInt values as strings). */
    get audits() {
      return { crt: crtAudit(3, 4, 5), crtNonCoprime: crtAudit(2, 4, 6), projection: projectionAudit('diag'), projectionOrthogonal: projectionAudit('ortho'), euclid: euclidAudit(55, 34), deadCrystal: euclidAudit(64, 8),
        histogram: euclidHistogramAudit(64), dottie: dottieCFAudit(), cayley: U_KEYS.map(cayleyAudit), gravity: gravityAudit(56) };
    },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      leave();
      if (o.scene != null) setScene(o.scene, true);
      if (o.lens != null) setLens(o.lens, true);
      if (o.mods != null) setMods(o.mods);
      if (o.sel != null) { if (Array.isArray(o.sel)) setSel(o.sel.map(Number)); else setSelKey(String(o.sel)); }
      if (o.blade != null) setBlade(o.blade);
      if (o.pair != null) setPair(o.pair);
      if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      paint();
    },
    /** One Euclidean beat further (switches to the Euclidean scene); a no-op after the last beat. */
    stepEuclid() { leave(); if (S.scene !== 'euclid') setScene('euclid', true); goStop(true); paint(); return this.state.activePoints.euclid; },
    /** Back to beat 0 of the Euclidean scene. */
    resetEuclid() { leave(); if (S.scene !== 'euclid') setScene('euclid', true); goStop(false); paint(); return this.state.activePoints.euclid; },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle's anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of the centre of residue cell (r₁, r₂, r₃) of the current moduli. */
    cellPoint(t) { return this.project(cellC(crtOf(S.mods), t)); },
    /** Viewport coordinates of a world point under the current camera, and its depth (larger = nearer the viewer). */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1], depth: q[2] }; }
  }, AUDITS));
  window.__SPACETIME_QR_LAB__ = LAB;
  window.SPACETIME_QR_DEBUG = LAB;
  window.TRV_THUMB = () => { cards.pick('crt-coprime-60-spatial-remainder-lattice'); clock.pause(); clock.set(1); sc.view([VIEWS.crt[0], VIEWS.crt[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial('crt-coprime-60-spatial-remainder-lattice'));
  booting = false;
  paint();
})();
