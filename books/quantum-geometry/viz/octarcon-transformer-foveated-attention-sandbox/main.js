/* OMEGA//KLEIN-FORMER · Klein-Former 中央凹注意力沙盘 · Klein-Former foveated attention sandbox
   World (kit.solid): z up. One violet unit ball at the origin, drawn as a cutaway (the far hemisphere seen from the
   camera is an opaque lit bowl, the near one faint glass), over a square floor plate at z = −1.24. The ball is a
   three-dimensional slice of S³: a unit quaternion (w, x, y, 0) is drawn at the world point (x, y, w), so the north
   pole is q = 1 and the south pole is the antipode −1. Five cards, one quantity on the rail (τ ∈ [0, 1]) each:
     card 0  the Cayley embedding q = ((1 − |u|²), 2u)/(1 + |u|²) of u = (a, 0, 0), the inverse of the stereographic
             projection from the south pole: the equatorial disc is the flat space of u, the ray from −1 through u
             meets the sphere at q. The rail raises a = |u| from 0.1 to the slider's amplitude (default 1000).
     card 1  the rational halting gate ĝ = max(0, (8κ − 1)/7) with κ = ⟨q, k⟩²/(‖q‖²‖k‖²) for the query q = 1: two
             idle keys (0, 1, 0, 0) and (1, 3, 0, 0), and seven neighbours on a ring at the polar angle ψ, which the
             rail closes from 90° (all silent) to 0° (full resonance). Posts along the near edge of the floor:
             cyan = TFT weights (the token itself in sigma), magenta = a Softmax over the context alone (logits 8κ).
     card 2  integer prime rotors P_p (‖P_p‖² = p) and the frame F_t = F_{t−1}·P_t of a twelve-token word; the pointer
             Ad(F)e₃ of the word and of its reversal (violet), the gap between them (magenta), and the same turn
             angles laid in one plane (cyan, the planar code: one path for both orders). The rail is the word length.
     card 3  the foveated KleinAddr64 tree: token t sits at the angle 2·atan(t − t_f) on the vertical great circle
             (x–z plane), the focus at the top, the far past and future at the antipode; a 64-ary block unfolds when
             it holds the focus or d_F² of its ends is ≥ 1/8, else it is one summary (violet arc near the circle).
             A ruler on the floor lays the same entries out by sgn(x)·log₆₄(1 + |x|): one unit per generation.
             The rail moves the focus from 0 to the slider's t_f (default 99); the sequence length is N = 2ⁿ.
     card 4  a turn by φ ∈ [0°, 720°] about z: the base point e^{iφ} on the equator (violet arrow) and its lift
             e^{iφ/2} on a meridian (cyan above the equator, magenta below); two head bars on the floor add two
             copies of 5, the second times Re e^{iφ} (boson) or Re e^{iφ/2} (fermion). Readouts add the purity floor,
             float32 against u64 sums and the packed integer frame.
   Every number is computed here; exact values use BigInt fractions. Read-only probe: window.KLEIN_FORMER_DEBUG. */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const $ = (id) => document.getElementById(id);
  const TAU = 2 * Math.PI, DEG = Math.PI / 180;
  let query;
  try { query = new URLSearchParams(location.search); } catch (e) { query = new URLSearchParams(''); }
  /** ?still=1 parks every card on its declared frame and plays nothing; the stage stays interactive. */
  const PARK = TRV.still || query.get('still') === '1';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  /* ---------- vectors ---------- */
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const n2 = (a) => dot(a, a);
  const len = (a) => Math.sqrt(n2(a));
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = (a) => { const l = len(a); return l > 1e-15 ? mul(a, 1 / l) : [0, 0, 1]; };
  const lerp3 = (a, b, u) => add(mul(a, 1 - u), mul(b, u));
  /** Great-circle interpolation between two unit vectors. */
  function slerp(a, b, u) {
    const c = clamp(dot(a, b), -1, 1), w = Math.acos(c);
    if (w < 1e-9) return a.slice();
    const s = Math.sin(w);
    return add(mul(a, Math.sin((1 - u) * w) / s), mul(b, Math.sin(u * w) / s));
  }
  const curve = (steps, fn) => Array.from({ length: steps + 1 }, (_, i) => fn(i / steps));

  /* ---------- exact fractions: [n, d] of BigInts, d > 0 ---------- */
  const babs = (x) => (x < 0n ? -x : x);
  const bgcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a; };
  function frac(n, d = 1n) {
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d);
    return g ? [n / g, d / g] : [0n, 1n];
  }
  const fadd = (x, y) => frac(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
  const fmul = (x, y) => frac(x[0] * y[0], x[1] * y[1]);
  const feq = (x, y) => x[0] * y[1] === y[0] * x[1];
  const fval = (x) => Number(x[0]) / Number(x[1]);
  const istr = (n) => String(n).replace('-', '−');
  const fstr = (x) => istr(x[0]) + (x[1] === 1n ? '' : '/' + x[1]);

  /* ---------- quaternions [w, x, y, z]: numbers or BigInts alike ---------- */
  const qmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const qconj = (a) => [a[0], -a[1], -a[2], -a[3]];
  const qn2 = (a) => a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3];
  /** Ad(q) v = Im(q v q̄)/‖q‖² for a float quaternion q. */
  function adN(q, v) { const r = qmul(qmul(q, [0, v[0], v[1], v[2]]), qconj(q)), s = qn2(q); return [r[1] / s, r[2] / s, r[3] / s]; }
  /** The integer numerator Im(q v q̄) of Ad(q) v for a BigInt quaternion q and a BigInt vector v (denominator ‖q‖²). */
  function adB(q, v) { const r = qmul(qmul(q, [0n, v[0], v[1], v[2]]), qconj(q)); return [r[1], r[2], r[3]]; }
  /** A unit quaternion raised to the power f ∈ [0, 1] (the same axis, f times the angle). */
  function qpow(q, f) {
    const n = Math.sqrt(qn2(q)), w = clamp(q[0] / n, -1, 1), half = Math.acos(w), s = Math.sin(half);
    if (s < 1e-12) return [1, 0, 0, 0];
    const ax = [q[1] / n / s, q[2] / n / s, q[3] / n / s], h = half * f;
    return [Math.cos(h), ax[0] * Math.sin(h), ax[1] * Math.sin(h), ax[2] * Math.sin(h)];
  }
  const qunit = (q) => { const n = Math.sqrt(qn2(q)); return q.map((x) => x / n); };
  /** The turn angle (degrees, 0…180) between two rotations given by quaternions. */
  function turnBetween(a, b) {
    const r = qmul(qconj(qunit(a)), qunit(b));
    return (2 * Math.acos(clamp(Math.abs(r[0]), 0, 1))) / DEG;
  }

  /* ===================================================================================================== */
  /* card 0: the Cayley embedding of an outlier                                                            */
  /* ===================================================================================================== */
  const AMPS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
  const V_ITER = [1n, 2n, 2n];
  /** The Cayley point of u ∈ ℝ³: q = ((1 − |u|²), 2u)/(1 + |u|²), returned as { w, v }. */
  function cayley(u) { const s = n2(u), d = 1 + s; return { w: (1 - s) / d, v: mul(u, 2 / d) }; }
  /** κ(x) = 1/(1 + x²): (w + 1)/2 of the Cayley point of |u| = x. */
  const kappaC = (x) => 1 / (1 + x * x);
  /** Exact checks at an integer amplitude a (u = (a, 0, 0), s = u, d = 1), cached by a. */
  const exactCache = new Map();
  function cayleyExact(a) {
    if (exactCache.has(a)) return exactCache.get(a);
    const A = BigInt(a), s = [A, 0n, 0n], N = 1n + A * A, D = 1n;
    // C = (d² − ‖s‖²)I + 2d[s]× + 2ssᵀ, [s]× v = s × v
    const sk = [[0n, -s[2], s[1]], [s[2], 0n, -s[0]], [-s[1], s[0], 0n]];
    const C = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? D * D - A * A : 0n) + 2n * D * sk[i][j] + 2n * s[i] * s[j]));
    let orth = true;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      let e = 0n;
      for (let k = 0; k < 3; k++) e += C[k][i] * C[k][j];
      if (e !== (i === j ? N * N : 0n)) orth = false;
    }
    let v = V_ITER.slice(), iterOk = true;
    const v0 = V_ITER.reduce((t, x) => t + x * x, 0n);
    for (let n = 1; n <= 12; n++) {
      v = [0, 1, 2].map((i) => C[i][0] * v[0] + C[i][1] * v[1] + C[i][2] * v[2]);
      if (v.reduce((t, x) => t + x * x, 0n) !== N ** BigInt(2 * n) * v0) iterOk = false;
    }
    const out = {
      a, N, w: frac(1n - A * A, N), x: frac(2n * A, N), kappa: frac(1n, N), wPlus1Sq: frac(4n, N * N),
      unitCircle: (1n - A * A) ** 2n + (2n * A) ** 2n === N * N, orth, iterOk, flat: A * A
    };
    out.belowEighth = out.wPlus1Sq[0] * 8n < out.wPlus1Sq[1];
    exactCache.set(a, out);
    return out;
  }
  /** Central differences of κ at x = 1 (the jet ⟨1/2, −1/2, 1/4⟩ of kappa_jet_one). */
  const JET = (() => {
    const h = 1e-4, k0 = kappaC(1), kp = kappaC(1 + h), km = kappaC(1 - h);
    return { k0, d1: (kp - km) / (2 * h), d2half: (kp - 2 * k0 + km) / (2 * h * h) };
  })();

  /* ===================================================================================================== */
  /* card 1: the rational halting gate                                                                     */
  /* ===================================================================================================== */
  const Q_QUERY = [1, 0, 0, 0];
  const K_BOS = [0, 1, 0, 0], K_IRR = [1, 3, 0, 0];
  const NB = 7, BETA_SM = 8;
  const NB_AZ = Array.from({ length: NB }, (_, j) => (((j + 0.5) * 360) / NB - 90) * DEG);
  const kappa4 = (q, k) => { const d = q[0] * k[0] + q[1] * k[1] + q[2] * k[2] + q[3] * k[3]; return (d * d) / (qn2(q) * qn2(k)); };
  const gate = (k) => Math.max(0, (8 * k - 1) / 7);
  const neighbourKey = (psi, j) => [Math.cos(psi), Math.sin(psi) * Math.cos(NB_AZ[j]), Math.sin(psi) * Math.sin(NB_AZ[j]), 0];
  /** Tr(ρP) with ρ = kkᵀ/‖k‖² and P = qqᵀ, entry by entry in exact fractions (integer q and k). */
  function bornTrace(q, k) {
    const Q = q.map(BigInt), K = k.map(BigInt), kk = K.reduce((t, x) => t + x * x, 0n);
    let tr = [0n, 1n];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) tr = fadd(tr, frac(K[i] * K[j] * Q[j] * Q[i], kk));
    return tr;
  }
  const BORN_BOS = bornTrace(Q_QUERY, K_BOS), BORN_IRR = bornTrace(Q_QUERY, K_IRR);
  /** The gate of an exact κ: max(0, (8κ − 1)/7) as a fraction. */
  const gateExact = (k) => { const g = frac(8n * k[0] - k[1], 7n * k[1]); return g[0] < 0n ? [0n, 1n] : g; };

  /* ===================================================================================================== */
  /* card 2: prime rotors and word order                                                                   */
  /* ===================================================================================================== */
  const ROTORS = {
    '2i': { p: 2, q: [1, 1, 0, 0] }, '2j': { p: 2, q: [1, 0, 1, 0] }, '2k': { p: 2, q: [1, 0, 0, 1] },
    3: { p: 3, q: [1, 1, 1, 0] }, 5: { p: 5, q: [1, 0, 2, 0] }, 7: { p: 7, q: [2, 1, 1, 1] },
    11: { p: 11, q: [3, 1, 0, 1] }, 13: { p: 13, q: [3, 0, 0, 2] }
  };
  const WORD = ['2i', '2j', '3', '5', '7', '11', '13', '2k', '5', '3', '13', '7'];
  const WL = WORD.length;
  const E3 = [0, 0, 1], E3B = [0n, 0n, 1n];
  const angleOfRotor = (q) => (2 * Math.acos(clamp(q[0] / Math.sqrt(qn2(q)), -1, 1))) / DEG;
  const WORD_Q = WORD.map((w) => ROTORS[w].q), WORD_P = WORD.map((w) => ROTORS[w].p);
  const WORD_ANGLE = WORD_Q.map(angleOfRotor);
  /** Exact integer frames: FWD[t] = P₁⋯P_t and REV[t] = P_t⋯P₁, with every check the page reports. */
  const WORDS = (() => {
    const fwd = [[1n, 0n, 0n, 0n]], rev = [[1n, 0n, 0n, 0n]];
    for (let t = 1; t <= WL; t++) {
      const p = WORD_Q[t - 1].map(BigInt);
      fwd.push(qmul(fwd[t - 1], p));
      rev.push(qmul(p, rev[t - 1]));
    }
    let adOk = true, divOk = true;
    for (let t = 1; t <= WL; t++) {
      const p = WORD_Q[t - 1].map(BigInt), lhs = adB(fwd[t], E3B), rhs = adB(fwd[t - 1], adB(p, E3B));
      if (lhs.some((x, i) => x !== rhs[i])) adOk = false;           // the denominators agree: ‖F_t‖² = ‖F_{t−1}‖²‖P_t‖²
      const back = qmul(fwd[t], qconj(p)), pt = BigInt(WORD_P[t - 1]);
      if (back.some((x, i) => x !== pt * fwd[t - 1][i])) divOk = false;
    }
    // the same frame with the other bracketing P₁(P₂(⋯P₁₂)): exact, so it must be the same integers
    let right = [1n, 0n, 0n, 0n];
    for (let t = WL; t >= 1; t--) right = qmul(WORD_Q[t - 1].map(BigInt), right);
    const bracketSame = right.every((x, i) => x === fwd[WL][i]);
    // float32 at every operation, on the unit rotors, in both bracketings
    const f = Math.fround;
    const qmulF = (a, b) => {
      const m = (x, y) => f(x * y), ad = (x, y) => f(x + y), sb = (x, y) => f(x - y);
      return [sb(sb(sb(m(a[0], b[0]), m(a[1], b[1])), m(a[2], b[2])), m(a[3], b[3])),
        sb(ad(ad(m(a[0], b[1]), m(a[1], b[0])), m(a[2], b[3])), m(a[3], b[2])),
        ad(ad(sb(m(a[0], b[2]), m(a[1], b[3])), m(a[2], b[0])), m(a[3], b[1])),
        ad(sb(ad(m(a[0], b[3]), m(a[1], b[2])), m(a[2], b[1])), m(a[3], b[0]))];
    };
    const units = WORD_Q.map((q) => qunit(q).map(f));
    let l32 = [1, 0, 0, 0], r32 = [1, 0, 0, 0];
    for (const u of units) l32 = qmulF(l32, u);
    for (let t = WL - 1; t >= 0; t--) r32 = qmulF(units[t], r32);
    const f32gap = Math.max(...l32.map((x, i) => Math.abs(x - r32[i])));
    const norms = fwd.map((q) => qn2(q));
    return { fwd, rev, adOk, divOk, bracketSame, f32gap, norms };
  })();
  /** The frame (float) after s tokens of a list of rotors, the last one partly applied. */
  function framePrefix(list, s) {
    let F = [1, 0, 0, 0];
    const k = Math.floor(s + 1e-9);
    for (let i = 0; i < Math.min(k, list.length); i++) F = qmul(F, qunit(list[i]));
    const fr = s - k;
    if (fr > 1e-9 && k < list.length) F = qmul(F, qpow(list[k], fr));
    return F;
  }
  /** The forward word, and its reversal, at word length t (the newest token partly applied when t is fractional). */
  function wordLists(t) {
    const n = Math.ceil(t - 1e-9), fr = t - (n - 1);
    const fwd = WORD_Q.slice(0, n);
    const rev = fwd.slice().reverse();
    if (n >= 1 && fr < 1 - 1e-9) rev[0] = qpow(rev[0], fr);        // the new token enters the reversal from the left
    return { n, fwd, rev };
  }
  /** The planar code: the same turn angles about one axis; its total does not depend on the order. */
  function planarTotal(t, reversed) {
    const k = Math.floor(t + 1e-9), fr = t - k;
    const list = WORD_ANGLE.slice(0, k).concat(fr > 1e-9 && k < WL ? [WORD_ANGLE[k] * fr] : []);
    if (reversed) list.reverse();
    return list.reduce((s, x) => s + x, 0);
  }
  /** rotor(c, a)·rotor(b, c)·rotor(a, b) against (S − iDσ·a)/√(S² + D²) with 2 × 2 complex matrices. */
  const cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const mmul = (A, B) => [0, 1].map((i) => [0, 1].map((j) => cadd(cm(A[i][0], B[0][j]), cm(A[i][1], B[1][j]))));
  const pauli = (v) => [[[v[2], 0], [v[0], -v[1]]], [[v[0], v[1]], [-v[2], 0]]];
  const mscale = (A, k) => A.map((r) => r.map((z) => [z[0] * k, z[1] * k]));
  const madd = (A, B) => A.map((r, i) => r.map((z, j) => cadd(z, B[i][j])));
  const ID2 = [[[1, 0], [0, 0]], [[0, 0], [1, 0]]];
  const rotor2 = (a, b) => mscale(madd(ID2, mmul(pauli(b), pauli(a))), 1 / Math.sqrt(2 * (1 + dot(a, b))));
  function holonomy(a, b, c) {
    const S = 1 + dot(a, b) + dot(b, c) + dot(c, a), D = dot(a, cross(b, c)), r = Math.sqrt(S * S + D * D);
    const left = mmul(mmul(rotor2(c, a), rotor2(b, c)), rotor2(a, b));
    const pa = pauli(a), right = [0, 1].map((i) => [0, 1].map((j) => [((i === j ? S : 0) + D * pa[i][j][1]) / r, (-D * pa[i][j][0]) / r]));
    let gap = 0;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) gap = Math.max(gap, Math.hypot(left[i][j][0] - right[i][j][0], left[i][j][1] - right[i][j][1]));
    return { S, D, gap };
  }
  const HOLO = { forward: holonomy([1, 0, 0], [0, 1, 0], [0, 0, 1]), reversed: holonomy([1, 0, 0], [0, 0, 1], [0, 1, 0]) };

  /* ===================================================================================================== */
  /* card 3: the foveated KleinAddr64 tree                                                                 */
  /* ===================================================================================================== */
  const FOLD = 1 / 8;
  /** d_F²(x, y) = (x − y)²/((1 + x²)(1 + y²)) between the points [x : 1] and [y : 1]. */
  const dF2 = (x, y) => ((x - y) * (x - y)) / ((1 + x * x) * (1 + y * y));
  /** Exact d_F² for integers x and y. */
  const dF2Exact = (x, y) => { const X = BigInt(x), Y = BigInt(y); return frac((X - Y) * (X - Y), (1n + X * X) * (1n + Y * Y)); };
  const tokenAngle = (x) => 2 * Math.atan(x);                     // 0 at the focus, ±π at the antipode
  const foveaCache = new Map();
  /** The active entries for N = 2ⁿ tokens with the focus at tf: leaves (g = 0) and folded summaries (g ≥ 1).
      Token indices and the inclusive endpoints a, b of every entry are exact BigInts (N = 2⁶⁰ passes 2⁵³); the
      focus is read in thousandths, so the fold test d_F²(a − t_f, b − t_f) ≥ 1/8 is decided on integers. */
  function foveate(n, tf) {
    const key = n + ':' + Math.round(tf * 1000);
    if (foveaCache.has(key)) return foveaCache.get(key);
    const SCALE = 1000n, S2 = SCALE * SCALE, tfS = BigInt(Math.round(tf * 1000));
    const G = Math.ceil(n / 6), N = 2 ** n, Nbig = 1n << BigInt(n), nodes = [];
    let expanded = 0;
    const stack = [[0n, G]];
    while (stack.length) {
      const [a, g] = stack.pop();
      if (a >= Nbig) continue;
      const size = 64n ** BigInt(g), end = a + size - 1n, b = end < Nbig - 1n ? end : Nbig - 1n;
      if (g === 0) { nodes.push({ a, b, g }); continue; }
      const holds = a * SCALE <= tfS && tfS < (b + 1n) * SCALE;
      // d_F²(x, y) ≥ 1/8 with x = ua/1000, y = ub/1000  ⇔  8·10⁶·(ua − ub)² ≥ (10⁶ + ua²)(10⁶ + ub²)
      const ua = a * SCALE - tfS, ub = b * SCALE - tfS, du = ua - ub;
      const unfold = 8n * S2 * du * du >= (S2 + ua * ua) * (S2 + ub * ub);
      if (holds || unfold) {
        expanded++;
        const child = 64n ** BigInt(g - 1);
        for (let c = 63n; c >= 0n; c--) stack.push([a + c * child, g - 1]);
      } else nodes.push({ a, b, g });
    }
    const out = { n, G, N, Nbig, nodes, expanded, count: nodes.length };
    if (foveaCache.size > 400) foveaCache.clear();
    foveaCache.set(key, out);
    return out;
  }
  /** The KleinAddr64 address of token t in a tree of G generations: G base-64 digits, root first. */
  function address(t, G) {
    const d = [];
    let r = BigInt(t);
    for (let i = 0; i < G; i++) { d.unshift(Number(r % 64n)); r /= 64n; }
    return d;
  }
  /** Walk the digits from the root block [0, 64^G): the lookup of slot i in a block is its i-th child block. */
  function walk(digits) {
    let start = 0n, size = 64n ** BigInt(digits.length);
    for (const i of digits) { size /= 64n; start += BigInt(i) * size; }
    return start;
  }
  const u64hex = (x) => '0x' + BigInt.asUintN(64, x).toString(16).padStart(16, '0');

  /* ===================================================================================================== */
  /* card 4: boson and fermion heads, determinism                                                          */
  /* ===================================================================================================== */
  const HEAD_VALUE = 5;
  const F32 = (() => {
    const f = Math.fround, big = 1e8;
    return { leftFirst: f(f(big + 1) - big), cancelFirst: f(f(big - big) + 1), intLeft: (10n ** 8n + 1n) - 10n ** 8n, intCancel: (10n ** 8n - 10n ** 8n) + 1n };
  })();
  /** Jordan–Wigner on three modes: c_i = Z ⊗ … ⊗ σ⁻ ⊗ I …, 8 × 8 integer matrices; checks c c† + c† c = I. */
  const CAR = (() => {
    const kron = (A, B) => A.flatMap((ra) => B.map((rb) => ra.flatMap((x) => rb.map((y) => x * y))));
    const I2 = [[1, 0], [0, 1]], Z = [[1, 0], [0, -1]], LOW = [[0, 1], [0, 0]];
    const tr = (A) => A[0].map((_, j) => A.map((r) => r[j]));
    const mm = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
    let worst = 0;
    for (let i = 0; i < 3; i++) {
      const fac = [0, 1, 2].map((m) => (m < i ? Z : m === i ? LOW : I2));
      const c = kron(kron(fac[0], fac[1]), fac[2]), cd = tr(c);
      const s = mm(c, cd).map((r, a) => r.map((x, b) => x + mm(cd, c)[a][b]));
      s.forEach((r, a) => r.forEach((x, b) => { worst = Math.max(worst, Math.abs(x - (a === b ? 1 : 0))); }));
    }
    return { worst };
  })();
  /** Four signed 16-bit lanes of one u64: the integer frame, if it fits. */
  function spinor64(q) {
    if (q.some((x) => x < -32768n || x > 32767n)) return null;
    let u = 0n;
    q.forEach((x, i) => { u |= BigInt.asUintN(16, x) << BigInt(48 - 16 * i); });
    return u;
  }

  /* ---------- the cards ---------- */
  const cardsData = [
    { id: 'cayley-outlier-immunity-vs-layernorm', cam: 'oblique', play: true, still: 'end' },
    { id: 'halting-rational-attention-vs-sink', cam: 'oblique', play: true, still: 'end' },
    { id: 'nonabelian-prime-rotor-word-order', cam: 'oblique', play: true, still: 'end' },
    { id: 'foveated-kv-tree-vs-quadratic-cache', cam: 'front', play: true, still: 'end' },
    { id: 'boson-fermion-heads-and-u64-determinism', cam: 'oblique', play: true, still: 0.5 }
  ];
  const presets = Object.fromEntries(cardsData.map((p) => [p.id, p]));
  const S = { kind: 0, tau: 1, cam: 'oblique', lens: 0, ampIdx: 9, seqLog: 60, focusT: 99, grow: 1 };

  /** Everything the page shows, from the state. */
  function ledger() {
    const k = S.kind, tau = S.tau, out = { kind: k, tau };
    if (k === 0) {
      const A = AMPS[S.ampIdx], a = tau >= 1 - 1e-9 ? A : 10 ** (-1 + tau * (Math.log10(A) + 1));
      const u = [a, 0, 0], c = cayley(u), q = [c.v[0], c.v[1], c.w];
      Object.assign(out, {
        amp: a, ampMax: A, u, q, w: c.w, normSq: c.w * c.w + n2(c.v), wPlus1Sq: (c.w + 1) ** 2, kappa: kappaC(a),
        geodesic: 2 * Math.atan(1 / a), flatSq: a * a, rms: a / Math.sqrt(3), rmsOut: Math.sqrt(3),
        exact: Number.isInteger(a) && a <= 1e6 ? cayleyExact(a) : null, jet: JET
      });
      out.anchor = q;
    } else if (k === 1) {
      const psi = 90 * (1 - tau) * DEG;
      const keys = Array.from({ length: NB }, (_, j) => neighbourKey(psi, j));
      const kn = keys.map((key) => kappa4(Q_QUERY, key)), kb = kappa4(Q_QUERY, K_BOS), ki = kappa4(Q_QUERY, K_IRR);
      const gn = kn.map(gate), gb = gate(kb), gi = gate(ki), sumG = gn.reduce((s, x) => s + x, 0) + gb + gi;
      const alphaSelf = 1 / (1 + sumG), alphaN = gn.map((g) => g / (1 + sumG)), alphaB = gb / (1 + sumG), alphaI = gi / (1 + sumG);
      const zs = [...kn.map((x) => Math.exp(BETA_SM * x)), Math.exp(BETA_SM * kb), Math.exp(BETA_SM * ki)], Z = zs.reduce((s, x) => s + x, 0);
      const soft = zs.map((x) => x / Z);
      const zSelf = Math.exp(BETA_SM) + Z, leak = (Math.exp(BETA_SM * kb) + Math.exp(BETA_SM * ki)) / zSelf;
      const purity = alphaSelf * alphaSelf + alphaN.reduce((s, x) => s + x * x, 0) + alphaB * alphaB + alphaI * alphaI;
      const exactK = tau >= 1 - 1e-12 ? [1n, 1n] : tau <= 1e-12 ? [0n, 1n] : null;
      let exact = null;
      if (exactK) {
        const g = gateExact(exactK), sum = fmul([7n, 1n], g), self = frac(1n * 1n, 1n), denom = fadd(self, sum);
        const aS = frac(denom[1], denom[0]), aOff = fmul(sum, aS);
        exact = { kappa: exactK, gate: g, alphaSelf: aS, offTotal: aOff, purity: fadd(fmul(aS, aS), fmul([7n, 1n], fmul(fmul(g, aS), fmul(g, aS)))) };
      }
      Object.assign(out, {
        psi: psi / DEG, keys, kappaN: kn, kappaBos: kb, kappaIrr: ki, gateN: gn, gateBos: gb, gateIrr: gi, sumG,
        alphaSelf, alphaN, alphaBos: alphaB, alphaIrr: alphaI, offTotal: 1 - alphaSelf, total: alphaSelf + alphaN.reduce((s, x) => s + x, 0) + alphaB + alphaI,
        soft, softTotal: soft.reduce((s, x) => s + x, 0), leak, purity, halted: sumG === 0,
        bornBos: BORN_BOS, bornIrr: BORN_IRR, gateBosExact: gateExact(BORN_BOS), gateIrrExact: gateExact(BORN_IRR), exact
      });
      out.anchor = nbPoint(psi, 0);
    } else if (k === 2) {
      const t = WL * tau, { n, fwd, rev } = wordLists(t);
      const F = framePrefix(fwd, t), G = framePrefix(rev, n);
      const pF = adN(F, E3), pG = adN(G, E3);
      const tInt = Math.round(t), whole = Math.abs(t - tInt) < 1e-9;
      Object.assign(out, {
        t, tokens: n, fwdList: fwd, revList: rev, frame: F, revFrame: G, pointer: pF, revPointer: pG,
        orderGap: turnBetween(F, G), pointerGap: Math.acos(clamp(dot(pF, pG), -1, 1)) / DEG,
        planar: planarTotal(t, false), planarRev: planarTotal(t, true),
        whole, tInt, exactFwd: whole ? WORDS.fwd[tInt] : null, exactRev: whole ? WORDS.rev[tInt] : null,
        normSq: whole ? WORDS.norms[tInt] : null,
        zAB: WORDS.fwd[2][3], zBA: WORDS.rev[2][3], nAB: qn2(WORDS.fwd[2]), nBA: qn2(WORDS.rev[2]),
        p5: { n2: qn2(ROTORS[5].q), kappa: frac(BigInt(ROTORS[5].q[0] ** 2), BigInt(qn2(ROTORS[5].q))) },
        adOk: WORDS.adOk, holonomy: HOLO
      });
      out.planarGap = Math.abs(out.planar - out.planarRev);
      out.anchor = pF;
    } else if (k === 3) {
      // the focus is quantized once to thousandths, the grid foveate() reads it on, so 100 · 0.58 is 58 and not
      // 57.99999999999999 (which floored to token 57 while the stage said focus 58)
      const n = S.seqLog, N = 2 ** n, T = Math.min(S.focusT, N - 1);
      const tfMilli = Math.round(T * tau * 1000), tf = tfMilli / 1000;
      const fv = foveate(n, tf), whole = tfMilli % 1000 === 0, tfi = Math.floor(tfMilli / 1000);
      const x100 = 100 - tf, x99 = 99 - tf, d2 = dF2(x100, x99);
      const find = (t) => { const tb = BigInt(t); return fv.nodes.find((nd) => tb >= nd.a && tb <= nd.b) || null; };
      const n99 = find(99), n100 = find(100);
      const digits = address(tfi, fv.G);
      // summaries per generation 1 … G − 1, counted from the active entries; the root (generation G) always holds
      // the focus and never folds. 63 per generation holds only away from block edges (focus 64 gives 62 in generation 1).
      const leafCount = fv.nodes.filter((nd) => nd.g === 0).length;
      const summaryCount = fv.count - leafCount;
      const genCounts = Array.from({ length: Math.max(0, fv.G - 1) }, (_, idx) => fv.nodes.filter((nd) => nd.g === idx + 1).length);
      const uniform63 = genCounts.length > 0 && genCounts.every((c) => c === 63);
      const nonZeroGens = genCounts.filter((c) => c > 0).length;
      // a flat window with the same number of entries keeps min(active, N) tokens verbatim
      const flatBudget = fv.count;
      const flatCovered = Math.min(fv.count, N);                    // N = 2ⁿ ≤ 2⁶⁰ is an exact double
      Object.assign(out, {
        n, N, G: fv.G, T, tf, tfMilli, whole, nodes: fv.nodes, active: fv.count, expanded: fv.expanded, bound: 64 * fv.G,
        d2, d2Exact: whole ? dF2Exact(100 - tfi, 99 - tfi) : null, folded: d2 < FOLD, node99: n99, node100: n100,
        sameSummary: !!(n99 && n100 && n99 === n100 && n99.g > 0), digits, walked: walk(digits), focusToken: tfi,
        leafCount, summaryCount, genCounts, uniform63, nonZeroGens,
        chunkBudget: flatBudget, flatCovered, coverage: flatCovered / N,
        pq: whole ? [BigInt(1), 1n + BigInt(100 - tfi) * BigInt(99 - tfi)] : null
      });
      out.anchor = [0, 0, 1];
    } else {
      const phi = 720 * tau, r = phi * DEG;
      const base = [Math.cos(r), Math.sin(r)], lift = [Math.cos(r / 2), Math.sin(r / 2)];
      const sq = [lift[0] * lift[0] - lift[1] * lift[1], 2 * lift[0] * lift[1]];
      Object.assign(out, {
        phi, base, lift, liftSqGap: Math.hypot(sq[0] - base[0], sq[1] - base[1]),
        boson: HEAD_VALUE + HEAD_VALUE * base[0], fermion: HEAD_VALUE + HEAD_VALUE * lift[0],
        purityFloor: fmul([8n, 1n], fmul([1n, 8n], [1n, 8n])), f32: F32, car: CAR,
        frame: WORDS.fwd[WL], frameNorm: WORDS.norms[WL], bracketSame: WORDS.bracketSame, f32gap: WORDS.f32gap,
        lanes: spinor64(WORDS.fwd[WL]), divOk: WORDS.divOk, klein: BigInt(Math.max(0, Math.min(S.focusT, 2 ** S.seqLog - 1)))
      });
      out.anchor = [Math.cos(r) * 0.995, Math.sin(r) * 0.995, 0];
    }
    return out;
  }
  /** World point of neighbour j at the polar angle psi (radians) from the query at the north pole. */
  function nbPoint(psi, j) { return [Math.sin(psi) * Math.cos(NB_AZ[j]), Math.sin(psi) * Math.sin(NB_AZ[j]), Math.cos(psi)]; }
  const keyPoint = (k) => { const v = [k[1], k[2], k[0]]; return unit(v); };

  /* ---------- the stage ---------- */
  const cameras = { oblique: [-0.62, 0.36], front: [0, 0.32], top: [-0.62, 1.08] };
  const config = { canvas: $('cv'), wheel: false, radius: 0.3, yaw: cameras.oblique[0], pitch: cameras.oblique[1], onChange: () => paint() };
  const stage = $('stage'), handle = $('stageHandle');
  const sc = kit.solid(stage, config);
  if (TRV.still) stage.classList.add('still');
  const FLOOR_Z = -1.24, FLOOR_H = 1.3, R_DISC = 2.0, POST_H = 1.25, BAR_R = 1.16, RULER_Y = -1.0;
  const ANTIPODE = [0, 0, -1], NORTH = [0, 0, 1], IN = 0.985;
  function floorPlate() {
    const h = FLOOR_H, z0 = FLOOR_Z - 0.06, z1 = FLOOR_Z, v = [];
    for (const z of [z0, z1]) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) v.push([a * h, b * h, z]);
    const faces = [[0, 3, 2, 1], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]];
    sc.poly('floor', { vertices: v, faces }, { colors: faces.map((f) => (f[0] === 4 ? P.panelEdge : P.lineHot)), edges: false });
    for (const r of [0.45, 0.85, 1.25]) sc.line(curve(64, (u) => [r * Math.cos(u * TAU), r * Math.sin(u * TAU), FLOOR_Z + 0.002]), { color: P.sigma, alpha: 0.2 });
    for (let j = 0; j < 8; j++) { const a = (j * TAU) / 8; sc.line([[0, 0, FLOOR_Z + 0.002], [1.25 * Math.cos(a), 1.25 * Math.sin(a), FLOOR_Z + 0.002]], { color: P.sigma, alpha: 0.14 }); }
  }
  /** The cutaway ball: the hemisphere away from the camera is an opaque lit bowl, the near one faint glass. */
  function ball() {
    const D = sc.facing(), e1 = unit(Math.abs(D[2]) < 0.9 ? cross(D, [0, 0, 1]) : cross(D, [1, 0, 0])), e2 = cross(D, e1);
    sc.surface('bowl', (u, v) => {
      const s = Math.sin(u), c = Math.cos(u);
      return add(mul(D, -c), add(mul(e1, s * Math.cos(v)), mul(e2, s * Math.sin(v))));
    }, { u: [0, Math.PI / 2], v: [0, TAU], nu: 26, nv: 72, colors: [P.stage, P.violet], value: () => 0.18, range: [0, 1] });
    sc.glass('shell', [0, 0, 0], 1, { color: P.violet, alpha: 0.03, rim: 0.22 });
    const back = (p) => dot(p, D) < -0.03;
    const draw = (pts) => {
      let run = [];
      const flush = () => { if (run.length > 1) sc.line(run, { color: P.ink, alpha: 0.18 }); run = []; };
      for (const p of pts) { if (back(p)) run.push(mul(p, 0.994)); else flush(); }
      flush();
    };
    for (const lat of [-60, -30, 0, 30, 60]) { const z = Math.sin(lat * DEG), r = Math.cos(lat * DEG); draw(curve(96, (u) => [r * Math.cos(u * TAU), r * Math.sin(u * TAU), z])); }
    for (let j = 0; j < 12; j++) { const a = (j * TAU) / 12; draw(curve(48, (u) => { const t = (u - 0.5) * Math.PI; return [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)]; })); }
  }
  const reveal = (pts) => pts.slice(0, Math.max(2, Math.round(pts.length * S.grow)));
  /** A point on the unit sphere at the polar angle th (from the north pole) toward the horizontal direction h. */
  const polar = (th, h) => [Math.sin(th) * h[0], Math.sin(th) * h[1], Math.cos(th)];
  const lensName = (geo, eng) => (S.lens ? eng : geo);

  /* the five drawings */
  function drawCayley(m) {
    // the flat space of u: the equatorial disc, with |u| = 1 on the equator
    sc.surface('disc', (u, v) => [u * Math.cos(v), u * Math.sin(v), 0], { u: [0, R_DISC], v: [0, TAU], nu: 6, nv: 72, color: P.sigma, alpha: 0.07, pick: false, occlude: false });
    for (const r of [0.5, 1.5, R_DISC]) sc.line(curve(96, (s) => [r * Math.cos(s * TAU), r * Math.sin(s * TAU), 0]), { color: P.sigma, alpha: r === R_DISC ? 0.45 : 0.22, dash: [4, 4] });
    sc.line(curve(96, (s) => [Math.cos(s * TAU), Math.sin(s * TAU), 0]), { color: P.cyan, alpha: 0.5 });
    const a = m.amp, onDisc = a <= R_DISC * 0.98, uDraw = [Math.min(a, R_DISC * 0.98), 0, 0];
    // the ray from −1 through u, clipped at the rim of the disc
    const s = Math.min(1, R_DISC / a), rayEnd = [s * a, 0, -1 + s];
    sc.line([ANTIPODE, rayEnd], { color: P.sigma, alpha: 0.7, dash: [5, 4] });
    // the meridian the Cayley point has travelled (cyan: it stays on the sphere)
    const th = Math.acos(clamp(m.w, -1, 1));
    sc.tube('meridian', reveal(curve(60, (f) => polar(th * f, [1, 0, 0]).map((x) => x * IN))), { color: P.cyan, width: 2.8, glow: 0.45, occlude: false, pick: false });
    sc.bead(NORTH, { key: 'north', color: P.sigma, r: 3.2 });
    sc.bead(ANTIPODE, { key: 'antipode', color: P.sigma, r: 4.5 });
    sc.ring(ANTIPODE, { key: 'antiRing', color: P.sigma, r: 9, normal: sc.facing() });
    // the flat point u (magenta) and the RMSNorm output (magenta ring at radius √3)
    if (onDisc) sc.bead(uDraw, { key: 'u', color: P.magenta, r: 5.5 });
    else sc.arrow([R_DISC - 0.1, 0, 0], [R_DISC + 0.32, 0, 0], { color: P.magenta, width: 3 });
    sc.ring([m.rmsOut, 0, 0], { key: 'rms', color: P.magenta, r: 7, normal: [0, 0, 1] });
    sc.bead(m.q, { key: 'q', color: P.sigma, r: 6.5 });
    sc.tag('q', m.q, lensName('q = Φ(u)', L('隐状态 q', 'hidden state q')), 'raw backed c-cy', { dx: 26, dy: -14 });
    sc.tag('anti', ANTIPODE, L('−1（对径点）', '−1 (antipode)'), 'raw backed c-sg', { dx: -46, dy: 14 });
    sc.tag('u', onDisc ? uDraw : [R_DISC + 0.32, 0, 0], (onDisc ? 'u' : '|u| ' + ampRel(a)) + (S.lens ? L(' 离群通道', ' outlier channel') : ''), 'raw backed c-mg', { dy: -16 });
    sc.tag('rms', [m.rmsOut, 0, 0], 'RMSNorm √3', 'raw backed c-mg small', { dy: 16 });
    const left = [-Math.cos(sc.cam.yaw), Math.sin(sc.cam.yaw), 0];
    sc.tag('eq', left, L('|u| = 1 ↔ 赤道', '|u| = 1 ↔ equator'), 'raw backed c-cy small', { dx: -34, occlude: false });
  }
  function drawHalting(m) {
    const ps = Math.acos(1 / Math.sqrt(8));
    // the silent band κ ≤ 1/8 (magenta) between the two caps where the gate opens
    sc.surface('band', (u, v) => polar(u, [Math.cos(v), Math.sin(v)]).map((x) => x * 0.995), { u: [ps, Math.PI - ps], v: [0, TAU], nu: 14, nv: 72, color: P.magenta, alpha: 0.09, pick: false, occlude: false });
    for (const th of [ps, Math.PI - ps]) sc.circle([0, 0, Math.cos(th)], [0, 0, 1], Math.sin(th), { color: P.cyan, alpha: 0.75 });
    const psi = m.psi * DEG;
    // the ring of neighbours closing in on the query
    sc.line(curve(72, (s) => polar(psi, [Math.cos(s * TAU), Math.sin(s * TAU)]).map((x) => x * IN)), { color: m.gateN[0] > 0 ? P.cyan : P.sigma, alpha: 0.55, dash: [3, 4] });
    for (let j = 0; j < NB; j++) sc.bead(mul(nbPoint(psi, j), IN), { key: 'nb' + j, color: m.gateN[j] > 0 ? P.cyan : P.sigma, r: 4.2, alpha: m.gateN[j] > 0 ? 1 : 0.7 });
    const pB = keyPoint(K_BOS), pI = keyPoint(K_IRR);
    for (const [key, p] of [['bos', pB], ['irr', pI]]) { sc.bead(p, { key, color: P.sigma, r: 4.2 }); sc.ring(p, { key: key + 'R', color: P.magenta, r: 8, normal: p }); }
    sc.bead(NORTH, { key: 'self', color: P.sigma, r: 6.5 });
    if (m.alphaSelf > 0) sc.arrow(NORTH, [0, 0, 1 + 0.55 * m.alphaSelf * S.grow], { color: P.sigma, width: 3 });
    // the floor: one slot per token along the near edge; cyan = TFT weight (sigma for the token itself), magenta = context Softmax
    const post = (key, c, h, color, off) => { if (h > 0.004) sc.tube(key, [add(c, off), add(add(c, off), [0, 0, h])], { color, width: 6.5, glow: 0.3, occlude: false, pick: false }); };
    for (let i = 0; i < NB + 3; i++) {
      const c = slotAt(i), off = [0.05, 0, 0];
      const tft = i === 0 ? m.alphaSelf : i <= NB ? m.alphaN[i - 1] : i === NB + 1 ? m.alphaBos : m.alphaIrr;
      const soft = i === 0 ? 0 : m.soft[i - 1];
      post('pt' + i, c, POST_H * tft * S.grow, i === 0 ? P.sigma : P.cyan, mul(off, -1));
      post('ps' + i, c, POST_H * soft * S.grow, P.magenta, off);
      sc.bead(c, { key: 'slot' + i, color: P.sigma, r: 2.2, alpha: 0.7 });
    }
    sc.tag('self', NORTH, lensName(L('查询 q = 1（自身）', 'query q = 1 (self)'), L('词元自身', 'the token itself')), 'raw backed c-sg', { dy: -18 });
    sc.tag('bos', pB, 'k<sub>BOS</sub> · κ = 0', 'raw backed c-mg small', { dx: 40, dy: 12 });
    sc.tag('irr', pI, 'k<sub>Irr</sub> · κ = 1/10', 'raw backed c-mg small', { dx: 44, dy: -10 });
    sc.tag('ring', nbPoint(psi, 3), lensName(L('七个邻居 κ = cos²ψ', 'seven neighbours κ = cos²ψ'), L('七个上下文词元', 'seven context tokens')), 'raw backed c-cy small', { dx: -36, dy: 14 });
    sc.tag('fself', slotAt(0), 'α<sub>self</sub> ' + fmt(m.alphaSelf, 3), 'raw backed c-sg small', { dy: 16 });
    sc.tag('fnb', slotAt(4), lensName(L('七个邻居', 'seven neighbours'), L('七个上下文词元', 'seven context tokens')), 'raw backed c-cy small', { dy: 16 });
    sc.tag('fbos', slotAt(NB + 1), 'BOS', 'raw backed c-mg small', { dy: 16 });
    sc.tag('firr', slotAt(NB + 2), 'Irr', 'raw backed c-mg small', { dy: 16 });
  }
  /** Floor slot i of card 1, along the near edge (y = −1.02): the token itself, the seven neighbours, BOS and Irr. */
  const slotAt = (i) => [-1.1 + (i * 2.2) / (NB + 2), -1.02, FLOOR_Z];
  function drawWord(m) {
    const t = m.t, n = m.tokens;
    const path = (list, s1, steps) => curve(steps, (f) => adN(framePrefix(list, s1 * f), E3));
    const fwdPts = n ? path(m.fwdList, t, Math.max(24, Math.round(t * 28))) : [E3, E3];
    const revPts = n ? path(m.revList, n, Math.max(24, n * 28)) : [E3, E3];
    const lift = (pts, k) => pts.map((p) => mul(p, k));
    sc.tube('fwd', reveal(lift(fwdPts, IN)), { color: P.violet, width: 3, glow: 0.45, alpha: (f) => 0.3 + 0.7 * f, occlude: false, pick: false });
    sc.line(reveal(lift(revPts, IN - 0.006)), { color: P.violet, width: 2, alpha: 0.85, dash: [5, 4] });
    // integer prefixes along the forward path
    for (let s = 1; s <= Math.floor(t + 1e-9); s++) sc.bead(mul(adN(framePrefix(m.fwdList, s), E3), IN), { key: 'pre' + s, color: P.violet, r: 2.6 });
    sc.bead(E3, { key: 'start', color: P.sigma, r: 3.6 });
    sc.bead(mul(m.pointer, IN), { key: 'end', color: P.sigma, r: 6 });
    sc.bead(mul(m.revPointer, IN), { key: 'rend', color: P.sigma, r: 5 });
    if (m.pointerGap > 0.5) sc.tube('gap', reveal(curve(30, (f) => mul(slerp(m.pointer, m.revPointer, f), IN - 0.012))), { color: P.magenta, width: 3.6, glow: 0.7, occlude: false, pick: false });
    // the planar code: the same angles about one axis, one end for both orders (cyan, on the equator; the last token's arc)
    const tot = m.planar * DEG, k = Math.max(0, Math.ceil(t - 1e-9) - 1), from = n ? tot - WORD_ANGLE[k] * DEG * Math.min(1, t - k) : tot;
    sc.circle([0, 0, 0], [0, 0, 1], 1, { color: P.cyan, alpha: 0.22 });
    if (tot - from > 1e-3) sc.tube('planar', reveal(curve(Math.max(8, Math.round((tot - from) * 14)), (f) => { const a = from + (tot - from) * f; return [Math.cos(a) * IN, Math.sin(a) * IN, 0]; })), { color: P.cyan, width: 2.6, glow: 0.45, occlude: false, pick: false });
    const pl = [Math.cos(tot) * IN, Math.sin(tot) * IN, 0];
    sc.bead(pl, { key: 'pl', color: P.cyan, r: 4.6 });
    if (t >= 2 - 1e-9 && t < 3.5) {
      const ab = mul(adN(WORDS.fwd[2].map(Number), E3), IN), ba = mul(adN(WORDS.rev[2].map(Number), E3), IN);
      sc.ring(ab, { key: 'abR', color: P.cyan, r: 8, normal: ab });
      sc.ring(ba, { key: 'baR', color: P.magenta, r: 8, normal: ba });
      sc.tag('ab', ab, '[A, B] z = +1', 'raw backed c-cy small', { dx: 30, dy: 14 });
      sc.tag('ba', ba, '[B, A] z = −1', 'raw backed c-mg small', { dx: -30, dy: 14 });
    }
    sc.tag('end', mul(m.pointer, IN), lensName(L('正序 F<sub>t</sub>e₃', 'word F<sub>t</sub>e₃'), L('正序的位置帧', 'frame of the word')), 'raw backed c-vi', { dy: -18 });
    sc.tag('rend', mul(m.revPointer, IN), lensName(L('倒序', 'reversed'), L('倒序的位置帧', 'frame of the reversal')), 'raw backed c-vi small', { dy: 16 });
    sc.tag('pl', pl, lensName(L('平面编码：两序同点', 'planar: one point for both orders'), 'RoPE: A·B = B·A'), 'raw backed c-cy small', { dy: 16 });
    if (m.pointerGap > 8) sc.tag('gap', mul(slerp(m.pointer, m.revPointer, 0.5), IN - 0.012), fmtDeg(m.pointerGap), 'raw backed c-mg small');
  }
  /** The log₆₄ ruler of card 3 on the floor: x ↦ sgn(x)·log₆₄(1 + |x|) (one unit per generation of the tree). */
  const lg64 = (x) => (Math.sign(x) * Math.log1p(Math.abs(x))) / Math.log(64);
  function ruler(m) {
    const lo = lg64(-m.tf), hi = lg64(m.N - 1 - m.tf), span = Math.max(1e-6, hi - lo), unit = Math.min(0.24, 2.3 / span);
    const x0 = -((lo + hi) / 2) * unit;
    return { unit, at: (x) => [x0 + lg64(x) * unit, RULER_Y, FLOOR_Z + 0.012], lo, hi };
  }
  function drawFovea(m) {
    const at = (x, r) => { const a = tokenAngle(x); return [Math.sin(a) * r, 0, Math.cos(a) * r]; };
    sc.circle([0, 0, 0], [0, 1, 0], 1, { color: P.ink, alpha: 0.5, fade: false });
    const tf = m.tf, groups = new Map(), rl = ruler(m);
    // token index (BigInt) → x = index − t_f as a Number, only here at the canvas: exact near the focus, 53 bits far out
    const tfRound = Math.round(tf), tfBase = BigInt(tfRound), tfMilli = 2n * BigInt(Math.round(tf * 1000));
    const relX = (idx) => Number(idx - tfBase) - (tf - tfRound);
    let hi = null;
    for (const nd of m.nodes) {
      if (nd.g === 0) continue;
      const side = (nd.a + nd.b) * 1000n < tfMilli ? -1 : 1, key = nd.g + ':' + side;
      if (!groups.has(key)) groups.set(key, { g: nd.g, side, lo: Infinity, hi: -Infinity, xlo: Infinity, xhi: -Infinity, wide: [] });
      const gr = groups.get(key), a0 = tokenAngle(relX(nd.a)), a1 = tokenAngle(relX(nd.b));
      gr.lo = Math.min(gr.lo, a0, a1); gr.hi = Math.max(gr.hi, a0, a1);
      gr.xlo = Math.min(gr.xlo, relX(nd.a)); gr.xhi = Math.max(gr.xhi, relX(nd.b + 1n));
      if (Math.abs(a1 - a0) > 3 * DEG) gr.wide.push([a0, a1]);
      if (nd === m.node99 && nd === m.node100) hi = [a0, a1, nd];
    }
    const arc = (key, a0, a1, r, style) => sc.tube(key, curve(Math.max(4, Math.round(Math.abs(a1 - a0) / (2 * DEG))), (f) => { const a = a0 + (a1 - a0) * f; return [Math.sin(a) * r, 0, Math.cos(a) * r]; }), style);
    let k = 0;
    for (const gr of groups.values()) {
      // on the circle: the folded summaries, true angles (they crowd the antipode)
      if (gr.hi - gr.lo > 0.4 * DEG) arc('sum' + k, gr.lo, gr.hi, 1.04, { color: P.violet, width: 2.4, glow: 0.3, alpha: 0.8, occlude: false, pick: false });
      for (const [a0, a1] of gr.wide) arc('blk' + k++, Math.min(a0, a1) + 0.4 * DEG, Math.max(a0, a1) - 0.4 * DEG, 1.07, { color: P.violet, width: 3.4, glow: 0.4, occlude: false, pick: false });
      // on the floor ruler: one unit of log₆₄ distance per generation, alternating shades
      const p0 = rl.at(gr.xlo), p1 = rl.at(gr.xhi);
      sc.tube('rg' + k++, [p0, p1].map((p) => add(p, [0, 0, 0.02])), { color: P.violet, width: 7, glow: 0.25, alpha: gr.g % 2 ? 1 : 0.55, occlude: false, pick: false });
    }
    if (hi) arc('hi', Math.min(hi[0], hi[1]), Math.max(hi[0], hi[1]), 1.1, { color: P.sigma, width: 2.6, glow: 0.5, occlude: false, pick: false });
    // the ruler itself and its generation ticks
    sc.line([rl.at(-tf), rl.at(m.N - 1 - tf)], { color: P.sigma, alpha: 0.55 });
    for (let g = 1; g <= m.G; g++) for (const sgn of [-1, 1]) {
      const x = sgn * 64 ** g;
      if (x > -tf && x < m.N - tf) sc.bead(rl.at(x), { key: 'tk' + g + sgn, color: P.sigma, r: 2, alpha: 0.75 });
    }
    // the resolved tokens: cyan beads on the circle and on the ruler; 99 and 100 drawn larger
    const leaves = m.nodes.filter((nd) => nd.g === 0);
    for (const nd of leaves) {
      const big = nd.a === 99n || nd.a === 100n;
      sc.bead(at(relX(nd.a), 1.0), { key: 'lf' + nd.a, color: P.cyan, r: big ? 4.6 : 2.1, alpha: big ? 1 : 0.85 });
      if (big) sc.bead(add(rl.at(relX(nd.a)), [0, 0, 0.03]), { key: 'rl' + nd.a, color: P.cyan, r: 3.8 });
    }
    const leafXs = leaves.map((nd) => relX(nd.a)), leafLo = Math.min(...leafXs), leafHi = Math.max(...leafXs) + 1;
    sc.tube('rleaf', [rl.at(leafLo), rl.at(leafHi)].map((p) => add(p, [0, 0, 0.02])), { color: P.cyan, width: 7, glow: 0.4, occlude: false, pick: false });
    sc.bead(NORTH, { key: 'focus', color: P.sigma, r: 5 });
    sc.bead(add(rl.at(0), [0, 0, 0.03]), { key: 'rfocus', color: P.sigma, r: 4.4 });
    sc.bead(ANTIPODE, { key: 'anti', color: P.sigma, r: 4.5 });
    sc.tag('focus', NORTH, lensName(L('焦点 t<sub>f</sub> = ', 'focus t<sub>f</sub> = '), L('查询 t<sub>f</sub> = ', 'query t<sub>f</sub> = ')) + focusText(m), 'raw backed c-sg', { dy: -20 });
    sc.tag('anti', ANTIPODE, L('−1：远处的过去与将来', '−1: the far past and future'), 'raw backed c-sg small', { dx: 74, dy: 4 });
    if (!m.sameSummary) {
      sc.tag('t99', at(99 - tf, 1.0), '99', 'raw backed c-cy small', { dx: -16, dy: -12 });
      sc.tag('t100', at(100 - tf, 1.0), '100', 'raw backed c-cy small', { dx: 18, dy: -12 });
    } else {
      const mid = (tokenAngle(relX(m.node99.a)) + tokenAngle(relX(m.node99.b))) / 2;
      sc.tag('t99', [Math.sin(mid) * 1.1, 0, Math.cos(mid) * 1.1], L('99、100 折进同一个摘要', '99, 100 in one summary'), 'raw backed c-sg small', { dx: 70 });
    }
    sc.tag('rleaf', rl.at((leafLo + leafHi) / 2), lensName(L(leaves.length + ' 个词元', leaves.length + ' tokens'), L(leaves.length + ' 条原样 KV', leaves.length + ' raw KV entries')), 'raw backed c-cy small', { dy: 15 });
    if (m.summaryCount > 0) {
      const gens = (g) => g + (g === 1 ? ' gen' : ' gens'), G1 = m.genCounts.length;
      const label = m.uniform63
        ? lensName(L('每代 63 个摘要 × ' + G1 + ' 代（共 ' + m.summaryCount + '）', '63 summaries × ' + gens(G1) + ' (' + m.summaryCount + ')'),
            L(m.summaryCount + ' 条摘要 KV（' + G1 + ' 代）', m.summaryCount + ' summary KV (' + gens(G1) + ')'))
        : lensName(L(m.summaryCount + ' 个摘要（跨 ' + m.nonZeroGens + ' 代）', m.summaryCount + (m.summaryCount === 1 ? ' summary (' : ' summaries (') + gens(m.nonZeroGens) + ')'),
            L(m.summaryCount + ' 条摘要 KV（' + m.nonZeroGens + ' 代）', m.summaryCount + ' summary KV (' + gens(m.nonZeroGens) + ')'));
      sc.tag('rsum', rl.at(Math.min(m.N - 1 - tf, 64 ** Math.max(1, m.G - 1))), label, 'raw backed c-vi small', { dy: 15 });
    }
    sc.tag('raxis', rl.at(m.N - 1 - tf), 'log₆₄', 'raw backed c-sg small', { dx: 22, dy: -10 });
  }
  function drawHeads(m) {
    const r = m.phi * DEG, h = [-0.81, -0.58, 0];
    sc.circle([0, 0, 0], [0, 0, 1], 1, { color: P.ink, alpha: 0.35 });
    sc.circle([0, 0, 0], cross(h, [0, 0, 1]), 1, { color: P.ink, alpha: 0.25 });
    // the base point e^{iφ}: the vector turning about z (violet), its last lap traced
    const lap = Math.max(0, r - TAU);
    sc.tube('baseTrail', reveal(curve(Math.max(8, Math.round((r - lap) * 10)), (f) => { const a = lap + (r - lap) * f; return [Math.cos(a) * IN, Math.sin(a) * IN, 0]; })), { color: P.violet, width: 2.2, glow: 0.3, alpha: 0.8, occlude: false, pick: false });
    sc.arrow([0, 0, 0], [Math.cos(r) * 0.97, Math.sin(r) * 0.97, 0], { color: P.violet, width: 3.4 });
    // the lift e^{iφ/2}: down the meridian toward −1, back up the other side (cyan above the equator, magenta below)
    const liftAt = (a) => polar(a / 2, h);
    const split = Math.min(r, TAU / 2), part2 = Math.min(r, (3 * TAU) / 2);
    const seg = (key, a0, a1, color) => { if (a1 - a0 > 1e-3) sc.tube(key, reveal(curve(Math.max(6, Math.round((a1 - a0) * 12)), (f) => mul(liftAt(a0 + (a1 - a0) * f), IN))), { color, width: 2.8, glow: 0.45, occlude: false, pick: false }); };
    seg('lift1', 0, split, P.cyan);
    seg('lift2', TAU / 2, part2, P.magenta);
    seg('lift3', (3 * TAU) / 2, r, P.cyan);
    const lp = mul(liftAt(r), IN);
    sc.bead(lp, { key: 'lift', color: m.lift[0] >= -1e-9 ? P.cyan : P.magenta, r: 6 });
    sc.bead(NORTH, { key: 'n', color: P.sigma, r: 3.2 });
    sc.bead(ANTIPODE, { key: 'anti', color: P.sigma, r: 4 });
    // two head bars on the floor: copy 1 = +5 (sigma), copy 2 = 5·Re(phase) (cyan up, magenta down)
    const SC = 0.1;
    const bars = [['boson', m.base[0], [-BAR_R * 0.81, -BAR_R * 0.58]], ['fermion', m.lift[0], [BAR_R * 0.81, BAR_R * 0.58]]];
    for (const [key, c, xy] of bars) {
      const b0 = [xy[0], xy[1], FLOOR_Z], top1 = HEAD_VALUE * SC, v2 = HEAD_VALUE * c * SC;
      sc.tube(key + '1', [b0, add(b0, [0, 0, top1])], { color: P.sigma, width: 6, glow: 0.2, occlude: false, pick: false });
      const off = [0.07 * (key === 'boson' ? -1 : 1), 0, 0];
      if (Math.abs(v2) > 0.003) sc.tube(key + '2', [add(add(b0, off), [0, 0, top1]), add(add(b0, off), [0, 0, top1 + v2 * S.grow])], { color: v2 >= 0 ? P.cyan : P.magenta, width: 6, glow: 0.4, occlude: false, pick: false });
      sc.ring(add(b0, [0, 0, top1 + v2]), { key: key + 'R', color: P.sigma, r: 7, normal: [0, 0, 1] });
    }
    const [bb, ff] = [bars[0][2], bars[1][2]];
    sc.tag('boson', [bb[0], bb[1], FLOOR_Z + HEAD_VALUE * 0.1 + HEAD_VALUE * 0.1 * Math.max(0, m.base[0])], lensName(L('玻色头 ', 'boson head '), L('融合头 ', 'fusion head ')) + headSum(m.base[0]), 'raw backed c-cy small', { dy: -16 });
    sc.tag('fermion', [ff[0], ff[1], FLOOR_Z + HEAD_VALUE * 0.1 + HEAD_VALUE * 0.1 * Math.max(0, m.lift[0])], lensName(L('费米头 ', 'fermion head '), L('解耦头 ', 'decoupling head ')) + headSum(m.lift[0]), 'raw backed ' + (m.lift[0] < -1e-9 ? 'c-mg' : 'c-cy') + ' small', { dy: -16 });
    sc.tag('lift', lp, 'e<sup>iφ/2</sup> = ' + fmtSigned(m.lift[0], 2) + (Math.abs(m.lift[1]) > 0.005 ? (m.lift[1] < 0 ? ' − ' : ' + ') + fmt(Math.abs(m.lift[1]), 2) + 'i' : ''), 'raw backed ' + (m.lift[0] < -1e-9 ? 'c-mg' : 'c-cy') + ' small', { dx: -40 });
    sc.tag('base', [Math.cos(r), Math.sin(r), 0], 'e<sup>iφ</sup>', 'raw backed c-vi small', { dx: 22, dy: 10 });
  }
  const headSum = (c) => { const v = HEAD_VALUE * c; return '5 ' + (v < -1e-9 ? '− ' : '+ ') + fmtNum(Math.abs(v)) + ' = ' + fmtNum(HEAD_VALUE + v); };

  /** World points that must stay inside the frame, per card (yaw-invariant where possible). */
  function extentPoints(m) {
    const pts = [];
    const ring = (r, z) => { for (let j = 0; j < 16; j++) { const a = (j * TAU) / 16; pts.push([r * Math.cos(a), r * Math.sin(a), z]); } };
    ring(FLOOR_H * Math.SQRT2, FLOOR_Z - 0.06);
    ring(FLOOR_H * Math.SQRT2, FLOOR_Z);
    const sph = (r) => { for (const v of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) pts.push(mul(v, r)); ring(r, 0); };
    sph(1.06);
    if (m.kind === 0) ring(R_DISC + 0.3, 0);
    if (m.kind === 1) { pts.push([0, 0, 1.62]); for (const x of [-1.15, 1.15]) pts.push([x, -1.02, FLOOR_Z + POST_H + 0.08]); }
    if (m.kind === 3) for (let j = 0; j < 24; j++) { const a = (j * TAU) / 24; pts.push([Math.sin(a) * 1.14, 0, Math.cos(a) * 1.14]); }
    if (m.kind === 4) ring(BAR_R + 0.1, FLOOR_Z + 1.05);
    return pts;
  }
  /** Fit the extent between the title block and the legend (orthographic: a world point p lands at
      cx·W + unit·(p·R), cy·H − unit·(p·U)). */
  function fit(m) {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const yaw = sc.cam.yaw, pitch = sc.cam.pitch;
    const R = [Math.cos(yaw), -Math.sin(yaw), 0], U = [Math.sin(yaw) * Math.sin(pitch), Math.cos(yaw) * Math.sin(pitch), Math.cos(pitch)];
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of extentPoints(m)) { const x = dot(p, R), y = dot(p, U); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const top = hudBottom() + 4, bottom = legendTop() - 4, left = 8, right = w - 8;
    const aw = right - left, ah = Math.max(60, bottom - top);
    const u = Math.max(8, Math.min(aw / (x1 - x0), ah / (y1 - y0)));
    const X0 = left + (aw - (x1 - x0) * u) / 2 - x0 * u, Y0 = top + (ah - (y1 - y0) * u) / 2 + y1 * u;
    config.radius = u / Math.min(w, h) / (sc.cam.zoom || 1);
    config.cx = X0 / w;
    config.cy = Y0 / h;
  }
  function hudBottom() {
    const s = stage.getBoundingClientRect(), r = $('hudTl').getBoundingClientRect();
    return TRV.thumbMode || !r.height ? 10 : Math.max(10, r.bottom - s.top + 4);
  }
  function legendTop() {
    const s = stage.getBoundingClientRect(), r = $('legend').getBoundingClientRect();
    return TRV.thumbMode || !r.height ? s.height - 10 : Math.min(s.height - 10, r.top - s.top - 4);
  }
  function draw(m) {
    fit(m);
    sc.begin();
    floorPlate();
    ball();
    if (m.kind === 0) drawCayley(m);
    else if (m.kind === 1) drawHalting(m);
    else if (m.kind === 2) drawWord(m);
    else if (m.kind === 3) drawFovea(m);
    else drawHeads(m);
    sc.end();
    const p = sc.p(m.anchor);
    handle.hidden = TRV.still;
    handle.style.left = p[0] + 'px';
    handle.style.top = p[1] + 'px';
    fitLabels();
  }
  // Keep each tag near its anchor, inside the stage and clear of the HUD, the legend and the handle.
  function fitLabels() {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const legendItems = [...$('legend').children].map((el) => el.getBoundingClientRect());
    const occupied = [$('hudTl').getBoundingClientRect(), ...legendItems, ...(handle.hidden ? [] : [handle.getBoundingClientRect()])];
    const tags = [...stage.querySelectorAll('.tags .tag:not([hidden])')];
    for (const tag of tags) tag.style.translate = '';
    const boxes = tags.map((tag) => tag.getBoundingClientRect());
    for (const [i, b] of boxes.entries()) {
      const dx = kit.clamp(0, bounds.left + 5 - b.left, bounds.right - 5 - b.right);
      const row = b.height + 4;
      for (let j = 0; j <= 2 * Math.ceil(bounds.height / row); j++) {
        const dy = Math.ceil(j / 2) * row * (j % 2 ? 1 : -1);
        const left = b.left + dx, right = b.right + dx, top = b.top + dy, bottom = b.bottom + dy;
        if (top < bounds.top + 4 || bottom > bounds.bottom - 4) continue;
        if (occupied.some((r) => left < r.right + 3 && right > r.left - 3 && top < r.bottom + 3 && bottom > r.top - 3)) continue;
        tags[i].style.translate = dx + 'px ' + dy + 'px';
        occupied.push({ left, right, top, bottom });
        break;
      }
    }
  }

  /* ---------- formatting ---------- */
  const minus = (s) => s.replace(/-/g, '−');
  const fmt = (x, d = 3) => minus((Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d));
  const fmtSigned = (x, d = 2) => { const s = fmt(x, d); return s[0] === '−' || Number(s) === 0 ? s : '+' + s; };
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '−': '⁻' };
  const sup = (s) => [...String(s)].map((c) => SUP[c] || c).join('');
  const sci = (x, d = 2) => {
    if (x === 0) return '0';
    const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e;
    return e >= -3 && e <= 5 ? fmt(x, Math.max(0, 4 - e)) : fmt(m, d) + ' × 10' + sup(minus(String(e)));
  };
  const group = (n) => (typeof n === 'bigint' ? n.toLocaleString('en-US') : Math.round(n).toLocaleString('en-US'));
  const fmtDeg = (x) => fmt(x, 1) + '°';
  /** A number with as few decimals as it needs (integers print as integers). */
  const fmtNum = (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? minus(String(Math.round(x))) : fmt(x, 2));
  /** The focus of card 4 on the thousandths grid ledger() quantizes it on: 58000 → "58", 58999 → "58.999", 58500 → "58.5";
      never rounded up to the next token. */
  const fmtFocus = (tfMilli) => (tfMilli % 1000 === 0 ? String(tfMilli / 1000) : minus((tfMilli / 1000).toFixed(3).replace(/0+$/, '')));
  /** The focus with the token that contains it when t_f is fractional: "58", "58.999 (token 58)". */
  const focusText = (m) => (m.whole ? fmtFocus(m.tfMilli) : fmtFocus(m.tfMilli) + L('（词元 ' + m.focusToken + '）', ' (token ' + m.focusToken + ')'));
  const pow2 = (n) => '2' + sup(n);
  const setText = (id, value) => { const el = $(id); if (el.textContent !== String(value)) el.textContent = String(value); };
  const setHTML = (id, value) => { const el = $(id); if (el.innerHTML !== value) el.innerHTML = value; };
  const NB_SP = ' ';
  /** "= v" for an exact value, "≈ v" for a rounded one. */
  const rel = (exact, text) => (exact ? '=' : '≈') + NB_SP + text;

  /** Card 1's squared flat norm ‖u‖², shared by #hudSub, #plotMeta and #roVal1: exact BigInt at integer |u|, scientific otherwise. */
  const flatSqValue = (m) => (m.exact ? group(m.exact.flat) : sci(m.flatSq));
  /** ‖u‖² is exact at integer |u| (m.exact) and at the opening stop |u| = 0.1 (‖u‖² = 0.010000); rounded everywhere else. */
  const flatSqExact = (m) => !!m.exact || Math.abs(m.amp - 0.1) < 1e-12;
  const flatSqRel = (m) => rel(flatSqExact(m), flatSqValue(m));
  /** Card 1's live w with its sign: "= −3/5" at integer |u|, "≈ +0.980", or "≈ +9.21 × 10⁻⁵" below 0.0005 (never rounded to 0.000). */
  const wRel = (m) => (m.exact ? '= ' + fstr(m.exact.w)
    : Math.abs(m.w) >= 0.0005 ? '≈ ' + fmtSigned(m.w, 3)
    : m.w !== 0 ? '≈ ' + (m.w > 0 ? '+' : '−') + sci(Math.abs(m.w), 2)
    : '≈ 0');
  /** Card 1's |u| is exact where the ledger has an exact Cayley point (integer |u|, the same test as m.exact) and at the
      opening stop |u| = 0.1; every other |u| is rounded. */
  const ampExact = (a) => Number.isInteger(a) || Math.abs(a - 0.1) < 1e-12;
  /** |u| within 0.005 of 1 prints as "1 − 9.20 × 10⁻⁵": two decimals would round it to 1.00. Integers from 1,000 on are grouped. */
  const ampNearOne = (a) => { const d = Math.abs(a - 1); return d > 0 && d < 0.005; };
  const ampValue = (a) => (ampNearOne(a) ? '1 ' + (a < 1 ? '− ' : '+ ') + sci(Math.abs(a - 1), 2)
    : Number.isInteger(a) && a >= 1000 ? group(a) : fmtNum(a));
  /** "= v" for an exact |u|, "≈ v" for a rounded one: the stage tag, #hudSub and #plotMeta read it. */
  const ampRel = (a) => (ampExact(a) ? '= ' : '≈ ') + ampValue(a);
  /** The same for #keyPill and #tau. Beside the slider of a 320px cited figure "1 − 9.21 × 10⁻⁵" would squeeze the slider
      to nothing: a |u| near 1 reads there to five decimals ("≈ 0.99991"), or below 5e-5 off 1 as "≈ 1−9.2×10⁻⁷" (never 1.00000). */
  const ampRailRel = (a) => {
    if (!ampNearOne(a)) return ampRel(a);
    const d = Math.abs(a - 1);
    return d >= 5e-5 ? '≈ ' + minus(a.toFixed(5)) : '≈ 1' + (a < 1 ? '−' : '+') + sci(d, 1).replace(/\s+/g, '');
  };
  /** A readout cell: the bare value when exact, "≈ value" when rounded, as in the rows below it. */
  const roExactOrApprox = (exact, text) => (exact ? text : rel(false, text));

  /* ---------- strip plot: one question per card ---------- */
  const stripCache = new Map();
  function stripSeries(k) {
    const key = k + ':' + (k === 0 ? S.ampIdx : k === 3 ? S.focusT : '');
    if (stripCache.has(key)) return stripCache.get(key);
    let series;
    if (k === 0) {
      const A = AMPS[S.ampIdx], xs = Array.from({ length: 161 }, (_, i) => -1 + ((Math.log10(A) + 1) * i) / 160);
      series = [xs.map((s) => [s, 2 * s]), xs.map((s) => [s, 0]), xs.map((s) => { const a = 10 ** s, c = cayley([a, 0, 0]); return [s, Math.log10((c.w + 1) ** 2)]; })];
    } else if (k === 1) {
      const ts = Array.from({ length: 181 }, (_, i) => i / 180);
      const at = (tau) => {
        const psi = 90 * (1 - tau) * DEG, kn = Math.cos(psi) ** 2, g = gate(kn), sum = NB * g, aS = 1 / (1 + sum);
        return { aS, off: 1 - aS, purity: aS * aS + NB * (g * aS) ** 2 };
      };
      const vals = ts.map(at);
      series = [ts.map((t, i) => [t, vals[i].aS]), ts.map((t, i) => [t, vals[i].off]), ts.map((t) => [t, 1]), ts.map((t, i) => [t, vals[i].purity])];
    } else if (k === 2) {
      const ts = Array.from({ length: WL * 20 + 1 }, (_, i) => i / 20);
      series = [ts.map((t) => { const { n, fwd, rev } = wordLists(t); return [t, turnBetween(framePrefix(fwd, t), framePrefix(rev, n))]; }),
        ts.map((t) => [t, Math.abs(planarTotal(t, false) - planarTotal(t, true))])];
    } else if (k === 3) {
      const ns = Array.from({ length: 54 }, (_, i) => i + 7);
      series = [ns.map((n) => [n, n * Math.log10(2)]), ns.map((n) => [n, Math.log10(foveate(n, Math.min(S.focusT, 2 ** n - 1)).count)]), ns.map((n) => [n, Math.log10(64 * Math.ceil(n / 6))])];
    } else {
      const ps = Array.from({ length: 361 }, (_, i) => i * 2);
      series = [ps.map((p) => [p, HEAD_VALUE + HEAD_VALUE * Math.cos(p * DEG)]), ps.map((p) => [p, HEAD_VALUE + HEAD_VALUE * Math.cos((p * DEG) / 2)])];
    }
    if (stripCache.size > 60) stripCache.clear();
    stripCache.set(key, series);
    return series;
  }
  const STRIP_TITLES = [
    null, // card 1: stripTitle() builds the title from the cap A
    ['沿时间轴（ψ 从 90° 到 0°）：α<sub>self</sub> 从 1 降到 1/8，Softmax 在上下文上的总权重始终是 1', 'Along the rail (ψ from 90° to 0°): α<sub>self</sub> falls from 1 to 1/8, while the Softmax total over the context is always 1'],
    ['沿词长 t：正序与倒序的帧相差的转角；平面编码的差恒为 0', 'Along the word length t: the turn between the frames of the word and of its reversal; for the planar code it is always 0'],
    ['沿 n = log₂N（log₁₀）：KV-Cache 的 N 条一路上冲，中央凹树贴着 64·⌈n/6⌉', 'Along n = log₂N (log₁₀): the N entries of a KV-Cache climb away, the foveated tree stays near 64·⌈n/6⌉'],
    ['沿转角 φ：玻色头 5 + 5 cos φ，费米头 5 + 5 cos(φ/2)', 'Along the turn φ: the boson head 5 + 5 cos φ, the fermion head 5 + 5 cos(φ/2)']
  ];
  /** Card 1's title follows the cap A = AMPS[S.ampIdx]: min (w + 1)² = 4/(1 + A²)² drops below 1/8 only from A = 5 on. */
  function stripTitle(k) {
    if (k !== 0) return L(...STRIP_TITLES[k]);
    const A = AMPS[S.ampIdx], capSq = A === 1000 ? '10⁶' : group(BigInt(A) * BigInt(A)), minW1Sq = 4 / (1 + A * A) ** 2;
    if (minW1Sq < FOLD)
      return L('沿 log₁₀|u|（上限 ' + group(A) + '）：平直模方 ‖u‖² 冲到 ' + capSq + '，凯莱点的模方一直是 1，(w + 1)² 落到 1/8 以下',
        'Along log₁₀|u| (cap ' + group(A) + '): the squared flat norm ‖u‖² climbs to ' + capSq + ', the Cayley point keeps squared norm 1, and (w + 1)² drops below 1/8');
    const minFrac = A === 1 ? '1' : '4/25';
    return L('沿 log₁₀|u|（上限 ' + A + '）：平直模方 ‖u‖² 到 ' + (A * A) + '，凯莱点的模方一直是 1，(w + 1)² 最低为 ' + minFrac + ' ≥ 1/8',
      'Along log₁₀|u| (cap ' + A + '): the squared flat norm ‖u‖² reaches ' + (A * A) + ', the Cayley point keeps squared norm 1, and (w + 1)² stays ≥ ' + minFrac + ' ≥ 1/8');
  }
  function strip(m) {
    const canvas = $('plot');
    if (TRV.thumbMode || !canvas.clientWidth || !canvas.clientHeight) return;
    const k = m.kind, series = stripSeries(k);
    setHTML('plotTitle', stripTitle(k));
    let g;
    const key = (items, at) => items.forEach(([color, label, dash], row) => {
      const y = g.invY((at ? g.Y(at[1]) : g.pt + 9) + 14 * row), x0 = at ? g.X(at[0]) : g.pl + 10;
      g.arrow([g.invX(x0), y], [g.invX(x0 + 14), y], { color, width: 2, head: false, dash });
      g.text(g.invX(x0 + 19), y, label, P.ink, { face: 'body', size: 10.5 });
    });
    if (k === 0) {
      const A = AMPS[S.ampIdx], xMax = Math.log10(A);
      g = kit.plot(canvas, { x: [-1, Math.max(xMax, 0.3)], y: [-13, 7], pad: [36, 12, 7, 20] });
      g.axes({ xTicks: [-1, 0, 1, 2, 3].filter((x) => x <= xMax + 1e-9).map((x) => [x, '10' + sup(minus(String(x)))]), yTicks: [-12, -8, -4, 0, 4], yFmt: (y) => '10' + sup(minus(String(y))), xLabel: '|u|' });
      g.hline(Math.log10(1 / 8), P.sigma, { dash: [3, 3], alpha: 0.8 });
      g.line(series[0], P.magenta, { width: 2.2 });
      g.line(series[1], P.cyan, { width: 2.4 });
      g.line(series[2], P.violet, { width: 2.2 });
      key([[P.magenta, L('平直模方 ‖u‖²', 'squared flat norm ‖u‖²')], [P.cyan, '‖q‖² = 1'], [P.violet, '(w + 1)^{2}'], [P.sigma, '1/8', [3, 3]]], [-0.85, -6.2]);
      const s = Math.log10(m.amp);
      g.vline(s, P.amber, { width: 1.5 });
      g.dot(s, Math.log10(m.wPlus1Sq), P.amber, 3);
      setText('plotMeta', '|u| ' + ampRel(m.amp) + ' · (w + 1)² ' + rel(false, sci(m.wPlus1Sq)) + ' · ‖u‖² ' + flatSqRel(m));
    } else if (k === 1) {
      g = kit.plot(canvas, { x: [0, 1], y: [0, 1.08], pad: [34, 12, 7, 20] });
      g.axes({ xTicks: [[0, '90°'], [0.5, '45°'], [1, '0°']], yTicks: [0, 0.125, 0.5, 1], yFmt: (y) => (y === 0.125 ? '1/8' : String(y)), xLabel: 'ψ' });
      g.hline(1 / 8, P.sigma, { dash: [3, 3] });
      g.line(series[2], P.magenta, { width: 2.2 });
      g.line(series[1], P.cyan, { width: 2, dash: [5, 4] });
      g.line(series[3], P.violet, { width: 2 });
      g.line(series[0], P.sigma, { width: 2.4 });
      key([[P.sigma, 'α_{self}'], [P.cyan, L('邻居合计', 'neighbours'), [5, 4]], [P.magenta, L('Softmax 上下文合计', 'Softmax over context')], [P.violet, L('行纯度 Σα²', 'row purity Σα²')]], [0.04, 0.82]);
      g.vline(m.tau, P.amber, { width: 1.5 });
      g.dot(m.tau, m.alphaSelf, P.amber, 3);
      setText('plotMeta', 'ψ = ' + fmtDeg(m.psi) + ' · α_self ' + rel(!!m.exact, m.exact ? fstr(m.exact.alphaSelf) : fmt(m.alphaSelf, 4)) + ' · Softmax ' + rel(false, fmt(m.softTotal, 4)));
    } else if (k === 2) {
      g = kit.plot(canvas, { x: [0, WL], y: [0, 180], pad: [34, 12, 7, 20] });
      g.axes({ xTicks: [0, 2, 4, 6, 8, 10, 12].map((t) => [t, String(t)]), yTicks: [0, 60, 120, 180], yFmt: (y) => y + '°', xLabel: 't' });
      g.line(series[1], P.cyan, { width: 2.4 });
      g.line(series[0], P.magenta, { width: 2.2 });
      for (let t = 1; t <= WL; t++) g.dot(t, series[0][t * 20][1], P.magenta, 2);
      key([[P.magenta, L('四元数帧：正序 vs 倒序', 'quaternion frames: word vs reversal')], [P.cyan, L('平面编码', 'planar code')]], [0.3, 172]);
      g.vline(m.t, P.amber, { width: 1.5 });
      g.dot(m.t, m.orderGap, P.amber, 3);
      setText('plotMeta', 't = ' + fmtNum(m.t) + ' · ' + L('转角差 ', 'turn ') + fmtDeg(m.orderGap) + L(' · 平面 ', ' · planar ') + fmtDeg(m.planarGap));
    } else if (k === 3) {
      g = kit.plot(canvas, { x: [7, 60], y: [0, 19], pad: [34, 12, 7, 20] });
      g.axes({ xTicks: [7, 18, 30, 42, 54, 60].map((n) => [n, pow2(n)]), yTicks: [0, 3, 6, 9, 12, 15, 18], yFmt: (y) => '10' + sup(y), xLabel: 'N' });
      g.line(series[0], P.magenta, { width: 2.2 });
      g.line(series[2], P.cyan, { width: 1.4, dash: [4, 4], alpha: 0.8 });
      g.line(series[1], P.violet, { width: 2.4 });
      key([[P.magenta, 'KV-Cache N'], [P.violet, L('中央凹树的活动条目', 'active entries of the tree')], [P.cyan, '64·⌈n/6⌉', [4, 4]]], [8, 17.5]);
      g.vline(m.n, P.amber, { width: 1.5 });
      g.dot(m.n, Math.log10(m.active), P.amber, 3);
      setText('plotMeta', 'N = ' + pow2(m.n) + ' · ' + L('活动 ', 'active ') + group(m.active) + ' · KV ' + group(BigInt(2) ** BigInt(m.n)));
    } else {
      g = kit.plot(canvas, { x: [0, 720], y: [0, 10.8], pad: [30, 12, 7, 20] });
      g.axes({ xTicks: [0, 180, 360, 540, 720].map((p) => [p, p + '°']), yTicks: [0, 5, 10], xLabel: 'φ' });
      g.vline(360, P.sigma, { dash: [3, 3], alpha: 0.6 });
      g.line(series[0], P.violet, { width: 2.2 });
      g.line(series[1], P.cyan, { width: 2.4 });
      key([[P.violet, L('玻色头 5 + 5 cos φ', 'boson 5 + 5 cos φ')], [P.cyan, L('费米头 5 + 5 cos(φ/2)', 'fermion 5 + 5 cos(φ/2)')]], [150, 10.4]);
      g.vline(m.phi, P.amber, { width: 1.5 });
      g.dot(m.phi, m.fermion, P.amber, 3);
      setText('plotMeta', 'φ = ' + fmtDeg(m.phi) + L(' · 玻色 ', ' · boson ') + fmtNum(m.boson) + L(' · 费米 ', ' · fermion ') + fmtNum(m.fermion));
    }
  }

  /* ---------- HUD, legend, readouts ---------- */
  const SCENE = [
    [['凯莱嵌入', 'CAYLEY EMBEDDING'], ['有理停机门', 'RATIONAL HALTING GATE'], ['素数旋子词', 'PRIME ROTOR WORDS'], ['中央凹记忆树', 'FOVEATED MEMORY TREE'], ['二重覆盖双头', 'DOUBLE-COVER HEADS']],
    [['离群通道 vs RMSNorm', 'OUTLIERS VS RMSNORM'], ['注意力汇 vs 停机', 'ATTENTION SINK VS HALTING'], ['词序 vs RoPE', 'WORD ORDER VS ROPE'], ['KV-Cache vs 摘要树', 'KV-CACHE VS SUMMARY TREE'], ['注意力头 · u64 推理', 'HEADS · U64 INFERENCE']]
  ];
  const LENS_NAME = [['旋子几何', 'ROTOR GEOMETRY'], ['工程读法', 'ENGINEERING']];
  function keyQuantity(m) {
    if (m.kind === 0) return '‖q‖²' + NB_SP + '=' + NB_SP + '1';
    if (m.kind === 1) return 'α<sub>self</sub>' + NB_SP + rel(!!m.exact, m.exact ? fstr(m.exact.alphaSelf) : fmt(m.alphaSelf, 3));
    if (m.kind === 2) return L('换序差 ', 'SWAP ') + fmtDeg(m.orderGap);
    if (m.kind === 3) return group(m.active) + L(' 条', ' ENTRIES');
    return '5' + NB_SP + (m.fermion < HEAD_VALUE - 1e-9 ? '−' : '+') + NB_SP + fmtNum(Math.abs(m.fermion - HEAD_VALUE)) + NB_SP + '=' + NB_SP + fmtNum(m.fermion);
  }
  function subline(m) {
    if (m.kind === 0) {
      const e = m.exact, wr = wRel(m);
      // Where the Cayley point sits, from the live w: inside the (w + 1)² < 1/8 throat, northern hemisphere, equator, or south outside the throat.
      const where = m.wPlus1Sq < FOLD ? ['凯莱点停在 −1 旁', 'the Cayley point sits next to −1']
        : m.w >= 0.75 ? ['凯莱点在北半球 w ' + wr + '（靠近 +1）', 'the Cayley point lies at w ' + wr + ' (near +1)']
        : m.w > 0 ? ['凯莱点在北半球 w ' + wr, 'the Cayley point lies in the northern hemisphere at w ' + wr]
        : m.w === 0 ? ['凯莱点落在赤道 w = 0', 'the Cayley point lies on the equator w = 0']
        : ['凯莱点进入南半球 w ' + wr + '（尚未入 1/8 喉邻域）', 'the Cayley point reaches w ' + wr + ' (outside the 1/8 throat)'];
      const w1 = (e ? '= ' + fstr(e.wPlus1Sq) : rel(false, sci(m.wPlus1Sq))) + (m.wPlus1Sq < FOLD ? ' &lt; 1/8' : ' ≥ 1/8');
      return L('|u| ' + ampRel(m.amp) + '：' + where[0] + '，(w + 1)² ' + w1 + '；平直模方 ‖u‖² ' + flatSqRel(m) + '。',
        '|u| ' + ampRel(m.amp) + ': ' + where[1] + ', (w + 1)² ' + w1 + '; the squared flat norm ‖u‖² ' + (e ? 'is ' + flatSqValue(m) : flatSqRel(m)) + '.');
    }
    if (m.kind === 1)
      return m.halted
        ? L('所有键都在品红带里：门全为 0，权重全部留给词元自己，这一层什么也不做。', 'Every key lies in the magenta band: all gates are 0, the whole weight stays with the token itself and the layer does nothing.')
        : L('ψ = ' + fmtDeg(m.psi) + '：七个邻居的门 ĝ = ' + fmt(m.gateN[0], 3) + '，BOS 与 Irr 的门仍是 0。', 'ψ = ' + fmtDeg(m.psi) + ': the seven neighbours have gate ĝ = ' + fmt(m.gateN[0], 3) + ', BOS and Irr still have gate 0.');
    if (m.kind === 2)
      return m.orderGap < 1e-6
        ? L(fmtNum(m.t) + ' 个词元：正序与倒序同帧（转角差 0°）；平面编码亦同点。', fmtNum(m.t) + (Math.abs(m.t - 1) < 1e-9 ? ' token' : ' tokens') + ': the word and its reversal share the same frame (0° gap); the planar code also coincides.')
        : L(fmtNum(m.t) + ' 个词元：正序与倒序的帧停在不同的点；平面编码两序同点。', fmtNum(m.t) + ' tokens: the word and its reversal leave the frame at different points; the planar code ends at one point.');
    if (m.kind === 3)
      return m.sameSummary
        ? L('焦点 ' + focusText(m) + '：d<sub>F</sub>²(100, 99) ' + d2Text(m) + ' &lt; 1/8，两个词元折进同一个摘要。', 'Focus ' + focusText(m) + ': d<sub>F</sub>²(100, 99) ' + d2Text(m) + ' &lt; 1/8, both tokens fold into one summary.')
        : L('焦点 ' + focusText(m) + '：d<sub>F</sub>²(100, 99) ' + d2Text(m) + '，词元 99 与 100 各自分辨。', 'Focus ' + focusText(m) + ': d<sub>F</sub>²(100, 99) ' + d2Text(m) + ', the tokens 99 and 100 are resolved.');
    return L('φ = ' + fmtDeg(m.phi) + '：提升读 ' + fmtSigned(m.lift[0], 2) + '，费米头 ' + headSum(m.lift[0]) + '，玻色头 ' + headSum(m.base[0]) + '。', 'φ = ' + fmtDeg(m.phi) + ': the lift reads ' + fmtSigned(m.lift[0], 2) + ', fermion head ' + headSum(m.lift[0]) + ', boson head ' + headSum(m.base[0]) + '.');
  }
  const d2Text = (m) => (m.d2Exact ? '= ' + fstr(m.d2Exact) : rel(false, sci(m.d2)));
  function legendItems(m) {
    const k = m.kind, eng = S.lens === 1;
    const items = [['vi', eng ? L('隐状态球', 'hidden-state sphere') : L('单位球 · S³ 切片', 'unit ball · slice of S³')]];
    if (k === 0) items.push(['cy', L('凯莱点 ‖q‖² = 1', 'Cayley point ‖q‖² = 1')], ['mg', eng ? L('离群通道 · RMSNorm', 'outlier · RMSNorm') : L('平直的 u · RMSNorm', 'flat u · RMSNorm')]);
    if (k === 1) items.push(['cy', L('门开 · TFT 权重', 'open gate · TFT weight')], ['mg', L('κ ≤ 1/8 · Softmax', 'κ ≤ 1/8 · Softmax')]);
    if (k === 2) items.push(['mg', L('换序差', 'order gap')], ['cy', eng ? 'RoPE' : L('平面编码', 'planar code')]);
    if (k === 3) items.push(['cy', eng ? L('保留的 KV', 'kept KV entries') : L('分辨出的词元', 'resolved tokens')], ['sg', L('焦点与对径点', 'focus and antipode')]);
    if (k === 4) items.push(['cy', L('提升 &gt; 0 · +5', 'lift &gt; 0 · +5')], ['mg', L('提升 &lt; 0 · −5', 'lift &lt; 0 · −5')]);
    if (k === 2 || k === 3) items[0] = ['vi', k === 2 ? (eng ? L('位置帧', 'position frames') : L('帧：正序 / 倒序', 'frames: word / reversal')) : L('折叠的摘要', 'folded summaries')];
    return items;
  }
  const yes = (b) => (b ? L('是', 'yes') : L('否', 'no'));
  const READOUTS = [
    (m) => {
      const e = m.exact;
      return [
        [L('凯莱点的模方 ‖q‖²', 'Squared norm ‖q‖² of the Cayley point'), e ? '1' : fmt(m.normSq, 12), e ? ' · (1 − a²)² + (2a)² = (1 + a²)²' : ''],
        [L('离群幅度 |u| · 平直模方 ‖u‖²', 'Outlier |u| · squared flat norm ‖u‖²'), roExactOrApprox(ampExact(m.amp), ampValue(m.amp)) + ' · ' + roExactOrApprox(flatSqExact(m), flatSqValue(m)), 'm'],
        [L('(w + 1)/2 = κ = 1/(1 + |u|²)', '(w + 1)/2 = κ = 1/(1 + |u|²)'), e ? fstr(e.kappa) : rel(false, sci(m.kappa)), 'c'],
        [L('(w + 1)² 与 1/8', '(w + 1)² against 1/8'), (e ? fstr(e.wPlus1Sq) + ' ' : '') + rel(false, sci(m.wPlus1Sq)) + (m.wPlus1Sq < FOLD ? ' &lt; 1/8' : ' ≥ 1/8'), 'c'],
        [L('到 −1 的测地余量 2·atan(1/|u|)', 'Geodesic margin to −1, 2·atan(1/|u|)'), rel(false, sci(m.geodesic, 3) + ' rad') + ' · ' + fmt(m.geodesic / DEG, 4) + '°', 'v'],
        [L('RMSNorm：统计量 rms(u) · 输出模长', 'RMSNorm: statistic rms(u) · output norm'), rel(false, fmt(m.rms, 2)) + ' · √3 ≈ ' + fmt(m.rmsOut, 4), 'm'],
        [L('BigInt：CᵀC = N²I · 12 层保范', 'BigInt: CᵀC = N²I · 12 layers keep the norm'), e ? yes(e.orth) + ' · ' + yes(e.iterOk) : L('|u| 取整数时核对', 'checked at integer |u|'), 'v']
      ];
    },
    (m) => {
      const e = m.exact;
      return [
        [L('自身的权重 α<sub>self</sub> = 1/(1 + Σĝ)', 'Weight of the token itself α<sub>self</sub> = 1/(1 + Σĝ)'), e ? fstr(e.alphaSelf) : fmt(m.alphaSelf, 5), e ? ' · ' + L('邻居合计 ', 'neighbours ') + fstr(e.offTotal) : ' · ' + L('邻居合计 ', 'neighbours ') + fmt(m.offTotal, 5)],
        [L('邻居 κ = cos²ψ · 门 ĝ', 'Neighbours κ = cos²ψ · gate ĝ'), (e ? fstr(e.kappa) + ' · ' + fstr(e.gate) : fmt(m.kappaN[0], 4) + ' · ' + fmt(m.gateN[0], 4)), 'c'],
        [L('BOS · Irr：κ = Tr(ρP) · 门', 'BOS · Irr: κ = Tr(ρP) · gate'), fstr(m.bornBos) + ', ' + fstr(m.bornIrr) + ' · ' + fstr(m.gateBosExact) + ', ' + fstr(m.gateIrrExact), 'c'],
        [L('权重合计（含自身）', 'Total weight (with the token itself)'), e ? '1' : rel(false, fmt(m.total, 6)), ''],
        [L('Softmax（只在上下文上归一）：合计 · BOS 与 Irr', 'Softmax over the context: total · BOS and Irr'), rel(false, fmt(m.softTotal, 4)) + ' · ' + fmt(m.soft[NB], 4) + ', ' + fmt(m.soft[NB + 1], 4), 'm'],
        [L('行纯度 Σα² ≥ 1/8', 'Row purity Σα² ≥ 1/8'), e ? fstr(e.purity) : fmt(m.purity, 4), 'v'],
        [L('Softmax 带自身时漏给 BOS + Irr', 'Softmax with the token itself leaks to BOS + Irr'), rel(false, sci(m.leak)) + ' &gt; 0', 'm']
      ];
    },
    (m) => [
      [L('两词句的 z：[A, B] · [B, A]', 'z of the two-token sentence: [A, B] · [B, A]'), istr(m.zAB > 0n ? '+' + m.zAB : m.zAB) + ' · ' + istr(m.zBA), ' · A·B = (1, 1, 1, 1), B·A = (1, 1, 1, −1)'],
      [L('‖A·B‖² · ‖B·A‖² · ‖P₅‖² · κ(P₅)', '‖A·B‖² · ‖B·A‖² · ‖P₅‖² · κ(P₅)'), istr(m.nAB) + ' · ' + istr(m.nBA) + ' · ' + m.p5.n2 + ' · ' + fstr(m.p5.kappa), 'v'],
      [L('整数帧 F<sub>t</sub> · ‖F<sub>t</sub>‖²', 'Integer frame F<sub>t</sub> · ‖F<sub>t</sub>‖²'), m.whole ? '(' + m.exactFwd.map(istr).join(', ') + ') · ' + group(m.normSq) : L('词元进行中', 'token entering'), 'v'],
      [L('正序 vs 倒序：帧的转角差', 'Word vs reversal: turn between the frames'), fmtDeg(m.orderGap) + ' · ' + L('指针 ', 'pointer ') + fmtDeg(m.pointerGap), 'm'],
      [L('平面编码（RoPE）的差', 'Gap of the planar code (RoPE)'), fmtDeg(m.planarGap), 'c'],
      [L('BigInt：Ad 同态 · 三角和乐 S, D', 'BigInt: Ad homomorphism · triangle S, D'), yes(m.adOk) + ' · S = ' + fmt(m.holonomy.forward.S, 0) + ', D = ' + fmt(m.holonomy.forward.D, 0) + ' / ' + fmt(m.holonomy.reversed.D, 0) + ' · ' + sci(Math.max(m.holonomy.forward.gap, m.holonomy.reversed.gap)), '']
    ],
    (m) => [
      [L('中央凹树的活动条目', 'Active entries of the foveated tree'), group(m.active), ' · ' + L('KV-Cache ', 'KV-Cache ') + group(BigInt(2) ** BigInt(m.n))],
      [L('N = 2ⁿ · 代数 G = ⌈n/6⌉ · 参考 64·G', 'N = 2ⁿ · generations G = ⌈n/6⌉ · ref 64·G'), pow2(m.n) + ' · ' + m.G + ' · ' + 64 * m.G, 'v'],
      [L('d<sub>F</sub>²(100, 99) 相对焦点', 'd<sub>F</sub>²(100, 99) from the focus'), (m.d2Exact ? fstr(m.d2Exact) + ' ' : '') + rel(false, sci(m.d2)) + (m.folded ? ' &lt; 1/8' : ' ≥ 1/8'), 'c'],
      [L('词元 99、100', 'Tokens 99, 100'), m.sameSummary ? L('折进同一个第 ' + m.node99.g + ' 代摘要', 'folded into one summary of generation ' + m.node99.g) : L('分辨', 'resolved'), m.sameSummary ? 'v' : 'c'],
      [m.whole ? L('焦点词元 ' + m.focusToken + ' 的 KleinAddr64 地址 · 行走', 'KleinAddr64 address of focus token ' + m.focusToken + ' · walk') : L('含焦点词元 ⌊t<sub>f</sub>⌋ = ' + m.focusToken + ' 的 KleinAddr64 地址 · 行走', 'KleinAddr64 address of token ⌊t<sub>f</sub>⌋ = ' + m.focusToken + ' · walk'), m.digits.join('.') + ' · ' + (m.walked === BigInt(m.focusToken) ? L('回到 ', 'reaches ') + m.focusToken : L('不符', 'mismatch')), 'v'],
      [L('同预算平直窗口：' + group(m.chunkBudget) + ' 条原样覆盖', 'Flat window on the same ' + group(m.chunkBudget) + '-entry budget'),
        group(m.flatCovered) + '/' + pow2(m.n) + ' ' + rel(m.n <= 20, m.n <= 20 ? fstr(frac(BigInt(m.flatCovered), 1n << BigInt(m.n))) + ' (' + fmt(m.coverage, 4) + ')' : sci(m.coverage))
          + L('；树：全部 2' + sup(m.n) + ' 个词元皆被覆盖（原样或摘要）', '; tree: all 2' + sup(m.n) + ' tokens covered (raw or summary)'), 'm']
    ],
    (m) => [
      [L('转角 φ · 提升 e<sup>iφ/2</sup> · 基点 e<sup>iφ</sup>（实部）', 'Turn φ · lift e<sup>iφ/2</sup> · base e<sup>iφ</sup> (real parts)'), fmtDeg(m.phi) + ' · ' + fmtSigned(m.lift[0], 3) + ' · ' + fmtSigned(m.base[0], 3), ' · |(e<sup>iφ/2</sup>)² − e<sup>iφ</sup>| = ' + sci(m.liftSqGap)],
      [L('玻色头（读基点）', 'Boson head (reads the base)'), headSum(m.base[0]), 'c'],
      [L('费米头（读提升）', 'Fermion head (reads the lift)'), headSum(m.lift[0]), m.lift[0] < -1e-9 ? 'm' : 'c'],
      [L('纯度下限：八个槽完全共振 8·(1/8)²', 'Purity floor: eight slots in full resonance 8·(1/8)²'), fstr(m.purityFloor) + ' · CAR ' + (m.car.worst === 0 ? L('逐项相符', 'exact') : sci(m.car.worst)), 'v'],
      [L('float32：(10⁸ + 1) − 10⁸ · (10⁸ − 10⁸) + 1；u64', 'float32: (10⁸ + 1) − 10⁸ · (10⁸ − 10⁸) + 1; u64'), m.f32.leftFirst + ' · ' + m.f32.cancelFirst + ' ; ' + m.f32.intLeft + ' · ' + m.f32.intCancel, 'm'],
      [L('Spinor64 帧 F₁₂ 两种括号 · float32 帧差', 'Spinor64 frame F₁₂ in both bracketings · float32 gap'), (m.lanes != null ? u64hex(m.lanes) : '—') + ' · ' + yes(m.bracketSame) + ' · ' + sci(m.f32gap), 'v'],
      [L('KleinAddr64（焦点 t<sub>f</sub>）· 整除读回上一帧', 'KleinAddr64 (focus t<sub>f</sub>) · exact division back'), u64hex(m.klein) + ' · ' + yes(m.divOk), '']
    ]
  ];
  function readouts(m) {
    const rows = READOUTS[m.kind](m);
    const [kl, kv, ks] = rows[0];
    setHTML('roKeyLabel', kl);
    setHTML('roKey', kv);
    setHTML('roKeySub', ks || '');
    for (let i = 1; i <= 6; i++) {
      const row = $('roRow' + i), r = rows[i];
      row.hidden = !r;
      if (!r) continue;
      row.className = 'wide' + (r[2] ? ' ' + r[2] : '');
      setHTML('roLabel' + i, r[0]);
      setHTML('roVal' + i, r[1]);
    }
  }
  const RAIL = [
    (m) => '|u| ' + ampRailRel(m.amp),
    (m) => 'ψ ' + fmt(m.psi, 0) + '°',
    (m) => 't ' + fmt(m.t, 1),
    (m) => 't<sub>f</sub> ' + fmtFocus(m.tfMilli),
    (m) => 'φ ' + fmt(m.phi, 0) + '°'
  ];
  const FORMULA = [
    'q = ((1 − |u|²), 2u)/(1 + |u|²) · ‖q‖² = 1',
    'ĝ = max(0, (8κ − 1)/7) · α<sub>self</sub> = 1/(1 + Σĝ)',
    'F<sub>t</sub> = F<sub>t−1</sub>·P<sub>t</sub> · A·B − B·A = 2 x<sub>A</sub> × x<sub>B</sub>',
    'd<sub>F</sub>²(x, y) = (x − y)²/((1 + x²)(1 + y²)) · fold &lt; 1/8',
    L('玻色 5 + 5 Re e<sup>iφ</sup> · 费米 5 + 5 Re e<sup>iφ/2</sup>', 'boson 5 + 5 Re e<sup>iφ</sup> · fermion 5 + 5 Re e<sup>iφ/2</sup>')
  ];
  let lastLedger = null;
  function render() {
    const m = ledger();
    lastLedger = m;
    setHTML('hudBig', `${L(...SCENE[S.lens][S.kind])} · ${keyQuantity(m)}`);
    setHTML('hudSub', subline(m));
    setHTML('legend', legendItems(m).map(([c, s]) => `<span><i class="sw ${c}"></i>${s}</span>`).join(''));
    TRV.hudFit();
    draw(m);
    strip(m);
    readouts(m);
    setHTML('roNote', L('箭头、珠子与路径都在球里的真实坐标上；地面、立柱高度与摘要弧的半径是示意。精确值用整数与分数算出；“≈”后面是舍入值。', 'Arrows, beads and paths sit at their true coordinates on the ball; the floor, the heights of the posts and the radii of the summary arcs are schematic. Exact values are computed with integers and fractions; a value after ≈ is rounded.'));
    setHTML('scenePill', `KF <strong>${L(...LENS_NAME[S.lens])}</strong>`);
    setHTML('keyPill', RAIL[S.kind](m).replace(' ', ' <strong>') + '</strong>');
    setHTML('tau', RAIL[S.kind](m));
    setText('hint', L('拖琥珀手柄推动本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle · drag empty space to orbit · Space plays'));
    setHTML('formula', S.kind === 4 ? L('玻色 5 + 5 Re e<sup>iφ</sup> · 费米 5 + 5 Re e<sup>iφ/2</sup>', 'boson 5 + 5 Re e<sup>iφ</sup> · fermion 5 + 5 Re e<sup>iφ/2</sup>') : FORMULA[S.kind]);
    $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 1));
  }
  const paint = kit.painter(render, [stage, $('plot')]);

  /* ---------- the rail: one quantity per card, τ ∈ [0, 1] ---------- */
  const playBtn = $('playBtn');
  const clock = kit.clock({
    max: 1,
    rate: 0.125,
    step: 0.01,
    loop: true,
    t: 1,
    range: $('now'),
    label: $('tau'),
    play: $('play'),
    speeds: $('speedChips'),
    format: () => (lastLedger ? RAIL[lastLedger.kind](lastLedger) : ''),
    onChange: (t, c) => {
      S.tau = t;
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      paint();
    }
  });
  playBtn.addEventListener('click', () => { stopBootPlay(); clock.toggle(); });
  for (const id of ['rew', 'rewindBtn']) $(id).addEventListener('click', () => { stopBootPlay(); clock.pause(); clock.set(0); });

  /* a page-local start for a card that plays inside a book: play once the stage is half in view, pause when it leaves,
     and let go for good as soon as the reader touches anything */
  let bootIO = null;
  function bootAutoplay() {
    if (PARK || !window.IntersectionObserver) return;
    let started = false;
    bootIO = new IntersectionObserver((entries) => {
      const seen = entries[entries.length - 1].intersectionRatio >= 0.5;
      if (seen && !started) { started = true; clock.play(); } else if (!seen && clock.playing) clock.pause();
    }, { threshold: [0, 0.5, 1] });
    bootIO.observe(stage);
  }
  function stopBootPlay() { if (bootIO) { bootIO.disconnect(); bootIO = null; } }
  $('play').addEventListener('click', stopBootPlay, true);
  $('now').addEventListener('input', stopBootPlay, true);
  document.addEventListener('keydown', (ev) => { if ([' ', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) stopBootPlay(); }, true);

  /* ---------- controls ---------- */
  let growth = null, loading = true;
  /** After a card is picked its paths, posts and bars grow in (kit.tween), so the change is seen happening. */
  function startGrow(ms) {
    if (growth) growth.cancel();
    S.grow = 0;
    const token = {};
    growth = token;
    token.cancel = () => { if (token.run) token.run.cancel(); S.grow = 1; };
    token.run = kit.tween(ms, (e) => { S.grow = e; paint(); }, () => { if (growth === token) growth = null; S.grow = 1; paint(); });
  }
  /** The reader takes over: the clock pauses and no card is marked. */
  function leave(keepGrow = false) {
    stopBootPlay();
    if (!keepGrow && growth) { growth.cancel(); growth = null; }
    cards.mark(null);
    clock.pause();
  }
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    S.cam = cameras[v] ? v : 'oblique';
    sc.view(cameras[S.cam], TRV.still ? 0 : 600);
    paint();
  });
  $('lensToggleBtn').addEventListener('click', () => { S.lens = S.lens ? 0 : 1; paint(); });
  /** A slider that belongs to one card switches to that card first (as a reader would expect). */
  function own(kind) {
    const switched = S.kind !== kind;
    if (switched) cards.pick(cardsData[kind].id);
    leave(switched);
  }
  const amp = kit.field($('amp'), { fmt: (i) => String(AMPS[Math.round(i)]), onInput: (i) => { own(0); S.ampIdx = Math.round(i); clock.set(1); paint(); } });
  const seqLog = kit.field($('seqLog'), { fmt: (n) => pow2(Math.round(n)), onInput: (n) => { own(3); S.seqLog = Math.round(n); syncFocusRange(); paint(); } });
  const focus = kit.field($('focus'), { fmt: (t) => String(Math.round(t)), onInput: (t) => { own(3); S.focusT = Math.min(Math.round(t), focusMax()); syncFocusRange(); clock.set(1); paint(); } });
  /** The last token index of card 4: N − 1 for N = 2ⁿ, at most 255 (the range of the focus slider). */
  function focusMax() { return Math.min(255, 2 ** S.seqLog - 1); }
  /** Keep the focus slider, its output and S.focusT inside 0 … N − 1: n = 7 gives max 127, n ≥ 8 gives 255. */
  function syncFocusRange() {
    const maxT = focusMax(), el = $('focus');
    el.max = String(maxT);
    if (S.focusT > maxT) S.focusT = maxT;
    focus.set(S.focusT);
  }
  syncFocusRange();

  /* ---------- the amber handle: drag the quantity of the card, or arrow keys ---------- */
  /** The sample whose screen projection is nearest to the pointer: [index, distance²]. */
  function nearestSample(pts, ev) {
    const r = stage.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
    let best = 0, bd = Infinity;
    pts.forEach((p, i) => { const q = sc.p(p), d = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (d < bd) { bd = d; best = i; } });
    return [best, bd];
  }
  let drag = null;
  handle.onpointerdown = (e) => {
    if (e.button > 0 || TRV.still) return;
    e.preventDefault();
    leave();
    handle.setPointerCapture(e.pointerId);
    handle.classList.add('dragging');
    drag = { kind: S.kind, tf0: lastLedger && lastLedger.kind === 3 ? lastLedger.tf : 0, phi0: S.tau * 720, a0: null };
    if (S.kind === 4) {
      const r = stage.getBoundingClientRect(), c = sc.p([0, 0, 0]);
      drag.a0 = Math.atan2(-(e.clientY - r.top - c[1]), e.clientX - r.left - c[0]);
    }
  };
  handle.onpointermove = (e) => {
    if (!drag) return;
    const k = drag.kind;
    if (k === 0) {
      const ths = curve(358, (f) => (0.5 + 179 * f) * DEG), [i] = nearestSample(ths.map((th) => polar(th, [1, 0, 0])), e);
      const a = Math.tan(ths[i] / 2), A = AMPS[S.ampIdx];
      clock.set(clamp((Math.log10(Math.max(a, 0.1)) + 1) / (Math.log10(A) + 1), 0, 1));
    } else if (k === 1) {
      const ps = curve(180, (f) => 90 * f * DEG), [i] = nearestSample(ps.map((p) => nbPoint(p, 0)), e);
      clock.set(clamp(1 - ps[i] / DEG / 90, 0, 1));
    } else if (k === 2) {
      const ts = curve(WL * 8, (f) => WL * f), [i] = nearestSample(ts.map((t) => adN(framePrefix(WORD_Q, t), E3)), e);
      clock.set(ts[i] / WL);
    } else if (k === 3) {
      const as = curve(358, (f) => (-179 + 358 * f) * DEG), [i] = nearestSample(as.map((a) => [Math.sin(a), 0, Math.cos(a)]), e);
      const t = clamp(Math.round(drag.tf0 + Math.tan(as[i] / 2)), 0, focusMax());
      if (t !== S.focusT) { S.focusT = t; focus.set(t); }
      clock.set(1);
      paint();
    } else {
      const r = stage.getBoundingClientRect(), c = sc.p([0, 0, 0]);
      const a = Math.atan2(-(e.clientY - r.top - c[1]), e.clientX - r.left - c[0]);
      let d = a - drag.a0;
      while (d > Math.PI) d -= TAU;
      while (d < -Math.PI) d += TAU;
      // the screen angle turns the other way when the camera looks from below; follow the projected tip instead
      const tip = sc.p([Math.cos(drag.phi0 * DEG), Math.sin(drag.phi0 * DEG), 0]), tip2 = sc.p([Math.cos(drag.phi0 * DEG + 0.01), Math.sin(drag.phi0 * DEG + 0.01), 0]);
      const sign = Math.sign((tip[0] - c[0]) * -(tip2[1] - c[1]) - -(tip[1] - c[1]) * (tip2[0] - c[0])) || 1;
      drag.phi0 = clamp(drag.phi0 + (sign * d) / DEG, 0, 720);
      drag.a0 = a;
      clock.set(drag.phi0 / 720);
    }
  };
  const endDrag = (e) => { if (handle.hasPointerCapture(e.pointerId)) handle.releasePointerCapture(e.pointerId); };
  handle.onpointerup = endDrag;
  handle.onpointercancel = endDrag;
  handle.onlostpointercapture = () => { drag = null; handle.classList.remove('dragging'); };
  handle.onkeydown = (e) => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    leave();
    const unitStep = S.kind === 2 ? 1 / WL : 0.01, stepT = e.shiftKey ? unitStep * 10 : unitStep;
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : S.tau + (e.key === 'ArrowUp' || e.key === 'ArrowRight' ? stepT : -stepT);
    clock.set(clamp(next, 0, 1));
  };

  /* ---------- experiment cards ---------- */
  const NOTES = {
    'cayley-outlier-immunity-vs-layernorm': ['离群幅度从 0.1 升到 1000：品红的平直点冲出底板，凯莱点沿青色经线滑向对径点 −1，始终在球面上。', 'The outlier grows from 0.1 to 1000: the magenta flat point runs off the plate while the Cayley point slides along the cyan meridian toward the antipode −1 and never leaves the sphere.'],
    'halting-rational-attention-vs-sink': ['七个邻居从赤道收向查询：在 κ ≤ 1/8 的品红带里门精确为 0；地面上青色是 TFT 权重，品红是 Softmax。', 'The seven neighbours close in on the query from the equator: inside the magenta band, where κ ≤ 1/8, the gate is exactly 0; on the floor cyan is the TFT weight and magenta the Softmax weight.'],
    'nonabelian-prime-rotor-word-order': ['逐个词元相乘：正序的紫色路径在尾端生长，倒序的整条路径被新词元从左边转动；平面编码只有一条青色路径。', 'One token at a time: the violet path of the word grows at its end, the whole path of the reversal is turned from the left by each new token; the planar code has a single cyan path.'],
    'foveated-kv-tree-vs-quadratic-cache': ['焦点从 0 移到 99：词元沿大圆滑动，远处的块折成紫色摘要挤向对径点，词元 99 与 100 从折叠中展开。', 'The focus moves from 0 to 99: the tokens slide along the great circle, far blocks fold into violet summaries crowding the antipode, and the tokens 99 and 100 unfold.'],
    'boson-fermion-heads-and-u64-determinism': ['转一整圈时提升走到南极、读 −1：费米头的第二份变成品红的 −5，合计 0；玻色头读回 +5，合计 10。', 'After one full turn the lift reaches the south pole and reads −1: the second copy of the fermion head becomes a magenta −5 and the sum is 0; the boson head reads +5 again and the sum is 10.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'cayley-outlier-immunity-vs-layernorm': ['离群值把凯莱点推到对径点旁，它仍在球面上。', 'The outlier pushes the Cayley point next to the antipode; it stays on the sphere.'],
    'halting-rational-attention-vs-sink': ['失配的键门为 0；七邻共振时自身留 1/8。', 'Mismatched keys get gate 0; with seven neighbours in resonance the token keeps 1/8.'],
    'nonabelian-prime-rotor-word-order': ['同样的词元换个次序，帧停在不同的点。', 'The same tokens in the other order leave the frame at a different point.'],
    'foveated-kv-tree-vs-quadratic-cache': ['远处的块折进对径点；焦点移到 99 时 99 与 100 分开。', 'Far blocks fold into the antipode; at focus 99 the tokens 99 and 100 come apart.'],
    'boson-fermion-heads-and-u64-determinism': ['转一整圈：费米头 5 − 5 = 0，玻色头 5 + 5 = 10。', 'One full turn: the fermion head gives 5 − 5 = 0, the boson head 5 + 5 = 10.']
  };
  function applyPreset(id) {
    const p = presets[id];
    stopBootPlay();
    clock.pause();
    Object.assign(S, { kind: cardsData.indexOf(p), cam: p.cam });
    camChips.set(p.cam, true);
    sc.view(cameras[p.cam], loading || TRV.still ? 0 : 600);
    // a card that does not play, a still and a freshly opened full page all park on the declared frame
    if (PARK || !p.play || (loading && !TRV.embed)) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (!loading && !PARK) startGrow(700);
    else if (growth) { growth.cancel(); growth = null; }
    if (p.play && !PARK && (!loading || TRV.embed)) {
      if (loading) bootAutoplay();
      else clock.play();
    }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets,
    notes: TRV.figure ? { ...NOTES, ...FIGURE_NOTES } : NOTES,
    noteEl: $('presetNote'),
    tour: $('tour'),
    onPick: applyPreset,
    idle: ['自由探索：拖琥珀手柄推动本卡的量，改离群幅度、序列长度与查询焦点，换透镜或视角。随时可以再选一张卡。', 'Free play: drag the amber handle to move the quantity of the card, change the outlier amplitude, the sequence length and the query focus, switch the lens or the view. Pick a card again at any time.']
  });
  // the tour bar's card title carries the id #tourStep
  const tourBody = $('tourBody');
  const markStep = () => { const b = tourBody.querySelector('b'); if (b && b.id !== 'tourStep') b.id = 'tourStep'; };
  if (window.MutationObserver) new MutationObserver(markStep).observe(tourBody, { childList: true });
  // the drawer carries every evidence box of the panel as well
  const drawerEvidence = $('drawerEvidence');
  if (drawerEvidence && !drawerEvidence.children.length) document.querySelectorAll('#basis > .lean').forEach((b) => drawerEvidence.appendChild(b.cloneNode(true)));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe, cover, start ---------- */
  const calc = Object.freeze({ cayley, kappaC, cayleyExact, kappa4, gate, gateExact, bornTrace, qmul, adN, adB, framePrefix, wordLists, planarTotal, turnBetween, holonomy, dF2, dF2Exact, foveate, address, walk, spinor64, u64hex });
  window.KLEIN_FORMER_DEBUG = Object.freeze({
    calc,
    presets: cardsData.map((p) => ({ ...p })),
    constants: Object.freeze({ AMPS, V_ITER, Q_QUERY, K_BOS, K_IRR, NB, NB_AZ, BETA_SM, ROTORS, WORD, FOLD, HEAD_VALUE, JET, F32, CAR, PARK }),
    words: WORDS,
    get state() {
      return { ...S, ...ledger(), preset: cards.current, play: clock.playing, blending: S.grow < 1, camera: { ...sc.cam }, t: S.tau, playing: clock.playing };
    }
  });
  window.TRV_THUMB = () => paint.now();
  cards.pick(cards.initial(cardsData[0].id));
  loading = false;
  paint.now();
})();
