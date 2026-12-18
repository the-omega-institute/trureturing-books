/* OMEGA//QUOTIENT-REM · 五重自指与商余本体 · Fivefold self-reference and the quotient–remainder ontology
   One rail, λ ∈ [0, 1], and one choice per scene drive five scenes drawn as lit solids (kit.solid):
     prism     a 5 × 5 bit table on the floor, its diagonal eval(a, a) in violet and the violet hexagonal core eval(p, p)
               standing on the cell (p, p); six screens on an arc behind it are the definition slices σ = id, f, cos,
               Quote∘Print, Compile and the flip ¬x. Each screen draws its own chart (the map σ, the line y = x, the
               cobweb or the tape); the beam from the core follows the iterate of the chosen slice and lands on its
               fixed point b* = σ(b*). For ¬x the beam hops between 0 and 1 for ever and the magenta flipped diagonal
               lies outside the table (choice: σ).
     slicer    exact long division in ℚ[X]: three rows of coefficient columns by degree, the violet input P, the
               magenta folded part Qₛ · D and the cyan working remainder Wₛ, with P = Qₛ · D + Wₛ at every step; a
               glass slicing plane at deg D − 1/2 marks where the remainder must end (choice: the ideal).
     octarcon  the 8 × 8 world-operator lattice: λ folds its 7 off-diagonal cyclic diagonals (8 cells each) into the
               magenta quotient block 56 = 7 × 8 and keeps the 8 diagonal slots as the cyan remainder r₊ = 8; Euclidean
               division folds the diagonal too; the FRACTRAN gate 65/6 is a slab of cubes in rows of 6 (choice).
     quine     the program tape, the register and the output tape of the two-part self-quoting bytecode VM, run one
               instruction at a time, and the residual row out − prog (choice: the program).
     ddc       T-diagram compilers: the tested binary compiling the clean source S_C = (64, 0) into itself, the seed
               (1, 0) compiling B₁ and B₁ compiling B₂, and the coordinate difference B − B₂, which detects and rejects
               the tested binary without rewriting it (choice: the seed).
   Every number is computed on the page; rationals, polynomial division, shifted division and FRACTRAN use exact BigInt, the finite bytecode VM and two-slot bootstrap use exact integers, and the cosine iteration is floating.
   Colours come from TRV.palette at every frame: cyan, violet, magenta, ink and dim on the stage; amber only for the
   current choice, the rail and the handle.
   Read-only probe: window.__QUOTIENT_REM_LAB__ (also window.QUOTIENT_REM_DEBUG). */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI;
  const O3 = [0, 0, 0];
  const SCENES = ['prism', 'slicer', 'octarcon', 'quine', 'ddc'];
  const VIEWS = { prism: [-0.14, 0.5], slicer: [-0.5, 0.42], octarcon: [-0.52, 0.66], quine: [-0.32, 0.5], ddc: [-0.18, 0.4] };
  const SUPD = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sup = (n) => String(n).split('').map((c) => SUPD[c]).join('');
  const mn = (x) => String(x).replace(/-/g, '−');            // a true minus sign in the readable text
  const sci = (x, d = 1) => {
    if (x === 0) return '0';
    const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e;
    return `${m.toFixed(d)} × 10${sup(e)}`;
  };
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
  /** A rational from '−3/10', '-2', '0.25', 3, 3n or { n, d }. */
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
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qstr = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`).replace(/-/g, '−');   // display: true minus sign
  const qasc = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);                      // audits: ASCII hyphen-minus
  const QZ = Q(0), Q1 = Q(1);

  /* ---------- exact polynomials over ℚ: coefficient arrays, lowest degree first ---------- */
  const ptrim = (p) => { const a = p.slice(); while (a.length && qsign(a[a.length - 1]) === 0) a.pop(); return a; };
  const pget = (p, k) => (k >= 0 && k < p.length ? p[k] : QZ);
  const pdeg = (p) => ptrim(p).length - 1;                              // −1 for the zero polynomial
  const padd = (a, b) => ptrim(Array.from({ length: Math.max(a.length, b.length) }, (_, k) => qadd(pget(a, k), pget(b, k))));
  const psub = (a, b) => ptrim(Array.from({ length: Math.max(a.length, b.length) }, (_, k) => qsub(pget(a, k), pget(b, k))));
  function pmul(a, b) {
    if (!a.length || !b.length) return [];
    const out = Array.from({ length: a.length + b.length - 1 }, () => QZ);
    a.forEach((x, i) => b.forEach((y, j) => { out[i + j] = qadd(out[i + j], qmul(x, y)); }));
    return ptrim(out);
  }
  const pmono = (c, k) => { const a = Array.from({ length: k + 1 }, () => QZ); a[k] = c; return ptrim(a); };
  const peq = (a, b) => { const x = ptrim(a), y = ptrim(b); return x.length === y.length && x.every((c, i) => qeq(c, y[i])); };
  const peval = (p, x) => p.reduceRight((s, c) => qadd(qmul(s, x), c), QZ);
  const pparse = (arr) => ptrim(arr.map(qparse));
  const pasc = (p) => ptrim(p).map(qasc);
  /** 2 − 3X + 4X² + 6X³, lowest degree first as in the text; (7/2)X keeps a fraction off the variable. */
  function pstr(p, v = 'X') {
    const a = ptrim(p);
    if (!a.length) return '0';
    const terms = [];
    a.forEach((c, k) => {
      if (qsign(c) === 0) return;
      const neg = qsign(c) < 0, m = neg ? qneg(c) : c, mono = k === 0 ? '' : k === 1 ? v : v + sup(k);
      const body = k === 0 ? qstr(m) : qeq(m, Q1) ? mono : (m.d === 1n ? `${m.n}` : `(${m.n}/${m.d})`) + mono;
      terms.push({ neg, body });
    });
    return terms.map((t, i) => (i === 0 ? (t.neg ? '−' : '') + t.body : (t.neg ? ' − ' : ' + ') + t.body)).join('');
  }
  /** Long division by a nonzero D over ℚ with its trace: one step per degree m = deg P, …, deg D. Every state keeps
      P = Qₛ · D + Wₛ. The zero ideal (D = 0) has no division at all. */
  function longDivision(Pin, Din) {
    const Pp = ptrim(Pin), Dp = ptrim(Din);
    if (!Dp.length) return { zeroIdeal: true, quotient: null, remainder: Pp, degD: null, steps: 0, states: [{ s: 0, m: null, W: Pp, Qs: [], QD: [] }] };
    const dD = Dp.length - 1, lc = Dp[dD], degP = Pp.length - 1;
    let W = Pp, Qs = [];
    const states = [{ s: 0, m: null, W, Qs, QD: [] }];
    for (let m = degP; m >= dD; m--) {
      const c = qdiv(pget(W, m), lc), term = pmono(c, m - dD);
      Qs = padd(Qs, term);
      W = psub(W, pmul(term, Dp));
      states.push({ s: states.length, m, term: { coef: c, deg: m - dD }, W, Qs, QD: pmul(Qs, Dp) });
    }
    return { zeroIdeal: false, quotient: Qs, remainder: W, degD: dD, steps: states.length - 1, states };
  }
  /** The audit of P = Q · D + R for coefficient arrays (lowest degree first, strings like '7/2'). */
  function polynomialDivisionAudit(Parr, Darr) {
    const Pp = pparse(Parr), Dp = pparse(Darr), A = longDivision(Pp, Dp);
    if (A.zeroIdeal) return { input: pasc(Pp), divisor: [], zeroIdeal: true, quotient: null, remainder: pasc(Pp), steps: 0, identity: null, degreeBound: null, remainderIsZero: Pp.length === 0 };
    const back = padd(pmul(A.quotient, Dp), A.remainder);
    return {
      input: pasc(Pp), divisor: pasc(Dp), zeroIdeal: false, quotient: pasc(A.quotient), remainder: pasc(A.remainder),
      degP: pdeg(Pp), degD: A.degD, degR: pdeg(A.remainder), steps: A.steps,
      identity: peq(back, Pp), degreeBound: A.remainder.length === 0 || pdeg(A.remainder) < A.degD, remainderIsZero: A.remainder.length === 0,
      remainderIsScalar: A.remainder.length <= 1,
      stepInvariant: A.states.every((st) => peq(padd(pmul(st.Qs, Dp), st.W), Pp)),
      workingDegrees: A.states.map((st) => pdeg(st.W))
    };
  }

  /* ---------- 1. the diagonal prism ---------- */
  const SLICES = ['id', 'f', 'cos', 'quine', 'boot', 'escape'];
  const THETA = (() => { let x = 0.739; for (let i = 0; i < 60; i++) x -= (Math.cos(x) - x) / (-Math.sin(x) - 1); return x; })();
  const PHI = (1 + Math.sqrt(5)) / 2;
  // the iterates: exact for the golden map and f, floating for the cosine, 0 ↔ 1 for the flip
  const GOLD_Q = (() => { const xs = [Q1]; for (let n = 0; n < 8; n++) xs.push(qdiv(qadd(xs[n], Q1), xs[n])); return xs; })();
  const F_Q = (() => { const xs = [QZ]; for (let n = 0; n < 8; n++) xs.push(qadd(qmul(xs[n], Q(1, 2)), Q(1, 4))); return xs; })();
  const COS_X = (() => { const xs = [1]; for (let n = 0; n < 14; n++) xs.push(Math.cos(xs[n])); return xs; })();
  const FLIP_X = (() => { const xs = [0]; for (let n = 0; n < 6; n++) xs.push(1 - xs[n]); return xs; })();
  const cobweb = (xs) => { const out = [[xs[0], xs[0]]]; for (let n = 0; n + 1 < xs.length; n++) out.push([xs[n], xs[n + 1]], [xs[n + 1], xs[n + 1]]); return out; };
  const SL = {
    id: { ang: 160, ch: { x: [0.8, 2.3], y: [0.8, 2.3] }, fn: (x) => 1 + 1 / x, xs: GOLD_Q.map(qnum), fixed: [PHI, PHI] },
    f: { ang: 132, ch: { x: [-0.05, 0.75], y: [-0.05, 0.75] }, fn: (x) => x / 2 + 0.25, xs: F_Q.map(qnum), fixed: [0.5, 0.5] },
    cos: { ang: 104, ch: { x: [0.45, 1.05], y: [0.45, 1.05] }, fn: Math.cos, xs: COS_X, fixed: [THETA, THETA] },
    quine: { ang: 76, ch: { x: [0, 3], y: [0, 2] }, path: [[0.5, 1.45], [1.5, 1.45], [2.5, 1.45], [0.5, 0.5], [1.5, 0.5], [2.5, 0.5]], fixed: [2.5, 0.5] },
    boot: { ang: 48, ch: { x: [0, 3], y: [0, 2] }, path: [[0.5, 1.0], [1.5, 1.0], [2.5, 1.0]], fixed: [2.5, 1.0] },
    escape: { ang: 20, ch: { x: [-0.25, 1.25], y: [-0.25, 1.25] }, fn: (x) => 1 - x, xs: FLIP_X, fixed: null }
  };
  ['id', 'f', 'cos', 'escape'].forEach((k) => { SL[k].path = cobweb(SL[k].xs); });
  SLICES.forEach((k) => { SL[k].segs = SL[k].path.length - 1; });
  /** The iterate of slice k at λ: the point along its path, and the iteration index. */
  function sliceAt(k, lam) {
    const s = SL[k], u = clamp(lam, 0, 1) * s.segs, i = Math.min(s.segs - 1, Math.floor(u)), f = u - i;
    const a = s.path[i], b = s.path[i + 1], p = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    const n = s.xs ? Math.min(s.xs.length - 1, Math.floor(u / 2 + 1e-9)) : Math.min(2, Math.floor(u * 2 / s.segs + 1e-9));
    return { u, i, f, p, n };
  }
  /** The residual |σ(xₙ) − xₙ| of the fixed-point equation along the iteration (0 for the tape slices once run). */
  function residualSeries(k) {
    if (k === 'id') return GOLD_Q.map((x) => Math.abs(qnum(qsub(qadd(Q1, qdiv(Q1, x)), x))));
    if (k === 'f') return F_Q.map((x) => Math.abs(qnum(qsub(qadd(qmul(x, Q(1, 2)), Q(1, 4)), x))));
    if (k === 'cos') return COS_X.map((x) => Math.abs(Math.cos(x) - x));
    if (k === 'escape') return FLIP_X.map((x) => Math.abs(1 - 2 * x));
    return [1, 1, 0];
  }
  // the 5 × 5 evaluation table of bits on the floor; its flipped diagonal is never one of its rows
  const TABLE5 = [[1, 0, 1, 1, 0], [0, 0, 1, 0, 1], [1, 1, 1, 0, 0], [0, 1, 0, 0, 1], [1, 0, 0, 1, 1]];
  const PCORE = 2;
  let escapeCache = null;
  function escapeAudit() {
    if (escapeCache) return clone(escapeCache);
    const diag = TABLE5.map((r, a) => r[a]), flipped = diag.map((x) => 1 - x);
    const inRange = TABLE5.some((r) => r.every((x, j) => x === flipped[j]));
    const differsAt = TABLE5.map((r, a) => r.map((x, j) => (x !== flipped[j] ? j : -1)).filter((j) => j >= 0));
    // every 3 × 3 and 2 × 2 bit table: the flipped diagonal is never a row (no fixed point of ¬ on {0, 1})
    const sweep = (n) => {
      let escaped = 0, total = 0, idInRange = 0;
      for (let code = 0; code < 2 ** (n * n); code++) {
        const g = (a, b) => (code >> (a * n + b)) & 1, rows = Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b) => g(a, b)));
        const d = Array.from({ length: n }, (_, a) => 1 - g(a, a)), di = Array.from({ length: n }, (_, a) => g(a, a));
        total++;
        if (!rows.some((r) => r.every((x, j) => x === d[j]))) escaped++;
        if (rows.some((r) => r.every((x, j) => x === di[j]))) idInRange++;
      }
      return { tables: total, escaped, identityDiagonalInRange: idInRange };
    };
    escapeCache = { table: TABLE5, diagonal: diag, flipped, inRange, differsAt, diagonalMismatch: differsAt.every((js, a) => js.includes(a)), sweep3: sweep(3), sweep2: sweep(2), flipHasFixedPoint: [0, 1].some((x) => 1 - x === x) };
    return clone(escapeCache);
  }
  let fatesCache = null;
  /** The sixteen binary fractional maps x ↦ (ax + b)/(cx + d), a, b, c, d ∈ {0, 1}, sorted into the four fates. */
  function fatesAudit() {
    if (fatesCache) return clone(fatesCache);
    const maps = [];
    for (let code = 0; code < 16; code++) {
      const a = (code >> 3) & 1, b = (code >> 2) & 1, c = (code >> 1) & 1, d = code & 1;
      const det = a * d - b * c, coeffs = [c, d - a, -b], disc = (d - a) ** 2 + 4 * b * c;
      const has = {
        empty: coeffs.every((x) => x === 0), dead: coeffs[0] === 0 && coeffs[1] === 0 && coeffs[2] === -1,
        collapse: (disc === 0 || disc === 4) && !coeffs.every((x) => x === 0) && !(coeffs[0] === 0 && coeffs[1] === 0 && coeffs[2] === -1), live: disc === 5
      };
      const fates = Object.keys(has).filter((k) => has[k]);
      maps.push({ abcd: [a, b, c, d], nondegenerate: det !== 0, coeffs, disc, fates, phi: (a === 1 && b === 1 && c === 1 && d === 0) || (a === 0 && b === 1 && c === 1 && d === 1) });
    }
    const nd = maps.filter((m) => m.nondegenerate), count = (f) => nd.filter((m) => m.fates[0] === f && m.fates.length === 1).length;
    fatesCache = {
      maps, nondegenerate: nd.length, uniqueFate: nd.every((m) => m.fates.length === 1),
      counts: { empty: count('empty'), dead: count('dead'), collapse: count('collapse'), live: count('live') },
      liveIffPhi: nd.every((m) => m.fates.includes('live') === m.phi), live: nd.filter((m) => m.fates.includes('live')).map((m) => ({ abcd: m.abcd, coeffs: m.coeffs, disc: m.disc }))
    };
    return clone(fatesCache);
  }
  function prismAudit() {
    const golden = GOLD_Q.map(qasc), fseq = F_Q.map(qasc), fx = Q(1, 2);
    return {
      core: { p: PCORE, value: TABLE5[PCORE][PCORE] },
      id: { map: '(x + 1)/x', iterates: golden, fixedPolynomial: 'x^2 - x - 1', discriminant: 5, phi: PHI, lastGap: Math.abs(qnum(GOLD_Q[8]) - PHI) },
      f: { map: 'x/2 + 1/4', iterates: fseq, fixedPoint: qasc(fx), fixedExact: qeq(qadd(qmul(fx, Q(1, 2)), Q(1, 4)), fx), closedForm: F_Q.every((x, n) => qeq(x, qsub(Q(1, 2), Q(1, 2n ** BigInt(n + 1))))) },
      cos: { thetaStar: THETA, residual: Math.abs(Math.cos(THETA) - THETA), from1: COS_X.slice(), boundHolds: COS_X.every((x, n) => Math.abs(x - THETA) <= Math.sin(1) ** n * (1 - THETA) + 1e-15) },
      quine: quineVMAudit([0, 99, 99]).isQuine, boot: ddcAudit([64, 0], [1, 0]).B2, escape: escapeAudit().inRange === false
    };
  }

  /* ---------- 2. polynomial ideals ---------- */
  const IDEALS = {
    waist: { v: 'X', P: ['2', '-3', '4', '6'], D: ['-1', '2'], dName: '2X − 1', pName: 'P(X)' },
    jet: { v: 'η', P: ['1', '2', '3', '4', '5'], D: ['0', '0', '0', '1'], dName: 'η³', pName: 'J(η)' },
    hadron: { v: 'x', P: ['0', '0', '0', '3'], D: ['-1', '0', '0', '3'], dName: '3x³ − 1', pName: '3x³' },
    quark: { v: 'x', P: ['0', '1', '0', '3'], D: ['-1', '0', '0', '3'], dName: '3x³ − 1', pName: 'x + 3x³' },
    unit: { v: 'X', P: ['2', '-3', '4', '6'], D: ['1'], dName: '1', pName: 'P(X)' },
    zero: { v: 'X', P: ['2', '-3', '4', '6'], D: [], dName: '0', pName: 'P(X)' }
  };
  const IDEAL_KEYS = Object.keys(IDEALS);
  const divCache = new Map();
  function divOf(key) {
    if (divCache.has(key)) return divCache.get(key);
    const I = IDEALS[key], Pp = pparse(I.P), Dp = pparse(I.D), A = longDivision(Pp, Dp);
    const out = Object.assign({ key, I, Pp, Dp, Pf: Pp.map(qnum) }, A, { statesF: A.states.map((st) => ({ W: st.W.map(qnum), QD: st.QD.map(qnum) })) });
    divCache.set(key, out);
    return out;
  }
  /** The division at λ: s = λ · steps, coefficients interpolated between the exact states. */
  function slicerState(key, lam) {
    const A = divOf(key), n = A.steps, s = clamp(lam, 0, 1) * n, i = Math.min(Math.max(0, n - 1), Math.floor(s)), f = n ? s - i : 0;
    const a = A.statesF[i], b = A.statesF[Math.min(n, i + 1)], at = (arr, k) => (k < arr.length ? arr[k] : 0);
    const W = [0, 1, 2, 3, 4].map((k) => at(a.W, k) + (at(b.W, k) - at(a.W, k)) * f);
    const QD = [0, 1, 2, 3, 4].map((k) => at(a.QD, k) + (at(b.QD, k) - at(a.QD, k)) * f);
    const done = Math.min(n, Math.floor(s + 1e-9));
    return { A, n, s, i, f, W, QD, done, exact: A.states[done] };
  }

  /* ---------- 3. shifted division, Euclidean division and FRACTRAN ---------- */
  function shiftedDivisionAudit(N = 64, d = 8) {
    const n = BigInt(N), dd = BigInt(d);
    if (n < 1n || dd < 1n) throw new RangeError('shiftedDivisionAudit(N ≥ 1, d ≥ 1)');
    const qp = (n - 1n) / dd, rp = ((n - 1n) % dd) + 1n, qe = n / dd, re = n % dd;
    return {
      N: String(n), d: String(dd),
      shifted: { q: String(qp), r: String(rp), identity: qp * dd + rp === n, inRange: rp >= 1n && rp <= dd, quotientBlock: String(qp * dd) },
      euclid: { q: String(qe), r: String(re), identity: qe * dd + re === n, inRange: re >= 0n && re < dd },
      shares: { quotient: qasc(Q(qp * dd, n)), remainder: qasc(Q(rp, n)) }
    };
  }
  /** A FRACTRAN run: the first rule A/D whose D divides n fires (n ↦ n/D · A); with none the run halts and stays. */
  function fractranAudit(n0 = 12, prog = [['65', '6']], k = 4) {
    const rules = prog.map(([a, d]) => [BigInt(a), BigInt(d)]);
    const stepOf = (n) => { for (const [a, d] of rules) if (n % d === 0n) return (n / d) * a; return null; };
    const run = [BigInt(n0)];
    let haltAt = null;
    for (let i = 0; i < k; i++) { const m = stepOf(run[i]); if (m == null) { if (haltAt == null) haltAt = i; run.push(run[i]); } else run.push(m); }
    if (haltAt == null && stepOf(run[k]) == null) haltAt = k;
    const D0 = rules[0][1], w = 8, W = 2n ** BigInt(w);
    return {
      program: prog.map(([a, d]) => `${a}/${d}`), run: run.map(String), haltAt,
      divisions: run.map((n) => ({ n: String(n), q: String(n / D0), r: String(n % D0) })),
      stableAfterHalt: haltAt == null ? null : run.slice(haltAt).every((x) => x === run[haltAt]),
      machine: { w, fits: run.every((n) => n < W) && D0 > 0n && D0 < W, divPositiveRunTime: 2 * (w + 1) + 3 + w * (6 * (w + 1) + 10) + 1 }
    };
  }
  const DIV_KEYS = ['shifted', 'euclid', 'fractran'];
  const SHIFT = shiftedDivisionAudit(64, 8), FRAC = fractranAudit(12, [['65', '6']], 4);
  // the 8 × 8 lattice: cell (i, j), cyclic diagonal k = (j − i) mod 8; shifted division folds k = 1..7, Euclid also k = 0
  const FOLD = { shifted: [1, 2, 3, 4, 5, 6, 7], euclid: [1, 2, 3, 4, 5, 6, 7, 0] };
  const OC = 0.2;
  const octXY = (i, j) => [(j - 3.5) * OC, (3.5 - i) * OC];
  function octState(div, lam) {
    if (div === 'fractran') {
      // one discrete machine step 12 ↦ 130; N is always an exact machine state, visBlocks only animates the block mesh in between
      const l = clamp(lam, 0, 1), step = l === 1 ? 1 : 0, inFlight = l > 0 && l < 1;
      const N = step === 0 ? 12 : 130, visBlocks = inFlight ? Math.round(12 + (130 - 12) * l) : N;
      return { div, lam: l, N, step, inFlight, visBlocks, q: Math.floor(N / 6), r: N % 6, halted: step === 1 };
    }
    const order = FOLD[div], kf = clamp(lam, 0, 1) * order.length, folded = Math.min(order.length, Math.floor(kf + 1e-9));
    return { div, lam, order, kf, folded, frac: kf - folded, remaining: 64 - 8 * folded, done: folded >= order.length };
  }

  /* ---------- 4. the two-part self-quoting bytecode VM ---------- */
  /** evalQuineVM: 0 loads the next byte into reg (halts without one), 99 prints [0, reg, reg], any other byte prints itself. */
  function evalQuineVM(progIn) {
    const prog = progIn.map((x) => Math.trunc(Number(x)));
    let pc = 0, reg = 0, guard = 0;
    const out = [], trace = [{ pc, reg, out: [], op: 'INIT', at: null }];
    while (pc < prog.length && guard++ < 4096) {
      const op = prog[pc];
      if (op === 0) {
        if (pc + 1 < prog.length) { reg = prog[pc + 1]; pc += 2; trace.push({ pc, reg, out: out.slice(), op: 'LOAD_QUOTE_LIT', at: pc - 2 }); }
        else { trace.push({ pc, reg, out: out.slice(), op: 'HALT', at: pc }); break; }
      } else if (op === 99) { out.push(0, reg, reg); pc += 1; trace.push({ pc, reg, out: out.slice(), op: 'EMIT_QUOTED_SELF', at: pc - 1 }); }
      else { out.push(op); pc += 1; trace.push({ pc, reg, out: out.slice(), op: 'RAW', at: pc - 1 }); }
    }
    return { prog, out, trace, pc, reg };
  }
  function quineVMAudit(progIn = [0, 99, 99]) {
    const R = evalQuineVM(progIn), same = R.out.length === R.prog.length;
    return {
      prog: R.prog, out: R.out, finalPc: R.pc, finalReg: R.reg, steps: R.trace.length - 1,
      residual: same ? R.out.map((x, i) => x - R.prog[i]) : null, lengthDeficit: R.out.length - R.prog.length,
      isQuine: same && R.out.every((x, i) => x === R.prog[i]), trace: clone(R.trace)
    };
  }
  const enumCache = new Map();
  /** Every three-byte program [0, d, b] with lo ≤ d, b ≤ hi: which ones print themselves. */
  function quineEnumerationAudit(lo = -128, hi = 255) {
    const key = `${lo}|${hi}`;
    if (!enumCache.has(key)) {
      const found = [];
      let total = 0;
      for (let d = lo; d <= hi; d++) for (let b = lo; b <= hi; b++) {
        total++;
        const R = evalQuineVM([0, d, b]);
        if (R.out.length === 3 && R.out[0] === 0 && R.out[1] === d && R.out[2] === b) found.push([0, d, b]);
      }
      enumCache.set(key, { range: [lo, hi], programs: total, quines: found });
    }
    return clone(enumCache.get(key));
  }
  const PROG_KEYS = ['0,99,99', '0,42,99', '0,99,42', '0,99,0'];
  const vmCache = new Map();
  const vmOf = (key) => { if (!vmCache.has(key)) vmCache.set(key, evalQuineVM(key.split(',').map(Number))); return vmCache.get(key); };
  function quineState(key, lam) {
    const R = vmOf(key), n = R.trace.length - 1, t = clamp(lam, 0, 1) * n, i = Math.min(n - 1, Math.floor(t)), f = t - i;
    const a = R.trace[i], b = R.trace[i + 1], done = Math.min(n, Math.floor(t + 1e-9));
    // bytes of the step being executed appear one after another
    const grow = b.out.length - a.out.length, shown = a.out.length + Math.min(grow, Math.floor(f * grow + 1e-9) + (f > 0 && grow ? 1 : 0));
    const out = (f >= 1 - 1e-9 ? b.out : b.out.slice(0, shown));
    return { R, n, t, i, f, a, b, done, out: t >= n - 1e-9 ? R.out : out, pc: a.pc + (b.pc - a.pc) * f, reg: f > 0.5 ? b.reg : a.reg, op: b.op, finished: t >= n - 1e-9 };
  }

  /* ---------- 5. the two-slot bootstrap and DDC ---------- */
  const SRC = [64, 0];
  /** compile((isa_B, t_B), (isa_S, t_S)) = (isa_S, t_S + [isa_S = 64] · t_B) for isa_B ≥ 1, and (0, 0) for isa_B = 0. */
  const compile = (B, S) => (B[0] >= 1 ? [S[0], S[1] + (S[0] === 64 ? B[1] : 0)] : [0, 0]);
  const peq2 = (a, b) => a[0] === b[0] && a[1] === b[1];
  function ddcAudit(test = [64, 404], seed = [1, 0], source = SRC) {
    const T = test.map(Number), Sd = seed.map(Number), S = source.map(Number);
    const self = compile(T, S), B1 = compile(Sd, S), B2 = compile(B1, S), diff = [T[0] - B2[0], T[1] - B2[1]];
    return {
      test: T, seed: Sd, source: S, selfCompile: self, testIsFixedPoint: peq2(self, T), B1, B2, B2IsFixedPoint: peq2(compile(B2, S), B2),
      cleanIsFixedPoint: peq2(compile([64, 0], S), [64, 0]), behaviouralProjectionAgrees: T[0] === B2[0],
      diff, detected: diff[0] !== 0 || diff[1] !== 0, reference: B2
    };
  }
  const SEEDS = { honest: { test: [64, 404], seed: [1, 0] }, collude: { test: [64, 404], seed: [1, 404] }, clean: { test: [64, 0], seed: [1, 0] } };
  const SEED_KEYS = Object.keys(SEEDS);
  const ddcCache = new Map();
  const ddcOf = (key) => { if (!ddcCache.has(key)) ddcCache.set(key, ddcAudit(SEEDS[key].test, SEEDS[key].seed)); return ddcCache.get(key); };
  function ddcState(key, lam) {
    const A = ddcOf(key), ph = clamp(lam, 0, 1) * 4, i = Math.min(3, Math.floor(ph)), f = ph - i;
    const g = (k) => clamp(ph - k, 0, 1);                       // growth of stage k ∈ {0: self, 1: B₁, 2: B₂, 3: compare}
    return { A, ph, i, f, gSelf: g(0), gB1: g(1), gB2: g(2), gCmp: g(3), step: Math.min(4, Math.floor(ph + 1e-9)) };
  }

  /* ---------- state ---------- */
  const S = { scene: 'prism', lens: 'math', lam: 1, sigma: 'cos', ideal: 'waist', div: 'shifted', prog: '0,99,99', seed: 'honest' };
  function model() {
    return { lam: S.lam, sl: sliceAt(S.sigma, S.lam), dv: slicerState(S.ideal, S.lam), oc: octState(S.div, S.lam), vm: quineState(S.prog, S.lam), dd: ddcState(S.seed, S.lam) };
  }
  /** The discrete steps of the current scene (for the step button and the readout). */
  function stepsOf() {
    if (S.scene === 'prism') return SL[S.sigma].segs;
    if (S.scene === 'slicer') return divOf(S.ideal).steps;
    if (S.scene === 'octarcon') return S.div === 'fractran' ? 1 : FOLD[S.div].length;
    if (S.scene === 'quine') return vmOf(S.prog).trace.length - 1;
    return 4;
  }
  function stepIndex(lam) {
    if (S.scene === 'octarcon' && S.div === 'fractran') return octState('fractran', lam).step;
    return Math.min(stepsOf(), Math.floor(clamp(lam, 0, 1) * stepsOf() + 1e-6));
  }

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probe = document.createElement('div'); probe.hidden = true; probe.style.position = 'absolute'; tagBox.appendChild(probe);
  const options = { canvas: $('cv'), yaw: VIEWS.prism[0], pitch: VIEWS.prism[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  /** A hexagonal column of radius r on [z0, z1] around (cx, cy). */
  function pushHex(m, cx, cy, r, z0, z1) {
    const b = m.vertices.length;
    for (const z of [z0, z1]) for (let k = 0; k < 6; k++) { const a = PI / 6 + k * PI / 3; m.vertices.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]); }
    m.faces.push([b + 5, b + 4, b + 3, b + 2, b + 1, b], [b + 6, b + 7, b + 8, b + 9, b + 10, b + 11]);
    for (let k = 0; k < 6; k++) { const k1 = (k + 1) % 6; m.faces.push([b + k, b + k1, b + 6 + k1, b + 6 + k]); }
  }
  /** A T-diagram compiler at (cx, cy) whose height is scaled by g: a stem and a crossbar (Bratman's T). */
  const T_BAR = 0.22, T_STEM = 0.07, T_DEP = 0.065, T_Z1 = 0.42, T_Z2 = 0.56;
  function pushT(m, cx, cy, g) {
    if (g <= 0.001) return;
    pushBox(m, cx - T_STEM, cx + T_STEM, cy - T_DEP, cy + T_DEP, 0, T_Z1 * g);
    pushBox(m, cx - T_BAR, cx + T_BAR, cy - T_DEP, cy + T_DEP, T_Z1 * g, T_Z2 * g);
  }
  const mesh = () => ({ vertices: [], faces: [] });
  const rect3 = (f, x0, y0, x1, y1) => [f(x0, y0), f(x1, y0), f(x1, y1), f(x0, y1)];

  /* scene geometry shared by drawing, fitting and the handle */
  const RS = 1.5, ZS0 = 0.24, HS = 0.74, WS = 0.62;              // the arc of screens behind the prism
  const CORE_TOP = [0, 0, 1.0];
  const scrAxes = (k) => { const a = SL[k].ang * PI / 180; return { C: [RS * Math.cos(a), RS * Math.sin(a), ZS0], T: [Math.sin(a), -Math.cos(a), 0], N: [-Math.cos(a), -Math.sin(a), 0] }; };
  /** A point on screen k: u ∈ [−1/2, 1/2] across, v ∈ [0, 1] up, lifted off the screen towards the core by `lift`. */
  function scr(k, u, v, lift = 0) { const A = scrAxes(k); return v3.add(v3.add(v3.add(A.C, v3.scale(A.T, u * WS)), [0, 0, v * HS]), v3.scale(A.N, lift)); }
  /** A point of the chart drawn on screen k, in that slice's own coordinates. */
  function chartPt(k, x, y, lift = 0.012) {
    const c = SL[k].ch, m = 0.1;
    return scr(k, -0.5 + m + (1 - 2 * m) * (x - c.x[0]) / (c.x[1] - c.x[0]), m + (1 - 2 * m) * (y - c.y[0]) / (c.y[1] - c.y[0]), lift);
  }
  const TC = 0.22;
  const tabXY = (a, b) => [(b - PCORE) * TC, (PCORE - a) * TC];
  const tabH = (bit) => (bit ? 0.13 : 0.05);
  const FLIP_Y = (PCORE - 4) * TC - 0.42;
  const SX = (k) => (k - 2) * 0.46, ROWY = { P: -0.62, QD: 0, R: 0.62 }, BW = 0.085, BD = 0.13;
  const hz = (v) => 0.3 * Math.asinh(1.6 * v);
  const planeX = (key) => { const A = divOf(key); return A.zeroIdeal ? SX(-0.5) : SX(A.degD - 0.5); };
  const QX = (k) => (k - 1) * 0.42, QYP = 0.55, QYO = -0.05, QYR = -0.68, REGX = -1.08;
  const qbH = (v) => 0.06 + 0.55 * Math.min(1, Math.abs(v) / 99);
  const DPOS = { test: [-1.3, 0.25], self: [-0.6, 0.25], seed: [0.12, 0.25], b1: [0.8, 0.25], b2: [1.48, 0.25], src: [-0.95, -0.42], src1: [0.46, -0.42], src2: [1.14, -0.42], cmp: [0.25, -0.88] };
  const payH = (t) => t / 1000;
  const FRX = (r) => -0.96 + r * 0.088, FRY = (c) => (c - 2.5) * 0.088;

  /* scene layouts: the fit points of each scene (independent of λ, so the frame holds while the rail plays) */
  const FIT = {
    prism: () => {
      const out = [[-0.6, -0.6, 0], [0.6, -0.6, 0], [0.6, 0.6, 0], [-0.6, 0.6, 0], [0, 0, 1.05], [-0.6, FLIP_Y - 0.1, 0], [0.6, FLIP_Y - 0.1, 0]];
      SLICES.forEach((k) => { for (const [u, v] of [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]]) out.push(scr(k, u, v)); });
      return out;
    },
    slicer: () => [[-1.32, -0.95, -0.8], [1.2, -0.95, -0.8], [1.2, 0.95, -0.8], [-1.32, 0.95, -0.8], [-1.32, -0.95, 1.0], [1.2, 0.95, 1.05], [-1.32, 0.95, 1.05], [1.2, -0.95, 1.0]],
    // every corner of the box that holds the 8 × 8 lattice (columns up to 0.34) and the FRACTRAN slab
    octarcon: () => { const out = []; for (const x of [-0.98, 0.98]) for (const y of [-0.9, 0.9]) for (const z of [0, 0.4]) out.push([x, y, z]); return out; },
    quine: () => [[REGX - 0.2, -0.95, -0.4], [1.05, -0.95, -0.4], [1.05, 0.85, 0], [REGX - 0.2, 0.85, 0], [QX(1), QYP, 0.95], [REGX, QYP, 0.75], [1.05, QYO, 0.7]],
    ddc: () => [[-1.62, -0.3, 0], [1.78, -0.3, 0], [1.78, 0.45, 0], [-1.62, 0.45, 0], [-1.3, 0.25, 1.05], [0, 0.6, 1.1], [0.25, -1.1, 0], [0.25, -0.88, 0.48], [1.48, 0.25, 1.0], [-0.95, -0.6, 0]]
  };
  const fitCache = new Map();
  const fitPts = () => { if (!fitCache.has(S.scene)) fitCache.set(S.scene, FIT[S.scene]()); return fitCache.get(S.scene); };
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
    const D = { prism: drawPrism, slicer: drawSlicer, octarcon: drawOctarcon, quine: drawQuine, ddc: drawDdc }[S.scene];
    const anchor = D(Mx, at);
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

  /* -- scene 1: the diagonal prism and its six definition slices -- */
  const SLICE_NAME = { id: 'σ = id', f: 'σ = f', cos: 'σ = cos', quine: 'Quote∘Print', boot: 'Compile', escape: '¬x = 1 − x' };
  const SLICE_MODEL = { id: ['ψ = ψ(ψ)', 'ψ = ψ(ψ)'], f: ['f(x) = x', 'f(x) = x'], cos: ['cos θ = θ', 'cos θ = θ'], quine: ['Quine', 'Quine'], boot: ['自举 Exec', 'bootstrap Exec'], escape: ['逃逸 ¬x', 'escape ¬x'] };
  function drawPrism(Mx, at) {
    const sel = S.sigma, model = S.lens === 'model', it = Mx.sl, esc = sel === 'escape';
    // the floor plate and the 5 × 5 table: off-diagonal cells dim, the diagonal eval(a, a) violet
    sc.surface('pr-floor', (u, v) => [-0.62 + 1.24 * u, -0.62 + 1.24 * v, -0.01], { u: [0, 1], v: [0, 1], nu: 5, nv: 5,
      value: (u, v) => u - 0.7 * v, colors: [P.faint, P.dim], range: [-0.8, 1], grid: { every: [1, 1], color: P.ink, alpha: 0.14 }, pick: false });
    const off = mesh(), dia = mesh(), core = mesh(), hb = 0.085;
    for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) {
      if (a === PCORE && b === PCORE) continue;
      const [x, y] = tabXY(a, b);
      pushBox(a === b ? dia : off, x - hb, x + hb, y - hb, y + hb, 0, tabH(TABLE5[a][b]));
    }
    pushHex(core, 0, 0, 0.13, 0, CORE_TOP[2]);
    sc.poly('pr-off', off, { color: P.dim, edges: P.ink });
    sc.poly('pr-dia', dia, { color: P.violet, edges: P.ink });
    sc.poly('pr-core', core, { color: P.violet, edges: P.ink });
    at(CORE_TOP, model ? L('对角核 eval(p, p)', 'diagonal core eval(p, p)') : 'eval(p, p)', 'raw c-vi backed', 9, [-1, -0.6]);
    // the escape: the flipped diagonal as a magenta row in front of the table, each cell unlike row a at cell a
    if (esc) {
      const E = escapeAudit(), fl = mesh(), shown = Math.min(5, Math.floor(clamp(S.lam, 0, 1) * 5.0001 + 1e-9));
      for (let b = 0; b < 5; b++) {
        const [x] = tabXY(0, b), y = FLIP_Y;
        if (b < Math.max(1, shown)) pushBox(fl, x - hb, x + hb, y - hb, y + hb, 0, tabH(E.flipped[b]));
        if (b < shown) { const [dx, dy] = tabXY(b, b); sc.line([[x, y + hb, tabH(E.flipped[b])], [dx, dy - hb, tabH(TABLE5[b][b])]], { color: P.magenta, width: 1.4, dash: [3, 3], alpha: 0.85 }); }
      }
      sc.poly('pr-flip', fl, { color: P.magenta, edges: P.ink });
      at([0, FLIP_Y, 0.1], model ? L('翻转的对角逃出整张表', 'the flipped diagonal escapes the table') : '¬diag = (0, 1, 0, 1, 0) ∉ rows', 'raw c-mg backed small', 10, [0, 1]);
    }
    // the six screens: a lit slab each, the chart of its slice drawn on it
    SLICES.forEach((k) => {
      const A = scrAxes(k), active = k === sel;
      sc.surface(`pr-scr-${k}`, (u, v) => v3.add(scr(k, u - 0.5, v), v3.scale(A.N, -0.004)), { u: [0, 1], v: [0, 1], nu: 4, nv: 4,
        value: (u, v) => 0.6 * u - v, colors: [P.faint, P.dim], range: [-1, 0.6], grid: { every: [2, 2], color: P.ink, alpha: 0.1 }, pick: false });
      sc.line(rect3((u, v) => scr(k, u, v, 0.008), -0.5, 0, 0.5, 1), { color: active ? P.ink : P.dim, width: active ? 1.6 : 1, alpha: active ? 0.9 : 0.6, close: true });
      drawScreen(k, active, active ? it : null);
      at(scr(k, 0, 1.02), SLICE_NAME[k], `raw ${k === 'escape' ? 'c-mg' : active ? 'c-ik' : 'c-dm'} backed small`, active ? 8 : 4, [0, -1]);
    });
    // the beams: faint violet to every landing, the chosen one follows its iterate
    SLICES.forEach((k) => { if (k !== sel) sc.line([CORE_TOP, landing(k)], { color: P.violet, width: 1, alpha: 0.35, dash: [4, 4] }); });
    const head = chartPt(sel, it.p[0], it.p[1], 0.02);
    sc.tube('pr-beam', [CORE_TOP, v3.lerp(CORE_TOP, head, 0.5), head], { color: esc ? P.magenta : P.cyan, width: 3.6, glow: 0.35, pick: false });
    if (!esc && S.lam >= 0.999) {
      const b = landing(sel);
      at(b, landingText(sel, model), 'raw c-cy backed', 10, [0.8, 0.9]);
    } else if (esc) at(head, L(`xₙ = ${FLIP_X[it.n]} · ¬xₙ = ${1 - FLIP_X[it.n]}`, `xₙ = ${FLIP_X[it.n]} · ¬xₙ = ${1 - FLIP_X[it.n]}`), 'raw c-mg backed small', 9, [0.8, 0.9]);
    return head;
  }
  function landing(k) { const f = SL[k].fixed; return f ? chartPt(k, f[0], f[1], 0.02) : chartPt(k, 0.5, 0.5, 0.02); }
  function landingText(k, model) {
    if (k === 'id') return model ? L('ψ = ψ(ψ) · 活命运 φ', 'ψ = ψ(ψ) · live fate φ') : `φ ≈ ${fix(PHI, 6)} · Δ = 5`;
    if (k === 'f') return model ? L('f(x*) = x* = 1/2', 'f(x*) = x* = 1/2') : 'f(1/2) = 1/2';
    if (k === 'cos') return `θ* ≈ ${fix(THETA, 6)}`;
    if (k === 'quine') return model ? L('自吐 [0, 99, 99]', 'self-print [0, 99, 99]') : 'out = [0, 99, 99]';
    return model ? L('自举核 B<sub>C</sub>* = (64, 0)', 'bootstrap core B<sub>C</sub>* = (64, 0)') : '(64, 0) ↦ (64, 0)';
  }
  /** The chart of one slice on its screen; `it` is the iterate when the slice is the chosen one. */
  function drawScreen(k, active, it) {
    const s = SL[k], c = s.ch, al = active ? 1 : 0.45, pt = (x, y) => chartPt(k, x, y);
    if (k === 'quine' || k === 'boot') return drawTapeScreen(k, active, it);
    sc.line([pt(c.x[0], c.x[0]), pt(Math.min(c.x[1], c.y[1]), Math.min(c.x[1], c.y[1]))], { color: P.ink, width: 1.1, alpha: 0.75 * al });
    if (k === 'escape') {
      sc.bead(pt(0, 1), { key: `pr-e0-${k}`, color: P.magenta, r: active ? 4.6 : 3.4, alpha: al });
      sc.bead(pt(1, 0), { key: `pr-e1-${k}`, color: P.magenta, r: active ? 4.6 : 3.4, alpha: al });
    } else {
      const xs = Array.from({ length: 41 }, (_, i) => c.x[0] + (c.x[1] - c.x[0]) * i / 40).filter((x) => { const y = s.fn(x); return y >= c.y[0] && y <= c.y[1]; });
      sc.line(xs.map((x) => pt(x, s.fn(x))), { color: P.violet, width: active ? 2.4 : 1.4, alpha: al });
      sc.bead(pt(s.fixed[0], s.fixed[1]), { key: `pr-fix-${k}`, color: P.cyan, r: active ? 5.2 : 3.4, alpha: active ? 1 : 0.7 });
    }
    const col = k === 'escape' ? P.magenta : P.cyan;
    if (active && it) {
      const pts = s.path.slice(0, it.i + 1).map(([x, y]) => pt(x, y)).concat([pt(it.p[0], it.p[1])]);
      if (pts.length >= 2) sc.line(pts, { color: col, width: 1.8, alpha: 0.95 });
    } else sc.line(s.path.map(([x, y]) => pt(x, y)), { color: col, width: 1, alpha: 0.35 });
  }
  function drawTapeScreen(k, active, it) {
    const al = active ? 1 : 0.5, pt = (x, y) => chartPt(k, x, y), u = it ? it.u : SL[k].segs;
    if (k === 'quine') {
      const prog = [0, 99, 99];
      for (let j = 0; j < 3; j++) {
        sc.line(rect3(pt, j + 0.12, 1.15, j + 0.88, 1.8), { color: P.dim, width: 1, alpha: al, close: true });
        sc.fan(rect3(pt, j + 0.2, 1.2, j + 0.8, 1.2 + 0.55 * Math.max(0.08, prog[j] / 99)), { fill: P.violet, alpha: 0.8 * al, color: P.violet, strokeAlpha: al, width: 1 });
        sc.line(rect3(pt, j + 0.12, 0.2, j + 0.88, 0.85), { color: P.dim, width: 1, alpha: al, close: true });
        if (u >= 2 + j + 0.5) sc.fan(rect3(pt, j + 0.2, 0.25, j + 0.8, 0.25 + 0.55 * Math.max(0.08, prog[j] / 99)), { fill: P.cyan, alpha: 0.85 * al, color: P.cyan, strokeAlpha: al, width: 1 });
      }
    } else {
      // seed, B₁, B₂ as small T outlines; the seed is violet, the compiled cores cyan
      [0, 1, 2].forEach((j) => {
        const cx = j + 0.5, col = j === 0 ? P.violet : P.cyan, on = j === 0 || u >= j - 0.5;
        sc.line([pt(cx - 0.36, 1.45), pt(cx + 0.36, 1.45), pt(cx + 0.36, 1.2), pt(cx + 0.11, 1.2), pt(cx + 0.11, 0.55), pt(cx - 0.11, 0.55), pt(cx - 0.11, 1.2), pt(cx - 0.36, 1.2)], { color: col, width: 1.6, alpha: (on ? 1 : 0.3) * al, close: true });
      });
      sc.line([pt(0.9, 1.75), pt(2.1, 1.75)], { color: P.dim, width: 1, alpha: al });
    }
    const col = P.cyan;
    if (active && it) {
      const pts = SL[k].path.slice(0, it.i + 1).map(([x, y]) => pt(x, y)).concat([pt(it.p[0], it.p[1])]);
      if (pts.length >= 2) sc.line(pts, { color: col, width: 1.6, alpha: 0.9, dash: [3, 3] });
    }
    sc.bead(pt(SL[k].fixed[0], SL[k].fixed[1]), { key: `pr-fix-${k}`, color: P.cyan, r: active ? 5 : 3.4, alpha: active ? 1 : 0.7 });
  }

  /* -- scene 2: the polynomial slicer -- */
  function drawSlicer(Mx, at) {
    const dv = Mx.dv, A = dv.A, I = A.I, model = S.lens === 'model', done = S.lam >= 0.999, px = planeX(S.ideal);
    sc.surface('sl-floor', (u, v) => [-1.3 + 2.48 * u, -0.95 + 1.9 * v, 0], { u: [0, 1], v: [0, 1], nu: 6, nv: 3, color: P.dim, alpha: 0.2, grid: { every: [1, 1], color: P.ink, alpha: 0.22 }, pick: false });
    // the remainder zone of the R row (degrees below deg D)
    if (!A.zeroIdeal && A.degD > 0) sc.fan([[SX(-0.5), ROWY.R - 0.24, 0.004], [px, ROWY.R - 0.24, 0.004], [px, ROWY.R + 0.24, 0.004], [SX(-0.5), ROWY.R + 0.24, 0.004]], { fill: P.cyan, alpha: 0.12, color: P.cyan, strokeAlpha: 0.5, width: 1 });
    const groups = { vi: mesh(), mg: mesh(), cy: mesh() };
    const bar = (g, k, y, v) => { if (Math.abs(v) < 1e-9) return; const h = hz(v); pushBox(g, SX(k) - BW, SX(k) + BW, y - BD, y + BD, Math.min(0, h), Math.max(0, h)); };
    for (let k = 0; k <= 4; k++) { bar(groups.vi, k, ROWY.P, k < A.Pf.length ? A.Pf[k] : 0); bar(groups.mg, k, ROWY.QD, dv.QD[k]); bar(groups.cy, k, ROWY.R, dv.W[k]); }
    if (groups.vi.faces.length) sc.poly('sl-p', groups.vi, { color: P.violet, edges: P.ink });
    if (groups.mg.faces.length) sc.poly('sl-qd', groups.mg, { color: P.magenta, edges: P.ink });
    if (groups.cy.faces.length) sc.poly('sl-r', groups.cy, { color: P.cyan, edges: P.ink });
    // the slicing plane at deg D − 1/2
    if (!A.zeroIdeal) {
      sc.surface('sl-plane', (u, v) => [px, -0.95 + 1.9 * u, -0.78 + 1.78 * v], { u: [0, 1], v: [0, 1], nu: 2, nv: 4, color: P.dim, alpha: 0.24, grid: { every: [1, 1], color: P.ink, alpha: 0.3 }, pick: false });
      sc.line([[px, -0.95, -0.78], [px, 0.95, -0.78], [px, 0.95, 1.0], [px, -0.95, 1.0]], { color: P.ink, width: 1.2, alpha: 0.7, close: true });
      at([px, -0.95, 1.0], model ? L(`定义 D = ${I.dName}`, `definition D = ${I.dName}`) : `deg D = ${A.degD} · D = ${I.dName}`, 'raw c-ik backed small', 8, [0.3, -1]);
    } else at([SX(2), -0.95, 0.9], model ? L('零理想 (0)：不立定义，什么也不折叠', 'zero ideal (0): no definition, nothing folds') : L('(0)：没有非零除式，R = P', '(0): no nonzero divisor, R = P'), 'raw c-ik backed small', 8, [0, -1]);
    // degree ticks along the front
    for (let k = 0; k <= 4; k++) at([SX(k), -0.95, 0], k === 0 ? `${I.v}⁰` : I.v + (k === 1 ? '' : sup(k)), 'raw c-dm small', 2, [0, 1], true);
    // row labels: the input, the folded part and the remainder
    const fin = A.states[A.steps];
    at([SX(-0.5) - 0.05, ROWY.P, 0.05], `${I.pName} = ${pstr(A.Pp, I.v)}`, 'raw c-vi backed small', 7, [-1, 0.3]);
    at([SX(-0.5) - 0.05, ROWY.QD, 0.05], A.zeroIdeal ? 'Q · D = 0' : `Q · D = (${pstr(dv.exact.Qs, I.v)})(${I.dName})`, 'raw c-mg backed small', 6, [-1, 0.1]);
    const rTxt = done ? `R = ${pstr(fin.W, I.v)}` : `W${['₀', '₁', '₂', '₃', '₄'][dv.done] || ''} = ${pstr(dv.exact.W, I.v)}`;
    at([SX(-0.5) - 0.05, ROWY.R, 0.05], rTxt, 'raw c-cy backed small', 9, [-1, -0.2]);
    if (done) {
      const remark = S.ideal === 'waist' ? `R = P(1/2) = ${qstr(peval(A.Pp, Q(1, 2)))}` : S.ideal === 'hadron' ? (model ? L('R = 1 ∈ ℚ：强子单态出射', 'R = 1 ∈ ℚ: a hadron singlet leaves') : 'R = 1 ∈ ℚ · 1')
        : S.ideal === 'quark' ? (model ? L('R = 1 + x ∉ ℚ：禁闭', 'R = 1 + x ∉ ℚ: confined') : 'R = 1 + x ∉ ℚ · 1') : S.ideal === 'unit' ? (model ? L('R ≡ 0：实在化为乌有', 'R ≡ 0: reality vanishes') : 'R ≡ 0 · ℚ[X]/(1) = {0}')
          : S.ideal === 'jet' ? L('R = 二阶射流 1 + 2η + 3η²', 'R = the 2-jet 1 + 2η + 3η²') : null;
      const top = [SX(Math.max(0, pdeg(fin.W))), ROWY.R + 0.2, Math.max(0.1, hz(dv.W[Math.max(0, pdeg(fin.W))]))];
      if (remark) at(top, remark, 'raw c-cy backed', 10, [0.6, -1]);
    }
    return slicerAnchor(S.lam);
  }
  function slicerAnchor(lam) {
    const A = divOf(S.ideal), x0 = SX(pdeg(A.Pp)), x1 = planeX(S.ideal), l = clamp(lam, 0, 1);
    return [x0 + (x1 - x0) * l, ROWY.R, 0.95];
  }

  /* -- scene 3: the 8 × 8 lattice and the FRACTRAN slab -- */
  function drawOctarcon(Mx, at) {
    const oc = Mx.oc, model = S.lens === 'model';
    if (S.div === 'fractran') return drawFractran(oc, at, model);
    sc.surface('oc-floor', (u, v) => [-0.86 + 1.72 * u, -0.86 + 1.72 * v, -0.01], { u: [0, 1], v: [0, 1], nu: 8, nv: 8,
      value: (u, v) => u - 0.7 * v, colors: [P.faint, P.dim], range: [-0.8, 1], grid: { every: [1, 1], color: P.ink, alpha: 0.12 }, pick: false });
    const order = oc.order, rank = new Map(order.map((k, i) => [k, i]));
    const g = { vi: mesh(), mg: mesh(), cy: mesh() }, hb = 0.078;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const k = (j - i + 8) % 8, r = rank.has(k) ? rank.get(k) : Infinity, [x, y] = octXY(i, j);
      let h, grp;
      if (r < oc.folded) { h = 0.07; grp = g.mg; }
      else if (r === oc.folded && oc.frac > 0) { h = 0.26 - (0.26 - 0.07) * oc.frac; grp = oc.frac > 0.5 ? g.mg : g.vi; }
      else if (oc.done || (k === 0 && S.div === 'shifted' && oc.folded >= 7)) { h = 0.34; grp = g.cy; }
      else { h = 0.26; grp = g.vi; }
      pushBox(grp, x - hb, x + hb, y - hb, y + hb, 0, h);
    }
    if (g.vi.faces.length) sc.poly('oc-vi', g.vi, { color: P.violet, edges: P.ink });
    if (g.mg.faces.length) sc.poly('oc-mg', g.mg, { color: P.magenta, edges: P.ink });
    if (g.cy.faces.length) sc.poly('oc-cy', g.cy, { color: P.cyan, edges: P.ink });
    // the main diagonal as a thin ink line on the floor
    sc.line([[...octXY(0, 0), 0.002], [...octXY(7, 7), 0.002]], { color: P.ink, width: 1, alpha: 0.45, dash: [3, 4] });
    const shifted = S.div === 'shifted', q = Math.min(oc.folded, shifted ? 7 : 8);
    at([...octXY(0, 7), 0.3], shifted ? `q₊ = ${q} / 7 · ${8 * q} ${L('格折叠', 'folded')}` : `q = ${q} / 8 · ${8 * q} ${L('格折叠', 'folded')}`, 'raw c-mg backed small', 8, [1, -0.6]);
    if (oc.done) {
      if (shifted) {
        at([...octXY(7, 7), 0.34], model ? L('余核：8 个对角度规槽，1/8 = ε<sub>self</sub>', 'remainder core: 8 diagonal slots, 1/8 = ε<sub>self</sub>') : 'r₊ = 8 ∈ {1, …, 8} · 8/64 = 1/8', 'raw c-cy backed', 10, [0.2, 1]);
        at([...octXY(5, 1), 0.07], model ? L('56 座相融桥：7/8 折叠进熵账', '56 coherence bridges: 7/8 folded into the ledger') : '56 = 7 × 8 · 56/64 = 7/8', 'raw c-mg backed small', 7, [-1, 0.4]);
      } else at([...octXY(7, 7), 0.07], model ? L('余数归零：对角槽也被折掉', 'remainder 0: the diagonal folds too') : 'r = 0 · 64 = 8 × 8 + 0', 'raw c-mg backed', 10, [0.2, 1]);
    } else at([...octXY(7, 0), 0.26], `${oc.remaining} = 64 − 8 · ${oc.folded}`, 'raw c-vi backed small', 6, [-0.6, 1]);
    return octAnchor(S.lam);
  }
  function octAnchor(lam) {
    if (S.div === 'fractran') { const s = octState('fractran', lam), n = Math.max(1, s.visBlocks ?? s.N) - 1, r = Math.floor(n / 6), c = n % 6; return [FRX(r), FRY(c), 0.12]; }
    const order = FOLD[S.div], kf = clamp(lam, 0, 1) * order.length, i = Math.min(order.length - 1, Math.floor(kf)), f = Math.min(1, kf - i);
    // the ring rides on the top-row cell of the diagonal being folded, sinking with it from 0.26 to 0.07
    const pos = (k, h) => { const [x, y] = octXY(0, k); return [x, y, h + 0.05]; };
    if (f >= 1) return pos(order[i], 0.07);
    return pos(order[i], 0.26 - (0.26 - 0.07) * f);
  }
  function drawFractran(oc, at, model) {
    sc.surface('fr-floor', (u, v) => [-1.02 + 2.0 * u, -0.34 + 0.68 * v, -0.01], { u: [0, 1], v: [0, 1], nu: 8, nv: 2,
      value: (u, v) => u - 0.7 * v, colors: [P.faint, P.dim], range: [-0.8, 1], grid: { every: [1, 1], color: P.ink, alpha: 0.12 }, pick: false });
    const g = { mg: mesh(), cy: mesh() }, hb = 0.037, nb = oc.visBlocks ?? oc.N, full = 6 * Math.floor(nb / 6);
    for (let n = 0; n < nb; n++) { const r = Math.floor(n / 6), c = n % 6; pushBox(n < full ? g.mg : g.cy, FRX(r) - hb, FRX(r) + hb, FRY(c) - hb, FRY(c) + hb, 0, 0.075); }
    if (g.mg.faces.length) sc.poly('fr-mg', g.mg, { color: P.magenta, edges: P.ink });
    if (g.cy.faces.length) sc.poly('fr-cy', g.cy, { color: P.cyan, edges: P.ink });
    // the divisor D = 6 as an ink frame along the rows
    sc.line([[FRX(-0.6), FRY(-0.6), 0.002], [FRX(-0.6), FRY(5.6), 0.002]], { color: P.ink, width: 1.4, alpha: 0.7 });
    at([FRX(-0.6), FRY(5.6), 0.05], 'D = 6', 'raw c-ik backed small', 5, [-1, -0.5]);
    if (oc.inFlight) at([FRX(Math.floor((nb - 1) / 6)), FRY(5), 0.08], L('跃迁动画 12 ↦ 130（离散一步）', 'transition frame 12 ↦ 130 (1 discrete step)'), 'raw c-mg backed small', 9, [0.4, -1]);
    else if (oc.step === 0) at([FRX(1), FRY(5), 0.08], model ? L('12 = 2 × 6 + 0：整除，门 65/6 触发', '12 = 2 × 6 + 0: divisible, gate 65/6 fires') : '12 = 2 × 6 + 0 → 2 × 65', 'raw c-mg backed', 10, [0.4, -1]);
    else {
      at([FRX(21), FRY(3), 0.08], model ? L('余数 4 除不尽：停机，永远是 130', 'remainder 4 does not divide: halt, 130 for ever') : '130 = 21 × 6 + 4 · halt', 'raw c-cy backed', 10, [0.6, 1]);
      at([FRX(10), FRY(0), 0.08], `21 × 6 = 126`, 'raw c-mg backed small', 7, [0, 1]);
    }
    return octAnchor(S.lam);
  }

  /* -- scene 4: the bytecode VM -- */
  function drawQuine(Mx, at) {
    const vm = Mx.vm, R = vm.R, prog = R.prog, model = S.lens === 'model', hb = 0.13, hd = 0.13;
    sc.surface('qv-floor', (u, v) => [REGX - 0.25 + (1.3 - REGX) * u, -0.98 + 1.8 * v, 0], { u: [0, 1], v: [0, 1], nu: 6, nv: 4, color: P.dim, alpha: 0.2, grid: { every: [1, 1], color: P.ink, alpha: 0.22 }, pick: false });
    // the program tape and the register (violet)
    const pv = mesh(), g = { cy: mesh(), mg: mesh() };
    prog.forEach((b, k) => pushBox(pv, QX(k) - hb, QX(k) + hb, QYP - hd, QYP + hd, 0, qbH(b)));
    pushBox(pv, REGX - hb, REGX + hb, QYP - hd, QYP + hd, 0, qbH(vm.reg));
    sc.poly('qv-prog', pv, { color: P.violet, edges: P.ink });
    sc.line(rect3((x, y) => [x, y, 0.003], REGX - 0.2, QYP - 0.2, REGX + 0.2, QYP + 0.2), { color: P.ink, width: 1, alpha: 0.6, close: true, dash: [3, 3] });
    // the output tape: bytes equal to the program in cyan, others magenta; empty slots as outlines
    const out = vm.out;
    for (let k = 0; k < Math.max(3, out.length); k++) {
      const x = QX(k);
      if (k < out.length) pushBox(k < prog.length && out[k] === prog[k] ? g.cy : g.mg, x - hb, x + hb, QYO - hd, QYO + hd, 0, qbH(out[k]));
      else sc.line(rect3((xx, yy) => [xx, yy, 0.004], x - hb, QYO - hd, x + hb, QYO + hd), { color: vm.finished ? P.magenta : P.dim, width: 1.2, alpha: 0.85, close: true, dash: [3, 3] });
    }
    // the residual row out − prog once the run is over
    if (vm.finished) {
      const same = R.out.length === prog.length;
      for (let k = 0; k < prog.length; k++) {
        const x = QX(k);
        if (same) {
          const r = R.out[k] - prog[k];
          if (r === 0) pushBox(g.cy, x - hb, x + hb, QYR - hd, QYR + hd, 0, 0.02);
          else pushBox(g.mg, x - hb, x + hb, QYR - hd, QYR + hd, -0.55 * Math.abs(r) / 99, 0);
        } else if (k >= R.out.length) sc.line(rect3((xx, yy) => [xx, yy, 0.004], x - hb, QYR - hd, x + hb, QYR + hd), { color: P.magenta, width: 1.2, alpha: 0.85, close: true, dash: [2, 3] });
      }
    }
    if (g.cy.faces.length) sc.poly('qv-cy', g.cy, { color: P.cyan, edges: P.ink });
    if (g.mg.faces.length) sc.poly('qv-mg', g.mg, { color: P.magenta, edges: P.ink });
    // the read head pc (the handle) and the data flow of the last instruction
    const head = qvAnchor(S.lam);
    sc.line([head, [head[0], QYP, qbH(prog[Math.min(prog.length - 1, Math.floor(vm.pc))] || 0)]], { color: P.ink, width: 1, alpha: 0.5, dash: [2, 3] });
    // labels
    prog.forEach((b, k) => at([QX(k), QYP, qbH(b)], `${b}`, 'raw c-vi backed small', 6, [0, -1], true));
    at([REGX, QYP, qbH(vm.reg)], `reg = ${mn(vm.reg)}`, 'raw c-vi backed small', 7, [0, -1]);
    at([QX(-0.5) - 0.12, QYP, 0], 'prog', 'raw c-dm small', 3, [-1, 0.2]);
    at([QX(-0.5) - 0.12, QYO, 0], 'out', 'raw c-dm small', 3, [-1, 0.2]);
    out.forEach((b, k) => at([QX(k), QYO, qbH(b)], `${mn(b)}`, `raw ${k < prog.length && b === prog[k] ? 'c-cy' : 'c-mg'} backed small`, 5, [0, -1], true));
    const opName = vm.op === 'LOAD_QUOTE_LIT' ? 'LOAD_QUOTE_LIT (0)' : vm.op === 'EMIT_QUOTED_SELF' ? 'EMIT_QUOTED_SELF (99)' : vm.op === 'RAW' ? L('原样输出', 'print as is') : vm.op === 'HALT' ? L('缺操作数，停机', 'no operand: halt') : '';
    if (!vm.finished && opName) at(head, `pc = ${fix(vm.pc, 0)} · ${opName}`, 'raw c-ik backed small', 8, [0.7, -1]);
    if (vm.finished) {
      const A = quineVMAudit(prog), msg = A.isQuine ? (model ? L('自吐闭合：out − prog = [0, 0, 0]', 'closed self-print: out − prog = [0, 0, 0]') : 'out − prog = [0, 0, 0]')
        : A.residual ? `out − prog = [${A.residual.map(mn).join(', ')}]` : L(`长度差 ${mn(A.lengthDeficit)}`, `length deficit ${mn(A.lengthDeficit)}`);
      at([QX(2), QYR, A.isQuine ? 0.02 : -0.05], msg, `raw ${A.isQuine ? 'c-cy' : 'c-mg'} backed`, 10, [0.7, 0.6]);
    }
    return head;
  }
  function qvAnchor(lam) { const v = quineState(S.prog, lam); return [QX(Math.min(3, v.pc)), QYP, 0.86]; }

  /* -- scene 5: the T-diagram bootstrap and DDC -- */
  function drawDdc(Mx, at) {
    const dd = Mx.dd, A = dd.A, model = S.lens === 'model';
    sc.surface('dd-floor', (u, v) => [-1.65 + 3.45 * u, -1.1 + 1.6 * v, -0.01], { u: [0, 1], v: [0, 1], nu: 10, nv: 4,
      value: (u, v) => u - 0.7 * v, colors: [P.faint, P.dim], range: [-0.8, 1], grid: { every: [1, 1], color: P.ink, alpha: 0.1 }, pick: false });
    const g = { vi: mesh(), mg: mesh(), cy: mesh() }, pay = mesh();
    const tOf = (B) => (B[1] > 0 ? g.mg : g.cy);
    const putT = (pos, B, grow, grp) => { if (grow <= 0.001) return; pushT(grp, pos[0], pos[1], grow); if (B[1] > 0) pushBox(pay, pos[0] - 0.06, pos[0] + 0.06, pos[1] - 0.05, pos[1] + 0.05, T_Z2 * grow, T_Z2 * grow + payH(B[1]) * grow); };
    // the tested binary and its self-compilation (the covert fixed point when t > 0); DDC never rewrites it, a detected
    // difference only rejects it
    const selfB = A.selfCompile, rejected = A.detected && dd.gCmp >= 0.99;
    putT(DPOS.test, A.test, 1, tOf(A.test));
    putT(DPOS.self, selfB, dd.gSelf, tOf(selfB));
    // the DDC chain: violet seed, then B₁ and B₂
    putT(DPOS.seed, A.seed, 1, g.vi);
    putT(DPOS.b1, A.B1, dd.gB1, tOf(A.B1));
    putT(DPOS.b2, A.B2, dd.gB2, tOf(A.B2));
    // the source S_C = (64, 0) as flat violet slabs under the arrows
    for (const s of [DPOS.src, DPOS.src1, DPOS.src2]) pushBox(g.vi, s[0] - 0.16, s[0] + 0.16, s[1] - 0.09, s[1] + 0.09, 0, 0.05);
    if (g.vi.faces.length) sc.poly('dd-vi', g.vi, { color: P.violet, edges: P.ink });
    if (g.mg.faces.length) sc.poly('dd-mg', g.mg, { color: P.magenta, edges: P.ink });
    if (g.cy.faces.length) sc.poly('dd-cy', g.cy, { color: P.cyan, edges: P.ink });
    if (pay.faces.length) sc.poly('dd-pay', pay, { color: P.magenta, edges: P.ink });
    // arrows of compilation and the self-loop
    const top = (p, h = 0.62) => [p[0], p[1], h];
    sc.arrow(top(DPOS.test, 0.3), top(DPOS.self, 0.3), { color: P.ink, width: 1.6, headSize: 9 });
    if (dd.gSelf > 0.5) {
      const loop = Array.from({ length: 25 }, (_, i) => { const t = i / 24; return [DPOS.self[0] + (DPOS.test[0] - DPOS.self[0]) * t, DPOS.test[1], T_Z2 + 0.15 + 0.35 * Math.sin(PI * t)]; });
      sc.line(loop, { color: A.test[1] > 0 ? P.magenta : P.cyan, width: 1.6, dash: [4, 3], alpha: 0.9 });
    }
    sc.arrow(top(DPOS.seed, 0.3), top(DPOS.b1, 0.3), { color: P.ink, width: 1.6, headSize: 9, alpha: dd.gB1 > 0 ? 1 : 0.35 });
    sc.arrow(top(DPOS.b1, 0.3), top(DPOS.b2, 0.3), { color: P.ink, width: 1.6, headSize: 9, alpha: dd.gB2 > 0 ? 1 : 0.35 });
    // the coordinate comparison B − B₂: an ink bridge and a magenta column of height t
    if (dd.gCmp > 0) {
      const brA = top(DPOS.test, 0.95), brB = top(DPOS.b2, 0.95);
      sc.line([top(DPOS.test, T_Z2 + payH(A.test[1]) + 0.02), brA, brB, top(DPOS.b2, T_Z2 + payH(A.B2[1]) + 0.02)], { color: P.ink, width: 1.2, dash: [3, 3], alpha: 0.75 * dd.gCmp });
      const c = mesh(), h = payH(Math.abs(A.diff[1])) * dd.gCmp;
      pushBox(c, DPOS.cmp[0] - 0.09, DPOS.cmp[0] + 0.09, DPOS.cmp[1] - 0.09, DPOS.cmp[1] + 0.09, 0, Math.max(0.02, h));
      sc.poly('dd-cmp', c, { color: A.detected ? P.magenta : P.cyan, edges: P.ink });
    }
    // labels
    const pair = (B) => `(${B[0]}, ${B[1]})`;
    at(top(DPOS.test, T_Z2 + payH(A.test[1])), model ? L(`受测编译器 ${pair(A.test)}`, `compiler under test ${pair(A.test)}`) : `B = ${pair(A.test)}`, `raw ${A.test[1] > 0 ? 'c-mg' : 'c-cy'} backed small`, 9, [-0.6, -1]);
    if (dd.gSelf > 0.5) at(top(DPOS.self, T_Z2 + payH(selfB[1]) + 0.05), rejected ? L(`拒斥 ${pair(A.selfCompile)}`, `rejected ${pair(A.selfCompile)}`) : `compile(B, S<sub>C</sub>) = ${pair(A.selfCompile)}`, `raw ${selfB[1] > 0 ? 'c-mg' : 'c-cy'} backed small`, 8, [0.2, -1]);
    at(top(DPOS.seed, T_Z2 + payH(A.seed[1])), model ? L(`种子 ${pair(A.seed)}`, `seed ${pair(A.seed)}`) : `B<sub>seed</sub> = ${pair(A.seed)}`, 'raw c-vi backed small', 8, [-0.2, -1]);
    if (dd.gB1 > 0.5) at(top(DPOS.b1, T_Z2 + payH(A.B1[1])), `B₁ = ${pair(A.B1)}`, `raw ${A.B1[1] > 0 ? 'c-mg' : 'c-cy'} backed small`, 7, [0.1, -1]);
    if (dd.gB2 > 0.5) at(top(DPOS.b2, T_Z2 + payH(A.B2[1])), `B₂ = ${pair(A.B2)}`, `raw ${A.B2[1] > 0 ? 'c-mg' : 'c-cy'} backed small`, 7, [0.6, -1]);
    at([DPOS.src[0], DPOS.src[1], 0.05], 'S<sub>C</sub> = (64, 0)', 'raw c-vi backed small', 5, [0, 1]);
    if (dd.gCmp > 0.5) {
      const txt = A.detected ? (model ? L(`寄生余数 B − B₂ = (0, +${A.diff[1]})`, `parasitic residue B − B₂ = (0, +${A.diff[1]})`) : `B − B₂ = (${A.diff[0]}, +${A.diff[1]})`)
        : S.seed === 'collude' ? L('B − B₂ = (0, 0)：共谋种子，木马漏检', 'B − B₂ = (0, 0): colluding seed, trojan missed') : L('B − B₂ = (0, 0)：洁净', 'B − B₂ = (0, 0): clean');
      at([DPOS.cmp[0], DPOS.cmp[1], payH(Math.abs(A.diff[1]))], txt, `raw ${A.detected || S.seed === 'collude' ? 'c-mg' : 'c-cy'} backed`, 10, [0.8, 0.4]);
    }
    return ddcAnchor(S.lam);
  }
  function ddcAnchor(lam) {
    const st = ddcState(S.seed, lam), A = st.A, f = st.i === 3 ? st.f : Math.min(1, st.f);
    const tp = (p, B) => [p[0], p[1], T_Z2 + payH(B[1]) + 0.08];
    const legs = [[tp(DPOS.test, A.test), tp(DPOS.self, A.selfCompile)], [tp(DPOS.seed, A.seed), tp(DPOS.b1, A.B1)], [tp(DPOS.b1, A.B1), tp(DPOS.b2, A.B2)], [tp(DPOS.b2, A.B2), [DPOS.cmp[0], DPOS.cmp[1], payH(Math.abs(A.diff[1])) + 0.08]]];
    const [a, b] = legs[st.i];
    return v3.lerp(a, b, f);
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => {
    if (S.scene === 'prism') { const it = sliceAt(S.sigma, lam); return chartPt(S.sigma, it.p[0], it.p[1], 0.02); }
    if (S.scene === 'slicer') return slicerAnchor(lam);
    if (S.scene === 'octarcon') return octAnchor(lam);
    if (S.scene === 'quine') return qvAnchor(lam);
    return ddcAnchor(lam);
  };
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
  const LEGENDS = {
    prism: () => [['vi', L('对角核 eval(p, p) · 对角格', 'core eval(p, p) · diagonal cells')], ['cy', L('迭代 · 不动点 b*', 'iterate · fixed point b*')], ['mg', L('翻转 ¬x · 逃出的对角', 'flip ¬x · escaped diagonal')]],
    slicer: () => (divOf(S.ideal).zeroIdeal ? [['vi', L('输入 P', 'input P')], ['mg', L('折叠部 0（零理想不折叠）', 'folded part 0 (zero ideal folds nothing)')], ['cy', L('余式 R = P', 'remainder R = P')]]
      : [['vi', L('输入 P', 'input P')], ['mg', L('折叠商 Q · D', 'folded quotient Q · D')], ['cy', L('余式 R（工作余式 W）', 'remainder R (working W)')]]),
    octarcon: () => (S.div === 'fractran' ? [['mg', L('整行 6 个：商', 'full rows of 6: quotient')], ['cy', L('余数 r', 'remainder r')], ['ik', 'D = 6']]
      : S.div === 'euclid' ? [['vi', L('未折叠的格', 'unfolded cells')], ['mg', L('折叠商 64 = 8 × 8', 'folded quotient 64 = 8 × 8')], ['cy', L('欧氏余数 0（对角已折叠）', 'Euclidean remainder 0 (diagonal folded)')]]
        : [['vi', L('未折叠的格', 'unfolded cells')], ['mg', L('折叠商 56 = 7 × 8', 'folded quotient 56 = 7 × 8')], ['cy', L('余核 8 个对角槽', 'remainder core: 8 diagonal slots')]]),
    quine: () => [['vi', L('程序带 · reg', 'program tape · reg')], ['cy', L('与程序相同的输出', 'output equal to the program')], ['mg', L('余差 · 缺字节', 'residual · missing bytes')]],
    ddc: () => [['vi', L('种子 · 源码 S<sub>C</sub>', 'seed · source S<sub>C</sub>')], ['cy', L('洁净核 (64, 0)', 'clean core (64, 0)')], ['mg', L('木马载荷 t · 余差', 'trojan payload t · residual')]]
  };
  const SIGMA_BIG = {
    id: () => `σ = id · ψ = ψ(ψ) · (x + 1)/x → φ ≈ ${fix(PHI, 6)} · Δ = 5`,
    f: () => 'σ = f · f(x) = x/2 + 1/4 · xₙ → 1/2',
    cos: () => `σ = cos · cos θ* = θ* ≈ ${fix(THETA, 6)}`,
    quine: () => 'σ = Quote∘Print · [0, 99, 99] → [0, 99, 99]',
    boot: () => 'σ = Compile · compile((64, 0), S<sub>C</sub>) = (64, 0)',
    escape: () => L('¬x = 1 − x · 没有不动点 · 对角逃出表', '¬x = 1 − x · no fixed point · the diagonal escapes')
  };
  function sliceSub(Mx) {
    const k = S.sigma, it = Mx.sl, res = residualSeries(k);
    if (S.lens === 'model') {
      return k === 'escape' ? L('无不动点的定义找不到任何一行表示它：对角从表里逃出去（MODEL）', 'a definition without a fixed point is represented by no row: the diagonal escapes the table (MODEL)')
        : L(`定义 ${SLICE_MODEL[k][0]} 从自己的状态空间里筛出不动点，与对角核并置（MODEL）`, `the definition ${SLICE_MODEL[k][1]} carves its own fixed point out of its state space, set beside the diagonal core (MODEL)`);
    }
    if (k === 'id') return L(`活命运 (x + 1)/x 的蛛网：x${sub(it.n)} = ${qstr(GOLD_Q[it.n])} · 残差 ${sci(res[it.n], 2)} · id 自身的不动点多项式恒为 0`, `cobweb of the live fate (x + 1)/x: x${sub(it.n)} = ${qstr(GOLD_Q[it.n])} · residual ${sci(res[it.n], 2)} · the fixed polynomial of id itself vanishes`);
    if (k === 'f') return L(`x${sub(it.n)} = ${qstr(F_Q[it.n])} = 1/2 − 1/2${sup(it.n + 1)} · 残差 ${qstr(Q(1, 2n ** BigInt(it.n + 2)))}`, `x${sub(it.n)} = ${qstr(F_Q[it.n])} = 1/2 − 1/2${sup(it.n + 1)} · residual ${qstr(Q(1, 2n ** BigInt(it.n + 2)))}`);
    if (k === 'cos') return L(`从 x₀ = 1 起第 ${it.n} 次：x = ${fix(COS_X[it.n], 6)} · |cos x − x| = ${sci(res[it.n], 2)}`, `iterate ${it.n} from x₀ = 1: x = ${fix(COS_X[it.n], 6)} · |cos x − x| = ${sci(res[it.n], 2)}`);
    if (k === 'quine') return L('LOAD_QUOTE_LIT 装入 99，EMIT_QUOTED_SELF 输出 [0, 99, 99]：输出等于程序', 'LOAD_QUOTE_LIT loads 99 and EMIT_QUOTED_SELF prints [0, 99, 99]: the output equals the program');
    if (k === 'boot') return L('种子 (1, 0) → B₁ = (64, 0) → B₂ = (64, 0) = B₁：跨阶段稳定，拿自身编译 S<sub>C</sub> 重现自身', 'seed (1, 0) → B₁ = (64, 0) → B₂ = (64, 0) = B₁: stable across stages, compiling S<sub>C</sub> with itself reproduces itself');
    return L(`xₙ 在 0 与 1 之间来回跳，|¬xₙ − xₙ| = 1 永不缩小；翻转的对角与第 a 行在第 a 格不同`, `xₙ hops between 0 and 1, |¬xₙ − xₙ| = 1 never shrinks; the flipped diagonal differs from row a in cell a`);
  }
  const SUBD = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((c) => SUBD[+c]).join('');
  function hudText(Mx) {
    const model = S.lens === 'model';
    let big, subt;
    if (S.scene === 'prism') { big = SIGMA_BIG[S.sigma](); subt = sliceSub(Mx); }
    else if (S.scene === 'slicer') {
      const dv = Mx.dv, A = dv.A, I = A.I;
      if (A.zeroIdeal) { big = `${I.pName} mod (0) · R = P = ${pstr(A.Pp, I.v)}`; }
      else if (S.lam >= 0.999) { const fin = A.states[A.steps]; big = `${pstr(A.Pp, I.v)} = (${pstr(fin.Qs, I.v)})(${I.dName}) + ${A.remainder.length ? (A.remainder.length > 1 ? `(${pstr(fin.W, I.v)})` : pstr(fin.W, I.v)) : '0'}`; }
      else big = `${I.pName} = Q${sub(dv.done)} · (${I.dName}) + W${sub(dv.done)} · ${L('第', 'step')} ${dv.done} / ${A.steps}`;
      subt = model ? (A.zeroIdeal ? L('零理想 (0) 没有非零除式，不折叠任何结构：显现余式就是原态 P（MODEL）', 'the zero ideal (0) has no nonzero divisor and folds nothing: the manifest remainder is P itself (MODEL)')
          : L('定义 (D) 把能整除的部分折进商 Q · D，除不尽的余式 R 显现出来（MODEL）', 'the definition (D) folds what it divides into Q · D, and the remainder R it cannot divide shows itself (MODEL)'))
        : A.zeroIdeal ? L('零理想没有非零除式：商映射 ℚ[X] → ℚ[X]/(0) 不折叠任何东西', 'the zero ideal has no nonzero divisor: ℚ[X] → ℚ[X]/(0) folds nothing')
          : L(`每一步 P = Qₛ · D + Wₛ 都成立 · 结束时 R = 0 或 deg R < deg D = ${A.degD}`, `P = Qₛ · D + Wₛ holds at every step · at the end R = 0 or deg R < deg D = ${A.degD}`);
    } else if (S.scene === 'octarcon') {
      const oc = Mx.oc;
      if (S.div === 'fractran') {
        big = oc.inFlight ? L('65/6 · 跃迁过渡 12 ↦ 130（离散一步）', '65/6 · transition 12 ↦ 130 (one discrete step)')
          : oc.step === 0 ? '65/6 · N₀ = 12 = 2 × 6 + 0 → 130' : '65/6 · N₁ = 130 = 21 × 6 + 4 · halt';
        subt = model ? L('整除就跃迁，余数不为 0 就永久停机（MODEL）', 'divisible means a jump, a nonzero remainder a permanent halt (MODEL)')
          : L('Fractran.step 给出 12 ↦ 130；130 上没有规则可用，run(k + extra) = run(k) = 130', 'Fractran.step gives 12 ↦ 130; no rule is enabled on 130, so run(k + extra) = run(k) = 130');
      } else {
        const shifted = S.div === 'shifted';
        big = shifted ? `64 = 7 × 8 + 8 · q₊ = ⌊63/8⌋ = 7 · r₊ = 8` : `64 = 8 × 8 + 0 · r<sub>Euc</sub> = 0`;
        subt = model ? (shifted ? L('56 座非对角相融桥折进熵账，8 个对角度规槽永远除不掉（MODEL）', 'the 56 off-diagonal coherence bridges fold into the ledger; the 8 diagonal slots never divide away (MODEL)') : L('欧氏除法把对角槽也折掉：余核归零（MODEL）', 'Euclidean division folds the diagonal slots as well: the core goes to zero (MODEL)'))
          : L(`已折叠 ${oc.folded} 条循环对角线（每条 8 格），剩 ${oc.remaining} 格 · ${shifted ? 'r₊ ∈ {1, …, 8}' : 'r ∈ {0, …, 7}'}`, `${oc.folded} cyclic diagonals of 8 cells folded, ${oc.remaining} cells left · ${shifted ? 'r₊ ∈ {1, …, 8}' : 'r ∈ {0, …, 7}'}`);
      }
    } else if (S.scene === 'quine') {
      const vm = Mx.vm, A = quineVMAudit(vm.R.prog);
      big = `[${vm.R.prog.join(', ')}] → out [${vm.out.map(mn).join(', ')}]${vm.finished ? (A.residual ? ` · out − prog = [${A.residual.map(mn).join(', ')}]` : ` · ${L('长度差', 'length deficit')} ${mn(A.lengthDeficit)}`) : ''}`;
      subt = model ? L('自吐的定义 eval(q) − q = 0 在装载首字节族 [0, d, b] 里只有一个解（MODEL）', 'the self-print definition eval(q) − q = 0 has a single solution in the loader-first family [0, d, b] (MODEL)')
        : `pc = ${fix(vm.pc, 1)} · reg = ${mn(vm.reg)} · ${L('第', 'step')} ${vm.done} / ${vm.n}${vm.op && !vm.finished ? ` · ${vm.op}` : ''}`;
    } else {
      const dd = Mx.dd, A = dd.A;
      big = `(${A.test.join(', ')}) − B₂ = (${A.diff[0]}, ${A.diff[1] > 0 ? '+' : ''}${A.diff[1]})`;
      subt = model ? (S.seed === 'collude' ? L('共谋种子带着同一木马：DDC 的前提破了，余数藏在商纤维里（MODEL）', 'a colluding seed carries the same trojan: the DDC hypothesis fails and the residue hides in the quotient fibre (MODEL)')
        : !A.detected ? L('受测核 (64, 0) 与独立种子建出的参考核 B₂ = (64, 0) 一致：坐标差 (0, 0)，洁净无寄生余数（MODEL）', 'the tested (64, 0) matches the reference B₂ = (64, 0) rebuilt from the independent seed: coordinate difference (0, 0), clean with no parasitic residue (MODEL)') : L('行为投影 isa = 64 看不见载荷槽 t；独立种子另建参考核 (64, 0)，坐标差检出寄生余数（MODEL）', 'the behavioural projection isa = 64 cannot see the payload slot t; an independent seed builds the reference (64, 0), and the coordinate difference detects the residue (MODEL)'))
        : L(`compile(B, S<sub>C</sub>) = B 对 (64, 0) 与 (64, 404) 都成立 · B₁ = (${A.B1.join(', ')}) · B₂ = (${A.B2.join(', ')})`, `compile(B, S<sub>C</sub>) = B holds for (64, 0) and (64, 404) · B₁ = (${A.B1.join(', ')}) · B₂ = (${A.B2.join(', ')})`);
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = subt;
    $('legend').innerHTML = LEGENDS[S.scene]().map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    prism: ['当前切面的不动点残差 |σ(x) − x|', 'Fixed-point residual |σ(x) − x| of the slice'],
    slicer: ['余式 R(X)', 'Remainder R(X)'],
    octarcon: ['商与余数', 'Quotient and remainder'],
    quine: ['终态输出减程序 out − prog', 'Final output minus program out − prog'],
    ddc: ['坐标差 B − B₂', 'Coordinate difference B − B₂']
  };
  const NOTES_RO = {
    prism: ['若表 g 的某行 g(p) 等于扭曲对角 a ↦ σ(g(a, a))，则 b* = g(p, p) 满足 σ(b*) = b*。¬x 在 {0, 1} 上没有不动点，所以没有任何一行等于翻转的对角。', 'If a row g(p) of the table g equals the twisted diagonal a ↦ σ(g(a, a)), then b* = g(p, p) satisfies σ(b*) = b*. ¬x has no fixed point on {0, 1}, so no row equals the flipped diagonal.'],
    slicer: ['域上的单变量多项式环里，对非零 D 的带余除法唯一：R = 0 或 deg R < deg D。单位理想 (1) 整除一切，余数为 0；零理想 (0) 没有非零除式。', 'In a univariate polynomial ring over a field, division by a nonzero D with remainder is unique: R = 0 or deg R < deg D. The unit ideal (1) divides everything, leaving remainder 0; the zero ideal (0) has no nonzero divisor.'],
    octarcon: ['正余移位除法对 N − 1 做欧氏除法再加 1：余数落在 {1, …, d} 里，永不为 0。FRACTRAN 的一步是“第一条分母整除 n 的规则”，没有可用规则就停机。', 'Shifted division divides N − 1 in the Euclidean way and adds 1: the remainder lies in {1, …, d} and is never 0. A FRACTRAN step fires the first rule whose denominator divides n; with no enabled rule the run halts.'],
    quine: ['以 LOAD_QUOTE_LIT = 0 起首的三元程序 [0, d, b]：第一拍装入 d；第二拍只有 b = 99 才输出三个数 [0, d, d]，再要求它等于 [0, d, 99] 就得 d = 99。族外的回退字面量如 [42, 42, 42] 会平凡地回显自己。', 'For a triple [0, d, b] that starts with LOAD_QUOTE_LIT = 0, the first step loads d; the second prints three entries [0, d, d] only when b = 99, and asking this to equal [0, d, 99] forces d = 99. Fallback literals outside the family, such as [42, 42, 42], trivially echo themselves.'],
    ddc: ['双槽编译只把源码的 isa 抄过去，并在 isa = 64 时把编译器的载荷 t 加进去。所以 (64, 404) 编译干净源码仍得 (64, 404)，而从 t = 0 的种子起步的链得到参考核 (64, 0)。坐标差 (0, +404) ≠ (0, 0) 检出并拒斥 (64, 404)，DDC 并不改写它。', 'Two-slot compilation copies the isa of the source and, when it is 64, adds the payload t of the compiler. So (64, 404) compiles clean source into (64, 404), while a chain started from a seed with t = 0 gives the reference (64, 0). The difference (0, +404) ≠ (0, 0) detects and rejects (64, 404); DDC does not rewrite it.']
  };
  const FORMULA = {
    prism: 'g(p) = diag(σ, g) ⟹ σ(g(p, p)) = g(p, p)',
    slicer: 'P = Q · D + R, R = 0 or deg R < deg D',
    octarcon: 'q₊ = ⌊(N − 1)/d⌋, r₊ = ((N − 1) mod d) + 1',
    quine: '0: reg ← next, pc += 2 · 99: out += [0, reg, reg]',
    ddc: 'compile((i, t), (64, s)) = (64, s + t)'
  };
  const OCT_FORMULA = {
    shifted: 'q₊ = ⌊(N − 1)/d⌋, r₊ = ((N − 1) mod d) + 1',
    euclid: 'N = q · d + r, q = ⌊N/d⌋, r = N mod d',
    fractran: 'D | N ⟹ N ↦ (N/D) · A · N mod D ≠ 0 ⟹ halt'
  };
  const CTL_NOTES = {
    prism: ['λ 推动所选切面的迭代：蛛网一格一格逼近不动点，光束跟着迭代点走。右上角换切面 σ。', 'λ drives the iteration of the chosen slice: the cobweb closes in on the fixed point and the beam follows the iterate. Choose the slice σ top right.'],
    slicer: ['λ 走过长除的每一步：品红的 Qₛ · D 逐步长出，青色的 Wₛ 逐步降次。右上角换理想。', 'λ walks through the steps of the long division: the magenta Qₛ · D grows and the cyan Wₛ loses degree step by step. Choose the ideal top right.'],
    octarcon: ['λ 每走一段折叠一条循环对角线（8 格）。右上角在正余移位、欧氏除法与 FRACTRAN 65/6 之间切换。', 'Each stretch of λ folds one cyclic diagonal of 8 cells. Switch between shifted division, Euclidean division and FRACTRAN 65/6 top right.'],
    quine: ['λ 一条一条执行指令；单步按钮走一拍。右上角换候选程序。', 'λ executes one instruction at a time; the step button runs one. Choose the candidate program top right.'],
    ddc: ['λ 依次走过：受测编译器自编译、种子编译 B₁、B₁ 编译 B₂、坐标比较。右上角换种子或受测者。', 'λ runs in turn through the self-compilation of the compiler under test, the seed compiling B₁, B₁ compiling B₂, and the coordinate comparison. Choose the seed or the compiler under test top right.']
  };
  const PILLS = {
    prism: () => `σ <strong>${{ id: 'id', f: 'f', cos: 'cos', quine: 'Quine', boot: 'Exec', escape: '¬x' }[S.sigma]}</strong>`,
    slicer: () => `D <strong>${IDEALS[S.ideal].dName}</strong>`,
    octarcon: () => `<strong>${{ shifted: '7 × 8 + 8', euclid: '8 × 8 + 0', fractran: '65/6' }[S.div]}</strong>`,
    quine: () => `<strong>[${S.prog.split(',').join(', ')}]</strong>`,
    ddc: () => `<strong>${{ honest: `${L('种子', 'seed')} (1, 0)`, collude: `${L('种子', 'seed')} (1, 404)`, clean: 'B (64, 0)' }[S.seed]}</strong>`
  };
  function drawText(Mx) {
    const model = S.lens === 'model';
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'prism') { const r = residualSeries(S.sigma), n = Math.min(r.length - 1, S.sigma === 'quine' || S.sigma === 'boot' ? (S.lam >= 0.999 ? 2 : Math.floor(S.lam * 2)) : Mx.sl.n); key = r[n] === 0 ? '0' : r[n] === 1 ? '1' : sci(r[n], 2); ksub = S.sigma === 'escape' ? ` · ${L('永不缩小', 'never shrinks')}` : ` · ${L('第', 'step')} ${n}`; }
    else if (S.scene === 'slicer') { const A = Mx.dv.A, fin = A.states[A.steps]; key = pstr(fin.W, A.I.v); ksub = A.zeroIdeal ? ` · ${L('零理想不折叠', 'the zero ideal folds nothing')}` : ` · deg R = ${pdeg(fin.W) < 0 ? '−∞' : pdeg(fin.W)} < ${A.degD}`; }
    else if (S.scene === 'octarcon') { if (S.div === 'fractran') { const oc = Mx.oc; if (oc.inFlight) { key = '2 · 0 → 21 · 4'; ksub = ` · ${L('跃迁过渡 12 ↦ 130（终态停机）', 'transition 12 ↦ 130 (halts at 130)')}`; } else if (oc.step === 0) { key = '2 · 0'; ksub = ` · 12 = 2 × 6 + 0 · ${L('65/6 触发 → 130', '65/6 fires → 130')}`; } else { key = '21 · 4'; ksub = ` · 130 = 21 × 6 + 4 · ${L('停机', 'halt')}`; } } else if (S.div === 'shifted') { key = '7 · 8'; ksub = ' · 64 = 7 × 8 + 8'; } else { key = '8 · 0'; ksub = ' · 64 = 8 × 8 + 0'; } }
    else if (S.scene === 'quine') { const A = quineVMAudit(Mx.vm.R.prog); key = A.residual ? `[${A.residual.map(mn).join(', ')}]` : mn(A.lengthDeficit); ksub = A.isQuine ? ` · ${L('输出等于程序', 'output equals program')}` : A.residual ? '' : ` · ${L('长度差', 'length deficit')}`; }
    else { const A = Mx.dd.A; key = `(${A.diff[0]}, ${A.diff[1] > 0 ? '+' : ''}${A.diff[1]})`; ksub = A.detected ? ` · ${L('检出，拒斥', 'detected, rejected')} (${A.test.join(', ')})` : ` · ${S.seed === 'collude' ? L('共谋：漏检', 'collusion: missed') : L('洁净', 'clean')}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    // the prism: the chosen slice, its fixed point and its residual
    const it = Mx.sl, k = S.sigma;
    const bTxt = { id: `φ = (1 + √5)/2 ≈ ${fix(PHI, 6)}`, f: 'x* = 1/2', cos: `θ* ≈ ${fix(THETA, 6)}`, quine: '[0, 99, 99]', boot: '(64, 0)', escape: L('无', 'none') }[k];
    $('roPrism').innerHTML = `${SLICE_NAME[k]} · b* = ${bTxt} · ${k === 'escape' ? L('翻转对角 (0, 1, 0, 1, 0) 不是任何一行', 'flipped diagonal (0, 1, 0, 1, 0) is no row') : `${L('迭代', 'iterate')} ${it.n}`}`;
    const A = divOf(S.ideal), fin = A.states[A.steps], I = A.I;
    $('roPoly').innerHTML = A.zeroIdeal ? `${pstr(A.Pp, I.v)} mod (0): R = P` : `${pstr(A.Pp, I.v)} = (${pstr(fin.Qs, I.v)}) · (${I.dName}) + ${pstr(fin.W, I.v)} · ${L('步数', 'steps')} ${A.steps}`;
    $('roShift').innerHTML = `q₊ = ${SHIFT.shifted.q}, r₊ = ${SHIFT.shifted.r} · 64 = ${SHIFT.shifted.q} × 8 + ${SHIFT.shifted.r} = ${SHIFT.shifted.quotientBlock} + ${SHIFT.shifted.r} · ${L('欧氏', 'Euclid')} 64 = ${SHIFT.euclid.q} × 8 + ${SHIFT.euclid.r} · 65/6: ${FRAC.run.slice(0, 3).join(' → ')} (130 = ${FRAC.divisions[1].q} × 6 + ${FRAC.divisions[1].r})`;
    const vm = Mx.vm, QA = quineVMAudit(vm.R.prog);
    $('roQuine').innerHTML = `prog [${vm.R.prog.join(', ')}] · pc ${fix(vm.pc, 1)} · reg ${mn(vm.reg)} · out [${vm.out.map(mn).join(', ')}] · ${QA.residual ? `${vm.finished ? '' : `${L('终态', 'final')} `}out − prog = [${QA.residual.map(mn).join(', ')}]` : `${L(vm.finished ? '长度差' : '终态长度差', vm.finished ? 'length deficit' : 'final length deficit')} ${mn(QA.lengthDeficit)}`}`;
    const DA = Mx.dd.A;
    $('roDdc').innerHTML = `compile((${DA.test.join(', ')}), (64, 0)) = (${DA.selfCompile.join(', ')}) · (${DA.seed.join(', ')}) → B₁ (${DA.B1.join(', ')}) → B₂ (${DA.B2.join(', ')}) · B − B₂ = (${DA.diff[0]}, ${DA.diff[1]})`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = S.scene === 'slicer' && divOf(S.ideal).zeroIdeal
      ? L('零理想 (0) 没有非零除式，不折叠任何项（0 步，R = P）。右上角换非零理想查看逐步长除。', 'The zero ideal (0) has no nonzero divisor and folds nothing (0 steps, R = P). Choose a nonzero ideal top right to walk through long division.')
      : L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = model ? '<span class="zh">量子定义读法</span><span class="en">DEFINITION READING</span>' : '<span class="zh">商余透镜</span><span class="en">QUOTIENT LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = S.scene === 'slicer' && divOf(S.ideal).zeroIdeal ? 'ℐ₀ = (0) · ℚ[X]/(0) ≅ ℚ[X] · R = P'
      : S.scene === 'octarcon' ? OCT_FORMULA[S.div] : FORMULA[S.scene];
    $('stepNo').textContent = `${stepIndex(S.lam)} / ${stepsOf()}`;
    $('stepBtn').disabled = stepsOf() === 0;
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const E = escapeAudit(), F = fatesAudit(), PA = prismAudit();
    const polys = IDEAL_KEYS.map((k) => ({ k, A: polynomialDivisionAudit(IDEALS[k].P, IDEALS[k].D) }));
    const waist = polys[0].A, half = qasc(peval(pparse(IDEALS.waist.P), Q(1, 2)));
    const qs = PROG_KEYS.map((k) => quineVMAudit(k.split(',').map(Number))), en = quineEnumerationAudit(-128, 255);
    const dds = SEED_KEYS.map((k) => ddcOf(k)), fr = FRAC, sh = SHIFT;
    const pfmt = (arr, v) => pstr(pparse(arr), v);
    const zh = {
      prism: `16 个二元分式映射中非退化 ${F.nondegenerate} 个，命运 empty ${F.counts.empty}、dead ${F.counts.dead}、collapse ${F.counts.collapse}、live ${F.counts.live}，每个恰有一种命运${F.uniqueFate ? '成立' : '不成立'}，live ⟺ 黄金族${F.liveIffPhi ? '成立' : '不成立'}，live 的判别式 ${F.live.map((m) => m.disc).join('、')}；蛛网 (x + 1)/x：${PA.id.iterates.join('、')}，末项距 φ 为 ${sci(PA.id.lastGap, 2)}；f：${PA.f.iterates.join('、')}，xₙ = 1/2 − 1/2ⁿ⁺¹ ${PA.f.closedForm ? '成立' : '不成立'}，f(1/2) = 1/2 ${PA.f.fixedExact ? '成立' : '不成立'}；θ* = ${fix(THETA, 10)}，|cos θ* − θ*| ${PA.cos.residual < 1e-15 ? '< 10⁻¹⁵' : `= ${sci(PA.cos.residual, 1)}`}，从 x₀ = 1 起误差界 |xₙ − θ*| ≤ (sin 1)ⁿ(1 − θ*) ${PA.cos.boundHolds ? '成立' : '不成立'}；5 × 5 表的对角 (${E.diagonal.join(', ')})，翻转 (${E.flipped.join(', ')}) ${E.inRange ? '在' : '不在'}表里；3 × 3 位表 ${E.sweep3.tables} 张全部逃逸：${E.sweep3.escaped === E.sweep3.tables ? '成立' : '不成立'}（2 × 2：${E.sweep2.escaped} / ${E.sweep2.tables}）`,
      poly: polys.map(({ k, A }) => (A.zeroIdeal ? `mod (0)：R = ${pfmt(A.remainder, IDEALS[k].v)}` : `${pfmt(A.input, IDEALS[k].v)} = (${pfmt(A.quotient, IDEALS[k].v)})(${IDEALS[k].dName}) + ${pfmt(A.remainder, IDEALS[k].v)}，回代${A.identity ? '相等' : '不等'}、次数界${A.degreeBound ? '成立' : '不成立'}、每步不变式${A.stepInvariant ? '成立' : '不成立'}`)).join('；') + `；P(1/2) = ${half}，与余数 ${waist.remainder.join('')} ${half === waist.remainder.join('') ? '相等' : '不等'}`,
      shift: `q₊ = ${sh.shifted.q}、r₊ = ${sh.shifted.r}，${sh.shifted.q} × 8 + ${sh.shifted.r} = 64 ${sh.shifted.identity ? '成立' : '不成立'}，r₊ ∈ {1, …, 8} ${sh.shifted.inRange ? '成立' : '不成立'}，份额 ${sh.shares.quotient} 与 ${sh.shares.remainder}；欧氏 (${sh.euclid.q}, ${sh.euclid.r})；65/6 从 12 起的运行 ${fr.run.join(' → ')}，第 ${fr.haltAt} 步起停机，之后不变${fr.stableAfterHalt ? '成立' : '不成立'}；每步的商余 ${fr.divisions.slice(0, 2).map((d) => `${d.n} = ${d.q} × 6 + ${d.r}`).join('、')}；w = 8 时 a < 2⁸、0 < 6 < 2⁸ ${fr.machine.fits ? '成立' : '不成立'}，divPositiveRunTime 8 = ${fr.machine.divPositiveRunTime}`,
      quine: `${qs.map((A) => `[${A.prog.join(', ')}] → [${A.out.map(mn).join(', ')}]（${A.residual ? `余差 [${A.residual.map(mn).join(', ')}]` : `长度差 ${mn(A.lengthDeficit)}`}）`).join('、')}；在 d、b ∈ {${mn(en.range[0])}, …, ${en.range[1]}} 上穷举 ${en.programs} 个 [0, d, b]，输出自己的只有 ${en.quines.map((p) => `[${p.join(', ')}]`).join('、')}`,
      ddc: `${dds.map((A) => `受测 (${A.test.join(', ')})、种子 (${A.seed.join(', ')})：自编译 (${A.selfCompile.join(', ')})${A.testIsFixedPoint ? '是不动点' : '不是不动点'}，B₁ = (${A.B1.join(', ')})，B₂ = (${A.B2.join(', ')})${A.B2IsFixedPoint ? '（不动点）' : ''}，差 (${A.diff.join(', ')})${A.detected ? '，检出' : '，未检出'}`).join('；')}`
    };
    const enT = {
      prism: `of the 16 binary fractional maps ${F.nondegenerate} are nondegenerate, with fates empty ${F.counts.empty}, dead ${F.counts.dead}, collapse ${F.counts.collapse}, live ${F.counts.live}; exactly one fate each ${F.uniqueFate ? 'holds' : 'fails'}, live ⟺ the golden family ${F.liveIffPhi ? 'holds' : 'fails'}, live discriminants ${F.live.map((m) => m.disc).join(', ')}; the cobweb of (x + 1)/x: ${PA.id.iterates.join(', ')}, the last ${sci(PA.id.lastGap, 2)} from φ; f: ${PA.f.iterates.join(', ')}, xₙ = 1/2 − 1/2ⁿ⁺¹ ${PA.f.closedForm ? 'holds' : 'fails'}, f(1/2) = 1/2 ${PA.f.fixedExact ? 'holds' : 'fails'}; θ* = ${fix(THETA, 10)}, |cos θ* − θ*| ${PA.cos.residual < 1e-15 ? '< 10⁻¹⁵' : `= ${sci(PA.cos.residual, 1)}`}, the error bound |xₙ − θ*| ≤ (sin 1)ⁿ(1 − θ*) from x₀ = 1 ${PA.cos.boundHolds ? 'holds' : 'fails'}; the diagonal of the 5 × 5 table is (${E.diagonal.join(', ')}), its flip (${E.flipped.join(', ')}) is ${E.inRange ? 'in' : 'not in'} the table; all ${E.sweep3.tables} bit tables of size 3 × 3 escaped: ${E.sweep3.escaped === E.sweep3.tables ? 'holds' : 'fails'} (2 × 2: ${E.sweep2.escaped} / ${E.sweep2.tables})`,
      poly: polys.map(({ k, A }) => (A.zeroIdeal ? `mod (0): R = ${pfmt(A.remainder, IDEALS[k].v)}` : `${pfmt(A.input, IDEALS[k].v)} = (${pfmt(A.quotient, IDEALS[k].v)})(${IDEALS[k].dName}) + ${pfmt(A.remainder, IDEALS[k].v)}, back-substitution ${A.identity ? 'equal' : 'unequal'}, degree bound ${A.degreeBound ? 'holds' : 'fails'}, step invariant ${A.stepInvariant ? 'holds' : 'fails'}`)).join('; ') + `; P(1/2) = ${half}, ${half === waist.remainder.join('') ? 'equal to' : 'unlike'} the remainder ${waist.remainder.join('')}`,
      shift: `q₊ = ${sh.shifted.q}, r₊ = ${sh.shifted.r}, ${sh.shifted.q} × 8 + ${sh.shifted.r} = 64 ${sh.shifted.identity ? 'holds' : 'fails'}, r₊ ∈ {1, …, 8} ${sh.shifted.inRange ? 'holds' : 'fails'}, shares ${sh.shares.quotient} and ${sh.shares.remainder}; Euclid (${sh.euclid.q}, ${sh.euclid.r}); the run of 65/6 from 12 is ${fr.run.join(' → ')}, halting from step ${fr.haltAt} on, unchanged afterwards ${fr.stableAfterHalt ? 'holds' : 'fails'}; quotient and remainder per step ${fr.divisions.slice(0, 2).map((d) => `${d.n} = ${d.q} × 6 + ${d.r}`).join(', ')}; with w = 8, a < 2⁸ and 0 < 6 < 2⁸ ${fr.machine.fits ? 'hold' : 'fail'}, divPositiveRunTime 8 = ${fr.machine.divPositiveRunTime}`,
      quine: `${qs.map((A) => `[${A.prog.join(', ')}] → [${A.out.map(mn).join(', ')}] (${A.residual ? `residual [${A.residual.map(mn).join(', ')}]` : `length deficit ${mn(A.lengthDeficit)}`})`).join(', ')}; enumerating all ${en.programs} programs [0, d, b] with d, b ∈ {${mn(en.range[0])}, …, ${en.range[1]}}, the only one printing itself is ${en.quines.map((p) => `[${p.join(', ')}]`).join(', ')}`,
      ddc: `${dds.map((A) => `tested (${A.test.join(', ')}), seed (${A.seed.join(', ')}): self-compilation (${A.selfCompile.join(', ')}) ${A.testIsFixedPoint ? 'is a fixed point' : 'is no fixed point'}, B₁ = (${A.B1.join(', ')}), B₂ = (${A.B2.join(', ')})${A.B2IsFixedPoint ? ' (a fixed point)' : ''}, difference (${A.diff.join(', ')})${A.detected ? ', detected' : ', not detected'}`).join('; ')}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const kk = el.dataset.bench, inEn = !!el.closest('.en'); el.textContent = (inEn ? enT : zh)[kk] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    prism: ['不动点残差 |σ(xₙ) − xₙ|：f、cos 与黄金映射收缩，¬x 恒为 1', 'Fixed-point residual |σ(xₙ) − xₙ|: f, cos and the golden map shrink, ¬x stays at 1'],
    slicer: ['工作余式的次数随长除逐步下降，落到 deg D 之下就停', 'The degree of the working remainder falls step by step and stops below deg D'],
    octarcon: ['每折叠一组 8 格，剩下的减 8：正余移位停在 8，欧氏除法落到 0', 'Each folded group of 8 leaves 8 fewer: shifted division stops at 8, Euclidean division reaches 0'],
    quine: ['输出减程序的逐字节余差（缺字节记为长度差）', 'Bytewise residual of output minus program (missing bytes as a length deficit)'],
    ddc: ['每一级编译器的木马载荷槽 t 与最后的坐标差', 'The trojan payload slot t of each compiler and the final coordinate difference']
  };
  const PLOT_FRAC = ['FRACTRAN 65/6：12 → 130 之后余数 4 阻断，运行停在 130', 'FRACTRAN 65/6: after 12 → 130 the remainder 4 blocks, and the run stays at 130'];
  const PLOT_ZERO = ['零理想 (0) 无非零除式：0 步长除，余式 R = P 保持原次数 deg P = 3', 'Zero ideal (0) has no nonzero divisor: 0 division steps, remainder R = P keeps deg P = 3'];
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], s0 = S.scene;
    $('plotTitle').innerHTML = s0 === 'slicer' && divOf(S.ideal).zeroIdeal ? L(...PLOT_ZERO)
      : L(...(s0 === 'octarcon' && S.div === 'fractran' ? PLOT_FRAC : PLOTS[s0]));
    let meta = '';
    if (s0 === 'prism') {
      const g = kit.plot(cv, { x: [0, 14.5], y: [-4.2, 0.45], pad });
      g.axes({ xTicks: [0, 2, 4, 6, 8, 10, 12, 14], yTicks: [-4, -3, -2, -1, 0], xLabel: 'n' });
      const lg = (r) => Math.log10(Math.max(1e-12, r));
      for (const k of ['id', 'f', 'cos', 'escape']) {
        const r = residualSeries(k), on = k === S.sigma, col = k === 'escape' ? P.magenta : on ? P.cyan : P.dim;
        g.line(r.map((v, n) => [n, lg(v)]), col, { width: on ? 2.4 : 1.2, dash: on ? null : [3, 3] });
      }
      if (S.sigma !== 'quine' && S.sigma !== 'boot') { const r = residualSeries(S.sigma), n = Math.min(r.length - 1, Mx.sl.n); g.dot(n, lg(r[n]), P.ink, 4); }
      g.text(14.3, 0.18, '¬x: 1', P.magenta, { align: 'right', size: 10 });
      g.text(0.3, -3.85, 'log_{10} |σ(x_{n}) − x_{n}|', P.cyan, { align: 'left', size: 10 });
      meta = S.sigma === 'quine' || S.sigma === 'boot' ? L('Quine 与 Exec：两步之后残差为 0', 'Quine and Exec: residual 0 after two steps') : `${SLICE_NAME[S.sigma]} · n = ${Mx.sl.n}`;
    } else if (s0 === 'slicer') {
      const A = Mx.dv.A, n = Math.max(1, A.steps), degs = A.states.map((st) => pdeg(st.W));
      const g = kit.plot(cv, { x: [-0.2, n + 0.2], y: [-1.6, 4.6], pad });
      g.axes({ xTicks: Array.from({ length: n + 1 }, (_, i) => i), yTicks: [-1, 0, 1, 2, 3, 4], xLabel: L('步', 'step') });
      if (!A.zeroIdeal) { g.rect(-0.2, -1.6, n + 0.2, A.degD - 0.5, P.cyan, { alpha: 0.12 }); g.hline(A.degD, P.ink, { dash: [4, 3] }); g.text(n + 0.15, A.degD + 0.3, `deg D = ${A.degD}`, P.ink, { align: 'right', size: 10 }); }
      g.line(degs.map((d, i) => [i, d]), P.cyan, { width: 2 });
      degs.forEach((d, i) => g.dot(i, d, i <= Mx.dv.done ? P.cyan : P.dim, i === Mx.dv.done ? 4.4 : 3));
      g.vline(Mx.dv.s, P.ink, { alpha: 0.7 });
      g.text(0.05, -1.2, L('−1 表示 R = 0', '−1 means R = 0'), P.dim, { align: 'left', size: 9.5 });
      meta = `deg W = ${degs[Mx.dv.done] < 0 ? '−∞' : degs[Mx.dv.done]} · ${L('步', 'step')} ${Mx.dv.done} / ${A.steps}`;
    } else if (s0 === 'octarcon' && S.div === 'fractran') {
      const g = kit.plot(cv, { x: [-0.2, 4.3], y: [-6, 150], pad });
      g.axes({ xTicks: [0, 1, 2, 3, 4], yTicks: [0, 12, 60, 130], xLabel: 'k' });
      const run = FRAC.run.map(Number);
      g.line(run.map((v, i) => [i, v]), P.magenta, { width: 2 });
      run.forEach((v, i) => g.dot(i, v, i === 0 ? P.magenta : P.cyan, 3.6));
      g.vline(Mx.oc.step, P.ink, { alpha: 0.7 });
      g.text(1.1, 112, L('130 mod 6 = 4：停机', '130 mod 6 = 4: halt'), P.cyan, { align: 'left', size: 10.5 });
      meta = `run(k) = ${FRAC.run.join(', ')}`;
    } else if (s0 === 'octarcon') {
      const g = kit.plot(cv, { x: [-0.2, 8.3], y: [-5, 70], pad });
      g.axes({ xTicks: [0, 1, 2, 3, 4, 5, 6, 7, 8], yTicks: [8, 32, 64], xLabel: L('折叠的组数', 'groups folded') });
      g.hline(8, P.cyan, { dash: [4, 3], alpha: 0.8 });
      g.line(Array.from({ length: 9 }, (_, k) => [k, 64 - 8 * k]), P.magenta, { width: S.div === 'euclid' ? 2.4 : 1.2, dash: S.div === 'euclid' ? null : [3, 3] });
      g.line(Array.from({ length: 8 }, (_, k) => [k, 64 - 8 * k]), P.cyan, { width: S.div === 'shifted' ? 2.4 : 1.2, dash: S.div === 'shifted' ? null : [3, 3] });
      g.dot(Mx.oc.folded, Mx.oc.remaining, P.ink, 4);
      g.text(7.2, 15, 'r₊ = 8', P.cyan, { align: 'left', size: 10.5 });
      meta = `${Mx.oc.remaining} = 64 − 8 · ${Mx.oc.folded}`;
    } else if (s0 === 'quine') {
      const A = quineVMAudit(Mx.vm.R.prog), g = kit.plot(cv, { x: [-0.6, 3.9], y: [-110, 110], pad });
      g.axes({ xTicks: [0, 1, 2], yTicks: [-99, 0, 99], xLabel: L('字节位置', 'byte position') });
      g.hline(0, P.ink, { dash: [2, 3] });
      for (let k = 0; k < 3; k++) {
        if (A.residual) { const r = A.residual[k]; if (r === 0) g.rect(k - 0.28, -3, k + 0.28, 3, P.cyan, { alpha: 0.9 }); else g.rect(k - 0.28, Math.min(0, r), k + 0.28, Math.max(0, r), P.magenta, { alpha: 0.85 }); }
        else if (k >= A.out.length) g.rect(k - 0.28, -8, k + 0.28, 8, P.dim, { alpha: 0.6 });
        else { const r = A.out[k] - A.prog[k]; g.rect(k - 0.28, Math.min(0, r), k + 0.28, Math.max(0, r), P.magenta, { alpha: 0.85 }); }
      }
      if (!A.residual) g.rect(3.2, Math.min(0, 30 * A.lengthDeficit), 3.7, 0, P.magenta, { alpha: 0.85 });
      g.text(3.45, 96, A.residual ? '' : L('长度差', 'length'), P.magenta, { align: 'center', size: 9.5 });
      meta = A.residual ? `out − prog = [${A.residual.map(mn).join(', ')}]` : `${L('长度差', 'length deficit')} ${mn(A.lengthDeficit)}`;
    } else {
      const A = Mx.dd.A, g = kit.plot(cv, { x: [-0.6, 4.6], y: [-30, 470], pad });
      g.axes({ xTicks: [], yTicks: [0, 200, 404] });
      const vals = [A.test[1], A.seed[1], A.B1[1], A.B2[1], A.diff[1]], shown = [1, 1, Mx.dd.gB1, Mx.dd.gB2, Mx.dd.gCmp];
      const names = ['B', L('种子', 'seed'), 'B₁', 'B₂', 'B − B₂'];
      vals.forEach((t, i) => {
        g.text(i, Math.max(0, t * shown[i]) + 22, names[i], i === 1 ? P.violet : t > 0 ? P.magenta : P.cyan, { align: 'center', size: 10 });
        if (shown[i] <= 0) return;
        if (t > 0) g.rect(i - 0.3, 0, i + 0.3, t * shown[i], i === 1 ? P.violet : P.magenta, { alpha: 0.85 }); else g.rect(i - 0.3, -6, i + 0.3, 6, P.cyan, { alpha: 0.9 });
      });
      meta = `t: ${vals.join(', ')}`;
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
  $('resetBtn').addEventListener('click', () => { leave(); clock.set(0); });
  $('stepBtn').addEventListener('click', () => {
    const n = stepsOf();
    if (!n) return;
    leave();
    // FRACTRAN 65/6 is one discrete step to a halted state: Step lands on λ = 1 (N₁ = 130) and stays there (fractran_stable)
    if (S.scene === 'octarcon' && S.div === 'fractran') { clock.set(1); return; }
    const i = Math.min(n, Math.floor(S.lam * n + 1e-6));
    clock.set(i >= n ? 0 : (i + 1) / n);
  });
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
    S.scene = SCENES.includes(v) ? v : 'prism'; sceneChips.set(S.scene, true); showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'model' ? 'model' : 'math'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'model')); if (!quiet) paint(); }
  function setSigma(v) { S.sigma = SLICES.includes(v) ? v : 'cos'; sigmaChips.set(S.sigma, true); }
  function setIdeal(v) { S.ideal = IDEAL_KEYS.includes(v) ? v : 'waist'; idealChips.set(S.ideal, true); }
  function setDiv(v) { S.div = DIV_KEYS.includes(v) ? v : 'shifted'; divChips.set(S.div, true); }
  function setProg(v) { const k = String(v).replace(/[\s[\]]/g, ''); S.prog = PROG_KEYS.includes(k) ? k : '0,99,99'; progChips.set(S.prog, true); }
  function setSeed(v) { S.seed = SEED_KEYS.includes(v) ? v : 'honest'; seedChips.set(S.seed, true); }
  const pickWith = (fn) => (v) => { stopBootPlay(); cards.mark(null); fn(v); paint(); };
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  const sigmaChips = kit.chips($('sigmaChips'), 'sigma', pickWith(setSigma));
  const idealChips = kit.chips($('idealChips'), 'ideal', pickWith(setIdeal));
  const divChips = kit.chips($('divChips'), 'div', pickWith(setDiv));
  const progChips = kit.chips($('progChips'), 'prog', pickWith(setProg));
  const seedChips = kit.chips($('seedChips'), 'seed', pickWith(setSeed));
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'math' ? 'model' : 'math'); });
  kit.keys({ l: () => setLens(S.lens === 'math' ? 'model' : 'math') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'lawvere-fivefold-self-reference-prism': { scene: 'prism', sigma: 'cos', play: true, still: 'end' },
    'polynomial-ideal-quotient-remainder-slicer': { scene: 'slicer', ideal: 'waist', play: true, still: 'end' },
    'octarcon-shifted-division-64-eq-7x8-plus-8': { scene: 'octarcon', div: 'shifted', play: true, still: 'end' },
    'reflexive-bytecode-quine-fixed-point-stepper': { scene: 'quine', prog: '0,99,99', play: true, still: 'end' },
    'thompson-parasitic-residue-vs-ddc-clean-bootstrap': { scene: 'ddc', seed: 'honest', play: true, still: 'end' }
  };
  const NOTES = {
    'lawvere-fivefold-self-reference-prism': ['地上 5 × 5 位表的紫色对角格是 eval(a, a)，正中的紫色六棱柱是对角核 eval(p, p)；后方六块屏是定义切面 id（黄金映射 (x + 1)/x 收向 φ）、f（f(x) = x/2 + 1/4 收向 1/2）、cos（收向 θ* ≈ 0.739085）、Quote∘Print（[0, 99, 99] 输出自己）、Compile（(1, 0) → (64, 0) → (64, 0)）与 ¬x。每屏紫线是 σ，墨线是 y = x，青珠是不动点；λ 让所选切面的青色蛛网逼近青珠，光束跟着走。选 ¬x 时，品红点 (0, 1) 与 (1, 0) 都不在 y = x 上，光束来回跳，翻转的对角作为品红一行落在表外。五块屏在 MODEL 层并置，机制各异：D<sub>∞</sub> 上斯科特连续的 f 经对角表示码 p<sub>f</sub> = Φ⁻¹(a ↦ f(Φ(a)(a))) 落点，ψ = ψ(ψ) 由非对角的恒等自编码 ψ = Φ⁻¹(id) 见证（p<sub>id</sub> 只给重言式）；Quote∘Print 屏背后的 code_fixed_point 在码指标的 s-m-n 配对层对角化，一般可计算码变换 F 未必经语义自映射 σ 分解（证明无需假定 σ）；cos 在 [−1, 1] 上压缩；Compile 屏的逐字节自举要求固定输入下输出确定且跨阶段稳定 B₂ = B₁；[0, 99, 99] 只在装载首字节族 [0, d, b] 中唯一。', 'On the floor the violet diagonal cells of a 5 × 5 bit table are eval(a, a), and the violet hexagonal column in the middle is the diagonal core eval(p, p); the six screens behind are the definition slices id (the golden map (x + 1)/x closing in on φ), f (f(x) = x/2 + 1/4 closing in on 1/2), cos (closing in on θ* ≈ 0.739085), Quote∘Print ([0, 99, 99] prints itself), Compile ((1, 0) → (64, 0) → (64, 0)) and ¬x. On each screen the violet curve is σ, the ink line y = x and the cyan bead the fixed point; λ moves the cyan cobweb of the chosen slice towards its bead, and the beam follows. With ¬x the magenta points (0, 1) and (1, 0) are both off y = x, the beam hops between them, and the flipped diagonal lies outside the table as a magenta row. The five screens are set side by side at MODEL scope, each with its own mechanism: on D<sub>∞</sub> a Scott-continuous f lands through the represented diagonal code p<sub>f</sub> = Φ⁻¹(a ↦ f(Φ(a)(a))), while ψ = ψ(ψ) is witnessed by the non-diagonal identity self-code ψ = Φ⁻¹(id) (p<sub>id</sub> gives only a tautology); code_fixed_point, behind the Quote∘Print screen, diagonalizes at the code-indexed s-m-n pairing level, and an arbitrary computable code transformer F need not factor through a semantic endomap σ (the proof does not assume one); the cosine contracts on [−1, 1]; the byte-for-byte bootstrap of the Compile screen needs deterministic output on fixed inputs and stabilization across stages, B₂ = B₁; and [0, 99, 99] is unique only in the loader-first family [0, d, b].'],
    'polynomial-ideal-quotient-remainder-slicer': ['三排柱按次数排开：前排紫色是 P(X) = 2 − 3X + 4X² + 6X³ 的系数，中排品红是已折叠的 Qₛ · D，后排青色是工作余式 Wₛ；每一刻三排都满足 P = Qₛ · D + Wₛ。玻璃切面立在 deg D − 1/2 处。λ 走完三步长除，青色只剩 X⁰ 一根：R = 9/4 = P(1/2)，品红排是 (1/4 + (7/2)X + 3X²)(2X − 1)。柱高按 0.3 · arsinh(1.6c) 压缩。', 'Three rows of columns by degree: in front the violet coefficients of P(X) = 2 − 3X + 4X² + 6X³, in the middle the magenta folded part Qₛ · D, behind the cyan working remainder Wₛ; at every moment the rows satisfy P = Qₛ · D + Wₛ. The glass slicing plane stands at deg D − 1/2. λ runs through three steps of long division, after which only the cyan X⁰ column is left: R = 9/4 = P(1/2), and the magenta row is (1/4 + (7/2)X + 3X²)(2X − 1). Column heights are compressed to 0.3 · arsinh(1.6c).'],
    'octarcon-shifted-division-64-eq-7x8-plus-8': ['8 × 8 的世界算符格起初全是紫色。λ 每走一段，就把一条循环对角线（j − i ≡ 1, …, 7 mod 8，每条 8 格）压低成品红：7 条共 56 格，就是商块 q₊d = 7 × 8。正余移位除法要求余数在 {1, …, 8} 里，于是停在这里，留下的 8 个对角格变成青色的余核 r₊ = 8，占 1/8。换成 8 × 8 + 0，对角也被折掉，余数为 0；换成 65/6，看 12 跳到 130 后因余数 4 停机。', 'The 8 × 8 world-operator lattice starts all violet. Each stretch of λ presses one cyclic diagonal (j − i ≡ 1, …, 7 mod 8, 8 cells each) down into magenta: the 7 of them, 56 cells, are the quotient block q₊d = 7 × 8. Shifted division wants its remainder in {1, …, 8}, so it stops here, and the 8 diagonal cells left turn into the cyan remainder core r₊ = 8, a share of 1/8. Choose 8 × 8 + 0 and the diagonal folds too, leaving remainder 0; choose 65/6 to watch 12 jump to 130 and halt on the remainder 4.'],
    'reflexive-bytecode-quine-fixed-point-stepper': ['后排紫柱是程序带 [0, 99, 99]，左侧紫柱是寄存器 reg，中排是输出带，前排是余差 out − prog；柱高与字节值成正比。琥珀圆环是读头 pc。第一拍 LOAD_QUOTE_LIT 把 99 装进 reg，pc 跳到 2；第二拍 EMIT_QUOTED_SELF 输出 0、99、99，三根都与程序同高，呈青色，余差一排是三块平的青色。换 [0, 42, 99]：第三根只有 42 高，余差 −57 品红；换 [0, 99, 42] 或 [0, 99, 0]：输出带有空格，记为长度差。', 'The violet columns behind are the program tape [0, 99, 99], the violet column on the left the register reg, the middle row the output tape and the front row the residual out − prog; heights are proportional to byte values. The amber ring is the read head pc. Step one, LOAD_QUOTE_LIT, loads 99 into reg and pc jumps to 2; step two, EMIT_QUOTED_SELF, prints 0, 99, 99, each as tall as the program byte above it and cyan, and the residual row is three flat cyan tiles. With [0, 42, 99] the third column is only 42 high and the residual −57 is magenta; with [0, 99, 42] or [0, 99, 0] the output tape has empty slots, counted as a length deficit.'],
    'thompson-parasitic-residue-vs-ddc-clean-bootstrap': ['每个 T 是一个编译器，柱顶品红的小块是木马载荷 t（高度 t/1000）。左边：品红的受测编译器 (64, 404) 编译紫色的干净源码 S<sub>C</sub> = (64, 0)，得到的还是 (64, 404)，虚线绕回自己——一个隐蔽的不动点。右边：紫色种子 (1, 0) 编译出青色 B₁ = (64, 0)，B₁ 再编译出 B₂ = (64, 0)。最后墨色虚线把受测者与 B₂ 按坐标相减，前面立起品红柱 (0, +404) ≠ (0, 0)：左边的 (64, 404) 原样不变，只是被检出并拒斥；改用 B₂ 是另一个部署动作。换共谋种子 (1, 404)，差为 (0, 0)，木马漏检。', 'Each T is a compiler; the small magenta block on top is the trojan payload t (height t/1000). On the left the magenta compiler under test (64, 404) compiles the violet clean source S<sub>C</sub> = (64, 0) and gets (64, 404) back, the dashed loop returning to itself: a covert fixed point. On the right the violet seed (1, 0) compiles the cyan B₁ = (64, 0), and B₁ compiles B₂ = (64, 0). Finally the ink dashed bridge subtracts B₂ from the compiler under test coordinate by coordinate, and a magenta column (0, +404) ≠ (0, 0) rises in front: the (64, 404) on the left stays exactly as it was and is only detected and rejected; adopting B₂ instead is a separate deployment action. Choose the colluding seed (1, 404) and the difference is (0, 0): the trojan goes undetected.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'lawvere-fivefold-self-reference-prism': ['紫色对角核向六块屏投出光束，cos 一屏的蛛网落到 θ* ≈ 0.739085。', 'The violet diagonal core beams onto six screens; on the cos screen the cobweb lands on θ* ≈ 0.739085.'],
    'polynomial-ideal-quotient-remainder-slicer': ['三步长除后只剩青色的 R = 9/4 = P(1/2)。', 'After three division steps only the cyan R = 9/4 = P(1/2) is left.'],
    'octarcon-shifted-division-64-eq-7x8-plus-8': ['56 格品红折进商，8 个青色对角格留作余数：64 = 7 × 8 + 8。', '56 magenta cells fold into the quotient and 8 cyan diagonal cells remain: 64 = 7 × 8 + 8.'],
    'reflexive-bytecode-quine-fixed-point-stepper': ['[0, 99, 99] 输出自己，余差一排全是 0。', '[0, 99, 99] prints itself and the residual row is all zero.'],
    'thompson-parasitic-residue-vs-ddc-clean-bootstrap': ['种子 (1, 0) 建出 (64, 0)，品红差 (0, +404) 检出并拒斥 (64, 404)。', 'The seed (1, 0) builds (64, 0); the magenta difference (0, +404) detects and rejects (64, 404).']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.sigma != null) setSigma(p.sigma);
    if (p.ideal != null) setIdeal(p.ideal);
    if (p.div != null) setDiv(p.div);
    if (p.prog != null) setProg(p.prog);
    if (p.seed != null) setSeed(p.seed);
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景，在舞台右上角换切面、理想、除法、程序或种子，切透镜，拉 λ 或按单步，拖琥珀圆环。随时可以再选一张卡。', 'Free play: switch the scene, change the slice, the ideal, the division, the program or the seed top right on the stage, flip the lens, pull λ or press Step, drag the amber ring. Pick a card again at any time.']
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
    sigmaChoice: S.sigma, idealChoice: S.ideal, divChoice: S.div, progChoice: S.prog, seedChoice: S.seed, step: { index: stepIndex(S.lam), of: stepsOf() } });
  /** Exact current values of every scene (the page's own state, not an independent check). */
  function current() {
    const Mx = model(), dv = Mx.dv, A = dv.A, I = A.I, oc = Mx.oc, vm = Mx.vm, dd = Mx.dd;
    return {
      prism: { sigma: S.sigma, iterate: Mx.sl.n, point: Mx.sl.p, fixed: SL[S.sigma].fixed, residual: residualSeries(S.sigma)[Math.min(residualSeries(S.sigma).length - 1, Mx.sl.n)], escape: S.sigma === 'escape' ? escapeAudit() : null },
      poly: { ideal: S.ideal, input: pasc(A.Pp), divisor: pasc(A.Dp), zeroIdeal: A.zeroIdeal, quotient: A.zeroIdeal ? null : pasc(A.quotient), remainder: pasc(A.remainder), steps: A.steps,
        step: dv.done, working: pasc(dv.exact.W), folded: pasc(dv.exact.QD), partialQuotient: pasc(dv.exact.Qs), text: { input: pstr(A.Pp, I.v), quotient: A.zeroIdeal ? null : pstr(A.quotient, I.v), remainder: pstr(A.remainder, I.v) } },
      shift: { shifted: [Number(SHIFT.shifted.q), Number(SHIFT.shifted.r)], euclid: [Number(SHIFT.euclid.q), Number(SHIFT.euclid.r)], div: S.div, folded: oc.folded == null ? null : oc.folded, remaining: oc.remaining == null ? null : oc.remaining },
      fractran: { run: FRAC.run.map(Number), haltAt: FRAC.haltAt, now: S.div === 'fractran' ? oc.N : null, step: S.div === 'fractran' ? oc.step : null, last: FRAC.divisions[1] },
      quine: { prog: vm.R.prog.slice(), pc: vm.pc, reg: vm.reg, out: vm.out.slice(), finished: vm.finished, step: vm.done, of: vm.n, final: (() => { const q = quineVMAudit(vm.R.prog); return { out: q.out, residual: q.residual, lengthDeficit: q.lengthDeficit, isQuine: q.isQuine }; })() },
      ddc: { seed: S.seed, test: dd.A.test, seedPair: dd.A.seed, selfCompile: dd.A.selfCompile, B1: dd.A.B1, B2: dd.A.B2, diff: dd.A.diff, detected: dd.A.detected, phase: dd.step }
    };
  }
  const LAB = Object.freeze({
    get state() {
      return JSON.parse(JSON.stringify(Object.assign(stateNow(), { current: current(), camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME })));
    },
    getState() { return this.state; },
    get snapshot() {
      return JSON.parse(JSON.stringify({ state: stateNow(), hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }, key: $('roKey').textContent,
        readouts: ['roPrism', 'roPoly', 'roShift', 'roQuine', 'roDdc'].map((id) => $(id).textContent), labels: PLACED }));
    },
    polynomialDivisionAudit, shiftedDivisionAudit, fractranAudit, quineVMAudit, quineEnumerationAudit, ddcAudit, escapeAudit, fatesAudit, prismAudit,
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      leave();
      if (o.scene != null) setScene(o.scene, true);
      if (o.lens != null) setLens(o.lens, true);
      if (o.sigmaChoice != null) setSigma(o.sigmaChoice);
      if (o.idealChoice != null) setIdeal(o.idealChoice);
      if (o.divChoice != null) setDiv(o.divChoice);
      if (o.progChoice != null) setProg(o.progChoice);
      if (o.seedChoice != null) setSeed(o.seedChoice);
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
  window.__QUOTIENT_REM_LAB__ = LAB;
  window.QUOTIENT_REM_DEBUG = LAB;
  window.TRV_THUMB = () => { cards.pick('lawvere-fivefold-self-reference-prism'); clock.pause(); clock.set(1); sc.view([VIEWS.prism[0], VIEWS.prism[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial('lawvere-fivefold-self-reference-prism'));
  booting = false;
  paint();
})();
