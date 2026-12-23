/* OMEGA//DIM3-SIEVE · 为什么恰是三维 · Why exactly three dimensions
   One rail, λ ∈ [0, 1] (the progress of the scene), and one switch, d ∈ {1, 2, 3, 4, 7}, drive five scenes drawn as lit
   solids (kit.solid); every scene asks one test of the dimension sieve:
     closure  the C(d, 2) planes of rotation e_i ∧ e_j against the d axes: each plane sweeps a fan through λ·∠(e_i, e_j);
              at d = 3 the Hodge star sends it to one axis (a violet curl ring on that axis), at d = 2 its axis leaves the
              plane, at d = 4 the six planes pair up 3 + 3, at d = 7 there are 21. Integer cochains on V = {e₁, …, e_d}
              check d₁d₀ = 0, d₂d₁ = 0 and the cone construction for closed 2-cochains.
     simplex  the midpoint split of the orthant: d corner simplices and the core Δ(d, 2) with C(d, 2) vertices
              m_ij = (e_i + e_j)/√2. d = 3: four spherical triangles, the inverted core with det G₃ = 1/2; d = 4: the
              gnomonic tetrahedron, four corner tetrahedra and the octahedron with three orthogonal diagonals. λ explodes
              the corners away from the core. When d ≠ 3 the d = 3 exhibit stands on the left for comparison.
     klein    2^(3d−3) cells after three splits on the 2^d × 2^d board of 2^(2d) operator slots: λ = L/3 refines the
              blocks; address bits are interleaved into rows, columns and layers. d = 3: 64 = 56 + 8 with the Klein gluing
              of the board edges (χ = V − E + F = 0); d = 2: half the slots empty; d = 4: 256 ghost cells on top.
     primes   the integer midpoint vertices of the octant up to level L = 3λ and the primes their squared norms light:
              the edge z = 0 (sums of two squares) lights 2, 5, 13; the octant (three squares) lights 2, 3, 5, 7, 11, 13.
     link     a Hopf link pulled apart by λ: at d = 3 it runs into contact (linking number −1 by the Gauss integral); for
              d ≥ 4 the moving circle is lifted by w in a fourth direction and the circles come apart. Beside it the
              quaternion triangle (associative) or the Fano plane of the octonions (associator 2e₇), and on the floor the
              seven-row sieve matrix (d = 1 … 7 against the six tests).
   Colours come from TRV.palette at every frame: cyan, violet, magenta, ink and dim on the stage; amber only for the
   current dimension, the handle and the current λ. Read-only probe: window.DIM3_SIEVE_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, DEG = PI / 180;
  const O3 = [0, 0, 0];
  const DIMS = [1, 2, 3, 4, 7];
  const SCENES = ['closure', 'simplex', 'klein', 'primes', 'link'];
  const VIEWS = { closure: [-0.62, 0.42], simplex: [-2.16, 0.5], klein: [-0.5, 0.86], primes: [-2.2, 0.42], link: [-0.36, 0.78] };
  const SKY = v3.unit([0.35, -0.3, 0.88]);                 // a world-fixed direction that shades the lit bodies
  const STAR = '<span class="star">★</span>';               // the Hodge star (⋆ reads as a dot in the data face)
  const SUP = (s) => `<sup>${s}</sup>`, SUB = (s) => `<sub>${s}</sub>`;
  /* ?theme=dark|light is read, but a lab page keeps the shared night palette: the project contract forbids switching
     data-tr-palette inside a lab page, so both values render with the same design tokens. */
  const THEME = (() => { const t = new URLSearchParams(location.search).get('theme'); return t === 'light' || t === 'dark' ? t : 'dark'; })();

  /* ---------- small exact and linear algebra ---------- */
  const binom = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const frac = (p, q) => { const g = gcd(p, q) || 1; return q / g < 0 ? [-p / g, -q / g] : [p / g, q / g]; };
  const fstr = (f) => (f[1] === 1 ? `${f[0]}`.replace('-', '−') : `${f[0]}/${f[1]}`.replace('-', '−'));
  const det3 = (M) => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
  const matMul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
  const eye = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  /** Eigenvalues of a symmetric matrix (cyclic Jacobi), ascending. */
  function eigSym(Min) {
    const n = Min.length, A = Min.map((r) => r.slice());
    for (let sweep = 0; sweep < 100; sweep++) {
      let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2;
      if (off < 1e-26) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const a = A[k][p], b = A[k][q]; A[k][p] = c * a - s * b; A[k][q] = s * a + c * b; }
        for (let k = 0; k < n; k++) { const a = A[p][k], b = A[q][k]; A[p][k] = c * a - s * b; A[q][k] = s * a + c * b; }
      }
    }
    return A.map((r, i) => r[i]).sort((a, b) => a - b);
  }
  /** A deterministic integer stream for the cochain checks (no Math.random: the readings are reproducible). */
  const lcg = (seed) => { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };
  const pairsOf = (d) => { const out = []; for (let i = 0; i < d; i++) for (let j = i + 1; j < d; j++) out.push([i, j]); return out; };

  /** d unit-length display axes in ℝ³: the coordinate axes for d ≤ 3, a tight frame (normalized) for d = 4 and 7. */
  function axesOf(d) {
    if (d <= 3) return Array.from({ length: d }, (_, i) => [0, 1, 2].map((r) => (r === i ? 1 : 0)));
    if (d === 4) return [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map((v) => v3.unit(v));
    return Array.from({ length: d }, (_, j) => { const a = 2 * PI * j / d + PI / 2; return v3.unit([Math.sqrt(2 / d) * Math.cos(a), Math.sqrt(2 / d) * Math.sin(a), Math.sqrt(1 / d) * (j % 2 ? -1 : 1)]); });
  }

  /* ---------- 1. planes of rotation against axes ---------- */
  const closureCache = new Map();
  function closureOf(d) {
    if (closureCache.has(d)) return closureCache.get(d);
    const twos = binom(d, 2), ladder = Array.from({ length: d + 1 }, (_, k) => binom(d, k));
    const R = lcg(7919 + 31 * d), ri = () => Math.floor(R() * 11) - 5, V = d;
    const f = Array.from({ length: V }, ri);
    const e = Array.from({ length: V }, () => Array.from({ length: V }, ri));
    const e2 = Array.from({ length: V }, () => Array.from({ length: V }, ri));
    const G = Array.from({ length: V }, () => Array.from({ length: V }, () => Array.from({ length: V }, ri)));
    const d0 = (h, x, y) => h[y] - h[x];
    const d1 = (h, x, y, z) => h[y][z] + h[x][y] - h[x][z];
    const d2 = (H, x, y, z, w) => H[y][z][w] + H[x][y][w] - (H[x][z][w] + H[x][y][z]);
    const df = Array.from({ length: V }, (_, x) => Array.from({ length: V }, (_, y) => d0(f, x, y)));
    const F = Array.from({ length: V }, (_, x) => Array.from({ length: V }, (_, y) => Array.from({ length: V }, (_, z) => d1(e2, x, y, z))));
    const de = Array.from({ length: V }, (_, x) => Array.from({ length: V }, (_, y) => Array.from({ length: V }, (_, z) => d1(e, x, y, z))));
    const cone = (H) => Array.from({ length: V }, (_, x) => Array.from({ length: V }, (_, y) => H[0][x][y]));
    const cF = cone(F), cG = cone(G);
    let dd0 = 0, dd1 = 0, coneRes = 0, coneOpen = 0, openWitness = null, triples = 0, quads = 0;
    for (let x = 0; x < V; x++) for (let y = 0; y < V; y++) for (let z = 0; z < V; z++) {
      triples++;
      dd0 = Math.max(dd0, Math.abs(d1(df, x, y, z)));
      coneRes = Math.max(coneRes, Math.abs(d1(cF, x, y, z) - F[x][y][z]));
      coneOpen = Math.max(coneOpen, Math.abs(d1(cG, x, y, z) - G[x][y][z]));
      for (let w = 0; w < V; w++) {
        quads++;
        dd1 = Math.max(dd1, Math.abs(d2(de, x, y, z, w)));
        if (!openWitness && d2(G, x, y, z, w) !== 0) openWitness = [x, y, z, w, d2(G, x, y, z, w)];
      }
    }
    // d = 3: the hat map v ↦ [v]× turns brackets into cross products, [hat u, hat v] = hat(u × v)
    let so3 = null;
    if (d === 3) {
      const hat = (v) => [[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]];
      let worst = 0;
      for (const u of eye(3)) for (const w of eye(3)) {
        const A = hat(u), B = hat(w), AB = matMul(A, B), BA = matMul(B, A), C = hat(v3.cross(u, w));
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) worst = Math.max(worst, Math.abs(AB[i][j] - BA[i][j] - C[i][j]));
      }
      so3 = { worst };
    }
    // d = 4: the six generators L_ij of so(4) split into self-dual and anti-self-dual triples that commute
    let so4 = null;
    if (d === 4) {
      const Lg = (i, j) => { const M = eye(4).map((r) => r.map(() => 0)); M[i][j] = 1; M[j][i] = -1; return M; };
      const add = (A, B, s) => A.map((r, i) => r.map((x, j) => (x + s * B[i][j]) / 2));
      const comm = (X, Y) => { const a = matMul(X, Y), b = matMul(Y, X); return a.map((r, i) => r.map((x, j) => x - b[i][j])); };
      const maxAbs = (M) => Math.max(...M.flat().map(Math.abs));
      const tw = [[[0, 1], [2, 3], 1], [[0, 2], [1, 3], -1], [[0, 3], [1, 2], 1]];
      const Aset = tw.map(([p, q, s]) => add(Lg(...p), Lg(...q), s)), Bset = tw.map(([p, q, s]) => add(Lg(...p), Lg(...q), -s));
      let cross = 0; Aset.forEach((X) => Bset.forEach((Y) => { cross = Math.max(cross, maxAbs(comm(X, Y))); }));
      const tr = (M) => M.reduce((s, r, i) => s + r[i], 0), T = (M) => M[0].map((_, j) => M.map((r) => r[j]));
      const closure = (S) => { let worst = 0; S.forEach((X, a) => S.forEach((Y, b) => { if (a >= b) return; const Cm = comm(X, Y), coef = S.map((Z) => tr(matMul(T(Z), Cm)) / tr(matMul(T(Z), Z))); worst = Math.max(worst, maxAbs(Cm.map((r, i) => r.map((x, j) => x - S.reduce((s, Z, k) => s + coef[k] * Z[i][j], 0))))); })); return worst; };
      so4 = { cross, closeA: closure(Aset), closeB: closure(Bset), sizes: [3, 3], dualPairs: tw.map(([p, q]) => [p, q]) };
    }
    const pairs = pairsOf(d).map(([i, j]) => ({ i, j, rest: Array.from({ length: d }, (_, k) => k).filter((k) => k !== i && k !== j) }));
    const out = { d, ones: d, twos, leak: twos - d, ladder, palindrome: ladder.every((x, k) => x === ladder[d - k]), pairs, dd0, dd1, coneRes, coneOpen, openWitness, triples, quads, so3, so4,
      graviton: d >= 3 ? (d - 2) * (d - 1) / 2 - 1 : null, angles: d * (d - 1) / 2, phases: (d - 1) * (d - 2) / 2 };
    closureCache.set(d, out);
    return out;
  }

  /* ---------- 2. the midpoint core Δ(d, 2) ---------- */
  const simplexCache = new Map();
  function simplexOf(d) {
    if (simplexCache.has(d)) return simplexCache.get(d);
    const pr = pairsOf(d), mids = pr.map(([i, j]) => Array.from({ length: d }, (_, k) => (k === i || k === j ? 1 : 0)));
    const idot = (a, b) => a.reduce((s, x, k) => s + x * b[k], 0);
    const G = mids.map((a) => mids.map((b) => idot(a, b) / 2));
    const eig = G.length ? eigSym(G) : [];
    const rank = eig.filter((x) => x > 1e-9).length, zeros = eig.length - rank;
    const orth = [];
    pr.forEach((a, x) => pr.forEach((b, y) => { if (x < y && idot(mids[x], mids[y]) === 0) orth.push([a, b]); }));
    // the closed form: d − 1 once, (d − 2)/2 for d − 1 times, 0 for C(d, 2) − d times (d ≥ 3)
    let formula = null;
    if (d >= 3) {
      const want = [d - 1, ...Array(d - 1).fill((d - 2) / 2), ...Array(binom(d, 2) - d).fill(0)].sort((a, b) => a - b);
      formula = Math.max(...want.map((x, k) => Math.abs(x - eig[k])));
    }
    // exact Gram determinants of the d = 3 core and of a corner simplex (integer Gram / product of squared norms)
    let core = null, corner = null;
    if (d >= 3) {
      const I = (v) => v.slice(0, 3);
      const c3 = [[1, 1, 0], [0, 1, 1], [1, 0, 1]], k3 = [[1, 0, 0], [1, 1, 0], [1, 0, 1]];
      const gram = (vs) => vs.map((a) => vs.map((b) => idot(a, b))), norms = (vs) => vs.reduce((s, v) => s * idot(v, v), 1);
      core = frac(det3(gram(c3)), norms(c3)); corner = frac(det3(gram(k3)), norms(k3));
      void I;
    }
    // d = 4: the flat octahedron of the gnomonic tetrahedron has its three diagonals mutually perpendicular
    let diag = null;
    if (d === 4) {
      const T = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
      const M = (i, j) => v3.scale(v3.add(T[i], T[j]), 0.5);
      const D = [[0, 1, 2, 3], [0, 2, 1, 3], [0, 3, 1, 2]].map(([a, b, c, e]) => v3.sub(M(a, b), M(c, e)));
      let worst = 0; for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) worst = Math.max(worst, Math.abs(v3.dot(D[a], D[b])));
      diag = { worst, lengths: D.map(v3.len) };
    }
    const out = { d, vertices: mids.length, rank, zeros, eig, simplex: mids.length === d && rank === d, orth, formula, core, corner, diag,
      children: d >= 1 ? d + (mids.length ? 1 : 0) : 0, coreKind: d <= 1 ? 'none' : d === 2 ? 'point' : d === 3 ? 'simplex' : d === 4 ? 'octahedron' : 'polytope' };
    simplexCache.set(d, out);
    return out;
  }

  /* ---------- 3. cells against operator slots ---------- */
  const kleinCache = new Map();
  /** The order in which cell address bits fill the board: rows and columns from the high bit down, then layers. */
  function bitPlan(d) {
    const S = [];
    for (let k = d - 1; k >= 0; k--) S.push(['r', k], ['c', k]);
    const total = 3 * (d - 1);
    for (let k = 0; S.length < total; k++) S.push(['l', k]);
    return { S, total, per: d - 1 };
  }
  function kleinOf(d) {
    if (kleinCache.has(d)) return kleinCache.get(d);
    const n = 2 ** d, slots = n * n, cells = 2 ** (3 * d - 3), plan = bitPlan(d);
    const layers = Math.max(1, cells / slots);
    // occupied slots: bits never assigned stay 0
    const assigned = plan.S.slice(0, plan.total);
    const fixedR = [], fixedC = [];
    for (let k = 0; k < d; k++) { if (!assigned.some(([t, b]) => t === 'r' && b === k)) fixedR.push(k); if (!assigned.some(([t, b]) => t === 'c' && b === k)) fixedC.push(k); }
    const occupied = (r, c) => fixedR.every((k) => !((r >> k) & 1)) && fixedC.every((k) => !((c >> k) & 1));
    let filled = 0; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (occupied(r, c)) filled++;
    // the Klein gluing of the n × n board: (x, n) ~ (−x, 0) along one pair of edges, (n, y) ~ (0, y) along the other.
    // Cells are named by their own canonical labels (not by their end points: on a 2 × 2 board two different edges
    // join the same two vertices), and every face lists its four edges and four corners.
    const V = new Set(), E = new Set();
    const md = (x) => ((x % n) + n) % n;
    const vk = (x, y) => (y === n ? `${md(-x)},0` : `${md(x)},${y}`);
    const hk = (x, y) => (y === n ? `h${md(-x - 1)},0` : `h${md(x)},${y}`);             // the edge from (x, y) to (x + 1, y)
    const vtk = (x, y) => `v${md(x)},${y}`;                                              // the edge from (x, y) to (x, y + 1)
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) {
      [vk(x, y), vk(x + 1, y), vk(x + 1, y + 1), vk(x, y + 1)].forEach((a) => V.add(a));
      [hk(x, y), hk(x, y + 1), vtk(x, y), vtk(x + 1, y)].forEach((e) => E.add(e));
    }
    const out = { d, n, slots, cells, layers, per: 2 ** (d - 1), empty: Math.max(0, slots - filled), ghost: Math.max(0, cells - slots), filled,
      diag: n, off: slots - n, aperture: frac(1, n), bijection: cells === slots && filled === slots, plan,
      chi: { V: V.size, E: E.size, F: slots, chi: V.size - E.size + slots }, log2: { cells: 3 * d - 3, slots: 2 * d } };
    kleinCache.set(d, out);
    return out;
  }
  /** The blocks of level ℓ: slot ranges [r0, r1) × [c0, c1) and layer ranges [l0, l1) (null when there are too many). */
  function blocksOf(d, level) {
    const plan = bitPlan(d), b = plan.per, k = level * b;
    if (2 ** k > 512) return null;
    const assignedNow = plan.S.slice(0, k), future = plan.S.slice(k, plan.total);
    const span = (t) => { let w = 1; future.forEach(([u, bit]) => { if (u === t) w = Math.max(w, 2 ** (bit + 1)); }); return w; };
    const wr = span('r'), wc = span('c'), wl = span('l');
    const out = [];
    for (let m = 0; m < 2 ** k; m++) {
      let r = 0, c = 0, l = 0;
      assignedNow.forEach(([t, bit], i) => { const on = (m >> (k - 1 - i)) & 1; if (on) { if (t === 'r') r += 2 ** bit; else if (t === 'c') c += 2 ** bit; else l += 2 ** bit; } });
      out.push({ r0: r, r1: r + wr, c0: c, c1: c + wc, l0: l, l1: l + wl });
    }
    return out;
  }

  /* ---------- 4. the integer midpoint vertices and their primes ---------- */
  const splitTri = ([a, b, c]) => {
    const ab = v3.add(a, b), bc = v3.add(b, c), ca = v3.add(c, a);
    return [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]];       // three corners, then the centre (as in Lean's split)
  };
  const OCT = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const LEVELS = [[OCT]];
  for (let l = 1; l <= 3; l++) LEVELS.push(LEVELS[l - 1].flatMap(splitTri));
  const vkey = (v) => v.join(',');
  const VERTS = LEVELS.map((cells) => { const m = new Map(); cells.forEach((t) => t.forEach((v) => m.set(vkey(v), v))); return [...m.values()]; });
  const SIX = [2, 3, 5, 7, 11, 13];
  const factorize = (n) => { const out = new Map(); let x = n; for (let p = 2; p * p <= x; p++) while (x % p === 0) { out.set(p, (out.get(p) || 0) + 1); x /= p; } if (x > 1) out.set(x, (out.get(x) || 0) + 1); return out; };
  const n2 = (v) => v.reduce((s, x) => s + x * x, 0);
  const isTwoSquares = (n) => { for (let a = 0; a * a <= n; a++) { const b = Math.round(Math.sqrt(n - a * a)); if (b * b === n - a * a) return true; } return false; };
  const primeCache = new Map();
  /** dc: 1, 2 or 3 (3 stands for every d ≥ 3, whose triangular faces are copies of the octant). */
  function primesOf(dc, level) {
    const key = `${dc}|${level}`;
    if (primeCache.has(key)) return primeCache.get(key);
    const verts = dc === 1 ? [[1, 0, 0]] : dc === 2 ? VERTS[level].filter((v) => v[2] === 0) : VERTS[level];
    const norms = [...new Set(verts.map(n2))].sort((a, b) => a - b);
    const lit = SIX.filter((p) => norms.some((n) => n % p === 0)), holes = SIX.filter((p) => !lit.includes(p));
    const witness = {};
    for (const p of lit) {
      const nmin = norms.find((n) => n % p === 0), v = verts.filter((u) => n2(u) === nmin).sort((a, b) => b[0] - a[0] || b[1] - a[1])[0];
      witness[p] = { norm: nmin, v };
    }
    // the two-square classification on each norm: every prime 4k + 3 occurs to an even power
    const classOk = norms.every((n) => [...factorize(n)].every(([p, e]) => p % 4 !== 3 || e % 2 === 0) === isTwoSquares(n));
    const out = { dc, level, vertices: verts.length, norms, lit, holes, witness, cells: dc === 3 ? LEVELS[level].length : dc === 2 ? 2 ** level : 1,
      fourK3: holes.filter((p) => p % 4 === 3), contiguous: lit.length === 6, classOk,
      twoSq: dc === 2 ? norms.every(isTwoSquares) : null };
    primeCache.set(key, out);
    return out;
  }
  const NOT_TWO = [6, 14, 22].map((n) => ({ n, two: isTwoSquares(n) }));
  const dcOf = (d) => (d >= 3 ? 3 : d);

  /* ---------- 5. the Hopf link, the associator and the sieve ---------- */
  const LK = { r: 0.58, tube: 0.045, pull: 1.55, w: 0.45, N: 72 };
  const circA = (t) => [LK.r * Math.cos(t), LK.r * Math.sin(t), 0];
  const circB = (t, dx) => [LK.r + dx + LK.r * Math.cos(t), 0, LK.r * Math.sin(t)];
  const distCache = new Map();
  /** The least distance between circle A and circle B moved by dx (3D), sampled and refined. */
  function minDist3(dx) {
    const key = dx.toFixed(4);
    if (distCache.has(key)) return distCache.get(key);
    let best = Infinity, bt = 0, bu = 0;
    const N = 64;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const s = v3.len(v3.sub(circA(2 * PI * i / N), circB(2 * PI * j / N, dx))); if (s < best) { best = s; bt = i; bu = j; } }
    let t = 2 * PI * bt / N, u = 2 * PI * bu / N, h = 2 * PI / N;
    for (let it = 0; it < 30; it++) {
      for (const [dt, du] of [[h, 0], [-h, 0], [0, h], [0, -h]]) { const s = v3.len(v3.sub(circA(t + dt), circB(u + du, dx))); if (s < best) { best = s; t += dt; u += du; } }
      h *= 0.6;
    }
    distCache.set(key, best);
    if (distCache.size > 600) distCache.delete(distCache.keys().next().value);
    return best;
  }
  /** The pull at which circle B first touches circle A (the tubes of radius LK.tube meet), by bisection. */
  const CONTACT = (() => { let lo = 0, hi = LK.r + 0.2; for (let it = 0; it < 40; it++) { const m = (lo + hi) / 2; if (minDist3(m) > 2 * LK.tube) lo = m; else hi = m; } return lo; })();
  const lkCache = new Map();
  /** The Gauss linking integral of A and B moved by dx (null when they touch). */
  function linking(dx) {
    const key = dx.toFixed(3);
    if (lkCache.has(key)) return lkCache.get(key);
    if (minDist3(dx) < 1e-3) { lkCache.set(key, null); return null; }
    const N = LK.N, h = 2 * PI / N;
    let s = 0;
    for (let i = 0; i < N; i++) {
      const t = i * h, a = circA(t), da = [-LK.r * Math.sin(t), LK.r * Math.cos(t), 0];
      for (let j = 0; j < N; j++) {
        const u = j * h, b = circB(u, dx), db = [-LK.r * Math.sin(u), 0, LK.r * Math.cos(u)], r = v3.sub(a, b), q = v3.len(r);
        s += v3.dot(v3.cross(da, db), r) / (q * q * q);
      }
    }
    const out = s * h * h / (4 * PI);
    lkCache.set(key, out);
    if (lkCache.size > 400) lkCache.delete(lkCache.keys().next().value);
    return out;
  }
  /** The state of the pull at λ in dimension d: the pull asked for, the pull reached, the lift w, distances. */
  function linkOf(d, lam) {
    const ask = LK.pull * lam;
    if (d <= 2) return { d, lam, ask, dx: ask, w: 0, blocked: false, d3: null, d4: null, lk: null, contact: CONTACT };
    if (d === 3) {
      const dx = Math.min(ask, CONTACT);
      return { d, lam, ask, dx, w: 0, blocked: ask > CONTACT, d3: minDist3(dx), d4: null, contact: CONTACT, get lk() { return linking(dx); } };
    }
    const w = LK.w * Math.sin(PI * lam), d3 = minDist3(ask);
    // the linking number of the 3D shadow exists only while the shadows do not cross
    return { d, lam, ask, dx: ask, w, blocked: false, d3, d4: Math.hypot(d3, w), contact: CONTACT, get lk() { return d3 > 2 * LK.tube ? linking(ask) : null; } };
  }
  /** The least 4D distance along the whole lift path (d ≥ 4) and the least 3D distance of the shadow. */
  const LIFT = (() => { let d4 = Infinity, d3 = Infinity, at = 0; for (let k = 0; k <= 200; k++) { const s = linkOf(4, k / 200); if (s.d4 < d4) { d4 = s.d4; at = k / 200; } d3 = Math.min(d3, s.d3); } return { d4, d3, at }; })();

  /* quaternions and octonions by Cayley–Dickson doubling: (a, b)(c, d) = (ac − d*b, da + bc*) */
  const qmul = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
  const qconj = (a) => [a[0], -a[1], -a[2], -a[3]];
  const omul = (x, y) => {
    const a = x.slice(0, 4), b = x.slice(4), c = y.slice(0, 4), e = y.slice(4);
    const p = qmul(a, c).map((v, i) => v - qmul(qconj(e), b)[i]), q = qmul(e, a).map((v, i) => v + qmul(b, qconj(c))[i]);
    return p.concat(q);
  };
  const OE = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, k) => (k === i ? 1 : 0)));
  const ALG = (() => {
    const assoc = (a, b, c) => { const l = omul(omul(a, b), c), r = omul(a, omul(b, c)); return l.map((v, i) => v - r[i]); };
    const triples = []; let zero = 0, two = 0;
    for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) for (let c = b + 1; c <= 7; c++) {
      const s = v3.len([0, 0, 0]) + Math.hypot(...assoc(OE[a], OE[b], OE[c]));
      triples.push({ a, b, c, norm: s, line: (a ^ b) === c }); if (s < 1e-12) zero++; else if (Math.abs(s - 2) < 1e-12) two++;
    }
    const left = omul(omul(OE[1], OE[2]), OE[4]), right = omul(OE[1], omul(OE[2], OE[4]));
    const idx = (v) => { const k = v.findIndex((x) => Math.abs(x) > 0.5); return { k, s: Math.sign(v[k]) }; };
    // quaternions: the imaginary units and all 24 Hurwitz units (±1, ±i, ±j, ±k, (±1 ± i ± j ± k)/2)
    const H = [];
    for (let k = 0; k < 4; k++) for (const s of [1, -1]) H.push(Array.from({ length: 4 }, (_, i) => (i === k ? s : 0)));
    for (let m = 0; m < 16; m++) H.push([0, 1, 2, 3].map((i) => ((m >> i) & 1 ? -0.5 : 0.5)));
    const near = (u) => H.findIndex((h) => h.every((x, i) => Math.abs(x - u[i]) < 1e-12));
    let closed = true, worst = 0;
    for (const a of H) for (const b of H) { if (near(qmul(a, b)) < 0) closed = false; for (const c of H) { const l = qmul(qmul(a, b), c), r = qmul(a, qmul(b, c)); worst = Math.max(worst, ...l.map((x, i) => Math.abs(x - r[i]))); } }
    const qi = [0, 1, 0, 0], qj = [0, 0, 1, 0], qk = [0, 0, 0, 1];
    const ijk = qmul(qmul(qi, qj), qk), ijk2 = qmul(qi, qmul(qj, qk));
    const doubled = H.slice(0).map((h) => h.map((x) => 2 * x)).map((v) => v.reduce((s, x) => s + x * x, 0));
    return { octo: { triples: triples.length, zero, two, lines: triples.filter((t) => t.line).length, lineZero: triples.every((t) => (t.line ? t.norm < 1e-12 : Math.abs(t.norm - 2) < 1e-12)), left: idx(left), right: idx(right) },
      quat: { units: H.length, closed, worst, ijk: ijk[0], ijk2: ijk2[0], doubledNorms: [...new Set(doubled)] } };
  })();

  /* the seven-row sieve: rows d = 1 … 7, columns = the six tests; each cell says how it was decided */
  const TESTS = ['closure', 'core', 'klein', 'primes', 'link', 'assoc'];
  const SIEVE = Array.from({ length: 7 }, (_, r) => {
    const d = r + 1, C = closureOf(d), S = simplexOf(d), K = kleinOf(d), Pr = primesOf(dcOf(d), 3);
    const link = d === 3 ? { pass: true, how: 'NUM' } : d >= 4 ? { pass: false, how: 'NUM' } : { pass: false, how: 'ARGUED' };
    const assoc = d === 1 || d === 3 ? { pass: true, how: 'NUM' } : d === 7 ? { pass: false, how: 'NUM' } : { pass: false, how: 'ARGUED' };
    const cells = [
      { pass: C.leak === 0, how: 'NUM' }, { pass: S.simplex, how: 'NUM' }, { pass: K.bijection, how: 'NUM' },
      { pass: Pr.contiguous, how: 'NUM' }, link, assoc
    ];
    return { d, cells, passes: cells.filter((c) => c.pass).length };
  });

  /* ---------- state ---------- */
  const S = { scene: 'closure', lens: 'math', d: 3, lam: 1 };
  const levelOf = (lam) => clamp(Math.floor(3 * lam + 1e-9), 0, 3);
  function model() {
    return { d: S.d, lam: S.lam, level: levelOf(S.lam), C: closureOf(S.d), X: simplexOf(S.d), K: kleinOf(S.d), Pr: primesOf(dcOf(S.d), levelOf(S.lam)), Lk: linkOf(S.d, S.lam) };
  }

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probe = document.createElement('div'); probe.hidden = true; probe.style.position = 'absolute'; tagBox.appendChild(probe);
  const options = { canvas: $('cv'), yaw: VIEWS.closure[0], pitch: VIEWS.closure[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
    for (const el of [$('hudTl'), $('dimChips')]) { const b = boxOf(el, sr); if (b) out.push(b); }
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
  let LB = [], OBST = [], BOUNDS = null, PLACED = [], FIXED = [];
  /** A label pinned at its world point (numbers on tiles); its box is an obstacle for the other labels. */
  /** A group of labels pinned at their world points (numbers on tiles, row and column names): all of them or none.
      The group is dropped when one of its boxes leaves the stage or meets another, the HUD or a label already pinned;
      pinned boxes are obstacles for the labels placed later. Returns whether the group was placed. */
  function pinGroup(items) {
    if (TRV.thumbMode) return false;
    const boxes = items.map((it) => {
      const q = sc.p(it.p), [w, h] = sizeOf(it.html, it.cls), x = it.align === 'right' ? q[0] - w / 2 - 3 : it.align === 'left' ? q[0] + w / 2 + 3 : q[0];
      return { it, c: [x, q[1]], b: { x: x - w / 2, y: q[1] - h / 2, w, h } };
    });
    const inside = (b) => b.x >= BOUNDS.x && b.y >= BOUNDS.y && b.x + b.w <= BOUNDS.x + BOUNDS.w && b.y + b.h <= BOUNDS.y + BOUNDS.h;
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i].b;
      if (!b.w || !inside(b) || FIXED.some((f) => meets(f, b, 1)) || OBST.some((o) => meets(o, b, 1))) return false;
      for (let j = 0; j < i; j++) if (meets(boxes[j].b, b, 1)) return false;
    }
    boxes.forEach(({ it, c, b }) => { sc.tag(it.key, c, it.html, it.cls, { screen: true }); FIXED.push(b); });
    return true;
  }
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
  const SPHERE_DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat(
    [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]].map((v) => v3.unit(v)));
  const ballPts = (c, r) => SPHERE_DIRS.map((d) => v3.add(c, v3.scale(d, r)));
  function camAxes() {
    const cy = Math.cos(sc.cam.yaw), sy = Math.sin(sc.cam.yaw), cp = Math.cos(sc.cam.pitch), sp = Math.sin(sc.cam.pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  }

  /* scene layouts: where each exhibit stands (independent of λ, so the frame holds while the rail plays) */
  const OCT_C = v3.unit([1, 1, 1]);                     // the centre direction of the octant
  const SIMPLEX_PAIR = { left: () => inView(VIEWS.simplex, -1.25, 0.05, 0), right: () => inView(VIEWS.simplex, 1.2, 0.05, 0) };
  const KLEIN_PAIR = { left: () => inView(VIEWS.klein, -1.2, 0, 0), right: () => inView(VIEWS.klein, 1.2, 0, 0) };
  function simplexPlaces(d) {
    if (d === 3) return [{ d: 3, c: O3, s: 1 }];
    return [{ d: 3, c: SIMPLEX_PAIR.left(), s: 0.78 }, { d, c: SIMPLEX_PAIR.right(), s: 0.86 }];
  }
  function kleinPlaces(d) {
    if (d === 3) return [{ d: 3, c: O3, s: 1 }];
    const l = KLEIN_PAIR.left(), r = KLEIN_PAIR.right();
    return [{ d: 3, c: [l[0], l[1], 0], s: 0.82 }, { d, c: [r[0], r[1], 0], s: 0.82 }];
  }
  const BOARD = 2.0;                                    // the side of a board at scale 1
  const LINK_AT = () => inView(VIEWS.link, -0.85, 0.5, 0);
  const ASSOC_AT = () => inView(VIEWS.link, 2.05, 0.78, 0);
  const SIEVE_AT = () => { const p = inView(VIEWS.link, 0.45, -1.3, 0); return [p[0], p[1], -1.0]; };
  const SIEVE_TILE = { w: 0.42, h: 0.3 };
  /** The centre of the tile of row r (d = r + 1) and column c of the sieve, on the ground. */
  const sieveAt = (r, c) => { const { Rh, Fh } = groundAxes(VIEWS.link), S0 = SIEVE_AT(); return v3.add(S0, v3.add(v3.scale(Rh, (c - 2.5) * SIEVE_TILE.w), v3.scale(Fh, (3 - r) * SIEVE_TILE.h))); };
  const REG_AT = () => v3.add(inView(VIEWS.primes, 0.1, -1.18, 0), v3.scale(OCT_C, 0.25));

  const FIT = {
    closure: () => [...ballPts(O3, 1.22)],
    simplex: (d) => simplexPlaces(d).flatMap((p) => ballPts(v3.add(p.c, v3.scale(OCT_C, p.d === 3 ? 0.19 * p.s : 0)), (p.d === 3 ? 0.95 : 1.2) * p.s)),
    klein: (d) => kleinPlaces(d).flatMap((p) => { const h = BOARD * p.s / 2; return [[-h, -h - 0.4, 0], [h, h, 0], [-h, h, 0.8 * p.s], [h, -h - 0.4, 0]].map((q) => v3.add(p.c, q)); }),
    primes: () => { const { R: Rv, U: Uv } = viewAxes(VIEWS.primes), RA = REG_AT(); return [...[[1, 0, 0], [0, 1, 0], [0, 0, 1], OCT_C].map((v) => v3.scale(v, 1.06)), ...[[-1.75, 0.38], [1.4, 0.38], [-1.75, -0.62], [1.4, -0.62]].map(([x, y]) => v3.add(RA, v3.add(v3.scale(Rv, x), v3.scale(Uv, y))))]; },
    link: () => {
      const a = LINK_AT(), as = ASSOC_AT();
      return [...ballPts(a, 0.64), ...ballPts(v3.add(a, [LK.r + LK.pull, 0, 0]), 0.64), ...ballPts(as, 0.62),
        sieveAt(-0.9, -1.4), sieveAt(-0.9, 5.7), sieveAt(6.6, -1.4), sieveAt(6.6, 5.7)];
    }
  };
  const fitCache = new Map();
  const fitPts = () => { const k = `${S.scene}|${S.d}`; if (!fitCache.has(k)) fitCache.set(k, FIT[S.scene](S.d)); return fitCache.get(k); };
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

  /* drawing helpers */
  /** The far half of a ball (about the viewer), opaque and shaded along SKY, with a glass shell in front. */
  function bowl(key, c, r, color, glass = 0.06, low = P.dim) {
    const D = sc.facing(), up = Math.abs(D[2]) < 0.95 ? [0, 0, 1] : [1, 0, 0];
    const e1 = v3.unit(v3.cross(up, D)), e2 = v3.cross(D, e1);
    const dir = (u, v) => { const th = u * PI / 2, ph = v * 2 * PI; return v3.add(v3.scale(D, -Math.cos(th)), v3.add(v3.scale(e1, Math.sin(th) * Math.cos(ph)), v3.scale(e2, Math.sin(th) * Math.sin(ph)))); };
    sc.surface(key, (u, v) => v3.add(c, v3.scale(dir(u, v), r * 0.985)), {
      u: [0, 1], v: [0, 1], nu: 10, nv: 36, value: (u, v) => v3.dot(dir(u, v), SKY), colors: [low, color], range: [-1, 1], pick: false
    });
    sc.glass(`${key}-glass`, c, r, { color: P.cyan, alpha: glass });
  }
  const rim = (c, r, s = 1) => v3.add(c, v3.scale(camAxes().U, s * r));
  /** A box [x0, x1] × [y0, y1] × [z0, z1] appended to a vertex/face list. */
  function pushBox(m, x0, x1, y0, y1, z0, z1) {
    const b = m.vertices.length;
    m.vertices.push([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    m.faces.push([b, b + 3, b + 2, b + 1], [b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7]);
  }
  /** A box on the horizontal axes a, b (unit, perpendicular) about the centre c: half-widths ha, hb, heights z0 … z1. */
  function pushOBox(m, c, a, b, ha, hb, z0, z1) {
    const q = (sa, sb, z) => [c[0] + sa * ha * a[0] + sb * hb * b[0], c[1] + sa * ha * a[1] + sb * hb * b[1], z];
    const bse = m.vertices.length;
    m.vertices.push(q(-1, -1, z0), q(1, -1, z0), q(1, 1, z0), q(-1, 1, z0), q(-1, -1, z1), q(1, -1, z1), q(1, 1, z1), q(-1, 1, z1));
    m.faces.push([bse, bse + 3, bse + 2, bse + 1], [bse + 4, bse + 5, bse + 6, bse + 7], [bse, bse + 1, bse + 5, bse + 4], [bse + 1, bse + 2, bse + 6, bse + 5], [bse + 2, bse + 3, bse + 7, bse + 6], [bse + 3, bse, bse + 4, bse + 7]);
  }
  /** A box on the plane of the unit axes a, b about c, extruded along n from h0 to h1. */
  function pushFrameBox(m, c, a, b, n, ha, hb, h0, h1) {
    const q = (sa, sb, h) => v3.add(c, v3.add(v3.add(v3.scale(a, sa * ha), v3.scale(b, sb * hb)), v3.scale(n, h)));
    const bse = m.vertices.length;
    m.vertices.push(q(-1, -1, h0), q(1, -1, h0), q(1, 1, h0), q(-1, 1, h0), q(-1, -1, h1), q(1, -1, h1), q(1, 1, h1), q(-1, 1, h1));
    m.faces.push([bse, bse + 3, bse + 2, bse + 1], [bse + 4, bse + 5, bse + 6, bse + 7], [bse, bse + 1, bse + 5, bse + 4], [bse + 1, bse + 2, bse + 6, bse + 5], [bse + 2, bse + 3, bse + 7, bse + 6], [bse + 3, bse, bse + 4, bse + 7]);
  }
  /** The screen axes of a view as world vectors: right, up and towards the viewer. */
  const viewAxes = (view) => ({ R: inView(view, 1, 0, 0), U: inView(view, 0, 1, 0), D: inView(view, 0, 0, 1) });
  /** The horizontal screen-right and away-from-viewer directions of a view. */
  const groundAxes = (view) => { const cy = Math.cos(view[0]), sy = Math.sin(view[0]); return { Rh: [cy, -sy, 0], Fh: [sy, cy, 0] }; };
  /** A spherical triangle on the sphere of radius r about c (its corners a, b, e are directions), moved by `shift`. */
  function sphTri(key, c, r, a, b, e, shift, color, s = {}) {
    const P3 = (u, v) => v3.unit(v3.add(v3.scale(a, 1 - u), v3.scale(v3.add(v3.scale(b, 1 - v), v3.scale(e, v)), u)));
    sc.surface(key, (u, v) => v3.add(v3.add(c, shift), v3.scale(P3(u, v), r)), {
      u: [0, 1], v: [0, 1], nu: s.nu || 14, nv: s.nv || 10, value: (u, v) => v3.dot(P3(u, v), SKY), colors: [P.dim, color], range: [-0.6, 1],
      grid: { every: [7, 5], color: P.ink, alpha: 0.16 }, pick: false
    });
  }

  let FRAME = null, FITTED = null, ANCHOR = null;
  function drawStage(Mx) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight, thumb = TRV.thumbMode;
    const huds = thumb ? [] : hudBoxes();
    const area = thumb ? { x: 24, y: 24, w: W - 48, h: H - 48 } : safeRect(W, H, huds);
    if (!dragging || !FITTED) { FITTED = { area }; fitTo(area, W, H); }
    OBST = huds.slice(); BOUNDS = { x: 6, y: 6, w: W - 12, h: H - 12 }; LB = []; FIXED = [];
    const tags = [];
    const at = (p, html, cls, pri, dir, near) => { if (!thumb) tags.push({ p, html, cls, pri, dir, near }); };
    sc.begin();
    let anchor = null;
    if (S.scene === 'closure') anchor = drawClosure(Mx, at);
    else if (S.scene === 'simplex') anchor = drawSimplex(Mx, at);
    else if (S.scene === 'klein') anchor = drawKlein(Mx, at);
    else if (S.scene === 'primes') anchor = drawPrimes(Mx, at);
    else anchor = drawLink(Mx, at);
    sc.end();
    ANCHOR = anchor;
    const hq = anchor && !thumb ? sc.p(anchor) : null;
    if (hq) OBST.push({ x: hq[0] - 18, y: hq[1] - 18, w: 36, h: 36 });
    OBST.push(...FIXED);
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
  function sceneCentre() {
    const pts = fitPts(); return v3.scale(pts.reduce((s, p) => v3.add(s, p), O3), 1 / pts.length);
  }

  /* -- scene 1: planes of rotation and their axes -- */
  const FAN_R = 0.7;
  function drawClosure(Mx, at) {
    const d = S.d, C = Mx.C, lam = S.lam, phys = S.lens === 'phys', ax = axesOf(d), tip = (v) => v3.scale(v, 1.16);
    if (d >= 3) bowl('ball', O3, 1, P.dim, 0.05, P.faint);
    else if (d === 2) sc.surface('plane', (u, v) => { const r = 1.08 * u, t = 2 * PI * v; return [r * Math.cos(t), r * Math.sin(t), 0]; },
      { u: [0, 1], v: [0, 1], nu: 8, nv: 48, value: (u, v) => Math.cos(2 * PI * v - 0.6) * u, colors: [P.dim, P.cyan], range: [-1, 1], grid: { every: [2, 6], color: P.ink, alpha: 0.18 }, pick: false });
    else sc.tube('rod', [[-1.15, 0, 0], [1.15, 0, 0]], { color: P.cyan, width: 9, glow: 0.15, pick: false });
    if (d >= 3) sc.circle(O3, [0, 0, 1], 1, { color: P.dim, width: 1, back: 0.2 });
    ax.forEach((c, i) => { sc.arrow(O3, tip(c), { color: P.cyan, width: 2.4, headSize: 10 }); at(tip(c), `e${SUB(i + 1)}`, 'raw c-cy', 8, null); });
    const fanPts = (ci, cj, t) => { const n = 18; return [O3, ...Array.from({ length: n + 1 }, (_, k) => v3.scale(v3.slerp(ci, cj, t * k / n), FAN_R))]; };
    const centroid = (ci, cj, t) => v3.scale(v3.slerp(ci, cj, t / 2), FAN_R * 0.62);
    C.pairs.forEach((pr, k) => {
      const ci = ax[pr.i], cj = ax[pr.j];
      if (lam > 0.001) sc.fan(fanPts(ci, cj, lam), { fill: P.magenta, alpha: d === 7 ? 0.1 : 0.26, color: P.magenta, strokeAlpha: d === 7 ? 0.35 : 0.9, width: 1.4 });
      if (d === 3) {
        // the Hodge star: e_i ∧ e_j ↦ ±e_k, a violet curl ring round the axis e_k, joined by a dashed line
        const kk = pr.rest[0], ek = ax[kk], q = v3.scale(ek, 0.8), rr = 0.13 * Math.min(1, lam * 1.4);
        const e1 = v3.unit(v3.cross(ek, Math.abs(ek[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), e2 = v3.cross(ek, e1);
        if (rr > 0.01) {
          const loop = Array.from({ length: 29 }, (_, t) => { const a = 2 * PI * t / 28; return v3.add(q, v3.add(v3.scale(e1, rr * Math.cos(a)), v3.scale(e2, rr * Math.sin(a)))); });
          sc.tube(`curl-${k}`, loop, { color: P.violet, width: 3, glow: 0.4, pick: false, occlude: false });
          sc.line([centroid(ci, cj, lam), v3.scale(ek, 0.8 - rr)], { color: P.violet, width: 1.6, dash: [4, 3], alpha: 0.9 });
        }
        if (k === 0) at(centroid(ci, cj, lam), phys ? `L${SUB('12')}` : `e${SUB(1)} ∧ e${SUB(2)}`, 'raw c-mg backed', 7, [0.6, 0.8]);
        if (k === 0 && lam > 0.2) at(q, phys ? L('进动轴 ω', 'precession axis ω') : `${STAR}(e${SUB(1)} ∧ e${SUB(2)}) = e${SUB(3)}`, 'raw c-vi backed', 9, [1, -0.6]);
      } else if (d === 4 && C.so4) {
        const partner = C.pairs.findIndex((o) => o.i === pr.rest[0] && o.j === pr.rest[1]);
        if (partner > k && lam > 0.15) sc.line([centroid(ci, cj, lam), centroid(ax[C.pairs[partner].i], ax[C.pairs[partner].j], lam)], { color: P.violet, width: 1.8, dash: [5, 3], alpha: 0.9 });
      }
    });
    if (d === 2) {
      // one plane: its axis is the normal, outside the plane
      const top = [0, 0, 0.2 + 0.95 * lam];
      sc.arrow(O3, top, { color: P.magenta, width: 3, headSize: 12 });
      sc.ring([0, 0, 0.002], { key: 'pierce', color: P.magenta, r: 7, normal: [0, 0, 1] });
      at(top, phys ? L('自旋轴离开平面', 'the spin axis leaves the plane') : `${STAR}(e${SUB(1)} ∧ e${SUB(2)}) ${L('在平面外', 'is outside the plane')}`, 'raw c-mg backed', 9, [0.8, -1]);
    }
    const msg = d === 1 ? `Λ² = 0 · ${L('没有转动面', 'no plane of rotation')}` : d === 2 ? `C(2, 2) = 1 &lt; 2` : d === 3 ? `C(3, 2) = 3 = 3` : d === 4 ? (phys ? `su(2)${SUB('L')} ⊕ su(2)${SUB('R')} · 6 = 3 + 3` : `${STAR} : Λ² → Λ² · 6 = 3 + 3`) : `C(7, 2) = 21 &gt; 7`;
    at([0, 0, d >= 3 ? -1.08 : -0.3], msg, 'raw c-ik backed', 10, [0, 1]);
    if (d >= 4) at(v3.scale(v3.unit([-1, -1, 0.4]), 0.95), `${L('溢出', 'overflow')} +${C.leak}`, 'raw c-mg backed', 8, null);
    return d >= 2 ? v3.scale(v3.slerp(ax[0], ax[1], lam), FAN_R) : null;
  }
  /** Where the handle of the closure scene sits at λ (the end of the first fan). */
  const closureAnchor = (lam) => { const ax = axesOf(S.d); return S.d >= 2 ? v3.scale(v3.slerp(ax[0], ax[1], lam), FAN_R) : null; };

  /* -- scene 2: the midpoint core -- */
  const TET = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map((v) => v3.scale(v3.unit(v), 1.0));
  function exhibit3(o, s, lam, at, phys, main) {
    // the octant of the unit sphere, its centre on o; four spherical children, corners pushed away from the core
    const c = v3.sub(o, v3.scale(OCT_C, 0.62 * s)), E = OCT;
    const m = [v3.unit([1, 1, 0]), v3.unit([0, 1, 1]), v3.unit([1, 0, 1])];       // m12, m23, m13
    const kids = [[E[0], m[0], m[2]], [m[0], E[1], m[1]], [m[2], m[1], E[2]]];
    const push = (k) => v3.scale(v3.unit(v3.sub(E[k], OCT_C)), 0.2 * lam * s);
    kids.forEach((t, k) => sphTri(`kid-${k}-${main ? 'a' : 'b'}`, c, s, t[0], t[1], t[2], push(k), P.violet));
    sphTri(`core-${main ? 'a' : 'b'}`, c, s * 1.004, m[0], m[1], m[2], O3, P.cyan);
    const mp = m.map((v) => v3.add(c, v3.scale(v, s * 1.01)));
    mp.forEach((p, k) => sc.bead(p, { key: `m-${k}-${main ? 'a' : 'b'}`, color: P.cyan, r: 4.2 }));
    E.forEach((v, k) => sc.bead(v3.add(v3.add(c, v3.scale(v, s * 1.01)), push(k)), { key: `e-${k}-${main ? 'a' : 'b'}`, color: P.violet, r: 3.6 }));
    const coreC = v3.add(c, v3.scale(OCT_C, s * 1.02));
    if (main) {
      at(coreC, phys ? L('三个转动面 = 三个中点', 'three planes = three midpoints') : `det G₃ = 1/2`, 'raw c-cy backed', 10, [0, -1]);
      at(mp[0], phys ? `L${SUB('12')}` : `m${SUB('12')}`, 'raw c-cy', 6, null);
      const k0 = v3.add(v3.add(c, v3.scale(v3.unit(v3.add(v3.add(E[0], m[0]), m[2])), s)), push(0));
      at(k0, `det G₃ = 1/4`, 'raw c-vi backed', 8, null);
      at(v3.add(c, v3.scale(OCT_C, s * 1.02 + 0.3)), '1 + 3 = 4', 'raw c-ik backed', 5, [0, -1]);
    } else at(v3.add(coreC, v3.scale(camAxes().U, 0.62 * s)), `d = 3 · det G₃ = 1/2`, 'raw c-cy backed', 9, [0, -1]);
    return v3.add(v3.add(c, v3.scale(v3.unit(v3.add(v3.add(E[0], m[0]), m[2])), s)), push(0));
  }
  function exhibitOther(d, o, s, lam, at, phys) {
    if (d === 4) {
      const T = TET.map((v) => v3.scale(v, s)), M = (i, j) => v3.scale(v3.add(T[i], T[j]), 0.5);
      const corners = { vertices: [], faces: [] };
      T.forEach((t, i) => {
        const others = [0, 1, 2, 3].filter((j) => j !== i), push = v3.scale(v3.unit(t), 0.3 * lam * s);
        const vs = [t, ...others.map((j) => M(i, j))].map((p) => v3.add(v3.add(o, p), push)), b = corners.vertices.length;
        corners.vertices.push(...vs);
        corners.faces.push([b, b + 1, b + 2], [b, b + 2, b + 3], [b, b + 3, b + 1], [b + 1, b + 3, b + 2]);
      });
      sc.poly('tet-corners', corners, { color: P.violet, edges: P.ink });
      const oct = [M(0, 1), M(2, 3), M(0, 2), M(1, 3), M(0, 3), M(1, 2)].map((p) => v3.add(o, p));     // ±x, ±y, ±z
      sc.poly('tet-core', { vertices: oct, faces: [[0, 2, 4], [2, 1, 4], [1, 3, 4], [3, 0, 4], [2, 0, 5], [1, 2, 5], [3, 1, 5], [0, 3, 5]] }, { color: P.magenta, alpha: 0.5, edges: P.magenta });
      [[0, 1], [2, 3], [4, 5]].forEach(([a, b], k) => sc.line([oct[a], oct[b]], { color: P.violet, width: 2, dash: [5, 3] }));
      oct.forEach((p, k) => sc.bead(p, { key: `oct-${k}`, color: P.magenta, r: 3.6 }));
      at(oct[0], phys ? `L${SUB('12')} ⊥ L${SUB('34')}` : `m${SUB('12')} · m${SUB('34')} = 0`, 'raw c-vi backed', 9, [1, -0.3]);
      at(v3.add(o, v3.scale(camAxes().U, 1.05 * s)), L('4 个角 + 1 个八面体', '4 corners + 1 octahedron'), 'raw c-mg backed', 10, [0, -1]);
      return v3.add(o, v3.scale(T[0], 1 + 0.3 * lam));
    }
    if (d === 2) {
      // the quarter circle of ℝ², drawn in the plane of the view so that it is seen face on
      const { e1, e2, m, c, back } = d2Frame(o, s);
      sc.surface('d2-sector', (u, v) => { const t = v * PI / 2; return v3.add(v3.add(c, back), v3.add(v3.scale(e1, s * u * Math.cos(t)), v3.scale(e2, s * u * Math.sin(t)))); },
        { u: [0, 1], v: [0, 1], nu: 6, nv: 24, value: (u, v) => v, colors: [P.dim, P.violet], range: [-0.5, 1.5], grid: { every: [2, 6], color: P.ink, alpha: 0.18 }, pick: false });
      const half = (a, b) => { const sh = v3.scale(v3.unit(v3.sub(a, m)), 0.14 * lam * s); return Array.from({ length: 17 }, (_, i) => v3.add(v3.add(c, sh), v3.scale(v3.slerp(a, b, i / 16), s))); };
      sc.tube('d2-a', half(e1, m), { color: P.violet, width: 6, pick: false });
      sc.tube('d2-b', half(e2, m), { color: P.violet, width: 6, pick: false });
      const mp = v3.add(c, v3.scale(m, s));
      sc.bead(mp, { key: 'd2-core', color: P.magenta, r: 5 });
      at(mp, L('核只是一个点 m₁₂', 'the core is one point m₁₂'), 'raw c-mg backed', 9, [0.4, -1]);
      return d2Anchor(o, s, lam);
    }
    if (d === 1) {
      sc.bead(o, { key: 'd1', color: P.violet, r: 6 });
      at(o, L('没有边，没有中点', 'no edge, no midpoint'), 'raw c-ik backed', 9, [0, -1]);
      return null;
    }
    // d = 7: the corners (tight frame) and the 21 core vertices, drawn by projection
    const ax = axesOf(7).map((v) => v3.scale(v, 0.95 * s));
    sc.glass('d7-glass', o, 0.98 * s, { color: P.magenta, alpha: 0.05 });
    bowl('d7-bowl', o, 0.98 * s, P.violet, 0.03);
    ax.forEach((v, k) => sc.bead(v3.add(o, v), { key: `d7-e-${k}`, color: P.violet, r: 3.2 }));
    pairsOf(7).forEach(([i, j], k) => sc.bead(v3.add(o, v3.scale(v3.unit(v3.add(ax[i], ax[j])), 0.72 * s)), { key: `d7-m-${k}`, color: P.magenta, r: 2.8 }));
    at(v3.add(o, v3.scale(camAxes().U, 1.05 * s)), L('核有 21 个顶点 ≠ 7', 'the core has 21 vertices ≠ 7'), 'raw c-mg backed', 10, [0, -1]);
    return null;
  }
  /** The frame of the d = 2 exhibit: e₁ and e₂ along the screen axes of the view, the sector a little behind its arc. */
  function d2Frame(o, s) {
    const { R, U, D } = viewAxes(VIEWS.simplex), e1 = v3.unit(v3.sub(R, v3.scale(U, 0.35))), e2 = v3.unit(v3.add(U, v3.scale(R, 0.35))), m = v3.unit(v3.add(e1, e2));
    return { e1, e2, m, c: v3.sub(o, v3.scale(m, 0.6 * s)), back: v3.scale(D, -0.02) };
  }
  const d2Anchor = (o, s, lam) => { const { e1, m, c } = d2Frame(o, s); return v3.add(v3.add(c, v3.scale(v3.unit(v3.sub(e1, m)), 0.14 * lam * s)), v3.scale(v3.slerp(e1, m, 0.5), s)); };
  function drawSimplex(Mx, at) {
    const phys = S.lens === 'phys';
    let anchor = null;
    for (const p of simplexPlaces(S.d)) {
      if (p.d === 3) { const a = exhibit3(p.c, p.s, S.d === 3 ? S.lam : 1, at, phys, S.d === 3); if (S.d === 3) anchor = a; }
      else anchor = exhibitOther(p.d, p.c, p.s, S.lam, at, phys);
    }
    return anchor;
  }
  const simplexAnchor = (lam) => {
    const places = simplexPlaces(S.d), p = places[places.length - 1];
    if (p.d === 3) { const c = v3.sub(p.c, v3.scale(OCT_C, 0.62 * p.s)), m = [v3.unit([1, 1, 0]), v3.unit([1, 0, 1])]; return v3.add(v3.add(c, v3.scale(v3.unit(v3.add(v3.add(OCT[0], m[0]), m[1])), p.s)), v3.scale(v3.unit(v3.sub(OCT[0], OCT_C)), 0.2 * lam * p.s)); }
    if (p.d === 4) return v3.add(p.c, v3.scale(TET[0], p.s * (1 + 0.3 * lam)));
    if (p.d === 2) return d2Anchor(p.c, p.s, lam);
    return null;
  };

  /* -- scene 3: cells on the operator board -- */
  function drawBoard(d, o, s, lam, at, phys, main) {
    const K = kleinOf(d), n = K.n, B = BOARD * s, h0 = B / 2, slot = B / n, level = levelOf(lam), f = 3 * lam - level;
    const layerH = d === 7 ? 0.62 * s / 16 : d === 4 ? 0.15 * s : 0.2 * s;
    const sfx = main ? 'a' : 'b';
    const gridN = n <= 16 ? n : 16;
    sc.surface(`board-${sfx}`, (u, v) => v3.add(o, [-h0 + B * u, -h0 + B * v, -0.012]), {
      u: [0, 1], v: [0, 1], nu: gridN, nv: gridN, value: (u, v) => u - v, colors: [P.faint, P.dim], range: [-1.5, 1.5],
      grid: { every: [1, 1], color: P.ink, alpha: n <= 16 ? 0.22 : 0.12 }, pick: false });
    const XY = (r, c) => [o[0] - h0 + c * slot, o[1] + h0 - r * slot];        // row r from the back edge, column c from the left
    const groups = { cy: { vertices: [], faces: [] }, vi: { vertices: [], faces: [] }, mg: { vertices: [], faces: [] } };
    const blocks = blocksOf(d, level);
    const gap = slot * (n >= 64 ? 0.04 : 0.07 + (level < 3 ? 0.14 * f : 0));
    const put = (b) => {
      const [x0, y1] = XY(b.r0, b.c0), [x1, y0] = XY(b.r1, b.c1), g = Math.min(gap * (b.c1 - b.c0 > 1 ? 1.6 : 1), (x1 - x0) * 0.3);
      const diag = b.r0 === b.c0 && b.r1 === b.c1;
      // layer 0 holds the operator slots (diagonal violet, the rest cyan); every layer above it is a ghost (magenta)
      if (b.l0 === 0) pushBox(diag ? groups.vi : groups.cy, x0 + g, x1 - g, y0 + g, y1 - g, o[2], o[2] + layerH);
      const lo = Math.max(1, b.l0);
      if (b.l1 > lo) pushBox(groups.mg, x0 + g, x1 - g, y0 + g, y1 - g, o[2] + lo * layerH + 0.004, o[2] + b.l1 * layerH);
    };
    if (blocks) blocks.forEach(put);
    else put({ r0: 0, r1: n, c0: 0, c1: n, l0: 0, l1: K.layers });           // d = 7 beyond level 1: the layers lumped
    if (groups.cy.faces.length) sc.poly(`cells-cy-${sfx}`, groups.cy, { color: P.cyan, edges: P.ink });
    if (groups.vi.faces.length) sc.poly(`cells-vi-${sfx}`, groups.vi, { color: P.violet, edges: P.ink });
    if (groups.mg.faces.length) sc.poly(`cells-mg-${sfx}`, groups.mg, { color: P.magenta, edges: P.ink });
    // empty slots: magenta outlines (never filled at any level)
    if (K.empty) for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const plan = K.plan, assigned = plan.S.slice(0, plan.total);
      const fixedBit = (t, k) => !assigned.some(([u, b]) => u === t && b === k);
      let occ = true; for (let k = 0; k < d; k++) { if (fixedBit('r', k) && ((r >> k) & 1)) occ = false; if (fixedBit('c', k) && ((c >> k) & 1)) occ = false; }
      if (occ) continue;
      const [x0, y1] = XY(r, c), [x1, y0] = XY(r + 1, c + 1), g = slot * 0.14, z = o[2] + 0.004;
      sc.line([[x0 + g, y0 + g, z], [x1 - g, y0 + g, z], [x1 - g, y1 - g, z], [x0 + g, y1 - g, z]], { color: P.magenta, width: 1.6, close: true, alpha: 0.95 });
    }
    // the Klein gluing of the 8 × 8 board: one pair of edges straight, the other with a flip
    if (d === 3 && main) {
      const e = h0 + 0.12, eb = h0 + 0.3, z = o[2] + 0.01, arr = (a, b, col) => sc.arrow(v3.add(o, a), v3.add(o, b), { color: col, width: 2.2, headSize: 9 });
      arr([-eb, -0.45 * B, z], [-eb, 0.25 * B, z], P.cyan); arr([e, -0.45 * B, z], [e, 0.25 * B, z], P.cyan);
      arr([-0.25 * B, -e, z], [0.45 * B, -e, z], P.violet); arr([0.25 * B, eb, z], [-0.45 * B, eb, z], P.violet);
      at(v3.add(o, [e + 0.02, 0.36 * B, z]), `χ = ${K.chi.chi}`, 'raw c-ik backed', 6, [1, 0]);
    }
    const lead = main ? L('胞', 'cells') : `d = ${d}`;
    const top = v3.add(o, [0, h0 + 0.1, 0.4 * s]);
    if (main || d !== 3) {
      const ratio = `${K.cells} ${K.cells === K.slots ? '=' : K.cells < K.slots ? '&lt;' : '&gt;'} ${K.slots}`;
      const law = `2${SUP('3d−3')} ${K.cells === K.slots ? '=' : K.cells < K.slots ? '&lt;' : '&gt;'} 2${SUP('2d')}`;
      at(top, main ? (phys ? (d === 3 ? L('56 相干 + 8 布居', '56 coherences + 8 populations') : ratio) : `${law} · ${ratio}`) : `${lead} · ${ratio}`, `raw ${K.bijection ? 'c-cy' : 'c-mg'} backed`, 10, [0, -1]);
    } else at(top, `d = 3 · 64 = 64`, 'raw c-cy backed', 9, [0, -1]);
    if (K.empty && level === 3) at(v3.add(o, [h0 * 0.55, -h0 * 0.55, 0.1]), phys ? L(`漏掉的相干 ${K.empty}`, `lost coherence ${K.empty}`) : L(`空 ${K.empty} 格`, `${K.empty} empty slots`), 'raw c-mg backed', 8, null);
    if (K.ghost && level === 3) at(v3.add(o, [h0 * 0.5, -h0 * 0.4, K.layers * layerH]), phys ? L(`幽灵胞 ${K.ghost}`, `ghost cells ${K.ghost}`) : L(`多出 ${K.ghost} 个胞`, `${K.ghost} surplus cells`), 'raw c-mg backed', 8, null);
    // the ruler of L along the front edge (the handle's path)
    const r0 = v3.add(o, [-h0, -h0 - 0.26 * s, 0]), r1 = v3.add(o, [h0, -h0 - 0.26 * s, 0]);
    if (main || d !== 3) {
      sc.line([r0, r1], { color: P.ink, width: 1.4, alpha: 0.7 });
      for (let k = 0; k <= 3; k++) { const p = v3.lerp(r0, r1, k / 3); sc.line([v3.add(p, [0, -0.05, 0]), v3.add(p, [0, 0.05, 0])], { color: P.ink, width: 1.4, alpha: 0.8 }); }
      at(v3.lerp(r0, r1, 0.5), `L = ${fix(3 * lam, 1)}`, 'raw c-ik small', 4, [0, 1]);
    }
    return v3.lerp(r0, r1, lam);
  }
  function drawKlein(Mx, at) {
    const phys = S.lens === 'phys';
    let anchor = null;
    for (const p of kleinPlaces(S.d)) { const a = drawBoard(p.d, p.c, p.s, p.d === S.d || S.d === 3 ? S.lam : 1, at, phys, p.d === S.d); if (p.d === S.d) anchor = a; }
    return anchor;
  }
  const kleinAnchor = (lam) => { const ps = kleinPlaces(S.d), p = ps[ps.length - 1], h0 = BOARD * p.s / 2; return v3.lerp(v3.add(p.c, [-h0, -h0 - 0.26 * p.s, 0]), v3.add(p.c, [h0, -h0 - 0.26 * p.s, 0]), lam); };

  /* -- scene 4: the primes of the midpoint norms -- */
  const PR_R = 1;
  function drawPrimes(Mx, at) {
    const d = S.d, dc = dcOf(d), level = Mx.level, phys = S.lens === 'phys';
    const cells = LEVELS[level], pos = (v) => v3.scale(v3.unit(v), PR_R * 1.002);
    const edgeOnly = dc <= 2;
    if (dc >= 2) {
      const mesh = { vertices: [], faces: [] };
      cells.forEach((t) => { const b = mesh.vertices.length; mesh.vertices.push(...t.map(pos)); mesh.faces.push([b, b + 1, b + 2]); });
      sc.poly('pr-patch', mesh, { color: dc === 3 ? P.cyan : P.dim, alpha: edgeOnly ? 0.28 : 1, edges: P.ink });
    }
    // the edge z = 0: the d = 2 world, its vertices on the arc
    const arc = Array.from({ length: 33 }, (_, i) => v3.scale(v3.slerp([1, 0, 0], [0, 1, 0], i / 32), PR_R * 1.012));
    if (dc >= 2) sc.tube('pr-edge', arc, { color: dc === 2 ? P.cyan : P.violet, width: dc === 2 ? 5 : 3.2, glow: 0.3, pick: false });
    if (dc === 2) VERTS[level].filter((v) => v[2] === 0).forEach((v, k) => sc.bead(pos(v), { key: `pr-e-${k}`, color: P.cyan, r: 3.4 }));
    if (dc === 1) { sc.bead(pos([1, 0, 0]), { key: 'pr-one', color: P.cyan, r: 6 }); at(pos([1, 0, 0]), L('只有 (1)：范数 1', 'only (1): norm 1'), 'raw c-ik backed', 9, null); }
    // witnesses: the first vertex whose squared norm each prime divides
    const Pr = Mx.Pr;
    const order = [3, 7, 11, 13, 5, 2];
    order.forEach((p, k) => {
      const w = Pr.witness[p]; if (!w) return;
      const q = pos(w.v), fresh = p === 3 || p === 7 || p === 11;
      sc.bead(q, { key: `pr-w-${p}`, color: fresh && dc === 3 ? P.cyan : P.violet, r: 4.6 });
      const txt = w.norm === p ? `${p}` : `${w.norm} = ${w.norm / p}·${p}`;
      at(q, `${phys && fresh && dc === 3 ? `${L('补上', 'fills')} ` : ''}${txt}`, `raw ${fresh && dc === 3 ? 'c-cy' : 'c-vi'} backed small`, 8 - k * 0.5, null, true);
    });
    // the register: one tile per prime on a panel facing the default view; two rows when the edge and the octant meet
    const rows = dc === 3 ? [{ dc: 2, label: 'x² + y²' }, { dc: 3, label: d === 3 ? 'x² + y² + z²' : `d = ${d}` }] : [{ dc, label: dc === 2 ? 'x² + y²' : 'x²' }];
    const RA = REG_AT(), { R: Rv, U: Uv, D: Dv } = viewAxes(VIEWS.primes);
    const tileW = 0.28, gapW = 0.1, tile = { cy: { vertices: [], faces: [] }, mg: { vertices: [], faces: [] } };
    const gp = (x, y) => v3.add(RA, v3.add(v3.scale(Rv, x), v3.scale(Uv, y)));
    rows.forEach((row, ri) => {
      const st = primesOf(row.dc, level), y = rows.length === 1 ? 0 : 0.19 - ri * 0.38;
      SIX.forEach((p, k) => {
        const c = gp((k - 2.5) * (tileW + gapW), y), lit = st.lit.includes(p), hz = lit ? 0.16 : 0.02;
        pushFrameBox(lit ? tile.cy : tile.mg, c, Rv, Uv, Dv, tileW / 2, 0.15, 0, hz);
      });
      at(gp(-3 * (tileW + gapW) - 0.08, y), row.label, 'raw c-ik small', 2, [-1, 0]);
    });
    // the primes, once per column above the top row
    const topY = rows.length === 1 ? 0 : 0.19;
    pinGroup(SIX.map((p, k) => ({ key: `prime-${p}`, p: gp((k - 2.5) * (tileW + gapW), topY + 0.24), html: `${p}`, cls: 'raw c-ik small' })));
    if (tile.cy.faces.length) sc.poly('pr-tiles-cy', tile.cy, { color: P.cyan, edges: P.ink });
    if (tile.mg.faces.length) sc.poly('pr-tiles-mg', tile.mg, { color: P.magenta, edges: P.ink });
    // the ruler of L under the register (the handle's path)
    const ry = rows.length === 1 ? -0.34 : -0.54, r0 = gp(-1.1, ry), r1 = gp(1.1, ry);
    sc.line([r0, r1], { color: P.ink, width: 1.4, alpha: 0.7 });
    for (let k = 0; k <= 3; k++) { const p = v3.lerp(r0, r1, k / 3); sc.line([v3.add(p, v3.scale(Uv, -0.05)), v3.add(p, v3.scale(Uv, 0.05))], { color: P.ink, width: 1.4, alpha: 0.8 }); }
    at(v3.lerp(r0, r1, 0.5), `L = ${level}`, 'raw c-ik small', 4, [0, 1]);
    if (dc === 2 && level === 3) at(pos([1, 1, 0]), phys ? L('费马盲洞 4k + 3', 'blind holes 4k + 3') : L('漏掉 3、7、11', 'misses 3, 7, 11'), 'raw c-mg backed', 9, [0.3, 1]);
    return v3.lerp(r0, r1, S.lam);
  }
  const primesAnchor = (lam) => {
    const RA = REG_AT(), { R: Rv, U: Uv } = viewAxes(VIEWS.primes), y = dcOf(S.d) === 3 ? -0.54 : -0.34;
    return v3.add(RA, v3.add(v3.scale(Rv, -1.1 + 2.2 * lam), v3.scale(Uv, y)));
  };

  /* -- scene 5: the Hopf link, the associator and the sieve -- */
  function drawLink(Mx, at) {
    const d = S.d, Lk = Mx.Lk, phys = S.lens === 'phys', A0 = LINK_AT();
    const ring = (f) => Array.from({ length: 73 }, (_, i) => v3.add(A0, f(2 * PI * i / 72)));
    if (d >= 2) {
      if (d === 2) {
        // in the plane: two circles apart (or nested); there is no linked position
        sc.tube('lk-a', ring((t) => [LK.r * Math.cos(t), LK.r * Math.sin(t), 0]), { color: P.cyan, width: 7, glow: 0.3, pick: false });
        const cx = 2 * LK.r + 0.2 + 0.8 * Lk.ask;
        sc.tube('lk-b', ring((t) => [cx + 0.5 * LK.r * Math.cos(t), 0.5 * LK.r * Math.sin(t), 0]), { color: P.violet, width: 7, glow: 0.3, pick: false });
        at(v3.add(A0, [cx, 0, 0]), L('平面上只能相套或分开', 'in a plane: nested or apart'), 'raw c-ik backed', 9, [0.5, -1]);
      } else {
        sc.tube('lk-a', ring(circA), { color: P.cyan, width: 7, glow: 0.3, pick: false });
        const lifted = d >= 4 && Lk.w > 0.05;
        sc.tube('lk-b', ring((t) => circB(t, Lk.dx)), { color: lifted ? P.magenta : P.violet, width: 7, glow: 0.3, pick: false });
        if (d === 3 && Lk.blocked) {
          // the pull asked for: a dashed ghost of the circle and the strain to it; the contact point
          sc.line(ring((t) => circB(t, Lk.ask)), { color: P.violet, width: 1.2, dash: [5, 4], alpha: 0.7 });
          sc.line([v3.add(A0, [LK.r + Lk.dx, 0, 0]), v3.add(A0, [LK.r + Lk.ask, 0, 0])], { color: P.magenta, width: 1.6, dash: [4, 3] });
          sc.bead(v3.add(A0, [LK.r, 0, 0]), { key: 'lk-contact', color: P.magenta, r: 5 });
          at(v3.add(A0, [LK.r, 0, 0]), phys ? L('阴阳锁住', 'yin and yang lock') : L('碰上：拉不开', 'contact: cannot pull apart'), 'raw c-mg backed', 10, [0, 1]);
        }
        if (d >= 4) {
          // the lift: a gauge of w beside circle B
          const g0 = v3.add(A0, [LK.r + Lk.dx + LK.r + 0.18, 0, -0.45]), g1 = v3.add(g0, [0, 0, 0.9]);
          sc.line([g0, g1], { color: P.ink, width: 1.2, alpha: 0.6 });
          sc.bead(v3.add(g0, [0, 0, 0.9 * Lk.w / LK.w * 0.95]), { key: 'lk-w', color: P.magenta, r: 4 });
          at(g1, `w = ${fix(Lk.w, 2)}`, 'raw c-mg small', 7, [1, 0]);
        }
        const lkTxt = Lk.lk == null ? '—' : fix(Lk.lk, 2);
        at(v3.add(A0, [0, 0, LK.r + 0.08]), d === 3 ? (phys ? L(`拓扑锁 Lk = ${lkTxt}`, `topological lock Lk = ${lkTxt}`) : `Lk = ${lkTxt}`) : `Lk${SUB(L('影子', 'shadow'))} = ${lkTxt}`, 'raw c-cy backed', 9, [0, -1]);
      }
    } else at(A0, L('ℝ¹ 里放不下一个圆', 'no circle fits in ℝ¹'), 'raw c-ik backed', 9, [0, -1]);
    // the associator exhibit, facing the default view
    const AC = ASSOC_AT(), R = inView(VIEWS.link, 1, 0, 0), U = inView(VIEWS.link, 0, 1, 0), pt = (x, y) => v3.add(AC, v3.add(v3.scale(R, x), v3.scale(U, y)));
    if (d === 3) {
      const rr = 0.42, P3 = [0, 1, 2].map((k) => pt(rr * Math.cos(PI / 2 + 2 * PI * k / 3), rr * Math.sin(PI / 2 + 2 * PI * k / 3)));
      sc.line(Array.from({ length: 49 }, (_, i) => pt(rr * Math.cos(2 * PI * i / 48), rr * Math.sin(2 * PI * i / 48))), { color: P.cyan, width: 1.6, alpha: 0.8 });
      ['i', 'j', 'k'].forEach((nm, k) => { sc.bead(P3[k], { key: `q-${k}`, color: P.cyan, r: 5 }); at(P3[k], nm, 'raw c-cy', 6, null); });
      at(pt(0, -rr - 0.2), '(ij)k = i(jk) = −1', 'raw c-cy backed', 9, [0, 1]);
    } else if (d === 7) {
      const rr = 0.48, V = [0, 1, 2].map((k) => pt(rr * Math.cos(PI / 2 + 2 * PI * k / 3), rr * Math.sin(PI / 2 + 2 * PI * k / 3)));
      const mid = (a, b) => v3.lerp(a, b, 0.5), Cn = pt(0, 0);
      const pos = { 1: V[0], 2: V[1], 4: V[2], 3: mid(V[0], V[1]), 6: mid(V[1], V[2]), 5: mid(V[0], V[2]), 7: Cn };
      [[1, 3, 2], [2, 6, 4], [1, 5, 4], [1, 7, 6], [2, 7, 5], [4, 7, 3]].forEach(([a, , c]) => sc.line([pos[a], pos[c]], { color: P.ink, width: 1.2, alpha: 0.55 }));
      sc.line(Array.from({ length: 49 }, (_, i) => pt(rr / 2 * Math.cos(2 * PI * i / 48), rr / 2 * Math.sin(2 * PI * i / 48))), { color: P.ink, width: 1.2, alpha: 0.55 });
      sc.fan([pos[1], pos[2], pos[4]], { fill: P.magenta, alpha: 0.18 });
      Object.entries(pos).forEach(([k, p]) => sc.bead(p, { key: `f-${k}`, color: ['1', '2', '4', '7'].includes(k) ? P.magenta : P.violet, r: 4 }));
      at(pos[7], `e${SUB(7)}`, 'raw c-mg small', 5, [0.6, 0.7]);
      at(pt(0, -rr - 0.22), `(e${SUB(1)}e${SUB(2)})e${SUB(4)} = e${SUB(7)} ≠ e${SUB(1)}(e${SUB(2)}e${SUB(4)})`, 'raw c-mg backed', 9, [0, 1]);
    } else if (d === 1) {
      sc.bead(pt(0, 0), { key: 'c-i', color: P.cyan, r: 5 });
      at(pt(0, -0.2), 'ℂ: i · i = −1', 'raw c-cy backed', 8, [0, 1]);
    } else at(pt(0, 0), L(`ℝ${d === 2 ? '²' : '⁴'} 上没有叉积`, `no cross product on ℝ${d === 2 ? '²' : '⁴'}`), 'raw c-ik backed', 8, [0, 1]);
    // the seven-row sieve on the floor: rows d = 1 … 7 from the far edge, columns the six tests
    const { Rh, Fh } = groundAxes(VIEWS.link), tw = SIEVE_TILE.w, th = SIEVE_TILE.h, z0 = SIEVE_AT()[2];
    const groups = { cy: { vertices: [], faces: [] }, mg: { vertices: [], faces: [] } };
    SIEVE.forEach((row, r) => row.cells.forEach((cell, c) => {
      const q = sieveAt(r, c), hz = cell.pass ? 0.07 : 0.015;
      pushOBox(cell.pass ? groups.cy : groups.mg, q, Rh, Fh, tw * 0.42, th * 0.4, z0, z0 + hz);
    }));
    sc.poly('sieve-cy', groups.cy, { color: P.cyan, edges: P.ink });
    sc.poly('sieve-mg', groups.mg, { color: P.magenta, edges: P.ink });
    const cur = S.d - 1, zc = z0 + 0.08, cl = (x, y) => { const q = sieveAt(cur + y, x); return [q[0], q[1], zc]; };
    sc.line([cl(-0.55, -0.5), cl(5.55, -0.5), cl(5.55, 0.5), cl(-0.55, 0.5)], { color: P.amber, width: 2.4, close: true });
    // the current row first (its name and its count), then the other row names (all, else 1, 3, 7), then the columns
    const rowTag = (r) => ({ key: `row-${r}`, p: sieveAt(r, -0.6), html: `d = ${r + 1}`, cls: `raw ${r === cur ? 'c-ik' : 'c-dm'} small`, align: 'right' });
    pinGroup([rowTag(cur), { key: 'row-pass', p: sieveAt(cur, 5.6), html: `${SIEVE[cur].passes}/6`, cls: `raw ${SIEVE[cur].passes === 6 ? 'c-cy' : 'c-mg'} small`, align: 'left' }]);
    const others = SIEVE.map((_, r) => r).filter((r) => r !== cur);
    if (!pinGroup(others.map(rowTag))) pinGroup([0, 2, 6].filter((r) => r !== cur).map(rowTag));
    pinGroup(['Λ²', 'Δ', '2ⁿ', 'p', 'Lk', 'ℍ'].map((hd, c) => ({ key: `col-${c}`, p: sieveAt(-0.75, c), html: hd, cls: 'raw c-dm small' })));
    // the handle: the centre of circle B where the pull asks it to be
    return d >= 3 ? v3.add(A0, [LK.r + Lk.ask, 0, 0]) : d === 2 ? v3.add(A0, [2 * LK.r + 0.2 + 0.8 * Lk.ask, 0, 0]) : null;
  }
  const linkAnchor = (lam) => { const A0 = LINK_AT(); return S.d >= 3 ? v3.add(A0, [LK.r + LK.pull * lam, 0, 0]) : S.d === 2 ? v3.add(A0, [2 * LK.r + 0.2 + 0.8 * LK.pull * lam, 0, 0]) : null; };

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  let dragging = null;
  const anchorAt = (lam) => (S.scene === 'closure' ? closureAnchor(lam) : S.scene === 'simplex' ? simplexAnchor(lam) : S.scene === 'klein' ? kleinAnchor(lam) : S.scene === 'primes' ? primesAnchor(lam) : linkAnchor(lam));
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
  const cmp = (a, b) => (a === b ? '=' : a < b ? '&lt;' : '&gt;');
  const LEGENDS = {
    closure: () => (S.d >= 2 ? [['cy', L('轴 e<sub>i</sub>', 'axes e<sub>i</sub>')], ['mg', S.lens === 'phys' ? L('角动量面', 'planes of angular momentum') : L('转动面 e<sub>i</sub> ∧ e<sub>j</sub>', 'planes e<sub>i</sub> ∧ e<sub>j</sub>')], ['vi', L(`对偶 ${STAR}`, `dual ${STAR}`)], ['am', L('手柄 λ', 'handle λ')]] : [['cy', L('唯一的轴', 'the only axis')]]),
    simplex: () => [['cy', L('中点核', 'midpoint core')], ['vi', L('角上单形', 'corner simplices')], ['mg', L('八面体 · 多出的核顶点', 'octahedron · surplus core vertices')], ['am', L('手柄 λ', 'handle λ')]],
    klein: () => [['cy', S.lens === 'phys' ? L('相干', 'coherence') : L('非对角胞', 'off-diagonal cells')], ['vi', S.lens === 'phys' ? L('布居', 'populations') : L('对角胞', 'diagonal cells')], ['mg', L('空格 · 幽灵胞', 'empty slots · ghost cells')], ['am', L('手柄 L', 'handle L')]],
    primes: () => [['cy', L('点亮的素数', 'primes lit')], ['mg', S.lens === 'phys' ? L('费马盲洞', 'blind holes') : L('缺的素数', 'missing primes')], ['vi', L('d = 2 的边', 'the edge of d = 2')], ['am', L('手柄 L', 'handle L')]],
    link: () => [['cy', L('阴圈 · 通过', 'yin circle · pass')], ['vi', L('阳圈', 'yang circle')], ['mg', L('抬进 w · 不通过', 'lifted into w · fail')], ['am', L('当前 d · 手柄', 'current d · handle')]]
  };
  const lamText = () => fix(S.lam, 2);
  function hudText(Mx) {
    const d = S.d, phys = S.lens === 'phys', { C, X, K, Pr, Lk } = Mx;
    let big, sub;
    if (S.scene === 'closure') {
      big = `${L('转动面', 'Planes')} · C(${d}, 2) = ${C.twos} ${cmp(C.twos, d)} ${d}`;
      sub = ({ 1: `Λ² = 0 · ${L('没有可转的面', 'nothing to turn')}`,
        2: phys ? L('唯一的自旋轴垂直于平面，离开了这个世界', 'the only spin axis is normal to the plane, outside this world') : `${STAR}(e${SUB(1)} ∧ e${SUB(2)}) ${L('是一个数：轴不在平面里', 'is a number: the axis is not in the plane')}`,
        3: phys ? L('旋度、角速度、进动轴都留在空间里', 'curl, angular velocity and precession stay in space') : `${STAR} : Λ² → Λ¹ · ${L('每个面落回一根轴', 'each plane lands on one axis')}`,
        4: phys ? `su(2)${SUB('L')} ⊕ su(2)${SUB('R')} · ${L('溢出', 'overflow')} +${C.leak}` : `${STAR} : Λ² → Λ² · 6 = 3 + 3 · ${L('溢出', 'overflow')} +${C.leak}`,
        7: `${L('溢出', 'overflow')} +${C.leak} · Λ² → Λ⁵` })[d];
    } else if (S.scene === 'simplex') {
      big = d === 3 ? `${L('中点核', 'Midpoint core')} · det G₃ = ${fstr(X.core)} · 1 + 3 = 4` : d === 4 ? `${L('中点核', 'Midpoint core')} · ${L('6 个顶点：八面体', '6 vertices: an octahedron')}` : d === 2 ? `${L('中点核', 'Midpoint core')} · ${L('只是一个点', 'a single point')}` : d === 1 ? `${L('中点核', 'Midpoint core')} · ${L('没有边', 'no edge')}` : `${L('中点核', 'Midpoint core')} · 21 ≠ 7`;
      sub = d === 3 ? L(`三个中点两两内积 1/2，角上单形 det G₃ = ${fstr(X.corner)}`, `three midpoints at inner product 1/2; corner simplices det G₃ = ${fstr(X.corner)}`)
        : d === 4 ? L(`三对对顶点正交：要切成单形得挑一条对角线 · 左边是 d = 3`, `three opposite pairs are orthogonal: cutting into simplices picks one diagonal · d = 3 on the left`)
          : L(`核顶点 C(${d}, 2) = ${X.vertices}，秩 ${X.rank} · 左边是 d = 3`, `core vertices C(${d}, 2) = ${X.vertices}, rank ${X.rank} · d = 3 on the left`);
    } else if (S.scene === 'klein') {
      big = `2${SUP('3d−3')} = ${K.cells} ${cmp(K.cells, K.slots)} ${K.slots} = 2${SUP('2d')}`;
      sub = d === 3 ? (phys ? L(`56 相干 + 8 布居 · 孔径 1/8 · χ = ${K.chi.chi}`, `56 coherences + 8 populations · aperture 1/8 · χ = ${K.chi.chi}`) : L(`64 个胞铺满 8 × 8 · 对角占 1/8 · χ = ${K.chi.chi}`, `64 cells fill 8 × 8 · diagonal share 1/8 · χ = ${K.chi.chi}`))
        : K.empty ? L(`空 ${K.empty} 格（${fix(100 * K.empty / K.slots, 0)}%）· 左边是 d = 3`, `${K.empty} slots empty (${fix(100 * K.empty / K.slots, 0)}%) · d = 3 on the left`)
          : L(`每格 ${K.layers} 个胞，多出 ${K.ghost} 个 · 左边是 d = 3`, `${K.layers} cells per slot, ${K.ghost} too many · d = 3 on the left`);
    } else if (S.scene === 'primes') {
      const st = Pr;
      big = d === 2 ? `x² + y² · ${L('盲洞', 'blind holes')} ${primesOf(2, 3).holes.join(', ')}` : d === 1 ? `x² · ${L('没有素数', 'no prime')}` : d === 3 ? `x² + y² + z² · ${L('六素数', 'six primes')} {2, …, 13}` : `${L(`${binom(d, 3)} 个三角面`, `${binom(d, 3)} triangular faces`)} · ${L('六素数', 'six primes')} {2, …, 13}`;
      sub = `L = ${Mx.level} · ${L('点亮', 'lit')} ${st.lit.length ? st.lit.join(', ') : '—'}${st.holes.length ? ` · ${L('缺', 'missing')} ${st.holes.join(', ')}` : ''}${d >= 4 ? ` · ${L('每个面都是一个三维八分体', 'each face is a 3D octant')}` : ''}`;
    } else {
      const row = SIEVE[d - 1];
      big = d === 3 ? `${L('霍普夫链环', 'Hopf link')} · Lk = ${Lk.lk == null ? '—' : fix(Lk.lk, 2)} · ${L('锁住', 'locked')}` : d >= 4 ? `${L('第四个方向', 'A fourth direction')} · ${L('解开', 'unlinked')}` : d === 2 ? L('平面上的两个圆 · 不能链环', 'Two circles in a plane · no link') : L('ℝ¹ · 放不下圆', 'ℝ¹ · no circle fits');
      const ass = d === 3 ? '(ij)k = i(jk)' : d === 7 ? `(e${SUB(1)}e${SUB(2)})e${SUB(4)} = e${SUB(7)}, e${SUB(1)}(e${SUB(2)}e${SUB(4)}) = −e${SUB(7)}` : d === 1 ? 'ℂ' : L('没有叉积', 'no cross product');
      sub = `${ass} · ${L('总筛', 'sieve')} ${row.passes}/6`;
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub;
    const items = LEGENDS[S.scene]().map(([k, s]) => (k === 'am' && TRV.still ? (S.scene === 'link' ? [k, L('当前 d', 'current d')] : null) : [k, s])).filter(Boolean);
    $('legend').innerHTML = items.map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    closure: ['转动面减轴：C(d, 2) − d', 'Planes minus axes: C(d, 2) − d'],
    simplex: ['中点核的顶点与秩', 'Vertices and rank of the midpoint core'],
    klein: ['胞对算子格', 'Cells against operator slots'],
    primes: ['点亮的素数（六个里）', 'Primes lit (of six)'],
    link: ['链环数与总筛', 'Linking number and the sieve']
  };
  const NOTES_RO = {
    closure: ['C(d, 2) − C(d, 1) = d(d − 3)/2：在 d ≥ 1 上只在 d = 3 为零。整数上链上 d₁d₀ = 0、d₂d₁ = 0 逐项核对。', 'C(d, 2) − C(d, 1) = d(d − 3)/2: on d ≥ 1 it vanishes only at d = 3. d₁d₀ = 0 and d₂d₁ = 0 are checked entry by entry on integer cochains.'],
    simplex: ['d ≥ 3 时核顶点的格拉姆谱：d − 1 一次、(d − 2)/2 共 d − 1 次、0 共 C(d, 2) − d 次。只有 d = 3 没有零本征值且顶点恰好 d 个。', 'For d ≥ 3, the Gram spectrum of the core: d − 1 once, (d − 2)/2 for d − 1 times, and 0 for C(d, 2) − d times. Only d = 3 has no zero eigenvalue and exactly d vertices.'],
    klein: ['3d − 3 = 2d 当且仅当 d = 3。格板按地址位交错摆放（MODEL）；计数与 χ 由页面现算。', '3d − 3 = 2d exactly when d = 3. Cells are placed by interleaving their address bits (MODEL); the counts and χ are computed on the page.'],
    primes: ['两平方和碰不到 4k + 3 型素数的奇次幂；三平方和的 6、14、22 把 3、7、11 补上。', 'Sums of two squares never carry an odd power of a prime 4k + 3; the three-square norms 6, 14, 22 bring 3, 7 and 11.'],
    link: ['高斯积分给出 d = 3 的链环数；d ≥ 4 抬起 w 后四维距离不为零。七行总筛只有 d = 3 一行全过。', 'The Gauss integral gives the linking number at d = 3; for d ≥ 4 the 4D distance stays positive after lifting w. Only the row d = 3 of the seven-row sieve passes everything.']
  };
  // the multiplicity formula is stated for d ≥ 3; d = 1 has no core vertex and d = 2 a single one
  const NOTES_RO_SIMPLEX_LOW = {
    1: ['d = 1：0 个中点顶点，格拉姆谱为空。对 d ≥ 3，核顶点的格拉姆谱是 d − 1 一次、(d − 2)/2 共 d − 1 次、0 共 C(d, 2) − d 次。', 'd = 1: 0 midpoint vertices and an empty Gram spectrum. For d ≥ 3, the Gram spectrum of the core is d − 1 once, (d − 2)/2 for d − 1 times, and 0 for C(d, 2) − d times.'],
    2: ['d = 2：唯一的边中点给出 1 × 1 格拉姆谱 [1]，无零本征值。一般重数公式 d − 1 一次、(d − 2)/2 共 d − 1 次、0 共 C(d, 2) − d 次适用于 d ≥ 3。', 'd = 2: the single edge midpoint has the 1 × 1 Gram spectrum [1] and zero nullity. The general multiplicity formula d − 1 once, (d − 2)/2 for d − 1 times, and 0 for C(d, 2) − d times applies to d ≥ 3.']
  };
  const FORMULA = {
    closure: `dim Λ² = C(d, 2) · ${STAR} : Λ<sup>k</sup> → Λ<sup>d−k</sup>`,
    simplex: 'm<sub>ij</sub> = (e<sub>i</sub> + e<sub>j</sub>)/√2 · det G₃ = 1 + 2·(1/8) − 3·(1/4)',
    klein: 'N<sub>cell</sub> = 2<sup>3d−3</sup> · N<sub>op</sub> = 2<sup>2d</sup>',
    primes: 'n = a² + b² ⇔ q ≡ 3 (4) ⇒ q<sup>2k</sup> ∥ n',
    link: 'Lk = (1/4π) ∮∮ (dA × dB) · (A − B)/|A − B|³'
  };
  const CTL_NOTES = {
    closure: ['λ 是每个面里转过的角度占 90° 的份额：扇形扫开，对偶随之出现。', 'λ is the share of 90° turned in each plane: the fans sweep open and their duals appear.'],
    simplex: ['λ 把角上单形从核推开，露出中间的核。', 'λ pushes the corner simplices away from the core and uncovers it.'],
    klein: ['λ = L/3：剖分的层数，每层把胞分成 2<sup>d−1</sup> 个。', 'λ = L/3: the level of the split; each level cuts a cell into 2<sup>d−1</sup>.'],
    primes: ['λ = L/3：中点的层数；第 L 层的整数中点给出新的范数。', 'λ = L/3: the level of the midpoints; level L brings new integer norms.'],
    link: ['λ 是往外拉的距离；d ≥ 4 时同时在第四个方向抬起 w。', 'λ is the pull; for d ≥ 4 it also lifts w in a fourth direction.']
  };
  function drawText(Mx) {
    const { C, X, K, Pr, Lk } = Mx, d = S.d, phys = S.lens === 'phys';
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'closure') { key = `${C.twos} − ${d} = ${C.leak}`; ksub = d === 3 ? ` ${L('不外漏', 'nothing leaks')}` : ` ${L(C.leak > 0 ? '外漏' : '不够', C.leak > 0 ? 'leaks' : 'falls short')}`; }
    else if (S.scene === 'simplex') { key = `${X.vertices} · ${L('秩', 'rank')} ${X.rank}`; ksub = X.simplex ? ` ${L('单形', 'a simplex')}` : ` ${L('不是单形', 'not a simplex')}`; }
    else if (S.scene === 'klein') { key = `${K.cells} ${cmp(K.cells, K.slots)} ${K.slots}`; ksub = K.bijection ? ` ${L('一一对应', 'one to one')}` : K.empty ? ` ${L('空', 'empty')} ${K.empty}` : ` ${L('幽灵', 'ghosts')} ${K.ghost}`; }
    else if (S.scene === 'primes') { key = `${Pr.lit.length}/6`; ksub = Pr.holes.length ? ` ${L('缺', 'missing')} ${Pr.holes.join(', ')}` : ` ${L('无缺口', 'no gap')}`; }
    else { key = d === 3 ? `Lk = ${Lk.lk == null ? '—' : fix(Lk.lk, 2)}` : d >= 4 ? `Lk${SUB(L('影子', 'shadow'))} = ${Lk.lk == null ? '—' : fix(Lk.lk, 2)}` : 'Lk —'; ksub = ` · ${L('总筛', 'sieve')} ${SIEVE[d - 1].passes}/6`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    $('roClosure').innerHTML = `d = ${d}: C(${d}, 1) = ${C.ones} · C(${d}, 2) = ${C.twos} · ${L('溢出', 'overflow')} ${fix(C.leak, 0)} · C(${d}, k): ${C.ladder.join(', ')}`;
    $('roSimplex').innerHTML = `${X.vertices} ${L('个顶点', 'vertices')} · ${L('秩', 'rank')} ${X.rank} · ${L('零本征值', 'zero eigenvalues')} ${X.zeros}${d === 3 ? ` · det G₃ = ${fstr(X.core)}` : ''}${X.orth.length ? ` · ${L('正交对', 'orthogonal pairs')} ${X.orth.length}` : ''}`;
    $('roKlein').innerHTML = `${K.cells} ${cmp(K.cells, K.slots)} ${K.slots} · ${K.empty ? `${L('空', 'empty')} ${K.empty}` : K.ghost ? `${L('幽灵', 'ghost')} ${K.ghost}` : `${K.off} + ${K.diag}`} · ${L('对角占', 'diagonal share')} ${fstr(K.aperture)} · χ = ${K.chi.V} − ${K.chi.E} + ${K.chi.F} = ${K.chi.chi}`;
    $('roPrimes').innerHTML = `L = ${Mx.level} · ${L('点亮', 'lit')} ${Pr.lit.length ? Pr.lit.join(', ') : '—'} · ${L('盲洞', 'holes')} ${Pr.holes.length ? Pr.holes.join(', ') : '—'} · ${L('范数', 'norms')} ${Pr.norms.join(', ')}`;
    const assTxt = d === 3 ? `(ij)k − i(jk) = 0` : d === 7 ? `|(e${SUB(1)}e${SUB(2)})e${SUB(4)} − e${SUB(1)}(e${SUB(2)}e${SUB(4)})| = 2` : d === 1 ? 'ℂ' : L('无叉积', 'no cross product');
    $('roLink').innerHTML = `${d >= 3 ? `Lk = ${Lk.lk == null ? '—' : fix(Lk.lk, 2)} · ${L('三维距离', '3D distance')} ${fix(Lk.d3, 3)}${Lk.d4 != null ? ` · ${L('四维', '4D')} ${fix(Lk.d4, 3)}` : ''}` : 'Lk —'} · ${assTxt}`;
    $('roNote').innerHTML = L(...(S.scene === 'simplex' && d < 3 ? NOTES_RO_SIMPLEX_LOW[d] : NOTES_RO[S.scene]));
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('dimPill').innerHTML = `d <strong>${d}</strong>`;
    $('lensPill').innerHTML = phys ? `<span class="zh">物理读法</span><span class="en">PHYSICAL READING</span>` : `<span class="zh">数学筛</span><span class="en">MATH SIEVE</span>`;
    $('hint').innerHTML = L('按 d 换维数 · 拖琥珀圆环改 λ · 拖空白处转视角', 'press d to change the dimension · drag the amber ring for λ · drag empty space to orbit');
    $('formula').innerHTML = FORMULA[S.scene];
  }
  /* the NUM box lists what the page computes, from the probes themselves */
  function benches() {
    const c3 = closureOf(3), c4 = closureOf(4), s3 = simplexOf(3), s4 = simplexOf(4), k3 = kleinOf(3), p3 = primesOf(3, 3), p2 = primesOf(2, 3);
    const zh = {
      closure: `d = 1 … 7 的 C(d, k) 阶梯；d = 3 的 ${c3.triples} 个三元组上 max|d₁d₀f| = ${c3.dd0}、${c3.quads} 个四元组上 max|d₂d₁e| = ${c3.dd1}，闭链 F 的锥构造残差 ${c3.coneRes}，不闭的 G 在 (${c3.openWitness ? c3.openWitness.slice(0, 4).map((x) => x + 1).join(', ') : '—'}) 处 d₂G = ${c3.openWitness ? c3.openWitness[4] : '—'}；so(3) 括号对叉积残差 ${c3.so3.worst}；so(4) 两组对易子 max ${c4.so4.cross}`,
      simplex: `d = 3 的核 det G₃ = ${fstr(s3.core)}、角上 ${fstr(s3.corner)}；格拉姆谱与闭式的偏差 ≤ ${s4.formula.toExponential(1)}；d = 4 三条对角线两两内积 ${s4.diag.worst}`,
      klein: `2^(3d−3) 与 2^(2d)；8 × 8 克莱因格 V − E + F = ${k3.chi.V} − ${k3.chi.E} + ${k3.chi.F} = ${k3.chi.chi}`,
      primes: `L = 3 的 ${p3.vertices} 个中点、${p3.cells} 个胞，范数 ${p3.norms.join('、')}；边 z = 0 的范数 ${p2.norms.join('、')}；6、14、22 是否两平方和：${NOT_TWO.map((x) => (x.two ? '是' : '否')).join('、')}`,
      link: `接触时的拉距 ${fix(CONTACT, 3)}；抬起路线上的最小四维距离 ${fix(LIFT.d4, 3)}；八元数 35 个三元组里 ${ALG.octo.zero} 个结合、${ALG.octo.two} 个结合子模长 2；24 个赫维茨单位乘法封闭、结合律残差 ${ALG.quat.worst}`
    };
    const en = {
      closure: `the ladders C(d, k) for d = 1 … 7; at d = 3, max|d₁d₀f| = ${c3.dd0} over ${c3.triples} triples and max|d₂d₁e| = ${c3.dd1} over ${c3.quads} quadruples, cone residual ${c3.coneRes} for a closed F, and d₂G = ${c3.openWitness ? c3.openWitness[4] : '—'} at (${c3.openWitness ? c3.openWitness.slice(0, 4).map((x) => x + 1).join(', ') : '—'}) for a G that is not closed; so(3) brackets against cross products, residual ${c3.so3.worst}; so(4) commutators of the two triples, max ${c4.so4.cross}`,
      simplex: `det G₃ = ${fstr(s3.core)} for the core of d = 3 and ${fstr(s3.corner)} for a corner; Gram spectra off the closed form by ≤ ${s4.formula.toExponential(1)}; the three diagonals of d = 4 have pairwise inner products ${s4.diag.worst}`,
      klein: `2^(3d−3) and 2^(2d); the 8 × 8 Klein board has V − E + F = ${k3.chi.V} − ${k3.chi.E} + ${k3.chi.F} = ${k3.chi.chi}`,
      primes: `${p3.vertices} midpoints and ${p3.cells} cells at L = 3, norms ${p3.norms.join(', ')}; the edge z = 0 has norms ${p2.norms.join(', ')}; 6, 14, 22 as sums of two squares: ${NOT_TWO.map((x) => (x.two ? 'yes' : 'no')).join(', ')}`,
      link: `pull at contact ${fix(CONTACT, 3)}; least 4D distance along the lift ${fix(LIFT.d4, 3)}; of the 35 octonion triples ${ALG.octo.zero} associate and ${ALG.octo.two} have associator of norm 2; the 24 Hurwitz units are closed under multiplication, associativity residual ${ALG.quat.worst}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.textContent = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    closure: ['轴 C(d, 1) 与转动面 C(d, 2)：只在 d = 3 一样多', 'Axes C(d, 1) and planes C(d, 2): as many only at d = 3'],
    simplex: ['中点核的格拉姆谱：零本征值 = 多出的核顶点', 'Gram spectrum of the midpoint core: zero eigenvalues = surplus vertices'],
    klein: ['log₂ 胞数 3d − 3 与 log₂ 算子格 2d：只在 d = 3 相交', 'log₂ cells 3d − 3 and log₂ slots 2d: they meet only at d = 3'],
    primes: ['各层点亮的素数：两平方和停在 3 个', 'Primes lit per level: two squares stop at 3'],
    link: ['两个圆的最近距离：三维碰上，四维绕开', 'Least distance of the two circles: contact in 3D, a way round in 4D']
  };
  let linkCurve = null;
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sc0 = S.scene, d = S.d;
    $('plotTitle').innerHTML = L(...PLOTS[sc0]);
    let meta = '';
    if (sc0 === 'closure') {
      const g = kit.plot(cv, { x: [0.6, 7.4], y: [0, 23], pad });
      g.axes({ xTicks: [1, 2, 3, 4, 5, 6, 7], yTicks: [0, 7, 14, 21], xLabel: 'd' });
      const xs = Array.from({ length: 69 }, (_, i) => 0.6 + i / 10);
      g.line(xs.map((x) => [x, x]), P.cyan, { width: 2.2 });
      g.line(xs.map((x) => [x, x * (x - 1) / 2]), P.magenta, { width: 2.2 });
      for (let k = 1; k <= 7; k++) { g.dot(k, k, P.cyan, 2.6); g.dot(k, binom(k, 2), P.magenta, 2.6); }
      g.vline(d, P.amber, { alpha: 0.85 }); g.dot(d, d, P.amber, 3.6); g.dot(d, binom(d, 2), P.amber, 3.6);
      g.text(6.2, 19.5, 'C(d, 2)', P.magenta, { align: 'right', size: 10.5 });
      g.text(7.3, 9.6, 'C(d, 1)', P.cyan, { align: 'right', size: 10.5 });
      meta = `d = ${d} · C(d, 1) = ${d} · C(d, 2) = ${binom(d, 2)}`;
    } else if (sc0 === 'simplex') {
      const g = kit.plot(cv, { x: [1.4, 7.6], y: [-0.4, 6.6], pad });
      g.axes({ xTicks: [2, 3, 4, 5, 6, 7], yTicks: [0, 2, 4, 6], xLabel: 'd' });
      for (let k = 2; k <= 7; k++) {
        const X = simplexOf(k), uniq = [];
        X.eig.forEach((e) => { const u = uniq.find((q) => Math.abs(q.v - e) < 1e-6); if (u) u.n++; else uniq.push({ v: e, n: 1 }); });
        uniq.forEach((u) => {
          const zero = Math.abs(u.v) < 1e-9;
          g.dot(k, Math.max(0, u.v), k === d ? P.amber : zero ? P.magenta : P.cyan, zero ? 3.4 : 2.8);
          if (u.n > 1) g.text(k + 0.12, Math.max(0, u.v) + (zero ? 0.32 : 0), `×${u.n}`, zero ? P.magenta : P.dim, { align: 'left', size: 9.5 });
        });
      }
      g.vline(d, P.amber, { alpha: 0.6 });
      meta = d >= 2 ? `d = ${d} · ${L('零本征值', 'zero eigenvalues')} ${Mx.X.zeros} · ${L('秩', 'rank')} ${Mx.X.rank}` : 'd = 1 · —';
    } else if (sc0 === 'klein') {
      const g = kit.plot(cv, { x: [0.6, 7.4], y: [-1, 19], pad });
      g.axes({ xTicks: [1, 2, 3, 4, 5, 6, 7], yTicks: [0, 6, 12, 18], xLabel: 'd' });
      const xs = Array.from({ length: 69 }, (_, i) => 0.6 + i / 10);
      g.line(xs.map((x) => [x, 3 * x - 3]), P.cyan, { width: 2.2 });
      g.line(xs.map((x) => [x, 2 * x]), P.violet, { width: 2.2 });
      for (let k = 1; k <= 7; k++) { g.dot(k, 3 * k - 3, P.cyan, 2.6); g.dot(k, 2 * k, P.violet, 2.6); }
      g.vline(d, P.amber, { alpha: 0.85 }); g.dot(d, 3 * d - 3, P.amber, 3.6); g.dot(d, 2 * d, P.amber, 3.6);
      g.text(6.0, 17.4, '3d − 3', P.cyan, { align: 'right', size: 10.5 });
      g.text(6.7, 10.2, '2d', P.violet, { align: 'left', size: 10.5 });
      meta = `d = ${d} · 2^${3 * d - 3} ${cmp(3 * d - 3, 2 * d)} 2^${2 * d}`;
    } else if (sc0 === 'primes') {
      const g = kit.plot(cv, { x: [-0.3, 3.3], y: [0, 6.8], pad });
      g.axes({ xTicks: [0, 1, 2, 3], yTicks: [0, 2, 4, 6], xLabel: 'L' });
      const series = (dc) => [0, 1, 2, 3].map((l) => [l, primesOf(dc, l).lit.length]);
      const step = (pts) => pts.flatMap((p, i) => (i ? [[p[0], pts[i - 1][1]], p] : [p]));
      g.line(step(series(3)), P.cyan, { width: 2.4 });
      g.line(step(series(2)), P.magenta, { width: 2.2, dash: [5, 3] });
      [0, 1, 2, 3].forEach((l) => { g.dot(l, primesOf(3, l).lit.length, P.cyan, 2.8); g.dot(l, primesOf(2, l).lit.length, P.magenta, 2.8); });
      g.vline(Mx.level, P.amber, { alpha: 0.85 });
      g.text(2.85, 3.75, 'x² + y² + z²', P.cyan, { align: 'right', size: 10.5 });
      g.text(2.85, 1.45, 'x² + y²', P.magenta, { align: 'right', size: 10.5 });
      meta = `L = ${Mx.level} · d = 2: ${primesOf(2, Mx.level).lit.join(', ') || '—'} · d = 3: ${primesOf(3, Mx.level).lit.join(', ') || '—'}`;
    } else {
      if (!linkCurve) linkCurve = Array.from({ length: 81 }, (_, i) => { const l = i / 80; return { l, a: linkOf(3, l), b: linkOf(4, l) }; });
      const g = kit.plot(cv, { x: [0, 1], y: [0, 1.3], pad });
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [0, 0.5, 1], xLabel: 'λ' });
      g.line(linkCurve.map((p) => [p.l, minDist3(p.a.ask)]), P.magenta, { width: 1.8, dash: [5, 3] });
      g.line(linkCurve.map((p) => [p.l, p.a.d3]), P.cyan, { width: 2.4 });
      g.line(linkCurve.map((p) => [p.l, p.b.d4]), P.violet, { width: 2.2 });
      g.hline(2 * LK.tube, P.dim, { dash: [3, 3] });
      g.vline(S.lam, P.amber, { alpha: 0.85 });
      g.text(0.98, 1.18, L('四维距离 (d ≥ 4)', '4D distance (d ≥ 4)'), P.violet, { align: 'right', size: 10.5 });
      g.text(0.6, 0.3, L('d = 3：停在接触处', 'd = 3: stops at contact'), P.cyan, { align: 'left', size: 10.5 });
      meta = `λ = ${lamText()} · ${L('接触', 'contact')} ${fix(CONTACT, 3)} · ${L('四维最小', '4D least')} ${fix(LIFT.d4, 3)}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const paint = kit.painter(() => {
    const Mx = model();
    hudText(Mx); TRV.hudFit();
    drawStage(Mx); drawText(Mx); drawPlot(Mx);
  }, [stageEl, $('plot')]);

  /* ---------- the rail: λ ---------- */
  const playBtn = $('playBtn');
  const fLam = kit.field($('lamField'), { fmt: (v) => fix(v, 2), onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.22, step: 0.05, loop: true,
    format: (t) => `λ ${fix(t, 2)} <small>/ 1</small>`,
    onChange: (t, C) => {
      S.lam = t; fLam.set(Math.round(t * 100) / 100);
      playBtn.textContent = C.playing ? '❚❚' : '▷'; playBtn.setAttribute('aria-pressed', String(C.playing)); paint();
    }
  });
  playBtn.addEventListener('click', () => { stopBootPlay(); clock.toggle(); });
  $('rewindBtn').addEventListener('click', () => { stopBootPlay(); clock.pause(); clock.set(0); });
  $('rew').addEventListener('click', () => { stopBootPlay(); clock.pause(); clock.set(0); });
  // a reader who touches the rail ends the boot autoplay (its observer would otherwise restart the clock)
  let bootIO = null;
  function bootPlay() {
    if (TRV.still) return;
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
  $('now').addEventListener('input', stopBootPlay, true);
  document.addEventListener('keydown', (ev) => { if ([' ', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) stopBootPlay(); }, true);

  /* ---------- controls ---------- */
  let booting = true;
  function leave() { stopBootPlay(); cards.mark(null); clock.pause(); }
  function setScene(v, quiet) { S.scene = SCENES.includes(v) ? v : 'closure'; sceneChips.set(S.scene, true); FITTED = null; if (!quiet) paint(); }
  function setDim(v, quiet) { const d = Number(v); S.d = DIMS.includes(d) ? d : 3; dimChips.set(String(S.d), true); FITTED = null; if (!quiet) paint(); }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'math'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  const dimChips = kit.chips($('dimChips'), 'dim', (v) => { stopBootPlay(); cards.mark(null); setDim(v); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'math' ? 'phys' : 'math'); });
  kit.keys({ l: () => setLens(S.lens === 'math' ? 'phys' : 'math'), 1: () => { cards.mark(null); setDim(1); }, 2: () => { cards.mark(null); setDim(2); }, 3: () => { cards.mark(null); setDim(3); }, 4: () => { cards.mark(null); setDim(4); }, 7: () => { cards.mark(null); setDim(7); } });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'codimensional-bivector-field-closure': { scene: 'closure', d: 3, play: true, still: 'end' },
    'midpoint-simplex-vs-d4-octahedron-shattering': { scene: 'simplex', d: 4, play: true, still: 'end' },
    'klein64-operator-geometry-zero-leakage': { scene: 'klein', d: 3, play: true, still: 'end' },
    'fermat-prime-blind-holes-vs-six-primes': { scene: 'primes', d: 3, play: true, still: 'end' },
    'hopf-link-and-associator-master-sieve': { scene: 'link', d: 3, play: true, still: 'end' }
  };
  const NOTES = {
    'codimensional-bivector-field-closure': ['d = 3：三个品红转动面 e<sub>i</sub> ∧ e<sub>j</sub> 各自扫开 90°，紫色虚线把每个面送到唯一一根青色轴上的紫色旋度环：C(3, 2) = 3 = 3，旋度留在空间里。按 d = 2，唯一的面把轴推出平面；按 d = 4，六个面两两配对，多出 2 个。', 'd = 3: the three magenta planes e<sub>i</sub> ∧ e<sub>j</sub> each sweep 90°, and a dashed violet line takes each plane to the violet curl ring on exactly one cyan axis: C(3, 2) = 3 = 3, so curls stay in space. Press d = 2 and the only plane pushes its axis out of the plane; press d = 4 and the six planes pair up, two too many.'],
    'midpoint-simplex-vs-d4-octahedron-shattering': ['左边 d = 3：八分球面剖成 1 个青色倒三角核（det G₃ = 1/2）和 3 个紫色角上三角，1 + 3 = 4。右边 d = 4：四面体剖成 4 个紫色角上四面体与 1 个品红八面体，三条紫色虚线对角线两两正交，m₁₂ · m₃₄ = 0。', 'Left, d = 3: the octant of the sphere splits into 1 cyan inverted core (det G₃ = 1/2) and 3 violet corner triangles, 1 + 3 = 4. Right, d = 4: the tetrahedron splits into 4 violet corner tetrahedra and 1 magenta octahedron whose three dashed violet diagonals are mutually orthogonal, m₁₂ · m₃₄ = 0.'],
    'klein64-operator-geometry-zero-leakage': ['L 从 0 走到 3：一个胞每层分成 4 个，最后 64 个胞恰好铺满 8 × 8 的算子格，56 个青色非对角加 8 个紫色对角，对角占 1/8。格板两对边按克莱因瓶粘起来，χ = 0。按 d = 2 空一半，按 d = 4 上面多出一层品红幽灵。', 'L runs from 0 to 3: each level cuts a cell into 4, and the final 64 cells exactly fill the 8 × 8 operator board, 56 cyan off-diagonal and 8 violet diagonal, the diagonal taking 1/8. The board edges are glued as a Klein bottle, χ = 0. Press d = 2 and half the board is empty; press d = 4 and a magenta layer of ghosts sits on top.'],
    'fermat-prime-blind-holes-vs-six-primes': ['L = 3：底边 z = 0（d = 2，x² + y²）的范数 1、2、5、10、13 只点亮 2、5、13，上排 3、7、11 是品红盲洞；整个八分面（d = 3，x² + y² + z²）用 6、14、22 把它们补上，下排六个青色全亮。', 'L = 3: the norms 1, 2, 5, 10, 13 of the bottom edge z = 0 (d = 2, x² + y²) light only 2, 5 and 13, leaving 3, 7, 11 as magenta holes in the top row; the whole octant (d = 3, x² + y² + z²) fills them with 6, 14 and 22, and the six tiles of the bottom row are all cyan.'],
    'hopf-link-and-associator-master-sieve': ['d = 3：把紫色圆往外拉，它在品红点处碰上青色圆，链环数 −1 不变，拉不开；虚线是想拉到的位置。右边四元数 (ij)k = i(jk)。地板上的七行总筛，琥珀框是当前的 d：只有 d = 3 一行六格全青。', 'd = 3: pull the violet circle outwards and it touches the cyan circle at the magenta point; the linking number stays −1 and the pull fails, the dashed circle showing where it was asked to go. On the right, the quaternions give (ij)k = i(jk). On the floor, the seven-row sieve with the current d framed in amber: only the row d = 3 is cyan in all six tiles.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'codimensional-bivector-field-closure': ['d = 3：三个品红转动面各落到一根青色轴上的紫色旋度环，3 = 3。', 'd = 3: each magenta plane lands on the violet ring of one cyan axis, 3 = 3.'],
    'midpoint-simplex-vs-d4-octahedron-shattering': ['左 d = 3：青色倒三角核加 3 个角；右 d = 4：品红八面体，三条对角线正交。', 'Left, d = 3: a cyan core and 3 corners; right, d = 4: a magenta octahedron, orthogonal diagonals.'],
    'klein64-operator-geometry-zero-leakage': ['64 个胞铺满 8 × 8：56 个青色非对角加 8 个紫色对角，没有空格。', '64 cells fill the 8 × 8 board: 56 cyan off-diagonal and 8 violet diagonal, no gap.'],
    'fermat-prime-blind-holes-vs-six-primes': ['上排两平方和缺 3、7、11（品红）；下排三平方和六个素数全亮。', 'Top row, two squares miss 3, 7, 11 (magenta); bottom row, three squares light all six.'],
    'hopf-link-and-associator-master-sieve': ['紫色圆碰上青色圆拉不开；总筛里只有 d = 3 一行全青。', 'The violet circle hits the cyan one and cannot leave; only the row d = 3 is all cyan.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true); setDim(p.d, true);
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && !TRV.embed)) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? { ...NOTES, ...FIGURE_NOTES } : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：按 d 换维数、换场景、切透镜、拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play: press a dimension d, switch the scene and the lens, pull λ, drag the amber ring. Pick a card again at any time.']
  });
  const tourBody = $('tourBody');
  const markStep = () => { const b = tourBody.querySelector('b'); if (b && b.id !== 'tourStep') b.id = 'tourStep'; };
  if (window.MutationObserver) new MutationObserver(markStep).observe(tourBody, { childList: true });
  // the drawer carries a copy of the evidence boxes, so a reader on a phone or in a book sees every layer there too
  const drawerEv = $('drawerEvidence');
  document.querySelectorAll('#basis .lean').forEach((b) => drawerEv.appendChild(b.cloneNode(true)));
  benches();
  TRV.onLang(benches);
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe, cover, start ---------- */
  window.DIM3_SIEVE_DEBUG = Object.freeze({
    get state() {
      const Mx = model(), { C, X, K, Pr, Lk } = Mx;
      return JSON.parse(JSON.stringify({
        preset: cards.current, t: clock.t, lambda: S.lam, playing: clock.playing, scene: S.scene, lens: S.lens, d: S.d, level: Mx.level, theme: THEME,
        closure: { ones: C.ones, twos: C.twos, leak: C.leak, ladder: C.ladder, palindrome: C.palindrome, dd0: C.dd0, dd1: C.dd1, coneRes: C.coneRes, coneOpen: C.coneOpen, openWitness: C.openWitness, so3: C.so3, so4: C.so4, graviton: C.graviton, angles: C.angles, phases: C.phases, axes: axesOf(S.d) },
        simplex: { vertices: X.vertices, rank: X.rank, zeros: X.zeros, eig: X.eig, simplex: X.simplex, orth: X.orth, core: X.core, corner: X.corner, diag: X.diag, formula: X.formula, coreKind: X.coreKind },
        klein: { n: K.n, slots: K.slots, cells: K.cells, layers: K.layers, empty: K.empty, ghost: K.ghost, filled: K.filled, diag: K.diag, off: K.off, aperture: K.aperture, bijection: K.bijection, chi: K.chi, blocks: (blocksOf(S.d, Mx.level) || []).length },
        primes: { dc: Pr.dc, level: Pr.level, vertices: Pr.vertices, norms: Pr.norms, lit: Pr.lit, holes: Pr.holes, witness: Pr.witness, cells: Pr.cells, classOk: Pr.classOk, twoSq: Pr.twoSq, edge: primesOf(2, 3), octant: primesOf(3, 3), notTwo: NOT_TWO },
        link: { ask: Lk.ask, dx: Lk.dx, w: Lk.w, blocked: Lk.blocked, d3: Lk.d3, d4: Lk.d4, lk: Lk.lk, contact: CONTACT, lift: LIFT, r: LK.r, tube: LK.tube, pull: LK.pull, wMax: LK.w },
        algebra: ALG, sieve: SIEVE,
        camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME
      }));
    },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      leave();
      if (o.scene != null) setScene(o.scene, true);
      if (o.d != null) setDim(o.d, true);
      if (o.lens != null) setLens(o.lens, true);
      if (o.lambda != null) clock.set(clamp(o.lambda, 0, 1));
      paint();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle's anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** Pure computations (no page change): used by a suite for sweeps. */
    sweep(kind, x, y) { return kind === 'closure' ? closureOf(x) : kind === 'simplex' ? simplexOf(x) : kind === 'klein' ? kleinOf(x) : kind === 'primes' ? primesOf(x, y) : kind === 'link' ? linkOf(x, y) : kind === 'blocks' ? blocksOf(x, y) : null; }
  });
  window.TRV_THUMB = () => { cards.pick('codimensional-bivector-field-closure'); clock.pause(); clock.set(1); sc.view([VIEWS.closure[0], VIEWS.closure[1], 1], 0); paint.now(); };
  cards.pick(cards.initial('codimensional-bivector-field-closure'));
  booting = false;
  paint();
})();
