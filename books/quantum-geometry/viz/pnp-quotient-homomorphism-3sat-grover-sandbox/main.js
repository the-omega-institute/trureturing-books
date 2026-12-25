/* OMEGA//PNP-UNIFIED · P vs NP in the Klein64 quotient spacetime (§38.29, MODEL)
   One rail λ ∈ [0, 1] and one or two choices per scene drive five scenes drawn as lit solids (kit.solid), all of them a
   MODEL representation of §38.29, not a derivation of P ≠ NP:
     quotient  the 64 words of Klein64, Morton indices w = Σ(2gₖ + pₖ)4ᵏ of |G⟩⟨P| relabelled to q̃ₖ = 2(gₖ ⊕ pₖ) + pₖ =
               2Qₖ + Rₖ (Q = G ⊕ P, R = P): the 4 × 4 × 4 lattice of the relabelled digits
               folds by 2 (the time quotient Q erased), the 8 words with Q = 0 stay and 56 become ghosts; verification with
               the witness takes 3 digit steps while reconstruction from R alone tries the 8 words of the fibre in order of
               Q; or the 8 × 8 matrix units |G⟩⟨P| (P = R, G = Q ⊕ R) under dephasing η = λ.
     detperm   det and perm of integer matrices over the same n! permutation paths: B(t) = (1 − t)I + tB keeps
               det(AB(t)) = det A · det B(t) while perm splits (130 against 70 for the text's matrices); row elimination
               with exact rational multipliers keeps det and moves perm; the Leibniz sum term by term. Editable A, B.
     sat       the planted 32-clause instance over yᵢ(w) = ((w ⊕ 21) ≫ i) & 1 on the 8 × 8 board of the 64 assignments
               (column height = violated clauses): 42 alone at 32/32, 21 at 30/32 with six neighbours at 29/32, the
               diagonal words 9k at 28 (weak local maxima); steepest one-bit ascent, the moat probe and the basins.
     grover    N = 64 or 4096: a classical sequential scan against Grover's rotation by 2θ (sin θ = 1/√N) under a common
               query budget, the integer recurrence step by step with oracle and diffusion half steps, the two-ended
               postselection lock (Pr = 1/N) and tree routing with the address given (log₂N steps).
     phase     the clause density α with the lanes of 2-SAT, Horn-SAT, XOR-SAT and 3-SAT, the proven thresholds 1 and
               0.918, the cavity prediction 4.267 inside the OPEN band [3.52, 4.4898], the Klein64 instances (three XOR
               equations at α = 1/2, Φ₃₂ at α = 16/3), the #P permanent; or the terraces from decision to counting.
   Discrete counts, masks, integer matrices, clause scores and the Grover recurrence are computed exactly on the page
   (JavaScript integers; rationals and large integers as BigInt, NUM); the continuous λ transitions, trigonometric dial
   angles and stage projections are IEEE-754 floating point and shown rounded (MODEL ≈). Colours come from TRV.palette at
   every frame: cyan, magenta, their mix with violet, violet, ink and dim on the stage; red only for OPEN; amber only for
   the current choice, the rail and the handle. Read-only probe: window.__VIZ_API__. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const O3 = [0, 0, 0];
  const SCENES = ['quotient', 'detperm', 'sat', 'grover', 'phase'];
  const VIEWS = { quotient: [-0.5, 0.46], detperm: [-0.3, 0.58], sat: [-0.48, 0.64], grover: [-0.4, 0.42], phase: [-0.44, 0.52] };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const QT = '<span class="qt">q</span>';
  const sub = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUBS[+c] : c)).join('');
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const popc = (n) => { let c = 0; for (let m = n; m; m >>= 1) c += m & 1; return c; };
  const bin = (n, k) => n.toString(2).padStart(k, '0');
  const setStr = (a) => `{${a.join(', ')}}`;
  const W64 = Array.from({ length: 64 }, (_, w) => w);
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));
  const MAXS = BigInt(Number.MAX_SAFE_INTEGER);
  /** A BigInt as a Number when it is a safe integer, else its decimal string. */
  const safe = (b) => (typeof b === 'bigint' ? (b <= MAXS && b >= -MAXS ? Number(b) : b.toString()) : b);
  /** An integer-valued float as the integer, else ≈ with d decimals. */
  const fnum = (x, d = 2) => (Math.abs(x - Math.round(x)) < 1e-7 ? mn(String(Math.round(x))) : `≈ ${fix(x, d)}`);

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
  /** n/d (BigInt) as a decimal string with k digits, rounded half up. */
  function bdec(n, d, k = 6) {
    const neg = (n < 0n) !== (d < 0n); if (n < 0n) n = -n; if (d < 0n) d = -d;
    const s = 10n ** BigInt(k), v = (2n * n * s + d) / (2n * d), fp = (v % s).toString().padStart(k, '0');
    return `${neg && v ? '−' : ''}${v / s}.${fp}`;
  }
  const bnum = (n, d) => Number((n * 10n ** 15n) / d) / 1e15;
  const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  /** A rational as '= k' when it is an integer, else '≈ 0.xxxxxx' (6 decimals, rounded) or '≈ m.mm × 10⁻ᵉ' below 10⁻³. */
  function qshow(q) {
    if (q.d === 1n) return `= ${mn(String(q.n))}`;
    if (q.n * 1000n >= q.d) return `≈ ${bdec(q.n, q.d, 6)}`;
    const v = Number(q.n) / Number(q.d), e = Math.floor(Math.log10(v)), m = v / 10 ** e;
    return `≈ ${m.toFixed(2)} × 10${String(e).split('').map((c) => SUP[c]).join('')}`;
  }

  /* ---------- 1. the quotient q̃ = 2Q + R ----------
     A word w is the Morton index W₄(G, P) = Σₖ (2gₖ + pₖ)4ᵏ (k = 0, 1, 2) of the matrix unit |G⟩⟨P|: gₖ is bit 2k + 1
     and pₖ bit 2k. The CNOT relabelling of §38.27 gives the digit q̃ₖ = 2(gₖ ⊕ pₖ) + pₖ = 2Qₖ + Rₖ, so the quotient
     is Q = G ⊕ P, the remainder R = P, and the diagonal G = P is exactly Q = 0. */
  const QVIEW_KEYS = ['fold', 'pinch'], QWORD_KEYS = ['42', '21', '63'];
  const bits3 = (w, off) => { let x = 0; for (let k = 0; k < 3; k++) x |= ((w >> (2 * k + off)) & 1) << k; return x; };
  const gOf = (w) => bits3(w, 1), rOf = (w) => bits3(w, 0), qOf = (w) => gOf(w) ^ rOf(w);
  /** The Morton digits 2gₖ + pₖ (k = 0, 1, 2) and the relabelled digits q̃ₖ = 2Qₖ + Rₖ. */
  const digitsOf = (w) => [0, 1, 2].map((k) => (w >> (2 * k)) & 3);
  const qtOf = (w) => { const q = qOf(w), r = rOf(w); return [0, 1, 2].map((k) => 2 * ((q >> k) & 1) + ((r >> k) & 1)); };
  /** The word with quotient q and remainder r: G = q ⊕ r, P = r. */
  const wordOf = (q, r) => { const g = q ^ r; let w = 0; for (let k = 0; k < 3; k++) w |= ((((g >> k) & 1) << 1) | ((r >> k) & 1)) << (2 * k); return w; };
  const quad = (w) => `${digitsOf(w).slice().reverse().join('')}₄`;
  const FIBRES = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, q) => wordOf(q, r)));
  const quotCache = new Map();
  function quotientAudit(wordIn) {
    const word = QWORD_KEYS.includes(String(wordIn)) ? Number(wordIn) : 42, key = String(word);
    if (quotCache.has(key)) return quotCache.get(key);
    let identity = true;
    const cells = new Set();
    for (const w of W64) {
      const d = digitsOf(w), t = qtOf(w), g = gOf(w), q = qOf(w), r = rOf(w);
      for (let k = 0; k < 3; k++) {
        const gk = (g >> k) & 1, pk = (r >> k) & 1;
        if (d[k] !== 2 * gk + pk || t[k] !== 2 * (gk ^ pk) + pk || ((q >> k) & 1) !== (t[k] >> 1) || pk !== (t[k] & 1)) identity = false;
      }
      if (wordOf(q, r) !== w) identity = false;
      cells.add(((q ^ r) << 3) | r);
    }
    const kept = W64.filter((w) => qOf(w) === 0);
    const fibresOk = FIBRES.every((f, r) => f.length === 8 && JSON.stringify(f) === JSON.stringify(W64.filter((w) => rOf(w) === r).sort((a, b) => qOf(a) - qOf(b))));
    const dg = Q(1, 8);
    let diag = Q0, off = Q0;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const m2 = qmul(dg, dg); if (i === j) diag = qadd(diag, m2); else off = qadd(off, m2); }
    const succ = (eta) => qasc(qsub(Q1, qmul(Q(7, 8), eta)));
    const q = qOf(word), r = rOf(word), fibre = FIBRES[r], idx = fibre.indexOf(word);
    const out = {
      word, quad: quad(word), digits: digitsOf(word), qtilde: qtOf(word), Q: q, R: r, Qbits: bin(q, 3), Rbits: bin(r, 3), G: q ^ r, P: r, unit: `|${q ^ r}⟩⟨${r}|`,
      kept, keptCount: kept.length, erased: 64 - kept.length, fibre, fibreIndex: idx, fibresOfEight: fibresOk,
      identity, bijective: cells.size === 64,
      verifySteps: 3, tries: idx + 1, worstTries: fibre.length, checksIfSearch: 3 * (idx + 1),
      ladder: [3, 6, 12].map((n) => ({ n, verify: n, candidates: 2 ** n })),
      pinch: { kept: qasc(diag), discarded: qasc(off), sum: qasc(qadd(diag, off)), sumIsOne: qeq(qadd(diag, off), Q1), success: { eta1: succ(Q1), etaHalf: succ(Q(1, 2)), eta0: succ(Q0) } }
    };
    quotCache.set(key, out);
    return out;
  }

  /* ---------- 2. determinant against permanent ---------- */
  const DMODE_KEYS = ['product', 'elim', 'leibniz'], DSIZE_KEYS = ['2', '3'];
  const MAT0 = { 2: { A: [[1, 2], [3, 4]], B: [[2, 1], [1, 3]] }, 3: { A: [[1, 2, 0], [3, 4, 1], [0, 1, 2]], B: [[2, 1, 0], [1, 3, 1], [0, 1, 1]] } };
  const MATS = { 2: clone(MAT0[2]), 3: clone(MAT0[3]) };
  const permsCache = {};
  /** The permutations of 0..n − 1 in lexicographic order with their signs. */
  function perms(n) {
    if (permsCache[n]) return permsCache[n];
    const out = [];
    const rec = (pre, rest) => { if (!rest.length) { out.push(pre); return; } rest.forEach((x, i) => rec(pre.concat([x]), rest.slice(0, i).concat(rest.slice(i + 1)))); };
    rec([], [...Array(n).keys()]);
    const sign = (p) => { let s = 1; for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (p[i] > p[j]) s = -s; return s; };
    permsCache[n] = out.map((p) => ({ p, s: sign(p) }));
    return permsCache[n];
  }
  const bigM = (M) => M.map((r) => r.map((x) => BigInt(x)));
  const matMul = (A, B) => A.map((r, i) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
  function leibniz(M) {
    const ps = perms(M.length), B = bigM(M);
    const prods = ps.map(({ p }) => p.reduce((acc, j, i) => acc * B[i][j], 1n));
    const detTerms = prods.map((x, k) => (ps[k].s > 0 ? x : -x));
    return { prods, detTerms, det: detTerms.reduce((a, b) => a + b, 0n), perm: prods.reduce((a, b) => a + b, 0n) };
  }
  /** Fraction-free (Bareiss) elimination: the determinant with integer arithmetic only. */
  function bareiss(M) {
    const n = M.length, A = bigM(M);
    let sign = 1n, prev = 1n;
    for (let k = 0; k < n - 1; k++) {
      if (A[k][k] === 0n) {
        let p = k + 1; while (p < n && A[p][k] === 0n) p++;
        if (p === n) return 0n;
        [A[k], A[p]] = [A[p], A[k]]; sign = -sign;
      }
      for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++) A[i][j] = (A[i][j] * A[k][k] - A[i][k] * A[k][j]) / prev;
      prev = A[k][k];
    }
    return sign * A[n - 1][n - 1];
  }
  /** Ryser's formula: perm A = (−1)ⁿ Σ over nonempty column sets S of (−1)^|S| ∏ᵢ Σ_{j ∈ S} aᵢⱼ (2ⁿ − 1 subsets). */
  function ryser(M) {
    const n = M.length, A = bigM(M);
    let total = 0n;
    for (let S2 = 1; S2 < (1 << n); S2++) {
      let prod = 1n;
      for (let i = 0; i < n; i++) { let s = 0n; for (let j = 0; j < n; j++) if ((S2 >> j) & 1) s += A[i][j]; prod *= s; }
      total += (n - popc(S2)) % 2 ? -prod : prod;
    }
    return total;
  }
  function qLeibniz(M) {
    const ps = perms(M.length);
    let det = Q0, perm = Q0;
    for (const { p, s } of ps) { let x = Q1; for (let i = 0; i < M.length; i++) x = qmul(x, M[i][p[i]]); perm = qadd(perm, x); det = s > 0 ? qadd(det, x) : qsub(det, x); }
    return { det, perm };
  }
  /** Gaussian elimination by row additions only (Rᵢ ← Rᵢ − c·Rⱼ, c exact), so the determinant never changes: an empty
      pivot is filled by adding a lower row, and a column with no pivot at or below the diagonal stops (det = 0). */
  function elimPlan(Mi) {
    const n = Mi.length;
    let U = Mi.map((r) => r.map((x) => Q(x)));
    const steps = [], states = [U.map((r) => r.slice())];
    let stop = -1;
    const addRow = (i, j, c) => { const Uj = U[j]; U = U.map((row, k) => (k === i ? row.map((x, l) => qsub(x, qmul(c, Uj[l]))) : row.slice())); steps.push({ i, j, c }); states.push(U.map((r) => r.slice())); };
    for (let j = 0; j < n && stop < 0; j++) {
      if (qsign(U[j][j]) === 0) {
        let p = j + 1; while (p < n && qsign(U[p][j]) === 0) p++;
        if (p === n) { stop = j; break; }
        addRow(j, p, Q(-1));
      }
      for (let i = j + 1; i < n; i++) if (qsign(U[i][j]) !== 0) addRow(i, j, qdiv(U[i][j], U[j][j]));
    }
    return { steps, states, stop };
  }
  function cayleyHamilton(A) {
    const [[a, b], [c, d]] = A, tr = a + d, det = a * d - b * c, A2 = matMul(A, A);
    const R = A2.map((r, i) => r.map((x, j) => x - tr * A[i][j] + (i === j ? det : 0)));
    return { trace: tr, det, residual: R, zero: R.every((r) => r.every((x) => x === 0)) };
  }
  const validMat = (M, n) => Array.isArray(M) && M.length === n && M.every((r) => Array.isArray(r) && r.length === n && r.every((x) => Number.isInteger(x) && Math.abs(x) <= 999));
  const dpCache = new Map(), elimCache = new Map();
  const elimOf = (A) => { const k = JSON.stringify(A); if (!elimCache.has(k)) elimCache.set(k, elimPlan(A)); return elimCache.get(k); };
  function detPermAudit(Ain, Bin) {
    const n = Array.isArray(Ain) ? Ain.length : 0;
    if ((n !== 2 && n !== 3) || !validMat(Ain, n) || !validMat(Bin, n)) return null;
    const key = JSON.stringify([Ain, Bin]);
    if (dpCache.has(key)) return dpCache.get(key);
    const A = Ain.map((r) => r.slice()), B = Bin.map((r) => r.slice()), AB = matMul(A, B);
    const lA = leibniz(A), lB = leibniz(B), lAB = leibniz(AB), ps = perms(n);
    const bz = { A: bareiss(A), B: bareiss(B), AB: bareiss(AB) }, rz = { A: ryser(A), B: ryser(B), AB: ryser(AB) };
    const el = elimOf(A), dets = el.states.map((s) => qLeibniz(s)), fin = dets[dets.length - 1];
    const out = {
      n, A, B, AB,
      det: { A: safe(lA.det), B: safe(lB.det), AB: safe(lAB.det), product: safe(lA.det * lB.det) },
      perm: { A: safe(lA.perm), B: safe(lB.perm), AB: safe(lAB.perm), product: safe(lA.perm * lB.perm) },
      detMultiplicative: lAB.det === lA.det * lB.det, permMultiplicative: lAB.perm === lA.perm * lB.perm,
      permGap: safe(lAB.perm - lA.perm * lB.perm),
      bareiss: { A: safe(bz.A), B: safe(bz.B), AB: safe(bz.AB) }, bareissAgrees: bz.A === lA.det && bz.B === lB.det && bz.AB === lAB.det,
      ryser: { A: safe(rz.A), B: safe(rz.B), AB: safe(rz.AB) }, ryserAgrees: rz.A === lA.perm && rz.B === lB.perm && rz.AB === lAB.perm,
      parity: [lA, lB, lAB].every((l) => (l.det - l.perm) % 2n === 0n),
      paths: ps.map(({ p, s }, k) => ({ sigma: p.map((j) => j + 1), sign: s, detTerm: safe(lA.detTerms[k]), permTerm: safe(lA.prods[k]) })),
      elimination: {
        steps: el.steps.map(({ i, j, c }) => ({ row: i + 1, pivotRow: j + 1, multiplier: qasc(c) })),
        U: el.states[el.states.length - 1].map((r) => r.map(qasc)), dets: dets.map((x) => qasc(x.det)), perms: dets.map((x) => qasc(x.perm)),
        detU: qasc(fin.det), permU: qasc(fin.perm), detInvariant: dets.every((x) => qeq(x.det, Q(lA.det))), singularColumn: el.stop >= 0 ? el.stop + 1 : null
      },
      cayleyHamilton: n === 2 ? cayleyHamilton(A) : null
    };
    dpCache.set(key, out);
    return out;
  }

  /* ---------- 3. the planted 32-clause instance ---------- */
  const SVIEW_KEYS = ['climb', 'moat', 'basins'], SSTART_KEYS = ['7', '56', '21', '42'];
  const yv = (w, i) => ((w ^ 21) >> i) & 1;
  const CLAUSES = (() => {
    const out = [], add = (lits, group) => out.push({ lits, group });
    add([[0, 0], [2, 0], [4, 0]], 'seed'); add([[1, 0], [3, 0], [5, 0]], 'seed');
    for (let i = 0; i < 6; i++) { add([[i, 1], [(i + 1) % 6, 0], [(i + 2) % 6, 0]], 'moat'); add([[i, 1], [(i + 3) % 6, 0], [(i + 4) % 6, 0]], 'moat'); }
    for (let i = 0; i < 6; i++) { add([[i, 1], [(i + 1) % 6, 1], [(i + 2) % 6, 0]], 'rep'); add([[i, 1], [(i + 2) % 6, 1], [(i + 1) % 6, 0]], 'rep'); add([[i, 1], [(i + 3) % 6, 1], [(i + 1) % 6, 0]], 'rep'); }
    return out;
  })();
  const litTrue = (w, [i, neg]) => (neg ? yv(w, i) === 0 : yv(w, i) === 1);
  const clauseSat = (w, c) => c.lits.some((l) => litTrue(w, l));
  const clauseText = (c) => `(${c.lits.map(([i, neg]) => `${neg ? '¬' : ''}y${sub(i)}`).join(' ∨ ')})`;
  const SCORE = W64.map((w) => CLAUSES.filter((c) => clauseSat(w, c)).length);
  const nbrs = (w) => [0, 1, 2, 3, 4, 5].map((b) => w ^ (1 << b));
  /** Steepest one-bit ascent: move to the best neighbour (ties to the lowest bit) while that strictly gains. */
  function climb(start) {
    const path = [start];
    let w = start;
    for (;;) {
      let best = -1, bw = w;
      for (const v of nbrs(w)) if (SCORE[v] > best) { best = SCORE[v]; bw = v; }
      if (best <= SCORE[w]) break;
      w = bw; path.push(w);
    }
    return path;
  }
  let satBase = null;
  function satAudit() {
    if (satBase) return satBase;
    const keys = new Set(CLAUSES.map((c) => c.lits.map(([i, n]) => `${n ? '-' : '+'}${i}`).sort().join(',')));
    const threeVars = CLAUSES.every((c) => new Set(c.lits.map(([i]) => i)).size === 3);
    const hist = {}; for (const s of SCORE) hist[s] = (hist[s] || 0) + 1;
    const strict = W64.filter((w) => nbrs(w).every((v) => SCORE[v] < SCORE[w]));
    const weak = W64.filter((w) => !strict.includes(w) && nbrs(w).every((v) => SCORE[v] <= SCORE[w]));
    const endOf = W64.map((w) => { const p = climb(w); return p[p.length - 1]; });
    const basins = {}; for (const e of endOf) basins[e] = (basins[e] || 0) + 1;
    satBase = {
      clauses: CLAUSES.map(clauseText), groups: { seed: 2, moat: 12, repulsion: 18 }, count: CLAUSES.length, distinct: keys.size, threeVars,
      scores: SCORE.slice(), sat42: SCORE[42], sat21: SCORE[21], unique: W64.filter((w) => SCORE[w] === 32),
      neighbours42: nbrs(42).map((v) => [v, SCORE[v]]), neighbours21: nbrs(21).map((v) => [v, SCORE[v]]),
      histogram: hist, strictMaxima: strict, weakMaxima: weak, diagonalIsWeak: JSON.stringify(weak) === JSON.stringify([0, 1, 2, 3, 4, 5, 6, 7].map((k) => 9 * k)),
      endOf, basins: { 42: basins[42] || 0, 21: basins[21] || 0, stuck: 64 - (basins[42] || 0) - (basins[21] || 0) },
      paths: Object.fromEntries([7, 56, 1, 31, 20, 21, 42, 0].map((s) => [s, climb(s)]))
    };
    return satBase;
  }
  const WEAK = new Set([0, 9, 18, 27, 36, 45, 54, 63]);

  /* ---------- 4. classical blind search against Grover ---------- */
  const GMODE_KEYS = ['race', 'grover', 'post', 'tree'], GN_KEYS = ['64', '4096'];
  const GSPEC = { 64: { N: 64, M: 32, n: 6, target: 42, tmax: 12 }, 4096: { N: 4096, M: 2048, n: 12, target: 2730, tmax: 100 } };
  const grovCache = {};
  /** The integer recurrence for N = 2M: (a₀, b₀) = (1, 1), aₜ₊₁ = (M − 1)aₜ + (2M − 1)bₜ, bₜ₊₁ = −aₜ + (M − 1)bₜ,
      with aₜ² + (N − 1)bₜ² = N·M²ᵗ and the hit rate aₜ²/(N·M²ᵗ). */
  function groverSeries(N) {
    if (grovCache[N]) return grovCache[N];
    const g = GSPEC[N], M = BigInt(g.M), NB = BigInt(N), A = [1n], B = [1n], den = [];
    let conserved = true;
    for (let t = 0; t <= g.tmax; t++) {
      if (t > 0) { const a = A[t - 1], b = B[t - 1]; A.push((M - 1n) * a + (2n * M - 1n) * b); B.push(-a + (M - 1n) * b); }
      den.push(NB * M ** BigInt(2 * t));
      if (A[t] * A[t] + (NB - 1n) * B[t] * B[t] !== den[t]) conserved = false;
    }
    let tStar = 0;
    while (tStar < g.tmax && A[tStar + 1] * A[tStar + 1] * den[tStar] > A[tStar] * A[tStar] * den[tStar + 1]) tStar++;
    const rising = Array.from({ length: tStar }, (_, t) => A[t + 1] * A[t + 1] * den[t] > A[t] * A[t] * den[t + 1]).every(Boolean);
    const frac = (t) => { const nn = A[t] * A[t], g2 = bgcd(nn, den[t]); return { n: nn / g2, d: den[t] / g2 }; };
    grovCache[N] = { N, A, B, den, conserved, tStar, rising, frac, theta: Math.asin(1 / Math.sqrt(N)), pNum: A.map((a, t) => bnum(a * a, den[t])), pDec: A.map((a, t) => bdec(a * a, den[t], 6)) };
    return grovCache[N];
  }
  function groverAudit(Nin, tIn) {
    const N = GN_KEYS.includes(String(Nin)) ? Number(Nin) : 64, g = GSPEC[N], s = groverSeries(N);
    const t = clamp(Math.round(Number(tIn) || 0), 0, g.tmax), f = s.frac(t), fs = s.frac(s.tStar);
    const small = N === 64;
    return {
      N, M: g.M, n: g.n, target: g.target, t, tmax: g.tmax, a: safe(s.A[t]), b: safe(s.B[t]),
      P: s.pDec[t], Pfrac: small ? `${f.n}/${f.d}` : null, conserved: s.conserved,
      tStar: s.tStar, Pstar: s.pDec[s.tStar], PstarFrac: small ? `${fs.n}/${fs.d}` : null, rising: s.rising, after: s.pDec[s.tStar + 1],
      aStar: safe(s.A[s.tStar]), bStar: safe(s.B[s.tStar]),
      classicalHit: g.target + 1, treeSteps: g.n, postProb: `1/${N}`, expectedTrials: N,
      P12: s.pDec[Math.min(12, g.tmax)], P12below015: s.A[12] * s.A[12] * 100n < 15n * s.den[12],
      table: s.pDec.slice(0, Math.min(g.tmax, 14) + 1)
    };
  }

  /* ---------- 5. the complexity phase map ---------- */
  const PVIEW_KEYS = ['alpha', 'terrace'];
  const XOR8 = W64.filter((w) => ((w ^ (w >> 1)) & 21) === 21);
  /** The rank over GF(2) of the three XOR equations b₁ ⊕ b₀, b₃ ⊕ b₂, b₅ ⊕ b₄ (rows as 6-bit masks). */
  const xorRank = (() => { const rows = [3, 12, 48]; let rk = 0; const r = rows.slice(); for (let bit = 0; bit < 6; bit++) { const p = r.findIndex((x, i) => i >= rk && (x >> bit) & 1); if (p < 0) continue; [r[rk], r[p]] = [r[p], r[rk]]; for (let i = 0; i < r.length; i++) if (i !== rk && (r[i] >> bit) & 1) r[i] ^= r[rk]; rk++; } return rk; })();
  const CLASSES = [
    { key: '2sat', name: '2-SAT', dec: 'P', cnt: '#P' },
    { key: 'horn', name: 'Horn-SAT', dec: 'P', cnt: '#P' },
    { key: 'xor', name: 'XOR-SAT', dec: 'P', cnt: 'FP' },
    { key: '3sat', name: '3-SAT', dec: 'NPC', cnt: '#P' },
    { key: 'det', name: 'det', dec: 'P', cnt: 'FP' },
    { key: 'perm', name: 'perm', dec: 'P', cnt: '#P' }
  ];
  const TH = { two: 1, xor: 0.9179, three: 4.267, lo: 3.52, hi: 4.4898 };
  const firstMoment = (m) => ({ three: Q(64n * 7n ** BigInt(m), 8n ** BigInt(m)), two: Q(64n * 3n ** BigInt(m), 4n ** BigInt(m)), xor: Q(64n, 2n ** BigInt(m)) });
  function phaseAudit(alphaIn) {
    const alpha = clamp(Number(alphaIn) || 0, 0, 6), m = Math.round(6 * alpha), fm = firstMoment(m), f32 = firstMoment(32);
    const dec = (q) => bdec(q.n, q.d, 6);
    return {
      alpha, n: 6, m, E3: qasc(fm.three), E3dec: dec(fm.three), E2: qasc(fm.two), E2dec: dec(fm.two), EX: qasc(fm.xor), EXdec: dec(fm.xor),
      E3show: qshow(fm.three), E2show: qshow(fm.two), EXshow: qshow(fm.xor),
      phi32: { m: 32, alpha: '16/3', E3: qasc(f32.three), E3dec: dec(f32.three), belowOne: qsign(qsub(Q1, f32.three)) > 0, planted: satAudit().unique.length },
      xor8: { solutions: XOR8, count: XOR8.length, rank: xorRank, formula: XOR8.length === 2 ** (6 - xorRank) },
      thresholds: { twoSat: TH.two, xorSat: TH.xor, threeSatCavity: TH.three, threeSatBounds: [TH.lo, TH.hi] },
      firstMomentAlpha: { three: fix(Math.log(2) / Math.log(8 / 7), 3), two: fix(Math.log(2) / Math.log(4 / 3), 3), xor: '1' },
      classes: CLASSES.map((c) => ({ name: c.name, decision: c.dec, counting: c.cnt }))
    };
  }

  /* ---------- state ---------- */
  const S = { scene: 'quotient', lens: 'alg', lam: 1, qview: 'fold', qword: '42', dmode: 'product', dsize: '2', sview: 'climb', sstart: '7', gmode: 'race', gn: '64', pview: 'alpha' };
  const nNow = () => Number(S.dsize);
  function model() {
    const n = nNow();
    return { qa: quotientAudit(S.qword), dp: detPermAudit(MATS[n].A, MATS[n].B), sa: satAudit(), gs: groverSeries(Number(S.gn)), ph: phaseAudit(6 * clamp(S.lam, 0, 1)) };
  }

  /* colours, read from the palette at every frame */
  let VM = '';
  const vmCol = () => { const m = TRV.rgb.magenta, v = TRV.rgb.violet; return `rgb(${[0, 1, 2].map((k) => Math.round((m[k] + v[k]) * 127.5)).join(', ')})`; };
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vm: () => VM, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.quotient[0], pitch: VIEWS.quotient[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  const plinth = (key, lo, hi) => { const m = mesh(); pushSpan(m, lo, hi); sc.poly(key, m, { color: P.dim, edges: false }); };

  /* ---------- geometry of the five scenes (world units) ---------- */
  // quotient: the 4 × 4 × 4 lattice (or the 8 × 8 matrix units), the verification column and the eight candidates
  const QL = { o: [-1.5, -0.3, 0.075], ul: 0.2, h: 0.056 };
  const qlAt = (d) => [QL.o[0] + d[0] * QL.ul, QL.o[1] + d[1] * QL.ul, QL.o[2] + d[2] * QL.ul];
  const QB = { cx: -1.2, sp: 0.105, h: 0.043, hb: 2.4 };
  const qbAt = (g, p) => [QB.cx + (p - 3.5) * QB.sp, (3.5 - g) * QB.sp, 0];
  const QS = { xv: -0.5, x0: -0.24, dx: 0.17, y: 0, hx: 0.055, hy: 0.085, su: 0.085, gap: 0.008, pad: 0.012 };
  const qsX = (j) => QS.x0 + j * QS.dx;
  const QW = { xs: [-0.36, -0.02, 0.32], y: 0, hx: 0.075, hy: 0.075, H: 0.92 };
  // detperm: two boards (det left, perm right) in front and their rows of term towers behind them
  const DPL = { bx: { det: -0.82, perm: 0.82 }, yb: -0.3, yt: 0.56, tH: 0.72, eH: 0.22 };
  const dpGeom = (n) => (n === 2 ? { cs: 0.3, hw: 0.1, tw: 0.17, thw: 0.055 } : { cs: 0.22, hw: 0.074, tw: 0.112, thw: 0.04 });
  const dpCell = (bx, n, cs, i, j) => [bx + (j - (n - 1) / 2) * cs, DPL.yb + ((n - 1) / 2 - i) * cs, 0];
  // sat: the 8 × 8 landscape and the clause ledger
  const SB = { cx: -0.66, sp: 0.155, h: 0.062, h0: 0.028, hu: 0.056, flag: 0.5 };
  const sbAt = (w) => [SB.cx + ((w & 7) - 3.5) * SB.sp, (3.5 - (w >> 3)) * SB.sp, 0];
  const sbH = (w) => SB.h0 + (32 - SCORE[w]) * SB.hu;
  const LG = { x0: 0.37, dx: 0.085, hx: 0.032, hy: 0.036, ys: [0.5, 0.3, 0.17, -0.03, -0.16, -0.29], ok: 0.05, bad: 0.15 };
  const lgCell = (idx) => { let row, col; if (idx < 2) { row = 0; col = idx; } else if (idx < 14) { const k = idx - 2; row = 1 + Math.floor(k / 6); col = k % 6; } else { const k = idx - 14; row = 3 + Math.floor(k / 6); col = k % 6; } return [LG.x0 + col * LG.dx, LG.ys[row], 0]; };
  // grover: the 8 × 8 board, the dial of the Grover plane and the two probability columns
  const GB = { cx: -0.84, sp: 0.15, h: 0.058, H: 0.8 };
  const gbAt = (k) => [GB.cx + ((k & 7) - 3.5) * GB.sp, (3.5 - (k >> 3)) * GB.sp, 0];
  const DL = { x: 0.44, y: 0.06, z: 0.6, R: 0.48 };
  const dlAt = (phi, r = DL.R) => [DL.x + r * Math.cos(phi), DL.y, DL.z + r * Math.sin(phi)];
  const GC = { x: 1.18, yc: -0.13, yg: 0.13, hx: 0.065, H: 0.8 };
  // phase: four lanes along α, the #P towers, and the terraces
  const PH = { x0: -1.25, x1: 1.1, w: 0.12, lanes: { two: -0.6, horn: -0.2, xor: 0.2, three: 0.6 }, pz: 0.08, nz: 0.22 };
  const ax = (a) => PH.x0 + a / 6 * (PH.x1 - PH.x0);
  const ridge = (a) => 0.34 * Math.exp(-(((a - TH.three) / 0.62) ** 2));
  const TRC = { x0: -1.05, dx: 0.42, hx: 0.12, hy: 0.15, tier: { P: 0.2, FP: 0.2, NPC: 0.5, '#P': 0.8 } };
  const tierRole = (c) => (c === 'NPC' ? 'mg' : c === '#P' ? 'vi' : 'cy');

  const FIT = {
    quotient: () => (S.qview === 'pinch' ? boxFit(-1.66, 0.46, -0.46, 0.46, -0.05, 1.0) : boxFit(-1.66, 1.02, -0.46, 0.46, -0.05, 0.74)),
    detperm: () => { const n = nNow(), g = dpGeom(n), zp = 0.02 + DPL.eH + 0.08 + (perms(n).length - 1) * 0.045; return boxFit(-1.34, 1.34, DPL.yb - n * g.cs / 2 - 0.08, DPL.yt + 0.14, -0.05, Math.max(zp, DPL.tH) + 0.04); },
    sat: () => boxFit(-1.32, 0.86, -0.68, 0.66, -0.05, 0.54),
    grover: () => (S.gmode === 'tree' ? boxFit(-1.48, 1.3, -0.66, 0.66, -0.05, 0.9) : boxFit(-1.48, 1.3, -0.66, 0.66, -0.05, DL.z + DL.R + 0.1)),
    phase: () => (S.pview === 'terrace' ? boxFit(-1.32, 1.32, -0.44, 0.44, -0.05, 0.9) : boxFit(-1.36, 1.56, -0.84, 0.84, -0.05, 0.74))
  };
  const fitKey = () => `${S.scene}|${S.scene === 'quotient' ? S.qview : S.scene === 'detperm' ? S.dsize : S.scene === 'grover' ? (S.gmode === 'tree' ? 'tree' : 'dial') : S.scene === 'phase' ? S.pview : ''}`;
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
    const anchor = S.scene === 'quotient' ? drawQuotient(Mx, at) : S.scene === 'detperm' ? drawDetPerm(Mx, at) : S.scene === 'sat' ? drawSat(Mx, at) : S.scene === 'grover' ? drawGrover(Mx, at) : drawPhase(Mx, at);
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

  /* -- scene 1: the folding lattice (or the matrix units) and verification against search -- */
  const qTau = (lam) => 24 * clamp(lam, 0, 1);
  function qLive(lam) {
    const A = quotientAudit(S.qword), tau = qTau(lam), found = A.fibreIndex;
    const verifyDone = Math.min(3, Math.floor(tau + 1e-9)), checks = Math.min(3 * (found + 1), Math.floor(tau + 1e-9));
    return { tau, verifyDone, checks, tried: Math.min(found + 1, Math.ceil(checks / 3 - 1e-9)), found: checks >= 3 * (found + 1), eta: clamp(lam, 0, 1) };
  }
  function qAnchor(lam) {
    if (S.qview === 'pinch') { const c = qbAt(0, 7); return [c[0], c[1], Math.max((1 - clamp(lam, 0, 1)) / 8 * QB.hb, 0.01) + 0.07]; }
    const u = clamp(qTau(lam) / 3 - 0.5, 0, 7);
    return [QS.x0 + u * QS.dx, QS.y - QS.hy - 0.05, 3 * QS.su + 0.07];
  }
  function drawQuotient(Mx, at) {
    const lam = clamp(S.lam, 0, 1), cx = S.lens === 'cx', A = Mx.qa, g = roleMeshes(), focus = A.word;
    plinth('q-plinth', [-1.64, -0.44, -0.045], [-0.76, 0.44, 0]);
    if (S.qview === 'fold') {
      const e = smooth(2 * lam);
      let fpos = null;
      for (const w of W64) {
        const d = qtOf(w), q = qOf(w), pos = qlAt(d.map((x, k) => x - 2 * ((q >> k) & 1) * e));
        if (q === 0) pushBox(g.vi, pos, QL.h);
        else pushBox(e > 0.92 ? g.dm : g.mg, pos, QL.h * (1 - 0.45 * e));
        if (w === focus) fpos = pos;
      }
      const lo = v3.sub(qlAt([0, 0, 0]), [0.085, 0.085, 0.085]), hi = v3.add(qlAt([1, 1, 1]), [0.085, 0.085, 0.085]);
      wireSpan(lo, hi, { color: P.ink, width: 1.1, dash: [4, 3], alpha: 0.55 });
      const top = v3.add(fpos, [0, 0, QL.h + 0.012]);
      sc.ring(top, { color: P.ink, r: 9, normal: [0, 0, 1], key: 'focus' });
      at(top, cx ? L(`${focus}：抹去 Q 后只剩 R = ${A.Rbits}`, `${focus}: Q erased, only R = ${A.Rbits} left`) : `${focus} = ${A.quad} · Q = ${A.Qbits} · R = ${A.Rbits}`, `raw ${A.Q ? 'c-mg' : 'c-vi'} backed small`, 10, [-0.3, -1]);
      if (e < 0.5) at(qlAt([3, 3, 3]), L('4³ = 64 个字', '4³ = 64 words'), 'raw c-mg backed small', 5, [0.6, -1]);
      else at(qlAt([1, 1, 1]), L('56 个 Q ≠ 0 的幽灵已并入', '56 ghosts with Q ≠ 0 merged in'), 'raw c-dm backed small', 5, [0.6, -1]);
      at(qlAt([1, 0, 0]), L(`Q = 0：8 个余数`, `Q = 0: 8 remainders`), 'raw c-vi backed small', 7, [0.4, 1]);
    } else {
      const eta = lam, offH = (1 - eta) / 8 * QB.hb;
      for (let G = 0; G < 8; G++) for (let Pc = 0; Pc < 8; Pc++) {
        const c = qbAt(G, Pc);
        if (G === Pc) pushCol(g.vi, c[0], c[1], QB.h, QB.h, QB.hb / 8);
        else pushCol(offH > 0.012 ? g.mg : g.dm, c[0], c[1], QB.h, QB.h, Math.max(offH, 0.012));
      }
      const fc = qbAt(A.G, A.P), fz = A.G === A.P ? QB.hb / 8 : Math.max(offH, 0.012);
      sc.ring([fc[0], fc[1], fz + 0.012], { color: P.ink, r: 9, normal: [0, 0, 1], key: 'focus' });
      at([fc[0], fc[1], fz], `${focus} = ${A.unit}`, `raw ${A.G === A.P ? 'c-vi' : 'c-mg'} backed small`, 10, [-0.4, -1]);
      const c7 = qbAt(7, 7);
      at([c7[0], c7[1], QB.hb / 8], L('对角 G = P：Q = 0', 'diagonal G = P: Q = 0'), 'raw c-vi backed small', 7, [0.6, 0.8]);
      const c07 = qbAt(0, 7);
      at([c07[0], c07[1], Math.max(offH, 0.012)], cx ? L(`56 条相干被抹去 · η = ${fix(eta, 2)}`, `56 coherences erased · η = ${fix(eta, 2)}`) : `(1 − η)/8 · 56 · η = ${fix(eta, 2)}`, 'raw c-mg backed small', 8, [0.4, -1]);
    }
    if (S.qview === 'fold') {
      const L2 = qLive(lam), tau = L2.tau, found = A.fibreIndex;
      plinth('q-panel', [QS.xv - 0.1, -0.15, -0.04], [qsX(7) + 0.1, 0.15, 0]);
      pushCol(g.dm, QS.xv, QS.y, QS.hx + 0.012, QS.hy + 0.012, QS.pad);
      for (let s = 0; s < 3; s++) { const f = clamp(tau - s, 0, 1); if (f > 0) pushCol(g.cy, QS.xv, QS.y, QS.hx, QS.hy, (QS.su - QS.gap) * f, QS.pad + s * QS.su); }
      for (let j = 0; j < 8; j++) {
        const x = qsX(j);
        pushCol(g.dm, x, QS.y, QS.hx + 0.012, QS.hy + 0.012, QS.pad);
        if (j > found) continue;
        for (let s = 0; s < 3; s++) { const f = clamp(tau - 3 * j - s, 0, 1); if (f > 0) pushCol(j === found ? g.vi : g.mg, x, QS.y, QS.hx, QS.hy, (QS.su - QS.gap) * f, QS.pad + s * QS.su); }
      }
      const vTop = QS.pad + 3 * QS.su * clamp(tau / 3, 0, 1);
      at([QS.xv, QS.y, vTop], cx ? L('持见证：3 步核验', 'with the witness: 3 steps') : `V(x, w) · 3 ${L('步', 'steps')}`, 'raw c-cy backed small', 9, [-1, -0.7]);
      if (L2.found) at([qsX(found), QS.y, QS.pad + 3 * QS.su], cx ? L(`无见证：第 ${found + 1} 个候选才中`, `without it: hit at candidate ${found + 1}`) : `Q = ${A.Qbits} · ${found + 1}/8 · ${focus}`, 'raw c-vi backed small', 10, [0.6, -1]);
      else at([qsX(Math.min(7, Math.floor(tau / 3))), QS.y, QS.pad + 3 * QS.su], L(`试第 ${Math.min(8, Math.floor(tau / 3) + 1)} 个候选`, `trying candidate ${Math.min(8, Math.floor(tau / 3) + 1)}`), 'raw c-mg backed small', 8, [0.4, -1]);
      at([qsX(3.5), QS.y + QS.hy, 0], `R = ${A.Rbits} · ${setStr(A.fibre)}`, 'raw c-ik backed small', 6, [0.2, 1]);
    } else {
      const eta = lam, cols = [[g.vi, 1 / 8, 'vi'], [g.mg, 7 / 8 * (1 - eta) ** 2, 'mg'], [g.cy, 1 - 7 * eta / 8, 'cy']];
      plinth('q-panel', [QW.xs[0] - 0.13, -0.14, -0.04], [QW.xs[2] + 0.13, 0.14, 0]);
      cols.forEach(([m, v], k) => pushCol(m, QW.xs[k], QW.y, QW.hx, QW.hy, Math.max(v * QW.H, 0.012)));
      sc.line([[QW.xs[0] - 0.11, QW.y - QW.hy - 0.01, QW.H], [QW.xs[2] + 0.11, QW.y - QW.hy - 0.01, QW.H]], { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.7 });
      at([QW.xs[0], QW.y, QW.H / 8], L('对角 1/8', 'diagonal 1/8'), 'raw c-vi backed small', 7, [-1, -0.4]);
      at([QW.xs[1], QW.y, Math.max(cols[1][1] * QW.H, 0.012)], `(7/8)(1 − η)² ${fnum(cols[1][1], 3)}`, 'raw c-mg backed small', 8, [-0.2, -1]);
      at([QW.xs[2], QW.y, cols[2][1] * QW.H], `1 − 7η/8 ${fnum(cols[2][1], 3)}`, 'raw c-cy backed small', 9, [1, -0.6]);
    }
    polyGroups('q', g, P.ink);
    return qAnchor(lam);
  }

  /* -- scene 2: det and perm boards, permutation paths and term towers -- */
  const fl = (M, ps) => { const prods = ps.map(({ p }) => p.reduce((acc, j, i) => acc * M[i][j], 1)), detTerms = prods.map((x, k) => ps[k].s * x); return { prods, detTerms, det: detTerms.reduce((a, b) => a + b, 0), perm: prods.reduce((a, b) => a + b, 0) }; };
  /** The board, terms and totals at λ (floats between the exact endpoints). */
  function dpFrame(lam) {
    const n = nNow(), { A, B } = MATS[n], ps = perms(n), D = detPermAudit(A, B), x = clamp(lam, 0, 1);
    if (S.dmode === 'product') {
      const Bt = B.map((r, i) => r.map((v, j) => (1 - x) * (i === j ? 1 : 0) + x * v)), M = matMul(A, Bt), f = fl(M, ps), fb = fl(Bt, ps);
      return Object.assign({ mode: 'product', t: x, M, detRef: Number(D.det.A) * fb.det, permRef: Number(D.perm.A) * fb.perm, revealed: ps.length, exact: x === 0 || x === 1 }, f);
    }
    if (S.dmode === 'elim') {
      const el = elimOf(A), K = el.steps.length;
      if (!K) { const M = el.states[0].map((r) => r.map(qnum)); return Object.assign({ mode: 'elim', M, step: 0, K, frac: 0, revealed: ps.length, exact: true, detRef: null, permRef: null }, fl(M, ps)); }
      const s = x * K, k = Math.min(K - 1, Math.floor(s + 1e-9)), f = clamp(s - k, 0, 1), a = el.states[k], b = el.states[k + 1];
      const M = a.map((r, i) => r.map((v, j) => qnum(v) + f * (qnum(b[i][j]) - qnum(v))));
      return Object.assign({ mode: 'elim', M, step: k, K, frac: f, revealed: ps.length, exact: f < 1e-9 || f > 1 - 1e-9, detRef: null, permRef: null }, fl(M, ps));
    }
    const f = fl(A, ps), r = x * ps.length, part = (k) => clamp(r - k, 0, 1);
    const prods = f.prods.map((v, k) => v * part(k)), detTerms = f.detTerms.map((v, k) => v * part(k));
    return { mode: 'leibniz', M: A, prods, detTerms, det: detTerms.reduce((a, b) => a + b, 0), perm: prods.reduce((a, b) => a + b, 0), revealed: r, exact: Math.abs(r - Math.round(r)) < 1e-9, detRef: null, permRef: null };
  }
  const dpScaleCache = new Map();
  function dpScale() {
    const n = nNow(), key = `${S.dmode}|${JSON.stringify(MATS[n])}`;
    if (dpScaleCache.has(key)) return dpScaleCache.get(key);
    let e = 1, d = 1, p = 1;
    for (let k = 0; k <= 20; k++) {
      const F = dpFrame(k / 20);
      for (const r of F.M) for (const v of r) e = Math.max(e, Math.abs(v));
      for (const v of [...F.detTerms, F.det, F.detRef || 0]) d = Math.max(d, Math.abs(v));
      for (const v of [...F.prods, F.perm, F.permRef || 0]) p = Math.max(p, Math.abs(v));
    }
    const out = { hu: DPL.eH / e, det: DPL.tH / d, perm: DPL.tH / p };
    dpScaleCache.set(key, out);
    return out;
  }
  function dpAnchor(lam) {
    const n = nNow(), g = dpGeom(n), F = dpFrame(lam), sc2 = dpScale(), cnt = perms(n).length + (F.permRef != null ? 2 : 1), k = perms(n).length;
    return [DPL.bx.perm + (k - (cnt - 1) / 2) * g.tw, DPL.yt - g.thw - 0.04, Math.max(Math.abs(F.perm) * sc2.perm, 0.012) + 0.06];
  }
  function drawDetPerm(Mx, at) {
    const lam = clamp(S.lam, 0, 1), cx = S.lens === 'cx', D = Mx.dp, n = nNow(), ps = perms(n), gm = dpGeom(n), F = dpFrame(lam), SC = dpScale(), g = roleMeshes();
    const zP0 = 0.02 + DPL.eH + 0.08, cnt = ps.length + (F.permRef != null ? 2 : 1);
    for (const side of ['det', 'perm']) {
      const bx = DPL.bx[side], half = n * gm.cs / 2 + 0.07;
      plinth(`dp-${side}-board`, [bx - half, DPL.yb - half, -0.04], [bx + half, DPL.yb + half, 0]);
      plinth(`dp-${side}-tower`, [bx - cnt * gm.tw / 2 - 0.04, DPL.yt - gm.thw - 0.05, -0.04], [bx + cnt * gm.tw / 2 + 0.04, DPL.yt + gm.thw + 0.05, 0]);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const v = F.M[i][j], c = dpCell(bx, n, gm.cs, i, j), zero = Math.abs(v) < 1e-9;
        pushCol(zero ? g.dm : v > 0 ? g.cy : g.mg, c[0], c[1], gm.hw, gm.hw, zero ? 0.012 : 0.02 + Math.abs(v) * SC.hu);
      }
      ps.forEach(({ p, s }, k) => {
        if (k >= Math.ceil(F.revealed - 1e-9)) return;
        const z = zP0 + k * 0.045, pts = p.map((j, i) => { const c = dpCell(bx, n, gm.cs, i, j); return [c[0], c[1], z]; });
        const col = side === 'det' ? (s > 0 ? P.cyan : P.magenta) : P.cyan;
        sc.tube(`dp-${side}-path${k}`, pts, { r: 0.009, color: col });
        for (const [i, q] of pts.entries()) { const v = F.M[i][p[i]]; sc.line([q, [q[0], q[1], 0.02 + Math.abs(v) * SC.hu]], { color: P.ink, width: 1, dash: [2, 3], alpha: 0.32 }); }
      });
      const terms = side === 'det' ? F.detTerms : F.prods, sScale = SC[side], tx = (k) => bx + (k - (cnt - 1) / 2) * gm.tw;
      terms.forEach((v, k) => { const zero = Math.abs(v) < 1e-9; pushCol(zero ? g.dm : v > 0 ? g.cy : g.mg, tx(k), DPL.yt, gm.thw, gm.thw, zero ? 0.012 : Math.abs(v) * sScale); });
      const total = side === 'det' ? F.det : F.perm;
      pushCol(g.vi, tx(ps.length), DPL.yt, gm.thw * 1.25, gm.thw * 1.25, Math.max(Math.abs(total) * sScale, 0.012));
      const ref = side === 'det' ? F.detRef : F.permRef;
      if (ref != null) { const x = tx(ps.length + 1), h = Math.max(Math.abs(ref) * sScale, 0.012); wireSpan([x - gm.thw * 1.25, DPL.yt - gm.thw * 1.25, 0], [x + gm.thw * 1.25, DPL.yt + gm.thw * 1.25, h], { color: P.ink, width: 1.4, dash: [4, 3], alpha: 0.9 }); }
      // labels
      const tot = F.exact ? fnum(total) : `≈ ${fix(total, 2)}`;
      const name = side === 'det' ? (F.mode === 'product' ? 'det(AB)' : 'det') : (F.mode === 'product' ? 'perm(AB)' : 'perm');
      at([tx(ps.length), DPL.yt, Math.max(Math.abs(total) * sScale, 0.012)], `${name} = ${tot}${F.mode === 'leibniz' && !F.exact ? '' : ''}`, 'raw c-vi backed small', 10, [side === 'det' ? -0.6 : 0.6, -1]);
      if (ref != null) {
        const rs = F.exact ? fnum(ref) : `≈ ${fix(ref, 2)}`;
        at([tx(ps.length + 1), DPL.yt, Math.max(Math.abs(ref) * sScale, 0.012)], `${side}(A)·${side}(B${F.t < 1 ? '(t)' : ''}) = ${rs}`, 'raw c-ik backed small', 9, [side === 'det' ? -0.2 : 1, -0.6]);
      }
      const back = dpCell(bx, n, gm.cs, 0, n - 1);
      at([back[0], back[1] + 0.12, zP0 + (ps.length - 1) * 0.045], side === 'det' ? (cx ? L('det：带号，乘法同态幸存', 'det: signed, the homomorphism survives') : 'det = Σ sgn(σ)∏') : (cx ? L('perm：无号，商同态破缺', 'perm: signless, the homomorphism breaks') : 'perm = Σ ∏'), `raw ${side === 'det' ? 'c-cy' : 'c-mg'} backed small`, 8, [0.4, -1]);
      if (side === 'det' && ps.length > 1 && F.revealed > 1) { const p1 = ps[1].p, c = dpCell(bx, n, gm.cs, 0, p1[0]); at([c[0], c[1], zP0 + 0.045], 'sgn σ = −1', 'raw c-mg backed small', 4, [-1, -0.2]); }
    }
    if (F.mode === 'elim' && F.K > 0 && F.step < F.K) {
      const st = elimOf(MATS[n].A).steps[F.step], c = dpCell(DPL.bx.det, n, gm.cs, st.i, 0);
      at([c[0] - gm.cs / 2, c[1], 0.1], `R${sub(st.i + 1)} ← R${sub(st.i + 1)} − (${qstr(st.c)})R${sub(st.j + 1)}`, 'raw c-ik backed small', 9, [-1, 0.2]);
    }
    polyGroups('dp', g, P.ink);
    return dpAnchor(lam);
  }

  /* -- scene 3: the violation landscape and the clause ledger -- */
  function satWalk(lam) {
    const start = Number(S.sstart), path = climb(start), segs = path.length - 1, s = clamp(lam, 0, 1) * segs, k = Math.min(segs, Math.floor(s + 1e-9)), f = segs ? s - k : 0;
    const top = (w) => { const c = sbAt(w); return [c[0], c[1], sbH(w) + 0.035]; };
    const pos = k >= segs ? top(path[segs]) : v3.add(top(path[k]), v3.scale(v3.sub(top(path[k + 1]), top(path[k])), smooth(f)));
    return { start, path, k, f, pos, cur: path[Math.min(segs, f > 0.5 ? k + 1 : k)], top };
  }
  function satProbe(lam) {
    const f0 = Number(S.sstart), nb = nbrs(f0), k = Math.min(6, Math.floor(6 * clamp(lam, 0, 1) + 1e-9));
    return { focus: f0, nb, k, cur: k > 0 ? nb[k - 1] : f0 };
  }
  const satFocus = (lam) => (S.sview === 'moat' ? satProbe(lam).cur : S.sview === 'basins' ? Number(S.sstart) : satWalk(lam).cur);
  function satAnchor(lam) {
    if (S.sview === 'moat') { const pr = satProbe(lam), c = sbAt(pr.cur); return [c[0], c[1], sbH(pr.cur) + 0.07]; }
    return v3.add(satWalk(lam).pos, [0, 0, 0.05]);
  }
  function drawSat(Mx, at) {
    const lam = clamp(S.lam, 0, 1), cx = S.lens === 'cx', SA = Mx.sa, g = roleMeshes(), view = S.sview;
    plinth('s-board', [SB.cx - 4 * SB.sp - 0.04, -4 * SB.sp - 0.04, -0.04], [SB.cx + 4 * SB.sp + 0.04, 4 * SB.sp + 0.04, 0]);
    const W = view === 'moat' ? null : satWalk(lam), PR = view === 'moat' ? satProbe(lam) : null;
    const cyanSet = new Set(view === 'climb' ? W.path.slice(0, W.k + 1 + (W.f > 0.5 ? 1 : 0)) : view === 'moat' ? PR.nb.slice(0, PR.k) : []);
    for (const w of W64) {
      const c = sbAt(w);
      let role;
      if (view === 'basins') { const e = SA.endOf[w]; role = e === 42 ? 'vi' : e === 21 ? 'mg' : 'vm'; }
      else role = w === 42 ? 'vi' : w === 21 ? 'mg' : cyanSet.has(w) ? 'cy' : WEAK.has(w) ? 'vm' : 'dm';
      pushCol(g[role], c[0], c[1], SB.h, SB.h, sbH(w));
    }
    if (view !== 'moat') {
      const pts = W.path.slice(0, W.k + 1).map(W.top);
      if (W.f > 0) pts.push(W.pos);
      if (pts.length > 1) sc.tube('s-path', pts, { r: 0.012, color: P.cyan });
      sc.bead(W.pos, { color: P.ink, r: 6, key: 'walker' });
      const done = W.k >= W.path.length - 1;
      at(W.pos, done ? (cx ? L(`爬山停在 ${W.path[W.path.length - 1]}`, `the climb stops at ${W.path[W.path.length - 1]}`) : `${W.path.join(' → ')} · ${SCORE[W.path[W.path.length - 1]]}/32`) : `${W.cur} · ${SCORE[W.cur]}/32`, 'raw c-cy backed small', 10, [1, -0.8]);
    } else {
      const fc = sbAt(PR.focus), ft = [fc[0], fc[1], sbH(PR.focus) + 0.03];
      sc.ring(ft, { color: P.ink, r: 9, normal: [0, 0, 1], key: 'focus' });
      for (let k = 0; k < PR.k; k++) { const v = PR.nb[k], c = sbAt(v); sc.arrow(ft, [c[0], c[1], sbH(v) + 0.03], { color: P.ink, width: 1.6, headSize: 8, alpha: 0.85 }); }
      if (PR.k > 0) at([sbAt(PR.cur)[0], sbAt(PR.cur)[1], sbH(PR.cur)], `${PR.focus} ⊕ ${1 << (PR.k - 1)} = ${PR.cur} · ${SCORE[PR.cur]}/32`, 'raw c-cy backed small', 10, [1, -0.6]);
      at(ft, `${PR.focus} · ${SCORE[PR.focus]}/32`, `raw ${PR.focus === 42 ? 'c-vi' : PR.focus === 21 ? 'c-mg' : 'c-ik'} backed small`, 9, [-1, -0.6]);
    }
    const c42 = sbAt(42), c21 = sbAt(21), c36 = sbAt(36);
    // flags over the two pits, which the taller neighbours hide from an oblique view
    for (const [w, col] of [[42, P.violet], [21, P.magenta]]) {
      const c = sbAt(w);
      sc.tube(`s-flag${w}`, [[c[0], c[1], sbH(w)], [c[0], c[1], SB.flag]], { r: 0.008, color: col });
      sc.bead([c[0], c[1], SB.flag], { color: col, r: 6, key: `flag${w}` });
    }
    at([c42[0], c42[1], SB.flag], cx ? L('42：唯一的满分', '42: the only full score') : '42 = 101010₂ · 32/32', 'raw c-vi backed small', 9, [-0.4, 1]);
    at([c21[0], c21[1], SB.flag], cx ? L('21：护城河里的陷阱', '21: the trap inside the moat') : '21 = 010101₂ · 30/32', 'raw c-mg backed small', 8, [0.5, -1]);
    at([c36[0], c36[1], sbH(36)], view === 'basins' ? L('卡在对角 · 8', 'stuck on the diagonal · 8') : (cx ? L('莫尔伪吸引子 9k', 'Moiré false attractors 9k') : '9k · 28/32'), 'raw c-vm backed small', 6, [1, 0.4]);
    if (view === 'basins') { at([c42[0] - SB.sp, c42[1], sbH(42 - 1)], `${L('流向 42', 'to 42')}: ${SA.basins[42]}`, 'raw c-vi backed small', 5, [-1, 0.6]); at([c21[0] + SB.sp, c21[1], sbH(22)], `${L('流向 21', 'to 21')}: ${SA.basins[21]}`, 'raw c-mg backed small', 5, [1, -0.3]); }
    // the clause ledger of the focus assignment
    const fw = satFocus(lam);
    plinth('s-ledger', [LG.x0 - 0.07, LG.ys[5] - 0.08, -0.04], [LG.x0 + 5 * LG.dx + 0.07, LG.ys[0] + 0.08, 0]);
    CLAUSES.forEach((c, idx) => { const p = lgCell(idx), ok = clauseSat(fw, c); pushCol(ok ? g.cy : g.mg, p[0], p[1], LG.hx, LG.hy, ok ? LG.ok : LG.bad); });
    at([LG.x0 + 2.5 * LG.dx, LG.ys[0] + 0.05, LG.ok], `${fw}: ${SCORE[fw]}/32`, `raw ${SCORE[fw] === 32 ? 'c-vi' : 'c-ik'} backed small`, 9, [0.3, -1]);
    at([LG.x0 + 5 * LG.dx, LG.ys[2], 0], L('2 种子 · 12 护城河 · 18 排斥', '2 seeds · 12 moat · 18 repulsion'), 'raw c-dm small', 3, [1, 0.3], true);
    polyGroups('s', g, P.ink);
    return satAnchor(lam);
  }

  /* -- scene 4: the board, the Grover dial and the probability columns -- */
  function grFrame(lam) {
    const G = GSPEC[S.gn], Gs = groverSeries(G.N), th = Gs.theta, N = G.N, x = clamp(lam, 0, 1);
    if (S.gmode === 'race') { const q = Math.round(x * N), t = Math.min(q, Gs.tStar); return { mode: 'race', q, t, phi: (2 * t + 1) * th, pCl: q / N, pG: Gs.pNum[t], exact: true, hit: q >= G.target + 1 }; }
    if (S.gmode === 'grover') {
      const xs = x * G.tmax, r = Math.round(xs);
      if (Math.abs(xs - r) < 1e-6) return { mode: 'grover', t: r, x: r, phi: (2 * r + 1) * th, pG: Gs.pNum[r], pCl: r / N, exact: true, half: 'none' };
      const t = Math.floor(xs), f = xs - t, p0 = (2 * t + 1) * th;
      const phi = f <= 0.5 ? p0 * (1 - 4 * f) : -p0 + (2 * p0 + 2 * th) * ((f - 0.5) / 0.5);
      return { mode: 'grover', t, x: xs, phi, pG: Math.sin(phi) ** 2, pCl: xs / N, exact: false, half: f <= 0.5 ? 'oracle' : 'diffusion' };
    }
    if (S.gmode === 'post') { const k = Math.round(x * N); return { mode: 'post', k, phi: th + (PI / 2 - th) * x, pG: 1 / N, pCl: 1 - (1 - 1 / N) ** k, exact: true }; }
    const lvl = x * G.n, k = Math.min(G.n, Math.floor(lvl + 1e-9));
    return { mode: 'tree', lvl, k, span: N / 2 ** k, phi: th, pCl: 2 ** k / N, pG: Gs.pNum[Math.min(k, G.tmax)], exact: true };
  }
  /** The board rectangle (cells, as [x0, y0, x1, y1]) of the window [lo..hi] of 64 addresses. */
  function boardRect(lo, hi) {
    const r0 = lo >> 3, r1 = hi >> 3, c0 = r0 === r1 ? lo & 7 : 0, c1 = r0 === r1 ? hi & 7 : 7;
    return [GB.cx + (c0 - 4) * GB.sp, (3 - r1) * GB.sp, GB.cx + (c1 - 3) * GB.sp, (4 - r0) * GB.sp];
  }
  function treeSlab(k, N) {
    const n = N === 64 ? 6 : 12, dz = N === 64 ? 0.08 : 0.048;
    if (k <= 6) { const span = 64 >> k, lo = Math.floor(42 / span) * span, R = boardRect(lo, lo + span - 1); return { rect: R, z: 0.02 + k * dz, final: k === n }; }
    const c = gbAt(42), s = GB.sp * 0.92 * Math.sqrt((64 >> (k - 6)) / 64) / 2;
    return { rect: [c[0] - s, c[1] - s, c[0] + s, c[1] + s], z: 0.02 + k * dz, final: k === n };
  }
  function grAnchor(lam) {
    const F = grFrame(lam), G = GSPEC[S.gn];
    if (F.mode === 'race') return [GC.x, GC.yc - GC.hx - 0.04, Math.max(F.pCl * GC.H, 0.012) + 0.05];
    if (F.mode === 'tree') { const sl = treeSlab(Math.min(G.n, Math.max(0, Math.round(F.lvl))), G.N), r = sl.rect; return [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2, sl.z + 0.09]; }
    return dlAt(F.phi, DL.R + 0.02);
  }
  function drawGrover(Mx, at) {
    const lam = clamp(S.lam, 0, 1), cx = S.lens === 'cx', G = GSPEC[S.gn], Gs = Mx.gs, F = grFrame(lam), g = roleMeshes(), N = G.N, big = N === 4096;
    plinth('g-board', [GB.cx - 4 * GB.sp - 0.04, -4 * GB.sp - 0.04, -0.04], [GB.cx + 4 * GB.sp + 0.04, 4 * GB.sp + 0.04, 0]);
    const amp = { a: Math.sin(F.phi), b: Math.cos(F.phi) / Math.sqrt(N - 1) }, e = smooth(lam);
    for (let k = 0; k < 64; k++) {
      const c = gbAt(k), tgt = k === 42;
      let role = 'dm', h = 0.014;
      if (F.mode === 'race') {
        const fk = big ? clamp((F.q - 64 * k) / 64, 0, 1) : (k < F.q ? 1 : 0);
        if (tgt && F.hit) { role = 'vi'; h = 0.34; } else if (fk > 0) { role = 'cy'; h = 0.014 + 0.06 * fk; }
      } else if (F.mode === 'grover') {
        if (tgt) { role = 'vi'; h = Math.max(Math.abs(amp.a) * GB.H, 0.012); } else { role = amp.b >= 0 ? 'cy' : 'mg'; h = Math.max(Math.abs(amp.b) * GB.H, 0.012); }
      } else if (F.mode === 'post') {
        if (tgt) { role = 'vi'; h = 0.06 + 0.44 * e; } else { role = e < 0.98 ? 'cy' : 'dm'; h = 0.06 * (1 - e) + 0.012 * e; }
      } else if (tgt) role = 'vi';
      pushCol(g[role], c[0], c[1], GB.h, GB.h, h);
    }
    const c42 = gbAt(42);
    if (F.mode === 'tree') {
      for (let k = 0; k <= G.n; k++) {
        const gk = k === 0 ? 1 : clamp(F.lvl - (k - 1), 0, 1);
        if (gk <= 0) continue;
        const sl = treeSlab(k, N), r = sl.rect;
        pushSpan(sl.final ? g.vi : g.cy, [r[0] + 0.008, r[1] + 0.008, sl.z], [r[2] - 0.008, r[3] - 0.008, sl.z + 0.04 * gk]);
      }
      const sl = treeSlab(Math.min(G.n, F.k), N);
      at([(sl.rect[0] + sl.rect[2]) / 2, (sl.rect[1] + sl.rect[3]) / 2, sl.z + 0.04], F.k >= G.n ? (cx ? L(`给出地址：${G.n} 步落到 ${G.target}`, `address given: ${G.n} steps to ${G.target}`) : `${L('第', 'level')} ${G.n}${L(' 层', '')} · [${G.target}]`) : `${L('第', 'level')} ${F.k}${L(' 层', '')} · ${F.span}`, `raw ${F.k >= G.n ? 'c-vi' : 'c-cy'} backed small`, 10, [1, -0.8]);
    } else {
      // the dial of the plane spanned by |s′⟩ and |w*⟩
      const C = [DL.x, DL.y, DL.z], circ = Array.from({ length: 97 }, (_, k) => dlAt(TAU * k / 96));
      const post = mesh(); pushFrustum(post, 0, DL.z - DL.R - 0.02, 0.05, 0.03, 20, DL.x, DL.y); pushFrustum(post, -0.04, 0, 0.16, 0.16, 28, DL.x, DL.y); sc.poly('g-post', post, { color: P.dim, edges: false });
      sc.fan(circ.slice(0, 96), { fill: P.dim, alpha: 0.16 });
      sc.tube('g-ring', circ, { r: 0.01, color: P.ink });
      sc.arrow(C, dlAt(0, DL.R + 0.1), { color: P.ink, width: 1.6, headSize: 9 });
      sc.arrow(C, dlAt(PI / 2, DL.R + 0.1), { color: P.violet, width: 2.4, headSize: 10 });
      sc.line([C, dlAt(Gs.theta, DL.R + 0.06)], { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.85 });
      at(dlAt(0, DL.R + 0.1), '|s′⟩', 'raw c-ik backed small', 5, [1, 0.2]);
      at(dlAt(PI / 2, DL.R + 0.1), `|w*⟩ = |${G.target}⟩`, 'raw c-vi backed small', 8, [0.3, -1]);
      if (F.mode === 'post') {
        const arc = Array.from({ length: 41 }, (_, k) => dlAt(Gs.theta + (PI / 2 - Gs.theta) * k / 40, DL.R));
        sc.tube('g-geo', arc, { r: 0.016, color: P.violet });
        sc.ring(dlAt(Gs.theta), { color: P.ink, r: 9, normal: [0, 1, 0], key: 'prep' });
        sc.ring(dlAt(PI / 2), { color: P.violet, r: 10, normal: [0, 1, 0], key: 'postsel' });
        sc.bead(dlAt(F.phi), { color: P.cyan, r: 6, key: 'state' });
        at(dlAt(Gs.theta), cx ? L('一端：制备 |s⟩', 'one end: prepare |s⟩') : '|s⟩', 'raw c-ik backed small', 6, [1, 0.6]);
        at(dlAt(PI / 4), cx ? L(`另一端：后选择，成功率 1/${N}`, `other end: postselect, success 1/${N}`) : `Pr(E) = |⟨w*|s⟩|² = 1/${N}`, 'raw c-vi backed small', 9, [1, -0.4]);
      } else {
        const tip = dlAt(F.phi);
        if (F.phi > Gs.theta + 0.01) { const n2 = Math.max(2, Math.ceil((F.phi - Gs.theta) / 0.05)), trail = Array.from({ length: n2 + 1 }, (_, k) => dlAt(Gs.theta + (F.phi - Gs.theta) * k / n2, DL.R * 0.92)); sc.tube('g-trail', trail, { r: 0.012, color: P.cyan, alpha: 0.9 }); }
        sc.arrow(C, tip, { color: P.cyan, width: 3, headSize: 12 });
        const s = Math.sin(F.phi);
        sc.line([tip, [DL.x, DL.y, tip[2]]], { color: P.ink, width: 1.1, dash: [3, 3], alpha: 0.8 });
        if (Math.abs(s) > 0.01) sc.tube('g-proj', [C, [DL.x, DL.y + 0.0, DL.z + DL.R * s]], { r: 0.018, color: s > 0 ? P.violet : P.magenta });
        const tl = F.mode === 'race' ? `t = ${F.t}` : F.exact ? `t = ${F.t}` : `t ≈ ${fix(F.x, 2)} · ${F.half === 'oracle' ? L('神谕', 'oracle') : L('扩散', 'diffusion')}`;
        at(tip, cx ? L(`每次查询转 2θ · ${tl}`, `each query turns 2θ · ${tl}`) : `${tl} · (2t + 1)θ`, 'raw c-cy backed small', 9, [1, -0.5]);
        at(dlAt(Gs.theta, DL.R + 0.06), `|s⟩ · θ ≈ ${fix(Gs.theta * 180 / PI, 2)}°`, 'raw c-ik backed small', 4, [1, 0.6]);
      }
    }
    // the probability columns
    plinth('g-cols', [GC.x - 0.12, GC.yc - 0.12, -0.04], [GC.x + 0.12, GC.yg + 0.12, 0]);
    pushCol(g.cy, GC.x, GC.yc, GC.hx, GC.hx, Math.max(F.pCl * GC.H, 0.012));
    pushCol(g.vi, GC.x, GC.yg, GC.hx, GC.hx, Math.max(F.pG * GC.H, 0.012));
    sc.line([[GC.x - 0.12, GC.yc - GC.hx - 0.02, GC.H], [GC.x + 0.12, GC.yc - GC.hx - 0.02, GC.H]], { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.7 });
    const pg = F.mode === 'post' ? `= 1/${N}` : `≈ ${fix(F.pG, F.exact ? 4 : 3)}`;
    const pcTxt = F.mode === 'race' ? `${F.q}/${N}` : F.mode === 'grover' ? `${F.exact ? F.t : fix(F.x, 2)}/${N}` : F.mode === 'post' ? fix(F.pCl, 3) : `1/${F.span}`;
    at([GC.x, GC.yg, Math.max(F.pG * GC.H, 0.012)], F.mode === 'post' ? `Pr(E) ${pg}` : `${L('格罗弗', 'Grover')} P ${pg}`, 'raw c-vi backed small', 8, [1, -0.6]);
    at([GC.x, GC.yc, Math.max(F.pCl * GC.H, 0.012)], F.mode === 'post' ? `${L('重复', 'trials')} ${F.k}: ${pcTxt}` : F.mode === 'tree' ? `${L('窗口', 'window')} ${pcTxt}` : `${L('经典', 'classical')} ${pcTxt}`, 'raw c-cy backed small', 7, [1, 0.5]);
    if (F.mode === 'race') {
      const target = L(`目标 ${G.target}`, `target ${G.target}`);
      const status = F.hit ? L(`第 ${G.target + 1} 次命中`, `hit at query ${G.target + 1}`) : L('未查', 'unqueried');
      at([c42[0], c42[1], F.hit ? 0.34 : 0.014], `${target} · ${status}`, `raw ${F.hit ? 'c-vi' : 'c-dm'} backed small`, 9, [-0.6, -1]);
    } else if (F.mode === 'grover') at([c42[0], c42[1], Math.max(Math.abs(amp.a) * GB.H, 0.012)], `${L('目标振幅', 'target amplitude')} ${mn(fix(amp.a, 3))}`, 'raw c-vi backed small', 9, [-0.6, -1]);
    else if (F.mode === 'post') at([c42[0], c42[1], 0.06 + 0.44 * e], cx ? L('后选择只留目标', 'postselection keeps the target only') : `${G.target} · 1/${N} → 1`, 'raw c-vi backed small', 8, [-0.6, -1]);
    if (big) at(gbAt(7), L('每格 64 个态', '64 states per cell'), 'raw c-dm small', 3, [0.6, -1], true);
    polyGroups('g', g, P.ink);
    return grAnchor(lam);
  }

  /* -- scene 5: the α lanes (or the terraces from decision to counting) -- */
  function phAnchor(lam) {
    if (S.pview === 'terrace') { const c = CLASSES[3], h = TRC.tier[c.dec] + (TRC.tier[c.cnt] - TRC.tier[c.dec]) * smooth(lam); return [TRC.x0 + 3 * TRC.dx, 0, h + 0.07]; }
    return [ax(6 * clamp(lam, 0, 1)), -0.82, 0.1];
  }
  function drawPhase(Mx, at) {
    const lam = clamp(S.lam, 0, 1), cx = S.lens === 'cx', A = Mx.ph, g = roleMeshes();
    if (S.pview === 'terrace') {
      const e = smooth(lam);
      plinth('ph-terrace', [-1.32, -0.42, -0.04], [1.32, 0.42, 0]);
      for (const [name, z] of [['P · FP', TRC.tier.P], ['NP-complete', TRC.tier.NPC], ['#P-complete', TRC.tier['#P']]]) {
        sc.line([[-1.28, -0.32, z], [1.28, -0.32, z]], { color: P.ink, width: 1.1, dash: [4, 4], alpha: 0.55 });
        at([-1.28, -0.32, z], name, `raw ${z === TRC.tier.NPC ? 'c-mg' : z === TRC.tier['#P'] ? 'c-vi' : 'c-cy'} backed small`, 6, [-1, 0]);
      }
      CLASSES.forEach((c, k) => {
        const x = TRC.x0 + k * TRC.dx, h = TRC.tier[c.dec] + (TRC.tier[c.cnt] - TRC.tier[c.dec]) * e, cls = lam < 0.5 ? c.dec : c.cnt;
        pushCol(g[tierRole(cls)], x, 0, TRC.hx, TRC.hy, h);
        const lab = `${c.name} · ${cls === 'NPC' ? 'NP-c' : cls}`;
        at([x, 0, h], lab, `raw c-${tierRole(cls)} backed small`, 8 - k * 0.1, [k < 3 ? -0.3 : 0.3, -1]);
      });
      polyGroups('ph', g, P.ink);
      return phAnchor(lam);
    }
    const yl = PH.lanes;
    plinth('ph-floor', [PH.x0 - 0.08, -0.84, -0.04], [PH.x1 + 0.48, 0.8, 0]);
    for (const k of ['two', 'horn', 'xor']) pushSpan(g.cy, [PH.x0, yl[k] - PH.w, 0], [PH.x1, yl[k] + PH.w, PH.pz]);
    pushSpan(g.mg, [PH.x0, yl.three - PH.w, 0], [PH.x1, yl.three + PH.w, PH.nz - 0.002]);
    sc.surface('ph-ridge', (u, v) => [ax(u), yl.three + v * PH.w, PH.nz + 0.003 + ridge(u)], { u: [0, 6], v: [-1, 1], nu: 96, nv: 2, color: P.magenta, grid: { every: [16, 2], color: P.ink, alpha: 0.3 } });
    // proven threshold walls (2-SAT at 1, 3-XOR-SAT at 0.918) and the predicted one for 3-SAT
    for (const [lane, a] of [['two', TH.two], ['xor', TH.xor]]) pushSpan(g.ik, [ax(a) - 0.008, yl[lane] - PH.w - 0.03, 0], [ax(a) + 0.008, yl[lane] + PH.w + 0.03, 0.28]);
    const x3 = ax(TH.three), zt = PH.nz + ridge(TH.three) + 0.12;
    sc.line([[x3, yl.three - PH.w - 0.03, 0], [x3, yl.three - PH.w - 0.03, zt], [x3, yl.three + PH.w + 0.03, zt], [x3, yl.three + PH.w + 0.03, 0]], { color: P.ink, width: 1.6, dash: [5, 3] });
    const yb = yl.three + PH.w + 0.06, band = [[ax(TH.lo), yb, 0.005], [ax(TH.hi), yb, 0.005], [ax(TH.hi), yb, 0.72], [ax(TH.lo), yb, 0.72]];
    sc.fan(band, { fill: P.warn, alpha: 0.24, color: P.warn, width: 1.2 });
    // the seam P vs NP (OPEN)
    sc.line([[PH.x0, 0.4, 0.3], [PH.x1, 0.4, 0.3]], { color: P.warn, width: 1.6, dash: [6, 4], alpha: 0.9 });
    // the Klein64 instances
    const z32 = PH.nz + ridge(16 / 3) + 0.035, zx = PH.pz + 0.03;
    sc.bead([ax(16 / 3), yl.three, z32], { color: P.violet, r: 7, key: 'phi32' });
    sc.bead([ax(0.5), yl.xor, zx], { color: P.violet, r: 7, key: 'xor8' });
    // the counting towers: det (FP) and perm (#P-complete)
    const xt = PH.x1 + 0.27;
    pushCol(g.cy, xt, -0.36, 0.08, 0.08, 0.18);
    pushCol(g.vi, xt, 0.36, 0.08, 0.08, 0.7);
    // the α cursor
    const a = 6 * lam, xa = ax(a);
    sc.line([[xa, -0.8, 0.02], [xa, -0.8, 0.62], [xa, 0.76, 0.62]], { color: P.ink, width: 1.3, dash: [3, 3], alpha: 0.85 });
    // labels
    at([PH.x0, yl.two, PH.pz], cx ? L('2-SAT：蕴含图，线性时间', '2-SAT: implication graph, linear time') : '2-SAT · P', 'raw c-cy backed small', 7, [-1, -0.2]);
    at([PH.x0, yl.horn, PH.pz], cx ? L('Horn-SAT：单元传播', 'Horn-SAT: unit propagation') : 'Horn-SAT · P', 'raw c-cy backed small', 6, [-1, -0.2]);
    at([PH.x0, yl.xor, PH.pz], cx ? L('XOR-SAT：高斯商', 'XOR-SAT: Gaussian quotient') : 'XOR-SAT · P', 'raw c-cy backed small', 6, [-1, -0.2]);
    at([PH.x0, yl.three, PH.nz], cx ? L('3-SAT：NP 完全', '3-SAT: NP-complete') : '3-SAT · NP-c', 'raw c-mg backed small', 8, [-1, -0.2]);
    at([ax(TH.two), yl.two - PH.w, 0.28], `α${'<span class="ix">c</span>'} = 1`, 'raw c-ik backed small', 5, [0.3, 1]);
    at([ax(TH.xor), yl.xor, 0.28], '0.918', 'raw c-ik backed small', 4, [-0.6, -1]);
    at([x3, yl.three, zt], L('4.267 · 空腔预言', '4.267 · cavity'), 'raw c-ik backed small', 7, [-0.6, -1]);
    at([ax((TH.lo + TH.hi) / 2), yb, 0.72], '[3.52, 4.4898] · OPEN', 'raw c-wn backed small', 9, [0.4, -1]);
    at([PH.x0 + 0.25, 0.4, 0.3], 'P vs NP · OPEN', 'raw c-wn backed small', 7, [-0.3, -1]);
    at([ax(TH.three) - 0.3, yl.three, PH.nz + ridge(TH.three - 0.7)], L('易—难—易 · MODEL', 'easy–hard–easy · MODEL'), 'raw c-mg backed small', 3, [-0.6, -1]);
    at([ax(16 / 3), yl.three, z32], `Φ₃₂ · α = 16/3 · ${A.phi32.planted} ${L('个解', 'solution')}`, 'raw c-vi backed small', 9, [1, -0.6]);
    at([ax(0.5), yl.xor, zx], `${L('三个异或', '3 XOR')} · ${A.xor8.count} = 2³`, 'raw c-vi backed small', 7, [0.4, -1]);
    at([xt, 0.36, 0.7], cx ? L('积和式 · #P 完全', 'permanent · #P-complete') : 'perm · #P', 'raw c-vi backed small', 8, [1, -0.4]);
    at([xt, -0.36, 0.18], cx ? L('行列式 · 消元可算', 'determinant · by elimination') : 'det · FP', 'raw c-cy backed small', 6, [1, 0.4]);
    at([xa, -0.8, 0.62], `α = ${fix(a, 2)} · m = ${A.m}`, 'raw c-ik backed small', 10, [0.2, -1]);
    polyGroups('ph', g, P.ink);
    return phAnchor(lam);
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'quotient' ? qAnchor(lam) : S.scene === 'detperm' ? dpAnchor(lam) : S.scene === 'sat' ? satAnchor(lam) : S.scene === 'grover' ? grAnchor(lam) : phAnchor(lam));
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
    quotient: () => (S.qview === 'pinch'
      ? [['vi', L('对角 G = P（Q = 0）', 'diagonal G = P (Q = 0)')], ['mg', L('被抹去的相干 (1 − η)/8', 'erased coherence (1 − η)/8')], ['cy', L('判别率 1 − 7η/8', 'success 1 − 7η/8')]]
      : [['vi', L('Q = 0 的余数 · 命中', 'remainders Q = 0 · hit')], ['mg', L('Q ≠ 0 · 试过的候选', 'Q ≠ 0 · candidates tried')], ['cy', L('持见证核验', 'verification with w')], ['dm', L('抹去的幽灵', 'erased ghosts')]]),
    detperm: () => [['cy', L('正元 · 偶路径 · 正项', 'positive · even path · term')], ['mg', L('负元 · 奇路径 · 负项', 'negative · odd path · term')], ['vi', L('总和', 'total')]],
    sat: () => (S.sview === 'basins'
      ? [['vi', L('流向 42', 'climbs to 42')], ['mg', L('流向 21', 'climbs to 21')], ['vm', L('卡在对角', 'stuck on the diagonal')]]
      : [['vi', '42 · 32/32'], ['mg', L('21 · 违反的子句', '21 · violated clauses')], ['vm', '9k · 28/32'], ['cy', L('爬山路径 · 满足的子句', 'climb · satisfied clauses')]]),
    grover: () => (S.gmode === 'grover'
      ? [['vi', L('目标 |w*⟩', 'target |w*⟩')], ['cy', L('正振幅 · 态', 'positive amplitude · state')], ['mg', L('负振幅', 'negative amplitude')]]
      : S.gmode === 'tree' ? [['cy', L('地址窗口', 'address windows')], ['vi', L('目标与格罗弗命中率', 'target and Grover hit rate')]]
        : [['cy', L('经典查询 · 态', 'classical queries · state')], ['vi', L('目标与格罗弗命中率', 'target and Grover hit rate')], ['dm', L('未查', 'unqueried')]]),
    phase: () => (S.pview === 'terrace'
      ? [['cy', 'P · FP'], ['mg', 'NP-complete'], ['vi', '#P-complete']]
      : [['cy', 'P'], ['mg', 'NP-complete'], ['vi', L('Klein64 实例 · #P', 'Klein64 instances · #P')], ['wn', 'OPEN']])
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
    const cx = S.lens === 'cx', lam = clamp(S.lam, 0, 1);
    let big, sub2;
    if (S.scene === 'quotient') {
      const A = Mx.qa;
      if (S.qview === 'pinch') {
        big = `η = ${fix(lam, 2)} · 1 − 7η/8 ${lam >= 1 ? `= ${A.pinch.success.eta1}` : lam <= 0 ? '= 1' : `≈ ${fix(1 - 7 * lam / 8, 3)}`} · 1/8 + 7/8 = 1`;
        sub2 = cx ? L('抹去时间商就是去掉副对角相干：8 个沃尔什态只剩 1/8 的判别率', 'erasing the time quotient removes the off-diagonal coherences: the 8 Walsh states keep a success of 1/8')
          : `${A.word} = ${A.unit} · ${L('对角 G = P 恰是 Q = 0', 'the diagonal G = P is exactly Q = 0')}`;
        sub2 += lamNote(lam, '相干完整', 'coherence intact');
      } else {
        big = `${A.word} = ${A.quad} = ${A.unit} · Q = ${A.Qbits} · R = ${A.Rbits} · 1 vs ${A.tries}/8`;
        sub2 = cx ? L('持见证顺向核验是多项式的；抹去 Q 之后逆向重构要在 2ⁿ 个候选里找', 'forward verification with the witness is polynomial; once Q is erased, reconstruction searches 2ⁿ candidates')
          : `${QT}ₖ = 2Qₖ + Rₖ · 64 → 8 · ${L('核验', 'verify')} 3 ${L('步', 'steps')} · ${L('重构', 'reconstruct')} ${A.tries}/8`;
        sub2 += lamNote(lam, '晶格未折叠', 'the lattice is unfolded');
      }
    } else if (S.scene === 'detperm') {
      const D = Mx.dp, F = dpFrame(lam);
      const { singularColumn } = D.elimination;
      const stopped = F.mode === 'elim' && singularColumn !== null && (!F.K || lam === 1);
      if (F.mode === 'product') big = `det(AB) = ${mn(D.det.AB)} ${D.detMultiplicative ? '=' : '≠'} (${mn(D.det.A)})(${mn(D.det.B)}) · perm(AB) = ${mn(D.perm.AB)} ${D.permMultiplicative ? '=' : '≠'} ${mn(D.perm.product)}`;
      else if (F.mode === 'elim') big = `det: ${mn(D.det.A)} ${L('不变', 'unchanged')} · perm: ${mn(D.perm.A)} → ${mn(D.elimination.permU)}`;
      else big = `det(A) = ${mn(D.det.A)} · perm(A) = ${mn(D.perm.A)} · ${D.n}! = ${perms(D.n).length} ${L('条路径', 'paths')}`;
      sub2 = cx ? L('带号的 det 是乘法同态，消元保持它；不带号的 perm 在乘积与消元下都破缺', 'the signed det is a multiplicative homomorphism that elimination preserves; the signless perm breaks under products and under elimination')
        : F.mode === 'product' ? `B(t) = (1 − t)I + tB · t = ${fix(lam, 2)} · det ${fnum(F.det)} vs ${fnum(F.detRef)} · perm ${fnum(F.perm)} vs ${fnum(F.permRef)}`
          : F.mode === 'elim' ? (F.K ? `${L('第', 'step')} ${Math.min(F.K, F.step + (F.frac > 1 - 1e-9 ? 1 : 0) + (F.frac > 1e-9 && F.frac < 1 - 1e-9 ? 1 : 0))}/${F.K}${L(' 步', '')} · det ${fnum(F.det)} · perm ${fnum(F.perm)}`
            : stopped ? '' : L('已是上三角：没有消元步', 'already upper triangular: no elimination step'))
            : `${L('已加', 'added')} ${Math.floor(F.revealed + 1e-9)}/${perms(D.n).length} · det ${fnum(F.det)} · perm ${fnum(F.perm)}`;
      if (stopped) {
        const status = L(`第 ${singularColumn} 列没有可用主元，消元停止`, `Elimination stopped at column ${singularColumn} with no available pivot`);
        sub2 = sub2 ? `${sub2} · ${status}` : status;
      }
      sub2 += lamNote(lam, F.mode === 'product' ? 'B(0) = I' : F.mode === 'elim' ? '原矩阵 A' : '一项未加', F.mode === 'product' ? 'B(0) = I' : F.mode === 'elim' ? 'the matrix A' : 'no term yet');
    } else if (S.scene === 'sat') {
      const SA = Mx.sa;
      big = `Φ₃₂ · 42: ${SA.sat42}/32 · 21: ${SA.sat21}/32 · ${L('21 的邻点', 'neighbours of 21')} 29/32`;
      if (S.sview === 'moat') {
        const pr = satProbe(lam), score = SCORE[pr.focus];
        if (cx) {
          let higher = 0, equal = 0, lower = 0;
          for (const w of pr.nb) {
            if (SCORE[w] > score) higher++;
            else if (SCORE[w] === score) equal++;
            else lower++;
          }
          sub2 = L(`赋值 ${pr.focus} (${score}/32) 的单比特邻点中，${higher} 个更高、${equal} 个同分、${lower} 个更低`,
            `The one-bit neighbours of ${pr.focus} (${score}/32) have ${higher} higher scores, ${equal} ties and ${lower} lower scores`);
        } else {
          sub2 = `${pr.focus}: ${score}/32 · ${L('邻点', 'neighbours')} ${pr.nb.slice(0, pr.k).map((v) => `${v}:${SCORE[v]}`).join(' ') || '—'}`;
        }
      } else if (S.sview === 'basins') sub2 = cx ? L('多数起点被 21 吸走或卡在对角上', 'most starts are drawn into 21 or stuck on the diagonal') : `${L('终点', 'ends')}: 42 × ${SA.basins[42]} · 21 × ${SA.basins[21]} · 9k × ${SA.basins.stuck}`;
      else {
        const W = satWalk(lam), end = W.path[W.path.length - 1], score = SCORE[end];
        sub2 = cx ? L(`单比特爬山从 ${W.start} 出发，停在 ${end} (${score}/32)。翻转任一位都不能提高得分`,
          `One-bit climbing from ${W.start} ends at ${end} (${score}/32). Flipping any one bit cannot improve the score`)
          : `${W.path.join(' → ')} (${score}/32) · ${L('最陡上升，同分取最低位', 'steepest ascent, ties to the lowest bit')}`;
      }
      sub2 += lamNote(lam, S.sview === 'moat' ? '一个邻点也没翻' : '小球在起点', S.sview === 'moat' ? 'no neighbour flipped yet' : 'the walker is at the start');
    } else if (S.scene === 'grover') {
      const G = GSPEC[S.gn], Gs = Mx.gs, F = grFrame(lam);
      if (F.mode === 'race') big = `q = ${F.q} · ${L('经典', 'classical')} ${F.hit ? L(`第 ${G.target + 1} 次命中`, `hit at ${G.target + 1}`) : `${F.q}/${G.N}`} · ${L('格罗弗', 'Grover')} t = ${F.t} · P ≈ ${fix(F.pG, 4)}`;
      else if (F.mode === 'grover') big = `t = ${F.exact ? F.t : `≈ ${fix(F.x, 2)}`} · P ≈ ${F.exact ? Gs.pDec[F.t] : fix(F.pG, 4)} · t* = ${Gs.tStar}`;
      else if (F.mode === 'post') big = `Pr(E) = |⟨w*|s⟩|² = 1/${G.N} · ${L('期望重复', 'expected trials')} ${G.N}`;
      else big = `${L('树路由', 'tree routing')} ${G.n} ${L('步', 'steps')} · ${L('格罗弗', 'Grover')} t* = ${Gs.tStar}${G.N === 64 ? ' · 6 = 6' : ` · P(12) ≈ ${Gs.pDec[12]}`}`;
      sub2 = cx ? (F.mode === 'post' ? L('PostBQP：两端锁定的测地线一步到位，代价是 1/N 的后选择', 'PostBQP: the geodesic locked at both ends arrives in one step, at the price of a 1/N postselection')
        : F.mode === 'tree' ? L('地址给出时 log₂N 步即可：这是 P 的一侧', 'with the address given, log₂N steps suffice: the P side')
          : L('经典 O(N) · 格罗弗 O(√N)：BQP 的平方根加速，不是指数加速', 'classical O(N) · Grover O(√N): a square-root speed-up in BQP, not an exponential one'))
        : `sin θ = 1/√${G.N} · ${L('每次查询转', 'each query turns')} 2θ · aₜ² + ${G.N - 1}bₜ² = ${G.N}·${G.M}²ᵗ ${Gs.conserved ? '✓' : '✗'}`;
      sub2 += lamNote(lam, F.mode === 'race' ? '尚未查询' : F.mode === 'post' ? '态在 |s⟩' : F.mode === 'tree' ? '整个地址空间' : 't = 0', F.mode === 'race' ? 'no query yet' : F.mode === 'post' ? 'the state is at |s⟩' : F.mode === 'tree' ? 'the whole address space' : 't = 0');
    } else {
      const A = Mx.ph;
      if (S.pview === 'terrace') { big = `∃ → # · 2-SAT, Horn: P → #P · XOR, det: FP · 3-SAT: NPC → #P`; sub2 = cx ? L('判定到计数：只有仿射的 XOR 与行列式留在多项式时间', 'decision to counting: only affine XOR and the determinant stay polynomial') : L('谢弗二分（判定）与 Creignou–Hermann 二分（计数）', 'Schaefer’s dichotomy (decision) and the Creignou–Hermann dichotomy (counting)'); sub2 += lamNote(lam, '判定版本', 'decision versions'); }
      else {
        big = `α = ${fix(A.alpha, 2)} · m = ${A.m} · 64(7/8)ᵐ ${A.E3show}`;
        sub2 = cx ? L('P 与 NP 的分界是开放问题；3-SAT 阈值的确切值也未证', 'the boundary between P and NP is open; the exact 3-SAT threshold is unproved too')
          : `n = 6 · 2-SAT 64(3/4)ᵐ ${A.E2show} · XOR 64/2ᵐ ${A.EXshow}`;
        sub2 += lamNote(lam, 'α = 0', 'α = 0');
      }
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene]().map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    quotient: ['核验对重构', 'Verify against reconstruct'],
    detperm: ['det 与 perm', 'det and perm'],
    sat: ['子句满足数', 'Clauses satisfied'],
    grover: ['命中率', 'Hit rate'],
    phase: ['期望解数（n = 6）', 'Expected solutions (n = 6)']
  };
  const NOTES_RO = {
    quotient: [`页面对 64 个字逐个核对莫顿位 2gₖ + pₖ、重标位 ${QT}ₖ = 2(gₖ ⊕ pₖ) + pₖ = 2Qₖ + Rₖ 与 (Q, R) ↦ w 的互逆，数出 Q = 0 的 8 个字、8 个各含 8 个字的余数纤维，并核对 w ↦ |Q ⊕ R⟩⟨R| 是 64 个矩阵单元的双射；ρ₀ = J₈/8 的对角与副对角质量用 BigInt 相加。晶格的折叠、候选的柱与 η 的连续变化是画法（MODEL）。`, `The page checks the Morton digits 2gₖ + pₖ, the relabelled digits ${QT}ₖ = 2(gₖ ⊕ pₖ) + pₖ = 2Qₖ + Rₖ and the inverse (Q, R) ↦ w for each of the 64 words, counts the 8 words with Q = 0 and the 8 remainder fibres of 8 words each, and checks that w ↦ |Q ⊕ R⟩⟨R| is a bijection onto the 64 matrix units; the diagonal and off-diagonal masses of ρ₀ = J₈/8 are added in BigInt. The folding of the lattice, the candidate columns and the continuous η are drawing choices (MODEL).`],

    detperm: ['det 与 perm 用 BigInt 算三遍：莱布尼茨展开、Bareiss 无分数消元（det）与 Ryser 的 2ⁿ 子集公式（perm），三者逐个核对；消元只做行加法，乘数是 BigInt 精确分数，每一步的 det 都与 det A 核对。t 与 λ 之间的连续插值用 IEEE-754 浮点（标 ≈，MODEL）；柱高与路径层次是画法。', 'det and perm are computed three ways in BigInt, the Leibniz expansion, Bareiss fraction-free elimination (det) and Ryser’s 2ⁿ-subset formula (perm), and checked against each other; the elimination uses row additions only, with exact BigInt fractions as multipliers, and every step’s det is checked against det A. The continuous interpolation in t and λ uses IEEE-754 floating point (tagged ≈, MODEL); column heights and path layers are drawing choices.'],
    sat: ['32 条子句在 64 个赋值上逐条求值（整数）：唯一的 32/32 是 42，21 得 30/32；直方图、严格与非严格局部极大、64 个起点的最陡爬山终点都由穷举得出。柱高按违反条数画，小球的滑动是画法（MODEL）。', 'The 32 clauses are evaluated on each of the 64 assignments (integers): the only 32/32 is 42 and 21 scores 30/32; the histogram, the strict and weak local maxima and the ends of steepest ascent from all 64 starts come from the exhaustion. Column heights follow the violated count, and the sliding of the walker is a drawing choice (MODEL).'],
    grover: ['读数里的整数步是精确值：aₜ、bₜ 用 BigInt 递推，逐步核对 aₜ² + (N − 1)bₜ² = N·M²ᵗ，命中率是精确分数（N = 64 时约到最简），首峰 t* 由相邻分数的精确比较得出。半步（神谕、扩散）之间的转动与圆盘角度用 IEEE-754 浮点（标 ≈，MODEL）；经典顺序扫描的命中位置与树的窗口是整数。', 'Readouts at whole steps are exact: aₜ and bₜ follow the recurrence in BigInt, aₜ² + (N − 1)bₜ² = N·M²ᵗ is checked at every step, the hit rate is an exact fraction (reduced for N = 64), and the first peak t* comes from exact comparisons of neighbouring fractions. The turning between half steps (oracle, diffusion) and the dial angles use IEEE-754 floating point (tagged ≈, MODEL); the hit position of the classical sequential scan and the tree windows are integers.'],
    phase: ['期望解数 64(7/8)ᵐ、64(3/4)ᵐ 与 64/2ᵐ 是 BigInt 精确分数；三个异或方程的解由 64 个赋值穷举得出，GF(2) 秩用整数消元算出；Φ₃₂ 的唯一解来自子句穷举。阈值 1、0.918、4.267 与严格界 3.52、4.4898 是文献值（ARGUED），4.267 是非严格的空腔预言，确切值 OPEN；台面、隆起与阶梯是示意（MODEL）。', 'The expected numbers of solutions 64(7/8)ᵐ, 64(3/4)ᵐ and 64/2ᵐ are exact BigInt fractions; the solutions of the three XOR equations come from exhausting the 64 assignments and the GF(2) rank from integer elimination; the unique solution of Φ₃₂ comes from the clause exhaustion. The thresholds 1, 0.918 and 4.267 and the rigorous bounds 3.52 and 4.4898 are literature values (ARGUED), 4.267 being a non-rigorous cavity prediction with the exact value OPEN; the terraces, the ridge and the steps are schematic (MODEL).']
  };
  const FORMULA = {
    quotient: `W₄ = Σ(2gₖ + pₖ)4ᵏ · ${QT}ₖ = 2Qₖ + Rₖ · Q = G ⊕ P = 0: 8 · 64 − 8 = 56 · n vs 2ⁿ · 1 − 7η/8`,
    detperm: 'det A = Σ<span class="ix">σ</span> sgn(σ)∏ A<span class="ix">i,σ(i)</span> · perm A = Σ<span class="ix">σ</span> ∏ A<span class="ix">i,σ(i)</span> · det(AB) = det A·det B',
    sat: 'yᵢ = ((w ⊕ 21) ≫ i) &amp; 1 · 2 + 12 + 18 = 32 · 42: 32 · 21: 30 · 9k: 28',
    grover: 'aₜ₊₁ = (M − 1)aₜ + (2M − 1)bₜ · bₜ₊₁ = −aₜ + (M − 1)bₜ · P = aₜ²/(N·M²ᵗ)',
    phase: 'E[#sol] = 2ⁿ(7/8)ᵐ · 2ⁿ(3/4)ᵐ · 2ⁿ(1/2)ᵐ · α<span class="ix">c</span>: 1 · 0.918 · 4.267 (OPEN)'
  };
  const CTL_NOTES = {
    quotient: ['λ 折叠晶格并推进核验与搜索（或推动去相干 η = λ）。右上角选晶格或矩阵单元，以及焦点字 42、21、63。', 'λ folds the lattice and advances verification and search (or drives the dephasing η = λ). Top right, choose the lattice or the matrix units, and the focus word 42, 21 or 63.'],
    detperm: ['λ 推动 B(t)、消元或逐项求和。右上角选模式与阶数；下面可以改 A、B 的整数元。', 'λ drives B(t), the elimination or the term-by-term sum. Top right, choose the mode and the size; below, edit the integer entries of A and B.'],
    sat: ['λ 让小球爬山（或逐个翻转比特）。右上角选视图与起点。', 'λ walks the climber (or flips the bits in turn). Top right, choose the view and the start.'],
    grover: ['λ 是查询预算、格罗弗步数、后选择进度或树的层数；下面的整数滑杆直接选步数。右上角选模式与 N。', 'λ is the query budget, the Grover step count, the postselection progress or the tree level; the integer slider below picks the step directly. Top right, choose the mode and N.'],
    phase: ['λ 推动 α = 6λ（或从判定变到计数）。右上角选视图。', 'λ drives α = 6λ (or moves from decision to counting). Top right, choose the view.']
  };
  const PILLS = {
    quotient: () => `Q = <strong>${quotientAudit(S.qword).Qbits}</strong>`,
    detperm: () => { const D = detPermAudit(MATS[nNow()].A, MATS[nNow()].B); return `perm(AB) <strong>${mn(D.perm.AB)}</strong>`; },
    sat: () => '42 <strong>32/32</strong>',
    grover: () => `t* <strong>${groverSeries(Number(S.gn)).tStar}</strong>`,
    phase: () => '3-SAT <strong>4.267?</strong>'
  };
  /* the 8 × 8 badge grid */
  const gridEl = $('grid64');
  const badges = Array.from({ length: 64 }, (_, k) => { const b = document.createElement('span'); b.className = 'b'; b.textContent = String(k); gridEl.appendChild(b); return b; });
  function drawGrid(Mx) {
    let label, list, count = 64, cls = () => 'dm', txt = (k) => String(k);
    const lam = clamp(S.lam, 0, 1);
    if (S.scene === 'quotient') {
      const A = Mx.qa, fib = new Set(A.fibre);
      if (S.qview === 'pinch') {
        const wAt = (k) => wordOf((k >> 3) ^ (k & 7), k & 7);
        txt = (k) => String(wAt(k));
        cls = (k) => { const w = wAt(k), diag = (k >> 3) === (k & 7); return `${diag ? 'vi on' : lam < 0.995 ? 'mg on' : 'dm'}${w === A.word ? ' sel' : ''}`; };
        label = L('8 × 8 矩阵单元 |G⟩⟨P|（行 G，列 P）里的字：紫色对角 Q = 0，品红副对角', 'the words in the 8 × 8 matrix units |G⟩⟨P| (row G, column P): violet diagonal Q = 0, magenta off-diagonal');
        list = `${A.word} = ${A.unit} · ${L('对角', 'diagonal')} ${setStr(A.kept)}`;
      } else {
        cls = (w) => `${qOf(w) === 0 ? 'vi on' : fib.has(w) ? 'mg on' : 'dm'}${w === A.word ? ' sel' : ''}`;
        label = L('64 个字：紫色是 Q = 0 的 8 个余数，品红是焦点字所在余数纤维的其余原像', 'the 64 words: violet the 8 remainders with Q = 0, magenta the other preimages in the fibre of the focus word');
        list = `R = ${A.Rbits}: ${setStr(A.fibre)}`;
      }
    } else if (S.scene === 'detperm') {
      const n = nNow(), ps = perms(n), F = dpFrame(lam), m = ps.length;
      count = 16;
      txt = (k) => { const row = k >> 3, c = k & 7; if (c === 7) return fnum(row ? F.perm : F.det, 1).replace('≈ ', '≈'); if (c >= m) return '·'; const v = row ? F.prods[c] : F.detTerms[c]; return k < 8 && c >= Math.ceil(F.revealed - 1e-9) ? '·' : fnum(v, 1).replace('≈ ', '≈'); };
      cls = (k) => { const row = k >> 3, c = k & 7; if (c === 7) return 'vi on'; if (c >= m || c >= Math.ceil(F.revealed - 1e-9)) return 'dm'; const v = row ? F.prods[c] : F.detTerms[c]; return Math.abs(v) < 1e-9 ? 'dm' : v > 0 ? 'cy on' : 'mg on'; };
      label = L(`上行：det 的 ${m} 项与总和；下行：perm 的 ${m} 项与总和`, `top row: the ${m} terms of det and the total; bottom row: the ${m} terms of perm and the total`);
      list = ps.map(({ p, s }) => `${s > 0 ? '+' : '−'}(${p.map((j) => j + 1).join('')})`).join(' ');
    } else if (S.scene === 'sat') {
      const fw = satFocus(lam), SA = Mx.sa;
      txt = (w) => String(SCORE[w]);
      cls = (w) => { let c; if (S.sview === 'basins') { const e = SA.endOf[w]; c = e === 42 ? 'vi on' : e === 21 ? 'mg on' : 'vm on'; } else c = w === 42 ? 'vi on' : w === 21 ? 'mg on' : WEAK.has(w) ? 'vm on' : 'dm'; return `${c}${w === fw ? ' sel' : ''}`; };
      label = L('64 个赋值的满足数（格 w：行 = 高三位，列 = 低三位）', 'the scores of the 64 assignments (cell w: row = high three bits, column = low three bits)');
      list = `${L('直方图', 'histogram')} ${Object.entries(SA.histogram).map(([s, c]) => `${s}:${c}`).join(' ')}`;
    } else if (S.scene === 'grover') {
      const G = GSPEC[S.gn], F = grFrame(lam), big = G.N === 4096;
      if (F.mode === 'race') cls = (k) => (k === 42 ? (F.hit ? 'vi on sel' : 'vi sel') : (big ? F.q > 64 * k : k < F.q) ? 'cy on' : 'dm');
      else if (F.mode === 'grover') { const b = Math.cos(F.phi); cls = (k) => (k === 42 ? 'vi on sel' : b >= 0 ? 'cy on' : 'mg on'); }
      else if (F.mode === 'post') cls = (k) => (k === 42 ? 'vi on sel' : lam < 0.98 ? 'cy on' : 'dm');
      else { const sl = F.k <= 6 ? (() => { const span = 64 >> F.k, lo = Math.floor(42 / span) * span; return [lo, lo + span - 1]; })() : [42, 42]; cls = (k) => (k === 42 ? 'vi on sel' : k >= sl[0] && k <= sl[1] ? 'cy on' : 'dm'); }
      label = big ? L('64 个块（每块 64 个态），紫色是含目标 2730 的块 42', 'the 64 blocks (64 states each), violet the block 42 holding the target 2730') : L('64 个地址，紫色是目标 42', 'the 64 addresses, violet the target 42');
      list = F.mode === 'race' ? `q = ${F.q} · ${F.hit ? L('经典已命中', 'classical hit') : L('经典未命中', 'classical miss')}` : F.mode === 'grover' ? `t = ${F.exact ? F.t : fix(F.x, 2)}` : F.mode === 'post' ? `${L('重复', 'trials')} k = ${F.k}` : `${L('层', 'level')} ${F.k} · ${F.span}`;
    } else {
      const xs = new Set(XOR8);
      cls = (w) => (w === 42 ? 'vi on sel' : xs.has(w) ? 'cy on' : 'dm');
      label = L('64 个赋值：青色是三个异或方程的 8 个解，紫色的 42 同时是 Φ₃₂ 的唯一解', 'the 64 assignments: cyan the 8 solutions of the three XOR equations, violet 42, also the unique solution of Φ₃₂');
      list = `${setStr(XOR8)} · 2⁶⁻³ = ${XOR8.length}`;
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
  const setData = (el, o) => { for (const [k, v] of Object.entries(o)) { const s = String(v); if (el.dataset[k] !== s) el.dataset[k] = s; } };
  function drawText(Mx) {
    const cx = S.lens === 'cx', lam = clamp(S.lam, 0, 1), A = Mx.qa, D = Mx.dp, SA = Mx.sa, Gs = Mx.gs, PHA = Mx.ph, G = GSPEC[S.gn];
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'quotient') { key = S.qview === 'pinch' ? `1 − 7η/8 ${lam >= 1 ? '= 1/8' : lam <= 0 ? '= 1' : `≈ ${fix(1 - 7 * lam / 8, 3)}`}` : `1 vs ${A.tries}/8`; ksub = ` · ${A.unit} · Q = ${A.Qbits} · R = ${A.Rbits}`; }
    else if (S.scene === 'detperm') { key = `${mn(D.det.AB)} · ${mn(D.perm.AB)}`; ksub = ` · ${D.permMultiplicative ? '=' : '≠'} ${mn(D.perm.product)}`; }
    else if (S.scene === 'sat') { const fw = satFocus(lam); key = `${fw}: ${SCORE[fw]}/32`; ksub = ` · 42: ${SA.sat42} · 21: ${SA.sat21}`; }
    else if (S.scene === 'grover') { const F = grFrame(lam); key = F.mode === 'post' ? `1/${G.N}` : F.mode === 'grover' && !F.exact ? `≈ ${fix(F.pG, 4)}` : fix(F.pG, 6); ksub = ` · t* = ${Gs.tStar} · ${L('经典', 'classical')} ${G.target + 1}`; }
    else { key = PHA.E3show.replace(/^= /, ''); ksub = ` · α = ${fix(PHA.alpha, 2)} · m = ${PHA.m}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    drawGrid(Mx);
    // the five rows are always filled (tests read them in any scene)
    const qL = qLive(lam);
    $('roQuot').innerHTML = `${A.word} = ${A.quad} · Q = ${A.Qbits} · R = ${A.Rbits} · ${A.unit} · ${L('核验', 'verify')} 3 · ${L('重构', 'reconstruct')} ${A.tries}/8 · ${L('保留', 'kept')} ${A.keptCount} · ${L('抹去', 'erased')} ${A.erased}`;
    setData($('roQuot'), { word: A.word, q: A.Qbits, r: A.Rbits, g: A.G, p: A.P, tries: A.tries, verify: 3, kept: A.keptCount, erased: A.erased, checks: qL.checks });
    $('roDet').innerHTML = `det A = ${mn(D.det.A)}, B = ${mn(D.det.B)}, AB = ${mn(D.det.AB)} ${D.detMultiplicative ? '=' : '≠'} ${mn(D.det.product)} · perm A = ${mn(D.perm.A)}, B = ${mn(D.perm.B)}, AB = ${mn(D.perm.AB)} ${D.permMultiplicative ? '=' : '≠'} ${mn(D.perm.product)} · Bareiss ${D.bareissAgrees ? '✓' : '✗'} · Ryser ${D.ryserAgrees ? '✓' : '✗'} · perm ≡ det (mod 2) ${D.parity ? '✓' : '✗'}${D.cayleyHamilton ? ` · A² − ${mn(D.cayleyHamilton.trace)}A + (${mn(D.cayleyHamilton.det)})I = 0 ${D.cayleyHamilton.zero ? '✓' : '✗'}` : ''}`;
    setData($('roDet'), { n: D.n, detA: D.det.A, detB: D.det.B, detAb: D.det.AB, detProduct: D.det.product, permA: D.perm.A, permB: D.perm.B, permAb: D.perm.AB, permProduct: D.perm.product, permU: D.elimination.permU });
    const fw = satFocus(lam);
    $('roSat').innerHTML = `42: ${SA.sat42}/32 · 21: ${SA.sat21}/32 · ${L('21 的邻点', 'neighbours of 21')} ${SA.neighbours21.map(([, s]) => s).join(', ')} · ${L('焦点', 'focus')} ${fw}: ${SCORE[fw]}/32 · ${L('互异子句', 'distinct clauses')} ${SA.distinct}`;
    setData($('roSat'), { sat42: SA.sat42, sat21: SA.sat21, clauses: SA.count, distinct: SA.distinct, focus: fw, focusSat: SCORE[fw] });
    const F = grFrame(S.scene === 'grover' ? lam : 1), ga = groverAudit(G.N, F.mode === 'grover' ? (F.exact ? F.t : Math.floor(F.x)) : F.mode === 'race' ? F.t : 0);
    const steps = F.mode === 'race' ? `q = ${F.q}, t = ${F.t}` : F.mode === 'grover' ? (F.exact ? `t = ${F.t}` : `t ≈ ${fix(F.x, 2)}`) : F.mode === 'post' ? `k = ${F.k}` : `${L('层', 'level')} ${F.k}`;
    $('roGrover').innerHTML = `N = ${G.N} · t* = ${Gs.tStar} · P(t*) = ${ga.PstarFrac ? `${ga.PstarFrac} ≈ ` : ''}${ga.Pstar} · ${L('经典', 'classical')} ${G.target + 1} · ${L('树', 'tree')} ${G.n} · ${L('当前', 'now')} ${steps}, P ${F.mode === 'post' ? `= 1/${G.N}` : `≈ ${fix(F.pG, 6)}`}`;
    setData($('roGrover'), { n: G.N, mode: F.mode, t: F.mode === 'grover' ? (F.exact ? F.t : fix(F.x, 3)) : F.t != null ? F.t : '', q: F.q != null ? F.q : '', tStar: Gs.tStar, pStar: ga.Pstar, p: fix(F.pG, 6), exact: String(!!F.exact), classicalHit: G.target + 1 });
    $('roPhase').innerHTML = `α = ${fix(PHA.alpha, 2)} · m = ${PHA.m} · 64(7/8)ᵐ ${PHA.E3show} · 64(3/4)ᵐ ${PHA.E2show} · 64/2ᵐ ${PHA.EXshow} · Φ₃₂: 7³²/2⁹⁰ ≈ ${PHA.phi32.E3dec}, ${L('植入解', 'planted')} ${PHA.phi32.planted} · XOR: ${PHA.xor8.count} = 2⁶⁻${PHA.xor8.rank}`;
    setData($('roPhase'), { alpha: fix(PHA.alpha, 4), m: PHA.m, e3: PHA.E3, e2: PHA.E2, ex: PHA.EX, xor: PHA.xor8.count });
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = cx ? '<span class="zh">复杂性读法</span><span class="en">COMPLEXITY READING</span>' : '<span class="zh">精确代数透镜</span><span class="en">EXACT ALGEBRA LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
    syncChoiceButtons();
    syncControls();
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const A = quotientAudit('42'), A21 = quotientAudit('21'), A63 = quotientAudit('63'), D2 = detPermAudit(MAT0[2].A, MAT0[2].B), D3 = detPermAudit(MAT0[3].A, MAT0[3].B), SA = satAudit(), g64 = groverAudit(64, 6), g4k = groverAudit(4096, 50), PH6 = phaseAudit(16 / 3);
    const hist = Object.entries(SA.histogram).map(([s, c]) => `${s}:${c}`).join(' ');
    const zh = {
      quotient: `64 个字${A.identity ? `都满足 ${QT}ₖ = 2(gₖ ⊕ pₖ) + pₖ = 2Qₖ + Rₖ 且 (Q, R) ↦ w 互逆` : '核对失败'}，${A.bijective ? 'w ↦ |Q ⊕ R⟩⟨R| 是 64 个矩阵单元的双射' : '双射核对失败'}；Q = 0 的字 ${setStr(A.kept)}（${A.keptCount} 个），抹去 ${A.erased} 个；8 个余数纤维${A.fibresOfEight ? '各 8 个字' : '核对失败'}；42：Q = ${A.Qbits}，R = ${A.Rbits}，${A.unit}，纤维 ${setStr(A.fibre)}，按 Q 依次试到第 ${A.tries} 个；21：${A21.unit}，Q = ${A21.Qbits}，第 ${A21.tries} 个；63：${A63.unit}，Q = ${A63.Qbits}，第 ${A63.tries} 个；ρ₀ = J₈/8 的对角质量 ${A.pinch.kept} + 副对角 ${A.pinch.discarded} = ${A.pinch.sum}；1 − 7η/8 在 η = 1、1/2、0 取 ${A.pinch.success.eta1}、${A.pinch.success.etaHalf}、${A.pinch.success.eta0}`,
      detperm: `A = [[1, 2], [3, 4]]、B = [[2, 1], [1, 3]]：det ${D2.det.A}、${D2.det.B}、AB ${D2.det.AB}${D2.detMultiplicative ? ' = 乘积' : ''}；perm ${D2.perm.A}、${D2.perm.B}、AB ${D2.perm.AB}，乘积 ${D2.perm.product}，差 ${D2.permGap}；行消元 ${D2.elimination.steps.map((s) => `R${sub(s.row)} − (${mn(s.multiplier)})R${sub(s.pivotRow)}`).join('、')} 后 U = [${D2.elimination.U.map((r) => `[${r.map(mn).join(', ')}]`).join(', ')}]，det ${D2.elimination.detInvariant ? '处处为 ' + mn(D2.det.A) : '核对失败'}，perm ${mn(D2.perm.A)} → ${mn(D2.elimination.permU)}；凯莱—哈密顿 A² − 5A − 2I ${D2.cayleyHamilton.zero ? '= 0' : '≠ 0'}；3 × 3 例子 det ${mn(D3.det.A)}、${D3.det.B}，perm ${D3.perm.A}、${D3.perm.B}，AB 的 det ${mn(D3.det.AB)}、perm ${D3.perm.AB}（乘积 ${D3.perm.product}）；莱布尼茨、Bareiss、Ryser ${D2.bareissAgrees && D2.ryserAgrees && D3.bareissAgrees && D3.ryserAgrees ? '三法一致' : '不一致'}，perm ≡ det (mod 2) ${D2.parity && D3.parity ? '成立' : '不成立'}`,
      sat: `${SA.count} 条子句${SA.distinct === SA.count ? '两两互异' : '有重复'}${SA.threeVars ? '、各含 3 个不同变元' : ''}；满分 32/32 只有 ${setStr(SA.unique)}；21 得 ${SA.sat21}，邻点 ${SA.neighbours21.map(([v, s]) => `${v}:${s}`).join(' ')}；42 的邻点 ${SA.neighbours42.map(([v, s]) => `${v}:${s}`).join(' ')}；直方图 ${hist}；严格局部极大 ${setStr(SA.strictMaxima)}，非严格 ${setStr(SA.weakMaxima)}${SA.diagonalIsWeak ? '（恰是对角 9k）' : ''}；最陡爬山终点 42 × ${SA.basins[42]}、21 × ${SA.basins[21]}、对角 × ${SA.basins.stuck}；7 → ${SA.paths[7].slice(1).join(' → ')}，56 → ${SA.paths[56].slice(1).join(' → ')}`,
      grover: `N = 64：守恒律${g64.conserved ? '逐步成立' : '失败'}，命中率${g64.rising ? '从 1/64 单调升到' : '非单调到'} t* = ${g64.tStar} 的 ${g64.PstarFrac} ≈ ${g64.Pstar}（a₆ = ${g64.aStar}，b₆ = ${mn(g64.bStar)}），t = 7 回落到 ${g64.after}；经典顺序扫描第 ${g64.classicalHit} 次命中，树路由 ${g64.treeSteps} 步；N = 4096：t = 12 时 ${g4k.P12}${g4k.P12below015 ? ' &lt; 0.15' : ''}，首峰 t* = ${g4k.tStar} 处 ${g4k.Pstar}，t = 51 回落到 ${g4k.after}，经典 ${g4k.classicalHit}，树 ${g4k.treeSteps} 步；后选择单次成功率 1/N`,
      phase: `n = 6、m = 32：64(7/8)³² = ${PH6.phi32.E3}${PH6.phi32.belowOne ? ' &lt; 1' : ''}（≈ ${PH6.phi32.E3dec}），植入的 Φ₃₂ 恰有 ${PH6.phi32.planted} 个解；三个异或方程 GF(2) 秩 ${PH6.xor8.rank}，解 ${setStr(PH6.xor8.solutions)}（${PH6.xor8.count} = 2⁶⁻³${PH6.xor8.formula ? '' : '，核对失败'}）；一阶矩阈值 ln 2/ln(8/7) ≈ ${PH6.firstMomentAlpha.three}、ln 2/ln(4/3) ≈ ${PH6.firstMomentAlpha.two}、XOR 为 1（IEEE-754 浮点）`
    };
    const en = {
      quotient: `all 64 words ${A.identity ? `satisfy ${QT}ₖ = 2(gₖ ⊕ pₖ) + pₖ = 2Qₖ + Rₖ with (Q, R) ↦ w inverse` : 'failed the check'}, and ${A.bijective ? 'w ↦ |Q ⊕ R⟩⟨R| is a bijection onto the 64 matrix units' : 'the bijection check failed'}; the words with Q = 0 are ${setStr(A.kept)} (${A.keptCount}), ${A.erased} are erased; the 8 remainder fibres ${A.fibresOfEight ? 'hold 8 words each' : 'failed the check'}; 42: Q = ${A.Qbits}, R = ${A.Rbits}, ${A.unit}, fibre ${setStr(A.fibre)}, hit at try ${A.tries} in order of Q; 21: ${A21.unit}, Q = ${A21.Qbits}, try ${A21.tries}; 63: ${A63.unit}, Q = ${A63.Qbits}, try ${A63.tries}; the diagonal mass ${A.pinch.kept} plus the off-diagonal ${A.pinch.discarded} of ρ₀ = J₈/8 is ${A.pinch.sum}; 1 − 7η/8 is ${A.pinch.success.eta1}, ${A.pinch.success.etaHalf} and ${A.pinch.success.eta0} at η = 1, 1/2 and 0`,
      detperm: `A = [[1, 2], [3, 4]], B = [[2, 1], [1, 3]]: det ${D2.det.A}, ${D2.det.B}, AB ${D2.det.AB}${D2.detMultiplicative ? ' = the product' : ''}; perm ${D2.perm.A}, ${D2.perm.B}, AB ${D2.perm.AB}, product ${D2.perm.product}, gap ${D2.permGap}; after the row operation ${D2.elimination.steps.map((s) => `R${sub(s.row)} − (${mn(s.multiplier)})R${sub(s.pivotRow)}`).join(', ')}, U = [${D2.elimination.U.map((r) => `[${r.map(mn).join(', ')}]`).join(', ')}], det ${D2.elimination.detInvariant ? 'stays ' + mn(D2.det.A) : 'failed the check'} and perm moves ${mn(D2.perm.A)} → ${mn(D2.elimination.permU)}; Cayley–Hamilton A² − 5A − 2I ${D2.cayleyHamilton.zero ? '= 0' : '≠ 0'}; the 3 × 3 example has det ${mn(D3.det.A)}, ${D3.det.B} and perm ${D3.perm.A}, ${D3.perm.B}, with det ${mn(D3.det.AB)} and perm ${D3.perm.AB} for AB (product ${D3.perm.product}); Leibniz, Bareiss and Ryser ${D2.bareissAgrees && D2.ryserAgrees && D3.bareissAgrees && D3.ryserAgrees ? 'agree' : 'disagree'}, and perm ≡ det (mod 2) ${D2.parity && D3.parity ? 'holds' : 'fails'}`,
      sat: `the ${SA.count} clauses are ${SA.distinct === SA.count ? 'pairwise distinct' : 'not distinct'}${SA.threeVars ? ', each over 3 distinct variables' : ''}; the only 32/32 is ${setStr(SA.unique)}; 21 scores ${SA.sat21}, its neighbours ${SA.neighbours21.map(([v, s]) => `${v}:${s}`).join(' ')}; the neighbours of 42 ${SA.neighbours42.map(([v, s]) => `${v}:${s}`).join(' ')}; histogram ${hist}; strict local maxima ${setStr(SA.strictMaxima)}, weak ${setStr(SA.weakMaxima)}${SA.diagonalIsWeak ? ' (exactly the diagonal 9k)' : ''}; steepest ascent ends at 42 × ${SA.basins[42]}, 21 × ${SA.basins[21]}, the diagonal × ${SA.basins.stuck}; 7 → ${SA.paths[7].slice(1).join(' → ')}, 56 → ${SA.paths[56].slice(1).join(' → ')}`,
      grover: `N = 64: the conservation law ${g64.conserved ? 'holds at every step' : 'fails'}, the hit rate ${g64.rising ? 'rises monotonically from 1/64 to' : 'reaches non-monotonically'} ${g64.PstarFrac} ≈ ${g64.Pstar} at t* = ${g64.tStar} (a₆ = ${g64.aStar}, b₆ = ${mn(g64.bStar)}) and falls to ${g64.after} at t = 7; the classical sequential scan hits at query ${g64.classicalHit}, tree routing takes ${g64.treeSteps} steps; N = 4096: ${g4k.P12}${g4k.P12below015 ? ' &lt; 0.15' : ''} at t = 12, ${g4k.Pstar} at the first peak t* = ${g4k.tStar}, falling to ${g4k.after} at t = 51, classical ${g4k.classicalHit}, tree ${g4k.treeSteps} steps; postselection succeeds in one shot with probability 1/N`,
      phase: `n = 6, m = 32: 64(7/8)³² = ${PH6.phi32.E3}${PH6.phi32.belowOne ? ' &lt; 1' : ''} (≈ ${PH6.phi32.E3dec}), while the planted Φ₃₂ has exactly ${PH6.phi32.planted} solution; the three XOR equations have GF(2) rank ${PH6.xor8.rank} and the solutions ${setStr(PH6.xor8.solutions)} (${PH6.xor8.count} = 2⁶⁻³${PH6.xor8.formula ? '' : ', failed the check'}); the first-moment thresholds ln 2/ln(8/7) ≈ ${PH6.firstMomentAlpha.three}, ln 2/ln(4/3) ≈ ${PH6.firstMomentAlpha.two} and 1 for XOR (IEEE-754 floating point)`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.innerHTML = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    quotient: () => (S.qview === 'pinch' ? ['η 上的判别率（青）、副对角质量（品红）与对角质量（紫）', 'Success (cyan), off-diagonal mass (magenta) and diagonal mass (violet) over η'] : ['n 位：核验 n 步（青）对候选 2ⁿ 个（品红）', 'n digits: n verification steps (cyan) against 2ⁿ candidates (magenta)']),
    detperm: () => (S.dmode === 'product' ? ['f(AB(t)) − f(A)·f(B(t))：青 det，品红 perm', 'f(AB(t)) − f(A)·f(B(t)): cyan det, magenta perm'] : S.dmode === 'elim' ? ['消元进度上的 det（青）与 perm（品红）', 'det (cyan) and perm (magenta) along the elimination'] : ['逐项累加的 det（青）与 perm（品红）', 'det (cyan) and perm (magenta) summed term by term']),
    sat: () => ['64 个赋值的满足数直方图', 'Score histogram of the 64 assignments'],
    grover: () => (S.gmode === 'grover' ? ['步数 t 上的格罗弗命中率（紫点）与 sin²((2t + 1)θ)（青）', 'Grover hit rate over t (violet dots) and sin²((2t + 1)θ) (cyan)'] : S.gmode === 'post' ? ['k 次物理重复至少中一次（青）对后选择（紫）', 'At least one hit in k physical trials (cyan) against postselection (violet)'] : S.gmode === 'tree' ? ['树的第 k 层：窗口大小（青）', 'Level k of the tree: the window size (cyan)'] : ['查询数 q 上的命中率：经典 q/N（青）与格罗弗（紫）', 'Hit rate over queries q: classical q/N (cyan) and Grover (violet)']),
    phase: () => (S.pview === 'terrace' ? ['判定（左）与计数（右）的复杂性层级', 'Complexity tier of decision (left) and counting (right)'] : ['n = 6 时的期望解数：3-SAT（品红）、2-SAT（青）、XOR（青虚线）', 'Expected solutions at n = 6: 3-SAT (magenta), 2-SAT (cyan), XOR (dashed cyan)'])
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [42, 12, 10, 22], sn = S.scene, lam = clamp(S.lam, 0, 1);
    $('plotTitle').innerHTML = L(...PLOTS[sn]());
    let meta = '';
    if (sn === 'quotient') {
      if (S.qview === 'pinch') {
        const g = kit.plot(cv, { x: [0, 1], y: [0, 1.05], pad }), xs = Array.from({ length: 51 }, (_, k) => k / 50);
        g.axes({ xTicks: [[0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[0, '0'], [0.125, '1/8'], [0.875, '7/8'], [1, '1']] });
        g.line(xs.map((x) => [x, 1 - 7 * x / 8]), P.cyan, { width: 2 });
        g.line(xs.map((x) => [x, 7 / 8 * (1 - x) ** 2]), P.magenta, { width: 2 });
        g.hline(1 / 8, P.violet, { width: 2 });
        g.vline(lam, P.ink, { alpha: 0.7, dash: [3, 3] });
        meta = `η = ${fix(lam, 2)} · 1 − 7η/8 ${lam >= 1 ? '= 1/8' : lam <= 0 ? '= 1' : `≈ ${fix(1 - 7 * lam / 8, 3)}`}`;
      } else {
        const g = kit.plot(cv, { x: [1, 12], y: [1, 6000], pad, logY: true }), ns = Array.from({ length: 12 }, (_, k) => k + 1);
        g.axes({ xTicks: [1, 3, 6, 9, 12], yTicks: [[1, '1'], [8, '8'], [64, '64'], [4096, '4096']] });
        g.line(ns.map((n) => [n, n]), P.cyan, { width: 2 });
        g.line(ns.map((n) => [n, 2 ** n]), P.magenta, { width: 2 });
        for (const n of [3, 6, 12]) { g.dot(n, n, P.cyan, 3.5); g.dot(n, 2 ** n, P.magenta, 3.5); }
        g.vline(3, P.ink, { alpha: 0.6, dash: [3, 3] });
        meta = 'n = 3: 3 vs 8 · 6: 6 vs 64 · 12: 12 vs 4096';
      }
    } else if (sn === 'detperm') {
      const D = Mx.dp, n = nNow();
      if (S.dmode === 'product') {
        const xs = Array.from({ length: 41 }, (_, k) => k / 40), save = S.lam, pts = xs.map((x) => { const F = dpFrame(x); return [x, F.det - F.detRef, F.perm - F.permRef]; });
        S.lam = save;
        const ys = pts.flatMap((p) => [p[1], p[2]]), y0 = Math.min(0, ...ys), y1 = Math.max(1, ...ys), padY = 0.08 * (y1 - y0 || 1);
        const g = kit.plot(cv, { x: [0, 1], y: [y0 - padY, y1 + padY], pad });
        g.axes({ xTicks: [[0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[0, '0'], [Number(D.permGap), mn(D.permGap)]].filter((t, i, a) => i === 0 || t[0] !== a[0][0]) });
        g.line(pts.map((p) => [p[0], p[1]]), P.cyan, { width: 2.4 });
        g.line(pts.map((p) => [p[0], p[2]]), P.magenta, { width: 2 });
        g.vline(lam, P.ink, { alpha: 0.7, dash: [3, 3] });
        meta = `t = ${fix(lam, 2)} · perm(AB) − perm(A)perm(B) = ${mn(D.permGap)}`;
      } else if (S.dmode === 'elim') {
        const K = Math.max(1, elimOf(MATS[n].A).steps.length), xs = Array.from({ length: 41 }, (_, k) => k / 40), pts = xs.map((x) => { const F = dpFrame(x); return [x * K, F.det, F.perm]; });
        const ys = pts.flatMap((p) => [p[1], p[2]]), y0 = Math.min(0, ...ys), y1 = Math.max(1, ...ys), padY = 0.1 * (y1 - y0 || 1);
        const g = kit.plot(cv, { x: [0, K], y: [y0 - padY, y1 + padY], pad });
        g.axes({ xTicks: Array.from({ length: K + 1 }, (_, k) => k), yTicks: [...new Set([0, Number(D.det.A), Number(D.perm.A)])].map((v) => [v, mn(String(v))]) });
        g.line(pts.map((p) => [p[0], p[1]]), P.cyan, { width: 2.4 });
        g.line(pts.map((p) => [p[0], p[2]]), P.magenta, { width: 2 });
        g.vline(lam * K, P.ink, { alpha: 0.7, dash: [3, 3] });
        meta = `det ${mn(D.det.A)} · perm ${mn(D.perm.A)} → ${mn(D.elimination.permU)}`;
      } else {
        const m = perms(n).length, rows = [[0, 0, 0]];
        let sd = 0, sp = 0;
        D.paths.forEach((p, k) => { sd += Number(p.detTerm); sp += Number(p.permTerm); rows.push([k + 1, sd, sp]); });
        const ys = rows.flatMap((p) => [p[1], p[2]]), y0 = Math.min(0, ...ys), y1 = Math.max(1, ...ys), padY = 0.1 * (y1 - y0 || 1);
        const g = kit.plot(cv, { x: [0, m], y: [y0 - padY, y1 + padY], pad });
        g.axes({ xTicks: Array.from({ length: m + 1 }, (_, k) => k), yTicks: [...new Set([0, Number(D.det.A), Number(D.perm.A)])].map((v) => [v, mn(String(v))]) });
        g.line(rows.map((p) => [p[0], p[1]]), P.cyan, { width: 2.4 });
        g.line(rows.map((p) => [p[0], p[2]]), P.magenta, { width: 2 });
        for (const r of rows) { g.dot(r[0], r[1], P.cyan, 3); g.dot(r[0], r[2], P.magenta, 3); }
        g.vline(lam * m, P.ink, { alpha: 0.7, dash: [3, 3] });
        meta = `det = ${mn(D.det.A)} · perm = ${mn(D.perm.A)}`;
      }
    } else if (sn === 'sat') {
      const SA = Mx.sa, fw = satFocus(lam), g = kit.plot(cv, { x: [25.4, 32.6], y: [0, 40], pad });
      g.axes({ xTicks: [26, 27, 28, 29, 30, 31, 32], yTicks: [0, 12, 35] });
      for (let s = 26; s <= 32; s++) {
        const c = SA.histogram[s] || 0, col = s === 32 ? P.violet : s === 30 ? P.magenta : s === 28 ? VM : P.cyan;
        g.rect(s - 0.32, 0, s + 0.32, c, col, { alpha: 0.75, stroke: SCORE[fw] === s ? P.ink : null, width: 1.6 });
      }
      meta = `${L('焦点', 'focus')} ${fw}: ${SCORE[fw]}/32 · 32: 1 · 30: 1 · 28: 35`;
    } else if (sn === 'grover') {
      const G = GSPEC[S.gn], Gs = Mx.gs, F = grFrame(lam);
      if (S.gmode === 'grover') {
        const g = kit.plot(cv, { x: [0, G.tmax], y: [0, 1.05], pad }), xs = Array.from({ length: 241 }, (_, k) => G.tmax * k / 240);
        g.axes({ xTicks: G.N === 64 ? [0, 3, 6, 9, 12] : [0, 25, 50, 75, 100], yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] });
        g.line(xs.map((x) => [x, Math.sin((2 * x + 1) * Gs.theta) ** 2]), P.cyan, { width: 1.6, alpha: 0.8 });
        for (let t = 0; t <= G.tmax; t++) g.dot(t, Gs.pNum[t], P.violet, t === Gs.tStar ? 4.5 : G.N === 64 ? 3 : 1.8);
        g.vline(F.x, P.ink, { alpha: 0.7, dash: [3, 3] });
        meta = `t* = ${Gs.tStar} · P ≈ ${Gs.pDec[Gs.tStar]}`;
      } else if (S.gmode === 'post') {
        const g = kit.plot(cv, { x: [0, G.N], y: [0, 1.05], pad }), xs = Array.from({ length: 101 }, (_, k) => G.N * k / 100);
        g.axes({ xTicks: [[0, '0'], [G.N / 2, String(G.N / 2)], [G.N, String(G.N)]], yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] });
        g.line(xs.map((k) => [k, 1 - (1 - 1 / G.N) ** k]), P.cyan, { width: 2 });
        g.hline(1, P.violet, { width: 2 });
        g.vline(F.k, P.ink, { alpha: 0.7, dash: [3, 3] });
        meta = `k = ${F.k} · 1 − (1 − 1/${G.N})ᵏ ≈ ${fix(F.pCl, 3)}`;
      } else if (S.gmode === 'tree') {
        const g = kit.plot(cv, { x: [0, G.n], y: [1, G.N * 1.5], pad, logY: true }), ks = Array.from({ length: G.n + 1 }, (_, k) => k);
        g.axes({ xTicks: ks.filter((k) => G.n === 6 || k % 2 === 0), yTicks: G.N === 64 ? [[1, '1'], [8, '8'], [64, '64']] : [[1, '1'], [64, '64'], [4096, '4096']] });
        g.line(ks.map((k) => [k, G.N / 2 ** k]), P.cyan, { width: 2 });
        for (const k of ks) g.dot(k, G.N / 2 ** k, k === G.n ? P.violet : P.cyan, 3.5);
        g.vline(F.lvl, P.ink, { alpha: 0.7, dash: [3, 3] });
        meta = `${G.n} ${L('步', 'steps')} · ${L('格罗弗', 'Grover')} t* = ${Gs.tStar}`;
      } else {
        const g = kit.plot(cv, { x: [1, G.N], y: [0, 1.05], pad, logX: true }), qs = Array.from({ length: 61 }, (_, k) => G.N ** (k / 60));
        g.axes({ xTicks: G.N === 64 ? [[1, '1'], [6, '6'], [43, '43'], [64, '64']] : [[1, '1'], [50, '50'], [2731, '2731'], [4096, '4096']], yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']] });
        g.line(qs.map((q) => [q, q / G.N]), P.cyan, { width: 2 });
        for (let t = 1; t <= Gs.tStar; t++) g.dot(t, Gs.pNum[t], P.violet, G.N === 64 ? 3.5 : 2);
        if (F.q >= 1) g.vline(F.q, P.ink, { alpha: 0.7, dash: [3, 3] });
        meta = `q = ${F.q} · ${L('经典', 'classical')} ${fix(F.pCl, 3)} · ${L('格罗弗', 'Grover')} ${fix(F.pG, 4)}`;
      }
    } else {
      if (S.pview === 'terrace') {
        const g = kit.plot(cv, { x: [-0.6, 5.6], y: [0, 3.4], pad }), lev = { P: 1, FP: 1, NPC: 2, '#P': 3 }, colOf = (c) => (c === 'NPC' ? P.magenta : c === '#P' ? P.violet : P.cyan);
        g.axes({ xTicks: CLASSES.map((c, k) => [k, c.name]), yTicks: [[1, 'P'], [2, 'NPC'], [3, '#P']] });
        CLASSES.forEach((c, k) => { g.rect(k - 0.34, 0, k - 0.03, lev[c.dec], colOf(c.dec), { alpha: lam < 0.5 ? 0.85 : 0.35 }); g.rect(k + 0.03, 0, k + 0.34, lev[c.cnt], colOf(c.cnt), { alpha: lam >= 0.5 ? 0.85 : 0.35 }); });
        meta = L('∃ 左 · # 右', '∃ left · # right');
      } else {
        const A = Mx.ph, ms = Array.from({ length: 41 }, (_, m) => m), g = kit.plot(cv, { x: [0, 40], y: [1e-6, 200], pad, logY: true });
        g.axes({ xTicks: [0, 6, 16, 26, 32, 40], yTicks: [[1e-6, '10⁻⁶'], [1e-3, '10⁻³'], [1, '1'], [64, '64']] });
        g.hline(1, P.ink, { alpha: 0.6, dash: [4, 3] });
        g.line(ms.map((m) => [m, Math.max(1e-6, 64 * (7 / 8) ** m)]), P.magenta, { width: 2 });
        g.line(ms.map((m) => [m, Math.max(1e-6, 64 * (3 / 4) ** m)]), P.cyan, { width: 2 });
        g.line(ms.map((m) => [m, Math.max(1e-6, 64 / 2 ** m)]), P.cyan, { width: 1.6, dash: [5, 3] });
        g.dot(32, 1, P.violet, 4.5); g.dot(3, 8, P.violet, 4.5);
        g.vline(A.m, P.ink, { alpha: 0.7, dash: [3, 3] });
        meta = `m = ${A.m} · 3-SAT ${A.E3show}`;
      }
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
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.12, step: 0.05, loop: true,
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
    press('#qviewChips [data-qview]', 'qview', S.qview);
    press('#qwordChips [data-qword]', 'qword', S.qword);
    press('#dmodeChips [data-dmode]', 'dmode', S.dmode);
    press('#dsizeChips [data-dsize]', 'dsize', S.dsize);
    press('#sviewChips [data-sview]', 'sview', S.sview);
    press('#sstartChips [data-sstart]', 'sstart', S.sstart);
    press('#gmodeChips [data-gmode]', 'gmode', S.gmode);
    press('#gnChips [data-gn]', 'gn', S.gn);
    press('#pviewChips [data-pview]', 'pview', S.pview);
  }
  /* the matrix editor (det · perm) and the integer step slider (Grover) */
  const matEd = $('matEditor'), stepWrap = $('stepWrap'), stepField = $('stepField');
  let matBuilt = '';
  function matLabels() { matEd.querySelectorAll('input[data-m]').forEach((inp) => inp.setAttribute('aria-label', L(`矩阵 ${inp.dataset.m} 第 ${+inp.dataset.i + 1} 行第 ${+inp.dataset.j + 1} 列`, `matrix ${inp.dataset.m}, row ${+inp.dataset.i + 1}, column ${+inp.dataset.j + 1}`))); }
  function buildMatInputs() {
    const n = nNow();
    for (const nm of ['A', 'B']) {
      const box = $(`mat${nm}`);
      box.innerHTML = ''; box.style.gridTemplateColumns = `repeat(${n}, auto)`;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const inp = document.createElement('input');
        inp.type = 'number'; inp.min = '-9'; inp.max = '9'; inp.step = '1'; inp.inputMode = 'numeric';
        inp.dataset.m = nm; inp.dataset.i = String(i); inp.dataset.j = String(j);
        box.appendChild(inp);
      }
    }
    matBuilt = S.dsize; matLabels(); syncMatInputs();
  }
  function syncMatInputs() {
    const n = nNow();
    matEd.querySelectorAll('input[data-m]').forEach((inp) => {
      const v = MATS[n][inp.dataset.m][+inp.dataset.i][+inp.dataset.j];
      if (document.activeElement !== inp && inp.value !== String(v)) inp.value = String(v);
      const c = v > 0 ? 'pos' : v < 0 ? 'neg' : '';
      if (inp.className !== c) inp.className = c;
    });
  }
  matEd.addEventListener('input', (ev) => {
    const inp = ev.target.closest('input[data-m]');
    if (!inp) return;
    const raw = inp.value.trim().replace('−', '-'), v = Number(raw);
    if (raw === '' || raw === '-' || !Number.isInteger(v)) return;
    const c = clamp(v, -9, 9);
    if (c !== v) inp.value = String(c);
    MATS[nNow()][inp.dataset.m][+inp.dataset.i][+inp.dataset.j] = c;
    leave(); paint();
  });
  matEd.addEventListener('change', () => syncMatInputs());
  $('matReset').addEventListener('click', () => { const n = nNow(); MATS[n] = clone(MAT0[n]); syncMatInputs(); leave(); paint(); });
  function stepSpec() {
    if (S.scene !== 'grover') return null;
    const G = GSPEC[S.gn];
    if (S.gmode === 'race') return { max: G.N, label: L('查询预算 q', 'Query budget q') };
    if (S.gmode === 'grover') return { max: G.tmax, label: L('格罗弗步数 t', 'Grover steps t') };
    if (S.gmode === 'tree') return { max: G.n, label: L('树的层数 k', 'Tree level k') };
    return { max: G.N, label: L('物理重复次数 k', 'Physical trials k') };
  }
  function syncControls() {
    const dp = S.scene === 'detperm';
    if (matEd.hidden === dp) matEd.hidden = !dp;
    if (dp) { if (matBuilt !== S.dsize) buildMatInputs(); else syncMatInputs(); }
    const sp = stepSpec();
    if (stepWrap.hidden === !!sp) stepWrap.hidden = !sp;
    if (sp) {
      if (stepField.max !== String(sp.max)) stepField.max = String(sp.max);
      const frame = grFrame(S.lam);
      const value = String(frame.q ?? frame.k ?? frame.t);
      if (stepField.value !== value) stepField.value = value;
      const output = $('stepOut');
      if (output.textContent !== value) output.textContent = value;
      if ($('stepLabel').textContent !== sp.label) $('stepLabel').textContent = sp.label;
    }
  }
  stepField.addEventListener('input', () => { const sp = stepSpec(); if (!sp) return; const v = clamp(Math.round(Number(stepField.value)), 0, sp.max); leave(); clock.set(v / sp.max); });
  TRV.onLang(() => { matLabels(); syncControls(); });
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'quotient'; showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'cx' || v === 'complexity' ? 'cx' : 'alg'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'cx')); if (!quiet) paint(); }
  const setter = (key, keys, def) => (v) => { S[key] = keys.includes(String(v)) ? String(v) : def; };
  const setQview = setter('qview', QVIEW_KEYS, 'fold'), setQword = setter('qword', QWORD_KEYS, '42');
  const setDmode = setter('dmode', DMODE_KEYS, 'product'), setDsize = setter('dsize', DSIZE_KEYS, '2');
  const setSview = setter('sview', SVIEW_KEYS, 'climb'), setSstart = setter('sstart', SSTART_KEYS, '7');
  const setGmode = setter('gmode', GMODE_KEYS, 'race'), setGn = setter('gn', GN_KEYS, '64');
  const setPview = setter('pview', PVIEW_KEYS, 'alpha');
  const pick = (fn) => (v) => { stopBootPlay(); cards.mark(null); fn(v); FITTED = null; paint(); };
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  kit.chips($('qviewChips'), 'qview', pick(setQview));
  kit.chips($('qwordChips'), 'qword', pick(setQword));
  kit.chips($('dmodeChips'), 'dmode', pick(setDmode));
  kit.chips($('dsizeChips'), 'dsize', pick(setDsize));
  kit.chips($('sviewChips'), 'sview', pick(setSview));
  kit.chips($('sstartChips'), 'sstart', pick(setSstart));
  kit.chips($('gmodeChips'), 'gmode', pick(setGmode));
  kit.chips($('gnChips'), 'gn', pick(setGn));
  kit.chips($('pviewChips'), 'pview', pick(setPview));
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'alg' ? 'cx' : 'alg'); });
  kit.keys({ l: () => setLens(S.lens === 'alg' ? 'cx' : 'alg') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'quotient-decoherence-asymmetry': { scene: 'quotient', qview: 'fold', qword: '42', play: true, still: 'end' },
    'det-vs-perm-phase-boundary': { scene: 'detperm', dmode: 'product', dsize: '2', reset: true, play: true, still: 'end' },
    '3sat-32clause-landscape-42-21': { scene: 'sat', sview: 'climb', sstart: '7', play: true, still: 'end' },
    'classical-vs-grover-search': { scene: 'grover', gmode: 'race', gn: '64', play: true, still: 'end' },
    'p-vs-np-phase-diagram': { scene: 'phase', pview: 'alpha', play: true, still: 'end' }
  };
  const FIRST = 'quotient-decoherence-asymmetry';
  const NOTES = {
    'quotient-decoherence-asymmetry': [`§38.29 的模型表示（MODEL）。左边是 Klein64 的 64 个字（矩阵单元 |G⟩⟨P| 的莫顿指标）排成的 4 × 4 × 4 晶格，按逐轴 CNOT 重标后的位 ${QT}ₖ = 2Qₖ + Rₖ 摆放，Q = G ⊕ P，R = P。λ 把每一位按 2 折叠，抹去时间商 Q、只留余数 R：8 个 Q = 0 的紫色立方原地不动，56 个品红立方缩成暗色幽灵并入它们的余数格，最后只剩 8 个余数；墨色圆环标着焦点字 42 = 222₄ = |7⟩⟨0|（Q = 111，R = 000）。右边比较两种代价：青色柱是持见证核验 V(x, w)，3 步逐位还原 ${QT}ₖ 就完成；8 根柱是只给余数 R = 000 时按 Q = 0, 1, …, 7 依次试的 8 个候选（品红是试过的，紫色是命中的），42 要试满 8 个。右上角换成 21 = |0⟩⟨7|（Q = 111，同样试满 8 个）或 63 = |7⟩⟨7|（Q = 000，第 1 个就中），或切到 8 × 8 的矩阵单元 |G⟩⟨P|：对角 G = P 恰是 Q = 0，λ 作为去相干 η 抹去 56 个副对角，判别率降到 1 − 7η/8。`, `A MODEL representation of §38.29. On the left the 64 words of Klein64 (Morton indices of the matrix units |G⟩⟨P|) form a 4 × 4 × 4 lattice, placed by the digits ${QT}ₖ = 2Qₖ + Rₖ of the axis-wise CNOT relabelling, Q = G ⊕ P, R = P. λ folds every digit by 2, erasing the time quotient Q and keeping only the remainder R: the 8 violet cubes with Q = 0 stay put, the 56 magenta cubes shrink into dim ghosts and merge into their remainder cells, and only the 8 remainders are left; the ink ring marks the focus word 42 = 222₄ = |7⟩⟨0| (Q = 111, R = 000). On the right the two costs are compared: the cyan column is verification V(x, w) with the witness, done after rebuilding ${QT}ₖ digit by digit in 3 steps; the 8 columns are the 8 candidates tried in the order Q = 0, 1, …, 7 when only the remainder R = 000 is given (magenta tried, violet hit), and 42 needs all 8. Top right, switch to 21 = |0⟩⟨7| (Q = 111, again all 8 tries) or 63 = |7⟩⟨7| (Q = 000, hit at the first try), or to the 8 × 8 matrix units |G⟩⟨P|: the diagonal G = P is exactly Q = 0, and λ, as the dephasing η, erases the 56 off-diagonal entries while the success falls to 1 − 7η/8.`],
    'det-vs-perm-phase-boundary': ['§38.29 的模型表示（MODEL）。左右两块板上立着同一个矩阵 AB(t) = A·((1 − t)I + tB) 的元（青色为正，品红为负），上方的管是 n! 条置换路径：左边行列式的路径按 sgn σ 着色（偶青、奇品红），右边积和式的路径全是青色。前排是逐条路径的项（青正、品红负）、紫色的总和，以及墨色虚线框 f(A)·f(B(t))。λ = t 从 0 推到 1：左边紫柱与虚线框始终一样高，det(AB) = −10 = (−2) × 5；右边二者张开到 perm(AB) = 130 与 perm(A)·perm(B) = 70。右栏可以改 A、B 的整数元；右上角换成行消元（R₂ ← R₂ − 3R₁ 时 det 仍是 −2，perm 由 10 变成 −2）、莱布尼茨逐项求和，或 3 × 3 的例子。', 'A MODEL representation of §38.29. Both boards carry the entries of the same matrix AB(t) = A·((1 − t)I + tB) (cyan positive, magenta negative), and the tubes above are the n! permutation paths: on the left the paths of the determinant are coloured by sgn σ (even cyan, odd magenta), on the right the paths of the permanent are all cyan. In front are the terms of the paths (cyan positive, magenta negative), the violet total and the dashed ink box f(A)·f(B(t)). λ = t runs from 0 to 1: on the left the violet column and the dashed box keep the same height, det(AB) = −10 = (−2) × 5; on the right they open up to perm(AB) = 130 against perm(A)·perm(B) = 70. Edit the integer entries of A and B in the right column; top right, switch to row elimination (for R₂ ← R₂ − 3R₁ det stays −2 while perm moves from 10 to −2), the Leibniz sum term by term, or the 3 × 3 example.'],
    '3sat-32clause-landscape-42-21': ['§38.29 的模型表示（MODEL）。8 × 8 板上每根柱是一个赋值 w（行是高三位，列是低三位），柱高是 32 条子句里违反的条数。紫色的地砖 42 = 101010₂ 是唯一 32/32 的赋值；品红柱 21 = 010101₂ 只违反 2 条（30/32），它的六个单比特邻点都违反 3 条（29/32），围成一圈护城河；对角线上品红与紫混色的柱是 9k，分数 28 的莫尔伪吸引子。λ 让墨色小球从 7 = 000111₂ 做最陡单比特爬山（青色路径）：7 → 5 → 21，困在 21。右边 32 块是小球所在赋值的子句账本（2 条种子、12 条护城河、18 条排斥；青色满足，品红违反）。右上角换起点（56 → 58 → 42），逐个翻转焦点的六个比特，或给 64 个起点按终点着色（42：27 个，21：29 个，对角：8 个）。', 'A MODEL representation of §38.29. Each column on the 8 × 8 board is an assignment w (row: the high three bits, column: the low three bits), and its height is the number of the 32 clauses it violates. The violet floor tile 42 = 101010₂ is the only assignment at 32/32; the magenta column 21 = 010101₂ violates only 2 (30/32), and its six one-bit neighbours all violate 3 (29/32), a moat around it; the columns of mixed magenta and violet on the diagonal are 9k, Moiré false attractors of score 28. λ walks the ink ball from 7 = 000111₂ by steepest one-bit ascent (the cyan path): 7 → 5 → 21, trapped at 21. The 32 blocks on the right are the clause ledger of the ball’s assignment (2 seeds, 12 moat, 18 repulsion; cyan satisfied, magenta violated). Top right, change the start (56 → 58 → 42), flip the six bits of the focus in turn, or colour the 64 starts by where they end (42: 27, 21: 29, the diagonal: 8).'],
    'classical-vs-grover-search': ['§38.29 的模型表示（MODEL）。λ 是共同的查询预算 q（0 到 64）。左边 8 × 8 板上，经典顺序扫描每次查询点亮一格（青色），第 43 次才碰到紫色的 42。右边的圆盘是格罗弗所在的平面：墨色轴 |s′⟩ 是非目标态的均匀叠加，紫色轴是 |w*⟩，青色箭头是当前的态；每次查询（神谕翻相、再对均值反射）把它转 2θ，sin θ = 1/8，6 次后停在首峰，紫色的投影给出命中率 133988401²/2⁵⁴ &gt; 0.996。最右两根柱是同样查询数下的命中率：青色经典 q/64，紫色格罗弗。右上角换成逐步的格罗弗（含神谕与扩散的半步），两端后选择的测地锁（单次成功率 1/64），给出地址的树路由（6 步），或 N = 4096（t* = 50，t = 12 时命中率 &lt; 0.15）。', 'A MODEL representation of §38.29. λ is the common query budget q (0 to 64). On the 8 × 8 board on the left, the classical sequential scan lights one cell per query (cyan) and reaches the violet 42 only at query 43. The disc on the right is the plane of Grover’s algorithm: the ink axis |s′⟩ is the uniform superposition of the non-targets, the violet axis is |w*⟩, and the cyan arrow is the current state; each query (the oracle flips a phase, then a reflection about the mean) turns it by 2θ with sin θ = 1/8, and after 6 queries it stops at the first peak, where the violet projection gives the hit rate 133988401²/2⁵⁴ &gt; 0.996. The two columns at the far right are the hit rates for the same number of queries: cyan classical q/64, violet Grover. Top right, switch to Grover step by step (with the oracle and diffusion half steps), the two-ended postselection lock (one-shot success 1/64), tree routing with the address given (6 steps), or N = 4096 (t* = 50, hit rate &lt; 0.15 at t = 12).'],
    'p-vs-np-phase-diagram': ['§38.29 的模型表示（MODEL）。横轴是子句密度 α = m/n，四条车道是四类实例：2-SAT、Horn-SAT、XOR-SAT（青色，属 P）与 3-SAT（品红，NP 完全）。墨色薄墙是已证的随机阈值：2-SAT 在 1，3-XOR-SAT 在 0.918；3-SAT 的墨色虚线框是空腔法预言 4.267，红色带是严格界 [3.52, 4.4898]，确切值未证（OPEN）；3-SAT 车道上的隆起是易—难—易峰（MODEL）。紫色小球是 Klein64 的两个实例：三个异或方程（α = 1/2，8 = 2³ 个解）与植入的 Φ₃₂（α = 16/3，仍恰有一个解 42）。最右的紫塔是积和式（#P 完全），青柱是行列式（FP）；红色虚线是 P vs NP（OPEN）。λ 推动墨色的 α 光标，读数给出 n = 6、m = round(6α) 时三类随机实例的期望解数。右上角切到从判定到计数的台阶。', 'A MODEL representation of §38.29. The axis is the clause density α = m/n, and the four lanes are four kinds of instances: 2-SAT, Horn-SAT and XOR-SAT (cyan, in P) and 3-SAT (magenta, NP-complete). The thin ink walls are proven random thresholds: 1 for 2-SAT and 0.918 for 3-XOR-SAT; the dashed ink frame on 3-SAT is the cavity prediction 4.267 and the red band the rigorous bounds [3.52, 4.4898], with the exact value unproved (OPEN); the bump on the 3-SAT lane is the easy–hard–easy peak (MODEL). The violet balls are the two Klein64 instances: the three XOR equations (α = 1/2, 8 = 2³ solutions) and the planted Φ₃₂ (α = 16/3, still exactly one solution, 42). The violet tower at the far right is the permanent (#P-complete) and the cyan column the determinant (FP); the dashed red line is P vs NP (OPEN). λ moves the ink α cursor, and the readouts give the expected numbers of solutions of the three random ensembles at n = 6, m = round(6α). Top right, switch to the terraces from decision to counting.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'quotient-decoherence-asymmetry': ['MODEL：λ = 1 时 56 个非零商已并入 8 个紫色余数，持见证 3 步核验完成，无见证重构 42 试满了 8 个候选。', 'MODEL: at λ = 1 the 56 nonzero quotients have merged into the 8 violet remainders; verification with the witness took 3 steps, and reconstructing 42 without it tried all 8 candidates.'],
    'det-vs-perm-phase-boundary': ['MODEL：t = 1 时左边紫柱与虚线框一样高，det(AB) = −10 = (−2) × 5；右边张开成 perm(AB) = 130 与 70。', 'MODEL: at t = 1 the violet column matches the dashed box on the left, det(AB) = −10 = (−2) × 5, while on the right they split into perm(AB) = 130 and 70.'],
    '3sat-32clause-landscape-42-21': ['MODEL：从 7 出发的单比特爬山停在品红的 21（30/32），六个邻点都是 29/32；唯一的 32/32 是紫色的 42。', 'MODEL: one-bit climbing from 7 stops at the magenta 21 (30/32), whose six neighbours all score 29/32; the only 32/32 is the violet 42.'],
    'classical-vs-grover-search': ['MODEL：经典顺序扫描第 43 次查询才碰到 42，格罗弗 6 次查询后命中率已超过 0.996。', 'MODEL: the classical sequential scan reaches 42 only at query 43, while after 6 queries Grover’s hit rate is above 0.996.'],
    'p-vs-np-phase-diagram': ['MODEL：红带是 3-SAT 阈值的 OPEN 区间 [3.52, 4.4898]；植入的 32 子句实例在 α = 16/3 仍恰有一个解 42。', 'MODEL: the red band is the OPEN interval [3.52, 4.4898] of the 3-SAT threshold; the planted 32-clause instance still has exactly one solution, 42, at α = 16/3.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.qview != null) setQview(p.qview);
    if (p.qword != null) setQword(p.qword);
    if (p.dmode != null) setDmode(p.dmode);
    if (p.dsize != null) setDsize(p.dsize);
    if (p.reset) { const n = nNow(); MATS[n] = clone(MAT0[n]); }
    if (p.sview != null) setSview(p.sview);
    if (p.sstart != null) setSstart(p.sstart);
    if (p.gmode != null) setGmode(p.gmode);
    if (p.gn != null) setGn(p.gn);
    if (p.pview != null) setPview(p.pview);
    FITTED = null;
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.29 的模型表示，MODEL）：换场景，选晶格或矩阵单元与焦点字、同态模式与阶数（可改矩阵）、爬山视图与起点、搜索模式与 N、相图视图，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (a MODEL representation of §38.29): switch the scene, choose the lattice or the matrix units and the focus word, the homomorphism mode and the size (the matrices are editable), the climbing view and the start, the search mode and N, the phase-map view, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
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
  function liveNow() {
    const lam = clamp(S.lam, 0, 1);
    if (S.scene === 'quotient') return Object.assign({ view: S.qview }, qLive(lam));
    if (S.scene === 'detperm') { const F = dpFrame(lam); return { mode: F.mode, det: F.det, perm: F.perm, detRef: F.detRef, permRef: F.permRef, exact: F.exact, M: F.M, step: F.step != null ? F.step : null, K: F.K != null ? F.K : null, revealed: F.revealed }; }
    if (S.scene === 'sat') { const fw = satFocus(lam); return { view: S.sview, focus: fw, score: SCORE[fw], path: S.sview === 'moat' ? null : satWalk(lam).path, probed: S.sview === 'moat' ? satProbe(lam).nb.slice(0, satProbe(lam).k) : null }; }
    if (S.scene === 'grover') { const F = grFrame(lam); return Object.assign({}, F, { pG: F.pG, pCl: F.pCl, audit: groverAudit(S.gn, F.mode === 'grover' ? Math.floor(F.x + 1e-9) : F.mode === 'race' ? F.t : F.mode === 'tree' ? F.k : 0) }); }
    return phaseAudit(6 * lam);
  }
  const stateNow = () => ({
    preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing,
    qview: S.qview, qword: S.qword, dmode: S.dmode, dsize: S.dsize, A: MATS[nNow()].A, B: MATS[nNow()].B, sview: S.sview, sstart: S.sstart, gmode: S.gmode, gn: S.gn, pview: S.pview
  });
  const readState = () => clone(Object.assign(stateNow(), {
    live: liveNow(),
    quotient: quotientAudit(S.qword), detperm: detPermAudit(MATS[nNow()].A, MATS[nNow()].B), sat: satAudit(), grover: groverAudit(S.gn, groverSeries(Number(S.gn)).tStar), phase: phaseAudit(6 * clamp(S.lam, 0, 1)),
    camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME,
    model: 'MODEL representation of §38.29'
  }));
  const presetIds = Object.keys(PRESETS);
  window.__VIZ_API__ = Object.freeze({
    presets: Object.freeze(presetIds.slice()),
    get state() { return readState(); },
    getState() { return readState(); },
    /** Pick a card as a reader would (applies its scene, choices and still frame). */
    setPreset(id) { if (!presetIds.includes(id)) throw new RangeError(`unknown preset ${id}`); cards.pick(id); paint.now(); return readState(); },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). A and B: integer
        matrices of the current (or given) size, |entry| ≤ 9; step: an integer for the Grover modes (q, t, k or level). */
    setState(o) {
      o = o || {};
      leave();
      if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
      if (o.lens != null) setLens(o.lens, true);
      if (o.qview != null) setQview(o.qview);
      if (o.qword != null) setQword(o.qword);
      if (o.dmode != null) setDmode(o.dmode);
      if (o.dsize != null) setDsize(o.dsize);
      const n = nNow();
      for (const nm of ['A', 'B']) if (o[nm] != null) { if (!validMat(o[nm], n) || o[nm].some((r) => r.some((x) => Math.abs(x) > 9))) throw new RangeError(`${nm} must be a ${n} × ${n} integer matrix with entries in −9..9`); MATS[n][nm] = o[nm].map((r) => r.slice()); }
      if (o.sview != null) setSview(o.sview);
      if (o.sstart != null) setSstart(o.sstart);
      if (o.gmode != null) setGmode(o.gmode);
      if (o.gn != null) setGn(o.gn);
      if (o.pview != null) setPview(o.pview);
      FITTED = null;
      if (o.step != null) { const sp = stepSpec(); if (sp) clock.set(clamp(Math.round(Number(o.step)), 0, sp.max) / sp.max); }
      else if (o.alpha != null) clock.set(clamp(Number(o.alpha) / 6, 0, 1));
      else if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      paint.now();
      return readState();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** q̃ = 2Q + R for a focus word (42, 21 or 63): the kept and erased words, the fibre, verify against reconstruct. */
    quotientAudit: (word = S.qword) => clone(quotientAudit(word)),
    /** det and perm of A, B and AB by Leibniz, Bareiss and Ryser, the elimination and Cayley–Hamilton (2 × 2). */
    detPermAudit: (A = MATS[nNow()].A, B = MATS[nNow()].B) => clone(detPermAudit(A, B)),
    /** The 32 clauses, the 64 scores, the local maxima, the climbing paths and the basins. */
    satAudit: () => clone(satAudit()),
    /** The score (clauses satisfied out of 32) of one assignment 0..63. */
    satScore: (w) => (Number.isInteger(w) && w >= 0 && w < 64 ? SCORE[w] : null),
    /** The steepest one-bit ascent from an assignment 0..63. */
    climb: (w) => (Number.isInteger(w) && w >= 0 && w < 64 ? climb(w) : null),
    /** The exact Grover recurrence for N = 64 or 4096 at step t (BigInt), the first peak, the scan and the tree. */
    groverAudit: (N = S.gn, t = groverSeries(Number(S.gn)).tStar) => clone(groverAudit(N, t)),
    /** The first moments at n = 6 and m = round(6α), the Klein64 instances and the literature thresholds. */
    phaseAudit: (alpha = 6 * clamp(S.lam, 0, 1)) => clone(phaseAudit(alpha))
  });
  window.TRV_THUMB = () => { cards.pick(FIRST); clock.pause(); clock.set(1); sc.view([VIEWS.quotient[0], VIEWS.quotient[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial(FIRST));
  booting = false;
  paint();
})();
