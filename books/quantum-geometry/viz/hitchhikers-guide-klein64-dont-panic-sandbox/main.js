/* OMEGA//DONT-PANIC · The Hitchhiker Guide to Klein64 (§38.26, MODEL)
   One rail λ ∈ [0, 1] and two choices per scene drive five scenes drawn as lit solids (kit.solid), all of them a
   MODEL representation of §38.26, not a standalone physical or kernel theorem:
     orphan     a = q·d + 42 with the divisor erased: in Klein64 (a ≤ 63) only q = 0, the 21 pillars (42, d), d = 43..63
                (cyan); in two frames (a ≤ 127) also q = 1, the 21 pillars (d + 42, d) (magenta), 42 in all, since q ≥ 2
                gives 2d + 42 ≥ 128. The 4 × 4 × 4 lattice shows two orthogonal coordinate 2³ planes meeting at 42, one
                of C(6, 3) = 20 ordered splits of the six bits (the rack). The triad q_Q = (1, 0, 1), q_A = (0, 1, 1):
                q_Q × q_A = (−1, −1, 1); erasing the question, ((1 − λ)q_Q) × q_A → 0.
     base13     the digit string 42 read in base b is 4b + 2, equal to 54 = 6 × 9 only at b = 13; 8³ − 7³ = 13² and the
                Cassini pair 5 × 13 − 8² = +1, 8 × 21 − 13² = −1; Euclid towers 54 → 42 → 12 → 6 → 0 against the
                one-beat 42 ÷ 42 and 42 ÷ 7.
     dontpanic  the oriented Cayley chart Φ(u) = ((1 − |u|²), 2u)/(1 + |u|²) on the slice u₃ = 0 (sphere, t∞ on top,
                the origin at the bottom on a flat floor drawn with a log-compressed radius); d𝔽²(u, v) =
                |u − v|²/((1 + |u|²)(1 + |v|²)) exactly in BigInt; the throat cap d𝔽²(·, t∞) < 1/8 ⟺ |u|² > 7.
     improb     ρ(η): diagonal 1/8, off-diagonal (1 − η)/8, η = 1 − λ or snapped to 1, 1/2, 0; the success 1 − 7η/8,
                the purity 1/8 + (7/8)(1 − η)²; the six prefix halvings of 42 = 101010₂ against a scan of 43; the
                voucher txDemo = (7/8, 3/4, 1/8).
     triad      towel: the two-turn lift of z ↦ z² and an aperture turning orthogonal; Babel fish: the pinching of
                ρ₀ = (1/8)J₈, 1/8 + 7/8 = 1; Marvin: the osculation residual 4R₁(R₁ − R₂)(u² + v²)/(R₁² + u² + v²).
   Discrete counts, masks and rational benchmarks are computed exactly on the page (integers as JavaScript integers,
   rationals and large integers as BigInt, NUM); the continuous λ transitions, trigonometric readouts and stage
   projections are IEEE-754 floating point and shown rounded (MODEL ≈). Colours come from TRV.palette at every frame: cyan, magenta, their mix with violet, violet, ink and dim on
   the stage; amber only for the current choice, the rail and the handle. Read-only probe: window.__DONT_PANIC_LAB__. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const O3 = [0, 0, 0];
  const SCENES = ['orphan', 'base13', 'dontpanic', 'improb', 'triad'];
  const VIEWS = { orphan: [-0.36, 0.34], base13: [-0.34, 0.3], dontpanic: [-0.52, 0.42], improb: [-0.42, 0.52], triad: [-0.34, 0.36] };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUBS[+c] : c)).join('');
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const popc = (n) => { let c = 0; for (let m = n; m; m >>= 1) c += m & 1; return c; };
  const bin6 = (n) => n.toString(2).padStart(6, '0');
  const setStr = (a) => `{${a.join(', ')}}`;
  const nz = (v) => (Object.is(v, -0) ? 0 : v);
  const vec = (x) => `(${x.map((v) => mn(String(nz(v)))).join(', ')})`;
  const IXQ = 'q<span class="ix">Q</span>', IXA = 'q<span class="ix">A</span>', PBAR = '<span class="ob">p</span>';

  /* ---------- exact rationals (BigInt) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  function Q(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d === 0n) throw new RangeError('zero denominator');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
  const qsub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
  const qmul = (a, b) => Q(a.n * b.n, a.d * b.d);
  const qdiv = (a, b) => Q(a.n * b.d, a.d * b.n);
  const qsign = (a) => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qstr = (a) => mn(a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const qasc = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const Q0 = Q(0), Q1 = Q(1);
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));

  /* ---------- 1. the orphaned remainder 42 ----------
     Preimages a = q·d + 42 with divisors d ≤ 63 (the words of Klein64), found by trying every a ≤ 127 and d ≤ 63.
     A split of the six bits is a mask m of three bits: the past plane fixes the bits of 42 under m, the goal plane
     those under 63 ^ m. The meaning triad lives in ℤ³. */
  const W64 = Array.from({ length: 64 }, (_, w) => w);
  const OMODE_KEYS = ['erase', 'qxa', 'axq', 'axa'], OFRAME_KEYS = ['f64', 'f128', 'splits20'];
  const QQ = [1, 0, 1], QA = [0, 1, 1];
  const icross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]].map(nz);
  const OMODE = { erase: { x: 'Q', y: 'A', grow: false }, qxa: { x: 'Q', y: 'A', grow: true }, axq: { x: 'A', y: 'Q', grow: true }, axa: { x: 'A', y: 'A', grow: true } };
  const vecOf = (k) => (k === 'Q' ? QQ : QA);
  /** The two factors at progress λ: the first grows from 0 (or shrinks to 0 when erasing), the second stays. */
  function triadAt(omode, lam) { const m = OMODE[omode] || OMODE.erase, s = m.grow ? lam : 1 - lam; return { X: vecOf(m.x).map((c) => c * s), Y: vecOf(m.y), s, m }; }
  let preCache = null;
  function preimages() {
    if (preCache) return preCache;
    const out = [];
    for (let a = 0; a <= 127; a++) for (let d = 1; d <= 63; d++) if (a % d === 42) out.push({ a, d, q: (a - 42) / d });
    preCache = out;
    return out;
  }
  let splitCache = null;
  function splitsAll() {
    if (splitCache) return splitCache;
    const out = [];
    for (let m = 0; m < 64; m++) {
      if (popc(m) !== 3) continue;
      const g = 63 ^ m, past = W64.filter((w) => (w & m) === (42 & m)), goal = W64.filter((w) => (w & g) === (42 & g));
      out.push({ mask: m, past, goal, meet: past.filter((w) => goal.includes(w)) });
    }
    splitCache = out;
    return out;
  }
  /** The rack order: each unordered split as two adjacent rows (m, 63 ^ m), m the smaller mask. */
  const RACK_ROWS = (() => { const ms = []; for (let m = 0; m < 64; m++) if (popc(m) === 3 && m < (63 ^ m)) ms.push(m); return ms.flatMap((m) => [m, 63 ^ m]); })();
  const orphanCache = new Map();
  function orphanAudit(omodeIn, oframeIn) {
    const omode = OMODE_KEYS.includes(omodeIn) ? omodeIn : 'erase', oframe = OFRAME_KEYS.includes(oframeIn) ? oframeIn : 'f128', key = `${omode}|${oframe}`;
    if (orphanCache.has(key)) return orphanCache.get(key);
    const all = preimages(), in64 = all.filter((p) => p.a <= 63), q0 = all.filter((p) => p.q === 0), q1 = all.filter((p) => p.q === 1);
    const sp = splitsAll(), eo = sp.find((s) => s.mask === 0x15), lh = sp.find((s) => s.mask === 7);
    const m = OMODE[omode], X1 = vecOf(m.x), Y1 = vecOf(m.y);
    const out = {
      omode, oframe, frameMax: oframe === 'f64' ? 63 : 127,
      preimages: (oframe === 'f64' ? in64 : all).map((p) => [p.a, p.d, p.q]),
      count: oframe === 'f64' ? in64.length : all.length, klein64: in64.length, twoFrames: all.length,
      q0: q0.length, q1: q1.length, q1Range: [q1[0].a, q1[q1.length - 1].a], q2Min: 2 * 43 + 42,
      divisors: in64.map((p) => p.d), minDivisor: Math.min(...in64.map((p) => p.d)),
      highlights: [[96, 54], [105, 63]].filter(([a, d]) => all.some((p) => p.a === a && p.d === d)),
      splits: sp.length, unorderedSplits: RACK_ROWS.length / 2,
      allMeet42: sp.every((s) => s.meet.length === 1 && s.meet[0] === 42), allEight: sp.every((s) => s.past.length === 8 && s.goal.length === 8),
      evenOdd: { past: eo.past, goal: eo.goal }, lowHigh: { past: lh.past, goal: lh.goal },
      qQ: QQ, qA: QA, qxa: icross(QQ, QA), axq: icross(QA, QQ), axa: icross(QA, QA),
      normSq: icross(QQ, QA).reduce((s, c) => s + c * c, 0),
      crossStart: icross(m.grow ? O3 : X1, Y1), crossEnd: icross(m.grow ? X1 : O3, Y1)
    };
    orphanCache.set(key, out);
    return out;
  }

  /* ---------- 2. six by nine in base 13 ---------- */
  const BPAIR_KEYS = ['54-42', '42-42', '42-7'], BRADIX_KEYS = ['b13', 'b10', 'cassini'];
  const BPAIRS = { '54-42': [54, 42], '42-42': [42, 42], '42-7': [42, 7] };
  const FIB = [0, 1]; for (let k = 2; k < 30; k++) FIB.push(FIB[k - 1] + FIB[k - 2]);
  function euclid(a, b) {
    const steps = [];
    let x = a, y = b;
    while (y > 0) { const q = Math.floor(x / y), r = x % y; steps.push({ a: x, b: y, q, r }); x = y; y = r; }
    return { steps, gcd: x, quotients: steps.map((s) => s.q) };
  }
  function cfValue(qs) { let v = Q(qs[qs.length - 1]); for (let k = qs.length - 2; k >= 0; k--) v = qadd(Q(qs[k]), qdiv(Q1, v)); return v; }
  const base13Cache = new Map();
  function base13Audit(bpairIn, bradixIn) {
    const bpair = BPAIR_KEYS.includes(bpairIn) ? bpairIn : '54-42', bradix = BRADIX_KEYS.includes(bradixIn) ? bradixIn : 'b13', key = `${bpair}|${bradix}`;
    if (base13Cache.has(key)) return base13Cache.get(key);
    const bases = []; for (let b = 5; b <= 36; b++) bases.push(b);
    const read = (b) => 4 * b + 2;
    const primes = []; for (let n = 2; n <= 13; n++) if (primes.every((p) => n % p)) primes.push(n);
    const [a, d] = BPAIRS[bpair], eu = euclid(a, d), cf = cfValue(eu.quotients), ratio = Q(a, d);
    const div = { w: 6, a, d, inRange: a < 64 && d > 0 && d < 64, q: Math.floor(a / d), r: a % d };
    const p0 = 12n, q0 = 42n, n0 = 6, pow = 10n ** BigInt(n0), prefix = (pow * p0) / q0, rem = (pow * p0) % q0;
    const cassini = Array.from({ length: 20 }, (_, i) => { const n = i + 1; return FIB[n] * FIB[n + 2] - FIB[n + 1] * FIB[n + 1]; });
    const out = {
      bpair, bradix, target: bradix === 'b10' ? 42 : 54,
      solutions54: bases.filter((b) => read(b) === 54), solutions42: bases.filter((b) => read(b) === 42), scanned: [bases[0], bases[bases.length - 1]],
      sixTimesNine: 6 * 9, inOmega64: 54 < 64,
      primes, thirteenIndex: primes.indexOf(13) + 1, primorial: primes.reduce((s, p) => s * BigInt(p), 1n),
      cubeDiff: 8 ** 3 - 7 ** 3, thirteenSq: 13 * 13,
      cassini5: FIB[5] * FIB[7] - FIB[6] * FIB[6], cassini6: FIB[6] * FIB[8] - FIB[7] * FIB[7], cassiniAll: cassini.every((v, i) => v === ((i + 1) % 2 ? 1 : -1)),
      fourTimes42: 4 * 42,
      pair: [a, d], steps: eu.steps.map((s) => [s.a, s.b, s.q, s.r]), quotients: eu.quotients, gcd: eu.gcd, beats: eu.steps.length,
      chain: [a, ...eu.steps.map((s) => s.b), 0].filter((v, i, arr) => i === 0 || v !== arr[i - 1] || v === 0),
      cf: qasc(cf), ratio: qasc(ratio), cfMatches: qeq(cf, ratio), firstRemainder: eu.steps[0].r,
      divMachine: Object.assign(div, { identity: div.q * d + div.r === a }),
      longDivision: { b: 10, p: Number(p0), q: Number(q0), n: n0, prefix, remainder: rem, identity: q0 * prefix + rem === pow * p0, repeats: rem === p0 }
    };
    base13Cache.set(key, out);
    return out;
  }

  /* ---------- 3. don't panic: the oriented Cayley chart ----------
     Φ(u) = ((1 − |u|²), 2u)/(1 + |u|²) ∈ S³, t∞ = (−1, 0). d𝔽²(u, v) is computed twice: by the closed form
     |u − v|²/((1 + |u|²)(1 + |v|²)) and as a quarter of the squared chord between Φ(u) and Φ(v), both in BigInt. */
  const DTARGET_KEYS = ['far1000', 'k8', 'teacup', 'antipode'], DMODE_KEYS = ['fold', 'recenter'];
  const TARGETS = {
    far1000: { pts: [[1000, 0, 0], [1000, 500, 0]], focus: 0 },
    k8: { pts: [[8, 0, 0]], focus: 0 },
    teacup: { pts: [[0, 0, 0], [1, 0, 0]], focus: 1 },
    antipode: { pts: [[1, 0, 0], [-1, 0, 0]], focus: 0 }
  };
  const nsq = (u) => u.reduce((s, c) => s + BigInt(c) * BigInt(c), 0n);
  const dF2 = (u, v) => Q(nsq(u.map((c, i) => c - v[i])), (1n + nsq(u)) * (1n + nsq(v)));
  const dT2 = (u) => Q(1n, 1n + nsq(u));
  function phiQ(u) { const r = nsq(u), den = 1n + r; return [Q(1n - r, den), ...u.map((c) => Q(2n * BigInt(c), den))]; }
  function quarterChord(u, v) { const a = phiQ(u), b = phiQ(v); let s = Q0; for (let k = 0; k < 4; k++) { const dd = qsub(a[k], b[k]); s = qadd(s, qmul(dd, dd)); } return qmul(s, Q(1, 4)); }
  /** The Hamilton product of two integer quaternions (w, x, y, z). */
  const hmul = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
  const dpCache = new Map();
  function dontPanicAudit(dtargetIn, dmodeIn) {
    const dtarget = DTARGET_KEYS.includes(dtargetIn) ? dtargetIn : 'far1000', dmode = DMODE_KEYS.includes(dmodeIn) ? dmodeIn : 'fold', key = `${dtarget}|${dmode}`;
    if (dpCache.has(key)) return dpCache.get(key);
    const T = TARGETS[dtarget], u = T.pts[0], v = T.pts[1] || [0, 0, 0], f = T.pts[T.focus];
    const pair = dF2(u, v), chord = quarterChord(u, v), diff = u.map((c, i) => c - v[i]);
    const p = [1n, ...f.map(BigInt)], pbar = [p[0], -p[1], -p[2], -p[3]], pp = hmul(pbar, p);
    const out = {
      dtarget, dmode, u, v, focus: f,
      flat: nsq(diff), pairD2: qasc(pair), chordAgrees: qeq(pair, chord), numerator: pair.n, denominator: pair.d,
      belowEighth: qsign(qsub(Q(1, 8), pair)) > 0, eightTimesNum: 8n * pair.n,
      uSq: nsq(u), vSq: nsq(v), bothBeyondSeven: nsq(u) > 7n && nsq(v) > 7n,
      toThroat: [qasc(dT2(u)), qasc(dT2(v))], fromOrigin: qasc(dF2([0, 0, 0], f)), focusToThroat: qasc(dT2(f)),
      uvIrUnity: qeq(qadd(dF2([0, 0, 0], f), dT2(f)), Q1),
      teacup: qasc(dF2([0, 0, 0], [1, 0, 0])), antipode: qasc(dF2([1, 0, 0], [-1, 0, 0])),
      k8: { toOrigin: qasc(dF2([0, 0, 0], [8, 0, 0])), toThroat: qasc(dT2([8, 0, 0])), phi: phiQ([8, 0, 0]).map(qasc) },
      pbarP: pp.map((c) => c.toString()), pbarPReal: pp[1] === 0n && pp[2] === 0n && pp[3] === 0n && pp[0] === 1n + nsq(f)
    };
    dpCache.set(key, out);
    return out;
  }

  /* ---------- 4. the improbability drive ---------- */
  const IETA_KEYS = ['rail', 'e1', 'ehalf', 'e0'], IVIEW_KEYS = ['both', 'prefix6', 'voucher'];
  const ETA_SNAP = { e1: Q(1), ehalf: Q(1, 2), e0: Q(0) };
  function etaRow(eta) {
    const off = qmul(qsub(Q1, eta), Q(1, 8)), dg = Q(1, 8);
    let pur = Q0;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = i === j ? dg : off; pur = qadd(pur, qmul(x, x)); }
    const formula = qadd(Q(1, 8), qmul(Q(7, 8), qmul(qsub(Q1, eta), qsub(Q1, eta))));
    return { eta: qasc(eta), success: qasc(qsub(Q1, qmul(Q(7, 8), eta))), purity: qasc(pur), purityFormula: qeq(pur, formula), entropy: qasc(qsub(Q1, pur)), offDiagonal: qasc(off) };
  }
  const WINDOWS = Array.from({ length: 7 }, (_, k) => { const span = 64 >> k, lo = Math.floor(42 / span) * span; return [lo, lo + span - 1]; });
  let improbBase = null;
  function improbAudit(ietaIn) {
    const ieta = IETA_KEYS.includes(ietaIn) ? ietaIn : 'rail';
    if (!improbBase) {
      const Sk = Q(7, 8), vv = Q(3, 4), tau = Q(1, 8), SkP = qsub(Sk, vv), parent = qadd(vv, tau);
      improbBase = {
        rows: { e1: etaRow(Q(1)), ehalf: etaRow(Q(1, 2)), e0: etaRow(Q(0)) },
        windows: WINDOWS, ranks: WINDOWS.slice(1).map(([lo, hi]) => hi - lo + 1), finalWindow: WINDOWS[6], prefixSteps: 6, sequentialSteps: 43, target: 42, targetBits: bin6(42),
        bridges: 56, diagonal: 8,
        voucher: { Sk: qasc(Sk), v: qasc(vv), tau: qasc(tau), SkPrime: qasc(SkP), threshold: '3/5', margin: qasc(qsub(qsub(Q1, SkP), Q(3, 5))), parent: qasc(parent), face: qasc(qsub(vv, vv)), net: qasc(qadd(qmul(Q(-1), vv), parent)) }
      };
    }
    const eta = ieta === 'rail' ? 1 - clamp(S.lam, 0, 1) : qnum(ETA_SNAP[ieta]);
    return Object.assign({ ieta, etaNow: eta, successNow: 1 - 7 * eta / 8, purityNow: 1 / 8 + 7 / 8 * (1 - eta) ** 2, entropyNow: 7 / 8 - 7 / 8 * (1 - eta) ** 2, exact: ieta === 'rail' ? null : etaRow(ETA_SNAP[ieta]) }, improbBase);
  }

  /* ---------- 5. towel, Babel fish and Marvin ---------- */
  const TFOCUS_KEYS = ['all3', 'towel', 'babel', 'marvin'], TRADIUS_KEYS = ['morph', 'r18', 'r1'];
  const epsQ = (R1, R2, u, v) => { const s = qadd(qmul(u, u), qmul(v, v)); return qdiv(qmul(qmul(Q(4), R1), qmul(qsub(R1, R2), s)), qadd(qmul(R1, R1), s)); };
  const epsF = (R1, R2, u, v) => { const s = u * u + v * v; return 4 * R1 * (R1 - R2) * s / (R1 * R1 + s); };
  const r1Of = (mode, lam) => (mode === 'r18' ? 1 / 8 : mode === 'r1' ? 1 : 1 / 8 + 7 / 8 * clamp(lam, 0, 1));
  let triadBase = null;
  function triadAudit(tfocusIn, tradiusIn) {
    const tfocus = TFOCUS_KEYS.includes(tfocusIn) ? tfocusIn : 'all3', tradius = TRADIUS_KEYS.includes(tradiusIn) ? tradiusIn : 'morph';
    if (!triadBase) {
      let liftOk = true;
      for (let k = 0; k <= 40; k++) { const t = k / 40, a = PI * t; if (Math.abs(Math.cos(2 * a) - Math.cos(TAU * t)) > 1e-12 || Math.abs(Math.sin(2 * a) - Math.sin(TAU * t)) > 1e-12) liftOk = false; }
      const dg = Q(1, 8);
      let diag = Q0, off = Q0;
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const m2 = qmul(dg, dg); if (i === j) diag = qadd(diag, m2); else off = qadd(off, m2); }
      const e18 = epsQ(Q(1, 8), Q1, Q1, Q0);
      let flat = true;
      for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) if (qsign(epsQ(Q1, Q1, Q(a, 2), Q(b, 3))) !== 0) flat = false;
      triadBase = {
        towel: { liftSquares: liftOk, liftAtOneTurn: Math.round(Math.cos(PI * 1)), liftAtTwoTurns: Math.round(Math.cos(PI * 2)), orthogonalOverlap: (1 * 0 + 0 * 1) ** 2, alignedOverlap: (1 * 1 + 0 * 0) ** 2 },
        babel: { kept: qasc(diag), discarded: qasc(off), total: qasc(qadd(diag, off)), sumIsOne: qeq(qadd(diag, off), Q1), bridges: 56 },
        marvin: { eps18: qasc(e18), supAbs: qasc(qmul(Q(4), qmul(Q(1, 8), Q(7, 8)))), farValue: epsF(1 / 8, 1, 1e4, 0), farExact: qasc(epsQ(Q(1, 8), Q1, Q(10000), Q0)), equalRadiiZero: flat }
      };
    }
    const lam = clamp(S.lam, 0, 1), R1 = r1Of(tradius, lam), up = tradius === 'morph' ? 1 : lam;
    return Object.assign({ tfocus, tradius, R1, probeU: up, epsNow: epsF(R1, 1, up, 0), bornNow: Math.cos(PI / 2 * lam) ** 2, liftNow: Math.cos(TAU * lam) }, triadBase);
  }

  /* ---------- state ---------- */
  const S = { scene: 'orphan', lens: 'alg', lam: 1, omode: 'erase', oframe: 'f128', bpair: '54-42', bradix: 'b13', dtarget: 'far1000', dmode: 'fold', ieta: 'rail', iview: 'both', tfocus: 'all3', tradius: 'morph' };
  function model() {
    return { or: orphanAudit(S.omode, S.oframe), b13: base13Audit(S.bpair, S.bradix), dp: dontPanicAudit(S.dtarget, S.dmode), im: improbAudit(S.ieta), tr: triadAudit(S.tfocus, S.tradius) };
  }
  const etaNow = () => (S.ieta === 'rail' ? 1 - clamp(S.lam, 0, 1) : qnum(ETA_SNAP[S.ieta]));

  /* colours, read from the palette at every frame */
  let VM = '';
  const vmCol = () => { const m = TRV.rgb.magenta, v = TRV.rgb.violet; return `rgb(${[0, 1, 2].map((k) => Math.round((m[k] + v[k]) * 127.5)).join(', ')})`; };
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vm: () => VM, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.orphan[0], pitch: VIEWS.orphan[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
  const sc = kit.solid(stageEl, options);
  if (TRV.still) stageEl.classList.add('still');

  function boxOf(el, sr) {
    if (!el || el.hidden || !el.getClientRects().length) return null;
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return null;
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return null;
    return { x: r.left - sr.left, y: r.top - sr.top, w: r.width, h: r.height };
  }
  function hudBoxes() {
    const sr = stageEl.getBoundingClientRect(), out = [], legend = $('legend');
    for (const el of [$('hudTl'), $('choiceChips')]) { const b = boxOf(el, sr); if (b) out.push(b); }
    if (legend.textContent.trim()) for (const it of legend.children) { const b = boxOf(it, sr); if (b) out.push(Object.assign(b, { legend: true })); }
    return out;
  }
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
    if (!s) { probeEl.className = 'tag ' + cls; probeEl.innerHTML = html; probeEl.hidden = false; s = [probeEl.offsetWidth, probeEl.offsetHeight]; probeEl.hidden = true; if (s[0] > 0) sizes.set(k, s); }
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

  /* meshes */
  const mesh = () => ({ vertices: [], faces: [] });
  function pushBox3(m, c, hx, hy, hz) {
    const [x, y, z] = c, b = m.vertices.length, x0 = x - hx, x1 = x + hx, y0 = y - hy, y1 = y + hy, z0 = z - hz, z1 = z + hz;
    m.vertices.push([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    m.faces.push([b, b + 3, b + 2, b + 1], [b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7]);
  }
  const pushBox = (m, c, h) => pushBox3(m, c, h, h, h);
  /** An axis-aligned box from corner lo to corner hi. */
  const pushSpan = (m, lo, hi) => pushBox3(m, [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], Math.abs(hi[0] - lo[0]) / 2, Math.abs(hi[1] - lo[1]) / 2, Math.abs(hi[2] - lo[2]) / 2);
  /** A column standing on z = z0 with height h (a thin cap when h is tiny, so it still has faces). */
  const pushCol = (m, x, y, hx, hy, h, z0 = 0) => pushBox3(m, [x, y, z0 + Math.max(h, 0.004) / 2], hx, hy, Math.max(h, 0.004) / 2);
  /** A frustum about the vertical through (cx, cy) between heights z0 < z1 with radii r0, r1 (n sides). */
  function pushFrustum(m, z0, z1, r0, r1, n = 32, cx = 0, cy = 0) {
    const b = m.vertices.length;
    for (let k = 0; k < n; k++) { const a = TAU * k / n; m.vertices.push([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z0]); }
    for (let k = 0; k < n; k++) { const a = TAU * k / n; m.vertices.push([cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z1]); }
    m.faces.push([...Array(n).keys()].map((k) => b + n - 1 - k), [...Array(n).keys()].map((k) => b + n + k));
    for (let k = 0; k < n; k++) { const k1 = (k + 1) % n; m.faces.push([b + k, b + k1, b + n + k1, b + n + k]); }
  }
  /** A thin prism over the parallelogram o, o + a, o + a + b, o + b, of half thickness t along its normal. */
  function pushParallelogram(m, o, a, b, t) {
    let n = v3.cross(a, b); n = v3.len(n) > 1e-9 ? v3.unit(n) : [0, 0, 1];
    const lo = v3.scale(n, -t), hi = v3.scale(n, t), base = m.vertices.length;
    for (const off of [lo, hi]) m.vertices.push(v3.add(o, off), v3.add(v3.add(o, a), off), v3.add(v3.add(v3.add(o, a), b), off), v3.add(v3.add(o, b), off));
    const B = base;
    m.faces.push([B, B + 3, B + 2, B + 1], [B + 4, B + 5, B + 6, B + 7], [B, B + 1, B + 5, B + 4], [B + 1, B + 2, B + 6, B + 5], [B + 2, B + 3, B + 7, B + 6], [B + 3, B, B + 4, B + 7]);
  }
  /** The 12 edges of an axis-aligned box from lo to hi as lines. */
  function wireSpan(lo, hi, s) {
    const V = (a, b, c) => [a ? hi[0] : lo[0], b ? hi[1] : lo[1], c ? hi[2] : lo[2]];
    const loop = (c) => [V(0, 0, c), V(1, 0, c), V(1, 1, c), V(0, 1, c)];
    sc.line(loop(0), Object.assign({ close: true }, s)); sc.line(loop(1), Object.assign({ close: true }, s));
    for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) sc.line([V(a, b, 0), V(a, b, 1)], s);
  }
  function polyGroups(prefix, groups, edges) {
    for (const [role, m] of Object.entries(groups)) if (m.faces.length) sc.poly(`${prefix}-${role}`, m, { color: ROLE_COL[role](), edges: role === 'dm' ? false : edges });
  }
  const roleMeshes = () => ({ cy: mesh(), mg: mesh(), vm: mesh(), vi: mesh(), ik: mesh(), dm: mesh() });
  const boxFit = (x0, x1, y0, y1, z0, z1) => { const out = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) out.push([x, y, z]); return out; };
  /** A point on the sphere of radius r about c: θ from the bottom pole, φ the azimuth. */
  const sph = (c, r, th, ph) => [c[0] + r * Math.sin(th) * Math.cos(ph), c[1] + r * Math.sin(th) * Math.sin(ph), c[2] - r * Math.cos(th)];

  /* ---------- geometry of the five scenes (world units) ---------- */
  // orphan: the preimage board, the 4 × 4 × 4 lattice, the rack of 20 splits and the meaning triad
  const OB = { x0: -1.55, dx: 0.065, hx: 0.029, hy: 0.068, yq0: -0.078, yq1: 0.078, ha: 0.0095 };
  const obX = (d) => OB.x0 + (d - 43) * OB.dx, aH = (a) => a * OB.ha, OB_X1 = OB.x0 + 20 * OB.dx;
  const LAT = { c: [0.12, 0.05, 0.42], ul: 0.075, h: 0.04, hd: 0.017 };
  const latPos = (w) => [0, 1, 2].map((i) => LAT.c[i] + (2 * ((w >> (2 * i)) & 3) - 3) * LAT.ul);
  const TRI = { o: [1.0, -0.05, 0.12], s: 0.4 };
  const RACK = { x0: -1.5, cw: 0.17, dz: 0.064, hy: 0.07, hiZ: 0.025, loZ: 0.014 };
  const rackCell = (row, bit) => [RACK.x0 + (5 - bit) * RACK.cw, 0, 0.03 + row * RACK.dz];
  // base13: the radix gauge, the gnomon 8³ − 7³ with the Cassini walls, and the Euclid towers
  const GB = { x0: -1.5, dx: 0.1, hx: 0.036, hy: 0.06, hu: 0.0135 };
  const gbX = (b) => GB.x0 + (b - 5) * GB.dx, gbH = (b) => (4 * b + 2) * GB.hu;
  const GN = { o: [-1.58, -0.3, 0], c: 0.075, lift: 0.42 };
  const CW = { c: 0.034, hy: 0.018 };
  const EU = { x0: 0.08, dx: 0.3, hx: 0.06, hy: 0.06, hu: 0.0135, gap: 0.008 };
  // dontpanic: the unit sphere about the origin, t∞ on top, the floor z = −1 with a log-compressed radius
  const FLK = 0.38, FL = (r) => FLK * Math.log10(1 + r), FLOOR_R = 1.24, CAP_Z = 0.75;
  // improb: the 8 × 8 board, the prefix staircase, the sequential ramp and the voucher columns
  const IB = { cx: -0.84, sp: 0.15, h: 0.064, hb: 4.8 };
  const ibCell = (i, j) => [IB.cx + (j - 3.5) * IB.sp, (3.5 - i) * IB.sp, 0];
  const ST = { x0: 0.02, w: 0.02, y: -0.2, dz: 0.09, hz: 0.07, hy: 0.1 };
  const stX = (i) => ST.x0 + i * ST.w;
  const SEQ = { y: 0.22, dz: 0.0125, hy: 0.06 };
  const VO = { y: 0.62, xs: [0.25, 0.62, 0.99], hx: 0.09, hy: 0.09, hv: 0.7 };
  // triad: towel, Babel fish and Marvin side by side
  const TWC = [-1.05, 0, 0], BBC = [0, 0, 0], MVC = [1.06, 0, 0];
  const TW = { r: 0.33, h: 0.72, w: 0.1, z0: 0.12, top: 1.04 };
  const BB = { sp: 0.095, h: 0.041, hb: 2.56, hm: 0.6 };
  const MV = { s: 0.5, he: 1.2 };
  const BORN_X = TWC[0] + TW.r + 0.2, MV_BAR_X = MVC[0] + MV.s + 0.17;
  const twAt = (th) => [TWC[0] + TW.r * Math.cos(th), TWC[1] + TW.r * Math.sin(th), TW.z0 + th / (2 * TAU) * TW.h];
  const bbCell = (i, j) => [BBC[0] + (j - 3.5) * BB.sp, BBC[1] + (3.5 - i) * BB.sp, 0];
  /** The point p_R₁(u, 0) of the inner sphere (unit radii) and its height, scaled to the stage. */
  function marvinProbe(R1, u) {
    const zr = 2 * R1 * u * u / (R1 * R1 + u * u), hr = Math.sqrt(Math.max(0, zr * (2 * R1 - zr)));
    return [MVC[0] + hr * MV.s, MVC[1] - 0.004, zr * MV.s];
  }

  /* the Cayley chart on the slice u₃ = 0, in stage coordinates (z = −w: the origin at the bottom, t∞ on top) */
  const nrm = (u) => Math.hypot(u[0], u[1], u[2]);
  function sphereAt(u) { const r2 = u[0] * u[0] + u[1] * u[1] + u[2] * u[2], d = 1 + r2; return [2 * u[0] / d, 2 * u[1] / d, (r2 - 1) / d]; }
  function floorAt(u) { const r = nrm(u); if (r < 1e-12) return [0, 0, -1]; const k = FL(r) / r; return [u[0] * k, u[1] * k, -1]; }
  /** The fold path from the floor point to the sphere point, outside the sphere (radius from |F| down to 1). */
  function foldAt(u, e) {
    const F = floorAt(u), Sp = sphereAt(u), rF = v3.len(F), dir = v3.slerp(v3.unit(F), v3.unit(Sp), e);
    return v3.scale(dir, (rF + (1 - rF) * e) * 1.014);
  }
  /** Recentring along the meridian: the polar angle 2·atan|u| from the bottom shrinks to 0. */
  function recenterAt(u, e) {
    const r = nrm(u), al = 2 * Math.atan(r) * (1 - e), c = r > 1e-12 ? [u[0] / r, u[1] / r] : [1, 0];
    return v3.scale([Math.sin(al) * c[0], Math.sin(al) * c[1], -Math.cos(al)], 1.014);
  }

  const FIT = {
    orphan: () => {
      const zTop = S.oframe === 'splits20' ? 0.03 + 19 * RACK.dz + 0.05 : Math.max(aH(S.oframe === 'f64' ? 63 : 127), 0.72) + 0.04;
      const x0 = S.oframe === 'splits20' ? RACK.x0 - 0.1 : OB.x0 - 0.06;
      // the triad's rays and both cross products (A × Q points down through the plinth) stay inside the frame
      return boxFit(x0, TRI.o[0] + TRI.s + 0.06, -0.42, 0.4, -0.06, zTop).concat([QQ, QA, icross(QQ, QA), icross(QA, QQ)].map(triW));
    },
    base13: () => {
      const n = base13Audit(S.bpair, S.bradix).beats, x1 = EU.x0 + (n - 1) * EU.dx + EU.hx + 0.04;
      if (S.bradix === 'cassini') return boxFit(GN.o[0] - 0.04, x1, -0.32, 0.4, -0.04, 8 * GN.c + GN.lift + 0.04);
      return boxFit(GB.x0 - 0.08, x1, -0.12, 0.12, -0.04, gbH(16) + 0.06);
    },
    // the floor is a disc and the globe a ball: sample both (the corners of a bounding box would waste the stage)
    dontpanic: () => {
      const out = [];
      for (let k = 0; k < 36; k++) { const a = TAU * k / 36; out.push([FLOOR_R * Math.cos(a), FLOOR_R * Math.sin(a), -1.004]); }
      for (let k = 0; k < 60; k++) { const z = 1 - 2 * (k + 0.5) / 60, r = Math.sqrt(1 - z * z), a = k * 2.399963; out.push([1.02 * r * Math.cos(a), 1.02 * r * Math.sin(a), 1.02 * z]); }
      return out;
    },
    improb: () => {
      const bx0 = IB.cx - 4 * IB.sp - 0.04, by0 = -4 * IB.sp - 0.04;
      if (S.iview === 'voucher') return boxFit(bx0, VO.xs[2] + VO.hx + 0.04, by0, VO.y + VO.hy + 0.02, -0.03, 0.64);
      return boxFit(bx0, stX(64) + 0.03, by0, S.iview === 'both' ? VO.y + VO.hy + 0.02 : -by0, -0.03, 0.64);
    },
    triad: () => {
      const tx0 = TWC[0] - TW.r - 0.14, tTop = TW.top + 0.06, bs = 4 * BB.sp + 0.03, mx1 = MV_BAR_X + 0.08, my = MV.s + 0.1, mTop = 2 * MV.s + 0.06;
      if (S.tfocus === 'towel') return boxFit(tx0, BORN_X + 0.06, -TW.r - 0.14, TW.r + 0.14, 0, tTop);
      if (S.tfocus === 'babel') return boxFit(BBC[0] - bs, BBC[0] + bs, -bs, bs + 0.2, 0, 7 / 8 * BB.hm + 0.06);
      if (S.tfocus === 'marvin') return boxFit(MVC[0] - MV.s - 0.1, mx1, -my, my, -0.01, mTop);
      return boxFit(tx0, mx1, -my, Math.max(my, bs + 0.2), 0, Math.max(tTop, mTop));
    }
  };
  const fitKey = () => `${S.scene}|${S.scene === 'orphan' ? S.oframe : S.scene === 'base13' ? `${S.bradix}|${S.bpair}` : S.scene === 'improb' ? S.iview : S.scene === 'triad' ? S.tfocus : ''}`;
  const fitCache = new Map();
  const fitPts = () => { const k = fitKey(); if (!fitCache.has(k)) fitCache.set(k, FIT[S.scene]()); return fitCache.get(k); };
  function fitTo(area, W, H) {
    const { R, U } = camAxes();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of fitPts()) { const x = v3.dot(p, R), y = v3.dot(p, U); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const px = 0.03 * (x1 - x0), py = 0.03 * (y1 - y0);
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
    const anchor = S.scene === 'orphan' ? drawOrphan(Mx, at) : S.scene === 'base13' ? drawBase13(Mx, at) : S.scene === 'dontpanic' ? drawDontPanic(Mx, at) : S.scene === 'improb' ? drawImprob(Mx, at) : drawTriad(Mx, at);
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

  /* -- scene 1: the preimage board (or the rack of splits), the lattice and the meaning triad -- */
  const triW = (v) => v3.add(TRI.o, v3.scale(v, TRI.s));
  function orAnchor(lam) { const t = triadAt(S.omode, clamp(lam, 0, 1)); return v3.add(triW(t.X), [0, -0.02, 0.06]); }
  function drawOrphan(Mx, at) {
    const lam = clamp(S.lam, 0, 1), phys = S.lens === 'phys', A = Mx.or, g = roleMeshes(), rack = S.oframe === 'splits20';
    if (!rack) {
      const pl = mesh(); pushSpan(pl, [OB.x0 - 0.06, -0.18, -0.05], [OB_X1 + 0.06, 0.18, 0]); sc.poly('or-plinth', pl, { color: P.dim, edges: false });
      const two = S.oframe === 'f128';
      for (let d = 43; d <= 63; d++) {
        pushCol(g.cy, obX(d), OB.yq0, OB.hx, OB.hy, aH(42));
        const hi = d === 54 || d === 63;
        if (two) pushCol(hi ? g.vi : g.mg, obX(d), OB.yq1, OB.hx, OB.hy, aH(d + 42));
        else pushCol(g.dm, obX(d), OB.yq1, OB.hx, OB.hy, 0.035);
      }
      const fz = aH(A.frameMax), fr = [[OB.x0 - 0.05, -0.165, fz], [OB_X1 + 0.05, -0.165, fz], [OB_X1 + 0.05, 0.165, fz], [OB.x0 - 0.05, 0.165, fz]];
      sc.line(fr, { color: P.ink, width: 1.3, dash: [5, 3], close: true, alpha: 0.85 });
      if (two) sc.line([[OB.x0 - 0.05, -0.165, aH(63)], [OB_X1 + 0.05, -0.165, aH(63)]], { color: P.dim, width: 1.1, dash: [3, 3], alpha: 0.9 });
      at([obX(43), OB.yq0, aH(42)], phys ? L('问题已失：(42, d)，d = 43..63', 'question lost: (42, d), d = 43..63') : 'q = 0 · (42, d) · 21', 'raw c-cy backed small', 8, [-1, -0.4]);
      if (two) {
        at([obX(63), OB.yq1, aH(105)], '(105, 63)', 'raw c-vi backed small', 7, [1, -0.6]);
        at([obX(54), OB.yq1, aH(96)], '(96, 54) · 54 = 6 × 9', 'raw c-vi backed small', 6, [0.2, -1]);
        at([obX(48), OB.yq1, aH(90)], 'q = 1 · (d + 42, d) · 21', 'raw c-mg backed small', 7, [-1, -0.8]);
      } else at([obX(53), OB.yq1, 0.035], L('q = 1 超出 63', 'q = 1 beyond 63'), 'raw c-dm backed small', 4, [0.4, 1]);
      at([OB_X1 + 0.05, -0.165, fz], two ? L('a ≤ 127 · q ≥ 2：2d + 42 ≥ 128', 'a ≤ 127 · q ≥ 2: 2d + 42 ≥ 128') : 'a ≤ 63 · Klein64', 'raw c-ik backed small', 6, [0.5, -1]);
    } else {
      for (let row = 0; row < RACK_ROWS.length; row++) {
        const m = RACK_ROWS[row];
        for (let bit = 0; bit < 6; bit++) {
          const c = rackCell(row, bit), hz = (42 >> bit) & 1 ? RACK.hiZ : RACK.loZ;
          pushBox3(m & (1 << bit) ? g.cy : g.mg, [c[0], c[1], c[2] + hz], RACK.cw * 0.44, RACK.hy, hz);
        }
      }
      const rowOf = (m) => RACK_ROWS.indexOf(m), rowEnd = (row) => [RACK.x0 + 5 * RACK.cw + RACK.cw * 0.5 + 0.02, 0, 0.03 + row * RACK.dz + RACK.hiZ];
      for (const mk of [0x15, 7]) sc.ring(rowEnd(rowOf(mk)), { color: P.ink, r: 9, key: `split${mk}` });
      at(rowEnd(rowOf(0x15)), phys ? L('偶/奇：过去 𝒫₀ | 目标 𝒢₁', 'even/odd: past 𝒫₀ | goal 𝒢₁') : '(𝒫₀, 𝒢₁) · m = 010101₂', 'raw c-cy backed small', 8, [1, 0.2]);
      at(rowEnd(rowOf(7)), L('低/高三位：(ℱ, 𝒞)', 'low/high bits: (ℱ, 𝒞)'), 'raw c-mg backed small', 8, [1, -0.2]);
      at(rackCell(19, 5), `C(6, 3) = ${A.splits} · ${A.unorderedSplits} ${L('对', 'pairs')}`, 'raw c-ik backed small', 9, [-0.6, -1]);
    }
    // the lattice: the even/odd planes, or the low/high planes when the rack is shown
    const pl = rack ? A.lowHigh : A.evenOdd, ps = new Set(pl.past), gs = new Set(pl.goal);
    for (const w of W64) {
      const c = latPos(w);
      if (w === 42) pushBox(g.vi, c, LAT.h * 1.3);
      else if (ps.has(w)) pushBox(g.cy, c, LAT.h);
      else if (gs.has(w)) pushBox(g.mg, c, LAT.h);
      else pushBox(g.dm, c, LAT.hd);
    }
    const lx = 3 * LAT.ul + LAT.h + 0.02;
    wireSpan(v3.sub(LAT.c, [lx, lx, lx]), v3.add(LAT.c, [lx, lx, lx]), { color: P.ink, width: 1, alpha: 0.35 });
    at(latPos(42), rack ? `ℱ ∩ 𝒞 = {42}` : `𝒫₀ ∩ 𝒢₁ = {42}`, 'raw c-vi backed small', 9, [0.4, -1]);
    // the meaning triad
    const pt = mesh(); pushFrustum(pt, TRI.o[2] - 0.05, TRI.o[2] - 0.02, 0.44, 0.42, 40, TRI.o[0], TRI.o[1]); sc.poly('or-tri-plinth', pt, { color: P.dim, edges: false });
    const t = triadAt(S.omode, lam), Xw = v3.scale(t.X, TRI.s), Yw = v3.scale(t.Y, TRI.s), Mv = icross(t.X, t.Y), Mw = v3.scale(Mv, TRI.s);
    if (v3.len(v3.cross(Xw, Yw)) > 1e-6) pushParallelogram(g.vm, TRI.o, Xw, Yw, 0.008);
    polyGroups('or', g, P.ink);
    const colX = t.m.x === 'Q' ? P.cyan : P.magenta, colY = t.m.y === 'Q' ? P.cyan : P.magenta;
    if (v3.len(Xw) > 1e-4) sc.arrow(TRI.o, v3.add(TRI.o, Xw), { color: colX, width: 3, headSize: 11 });
    sc.arrow(TRI.o, v3.add(TRI.o, Yw), { color: colY, width: 3, headSize: 11, alpha: t.m.x === t.m.y ? 0.85 : 1 });
    const full = icross(vecOf(t.m.x), t.Y);
    if (v3.len(full) > 0) sc.line([TRI.o, triW(full)], { color: P.violet, width: 1.2, dash: [4, 3], alpha: 0.6 });
    if (v3.len(Mw) > 1e-4) { sc.tube('or-m', [TRI.o, v3.add(TRI.o, Mw)], { r: 0.014, color: P.violet }); sc.bead(v3.add(TRI.o, Mw), { color: P.violet, r: 5, key: 'mtip' }); }
    sc.bead(TRI.o, { color: P.ink, r: 3.5, key: 'origin' });
    const nm = (k) => (k === 'Q' ? IXQ : IXA);
    if (v3.len(Xw) > 1e-4 || S.omode === 'erase') at(triW(vecOf(t.m.x).map((c) => c * Math.max(t.s, 0.02))), lam >= 1 && S.omode === 'erase' ? `${IXQ} → 0` : `${t.s < 1 ? fix(t.s, 2) + '·' : ''}${nm(t.m.x)}`, `raw ${t.m.x === 'Q' ? 'c-cy' : 'c-mg'} backed small`, 6, [1, -0.3]);
    at(triW(t.Y), `${nm(t.m.y)} = ${vec(t.Y)}`, `raw ${t.m.y === 'Q' ? 'c-cy' : 'c-mg'} backed small`, 7, [0.6, -1]);
    const mTxt = phys ? (v3.len(Mv) < 1e-9 ? L('意义 M = 0：只剩答案', 'meaning M = 0: the answer alone') : L(`意义 M = ${vec(Mv.map((c) => Number(c.toFixed(2))))}`, `meaning M = ${vec(Mv.map((c) => Number(c.toFixed(2))))}`))
      : `M = ${vec(Mv.map((c) => Number(c.toFixed(2))))}`;
    at(v3.len(Mw) > 1e-4 ? v3.add(TRI.o, Mw) : TRI.o, mTxt, 'raw c-vi backed small', 10, [-1, -0.6]);
    return orAnchor(lam);
  }

  /* -- scene 2: the radix gauge (or the gnomon and the Cassini walls) and the Euclid towers -- */
  const radixRange = () => (S.bradix === 'b10' ? [5, 10] : [5, 13]);
  const cursorB = (lam) => { const [b0, b1] = radixRange(); return b0 + (b1 - b0) * smooth(lam); };
  function b13Anchor(lam) {
    if (S.bradix === 'cassini') { const c = GN.c, e = smooth(lam); return [GN.o[0] + 4.5 * c, GN.o[1] + 3.5 * c, GN.o[2] + 8 * c + GN.lift * e + 0.05]; }
    const b = cursorB(lam); return [gbX(b), 0, (4 * b + 2) * GB.hu + 0.07];
  }
  function drawBase13(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', B = Mx.b13, g = roleMeshes();
    if (S.bradix !== 'cassini') {
      const pl = mesh(); pushSpan(pl, [GB.x0 - 0.07, -0.11, -0.04], [gbX(16) + 0.07, 0.11, 0]); sc.poly('b13-plinth', pl, { color: P.dim, edges: false });
      const bc = cursorB(lam), tb = S.bradix === 'b10' ? 10 : 13, target = B.target;
      for (let b = 5; b <= 16; b++) {
        const role = b === tb && bc >= tb - 1e-6 ? 'vi' : b <= bc + 1e-6 ? 'cy' : 'dm';
        pushCol(g[role], gbX(b), 0, GB.hx, GB.hy, gbH(b));
      }
      const tz = target * GB.hu, x0 = GB.x0 - 0.06, x1 = gbX(16) + 0.06;
      sc.line([[x0, -0.07, tz], [x1, -0.07, tz], [x1, 0.07, tz], [x0, 0.07, tz]], { color: P.violet, width: 1.4, dash: [5, 3], close: true, alpha: 0.9 });
      at([x1, -0.07, tz], S.bradix === 'b10' ? '4 × 10 + 2 = 42' : (phys ? L('六乘九 = 54：只在十三进制成立', 'six by nine = 54: only in base 13') : '42₁₃ = 4 × 13 + 2 = 54 = 6 × 9'), 'raw c-vi backed small', 10, [1, -0.6]);
      at([gbX(5), 0, gbH(5)], `4b + 2 · b = 5..16`, 'raw c-cy backed small', 6, [-1, -0.6]);
      if (S.bradix === 'b13') at([gbX(13), 0.06, 0], L('13 = 第 6 个素数 · 30030', '13 = sixth prime · 30030'), 'raw c-ik backed small', 4, [0.3, 1]);
    } else {
      const c = GN.c, o = GN.o, P3 = (x, y, z) => [o[0] + x * c, o[1] + y * c, o[2] + z * c];
      pushSpan(g.cy, P3(0, 0, 0), P3(8, 8, 1));
      pushSpan(g.mg, P3(0, 7, 1), P3(8, 8, 8));
      pushSpan(g.vm, P3(0, 0, 1), P3(1, 7, 8));
      const lift = [0, 0, GN.lift * e], inner = mesh(); pushSpan(inner, v3.add(P3(1, 0, 1), lift), v3.add(P3(8, 7, 8), lift)); sc.poly('b13-inner', inner, { color: P.dim, edges: P.ink });
      wireSpan(P3(0, 0, 0), P3(8, 8, 8), { color: P.ink, width: 1, dash: [3, 3], alpha: 0.5 });
      // the Cassini walls: 5 × 13 against 8 × 8 + 1, and 8 × 21 + 1 against 13 × 13
      const w = CW.c, wall = (m, x, y, cols, rows, z0 = 0) => pushSpan(m, [x, y - CW.hy, z0], [x + cols * w, y + CW.hy, z0 + rows * w]);
      const xA = -0.78, yN5 = -0.12, yN6 = 0.3;
      wall(g.cy, xA, yN5, 5, 13); wall(g.mg, xA + 6 * w, yN5, 8, 8); wall(g.vi, xA + 6 * w, yN5, 1, 1, 8 * w);
      wall(g.cy, xA, yN6, 8, 21); wall(g.vi, xA, yN6, 1, 1, 21 * w); wall(g.mg, xA + 9 * w, yN6, 13, 13);
      at(P3(8, 0, 8), phys ? L('8³ − 7³：抽走内核剩 169', '8³ − 7³: 169 left without the core') : '8³ − 7³ = 512 − 343 = 169 = 13²', 'raw c-vm backed small', 9, [-0.4, -1]);
      at([xA + 10 * w, yN5, 9 * w], '5 × 13 − 8² = +1', 'raw c-mg backed small', 8, [1, -0.3]);
      at([xA + 4 * w, yN6, 22 * w], '8 × 21 − 13² = −1', 'raw c-cy backed small', 8, [-0.2, -1]);
    }
    // the Euclid towers
    const steps = B.steps, n = steps.length, oneBeat = n === 1;
    steps.forEach(([a, b, q, r], k) => {
      const x = EU.x0 + k * EU.dx, H = a * EU.hu, gk = oneBeat ? 1 : clamp(n * lam - k, 0, 1), last = r === 0;
      if (gk < 1) pushCol(g.dm, x, 0, EU.hx * 0.96, EU.hy * 0.96, H);
      if (gk > 0) {
        let z = 0;
        for (let j = 0; j < q; j++) { const h = b * EU.hu * gk; pushCol(last ? g.vi : g.cy, x, 0, EU.hx, EU.hy, h - EU.gap * gk, z); z += h; }
        if (r > 0) pushCol(g.mg, x, 0, EU.hx, EU.hy, r * EU.hu * gk, z);
      }
      if (gk >= 0.999) at([x, 0, H], `${a} = ${q} × ${b} + ${r}`, `raw ${last ? 'c-vi' : 'c-cy'} backed small`, 9 - k, [k === n - 1 ? 1 : -0.3, -1]);
    });
    polyGroups('b13', g, P.ink);
    const xe = EU.x0 + (n - 1) * EU.dx, done = oneBeat || lam >= 1;
    if (done) sc.ring([xe, -EU.hy - 0.012, steps[n - 1][0] * EU.hu * 0.5], { color: P.ink, r: 11, normal: [0, -1, 0], key: 'gcd' });
    const tail = oneBeat ? (phys ? L('配平：一拍归零 · Δτ = 0', 'balanced: zero in one beat · Δτ = 0') : `R₁ = 0 · Δτ = 0`)
      : (phys ? L('不配平的钟：三拍 [1; 3, 2]', 'the clock that will not balance: [1; 3, 2]') : `[1; 3, 2] · gcd = ${B.gcd} · ${B.cf}`);
    at([xe + EU.hx, 0, 0.02], tail, `raw ${oneBeat ? 'c-vi' : 'c-ik'} backed small`, 7, [1, 0.6]);
    return b13Anchor(lam);
  }

  /* -- scene 3: the Cayley sphere over the flat floor -- */
  const dpPoints = () => TARGETS[S.dtarget].pts;
  function dpAnchor(lam) {
    const e = smooth(lam), T = TARGETS[S.dtarget], f = T.pts[T.focus];
    const p = S.dmode === 'recenter' ? recenterAt(f, e) : foldAt(f, e);
    return v3.add(p, v3.scale(v3.unit(p), 0.06));
  }
  function drawDontPanic(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', D = Mx.dp, rec = S.dmode === 'recenter';
    // the flat floor, its log rings and the globe with its belt and throat cap
    sc.surface('dp-floor', (r, ph) => [r * Math.cos(ph), r * Math.sin(ph), -1.004], { u: [0, FLOOR_R], v: [0, TAU], nu: 10, nv: 72, color: P.dim, grid: { every: [100, 6], color: P.ink, alpha: 0.18 } });
    for (const [r, lab] of [[1, '1'], [10, '10'], [100, '100'], [1000, '1000']]) {
      const R = FL(r); sc.line(Array.from({ length: 73 }, (_, k) => [R * Math.cos(TAU * k / 72), R * Math.sin(TAU * k / 72), -1.0]), { color: P.ink, width: 1, alpha: 0.45, dash: r === 1 ? [3, 3] : null });
      if (r >= 10) at([R * Math.cos(-0.9), R * Math.sin(-0.9), -1], `|u| = ${lab}`, 'raw c-dm small', 2, [0.4, 1], true);
    }
    const C = O3, capTh = Math.acos(-CAP_Z), beltA = Math.acos(0.045), beltB = Math.acos(-0.045);
    sc.surface('dp-globe', (th, ph) => sph(C, 1, th, ph), { u: [0, PI], v: [0, TAU], nu: 36, nv: 72, color: P.dim, grid: { every: [3, 6], color: P.ink, alpha: 0.2 } });
    sc.surface('dp-belt', (th, ph) => sph(C, 1.006, th, ph), { u: [beltA, beltB], v: [0, TAU], nu: 2, nv: 96, color: P.cyan });
    sc.surface('dp-cap', (th, ph) => sph(C, 1.006, th, ph), { u: [capTh, PI], v: [0, TAU], nu: 10, nv: 72, color: P.violet });
    sc.ring([0, 0, 1.02], { color: P.ink, r: 9, normal: [0, 0, 1], key: 'tinf' });
    at([0, 0, 1.02], phys ? L('喉 t∞：远处都被压到这里', 'throat t∞: everything far is pressed here') : 't∞ = (−1, 0)', 'raw c-vi backed small', 9, [0.3, -1]);
    at(sph(C, 1, capTh, -0.5), L('d𝔽²(·, t∞) &lt; 1/8 ⟺ |u|² &gt; 7', 'd𝔽²(·, t∞) &lt; 1/8 ⟺ |u|² &gt; 7'), 'raw c-vi backed small', 7, [1, -0.4]);
    at(sph(C, 1, PI / 2, -0.35), 'κ = 1/2 · |u| = 1', 'raw c-cy backed small', 6, [1, 0.3]);
    at([0, 0, -1], phys ? L('原点：茶杯所在', 'origin: where the teacup is') : '0 ↦ (+1, 0)', 'raw c-ik backed small', 3, [-1, 0.6]);
    // the points of the target: folding from the floor, or recentring along a meridian
    const pts = dpPoints(), T = TARGETS[S.dtarget], cur = [];
    pts.forEach((u, k) => {
      const isFocus = k === T.focus, r = nrm(u);
      if (r < 1e-12) { cur.push([0, 0, -1.014]); sc.bead(cur[k], { color: P.magenta, r: 5.5, key: `pt${k}` }); return; }
      if (rec && !isFocus) { cur.push(v3.scale(sphereAt(u), 1.014)); sc.bead(cur[k], { color: P.magenta, r: 4, key: `pt${k}`, alpha: 0.6 }); return; }
      const path = (t) => (rec ? recenterAt(u, t) : foldAt(u, t)), trail = Array.from({ length: 25 }, (_, j) => path(e * j / 24));
      if (e > 0.004) sc.tube(`dp-trail${k}`, trail, { r: 0.014, color: P.magenta, alpha: 0.95 });
      const p = path(e); cur.push(p);
      sc.bead(p, { color: P.magenta, r: 5.5, key: `pt${k}` });
      if (!rec) sc.bead(floorAt(u), { color: P.magenta, r: 3, key: `fl${k}`, alpha: 0.55 });
    });
    if (!rec && pts.length > 1) sc.line([floorAt(pts[0]), floorAt(pts[1])], { color: P.magenta, width: 1.4, dash: [4, 3], alpha: 0.7 });
    if (e >= 0.98 && !rec) {
      if (pts.length > 1) sc.line([cur[0], cur[1]], { color: P.ink, width: 1.6, alpha: 0.9 });
      if (S.dtarget === 'k8') { sc.line([cur[0], [0, 0, -1.014]], { color: P.cyan, width: 1.2, dash: [4, 3], alpha: 0.85 }); sc.line([cur[0], [0, 0, 1.014]], { color: P.violet, width: 1.6 }); }
    }
    // labels
    const fl = floorAt(pts[T.focus]);
    if (!rec && pts.length > 1 && S.dtarget === 'far1000') at(floorAt(pts[1]), L('平直 |u − v|² = 250000', 'flat |u − v|² = 250000'), 'raw c-mg backed small', 6, [1, 0.6]);
    if (!rec && e < 0.98) at(fl, S.dtarget === 'far1000' ? '(1000, 0, 0)' : S.dtarget === 'k8' ? 'k = (8, 0, 0)' : 'e₁', 'raw c-mg backed small', 5, [0.6, 0.8]);
    let key;
    if (rec) key = `${PBAR}·p = (${D.pbarP.join(', ')}) ~ [1 : 0 : 0 : 0]`;
    else if (S.dtarget === 'far1000') key = `d𝔽² = ${D.pairD2} &lt; 1/8`;
    else if (S.dtarget === 'k8') key = `${D.k8.toOrigin} + ${D.k8.toThroat} = 1`;
    else if (S.dtarget === 'teacup') key = `d𝔽²(0, e₁) = ${D.teacup}`;
    else key = `d𝔽²(e₁, −e₁) = ${D.antipode}`;
    if (phys && !rec && S.dtarget === 'far1000') key = L(`不要恐慌：d𝔽² = ${D.pairD2}`, `don’t panic: d𝔽² = ${D.pairD2}`);
    at(cur[T.focus], e >= 0.98 || rec ? key : `λ = ${fix(lam, 2)}`, `raw ${rec ? 'c-ik' : 'c-mg'} backed small`, 10, [1, -0.5]);
    return dpAnchor(lam);
  }

  /* -- scene 4: the 8 × 8 board, the prefix staircase with the sequential ramp, and the voucher -- */
  function imAnchor(lam) {
    const e = smooth(lam);
    if (S.iview === 'voucher') return [VO.xs[0], VO.y - VO.hy - 0.03, (7 / 8 - 3 / 4 * e) * VO.hv + 0.06];
    const s = 6 * e, k = Math.min(5, Math.floor(s)), f = s - k, mid = (w) => stX(w[0]) + (w[1] - w[0] + 1) * ST.w / 2;
    return [mid(WINDOWS[k]) + (mid(WINDOWS[k + 1]) - mid(WINDOWS[k])) * f, ST.y - ST.hy - 0.03, s * ST.dz + ST.hz + 0.05];
  }
  function drawImprob(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', I = Mx.im, eta = etaNow(), g = roleMeshes();
    const showStair = S.iview !== 'voucher', showVoucher = S.iview !== 'prefix6';
    const pl = mesh(); pushSpan(pl, [IB.cx - 4 * IB.sp - 0.03, -4 * IB.sp - 0.03, -0.035], [IB.cx + 4 * IB.sp + 0.03, 4 * IB.sp + 0.03, 0]); sc.poly('im-plinth', pl, { color: P.dim, edges: false });
    const offH = (1 - eta) / 8 * IB.hb;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const c = ibCell(i, j);
      if (i === j) pushCol(g.vi, c[0], c[1], IB.h, IB.h, IB.hb / 8);
      else if (offH > 0.012) pushCol(g.cy, c[0], c[1], IB.h, IB.h, offH);
      else pushCol(g.dm, c[0], c[1], IB.h, IB.h, 0.012);
    }
    const c07 = ibCell(0, 7);
    at([c07[0], c07[1], Math.max(offH, 0.012)], phys ? L(`56 座桥 · η = ${fix(eta, 2)}`, `56 bridges · η = ${fix(eta, 2)}`) : `(1 − η)/8 · 56 · η = ${fix(eta, 2)}`, 'raw c-cy backed small', 8, [0.4, -1]);
    const c00 = ibCell(7, 7);
    at([c00[0], c00[1], IB.hb / 8], L('对角 1/8 · 8', 'diagonal 1/8 · 8'), 'raw c-vi backed small', 6, [0.6, 0.8]);
    if (showStair) {
      const s = 6 * e;
      for (let k = 0; k <= 6; k++) {
        const gk = k === 0 ? 1 : clamp(s - (k - 1), 0, 1), [lo, hi] = WINDOWS[k];
        if (gk <= 0) continue;
        pushSpan(k === 6 ? g.vi : g.cy, [stX(lo) + 0.002, ST.y - ST.hy, k * ST.dz], [stX(hi + 1) - 0.002, ST.y + ST.hy, k * ST.dz + ST.hz * gk]);
      }
      const nSeq = 43 * e;
      for (let i = 0; i < 43; i++) {
        const x = stX(i) + ST.w / 2, h = (i + 1) * SEQ.dz;
        if (i < nSeq) pushCol(i === 42 ? g.vi : g.mg, x, SEQ.y, ST.w * 0.42, SEQ.hy, h);
        else pushCol(g.dm, x, SEQ.y, ST.w * 0.42, SEQ.hy, 0.01);
      }
      at([stX(42) + ST.w / 2, ST.y, 6 * ST.dz + ST.hz], phys ? L('目标位给出：6 步落到 42', 'target bits given: 6 steps to 42') : 'Π₆ = P₄₂ · 101010₂', 'raw c-vi backed small', 9, [1, -0.8]);
      at([stX(0), ST.y, ST.hz], '[0..63] · Π₀', 'raw c-cy backed small', 5, [-1, 0.4]);
      at([stX(21), SEQ.y, 22 * SEQ.dz], L('顺序盲扫 0..42：43 步', 'blind scan 0..42: 43 steps'), 'raw c-mg backed small', 7, [-0.5, -1]);
    }
    if (showVoucher) {
      const [xA, xB, xC] = VO.xs, y = VO.y, hv = VO.hv;
      pushCol(g.cy, xA, y, VO.hx, VO.hy, (7 / 8 - 3 / 4 * e) * hv);
      pushCol(g.mg, xB, y, VO.hx, VO.hy, 3 / 4 * e * hv); pushCol(g.vi, xB, y, VO.hx, VO.hy, 1 / 8 * e * hv, 3 / 4 * e * hv);
      pushCol(g.vm, xC, y, VO.hx, VO.hy, (1 / 8 + 3 / 4 * e) * hv);
      sc.line([[xC - VO.hx - 0.03, y - VO.hy, 0.6 * hv], [xC + VO.hx + 0.03, y - VO.hy, 0.6 * hv]], { color: P.ink, width: 1.4, dash: [4, 3] });
      at([xA, y, (7 / 8 - 3 / 4 * e) * hv], e >= 0.98 ? `S′ₖ = ${I.voucher.SkPrime}` : `Sₖ = ${fix(7 / 8 - 3 / 4 * e, 3)}`, 'raw c-cy backed small', 7, [-0.6, -1]);
      at([xB, y, 7 / 8 * e * hv], phys ? L(`母层账单 ${I.voucher.parent}，税 +1/8`, `parent bill ${I.voucher.parent}, tax +1/8`) : `3/4 + 1/8 = ${I.voucher.parent} · +1/8`, 'raw c-mg backed small', 8, [0.2, -1]);
      at([xC + VO.hx, y, 0.6 * hv], `3/5 · +${I.voucher.margin}`, 'raw c-ik backed small', 6, [1, 0]);
    }
    polyGroups('im', g, P.ink);
    return imAnchor(lam);
  }

  /* -- scene 5: towel, Babel fish and Marvin -- */
  function trAnchor(lam) {
    const e = clamp(lam, 0, 1);
    if (S.tfocus === 'babel') { const c = bbCell(0, 1); return [c[0], c[1], (1 - e) / 8 * BB.hb + 0.06]; }
    if (S.tfocus === 'marvin') {
      if (S.tradius === 'morph') { const R1 = r1Of('morph', e); return [MVC[0], MVC[1], 2 * R1 * MV.s + 0.05]; }
      return v3.add(marvinProbe(r1Of(S.tradius, e), e), [0, -0.03, 0.04]);
    }
    return v3.add(twAt(2 * TAU * e), [0, -0.02, TW.w + 0.05]);
  }
  function drawTriad(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = lam, phys = S.lens === 'phys', Tr = Mx.tr, g = roleMeshes(), f = S.tfocus;
    const showT = f === 'all3' || f === 'towel', showB = f === 'all3' || f === 'babel', showM = f === 'all3' || f === 'marvin';
    if (showT) {
      const base = mesh(); pushFrustum(base, -0.03, 0, TW.r + 0.12, TW.r + 0.1, 40, TWC[0], TWC[1]); pushFrustum(base, 0, TW.top - 0.04, 0.11, 0.09, 32, TWC[0], TWC[1]); sc.poly('tr-towel-base', base, { color: P.dim, edges: false });
      sc.surface('tr-ribbon', (th, w) => v3.add(twAt(th), [0, 0, w * TW.w]), { u: [0, 2 * TAU], v: [-1, 1], nu: 120, nv: 2, colors: [P.cyan, P.magenta], value: (th) => (th < TAU ? 0 : 1), range: [0, 1] });
      const pm = twAt(2 * TAU * e), out = [Math.cos(2 * TAU * e) * 0.035, Math.sin(2 * TAU * e) * 0.035, 0];
      sc.bead(v3.add(pm, out), { color: P.violet, r: 6, key: 'lift' });
      const lift = Math.cos(TAU * e), liftTxt = Math.abs(lift - 1) < 1e-9 ? '+1' : Math.abs(lift + 1) < 1e-9 ? '−1' : mn(fix(lift, 2));
      at(v3.add(pm, out), phys ? L(`毛巾翻面 ${Math.round(720 * e)}° · ${liftTxt}`, `towel turned ${Math.round(720 * e)}° · ${liftTxt}`) : `${Math.round(720 * e)}° · z = w² · ${liftTxt}`, 'raw c-vi backed small', 9, [1, -0.6]);
      at(twAt(TAU * 0.98), '360° · −1', 'raw c-cy backed small', 4, [-1, 0]);
      // the aperture: ψ fixed along x, φ turning by 90°·λ; the Born bar cos²(90°·λ)
      const top = [TWC[0], TWC[1], TW.top], a = PI / 2 * e;
      sc.tube('tr-psi', [v3.add(top, [-0.26, 0, 0]), v3.add(top, [0.26, 0, 0])], { r: 0.012, color: P.cyan });
      sc.tube('tr-phi', [v3.add(top, [-0.26 * Math.cos(a), -0.26 * Math.sin(a), 0.03]), v3.add(top, [0.26 * Math.cos(a), 0.26 * Math.sin(a), 0.03])], { r: 0.012, color: VM });
      const born = Math.cos(a) ** 2;
      pushCol(g.vi, BORN_X, TWC[1], 0.045, 0.045, born * 0.5);
      at([BORN_X, TWC[1], born * 0.5], phys ? L(`毛巾遮挡：重叠 ${fix(born, 2)}`, `towel shield: overlap ${fix(born, 2)}`) : `|⟨φ, ψ⟩|² = ${fix(born, 2)}`, 'raw c-vi backed small', 7, [1, -0.2]);
    }
    if (showB) {
      const pl = mesh(); pushSpan(pl, [BBC[0] - 4 * BB.sp - 0.02, BBC[1] - 4 * BB.sp - 0.02, -0.03], [BBC[0] + 4 * BB.sp + 0.02, BBC[1] + 4 * BB.sp + 0.02, 0]); sc.poly('tr-babel-plinth', pl, { color: P.dim, edges: false });
      const offH = (1 - e) / 8 * BB.hb;
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
        const c = bbCell(i, j);
        if (i === j) pushCol(g.vi, c[0], c[1], BB.h, BB.h, BB.hb / 8);
        else pushCol(offH > 0.01 ? g.cy : g.dm, c[0], c[1], BB.h, BB.h, Math.max(offH, 0.01));
      }
      const my = BBC[1] + 4 * BB.sp + 0.14;
      pushCol(g.vi, BBC[0] - 0.12, my, 0.05, 0.05, 1 / 8 * BB.hm);
      pushCol(g.cy, BBC[0] + 0.05, my, 0.05, 0.05, 7 / 8 * e * BB.hm);
      at([BBC[0] + 0.05, my, 7 / 8 * e * BB.hm], e >= 0.999 ? (phys ? L('巴别鱼：1/8 + 7/8 = 1', 'Babel fish: 1/8 + 7/8 = 1') : `${Tr.babel.kept} + ${Tr.babel.discarded} = ${Tr.babel.total}`) : `${fix(7 / 8 * e, 3)} / 7/8`, 'raw c-cy backed small', 8, [0.6, -1]);
      at([BBC[0] - 0.12, my, 1 / 8 * BB.hm], `Φ_P(ρ₀) · 1/8`, 'raw c-vi backed small', 5, [-1, -0.4]);
    }
    if (showM) {
      const R1 = Tr.R1, mx = MVC;
      const fl = mesh(); pushFrustum(fl, -0.012, 0, MV.s + 0.08, MV.s + 0.08, 48, mx[0], mx[1]); sc.poly('tr-marvin-floor', fl, { color: P.dim, edges: false });
      sc.surface('tr-bowl', (th, ph) => sph([mx[0], mx[1], MV.s], MV.s, th, ph), { u: [0.04, PI / 2 + 0.2], v: [0, TAU], nu: 18, nv: 64, color: P.dim, grid: { every: [3, 8], color: P.ink, alpha: 0.24 } });
      const ri = R1 * MV.s * 0.985;
      sc.surface('tr-inner', (th, ph) => sph([mx[0], mx[1], R1 * MV.s], ri, th, ph), { u: [0, PI], v: [0, TAU], nu: 24, nv: 48, color: P.violet });
      const up = Tr.probeU, pp = marvinProbe(R1, up);
      sc.bead(v3.add(pp, [0, -0.01, 0]), { color: P.ink, r: 4, key: 'probe' });
      const eps = Tr.epsNow, bx = MV_BAR_X;
      pushCol(Math.abs(eps) > 1e-9 ? g.mg : g.dm, bx, mx[1], 0.035, 0.035, Math.abs(eps) * MV.he);
      sc.line([[bx - 0.06, mx[1] - 0.04, 7 / 16 * MV.he], [bx + 0.06, mx[1] - 0.04, 7 / 16 * MV.he]], { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.8 });
      const eTxt = Math.abs(eps) < 1e-9 ? 'ℰ ≡ 0' : (S.tradius === 'r18' && up >= 0.999) || (S.tradius === 'morph' && R1 <= 1 / 8 + 1e-9) ? `ℰ(1, 0) = ${mn(Tr.marvin.eps18)}` : `ℰ(${fix(up, 2)}, 0) = ${mn(fix(eps, 3))}`;
      at([bx, mx[1], Math.abs(eps) * MV.he], phys && Math.abs(eps) < 1e-9 ? L('马文：R₁ = R₂，残差恒零', 'Marvin: R₁ = R₂, the residual is zero') : eTxt, 'raw c-mg backed small', 9, [1, -0.6]);
      at([mx[0], mx[1], 2 * R1 * MV.s], `R₁ = ${R1 >= 0.999 ? '1' : R1 <= 0.1251 ? '1/8' : fix(R1, 3)}`, 'raw c-vi backed small', 8, [-0.8, -1]);
      at([bx, mx[1], 7 / 16 * MV.he], 'sup |ℰ| = 7/16', 'raw c-ik small', 3, [1, 0.4], true);
    }
    polyGroups('tr', g, P.ink);
    return trAnchor(lam);
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'orphan' ? orAnchor(lam) : S.scene === 'base13' ? b13Anchor(lam) : S.scene === 'dontpanic' ? dpAnchor(lam) : S.scene === 'improb' ? imAnchor(lam) : trAnchor(lam));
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

  /* ---------- HUD, legend, readouts ---------- */
  const LEGENDS = {
    orphan: (phys) => (S.oframe === 'splits20'
      ? [['cy', L('过去坐标位', 'past coordinate bits')], ['mg', L('目标坐标位', 'goal coordinate bits')], ['vi', '42'], ['vm', L('叉积平行四边形', 'cross-product parallelogram')]]
      : [['cy', phys ? L('问题已失的原像 · q = 0', 'preimages, question lost · q = 0') : 'q = 0 · 21'], ['mg', S.oframe === 'f128' ? 'q = 1 · 21' : L('q = 1 超出', 'q = 1 outside')], ['vi', L('42 与叉积 M', '42 and the cross product M')], ['vm', L('问题 × 答案的平行四边形', 'question × answer parallelogram')]]),
    base13: () => (S.bradix === 'cassini'
      ? [['cy', '8² · 5 × 13 · 8 × 21'], ['mg', '56 · 13²'], ['vm', '49'], ['vi', '±1 · gcd']]
      : [['cy', L('扫过的进制 · 商块', 'radix swept · quotient blocks')], ['mg', L('余数', 'remainder')], ['vi', L('锁定的进制 · gcd', 'locked radix · gcd')]]),
    dontpanic: (phys) => [['cy', L('κ = 1/2 赤道带', 'κ = 1/2 belt')], ['vi', phys ? L('喉帽：不要恐慌', 'throat cap: don’t panic') : 'd𝔽²(·, t∞) &lt; 1/8'], ['mg', L('目标点与轨迹', 'targets and paths')], ['dm', L('球与平直切面', 'sphere and flat floor')]],
    improb: () => [['cy', L('桥 (1 − η)/8 · 窗口', 'bridges (1 − η)/8 · windows')], ['vi', L('对角 1/8 · P₄₂ · 税', 'diagonal 1/8 · P₄₂ · tax')], ['mg', L('顺序扫描 · 借记', 'scan · debit')]].concat(S.iview === 'prefix6' ? [] : [['vm', '1 − S′ₖ']]),
    triad: () => [['cy', L('第一叶 · ψ · 丢掉的 7/8', 'first sheet · ψ · discarded 7/8')], ['mg', L('第二叶 · 残差 |ℰ|', 'second sheet · residual |ℰ|')], ['vi', L('提升 · 对角 · 内球', 'lift · diagonal · inner sphere')], ['vm', 'φ']]
  };
  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fix(v, 3) : two;
  };
  const lamText = (lam) => (lam <= 0 ? '0' : lam >= 1 ? '1' : fmtProg(lam));
  const lamNote = (lam, zh, en) => (lam >= 1 ? '' : lam <= 0 ? L(` · λ = 0：${zh}`, ` · λ = 0: ${en}`) : L(` · λ = ${lamText(lam)}（MODEL 过渡画面）`, ` · λ = ${lamText(lam)} (MODEL transition)`));
  function hudText(Mx) {
    const phys = S.lens === 'phys', lam = clamp(S.lam, 0, 1);
    let big, sub2;
    if (S.scene === 'orphan') {
      const A = Mx.or;
      big = S.oframe === 'splits20' ? `C(6, 3) = ${A.splits} · 2³ ∩ 2³ = {42}` : S.oframe === 'f64' ? `42 mod d = 42 · d = 43..63 · ${A.klein64}` : `a = q·d + 42 ≤ 127 · ${A.q0} + ${A.q1} = ${A.twoFrames}`;
      const t = triadAt(S.omode, lam), M = icross(t.X, t.Y);
      sub2 = phys ? (S.omode === 'erase' ? L('问题被抹去，答案还在：意义叉积随之坍缩', 'the question is erased, the answer stays: the meaning cross product collapses') : L('问题与答案张成的面积就是意义 M', 'the area spanned by question and answer is the meaning M'))
        : S.omode === 'erase' ? `((1 − λ)${IXQ}) × ${IXA} = ${vec(M.map((c) => Number(c.toFixed(2))))}` : S.omode === 'qxa' ? `${IXQ} × ${IXA} = (−1, −1, 1) · ‖M‖² = 3` : S.omode === 'axq' ? `${IXA} × ${IXQ} = (1, 1, −1)` : `${IXA} × ${IXA} = 0`;
      sub2 += lamNote(lam, S.omode === 'erase' ? '问题矢完整' : '叉积尚未张开', S.omode === 'erase' ? 'the question ray is whole' : 'the cross product has not opened');
    } else if (S.scene === 'base13') {
      const B = Mx.b13;
      big = S.bradix === 'cassini' ? '8³ − 7³ = 13² · 5 × 13 − 8² = +1' : S.bradix === 'b10' ? '42₁₀ = 4 × 10 + 2 = 42' : '42₁₃ = 4 × 13 + 2 = 54 = 6 × 9';
      sub2 = phys ? (B.beats > 1 ? L('十三进制的答案不肯被十进制的 42 整除：钟走三拍', 'the base-13 answer will not divide by the decimal 42: the clock ticks three beats') : L('配平的除法一拍归零：钟停了', 'the balanced division is zero in one beat: the clock stops'))
        : B.steps.map(([a, b, q, r]) => `${a} = ${q} × ${b} + ${r}`).join(' → ') + (B.beats > 1 ? ` · [${B.quotients[0]}; ${B.quotients.slice(1).join(', ')}]` : '');
      sub2 += lamNote(lam, S.bradix === 'cassini' ? '内核还在立方体里' : '游标在 b = 5', S.bradix === 'cassini' ? 'the core is still inside the cube' : 'the cursor is at b = 5');
    } else if (S.scene === 'dontpanic') {
      const D = Mx.dp;
      big = S.dmode === 'recenter' ? `${PBAR}·p = (1 + |u|², 0, 0, 0)` : S.dtarget === 'far1000' ? `d𝔽² = 250000/1250002250001 &lt; 1/8` : S.dtarget === 'k8' ? 'd𝔽²(0, k) + d𝔽²(k, t∞) = 64/65 + 1/65 = 1' : S.dtarget === 'teacup' ? 'd𝔽²(0, e₁) = 1/2' : 'd𝔽²(e₁, −e₁) = 1';
      sub2 = phys ? L('远处的巨物被折进喉帽：不要恐慌', 'the huge far away folds into the throat cap: don’t panic')
        : S.dtarget === 'far1000' ? L(`两点都需 |u|² &gt; 7，且 8|u − v|² &lt; (1 + |u|²)(1 + |v|²)；d𝔽²(0, u) = ${D.fromOrigin}`, `needs |u|², |v|² &gt; 7 and 8|u − v|² &lt; (1 + |u|²)(1 + |v|²); d𝔽²(0, u) = ${D.fromOrigin}`)
          : L('d𝔽² 是图卡上的四分之一弦长平方；度量是 d𝔽', 'd𝔽² is the quarter squared chord on the chart; the metric is d𝔽');
      sub2 += lamNote(lam, S.dmode === 'recenter' ? '视点还在远处' : '点还在平直切面上', S.dmode === 'recenter' ? 'the view is still far away' : 'the points are still on the flat floor');
    } else if (S.scene === 'improb') {
      const eta = etaNow(), I = Mx.im, ex = I.exact;
      big = ex ? `η = ${ex.eta} · 1 − 7η/8 = ${ex.success} · S = ${ex.entropy}` : `η = ${fix(eta, 2)} · 1 − 7η/8 = ${fix(1 - 7 * eta / 8, 3)}`;
      sub2 = phys ? L('非概率引擎：η 从 1 推回 0，56 座桥重开', 'the improbability drive: η pushed from 1 back to 0 reopens the 56 bridges')
        : S.iview === 'voucher' ? `txDemo = (7/8, 3/4, 1/8) · S′ₖ = 1/8 · +11/40 · +1/8` : `Π₁ … Π₆: 32, 16, 8, 4, 2, 1 · 6 ${L('步对', 'vs')} 43`;
      sub2 += lamNote(lam, S.ieta === 'rail' ? 'η = 1，桥全断' : '尚未起步', S.ieta === 'rail' ? 'η = 1, every bridge down' : 'not started');
    } else {
      const Tr = Mx.tr;
      big = S.tfocus === 'towel' ? '360° → −1 · 720° → +1 · |⟨φ, ψ⟩|² → 0' : S.tfocus === 'babel' ? '‖Φ_P(ρ₀)‖² + ‖ρ₀ − Φ_P(ρ₀)‖² = 1/8 + 7/8 = 1' : S.tfocus === 'marvin' ? 'ℰ = 4R₁(R₁ − R₂)(u² + v²)/(R₁² + u² + v²)' : '+1 → −1 → +1 · 1/8 + 7/8 = 1 · ℰ → 0';
      sub2 = phys ? L('毛巾、巴别鱼、马文：三个不变量（MODEL 读法）', 'towel, Babel fish, Marvin: three invariants (MODEL reading)')
        : `R₁ = ${fix(Tr.R1, 3)} · ℰ(${fix(Tr.probeU, 2)}, 0) = ${mn(fix(Tr.epsNow, 3))} · ${L('R₁ = 1/8 时 ℰ(1, 0) = −28/65', 'at R₁ = 1/8, ℰ(1, 0) = −28/65')}`;
      sub2 += lamNote(lam, '提升在 +1，孔径与 ψ 同向', 'the lift is at +1, the aperture along ψ');
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene](phys).map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    orphan: ['原像个数', 'Number of preimages'],
    base13: ['42 读作 b 进制', '42 read in base b'],
    dontpanic: ['d𝔽² 读数', 'The d𝔽² reading'],
    improb: ['判别率 1 − 7η/8', 'Success 1 − 7η/8'],
    triad: ['三器不变量', 'The three invariants']
  };
  const NOTES_RO = {
    orphan: ['页面对 0 ≤ a ≤ 127 与 1 ≤ d ≤ 63 逐对检查 a mod d = 42，数出 Klein64 里 21 个、两帧里 42 个原像，并核对 q ≥ 2 无解；6 位里的 20 种三位掩码逐个求出过去平面与目标平面并核对两者只交于 42；叉积用整数算。柱高与晶格摆法是画法（MODEL）。', 'The page checks a mod d = 42 for every pair 0 ≤ a ≤ 127, 1 ≤ d ≤ 63, counting 21 preimages in Klein64 and 42 in two frames and checking that q ≥ 2 has none; for each of the 20 three-bit masks it builds the past and goal planes and checks that they meet only at 42; the cross products are integer. The pillar heights and the lattice layout are drawing choices (MODEL).'],
    base13: ['4b + 2 对 b = 5..36 逐个求值，只有 b = 13 给出 54；辗转相除逐拍算出商与余数，连分数用 BigInt 精确分数还原成 54/42；卡西尼值对 n = 1..20 逐个核对；12/42 的六位长除用 BigInt 核对 q·前缀 + 余数 = 10⁶·p。塔与墙的尺寸是画法（MODEL）。', 'The page evaluates 4b + 2 for b = 5..36 and only b = 13 gives 54; the repeated division is computed beat by beat and the continued fraction is turned back into 54/42 with exact BigInt fractions; the Cassini values are checked for n = 1..20; the six-digit long division of 12/42 is checked in BigInt as q·prefix + remainder = 10⁶·p. The sizes of towers and walls are drawing choices (MODEL).'],
    dontpanic: ['d𝔽² 用 BigInt 算两遍：闭式 |u − v|²/((1 + |u|²)(1 + |v|²)) 与 Φ(u)、Φ(v) 四个坐标之差平方和的四分之一，二者逐位相等；p̄·p 用整数四元数乘法算出。平直切面的对数半径与折叠轨迹是画法（MODEL）；球画的是 u₃ = 0 的切片。', 'd𝔽² is computed twice in BigInt, by the closed form |u − v|²/((1 + |u|²)(1 + |v|²)) and as a quarter of the squared differences of the four coordinates of Φ(u) and Φ(v), and the two agree exactly; p̄·p is an integer quaternion product. The log radius of the flat floor and the fold paths are drawing choices (MODEL); the sphere is the slice u₃ = 0.'],
    improb: ['读数里标 [NUM] 的是精确值：η 固定在 1、1/2、0 时，判别率、纯度与线性熵是 BigInt 精确分数，纯度由 64 个矩阵元的平方逐项相加，再与 1/8 + (7/8)(1 − η)² 核对；前缀窗口由 42 的位逐级截出（整数）；txDemo 凭证的五个数是精确分数。标 [MODEL ≈] 的是跟随时间轴的 η = 1 − λ 及其判别率、纯度与线性熵，用 IEEE-754 浮点算并四舍五入显示，不是精确值。桥高与台阶是画法（MODEL）。', 'Readouts tagged [NUM] are exact: with η fixed at 1, 1/2 or 0 the success, purity and linear entropy are exact BigInt fractions, the purity being the sum of the squares of the 64 entries checked against 1/8 + (7/8)(1 − η)²; the prefix windows are cut level by level from the bits of 42 (integers); the five numbers of the txDemo voucher are exact fractions. Readouts tagged [MODEL ≈] are the rail value η = 1 − λ and its success, purity and linear entropy, computed in IEEE-754 floating point and shown rounded, not exact. Bridge heights and the steps are drawing choices (MODEL).'],
    triad: ['读数里标 [NUM] 的是精确值：ρ₀ 的 8 个对角质量与 56 个副对角质量用 BigInt 相加得 1/8 + 7/8 = 1；ℰ 在 R₁ = 1/8、(1, 0) 处用精确分数得 −28/65，R₁ = R₂ = 1 时在 81 个有理点上逐个为 0。标 [MODEL ≈] 的是随 λ 变化的实时读数：提升 cos(2πλ)、玻恩重叠 cos²(πλ/2)、连续插值的 R₁(λ) 与实时 ℰ，都用 IEEE-754 浮点算并四舍五入显示，不是精确值。提升 e^{iπt} 的平方在 41 个 t 上与 e^{2πit} 用浮点逐点核对，误差不超过 10⁻¹²。螺旋带、孔径与球的摆法是画法（MODEL）。', 'Readouts tagged [NUM] are exact: the 8 diagonal and 56 off-diagonal masses of ρ₀ are added in BigInt to 1/8 + 7/8 = 1; ℰ at R₁ = 1/8 and (1, 0) is −28/65 as an exact fraction, and for R₁ = R₂ = 1 it is 0 at each of 81 rational points. Readouts tagged [MODEL ≈] are the live values along λ: the lift cos(2πλ), the Born overlap cos²(πλ/2), the interpolated R₁(λ) and the live ℰ, all computed in IEEE-754 floating point and shown rounded, not exact. The square of the lift e^{iπt} is checked against e^{2πit} in floating point at 41 values of t, within 10⁻¹². The ribbon, the aperture and the spheres are drawing choices (MODEL).']
  };
  const FORMULA = {
    orphan: 'a = q·d + 42, d ≥ 43 · a ≤ 63: 21 · a ≤ 127: 42 · q<span class="ix">Q</span> × q<span class="ix">A</span> = (−1, −1, 1) · 0 × q<span class="ix">A</span> = 0',
    base13: '4b + 2 = 54 ⟺ b = 13 · 54 = 1·42 + 12 · 42 = 3·12 + 6 · 12 = 2·6 · 9/7 = 54/42',
    dontpanic: 'd𝔽²(u, v) = |u − v|²/((1 + |u|²)(1 + |v|²)) · d𝔽²(u, t∞) = 1/(1 + |u|²) &lt; 1/8 ⟺ |u|² &gt; 7',
    improb: 'P = 1 − 7η/8 · Tr ρ² = 1/8 + (7/8)(1 − η)² · 64 → 32 → … → 1 · txDemo net +1/8',
    triad: 'z ↦ z²: 360° → −1 · Pᵢ = |i⟩⟨i|: 1/8 + 7/8 = 1 · ℰ = 4R₁(R₁ − R₂)(u² + v²)/(R₁² + u² + v²)'
  };
  const CTL_NOTES = {
    orphan: ['λ 抹去问题矢（或张开叉积）。右上角选叉积的次序，以及单帧 64、两帧 128 或 20 种正交分裂。', 'λ erases the question ray (or opens the cross product). Top right, choose the order of the cross product, and one frame of 64, two frames of 128 or the 20 orthogonal splits.'],
    base13: ['λ 让进制游标从 b = 5 扫过去（或把 7³ 内核抽出），同时让欧氏钟逐拍长出。右上角换除法对与进制。', 'λ sweeps the radix cursor from b = 5 (or lifts the 7³ core out), while the Euclid clock grows beat by beat. Top right, choose the division pair and the radix.'],
    dontpanic: ['λ 把目标点从平直切面折上球面，或沿经线把视点移回原点。右上角换目标与模式。', 'λ folds the target points from the flat floor onto the sphere, or moves the view back to the origin along a meridian. Top right, choose the target and the mode.'],
    improb: ['λ 推动 η = 1 − λ、前缀二分与凭证。右上角把 η 固定在 1、1/2、0，或只看前缀与凭证。', 'λ drives η = 1 − λ, the prefix halvings and the voucher. Top right, fix η at 1, 1/2 or 0, or show only the prefixes or the voucher.'],
    triad: ['λ 转动提升与孔径、捏掉副对角、胀大马文的内球。右上角选一器或三器，以及内球半径。', 'λ turns the lift and the aperture, pinches the off-diagonals and swells the inner sphere of Marvin. Top right, choose one item or all three, and the inner radius.']
  };
  const PILLS = {
    orphan: () => `<strong>${orphanAudit(S.omode, S.oframe).count}</strong> ${L('个原像', 'preimages')}`,
    base13: () => '42₁₃ <strong>54</strong>',
    dontpanic: () => (S.dtarget === 'far1000' ? 'd𝔽² <strong>&lt; 1/8</strong>' : `d𝔽² <strong>${S.dtarget === 'k8' ? '1/65' : S.dtarget === 'teacup' ? '1/2' : '1'}</strong>`),
    improb: () => `P <strong>${S.ieta === 'rail' ? fix(1 - 7 * etaNow() / 8, 2) : etaRow(ETA_SNAP[S.ieta]).success}</strong>`,
    triad: () => '<strong>1/8 + 7/8 = 1</strong>'
  };
  /* the 8 × 8 badge grid */
  const gridEl = $('grid64');
  const badges = Array.from({ length: 64 }, (_, k) => { const b = document.createElement('span'); b.className = 'b'; b.textContent = String(k); gridEl.appendChild(b); return b; });
  function drawGrid(Mx) {
    let label, list, count = 64, cls = () => 'dm', txt = (k) => String(k);
    if (S.scene === 'orphan') {
      const A = Mx.or;
      if (S.oframe === 'splits20') {
        const ps = new Set(A.lowHigh.past), gs = new Set(A.lowHigh.goal);
        cls = (w) => (w === 42 ? 'vi on sel' : ps.has(w) ? 'cy on' : gs.has(w) ? 'mg on' : 'dm');
        label = L('64 个字：青色 ℱ_Past(2)（低三位 = 2），品红 𝒞_Goal(5)（高三位 = 5），紫色交点 42', 'the 64 words: cyan ℱ_Past(2) (low bits 2), magenta 𝒞_Goal(5) (high bits 5), violet meet 42');
        list = `${setStr(A.lowHigh.past)} ∩ ${setStr(A.lowHigh.goal)} = {42}`;
      } else {
        cls = (w) => (w === 42 ? 'vi on sel' : w >= 43 ? 'cy on' : 'dm');
        label = L('Klein64 的 64 个字：青色是使 42 mod d = 42 的除数 d，紫色是 42', 'the 64 words of Klein64: cyan the divisors d with 42 mod d = 42, violet 42');
        list = `d ∈ {43, …, 63} · ${A.klein64} · ${L('两帧', 'two frames')} ${A.twoFrames}`;
      }
    } else if (S.scene === 'base13') {
      const B = Mx.b13, chain = new Set(B.chain);
      cls = (w) => (w === B.target ? 'vi on sel' : w === 42 ? 'mg on' : chain.has(w) && w > 0 ? 'cy on' : 'dm');
      label = L('0..63：紫色是 42 读出的值，品红是十进制的 42，青色是欧氏链', '0..63: violet the value read from 42, magenta the decimal 42, cyan the Euclid chain');
      list = `${B.chain.join(' → ')} · gcd ${B.gcd}`;
    } else if (S.scene === 'dontpanic') {
      const D = Mx.dp, tsq = Number(D.uSq);
      cls = (k) => (k === 0 ? 'ik on' : k === 1 ? 'cy on' : k > 7 ? `vi on${k === tsq ? ' sel' : ''}` : `dm${k === tsq ? ' sel' : ''}`);
      label = L('|u|² = 0..63：青色 |u|² = 1 在赤道带，紫色 |u|² &gt; 7 在喉帽 d𝔽²(u, t∞) &lt; 1/8', '|u|² = 0..63: cyan |u|² = 1 on the belt, violet |u|² &gt; 7 in the throat cap d𝔽²(u, t∞) &lt; 1/8');
      list = `|u|² = ${D.uSq} · |v|² = ${D.vSq} · ${D.bothBeyondSeven ? L('都 &gt; 7', 'both &gt; 7') : L('不都 &gt; 7', 'not both &gt; 7')}`;
    } else if (S.scene === 'improb') {
      if (S.iview === 'prefix6') {
        const k = Math.min(6, Math.round(6 * smooth(S.lam))), [lo, hi] = WINDOWS[k];
        cls = (w) => (w === 42 ? 'vi on sel' : w >= lo && w <= hi ? 'cy on' : 'dm');
        label = L('64 个地址：青色是当前前缀窗口，紫色是目标 42', 'the 64 addresses: cyan the current prefix window, violet the target 42');
        list = `Π${sub(k)}: [${lo}..${hi}] · ${hi - lo + 1}`;
      } else {
        const eta = etaNow(), off = fix(1 - eta, 2);
        cls = (k) => ((k >> 3) === (k & 7) ? 'vi on' : 1 - eta > 0.005 ? 'cy on' : 'dm');
        txt = (k) => ((k >> 3) === (k & 7) ? '1' : off);
        label = L('8 × ρ(η) 的 64 个元：紫色对角 1，青色副对角 1 − η', 'the 64 entries of 8 × ρ(η): violet diagonal 1, cyan off-diagonal 1 − η');
        const ex = Mx.im.exact;
        list = ex ? `η = ${ex.eta} · Tr ρ² = ${ex.purity}` : `η ≈ ${fix(eta, 2)} · Tr ρ² ≈ ${fix(1 / 8 + 7 / 8 * (1 - eta) ** 2, 4)}`;
      }
    } else {
      const e = clamp(S.lam, 0, 1), off = fix(1 - e, 2);
      cls = (k) => ((k >> 3) === (k & 7) ? 'vi on' : 1 - e > 0.005 ? 'cy on' : 'dm');
      txt = (k) => ((k >> 3) === (k & 7) ? '1' : off);
      label = L('8 × ρ₀ 捏合时的 64 个元：紫色对角留下，青色副对角被捏掉', 'the 64 entries of 8 × ρ₀ under pinching: violet diagonal kept, cyan off-diagonal pinched away');
      list = `1/8 + 7/8 = 1 · λ = ${fix(e, 2)}`;
    }
    badges.forEach((b, k) => {
      const hide = k >= count;
      if (b.hidden !== hide) b.hidden = hide;
      if (hide) return;
      const c = `b ${cls(k)}`, t = txt(k);
      if (b.className !== c) b.className = c; if (b.textContent !== t) b.textContent = t;
    });
    $('roGridLabel').innerHTML = label; $('roGrid').innerHTML = list;
  }
  function drawText(Mx) {
    const phys = S.lens === 'phys', A = Mx.or, B = Mx.b13, D = Mx.dp, I = Mx.im, Tr = Mx.tr;
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'orphan') { key = `${A.count}`; ksub = ` · ${A.oframe === 'f64' ? 'a ≤ 63' : 'a ≤ 127'} · C(6, 3) = ${A.splits}`; }
    else if (S.scene === 'base13') { key = S.bradix === 'b10' ? '42' : '54 = 6 × 9'; ksub = ` · b = ${S.bradix === 'b10' ? 10 : 13} · gcd ${B.gcd}`; }
    else if (S.scene === 'dontpanic') { key = S.dtarget === 'far1000' ? D.pairD2 : S.dtarget === 'k8' ? `${D.k8.toOrigin} + ${D.k8.toThroat}` : S.dtarget === 'teacup' ? D.teacup : D.antipode; ksub = S.dtarget === 'far1000' ? ' &lt; 1/8' : ''; }
    else if (S.scene === 'improb') { key = I.exact ? I.exact.success : `≈ ${fix(I.successNow, 4)}`; ksub = ` · ${I.exact ? `η = ${I.exact.eta}` : `η ≈ ${fix(I.etaNow, 2)}`}`; }
    else { key = '1/8 + 7/8 = 1'; ksub = ` · ${Tr.marvin.eps18} → 0`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    drawGrid(Mx);
    $('roOrphan').innerHTML = `Klein64: ${A.klein64} · ${L('两帧', 'two frames')}: ${A.q0} + ${A.q1} = ${A.twoFrames} · q ≥ 2: 2d + 42 ≥ ${A.q2Min} · C(6, 3) = ${A.splits} (${A.unorderedSplits}) · ${IXQ} × ${IXA} = ${vec(A.qxa)} · ${IXA} × ${IXQ} = ${vec(A.axq)}`;
    $('roBase13').innerHTML = `4b + 2 = 54 ⟹ b ∈ ${setStr(B.solutions54)} · 13 = p${sub(B.thirteenIndex)} · ${B.primorial} · 8³ − 7³ = ${B.cubeDiff} · ${B.cassini5 > 0 ? '+' : ''}${B.cassini5}, ${mn(B.cassini6)} · ${B.steps.map(([a, b, q, r]) => `${a} = ${q}·${b} + ${r}`).join(' · ')}`;
    $('roDont').innerHTML = `${L('平直', 'flat')} |u − v|² = ${D.flat} · d𝔽² = ${D.pairD2}${D.chordAgrees ? L('（两法一致）', ' (both ways agree)') : ''} · d𝔽²(0, e₁) = ${D.teacup} · d𝔽²(e₁, −e₁) = ${D.antipode} · ${PBAR}·p = (${D.pbarP.join(', ')})`;
    const ex = I.exact;
    $('roImprob').innerHTML = `${ex ? `[NUM] η = ${ex.eta} · P = ${ex.success} · Tr ρ² = ${ex.purity} · S = ${ex.entropy}` : `[MODEL ≈] η ≈ ${fix(I.etaNow, 2)} · P ≈ ${fix(I.successNow, 4)} · Tr ρ² ≈ ${fix(I.purityNow, 4)} · S ≈ ${fix(I.entropyNow, 4)}`} · [NUM] Π₆ = P₄₂: 6 ${L('步对', 'vs')} 43 · txDemo: S′ₖ = ${I.voucher.SkPrime}, +${I.voucher.margin}, ${I.voucher.parent}, +${I.voucher.net}`;
    $('roTriad').innerHTML = `[NUM] ${Tr.babel.kept} + ${Tr.babel.discarded} = ${Tr.babel.total} · ℰ<span class="ix">1/8→1</span>(1, 0) = ${mn(Tr.marvin.eps18)} · [MODEL ≈] ${L('提升', 'lift')} ≈ ${mn(fix(Tr.liftNow, 2))} · |⟨φ, ψ⟩|² ≈ ${fix(Tr.bornNow, 3)} · R₁ ≈ ${fix(Tr.R1, 3)} · ℰ ≈ ${mn(fix(Tr.epsNow, 4))}`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = phys ? '<span class="zh">漫游指南读法</span><span class="en">HITCHHIKER READING</span>' : '<span class="zh">商余与 𝔽₆₄ 透镜</span><span class="en">QUOTIENT &amp; 𝔽₆₄ LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
    syncChoiceButtons();
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const A = orphanAudit('erase', 'f128'), B = base13Audit('54-42', 'b13'), Bm = base13Audit('42-42', 'b13'), D = dontPanicAudit('far1000', 'fold'), Dk = dontPanicAudit('k8', 'recenter'), I = improbAudit('e0'), Tr = triadAudit('all3', 'morph');
    const r = I.rows, v = I.voucher;
    const zh = {
      orphan: `0 ≤ a ≤ 127、1 ≤ d ≤ 63 中 a mod d = 42 的对：Klein64 里 ${A.klein64} 个（d = ${A.minDivisor}..63），两帧里 ${A.q0} + ${A.q1} = ${A.twoFrames} 个，q = 1 的 a 取 ${A.q1Range[0]}..${A.q1Range[1]}，最小的 q = 2 值 ${A.q2Min} &gt; 127；三位掩码 ${A.splits} 种（无序 ${A.unorderedSplits} 对），${A.allEight && A.allMeet42 ? '每种的两平面各 8 个字且只交于 42' : '核对失败'}；q<span class="ix">Q</span> × q<span class="ix">A</span> = ${vec(A.qxa)}，模方 ${A.normSq}，q<span class="ix">A</span> × q<span class="ix">Q</span> = ${vec(A.axq)}，q<span class="ix">A</span> × q<span class="ix">A</span> = ${vec(A.axa)}`,
      base13: `b = ${B.scanned[0]}..${B.scanned[1]} 中 4b + 2 = 54 只有 b ∈ ${setStr(B.solutions54)}，= 42 只有 ${setStr(B.solutions42)}；13 是第 ${B.thirteenIndex} 个素数，积 ${B.primorial}；8³ − 7³ = ${B.cubeDiff} = ${B.thirteenSq}；F₅F₇ − F₆² = +${B.cassini5}，F₆F₈ − F₇² = ${mn(B.cassini6)}，n = 1..20 ${B.cassiniAll ? '都等于 (−1)ⁿ⁺¹' : '核对失败'}；54 ÷ 42 的商 [${B.quotients.join(', ')}]，gcd ${B.gcd}，连分数 ${B.cf}${B.cfMatches ? ' = 54/42' : ''}；42 ÷ 42 ${Bm.beats} 拍，余数 ${Bm.steps[0][3]}；12/42 的 6 位长除 42 × ${B.longDivision.prefix} + ${B.longDivision.remainder} = 10⁶ × 12${B.longDivision.identity ? ' 成立' : ' 不成立'}`,
      dontpanic: `u = (1000, 0, 0)、v = (1000, 500, 0)：|u − v|² = ${D.flat}，d𝔽² = ${D.pairD2}${D.chordAgrees ? '（闭式与四分之一弦长平方逐位相等）' : '（两法不一致）'}，8 × ${D.numerator} = ${D.eightTimesNum} ${D.belowEighth ? '&lt;' : '≥'} ${D.denominator}，|u|² = ${D.uSq}、|v|² = ${D.vSq} ${D.bothBeyondSeven ? '都大于 7' : ''}，d𝔽²(0, u) = ${D.fromOrigin}；d𝔽²(0, e₁) = ${D.teacup}，d𝔽²(e₁, −e₁) = ${D.antipode}；k = (8, 0, 0)：${Dk.k8.toOrigin} + ${Dk.k8.toThroat}${Dk.uvIrUnity ? ' = 1' : ''}，Φ(k) = (${Dk.k8.phi.map(mn).join(', ')})；p = (1, 8, 0, 0) 时 p̄·p = (${Dk.pbarP.join(', ')})`,
      improb: `η = 1、1/2、0：判别率 ${r.e1.success}、${r.ehalf.success}、${r.e0.success}，纯度 ${r.e1.purity}、${r.ehalf.purity}、${r.e0.purity}${r.e1.purityFormula && r.ehalf.purityFormula && r.e0.purityFormula ? '（逐元求和与公式一致）' : ''}，线性熵 ${r.e1.entropy}、${r.ehalf.entropy}、${r.e0.entropy}；前缀窗口 ${I.windows.map(([lo, hi]) => (lo === hi ? `[${lo}]` : `[${lo}..${hi}]`)).join(' → ')}，秩 ${I.ranks.join('、')}，${I.prefixSteps} 步对 ${I.sequentialSteps} 步；txDemo：S′ₖ = ${v.SkPrime}，裕度 ${v.margin}，母层 ${v.parent}，面值差 ${v.face}，净增 +${v.net}`,
      triad: `提升的平方在 41 个 t 上${Tr.towel.liftSquares ? '与整圈逐点一致（IEEE-754 浮点，误差 ≤ 10⁻¹²）' : '核对失败'}，一圈后 ${mn(Tr.towel.liftAtOneTurn)}，两圈后 +${Tr.towel.liftAtTwoTurns}；正交重叠 ${Tr.towel.orthogonalOverlap}，同向 ${Tr.towel.alignedOverlap}；捏合 ${Tr.babel.kept} + ${Tr.babel.discarded} = ${Tr.babel.total}；ℰ<span class="ix">1/8→1</span>(1, 0) = ${mn(Tr.marvin.eps18)}，sup |ℰ| = ${Tr.marvin.supAbs}（u = 10⁴ 时 ${mn(Tr.marvin.farExact)}），R₁ = R₂ = 1 ${Tr.marvin.equalRadiiZero ? '在 81 个有理点上都为 0' : '核对失败'}`
    };
    const en = {
      orphan: `pairs with a mod d = 42 among 0 ≤ a ≤ 127, 1 ≤ d ≤ 63: ${A.klein64} in Klein64 (d = ${A.minDivisor}..63) and ${A.q0} + ${A.q1} = ${A.twoFrames} in two frames, with a = ${A.q1Range[0]}..${A.q1Range[1]} for q = 1 and the least q = 2 value ${A.q2Min} &gt; 127; ${A.splits} three-bit masks (${A.unorderedSplits} unordered pairs), ${A.allEight && A.allMeet42 ? 'each with two planes of 8 words meeting only at 42' : 'failed the check'}; q<span class="ix">Q</span> × q<span class="ix">A</span> = ${vec(A.qxa)} with squared norm ${A.normSq}, q<span class="ix">A</span> × q<span class="ix">Q</span> = ${vec(A.axq)} and q<span class="ix">A</span> × q<span class="ix">A</span> = ${vec(A.axa)}`,
      base13: `for b = ${B.scanned[0]}..${B.scanned[1]}, 4b + 2 = 54 only for b ∈ ${setStr(B.solutions54)} and = 42 only for ${setStr(B.solutions42)}; 13 is prime number ${B.thirteenIndex}, the product is ${B.primorial}; 8³ − 7³ = ${B.cubeDiff} = ${B.thirteenSq}; F₅F₇ − F₆² = +${B.cassini5} and F₆F₈ − F₇² = ${mn(B.cassini6)}, and n = 1..20 ${B.cassiniAll ? 'all give (−1)ⁿ⁺¹' : 'failed the check'}; 54 ÷ 42 has the quotients [${B.quotients.join(', ')}], gcd ${B.gcd} and the continued fraction ${B.cf}${B.cfMatches ? ' = 54/42' : ''}; 42 ÷ 42 takes ${Bm.beats} beat with remainder ${Bm.steps[0][3]}; the six-digit long division of 12/42 gives 42 × ${B.longDivision.prefix} + ${B.longDivision.remainder} = 10⁶ × 12${B.longDivision.identity ? '' : ' (failed)'}`,
      dontpanic: `u = (1000, 0, 0), v = (1000, 500, 0): |u − v|² = ${D.flat}, d𝔽² = ${D.pairD2}${D.chordAgrees ? ' (the closed form and the quarter squared chord agree exactly)' : ' (the two ways disagree)'}, 8 × ${D.numerator} = ${D.eightTimesNum} ${D.belowEighth ? '&lt;' : '≥'} ${D.denominator}, |u|² = ${D.uSq} and |v|² = ${D.vSq}${D.bothBeyondSeven ? ', both above 7' : ''}, d𝔽²(0, u) = ${D.fromOrigin}; d𝔽²(0, e₁) = ${D.teacup}, d𝔽²(e₁, −e₁) = ${D.antipode}; k = (8, 0, 0): ${Dk.k8.toOrigin} + ${Dk.k8.toThroat}${Dk.uvIrUnity ? ' = 1' : ''}, Φ(k) = (${Dk.k8.phi.map(mn).join(', ')}); for p = (1, 8, 0, 0), p̄·p = (${Dk.pbarP.join(', ')})`,
      improb: `η = 1, 1/2, 0: success ${r.e1.success}, ${r.ehalf.success}, ${r.e0.success}, purity ${r.e1.purity}, ${r.ehalf.purity}, ${r.e0.purity}${r.e1.purityFormula && r.ehalf.purityFormula && r.e0.purityFormula ? ' (the entrywise sum agrees with the formula)' : ''}, linear entropy ${r.e1.entropy}, ${r.ehalf.entropy}, ${r.e0.entropy}; the prefix windows ${I.windows.map(([lo, hi]) => (lo === hi ? `[${lo}]` : `[${lo}..${hi}]`)).join(' → ')} with ranks ${I.ranks.join(', ')}, ${I.prefixSteps} steps against ${I.sequentialSteps}; txDemo: S′ₖ = ${v.SkPrime}, margin ${v.margin}, parent ${v.parent}, face balance ${v.face}, net +${v.net}`,
      triad: `the square of the lift ${Tr.towel.liftSquares ? 'agrees with the full turn at all 41 values of t (IEEE-754 floating point, within 10⁻¹²)' : 'failed the check'}, ${mn(Tr.towel.liftAtOneTurn)} after one turn and +${Tr.towel.liftAtTwoTurns} after two; orthogonal overlap ${Tr.towel.orthogonalOverlap}, aligned ${Tr.towel.alignedOverlap}; pinching ${Tr.babel.kept} + ${Tr.babel.discarded} = ${Tr.babel.total}; ℰ<span class="ix">1/8→1</span>(1, 0) = ${mn(Tr.marvin.eps18)}, sup |ℰ| = ${Tr.marvin.supAbs} (${mn(Tr.marvin.farExact)} at u = 10⁴), and R₁ = R₂ = 1 ${Tr.marvin.equalRadiiZero ? 'gives 0 at all 81 rational points' : 'failed the check'}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.innerHTML = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    orphan: () => ['d = 43..63 上的原像 a = q·d + 42：青 q = 0，品红 q = 1', 'Preimages a = q·d + 42 over d = 43..63: cyan q = 0, magenta q = 1'],
    base13: () => (S.bradix === 'cassini' ? ['卡西尼值 FₙFₙ₊₂ − Fₙ₊₁² = (−1)ⁿ⁺¹', 'Cassini values FₙFₙ₊₂ − Fₙ₊₁² = (−1)ⁿ⁺¹'] : ['把 42 读作 b 进制：4b + 2', 'The digit string 42 read in base b: 4b + 2']),
    dontpanic: () => ['d𝔽²(0, u)（青）与 d𝔽²(u, t∞)（紫），横轴 log₁₀|u|', 'd𝔽²(0, u) (cyan) and d𝔽²(u, t∞) (violet) against log₁₀|u|'],
    improb: () => ['η 上的判别率（青）、纯度（紫）与线性熵（品红）', 'Success (cyan), purity (violet) and linear entropy (magenta) over η'],
    triad: () => ['吻切残差 ℰ(u, 0)：品红 R₁ = 1/8，紫色当前 R₁', 'Osculation residual ℰ(u, 0): magenta R₁ = 1/8, violet the current R₁']
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sn = S.scene;
    $('plotTitle').innerHTML = L(...PLOTS[sn]());
    let meta = '';
    if (sn === 'orphan') {
      const A = Mx.or, g = kit.plot(cv, { x: [42, 64], y: [0, 132], pad });
      g.axes({ xTicks: [43, 48, 54, 58, 63], yTicks: [0, 42, 63, 85, 105, 127], xLabel: '' });
      g.hline(63, P.ink, { alpha: 0.6, dash: [4, 3] });
      if (S.oframe !== 'f64') g.hline(127, P.ink, { alpha: 0.6, dash: [4, 3] });
      for (let d = 43; d <= 63; d++) {
        g.dot(d, 42, P.cyan, 3);
        if (S.oframe !== 'f64') g.dot(d, d + 42, d === 54 || d === 63 ? P.violet : P.magenta, d === 54 || d === 63 ? 4.5 : 3);
      }
      meta = `${A.count} · q ≥ 2: ≥ ${A.q2Min}`;
    } else if (sn === 'base13') {
      if (S.bradix === 'cassini') {
        const g = kit.plot(cv, { x: [0.4, 10.6], y: [-1.4, 1.4], pad });
        g.axes({ xTicks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yTicks: [-1, 0, 1], xLabel: '' });
        for (let n = 1; n <= 10; n++) { const val = FIB[n] * FIB[n + 2] - FIB[n + 1] * FIB[n + 1], hi = n === 5 || n === 6; g.rect(n - 0.3, 0, n + 0.3, val, hi ? P.violet : P.cyan, { alpha: hi ? 0.9 : 0.5 }); }
        meta = 'n = 5: +1 · n = 6: −1';
      } else {
        const g = kit.plot(cv, { x: [4.5, 16.5], y: [0, 70], pad }), tb = S.bradix === 'b10' ? 10 : 13, tv = 4 * tb + 2;
        g.axes({ xTicks: [5, 8, 10, 13, 16], yTicks: [22, 42, 54, 66], xLabel: '' });
        g.hline(54, P.violet, { alpha: 0.8, dash: [4, 3] }); g.hline(42, P.magenta, { alpha: 0.7, dash: [4, 3] });
        g.line([[5, 22], [16, 66]], P.cyan, { width: 1.6 });
        for (let b = 5; b <= 16; b++) g.dot(b, 4 * b + 2, b === tb ? P.violet : P.cyan, b === tb ? 5 : 2.6);
        g.dot(cursorB(S.lam), 4 * cursorB(S.lam) + 2, P.ink, 5, { ring: true });
        meta = `b = ${tb} → ${tv}`;
      }
    } else if (sn === 'dontpanic') {
      const g = kit.plot(cv, { x: [-2, 3.5], y: [0, 1.05], pad }), xs = Array.from({ length: 111 }, (_, k) => -2 + 5.5 * k / 110);
      g.axes({ xTicks: [[-2, '0.01'], [0, '1'], [Math.log10(Math.sqrt(7)), '√7'], [3, '1000']], yTicks: [[0, '0'], [0.125, '1/8'], [0.5, '1/2'], [1, '1']], xLabel: '' });
      g.hline(0.125, P.violet, { alpha: 0.5, dash: [4, 3] }); g.hline(0.5, P.cyan, { alpha: 0.4, dash: [4, 3] });
      g.line(xs.map((x) => { const r2 = 10 ** (2 * x); return [x, r2 / (1 + r2)]; }), P.cyan, { width: 2 });
      g.line(xs.map((x) => { const r2 = 10 ** (2 * x); return [x, 1 / (1 + r2)]; }), P.violet, { width: 2 });
      g.vline(Math.log10(Math.sqrt(7)), P.violet, { alpha: 0.6, dash: [3, 3] });
      const f = TARGETS[S.dtarget].pts[TARGETS[S.dtarget].focus], r = Math.max(nrm(f), 0.01), lx = clamp(Math.log10(r), -2, 3.5);
      g.dot(lx, 1 / (1 + r * r), P.magenta, 5); g.dot(lx, r * r / (1 + r * r), P.magenta, 3.5);
      meta = `|u| = ${fix(nrm(f), 0)} · d𝔽²(u, t∞) = ${Mx.dp.focusToThroat}`;
    } else if (sn === 'improb') {
      const g = kit.plot(cv, { x: [0, 1], y: [0, 1.05], pad }), xs = Array.from({ length: 51 }, (_, k) => k / 50), eta = etaNow();
      g.axes({ xTicks: [[0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[0, '0'], [0.125, '1/8'], [0.5625, '9/16'], [0.875, '7/8'], [1, '1']], xLabel: '' });
      g.line(xs.map((x) => [x, 1 - 7 * x / 8]), P.cyan, { width: 2 });
      g.line(xs.map((x) => [x, 1 / 8 + 7 / 8 * (1 - x) ** 2]), P.violet, { width: 2 });
      g.line(xs.map((x) => [x, 7 / 8 - 7 / 8 * (1 - x) ** 2]), P.magenta, { width: 2 });
      g.vline(eta, P.ink, { alpha: 0.7, dash: [3, 3] });
      for (const x of [0, 0.5, 1]) { g.dot(x, 1 - 7 * x / 8, P.cyan, 3); g.dot(x, 1 / 8 + 7 / 8 * (1 - x) ** 2, P.violet, 3); }
      meta = `η = ${fix(eta, 2)} · P = ${fix(1 - 7 * eta / 8, 3)}`;
    } else {
      const g = kit.plot(cv, { x: [0, 4], y: [-0.5, 0.05], pad }), xs = Array.from({ length: 81 }, (_, k) => 4 * k / 80), R1 = Mx.tr.R1;
      g.axes({ xTicks: [0, 1, 2, 3, 4], yTicks: [[-0.4375, '−7/16'], [0, '0']], xLabel: '' });
      g.hline(-7 / 16, P.ink, { alpha: 0.6, dash: [4, 3] });
      g.line(xs.map((u) => [u, epsF(1 / 8, 1, u, 0)]), P.magenta, { width: 2 });
      g.line(xs.map((u) => [u, epsF(R1, 1, u, 0)]), P.violet, { width: 2 });
      g.dot(1, -28 / 65, P.magenta, 4.5);
      meta = `R₁ = ${fix(R1, 3)} · ℰ(1, 0) = ${mn(fix(epsF(R1, 1, 1, 0), 4))}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const tauText = (t) => `λ ${fmtProg(t)} <small>/ 1</small>`;
  const fLam = kit.field($('lamField'), { fmt: fmtProg, onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const paint = kit.painter(() => {
    P = TRV.palette; VM = vmCol();
    const Mx = model();
    hudText(Mx); TRV.hudFit();
    drawStage(Mx); drawText(Mx); drawPlot(Mx);
  }, [stageEl, $('plot')]);

  /* ---------- the rail: λ ---------- */
  const playBtn = $('playBtn');
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.16, step: 0.05, loop: true,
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
  const press = (sel, attr, v) => document.querySelectorAll(sel).forEach((b) => { const p = String(b.dataset[attr] === v); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); });
  /** The pressed state of every stage choice follows S (DOM only, so it is safe before the chip groups exist). */
  function syncChoiceButtons() {
    press('#sceneChips [data-scene]', 'scene', S.scene);
    press('#omodeChips [data-omode]', 'omode', S.omode);
    press('#oframeChips [data-oframe]', 'oframe', S.oframe);
    press('#bpairChips [data-bpair]', 'bpair', S.bpair);
    press('#bradixChips [data-bradix]', 'bradix', S.bradix);
    press('#dtargetChips [data-dtarget]', 'dtarget', S.dtarget);
    press('#dmodeChips [data-dmode]', 'dmode', S.dmode);
    press('#ietaChips [data-ieta]', 'ieta', S.ieta);
    press('#iviewChips [data-iview]', 'iview', S.iview);
    press('#tfocusChips [data-tfocus]', 'tfocus', S.tfocus);
    press('#tradiusChips [data-tradius]', 'tradius', S.tradius);
  }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'orphan'; showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'alg'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  const setOmode = (v) => { S.omode = OMODE_KEYS.includes(v) ? v : 'erase'; };
  const setOframe = (v) => { S.oframe = OFRAME_KEYS.includes(v) ? v : 'f128'; };
  const setBpair = (v) => { S.bpair = BPAIR_KEYS.includes(v) ? v : '54-42'; };
  const setBradix = (v) => { S.bradix = BRADIX_KEYS.includes(v) ? v : 'b13'; };
  const setDtarget = (v) => { S.dtarget = DTARGET_KEYS.includes(v) ? v : 'far1000'; };
  const setDmode = (v) => { S.dmode = DMODE_KEYS.includes(v) ? v : 'fold'; };
  const setIeta = (v) => { S.ieta = IETA_KEYS.includes(v) ? v : 'rail'; };
  const setIview = (v) => { S.iview = IVIEW_KEYS.includes(v) ? v : 'both'; };
  const setTfocus = (v) => { S.tfocus = TFOCUS_KEYS.includes(v) ? v : 'all3'; };
  const setTradius = (v) => { S.tradius = TRADIUS_KEYS.includes(v) ? v : 'morph'; };
  const pick = (fn) => (v) => { stopBootPlay(); cards.mark(null); fn(v); paint(); };
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  kit.chips($('omodeChips'), 'omode', pick(setOmode));
  kit.chips($('oframeChips'), 'oframe', pick(setOframe));
  kit.chips($('bpairChips'), 'bpair', pick(setBpair));
  kit.chips($('bradixChips'), 'bradix', pick(setBradix));
  kit.chips($('dtargetChips'), 'dtarget', pick(setDtarget));
  kit.chips($('dmodeChips'), 'dmode', pick(setDmode));
  kit.chips($('ietaChips'), 'ieta', pick(setIeta));
  kit.chips($('iviewChips'), 'iview', pick(setIview));
  kit.chips($('tfocusChips'), 'tfocus', pick(setTfocus));
  kit.chips($('tradiusChips'), 'tradius', pick(setTradius));
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'alg' ? 'phys' : 'alg'); });
  kit.keys({ l: () => setLens(S.lens === 'alg' ? 'phys' : 'alg') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'orphan-remainder-42-preimages-and-meaning-collapse': { scene: 'orphan', omode: 'erase', oframe: 'f128', play: true, still: 'end' },
    'base13-six-times-nine-54-anti-cancellation-clock': { scene: 'base13', bpair: '54-42', bradix: 'b13', play: true, still: 'end' },
    'dont-panic-f64-farfield-damping-and-foveal-recenter': { scene: 'dontpanic', dtarget: 'far1000', dmode: 'fold', play: true, still: 'end' },
    'improbability-56-bridges-and-bistromathics-voucher': { scene: 'improb', ieta: 'rail', iview: 'both', play: true, still: 'end' },
    'towel-double-cover-babel-pinch-and-marvin-osculation': { scene: 'triad', tfocus: 'all3', tradius: 'morph', play: true, still: 'end' }
  };
  const FIRST = 'orphan-remainder-42-preimages-and-meaning-collapse';
  const NOTES = {
    'orphan-remainder-42-preimages-and-meaning-collapse': ['§38.26 的模型表示（MODEL）。带余除法 a = q·d + 42 要求 d ≥ 43。左边的底座上，前排 21 根青色柱是 Klein64（a ≤ 63）里仅有的原像 (42, d)，d = 43..63；后排 21 根品红柱是两帧 a ≤ 127 里 q = 1 的原像 (d + 42, d)，其中紫色的是 (96, 54) 与 (105, 63)；墨色虚线框是帧的上沿，q ≥ 2 时 2d + 42 ≥ 128 越过它。中间的 4 × 4 × 4 晶格里，青色的过去平面 𝒫₀ 与品红的目标平面 𝒢₁ 只交于紫色的 42；右上角切到 C(6, 3) = 20，左边换成 20 行的架子，每行一种把 6 位分给过去（青）与目标（品红）的方式，凸起的格是 42 的 1 位。右边是意义三元组：青色问题矢 q<span class="ix">Q</span> = (1, 0, 1)、品红答案矢 q<span class="ix">A</span> = (0, 1, 1)、紫色叉积 M = (−1, −1, 1) 与混色平行四边形；λ 把问题矢抹成 (1 − λ)q<span class="ix">Q</span>，平行四边形与 M 一起坍缩为 0。右上角也可以换成 Q × A、A × Q（变号）与 A × A（恒为 0）。', 'A MODEL representation of §38.26. Division with remainder a = q·d + 42 requires d ≥ 43. On the plinth at the left, the front row of 21 cyan pillars is the only preimages (42, d), d = 43..63, inside Klein64 (a ≤ 63); the back row of 21 magenta pillars is the q = 1 preimages (d + 42, d) of two frames a ≤ 127, the violet ones being (96, 54) and (105, 63); the dashed ink frame is the top of the frame, which q ≥ 2 overshoots with 2d + 42 ≥ 128. In the 4 × 4 × 4 lattice in the middle, the cyan past plane 𝒫₀ and the magenta goal plane 𝒢₁ meet only in the violet 42; choosing C(6, 3) = 20 at the top right replaces the left side by a rack of 20 rows, one for each way of giving the six bits to the past (cyan) and the goal (magenta), the raised cells being the 1 bits of 42. On the right is the meaning triad: the cyan question ray q<span class="ix">Q</span> = (1, 0, 1), the magenta answer ray q<span class="ix">A</span> = (0, 1, 1), the violet cross product M = (−1, −1, 1) and the mixed parallelogram; λ erases the question ray to (1 − λ)q<span class="ix">Q</span>, and the parallelogram and M collapse to 0 together. Top right you can also choose Q × A, A × Q (the sign flips) and A × A (always 0).'],
    'base13-six-times-nine-54-anti-cancellation-clock': ['§38.26 的模型表示（MODEL）。左边 12 根柱是把数字串“42”读成 b 进制的值 4b + 2，b = 5..16；λ 让游标从 b = 5 扫过去，扫过的柱变青，紫色虚线框是 54 = 6 × 9 的高度，只有 b = 13 的柱顶碰到它并变紫：42₁₃ = 4 × 13 + 2 = 54。13 是第六个素数（2 × 3 × 5 × 7 × 11 × 13 = 30030）。右边是辗转相除的钟：54 = 1 × 42 + 12（青色商块、品红余数 12），42 = 3 × 12 + 6，12 = 2 × 6 + 0（紫色 gcd 6），三拍的商是 [1; 3, 2]，1 + 1/(3 + 1/2) = 9/7 = 54/42。右上角换成 42 ÷ 42 或 42 ÷ 7：一拍就余 0，钟不走（Δτ = 0）；或切到 13² ± 1：8³ 立方抽出 7³ 内核后剩 169 = 13²，两对墙给出 5 × 13 − 8² = +1 与 8 × 21 − 13² = −1。', 'A MODEL representation of §38.26. The 12 columns on the left are the value 4b + 2 of the digit string “42” read in base b, b = 5..16; λ sweeps a cursor from b = 5, the swept columns turn cyan, the dashed violet frame is the height of 54 = 6 × 9, and only the column of b = 13 reaches it and turns violet: 42₁₃ = 4 × 13 + 2 = 54. 13 is the sixth prime (2 × 3 × 5 × 7 × 11 × 13 = 30030). On the right is the clock of repeated division: 54 = 1 × 42 + 12 (cyan quotient blocks, the magenta remainder 12), 42 = 3 × 12 + 6 and 12 = 2 × 6 + 0 (the violet gcd 6); the three beats have the quotients [1; 3, 2] and 1 + 1/(3 + 1/2) = 9/7 = 54/42. Top right, choose 42 ÷ 42 or 42 ÷ 7: the remainder is 0 after one beat and the clock does not run (Δτ = 0); or choose 13² ± 1: lifting the 7³ core out of the 8³ cube leaves 169 = 13², and two pairs of walls give 5 × 13 − 8² = +1 and 8 × 21 − 13² = −1.'],
    'dont-panic-f64-farfield-damping-and-foveal-recenter': ['§38.26 的模型表示（MODEL）。球是有向凯莱图卡 Φ(u) = ((1 − |u|²), 2u)/(1 + |u|²) 在 u₃ = 0 切片上的像：原点 0 在底部，贴着暗色的平直切面（半径按对数压缩，是画法），t∞ = (−1, 0) 在顶上；青色带是 |u| = 1、d𝔽²(0, u) = 1/2 的赤道，紫色帽是 d𝔽²(u, t∞) = 1/(1 + |u|²) &lt; 1/8，即 |u|² &gt; 7。λ 把两个远点 u = (1000, 0, 0) 与 v = (1000, 500, 0) 从切面折上球面：平直 |u − v|² = 250000，折进紫色帽后 d𝔽²(u, v) = 250000/1250002250001 &lt; 1/8（8 × 250000 &lt; 1250002250001）。这种相互压缩需要两条：两点都有 |u|² &gt; 7，且 8|u − v|² &lt; (1 + |u|²)(1 + |v|²)；它不同于原点到远点的 d𝔽²(0, u) → 1。d𝔽² 是图卡上的四分之一弦长平方，度量是 d𝔽；在取对径商之前它区分 ±e₁，d𝔽²(e₁, −e₁) = 1。右上角换成 k = (8, 0, 0)（64/65 + 1/65 = 1）、茶杯步 0 → e₁（1/2）或 ±e₁（1），或切到 p̄·p：沿经线把视点移回原点，p = (1, 8, 0, 0) 时 p̄·p = (65, 0, 0, 0) ~ [1 : 0 : 0 : 0]。', 'A MODEL representation of §38.26. The sphere is the image of the oriented Cayley chart Φ(u) = ((1 − |u|²), 2u)/(1 + |u|²) on the slice u₃ = 0: the origin 0 sits at the bottom on the dim flat floor (its radius log-compressed, a drawing choice) and t∞ = (−1, 0) on top; the cyan belt is the equator |u| = 1 with d𝔽²(0, u) = 1/2, and the violet cap is d𝔽²(u, t∞) = 1/(1 + |u|²) &lt; 1/8, that is |u|² &gt; 7. λ folds the two far points u = (1000, 0, 0) and v = (1000, 500, 0) from the floor onto the sphere: the flat |u − v|² is 250000, and inside the violet cap d𝔽²(u, v) = 250000/1250002250001 &lt; 1/8 (8 × 250000 &lt; 1250002250001). This mutual compression needs two conditions: |u|² &gt; 7 for both points, and 8|u − v|² &lt; (1 + |u|²)(1 + |v|²); it differs from the origin-to-far value d𝔽²(0, u) → 1. d𝔽² is the quarter squared chord on the chart and the metric is d𝔽; before the antipodal quotient it tells ±e₁ apart, d𝔽²(e₁, −e₁) = 1. Top right, choose k = (8, 0, 0) (64/65 + 1/65 = 1), the teacup step 0 → e₁ (1/2) or ±e₁ (1), or p̄·p: the view moves back to the origin along a meridian, and for p = (1, 8, 0, 0), p̄·p = (65, 0, 0, 0) ~ [1 : 0 : 0 : 0].'],
    'improbability-56-bridges-and-bistromathics-voucher': ['§38.26 的模型表示（MODEL）。左边是 8 个沃尔什态在计算基中去相干后的 ρ(η)：8 根紫色对角柱是 1/8，56 座青色桥是 (1 − η)/8，η = 1 − λ。冻结定理给出 0 ≤ η ≤ 1 时的最优判别率 1 − 7η/8：λ = 0（η = 1）时桥全断，判别率 1/8；λ = 1（η = 0）时 56 座桥全部重开，判别率 1；η = 1/2 时 9/16。纯度 1/8 + (7/8)(1 − η)² 取 1/8、11/32、1，线性熵 7/8、21/32、0。中间前排是给定目标位 42 = 101010₂ 的六级前缀二分：[0..63] → [32..63] → … → [42..43] → [42]，秩 32、16、8、4、2、1，最后一层紫色的 Π₆ = P₄₂；后排品红的斜坡是从 0 数到 42 的 43 步。后面三根柱是凭证 txDemo = (7/8, 3/4, 1/8)：青色 Sₖ 从 7/8 降到 S′ₖ = 1/8，品红母层借记 3/4 加紫色税 1/8 共 7/8，混色柱 1 − S′ₖ 超过 3/5 的墨色虚线 11/40；面值差 0，净熵增 +1/8。右上角把 η 固定在 1、1/2、0，或只看前缀与凭证。', 'A MODEL representation of §38.26. On the left is ρ(η) of the eight Walsh states dephased in the computational basis: the 8 violet diagonal columns are 1/8 and the 56 cyan bridges (1 − η)/8, with η = 1 − λ. The frozen theorem gives the optimal success 1 − 7η/8 for 0 ≤ η ≤ 1: at λ = 0 (η = 1) every bridge is down and the success is 1/8; at λ = 1 (η = 0) all 56 bridges are open again and the success is 1; at η = 1/2 it is 9/16. The purity 1/8 + (7/8)(1 − η)² takes 1/8, 11/32 and 1 and the linear entropy 7/8, 21/32 and 0. In the middle front are the six prefix halvings for the given target bits 42 = 101010₂: [0..63] → [32..63] → … → [42..43] → [42] with ranks 32, 16, 8, 4, 2, 1, the last violet layer being Π₆ = P₄₂; the magenta ramp behind is the 43 steps of counting from 0 to 42. The three columns at the back are the voucher txDemo = (7/8, 3/4, 1/8): the cyan Sₖ falls from 7/8 to S′ₖ = 1/8, the magenta parent debit 3/4 plus the violet tax 1/8 makes 7/8, and the mixed column 1 − S′ₖ clears the dashed ink line 3/5 by 11/40; the face balance is 0 and the net entropy gain +1/8. Top right, fix η at 1, 1/2 or 0, or show only the prefixes or the voucher.'],
    'towel-double-cover-babel-pinch-and-marvin-osculation': ['§38.26 的模型表示（MODEL）。左边是毛巾：两圈的螺旋带是 z ↦ z² 的双覆叠，青色第一叶、品红第二叶；λ 让紫色提升点走过 720°：底空间转 360° 时提升在 −1，转满 720° 回到 +1。顶上青色杆是 ψ = (1, 0)，混色杆是孔径 φ，λ 把它转到 (0, 1)，紫色柱是玻恩重叠 |⟨φ, ψ⟩|²，从 1 降到 0（投影类比，不消除未耦合的外部经典危险）。中间是巴别鱼：计算基秩一投影 Pᵢ = |i⟩⟨i| 捏合 ρ₀ = (1/8)J₈，紫色对角留下 1/8，56 座青色副对角被捏掉，后排青色柱长到 7/8：1/8 + 7/8 = 1。右边是马文：暗色碗是外球 R₂ = 1，紫色内球 R₁ 与它在底部吻切；λ 让 R₁ 从 1/8 长到 1，品红柱是残差 |ℰ(1, 0)|，R₁ = 1/8 时 ℰ(1, 0) = −28/65（墨色虚线是上确界 7/16），R₁ = R₂ = 1 时 ℰ ≡ 0。右上角选一器或三器，以及固定 R₁ = 1/8 或 1（这时 λ 让探针沿内球走 u = 0 → 1）。', 'A MODEL representation of §38.26. On the left is the towel: the two-turn ribbon is the double cover z ↦ z², the first sheet cyan and the second magenta; λ walks the violet lift point through 720°: after 360° below the lift is at −1, and after the full 720° it is back at +1. The cyan bar on top is ψ = (1, 0) and the mixed bar the aperture φ, which λ turns to (0, 1); the violet column is the Born overlap |⟨φ, ψ⟩|², falling from 1 to 0 (a projection analogy that does not remove uncoupled external classical hazards). In the middle is the Babel fish: the rank-one computational projections Pᵢ = |i⟩⟨i| pinch ρ₀ = (1/8)J₈, the violet diagonal keeps 1/8, the 56 cyan off-diagonals are pinched away, and the cyan column behind grows to 7/8: 1/8 + 7/8 = 1. On the right is Marvin: the dim bowl is the outer sphere R₂ = 1 and the violet inner sphere R₁ osculates it at the bottom; λ grows R₁ from 1/8 to 1, the magenta column is the residual |ℰ(1, 0)|, ℰ(1, 0) = −28/65 at R₁ = 1/8 (the dashed ink line is the supremum 7/16), and ℰ ≡ 0 at R₁ = R₂ = 1. Top right, choose one item or all three, and fix R₁ = 1/8 or 1 (then λ walks a probe along the inner sphere from u = 0 to 1).']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'orphan-remainder-42-preimages-and-meaning-collapse': ['MODEL：终态 λ = 1 时问题矢已抹去，紫色叉积 M 坍缩为 0；左边 21 根青色柱与 21 根品红柱是 42 的 42 个原像。', 'MODEL: at λ = 1 the question ray is erased and the violet cross product M has collapsed to 0; on the left the 21 cyan and 21 magenta pillars are the 42 preimages of 42.'],
    'base13-six-times-nine-54-anti-cancellation-clock': ['MODEL：终态 λ = 1 时进制游标锁在 b = 13，4 × 13 + 2 = 54 = 6 × 9，右边 54 ÷ 42 走完三拍 [1; 3, 2]，以紫色 gcd 6 收尾。', 'MODEL: at λ = 1 the radix cursor locks at b = 13, 4 × 13 + 2 = 54 = 6 × 9, and on the right 54 ÷ 42 has ticked its three beats [1; 3, 2], ending on the violet gcd 6.'],
    'dont-panic-f64-farfield-damping-and-foveal-recenter': ['MODEL：终态 λ = 1 时两个远点已从平直切面折进紫色喉帽，d𝔽² = 250000/1250002250001 &lt; 1/8。', 'MODEL: at λ = 1 the two far points have folded from the flat floor into the violet throat cap, with d𝔽² = 250000/1250002250001 &lt; 1/8.'],
    'improbability-56-bridges-and-bistromathics-voucher': ['MODEL：终态 λ = 1（η = 0）时 56 座青色桥全部重开，判别率为 1，前缀二分六步落到紫色的 42，凭证净付 +1/8。', 'MODEL: at λ = 1 (η = 0) all 56 cyan bridges are open again, the success rate is 1, the six prefix halvings land on the violet 42, and the voucher pays a net +1/8.'],
    'towel-double-cover-babel-pinch-and-marvin-osculation': ['MODEL：终态 λ = 1 时提升转完 720° 回到 +1，孔径与 ψ 正交、重叠为 0，捏合留下 1/8 + 7/8 = 1，马文的内球长到 R₁ = 1、残差归零。', 'MODEL: at λ = 1 the lift has turned 720° back to +1, the aperture is orthogonal to ψ with overlap 0, the pinching leaves 1/8 + 7/8 = 1, and the inner sphere of Marvin has grown to R₁ = 1 with zero residual.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.omode != null) setOmode(p.omode);
    if (p.oframe != null) setOframe(p.oframe);
    if (p.bpair != null) setBpair(p.bpair);
    if (p.bradix != null) setBradix(p.bradix);
    if (p.dtarget != null) setDtarget(p.dtarget);
    if (p.dmode != null) setDmode(p.dmode);
    if (p.ieta != null) setIeta(p.ieta);
    if (p.iview != null) setIview(p.iview);
    if (p.tfocus != null) setTfocus(p.tfocus);
    if (p.tradius != null) setTradius(p.tradius);
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.26 的模型表示，MODEL）：换场景，选叉积的次序与帧、除法对与进制、目标与折叠模式、η 与视图、三器焦点与内球半径，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (a MODEL representation of §38.26): switch the scene, choose the order of the cross product and the frame, the division pair and the radix, the target and the fold mode, η and the view, the item and the inner radius, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
  });
  const tourBody = $('tourBody');
  const markStep = () => { const b = tourBody.querySelector('b'); if (b && b.id !== 'tourStep') b.id = 'tourStep'; };
  if (window.MutationObserver) new MutationObserver(markStep).observe(tourBody, { childList: true });
  function syncLockCommit() {
    const a = document.querySelector('a[data-lean-gid]');
    const m = a && /\/blob\/([0-9a-f]{40})\//.exec(a.getAttribute('href') || '');
    if (m) document.querySelectorAll('[data-lock-commit]').forEach((el) => { el.textContent = m[1]; });
  }
  syncLockCommit();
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
  const drawerEl = $('drawer'), appEl = $('app');
  function syncDrawerModal() {
    const wasInert = appEl.inert;
    if (!drawerEl.hidden) { appEl.inert = true; appEl.setAttribute('aria-hidden', 'true'); return; }
    appEl.inert = false; appEl.removeAttribute('aria-hidden');
    const active = document.activeElement;
    if (wasInert && (!active || active === document.body || drawerEl.contains(active))) $('infoBtn').focus();
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
  syncDrawerModal();
  const DRAWER_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  document.addEventListener('keydown', (ev) => {
    if (drawerEl.hidden || ev.key !== 'Tab' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const list = [...drawerEl.querySelectorAll(DRAWER_FOCUSABLE)].filter((el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
    if (!list.length) { ev.preventDefault(); $('drawerClose').focus(); return; }
    const first = list[0], last = list[list.length - 1], active = document.activeElement;
    if (ev.shiftKey && (active === first || !drawerEl.contains(active))) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && (active === last || !drawerEl.contains(active))) { ev.preventDefault(); first.focus(); }
  }, true);
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe, cover, start ---------- */
  const stateNow = () => ({
    preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing,
    omode: S.omode, oframe: S.oframe, bpair: S.bpair, bradix: S.bradix, dtarget: S.dtarget, dmode: S.dmode, ieta: S.ieta, eta: etaNow(), iview: S.iview, tfocus: S.tfocus, tradius: S.tradius
  });
  const readState = () => clone(Object.assign(stateNow(), {
    orphan: orphanAudit(S.omode, S.oframe), base13: base13Audit(S.bpair, S.bradix), dontpanic: dontPanicAudit(S.dtarget, S.dmode), improb: improbAudit(S.ieta), triad: triadAudit(S.tfocus, S.tradius),
    camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME,
    model: 'MODEL representation of §38.26'
  }));
  window.__DONT_PANIC_LAB__ = Object.freeze({
    get state() { return readState(); },
    getState() { return readState(); },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      o = o || {};
      leave();
      if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
      if (o.lens != null) setLens(o.lens, true);
      if (o.omode != null) setOmode(o.omode);
      if (o.oframe != null) setOframe(o.oframe);
      if (o.bpair != null) setBpair(o.bpair);
      if (o.bradix != null) setBradix(o.bradix);
      if (o.dtarget != null) setDtarget(o.dtarget);
      if (o.dmode != null) setDmode(o.dmode);
      if (o.ieta != null) setIeta(o.ieta);
      if (o.iview != null) setIview(o.iview);
      if (o.tfocus != null) setTfocus(o.tfocus);
      if (o.tradius != null) setTradius(o.tradius);
      if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      paint.now();
      return readState();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ, or null where the scene has no handle. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** The preimages of 42 in one or two frames, the 20 orthogonal splits and the meaning cross products. */
    orphanAudit: (omode = S.omode, oframe = S.oframe) => clone(orphanAudit(omode, oframe)),
    /** 42 read in base b, 13 and the Cassini pair, and the Euclid chain of a division pair ('54-42', '42-42', '42-7'). */
    base13Audit: (bpair = S.bpair, bradix = S.bradix) => clone(base13Audit(bpair, bradix)),
    /** d𝔽² of a target pair two ways in BigInt, the throat-cap conditions and p̄·p. */
    dontPanicAudit: (dtarget = S.dtarget, dmode = S.dmode) => clone(dontPanicAudit(dtarget, dmode)),
    /** The success, purity and linear entropy at η = 1, 1/2, 0 (and now), the prefix windows and the voucher. */
    improbAudit: (ieta = S.ieta) => clone(improbAudit(ieta)),
    /** The lift of the double cover, the pinching masses and the osculation residual. */
    triadAudit: (tfocus = S.tfocus, tradius = S.tradius) => clone(triadAudit(tfocus, tradius))
  });
  window.TRV_THUMB = () => { cards.pick(FIRST); clock.pause(); clock.set(1); sc.view([VIEWS.orphan[0], VIEWS.orphan[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial(FIRST));
  booting = false;
  paint();
})();
