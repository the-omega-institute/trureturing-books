/* OMEGA//POSIT-X-ACT · What kind of act is positing X (§38.30)
   One rail λ ∈ [0, 1] and one choice per scene drive five scenes drawn as lit solids (kit.solid):
     throat     the great two-sphere slice of S³ spanned by e_w (stage z), n̂ = (2, 3, 6)/7 (stage x) and
                m̂ = (3, −6, 2)/7 (stage y), drawn as an inward-lit back bowl with a glass front. The Cayley fold
                Φ(u) = ((1 − |u|²), 2u)/(1 + |u|²) sends u_out = (2, 3, 6) to (−24/25, 2/25, 3/25, 6/25) and
                u_in = u_out/49 to (24/25, 2/25, 3/25, 6/25): KleinFlip(w, x) = (−w, x), not the antipode (−w, −x).
                Modes: the fold along the rays from t∞ = (−1, 0), KleinFlip against the antipode, the octant fold
                Π_ℰ = |·| with σ_waist = [w < 0], and ℚℙ²: X₀ − X₁ ± X₂ = 0 meet at [1 : 1 : 0] on X₂ = 0.
     voucher    the slot X = ⟨0, 1⟩ (c₀ + c₁X ↔ ⟨c₀, c₁⟩): 3(5X + 2) − (2X + 48) = ⟨−42, 13⟩, X = 42/13; the integer
                residuals |13n − 42| (n = 0..6) never vanish; Bézout 9·42 − 29·13 = 1, 1/13 ↦ 9[X] − 29.
     tseitin    six base bits b₀..b₅, the chain X₁ ↔ b₀ ⊕ b₁, Xₖ ↔ Xₖ₋₁ ⊕ bₖ, X₄ ↔ b₅ (18 clauses of width ≤ 3),
                the 64 base states; λ eliminates ∃X. Exhaustive: 1024 assignments → 32 satisfying, 1 witness per
                even state, 0 per odd state; the 32 full-width clauses equal even parity; all 665 non-tautological
                clauses of width ≤ 5 kill an even state.
     nest       the lattice {−3, −1, 1, 3}³ (shells 8, 24, 24, 8 at |x|² = 3, 11, 19, 27) inside and outside the
                waist sphere |x| = 3; λ sends x to Φ(x/3) drawn on the two hemisphere charts of S³ (twin balls).
     lifecycle  for n = 4, 5, 6, 10: the wall of 2ⁿ⁻¹ full-width clauses, n − 2 posited slots, 4(n − 2) + 2 bridge
                tiles with the quaternion words ψ_XY (passes A = (1, 0, −2, 0)) and ψ_YX (stopped), then ∃X.
   Exact values are computed on the page (BigInt fractions and integers, NUM); the λ transitions and stage projections
   are IEEE-754 floating point (MODEL). Colours come from TRV.palette at every frame: cyan, magenta, violet, ink and dim
   on the stage; amber only for the current state and the handle. Probe: window.__VIZ_API__ (= window.__POSIT_X_LAB__). */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const O3 = [0, 0, 0];
  const SCENES = ['throat', 'voucher', 'tseitin', 'nest', 'lifecycle'];
  const VIEWS = { throat: [-0.3, 0.2], voucher: [-0.46, 0.3], tseitin: [-0.42, 0.44], nest: [-0.5, 0.3], lifecycle: [-0.52, 0.44] };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sub = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUBS[+c] : c)).join('');
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const popc = (n) => { let c = 0; for (let m = n; m; m >>= 1) c += m & 1; return c; };
  const IX = (b, i) => `${b}<span class="ix">${i}</span>`;
  const UOUT = IX('u', 'out'), UIN = IX('u', 'in'), PIE = IX('Π', 'ℰ'), SIGW = IX('σ', 'waist'), PXY = IX('ψ', 'XY'), PYX = IX('ψ', 'YX'), PX = IX('ψ', 'X');

  /* ---------- exact arithmetic (BigInt fractions) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  function Q(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d === 0n) throw new Error('zero denominator');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
  const qsub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
  const qmul = (a, b) => Q(a.n * b.n, a.d * b.d);
  const qdiv = (a, b) => Q(a.n * b.d, a.d * b.n);
  const qneg = (a) => Q(-a.n, a.d);
  const qabs = (a) => Q(a.n < 0n ? -a.n : a.n, a.d);
  const qcmp = (a, b) => { const x = a.n * b.d - b.n * a.d; return x > 0n ? 1 : x < 0n ? -1 : 0; };
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qstr = (a) => mn(a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const qasc = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const Q0 = Q(0), Q1 = Q(1);
  const qsq = (v) => v.reduce((s, c) => qadd(s, qmul(c, c)), Q0);
  const veq = (a, b) => a.length === b.length && a.every((c, i) => qeq(c, b[i]));
  const vstr = (v) => `(${v.map(qstr).join(', ')})`;
  const vasc = (v) => v.map(qasc);
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));
  const icross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const idot = (a, b) => a.reduce((s, c, i) => s + c * b[i], 0);

  /** Φ(u) = ((1 − |u|²), 2u)/(1 + |u|²) for u ∈ ℚ³, as [w, x₁, x₂, x₃]. */
  function phiQ(u) { const r = qsq(u), den = qadd(Q1, r); return [qdiv(qsub(Q1, r), den), ...u.map((c) => qdiv(qmul(Q(2), c), den))]; }
  const kleinFlip = (p) => [qneg(p[0]), ...p.slice(1)];
  const antipode = (p) => p.map(qneg);
  const octantFold = (p) => p.map(qabs);
  const sigmaWaist = (p) => (qcmp(p[0], Q0) < 0 ? 1 : 0);

  /* -- scene 1: the throat -- */
  let throatCache = null;
  function throatAudit() {
    if (throatCache) return throatCache;
    const uOut = [2, 3, 6].map((c) => Q(c)), rOut = qsq(uOut), uIn = uOut.map((c) => qdiv(c, rOut)), rIn = qsq(uIn);
    const pOut = phiQ(uOut), pIn = phiQ(uIn), aIn = antipode(pIn);
    const chartFrom = (p, pole) => p.slice(1).map((c) => qdiv(c, pole < 0 ? qadd(Q1, p[0]) : qsub(Q1, p[0])));
    // Φ(u/|u|²) = KleinFlip(Φ(u)) and the caps w > 7/9 ⟺ |u|² < 1/8, w < −7/9 ⟺ |u|² > 8, on every u ∈ {−3..3}³ \ 0
    // and on its inverse u/|u|² (686 points)
    let idChecked = 0, idOk = 0, capChecked = 0, capOk = 0;
    const W79 = Q(7, 9), E18 = Q(1, 8), E8 = Q(8);
    for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) for (let z = -3; z <= 3; z++) {
      if (!x && !y && !z) continue;
      const u = [Q(x), Q(y), Q(z)], r = qsq(u), ui = u.map((c) => qdiv(c, r)), p = phiQ(u), pi = phiQ(ui);
      idChecked++; if (veq(pi, kleinFlip(p))) idOk++;
      for (const [v, q] of [[u, p], [ui, pi]]) {
        const rv = qsq(v);
        capChecked++;
        if ((qcmp(q[0], W79) > 0) === (qcmp(rv, E18) < 0) && (qcmp(q[0], qneg(W79)) < 0) === (qcmp(rv, E8) > 0)) capOk++;
      }
    }
    const n1 = [1, -1, 1], n2 = [1, -1, -1], meet = icross(n1, n2);
    const nH = [2, 3, 6], mH = [3, -6, 2], kH = [6, 2, -3];
    throatCache = {
      uOut: vasc(uOut), uIn: vasc(uIn), rOut: qasc(rOut), rIn: qasc(rIn),
      phiOut: vasc(pOut), phiIn: vasc(pIn), antiIn: vasc(aIn),
      normOut: qasc(qsq(pOut)), normIn: qasc(qsq(pIn)),
      flipOk: veq(kleinFlip(pIn), pOut), antiDiffers: !veq(aIn, pOut),
      octantOut: vasc(octantFold(pOut)), octantIn: vasc(octantFold(pIn)), octantAnti: vasc(octantFold(aIn)),
      sameAddress: veq(octantFold(pOut), octantFold(pIn)) && veq(octantFold(aIn), octantFold(pIn)),
      sigma: { out: sigmaWaist(pOut), in: sigmaWaist(pIn), anti: sigmaWaist(aIn) },
      chartFromTinf: { in: vasc(chartFrom(pIn, -1)), out: vasc(chartFrom(pOut, -1)) },
      chartFromNorth: { out: vasc(chartFrom(pOut, 1)) },
      chartOk: veq(chartFrom(pIn, -1), uIn) && veq(chartFrom(pOut, -1), uOut) && veq(chartFrom(pOut, 1), uIn),
      coreCap: qcmp(rIn, E18) < 0 && qcmp(pIn[0], W79) > 0, mirrorCap: qcmp(rOut, E8) > 0 && qcmp(pOut[0], qneg(W79)) < 0,
      identity: { checked: idChecked, ok: idOk }, caps: { checked: capChecked, ok: capOk },
      basis: { orthogonal: idot(nH, mH) === 0 && idot(nH, kH) === 0 && idot(mH, kH) === 0, norms: [idot(nH, nH), idot(mH, mH), idot(kH, kH)] },
      qp2: { n1, n2, meet, onEquator: meet[2] === 0, onBoth: idot(meet, n1) === 0 && idot(meet, n2) === 0, point: '[1 : 1 : 0]' },
      f: { phiOut: pOut.map(qnum), phiIn: pIn.map(qnum), antiIn: aIn.map(qnum) }
    };
    return throatCache;
  }

  /* -- scene 2: the voucher -- */
  const VMODE_KEYS = ['collapse', 'scan', 'bezout'];
  let voucherCache = null;
  function egcd(a, b) { let [r0, r1, s0, s1, t0, t1] = [a, b, 1n, 0n, 0n, 1n]; while (r1) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; [t0, t1] = [t1, t0 - q * t1]; } return { g: r0, s: s0, t: t0 }; }
  function voucherAudit() {
    if (voucherCache) return voucherCache;
    // ⟨c₀, c₁⟩ ↔ c₀ + c₁X
    const pr = (a, b) => [BigInt(a), BigInt(b)], padd = (p, q) => [p[0] + q[0], p[1] + q[1]], pmul = (k, p) => [k * p[0], k * p[1]], psub = (p, q) => [p[0] - q[0], p[1] - q[1]];
    const slot = pr(0, 1), fiveX2 = padd(pmul(5n, slot), pr(2, 0)), lhs = pmul(3n, fiveX2), rhs = padd(pmul(2n, slot), pr(48, 0)), diff = psub(lhs, rhs);
    const root = Q(-diff[0], diff[1]);
    const ev = (p, x) => qadd(Q(p[0]), qmul(Q(p[1]), x));
    const scan = Array.from({ length: 7 }, (_, n) => 13 * n - 42);
    let intHits = 0; for (let n = -1000; n <= 1000; n++) if (13 * n === 42) intHits++;
    const { g, s, t } = egcd(42n, 13n);           // 42 s + 13 t = 1
    // 1/13 ↦ 9[X] − 29 evaluated at X = 42/13: 13(9X − 29) = 1 and 42(9X − 29) = X
    const inv13 = qsub(qmul(Q(9), root), Q(29));
    voucherCache = {
      slot: slot.map(String), fiveX2: fiveX2.map(String), lhs: lhs.map(String), rhs: rhs.map(String), diff: diff.map(String),
      root: qasc(root), rootNumber: qnum(root), lhsAtRoot: qasc(ev(lhs, root)), rhsAtRoot: qasc(ev(rhs, root)), sidesAgree: qeq(ev(lhs, root), ev(rhs, root)),
      fiveX2AtRoot: qasc(ev(fiveX2, root)), notInteger: root.d !== 1n,
      quotient: 42 / 13 | 0, remainder: 42 % 13, scan, integerHits: intHits, scannedIntegers: 2001,
      bezout: { s: Number(s), t: Number(t), gcd: Number(g), lhs: 9 * 42, rhs: 29 * 13, difference: 9 * 42 - 29 * 13 },
      inverse13: qasc(inv13), inverseOk: qeq(qmul(Q(13), inv13), Q1) && qeq(qmul(Q(42), inv13), root)
    };
    return voucherCache;
  }

  /* -- scene 3: the Tseitin chain (literal = [variable, sign]; sign 1 positive, 0 negated) -- */
  function chainCNF(n) {
    const B = (k) => k, X = (j) => n + j - 1, cl = [];
    const xor = (out, u, v, gate) => {
      cl.push({ gate, lits: [[out, 0], [u, 1], [v, 1]] }, { gate, lits: [[out, 0], [u, 0], [v, 0]] },
        { gate, lits: [[out, 1], [u, 0], [v, 1]] }, { gate, lits: [[out, 1], [u, 1], [v, 0]] });
    };
    if (n === 2) return [{ gate: 1, lits: [[0, 0], [1, 1]] }, { gate: 1, lits: [[0, 1], [1, 0]] }];
    xor(X(1), B(0), B(1), 1);
    for (let j = 2; j <= n - 2; j++) xor(X(j), X(j - 1), B(j), j);
    cl.push({ gate: n - 1, lits: [[X(n - 2), 0], [B(n - 1), 1]] }, { gate: n - 1, lits: [[X(n - 2), 1], [B(n - 1), 0]] });
    return cl;
  }
  const litTrue = (a, l) => ((a >> l[0]) & 1) === l[1];
  const clauseSat = (a, c) => c.lits.some((l) => litTrue(a, l));
  /** The chain values X₁..Xₙ₋₂ forced by the base bits (bit j − 1 of the result is Xⱼ). */
  function chainValues(n, bits) { let x = (bits & 1) ^ ((bits >> 1) & 1), out = x; for (let j = 2; j <= n - 2; j++) { x ^= (bits >> j) & 1; out |= x << (j - 1); } return out; }
  const chainCache = new Map();
  function chainAudit(n) {
    if (chainCache.has(n)) return chainCache.get(n);
    const cnf = chainCNF(n), m = Math.max(0, n - 2), nv = n + m, wit = new Array(1 << n).fill(0);
    let sat = 0, width = 0;
    for (const c of cnf) width = Math.max(width, c.lits.length);
    for (let a = 0; a < 1 << nv; a++) if (cnf.every((c) => clauseSat(a, c))) { sat++; wit[a & ((1 << n) - 1)]++; }
    let evenOne = true, oddZero = true;
    for (let w = 0; w < 1 << n; w++) { if (popc(w) % 2 === 0) { if (wit[w] !== 1) evenOne = false; } else if (wit[w] !== 0) oddZero = false; }
    const r = { n, clauses: cnf.length, formula: n >= 3 ? 4 * (n - 2) + 2 : 2, maxWidth: width, aux: m, assignments: 1 << nv, satisfying: sat, witnesses: wit, evenOne, oddZero, fullWidth: 2 ** (n - 1) };
    chainCache.set(n, r);
    return r;
  }
  let tseitinBase = null;
  function tseitinBaseAudit() {
    if (tseitinBase) return tseitinBase;
    const n = 6, ch = chainAudit(6);
    // the canonical CNF: one full-width clause per odd state w, false only at w
    const full = [];
    for (let w = 0; w < 64; w++) if (popc(w) % 2) full.push({ lits: Array.from({ length: n }, (_, k) => [k, ((w >> k) & 1) ? 0 : 1]) });
    let fullEqualsParity = true;
    for (let w = 0; w < 64; w++) if (full.every((c) => clauseSat(w, c)) !== (popc(w) % 2 === 0)) fullEqualsParity = false;
    // every non-tautological clause of width ≤ 5 (each variable absent, positive or negated; not all six present)
    let narrow = 0, narrowKill = 0;
    for (let code = 0; code < 729; code++) {
      const lits = []; let c = code;
      for (let k = 0; k < n; k++) { const t = c % 3; c = (c - t) / 3; if (t) lits.push([k, t === 1 ? 1 : 0]); }
      if (lits.length === n) continue;
      narrow++;
      for (let w = 0; w < 64; w++) if (popc(w) % 2 === 0 && !lits.some((l) => litTrue(w, l))) { narrowKill++; break; }
    }
    tseitinBase = { n, chain: ch, fullWidthClauses: full.length, fullEqualsParity, narrowClauses: narrow, narrowKillEven: narrowKill };
    return tseitinBase;
  }
  function tseitinState(bits, aux) {
    const n = 6, cnf = chainCNF(n), a = (bits & 63) | ((aux & 15) << n);
    const status = cnf.map((c) => clauseSat(a, c));
    const even = popc(bits & 63) % 2 === 0;
    const witnessCount = chainAudit(n).witnesses[bits & 63];
    const witness = witnessCount === 1 ? chainValues(n, bits) : null;
    return {
      bits: bits & 63, aux: aux & 15, even, satisfied: status.filter(Boolean).length, violated: status.filter((s) => !s).length, status,
      witness, witnessCount, isWitness: status.every(Boolean)
    };
  }

  /* -- scene 4: the 2³ core in the 4³ body -- */
  const SLOT_KEYS = ['s1', 's2', 's3'];
  const SLOTS = { s1: [1, 1, 3], s2: [1, 3, 3], s3: [3, 3, 3] };
  const LAT = [-3, -1, 1, 3];
  const cellIndex = (x) => LAT.indexOf(x[0]) + 4 * LAT.indexOf(x[1]) + 16 * LAT.indexOf(x[2]);
  let nestCache = null;
  function nestAudit() {
    if (nestCache) return nestCache;
    const cells = [], shells = { 3: 0, 11: 0, 19: 0, 27: 0 }, wOf = {};
    let unit = 0, flipOk = 0, onGrid = 0, coreUp = 0, shellDown = 0;
    for (const z of LAT) for (const y of LAT) for (const x of LAT) {
      const v = [x, y, z], n2 = x * x + y * y + z * z, u = v.map((c) => Q(c, 3)), p = phiQ(u);
      shells[n2]++; wOf[n2] = qasc(p[0]);
      if (qeq(qsq(p), Q1)) unit++;
      const inv = v.map((c) => Q(9 * c, n2)), pInv = phiQ(inv.map((c) => qdiv(c, Q(3))));
      if (veq(pInv, kleinFlip(p))) flipOk++;
      const grid = inv.every((c) => c.d === 1n && LAT.includes(Number(c.n)));
      if (grid) onGrid++;
      if (n2 === 3 && qcmp(p[0], Q0) > 0) coreUp++;
      if (n2 > 9 && qcmp(p[0], Q0) < 0) shellDown++;
      cells.push({ x: v, norm2: n2, shell: n2 === 3 ? 0 : n2 === 11 ? 1 : n2 === 19 ? 2 : 3, phi: p.map(qnum), phiExact: vasc(p), inversionOnGrid: grid });
    }
    cells.sort((a, b) => cellIndex(a.x) - cellIndex(b.x));
    nestCache = {
      counts: [shells[3], shells[11], shells[19], shells[27]], w: [wOf[3], wOf[11], wOf[19], wOf[27]], cells: cells.length,
      unitNorm: unit, kleinFlipOfInversion: flipOk, inversionOnGrid: onGrid, coreUpper: coreUp, shellLower: shellDown,
      octantClasses: new Set(cells.map((c) => c.x.map(Math.abs).join(','))).size,
      list: cells
    };
    return nestCache;
  }
  function slotAudit(slot) {
    const v = SLOTS[slot] || SLOTS.s3, n2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2], p = phiQ(v.map((c) => Q(c, 3))), inv = v.map((c) => Q(9 * c, n2));
    const flip = kleinFlip(p), onGrid = inv.every((c) => c.d === 1n);
    return { slot, x: v, norm2: n2, phi: vasc(p), phiText: vstr(p), flipped: vasc(flip), flipText: vstr(flip), inversion: vasc(inv), inversionText: vstr(inv), inversionOnGrid: onGrid };
  }

  /* -- scene 5: the life cycle -- */
  const NLEN_KEYS = ['4', '5', '6', '10'];
  const hmul = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
  const hnorm = (a) => a.reduce((s, c) => s + c * c, 0);
  const lifeCache = new Map();
  function lifecycleAudit(nIn) {
    const n = NLEN_KEYS.includes(String(nIn)) ? Number(nIn) : 6;
    if (lifeCache.has(n)) return lifeCache.get(n);
    const ch = chainAudit(n);
    const psiX = [1, 2, 0, 0], psiY = [1, 0, 2, 0], gate = [1, 0, -2, 0], psiXY = hmul(psiX, psiY), psiYX = hmul(psiY, psiX);
    const xyA = hmul(psiXY, gate), yxA = hmul(psiYX, gate);
    const table = [];
    for (let k = 2; k <= 20; k++) table.push({ n: k, fullWidth: (2n ** BigInt(k - 1)).toString(), tseitin: k >= 3 ? 4 * (k - 2) + 2 : 2 });
    const firstSaving = table.find((r) => BigInt(r.tseitin) < BigInt(r.fullWidth)).n;
    const r = {
      n, fullWidth: 2 ** (n - 1), tseitin: 4 * (n - 2) + 2, slots: n - 2, maxWidth: ch.maxWidth,
      satisfying: ch.satisfying, assignments: ch.assignments, evenOne: ch.evenOne, oddZero: ch.oddZero, conservative: ch.evenOne && ch.oddZero && ch.satisfying === 2 ** (n - 1),
      psiXY, psiYX, normXY: hnorm(psiXY), normYX: hnorm(psiYX), xyA, yxA,
      xyPasses: xyA.every((c, i) => c === 5 * psiX[i]), yxEnabled: yxA.every((c) => c % 5 === 0),
      residue: { sum: [2 + 2, 1 - 1], text: '(2 + [X]) + (2 − [X]) = 4 · 1' },
      table, firstSaving
    };
    lifeCache.set(n, r);
    return r;
  }

  /* ---------- state ---------- */
  const S = { scene: 'throat', lens: 'alg', lam: 1, tmode: 'fold', vmode: 'collapse', bits: 45, aux: chainValues(6, 45), slot: 's3', nlen: '6' };
  const TMODE_KEYS = ['fold', 'flip', 'octant', 'qp2'];
  function model() {
    return { th: throatAudit(), vo: voucherAudit(), ts: tseitinBaseAudit(), tsNow: tseitinState(S.bits, S.aux), ne: nestAudit(), slot: slotAudit(S.slot), li: lifecycleAudit(S.nlen) };
  }
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.throat[0], pitch: VIEWS.throat[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  const pushSpan = (m, lo, hi) => pushBox3(m, [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], Math.abs(hi[0] - lo[0]) / 2, Math.abs(hi[1] - lo[1]) / 2, Math.abs(hi[2] - lo[2]) / 2);
  /** The 12 edges of an axis-aligned box about c as lines. */
  function wireBox(c, h, s) {
    const lo = v3.sub(c, [h, h, h]), hi = v3.add(c, [h, h, h]);
    const V = (a, b, d) => [a ? hi[0] : lo[0], b ? hi[1] : lo[1], d ? hi[2] : lo[2]];
    const loop = (d) => [V(0, 0, d), V(1, 0, d), V(1, 1, d), V(0, 1, d)];
    sc.line(loop(0), Object.assign({ close: true }, s)); sc.line(loop(1), Object.assign({ close: true }, s));
    for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) sc.line([V(a, b, 0), V(a, b, 1)], s);
  }
  function polyGroups(prefix, groups, edges, alpha) {
    for (const [role, m] of Object.entries(groups)) if (m.faces.length) sc.poly(`${prefix}-${role}`, m, { color: ROLE_COL[role](), edges: role === 'dm' ? false : edges, alpha });
  }
  const roleMeshes = () => ({ cy: mesh(), mg: mesh(), vi: mesh(), ik: mesh(), dm: mesh() });
  const boxFit = (x0, x1, y0, y1, z0, z1) => { const out = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) out.push([x, y, z]); return out; };
  /** A point on the sphere of radius r about c: φ the azimuth from +x towards +y, θ the polar angle from +z. */
  const sphP = (r, ph, th, c = O3) => [c[0] + r * Math.sin(th) * Math.cos(ph), c[1] + r * Math.sin(th) * Math.sin(ph), c[2] + r * Math.cos(th)];
  const ring = (c, r, n = 72) => Array.from({ length: n + 1 }, (_, k) => [c[0] + r * Math.cos(TAU * k / n), c[1] + r * Math.sin(TAU * k / n), c[2]]);
  /** A glass ball for the hemisphere charts and the waist sphere. */
  const fadedGlass = (k, c, r, color, a) => { if (a > 0.004) sc.glass(k, c, r, { color, alpha: a, rim: Math.min(0.5, a * 5) }); };

  /* ---------- geometry of the five scenes (world units) ---------- */
  // throat: the slice of S³ (stage x = n̂, y = m̂, z = w) and the chart plane w = 0
  const NH = [2 / 7, 3 / 7, 6 / 7], MH = [3 / 7, -6 / 7, 2 / 7];
  const stP = (p) => [p[1] * NH[0] + p[2] * NH[1] + p[3] * NH[2], p[1] * MH[0] + p[2] * MH[1] + p[3] * MH[2], p[0]];
  const TINF = [0, 0, -1], NPOLE = [0, 0, 1], CHART_X1 = 1.9, TH_CAP = Math.acos(7 / 9);
  let TP = null;
  const thPts = () => { if (!TP) { const A = throatAudit().f; TP = { pin: stP(A.phiIn), pout: stP(A.phiOut), anti: stP(A.antiIn), cin: [1 / 7, 0, 0] }; } return TP; };
  /** The far point along its ray from t∞: x from 7 down to 7/25 geometrically, z = −1 + x/7. */
  const outAt = (e) => { const x = 7 * Math.pow(1 / 25, e); return [x, 0, -1 + x / 7]; };
  const qpAt = (sgn, e) => { const t = -0.5 + 8 * e / (1.0001 - e); const p = [t, t + sgn, 1], n = v3.len(p); return { chart: p, sphere: e >= 1 ? [Math.SQRT1_2, Math.SQRT1_2, 0] : v3.scale(p, 1 / n) }; };
  function thAnchor(lam) {
    const e = smooth(lam), T = thPts();
    if (S.tmode === 'flip') return v3.add(v3.lerp(T.pin, T.pout, e), [0.07, 0, 0]);
    if (S.tmode === 'octant') return v3.add([T.pout[0], 0, T.pout[2] + (T.pin[2] - T.pout[2]) * e], [0.07, 0, 0]);
    if (S.tmode === 'qp2') return v3.scale(qpAt(1, e).sphere, 1.07);
    return v3.add(v3.lerp(T.cin, T.pin, e), [0.06, 0, 0.02]);
  }
  // voucher: X ↦ stage x
  const XV = (X) => -1.4 + 0.4 * X, VZ = 0.0105, PILLAR_Y = 0.28, RAMP_Y = -0.22, XV_MIN = XV(-0.5), XV_MAX = XV(6.5);
  const BZ = { x: 1.6, k: 0.0022 };
  function voAnchor(lam) {
    const e = smooth(lam), xr = XV(42 / 13);
    if (S.vmode === 'scan') { const X = 6 * e; return [XV(X), PILLAR_Y - 0.12, Math.abs(13 * X - 42) * 0.016 + 0.08]; }
    if (S.vmode === 'bezout') return [BZ.x + 0.12, -0.12, 378 * BZ.k * e + 0.06];
    return [XV_MIN + (xr - XV_MIN) * e, -0.47, 0.06];
  }
  // tseitin: base bits, auxiliaries, clause tiles and the 64-state lattice
  const bX = (k) => -1.25 + 0.5 * k, auxX = (j) => -1.0 + 0.5 * (j - 1);
  const B_Y = -0.55, B_Z = 0.12, A_Y = -0.3, A_Z = 0.86, LAT_C = [1.98, 0.28, 0.04], LAT_S = 0.17;
  const latPos = (w) => [LAT_C[0] + ((w & 3) - 1.5) * LAT_S, LAT_C[1] + (((w >> 2) & 3) - 1.5) * LAT_S, LAT_C[2] + ((w >> 4) & 3) * LAT_S + 0.04];
  const LEVER = [-1.72, A_Y, 0];
  const tsAnchor = (lam) => [LEVER[0], LEVER[1], 1.12 - 0.92 * smooth(lam)];
  // nest: lattice x/3 → twin balls
  const NG = 0.95, CA = [-1.22, 0, 0], CB = [1.22, 0, 0];
  function nestPos(cell, e) {
    const lat = cell.x.map((c) => NG * c / 3), p = cell.phi, c = p[0] > 0 ? CA : CB, tw = v3.add(c, v3.scale([p[1], p[2], p[3]], NG));
    return v3.lerp(lat, tw, e);
  }
  const neAnchor = (lam) => { const cell = nestAudit().list[cellIndex(SLOTS[S.slot])]; return v3.add(nestPos(cell, smooth(lam)), [0, 0, 0.13]); };
  // lifecycle: banks, the moat, the wall, the slots, the bridge and the words
  const LC = { bank: 0.95, outer: 1.75, yBack: 0.45, yFront: -0.9, floor: -0.26, bridgeY: -0.64, wallX: 0.0 };
  const liAnchor = (lam) => [-1.3 + 2.6 * clamp(lam, 0, 1), LC.yFront - 0.02, 0.5];

  const FIT = {
    throat: () => {
      const out = [];
      for (let k = 0; k < 60; k++) { const z = 1 - 2 * (k + 0.5) / 60, r = Math.sqrt(1 - z * z), a = k * 2.399963; out.push([1.01 * r * Math.cos(a), 1.01 * r * Math.sin(a), 1.01 * z]); }
      out.push([CHART_X1 + 0.05, 0, 0], [CHART_X1 + 0.05, 0, -1 + CHART_X1 / 7]);
      if (S.tmode === 'qp2') out.push(...boxFit(-1.25, 1.25, -1.25, 1.25, 1, 1));
      return out;
    },
    voucher: () => boxFit(XV_MIN - 0.08, S.vmode === 'bezout' ? BZ.x + 0.24 : XV_MAX + 0.06, -0.52, 0.48, -0.07, 1.06),
    tseitin: () => boxFit(LEVER[0] - 0.08, LAT_C[0] + 2.3 * LAT_S, -0.7, LAT_C[1] + 2.3 * LAT_S, 0, 1.24),
    nest: () => boxFit(-CB[0] - NG - 0.1, CB[0] + NG + 0.1, -NG - 0.1, NG + 0.1, -NG - 0.26, NG + 0.1),
    lifecycle: () => { const L5 = lifecycleAudit(S.nlen); return boxFit(-LC.outer, LC.outer, LC.yFront, LC.yBack, LC.floor, Math.max(0.62, wallHeight(L5.fullWidth) + 0.06)); }
  };
  const fitKey = () => `${S.scene}|${S.scene === 'throat' ? S.tmode : S.scene === 'voucher' ? S.vmode : S.scene === 'lifecycle' ? S.nlen : ''}`;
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
    const anchor = S.scene === 'throat' ? drawThroat(Mx, at) : S.scene === 'voucher' ? drawVoucher(Mx, at) : S.scene === 'tseitin' ? drawTseitin(Mx, at) : S.scene === 'nest' ? drawNest(Mx, at) : drawLifecycle(Mx, at);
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

  /* -- scene 1: the throat (the slice of S³ as an inward-lit back bowl and a glass front) -- */
  function drawThroat(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', T = thPts(), mode = S.tmode, qp = mode === 'qp2';
    // the back half y ≥ 0 of the sphere, parametrized (φ, θ) so that its inside is the lit front face
    sc.surface('th-bowl', (ph, th) => sphP(1, ph, th), { u: [0, PI], v: [0, PI], nu: 48, nv: 48, color: P.dim, grid: { every: [6, 6], color: P.ink, alpha: 0.22 } });
    if (!qp) {
      sc.surface('th-cap-n', (ph, th) => sphP(0.995, ph, th), { u: [0, PI], v: [0, TH_CAP], nu: 36, nv: 6, color: P.violet });
      sc.surface('th-cap-s', (ph, th) => sphP(0.995, ph, th), { u: [0, PI], v: [PI - TH_CAP, PI], nu: 36, nv: 6, color: P.violet });
    }
    sc.surface('th-belt', (ph, th) => sphP(0.993, ph, th), { u: [0, PI], v: [PI / 2 - 0.035, PI / 2 + 0.035], nu: 48, nv: 1, color: P.cyan });
    sc.glass('th-glass', O3, 1.006, { color: P.ink, alpha: 0.05, rim: 0.32 });
    sc.circle(O3, [0, 0, 1], 1.0, { color: P.cyan, width: 1.4, alpha: 0.9 });
    sc.circle(O3, [0, 1, 0], 1.0, { color: P.ink, width: 1, alpha: 0.55 });
    if (qp) return drawQP2(Mx, at, e, phys);
    // the chart plane w = 0: a faint disc and the n̂ axis out to the edge of the stage
    sc.fan(ring([0, 0, 0], 1, 64).slice(0, 64), { fill: P.cyan, alpha: 0.06 });
    sc.line([[-1.15, 0, 0], [CHART_X1, 0, 0]], { color: P.ink, width: 1, alpha: 0.6 });
    sc.bead(T.cin, { color: P.cyan, r: 3.2, key: 'cin' });
    sc.ring(TINF, { color: P.ink, r: 7, normal: [0, 0, 1], key: 'tinf' });
    sc.ring(NPOLE, { color: P.ink, r: 6, normal: [0, 0, 1], key: 'npole' });
    at(TINF, phys ? L('t∞：投影点', 't∞: the projection point') : 't∞ = (−1, 0)', 'raw c-ik backed small', 5, [-1, 0.5]);
    at(NPOLE, 'Φ(0) = (1, 0)', 'raw c-ik backed small', 3, [-1, -0.4]);
    at(sphP(1, PI * 0.7, TH_CAP * 0.55), phys ? L('喉道：|u|² &lt; 1/8', 'the throat: |u|² &lt; 1/8') : 'w &gt; 7/9 ⟺ |u|² &lt; 1/8', 'raw c-vi backed small', 6, [-1, -0.6]);
    at(sphP(1, PI * 0.7, PI - TH_CAP * 0.55), 'w &lt; −7/9 ⟺ |u|² &gt; 8', 'raw c-vi backed small', 4, [-1, 0.6]);
    at([-0.98, 0, 0], 'w = 0', 'raw c-cy backed small', 4, [-1, 0], true);
    const pin = T.pin, pout = T.pout;
    if (mode === 'fold') {
      // the rays from t∞: through u_in to Φ(u_in), and towards u_out = 7 n̂ (off the stage)
      sc.line([TINF, pin], { color: P.cyan, width: 1.6, alpha: 0.9 });
      const clip = [CHART_X1, 0, -1 + CHART_X1 / 7];
      sc.arrow(TINF, clip, { color: P.magenta, width: 1.6, headSize: 9, alpha: 0.85 });
      const cur = v3.lerp(T.cin, pin, e);
      sc.bead(cur, { color: P.cyan, r: 5.5, key: 'in-now' });
      if (e > 0.98) sc.bead(pin, { color: P.cyan, r: 6, key: 'pin' });
      const o = outAt(e);
      if (o[0] <= CHART_X1 + 1e-9) sc.bead(o, { color: P.magenta, r: 5.5, key: 'out-now' });
      if (e > 0.98) sc.bead(pout, { color: P.magenta, r: 6, key: 'pout' });
      at(clip, phys ? L('平直图上“球外” 7 倍远', 'flat chart: “outside”, 7 times out') : `→ ${UOUT} = (2, 3, 6) · |u| = 7`, 'raw c-mg backed small', 7, [0.2, 1]);
      at(T.cin, `${UIN} · |u| = 1/7`, 'raw c-cy backed small', 6, [0.5, 1], true);
      at(pin, e > 0.98 ? 'Φ(u<span class="ix">in</span>) = (24/25, 2/25, 3/25, 6/25)' : `λ = ${fix(lam, 2)}`, 'raw c-cy backed small', 10, [1, -0.6]);
      if (e > 0.98) at(pout, phys ? L('同一颗球上的镜像：w = −24/25', 'its mirror on the same sphere: w = −24/25') : 'Φ(u<span class="ix">out</span>) = (−24/25, 2/25, 3/25, 6/25)', 'raw c-mg backed small', 9, [1, 0.5]);
      return thAnchor(lam);
    }
    if (mode === 'flip') {
      sc.line([TINF, pin], { color: P.cyan, width: 1.2, alpha: 0.7 });
      sc.line([NPOLE, pout], { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.75 });
      sc.tube('th-flip', [pin, pout], { r: 0.012, color: P.violet, glow: 0.35 });
      sc.line([pin, T.anti], { color: P.magenta, width: 1.4, dash: [5, 4], alpha: 0.8 });
      sc.bead(pin, { color: P.cyan, r: 6, key: 'pin' });
      sc.bead(pout, { color: P.magenta, r: 6, key: 'pout' });
      sc.bead(T.anti, { color: P.magenta, r: 4.5, alpha: 0.65, key: 'anti' });
      sc.bead([pin[0], 0, 0], { color: P.ink, r: 2.6, key: 'cross' });
      sc.bead(v3.lerp(pin, pout, e), { color: P.violet, r: 5, key: 'flip-now' });
      at(v3.lerp(pin, pout, 0.5), phys ? L('穿喉：w ↦ −w，不出球', 'through the throat: w ↦ −w, never leaving the sphere') : 'KleinFlip(w, x) = (−w, x)', 'raw c-vi backed small', 10, [1, 0]);
      at(T.anti, '−Φ(u<span class="ix">in</span>) ≠ Φ(u<span class="ix">out</span>)', 'raw c-mg backed small', 8, [-1, 0.5]);
      at(T.cin, L('北极投影：Φ(u<span class="ix">out</span>) 也落在 1/7', 'from the north pole Φ(u<span class="ix">out</span>) lands at 1/7 too'), 'raw c-ik backed small', 6, [0.2, 1]);
      at(pin, 'w = 24/25', 'raw c-cy backed small', 7, [1, -0.6], true);
      at(pout, 'w = −24/25', 'raw c-mg backed small', 7, [1, 0.6], true);
      return thAnchor(lam);
    }
    // octant: Π_ℰ = |·| folds Φ(u_out) and −Φ(u_in) onto the address of Φ(u_in)
    const quarter = Array.from({ length: 31 }, (_, k) => sphP(1.004, 0, PI / 2 * k / 30));
    sc.tube('th-quarter', quarter, { r: 0.016, color: P.cyan, glow: 0.3 });
    const outNow = [pout[0], 0, pout[2] + (pin[2] - pout[2]) * e];
    const e1 = clamp(2 * e, 0, 1), e2 = clamp(2 * e - 1, 0, 1), antiNow = [T.anti[0] + (pin[0] - T.anti[0]) * e1, 0, T.anti[2] + (pin[2] - T.anti[2]) * e2];
    sc.line([pout, pin], { color: P.magenta, width: 1.2, dash: [4, 3], alpha: 0.6 });
    sc.line([T.anti, [pin[0], 0, T.anti[2]], pin], { color: P.magenta, width: 1.2, dash: [2, 3], alpha: 0.5 });
    sc.bead(pin, { color: P.cyan, r: 6.5, key: 'pin' });
    sc.bead(outNow, { color: P.magenta, r: 5.5, key: 'out-now' });
    sc.bead(antiNow, { color: P.magenta, r: 4.5, alpha: 0.7, key: 'anti-now' });
    at(pin, e > 0.98 ? `${PIE} = (24/25, 2/25, 3/25, 6/25)` : `${SIGW} = 0`, 'raw c-cy backed small', 10, [1, -0.6]);
    at(pout, `${SIGW} = 1 · Φ(u<span class="ix">out</span>)`, 'raw c-mg backed small', 8, [1, 0.6]);
    at(T.anti, `${SIGW} = 1 · −Φ(u<span class="ix">in</span>)`, 'raw c-mg backed small', 7, [-1, 0.6]);
    at(sphP(1, 0, PI / 4), phys ? L('同一地址，一比特分表里', 'one address, one bit for inside or out') : L('正卦限地址 (|w|, |x|)', 'octant address (|w|, |x|)'), 'raw c-cy backed small', 6, [1, -0.3]);
    return thAnchor(lam);
  }
  function drawQP2(Mx, at, e, phys) {
    // the sphere model of ℚℙ²: stage (x, y, z) = (X₀, X₁, X₂); the chart X₂ = 1 is the plane z = 1
    const sq = [[-1.25, -1.25, 1], [1.25, -1.25, 1], [1.25, 1.25, 1], [-1.25, 1.25, 1]];
    sc.fan(sq, { fill: P.ink, alpha: 0.05, color: P.ink, width: 1, strokeAlpha: 0.35 });
    const chartLine = (sgn) => { const pts = []; for (let k = 0; k <= 40; k++) { const t = -1.25 + 2.5 * k / 40, y = t + sgn; if (Math.abs(y) <= 1.25) pts.push([t, y, 1]); } return pts; };
    sc.line(chartLine(1), { color: P.magenta, width: 2, alpha: 0.95 });
    sc.line(chartLine(-1), { color: P.magenta, width: 2, alpha: 0.95 });
    sc.circle(O3, [1, -1, 1], 1, { color: P.cyan, width: 1.8 });
    sc.circle(O3, [1, -1, -1], 1, { color: P.cyan, width: 1.8 });
    const M = [Math.SQRT1_2, Math.SQRT1_2, 0];
    sc.bead(M, { color: P.violet, r: 6.5, key: 'meet' });
    sc.bead(v3.scale(M, -1), { color: P.violet, r: 5, alpha: 0.7, key: 'meet-anti' });
    sc.arrow(O3, v3.scale(M, 0.62), { color: P.violet, width: 2, headSize: 9 });
    for (const sgn of [1, -1]) {
      const q = qpAt(sgn, e);
      sc.bead(q.sphere, { color: P.cyan, r: 4.5, key: `qs${sgn}` });
      if (Math.abs(q.chart[0]) <= 1.25 && Math.abs(q.chart[1]) <= 1.25) {
        sc.bead(q.chart, { color: P.magenta, r: 4.5, key: `qc${sgn}` });
        sc.line([O3, q.chart], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.6 });
      }
    }
    at([1.25, 0.25, 1], phys ? L('图卡上永不相交', 'never meet in the chart') : 'x − y ± 1 = 0', 'raw c-mg backed small', 8, [1, -0.4]);
    at(M, e > 0.98 ? `[1 : 1 : 0] · X₂ = 0` : `λ = ${fix(e, 2)}`, 'raw c-vi backed small', 10, [1, 0.4]);
    at(v3.scale(M, 0.62), '(2, 2, 0)', 'raw c-vi backed small', 6, [0.2, -1], true);
    at([-1, 0, 0], L('射影赤道 X₂ = 0', 'projective equator X₂ = 0'), 'raw c-cy backed small', 5, [-1, 0.3]);
    at([0, -1.25, 1], L('图卡 X₂ = 1', 'chart X₂ = 1'), 'raw c-ik backed small', 3, [-0.4, -1]);
    return thAnchor(S.lam);
  }

  /* -- scene 2: the voucher bench -- */
  function drawVoucher(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', V = Mx.vo, mode = S.vmode, g = roleMeshes(), xr = XV(42 / 13);
    pushSpan(g.dm, [XV_MIN - 0.06, -0.52, -0.07], [XV_MAX + 0.04, 0.48, 0]);
    // the integer residual pillars |13n − 42| at n = 0..6 (behind) and the tick marks on the axis
    const cursorN = Math.min(6, Math.floor(6 * e + 1e-9));
    for (let n = 0; n <= 6; n++) {
      const r = 13 * n - 42, h = Math.abs(r) * 0.016, live = mode !== 'scan' || n <= cursorN;
      pushBox3(live ? g.mg : g.dm, [XV(n), PILLAR_Y, h / 2 + 0.002], 0.05, 0.05, h / 2 + 0.002);
      pushBox3(g.ik, [XV(n), -0.47, 0.006], 0.006, 0.03, 0.006);
    }
    polyGroups('vo', g, P.ink);
    sc.line([[XV_MIN, -0.47, 0.012], [XV_MAX, -0.47, 0.012]], { color: P.ink, width: 1.2, alpha: 0.8 });
    // the two sides as ramps in the plane y = RAMP_Y: 15X + 6 (cyan) and 2X + 48 (magenta)
    const ramp = (f) => Array.from({ length: 31 }, (_, k) => { const X = 6.2 * k / 30; return [XV(X), RAMP_Y, f(X) * VZ]; });
    sc.tube('vo-L', ramp((X) => 15 * X + 6), { r: 0.014, color: P.cyan });
    sc.tube('vo-R', ramp((X) => 2 * X + 48), { r: 0.014, color: P.magenta });
    const meet = [xr, RAMP_Y, (708 / 13) * VZ];
    if (mode === 'collapse') {
      // the open slot: a violet band over the whole line that contracts to 42/13
      const x0 = XV_MIN + (xr - XV_MIN) * e, x1 = XV_MAX + (xr - XV_MAX) * e, w = Math.max(0.012, x1 - x0);
      const band = mesh(); pushBox3(band, [(x0 + x1) / 2, -0.05, 0.016], w / 2, 0.38, 0.014);
      sc.poly('vo-slot', band, { color: P.violet, alpha: 0.35 + 0.65 * e, edges: P.violet });
      if (e > 0.98) { sc.line([[xr, -0.47, 0.03], meet], { color: P.violet, width: 1.4, dash: [4, 3] }); sc.bead(meet, { color: P.violet, r: 6, key: 'root' }); }
      at([x0, -0.4, 0.03], e > 0.98 ? 'X = 42/13' : phys ? L('开口插槽：未特化的 X', 'the open slot: X unspecialized') : 'X = ⟨0, 1⟩', 'raw c-vi backed small', 10, [-0.3, 1]);
      if (e > 0.98) at(meet, phys ? L('兑付：两边 = 708/13', 'settled: both sides 708/13') : '15X + 6 = 2X + 48 = 708/13', 'raw c-vi backed small', 9, [-0.6, -1]);
    } else if (mode === 'scan') {
      const X = 6 * e, r = 13 * cursorN - 42;
      sc.ring([XV(X), PILLAR_Y - 0.12, 0.01], { color: P.ink, r: 7, normal: [0, 0, 1], key: 'cursor' });
      at([XV(cursorN), PILLAR_Y, Math.abs(r) * 0.016], `n = ${cursorN}: 13·${cursorN} − 42 = ${mn(r)}`, 'raw c-mg backed small', 10, [0.4, -1]);
      at([xr, -0.47, 0.02], L('42/13 落在 3 与 4 之间', '42/13 falls between 3 and 4'), 'raw c-vi backed small', 6, [0.2, 1]);
      sc.bead([xr, -0.47, 0.02], { color: P.violet, r: 4, key: 'root' });
    } else {
      // Bézout towers: 9 × 42 = 378 (cyan) against 29 × 13 = 377 (magenta) and the violet unit
      const t = mesh(), u = mesh(), d = mesh();
      const hA = 378 * BZ.k * e, hB = 377 * BZ.k * e;
      pushBox3(t, [BZ.x - 0.1, 0, hA / 2 + 0.002], 0.07, 0.07, hA / 2 + 0.002);
      pushBox3(u, [BZ.x + 0.1, 0, hB / 2 + 0.002], 0.07, 0.07, hB / 2 + 0.002);
      if (e > 0.98) pushBox3(d, [BZ.x + 0.1, 0, hB + BZ.k / 2 + 0.004], 0.07, 0.07, Math.max(BZ.k / 2, 0.004));
      sc.poly('bz-a', t, { color: P.cyan, edges: P.ink }); sc.poly('bz-b', u, { color: P.magenta, edges: P.ink });
      if (d.faces.length) sc.poly('bz-d', d, { color: P.violet, edges: P.ink });
      at([BZ.x - 0.1, 0, hA], '9 × 42 = 378', 'raw c-cy backed small', 9, [-1, -0.6]);
      at([BZ.x + 0.1, 0, hB], e > 0.98 ? '29 × 13 = 377 · +1' : '29 × 13', 'raw c-mg backed small', 9, [1, -0.6]);
      sc.bead(meet, { color: P.violet, r: 5, key: 'root' });
      at(meet, '1/13 ↦ 9X − 29', 'raw c-vi backed small', 7, [-0.6, -1]);
    }
    at(ramp((X) => 15 * X + 6)[30], '15X + 6', 'raw c-cy backed small', 6, [1, -0.4], true);
    at(ramp((X) => 2 * X + 48)[30], '2X + 48', 'raw c-mg backed small', 6, [1, 0.4], true);
    at([XV(0), PILLAR_Y, 42 * 0.016], '|13n − 42|', 'raw c-mg backed small', 5, [-1, -0.4]);
    return voAnchor(lam);
  }

  /* -- scene 3: the Tseitin circuit and the 64 base states -- */
  function drawTseitin(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', st = Mx.tsNow, bits = st.bits, aux = st.aux, cnf = chainCNF(6);
    const fade = 1 - 0.78 * e, g = roleMeshes();
    // the plinth, the base bits and the lattice of the 64 base states
    pushSpan(g.dm, [-1.84, -0.72, -0.05], [1.5, 0.2, 0]);
    pushSpan(g.dm, [LAT_C[0] - 2.2 * LAT_S, LAT_C[1] - 2.2 * LAT_S, -0.05], [LAT_C[0] + 2.2 * LAT_S, LAT_C[1] + 2.2 * LAT_S, 0]);
    for (let k = 0; k < 6; k++) pushBox(((bits >> k) & 1) ? g.cy : g.dm, [bX(k), B_Y, B_Z], 0.11);
    for (let w = 0; w < 64; w++) { const even = popc(w) % 2 === 0; pushBox(even ? g.cy : g.dm, latPos(w), even ? 0.042 : 0.024); }
    polyGroups('ts', g, P.ink);
    // auxiliaries: violet when 1, a violet frame when 0; they fade as ∃X eliminates them
    const am = mesh(), tilesC = mesh(), tilesM = mesh();
    for (let j = 1; j <= 4; j++) {
      const c = [auxX(j), A_Y, A_Z];
      if ((aux >> (j - 1)) & 1) pushBox(am, c, 0.1); else wireBox(c, 0.1, { color: P.violet, width: 1.4, alpha: fade });
    }
    if (am.faces.length) sc.poly('ts-aux', am, { color: P.violet, alpha: fade, edges: P.ink });
    // clause tiles: four over each XOR gate, two over the closing equivalence X₄ ↔ b₅
    const tilePos = (i) => { const c = cnf[i], gate = c.gate, k = cnf.slice(0, i).filter((d) => d.gate === gate).length; const x = gate <= 4 ? auxX(gate) : bX(5); return [x + (k % 2 ? 0.07 : -0.07), A_Y + (k < 2 ? -0.08 : 0.08), gate <= 4 ? A_Z + 0.22 : A_Z]; };
    cnf.forEach((c, i) => pushBox3(st.status[i] ? tilesC : tilesM, tilePos(i), 0.05, 0.05, 0.022));
    if (tilesC.faces.length) sc.poly('ts-tc', tilesC, { color: P.cyan, alpha: fade, edges: P.ink });
    if (tilesM.faces.length) sc.poly('ts-tm', tilesM, { color: P.magenta, alpha: fade, edges: P.ink });
    // wires: b₀, b₁ → X₁; Xⱼ₋₁, bⱼ → Xⱼ; X₄ ↔ b₅ (dashed)
    const wire = (a, b, dash) => sc.line([a, b], { color: P.ink, width: 1.2, alpha: 0.75 * fade, dash });
    const top = (k) => [bX(k), B_Y, B_Z + 0.11], node = (j) => [auxX(j), A_Y, A_Z - 0.1];
    wire(top(0), node(1)); wire(top(1), node(1));
    for (let j = 2; j <= 4; j++) { wire([auxX(j - 1) + 0.1, A_Y, A_Z], [auxX(j) - 0.1, A_Y, A_Z]); wire(top(j), node(j)); }
    wire([auxX(4) + 0.1, A_Y, A_Z], [bX(5), B_Y, B_Z + 0.11], [5, 4]);
    // the ∃X lever and, as X is eliminated, one violet witness bead on every even state
    sc.line([[LEVER[0], LEVER[1], 0.2], [LEVER[0], LEVER[1], 1.12]], { color: P.violet, width: 2, alpha: 0.7 });
    if (e > 0.02) for (let w = 0; w < 64; w++) if (Mx.ts.chain.witnesses[w] === 1) sc.bead(v3.add(latPos(w), [0, 0, 0.07]), { color: P.violet, r: 2.8, alpha: e, key: `wit${w}` });
    sc.ring(v3.add(latPos(bits), [0, 0, 0.07]), { color: P.amber, r: 8, normal: [0, 0, 1], key: 'state' });
    // labels
    for (let k = 0; k < 6; k++) at([bX(k), B_Y, B_Z - 0.11], `b${sub(k)} = ${(bits >> k) & 1}`, `raw ${((bits >> k) & 1) ? 'c-cy' : 'c-dm'} backed small`, 4, [0, 1], true);
    for (let j = 1; j <= 4; j++) at([auxX(j), A_Y, A_Z + 0.3], `X${sub(j)} = ${(aux >> (j - 1)) & 1}`, 'raw c-vi backed small', 5, [0, -1], true);
    at([LEVER[0], LEVER[1], 1.12], phys ? L('拆桥 ∃X', 'take the bridge down: ∃X') : '∃X₁..X₄', 'raw c-vi backed small', 8, [-0.3, -1]);
    const wc = Mx.ts.chain.witnesses[bits];
    at(latPos(bits), `w = ${bits} · ${st.even ? L('偶', 'even') : L('奇', 'odd')} · ${wc} ${L('组见证', wc === 1 ? 'witness' : 'witnesses')}`, `raw ${st.even ? 'c-cy' : 'c-mg'} backed small`, 10, [1, -0.5]);
    at([0, A_Y, A_Z + 0.42], `${st.satisfied}/18 ${L('满足', 'satisfied')}${st.violated ? ` · ${st.violated} ${L('违反', 'violated')}` : ''}`, `raw ${st.violated ? 'c-mg' : 'c-cy'} backed small`, 9, [0, -1]);
    return tsAnchor(lam);
  }

  /* -- scene 4: the lattice {−3, −1, 1, 3}³ and the two hemisphere charts -- */
  function drawNest(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', N = Mx.ne, slot = SLOTS[S.slot], g = roleMeshes();
    pushSpan(g.dm, [-(CB[0] + NG + 0.04), -NG, -NG - 0.26], [CB[0] + NG + 0.04, NG, -NG - 0.16]);
    const slotIdx = cellIndex(slot);
    N.list.forEach((cell, i) => { if (i !== slotIdx) pushBox(cell.shell === 0 ? g.cy : g.mg, nestPos(cell, e), cell.shell === 0 ? 0.095 : 0.075); });
    const sp = nestPos(N.list[slotIdx], e);
    pushBox(g.vi, sp, 0.1);
    polyGroups('ne', g, P.ink);
    // the waist sphere |x| = 3 (fading out) and the two hemisphere charts (fading in)
    fadedGlass('ne-waist', O3, NG, P.cyan, 0.08 * (1 - e));
    fadedGlass('ne-ballA', CA, NG, P.cyan, 0.08 * e);
    fadedGlass('ne-ballB', CB, NG, P.magenta, 0.06 * e);
    if (e < 0.98) sc.circle(O3, [0, 0, 1], NG, { color: P.cyan, width: 1.4, alpha: 0.9 * (1 - e) });
    if (e > 0.02) {
      sc.circle(CA, [0, 0, 1], NG, { color: P.cyan, width: 1.4, alpha: e });
      sc.circle(CB, [0, 0, 1], NG, { color: P.cyan, width: 1.4, alpha: e });
      for (const d of [[0, 0, 1], [0, 1, 0], [0, -1, 0]]) sc.line([v3.add(CA, v3.scale(d, NG)), v3.add(CB, v3.scale(d, NG))], { color: P.cyan, width: 1, dash: [3, 4], alpha: 0.55 * e });
      // the KleinFlip image of the slot: the same chart position in the other ball
      const p = N.list[slotIdx].phi, twin = v3.add(p[0] > 0 ? CB : CA, v3.scale([p[1], p[2], p[3]], NG));
      sc.ring(twin, { color: P.violet, r: 8, key: 'twin' });
      sc.line([sp, twin], { color: P.violet, width: 1.2, dash: [4, 3], alpha: 0.8 * e });
      const sa = Mx.slot;
      at(twin, sa.inversionOnGrid ? L('ℐ₉(x) = (1, 1, 1)：在格上', 'ℐ₉(x) = (1, 1, 1): on the grid') : L(`ℐ₉(x) = ${sa.inversionText}：不在格上`, `ℐ₉(x) = ${sa.inversionText}: off the grid`), 'raw c-vi backed small', 8, [-0.4, -1]);
    }
    at(sp, e > 0.98 ? `Φ(x/3) = ${Mx.slot.phiText}` : `x = (${slot.join(', ')}) · |x|² = ${Mx.slot.norm2}`, 'raw c-vi backed small', 10, [0.6, -1]);
    if (e < 0.5) {
      at([0, -NG, NG * 0.2], phys ? L('局部看像“球外之球”', 'locally a “sphere outside the sphere”') : L('腰球 |x| = 3', 'waist sphere |x| = 3'), 'raw c-cy backed small', 7, [-1, 0.6]);
      at([NG, NG, NG], L('56 格壳', '56-cell shell'), 'raw c-mg backed small', 5, [1, -0.6]);
    } else {
      at(v3.add(CA, [0, 0, -NG]), phys ? L('上半球：内核', 'upper hemisphere: the core') : 'w &gt; 0 · S₀ · w = 1/2', 'raw c-cy backed small', 7, [-0.4, 1]);
      at(v3.add(CB, [0, 0, -NG]), phys ? L('下半球：同一颗 S³', 'lower hemisphere: the same S³') : 'w &lt; 0 · S₁ ∪ S₂ ∪ S₃', 'raw c-mg backed small', 7, [0.4, 1]);
      at([0, 0, NG], L('沿腰面 w = 0 粘合', 'glued along the waist w = 0'), 'raw c-cy backed small', 6, [0, -1]);
    }
    return neAnchor(lam);
  }

  /* -- scene 5: the life cycle on one slider -- */
  const WALL_COLS = 8;
  const wallRows = (N) => Math.ceil(N / WALL_COLS);
  const wallDz = (N) => Math.min(0.06, 1.2 / wallRows(N));
  const wallHeight = (N) => wallRows(N) * wallDz(N);
  function drawLifecycle(Mx, at) {
    const lam = clamp(S.lam, 0, 1), phys = S.lens === 'phys', Li = Mx.li, n = Li.n;
    const p1 = clamp(lam / 0.25, 0, 1), p2 = clamp((lam - 0.25) / 0.25, 0, 1), p3 = clamp((lam - 0.5) / 0.25, 0, 1), p4 = clamp((lam - 0.75) / 0.25, 0, 1);
    const g = roleMeshes();
    pushSpan(g.dm, [-LC.outer, LC.yFront, LC.floor], [-LC.bank, LC.yBack, 0]);
    pushSpan(g.dm, [LC.bank, LC.yFront, LC.floor], [LC.outer, LC.yBack, 0]);
    pushSpan(g.dm, [-LC.bank, LC.yFront, LC.floor - 0.04], [LC.bank, LC.yBack, LC.floor]);
    for (let k = 0; k < n; k++) pushBox(g.cy, [-1.35, -0.3 + 0.7 * k / Math.max(1, n - 1), 0.045], 0.04);
    pushBox(g.cy, [1.35, 0.05, 0.1], 0.1);
    polyGroups('li', g, P.ink);
    // the wall of 2ⁿ⁻¹ full-width clauses, built in the first quarter, bypassed later
    const N = Li.fullWidth, shown = Math.round(N * p1), dz = wallDz(N), dy = (LC.yBack - 0.02 - (-0.32)) / WALL_COLS, wall = mesh();
    for (let i = 0; i < shown; i++) { const col = i % WALL_COLS, row = Math.floor(i / WALL_COLS); pushBox3(wall, [LC.wallX, -0.32 + (col + 0.5) * dy, LC.floor + (row + 0.5) * dz], 0.05, dy / 2 - 0.004, dz / 2 - 0.002); }
    if (wall.faces.length) sc.poly('li-wall', wall, { color: P.magenta, alpha: 1 - 0.6 * p3, edges: P.ink });
    // the n − 2 posited slots, the bridge tiles, the words, and the dismantling
    const sink = 0.08 * p4, fadeOut = 1 - p4, slots = mesh(), tiles = mesh();
    for (let k = 0; k < n - 2; k++) { const x = -0.8 + 1.6 * (k + 0.5) / (n - 2), h = (LC.floor * -1 - 0.03) * p2; if (h > 0.003) pushBox3(slots, [x, LC.bridgeY, LC.floor + h / 2 - sink], 0.035, 0.035, h / 2); }
    const M = Li.tseitin, laid = Math.round(M * p3), tw = 1.9 / M;
    for (let i = 0; i < laid; i++) pushBox3(tiles, [-0.95 + (i + 0.5) * tw, LC.bridgeY, -0.015 - sink], tw / 2 - 0.006, 0.09, 0.013);
    if (fadeOut > 0.03 && slots.faces.length) sc.poly('li-slots', slots, { color: P.violet, alpha: fadeOut, edges: P.ink });
    if (fadeOut > 0.03 && tiles.faces.length) sc.poly('li-tiles', tiles, { color: P.cyan, alpha: fadeOut, edges: P.ink });
    const gate = [0, LC.bridgeY, 0.3];
    if (p3 > 0 && p4 < 1) {
      sc.ring(gate, { color: P.violet, r: 9, normal: [1, 0, 0], key: 'gate' });
      const xy = -1.2 + 2.5 * p3, yx = Math.min(-1.2 + 2.5 * p3, -0.08);
      sc.arrow([-1.25, LC.bridgeY, 0.3], [xy, LC.bridgeY, 0.3], { color: P.cyan, width: 2.2, headSize: 9, alpha: fadeOut });
      sc.arrow([-1.25, LC.bridgeY - 0.12, 0.46], [yx, LC.bridgeY - 0.12, 0.46], { color: P.magenta, width: 2.2, headSize: 9, alpha: fadeOut });
      at([xy, LC.bridgeY, 0.3], `${PXY}·A = 5${PX}`, 'raw c-cy backed small', 8, [0.4, 1]);
      at([yx, LC.bridgeY - 0.12, 0.46], `${PYX}·A = (5, −6, 0, −8)`, 'raw c-mg backed small', 7, [-0.6, -1]);
    }
    // labels by phase
    at([-1.35, 0.4, 0.1], L(`${n} 个底层位`, `${n} base bits`), 'raw c-cy backed small', 4, [-0.4, -1]);
    at([1.35, 0.05, 0.2], p4 > 0.98 ? (phys ? L('结论原样保留，不留外部本体', 'the conclusion stays, no outside ontology') : L('偶校验真值表不变', 'parity truth table unchanged')) : 'EvenParity', 'raw c-cy backed small', 9, [0.4, -1]);
    if (p1 > 0) at([LC.wallX, LC.yBack, LC.floor + wallRows(N) * dz * p1], `2${SUP[n - 1]} = ${N}`, 'raw c-mg backed small', 7, [0.3, -1]);
    if (p2 > 0 && p4 < 1) at([0.8, LC.bridgeY, 0], phys ? L(`设 ${n - 2} 个插槽`, `${n - 2} slots posited`) : `X₁..X${sub(n - 2)}`, 'raw c-vi backed small', 6, [1, 0.6]);
    if (p3 > 0 && p4 < 0.98) at([0, LC.bridgeY - 0.09, 0], `4(n − 2) + 2 = ${M}`, 'raw c-cy backed small', 6, [0, 1]);
    return liAnchor(lam);
  }

  /* ---------- the handle (λ) ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'throat' ? thAnchor(lam) : S.scene === 'voucher' ? voAnchor(lam) : S.scene === 'tseitin' ? tsAnchor(lam) : S.scene === 'nest' ? neAnchor(lam) : liAnchor(lam));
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
    throat: (phys) => (S.tmode === 'qp2'
      ? [['cy', L('两张平面切出的大圆 · 赤道 X₂ = 0', 'great circles of the two planes · equator X₂ = 0')], ['mg', L('图卡里的两条平行线', 'the parallel lines in the chart')], ['vi', '[1 : 1 : 0]'], ['dm', L('球', 'sphere')]]
      : [['cy', phys ? L('喉道里的点 · 腰带', 'the throat point · the waist') : `Φ(${UIN}) · w = 0`], ['mg', phys ? L('“球外”的点', 'the “outer” point') : `Φ(${UOUT}) · ${L('对径点', 'antipode')}`], ['vi', S.tmode === 'flip' ? 'KleinFlip' : L('喉帽 |w| &gt; 7/9', 'caps |w| &gt; 7/9')], ['dm', L('S³ 的大球切片', 'great-sphere slice of S³')]]),
    voucher: (phys) => [['cy', '15X + 6'], ['mg', S.vmode === 'bezout' ? '29 × 13' : L('2X + 48 · 整数残差', '2X + 48 · integer residuals')], ['vi', phys ? L('凭证插槽 → 42/13', 'voucher slot → 42/13') : 'X = 42/13']].concat(S.vmode === 'bezout' ? [['cy', '9 × 42']] : []),
    tseitin: () => [['cy', L('满足的子句 · 偶态 · 为 1 的底层位', 'satisfied clauses · even states · base bits at 1')], ['mg', L('违反的子句', 'violated clauses')], ['vi', L('辅助位 X₁..X₄ · 见证', 'auxiliaries X₁..X₄ · witnesses')], ['dm', L('奇态 · 为 0 的位', 'odd states · bits at 0')]],
    nest: (phys) => [['cy', phys ? L('2³ 内核', '2³ core') : 'S₀ · 8'], ['mg', phys ? L('56 格壳', '56-cell shell') : 'S₁..S₃ · 56'], ['vi', L('插槽 · 镜像', 'slot · its flip')]],
    lifecycle: () => [['mg', L('满宽子句墙', 'clause wall')], ['vi', L('插槽 · 门 A', 'slots · gate A')], ['cy', L('桥 · 结论', 'bridge · conclusion')]]
  };
  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fix(v, 3) : two;
  };
  const lamText = (lam) => (lam <= 0 ? '0' : lam >= 1 ? '1' : fmtProg(lam));
  const lamNote = (lam, zh, en) => (lam >= 1 ? '' : lam <= 0 ? L(` · λ = 0：${zh}`, ` · λ = 0: ${en}`) : L(` · λ = ${lamText(lam)}（MODEL 过渡画面）`, ` · λ = ${lamText(lam)} (MODEL transition)`));
  const bitStr = (v, n) => Array.from({ length: n }, (_, k) => (v >> k) & 1).join('');
  const phaseOf = (lam) => (lam < 0.25 ? 0 : lam < 0.5 ? 1 : lam < 0.75 ? 2 : 3);
  const HUD_TAG = {
    throat: ['§38.30.1 · 手工推导与 NUM', '§38.30.1 · derivation and NUM'], voucher: ['§38.30.2 · NUM 与 MODEL', '§38.30.2 · NUM and MODEL'],
    tseitin: ['§38.30.3 · NUM', '§38.30.3 · NUM'], nest: ['§38.30.1 · NUM 与 MODEL', '§38.30.1 · NUM and MODEL'], lifecycle: ['§38.30.3 · NUM 与 MODEL', '§38.30.3 · NUM and MODEL']
  };
  function hudText(Mx) {
    const phys = S.lens === 'phys', lam = clamp(S.lam, 0, 1);
    let big, sub2;
    if (S.scene === 'throat') {
      const m = S.tmode;
      if (m === 'fold') {
        big = 'w = ±24/25 · ‖Φ‖² = 1';
        sub2 = phys ? L('平直图上它在 7 倍半径之外；在球上它只是腰面另一侧的镜像，没有球外之球', 'on the flat chart it sits 7 radii out; on the sphere it is only the mirror across the waist, with no sphere outside the sphere')
          : `Φ(2, 3, 6) = (−24/25, 2/25, 3/25, 6/25) · Φ((2, 3, 6)/49) = (24/25, 2/25, 3/25, 6/25)`;
        sub2 += lamNote(lam, '两点还在图卡上', 'both points still on the chart');
      } else if (m === 'flip') {
        big = 'KleinFlip(w, x) = (−w, x) ≠ (−w, −x)';
        sub2 = phys ? L('穿喉只翻 w：同一颗球，同一个 x', 'passing the throat flips only w: the same sphere, the same x') : `Φ(u/|u|²) = KleinFlip(Φ(u)) · −Φ(${UIN}) = (−24/25, −2/25, −3/25, −6/25)`;
        sub2 += lamNote(lam, '紫色点在 Φ(u_in)', 'the violet point is at Φ(u_in)');
      } else if (m === 'octant') {
        big = `${PIE}: (24/25, 2/25, 3/25, 6/25) · ${SIGW} = 1, 0, 1`;
        sub2 = phys ? L('表与里共享一个地址，只差一比特', 'inside and outside share one address and differ by one bit') : `|Φ(${UOUT})| = |Φ(${UIN})| = |−Φ(${UIN})|`;
        sub2 += lamNote(lam, '三点尚未折叠', 'the three points not yet folded');
      } else {
        big = '(1, −1, 1) × (1, −1, −1) = (2, 2, 0) ~ [1 : 1 : 0]';
        sub2 = phys ? L('设出无穷远交点，从不踏出射影母空间', 'positing the point at infinity never steps out of the projective plane') : L('x − y ± 1 = 0 在图卡 X₂ = 1 上不相交；在 ℚℙ² 里交于赤道 X₂ = 0', 'x − y ± 1 = 0 never meet in the chart X₂ = 1; in ℚℙ² they meet on the equator X₂ = 0');
        sub2 += lamNote(lam, '两点在图卡上', 'both points in the chart');
      }
    } else if (S.scene === 'voucher') {
      const V = Mx.vo;
      if (S.vmode === 'collapse') {
        big = '3(5X + 2) = 2X + 48 ⟹ 13X − 42 = 0 ⟹ X = 42/13';
        sub2 = phys ? L('先开凭证，后兑付：不猜数', 'issue the voucher first and settle it later: no guessing') : `⟨0, 1⟩ → ⟨2, 5⟩ → ⟨6, 15⟩ − ⟨48, 2⟩ = ⟨${mn(V.diff[0])}, ${V.diff[1]}⟩ · ${L('两边', 'both sides')} = 708/13`;
        sub2 += lamNote(lam, '插槽覆盖整条直线', 'the slot covers the whole line');
      } else if (S.vmode === 'scan') {
        const n = Math.min(6, Math.floor(6 * smooth(lam) + 1e-9));
        big = L('对每个 n ∈ ℤ，13n − 42 ≠ 0 · 42 = 3 × 13 + 3', '13n − 42 ≠ 0 for every n ∈ ℤ · 42 = 3 × 13 + 3');
        sub2 = `n = ${n}: 13·${n} − 42 = ${mn(13 * n - 42)} · ${L('整数枚举永远脱靶', 'integer enumeration always misses')}`;
      } else {
        big = '9 × 42 − 29 × 13 = 378 − 377 = 1';
        sub2 = `13(9[X] − 29) = 1 · 42(9[X] − 29) = [X] · ℤ[X]/(13X − 42) ≅ ℤ[1/13]`;
        sub2 += lamNote(lam, '两塔尚未长起', 'the towers not grown yet');
      }
    } else if (S.scene === 'tseitin') {
      const st = Mx.tsNow;
      big = `${st.satisfied}/18 ${L('条子句满足', 'clauses satisfied')} · b = ${bitStr(st.bits, 6)} · X = ${bitStr(st.aux, 4)}`;
      sub2 = phys ? L('桥只为过河而设：消去 X 后，底层的偶校验一点不变', 'the bridge is only for crossing: once X is gone, the base parity is unchanged')
        : `${st.even ? L('偶校验', 'even parity') : L('奇校验', 'odd parity')} · ${L('见证', 'witnesses')} ${st.witnessCount} · ∃X: 1024 → ${Mx.ts.chain.satisfying} · 32 → 18`;
      sub2 += lamNote(lam, '桥还在', 'the bridge is still up');
    } else if (S.scene === 'nest') {
      big = '8 + 24 + 24 + 8 = 64';
      sub2 = phys ? L('从 2³ 内核向外看像“球外之球”，在 S³ 上只是另一个半球', 'seen from the 2³ core it looks like a sphere outside the sphere; on S³ it is the other hemisphere')
        : `Φ((${SLOTS[S.slot].join(', ')})/3) = ${Mx.slot.phiText}`;
      sub2 += lamNote(lam, '格点还在平直晶格里', 'the cells still on the flat lattice');
    } else {
      const Li = Mx.li, ph = phaseOf(lam);
      big = [L(`二元僵局：${Li.fullWidth} 条满宽子句`, `binary impasse: ${Li.fullWidth} full-width clauses`), L(`设 X：${Li.slots} 个插槽`, `posit X: ${Li.slots} slots`), L(`绕行：${Li.tseitin} 条宽 ≤ 3 的子句`, `bypass: ${Li.tseitin} clauses of width ≤ 3`), L('拆桥：∃X，余项为 0', 'dismantle: ∃X, residue 0')][ph];
      sub2 = phys ? [L('不设 X，墙随 n 指数长高', 'without X the wall grows exponentially with n'), L('插槽不填数，只立约', 'the slots carry no value, only a contract'), L('四元数词序：XY 过门，YX 被拦', 'quaternion word order: XY passes the gate, YX is stopped'), L('过河拆桥：结论留下，外部本体不留', 'cross and dismantle: the conclusion stays, no outside ontology')][ph]
        : ph === 2 ? `${PXY}A = 5${PX} · ${PYX}A = (5, −6, 0, −8)` : `n = ${Li.n}: 2ⁿ⁻¹ = ${Li.fullWidth} · 4(n − 2) + 2 = ${Li.tseitin}`;
    }
    $('hudTag').innerHTML = phys ? L('§38.30 · MODEL 读法', '§38.30 · MODEL reading') : L(...HUD_TAG[S.scene]);
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene](phys).map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    throat: ['Φ(u_out) 的腰坐标 w', 'The waist coordinate w of Φ(u_out)'],
    voucher: ['兑付的凭证 X', 'The settled voucher X'],
    tseitin: ['当前赋值满足的子句', 'Clauses satisfied by the current assignment'],
    nest: ['内核 + 壳', 'Core + shell'],
    lifecycle: ['无辅助子句 → 蔡廷子句', 'Auxiliary-free clauses → Tseitin clauses']
  };
  const NOTES_RO = {
    throat: ['Φ 的四个坐标、模方、KleinFlip、对径映射、卦限折叠与两种极点投影都用 BigInt 精确分数算出；Φ(u/|u|²) = KleinFlip(Φ(u)) 与喉帽判据在 {−3..3}³ 的 342 个整点及其反演点上逐个核对；射影叉积用整数算。舞台把 S³ 切成一张大球画出，过渡轨迹是画法（MODEL）。', 'The four coordinates of Φ, the norms, KleinFlip, the antipode, the octant fold and both pole projections are exact BigInt fractions; Φ(u/|u|²) = KleinFlip(Φ(u)) and the cap criteria are checked at the 342 integer points of {−3..3}³ and at their inverses; the projective cross product is in integers. The stage draws one great-sphere slice of S³, and the transition paths are a drawing (MODEL).'],
    voucher: ['凭证对 ⟨c₀, c₁⟩ 用 BigInt 运算，根 42/13 与两边的值 708/13 是精确分数；整数 n = −1000..1000 逐个代入 13n = 42，全部落空；贝祖系数由扩展欧几里得算出，并核对 13(9X − 29) = 1、42(9X − 29) = X。插槽带的收束是画法（MODEL）。', 'The voucher pairs ⟨c₀, c₁⟩ use BigInt, and the root 42/13 and the common value 708/13 are exact fractions; every integer n = −1000..1000 is substituted into 13n = 42 and all miss; the Bézout coefficients come from the extended Euclidean algorithm, with 13(9X − 29) = 1 and 42(9X − 29) = X checked. The contracting slot band is a drawing (MODEL).'],
    tseitin: ['18 条子句在当前赋值上逐条求值；n = 6 的全部 1024 种赋值逐个穷举，数出满足者与每个底层态的见证；32 条满宽子句在 64 个态上逐个与偶校验比对；宽 ≤ 5 的 665 条非重言子句逐条寻找被误杀的偶态。全部是整数运算（NUM）。', 'The 18 clauses are evaluated one by one at the current assignment; all 1024 assignments for n = 6 are enumerated, counting the satisfying ones and the witnesses of every base state; the 32 full-width clauses are compared with even parity at all 64 states; for each of the 665 non-tautological clauses of width ≤ 5 an even state it kills is searched for. All integer arithmetic (NUM).'],
    nest: ['64 个格点的 Φ(x/3) 用 BigInt 精确分数算出，核对模方为 1、内核在 w &gt; 0、壳在 w &lt; 0，以及 Φ(ℐ₉(x)/3) = KleinFlip(Φ(x/3))；ℐ₉(x) = 9x/|x|² 是否落在格上逐个检查。双球摆法与过渡是画法（MODEL）。', 'Φ(x/3) at the 64 lattice cells is computed in exact BigInt fractions, checking norm 1, the core at w &gt; 0, the shell at w &lt; 0, and Φ(ℐ₉(x)/3) = KleinFlip(Φ(x/3)); whether ℐ₉(x) = 9x/|x|² lies on the grid is checked cell by cell. The twin-ball layout and the transition are a drawing (MODEL).'],
    lifecycle: ['当前 n 的蔡廷链对全部 2²ⁿ⁻² 种赋值穷举，核对每个偶态恰 1 组见证、奇态 0 组；n = 2..20 的子句数表用 BigInt；四元数积与门的整除用整数。墙、桥与阶段划分是画法（MODEL）。', 'The Tseitin chain for the current n is enumerated over all 2²ⁿ⁻² assignments, checking exactly 1 witness per even state and 0 per odd state; the clause-count table for n = 2..20 uses BigInt; the quaternion products and the divisibility at the gate use integers. The wall, the bridge and the phases are a drawing (MODEL).']
  };
  const FORMULA = {
    throat: 'Φ(u) = ((1 − |u|²), 2u)/(1 + |u|²) · Φ(u/|u|²) = KleinFlip(Φ(u)) · w &gt; 7/9 ⟺ |u|² &lt; 1/8',
    voucher: '3(5X + 2) − (2X + 48) = 13X − 42 · X = 42/13 · 9·42 − 29·13 = 1',
    tseitin: 'X₁ ↔ b₀ ⊕ b₁ · Xₖ ↔ Xₖ₋₁ ⊕ bₖ · X₄ ↔ b₅ · 4·4 + 2 = 18 &lt; 2⁵ = 32',
    nest: '|x|² = 3, 11, 19, 27 · 8 + 24 + 24 + 8 · Φ(ℐ₉(x)/3) = KleinFlip(Φ(x/3))',
    lifecycle: '2ⁿ⁻¹ vs 4(n − 2) + 2 · ψ<span class="ix">XY</span>A = 5ψ<span class="ix">X</span> · (2 + [X]) + (2 − [X]) = 4'
  };
  const CTL_NOTES = {
    throat: ['λ 让两个图卡点沿射线落上球面（或走 KleinFlip、卦限折叠、射影赤道）。右上角换模式。', 'λ carries both chart points along their rays onto the sphere (or runs KleinFlip, the octant fold, the projective equator). Top right, choose the mode.'],
    voucher: ['λ 让开口插槽收束到 42/13（或逐个代入整数、长出贝祖两塔）。右上角换模式。', 'λ collapses the open slot to 42/13 (or substitutes the integers, or grows the Bézout towers). Top right, choose the mode.'],
    tseitin: ['右上角可拨动底层位 b₀..b₅ 和辅助位 X₁..X₄。底层态为偶态时，点“见证”可将 X 设为唯一见证。λ 推动 ∃X 消去。', 'Toggle the base bits b₀..b₅ and the auxiliaries X₁..X₄ at the top right. For an even base state, Witness sets X to the unique witness. λ drives the ∃X elimination.'],
    nest: ['λ 把 64 格从平直晶格送上 S³ 的两张半球卡。右上角选插槽所在的壳。', 'λ carries the 64 cells from the flat lattice to the two hemisphere charts of S³. Top right, choose the shell of the slot.'],
    lifecycle: ['λ 走完四个阶段：僵局、设 X、绕行、拆桥。右上角选链长 n。', 'λ runs the four phases: impasse, posit X, bypass, dismantle. Top right, choose the chain length n.']
  };
  const PILLS = {
    throat: () => (S.tmode === 'qp2' ? '<strong>[1 : 1 : 0]</strong>' : 'w <strong>±24/25</strong>'),
    voucher: () => 'X <strong>42/13</strong>',
    tseitin: () => `<strong>${Mx0().tsNow.satisfied}/18</strong> · ${L('见证', 'wit.')} ${Mx0().tsNow.witnessCount}`,
    nest: () => '<strong>8 + 56</strong>',
    lifecycle: () => { const Li = lifecycleAudit(S.nlen); return `<strong>${Li.fullWidth} → ${Li.tseitin}</strong>`; }
  };
  let LASTMX = null;
  const Mx0 = () => LASTMX || model();
  /* the 8 × 8 badge grid */
  const gridEl = $('grid64');
  const badges = Array.from({ length: 64 }, (_, k) => { const b = document.createElement('span'); b.className = 'b'; b.textContent = String(k); gridEl.appendChild(b); return b; });
  let THREE_SQ = null;
  const threeSquares = () => { if (!THREE_SQ) { THREE_SQ = new Set(); for (let x = 0; x <= 7; x++) for (let y = 0; y <= 7; y++) for (let z = 0; z <= 7; z++) { const k = x * x + y * y + z * z; if (k < 64) THREE_SQ.add(k); } } return THREE_SQ; };
  function drawGrid(Mx) {
    let label, list, cls = () => 'dm', txt = (k) => String(k);
    if (S.scene === 'throat') {
      const T3 = threeSquares();
      cls = (k) => (!T3.has(k) ? 'dm' : k === 49 ? 'vi on sel' : k === 0 || k > 8 ? 'vi' : k === 1 ? 'cy on' : 'mg');
      label = L('整数 u ∈ ℤ³ 的 |u|² = k（0..63）：暗 = 不是三平方和；紫 = 喉帽（k = 0 时 w = 1，k &gt; 8 时 w &lt; −7/9）；青 = 腰 k = 1；品红 = 2..8；框 = 49', '|u|² = k for integer u ∈ ℤ³ (0..63): dim = not a sum of three squares; violet = the caps (w = 1 at k = 0, w &lt; −7/9 for k &gt; 8); cyan = the waist k = 1; magenta = 2..8; frame = 49');
      const miss = [...Array(64).keys()].filter((k) => !T3.has(k));
      list = `49 = 2² + 3² + 6² → w = −48/50 = −24/25 · ${L('非三平方和', 'not three squares')}: ${miss.join(', ')}`;
    } else if (S.scene === 'voucher') {
      const cur = S.vmode === 'scan' ? Math.min(6, Math.floor(6 * smooth(S.lam) + 1e-9)) : -1;
      cls = (n) => `${13 * n - 42 < 0 ? 'cy' : 'mg'}${n === 3 || n === 4 ? ' on' : ''}${n === cur ? ' sel' : ''}`;
      label = L('n = 0..63 代入 13n − 42：青 &lt; 0（n ≤ 3），品红 &gt; 0（n ≥ 4），没有一格是 0；42/13 落在 3 与 4 之间', 'n = 0..63 in 13n − 42: cyan &lt; 0 (n ≤ 3), magenta &gt; 0 (n ≥ 4), no cell is 0; 42/13 lies between 3 and 4');
      list = '13·3 − 42 = −3 · 13·4 − 42 = 10 · 42 = 3 × 13 + 3';
    } else if (S.scene === 'tseitin' || S.scene === 'lifecycle') {
      const n = S.scene === 'tseitin' ? 6 : lifecycleAudit(S.nlen).n, size = 2 ** Math.min(n, 6), cur = S.scene === 'tseitin' ? S.bits : -1;
      if (S.scene === 'tseitin') cls = (w) => `${popc(w) % 2 === 0 ? 'cy on' : 'dm'}${w === cur ? ' sel' : ''}`;
      else cls = (w) => (w >= size ? 'dm off' : popc(w) % 2 ? 'mg on' : 'cy');
      label = S.scene === 'tseitin'
        ? L('64 个底层态 w = Σ bₖ2ᵏ：青 = 偶校验，恰 1 组见证；暗 = 奇校验，0 组；框 = 当前', 'the 64 base states w = Σ bₖ2ᵏ: cyan = even parity, exactly 1 witness; dim = odd, 0; frame = current')
        : L(`n = ${n} 的底层态${n > 6 ? `（前 64 个，共 ${2 ** n} 个）` : ''}：品红 = 奇态，各被一条满宽子句排除；青 = 偶态`, `base states for n = ${n}${n > 6 ? ` (first 64 of ${2 ** n})` : ''}: magenta = odd states, each excluded by one full-width clause; cyan = even states`);
      if (S.scene === 'tseitin') {
        const { bits, witness } = Mx.tsNow;
        const result = witness === null
          ? L('0 组见证', '0 witnesses')
          : `${L('唯一见证', 'unique witness')} X₁..X₄ = ${bitStr(witness, 4)}`;
        list = `w = ${bits} · b₀..b₅ = ${bitStr(bits, 6)} · ${result}`;
      } else list = `2ⁿ⁻¹ = ${lifecycleAudit(S.nlen).fullWidth}`;
    } else {
      const slotIdx = cellIndex(SLOTS[S.slot]);
      cls = (i) => { const c = Mx.ne.list[i]; return i === slotIdx ? 'vi on sel' : c.shell === 0 ? 'cy on' : 'mg'; };
      txt = (i) => String(Mx.ne.list[i].norm2);
      label = L('晶格 {−3, −1, 1, 3}³ 的 64 格（数字是 |x|²）：青 = 内核 S₀，品红 = 壳 S₁ ∪ S₂ ∪ S₃，紫框 = 插槽', 'the 64 cells of {−3, −1, 1, 3}³ (numbers are |x|²): cyan = core S₀, magenta = shell S₁ ∪ S₂ ∪ S₃, violet frame = the slot');
      list = `8 + 24 + 24 + 8 = 64 · ${L('ℐ₉ 落在格上', 'ℐ₉ on the grid')}: ${Mx.ne.inversionOnGrid}`;
    }
    badges.forEach((b, k) => { b.className = `b ${cls(k)}`; const t = txt(k); if (b.textContent !== t) b.textContent = t; });
    $('roGridLabel').innerHTML = label; $('roGrid').innerHTML = list;
  }
  function drawText(Mx) {
    const T = Mx.th, V = Mx.vo, Ts = Mx.ts, st = Mx.tsNow, N = Mx.ne, Li = Mx.li;
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'throat') { key = mn(T.phiOut[0]); ksub = ` · ‖Φ‖² = ${T.normOut} · KleinFlip ${T.flipOk ? '✓' : '✗'}`; }
    else if (S.scene === 'voucher') { key = V.root; ksub = ` · L = R = ${V.lhsAtRoot} · ${L('整数解', 'integer roots')} ${V.integerHits}`; }
    else if (S.scene === 'tseitin') { key = `${st.satisfied}/18`; ksub = ` · ${L('见证', 'witnesses')} ${st.witnessCount} · ${st.even ? L('偶', 'even') : L('奇', 'odd')}`; }
    else if (S.scene === 'nest') { key = `${N.counts[0]} + ${N.counts[1] + N.counts[2] + N.counts[3]}`; ksub = ` · ${N.counts.join(', ')}`; }
    else { key = `${Li.fullWidth} → ${Li.tseitin}`; ksub = ` · n = ${Li.n} · ${L('插槽', 'slots')} ${Li.slots}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    drawGrid(Mx);
    $('roThroat').innerHTML = `Φ(${UOUT}) = (${T.phiOut.map(mn).join(', ')}) · Φ(${UIN}) = (${T.phiIn.join(', ')}) · ‖Φ‖² = ${T.normOut}, ${T.normIn} · KleinFlip ${T.flipOk ? '✓' : '✗'} · −Φ(${UIN}) ${T.antiDiffers ? '≠' : '='} Φ(${UOUT}) · ${PIE} = (${T.octantIn.join(', ')}) · ${SIGW} = ${T.sigma.out}, ${T.sigma.in}, ${T.sigma.anti} · (2, 2, 0) ~ [1 : 1 : 0]`;
    $('roVoucher').innerHTML = `⟨0, 1⟩ → ⟨${V.fiveX2.join(', ')}⟩ → ⟨${V.lhs.join(', ')}⟩ − ⟨${V.rhs.join(', ')}⟩ = ⟨${mn(V.diff[0])}, ${V.diff[1]}⟩ · X = ${V.root} · L = R = ${V.lhsAtRoot} · 42 = ${V.quotient} × 13 + ${V.remainder} · 9·42 − 29·13 = ${V.bezout.difference} · 1/13 ↦ 9X − 29 ${V.inverseOk ? '✓' : '✗'}`;
    $('roTseitin').innerHTML = `b = ${bitStr(st.bits, 6)} · X = ${bitStr(st.aux, 4)} · ${st.satisfied}/18 ${L('满足', 'satisfied')}${st.violated ? `, ${st.violated} ${L('违反', 'violated')}` : ''} · ${st.even ? L('偶', 'even') : L('奇', 'odd')} · ${L('见证', 'witnesses')} ${st.witnessCount} · 1024 → ${Ts.chain.satisfying} · 32 ${L('满宽', 'full-width')} = EvenParity ${Ts.fullEqualsParity ? '✓' : '✗'} · ${L('宽 ≤ 5', 'width ≤ 5')}: ${Ts.narrowKillEven}/${Ts.narrowClauses} ${L('误杀偶态', 'kill an even state')}`;
    $('roNest').innerHTML = `${N.counts.join(' + ')} = ${N.cells} · w = ${N.w.map(mn).join(', ')} · ‖Φ‖² = 1: ${N.unitNorm}/64 · KleinFlip = Φ(ℐ₉(x)/3): ${N.kleinFlipOfInversion}/64 · ${L('ℐ₉ 在格上', 'ℐ₉ on the grid')}: ${N.inversionOnGrid} · ${L('卦限类', 'octant classes')} ${N.octantClasses} × 8`;
    $('roLife').innerHTML = `n = ${Li.n}: 2ⁿ⁻¹ = ${Li.fullWidth} · 4(n − 2) + 2 = ${Li.tseitin} · ${L('插槽', 'slots')} ${Li.slots} · ∃X: ${Li.satisfying}/${Li.assignments} ${Li.conservative ? '✓' : '✗'} · ${PXY} = (${Li.psiXY.map(mn).join(', ')}), ${PYX} = (${Li.psiYX.map(mn).join(', ')}) · ‖·‖² = ${Li.normXY} · ${PXY}A = (${Li.xyA.join(', ')}) · ${PYX}A = (${Li.yxA.map(mn).join(', ')}) · (2 + [X]) + (2 − [X]) = 4`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = S.lens === 'phys' ? '<span class="zh">“设 X”读法</span><span class="en">POSIT-X READING</span>' : '<span class="zh">精确算术透镜</span><span class="en">EXACT ARITHMETIC LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
    syncChoiceButtons();
    $('witnessBtn').disabled = st.witness === null;
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const T = throatAudit(), V = voucherAudit(), Ts = tseitinBaseAudit(), N = nestAudit(), L4 = lifecycleAudit(4), L5 = lifecycleAudit(5), L6 = lifecycleAudit(6), L10 = lifecycleAudit(10);
    const tab = (k) => L6.table.find((r) => r.n === k);
    const zh = {
      throat: `Φ(2, 3, 6) = (${T.phiOut.map(mn).join(', ')})，Φ((2, 3, 6)/49) = (${T.phiIn.join(', ')})，模方 ${T.normOut} 与 ${T.normIn}；KleinFlip ${T.flipOk ? '成立' : '不成立'}，对径点${T.antiDiffers ? '不同于' : '等于'} Φ(u_out)；三点卦限折叠${T.sameAddress ? '同址' : '不同址'}，σ = ${T.sigma.out}、${T.sigma.in}、${T.sigma.anti}；两种极点投影${T.chartOk ? '都回到 u_in 与 u_out' : '核对失败'}；Φ(u/|u|²) = KleinFlip(Φ(u)) 在 ${T.identity.checked} 个整点上 ${T.identity.ok} 个成立，喉帽判据 ${T.caps.ok}/${T.caps.checked}；(1, −1, 1) × (1, −1, −1) = (${T.qp2.meet.join(', ')})${T.qp2.onEquator && T.qp2.onBoth ? '，在赤道上且在两平面上' : ''}`,
      voucher: `⟨0, 1⟩ → ⟨${V.fiveX2.join(', ')}⟩ → ⟨${V.lhs.join(', ')}⟩，减去 ⟨${V.rhs.join(', ')}⟩ 得 ⟨${mn(V.diff[0])}, ${V.diff[1]}⟩，X = ${V.root}${V.notInteger ? '（不是整数）' : ''}，两边 ${V.lhsAtRoot}${V.sidesAgree ? '（相等）' : ''}；${V.scannedIntegers} 个整数中满足 13n = 42 的有 ${V.integerHits} 个；扩展欧几里得给出 ${V.bezout.s} × 42 + (${mn(V.bezout.t)}) × 13 = ${V.bezout.gcd}，9 × 42 − 29 × 13 = ${V.bezout.difference}，1/13 ↦ 9X − 29 ${V.inverseOk ? '两式都成立' : '核对失败'}`,
      tseitin: `n = 6 的 ${Ts.chain.clauses} 条子句（最宽 ${Ts.chain.maxWidth}）在 ${Ts.chain.assignments} 种赋值中有 ${Ts.chain.satisfying} 种满足，${Ts.chain.evenOne && Ts.chain.oddZero ? '每个偶态恰 1 组见证、奇态 0 组' : '见证核对失败'}；${Ts.fullWidthClauses} 条满宽子句${Ts.fullEqualsParity ? '与偶校验逐点相同' : '与偶校验不同'}；宽 ≤ 5 的 ${Ts.narrowClauses} 条非重言子句中 ${Ts.narrowKillEven} 条误杀偶态`,
      nest: `壳计数 ${N.counts.join('、')}，w = ${N.w.map(mn).join('、')}；${N.unitNorm}/64 个像模方为 1，内核 ${N.coreUpper} 格在 w &gt; 0、壳 ${N.shellLower} 格在 w &lt; 0；Φ(ℐ₉(x)/3) = KleinFlip(Φ(x/3)) 在 ${N.kleinFlipOfInversion}/64 格成立，ℐ₉ 落在格上的 ${N.inversionOnGrid} 格（S₀ 与 S₃）；卦限类 ${N.octantClasses} 个`,
      life: `子句数 2ⁿ⁻¹ 对 4(n − 2) + 2：n = 4 时 ${L4.fullWidth} 对 ${L4.tseitin}，n = 5 时 ${L5.fullWidth} 对 ${L5.tseitin}，n = 6 时 ${L6.fullWidth} 对 ${L6.tseitin}，n = 10 时 ${L10.fullWidth} 对 ${L10.tseitin}，n = 20 时 ${tab(20).fullWidth} 对 ${tab(20).tseitin}；首次更省在 n = ${L6.firstSaving}；n = 4、5、6、10 的链对全部赋值穷举${[L4, L5, L6, L10].every((r) => r.conservative) ? '，都保守' : '，核对失败'}；ψ_XY = (${L6.psiXY.join(', ')})，ψ_YX = (${L6.psiYX.map(mn).join(', ')})，模方 ${L6.normXY} 与 ${L6.normYX}，ψ_XY·A ${L6.xyPasses ? '= 5ψ_X' : '≠ 5ψ_X'}，ψ_YX·A = (${L6.yxA.map(mn).join(', ')})${L6.yxEnabled ? '' : '，不被 5 整除'}`
    };
    const en = {
      throat: `Φ(2, 3, 6) = (${T.phiOut.map(mn).join(', ')}) and Φ((2, 3, 6)/49) = (${T.phiIn.join(', ')}), squared norms ${T.normOut} and ${T.normIn}; KleinFlip ${T.flipOk ? 'holds' : 'fails'}, and the antipode ${T.antiDiffers ? 'differs from' : 'equals'} Φ(u_out); the octant fold sends the three points to ${T.sameAddress ? 'one address' : 'different addresses'}, σ = ${T.sigma.out}, ${T.sigma.in}, ${T.sigma.anti}; both pole projections ${T.chartOk ? 'return u_in and u_out' : 'fail the check'}; Φ(u/|u|²) = KleinFlip(Φ(u)) holds at ${T.identity.ok} of ${T.identity.checked} integer points and the cap criteria at ${T.caps.ok}/${T.caps.checked}; (1, −1, 1) × (1, −1, −1) = (${T.qp2.meet.join(', ')})${T.qp2.onEquator && T.qp2.onBoth ? ', on the equator and on both planes' : ''}`,
      voucher: `⟨0, 1⟩ → ⟨${V.fiveX2.join(', ')}⟩ → ⟨${V.lhs.join(', ')}⟩, minus ⟨${V.rhs.join(', ')}⟩ gives ⟨${mn(V.diff[0])}, ${V.diff[1]}⟩, X = ${V.root}${V.notInteger ? ' (not an integer)' : ''}, both sides ${V.lhsAtRoot}${V.sidesAgree ? ' (equal)' : ''}; ${V.integerHits} of ${V.scannedIntegers} integers satisfy 13n = 42; the extended Euclidean algorithm gives ${V.bezout.s} × 42 + (${mn(V.bezout.t)}) × 13 = ${V.bezout.gcd}, 9 × 42 − 29 × 13 = ${V.bezout.difference}, and 1/13 ↦ 9X − 29 ${V.inverseOk ? 'satisfies both identities' : 'fails the check'}`,
      tseitin: `for n = 6, ${Ts.chain.satisfying} of ${Ts.chain.assignments} assignments satisfy the ${Ts.chain.clauses} clauses (widest ${Ts.chain.maxWidth}), ${Ts.chain.evenOne && Ts.chain.oddZero ? 'with exactly 1 witness per even state and 0 per odd state' : 'and the witness check fails'}; the ${Ts.fullWidthClauses} full-width clauses ${Ts.fullEqualsParity ? 'agree with even parity at every state' : 'differ from even parity'}; ${Ts.narrowKillEven} of the ${Ts.narrowClauses} non-tautological clauses of width ≤ 5 kill an even state`,
      nest: `shell counts ${N.counts.join(', ')} with w = ${N.w.map(mn).join(', ')}; ${N.unitNorm}/64 images have squared norm 1, the ${N.coreUpper} core cells lie at w &gt; 0 and the ${N.shellLower} shell cells at w &lt; 0; Φ(ℐ₉(x)/3) = KleinFlip(Φ(x/3)) holds at ${N.kleinFlipOfInversion}/64 cells, and ℐ₉ lands on the grid at ${N.inversionOnGrid} cells (S₀ and S₃); ${N.octantClasses} octant classes`,
      life: `clause counts 2ⁿ⁻¹ against 4(n − 2) + 2: ${L4.fullWidth} against ${L4.tseitin} for n = 4, ${L5.fullWidth} against ${L5.tseitin} for n = 5, ${L6.fullWidth} against ${L6.tseitin} for n = 6, ${L10.fullWidth} against ${L10.tseitin} for n = 10, and ${tab(20).fullWidth} against ${tab(20).tseitin} for n = 20; the first saving is at n = ${L6.firstSaving}; the chains for n = 4, 5, 6, 10 are enumerated over all assignments${[L4, L5, L6, L10].every((r) => r.conservative) ? ' and all are conservative' : ' and the check fails'}; ψ_XY = (${L6.psiXY.join(', ')}) and ψ_YX = (${L6.psiYX.map(mn).join(', ')}), squared norms ${L6.normXY} and ${L6.normYX}, ψ_XY·A ${L6.xyPasses ? '= 5ψ_X' : '≠ 5ψ_X'}, ψ_YX·A = (${L6.yxA.map(mn).join(', ')})${L6.yxEnabled ? '' : ', not divisible by 5'}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.innerHTML = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    throat: () => ['凯莱折叠的腰坐标 w = (1 − r²)/(1 + r²)，横轴 log₇ r', 'The waist coordinate w = (1 − r²)/(1 + r²) of the Cayley fold against log₇ r'],
    voucher: () => ['整数代入的残差 13n − 42（柱）与 13X − 42（紫线）', 'Integer residuals 13n − 42 (bars) and 13X − 42 (violet line)'],
    tseitin: () => ['64 个底层态的见证数（消去 X 之后）', 'Witness counts of the 64 base states (after eliminating X)'],
    nest: () => ['四层壳的格数与腰坐标 w', 'Cells per shell and their waist coordinate w'],
    lifecycle: () => ['log₂ 子句数：品红 2ⁿ⁻¹，青 4(n − 2) + 2', 'log₂ of the clause counts: magenta 2ⁿ⁻¹, cyan 4(n − 2) + 2']
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [42, 12, 10, 22], sn = S.scene;
    $('plotTitle').innerHTML = L(...PLOTS[sn]());
    let meta = '';
    if (sn === 'throat') {
      const g = kit.plot(cv, { x: [-2, 2], y: [-1.1, 1.1], pad }), xs = Array.from({ length: 121 }, (_, k) => -2 + 4 * k / 120);
      g.axes({ xTicks: [[-2, '1/49'], [-1, '1/7'], [0, '1'], [1, '7'], [2, '49']], yTicks: [[-1, '−1'], [0, '0'], [1, '1']], xLabel: '' });
      g.hline(7 / 9, P.violet, { alpha: 0.8, dash: [4, 3] }); g.hline(-7 / 9, P.violet, { alpha: 0.8, dash: [4, 3] });
      g.vline(0, P.cyan, { alpha: 0.6 });
      g.line(xs.map((t) => { const r2 = Math.pow(49, t); return [t, (1 - r2) / (1 + r2)]; }), P.ink, { width: 1.8 });
      g.dot(-1, 24 / 25, P.cyan, 4.5); g.dot(1, -24 / 25, P.magenta, 4.5);
      meta = 'w(1/7) = 24/25 · w(7) = −24/25 · |w| &gt; 7/9';
    } else if (sn === 'voucher') {
      const g = kit.plot(cv, { x: [-0.6, 6.6], y: [-46, 40], pad });
      g.axes({ xTicks: [0, 1, 2, 3, 4, 5, 6], yTicks: [[-42, '−42'], [0, '0'], [36, '36']], xLabel: '' });
      for (let n = 0; n <= 6; n++) { const r = 13 * n - 42; g.rect(n - 0.28, 0, n + 0.28, r, r < 0 ? P.cyan : P.magenta, { alpha: 0.55 }); }
      g.line([[-0.5, 13 * -0.5 - 42], [6.5, 13 * 6.5 - 42]], P.violet, { width: 1.4 });
      g.dot(42 / 13, 0, P.violet, 4.5);
      meta = 'X = 42/13 ≈ 3.23 · 42 = 3 × 13 + 3';
    } else if (sn === 'tseitin') {
      const W = Mx.ts.chain.witnesses, g = kit.plot(cv, { x: [-1, 64], y: [0, 1.35], pad });
      g.axes({ xTicks: [0, 16, 32, 48, 63], yTicks: [[0, '0'], [1, '1']], xLabel: '' });
      for (let w = 0; w < 64; w++) if (W[w]) g.rect(w - 0.36, 0, w + 0.36, W[w], P.cyan, { alpha: 0.6 });
      g.vline(S.bits, P.amber, { alpha: 0.9, width: 1.5 });
      meta = `Σ = ${W.reduce((a, b) => a + b, 0)} · w = ${S.bits}`;
    } else if (sn === 'nest') {
      const N = Mx.ne, g = kit.plot(cv, { x: [-0.6, 3.6], y: [0, 28], pad });
      g.axes({ xTicks: [[0, 'S₀ · 1/2'], [1, 'S₁ · −1/10'], [2, 'S₂ · −5/14'], [3, 'S₃ · −1/2']], yTicks: [0, 8, 24], xLabel: '' });
      N.counts.forEach((c, k) => g.rect(k - 0.3, 0, k + 0.3, c, k === 0 ? P.cyan : P.magenta, { alpha: 0.6 }));
      meta = '8 + 24 + 24 + 8 = 64';
    } else {
      const Li = Mx.li, g = kit.plot(cv, { x: [2, 20], y: [0, 20], pad });
      g.axes({ xTicks: [2, 5, 6, 10, 20], yTicks: [[0, '1'], [5, '32'], [10, '1024'], [19, '2¹⁹']], xLabel: '' });
      g.line(Li.table.map((r) => [r.n, r.n - 1]), P.magenta, { width: 2 });
      g.line(Li.table.map((r) => [r.n, Math.log2(r.tseitin)]), P.cyan, { width: 2 });
      g.vline(Li.n, P.ink, { alpha: 0.7, dash: [4, 3] });
      g.dot(Li.n, Li.n - 1, P.magenta, 4); g.dot(Li.n, Math.log2(Li.tseitin), P.cyan, 4);
      meta = `n = ${Li.n}: ${Li.fullWidth} vs ${Li.tseitin} · ${L('n ≥ 5 起更省', 'cheaper from n = 5')}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const tauText = (t) => `λ ${fmtProg(t)} <small>/ 1</small>`;
  const fLam = kit.field($('lamField'), { fmt: fmtProg, onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const paint = kit.painter(() => {
    P = TRV.palette;
    const Mx = model(); LASTMX = Mx;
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
    press('#tmodeChips [data-tmode]', 'tmode', S.tmode);
    press('#vmodeChips [data-vmode]', 'vmode', S.vmode);
    press('#slotChips [data-slot]', 'slot', S.slot);
    press('#nlenChips [data-nlen]', 'nlen', S.nlen);
    document.querySelectorAll('#bitChips [data-bit]').forEach((b) => { const p = String(((S.bits >> +b.dataset.bit) & 1) === 1); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); });
    document.querySelectorAll('#auxChips [data-aux]').forEach((b) => { const p = String(((S.aux >> (+b.dataset.aux - 1)) & 1) === 1); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); });
  }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'throat'; showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'alg'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  const setTmode = (v) => { S.tmode = TMODE_KEYS.includes(v) ? v : 'fold'; };
  const setVmode = (v) => { S.vmode = VMODE_KEYS.includes(v) ? v : 'collapse'; };
  const setSlot = (v) => { S.slot = SLOT_KEYS.includes(v) ? v : 's3'; };
  const setNlen = (v) => { S.nlen = NLEN_KEYS.includes(String(v)) ? String(v) : '6'; };
  const toMask = (v, width) => (Array.isArray(v) ? v.reduce((m, b, k) => m | ((b ? 1 : 0) << k), 0) : (Number(v) | 0)) & ((1 << width) - 1);
  const setBits = (v) => { S.bits = toMask(v, 6); };
  const setAux = (v) => { S.aux = toMask(v, 4); };
  function setWitness() {
    const { witness } = tseitinState(S.bits, S.aux);
    if (witness === null) return false;
    S.aux = witness;
    return true;
  }
  const pick = (fn) => (v) => { stopBootPlay(); cards.mark(null); fn(v); paint(); };
  /** After a pointer click on a toggle, refresh the solids and hand the focus to the stage (as kit.chips does). */
  function releaseClick(ev) {
    (TRV.solids || []).forEach((s) => s.refresh());
    if (!ev || !(ev.detail > 0)) return;
    if (!stageEl.hasAttribute('tabindex')) stageEl.setAttribute('tabindex', '-1');
    stageEl.focus({ preventScroll: true });
  }
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  kit.chips($('tmodeChips'), 'tmode', pick(setTmode));
  kit.chips($('vmodeChips'), 'vmode', pick(setVmode));
  kit.chips($('slotChips'), 'slot', pick(setSlot));
  kit.chips($('nlenChips'), 'nlen', (v) => { stopBootPlay(); cards.mark(null); setNlen(v); FITTED = null; paint(); });
  $('bitChips').addEventListener('click', (ev) => { const b = ev.target.closest('[data-bit]'); if (!b) return; ev.stopPropagation(); stopBootPlay(); cards.mark(null); S.bits ^= 1 << +b.dataset.bit; paint(); releaseClick(ev); });
  $('auxChips').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-aux], [data-witness]'); if (!b || b.disabled) return;
    ev.stopPropagation(); stopBootPlay(); cards.mark(null);
    if (b.dataset.witness) setWitness(); else S.aux ^= 1 << (+b.dataset.aux - 1);
    paint(); releaseClick(ev);
  });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'alg' ? 'phys' : 'alg'); });
  kit.keys({ l: () => setLens(S.lens === 'alg' ? 'phys' : 'alg') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'klein-throat-inversion-236': { scene: 'throat', tmode: 'fold', play: true, still: 'end' },
    'generic-voucher-42-over-13': { scene: 'voucher', vmode: 'collapse', play: true, still: 'end' },
    'tseitin-bridge-elimination': { scene: 'tseitin', bits: 45, aux: chainValues(6, 45), play: true, still: 'end' },
    'inner-2cubed-to-outer-4cubed': { scene: 'nest', slot: 's3', play: true, still: 'end' },
    'dismantle-bridge-conservative': { scene: 'lifecycle', nlen: '6', play: true, still: 'end' }
  };
  const FIRST = 'klein-throat-inversion-236';
  const NOTES = {
    'klein-throat-inversion-236': ['§38.30.1 的模型表示（MODEL）。球是 S³ 里由 e<span class="ix">w</span>（竖直）、n̂ = (2, 3, 6)/7（向右）与 m̂ = (3, −6, 2)/7 张成的大球切片：后半个碗是实心的，前半是玻璃。青色腰带是 w = 0，上下两枚紫色喉帽是 w &gt; 7/9 与 w &lt; −7/9，恰是 |u|² &lt; 1/8 与 |u|² &gt; 8。λ 让两个图卡点沿各自来自底部 t∞ 的射线落上球面：青色的 u<span class="ix">in</span> = (2, 3, 6)/49 从腰面上距球心 1/7 处升到顶上的 (24/25, 2/25, 3/25, 6/25)；品红的 u<span class="ix">out</span> = (2, 3, 6) 从 7 倍远处（品红箭头指向舞台外）沿射线回来，落到底部的 (−24/25, 2/25, 3/25, 6/25)。两点模方都恰为 1，只差 w 的符号。右上角可切到 KleinFlip 与对径映射的对照、正卦限折叠 Π<span class="ix">ℰ</span>，以及 ℚℙ² 里两条平行线交于射影赤道。', 'A MODEL representation of §38.30.1. The ball is the great two-sphere slice of S³ spanned by e<span class="ix">w</span> (vertical), n̂ = (2, 3, 6)/7 (to the right) and m̂ = (3, −6, 2)/7: the back half is a solid bowl and the front half glass. The cyan belt is w = 0, and the two violet caps are w &gt; 7/9 and w &lt; −7/9, which are exactly |u|² &lt; 1/8 and |u|² &gt; 8. λ carries both chart points along their rays from t∞ at the bottom onto the sphere: the cyan u<span class="ix">in</span> = (2, 3, 6)/49 rises from 1/7 off centre on the waist plane to (24/25, 2/25, 3/25, 6/25) near the top; the magenta u<span class="ix">out</span> = (2, 3, 6) comes back along its ray from seven units out (the magenta arrow points off the stage) and lands at (−24/25, 2/25, 3/25, 6/25) near the bottom. Both have squared norm exactly 1 and differ only in the sign of w. Top right, switch to KleinFlip against the antipodal map, to the octant fold Π<span class="ix">ℰ</span>, or to two parallel lines meeting on the projective equator of ℚℙ².'],
    'generic-voucher-42-over-13': ['§38.30.2 的模型表示（MODEL）。暗色长台是数轴，刻度是 n = 0..6。后排七根品红柱是整数残差 |13n − 42| = 42、29、16、3、10、23、36：没有一根是 0，因为 42 = 3 × 13 + 3。前面两条管是方程两边：青色 15X + 6 与品红 2X + 48。紫色带是开口插槽 X = ⟨0, 1⟩：λ = 0 时它铺满整条直线（一般点的闭包是整条线），λ 让它收束，到 λ = 1 停在 X = 42/13，两管在 708/13 相交。右上角可切到逐个代入整数，或贝祖两塔 9 × 42 = 378 与 29 × 13 = 377，差 1 给出 1/13 ↦ 9X − 29。', 'A MODEL representation of §38.30.2. The dim bench is the number line with ticks n = 0..6. The seven magenta pillars at the back are the integer residuals |13n − 42| = 42, 29, 16, 3, 10, 23, 36: none is 0, because 42 = 3 × 13 + 3. The two tubes in front are the two sides of the equation: cyan 15X + 6 and magenta 2X + 48. The violet band is the open slot X = ⟨0, 1⟩: at λ = 0 it covers the whole line (the closure of the generic point is the whole line), and λ makes it contract until at λ = 1 it stops at X = 42/13, where the tubes meet at 708/13. Top right, switch to substituting the integers one by one, or to the Bézout towers 9 × 42 = 378 and 29 × 13 = 377, whose difference 1 gives 1/13 ↦ 9X − 29.'],
    'tseitin-bridge-elimination': ['§38.30.3 的模型表示（MODEL）。前排六个方块是底层位 b₀..b₅（青 = 1，暗 = 0），上方四个紫色方块是辅助位 X₁..X₄（实心 = 1，线框 = 0），墨色导线连成链 X₁ ↔ b₀ ⊕ b₁、Xₖ ↔ Xₖ₋₁ ⊕ bₖ，虚线是末端 X₄ ↔ b₅。每个异或门上方有 4 块子句，末端 2 块，共 18 块：青色满足，品红违反。后面的 4 × 4 × 4 方阵是全部 64 个底层态，青色大块是偶态，琥珀圈是当前态。在右上角拨动 b 和 X，观察子句块变色。底层态为偶态时，点“见证”可将 X 设为唯一见证。λ 拉下右边的紫色杆 ∃X：辅助层淡去，每个偶态上留下一颗紫色见证珠，奇态没有。', 'A MODEL representation of §38.30.3. The six blocks in front are the base bits b₀..b₅ (cyan = 1, dim = 0); the four violet blocks above are the auxiliaries X₁..X₄ (solid = 1, wire frame = 0), wired by ink lines into the chain X₁ ↔ b₀ ⊕ b₁, Xₖ ↔ Xₖ₋₁ ⊕ bₖ, with the dashed end X₄ ↔ b₅. Above each XOR gate sit 4 clause tiles and 2 at the end, 18 in all: cyan when satisfied, magenta when violated. The 4 × 4 × 4 block behind holds all 64 base states, with the even states as large cyan cubes and the current state in the amber ring. Toggle b and X at the top right and watch the tiles change colour. For an even base state, Witness sets X to the unique witness. λ pulls down the violet lever ∃X on the right: the auxiliary layer fades, and every even state keeps one violet witness bead while the odd states keep none.'],
    'inner-2cubed-to-outer-4cubed': ['§38.30.1 的模型表示（MODEL）。λ = 0 时是平直晶格 {−3, −1, 1, 3}³（缩小 3 倍）：8 个青色内核格在青色腰球 |x| = 3 里面，56 个品红壳格在外面，局部看像一颗“球外之球”。λ 把每格送到 Φ(x/3)，画在 S³ 的两张半球卡上：左球是 w &gt; 0，右球是 w &lt; 0。8 个内核格全落在左球（w = 1/2），56 个壳格全落在右球（w = −1/10、−5/14、−1/2），两球的边界是同一张腰面，青色虚线标出粘合。紫色方块是插槽 x，紫色圈是它的 KleinFlip 镜像：x = (3, 3, 3) 时镜像正是内核格 (1, 1, 1)；x = (1, 1, 3) 或 (1, 3, 3) 时镜像 ℐ₉(x)/3 不在格上。', 'A MODEL representation of §38.30.1. At λ = 0 this is the flat lattice {−3, −1, 1, 3}³ (scaled by 1/3): the 8 cyan core cells sit inside the cyan waist sphere |x| = 3 and the 56 magenta shell cells outside, which locally looks like a sphere outside the sphere. λ sends each cell to Φ(x/3), drawn on the two hemisphere charts of S³: the left ball is w &gt; 0 and the right ball w &lt; 0. All 8 core cells land in the left ball (w = 1/2) and all 56 shell cells in the right ball (w = −1/10, −5/14, −1/2); the boundaries of the two balls are the same waist, and the dashed cyan lines mark the gluing. The violet block is the slot x and the violet ring its KleinFlip image: for x = (3, 3, 3) the image is exactly the core cell (1, 1, 1); for x = (1, 1, 3) or (1, 3, 3) the image ℐ₉(x)/3 is off the grid.'],
    'dismantle-bridge-conservative': ['§38.30.3 的模型表示（MODEL）。左岸是 n 个底层位，右岸是结论 EvenParity。λ 走四段：0..1/4 在河中筑起 2ⁿ⁻¹ 条满宽子句的品红墙（n = 6 时 32 块），这是不设 X 的二元僵局；1/4..1/2 在墙前设出 n − 2 个紫色插槽；1/2..3/4 铺上 4(n − 2) + 2 块青色桥（n = 6 时 18 块），青色箭头 ψ<span class="ix">XY</span> 穿过紫色门 A 得 5ψ<span class="ix">X</span>，品红箭头 ψ<span class="ix">YX</span> 在门前被拦（ψ<span class="ix">YX</span>A = (5, −6, 0, −8) 不能被 5 整除），墙被绕过而淡去；3/4..1 拆桥：插槽与桥沉下淡去，右岸的结论原样留下。右上角换 n：n = 4 时墙比桥便宜（8 &lt; 10），n = 5 起桥更省，n = 10 时 512 对 34。', 'A MODEL representation of §38.30.3. The left bank holds the n base bits and the right bank the conclusion EvenParity. λ runs four phases: from 0 to 1/4 a magenta wall of 2ⁿ⁻¹ full-width clauses rises in the river (32 blocks for n = 6), the binary impasse without X; from 1/4 to 1/2 n − 2 violet slots are posited in front of the wall; from 1/2 to 3/4 4(n − 2) + 2 cyan bridge tiles are laid (18 for n = 6), the cyan arrow ψ<span class="ix">XY</span> passes the violet gate A to give 5ψ<span class="ix">X</span>, the magenta arrow ψ<span class="ix">YX</span> is stopped at the gate (ψ<span class="ix">YX</span>A = (5, −6, 0, −8) is not divisible by 5), and the bypassed wall fades; from 3/4 to 1 the bridge comes down: slots and tiles sink and fade, and the conclusion on the right bank stays as it was. Top right, change n: for n = 4 the wall is cheaper than the bridge (8 &lt; 10), from n = 5 on the bridge is cheaper, and for n = 10 it is 512 against 34.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'klein-throat-inversion-236': ['MODEL：终态 λ = 1 时，青色的喉道点与品红的远点落在同一颗球上，w 分别是 24/25 与 −24/25，只差一次穿腰反射。', 'MODEL: at λ = 1 the cyan throat point and the magenta far point lie on one sphere with w = 24/25 and w = −24/25, one waist reflection apart.'],
    'generic-voucher-42-over-13': ['MODEL：终态 λ = 1 时，紫色插槽收束到 X = 42/13，青色 15X + 6 与品红 2X + 48 在 708/13 相交，七根品红整数残差柱都不为 0。', 'MODEL: at λ = 1 the violet slot has collapsed to X = 42/13, where the cyan 15X + 6 and the magenta 2X + 48 meet at 708/13, and none of the seven magenta integer residual pillars is 0.'],
    'tseitin-bridge-elimination': ['MODEL：终态 λ = 1 时，紫色辅助层已消去，64 个底层态里 32 个青色偶态各留 1 颗紫色见证珠，奇态没有。', 'MODEL: at λ = 1 the violet auxiliary layer is eliminated, and the 32 cyan even states among the 64 base states each keep one violet witness bead while the odd states keep none.'],
    'inner-2cubed-to-outer-4cubed': ['MODEL：终态 λ = 1 时，8 个青色内核格在左边的上半球，56 个品红壳格在右边的下半球，两球沿腰面粘成一个紧致体。', 'MODEL: at λ = 1 the 8 cyan core cells lie in the upper hemisphere on the left and the 56 magenta shell cells in the lower hemisphere on the right, the two glued along the waist into one compact body.'],
    'dismantle-bridge-conservative': ['MODEL：终态 λ = 1 时，n = 6 的紫色插槽与青色桥已拆除，品红的 32 条子句墙被绕过，右岸的偶校验结论原样保留。', 'MODEL: at λ = 1 for n = 6 the violet slots and the cyan bridge are dismantled, the magenta wall of 32 clauses has been bypassed, and the even-parity conclusion on the right bank is intact.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.tmode != null) setTmode(p.tmode);
    if (p.vmode != null) setVmode(p.vmode);
    if (p.bits != null) setBits(p.bits);
    if (p.aux != null) setAux(p.aux);
    if (p.slot != null) setSlot(p.slot);
    if (p.nlen != null) setNlen(p.nlen);
    FITTED = null;
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.30）：换场景，选折叠模式、凭证模式、底层位与辅助位、插槽所在的壳与链长 n，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (§38.30): switch the scene, choose the fold mode, the voucher mode, the base and auxiliary bits, the shell of the slot and the chain length n, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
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
    tmode: S.tmode, vmode: S.vmode, bits: S.bits, aux: S.aux, bitsArray: Array.from({ length: 6 }, (_, k) => (S.bits >> k) & 1), auxArray: Array.from({ length: 4 }, (_, k) => (S.aux >> k) & 1),
    slot: S.slot, nlen: Number(S.nlen)
  });
  const readouts = () => Object.fromEntries(['roKey', 'roThroat', 'roVoucher', 'roTseitin', 'roNest', 'roLife', 'roGrid'].map((id) => [id, $(id).textContent]));
  const readState = () => clone(Object.assign(stateNow(), {
    throat: throatAudit(), voucher: voucherAudit(), tseitin: Object.assign({}, tseitinBaseAudit(), { now: tseitinState(S.bits, S.aux) }), nest: Object.assign({}, nestAudit(), { list: undefined, slot: slotAudit(S.slot) }), lifecycle: lifecycleAudit(S.nlen),
    readouts: readouts(), camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME
  }));
  /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
  function setState(o) {
    o = o || {};
    leave();
    if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
    if (o.lens != null) setLens(o.lens, true);
    if (o.tmode != null) setTmode(o.tmode);
    if (o.vmode != null) setVmode(o.vmode);
    if (o.bits != null) setBits(o.bits);
    if (o.aux != null) setAux(o.aux);
    if (o.slot != null) setSlot(o.slot);
    if (o.nlen != null) setNlen(o.nlen);
    FITTED = null;
    if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
    paint.now();
    return readState();
  }
  const API = Object.freeze({
    get state() { return readState(); },
    getState() { return readState(); },
    setState,
    /** The five card ids, in order. */
    presets: Object.freeze(Object.keys(PRESETS)),
    /** Pick a card (as a click on it would) and settle at its still frame; returns the state. */
    applyPreset(id, o) { if (!PRESETS[id]) throw new Error(`unknown preset ${id}`); cards.pick(id); clock.pause(); if (!o || o.still !== false) clock.set(clock.max); paint.now(); return readState(); },
    /** Toggle one base bit b_k (k = 0..5) or one auxiliary X_j (j = 1..4). */
    toggleBit(k) { leave(); S.bits ^= 1 << (k | 0); paint.now(); return readState(); },
    toggleAux(j) { leave(); S.aux ^= 1 << ((j | 0) - 1); paint.now(); return readState(); },
    /** Set X to the unique witness for an even base state. Odd states have zero witnesses. */
    witness() {
      if (setWitness()) { leave(); paint.now(); }
      return readState();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** Φ(2, 3, 6), Φ((2, 3, 6)/49), KleinFlip, the antipode, the octant fold, the pole charts and ℚℙ² (exact). */
    throatAudit: () => clone(throatAudit()),
    /** The voucher pairs, X = 42/13, the integer scan and Bézout (exact). */
    voucherAudit: () => clone(voucherAudit()),
    /** The n = 6 chain: exhaustive witnesses, the full-width CNF, the width ≤ 5 clauses, and the current assignment. */
    tseitinAudit: (bits = S.bits, aux = S.aux) => clone(Object.assign({}, tseitinBaseAudit(), { now: tseitinState(toMask(bits, 6), toMask(aux, 4)) })),
    /** The lattice {−3, −1, 1, 3}³: shell counts, Φ(x/3), KleinFlip of the inversion, and a slot. */
    nestAudit: (slot = S.slot) => clone(Object.assign({}, nestAudit(), { slot: slotAudit(SLOT_KEYS.includes(slot) ? slot : 's3') })),
    /** The life cycle for n ∈ {4, 5, 6, 10}: clause counts, exhaustive conservativity and the quaternion words. */
    lifecycleAudit: (n = S.nlen) => clone(lifecycleAudit(n)),
    /** The text of the live readouts. */
    readouts
  });
  window.__VIZ_API__ = API;
  window.__POSIT_X_LAB__ = API;
  window.TRV_THUMB = () => { cards.pick(FIRST); clock.pause(); clock.set(1); sc.view([VIEWS.throat[0], VIEWS.throat[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial(FIRST));
  booting = false;
  paint();
})();
