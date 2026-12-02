/* OMEGA//SPECTRE-KLEIN · 幽灵单砖、三维 Chair44 与太极克莱因有限螺壳模型 · the Spectre, the
   three-dimensional chair Chair44 and the Taiji–Klein finite-shell model (Chapter 30, §30.9)
   World (kit.solid): z up. Five pictures:
     stripes   Tile(1, 1): 14 unit edges, 8 along multiples of 60° and 6 turned by 90°. On the left, a periodic tiling
               by the tile (cyan) and its mirror image (magenta) that the script finds and checks: one cyan and one
               magenta tile fill a cell of a lattice Λ, and a glide reflection g with g² ∈ Λ swaps them, so the orbit
               space is a Klein bottle. On the right, a cluster of tiles of one hand (cyan and violet by rotation
               class). The rail bends every edge into the same Taiji S-arc of height σ: the ideal same-hand profiles match,
               while the mirrored Z-arcs differ. The drawing spaces the meshes and lifts the mirrored tiles.
     mystic    the Spectre substitution built by the script: level L of the Delta supertile, tiles cyan, Mystic pairs
               violet, the outline of the level magenta (odd L) or cyan (even L); between two levels the other
               clusters fly in.
     chair     the doubled chair [0, 4]³ \ (2, 4]³ from 7 outer chairs (cyan) and one central chair (violet); ink flags
               on the outer corners mark the hand of each chair (a marker of this book); in the mirror-defect mode one
               chair has mirrored flags (magenta) and stays off its seat.
     solenoid  the figure-eight Klein-bottle parametrization (cyan and magenta halves) above a canvas; the ink walker rides the violet
               throat ring with its ink normal; the violet helix lifts the phase; the canvas gathers shells of 1, 8, 63
               and 496 marks.
     audit     three pedestals: d = 2 (a curved Spectre), d = 3 (the chair, 7 cubes), d = 4 (the hyperchair as its two
               slices w = 0 and w = 1, 8 + 7 cubes).
   Fractions are pairs of big integers [p, q], q > 0; a number is printed after "=" only when the printed digits are the
   value and after "≈" when they round it. A rail value between two stations is a state of its own and reads "≈".
   Colours are read from the CSS tokens at every frame; amber stays with the HTML handle and the active controls;
   red stays in the OPEN boxes.
   Probe: window.SPECTRE_KLEIN_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI,
    TAU = 2 * PI,
    DEG = PI / 180;
  const cs = Math.cos,
    sn = Math.sin,
    hypot = Math.hypot,
    abs = Math.abs;
  /** A tolerance for floating-point comparisons (one part in a billion). */
  const TINY = 0.000000001;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, u) => a + (b - a) * u;
  const add = (a, b) => a.map((x, i) => x + b[i]);
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  const scale = (a, k) => a.map((x) => x * k);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => scale(a, 1 / (norm(a) || 1));
  const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const smooth = (x) => {
    const t = clamp(x, 0, 1);
    return t * t * (3 - 2 * t);
  };
  const bigText = (_, v) => (typeof v === 'bigint' ? String(v) : v);
  /** A fixed-point decimal that never prints −0. */
  const fix = (x, d) => {
    const s = abs(x).toFixed(d);
    return (x < 0 && Number(s) !== 0 ? '−' : '') + s;
  };
  const approx = (x, d = 3) => `≈ ${fix(x, d)}`;
  const UP = [0, 0, 1];

  /* ---------- colours: the CSS tokens, read afresh at every frame ---------- */
  const TOKENS = { ink: 'ink', dim: 'dim', cyan: 'cyan', magenta: 'magenta', violet: 'violet', sigma: 'sigma', stage: 'stage', lineHot: 'line-hot' };
  const P = {};
  function readPalette() {
    for (const [k, token] of Object.entries(TOKENS)) P[k] = TRV.css('--tr-' + token) || TRV.palette[token];
    return P;
  }
  readPalette();

  /* ---------- exact numbers: fractions [p, q] of big integers, q > 0 ---------- */
  const frac = (p, q = 1n) => {
    if (q < 0n) [p, q] = [-p, -q];
    let [a, b] = [p < 0n ? -p : p, q];
    while (b) [a, b] = [b, a % b];
    return a ? [p / a, q / a] : [0n, 1n];
  };
  const whole = (n) => [BigInt(n), 1n],
    plus = ([a, b], [c, d]) => frac(a * d + c * b, b * d),
    times = ([a, b], [c, d]) => frac(a * c, b * d);
  const ONE = whole(1);
  const Qf = (p, q) => frac(BigInt(p), BigInt(q));
  const equal = ([a, b], [c, d]) => a * d === c * b;
  const fstr = ([p, q]) => String(p).replace('-', '−') + (q === 1n ? '' : '/' + q);
  const mstr = (x) => String(x).replace('-', '−');
  /** Both languages of a sentence: L follows the page, ZH and EN write one of them. */
  const ZH = (zh) => zh,
    EN = (zh, en) => en;

  /* ---------- the Lean readings at the self-dual waist [1:1] ---------- */
  /** κ(p, q) = q²/(p² + q²), spread(p, q) = p²/(p² + q²), the Cayley point ((q² − p²), 2pq)/(p² + q²). */
  const kappaPQ = (p, q) => frac(BigInt(q * q), BigInt(p * p + q * q));
  const spreadPQ = (p, q) => frac(BigInt(p * p), BigInt(p * p + q * q));
  const WAIST = { kappa: kappaPQ(1, 1), spread: spreadPQ(1, 1), x: frac(0n, 2n), y: frac(2n, 2n) };
  WAIST.sum = plus(WAIST.kappa, WAIST.spread);
  WAIST.unit = equal(plus(times(WAIST.x, WAIST.x), times(WAIST.y, WAIST.y)), ONE);
  /** The second-order jet of κ = 1/(1 + x²) at x = 1, in ℚ[η]/(η³): the inverse of ⟨2, 2, 1⟩. */
  const JET1 = (() => {
    const a0 = whole(2),
      a1 = whole(2),
      a2 = whole(1),
      i0 = frac(1n, 2n),
      u1 = times(a1, i0),
      u2 = times(a2, i0);
    return [i0, times(i0, [-u1[0], u1[1]]), times(i0, plus(times(u1, u1), [-u2[0], u2[1]]))];
  })();

  /* ---------- Tile(1, 1): 14 unit edges; direction k is the angle 30k° ---------- */
  const DIRS = [0, 10, 1, 3, 0, 2, 5, 7, 4, 6, 6, 8, 11, 9];
  const NE = DIRS.length;
  const DV = range(12).map((k) => [cs((k * PI) / 6), sn((k * PI) / 6)]);
  /** The unit vector of direction k, exactly: x and y as (a + b√3)/2 with integers a and b. */
  const DQ6 = [
    [[2, 0], [0, 0]],
    [[0, 1], [1, 0]],
    [[1, 0], [0, 1]],
    [[0, 0], [2, 0]],
    [[-1, 0], [0, 1]],
    [[0, -1], [1, 0]]
  ];
  const dq = (k) => DQ6[k % 6].map((c) => c.map((x) => (k < 6 ? x : -x)));
  const TILE = (() => {
    const p = [[0, 0]];
    for (let i = 0; i < NE - 1; i++) {
      const q = p[i],
        d = DV[DIRS[i]];
      p.push([q[0] + d[0], q[1] + d[1]]);
    }
    return p;
  })();
  const TC = [TILE.reduce((s, p) => s + p[0], 0) / NE, TILE.reduce((s, p) => s + p[1], 0) / NE];
  /** Closure, area and edge classes of the tile in exact arithmetic over ℤ[√3]/2. */
  const EXACT = (() => {
    const v = [[[0, 0], [0, 0]]];
    for (let i = 0; i < NE; i++) {
      const d = dq(DIRS[i]),
        q = v[i];
      v.push([[q[0][0] + d[0][0], q[0][1] + d[0][1]], [q[1][0] + d[1][0], q[1][1] + d[1][1]]]);
    }
    const closed = v[NE].every((c) => c[0] === 0 && c[1] === 0);
    // (a + b√3)/2 · (c + d√3)/2 = ((ac + 3bd) + (ad + bc)√3)/4; twice the area is the shoelace sum, so area = (P + Q√3)/8
    const m = ([a, b], [c, d]) => [a * c + 3 * b * d, a * d + b * c];
    let Pp = 0,
      Qq = 0;
    for (let i = 0; i < NE; i++) {
      const [x1, y1] = v[i],
        [x2, y2] = v[i + 1],
        s = m(x1, y2),
        t = m(x2, y1);
      Pp += s[0] - t[0];
      Qq += s[1] - t[1];
    }
    const turns = DIRS.map((k, i) => ((((DIRS[(i + 1) % NE] - k) % 12) + 18) % 12) - 6);
    return { closed, area: [frac(BigInt(Pp), 8n), frac(BigInt(Qq), 8n)], even: DIRS.filter((k) => k % 2 === 0).length, odd: DIRS.filter((k) => k % 2 === 1).length, turn: turns.reduce((s, t) => s + t, 0) };
  })();
  const AREA = fval(EXACT.area[0]) + fval(EXACT.area[1]) * Math.sqrt(3);
  function fval([p, q]) {
    return Number(p) / Number(q);
  }
  const areaText = () => `${fstr(EXACT.area[0])} + ${fstr(EXACT.area[1])}√3`;

  /* ---------- the Taiji S-arc: two half circles of radius 1/4, odd about the midpoint of the edge ---------- */
  const SEG = 4;
  const S_ARC = (() => {
    const out = [];
    for (const half of [0, 1])
      for (let j = 0; j < SEG; j++) {
        const ps = (PI * j) / SEG;
        out.push([half * 0.5 + 0.25 - 0.25 * cs(ps), (half ? -0.25 : 0.25) * sn(ps)]);
      }
    return out;
  })();
  /** The boundary of the tile with every edge bent into the same S-arc of height σ (anticlockwise). */
  function curvedLoop(sig) {
    const out = [];
    for (let i = 0; i < NE; i++) {
      const A = TILE[i],
        B = TILE[(i + 1) % NE],
        e = [B[0] - A[0], B[1] - A[1]],
        n = [-e[1], e[0]];
      for (const [t, h] of S_ARC) out.push([A[0] + t * e[0] + sig * h * n[0], A[1] + t * e[1] + sig * h * n[1]]);
    }
    return out;
  }
  /** The area between an S-arc of height σ and its mirror Z-arc on one shared edge: 2∫|h| = σπ/8. */
  const mismatch = (sig) => (sig * PI) / 8;
  const MISMATCH_NUM = (() => {
    const n = 4000;
    let s = 0;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        h = t < 0.5 ? Math.sqrt(Math.max(0, 1 / 16 - (t - 0.25) ** 2)) : -Math.sqrt(Math.max(0, 1 / 16 - (t - 0.75) ** 2));
      s += (2 * abs(h)) / n;
    }
    return s;
  })();
  /** Ear clipping of a simple anticlockwise polygon; collinear vertices are dropped without a triangle. */
  function earClip(pts) {
    const idx = pts.map((_, i) => i),
      tris = [];
    const cr = (a, b, c) => (pts[b][0] - pts[a][0]) * (pts[c][1] - pts[a][1]) - (pts[b][1] - pts[a][1]) * (pts[c][0] - pts[a][0]);
    const inside = (q, a, b, c) => cr(a, b, q) > -1e-12 && cr(b, c, q) > -1e-12 && cr(c, a, q) > -1e-12;
    let guard = 0;
    while (idx.length > 3 && guard++ < 20000) {
      const n = idx.length;
      let cut = -1;
      for (let i = 0; i < n && cut < 0; i++) {
        const a = idx[(i + n - 1) % n],
          b = idx[i],
          c = idx[(i + 1) % n];
        if (cr(a, b, c) <= 1e-12) continue;
        let ok = true;
        for (const q of idx) {
          if (q === a || q === b || q === c) continue;
          if (inside(q, a, b, c)) {
            ok = false;
            break;
          }
        }
        if (ok) cut = i;
      }
      if (cut < 0) {
        const k = idx.findIndex((b, i) => abs(cr(idx[(i + n - 1) % n], b, idx[(i + 1) % n])) < 1e-9);
        if (k < 0) break;
        idx.splice(k, 1);
        continue;
      }
      tris.push([idx[(cut + n - 1) % n], idx[cut], idx[(cut + 1) % n]]);
      idx.splice(cut, 1);
    }
    if (idx.length === 3) tris.push(idx.slice());
    return tris;
  }
  const TRI = new Map();
  /** The loop of the tile at height σ (straight at σ = 0) and its triangles, cached by σ. */
  function shapeAt(sig) {
    const key = sig < TINY ? 'flat' : String(Math.round(sig * 1000));
    let it = TRI.get(key);
    if (!it) {
      const loop = sig < TINY ? TILE.map((p) => p.slice()) : curvedLoop(sig);
      it = { loop, tris: earClip(loop) };
      if (TRI.size > 200) TRI.clear();
      TRI.set(key, it);
    }
    return it;
  }

  /* ---------- affine maps of the plane, 2 × 3 ---------- */
  const AI = [
    [1, 0, 0],
    [0, 1, 0]
  ];
  const amul = (A, B) => [
    [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1], A[0][0] * B[0][2] + A[0][1] * B[1][2] + A[0][2]],
    [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1], A[1][0] * B[0][2] + A[1][1] * B[1][2] + A[1][2]]
  ];
  const arot = (deg) => {
    const a = deg * DEG;
    return [
      [cs(a), -sn(a), 0],
      [sn(a), cs(a), 0]
    ];
  };
  const atr = (x, y) => [
    [1, 0, x],
    [0, 1, y]
  ];
  const apt = (M, p) => [M[0][0] * p[0] + M[0][1] * p[1] + M[0][2], M[1][0] * p[0] + M[1][1] * p[1] + M[1][2]];
  const adet = (M) => M[0][0] * M[1][1] - M[0][1] * M[1][0];
  const ainv = (M) => {
    const [[a, b, c], [d, e, f]] = M,
      D = a * e - b * d;
    return [
      [e / D, -b / D, (b * f - c * e) / D],
      [-d / D, a / D, (c * d - a * f) / D]
    ];
  };
  /** The rotation class of a tile: its angle in steps of 30°, modulo 2 (0: cyan, 1: violet). */
  const rotClass = (M) => {
    const s = adet(M) < 0 ? -1 : 1,
      ang = Math.atan2(M[1][0] * s, M[0][0]) / (30 * DEG);
    return ((Math.round(ang) % 2) + 2) % 2;
  };

  /* ---------- card 1: a periodic tiling by Tile(1, 1) and its mirror, found and checked here ---------- */
  const wordPts = (word, start = [0, 0]) => {
    const p = [start.slice()];
    for (const k of word) {
      const q = p[p.length - 1];
      p.push([q[0] + DV[k][0], q[1] + DV[k][1]]);
    }
    return p;
  };
  const cyc = (w, i, l) => range(l).map((t) => w[(((i + t) % w.length) + w.length) % w.length]);
  const hatW = (x) => x.slice().reverse().map((k) => (k + 6) % 12);
  const sameW = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  /** A Beauregard–Nivat factorization X Y Z X̂ Ŷ Ẑ of a closed boundary word (the condition for a tiling by translates). */
  function factorBN(word) {
    const N = word.length,
      h = N / 2;
    for (let s = 0; s < N; s++) {
      const w = cyc(word, s, N);
      for (let a = 0; a <= h; a++)
        for (let b = 0; a + b <= h; b++)
          if (sameW(w.slice(h, h + a), hatW(w.slice(0, a))) && sameW(w.slice(h + a, h + a + b), hatW(w.slice(a, a + b))) && sameW(w.slice(h + a + b), hatW(w.slice(a + b, h)))) return { s, a, b, c: h - a - b };
    }
    return null;
  }
  /** The gluing: the mirror word turned by r · 30° shares l edges with the tile (tile edge i, mirror edge j). */
  const GLUE = { r: 5, i: 3, j: 7, l: 2 };
  const PG = (() => {
    const mirrorW = DIRS.slice().reverse().map((k) => (18 - k) % 12),
      m = mirrorW.map((k) => (k + GLUE.r) % 12);
    const glued = sameW(cyc(m, GLUE.j, GLUE.l), hatW(cyc(DIRS, GLUE.i, GLUE.l)));
    const U = cyc(DIRS, GLUE.i + GLUE.l, NE - GLUE.l).concat(cyc(m, GLUE.j + GLUE.l, NE - GLUE.l));
    const f = factorBN(U);
    const Wp = wordPts(cyc(U, f.s, U.length)),
      h = U.length / 2;
    const tA = sub(Wp[h + f.a], Wp[0]),
      tB = sub(Wp[h + f.a + f.b], Wp[f.a]);
    const det = tA[0] * tB[1] - tA[1] * tB[0];
    // g: the reflection across the line at r · 15° followed by the translation c that puts the mirror in place
    const ang = GLUE.r * 15 * DEG,
      u = [cs(ang), sn(ang)];
    const Lr = (x) => {
      const d = x[0] * u[0] + x[1] * u[1];
      return [2 * d * u[0] - x[0], 2 * d * u[1] - x[1]];
    };
    const tgt = TILE[(GLUE.i + GLUE.l) % NE],
      Ls = Lr(TILE[(NE - GLUE.j) % NE]),
      c = sub(tgt, Ls);
    const G = [
      [2 * u[0] * u[0] - 1, 2 * u[0] * u[1], c[0]],
      [2 * u[0] * u[1], 2 * u[1] * u[1] - 1, c[1]]
    ];
    const mirrorPts = wordPts(cyc(m, GLUE.j, NE), tgt).slice(0, NE);
    const key = (p) => `${Math.round(p[0] * 1e6)},${Math.round(p[1] * 1e6)}`;
    const mapsOnto = (() => {
      const want = new Set(mirrorPts.map(key));
      return TILE.every((p) => want.has(key(apt(G, p))));
    })();
    const inLat = (v) => {
      const a = (v[0] * tB[1] - v[1] * tB[0]) / det,
        b = (tA[0] * v[1] - tA[1] * v[0]) / det;
      return abs(a - Math.round(a)) < 1e-6 && abs(b - Math.round(b)) < 1e-6;
    };
    const glide = dot(c, u),
      g2 = scale(u, 2 * glide);
    const preserves = inLat(Lr(tA)) && inLat(Lr(tB)) && inLat(g2);
    let reflection = false;
    for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) if (abs(glide + dot(add(scale(tA, a), scale(tB, b)), u)) < 1e-9) reflection = true;
    // the patch: the cell (tile and mirror) and its translates whose centres fall in a window along the glide axis
    const R0 = arot(-GLUE.r * 15),
      cell = scale(add(TC, apt(G, TC)), 0.5);
    const toPatch = amul(R0, atr(-cell[0], -cell[1]));
    const tiles = [];
    for (let a = -8; a <= 8; a++)
      for (let b = -8; b <= 8; b++) {
        const lam = add(scale(tA, a), scale(tB, b));
        for (const mirror of [false, true]) {
          const A = amul(toPatch, mirror ? amul(atr(lam[0], lam[1]), G) : atr(lam[0], lam[1])),
            cen = apt(A, TC);
          if (abs(cen[0]) <= 6.6 && abs(cen[1]) <= 5.3) tiles.push({ A, mirror, cen });
        }
      }
    // the glide axis of g in the patch: the line x · n = (c · n)/2, n ⊥ u
    const nn = [-u[1], u[0]],
      onAxis = add(scale(u, 0), scale(nn, dot(c, nn) / 2));
    const axisY = apt(toPatch, onAxis)[1];
    return { glued, word: U, factor: f, tA, tB, det, G, glide, preserves, reflection, mapsOnto, tiles, axisY, cells: tiles.length / 2 };
  })();

  /* ---------- card 2: the Spectre substitution (7 Spectres + 1 Mystic; 6 Spectres + 1 Mystic) ---------- */
  const LABELS = ['Gamma', 'Delta', 'Theta', 'Lambda', 'Xi', 'Pi', 'Sigma', 'Phi', 'Psi'];
  const RULES = {
    Gamma: ['Pi', 'Delta', null, 'Theta', 'Sigma', 'Xi', 'Phi', 'Gamma'],
    Delta: ['Xi', 'Delta', 'Xi', 'Phi', 'Sigma', 'Pi', 'Phi', 'Gamma'],
    Theta: ['Psi', 'Delta', 'Pi', 'Phi', 'Sigma', 'Pi', 'Phi', 'Gamma'],
    Lambda: ['Psi', 'Delta', 'Xi', 'Phi', 'Sigma', 'Pi', 'Phi', 'Gamma'],
    Xi: ['Psi', 'Delta', 'Pi', 'Phi', 'Sigma', 'Psi', 'Phi', 'Gamma'],
    Pi: ['Psi', 'Delta', 'Xi', 'Phi', 'Sigma', 'Psi', 'Phi', 'Gamma'],
    Sigma: ['Xi', 'Delta', 'Xi', 'Phi', 'Sigma', 'Pi', 'Lambda', 'Gamma'],
    Phi: ['Psi', 'Delta', 'Psi', 'Phi', 'Sigma', 'Pi', 'Phi', 'Gamma'],
    Psi: ['Psi', 'Delta', 'Psi', 'Phi', 'Sigma', 'Psi', 'Phi', 'Gamma']
  };
  const STEPS = [
    [60, 3, 1],
    [0, 2, 0],
    [60, 3, 1],
    [60, 3, 1],
    [0, 2, 0],
    [60, 3, 1],
    [-120, 3, 3]
  ];
  const QUAD0 = [TILE[3], TILE[5], TILE[7], TILE[11]];
  function baseLevel() {
    const out = {};
    for (const lab of LABELS)
      out[lab] = {
        leaves: lab === 'Gamma' ? [{ M: AI, kind: 'M' }, { M: amul(atr(TILE[8][0], TILE[8][1]), arot(30)), kind: 'M' }] : [{ M: AI, kind: 'S' }],
        quad: QUAD0,
        T: null
      };
    return out;
  }
  function superLevel(prev) {
    const quad = prev.Delta.quad,
      R = [
        [-1, 0, 0],
        [0, 1, 0]
      ];
    const T = [AI];
    let total = 0,
      rotm = AI,
      tq = quad.slice();
    for (const [ang, from, to] of STEPS) {
      if (ang) {
        total += ang;
        rotm = arot(total);
        tq = quad.map((q) => apt(rotm, q));
      }
      const a = tq[to],
        b = apt(T[T.length - 1], quad[from]);
      T.push(amul(atr(b[0] - a[0], b[1] - a[1]), rotm));
    }
    const TR = T.map((x) => amul(R, x));
    const sq = [apt(TR[6], quad[2]), apt(TR[5], quad[1]), apt(TR[3], quad[2]), apt(TR[0], quad[1])];
    const out = {};
    for (const lab of LABELS) {
      const leaves = [];
      RULES[lab].forEach((s, i) => {
        if (!s) return;
        for (const lf of prev[s].leaves) leaves.push({ M: amul(TR[i], lf.M), kind: lf.kind, kid: i });
      });
      out[lab] = { leaves, quad: sq, T: TR };
    }
    return out;
  }
  const LMAX = 3;
  const LEVELS = [baseLevel()];
  for (let k = 1; k <= LMAX; k++) LEVELS.push(superLevel(LEVELS[k - 1]));
  /** The world frame of level k: level k + 1 puts level k (its kid 1, again a Delta) where level k was drawn. */
  const WF = [atr(-TC[0], -TC[1])];
  for (let k = 1; k <= LMAX; k++) WF.push(amul(WF[k - 1], ainv(LEVELS[k].Delta.T[1])));
  const LEVEL_COUNT = LEVELS.map((lv) => {
    const lf = lv.Delta.leaves;
    return { S: lf.filter((x) => x.kind === 'S').length, M: lf.filter((x) => x.kind === 'M').length / 2, polys: lf.length, hands: [...new Set(lf.map((x) => Math.sign(adet(x.M))))] };
  });
  const KID_DETS = LEVELS.slice(1).map((lv) => lv.Delta.T.map((t) => Math.round(adet(t))));
  /** The world placement of every tile of level k, with its kind, kid and centre. */
  const PATCH = LEVELS.map((lv, k) =>
    lv.Delta.leaves.map((lf) => {
      const A = amul(WF[k], lf.M);
      return { A, kind: lf.kind, kid: lf.kid, cen: apt(A, TC), hand: Math.sign(adet(A)) };
    })
  );
  /** The outline of a set of tiles: the edges that no other tile runs the other way, followed into a loop. */
  function outlineOf(As) {
    const key = (p) => `${Math.round(p[0] * 1000)},${Math.round(p[1] * 1000)}`;
    const edges = new Map();
    for (const A of As) {
      const ps = TILE.map((p) => apt(A, p));
      for (let i = 0; i < NE; i++) {
        const a = ps[i],
          b = ps[(i + 1) % NE],
          ka = key(a),
          kb = key(b),
          back = kb + '|' + ka;
        if (edges.has(back)) edges.delete(back);
        else edges.set(ka + '|' + kb, [a, b, ka, kb]);
      }
    }
    const next = new Map();
    for (const [a, b, ka, kb] of edges.values()) next.set(ka, [a, b, kb]);
    let best = [];
    const seen = new Set();
    for (const k0 of next.keys()) {
      if (seen.has(k0)) continue;
      const loop = [];
      let k = k0;
      while (!seen.has(k) && next.has(k)) {
        seen.add(k);
        const [a, , kb] = next.get(k);
        loop.push(a);
        k = kb;
      }
      if (loop.length > best.length) best = loop;
    }
    return { loop: best, edges: edges.size };
  }
  const OUTLINE = PATCH.map((tiles) => outlineOf(tiles.map((t) => t.A)));
  /** The centre of every kid of level k + 1 (kid 1 is level k, in place). */
  const KID_CEN = PATCH.map((tiles) => {
    const acc = new Map();
    for (const t of tiles) {
      const e = acc.get(t.kid) || [0, 0, 0];
      acc.set(t.kid, [e[0] + t.cen[0], e[1] + t.cen[1], e[2] + 1]);
    }
    return new Map([...acc].map(([k, e]) => [k, [e[0] / e[2], e[1] / e[2]]]));
  });
  /* the counts of the inflation matrix M = [[7, 6], [1, 1]] acting on (S, M) */
  const MAT = [
    [7n, 6n],
    [1n, 1n]
  ];
  const matMul = (A, B) => [
    [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
    [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]
  ];
  const matDet = (A) => A[0][0] * A[1][1] - A[0][1] * A[1][0];
  const TRACE = MAT[0][0] + MAT[1][1];
  const COUNTS = [[1n, 0n]];
  for (let k = 1; k <= 4; k++) {
    const [s, m] = COUNTS[k - 1];
    COUNTS.push([MAT[0][0] * s + MAT[0][1] * m, MAT[1][0] * s + MAT[1][1] * m]);
  }
  const PELL = COUNTS.map(([s, m]) => (s - 3n * m) ** 2n - 15n * m * m);
  const POWERS = [
    [
      [1n, 0n],
      [0n, 1n]
    ]
  ];
  for (let k = 1; k <= 4; k++) POWERS.push(matMul(POWERS[k - 1], MAT));
  const DET_POW = POWERS.map(matDet);
  const CAYLEY_HAMILTON = (() => {
    const M2 = matMul(MAT, MAT),
      d = matDet(MAT);
    return [0, 1].every((i) => [0, 1].every((j) => M2[i][j] - TRACE * MAT[i][j] + (i === j ? d : 0n) === 0n));
  })();
  /** The first eight continuants of the periodic continued fraction of 3 + √15 and the determinant p_n q_{n−1} − p_{n−1} q_n against (−1)^n. */
  const CF = (() => {
    const out = [];
    for (let n = 1; n <= 8; n++) {
      const coeffs = range(n).map((i) => (i === 0 ? 6n : i % 2 ? 1n : 6n));
      let [p1, p0, q1, q0] = [1n, 0n, 0n, 1n];
      for (const a of coeffs) {
        [p1, p0] = [a * p1 + p0, p1];
        [q1, q0] = [a * q1 + q0, q1];
      }
      const det = p1 * q0 - p0 * q1;
      out.push({ n, p: p1, q: q1, det, ok: det === (n % 2 ? -1n : 1n) });
    }
    return out;
  })();
  const LIMIT = 3 + Math.sqrt(15);

  /* ---------- card 3: chairs in any dimension, as unit cubes ---------- */
  const corners = (d) => range(1 << d).map((b) => range(d).map((i) => (b >> i) & 1));
  /** The chair [0, 2]^d minus the corner cube (1, 2]^d, as the origins of its unit cubes. */
  const chairCubes = (d) => corners(d).filter((c) => c.some((x) => x === 0));
  /** The unit (d − 1)-cells of the boundary of a set of unit cubes. */
  function exposed(cubes, d) {
    const set = new Set(cubes.map((c) => c.join(','))),
      faces = [];
    for (const c of cubes)
      for (let ax = 0; ax < d; ax++)
        for (const s of [-1, 1]) {
          const nb = c.slice();
          nb[ax] += s;
          if (!set.has(nb.join(','))) faces.push({ c, ax, s });
        }
    return faces;
  }
  /** The doubled chair [0, 4]^d \ (2, 4]^d as 2^d chairs: one in each orthant block, its notch towards the centre, and
      a central chair whose cubes fill those notches. */
  function superchair(d) {
    const pieces = [];
    for (const o of corners(d)) {
      if (o.every((x) => x === 1)) continue;
      const inner = o.map((x) => 1 + x);
      const cubes = corners(d)
        .map((c) => c.map((x, i) => 2 * o[i] + x))
        .filter((c) => !c.every((x, i) => x === inner[i]));
      pieces.push({ kind: 'outer', o, cubes });
    }
    pieces.push({ kind: 'centre', o: null, cubes: corners(d).map((c) => c.map((x) => 1 + x)).filter((c) => !c.every((x) => x === 2)) });
    const count = new Map();
    for (const p of pieces) for (const c of p.cubes) count.set(c.join(','), (count.get(c.join(',')) || 0) + 1);
    const target = range(4 ** d)
      .map((b) => range(d).map((i) => Math.floor(b / 4 ** i) % 4))
      .filter((c) => c.some((x) => x < 2));
    const exact = target.length === count.size && target.every((c) => count.get(c.join(',')) === 1);
    const all = pieces.flatMap((p) => p.cubes);
    return { d, pieces, exact, cubes: target.length, panels: pieces.map((p) => exposed(p.cubes, d).length), outside: exposed(all, d).length };
  }
  const DIMS = [2, 3, 4].map((d) => ({ d, chair: chairCubes(d).length, panels: exposed(chairCubes(d), d).length, sup: superchair(d) }));
  const SUP3 = DIMS[1].sup;
  // The mirror endpoint loses nine cross-child contacts, so 96 + 2·9 = 114 exposed panels.
  const MIRROR_LOST_CONTACTS = 9;
  const MIRROR_OUTSIDE = SUP3.outside + 2 * MIRROR_LOST_CONTACTS;

  /* ---------- card 4: the figure-eight Klein-bottle parametrization and its walker ---------- */
  const R8 = 1.25,
    S8 = 0.62,
    Z8 = 0.95;
  const fig8 = (u, v) => {
    const c2 = cs(u / 2),
      s2 = sn(u / 2),
      r = R8 + c2 * sn(v) - s2 * sn(2 * v);
    return [r * cs(u) * S8, r * sn(u) * S8, (s2 * sn(v) + c2 * sn(2 * v)) * S8 + Z8];
  };
  /** The unit normal along the regular throat v = 0, continuous in u over [0, 4π]. */
  const fig8Normal = (u, v) => {
    const h = 0.00001,
      du = scale(sub(fig8(u + h, v), fig8(u - h, v)), 0.5 / h),
      dv = scale(sub(fig8(u, v + h), fig8(u, v - h)), 0.5 / h);
    return unit(cross(du, dv));
  };
  const N0 = fig8Normal(0, 0);
  const RETURN = [1, 2].map((laps) => ({ laps, dot: dot(fig8Normal(TAU * laps, 0), N0) }));
  const SHELLS = COUNTS.slice(0, 4).map(([s, m]) => Number(s + m));
  const SHELL_START = SHELLS.map((_, i) => SHELLS.slice(0, i).reduce((s, x) => s + x, 0));
  const MARKS = SHELLS.reduce((s, x) => s + x, 0);
  const PLATE_Z = -1.62,
    PLATE_R = 2.25;
  const GOLDEN = PI * (3 - Math.sqrt(5));
  /** The canvas marks: a Vogel spiral whose shell L turns the other way at odd L (twisted), or a square grid. */
  const GRID_PTS = (() => {
    const pts = [];
    for (let i = -16; i <= 16; i++) for (let j = -16; j <= 16; j++) pts.push([i * 0.156, j * 0.156]);
    pts.sort((a, b) => hypot(a[0], a[1]) - hypot(b[0], b[1]) || a[0] - b[0] || a[1] - b[1]);
    return pts.slice(0, MARKS);
  })();
  function markAt(k, twisted) {
    const L = SHELL_START.reduce((s, x, i) => (k >= x ? i : s), 0);
    if (!twisted) return { p: GRID_PTS[k], L, ang: 0 };
    const sgn = L % 2 ? -1 : 1,
      th = sgn * k * GOLDEN,
      r = 0.088 * Math.sqrt(k + 0.5);
    return { p: [r * cs(th), r * sn(th)], L, ang: th };
  }
  const HELIX_R = R8 * S8,
    HELIX_Z0 = PLATE_Z + 0.22,
    HELIX_RISE = 0.34;
  const helixAt = (t) => [HELIX_R * cs(t * PI), HELIX_R * sn(t * PI), HELIX_Z0 + HELIX_RISE * t];

  /* ---------- the state: one rail value per card ---------- */
  const SCENES = ['stripes', 'mystic', 'chair', 'solenoid', 'audit'];
  const RAILS = {
    stripes: { max: 4, rate: 0.9 },
    mystic: { max: 3, rate: 0.55 },
    chair: { max: 4, rate: 0.9 },
    solenoid: { max: 4, rate: 0.8 },
    audit: { max: 2, rate: 0.6 }
  };
  const STILL = { stripes: 4, mystic: 2, chair: 4, solenoid: 4, audit: 1 };
  const FRESH = () => ({ at: { ...STILL }, chairMode: 'homochiral', fold: 'twisted' });
  const state = { scene: 'stripes', ...FRESH(), lens: 0, cam: 'panorama', from: null, blend: 1 };
  function split(t, max) {
    const k = Math.min(Math.floor(t + TINY), max);
    return { k, f: k >= max || t - k < TINY ? 0 : t - k };
  }
  /** Everything the page shows of a state. */
  function compute(s) {
    const a = split(s.at.stripes, 4),
      b = split(s.at.mystic, LMAX),
      c = split(s.at.chair, 4),
      d = split(s.at.solenoid, 4),
      e = split(s.at.audit, 2);
    const phase = 180 * s.at.solenoid;
    return {
      stripes: { v: s.at.stripes, ...a, st: a.f ? null : a.k, sig: s.at.stripes / 4 },
      mystic: { v: s.at.mystic, ...b, st: b.f ? null : b.k },
      chair: { v: s.at.chair, ...c, st: c.f ? null : c.k, lam: s.at.chair / 4, mode: s.chairMode },
      solenoid: { v: s.at.solenoid, ...d, st: d.f ? null : d.k, phase, fold: s.fold, ndot: dot(fig8Normal(s.at.solenoid * PI, 0), N0), shown: SHELLS.map((n, L) => Math.round(n * clamp(s.at.solenoid - L + 1, 0, 1))) },
      audit: { v: s.at.audit, ...e, st: e.f ? null : e.k, dim: 2 + Math.round(s.at.audit) }
    };
  }
  const calc = () => compute(state);
  const chairSeated = (g) => (g.lam === 1 ? SUP3.pieces.length - Number(g.mode === 'mirror') : 0);
  const seatText = (g) => `${chairSeated(g)}/${SUP3.pieces.length} ${L('就位', 'seated')}`;

  /* ---------- scenes and their layers; a card change blends the layers ---------- */
  const layerOf = (scene) => Object.fromEntries(SCENES.map((s) => [s, s === scene ? 1 : 0]));
  function layers() {
    const to = layerOf(state.scene);
    if (!state.from || state.blend >= 1) return to;
    return Object.fromEntries(SCENES.map((s) => [s, lerp(state.from[s], to[s], state.blend)]));
  }
  const PRESETS = {
    'tile11-klein-stripes-to-spectre-s-arc-lock': { scene: 'stripes', cam: 'panorama', play: true, still: STILL.stripes },
    'mystic-seven-plus-one-chiral-scale-flip': { scene: 'mystic', cam: 'panorama', play: true, still: STILL.mystic },
    'chair44-seven-eighths-octant-superchair': { scene: 'chair', cam: 'panorama', play: true, still: STILL.chair },
    'klein-solenoid-frustration-aperiodic-projection': { scene: 'solenoid', cam: 'panorama', play: true, still: STILL.solenoid },
    'dimension-three-homochiral-lock-vs-4d-obstruction': { scene: 'audit', cam: 'panorama', play: true, still: STILL.audit }
  };
  const DEFAULT = 'tile11-klein-stripes-to-spectre-s-arc-lock';

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const AZ_OF = { stripes: -90 * DEG, mystic: -90 * DEG, chair: -38 * DEG, solenoid: -62 * DEG, audit: -68 * DEG };
  const PITCH = { stripes: [0.88, 0.42, 1.42], mystic: [0.98, 0.5, 1.45], chair: [0.48, 0.14, 1.15], solenoid: [0.3, 0.08, 1.0], audit: [0.52, 0.18, 1.2] };
  const CAMI = { panorama: 0, side: 1, above: 2 };
  const yawAt = (th) => Math.atan2(-cs(th), -sn(th));
  function camFor(scene, name) {
    const i = CAMI[name] == null ? 0 : CAMI[name];
    return [yawAt(AZ_OF[scene]) + [0, 0.5, 0][i], PITCH[scene][i], 1];
  }
  const START = camFor('stripes', 'panorama');
  const opts = { canvas: $('cv'), yaw: START[0], pitch: START[1], radius: 0.3, wheel: false, onChange: () => paint() };
  const sc = kit.solid(stage, opts);
  if (TRV.still) stage.classList.add('still');
  const basis = (yaw, pitch) => {
    const cy = cs(yaw),
      sy = sn(yaw),
      cp = cs(pitch),
      sp = sn(pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  };
  let cam = basis(START[0], START[1]);
  const small = () => stage.clientWidth < 480;
  const off = (p, right, up) => add(add(p, scale(cam.R, right / sc.unit)), scale(cam.U, up / sc.unit));
  const offOut = (p, c, px, extra = [0, 0]) => {
    const a = sc.p(p),
      b = sc.p(c),
      dx = a[0] - b[0],
      dy = b[1] - a[1],
      n = hypot(dx, dy) || 1;
    return off(p, (dx / n) * px + extra[0], (dy / n) * px + extra[1]);
  };
  const tube = (key, pts, color, width, glow = 0.35) => pts.length > 1 && sc.tube(key, pts, { color, width, glow, occlude: false, pick: false });
  /** A mesh accumulator: vertices, faces and one colour per face; drawn by one poly call. */
  const mesh = () => ({ vertices: [], faces: [], colors: [] });
  const flush = (key, acc, s = {}) => acc.faces.length && sc.poly(key, { vertices: acc.vertices, faces: acc.faces }, { colors: acc.colors, edges: false, pick: false, ...s });
  /** An extruded tile: loop and triangles in the tile frame, a map (x, y, z) → world, height h. */
  function prism(acc, shape, map, h, color, bottom) {
    const { loop, tris } = shape,
      n = loop.length,
      base = acc.vertices.length;
    for (const p of loop) acc.vertices.push(map(p[0], p[1], h));
    for (const p of loop) acc.vertices.push(map(p[0], p[1], 0));
    for (const [a, b, c] of tris) {
      acc.faces.push([base + a, base + b, base + c]);
      acc.colors.push(color);
      if (bottom) {
        acc.faces.push([base + n + c, base + n + b, base + n + a]);
        acc.colors.push(color);
      }
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      acc.faces.push([base + i, base + j, base + n + j, base + n + i]);
      acc.colors.push(color);
    }
  }
  /** A box [x0, x1] × [y0, y1] × [z0, z1] (world). */
  function box(acc, lo, hi, color) {
    const base = acc.vertices.length;
    for (const z of [lo[2], hi[2]]) for (const [x, y] of [[lo[0], lo[1]], [hi[0], lo[1]], [hi[0], hi[1]], [lo[0], hi[1]]]) acc.vertices.push([x, y, z]);
    for (const f of [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) {
      acc.faces.push(f.map((i) => base + i));
      acc.colors.push(color);
    }
  }
  const SHRINK = 0.965;
  const shrinkMap = (A, s = SHRINK) => (x, y) => apt(A, [TC[0] + s * (x - TC[0]), TC[1] + s * (y - TC[1])]);

  /* ---------- card 1: the stripes and the homochiral cluster ---------- */
  const ST_S = 0.3,
    ST_H = 0.13,
    EJECT = 0.95;
  const LEFT_C = [-2.5, 0],
    RIGHT_C = [2.75, 0.05];
  const CLUSTER = PATCH[1].map((t) => ({ ...t, cls: t.kind === 'M' ? 1 : rotClass(t.A) }));
  const CL_CEN = scale(CLUSTER.reduce((s, t) => add(s, t.cen), [0, 0]), 1 / CLUSTER.length);
  /** The magenta tile the handle sits on: the mirror tile nearest the middle of the patch. */
  const EJECT_TILE = PG.tiles.filter((t) => t.mirror).reduce((b, t) => (hypot(...t.cen) < hypot(...b.cen) ? t : b));
  const ejectOf = (sig) => ({ lift: EJECT * smooth(sig), tilt: 0.42 * smooth(sig) });
  function stripeMap(t, sig) {
    const { lift, tilt } = t.mirror ? ejectOf(sig) : { lift: 0, tilt: 0 },
      f = shrinkMap(t.A),
      ct = cs(tilt),
      st = sn(tilt);
    return (x, y, z) => {
      const q = f(x, y),
        rx = (q[0] - t.cen[0]) * ST_S,
        ry = (q[1] - t.cen[1]) * ST_S;
      return [LEFT_C[0] + t.cen[0] * ST_S + rx, LEFT_C[1] + t.cen[1] * ST_S + ry * ct - z * st, ry * st + z * ct + lift];
    };
  }
  const clusterMap = (t) => {
    const f = shrinkMap(t.A);
    return (x, y, z) => {
      const q = f(x, y);
      return [RIGHT_C[0] + (q[0] - CL_CEN[0]) * ST_S, RIGHT_C[1] + (q[1] - CL_CEN[1]) * ST_S, z];
    };
  };
  const CL_BOX = (() => {
    const pts = CLUSTER.flatMap((t) => TILE.map((p) => apt(t.A, p)));
    return [Math.min(...pts.map((p) => p[0])) - CL_CEN[0], Math.max(...pts.map((p) => p[0])) - CL_CEN[0], Math.min(...pts.map((p) => p[1])) - CL_CEN[1], Math.max(...pts.map((p) => p[1])) - CL_CEN[1]];
  })();
  const LEFT_BOX = [-7.4, 7.4, -6.1, 6.1];
  function drawStripes(m, a) {
    if (a < 0.01) return;
    const g = m.stripes,
      shape = shapeAt(g.sig),
      acc = mesh();
    box(acc, [LEFT_C[0] + LEFT_BOX[0] * ST_S, LEFT_C[1] + LEFT_BOX[2] * ST_S, -0.07], [LEFT_C[0] + LEFT_BOX[1] * ST_S, LEFT_C[1] + LEFT_BOX[3] * ST_S, -0.004], P.dim);
    box(acc, [RIGHT_C[0] + (CL_BOX[0] - 0.6) * ST_S, RIGHT_C[1] + (CL_BOX[2] - 0.6) * ST_S, -0.07], [RIGHT_C[0] + (CL_BOX[1] + 0.6) * ST_S, RIGHT_C[1] + (CL_BOX[3] + 0.6) * ST_S, -0.004], P.dim);
    for (const t of PG.tiles) prism(acc, shape, stripeMap(t, g.sig), ST_H, t.mirror ? P.magenta : P.cyan, t.mirror && g.sig > TINY);
    for (const t of CLUSTER) prism(acc, shape, clusterMap(t), ST_H, t.cls ? P.violet : P.cyan, false);
    flush('stripes', acc);
    // the glide axis of g and its step: the cell (cyan, magenta) and its image under g
    const y = LEFT_C[1] + PG.axisY * ST_S,
      zt = ST_H + 0.012;
    sc.line([[LEFT_C[0] + LEFT_BOX[0] * ST_S, y, zt], [LEFT_C[0] + LEFT_BOX[1] * ST_S, y, zt]], { color: P.ink, width: 1.3, alpha: 0.75 });
    const gx = LEFT_C[0] - 4.9 * ST_S;
    sc.arrow([gx, y, zt + 0.01], [gx + PG.glide * ST_S, y, zt + 0.01], { color: P.ink, width: 1.8 });
  }

  /* ---------- card 2: the substitution ---------- */
  const MY_S = 0.135,
    MY_H = 0.3;
  function mysticMap(t, k, f) {
    const sh = shrinkMap(t.A, 0.955);
    let dx = 0,
      dy = 0,
      dz = 0;
    if (f > 0 && t.kid !== 1) {
      const kc = KID_CEN[k].get(t.kid),
        cc = KID_CEN[k].get(1),
        e = 1 - smooth(f);
      dx = (kc[0] - cc[0]) * 0.9 * e;
      dy = (kc[1] - cc[1]) * 0.9 * e;
      dz = 3.2 * e * (k + 1);
    }
    return (x, y, z) => {
      const q = sh(x, y);
      return [(q[0] + dx) * MY_S, (q[1] + dy) * MY_S, (z + dz) * MY_S];
    };
  }
  const outline3 = (k, z = MY_H + 0.02) => OUTLINE[k].loop.map((p) => [p[0] * MY_S, p[1] * MY_S, z * MY_S]);
  const mysticPatchLevel = (g) => g.k + Number(g.f > 0);
  function drawMystic(m, a) {
    if (a < 0.01) return;
    const g = m.mystic,
      k = mysticPatchLevel(g),
      shape = shapeAt(0),
      acc = mesh();
    for (const t of PATCH[k]) prism(acc, shape, mysticMap(t, k, g.f), MY_H, t.kind === 'M' ? P.violet : P.cyan, false);
    flush('mystic', acc);
    const lv = g.k,
      loop = outline3(lv);
    tube('outline', loop.concat([loop[0]]), lv % 2 ? P.magenta : P.cyan, 2.8, 0.5);
  }
  /** The farthest point of the outline of level k along (1, 1): the anchor of the handle. */
  const ANCHOR = OUTLINE.map((o) => o.loop.reduce((b, p) => (p[0] + p[1] > b[0] + b[1] ? p : b), o.loop[0]));

  /* ---------- card 3: the superchair ---------- */
  const CH_S = 0.5;
  const MIRROR_O = [0, 1, 1];
  const isMirror = (p) => p.kind === 'outer' && p.o.every((x, i) => x === MIRROR_O[i]);
  /** The proper rotation taking the notch direction (+, +, +) of the reference chair to the notch direction s. */
  function rotTo(s) {
    const neg = s.filter((x) => x < 0).length;
    return (v) => {
      const w = neg % 2 ? [v[1], v[0], v[2]] : v;
      return w.map((x, i) => x * s[i]);
    };
  }
  /** Three flags on the three faces at the far corner of the reference chair [0, 2]³ (far corner at 0), turning one way. */
  const FLAGS = [0, 1, 2].map((i) => {
    const j = (i + 1) % 3,
      k = (i + 2) % 3,
      pt = (a, b) => {
        const v = [0, 0, 0];
        v[i] = -0.03;
        v[j] = a;
        v[k] = b;
        return v;
      };
    return [pt(0.28, 0.28), pt(0.92, 0.28), pt(0.28, 0.62)];
  });
  function chairOffset(p, lam) {
    // On [0, 1], smooth(1 - lam) equals 1 - smooth(lam) and preserves the residual near 1.
    const e = smooth(1 - lam);
    if (p.kind === 'centre') return [0, 0, 1.25 * e];
    const dir = unit(p.o.map((x) => 2 * x - 1)),
      hold = state.chairMode === 'mirror' && isMirror(p) ? 0.42 : 0;
    return scale(dir, 0.95 * e + hold);
  }
  const toWorld = (c, o) => [(c[0] - 2) * CH_S + o[0], (c[1] - 2) * CH_S + o[1], (c[2] - 2) * CH_S + o[2]];
  function faceQuad(f) {
    const ax = f.ax,
      j = (ax + 1) % 3,
      k = (ax + 2) % 3,
      fixAt = f.c[ax] + (f.s > 0 ? 1 : 0);
    return [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => {
      const v = f.c.slice();
      v[ax] = fixAt;
      v[j] = f.c[j] + a;
      v[k] = f.c[k] + b;
      return v;
    });
  }
  const CHAIR_FACES = SUP3.pieces.map((p) => exposed(p.cubes, 3).map(faceQuad));
  function drawChair(m, a) {
    if (a < 0.01) return;
    const g = m.chair,
      acc = mesh(),
      flags = mesh();
    box(acc, [-1.6, -1.6, -1.16], [1.6, 1.6, -1.08], P.dim);
    SUP3.pieces.forEach((p, pi) => {
      const o = chairOffset(p, g.lam),
        mirror = state.chairMode === 'mirror' && isMirror(p),
        color = p.kind === 'centre' ? P.violet : mirror ? P.magenta : P.cyan;
      for (const q of CHAIR_FACES[pi]) {
        const base = acc.vertices.length;
        for (const c of q) acc.vertices.push(toWorld(c, o));
        acc.faces.push([base, base + 1, base + 2, base + 3]);
        acc.colors.push(color);
      }
      if (p.kind !== 'outer') return;
      // flags: the reference chair's flags carried by the proper rotation of this chair (mirrored for the defect)
      const s = p.o.map((x) => 1 - 2 * x),
        R = rotTo(s),
        centre = p.o.map((x) => 2 * x + 1);
      for (const tri of FLAGS) {
        const base = flags.vertices.length;
        for (const v of tri) {
          let w = v.map((x) => x - 1);
          if (mirror) w = [w[1], w[0], w[2]];
          flags.vertices.push(toWorld(add(centre, R(w)), o));
        }
        flags.faces.push([base, base + 1, base + 2]);
        flags.colors.push(mirror ? P.magenta : P.ink);
      }
    });
    flush('chair', acc);
    flush('flags', flags);
  }

  /* ---------- card 4: the Klein solenoid and the canvas ---------- */
  function drawSolenoid(m, a) {
    if (a < 0.01) return;
    const g = m.solenoid,
      twisted = g.fold === 'twisted';
    sc.surface('kleinA', fig8, { u: [0, TAU], v: [-PI / 2, PI / 2], nu: 96, nv: 22, color: P.cyan, back: P.cyan, pick: false, grid: { every: [8, 4], alpha: 0.12 } });
    sc.surface('kleinB', fig8, { u: [0, TAU], v: [PI / 2, 1.5 * PI], nu: 96, nv: 22, color: P.magenta, back: P.magenta, pick: false, grid: { every: [8, 4], alpha: 0.12 } });
    tube('throat', sample(96, (s) => fig8(TAU * s, 0)), P.violet, 3.2, 0.5);
    tube('helix', sample(160, (s) => helixAt(4 * s)), P.violet, 2.2, 0.35);
    const u = g.v * PI,
      w = fig8(u, 0),
      n = fig8Normal(u, 0);
    sc.arrow(w, add(w, scale(n, 0.5)), { color: P.ink, width: 2.2 });
    sc.bead(w, { color: P.ink, r: 6 });
    const hp = helixAt(g.v),
      foot = [hp[0], hp[1], PLATE_Z + 0.012];
    sc.line([w, hp, foot], { color: P.ink, width: 1, alpha: 0.6 });
    sc.ring(foot, { normal: UP, color: P.ink, r: 7 });
    // the canvas and its marks
    const acc = mesh();
    box(acc, [-PLATE_R, -PLATE_R, PLATE_Z - 0.08], [PLATE_R, PLATE_R, PLATE_Z], P.dim);
    for (let L = 0; L < SHELLS.length; L++)
      for (let j = 0; j < g.shown[L]; j++) {
        const k = SHELL_START[L] + j,
          mk = markAt(k, twisted),
          z = PLATE_Z + 0.004 + (twisted ? 0.045 * L : 0),
          r = 0.052,
          base = acc.vertices.length;
        for (let q = 0; q < 3; q++) {
          const th = mk.ang + (q * TAU) / 3 + (twisted && L % 2 ? 0.35 : -0.35) * q;
          acc.vertices.push([mk.p[0] + r * cs(th), mk.p[1] + r * sn(th), z]);
        }
        acc.faces.push([base, base + 1, base + 2]);
        acc.colors.push(!twisted ? P.violet : L % 2 ? P.magenta : P.cyan);
      }
    flush('canvas', acc);
  }

  /* ---------- card 5: the three pedestals ---------- */
  const AU_X = [-2.5, 0, 2.5],
    AU_S = 0.21,
    CUBE = 0.5,
    HC = 0.36;
  function cubeFaces(acc, origin, size, color) {
    box(acc, origin, add(origin, [size, size, size]), color);
  }
  function drawAudit(m, a) {
    if (a < 0.01) return;
    const g = m.audit,
      acc = mesh(),
      cur = g.v,
      tone = (i) => (abs(cur - i) < 0.5 ? null : P.ink);
    AU_X.forEach((x) => box(acc, [x - 1.05, -1.25, -0.12], [x + 1.05, 1.25, -0.04], P.dim));
    // d = 2: a Spectre with curved edges
    const sh = shapeAt(1);
    prism(acc, sh, (x, y, z) => [AU_X[0] + (x - TC[0]) * AU_S, (y - TC[1]) * AU_S, z], 0.22, tone(0) || P.cyan, false);
    // d = 3: the chair
    for (const c of chairCubes(3)) cubeFaces(acc, [AU_X[1] - CUBE + c[0] * CUBE, -CUBE + c[1] * CUBE, c[2] * CUBE], CUBE, tone(1) || P.cyan);
    // d = 4: the two slices w = 0 (8 cubes) and w = 1 (7 cubes) of [0, 2]⁴ minus its corner
    for (const c of chairCubes(4)) cubeFaces(acc, [AU_X[2] + (c[3] ? 0.12 : -0.12 - 2 * HC) + c[0] * HC, -HC + c[1] * HC, c[2] * HC], HC * 0.94, tone(2) || (c[3] ? P.violet : P.cyan));
    flush('audit', acc);
    // the missing corner of each chair, as an ink wire box
    const wire = (lo, s) => {
      const c = [0, 1, 2, 3, 4, 5, 6, 7].map((b) => [lo[0] + (b & 1) * s, lo[1] + ((b >> 1) & 1) * s, lo[2] + ((b >> 2) & 1) * s]);
      sc.line([c[0], c[1], c[3], c[2], c[0], c[4], c[5], c[7], c[6], c[4]], { color: P.ink, width: 1, alpha: 0.55 });
      sc.line([c[1], c[5]], { color: P.ink, width: 1, alpha: 0.55 });
      sc.line([c[3], c[7]], { color: P.ink, width: 1, alpha: 0.55 });
      sc.line([c[2], c[6]], { color: P.ink, width: 1, alpha: 0.55 });
    };
    wire([AU_X[1], 0, CUBE], CUBE);
    wire([AU_X[2] + 0.12 + HC, 0, HC], HC * 0.94);
    sc.line([[AU_X[2] - 0.12 - HC, -HC, 2 * HC + 0.02], [AU_X[2] + 0.12 + HC, -HC, 2 * HC + 0.02]], { color: P.violet, width: 2, alpha: 0.9 });
    sc.ring([AU_X[clamp(Math.round(cur), 0, 2)], -1.36, -0.02], { normal: UP, color: P.ink, r: 8, key: 'auditRing' });
  }

  /* ---------- words ---------- */
  const LENS_NAME = [
    ['OmegaMath 自对偶圆弧与幺模矩阵', 'OMEGAMATH SELF-DUAL ARC & UNIMODULAR'],
    ['幽灵 · Chair44 · 太极克莱因有限螺壳模型（MODEL）', 'SPECTRE · CHAIR44 · TAIJI–KLEIN FINITE SHELL MODEL (MODEL)']
  ];
  const SCENE_NAME = {
    stripes: [['Tile(1, 1) · 镜像条带与 S 弧', 'TILE(1, 1) · MIRROR STRIPES & S-ARCS'], ['平直克莱因条带 𝒦² · S/Z 弧接缝', 'FLAT KLEIN STRIPES 𝒦² · S/Z SEAM']],
    mystic: [['M = [[7, 6], [1, 1]] · det M = 1', 'M = [[7, 6], [1, 1]] · det M = 1'], ['七加一 · 根标架相对定向', 'SEVEN PLUS ONE · ROOT-RELATIVE ORIENTATION']],
    chair: [['[0, 2]³ \\ (1, 2]³ · 7 + 1 = 8', '[0, 2]³ \\ (1, 2]³ · 7 + 1 = 8'], ['Chair44 · 超椅', 'CHAIR44 · SUPERCHAIR']],
    solenoid: [['χ(𝒦) = 0 · 双覆叠提升', 'χ(𝒦) = 0 · DOUBLE-COVER LIFT'], ['克莱因瓶喉环 · 有限螺壳（MODEL）', 'KLEIN-BOTTLE THROAT · FINITE SHELLS (MODEL)']],
    audit: [['d = 2、3、4 · 代换对账', 'd = 2, 3, 4 · SUBSTITUTION AUDIT'], ['跨维代换比较', 'SUBSTITUTIONS ACROSS DIMENSIONS']]
  };
  const sigText = (g) => (g.st === g.v ? `σ = ${fstr(Qf(g.st, 4))}` : `σ ${approx(g.sig, 2)}`);
  const levelText = (g) => (g.st != null ? `L = ${g.st}` : `L ${approx(g.v, 2)}`);
  const lamText = (g) => (g.st === g.v ? `λ = ${fstr(Qf(g.st, 4))}` : `λ ${approx(g.lam, 2)}`);
  const phaseText = (g) => (g.st != null ? `θ = ${180 * g.st}°` : `θ ≈ ${fix(g.phase, 0)}°`);
  const dimText = (g) => (g.st != null ? `d = ${2 + g.st}` : `d ≈ ${fix(2 + g.v, 1)}`);
  const chairSubstitution = (D) => `${D.chair} + 1`;
  const chairEquation = (D) => `${chairSubstitution(D)} = ${D.sup.pieces.length}`;
  const cnt = (k) => COUNTS[k].map(String);
  const spectreMetatiles = Number(COUNTS[1][0] + COUNTS[1][1]);
  const spectreEquation = (say) => `${say('幽灵砖', 'Spectre')} ${cnt(1).join(' + ')} = ${spectreMetatiles}`;
  const cyanOuterChairs = (g) => SUP3.pieces.length - 1 - Number(g.mode === 'mirror');
  function regimeOf(m) {
    const g = m[state.scene];
    const extra = state.scene === 'chair' ? '-' + state.chairMode : state.scene === 'solenoid' ? '-' + state.fold : '';
    return (g.f ? 'moving' : state.scene[0] + g.k) + extra;
  }
  function keyOf(m) {
    switch (state.scene) {
      case 'stripes':
        return `${sigText(m.stripes)} · κ([1:1]) = ${fstr(WAIST.kappa)}`;
      case 'mystic': {
        const g = m.mystic;
        return g.st != null ? `${levelText(g)} · (S, M) = (${cnt(g.st).join(', ')})` : `${levelText(g)} · det M = 1`;
      }
      case 'chair':
        return `${lamText(m.chair)} · 8 × 7 = 56`;
      case 'solenoid': {
        const g = m.solenoid;
        return g.st === 2 ? `${phaseText(g)} · n · n₀ = −1` : (g.st === 4 || g.st === 0) ? `${phaseText(g)} · n · n₀ = +1` : `${phaseText(g)} · n · n₀ ${approx(g.ndot, 2)}`;
      }
      default: {
        const g = m.audit,
          D = DIMS[clamp(Math.round(g.v), 0, 2)];
        const equation = D.d === 2 ? spectreEquation(L) : chairEquation(D);
        return `${dimText(g)} · ${equation}`;
      }
    }
  }
  function bigline(m) {
    return `${L(...SCENE_NAME[state.scene][state.lens])} · <span class="nb">${keyOf(m)}</span>`;
  }
  function subline(m) {
    const s = state.scene,
      lens = state.lens,
      tiny = small();
    if (s === 'stripes') {
      const g = m.stripes;
      if (g.st == null) return L(`${sigText(g)}：指定接缝上的理想 S/Z 剖面正在错开。`, `${sigText(g)}: the ideal S/Z profiles are separating at the selected seam.`);
      if (tiny) return g.sig === 0 ? `σ = 0 · ${PG.tiles.length} ${L('块砖', 'tiles')}` : `${sigText(g)} · ${L('理想弧间面积', 'ideal profile area')} σπ/8 ${approx(mismatch(g.sig), 3)}`;
      if (g.sig === 0) return lens ? L('克莱因条带（MODEL）：青砖与镜像的品红砖交替成条，滑移一步互换，条带的商是克莱因瓶 𝒦²。', 'Klein stripes (MODEL): cyan tiles and magenta mirrors alternate in stripes and swap under one glide step; the quotient of the stripes is the Klein bottle 𝒦².') : L(`σ = 0：8 条 a 边与 6 条 b 边都是直的；一块青砖加一块品红镜像砖是格 Λ 的一个胞，滑移反射 g 互换两者、g² ∈ Λ。`, `σ = 0: the 8 a-edges and the 6 b-edges are straight; one cyan tile and one magenta mirror fill a cell of the lattice Λ, and the glide reflection g swaps them with g² ∈ Λ.`);
      return lens ? L(`太极 S 弧锁（MODEL）· ${sigText(g)}。指定接缝的理想镜像剖面错开，理想同手性剖面相合。图中镜像砖被抬起，各砖留有绘图间距。`, `Taiji S-arc lock (MODEL) at ${sigText(g)}. At the selected seam the ideal mirror profiles differ and the ideal same-hand profiles match. The drawing lifts the mirror tiles and spaces the tiles apart.`) : L(`${sigText(g)}。理想弦剖面在指定镜像接缝处的错开面积为 σπ/8 ${approx(mismatch(g.sig), 3)}，同手性剖面相合，面积为 0。`, `${sigText(g)}. The area between the ideal profiles is σπ/8 ${approx(mismatch(g.sig), 3)} at the selected mirror seam and 0 for matching same-hand profiles.`);
    }
    if (s === 'mystic') {
      const g = m.mystic;
      if (g.st == null) return L(`${levelText(g)}：第 ${mysticPatchLevel(g)} 层的另外 7 个簇正飞向中心的第 ${g.k} 层，所有底层砖仍保持同一手性。`, `${levelText(g)}: the other 7 clusters of level ${mysticPatchLevel(g)} are flying in around level ${g.k}. All base tiles keep the same hand.`);
      const [S, M] = cnt(g.st),
        hand = g.st % 2 ? L('品红轮廓标出相对于根标架为负的层', 'the magenta outline marks a level with negative root-relative frame') : L('青色轮廓标出相对于根标架为正的层', 'the cyan outline marks a level with positive root-relative frame');
      if (tiny) return `(S, M) = (${S}, ${M}) · ${hand}`;
      if (lens) return g.st === 0 ? L('一块右旋的幽灵砖（MODEL 读作 0°）。', 'One right-handed Spectre (read as 0° in the MODEL).') : g.st % 2 ? L(`L = ${g.st}：本层相对于根标架的定向符号为 −1（MODEL 读作 360° 翻转）。`, `L = ${g.st}: this level’s orientation sign relative to the root frame is −1 (read as a 360° flip in the MODEL).`) : L(`L = ${g.st}：本层相对于根标架的定向符号为 +1（MODEL 读作 720° 复原）。`, `L = ${g.st}: this level’s orientation sign relative to the root frame is +1 (read as the 720° return in the MODEL).`);
      return L(`L = ${g.st}：(S, M) = (${S}, ${M})，${hand}；(S − 3M)² − 15M² = ${mstr(PELL[g.st])}。`, `L = ${g.st}: (S, M) = (${S}, ${M}), ${hand}; (S − 3M)² − 15M² = ${mstr(PELL[g.st])}.`);
    }
    if (s === 'chair') {
      const g = m.chair,
        mir = g.mode === 'mirror';
      if (tiny || g.lam < 1) return `${lamText(g)} · ${seatText(g)}`;
      if (mir) return L('镜像椅（品红）停在座位外。六把外椅和中心椅已就位。', 'The magenta mirror chair stays off its seat. Six outer chairs and the central chair are seated.');
      if (lens) return L('Chair44 超椅（MODEL）由七把同手性外椅和一把中心椅组成，八把均已就位。', 'Chair44 superchair (MODEL) with seven outer chairs of one hand and one central chair, all seated.');
      return L(`λ = 1：8 × 7 = 56 个单位方块恰好填满 [0, 4]³ \\ (2, 4]³，每格一次。`, `λ = 1: 8 × 7 = 56 unit cubes fill [0, 4]³ \\ (2, 4]³, each cell once.`);
    }
    if (s === 'solenoid') {
      const g = m.solenoid,
        sum = g.shown.reduce((x, y) => x + y, 0);
      if (g.fold === 'untwisted') {
        return sum === 1
          ? L('同高方格中有一个紫色标记。', 'One violet mark is drawn on the grid.')
          : L(`${sum} 个紫色标记排在同一高度的方格中。`, `${sum} violet marks are drawn on a square grid at one height.`);
      }
      if (g.st == null) return L(`${phaseText(g)}：行者沿喉环前进，法向 n · n₀ ${approx(g.ndot, 2)}。`, `${phaseText(g)}: the walker moves along the throat ring, normal n · n₀ ${approx(g.ndot, 2)}.`);
      const ret = g.st === 0 ? L('在起点，法向为 n₀', 'at the start with normal n₀') : g.st === 2 ? L('回到起点、法向反号', 'back at the start with the normal reversed') : g.st === 4 ? L('回到起点、法向复原', 'back at the start with the normal restored') : L('行者在半路', 'the walker is halfway');
      if (sum === 1) return L(`${phaseText(g)}，${ret}。画布上只有一个青色标记。`, `${phaseText(g)}. The walker is ${ret}. The canvas shows one cyan mark.`);
      if (tiny) return `${phaseText(g)} · ${g.shown.filter((x) => x).join(' + ')} = ${sum}`;
      return L(`${phaseText(g)}：${ret}；地面的螺壳 ${g.shown.filter((x) => x).join(' + ')} = ${sum} 个记号，奇数层反向旋转。`, `${phaseText(g)}: ${ret}; the shells on the canvas hold ${g.shown.filter((x) => x).join(' + ')} = ${sum} marks, the odd shells turning the other way.`);
    }
    const g = m.audit,
      D = DIMS[clamp(Math.round(g.v), 0, 2)];
    if (g.st == null) return L(`${dimText(g)}：在两座底座之间。`, `${dimText(g)}: between two pedestals.`);
    if (D.d === 2) return L('底座上的幽灵砖有 14 条 S 弧。其代换为 7 + 1 = 8 个超砖单元，det M = 1。', 'The Spectre on the pedestal has 14 S-arcs. Its substitution has 7 + 1 = 8 metatiles and det M = 1.');
    return L(`d = ${D.d}：椅子 ${D.chair} 个方块、${D.panels} 个面板，${D.chair} + 1 = ${D.chair + 1} 把拼成两倍大的椅子（已逐格核对）。`, `d = ${D.d}: the chair has ${D.chair} cubes and ${D.panels} panels, and ${D.chair} + 1 = ${D.chair + 1} chairs make one twice the size (checked cell by cell).`);
  }
  const HANDLE_ITEM = () => (TRV.still ? ['ik', L('墨色圆环 · 当前', 'ink ring · current')] : ['am', L('琥珀手柄 · 当前', 'amber handle · current')]);
  function legendItems(m) {
    switch (state.scene) {
      case 'stripes':
        return [['cy', L('Tile(1, 1) · 一种手性', 'Tile(1, 1) · one hand')], ['mg', L('镜像砖', 'mirror tile')], ['vi', L('转过 30° 的同手性砖', 'same hand turned by 30°')], ['ik', L('平直参考滑移轴 g', 'flat-reference glide axis g')], HANDLE_ITEM()];
      case 'mystic':
        return [['cy', L('幽灵 S', 'Spectre S')], ['vi', L('神秘 M（两块）', 'Mystic M (two tiles)')], ['mg', L('奇数层轮廓', 'odd-level outline')], HANDLE_ITEM()];
      case 'chair': {
        const count = cyanOuterChairs(m.chair);
        const items = [
          ['cy', L(`外椅 · ${count}`, `outer chairs · ${count}`)],
          ['vi', L('中心椅 · 1', 'central chair · 1')]
        ];
        if (m.chair.mode === 'mirror') items.push(['mg', L('镜像椅 · 1', 'mirror chair · 1')]);
        return [...items, ['ik', L('手性旗', 'hand flags')], HANDLE_ITEM()];
      }
      case 'solenoid': {
        const twisted = m.solenoid.fold === 'twisted';
        return [
          ['cy', twisted ? L('阳半 · ℳ₊ 偶数层', 'yang half · ℳ₊ even shells') : L('阳半', 'yang half')],
          ['mg', twisted ? L('阴半 · ℳ₋ 奇数层', 'yin half · ℳ₋ odd shells') : L('阴半', 'yin half')],
          ['vi', twisted ? L('喉环与提升螺线', 'throat ring and lift helix') : L('同高方格标记 · 喉环与提升螺线', 'grid marks · throat ring and lift helix')],
          ['ik', L('行者 · 法向 n · 辅助线', 'walker · normal n · guide line')],
          HANDLE_ITEM()
        ];
      }
      default:
        return [['cy', L('当前维数的砖', 'tile of the current d')], ['vi', L('d = 4 的 w = 1 层与 w 连线', 'slice w = 1 of d = 4 and the w link')], ['ik', L('其他维数 · 缺口 · 当前底座', 'other d · notches · current pedestal')]];
    }
  }
  function noteOf(m, scene = state.scene) {
    const two = (zh, en) => [zh, en];
    switch (scene) {
      case 'stripes': {
        const g = m.stripes;
        return {
          long: g.sig === 0 ? two(`σ = 0：青色的 Tile(1, 1) 与品红的镜像砖交替成周期条带；墨色的滑移轴上，g 走一步就把青砖换成品红砖。`, `σ = 0: the cyan Tile(1, 1) and its magenta mirror alternate in periodic stripes; one step of g along the ink glide axis turns a cyan tile into a magenta one.`) : two(`${sigText(g)}：指定接缝的理想 S/Z 剖面错开，同手性剖面相合。图中品红镜像砖被抬起，右侧青、紫砖留有绘图间距。滑移轴与箭头取自平直参考（σ = 0）。`, `${sigText(g)}: the ideal S/Z profiles differ at the selected mirror seam. Same-hand profiles match. The drawing lifts the magenta mirror tiles and spaces the cyan and violet tiles on the right. The glide axis and arrow refer to the flat case (σ = 0).`),
          fig: g.sig === 0 ? two('σ = 0：青砖与品红镜像砖拼成周期条带。', 'σ = 0: cyan tiles and magenta mirrors lock into periodic stripes.') : two(`${sigText(g)}：左侧品红镜像砖抬起，右侧展示同手性对照。滑移轴与箭头取自 σ = 0。`, `${sigText(g)}: the magenta mirror tiles lift on the left, with a same-hand comparison on the right. The glide axis and arrow refer to σ = 0.`)
        };
      }
      case 'mystic': {
        const g = m.mystic,
          k = g.k,
          next = mysticPatchLevel(g),
          [S, M] = cnt(next),
          spectres = S === '1' ? 'Spectre' : 'Spectres',
          pairs = M === '1' ? 'Mystic pair' : 'Mystic pairs',
          col = k % 2 ? two('品红', 'magenta') : two('青色', 'cyan'),
          sign = k % 2 ? '−1' : '+1';
        if (g.f > 0) {
          return {
            long: two(`${levelText(g)}。${col[0]}轮廓标出已完成的第 ${k} 层理想边界（相对于根标架 ${sign}）。正在组装第 ${next} 层，共 ${S} 块幽灵与 ${M} 对神秘砖。`, `${levelText(g)}. The ${col[1]} outline marks the ideal boundary of completed level ${k} (root-relative sign ${sign}). Level ${next} is assembling with ${S} ${spectres} and ${M} ${pairs}.`),
            fig: two(`第 ${k} 层${col[0]}轮廓（${sign}）。第 ${next} 层组装中，共 ${S} 块幽灵、${M} 对神秘砖。`, `Level ${k} has a ${col[1]} outline (${sign}). Level ${next} is assembling with ${S} ${spectres} and ${M} ${pairs}.`)
          };
        }
        return {
          long: two(`L = ${k}：${S} 块青色幽灵与 ${M} 对紫色神秘砖。${col[0]}轮廓标示本层理想边界及相对于根标架的定向符号 ${sign}。`, `L = ${k}: ${S} cyan ${spectres} and ${M} violet ${pairs}. The ${col[1]} outline marks the ideal boundary and this level’s orientation sign relative to the root frame, ${sign}.`),
          fig: two(`L = ${k}：${S} 块幽灵加 ${M} 对神秘砖，${col[0]}轮廓（${sign}）。`, `L = ${k}: ${S} ${spectres} and ${M} ${pairs}, ${col[1]} outline (${sign}).`)
        };
      }
      case 'chair': {
        const g = m.chair;
        const prefix = lamText(g);
        const seated = chairSeated(g);
        const caption = two(`${prefix} · ${seated}/8 就位。`, `${prefix} · ${seated}/8 seated.`);
        if (seated === 0) return { long: caption, fig: caption };
        if (g.mode === 'mirror') {
          const mirror = two('六把外椅和中心椅已就位，品红镜像椅仍在座位外。', 'Six outer chairs and the central chair are seated. The magenta mirror chair remains off its seat.');
          return { long: mirror, fig: mirror };
        }
        return {
          long: two('八把椅子已就位。紫色中心椅的七个方块填满外椅朝内的缺口。', 'All eight chairs are seated. The seven cubes of the violet central chair fill the inward notches of the outer chairs.'),
          fig: caption
        };
      }
      case 'solenoid': {
        const g = m.solenoid,
          sum = g.shown.reduce((x, y) => x + y, 0),
          markWord = sum === 1 ? 'mark' : 'marks';
        const normal = g.st === 2 ? two('与出发时相反', 'reversed')
          : g.st === 4 ? two('复原', 'restored')
          : g.st === 0 ? two('为初始法向', 'at its initial value')
          : two('在转', 'turning');
        const layout = g.fold === 'untwisted'
          ? two(`${sum} 个紫色标记排在同高方格中。`, `The grid at one height has ${sum} violet ${markWord}.`)
          : sum === 1
            ? two('画布上只有一个青色标记。', 'The canvas shows one cyan mark.')
            : two(`画布上的螺壳共 ${sum} 个标记，偶数层为青色、奇数层为品红，各层高度不同。`, `The spiral shells have ${sum} marks at distinct heights, with cyan even shells and magenta odd shells.`);
        return {
          long: two(`${phaseText(g)}。墨色行者在紫色喉环上，墨色法向${normal[0]}。${layout[0]}`, `${phaseText(g)}. The ink walker is on the violet throat ring with its ink normal ${normal[1]}. ${layout[1]}`),
          fig: two(`${phaseText(g)}，${sum} 个标记，法向${normal[0]}。`, `${phaseText(g)} · ${sum} ${markWord} · normal ${normal[1]}.`)
        };
      }
      default: {
        const g = m.audit,
          D = DIMS[clamp(Math.round(g.v), 0, 2)],
          equations = D.d === 2 ? [spectreEquation(ZH), spectreEquation(EN)] : [chairEquation(D), chairEquation(D)];
        return {
          long: two(`${dimText(g)}：当前底座着色；小图比较二维幽灵砖的 8 个子超砖单元、三维椅的 8 把子椅和四维超椅的 16 把子椅。`, `${dimText(g)}: the current pedestal in colour; the plot compares 8 Spectre metatiles in 2D, 8 child chairs in 3D, and 16 child chairs in 4D.`),
          fig: two(`${dimText(g)} · ${equations[0]}。`, `${dimText(g)} · ${equations[1]}.`)
        };
      }
    }
  }

  /* ---------- labels ---------- */
  const kept = (html) => String(html).replace(/(?:&lt;|[=≈≥≤]) [−+]?\d[\d./]*/g, '<span class="nb">$&</span>');
  function tags(m) {
    const s = state.scene,
      lens = state.lens,
      tiny = small();
    const N = (key, p, html, cls) => sc.tag(key, p, kept(html), 'raw backed ' + cls, { occlude: false });
    if (s === 'stripes') {
      const g = m.stripes;
      N('left', [LEFT_C[0], LEFT_C[1] + LEFT_BOX[3] * ST_S + 0.05, ST_H], g.sig === 0 ? (lens ? L('克莱因条带 𝒦²', 'Klein stripes 𝒦²') : L('镜像允许 · pg', 'mirrors allowed · pg')) : (lens ? L('平直参考 · 𝒦²', 'flat reference · 𝒦²') : L('平直参考 · pg', 'flat reference · pg')), 'c-ik');
      N('right', [RIGHT_C[0], RIGHT_C[1] + (CL_BOX[3] + 0.6) * ST_S + 0.05, ST_H], lens ? L('幽灵 · 一种手性', 'Spectres · one hand') : L('只用一种手性', 'one hand only'), 'c-cy');
      if (g.sig > 0.05) N('eject', offOut(stripeMap(EJECT_TILE, g.sig)(TC[0], TC[1], ST_H), [LEFT_C[0], LEFT_C[1], 0], 34), L('镜像 · Z 弧', 'mirror · Z-arcs'), 'c-mg');
      if (!tiny) N('glide', [LEFT_C[0] - 4.9 * ST_S, LEFT_C[1] + PG.axisY * ST_S - 0.16, ST_H], g.sig === 0 ? 'g · g² ∈ Λ' : 'σ = 0 · g · g² ∈ Λ', 'c-ik');
    }
    if (s === 'mystic') {
      const g = m.mystic,
        k = g.k,
        lp = outline3(k);
      const far = lp.reduce((b, p) => (p[1] < b[1] ? p : b), lp[0]);
      N('outline', offOut(far, [0, 0, 0], 22), L(`相对根标架 · ${k % 2 ? '−1' : '+1'}`, `Relative to root frame · ${k % 2 ? '−1' : '+1'}`), k % 2 ? 'c-mg' : 'c-cy');
      const myst = PATCH[k].filter((t) => t.kind === 'M' && t.kid === (k ? 7 : undefined));
      if (k && myst.length && !tiny) N('core', offOut([myst[0].cen[0] * MY_S, myst[0].cen[1] * MY_S, MY_H * MY_S], [0, 0, 0], 26), lens ? L('神秘核', 'Mystic core') : 'M', 'c-vi');
    }
    if (s === 'chair') {
      const g = m.chair,
        cpiece = SUP3.pieces.find((p) => p.kind === 'centre');
      N('centre', offOut(toWorld([2, 2, 3], chairOffset(cpiece, g.lam)), [0, 0, 0], 20), lens ? L('中心 Chair44', 'central Chair44') : L('中心椅 · 1', 'central · 1'), 'c-vi');
      const count = cyanOuterChairs(g);
      N('outer', offOut(toWorld([4, 0, 2], chairOffset(SUP3.pieces[1], g.lam)), [0, 0, 0], 18), lens ? L(`${count} 把外椅`, `${count} outer chairs`) : L(`外椅 · ${count}`, `outer · ${count}`), 'c-cy');
      if (g.mode === 'mirror') {
        const mp = SUP3.pieces.find(isMirror);
        N('mirror', offOut(toWorld([0, 4, 4], chairOffset(mp, g.lam)), [0, 0, 0], 20), L('镜像椅', 'mirror chair'), 'c-mg');
      }
    }
    if (s === 'solenoid') {
      const g = m.solenoid;
      N('klein', offOut(fig8(PI * 0.62, PI), [0, 0, Z8], 24), lens ? L('克莱因瓶参数化', 'Klein-bottle parametrization') : '𝒦 · χ = 0', 'c-mg');
      N('n', add(fig8(g.v * PI, 0), scale(fig8Normal(g.v * PI, 0), 0.62)), g.st === 2 ? 'n = −n₀' : g.st === 4 || g.st === 0 ? 'n = n₀' : 'n', 'c-ik');
      if (!tiny) {
        const twisted = g.fold === 'twisted';
        const marks = twisted ? g.shown.filter(Boolean).join(' + ') : L('同高方格', 'grid at one height');
        N('canvas', [PLATE_R * 0.72, -PLATE_R, PLATE_Z], marks, twisted ? 'c-ik' : 'c-vi');
      }
    }
    if (s === 'audit') {
      const labels = DIMS.map((D) => `d = ${D.d} · ${D.d === 2 ? spectreEquation(L) : chairSubstitution(D)}`);
      AU_X.forEach((x, i) => N('au' + i, [x, 1.3, 0.05], labels[i], abs(m.audit.v - i) < 0.5 ? 'c-cy' : 'c-ik'));
    }
  }
  const ACTS = { stripes: ['下一个 σ ▸', 'Next σ ▸'], mystic: ['下一层 ▸', 'Next level ▸'], chair: ['下一个 λ ▸', 'Next λ ▸'], solenoid: ['下一个半圈 ▸', 'Next half lap ▸'], audit: ['下一维 ▸', 'Next d ▸'] };
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems(m)
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const b = $('stageAct'),
      html = L(...ACTS[state.scene]);
    b.hidden = TRV.still;
    if (b.innerHTML !== html) b.innerHTML = html;
  }
  const HALO_R = 11;
  function fitLabels(q) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('legend'), $('stageAct'), handle].filter((el) => !el.hidden && el.getClientRects().length).map((el) => el.getBoundingClientRect());
    if (TRV.still && q) {
      const cv = opts.canvas.getBoundingClientRect(),
        r = HALO_R * 1.28 * sc.lw;
      occupied.push({ left: cv.left + q[0] - r, right: cv.left + q[0] + r, top: cv.top + q[1] - r, bottom: cv.top + q[1] + r });
    }
    const list = [...stage.querySelectorAll('.tags .tag:not([hidden])')];
    for (const tag of list) tag.style.translate = '';
    const boxes = list.map((tag) => tag.getBoundingClientRect());
    const free = (bx, dx, dy) => {
      const left = bx.left + dx,
        right = bx.right + dx,
        top = bx.top + dy,
        bottom = bx.bottom + dy;
      if (left < bounds.left + 4 || right > bounds.right - 4 || top < bounds.top + 4 || bottom > bounds.bottom - 4) return null;
      if (occupied.some((r) => left < r.right + 3 && right > r.left - 3 && top < r.bottom + 3 && bottom > r.top - 3)) return null;
      return { left, right, top, bottom };
    };
    const place = (i, dx, dy, at) => {
      list[i].style.translate = dx + 'px ' + dy + 'px';
      occupied.push(at);
    };
    const STEP_X = 20,
      cols = 2 * Math.ceil(bounds.width / STEP_X);
    for (const [i, bx] of boxes.entries()) {
      const dx = clamp(0, bounds.left + 5 - bx.left, bounds.right - 5 - bx.right);
      const here = free(bx, dx, 0);
      if (here) {
        place(i, dx, 0, here);
        continue;
      }
      const row = bx.height + 4,
        rows = 2 * Math.ceil(bounds.height / row);
      let best = null;
      for (let k = 0; k <= cols; k++) {
        const sx = Math.ceil(k / 2) * STEP_X * (k % 2 ? -1 : 1),
          extra = sx === 0 ? 0 : 0.5;
        if (best && abs(dx + sx) + extra >= best.cost) continue;
        for (let j = 0; j <= rows; j++) {
          const dy = Math.ceil(j / 2) * row * (j % 2 ? 1 : -1),
            cost = hypot(dx + sx, dy) + extra;
          if (best && cost >= best.cost) break;
          const at = free(bx, dx + sx, dy);
          if (at) {
            best = { cost, dx: dx + sx, dy, at };
            break;
          }
        }
      }
      if (best) place(i, best.dx, best.dy, best.at);
      else list[i].hidden = true;
    }
  }

  /* ---------- the frame: fit what the card draws between the title and the legend ---------- */
  const around = (pts) =>
    pts.reduce(
      (b, p) => {
        const x = dot(p, cam.R),
          y = dot(p, cam.U);
        return [Math.min(b[0], x), Math.max(b[1], x), Math.min(b[2], y), Math.max(b[3], y)];
      },
      [Infinity, -Infinity, Infinity, -Infinity]
    );
  const grow = ([x0, x1, y0, y1], d) => [x0 - d, x1 + d, y0 - d, y1 + d];
  const lerpBox = (a, b, u) => a.map((x, i) => lerp(x, b[i], u));
  const STRIPE_HULL = (() => {
    const pts = [];
    for (const [cx, cy, bx] of [[LEFT_C[0], LEFT_C[1], LEFT_BOX], [RIGHT_C[0], RIGHT_C[1], [CL_BOX[0] - 0.6, CL_BOX[1] + 0.6, CL_BOX[2] - 0.6, CL_BOX[3] + 0.6]]])
      for (const x of [bx[0], bx[1]]) for (const y of [bx[2], bx[3]]) for (const z of [-0.07, ST_H]) pts.push([cx + x * ST_S, cy + y * ST_S, z]);
    pts.push([LEFT_C[0], LEFT_C[1], EJECT + 0.4]);
    return pts;
  })();
  const LEVEL_HULL = OUTLINE.map((o) => o.loop.flatMap((p) => [[p[0] * MY_S, p[1] * MY_S, 0], [p[0] * MY_S, p[1] * MY_S, MY_H * MY_S]]));
  const CHAIR_HULL = (() => {
    const pts = [];
    for (const x of [-1.6, 1.6]) for (const y of [-1.6, 1.6]) pts.push([x, y, -1.16]);
    for (const p of SUP3.pieces) {
      const o = p.kind === 'centre' ? [0, 0, 1.25] : scale(unit(p.o.map((x) => 2 * x - 1)), 0.95 + 0.42);
      for (const c of p.cubes) for (const b of corners(3)) pts.push(toWorld(add(c, b), o));
    }
    return pts;
  })();
  const SOL_HULL = (() => {
    const pts = [];
    for (let i = 0; i < 24; i++) for (let j = 0; j < 12; j++) pts.push(fig8((TAU * i) / 24, (TAU * j) / 12));
    for (const x of [-PLATE_R, PLATE_R]) for (const y of [-PLATE_R, PLATE_R]) pts.push([x, y, PLATE_Z - 0.08]);
    return pts;
  })();
  const AUDIT_HULL = AU_X.flatMap((x) => [[x - 1.05, -1.4, -0.12], [x + 1.05, 1.4, -0.12], [x - 1.05, 1.4, 1.1], [x + 1.05, -1.4, 1.1]]);
  const SIDE = {
    stripes: () => grow(around(STRIPE_HULL), 0.05),
    mystic: () => {
      const g = calc().mystic,
        b0 = around(LEVEL_HULL[g.k]),
        b1 = around(LEVEL_HULL[Math.min(LMAX, g.k + 1)]);
      return grow(g.f ? lerpBox(b0, b1, smooth(g.f)) : b0, 0.04);
    },
    chair: () => grow(around(CHAIR_HULL), 0.05),
    solenoid: () => grow(around(SOL_HULL), 0.05),
    audit: () => grow(around(AUDIT_HULL), 0.05)
  };
  const title = { key: '', top: 0 };
  let dragging = null;
  function fit(w) {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H || dragging != null) return;
    const bx = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend');
    const key = [state.scene, state.lens, state.chairMode, state.fold, document.documentElement.dataset.lang, W, H, TRV.still].join();
    if (key !== title.key || TRV.still) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - bx.top + 8);
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, bx.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    const boxes = SCENES.filter((k) => w[k] > 0).map((k) => [w[k], SIDE[k]()]),
      total = boxes.reduce((s, [k]) => s + k, 0) || 1,
      [x0, x1, y0, y1] = range(4).map((i) => boxes.reduce((s, [k, b]) => s + (k / total) * b[i], 0));
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /** The world point of the handle for a rail value v of the present scene. */
  function handleWorld(v) {
    switch (state.scene) {
      case 'stripes':
        return stripeMap(EJECT_TILE, v / 4)(TC[0], TC[1], ST_H + 0.01);
      case 'mystic': {
        const { k, f } = split(v, LMAX),
          a = ANCHOR[k],
          b = ANCHOR[Math.min(LMAX, k + 1)],
          e = smooth(f);
        return [lerp(a[0], b[0], e) * MY_S, lerp(a[1], b[1], e) * MY_S, MY_H * MY_S];
      }
      case 'chair': {
        const cp = SUP3.pieces.find((p) => p.kind === 'centre');
        return toWorld([2, 2, 3], chairOffset(cp, v / 4));
      }
      case 'solenoid':
        return helixAt(v);
      default:
        return [lerp(AU_X[0], AU_X[2], v / 2), 0, 1.05];
    }
  }
  function drawStage(m) {
    const w = layers();
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(w);
    sc.begin();
    drawStripes(m, w.stripes);
    drawMystic(m, w.mystic);
    drawChair(m, w.chair);
    drawSolenoid(m, w.solenoid);
    drawAudit(m, w.audit);
    const here = handleWorld(state.at[state.scene]);
    if (TRV.still) sc.ring(add(here, scale(cam.D, 0.16)), { color: P.ink, r: HALO_R, normal: cam.D, key: 'halo' });
    tags(m);
    sc.end();
    const q = sc.p(here);
    handle.hidden = TRV.still;
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels(q);
  }

  /* ---------- the strip ---------- */
  const LEGEND_PX = 10.5,
    ROW = 14;
  function legendRows(cv, items, width) {
    const ctx = cv.getContext('2d');
    ctx.font = `${LEGEND_PX}px ${TRV.fonts.body}`;
    const rows = [];
    let row = [],
      x = 0;
    for (const [color, label, kind] of items) {
      const w = 19 + ctx.measureText(label).width;
      if (row.length && x + w > width) {
        rows.push(row);
        row = [];
        x = 0;
      }
      row.push([color, label, kind, x]);
      x += w + 16;
    }
    rows.push(row);
    return rows;
  }
  function headroom(cv, pad, rows, lo, hi) {
    const ih = Math.max(1, cv.clientHeight - pad[2] - pad[3]),
      need = 9 + ROW * (rows - 1) + 22,
      share = clamp(need / ih, 0.3, 0.75);
    return lo + (hi - lo) / (1 - share);
  }
  function drawLegend(g, rows) {
    const ctx = g.ctx;
    ctx.save();
    ctx.font = `${LEGEND_PX}px ${TRV.fonts.body}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    rows.forEach((row, k) => {
      const y = g.pt + 9 + ROW * k;
      for (const [color, label, kind, dx] of row) {
        const x = g.pl + 10 + dx;
        ctx.strokeStyle = ctx.fillStyle = color;
        ctx.lineWidth = 2;
        ctx.setLineDash(kind === 'dash' ? [4, 3] : []);
        ctx.beginPath();
        if (kind === 'dot') {
          ctx.arc(x + 7, y, 3.5, 0, TAU);
          ctx.fill();
        } else if (kind === 'ring') {
          ctx.arc(x + 7, y, 3.5, 0, TAU);
          ctx.stroke();
        } else {
          ctx.moveTo(x, y);
          ctx.lineTo(x + 14, y);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.fillStyle = P.ink;
        ctx.fillText(label, x + 19, y);
      }
    });
    ctx.restore();
  }
  const PAD = [46, 14, 10, 22];
  function strip(cv, items, x, lo, hi, axesOpt, draw) {
    const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12);
    const g = kit.plot(cv, { x, y: [lo, headroom(cv, PAD, rows.length, lo, hi)], pad: PAD });
    g.axes(axesOpt);
    draw(g);
    drawLegend(g, rows);
  }
  const nowMark = (g, x, y) => {
    g.vline(x, P.sigma, { width: 1.2, dash: [3, 3] });
    g.dot(x, y, P.sigma, 5, { ring: true, width: 2 });
  };
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot'),
      s = state.scene;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const narrow = cv.clientWidth < 300;
    const NOW = [P.sigma, L('当前', 'current'), 'ring'];
    if (s === 'stripes') {
      const g0 = m.stripes;
      $('plotTitle').innerHTML = L('理想弦剖面的错开面积：镜像 σπ/8，同手性为 0', 'Area between ideal chord profiles: σπ/8 at the mirror seam and 0 at the same-hand seam');
      $('plotMeta').innerHTML = kept(`${sigText(g0)} · σπ/8 ${approx(mismatch(g0.sig), 3)}`);
      strip(cv, [[P.magenta, L('镜像接触', 'mirror contact')], [P.cyan, L('同手性接触', 'contact of one hand')], NOW], [0, 1], 0, 0.42, { xTicks: [[0, '0'], [0.25, '1/4'], [0.5, '1/2'], [0.75, '3/4'], [1, '1']], yTicks: [[0, '0'], [PI / 8, 'π/8']] }, (g) => {
        g.line([[0, 0], [1, PI / 8]], P.magenta, { width: 2.2 });
        g.line([[0, 0], [1, 0]], P.cyan, { width: 2.2 });
        nowMark(g, g0.sig, mismatch(g0.sig));
      });
    } else if (s === 'mystic') {
      const g0 = m.mystic;
      $('plotTitle').innerHTML = L('S_L / M_L 从上方递减趋近 3 + √15，而 (S − 3M)² − 15M² 始终是 1', 'S_L / M_L decreases to 3 + √15 from above while (S − 3M)² − 15M² stays 1');
      $('plotMeta').innerHTML = kept(g0.v === 0
        ? L('L = 0 时 M = 0，比值未定义', 'At L = 0, M = 0 and the ratio is undefined')
        : `${levelText(g0)} · 3 + √15 ≈ ${fix(LIMIT, 4)}`);
      const pts = COUNTS.slice(1).map(([a, b], i) => [i + 1, Number(a) / Number(b)]);
      strip(cv, [[P.cyan, 'S_L / M_L', 'dot'], [P.ink, '3 + √15', 'dash'], NOW], [0.6, 4.4], 6.75, 7.05, { xTicks: [[1, 'L = 1'], [2, '2'], [3, '3'], [4, '4']], yTicks: [[6.8, '6.8'], [7, '7']] }, (g) => {
        g.hline(LIMIT, P.ink, { dash: [4, 3], width: 1.3 });
        g.line(pts, P.cyan, { width: 1.6 });
        pts.forEach((p) => g.dot(p[0], p[1], P.cyan, 3.6));
        if (Number.isInteger(g0.v) && g0.v >= 1) nowMark(g, g0.v, pts[g0.v - 1][1]);
      });
    } else if (s === 'chair') {
      const g0 = m.chair;
      const volume = SUP3.cubes;
      const separated = SUP3.panels.reduce((x, y) => x + y, 0);
      $('plotTitle').innerHTML = L('同手性参考组装的 192 → 96 个面板，镜像终点为 114', 'The homochiral reference assembly has 192 → 96 panels; the mirror endpoint has 114');
      $('plotMeta').innerHTML = kept(`${lamText(g0)} · ${L('参考面板数', 'reference panels')} ${separated} → ${SUP3.outside} · ${L('镜像终点', 'mirror endpoint')} ${MIRROR_OUTSIDE}`);
      strip(cv, [[P.violet, L(`子椅总体积 ${volume}`, `total child volume ${volume}`)], [P.cyan, L('同手性参考', 'homochiral reference'), 'dot'], [P.magenta, L('镜像终点', 'mirror endpoint'), 'dot'], NOW], [0, 1], 0, 205, { xTicks: [[0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[0, '0'], [volume, String(volume)], [SUP3.outside, String(SUP3.outside)], [MIRROR_OUTSIDE, String(MIRROR_OUTSIDE)], [separated, String(separated)]] }, (g) => {
        g.hline(volume, P.violet, { width: 2 });
        g.dot(0, separated, P.cyan, 4);
        g.dot(1, SUP3.outside, P.cyan, 4);
        g.dot(1, MIRROR_OUTSIDE, P.magenta, 4);
        nowMark(g, g0.lam, g0.lam === 1 ? (g0.mode === 'mirror' ? MIRROR_OUTSIDE : SUP3.outside) : volume);
      });
    } else if (s === 'solenoid') {
      const g0 = m.solenoid;
      $('plotTitle').innerHTML = L('沿喉环走两圈：法向 n · n₀ 在 360° 是 −1，在 0° 和 720° 是 +1', 'Two laps along the throat ring: the normal reads n · n₀ = −1 at 360° and +1 at 0° and 720°');
      $('plotMeta').innerHTML = kept(`${phaseText(g0)} · n · n₀ ${approx(g0.ndot, 3)}`);
      strip(cv, [[P.cyan, 'n · n₀'], [P.ink, L('回到起点', 'back at the start'), 'dot'], NOW], [0, 720], -1.15, 1.15, { xTicks: [[0, '0°'], [360, '360°'], [720, '720°']].concat(narrow ? [] : [[180, '180°'], [540, '540°']]), yTicks: [[-1, '−1'], [0, '0'], [1, '1']] }, (g) => {
        g.hline(0, P.dim, { dash: [2, 3] });
        g.line(sample(240, (t) => [720 * t, dot(fig8Normal(4 * PI * t, 0), N0)]), P.cyan, { width: 2 });
        RETURN.forEach((r) => g.dot(360 * r.laps, r.dot, P.ink, 4));
        nowMark(g, g0.phase, g0.ndot);
      });
    } else {
      const g0 = m.audit;
      $('plotTitle').innerHTML = L('Spectre、三维椅与四维超椅的代换及边界计数（对数坐标）', 'Substitution and boundary counts for the Spectre, 3D chair and 4D hyperchair (log scale)');
      $('plotMeta').innerHTML = kept(dimText(g0));
      const pieces = [spectreMetatiles, DIMS[1].sup.pieces.length, DIMS[2].sup.pieces.length],
        cells = [NE, DIMS[1].panels, DIMS[2].panels];
      strip(cv, [[P.cyan, L('子超砖或子椅', 'metatiles or child chairs'), 'dot'], [P.violet, L('边界单元', 'boundary cells'), 'dot'], NOW], [1.5, 4.5], 2, 6.6, { xTicks: [[2, 'd = 2'], [3, '3'], [4, '4']], yTicks: [[3, '8'], [4, '16'], [5, '32'], [6, '64']] }, (g) => {
        [2, 3, 4].forEach((d, i) => {
          g.line([[d - 0.12, 2], [d - 0.12, Math.log2(pieces[i])]], P.cyan, { width: 6 });
          g.line([[d + 0.12, 2], [d + 0.12, Math.log2(cells[i])]], P.violet, { width: 6 });
        });
        nowMark(g, 2 + g0.v, Math.log2(pieces[clamp(Math.round(g0.v), 0, 2)]));
      });
    }
  }

  /* ---------- readouts ---------- */
  function readNote() {
    switch (state.scene) {
      case 'stripes':
        return L(`Tile(1, 1) 的 14 条单位边首尾相接，和为 0（闭链上的边差之和为零）；面积 ${areaText()}。在平直参考（σ = 0）中，脚本把青砖与镜像砖沿 ${GLUE.l} 条边粘起来，边界字满足 Beauregard–Nivat 分解，得到平移格 Λ（胞面积 ${fix(PG.det, 4)} = 2 × 面积）；g 保持 Λ、g² ∈ Λ，群里没有纯反射，所以平面模这个群是闭的克莱因瓶。`, `The 14 unit edges of Tile(1, 1) close up with sum 0 (edge differences along a closed chain add up to 0); its area is ${areaText()}. In the flat reference (σ = 0), the script glues the cyan tile and its mirror along ${GLUE.l} edges; the boundary word has a Beauregard–Nivat factorization, which gives the translation lattice Λ (cell area ${fix(PG.det, 4)} = 2 × the area); g keeps Λ, g² ∈ Λ and the group holds no reflection, so the plane modulo the group is a closed Klein bottle.`);
      case 'mystic':
        return L(`由代换脚本数出：L = 1、2、3 层分别有 ${LEVEL_COUNT.slice(1).map((c) => `${c.S} + ${c.M}`).join('、')} 块幽灵与神秘；每个直接子变换的行列式均为 −1，故累计定向相对于根标架逐级翻转。世界放置保留底层砖的同一手性。det(Mᴸ) = 1，M² − 8M + I = 0，3 + √15 的连分数从 6 开始，随后无限重复 (1, 6)。相邻渐近分数的行列式交替为 ±1。`, `Counted from the substitution script: levels L = 1, 2 and 3 have ${LEVEL_COUNT.slice(1).map((c) => `${c.S} + ${c.M}`).join(', ')} Spectres and Mystics; each immediate child map has determinant −1. The accumulated orientation relative to the root frame alternates by level. World placement keeps all displayed base tiles of the same hand. det(Mᴸ) = 1, M² − 8M + I = 0, and the continued fraction of 3 + √15 starts with 6 and repeats (1, 6) indefinitely. The determinants of successive convergents alternate between ±1.`);
      case 'chair':
        return L(`d = 3：椅子 ${DIMS[1].chair} 个方块、${DIMS[1].panels} 个面板（24 − 3 + 3）；${SUP3.pieces.length} 把椅子的 ${SUP3.pieces.length * DIMS[1].chair} 个方块恰好覆盖 [0, 4]³ \\ (2, 4]³ 的 ${SUP3.cubes} 格：${SUP3.exact ? '每格一次' : '有重叠或空缺'}。逐格覆盖指同手性参考终态。旗是显示手性的绘图标记；本章转述的 2388 → 44 个接触与 1/2187 的同手性解，页面不重算。`, `d = 3: the chair has ${DIMS[1].chair} cubes and ${DIMS[1].panels} panels (24 − 3 + 3); the ${SUP3.pieces.length * DIMS[1].chair} cubes of ${SUP3.pieces.length} chairs cover the ${SUP3.cubes} cells of [0, 4]³ \\ (2, 4]³ ${SUP3.exact ? 'once each' : 'with overlaps or gaps'}. This cover describes the homochiral reference endpoint. The flags mark handedness in the drawing; the 2388 → 44 contacts and the 1/2187 homochiral solution reported in the chapter are not recomputed here.`);
      case 'solenoid':
        return L(`克莱因瓶的八字形参数化满足 F(u + 2π, v) = F(u, −v)：沿正则喉环走一圈，法向 n · n₀ = ${fix(RETURN[0].dot, 6)}，两圈 ${fix(RETURN[1].dot, 6)}。地面螺壳的记号数 1、8、63、496 是 S_L + M_L；螺壳的排法（沃格尔螺线、奇数层反转、相邻层绘图高度差 0.045）是画法。`, `The figure-eight Klein-bottle parametrization has F(u + 2π, v) = F(u, −v): one lap of the regular throat loop gives n · n₀ = ${fix(RETURN[0].dot, 6)}, two laps ${fix(RETURN[1].dot, 6)}. The marks 1, 8, 63 and 496 of the shells are S_L + M_L; their layout (a Vogel spiral, odd shells reversed, the drawing height step 0.045) is a drawing.`);
      default:
        return L(`逐格核对：d = 2、3、4 的椅子分别有 ${DIMS.map((D) => D.chair).join('、')} 个方块、${DIMS.map((D) => D.panels).join('、')} 个边界单元，${DIMS.map((D) => D.sup.pieces.length).join('、')} 把拼成两倍大的椅子，覆盖${DIMS.every((D) => D.sup.exact) ? '都恰好每格一次' : '有误'}。文献中的粗粒化障碍限于所检验的四维对称锁标族。一般四维锁标仍属 OPEN。`, `Checked cell by cell: the chairs of d = 2, 3 and 4 have ${DIMS.map((D) => D.chair).join(', ')} cubes and ${DIMS.map((D) => D.panels).join(', ')} boundary cells, and ${DIMS.map((D) => D.sup.pieces.length).join(', ')} of them make a chair twice the size, ${DIMS.every((D) => D.sup.exact) ? 'each covering every cell once' : 'with an error'}. The literature’s coarse-graining obstruction applies to the tested four-dimensional symmetric lock-marking families. General four-dimensional lock marking remains OPEN.`);
    }
  }
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html)),
      s = state.scene,
      a = m.stripes,
      b = m.mystic,
      c = m.chair,
      d = m.solenoid,
      e = m.audit;
    const bk = mysticPatchLevel(b);
    const countedLevel = b.f > 0 ? L(`组装第 ${bk} 层`, `Assembling level ${bk}`) : levelText(b);
    const key = {
      stripes: `${sigText(a)} · ${L('理想镜像弧间面积', 'ideal mirror profile area')} ${a.sig === 0 ? '= 0' : approx(mismatch(a.sig), 3)}`,
      mystic: `(S, M) = (${cnt(bk).join(', ')})${b.f > 0 ? ` · ${countedLevel}` : ''}`,
      chair: `${lamText(c)} · ${seatText(c)}`,
      solenoid: `${phaseText(d)} · n · n₀ ${d.st === 2 ? '= −1' : d.st === 4 || d.st === 0 ? '= +1' : approx(d.ndot, 3)}`,
      audit: keyOf(m)
    }[s];
    put('roKey', key);
    put('roKeySub', ` · ${L(...SCENE_NAME[s][state.lens])}`);
    put('roTile', `${EXACT.even} + ${EXACT.odd} = ${NE} · ${areaText()} · κ([1:1]) = ${fstr(WAIST.kappa)} · ${sigText(a)}`);
    put('roInfl', `${countedLevel} · (${cnt(bk).join(', ')}) · ${Number(COUNTS[bk][0] + COUNTS[bk][1])} · ${mstr(PELL[bk])}`);
    put('roChair', `${lamText(c)} · 7 + 1 = 8 · 8 × 7 = 56 · ${DIMS[1].panels}`);
    put('roSol', `${phaseText(d)} · ${d.st === 2 ? '−1' : d.st === 4 || d.st === 0 ? '+1' : fix(d.ndot, 3)} · ${d.shown.filter((x) => x).join(' + ')}`);
    put('roAudit', `${dimText(e)} · ${DIMS.map(chairSubstitution).join(' · ')}`);
    put('roNote', readNote());
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[s][state.lens])}</strong>`);
    const pill = {
      stripes: ['σ', a.st != null ? fstr(Qf(a.st, 4)) : fix(a.sig, 2)],
      mystic: [b.f > 0 ? `L = ${bk} · (S, M)` : '(S, M)', `(${cnt(bk).join(', ')})`],
      chair: ['λ', c.st != null ? fstr(Qf(c.st, 4)) : fix(c.lam, 2)],
      solenoid: ['n · n₀', d.st === 2 ? '−1' : d.st === 4 || d.st === 0 ? '+1' : fix(d.ndot, 2)],
      audit: ['d', String(e.dim)]
    }[s];
    const moving = { stripes: a.st == null, mystic: b.st == null, chair: c.st == null, solenoid: d.st == null, audit: e.st == null }[s];
    put('keyPill', `${pill[0]} <strong>${(moving && s !== 'mystic' ? '≈ ' : '') + pill[1]}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      stripes: L('Tile(1, 1): 8 + 6 = 14 · κ([1:1]) = 1/2 · hσ(1 − t) = −hσ(t) · 最大法向错开 = σ/2', 'Tile(1, 1): 8 + 6 = 14 · κ([1:1]) = 1/2 · hσ(1 − t) = −hσ(t) · max normal separation = σ/2'),
      mystic: 'M = [[7, 6], [1, 1]] · Tr M = 8 · det M = 1 · μ<sub>±</sub> = 4 ± √15',
      chair: 'C₃ = [0, 2]³ \\ (1, 2]³ · 8 − 1 = 7 · 24 − 3 + 3 = 24',
      solenoid: 'F(u + 2π, v) = F(u, −v) · (S<sub>L</sub> + M<sub>L</sub>)<sub>L=0…3</sub> = (1, 8, 63, 496)',
      audit: L('无修饰椅 · 2<sup>d</sup> − 1 + 1 = 2<sup>d</sup> · d · 2<sup>d</sup> 个边界单元', 'Undecorated chairs · 2<sup>d</sup> − 1 + 1 = 2<sup>d</sup> · d · 2<sup>d</sup> boundary cells')
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    sigmaChips.set(a.st != null ? String(a.st) : null, true);
    levelChips.set(b.st != null ? String(b.st) : null, true);
    lamChips.set(c.st != null ? String(c.st) : null, true);
    modeChips.set(state.chairMode, true);
    phaseChips.set(d.st != null ? String(d.st) : null, true);
    foldChips.set(state.fold, true);
    dimChips.set(e.st != null ? String(e.st) : null, true);
  }
  let syncNotes = null;
  const paint = kit.painter(() => {
    readPalette();
    const m = calc();
    hud(m);
    if (syncNotes) syncNotes(m);
    TRV.hudFit();
    drawStage(m);
    readings(m);
    drawPlots(m);
  }, [stage, $('plot')]);
  new MutationObserver(() => paint()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tr-palette', 'data-theme', 'class', 'style'] });
  if (window.matchMedia) {
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    if (scheme.addEventListener) scheme.addEventListener('change', () => paint());
  }

  /* ---------- the rail ---------- */
  const playBtn = $('playBtn');
  let stopAt = null;
  function settled(v) {
    const back = Math.round(v);
    return abs(v - back) < TINY ? back : v;
  }
  function railLabel(scene, v) {
    const m = compute({ ...state, at: { ...state.at, [scene]: v } });
    switch (scene) {
      case 'stripes':
        return sigText(m.stripes);
      case 'mystic':
        return levelText(m.mystic);
      case 'chair':
        return lamText(m.chair);
      case 'solenoid':
        return phaseText(m.solenoid);
      default:
        return dimText(m.audit);
    }
  }
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.stripes.rate,
    step: 1,
    rangeStep: '0.01',
    max: RAILS.stripes.max,
    t: STILL.stripes,
    format: (t) => railLabel(state.scene, settled(t)),
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      state.at[state.scene] = settled(t);
      if (stopAt != null && c.playing && t >= stopAt - TINY) {
        const s = stopAt;
        stopAt = null;
        c.pause();
        c.set(s);
        return;
      }
      if (!c.playing) stopAt = null;
      paint();
    }
  };
  const clock = kit.clock(clockOpts);
  function setRail() {
    const max = RAILS[state.scene].max;
    clock.rate = RAILS[state.scene].rate;
    clock.step = 1;
    $('now').step = '0.01';
    const at = Math.min(state.at[state.scene], max);
    clock.setMax(max, true);
    clock.set(at, true);
    state.at[state.scene] = at;
  }
  const RAIL_KEYS = { ArrowRight: 1, ArrowUp: 1, PageUp: 1, ArrowLeft: -1, ArrowDown: -1, PageDown: -1, Home: 0, End: 0 };
  $('now').addEventListener('keydown', (ev) => {
    if (!(ev.key in RAIL_KEYS) || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    ev.preventDefault();
    stopBootPlay();
    clock.pause();
    if (ev.key === 'Home') clock.set(0);
    else if (ev.key === 'End') clock.set(clock.max);
    else clock.stepBy(RAIL_KEYS[ev.key]);
  });
  playBtn.addEventListener('click', () => {
    stopBootPlay();
    clock.toggle();
  });
  for (const id of ['rew', 'rewindBtn'])
    $(id).addEventListener('click', () => {
      stopBootPlay();
      clock.pause();
      clock.set(0);
    });

  /* a card that plays inside a book starts once the stage is half in view and pauses when it leaves; the first touch
     of the reader ends this for good */
  let bootIO = null;
  function bootAutoplay(target) {
    if (TRV.still || !window.IntersectionObserver) return;
    let started = false;
    bootIO = new IntersectionObserver(
      (entries) => {
        const inView = entries[entries.length - 1].intersectionRatio >= 0.5;
        if (inView && !started) {
          started = true;
          clock.set(0);
          stopAt = target;
          clock.play();
        } else if (!inView && clock.playing) {
          clock.pause();
          clock.set(Math.round(clock.t));
        }
      },
      { threshold: [0, 0.5, 1] }
    );
    bootIO.observe(stage);
  }
  function stopBootPlay() {
    if (bootIO) {
      bootIO.disconnect();
      bootIO = null;
    }
  }
  $('play').addEventListener('click', stopBootPlay, true);
  $('now').addEventListener('input', stopBootPlay, true);
  document.addEventListener(
    'keydown',
    (ev) => {
      if ([' ', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) stopBootPlay();
    },
    true
  );

  /* ---------- controls ---------- */
  let transition = null,
    booting = true;
  function startBlend(from, ms) {
    if (transition) transition.cancel();
    state.from = from;
    state.blend = 0;
    const token = {};
    transition = token;
    const end = () => {
      state.blend = 1;
      state.from = null;
    };
    token.cancel = () => {
      if (token.run) token.run.cancel();
      end();
    };
    token.run = kit.tween(
      ms,
      (x) => {
        state.blend = x;
        paint();
      },
      () => {
        if (transition === token) transition = null;
        end();
        paint();
      }
    );
  }
  function setScene(scene, ms) {
    const before = { ...layers() };
    clock.pause();
    const changed = scene !== state.scene;
    state.scene = scene;
    setRail();
    if (changed && ms > 0 && !TRV.still) startBlend(before, ms);
    else {
      if (transition) transition.cancel();
      transition = null;
      state.from = null;
      state.blend = 1;
    }
  }
  function leave() {
    stopBootPlay();
    stopAt = null;
    cards.mark(null);
    clock.pause();
    if (transition) {
      transition.cancel();
      transition = null;
    }
  }
  function aim(ms) {
    sc.view(camFor(state.scene, state.cam), TRV.still || booting ? 0 : ms);
  }
  function show(scene) {
    if (state.scene === scene) return;
    setScene(scene, 0);
    state.cam = 'panorama';
    camChips.set(state.cam, true);
    aim(0);
  }
  function steer(scene, change) {
    leave();
    show(scene);
    change();
    paint();
  }
  const stationIn = (scene, k) => clamp(Math.round(Number(k)) || 0, 0, RAILS[scene].max);
  const sigmaChips = kit.chips($('sigmaChips'), 'sigma', (v) => steer('stripes', () => clock.set(stationIn('stripes', v))));
  const levelChips = kit.chips($('levelChips'), 'level', (v) => steer('mystic', () => clock.set(stationIn('mystic', v))));
  const lamChips = kit.chips($('lamChips'), 'lam', (v) => steer('chair', () => clock.set(stationIn('chair', v))));
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => steer('chair', () => (state.chairMode = v === 'mirror' ? 'mirror' : 'homochiral')));
  const phaseChips = kit.chips($('phaseChips'), 'phase', (v) => steer('solenoid', () => clock.set(stationIn('solenoid', v))));
  const foldChips = kit.chips($('foldChips'), 'fold', (v) => steer('solenoid', () => (state.fold = v === 'untwisted' ? 'untwisted' : 'twisted')));
  const dimChips = kit.chips($('dimChips'), 'dim', (v) => steer('audit', () => clock.set(stationIn('audit', v))));
  function nextStep() {
    stopBootPlay();
    clock.pause();
    const k = Math.floor(state.at[state.scene] + TINY),
      end = RAILS[state.scene].max;
    if (k >= end) clock.set(0);
    stopAt = (k >= end ? 0 : k) + 1;
    clock.play();
  }
  $('stageAct').addEventListener('click', nextStep);
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = CAMI[v] == null ? 'panorama' : v;
    aim(600);
    paint();
  });
  function setLens(v) {
    state.lens = v ? 1 : 0;
    paint();
  }
  for (const id of ['lens', 'lensMirror']) $(id).addEventListener('click', () => setLens(state.lens ? 0 : 1));

  /* ---------- experiment cards ---------- */
  const CARD_OF = Object.fromEntries(Object.entries(PRESETS).map(([id, p]) => [p.scene, id]));
  function applyPreset(id) {
    const p = PRESETS[id];
    stopBootPlay();
    stopAt = null;
    clock.pause();
    Object.assign(state, FRESH());
    const parked = TRV.still || TRV.reduceMotion || booting || !p.play;
    if (!parked) state.at[p.scene] = 0;
    setScene(p.scene, booting || TRV.still ? 0 : 600);
    state.cam = p.cam;
    camChips.set(p.cam, true);
    aim(600);
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && p.play && TRV.embed && !TRV.still && !TRV.reduceMotion) bootAutoplay(p.still);
    paint();
  }
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  function writeNotes(m) {
    const n = noteOf(m),
      two = (shortNotes() ? n.fig : n.long).map(kept);
    notesObj[CARD_OF[state.scene]] = two;
    idlePair[0] = '自由探索：' + two[0];
    idlePair[1] = 'Free play: ' + two[1];
    return two;
  }
  writeNotes(calc());
  const cards = kit.cards($('presets'), {
    presets: PRESETS,
    notes: notesObj,
    noteEl: $('presetNote'),
    tour: $('tour'),
    onPick: applyPreset,
    idle: idlePair
  });
  let noteKey = null;
  syncNotes = (m) => {
    const two = writeNotes(m),
      key = (cards.current || 'idle') + '|' + regimeOf(m) + '|' + state.lens + '|' + two.join('|');
    if (key === noteKey) return;
    noteKey = key;
    cards.mark(cards.current);
  };

  /* ---------- the amber handle ---------- */
  handle.onpointerdown = (ev) => {
    if (ev.button !== 0 || TRV.still) return;
    ev.preventDefault();
    leave();
    dragging = ev.pointerId;
    handle.setPointerCapture(dragging);
    handle.classList.add('dragging');
  };
  handle.onpointermove = (ev) => {
    if (ev.pointerId !== dragging) return;
    const b = $('cv').getBoundingClientRect(),
      x = ev.clientX - b.left,
      y = ev.clientY - b.top;
    let best = clock.t,
      gap = Infinity;
    for (let k = 0; k <= clock.max; k++) {
      const p = sc.p(handleWorld(k)),
        d = hypot(p[0] - x, p[1] - y) + abs(clock.t - k) * 0.0001;
      if (d < gap) {
        gap = d;
        best = k;
      }
    }
    if (best !== clock.t) clock.set(best);
  };
  handle.onpointerup = (ev) => {
    if (handle.hasPointerCapture(ev.pointerId)) handle.releasePointerCapture(ev.pointerId);
  };
  handle.onpointercancel = handle.onpointerup;
  handle.onlostpointercapture = () => {
    dragging = null;
    handle.classList.remove('dragging');
    paint();
  };
  handle.onkeydown = (ev) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(ev.key)) return;
    ev.stopPropagation();
    ev.preventDefault();
    leave();
    if (ev.key === 'Home') clock.set(0);
    else if (ev.key === 'End') clock.set(clock.max);
    else clock.stepBy(ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1);
  };

  /* ---------- the NUM box and the numbers of the drawer: computed once, when the page opens ---------- */
  const BENCH = {
    tile: { edges: NE, even: EXACT.even, odd: EXACT.odd, closed: EXACT.closed, turn: EXACT.turn, area: areaText(), areaFloat: AREA },
    waist: { kappa: fstr(WAIST.kappa), spread: fstr(WAIST.spread), sum: fstr(WAIST.sum), cayley: [fstr(WAIST.x), fstr(WAIST.y)], unit: WAIST.unit, jet: JET1.map(fstr) },
    pg: { glued: PG.glued, factor: PG.factor, det: PG.det, twoArea: 2 * AREA, preserves: PG.preserves, glide: PG.glide, reflection: PG.reflection, mapsOnto: PG.mapsOnto, tiles: PG.tiles.length, mirrors: PG.tiles.filter((t) => t.mirror).length },
    mismatch: { exact: PI / 8, numeric: MISMATCH_NUM },
    counts: COUNTS.map((x) => x.map(String)),
    pell: PELL.map(String),
    trace: String(TRACE),
    detPow: DET_POW.map(String),
    cayleyHamilton: CAYLEY_HAMILTON,
    cf: CF.map((x) => ({ n: x.n, p: String(x.p), q: String(x.q), det: String(x.det), ok: x.ok })),
    levels: LEVEL_COUNT,
    kidDets: KID_DETS,
    outline: OUTLINE.map((o) => o.loop.length),
    dims: DIMS.map((D) => ({ d: D.d, chair: D.chair, panels: D.panels, pieces: D.sup.pieces.length, cubes: D.sup.cubes, exact: D.sup.exact, outside: D.sup.outside })),
    returns: RETURN,
    shells: SHELLS,
    marks: MARKS
  };
  const yes = (b, say) => (b ? say('是', 'yes') : say('否', 'no'));
  const NUMBERS = {
    tile: () => L(`${NE} 条边 = ${EXACT.even} + ${EXACT.odd}，边向量和为 0：${yes(EXACT.closed, L)}，面积 ${areaText()}`, `${NE} edges = ${EXACT.even} + ${EXACT.odd}, edge vectors sum to 0: ${yes(EXACT.closed, L)}, area ${areaText()}`),
    pg: () => L(`胞面积 ${fix(PG.det, 4)}，2 × 面积 ${fix(2 * AREA, 4)}；g 保持铺砌：${yes(PG.preserves && PG.mapsOnto, L)}；群里有纯反射：${yes(PG.reflection, L)}`, `cell area ${fix(PG.det, 4)}, 2 × area ${fix(2 * AREA, 4)}; g keeps the tiling: ${yes(PG.preserves && PG.mapsOnto, L)}; a reflection in the group: ${yes(PG.reflection, L)}`),
    arc: () => `σ = 1 · π/8 ≈ ${fix(PI / 8, 6)}, ∫ 2|h₁| ${approx(MISMATCH_NUM, 6)}`,
    inflation: () => COUNTS.map(([s, m]) => `(${s}, ${m})`).join(' → '),
    pell: () => `${PELL.map(String).join(', ')} · det Mᴸ = ${DET_POW.map(String).join(', ')}`,
    levels: () => LEVEL_COUNT.slice(1).map((c) => `${c.S} + ${c.M}`).join(', '),
    chair: () => DIMS.map((D) => `d = ${D.d}: ${D.chair}, ${D.panels}, ${D.sup.pieces.length}${D.sup.exact ? ' ✓' : ''}`).join('; '),
    solenoid: () => `n · n₀: ${fix(RETURN[0].dot, 6)}, ${fix(RETURN[1].dot, 6)} · ${SHELLS.join(' + ')} = ${MARKS}`
  };
  function numText(say) {
    const list = (xs) => xs.join(say('、', ', '));
    return say(
      `打开页面时由脚本用整数、分数与浮点现算，是上面各条定理与文献结果的个别实例，不检验定理的前提。卡 1：Tile(1, 1) 的 ${NE} 条单位边中 ${EXACT.even} 条沿 60° 的整数倍、${EXACT.odd} 条转过 90°，在 ℤ[√3]/2 中边向量之和为 0：${yes(EXACT.closed, say)}，转角之和为 ${EXACT.turn} × 30° = 360°，面积 ${areaText()}；κ([1:1]) = ${fstr(WAIST.kappa)}、spread = ${fstr(WAIST.spread)}、两者之和 ${fstr(WAIST.sum)}，凯莱点 (${fstr(WAIST.x)}, ${fstr(WAIST.y)}) 在单位圆上：${yes(WAIST.unit, say)}；κ 在 x = 1 处的二阶射流 ⟨${list(JET1.map(fstr))}⟩。平直参考（σ = 0）中，镜像砖沿 ${GLUE.l} 条边粘上：${yes(PG.glued, say)}，并起来的 ${PG.word.length} 字边界有 Beauregard–Nivat 分解 (${PG.factor.a}, ${PG.factor.b}, ${PG.factor.c})，格 Λ 的胞面积 ${fix(PG.det, 4)} = 2 × ${fix(AREA, 4)}；g 把青砖送到品红砖：${yes(PG.mapsOnto, say)}，g 保持 Λ 且 g² ∈ Λ：${yes(PG.preserves, say)}，滑移长度 ${fix(abs(PG.glide), 4)}，群里有纯反射：${yes(PG.reflection, say)}；画面里有 ${PG.tiles.length} 块砖（${PG.tiles.filter((t) => t.mirror).length} 块镜像）。理想 S/Z 弧在指定弦上错开的面积，数值积分 ${fix(MISMATCH_NUM, 6)}，σπ/8 在 σ = 1 时为 ${fix(PI / 8, 6)}。卡 2：(S, M) 依次为 ${list(COUNTS.map(([s, m]) => `(${s}, ${m})`))}；Tr M = ${TRACE}，det(Mᴸ) = ${list(DET_POW.map(String))}，M² − 8M + I = 0：${yes(CAYLEY_HAMILTON, say)}，(S − 3M)² − 15M² = ${list(PELL.map(String))}；3 + √15 的前 ${CF.length} 个渐近分数 ${list(CF.map((x) => `${x.p}/${x.q}`))} 的行列式等于 (−1)ⁿ：${CF.filter((x) => x.ok).length}/${CF.length}；代换脚本在 L = 1、2、3 层数出 ${list(LEVEL_COUNT.slice(1).map((c) => `${c.S} + ${c.M}`))} 块幽灵与神秘（${list(LEVEL_COUNT.slice(1).map((c) => c.polys))} 块砖），每层子变换的行列式 ${list(KID_DETS.map((x) => `{${[...new Set(x)].map(mstr).join(', ')}}`))}，各层相对于根标架的定向 ${list(LEVEL_COUNT.map((c) => `{${c.hands.map(mstr).join(', ')}}`))}，轮廓分别有 ${list(OUTLINE.map((o) => o.loop.length))} 个顶点。卡 3 与卡 5：d = 2、3、4 的椅子 ${list(DIMS.map((D) => D.chair))} 个方块、${list(DIMS.map((D) => D.panels))} 个边界单元，${list(DIMS.map((D) => D.sup.pieces.length))} 把椅子覆盖两倍大的椅子的 ${list(DIMS.map((D) => D.sup.cubes))} 格、每格一次：${yes(DIMS.every((D) => D.sup.exact), say)}，拼好后露在外面的边界单元 ${list(DIMS.map((D) => D.sup.outside))}。卡 4：沿喉环一圈、两圈后 n · n₀ = ${fix(RETURN[0].dot, 6)}、${fix(RETURN[1].dot, 6)}（浮点）；螺壳 ${list(SHELLS)} 个记号，共 ${MARKS}。数值演示，不是证明。`,
      `Computed by the script when the page opens, in integers, fractions and floating point; single instances of the theorems and literature results above, which do not check their hypotheses. Card 1: of the ${NE} unit edges of Tile(1, 1), ${EXACT.even} run along multiples of 60° and ${EXACT.odd} are turned by 90°; in ℤ[√3]/2 the edge vectors sum to 0: ${yes(EXACT.closed, say)}, the turns add up to ${EXACT.turn} × 30° = 360° and the area is ${areaText()}; κ([1:1]) = ${fstr(WAIST.kappa)}, spread = ${fstr(WAIST.spread)} with sum ${fstr(WAIST.sum)}, and the Cayley point (${fstr(WAIST.x)}, ${fstr(WAIST.y)}) is on the unit circle: ${yes(WAIST.unit, say)}; the second-order jet of κ at x = 1 is ⟨${list(JET1.map(fstr))}⟩. In the flat reference (σ = 0), the mirror tile glued along ${GLUE.l} edges: ${yes(PG.glued, say)}; the ${PG.word.length}-letter boundary of the pair has the Beauregard–Nivat factorization (${PG.factor.a}, ${PG.factor.b}, ${PG.factor.c}), and the cell of the lattice Λ has area ${fix(PG.det, 4)} = 2 × ${fix(AREA, 4)}; g takes the cyan tile onto the magenta one: ${yes(PG.mapsOnto, say)}, g keeps Λ with g² ∈ Λ: ${yes(PG.preserves, say)}, glide length ${fix(abs(PG.glide), 4)}, a reflection in the group: ${yes(PG.reflection, say)}; the picture holds ${PG.tiles.length} tiles (${PG.tiles.filter((t) => t.mirror).length} mirrored). The area between the ideal S/Z profiles on the selected chord is ${fix(MISMATCH_NUM, 6)} by numerical integration, and σπ/8 is ${fix(PI / 8, 6)} at σ = 1. Card 2: (S, M) runs ${list(COUNTS.map(([s, m]) => `(${s}, ${m})`))}; Tr M = ${TRACE}, det(Mᴸ) = ${list(DET_POW.map(String))}, M² − 8M + I = 0: ${yes(CAYLEY_HAMILTON, say)}, and (S − 3M)² − 15M² = ${list(PELL.map(String))}; the determinants of the first ${CF.length} convergents ${list(CF.map((x) => `${x.p}/${x.q}`))} of 3 + √15 equal (−1)ⁿ at ${CF.filter((x) => x.ok).length}/${CF.length}; the substitution script counts ${list(LEVEL_COUNT.slice(1).map((c) => `${c.S} + ${c.M}`))} Spectres and Mystics at L = 1, 2 and 3 (${list(LEVEL_COUNT.slice(1).map((c) => c.polys))} tiles), child maps of determinant ${list(KID_DETS.map((x) => `{${[...new Set(x)].map(mstr).join(', ')}}`))} per level, orientations relative to the root frame ${list(LEVEL_COUNT.map((c) => `{${c.hands.map(mstr).join(', ')}}`))} per level, and outlines of ${list(OUTLINE.map((o) => o.loop.length))} vertices. Cards 3 and 5: the chairs of d = 2, 3 and 4 have ${list(DIMS.map((D) => D.chair))} cubes and ${list(DIMS.map((D) => D.panels))} boundary cells, and ${list(DIMS.map((D) => D.sup.pieces.length))} chairs cover the ${list(DIMS.map((D) => D.sup.cubes))} cells of the doubled chair once each: ${yes(DIMS.every((D) => D.sup.exact), say)}, leaving ${list(DIMS.map((D) => D.sup.outside))} boundary cells outside. Card 4: after one and two laps of the throat ring n · n₀ = ${fix(RETURN[0].dot, 6)} and ${fix(RETURN[1].dot, 6)} (floating point); the shells hold ${list(SHELLS)} marks, ${MARKS} in all. A numerical illustration, not a proof.`
    );
  }
  for (const [lang, say] of [
    ['zh', ZH],
    ['en', EN]
  ])
    document.querySelector(`#basis .lean.num .${lang}`).innerHTML = kept(numText(say));
  const fillBench = () => {
    for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = kept(NUMBERS[el.dataset.bench]());
  };
  fillBench();
  $('drawerEvidence').append(...[...document.querySelectorAll('#basis .lean')].map((el) => el.cloneNode(true)));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));
  TRV.onLang(() => {
    fillBench();
    paint();
  });
  if (document.fonts)
    document.fonts.ready.then(() => {
      title.key = '';
      paint();
    });

  /* ---------- probe and controls, cover, start ---------- */
  const plain = (x) => JSON.parse(JSON.stringify(x, bigText));
  const snapshot = () => {
    const m = calc(),
      a = m.stripes,
      b = m.mystic,
      c = m.chair,
      d = m.solenoid,
      e = m.audit,
      bk = mysticPatchLevel(b);
    return plain({
      preset: cards.current || null,
      scene: state.scene,
      at: state.at,
      lens: state.lens ? 'unfolding' : 'omega',
      lang: TRV.lang ? TRV.lang() : document.documentElement.dataset.lang || 'zh',
      camera: { ...sc.cam, view: state.cam },
      palette: { ...P },
      regime: regimeOf(m),
      stripes: { k: a.k, moving: a.f > 0, sigma: a.sig, mismatch: mismatch(a.sig), tile: TILE, dirs: DIRS, eject: ejectOf(a.sig), tiles: PG.tiles.length, lattice: [PG.tA, PG.tB], glide: PG.glide, G: PG.G, exact: a.st != null ? { station: a.st, sigma: fstr(Qf(a.st, 4)) } : null },
      mystic: { k: b.k, moving: b.f > 0, v: b.v, level: bk, counts: COUNTS[bk], tiles: PATCH[bk].length, hands: [...new Set(PATCH[bk].map((t) => t.hand))], outline: OUTLINE[b.k].loop.length, transforms: PATCH[Math.min(bk, 2)].map((t) => t.A), kinds: PATCH[Math.min(bk, 2)].map((t) => t.kind) },
      chair: { k: c.k, moving: c.f > 0, lambda: c.lam, mode: c.mode, seated: chairSeated(c), pieces: SUP3.pieces.map((p) => ({ kind: p.kind, o: p.o, cubes: p.cubes, offset: chairOffset(p, c.lam) })) },
      solenoid: { k: d.k, moving: d.f > 0, phase: d.phase, fold: d.fold, normalDot: d.ndot, shown: d.shown, walker: fig8(d.v * PI, 0), helix: helixAt(d.v) },
      audit: { k: e.k, moving: e.f > 0, dim: e.dim, dims: BENCH.dims },
      layers: layers(),
      clock: clock.t,
      max: clock.max,
      playing: clock.playing,
      t: clock.t,
      blending: !!(state.from && state.blend < 1),
      hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
    });
  };
  const noteAt = (t) => {
    const v = clamp(Number(t) || 0, 0, RAILS[state.scene].max),
      n = noteOf(compute({ ...state, at: { ...state.at, [state.scene]: v } }));
    return { scene: state.scene, t: v, long: { zh: n.long[0], en: n.long[1] }, fig: { zh: n.fig[0], en: n.fig[1] } };
  };
  const after = (fn) => (...args) => {
    fn(...args);
    paint.now();
    return snapshot();
  };
  const probe = {
    snapshot,
    setPreset: after((id) => {
      if (!PRESETS[id]) return;
      cards.pick(id);
      stopBootPlay();
      stopAt = null;
      clock.pause();
      clock.set(PRESETS[id].still);
      if (transition) transition.cancel();
      transition = null;
      aim(0);
    }),
    setLens: after((on) => setLens(on && on !== 'omega' ? 1 : 0)),
    setCam: after((name) => {
      state.cam = CAMI[name] == null ? 'panorama' : name;
      camChips.set(state.cam, true);
      aim(0);
    }),
    setStation: after((k) => steer(state.scene, () => clock.set(stationIn(state.scene, k)))),
    setRail: after((v) => steer(state.scene, () => clock.set(clamp(Number(v) || 0, 0, RAILS[state.scene].max)))),
    setChairMode: after((v) => steer('chair', () => (state.chairMode = v === 'mirror' ? 'mirror' : 'homochiral'))),
    setFold: after((v) => steer('solenoid', () => (state.fold = v === 'untwisted' ? 'untwisted' : 'twisted'))),
    noteAt,
    benchmarks: () => plain(BENCH),
    handleAt: (v) => {
      const q = sc.p(handleWorld(v)),
        bx = $('cv').getBoundingClientRect();
      return { x: bx.left + q[0], y: bx.top + q[1] };
    }
  };
  Object.defineProperty(probe, 'state', { get: snapshot, enumerable: true });
  window.SPECTRE_KLEIN_DEBUG = Object.freeze(probe);
  window.TRV_THUMB = () => {
    cards.pick('chair44-seven-eighths-octant-superchair');
    clock.pause();
    clock.set(STILL.chair);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
