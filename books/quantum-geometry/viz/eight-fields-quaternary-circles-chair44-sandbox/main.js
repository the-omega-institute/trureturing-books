/* OMEGA//CHAIR44-8F · The binary field, the quaternary circles, the minimal arc body and the chair skeleton (§38.32)
   One rail λ ∈ [0, 1] and one choice per scene drive five scenes drawn as lit solids (kit.solid):
     sight      the binary frame (6 half-axis poles ±eᵢ) seen along a unit sightline n; λ lets the frame fall along −n
                onto the screen Π = n⊥ behind it: screenᵢ = eᵢ − nᵢn, |screenᵢ|² = 1 − nᵢ², Σ(1 − nᵢ²) = 2, Σnᵢ² = 1,
                and the open half-space n·x > 0 holds one pole per nonzero coordinate (1, 2 or 3 of the 6).
     circles    the readout sphere: 3 coordinate great circles cut at V = 6 poles into E = 12 quarter-arcs around
                F = 8 octants; λ runs an Euler circuit over the 12 arcs. Beside it the 64 = 4³ lattice: on (ℤ/4ℤ)³
                every vertex has 6 distinct neighbours (3072 coordinate symmetries, ordered-edge transitive); over 𝔽₄
                the 63 nonzero vectors fall into 21 projective lines of 3.
     polar      the tri-rectangular octant ℰ_1/8 and its inward polar: the triad bᵢ = (eᵢ + δ·1)/|·| with
                δ = 0.45(1 − λ); Δ* = Δ exactly at δ = 0, where det G₃ = 1 and Ω = π/2 sr equals the arc π/2 rad.
     chair      the 4 × 4 × 4 body: λ lifts out the corner {2, 3}³ (8 cells) and then explodes the remaining 56 cells
                into the central chair {1, 2}³ \ (2, 2, 2) and the 7 outer chairs O_ε \ (1 + ε).
     scale      B_L = [0, 2^L)³ \ [2^(L−1), 2^L)³ for L = 1..4 (7, 56, 448, 3584 cells); λ separates the 7 blocks of
                the quotient π_L = ⌊·/2^(L−1)⌋ onto the unit chair C₃, each fibre 8^(L−1) cells; Λ₇ shows the
                periodic tiling ℤ³ = C₃ ⊕ Λ₇, Λ₇ = {a + 2b + 4c ≡ 0 mod 7}.
   Exact values are computed on the page (BigInt fractions and integer enumeration, NUM); the λ transitions, the
   continuous obliquity δ and the free sightline are IEEE-754 floating point. Colours come from TRV.palette at every
   frame: cyan for lines and what stays, magenta for areas and what escapes, violet for axes and volumes, ink and dim
   for frames; amber only for the current choice and the handle. Probe: window.__VIZ_API__. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI, HALF_PI = PI / 2;
  const O3 = [0, 0, 0];
  const SCENES = ['sight', 'circles', 'polar', 'chair', 'scale'];
  const VIEWS = { circles: [-0.42, 0.36], polar: [-2.2, 0.5], chair: [-2.05, 0.44], scale: [-2.05, 0.44] };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUBS[+c] : c)).join('');
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const IX = (b, i) => `${b}<span class="ix">${i}</span>`;
  const LLINES = IX('𝓛', 'lines'), PPOINT = IX('𝓟', 'point'), CCEN = IX('C', 'center'), COUT = IX('C', 'outer,ε'), EOCT = IX('ℰ', '1/8');

  /* AUDIT-BEGIN · pure arithmetic: no DOM and no TRV, so this block can be evaluated on its own */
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
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qasc = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const Q0 = Q(0), Q1 = Q(1);
  const isqrt = (n) => { if (n < 2n) return n; let x = BigInt(Math.floor(Math.sqrt(Number(n)))); while (x * x > n) x--; while ((x + 1n) * (x + 1n) <= n) x++; return x; };
  const fdot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const fcross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const fnorm = (a) => { const l = Math.hypot(a[0], a[1], a[2]); return l > 0 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 0, 0]; };
  const facos = (c) => Math.acos(Math.max(-1, Math.min(1, c)));

  /* -- scene 1: sightlines -- */
  const SIGHTS = { e3: [0, 0, 1], e1: [1, 0, 0], e2: [0, 1, 0], p345: [3, 4, 0], p221: [2, 2, 1], p236: [2, 3, 6] };
  const SIGHT_KEYS = ['e3', 'e1', 'e2', 'p345', 'p221', 'p236', 'free'];
  /** Exact audit of an integer sightline v ≠ 0 (S = Σvⱼ²): screenᵢ = eᵢ − (vᵢ/S)v, |screenᵢ|² = 1 − vᵢ²/S, … */
  function sightExact(vec) {
    const w = vec.map((c) => BigInt(c)), S = w.reduce((s, c) => s + c * c, 0n);
    if (S === 0n) return null;
    const r = isqrt(S), square = r * r === S;
    const lon = w.map((c) => Q(c * c, S));
    const screen = [0, 1, 2].map((i) => [0, 1, 2].map((j) => qsub(Q(i === j ? 1 : 0), Q(w[i] * w[j], S))));
    const sq = screen.map((s) => s.reduce((a, c) => qadd(a, qmul(c, c)), Q0));
    const Lsum = sq.reduce(qadd, Q0), Psum = lon.reduce(qadd, Q0);
    const poles = [];
    for (let i = 0; i < 3; i++) { if (w[i] > 0n) poles.push(`+e${i + 1}`); else if (w[i] < 0n) poles.push(`-e${i + 1}`); }
    const parallelTo = [0, 1, 2].filter((i) => w.every((c, j) => (j === i ? c !== 0n : c === 0n)));
    const collapsed = [0, 1, 2].filter((i) => screen[i].every((c) => c.n === 0n));
    const others = parallelTo.length === 1 ? [0, 1, 2].filter((j) => j !== parallelTo[0]) : [];
    const keepOthers = others.every((j) => screen[j].every((c, m) => qeq(c, Q(j === m ? 1 : 0))));
    const othersOrth = others.length === 2 ? qeq(screen[others[0]].reduce((a, c, m) => qadd(a, qmul(c, screen[others[1]][m])), Q0), Q0) : null;
    return {
      exact: true, vector: vec.slice(), squareSum: String(S), unit: square ? w.map((c) => qasc(Q(c, r))) : null,
      screen: screen.map((s) => s.map(qasc)), screenSq: sq.map(qasc), longitudinal: lon.map(qasc),
      formulaOk: sq.every((s, i) => qeq(s, qsub(Q1, lon[i]))),
      orthogonalOk: screen.every((s) => qeq(s.reduce((a, c, j) => qadd(a, qmul(c, Q(w[j]))), Q0), Q0)),
      lines: qasc(Lsum), point: qasc(Psum), total: qasc(qadd(Lsum, Psum)),
      linesIsTwo: qeq(Lsum, Q(2)), pointIsOne: qeq(Psum, Q1),
      allUnit: sq.every((s) => qeq(s, Q1)), visiblePoles: poles, visibleCount: poles.length,
      nonzero: w.filter((c) => c !== 0n).length, collapsed: collapsed.map((i) => i + 1), parallelTo: parallelTo.map((i) => i + 1),
      collapseIffParallel: collapsed.length === parallelTo.length && collapsed.every((i, k) => i === parallelTo[k]),
      principal: parallelTo.length === 1, keepsOthers: parallelTo.length === 1 ? keepOthers : null, othersOrthogonal: othersOrth,
      f: { n: w.map((c) => Number(c) / Math.sqrt(Number(S))), screenSq: sq.map(qnum), longitudinal: lon.map(qnum) }
    };
  }
  /** Floating-point audit of a unit sightline (the free azimuth and elevation). */
  function sightFloat(nIn) {
    const n = fnorm(nIn), lon = n.map((c) => c * c);
    // Sum the other two squares to avoid cancellation near a principal axis.
    const sq = lon.map((_, i) => lon[(i + 1) % 3] + lon[(i + 2) % 3]);
    const screen = [0, 1, 2].map((i) => [0, 1, 2].map((j) => i === j ? sq[i] : -n[i] * n[j]));
    const poles = [];
    for (let i = 0; i < 3; i++) { if (n[i] > 1e-12) poles.push(`+e${i + 1}`); else if (n[i] < -1e-12) poles.push(`-e${i + 1}`); }
    const Ls = sq[0] + sq[1] + sq[2], Ps = lon[0] + lon[1] + lon[2];
    return {
      exact: false, vector: n, unit: null, screen, screenSq: sq, longitudinal: lon, lines: Ls, point: Ps, total: Ls + Ps,
      linesIsTwo: Math.abs(Ls - 2) < 1e-12, pointIsOne: Math.abs(Ps - 1) < 1e-12, allUnit: sq.every((s) => Math.abs(s - 1) < 1e-12),
      orthogonalOk: screen.every((s) => Math.abs(fdot(s, n)) < 1e-12), visiblePoles: poles, visibleCount: poles.length,
      nonzero: n.filter((c) => Math.abs(c) > 1e-12).length, f: { n, screenSq: sq, longitudinal: lon }
    };
  }
  /** Every integer sightline v ∈ {−3..3}³ \ 0 (342 vectors), exactly. */
  let SWEEP = null;
  function sightSweep() {
    if (SWEEP) return SWEEP;
    let total = 0, two = 0, one = 0, never = 0, orth = 0, vis = 0, iff = 0, formula = 0;
    const counts = { 1: 0, 2: 0, 3: 0 };
    for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) for (let z = -3; z <= 3; z++) {
      if (!x && !y && !z) continue;
      const a = sightExact([x, y, z]);
      total++; if (a.linesIsTwo) two++; if (a.pointIsOne) one++; if (!a.allUnit) never++; if (a.orthogonalOk) orth++;
      if (a.visibleCount === a.nonzero) vis++; if (a.collapseIffParallel) iff++; if (a.formulaOk) formula++;
      counts[a.visibleCount]++;
    }
    SWEEP = { total, linesTwo: two, pointOne: one, neverAllUnit: never, orthogonal: orth, visibleEqualsNonzero: vis, collapseIffParallel: iff, formula, visibleHistogram: counts };
    return SWEEP;
  }

  /* -- scene 2: the quaternary circles and the 64-vertex lattice -- */
  const POLES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const axisOf = (i) => i >> 1;
  const arcKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  const poleIndex = (axis, sign) => 2 * axis + (sign < 0 ? 1 : 0);
  /** Hierholzer's Euler circuit over the 12 quarter-arcs of the octahedral graph on the 6 poles, from +e₁. */
  function eulerCircuit() {
    const adj = POLES.map((_, i) => POLES.map((__, j) => j).filter((j) => axisOf(j) !== axisOf(i)));
    const used = new Set(), stack = [0], path = [];
    while (stack.length) {
      const v = stack[stack.length - 1], w = adj[v].find((x) => !used.has(arcKey(v, x)));
      if (w === undefined) path.push(stack.pop()); else { used.add(arcKey(v, w)); stack.push(w); }
    }
    return path.reverse();
  }
  const OCTS = [];
  for (const s3 of [1, -1]) for (const s2 of [1, -1]) for (const s1 of [1, -1]) OCTS.push([s1, s2, s3]);
  const octArcs = (o) => { const p = [poleIndex(0, o[0]), poleIndex(1, o[1]), poleIndex(2, o[2])]; return [arcKey(p[0], p[1]), arcKey(p[1], p[2]), arcKey(p[0], p[2])]; };
  const VERTS = { v000: [0, 0, 0], v123: [1, 2, 3], v333: [3, 3, 3], v201: [2, 0, 1] };
  const VERT_KEYS = Object.keys(VERTS);
  const qco = (k) => [k & 3, (k >> 2) & 3, (k >> 4) & 3];
  const qix = (c) => (c[0] & 3) + 4 * (c[1] & 3) + 16 * (c[2] & 3);
  /** The 6 single-step neighbours (±1 mod 4 in one coordinate), in the order (axis, +1), (axis, −1). */
  const qnb = (k) => { const c = qco(k), out = []; for (let i = 0; i < 3; i++) for (const s of [1, 3]) { const d = c.slice(); d[i] = (d[i] + s) & 3; out.push(qix(d)); } return out; };
  /* 𝔽₄ = {0, 1, ω, ω²} written 0, 1, 2, 3 (ω² = ω + 1; addition is XOR of the two bits) */
  const F4LOG = [null, 0, 1, 2], F4EXP = [1, 2, 3];
  const fmul = (a, b) => (a && b ? F4EXP[(F4LOG[a] + F4LOG[b]) % 3] : 0);
  /** The projective line {v, ωv, ω²v} of a nonzero v ∈ 𝔽₄³ (as lattice indices), or [] for 0. */
  const f4Line = (k) => (k === 0 ? [] : [1, 2, 3].map((s) => qix(qco(k).map((c) => fmul(s, c)))));
  let QCACHE = null;
  function quaternaryIsoAudit() {
    if (QCACHE) return QCACHE;
    // the sphere: V = 6 poles, E = 12 quarter-arcs, F = 8 octants; every arc borders exactly 2 octants
    const arcs = new Set();
    for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (axisOf(i) !== axisOf(j)) arcs.add(arcKey(i, j));
    const border = {}; for (const o of OCTS) for (const a of octArcs(o)) border[a] = (border[a] || 0) + 1;
    const circuit = eulerCircuit(), walked = new Set();
    for (let k = 1; k < circuit.length; k++) walked.add(arcKey(circuit[k - 1], circuit[k]));
    // (ℤ/4ℤ)³: degree, distinctness; the open grid {0..3}³ and the binary cube {0, 1}³ for comparison
    let deg6 = 0, distinct6 = 0;
    for (let k = 0; k < 64; k++) { const N = qnb(k), S = new Set(N); if (N.length === 6) deg6++; if (S.size === 6 && !S.has(k)) distinct6++; }
    const openDeg = [0, 0, 0, 0, 0, 0, 0];
    for (let k = 0; k < 64; k++) { const c = qco(k); openDeg[c.reduce((s, x) => s + (x > 0 ? 1 : 0) + (x < 3 ? 1 : 0), 0)]++; }
    // coordinate symmetries f(z)ⱼ = tⱼ ± z_σ⁻¹(ⱼ) (mod 4): count, bijectivity, adjacency, ordered-edge orbit
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    const adj = new Set(); for (let k = 0; k < 64; k++) for (const m of qnb(k)) adj.add(k * 64 + m);
    const maps = new Set(), orbit = new Set(), E1 = qix([1, 0, 0]);
    let bijective = 0, preserving = 0;
    for (const sg of perms) for (let fl = 0; fl < 8; fl++) for (let t = 0; t < 64; t++) {
      const tc = qco(t), f = new Array(64);
      for (let k = 0; k < 64; k++) { const z = qco(k), out = [0, 0, 0]; for (let j = 0; j < 3; j++) { const src = z[sg[j]]; out[j] = (tc[j] + (((fl >> j) & 1) ? (4 - src) & 3 : src)) & 3; } f[k] = qix(out); }
      maps.add(f.join(','));
      if (new Set(f).size === 64) bijective++;
      let ok = true;
      for (let k = 0; k < 64 && ok; k++) for (const m of qnb(k)) if (!adj.has(f[k] * 64 + f[m])) { ok = false; break; }
      if (ok) preserving++;
      orbit.add(f[0] * 64 + f[E1]);
    }
    // 𝔽₄³: projective lines and the order of GL(3, 𝔽₄) by counting matrices with nonzero determinant
    const lines = new Map();
    for (let k = 1; k < 64; k++) { const key = Math.min(...f4Line(k)); if (!lines.has(key)) lines.set(key, new Set()); lines.get(key).add(k); }
    const lineSizes = [...lines.values()].map((s) => s.size);
    let gl = 0;
    for (let m = 0; m < 262144; m++) {
      const e = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (m >> (2 * i)) & 3);
      const det = fmul(e[0], fmul(e[4], e[8]) ^ fmul(e[5], e[7])) ^ fmul(e[1], fmul(e[3], e[8]) ^ fmul(e[5], e[6])) ^ fmul(e[2], fmul(e[3], e[7]) ^ fmul(e[4], e[6]));
      if (det) gl++;
    }
    QCACHE = {
      sphere: { V: 6, E: arcs.size, F: OCTS.length, euler: 6 - arcs.size + OCTS.length, arcsPerOctant: 3, sharedTwice: Object.values(border).every((c) => c === 2), arcRadians: 'π/2' },
      eulerCircuit: { poles: circuit, arcs: circuit.length - 1, coversAll: walked.size === 12 && circuit[0] === circuit[circuit.length - 1] },
      z4: { vertices: 64, degree6: deg6, distinctNeighbours: distinct6, symmetries: maps.size, bijective, adjacencyPreserving: preserving, orderedEdges: 64 * 6, orderedEdgeOrbit: orbit.size, stabilizer: maps.size / orbit.size, groupOrderFormula: 8 * 8 * 8 * 6 },
      openGrid: { degreeHistogram: { 3: openDeg[3], 4: openDeg[4], 5: openDeg[5], 6: openDeg[6] } },
      binaryCube: { vertices: 8, degree: 3 },
      f4: { omegaSquared: fmul(2, 2) === 3 && (2 ^ 1) === 3, nonzero: 63, lines: lines.size, lineSizes: [...new Set(lineSizes)], check: lines.size * 3 + 1, glOrder: gl, glFormula: (64 - 1) * (64 - 4) * (64 - 16) },
      hexagrams: { count: 4 * 4 * 4, asTrigramPairs: 8 * 8 }
    };
    return QCACHE;
  }
  /** The neighbours and the 𝔽₄ line of one lattice vertex. */
  function vertexAudit(c) {
    const k = qix(c), N = qnb(k);
    return {
      vertex: qco(k), index: k, neighbours: N.map(qco), degree: new Set(N).size, wraps: N.map((m, i) => { const ax = i >> 1, a = qco(k)[ax], b = qco(m)[ax]; return Math.abs(a - b) === 3; }),
      f4Line: f4Line(k).map(qco), f4Zero: k === 0
    };
  }

  /* -- scene 3: the octant and its inward polar -- */
  const DELTA_MAX = 0.45;
  const clampDelta = (delta) => Math.min(DELTA_MAX, Math.max(0, Number(delta) || 0));
  function polarDualityAudit(delta) {
    const d = clampDelta(delta);
    const B = [0, 1, 2].map((i) => fnorm([0, 1, 2].map((j) => (i === j ? 1 : 0) + d)));
    const N = [0, 1, 2].map((i) => { let c = fnorm(fcross(B[(i + 1) % 3], B[(i + 2) % 3])); if (fdot(c, B[i]) < 0) c = c.map((x) => -x); return c; });
    const tp = fdot(B[0], fcross(B[1], B[2])), detG = tp * tp;
    const dq = Q(BigInt(Math.round(d * 1e6)), 1000000n), one = Q1, three = Q(3), two = Q(2);
    const num = qmul(qadd(one, qmul(three, dq)), qadd(one, qmul(three, dq)));
    const nrm2 = qadd(qadd(one, qmul(two, dq)), qmul(three, qmul(dq, dq)));
    const detExact = qdiv(num, qmul(nrm2, qmul(nrm2, nrm2)));
    const c = fdot(B[0], B[1]), side = facos(c);
    const angles = [0, 1, 2].map((i) => PI - facos(fdot(N[(i + 1) % 3], N[(i + 2) % 3])));
    const omega = angles[0] + angles[1] + angles[2] - PI;
    // The cross product retains the small angle when the dot product has rounded to one.
    const gap = Math.max(...[0, 1, 2].map((i) => Math.atan2(Math.hypot(...fcross(N[i], B[i])), fdot(N[i], B[i]))));
    const inside = [0, 1, 2].every((i) => [0, 1, 2].every((j) => fdot(N[j], N[i]) >= -1e-12));
    const E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], eq = (a, b) => a.every((x, i) => x === b[i]);
    const crossOk = eq(fcross(E[1], E[2]), E[0]) && eq(fcross(E[2], E[0]), E[1]) && eq(fcross(E[0], E[1]), E[2]);
    return {
      delta: d, deltaExact: qasc(dq), basis: B, normals: N, detG3: detG, detG3Exact: qasc(detExact), detG3ExactValue: qnum(detExact),
      cosSide: c, side, angles, solidAngle: omega, polarSides: angles.map((a) => PI - a), polarAngles: [side, side, side].map((a) => PI - a),
      // The triad is orthogonal only at zero tilt: distinct basis vectors have a positive dot product for d > 0.
      maxNormalGap: gap, normalsInside: inside, selfPolar: d === 0,
      atZero: { crossProducts: crossOk, detG3: 1, hodgeSigns: ['+', '−', '+'], solidAngle: 'π/2', arc: 'π/2', ratio: 1 }
    };
  }

  /* -- scene 4: the 56-cell superchair -- */
  /** Lean's cell s p: p ∈ [0, 2s)³ and not all three coordinates ≥ s. */
  const chairCell = (s, p) => p.every((x) => x >= 0 && x < 2 * s) && !p.every((x) => x >= s);
  /** Lean's place s i u: child 7 is translated by (s, s, s); child i ≠ 7 reflects u_j ↦ 4s − 1 − u_j where bit j of i is 1. */
  const place = (s, i, u) => (i === 7 ? u.map((x) => s + x) : u.map((x, j) => (((i >> j) & 1) ? 4 * s - 1 - x : x)));
  const PIECE_KEYS = ['all', 'c', '000', '100', '010', '110', '001', '101', '011'];
  const epsOf = (key) => key.split('').map(Number);
  const pieceIndex = (key) => (key === 'c' ? 7 : epsOf(key)[0] + 2 * epsOf(key)[1] + 4 * epsOf(key)[2]);
  /** The piece of a cell p ∈ {0..3}³: 'k' (the corner {2, 3}³), 'c' (the central chair) or the outer octant 'xyz'. */
  const pieceOf = (p) => (p.every((x) => x >= 2) ? 'k' : p.every((x) => x === 1 || x === 2) ? 'c' : p.map((x) => (x >= 2 ? 1 : 0)).join(''));
  const C3 = []; for (let z = 0; z < 2; z++) for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) if (!(x && y && z)) C3.push([x, y, z]);
  const pkey = (p) => p.join(',');
  function exposedFaces(cells) {
    const S = new Set(cells.map(pkey)); let f = 0;
    for (const c of cells) for (let a = 0; a < 3; a++) for (const s of [1, -1]) { const q = c.slice(); q[a] += s; if (!S.has(pkey(q))) f++; }
    return f;
  }
  /** The subdivision of C(2s) into 8 children placed by Lean's place, checked on the window [−1, 4s + 1)³. */
  function subdivisionCheck(s) {
    const hits = new Map(), cs = [];
    for (let z = 0; z < 2 * s; z++) for (let y = 0; y < 2 * s; y++) for (let x = 0; x < 2 * s; x++) if (chairCell(s, [x, y, z])) cs.push([x, y, z]);
    for (let i = 0; i < 8; i++) for (const u of cs) { const k = pkey(place(s, i, u)); hits.set(k, (hits.get(k) || 0) + 1); }
    let ok = 0, bad = 0, parent = 0;
    for (let z = -1; z < 4 * s + 1; z++) for (let y = -1; y < 4 * s + 1; y++) for (let x = -1; x < 4 * s + 1; x++) {
      const p = [x, y, z], inP = chairCell(2 * s, p), h = hits.get(pkey(p)) || 0;
      if (inP) parent++;
      if ((inP && h === 1) || (!inP && h === 0)) ok++; else bad++;
    }
    return { s, children: 8, childCells: cs.length, parentCells: parent, window: ok + bad, unique: bad === 0 };
  }
  let CHCACHE = null;
  function superchair56Audit() {
    if (CHCACHE) return CHCACHE;
    const cells = [];
    for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) cells.push([x, y, z]);
    const corner = cells.filter((p) => p.every((x) => x >= 2));
    const center = cells.filter((p) => p.every((x) => x === 1 || x === 2) && !p.every((x) => x === 2));
    const outer = {};
    for (const key of PIECE_KEYS.slice(2)) {
      const e = epsOf(key), h = e.map((b) => 1 + b);
      outer[key] = cells.filter((p) => p.every((x, j) => x >= 2 * e[j] && x < 2 * e[j] + 2) && !p.every((x, j) => x === h[j]));
    }
    const pieces = Object.assign({ c: center }, outer);
    const mult = cells.map((p) => Object.values(pieces).filter((ps) => ps.some((q) => pkey(q) === pkey(p))).length);
    const body = cells.filter((p) => !p.every((x) => x >= 2));
    const bodyMult = body.map((p) => mult[p[0] + 4 * p[1] + 16 * p[2]]);
    const same = (A, Bs) => A.length === Bs.length && A.every((p) => Bs.some((q) => pkey(q) === pkey(p)));
    const congruent = Object.entries(pieces).every(([key, ps]) => same(ps, C3.map((u) => place(1, pieceIndex(key), u))));
    CHCACHE = {
      cells: cells.length, corner: corner.length, body: body.length, center: center.length,
      outer: Object.fromEntries(Object.entries(outer).map(([k, v]) => [k, v.length])), pieces: Object.keys(pieces).length,
      multiplicityOne: bodyMult.filter((m) => m === 1).length, overlaps: bodyMult.filter((m) => m > 1).length, gaps: bodyMult.filter((m) => m === 0).length,
      cornerCovered: corner.filter((p) => mult[p[0] + 4 * p[1] + 16 * p[2]] > 0).length,
      innerCorners: PIECE_KEYS.slice(2).map((k) => epsOf(k).map((b) => 1 + b)), congruentToC3: congruent,
      sum: `1 × 7 + 7 × 7 = ${center.length + Object.values(outer).reduce((s, v) => s + v.length, 0)}`,
      c3: { cells: C3.length, exposedFaces: exposedFaces(C3) },
      subdivision: [subdivisionCheck(1), subdivisionCheck(2)]
    };
    return CHCACHE;
  }

  /* -- scene 5: B_L, the block quotient and the Λ₇ tiling -- */
  const weight = (p) => p[0] + 2 * p[1] + 4 * p[2];
  const mod7 = (x) => ((x % 7) + 7) % 7;
  const bits7 = (r) => [r % 2, (r >> 1) % 2, r >> 2];
  /** The unique (t, u) with t ∈ Λ₇, u ∈ C₃, t + u = p. */
  const tileOf = (p) => { const u = bits7(mod7(weight(p))); return { t: p.map((x, j) => x - u[j]), u }; };
  const scaleCache = new Map();
  function scaleQuotientAudit(Lin) {
    const L = Math.max(1, Math.min(4, Math.round(Number(Lin) || 2)));
    if (scaleCache.has(L)) return scaleCache.get(L);
    const h = 2 ** (L - 1), N = 2 * h, fib = new Map();
    let cells = 0, memOk = 0, memBad = 0;
    for (let z = -h; z < 3 * h; z++) for (let y = -h; y < 3 * h; y++) for (let x = -h; x < 3 * h; x++) {
      const p = [x, y, z], q = p.map((c) => Math.floor(c / h)), inB = chairCell(h, p), inC = chairCell(1, q);
      if (inB === inC) memOk++; else memBad++;
      if (inB) { cells++; const k = pkey(q); fib.set(k, (fib.get(k) || 0) + 1); }
    }
    const fibres = C3.map((q) => fib.get(pkey(q)) || 0);
    const r = {
      L, h, side: N, total: N ** 3, cells, expected: 7 * h ** 3, removed: h ** 3, fibres, fibreEach: h ** 3,
      fibresUniform: fibres.every((f) => f === h ** 3), surjective: fibres.every((f) => f > 0) && fib.size === 7,
      memberIff: memBad === 0, window: memOk + memBad, ratio: `${cells}/${N ** 3} = 7/8`
    };
    scaleCache.set(L, r);
    return r;
  }
  let LAMBDA7 = null;
  function lambda7Audit() {
    if (LAMBDA7) return LAMBDA7;
    let unique = 0, points = 0;
    for (let z = -7; z <= 7; z++) for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) {
      const p = [x, y, z]; let n = 0;
      for (const u of C3) if (mod7(weight(p.map((c, j) => c - u[j]))) === 0) n++;
      points++; if (n === 1) unique++;
    }
    const weights = C3.map(weight).sort((a, b) => a - b);
    // periods: v preserves the tiling iff weight(v) ≡ 0 (mod 7), checked for v ∈ [−3, 3]³ on p ∈ [0, 6]³
    let agree = 0, tested = 0;
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) for (let c = -3; c <= 3; c++) {
      const v = [a, b, c]; let keeps = true;
      for (let z = 0; z < 7 && keeps; z++) for (let y = 0; y < 7 && keeps; y++) for (let x = 0; x < 7; x++) {
        const p = [x, y, z], A = tileOf(p), Bt = tileOf(p.map((q, j) => q + v[j]));
        if (pkey(Bt.u) !== pkey(A.u) || pkey(Bt.t) !== pkey(A.t.map((q, j) => q + v[j]))) { keeps = false; break; }
      }
      tested++; if (keeps === (mod7(weight(v)) === 0)) agree++;
    }
    const seven = [7, 0, 0], basis = [[7, 0, 0], [-2, 1, 0], [-4, 0, 1]];
    const det = fdot(basis[0], fcross(basis[1], basis[2]));
    LAMBDA7 = {
      window: points, uniqueDecompositions: unique, c3Weights: weights, period: { v: seven, inLattice: mod7(weight(seven)) === 0, nonzero: true },
      periodsClassified: { tested, agree }, index: Math.abs(det), basis
    };
    return LAMBDA7;
  }
  /* AUDIT-END */

  /* ---------- state ---------- */
  const S = { scene: 'sight', lens: 'num', lam: 1, delta: 0, sight: 'e1', az: 0.62, el: 0.42, qmode: 'z4', vert: 'v123', pmode: 'polar', piece: 'all', explode: 1, level: 2, lat: 'bl' };
  const freeN = () => [Math.cos(S.el) * Math.cos(S.az), Math.cos(S.el) * Math.sin(S.az), Math.sin(S.el)];
  const sightNow = () => (S.sight === 'free' ? sightFloat(freeN()) : sightExact(SIGHTS[S.sight]));
  const deltaOf = (lam) => DELTA_MAX * (1 - clamp(lam, 0, 1));
  function model() {
    return { si: sightNow(), qi: quaternaryIsoAudit(), vx: vertexAudit(VERTS[S.vert]), po: polarDualityAudit(S.delta), ch: superchair56Audit(), sq: scaleQuotientAudit(S.level), l7: lambda7Audit() };
  }
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim, am: () => P.amber };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: -1.13, pitch: 0.51, wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  /** The h × h unit squares of the six faces of the axis-aligned cube [lo, lo + h·U]³ (offset by off), as quads. */
  function pushGridCube(m, lo, h, U) {
    for (let a = 0; a < 3; a++) for (const side of [0, 1]) {
      const b = (a + 1) % 3, c = (a + 2) % 3;
      for (let i = 0; i < h; i++) for (let j = 0; j < h; j++) {
        const V = (di, dj) => { const p = [0, 0, 0]; p[a] = lo[a] + side * h * U; p[b] = lo[b] + (i + di) * U; p[c] = lo[c] + (j + dj) * U; return p; };
        const k = m.vertices.length;
        m.vertices.push(V(0, 0), V(1, 0), V(1, 1), V(0, 1));
        m.faces.push(side ? [k, k + 1, k + 2, k + 3] : [k, k + 3, k + 2, k + 1]);
      }
    }
  }
  function wireBox(lo, hi, s) {
    const V = (a, b, d) => [a ? hi[0] : lo[0], b ? hi[1] : lo[1], d ? hi[2] : lo[2]];
    const loop = (d) => [V(0, 0, d), V(1, 0, d), V(1, 1, d), V(0, 1, d)];
    sc.line(loop(0), Object.assign({ close: true }, s)); sc.line(loop(1), Object.assign({ close: true }, s));
    for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) sc.line([V(a, b, 0), V(a, b, 1)], s);
  }
  const roleMeshes = () => ({ cy: mesh(), mg: mesh(), vi: mesh(), ik: mesh(), dm: mesh(), am: mesh() });
  function polyGroups(prefix, groups, edges, alpha) {
    for (const [role, m] of Object.entries(groups)) if (m.faces.length) sc.poly(`${prefix}-${role}`, m, { color: ROLE_COL[role](), edges: role === 'dm' ? false : edges, alpha });
  }
  const boxFit = (x0, x1, y0, y1, z0, z1) => { const out = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) out.push([x, y, z]); return out; };
  const spherePts = (c, r, n = 60) => Array.from({ length: n }, (_, k) => { const z = 1 - 2 * (k + 0.5) / n, rr = Math.sqrt(1 - z * z), a = k * 2.399963; return [c[0] + r * rr * Math.cos(a), c[1] + r * rr * Math.sin(a), c[2] + r * z]; });
  const slerpQ = (a, b, t) => v3.add(v3.scale(a, Math.cos(t * HALF_PI)), v3.scale(b, Math.sin(t * HALF_PI)));

  /* ---------- scene geometry (world units) ---------- */
  // sight: the screen is the plane n·x = −SCR_S, a disc of radius SCR_R; the eye arrow runs from 2.05n to 1.08n
  const SCR_S = 1.25, SCR_R = 1.5;
  /** A frame (u, w) of the screen n⊥ and a viewing direction 38° off n, as [yaw, pitch]. */
  function screenFrame(n) {
    const a = Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
    const u = fnorm(v3.sub(a, v3.scale(n, v3.dot(a, n)))), w = fnorm(v3.cross(n, u));
    return { u, w };
  }
  function viewFor(n) {
    const { u, w } = screenFrame(n), c = Math.cos(0.66), s = Math.sin(0.66);
    const d = fnorm(v3.add(v3.add(v3.scale(n, c), v3.scale(u, 0.8 * s)), v3.scale(w, 0.6 * s)));
    const pitch = Math.asin(clamp(d[2], -0.95, 0.95));
    return [Math.atan2(-d[0], -d[1]), pitch];
  }
  const sightUnit = () => sightNow().f.n;
  /** The axis that collapses most (largest nᵢ²): its moving tip carries the handle. */
  const mainAxis = () => { const n = sightUnit(); let k = 0; for (let i = 1; i < 3; i++) if (n[i] * n[i] > n[k] * n[k] + 1e-12) k = i; return k; };
  const tipAt = (i, lam, n) => { const e = [0, 0, 0]; e[i] = 1; return v3.sub(e, v3.scale(n, smooth(lam) * (n[i] + SCR_S))); };
  const siAnchor = (lam) => v3.add(tipAt(mainAxis(), lam, sightUnit()), v3.scale(sightUnit(), 0.06));
  // circles: the sphere about CS, the lattice about CL
  const CS = [-1.3, 0, 0], CL = [1.5, 0, 0], LG = 0.5;
  const latP = (c) => [CL[0] + (c[0] - 1.5) * LG, CL[1] + (c[1] - 1.5) * LG, CL[2] + (c[2] - 1.5) * LG];
  let CIRCUIT = null;
  const circuit = () => CIRCUIT || (CIRCUIT = eulerCircuit());
  /** The traveller of the Euler circuit at λ: [arc index, fraction of it]. */
  const travel = (lam) => { const m = 12 * clamp(lam, 0, 1), k = Math.min(11, Math.floor(m)); return [k, m >= 12 ? 1 : m - k]; };
  const ciAnchor = (lam) => { const C = circuit(), [k, f] = travel(lam); return v3.add(CS, v3.scale(slerpQ(POLES[C[k]], POLES[C[k + 1]], f), 1.04)); };
  // polar: the unit sphere about the origin
  const poAnchor = (basis) => v3.scale(basis[2], 1.09);
  // chair: cell p ∈ {0..3}³ at ((p + ½) − 2)·CU
  const CU = 0.5;
  const cellW = (p) => p.map((x) => (x + 0.5 - 2) * CU);
  const phases = (lam) => [smooth(clamp(2 * lam, 0, 1)), smooth(clamp(2 * lam - 1, 0, 1))];
  const LIFT = [0.42, 0.42, 1.1];
  function pieceOffset(key, lam) {
    const [lift, ex] = phases(lam), e = ex * S.explode;
    if (key === 'k') return v3.scale(LIFT, lift);
    if (key === 'c') return [0, 0, 0];
    const b = epsOf(key);
    return b.map((x) => (2 * x - 1) * 0.36 * e);
  }
  // The handle follows the full lift track so dragging can also reach the subdivision phase.
  const chAnchor = (lam) => v3.add(v3.add(cellW([2.5, 2.5, 3]), [0, 0, 0.32]), v3.scale(LIFT, lam));
  // scale: B_L in [−1, 1]³; block q moves by λ·0.42·(2q − 1)
  const scAnchor = (lam) => { const e = smooth(lam); return S.lat === 'l7' ? [1.08 + 0.45 * e, -1.08 - 0.45 * e, 1.15] : v3.add([1, 1, 1], v3.scale([1, 1, 1], 0.42 * e + 0.12)); };

  const FIT = {
    sight: () => {
      const n = sightUnit(), { u, w } = screenFrame(n), C = v3.scale(n, -SCR_S), out = spherePts(O3, 1.06, 40);
      for (let k = 0; k < 24; k++) { const a = TAU * k / 24; out.push(v3.add(C, v3.add(v3.scale(u, SCR_R * Math.cos(a)), v3.scale(w, SCR_R * Math.sin(a))))); }
      out.push(v3.scale(n, 2.1));
      return out;
    },
    circles: () => spherePts(CS, 1.08, 60).concat(boxFit(CL[0] - 0.95, CL[0] + 0.95, -0.95, 0.95, -0.95, 0.95)),
    polar: () => spherePts(O3, 1.1, 80),
    chair: () => boxFit(-1.5, 1.5, -1.5, 1.5, -1.45, 1.42).concat([v3.add(cellW([3.5, 3.5, 3.5]), v3.add(LIFT, [0.3, 0.3, 0.3]))]),
    scale: () => (S.lat === 'l7' ? boxFit(-1.55, 1.55, -1.55, 1.55, -1.5, 1.55) : boxFit(-1.5, 1.5, -1.5, 1.5, -1.5, 1.48).concat([[1.62, 1.62, 1.62]]))
  };
  const fitKey = () => `${S.scene}|${S.scene === 'sight' ? (S.sight === 'free' ? `${fix(S.az, 2)},${fix(S.el, 2)}` : S.sight) : S.scene === 'scale' ? `${S.level}${S.lat}` : ''}`;
  const fitCache = new Map();
  const fitPts = () => { const k = fitKey(); if (!fitCache.has(k)) { if (fitCache.size > 64) fitCache.clear(); fitCache.set(k, FIT[S.scene]()); } return fitCache.get(k); };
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
    const anchor = S.scene === 'sight' ? drawSight(Mx, at) : S.scene === 'circles' ? drawCircles(Mx, at) : S.scene === 'polar' ? drawPolar(Mx, at) : S.scene === 'chair' ? drawChair(Mx, at) : drawScale(Mx, at);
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

  const AX = ['e₁', 'e₂', 'e₃'];
  function fmtNonzero(value, digits = 3) {
    const fixed = fix(value, digits);
    return value > 0 && Number(fixed) === 0 ? mn(value.toExponential(2)) : fixed;
  }
  function exStr(si, key, i) {
    const value = si[key][i];
    return si.exact ? mn(value) : fmtNonzero(value);
  }
  /* -- scene 1: the binary frame and its screen -- */
  function drawSight(Mx, at) {
    const si = Mx.si, n = si.f.n, lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys';
    const { u, w } = screenFrame(n), C = v3.scale(n, -SCR_S);
    // the screen: an opaque lit disc perpendicular to n, behind the frame; a flat single-colour plate reads as one
    // flat tone, so a gentle radial ramp (dim → ink, at most 40 %) and a polar grid give it light and shade
    sc.surface('si-screen', (r, a) => v3.add(C, v3.add(v3.scale(u, r * Math.cos(a)), v3.scale(w, r * Math.sin(a)))), {
      u: [0, SCR_R], v: [0, TAU], nu: 6, nv: 72, colors: [P.dim, P.ink], value: (r) => r / SCR_R, range: [0, 2.5],
      grid: { every: [1, 6], color: P.ink, alpha: 0.42 }
    });
    sc.circle(C, n, SCR_R, { color: P.ink, width: 1.2, alpha: 0.7 });
    // the frame: three unit axes (ink), the negative half-axes (dashed) and the six poles
    for (let i = 0; i < 3; i++) {
      const ei = [0, 0, 0]; ei[i] = 1;
      sc.tube(`si-ax${i}`, [O3, ei], { r: 0.014, color: P.ink, glow: 0.15 });
      sc.line([O3, v3.scale(ei, -1)], { color: P.ink, width: 1, dash: [3, 4], alpha: 0.55 });
      for (const sg of [1, -1]) {
        const p = v3.scale(ei, sg), seen = sg * n[i] > 1e-12;
        sc.bead(p, { color: seen ? P.cyan : P.dim, r: seen ? 5.5 : 4, key: `pole${i}${sg}` });
        if (seen) sc.ring(p, { color: P.cyan, r: 9, normal: n, key: `seen${i}${sg}` });
      }
      at(ei, AX[i], 'raw c-ik backed small', 4, null, true);
    }
    // the sightline: the eye arrow towards the origin and the longitudinal ruler n₁² + n₂² + n₃² = 1 along n
    sc.arrow(v3.scale(n, 2.05), v3.scale(n, 1.1), { color: P.violet, width: 2.2, headSize: 11 });
    let acc = 0;
    for (let i = 0; i < 3; i++) {
      const l = si.f.longitudinal[i];
      if (l > 1e-6) sc.tube(`si-lon${i}`, [v3.scale(n, acc + 0.004), v3.scale(n, acc + l - 0.004)], { r: 0.02, color: i % 2 ? P.violet : P.magenta, glow: 0.3 });
      acc += l;
      if (acc < 1 - 1e-9) sc.bead(v3.scale(n, acc), { color: P.ink, r: 2.6 });
    }
    // the screen ruler Σ(1 − nᵢ²) = 2 along u at w = −1.1
    let accL = -1;
    const rul = (x) => v3.add(C, v3.add(v3.scale(u, x), v3.add(v3.scale(w, -1.1), v3.scale(n, 0.012))));
    for (let i = 0; i < 3; i++) {
      const l = si.f.screenSq[i];
      if (l > 1e-6) sc.tube(`si-rul${i}`, [rul(accL + 0.004), rul(accL + l - 0.004)], { r: 0.02, color: i % 2 ? P.violet : P.cyan, glow: 0.3 });
      accL += l;
    }
    // the shadow of the frame: each axis slides along −n by λ(nᵢ + s) and lands on the screen as eᵢ − nᵢn
    const base = v3.scale(n, -SCR_S * e);
    for (let i = 0; i < 3; i++) {
      const tip = tipAt(i, lam, n), len = v3.len(v3.sub(tip, base));
      const collapsed = si.exact ? si.collapsed.includes(i + 1) : si.screen[i].every((c) => c === 0);
      const lift = v3.scale(n, 0.01), shadow = [v3.add(base, lift), v3.add(tip, lift)];
      if (collapsed && e === 1) sc.bead(tip, { color: P.magenta, r: 6.5, key: `pt${i}` });
      else if (len > 0.03) sc.tube(`si-sh${i}`, shadow, { r: 0.022, color: P.cyan, glow: 0.35 });
      else if (len > 0) sc.line(shadow, { color: P.cyan, width: 2.2 });
      if (e > 0.02) sc.line([[i === 0 ? 1 : 0, i === 1 ? 1 : 0, i === 2 ? 1 : 0], tip], { color: P.magenta, width: 1, dash: [3, 3], alpha: 0.6 });
      if (e > 0.98) {
        const sq = exStr(si, 'screenSq', i);
        at(tip, collapsed ? (phys ? L(`${AX[i]} 缩成一点：波矢 k`, `${AX[i]} collapses to a point, the wavevector k`) : `|Π(${AX[i]})|² = 0 · ${L('一点', 'one point')}`) : `|Π(${AX[i]})|² = ${sq}`, collapsed ? 'raw c-mg backed small' : 'raw c-cy backed small', 8 - i, null);
      }
    }
    sc.bead(base, { color: P.ink, r: 3 });
    at(v3.scale(n, 2.05), phys ? L('观察者 · 视线 n', 'observer · sightline n') : `n = (${si.exact && si.unit ? si.unit.map(mn).join(', ') : n.map((x) => fix(x, 3)).join(', ')})`, 'raw c-vi backed small', 9, null);
    at(v3.scale(n, 0.55), `${PPOINT} = Σn${sub('ᵢ')}² = ${si.exact ? si.point : fix(si.point, 3)}`, 'raw c-mg backed small', 7, null);
    at(rul(0), `${LLINES} = Σ(1 − n${sub('ᵢ')}²) = ${si.exact ? si.lines : fix(si.lines, 3)}`, 'raw c-cy backed small', 7, [0, 1]);
    at(v3.add(C, v3.scale(w, SCR_R * 0.92)), phys ? L('观察屏：两条横向偏振线', 'the screen: two transverse polarization lines') : 'Π = n⊥', 'raw c-ik backed small', 5, null);
    at(v3.scale(n, -0.15), L(`看见 ${si.visibleCount} / 6 个极点`, `${si.visibleCount} of 6 poles in view`), 'raw c-cy backed small', 6, null);
    return siAnchor(lam);
  }

  /* -- scene 2: the twelve quarter-arcs and the 64-vertex lattice -- */
  function drawCircles(Mx, at) {
    const lam = clamp(S.lam, 0, 1), phys = S.lens === 'phys', { D } = camAxes(), Cc = circuit(), [k, f] = travel(lam);
    // the eight octant patches: those facing away are opaque, those facing the viewer are glass
    OCTS.forEach((o, i) => {
      const cen = fnorm(o), front = v3.dot(cen, D) > 0.2, even = o.filter((x) => x < 0).length % 2 === 0;
      sc.surface(`ci-oct${i}`, (ph, th) => v3.add(CS, v3.scale([o[0] * Math.sin(th) * Math.cos(ph), o[1] * Math.sin(th) * Math.sin(ph), o[2] * Math.cos(th)], 0.985)), {
        u: [0, HALF_PI], v: [0, HALF_PI], nu: 14, nv: 14, color: even ? P.magenta : P.dim, alpha: front ? 0.16 : 1, grid: front ? false : { every: [7, 7], color: P.ink, alpha: 0.25 }
      });
    });
    // the twelve quarter-arcs: walked ones (cyan tubes), the current one partly, the rest thin ink
    const walked = new Set();
    for (let a = 0; a < 12; a++) {
      const p = POLES[Cc[a]], q = POLES[Cc[a + 1]], done = a < k || (a === k && f >= 1);
      const upto = done ? 1 : a === k ? f : 0;
      if (done) walked.add(arcKey(Cc[a], Cc[a + 1]));
      const pts = (t0, t1) => Array.from({ length: 17 }, (_, j) => v3.add(CS, v3.scale(slerpQ(p, q, t0 + (t1 - t0) * j / 16), 1.004)));
      if (upto > 0.01) sc.tube(`ci-arc${a}`, pts(0, upto), { r: 0.02, color: P.cyan, glow: 0.35 });
      if (upto < 0.99) sc.line(pts(upto, 1), { color: P.ink, width: 1.2, alpha: 0.6 });
    }
    POLES.forEach((p, i) => sc.bead(v3.add(CS, v3.scale(p, 1.004)), { color: P.violet, r: 5, key: `pole${i}` }));
    const closed = OCTS.filter((o) => octArcs(o).every((a) => walked.has(a))).length;
    const E = walked.size;
    at(v3.add(CS, [0, 0, -1.12]), `V = 6 · E = ${E} · F = ${closed}${E === 12 ? ' · V − E + F = 2' : ''}`, 'raw c-cy backed small', 9, [0, 1]);
    at(v3.add(CS, [0, 0, 1.08]), phys ? L('三个正交圆 = 12 段四分弧', 'three orthogonal circles = 12 quarter-arcs') : '4 × 3 = 12 · 90°', 'raw c-cy backed small', 7, [0, -1]);
    at(v3.add(CS, fnorm([1, 1, 1])), phys ? L('8 个卦限 = 8 个场', '8 octants = 8 fields') : 'F = 8 · 8 × 3/2 = 12', 'raw c-mg backed small', 6, null);
    // the lattice: 64 small cells, the current vertex (amber), its 6 neighbours (cyan) or its 𝔽₄ line (violet)
    const vx = Mx.vx, sel = vx.index, z4 = S.qmode === 'z4';
    const nbSet = new Set(qnb(sel)), lineSet = new Set(f4Line(sel)), g = roleMeshes();
    for (let m = 0; m < 64; m++) {
      const c = qco(m), p = latP(c);
      if (m === sel) pushBox(g.am, p, 0.085);
      else if (z4 && nbSet.has(m)) pushBox(g.cy, p, 0.075);
      else if (!z4 && lineSet.has(m)) pushBox(g.vi, p, 0.075);
      else if (!z4 && m === 0) pushBox(g.ik, p, 0.06);
      else pushBox(g.dm, p, 0.05);
    }
    polyGroups('ci-lat', g, P.ink);
    for (let a = 0; a < 3; a++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const A = [0, 0, 0], B = [0, 0, 0], b = (a + 1) % 3, c = (a + 2) % 3;
      A[a] = 0; B[a] = 3; A[b] = B[b] = i; A[c] = B[c] = j;
      sc.line([latP(A), latP(B)], { color: P.ink, width: 0.8, alpha: 0.22 });
    }
    const sp = latP(vx.vertex);
    if (z4) {
      vx.neighbours.forEach((nc, i) => {
        const q = latP(nc);
        if (!vx.wraps[i]) sc.tube(`ci-nb${i}`, [sp, q], { r: 0.014, color: P.cyan, glow: 0.3 });
        else {
          // A curved seam link shows the wrap step 3 ↔ 0.
          const ax = i >> 1, out = [0, 0, 0]; out[ax] = vx.vertex[ax] === 3 ? 1 : -1;
          const bulge = v3.add(v3.scale(v3.add(sp, q), 0.5), v3.add(v3.scale(out, 0), v3.scale(fnorm(v3.cross(out, [0.3, 0.5, 0.8])), 0.42)));
          const pts = Array.from({ length: 21 }, (_, j) => { const t = j / 20; return v3.add(v3.add(v3.scale(sp, (1 - t) * (1 - t)), v3.scale(bulge, 2 * t * (1 - t))), v3.scale(q, t * t)); });
          sc.tube(`ci-nb${i}`, pts, { r: 0.01, color: P.cyan, glow: 0.25 });
        }
      });
      at(sp, `(${vx.vertex.join(', ')}) · ${L('度', 'degree')} ${vx.degree}`, 'raw c-cy backed small', 10, [0.4, -1]);
    } else {
      if (!vx.f4Zero) vx.f4Line.forEach((c, i) => { const q = latP(c); if (i) sc.line([sp, q], { color: P.violet, width: 1.6, dash: [4, 3] }); });
      at(sp, vx.f4Zero ? L('0：不在任何射影线上（21 × 3 + 1）', '0: on no projective line (21 × 3 + 1)') : `{v, ωv, ω²v} · ${L('21 条线之一', 'one of 21 lines')}`, 'raw c-vi backed small', 10, [0.4, -1]);
    }
    at([CL[0], CL[1], CL[2] - 0.98], phys ? L('64 卦 = 8 个耦合场', '64 hexagrams = 8 coupled fields') : (z4 ? '(ℤ/4ℤ)³ · 64 × 6' : '𝔽₄³ · 21 × 3 + 1 = 64'), 'raw c-ik backed small', 7, [0, 1]);
    return ciAnchor(lam);
  }

  /* -- scene 3: the octant, its inward polar and the Hodge star -- */
  const hodgeTiltLabel = () => L('b₁ × b₂ 偏离 b₃', 'b₁ × b₂ tilts away from b₃');
  const triPatch = (Bs, r) => (s, t) => v3.scale(fnorm(v3.add(v3.scale(Bs[0], 1 - s), v3.scale(v3.add(v3.scale(Bs[1], 1 - t), v3.scale(Bs[2], t)), s))), r);
  const arcPts = (a, b, r, n = 24) => { const ang = facos(v3.dot(a, b)), out = []; for (let j = 0; j <= n; j++) { const t = j / n, s0 = Math.sin((1 - t) * ang), s1 = Math.sin(t * ang), sn = Math.sin(ang) || 1; out.push(v3.scale(ang < 1e-9 ? a : v3.add(v3.scale(a, s0 / sn), v3.scale(b, s1 / sn)), r)); } return out; };
  function drawPolar(Mx, at) {
    const po = Mx.po, B = po.basis, N = po.normals, phys = S.lens === 'phys', hodge = S.pmode === 'hodge';
    sc.surface('po-ball', (ph, th) => [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)], { u: [0, TAU], v: [0, PI], nu: 64, nv: 40, color: P.dim, grid: { every: [4, 5], color: P.ink, alpha: 0.24 } });
    // Δ* (magenta) under Δ (cyan); at δ = 0 the two coincide and only the dashed magenta boundary shows on top
    sc.surface('po-dual', triPatch(N, 1.004), { u: [0, 1], v: [0, 1], nu: 18, nv: 18, color: P.magenta });
    sc.surface('po-tri', triPatch(B, 1.009), { u: [0, 1], v: [0, 1], nu: 18, nv: 18, color: P.cyan });
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3;
      sc.tube(`po-arc${i}`, arcPts(B[i], B[j], 1.012), { r: 0.012, color: P.cyan, glow: 0.3 });
      sc.line(arcPts(N[i], N[j], 1.018), { color: P.magenta, width: 1.8, dash: [5, 4] });
    }
    for (let i = 0; i < 3; i++) {
      sc.bead(v3.scale(B[i], 1.012), { color: P.cyan, r: 5.5, key: `b${i}` });
      sc.bead(v3.scale(N[i], 1.018), { color: P.magenta, r: 4.5, key: `n${i}` });
      if (!hodge) {
        sc.line([O3, v3.scale(B[i], 0.985)], { color: P.ink, width: 1, alpha: 0.5 });
      }
    }
    const coin = po.selfPolar;
    if (hodge) {
      // the bivector bⱼ ∧ bₖ (magenta parallelogram) and its dual bⱼ × bₖ (violet) against bᵢ (cyan)
      for (let i = 0; i < 3; i++) {
        const j = (i + 1) % 3, kk = (i + 2) % 3, cr = v3.cross(B[j], B[kk]), sgn = v3.dot(cr, B[i]) < 0 ? -1 : 1;
        sc.fan([O3, v3.scale(B[j], 0.62), v3.scale(v3.add(B[j], B[kk]), 0.62), v3.scale(B[kk], 0.62)], { fill: P.magenta, alpha: 0.22, color: P.magenta, width: 1, strokeAlpha: 0.7 });
        sc.arrow(O3, v3.scale(cr, sgn * 0.98), { color: P.violet, width: 2.4, headSize: 10 });
        sc.arrow(O3, v3.scale(B[i], 0.98), { color: P.cyan, width: 1.6, headSize: 8, alpha: 0.85 });
      }
      at(v3.scale(fnorm([1, 1, 0]), 0.62), coin ? `★e₃ = e₁ ∧ e₂ · e₁ × e₂ = e₃` : hodgeTiltLabel(), 'raw c-mg backed small', 9, [0, 1]);
      at(v3.scale(B[2], 1.0), coin ? 'det G₃ = 1' : `det G₃ ≈ ${fix(po.detG3, 3)}`, 'raw c-vi backed small', 10, [0.3, -1]);
    } else {
      at(v3.scale(fnorm(v3.add(v3.add(B[0], B[1]), B[2])), 1.02), coin ? (phys ? L('边界即体：Δ* = Δ', 'boundary is bulk: Δ* = Δ') : `${EOCT}* = ${EOCT}`) : 'Δ ⊊ Δ*', 'raw c-cy backed small', 10, [0.3, -1]);
      at(v3.scale(N[0], 1.03), coin ? 'n₁ = b₁ = e₁' : 'n₁ ≠ b₁', 'raw c-mg backed small', 8, null);
      at(v3.scale(B[1], 1.03), 'b₂', 'raw c-cy backed small', 5, null, true);
      at(v3.scale(B[2], 1.03), 'b₃', 'raw c-cy backed small', 5, null, true);
    }
    const measures = coin ? 'Ω = π/2 sr · a = π/2 rad' : `Ω ≈ ${fix(po.solidAngle, 3)} sr · a ≈ ${fix(po.side, 3)} rad`;
    at([0, 0, -1.08], `δ = ${fmtNonzero(po.delta)} · ${measures}`, 'raw c-ik backed small', 7, [0, 1]);
    return poAnchor(B);
  }

  /* -- scene 4: the 56-cell superchair -- */
  function drawChair(Mx, at) {
    const lam = clamp(S.lam, 0, 1), phys = S.lens === 'phys', g = roleMeshes(), [lift, ex] = phases(lam);
    for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const p = [x, y, z], key = pieceOf(p), c = v3.add(cellW(p), pieceOffset(key, lam));
      const role = key === 'k' ? 'mg' : (S.piece !== 'all' && key === S.piece) ? 'am' : key === 'c' ? 'vi' : 'cy';
      pushBox(g[role], c, CU * 0.44);
    }
    polyGroups('ch', g, P.ink);
    // the ghost of the lifted corner at its home
    if (lift > 0.05) wireBox(cellW([1.5, 1.5, 1.5]).map((v) => v - 0.02), cellW([3.5, 3.5, 3.5]).map((v) => v + 0.02), { color: P.magenta, width: 1, dash: [3, 3], alpha: 0.6 * lift });
    const kTop = v3.add(cellW([2.5, 2.5, 3.5]), pieceOffset('k', lam));
    at(kTop, phys ? L('1/8 可见角：广义相对论扇区（MODEL）', 'the visible 1/8 corner: the GR sector (MODEL)') : `${IX('O', '1,1,1')} = {2, 3}³ · 8`, 'raw c-mg backed small', 10, [0.4, -1]);
    if (ex > 0.3) {
      at(cellW([1.5, 1.5, 1.5]), `${CCEN} = {1, 2}³ \\ (2, 2, 2) · 7`, 'raw c-vi backed small', 8, [-1, 0.2]);
      at(v3.add(cellW([0, 0, 0.5]), pieceOffset('000', lam)), `${COUT} = ${IX('O', 'ε')} \\ (1 + ε) · 7 × 7`, 'raw c-cy backed small', 8, [-0.6, 0.8]);
      at(v3.add(cellW([3.5, 0, 0]), pieceOffset('100', lam)), phys ? L('7/8 自相似母体', 'the self-similar 7/8 body') : '1 × 7 + 7 × 7 = 56', 'raw c-cy backed small', 7, [1, 0.6]);
    } else at(cellW([0, 0, 0]), L('4 × 4 × 4 = 64 = 8 × 8', '4 × 4 × 4 = 64 = 8 × 8'), 'raw c-ik backed small', 6, [-0.6, 0.8]);
    if (S.piece !== 'all') {
      const ps = [];
      for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if (pieceOf([x, y, z]) === S.piece) ps.push(v3.add(cellW([x, y, z]), pieceOffset(S.piece, lam)));
      const cen = v3.scale(ps.reduce((s, p) => v3.add(s, p), O3), 1 / ps.length);
      at(cen, S.piece === 'c' ? L('中心椅 · 7 格', 'central chair · 7 cells') : `ε = (${epsOf(S.piece).join(', ')}) · 7`, 'raw c-ik backed small', 11, [0.6, -1]);
    }
    return chAnchor(lam);
  }

  /* -- scene 5: B_L → C₃ and the Λ₇ tiling -- */
  const L7COL = ['cy', 'vi', 'mg'];
  function drawScale(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys';
    if (S.lat === 'l7') {
      // the window {0..3}³ coloured by the Λ₇ translate of C₃ that covers each cell
      const g = roleMeshes(), classes = new Map();
      for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        const p = [x, y, z], { t } = tileOf(p), k = pkey(t);
        if (!classes.has(k)) classes.set(k, { idx: classes.size, t, cells: [] });
        classes.get(k).cells.push(p);
      }
      for (const cl of classes.values()) {
        const cen = v3.scale(cl.cells.reduce((s, p) => v3.add(s, cellW(p)), O3), 1 / cl.cells.length), off = v3.scale(fnorm(cen), 0.32 * e);
        const role = cl.t.every((x) => x === 0) ? 'am' : L7COL[cl.idx % 3];
        for (const p of cl.cells) pushBox(g[role], v3.add(cellW(p), off), CU * 0.44);
      }
      polyGroups('sl7', g, P.ink);
      at(v3.add(cellW([0.5, 0.5, 0]), v3.scale(fnorm(cellW([0.5, 0.5, 0.5])), 0.32 * e)), L('C₃ + 0', 'C₃ + 0'), 'raw c-ik backed small', 10, [-0.6, 0.8]);
      at(cellW([3.5, 0, 3.5]), phys ? L('无浮雕的 C₃ 可周期铺满', 'bare C₃ tiles periodically') : 'ℤ³ = C₃ ⊕ Λ₇ · a + 2b + 4c ≡ 0 (7)', 'raw c-cy backed small', 9, [0.6, -1]);
      at(cellW([3.5, 3.5, 0]), L(`窗口里 ${classes.size} 个平移副本 · 周期 (7, 0, 0)`, `${classes.size} translates in the window · period (7, 0, 0)`), 'raw c-ik backed small', 6, [0.6, 0.8]);
      return scAnchor(lam);
    }
    const sq = Mx.sq, h = sq.h, U = 2 / sq.side, g = roleMeshes();
    C3.forEach((q) => {
      const off = v3.scale(q.map((b) => 2 * b - 1), 0.42 * e), lo = v3.add(q.map((b) => -1 + b * h * U), off);
      const role = (q[0] + q[1] + q[2]) % 2 ? 'vi' : 'cy';
      pushGridCube(g[role], lo, h, U);
    });
    polyGroups(`sc-L${sq.L}`, g, P.ink);
    const ghostLo = v3.add([0, 0, 0], v3.scale([1, 1, 1], 0.42 * e)), ghostHi = v3.add(ghostLo, [1, 1, 1]);
    wireBox(ghostLo, ghostHi, { color: P.magenta, width: 1, dash: [3, 3], alpha: 0.75 });
    at(v3.add(ghostHi, [0, 0, 0.02]), phys ? L(`挖去的 1/8：${sq.removed} 格`, `the removed 1/8: ${sq.removed} cells`) : `[2${sup(sq.L - 1)}, 2${sup(sq.L)})³ · ${sq.removed}`, 'raw c-mg backed small', 9, [0.5, -1]);
    const q0 = v3.add([-0.5, -0.5, -1], v3.scale([-1, -1, -1], 0.42 * e));
    at(q0, e > 0.5 ? `π${sub(sq.L)}${L(' 的每根纤维', ': every fibre')} ${sq.fibreEach} = 8${sup(sq.L - 1)}` : `|B${sub(sq.L)}| = ${sq.cells} = 7 · 8${sup(sq.L - 1)}`, 'raw c-cy backed small', 10, [-0.5, 0.9]);
    at(v3.add([0.5, -0.5, 0.5], v3.scale([1, -1, 1], 0.42 * e)), phys ? L('任何尺度都是同一把 7 格椅子', 'the same 7-cell chair at every scale') : `π${sub(sq.L)}(B${sub(sq.L)}) = C₃`, 'raw c-ik backed small', 7, [1, 0]);
    return scAnchor(lam);
  }
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = (n) => String(n).split('').map((c) => SUP[+c] || c).join('');

  /* ---------- the handle (λ) ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'sight' ? siAnchor(lam) : S.scene === 'circles' ? ciAnchor(lam) : S.scene === 'polar' ? poAnchor(polarDualityAudit(deltaOf(lam)).basis) : S.scene === 'chair' ? chAnchor(lam) : scAnchor(lam));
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
    sight: (phys) => [['cy', phys ? L('两条横向线（偏振）', 'two transverse lines (polarizations)') : L('屏上的投影 Π(eᵢ) · 可见极点', 'screen images Π(eᵢ) · poles in view')], ['mg', phys ? L('纵向一点（波矢）', 'the longitudinal point (wavevector)') : L('纵向分量 nᵢ²', 'longitudinal parts nᵢ²')], ['vi', L('视线 n', 'sightline n')], ['dm', L('观察屏 · 背面的极点', 'screen · poles out of view')]],
    circles: () => [['cy', L('走过的四分弧 · 6 个邻居', 'walked quarter-arcs · 6 neighbours')], ['mg', L('卦限（棋盘着色）', 'octants (checkerboard)')], ['vi', S.qmode === 'z4' ? L('6 个极点', '6 poles') : L('极点 · 𝔽₄ 射影线', 'poles · 𝔽₄ line')], ['am', L('当前顶点', 'current vertex')]],
    polar: () => (S.pmode === 'hodge'
      ? [['cy', 'bᵢ'], ['mg', 'bⱼ ∧ bₖ'], ['vi', 'bⱼ × bₖ'], ['dm', L('单位球', 'unit sphere')]]
      : [['cy', L('Δ：顶点 bᵢ', 'Δ: vertices bᵢ')], ['mg', L('内向极集 Δ*：顶点 nᵢ', 'inward polar Δ*: vertices nᵢ')], ['dm', L('单位球', 'unit sphere')]]),
    chair: (phys) => [['mg', phys ? L('1/8 可见角（MODEL）', 'visible 1/8 corner (MODEL)') : '{2, 3}³ · 8'], ['vi', L('中心椅 · 7', 'central chair · 7')], ['cy', L('7 把外椅 · 49', '7 outer chairs · 49')]].concat(S.piece !== 'all' ? [['am', L('当前选中', 'selected')]] : []),
    scale: () => (S.lat === 'l7'
      ? [['cy', L('Λ₇ 平移副本（三色轮换）', 'Λ₇ translates (three colours in turn)')], ['am', 'C₃ + 0']]
      : [['cy', L('纤维（q 的位和为偶）', 'fibres (even bit sum of q)')], ['vi', L('纤维（位和为奇）', 'fibres (odd bit sum)')], ['mg', L('挖去的 1/8', 'the removed 1/8')]])
  };
  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fix(v, 3) : two;
  };
  const roundsToPolarEnd = (t, label) => S.scene === 'polar' && (t < 1 || S.delta > 0) && Number(label) === 1;
  const fmtRailProgress = (t) => {
    const label = fmtProg(t);
    return roundsToPolarEnd(t, label) ? `≈ ${label}` : label;
  };
  const lamNote = (lam, zh, en) => {
    if (lam <= 0) return L(` · λ = 0：${zh}`, ` · λ = 0: ${en}`);
    const label = fmtProg(lam), rounded = roundsToPolarEnd(lam, label);
    if (lam >= 1 && !rounded) return '';
    const progress = `λ ${rounded ? '≈' : '='} ${label}`;
    return L(` · ${progress}（MODEL 过渡画面）`, ` · ${progress} (MODEL transition)`);
  };
  const HUD_TAG = {
    sight: ['§38.32.1 · 手工推导与 NUM', '§38.32.1 · derivation and NUM'], circles: ['§38.32.2 · 手工推导与 NUM', '§38.32.2 · derivation and NUM'],
    polar: ['§38.32.2 · 手工推导、NUM 与文献', '§38.32.2 · derivation, NUM and literature'], chair: ['§38.32.3 · NUM 与 MODEL', '§38.32.3 · NUM and MODEL'], scale: ['§38.32.3 · NUM', '§38.32.3 · NUM']
  };
  const sightName = () => (S.sight === 'free' ? L('自由视线', 'free sightline') : { e3: 'e₃ = (0, 0, 1)', e1: 'e₁ = (1, 0, 0)', e2: 'e₂ = (0, 1, 0)', p345: '(3/5, 4/5, 0)', p221: '(2/3, 2/3, 1/3)', p236: '(2/7, 3/7, 6/7)' }[S.sight]);
  function hudText(Mx) {
    const phys = S.lens === 'phys', lam = clamp(S.lam, 0, 1);
    let big, sub2;
    if (S.scene === 'sight') {
      const si = Mx.si, sq = [0, 1, 2].map((i) => exStr(si, 'screenSq', i));
      big = `${LLINES} + ${PPOINT} = 2 + 1 = 3`;
      sub2 = phys ? L(`沿 ${sightName()} 看：一点是波矢，两线是横向偏振；从来看不全，总量守恒`, `along ${sightName()}: the point is the wavevector, the lines the transverse polarizations; never the whole, always conserved`)
        : `n = ${sightName()} · |Π(eᵢ)|² = (${sq.join(', ')}) · ${L('可见极点', 'poles in view')} ${si.visibleCount}/6`;
      sub2 += lamNote(lam, '框架还在三维里', 'the frame still in 3D');
    } else if (S.scene === 'circles') {
      const [k, f] = travel(lam), E = Math.min(12, k + (f >= 1 ? 1 : 0));
      big = S.qmode === 'z4' ? `4 × 3 = 12 · 4³ = 64 · ${L('度', 'degree')} 6` : '4 × 3 = 12 · (4³ − 1)/(4 − 1) = 21';
      sub2 = phys ? L('四进制三圆：64 卦是 8 个耦合场，每个卦都各向同性', 'three quaternary circles: 64 hexagrams are 8 coupled fields, isotropic at every hexagram')
        : (S.qmode === 'z4' ? `V − E + F = 6 − 12 + 8 = 2 · (D₄)³ ⋊ S₃ = 3072 · ${L('欧拉回路已走', 'Euler circuit walked')} ${E}/12` : `|GL(3, 𝔽₄)| = 63 · 60 · 48 = 181,440 · 21 × 3 + 1 = 64`);
    } else if (S.scene === 'polar') {
      const po = Mx.po, det = fix(po.detG3, 4);
      const approx = det === '1.0000' ? '' : ` (≈ ${det})`;
      big = po.selfPolar ? `${EOCT}* = ${EOCT} · det G₃ = 1 · Ω = π/2 sr = π/2 rad` : `δ = ${fmtNonzero(po.delta)} · Δ* ≠ Δ · det G₃ &lt; 1${approx}`;
      if (phys) sub2 = L('只有正交三元组让边界与体合一（在 O(3) 下唯一）', 'only the orthonormal triad makes boundary and bulk one (unique up to O(3))');
      else if (S.pmode === 'hodge') sub2 = po.selfPolar ? 'e₁ = e₂ × e₃ · e₂ = e₃ × e₁ · e₃ = e₁ × e₂ · ★eᵢ = eⱼ ∧ eₖ' : hodgeTiltLabel();
      else {
        const gap = fmtNonzero(po.maxNormalGap * (180 / PI), 2);
        const measures = po.selfPolar ? `${gap}° · Ω = π/2 sr` : `≈ ${gap}° · Ω ≈ ${fix(po.solidAngle, 4)} sr`;
        sub2 = `${L('n 与 b 的最大夹角', 'largest angle between n and b')} ${measures}`;
      }
      sub2 += lamNote(lam, '三元组倾斜 δ = 0.45', 'the triad tilted by δ = 0.45');
    } else if (S.scene === 'chair') {
      big = '64 = 8 + 56 · 56 = 1 × 7 + 7 × 7';
      sub2 = phys ? L('挖走 1/8 的可见角，剩下的 7/8 仍是同一把椅子（MODEL）；浮雕版 Chair44 是文献结果', 'lift out the visible 1/8 corner and the remaining 7/8 is the same chair (MODEL); the relief-decorated Chair44 is a literature result')
        : `${L('重数', 'multiplicity')} 1 ${L('覆盖', 'on')} ${Mx.ch.multiplicityOne}/56 · ${L('重叠', 'overlaps')} ${Mx.ch.overlaps} · ${L('空隙', 'gaps')} ${Mx.ch.gaps} · ${L('无标骨架 C₃', 'bare skeleton C₃')}`;
      sub2 += lamNote(lam, '母立方体完整', 'the mother cube is whole');
    } else {
      const sq = Mx.sq;
      if (S.lat === 'l7') {
        big = 'ℤ³ = C₃ ⊕ Λ₇ · [ℤ³ : Λ₇] = 7';
        sub2 = phys ? L('无浮雕的椅子可周期铺满；Chair44 的浮雕才强制非周期（文献结果）', 'the bare chair tiles periodically; only the Chair44 reliefs force aperiodicity (literature result)') : `${L('窗口 [−7, 7]³ 中唯一分解', 'unique decompositions in [−7, 7]³')} ${Mx.l7.uniqueDecompositions}/${Mx.l7.window} · (7, 0, 0) ∈ Λ₇`;
      } else {
        big = `L = ${sq.L}: 8${sup(sq.L)} = ${sq.total} → |B${sub(sq.L)}| = ${sq.cells} = 7 · 8${sup(sq.L - 1)}`;
        sub2 = phys ? L('每个尺度挖去 1/8，余下的 7/8 粗粒化回同一把 7 格椅子', 'remove 1/8 at any scale and the 7/8 coarse-grains back to the same 7-cell chair') : `π${sub(sq.L)} = ⌊·/${sq.h}⌋ · ${L('纤维', 'fibres')} ${sq.fibres.join(', ')}`;
      }
      sub2 += lamNote(lam, '块还挨在一起', 'the blocks still touch');
    }
    $('hudTag').innerHTML = phys ? L('§38.32 · MODEL 读法', '§38.32 · MODEL reading') : L(...HUD_TAG[S.scene]);
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene](phys).map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    sight: ['横向与纵向的迹', 'Transverse and longitudinal traces'], circles: ['四分弧 · 卦 · 度', 'Quarter-arcs · hexagrams · degree'],
    polar: ['格拉姆行列式 det G₃', 'The Gram determinant det G₃'], chair: ['角 + 体', 'Corner + body'], scale: ['|B_L| = 7 · 8^(L−1)', '|B_L| = 7 · 8^(L−1)']
  };
  const NOTES_RO = {
    sight: ['六条有理视线用 BigInt 精确分数：屏幕向量 eᵢ − (vᵢ/S)v、它们的模方、与 v 的正交、两条迹与可见极点逐个算出；{−3..3}³ 的 342 条整数视线逐条核对。自由视线是浮点（不是精确值）。', 'The six rational sightlines use exact BigInt fractions: the screen vectors eᵢ − (vᵢ/S)v, their squared lengths, orthogonality to v, both traces and the poles in view; all 342 integer sightlines in {−3..3}³ are checked one by one. The free sightline is floating point (not exact).'],
    circles: ['V、E、F 与每段弧被两个卦限共享由枚举得出；(ℤ/4ℤ)³ 的 64 个顶点各自的 6 个邻居、3072 个坐标变换（双射、保相邻、有序边轨道 384）逐个核对；𝔽₄³ 的射影线与 GL(3, 𝔽₄) 的阶由穷举 4⁹ 个矩阵的行列式得出。', 'V, E, F and the two octants on each arc are enumerated; the 6 neighbours of each of the 64 vertices of (ℤ/4ℤ)³ and the 3072 coordinate maps (bijective, adjacency-preserving, ordered-edge orbit 384) are checked one by one; the projective lines of 𝔽₄³ and the order of GL(3, 𝔽₄) come from the determinants of all 4⁹ matrices.'],
    polar: ['det G₃ = (1 + 3δ)²/(1 + 2δ + 3δ²)³ 在 δ 取到 10⁻⁶ 的有理数上精确计算；内向法向、内角、吉拉尔立体角与 Δ* 的顶点是否落在 Δ 里用浮点核对；δ = 0 时的叉积用整数。', 'det G₃ = (1 + 3δ)²/(1 + 2δ + 3δ²)³ is exact at δ rounded to a rational with denominator 10⁶; the inward normals, the angles, the Girard solid angle and whether the vertices of Δ* lie in Δ are floating point; the cross products at δ = 0 are integers.'],
    chair: ['64 个格子逐个归入角块、中心椅与 7 把外椅，数出每格被几把椅子覆盖；每把椅子与 Lean 的 place(1, i, C₃) 逐格比对；s = 1、2 时的八子细分在窗口内逐点核对唯一性。', 'Each of the 64 cells is assigned to the corner, the central chair or one of the 7 outer chairs, and the chairs covering each cell are counted; every chair is compared cell by cell with Lean’s place(1, i, C₃); the eight-child subdivision for s = 1, 2 is checked for uniqueness at every point of a window.'],
    scale: ['当前 L 在窗口 [−h, 3h)³ 里逐点核对 p ∈ B_L ⟺ π_L(p) ∈ C₃，并数出 7 根纤维；Λ₇ 在 [−7, 7]³ 的 3375 个点上核对唯一分解，在 [−3, 3]³ 上核对周期恰是 Λ₇。', 'For the current L every point of the window [−h, 3h)³ is checked for p ∈ B_L ⟺ π_L(p) ∈ C₃, and the 7 fibres are counted; Λ₇ is checked for unique decomposition at the 3375 points of [−7, 7]³, and its periods on [−3, 3]³.']
  };
  const FORMULA = {
    sight: '|eᵢ − nᵢn|² = 1 − nᵢ² · Σ(1 − nᵢ²) = 3 − 1 = 2 · Σnᵢ² = 1',
    circles: 'V − E + F = 6 − 12 + 8 = 2 · deg = 2 × 3 = 6 · 63/3 = 21',
    polar: 'det G₃ = (1 + 3δ)²/(1 + 2δ + 3δ²)³ · Ω = α + β + γ − π',
    chair: '{0..3}³ \\ {2, 3}³ = ({1, 2}³ \\ (2, 2, 2)) ⊔ ⨆<span class="ix">ε</span> (O<span class="ix">ε</span> \\ (1 + ε))',
    scale: '|B_L| = 8^L − 8^(L−1) · π_L = ⌊·/2^(L−1)⌋ · a + 2b + 4c ≡ 0 (7)'
  };
  const CTL_NOTES = {
    sight: ['λ 让框架沿 −n 落到观察屏上。右上角换视线；选“自由”后可用方位角与仰角滑块。', 'λ lets the frame fall along −n onto the screen. Top right, choose the sightline; with “free”, use the azimuth and elevation sliders.'],
    circles: ['λ 沿欧拉回路走完 12 段四分弧。右上角换 ℤ/4ℤ 或 𝔽₄ 读法与当前顶点。', 'λ walks the Euler circuit over the 12 quarter-arcs. Top right, switch between the ℤ/4ℤ and 𝔽₄ readings and choose the vertex.'],
    polar: ['λ 把倾斜量 δ = 0.45(1 − λ) 收到 0：δ 滑块与时间轴联动。右上角换极对偶或霍奇星。', 'λ brings the tilt δ = 0.45(1 − λ) down to 0; the δ slider follows the rail. Top right, switch between polar duality and the Hodge star.'],
    chair: ['λ 前半程提起角块，后半程拆开 8 把椅子；“拆开幅度”滑块调间距。右上角高亮一把椅子。', 'The first half of λ lifts the corner, the second half separates the 8 chairs; the spread slider sets the gaps. Top right, highlight one chair.'],
    scale: ['λ 把 7 个块分开，显出粗粒化 π_L。右上角选尺度 L 或 Λ₇ 周期铺砌。', 'λ separates the 7 blocks to show the coarse-graining π_L. Top right, choose the scale L or the Λ₇ periodic tiling.']
  };
  const PILLS = {
    sight: () => '<strong>2 + 1 = 3</strong>',
    circles: () => (S.qmode === 'z4' ? '<strong>12 · 64 · 6</strong>' : '<strong>21 × 3 + 1</strong>'),
    polar: () => (Mx0().po.selfPolar ? '<strong>Δ* = Δ</strong>' : `det G₃ ≈ <strong>${fix(Mx0().po.detG3, 3)}</strong>`),
    chair: () => '<strong>8 + 56</strong>',
    scale: () => (S.lat === 'l7' ? '<strong>C₃ ⊕ Λ₇</strong>' : `<strong>${Mx0().sq.total} → ${Mx0().sq.cells}</strong>`)
  };
  let LASTMX = null;
  const Mx0 = () => LASTMX || model();
  /* the 8 × 8 grid (64 = 4³ = 8 × 8) */
  const gridEl = $('grid64'), gridRow = gridEl.closest('.gridrow');
  const badges = Array.from({ length: 64 }, (_, k) => { const b = document.createElement('span'); b.className = 'b'; b.textContent = String(k); gridEl.appendChild(b); return b; });
  function drawGrid(Mx) {
    let label = '', list = '', cls = () => 'dm', txt = (k) => String(k), show = true;
    if (S.scene === 'circles') {
      const sel = Mx.vx.index, nb = new Set(qnb(sel)), ln = new Set(f4Line(sel));
      cls = (k) => (k === sel ? 'ik on sel' : S.qmode === 'z4' ? (nb.has(k) ? 'cy on' : 'dm') : (ln.has(k) ? 'vi on' : k === 0 ? 'ik' : 'dm'));
      txt = (k) => qco(k).join('');
      label = S.qmode === 'z4' ? L('64 个顶点 (x, y, z) ∈ (ℤ/4ℤ)³（序号 x + 4y + 16z）：框 = 当前，青 = 6 个邻居', 'the 64 vertices (x, y, z) ∈ (ℤ/4ℤ)³ (index x + 4y + 16z): frame = current, cyan = its 6 neighbours')
        : L('同一 64 格读作 𝔽₄³（0, 1, 2, 3 = 0, 1, ω, ω²）：紫 = 当前顶点的射影线 {v, ωv, ω²v}', 'the same 64 read as 𝔽₄³ (0, 1, 2, 3 = 0, 1, ω, ω²): violet = the projective line {v, ωv, ω²v} of the current vertex');
      list = S.qmode === 'z4' ? `${L('邻居', 'neighbours')}: ${Mx.vx.neighbours.map((c) => c.join('')).join(', ')}` : (Mx.vx.f4Zero ? L('0 不在任何射影线上', '0 lies on no projective line') : `${L('射影线', 'line')}: ${Mx.vx.f4Line.map((c) => c.join('')).join(', ')}`);
    } else if (S.scene === 'chair') {
      cls = (k) => { const p = qco(k), key = pieceOf(p); return key === 'k' ? 'mg on' : (S.piece !== 'all' && key === S.piece) ? 'ik on sel' : key === 'c' ? 'vi on' : 'cy'; };
      txt = (k) => { const key = pieceOf(qco(k)); return key === 'k' ? '×' : key === 'c' ? 'C' : key; };
      label = L('64 个格子 (x, y, z)（序号 x + 4y + 16z）：× = 角块 {2, 3}³，C = 中心椅，其余写外椅的 ε', 'the 64 cells (x, y, z) (index x + 4y + 16z): × = the corner {2, 3}³, C = the central chair, otherwise the ε of the outer chair');
      list = `8 + 7 + 7 × 7 = 64 · ${L('重数为 1', 'multiplicity 1')}: ${Mx.ch.multiplicityOne}/56`;
    } else if (S.scene === 'scale' && (S.lat === 'l7' || S.level === 2)) {
      if (S.lat === 'l7') {
        const keys = [];
        cls = (k) => { const t = pkey(tileOf(qco(k)).t); if (!keys.includes(t)) keys.push(t); const i = keys.indexOf(t); return t === '0,0,0' ? 'ik on sel' : ['cy', 'vi', 'mg'][i % 3]; };
        txt = (k) => String(mod7(weight(qco(k))));
        label = L('窗口 {0..3}³ 的 64 格：数字是 (x + 2y + 4z) mod 7，即该格在 C₃ 里的位置；颜色按所属的 Λ₇ 平移副本', 'the 64 cells of {0..3}³: the number is (x + 2y + 4z) mod 7, the position of the cell in C₃; colour by the Λ₇ translate');
        list = `C₃ ${L('的权', 'weights')}: ${Mx.l7.c3Weights.join(', ')}`;
      } else {
        cls = (k) => { const q = qco(k).map((x) => x >> 1); return q.every((b) => b === 1) ? 'mg' : (q[0] + q[1] + q[2]) % 2 ? 'vi on' : 'cy on'; };
        txt = (k) => { const q = qco(k).map((x) => x >> 1); return q.every((b) => b === 1) ? '×' : String(weight(q)); };
        label = L('L = 2 的 64 格：数字是 π₂(p) = ⌊p/2⌋ 在 C₃ 中的权 q₁ + 2q₂ + 4q₃，× = 挖去的 1/8', 'the 64 cells for L = 2: the number is the weight q₁ + 2q₂ + 4q₃ of π₂(p) = ⌊p/2⌋ in C₃, × = the removed 1/8');
        list = `${L('每根纤维', 'each fibre')} 8 · 7 × 8 = 56`;
      }
    } else show = false;
    gridRow.hidden = !show;
    if (!show) return;
    badges.forEach((b, k) => { b.className = `b ${cls(k)}`; const t = txt(k); if (b.textContent !== t) b.textContent = t; });
    $('roGridLabel').innerHTML = label; $('roGrid').innerHTML = list;
  }
  function drawText(Mx) {
    const si = Mx.si, qi = Mx.qi, vx = Mx.vx, po = Mx.po, ch = Mx.ch, sq = Mx.sq, l7 = Mx.l7;
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'sight') { key = `${si.exact ? si.lines : fix(si.lines, 6)} + ${si.exact ? si.point : fix(si.point, 6)}`; ksub = ` · ${L('可见极点', 'poles in view')} ${si.visibleCount}/6 · ${L('三轴全为单位长', 'all three unit')} ${si.allUnit ? '✓' : '✗'}`; }
    else if (S.scene === 'circles') { key = `${qi.sphere.E} · 64 · 6`; ksub = ` · χ = ${qi.sphere.euler} · ${qi.z4.symmetries}`; }
    else if (S.scene === 'polar') { key = po.selfPolar ? '1' : `≈ ${fix(po.detG3, 5)}`; ksub = ` · δ = ${fmtNonzero(po.delta)} · Δ* ${po.selfPolar ? '=' : '≠'} Δ`; }
    else if (S.scene === 'chair') { key = `${ch.corner} + ${ch.body}`; ksub = ` · ${ch.sum}`; }
    else { key = S.lat === 'l7' ? `[ℤ³ : Λ₇] = ${l7.index}` : `${sq.cells} = 7 · ${sq.fibreEach}`; ksub = S.lat === 'l7' ? ` · ${l7.uniqueDecompositions}/${l7.window}` : ` · L = ${sq.L}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    drawGrid(Mx);
    const nStr = si.exact && si.unit ? `(${si.unit.map(mn).join(', ')})` : `(${si.f.n.map((x) => fix(x, 3)).join(', ')})`;
    $('roSight').innerHTML = `n = ${nStr} · |Π(eᵢ)|² = (${[0, 1, 2].map((i) => exStr(si, 'screenSq', i)).join(', ')}) · nᵢ² = (${[0, 1, 2].map((i) => exStr(si, 'longitudinal', i)).join(', ')}) · ${LLINES} = ${si.exact ? si.lines : fix(si.lines, 6)} · ${PPOINT} = ${si.exact ? si.point : fix(si.point, 6)} · ${L('可见', 'in view')} ${si.visiblePoles.map(mn).join(' ') || '—'} · ${si.exact ? L('精确', 'exact') : L('浮点', 'floating point')}`;
    $('roCircles').innerHTML = `V = ${qi.sphere.V}, E = ${qi.sphere.E}, F = ${qi.sphere.F}, χ = ${qi.sphere.euler} · ${L('度 6', 'degree 6')}: ${qi.z4.degree6}/64 · ${L('坐标变换', 'coordinate maps')} ${qi.z4.symmetries} · ${L('有序边轨道', 'ordered-edge orbit')} ${qi.z4.orderedEdgeOrbit}/384 · ${L('开格度数', 'open grid degrees')} 3:${qi.openGrid.degreeHistogram[3]}, 4:${qi.openGrid.degreeHistogram[4]}, 5:${qi.openGrid.degreeHistogram[5]}, 6:${qi.openGrid.degreeHistogram[6]} · 𝔽₄: ${qi.f4.lines} × 3 + 1 = ${qi.f4.check} · |GL(3, 𝔽₄)| = ${qi.f4.glOrder.toLocaleString('en-US')} · v = (${vx.vertex.join(', ')})`;
    const determinant = po.selfPolar ? '= 1' :
      `≈ ${fix(po.detG3, 6)} (${L('精确分数', 'exact fraction')} ${po.detG3Exact} ${L('对应量化值', 'at quantized')} δ = ${po.deltaExact})`;
    const measure = (value) => po.selfPolar ? '= π/2' : `≈ ${fix(value, 4)}`;
    $('roPolar').innerHTML = `δ = ${fmtNonzero(po.delta, 4)} · det G₃ ${determinant} · ${L('边', 'side')} ${measure(po.side)} · ${L('角', 'angle')} ${measure(po.angles[0])} · Ω ${measure(po.solidAngle)} sr · Δ* ${po.selfPolar ? '=' : '≠'} Δ · ${L('δ = 0 的叉积', 'cross products at δ = 0')} ${po.atZero.crossProducts ? '✓' : '✗'}`;
    $('roChair').innerHTML = `${ch.cells} = ${ch.corner} + ${ch.body} · ${ch.sum} · ${L('重数 1', 'multiplicity 1')} ${ch.multiplicityOne}/56 · ${L('重叠', 'overlaps')} ${ch.overlaps} · ${L('空隙', 'gaps')} ${ch.gaps} · ≅ C₃ ${ch.congruentToC3 ? '✓' : '✗'} · C₃: ${ch.c3.cells} ${L('格', 'cells')}, ${ch.c3.exposedFaces} ${L('个外露面', 'exposed faces')} · ${L('细分', 'subdivision')} s = 1, 2 ${ch.subdivision.every((s) => s.unique) ? '✓' : '✗'}`;
    $('roScale').innerHTML = `L = ${sq.L}: ${sq.total} − ${sq.removed} = ${sq.cells} · ${L('纤维', 'fibres')} ${sq.fibres.join(', ')} · p ∈ B ⟺ π(p) ∈ C₃ ${sq.memberIff ? '✓' : '✗'} · Λ₇: ${l7.uniqueDecompositions}/${l7.window} · ${L('周期', 'periods')} ${l7.periodsClassified.agree}/${l7.periodsClassified.tested} · [ℤ³ : Λ₇] = ${l7.index}`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = S.lens === 'phys' ? '<span class="zh">八场读法</span><span class="en">EIGHT-FIELD READING</span>' : '<span class="zh">精确算术透镜</span><span class="en">EXACT ARITHMETIC LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam); fDelta.set(po.delta); fAz.set(S.az); fEl.set(S.el); fEx.set(S.explode);
    document.querySelectorAll('#ctlPanel .field[data-for]').forEach((f) => { f.hidden = !(f.dataset.for === S.scene && (S.scene !== 'sight' || S.sight === 'free')); });
    syncChoiceButtons();
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const sw = sightSweep(), qi = quaternaryIsoAudit(), p0 = polarDualityAudit(0), p45 = polarDualityAudit(DELTA_MAX), ch = superchair56Audit(), l7 = lambda7Audit();
    const sl = [1, 2, 3, 4].map(scaleQuotientAudit), rows = SIGHT_KEYS.slice(0, 6).map((k) => sightExact(SIGHTS[k]));
    const zh = {
      sight: `六条有理视线的屏幕模方 ${rows.map((r) => `(${r.screenSq.join(', ')})`).join('、')}，横向迹都等于 ${rows.every((r) => r.linesIsTwo) ? '2' : '（核对失败）'}、纵向迹都等于 ${rows.every((r) => r.pointIsOne) ? '1' : '（核对失败）'}，可见极点 ${rows.map((r) => r.visibleCount).join('、')} 个；{−3..3}³ 的 ${sw.total} 条整数视线中 ${sw.linesTwo} 条横向迹为 2、${sw.pointOne} 条纵向迹为 1、${sw.neverAllUnit} 条不使三轴同为单位长、${sw.visibleEqualsNonzero} 条的可见极点数等于非零坐标数、${sw.collapseIffParallel} 条“缩点当且仅当平行于轴”成立`,
      circles: `球面 V = ${qi.sphere.V}、E = ${qi.sphere.E}、F = ${qi.sphere.F}，V − E + F = ${qi.sphere.euler}，每段弧${qi.sphere.sharedTwice ? '恰被 2 个卦限共享' : '共享核对失败'}，欧拉回路走过 ${qi.eulerCircuit.arcs} 段${qi.eulerCircuit.coversAll ? '、每段一次' : ''}；(ℤ/4ℤ)³ 的 ${qi.z4.degree6}/64 个顶点度为 6、${qi.z4.distinctNeighbours}/64 个的 6 个邻居两两不同；坐标变换 ${qi.z4.symmetries} 个（双射 ${qi.z4.bijective}、保相邻 ${qi.z4.adjacencyPreserving}），有序边轨道 ${qi.z4.orderedEdgeOrbit}/${qi.z4.orderedEdges}；开格 {0..3}³ 的度数分布 ${qi.openGrid.degreeHistogram[3]}、${qi.openGrid.degreeHistogram[4]}、${qi.openGrid.degreeHistogram[5]}、${qi.openGrid.degreeHistogram[6]}（度 3、4、5、6）；𝔽₄³ 有 ${qi.f4.lines} 条射影线、每条 ${qi.f4.lineSizes.join('/')} 个非零向量，GL(3, 𝔽₄) 的阶由穷举得 ${qi.f4.glOrder}（公式 ${qi.f4.glFormula}）`,
      polar: `δ = 0 时 det G₃ = ${p0.detG3}、Δ* ${p0.selfPolar ? '=' : '≠'} Δ、Ω = ${fix(p0.solidAngle, 6)}（π/2 = ${fix(HALF_PI, 6)}）、边 ${fix(p0.side, 6)}，叉积 ${p0.atZero.crossProducts ? '成立' : '不成立'}；δ = 0.45 时 det G₃ ≈ ${p45.detG3ExactValue.toFixed(6)}（精确 ${p45.detG3Exact}）、n 与 b 的最大夹角 ${fix(p45.maxNormalGap * 180 / PI, 3)}°、Δ* ${p45.selfPolar ? '=' : '≠'} Δ`,
      chair: `64 格 = ${ch.corner} + ${ch.body}，中心椅 ${ch.center} 格，7 把外椅各 ${[...new Set(Object.values(ch.outer))].join('/')} 格；56 格中 ${ch.multiplicityOne} 格重数为 1、重叠 ${ch.overlaps}、空隙 ${ch.gaps}；8 把椅子${ch.congruentToC3 ? '都等于' : '不都等于'} Lean 的 place(1, i, C₃)；C₃ 有 ${ch.c3.exposedFaces} 个外露单位面；s = 1、2 的八子细分在 ${ch.subdivision.map((s) => s.window).join('、')} 个窗口点上${ch.subdivision.every((s) => s.unique) ? '都唯一' : '核对失败'}`,
      scale: `L = 1..4：|B_L| = ${sl.map((r) => r.cells).join('、')}，纤维各 ${sl.map((r) => r.fibreEach).join('、')} 格${sl.every((r) => r.fibresUniform && r.surjective && r.memberIff) ? '，π_L 满射、成员判据逐点成立' : '，核对失败'}；Λ₇：[−7, 7]³ 的 ${l7.window} 个点中 ${l7.uniqueDecompositions} 个唯一分解，C₃ 的权 ${l7.c3Weights.join('、')}，[−3, 3]³ 的 ${l7.periodsClassified.tested} 个平移中 ${l7.periodsClassified.agree} 个“保持平铺 ⟺ 属于 Λ₇”成立，指数 ${l7.index}`
    };
    const en = {
      sight: `the screen squares of the six rational sightlines are ${rows.map((r) => `(${r.screenSq.join(', ')})`).join(', ')}, every transverse trace is ${rows.every((r) => r.linesIsTwo) ? '2' : '(check failed)'} and every longitudinal trace ${rows.every((r) => r.pointIsOne) ? '1' : '(check failed)'}, with ${rows.map((r) => r.visibleCount).join(', ')} poles in view; of the ${sw.total} integer sightlines in {−3..3}³, ${sw.linesTwo} have transverse trace 2, ${sw.pointOne} longitudinal trace 1, ${sw.neverAllUnit} leave not all three axes of unit length, ${sw.visibleEqualsNonzero} show as many poles as nonzero coordinates, and ${sw.collapseIffParallel} collapse an axis exactly when parallel to it`,
      circles: `the sphere has V = ${qi.sphere.V}, E = ${qi.sphere.E}, F = ${qi.sphere.F} and V − E + F = ${qi.sphere.euler}; each arc ${qi.sphere.sharedTwice ? 'borders exactly 2 octants' : 'fails the sharing check'}, and the Euler circuit walks ${qi.eulerCircuit.arcs} arcs${qi.eulerCircuit.coversAll ? ', each once' : ''}; ${qi.z4.degree6}/64 vertices of (ℤ/4ℤ)³ have degree 6 and ${qi.z4.distinctNeighbours}/64 have 6 distinct neighbours; there are ${qi.z4.symmetries} coordinate maps (${qi.z4.bijective} bijective, ${qi.z4.adjacencyPreserving} adjacency-preserving) and the ordered-edge orbit has ${qi.z4.orderedEdgeOrbit} of ${qi.z4.orderedEdges}; the open grid {0..3}³ has degrees ${qi.openGrid.degreeHistogram[3]}, ${qi.openGrid.degreeHistogram[4]}, ${qi.openGrid.degreeHistogram[5]}, ${qi.openGrid.degreeHistogram[6]} (degree 3, 4, 5, 6); 𝔽₄³ has ${qi.f4.lines} projective lines of ${qi.f4.lineSizes.join('/')} nonzero vectors each, and counting gives |GL(3, 𝔽₄)| = ${qi.f4.glOrder} (formula ${qi.f4.glFormula})`,
      polar: `at δ = 0, det G₃ = ${p0.detG3}, Δ* ${p0.selfPolar ? '=' : '≠'} Δ, Ω = ${fix(p0.solidAngle, 6)} (π/2 = ${fix(HALF_PI, 6)}) and the side is ${fix(p0.side, 6)}, and the cross products ${p0.atZero.crossProducts ? 'hold' : 'fail'}; at δ = 0.45, det G₃ ≈ ${p45.detG3ExactValue.toFixed(6)} (exactly ${p45.detG3Exact}), the largest angle between n and b is ${fix(p45.maxNormalGap * 180 / PI, 3)}° and Δ* ${p45.selfPolar ? '=' : '≠'} Δ`,
      chair: `64 cells = ${ch.corner} + ${ch.body}; the central chair has ${ch.center} cells and each of the 7 outer chairs ${[...new Set(Object.values(ch.outer))].join('/')}; of the 56 cells ${ch.multiplicityOne} have multiplicity 1, with ${ch.overlaps} overlaps and ${ch.gaps} gaps; all 8 chairs ${ch.congruentToC3 ? 'equal' : 'do not all equal'} Lean’s place(1, i, C₃); C₃ has ${ch.c3.exposedFaces} exposed unit faces; the eight-child subdivision for s = 1, 2 is ${ch.subdivision.every((s) => s.unique) ? 'unique' : 'not unique'} at ${ch.subdivision.map((s) => s.window).join(' and ')} window points`,
      scale: `for L = 1..4, |B_L| = ${sl.map((r) => r.cells).join(', ')} with fibres of ${sl.map((r) => r.fibreEach).join(', ')} cells${sl.every((r) => r.fibresUniform && r.surjective && r.memberIff) ? '; π_L is onto and the membership criterion holds at every point' : '; the check fails'}; Λ₇: ${l7.uniqueDecompositions} of the ${l7.window} points of [−7, 7]³ decompose uniquely, the weights of C₃ are ${l7.c3Weights.join(', ')}, and for ${l7.periodsClassified.agree} of ${l7.periodsClassified.tested} shifts in [−3, 3]³ “preserves the tiling ⟺ lies in Λ₇” holds; index ${l7.index}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.innerHTML = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    sight: () => ['每根轴：青 = 屏上长度² 1 − nᵢ²，品红 = 纵深² nᵢ²；Σ 列 = 2 + 1', 'Per axis: cyan = screen length² 1 − nᵢ², magenta = depth² nᵢ²; the Σ column = 2 + 1'],
    circles: () => ['顶点的度：青 = (ℤ/4ℤ)³ 循环格，暗 = 开格 {0..3}³，品红 = 二进 {0, 1}³', 'Vertex degrees: cyan = the cyclic lattice (ℤ/4ℤ)³, dim = the open grid {0..3}³, magenta = the binary cube {0, 1}³'],
    polar: () => ['随倾斜 δ：紫 det G₃，品红 Ω/(π/2)，青 边长/(π/2)', 'Against the tilt δ: violet det G₃, magenta Ω/(π/2), cyan side/(π/2)'],
    chair: () => ['各块的格数：品红 角块，紫 中心椅，青 7 把外椅', 'Cells per piece: magenta corner, violet central chair, cyan the 7 outer chairs'],
    scale: () => ['log₈ 格数：暗 8^L，青 |B_L| = 7·8^(L−1)，紫 纤维 8^(L−1)', 'log₈ of cell counts: dim 8^L, cyan |B_L| = 7·8^(L−1), violet fibre 8^(L−1)']
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [42, 12, 10, 22], sn = S.scene;
    $('plotTitle').innerHTML = L(...PLOTS[sn]());
    let meta = '';
    if (sn === 'sight') {
      const si = Mx.si, g = kit.plot(cv, { x: [-0.6, 4.4], y: [0, 3.25], pad });
      g.axes({ xTicks: [[0, 'e₁'], [1, 'e₂'], [2, 'e₃'], [3.6, 'Σ']], yTicks: [[0, '0'], [1, '1'], [2, '2'], [3, '3']], xLabel: '' });
      for (let i = 0; i < 3; i++) { const t = si.f.screenSq[i]; g.rect(i - 0.3, 0, i + 0.3, t, P.cyan, { alpha: 0.6 }); g.rect(i - 0.3, t, i + 0.3, 1, P.magenta, { alpha: 0.6 }); }
      g.rect(3.3, 0, 3.9, 2, P.cyan, { alpha: 0.6 }); g.rect(3.3, 2, 3.9, 3, P.magenta, { alpha: 0.6 });
      g.hline(2, P.cyan, { alpha: 0.6, dash: [4, 3] }); g.hline(1, P.ink, { alpha: 0.35, dash: [2, 3] });
      meta = `${L('横向', 'transverse')} ${si.exact ? si.lines : fix(si.lines, 4)} + ${L('纵向', 'longitudinal')} ${si.exact ? si.point : fix(si.point, 4)} = 3`;
    } else if (sn === 'circles') {
      const qi = Mx.qi, g = kit.plot(cv, { x: [2.4, 6.6], y: [0, 70], pad }), hist = qi.openGrid.degreeHistogram;
      g.axes({ xTicks: [3, 4, 5, 6], yTicks: [0, 8, 24, 64], xLabel: '' });
      for (const d of [3, 4, 5, 6]) g.rect(d - 0.3, 0, d - 0.04, hist[d], P.dim, { alpha: 0.75 });
      g.rect(6.04, 0, 6.3, 64, P.cyan, { alpha: 0.65 });
      g.rect(3.04, 0, 3.3, 8, P.magenta, { alpha: 0.65 });
      meta = L('循环格：64 个都是度 6；开格的端点掉度', 'cyclic: all 64 of degree 6; the open grid loses degree at its ends');
    } else if (sn === 'polar') {
      const g = kit.plot(cv, { x: [0, DELTA_MAX], y: [0, 1.05], pad }), xs = Array.from({ length: 61 }, (_, k) => DELTA_MAX * k / 60);
      g.axes({ xTicks: [[0, '0'], [0.15, '0.15'], [0.3, '0.3'], [0.45, '0.45']], yTicks: [[0, '0'], [0.5, '0.5'], [1, '1']], xLabel: '' });
      const A = xs.map(polarDualityAudit);
      g.line(xs.map((x, k) => [x, A[k].detG3]), P.violet, { width: 2 });
      g.line(xs.map((x, k) => [x, A[k].solidAngle / HALF_PI]), P.magenta, { width: 1.6 });
      g.line(xs.map((x, k) => [x, A[k].side / HALF_PI]), P.cyan, { width: 1.6 });
      g.vline(Mx.po.delta, P.amber, { alpha: 0.9, width: 1.5 });
      meta = `δ = ${fmtNonzero(Mx.po.delta)} · det G₃ ${Mx.po.selfPolar ? '= 1' : `≈ ${fix(Mx.po.detG3, 4)}`}`;
    } else if (sn === 'chair') {
      const g = kit.plot(cv, { x: [-0.7, 8.7], y: [0, 9], pad });
      g.axes({ xTicks: [[0, '×'], [1, 'C'], [2, '000'], [5, '110'], [8, '011']], yTicks: [0, 7, 8], xLabel: '' });
      g.rect(-0.3, 0, 0.3, 8, P.magenta, { alpha: 0.6 }); g.rect(0.7, 0, 1.3, 7, P.violet, { alpha: 0.6 });
      for (let i = 0; i < 7; i++) g.rect(1.7 + i, 0, 2.3 + i, 7, PIECE_KEYS[2 + i] === S.piece ? P.amber : P.cyan, { alpha: 0.6 });
      g.hline(7, P.ink, { alpha: 0.4, dash: [3, 3] });
      meta = '8 + 7 + 7 × 7 = 64';
    } else {
      const g = kit.plot(cv, { x: [0.4, 4.6], y: [0, 4.2], pad });
      g.axes({ xTicks: [[1, 'L = 1'], [2, '2'], [3, '3'], [4, '4']], yTicks: [[0, '1'], [1, '8'], [2, '64'], [3, '512'], [4, '4096']], xLabel: '' });
      for (let l = 1; l <= 4; l++) {
        const r = scaleQuotientAudit(l), lg = (x) => Math.log(x) / Math.log(8);
        g.rect(l - 0.32, 0, l - 0.1, lg(r.total), P.dim, { alpha: 0.75 });
        g.rect(l - 0.1, 0, l + 0.12, lg(r.cells), P.cyan, { alpha: 0.65 });
        if (r.fibreEach > 1) g.rect(l + 0.12, 0, l + 0.32, lg(r.fibreEach), P.violet, { alpha: 0.65 });
      }
      g.vline(S.level, P.amber, { alpha: 0.85, width: 1.4 });
      meta = `L = ${Mx.sq.L}: ${Mx.sq.total} → ${Mx.sq.cells} · ${L('纤维', 'fibre')} ${Mx.sq.fibreEach}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const tauText = (t) => `λ ${fmtRailProgress(t)} <small>/ 1</small>`;
  const fLam = kit.field($('lamField'), { fmt: fmtRailProgress, onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const fDelta = kit.field($('deltaField'), { fmt: fmtNonzero, onInput: (v) => { leave(); setTilt(v); } });
  const fAz = kit.field($('azField'), { fmt: (v) => `${fix(v * 180 / PI, 0)}°`, onInput: (v) => { leave(); S.az = v; sc.view(viewFor(freeN()), 0); FITTED = null; paint(); } });
  const fEl = kit.field($('elField'), { fmt: (v) => `${fix(v * 180 / PI, 0)}°`, onInput: (v) => { leave(); S.el = v; sc.view(viewFor(freeN()), 0); FITTED = null; paint(); } });
  const fEx = kit.field($('explodeField'), { fmt: (v) => fix(v, 2), onInput: (v) => { leave(); S.explode = clamp(v, 0, 1); paint(); } });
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
      S.delta = deltaOf(S.lam);
      fLam.set(S.lam);
      playBtn.textContent = C.playing ? '❚❚' : '▷'; playBtn.setAttribute('aria-pressed', String(C.playing)); paint();
    }
  });
  function setTilt(value) {
    // Retain the slider's tilt even if its corresponding progress rounds to one.
    S.delta = clampDelta(value);
    clock.set(1 - S.delta / DELTA_MAX, true);
    S.lam = clock.t;
    paint();
  }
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
  const press = (sel, attr, v) => document.querySelectorAll(sel).forEach((b) => { const p = String(b.dataset[attr] === String(v)); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); });
  function syncChoiceButtons() {
    press('#sceneChips [data-scene]', 'scene', S.scene);
    press('#sightChips [data-sight]', 'sight', S.sight);
    press('#qmodeChips [data-qmode]', 'qmode', S.qmode);
    press('#vertChips [data-vert]', 'vert', S.vert);
    press('#pmodeChips [data-pmode]', 'pmode', S.pmode);
    press('#pieceChips [data-piece]', 'piece', S.piece);
    press('#levelChips [data-level]', 'level', S.level);
    press('#latChips [data-lat]', 'lat', S.lat);
  }
  function sceneView() { return S.scene === 'sight' ? viewFor(sightUnit()) : VIEWS[S.scene]; }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'sight'; showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'num'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  const setSight = (v) => { S.sight = SIGHT_KEYS.includes(v) ? v : 'e3'; };
  const setQmode = (v) => { S.qmode = v === 'f4' ? 'f4' : 'z4'; };
  const setVert = (v) => {
    if (Array.isArray(v)) { const c = v.map((x) => ((Number(x) | 0) % 4 + 4) % 4), hit = VERT_KEYS.find((k) => VERTS[k].join() === c.join()); if (hit) S.vert = hit; else { VERTS.custom = c; S.vert = 'custom'; } return; }
    S.vert = VERT_KEYS.includes(v) || (v === 'custom' && VERTS.custom) ? v : 'v123';
  };
  const setPmode = (v) => { S.pmode = v === 'hodge' ? 'hodge' : 'polar'; };
  const setPiece = (v) => { S.piece = PIECE_KEYS.includes(String(v)) ? String(v) : 'all'; };
  const setLevel = (v) => { const n = Math.round(Number(v)); S.level = n >= 1 && n <= 4 ? n : 2; };
  const setLat = (v) => { S.lat = v === 'l7' ? 'l7' : 'bl'; };
  const pick = (fn, refit) => (v) => { stopBootPlay(); cards.mark(null); fn(v); if (refit) FITTED = null; paint(); };
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(sceneView(), TRV.still ? 0 : 600); paint(); });
  kit.chips($('sightChips'), 'sight', (v) => { stopBootPlay(); cards.mark(null); setSight(v); FITTED = null; sc.view(sceneView(), TRV.still ? 0 : 600); paint(); });
  kit.chips($('qmodeChips'), 'qmode', pick(setQmode));
  kit.chips($('vertChips'), 'vert', pick(setVert));
  kit.chips($('pmodeChips'), 'pmode', pick(setPmode));
  kit.chips($('pieceChips'), 'piece', pick(setPiece));
  kit.chips($('levelChips'), 'level', pick(setLevel, true));
  kit.chips($('latChips'), 'lat', pick(setLat, true));
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'num' ? 'phys' : 'num'); });
  kit.keys({ l: () => setLens(S.lens === 'num' ? 'phys' : 'num') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'binary-one-point-two-lines-field': { scene: 'sight', sight: 'e1', play: true, still: 'end' },
    'quaternary-12-arcs-64-isotropy': { scene: 'circles', qmode: 'z4', vert: 'v123', play: true, still: 'end' },
    'minimal-arc-body-polar-hodge-duality': { scene: 'polar', pmode: 'polar', play: true, still: 'end' },
    'superchair-56-eight-subchairs': { scene: 'chair', piece: 'all', explode: 1, play: true, still: 'end' },
    'cross-scale-chair-quotient-bl': { scene: 'scale', level: 3, lat: 'bl', play: true, still: 'end' }
  };
  const FIRST = 'binary-one-point-two-lines-field';
  const NOTES = {
    'binary-one-point-two-lines-field': ['§38.32.1 的模型表示（MODEL）。墨色的三根单位轴是一个二进三维框架，六个极点 ±eᵢ 是球珠：落在视线一侧开半空间 n·x &gt; 0 里的极点带青色圈，其余是暗色。紫色箭头是视线 n，背后的暗色圆盘是观察屏 Π = n⊥。λ 让框架沿 −n 落到屏上：青色的影子是 eᵢ − nᵢn，模方 1 − nᵢ²。卡片沿 e₁ 看：e₁ 缩成一颗品红的点，e₂、e₃ 留成两条单位长、互相垂直的线，可见极点只有 1 个。沿 n 的品红与紫色分段尺是 n₁² + n₂² + n₃² = 1；屏下沿的青紫分段尺是 Σ(1 − nᵢ²) = 2。右上角可换成斜视线 (3/5, 4/5, 0)、(2/3, 2/3, 1/3)、(2/7, 3/7, 6/7) 或自由视线：单根轴的长度随视线变，两根尺的总长不变。', 'A MODEL representation of §38.32.1. The three ink unit axes are one binary 3D frame, and the six poles ±eᵢ are beads: poles in the open half-space n·x &gt; 0 on the side of the sightline carry a cyan ring, the others are dim. The violet arrow is the sightline n and the dim disc behind is the screen Π = n⊥. λ lets the frame fall along −n onto the screen: the cyan shadows are eᵢ − nᵢn, of squared length 1 − nᵢ². The card looks along e₁: e₁ collapses to one magenta point while e₂ and e₃ stay as two orthogonal unit lines, and only 1 pole is in view. The magenta and violet ruler along n is n₁² + n₂² + n₃² = 1; the cyan and violet ruler at the foot of the screen is Σ(1 − nᵢ²) = 2. Top right, switch to the oblique sightlines (3/5, 4/5, 0), (2/3, 2/3, 1/3), (2/7, 3/7, 6/7) or a free one: each axis changes length with the view, both rulers keep their totals.'],
    'quaternary-12-arcs-64-isotropy': ['§38.32.2 的模型表示（MODEL）。左边是读出球：三个坐标大圆在 6 个紫色极点处互相垂直相交，切成 12 段 90° 四分弧，围出 8 个三直角卦限（品红与暗色棋盘着色，朝向你的卦限是玻璃）。λ 沿一条欧拉回路逐段走完 12 段弧，青色的是已走过的弧；走完时 V − E + F = 6 − 12 + 8 = 2。右边是 4 × 4 × 4 = 64 格：读作 (ℤ/4ℤ)³ 时，琥珀色的当前顶点有 6 个青色邻居，跨越 3 ↔ 0 的一步用曲线连接接缝两侧，故没有端点掉度；读作 𝔽₄³ 时，紫色的是它的射影线 {v, ωv, ω²v}，63 个非零向量分成 21 条线。右上角换读法与顶点。', 'A MODEL representation of §38.32.2. On the left is the readout sphere: three coordinate great circles meet at right angles in 6 violet poles and cut 12 quarter-arcs of 90° around 8 tri-rectangular octants (a magenta and dim checkerboard; octants facing you are glass). λ walks an Euler circuit over the 12 arcs, and the walked arcs are cyan; at the end V − E + F = 6 − 12 + 8 = 2. On the right are the 4 × 4 × 4 = 64 cells: read as (ℤ/4ℤ)³, the amber current vertex has 6 cyan neighbours, and a curved link shows the step across the 3 ↔ 0 seam, so no vertex loses degree at an end; read as 𝔽₄³, its projective line {v, ωv, ω²v} is violet, and the 63 nonzero vectors fall into 21 lines. Top right, switch the reading and the vertex.'],
    'minimal-arc-body-polar-hodge-duality': ['§38.32.2 的模型表示（MODEL）。暗色是单位球。青色的球面三角形 Δ 由三元组 bᵢ = (eᵢ + δ·(1, 1, 1))/|·| 张成，品红的是它的内向极集 Δ*，顶点是内向法向 nᵢ（品红珠），边界是品红虚线。λ 把倾斜量 δ = 0.45(1 − λ) 收到 0：δ &gt; 0 时品红的 Δ* 比青色的 Δ 大一圈，nᵢ ≠ bᵢ，det G₃ &lt; 1；δ = 0 时两者重合成正卦限 ℰ<span class="ix">1/8</span>，nᵢ = bᵢ = eᵢ，det G₃ = 1，立体角 Ω = π/2 sr 与四分弧 π/2 rad 同值。右上角切到霍奇星：品红平行四边形是 bⱼ ∧ bₖ，紫色箭头是 bⱼ × bₖ，它在 δ = 0 时与青色的 bᵢ 重合。', 'A MODEL representation of §38.32.2. The dim body is the unit sphere. The cyan spherical triangle Δ is spanned by the triad bᵢ = (eᵢ + δ·(1, 1, 1))/|·|; the magenta one is its inward polar Δ*, with the inward normals nᵢ as vertices (magenta beads) and a dashed magenta boundary. λ brings the tilt δ = 0.45(1 − λ) down to 0: for δ &gt; 0 the magenta Δ* is a ring larger than the cyan Δ, nᵢ ≠ bᵢ and det G₃ &lt; 1; at δ = 0 the two coincide as the octant ℰ<span class="ix">1/8</span>, nᵢ = bᵢ = eᵢ, det G₃ = 1, and the solid angle Ω = π/2 sr equals the quarter-arc π/2 rad. Top right, switch to the Hodge star: the magenta parallelogram is bⱼ ∧ bₖ and the violet arrow bⱼ × bₖ, which meets the cyan bᵢ at δ = 0.'],
    'superchair-56-eight-subchairs': ['§38.32.3 的模型表示（MODEL）。λ = 0 时是 4 × 4 × 4 = 64 格的母立方体。前半程把品红的角块 O₁,₁,₁ = {2, 3}³（8 格）提起，品红虚线框留在原处；后半程把剩下的 56 格拆开：紫色的中心椅 {1, 2}³ \\ (2, 2, 2) 留在中间，7 把青色外椅 O<span class="ix">ε</span> \\ (1 + ε) 各自沿 (2ε − 1) 方向退开。每把椅子都是 7 格，56 = 1 × 7 + 7 × 7，每格恰被覆盖一次。这里画的是无标骨架 C₃；Tsiokos 的 Chair44 要在每个面上加浮雕、在 44 种合法接触 A₄₄ 下拼成 Superchair44，那是文献结果，页面不画浮雕。“1/8 可见角是广义相对论扇区”是 MODEL 读法。右上角高亮一把椅子，“拆开幅度”滑块调间距。', 'A MODEL representation of §38.32.3. At λ = 0 this is the 4 × 4 × 4 = 64-cell mother cube. The first half lifts the magenta corner O₁,₁,₁ = {2, 3}³ (8 cells), leaving a dashed magenta frame at home; the second half takes the remaining 56 cells apart: the violet central chair {1, 2}³ \\ (2, 2, 2) stays in the middle and the 7 cyan outer chairs O<span class="ix">ε</span> \\ (1 + ε) move away along (2ε − 1). Every chair has 7 cells, 56 = 1 × 7 + 7 × 7, and every cell is covered once. What is drawn is the bare skeleton C₃; Tsiokos’s Chair44 adds reliefs to every face and assembles into Superchair44 under the 44 legal contacts A₄₄, a literature result whose reliefs the page does not draw. Reading the 1/8 visible corner as the General-Relativistic sector is a MODEL reading. Top right, highlight one chair; the spread slider sets the gaps.'],
    'cross-scale-chair-quotient-bl': ['§38.32.3 的数值演示（NUM）。B_L = [0, 2^L)³ \\ [2^(L−1), 2^L)³ 画在同一个立方体里，单位格随 L 变细：L = 1、2、3、4 时 7、56、448、3584 格。7 个块是商 π_L(x, y, z) = (⌊x/2^(L−1)⌋, ⌊y/2^(L−1)⌋, ⌊z/2^(L−1)⌋) 的 7 根纤维，青色与紫色按块地址 q 的位和交替；品红虚线框是挖去的 1/8。λ 把 7 个块分开：每块恰 8^(L−1) 格，π_L 把 B_L 送满 7 格椅子 C₃。右上角选 L；选 Λ₇ 时看到无浮雕的 C₃ 沿指数 7 的子格 a + 2b + 4c ≡ 0 (mod 7) 周期铺满 ℤ³（琥珀色是 C₃ + 0），所以单靠骨架不会非周期，Chair44 的浮雕才强制非周期（文献结果）。', 'A numerical illustration (NUM) of §38.32.3. B_L = [0, 2^L)³ \\ [2^(L−1), 2^L)³ is drawn in one cube whose unit cells get finer with L: 7, 56, 448 and 3584 cells for L = 1, 2, 3, 4. The 7 blocks are the 7 fibres of the quotient π_L(x, y, z) = (⌊x/2^(L−1)⌋, ⌊y/2^(L−1)⌋, ⌊z/2^(L−1)⌋), cyan and violet alternating with the bit sum of the block address q; the dashed magenta frame is the removed 1/8. λ separates the 7 blocks: each holds exactly 8^(L−1) cells, and π_L maps B_L onto the 7-cell chair C₃. Top right, choose L; with Λ₇ the bare C₃ tiles ℤ³ periodically along the index-7 sublattice a + 2b + 4c ≡ 0 (mod 7) (amber is C₃ + 0), so the skeleton alone is not aperiodic; only the Chair44 reliefs force aperiodicity (literature result).']
  };
  const FIGURE_NOTES = {
    'binary-one-point-two-lines-field': ['MODEL：沿 e₁ 看，青色影子是两条单位长的垂直线，e₁ 缩成一颗品红的点，两根尺的总长是 2 与 1。', 'MODEL: along e₁ the cyan shadows are two orthogonal unit lines, e₁ collapses to one magenta point, and the two rulers total 2 and 1.'],
    'quaternary-12-arcs-64-isotropy': ['MODEL：左边 12 段青色四分弧走完，围出 8 个卦限；右边琥珀色顶点在循环格里有 6 个青色邻居。', 'MODEL: on the left all 12 cyan quarter-arcs are walked around 8 octants; on the right the amber vertex has 6 cyan neighbours in the cyclic lattice.'],
    'minimal-arc-body-polar-hodge-duality': ['MODEL：倾斜收到 δ = 0 时，青色的正卦限与品红的内向极集完全重合，det G₃ = 1。', 'MODEL: with the tilt down to δ = 0 the cyan octant and its magenta inward polar coincide, and det G₃ = 1.'],
    'superchair-56-eight-subchairs': ['MODEL：品红角块提起后，余下 56 格拆成紫色中心椅与 7 把青色外椅，每把 7 格。', 'MODEL: with the magenta corner lifted, the other 56 cells come apart into the violet central chair and 7 cyan outer chairs of 7 cells each.'],
    'cross-scale-chair-quotient-bl': ['NUM：L = 3 时 448 格分成 7 个 64 格的块，商 π₃ 把它们送到 7 格椅子 C₃。', 'NUM: for L = 3 the 448 cells split into 7 blocks of 64, which the quotient π₃ sends to the 7-cell chair C₃.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.sight != null) setSight(p.sight);
    if (p.qmode != null) setQmode(p.qmode);
    if (p.vert != null) setVert(p.vert);
    if (p.pmode != null) setPmode(p.pmode);
    if (p.piece != null) setPiece(p.piece);
    if (p.explode != null) S.explode = p.explode;
    if (p.level != null) setLevel(p.level);
    if (p.lat != null) setLat(p.lat);
    FITTED = null;
    sc.view(sceneView(), booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.32）：换场景，选视线、读法与顶点、极对偶或霍奇星、高亮的椅子、尺度 L 或 Λ₇，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (§38.32): switch the scene, choose the sightline, the reading and the vertex, polar duality or the Hodge star, the highlighted chair, the scale L or Λ₇, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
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
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));
  const stateNow = () => ({
    preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing, lang: TRV.lang(),
    sight: S.sight, az: S.az, el: S.el, qmode: S.qmode, vert: S.vert, vertex: VERTS[S.vert], pmode: S.pmode, delta: S.delta,
    piece: S.piece, explode: S.explode, level: S.level, lat: S.lat
  });
  const RO_IDS = ['roKey', 'roSight', 'roCircles', 'roPolar', 'roChair', 'roScale', 'roGrid'];
  const readouts = () => Object.fromEntries(RO_IDS.map((id) => [id, $(id).textContent]));
  const readState = () => clone(Object.assign(stateNow(), {
    sightAudit: sightNow(), vertexAudit: vertexAudit(VERTS[S.vert]), polar: polarDualityAudit(S.delta), scaleAudit: scaleQuotientAudit(S.level),
    readouts: readouts(), camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME
  }));
  /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
  function setParams(o) {
    o = o || {};
    leave();
    let view = false;
    if (o.scene != null) { setScene(o.scene, true); view = true; }
    if (o.lens != null) setLens(o.lens, true);
    if (o.sight != null) { setSight(o.sight); view = true; }
    if (o.az != null) { S.az = clamp(Number(o.az), -PI, PI); view = true; }
    if (o.el != null) { S.el = clamp(Number(o.el), -1.5, 1.5); view = true; }
    if (o.qmode != null) setQmode(o.qmode);
    if (o.vertex != null || o.vert != null) setVert(o.vertex != null ? o.vertex : o.vert);
    if (o.pmode != null) setPmode(o.pmode);
    if (o.piece != null) setPiece(o.piece);
    if (o.explode != null) S.explode = clamp(Number(o.explode), 0, 1);
    if (o.level != null) setLevel(o.level);
    if (o.lat != null) setLat(o.lat);
    FITTED = null;
    if (view) sc.view(sceneView(), 0);
    if (o.delta != null) setTilt(o.delta);
    else if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
    paint.now();
    return readState();
  }
  const API = Object.freeze({
    get state() { return readState(); },
    getState() { return readState(); },
    setParams,
    setState: setParams,
    /** The five card ids, in order. */
    presets: Object.freeze(Object.keys(PRESETS)),
    /** Pick a card (as a click on it would) and settle at its still frame; returns the state. */
    setPreset(id, o) { if (!PRESETS[id]) throw new Error(`unknown preset ${id}`); cards.pick(id); clock.pause(); if (!o || o.still !== false) clock.set(clock.max); paint.now(); return readState(); },
    applyPreset(id, o) { return API.setPreset(id, o); },
    /** Switch the language ('zh' or 'en') as the header buttons do. */
    setLang(lang) { TRV.setLang(lang === 'en' ? 'en' : 'zh'); paint.now(); return readState(); },
    /** Exact audit of a sightline: a key ('e3', 'e1', 'e2', 'p345', 'p221', 'p236'), an integer vector, or a float vector. */
    sightlineAudit(v) {
      if (v == null) return clone(sightNow());
      if (typeof v === 'string') return SIGHTS[v] ? clone(sightExact(SIGHTS[v])) : null;
      if (Array.isArray(v) && v.length === 3) return clone(v.every(Number.isInteger) ? sightExact(v) : sightFloat(v));
      return null;
    },
    /** Every integer sightline in {−3..3}³ \ 0, exactly. */
    sightlineSweep: () => clone(sightSweep()),
    /** The sphere (V, E, F, Euler circuit), (ℤ/4ℤ)³ (degree, 3072 symmetries, ordered edges), 𝔽₄³ (21 lines, GL order). */
    quaternaryIsoAudit: () => clone(quaternaryIsoAudit()),
    /** The neighbours and the 𝔽₄ line of a vertex [x, y, z] (default: the current one). */
    vertexAudit: (c) => clone(vertexAudit(Array.isArray(c) ? c : VERTS[S.vert])),
    /** The triad bᵢ = (eᵢ + δ·1)/|·|, its inward polar, det G₃ (exact at δ to 10⁻⁶), angles, Ω and self-polarity. */
    polarDualityAudit: (delta) => clone(polarDualityAudit(delta == null ? S.delta : delta)),
    /** The 64 = 8 + 56 split, the eight chairs, multiplicities, congruence with place(1, i, C₃), subdivision for s = 1, 2. */
    superchair56Audit: () => clone(superchair56Audit()),
    /** |B_L|, the fibres of π_L and the membership criterion for L ∈ {1, 2, 3, 4}; with the Λ₇ tiling audit. */
    scaleQuotientAudit: (Lv) => clone(Object.assign({}, scaleQuotientAudit(Lv == null ? S.level : Lv), { lambda7: lambda7Audit() })),
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** The text of the live readouts. */
    readouts
  });
  window.__VIZ_API__ = API;
  window.__CHAIR44_8F_LAB__ = API;
  window.TRV_THUMB = () => { cards.pick(FIRST); clock.pause(); clock.set(1); sc.view(sceneView(), 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial(FIRST));
  booting = false;
  paint();
})();
