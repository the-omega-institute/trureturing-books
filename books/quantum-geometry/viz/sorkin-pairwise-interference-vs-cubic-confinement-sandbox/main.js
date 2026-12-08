/* OMEGA//SORKIN-I3 · 两两干涉对比三次禁闭 · Pairwise interference against cubic confinement
   One rail, λ ∈ [0, 1], drives one quantity per scene; five scenes are drawn as lit solids (kit.solid):
     sorkin    an emitter |ψ⟩, a barrier with the three slits A, B, C (toggles), cyan pairwise arc bridges over open pairs,
               and a detector screen ⟨ψ| with the fringe of the chosen mask, the classical sum of its slits and the running
               inclusion–exclusion sum: λ adds the 8 masks of the 2³ cube one by one (+ABC, −AB, −BC, −CA, +A, +B, +C, −∅),
               so that at λ = 1 the running sum is I₃(u). Exact part: the 125 integer triples in {−2, …, 2}³ (BigInt).
     saddle    the intensity over (ψ_A, ψ_B) at ψ_C = 0 and dephasing η: λ blends the Born square (1 − η)(Σψ)² + ηΣψ²
               (a bowl) into the chosen rule; the point (1, −2, 0) is marked.
     signal    Alice and Bob outside the light cones of each other; Bob turns his basis by the rational Cayley rotation
               ((1 − t²)/(1 + t²), 2t/(1 + t²)) with t = λ/2 taken to a multiple of 1/200; the column of Alice stacks |x|ᵖ and |y|ᵖ against the level 1.
     bargmann  the spherical triangle of the rays a = (1, 0, 0, 0), b = (1, 1, 0, 0), c = (1, 0, 1, 0) (detGram3 = 1/4) and the
               8 × 8 board ρ = vvᵀ of the open slits among slitA, slitB, slitC: λ = η scales the 56 off-diagonal bridges by 1 − η.
     simplex   the violet cell of the cubic field ℚ[x]/(3x³ − 1): λ walks q = x, x², three shares x³ = 1/3 stacking to 1 on
               the cyan scalar axis, and the singlet leaving through the three slits to the screen.
   Every number is computed on the page; rationals are exact (BigInt). Colours come from TRV.palette (the computed --tr-*
   tokens) at every frame: cyan, magenta, violet, ink and dim on the stage; amber only for the current choice and the handle.
   Read-only probe: window.SORKIN_PAIRWISE_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI;
  const O3 = [0, 0, 0];
  const SCENES = ['sorkin', 'saddle', 'signal', 'bargmann', 'simplex'];
  const VIEWS = { sorkin: [-0.26, 0.5], saddle: [-0.62, 0.52], signal: [-0.2, 0.36], bargmann: [-0.32, 0.5], simplex: [-0.34, 0.48] };
  const SUP = (s) => `<sup>${s}</sup>`, SUB = (s) => `<sub>${s}</sub>`;
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };
  const clone = (o) => JSON.parse(JSON.stringify(o));

  /* ---------- exact rationals (BigInt) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  function Q(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d === 0n) throw new RangeError('zero denominator');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  /** A rational from '−1/3', '-2', '0.5', 3 or { n, d }. */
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
  const qabs = (a) => (a.n < 0n ? Q(-a.n, a.d) : a);
  const qneg = (a) => Q(-a.n, a.d);
  const qpowi = (a, k) => { let r = Q1; for (let i = 0; i < k; i++) r = qmul(r, a); return r; };
  const qsum = (xs) => xs.reduce((s, x) => qadd(s, x), QZ);
  /** A rational string for the stage and the readouts: long fractions (mid-rotation points) as ≈ a decimal; the probe keeps them exact. */
  const short = (str) => (String(str).length <= 11 ? String(str) : `≈ ${fix(qnum(qparse(str)), 4)}`);

  /* ---------- the rules ---------- */
  const RULES = ['quad', 'cubic-signed', 'cubic-abs', 'quartic'];
  const RULE_P = { quad: 2, 'cubic-signed': 3, 'cubic-abs': 3, quartic: 4 };
  const RULE_TXT = { quad: '(Σψ)²', 'cubic-signed': '(Σψ)³', 'cubic-abs': '|Σψ|³', quartic: '(Σψ)⁴' };
  const fR = (r, s) => (r === 'quad' ? s * s : r === 'cubic-signed' ? s * s * s : r === 'cubic-abs' ? Math.abs(s) ** 3 : s ** 4);
  const fQ = (r, s) => (r === 'quad' ? qmul(s, s) : r === 'cubic-signed' ? qcube(s) : r === 'cubic-abs' ? qcube(qabs(s)) : qpowi(s, 4));
  /** The second derivative f″(s) of a rule (exact; |s|³ is twice differentiable with f″ = 6|s|). */
  const f2Q = (r, s) => (r === 'quad' ? Q(2) : r === 'cubic-signed' ? qmul(Q(6), s) : r === 'cubic-abs' ? qmul(Q(6), qabs(s)) : qmul(Q(12), qmul(s, s)));
  const ETA_STOPS = ['0', '1/8', '1/4', '1/3', '1/2', '3/4', '1'];
  /** η on the rail of the Bargmann scene: λ taken to a multiple of 1/24 (so 1/8, 1/3 and 3/4 are exact stops). */
  const snapEta = (t) => qstr(Q(Math.round(clamp(t, 0, 1) * 24), 24));

  /* ---------- 1. eight masks and inclusion–exclusion ---------- */
  const MASK_IDS = ['none', 'A', 'B', 'C', 'AB', 'BC', 'CA', 'ABC'];
  const MASK_BITS = { none: 0, A: 1, B: 2, C: 4, AB: 3, BC: 6, CA: 5, ABC: 7 };
  const BITS_ID = { 0: 'none', 1: 'A', 2: 'B', 4: 'C', 3: 'AB', 6: 'BC', 5: 'CA', 7: 'ABC' };
  const maskName = (bits) => (bits === 0 ? '∅' : BITS_ID[bits]);
  const members = (bits) => [0, 1, 2].filter((k) => bits & (1 << k));
  const SLIT_NAMES = ['A', 'B', 'C'];
  /** The 8 terms of I₃ in the order the rail adds them: (mask bits, sign). */
  const IE = [[7, 1], [3, -1], [6, -1], [5, -1], [1, 1], [2, 1], [4, 1], [0, -1]];
  /** (1 − η)·f(Σ_{k∈S} a_k) + η·Σ_{k∈S} f(a_k): a rule under dephasing η (η = 0 coherent, η = 1 classical). */
  function weightQ(r, amps, bits, eta) {
    const ks = members(bits);
    const coh = fQ(r, qsum(ks.map((k) => amps[k]))), inc = qsum(ks.map((k) => fQ(r, amps[k])));
    return qadd(qmul(qsub(Q1, eta), coh), qmul(eta, inc));
  }
  const i3Q = (r, amps, eta) => IE.reduce((s, [b, sg]) => (sg > 0 ? qadd(s, weightQ(r, amps, b, eta)) : qsub(s, weightQ(r, amps, b, eta))), QZ);
  const i2Q = (r, amps, eta, j, k) => qsub(qsub(weightQ(r, amps, (1 << j) | (1 << k), eta), weightQ(r, amps, 1 << j, eta)), weightQ(r, amps, 1 << k, eta));
  const WITNESS = { quad: [2, 3, 0], 'cubic-signed': [1, 2, 3], 'cubic-abs': [1, 1, 1], quartic: [1, 1, 1] };
  const tripleCache = new Map();
  /** All 125 integer triples (a, b, c) ∈ {−2, …, 2}³: how many give I₃ = 0 under the rule at dephasing η. */
  function sorkinTriples(r, etaIn) {
    if (!RULES.includes(r)) return null;
    const eta = qparse(etaIn == null ? '0' : etaIn), key = `${r}|${qstr(eta)}`;
    if (tripleCache.has(key)) return tripleCache.get(key);
    let zero = 0, nonzero = 0;
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) {
      if (qsign(i3Q(r, [Q(a), Q(b), Q(c)], eta)) === 0) zero++; else nonzero++;
    }
    const w = WITNESS[r].map((x) => Q(x));
    const out = { rule: r, eta: qstr(eta), total: zero + nonzero, zero, nonzero,
      witness: { amps: WITNESS[r].slice(), I3: qstr(i3Q(r, w, eta)), I2: qstr(i2Q(r, w, eta, 0, 1)) },
      i2of23: qstr(i2Q(r, [Q(2), Q(3), QZ], eta, 0, 1)),
      weights: Object.fromEntries(MASK_IDS.map((id) => [id, qstr(weightQ(r, w, MASK_BITS[id], eta))])) };
    tripleCache.set(key, out);
    return out;
  }
  // the drawing of the screen: real amplitudes ψ_k(u) = sinc(βu)·cos(κ x_k u + θ₀) (MODEL), u along the screen
  const SLIT_X = [-0.5, 0, 0.5];
  const BETA = 0.7, KAP = 14, TH0 = 0.6;
  const sinc = (x) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(PI * x) / (PI * x));
  const psiAt = (k, u) => sinc(BETA * u) * Math.cos(KAP * SLIT_X[k] * u + TH0);
  const NU = 120, U0 = -1.08, U1 = 1.08;
  const US = Array.from({ length: NU + 1 }, (_, i) => U0 + (U1 - U0) * i / NU);
  const PSI = [0, 1, 2].map((k) => US.map((u) => psiAt(k, u)));
  function weightF(r, ps, bits, eta) { let s = 0, inc = 0; for (let k = 0; k < 3; k++) if (bits & (1 << k)) { s += ps[k]; inc += fR(r, ps[k]); } return (1 - eta) * fR(r, s) + eta * inc; }
  const screenCache = new Map();
  function screenOf(r, eta) {
    const key = `${r}|${eta}`;
    if (screenCache.has(key)) return screenCache.get(key);
    const Pm = Array.from({ length: 8 }, () => new Float64Array(NU + 1)), I3 = new Float64Array(NU + 1), I2 = new Float64Array(NU + 1);
    let maxP = 0, maxI3 = 0, minP = 0;
    for (let i = 0; i <= NU; i++) {
      const ps = [PSI[0][i], PSI[1][i], PSI[2][i]];
      for (let b = 0; b < 8; b++) { Pm[b][i] = weightF(r, ps, b, eta); maxP = Math.max(maxP, Math.abs(Pm[b][i])); minP = Math.min(minP, Pm[b][i]); }
      I3[i] = IE.reduce((s, [b, sg]) => s + sg * Pm[b][i], 0);
      I2[i] = Pm[3][i] - Pm[1][i] - Pm[2][i];
      maxI3 = Math.max(maxI3, Math.abs(I3[i]));
    }
    let maxI2 = 0; for (let i = 0; i <= NU; i++) maxI2 = Math.max(maxI2, Math.abs(I2[i]));
    const out = { rule: r, eta, P: Pm, I3, I2, maxP, minP, maxI3, maxI2 };
    screenCache.set(key, out);
    if (screenCache.size > 64) screenCache.delete(screenCache.keys().next().value);
    return out;
  }
  /** The running inclusion–exclusion sum on the screen after λ: k whole terms and a fraction f of the next. */
  function runningOf(scr, lam) {
    const x = clamp(lam, 0, 1) * 8, k = Math.min(8, Math.floor(x + 1e-9)), f = k < 8 ? x - k : 0, R = new Float64Array(NU + 1);
    for (let j = 0; j < k; j++) { const [b, sg] = IE[j]; for (let i = 0; i <= NU; i++) R[i] += sg * scr.P[b][i]; }
    if (k < 8 && f > 1e-9) { const [b, sg] = IE[k]; for (let i = 0; i <= NU; i++) R[i] += f * sg * scr.P[b][i]; }
    let max = 0; for (let i = 0; i <= NU; i++) max = Math.max(max, Math.abs(R[i]));
    return { R, k, f, max, term: k < 8 ? IE[k] : null };
  }

  /* ---------- 2. positivity and the saddle ---------- */
  const SAD = { span: 2.25, s: 0.42, k: 0.06, Z0: 16, n: 44 };
  const sadH = (z) => SAD.k * z / (1 + Math.abs(z) / SAD.Z0);
  const sadZ = (r, eta, lam, a, b) => (1 - lam) * weightF('quad', [a, b, 0], 7, eta) + lam * weightF(r, [a, b, 0], 7, eta);
  const PIT = [1, -2, 0];
  const pitCache = new Map();
  /** The point (1, −2, 0) at dephasing η and blend λ (exact): intensity, the coherent term (1 − 2 + 0)ᵖ and the curvature
      determinant of the surface over (ψ_A, ψ_B). */
  function pitOf(r, etaIn, lamIn) {
    if (!RULES.includes(r)) return null;
    const eta = qparse(etaIn), lam = qparse(lamIn), key = `${r}|${qstr(eta)}|${qstr(lam)}`;
    if (pitCache.has(key)) return pitCache.get(key);
    const amps = PIT.map((x) => Q(x)), s = qsum(amps), mix = (a, b) => qadd(qmul(qsub(Q1, lam), a), qmul(lam, b));
    const zq = weightQ('quad', amps, 7, eta), zr = weightQ(r, amps, 7, eta), z = mix(zq, zr);
    const hess = (rr) => { const off = qmul(qsub(Q1, eta), f2Q(rr, s)); return [qadd(off, qmul(eta, f2Q(rr, amps[0]))), off, qadd(off, qmul(eta, f2Q(rr, amps[1])))]; };
    const hq = hess('quad'), hr = hess(r), h = hq.map((x, i) => mix(x, hr[i]));
    const det = qsub(qmul(h[0], h[2]), qmul(h[1], h[1])), tr = qadd(h[0], h[2]);
    const detG = qmul(qmul(eta, eta), qsub(Q3, qmul(Q(2), eta)));                 // det of G_η = (1 − η)J + ηI, 3 × 3
    const odd = qeq(weightQ(r, amps.map(qneg), 7, eta), qneg(zr));                 // f(−ψ) = −f(ψ)?
    const out = { rule: r, eta: qstr(eta), lambda: qstr(lam), z: qstr(z), zF: qnum(z), zQuad: qstr(zq), zRule: qstr(zr), coherent: qstr(fQ(r, s)),
      hess: h.map(qstr), hessDet: qstr(det), hessSign: qsign(det), detG: qstr(detG), negative: qsign(z) < 0, saddle: qsign(det) < 0, odd,
      lamF: qnum(lam), hessTrace: qstr(tr),
      curvature: qsign(det) < 0 ? 'saddle' : qsign(det) > 0 ? (qsign(tr) > 0 ? 'bowl' : 'dome') : 'flat' };
    pitCache.set(key, out);
    if (pitCache.size > 600) pitCache.delete(pitCache.keys().next().value);
    return out;
  }
  /** The minimum of the intensity over the 9 × 9 rational grid ψ_A, ψ_B ∈ {−2, −3/2, …, 2}, ψ_C = 0 (exact). */
  function gridMin(r, etaIn) {
    const eta = qparse(etaIn);
    let best = null, at = null;
    for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
      const v = weightQ(r, [Q(i, 2), Q(j, 2), QZ], 7, eta);
      if (!best || qsign(qsub(v, best)) < 0) { best = v; at = [qstr(Q(i, 2)), qstr(Q(j, 2))]; }
    }
    return { min: qstr(best), at };
  }

  /* ---------- 3. the (3, 4, 5) rotation and the marginal of Alice ---------- */
  const marginalCache = new Map();
  /** Bob at t = k/200: (x, y) = ((1 − t²)/(1 + t²), 2t/(1 + t²)); Alice sums |x|ᵖ + |y|ᵖ over the outcomes of Bob. */
  function marginalAt(kIn) {
    const k = clamp(Math.round(Number(kIn)), 0, 100);
    if (marginalCache.has(k)) return marginalCache.get(k);
    const t = Q(k, 200), t2 = qmul(t, t), den = qadd(Q1, t2), x = qdiv(qsub(Q1, t2), den), y = qdiv(qmul(Q(2), t), den);
    const sums = {}, deficits = {}, sumsF = {};
    for (const p of [2, 3, 4]) { const s = qadd(qpowi(qabs(x), p), qpowi(qabs(y), p)); sums[p] = qstr(s); deficits[p] = qstr(qsub(s, Q1)); sumsF[p] = qnum(s); }
    const out = { k, t: qstr(t), x: qstr(x), y: qstr(y), xf: qnum(x), yf: qnum(y), sums, deficits, sumsF, unit: qeq(qadd(qmul(x, x), qmul(y, y)), Q1) };
    marginalCache.set(k, out);
    return out;
  }
  const signalK = (lam) => Math.round(clamp(lam, 0, 1) * 100);
  const PARALLELOGRAM = [2, 3, 4].map((p) => ({ p, lhs: 2 * Math.pow(2, 2 / p), rhs: 4 }));     // e₁, e₂ in the p-norm

  /* ---------- 4. the three-edge loop, the jet and the 8 × 8 board ---------- */
  const GRAM = (() => {
    const a = [1, 0, 0, 0], b = [1, 1, 0, 0], c = [1, 0, 1, 0];
    const dot = (u, w) => u.reduce((s, x, i) => s + x * w[i], 0);
    const kap = (u, w) => Q(dot(u, w) ** 2, dot(u, u) * dot(w, w));
    const nn = [dot(a, a), dot(b, b), dot(c, c)], ab = dot(a, b), bc = dot(b, c), ca = dot(c, a);
    const bargmann3 = Q(ab * bc * ca, nn[0] * nn[1] * nn[2]);
    const detGram3 = qsub(qadd(Q1, qmul(Q(2), bargmann3)), qadd(qadd(kap(a, b), kap(b, c)), kap(c, a)));
    // the three-anchor formula, and independently the 3 × 3 Gram determinant by cofactors
    const formula = nn[0] * nn[1] * nn[2] + 2 * ab * ca * bc - nn[0] * bc ** 2 - nn[1] * ca ** 2 - nn[2] * ab ** 2;
    const G = [[nn[0], ab, ca], [ab, nn[1], bc], [ca, bc, nn[2]]];
    const cof = G[0][0] * (G[1][1] * G[2][2] - G[1][2] * G[2][1]) - G[0][1] * (G[1][0] * G[2][2] - G[1][2] * G[2][0]) + G[0][2] * (G[1][0] * G[2][1] - G[1][1] * G[2][0]);
    // Tr(aaᵀ · bbᵀ · ccᵀ) by 4 × 4 matrix products
    const outer = (u) => u.map((x) => u.map((y) => x * y));
    const mm = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
    const M = mm(mm(outer(a), outer(b)), outer(c)), trace = M[0][0] + M[1][1] + M[2][2] + M[3][3];
    const ang = (u, w) => Math.acos(dot(u, w) / Math.sqrt(dot(u, u) * dot(w, w))) * 180 / PI;
    // the normalized overlap amplitude c(u, w) = ⟨u, w⟩/(‖u‖‖w‖) = ±√κ(u, w), written exactly (perfect squares taken out of the roots)
    const root = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n ? `${r}` : `√${n}`; };
    const amp = (u, w) => { const k = kap(u, w), num = root(Number(k.n)), den = root(Number(k.d)); return `${dot(u, w) < 0 ? '−' : ''}${den === '1' ? num : `${num}/${den}`}`; };
    return { a, b, c, kappa: { ab: qstr(kap(a, b)), bc: qstr(kap(b, c)), ca: qstr(kap(c, a)) }, amp: { ab: amp(a, b), bc: amp(b, c), ca: amp(c, a) },
      kappaProduct: qstr(qmul(qmul(kap(a, b), kap(b, c)), kap(c, a))), bargmann3: qstr(bargmann3), detGram3: qstr(detGram3),
      det: formula, detCofactor: cof, normProduct: nn[0] * nn[1] * nn[2], normalized: qstr(Q(formula, nn[0] * nn[1] * nn[2])), trace, overlapProduct: ab * bc * ca,
      angles: { ab: ang(a, b), bc: ang(b, c), ca: ang(c, a) } };
  })();
  const JET = (() => {
    // (s + εd)ᵖ at s = 2, d = 1: Jet2 keeps the coefficients of 1, ε and ε²; ε³ = 0 drops the rest
    const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - i + 1) / i; return r; };
    const co = (p) => Array.from({ length: p + 1 }, (_, k) => binom(p, k) * 2 ** (p - k));
    const sq = co(2), cu = co(3);
    return { s: 2, d: 1, square: { coeffs: sq, kept: sq.slice(0, 3), dropped: sq.slice(3) }, cube: { coeffs: cu, kept: cu.slice(0, 3), dropped: cu.slice(3) } };
  })();
  const SLITV = [[2, 0, 0, 1, 0, 0, 0, 0], [0, 3, 0, 0, -1, 0, 0, 0], [0, 0, -2, 0, 0, 2, 0, 0]];
  const vOf = (bits) => Array.from({ length: 8 }, (_, i) => members(bits).reduce((s, k) => s + SLITV[k][i], 0));
  /** The uniform detector on the 8 × 8 board: (1 − η)(Σv)² + ηΣv² (the closed form). */
  function detectorIntensity64(v, etaIn) {
    const eta = qparse(etaIn), s = Q(v.reduce((a, x) => a + x, 0)), sq = Q(v.reduce((a, x) => a + x * x, 0));
    return qadd(qmul(qsub(Q1, eta), qmul(s, s)), qmul(eta, sq));
  }
  /** The same reading cell by cell: Σ_jk of ρ = vvᵀ with off-diagonal cells times 1 − η. */
  function readCells(v, eta) {
    let s = QZ;
    for (let j = 0; j < 8; j++) for (let k = 0; k < 8; k++) { const e = Q(v[j] * v[k]); s = qadd(s, j === k ? e : qmul(qsub(Q1, eta), e)); }
    return s;
  }
  const boardCache = new Map();
  function boardOf(bits, etaIn) {
    const eta = qparse(etaIn), key = `${bits}|${qstr(eta)}`;
    if (boardCache.has(key)) return boardCache.get(key);
    const v = vOf(bits), Pm = {};
    let closed = true;
    for (const id of MASK_IDS) { const w = vOf(MASK_BITS[id]), c = readCells(w, eta); Pm[id] = c; if (!qeq(c, detectorIntensity64(w, eta))) closed = false; }
    const PB = (b) => Pm[BITS_ID[b]];
    const I3 = IE.reduce((s, [b, sg]) => (sg > 0 ? qadd(s, PB(b)) : qsub(s, PB(b))), QZ);
    const i2 = (j, k) => qsub(qsub(PB((1 << j) | (1 << k)), PB(1 << j)), PB(1 << k));
    const sq = v.reduce((a, x) => a + x * x, 0), total = sq * sq, diag = v.reduce((a, x) => a + x ** 4, 0), off = total - diag;
    let best = null;
    for (let j = 0; j < 8; j++) for (let k = j + 1; k < 8; k++) { const r = v[j] * v[k]; if (r && (!best || Math.abs(r) > Math.abs(best.rho))) best = { j, k, rho: r }; }
    const oneMinus = qsub(Q1, eta);
    const out = { mask: maskName(bits), bits, eta: qstr(eta), v, P: Object.fromEntries(Object.entries(Pm).map(([k, x]) => [k, qstr(x)])),
      I2AB: qstr(i2(0, 1)), I2BC: qstr(i2(1, 2)), I2CA: qstr(i2(0, 2)), I3: qstr(I3), closedForm: closed,
      hs: { total, diag, off, kept: qstr(qadd(Q(diag), qmul(qmul(oneMinus, oneMinus), Q(off)))), discarded: qstr(qmul(qmul(eta, eta), Q(off))) },
      cells: { diagonal: 8, bridges: 56, nonzeroDiagonal: v.filter((x) => x).length, nonzeroBridges: v.reduce((s, x, j) => s + v.filter((y, k) => k !== j && x * y !== 0).length, 0) },
      handle: best };
    boardCache.set(key, out);
    if (boardCache.size > 400) boardCache.delete(boardCache.keys().next().value);
    return out;
  }

  /* ---------- 5. the cubic field ℚ[x]/(3x³ − 1) ---------- */
  const r3add = (u, v) => u.map((a, i) => qadd(a, v[i]));
  /** (a + bx + cx²)(d + ex + fx²) with x³ = 1/3. */
  const r3mul = ([a, b, c], [d, e, f]) => [
    qadd(qmul(a, d), qmul(QTHIRD, qadd(qmul(b, f), qmul(c, e)))),
    qadd(qadd(qmul(a, e), qmul(b, d)), qmul(QTHIRD, qmul(c, f))),
    qadd(qadd(qmul(a, f), qmul(b, e)), qmul(c, d))];
  const r3norm = ([a, b, c]) => qadd(qsub(qcube(a), qmul(qmul(a, b), c)), qadd(qmul(QTHIRD, qcube(b)), qmul(Q(1, 9), qcube(c))));
  const FIELD = (() => {
    const X = [QZ, Q1, QZ], X2 = r3mul(X, X), X3 = r3mul(X2, X), QB = [QZ, QZ, Q3];
    const els = { q: X, qq: X2, qbar: QB, meson: r3mul(X, QB), x3: X3, rgb: r3add(r3add(X3, X3), X3) };
    const onAxis = (u) => qsign(u[1]) === 0 && qsign(u[2]) === 0;
    const elements = Object.fromEntries(Object.entries(els).map(([k, u]) => [k, { c: u.map(qstr), norm: qstr(r3norm(u)), onAxis: onAxis(u) }]));
    // the quadratic field ℚ[y]/(2y² − 1): y · y = 1/2, so two shares make 1; N(c₀ + c₁y) = c₀² − c₁²/2
    const y2 = Q(1, 2);
    return { elements, multiplicative: qeq(r3norm(els.meson), qmul(r3norm(X), r3norm(QB))), quadratic: { yy: qstr(y2), twoShares: qstr(qadd(y2, y2)), normY: qstr(qneg(qmul(Q(1, 2), Q1))) },
      roots: { two: Math.SQRT1_2, three: Math.cbrt(1 / 3) } };
  })();
  /** The stage of the assembly at λ: quark, diquark, three shares rising, singlet leaving. */
  function simplexStage(lam) {
    const l = clamp(lam, 0, 1);
    if (l < 0.3) return { key: 'quark', f: l / 0.3, el: 'q', show: 0, onScreen: false };
    if (l < 0.55) return { key: 'diquark', f: (l - 0.3) / 0.25, el: 'qq', show: 0, onScreen: false };
    if (l < 0.8) return { key: 'shares', f: (l - 0.55) / 0.25, el: 'x3', show: 0, onScreen: false };
    const f = (l - 0.8) / 0.2, show = smooth((f - 0.7) / 0.3);
    return { key: 'singlet', f, el: 'rgb', show, onScreen: show > 0.01 };
  }

  /* ---------- state ---------- */
  const S = { scene: 'sorkin', lens: 'geom', lam: 1, mask: 7, rule: 'quad', eta: '0', view: 'oblique' };
  const etaNum = () => qnum(qparse(S.eta));
  const lamTick = (l) => Math.round(clamp(l, 0, 1) * 100);
  const lamSnap = (l) => lamTick(l) / 100;
  const lamQ = () => qstr(Q(lamTick(S.lam), 100));
  function model() {
    const en = etaNum(), scr = screenOf(S.rule, en);
    return { en, scr, run: runningOf(scr, S.lam), tri: sorkinTriples(S.rule, S.eta), triQ: sorkinTriples('quad', '0'),
      pit: pitOf(S.rule, S.eta, lamQ()), pitEnd: pitOf(S.rule, S.eta, '1'), mg: marginalAt(signalK(S.lam)), board: boardOf(S.mask, S.eta), st5: simplexStage(S.lam) };
  }

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probe = document.createElement('div'); probe.hidden = true; probe.style.position = 'absolute'; tagBox.appendChild(probe);
  const options = { canvas: $('cv'), yaw: VIEWS.sorkin[0], pitch: VIEWS.sorkin[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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

  function camAxes() {
    const cy = Math.cos(sc.cam.yaw), sy = Math.sin(sc.cam.yaw), cp = Math.cos(sc.cam.pitch), sp = Math.sin(sc.cam.pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  }
  const viewD = (view) => { const [yaw, pitch] = view; return [-Math.sin(yaw) * Math.cos(pitch), -Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch)]; };
  /** A box [x0, x1] × [y0, y1] × [z0, z1] appended to a vertex/face list. */
  function pushBox(m, x0, x1, y0, y1, z0, z1) {
    const b = m.vertices.length;
    m.vertices.push([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    m.faces.push([b, b + 3, b + 2, b + 1], [b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7]);
  }
  /** A prism of n sides about the vertical axis through c, radius r, from height z0 to z1. */
  function pushPrism(m, c, r, z0, z1, n) {
    const b = m.vertices.length;
    for (const z of [z0, z1]) for (let i = 0; i < n; i++) { const a = 2 * PI * (i + 0.5) / n; m.vertices.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z]); }
    m.faces.push(Array.from({ length: n }, (_, i) => b + n - 1 - i), Array.from({ length: n }, (_, i) => b + n + i));
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; m.faces.push([b + i, b + j, b + n + j, b + n + i]); }
  }
  const mesh = () => ({ vertices: [], faces: [] });
  const SPHERE_DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat(
    [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]].map((v) => v3.unit(v)));
  const ballPts = (c, r) => SPHERE_DIRS.map((d) => v3.add(c, v3.scale(d, r)));

  /* layouts (independent of λ, so the frame holds while the rail plays) */
  const BAR = { y: -0.3, x0: -1.12, x1: 1.12, h: 0.5, t: 0.07, w: 0.13 };
  const SCR = { y: 1.0, x0: -1.16, x1: 1.16, h: 1.32, base: 0.64, amp: 0.58 };
  const EMIT = [0, -1.55, 0.25];
  const MC = { c: [1.74, -0.86, 0.3], s: 0.46 };
  const cornerOf = (bits) => v3.add(MC.c, [((bits & 1) ? 0.5 : -0.5) * MC.s, ((bits & 2) ? 0.5 : -0.5) * MC.s, ((bits & 4) ? 0.5 : -0.5) * MC.s]);
  const arcPts = (j, k, lift) => { const x0 = SLIT_X[j], x1 = SLIT_X[k], m = (x0 + x1) / 2, r = Math.abs(x1 - x0) / 2; return Array.from({ length: 33 }, (_, i) => { const th = PI * i / 32; return [m - r * Math.cos(th), BAR.y, BAR.h + 0.03 + lift * r * Math.sin(th)]; }); };
  const PAIRS = [[0, 1], [1, 2], [0, 2]];
  const PAIR_NAME = ['AB', 'BC', 'CA'];
  const ALICE = [-1.25, 0.12, 0], BOB = [1.15, 0.12, 0.95], BOB_E1 = [1, 0, 0], BOB_E2 = v3.unit([0, 0.34, 0.94]), BOB_R = 0.7, COL_H = 1.15, PLAT = 0.07;
  const BOB_N = v3.unit(v3.cross(BOB_E1, BOB_E2));
  const bobAt = (x, y, r, lift) => v3.add(BOB, v3.add(v3.add(v3.scale(BOB_E1, (r == null ? BOB_R : r) * x), v3.scale(BOB_E2, (r == null ? BOB_R : r) * y)), v3.scale(BOB_N, lift == null ? 0.014 : lift)));
  const BALL = { c: [-1.22, 0, 0.66], r: 0.8 };
  const BRD = { c: [1.05, 0.08, 0.3], cell: 0.2, hs: 0.06, hw: 0.07 };
  BRD.floor = BRD.c[2] - 0.46;
  const cellXY = (j, k) => [BRD.c[0] + (k - 3.5) * BRD.cell, BRD.c[1] + (3.5 - j) * BRD.cell];
  const A_HAT = [1, 0, 0], B_HAT = v3.unit([1, 1, 0]), C_HAT = v3.unit([1, 0, 1]);
  const TRI_TURN = (() => {
    // turn the triangle so that its centroid faces the camera of the scene, a little above the equator
    const cen = v3.unit(v3.add(v3.add(A_HAT, B_HAT), C_HAT)), to = v3.unit(v3.add(viewD(VIEWS.bargmann), [0, 0, 0.25]));
    const ax = v3.cross(cen, to), s = v3.len(ax);
    return s < 1e-9 ? { axis: [0, 0, 1], angle: 0 } : { axis: v3.scale(ax, 1 / s), angle: Math.atan2(s, v3.dot(cen, to)) };
  })();
  const turnTri = (d) => v3.rot(d, TRI_TURN.axis, TRI_TURN.angle);
  const onBall = (d, k) => v3.add(BALL.c, v3.scale(turnTri(v3.unit(d)), BALL.r * (k == null ? 1 : k)));
  const slerpDir = (a, b, t) => { const om = Math.acos(clamp(v3.dot(a, b), -1, 1)), s = Math.sin(om); return s < 1e-9 ? a : v3.add(v3.scale(a, Math.sin((1 - t) * om) / s), v3.scale(b, Math.sin(t * om) / s)); };
  const CELL = { c: [-1.9, -0.95, 0.5], h: 0.46 };
  const EO = [CELL.c[0], CELL.c[1], CELL.c[2] - 0.28];
  const elemAt = (c0, c1, c2) => [EO[0] + 0.3 * c1, EO[1] - 0.3 * c2, EO[2] + 0.56 * c0];
  const GATE = [CELL.c[0] + CELL.h, CELL.c[1] + 0.12, CELL.c[2] + 0.18];

  const fitCache = new Map();
  const FIT = {
    sorkin: () => [EMIT, [BAR.x0, BAR.y, 0], [BAR.x1, BAR.y, 0], [BAR.x0, BAR.y, BAR.h], [BAR.x1, BAR.y, BAR.h + 0.42], [SCR.x0, SCR.y, 0], [SCR.x1, SCR.y, 0], [SCR.x0, SCR.y, SCR.h], [SCR.x1, SCR.y, SCR.h],
      ...[0, 1, 2, 3, 4, 5, 6, 7].map(cornerOf), [EMIT[0], EMIT[1] - 0.2, 0.05]],
    saddle: () => {
      const k = `${S.rule}|${S.eta}`;
      if (!fitCache.has(k)) {
        const en = etaNum(), sp = SAD.span, pts = [];
        let lo = 0, hi = 0;
        for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) { const a = -sp + 2 * sp * i / 10, b = -sp + 2 * sp * j / 10; for (const l of [0, 1]) { const h = sadH(sadZ(S.rule, en, l, a, b)); lo = Math.min(lo, h); hi = Math.max(hi, h); } }
        for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [lo, hi]) pts.push([x * sp * SAD.s, y * sp * SAD.s, z]);
        fitCache.set(k, pts);
      }
      return fitCache.get(k);
    },
    signal: () => [[ALICE[0] - 1.15, ALICE[1], 1.15], [ALICE[0] - 0.5, ALICE[1], 0], [ALICE[0], ALICE[1], COL_H + 0.2], bobAt(1.2, 1.15, 1), bobAt(-1.2, -1.2, 1, 0), bobAt(1.2, -1.2, 1, 0), bobAt(-1.2, 1.2, 1, 0), [BOB[0] + 1.15, BOB[1], 1.15], [BOB[0], BOB[1], 0]],
    bargmann: () => [...ballPts(BALL.c, BALL.r * 1.02), ...[[-4.4, -4.4], [4.4, -4.4], [4.4, 4.4], [-4.4, 4.4]].flatMap(([x, y]) => [[BRD.c[0] + x * BRD.cell, BRD.c[1] + y * BRD.cell, BRD.floor - 0.06], [BRD.c[0] + x * BRD.cell, BRD.c[1] + y * BRD.cell, BRD.c[2] + 9 * BRD.hs]])],
    simplex: () => [[CELL.c[0] - CELL.h, CELL.c[1] - CELL.h, CELL.c[2] - CELL.h], [CELL.c[0] + CELL.h, CELL.c[1] - CELL.h, CELL.c[2] + CELL.h], [CELL.c[0] - CELL.h, CELL.c[1] + CELL.h, CELL.c[2] + CELL.h], [BAR.x0, BAR.y, 0], [BAR.x1, BAR.y, BAR.h + 0.42], [SCR.x0, SCR.y, 0], [SCR.x1, SCR.y, 0], [SCR.x0, SCR.y, SCR.h], [SCR.x1, SCR.y, SCR.h]]
  };
  function fitTo(area, W, H) {
    const { R, U } = camAxes();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of FIT[S.scene]()) { const x = v3.dot(p, R), y = v3.dot(p, U); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const px = 0.04 * (x1 - x0), py = 0.04 * (y1 - y0);
    const unit = Math.max(16, Math.min(area.w / (x1 - x0 + 2 * px), area.h / (y1 - y0 + 2 * py)));
    const u = unit * (sc.cam.zoom || 1);
    options.radius = unit / Math.max(1, Math.min(W, H));
    options.cx = (area.x + area.w / 2 - u * (x0 + x1) / 2) / Math.max(1, W);
    options.cy = (area.y + area.h / 2 + u * (y0 + y1) / 2) / Math.max(1, H);
    return unit;
  }
  function sceneCentre() { const pts = FIT[S.scene](); return v3.scale(pts.reduce((s, p) => v3.add(s, p), O3), 1 / pts.length); }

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
    const anchor = S.scene === 'sorkin' ? drawSorkin(Mx, at) : S.scene === 'saddle' ? drawSaddle(Mx, at) : S.scene === 'signal' ? drawSignal(Mx, at) : S.scene === 'bargmann' ? drawBargmann(Mx, at) : drawSimplex(Mx, at);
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
    }
    FRAME = { W, H, area: FITTED.area, handle: hq ? { x: hq[0], y: hq[1] } : null, unit: sc.unit, cx: sc.cx, cy: sc.cy };
  }

  /* -- the barrier and the screen (scenes 1 and 5) -- */
  function drawBarrier(bits, alpha) {
    const m = mesh(), shut = mesh(), hw = BAR.w / 2, y0 = BAR.y - BAR.t / 2, y1 = BAR.y + BAR.t / 2;
    const edges = [BAR.x0, ...SLIT_X.flatMap((x) => [x - hw, x + hw]), BAR.x1];
    for (let i = 0; i < edges.length; i += 2) pushBox(m, edges[i], edges[i + 1], y0, y1, 0, BAR.h);
    SLIT_X.forEach((x, k) => { if (!(bits & (1 << k))) pushBox(shut, x - hw, x + hw, y0 + 0.014, y1 - 0.014, 0, BAR.h * 0.97); });
    sc.poly('bar', m, { color: P.dim, edges: P.ink });
    if (shut.faces.length) sc.poly('bar-shut', shut, { color: P.faint, edges: P.dim });
    SLIT_X.forEach((x, k) => { if (bits & (1 << k)) sc.tube(`slit-${k}`, [[x, BAR.y, 0.035], [x, BAR.y, BAR.h - 0.035]], { color: P.cyan, r: 0.02, glow: 0.7, alpha: alpha == null ? 1 : alpha }); });
  }
  /** The pairwise bridges of the open slits: dephasing η dims them (they carry the coherent pair term times 1 − η). */
  function drawArcs(Mx, bits, alpha, at, labelled) {
    const full = Mx.en >= 1 - 1e-9;
    PAIRS.forEach(([j, k], i) => {
      if (!((bits >> j) & 1) || !((bits >> k) & 1)) return;
      const pts = arcPts(j, k, i === 2 ? 0.62 : 0.9);
      sc.tube(`arc-${PAIR_NAME[i]}`, pts, { color: P.cyan, width: 3, glow: 0.45, alpha: alpha * (1 - 0.75 * Mx.en) });
      if (!labelled || i !== 0) return;
      const pairAB = `ψ${SUB('A')}ψ${SUB('B')}`;
      const label = S.lens === 'geom' ? (full ? L('1-单形边 × 0 (η = 1)', '1-simplex edge × 0 (η = 1)') : L('1-单形 · 2x² = 1', '1-simplex · 2x² = 1'))
        : full ? 'I₂(A, B) = 0 (η = 1)'
          : S.rule === 'quad' ? (S.eta === '0' ? `I₂(A, B) = 2${pairAB}` : `I₂(A, B) = 2(1 − η)${pairAB}`)
            : `I₂(A, B) = P${SUB('AB')} − P${SUB('A')} − P${SUB('B')}`;
      at(pts[16], label, 'raw c-cy backed small', 7, [-0.3, -1]);
    });
  }
  function drawScreenBody() {
    sc.surface('scr', (u, v) => [lerp(SCR.x0, SCR.x1, u), SCR.y, v * SCR.h], { u: [0, 1], v: [0, 1], nu: 12, nv: 6,
      value: (u, v) => 0.2 + 0.55 * v + 0.25 * Math.cos(PI * (u - 0.5)), colors: [P.faint, P.dim], range: [0, 1], grid: { every: [2, 2], color: P.ink, alpha: 0.14 }, pick: false });
    const back = mesh(); pushBox(back, SCR.x0 - 0.02, SCR.x1 + 0.02, SCR.y + 0.004, SCR.y + 0.06, -0.02, SCR.h + 0.02);
    sc.poly('scr-back', back, { color: P.faint, edges: P.dim });
    sc.tube('scr-zero', [[SCR.x0 + 0.04, SCR.y - 0.012, SCR.base], [SCR.x1 - 0.04, SCR.y - 0.012, SCR.base]], { color: P.dim, width: 1.2, glow: 0.1 });
  }
  const screenPt = (u, val, scale, dy) => [u, SCR.y - 0.014 - (dy || 0), SCR.base + SCR.amp * clamp(val / scale, -1.05, 1.05)];
  const curve = (key, vals, scale, color, width, dy, alpha) => sc.tube(key, US.map((u, i) => screenPt(u, vals[i], scale, dy)), { color, width, glow: 0.4, alpha });

  /* -- scene 1: eight masks -- */
  function drawSorkin(Mx, at) {
    // a residual is left iff the rule is not the square and η < 1 (full dephasing leaves classical single-slit sums)
    const { scr, run } = Mx, bits = S.mask, geom = S.lens === 'geom', hasRes = Mx.tri.nonzero > 0;
    // the emitter |ψ⟩ in its housing
    const house = mesh(); pushBox(house, -0.16, 0.16, EMIT[1] - 0.2, EMIT[1] - 0.04, 0.04, 0.46);
    sc.poly('emit-house', house, { color: P.dim, edges: P.ink });
    sc.bead(EMIT, { key: 'emit', color: P.sigma, r: 7, glow: 0.8 });
    at(EMIT, geom ? L('右矢 |ψ⟩', 'ket |ψ⟩') : L('发射源 |ψ⟩', 'emitter |ψ⟩'), 'raw c-ik backed', 8, [-1, 0.2]);
    drawBarrier(bits);
    SLIT_X.forEach((x, k) => { if (bits & (1 << k)) sc.tube(`ray-${k}`, [EMIT, [x, BAR.y, 0.25]], { color: P.cyan, width: 1.4, alpha: 0.5, glow: 0.2 }); });
    SLIT_X.forEach((x, k) => at([x, BAR.y, 0.04], SLIT_NAMES[k], (bits & (1 << k)) ? 'raw c-cy small' : 'raw c-dm small', 6, [0, 1], true));
    drawArcs(Mx, bits, 1, at, true);
    drawScreenBody();
    const ks = members(bits);
    const scale = Math.max(1e-9, scr.maxP, run.max);
    curve('prof', scr.P[bits], scale, P.cyan, 2.4, 0.004);
    if (ks.length > 1) curve('clas', US.map((_, i) => ks.reduce((s, k) => s + scr.P[1 << k][i], 0)), scale, P.ink, 1.5, 0.008, 0.85);
    curve('res', run.R, scale, hasRes ? P.magenta : P.cyan, 3.4, 0.012);
    // labels on the screen
    let iMax = 0; for (let i = 0; i <= NU; i++) if (scr.P[bits][i] > scr.P[bits][iMax]) iMax = i;
    if (bits) at(screenPt(US[iMax], scr.P[bits][iMax], scale), `P${SUB(maskName(bits))}`, 'raw c-cy backed small', 8, [0.6, -1]);
    const iR = Math.round(NU * 0.9);
    at(screenPt(US[iR], run.R[iR], scale, 0.012), run.k === 8 ? (hasRes ? 'I₃(x) ≠ 0' : 'I₃(x) ≡ 0') : L(`累加 ${run.k} / 8 项`, `running sum, ${run.k} / 8 terms`), hasRes ? 'raw c-mg backed' : 'raw c-cy backed', 9, [1, 0.4]);
    if (ks.length > 1) { const i0 = Math.round(NU * 0.18); at(screenPt(US[i0], ks.reduce((s, k) => s + scr.P[1 << k][i0], 0), scale, 0.008), L('经典相加', 'classical sum'), 'raw c-ik backed small', 4, [-0.6, -1]); }
    at([SCR.x0 + 0.1, SCR.y, SCR.h], geom ? L('左矢 ⟨ψ|', 'bra ⟨ψ|') : L('探测屏 ⟨ψ|', 'screen ⟨ψ|'), 'raw c-ik small', 5, [-0.4, -1]);
    // the mask cube: the 2³ corners, the masks summed so far violet, the chosen mask ringed cyan
    const cube = mesh(), h = MC.s / 2; pushBox(cube, MC.c[0] - h, MC.c[0] + h, MC.c[1] - h, MC.c[1] + h, MC.c[2] - h, MC.c[2] + h);
    sc.poly('mcube', cube, { color: P.faint, alpha: 0.18, edges: P.ink, pick: false, occlude: false });
    IE.forEach(([b], j) => {
      const done = j < run.k || (j === run.k && run.f > 0.999);
      sc.bead(cornerOf(b), { key: `mask-${b}`, color: done ? P.violet : P.dim, r: done ? 5 : 3.4, glow: done ? 0.6 : 0.3 });
    });
    sc.ring(cornerOf(bits), { color: P.cyan, r: 9, normal: camAxes().D });
    at(v3.add(MC.c, [0, 0, h + 0.06]), geom ? L('2³ 个掩模 = 立方体顶点', '2³ masks = cube corners') : L('8 个掩模', '8 masks'), 'raw c-vi small', 5, [0.3, -1]);
    if (run.term) { const [b, sg] = run.term; at(cornerOf(b), `${sg > 0 ? '+' : '−'}P${SUB(maskName(b))}`, 'raw c-ik backed small', 9, [1, 0.3], true); }
    return sorkinAnchor(S.lam);
  }
  const SORKIN_PATH = [MC.c, ...IE.map(([b]) => cornerOf(b))];
  const pathAt = (pts, s) => { const n = pts.length - 1, x = clamp(s, 0, 1) * n, k = Math.min(n - 1, Math.floor(x)); return v3.lerp(pts[k], pts[k + 1], x - k); };
  const sorkinAnchor = (lam) => pathAt(SORKIN_PATH, lam);

  /* -- scene 2: the bowl and the saddle -- */
  function drawSaddle(Mx, at) {
    const r = S.rule, en = Mx.en, lam = Mx.pit.lamF, sp = SAD.span, s = SAD.s, pit = Mx.pit, geom = S.lens === 'geom';
    const ab = (u, v) => [-sp + 2 * sp * u, -sp + 2 * sp * v];
    const hAt = (u, v) => { const [a, b] = ab(u, v); return sadH(sadZ(r, en, lam, a, b)); };
    sc.surface('sad', (u, v) => { const [a, b] = ab(u, v); return [s * a, s * b, hAt(u, v)]; }, { u: [0, 1], v: [0, 1], nu: SAD.n, nv: SAD.n,
      value: hAt, colors: [P.magenta, P.dim, P.cyan], range: [-0.36, 0.36], grid: { every: [4, 4], color: P.ink, alpha: 0.16 }, pick: false });
    const e = sp * s;
    sc.fan([[-e, -e, 0], [e, -e, 0], [e, e, 0], [-e, e, 0]], { fill: P.ink, alpha: 0.06, color: P.dim, strokeAlpha: 0.7, width: 1 });
    sc.arrow([-e, 0, 0], [e + 0.18, 0, 0], { color: P.dim, width: 1.3, headSize: 8 });
    sc.arrow([0, -e, 0], [0, e + 0.18, 0], { color: P.dim, width: 1.3, headSize: 8 });
    at([e + 0.22, 0, 0], `ψ${SUB('A')}`, 'raw c-dm', 3, null);
    at([0, e + 0.22, 0], `ψ${SUB('B')}`, 'raw c-dm', 3, null);
    const pz = sadH(pit.zF), pp = [s * PIT[0], s * PIT[1], pz];
    sc.line([[pp[0], pp[1], 0], pp], { color: P.ink, width: 1.2, alpha: 0.8 });
    sc.bead(pp, { key: 'pit', color: pit.negative ? P.magenta : P.cyan, r: 6, glow: 0.7 });
    sc.bead([0, 0, 0], { key: 'origin', color: P.cyan, r: 4.5 });
    at(pp, `(1, −2, 0): ${short(pit.z)}`, pit.negative ? 'raw c-mg backed' : 'raw c-cy backed', 10, [1, 0.5]);
    const pureBowl = r === 'quad' || lam === 0;
    at([0, 0, 0], pureBowl ? (geom ? L('碗底 P = 0', 'bowl floor P = 0') : L('暗点 P = 0', 'dark point P = 0')) : L('原点 P = 0', 'origin P = 0'), 'raw c-cy backed small', 6, [-1, -0.6]);
    if (lam > 0.5 && r !== 'quad') {
      const parityTag = !pit.odd
        ? L('偶对称 P(−ψ) = P(ψ) ≥ 0', 'even P(−ψ) = P(ψ) ≥ 0')
        : lam === 1
          ? L('奇次终点 P = P_f：P(−ψ) = −P(ψ)', 'odd endpoint P = P_f: P(−ψ) = −P(ψ)')
          : L('混合 P = (1 − λ)P₂ + λP_f；P_f(−ψ) = −P_f(ψ)', 'P = (1 − λ)P₂ + λP_f; P_f(−ψ) = −P_f(ψ)');
      at([s * -1.6, s * -1.6, sadH(sadZ(r, en, lam, -1.6, -1.6))], parityTag, pit.odd ? 'raw c-mg backed small' : 'raw c-dm backed small', 5, [-1, 0.5]);
    }
    return pp;
  }
  const saddleAnchor = (lam) => [SAD.s * PIT[0], SAD.s * PIT[1], sadH(sadZ(S.rule, etaNum(), lamSnap(lam), PIT[0], PIT[1]))];

  /* -- scene 3: Alice, Bob and the (3, 4, 5) rotation -- */
  // one source for the basis of Bob: the snapped rational point t = k/200 of marginalAt (also behind the readouts and the strip)
  function drawSignal(Mx, at) {
    const mg = Mx.mg, p = RULE_P[S.rule], quad = p === 2, geom = S.lens === 'geom', xf = mg.xf, yf = mg.yf;
    // light cones of the two events (ink)
    for (const E of [[ALICE[0], ALICE[1], 0], [BOB[0], BOB[1], 0]]) {
      sc.line(Array.from({ length: 49 }, (_, i) => { const a = 2 * PI * i / 48; return [E[0] + 1.1 * Math.cos(a), E[1] + 1.1 * Math.sin(a), 1.1]; }), { color: P.dim, width: 1, alpha: 0.55 });
      sc.line([[E[0] - 1.1, E[1], 1.1], E, [E[0] + 1.1, E[1], 1.1]], { color: P.dim, width: 1, alpha: 0.55 });
    }
    // the shared pair: a two-ended arc along the floor
    sc.tube('pair', Array.from({ length: 41 }, (_, i) => { const s = i / 40; return [lerp(ALICE[0] + 0.42, BOB[0], s), ALICE[1] + 0.5 * Math.sin(PI * s), 0.035]; }), { color: P.cyan, width: 2.4, alpha: 0.75, glow: 0.3 });
    at([lerp(ALICE[0], BOB[0], 0.5), ALICE[1] + 0.5, 0.04], geom ? L('两端圆弧：共享的一条边', 'two-ended arc: one shared edge') : L('共享的纠缠对', 'shared entangled pair'), 'raw c-cy backed small', 4, [0, 1]);
    // Bob: the disc of his basis, the cyan unit circle (p = 2) and, for p ≠ 2, the magenta curve |x|ᵖ + |y|ᵖ = 1
    sc.surface('bob-disc', (u, v) => { const rr = 0.9 * u, a = 2 * PI * v; return bobAt(Math.cos(a), Math.sin(a), rr, 0); }, { u: [0, 1], v: [0, 1], nu: 10, nv: 48,
      value: (u, v) => 0.35 + 0.4 * u + 0.15 * Math.sin(2 * PI * v), colors: [P.faint, P.dim], range: [0, 1], grid: { every: [3, 6], color: P.ink, alpha: 0.13 }, pick: false });
    const post = mesh(); pushPrism(post, [BOB[0], BOB[1] + 0.12, 0], 0.05, 0, BOB[2] - 0.8, 8); pushPrism(post, [BOB[0], BOB[1] + 0.12, 0], 0.3, 0, 0.05, 12);
    sc.poly('bob-post', post, { color: P.dim, edges: P.ink });
    sc.tube('unit', Array.from({ length: 97 }, (_, i) => { const a = 2 * PI * i / 96; return bobAt(Math.cos(a), Math.sin(a)); }), { color: P.cyan, width: 2.4, glow: 0.4 });
    if (!quad) sc.tube('pcurve', Array.from({ length: 97 }, (_, i) => { const a = 2 * PI * i / 96, c = Math.cos(a), s = Math.sin(a), n = Math.pow(Math.abs(c) ** p + Math.abs(s) ** p, 1 / p); return bobAt(c / n, s / n, BOB_R, 0.02); }), { color: P.magenta, width: 2, glow: 0.35 });
    sc.arrow(bobAt(0, 0), bobAt(1.2, 0), { color: P.dim, width: 1.3, headSize: 8 });
    sc.arrow(bobAt(0, 0), bobAt(0, 1.2), { color: P.dim, width: 1.3, headSize: 8 });
    sc.arrow(bobAt(0, 0, BOB_R, 0.02), bobAt(-yf, xf, BOB_R, 0.02), { color: P.dim, width: 1.6, headSize: 9 });
    sc.arrow(bobAt(0, 0, BOB_R, 0.024), bobAt(xf, yf, BOB_R, 0.024), { color: P.cyan, width: 2.6, headSize: 11 });
    sc.line([bobAt(0, 0, BOB_R, 0.018), bobAt(xf, 0, BOB_R, 0.018), bobAt(xf, yf, BOB_R, 0.018)], { color: P.ink, width: 1.3, alpha: 0.85 });
    at(bobAt(xf / 2, 0, BOB_R, 0.02), `x = ${short(mg.x)}`, 'raw c-ik backed small', 6, [0, 1]);
    at(bobAt(xf, yf / 2, BOB_R, 0.02), `y = ${short(mg.y)}`, 'raw c-ik backed small', 6, [1, 0]);
    at(bobAt(0, 1.25), geom ? L('端点 B：基 R(t)', 'end B: basis R(t)') : L('鲍勃转基', 'Bob turns his basis'), 'raw c-ik backed', 7, [0, -1]);
    if (!quad) at(bobAt(-0.72, -0.72, BOB_R, 0.02), L(`p = ${p} 的单位曲线`, `unit curve of p = ${p}`), 'raw c-mg backed small', 5, [-1, 0.6]);
    // Alice: the platform and the column |x|ᵖ + |y|ᵖ against the level 1
    const plat = mesh(); pushPrism(plat, ALICE, 0.42, 0, PLAT, 12);
    sc.poly('alice-plat', plat, { color: P.dim, edges: P.ink });
    const hx = COL_H * mg.sumsF[p] * (Math.abs(mg.xf) ** p / Math.max(1e-12, Math.abs(mg.xf) ** p + Math.abs(mg.yf) ** p)), htot = COL_H * mg.sumsF[p], cw = 0.13;
    const colX = mesh(), colY = mesh();
    pushBox(colX, ALICE[0] - cw, ALICE[0] + cw, ALICE[1] - cw, ALICE[1] + cw, PLAT, PLAT + Math.max(0.002, hx));
    if (htot - hx > 0.002) pushBox(colY, ALICE[0] - cw, ALICE[0] + cw, ALICE[1] - cw, ALICE[1] + cw, PLAT + hx, PLAT + htot);
    const colC = quad ? P.cyan : P.magenta;
    sc.poly('col-x', colX, { color: colC, edges: P.ink });
    if (colY.faces.length) sc.poly('col-y', colY, { color: colC, edges: P.ink });
    const lv = PLAT + COL_H, sq = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([a, b]) => [ALICE[0] + 1.6 * cw * a, ALICE[1] + 1.6 * cw * b, lv]);
    sc.tube('level', sq, { color: P.cyan, width: 2.2, glow: 0.4 });
    if (htot < COL_H - 0.004) { const gap = mesh(); pushBox(gap, ALICE[0] - cw, ALICE[0] + cw, ALICE[1] - cw, ALICE[1] + cw, PLAT + htot, lv); sc.poly('gap', gap, { color: P.magenta, alpha: 0.28, edges: P.magenta, pick: false, occlude: false }); }
    at([ALICE[0] + 1.6 * cw, ALICE[1], lv], L('守恒基准 1', 'unit sum 1'), 'raw c-cy backed small', 7, [1, 0]);
    at([ALICE[0] - cw, ALICE[1], PLAT + htot], `|x|${SUP(p)} + |y|${SUP(p)} = ${short(mg.sums[p])}`, quad ? 'raw c-cy backed' : 'raw c-mg backed', 10, [-1, 0.2]);
    at([ALICE[0], ALICE[1] - 0.42, 0.02], geom ? L('端点 A：未重整和', 'end A: raw sum') : L('爱丽丝', 'Alice'), 'raw c-ik backed', 7, [0, 1]);
    return bobAt(xf, yf, BOB_R, 0.024);
  }
  const signalAnchor = (lam) => { const m = marginalAt(signalK(lam)); return bobAt(m.xf, m.yf, BOB_R, 0.024); };

  /* -- scene 4: the three-edge loop and the 8 × 8 board -- */
  function drawBargmann(Mx, at) {
    const board = Mx.board, en = Mx.en, geom = S.lens === 'geom', { D } = camAxes();
    // the ball: a far bowl that follows the camera (shaded by world height), glass, the violet triangle and its cyan edges
    const pole = v3.scale(D, -1), e1 = v3.unit(v3.cross(pole, Math.abs(pole[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), e2 = v3.cross(pole, e1);
    const bowlDir = (u, v) => { const al = u * PI / 2 * 0.985, be = 2 * PI * v; return v3.add(v3.scale(pole, Math.cos(al)), v3.add(v3.scale(e1, Math.sin(al) * Math.cos(be)), v3.scale(e2, Math.sin(al) * Math.sin(be)))); };
    sc.surface('bowl', (u, v) => v3.add(BALL.c, v3.scale(bowlDir(u, v), BALL.r * 0.99)), { u: [0, 1], v: [0, 1], nu: 14, nv: 40, value: (u, v) => bowlDir(u, v)[2], colors: [P.faint, P.dim], range: [-1, 1], grid: { every: [3, 5], color: P.ink, alpha: 0.1 }, pick: false });
    sc.glass('ball', BALL.c, BALL.r, { color: P.ink, alpha: 0.05, rim: 0.32 });
    sc.surface('tri', (u, v) => onBall(v3.add(v3.scale(A_HAT, 1 - u), v3.scale(v3.add(v3.scale(B_HAT, 1 - v), v3.scale(C_HAT, v)), u)), 1.004), { u: [0, 1], v: [0, 1], nu: 16, nv: 12, color: P.violet, grid: { every: [4, 4], color: P.ink, alpha: 0.2 }, pick: false });
    // each edge carries its normalized overlap amplitude c and its squared overlap κ = c²; B is the product of the three c
    const V = [A_HAT, B_HAT, C_HAT], names = ['a', 'b', 'c'], kap = [GRAM.kappa.ab, GRAM.kappa.bc, GRAM.kappa.ca], amps = [GRAM.amp.ab, GRAM.amp.bc, GRAM.amp.ca];
    [[0, 1], [1, 2], [2, 0]].forEach(([i, j], n) => {
      sc.tube(`edge-${n}`, Array.from({ length: 25 }, (_, s) => onBall(slerpDir(V[i], V[j], s / 24), 1.012)), { color: P.cyan, width: 3, glow: 0.45 });
      at(onBall(slerpDir(V[i], V[j], 0.5), 1.02), `c = ${amps[n]} · κ = ${kap[n]}`, 'raw c-cy backed small', 6, null);
    });
    V.forEach((d, i) => { sc.bead(onBall(d, 1.014), { key: `ray-${names[i]}`, color: P.sigma, r: 5 }); at(onBall(d, 1.02), geom ? names[i] : L(`射线 ${names[i]}`, `ray ${names[i]}`), 'raw c-ik small', 7, null, true); });
    at(onBall(v3.add(v3.add(A_HAT, B_HAT), C_HAT), 1.02), `B = c₁₂c₂₃c₃₁ = ${GRAM.bargmann3} (|B|² = ${GRAM.kappaProduct}) · det G₃ = ${GRAM.detGram3}`, 'raw c-vi backed', 9, [-1, -0.8]);
    // the board: zero sheet, floor, violet diagonal slots, cyan bridges times 1 − η, magenta the part removed
    const z0 = BRD.c[2], half = 4 * BRD.cell + 0.04, v = board.v;
    const floor = mesh(); pushBox(floor, BRD.c[0] - half, BRD.c[0] + half, BRD.c[1] - half, BRD.c[1] + half, BRD.floor - 0.05, BRD.floor);
    sc.poly('floor', floor, { color: P.faint, edges: P.dim });
    sc.fan([[BRD.c[0] - half, BRD.c[1] - half, z0], [BRD.c[0] + half, BRD.c[1] - half, z0], [BRD.c[0] + half, BRD.c[1] + half, z0], [BRD.c[0] - half, BRD.c[1] + half, z0]], { fill: P.ink, alpha: 0.05, color: P.dim, strokeAlpha: 0.6, width: 1 });
    const vi = mesh(), cy = mesh(), mg = mesh(), hw = BRD.hw;
    for (let j = 0; j < 8; j++) for (let k = 0; k < 8; k++) {
      const rho = v[j] * v[k], [x, y] = cellXY(j, k);
      if (!rho) { if (j === k) pushBox(vi, x - hw, x + hw, y - hw, y + hw, z0, z0 + 0.008); continue; }
      const full = BRD.hs * rho, kept = j === k ? full : full * (1 - en);
      if (Math.abs(kept) > 1e-4) pushBox(j === k ? vi : cy, x - hw, x + hw, y - hw, y + hw, Math.min(z0, z0 + kept), Math.max(z0, z0 + kept));
      if (j !== k && en > 1e-6) pushBox(mg, x - hw * 0.9, x + hw * 0.9, y - hw * 0.9, y + hw * 0.9, Math.min(z0 + kept, z0 + full), Math.max(z0 + kept, z0 + full));
    }
    sc.poly('b-vi', vi, { color: P.violet, edges: P.ink });
    if (cy.faces.length) sc.poly('b-cy', cy, { color: P.cyan, edges: P.ink });
    if (mg.faces.length) sc.poly('b-mg', mg, { color: P.magenta, alpha: 0.3, edges: P.magenta, pick: false, occlude: false });
    const [dx, dy] = cellXY(7, 7), [ox, oy] = cellXY(0, 7);
    at([dx, dy, z0 + 0.02], geom ? L('8 个对角槽 · 0-单形', '8 diagonal slots · 0-simplex') : L('8 个单槽强度', '8 single-slot intensities'), 'raw c-vi backed small', 7, [1, 0.6]);
    at([ox, oy, z0 + 0.02], geom ? L('56 条边桥 × (1 − η)', '56 edge bridges × (1 − η)') : L('56 个干涉项 × (1 − η)', '56 interference terms × (1 − η)'), 'raw c-cy backed small', 7, [1, -0.4]);
    // the board shows one mask (P of that mask); I₂(A, B) and I₃ are invariants of the whole 8-mask family
    at([BRD.c[0], BRD.c[1] - half, BRD.floor], `P(${board.mask}) = ${board.P[BITS_ID[board.bits]]} · ${L('八掩模', '8-mask')} I₂(A, B) = ${board.I2AB} · I₃ = ${board.I3}`, 'raw c-ik backed', 9, [0, 1]);
    if (en > 0.02 && board.handle) at(boardAnchorAt(S.lam), L('去相干丢掉的', 'removed by dephasing'), 'raw c-mg backed small', 5, [1, -0.8]);
    return boardAnchorAt(S.lam);
  }
  function boardAnchorAt(lam) {
    const hb = boardOf(S.mask, S.eta).handle;
    if (!hb) return null;
    const [x, y] = cellXY(hb.j, hb.k);
    return [x, y, BRD.c[2] + BRD.hs * hb.rho * (1 - qnum(qparse(snapEta(lam))))];
  }

  /* -- scene 5: the cell, the shares and the singlet -- */
  function drawSimplex(Mx, at) {
    const st = Mx.st5, geom = S.lens === 'geom', bits = S.mask, c = CELL.c, h = CELL.h, F = FIELD.elements;
    // the cell: the floor, the back wall and the left wall are lit; the rest is a violet wire, with the cyan gate on the right wall
    const wall = (key, f, val) => sc.surface(key, f, { u: [0, 1], v: [0, 1], nu: 6, nv: 6, value: val, colors: [P.faint, P.violet], range: [0, 1.6], grid: { every: [2, 2], color: P.ink, alpha: 0.16 }, pick: false });
    wall('cell-floor', (u, v) => [c[0] - h + 2 * h * u, c[1] - h + 2 * h * v, c[2] - h], (u, v) => 0.3 + 0.25 * v);
    wall('cell-back', (u, v) => [c[0] - h + 2 * h * u, c[1] + h, c[2] - h + 2 * h * v], (u, v) => 0.4 + 0.45 * v);
    wall('cell-left', (u, v) => [c[0] - h, c[1] - h + 2 * h * u, c[2] - h + 2 * h * v], (u, v) => 0.25 + 0.3 * v + 0.2 * u);
    const wire = mesh(); pushBox(wire, c[0] - h, c[0] + h, c[1] - h, c[1] + h, c[2] - h, c[2] + h);
    sc.poly('cell-wire', wire, { color: P.violet, alpha: 0.02, edges: P.violet, pick: false, occlude: false });
    sc.ring(GATE, { color: P.cyan, r: 10, normal: [1, 0, 0] });
    // inside: the colour plane (x, x²) and the scalar axis ℚ · 1
    sc.fan(Array.from({ length: 24 }, (_, i) => { const a = 2 * PI * i / 24; return [EO[0] + 0.36 * Math.cos(a), EO[1] + 0.36 * Math.sin(a), EO[2]]; }), { fill: P.violet, alpha: 0.14, color: P.violet, strokeAlpha: 0.7, width: 1 });
    sc.tube('axis', [elemAt(0, 0, 0), elemAt(1.12, 0, 0)], { color: P.cyan, r: 0.012, glow: 0.4, alpha: 0.85 });
    at(elemAt(1.12, 0, 0), geom ? L('标量轴 ℚ · 1', 'scalar axis ℚ · 1') : L('色单态', 'colour singlet'), 'raw c-cy backed small', 6, [-1, -0.4]);
    drawBarrier(bits);
    drawScreenBody();
    let lead = null;
    const q = elemAt(0, 1, 0), q2 = elemAt(0, 0, 1);
    if (st.key === 'quark' || st.key === 'diquark') {
      sc.bead(q, { key: 'q', color: P.violet, r: 7, glow: 0.7 });
      // the quark tries the gate and is turned back
      const tries = smooth(st.key === 'quark' ? st.f : 1), wallPt = [GATE[0] - 0.01, GATE[1] - 0.16, GATE[2] - 0.1];
      if (tries > 0.02) sc.line([q, v3.lerp(q, wallPt, Math.min(1, tries * 1.6)), ...(tries > 0.62 ? [v3.lerp(wallPt, elemAt(0, 0.2, -1.1), (tries - 0.62) / 0.38)] : [])], { color: P.dim, width: 1.2, alpha: 0.75 });
      at(q, geom ? `q = x · N = ${F.q.norm}` : L(`夸克 q · N = ${F.q.norm}`, `quark q · N = ${F.q.norm}`), 'raw c-vi backed small', 8, [1, -0.3]);
      lead = q;
      if (st.key === 'diquark') {
        const p2 = v3.lerp(elemAt(0, 0.4, 1.6), q2, smooth(st.f));
        sc.bead(p2, { key: 'q2', color: P.violet, r: 7, glow: 0.7 });
        sc.tube('diq', [q, p2], { color: P.violet, width: 2.4, glow: 0.4 });
        at(p2, geom ? `x² · N = ${F.qq.norm}` : L(`双夸克 · N = ${F.qq.norm}`, `diquark · N = ${F.qq.norm}`), 'raw c-vi backed small', 8, [-1, 0.4]);
        lead = p2;
      }
    } else if (st.key === 'shares') {
      const f = smooth(st.f);
      for (let i = 0; i < 3; i++) {
        const a = 2 * PI * i / 3 + 0.4, from = elemAt(0, Math.cos(a), Math.sin(a)), to0 = elemAt(i / 3, 0, 0), to1 = elemAt((i + 1) / 3, 0, 0);
        const lift = (t) => v3.add(v3.lerp(from, to0, t), [0, 0, 0.1 * Math.sin(PI * t)]);
        const base = lift(f), top = v3.add(base, v3.sub(to1, to0));
        sc.tube(`share-${i}`, [base, top], { color: f > 0.999 ? P.cyan : P.violet, r: 0.035, glow: 0.5 });
        if (i === 2) lead = top;
      }
      at(elemAt(0.5, 0, 0), f > 0.999 ? `x³ + x³ + x³ = ${FIELD.elements.rgb.c[0]}` : `x³ = ${FIELD.elements.x3.c[0]}`, f > 0.999 ? 'raw c-cy backed' : 'raw c-vi backed small', 9, [1, 0.2]);
    } else {
      const g = st.f, stack = [elemAt(0, 0, 0), elemAt(1, 0, 0)];
      sc.tube('singlet-stack', stack, { color: P.cyan, r: 0.035, glow: 0.5, alpha: 1 - 0.7 * smooth(g / 0.3) });
      const path = [elemAt(1, 0, 0), GATE, [0, BAR.y - 0.12, 0.25]], go = Math.min(1, g / 0.55), pos = pathAt(path, go);
      sc.bead(pos, { key: 'singlet', color: P.cyan, r: 7, glow: 0.8 });
      if (go > 0.01) sc.line(path.slice(0, Math.min(1, Math.floor(go * 2)) + 1).concat([pos]), { color: P.cyan, width: 1.4, alpha: 0.5 });
      lead = pos;
      const open = smooth((g - 0.55) / 0.2);
      if (open > 0.01) {
        SLIT_X.forEach((x, k) => { if (bits & (1 << k)) sc.tube(`ray-${k}`, [[0, BAR.y - 0.12, 0.25], [x, BAR.y, 0.25]], { color: P.cyan, width: 1.6, alpha: 0.6 * open, glow: 0.2 }); });
        drawArcs(Mx, bits, open, at, open > 0.9);
      }
      const show = st.show;
      if (st.onScreen) {
        const scr = Mx.scr, scale = Math.max(1e-9, scr.maxP, scr.maxI3), hasRes = Mx.tri.nonzero > 0;
        curve('prof', scr.P[bits], scale, P.cyan, 2.4, 0.004, show);
        curve('res', scr.I3, scale, hasRes ? P.magenta : P.cyan, 3.4, 0.012, show);
        if (show > 0.9) { const iR = Math.round(NU * 0.9); at(screenPt(US[iR], scr.I3[iR], scale, 0.012), hasRes ? 'I₃(x) ≠ 0' : 'I₃(x) ≡ 0', hasRes ? 'raw c-mg backed' : 'raw c-cy backed', 9, [1, 0.4]); }
      }
      at(GATE, geom ? L('3x³ = 1 ∈ ℚ：离开胞腔', '3x³ = 1 ∈ ℚ: leaves the cell') : L('有理单态离开胞腔', 'rational singlet leaves the cell'), 'raw c-cy backed small', 7, [1, -0.6]);
    }
    at([c[0] - h, c[1] - h, c[2] + h], geom ? L('2/3-单形胞腔 · 3x³ = 1', '2/3-simplex cell · 3x³ = 1') : L('禁闭腔', 'confinement cavity'), 'raw c-vi backed small', 6, [-1, -0.6]);
    return lead;
  }
  function simplexAnchor(lam) {
    const st = simplexStage(lam);
    if (st.key === 'quark') return elemAt(0, 1, 0);
    if (st.key === 'diquark') return v3.lerp(elemAt(0, 0.4, 1.6), elemAt(0, 0, 1), smooth(st.f));
    if (st.key === 'shares') { const f = smooth(st.f), a = 2 * PI * 2 / 3 + 0.4, from = elemAt(0, Math.cos(a), Math.sin(a)), base = v3.add(v3.lerp(from, elemAt(2 / 3, 0, 0), f), [0, 0, 0.1 * Math.sin(PI * f)]); return v3.add(base, [0, 0, 0.56 / 3]); }
    return pathAt([elemAt(1, 0, 0), GATE, [0, BAR.y - 0.12, 0.25]], Math.min(1, st.f / 0.55));
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'sorkin' ? sorkinAnchor(lam) : S.scene === 'saddle' ? saddleAnchor(lam) : S.scene === 'signal' ? signalAnchor(lam) : S.scene === 'bargmann' ? boardAnchorAt(lam) : simplexAnchor(lam));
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
  const tripleText = (w) => `(${w.join(', ')})`.replace(/-/g, '−');
  const LEGENDS = {
    sorkin: (Mx) => [['cy', S.lens === 'geom' ? L('打开的缝 · 两两边桥 · 条纹', 'open slits · pairwise edges · fringe') : L('打开的缝 · 干涉桥 · 条纹', 'open slits · interference bridges · fringe')], ['ik', L('经典相加', 'classical sum')], ['vi', L('已加入的掩模', 'masks summed')]].concat(Mx.tri.nonzero > 0 ? [['mg', 'I₃ ≠ 0']] : []).concat([['am', L('当前项 · 手柄', 'current term · handle')]]),
    saddle: () => [['cy', 'P ≥ 0'], ['mg', 'P &lt; 0'], ['ik', L('零面', 'zero plane')], ['am', L('手柄 λ', 'handle λ')]],
    signal: () => [['cy', L('单位圆 · 幂和 1', 'unit circle · sum 1')]].concat(RULE_P[S.rule] === 2 ? [] : [['mg', L(`p = ${RULE_P[S.rule]} 的曲线 · 亏损`, `curve of p = ${RULE_P[S.rule]} · deficit`)]]).concat([['ik', L('光锥', 'light cones')], ['am', L('当前基 · 手柄', 'current basis · handle')]]),
    bargmann: () => [['cy', L('两两边 · 非对角桥', 'pairwise edges · bridges')], ['vi', L('三边闭环 · 对角槽', 'three-edge loop · diagonal')], ['mg', L('去相干丢掉的', 'removed by dephasing')], ['am', L('手柄 η', 'handle η')]],
    simplex: (Mx) => [['vi', L('禁闭腔 · 夸克', 'cavity · quarks')], ['cy', L('标量轴 · 单态 · 圆弧桥', 'scalar axis · singlet · arcs')], ['ik', L('挡板 · 屏', 'barrier · screen')]].concat(Mx.st5.onScreen && Mx.tri.nonzero > 0 ? [['mg', 'I₃ ≠ 0']] : []).concat([['am', L('手柄 λ', 'handle λ')]])
  };
  function hudText(Mx) {
    const { tri, run, pit, mg, board, st5 } = Mx, geom = S.lens === 'geom';
    let big, sub;
    if (S.scene === 'sorkin') {
      big = tri.nonzero === 0 ? `I₃ ≡ 0 · ${tri.zero} / ${tri.total} · I₂(2, 3) = ${tri.i2of23}` : `I₃${tripleText(tri.witness.amps)} = ${tri.witness.I3} ≠ 0 · ${tri.nonzero} / ${tri.total}`;
      const why = S.rule === 'quad' ? L('平方只有两两交叉项，八项相消', 'the square has only pairwise cross terms; the eight terms cancel')
        : tri.nonzero === 0 ? L('η = 1 完全去相干只剩单缝经典和，八项相消 I₃ ≡ 0', 'at η = 1 full dephasing leaves only classical single-slit sums; the eight terms cancel to I₃ ≡ 0')
          : L(`${RULE_TXT[S.rule]} 留下三阶残差`, `${RULE_TXT[S.rule]} leaves a third-order residual`);
      sub = `${L(`容斥已加入 ${run.k} / 8 项`, `${run.k} / 8 inclusion–exclusion terms summed`)} · ${why}`;
    } else if (S.scene === 'saddle') {
      big = `P(1, −2, 0) = ${short(pit.z)} · det H = ${short(pit.hessDet)}`;
      // |Σψ|³ takes the absolute value before cubing: |1 + (−2) + 0|³ = 1, not (−1)³
      const coh = S.rule === 'cubic-abs' ? `|1 + (−2) + 0|${SUP(3)}` : `(1 + (−2) + 0)${SUP(RULE_P[S.rule])}`;
      // full 2 × 2 signature: det H < 0 saddle; det H > 0 bowl (tr H > 0) or dome (tr H < 0); det H = 0 flat
      const CURV = {
        saddle: ['鞍曲率 (det H &lt; 0)', 'saddle curvature (det H &lt; 0)'],
        bowl: ['碗', 'bowl'],
        dome: ['负定下弯拱顶 (det H &gt; 0, tr H &lt; 0)', 'negative-definite downward dome (det H &gt; 0, tr H &lt; 0)'],
        flat: ['平直方向 (det H = 0)', 'flat direction (det H = 0)']
      }[pit.curvature];
      sub = L(`η = ${S.eta} · 相干项 ${coh} = ${pit.coherent} · ${CURV[0]}`, `η = ${S.eta} · coherent term ${coh} = ${pit.coherent} · ${CURV[1]}`);
    } else if (S.scene === 'signal') {
      const p = RULE_P[S.rule];
      big = `t = ${mg.t} · (${short(mg.x)}, ${short(mg.y)}) · |x|${SUP(p)} + |y|${SUP(p)} = ${short(mg.sums[p])}`;
      sub = p === 2 ? L('x² + y² = 1：鲍勃怎么转，未重整幂和都守恒为 1（纠缠态边缘亦守恒）', 'x² + y² = 1: however Bob turns, the raw sum stays 1 (and entangled marginals stay invariant)') : mg.deficits[p] === '0' ? L('t = 0：基还没转，未重整幂和是 1', 't = 0: before turning the basis, the raw sum is 1') : L(`未重整幂和亏 ${short(mg.deficits[p].replace('−', ''))}（纠缠态 Ψ 重整后边缘亦随转基漂移）`, `raw sum short by ${short(mg.deficits[p].replace('−', ''))} (and normalized entangled Ψ marginals shift)`);
    } else if (S.scene === 'bargmann') {
      const amps = `(${GRAM.amp.ab}, ${GRAM.amp.bc}, ${GRAM.amp.ca})`, kaps = `(${GRAM.kappa.ab}, ${GRAM.kappa.bc}, ${GRAM.kappa.ca})`;
      big = `η = ${S.eta} · P(${board.mask}) = ${board.P[BITS_ID[board.bits]]} · I₂(A, B) = ${board.I2AB} · I₃ = ${board.I3}`;
      sub = geom ? L(`三边闭环：振幅 c = ${amps} 之积 B = ${GRAM.bargmann3}，平方重叠 κ = c² = ${kaps} 之积 |B|² = ${GRAM.kappaProduct}，det G₃ = ${GRAM.detGram3}`, `three-edge loop: the amplitudes c = ${amps} multiply to B = ${GRAM.bargmann3}, the squared overlaps κ = c² = ${kaps} to |B|² = ${GRAM.kappaProduct}; det G₃ = ${GRAM.detGram3}`)
        : L(`板上掩模 ${board.mask} 的均匀探测器 P = (1 − η)(Σv)² + ηΣv²；八掩模对不变量 I₂(A, B) = P(AB) − P(A) − P(B)`, `the board shows mask ${board.mask}, uniform detector P = (1 − η)(Σv)² + ηΣv²; 8-mask pair invariant I₂(A, B) = P(AB) − P(A) − P(B)`);
    } else {
      const names = { quark: L('单夸克 q = x', 'quark q = x'), diquark: L('双夸克 x²', 'diquark x²'), shares: L('三份 x³ = 1/3', 'three shares x³ = 1/3'), singlet: L('单态 3x³ = 1', 'singlet 3x³ = 1') };
      const e = FIELD.elements[st5.el];
      big = `${names[st5.key]} · N = ${e.norm} · ${e.onAxis ? L('在标量轴上', 'on the scalar axis') : L('不在标量轴上', 'off the scalar axis')}`;
      const baseSub = geom ? L('0-单形顶点 · 1-单形 2x² = 1 圆弧 · 2/3-单形 3x³ = 1 体', '0-simplex vertex · 1-simplex 2x² = 1 arc · 2/3-simplex 3x³ = 1 bulk') : L('单夸克、双夸克出不了腔；三份合成 1 才穿缝而出', 'a quark or a diquark cannot leave; three shares make 1 and cross the slits');
      const scrTail = !st5.onScreen ? ''
        : S.rule === 'quad' ? L(' · 屏上 p = 2：I₃ ≡ 0', ' · screen at p = 2: I₃ ≡ 0')
          : tri.nonzero === 0 ? L(' · η = 1 完全去相干下屏上 I₃ ≡ 0', ' · screen I₃ ≡ 0 under full dephasing η = 1')
            : L(` · 屏上 ${RULE_TXT[S.rule]}：I₃ ≠ 0`, ` · screen under ${RULE_TXT[S.rule]}: I₃ ≠ 0`);
      sub = baseSub + scrTail;
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub;
    const items = LEGENDS[S.scene](Mx).filter(([k]) => !(k === 'am' && TRV.still));
    $('legend').innerHTML = items.map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    sorkin: ['三阶残差 I₃（当前法则）', 'Third-order residual I₃ (current rule)'],
    saddle: ['(1, −2, 0) 处的强度', 'Intensity at (1, −2, 0)'],
    signal: ['未重整边缘幂和 |x|ᵖ + |y|ᵖ', 'Unnormalized power sum |x|ᵖ + |y|ᵖ'],
    bargmann: ['8 × 8 板的二阶与三阶干涉', 'Second- and third-order interference of the 8 × 8 board'],
    simplex: ['当前元素的范数', 'Norm of the current element']
  };
  const NOTES_RO = {
    sorkin: ['(a + b + c)² 展开只有 a²、b²、c² 与 2ab、2bc、2ca；每一项在八个掩模里出现的正负次数相等，所以 I₃ = 0。立方多出 6abc，它只在三缝全开时出现一次。', '(a + b + c)² expands into a², b², c² and 2ab, 2bc, 2ca only; each term appears equally often with each sign over the eight masks, so I₃ = 0. The cube adds 6abc, which appears only once, with all three slits open.'],
    saddle: ['平方强度是 ψᵀG<sub>η</sub>ψ，G<sub>η</sub> 半正定，最小值 0；奇次型 f(−ψ) = −f(ψ)，不恒为零就必有负值。', 'The square intensity is ψᵀG<sub>η</sub>ψ with G<sub>η</sub> positive semidefinite, minimum 0; an odd form obeys f(−ψ) = −f(ψ), so unless it vanishes it takes negative values.'],
    signal: ['t 取 1/200 的整数倍，(x, y) 是有理点；p = 2 的和在 101 个点上都恰为 1。', 't runs over multiples of 1/200, so (x, y) is rational; the sum at p = 2 is exactly 1 at all 101 points.'],
    bargmann: ['板上 64 格逐项相加，与闭式 (1 − η)(Σv)² + ηΣv² 一致；I₂ 正比于 1 − η，I₃ 对每个 η 都是 0。', 'Summing the 64 cells one by one agrees with the closed form (1 − η)(Σv)² + ηΣv²; I₂ is proportional to 1 − η, and I₃ is 0 for every η.'],
    simplex: ['乘法按 x³ = 1/3 约化；范数 N(c₀ + c₁x + c₂x²) = c₀³ − c₀c₁c₂ + c₁³/3 + c₂³/9 可乘。', 'Products are reduced by x³ = 1/3; the norm N(c₀ + c₁x + c₂x²) = c₀³ − c₀c₁c₂ + c₁³/3 + c₂³/9 is multiplicative.']
  };
  const INC_TXT = { quad: 'ψ²', 'cubic-signed': 'ψ³', 'cubic-abs': '|ψ|³', quartic: 'ψ⁴' };
  function formulaText() {
    if (S.scene === 'sorkin') return 'I₃ = P(ABC) − P(AB) − P(BC) − P(CA) + P(A) + P(B) + P(C) − P(∅)';
    if (S.scene === 'saddle') {
      return S.rule === 'quad'
        ? 'P = P₂ = (1 − η)(Σψ)² + ηΣψ² = ψᵀG_η ψ · det G_η = η²(3 − 2η)'
        : `P₂ = (1 − η)(Σψ)² + ηΣψ² = ψᵀG_η ψ · P_f = (1 − η)${RULE_TXT[S.rule]} + ηΣ${INC_TXT[S.rule]} · P = (1 − λ)P₂ + λP_f`;
    }
    if (S.scene === 'signal') return 'R(t) = ((1 − t²), 2t)/(1 + t²) · x² + y² = 1 · S_p = |x|ᵖ + |y|ᵖ';
    if (S.scene === 'bargmann') return 'B = ⟨a, b⟩⟨b, c⟩⟨c, a⟩/(‖a‖²‖b‖²‖c‖²) · P(mask) = (1 − η)(Σv)² + ηΣv²';
    return 'ℚ[x]/(3x³ − 1) · x · 3x² = 1 · x³ + x³ + x³ = 1 · 2x² = 1';
  }
  const CTL_NOTES = {
    sorkin: ['λ 按容斥顺序逐项加入 8 个掩模：+ABC、−AB、−BC、−CA、+A、+B、+C、−∅。缝的开关与掩模按钮决定屏上画哪个掩模的条纹。', 'λ adds the 8 masks term by term in inclusion–exclusion order: +ABC, −AB, −BC, −CA, +A, +B, +C, −∅. The slit toggles and the mask buttons choose the mask whose fringe the screen shows.'],
    saddle: ['λ 把带去相干 η 的二次基线 P₂ = ψᵀG<sub>η</sub>ψ（见页脚公式）连续混到所选法则 P<sub>f</sub>，ψ<sub>C</sub> = 0。η 越大，碗越圆。', 'λ blends the η-dephased quadratic baseline P₂ = ψᵀG<sub>η</sub>ψ (see the footer formula) into the chosen rule P<sub>f</sub>, with ψ<sub>C</sub> = 0. The larger η, the rounder the bowl.'],
    signal: ['λ = 2t，t 从 0 走到 1/2：鲍勃的基转到 (3/5, 4/5)。法则决定爱丽丝的柱子用哪个 p。', 'λ = 2t with t from 0 to 1/2: the basis of Bob turns to (3/5, 4/5). The rule chooses the p of the column of Alice.'],
    bargmann: ['λ 就是去相干 η（取 1/24 的整数倍，便于精确计算）；η 滑块跳到 7 个常用值。缝与掩模决定板上的 v。', 'λ is the dephasing η (taken to multiples of 1/24 for exact arithmetic); the η slider jumps to 7 common values. The slits and the mask choose v on the board.'],
    simplex: ['λ 是组装进度：0–0.3 单夸克，0.3–0.55 双夸克，0.55–0.8 三份 x³ 叠上标量轴，0.8–1 单态穿缝。', 'λ is the assembly progress: 0–0.3 a quark, 0.3–0.55 a diquark, 0.55–0.8 three shares x³ stack on the scalar axis, 0.8–1 the singlet crosses the slits.']
  };
  function drawText(Mx) {
    const { tri, triQ, pit, pitEnd, mg, board, st5 } = Mx, geom = S.lens === 'geom';
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'sorkin') { key = tri.nonzero === 0 ? 'I₃ ≡ 0' : `I₃${tripleText(tri.witness.amps)} = ${tri.witness.I3}`; ksub = ` · ${tri.zero} / ${tri.total} ${L('组为 0', 'triples give 0')}`; }
    else if (S.scene === 'saddle') { key = `P = ${short(pit.z)}`; ksub = ` · det H = ${short(pit.hessDet)} · ${pit.negative ? L('负概率', 'negative probability') : L('非负', 'nonnegative')}`; }
    else if (S.scene === 'signal') { const p = RULE_P[S.rule]; key = short(mg.sums[p]); ksub = ` · p = ${p} · ΔP = ${short(mg.deficits[p])}`; }
    else if (S.scene === 'bargmann') { key = `I₂ = ${board.I2AB} · I₃ = ${board.I3}`; ksub = ` · η = ${S.eta} · ${L('八掩模对不变量 I₂(A, B)', '8-mask pair invariant I₂(A, B)')} · ${L('板上', 'board')} P(${board.mask}) = ${board.P[BITS_ID[board.bits]]}`; }
    else { const e = FIELD.elements[st5.el]; key = `N = ${e.norm}`; ksub = ` · (${e.c.join(', ')})`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    $('roSorkin').innerHTML = `p = 2: ${triQ.zero} / ${triQ.total} ${L('组 I₃ = 0', 'triples with I₃ = 0')} · I₂(2, 3) = ${triQ.i2of23} <span class="nummark">✓</span>`;
    $('roRule').closest('div').className = tri.nonzero === 0 && !pitEnd.negative ? 'c wide' : 'm wide';
    $('roRule').innerHTML = S.rule === 'quad' ? `${RULE_TXT.quad}, η = ${S.eta}: ${L('没有三阶残差，也没有负值', 'no third-order residual and no negative value')} · P₂(1, −2, 0) = ${pitEnd.zRule}`
      : tri.nonzero === 0 ? `${RULE_TXT[S.rule]}, η = ${S.eta}: ${L('完全去相干下 I₃ ≡ 0', 'I₃ ≡ 0 under full dephasing')} (${tri.zero} / ${tri.total}) · ${L('纯法则', 'pure rule')} P_f(1, −2, 0) = ${pitEnd.zRule}`
        : `${RULE_TXT[S.rule]}, η = ${S.eta}: I₃ ≠ 0 ${L('于', 'on')} ${tri.nonzero} / ${tri.total} · I₃${tripleText(tri.witness.amps)} = ${tri.witness.I3} · ${L('纯法则', 'pure rule')} P_f(1, −2, 0) = ${pitEnd.zRule}`;
    const ms = S.scene === 'signal' ? mg : marginalAt(100);
    $('roSignal').innerHTML = `t = ${ms.t}: (${short(ms.x)}, ${short(ms.y)}) · p = 2: ${ms.sums[2]} · p = 3: ${short(ms.sums[3])} · p = 4: ${short(ms.sums[4])}`;
    $('roLoop').innerHTML = `B = ${GRAM.bargmann3} (|B|² = ${GRAM.kappaProduct}) · detGram3 = ${GRAM.detGram3} · ${L('掩模', 'mask')} ${board.mask}, η = ${S.eta}: P(${board.mask}) = ${board.P[BITS_ID[board.bits]]} · ${L('八掩模对不变量', '8-mask pair invariant')} I₂(A, B) = P(AB) − P(A) − P(B) = ${board.I2AB}, I₃ = ${board.I3} · HS ${board.hs.total} = ${board.hs.diag} + ${board.hs.off}`;
    const F = FIELD.elements;
    $('roSimplex').innerHTML = `N(x) = ${F.q.norm} · N(x²) = ${F.qq.norm} · x · 3x² = ${F.meson.c[0]} · x³ + x³ + x³ = ${F.rgb.c[0]} · ${L('二次域里', 'quadratic field:')} y · y = ${FIELD.quadratic.yy}`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = S.scene === 'signal' ? `t <strong>${short(mg.t)}</strong> · p ${RULE_P[S.rule]}` : S.scene === 'bargmann' ? `η <strong>${S.eta}</strong> · ${maskName(S.mask)}` : `${maskName(S.mask)} · <strong>${RULE_TXT[S.rule]}</strong>`;
    $('lensPill').innerHTML = geom ? '<span class="zh">单形几何读法</span><span class="en">SIMPLEX GEOMETRY</span>' : '<span class="zh">三缝实验读法</span><span class="en">THREE-SLIT LAB</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = formulaText();
    syncEtaSlider();
  }
  /* the NUM box lists what the page computes, from the probes themselves */
  function benches() {
    const q0 = sorkinTriples('quad', '0'), q13 = sorkinTriples('quad', '1/3'), c3 = sorkinTriples('cubic-signed', '0'), ca = sorkinTriples('cubic-abs', '0'), c4 = sorkinTriples('quartic', '0'), c313 = sorkinTriples('cubic-signed', '1/3');
    const scrQ = screenOf('quad', 0), scrC = screenOf('cubic-signed', 0);
    const pq = pitOf('cubic-signed', '1/2', '0'), pc = pitOf('cubic-signed', '1/2', '1'), gq = gridMin('quad', '1/2'), gc = gridMin('cubic-signed', '1/2');
    const dg = (e) => pitOf('quad', e, '0').detG;
    const m = marginalAt(100), allUnit = Array.from({ length: 101 }, (_, k) => marginalAt(k).unit).every(Boolean);
    const b0 = boardOf(7, '0'), b13 = boardOf(7, '1/3'), b1 = boardOf(7, '1'), F = FIELD.elements;
    const closed = [b0, b13, b1].every((b) => b.closedForm);
    const pg = PARALLELOGRAM.map((x) => fix(x.lhs, 3));
    const EPS = ['', 'ε', 'ε²', 'ε³'], poly = (cs) => cs.map((c, k) => `${c}${EPS[k]}`).join(' + '), jetBase = `(${JET.s} + ε)`;
    const zh = {
      sorkin: `p = 2 时 125 组整数振幅的 I₃ 全为 0（${q0.zero} / 125），I₂(2, 3) = ${q0.i2of23}；(Σψ)³ 有 ${c3.nonzero} 组不为 0，I₃(1, 2, 3) = ${c3.witness.I3}；|Σψ|³ 有 ${ca.nonzero} 组，I₃(1, 1, 1) = ${ca.witness.I3}；(Σψ)⁴ 有 ${c4.nonzero} 组，I₃(1, 1, 1) = ${c4.witness.I3}；η = 1/3 时平方仍全为 0（${q13.zero} / 125），立方的残差乘上 2/3，I₃(1, 2, 3) = ${c313.witness.I3}；屏上 ${NU + 1} 个采样点的 max |I₃| 在 p = 2 时为 ${fix(scrQ.maxI3, 3)}，在 (Σψ)³ 时为 ${fix(scrC.maxI3, 3)}`,
      saddle: `det G<sub>η</sub> = η²(3 − 2η)：η = 0、1/2、1 时为 ${dg('0')}、${dg('1/2')}、${dg('1')}；η = 1/2 时 (1, −2, 0) 的平方强度 ${pq.zQuad}、立方强度 ${pc.zRule}（相干项 (1 − 2 + 0)³ = ${pc.coherent}），曲率行列式 ${pq.hessDet}（平方）与 ${pc.hessDet}（立方）；9 × 9 有理网格上平方的最小值 ${gq.min}，立方的最小值 ${gc.min}（在 (${gc.at.join(', ')})）；立方是奇函数：${pc.odd ? '成立' : '不成立'}`,
      signal: `t = 1/2：(${m.x}, ${m.y})，p = 2 的和 ${m.sums[2]}，p = 3 的和 ${m.sums[3]}（差 ${m.deficits[3]}），p = 4 的和 ${m.sums[4]}（差 ${m.deficits[4]}）；t = 0, 1/200, …, 1/2 共 101 个有理点上 p = 2 的和都是 1：${allUnit ? '成立' : '不成立'}；平行四边形律在 p 范数下 e₁、e₂ 的左边：p = 2、3、4 时 ${pg.join('、')}，右边都是 4`,
      board: `归一化重叠振幅 c(a, b) = ${GRAM.amp.ab}、c(b, c) = ${GRAM.amp.bc}、c(c, a) = ${GRAM.amp.ca} 之积 B = ${GRAM.bargmann3}，平方重叠 κ = c²：κ(a, b) = ${GRAM.kappa.ab}、κ(b, c) = ${GRAM.kappa.bc}、κ(c, a) = ${GRAM.kappa.ca} 之积 |B|² = ${GRAM.kappaProduct}；detGram3 = ${GRAM.detGram3}；三锚公式给 ${GRAM.det}，余子式展开给 ${GRAM.detCofactor}，除以 ${GRAM.normProduct} 得 ${GRAM.normalized}；Tr(aaᵀ · bbᵀ · ccᵀ) = ${GRAM.trace} = ⟨a, b⟩⟨b, c⟩⟨c, a⟩ = ${GRAM.overlapProduct}；8 × 8 板（ABC）：η = 0、1/3、1 时 I₂(A, B) = ${b0.I2AB}、${b13.I2AB}、${b1.I2AB}，I₃ = ${b0.I3}、${b13.I3}、${b1.I3}；64 格逐项相加与闭式一致：${closed ? '成立' : '不成立'}；希尔伯特—施密特 ${b0.hs.total} = ${b0.hs.diag} + ${b0.hs.off}；Jet2：${jetBase}² = ${poly(JET.square.coeffs)}［系数 (${JET.square.kept.join(', ')})，一项不丢］，${jetBase}³ = ${poly(JET.cube.coeffs)} ≡ ${poly(JET.cube.kept)} (mod ε³)［截掉 ${JET.cube.dropped[0]}ε³］`,
      simplex: `x · x = (${F.qq.c.join(', ')})，x³ = (${F.x3.c.join(', ')})，x⁻¹ = 3x² = (${F.qbar.c.join(', ')})，x · 3x² = (${F.meson.c.join(', ')})，x³ + x³ + x³ = (${F.rgb.c.join(', ')})；范数 N(x) = ${F.q.norm}、N(x²) = ${F.qq.norm}、N(3x²) = ${F.qbar.norm}、N(1) = ${F.meson.norm}，范数可乘：${FIELD.multiplicative ? '成立' : '不成立'}；x 与 x² 不在标量轴 ℚ · 1 上；单份 x³ = (${F.x3.c.join(', ')}) 已在标量轴 ℚ · 1 上（分数标量 ${F.x3.c[0]}，N(${F.x3.c[0]}) = ${F.x3.norm}），而 x · 3x² = (${F.meson.c.join(', ')}) 与三份相加 x³ + x³ + x³ = (${F.rgb.c.join(', ')}) 在标量轴上合成单位整数单态 1（N(1) = ${F.meson.norm}）；ℚ[y]/(2y² − 1) 里 y · y = ${FIELD.quadratic.yy}，两份合成 ${FIELD.quadratic.twoShares}`
    };
    const en = {
      sorkin: `at p = 2 all 125 integer triples give I₃ = 0 (${q0.zero} / 125) and I₂(2, 3) = ${q0.i2of23}; (Σψ)³ is nonzero on ${c3.nonzero} triples with I₃(1, 2, 3) = ${c3.witness.I3}; |Σψ|³ on ${ca.nonzero} with I₃(1, 1, 1) = ${ca.witness.I3}; (Σψ)⁴ on ${c4.nonzero} with I₃(1, 1, 1) = ${c4.witness.I3}; at η = 1/3 the square still gives 0 everywhere (${q13.zero} / 125) and the cubic residual is multiplied by 2/3, I₃(1, 2, 3) = ${c313.witness.I3}; over the ${NU + 1} screen samples max |I₃| is ${fix(scrQ.maxI3, 3)} at p = 2 and ${fix(scrC.maxI3, 3)} for (Σψ)³`,
      saddle: `det G<sub>η</sub> = η²(3 − 2η) is ${dg('0')}, ${dg('1/2')}, ${dg('1')} at η = 0, 1/2, 1; at η = 1/2 the intensity at (1, −2, 0) is ${pq.zQuad} for the square and ${pc.zRule} for the cube (coherent term (1 − 2 + 0)³ = ${pc.coherent}), curvature determinant ${pq.hessDet} (square) and ${pc.hessDet} (cube); on the 9 × 9 rational grid the minimum of the square is ${gq.min} and of the cube ${gc.min} (at (${gc.at.join(', ')})); the cube is odd: ${pc.odd ? 'holds' : 'fails'}`,
      signal: `t = 1/2: (${m.x}, ${m.y}), sum ${m.sums[2]} at p = 2, ${m.sums[3]} at p = 3 (off by ${m.deficits[3]}), ${m.sums[4]} at p = 4 (off by ${m.deficits[4]}); at all 101 rational points t = 0, 1/200, …, 1/2 the sum at p = 2 is 1: ${allUnit ? 'holds' : 'fails'}; the left side of the parallelogram law for e₁, e₂ in the p-norm is ${pg.join(', ')} at p = 2, 3, 4, the right side 4 each time`,
      board: `the normalized overlap amplitudes c(a, b) = ${GRAM.amp.ab}, c(b, c) = ${GRAM.amp.bc}, c(c, a) = ${GRAM.amp.ca} multiply to B = ${GRAM.bargmann3}, while the squared overlaps κ = c², κ(a, b) = ${GRAM.kappa.ab}, κ(b, c) = ${GRAM.kappa.bc}, κ(c, a) = ${GRAM.kappa.ca}, multiply to |B|² = ${GRAM.kappaProduct}; detGram3 = ${GRAM.detGram3}; the three-anchor formula gives ${GRAM.det}, the cofactor expansion ${GRAM.detCofactor}, divided by ${GRAM.normProduct} that is ${GRAM.normalized}; Tr(aaᵀ · bbᵀ · ccᵀ) = ${GRAM.trace} = ⟨a, b⟩⟨b, c⟩⟨c, a⟩ = ${GRAM.overlapProduct}; 8 × 8 board (ABC): I₂(A, B) = ${b0.I2AB}, ${b13.I2AB}, ${b1.I2AB} and I₃ = ${b0.I3}, ${b13.I3}, ${b1.I3} at η = 0, 1/3, 1; the cell-by-cell sum of the 64 cells agrees with the closed form: ${closed ? 'holds' : 'fails'}; Hilbert–Schmidt ${b0.hs.total} = ${b0.hs.diag} + ${b0.hs.off}; Jet2: ${jetBase}² = ${poly(JET.square.coeffs)} [coeffs (${JET.square.kept.join(', ')}), loses no term], ${jetBase}³ = ${poly(JET.cube.coeffs)} ≡ ${poly(JET.cube.kept)} (mod ε³) [drops ${JET.cube.dropped[0]}ε³]`,
      simplex: `x · x = (${F.qq.c.join(', ')}), x³ = (${F.x3.c.join(', ')}), x⁻¹ = 3x² = (${F.qbar.c.join(', ')}), x · 3x² = (${F.meson.c.join(', ')}), x³ + x³ + x³ = (${F.rgb.c.join(', ')}); norms N(x) = ${F.q.norm}, N(x²) = ${F.qq.norm}, N(3x²) = ${F.qbar.norm}, N(1) = ${F.meson.norm}, the norm is multiplicative: ${FIELD.multiplicative ? 'holds' : 'fails'}; x and x² lie off the scalar axis ℚ · 1; each share x³ = (${F.x3.c.join(', ')}) already lies on the scalar axis ℚ · 1 with fractional scalar ${F.x3.c[0]} and norm N(${F.x3.c[0]}) = ${F.x3.norm}, while x · 3x² = (${F.meson.c.join(', ')}) and three summed shares x³ + x³ + x³ = (${F.rgb.c.join(', ')}) close to the unit integer singlet 1 on that axis (N(1) = ${F.meson.norm}); in ℚ[y]/(2y² − 1), y · y = ${FIELD.quadratic.yy} and two shares make ${FIELD.quadratic.twoShares}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.innerHTML = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    sorkin: ['屏上 8 个掩模的条纹与三阶残差 I₃(x)：平方时残差是一条零线', 'The fringes of the 8 masks on the screen and the residual I₃(x): flat zero for the square'],
    saddle: ['从原点到 (1, −2, 0) 的剖面：玻恩平方全程非负（不下沉的碗）', 'The profile from the origin through (1, −2, 0): the Born square stays nonnegative (a bowl that never dips)'],
    signal: ['鲍勃转基时的未重整幂和 |x|ᵖ + |y|ᵖ：只有 p = 2 恒为 1', 'Unnormalized power sum |x|ᵖ + |y|ᵖ as Bob turns: only p = 2 stays 1'],
    bargmann: ['八掩模对不变量 I₂(A, B) = P(AB) − P(A) − P(B) 随 η 线性降到 0，I₃ 始终为 0', 'The 8-mask pair invariant I₂(A, B) = P(AB) − P(A) − P(B) falls linearly to 0 with η, while I₃ stays 0'],
    simplex: ['2x² = 1 与 3x³ = 1 在 [0, 1] 上的根', 'The roots of 2x² = 1 and 3x³ = 1 on [0, 1]']
  };
  /** The strip titles that depend on the rule and η: whether a residual survives (card 1) and whether the profile dips (card 2). */
  const PLOTS_BY_RULE = {
    sorkinFlat: ['屏上 8 个掩模的条纹与三阶残差 I₃(x)：完全去相干 η = 1 下残差是一条零线', 'The fringes of the 8 masks on the screen and the residual I₃(x): flat zero under full dephasing η = 1'],
    sorkinRes: (r) => [`屏上 8 个掩模的条纹与三阶残差 I₃(x)：所选法则 ${RULE_TXT[r]} 留下非零残差 I₃(x)`, `The fringes of the 8 masks on the screen and the residual I₃(x): the chosen rule ${RULE_TXT[r]} leaves a nonzero residual I₃(x)`],
    saddleDips: ['从原点到 (1, −2, 0) 的剖面：平方不下沉，有符号三次法则沉到零下', 'The profile from the origin through (1, −2, 0): the square stays up, while the signed cubic rule dips below zero'],
    // card 3 uses only the power p, so no-signaling fails for every η; I₃ = 0 fails on card 1 only while η < 1
    saddleUp: (r, res) => (res ? [`从原点到 (1, −2, 0) 的剖面：${RULE_TXT[r]} 保持非负（P ≥ 0），但在卡 1 与卡 3 破坏 I₃ = 0 与无信令`, `The profile from the origin through (1, −2, 0): ${RULE_TXT[r]} stays nonnegative (P ≥ 0), yet breaks I₃ = 0 and no-signaling on cards 1 and 3`]
      : [`从原点到 (1, −2, 0) 的剖面：${RULE_TXT[r]} 保持非负（P ≥ 0）；η = 1 时卡 1 仍有 I₃ ≡ 0，但卡 3 的无信令照样被破坏`, `The profile from the origin through (1, −2, 0): ${RULE_TXT[r]} stays nonnegative (P ≥ 0); at η = 1 card 1 keeps I₃ ≡ 0, yet card 3 still breaks no-signaling`])
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], s0 = S.scene;
    $('plotTitle').innerHTML = L(...PLOTS[s0]);
    let meta = '';
    if (s0 === 'sorkin') {
      const hasRes = Mx.tri.nonzero > 0;
      if (S.rule !== 'quad') $('plotTitle').innerHTML = L(...(hasRes ? PLOTS_BY_RULE.sorkinRes(S.rule) : PLOTS_BY_RULE.sorkinFlat));
      const scr = Mx.scr, top = Math.max(1e-9, scr.maxP), lo = Math.min(-0.25 * top, scr.minP, -scr.maxI3), hi = top * 1.08;
      const g = kit.plot(cv, { x: [U0, U1], y: [lo, hi], pad });
      g.axes({ xTicks: [-1, -0.5, 0, 0.5, 1], yTicks: [0], xLabel: 'x' });
      g.hline(0, P.dim, { dash: [3, 3] });
      for (let b = 1; b < 8; b++) {
        const n = members(b).length, sel = b === S.mask;
        g.line(US.map((u, i) => [u, scr.P[b][i]]), n === 1 ? P.ink : P.cyan, { width: sel ? 2.4 : b === 7 ? 1.8 : 1.1, alpha: sel ? 1 : n === 1 ? 0.45 : 0.6 });
      }
      g.line(US.map((u, i) => [u, scr.I3[i]]), hasRes ? P.magenta : P.cyan, { width: 3 });
      g.text(U1 - 0.02, hi * 0.9, 'P(ABC)', P.cyan, { align: 'right', size: 10.5 });
      meta = `max |I₃| = ${fix(scr.maxI3, 3)} · max |I₂(A, B)| = ${fix(scr.maxI2, 3)}`;
    } else if (s0 === 'saddle') {
      const en = Mx.en, lam = Mx.pit.lamF, us = Array.from({ length: 121 }, (_, i) => -1.3 + 2.6 * i / 120);
      const fq = us.map((u) => weightF('quad', [u, -2 * u, 0], 7, en)), fr = us.map((u) => weightF(S.rule, [u, -2 * u, 0], 7, en)), fl = us.map((u, i) => (1 - lam) * fq[i] + lam * fr[i]);
      const dips = Mx.pitEnd.negative || Math.min(...fr) < -1e-9;
      if (S.rule !== 'quad') $('plotTitle').innerHTML = L(...(dips ? PLOTS_BY_RULE.saddleDips : PLOTS_BY_RULE.saddleUp(S.rule, Mx.tri.nonzero > 0)));
      const lo = Math.min(-1, ...fr, ...fq), hi = Math.max(1, ...fr, ...fq);
      const g = kit.plot(cv, { x: [-1.3, 1.3], y: [lo * 1.05, hi * 1.05], pad });
      g.axes({ xTicks: [-1, 0, 1], yTicks: [0], xLabel: 'u · (1, −2, 0)' });
      g.hline(0, P.dim, { dash: [3, 3] });
      g.line(us.map((u, i) => [u, fq[i]]), P.cyan, { width: 2 });
      if (S.rule !== 'quad') g.line(us.map((u, i) => [u, fr[i]]), P.magenta, { width: 2 });
      g.line(us.map((u, i) => [u, fl[i]]), P.ink, { width: 1.4, dash: [4, 3] });
      g.vline(1, P.dim, { dash: [3, 3] });
      g.dot(1, Mx.pit.zF, P.amber, 4);
      meta = `u = 1: P₂ ${Mx.pitEnd.zQuad} · ${RULE_TXT[S.rule]} ${Mx.pitEnd.zRule} · λ = ${fix(lam, 2)}: ${short(Mx.pit.z)}`;
    } else if (s0 === 'signal') {
      const ts = Array.from({ length: 101 }, (_, k) => k / 200), M = (p) => ts.map((t, k) => [t, marginalAt(k).sumsF[p]]);
      const g = kit.plot(cv, { x: [0, 0.5], y: [0.45, 1.08], pad });
      g.axes({ xTicks: [0, 0.25, 0.5], yTicks: [0.5, 0.75, 1], xLabel: 't' });
      g.line(M(2), P.cyan, { width: 2.4 });
      g.line(M(3), P.magenta, { width: 2 });
      g.line(M(4), P.magenta, { width: 1.6, dash: [5, 3] });
      const t = Mx.mg.k / 200, p = RULE_P[S.rule];
      g.vline(t, P.amber, { alpha: 0.85 }); g.dot(t, Mx.mg.sumsF[p], P.amber, 4);
      g.text(0.49, 1.03, 'p = 2: 1', P.cyan, { align: 'right', size: 10.5 });
      g.text(0.49, 0.77, 'p = 3', P.magenta, { align: 'right', size: 10.5 });
      g.text(0.49, 0.6, 'p = 4', P.magenta, { align: 'right', size: 10.5 });
      meta = `t = ${Mx.mg.t} · p = 3: ${short(Mx.mg.sums[3])} · p = 4: ${short(Mx.mg.sums[4])}`;
    } else if (s0 === 'bargmann') {
      const b0 = boardOf(S.mask, '0'), i20 = qnum(qparse(b0.I2AB)), top = Math.max(1, Math.abs(i20)) * 1.15;
      const g = kit.plot(cv, { x: [0, 1], y: [-0.2 * top, top], pad });
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [0], xLabel: 'η' });
      g.hline(0, P.dim, { dash: [3, 3] });
      g.line([[0, i20], [1, 0]], P.cyan, { width: 2.4 });
      g.line([[0, 0], [1, 0]], P.cyan, { width: 1.6, dash: [6, 4] });
      const e = Mx.en;
      g.vline(e, P.amber, { alpha: 0.85 }); g.dot(e, qnum(qparse(Mx.board.I2AB)), P.amber, 4);
      g.text(0.04, top * 0.9, L(`八掩模 I₂(A, B) = ${b0.I2AB}(1 − η)`, `8-mask I₂(A, B) = ${b0.I2AB}(1 − η)`), P.cyan, { align: 'left', size: 10.5 });
      g.text(0.96, -0.12 * top, 'I₃ = 0', P.cyan, { align: 'right', size: 10.5 });
      meta = `η = ${S.eta} · P(${Mx.board.mask}) = ${Mx.board.P[BITS_ID[Mx.board.bits]]} · I₂(A, B) = ${Mx.board.I2AB} · I₃ = ${Mx.board.I3}`;
    } else {
      const xs = Array.from({ length: 101 }, (_, i) => i / 100);
      const g = kit.plot(cv, { x: [0, 1], y: [-1.1, 2.1], pad });
      g.axes({ xTicks: [0, 0.5, 1], yTicks: [-1, 0, 1, 2], xLabel: 'x' });
      g.hline(0, P.dim, { dash: [3, 3] });
      g.line(xs.map((x) => [x, 2 * x * x - 1]), P.cyan, { width: 2.2 });
      g.line(xs.map((x) => [x, 3 * x * x * x - 1]), P.violet, { width: 2.2 });
      g.dot(FIELD.roots.two, 0, P.cyan, 4); g.dot(FIELD.roots.three, 0, P.violet, 4);
      g.text(0.98, 1.2, '2x² − 1', P.cyan, { align: 'right', size: 10.5 });
      g.text(0.98, 1.85, '3x³ − 1', P.violet, { align: 'right', size: 10.5 });
      meta = `1/√2 = ${fix(FIELD.roots.two, 4)} · 3^(−1/3) = ${fix(FIELD.roots.three, 4)}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const paint = kit.painter(() => {
    const Mx = model();
    hudText(Mx); TRV.hudFit();
    drawStage(Mx); drawText(Mx); drawPlot(Mx);
  }, [stageEl, $('plot')]);

  /* ---------- the rail: λ (η in the Bargmann scene) ---------- */
  const playBtn = $('playBtn');
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.2, step: 0.05, loop: true,
    format: (t) => (S.scene === 'bargmann' ? `η ${snapEta(t)} <small>/ 1</small>` : `λ ${fix(lamSnap(t), 2)} <small>/ 1</small>`),
    onChange: (t, C) => {
      S.lam = t;
      if (S.scene === 'bargmann') S.eta = snapEta(t);
      playBtn.textContent = C.playing ? '❚❚' : '▷'; playBtn.setAttribute('aria-pressed', String(C.playing)); paint();
    }
  });
  playBtn.addEventListener('click', () => { stopBootPlay(); clock.toggle(); });
  $('rewindBtn').addEventListener('click', () => { stopBootPlay(); clock.pause(); clock.set(0); });
  $('rew').addEventListener('click', () => { stopBootPlay(); clock.pause(); clock.set(0); });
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
  $('now').addEventListener('input', stopBootPlay, true);
  document.addEventListener('keydown', (ev) => { if ([' ', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) stopBootPlay(); }, true);

  /* ---------- controls ---------- */
  let booting = true;
  function leave() { stopBootPlay(); cards.mark(null); clock.pause(); }
  /** After a pointer click on a control outside kit.chips, hand the focus to the stage (Space then plays), as kit does. */
  function releaseFocus(ev) {
    (TRV.solids || []).forEach((s) => s.refresh());
    if (!ev || !(ev.detail > 0)) return;
    if (!stageEl.hasAttribute('tabindex')) stageEl.setAttribute('tabindex', '-1');
    stageEl.focus({ preventScroll: true });
  }
  function syncSlits() {
    document.querySelectorAll('#slitChips [data-slit]').forEach((b) => b.setAttribute('aria-pressed', String(!!(S.mask & (1 << SLIT_NAMES.indexOf(b.dataset.slit))))));
    maskChips.set(BITS_ID[S.mask], true);
  }
  function setMask(bits, quiet) { S.mask = Number.isInteger(bits) && bits >= 0 && bits < 8 ? bits : 7; syncSlits(); if (!quiet) paint(); }
  function setRule(v, quiet) { S.rule = RULES.includes(v) ? v : 'quad'; ruleChips.set(S.rule, true); fitCache.clear(); FITTED = null; if (!quiet) paint(); }
  function setEta(v, quiet) {
    const s = qstr(qparse(v == null ? '0' : v));
    if (S.scene === 'bargmann') { clock.set(clamp(qnum(qparse(s)), 0, 1), true); S.lam = clock.t; S.eta = snapEta(clock.t); }
    else S.eta = s;
    FITTED = null;
    if (!quiet) paint();
  }
  const fEta = kit.field($('eta'), { fmt: () => S.eta, onInput: (v) => { leave(); setEta(ETA_STOPS[clamp(Math.round(v), 0, ETA_STOPS.length - 1)]); } });
  const syncEtaSlider = () => { const e = etaNum(); let best = 0; ETA_STOPS.forEach((s, i) => { if (Math.abs(qnum(qparse(s)) - e) < Math.abs(qnum(qparse(ETA_STOPS[best])) - e)) best = i; }); $('eta').value = String(best); fEta.show(); };
  function viewTarget(v) { const b = VIEWS[S.scene]; return v === 'front' ? [b[0] * 0.25, 0.06] : v === 'top' ? [b[0], 1.42] : b; }
  function setView(v, ms) { S.view = ['oblique', 'front', 'top'].includes(v) ? v : 'oblique'; viewChips.set(S.view, true); FITTED = null; sc.view(viewTarget(S.view), ms == null ? 600 : ms); }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'sorkin'; sceneChips.set(S.scene, true); FITTED = null;
    if (S.scene === 'bargmann') S.eta = snapEta(S.lam);
    clock.set(clock.t, true);
    syncEtaSlider();
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'lab' ? 'lab' : 'geom'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'lab')); if (!quiet) paint(); }
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); S.view = 'oblique'; viewChips.set('oblique', true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  const maskChips = kit.chips($('maskChips'), 'mask', (v) => { stopBootPlay(); cards.mark(null); setMask(MASK_BITS[v]); });
  const ruleChips = kit.chips($('ruleChips'), 'rule', (v) => { stopBootPlay(); cards.mark(null); setRule(v); });
  const viewChips = kit.chips($('viewChips'), 'view', (v) => { stopBootPlay(); setView(v); paint(); });
  $('slitChips').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-slit]');
    if (!b) return;
    ev.stopPropagation(); stopBootPlay(); cards.mark(null);
    setMask(S.mask ^ (1 << SLIT_NAMES.indexOf(b.dataset.slit)));
    releaseFocus(ev);
  });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'geom' ? 'lab' : 'geom'); });
  kit.keys({ l: () => setLens(S.lens === 'geom' ? 'lab' : 'geom') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'sorkin-three-slit-eight-mask-cancellation': { scene: 'sorkin', mask: 7, rule: 'quad', eta: '0', play: true, still: 'end' },
    'convex-positivity-vs-cubic-negative-saddle': { scene: 'saddle', mask: 7, rule: 'cubic-signed', eta: '1/2', play: true, still: 'end' },
    'pythagorean-345-no-signaling-lock': { scene: 'signal', mask: 7, rule: 'cubic-abs', eta: '0', play: true, still: 'end' },
    'bargmann-three-edge-loop-and-world-op64': { scene: 'bargmann', mask: 7, rule: 'quad', play: true, still: 1 / 3 },
    'simplex-edge-wave-vs-cubic-baryon-confinement': { scene: 'simplex', mask: 7, rule: 'quad', eta: '0', play: true, still: 'end' }
  };
  const NOTES = {
    'sorkin-three-slit-eight-mask-cancellation': ['左边是发射源 |ψ⟩，中间的挡板上有三条缝 A、B、C，打开的缝发青光，每两条打开的缝之间架着青色的圆弧桥。右边的探测屏 ⟨ψ| 上，青色细线是当前掩模的条纹，墨色是这几条缝各自强度的经典相加。λ 按容斥顺序把右下小立方体的 8 个顶点（8 个掩模）逐一加进屏上的粗线；8 项加完，p = 2 时粗线贴在零线上：I₃ ≡ 0。', 'The emitter |ψ⟩ is on the left; the barrier in the middle has three slits A, B, C, the open ones glowing cyan, with a cyan arc bridge over each pair of open slits. On the detector screen ⟨ψ| on the right, the thin cyan line is the fringe of the current mask and ink the classical sum of the intensities of its slits. λ adds the 8 corners of the small cube (the 8 masks) one by one, in inclusion–exclusion order, into the thick line on the screen; after all 8 terms the thick line lies on the zero line at p = 2: I₃ ≡ 0.'],
    'convex-positivity-vs-cubic-negative-saddle': [`曲面是 ψ${SUB('C')} = 0、η = 1/2 时的强度 P(ψ${SUB('A')}, ψ${SUB('B')})。λ = 0 是二次基线 P₂ = ψᵀG${SUB('η')}ψ：青色的碗，只在原点碰到半透明的零面。λ 把它连续混到所选法则 P${SUB('f')}；λ = 1 时立方曲面的一半沉到零面以下，染成品红，品红珠 (1, −2, 0) 处的强度是 −4；那里是梯度为 (3, 15/2) ≠ (0, 0)、曲率行列式 det H = −9 &lt; 0 的不定海森（鞍曲率）见证点，不是驻点。`, `The surface is the intensity P(ψ${SUB('A')}, ψ${SUB('B')}) at ψ${SUB('C')} = 0 and η = 1/2. At λ = 0 it is the quadratic baseline P₂ = ψᵀG${SUB('η')}ψ: a cyan bowl that touches the translucent zero plane only at the origin. λ blends it into the chosen rule P${SUB('f')}; at λ = 1 half of the cubic sheet sinks below the zero plane in magenta, and at the magenta bead (1, −2, 0) the intensity is −4: an indefinite-Hessian saddle-curvature witness with nonzero gradient (3, 15/2) ≠ (0, 0) and det H = −9 &lt; 0, not a stationary point.`],
    'pythagorean-345-no-signaling-lock': ['左边是爱丽丝，右边是鲍勃，两人都在对方的光锥（墨色）之外。λ 让鲍勃的测量基沿有理旋转转动，青色箭头停在 t = 1/2 的 (3/5, 4/5)，始终在青色单位圆上；品红曲线是 |x|³ + |y|³ = 1。在 |00⟩ 上，左柱叠起未重整权重 |x|³ 与 |y|³，和 |x|³ + |y|³ 只到 91/125，离青色的 1 差 34/125 的品红一截。即使按全局总和重整，p = 3 时纠缠态 Ψ 经鲍勃的转基 R₃₄₅ 后，爱丽丝的边缘仍从 3375/9199 漂到 2457/10457。换成 p = 2，柱子正好到 1，无信令成立。', 'Alice is on the left and Bob on the right, each outside the light cone (ink) of the other. λ turns the measurement basis of Bob along the rational rotation; the cyan arrow stops at (3/5, 4/5) at t = 1/2 and stays on the cyan unit circle, while the magenta curve is |x|³ + |y|³ = 1. On |00⟩ the left column stacks the unnormalized weights |x|³ and |y|³, and their sum |x|³ + |y|³ reaches only 91/125, a magenta gap of 34/125 below the cyan level 1. Even after global renormalization, at p = 3 the turn R₃₄₅ of Bob on the entangled state Ψ still shifts the marginal of Alice from 3375/9199 to 2457/10457. With p = 2 the column reaches 1 exactly and no signaling holds.'],
    'bargmann-three-edge-loop-and-world-op64': ['左边：玻璃球上的紫色三角形由射线 a、b、c 张成，三条青色的边标着归一化重叠振幅 c = 1/√2、1/2、1/√2 与平方重叠 κ = c² = 1/2、1/4、1/2；三重积 B = 1/4 是三个振幅 c 的乘积，三个 κ 之积是 |B|² = 1/16。右边：8 × 8 板，紫色是 8 个对角槽，青色是 56 条非对角桥。λ 就是去相干 η：桥按 1 − η 缩短，缩掉的部分染成品红；停在 η = 1/3 时 I₂ = 8、I₃ = 0，走到 η = 1 时桥全部消失，只剩紫色的对角。', 'Left: the violet triangle on the glass ball is spanned by the rays a, b, c; its three cyan edges carry the normalized overlap amplitudes c = 1/√2, 1/2, 1/√2 and the squared overlaps κ = c² = 1/2, 1/4, 1/2; the triple product B = 1/4 is the product of the three amplitudes c, while the three κ multiply to |B|² = 1/16. Right: the 8 × 8 board, violet for the 8 diagonal slots and cyan for the 56 off-diagonal bridges. λ is the dephasing η: the bridges shrink by 1 − η and the part removed turns magenta; at η = 1/3, I₂ = 8 and I₃ = 0, and at η = 1 the bridges are gone and only the violet diagonal remains.'],
    'simplex-edge-wave-vs-cubic-baryon-confinement': ['紫色的胞腔里，竖直的青柱是标量轴 ℚ · 1，水平的紫盘是 (x, x²) 平面。λ 先放进一个夸克 x（范数 1/3），再放进 x²（范数 1/9），它们都在紫盘上，出不了腔。随后三份 x³ = 1/3 从盘上升起，叠到柱上正好到 1；这个有理单态从右壁的青环离开，穿过三条缝，屏上的 I₃ 仍是 0。', 'Inside the violet cell the vertical cyan column is the scalar axis ℚ · 1 and the horizontal violet disc the (x, x²) plane. λ first puts in a quark x (norm 1/3), then x² (norm 1/9); both stay on the violet disc and cannot leave the cell. Then three shares x³ = 1/3 rise from the disc and stack on the column to exactly 1; this rational singlet leaves through the cyan ring in the right wall and crosses the three slits, and I₃ on the screen is still 0.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'sorkin-three-slit-eight-mask-cancellation': ['8 个掩模加完：青色的 I₃(x) 贴在屏上的零线上。', 'All 8 masks summed: the cyan I₃(x) lies flat on the zero line of the screen.'],
    'convex-positivity-vs-cubic-negative-saddle': ['立方曲面沉到零面以下：品红珠 (1, −2, 0) 处是 −4。', 'The cubic sheet sinks below the zero plane: −4 at the magenta bead (1, −2, 0).'],
    'pythagorean-345-no-signaling-lock': ['(3/5, 4/5) 在青色单位圆上，左柱未重整立方和只到 91/125。', '(3/5, 4/5) lies on the cyan unit circle, yet the raw cube sum reaches only 91/125.'],
    'bargmann-three-edge-loop-and-world-op64': ['η = 1/3：56 条青色桥缩到 2/3，I₂ = 8 而 I₃ = 0。', 'η = 1/3: the 56 cyan bridges shrink to 2/3; I₂ = 8 while I₃ = 0.'],
    'simplex-edge-wave-vs-cubic-baryon-confinement': ['三份 1/3 在标量轴上合成 1，穿过三条缝离开胞腔。', 'Three shares of 1/3 make 1 on the scalar axis and leave the cell through the three slits.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    setMask(p.mask, true);
    setRule(p.rule, true);
    if (p.eta != null) S.eta = p.eta;
    S.view = 'oblique'; viewChips.set('oblique', true); FITTED = null;
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    syncEtaSlider();
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、开关三条缝、选掩模与法则、拉去相干 η 与 λ、拖琥珀圆环、在舞台右上角换视角。随时可以再选一张卡。', 'Free play: switch the scene, toggle the three slits, pick a mask and a rule, pull the dephasing η and λ, drag the amber ring, change the view top right on the stage. Pick a card again at any time.']
  });
  const tourBody = $('tourBody');
  const markStep = () => { const b = tourBody.querySelector('b'); if (b && b.id !== 'tourStep') b.id = 'tourStep'; };
  if (window.MutationObserver) new MutationObserver(markStep).observe(tourBody, { childList: true });
  // the drawer carries a copy of the evidence boxes, so a reader on a phone or in a book sees every layer there too
  function syncMeta() {
    const m = document.querySelector('meta[name="description"]');
    if (!m || !m.dataset.contentEn) return;
    if (!m.dataset.contentZh) m.dataset.contentZh = m.getAttribute('content') || '';
    m.setAttribute('content', TRV.lang() === 'en' ? m.dataset.contentEn : m.dataset.contentZh);
  }
  function syncLockCommit() {
    const a = document.querySelector('a[data-lean-gid]');
    const m = a && /\/blob\/([0-9a-f]{40})\//.exec(a.getAttribute('href') || '');
    if (m) document.querySelectorAll('[data-lock-commit]').forEach((el) => { el.textContent = m[1]; });
  }
  syncLockCommit();
  syncMeta();
  benches();
  const drawerEv = $('drawerEvidence');
  document.querySelectorAll('#basis .lean').forEach((b) => drawerEv.appendChild(b.cloneNode(true)));
  TRV.onLang(() => { syncMeta(); benches(); });
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe, cover, start ---------- */
  const stateNow = () => ({ preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing,
    mask: maskName(S.mask), maskId: BITS_ID[S.mask], maskBits: S.mask, slits: { A: !!(S.mask & 1), B: !!(S.mask & 2), C: !!(S.mask & 4) }, rule: S.rule, p: RULE_P[S.rule], eta: S.eta, view: S.view });
  const screenSummary = (r, eta) => { const s = screenOf(r, eta); return { rule: r, eta, samples: NU + 1, maxP: s.maxP, minP: s.minP, maxI3: s.maxI3, maxI2: s.maxI2 }; };
  window.SORKIN_PAIRWISE_DEBUG = Object.freeze({
    get state() {
      const Mx = model();
      return clone(Object.assign(stateNow(), {
        sorkin: { triples: Mx.tri, quadTriples: Mx.triQ, screen: screenSummary(S.rule, Mx.en), runningTerms: Mx.run.k, runningMax: Mx.run.max, currentTerm: Mx.run.term ? { mask: maskName(Mx.run.term[0]), sign: Mx.run.term[1] } : null },
        saddle: { pit: Mx.pit, end: Mx.pitEnd },
        signal: Object.assign({}, Mx.mg, { drawnBasis: { k: Mx.mg.k, t: Mx.mg.t, x: Mx.mg.x, y: Mx.mg.y, xf: Mx.mg.xf, yf: Mx.mg.yf } }),
        board: Mx.board,
        gram: GRAM, jet: JET,
        simplex: { stage: Mx.st5, element: FIELD.elements[Mx.st5.el] },
        camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME
      }));
    },
    get snapshot() {
      return clone({ state: stateNow(), frame: FRAME, labels: PLACED, hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }, key: $('roKey').textContent,
        readouts: ['roSorkin', 'roRule', 'roSignal', 'roLoop', 'roSimplex'].map((id) => $(id).textContent) });
    },
    presets: clone(PRESETS),
    calc: Object.freeze({
      sorkinTriples: (r, eta) => clone(sorkinTriples(r, eta)),
      i3: (r, amps, eta) => qstr(i3Q(r, amps.map(qparse), qparse(eta == null ? '0' : eta))),
      i2: (r, amps, eta) => qstr(i2Q(r, amps.map(qparse), qparse(eta == null ? '0' : eta), 0, 1)),
      weight: (r, amps, mask, eta) => qstr(weightQ(r, amps.map(qparse), typeof mask === 'number' ? mask : MASK_BITS[mask], qparse(eta == null ? '0' : eta))),
      screen: (r, eta) => screenSummary(r, Number(eta) || 0),
      pit: (r, eta, lam) => clone(pitOf(r, eta == null ? '0' : eta, lam == null ? '1' : lam)),
      gridMin: (r, eta) => clone(gridMin(r, eta == null ? '0' : eta)),
      marginal: (k) => clone(marginalAt(k)),
      board: (mask, eta) => clone(boardOf(typeof mask === 'number' ? mask : MASK_BITS[mask], eta == null ? '0' : eta)),
      detectorIntensity64: (v, eta) => qstr(detectorIntensity64(v, eta == null ? '0' : eta)),
      gram: () => clone(GRAM), jet: () => clone(JET), field: () => clone(FIELD), parallelogram: () => clone(PARALLELOGRAM),
      snapEta
    }),
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      leave();
      if (o.scene != null) setScene(o.scene, true);
      if (o.lens != null) setLens(o.lens, true);
      if (o.mask != null) setMask(typeof o.mask === 'number' ? o.mask : MASK_BITS[o.mask === '∅' ? 'none' : o.mask], true);
      if (o.rule != null) setRule(o.rule, true);
      if (o.eta != null) setEta(o.eta, true);
      if (o.lambda != null) clock.set(clamp(o.lambda, 0, 1));
      if (o.view != null) setView(o.view, 0);
      syncEtaSlider();
      paint();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle's anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; }
  });
  window.TRV_THUMB = () => { cards.pick('sorkin-three-slit-eight-mask-cancellation'); clock.pause(); clock.set(1); sc.view([VIEWS.sorkin[0], VIEWS.sorkin[1], 1], 0); paint.now(); };
  syncSlits();
  cards.pick(cards.initial('sorkin-three-slit-eight-mask-cancellation'));
  booting = false;
  paint();
})();
