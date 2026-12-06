/* Film · The Folded Octarcon and Its World Operator · 折叠八分弧元与世界算符
   (book quantum-geometry: §30.13 the Cayley–Klein folded-resolution space F64, §39.12 the foveal spinor connection and
   the rational Bell–Tsirelson ladder, §39.13 the 8 × 8 world operator). Scenes for theme/film/engine.js.

   What each scene shows, and where it rests:
     fold         flat space: norm loss r², the squared lever gap Δ² = δ²r² for δ = 1/2 at r = 1, 4, 16 (1/4, 4, 64) and the f64 grid
                  ((1e20 + 1) − 1e20 = 0, ULP(1e20) = 2^14), computed here. The Cayley fold
                  Φ(u) = ((1 − r²)/(1 + r²), 2u/(1 + r²)) is drawn one dimension down, ℚ² → S² (a sketch: argued); the
                  projective circle closes at [p : 0] ↦ (−1, 0) with κ = 0 and spread 1, no division by zero
                  ..... OmegaCircleClosure.cayley_antipodal_closure (LEAN). d_F² ≤ 1; the far pair (16,0,0), (1000,0,0)
                  at 968256/257000257 < 1/8, both in bin (7,0,0,0); r = 8 and r = 1/8 landing on (−63/65, 16/65) and
                  (+63/65, 16/65) in shared bin (7,1,0,0) (bins: the coordinatewise 1/8 throat/octant quantizer, not the
                  64-slot KleinAddr64 radix); the chord of r = 1/2, 2 at 9/25 (computed). The waist
                  κ(t) = 1/(1 + t²) has the jet ⟨1/2, −1/2, 1/4⟩ at t = 1 ..... OmegaJetCalculus.kappa_jet_one (LEAN); the
                  octant corners, as the spinors 1, 1 + i, 1 + j, have Gram determinant 1/4
                  ..... OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter (LEAN). F64 itself is a MODEL.
     spinor       p ⊖ a = conj(a)·p on a = (1,2,0,0), p = (1,0,3,0), t∞ = (0,1,2,−1): (5,0,0,0), (1,−2,3,−6), (2,1,0,−5),
                  norms 50 = 5·10 and 30 = 5·6, κ = 3/5 before and after. The binary star (1000,0,0), (1001,0,0), as
                  spinors a = (1,1000,0,0), b = (1,1001,0,0): the shift conj(a)·b = (1001001,1,0,0) keeps κ, so d_F² stays
                  1/1002003002002; only the separate chart translation u ↦ u − u_a, (1000,0,0), (1001,0,0) ↦ (0,0,0),
                  (1,0,0), gives d_F² = 1/2 (computed). Pell rungs (3,4,5), (20,21,29),
                  (119,120,169), (696,697,985): ⟨C⟩ = 2(a + b)/c and ⟨C⟩² = 8 − 4/c² (computed); (2√2)² = 8
                  ..... OmegaQuadraticAndSchur.sqrt_two_bell (LEAN); the largest CHSH value over two-qubit states is 2√2
                  ..... TsirelsonTightness.bell_chsh_state_expectation_is_greatest (LEAN). Apart from that ceiling: the
                  pinched score of the (3,4,5) rotor ⟨C⟩_η = (7/5)(2 − η), crossing 2 at η_c = 4/7 (MODEL: argued; its
                  arithmetic computed; no cited theorem states it).
     omega        Ω(ψ, η) with diagonal ψi²/N² and off-diagonal (1 − η)ψiψj/N², 64 = 8 + 56, the uniform seed (MODEL:
                  argued). Damping the bridges by 1 − η for 0 < η < 1 is a model interpolation, not a projection (the
                  map applied twice damps by (1 − η)², computed). Among 0 ≤ η ≤ 1, only η = 0 (identity) and the complete
                  record reading η = 1 (pinching onto the diagonal blocks) are idempotent; at η = 1 it is an orthogonal
                  projection, with Hilbert–Schmidt Pythagoras
                  ..... UnreadStateOrthogonalProjection.unread_state_orthogonal_projection (LEAN); on the uniform seed the
                  purity 1/8 + 7/8(1 − η)² at η = 0, 1/3, 4/7, 1 (1, 37/72, 2/7, 1/8) and the circle (1 − η)² + η(2 − η) = 1
                  are a model calculation (MODEL; arithmetic computed).
     horizon      UV/IR in the Euclidean fold: d_F²(k, 0) + d_F²(k, ∞) = 1, k ↦ k/|k|² swaps 16/17 and 1/17, |k| = 3
                  gives 1/10 < 1/8 (computed); the Minkowski inversion law q(Ix − Iy) = q(x − y)/(q(x) q(y)) for
                  q(x) ≠ 0, q(y) ≠ 0, I(x) = x/q(x), q the Minkowski square
                  ..... ConformalGroupSO24In4D.conformalInv_diff_normSq (LEAN). The Walsh slice of |e0⟩⟨e0|: purity
                  1 → 1/8 after pinching (computed; the Walsh pointer clock is MODEL). The horizon as η = 1 on the
                  uniform seed, floor P = 1/8, linear entropy S = 7/8 (MODEL; arithmetic computed); the isotropic
                  throat: R(I r) = R(r), I(I r) = r, R ≥ 2M with equality at r = M/2
                  ..... ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry (LEAN); the
                  bounce reading is MODEL (argued).
     silicon      OmegaMask64: one u64 word masks the 8 + 56 = 64 operator slots (bit 8i + j ↔ slot (i, j)); it stores
                  no rational entries; 0x8040201008040201 is the diagonal, popcounts 8 and 56 (computed; the bitboard is
                  MODEL). KleinAddr64 as in §38.20 Mode B: bit [63] spinor sheet parity, bits [62:60] octant, bits
                  [59:0] ten 6-bit radix-64 throat slots, 1 + 3 + 10·6 = 64 and 64^10 = 2^60; the PrimeSWAR64 lanes
                  (10 bits each: a guard bit over a 9-bit exponent) are an engineering sketch (argued); 360 · 1001 =
                  360360 as one 64-bit addition of exponent lanes, every lane sum ≤ 511 (computed).
     transformer  Φ(3/2, −4/3, 5) = (−1009, 108, −96, 360)/1081 with norm exactly 1; the 1/8 gate on κ = 9/10, 1/5, 1/10
                  (computed); the transformer, its gate and its foveated memory tree are MODEL (argued); the continuum
                  Einstein equations, horizon unitarity and Octarcon-Transformer training at scale are OPEN.

   On load, FILM.init checks DATA.lean against the eight theorems and recomputes every number on screen in exact
   BigInt rationals by an independent route; a disagreement goes to window.FILM_ERRORS, which stops the render. */
'use strict';

/* ======================================================================= */
/*                              exact quantities                             */
/* ======================================================================= */
const FO_LEAN = {
  cayley_antipodal_closure: 'D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure',
  kappa_jet_one: 'D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one',
  orthogonal_triad_excess_quarter: 'D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter',
  sqrt_two_bell: 'D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell',
  bell_chsh_state_expectation_is_greatest: 'D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest',
  unread_state_orthogonal_projection: 'D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection',
  conformalInv_diff_normSq: 'D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq',
  isotropic_schwarzschild_throat_and_inversion_isometry: 'D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry'
};
/* exact rationals {n, d} over BigInt, d > 0, in lowest terms */
const foAbs = a => (a < 0n ? -a : a);
function foGcd(a, b) { a = foAbs(a); b = foAbs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
function fr(n, d = 1n) {
  n = BigInt(n); d = BigInt(d);
  if (d === 0n) throw new Error('fr: zero denominator');
  if (d < 0n) { n = -n; d = -d; }
  const g = foGcd(n, d) || 1n;
  return { n: n / g, d: d / g };
}
const fadd = (a, b) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const fsub = (a, b) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const fmul = (a, b) => fr(a.n * b.n, a.d * b.d);
const fdiv = (a, b) => fr(a.n * b.d, a.d * b.n);
const feq = (a, b) => a.n === b.n && a.d === b.d;
const flt = (a, b) => a.n * b.d < b.n * a.d;
const fabs = a => fr(foAbs(a.n), a.d);
const fnum = a => Number(a.n) / Number(a.d);
const foGroup = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
function fstr(a, o = {}) {
  const g = o.group ? foGroup : (s => s);
  const s = (a.n < 0n ? '−' : '') + g(foAbs(a.n).toString());
  return a.d === 1n ? s : `${s}/${g(a.d.toString())}`;
}
/* the folded chord metric on rational vectors: d_F²(u, v) = ‖u − v‖² / ((1 + ‖u‖²)(1 + ‖v‖²)) */
const foN2 = u => u.reduce((s, x) => fadd(s, fmul(x, x)), fr(0));
const foDF2 = (u, v) => fdiv(foN2(u.map((x, i) => fsub(x, v[i]))), fmul(fadd(fr(1), foN2(u)), fadd(fr(1), foN2(v))));
/* the Cayley fold Φ(u) = ((1 − E)/(1 + E), 2u/(1 + E)), E = ‖u‖² */
const foPhiQ = u => { const E = foN2(u), D = fadd(fr(1), E); return [fdiv(fsub(fr(1), E), D), ...u.map(x => fdiv(fmul(fr(2), x), D))]; };
/* the 1/8 throat/octant bins of the folded octant: min(7, ⌊8|a|⌋) per coordinate, four coordinates. These are
   coordinatewise 1/8 bins, not the 64 slots of one 6-bit KleinAddr64 generation (scene silicon). */
const foBin = q => q.map(c => { const a = fabs(c), k = (8n * a.n) / a.d; return Number(k > 7n ? 7n : k); });
/* integer quaternions [w, x, y, z] */
const qmul = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
  a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
const qconj = a => [a[0], -a[1], -a[2], -a[3]];
const qdot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
const qn2 = a => qdot(a, a);
const qkappa = (p, q) => fr(BigInt(qdot(p, q)) ** 2n, BigInt(qn2(p) * qn2(q)));
const foShift = (p, a) => qmul(qconj(a), p);
/* scene spinor: the foveal shift, the binary star and the Pell rungs */
const SP_A = [1, 2, 0, 0], SP_P = [1, 0, 3, 0], SP_T = [0, 1, 2, -1];
const SP_STAR = [[fr(1000), fr(0), fr(0)], [fr(1001), fr(0), fr(0)]];
/* the binary star as spinors (1, u): the foveal shift conj(a)·b keeps the overlap; the zoom is the chart translation */
const SP_STAR_A = [1, 1000, 0, 0], SP_STAR_B = [1, 1001, 0, 0];
const SP_PELL = (() => {
  const out = []; let a = 3, c = 5;
  for (let k = 0; k < 4; k++) { out.push({ a, b: a + 1, c, C: fr(2 * (2 * a + 1), c), gap: fr(4, c * c) }); [a, c] = [3 * a + 2 * c + 1, 4 * a + 3 * c + 2]; }
  return out;
})();
const SP_ETA_C = fsub(fr(2), fr(2 * 5, 7));                            /* 2 − 2c/(a + b) at (3, 4, 5) */
const spScore = eta => fmul(fr(7, 5), fsub(fr(2), eta));             /* ⟨C⟩_η = (a + b)/c · (2 − η) */
/* scene omega: the model's uniform seed, its purity and linear entropy at the four stops (a model calculation) */
const OM_STOPS = [fr(0), fr(1, 3), fr(4, 7), fr(1)];
/* the model's bridge damping: off-diagonal entries times 1 − η. For 0 < η < 1 an interpolation, not a projection;
   at η = 1 it is the complete record pinching (unread_state_orthogonal_projection) */
const omDamp = (M, eta) => M.map((r, i) => r.map((x, j) => (i === j ? x : fmul(fsub(fr(1), eta), x))));
function omMatrix(eta) {                                                /* Ω(ψ_uni, η) as exact rationals */
  const M = [];
  for (let i = 0; i < 8; i++) { M.push([]); for (let j = 0; j < 8; j++) M[i].push(fr(1, 8)); }
  return omDamp(M, eta);
}
const omHS = M => M.flat().reduce((s, x) => fadd(s, fmul(x, x)), fr(0));
const omPurity = eta => fadd(fr(1, 8), fmul(fr(7, 8), fmul(fsub(fr(1), eta), fsub(fr(1), eta))));
const omEntropy = eta => fmul(fr(7, 8), fmul(eta, fsub(fr(2), eta)));   /* linear entropy 1 − P */
/* scene horizon: the isotropic throat with M = 1 */
const hzR = r => fmul(r, fmul(fadd(fr(1), fdiv(fr(1), fmul(fr(2), r))), fadd(fr(1), fdiv(fr(1), fmul(fr(2), r)))));
const hzI = r => fdiv(fr(1), fmul(fr(4), r));
const hzWalsh = (i, j) => { let b = i & j, s = 0; while (b) { s ^= b & 1; b >>= 1; } return s ? -1 : 1; };
/* scene silicon: OmegaMask64 masks the 64 slots (bit 8i + j ↔ slot (i, j)), it stores no entry values */
const SI_MASK = 0x8040201008040201n, SI_ALL = (1n << 64n) - 1n;
/* KleinAddr64, §38.20 Mode B: [63] spinor sheet parity, [62:60] octant, [59:0] ten 6-bit radix-64 throat slots */
const SI_PARITY = 1n << 63n, SI_OCTANT = 0x7000000000000000n, SI_PAYLOAD = 0x0FFFFFFFFFFFFFFFn;
/* PrimeSWAR64, §38.20 Mode C: lane m = bits [10m + 9 : 10m], a guard bit 10m + 9 over a 9-bit exponent */
const SI_GUARD = 0x0802008020080200n, SI_LANE_MAX = 511;
const siPop = x => { let c = 0; while (x) { c += Number(x & 1n); x >>= 1n; } return c; };
const SI_PRIMES = [2, 3, 5, 7, 11, 13];
const siExp = n => SI_PRIMES.map(p => { let e = 0; while (n % p === 0) { n /= p; e++; } return e; });
const siPack = e => e.reduce((s, x, i) => s + (BigInt(x) << BigInt(10 * i)), 0n);
const siHex = x => '0x' + x.toString(16).toUpperCase().padStart(16, '0');
/* scene transformer */
const TF_U = [fr(3, 2), fr(-4, 3), fr(5)];
const TF_Q = [1, 0, 0, 0], TF_KEYS = [[3, 1, 0, 0], [1, 2, 0, 0], [1, 0, 3, 0]];

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  let bad = 0;
  const fail = m => { if (bad++ < 16) E.push('folded-octarcon film: ' + m); };
  const check = (ok, m) => { if (!ok) fail(m); };
  const eqS = (a, s) => fstr(a) === s.replace(/-/g, '−');

  /* 0. the cited theorems at the pinned commit, one by one, by their whole GIDs */
  const lean = DATA.lean || [];
  check(lean.length === Object.keys(FO_LEAN).length, `film.json cites ${lean.length} declarations, expected ${Object.keys(FO_LEAN).length}`);
  for (const [short, gid] of Object.entries(FO_LEAN)) {
    const r = leanCite(gid);
    if (!r) { fail(`film.json does not cite ${gid}`); continue; }
    check(r.kind === 'theorem', `${gid} is not a theorem at the pinned commit`);
    check(r.short === short, `${gid} resolves to ${r.name}, expected ${short}`);
  }

  /* 1. FOLD: f64, the lever gaps, the fold, the bins, the chord, the jet, the Gram determinant */
  check((1e20 + 1) - 1e20 === 0 && 1e20 + 16384 - 1e20 === 16384 && Math.pow(2, Math.floor(Math.log2(1e20)) - 52) === 16384, 'f64: (1e20 + 1) − 1e20 = 0, ULP(1e20) = 16384');
  check(Math.pow(2, -52) === Number.EPSILON && Math.pow(2, Math.floor(Math.log2(1e8)) - 52) === Math.pow(2, -26), 'ULP(1) and ULP(1e8)');
  const half = fr(1, 2);
  [[1, '1/4', '1/18'], [4, '4', '4/357'], [16, '64', '64/82497']].forEach(([r, gap, df]) => {
    const u = [fr(r), fr(0), fr(0)], v = [fr(r), fmul(half, fr(r)), fr(0)];
    check(eqS(foN2(u.map((x, i) => fsub(x, v[i]))), gap), `lever gap at r = ${r}`);
    check(eqS(foDF2(u, v), df), `d_F² at r = ${r}`);
  });
  for (const r of [fr(1, 8), fr(1, 2), fr(1), fr(2), fr(8), fr(16), fr(1000), fr(3, 7)]) {
    const p = foPhiQ([r, fr(0), fr(0)]);
    check(feq(foN2(p), fr(1)), `‖Φ‖² = 1 at r = ${fstr(r)}`);
    const q = foPhiQ([fdiv(fr(1), r), fr(0), fr(0)]);
    check(feq(q[0], fr(-p[0].n, p[0].d)) && feq(q[1], p[1]), `Φ(u/‖u‖²) = (−w, x) at r = ${fstr(r)}`);
  }
  const p8 = foPhiQ([fr(8), fr(0), fr(0)]), p18 = foPhiQ([fr(1, 8), fr(0), fr(0)]);
  check(eqS(p8[0], '-63/65') && eqS(p8[1], '16/65') && eqS(p18[0], '63/65') && eqS(p18[1], '16/65'), 'Φ(8) and Φ(1/8)');
  check(foBin(p8).join() === '7,1,0,0' && foBin(p18).join() === '7,1,0,0', 'bins of r = 8 and r = 1/8');
  const f16 = [fr(16), fr(0), fr(0)], f1000 = [fr(1000), fr(0), fr(0)];
  check(foBin(foPhiQ(f16)).join() === '7,0,0,0' && foBin(foPhiQ(f1000)).join() === '7,0,0,0', 'far pair in bin (7,0,0,0)');
  check(eqS(foN2(f16.map((x, i) => fsub(x, f1000[i]))), '968256') && eqS(foDF2(f16, f1000), '968256/257000257') && flt(foDF2(f16, f1000), fr(1, 8)), 'the far pair');
  check(foBin(foPhiQ([fr(1), fr(0), fr(0)])).join() === '0,7,0,0', 'the waist bin');
  check(eqS(foDF2([fr(1, 2), fr(0), fr(0)], [fr(2), fr(0), fr(0)]), '9/25'), 'chord of r = 1/2, 2');
  for (let k = 0; k < 24; k++) {                                       /* d_F² = quarter chord² ≤ 1 on samples */
    const u = [fr(k * 7 - 80, 9), fr(13 - k, 4), fr(k * k - 30, 5)], v = [fr(5 - k, 3), fr(k * 11 - 60, 7), fr(2, k + 1)];
    const pu = foPhiQ(u), pv = foPhiQ(v), ch = fdiv(foN2(pu.map((x, i) => fsub(x, pv[i]))), fr(4));
    check(feq(ch, foDF2(u, v)) && !flt(fr(1), ch), `d_F² = ‖Φu − Φv‖²/4 ≤ 1, sample ${k}`);
  }
  /* the [p : q] circle: κ = q²/(p² + q²), spread = p²/(p² + q²), X = (q² − p²)/(p² + q²), Y = 2pq/(p² + q²) */
  for (const p of [1, -3, 7]) {
    const n = fr(p * p), X = fdiv(fsub(fr(0), n), n), Y = fr(0);
    check(eqS(X, '-1') && eqS(Y, '0') && eqS(fdiv(fr(0), n), '0') && eqS(fdiv(n, n), '1'), `[${p} : 0] ↦ (−1, 0)`);
  }
  /* the jet of 1/(1 + t²) at t = 1: value, first and second Taylor coefficients by exact finite differences of the
     closed forms −2t/(1 + t²)² and (3t² − 1)/(1 + t²)³ */
  const t1 = fr(1), kap = t => fdiv(fr(1), fadd(fr(1), fmul(t, t)));
  check(eqS(kap(t1), '1/2') && eqS(fdiv(fmul(fr(-2), t1), fmul(fadd(fr(1), t1), fadd(fr(1), t1))), '-1/2') &&
    eqS(fdiv(fsub(fmul(fr(3), t1), fr(1)), fr(8)), '1/4'), 'κ jet ⟨1/2, −1/2, 1/4⟩');
  check(eqS(kap(fr(1, 1000)), '1000000/1000001'), 'κ at small t');
  /* detGram3 = 1 + 2 B3 − (κab + κbc + κca) on 1, 1 + i, 1 + j */
  const g1 = [1, 0, 0, 0], gi = [1, 1, 0, 0], gj = [1, 0, 1, 0];
  const B3 = fr(qdot(g1, gi) * qdot(gi, gj) * qdot(gj, g1), qn2(g1) * qn2(gi) * qn2(gj));
  check(eqS(fsub(fadd(fr(1), fmul(fr(2), B3)), fadd(fadd(qkappa(g1, gi), qkappa(gi, gj)), qkappa(gj, g1))), '1/4'), 'det Gram(1, 1 + i, 1 + j) = 1/4');
  const hq = q => { const n = qn2(q); return qmul(q, q).map(x => fr(x, n)); };   /* Hilbert-90: q q̄⁻¹ = q²/|q|² */
  check(hq(gi).map(fstr).join() === '0,1,0,0' && hq(gj).map(fstr).join() === '0,0,1,0' && hq(g1).map(fstr).join() === '1,0,0,0', 'corners fold to the axes');

  /* 2. SPINOR: the shift, the norms, κ kept; the binary star; the Pell rungs; η_c */
  check(foShift(SP_A, SP_A).join() === '5,0,0,0', 'a ⊖ a = (5, 0, 0, 0)');
  check(foShift(SP_P, SP_A).join() === '1,-2,3,-6' && qn2(foShift(SP_P, SP_A)) === 50, 'p ⊖ a = (1, −2, 3, −6), 50');
  check(foShift(SP_T, SP_A).join() === '2,1,0,-5' && qn2(foShift(SP_T, SP_A)) === 30, 't∞ ⊖ a = (2, 1, 0, −5), 30');
  check(eqS(qkappa(SP_P, SP_T), '3/5') && eqS(qkappa(foShift(SP_P, SP_A), foShift(SP_T, SP_A)), '3/5'), 'κ = 3/5 kept');
  check(eqS(foDF2(SP_STAR[0], SP_STAR[1]), '1/1002003002002'), 'binary star before focus');
  /* the shift conj(a)·b keeps κ; for this collinear pair d_F² = 1 − κ, so d_F² stays put (BigInt: the norms pass 2^53) */
  const bq = v => v.map(BigInt), bdot = (x, y) => x.reduce((s, c, i) => s + c * y[i], 0n);
  const qkB = (p, q) => { const P = bq(p), R = bq(q); return fr(bdot(P, R) ** 2n, bdot(P, P) * bdot(R, R)); };
  const starA = foShift(SP_STAR_A, SP_STAR_A), starB = foShift(SP_STAR_B, SP_STAR_A);
  check(starA.join() === '1000001,0,0,0' && starB.join() === '1001001,1,0,0', 'conj(a)·b = (1001001, 1, 0, 0)');
  check(feq(qkB(SP_STAR_A, SP_STAR_B), qkB(starA, starB)) && eqS(fsub(fr(1), qkB(starA, starB)), '1/1002003002002'), 'binary star: κ kept by the shift');
  check(eqS(foDF2([fr(0), fr(0), fr(0)], [fr(1, 1001001), fr(0), fr(0)]), '1/1002003002002'), 'binary star: d_F² kept by the shift');
  /* the zoom: the chart translation u ↦ u − u_a, which is not an isometry of d_F² */
  check(eqS(foDF2(SP_STAR[0].map((x, i) => fsub(x, SP_STAR[0][i])), SP_STAR[1].map((x, i) => fsub(x, SP_STAR[0][i]))), '1/2'), 'binary star after the chart translation');
  check(SP_PELL.map(r => `${r.a},${r.b},${r.c}`).join(' ') === '3,4,5 20,21,29 119,120,169 696,697,985', 'Pell triples');
  check(SP_PELL.map(r => fstr(r.C)).join(' ') === '14/5 82/29 478/169 2786/985', 'Pell scores');
  SP_PELL.forEach((r, k) => {
    check(r.a * r.a + r.b * r.b === r.c * r.c, `a² + b² = c² at rung ${k}`);
    check(feq(fmul(r.C, r.C), fsub(fr(8), r.gap)) && flt(fmul(r.C, r.C), fr(8)) && flt(fr(2), r.C), `⟨C⟩² = 8 − 4/c² at rung ${k}`);
    check(fnum(r.C) < 2 * Math.SQRT2, `below 2√2 at rung ${k}`);
    if (k > 1) check(r.c === 6 * SP_PELL[k - 1].c - SP_PELL[k - 2].c, 'c(k+1) = 6c(k) − c(k−1)');
  });
  check(eqS(SP_ETA_C, '4/7') && eqS(spScore(fr(0)), '14/5') && eqS(spScore(SP_ETA_C), '2') && eqS(spScore(fr(1)), '7/5'), 'η_c = 4/7');

  /* 3. OMEGA: purity by summing squares, the pinching projection, the circle */
  const pinch = M => M.map((r, i) => r.map((x, j) => (i === j ? x : fr(0))));
  const eqM = (A, B) => A.every((r, i) => r.every((x, j) => feq(x, B[i][j])));
  const sub = (A, B) => A.map((r, i) => r.map((x, j) => fsub(x, B[i][j])));
  ['1', '37/72', '2/7', '1/8'].forEach((s, k) => {
    const eta = OM_STOPS[k], M = omMatrix(eta);
    check(eqS(omHS(M), s) && eqS(omPurity(eta), s), `purity ${s}`);
    check(feq(fadd(omPurity(eta), omEntropy(eta)), fr(1)), 'P + S = 1');
    check(eqM(pinch(pinch(M)), pinch(M)), 'pinching is idempotent');
    check(feq(omHS(M), fadd(omHS(pinch(M)), omHS(sub(M, pinch(M))))), 'Hilbert–Schmidt Pythagoras');
    const one = fsub(fr(1), eta);
    check(feq(fadd(fmul(one, one), fmul(eta, fsub(fr(2), eta))), fr(1)), '(1 − η)² + η(2 − η) = 1');
    check(feq(M.reduce((s, r, i) => fadd(s, r[i]), fr(0)), fr(1)), 'Tr Ω = 1');
  });
  check(['0', '35/72', '5/7', '7/8'].every((s, k) => eqS(omEntropy(OM_STOPS[k]), s)), 'entropy stops');
  /* the 1 − η damping is a projection only at η = 0 and η = 1; at η = 1 it is the complete pinching */
  const seed = omMatrix(fr(0));
  check(eqM(omMatrix(fr(1)), pinch(seed)), 'η = 1 is the complete pinching');
  for (const eta of [fr(1, 3), fr(4, 7)]) check(!eqM(omDamp(omDamp(seed, eta), eta), omDamp(seed, eta)), `1 − η damping at η = ${fstr(eta)} is not idempotent`);

  /* 4. HORIZON: UV/IR, the Walsh slice, the throat */
  const toInf = u => fdiv(fr(1), fadd(fr(1), foN2(u)));
  const kUV = [fr(4), fr(0), fr(0)], kIR = [fr(1, 4), fr(0), fr(0)], zero = [fr(0), fr(0), fr(0)];
  check(eqS(foDF2(kUV, zero), '16/17') && eqS(toInf(kUV), '1/17') && eqS(foDF2(kIR, zero), '1/17') && eqS(toInf(kIR), '16/17'), 'UV/IR 16/17 ↔ 1/17');
  check(feq(fadd(foDF2(kUV, zero), toInf(kUV)), fr(1)), 'd_F²(k, 0) + d_F²(k, ∞) = 1');
  /* d_F²(k, ∞) as the limit of d_F²(k, (R, 0, 0)), R → ∞, approached from exact values */
  check(Math.abs(fnum(foDF2(kUV, [fr(1e6), fr(0), fr(0)])) - 1 / 17) < 1e-5, 'throat distance as a limit');
  check(eqS(toInf([fr(3), fr(0), fr(0)]), '1/10') && eqS(toInf([fr(2), fr(0), fr(0)]), '1/5'), '|k| = 3: 1/10, |k| = 2: 1/5');
  let hh = true;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { let s = 0; for (let k = 0; k < 8; k++) s += hzWalsh(i, k) * hzWalsh(j, k); if (s !== (i === j ? 8 : 0)) hh = false; }
  check(hh, 'H₈ H₈ᵀ = 8 I');
  const walsh = []; for (let i = 0; i < 8; i++) { walsh.push([]); for (let j = 0; j < 8; j++) walsh[i].push(fr(hzWalsh(i, 0) * hzWalsh(j, 0), 8)); }
  check(walsh.flat().every(x => eqS(x, '1/8')) && eqS(omHS(walsh), '1') && eqS(omHS(pinch(walsh)), '1/8'), 'Walsh slice of e₀: P 1 → 1/8');
  for (const r of [fr(1, 8), fr(1, 3), fr(2), fr(5)]) {
    check(feq(hzR(hzI(r)), hzR(r)) && feq(hzI(hzI(r)), r) && !flt(hzR(r), fr(2)), `throat at r = ${fstr(r)}`);
    check(flt(hzI(r), half) === flt(half, r), 'I swaps the sheets');
  }
  check(eqS(hzR(half), '2'), 'R(M/2) = 2M');

  /* 5. SILICON: the mask, the address, the lanes */
  check(SI_MASK.toString(16) === '8040201008040201' && siPop(SI_MASK) === 8 && siPop(~SI_MASK & SI_ALL) === 56, 'mask popcounts 8 and 56');
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) check(((SI_MASK >> BigInt(8 * i + j)) & 1n) === (i === j ? 1n : 0n), `mask bit ${8 * i + j}`);
  check(1 + 3 + 10 * 6 === 64 && (64n ** 10n) === (1n << 60n) && (1n << 60n).toString() === '1152921504606846976', 'address layout');
  check(siPop(SI_PARITY) === 1 && siPop(SI_OCTANT) === 3 && siPop(SI_PAYLOAD) === 60 && (SI_PARITY | SI_OCTANT | SI_PAYLOAD) === SI_ALL &&
    !(SI_PARITY & SI_OCTANT) && !(SI_PARITY & SI_PAYLOAD) && !(SI_OCTANT & SI_PAYLOAD) && (SI_PARITY | SI_OCTANT) === 0xF000000000000000n, 'KleinAddr64 fields [63], [62:60], [59:0]');
  check([...Array(6).keys()].reduce((g, m) => g | (1n << BigInt(10 * m + 9)), 0n) === SI_GUARD, 'PrimeSWAR64 guard bits 9, 19, …, 59');
  const laneSum = siPack(siExp(360)) + siPack(siExp(1001));
  check(!(laneSum & SI_GUARD) && [...Array(6).keys()].every(m => Number((laneSum >> BigInt(10 * m)) & 0x1FFn) === siExp(360360)[m] && siExp(360)[m] + siExp(1001)[m] <= SI_LANE_MAX), 'lane sums stay within their 9 bits');
  check(siExp(360).join() === '3,2,1,0,0,0' && siExp(1001).join() === '0,0,0,1,1,1' && siExp(360360).join() === '3,2,1,1,1,1', 'exponent lanes');
  check(siPack(siExp(360)) + siPack(siExp(1001)) === siPack(siExp(360360)) && 360 * 1001 === 360360, 'one addition');
  check(siHex(siPack(siExp(360))) === '0x0000000000100803' && siHex(siPack(siExp(1001))) === '0x0004010040000000' && siHex(siPack(siExp(360360))) === '0x0004010040100803', 'lane words');
  let lcm = 1; const gcd = (x, y) => (y ? gcd(y, x % y) : x); for (let k = 1; k <= 15; k++) lcm = lcm / gcd(lcm, k) * k;
  check(lcm === 360360, 'lcm(1..15) = 360360');

  /* 6. TRANSFORMER: the embedding and the gate */
  const pu = foPhiQ(TF_U);
  check(pu.map(x => fstr(x)).join() === '−1009/1081,108/1081,−96/1081,360/1081' && feq(foN2(pu), fr(1)), 'Φ(3/2, −4/3, 5)');
  check(1009 * 1009 + 108 * 108 + 96 * 96 + 360 * 360 === 1081 * 1081 && 1081 * 1081 === 1168561, '1168561');
  const ks = TF_KEYS.map(k => qkappa(TF_Q, k));
  check(ks.map(x => fstr(x)).join() === '9/10,1/5,1/10', 'gate overlaps');
  check(!flt(ks[0], fr(1, 8)) && !flt(ks[1], fr(1, 8)) && flt(ks[2], fr(1, 8)) && eqS(fadd(ks[0], ks[1]), '11/10'), 'the 1/8 gate');
  check(TF_KEYS.every(k => eqS(qkappa([0, 0, 0, 1], k), '0')), 'an unmatched query reads 0');
});
Object.assign(FILM.speed, { fold: 0.02, spinor: 0.014, omega: 0.016, horizon: 0.018, silicon: 0.014, transformer: 0.02 });

/* ======================================================================= */
/*                                  drawing                                  */
/* ======================================================================= */
const foFade = S => clamp(S.u / 0.45) * clamp((S.d - S.u) / 0.5);
function foDisc(x, y, r, col, a) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}
function foGlow(x, y, r, col, a) { foDisc(x, y, r * 2.3, col, a * 0.16); foDisc(x, y, r * 1.5, col, a * 0.22); foDisc(x, y, r, col, a); }
function foRect(x, y, w, h, col, a, lw = 1.5) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h); ctx.restore();
}
/* rich text: parts [[text, colour, { fam, sub, sup, size, w }]] on one baseline */
function foRich(parts, x, y, o = {}) {
  const size = o.size || 26, a = o.a == null ? 1 : o.a;
  const piece = p => { const q = p[2] || {}, sz = q.sub || q.sup ? size * 0.64 : (q.size || size); return { s: p[0], c: p[1], fam: q.fam || o.fam || F.math, sz, w: q.w || o.w || 700, dy: q.sub ? size * 0.22 : q.sup ? -size * 0.4 : 0 }; };
  const ps = parts.map(piece), total = ps.reduce((s, p) => s + tw(p.s, p.sz, p.fam, p.w), 0);
  let cx = o.align === 'center' ? x - total / 2 : o.align === 'right' ? x - total : x;
  for (const p of ps) { txt(p.s, cx, y + p.dy, { size: p.sz, fam: p.fam, w: p.w, c: p.c, a, ab: o.ab }); cx += tw(p.s, p.sz, p.fam, p.w); }
  return cx;
}
/* d_F² as text pieces: d with a subscript F and a square */
const foDF = (c = C.white) => [['d', c], ['F', c, { sub: true }], ['²', c]];
/* LEAN ✓ chip of one cited theorem, looked up by its whole GID: an outlined head and the short name */
const FO_MISSING = new Set();
function foLean(x, y, gid, a, o = {}) {
  if (a <= 0.003) return 0;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') {
    if (!FO_MISSING.has(gid)) { FO_MISSING.add(gid); window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); }
    return 0;
  }
  const size = o.size || 18, head = STR.en.lean || 'LEAN ✓', hs = size * 0.8, wh = tw(head, hs, F.mono, 700, 1) + 16;
  foRect(x, y - size * 1.0, wh, size * 1.32, C.lean, a, 1.6);
  fillBox(x, y - size * 1.0, wh, size * 1.32, C.lean, a * 0.14);
  txt(head, x + 8, y - size * 0.1, { size: hs, fam: F.mono, w: 700, c: C.lean, a, ls: 1 });
  txt(r.short, x + wh + 10, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  return wh + 10 + tw(r.short, size, F.mono, 700);
}
/* evidence tags: NUM (computed here), MODEL (argued), OPEN */
const FO_TAG = { num: ['NUM', 'computed here', 'cyan'], model: ['MODEL', 'argued', 'argued'], open: ['OPEN', 'open problem', 'open'] };
function foTag(x, y, kind, a, note = null, o = {}) {
  if (a <= 0.003) return;
  const [head, def, ck] = FO_TAG[kind], col = C[ck], size = o.size || 14;
  const w1 = tw(head, size, F.mono, 700, 2) + 14;
  foRect(x, y - size * 1.05, w1, size * 1.45, col, a, 1.4);
  fillBox(x, y - size * 1.05, w1, size * 1.45, col, a * 0.16);
  txt(head, x + 7, y - size * 0.05, { size, fam: F.mono, w: 700, c: col, a, ls: 2 });
  const s = note || def, fam = note && /[一-鿿]/.test(note) ? F.zh : F.mono, nx = x + w1 + 9;
  /* o.right: a note that would pass this x goes on two lines, before its last " (" or else after its first ": " */
  let rows = [s];
  if (o.right && nx + tw(s, size, fam, 700) > o.right) {
    const i = s.lastIndexOf(' ('), j = s.indexOf(': ');
    rows = i > 0 ? [s.slice(0, i), s.slice(i + 1)] : j > 0 ? [s.slice(0, j + 1), s.slice(j + 2)] : rows;
  }
  rows.forEach((r, k) => txt(r, nx, y + k * size * 1.35, { size, fam, w: 700, c: col, a: a * 0.9 }));
}
/* exact fraction, or "≈ decimal" while moving */
function foSci(x) { const [m, e] = x.toExponential(1).split('e'); return [`${m} × 10`, String(Number(e)).replace('-', '−')]; }
/* "base^exp" as rich-text pieces with a raised exponent (no superscript code points, which some fonts lack) */
const foPow = (b, e, c, o = {}) => [[b, c, o], [e, c, Object.assign({ sup: true }, o)]];

/* ======================================================================= */
/*                         the folded sphere (solid)                         */
/* ======================================================================= */
/* World axes of the shot: Z is w (up: the fovea at u = 0, down: the throat at ∞); Y carries the first coordinate x
   of u, X the second, y. The picture is one dimension down: the plane ℚ² folds onto S², as ℚ³ folds onto S³. */
const FO_S = [0, 0, -1], FO_N = [0, 0, 1];
const foSph = r => { const E = r * r, D = 1 + E; return [0, 2 * r / D, (1 - E) / D]; };
const foFoldC = (c, f) => (c >= 0 ? c : c * (1 - 2 * f));
const foFold = (p, f1, f2) => [foFoldC(p[0], f2), foFoldC(p[1], f2), foFoldC(p[2], f1)];
const foOct = (sx, sy, sz) => (u, v) => {
  const th = (0.003 + 0.997 * v) * Math.PI / 2, ph = u * Math.PI / 2, s = Math.sin(th);
  return [sx * s * Math.cos(ph), sy * s * Math.sin(ph), sz * Math.cos(th)];
};
const FO_OCTS = [];
for (const sz of [1, -1]) for (const sx of [1, -1]) for (const sy of [1, -1]) FO_OCTS.push([sx, sy, sz]);
const FO_BEADS = [[1 / 8, '1/8'], [1 / 2, '1/2'], [1, '1'], [2, '2'], [8, '8'], [16, '16'], [1000, '1000']];
const foBeadCol = r => (r < 1 ? C.cyan : r > 1 ? C.mag : C.white);
/* st: { a, pre, beads, proj, chord, patch, f1, f2, bins, waist } — all in [0, 1] */
function foFoldDraw(sh, st) {
  sh.begin();
  const pre = st.pre;
  if (pre > 0.003) {
    sh.glass('ball', [0, 0, 0], 1, { color: C.cyan, alpha: 0.09 * pre });
    const R0 = 2.05, disc = [];
    for (let i = 0; i <= 72; i++) disc.push([R0 * Math.cos(TAU * i / 72), R0 * Math.sin(TAU * i / 72), 0]);
    sh.fan(disc, { fill: C.cyan, alpha: 0.05 * pre, color: C.cyan, width: 1.2, strokeAlpha: 0.45 * pre });
    for (const c of [-1.5, -1, -0.5, 0.5, 1, 1.5]) {
      const h = Math.sqrt(R0 * R0 - c * c);
      sh.line([[c, -h, 0], [c, h, 0]], { color: C.dim, width: 1, alpha: 0.55 * pre });
      sh.line([[-h, c, 0], [h, c, 0]], { color: C.dim, width: 1, alpha: 0.55 * pre });
    }
    sh.line([[0, -R0, 0], [0, R0, 0]], { color: C.white, width: 1.4, alpha: 0.7 * pre });
    const eq = []; for (let i = 0; i <= 96; i++) eq.push([Math.cos(TAU * i / 96), Math.sin(TAU * i / 96), 0]);
    sh.line(eq, { color: C.white, width: 1.8, alpha: 0.85 * pre });
    const pa = pre * st.proj;
    if (pa > 0.003) {
      sh.line([FO_S, foSph(0.5)], { color: C.white, width: 1.3, alpha: 0.55 * pa });
      sh.line([FO_S, [0, 1, 0]], { color: C.white, width: 1.3, alpha: 0.55 * pa });
      sh.line([FO_S, [0, 2, 0]], { color: C.white, width: 1.3, alpha: 0.55 * pa });
      sh.ring([0, 0.5, 0], { color: C.white, r: 5, normal: [0, 0, 1], alpha: pa });
      sh.ring([0, 2, 0], { color: C.white, r: 5, normal: [0, 0, 1], alpha: pa });
    }
    sh.bead(FO_S, { color: C.mag, r: 7, alpha: pre * st.beads });
    sh.bead(FO_N, { color: C.white, r: 6, alpha: pre * st.beads });
    if (st.chord > 0.003) sh.line([foSph(0.5), foSph(2)], { color: C.now, width: 3.2, alpha: st.chord * pre });
  }
  if (st.patch > 0.003) {
    FO_OCTS.forEach(([sx, sy, sz], k) => {
      if (sz < 0 && st.f1 > 0.985) return;
      if ((sx < 0 || sy < 0) && st.f2 > 0.985) return;
      const f = foOct(sx, sy, sz);
      sh.surface('oct' + k, (u, v) => foFold(f(u, v), st.f1, st.f2), { u: [0, 1], v: [0, 1], nu: 14, nv: 14,
        color: sz > 0 ? C.cyan : C.mag, alpha: st.patch, grid: { every: [7, 7], alpha: 0.22 } });
    });
  }
  if (st.bins > 0.003) {
    for (let k = 1; k <= 7; k++) {
      const c = k / 8 * 1.004, rho = Math.sqrt(1 - (k / 8) * (k / 8)) * 1.004, P = [[], [], []];
      for (let i = 0; i <= 24; i++) {
        const t = i / 24 * Math.PI / 2, a = Math.cos(t) * rho, b = Math.sin(t) * rho;
        P[0].push([a, b, c]); P[1].push([c, a, b]); P[2].push([a, c, b]);
      }
      P.forEach(p => sh.line(p, { color: C.white, width: 1, alpha: 0.5 * st.bins }));
    }
    const cell = (x0, y0, col, key) => sh.surface(key, (u, v) => {
      const X = (x0 + u) / 8, Y = (y0 + v) / 8, Z = Math.sqrt(Math.max(0, 1 - X * X - Y * Y)), s = 1.008;
      return [X * s, Y * s, Z * s];
    }, { u: [0, 1], v: [0, 1], nu: 6, nv: 6, color: col, alpha: st.bins });
    cell(0, 0, C.now, 'cell0');
    cell(0, 1, C.mag, 'cell1');
  }
  if (st.waist > 0.003) {
    const arc = []; for (let i = 0; i <= 32; i++) { const t = i / 32 * Math.PI / 2; arc.push([Math.cos(t) * 1.006, Math.sin(t) * 1.006, 0]); }
    sh.line(arc, { color: C.now, width: 4, alpha: st.waist });
  }
  if (st.beads > 0.003) {
    for (const [r] of FO_BEADS) {
      const q = foFold(foSph(r), st.f1, st.f2), lift = 1 + 0.035 * st.patch, p = q.map(c => c * lift), far = r >= 16 && st.bins > 0.5;
      if (r === 2 || r === 8) sh.ring(p, { color: C.mag, r: 9, alpha: st.beads });
      else sh.bead(p, { color: far ? C.now : foBeadCol(r), r: r >= 16 ? 5 : 6.5, alpha: st.beads });
    }
  }
  sh.end(st.a);
}

/* ======================================================================= */
/*                            scene 1 · FOLD THE FAR FIELD                   */
/* ======================================================================= */
const FL = { ox: 190, oy: 790, px: 40 };
SCENES.fold = S => {
  const u = S.u, a = foFade(S), L1 = lineAt(S, 1), L2 = lineAt(S, 2);
  badgeQ(S, [[0, null, 'computed'], [1, 'a Cayley map', 'argued'], [1, 'no division by zero', 'lean'], [2, null, 'computed'], [2, 'the waist reads', 'lean']]);
  /* opening title */
  const ta = clamp(u / 0.35) * (1 - clamp((u - 1.3) / 0.45));
  if (ta > 0.003) {
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 490, { size: 84, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta, ab: 4 });
    txt(scramble('THE FOLDED OCTARCON AND ITS WORLD OPERATOR', clamp(u / 0.9), 3), W / 2, 580, { size: 40, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 4, ab: 2 });
    txt('FOLD · SPINOR · OPERATOR · HORIZON · SILICON · TRANSFORMER', W / 2, 650, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ta * 0.9, ls: 5 });
  }
  /* line 0: flat space errs more with distance */
  const f0 = a * clamp((u - 1.45) / 0.5) * (1 - clamp((u - L1.s + 0.15) / 0.5));
  if (f0 > 0.003) {
    panel(120, 200, 790, 630, f0, C.cyan, 'FLAT SPACE  L³ · 平直空间');
    foRich([['E(u) = ‖(1, u)‖² − 1 = ', C.white], ['r²', C.mag]], 150, 272, { size: 30, a: f0 * Q(S, 0, 'norm loss', 0.5) });
    foRich([['[1 : δ : 0] stays fixed, yet  Δ² = δ²r² → ∞', C.white]], 150, 316, { size: 21, a: f0 * Q(S, 0, 'norm loss', 0.5, 0.4), w: 400 });
    const pa = f0 * clamp((u - 1.7) / 0.6);
    for (let k = 1; k <= 8; k++) line(FL.ox + 80 * k, FL.oy, FL.ox + 80 * k, FL.oy - 340, C.dim, pa * 0.28, 1);
    for (let k = 1; k <= 4; k++) line(FL.ox, FL.oy - 80 * k, FL.ox + 660, FL.oy - 80 * k, C.dim, pa * 0.28, 1);
    arrow(FL.ox, FL.oy, FL.ox + 680, FL.oy, C.cyan, pa, 2.5);
    arrow(FL.ox, FL.oy, FL.ox + 680, FL.oy - 340, C.cyan, pa, 2.5);
    foDisc(FL.ox, FL.oy, 6, C.white, pa);
    txt('O', FL.ox - 26, FL.oy + 8, { size: 22, fam: F.math, w: 700, c: C.white, a: pa });
    txt('slope δ = 1/2', FL.ox + 420, FL.oy - 290, { size: 20, fam: F.math, w: 700, c: C.cyan, a: pa });
    [[1, 'Δ² = 1/4'], [4, 'Δ² = 4'], [16, 'Δ² = 64']].forEach(([r, s], k) => {
      const ba = f0 * Q(S, 0, 'r squared', 0.5, 0.25 * k), x = FL.ox + FL.px * r, yt = FL.oy - FL.px * r / 2;
      if (ba <= 0.003) return;
      line(x, FL.oy, x, yt, C.mag, ba, 4);
      foDisc(x, yt, 5, C.mag, ba);
      txt(r === 1 ? 'r = 1' : String(r), x, FL.oy + 28, { size: 18, fam: F.math, w: 700, align: 'center', c: C.white, a: ba });
      txt(`r = ${r}:  ${s}`, 160, 384 + 34 * k, { size: 20, fam: F.math, w: 700, c: C.mag, a: ba });
    });
    foTag(160, 482, 'num', f0 * Q(S, 0, 'r squared', 0.5, 0.8), 'lever gaps');
  }
  const g0 = a * clamp((u - 1.9) / 0.5) * (1 - clamp((u - L1.s + 0.15) / 0.5));
  if (g0 > 0.003) {
    panel(960, 200, 840, 380, g0, C.mag, 'IEEE 754 · FLOAT64 · 浮点网格');
    const torn = (1e20 + 1) - 1e20, ra = g0 * Q(S, 0, 'floats tear', 0.4);
    const xe = foRich([['(', C.white], ...foPow('10', '20', C.white), [' + 1) − ', C.white], ...foPow('10', '20', C.white), [' = ', C.white]], 990, 290, { size: 38, a: g0 });
    if (ra > 0.003) {
      txt(String(torn), xe + 6, 290, { size: 46, fam: F.math, w: 700, c: C.mag, a: ra, ab: 3 * (1 - ra) + 1 });
      txt('the +1 is lost · 加上的 1 消失了', xe + 56, 286, { size: 18, fam: F.zh, w: 700, c: C.mag, a: ra });
    }
    const rows = [[['1', ''], Math.pow(2, -52), 10], [['10', '8'], Math.pow(2, Math.floor(Math.log2(1e8)) - 52), 26], [['10', '20'], Math.pow(2, Math.floor(Math.log2(1e20)) - 52), 78]];
    rows.forEach(([lab, ulp, step], k) => {
      const y = 372 + 62 * k, ka = g0 * clamp((u - 2.3 - 0.5 * k) / 0.5), col = k === 2 ? C.mag : C.cyan;
      if (ka <= 0.003) return;
      foRich([['near ', C.white], ...foPow(lab[0], lab[1], C.white)], 990, y + 6, { size: 20, a: ka });
      line(1150, y, 1500, y, C.dim, ka * 0.8, 1.5);
      for (let x = 1150; x <= 1500; x += step) line(x, y - 10, x, y + 10, col, ka, 2);
      const v = ulp >= 1 ? [[foGroup(String(ulp)), col]] : foPow(...foSci(ulp), col);
      foRich([['ULP = ', col], ...v], 1530, y + 6, { size: 20, a: ka });
    });
    foRich([['spacing grows like r · ε', C.dim], ['mach', C.dim, { sub: true }]], 990, 556, { size: 18, a: g0 * clamp((u - 3.6) / 0.5), fam: F.mono });
    foTag(1440, 556, 'num', g0 * clamp((u - 3.6) / 0.5), 'in f64, on this page');
    /* zoom at 1e20: the representable neighbours 16 384 apart; 1e20 + 1 rounds back onto 1e20 */
    const za = g0 * clamp((u - 3.4) / 0.5);
    if (za > 0.003) {
      panel(960, 600, 840, 230, za, C.mag, 'ZOOM AT 1E20 · 放大到 1E20 附近');
      const X0 = 1020, sp = 170, Y0 = 740, snap = ease(Q(S, 0, 'floats tear', 0.6, 0.15));
      line(X0 - 30, Y0, X0 + 4 * sp + 30, Y0, C.dim, za, 1.5);
      for (let k = 0; k <= 4; k++) {
        line(X0 + k * sp, Y0 - 14, X0 + k * sp, Y0 + 14, C.mag, za, 2.5);
        if (k === 0) foRich(foPow('10', '20', C.white), X0, Y0 + 44, { size: 18, a: za, align: 'center' });
        else txt(`+${foGroup(String(16384 * k))}`, X0 + k * sp, Y0 + 44, { size: 17, fam: F.math, w: 700, align: 'center', c: C.white, a: za });
      }
      const dx = 180 / 16384 * sp, dy = lerp(-70, 0, snap);
      dashed(X0 + dx, Y0 - 70, X0, Y0, C.now, za * 0.5, 1.2);
      foGlow(X0 + dx * (1 - snap), Y0 + dy, 7, C.now, za);
      foRich([...foPow('10', '20', C.now), [' + 1', C.now]], X0 + 22, Y0 - 66, { size: 18, a: za * (1 - 0.5 * snap) });
      txt('rounds back to the nearest float: the +1 is gone', X0 + 2.3 * sp, Y0 - 60, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.mag, a: za * snap });
      txt('neighbours 16 384 apart', X0 + 2.3 * sp, Y0 - 34, { size: 15, fam: F.mono, w: 700, align: 'center', c: C.dim, a: za });
    }
  }
  /* lines 1–2: the fold, the lock */
  const la = a * clamp((u - L1.s + 0.05) / 0.5);
  if (la > 0.003) {
    panel(120, 200, 750, 630, la, C.cyan, 'F₆₄ · CAYLEY–KLEIN FOLD · 凯莱—克莱因折叠');
    foRich([['Φ(u) = ( ', C.white], ['(1 − r²)/(1 + r²)', C.cyan], [' ,  ', C.white], ['2u/(1 + r²)', C.cyan], [' )', C.white]], 150, 270, { size: 27, a: la });
    txt('‖Φ(u)‖² = 1 exactly · drawn one dimension down: ℚ² → S²', 150, 304, { size: 17, fam: F.math, w: 400, c: C.dim, a: la });
    const r2 = la * Q(S, 1, 'wraps space onto a sphere', 0.5);
    foRich([['u = 0 → ', C.white], ['fovea', C.cyan], ['   r = 1 → ', C.white], ['waist', C.white], ['   r → ∞ → ', C.white], ['throat', C.mag]], 150, 352, { size: 21, a: r2 });
    const r3 = la * Q(S, 1, 'no division by zero', 0.5);
    foLean(150, 402, FO_LEAN.cayley_antipodal_closure, r3, { size: 17 });
    foRich([['[p : 0] ↦ (−1, 0): κ = 0, spread = 1, no division by 0', C.white]], 150, 434, { size: 19, a: r3, w: 400 });
    const r4 = la * Q(S, 2, 'Distances never pass one', 0.5);
    foRich([...foDF(), ['(u, v) = ‖u − v‖² / ((1 + ‖u‖²)(1 + ‖v‖²)) ', C.white], ['≤ 1', C.now]], 150, 492, { size: 22, a: r4 });
    const r5 = la * Q(S, 2, 'far points', 0.5);
    foRich([['far pair (16,0,0), (1000,0,0): flat gap² 968 256', C.white]], 150, 536, { size: 19, a: r5, w: 400 });
    foRich([...foDF(C.white), [' = 968 256/257 000 257 < 1/8  →  ', C.white], ['bin (7,0,0,0)', C.now]], 150, 568, { size: 19, a: la * Q(S, 2, 'throat bin', 0.5), w: 400 });
    foRich([['Φ(8)=(−63/65,16/65), Φ(1/8)=(+63/65,16/65) → ', C.white], ['bin (7,1,0,0)', C.mag]], 150, 610, { size: 18, a: la * Q(S, 2, 'throat bin', 0.5, 0.5), w: 400 });
    const r7 = la * Q(S, 2, 'the waist reads', 0.5);
    foLean(150, 664, FO_LEAN.kappa_jet_one, r7, { size: 17 });
    foRich([['2-jet of κ(1 + ε) mod ε³:  ⟨', C.white], ['1/2', C.now], [', −1/2, 1/4⟩ = 1/2 − ε/2 + ε²/4', C.white]], 150, 696, { size: 18, a: r7, w: 400 });
    const r8 = la * Q(S, 2, 'the waist reads', 0.5, 0.9);
    foLean(150, 750, FO_LEAN.orthogonal_triad_excess_quarter, r8, { size: 17 });
    foRich([['octant corners 1, 1 + i, 1 + j:  det Gram = 1/4', C.white]], 150, 782, { size: 19, a: r8, w: 400 });
    foTag(150, 816, 'model', la * Q(S, 1, 'a Cayley map', 0.5), 'F₆₄ as the space of an observer');
  }
  /* the solid: the sphere, then the fold onto one octant */
  const sa = a * clamp((u - L1.s + 0.25) / 0.7);
  if (sa > 0.003) {
    const fs = phraseAt(S, 2, 'far points');
    const f1 = ease(clamp((u - fs) / 1.1)), f2 = ease(clamp((u - fs - 1.1) / 0.9)), kz = ease(clamp((u - fs - 0.5) / 1.9));
    const sh = solid('fold', { x: 880, y: 172, w: 920, h: 668, yaw: -2.356 + 0.3 * (1 - kz), pitch: lerp(0.2, 0.55, kz),
      unit: lerp(200, 330, kz), cx: 470, cy: lerp(336, 418, kz), px: true });
    const st = { a: sa, pre: 1 - clamp((u - fs + 0.25) / 0.5), beads: Q(S, 1, 'wraps space onto a sphere', 0.6),
      proj: Q(S, 1, 'wraps space onto a sphere', 0.6, 0.5), chord: Q(S, 2, 'Distances never pass one', 0.4) * (1 - clamp((u - fs + 0.3) / 0.4)),
      patch: clamp((u - fs + 0.45) / 0.5), f1, f2, bins: clamp((u - fs - 2.0) / 0.5), waist: Q(S, 2, 'the waist reads', 0.5) };
    foFoldDraw(sh, st);
    /* labels */
    const pre = st.pre, lab = (v, s, col, dx, dy, al, o = {}) => {
      const an = sh.anchor(v);
      txt(s, an.x + dx, an.y + dy, { size: o.size || 20, fam: o.fam || F.math, w: 700, c: col, a: al * (an.hidden ? 0.35 : 1), align: o.align });
      return an;
    };
    if (pre > 0.003) {
      const ba = sa * pre * st.beads;
      lab(FO_N, '0 · fovea', C.white, 14, -12, ba);
      lab(foSph(1 / 8), 'r = 1/8', C.cyan, 14, 4, ba);
      lab(foSph(1 / 2), '1/2', C.cyan, 16, -6, ba);
      lab(foSph(1), '1 · waist', C.white, 16, 6, ba * (1 - st.chord));
      lab(foSph(2), '2', C.mag, 16, 6, ba);
      lab(foSph(8), '8', C.mag, 14, 2, ba);
      lab(FO_S, '16, 1000 → ∞', C.mag, -16, 26, ba, { align: 'right' });
      const ia = sa * pre * Q(S, 1, 'infinity becomes one pole', 0.5);
      lab(FO_S, 'throat [p : 0] ↦ (−1, 0)', C.mag, 18, 40, ia);
      const ca = sa * st.chord;
      if (ca > 0.003) { const m = sh.anchor([0, 0.8, -0.3]); foRich([...foDF(C.now), [' = 9/25 ≤ 1', C.now]], m.x + 20, m.y + 8, { size: 22, a: ca }); }
    }
    const pa = sa * st.bins;
    if (pa > 0.003) {
      lab(FO_N, '1', C.white, -14, -18, pa, { align: 'right', size: 22 });
      lab([0, 1, 0], '1 + i', C.white, 24, 8, pa, { size: 22 });
      lab([1, 0, 0], '1 + j', C.white, -24, 8, pa, { size: 22, align: 'right' });
      const c0 = sh.anchor([0.06, 0.06, 0.996]), c1 = sh.anchor([0.06, 0.19, 0.98]);
      line(c0.x, c0.y, 1412, 244, C.now, pa * 0.8, 1.5);
      txt('(7,0,0,0) · r = 16, 1000', 1420, 250, { size: 20, fam: F.math, w: 700, c: C.now, a: pa });
      line(c1.x, c1.y, 1432, 298, C.mag, pa * 0.8, 1.5);
      txt('(7,1,0,0) · r = 8 and 1/8', 1440, 304, { size: 20, fam: F.math, w: 700, c: C.mag, a: pa });
    }
    const wa = sa * st.waist;
    if (wa > 0.003) {
      const m = sh.anchor([0.7071, 0.7071, 0]);
      foRich([['waist r = 1 · κ = ', C.now], ['1/2', C.now]], m.x, m.y + 44, { size: 22, a: wa, align: 'center' });
    }
  }
};

/* ======================================================================= */
/*                         scene 2 · FOVEAL SPINOR · PELL BELL               */
/* ======================================================================= */
const SP_ST = { x0: 200, top: 278, dec: 36, tx: 260, tw: 196, gap: 22 };
const spY = g => SP_ST.top + (Math.log10(4) - Math.log10(fnum(g))) * SP_ST.dec;
SCENES.spinor = S => {
  const u = S.u, a = foFade(S), L1 = lineAt(S, 1), L2 = lineAt(S, 2);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean confirms', 'lean'], [2, 'in the model', 'argued']]);
  /* line 0: the foveal shift and the zoom */
  const c0 = a * clamp((u - 0.4) / 0.5) * (1 - clamp((u - L1.s + 0.15) / 0.5));
  if (c0 > 0.003) {
    panel(120, 200, 880, 450, c0, C.cyan, 'FOVEAL SHIFT · 中央凹平移');
    foRich([['p ⊖ a := ', C.white], ['conj(a)', C.now], [' · p', C.white]], 150, 280, { size: 40, a: c0 });
    txt('one quaternion product: integers in, integers out, no division', 150, 318, { size: 18, fam: F.mono, w: 700, c: C.dim, a: c0 });
    const rows = [
      [[['a = (1, 2, 0, 0)', C.white], ['     ‖a‖² = 5', C.dim]], 'needs no division', 0],
      [[['a ⊖ a = (5, 0, 0, 0) ≡ [1 : 0 : 0 : 0]', C.white], ['   focus → fovea', C.now]], 'multiply by the conjugate', 0],
      [[['p = (1, 0, 3, 0)  ↦  (1, −2, 3, −6)', C.white], ['     50 = 5 · 10', C.dim]], 'multiply by the conjugate', 0.5],
      [[['t∞ = (0, 1, 2, −1), w = 0  ↦  (2, 1, 0, −5)', C.mag], ['   30 = 5 · 6', C.dim]], 'multiply by the conjugate', 1.0],
      [[['κ(p, t∞) = 3/5  →  after the shift: 3/5', C.cyan], ['   kept', C.now]], 'every overlap is kept', 0]
    ];
    rows.forEach(([parts, ph, dl], k) => foRich(parts, 150, 376 + 50 * k, { size: 23, a: c0 * Q(S, 0, ph, 0.5, dl) }));
    foTag(150, 630, 'num', c0 * Q(S, 0, 'every overlap is kept', 0.5));
    /* the binary star: first the foveal shift conj(a)·b, a rotation that keeps every overlap (both move to the fovea,
       still 1/1 002 003 002 002 apart); then the separate chart translation u ↦ u − a, which spreads b to the waist */
    panel(1040, 200, 760, 450, c0, C.now, 'BINARY STAR · SHIFT, THEN ZOOM · 双星');
    const z1 = ease(Q(S, 0, 'multiply by the conjugate', 1.4, 0.2)), z2 = ease(Q(S, 0, 'separate chart shift', 0.9));
    const cx = 1162, cy = 436, R = 100;
    ring(cx, cy, R, C.cyan, c0 * 0.8, 2);
    dashed(cx - R - 14, cy, cx + R + 14, cy, C.white, c0 * 0.5, 1.2);
    txt('fovea', cx, cy - R - 22, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: c0 });
    txt('throat', cx, cy + R + 32, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.mag, a: c0 });
    txt('waist', cx + R + 10, cy + 30, { size: 15, fam: F.mono, w: 700, c: C.white, a: c0 * 0.8 });
    const angA = lerp(Math.PI / 2, -Math.PI / 2, z1), angB = lerp(angA + 0.03, 0, z2);
    const A = [cx + R * Math.cos(angA), cy + R * Math.sin(angA)], B = [cx + R * Math.cos(angB), cy + R * Math.sin(angB)];
    foGlow(A[0], A[1], 7, C.now, c0); foGlow(B[0], B[1], 6, C.cyan, c0);
    txt('a', A[0] - 26, A[1] + 7, { size: 20, fam: F.math, w: 700, c: C.now, a: c0 });
    txt('b', B[0] + 14, B[1] - 10, { size: 20, fam: F.math, w: 700, c: C.cyan, a: c0 });
    txt('a = (1000, 0, 0),  b = (1001, 0, 0)', 1330, 270, { size: 19, fam: F.math, w: 700, c: C.white, a: c0 });
    foRich([['before: ', C.dim], ...foDF(C.white), [' = 1/1 002 003 002 002', C.white]], 1330, 310, { size: 19, a: c0 * Q(S, 0, 'Refocusing', 0.5, 0.6) });
    txt('both in the throat bin (7,0,0,0)', 1330, 340, { size: 16, fam: F.mono, w: 700, c: C.mag, a: c0 * Q(S, 0, 'Refocusing', 0.5, 1.0) });
    const sa1 = c0 * clamp((z1 - 0.6) / 0.4);
    foRich([['shift: conj(1 + 1000i)·(1 + 1001i) = ', C.white], ['1 001 001 + i', C.cyan]], 1330, 388, { size: 15, a: sa1, w: 400 });
    foRich([['overlap kept: ', C.dim], ...foDF(C.cyan), [' still 1/1 002 003 002 002', C.cyan]], 1330, 416, { size: 16, a: c0 * Q(S, 0, 'every overlap is kept', 0.5) });
    const za = c0 * clamp((z2 - 0.6) / 0.4);
    txt('zoom: chart shift u ↦ u − a,  b → (1, 0, 0)', 1330, 462, { size: 17, fam: F.math, w: 700, c: C.white, a: za });
    foRich([['after: ', C.dim], ...foDF(C.now), [' = 1/2', C.now], ['   on the waist', C.now, { size: 16 }]], 1330, 506, { size: 24, a: za });
    txt('a chart translation, not an isometry', 1330, 548, { size: 16, fam: F.mono, w: 700, c: C.dim, a: za });
    foTag(1330, 630, 'num', c0 * Q(S, 0, 'every overlap is kept', 0.5));
  }
  /* line 1: the staircase */
  const s1 = a * clamp((u - L1.s + 0.1) / 0.5);
  if (s1 > 0.003) {
    panel(120, 200, 1060, 370, s1, C.cyan, 'RATIONAL BELL STAIRCASE · 有理贝尔阶梯');
    const xr = SP_ST.tx + 4 * (SP_ST.tw + SP_ST.gap);
    dashed(SP_ST.x0, SP_ST.top, xr, SP_ST.top, C.white, s1 * 0.7, 1.5);
    txt('classical bound ⟨C⟩ = 2 · gap 4', SP_ST.x0, SP_ST.top - 12, { size: 17, fam: F.math, w: 700, c: C.white, a: s1 * 0.85 });
    txt('gap 8 − ⟨C⟩² = 4/c²  (log scale)', xr, SP_ST.top - 12, { size: 15, fam: F.mono, w: 700, align: 'right', c: C.dim, a: s1 });
    const ceilY = spY(SP_PELL[3].gap) + 30, ca = s1 * Q(S, 1, 'toward root eight', 0.6);
    line(SP_ST.x0, ceilY, xr, ceilY, C.lean, s1 * (0.35 + 0.6 * ca), 2.5);
    txt('⋯', SP_ST.tx - 34, ceilY - 8, { size: 22, fam: F.math, w: 700, c: C.lean, a: s1 });
    txt('ceiling  ⟨C⟩² = 8  (2√2 = √8)', SP_ST.x0 + 30, ceilY + 24, { size: 17, fam: F.math, w: 700, c: C.lean, a: s1 * (0.5 + 0.5 * ca) });
    let prevY = SP_ST.top;
    SP_PELL.forEach((r, k) => {
      const ka = s1 * Q(S, 1, k === 0 ? 'fourteen fifths' : 'Bell staircase', 0.4, k === 0 ? 0 : 1.2 + 0.7 * k);
      if (ka <= 0.003) return;
      const y = spY(r.gap), x0 = SP_ST.tx + k * (SP_ST.tw + SP_ST.gap), x1 = x0 + SP_ST.tw;
      const last = k === 3 || s1 * Q(S, 1, 'Bell staircase', 0.4, 1.2 + 0.7 * (k + 1)) <= 0.003;
      line(x0 - SP_ST.gap, prevY, x0, y, C.cyan, ka * 0.6, 2);
      line(x0, y, x1, y, last ? C.now : C.cyan, ka, 5);
      txt(fstr(r.C), (x0 + x1) / 2, y - 14, { size: 26, fam: F.math, w: 700, align: 'center', c: last ? C.now : C.cyan, a: ka });
      txt(`8 − 4/${r.c * r.c}`, (x0 + x1) / 2, y + 24, { size: 15, fam: F.math, w: 700, align: 'center', c: C.dim, a: ka });
      prevY = y;
    });
    panel(1220, 200, 580, 370, s1, C.cyan, 'PELL ROTORS (a, a + 1, c) · 佩尔旋子');
    SP_PELL.forEach((r, k) => {
      const ka = s1 * Q(S, 1, k === 0 ? 'fourteen fifths' : 'Bell staircase', 0.4, k === 0 ? 0 : 1.2 + 0.7 * k);
      txt(`(${r.a}, ${r.b}, ${r.c})`, 1250, 282 + 46 * k, { size: 22, fam: F.math, w: 700, c: C.white, a: ka });
      txt(`⟨C⟩ = ${fstr(r.C)}`, 1530, 282 + 46 * k, { size: 22, fam: F.math, w: 700, c: C.cyan, a: ka });
    });
    foRich([['⟨C⟩ = 2(a + b)/c,  ⟨C⟩² = 8 − 4/c²', C.white]], 1250, 470, { size: 19, a: s1 * Q(S, 1, 'toward root eight', 0.5), w: 400 });
    txt('c(k + 1) = 6 c(k) − c(k − 1)', 1250, 506, { size: 17, fam: F.math, w: 400, c: C.dim, a: s1 * Q(S, 1, 'toward root eight', 0.5) });
    foTag(1250, 548, 'num', s1 * Q(S, 1, 'toward root eight', 0.5));
  }
  /* line 2: the Lean ceiling (left) and, apart from it, the model's pinched (3,4,5) rotor (right) */
  const l2 = a * Q(S, 2, 'Lean confirms', 0.5);
  if (l2 > 0.003) {
    panel(120, 600, 800, 230, l2, C.lean, 'CANONICAL CHSH WITNESS CEILING · 典范 CHSH 算符上限');
    foLean(150, 664, FO_LEAN.sqrt_two_bell, l2, { size: 17 });
    foRich([['(2√2)² = 8  in ℚ(√2)', C.white]], 150, 698, { size: 20, a: l2, w: 400 });
    foLean(150, 748, FO_LEAN.bell_chsh_state_expectation_is_greatest, l2 * Q(S, 2, 'canonical CHSH', 0.5), { size: 17 });
    foRich([['max over PSD Tr=1 two-qubit ρ of Re tr(ρ · chshOperator) = 2√2', C.white]], 150, 782, { size: 20, a: l2 * Q(S, 2, 'canonical CHSH', 0.5), w: 400 });
  }
  const e2 = a * Q(S, 2, 'past four sevenths', 0.5, -0.6);
  if (e2 > 0.003) {
    panel(960, 600, 840, 230, e2, C.argued, 'MODEL · THE (3,4,5) ROTOR PINCHED BY η · (3,4,5) 旋子的捏合');
    const X0 = 1010, X1 = 1500, Y = v => 800 - (v - 1.2) / 1.8 * 150, Xe = e => lerp(X0, X1, e);
    line(X0, 800, X1, 800, C.dim, e2, 1.5);
    dashed(X0, Y(2), X1, Y(2), C.white, e2 * 0.7, 1.4);
    dashed(X0, Y(2 * Math.SQRT2), X1, Y(2 * Math.SQRT2), C.dim, e2 * 0.7, 1.4);   /* reference only: the Lean ceiling is the left card */
    txt('2', X0 - 12, Y(2) + 6, { size: 16, fam: F.math, w: 700, align: 'right', c: C.white, a: e2 });
    txt('2√2', X0 - 12, Y(2 * Math.SQRT2) + 6, { size: 16, fam: F.math, w: 700, align: 'right', c: C.dim, a: e2 });
    const ec = fnum(SP_ETA_C);
    line(Xe(0), Y(2.8), Xe(ec), Y(2), C.cyan, e2, 3.5);
    line(Xe(ec), Y(2), Xe(1), Y(1.4), C.dim, e2, 3.5);
    txt('η = 0', X0, 822, { size: 15, fam: F.math, w: 700, c: C.dim, a: e2 });
    txt('1', X1, 822, { size: 15, fam: F.math, w: 700, align: 'center', c: C.dim, a: e2 });
    const m = clamp((u - phraseAt(S, 2, 'past four sevenths') + 0.6) / 2.2), et = ease(m);
    foGlow(Xe(et), Y(2.8 - 1.4 * et), 6, C.now, e2);
    const ca = e2 * clamp((et - ec + 0.02) / 0.06);
    ring(Xe(ec), Y(2), 10, C.now, ca, 2.5);
    foRich([['η', C.now], ['c', C.now, { sub: true }], [' = 4/7', C.now]], Xe(ec) + 14, Y(2) - 14, { size: 19, a: ca });
    txt('Bell', Xe(0.12), Y(2.2), { size: 15, fam: F.mono, w: 700, c: C.cyan, a: e2 * 0.9 });
    txt('classical', Xe(0.6), Y(1.42), { size: 15, fam: F.mono, w: 700, c: C.dim, a: e2 * 0.9 });
    foRich([['⟨C⟩', C.white], ['η', C.white, { sub: true }], [' = (7/5)(2 − η)', C.white]], 1530, 666, { size: 19, a: e2, w: 400 });
    foRich([['η = 0: 14/5', C.cyan]], 1530, 700, { size: 18, a: e2, w: 400 });
    foRich([['η = 4/7: 2', C.now]], 1530, 732, { size: 18, a: ca, w: 400 });
    foRich([['η = 1: 7/5', C.dim]], 1530, 764, { size: 18, a: e2 * clamp((et - 0.95) / 0.05), w: 400 });
    foTag(1530, 812, 'model', e2, '(3,4,5) rotor η line');
  }
};

/* ======================================================================= */
/*                         scene 3 · WORLD OPERATOR 64 = 8 + 56              */
/* ======================================================================= */
/* the model's damping η runs 0 → 1/3 → 4/7 → 1 and parks on each stop; between stops it is a decimal. Only the last
   stop, η = 1, is the complete record projection that Lean checks; 0 < η < 1 is a model interpolation */
function omEta(S) {
  const s1 = ease(Q(S, 1, 'one minus eta', 1.2, 0.2)), s2 = ease(Q(S, 1, 'orthogonal projection', 1.2, 0.4)), s3 = ease(Q(S, 2, 'always makes one', 1.4));
  const v = s3 > 0 ? lerp(4 / 7, 1, s3) : s2 > 0 ? lerp(1 / 3, 4 / 7, s2) : lerp(0, 1 / 3, s1);
  const k = s3 >= 1 ? 3 : s3 > 0 ? -1 : s2 >= 1 ? 2 : s2 > 0 ? -1 : s1 >= 1 ? 1 : s1 > 0 ? -1 : 0;
  return { v, k };
}
/* one prism per entry of Ω, as tall as its weight; a zero entry (every off-diagonal one at η = 1, all of them before
   the rise) gets no prism, so only the grey base plane stands there. Positive weights keep a legible 0.02 floor */
function omRelief(sh, eta, rise, a) {
  sh.begin();
  const V = [], Fc = [], col = [], s = 0.42, H = 11.2;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const w = (i === j ? 1 / 8 : (1 - eta) / 8) * rise;
    if (w <= 1e-6) continue;
    const X = j - 3.5, Y = 3.5 - i, h = Math.max(0.02, H * w), b = V.length;
    for (const [dx, dy] of [[-s, -s], [s, -s], [s, s], [-s, s]]) V.push([X + dx, Y + dy, 0]);
    for (const [dx, dy] of [[-s, -s], [s, -s], [s, s], [-s, s]]) V.push([X + dx, Y + dy, h]);
    Fc.push([b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7], [b + 3, b + 2, b + 1, b]);
    for (let f = 0; f < 6; f++) col.push(i === j ? C.mag : C.cyan);
  }
  if (V.length > 0) sh.poly('relief', { vertices: V, faces: Fc }, { colors: col, edges: C.white });
  sh.fan([[-4.2, -4.2, 0], [4.2, -4.2, 0], [4.2, 4.2, 0], [-4.2, 4.2, 0]], { fill: C.dim, alpha: 0.12, color: C.dim, width: 1, strokeAlpha: 0.6 });
  sh.end(a);
}
SCENES.omega = S => {
  const u = S.u, a = foFade(S), L1 = lineAt(S, 1), L2 = lineAt(S, 2);
  badgeQ(S, [[0, null, 'argued'], [1, null, 'argued'], [1, 'Lean confirms', 'lean'], [2, null, 'argued'], [2, 'coherence squared', 'computed']]);
  const E = omEta(S), eta = E.v, rise = ease(at(S, 0, 1.4, 0.2));
  /* the relief of Ω(ψ_uni, η) */
  const sa = a * clamp((u - 0.3) / 0.6);
  const sh = solid('omega', { x: 100, y: 172, w: 960, h: 668, yaw: -0.78 + 0.22 * clamp(u / S.d), pitch: 0.62, unit: 64, cx: 480, cy: 372, px: true });
  omRelief(sh, eta, rise, sa);
  /* at complete pinching (η = 1) the 56 off-diagonal weights are exactly 0 (the zero test of omRelief; the rise is
     over by then): the leader points at the bare base plane, and the longer label ends at the shot's edge (x 1060) */
  const pinched = (1 - eta) / 8 <= 1e-6;
  const d = sh.anchor([3.5, -3.5, 1.4]), o = sh.anchor([1.5, 3.5, pinched ? 0 : Math.max(0.02, 1.4 * (1 - eta) * rise)]), q0 = sh.anchor([-3.5, 3.5, 1.4]);
  const da = sa * Q(S, 0, 'eight diagonal gravity slots', 0.5), oa = sa * Q(S, 0, 'fifty-six quantum bridges', 0.5);
  if (da > 0.003) { line(d.x, d.y, d.x + 70, d.y + 70, C.mag, da, 1.5); txt('8 diagonal · GR', d.x + 76, d.y + 82, { size: 22, fam: F.mono, w: 700, c: C.mag, a: da }); }
  if (oa > 0.003) {
    const oc = pinched ? C.dim : C.cyan, ol = pinched ? '56 bridges = 0 (pinched)' : '56 bridges · QM';
    const ox = Math.min(806, 1060 - tw(ol, 22, F.mono, 700));
    line(o.x, o.y, ox - 6, 262, oc, oa, 1.5);
    txt(ol, ox, 256, { size: 22, fam: F.mono, w: 700, c: oc, a: oa });
  }
  if (da > 0.003) txt('row 0', q0.x - 96, q0.y + 10, { size: 15, fam: F.mono, w: 700, c: C.dim, a: da });
  /* the operator */
  const pa = a * clamp((u - 0.5) / 0.5);
  panel(1090, 182, 710, 196, pa, C.argued, 'WORLD OPERATOR Ω(ψ, η) · 8 × 8 世界算符');
  foRich([['Ω(i, i) = ψ(i)²/N²', C.mag], ['   8 GR: clock rates, volumes', C.dim, { size: 16 }]], 1116, 244, { size: 23, a: pa * Q(S, 0, 'eight diagonal gravity slots', 0.5) });
  foRich([['Ω(i, j) = (1 − η) ψ(i)ψ(j)/N²', C.cyan], ['   56 QM', C.dim, { size: 16 }]], 1116, 286, { size: 23, a: pa * Q(S, 0, 'fifty-six quantum bridges', 0.5) });
  foRich([['64 = 8 ⊕ 56 · Tr Ω = 1 · seed ψ = (1, …, 1), N² = 8', C.white]], 1116, 326, { size: 18, a: pa * Q(S, 0, 'fifty-six quantum bridges', 0.5, 0.6), w: 400 });
  foTag(1116, 362, 'model', pa, 'one operator for state and metric');
  /* Lean: the complete record pinching (η = 1) is an orthogonal projection; the 1 − η damping is not under this card */
  const la = a * Q(S, 1, 'Lean confirms', 0.5);
  panel(1090, 394, 710, 132, la, C.lean, 'COMPLETE PINCHING η = 1 = PROJECTION · 完整捏合即投影');
  foLean(1116, 452, FO_LEAN.unread_state_orthogonal_projection, la, { size: 16 });
  foRich([['complete record P, η = 1:  unread(X) = Σ P(k) X P(k)', C.white]], 1116, 484, { size: 17, a: la * Q(S, 1, 'complete pinching', 0.5), w: 400 });
  foRich([['idempotent, self-adjoint:  ‖X‖² = ‖unread X‖² + ‖X − unread X‖²', C.white]], 1116, 510, { size: 17, a: la * Q(S, 1, 'orthogonal projection', 0.5), w: 400 });
  /* the model's damping and the complementarity circle on the uniform seed */
  const ca = a * Q(S, 1, 'one minus eta', 0.5);
  if (ca > 0.003) {
    panel(1090, 542, 710, 292, ca, C.now, 'MODEL · 1 − η DAMPING & ENDPOINTS (0 ≤ η ≤ 1) · 阻尼与端点');
    const cx = 1124, cy = 808, R = 216, circ = a * Q(S, 2, 'coherence squared', 0.6);
    const ex = 1 - eta, ey = Math.sqrt(Math.max(0, eta * (2 - eta)));
    line(cx, cy, cx + R + 10, cy, C.dim, ca, 1.2); line(cx, cy, cx, cy - R - 10, C.dim, ca, 1.2);
    if (circ > 0.003) { ctx.save(); ctx.globalAlpha = circ; ctx.strokeStyle = C.white; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, 0); ctx.stroke(); ctx.restore(); }
    const P = [cx + R * ex, cy - R * ey];
    line(cx, cy, P[0], cy, C.cyan, ca, 5);
    line(P[0], cy, P[0], P[1], C.mag, ca, 5);
    line(cx, cy, P[0], P[1], C.now, ca * (0.4 + 0.6 * circ), 2);
    foGlow(P[0], P[1], 6, C.now, ca);
    txt('1 − η', cx + R * ex / 2, cy + 22, { size: 16, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ca * (ex > 0.18 ? 1 : 0) });
    txt('√(η(2 − η))', P[0] + 10, cy - R * ey / 2 + 6, { size: 16, fam: F.math, w: 700, c: C.mag, a: ca * (ey > 0.3 ? 1 : 0) });
    const parked = E.k >= 0, es = parked ? OM_STOPS[E.k] : null;
    foRich([['η = ', C.now], [parked ? fstr(es) : `≈ ${eta.toFixed(2)}`, C.now]], 1400, 600, { size: 32, a: ca });
    foRich([['P = 1/8 + 7/8 (1 − η)² = ', C.cyan], [parked ? fstr(omPurity(es)) : '…', C.cyan]], 1400, 640, { size: 18, a: ca });
    foRich([['S = 7/8 · η(2 − η) = ', C.mag], [parked ? fstr(omEntropy(es)) : '…', C.mag]], 1400, 670, { size: 18, a: ca });
    foRich([['P + S = 1', C.white]], 1400, 700, { size: 18, a: ca });
    foRich([['(1 − η)² + η(2 − η) = 1', C.white]], 1400, 742, { size: 22, a: circ });
    txt('coherence² + curvature', 1400, 766, { size: 15, fam: F.mono, w: 700, c: C.dim, a: circ });
    const dampTag = E.k === 3 ? 'η = 1 endpoint: coincides with complete pinching'
      : E.k === 0 ? 'η = 0 endpoint: identity (0 < η < 1 not a projection)'
      : '0 < η < 1: (1 − η) damping not a projection';
    foTag(1400, 796, 'model', ca, dampTag, { right: 1784 });
    foTag(1616, 766, 'num', circ, 'uniform seed');
  }
};

/* ======================================================================= */
/*                        scene 4 · UV/IR · CLOCK · BOUNCE                   */
/* ======================================================================= */
SCENES.horizon = S => {
  const u = S.u, a = foFade(S), L1 = lineAt(S, 1), L2 = lineAt(S, 2);
  badgeQ(S, [[0, null, 'computed'], [0, 'Lean confirms', 'lean'], [1, null, 'argued'], [2, null, 'argued']]);
  const dimA = 1 - 0.4 * clamp((u - L1.s) / 0.6), dimB = 1 - 0.4 * clamp((u - L2.s) / 0.6);
  /* A · UV ↔ IR */
  const pa = a * clamp((u - 0.4) / 0.5) * dimA;
  panel(120, 200, 545, 632, pa, C.cyan, 'UV ↔ IR · 紫外与红外');
  if (pa > 0.003) {
    const cx = 330, cy = 410, R = 130, sw = ease(Q(S, 0, 'swaps huge and tiny', 1.4, 0.3));
    ring(cx, cy, R, C.cyan, pa, 2);
    dashed(cx - R - 20, cy, cx + R + 20, cy, C.white, pa * 0.6, 1.2);
    foGlow(cx, cy - R, 5, C.cyan, pa); foGlow(cx, cy + R, 5, C.mag, pa);
    txt('0 · IR', cx, cy - R - 16, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: pa });
    txt('∞ · UV throat', cx, cy + R + 30, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.mag, a: pa });
    txt('waist |k| = 1', cx + R + 24, cy + 5, { size: 14, fam: F.mono, w: 700, c: C.white, a: pa * 0.8 });
    const th = Math.atan2(8 / 17, 15 / 17), aIR = -Math.PI / 2 + th, aUV = Math.PI / 2 - th, an = lerp(aIR, aUV, sw);
    const P = [cx + R * Math.cos(an), cy + R * Math.sin(an)];
    dashed(cx + R * Math.cos(aIR), cy + R * Math.sin(aIR), cx + R * Math.cos(aUV), cy + R * Math.sin(aUV), C.now, pa * 0.4 * sw, 1.2);
    foGlow(P[0], P[1], 7, C.now, pa);
    txt(sw < 0.5 ? 'k = (1/4, 0, 0)' : 'k = (4, 0, 0)', P[0] + 14, P[1] + (sw < 0.5 ? -6 : 22), { size: 17, fam: F.math, w: 700, c: C.now, a: pa });
    /* the Euclidean fold (NUM), then the Minkowski inversion law with its non-null domain (LEAN) */
    const ra = pa * Q(S, 0, 'swaps huge and tiny', 0.5);
    foRich([['(1/4, 0, 0): to 0 ', C.cyan], ['1/17', C.cyan], ['  · to ∞ ', C.mag], ['16/17', C.mag]], 150, 604, { size: 18, a: ra, w: 400 });
    foRich([['(4, 0, 0):   to 0 ', C.cyan], ['16/17', C.cyan], [' · to ∞ ', C.mag], ['1/17', C.mag]], 150, 632, { size: 18, a: ra * clamp((sw - 0.6) / 0.4), w: 400 });
    foRich([...foDF(C.white), ['(k, 0) + ', C.white], ...foDF(C.white), ['(k, ∞) = 1 · |k| = 3: 1/10 < 1/8', C.white]], 150, 662, { size: 17, a: ra * clamp((sw - 0.6) / 0.4), w: 400 });
    foTag(150, 694, 'num', ra * clamp((sw - 0.6) / 0.4), 'Euclidean fold: the 16/17 ↔ 1/17 swap');
    const la = pa * Q(S, 0, 'Lean confirms', 0.5);
    foLean(150, 740, FO_LEAN.conformalInv_diff_normSq, la, { size: 16 });
    foRich([['q(Ix − Iy) = q(x − y) / (q(x) q(y))', C.white]], 150, 772, { size: 19, a: la * Q(S, 0, 'distance law', 0.5) });
    foRich([['for ', C.dim], ['q(x) ≠ 0, q(y) ≠ 0', C.white], ['  (off the light cone)', C.dim]], 150, 798, { size: 17, a: la * Q(S, 0, 'off the light cone', 0.5, -0.3), w: 400 });
    foRich([['I(x) = x/q(x),  q the Minkowski square', C.dim]], 150, 822, { size: 15, a: la * Q(S, 0, 'distance law', 0.5, 0.3), w: 400 });
  }
  /* B · the Walsh slice */
  const pb = a * Q(S, 1, 'a clock frozen', 0.5) * dimB;
  panel(688, 200, 545, 632, pb, C.cyan, 'WALSH SLICE · 沃尔什切片');
  if (pb > 0.003) {
    const cs = 22, g0 = [712, 300], g1 = [966, 300], wk = Q(S, 1, 'Walsh basis', 0.6);
    /* three strict phases from tPin: all 64 cells at full J₈/8 weight (unpinA); the 56 off-diagonals fading (pinchingA:
       in-progress labels only, no completed equality, no P, S numbers, no clock claim); the pinched endpoint I₈/8 (pinA),
       which fades in only once every off-diagonal cell has reached 0 */
    const tPin = phraseAt(S, 1, 'once pinched'), pinGrid = clamp((u - tPin) / 0.45);
    const unpinA = pinGrid <= 0 ? 1 : 0;
    const pinchingA = pinGrid > 0 && pinGrid < 1 ? 1 : 0;
    const pinA = pinGrid >= 1 ? clamp((u - tPin - 0.45) / 0.25) : 0;
    txt('own basis |e₀⟩⟨e₀|', g0[0], g0[1] - 16, { size: 16, fam: F.math, w: 700, c: C.white, a: pb });
    /* the header names the matrix in the grid: J₈/8 (all 64 entries 1/8) before the pinching, I₈/8 after it */
    txt('Walsh H₈ρH₈/8 = J₈/8', g1[0], g1[1] - 16, { size: 16, fam: F.math, w: 700, c: C.white, a: pb * wk * unpinA });
    txt('pinching off-diagonals…', g1[0], g1[1] - 16, { size: 16, fam: F.math, w: 700, c: C.cyan, a: pb * wk * pinchingA });
    txt('pinched Φ(H₈ρH₈/8) = I₈/8', g1[0], g1[1] - 16, { size: 16, fam: F.math, w: 700, c: C.mag, a: pb * wk * pinA });
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const x0 = g0[0] + j * cs, y0 = g0[1] + i * cs, x1 = g1[0] + j * cs;
      foRect(x0 + 1, y0 + 1, cs - 2, cs - 2, C.dim, pb * 0.6, 1);
      if (i === 0 && j === 0) fillBox(x0 + 2, y0 + 2, cs - 4, cs - 4, C.now, pb * 0.9);
      foRect(x1 + 1, y0 + 1, cs - 2, cs - 2, C.dim, pb * wk * 0.6, 1);
      const keep = i === j ? 1 : 1 - pinGrid;
      if (keep > 0) fillBox(x1 + 2, y0 + 2, cs - 4, cs - 4, i === j ? C.mag : C.cyan, pb * wk * 0.6 * keep);
    }
    txt('P = 1 · S = 0', g0[0], 512, { size: 18, fam: F.math, w: 700, c: C.now, a: pb });
    txt('clock stopped', g0[0], 538, { size: 15, fam: F.mono, w: 700, c: C.dim, a: pb });
    txt('unpinched: P = 1 · S = 0', g1[0], 512, { size: 16, fam: F.math, w: 700, c: C.white, a: pb * wk * unpinA });
    txt('off-diagonals → 0', g1[0], 512, { size: 16, fam: F.math, w: 700, c: C.dim, a: pb * wk * pinchingA });
    txt('pinched: P = 1/8', g1[0], 512, { size: 18, fam: F.math, w: 700, c: C.mag, a: pb * wk * pinA });
    txt('S = 7/8 · clock runs (MODEL)', g1[0], 538, { size: 14, fam: F.mono, w: 700, c: C.mag, a: pb * wk * pinA });
    /* the Walsh rows of H₈ as ticks of a clock */
    const hy = 590, hs = 19, ha = pb * wk;
    txt('rows of H₈: the Walsh ticks', 712, hy - 10, { size: 15, fam: F.mono, w: 700, c: C.dim, a: ha });
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const v = hzWalsh(i, j), lit = i <= Math.floor(8 * clamp((u - phraseAt(S, 1, 'Walsh basis') - 0.2) / 2.4));
      fillBox(712 + j * hs * 1.6, hy + i * hs, hs * 1.6 - 2, hs - 3, v > 0 ? C.white : C.dim, ha * (v > 0 ? 0.7 : 0.35) * (lit ? 1 : 0.35));
    }
    fillBox(712 + 8 * hs * 1.6 + 14, hy + 2, 18, hs - 5, C.white, ha * 0.7);
    txt('+1', 712 + 8 * hs * 1.6 + 40, hy + 14, { size: 14, fam: F.mono, w: 700, c: C.white, a: ha });
    fillBox(712 + 8 * hs * 1.6 + 14, hy + hs + 4, 18, hs - 5, C.dim, ha * 0.35);
    txt('−1', 712 + 8 * hs * 1.6 + 40, hy + hs + 16, { size: 14, fam: F.mono, w: 700, c: C.dim, a: ha });
    txt('each row: one Walsh function,', 712 + 8 * hs * 1.6 + 14, hy + 80, { size: 14, fam: F.mono, w: 700, c: C.dim, a: ha });
    txt('a tick pattern of the clock', 712 + 8 * hs * 1.6 + 14, hy + 100, { size: 14, fam: F.mono, w: 700, c: C.dim, a: ha });
    foTag(712, 790, 'num', pb * wk * (unpinA + pinA), 'P and S');
    foTag(712, 822, 'model', pb, 'Walsh pointer clock: slice-relative time');
  }
  /* C · the horizon and the throat */
  const pc = a * Q(S, 2, 'a horizon', 0.5);
  panel(1256, 200, 545, 632, pc, C.mag, 'HORIZON · 视界');
  if (pc > 0.003) {
    foRich([['η = 1:  ', C.white], ['P', C.cyan], ['min', C.cyan, { sub: true }], [' = 1/8', C.cyan], ['  ·  ', C.white], ['S', C.mag], ['max', C.mag, { sub: true }], [' = 7/8', C.mag]], 1282, 262, { size: 21, a: pc });
    foRich([['P = 1/8 > 0 · linear S = 56/64', C.dim]], 1340, 292, { size: 15, a: pc * Q(S, 2, 'purity floors', 0.5) });
    foTag(1282, 322, 'model', pc, 'horizon as η = 1, uniform seed');
    foTag(1282, 352, 'num', pc * Q(S, 2, 'purity floors', 0.5), 'P and S on that seed');
    const X0 = 1300, X1 = 1760, xc = (X0 + X1) / 2, sx = (X1 - X0) / 4.6, Y = R => 690 - (R - 2) * 52;
    const Rs = s => 1 + Math.cosh(s);
    line(X0, Y(2), X1, Y(2), C.dim, pc * 0.6, 1);
    curve(t => { const s = -2.3 + 4.6 * t; return [xc + s * sx, Y(Math.min(6.2, Rs(s)))]; }, 120, C.white, pc, 2.5);
    ring(xc, Y(2), 9, C.lean, pc, 2.5);
    txt('throat  R = 2M at r = M/2', xc, Y(2) + 32, { size: 16, fam: F.math, w: 700, align: 'center', c: C.lean, a: pc });
    txt('outside', X1, Y(2) - 46, { size: 14, fam: F.mono, w: 700, align: 'right', c: C.white, a: pc });
    txt('r > M/2', X1, Y(2) - 26, { size: 14, fam: F.mono, w: 700, align: 'right', c: C.white, a: pc });
    txt('mirror', X0, Y(2) - 46, { size: 14, fam: F.mono, w: 700, c: C.white, a: pc });
    txt('r < M/2', X0, Y(2) - 26, { size: 14, fam: F.mono, w: 700, c: C.white, a: pc });
    txt('areal radius R(r) = r (1 + M/2r)²', X0, 380, { size: 15, fam: F.math, w: 700, c: C.dim, a: pc });
    /* the fall: in from the outside, through the throat, out on the mirror sheet */
    const fall = clamp((u - phraseAt(S, 2, 'the fall bounces') + 1.8) / 3.6), s = 2.1 - 4.2 * ease(fall), bp = [xc + s * sx, Y(Rs(s))];
    foGlow(bp[0], bp[1], 7, C.now, pc * clamp(fall * 8));
    const bo = pc * Q(S, 2, 'the fall bounces', 0.5);
    if (bo > 0.003) { arrow(xc + 26, Y(2.05) - 2, xc + 70, Y(2.2) - 8, C.now, bo, 2); arrow(xc - 26, Y(2.05) - 2, xc - 70, Y(2.2) - 8, C.now, bo, 2); }
    foLean(1282, 760, FO_LEAN.isotropic_schwarzschild_throat_and_inversion_isometry, pc * Q(S, 2, 'entropy caps', 0.5), { size: 13 });
    foRich([['M, r > 0, I(r) = M²/4r:  R(I r) = R(r),  I(I r) = r,  R ≥ 2M', C.white]], 1282, 792, { size: 14, a: pc * Q(S, 2, 'entropy caps', 0.5, 0.3), w: 400 });
    foTag(1282, 822, 'model', bo, 'the bounce reading');
  }
};

/* ======================================================================= */
/*                              scene 5 · U64 SILICON                        */
/* ======================================================================= */
SCENES.silicon = S => {
  const u = S.u, a = foFade(S), L1 = lineAt(S, 1), L2 = lineAt(S, 2);
  badgeQ(S, [[0, null, 'computed'], [1, null, 'argued'], [2, 'one addition', 'computed']]);
  /* the mask */
  const pa = a * clamp((u - 0.4) / 0.5);
  panel(120, 200, 600, 632, pa, C.mag, 'OmegaMask64 · 对角掩码');
  if (pa > 0.003) {
    txt(siHex(SI_MASK), 150, 270, { size: 34, fam: F.mono, w: 700, c: C.white, a: pa * Q(S, 0, 'sixty-four-bit word', 0.5), ls: 1 });
    const cs = 52, gx = 212, gy = 300, dm = Q(S, 0, 'diagonal mask', 0.5), rb = Q(S, 0, 'the rest are bridges', 0.5);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const x = gx + j * cs, y = gy + i * cs, on = i === j;
      foRect(x + 2, y + 2, cs - 4, cs - 4, C.dim, pa * 0.6, 1);
      fillBox(x + 3, y + 3, cs - 6, cs - 6, on ? C.mag : C.cyan, pa * (on ? 0.55 * dm : 0.22 * rb));
      txt(on ? '1' : '0', x + cs / 2, y + cs / 2 + 8, { size: 22, fam: F.mono, w: 700, align: 'center', c: on ? C.white : C.dim, a: pa * (on ? 0.4 + 0.6 * dm : 0.5) });
      if (i === 0 || j === 0) { /* bit numbers on the first row and column */
        if (i === 0) txt(String(j), x + cs / 2, gy - 8, { size: 13, fam: F.mono, w: 700, align: 'center', c: C.dim, a: pa });
        if (j === 0) txt(String(8 * i), gx - 10, y + cs / 2 + 5, { size: 13, fam: F.mono, w: 700, align: 'right', c: C.dim, a: pa });
      }
    }
    txt('bit 8i + j  ↔  slot (i, j), not its value', 150, 746, { size: 19, fam: F.math, w: 700, c: C.white, a: pa });
    foRich([['popcount: mask ', C.white], ['8', C.mag], [' · ~mask ', C.white], [String(siPop(~SI_MASK & SI_ALL)), C.cyan], [' · 8 + 56 = 64', C.white]], 150, 782, { size: 19, a: pa * rb, w: 400 });
    foTag(150, 816, 'num', pa * rb);
    foTag(400, 816, 'model', pa, 'a slot bitboard');
  }
  /* KleinAddr64 (§38.20 Mode B): bit [63] spinor sheet parity, bits [62:60] octant, bits [59:0] ten 6-bit radix-64
     throat slots g0 … g9; the colours come from the masks that FILM.init checks */
  const ka = a * Q(S, 1, 'Klein address', 0.5);
  panel(750, 200, 1050, 300, ka, C.argued, 'KleinAddr64 · 克莱因地址');
  if (ka > 0.003) {
    const bx = 770, by = 276, bw = 15.75, gl = clamp((u - phraseAt(S, 1, 'ten zoom generations') + 0.4) / 2.2);
    const fp = Q(S, 1, 'spinor sheet parity', 0.5), fo = Q(S, 1, 'three on the octant', 0.5), fg = Q(S, 1, 'ten zoom generations', 0.5);
    for (let b = 0; b < 64; b++) {
      const pos = 63 - b, x = bx + b * bw, bit = 1n << BigInt(pos);
      let col = C.dim, al = 0.35;
      if (bit & SI_PARITY) { col = C.vio; al = 0.25 + 0.65 * fp; }
      else if (bit & SI_OCTANT) { col = C.mag; al = 0.25 + 0.55 * fo; }
      else { const gnr = Math.floor((59 - pos) / 6); col = gnr % 2 ? C.white : C.cyan; al = 0.35 + 0.4 * (gl * 10 > gnr ? 1 : 0); if (Math.floor(gl * 10) === gnr && gl < 1) { col = C.now; al = 0.9; } }
      fillBox(x + 1, by, bw - 2, 40, col, ka * al);
    }
    /* header labels: parity on the upper row with a tick down to bit 63, the octant over a bracket on bits 62–60 */
    txt('sheet parity [63]', bx, by - 32, { size: 13, fam: F.mono, w: 700, c: C.vio, a: ka * fp });
    line(bx + bw / 2, by - 27, bx + bw / 2, by - 2, C.vio, ka * fp, 1.4);
    txt('octant [62:60]', bx + bw + 3, by - 10, { size: 13, fam: F.mono, w: 700, c: C.mag, a: ka * fo });
    line(bx + bw + 1, by - 3, bx + 4 * bw - 1, by - 3, C.mag, ka * fo, 2);
    txt('0', bx + 64 * bw - 2, by - 8, { size: 13, fam: F.mono, w: 700, align: 'right', c: C.dim, a: ka });
    for (let g = 0; g < 10; g++) txt(`g${g}`, bx + (4 + 6 * g + 3) * bw, by + 62, { size: 14, fam: F.mono, w: 700, align: 'center', c: g % 2 ? C.white : C.cyan, a: ka * fg });
    txt('[59:0]  ten 6-bit radix-64 throat slots', bx + 4 * bw, by + 82, { size: 13, fam: F.mono, w: 700, c: C.cyan, a: ka * fg });
    foRich([['1 + 3 + 10 × 6 = 64', C.white]], 770, 404, { size: 24, a: ka * fg });
    foRich([['each 6-bit generation picks 1 of 64 radix slots:  ', C.white], ...foPow('64', '10', C.white), [' = ', C.white], ...foPow('2', '60', C.white), [' = ', C.white], [foGroup((1n << 60n).toString()), C.cyan]], 770, 440, { size: 17, a: ka * Q(S, 1, 'ten zoom generations', 0.5, 0.8), w: 400 });
    foTag(770, 478, 'model', ka, 'an engineering sketch: parity, octant, 10 radix-64 slots');
  }
  /* PrimeSWAR64 (§38.20 Mode C): header [63:60], then six 10-bit lanes, each a guard bit over a 9-bit exponent */
  const sa = a * Q(S, 2, 'Six prime exponents', 0.5);
  panel(750, 520, 1050, 312, sa, C.cyan, 'PrimeSWAR64 · 素数指数并行字');
  if (sa > 0.003) {
    const lx = 1010, lw = 118, gw = 58, rows = [[360, '360 = 2³·3²·5'], [1001, '1001 = 7·11·13'], [360360, '360360']];
    txt('header', lx + gw / 2, 572, { size: 13, fam: F.mono, w: 700, align: 'center', c: C.dim, a: sa });
    [13, 11, 7, 5, 3, 2].forEach((p, k) => txt(`exp of ${p}`, lx + gw + k * lw + lw / 2, 572, { size: 14, fam: F.mono, w: 700, align: 'center', c: C.white, a: sa }));
    const add = Q(S, 2, 'one addition', 0.5);
    rows.forEach(([n, lab], r) => {
      const y = 580 + r * 56, ra = r < 2 ? sa * Q(S, 2, 'one register', 0.5, 0.3 * r) : sa * add, e = siExp(n).slice().reverse();
      txt(lab, 776, y + 30, { size: 18, fam: F.math, w: 700, c: r === 2 ? C.now : C.white, a: ra });
      foRect(lx + 1, y, gw - 2, 42, C.dim, ra * 0.5, 1);
      e.forEach((x, k) => {
        foRect(lx + gw + k * lw + 1, y, lw - 2, 42, r === 2 ? C.now : C.cyan, ra * 0.8, 1.4);
        txt(String(x), lx + gw + k * lw + lw / 2, y + 30, { size: 22, fam: F.mono, w: 700, align: 'center', c: x ? (r === 2 ? C.now : C.cyan) : C.dim, a: ra });
      });
      if (r === 1) txt('+ one 64-bit ADD', lx - 14, y + 58, { size: 15, fam: F.mono, w: 700, align: 'right', c: C.now, a: sa * add });
    });
    txt(`each lane: a guard bit over a 9-bit exponent; every sum here ≤ ${SI_LANE_MAX}, so no carry crosses a lane`, 776, 762, { size: 13, fam: F.mono, w: 700, c: C.white, a: sa * Q(S, 2, 'each lane', 0.5) });
    foRich([[`${siHex(siPack(siExp(360)))} + ${siHex(siPack(siExp(1001)))} = `, C.white], [siHex(siPack(siExp(360360))), C.now]], 776, 790, { size: 15, a: sa * add, fam: F.mono });
    foTag(776, 818, 'num', sa * add, '360 × 1001 = 360360 = lcm(1, …, 15)');
    /* NUM covers the checked product and lane words; the six-lane register itself is an engineering layout, its tag
       right-aligned with the lane boxes (x 1776) by the measured width */
    const mNote = '6-lane SWAR register layout', mw = tw(FO_TAG.model[0], 14, F.mono, 700, 2) + 14 + 9 + tw(mNote, 14, F.mono, 700);
    foTag(1776 - mw, 818, 'model', sa, mNote);
  }
};

/* ======================================================================= */
/*                        scene 6 · OCTARCON TRANSFORMER · OPEN              */
/* ======================================================================= */
const TF_TREE = (() => {
  /* a schematic foveated tree: 8 children per node shown, the focus child expands four generations deep */
  const nodes = [], edges = [], focus = [2, 5, 3, 6];
  const go = (x, y, depth, span, id) => {
    nodes.push({ x, y, depth, id, focus: id.every((c, k) => c === focus[k]) });
    if (depth >= 4 || (depth > 0 && !nodes[nodes.length - 1].focus)) return;
    for (let c = 0; c < 8; c++) {
      const cx = x + (c - 3.5) * span / 8, cy = y + 54;
      edges.push([x, y, cx, cy, id.concat(c).every((v, k) => v === focus[k])]);
      go(cx, cy, depth + 1, span * 0.42, id.concat(c));
    }
  };
  go(1540, 290, 0, 470, []);
  return { nodes, edges };
})();
SCENES.transformer = S => {
  const u = S.u, a = foFade(S), L1 = lineAt(S, 1), L2 = lineAt(S, 2);
  badgeQ(S, [[0, null, 'argued'], [2, 'Still open', 'open']]);
  const up = a * (1 - clamp((u - L2.e - 0.1) / 0.5));
  /* card 1: the Cayley embedding */
  const c1 = up * Q(S, 0, 'no normalization', 0.5, -0.4);
  panel(120, 200, 520, 370, c1, C.cyan, 'CAYLEY EMBEDDING · 凯莱嵌入');
  if (c1 > 0.003) {
    const pu = foPhiQ(TF_U).map(x => x.n);
    txt('u = (3/2, −4/3, 5)', 148, 270, { size: 22, fam: F.math, w: 700, c: C.white, a: c1 });
    txt(`Φ(u) = (${pu.map(n => (n < 0n ? '−' : '') + foAbs(n)).join(', ')}) / 1081`, 148, 314, { size: 20, fam: F.math, w: 700, c: C.cyan, a: c1 });
    foRich([['‖Φ(u)‖² = 1 168 561 / 1 168 561 = ', C.white], ['1', C.now]], 148, 358, { size: 19, a: c1 });
    txt('every token already has norm 1:', 148, 410, { size: 17, fam: F.mono, w: 700, c: C.dim, a: c1 });
    txt('no RMSNorm, no drift', 148, 436, { size: 17, fam: F.mono, w: 700, c: C.dim, a: c1 });
    foTag(148, 548, 'num', c1, 'the norm');
  }
  /* card 2: the 1/8 gate */
  const c2 = up * Q(S, 0, 'one-eighth gate', 0.5);
  panel(664, 200, 600, 370, c2, C.now, '1/8 GATE · 1/8 门 (NO SOFTMAX)');
  if (c2 > 0.003) {
    txt('query q = 1 · κ(q, key) = ⟨q, key⟩² / (‖q‖² ‖key‖²)', 690, 262, { size: 16, fam: F.math, w: 700, c: C.white, a: c2 });
    const bx = 830, bw = 300, thr = bx + bw / 8;
    const ks = TF_KEYS.map(k => qkappa(TF_Q, k)), labs = ['3 + i', '1 + 2i', '1 + 3j'];
    ks.forEach((kv, k) => {
      const y = 302 + 52 * k, pass = !flt(kv, fr(1, 8)), ra = c2 * clamp((u - phraseAt(S, 0, 'one-eighth gate') - 0.2 * k) / 0.5);
      txt(labs[k], 690, y + 22, { size: 19, fam: F.math, w: 700, c: C.white, a: ra });
      foRect(bx, y + 4, bw, 26, C.dim, ra * 0.6, 1);
      fillBox(bx, y + 4, bw * fnum(kv), 26, pass ? C.cyan : C.dim, ra * (pass ? 0.75 : 0.5));
      txt(`${fstr(kv)} ${pass ? 'kept' : 'cut'}`, bx + bw + 12, y + 24, { size: 17, fam: F.math, w: 700, c: pass ? C.cyan : C.dim, a: ra });
    });
    dashed(thr, 296, thr, 452, C.now, c2, 2);
    txt('1/8', thr, 472, { size: 16, fam: F.math, w: 700, align: 'center', c: C.now, a: c2 });
    txt('kept weights sum to 11/10, not forced to 1', 690, 506, { size: 16, fam: F.mono, w: 700, c: C.white, a: c2 });
    txt('a query orthogonal to every key reads κ = 0:', 690, 532, { size: 16, fam: F.mono, w: 700, c: C.white, a: c2 });
    txt('output 0, no attention sink', 690, 556, { size: 16, fam: F.mono, w: 700, c: C.white, a: c2 });
  }
  /* card 3: the foveated tree */
  const c3 = up * Q(S, 1, 'foveated tree', 0.5);
  panel(1288, 200, 512, 370, c3, C.cyan, 'FOVEATED KV-TREE · 中央凹记忆树');
  if (c3 > 0.003) {
    const grow = clamp((u - phraseAt(S, 1, 'foveated tree')) / 2.4);
    for (const [x0, y0, x1, y1, onPath] of TF_TREE.edges) {
      const dep = Math.round((y1 - 290) / 54);
      if (dep > grow * 4 + 0.5) continue;
      line(x0, y0, x1, y1, onPath ? C.now : C.dim, c3 * (onPath ? 0.95 : 0.5), onPath ? 2.2 : 1.2);
    }
    for (const n of TF_TREE.nodes) {
      if (n.depth > grow * 4 + 0.5) continue;
      foDisc(n.x, n.y, n.depth === 0 ? 7 : n.focus ? 5.5 : 3.5, n.focus ? C.now : n.depth === 1 ? C.cyan : C.white, c3 * (n.focus ? 1 : 0.7));
    }
    txt('sharp at the focus: 4 generations deep', 1312, 556, { size: 15, fam: F.mono, w: 700, c: C.now, a: c3 * Q(S, 1, 'sharp at the focus', 0.5) });
    txt('far away: folded into one throat bin each', 1312, 530, { size: 15, fam: F.mono, w: 700, c: C.dim, a: c3 * Q(S, 1, 'folded far away', 0.5) });
  }
  foTag(120, 596, 'model', up * Q(S, 0, 'suggests a transformer', 0.5), 'a proposed architecture, not a trained network');
  /* the open frontier */
  const opens = [["Einstein's equations", 'continuum spin-2 dynamics from the folded grid', '从折叠网格推出连续的爱因斯坦方程', "Einstein's equations"],
    ['Horizon unitarity', 'for finite observers at black-hole and cosmic horizons', '有限观察者的视界幺正性', 'horizon unitarity'],
    ['Octarcon training at scale', 'accuracy, seams and cost of a trained Octarcon network', '大规模训练 Octarcon 网络的精度、接缝与代价', 'Octarcon-Transformer training at scale']];
  opens.forEach(([t, en, zh, ph], k) => {
    const oa = a * Q(S, 2, ph, 0.5), x = 120 + k * 566;
    if (oa <= 0.003) return;
    panel(x, 628, 546, 200, oa, C.open, 'OPEN · 开放问题');
    txt(t, x + 24, 694, { size: 26, fam: F.disp, w: 700, c: C.white, a: oa });
    txt(en, x + 24, 730, { size: 15, fam: F.mono, w: 700, c: C.white, a: oa * 0.85 });
    txt(zh, x + 24, 766, { size: 19, fam: F.zh, w: 700, c: C.white, a: oa * 0.85 });
    stamp('OPEN', x + 440, 790, Q(S, 2, ph, 0.6), C.open, 26, -0.06);
  });
  /* the ledger */
  const lg = a * clamp((u - L2.e - 0.3) / 0.7);
  if (lg > 0.003) {
    const b = DATA.book, f = DATA.film;
    txt(`${b.code} · ${b.title.zh} · ${b.title.en}`, W / 2, 222, { size: 18, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: lg });
    txt(`${f.title_zh} · ${f.title}`, W / 2, 262, { size: 28, fam: F.zh, w: 900, align: 'center', c: C.white, a: lg, ab: 1 });
    const y = leanList(W / 2, 312, lg, { align: 'center', size: 15, gap: 31 });
    const pin = DATA.pin || {};
    if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, W / 2, y - 6, { size: 15, fam: F.mono, w: 700, align: 'center', c: C.dim, a: lg, ls: 1 });
  }
};

/* ======================================================================= */
/*                                   poster                                  */
/* ======================================================================= */
FILM.poster = () => {
  const sc = TL.scenes[0], t = sc.start + 18;
  background(t, sc, 0, 18);
  const sh = solid('fold', { x: 60, y: 120, w: 960, h: 860, yaw: -2.356, pitch: 0.52, unit: 400, cx: 480, cy: 540, px: true });
  foFoldDraw(sh, { a: 1, pre: 0, beads: 1, proj: 0, chord: 0, patch: 1, f1: 1, f2: 1, bins: 1, waist: 1 });
  const n = sh.anchor([0, 0, 1]), c0 = sh.anchor([0.06, 0.06, 0.996]);
  txt('fovea · throat', n.x - 30, n.y - 34, { size: 22, fam: F.mono, w: 700, align: 'right', c: C.white });
  line(c0.x, c0.y, n.x + 150, n.y - 66, C.now, 0.9, 1.6);
  txt('1/8 throat bin (7,0,0,0)', n.x + 158, n.y - 60, { size: 22, fam: F.math, w: 700, c: C.now });
  txt(DATA.film.title_zh, 1440, 380, { size: 74, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt('THE FOLDED OCTARCON', 1440, 486, { size: 44, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 3, ls: 4 });
  txt('AND ITS WORLD OPERATOR', 1440, 546, { size: 44, fam: F.orb, w: 900, align: 'center', c: C.mag, ab: 2, ls: 4 });
  foRich([...foDF(C.white), [' ≤ 1 · ', C.white], ['1/8', C.now], [' · Ω = 8 ⊕ 56 · ', C.white], ['√8', C.cyan]], 1440, 640, { size: 38, align: 'center', ab: 1 });
  bloom(0.6);
  txt(`${DATA.book.code} · FILM`, 1440, 716, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  foRich([[`${(DATA.lean || []).length} × LEAN ✓`, C.lean], ['  ·  ', C.dim], ['NUM', C.cyan], ['  ·  ', C.dim], ['MODEL', C.argued], ['  ·  ', C.dim], ['OPEN', C.open]], 1440, 760, { size: 20, fam: F.mono, align: 'center' });
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, W / 2, 1010, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, Math.round(t * 30), 0, sc);
  post(0);
};
