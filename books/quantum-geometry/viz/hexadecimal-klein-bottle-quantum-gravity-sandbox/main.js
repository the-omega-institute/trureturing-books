/* OMEGA//KLEIN16-QG · The hexadecimal Klein bottle and quantum-gravity spacetime (§38.34)
   One rail λ ∈ [0, 1] and one choice per scene drive five scenes drawn as lit solids (kit.solid):
     trilogy    the three tiers 2 → 4 → 16: the open star X₂ (V = 7, E = 6, χ = 1, every ∂₁ ≠ 0; down each axis one
                point and two lines), the octahedral sphere S_oct (V = 6, E = 12, F = 8, χ = 2; 2 of the 256 face-sign
                assignments are closed over ℤ; the lattice {−3, −1, 1, 3}³ splits 8 inside, 56 outside), and K₁₆.
     klein      the 4 × 4 square grid glued (u, 4) ~ ((4 − u) mod 4, 0) (K₁₆) or (u, 4) ~ (u, 0) (T₁₆). All 2¹⁶ = 65,536
                face-sign assignments are enumerated: K₁₆ has 0 closed ones over ℤ, T₁₆ has 2; the 2 uniform assignments
                cancel every non-seam edge and leave the seam flux −2ε₀₀ on each H_{u,0} of K₁₆ (≡ 0 mod 2).
     monodromy  M(u, v) = ((4 − u) mod 4, v) on (ℤ/4)²: 8 fixed vertices {0, 2} × ℤ₄ and 8 of period 2 {1, 3} × ℤ₄; a
                probe walks the bottle once (360°, flipped if u is odd) and twice (720°, back).
     vierbein   Dπ_e(H) = Hηeᵀ + eηHᵀ at an integer coframe e: rank 10, kernel e·so(1, 3) of dimension 6; the Weyl-basis
                Clifford algebra Cl(1, 3): 16 independent elements, 1 + 4 + 6 + 4 + 1 = 8 even + 8 odd; the 16 Pati–Salam
                states and their five charges against the so(10) half-spinor weights.
     triple     V(K₁₆)³ = 4096 states (3 hex digits, digit = 4u + v): M⊗3 fixes 512 = 8³ and flips 3584; with the core
                v ∈ 2ℤ₄, 4096 = 64 + 448 + 448 + 3136; 0xAAA = 2730 = 42 × 65 is fixed, 0x555 = 1365 = 21 × 65.
   Exact values are computed on the page (BigInt fractions, Gaussian and plain integers, NUM); the λ transitions, the
   immersed bottle and the readings are drawings (MODEL). Colours come from TRV.palette at every frame: cyan, magenta,
   violet, ink and dim on the stage; amber only for the current state and the handle.
   Probe: window.__VIZ_API__ (= window.__KLEIN16_QG_LAB__). The exact core alone: __KLEIN16_QG_MATH__ (also in Node). */
(() => {
  'use strict';

  /* =================== exact core (pure: no DOM, also loads in Node) =================== */
  const MATH = (() => {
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
    const qeq = (a, b) => a.n === b.n && a.d === b.d;
    const qz = (a) => a.n === 0n;
    const mn = (s) => String(s).replace(/-/g, '−');
    const qstr = (a) => mn(a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
    const qnum = (a) => Number(a.n) / Number(a.d);
    const Q0 = Q(0), Q1 = Q(1), QH = Q(1, 2);

    /* ---- tier 1: the binary open star X₂ ---- */
    function starX2() {
      const verts = [[0, 0, 0]];
      for (const a of [0, 1, 2]) for (const s of [1, -1]) { const v = [0, 0, 0]; v[a] = s; verts.push(v); }
      const edges = verts.slice(1).map((_, k) => [0, k + 1]);
      const bd = edges.map(([t, h]) => { const c = new Array(verts.length).fill(0); c[h] += 1; c[t] -= 1; return c; });
      const deg = new Array(verts.length).fill(0); edges.forEach(([t, h]) => { deg[t]++; deg[h]++; });
      const total = new Array(verts.length).fill(0); bd.forEach((c) => c.forEach((x, i) => { total[i] += x; }));
      const views = [0, 1, 2].map((a) => {
        let collapsed = 0; const dirs = new Set();
        edges.forEach(([, h]) => { const v = verts[h]; if (v[a] !== 0) collapsed++; else dirs.add(v.map(Math.abs).join(',')); });
        const points = collapsed ? 1 : 0;
        return { axis: a, collapsed, points, lines: dirs.size, sum: points + dirs.size };
      });
      return {
        V: verts.length, E: edges.length, F: 0, chi: verts.length - edges.length,
        nonzeroBoundaries: bd.filter((c) => c.some((x) => x !== 0)).length, openEnds: deg.filter((d) => d === 1).length,
        totalBoundaryZero: total.every((x) => x === 0), views, onePointTwoLines: views.every((w) => w.points === 1 && w.lines === 2 && w.sum === 3)
      };
    }

    /* ---- tier 2: the octahedral sphere S_oct and the lattice {−3, −1, 1, 3}³ ---- */
    function sphereOct() {
      const verts = [];
      for (const a of [0, 1, 2]) for (const s of [1, -1]) { const v = [0, 0, 0]; v[a] = s; verts.push(v); }
      const vid = (v) => verts.findIndex((w) => w.every((c, i) => c === v[i]));
      const faces = [];
      for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) {
        const a = vid([sx, 0, 0]), b = vid([0, sy, 0]), c = vid([0, 0, sz]);
        faces.push(sx * sy * sz > 0 ? [a, b, c] : [a, c, b]);
      }
      const ekey = new Map(), edges = [];
      const eid = (p, q) => { const k = p < q ? `${p}-${q}` : `${q}-${p}`; if (!ekey.has(k)) { ekey.set(k, edges.length); edges.push(p < q ? [p, q] : [q, p]); } return ekey.get(k); };
      const fbd = faces.map((f) => f.map((p, i) => { const q = f[(i + 1) % 3]; return [eid(p, q), p < q ? 1 : -1]; }));
      const inc = new Array(edges.length).fill(0); fbd.forEach((b) => b.forEach(([e]) => { inc[e]++; }));
      let zero = 0; const closed = [];
      for (let m = 0; m < 256; m++) {
        const c = new Array(edges.length).fill(0);
        fbd.forEach((b, f) => { const s = (m >> f) & 1 ? -1 : 1; b.forEach(([e, k]) => { c[e] += s * k; }); });
        if (c.every((x) => x === 0)) { zero++; closed.push(m); }
      }
      // d∂ = 0 on every face: the edge boundaries of each triangle cancel at its vertices
      const ddZero = fbd.filter((b) => { const v = new Array(6).fill(0); b.forEach(([e, k]) => { v[edges[e][1]] += k; v[edges[e][0]] -= k; }); return v.every((x) => x === 0); }).length;
      const shells = new Map(); let inside = 0, outside = 0, on = 0;
      const L4 = [-3, -1, 1, 3];
      for (const x of L4) for (const y of L4) for (const z of L4) {
        const r = x * x + y * y + z * z; shells.set(r, (shells.get(r) || 0) + 1);
        if (r < 9) inside++; else if (r > 9) outside++; else on++;
      }
      return {
        V: verts.length, E: edges.length, F: faces.length, chi: verts.length - edges.length + faces.length,
        incidenceTwo: inc.every((x) => x === 2), ddZero, assignments: 256, zeroBoundary: zero, closedMasks: closed,
        orientations: zero, outwardClosed: closed.includes(0) && closed.includes(255),
        lattice: { cells: 64, inside, outside, on, shells: [...shells.entries()].sort((a, b) => a[0] - b[0]).map(([r, n]) => ({ r, n })) }
      };
    }

    /* ---- tier 3: the 4 × 4 square grid glued as a Klein bottle (K₁₆) or a torus (T₁₆) ---- */
    const EH = (u, v) => (u & 3) + 4 * (v & 3), EV = (u, v) => 16 + (u & 3) + 4 * (v & 3);
    const SEAM = [0, 1, 2, 3];
    const gridCache = new Map();
    function grid16(twist) {
      if (gridCache.has(twist)) return gridCache.get(twist);
      const klein = twist !== 'torus';
      const norm = (u, v) => { u = ((u % 4) + 4) % 4; if (v === 4) return klein ? [(4 - u) % 4, 0] : [u, 0]; return [u, v]; };
      const vIx = (u, v) => { const [a, b] = norm(u, v); return a + 4 * b; };
      const edges = [];
      for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) { edges[EH(u, v)] = [vIx(u, v), vIx(u + 1, v)]; edges[EV(u, v)] = [vIx(u, v), vIx(u, v + 1)]; }
      // the top edge H_{u,4} of row 3: −H_{(3−u) mod 4, 0} after the throat flip, +H_{u,0} without twist
      const top = (u) => (klein ? [EH((3 - u + 4) % 4, 0), -1] : [EH(u, 0), 1]);
      const faces = [];
      for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) {
        faces.push({ u, v, bd: [[EV(u, v), 1], v < 3 ? [EH(u, v + 1), 1] : top(u), [EV(u + 1, v), -1], [EH(u, v), -1]], corners: [vIx(u, v), vIx(u, v + 1), vIx(u + 1, v + 1), vIx(u + 1, v)] });
      }
      const loops = edges.filter(([t, h]) => t === h).length;
      const pairs = new Set(edges.map(([t, h]) => (t < h ? `${t}-${h}` : `${h}-${t}`)));
      const distinctCorners = faces.filter((f) => new Set(f.corners).size === 4).length;
      const inc = new Array(32).fill(0); faces.forEach((f) => f.bd.forEach(([e]) => { inc[e]++; }));
      const deg = new Array(16).fill(0); edges.forEach(([t, h]) => { deg[t]++; deg[h]++; });
      const ddZero = faces.filter((f) => { const c = new Array(16).fill(0); f.bd.forEach(([e, k]) => { c[edges[e][1]] += k; c[edges[e][0]] -= k; }); return c.every((x) => x === 0); }).length;
      const fe = new Int8Array(16 * 4), fk = new Int8Array(16 * 4);
      faces.forEach((f, i) => f.bd.forEach(([e, k], j) => { fe[4 * i + j] = e; fk[4 * i + j] = k; }));
      const hist = new Array(33).fill(0), interior = [], c = new Int32Array(32);
      let zero = 0, mod2 = 0;
      for (let m = 0; m < 65536; m++) {
        c.fill(0);
        for (let i = 0; i < 16; i++) { const s = (m >> i) & 1 ? -1 : 1; for (let j = 0; j < 4; j++) c[fe[4 * i + j]] += s * fk[4 * i + j]; }
        let nz = 0, even = true, inner = true;
        for (let e = 0; e < 32; e++) { const x = c[e]; if (x) { nz++; if (e > 3) inner = false; } if (x & 1) even = false; }
        hist[nz]++;
        if (!nz) zero++;
        if (even) mod2++;
        if (inner) interior.push({ mask: m, eps00: m & 1 ? -1 : 1, seamFlux: SEAM.map((e) => c[e]) });
      }
      const out = {
        twist: klein ? 'klein' : 'torus', V: 16, E: 32, F: 16, chi: 16 - 32 + 16,
        loops, distinctPairs: pairs.size, distinctCorners, incidenceTwo: inc.every((x) => x === 2), regular4: deg.every((d) => d === 4), ddZero,
        assignments: 65536, zeroBoundary: zero, orientations: zero, mod2Closed: mod2, interior,
        minNonzero: hist.findIndex((n) => n > 0), histogram: hist, faces: faces.map((f) => ({ u: f.u, v: f.v, bd: f.bd })), edges
      };
      gridCache.set(twist, out);
      return out;
    }
    /** ∂₂ of Σ ε_f f for ε ∈ {−1, 0, 1}¹⁶ (row-major faces f_{u,v}, index u + 4v): the 32 edge coefficients. */
    function boundaryOf(twist, eps) {
      const G = grid16(twist), c = new Array(32).fill(0);
      G.faces.forEach((f, i) => { const s = eps[i] || 0; if (s) f.bd.forEach(([e, k]) => { c[e] += s * k; }); });
      return c;
    }
    let triCache = null;
    function trilogyAudit() {
      if (triCache) return triCache;
      const x2 = starX2(), so = sphereOct(), K = grid16('klein'), T = grid16('torus');
      const ok = x2.V === 7 && x2.E === 6 && x2.chi === 1 && x2.nonzeroBoundaries === 6 && x2.onePointTwoLines
        && so.V === 6 && so.E === 12 && so.F === 8 && so.chi === 2 && so.zeroBoundary === 2 && so.incidenceTwo && so.lattice.inside === 8 && so.lattice.outside === 56 && so.lattice.on === 0
        && K.chi === 0 && K.zeroBoundary === 0 && K.mod2Closed === 65536 && T.zeroBoundary === 2;
      triCache = {
        x2, soct: so,
        k16: { V: K.V, E: K.E, F: K.F, chi: K.chi, orientations: K.zeroBoundary, mod2Closed: K.mod2Closed === 65536 },
        t16: { V: T.V, E: T.E, F: T.F, chi: T.chi, orientations: T.zeroBoundary },
        chain: { chi: [x2.chi, so.chi, K.chi], orientations: [null, so.zeroBoundary, K.zeroBoundary] },
        ok
      };
      return triCache;
    }
    let kleinCache = null;
    function kleinOrientationAudit() {
      if (kleinCache) return kleinCache;
      const sum = (G) => ({
        twist: G.twist, V: G.V, E: G.E, F: G.F, chi: G.chi, loops: G.loops, distinctPairs: G.distinctPairs, distinctCorners: G.distinctCorners,
        incidenceTwo: G.incidenceTwo, regular4: G.regular4, ddZero: G.ddZero, assignments: G.assignments, zeroBoundary: G.zeroBoundary,
        mod2Closed: G.mod2Closed, interiorCancelling: G.interior.length, interior: G.interior, minNonzero: G.minNonzero, histogram: G.histogram.slice()
      });
      const K = sum(grid16('klein')), T = sum(grid16('torus'));
      const seamOk = K.interior.length === 2 && K.interior.every((r) => r.seamFlux.every((x) => x === -2 * r.eps00));
      const torusOk = T.interior.length === 2 && T.interior.every((r) => r.seamFlux.every((x) => x === 0));
      let faceFixed = 0; for (let u = 0; u < 4; u++) if ((3 - u + 4) % 4 === u) faceFixed++;
      const simple = (G) => G.loops === 0 && G.distinctPairs === 32 && G.distinctCorners === 16 && G.incidenceTwo && G.regular4 && G.ddZero === 16 && G.chi === 0;
      kleinCache = {
        klein: K, torus: T, orientations: { klein: K.zeroBoundary, torus: T.zeroBoundary }, seamFluxIsMinus2Eps: seamOk, torusSeamCancels: torusOk,
        faceReflectionFixed: faceFixed,
        ok: simple(K) && simple(T) && K.zeroBoundary === 0 && T.zeroBoundary === 2 && K.mod2Closed === 65536 && T.mod2Closed === 65536 && seamOk && torusOk && faceFixed === 0 && K.minNonzero === 4 && T.minNonzero === 0
      };
      return kleinCache;
    }

    /* ---- the 360° throat monodromy on (ℤ/4)² ---- */
    const M4 = (u) => (4 - u) % 4;
    const IPOW = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    const ipow = (k) => IPOW[((k % 4) + 4) % 4];
    const gdiv = (a, b) => { const n = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; };
    let monoCache = null;
    function monodromyAudit() {
      if (monoCache) return monoCache;
      let fixed = 0, period2 = 0, inv = 0;
      const bosons = [], fermions = [];
      for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) {
        const a = M4(u);
        if (a === u) { fixed++; bosons.push([u, v]); } else { period2++; fermions.push([u, v]); }
        if (M4(a) === u) inv++;
      }
      const pairs = []; for (let v = 0; v < 4; v++) pairs.push([[1, v], [3, v]]);
      let faceFixed = 0; for (let u = 0; u < 4; u++) if ((3 - u + 4) % 4 === u) faceFixed++;
      const walks = [0, 1, 2, 3].map((u0) => {
        const at360 = M4(u0), at720 = M4(at360);
        const r360 = gdiv(ipow(-u0), ipow(u0)), r720 = gdiv(ipow(u0), ipow(u0));
        return { u0, at360, at720, period: at360 === u0 ? 1 : 2, phase360: r360[0], phase720: r720[0], returns: at720 === u0 };
      });
      monoCache = {
        fixed, period2, involution: inv, pairs, bosons, fermions, faceReflectionFixed: faceFixed, torusFixed: 16, walks,
        ok: fixed === 8 && period2 === 8 && inv === 16 && pairs.length === 4 && faceFixed === 0
          && walks.every((w) => w.returns && w.phase720 === 1 && w.phase360 === (w.u0 % 2 ? -1 : 1) && w.period === (w.u0 % 2 ? 2 : 1))
      };
      return monoCache;
    }

    /* ---- the vierbein differential, Cl(1, 3) and the 16 of Pati–Salam / so(10) ---- */
    const mq = (A) => A.map((r) => r.map((x) => (typeof x === 'object' ? x : Q(x))));
    const mmul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, a, k) => qadd(s, qmul(a, B[k][j])), Q0)));
    const madd = (A, B) => A.map((r, i) => r.map((a, j) => qadd(a, B[i][j])));
    const mT = (A) => A[0].map((_, j) => A.map((r) => r[j]));
    const mscale = (A, s) => A.map((r) => r.map((a) => qmul(a, s)));
    const meq = (A, B) => A.every((r, i) => r.every((a, j) => qeq(a, B[i][j])));
    const unitM = (n, i, j) => Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b) => (a === i && b === j ? Q1 : Q0)));
    function rankQ(rows) {
      const R = rows.map((r) => r.slice()); let rank = 0; const cols = R.length ? R[0].length : 0;
      for (let c = 0; c < cols && rank < R.length; c++) {
        let p = rank; while (p < R.length && qz(R[p][c])) p++;
        if (p === R.length) continue;
        [R[rank], R[p]] = [R[p], R[rank]];
        for (let i = 0; i < R.length; i++) if (i !== rank && !qz(R[i][c])) { const f = qdiv(R[i][c], R[rank][c]); R[i] = R[i].map((x, j) => qsub(x, qmul(f, R[rank][j]))); }
        rank++;
      }
      return rank;
    }
    function detQ(A) {
      const R = A.map((r) => r.slice()); let det = Q1; const n = R.length;
      for (let c = 0; c < n; c++) {
        let p = c; while (p < n && qz(R[p][c])) p++;
        if (p === n) return Q0;
        if (p !== c) { [R[c], R[p]] = [R[p], R[c]]; det = qneg(det); }
        det = qmul(det, R[c][c]);
        for (let i = c + 1; i < n; i++) if (!qz(R[i][c])) { const f = qdiv(R[i][c], R[c][c]); R[i] = R[i].map((x, j) => qsub(x, qmul(f, R[c][j]))); }
      }
      return det;
    }
    function invQ(A) {
      const n = A.length, R = A.map((r, i) => r.concat(unitM(n, i, i)[i]));
      for (let c = 0; c < n; c++) {
        let p = c; while (p < n && qz(R[p][c])) p++;
        if (p === n) return null;
        [R[c], R[p]] = [R[p], R[c]];
        const piv = R[c][c]; R[c] = R[c].map((x) => qdiv(x, piv));
        for (let i = 0; i < n; i++) if (i !== c && !qz(R[i][c])) { const f = R[i][c]; R[i] = R[i].map((x, j) => qsub(x, qmul(f, R[c][j]))); }
      }
      return R.map((r) => r.slice(n));
    }
    const COFRAME = [[2, 1, 0, 0], [0, 2, 1, 0], [0, 0, 2, 1], [1, 0, 0, 2]];
    const ETA_L = [[-1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
    const SYM = []; for (let i = 0; i < 4; i++) for (let j = i; j < 4; j++) SYM.push([i, j]);
    function vierbein() {
      const e = mq(COFRAME), eta = mq(ETA_L), eT = mT(e);
      const D = (H) => madd(mmul(mmul(H, eta), eT), mmul(mmul(e, eta), mT(H)));
      const upper = (S) => SYM.map(([i, j]) => S[i][j]);
      const cols = []; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) cols.push(upper(D(unitM(4, a, b))));
      const rank = rankQ(mT(cols));
      const kernel = [];
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
        const B = madd(unitM(4, i, j), mscale(unitM(4, j, i), Q(-1)));
        const A = mmul(B, eta), Hk = mmul(e, A);
        const so = madd(mmul(A, eta), mmul(eta, mT(A)));
        kernel.push({ inSo13: so.every((r) => r.every(qz)), killed: D(Hk).every((r) => r.every(qz)), flat: Hk.flat() });
      }
      const kernelRank = rankQ(kernel.map((k) => k.flat));
      const eTinv = invQ(eT);
      let rightInverse = 0;
      for (const [i, j] of SYM) {
        const S = i === j ? unitM(4, i, i) : madd(unitM(4, i, j), unitM(4, j, i));
        const H = mscale(mmul(mmul(S, eTinv), eta), QH);
        if (meq(D(H), S)) rightInverse++;
      }
      const det = detQ(e);
      return {
        e: COFRAME, eta: 'diag(−1, 1, 1, 1)', det: qstr(det), rank, nullity: 16 - rank,
        kernelInSo13: kernel.filter((k) => k.inSo13 && k.killed).length, kernelRank, rightInverse, lorentzDim: kernel.length, adm: [1, 3, 6], sum: rank + (16 - rank),
        ok: !qz(det) && rank === 10 && kernel.length === 6 && kernelRank === 6 && kernel.every((k) => k.inSo13 && k.killed) && rightInverse === 10
      };
    }
    // Gaussian-integer 4 × 4 matrices: entries [re, im] (small integers, exact in doubles)
    const g0 = () => [0, 0];
    const gm = (rows) => rows.map((r) => r.map((x) => (Array.isArray(x) ? x : [x, 0])));
    const I_ = [0, 1], NI = [0, -1];
    const GAMMA = [
      gm([[0, 0, 1, 0], [0, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0]]),
      gm([[0, 0, 0, 1], [0, 0, 1, 0], [0, -1, 0, 0], [-1, 0, 0, 0]]),
      gm([[0, 0, 0, NI], [0, 0, I_, 0], [0, I_, 0, 0], [NI, 0, 0, 0]]),
      gm([[0, 0, 1, 0], [0, 0, 0, -1], [-1, 0, 0, 0], [0, 1, 0, 0]])
    ];
    const ETA_D = [1, -1, -1, -1];
    const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
    const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
    const gmul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, a, k) => cadd(s, cmul(a, B[k][j])), g0())));
    const gadd = (A, B) => A.map((r, i) => r.map((a, j) => cadd(a, B[i][j])));
    const gsc = (A, s) => A.map((r) => r.map((a) => cmul(a, s)));
    const gid = () => gm([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]);
    const gdag = (A) => A[0].map((_, j) => A.map((r) => [r[j][0], -r[j][1]]));
    const gtr = (A) => A.reduce((s, r, i) => cadd(s, r[i]), g0());
    const gzero = (A) => A.every((r) => r.every((a) => a[0] === 0 && a[1] === 0));
    const geq = (A, B) => A.every((r, i) => r.every((a, j) => a[0] === B[i][j][0] && a[1] === B[i][j][1]));
    const CL_NAMES = ['1', 'γ⁰', 'γ¹', 'γ²', 'γ³', 'σ⁰¹', 'σ⁰²', 'σ⁰³', 'σ¹²', 'σ¹³', 'σ²³', 'γ⁰γ⁵', 'γ¹γ⁵', 'γ²γ⁵', 'γ³γ⁵', 'γ⁵'];
    const CL_GRADE = [0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 4];
    function clifford() {
      let anti = 0;
      for (let m = 0; m < 4; m++) for (let n = 0; n < 4; n++) {
        const lhs = gadd(gmul(GAMMA[m], GAMMA[n]), gmul(GAMMA[n], GAMMA[m]));
        const rhs = gsc(gid(), [m === n ? 2 * ETA_D[m] : 0, 0]);
        if (geq(lhs, rhs)) anti++;
      }
      const g5 = gsc(gmul(gmul(GAMMA[0], GAMMA[1]), gmul(GAMMA[2], GAMMA[3])), I_);
      const basis = [gid(), ...GAMMA];
      for (let m = 0; m < 4; m++) for (let n = m + 1; n < 4; n++) basis.push(gsc(gmul(GAMMA[m], GAMMA[n]), I_));
      for (let m = 0; m < 4; m++) basis.push(gmul(GAMMA[m], g5));
      basis.push(g5);
      let gram = true;
      for (let a = 0; a < 16; a++) for (let b = 0; b < 16; b++) { const t = gtr(gmul(gdag(basis[a]), basis[b])); if (t[1] !== 0 || t[0] !== (a === b ? 4 : 0)) gram = false; }
      const parity = basis.map((B) => (gzero(gadd(gmul(B, g5), gsc(gmul(g5, B), [-1, 0]))) ? 'even' : gzero(gadd(gmul(B, g5), gmul(g5, B))) ? 'odd' : '?'));
      const g5diag = g5.every((r, i) => r.every((a, j) => (i === j ? a[1] === 0 && Math.abs(a[0]) === 1 : a[0] === 0 && a[1] === 0))) ? g5.map((r, i) => r[i][0]) : null;
      const grades = [0, 0, 0, 0, 0]; CL_GRADE.forEach((g) => { grades[g]++; });
      const even = parity.filter((p) => p === 'even').length, odd = parity.filter((p) => p === 'odd').length;
      const parityMatchesGrade = parity.every((p, i) => p === (CL_GRADE[i] % 2 ? 'odd' : 'even'));
      return {
        eta: 'diag(1, −1, −1, −1)', anticommutators: anti, gram4I: gram, rank: gram ? 16 : null, names: CL_NAMES.slice(), grades, parity, even, odd, parityMatchesGrade, gamma5: g5diag,
        ok: anti === 16 && gram && even === 8 && odd === 8 && parityMatchesGrade && !!g5diag && g5diag.reduce((s, x) => s + x, 0) === 0
      };
    }
    // Pati–Salam states (ℤ/4 colour c, weak index i, side L|R) and the listed so(10) half-spinor weights
    const WEAK = [Q(1, 2), Q(-1, 2)], COLOUR = [Q(1, 3), Q(1, 3), Q(1, 3), Q(-1)];
    const HALF_SPIN = [1, 2, 3, 4, 5, 6, 13, 14, 10, 9, 11, 8, 12, 7, 15, 0];
    const T = true, F = false;
    const WEIGHTS = [[F, F, F, F, F], [T, F, F, T, F], [T, F, F, F, T], [F, T, F, T, F], [F, T, F, F, T], [F, F, T, T, F], [F, F, T, F, T], [T, T, F, F, F],
      [T, F, T, F, F], [F, T, T, F, F], [F, T, T, T, T], [T, F, T, T, T], [T, T, F, T, T], [T, T, T, T, F], [T, T, T, F, T], [F, F, F, T, T]];
    const YW = [Q(-1, 3), Q(-1, 3), Q(-1, 3), QH, QH], QW = [Q(-1, 3), Q(-1, 3), Q(-1, 3), Q1, Q0];
    const PS_NAMES = { L: ['u', 'd', 'ν', 'e'], R: ['u', 'd', 'ν', 'e'] };
    function patiSalam() {
      const rows = [];
      for (const side of ['L', 'R']) for (let c = 0; c < 4; c++) for (let i = 0; i < 2; i++) {
        const idx = (side === 'L' ? 0 : 8) + 2 * c + i;
        const t3l = side === 'L' ? WEAK[i] : Q0, t3r = side === 'R' ? WEAK[i] : Q0, bl = side === 'L' ? COLOUR[c] : qneg(COLOUR[c]);
        const y = qadd(t3r, qmul(bl, QH)), q = qadd(t3l, y);
        const w = WEIGHTS[HALF_SPIN[idx]], Hh = (k) => (w[k] ? QH : Q(-1, 2));
        const occ = w.reduce((n, b) => n + (b ? 1 : 0), 0);
        const wt3l = qmul(qsub(Hh(3), Hh(4)), QH), wt3r = qmul(qadd(Hh(3), Hh(4)), QH);
        const wy = w.reduce((s, b, k) => (b ? qadd(s, YW[k]) : s), Q0), wq = w.reduce((s, b, k) => (b ? qadd(s, QW[k]) : s), Q0);
        const x = Q(5 - 2 * occ), wbl = qdiv(qadd(x, qmul(Q(4), wy)), Q(5));
        const match = qeq(t3l, wt3l) && qeq(t3r, wt3r) && qeq(bl, wbl) && qeq(y, wy) && qeq(q, wq);
        rows.push({ idx, side, c, i, name: `${PS_NAMES[side][c < 3 ? i : 2 + i]}${c < 3 ? ['ʳ', 'ᵍ', 'ᵇ'][c] : ''}`, t3l: qstr(t3l), t3r: qstr(t3r), bl: qstr(bl), y: qstr(y), q: qstr(q), qv: qnum(q), weight: w.map((b) => (b ? 1 : 0)).join(''), occ, match, exclusive: (!qz(t3l)) === qz(t3r) });
      }
      const counts = [0, 0, 0, 0, 0, 0]; rows.forEach((r) => { counts[r.occ]++; });
      const distinct = new Set(rows.map((r) => r.weight)).size;
      const left = rows.filter((r) => r.side === 'L').length, right = rows.length - left;
      return {
        states: rows.length, left, right, matches: rows.filter((r) => r.match).length, exclusive: rows.filter((r) => r.exclusive).length, distinctWeights: distinct,
        evenWeights: [counts[0], counts[2], counts[4]], oddWeights: counts[1] + counts[3] + counts[5], rows,
        ok: rows.length === 16 && left === 8 && right === 8 && rows.every((r) => r.match && r.exclusive) && distinct === 16 && counts[0] === 1 && counts[2] === 10 && counts[4] === 5
      };
    }
    let vcCache = null;
    function vierbeinCliffordSpin10Audit() {
      if (vcCache) return vcCache;
      const vb = vierbein(), cl = clifford(), ps = patiSalam();
      vcCache = { vierbein: vb, clifford: cl, patiSalam: ps, sixteen: { vierbein: [vb.rank, vb.nullity], clifford: [cl.even, cl.odd], patiSalam: [ps.left, ps.right] }, ok: vb.ok && cl.ok && ps.ok };
      return vcCache;
    }

    /* ---- the triple Klein lattice V(K₁₆)³ = 4096 ---- */
    // per axis one hex digit d = 4u + v; classes along an axis: Wc (u odd, v even), Sc (u even, v even), Ss (u even, v odd), Ws (u odd, v odd)
    const CLASS_OF = (d) => { const u = d >> 2, v = d & 3; return u % 2 ? (v % 2 ? 3 : 0) : (v % 2 ? 2 : 1); };
    const CLASS_DIGITS = [0, 1, 2, 3].map((k) => Array.from({ length: 16 }, (_, d) => d).filter((d) => CLASS_OF(d) === k));
    const digit = (s, k) => (s >> (4 * k)) & 15;
    const mFlip = (s) => { let t = 0; for (let k = 0; k < 3; k++) { const d = digit(s, k), u = d >> 2, v = d & 3; t |= ((M4(u) << 2) | v) << (4 * k); } return t; };
    const transpose = (s) => { let t = 0; for (let k = 0; k < 3; k++) { const d = digit(s, k), u = d >> 2, v = d & 3; t |= ((v << 2) | u) << (4 * k); } return t; };
    const spineOf = (s) => [0, 1, 2].every((k) => (digit(s, k) >> 2) % 2 === 0);
    const coreOf = (s) => [0, 1, 2].every((k) => (digit(s, k) & 3) % 2 === 0);
    const sectorOf = (s) => { const a = spineOf(s), b = coreOf(s); return a && b ? 'classical' : a ? 'outflow' : b ? 'inflow' : 'bulk'; };
    const blockOf = (s) => [0, 1, 2].map((k) => CLASS_OF(digit(s, k)));
    const hex3 = (s) => `0x${s.toString(16).toUpperCase().padStart(3, '0')}`;
    function bernoulli(n) {
      const B = [Q1]; const binom = (a, b) => { let r = 1n; for (let k = 1n; k <= BigInt(b); k++) r = r * (BigInt(a) - k + 1n) / k; return r; };
      for (let m = 1; m <= n; m++) { let s = Q0; for (let k = 0; k < m; k++) s = qadd(s, qmul(Q(binom(m + 1, k)), B[k])); B.push(qneg(qdiv(s, Q(m + 1)))); }
      return B[n];
    }
    let tkCache = null;
    function tripleKlein4096Audit() {
      if (tkCache) return tkCache;
      const sectors = { classical: 0, outflow: 0, inflow: 0, bulk: 0 }, blockSector = new Map(), blockCount = new Map();
      let spine = 0, fixed = 0, inv = 0, tInv = 0, swaps = 0;
      for (let s = 0; s < 4096; s++) {
        const sec = sectorOf(s); sectors[sec]++;
        if (spineOf(s)) spine++;
        const m = mFlip(s); if (m === s) fixed++; if (mFlip(m) === s) inv++;
        const t = transpose(s); if (transpose(t) === s) tInv++;
        if (sec === 'inflow' && sectorOf(t) === 'outflow') swaps++;
        const bk = blockOf(s).join(',');
        blockCount.set(bk, (blockCount.get(bk) || 0) + 1);
        const prev = blockSector.get(bk); blockSector.set(bk, prev == null || prev === sec ? sec : 'mixed');
      }
      const blocks = { classical: 0, outflow: 0, inflow: 0, bulk: 0, mixed: 0 };
      blockSector.forEach((sec) => { blocks[sec]++; });
      // CW cells of K₁₆³: (16 + 32x + 16x²)³
      const f = [16, 32, 16]; let poly = [1];
      for (let k = 0; k < 3; k++) { const out = new Array(poly.length + 2).fill(0); poly.forEach((a, i) => f.forEach((b, j) => { out[i + j] += a * b; })); poly = out; }
      const cellTotal = poly.reduce((s, x) => s + x, 0), chi = poly.reduce((s, x, i) => s + (i % 2 ? -x : x), 0);
      const AAA = 0xAAA, F55 = 0x555;
      const b12 = bernoulli(12);
      const vs = []; for (let p = 2; p <= 13; p++) { let pr = true; for (let d = 2; d * d <= p; d++) if (p % d === 0) pr = false; if (pr && 12 % (p - 1) === 0) vs.push(p); }
      const hex = {
        aaa: AAA, aaaHex: hex3(AAA), aaaFactor: [AAA / 65, 65], f555: F55, f555Hex: hex3(F55), f555Factor: [F55 / 65, 65], sum: AAA + F55, sumFactor: [(AAA + F55) / 65, 65],
        xorComplement: (AAA ^ 0xFFF) === F55, aaaFixed: mFlip(AAA) === AAA, aaaTransposeFixed: transpose(AAA) === AAA, aaaSector: sectorOf(AAA), aaaBlock: blockOf(AAA),
        f555Image: mFlip(F55), f555ImageHex: hex3(mFlip(F55)), f555Sector: sectorOf(F55), f555Block: blockOf(F55), f555ImageBlock: blockOf(mFlip(F55))
      };
      tkCache = {
        states: 4096, spine, flip: 4096 - spine, fixed, involution: inv, sectors, blocks, perBlock: [...new Set(blockCount.values())],
        transposeInvolution: tInv === 4096, transposeSwaps: swaps, cells: poly, cellTotal, top: poly[6], chi, hex,
        bernoulli12: qstr(b12), bernoulliDen: Number(b12.d), vonStaudt: vs, vonStaudtProduct: vs.reduce((a, b) => a * b, 1),
        ok: spine === 512 && fixed === 512 && inv === 4096 && sectors.classical === 64 && sectors.outflow === 448 && sectors.inflow === 448 && sectors.bulk === 3136
          && blocks.classical === 1 && blocks.outflow === 7 && blocks.inflow === 7 && blocks.bulk === 49 && blocks.mixed === 0 && blockCount.size === 64
          && tInv === 4096 && swaps === 448 && cellTotal === 262144 && poly[6] === 4096 && chi === 0
          && AAA === 2730 && AAA === 42 * 65 && F55 === 1365 && F55 === 21 * 65 && AAA + F55 === 4095 && hex.xorComplement && hex.aaaFixed && hex.aaaSector === 'classical'
          && hex.f555Image === 3549 && hex.f555Sector === 'bulk' && Number(b12.d) === 2730 && vs.reduce((a, b) => a * b, 1) === 2730
      };
      return tkCache;
    }

    return {
      Q, qstr, qnum, mn, trilogyAudit, kleinOrientationAudit, monodromyAudit, vierbeinCliffordSpin10Audit, tripleKlein4096Audit, boundaryOf, grid16,
      M4, CLASS_OF, CLASS_DIGITS, digit, mFlip, transpose, sectorOf, blockOf, hex3, CL_NAMES, CL_GRADE, SEAM
    };
  })();

  const ROOT = typeof window !== 'undefined' ? window : globalThis;
  ROOT.__KLEIN16_QG_MATH__ = MATH;
  if (typeof document === 'undefined' || !ROOT.TRV) return;

  /* =================== the page =================== */
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const O3 = [0, 0, 0];
  const mn = MATH.mn;
  const SCENES = ['trilogy', 'klein', 'monodromy', 'vierbein', 'triple'];
  const VIEWS = { trilogy: [-0.38, 0.34], klein: [-0.5, 0.52], monodromy: [-0.6, 0.26], vierbein: [-0.42, 0.62], triple: [-0.66, 0.44] };
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const IX = (b, i) => `${b}<span class="ix">${i}</span>`;
  const SOCT = IX('S', 'oct'), K16 = 'K₁₆', T16 = 'T₁₆';
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));

  /* ---------- state ---------- */
  const TIER_KEYS = ['x2', 'soct', 'k16'], TWIST_KEYS = ['klein', 'torus'], U0_KEYS = ['0', '1', '2', '3'], FOCUS_KEYS = ['vierbein', 'clifford', 'spin10'], TMODE_KEYS = ['sectors', 'spine', 'hex'];
  const S = { scene: 'trilogy', lens: 'algebra', lam: 1, tier: 'k16', twist: 'klein', sign: 1, u0: '1', focus: 'vierbein', tmode: 'sectors' };
  /** The face signs after λ: the first n faces (row-major from v = 0) carry ε₀₀, the rest 0. */
  const kleinCount = (lam) => Math.min(16, Math.floor(16 * clamp(lam, 0, 1) + 1e-9));
  function kleinNow() {
    const n = kleinCount(S.lam), eps = Array.from({ length: 16 }, (_, i) => (i < n ? S.sign : 0));
    const c = MATH.boundaryOf(S.twist, eps);
    const seam = MATH.SEAM.map((e) => c[e]);
    return { n, eps, coef: c, nonzero: c.filter((x) => x !== 0).length, max: Math.max(...c.map(Math.abs)), seam, inner: c.slice(4).every((x) => x === 0), closed: c.every((x) => x === 0) };
  }
  function probeNow(lam) {
    const progress = clamp(lam, 0, 1);
    const u0 = Number(S.u0), s8 = 8 * progress, lap = s8 < 4 ? 0 : 1, vc = s8 - 4 * lap, u = lap ? MATH.M4(u0) : u0;
    const nearestDegree = Math.round(720 * progress);
    // Compare in slider units to avoid rounding across the whole-degree boundary.
    const deg = progress < nearestDegree / 720 ? nearestDegree - 1 : nearestDegree;
    return { u0, u, lap, vc, deg, vertex: progress === 1 ? [u0, 0] : [u, Math.min(3, Math.floor(vc + 1e-9))] };
  }
  function model() {
    return {
      tri: MATH.trilogyAudit(), kl: MATH.kleinOrientationAudit(), mo: MATH.monodromyAudit(), vc: MATH.vierbeinCliffordSpin10Audit(), tk: MATH.tripleKlein4096Audit(),
      kNow: kleinNow(), probe: probeNow(S.lam)
    };
  }
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.trilogy[0], pitch: VIEWS.trilogy[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  /** An oriented box about c with unit axes ax, ay, az (right-handed) and half sizes hx, hy, hz. */
  function pushOBB(m, c, ax, ay, az, hx, hy, hz) {
    const b = m.vertices.length, P3 = (sx, sy, sz) => [c[0] + sx * hx * ax[0] + sy * hy * ay[0] + sz * hz * az[0], c[1] + sx * hx * ax[1] + sy * hy * ay[1] + sz * hz * az[1], c[2] + sx * hx * ax[2] + sy * hy * ay[2] + sz * hz * az[2]];
    m.vertices.push(P3(-1, -1, -1), P3(1, -1, -1), P3(1, 1, -1), P3(-1, 1, -1), P3(-1, -1, 1), P3(1, -1, 1), P3(1, 1, 1), P3(-1, 1, 1));
    m.faces.push([b, b + 3, b + 2, b + 1], [b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7]);
  }
  const EX = [1, 0, 0], EY = [0, 1, 0], EZ = [0, 0, 1];
  const pushBox3 = (m, c, hx, hy, hz) => pushOBB(m, c, EX, EY, EZ, hx, hy, hz);
  const pushBox = (m, c, h) => pushBox3(m, c, h, h, h);
  /** A rod (square cross-section) from a to b of half-thickness h. */
  function pushRod(m, a, b, h) {
    const d = v3.sub(b, a), len = v3.len(d); if (len < 1e-9) return;
    const az = v3.scale(d, 1 / len), ref = Math.abs(az[2]) < 0.9 ? EZ : EX, ax = v3.unit(v3.cross(ref, az)), ay = v3.cross(az, ax);
    pushOBB(m, v3.lerp(a, b, 0.5), ax, ay, az, h, h, len / 2);
  }
  function polyGroups(prefix, groups, edges, alpha) {
    for (const [role, m] of Object.entries(groups)) if (m.faces.length) sc.poly(`${prefix}-${role}`, m, { color: ROLE_COL[role](), edges: role === 'dm' ? false : edges, alpha });
  }
  const roleMeshes = () => ({ cy: mesh(), mg: mesh(), vi: mesh(), ik: mesh(), dm: mesh() });
  const boxFit = (x0, x1, y0, y1, z0, z1) => { const out = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) out.push([x, y, z]); return out; };
  /** The far hemisphere of a ball as seen from the camera, so its inside faces the viewer. */
  function backBowl(key, c, r, s) {
    const { R, U, D } = camAxes();
    sc.surface(key, (ph, th) => {
      const a = Math.sin(th) * Math.cos(ph), b = Math.sin(th) * Math.sin(ph), z = -Math.cos(th);
      return [c[0] + r * (a * R[0] + b * U[0] + z * D[0]), c[1] + r * (a * R[1] + b * U[1] + z * D[1]), c[2] + r * (a * R[2] + b * U[2] + z * D[2])];
    }, Object.assign({ u: [0, TAU], v: [0, PI / 2], nu: 48, nv: 16 }, s));
  }

  /* the immersed Klein bottle ("bottle" form): a ∈ [0, π] along the bottle, b ∈ [0, 2π] around; B(π, b) = B(0, π − b) */
  function bottleRaw(a, b) {
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), c2 = ca * ca, c4 = c2 * c2, c6 = c4 * c2;
    const x = -(2 / 15) * ca * (3 * cb - 30 * sa + 90 * c4 * sa - 60 * c6 * sa + 5 * ca * cb * sa);
    const y = -(1 / 15) * sa * (3 * cb - 3 * c2 * cb - 48 * c4 * cb + 48 * c6 * cb - 60 * sa + 5 * ca * cb * sa - 5 * c2 * ca * cb * sa - 80 * c4 * ca * cb * sa + 80 * c6 * ca * cb * sa);
    const z = (2 / 15) * (3 + 5 * ca * sa) * sb;
    return [x, y, z];
  }
  /** Stage point of the bottle about C at scale s (raw height y becomes stage z). */
  const kbAt = (C, s) => (a, b) => { const [x, y, z] = bottleRaw(a, b); return [C[0] + s * (x - 0.15), C[1] + s * z, C[2] + s * (y - 2.1)]; };
  /** Cellular (u, v) ∈ ℝ² → bottle parameters: v ↦ a = πv/4 (across the throat seam), u ↦ b = π/2 + πu/2. */
  const cellAB = (u, v) => [PI * v / 4, PI / 2 + PI * u / 2];
  const kbCell = (C, s, u, v) => { const [a, b] = cellAB(u, v); return kbAt(C, s)(a, b); };
  /** The torus T₁₆ standing up (axis along stage y): v ↦ the ring angle, u ↦ the tube angle. */
  const TOR = { R: 0.64, r: 0.27 };
  const torusAt = (C) => (al, be) => [C[0] + (TOR.R + TOR.r * Math.cos(be)) * Math.cos(al), C[1] + TOR.r * Math.sin(be), C[2] + (TOR.R + TOR.r * Math.cos(be)) * Math.sin(al)];
  const torusCell = (C, u, v) => torusAt(C)(PI * v / 2, PI / 2 + PI * u / 2);
  const faceOfAB = (a, b, span) => { const v = Math.min(3, Math.max(0, Math.floor(4 * a / span + 1e-9))), u = ((Math.floor((b - PI / 2) / (PI / 2) + 1e-9) % 4) + 4) % 4; return u + 4 * v; };

  /* ---------- geometry of the five scenes (world units) ---------- */
  // trilogy: the staircase X₂ → S_oct → K₁₆
  const TRI = { c1: [-2.3, 0, -0.25], c2: [0, 0, 0.05], c3: [2.3, 0, 0.4], arm: 0.62, R: 0.74, s3: 0.4 };
  const triZ = { p1: TRI.c1[2] - TRI.arm - 0.13, p2: TRI.c2[2] - TRI.R - 0.12, p3: TRI.c3[2] - 2.1 * TRI.s3 - 0.1 };
  const triAnchor = (lam) => { const t = clamp(lam, 0, 1); return [-2.85 + 5.7 * t, -0.86, (t < 0.5 ? triZ.p1 + (triZ.p2 - triZ.p1) * 2 * t : triZ.p2 + (triZ.p3 - triZ.p2) * (2 * t - 1)) + 0.1]; };
  // klein: the bottle (or torus) on the left, the tilted 4 × 4 board on the right
  const KL = { kc: [-1.3, 0, 0.12], ks: 0.43, bc: [1.15, 0.05, -0.3], cs: 0.4, tilt: 0.42 };
  const BAX = [1, 0, 0], BAY = [0, Math.cos(KL.tilt), Math.sin(KL.tilt)], BAZ = [0, -Math.sin(KL.tilt), Math.cos(KL.tilt)];
  const bp = (x, y, z) => [KL.bc[0] + x * BAX[0] + y * BAY[0] + z * BAZ[0], KL.bc[1] + x * BAX[1] + y * BAY[1] + z * BAZ[1], KL.bc[2] + x * BAX[2] + y * BAY[2] + z * BAZ[2]];
  const faceXY = (u, v) => [(u + 0.5 - 2) * KL.cs, (v + 0.5 - 2) * KL.cs];
  function klAnchor(lam) {
    const t = 15 * clamp(lam, 0, 1), k = Math.min(14, Math.floor(t)), w = t - k;
    const a = faceXY(k % 4, k >> 2), b = faceXY((k + 1) % 4, (k + 1) >> 2);
    return bp(a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, 0.34);
  }
  // monodromy: one larger bottle and the probe walk
  const MO = { c: [0, 0, 0.05], s: 0.56 };
  function moPoint(lam) { const p = probeNow(lam); return kbCell(MO.c, MO.s, p.u, p.vc); }
  // vierbein: three 4 × 4 slabs
  const VB = { a: [-2.05, 0, 0], b: [0, 0, 0], c: [2.05, 0, 0], pitch: 0.36, h: 0.13 };
  const focusC = () => (S.focus === 'clifford' ? VB.b : S.focus === 'spin10' ? VB.c : VB.a);
  const vbAnchor = (lam) => { const c = focusC(), t = clamp(lam, 0, 1); return [c[0] - 0.72 + 1.44 * t, -0.98, 0.04]; };
  // triple: 64 blocks of 64 states
  const TK = { pitch: 0.5, half: 0.15 };
  const blockC = (p) => p.map((k) => (k - 1.5) * TK.pitch);
  const BL_IN = [], BL_OUT = [];
  for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const p = [x, y, z], key = p.join(',');
    if (key === '1,1,1') continue;
    if (p.every((k) => k <= 1)) BL_IN.push(p);
    if (p.every((k) => k === 1 || k === 2)) BL_OUT.push(p);
  }
  const CORE_B = [1, 1, 1];
  const tkAnchor = (lam) => { const t = clamp(lam, 0, 1), a = blockC([0, 1, 1]), c = blockC(CORE_B), b = blockC([2, 1, 1]); return v3.add(t < 0.5 ? v3.lerp(a, c, 2 * t) : v3.lerp(c, b, 2 * t - 1), [0, -0.3, 0.3]); };

  const FIT = {
    trilogy: () => boxFit(-3.05, 3.15, -0.8, 0.8, triZ.p1 - 0.08, TRI.c3[2] + 2.12 * TRI.s3 + 0.05),
    klein: () => { const out = boxFit(-2.1, -0.5, -0.45, 0.45, KL.kc[2] - 2.1 * KL.ks, KL.kc[2] + 2.12 * KL.ks); for (const x of [-0.85, 0.85]) for (const y of [-0.85, 0.85]) for (const z of [-0.08, 0.7]) out.push(bp(x, y, z)); return out; },
    monodromy: () => boxFit(MO.c[0] - 1.75 * MO.s, MO.c[0] + 1.75 * MO.s, -0.8 * MO.s - 0.1, 0.8 * MO.s + 0.1, MO.c[2] - 2.1 * MO.s - 0.18, MO.c[2] + 2.12 * MO.s),
    vierbein: () => boxFit(-2.95, 2.95, -1.02, 0.86, -0.1, 0.92),
    triple: () => boxFit(-0.96, 0.96, -0.96, 0.96, -0.96, 0.96)
  };
  const fitKey = () => `${S.scene}|${S.scene === 'klein' ? S.twist : ''}`;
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
    const anchor = S.scene === 'trilogy' ? drawTrilogy(Mx, at) : S.scene === 'klein' ? drawKlein(Mx, at) : S.scene === 'monodromy' ? drawMonodromy(Mx, at) : S.scene === 'vierbein' ? drawVierbein(Mx, at) : drawTriple(Mx, at);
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

  /* -- scene 1: the three tiers -- */
  function drawTrilogy(Mx, at) {
    const lam = clamp(S.lam, 0, 1), geo = S.lens === 'geometry';
    const e1 = smooth(3 * lam), e2 = smooth(3 * lam - 1), e3 = smooth(3 * lam - 2), live2 = lam >= 1 / 3, live3 = lam >= 2 / 3;
    const g = roleMeshes(), { c1, c2, c3, arm, R, s3 } = TRI;
    // plinths
    pushBox3(g.dm, [c1[0], 0, triZ.p1 - 0.05], 0.78, 0.62, 0.05);
    pushBox3(g.dm, [c2[0], 0, triZ.p2 - 0.05], 0.98, 0.78, 0.05);
    pushBox3(g.dm, [c3[0], 0, triZ.p3 - 0.05], 0.86, 0.6, 0.05);
    // tier 1: the open star, its six exposed poles and the centre
    const L1 = arm * (0.32 + 0.68 * e1);
    for (let a = 0; a < 3; a++) for (const s of [1, -1]) {
      const d = [0, 0, 0]; d[a] = s;
      pushRod(g.cy, c1, v3.add(c1, v3.scale(d, L1)), 0.05);
      pushBox(g.mg, v3.add(c1, v3.scale(d, L1 + 0.05)), 0.085);
    }
    pushBox(g.ik, c1, 0.08);
    // tier 2: core and shell of the lattice {−3, −1, 1, 3}³ scaled by R/3
    const L4 = [-3, -1, 1, 3], sc2 = R / 3;
    for (const x of L4) for (const y of L4) for (const z of L4) {
      const r = x * x + y * y + z * z, p = v3.add(c2, [x * sc2, y * sc2, z * sc2]);
      if (r < 9) pushBox(live2 ? g.cy : g.dm, p, 0.07); else pushBox(live2 ? g.mg : g.dm, p, 0.045);
    }
    polyGroups('tri', g, P.ink);
    backBowl('tri-bowl', c2, R, { color: P.dim, grid: { every: [6, 4], color: P.ink, alpha: 0.2 } });
    sc.glass('tri-glass', c2, R * 1.005, { color: P.ink, alpha: 0.05, rim: 0.3 });
    const arc = live2 ? Math.max(0.04, e2) : 1;
    for (const n of [EX, EY, EZ]) {
      const e1v = n === EZ ? EX : EZ, e2v = v3.cross(n, e1v), N = Math.max(4, Math.round(72 * arc));
      const pts = Array.from({ length: N + 1 }, (_, k) => { const t = TAU * arc * k / N; return v3.add(c2, v3.add(v3.scale(e1v, R * 1.01 * Math.cos(t)), v3.scale(e2v, R * 1.01 * Math.sin(t)))); });
      sc.tube(`tri-gc-${n.join('')}`, pts, { r: 0.016, color: live2 ? P.cyan : P.dim, glow: 0.3 });
    }
    // tier 3: the bottle grows along its length
    const span = PI * (0.3 + 0.7 * e3);
    sc.surface('tri-bottle', kbAt(c3, s3), { u: [0, span], v: [0, TAU], nu: 64, nv: 32, value: (a) => a / PI, colors: live3 ? [P.cyan, P.violet, P.magenta] : [P.dim, P.dim], range: [0, 1], grid: { every: [8, 8], color: P.ink, alpha: 0.28 } });
    // the view down z on plinth 1: one point and two lines
    const zt = triZ.p1 + 0.004;
    sc.line([[c1[0] - 0.6, 0, zt], [c1[0] + 0.6, 0, zt]], { color: P.cyan, width: 1.6, alpha: 0.9 });
    sc.line([[c1[0], -0.5, zt], [c1[0], 0.5, zt]], { color: P.cyan, width: 1.6, alpha: 0.9 });
    sc.bead([c1[0], 0, zt + 0.02], { color: P.ink, r: 4, key: 'x2-point' });
    const T = Mx.tri, focus = S.tier;
    const big = (k) => (focus === k ? 10 : 7);
    at(v3.add(c1, [0, 0, arm + 0.12]), geo ? L('二进制：一点两线的场截面', 'binary: the one-point, two-line field') : `X₂ · χ = ${T.x2.chi} · ∂₁ ≠ 0 ×${T.x2.nonzeroBoundaries}`, 'raw c-cy backed small', big('x2'), [-0.3, -1]);
    at(v3.add(c2, [0, 0, R + 0.08]), geo ? L('四进制：双侧球，8 | 56 被球壁隔开', 'quaternary: a two-sided sphere, 8 | 56 split by its wall') : `${SOCT} · χ = ${T.soct.chi} · ${L('定向', 'orient.')} ${T.soct.zeroBoundary}`, 'raw c-cy backed small', big('soct'), [0, -1]);
    at(kbCell(c3, s3, 0, 2), geo ? L('十六进制：单侧穿喉，自交瓶壁仍分内外', 'hexadecimal: one-sided; its wall still divides in/out') : `${K16} · χ = ${T.k16.chi} · ${L('定向', 'orient.')} ${T.k16.orientations}`, 'raw c-mg backed small', big('k16'), [0.3, -1]);
    if (focus === 'x2') at([c1[0] + 0.6, 0, zt], L('沿 z 看：1 点 + 2 线 = 3', 'down z: 1 point + 2 lines = 3'), 'raw c-ik backed small', 6, [1, 0.6]);
    if (focus === 'soct') at(v3.add(c2, [R, -R * 0.3, -R * 0.55]), L(`球外 ${T.soct.lattice.outside} 格`, `${T.soct.lattice.outside} cells outside`), 'raw c-mg backed small', 6, [1, 0.6]);
    if (focus === 'soct') at(v3.add(c2, [-R / 3, -R / 3, -R / 3]), L(`球内 ${T.soct.lattice.inside} 格`, `${T.soct.lattice.inside} cells inside`), 'raw c-cy backed small', 6, [-1, 0.6]);
    if (focus === 'k16') at(kbCell(c3, s3, 0, 0), L('喉缝 v = 4 ~ 0', 'throat seam v = 4 ~ 0'), 'raw c-vi backed small', 6, [1, 0.6]);
    return triAnchor(lam);
  }

  /* -- scene 2: orientation obstruction on K₁₆ (against T₁₆) -- */
  function drawKlein(Mx, at) {
    const lam = clamp(S.lam, 0, 1), geo = S.lens === 'geometry', klein = S.twist === 'klein', N = Mx.kNow, cs = KL.cs;
    const g = roleMeshes();
    // the board: a base plate, 16 face tiles and the edge bars ∝ |coefficient|
    pushOBB(g.dm, bp(0, 0, -0.04), BAX, BAY, BAZ, 2 * cs + 0.08, 2 * cs + 0.08, 0.04);
    for (let i = 0; i < 16; i++) {
      const u = i % 4, v = i >> 2, [x, y] = faceXY(u, v), e = N.eps[i], h = e ? 0.05 : 0.025;
      pushOBB(e > 0 ? g.cy : e < 0 ? g.mg : g.dm, bp(x, y, h), BAX, BAY, BAZ, cs / 2 - 0.025, cs / 2 - 0.025, h);
    }
    const bar = (x, y, along, k) => {
      if (!k) return;
      const hz = Math.abs(k) === 2 ? 0.1 : 0.04, role = Math.abs(k) === 2 ? g.mg : g.ik;
      pushOBB(role, bp(x, y, 0.1 + hz), BAX, BAY, BAZ, along === 'x' ? cs / 2 - 0.04 : 0.022, along === 'x' ? 0.022 : cs / 2 - 0.04, hz);
    };
    for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) {
      bar((u + 0.5 - 2) * cs, (v - 2) * cs, 'x', N.coef[u + 4 * v]);
      bar((u - 2) * cs, (v + 0.5 - 2) * cs, 'y', N.coef[16 + u + 4 * v]);
    }
    // the glued top row edge H_{u,4} (drawn again at the top of the board)
    for (let u = 0; u < 4; u++) { const e = klein ? (3 - u + 4) % 4 : u; bar((u + 0.5 - 2) * cs, 2 * cs, 'x', klein ? -N.coef[e] : N.coef[e]); }
    polyGroups('kl', g, P.ink);
    // the gluing of the top edge onto the bottom edge: crossed under the throat flip, parallel without twist
    for (let u = 0; u < 4; u++) {
      const t = klein ? (3 - u + 4) % 4 : u, x0 = (u + 0.5 - 2) * cs, x1 = (t + 0.5 - 2) * cs, pts = [];
      for (let k = 0; k <= 32; k++) { const s = k / 32, y = 2 * cs - 4 * cs * s, z = 0.12 + 0.62 * Math.sin(PI * s); pts.push(bp(x0 + (x1 - x0) * smooth(s), y, z)); }
      sc.line(pts, { color: P.violet, width: 1.5, alpha: 0.85, dash: klein ? undefined : [5, 4] });
    }
    // the surface itself, faces coloured by their sign
    const val = (e) => (e > 0 ? 1 : e < 0 ? 0 : 0.5);
    if (klein) {
      sc.surface('kl-bottle', kbAt(KL.kc, KL.ks), { u: [0, PI], v: [0, TAU], nu: 64, nv: 48, value: (a, b) => val(N.eps[faceOfAB(a, b, PI)]), colors: [P.magenta, P.dim, P.cyan], range: [0, 1], grid: { every: [16, 12], color: P.ink, alpha: 0.4 } });
      sc.tube('kl-seam', Array.from({ length: 49 }, (_, k) => kbAt(KL.kc, KL.ks)(0, TAU * k / 48)), { r: 0.014, color: P.violet, glow: 0.4 });
    } else {
      sc.surface('kl-torus', torusAt(KL.kc), { u: [0, TAU], v: [0, TAU], nu: 64, nv: 32, value: (al, be) => val(N.eps[faceOfAB(al, be, TAU)]), colors: [P.magenta, P.dim, P.cyan], range: [0, 1], grid: { every: [16, 8], color: P.ink, alpha: 0.4 } });
      sc.tube('kl-seam', Array.from({ length: 49 }, (_, k) => torusAt(KL.kc)(0, TAU * k / 48)), { r: 0.014, color: P.violet, glow: 0.4 });
    }
    const T = Mx.kl, G = klein ? T.klein : T.torus;
    at(klein ? kbCell(KL.kc, KL.ks, 0, 2) : torusCell(KL.kc, 0, 1), klein ? (geo ? L('克莱因瓶：单侧', 'Klein bottle: one-sided') : `${K16} · (u, 4) ~ (−u, 0)`) : (geo ? L('圆环：双侧', 'torus: two-sided') : `${T16} · (u, 4) ~ (u, 0)`), 'raw c-ik backed small', 8, [-0.6, -1]);
    at(bp(0, -2 * cs, 0.3), N.n === 16 ? (klein ? `−2ε₀₀ = ${mn(-2 * S.sign)} ×4 · ${L('模 2 为 0', '≡ 0 mod 2')}` : L('缝上相消：∂ = 0', 'the seam cancels: ∂ = 0')) : L(`已赋号 ${N.n}/16`, `${N.n}/16 faces signed`), klein && N.n === 16 ? 'raw c-mg backed small' : 'raw c-ik backed small', 10, [0.3, 1]);
    at(bp(2 * cs, 2 * cs, 0.5), geo ? L(klein ? '穿喉翻转粘合' : '未扭转粘合', klein ? 'glued through the throat flip' : 'glued without twist') : L(`ℤ 定向数 ${G.zeroBoundary}（穷举 65,536）`, `ℤ-orientations ${G.zeroBoundary} (65,536 enumerated)`), 'raw c-vi backed small', 9, [1, -0.6]);
    return klAnchor(lam);
  }

  /* -- scene 3: the 360° / 720° monodromy -- */
  function drawMonodromy(Mx, at) {
    const lam = clamp(S.lam, 0, 1), geo = S.lens === 'geometry', p = probeNow(lam), C = MO.c, s = MO.s;
    const g = roleMeshes();
    pushBox3(g.dm, [C[0], 0, C[2] - 2.1 * s - 0.16], 1.0, 0.52, 0.05);
    for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) pushBox(u % 2 ? g.mg : g.cy, kbCell(C, s, u, v), 0.07);
    polyGroups('mo', g, P.ink);
    sc.surface('mo-bottle', kbAt(C, s), { u: [0, PI], v: [0, TAU], nu: 72, nv: 36, color: P.dim, grid: { every: [18, 9], color: P.ink, alpha: 0.32 } });
    sc.tube('mo-seam', Array.from({ length: 49 }, (_, k) => kbAt(C, s)(0, TAU * k / 48)), { r: 0.012, color: P.violet, glow: 0.4 });
    // the four swapping pairs (1, v) ↔ (3, v)
    for (let v = 0; v < 4; v++) sc.line([kbCell(C, s, 1, v), kbCell(C, s, 3, v)], { color: P.magenta, width: 1.1, dash: [4, 3], alpha: 0.6 });
    // the probe and its trail
    const n = Math.max(2, Math.round(160 * lam)), trail = Array.from({ length: n + 1 }, (_, k) => moPoint(lam * k / n));
    if (lam > 0.004) sc.tube('mo-trail', trail, { r: 0.016, color: P.violet, glow: 0.5 });
    const start = kbCell(C, s, p.u0, 0), cur = moPoint(lam);
    sc.ring(start, { color: P.ink, r: 9, key: 'start' });
    sc.bead(cur, { color: P.violet, r: 6, key: 'probe' });
    const fermion = p.u0 % 2 === 1, flipU = MATH.M4(p.u0);
    at(start, `(${p.u0}, 0) · ${fermion ? L('费米', 'fermion') : L('玻色', 'boson')}`, fermion ? 'raw c-mg backed small' : 'raw c-cy backed small', 9, [-1, 0.5]);
    if (lam >= 0.5) at(kbCell(C, s, flipU, 0), fermion ? L(`360° 后在 (${flipU}, 0)：翻面`, `after 360° at (${flipU}, 0): flipped`) : L('360° 即回到自身', 'back after 360°'), 'raw c-vi backed small', 10, [1, -0.5]);
    at(kbCell(C, s, 0, 2), geo ? L('8 格 360° 玻色脊 {0, 2} × ℤ₄', '8-cell 360° bosonic spine {0, 2} × ℤ₄') : `M(u, v) = (−u mod 4, v) · ${L('不动', 'fixed')} 8`, 'raw c-cy backed small', 7, [-0.4, -1]);
    at(kbCell(C, s, 1, 2), geo ? L('8 格 720° 费米壁 {1, 3} × ℤ₄', '8-cell 720° fermionic wall {1, 3} × ℤ₄') : L('周期 2：8 = 4 对', 'period 2: 8 = 4 pairs'), 'raw c-mg backed small', 7, [0.4, -1]);
    at(cur, `${p.deg}°`, 'raw c-vi backed small', 8, [0.6, 1], true);
    return moPoint(lam);
  }

  /* -- scene 4: 10 + 6, 8 + 8 and 8 + 8 -- */
  function drawVierbein(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), geo = S.lens === 'geometry', V = Mx.vc, pitch = VB.pitch, h = VB.h;
    const g = roleMeshes();
    for (const c of [VB.a, VB.b, VB.c]) pushBox3(g.dm, [c[0], c[1], -0.05], 0.82, 0.82, 0.05);
    // the coframe entries e_μ^a: 10 (i ≤ j) stay, 6 (i > j) lift away as the kernel so(1, 3)
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const x = VB.a[0] + (j - 1.5) * pitch, y = VB.a[1] + (1.5 - i) * pitch;
      if (i <= j) pushBox3(g.cy, [x, y, 0.07], h, h, 0.07); else pushBox3(g.vi, [x, y, 0.07 + 0.6 * e], h, h, 0.07);
    }
    // Cl(1, 3): five grade columns 1, 4, 6, 4, 1; the odd grades rise to a second layer
    const counts = [1, 4, 6, 4, 1], seen = [0, 0, 0, 0, 0];
    MATH.CL_GRADE.forEach((gr) => {
      const k = seen[gr]++, x = VB.b[0] + (gr - 2) * 0.34, y = VB.b[1] + (k - (counts[gr] - 1) / 2) * 0.27, odd = gr % 2 === 1;
      pushBox3(odd ? g.mg : g.cy, [x, y, 0.07 + (odd ? 0.55 * e : 0)], 0.12, 0.11, 0.07);
    });
    // Pati–Salam: colour × weak × side; λ raises each state to its charge Q
    V.patiSalam.rows.forEach((r) => {
      const x = VB.c[0] + (r.c - 1.5) * pitch, y = VB.c[1] + ((r.side === 'L' ? r.i : 2 + r.i) - 1.5) * pitch, top = 0.06 + e * (r.qv + 1) * 0.42;
      pushBox3(r.side === 'L' ? g.cy : g.mg, [x, y, top / 2], h, h, top / 2);
    });
    polyGroups('vb', g, P.ink);
    const f = S.focus, pri = (k) => (f === k ? 10 : 6);
    at([VB.a[0], VB.a[1] + 0.8, 0.2 + 0.6 * e], geo ? L('四足标架：度规 10 + 规范 6', 'vierbein: metric 10 + gauge 6') : `Dπ_e · rank ${V.vierbein.rank} + ${L('核', 'ker')} ${V.vierbein.nullity}`, 'raw c-cy backed small', pri('vierbein'), [-0.3, -1]);
    at([VB.b[0], VB.b[1] + 0.8, 0.2 + 0.55 * e], geo ? L('克利福德：偶 8 + 奇 8', 'Clifford: 8 even + 8 odd') : `Cl(1, 3) · 1 + 4 + 6 + 4 + 1`, 'raw c-cy backed small', pri('clifford'), [0, -1]);
    at([VB.c[0], VB.c[1] + 0.8, 0.2 + 0.7 * e], geo ? L('一代费米子：左 8 + 右 8', 'one generation: 8 left + 8 right') : `PS → so(10) · 16/16 ${L('五荷相同', 'charges agree')}`, 'raw c-mg backed small', pri('spin10'), [0.3, -1]);
    if (f === 'vierbein') at([VB.a[0] - 0.55, VB.a[1] - 0.55, 0.14 + 0.6 * e], `so(1, 3) · ${V.vierbein.lorentzDim}`, 'raw c-vi backed small', 8, [-1, 0.4]);
    if (f === 'clifford') at([VB.b[0] - 0.34, VB.b[1], 0.14 + 0.55 * e], L('奇：γ^μ, γ^μγ⁵', 'odd: γ^μ, γ^μγ⁵'), 'raw c-mg backed small', 8, [-1, 0.2]);
    if (f === 'spin10') at([VB.c[0] - 0.55, VB.c[1] - 0.6, 0.06 + e * 0.7], e > 0.5 ? L('高度 = 电荷 Q', 'height = charge Q') : L('左 8：T₃L ≠ 0', 'left 8: T₃L ≠ 0'), 'raw c-cy backed small', 8, [-1, 0.6]);
    return vbAnchor(lam);
  }

  /* -- scene 5: 4096 = 64 + 448 + 448 + 3136 -- */
  function drawTriple(Mx, at) {
    const lam = clamp(S.lam, 0, 1), geo = S.lens === 'geometry', mode = S.tmode, ein = smooth(2 * lam), eout = smooth(2 * lam - 1);
    const g = roleMeshes(), hx = mode === 'hex';
    const SUB = [0, 1, 2, 3].map((k) => (k - 1.5) * 0.075);
    for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const p = [x, y, z], key = p.join(','), c = blockC(p), spine = p.every((k) => k === 1 || k === 2), core = p.every((k) => k <= 1);
      if (hx && (key === '1,1,1' || key === '3,3,3')) {
        // the block as its 64 states (one hex digit per axis, local index within the class)
        const cls = key === '1,1,1' ? 1 : 3, digits = MATH.CLASS_DIGITS[cls];
        for (const dz of digits) for (const dy of digits) for (const dx of digits) {
          const s = dx | (dy << 4) | (dz << 8), q = v3.add(c, [SUB[digits.indexOf(dx)], SUB[digits.indexOf(dy)], SUB[digits.indexOf(dz)]]);
          if (s === 0xAAA) pushBox(g.vi, q, 0.042);
          else if (s === 0x555 || s === MATH.mFlip(0x555)) pushBox(g.mg, q, 0.042);
          else pushBox(cls === 1 ? g.cy : g.dm, q, 0.026);
        }
        continue;
      }
      let role;
      if (mode === 'spine') role = spine ? g.cy : g.mg;
      else role = key === '1,1,1' ? g.vi : spine ? g.mg : core ? g.cy : g.dm;
      pushBox(role, c, TK.half);
    }
    polyGroups('tk', g, P.ink);
    const cc = blockC(CORE_B);
    sc.circle(cc, [0, 0, 1], 0.3, { color: P.violet, width: 1.8, alpha: 0.95 });
    // the 7 + 7 channels through the core block, and the beads carried along them
    BL_IN.forEach((p, k) => { const a = blockC(p); sc.line([a, cc], { color: P.cyan, width: 1.1, dash: [3, 3], alpha: 0.55 }); if (lam < 0.5 || ein < 1) sc.bead(v3.lerp(a, cc, ein), { color: P.cyan, r: 3.6, key: `in${k}` }); });
    BL_OUT.forEach((p, k) => { const b = blockC(p); sc.line([cc, b], { color: P.magenta, width: 1.1, dash: [3, 3], alpha: 0.55 }); if (lam >= 0.5) sc.bead(v3.lerp(cc, b, eout), { color: P.magenta, r: 3.6, key: `out${k}` }); });
    const H = Mx.tk.hex;
    if (hx) {
      const sub = (s, blk) => { const ds = [0, 1, 2].map((k) => MATH.digit(s, k)), cls = MATH.CLASS_OF(ds[0]), digits = MATH.CLASS_DIGITS[cls]; return v3.add(blockC(blk), ds.map((d) => SUB[digits.indexOf(d)])); };
      const a = sub(0x555, [3, 3, 3]), b = sub(MATH.mFlip(0x555), [3, 3, 3]);
      sc.arrow(a, b, { color: P.violet, width: 1.6, headSize: 8 });
      at(sub(0xAAA, CORE_B), `${H.aaaHex} = ${H.aaa} = ${H.aaaFactor[0]} × 65`, 'raw c-vi backed small', 10, [-0.6, -1]);
      at(a, `${H.f555Hex} = ${H.f555} = ${H.f555Factor[0]} × 65`, 'raw c-mg backed small', 9, [1, 0.4]);
      at(b, `M⊗³ → ${H.f555ImageHex} = ${H.f555Image}`, 'raw c-mg backed small', 8, [1, -0.4]);
    } else {
      at(cc, geo ? L('克莱因喉：经典核', 'the Klein throat: the classical core') : L('64 · 不动且 v 偶', '64 · fixed, v even'), 'raw c-vi backed small', 10, [-0.8, -1]);
      if (mode === 'spine') {
        at(blockC([2, 2, 2]), L('512 = 8³ 不动脊', '512 = 8³ fixed spine'), 'raw c-cy backed small', 8, [0.6, -1]);
        at(blockC([3, 0, 0]), L('3584 翻转扇区', '3584 flipping sector'), 'raw c-mg backed small', 7, [1, 0.6]);
      } else {
        at(blockC([0, 0, 0]), geo ? L('56 → 8 去相干内流 448', '56 → 8 decoherence inflow 448') : L('内流 448 = 7 × 64', 'inflow 448 = 7 × 64'), 'raw c-cy backed small', 8, [-1, 0.6]);
        at(blockC([2, 2, 2]), geo ? L('8 → 56 设 X 外翻 448', '8 → 56 posit-X outflow 448') : L('外流 448 = 7 × 64', 'outflow 448 = 7 × 64'), 'raw c-mg backed small', 8, [0.6, -1]);
        at(blockC([3, 3, 0]), L('体 3136 = 49 × 64', 'bulk 3136 = 49 × 64'), 'raw c-dm backed small', 5, [1, 0.4]);
      }
    }
    return tkAnchor(lam);
  }

  /* ---------- the handle (λ) ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'trilogy' ? triAnchor(lam) : S.scene === 'klein' ? klAnchor(lam) : S.scene === 'monodromy' ? moPoint(lam) : S.scene === 'vierbein' ? vbAnchor(lam) : tkAnchor(lam));
  function placeHandle(q) {
    const show = !!q && !TRV.still;
    handle.hidden = !show;
    if (!show) return;
    handle.style.left = `${q[0].toFixed(1)}px`; handle.style.top = `${q[1].toFixed(1)}px`;
  }
  function pointerXY(ev) { const b = stageEl.getBoundingClientRect(); return [ev.clientX - b.left - stageEl.clientLeft, ev.clientY - b.top - stageEl.clientTop]; }
  function valueAtPoint(x, y) {
    const current = S.lam, steps = 200;
    const distances = Array.from({ length: steps + 1 }, (_, k) => {
      const anchor = anchorAt(k / steps);
      if (!anchor) return Infinity;
      const [qx, qy] = sc.p(anchor);
      return Math.hypot(qx - x, qy - y);
    });
    const nearest = Math.min(...distances);
    if (!Number.isFinite(nearest)) return current;

    // Coincident projections can differ by floating-point noise.
    let best = current, bestDelta = Infinity;
    for (let k = 0; k <= steps; k++) {
      if (distances[k] > nearest + 1e-9) continue;
      const lambda = k / steps;
      const delta = Math.abs(lambda - current);
      if (delta < bestDelta) {
        best = lambda;
        bestDelta = delta;
      }
    }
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
    dragging = { pointer: ev.pointerId, startX: px, startY: py, moved: false, offsetX: qa[0] - px, offsetY: qa[1] - py };
    handle.classList.add('dragging');
    try { handle.setPointerCapture(ev.pointerId); } catch (e) { /* synthetic events carry no capture */ }
  });
  handle.addEventListener('pointermove', (ev) => {
    if (!dragging || ev.pointerId !== dragging.pointer) return;
    ev.preventDefault();
    const [px, py] = pointerXY(ev);
    // Suppress pickup jitter only until movement starts. A later lap can cross the pickup point.
    if (!dragging.moved) {
      if (Math.hypot(px - dragging.startX, py - dragging.startY) < 0.5) return;
      dragging.moved = true;
    }
    clock.set(Math.round(valueAtPoint(px + dragging.offsetX, py + dragging.offsetY) * 200) / 200);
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
    trilogy: (geo) => [['cy', geo ? L('场线 · 球内核 · 留在里面的', 'field lines · inner core · what stays in') : L('边 · 球内 8 格 · 大圆', 'edges · 8 inner cells · great circles')], ['mg', geo ? L('裸露端点 · 球外 56 格', 'exposed poles · 56 outer cells') : L('∂₁ ≠ 0 的端点 · 球外 56 格', 'poles with ∂₁ ≠ 0 · 56 outer cells')], ['vi', L('瓶身中段', 'bottle midsection')], ['dm', L('未展开 · 底座', 'not yet built · plinths')]],
    klein: () => [['cy', 'ε = +1'], ['mg', L('ε = −1 · |系数| = 2 的缝边', 'ε = −1 · seam edges with |coef.| = 2')], ['ik', L('|系数| = 1 的边', 'edges with |coef.| = 1')], ['vi', L('喉缝粘合', 'seam gluing')], ['dm', L('未赋号', 'unsigned')]],
    monodromy: (geo) => [['cy', geo ? L('玻色脊 u ∈ {0, 2}', 'bosonic spine u ∈ {0, 2}') : L('不动顶点 u ∈ {0, 2}', 'fixed vertices u ∈ {0, 2}')], ['mg', geo ? L('费米壁 u ∈ {1, 3}', 'fermionic wall u ∈ {1, 3}') : L('周期 2 顶点 u ∈ {1, 3}', 'period-2 vertices u ∈ {1, 3}')], ['vi', L('探针与喉缝', 'probe and seam')], ['dm', L('瓶身', 'bottle')]],
    vierbein: () => [['cy', L('像 10 · 偶 8 · 左手 8', 'image 10 · even 8 · left 8')], ['vi', L('核 so(1, 3) 6', 'kernel so(1, 3) 6')], ['mg', L('奇 8 · 右手 8', 'odd 8 · right 8')]],
    triple: () => (S.tmode === 'spine' ? [['cy', L('M⊗³ 不动 512', 'M⊗³-fixed 512')], ['mg', L('翻转 3584', 'flipping 3584')], ['vi', L('喉环', 'throat ring')]]
      : [['vi', L('经典核 64', 'classical core 64')], ['cy', L('内流 448', 'inflow 448')], ['mg', L('外流 448', 'outflow 448')], ['dm', L('体 3136', 'bulk 3136')]])
  };
  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fix(v, 3) : two;
  };
  const lamText = (lam) => (lam <= 0 ? '0' : lam >= 1 ? '1' : fmtProg(lam));
  const lamNote = (lam) => (lam >= 1 ? '' : L(` · λ = ${lamText(lam)}（MODEL 过渡画面）`, ` · λ = ${lamText(lam)} (MODEL transition)`));
  const HUD_TAG = {
    trilogy: ['§38.34.1 · 手工推导与 NUM', '§38.34.1 · derivation and NUM'], klein: ['§38.34.1 · NUM（穷举 2¹⁶）', '§38.34.1 · NUM (2¹⁶ enumerated)'],
    monodromy: ['§38.34.2 · NUM', '§38.34.2 · NUM'], vierbein: ['§38.34.2 · LEAN ✓ 锚点与 NUM', '§38.34.2 · LEAN ✓ anchors and NUM'], triple: ['§38.34.3 · NUM', '§38.34.3 · NUM']
  };
  function hudText(Mx) {
    const geo = S.lens === 'geometry', lam = clamp(S.lam, 0, 1);
    let big, sub2;
    if (S.scene === 'trilogy') {
      const T = Mx.tri;
      big = `χ: ${T.x2.chi} → ${T.soct.chi} → ${T.k16.chi} · ${L('ℤ 定向', 'ℤ-orient.')}: ∂ ≠ 0 → ${T.soct.zeroBoundary} → ${T.k16.orientations}`;
      sub2 = geo ? L('二进制开十字（相对论场）→ 四进制双侧球（量子球，8 | 56 海森堡切口）→ 十六进制单侧克莱因瓶（量子引力）', 'binary open cross (relativistic field) → quaternary two-sided sphere (quantum, the 8 | 56 Heisenberg cut) → hexadecimal one-sided Klein bottle (quantum gravity)')
        : L(`X₂ (7, 6, 0) → ${SOCT} (6, 12, 8) → ${K16} (16, 32, 16) · ${SOCT} 的 256 种面符号里 ${T.soct.zeroBoundary} 种闭合`, `X₂ (7, 6, 0) → ${SOCT} (6, 12, 8) → ${K16} (16, 32, 16) · ${T.soct.zeroBoundary} of the 256 face signs on ${SOCT} close`);
    } else if (S.scene === 'klein') {
      const N = Mx.kNow, klein = S.twist === 'klein', G = klein ? Mx.kl.klein : Mx.kl.torus;
      big = klein ? `∂₂(ε₀₀ Σ f) = −2ε₀₀ Σ e${IX('', 'H')}<span class="ix">u,0</span> ≠ 0 · ${L('定向数 0', 'orientations 0')}` : `∂₂(ε₀₀ Σ f) = 0 · ${L('定向数 2', 'orientations 2')}`;
      sub2 = geo ? (klein ? L('穿喉翻转让每条缝边的两侧同向叠加：没有全局一致的正反两面', 'the throat flip makes both sides of every seam edge add up: no consistent front and back') : L('未扭转：缝上两侧相消，留下双侧的里和外', 'no twist: the two sides cancel on the seam, leaving a two-sided inside and outside'))
        : L(`2¹⁶ = 65,536 种符号赋值中 ∂ = 0 的有 ${G.zeroBoundary} 种；全部 ${G.mod2Closed} 种在模 2 下闭合 · 当前 ${N.n}/16 面，非零边 ${N.nonzero}`, `${G.zeroBoundary} of the 2¹⁶ = 65,536 sign assignments have ∂ = 0; all ${G.mod2Closed} close mod 2 · now ${N.n}/16 faces, ${N.nonzero} nonzero edges`);
      sub2 += lamNote(lam);
    } else if (S.scene === 'monodromy') {
      const p = Mx.probe, M = Mx.mo;
      big = `M₃₆₀(u, v) = ((4 − u) mod 4, v) · ${M.fixed} + ${M.period2} = 16 · M² = id`;
      sub2 = geo ? L(`探针从 (${p.u0}, 0) 出发：${p.u0 % 2 ? '360° 后翻到另一面，720° 才回来' : '360° 就回到自身'}`, `the probe starts at (${p.u0}, 0): ${p.u0 % 2 ? 'after 360° it is on the flipped side and returns only after 720°' : 'it returns after 360°'}`)
        : `${p.deg}° · u = ${p.vertex[0]} · i<span class="ix">u</span> → i<span class="ix">−u</span> · ${L('相位比', 'phase ratio')} ${p.lap === 1 && lam < 1 ? mn(M.walks[p.u0].phase360) : '1'}`;
    } else if (S.scene === 'vierbein') {
      const V = Mx.vc;
      big = `${V.vierbein.rank} + ${V.vierbein.nullity} = ${V.clifford.even} + ${V.clifford.odd} = ${V.patiSalam.left} + ${V.patiSalam.right} = 16`;
      sub2 = geo ? L('同一个 16：标架里度规的 10 与局部洛伦兹规范的 6、克利福德代数的偶 8 与奇 8、一代费米子的左 8 与右 8', 'one 16 three ways: the 10 of the metric and the 6 of local Lorentz gauge in the coframe, 8 even and 8 odd in the Clifford algebra, 8 left and 8 right in one fermion generation')
        : L(`e = 循环整数标架，det e = ${V.vierbein.det} · Dπ_e 秩 ${V.vierbein.rank}，核 e·so(1, 3) 维数 ${V.vierbein.nullity} · Gram = 4I · 16/16 五荷一致`, `e = circulant integer coframe, det e = ${V.vierbein.det} · Dπ_e rank ${V.vierbein.rank}, kernel e·so(1, 3) of dimension ${V.vierbein.nullity} · Gram = 4I · five charges agree 16/16`);
      sub2 += lamNote(lam);
    } else {
      const K = Mx.tk;
      big = S.tmode === 'spine' ? `4096 = ${K.spine} + ${K.flip} · M⊗³ ${L('不动', 'fixed')} ${K.fixed}` : `4096 = ${K.sectors.classical} + ${K.sectors.inflow} + ${K.sectors.outflow} + ${K.sectors.bulk}`;
      sub2 = geo ? L('448 道去相干内流与 448 道设 X 外翻流穿过同一个克莱因喉，围绕 0xAAA = 2730', '448 decoherence inflows and 448 posit-X outflows pass one Klein throat around 0xAAA = 2730')
        : L(`${K.hex.aaaHex} = ${K.hex.aaa} = 42 × 65 · ${K.hex.f555Hex} = ${K.hex.f555} = 21 × 65 · ${L('和', 'sum')} 4095 = 63 × 65 · 64³ = ${K.cellTotal.toLocaleString('en-US')} ${L('个胞腔', 'cells')} · χ = ${K.chi}`, `${K.hex.aaaHex} = ${K.hex.aaa} = 42 × 65 · ${K.hex.f555Hex} = ${K.hex.f555} = 21 × 65 · sum 4095 = 63 × 65 · 64³ = ${K.cellTotal.toLocaleString('en-US')} cells · χ = ${K.chi}`);
      sub2 += lamNote(lam);
    }
    $('hudTag').innerHTML = geo ? L('§38.34 · MODEL 读法', '§38.34 · MODEL reading') : L(...HUD_TAG[S.scene]);
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene](geo).map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    trilogy: ['欧拉示性数 χ：X₂ → S_oct → K₁₆', 'Euler characteristic χ: X₂ → S_oct → K₁₆'],
    klein: ['ℤ 上闭合的面符号赋值数', 'Face-sign assignments closed over ℤ'],
    monodromy: ['不动 + 周期 2', 'Fixed + period 2'],
    vierbein: ['秩 + 零化度', 'Rank + nullity'],
    triple: ['4096 的分解', 'The split of 4096']
  };
  const NOTES_RO = {
    trilogy: ['X₂ 的 6 条半轴边逐条算 ∂₁，沿三条主轴各数一次投影的点与线；S_oct 的 8 个三角面逐个定向，2⁸ = 256 种符号赋值逐个算 ∂₂；晶格 {−3, −1, 1, 3}³ 的 64 格逐个与半径 3 比较；K₁₆ 与 T₁₆ 的计数来自下一张卡的穷举。全部整数运算（NUM），三级的摆法与读法是 MODEL。', 'For X₂, ∂₁ of each of the 6 half-axis edges is computed and the points and lines of the projection are counted down each principal axis; for S_oct, the 8 triangles are oriented one by one and ∂₂ is computed for all 2⁸ = 256 sign assignments; the 64 cells of {−3, −1, 1, 3}³ are compared with radius 3 one by one; the K₁₆ and T₁₆ counts come from the enumeration of the next card. All integer arithmetic (NUM); the staircase and the readings are MODEL.'],
    klein: ['两种粘合都先核对单纯性（无自环、无重边、每面 4 个不同角、每边恰属 2 面、4 正则、每面 ∂₁∂₂ = 0），再对 2¹⁶ = 65,536 种 ε ∈ {±1}¹⁶ 逐个计算 32 条边的系数。舞台上的面按行依次赋 ε₀₀，琥珀圈跟着最新的一面；瓶与环的浸入是画法（MODEL）。', 'Both gluings are first checked for simplicity (no loops, no parallel edges, 4 distinct corners per face, each edge in exactly 2 faces, 4-regular, ∂₁∂₂ = 0 on every face); then the 32 edge coefficients are computed for each of the 2¹⁶ = 65,536 choices ε ∈ {±1}¹⁶. On the stage the faces receive ε₀₀ row by row and the amber ring follows the newest face; the immersions of the bottle and the torus are drawings (MODEL).'],
    monodromy: ['M 在 16 个顶点上逐个作用两次；高斯整数 i<span class="ix">u</span> 的比值 i<span class="ix">−u</span>/i<span class="ix">u</span> 在 360° 与 720° 处精确算出。探针沿瓶身的路径、玻色与费米的读法是 MODEL。', 'M is applied twice at each of the 16 vertices; the Gaussian ratio i<span class="ix">−u</span>/i<span class="ix">u</span> is computed exactly at 360° and 720°. The path of the probe on the bottle and the boson and fermion readings are MODEL.'],
    vierbein: ['Dπ_e 的 10 × 16 矩阵、秩、核与右逆都在一个整数标架 e 上用 BigInt 分数精确算出；γ 矩阵用高斯整数，16 × 16 的格拉姆矩阵逐项核对；16 个帕蒂—萨拉姆态的五个荷与半旋量权重逐个比对。一个标架只是例子，一般 e 的论断来自正文的推导。', 'The 10 × 16 matrix of Dπ_e, its rank, its kernel and the right inverse are computed exactly in BigInt fractions at one integer coframe e; the γ matrices use Gaussian integers and the 16 × 16 Gram matrix is checked entry by entry; the five charges of the 16 Pati–Salam states are compared with the half-spinor weights one by one. One coframe is an example; the statement for every e comes from the derivation in the text.'],
    triple: ['4096 个状态逐个分类（M⊗³ 的不动与翻转、v 是否全偶、所在的块、转置的配对）；胞腔数由 (16 + 32x + 16x²)³ 展开；B₁₂ 由伯努利递推用 BigInt 分数算出。“内流”“外流”是 MODEL 读法。', 'All 4096 states are classified one by one (fixed or flipped by M⊗³, whether every v is even, the block, the transpose pairing); the cell counts come from expanding (16 + 32x + 16x²)³; B₁₂ comes from the Bernoulli recursion in BigInt fractions. “Inflow” and “outflow” are MODEL readings.']
  };
  const FORMULA = {
    trilogy: 'χ = V − E + F: 7 − 6 = 1 · 6 − 12 + 8 = 2 · 16 − 32 + 16 = 0',
    klein: '∂f<span class="ix">u,v</span> = e<span class="ix">V u,v</span> + e<span class="ix">H u,v+1</span> − e<span class="ix">V u+1,v</span> − e<span class="ix">H u,v</span> · e<span class="ix">H u,4</span> = −e<span class="ix">H 3−u,0</span>',
    monodromy: 'u ≡ −u (mod 4) ⟺ u ∈ {0, 2} · 2 × 4 + 2 × 4 = 16 · M² = id',
    vierbein: 'Dπ<span class="ix">e</span>(H) = Hηeᵀ + eηHᵀ · H = ½S(eᵀ)⁻¹η⁻¹ · ker = e·so(1, 3)',
    triple: '(8 + 56)² = 64 + 448 + 448 + 3136 · 8³ + 3584 · 0xAAA = 42 × 65'
  };
  const CTL_NOTES = {
    trilogy: ['λ 依次搭起三级：0..1/3 开十字，1/3..2/3 三个大圆，2/3..1 克莱因瓶。右上角选要细看的一级。', 'λ builds the tiers in turn: 0 to 1/3 the open cross, 1/3 to 2/3 the three great circles, 2/3 to 1 the Klein bottle. Top right, choose the tier to look at.'],
    klein: ['λ 按行给 16 个面赋同一个符号 ε₀₀。右上角换 K₁₆／T₁₆ 与 ε₀₀ = ±1。', 'λ gives the 16 faces the same sign ε₀₀ row by row. Top right, switch K₁₆ / T₁₆ and ε₀₀ = ±1.'],
    monodromy: ['λ 让探针绕瓶两圈：0..1/2 是 360°，1/2..1 是 720°。右上角选起点 u₀。', 'λ walks the probe twice around the bottle: 0 to 1/2 is 360°, 1/2 to 1 is 720°. Top right, choose the start u₀.'],
    vierbein: ['λ 把核 6 抬起、把奇次 8 抬到第二层、把 16 个费米子抬到各自的电荷 Q。右上角选要细看的一块。', 'λ lifts the kernel 6 away, raises the odd 8 to a second layer and lifts the 16 fermions to their charges Q. Top right, choose the slab to look at.'],
    triple: ['λ 前半推动 7 道内流进入经典核，后半推动 7 道外流离开。右上角换分区方式或展开 0xAAA 与 0x555 所在的块。', 'The first half of λ carries the 7 inflow channels into the classical core, the second half the 7 outflow channels out. Top right, switch the split or open the blocks of 0xAAA and 0x555.']
  };
  const PILLS = {
    trilogy: () => '<strong>χ 1 → 2 → 0</strong>',
    klein: () => `<strong>${S.twist === 'klein' ? 'ℤ-orient. 0' : 'ℤ-orient. 2'}</strong>`,
    monodromy: () => '<strong>8 + 8 = 16</strong>',
    vierbein: () => '<strong>10 + 6 = 16</strong>',
    triple: () => '<strong>512 + 3584</strong>'
  };
  let LASTMX = null;
  /* the readout grid: 64 cells, or 16 in a 4 × 4 layout */
  const gridEl = $('grid64');
  const badges = Array.from({ length: 64 }, (_, k) => { const b = document.createElement('span'); b.className = 'b'; b.textContent = String(k); gridEl.appendChild(b); return b; });
  function drawGrid(Mx) {
    let label, list, n = 64, cls = () => 'dm', txt = (k) => String(k);
    if (S.scene === 'trilogy') {
      const L4 = [-3, -1, 1, 3], cells = [];
      for (const z of L4) for (const y of L4) for (const x of L4) cells.push(x * x + y * y + z * z);
      cls = (k) => (cells[k] < 9 ? 'cy on' : 'mg'); txt = (k) => String(cells[k]);
      label = L('晶格 {−3, −1, 1, 3}³ 的 64 格（数字是 |x|²）：青 = 半径 3 的球内 8 格，品红 = 球外 56 格，球面上 0 格', 'the 64 cells of {−3, −1, 1, 3}³ (numbers are |x|²): cyan = the 8 cells inside radius 3, magenta = the 56 outside, none on the sphere');
      list = `${Mx.tri.soct.lattice.inside} + ${Mx.tri.soct.lattice.outside} = 64 · ${L('球面上', 'on the sphere')} ${Mx.tri.soct.lattice.on}`;
    } else if (S.scene === 'klein') {
      n = 16; const N = Mx.kNow;
      cls = (i) => `${N.eps[i] > 0 ? 'cy on' : N.eps[i] < 0 ? 'mg on' : 'dm'}${i === Math.max(0, N.n - 1) && N.n ? ' sel' : ''}`;
      txt = (i) => (N.eps[i] > 0 ? '+' : N.eps[i] < 0 ? '−' : '·');
      label = L('16 个面 f<span class="ix">u,v</span>（上行 v = 3，下行 v = 0）：+ / − 是 ε，· 是未赋号；框 = 最新赋号的面', 'the 16 faces f<span class="ix">u,v</span> (top row v = 3, bottom row v = 0): + / − is ε, · is unsigned; frame = the newest face');
      list = `${L('缝边系数', 'seam coefficients')} H<span class="ix">0..3,0</span> = (${N.seam.map(mn).join(', ')}) · ${L('内部边', 'inner edges')} ${N.inner ? L('全为 0', 'all 0') : L('有非零', 'some nonzero')}`;
    } else if (S.scene === 'monodromy') {
      n = 16; const p = Mx.probe;
      cls = (i) => { const u = i % 4, v = i >> 2; return `${u % 2 ? 'mg' : 'cy on'}${u === p.vertex[0] && v === p.vertex[1] ? ' sel' : ''}`; };
      txt = (i) => `${i % 4},${i >> 2}`;
      label = L('(ℤ/4)² 的 16 个顶点 (u, v)：青 = 360° 不动，品红 = 周期 2；框 = 探针当前所在的格', 'the 16 vertices (u, v) of (ℤ/4)²: cyan = fixed by 360°, magenta = period 2; frame = the cell of the probe');
      list = `${L('起点', 'start')} (${p.u0}, 0) → 360°: (${MATH.M4(p.u0)}, 0) → 720°: (${p.u0}, 0)`;
    } else if (S.scene === 'vierbein') {
      n = 16; const V = Mx.vc;
      if (S.focus === 'clifford') {
        cls = (i) => (MATH.CL_GRADE[i] % 2 ? 'mg' : 'cy on'); txt = (i) => MATH.CL_NAMES[i];
        label = L('Cl(1, 3) 的 16 个基元：青 = 与 γ⁵ 对易（偶），品红 = 反对易（奇）', 'the 16 basis elements of Cl(1, 3): cyan = commute with γ⁵ (even), magenta = anticommute (odd)');
        list = `${L('偶', 'even')} ${V.clifford.even} · ${L('奇', 'odd')} ${V.clifford.odd} · γ⁵ = diag(${V.clifford.gamma5.map(mn).join(', ')})`;
      } else if (S.focus === 'spin10') {
        const rows = V.patiSalam.rows;
        cls = (i) => (rows[i].side === 'L' ? 'cy on' : 'mg'); txt = (i) => rows[i].q;
        label = L('16 个帕蒂—萨拉姆态的电荷 Q（前 8 个左手，后 8 个右手）', 'the charge Q of the 16 Pati–Salam states (the first 8 left-handed, the last 8 right-handed)');
        list = `${L('偶占据', 'even occupations')} 1 + 10 + 5 · ${L('五荷一致', 'charges agree')} ${V.patiSalam.matches}/16`;
      } else {
        cls = (i) => ((i >> 2) <= (i % 4) ? 'cy on' : 'vi'); txt = (i) => `${i >> 2}${i % 4}`;
        label = L('标架分量 e<span class="ix">μ</span><sup>a</sup> 的 16 个位置：青 = 上三角 10（对称 S 的个数），紫 = 6（so(1, 3) 的维数）', 'the 16 slots of the coframe e<span class="ix">μ</span><sup>a</sup>: cyan = the upper 10 (the count of a symmetric S), violet = 6 (the dimension of so(1, 3))');
        list = `${L('右逆', 'right inverse')} ${V.vierbein.rightInverse}/10 · ${L('核在 e·so(1, 3) 中', 'kernel in e·so(1, 3)')} ${V.vierbein.kernelInSo13}/6`;
      }
    } else {
      const order = [];
      for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) order.push([x, y, z]);
      const secOf = (p) => (p.join(',') === '1,1,1' ? 'vi on sel' : p.every((k) => k === 1 || k === 2) ? 'mg' : p.every((k) => k <= 1) ? 'cy' : 'dm');
      cls = (i) => secOf(order[i]);
      txt = (i) => { const p = order[i], d = p.map((k) => MATH.CLASS_DIGITS[k][0]); return (d[0] | (d[1] << 4) | (d[2] << 8)).toString(16).toUpperCase().padStart(3, '0'); };
      label = L('64 个块（每块 64 态，数字是块内最小的十六进制态）：紫 = 经典核，青 = 内流，品红 = 外流，暗 = 体', 'the 64 blocks (64 states each; the number is the smallest hex state in the block): violet = classical core, cyan = inflow, magenta = outflow, dim = bulk');
      list = `1 + 7 + 7 + 49 = 64 · ${L('转置配对', 'transpose pairs')} ${Mx.tk.transposeSwaps}`;
    }
    gridEl.dataset.cols = n === 16 ? '4' : '8';
    badges.forEach((b, k) => { const hide = k >= n; if (b.hidden !== hide) b.hidden = hide; if (hide) return; b.className = `b ${cls(k)}`; const t = txt(k); if (b.textContent !== t) b.textContent = t; });
    $('roGridLabel').innerHTML = label; $('roGrid').innerHTML = list;
  }
  function drawText(Mx) {
    const T = Mx.tri, K = Mx.kl, M = Mx.mo, V = Mx.vc, X = Mx.tk, N = Mx.kNow;
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'trilogy') { key = `${T.x2.chi} → ${T.soct.chi} → ${T.k16.chi}`; ksub = ` · ${L('定向', 'orient.')} ${T.soct.zeroBoundary} → ${T.k16.orientations}`; }
    else if (S.scene === 'klein') { key = S.twist === 'klein' ? `${K.klein.zeroBoundary}` : `${K.torus.zeroBoundary}`; ksub = ` · ${S.twist === 'klein' ? K16 : T16} · ${L('模 2 闭合', 'closed mod 2')} ${(S.twist === 'klein' ? K.klein : K.torus).mod2Closed.toLocaleString('en-US')}`; }
    else if (S.scene === 'monodromy') { key = `${M.fixed} + ${M.period2}`; ksub = ` · M² = id ${M.involution}/16`; }
    else if (S.scene === 'vierbein') { key = `${V.vierbein.rank} + ${V.vierbein.nullity}`; ksub = ` · ${V.clifford.even} + ${V.clifford.odd} · ${V.patiSalam.left} + ${V.patiSalam.right}`; }
    else { key = S.tmode === 'spine' ? `${X.spine} + ${X.flip}` : `${X.sectors.classical} + ${X.sectors.inflow} + ${X.sectors.outflow} + ${X.sectors.bulk}`; ksub = ` · χ = ${X.chi}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    drawGrid(Mx);
    $('roTrilogy').innerHTML = `X₂ (V, E, F) = (${T.x2.V}, ${T.x2.E}, 0), χ = ${T.x2.chi}, ∂₁ ≠ 0: ${T.x2.nonzeroBoundaries}/6, ${L('每条轴', 'each axis')} 1 + 2 = 3 ${T.x2.onePointTwoLines ? '✓' : '✗'} · ${SOCT} (${T.soct.V}, ${T.soct.E}, ${T.soct.F}), χ = ${T.soct.chi}, ${L('闭合', 'closed')} ${T.soct.zeroBoundary}/256 · ${K16} χ = ${T.k16.chi}, ${L('定向', 'orient.')} ${T.k16.orientations} · ${T16} ${L('定向', 'orient.')} ${T.t16.orientations}`;
    $('roKlein').innerHTML = `${K16}: ${L('闭合', 'closed')} ${K.klein.zeroBoundary}/65,536, ${L('内部相消', 'inner-cancelling')} ${K.klein.interiorCancelling}, ${L('缝通量', 'seam flux')} −2ε₀₀ ${K.seamFluxIsMinus2Eps ? '✓' : '✗'}, ${L('最少非零边', 'fewest nonzero edges')} ${K.klein.minNonzero} · ${T16}: ${L('闭合', 'closed')} ${K.torus.zeroBoundary}/65,536 · ${L('当前', 'now')} ${N.n}/16, ${L('非零边', 'nonzero edges')} ${N.nonzero}, max |c| = ${N.max}`;
    $('roMono').innerHTML = `${L('不动', 'fixed')} ${M.fixed}, ${L('周期 2', 'period 2')} ${M.period2}, ${L('对', 'pairs')} ${M.pairs.length}, M² = id ${M.involution}/16 · ${L('面反射不动', 'face reflection fixed')} ${M.faceReflectionFixed} · ${T16} ${L('不动', 'fixed')} ${M.torusFixed} · ${L('相位比 360°', 'phase ratio 360°')}: ${M.walks.map((w) => mn(w.phase360)).join(', ')}`;
    $('roVier').innerHTML = `det e = ${V.vierbein.det} · rank ${V.vierbein.rank}, ${L('核', 'kernel')} ${V.vierbein.nullity} (so(1, 3) ${V.vierbein.kernelInSo13}/6) · ${L('右逆', 'right inverse')} ${V.vierbein.rightInverse}/10 · {γ<span class="ix">μ</span>, γ<span class="ix">ν</span>} = 2η<span class="ix">μν</span>: ${V.clifford.anticommutators}/16 · Gram = 4I ${V.clifford.gram4I ? '✓' : '✗'} · PS ↔ so(10): ${V.patiSalam.matches}/16`;
    $('roTriple').innerHTML = `${L('不动脊', 'fixed spine')} ${X.spine}, ${L('翻转', 'flipping')} ${X.flip} · ${X.sectors.classical} + ${X.sectors.inflow} + ${X.sectors.outflow} + ${X.sectors.bulk} · ${L('块', 'blocks')} 1 + 7 + 7 + 49 · ${L('胞腔', 'cells')} (${X.cells.join(', ')}) · ${X.hex.aaaHex} → ${X.hex.aaaFixed ? L('不动', 'fixed') : '?'} · ${X.hex.f555Hex} → ${X.hex.f555ImageHex} · B₁₂ = ${X.bernoulli12}`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = S.lens === 'geometry' ? '<span class="zh">几何读法透镜</span><span class="en">GEOMETRY READING LENS</span>' : '<span class="zh">精确代数透镜</span><span class="en">EXACT ALGEBRA LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
    syncChoiceButtons();
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const T = MATH.trilogyAudit(), K = MATH.kleinOrientationAudit(), M = MATH.monodromyAudit(), V = MATH.vierbeinCliffordSpin10Audit(), X = MATH.tripleKlein4096Audit();
    const zh = {
      trilogy: `X₂ 的 V = ${T.x2.V}、E = ${T.x2.E}、χ = ${T.x2.chi}，${T.x2.nonzeroBoundaries} 条边的 ∂₁ 都不为 0，${T.x2.openEnds} 个裸露端点，三条主轴的投影都是 1 点 + 2 线${T.x2.onePointTwoLines ? '' : '（核对失败）'}；S_oct 的 V = ${T.soct.V}、E = ${T.soct.E}、F = ${T.soct.F}、χ = ${T.soct.chi}，每边恰属 2 面${T.soct.incidenceTwo ? '' : '（失败）'}，256 种面符号中 ${T.soct.zeroBoundary} 种闭合；晶格 64 格中球内 ${T.soct.lattice.inside}、球外 ${T.soct.lattice.outside}、球面上 ${T.soct.lattice.on}`,
      klein: `K₁₆ 与 T₁₆ 都是 16 − 32 + 16 = 0、无自环、${K.klein.distinctPairs} 对不同端点、4 正则、∂₁∂₂ = 0 在 ${K.klein.ddZero}/16 面成立；65,536 种赋值中 K₁₆ 闭合 ${K.klein.zeroBoundary} 种、T₁₆ ${K.torus.zeroBoundary} 种，模 2 下两者都闭合 ${K.klein.mod2Closed} 种；内部边全相消的赋值各 ${K.klein.interiorCancelling} 种，K₁₆ 上缝通量${K.seamFluxIsMinus2Eps ? '恰为' : '不是'} −2ε₀₀，T₁₆ 上缝${K.torusSeamCancels ? '相消' : '未相消'}；面反射 u ↦ 3 − u 的不动面 ${K.faceReflectionFixed} 个`,
      mono: `M 的不动顶点 ${M.fixed} 个、周期 2 的 ${M.period2} 个、M² = id 在 ${M.involution}/16 成立、交换对 ${M.pairs.length} 对；u₀ = 0、1、2、3 的 360° 相位比 ${M.walks.map((w) => mn(w.phase360)).join('、')}，720° 全为 1`,
      vier: `标架 e 的 det = ${V.vierbein.det}，Dπ_e 秩 ${V.vierbein.rank}、零化度 ${V.vierbein.nullity}，6 个 e·so(1, 3) 生成元${V.vierbein.kernelInSo13 === 6 ? '都' : '不都'}被消去且线性无关（秩 ${V.vierbein.kernelRank}），右逆还原 ${V.vierbein.rightInverse}/10 个对称基；反对易关系 ${V.clifford.anticommutators}/16，格拉姆矩阵${V.clifford.gram4I ? '等于' : '不等于'} 4I，偶 ${V.clifford.even}、奇 ${V.clifford.odd}；16 个帕蒂—萨拉姆态的五个荷与半旋量权重一致 ${V.patiSalam.matches}/16，权重两两不同 ${V.patiSalam.distinctWeights} 个，偶占据 ${V.patiSalam.evenWeights.join(' + ')}`,
      triple: `4096 态中 M⊗³ 不动 ${X.fixed}、翻转 ${X.flip}，(M⊗³)² = id 在 ${X.involution} 态成立；分区 ${X.sectors.classical} + ${X.sectors.inflow} + ${X.sectors.outflow} + ${X.sectors.bulk}，块 ${X.blocks.classical} + ${X.blocks.inflow} + ${X.blocks.outflow} + ${X.blocks.bulk}，转置把 ${X.transposeSwaps} 个内流态一一换成外流态；胞腔 ${X.cells.join('、')}，共 ${X.cellTotal}，χ = ${X.chi}；0xAAA = ${X.hex.aaa} = ${X.hex.aaaFactor[0]} × 65 ${X.hex.aaaFixed ? '被 M⊗³ 固定' : ''}，0x555 = ${X.hex.f555} = ${X.hex.f555Factor[0]} × 65，二者之和 ${X.hex.sum} = ${X.hex.sumFactor[0]} × 65；B₁₂ = ${X.bernoulli12}，分母的素因子 ${X.vonStaudt.join('·')} = ${X.vonStaudtProduct}`
    };
    const en = {
      trilogy: `X₂ has V = ${T.x2.V}, E = ${T.x2.E}, χ = ${T.x2.chi}, ∂₁ ≠ 0 on all ${T.x2.nonzeroBoundaries} edges and ${T.x2.openEnds} exposed poles, and every principal-axis projection is 1 point + 2 lines${T.x2.onePointTwoLines ? '' : ' (check failed)'}; S_oct has V = ${T.soct.V}, E = ${T.soct.E}, F = ${T.soct.F}, χ = ${T.soct.chi}, every edge in exactly 2 faces${T.soct.incidenceTwo ? '' : ' (failed)'}, and ${T.soct.zeroBoundary} of the 256 face-sign assignments close; of the 64 lattice cells ${T.soct.lattice.inside} lie inside, ${T.soct.lattice.outside} outside and ${T.soct.lattice.on} on the sphere`,
      klein: `K₁₆ and T₁₆ both have 16 − 32 + 16 = 0, no loops, ${K.klein.distinctPairs} distinct endpoint pairs, 4-regular vertices and ∂₁∂₂ = 0 on ${K.klein.ddZero}/16 faces; of 65,536 assignments ${K.klein.zeroBoundary} close on K₁₆ and ${K.torus.zeroBoundary} on T₁₆, and mod 2 all ${K.klein.mod2Closed} close on both; ${K.klein.interiorCancelling} assignments on each cancel every inner edge, with seam flux ${K.seamFluxIsMinus2Eps ? 'exactly' : 'not'} −2ε₀₀ on K₁₆ and a seam that ${K.torusSeamCancels ? 'cancels' : 'does not cancel'} on T₁₆; the face reflection u ↦ 3 − u fixes ${K.faceReflectionFixed} faces`,
      mono: `M fixes ${M.fixed} vertices and moves ${M.period2} with period 2, M² = id holds at ${M.involution}/16, in ${M.pairs.length} swapping pairs; the 360° phase ratios for u₀ = 0, 1, 2, 3 are ${M.walks.map((w) => mn(w.phase360)).join(', ')} and all 720° ratios are 1`,
      vier: `the coframe e has det = ${V.vierbein.det}; Dπ_e has rank ${V.vierbein.rank} and nullity ${V.vierbein.nullity}, the 6 generators of e·so(1, 3) are ${V.vierbein.kernelInSo13 === 6 ? 'all' : 'not all'} killed and independent (rank ${V.vierbein.kernelRank}), and the right inverse recovers ${V.vierbein.rightInverse}/10 symmetric basis elements; ${V.clifford.anticommutators}/16 anticommutators hold, the Gram matrix ${V.clifford.gram4I ? 'equals' : 'differs from'} 4I, ${V.clifford.even} even and ${V.clifford.odd} odd; the five charges of the 16 Pati–Salam states agree with the half-spinor weights ${V.patiSalam.matches}/16, with ${V.patiSalam.distinctWeights} distinct weights and even occupations ${V.patiSalam.evenWeights.join(' + ')}`,
      triple: `of 4096 states M⊗³ fixes ${X.fixed} and flips ${X.flip}, (M⊗³)² = id at ${X.involution}; the split is ${X.sectors.classical} + ${X.sectors.inflow} + ${X.sectors.outflow} + ${X.sectors.bulk} in ${X.blocks.classical} + ${X.blocks.inflow} + ${X.blocks.outflow} + ${X.blocks.bulk} blocks, and the transpose exchanges the ${X.transposeSwaps} inflow states with the outflow states one to one; the cells number ${X.cells.join(', ')}, ${X.cellTotal} in all, χ = ${X.chi}; 0xAAA = ${X.hex.aaa} = ${X.hex.aaaFactor[0]} × 65${X.hex.aaaFixed ? ' is fixed by M⊗³' : ''}, 0x555 = ${X.hex.f555} = ${X.hex.f555Factor[0]} × 65, and their sum is ${X.hex.sum} = ${X.hex.sumFactor[0]} × 65; B₁₂ = ${X.bernoulli12}, whose denominator has the prime factors ${X.vonStaudt.join('·')} = ${X.vonStaudtProduct}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.innerHTML = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    trilogy: ['三级的 χ（青）与 ℤ 定向数（品红）：X₂、S_oct、T₁₆、K₁₆', 'χ (cyan) and ℤ-orientations (magenta) of the tiers: X₂, S_oct, T₁₆, K₁₆'],
    klein: ['65,536 种赋值按非零边数分布（log₂(1 + 个数)）：品红 K₁₆，青 T₁₆', 'The 65,536 assignments by number of nonzero edges (log₂(1 + count)): magenta K₁₆, cyan T₁₆'],
    monodromy: ['四个起点的 u 随转角 0..720°', 'u against the angle 0 to 720° for the four starts'],
    vierbein: ['三种 16 的分法', 'Three ways to split 16'],
    triple: ['4096 的两种分法（态数）', 'Two splits of 4096 (number of states)']
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [42, 12, 10, 22], sn = S.scene;
    $('plotTitle').innerHTML = L(...PLOTS[sn]);
    let meta = '';
    if (sn === 'trilogy') {
      const T = Mx.tri, g = kit.plot(cv, { x: [-0.6, 3.6], y: [0, 2.6], pad });
      g.axes({ xTicks: [[0, 'X₂'], [1, 'S_oct'], [2, 'T₁₆'], [3, 'K₁₆']], yTicks: [0, 1, 2], xLabel: '' });
      [T.x2.chi, T.soct.chi, T.t16.chi, T.k16.chi].forEach((c, k) => { if (c) g.rect(k - 0.3, 0, k - 0.02, c, P.cyan, { alpha: 0.6 }); });
      [null, T.soct.zeroBoundary, T.t16.orientations, T.k16.orientations].forEach((o, k) => { if (o) g.rect(k + 0.02, 0, k + 0.3, o, P.magenta, { alpha: 0.6 }); });
      const k = S.tier === 'x2' ? 0 : S.tier === 'soct' ? 1 : 3;
      g.vline(k, P.amber, { alpha: 0.8 });
      meta = 'χ 1, 2, 0, 0 · ℤ 2, 2, 0';
    } else if (sn === 'klein') {
      const K = Mx.kl, g = kit.plot(cv, { x: [-0.8, 32.8], y: [0, 15], pad });
      g.axes({ xTicks: [0, 4, 8, 16, 24, 32], yTicks: [[0, '0'], [4, '15'], [8, '255'], [12, '4095']], xLabel: '' });
      K.torus.histogram.forEach((c, n) => { if (c) g.rect(n - 0.42, 0, n, Math.log2(1 + c), P.cyan, { alpha: 0.6 }); });
      K.klein.histogram.forEach((c, n) => { if (c) g.rect(n, 0, n + 0.42, Math.log2(1 + c), P.magenta, { alpha: 0.6 }); });
      g.vline(Mx.kNow.nonzero, P.amber, { alpha: 0.85 });
      meta = `${L('最少', 'fewest')}: K₁₆ ${K.klein.minNonzero} · T₁₆ ${K.torus.minNonzero} · ${L('当前', 'now')} ${Mx.kNow.nonzero}`;
    } else if (sn === 'monodromy') {
      const g = kit.plot(cv, { x: [0, 720], y: [-0.4, 3.4], pad });
      g.axes({ xTicks: [0, 180, 360, 540, 720], yTicks: [0, 1, 2, 3], xLabel: '' });
      for (let u0 = 0; u0 < 4; u0++) {
        const m = MATH.M4(u0), off = (u0 - 1.5) * 0.06, col = u0 % 2 ? P.magenta : P.cyan;
        g.line([[0, u0 + off], [360, u0 + off], [360, m + off], [720, m + off], [720, u0 + off]], col, { width: u0 === Number(S.u0) ? 2.4 : 1.2 });
      }
      g.vline(Mx.probe.deg, P.amber, { alpha: 0.9 });
      meta = `${Mx.probe.deg}° · u = ${Mx.probe.vertex[0]}`;
    } else if (sn === 'vierbein') {
      const V = Mx.vc, g = kit.plot(cv, { x: [0, 16], y: [-0.5, 2.5], pad });
      g.axes({ xTicks: [0, 6, 8, 10, 16], yTicks: [[2, 'e'], [1, 'Cl'], [0, 'PS']], xLabel: '' });
      g.rect(0, 1.65, V.vierbein.rank, 2.35, P.cyan, { alpha: 0.6 }); g.rect(V.vierbein.rank, 1.65, 16, 2.35, P.violet, { alpha: 0.6 });
      g.rect(0, 0.65, V.clifford.even, 1.35, P.cyan, { alpha: 0.6 }); g.rect(V.clifford.even, 0.65, 16, 1.35, P.magenta, { alpha: 0.6 });
      g.rect(0, -0.35, V.patiSalam.left, 0.35, P.cyan, { alpha: 0.6 }); g.rect(V.patiSalam.left, -0.35, 16, 0.35, P.magenta, { alpha: 0.6 });
      meta = '10 + 6 · 8 + 8 · 8 + 8';
    } else {
      const X = Mx.tk, g = kit.plot(cv, { x: [0, 4096], y: [-0.2, 2.2], pad });
      g.axes({ xTicks: [[0, '0'], [512, '512'], [1024, '1024'], [2048, '2048'], [4096, '4096']], yTicks: [[1.6, 'M⊗³'], [0.6, '8 | 56']], xLabel: '' });
      g.rect(0, 1.3, X.spine, 1.9, P.cyan, { alpha: 0.6 }); g.rect(X.spine, 1.3, 4096, 1.9, P.magenta, { alpha: 0.45 });
      let x = 0;
      [[X.sectors.classical, P.violet], [X.sectors.inflow, P.cyan], [X.sectors.outflow, P.magenta], [X.sectors.bulk, P.dim]].forEach(([n, c]) => { g.rect(x, 0.3, x + n, 0.9, c, { alpha: 0.6 }); x += n; });
      meta = `${X.spine} + ${X.flip} · 64 + 448 + 448 + 3136`;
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
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.14, step: 0.05, loop: true,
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
  /** Autoplay only while the stage is on screen: an embed pauses when less than half of it is visible. */
  function bootPlay() {
    if (TRV.still || TRV.figure) return;
    if (!TRV.embed || !window.IntersectionObserver) { clock.play(); return; }
    let started = false;
    bootIO = new IntersectionObserver((entries) => {
      const seen = entries[entries.length - 1].intersectionRatio >= 0.5;
      if (seen && !started) { started = true; clock.play(); } else if (!seen && clock.playing) clock.pause();
      else if (seen && started && !clock.playing) clock.play();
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
  const press = (sel, attr, v) => document.querySelectorAll(sel).forEach((b) => { const p = String(b.dataset[attr] === String(v)); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); });
  function syncChoiceButtons() {
    press('#sceneChips [data-scene]', 'scene', S.scene);
    press('#tierChips [data-tier]', 'tier', S.tier);
    press('#twistChips [data-twist]', 'twist', S.twist);
    press('#signChips [data-sign]', 'sign', S.sign);
    press('#u0Chips [data-u0]', 'u0', S.u0);
    press('#focusChips [data-focus]', 'focus', S.focus);
    press('#tmodeChips [data-tmode]', 'tmode', S.tmode);
  }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'trilogy'; showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'geometry' || v === 'geo' ? 'geometry' : 'algebra'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'geometry')); if (!quiet) paint(); }
  const setTier = (v) => { S.tier = TIER_KEYS.includes(v) ? v : 'k16'; };
  const setTwist = (v) => { S.twist = TWIST_KEYS.includes(v) ? v : 'klein'; FITTED = null; };
  const setSign = (v) => { S.sign = Number(v) < 0 ? -1 : 1; };
  const setU0 = (v) => { S.u0 = U0_KEYS.includes(String(v)) ? String(v) : '1'; };
  const setFocus = (v) => { S.focus = FOCUS_KEYS.includes(v) ? v : 'vierbein'; };
  const setTmode = (v) => { S.tmode = TMODE_KEYS.includes(v) ? v : 'sectors'; };
  const pick = (fn) => (v) => { stopBootPlay(); cards.mark(null); fn(v); paint(); };
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  kit.chips($('tierChips'), 'tier', pick(setTier));
  kit.chips($('twistChips'), 'twist', pick(setTwist));
  kit.chips($('signChips'), 'sign', pick(setSign));
  kit.chips($('u0Chips'), 'u0', pick(setU0));
  kit.chips($('focusChips'), 'focus', pick(setFocus));
  kit.chips($('tmodeChips'), 'tmode', pick(setTmode));
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'algebra' ? 'geometry' : 'algebra'); });
  kit.keys({ l: () => setLens(S.lens === 'algebra' ? 'geometry' : 'algebra') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'three-tier-boundary-trilogy': { scene: 'trilogy', tier: 'k16', play: true, still: 'end' },
    'klein16-orientation-obstruction': { scene: 'klein', twist: 'klein', sign: 1, play: true, still: 'end' },
    'throat-monodromy-boson-fermion': { scene: 'monodromy', u0: '1', play: true, still: 0.5 },
    'vierbein-clifford-spin10-16': { scene: 'vierbein', focus: 'vierbein', play: true, still: 'end' },
    'triple-klein-4096-convection': { scene: 'triple', tmode: 'sectors', play: true, still: 0.75 }
  };
  const FIRST = 'three-tier-boundary-trilogy';
  const NOTES = {
    'three-tier-boundary-trilogy': ['§38.34.1 的模型表示（MODEL）。三级台阶从左到右：二进制开十字 X₂ 的 6 根青色半轴各带一个品红端点，边界 ∂₁ 不为 0；底座上沿 z 看下去，竖轴缩成 1 点、横向两轴成 2 线。中间的四进制球由三个青色大圆切成 8 个卦限三角形，χ = 6 − 12 + 8 = 2，面符号统一向外时 ∂₂ = 0，于是恰有 2 个整系数定向；晶格 {−3, −1, 1, 3}³ 的 8 个青格在球内、56 个品红格在球外，球壁把它们隔开。右边的十六进制克莱因瓶 K₁₆ 沿长度长出：χ = 0，模 2 闭合，整系数定向数降为 0。λ 依次搭起三级，右上角选要细看的一级。', 'A MODEL representation of §38.34.1. The staircase runs left to right: the six cyan half-axes of the binary open cross X₂ each end in a magenta pole, so ∂₁ is not 0; on its plinth, looking down z, the vertical axis shrinks to 1 point and the two horizontal axes give 2 lines. In the middle, three cyan great circles cut the quaternary sphere into 8 octant triangles, χ = 6 − 12 + 8 = 2, and with every face signed outward ∂₂ = 0, so there are exactly 2 integer orientations; of the lattice {−3, −1, 1, 3}³, the 8 cyan cells lie inside and the 56 magenta cells outside, separated by the wall. On the right the hexadecimal Klein bottle K₁₆ grows along its length: χ = 0, closed mod 2, and its integer orientation count drops to 0. λ builds the tiers in turn; top right, choose the tier to look at.'],
    'klein16-orientation-obstruction': ['§38.34.1 的模型表示（MODEL）。右边的倾斜方板是 4 × 4 的 16 个面，左边是同一个复形浸入成的克莱因瓶。λ 按行给每个面赋同一个符号 ε₀₀（青 = +1，品红 = −1），墨色小柱是系数为 ±1 的边，品红高柱是系数为 ±2 的边。紫色弧把上边粘到下边：K₁₆ 的弧交叉（u ↦ 3 − u），T₁₆ 的弧平行（虚线）。λ = 1 时 T₁₆ 上所有边相消，∂ = 0；K₁₆ 上内部 28 条边相消，4 条缝边都剩 −2ε₀₀。页面穷举全部 65,536 种赋值：K₁₆ 没有一种在整数上闭合，T₁₆ 恰有 2 种，模 2 下全部闭合。右上角换粘合方式与 ε₀₀。', 'A MODEL representation of §38.34.1. The tilted board on the right holds the 16 faces of the 4 × 4 grid, and on the left the same complex is immersed as a Klein bottle. λ gives every face the same sign ε₀₀ row by row (cyan = +1, magenta = −1); short ink bars are edges with coefficient ±1 and tall magenta bars edges with coefficient ±2. Violet arcs glue the top edge to the bottom edge: on K₁₆ they cross (u ↦ 3 − u), on T₁₆ they run parallel (dashed). At λ = 1 every edge of T₁₆ cancels and ∂ = 0; on K₁₆ the 28 inner edges cancel and each of the 4 seam edges keeps −2ε₀₀. The page enumerates all 65,536 assignments: none closes over the integers on K₁₆, exactly 2 do on T₁₆, and all of them close mod 2. Top right, switch the gluing and ε₀₀.'],
    'throat-monodromy-boson-fermion': ['§38.34.2 的模型表示（MODEL）。暗色瓶身上 16 个方块是 (ℤ/4)² 的顶点：青色 8 个 u ∈ {0, 2} 在 360° 单值 M(u, v) = ((4 − u) mod 4, v) 下不动，品红 8 个 u ∈ {1, 3} 两两交换（虚线连成 4 对）。紫色探针从墨圈处的 (u₀, 0) 出发沿瓶身走：λ = 1/2 是一圈 360°，穿过紫色喉缝后 u₀ = 1 落到 (3, 0)；λ = 1 是两圈 720°，回到起点。右上角选起点 u₀：从 0 或 2 出发一圈就回来。', 'A MODEL representation of §38.34.2. The 16 blocks on the dim bottle are the vertices of (ℤ/4)²: the 8 cyan ones with u ∈ {0, 2} are fixed by the 360° monodromy M(u, v) = ((4 − u) mod 4, v), and the 8 magenta ones with u ∈ {1, 3} are swapped in pairs (4 dashed pairs). The violet probe starts at (u₀, 0) inside the ink ring and walks along the bottle: λ = 1/2 is one turn of 360°, after which, having crossed the violet throat seam, u₀ = 1 lands at (3, 0); λ = 1 is two turns, 720°, back at the start. Top right, choose u₀: from 0 or 2 one turn already brings it back.'],
    'vierbein-clifford-spin10-16': ['§38.34.2 的模型表示（MODEL）。三块 4 × 4 的板是同一个 16 的三种分法。左板：标架 e 的 16 个分量，青色 10 个对应 Dπ<span class="ix">e</span> 的像 Sym₄（秩 10），λ 把紫色 6 个抬起，它们代表核 e·so(1, 3) 的维数 6。中板：Cl(1, 3) 的 16 个基元按阶 1、4、6、4、1 排成五列，λ 把奇阶（品红）抬到第二层：偶 8 + 奇 8。右板：16 个帕蒂—萨拉姆态，青色左手 8、品红右手 8，λ 把每个态抬到电荷 Q + 1 的高度。精确值是页面在一个整数标架上算的（NUM）。', 'A MODEL representation of §38.34.2. The three 4 × 4 slabs split one 16 three ways. Left: the 16 entries of the coframe e; the 10 cyan ones stand for the image Sym₄ of Dπ<span class="ix">e</span> (rank 10), and λ lifts the 6 violet ones, which stand for the dimension 6 of the kernel e·so(1, 3). Middle: the 16 basis elements of Cl(1, 3) in five columns of grades 1, 4, 6, 4, 1, and λ raises the odd grades (magenta) to a second layer: 8 even + 8 odd. Right: the 16 Pati–Salam states, 8 cyan left-handed and 8 magenta right-handed, and λ lifts each state to the height Q + 1 of its charge. The exact values are computed by the page at one integer coframe (NUM).'],
    'triple-klein-4096-convection': ['§38.34.3 的模型表示（MODEL）。4 × 4 × 4 的方块是 V(K₁₆)³ 的 4096 态，每块 64 态：每个十六进制位 d = 4u + v 按 u、v 的奇偶分成四类。紫色块是经典核（三轴都不动且 v 全偶，64 态，含 0xAAA = 2730），7 个青块是内流 448，7 个品红块是外流 448，其余 49 个暗块是 3136。λ 前半把青珠沿虚线送进紫色喉环，后半把品红珠送出去。右上角可看 M⊗³ 的 512 + 3584，或展开 0xAAA 与 0x555 → 0xDDD 所在的块。', 'A MODEL representation of §38.34.3. The 4 × 4 × 4 blocks are the 4096 states of V(K₁₆)³, 64 per block: each hex digit d = 4u + v falls into one of four classes by the parities of u and v. The violet block is the classical core (fixed on all three axes with every v even: 64 states, including 0xAAA = 2730), the 7 cyan blocks are the inflow 448, the 7 magenta blocks the outflow 448, and the other 49 dim blocks the 3136. The first half of λ carries cyan beads along the dashed channels into the violet throat ring, the second half carries magenta beads out. Top right, see the 512 + 3584 of M⊗³, or open the blocks of 0xAAA and of 0x555 → 0xDDD.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'three-tier-boundary-trilogy': ['MODEL：终态时三级并排，开十字 χ = 1 且端点外露，双侧球 χ = 2 把 8 个青格与 56 个品红格隔开，克莱因瓶 χ = 0、是单侧的，自交的瓶壁仍分内外。', 'MODEL: at the end the three tiers stand side by side; the open cross has χ = 1 and exposed poles, the two-sided sphere has χ = 2 and separates 8 cyan cells from 56 magenta ones, and the Klein bottle has χ = 0 and is one-sided, while its self-crossing wall still divides inside from outside.'],
    'klein16-orientation-obstruction': ['MODEL：终态时 16 个青面都取 +1，内部边全部相消，交叉的紫弧把上边翻转粘到下边，4 条缝边留下品红高柱 −2。', 'MODEL: at the end all 16 cyan faces carry +1, every inner edge cancels, the crossed violet arcs glue the top edge to the bottom one flipped, and the 4 seam edges keep tall magenta bars of −2.'],
    'throat-monodromy-boson-fermion': ['MODEL：绕瓶一圈 360° 后，从品红顶点 (1, 0) 出发的紫色探针落在 (3, 0)，8 个青色顶点在这一圈下不动。', 'MODEL: after one 360° turn the violet probe that left the magenta vertex (1, 0) is at (3, 0), while the 8 cyan vertices stay fixed under that turn.'],
    'vierbein-clifford-spin10-16': ['MODEL：终态时左板青 10 留下、紫 6 抬起，中板偶 8 与奇 8 分成两层，右板 16 个费米子停在各自的电荷高度。', 'MODEL: at the end the left slab keeps its cyan 10 and lifts its violet 6, the middle slab splits into two layers of 8 even and 8 odd, and the 16 fermions of the right slab rest at the heights of their charges.'],
    'triple-klein-4096-convection': ['MODEL：内流的青珠已进入紫色经典核，外流的品红珠正离开它，64 个块按 1、7、7、49 着色。', 'MODEL: the cyan inflow beads have entered the violet classical core and the magenta outflow beads are leaving it, with the 64 blocks coloured 1, 7, 7 and 49.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.tier != null) setTier(p.tier);
    if (p.twist != null) setTwist(p.twist);
    if (p.sign != null) setSign(p.sign);
    if (p.u0 != null) setU0(p.u0);
    if (p.focus != null) setFocus(p.focus);
    if (p.tmode != null) setTmode(p.tmode);
    FITTED = null;
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.34）：换场景，选级、粘合方式与 ε₀₀、起点 u₀、要细看的板与 4096 的分法，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (§38.34): switch the scene, choose the tier, the gluing and ε₀₀, the start u₀, the slab and the split of 4096, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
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
  TRV.onLang(() => { syncMeta(); benches(); paint(); });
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
    tier: S.tier, twist: S.twist, sign: S.sign, u0: Number(S.u0), focus: S.focus, tmode: S.tmode
  });
  const readouts = () => Object.fromEntries(['roKey', 'roTrilogy', 'roKlein', 'roMono', 'roVier', 'roTriple', 'roGrid'].map((id) => [id, $(id).textContent]));
  const readState = () => {
    const kn = kleinNow(), pr = probeNow(S.lam);
    return clone(Object.assign(stateNow(), {
      kleinNow: { n: kn.n, eps: kn.eps, coef: kn.coef, nonzero: kn.nonzero, seam: kn.seam, closed: kn.closed }, probe: pr,
      readouts: readouts(), camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME
    }));
  };
  /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
  function setState(o) {
    o = o || {};
    leave();
    if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
    if (o.lens != null) setLens(o.lens, true);
    if (o.tier != null) setTier(o.tier);
    if (o.twist != null) setTwist(o.twist);
    if (o.sign != null) setSign(o.sign);
    if (o.u0 != null) setU0(o.u0);
    if (o.focus != null) setFocus(o.focus);
    if (o.tmode != null) setTmode(o.tmode);
    FITTED = null;
    const lam = o.lambda != null ? o.lambda : o.lam;
    if (lam != null && Number.isFinite(Number(lam))) clock.set(clamp(Number(lam), 0, 1));
    paint.now();
    return readState();
  }
  const auditCopy = (f) => () => { const a = clone(f()); if (a.klein) { delete a.klein.interior; } if (a.torus) { delete a.torus.interior; } return a; };
  const API = Object.freeze({
    get state() { return readState(); },
    getState() { return readState(); },
    setState,
    /** The five card ids, in order. */
    presets: Object.freeze(Object.keys(PRESETS)),
    /** Pick a card (as a click on it would) and settle at its still frame (or at λ = 1 with { still: 'end' }); returns the state. */
    applyPreset(id, o) {
      if (!PRESETS[id]) throw new Error(`unknown preset ${id}`);
      cards.pick(id); clock.pause();
      const st = o && o.still != null ? o.still : PRESETS[id].still;
      if (st !== false) clock.set(st === 'end' ? clock.max : clamp(Number(st), 0, 1));
      paint.now(); return readState();
    },
    setPreset(id, o) { return API.applyPreset(id, o); },
    /** One parameter by name: scene, lens, lambda, tier, twist, sign, u0, focus, tmode. */
    setParam(k, v) { return setState({ [k]: v }); },
    setLens(v) { return setState({ lens: v }); },
    setLang(v) { TRV.setLang(v === 'en' ? 'en' : 'zh'); paint.now(); return readState(); },
    renderNow() { paint.now(); return readState(); },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? API.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** X₂, S_oct (256 sign assignments, the 8 | 56 lattice), K₁₆ and T₁₆ (exact). */
    trilogyAudit: () => clone(MATH.trilogyAudit()),
    /** Both gluings of the 4 × 4 grid: simplicity, and all 65,536 face-sign assignments (exact). */
    kleinOrientationAudit: auditCopy(MATH.kleinOrientationAudit),
    /** M(u, v) = ((4 − u) mod 4, v) on (ℤ/4)², the probe walks and the Gaussian phases (exact). */
    monodromyAudit: () => clone(MATH.monodromyAudit()),
    /** Dπ_e at an integer coframe, Cl(1, 3) in the Weyl basis, Pati–Salam against so(10) weights (exact). */
    vierbeinCliffordSpin10Audit: () => clone(MATH.vierbeinCliffordSpin10Audit()),
    /** The 4096 states of V(K₁₆)³, the cells of K₁₆³, the hex anchors and B₁₂ (exact). */
    tripleKlein4096Audit: () => clone(MATH.tripleKlein4096Audit()),
    /** ∂₂ of a face-sign vector ε ∈ {−1, 0, 1}¹⁶ on 'klein' or 'torus'. */
    boundaryOf: (twist, eps) => MATH.boundaryOf(twist === 'torus' ? 'torus' : 'klein', eps),
    /** The text of the live readouts. */
    readouts
  });
  window.__VIZ_API__ = API;
  window.__KLEIN16_QG_LAB__ = API;
  window.TRV_THUMB = () => { cards.pick(FIRST); clock.pause(); clock.set(1); sc.view([VIEWS.trilogy[0], VIEWS.trilogy[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial(FIRST));
  booting = false;
  paint();
})();
