/* OMEGA//FIB-ORIGIN · 宇宙斐波那契与黄金比例四大几何本源实验台 · Cosmic Fibonacci and golden ratio fourfold origin lab
   Five cards, one scene each, four rational anti-crystal mechanisms (kit.solid, z up):
   1 phyllo  — a paraboloid dome z = H(1 − ρ²); primordium n at radius ρ = √(n/377) and turn n·α, α = p/q exact. Seeds n
               and n + q lie on one ray (qα − p = 0). Seeds are coloured by the offset of their nearest neighbour: q (a
               spoke, magenta) or the two most frequent convergent denominators (cyan, violet). The rail grows the
               number of primordia through the Fibonacci stops 1 … 377.
   2 throat  — the projective step [p:q] ↦ [p + q : p] (x ↦ 1 + 1/x) from [1:0]; step n is drawn on the Cayley circle at
               angle 2·atan2(p, q) and lifted n levels. The golden norm p² − pq − q² = ±1 decides the side of φ exactly.
               The additive waist [p:q] ↦ [q:p] (κ ↦ 1 − κ) stays at [1:1].
   3 cassini — mediants from the edges u₀ = (1, 0), u₁ = (0, 1): u_k = u_{k−1} + u_{k−2}, lattice cells of 1/8;
               det(u_k, u_{k+1}) = (−1)^k, ‖u_k‖² = F_{2k−1}; the lock 5·13 − 8² = 1 and the Cayley fold of (8, 0, 0).
   4 zeck    — the words of nine slots 55 … 1 without two adjacent 1s as a tree, laid out by value; the rail is the depth.
   5 borro   — three perpendicular rectangles (0, ±a, ±b), (±b, 0, ±a), (±a, ±b, 0), a = F_n, b = F_{n+1}, divided by R.
   Fractions are pairs of big integers [p, q], q > 0; a number follows = only when the printed digits are the value.
   Colours come from TRV.palette at every frame; amber only for the current quantity and its handle.
   Read-only probe: window.__FIB_ORIGIN__ (also window.__viz). */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const $ = (id) => document.getElementById(id);
  const QS = (() => {
    try {
      return new URLSearchParams(location.search);
    } catch (e) {
      return new URLSearchParams('');
    }
  })();
  const STILL = TRV.still || QS.get('still') === '1';
  const PI = Math.PI,
    TAU = 2 * PI;
  const cs = Math.cos,
    sn = Math.sin,
    hypot = Math.hypot,
    abs = Math.abs;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, u) => a + (b - a) * u;
  const add = (a, b) => a.map((x, i) => x + b[i]);
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  const scale = (a, k) => a.map((x) => x * k);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => {
    const n = norm(a);
    return n > 1e-12 ? scale(a, 1 / n) : [0, 0, 1];
  };
  const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const bigText = (_, v) => (typeof v === 'bigint' ? String(v) : v);
  const fmt = (x, d = 4) => (!Number.isFinite(x) ? '∞' : kit.fix(x, d));
  const isWhole = (t) => abs(t - Math.round(t)) < 1e-9;
  const sb = (t) => `<sub>${t}</sub>`;
  const sp = (t) => `<sup>${t}</sup>`;

  /* ---------- exact numbers: fractions [p, q] of big integers, q > 0 ---------- */
  const babs = (n) => (n < 0n ? -n : n);
  const bgcd = (a, b) => {
    a = babs(a);
    b = babs(b);
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const frac = (p, q = 1n) => {
    p = BigInt(p);
    q = BigInt(q);
    if (q < 0n) [p, q] = [-p, -q];
    const g = bgcd(p, q);
    return g ? [p / g, q / g] : [0n, 1n];
  };
  const whole = (n) => [BigInt(n), 1n],
    plus = ([a, b], [c, d]) => frac(a * d + c * b, b * d),
    minus = ([a, b], [c, d]) => frac(a * d - c * b, b * d),
    times = ([a, b], [c, d]) => frac(a * c, b * d),
    quo = ([a, b], [c, d]) => frac(a * d, b * c);
  const ZERO = whole(0),
    ONE = whole(1);
  const sq = (q) => times(q, q);
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const same = (a, b) => cmp(a, b) === 0;
  const fval = ([p, q]) => Number(p) / Number(q);
  const int = (n) => String(n).replace('-', '−');
  const fstr = ([p, q]) => int(p) + (q === 1n ? '' : '/' + q);
  const sgnInt = (n) => (n > 0 ? '+' + n : int(n));
  /** A fraction in d decimals, rounded to the nearest: the text, and whether the decimal is the fraction itself. */
  function decimals([p, q], d) {
    const a = babs(p) * 10n ** BigInt(d),
      k = (2n * a + q) / (2n * q),
      s = String(k).padStart(d + 1, '0');
    return { text: (p < 0n && k > 0n ? '−' : '') + s.slice(0, s.length - d) + (d ? '.' + s.slice(s.length - d) : ''), exact: a === k * q };
  }
  /* one rule for the whole page: = stands before digits that are the value itself; digits that round stand after ≈ */
  const relq = (q, d = 4) => {
    const { text, exact } = decimals(q, d);
    return exact ? `= ${text}` : `≈ ${text}`;
  };
  const approx = (x, d = 4) => `≈ ${fmt(x, d)}`;

  /* ---------- Fibonacci ---------- */
  const FIB = (() => {
    const f = [0n, 1n];
    while (f.length < 40) f.push(f[f.length - 1] + f[f.length - 2]);
    return f;
  })();
  const Fn = (i) => Number(FIB[i]);
  const SUBN = (n) => String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const Fsub = (i) => `F${SUBN(i)}`;
  const PHI = (1 + Math.sqrt(5)) / 2;

  /* ---------- card 1: the phyllotaxis dome ---------- */
  const NMAX = 377,
    DOME_H = 0.45;
  const GROW = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377];
  const growN = (t) => {
    if (t >= GROW.length - 1 - 1e-9) return NMAX;
    const k = Math.max(0, Math.floor(t + 1e-9)),
      f = clamp(t - k, 0, 1);
    return Math.round(GROW[k] + (GROW[k + 1] - GROW[k]) * f);
  };
  const ALPHA_CHIPS = ['1/4', '3/8', '2/5', '3/5', '5/8', '8/13', '13/21', '21/34'];
  const parseAlpha = (s) => {
    const [p, q] = s.split('/').map(Number);
    const g = Number(bgcd(BigInt(p), BigInt(q))) || 1;
    return { p: p / g, q: q / g };
  };
  /** The continued fraction of p/q (0 ≤ p ≤ q): its terms, the convergents h/k and the denominators of all the
      convergents and semiconvergents (the best approximations from either side). */
  function cfOf(p, q) {
    const terms = [];
    let a = p,
      b = q;
    while (b) {
      terms.push(Math.floor(a / b));
      [a, b] = [b, a % b];
    }
    const convs = [],
      semis = [];
    let h1 = 1,
      h2 = 0,
      k1 = 0,
      k2 = 1;
    for (const t of terms) {
      for (let j = 1; j <= t; j++) semis.push(j * k1 + k2);
      const h = t * h1 + h2,
        k = t * k1 + k2;
      convs.push([h, k]);
      [h2, h1, k2, k1] = [h1, h, k1, k];
    }
    return { terms, convs, semis: [...new Set(semis)].filter((k) => k > 0).sort((a, b) => a - b) };
  }
  const seedTurn = (n, p, q) => ((n * p) % q) / q;
  const seedXY = (n, p, q) => {
    const r = Math.sqrt(n / NMAX),
      a = TAU * seedTurn(n, p, q);
    return [r * cs(a), r * sn(a)];
  };
  const domeZ = (x, y) => DOME_H * (1 - x * x - y * y);
  const domeN = (x, y) => unit([2 * DOME_H * x, 2 * DOME_H * y, 1]);
  const dome3 = (xy, lift = 0) => add([xy[0], xy[1], domeZ(xy[0], xy[1])], scale(domeN(xy[0], xy[1]), lift));
  const cache = new Map();
  const memo = (key, fn) => {
    if (!cache.has(key)) cache.set(key, fn());
    return cache.get(key);
  };
  /** Everything card 1 reads off N seeds at α = p/q: nearest neighbours, the spoke and the two spiral families. */
  function phylloAt(p, q, N) {
    return memo(`phy${p}/${q}/${N}`, () => {
      const xs = new Float64Array(N + 1),
        ys = new Float64Array(N + 1);
      for (let n = 1; n <= N; n++) [xs[n], ys[n]] = seedXY(n, p, q);
      const nn = new Int32Array(N + 1),
        nd = new Float64Array(N + 1);
      for (let n = 1; n <= N; n++) {
        let best = Infinity,
          bm = 0;
        for (let m = 1; m <= N; m++) {
          if (m === n) continue;
          const d = (xs[n] - xs[m]) ** 2 + (ys[n] - ys[m]) ** 2;
          if (d < best - 1e-15 || (abs(d - best) <= 1e-15 && abs(m - n) < abs(bm - n))) {
            best = d;
            bm = m;
          }
        }
        nn[n] = bm;
        nd[n] = Math.sqrt(best);
      }
      const off = (n) => (nn[n] ? abs(nn[n] - n) : 0);
      const counts = new Map();
      for (let n = 1; n <= N; n++) counts.set(off(n), (counts.get(off(n)) || 0) + 1);
      /* a contact: two seeds no farther apart than 1.22 times the nearer of their two nearest-neighbour distances */
      const near = (a, b) => {
        const d = hypot(xs[a] - xs[b], ys[a] - ys[b]);
        return d <= 1.22 * Math.min(nd[a], nd[b]) + 1e-12;
      };
      const { terms, convs, semis } = cfOf(p, q);
      const dens = semis.filter((d) => d > 1 && d < q && d < N);
      const contacts = new Map();
      for (const d of dens) {
        let c = 0;
        for (let n = 1; n + d <= N; n++) if (near(n, n + d)) c++;
        contacts.set(d, c);
      }
      const need = Math.max(3, Math.ceil(0.03 * N));
      const fams = dens
        .map((d) => [d, contacts.get(d) || 0])
        .filter((x) => x[1] >= need)
        .sort((a, b) => b[1] - a[1] || a[0] - b[0])
        .slice(0, 2)
        .map((x) => x[0])
        .sort((a, b) => a - b);
      const spokeOn = q <= N;
      const locked = spokeOn ? counts.get(q) || 0 : 0;
      /* the drift after k turns: the distance of kα to the nearest whole turn, exactly r/q; the first return */
      let minK = 0,
        minR = q;
      for (let k = 1; k <= Math.min(N, q); k++) {
        const r = (k * p) % q,
          d = Math.min(r, q - r);
        if (d < minR) {
          minR = d;
          minK = k;
        }
        if (d === 0) break;
      }
      return { p, q, N, xs, ys, nn, nd, off, counts, contacts, terms, convs, semis, famA: fams[0] || 0, famB: fams[1] || 0, spokeOn, locked, minK, minR, near };
    });
  }
  /** The runs of a family of offset d: maximal chains n, n + d, n + 2d, … whose links are nearest contacts. */
  function familyRuns(ph, d) {
    const out = [];
    if (!d) return out;
    for (let r = 1; r <= Math.min(d, ph.N); r++) {
      let run = [];
      for (let n = r; n + d <= ph.N; n += d) {
        if (ph.near(n, n + d)) {
          if (!run.length) run.push(n);
          run.push(n + d);
        } else if (run.length) {
          out.push(run);
          run = [];
        }
      }
      if (run.length > 1) out.push(run);
    }
    return out;
  }

  /* ---------- card 2: the reciprocal throat step ---------- */
  const TOWER_DZ = 0.2,
    TOWER_MAX = 8;
  /** Step n of [p:q] ↦ [p + q : p] from [1:0]: [F_{n+1} : F_n], its Cayley point, norm, residual and side of φ. */
  const throatAt = (n) =>
    memo(`thr${n}`, () => {
      const p = FIB[n + 1],
        q = FIB[n];
      const D = p * p + q * q;
      const X = frac(q * q - p * p, D),
        Y = frac(2n * p * q, D),
        kappa = frac(q * q, D);
      const gnorm = p * p - p * q - q * q;
      const x = q ? frac(p, q) : null;
      const residual = q ? frac(gnorm, q * q) : null;
      const prev = n > 0 && FIB[n - 1] ? frac(FIB[n], FIB[n - 1]) : null;
      const step = x && prev ? minus(x, prev) : null;
      return { n, p, q, D, X, Y, kappa, gnorm, x, residual, step, above: gnorm > 0n, unit: same(plus(sq(X), sq(Y)), ONE), ang: 2 * Math.atan2(Number(p), Number(q)) };
    });
  const GOLD_ANG = 2 * Math.atan(PHI);
  const towerPt = (ang, z, r = 1) => [r * cs(ang), r * sn(ang), z];
  /* the additive waist: [p:q] ↦ [q:p], κ ↦ 1 − κ; its fixed point [1:1], κ = 1/2 */
  const WAIST = (() => {
    const k = frac(1n, 2n);
    return { kappa: k, fixed: same(minus(ONE, k), k), swap21: [frac(4n, 5n), frac(1n, 5n)] };
  })();

  /* ---------- card 3: the mediant zig-zag ---------- */
  const U = (() => {
    const u = [
      [1n, 0n],
      [0n, 1n]
    ];
    while (u.length < 9) u.push([u[u.length - 1][0] + u[u.length - 2][0], u[u.length - 1][1] + u[u.length - 2][1]]);
    return u;
  })();
  const SIX = [2, 3, 5, 7, 11, 13];
  const LAT = 1 / 8;
  const cassiniAt = (k) =>
    memo(`cas${k}`, () => {
      const [a, b] = U[k];
      const nrm = a * a + b * b;
      const det = k < 8 ? U[k][0] * U[k + 1][1] - U[k][1] * U[k + 1][0] : null;
      const detPrev = k > 0 ? U[k - 1][0] * U[k][1] - U[k - 1][1] * U[k][0] : null;
      /* the side of the golden ray: b/a > φ ⟺ b² − ab − a² > 0 (a, b ≥ 0), exactly */
      const side = a === 0n ? 1 : Number(b * b - a * b - a * a > 0n ? 1 : -1);
      const lit = SIX.filter((pr) => range(k + 1).some((j) => j >= 2 && (U[j][0] ** 2n + U[j][1] ** 2n) % BigInt(pr) === 0n));
      return { k, a, b, nrm, det, detPrev, side, lit };
    });
  const LOCK = (() => {
    const r = 8n,
      E = r * r,
      D = 1n + E;
    const w = frac(1n - E, D),
      x = frac(2n * r, D);
    const fiveThirteen = U[6][0] * U[7][1] - U[6][1] * U[7][0];
    const depth = quarterDepth(65, 1, 1, 1);
    return { r, E, D, w, x, unit: same(plus(sq(w), sq(x)), ONE), split: [5n * 13n === D, 64n === E], det: fiveThirteen, depth, sound: 65 * 1 < 1 * 1 * 4 ** (depth + 1) };
  })();
  /** quarterDepth(c, d, p, q): the least D with c·q < (d·p)·4^(D+1), as the Lean definition searches it. */
  function quarterDepth(c, d, p, q) {
    let bound = d * p * 4,
      depth = 0;
    const num = c * q;
    while (!(num < bound) && depth < 64) {
      bound *= 4;
      depth++;
    }
    return depth;
  }

  /* ---------- card 4: No-11 words and the Zeckendorf register ---------- */
  const SLOTS = [55, 34, 21, 13, 8, 5, 3, 2, 1];
  const zeckBits = (k) => {
    let r = k;
    return SLOTS.map((s) => {
      if (s <= r) {
        r -= s;
        return 1;
      }
      return 0;
    });
  };
  /** The binary Zeckendorf automaton: states previousZero / previousOne; a 1 after a 1 has no transition. */
  const accepts = (bits) => {
    let prevOne = false;
    for (const b of bits) {
      if (b && prevOne) return false;
      prevOne = !!b;
    }
    return true;
  };
  const valueOf = (bits) => bits.reduce((s, b, i) => s + b * SLOTS[i], 0);
  /** The tree: every No-11 prefix of length 0 … 9, with the range of values of its completions; and the cut 11s. */
  const TREE = (() => {
    const levels = [[{ bits: [], lo: 0, hi: 88 }]];
    const cut = [[]];
    for (let n = 1; n <= 9; n++) {
      const row = [],
        cr = [];
      for (const node of levels[n - 1]) {
        for (const b of [0, 1]) {
          const bits = [...node.bits, b];
          if (!accepts(bits)) {
            cr.push({ parent: node, bits });
            continue;
          }
          const base = valueOf([...bits, ...Array(9 - n).fill(0)]);
          /* the largest completion: alternate 1, 0 after a 0, starting with 0 after a 1 */
          const tail = [];
          let prev = b;
          for (let j = n; j < 9; j++) {
            const nb = prev ? 0 : 1;
            tail.push(nb);
            prev = nb;
          }
          row.push({ bits, lo: base, hi: valueOf([...bits, ...tail]), parent: node });
        }
      }
      levels.push(row);
      cut.push(cr);
    }
    return { levels, cut };
  })();
  const TREE_W = 2.6,
    TREE_TOP = 0.95,
    TREE_DZ = 0.2,
    REG_Z = 1.32;
  const nodeX = (nd) => -TREE_W / 2 + (TREE_W * (nd.lo + nd.hi)) / 2 / 88;
  const nodeP = (nd) => [nodeX(nd), 0, TREE_TOP - nd.bits.length * TREE_DZ];
  const regX = (i) => -1.2 + (2.4 * i) / 8;
  const zeckAt = (k) =>
    memo(`zk${k}`, () => {
      const bits = zeckBits(k);
      return { k, bits, ok: accepts(bits), back: valueOf(bits), terms: SLOTS.filter((s, i) => bits[i]) };
    });
  const levelCounts = (N) => ({ valid: TREE.levels[N].length, cut: TREE.cut[N].length, all: 2 ** N, fib: Fn(N + 2) });
  const pathNode = (k, N) => TREE.levels[N].find((nd) => nd.bits.join('') === zeckBits(k).slice(0, N).join(''));

  /* ---------- card 5: the Borromean rectangles ---------- */
  const SIGNS = [
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1]
  ];
  /** Vertex j of rectangle r (0 A: (0, ±a, ±b), 1 B: (±b, 0, ±a), 2 C: (±a, ±b, 0)) as integers. */
  const rectV = (r, j, a, b) => {
    const [s, t] = SIGNS[j];
    return r === 0 ? [0n, BigInt(s) * a, BigInt(t) * b] : r === 1 ? [BigInt(s) * b, 0n, BigInt(t) * a] : [BigInt(s) * a, BigInt(t) * b, 0n];
  };
  /* the edges of the regular icosahedron in this numbering, found once at a = 1, b = φ (distance 2) */
  const ICO_EDGES = (() => {
    const v = [];
    for (let r = 0; r < 3; r++)
      for (let j = 0; j < 4; j++) {
        const [s, t] = SIGNS[j];
        v.push(r === 0 ? [0, s, t * PHI] : r === 1 ? [s * PHI, 0, t] : [s, t * PHI, 0]);
      }
    const e = [];
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (abs(norm(sub(v[i], v[j])) - 2) < 1e-9) e.push([i, j]);
    return e;
  })();
  const borroAt = (n) =>
    memo(`bor${n}`, () => {
      const a = FIB[n],
        b = FIB[n + 1],
        c = FIB[n - 1];
      const V = [];
      for (let r = 0; r < 3; r++) for (let j = 0; j < 4; j++) V.push(rectV(r, j, a, b));
      const d2 = (i, j) => V[i].reduce((s, x, t) => s + (x - V[j][t]) ** 2n, 0n);
      const intra = [],
        crossE = [];
      for (const [i, j] of ICO_EDGES) (Math.floor(i / 4) === Math.floor(j / 4) ? intra : crossE).push([i, j, d2(i, j)]);
      const R2 = a * a + b * b;
      const onSphere = V.every((p) => p.reduce((s, x) => s + x * x, 0n) === R2);
      const intraD = 4n * a * a,
        crossD = b * b + a * a + c * c;
      return { n, a, b, c, V, R2, onSphere, intra, cross: crossE, intraD, crossD, intraOk: intra.every((e) => e[2] === intraD), crossOk: crossE.every((e) => e[2] === crossD), diff: crossD - intraD, sStar: b - a, fib2n1: FIB[2 * n + 1] };
    });
  const PULL_STEPS = 32;
  /** The pull: which rectangle moves and along which axis, the requested and the actual shift (exact), the contact. */
  function pullOf(n, removed, step) {
    const B = borroAt(n);
    const mover = { none: 1, C: 1, A: 2, B: 0 }[removed],
      axis = { none: 0, C: 0, A: 1, B: 2 }[removed];
    const req = frac(BigInt(step) * 2n * B.b, BigInt(PULL_STEPS));
    const star = whole(B.sStar);
    const blocked = removed === 'none' && cmp(req, star) >= 0;
    const s = blocked ? star : req;
    const apart = removed !== 'none' && cmp(req, whole(B.b)) > 0;
    /* the contact of B (moved along x) with the edge x = −a of C: the point (−a, 0, 0) */
    const contact = blocked ? [-Number(B.a), 0, 0] : null;
    return { mover, axis, req, s, blocked, apart, contact, star };
  }
  /** The cage as it stands: the remaining vertices, with the pulled rectangle shifted by s along its axis (exact
      fractions), their squared radii, and the squared lengths of the remaining short and cross edges. */
  function liveBorro(B, pl, removed) {
    const gone = { none: -1, A: 0, B: 1, C: 2 }[removed];
    const kept = (i) => Math.floor(i / 4) !== gone;
    const VQ = B.V.map((p, i) => p.map((x, ax) => (Math.floor(i / 4) === pl.mover && ax === pl.axis ? plus(whole(x), pl.s) : whole(x))));
    const r2 = (i) => VQ[i].reduce((acc, x) => plus(acc, sq(x)), ZERO);
    const d2 = (i, j) => VQ[i].reduce((acc, x, ax) => plus(acc, sq(minus(x, VQ[j][ax]))), ZERO);
    const span = (list) => list.reduce(([lo, hi], x) => [cmp(x, lo) < 0 ? x : lo, cmp(x, hi) > 0 ? x : hi], [list[0], list[0]]);
    const verts = Array.from({ length: 12 }, (_, i) => i).filter(kept);
    const radii = verts.map(r2);
    const intra = B.intra.filter(([i, j]) => kept(i) && kept(j)).map(([i, j]) => d2(i, j));
    const cross = B.cross.filter(([i, j]) => kept(i) && kept(j)).map(([i, j]) => d2(i, j));
    const [r2Min, r2Max] = span(radii);
    const [crossMin, crossMax] = span(cross);
    return {
      vertsCount: verts.length, allOnR2: radii.every((x) => same(x, whole(B.R2))), r2Min, r2Max,
      offCount: radii.filter((x) => !same(x, whole(B.R2))).length,
      intraCount: intra.length, intraAllEq: intra.every((x) => same(x, whole(B.intraD))),
      crossCount: cross.length, crossAllEq: cross.every((x) => same(x, whole(B.crossD))), crossMin, crossMax
    };
  }

  /* ---------- state, rails and cards ---------- */
  const SCENES = ['phyllo', 'throat', 'cassini', 'zeck', 'borro'];
  const RAILS = { phyllo: { max: 12, rate: 1.3 }, throat: { max: TOWER_MAX, rate: 0.9 }, cassini: { max: 7, rate: 0.8 }, zeck: { max: 8, rate: 0.9 }, borro: { max: 7, rate: 0.7 } };
  const STILLS = { phyllo: 12, throat: 6, cassini: 7, zeck: 5, borro: 4 };
  const FRESH = () => ({ alpha: { p: 21, q: 34, chip: '21/34' }, k: 64, removed: 'none', pull: 0 });
  const state = { scene: 'phyllo', ts: { ...STILLS }, ...FRESH(), lens: 0, cam: 'front' };
  const PRESETS = {
    'phyllotaxis-anti-crystal-dome': { scene: 'phyllo', still: STILLS.phyllo },
    'f64-reciprocal-scale-self-reference': { scene: 'throat', still: STILLS.throat },
    'octant-zigzag-cassini-65-minus-64': { scene: 'cassini', still: STILLS.cassini },
    'pauli-no11-zeckendorf-64-encoder': { scene: 'zeck', still: STILLS.zeck },
    'borromean-orthogonal-icosahedron': { scene: 'borro', still: STILLS.borro }
  };
  const DEFAULT = 'phyllotaxis-anti-crystal-dome',
    COVER = 'phyllotaxis-anti-crystal-dome';
  const nOf = (t) => clamp(Math.round(t), 0, 7) + 1;

  /** What the frame shows: floating-point positions for the drawing, exact rows at the stops of the rail. */
  function compute(s) {
    const t = s.ts[s.scene],
      exact = isWhole(t),
      k = Math.round(t);
    switch (s.scene) {
      case 'phyllo': {
        const N = growN(t);
        return { t, k, exact, N, ph: phylloAt(s.alpha.p, s.alpha.q, N) };
      }
      case 'throat': {
        const f = clamp(t - Math.floor(t + 1e-9), 0, 1),
          i = Math.min(Math.floor(t + 1e-9), TOWER_MAX);
        return { t, k, exact, i, f, row: exact ? throatAt(k) : null, last: throatAt(i) };
      }
      case 'cassini':
        return { t, k, exact, row: cassiniAt(exact ? k : Math.floor(t + 1e-9)) };
      case 'zeck': {
        const N = Math.round(t) + 1;
        return { t, k, exact, N, z: zeckAt(s.k), counts: levelCounts(N), node: pathNode(s.k, N) };
      }
      default: {
        const n = nOf(t),
          B = borroAt(n),
          pull = pullOf(n, s.removed, s.pull);
        return { t, k, exact, n, B, pull, live: liveBorro(B, pull, s.removed) };
      }
    }
  }
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    phyllo: { front: [-2.45, 0.78], side: [-2.45, 0.3], above: [-2.45, 1.38] },
    throat: { front: [2.72, 0.3], side: [3.55, 0.28], above: [2.72, 1.2] },
    cassini: { front: [-0.4, 1.08], side: [-1.15, 0.5], above: [-0.4, 1.45] },
    zeck: { front: [-0.18, 0.16], side: [-0.75, 0.3], above: [-0.18, 1.05] },
    borro: { front: [-2.5, 0.42], side: [-1.95, 0.15], above: [-2.5, 1.2] }
  };
  const camFor = (scene, name) => [...(CAMS[scene][name] || CAMS[scene].front), 1];
  const START = camFor('phyllo', 'front');
  const opts = { canvas: $('cv'), yaw: START[0], pitch: START[1], radius: 0.3, wheel: false, onChange: () => paint() };
  const sc = kit.solid(stage, opts);
  if (STILL) stage.classList.add('still');
  const basis = (yaw, pitch) => {
    const cy = cs(yaw),
      sy = sn(yaw),
      cp = cs(pitch),
      spp = sn(pitch);
    return { R: [cy, -sy, 0], U: [sy * spp, cy * spp, cp], D: [-sy * cp, -cy * cp, spp] };
  };
  let cam = basis(START[0], START[1]);
  /** A keyed tube; a translucent one takes a key of its own, because a key keeps the shader it was first drawn with. */
  const tube = (key, pts, color, width, alpha = 1, glow = 0.35) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, width, glow, occlude: false, pick: false, alpha });
  const surf = (key, f, s, alpha = 1) => alpha > 0.01 && sc.surface(alpha < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: alpha < 0.99 ? alpha : 1, occlude: alpha >= 0.99 });
  const weight = () => (state.lens ? { exact: 0.72, model: 1 } : { exact: 1, model: 0.72 });
  /** Small octahedra at points c (normals n), one mesh, one colour per octahedron. */
  function gems(key, items, size) {
    const vertices = [],
      faces = [],
      colors = [];
    for (const it of items) {
      const n = it.n || [0, 0, 1],
        t1 = unit(cross(n, abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0.37, 0])),
        t2 = cross(n, t1),
        s = it.size || size,
        o = vertices.length;
      vertices.push(add(it.c, scale(n, s * 0.8)), add(it.c, scale(n, -s * 0.8)), add(it.c, scale(t1, s)), add(it.c, scale(t2, s)), add(it.c, scale(t1, -s)), add(it.c, scale(t2, -s)));
      for (const [a, b] of [
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 2]
      ]) {
        faces.push([o, o + a, o + b], [o + 1, o + b, o + a]);
        colors.push(it.color, it.color);
      }
    }
    if (faces.length) sc.poly(key, { vertices, faces }, { colors, edges: false, pick: false, occlude: false });
  }
  /** Thin straight segments as the edges of degenerate triangles: one object, cheap, faint. */
  function segs(key, pairs, color) {
    const vertices = [],
      faces = [];
    for (const [a, b] of pairs) {
      const o = vertices.length;
      vertices.push(a, b);
      faces.push([o, o + 1, o + 1]);
    }
    if (faces.length) sc.poly(key + '~', { vertices, faces }, { color: P.stage, alpha: 0.02, edges: color, pick: false, occlude: false });
  }

  /* ----- scene 1 ----- */
  /* beside the dome on a wide stage, in front of it (lower on the screen) on a tall one */
  const NAUT = { side: [1.18, -1.02, 0.0], front: [0.86, 1.06, 0.0], g: 1.35, r0: 0.3 };
  const nautC = () => (stage.clientWidth >= 1.15 * stage.clientHeight ? NAUT.side : NAUT.front);
  const nautPts = () => {
    const c = nautC();
    return sample(140, (u) => {
      const th = -4 * PI * (1 - u),
        r = NAUT.r0 * NAUT.g ** (th / (PI / 2));
      return add(c, [r * cs(th + 0.6), r * sn(th + 0.6), 0]);
    });
  };
  function drawPhyllo(m) {
    const ph = m.ph,
      wt = weight(),
      N = m.N;
    surf('dome', (u, v) => {
      const r = u * 1.05,
        a = v * TAU;
      return [r * cs(a), r * sn(a), DOME_H * (1 - r * r)];
    }, { u: [0, 1], v: [0, 1], nu: 36, nv: 72, colors: [P.panelEdge, P.lineHot], value: (u) => u, range: [0, 1.2], grid: { every: [6, 6], alpha: 0.14 } });
    tube('rim', sample(96, (s) => [cs(TAU * s), sn(TAU * s), 0.004]), P.ink, 1.1, 0.5, 0.2);
    /* the spokes (magenta) and the two families (cyan, violet), only where their links are nearest contacts */
    const runs = (d, tag, color, w, al) => familyRuns(ph, d).forEach((run, i) => tube(`${tag}${i}`, run.map((n) => dome3([ph.xs[n], ph.ys[n]], 0.008)), color, w, al, 0.4));
    if (ph.spokeOn) runs(ph.q, 'spk', P.magenta, 1.8, 0.95);
    if (ph.famA) runs(ph.famA, 'fa', P.cyan, 1.4, 0.9 * wt.exact + 0.08);
    if (ph.famB) runs(ph.famB, 'fb', P.violet, 1.4, 0.9 * wt.exact + 0.08);
    const items = [];
    for (let n = 1; n <= N; n++) {
      const o = ph.off(n),
        touch = (d) => d && ((n + d <= N && ph.near(n, n + d)) || (n - d >= 1 && ph.near(n, n - d)));
      const color = ph.spokeOn && o === ph.q ? P.magenta : o && o === ph.famA ? P.cyan : o && o === ph.famB ? P.violet : touch(ph.famA) ? P.cyan : touch(ph.famB) ? P.violet : P.dim;
      const xy = [ph.xs[n], ph.ys[n]];
      items.push({ c: dome3(xy, 0.012), n: domeN(xy[0], xy[1]), color });
    }
    gems('seeds', items, 0.024);
    /* the nautilus-like spiral beside the dome: 1.35 per quarter turn, not φ */
    tube('naut', nautPts(), P.ink, 1.1, 0.4 + 0.3 * ((wt.model - 0.72) / 0.28), 0.2);
  }
  /* ----- scene 2 ----- */
  function drawThroat(m) {
    const wt = weight(),
      top = TOWER_MAX * TOWER_DZ;
    surf('base', (u, v) => {
      const r = u * 1.12,
        a = v * TAU;
      return [r * cs(a), r * sn(a), -0.004];
    }, { u: [0, 1], v: [0, 1], nu: 12, nv: 72, colors: [P.panelEdge, P.lineHot], value: (u) => u, range: [0, 1.3], grid: false });
    tube('cayley', sample(120, (s) => towerPt(TAU * s, 0.004)), P.ink, 1.6, 0.85, 0.3);
    for (let n = 0; n <= TOWER_MAX; n++) tube(`lvl${n}`, sample(48, (s) => towerPt(lerp(PI * 0.36, PI * 1.08, s), n * TOWER_DZ)), P.ink, 0.8, 0.22, 0.1);
    /* the golden meridian (never reached), the frozen waist column at [1:1] */
    sc.line([towerPt(GOLD_ANG, 0), towerPt(GOLD_ANG, top + 0.12)], { color: P.ink, width: 1.4, alpha: 0.8, dash: [6, 5] });
    tube('waist', [towerPt(PI / 2, 0), towerPt(PI / 2, top)], P.magenta, 2.2, 0.85 * wt.exact + 0.1, 0.4);
    const ups = Math.min(Math.floor(m.t + 1e-9), TOWER_MAX);
    const items = [];
    for (let n = 0; n <= ups; n++) items.push({ c: towerPt(PI / 2, n * TOWER_DZ), n: unit([0, 1, 0]), color: P.magenta, size: 0.026 });
    /* the orbit: beads, hops along the cylinder, drops to the circle */
    for (let n = 0; n <= ups; n++) {
      const row = throatAt(n),
        col = row.above ? P.violet : P.cyan,
        c = towerPt(row.ang, n * TOWER_DZ);
      items.push({ c, n: unit([cs(row.ang), sn(row.ang), 0]), color: col, size: 0.034 });
      items.push({ c: towerPt(row.ang, 0.006), n: [0, 0, 1], color: col, size: 0.022 });
      if (n > 0) {
        const a0 = throatAt(n - 1).ang;
        tube(`hop${n}`, sample(24, (s) => towerPt(lerp(a0, row.ang, s), (n - 1 + s) * TOWER_DZ, 1.003)), col, 2.6, 1, 0.5);
      }
    }
    if (!m.exact && ups < TOWER_MAX) {
      const a0 = throatAt(ups).ang,
        a1 = throatAt(ups + 1).ang,
        nxt = throatAt(ups + 1);
      tube('hopNow', sample(24, (s) => towerPt(lerp(a0, a1, s * m.f), (ups + s * m.f) * TOWER_DZ, 1.003)), nxt.above ? P.violet : P.cyan, 2.6, 1, 0.5);
    }
    gems('throatGems', items, 0.03);
  }
  /* ----- scene 3 ----- */
  const latP = (v, z = 0) => [Number(v[0]) * LAT, Number(v[1]) * LAT, z];
  const LAMP = (i) => [-0.2 + i * 0.25, 1.9, 0.03];
  function drawCassini(m) {
    const k = m.row.k,
      W = 1.13,
      H = 1.74;
    surf('floor', (u, v) => [lerp(-0.05, W, u), lerp(-0.05, H, v), -0.006], { u: [0, 1], v: [0, 1], nu: 4, nv: 4, colors: [P.panelEdge, P.lineHot], value: (u, v) => u + v, range: [0, 2.4], grid: false });
    const gx = [],
      gy = [];
    for (let i = 0; i <= 9; i++) {
      const x = i * LAT,
        up = i % 2 === 0;
      gx.push([x, up ? 0 : H - 0.04, 0.002], [x, up ? H - 0.04 : 0, 0.002]);
    }
    for (let j = 0; j <= 13; j++) {
      const y = j * LAT,
        rt = j % 2 === 0;
      gy.push([rt ? 0 : W - 0.02, y, 0.002], [rt ? W - 0.02 : 0, y, 0.002]);
    }
    tube('gridX', gx, P.ink, 0.7, 0.32, 0.1);
    tube('gridY', gy, P.ink, 0.7, 0.32, 0.1);
    /* the golden ray y = φx */
    tube('gold', [[0, 0, 0.006], [H / PHI, H, 0.006]], P.violet, 1.6, 0.9, 0.4);
    /* the unit parallelograms (u_j, u_{j+1}) with det = ±1, j < k */
    for (let j = 0; j < k; j++) {
      const a = latP(U[j], 0.004),
        b = latP(U[j + 1], 0.004),
        d = cassiniAt(j).det;
      sc.fan([[0, 0, 0.004], a, add(a, b), b], { fill: d > 0n ? P.cyan : P.magenta, alpha: j === k - 1 || j === 0 ? 0.62 : 0.3, color: d > 0n ? P.cyan : P.magenta, width: j === k - 1 || j === 0 ? 2 : 1.1 });
    }
    /* the vectors and the zig-zag through their tips */
    for (let j = 0; j <= k; j++) sc.arrow([0, 0, 0.01], latP(U[j], 0.01), { color: j < 2 ? P.ink : P.cyan, width: j === k ? 2.6 : 1.6, headSize: j === k ? 10 : 7, alpha: j === k ? 1 : 0.8 });
    if (k >= 3) sc.line(range(k - 1).map((i) => latP(U[i + 2], 0.012)), { color: P.ink, width: 1.2, alpha: 0.75, dash: [5, 4] });
    /* the six primes */
    const lit = m.row.lit;
    const items = SIX.map((pr, i) => ({ c: LAMP(i), n: [0, 0, 1], color: lit.includes(pr) ? P.cyan : P.dim, size: lit.includes(pr) ? 0.05 : 0.03 }));
    gems('lamps', items, 0.04);
    /* the lock: the quarter circle of (x, |w|) on the wall y = 0 and the Cayley fold of (8, 0, 0) */
    const on = k >= 7;
    surf('wall', (u, v) => [u * cs((v * PI) / 2), 0, u * sn((v * PI) / 2)], { u: [0, 1], v: [0, 1], nu: 8, nv: 24, color: P.violet }, 0.1 + (on ? 0.06 : 0));
    tube('wallRim', sample(40, (s) => [cs((s * PI) / 2), 0, sn((s * PI) / 2)]), P.violet, 1.2, on ? 0.9 : 0.4, 0.4);
    if (on) {
      const fp = [fval(LOCK.x), 0, -fval(LOCK.w)];
      const from = [1, 0, 0.01],
        mid = [0.85, -0.02, 0.75];
      sc.line(sample(30, (s) => add(add(scale(from, (1 - s) ** 2), scale(mid, 2 * s * (1 - s))), scale(fp, s * s))), { color: P.violet, width: 1.4, alpha: 0.85, dash: [5, 4] });
      gems('lockGem', [{ c: fp, n: [0, -1, 0], color: P.violet }, { c: [1, 0, 0.01], n: [0, 0, 1], color: P.magenta }], 0.035);
      sc.ring(fp, { color: P.violet, r: 10, normal: cam.D, key: 'lockRing' });
    }
  }
  /* ----- scene 4 ----- */
  function drawZeck(m) {
    const N = m.N,
      z = m.z,
      wt = weight();
    surf('board', (u, v) => [lerp(-1.48, 1.48, u), 0.06, lerp(TREE_TOP - 9 * TREE_DZ - 0.1, REG_Z + 0.16, v)], { u: [0, 1], v: [0, 1], nu: 4, nv: 4, colors: [P.panelEdge, P.lineHot], value: (u, v) => v, range: [0, 1.3], grid: false });
    const edges = [],
      items = [];
    const path = new Set();
    for (let n = 0; n <= N; n++) {
      const nd = pathNode(z.k, n);
      if (nd) path.add(nd);
    }
    for (let n = 1; n <= N; n++) for (const nd of TREE.levels[n]) edges.push([nodeP(nd.parent), nodeP(nd)]);
    segs('treeEdges', edges, P.ink);
    for (let n = 0; n <= N; n++)
      for (const nd of TREE.levels[n]) items.push({ c: add(nodeP(nd), [0, -0.012, 0]), n: [0, -1, 0], color: path.has(nd) ? P.cyan : P.dim, size: path.has(nd) ? 0.034 : n === N ? 0.02 : 0.016 });
    /* the cut 11s: a magenta stub towards where the child would be */
    let ci = 0;
    for (let n = 2; n <= N; n++)
      for (const c of TREE.cut[n]) {
        const a = nodeP(c.parent),
          b = [a[0] + 0.05, 0, a[2] - TREE_DZ * 0.62];
        tube(`cut${ci++}`, [a, b], P.magenta, 1.4, 0.85 * wt.exact + 0.12, 0.4);
        items.push({ c: add(b, [0, -0.012, 0]), n: [0, -1, 0], color: P.magenta, size: 0.016 });
      }
    /* the path of k down to depth N */
    const pts = [...path].sort((a, b) => a.bits.length - b.bits.length).map((nd) => add(nodeP(nd), [0, -0.016, 0]));
    tube('kPath', pts, P.cyan, 3, 1, 0.5);
    /* the register: nine slots, 1s cyan, the neighbours of a 1 (where an 11 would be) magenta, the rest dark */
    for (let i = 0; i < 9; i++) {
      const on = z.bits[i] === 1,
        blocked = !on && (z.bits[i - 1] === 1 || z.bits[i + 1] === 1),
        s = 0.095,
        c = [regX(i), 0, REG_Z];
      const v = [];
      for (const dz of [-s, s]) for (const [dx, dy] of [[-s, -s], [s, -s], [s, s], [-s, s]]) v.push(add(c, [dx, dy, dz]));
      sc.poly(`reg${i}`, { vertices: v, faces: [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] }, { color: on ? P.cyan : blocked ? P.magenta : P.lineHot, edges: on ? P.cyan : blocked ? P.magenta : P.ink, pick: false, occlude: true });
    }
    gems('treeGems', items, 0.02);
  }
  /* ----- scene 5 ----- */
  /** The drawn vertices of card 5: divided by R, the moving rectangle shifted by the pull. */
  function borroPts(m) {
    const B = m.B,
      R = Math.sqrt(Number(B.R2)),
      pull = m.pull;
    const shift = (r) => {
      const d = [0, 0, 0];
      if (r === pull.mover) d[pull.axis] = fval(pull.s) / R;
      return d;
    };
    return { R, shift, VV: B.V.map((p, i) => add(p.map((x) => Number(x) / R), shift(Math.floor(i / 4)))), gone: { none: -1, A: 0, B: 1, C: 2 }[state.removed] };
  }
  function drawBorro(m) {
    const B = m.B,
      pull = m.pull,
      wt = weight();
    sc.glass('ball', [0, 0, 0], 1, { alpha: 0.05, rim: 0.32 });
    const { R, VV, gone } = borroPts(m);
    const names = ['A', 'B', 'C'];
    for (let r = 0; r < 3; r++) {
      if (r === gone) {
        const q = [0, 1, 3, 2].map((j) => VV[4 * r + j]);
        sc.line([...q, q[0]], { color: P.dim, width: 1, alpha: 0.5, dash: [3, 5] });
        continue;
      }
      const q = [0, 1, 3, 2].map((j) => VV[4 * r + j]);
      sc.poly(`plate${names[r]}`, { vertices: q, faces: [[0, 1, 2, 3]] }, { color: P.lineHot, edges: false, pick: false, occlude: true });
      /* short sides: the intra edges (cyan); long sides (ink) */
      tube(`short${r}a`, [q[0], q[1]], P.cyan, 3, 1, 0.5);
      tube(`short${r}b`, [q[2], q[3]], P.cyan, 3, 1, 0.5);
      tube(`long${r}a`, [q[1], q[2]], P.ink, 1.8, 0.9, 0.3);
      tube(`long${r}b`, [q[3], q[0]], P.ink, 1.8, 0.9, 0.3);
    }
    /* the cross edges of the cage (violet), faint once the rectangles are pulled apart */
    const assembled = cmp(pull.s, ZERO) === 0 && gone < 0;
    B.cross.forEach(([i, j], e) => {
      if (Math.floor(i / 4) === gone || Math.floor(j / 4) === gone) return;
      tube(`x${e}`, [VV[i], VV[j]], P.violet, 1.3, assembled ? 0.85 * wt.exact + 0.1 : 0.3, 0.35);
    });
    gems('verts', VV.filter((_, i) => Math.floor(i / 4) !== gone).map((c) => ({ c, n: unit(c), color: P.violet })), 0.026);
    if (pull.contact) {
      const c = scale(pull.contact, 1 / R);
      gems('contact', [{ c, n: [0, 0, 1], color: P.magenta }], 0.04);
      sc.ring(c, { color: P.magenta, r: 11, normal: cam.D, key: 'contactRing' });
    }
  }

  /* ---------- framing ---------- */
  const title = { key: '', top: 0 };
  let dragging = null;
  function extentPts() {
    const s = state.scene;
    if (s === 'phyllo') return [...sample(16, (u) => [cs(TAU * u) * 1.05, sn(TAU * u) * 1.05, 0]), [0, 0, DOME_H + 0.04], ...nautPts().filter((_, i) => i % 10 === 0)];
    if (s === 'throat') {
      const top = TOWER_MAX * TOWER_DZ;
      return [...sample(12, (u) => towerPt(lerp(0.4 * PI, 1.1 * PI, u), 0, 1.06)), towerPt(GOLD_ANG, top + 0.16), towerPt(PI / 2, top), towerPt(PI, top)];
    }
    if (s === 'cassini') return [[-0.05, -0.05, 0], [1.13, -0.05, 0], [1.13, 1.74, 0], [-0.05, 1.74, 0], [0, 0, 1], [1, 0, 0], ...range(6).map(LAMP)];
    if (s === 'zeck') return [[-1.48, 0, TREE_TOP - 9 * TREE_DZ - 0.1], [1.48, 0, REG_Z + 0.16], [1.48, 0, TREE_TOP - 9 * TREE_DZ - 0.1], [-1.48, 0, REG_Z + 0.16]];
    return [...sample(12, (u) => [cs(TAU * u), sn(TAU * u), 0]), ...sample(12, (u) => [cs(TAU * u), 0, sn(TAU * u)]), ...sample(12, (u) => [0, cs(TAU * u), sn(TAU * u)]), [1.5, 0, 0]];
  }
  function fit() {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H || dragging != null) return;
    const bx = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend');
    const key = [state.scene, state.lens, state.removed, state.pull, state.k, state.alpha.p, state.alpha.q, document.documentElement.dataset.lang, W, H, STILL].join();
    if (key !== title.key || STILL) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - bx.top + 8);
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, bx.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    let x0 = Infinity,
      x1 = -Infinity,
      y0 = Infinity,
      y1 = -Infinity;
    for (const p of extentPts()) {
      const x = dot(p, cam.R),
        y = dot(p, cam.U);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    const gx = (x1 - x0) * 0.05,
      gy = (y1 - y0) * 0.05;
    x0 -= gx;
    x1 += gx;
    y0 -= gy;
    y1 += gy;
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- words ---------- */
  const LN = (zhE, enE, zhM, enM) => (state.lens ? L(zhM, enM) : L(zhE, enE));
  const SCENE_NAME = {
    phyllo: [
      ['有理转角 α = p/q 的穹顶', 'Dome at the rational turn α = p/q'],
      ['死晶体与活螺旋', 'Dead crystal and living spirals']
    ],
    throat: [
      ['[p:q] ↦ [p + q : p] 与 [p:q] ↦ [q:p]', '[p:q] ↦ [p + q : p] and [p:q] ↦ [q:p]'],
      ['喉部的阴阳呼吸', 'Yin-yang breathing at the throat']
    ],
    cassini: [
      ['中项 u' + sb('k') + ' = u' + sb('k−1') + ' + u' + sb('k−2'), 'Mediants u' + sb('k') + ' = u' + sb('k−1') + ' + u' + sb('k−2')],
      ['Ω₆₄ 锁与守恒的一格', 'The Ω₆₄ lock and the conserved cell']
    ],
    zeck: [
      ['没有 11 的字与齐肯多夫码', 'Words without 11 and the Zeckendorf code'],
      ['泡利因果链与 Klein64 地址', 'Pauli causal chain and Klein64 address']
    ],
    borro: [
      ['[F' + sb('n') + ' : F' + sb('n+1') + '] 正交矩形', 'Orthogonal [F' + sb('n') + ' : F' + sb('n+1') + '] rectangles'],
      ['有理准晶笼的呼吸', 'The breathing rational quasicrystal cage']
    ]
  };
  const alphaText = (a) => `${a.p}/${a.q}`;
  const degText = (a) => {
    const d = frac(360n * BigInt(a.p), BigInt(a.q));
    return d[1] === 1n ? `${d[0]}°` : `${fstr(d)}° ${approx(fval(d), 2)}°`;
  };
  function bigline(m) {
    const s = state.scene;
    const key = {
      phyllo: () => {
        const ph = m.ph;
        return ph.spokeOn ? `α = ${alphaText(state.alpha)} · ${ph.q} · ${alphaText(state.alpha)} − ${ph.p} = 0` : `α = ${alphaText(state.alpha)} · N = ${m.N}`;
      },
      throat: () => {
        const r = m.row || m.last;
        return r.q ? `[${r.p}:${r.q}] · x² − x − 1 = ${fstr(r.residual)}` : `[${r.p}:${r.q}] · κ = 0`;
      },
      cassini: () => {
        const r = m.row;
        return r.k >= 1 ? `det(u${SUBN(r.k - 1)}, u${SUBN(r.k)}) = ${sgnInt(r.detPrev)}` : `u₀ = (1, 0)`;
      },
      zeck: () => `k = ${m.z.k} = ${m.z.terms.join(' + ')} · N = ${m.N}: ${m.counts.valid}`,
      borro: () => `[${m.B.a}:${m.B.b}] · ${m.B.crossD} − ${m.B.intraD} = ${sgnInt(m.B.diff)}`
    }[s]();
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${key}</span>`;
  }
  function subline(m) {
    switch (state.scene) {
      case 'phyllo': {
        const ph = m.ph,
          fam = ph.famA && ph.famB ? `${ph.famA}, ${ph.famB}` : ph.famA ? `${ph.famA}` : '';
        if (ph.spokeOn && ph.locked > 0.5 * m.N)
          return LN(`第 n 片与第 n + ${ph.q} 片落在同一条射线上：${m.N} 片里 ${ph.locked} 片的最近邻在辐条上（品红）。`, `Seeds n and n + ${ph.q} lie on one ray: ${ph.locked} of the ${m.N} seeds have their nearest neighbour on a spoke (magenta).`, `死晶体：${ph.q} 条品红辐条吞掉了 ${ph.locked} 片原基${fam ? `，螺旋 ${fam} 只剩在中心` : ''}。`, `Dead crystal: ${ph.q} magenta spokes swallow ${ph.locked} primordia${fam ? `; the spirals ${fam} survive only near the centre` : ''}.`);
        if (ph.spokeOn)
          return LN(`${ph.q} 步才回到同一条射线；${fam ? `先长出 ${fam} 两族螺旋（青、紫），` : ''}外圈 ${ph.locked} 片已锁到品红辐条上。`, `Only q = ${ph.q} steps return to the same ray; ${fam ? `the two spiral families ${fam} (cyan, violet) come first, and ` : ''}${ph.locked} outer seeds are already locked on magenta spokes.`, `活螺旋 ${fam || '—'} 在里，死晶体在外：斐波那契分母把锁推到 ${ph.q}。`, `Living spirals ${fam || '—'} inside, dead crystal outside: the Fibonacci denominator pushes the lock out to ${ph.q}.`);
        return LN(`${m.N} 片之内没有回到同一条射线：最小漂移 ${ph.minR}/${ph.q} 圈（k = ${ph.minK}）；螺旋 ${fam || '—'}。`, `No return to a ray within ${m.N} seeds: the least drift is ${ph.minR}/${ph.q} turn (k = ${ph.minK}); spirals ${fam || '—'}.`, `反晶体：${m.N} 片之内没有一条辐条，只有螺旋 ${fam || '—'}。`, `Anti-crystal: no spoke within ${m.N} seeds, only the spirals ${fam || '—'}.`);
      }
      case 'throat': {
        const r = m.row || m.last;
        if (!m.row) return L('在两步之间：琥珀沿圆柱跳向下一步。', 'Between two steps: the hop runs along the cylinder to the next step.');
        if (!r.q) return LN('[1:0]：κ = 0、X = −1、Y = 0，不除以零；下一步 [1:1]。', '[1:0]: κ = 0, X = −1, Y = 0, without dividing by zero; next [1:1].', '从喉的反面 [1:0] 出发，第一步落在腰 [1:1]。', 'From the far side [1:0] of the throat the first step lands on the waist [1:1].');
        return LN(`p² − pq − q² = ${sgnInt(r.gnorm)}：${r.above ? '在 φ 之上（紫）' : '在 φ 之下（青）'}；x² − x − 1 = ${fstr(r.residual)} ≠ 0。品红的腰 [1:1] 原地不动。`, `p² − pq − q² = ${sgnInt(r.gnorm)}: ${r.above ? 'above φ (violet)' : 'below φ (cyan)'}; x² − x − 1 = ${fstr(r.residual)} ≠ 0. The magenta waist [1:1] stays put.`, `${r.above ? '阳' : '阴'}：离 φ 越来越近，余量 ${fstr(r.residual)} 永不为零；加法的腰在 [1:1] 一步冻结。`, `${r.above ? 'Yang' : 'Yin'}: ever closer to φ, the remainder ${fstr(r.residual)} never zero; the additive waist freezes at [1:1] in one step.`);
      }
      case 'cassini': {
        const r = m.row;
        if (r.k < 2) return LN('两条棱 u₀ = (1, 0)、u₁ = (0, 1) 是父母；中项从 (1, 1) 开始。', 'The two edges u₀ = (1, 0) and u₁ = (0, 1) are the parents; the mediants start at (1, 1).', '八分体的两条棱：阴与阳的起点。', 'The two edges of the octant: where yin and yang begin.');
        if (r.k >= 7) return LN(`5·13 − 8² = 65 − 64 = +1：Φ(8, 0, 0) = (−63/65, 16/65, 0, 0)，分母 65 = 5·13。`, `5·13 − 8² = 65 − 64 = +1: Φ(8, 0, 0) = (−63/65, 16/65, 0, 0), denominator 65 = 5·13.`, `Ω₆₄ 锁：8² = 64 加上卡西尼的一格就是 5·13 = 65。`, `The Ω₆₄ lock: 8² = 64 plus one Cassini cell is 5·13 = 65.`);
        return LN(`u${SUBN(r.k)} = (${r.a}, ${r.b})，‖u‖² = ${r.nrm}；最新的平行四边形面积 ${sgnInt(r.detPrev)} 格，${r.side > 0 ? '在黄金射线之上' : '在黄金射线之下'}。`, `u${SUBN(r.k)} = (${r.a}, ${r.b}), ‖u‖² = ${r.nrm}; the newest parallelogram has area ${sgnInt(r.detPrev)} cell, ${r.side > 0 ? 'above the golden ray' : 'below the golden ray'}.`, `${r.side > 0 ? '阳' : '阴'}：向量越来越长，张出的面积永远是一格。`, `${r.side > 0 ? 'Yang' : 'Yin'}: the vectors grow, the area they span stays one cell.`);
      }
      case 'zeck': {
        const c = m.counts;
        return LN(`长 ${m.N} 的字 ${c.all} 个，没有 11 的 ${c.valid} = ${Fsub(m.N + 2)} 个，这一层剪掉 ${c.cut} 个 11（品红）。`, `Of the ${c.all} words of length ${m.N}, ${c.valid} = ${Fsub(m.N + 2)} have no 11; ${c.cut} 11s are cut at this level (magenta).`, `${m.N} 个费米格：${c.valid} 种不相撞的占据，${c.cut} 次泡利碰撞被剪掉。`, `${m.N} fermion sites: ${c.valid} occupations without collision, ${c.cut} Pauli collisions cut.`);
      }
      default: {
        const B = m.B,
          pl = m.pull;
        const live = m.live,
          moved = cmp(pl.s, ZERO) > 0;
        /* [1:1] (n = 1) is degenerate: the squares already meet along edges at s = 0, and with one removed the two
           others share edge points while 0 ∈ [s − 1, s + 1], i.e. for s ≤ 1, and are apart for s > 1 */
        const tail = pl.blocked
          ? L(`；拉 B 沿 x 走到 s = ${B.sStar} 就碰到 C（品红）`, `; pulling B along x hits C at s = ${B.sStar} (magenta)`)
          : pl.apart
            ? B.n === 1
              ? L('；余下两方框已分开（初态非链环）', '; the two squares are apart (initial state not a link)')
              : L('；两环已分开', '; the two rings are apart')
            : B.n === 1 && moved
              ? L('；s ≤ 1 处两方框边仍相碰，s > 1 分开', '; edges still meet for s ≤ 1, apart for s > 1')
              : '';
        if (B.n === 1 && state.removed !== 'none' && !moved) return L(`拿掉 ${state.removed}：[1:1] 余下两方框在 s = 0 处边仍相碰，拉过 s > 1 即分开（初态非链环）。`, `${state.removed} removed: at s = 0 the remaining two [1:1] squares still meet along edges and separate for s > 1 (not a link).`);
        if (B.n === 1 && state.removed === 'none') return L(`[1:1]：三个正方形的边在 (0, 0, ±1) 等处相碰，还不是链环；短边² 4（边长 2）、跨边² 2（边长 √2），12 个顶点都在 R² = 2 上。`, `[1:1]: the edges of the three squares meet at (0, 0, ±1) and elsewhere, not yet a link; short² 4 (length 2), cross² 2 (length √2), all 12 vertices on R² = 2.`);
        if (!moved && state.removed === 'none')
          return LN(`跨边² ${B.crossD}，短边² ${B.intraD}，差 ${sgnInt(B.diff)} = 2(−1)${sp('n')}；12 个顶点都在 R² = ${B.R2} 上${tail}。`, `cross² ${B.crossD}, short² ${B.intraD}, difference ${sgnInt(B.diff)} = 2(−1)${sp('n')}; all 12 vertices on R² = ${B.R2}${tail}.`, `笼在呼吸：${sgnInt(B.diff)}，永远差一点成为正二十面体${tail}。`, `The cage breathes: ${sgnInt(B.diff)}, always just short of a regular icosahedron${tail}.`);
        if (moved) {
          const who = ['A', 'B', 'C'][pl.mover],
            r2 = `[${fstr(live.r2Min)}, ${fstr(live.r2Max)}]`,
            d2 = `[${fstr(live.crossMin)}, ${fstr(live.crossMax)}]`;
          return LN(
            `${who} 平移 s = ${fstr(pl.s)}：顶点 r² ∈ ${r2}（${live.offCount} 个顶点离开 R² = ${B.R2}）；跨边 d² ∈ ${d2}（s = 0 时跨边² ${B.crossD}、短边² ${B.intraD}）${tail}。`,
            `${who} shifted by s = ${fstr(pl.s)}: vertex r² ∈ ${r2} (${live.offCount} vertices off R² = ${B.R2}); cross-edge d² ∈ ${d2} (at s = 0: cross² ${B.crossD}, short² ${B.intraD})${tail}.`,
            `${who} 移开 s = ${fstr(pl.s)}：${live.offCount}/${live.vertsCount} 个顶点离开外接球，r² ∈ ${r2}，跨边 d² ∈ ${d2}${tail}。`,
            `${who} moved by s = ${fstr(pl.s)}: ${live.offCount}/${live.vertsCount} vertices off the circumsphere, r² ∈ ${r2}, cross-edge d² ∈ ${d2}${tail}.`
          );
        }
        return LN(
          `拿掉 ${state.removed}：余下 ${live.vertsCount} 个顶点都在 R² = ${B.R2} 上；${live.crossCount} 条跨边² ${B.crossD}，${live.intraCount} 条短边² ${B.intraD}。`,
          `${state.removed} removed: the remaining ${live.vertsCount} vertices on R² = ${B.R2}; ${live.crossCount} cross edges² ${B.crossD}, ${live.intraCount} short edges² ${B.intraD}.`,
          `拿掉 ${state.removed}：余下两环仍在同一个外接球上，可以拉开。`,
          `${state.removed} removed: the other two rings stay on one circumsphere and can be pulled apart.`
        );
      }
    }
  }
  function legendItems() {
    const s = state.scene,
      M = state.lens;
    if (s === 'phyllo') return [['mg', M ? L('死晶体辐条', 'dead-crystal spokes') : L('辐条 n → n + q', 'spokes n → n + q')], ['cy', L('螺旋族一', 'spiral family one')], ['vi', L('螺旋族二', 'spiral family two')], ['am', L('最新的一片', 'newest seed')]];
    if (s === 'throat') return [['cy', M ? L('阴：在 φ 之下', 'yin: below φ') : L('在 φ 之下', 'below φ')], ['vi', M ? L('阳：在 φ 之上', 'yang: above φ') : L('在 φ 之上', 'above φ')], ['mg', L('冻结的腰 [1:1]', 'frozen waist [1:1]')], ['am', L('当前一步', 'current step')]];
    if (s === 'cassini') return [['cy', L('中项与 +1 格', 'mediants and +1 cells')], ['mg', L('−1 格', '−1 cells')], ['vi', L('黄金射线 · 折叠', 'golden ray · fold')], ['am', L('当前向量', 'current vector')]];
    if (s === 'zeck') return [['cy', M ? L('占据的费米格 · k 的路径', 'occupied sites · path of k') : L('1 · k 的路径', '1s · path of k')], ['mg', M ? L('泡利碰撞 11', 'Pauli collision 11') : L('剪掉的 11', 'cut 11s')], ['am', L('当前深度', 'current depth')]];
    const hit = pullOf(nOf(state.ts.borro), state.removed, state.pull).blocked;
    return [['cy', L('短边² 4F' + sb('n') + '²', 'short edges² 4F' + sb('n') + '²')], ['vi', L('跨边 · 顶点', 'cross edges · vertices')], ...(hit ? [['mg', L('碰撞', 'contact')]] : []), ['am', L('当前阶 n', 'current order n')]];
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    switch (state.scene) {
      case 'phyllo': {
        const ph = m.ph,
          a = alphaText(state.alpha);
        return {
          long: [
            `穹顶上第 n 片原基转过 n·α 圈、离顶点 √(n/377)。α = ${a} 时第 n 片与第 n + ${ph.q} 片落在同一条射线上。点的颜色是它最近邻的序号差：品红 = ${ph.q}（辐条），青、紫 = 两族螺旋。点 1/4、3/8 看辐条立刻长满，点 21/34 看螺旋在里、辐条在外。虚线是每四分之一圈放大 1.35 倍的鹦鹉螺式曲线，不是黄金螺线。`,
            `The n-th primordium on the dome has turned n·α and sits √(n/377) from the apex. At α = ${a}, seeds n and n + ${ph.q} lie on one ray. A seed is coloured by the index difference to its nearest neighbour: magenta = ${ph.q} (a spoke), cyan and violet = the two spiral families. Click 1/4 or 3/8 and spokes fill the dome at once; click 21/34 and spirals stay inside while spokes take the outside. The dashed curve grows 1.35 times per quarter turn, nautilus-like, not a golden spiral.`
          ],
          fig: [`α = ${a}：螺旋 ${ph.famA || '—'}、${ph.famB || '—'} 在里，${ph.q} 条品红辐条在外。`, `α = ${a}: spirals ${ph.famA || '—'} and ${ph.famB || '—'} inside, ${ph.q} magenta spokes outside.`]
        };
      }
      case 'throat':
        return {
          long: [
            '底面是凯莱圆：射影点 [p:q] 画在 2·atan(p/q) 处，[1:0] 在左、[1:1] 在顶上。从 [1:0] 出发，每一步 [p:q] ↦ [p + q : p] 抬高一层：1、2、3/2、5/3、8/5、13/8 在虚线（黄金方向）两侧来回跳，紫的在 φ 之上，青的在 φ 之下，永远落不到虚线上。品红的柱从不动点 [1:1]（κ* = 1/2）出发：加法腰 κ ↦ 1 − κ 一步就停在原处。',
            'The floor is the Cayley circle: the projective point [p:q] is drawn at 2·atan(p/q), [1:0] on the left and [1:1] at the top. From [1:0] each step [p:q] ↦ [p + q : p] climbs one level: 1, 2, 3/2, 5/3, 8/5, 13/8 jump back and forth across the dashed golden direction, violet above φ, cyan below, never landing on it. The magenta column starts at the fixed point [1:1] (κ* = 1/2): the additive waist κ ↦ 1 − κ stays put in one step.'
          ],
          fig: ['13/8 在 φ 之上，x² − x − 1 = 1/64；品红的腰 [1:1] 一步冻结。', '13/8 is above φ, x² − x − 1 = 1/64; the magenta waist [1:1] freezes in one step.']
        };
      case 'cassini':
        return {
          long: [
            '地板的一格是 1/8。从两条棱 (1, 0)、(0, 1) 出发，每个新向量是前两个之和：(1, 1)、(1, 2)、(2, 3)、(3, 5)、(5, 8)、(8, 13)，在紫色的黄金射线两侧交替。相邻两个向量张成的平行四边形面积总是一格（青 +1，品红 −1）。范数 2、5、13 点亮后排六个素数里的三个，3、7、11 永远不亮。最后一步 5·13 − 8² = 65 − 64 = +1：墙上的紫点是 (8, 0, 0) 的凯莱折叠 (−63/65, 16/65, 0, 0)。',
            'One floor cell is 1/8. From the two edges (1, 0) and (0, 1) every new vector is the sum of the last two: (1, 1), (1, 2), (2, 3), (3, 5), (5, 8), (8, 13), alternating across the violet golden ray. Every parallelogram of two neighbouring vectors has area exactly one cell (cyan +1, magenta −1). The norms 2, 5, 13 light three of the six primes at the back; 3, 7, 11 never light. The last step is 5·13 − 8² = 65 − 64 = +1: the violet point on the wall is the Cayley fold (−63/65, 16/65, 0, 0) of (8, 0, 0).'
          ],
          fig: ['5·13 − 8² = 65 − 64 = +1；素数 2、5、13 亮，3、7、11 不亮；(8, 0, 0) 折到 (−63/65, 16/65, 0, 0)。', '5·13 − 8² = 65 − 64 = +1; primes 2, 5, 13 lit, 3, 7, 11 dark; (8, 0, 0) folds to (−63/65, 16/65, 0, 0).']
        };
      case 'zeck':
        return {
          long: [
            '树的每一层多读一格（55、34、21、…），向下长到第 N 层。一个 1 后面再接 1 就被剪掉（品红短枝），所以每层只剩 2、3、5、8、13、21、…个字。顶上的九格是 k 的齐肯多夫码：青的是 1，品红的是 1 的邻格，那里放 1 就成了 11。青色的路径是 k 的码在树上的前 N 格。',
            'Each level of the tree reads one more slot (55, 34, 21, …) down to level N. A 1 followed by a 1 is cut (magenta stubs), so only 2, 3, 5, 8, 13, 21, … words remain per level. The nine slots on top are the Zeckendorf code of k: cyan for a 1, magenta for a neighbour of a 1, where a 1 would make 11. The cyan path is the first N slots of the code of k in the tree.'
          ],
          fig: ['每层 2、3、5、8、13、21 个字，品红的 11 被剪掉；64 = 55 + 8 + 1。', '2, 3, 5, 8, 13, 21 words per level, the magenta 11s cut; 64 = 55 + 8 + 1.']
        };
      default: {
        /* the live cage: order n, removed rectangle and pull, so the free-play note matches the stage */
        const B = m.B,
          pl = m.pull,
          live = m.live,
          rm = state.removed,
          moved = cmp(pl.s, ZERO) > 0,
          who = ['A', 'B', 'C'][pl.mover],
          tag = '[' + B.a + ':' + B.b + ']',
          r2 = '[' + fstr(live.r2Min) + ', ' + fstr(live.r2Max) + ']',
          d2 = '[' + fstr(live.crossMin) + ', ' + fstr(live.crossMax) + ']';
        if (B.n === 1) {
          /* [1:1]: the squares already meet at s = 0 (pl.blocked keeps s at 0 while all three stay) */
          if (rm === 'none')
            return {
              long: ['[1:1] 三个互相垂直的正方形：边在 (0, 0, ±1) 等处已相碰，不是链环；短边² 4、跨边² 2，12 个顶点都在 R² = 2 上。拿掉一个并拉过 s > 1，余下两个方框即分开。', '[1:1] three mutually perpendicular squares: their edges already meet at (0, 0, ±1) and elsewhere, not a link; short² 4, cross² 2, all 12 vertices on R² = 2. Remove one and pull past s > 1 so the other two squares separate.'],
              fig: ['[1:1]：s = 0 处边已相碰，非链环；短边² 4，跨边² 2，12 个顶点在 R² = 2 上。', '[1:1]: edges already meet at s = 0, not a link; short² 4, cross² 2, 12 vertices on R² = 2.']
            };
          if (!moved)
            return {
              long: ['[1:1] 已拿掉 ' + rm + '：余下 8 个顶点仍在 R² = 2 上，两方框在 s = 0 处边仍相碰（初态非链环），拉过 s > 1 即分开。', '[1:1] with ' + rm + ' removed: the remaining 8 vertices lie on R² = 2; at s = 0 the two squares still meet along edges (not a link) and separate for s > 1.'],
              fig: ['[1:1] 拿掉 ' + rm + '（s = 0）：8 个顶点在 R² = 2 上，边仍相碰，s > 1 分开。', '[1:1], ' + rm + ' removed (s = 0): 8 vertices on R² = 2, edges still meet, apart for s > 1.']
            };
          if (!pl.apart)
            return {
              long: ['[1:1] 拿掉 ' + rm + '，' + who + ' 平移 s = ' + fstr(pl.s) + '：余下 8 个顶点 r² ∈ ' + r2 + '（' + live.offCount + ' 个顶点离开 R² = 2），s ≤ 1 处两方框边仍相碰，s > 1 分开（初态非链环）。', '[1:1], ' + rm + ' removed, ' + who + ' shifted by s = ' + fstr(pl.s) + ': 8 vertices at r² ∈ ' + r2 + ' (' + live.offCount + ' vertices off R² = 2); edges still meet for s ≤ 1 and separate for s > 1 (not a link).'],
              fig: ['[1:1] 拿掉 ' + rm + '，s = ' + fstr(pl.s) + '：8 个顶点 r² ∈ ' + r2 + '，边仍相碰（s > 1 分开）。', '[1:1], ' + rm + ' removed, s = ' + fstr(pl.s) + ': 8 vertices at r² ∈ ' + r2 + ', edges still meet (apart for s > 1).']
            };
          return {
            long: ['[1:1] 拿掉 ' + rm + '，' + who + ' 拉开 s = ' + fstr(pl.s) + '：余下两方框已分开（初态非链环），8 个顶点 r² ∈ ' + r2 + '（' + live.offCount + ' 个顶点离开 R² = 2）。', '[1:1], ' + rm + ' removed, ' + who + ' pulled to s = ' + fstr(pl.s) + ': the remaining two squares are apart (initial state not a link), 8 vertices at r² ∈ ' + r2 + ' (' + live.offCount + ' vertices off R² = 2).'],
            fig: ['[1:1] 拿掉 ' + rm + '，s = ' + fstr(pl.s) + '：余下两方框已分开，8 个顶点 r² ∈ ' + r2 + '。', '[1:1], ' + rm + ' removed, s = ' + fstr(pl.s) + ': remaining two squares apart, 8 vertices at r² ∈ ' + r2 + '.']
          };
        }
        if (rm === 'none' && !moved)
          return {
            long: [
              `${tag} = [${Fsub(B.n)} : ${Fsub(B.n + 1)}]：三个互相垂直的矩形，12 个顶点都在半径平方 R² = ${B.R2} = ${Fsub(2 * B.n + 1)} 的球面上。青色的短边距离平方是 4·${B.a}² = ${B.intraD}，紫色的跨边是 ${B.b}² + ${B.a}² + ${B.c}² = ${B.crossD}，两者之差 ${sgnInt(B.diff)} 在 ±2 之间交替，永远不为零，所以笼永远差一点成为正二十面体。三个都在时，把 B 沿 x 拉开走 s = ${B.sStar} = ${Fsub(B.n - 1)} 就碰到 C（品红）；拿掉一个，另两个可以分开。`,
              `${tag} = [${Fsub(B.n)} : ${Fsub(B.n + 1)}]: three mutually perpendicular rectangles, all 12 vertices on the sphere R² = ${B.R2} = ${Fsub(2 * B.n + 1)}. The cyan short edge has squared length 4·${B.a}² = ${B.intraD}, the violet cross edge ${B.b}² + ${B.a}² + ${B.c}² = ${B.crossD}; their difference ${sgnInt(B.diff)} alternates between ±2 and is never zero, so the cage is always just short of a regular icosahedron. With all three, pulling B along x by s = ${B.sStar} = ${Fsub(B.n - 1)} hits C (magenta); remove one and the other two come apart.`
            ],
            fig: [`${tag}：跨边² ${B.crossD}，短边² ${B.intraD}，差 ${sgnInt(B.diff)}；12 个顶点在 R² = ${B.R2} 上。`, `${tag}: cross² ${B.crossD}, short² ${B.intraD}, difference ${sgnInt(B.diff)}; 12 vertices on R² = ${B.R2}.`]
          };
        if (rm === 'none')
          return {
            long: [
              tag + ' 三个矩形都在，' + who + ' 沿轴拉到 s = ' + fstr(pl.s) + (pl.blocked ? '（在 s = ' + B.sStar + ' 碰到 C，品红）' : '（碰撞在 s = ' + B.sStar + '）') + '：12 个顶点 r² ∈ ' + r2 + '（' + live.offCount + ' 个顶点离开 R² = ' + B.R2 + '），跨边 d² ∈ ' + d2 + '，短边² ' + B.intraD + '。',
              tag + ' all three rectangles, ' + who + ' pulled to s = ' + fstr(pl.s) + (pl.blocked ? ' (hits C at s = ' + B.sStar + ', magenta)' : ' (contact at s = ' + B.sStar + ')') + ': 12 vertices at r² ∈ ' + r2 + ' (' + live.offCount + ' vertices off R² = ' + B.R2 + '), cross d² ∈ ' + d2 + ', short² ' + B.intraD + '.'
            ],
            fig: [tag + '，s = ' + fstr(pl.s) + (pl.blocked ? '（碰到 C）' : '') + '：12 个顶点 r² ∈ ' + r2 + '，跨边 d² ∈ ' + d2 + '。', tag + ', s = ' + fstr(pl.s) + (pl.blocked ? ' (hits C)' : '') + ': 12 vertices at r² ∈ ' + r2 + ', cross d² ∈ ' + d2 + '.']
          };
        if (!moved)
          return {
            long: [
              tag + ' 已拿掉 ' + rm + '（s = 0）：余下 8 个顶点仍在 R² = ' + B.R2 + ' 上，' + live.crossCount + ' 条跨边² ' + B.crossD + '、' + live.intraCount + ' 条短边² ' + B.intraD + '；博罗米恩锁解开，两环可拉开。',
              tag + ' with ' + rm + ' removed (s = 0): the remaining 8 vertices lie on R² = ' + B.R2 + ', with ' + live.crossCount + ' cross edges² ' + B.crossD + ' and ' + live.intraCount + ' short edges² ' + B.intraD + '; the Borromean lock opens and the two rings can separate.'
            ],
            fig: [tag + ' 拿掉 ' + rm + '（s = 0）：8 个顶点在 R² = ' + B.R2 + ' 上，两环可拉开。', tag + ', ' + rm + ' removed (s = 0): 8 vertices on R² = ' + B.R2 + ', two rings free to separate.']
          };
        return {
          long: [
            tag + ' 拿掉 ' + rm + '，' + who + ' 拉开 s = ' + fstr(pl.s) + '：' + (pl.apart ? '余下两环已分开' : '余下两环正沿轴拉开') + '，8 个顶点 r² ∈ ' + r2 + '（' + live.offCount + ' 个顶点离开 R² = ' + B.R2 + '），跨边 d² ∈ ' + d2 + '。',
            tag + ', ' + rm + ' removed, ' + who + ' pulled to s = ' + fstr(pl.s) + ': ' + (pl.apart ? 'the remaining two rings are apart' : 'pulling the two rings apart') + ', 8 vertices at r² ∈ ' + r2 + ' (' + live.offCount + ' vertices off R² = ' + B.R2 + '), cross d² ∈ ' + d2 + '.'
          ],
          fig: [tag + ' 拿掉 ' + rm + '，s = ' + fstr(pl.s) + '：' + (pl.apart ? '余下两环已分开' : '两环拉开中') + '，8 个顶点 r² ∈ ' + r2 + '。', tag + ', ' + rm + ' removed, s = ' + fstr(pl.s) + ': ' + (pl.apart ? 'remaining two rings apart' : 'pulling apart') + ', 8 vertices at r² ∈ ' + r2 + '.']
        };
      }
    }
  }
  const kept = (html) => html.replace(/(^|[\s(])((?:&lt;|&gt;|[=≈≥≤<>]) [−+]?\d[\d./]*)/g, '$1<span class="nb">$2</span>').replace(/ℚ/g, '<span class="nm">ℚ</span>');
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const pill = {
      phyllo: () => ['α', alphaText(state.alpha)],
      throat: () => {
        const r = m.row || m.last;
        return ['[p:q]', `[${r.p}:${r.q}]`];
      },
      cassini: () => ['det', m.row.k >= 1 ? sgnInt(m.row.detPrev) : '—'],
      zeck: () => ['k', String(state.k)],
      borro: () => ['[a:b]', `[${m.B.a}:${m.B.b}]`]
    }[state.scene]();
    $('scenePill').innerHTML = `${pill[0]} <strong>${pill[1]}</strong>`;
    $('keyPill').innerHTML = `${L('透镜', 'Lens')} <strong>${state.lens ? 'MODEL' : 'LEAN ✓ / NUM'}</strong>`;
  }

  /* ---------- labels on the stage ---------- */
  function sideTag(key, at, html, cls, side, gap = 8, dy = 0) {
    const c = `${cls} k-${key}`;
    sc.tag(key, at, html, c, { occlude: false, dy });
    const el = stage.querySelector(`.tags .tag.k-${key}`),
      w = el ? el.getBoundingClientRect().width : 60;
    sc.tag(key, at, html, c, { occlude: false, dx: side * (w / 2 + gap), dy });
  }
  const screenSide = (p) => (dot(p, cam.R) < 0 ? -1 : 1);
  const narrow = () => stage.clientWidth < 520;
  function tags(m) {
    if (TRV.thumbMode) return;
    const s = state.scene,
      lens = state.lens;
    if (s === 'phyllo') {
      const ph = m.ph,
        rimAt = (n) => dome3([ph.xs[n], ph.ys[n]], 0.02);
      const newest = rimAt(m.N);
      sideTag('newest', newest, `N = ${m.N}`, 'raw backed small c-ik', screenSide(newest), 14, -6);
      if (ph.spokeOn && ph.locked) {
        let n = m.N;
        while (n > 1 && ph.off(n) !== ph.q) n--;
        const at = rimAt(n);
        sideTag('spokes', at, LN(`${ph.q} 条辐条`, `${ph.q} spokes`, `死晶体 · ${ph.q}`, `dead crystal · ${ph.q}`), 'raw backed c-mg', screenSide(at), 12, 10);
      }
      const famTag = (d, key, cls) => {
        if (!d) return;
        const runs = familyRuns(ph, d);
        if (!runs.length) return;
        const run = runs.reduce((a, b) => (b.length > a.length ? b : a)),
          n = run[Math.floor(run.length * 0.55)];
        const at = rimAt(n);
        sideTag(key, at, `${d}`, `raw backed ${cls}`, screenSide(at), 10, 0);
      };
      famTag(ph.famA, 'famA', 'c-cy');
      famTag(ph.famB, 'famB', 'c-vi');
      if (!narrow()) sideTag('naut', add(nautC(), [0, 0, 0.05]), LN('1.35× / ¼ 圈 ≠ φ', '1.35× per ¼ turn ≠ φ', '鹦鹉螺式 1.35 ≠ φ', 'nautilus-like 1.35 ≠ φ'), 'raw backed small c-dm', 1, 6, 18);
    } else if (s === 'throat') {
      const top = TOWER_MAX * TOWER_DZ;
      sideTag('gold', towerPt(GOLD_ANG, top + 0.14), LN('φ 方向（无理）', 'φ direction (irrational)', 'φ：永远到不了', 'φ: never reached'), 'raw backed small c-ik', 1, 8, -4);
      sideTag('waist', towerPt(PI / 2, top), LN('[1:1] κ = 1/2', '[1:1] κ = 1/2', '冻结的腰', 'frozen waist'), 'raw backed small c-mg', screenSide(towerPt(PI / 2, top)), 10, -6);
      sideTag('start', towerPt(PI, 0), '[1:0] · κ = 0', 'raw backed small c-vi', screenSide(towerPt(PI, 0)), 10, 10);
      const r = m.row || m.last,
        at = towerPt(r.ang, r.n * TOWER_DZ);
      if (r.n >= 1) sideTag('cur', at, r.q ? `[${r.p}:${r.q}] · ${fstr(r.residual)}` : `[${r.p}:${r.q}]`, `raw backed ${r.above ? 'c-vi' : 'c-cy'}`, r.above ? -1 : 1, 16, 0);
    } else if (s === 'cassini') {
      const k = m.row.k;
      for (let j = 2; j <= k; j++) {
        const at = latP(U[j], 0.02),
          c = cassiniAt(j);
        const html = j === k ? `(${c.a}, ${c.b}) · ${c.nrm}` : `${c.nrm}`;
        if (j === k || !narrow()) sideTag(`tip${j}`, at, html, `raw backed ${j === k ? '' : 'small '}c-cy`, c.side > 0 ? -1 : 1, 10, 0);
      }
      SIX.forEach((pr, i) => sc.tag(`lamp${pr}`, add(LAMP(i), [0, 0, 0.09]), String(pr), `raw small ${m.row.lit.includes(pr) ? 'c-cy' : 'c-dm'}`, { occlude: false, dy: -8 }));
      sideTag('goldRay', [1.74 / PHI, 1.74, 0.02], 'y = φx', 'raw backed small c-vi', 1, 8, 0);
      if (k >= 1) {
        const a = latP(U[k - 1]),
          b = latP(U[k]),
          mid = scale(add(a, b), 0.5),
          d = cassiniAt(k - 1).det;
        sideTag('area', mid, LN(`面积 ${sgnInt(d)}`, `area ${sgnInt(d)}`, `一格 ${sgnInt(d)}`, `one cell ${sgnInt(d)}`), `raw backed small ${d > 0n ? 'c-cy' : 'c-mg'}`, 1, 18, 12);
      }
      if (k >= 7) sideTag('lock', [fval(LOCK.x), 0, -fval(LOCK.w)], LN('Φ(8, 0, 0) = (−63/65, 16/65, 0, 0)', 'Φ(8, 0, 0) = (−63/65, 16/65, 0, 0)', 'Ω₆₄ 锁 · 65 = 5·13', 'Ω₆₄ lock · 65 = 5·13'), 'raw backed small c-vi', 1, 14, -8);
    } else if (s === 'zeck') {
      const z = m.z;
      for (let i = 0; i < 9; i++) sc.tag(`slot${i}`, [regX(i), 0, REG_Z - 0.17], String(SLOTS[i]), `raw small ${z.bits[i] ? 'c-cy' : 'c-dm'}`, { occlude: false });
      sideTag('kcode', [regX(8), 0, REG_Z], `k = ${z.k} ↔ ${z.bits.join('')}`, 'raw backed c-cy', 1, 18, 0);
      for (let n = 1; n <= m.N; n++) {
        if (narrow() && n < m.N && n % 2) continue;
        sc.tag(`lv${n}`, [-1.4, 0, TREE_TOP - n * TREE_DZ], `${TREE.levels[n].length}`, `raw small ${n === m.N ? 'c-cy' : 'c-dm'}`, { occlude: false });
      }
      if (m.counts.cut) {
        const c = TREE.cut[m.N][TREE.cut[m.N].length - 1],
          a = nodeP(c.parent);
        sideTag('cut', [a[0] + 0.05, 0, a[2] - TREE_DZ * 0.62], LN(`11 ✕ ${m.counts.cut}`, `11 ✕ ${m.counts.cut}`, `泡利 ✕ ${m.counts.cut}`, `Pauli ✕ ${m.counts.cut}`), 'raw backed small c-mg', 1, 10, 10);
      }
    } else {
      const B = m.B,
        { R, VV, gone } = borroPts(m);
      /* each name at the vertex of its rectangle (A: (0, −a, −b), B: (b, 0, −a), C: (−a, b, 0)) */
      [3, 6, 9].forEach((vi, r) => {
        const nm = 'ABC'[r];
        if (r !== gone) sideTag(`name${nm}`, VV[vi], nm, 'raw backed c-ik', screenSide(VV[vi]), 10, 0);
      });
      if (gone !== 0) sideTag('short', scale(add(VV[0], VV[1]), 0.5), `d² = 4·${B.a}² = ${B.intraD}`, 'raw backed small c-cy', 1, 12, -10);
      const [i, j] = B.cross.find(([x, y]) => Math.floor(x / 4) !== gone && Math.floor(y / 4) !== gone) || B.cross[0];
      const mid = scale(add(VV[i], VV[j]), 0.5);
      if (!m.pull.blocked && cmp(m.pull.s, ZERO) === 0) sideTag('crossE', mid, `d² = ${B.crossD}`, 'raw backed small c-vi', screenSide(mid), 10, 8);
      if (m.pull.contact) sideTag('contact', scale(m.pull.contact, 1 / R), B.n === 1 ? L('边已相碰 · 非链环 · s = 0', 'edges meet · not a link · s = 0') : LN(`碰到 C · s = ${B.sStar}`, `hits C · s = ${B.sStar}`, `分不开 · s = ${B.sStar}`, `inseparable · s = ${B.sStar}`), 'raw backed small c-mg', -1, 12, 10);
      sideTag('radius', [0.72, -0.72, -0.2], `R² = ${B.R2}`, 'raw backed small c-dm', 1, 6, 0);
    }
  }
  /** Labels keep near their anchors and stay off the title, the legend, the handle and each other. */
  function fitLabels(keep = []) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), ...Array.from($('legend')?.children || []), handle].filter((el) => !el.hidden && el.getClientRects().length && getComputedStyle(el).display !== 'none').map((el) => el.getBoundingClientRect());
    for (const [x, y, h] of keep) occupied.push({ left: bounds.left + x - h, right: bounds.left + x + h, top: bounds.top + y - h, bottom: bounds.top + y + h });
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
        rows = 2 * Math.ceil(Math.min(bounds.height, 160) / row);
      let best = null;
      for (let k = 0; k <= cols; k++) {
        const sx = Math.ceil(k / 2) * STEP_X * (k % 2 ? -1 : 1),
          extra = sx === 0 ? 0 : 0.5;
        if (abs(sx) > 120) break;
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

  /* ---------- the stage, frame by frame ---------- */
  /** The world point of the amber handle for a rail value v of the scene. */
  function handleWorld(v) {
    const t = clamp(v, 0, RAILS[state.scene].max);
    switch (state.scene) {
      case 'phyllo': {
        const N = growN(t);
        return dome3(seedXY(N, state.alpha.p, state.alpha.q), 0.02);
      }
      case 'throat': {
        const i = Math.min(Math.floor(t + 1e-9), TOWER_MAX),
          f = t - i;
        if (f < 1e-9 || i >= TOWER_MAX) return towerPt(throatAt(i).ang, i * TOWER_DZ);
        return towerPt(lerp(throatAt(i).ang, throatAt(i + 1).ang, f), (i + f) * TOWER_DZ);
      }
      case 'cassini': {
        const i = Math.min(Math.floor(t + 1e-9), 7),
          f = t - i;
        const a = latP(U[i], 0.01);
        return f < 1e-9 || i >= 7 ? a : add(scale(a, 1 - f), scale(latP(U[i + 1], 0.01), f));
      }
      case 'zeck': {
        const N = Math.round(t) + 1,
          nd = pathNode(state.k, N);
        return nd ? add(nodeP(nd), [0, -0.02, 0]) : [0, 0, TREE_TOP];
      }
      default: {
        const n = nOf(t),
          B = borroAt(n),
          R = Math.sqrt(Number(B.R2));
        return [0, Number(B.a) / R, Number(B.b) / R];
      }
    }
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    sc.begin();
    const s = state.scene;
    if (s === 'phyllo') drawPhyllo(m);
    else if (s === 'throat') drawThroat(m);
    else if (s === 'cassini') drawCassini(m);
    else if (s === 'zeck') drawZeck(m);
    else drawBorro(m);
    const here = handleWorld(state.ts[s]),
      fwd = add(here, scale(cam.D, 0.6));
    sc.bead(fwd, { color: P.amber, r: 6, key: 'current' });
    if (STILL) sc.ring(fwd, { color: P.amber, r: 11, normal: cam.D, key: 'stillHalo' });
    tags(m);
    sc.end();
    handle.hidden = STILL;
    const q = sc.p(here);
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels([[q[0], q[1], 18]]);
  }

  /* ---------- the strip ---------- */
  const PAD = [50, 14, 10, 22];
  function drawPlot(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot');
    if (!cv.clientWidth || !cv.clientHeight) return;
    const s = state.scene,
      titleEl = $('plotTitle'),
      meta = $('plotMeta');
    if (s === 'phyllo') {
      const { p, q } = state.alpha,
        K = 55;
      titleEl.textContent = L('转 k 步后离整圈还差多少（青）：有理 α 在 k = q 处恰好归零（品红）；黄金比的漂移（紫点）总在赫尔维茨下界（紫色虚线）之上', 'How far k turns are from a whole turn (cyan): a rational α hits exactly zero at k = q (magenta); the drift of the golden ratio (violet dots) stays above the Hurwitz bound (violet dashed line)');
      meta.textContent = `α = ${p}/${q}`;
      const g = kit.plot(cv, { x: [0, K + 1], y: [3e-3, 0.6], logY: true, pad: PAD });
      g.axes({ xTicks: [1, 5, 8, 13, 21, 34, 55].map((k) => [k, String(k)]), yTicks: [[0.005, '0.005'], [0.05, '0.05'], [0.5, '1/2']] });
      g.line(sample(120, (u) => {
        const k = 1 + u * K;
        return [k, 1 / (Math.sqrt(5) * k + 1)];
      }), P.violet, { width: 1.4, dash: [5, 4] });
      for (let k = 1; k <= K; k++) {
        const gk = k * PHI - Math.round(k * PHI);
        g.dot(k, abs(gk), P.violet, 1.8, { alpha: 0.7 });
      }
      for (let k = 1; k <= K; k++) {
        const r = (k * p) % q,
          d = Math.min(r, q - r) / q;
        if (d === 0) g.dot(k, 3.6e-3, P.magenta, 4.2);
        else g.dot(k, d, P.cyan, 2.6);
      }
    } else if (s === 'throat') {
      titleEl.textContent = L('蛛网图：y = 1 + 1/x 与 y = x，台阶绕着无理的交点转圈，永远踩不到它', 'Cobweb: y = 1 + 1/x and y = x; the staircase circles the irrational crossing and never steps on it');
      const r = m.row || m.last;
      meta.textContent = `[${r.p}:${r.q}]`;
      const g = kit.plot(cv, { x: [0.85, 2.15], y: [0.85, 2.15], pad: PAD });
      g.axes({ xTicks: [[1, '1'], [1.5, '3/2'], [2, '2']], yTicks: [[1, '1'], [1.5, '3/2'], [2, '2']] });
      g.line(sample(80, (u) => [0.85 + 1.3 * u, 0.85 + 1.3 * u]), P.ink, { width: 1, alpha: 0.6 });
      g.line(sample(120, (u) => {
        const x = 0.85 + 1.3 * u;
        return [x, 1 + 1 / x];
      }), P.violet, { width: 1.8 });
      g.vline(PHI, P.ink, { dash: [4, 4], alpha: 0.5 });
      const upto = Math.min(Math.floor(m.t + 1e-9), TOWER_MAX);
      for (let n = 1; n < upto; n++) {
        const x = fval(throatAt(n).x),
          y = fval(throatAt(n + 1).x),
          col = throatAt(n + 1).above ? P.violet : P.cyan;
        g.line([[x, x], [x, y], [y, y]], col, { width: 1.6 });
      }
      for (let n = 1; n <= upto; n++) {
        const x = fval(throatAt(n).x);
        g.dot(x, x, n === upto ? P.amber : throatAt(n).above ? P.violet : P.cyan, n === upto ? 4.5 : 3);
      }
    } else if (s === 'cassini') {
      titleEl.innerHTML = L('范数 ‖u<sub>k</sub>‖² 越来越大（青），相邻两个向量张成的面积始终是 1（品红 −1、青 +1）', 'The norms ‖u<sub>k</sub>‖² grow (cyan); the area spanned by two neighbouring vectors is always 1 (magenta −1, cyan +1)');
      meta.textContent = `k = ${m.row.k}`;
      const g = kit.plot(cv, { x: [-0.4, 7.4], y: [0.6, 400], logY: true, pad: PAD });
      g.axes({ xTicks: range(8).map((k) => [k, String(k)]), yTicks: [[1, '1'], [13, '13'], [89, '89'], [233, '233']] });
      g.line(range(8).map((k) => [k, Number(cassiniAt(k).nrm)]), P.cyan, { width: 1.6 });
      for (let k = 0; k <= 7; k++) {
        g.dot(k, Number(cassiniAt(k).nrm), k === m.row.k ? P.amber : P.cyan, k === m.row.k ? 4.5 : 3);
        if (k < 7) g.dot(k + 0.5, 1, cassiniAt(k).det > 0n ? P.cyan : P.magenta, 3.4);
      }
      g.hline(1, P.ink, { alpha: 0.5, dash: [3, 4] });
    } else if (s === 'zeck') {
      titleEl.innerHTML = L('每层的字数：全部 2<sup>N</sup>（墨色）、没有 11 的 F<sub>N+2</sub>（青）、这一层剪掉的 11（品红）', 'Words per level: all 2<sup>N</sup> (ink), without 11 F<sub>N+2</sub> (cyan), the 11s cut at this level (magenta)');
      meta.textContent = `N = ${m.N}`;
      const g = kit.plot(cv, { x: [0.4, 9.6], y: [0.8, 700], logY: true, pad: PAD });
      g.axes({ xTicks: range(9).map((i) => [i + 1, String(i + 1)]), yTicks: [[1, '1'], [8, '8'], [21, '21'], [89, '89'], [512, '512']] });
      g.line(range(9).map((i) => [i + 1, 2 ** (i + 1)]), P.ink, { width: 1.2, alpha: 0.6, dash: [4, 3] });
      g.line(range(9).map((i) => [i + 1, levelCounts(i + 1).valid]), P.cyan, { width: 1.8 });
      for (let N = 1; N <= 9; N++) {
        const c = levelCounts(N);
        g.dot(N, c.valid, N === m.N ? P.amber : P.cyan, N === m.N ? 4.5 : 3);
        if (c.cut) g.dot(N, c.cut, P.magenta, 3);
      }
    } else {
      titleEl.innerHTML = L('s = 0 基准：跨边² − 短边² = 2(−1)<sup>n</sup>，在 ±2 之间呼吸，从不为零', 's = 0 reference: cross² − short² = 2(−1)<sup>n</sup>, breathing between ±2, never zero');
      meta.textContent = `n = ${m.n}`;
      const g = kit.plot(cv, { x: [0.4, 8.6], y: [-3, 3], pad: PAD });
      g.axes({ xTicks: range(8).map((i) => [i + 1, `[${Fn(i + 1)}:${Fn(i + 2)}]`]), yTicks: [[-2, '−2'], [0, '0'], [2, '+2']] });
      g.hline(0, P.ink, { alpha: 0.5 });
      for (let n = 1; n <= 8; n++) {
        const d = Number(borroAt(n).diff);
        g.rect(n - 0.22, 0, n + 0.22, d, n === m.n ? P.amber : d > 0 ? P.cyan : P.magenta, { alpha: n === m.n ? 0.9 : 0.6 });
      }
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  const ok = (b) => (b ? '<span class="nummark">✓</span>' : '✗');
  const ROW_CLASS = { 1: 'c', 2: 'v', 3: 'm', 4: 'c', 5: 'v' };
  function rows(list) {
    list.forEach(([label, value, cls], i) => {
      const j = i + 1;
      $(`ro${j}L`).innerHTML = label;
      put(`ro${j}`, value);
      $(`ro${j}Row`).className = `${cls || ROW_CLASS[j]} wide`;
    });
  }
  function readings(m) {
    const s = state.scene;
    if (s === 'phyllo') {
      const ph = m.ph,
        a = state.alpha,
        cf = ph.terms;
      rows([
        [L('转角 α', 'Turn α'), `α = ${a.p}/${a.q} · ${degText(a)}`, 'c'],
        [L('连分数与最佳逼近的分母', 'Continued fraction and best-approximation denominators'), `[${cf[0]}; ${cf.slice(1).join(', ')}] · ${ph.semis.filter((d) => d <= 89).join(', ')}${ph.semis.some((d) => d > 89) ? ', …' : ''}`, 'v'],
        [L('辐条：回到同一条射线', 'Spokes: back on one ray'), ph.spokeOn ? `${a.q} · ${a.p}/${a.q} − ${a.p} = 0 · ${L('锁住', 'locked')} ${ph.locked}/${m.N}` : L(`${m.N} 片内没有回到同一条射线：最小漂移 ${ph.minR}/${a.q}（k = ${ph.minK}）`, `no return within ${m.N}: least drift ${ph.minR}/${a.q} (k = ${ph.minK})`), 'm'],
        [L('两族螺旋（最近邻序号差）', 'Two spiral families (nearest-neighbour differences)'), ph.famA ? `${ph.famA}: ${ph.counts.get(ph.famA)} · ${ph.famB || '—'}${ph.famB ? ': ' + ph.counts.get(ph.famB) : ''}` : L('没有成族的螺旋', 'no spiral family'), 'c'],
        [L('鹦鹉螺式虚线（MODEL）', 'Nautilus-like dashed curve (MODEL)'), L(`每 ¼ 圈 ×1.35；黄金螺线 ×φ ${approx(PHI, 3)}`, `×1.35 per ¼ turn; golden spiral ×φ ${approx(PHI, 3)}`), 'i']
      ]);
      put('roKey', ph.spokeOn ? `${a.q}α − ${a.p} = 0` : `min |kα − j| = ${ph.minR}/${a.q}`);
      put('roKeySub', ph.spokeOn ? ' · a × b = 0' : ` · k ≤ ${m.N}`);
    } else if (s === 'throat') {
      const r = m.row || m.last;
      const xs = r.x ? `x = ${fstr(r.x)} ${relq(r.x, 4)}` : 'x = 1/0';
      rows([
        [L('第 n 步 [p:q] = [Fₙ₊₁ : Fₙ]', 'Step n: [p:q] = [Fₙ₊₁ : Fₙ]'), `n = ${r.n} · [${r.p}:${r.q}] · ${xs}`, 'c'],
        [L('黄金范数 p² − pq − q²', 'Golden norm p² − pq − q²'), `${int(r.p * r.p)} − ${int(r.p * r.q)} − ${int(r.q * r.q)} = ${sgnInt(r.gnorm)} · ${r.above ? L('在 φ 之上', 'above φ') : L('在 φ 之下', 'below φ')}`, r.above ? 'v' : 'c'],
        [L('加法腰 κ = 1 − κ', 'Additive waist κ = 1 − κ'), `κ = 1/2 · [1:1] ↦ [1:1] ${ok(WAIST.fixed)} · [2:1] ↦ [1:2]: κ 4/5 ↦ 1/5`, 'm'],
        [L('凯莱点 (X, Y) 与 κ', 'Cayley point (X, Y) and κ'), `(${fstr(r.X)}, ${fstr(r.Y)}) · κ = ${fstr(r.kappa)} · X² + Y² = 1 ${ok(r.unit)}`, 'c'],
        [L('这一步的跨度', 'Size of this step'), r.step ? `${fstr(r.x)} − ${fstr(throatAt(r.n - 1).x)} = ${fstr(r.step)}` : '—', 'v']
      ]);
      put('roKey', r.residual ? `x² − x − 1 = ${fstr(r.residual)}` : 'κ(1, 0) = 0');
      put('roKeySub', r.residual ? ` · ≠ 0` : ' · cayleyX = −1');
    } else if (s === 'cassini') {
      const r = m.row;
      rows([
        [L('当前向量 u_k 与范数', 'Current vector u_k and norm'), `u${SUBN(r.k)} = (${r.a}, ${r.b}, 0) · ‖u‖² = ${r.nrm}${r.k >= 2 ? ` = ${Fsub(2 * r.k - 1)}` : ''}`, 'c'],
        [L('相对黄金射线', 'Against the golden ray'), r.k >= 1 ? `${r.b}² − ${r.b}·${r.a} − ${r.a}² = ${sgnInt(r.b * r.b - r.a * r.b - r.a * r.a)} · ${r.side > 0 ? L('在上', 'above') : L('在下', 'below')}` : '—', 'v'],
        [L('点亮的素数', 'Primes lit'), `{${r.lit.join(', ') || '—'}} · ${L('不亮', 'dark')} {${SIX.filter((x) => !r.lit.includes(x)).join(', ')}}`, 'm'],
        [L('凯莱折叠 Φ(8, 0, 0)', 'Cayley fold Φ(8, 0, 0)'), `(${fstr(LOCK.w)}, ${fstr(LOCK.x)}, 0, 0) · 63² + 16² = 65² ${ok(LOCK.unit)} · 65 = 5·13 ${ok(LOCK.split[0])}`, 'c'],
        [L('四分深度', 'Quarter depth'), `quarterDepth(65, 1, 1, 1) = ${LOCK.depth} · 65 < 4${sp(LOCK.depth + 1)} ${ok(LOCK.sound)}`, 'v']
      ]);
      put('roKey', r.k >= 7 ? `5·13 − 8² = ${sgnInt(LOCK.det)}` : r.k >= 1 ? `det = ${sgnInt(r.detPrev)}` : 'det = —');
      put('roKeySub', r.k >= 7 ? ' · 65 − 64' : ` · (−1)${sp('k−1')}`);
    } else if (s === 'zeck') {
      const z = m.z,
        c = m.counts,
        nd = m.node;
      rows([
        [L('长 N 的字里没有 11 的', 'Words of length N without 11'), `N = ${m.N}: ${c.valid} = ${Fsub(m.N + 2)} ${ok(c.valid === c.fib)} · ${L('共', 'of')} ${c.all}`, 'c'],
        [L('这一层剪掉的 11', 'The 11s cut at this level'), `${c.cut}${m.N >= 2 ? ` = ${Fsub(m.N - 1)}` : ''} · ${c.valid} + ${c.cut} = 2 · ${TREE.levels[m.N - 1].length}`, 'm'],
        [L('k 的齐肯多夫码', 'Zeckendorf code of k'), `${z.k} = ${z.terms.join(' + ')} ↔ ${z.bits.join('')}`, 'c'],
        [L('自动机与反解', 'Automaton and inverse'), `${L('接受', 'accepts')} ${ok(z.ok)} · ${z.bits.join('')} → ${z.back} ${ok(z.back === z.k)}`, 'v'],
        [L('前 N 格与值域', 'First N slots and their values'), nd ? `${nd.bits.join('') || '∅'} · ${nd.lo}…${nd.hi}` : '—', 'v']
      ]);
      put('roKey', `${c.valid} = ${Fsub(m.N + 2)}`);
      put('roKeySub', ` · k = ${z.k} ↔ ${z.bits.join('')}`);
    } else {
      const B = m.B,
        pl = m.pull,
        live = m.live,
        moved = cmp(pl.s, ZERO) > 0;
      const pullOne =
        state.removed === 'none'
          ? L('[1:1] 三个都在：s = 0 处边已相碰，不是链环', '[1:1] all three: edges already meet at s = 0, not a link')
          : pl.apart
            ? L(`[1:1] 拿掉 ${state.removed}，拉开 s = ${fstr(pl.s)}：余下两方框已分开（初态边相碰，非链环）`, `[1:1] ${state.removed} removed, pulled s = ${fstr(pl.s)}: remaining two squares apart (initial edges met, not a link)`)
            : L(`[1:1] 拿掉 ${state.removed}，拉开 s = ${fstr(pl.s)}：两方框边仍相碰（s > 1 分开；初态非链环）`, `[1:1] ${state.removed} removed, pulled s = ${fstr(pl.s)}: edges still meet (apart for s > 1; initial state not a link)`);
      const pullText = pl.blocked ? L(`B 沿 x 拉到 s = ${B.sStar} = ${Fsub(B.n - 1)} 就碰到 C`, `B pulled along x hits C at s = ${B.sStar} = ${Fsub(B.n - 1)}`) : state.removed !== 'none' ? L(`拿掉 ${state.removed}，拉开 s = ${fstr(pl.s)}${pl.apart ? '，已分开' : ''}`, `${state.removed} removed, pulled s = ${fstr(pl.s)}${pl.apart ? ', apart' : ''}`) : L(`拉开 s = ${fstr(pl.s)}，碰撞在 s = ${B.sStar}`, `pulled s = ${fstr(pl.s)}, contact at s = ${B.sStar}`);
      rows([
        [L('短边²（同一矩形）', 'Short edge² (one rectangle)'), `4·${B.a}² = ${B.intraD} · ${live.intraCount} ${L('条', 'edges')} ${ok(live.intraAllEq)}`, 'c'],
        [
          L('跨边²（两个矩形之间）', 'Cross edge² (two rectangles)'),
          moved
            ? `s = ${fstr(pl.s)}: d² ∈ [${fstr(live.crossMin)}, ${fstr(live.crossMax)}] · ${live.crossCount} ${L(`条（s = 0：${B.crossD}）`, `edges (s = 0: ${B.crossD})`)}`
            : `${B.b}² + ${B.a}² + ${B.c}² = ${B.crossD} · ${live.crossCount} ${L('条', 'edges')} ${ok(live.crossAllEq)}`,
          'v'
        ],
        [
          L('外接球', 'Circumsphere'),
          live.allOnR2
            ? `R² = ${B.a}² + ${B.b}² = ${B.R2} = ${Fsub(2 * B.n + 1)} ${ok(B.R2 === B.fib2n1)} · ${live.vertsCount} ${L('个顶点', 'vertices')} ${ok(true)}`
            : `${L('基准', 'base')} R² = ${B.R2} = ${Fsub(2 * B.n + 1)} ${ok(B.R2 === B.fib2n1)} · s = ${fstr(pl.s)}: r² ∈ [${fstr(live.r2Min)}, ${fstr(live.r2Max)}]${L('（移出外接球）', ' (moved off R²)')}`,
          'i'
        ],
        [L('博罗米恩：拉开', 'Borromean: the pull'), B.n === 1 ? pullOne : pullText, 'm'],
        [
          L('跨边比短边', 'Cross edge over short edge'),
          moved
            ? `s = ${fstr(pl.s)}: √(${fstr(live.crossMin)}/${B.intraD})…√(${fstr(live.crossMax)}/${B.intraD}) · ${L(`s = 0 基准 √(${B.crossD}/${B.intraD})`, `s = 0 base √(${B.crossD}/${B.intraD})`)} ${approx(Math.sqrt(Number(B.crossD) / Number(B.intraD)), 5)}`
            : `√(${B.crossD}/${B.intraD}) ${approx(Math.sqrt(Number(B.crossD) / Number(B.intraD)), 5)} → 1`,
          'v'
        ]
      ]);
      put('roKey', `${B.crossD} − ${B.intraD} = ${sgnInt(B.diff)}`);
      put('roKeySub', ` · 2(−1)${sp(B.n)}`);
    }
    put('roNote', L(`${L(...SCENE_NAME[s][state.lens])}：读数由页面用整数与分数现算；画面里的位置是浮点。`, `${L(...SCENE_NAME[s][state.lens])}: readings computed by the page in integers and fractions; the positions in the picture are floating point.`));
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      phyllo: 'θₙ = n·α · ρₙ = √(n/377) · qα − p = 0 ⇒ a × b = 0',
      throat: '[p:q] ↦ [p + q : p] · p² − pq − q² = ±1 · κ ↦ 1 − κ',
      cassini: 'u<sub>k+1</sub> = u<sub>k</sub> + u<sub>k−1</sub> · det = (−1)<sup>k</sup> · 1 + 8² = 5·13',
      zeck: L('k = Σ Fᵢ，没有相邻的两项 · 字数 = F<sub>N+2</sub>', 'k = Σ Fᵢ, no two adjacent · words = F<sub>N+2</sub>'),
      borro: `(0, ±a, ±b), (±b, 0, ±a), (±a, ±b, 0) · Fₙ₊₁² + Fₙ² + Fₙ₋₁² − 4Fₙ² = 2(−1)ⁿ`
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(!!state.lens));
    syncControls();
  }
  let syncNotes = null;
  const paint = kit.painter(() => {
    const m = calc();
    hud(m);
    if (syncNotes) syncNotes(m);
    TRV.hudFit();
    drawStage(m);
    readings(m);
    drawPlot(m);
  }, [stage, $('plot')]);

  /* ---------- the rail ---------- */
  const playBtn = $('playBtn');
  let stopAt = null;
  const settled = (v) => (abs(v - Math.round(v)) < 1e-10 ? Math.round(v) : v);
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAILS.phyllo.rate,
    step: 1,
    max: RAILS.phyllo.max,
    t: STILLS.phyllo,
    format: (t) => {
      const v = settled(t),
        k = Math.round(v),
        f = !isWhole(v);
      switch (state.scene) {
        case 'phyllo':
          return f ? `N ${approx(growN(v), 0)}` : `N = ${growN(k)}`;
        case 'throat':
          return f ? `n ${approx(v, 2)}` : `n = ${k} · [${Fn(k + 1)}:${Fn(k)}]`;
        case 'cassini':
          return f ? `k ${approx(v, 2)}` : `k = ${k} · u${SUBN(k)}`;
        case 'zeck':
          return f ? `N ${approx(v + 1, 2)}` : `N = ${k + 1}`;
        default:
          return f ? `n ${approx(v + 1, 2)}` : `n = ${k + 1} · [${Fn(k + 1)}:${Fn(k + 2)}]`;
      }
    },
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      // a rail that counts comes to rest on a whole number
      if (!c.playing && abs(t - Math.round(t)) > 1e-9) {
        c.set(Math.round(t));
        return;
      }
      state.ts[state.scene] = settled(t);
      // a card plays from its start up to its still and parks there
      if (stopAt != null && c.playing && t >= stopAt - 1e-12) {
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
    const r = RAILS[state.scene];
    clock.rate = r.rate;
    clock.step = 1;
    $('now').step = '1';
    const at = Math.min(Math.round(state.ts[state.scene]), r.max);
    clock.setMax(r.max, true);
    clock.set(at, true);
    state.ts[state.scene] = at;
  }
  $('now').addEventListener('input', () => {
    const v = Math.round(clock.t);
    if (v !== clock.t) clock.set(v);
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
  /* a figure a chapter cites (?embed=1&preset=…) plays its card once the stage is half in view and pauses when it
     leaves; the first touch of the reader ends this for good */
  let bootIO = null;
  function bootAutoplay(target) {
    if (STILL || !TRV.figure || !window.IntersectionObserver) return;
    let started = false;
    bootIO = new IntersectionObserver(
      (entries) => {
        const inView = entries[entries.length - 1].intersectionRatio >= 0.5;
        if (inView && !started) {
          started = true;
          clock.set(0);
          stopAt = target;
          clock.play();
        } else if (!inView && clock.playing) clock.pause();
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
  document.querySelector('footer.rail').addEventListener('pointerdown', stopBootPlay, true);
  $('now').addEventListener(
    'pointerdown',
    () => {
      stopBootPlay();
      stopAt = null;
      clock.pause();
    },
    true
  );
  document.addEventListener(
    'keydown',
    (ev) => {
      if ([' ', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) stopBootPlay();
    },
    true
  );

  /* ---------- controls ---------- */
  let booting = true;
  function setScene(scene) {
    clock.pause();
    state.scene = scene;
    title.key = '';
    setRail();
  }
  function leave() {
    stopBootPlay();
    stopAt = null;
    cards.mark(null);
    clock.pause();
  }
  function aim(ms) {
    sc.view(camFor(state.scene, state.cam), STILL || booting ? 0 : ms);
  }
  /** A control of another card brings its scene to the stage (without playing it). */
  function goScene(scene) {
    if (state.scene === scene) return;
    setScene(scene);
    aim(600);
  }
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = v;
    aim(600);
    paint();
  });
  const alphaChips = kit.chips($('alphaChips'), 'alpha', (v) => {
    leave();
    const a = parseAlpha(v);
    state.alpha = { ...a, chip: v };
    goScene('phyllo');
    title.key = '';
    paint();
  });
  const sweep = $('alphaSweep');
  sweep.addEventListener('input', () => {
    leave();
    const m = Number(sweep.value),
      a = parseAlpha(`${m}/2000`),
      key = `${a.p}/${a.q}`;
    state.alpha = { ...a, chip: ALPHA_CHIPS.includes(key) ? key : null };
    goScene('phyllo');
    title.key = '';
    paint();
  });
  $('kSel').addEventListener('input', () => {
    leave();
    state.k = clamp(Math.round(Number($('kSel').value)), 1, 64);
    goScene('zeck');
    title.key = '';
    paint();
  });
  $('nFib').addEventListener('input', () => {
    leave();
    const n = clamp(Math.round(Number($('nFib').value)), 1, 8);
    state.ts.borro = n - 1;
    if (state.scene !== 'borro') goScene('borro');
    clock.set(n - 1);
    paint();
  });
  const removeChips = kit.chips($('removeChips'), 'remove', (v) => {
    leave();
    state.removed = v;
    goScene('borro');
    title.key = '';
    paint();
  });
  $('pull').addEventListener('input', () => {
    leave();
    state.pull = clamp(Math.round(Number($('pull').value)), 0, PULL_STEPS);
    goScene('borro');
    paint();
  });
  function syncControls() {
    alphaChips.set(state.alpha.chip, true);
    const m = Math.round((state.alpha.p / state.alpha.q) * 2000);
    if (document.activeElement !== sweep) sweep.value = String(m);
    $('alphaOut').textContent = `α = ${state.alpha.p}/${state.alpha.q}`;
    $('kSel').value = String(state.k);
    $('kOut').textContent = `k = ${state.k}`;
    const n = nOf(state.ts.borro);
    $('nFib').value = String(n);
    $('nOut').textContent = `n = ${n}`;
    removeChips.set(state.removed, true);
    $('pull').value = String(state.pull);
    const pl = pullOf(n, state.removed, state.pull);
    $('pullOut').textContent = pl.blocked && cmp(pl.req, pl.star) > 0 ? `s = ${fstr(pl.s)}${L(`（受阻，请求 ${fstr(pl.req)}）`, ` (blocked, req. ${fstr(pl.req)})`)}` : `s = ${fstr(pl.s)}`;
  }
  function setLens(v) {
    state.lens = v ? 1 : 0;
    title.key = '';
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
    const parked = STILL || TRV.reduceMotion || booting;
    state.ts[p.scene] = parked ? p.still : 0;
    setScene(p.scene);
    state.cam = 'front';
    camChips.set('front', true);
    aim(600);
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.figure && !STILL && !TRV.reduceMotion) bootAutoplay(p.still);
    paint();
  }
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  function writeNotes(m) {
    const n = noteOf(m),
      pair = shortNotes() ? n.fig : n.long;
    notesObj[CARD_OF[state.scene]] = pair;
    idlePair[0] = '自由探索：' + pair[0];
    idlePair[1] = 'Free play: ' + pair[1];
    return pair;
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
    const pair = writeNotes(m),
      key = (cards.current || 'idle') + '|' + state.scene + '|' + pair.join('|');
    if (key === noteKey) return;
    noteKey = key;
    cards.mark(cards.current);
  };

  /* ---------- the amber handle ---------- */
  const viewport = (p) => {
    const q = sc.p(p),
      b = $('cv').getBoundingClientRect();
    return { x: b.left + q[0], y: b.top + q[1], depth: q[2] };
  };
  handle.onpointerdown = (ev) => {
    if (ev.button !== 0 || STILL) return;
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
    // the whole step of the rail nearest the pointer, the present one before others at the same distance
    let best = clock.t,
      gap = Infinity;
    for (let k = 0; k <= clock.max; k++) {
      const p = sc.p(handleWorld(k)),
        d = hypot(p[0] - x, p[1] - y) + abs(clock.t - k) * 1e-4;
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

  /* ---------- the numbers of the drawer: computed once, when the page opens ---------- */
  const okm = (b) => (b ? '✓' : '✗');
  const NUMBERS = {
    phyllo: () =>
      ALPHA_CHIPS.map((c) => {
        const a = parseAlpha(c),
          ph = phylloAt(a.p, a.q, NMAX);
        return `${c}: ${a.q}·${c} − ${a.p} = 0, ${L('锁住', 'locked')} ${ph.locked}/${NMAX}${ph.famA ? `, ${L('螺旋', 'spirals')} ${ph.famA}${ph.famB ? '·' + ph.famB : ''}` : ''}`;
      }).join(L('；', '; ')),
    throat: () =>
      range(TOWER_MAX + 1)
        .map((n) => {
          const r = throatAt(n);
          return `[${r.p}:${r.q}] ${sgnInt(r.gnorm)}${r.residual ? ` (${fstr(r.residual)})` : ''}`;
        })
        .join(', ') + `${L('；凯莱点都在单位圆上 ', '; all Cayley points on the unit circle ')}${okm(range(TOWER_MAX + 1).every((n) => throatAt(n).unit))}${L('；[1:1] 是 κ ↦ 1 − κ 的不动点 ', '; [1:1] is the fixed point of κ ↦ 1 − κ ')}${okm(WAIST.fixed)}`,
    cassini: () =>
      range(7)
        .map((k) => `det(u${SUBN(k)}, u${SUBN(k + 1)}) = ${sgnInt(cassiniAt(k).det)}`)
        .join(', ') + `${L('；范数 ', '; norms ')}${range(6).map((k) => String(cassiniAt(k + 2).nrm)).join(', ')}${L('；亮的素数 ', '; primes lit ')}{${cassiniAt(7).lit.join(', ')}}; Φ(8, 0, 0) = (${fstr(LOCK.w)}, ${fstr(LOCK.x)}, 0, 0) ${okm(LOCK.unit)}, quarterDepth(65, 1, 1, 1) = ${LOCK.depth}`,
    zeck: () =>
      range(9)
        .map((i) => `N = ${i + 1}: ${levelCounts(i + 1).valid}`)
        .join(', ') + `${L('；k = 1…64 的码都没有 11 且反解回 k ', '; every code of k = 1…64 has no 11 and decodes back to k ')}${okm(range(64).every((i) => zeckAt(i + 1).ok && zeckAt(i + 1).back === i + 1))}${L('；九格的 89 个字恰是 0…88 ', '; the 89 words of nine slots are exactly 0…88 ')}${okm(new Set(TREE.levels[9].map((nd) => nd.lo)).size === 89 && TREE.levels[9].every((nd) => nd.lo === nd.hi))}`,
    borro: () =>
      range(8)
        .map((i) => {
          const B = borroAt(i + 1);
          return `[${B.a}:${B.b}] ${B.crossD} − ${B.intraD} = ${sgnInt(B.diff)}`;
        })
        .join(', ') + `${L('；每一阶 6 条短边、24 条跨边各自等长，12 个顶点同球 ', '; at every order the 6 short and the 24 cross edges are each of one length and the 12 vertices on one sphere ')}${okm(range(8).every((i) => borroAt(i + 1).intraOk && borroAt(i + 1).crossOk && borroAt(i + 1).onSphere))}`
  };
  const fillBench = () => {
    for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = kept(NUMBERS[el.dataset.bench]());
  };
  fillBench();
  TRV.onLang(fillBench);
  $('drawerEvidence').append(...[...document.querySelectorAll('#basis .lean')].map((el) => el.cloneNode(true)));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));
  TRV.onLang(paint);
  if (document.fonts)
    document.fonts.ready.then(() => {
      title.key = '';
      paint();
    });

  /* ---------- probe, cover, start ---------- */
  const plain = (x) => JSON.parse(JSON.stringify(x, bigText));
  const PROBE = Object.freeze({
    get state() {
      const m = calc();
      const out = { scene: state.scene, t: clock.t, ts: { ...state.ts }, max: clock.max, playing: clock.playing, preset: cards.current, lens: state.lens, cam: state.cam, camera: { ...sc.cam }, exact: m.exact, alpha: { p: state.alpha.p, q: state.alpha.q }, k: state.k, removed: state.removed, pull: state.pull, hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent } };
      if (state.scene === 'phyllo') out.phyllo = { N: m.N, famA: m.ph.famA, famB: m.ph.famB, spokeOn: m.ph.spokeOn, locked: m.ph.locked, minK: m.ph.minK, minR: m.ph.minR, terms: m.ph.terms };
      if (state.scene === 'throat') out.throat = m.row && { n: m.row.n, p: m.row.p, q: m.row.q, gnorm: m.row.gnorm, residual: m.row.residual, X: m.row.X, Y: m.row.Y, kappa: m.row.kappa, above: m.row.above };
      if (state.scene === 'cassini') out.cassini = { k: m.row.k, u: [m.row.a, m.row.b], nrm: m.row.nrm, detPrev: m.row.detPrev, lit: m.row.lit, lock: { w: LOCK.w, x: LOCK.x, det: LOCK.det, depth: LOCK.depth } };
      if (state.scene === 'zeck') out.zeck = { N: m.N, valid: m.counts.valid, cut: m.counts.cut, bits: m.z.bits, terms: m.z.terms, prefix: m.node ? m.node.bits : null };
      if (state.scene === 'borro') out.borro = { n: m.n, a: m.B.a, b: m.B.b, R2: m.B.R2, intraD: m.B.intraD, crossD: m.B.crossD, diff: m.B.diff, sStar: m.B.sStar, pull: { s: m.pull.s, blocked: m.pull.blocked, apart: m.pull.apart, mover: m.pull.mover, axis: m.pull.axis }, live: m.live };
      return plain(out);
    },
    /** The mathematics of the page, without touching it. */
    phyllo: (p, q, N = NMAX) => {
      const ph = phylloAt(p, q, clamp(N, 1, NMAX));
      return plain({ famA: ph.famA, famB: ph.famB, spokeOn: ph.spokeOn, locked: ph.locked, minK: ph.minK, minR: ph.minR, terms: ph.terms, nn: Array.from(ph.nn), counts: [...ph.counts], contacts: [...ph.contacts] });
    },
    throat: (n) => plain(throatAt(clamp(n, 0, TOWER_MAX))),
    cassini: (k) => plain(cassiniAt(clamp(k, 0, 7))),
    lock: () => plain(LOCK),
    zeck: (k) => plain(zeckAt(clamp(k, 1, 88))),
    level: (N) => plain(levelCounts(clamp(N, 1, 9))),
    borro: (n) => plain({ ...borroAt(clamp(n, 1, 8)), V: borroAt(clamp(n, 1, 8)).V }),
    pullOf: (n, removed, step) => plain(pullOf(clamp(n, 1, 8), removed, clamp(step, 0, PULL_STEPS))),
    presets: plain(PRESETS),
    setPreset: (id) => cards.pick(id),
    setLens: (v) => setLens(v),
    setAlpha: (s) => alphaChips.set(s),
    setK: (k) => {
      $('kSel').value = String(k);
      $('kSel').dispatchEvent(new Event('input'));
    },
    setRemoved: (v) => removeChips.set(v),
    setPull: (v) => {
      $('pull').value = String(v);
      $('pull').dispatchEvent(new Event('input'));
    },
    /** Viewport coordinates of the amber handle at the rail value v, for drag targets. */
    dragTarget: (v) => viewport(handleWorld(v))
  });
  window.__FIB_ORIGIN__ = PROBE;
  window.__viz = PROBE;
  window.TRV_THUMB = () => {
    cards.pick(COVER);
    clock.pause();
    clock.set(PRESETS[COVER].still);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
