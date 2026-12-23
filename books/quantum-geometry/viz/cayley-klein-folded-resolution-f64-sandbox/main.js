/* OMEGA//F64-FOLD · 凯莱—克莱因折叠分辨空间 𝔽₆₄ · Cayley-Klein folded-resolution space F64 (Chapter 30, §30.13)
   The fold: Φ(u) = ((1 − E)/(1 + E), 2u/(1 + E)) with E = ‖u‖², a point of the unit three-sphere; the Klein fold keeps
   (|w|, |x|, |y|, |z|) and the one-bit waist flag [w < 0]; quantizeOctant₈ takes min(7, ⌊8a⌋) of each coordinate.
   World (kit.solid): z up. The stage is one eighth of the unit ball: a folded point is drawn at (|x|, |y|, |z|), so that
   |w| = √(1 − ρ²) is given by its distance ρ from the apex. The outer sphere is the waist r = 1 (w = 0); the origin and
   infinity both sit at the apex, told apart by the flag. The 1/8 bins are the cubic grid x, y, z = k/8 on the walls and
   the shells |w| = k/8 (radius √(1 − k²/64)); the throat bin (7, 0, 0, 0) is the small cube [0, 1/8)³ at the apex.
   The magenta flat ruler is the x axis of the unfolded sheet in the unit of the ball (r = 1 on the sphere).
   Five cards, one scene each; the rail is r = 4^t, r = 2^t, the far point, the focus distance or the rotor step.
   Fractions are pairs of big integers [p, q], q > 0; a number follows = only when the printed digits are the value, ≈
   when they round it. The drawing uses floating point; the readings use integers and fractions. Colours come from
   TRV.palette at every frame: cyan for what is folded and kept, magenta for the flat error that grows, violet for the
   throat, the far side of the waist and the rotor; amber only for the current quantity and its handle.
   Read-only probe: window.__F64_FOLD__ (also window.__viz). */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const $ = (id) => document.getElementById(id);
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

  /* ---------- exact numbers: fractions [p, q] of big integers, q > 0 ---------- */
  const babs = (n) => (n < 0n ? -n : n);
  const bgcd = (a, b) => {
    a = babs(a);
    b = babs(b);
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const frac = (p, q = 1n) => {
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
    ONE = whole(1),
    TWO = whole(2),
    EIGHTH = frac(1n, 8n);
  const sq = (q) => times(q, q);
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const sign = (q) => (q[0] > 0n ? 1 : q[0] < 0n ? -1 : 0);
  const same = (a, b) => cmp(a, b) === 0;
  /** A fraction as a double: its first 64 bits, then the power of two in two steps. */
  const fval = ([p, q]) => {
    if (p === 0n) return 0;
    const a = babs(p),
      shift = q.toString(2).length - a.toString(2).length + 64,
      m = Number(shift >= 0 ? (a << BigInt(shift)) / q : a / (q << BigInt(-shift))),
      half = Math.trunc(shift / 2);
    return (p < 0n ? -m : m) * 2 ** -half * 2 ** (half - shift);
  };
  const int = (n) => String(n).replace('-', '−');
  const fstr = ([p, q]) => int(p) + (q === 1n ? '' : '/' + q);
  /** A fraction in d decimals, rounded to the nearest: the text, and whether the decimal is the fraction itself. */
  function decimals([p, q], d) {
    const a = babs(p) * 10n ** BigInt(d),
      k = (2n * a + q) / (2n * q),
      s = String(k).padStart(d + 1, '0');
    return { text: (p < 0n && k > 0n ? '−' : '') + s.slice(0, s.length - d) + (d ? '.' + s.slice(s.length - d) : ''), exact: a === k * q };
  }
  /* The relation before a printed number, one rule for the whole page: = stands before digits that are the value
     itself; digits that only round the value stand after ≈. */
  function rel(q, x, d = 4) {
    if (q && !(abs(fval(q) - x) <= 1e-9 * Math.max(1, abs(x)))) q = null;
    const { text, exact } = q ? decimals(q, d) : { text: fmt(x, d), exact: false };
    return exact ? `= ${text}` : `≈ ${text}`;
  }
  const approx = (x, d = 4) => rel(null, x, d);
  /** A small or large positive double in scientific form, after ≈. */
  const sci = (x) => {
    if (!(x > 0)) return '= 0';
    if (x >= 1e-3 && x < 1e5) return approx(x, x < 1 ? 5 : 2);
    const e = Math.floor(Math.log10(x)),
      m = x / 10 ** e;
    return `≈ ${kit.fix(m, 3)} × 10<sup>${int(e)}</sup>`;
  };
  const vec = (c) => `(${c.map(fstr).join(', ')})`;
  const binText = (b) => `(${b.join(', ')})`;

  /* ---------- the fold, exactly ---------- */
  const n2 = (u) => u.reduce((s, x) => plus(s, sq(x)), ZERO);
  /** Φ(u) for a rational three-vector u: E = ‖u‖², D = 1 + E, w = (1 − E)/D, x = 2u/D. */
  function phiQ(u) {
    const E = n2(u),
      D = plus(ONE, E);
    return { E, D, w: quo(minus(ONE, E), D), x: u.map((c) => quo(times(TWO, c), D)) };
  }
  const coordsOf = (f) => [f.w, ...f.x];
  const absQ = (q) => [babs(q[0]), q[1]];
  /** min(7, ⌊8|a|⌋) */
  const binOf = (q) => {
    const a = absQ(q),
      k = (8n * a[0]) / a[1];
    return Number(k > 7n ? 7n : k);
  };
  /** Everything the page reads off one point: Φ, the folded coordinates, the bin and the waist flag [w < 0]. */
  function foldQ(u) {
    const f = phiQ(u),
      c = coordsOf(f);
    return { u, ...f, c, folded: c.map(absQ), bin: c.map(binOf), flag: sign(f.w) < 0, onWaist: sign(f.w) === 0, unit: same(c.reduce((s, x) => plus(s, sq(x)), ZERO), ONE) };
  }
  /** The closed form d_F²(u, v) = ‖u − v‖²/((1 + ‖u‖²)(1 + ‖v‖²)). */
  const dF2Q = (u, v) => quo(n2(u.map((x, i) => minus(x, v[i]))), times(plus(ONE, n2(u)), plus(ONE, n2(v))));
  /** The four-dimensional chord, computed the other way: ¼‖Φ(u) − Φ(v)‖² = (1 − ⟨Φ(u), Φ(v)⟩)/2. */
  const chordQ = (u, v) => {
    const a = coordsOf(phiQ(u)),
      b = coordsOf(phiQ(v));
    return quo(minus(ONE, a.reduce((s, x, i) => plus(s, times(x, b[i])), ZERO)), TWO);
  };
  const flatQ = (u, v) => n2(u.map((x, i) => minus(x, v[i])));
  const axisQ = (r) => [r, ZERO, ZERO];
  /** A pair of points: both folds, the flat squared distance and the squared chord both ways. */
  function pairQ(u, v) {
    const dF2 = dF2Q(u, v),
      chord = chordQ(u, v);
    return { fu: foldQ(u), fv: foldQ(v), flat: flatQ(u, v), dF2, chord, agree: same(dF2, chord), below: cmp(dF2, EIGHTH) < 0 };
  }
  /* the same, in floating point, for drawing */
  const phiF = (u) => {
    const E = dot(u, u),
      D = 1 + E;
    return { w: (1 - E) / D, x: u.map((c) => (2 * c) / D) };
  };
  const ballF = (u) => phiF(u).x.map(abs);
  const dF2F = (u, v) => dot(sub(u, v), sub(u, v)) / ((1 + dot(u, u)) * (1 + dot(v, v)));

  /* ---------- the five scenes ---------- */
  const DELTAS = [frac(1n, 2n), ONE, TWO];
  const RB = [16, 64, 250, 1000];
  const DS = [1000, 100, 10, 1, 0];
  const RAILS = { lever: { max: 2, rate: 0.55 }, coland: { max: 3, rate: 0.7 }, throat: { max: 3, rate: 0.7 }, fovea: { max: 4, rate: 0.8 }, rotor: { max: 5, rate: 0.8 } };
  const leverR = (t) => 4 ** t;
  const colandR = (t) => 2 ** t;
  const throatR = (t) => {
    const k = Math.min(Math.floor(t + 1e-9), 2),
      f = clamp(t - k, 0, 1);
    return RB[k] * (RB[k + 1] / RB[k]) ** f;
  };
  const foveaD = (t) => (t <= 3 ? 10 ** (3 - t) : 4 - t);
  const cache = new Map();
  const memo = (key, fn) => {
    if (!cache.has(key)) cache.set(key, fn());
    return cache.get(key);
  };
  /** The lever pair u = (r, 0, 0), v = (r, δr, 0) at the stop k (r = 4^k). */
  const leverAt = (k, di) =>
    memo(`lever${k}.${di}`, () => {
      const r = whole(4 ** k);
      return { r, ...pairQ(axisQ(r), [r, times(DELTAS[di], r), ZERO]) };
    });
  /** The macro point (r, 0, 0) and the micro point (1/r, 0, 0) at the stop k (r = 2^k). */
  const colandAt = (k) =>
    memo(`coland${k}`, () => {
      const r = whole(2 ** k),
        p = pairQ(axisQ(r), axisQ(quo(ONE, r)));
      return { r, ...p, colanded: p.fu.folded.every((x, i) => same(x, p.fv.folded[i])), sameBin: p.fu.bin.join() === p.fv.bin.join() };
    });
  const FAR_A = axisQ(whole(16));
  const throatAt = (k) =>
    memo(`throat${k}`, () => {
      const r = whole(RB[k]);
      return { r, ...pairQ(FAR_A, axisQ(r)) };
    });
  /** The binary star (1000, 0, 0), (1001, 0, 0) and the old origin, recentred on the focus 1000 − d. */
  const foveaAt = (k) =>
    memo(`fovea${k}`, () => {
      const d = whole(DS[k]),
        p = pairQ(axisQ(d), axisQ(plus(d, ONE)));
      return { d, focus: minus(whole(1000), d), ...p, origin: foldQ(axisQ(minus(d, whole(1000)))) };
    });
  /** The k-th step of the rotor r₅ = (3, 4, 0, 0)/5: (3 + 4i)^k over 5^k, folded and binned. */
  const rotorAt = (k) =>
    memo(`rotor${k}`, () => {
      let a = 1n,
        b = 0n;
      for (let j = 0; j < k; j++) [a, b] = [3n * a - 4n * b, 4n * a + 3n * b];
      const den = 5n ** BigInt(k),
        w = frac(a, den),
        x = frac(b, den);
      const c = [w, x, ZERO, ZERO];
      return { k, a, b, den, w, x, folded: c.map(absQ), bin: c.map(binOf), flag: sign(w) < 0, irreducible: k === 0 || a % 5n !== 0n || b % 5n !== 0n, unit: same(plus(sq(w), sq(x)), ONE) };
    });
  /* the check pair of the throat card: uTest = (3/2, −4/3, 5) against v₀ = (4, 0, 0) */
  const U_TEST = [frac(3n, 2n), frac(-4n, 3n), whole(5)],
    V_ZERO = axisQ(whole(4));
  const UTEST = pairQ(U_TEST, V_ZERO);
  /* the S5 generators (1, ±2, 0, 0), (1, 0, ±2, 0), (1, 0, 0, ±2): norm 5 and κ = 1/5, and (1 + 2i)² folded to r₅ */
  const S5 = (() => {
    const gens = [];
    for (let i = 1; i <= 3; i++)
      for (const s of [2n, -2n]) {
        const g = [1n, 0n, 0n, 0n];
        g[i] = s;
        gens.push(g);
      }
    const nrm = (g) => g.reduce((t, x) => t + x * x, 0n);
    const sqd = [1n * 1n - 2n * 2n, 2n * 1n * 2n];
    return { count: gens.length, norm5: gens.filter((g) => nrm(g) === 5n).length, kappa5: gens.filter((g) => same(frac(g[0] * g[0], nrm(g)), frac(1n, 5n))).length, square: sqd, foldsToR5: babs(sqd[0]) === 3n && sqd[1] === 4n };
  })();
  /* along a coordinate axis: the least whole r whose fold lies in the bin (7, 0, 0, 0) for it and every larger r tried */
  const AXIS_LOCK = (() => {
    const rows = range(24).map((i) => ({ r: i + 1, bin: foldQ(axisQ(whole(i + 1))).bin }));
    const inBin = (b) => b.join() === '7,0,0,0';
    let least = null;
    for (let i = rows.length - 1; i >= 0 && inBin(rows[i].bin); i--) least = rows[i].r;
    return { least, before: rows.find((x) => x.r === least - 1) };
  })();

  /* ---------- state, rails and cards ---------- */
  const STILL = { lever: 2, coland: 3, throat: 3, fovea: 4, rotor: 3 };
  const FRESH = () => ({ ts: { ...STILL }, delta: 0 });
  const state = { scene: 'lever', ...FRESH(), layers: { grid: true, flat: true, fold: true }, lens: 0, cam: 'panorama' };
  const PRESETS = {
    'flat-far-field-divergence-vs-cayley-folding': { scene: 'lever', still: 2 },
    'klein-octant-macro-micro-colanding': { scene: 'coland', still: 3 },
    'throat-one-eighth-absorption-lock': { scene: 'throat', still: 3 },
    'foveal-binary-star-recentering-zoom': { scene: 'fovea', still: 4 },
    'prime-rotor-five-winding-vernier': { scene: 'rotor', still: 3 }
  };
  const DEFAULT = 'flat-far-field-divergence-vs-cayley-folding',
    COVER = 'klein-octant-macro-micro-colanding';
  const split2 = (t) => {
    const k = Math.floor(t + 1e-9);
    return { k, f: t - k < 1e-9 ? 0 : t - k };
  };
  /** What the frame shows: floating-point positions for the drawing, exact rows at the stops of the rail. */
  function compute(s) {
    const t = s.ts[s.scene],
      exact = isWhole(t),
      k = Math.round(t);
    switch (s.scene) {
      case 'lever': {
        const r = leverR(t),
          d = fval(DELTAS[s.delta]),
          u = [r, 0, 0],
          v = [r, d * r, 0];
        return { t, k, exact, r, delta: d, u, v, bu: ballF(u), bv: ballF(v), wu: phiF(u).w, wv: phiF(v).w, flatF: dot(sub(u, v), sub(u, v)), dF: dF2F(u, v), row: exact ? leverAt(k, s.delta) : null };
      }
      case 'coland': {
        const r = colandR(t),
          u = [r, 0, 0],
          v = [1 / r, 0, 0];
        return { t, k, exact, r, u, v, bu: ballF(u), bv: ballF(v), wu: phiF(u).w, wv: phiF(v).w, flatF: (r - 1 / r) ** 2, dF: dF2F(u, v), row: exact ? colandAt(k) : null };
      }
      case 'throat': {
        const r = throatR(t),
          u = [16, 0, 0],
          v = [r, 0, 0];
        return { t, k, exact, r, u, v, bu: ballF(u), bv: ballF(v), wu: phiF(u).w, wv: phiF(v).w, flatF: (r - 16) ** 2, dF: dF2F(u, v), row: exact ? throatAt(k) : null };
      }
      case 'fovea': {
        const d = foveaD(t),
          u = [d, 0, 0],
          v = [d + 1, 0, 0],
          o = [d - 1000, 0, 0];
        return { t, k, exact, d, u, v, o, bu: ballF(u), bv: ballF(v), bo: ballF(o), wu: phiF(u).w, wv: phiF(v).w, wo: phiF(o).w, flatF: 1, dF: dF2F(u, v), row: exact ? foveaAt(k) : null };
      }
      default: {
        const ang = ROT_ANGLE * t;
        return { t, k, exact, ang, w: cs(ang), x: sn(ang), row: exact ? rotorAt(k) : null, prev: rotorAt(Math.floor(t + 1e-9)) };
      }
    }
  }
  const ROT_ANGLE = Math.atan2(4, 3);
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    lever: { panorama: [-2.6, 0.5], side: [-2.95, 0.12], above: [-2.6, 1.25] },
    coland: { panorama: [-2.6, 0.42], side: [-2.95, 0.12], above: [-2.6, 1.25] },
    throat: { panorama: [-2.55, 0.48], side: [-2.95, 0.12], above: [-2.6, 1.25] },
    fovea: { panorama: [-2.55, 0.48], side: [-2.95, 0.12], above: [-2.6, 1.25] },
    rotor: { panorama: [0.08, 0.14], side: [0.55, 0.32], above: [0.08, 1.05] }
  };
  const camFor = (scene, name) => [...(CAMS[scene][name] || CAMS[scene].panorama), 1];
  const START = camFor('lever', 'panorama');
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
  /** A keyed tube; a translucent one takes a key of its own, because a key keeps the shader it was first drawn with. */
  const tube = (key, pts, color, width, alpha = 1, glow = 0.35) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, width, glow, occlude: false, pick: false, alpha });
  const surf = (key, f, s, alpha = 1) => alpha > 0.01 && sc.surface(alpha < 0.99 ? key + '~' : key, f, { pick: false, ...s, alpha: alpha < 0.99 ? alpha : 1, occlude: alpha >= 0.99 });
  const box = (key, lo, hi, color, alpha, edges) => {
    const v = [];
    for (const z of [lo[2], hi[2]]) for (const [x, y] of [[lo[0], lo[1]], [hi[0], lo[1]], [hi[0], hi[1]], [lo[0], hi[1]]]) v.push([x, y, z]);
    const faces = [
      [3, 2, 1, 0],
      [4, 5, 6, 7],
      [0, 1, 5, 4],
      [1, 2, 6, 5],
      [2, 3, 7, 6],
      [3, 0, 4, 7]
    ];
    return sc.poly(alpha < 0.99 ? key + '~' : key, { vertices: v, faces }, { color, alpha, edges: edges || color, pick: false, occlude: false });
  };
  const weight = () => (state.lens ? { exact: 0.72, model: 1 } : { exact: 1, model: 0.72 });

  /* the octant: three walls, the cap of the waist, the bins */
  const RHO = range(7).map((i) => Math.sqrt(1 - ((i + 1) / 8) ** 2));
  /** A point of wall i at the in-plane coordinates (a, b): 0 the floor z = 0 (x, y), 1 the wall y = 0 (x, z), 2 the wall x = 0 (y, z). */
  const wallPt = (i, a, b, off = 0) => (i === 0 ? [a, b, off] : i === 1 ? [a, off, b] : [off, a, b]);
  const WALL_NORMAL = [2, 1, 0];
  /** The grid lines of wall i as three serpentine polylines (lines a = k/8, lines b = k/8, shell arcs |w| = k/8); the
      joins run along the edges and the rim, which are drawn anyway. */
  function wallGrid(i, off) {
    const lineA = [],
      lineB = [],
      arcs = [];
    for (let k = 1; k <= 7; k++) {
      const a = k / 8,
        top = Math.sqrt(1 - a * a),
        up = k % 2 === 1;
      const seg = sample(6, (s) => (up ? s : 1 - s) * top);
      for (const b of seg) lineA.push(wallPt(i, a, b, off));
      for (const b of seg) lineB.push(wallPt(i, b, a, off));
    }
    RHO.forEach((rho, k) => {
      const fw = k % 2 === 0;
      for (const s of sample(24, (s) => s)) {
        const ang = (fw ? s : 1 - s) * (PI / 2);
        arcs.push(wallPt(i, rho * cs(ang), rho * sn(ang), off));
      }
    });
    return { lineA, lineB, arcs };
  }
  /** The cap grid: arcs of the planes x, y, z = k/8 on the unit sphere inside the octant, joined along the rim. */
  function capGrid(axis) {
    const pts = [];
    for (let k = 1; k <= 7; k++) {
      const a = k / 8,
        rho = Math.sqrt(1 - a * a) * 1.003,
        fw = k % 2 === 1;
      for (const s of sample(16, (s) => s)) {
        const ang = (fw ? s : 1 - s) * (PI / 2),
          p = [0, 0, 0];
        p[axis] = a * 1.003;
        p[(axis + 1) % 3] = rho * cs(ang);
        p[(axis + 2) % 3] = rho * sn(ang);
        pts.push(p);
      }
    }
    return pts;
  }
  const CAP_GRID = [0, 1, 2].map(capGrid);
  function drawOctant() {
    const wt = weight(),
      rotor = state.scene === 'rotor';
    for (let i = 0; i < 3; i++)
      surf(`wall${i}`, (u, v) => wallPt(i, u * cs((v * PI) / 2), u * sn((v * PI) / 2)), { u: [0, 1], v: [0, 1], nu: 18, nv: 18, colors: [P.lineHot, P.cyan], value: (u) => u, range: [-0.3, 2.1], grid: false });
    // the cap of the waist, glass
    surf('cap', (u, v) => [sn((u * PI) / 2) * cs((v * PI) / 2), sn((u * PI) / 2) * sn((v * PI) / 2), cs((u * PI) / 2)], { u: [0, 1], v: [0, 1], nu: 24, nv: 24, color: P.cyan }, 0.1);
    // the rim of the cap (three quarter circles) and the three edges
    for (let i = 0; i < 3; i++) {
      tube(`rim${i}`, sample(32, (s) => wallPt(i, cs((s * PI) / 2), sn((s * PI) / 2))), P.cyan, 2, 0.95, 0.5);
      const e = [0, 0, 0];
      e[i] = 1;
      tube(`edge${i}`, [[0, 0, 0], e], P.ink, 1.2, 0.55, 0.3);
    }
    if (state.layers.grid) {
      for (let i = 0; i < 3; i++) {
        const n = WALL_NORMAL[i],
          off = (cam.D[n] >= 0 ? 1 : -1) * 0.004,
          g = wallGrid(i, off);
        tube(`gridA${i}`, g.lineA, P.ink, 1, 0.6 * wt.exact, 0.25);
        tube(`gridB${i}`, g.lineB, P.ink, 1, 0.6 * wt.exact, 0.25);
        // in the rotor card the wall y = 0 carries |w| upright, so its shell arcs would say the same thing twice
        if (!(rotor && i === 1)) tube(`gridW${i}`, g.arcs, P.violet, 1.2, 0.75 * wt.exact, 0.45);
      }
      if (!rotor) CAP_GRID.forEach((pts, a) => tube(`capGrid${a}`, pts, P.cyan, 1, 0.3 * wt.exact, 0.2));
    }
    // the throat bin (7, 0, 0, 0): the cube [0, 1/8)³ at the apex
    box('throatCube', [0.003, 0.003, 0.003], [0.125, 0.125, 0.125], P.violet, 0.3 + 0.12 * (wt.model - 0.72), P.violet);
  }
  /** The bin cell of a folded point: the cube of its |x|, |y|, |z| bins (its |w| bin is a shell). */
  function binCell(key, bin, color, alpha) {
    if (bin.slice(1).join() === '0,0,0') return;
    const lo = bin.slice(1).map((b) => b / 8 + 0.004),
      hi = bin.slice(1).map((b) => (b + 1) / 8 - 0.004);
    box(key, lo, hi, color, alpha, color);
  }
  const binF = (c) => c.map((x) => Math.min(7, Math.floor(8 * abs(x) + 1e-12)));

  /* the flat ruler: the x axis of the unfolded sheet, in the unit of the ball, just outside the edge */
  const FLAT_MAX = 2.2,
    RULER = [0, -0.06, -0.035];
  const flatAt = (r, dir = [1, 0, 0]) => add(RULER, scale(dir, Math.min(r, FLAT_MAX)));
  function drawRuler(dirs) {
    const wt = weight();
    dirs.forEach((dir, j) => {
      tube(`ruler${j}`, [RULER, flatAt(FLAT_MAX, dir)], P.magenta, 1.6, 0.85 * wt.exact, 0.45);
      for (let r = 1; r <= 2; r++) {
        const at = flatAt(r, dir),
          nrm = unit(cross(dir, cam.D));
        sc.line([add(at, scale(nrm, 0.035)), add(at, scale(nrm, -0.035))], { color: P.magenta, width: 1.4, alpha: 0.85 });
      }
      sc.arrow(flatAt(FLAT_MAX - 0.18, dir), flatAt(FLAT_MAX + 0.12, dir), { color: P.magenta, width: 1.6, headSize: 9 });
    });
  }
  /** A flat point on the ruler: a magenta bead where it is on the sheet, the end arrow where it has left it. */
  function flatMark(key, r, dir = [1, 0, 0]) {
    if (r <= FLAT_MAX) sc.bead(flatAt(r, dir), { color: P.magenta, r: 4.5, key });
  }
  /** The fold path from a flat point to its folded point: a lifted arc, in the colour of the flag. */
  function foldPath(r, to, color, dir = [1, 0, 0]) {
    const from = flatAt(Math.min(r, FLAT_MAX), dir),
      lift = 0.12 + 0.12 * Math.min(1.5, norm(sub(from, to)));
    const mid = add(scale(add(from, to), 0.5), [0, 0, lift]);
    const pts = sample(28, (s) => add(add(scale(from, (1 - s) ** 2), scale(mid, 2 * s * (1 - s))), scale(to, s * s)));
    sc.line(pts, { color, width: 1.3, alpha: 0.75, dash: [5, 4] });
  }
  /** A folded point: a bead and the ring of its flag (cyan: w ≥ 0, violet: beyond the waist). */
  function foldMark(key, p, beyond, r = 5) {
    sc.bead(p, { color: beyond ? P.violet : P.cyan, r, key });
    sc.ring(p, { color: beyond ? P.violet : P.cyan, r: r + 4, normal: cam.D, key: key + 'Ring' });
  }

  /* the loupe: the throat bin magnified, beside the octant */
  const MAG = 4,
    LO = [-0.7, 0.78, 0.3];
  const loupe = (p) => add(LO, scale(p, MAG));
  function drawLoupe() {
    const s = 0.125 * MAG;
    box('loupe', LO, add(LO, [s, s, s]), P.violet, 0.12, P.violet);
    for (const c of [
      [0, 0, 0],
      [0.125, 0.125, 0.125]
    ])
      sc.line([c, loupe(c)], { color: P.ink, width: 0.9, alpha: 0.45 });
  }

  /* the rotor, on the wall y = 0 with |w| upright */
  const ROT_Y = -0.03;
  const rotPt = (w, x) => [x, ROT_Y, w];
  const TORUS_C = [1.55, ROT_Y, 0.62],
    TORUS_R = 0.3;
  function drawRotor(m) {
    const kk = m.t;
    tube('rotCircle', sample(96, (s) => rotPt(cs(TAU * s), sn(TAU * s))), P.violet, 1.3, 0.7, 0.3);
    // the steps already taken, unfolded (violet) and folded into the quarter circle (cyan)
    const steps = Math.floor(kk + 1e-9);
    for (let j = 0; j <= steps; j++) {
      const row = rotorAt(j),
        w = fval(row.w),
        x = fval(row.x),
        last = j === steps;
      sc.bead(rotPt(w, x), { color: P.violet, r: last && isWhole(kk) ? 5 : 3.6, key: `rot${j}` });
      if (j > 0) tube(`rotArc${j}`, sample(16, (s) => rotPt(cs(ROT_ANGLE * (j - 1 + s)), sn(ROT_ANGLE * (j - 1 + s)))), P.violet, 3, 1, 0.5);
      const fp = rotPt(abs(w), abs(x));
      if (state.layers.fold && (w < -1e-12 || x < -1e-12)) sc.line([rotPt(w, x), fp], { color: P.ink, width: 1, alpha: 0.5, dash: [4, 4] });
      foldMark(`rotF${j}`, fp, row.flag, last ? 5 : 3.6);
    }
    if (!isWhole(kk)) tube('rotArcNow', sample(16, (s) => rotPt(cs(ROT_ANGLE * (steps + s * (kk - steps))), sn(ROT_ANGLE * (steps + s * (kk - steps))))), P.violet, 3, 1, 0.5);
    // the bin cell of the current folded step on the wall
    const row = m.row || m.prev,
      b = row.bin,
      lo = [b[1] / 8, b[0] / 8],
      hi = [(b[1] + 1) / 8, (b[0] + 1) / 8];
    sc.fan([rotPt(lo[1], lo[0]), rotPt(lo[1], hi[0]), rotPt(hi[1], hi[0]), rotPt(hi[1], lo[0])], { fill: P.cyan, alpha: 0.28, color: P.cyan, width: 1.2 });
    // the flat torus x mod 1: 0.25 + n for n = 0 … k land on one point
    if (state.layers.flat) {
      tube('torus', sample(64, (s) => add(TORUS_C, [TORUS_R * sn(TAU * s), 0, TORUS_R * cs(TAU * s)])), P.magenta, 1.6, 0.9, 0.45);
      const at = add(TORUS_C, [TORUS_R * sn(TAU * 0.25), 0, TORUS_R * cs(TAU * 0.25)]);
      sc.bead(at, { color: P.magenta, r: 5, key: 'torusPt' });
      sc.ring(at, { color: P.magenta, r: 9, normal: cam.D, key: 'torusRing' });
    }
  }

  /* ---------- framing ---------- */
  const title = { key: '', top: 0 };
  let dragging = null;
  const LOUPE_ON = () => state.scene === 'throat' || state.scene === 'fovea';
  function extentPts() {
    const pts = [
      [0, 0, 0],
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
      ...sample(8, (s) => [cs((s * PI) / 2), sn((s * PI) / 2), 0]),
      ...sample(8, (s) => [cs((s * PI) / 2), 0, sn((s * PI) / 2)]),
      ...sample(8, (s) => [0, cs((s * PI) / 2), sn((s * PI) / 2)]),
      [0.58, 0.58, 0.58]
    ];
    const s = state.scene;
    if (s === 'rotor') {
      pts.push(...sample(24, (u) => rotPt(cs(TAU * u), sn(TAU * u))));
      if (state.layers.flat) pts.push(add(TORUS_C, [TORUS_R, 0, TORUS_R]), add(TORUS_C, [-TORUS_R, 0, -TORUS_R]));
    } else {
      if (state.layers.flat) pts.push(flatAt(FLAT_MAX + 0.12), RULER);
      if (s === 'lever' && state.layers.flat) pts.push(flatAt(FLAT_MAX + 0.12, LEVER_DIR()));
      if (LOUPE_ON()) for (const c of [0, 1]) for (const d of [0, 1]) for (const e of [0, 1]) pts.push(add(LO, scale([c, d, e], 0.125 * MAG)));
    }
    return pts;
  }
  const LEVER_DIR = () => unit([1, fval(DELTAS[state.delta]), 0]);
  function fit() {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H || dragging != null) return;
    const bx = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend'),
      tr = $('hudTr');
    const key = [state.scene, state.lens, state.layers.grid, state.layers.flat, state.layers.fold, state.delta, document.documentElement.dataset.lang, W, H, TRV.still].join();
    if (key !== title.key || TRV.still) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - bx.top + 8);
    if (shown(tr)) title.top = Math.max(title.top, tr.getBoundingClientRect().bottom - bx.top + 6);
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
    const gx = (x1 - x0) * 0.06,
      gy = (y1 - y0) * 0.06;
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
  const SCENE_NAME = {
    lever: [
      ['平直杠杆与折叠弦', 'Flat lever and folded chord'],
      ['远场误差反转', 'Far-field error inversion']
    ],
    coland: [
      ['克莱因八分体同落', 'Klein octant co-landing'],
      ['宏观与微观共用一格', 'Macro and micro share one cell']
    ],
    throat: [
      ['格 (7, 0, 0, 0) 与 1/8 界', 'Bin (7, 0, 0, 0) and the 1/8 bound'],
      ['1/8 喉格吸收锁', '1/8 throat absorption lock']
    ],
    fovea: [
      ['平移 u ↦ u − u<sub>f</sub> 后折叠', 'Fold after u ↦ u − u<sub>f</sub>'],
      ['中央凹重新对焦', 'Foveal recentering']
    ],
    rotor: [
      ['(3 + 4i)<sup>k</sup>/5<sup>k</sup> 的折叠', 'Folding (3 + 4i)<sup>k</sup>/5<sup>k</sup>'],
      ['素数旋子游标', 'Prime-rotor vernier']
    ]
  };
  const DF = 'd<sub>F</sub>²';
  const flagText = (f) => (f.onWaist ? L('腰上 w = 0', 'on the waist w = 0') : `beyondWaist = ${f.flag ? 1 : 0}`);
  const BIN_NAME = () => (state.lens ? L('格', 'cell') : L('格', 'bin'));
  function bigline(m) {
    const s = state.scene,
      row = m.row;
    const key = {
      lever: () => (row ? `r = ${fstr(row.r)} · ${DF} = ${fstr(row.dF2)} ${row.below ? '&lt;' : '&gt;'} 1/8` : `r ${approx(m.r, 2)} · ${DF} ${sci(m.dF)}`),
      coland: () => (row ? `r = ${fstr(row.r)} ↔ ${fstr(quo(ONE, row.r))} · ${binText(row.fu.bin)}` : `r ${approx(m.r, 2)}`),
      throat: () => (row ? `r<sub>B</sub> = ${fstr(row.r)} · ${L('两点都在', 'both in')} ${binText(row.fv.bin)}` : `r<sub>B</sub> ${approx(m.r, 1)}`),
      fovea: () => (row ? `d = ${fstr(row.d)} · ${DF} = ${fstr(row.dF2)}` : `d ${approx(m.d, 2)} · ${DF} ${sci(m.dF)}`),
      rotor: () => (row ? `k = ${row.k} · 5<sup>${row.k}</sup> = ${row.den} · ${binText(row.bin)}` : `k ${approx(m.t, 2)}`)
    }[s]();
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${key}</span>`;
  }
  function subline(m) {
    const lens = state.lens,
      row = m.row;
    switch (state.scene) {
      case 'lever':
        if (!row) return L('r 在两档之间：青色的两点沿地面缩回顶点，品红的平直距离继续长大。', 'r between two stops: the two cyan points slide back along the floor to the apex while the magenta flat distance keeps growing.');
        return lens
          ? row.below
            ? L(`平直杠杆距离平方 ${fstr(row.flat)} 随 r² 长大；折叠后的弦距平方 ${fstr(row.dF2)} 被分母 (1 + r²)(1 + (1 + δ²)r²) 压在 1/8 以内。`, `The flat squared lever distance ${fstr(row.flat)} grows like r²; the folded squared chord ${fstr(row.dF2)} is held inside 1/8 by the denominator (1 + r²)(1 + (1 + δ²)r²).`)
            : L(`平直杠杆距离平方 ${fstr(row.flat)}；折叠后的弦距平方 ${fstr(row.dF2)} 还在 1/8 之上，r 再大分母 (1 + r²)(1 + (1 + δ²)r²) 就把它压下去。`, `Flat squared lever distance ${fstr(row.flat)}; the folded squared chord ${fstr(row.dF2)} is still above 1/8, and a larger r lets the denominator (1 + r²)(1 + (1 + δ²)r²) press it down.`)
          : L(`‖u − v‖² = δ²r² = ${fstr(row.flat)}；${DF} = δ²r²/((1 + r²)(1 + (1 + δ²)r²)) = ${fstr(row.dF2)}，与四维弦算的一致。`, `‖u − v‖² = δ²r² = ${fstr(row.flat)}; ${DF} = δ²r²/((1 + r²)(1 + (1 + δ²)r²)) = ${fstr(row.dF2)}, the same as the four-dimensional chord.`);
      case 'coland':
        if (!row) return L('r 在两档之间：两个环一起沿 x 棱移动，始终叠在一起。', 'r between two stops: the two rings move together along the x edge and stay on top of each other.');
        if (row.r[0] === 1n) return L('r = 1：宏观点与微观点是同一个点，落在腰上 (0, 1, 0, 0)。', 'r = 1: the macro and the micro point are one point, on the waist (0, 1, 0, 0).');
        return lens
          ? L(`r 与 1/r 在 64 胞硬件里共用格 ${binText(row.fu.bin)}，只靠 1 位腰标志分开：宏观 1，微观 0。`, `r and 1/r share the cell ${binText(row.fu.bin)} of the 64-cell hardware and are told apart only by the one-bit waist flag: macro 1, micro 0.`)
          : L(`Φ(${fstr(row.r)}) = ${vec(row.fu.c)}，Φ(${fstr(quo(ONE, row.r))}) = ${vec(row.fv.c)}：取绝对值后相同，同在格 ${binText(row.fu.bin)}。`, `Φ(${fstr(row.r)}) = ${vec(row.fu.c)} and Φ(${fstr(quo(ONE, row.r))}) = ${vec(row.fv.c)}: equal after absolute values, both in the bin ${binText(row.fu.bin)}.`);
      case 'throat':
        if (!row) return L('远点在两档之间：平直距离继续长大，两点仍在喉格里。', 'The far point between two stops: the flat distance keeps growing, both points stay in the throat bin.');
        return lens
          ? L(`平直距离平方 ${fstr(row.flat)}，喉格里的弦距平方 ${fstr(row.dF2)} &lt; 1/8：远场不溢出，静静落进喉格。`, `Flat squared distance ${fstr(row.flat)}, squared chord ${fstr(row.dF2)} &lt; 1/8 in the throat bin: the far field does not overflow, it falls quietly into the throat.`)
          : L(`(16, 0, 0) 与 (${fstr(row.r)}, 0, 0)：‖u − v‖² = ${fstr(row.flat)}，${DF} = ${fstr(row.dF2)} &lt; 1/8，两点都在 ${binText(row.fu.bin)}、beyondWaist = 1。`, `(16, 0, 0) and (${fstr(row.r)}, 0, 0): ‖u − v‖² = ${fstr(row.flat)}, ${DF} = ${fstr(row.dF2)} &lt; 1/8, both in ${binText(row.fu.bin)} with beyondWaist = 1.`);
      case 'fovea':
        if (!row) return L('注视点在两档之间：伴星沿 x 棱向腰移动。', 'The focus between two stops: the companion moves along the x edge towards the waist.');
        if (row.d[0] === 0n)
          return lens
            ? L(`注视点落在 ★₁ 上：★₁ 回到中央凹，★₂ 落到腰格 ${binText(row.fv.bin)}，弦距平方 ${fstr(row.dF2)} &gt; 1/8；硬件没有加一个胞。`, `The focus is on ★₁: ★₁ returns to the fovea, ★₂ lands in the waist cell ${binText(row.fv.bin)}, squared chord ${fstr(row.dF2)} &gt; 1/8; the hardware gained no cell.`)
            : L(`u<sub>f</sub> = (1000, 0, 0)：★₁ ↦ 0，格 ${binText(row.fu.bin)}；★₂ ↦ (1, 0, 0)，格 ${binText(row.fv.bin)}；${DF} = ${fstr(row.dF2)}；旧原点 ↦ (−1000, 0, 0)，beyondWaist = 1。`, `u<sub>f</sub> = (1000, 0, 0): ★₁ ↦ 0, bin ${binText(row.fu.bin)}; ★₂ ↦ (1, 0, 0), bin ${binText(row.fv.bin)}; ${DF} = ${fstr(row.dF2)}; the old origin ↦ (−1000, 0, 0), beyondWaist = 1.`);
        return L(`注视距离 d = ${fstr(row.d)}：★₁ 在 ${binText(row.fu.bin)}，★₂ 在 ${binText(row.fv.bin)}，${DF} = ${fstr(row.dF2)}。`, `Focus distance d = ${fstr(row.d)}: ★₁ in ${binText(row.fu.bin)}, ★₂ in ${binText(row.fv.bin)}, ${DF} = ${fstr(row.dF2)}.`);
      default: {
        if (!row) return L('旋子在两步之间：紫色弧继续转同一个角。', 'The rotor between two steps: the violet arc keeps turning by the same angle.');
        const head = `r₅<sup>${row.k}</sup> = (${int(row.a)}, ${int(row.b)}, 0, 0)/${row.den}`;
        return lens
          ? L(`${head}：第 ${row.k} 步的分母恰是 5<sup>${row.k}</sup>，折叠后落在格 ${binText(row.bin)}；平直环面上 0.25 + n 全叠在一点。`, `${head}: step ${row.k} has denominator exactly 5<sup>${row.k}</sup> and folds into the cell ${binText(row.bin)}; on the flat torus every 0.25 + n sits on one point.`)
          : L(`${head}，5 不整除 (${int(row.a)}, ${int(row.b)})；折叠成 ${vec(row.folded.slice(0, 2))}，格 ${binText(row.bin)}，beyondWaist = ${row.flag ? 1 : 0}。`, `${head}, 5 does not divide (${int(row.a)}, ${int(row.b)}); folded to ${vec(row.folded.slice(0, 2))}, bin ${binText(row.bin)}, beyondWaist = ${row.flag ? 1 : 0}.`);
      }
    }
  }
  function legendItems() {
    const out = [],
      s = state.scene;
    out.push(['cy', s === 'rotor' ? L('折叠后的步 · 当前格 · 腰', 'folded steps · current bin · waist') : L('折叠点 · 弦 · 八分体与腰', 'folded points · chord · octant and waist')]);
    out.push(['vi', s === 'rotor' ? L('旋子 r₅ · 越过腰', 'rotor r₅ · beyond the waist') : L('喉格 (7, 0, 0, 0) · 越过腰 · |w| 球壳', 'throat bin (7, 0, 0, 0) · beyond the waist · |w| shells')]);
    if (state.layers.flat) out.push(['mg', s === 'rotor' ? L('平直环面 x mod 1', 'flat torus x mod 1') : L('平直标尺与长大的距离', 'flat ruler and the growing distance')]);
    out.push(['am', L('当前的量', 'current quantity')]);
    return out;
  }
  /** The note of the live frame: a long form for the card panel and a short one for a cited figure or a phone. */
  function noteOf(m) {
    const row = m.row;
    switch (state.scene) {
      case 'lever': {
        const r16 = leverAt(2, state.delta),
          rows = [0, 1, 2].map((k) => leverAt(k, state.delta)),
          seq = rows.map((x) => fstr(x.dF2)).join(' → '),
          from = rows.findIndex((x) => x.below),
          allBelow = from === 0;
        const tailZh = allBelow ? '始终小于 1/8' : `从 r = ${fstr(rows[from].r)} 起小于 1/8`,
          tailEn = allBelow ? 'staying below 1/8' : `below 1/8 from r = ${fstr(rows[from].r)} on`;
        return {
          long: [
            `顶点是原点，外面的球面是腰 r = 1。品红的两条平直射线 u = (r, 0, 0) 与 v = (r, δr, 0) 夹角不变，它们之间的平直距离 δr 随 r 长大，r = 4 起跑出舞台；青色的两点是折叠后的 Φ(u)、Φ(v)，随 r 变大一起缩回顶点的紫色喉格，青色弦距平方 ${seq}，${tailZh}。`,
            `The apex is the origin and the outer sphere is the waist r = 1. The two magenta flat rays u = (r, 0, 0) and v = (r, δr, 0) keep one angle while the flat distance δr between them grows with r and leaves the stage from r = 4; the two cyan points are the folded Φ(u) and Φ(v), which shrink back together towards the violet throat bin at the apex, their cyan squared chord ${seq}, ${tailEn}.`
          ],
          fig: [`r = 16：平直距离平方 ${fstr(r16.flat)}，折叠弦距平方 ${fstr(r16.dF2)} &lt; 1/8。`, `r = 16: flat squared distance ${fstr(r16.flat)}, folded squared chord ${fstr(r16.dF2)} &lt; 1/8.`]
        };
      }
      case 'coland':
        return {
          long: [
            '微观点 1/r 在腰里面（青色环），宏观点 r 在腰外面（紫色环）。凯莱折叠把它们送到 w 相反的两点，克莱因折叠取绝对值后，两个环落在 x 棱上的同一个珠子，只差 1 位腰标志；淡青色的小方块是它们共用的格。r = 8 时同落 (63/65, 16/65, 0, 0)，格 (7, 1, 0, 0)。',
            'The micro point 1/r lies inside the waist (cyan ring), the macro point r outside it (violet ring). The Cayley fold sends them to two points with opposite w; after the Klein fold takes absolute values both rings sit on one bead on the x edge, told apart only by the one-bit waist flag, and the pale cyan cube is the bin they share. At r = 8 both land on (63/65, 16/65, 0, 0), bin (7, 1, 0, 0).'
          ],
          fig: ['r = 8 与 1/8 同落 (63/65, 16/65, 0, 0)，同在格 (7, 1, 0, 0)，只差腰标志。', 'r = 8 and 1/8 land on (63/65, 16/65, 0, 0), in the bin (7, 1, 0, 0), told apart only by the waist flag.']
        };
      case 'throat':
        return {
          long: [
            `两个远点 (16, 0, 0) 与 (r<sub>B</sub>, 0, 0) 在平直标尺上越离越远，都跑出了舞台；折叠后两点都落在顶点的紫色喉格 (7, 0, 0, 0) 里，旁边的放大镜把喉格放大 ${MAG} 倍，两个紫色环都在格内。r<sub>B</sub> = 1000 时平直距离平方 968256，折叠弦距平方 968256/257000257 &lt; 1/8。`,
            `The two far points (16, 0, 0) and (r<sub>B</sub>, 0, 0) drift apart on the flat ruler and both leave the stage; folded, both fall into the violet throat bin (7, 0, 0, 0) at the apex, and the loupe beside it magnifies the bin ${MAG} times, both violet rings inside. At r<sub>B</sub> = 1000 the flat squared distance is 968256 and the folded squared chord 968256/257000257 &lt; 1/8.`
          ],
          fig: ['平直 968256，折叠 968256/257000257 &lt; 1/8，两点同在喉格 (7, 0, 0, 0)。', 'Flat 968256, folded 968256/257000257 &lt; 1/8, both in the throat bin (7, 0, 0, 0).']
        };
      case 'fovea':
        return {
          long: [
            '注视点从原点挪向 ★₁ = (1000, 0, 0)，每一档都先平移 u ↦ u − u<sub>f</sub> 再折叠。开始时两颗星挤在放大镜里的喉格中，弦距平方 1/1002003002002；拖琥珀手柄，伴星 ★₂ 沿 x 棱走向腰。注视点落到 ★₁ 上时，★₁ 回到顶点的中央凹（青色环），★₂ 落到腰上的格 (0, 7, 0, 0)，弦距平方 1/2；旧原点退进喉格（紫色环）。',
            'The focus moves from the origin to ★₁ = (1000, 0, 0); every stop first shifts u ↦ u − u<sub>f</sub> and then folds. At the start both stars crowd into the throat bin in the loupe, squared chord 1/1002003002002; drag the amber handle and the companion ★₂ walks along the x edge towards the waist. With the focus on ★₁, ★₁ is back at the fovea at the apex (cyan ring), ★₂ lands in the waist bin (0, 7, 0, 0) at squared chord 1/2, and the old origin recedes into the throat bin (violet ring).'
          ],
          fig: ['对焦后 ★₂ 落在腰格 (0, 7, 0, 0)，弦距平方从 1/1002003002002 变成 1/2。', 'After the focus, ★₂ lands in the waist bin (0, 7, 0, 0) and the squared chord goes from 1/1002003002002 to 1/2.']
        };
      default:
        return {
          long: [
            '这张卡把隐藏的 |w| 竖着画在墙 y = 0 上。紫色圆是 w–x 平面里的单位圆，旋子 r₅ = (3, 4, 0, 0)/5 每步转同一个角，第 k 步的分母恰是 5<sup>k</sup>；克莱因折叠把每一步送进右上的四分之一圆（青色珠），落进各不相同的 1/8 格。右边的品红小圆是平直环面 x mod 1：0.25、1.25、…、1000.25 叠成一点。',
            'This card lifts the hidden |w| up the wall y = 0. The violet circle is the unit circle of the w–x plane; the rotor r₅ = (3, 4, 0, 0)/5 turns by one angle per step, and step k has denominator exactly 5<sup>k</sup>; the Klein fold sends each step into the upper right quarter circle (cyan beads), into 1/8 bins that all differ. The small magenta circle on the right is the flat torus x mod 1: 0.25, 1.25, …, 1000.25 sit on one point.'
          ],
          fig: ['第 3 步折叠成 (117/125, 44/125)，分母 125 = 5³；平直环面把 0.25 + n 叠成一点。', 'Step 3 folds to (117/125, 44/125), denominator 125 = 5³; the flat torus puts every 0.25 + n on one point.']
        };
    }
  }
  const kept = (html) => html.replace(/(^|[\s(])((?:&lt;|&gt;|[=≈≥≤<>]) −?\d[\d./]*)/g, '$1<span class="nb">$2</span>').replace(/ℚ/g, '<span class="nm">ℚ</span>');
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const row = m.row;
    const pill = {
      lever: () => [DF, row ? fstr(row.dF2) : '≈ ' + kit.fix(m.dF, 5)],
      coland: () => ['beyondWaist', '1 · 0'],
      throat: () => [L('格', 'Bin'), row ? binText(row.fv.bin) : '—'],
      fovea: () => [DF, row ? fstr(row.dF2) : '≈ ' + kit.fix(m.dF, 5)],
      rotor: () => ['5<sup>k</sup>', row ? String(row.den) : '—']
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
  function tags(m) {
    if (TRV.thumbMode) return;
    const s = state.scene,
      row = m.row,
      lens = state.lens;
    if (s !== 'rotor') {
      sc.tag('ax', [1.08, 0, 0], 'x', 'raw small c-ik', { occlude: false });
      sc.tag('ay', [0, 1.08, 0], 'y', 'raw small c-ik', { occlude: false });
      sc.tag('az', [0, 0, 1.08], 'z', 'raw small c-ik', { occlude: false });
      sideTag('waist', [0.5, 0.62, 0.62], L('腰 r = 1 · w = 0', 'waist r = 1 · w = 0'), 'raw backed small c-cy', screenSide([0.5, 0.62, 0.62]), 10);
    }
    if (s === 'lever') {
      sideTag('pu', m.bu, 'Φ(u)', 'raw backed c-cy', -1, 10, 10);
      sideTag('pv', m.bv, 'Φ(v)', 'raw backed c-cy', 1, 10, -6);
      if (state.layers.flat) {
        const far = m.r > FLAT_MAX;
        sideTag('flatU', flatAt(FLAT_MAX + 0.12), far ? `r = ${row ? fstr(row.r) : fmt(m.r, 1)} →` : 'L³', 'raw backed c-mg', screenSide(flatAt(FLAT_MAX)), 8);
        sideTag('flatGap', flatAt(FLAT_MAX + 0.12, LEVER_DIR()), `‖u − v‖² ${row ? '= ' + fstr(row.flat) : approx(m.flatF, 1)}`, 'raw backed c-mg', screenSide(flatAt(FLAT_MAX, LEVER_DIR())), 8);
      }
      sideTag('chord', scale(add(m.bu, m.bv), 0.5), `${DF} ${row ? '= ' + fstr(row.dF2) : sci(m.dF)}`, 'raw backed c-cy', 1, 26, 18);
      sideTag('throat', [0.13, 0.13, 0.2], lens ? L('喉格', 'throat bin') : '(7, 0, 0, 0)', 'raw backed small c-vi', -1, 12, -8);
    } else if (s === 'coland') {
      const at = m.bu;
      sideTag('land', at, row ? vec(row.fu.folded) : `x ${approx(at[0], 3)}`, 'raw backed c-cy', -1, 14, 16);
      if (row && state.layers.grid) sideTag('bin', [lerp(row.fu.bin[1] / 8, (row.fu.bin[1] + 1) / 8, 0.5), 0.0625, 0.13], `${BIN_NAME()} ${binText(row.fu.bin)}`, 'raw backed small c-cy', 1, 12, -10);
      if (state.layers.flat) {
        sideTag('micro', flatAt(1 / m.r), `1/r = ${row ? fstr(quo(ONE, row.r)) : fmt(1 / m.r, 3)}`, 'raw backed small c-mg', 1, 10, 12);
        sideTag('macro', flatAt(Math.min(m.r, FLAT_MAX) + (m.r > FLAT_MAX ? 0.12 : 0)), `r = ${row ? fstr(row.r) : fmt(m.r, 2)}${m.r > FLAT_MAX ? ' →' : ''}`, 'raw backed c-mg', screenSide(flatAt(FLAT_MAX)), 8);
      }
      sideTag('throat', [0.13, 0.13, 0.2], lens ? L('喉格', 'throat bin') : '(7, 0, 0, 0)', 'raw backed small c-vi', -1, 12, -8);
    } else if (s === 'throat' || s === 'fovea') {
      const a = loupe(m.bu),
        b = loupe(m.bv);
      const nameA = s === 'throat' ? '(16, 0, 0)' : '★₁',
        nameB = s === 'throat' ? `(${row ? fstr(row.r) : fmt(m.r, 0)}, 0, 0)` : '★₂';
      if (m.bu[0] <= 0.125) sideTag('la', a, nameA, 'raw backed small c-vi', 1, 10, 12);
      if (m.bv[0] <= 0.125) sideTag('lb', b, nameB, 'raw backed small c-vi', 1, 10, -12);
      sideTag('loupe', add(LO, [0, 0, 0.125 * MAG]), L(`放大镜 ×${MAG} · 喉格 (7, 0, 0, 0)`, `loupe ×${MAG} · throat bin (7, 0, 0, 0)`), 'raw backed small c-vi', screenSide(LO), 6, -8);
      sideTag('chord', s === 'fovea' && m.bv[0] > 0.125 ? scale(add(m.bu, m.bv), 0.5) : add(LO, [0.125 * MAG, 0, 0]), `${DF} ${row ? '= ' + fstr(row.dF2) : sci(m.dF)}`, 'raw backed c-cy', 1, 14, 18);
      if (s === 'fovea' && m.bv[0] > 0.125) sideTag('star2', m.bv, `★₂ · ${row ? binText(row.fv.bin) : ''}`, 'raw backed c-cy', -1, 12, 10);
      if (s === 'fovea' && m.bu[0] > 0.125) sideTag('star1', m.bu, '★₁', 'raw backed c-vi', 1, 10, -10);
      if (s === 'throat' && state.layers.flat) sideTag('flatGap', flatAt(FLAT_MAX + 0.12), `‖u − v‖² ${row ? '= ' + fstr(row.flat) : approx(m.flatF, 0)} →`, 'raw backed c-mg', screenSide(flatAt(FLAT_MAX)), 8);
      if (s === 'fovea' && state.layers.flat) sideTag('flatFocus', flatAt(FLAT_MAX + 0.12), `u<sub>f</sub> = ${row ? fstr(row.focus) : fmt(1000 - m.d, 1)} →`, 'raw backed c-mg', screenSide(flatAt(FLAT_MAX)), 8);
    } else {
      sc.tag('ax', [1.1, ROT_Y, 0], 'x', 'raw small c-ik', { occlude: false });
      sc.tag('aw', [0, ROT_Y, 1.1], '|w|', 'raw small c-ik', { occlude: false });
      const row2 = m.row || m.prev,
        fp = rotPt(fval(row2.folded[0]), fval(row2.folded[1]));
      sideTag('step', fp, `${vec(row2.folded.slice(0, 2))} · ${binText(row2.bin)}`, 'raw backed c-cy', 1, 14, -4);
      const up = rotPt(fval(row2.w), fval(row2.x));
      if (row2.k > 0 && (fval(row2.w) < 0 || fval(row2.x) < 0)) sideTag('stepU', up, `r₅<sup>${row2.k}</sup>`, 'raw backed small c-vi', screenSide(up), 10);
      if (state.layers.flat) sideTag('torus', add(TORUS_C, [0, 0, TORUS_R + 0.06]), L(`x mod 1：0.25 + n 叠成一点`, `x mod 1: every 0.25 + n on one point`), 'raw backed small c-mg', 1, 4, -10);
    }
  }
  /** Labels keep near their anchors and stay off the title, the buttons, the legend, the handle and each other. */
  function fitLabels(keep = []) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), ...Array.from($('legend')?.children || []), $('hudTr'), handle].filter((el) => !el.hidden && el.getClientRects().length && getComputedStyle(el).display !== 'none').map((el) => el.getBoundingClientRect());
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

  /* ---------- the stage, frame by frame ---------- */
  /** The world point of the amber handle for a rail value v of the scene. */
  function handleWorld(v) {
    const t = clamp(v, 0, RAILS[state.scene].max);
    switch (state.scene) {
      case 'lever':
        return ballF([leverR(t), 0, 0]);
      case 'coland':
        return ballF([colandR(t), 0, 0]);
      case 'throat':
        return loupe(ballF([throatR(t), 0, 0]));
      case 'fovea': {
        const p = ballF([foveaD(t) + 1, 0, 0]);
        return p[0] <= 0.125 ? loupe(p) : p;
      }
      default:
        return rotPt(cs(ROT_ANGLE * t), sn(ROT_ANGLE * t));
    }
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    sc.begin();
    drawOctant();
    const s = state.scene,
      row = m.row,
      lay = state.layers;
    if (s === 'lever') {
      const dir = LEVER_DIR();
      if (lay.flat) {
        drawRuler([
          [1, 0, 0],
          dir
        ]);
        flatMark('flatU', m.r);
        flatMark('flatV', norm(m.v), dir);
        if (norm(m.v) <= FLAT_MAX) sc.line([flatAt(m.r), add(RULER, m.v)], { color: P.magenta, width: 3, alpha: 0.95 });
      }
      sc.line([m.bu, m.bv], { color: P.cyan, width: 3, alpha: 0.95 });
      if (lay.fold) {
        foldPath(m.r, m.bu, m.wu < 0 ? P.violet : P.cyan);
        foldPath(norm(m.v), m.bv, m.wv < 0 ? P.violet : P.cyan, dir);
      }
      foldMark('pu', m.bu, m.wu < -1e-12);
      foldMark('pv', m.bv, m.wv < -1e-12);
      if (row && lay.grid) binCell('binU', row.fu.bin, P.cyan, 0.18);
    } else if (s === 'coland') {
      if (lay.flat) {
        drawRuler([[1, 0, 0]]);
        flatMark('flatMacro', m.r);
        flatMark('flatMicro', 1 / m.r);
      }
      if (lay.fold) {
        foldPath(m.r, m.bu, P.violet);
        foldPath(1 / m.r, m.bv, P.cyan);
      }
      sc.bead(m.bu, { color: P.cyan, r: 5, key: 'land' });
      sc.ring(m.bu, { color: P.violet, r: 9, normal: cam.D, key: 'macroRing' });
      sc.ring(m.bu, { color: P.cyan, r: 13, normal: cam.D, key: 'microRing' });
      const bin = binF([m.wu, ...m.bu]);
      if (lay.grid) binCell('binU', bin, P.cyan, 0.2);
    } else if (s === 'throat' || s === 'fovea') {
      drawLoupe();
      if (lay.flat) drawRuler([[1, 0, 0]]);
      const inA = m.bu[0] <= 0.125,
        inB = m.bv[0] <= 0.125;
      // the points in the octant, and those inside the throat bin once more in the loupe
      foldMark('pA', m.bu, m.wu < -1e-12, 4);
      foldMark('pB', m.bv, m.wv < -1e-12, 4);
      if (inA) foldMark('lA', loupe(m.bu), m.wu < -1e-12, 5);
      if (inB) foldMark('lB', loupe(m.bv), m.wv < -1e-12, 5);
      if (inA && inB) sc.line([loupe(m.bu), loupe(m.bv)], { color: P.cyan, width: 2.4, alpha: 0.95 });
      else sc.line([m.bu, m.bv], { color: P.cyan, width: 3, alpha: 0.95 });
      if (s === 'fovea') {
        foldMark('pO', m.bo, m.wo < -1e-12, 3.5);
        if (m.bo[0] <= 0.125) foldMark('lO', loupe(m.bo), m.wo < -1e-12, 3.5);
        const bin = binF([m.wv, ...m.bv]);
        if (lay.grid) binCell('binV', bin, P.cyan, 0.2);
      }
      if (lay.fold && lay.flat && s === 'throat') foldPath(FLAT_MAX, m.bv, P.violet);
    } else drawRotor(m);
    // the current quantity: slid towards the viewer, so that no solid in front can cut it
    const here = handleWorld(state.ts[s]),
      fwd = add(here, scale(cam.D, 1.6));
    sc.bead(fwd, { color: P.amber, r: 6, key: 'current' });
    if (TRV.still) sc.ring(fwd, { color: P.amber, r: 11, normal: cam.D, key: 'stillHalo' });
    tags(m);
    sc.end();
    handle.hidden = TRV.still;
    const q = sc.p(here);
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels([[q[0], q[1], 18]]);
  }

  /* ---------- the strip ---------- */
  const PAD = [50, 14, 10, 22];
  const powLabel = (e) => (e === 0 ? '1' : `10${String(e).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`);
  function drawPlot(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot');
    if (!cv.clientWidth || !cv.clientHeight) return;
    const s = state.scene,
      titleEl = $('plotTitle'),
      meta = $('plotMeta');
    const eTicks = (lo, hi, step = 1) => range(Math.floor((hi - lo) / step) + 1).map((i) => [10 ** (lo + i * step), powLabel(lo + i * step)]);
    if (s === 'lever') {
      const d = fval(DELTAS[state.delta]);
      const chordCurve = sample(120, (u) => {
        const r = 0.8 * 25 ** u;
        return [r, dF2F([r, 0, 0], [r, d * r, 0])];
      });
      // the title follows the curve of this δ: d_F²(1) = 1/18 for δ = 1/2, but 1/6 for δ = 1 and 1/3 for δ = 2
      const r0 = leverAt(0, state.delta),
        allBelow = r0.below && chordCurve.every(([, y]) => y < 0.125);
      titleEl.textContent = allBelow
        ? L(`平直距离平方 δ²r² 随 r 长大；δ = ${fstr(DELTAS[state.delta])} 时折叠弦距平方 d_F² 全程在 1/8 之下，r ≥ 1 后随 r 缩小`, `The flat squared distance δ²r² grows with r; for δ = ${fstr(DELTAS[state.delta])} the folded squared chord d_F² stays below 1/8 throughout and shrinks as r grows from 1`)
        : L(`平直距离平方 δ²r² 随 r 长大；折叠弦距平方 d_F² 在 r = 1 处为 ${fstr(r0.dF2)}（高于 1/8），随 r 增大跌入 1/8 之下`, `The flat squared distance δ²r² grows with r; the folded squared chord d_F² is ${fstr(r0.dF2)} (> 1/8) at r = 1, then shrinks below 1/8 as r grows`);
      meta.textContent = `δ = ${fstr(DELTAS[state.delta])}`;
      const g = kit.plot(cv, { x: [0.8, 20], y: [1e-6, 1e3], logX: true, logY: true, pad: PAD });
      g.axes({ xTicks: [1, 4, 16].map((r) => [r, `r = ${r}`]), yTicks: [...eTicks(-6, 2, 2), [0.125, '1/8']] });
      g.hline(0.125, P.violet, { dash: [5, 4], width: 1.2 });
      g.line(sample(120, (u) => {
        const r = 0.8 * 25 ** u;
        return [r, d * d * r * r];
      }), P.magenta, { width: 2 });
      g.line(chordCurve, P.cyan, { width: 2 });
      [0, 1, 2].forEach((k) => {
        const row = leverAt(k, state.delta),
          r = 4 ** k;
        g.dot(r, fval(row.flat), P.magenta, 3.5);
        g.dot(r, fval(row.dF2), k === m.k && m.exact ? P.amber : P.cyan, k === m.k && m.exact ? 5 : 3.5);
      });
      g.vline(m.r, P.amber, { width: 1.6 });
    } else if (s === 'coland') {
      titleEl.textContent = L('w 在腰 r = 1 处换号，|w| 对 r 与 1/r 相同：所以克莱因折叠后两点重合，只剩腰标志', 'w changes sign at the waist r = 1 and |w| is the same for r and 1/r: after the Klein fold the two points coincide, and only the waist flag is left');
      meta.textContent = `r = ${m.row ? fstr(m.row.r) : fmt(m.r, 2)}`;
      const g = kit.plot(cv, { x: [-3.3, 3.3], y: [-1.12, 1.12], pad: PAD });
      g.axes({ xTicks: [-3, -2, -1, 0, 1, 2, 3].map((e) => [e, e < 0 ? `1/${2 ** -e}` : String(2 ** e)]), yTicks: [[-1, '−1'], [0, '0'], [1, '1']] });
      g.hline(0, P.ink, { alpha: 0.4 });
      const wOf = (e) => {
        const r2 = 4 ** e;
        return (1 - r2) / (1 + r2);
      };
      g.line(sample(80, (u) => [-3.3 + 3.3 * u, wOf(-3.3 + 3.3 * u)]), P.cyan, { width: 2 });
      g.line(sample(80, (u) => [3.3 * u, wOf(3.3 * u)]), P.violet, { width: 2 });
      g.line(sample(120, (u) => [-3.3 + 6.6 * u, abs(wOf(-3.3 + 6.6 * u))]), P.ink, { width: 1.2, dash: [4, 4], alpha: 0.7 });
      const e = m.t;
      g.dot(e, wOf(e), P.violet, 4.5);
      g.dot(-e, wOf(-e), P.cyan, 4.5);
      g.hline(abs(wOf(e)), P.amber, { width: 1.2, dash: [3, 3] });
      g.vline(e, P.amber, { width: 1.4 });
      g.vline(-e, P.amber, { width: 1.4, alpha: 0.6 });
    } else if (s === 'throat') {
      titleEl.textContent = L('远点 r_B 越远，平直距离平方越大，折叠弦距平方始终小于 1/8', 'The farther r_B, the larger the flat squared distance; the folded squared chord stays below 1/8');
      meta.textContent = `r_B = ${m.row ? fstr(m.row.r) : fmt(m.r, 0)}`;
      const g = kit.plot(cv, { x: [14, 1400], y: [1e-8, 1e7], logX: true, logY: true, pad: PAD });
      g.axes({ xTicks: RB.map((r) => [r, String(r)]), yTicks: [...eTicks(-8, 6, 2), [0.125, '1/8']] });
      g.hline(0.125, P.violet, { dash: [5, 4], width: 1.2 });
      g.line(sample(160, (u) => {
        const r = 16.05 * (1400 / 16.05) ** u;
        return [r, (r - 16) ** 2];
      }), P.magenta, { width: 2 });
      g.line(sample(160, (u) => {
        const r = 16.05 * (1400 / 16.05) ** u;
        return [r, dF2F([16, 0, 0], [r, 0, 0])];
      }), P.cyan, { width: 2 });
      RB.forEach((r, k) => {
        const row = throatAt(k);
        if (k) g.dot(r, fval(row.flat), P.magenta, 3.5);
        if (k) g.dot(r, fval(row.dF2), k === m.k && m.exact ? P.amber : P.cyan, k === m.k && m.exact ? 5 : 3.5);
      });
      g.vline(m.r, P.amber, { width: 1.6 });
    } else if (s === 'fovea') {
      titleEl.textContent = L('双星的折叠弦距平方随注视距离 d 变化：d = 0 时等于 1/2', 'The squared chord of the binary star against the focus distance d: 1/2 at d = 0');
      meta.textContent = `d = ${m.row ? fstr(m.row.d) : fmt(m.d, 2)}`;
      const g = kit.plot(cv, { x: [-0.15, 4.15], y: [1e-13, 3], logY: true, pad: PAD });
      g.axes({ xTicks: DS.map((d, k) => [k, `d = ${d}`]), yTicks: [...eTicks(-12, 0, 3), [0.125, '1/8']] });
      g.hline(0.125, P.violet, { dash: [5, 4], width: 1.2 });
      g.line(sample(200, (u) => {
        const d = foveaD(4 * u);
        return [4 * u, dF2F([d, 0, 0], [d + 1, 0, 0])];
      }), P.cyan, { width: 2 });
      DS.forEach((_, k) => {
        const row = foveaAt(k);
        g.dot(k, fval(row.dF2), k === m.k && m.exact ? P.amber : P.cyan, k === m.k && m.exact ? 5 : 3.5);
      });
      g.vline(m.t, P.amber, { width: 1.6 });
    } else {
      titleEl.textContent = L('旋子第 k 步折叠后的 |x| 各不相同（紫），平直环面上 0.25 + n 的位置总是 0.25（品红）', 'The folded |x| of rotor step k differs from step to step (violet); on the flat torus 0.25 + n always sits at 0.25 (magenta)');
      meta.textContent = `k = ${m.row ? m.row.k : fmt(m.t, 2)}`;
      const g = kit.plot(cv, { x: [-0.4, 5.4], y: [0, 1.08], pad: PAD });
      g.axes({ xTicks: range(6).map((k) => [k, `5^${k}`.replace(/\^(\d)/, (_, d) => '⁰¹²³⁴⁵'[d])]), yTicks: [[0, '0'], [0.25, '0.25'], [0.5, '1/2'], [1, '1']] });
      range(6).forEach((k) => {
        const row = rotorAt(k),
          on = m.exact && k === m.k;
        g.dot(k, 0.25, P.magenta, 3.5);
        g.dot(k, fval(row.folded[1]), on ? P.amber : P.violet, on ? 5 : 3.8);
      });
      g.hline(0.25, P.magenta, { width: 1, alpha: 0.5, dash: [4, 4] });
      g.vline(m.t, P.amber, { width: 1.6 });
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  const pointText = (name, f) => `${name} → Φ = ${vec(f.c)} · ${BIN_NAME()} ${binText(f.bin)} · ${flagText(f)}`;
  function readings(m) {
    const row = m.row,
      s = state.scene;
    const ok = '<span class="nummark">✓</span>';
    if (s === 'rotor') {
      const r = row || m.prev;
      put('roU', `r₅<sup>${r.k}</sup> = (${int(r.a)}, ${int(r.b)}, 0, 0)/${r.den} · ${L('折叠', 'folded')} ${vec(r.folded.slice(0, 2))} · ${BIN_NAME()} ${binText(r.bin)} · beyondWaist = ${r.flag ? 1 : 0}`);
      put('roV', `w² + x² = 1 ${r.unit ? ok : '✗'} · ${L('5 不同时整除两个分子', '5 does not divide both numerators')} ${r.irreducible ? ok : '✗'}`);
      put('roFlat', `x mod 1: 0.25, 1.25, 2.25, …, 1000.25 ↦ 0.25`);
      put('roChord', L(`前 ${r.k + 1} 步的格：${range(r.k + 1).map((j) => binText(rotorAt(j).bin)).join('、')}`, `bins of the first ${r.k + 1} steps: ${range(r.k + 1).map((j) => binText(rotorAt(j).bin)).join(', ')}`));
      put('roExtra', `(1, 2, 0, 0)² = (${int(S5.square[0])}, ${int(S5.square[1])}, 0, 0) → |·|/5 = r₅ ${S5.foldsToR5 ? ok : '✗'} · S5: ${L('范数 5', 'norm 5')} ${S5.norm5}/${S5.count}, κ = 1/5 ${S5.kappa5}/${S5.count}`);
      put('roKey', `5<sup>${r.k}</sup> = ${r.den}`);
      put('roKeySub', ' · ' + L('分母恰为 5 的幂', 'the denominator is exactly a power of 5'));
    } else if (!row) {
      put('roU', approx(m.bu[0], 4));
      put('roV', approx(m.bv[0], 4));
      put('roFlat', approx(m.flatF, 2));
      put('roChord', sci(m.dF));
      put('roExtra', L('时间轴停在整档时读数逐位精确。', 'The readings are exact digit by digit when the rail rests on a stop.'));
      put('roKey', `${DF} ${sci(m.dF)}`);
      put('roKeySub', '');
    } else {
      const names = {
        lever: ['u', 'v'],
        coland: ['r', '1/r'],
        throat: ['farA', 'farB'],
        fovea: ['★₁ − u<sub>f</sub>', '★₂ − u<sub>f</sub>']
      }[s];
      put('roU', pointText(`${names[0]} = ${vec(row.fu.u)}`, row.fu));
      put('roV', pointText(`${names[1]} = ${vec(row.fv.u)}`, row.fv));
      put('roFlat', `‖u − v‖² = ${fstr(row.flat)}`);
      put('roChord', `${fstr(row.dF2)} = ${fstr(row.chord)} ${row.agree ? ok : '✗'} · ${row.below ? '&lt; 1/8' : '≥ 1/8'}`);
      const extra = {
        lever: () => `δ = ${fstr(DELTAS[state.delta])} · ${L('三档', 'three stops')} ${[0, 1, 2].map((k) => fstr(leverAt(k, state.delta).dF2)).join(' → ')}`,
        coland: () => `${L('取绝对值后相同', 'equal after absolute values')} ${row.colanded ? ok : '✗'} · ${L('同格', 'same bin')} ${row.sameBin ? ok : '✗'} · ${DF} = w² = ${fstr(row.dF2)}`,
        throat: () => `uTest = (3/2, −4/3, 5), v₀ = (4, 0, 0): ${fstr(UTEST.dF2)} = ${fstr(UTEST.chord)} ${UTEST.agree ? ok : '✗'} · <span class="nm">‖</span>Φ(uTest)<span class="nm">‖</span>² = 1 ${UTEST.fu.unit ? ok : '✗'}`,
        fovea: () => `${L('旧原点', 'old origin')} ${vec(row.origin.u)} → ${BIN_NAME()} ${binText(row.origin.bin)} · ${flagText(row.origin)}`
      }[s]();
      put('roExtra', extra);
      const key = {
        lever: [`${DF} = ${fstr(row.dF2)}`, `${L('平直', 'flat')} ${fstr(row.flat)}`],
        coland: [`${binText(row.fu.bin)} = ${binText(row.fv.bin)}`, 'beyondWaist 1 ≠ 0'],
        throat: [`${DF} = ${fstr(row.dF2)} &lt; 1/8`, `${L('平直', 'flat')} ${fstr(row.flat)}`],
        fovea: [`${DF} = ${fstr(row.dF2)}`, `${L('★₂ 的格', 'bin of ★₂')} ${binText(row.fv.bin)}`]
      }[s];
      put('roKey', key[0]);
      put('roKeySub', ' · ' + key[1]);
    }
    put('roNote', L(`${L(...SCENE_NAME[s][state.lens])}：读数由页面用整数与分数现算；画面里的位置是浮点。`, `${L(...SCENE_NAME[s][state.lens])}: readings computed by the page in integers and fractions; the positions in the picture are floating point.`));
    deltaChips.set(String(state.delta), true);
    syncLayers();
    $('hint').textContent = L('拖琥珀手柄改本卡的量 · 拖空白处转视角 · 空格播放', 'drag the amber handle to change the card · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      lever: `Φ(u) = ((1 − ‖u‖²)/(1 + ‖u‖²), 2u/(1 + ‖u‖²)) · ${DF} = ‖u − v‖²/((1 + ‖u‖²)(1 + ‖v‖²))`,
      coland: 'Φ(u/‖u‖²) = (−w, x, y, z) · (|w|, |x|, |y|, |z|) + [w &lt; 0]',
      throat: 'quantizeOctant₈(a) = min(7, ⌊8a⌋) · r ≥ 16 ⇒ (7, 0, 0, 0)',
      fovea: `${DF}(u − u<sub>f</sub>, v − u<sub>f</sub>) = ‖u − v‖²/((1 + ‖u − u<sub>f</sub>‖²)(1 + ‖v − u<sub>f</sub>‖²))`,
      rotor: 'r₅ = (3 + 4i)/5 · (3 + 4i) = (2 + i)² · x mod 1'
    }[s];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(!!state.lens));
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
    rate: RAILS.lever.rate,
    step: 1,
    max: RAILS.lever.max,
    t: STILL.lever,
    format: (t) => {
      const v = settled(t),
        { k, f } = split2(v);
      switch (state.scene) {
        case 'lever':
          return f > 0 ? `r ${approx(leverR(v), 1)}` : `r = ${4 ** k}`;
        case 'coland':
          return f > 0 ? `r ${approx(colandR(v), 2)}` : `r = ${2 ** k} ↔ 1/${2 ** k}`;
        case 'throat':
          return f > 0 ? `r<sub>B</sub> ${approx(throatR(v), 0)}` : `r<sub>B</sub> = ${RB[Math.min(k, 3)]}`;
        case 'fovea':
          return f > 0 ? `d ${approx(foveaD(v), 2)}` : `d = ${DS[Math.min(k, 4)]}`;
        default:
          return f > 0 ? `k ${approx(v, 2)}` : `k = ${k} · 5<sup>${k}</sup>`;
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
    if (TRV.still || !TRV.figure || !window.IntersectionObserver) return;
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
    sc.view(camFor(state.scene, state.cam), TRV.still || booting ? 0 : ms);
  }
  function giveFocus(ev) {
    if (!ev || !(ev.detail > 0)) return;
    if (!stage.hasAttribute('tabindex')) stage.setAttribute('tabindex', '-1');
    stage.focus({ preventScroll: true });
  }
  const deltaChips = kit.chips($('deltaChips'), 'delta', (v) => {
    leave();
    state.delta = Number(v);
    title.key = '';
    paint();
  });
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = v === 'corner' ? 'panorama' : v;
    aim(600);
    paint();
  });
  const LAYER_KEYS = ['grid', 'flat', 'fold'];
  function syncLayers() {
    for (const b of document.querySelectorAll('[data-layer], [data-hud-layer]')) {
      const k = b.dataset.layer || b.dataset.hudLayer;
      b.setAttribute('aria-pressed', String(!!state.layers[k]));
    }
  }
  function toggleLayer(k, ev) {
    const on = !state.layers[k];
    if (!on && LAYER_KEYS.filter((x) => state.layers[x]).length === 1) {
      giveFocus(ev);
      return;
    }
    leave();
    state.layers[k] = on;
    title.key = '';
    syncLayers();
    giveFocus(ev);
    paint();
  }
  for (const b of document.querySelectorAll('[data-layer], [data-hud-layer]')) b.addEventListener('click', (ev) => toggleLayer(b.dataset.layer || b.dataset.hudLayer, ev));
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
    const fresh = FRESH();
    state.delta = fresh.delta;
    state.layers = { grid: true, flat: true, fold: true };
    const parked = TRV.still || TRV.reduceMotion || booting;
    state.ts[p.scene] = parked ? p.still : 0;
    setScene(p.scene);
    state.cam = 'panorama';
    camChips.set('corner', true);
    aim(600);
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.figure && !TRV.still && !TRV.reduceMotion) bootAutoplay(p.still);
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
    lever: () =>
      DELTAS.map((dq, di) => `δ = ${fstr(dq)}: ${[0, 1, 2].map((k) => {
        const row = leverAt(k, di);
        return `r = ${fstr(row.r)}: ${fstr(row.flat)} → ${fstr(row.dF2)} (${L('两种算法一致', 'both ways')} ${okm(row.agree)}, &lt; 1/8 ${okm(row.below)})`;
      }).join(', ')}`).join(L('；', '; ')),
    coland: () =>
      [1, 2, 3].map((k) => {
        const row = colandAt(k);
        return `r = ${fstr(row.r)}: Φ = ${vec(row.fu.c)}, Φ(1/r) = ${vec(row.fv.c)}, ${L('同落', 'co-landing')} ${okm(row.colanded)}, ${binText(row.fu.bin)}, beyondWaist ${row.fu.flag ? 1 : 0}/${row.fv.flag ? 1 : 0}`;
      }).join(L('；', '; ')),
    throat: () =>
      RB.slice(1).map((_, i) => {
        const row = throatAt(i + 1);
        return `(16, 0, 0) · (${fstr(row.r)}, 0, 0): ${fstr(row.flat)} → ${fstr(row.dF2)}, ${binText(row.fu.bin)} / ${binText(row.fv.bin)}`;
      }).join(', ') +
      `${L('；沿坐标轴从 r = ', '; along an axis the bin is (7, 0, 0, 0) from r = ')}${AXIS_LOCK.least}${L(' 起格都是 (7, 0, 0, 0)（r = ', ' on (r = ')}${AXIS_LOCK.before ? AXIS_LOCK.before.r : '—'}${L(' 落在 ', ' lands in ')}${AXIS_LOCK.before ? binText(AXIS_LOCK.before.bin) : '—'}${L('）', ')')}; uTest: E = ${fstr(UTEST.fu.E)}, Φ = ${vec(UTEST.fu.c)}, <span class="nm">‖</span>Φ<span class="nm">‖</span>² = 1 ${okm(UTEST.fu.unit)}, ${fstr(UTEST.dF2)} = ${fstr(UTEST.chord)} ${okm(UTEST.agree)}`,
    fovea: () =>
      DS.map((_, k) => {
        const row = foveaAt(k);
        return `d = ${fstr(row.d)}: ${fstr(row.dF2)}, ★₁ ${binText(row.fu.bin)}, ★₂ ${binText(row.fv.bin)}`;
      }).join(', '),
    rotor: () =>
      range(6).slice(1).map((k) => {
        const row = rotorAt(k);
        return `k = ${k}: (${int(row.a)}, ${int(row.b)})/${row.den} → ${binText(row.bin)} ${okm(row.irreducible && row.unit)}`;
      }).join(', ') +
      `${L('；六格互不相同 ', '; the six bins differ ')}${okm(new Set(range(6).map((k) => rotorAt(k).bin.join())).size === 6)}; S5: ${S5.norm5}/${S5.count} ${L('范数 5', 'norm 5')}, ${S5.kappa5}/${S5.count} κ = 1/5, (1 + 2i)² = −3 + 4i → r₅ ${okm(S5.foldsToR5)}`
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
  const rowOut = (row) =>
    row && {
      u: row.fu.u,
      v: row.fv.u,
      phiU: row.fu.c,
      phiV: row.fv.c,
      binU: row.fu.bin,
      binV: row.fv.bin,
      flagU: row.fu.flag,
      flagV: row.fv.flag,
      flat: row.flat,
      dF2: row.dF2,
      chord: row.chord,
      below: row.below
    };
  const PROBE = Object.freeze({
    get state() {
      const m = calc();
      return plain({
        scene: state.scene,
        t: clock.t,
        ts: { ...state.ts },
        max: clock.max,
        playing: clock.playing,
        preset: cards.current,
        lens: state.lens,
        delta: state.delta,
        layers: { ...state.layers },
        cam: state.cam,
        camera: { ...sc.cam },
        exact: m.exact,
        row: state.scene === 'rotor' ? m.row && { k: m.row.k, a: m.row.a, b: m.row.b, den: m.row.den, folded: m.row.folded, bin: m.row.bin, flag: m.row.flag } : rowOut(m.row),
        origin: state.scene === 'fovea' && m.row ? { u: m.row.origin.u, bin: m.row.origin.bin, flag: m.row.origin.flag } : null,
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    /** The mathematics of the page, without touching it. */
    fold: (u) => plain(foldQ(u.map((x) => (Array.isArray(x) ? [BigInt(x[0]), BigInt(x[1])] : whole(x))))),
    lever: (k, di = 0) => plain(rowOut(leverAt(clamp(k, 0, 2), clamp(di, 0, 2)))),
    coland: (k) => plain({ ...rowOut(colandAt(clamp(k, 0, 3))), colanded: colandAt(clamp(k, 0, 3)).colanded }),
    throat: (k) => plain(rowOut(throatAt(clamp(k, 0, 3)))),
    fovea: (k) => plain({ ...rowOut(foveaAt(clamp(k, 0, 4))), origin: foveaAt(clamp(k, 0, 4)).origin.bin }),
    rotor: (k) => plain(rotorAt(clamp(k, 0, 8))),
    uTest: () => plain(rowOut(UTEST)),
    axisLock: () => plain(AXIS_LOCK),
    s5: () => plain(S5),
    presets: plain(PRESETS),
    setPreset: (id) => cards.pick(id),
    setLens: (v) => setLens(v),
    setLayer: (k, on) => {
      if (!!state.layers[k] !== !!on) toggleLayer(k);
    },
    /** Viewport coordinates of the amber handle at the rail value v, for drag targets. */
    dragTarget: (v) => viewport(handleWorld(v))
  });
  window.__F64_FOLD__ = PROBE;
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
