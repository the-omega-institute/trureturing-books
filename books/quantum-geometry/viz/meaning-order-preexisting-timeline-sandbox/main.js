/* OMEGA//MEANING-LINE · 意义次序与预存时间线 · meaning order and the pre-existing timeline
   World (kit.stage3): x right, y away, z up. Integer vectors are drawn at the scale σ of the card; the small ball at the
   origin is the sphere of directions, of radius σ√2, so that q₀ = (1, 0, 1) and q* = (0, 1, 1) end on it. Its three
   coordinate great circles cut it into eight octants; the first one is the socket E₁/₈.
     crystal    a = (1, 0, 0), b = (2, 0, 0): T_a T_b = T_b T_a, a × b = 0, κ(a, b) = 1 on 8/8 steps; 48 thermal sand
                grains (random integer pairs, order by a coin, fixed seed) whose meanings average out
     commutator ½(q₀q* − q*q₀) = [0 : q₀ × q*] = [0 : −1, −1, 1]; the other order gives the opposite vector
     timeline   three levels of Stern–Brocot mediants s = a·q₀ + b·q*: s₀ … s₈; s_k × s_{k+1} = q₀ × q* at every step,
                κ(s_k, q*) = 1/4, 25/52, 4/7, 49/76, 3/4, 16/19, 25/28, 49/52, 1
     word       KleinAddr64 w₀ = 0x025BB7F000000000 (bit 63 sheet, bits 62–60 octant, bits 59–0 ten generations of six
                bits): each beat shifts bits 59–0 left by 6 and flips bit 63; the fovea [59:54] reads 9, 27, 45, 63
     aim        the target q*′ snaps to a primitive point of F₆₄ = {0, 1, 2, 3}³; the timeline a·q₀ + b·q*′ and the
                conserved meaning q₀ × q*′ are redrawn at once; a random drift on the same lattice for contrast
   The rail is the observer proper time τ ∈ [0, 8] of every card. The lens changes the words only (algebra lens: cross
   product, κ and bits; observer lens, MODEL: meaning, aim and proper time). Integers stay integers; fractions are
   reduced pairs [p, q], q > 0. A number is printed after “=” only when it is the value, after “≈” when it is rounded.
   Read-only probe: window.MEANING_DEBUG. */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const $ = (id) => document.getElementById(id);
  /* ?still=1 parks every card on its declared still frame with no playback, handle or orbit, like the cover (?thumb=1)
     and the labelled figure (?shot=1) of the shared runtime. ?theme= is accepted, and the page keeps the one night
     palette of the shared lab shell, whose contract has no paper palette for lab pages. */
  const QUERY = new URLSearchParams(location.search);
  const STILL = TRV.still || QUERY.get('still') === '1';
  const PI = Math.PI,
    TAU = 2 * PI;
  const cs = Math.cos,
    sn = Math.sin,
    hypot = Math.hypot,
    abs = Math.abs;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, u) => a + (b - a) * u;
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const add = (a, b) => a.map((x, i) => x + b[i]);
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  const scale = (a, k) => a.map((x) => x * k);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => (norm(a) > 1e-12 ? scale(a, 1 / norm(a)) : [0, 0, 1]);
  const lerp3 = (a, b, u) => a.map((x, i) => lerp(x, b[i], u));
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const isZero = (v) => v.every((x) => x === 0);
  const sub2 = (s) => `<sub>${s}</sub>`;
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const subDigits = (n) => String(n).replace(/\d/g, (c) => SUBS[c]);

  /* ---------- integers and fractions ---------- */
  const gcd = (a, b) => {
    a = abs(a);
    b = abs(b);
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const Q = (p, q = 1) => {
    if (q < 0) {
      p = -p;
      q = -q;
    }
    const g = gcd(p, q) || 1;
    return [p / g, q / g];
  };
  const qval = ([p, q]) => p / q;
  const qadd = ([a, b], [c, d]) => Q(a * d + c * b, b * d);
  const qsub = ([a, b], [c, d]) => Q(a * d - c * b, b * d);
  const qcmp = ([a, b], [c, d]) => Math.sign(a * d - c * b);
  const int = (x) => (x < 0 ? '−' + abs(x) : String(x));
  const qstr = ([p, q]) => int(p) + (q === 1 ? '' : '/' + q);
  const vstr = (v) => `(${v.map(int).join(', ')})`;
  const vfrac = (v) => `(${v.map(qstr).join(', ')})`;
  const n2 = (v) => dot(v, v);
  /** κ(u, v) = ⟨u, v⟩²/(‖u‖²‖v‖²), exact. */
  const kap = (u, v) => Q(dot(u, v) ** 2, n2(u) * n2(v));
  const kapX = (u, v) => dot(u, v) ** 2 / (n2(u) * n2(v));
  const fx = (x, d = 4) => kit.fix(x, d);
  /** “= 3/4” for a fraction, “≈ 0.6512” for a decimal. */
  const isQ = (q) => `= ${qstr(q)}`;
  const isX = (x, d = 4) => (abs(x - Math.round(x)) < 1e-12 ? `= ${int(Math.round(x))}` : `≈ ${fx(x, d)}`);

  /* ---------- the core: two points, their meaning and the mediant timeline ---------- */
  const Q0 = [1, 0, 1],
    QS = [0, 1, 1],
    M0 = cross(Q0, QS);
  const LMAX = 3;
  /** Stern–Brocot mediants between (1, 0) and (0, 1), LMAX levels deep: the coefficients (a, b) of s = a·q₀ + b·q*. */
  const MEDIANTS = (() => {
    let s = [
      [1, 0],
      [0, 1]
    ];
    for (let l = 0; l < LMAX; l++) {
      const o = [s[0]];
      for (let i = 1; i < s.length; i++) o.push([s[i - 1][0] + s[i][0], s[i - 1][1] + s[i][1]], s[i]);
      s = o;
    }
    return s;
  })();
  const STEPS = MEDIANTS.length - 1;
  const comb = (a, b, u, v) => [a * u[0] + b * v[0], a * u[1] + b * v[1], a * u[2] + b * v[2]];
  const lines = new Map();
  /** The timeline from q₀ to the target t: points, fidelities, meanings of the steps, determinants. Cached per target. */
  function timeline(t) {
    const key = t.join();
    if (lines.has(key)) return lines.get(key);
    const pts = MEDIANTS.map(([a, b]) => comb(a, b, Q0, t)),
      M = cross(Q0, t),
      kappa = pts.map((s) => kap(s, t));
    const steps = range(STEPS).map((k) => ({
      M: cross(pts[k], pts[k + 1]),
      det: MEDIANTS[k][0] * MEDIANTS[k + 1][1] - MEDIANTS[k][1] * MEDIANTS[k + 1][0],
      dk: qsub(kappa[k + 1], kappa[k])
    }));
    const dead = isZero(M);
    const out = {
      t,
      pts,
      M,
      M2: n2(M),
      kappa,
      steps,
      dead,
      conserved: steps.filter((s) => same(s.M, M)).length,
      rising: !dead && kappa.every((k, i) => i === 0 || qcmp(k, kappa[i - 1]) > 0),
      k0: kap(Q0, t),
      telescoped: steps.reduce((s, x) => qadd(s, x.dk), [0, 1])
    };
    lines.set(key, out);
    return out;
  }
  const LINE = timeline(QS);
  /** The direction of card 2 at τ: uniformly along the great circle from q₀ to q* (60°), τ = 8 at q*. */
  const sweepAt = (tau) => kit.v3.slerp(unit(Q0), unit(QS), clamp(tau / STEPS, 0, 1));
  /** A decimal that is a fraction with a denominator up to 64, as that fraction; else null. */
  const small2 = (x) => {
    for (let q = 1; q <= 64; q++) {
      const p = Math.round(x * q);
      if (abs(x - p / q) < 1e-12) return Q(p, q);
    }
    return null;
  };
  /** The point of a timeline at the proper time τ ∈ [0, 8]: on the segment from s_k to s_{k+1}. */
  const along = (pts, tau) => {
    const k = clamp(Math.floor(tau), 0, STEPS - 1),
      f = clamp(tau - k, 0, 1);
    return { k, f, p: lerp3(pts[k], pts[k + 1], f) };
  };

  /* the crystal: a and b parallel, the orbit a → b → a … of eight steps */
  const CA = [1, 0, 0],
    CB = [2, 0, 0];
  const CRYSTAL = range(STEPS + 1).map((k) => (k % 2 ? CB : CA));
  const CRYS = (() => {
    const M = cross(CA, CB),
      dead = range(STEPS).filter((k) => isZero(cross(CRYSTAL[k], CRYSTAL[k + 1]))).length,
      diffs = range(STEPS).map((k) => n2(CRYSTAL[k + 1]) - n2(CRYSTAL[k]));
    return { M, kappa: kap(CA, CB), dead, commute: same(add(CA, CB), add(CB, CA)), ab: add(CA, CB), diffs, loop: diffs.reduce((s, x) => s + x, 0) };
  })();

  /* thermal sand: random integer pairs in {−2 … 2}³, each in an order set by a coin, fixed seed */
  const SAND_N = 48,
    GRAINS_PER_STEP = SAND_N / STEPS;
  const SAND = (() => {
    const rnd = TRV.mulberry32(20261206),
      pick = () => Math.floor(rnd() * 5) - 2,
      out = [];
    while (out.length < SAND_N) {
      const u = [pick(), pick(), pick()],
        v = [pick(), pick(), pick()];
      if (isZero(u) || isZero(v)) continue;
      const flip = rnd() < 0.5;
      out.push({ u, v, flip, M: flip ? cross(v, u) : cross(u, v) });
    }
    return out;
  })();
  /** The mean meaning of the first N grains, as three fractions, and its length over ‖q₀ × q*‖. */
  function sandMean(N) {
    if (N <= 0) return { N: 0, mean: [Q(0), Q(0), Q(0)], x: [0, 0, 0], len: 0 };
    const s = SAND.slice(0, N).reduce((a, g) => add(a, g.M), [0, 0, 0]),
      mean = s.map((x) => Q(x, N)),
      x = mean.map(qval);
    return { N, mean, x, len: norm(x) / norm(M0), sum: s };
  }
  /** The one table of the sample means for N = 0 … 48, read by compute() and by the series of strip B. */
  const SAND_TABLE = range(SAND_N + 1).map(sandMean);
  /** The least double τ with Math.round(6τ) ≥ n, found by bisection: (n − ½)/6 to the last bit, so that the jumps
      of SAND_SERIES are the jumps of compute() also one ulp below (2n − 1)/12, where 6τ can still round up. */
  const sandJump = (n) => {
    let lo = (n - 1) / GRAINS_PER_STEP,
      hi = n / GRAINS_PER_STEP;
    for (;;) {
      const mid = (lo + hi) / 2;
      if (mid <= lo || mid >= hi) return hi;
      if (Math.round(GRAINS_PER_STEP * mid) >= n) hi = mid;
      else lo = mid;
    }
  };
  /** Strip B of the crystal card: the step function τ ↦ |⟨M⟩| / |M₀| of N = round(6τ) grains on [0, 8]. For τ ≥ 0
      Math.round(6τ) = ⌊6τ + ½⌋, so N = n on [(n − ½)/6, (n + ½)/6): one shelf a value, joined at the rounding jumps,
      and the amber dot (τ, |⟨M⟩|) lies on a shelf at every τ. */
  const SAND_SERIES = (() => {
    const out = [
      [0, SAND_TABLE[0].len],
      [sandJump(1), SAND_TABLE[0].len]
    ];
    for (let n = 1; n <= SAND_N; n++) {
      const x0 = sandJump(n),
        x1 = n < SAND_N ? Math.min(STEPS, sandJump(n + 1)) : STEPS;
      out.push([x0, SAND_TABLE[n].len], [x1, SAND_TABLE[n].len]);
    }
    return out;
  })();

  /* the 64-bit word KleinAddr64 */
  const W0 = 0x025bb7f000000000n,
    SPIN = 1n << 63n,
    OCT = 7n << 60n,
    GEN = (1n << 60n) - 1n;
  /** One beat: bits 59–0 shift left by 6 (the top generation leaves), bits 62–60 stay, bit 63 flips. */
  const beat = (w) => (w & OCT) | (((w & GEN) << 6n) & GEN) | ((w & SPIN) ^ SPIN);
  const WORDS = (() => {
    const a = [W0];
    for (let i = 0; i < STEPS; i++) a.push(beat(a[i]));
    return a;
  })();
  const gens = (w) => range(10).map((i) => Number((w >> BigInt(54 - 6 * i)) & 63n));
  const bitAt = (w, i) => Number((w >> BigInt(i)) & 1n);
  const hex = (w) => '0x' + w.toString(16).toUpperCase().padStart(16, '0');
  const bin6 = (g) => {
    const s = g.toString(2).padStart(6, '0');
    return s.slice(0, 3) + ' ' + s.slice(3);
  };
  const wordAt = (tau) => {
    const n = clamp(Math.floor(tau + 1e-9), 0, STEPS),
      w = WORDS[n],
      g = gens(w);
    return { n, f: clamp(tau - n, 0, 1), w, hex: hex(w), g, fovea: g[0], sheet: bitAt(w, 63), oct: Number((w >> 60n) & 7n) };
  };
  /** The least double τ with Math.floor(τ + 1e-9) ≥ n, found by bisection on [n − 1, n]: the beat boundary of
      wordAt(τ) to the last bit (just below n), so that the risers of WORD_SHEET_SERIES are its jumps. */
  const wordJump = (n) => {
    let lo = n - 1,
      hi = n;
    for (;;) {
      const mid = (lo + hi) / 2;
      if (mid <= lo || mid >= hi) return hi;
      if (Math.floor(mid + 1e-9) >= n) hi = mid;
      else lo = mid;
    }
  };
  /** Strip B of the word card: bit 63 × 63 as the step function of wordAt(τ).sheet. One shelf a beat n = 0 … 8, joined
      by risers at wordJump(1) … wordJump(8); the last shelf runs on to 8.3, so that τ = 8 sits on a visible shelf and
      the amber dot (τ, 63 · sheet) lies on a shelf at every τ ∈ [0, 8]. */
  const WORD_SHEET_SERIES = (() => {
    const y = (n) => 63 * bitAt(WORDS[n], 63),
      out = [
        [0, y(0)],
        [wordJump(1), y(0)]
      ];
    for (let n = 1; n <= STEPS; n++) out.push([wordJump(n), y(n)], [n < STEPS ? wordJump(n + 1) : STEPS + 0.3, y(n)]);
    return out;
  })();
  /** The commutator of reading the fovea and moving one generation (the ten generations as the register). */
  function readUpdate(g) {
    const f = (i) => (i === 0 ? 1 : 0),
      back = (i) => (i + 1) % 10;
    const upd = (psi) => range(10).map((i) => psi[back(i)]),
      read = (psi) => range(10).map((i) => f(i) * psi[i]);
    const lhs = range(10).map((i) => upd(read(g))[i] - read(upd(g))[i]),
      rhs = range(10).map((i) => (f(back(i)) - f(i)) * g[back(i)]);
    return { lhs, rhs, ok: same(lhs, rhs) };
  }

  /* quaternions [w, x, y, z] (Hamilton) */
  const qm = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const conj = (a) => [a[0], -a[1], -a[2], -a[3]];
  const pure = (v) => [0, ...v];
  /** ½(xy − yx) for pure quaternions x, y, by the Hamilton product. */
  const commutator = (x, y) => {
    const ab = qm(pure(x), pure(y)),
      ba = qm(pure(y), pure(x));
    return ab.map((v, i) => (v - ba[i]) / 2);
  };
  const triad = (a, b, c) => qm(qm(a, conj(b)), c);
  const kap4 = (a, b) => Q(dot(a, b) ** 2, n2(a) * n2(b));

  /* the targets of card 5: the primitive points of F₆₄ = {0, 1, 2, 3}³ */
  const F64 = [];
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) F64.push([x, y, z]);
  const TARGETS = F64.filter((v) => !isZero(v) && gcd(gcd(v[0], v[1]), v[2]) === 1);
  const AIMS = ['0,1,1', '1,2,0', '1,1,0', '3,1,2', '1,0,1'];
  /** A random drift on the lattice of q₀ and t: eight unit steps in (a, b) from (1, 0), never through (0, 0). */
  const DRIFT_MOVES = (() => {
    const rnd = TRV.mulberry32(8061),
      moves = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ],
      out = [];
    let at = [1, 0];
    const path = [at];
    while (out.length < STEPS) {
      const m = moves[Math.floor(rnd() * 4)],
        to = [at[0] + m[0], at[1] + m[1]];
      if (!to[0] && !to[1]) continue;
      out.push(m);
      at = to;
      path.push(at);
    }
    return path;
  })();
  function drift(t) {
    const pts = DRIFT_MOVES.map(([a, b]) => comb(a, b, Q0, t)),
      dets = range(STEPS).map((k) => DRIFT_MOVES[k][0] * DRIFT_MOVES[k + 1][1] - DRIFT_MOVES[k][1] * DRIFT_MOVES[k + 1][0]);
    let acc = 0;
    const sums = [0, ...dets.map((d) => (acc += d))];
    return { pts, dets, sums, kappa: pts.map((s) => kap(s, t)) };
  }

  /* ---------- cards, state, rails ---------- */
  const SCENES = ['crystal', 'commutator', 'timeline', 'word', 'aim'];
  const PRESETS = {
    'dead-periodic-crystal-zero-time': { scene: 'crystal', play: true, still: STEPS },
    'meaning-as-nonabelian-commutator': { scene: 'commutator', play: true, still: STEPS },
    'origin-locked-eight-step-geodesic-timeline': { scene: 'timeline', play: true, still: STEPS },
    'kleinaddr64-foveal-unsealing-slider': { scene: 'word', play: true, still: 3 },
    'target-reaiming-nonfatalistic-freedom': { scene: 'aim', play: true, still: STEPS }
  };
  const DEFAULT = 'origin-locked-eight-step-geodesic-timeline';
  const CARD_OF = Object.fromEntries(Object.entries(PRESETS).map(([id, p]) => [p.scene, id]));
  const RAIL = { max: STEPS, rate: 1.15 };
  const WHOLE = { crystal: true, commutator: false, timeline: true, word: true, aim: true };
  const FRESH = () => ({ order: 'ab', aim: [1, 2, 0], mode: 'purpose' });
  const state = { scene: 'timeline', tau: STEPS, lens: 0, cam: 'iso', ...FRESH(), sig: 0.28, frame: null };

  /** Everything the page shows at a state. */
  function compute(s) {
    const aim = s.aim,
      line = s.scene === 'aim' ? timeline(aim) : LINE,
      at = along(line.pts, s.tau),
      exact = abs(s.tau - Math.round(s.tau)) < 1e-9,
      k = exact ? Math.round(s.tau) : null;
    const seeker = at.p,
      kNow = k != null ? line.kappa[k] : null,
      kX = kapX(seeker, line.t);
    const crystalAt = along(CRYSTAL, s.tau),
      sand = SAND_TABLE[clamp(Math.round(GRAINS_PER_STEP * s.tau), 0, SAND_N)];
    const comm = s.order === 'ab' ? commutator(Q0, QS) : commutator(QS, Q0),
      v = sweepAt(s.tau),
      kq0 = kapX(v, Q0);
    // the one producer of what strip A, strip B and the subline read off the walk: the drift walks on card 5 unless the
    // target is q₀ itself (some of its points are then the zero vector, whose κ is 0/0); its κ at τ, and the meaning
    // gathered by τ in units of M — the drift sum (linear between two whole steps, as its dashed series), the mediant
    // sum τ otherwise, 0 when the target is q₀ itself
    const aimLine = timeline(aim),
      aimDrift = drift(aim),
      activeDrift = s.scene === 'aim' && s.mode === 'drift' && !aimLine.dead,
      stripBLine = s.scene === 'aim' ? aimLine : LINE,
      driftX = activeDrift ? kapX(along(aimDrift.pts, s.tau).p, aimLine.t) : null,
      yB = stripBLine.dead ? 0 : activeDrift ? lerp(aimDrift.sums[at.k], aimDrift.sums[at.k + 1], at.f) : s.tau,
      exactSumB = exact ? (stripBLine.dead ? 0 : activeDrift ? aimDrift.sums[k] : k) : null;
    return {
      scene: s.scene,
      tau: s.tau,
      exact,
      k,
      line,
      at,
      seeker,
      kNow,
      kX,
      activeDrift,
      driftX,
      yB,
      exactSumB,
      crystal: { ...CRYS, at: crystalAt },
      sand,
      comm,
      sweep: { v, kappa: kq0, spread: 1 - kq0, exact: small2(kq0) },
      word: wordAt(s.tau),
      aim: { t: aim, line: aimLine, drift: aimDrift, mode: s.mode },
      order: s.order
    };
  }
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const opts = { canvas: $('cv'), yaw: -0.34, pitch: 0.8, radius: 0.36, wheel: false, rotate: !STILL, onChange: () => paint() };
  const st = kit.stage3(stage, opts);
  if (STILL) stage.classList.add('still');
  /** The camera basis: right R, up U and toward the viewer D, as kit.stage3 builds them. */
  const basis = (yaw, pitch) => {
    const cy = cs(yaw),
      sy = sn(yaw),
      cp = cs(pitch),
      sp = sn(pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  };
  /** The camera that looks down the unit vector n (from its tip toward the origin). */
  const viewAlong = (n) => [Math.atan2(-n[0], -n[1]), Math.asin(clamp(n[2], -1, 1))];
  /** The camera of a card: in the display frame the plane lies flat and its axis points up, so the views are fixed. */
  function camFor(scene, name = state.cam) {
    if (scene === 'crystal') return name === 'face' ? [0, 1.5, 1] : name === 'edge' ? [0, 0.02, 1] : [-0.42, 0.42, 1];
    // face: down the meaning axis; edge: along the plane, across the bisector of the fan
    if (name === 'face') return [0, 1.5, 1];
    if (name === 'edge') return [0, 0.02, 1];
    return scene === 'word' ? [-0.32, 0.86, 1] : [-0.34, 0.8, 1];
  }
  let cam = basis(opts.yaw, opts.pitch);
  const small = () => stage.clientWidth < 560;
  const SIG = { crystal: 0.34, commutator: 0.62, timeline: 0.28, word: 0.2 };
  /** The scale of the aim card: the farthest point of its timeline (or drift) and the cube F₆₄ fit in about 1.4. */
  const sigAim = (aim, mode) => {
    const pts = [...timeline(aim).pts, ...(mode === 'drift' ? drift(aim).pts : []), [3, 3, 3]];
    return clamp(1.4 / Math.max(...pts.map(norm)), 0.07, 0.3);
  };
  const sigFor = (scene, s = state) => (scene === 'aim' ? sigAim(s.aim, s.mode) : SIG[scene]);
  /* the display frame: the plane of the card lies flat and its meaning axis points up (rows e₁ = the bisector of the
     directions of q₀ and the target, e₂ = e₃ × e₁, e₃ = the unit meaning axis); the crystal keeps the coordinates */
  const ID3 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ];
  const planeFrame = (u, v) => {
    const M = cross(u, v);
    if (isZero(M)) return null;
    const e1 = unit(add(unit(u), unit(v))),
      e3 = unit(M);
    return [e1, cross(e3, e1), e3];
  };
  const FRAME3 = planeFrame(Q0, QS);
  state.frame = FRAME3;
  const frameFor = (scene, aim = state.aim) => (scene === 'crystal' ? ID3 : scene === 'aim' ? planeFrame(Q0, aim) || FRAME3 : FRAME3);
  /* a frame turns smoothly into another: rotation matrices through unit quaternions */
  const toQuat = (F) => {
    const [[a, b, c], [d, e, f], [g, h, i]] = F,
      t = a + e + i;
    let q;
    if (t > 0) {
      const s = 0.5 / Math.sqrt(t + 1);
      q = [0.25 / s, (h - f) * s, (c - g) * s, (d - b) * s];
    } else if (a > e && a > i) {
      const s = 2 * Math.sqrt(1 + a - e - i);
      q = [(h - f) / s, 0.25 * s, (b + d) / s, (c + g) / s];
    } else if (e > i) {
      const s = 2 * Math.sqrt(1 + e - a - i);
      q = [(c - g) / s, (b + d) / s, 0.25 * s, (f + h) / s];
    } else {
      const s = 2 * Math.sqrt(1 + i - a - e);
      q = [(d - b) / s, (c + g) / s, (f + h) / s, 0.25 * s];
    }
    return scale(q, 1 / norm(q));
  };
  const fromQuat = ([w, x, y, z]) => [
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]
  ];
  const qslerp = (a, b, t) => {
    let d = dot(a, b);
    if (d < 0) {
      b = scale(b, -1);
      d = -d;
    }
    if (d > 0.9995) return unit(a.map((x, i) => lerp(x, b[i], t)));
    const th = Math.acos(d),
      s0 = sn((1 - t) * th) / sn(th),
      s1 = sn(t * th) / sn(th);
    return a.map((x, i) => s0 * x + s1 * b[i]);
  };
  /** A vector of the integer space in display coordinates (a rotation: lengths and angles stay). */
  const toD = (v, F = state.frame) => [dot(v, F[0]), dot(v, F[1]), dot(v, F[2])];
  const W = (v) => scale(toD(v), state.sig);
  const RS = () => state.sig * Math.SQRT2;
  /* the KleinAddr64 band: 64 cells round a Möbius band in the plane z = RING_Z */
  const RING_R = 1.38,
    RING_W = 0.4,
    RING_Z = -0.08,
    CELL = TAU / 64;
  let foveaPhi = 0;
  /** The angle of bit i on the band: higher bits run to the left, as a word is written; the fovea [59:54] sits just
      left of the front of the card's opening view, so that the header and the next generations are in front too. */
  const bitPhi = (i) => foveaPhi - (i - 56.5) * CELL;
  const ringC = (phi) => [RING_R * cs(phi), RING_R * sn(phi), RING_Z];
  /** The band turns half a turn over one round: upright at the seam between bit 63 and bit 0, flat at the far side. */
  const ringW = (phi) => {
    const seam = bitPhi(63.5),
      u = (((seam - phi) % TAU) + TAU) % TAU,
      a = PI / 2 + u / 2;
    return [cs(a) * cs(phi), cs(a) * sn(phi), sn(a)];
  };
  const ringPt = (phi, s) => add(ringC(phi), scale(ringW(phi), (s * RING_W) / 2));
  {
    const [y, p] = camFor('word', 'iso'),
      d = basis(y, p).D;
    foveaPhi = Math.atan2(d[1], d[0]) - 3 * CELL;
  }

  /** The points the frame must hold, for each card. */
  function fitPoints(scene, m) {
    const r = RS(),
      ball = [
        [r, 0, 0],
        [-r, 0, 0],
        [0, r, 0],
        [0, -r, 0],
        [0, 0, r],
        [0, 0, -r]
      ];
    switch (scene) {
      case 'crystal':
        return [...ball, W([-2, 0, 0]), W([3.4, 0, 0]), add(SAND_CENTER(), [0, 0, 0.62]), add(SAND_CENTER(), [0.62, 0, 0]), add(SAND_CENTER(), [-0.62, 0, 0]), add(SAND_CENTER(), [0, 0, -0.55])];
      case 'commutator':
        return [...ball, [0, 0, 0], W(Q0), W(QS), W(add(Q0, QS)), W(M0), W(scale(M0, -1))];
      case 'timeline':
        return [...ball, [0, 0, 0], ...LINE.pts.map(W), W(M0), ...GRID_PTS(Q0, QS).map(W)];
      case 'word':
        return [...range(32).flatMap((k) => [ringPt((k * TAU) / 32, 1), ringPt((k * TAU) / 32, -1)]), ...LINE.pts.map(W)];
      default: {
        const a = m.aim,
          pts = [...a.line.pts, ...(a.mode === 'drift' ? a.drift.pts : []), [3, 3, 3], [3, 0, 0], [0, 3, 0], [0, 0, 3], a.line.dead ? M0 : a.line.M];
        return [...ball, [0, 0, 0], ...pts.map(W)];
      }
    }
  }
  const SAND_CENTER = () => [0.35, 0.1, 0.95];
  /** The lattice a·u + b·v, 0 ≤ a, b ≤ 3, of the plane of a card. */
  const GRID_PTS = (u, v) => range(16).filter((i) => (i % 4) + Math.floor(i / 4) <= 5).map((i) => comb(i % 4, Math.floor(i / 4), u, v));

  /* the room of the title: when a card, a lens, a language or a size begins, the title is measured at every whole stop
     of the rail and the tallest is kept, so that the picture holds still while the rail runs */
  const title = { key: '', top: 0 },
    held = { W: 0, H: 0 };
  let dragging = null;
  function titleRoom(box) {
    const tl = $('hudTl'),
      big = $('hudBig'),
      line = $('hudSub'),
      keep = [big.innerHTML, line.innerHTML];
    let top = 12;
    for (const v of range(STEPS + 1)) {
      const m = compute({ ...state, tau: v });
      big.innerHTML = bigline(m);
      line.innerHTML = kept(subline(m));
      stage.classList.remove('hud-stack');
      TRV.hudFit();
      top = Math.max(top, tl.getBoundingClientRect().bottom - box.top + 10);
    }
    big.innerHTML = keep[0];
    line.innerHTML = keep[1];
    stage.classList.remove('hud-stack');
    TRV.hudFit();
    return top;
  }
  function fit(m) {
    const Wd = stage.clientWidth,
      Hd = stage.clientHeight;
    if (!Wd || !Hd || (dragging != null && Wd === held.W && Hd === held.H)) return;
    Object.assign(held, { W: Wd, H: Hd });
    const box = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend');
    const key = [state.scene, state.lens, state.order, document.documentElement.dataset.lang, Wd, Hd, STILL].join();
    if (key !== title.key || STILL) Object.assign(title, { key, top: shown(tl) && !TRV.thumbMode ? titleRoom(box) : 12 });
    if (shown(tl) && !TRV.thumbMode) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 10);
    const top = title.top,
      bottom = shown(bl) && !TRV.thumbMode ? Math.max(14, box.bottom - bl.getBoundingClientRect().top + 12) : 14,
      side = small() ? 16 : 26,
      room = Math.max(40, Hd - top - bottom);
    const pts = fitPoints(state.scene, m);
    let [x0, x1, y0, y1] = [Infinity, -Infinity, Infinity, -Infinity];
    for (const p of pts) {
      const x = dot(p, cam.R),
        y = dot(p, cam.U);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    const padU = 0.06;
    x0 -= padU;
    x1 += padU;
    y0 -= padU;
    y1 += padU;
    const u = Math.max(8, Math.min((Wd - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(Wd, Hd);
    opts.cx = (Wd / 2 - (u * (x0 + x1)) / 2) / Wd;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / Hd;
  }

  /* ---------- drawing ---------- */
  /** The sphere of directions with its three coordinate circles and the socket E₁/₈. */
  function drawBall(fill = true) {
    const r = RS();
    st.sphere(r, { lat: [], lon: 0, shade: 0.07, color: P.lineHot });
    for (const ax of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) st.circle([0, 0, 0], toD(ax), r, { color: P.lineHot, width: 0.8, alpha: 0.42, back: 0.4 });
    if (!fill) return;
    const ex = toD([r, 0, 0]),
      ey = toD([0, r, 0]),
      ez = toD([0, 0, r]),
      arc = (u, w, n = 14) => range(n + 1).map((i) => scale(kit.v3.slerp(unit(u), unit(w), i / n), r));
    st.poly([...arc(ex, ey), ...arc(ey, ez), ...arc(ez, ex)], { fill: P.ink, alpha: 0.07, color: P.ink, strokeAlpha: 0.32, width: 1 });
  }
  /** The plane lattice a·u + b·v (0 ≤ a, b ≤ 3) of a card: faint lines and the points off the timeline. */
  function drawGrid(u, v, onLine, alpha = 1) {
    for (let a = 0; a < 4; a++) st.line(W(comb(a, 0, u, v)), W(comb(a, Math.min(3, 5 - a), u, v)), { color: P.dim, width: 0.8, alpha: 0.32 * alpha, back: 0.6 });
    for (let b = 0; b < 4; b++) st.line(W(comb(0, b, u, v)), W(comb(Math.min(3, 5 - b), b, u, v)), { color: P.dim, width: 0.8, alpha: 0.32 * alpha, back: 0.6 });
    for (let a = 0; a < 4; a++)
      for (let b = 0; b < 4; b++) {
        if ((!a && !b) || a + b > 5) continue;
        const p = comb(a, b, u, v);
        if (!onLine.some((q) => same(q, p))) st.dot(W(p), 2, P.dim, { alpha: 0.55 * alpha });
      }
  }
  /** A timeline: its eight meaning triangles, the rays, the path and the points; the present step in amber. */
  function drawLine(line, m, alpha = 1, live = true) {
    const pts = line.pts.map(W),
      O = [0, 0, 0],
      k = m.at.k;
    for (let i = 0; i < STEPS; i++) {
      const now = live && i === k;
      st.poly([O, pts[i], pts[i + 1]], { fill: P.magenta, alpha: (now ? 0.3 : 0.11) * alpha, color: P.magenta, strokeAlpha: (now ? 0.75 : 0.3) * alpha, width: now ? 1.3 : 0.8 });
    }
    for (const p of pts) st.line(O, p, { color: P.cyan, width: 0.9, alpha: 0.32 * alpha, back: 0.5 });
    st.path(pts, { color: P.cyan, width: 1.9, alpha: 0.9 * alpha, back: 0.55 });
    const r = RS();
    st.arc(toD(unit(line.pts[0])), toD(unit(line.pts[STEPS])), { color: P.cyan, width: 1.6, alpha: 0.8 * alpha, back: 0.5 }, r);
    for (const s of line.pts) st.dot(scale(toD(unit(s)), r), 1.8, P.cyan, { alpha: 0.8 * alpha });
    pts.forEach((p, i) => st.dot(p, i === 0 || i === STEPS ? 4.2 : 3.4, P.cyan, { alpha: alpha, glow: i === 0 || i === STEPS ? 6 : 0 }));
    if (live) {
      st.line(pts[k], pts[k + 1], { color: P.amber, width: 2.4, alpha: 0.85 * alpha, back: 0.7 });
      st.line(O, W(m.seeker), { color: P.amber, width: 1, alpha: 0.6 * alpha, dash: [3, 3], back: 0.7 });
    }
  }
  /** The meaning axis: an arrow from the origin along M (drawn at the scale of the card). */
  function drawAxis(M, alpha = 1) {
    if (isZero(M)) return;
    st.arrow([0, 0, 0], W(M), { color: P.violet, width: 2.4, alpha, headSize: 11, glow: 6 });
  }
  function drawCrystal(m) {
    drawBall(false);
    // the crystal: the sites n·a on a line, and a, b from the origin
    const row = range(6).map((n) => W([n - 2, 0, 0]));
    st.line(W([-2.4, 0, 0]), W([3.4, 0, 0]), { color: P.dim, width: 1, alpha: 0.55, dash: [4, 4], fade: false });
    for (const p of row) st.dot(p, 3.2, P.cyan, { alpha: 0.75 });
    st.arrow([0, 0, 0], W(CB), { color: P.cyan, width: 5, alpha: 0.38, headSize: 13 });
    st.arrow([0, 0, 0], W(CA), { color: P.cyan, width: 2.2, alpha: 1, headSize: 10 });
    // the orbit a → b → a … and the present step
    const c = m.crystal.at;
    st.dot(W(c.p), 6, P.amber, { glow: 10, fade: false });
    // the sand: the meanings of the first N grains round a centre, and their mean
    const C = SAND_CENTER(),
      sM = 0.062,
      n = m.sand.N;
    st.circle(C, unit(sub([0, 0, 0], cam.D)), 0.62, { color: P.magenta, width: 0.8, alpha: 0.22, fade: false, dash: [2, 4] });
    for (let i = 0; i < n; i++) st.dot(add(C, scale(toD(SAND[i].M), sM)), 2.1, P.magenta, { alpha: 0.62, fade: false });
    st.dot(C, 2.6, P.ink, { alpha: 0.8, fade: false });
    if (n) st.arrow(C, add(C, scale(toD(m.sand.x), sM)), { color: P.magenta, width: 2.4, headSize: 8, fade: false });
  }
  function drawCommutator(m) {
    drawBall(true);
    const O = [0, 0, 0],
      a = W(Q0),
      b = W(QS),
      ab = W(add(Q0, QS)),
      r = RS();
    st.poly([O, a, ab, b], { fill: P.magenta, alpha: 0.22, color: P.magenta, strokeAlpha: 0.7, width: 1.2 });
    // the order: a short arc from the first vector of the pair to the second near the origin
    const first = m.order === 'ab' ? Q0 : QS,
      second = m.order === 'ab' ? QS : Q0,
      arcPts = range(13).map((i) => scale(toD(kit.v3.slerp(unit(first), unit(second), i / 12)), r * 0.42));
    st.path(arcPts, { color: P.magenta, width: 1.6, alpha: 0.95, back: 0.7 });
    st.arrow(arcPts[10], arcPts[12], { color: P.magenta, width: 1.6, headSize: 8 });
    // the sweep of the present direction along the arc of directions, with its swept sector
    const v = toD(m.sweep.v),
      sector = [O, ...range(25).map((i) => scale(toD(kit.v3.slerp(unit(Q0), m.sweep.v, i / 24)), r))];
    st.poly(sector, { fill: P.magenta, alpha: 0.12 });
    st.arc(toD(unit(Q0)), toD(unit(QS)), { color: P.cyan, width: 1.4, alpha: 0.7, back: 0.5 }, r);
    st.arrow(O, a, { color: P.cyan, width: 2.4, headSize: 11 });
    st.arrow(O, b, { color: P.cyan, width: 2.4, headSize: 11 });
    drawAxis(m.order === 'ab' ? M0 : scale(M0, -1));
    st.line(O, scale(v, r), { color: P.amber, width: 1.4, alpha: 0.8 });
    st.dot(scale(v, r), 5.2, P.amber, { glow: 10, fade: false });
  }
  /** The same meaning vector, carried to the middle of the present triangle: it does not change from step to step. */
  function drawCarried(line, m) {
    const k = m.at.k,
      c = scale(add(line.pts[k], line.pts[k + 1]), 1 / 3);
    st.arrow(W(c), W(add(c, line.steps[k].M)), { color: P.violet, width: 2.2, headSize: 10, glow: 5 });
  }
  function drawTimeline(m) {
    drawBall(true);
    drawGrid(Q0, QS, LINE.pts);
    drawLine(LINE, m);
    drawAxis(M0, 0.55);
    drawCarried(LINE, m);
    st.dot(W(m.seeker), 6, P.amber, { glow: 10, fade: false });
  }
  function drawWord(m) {
    drawBall(false);
    drawLine(LINE, m, 0.38, false);
    drawAxis(M0, 0.4);
    st.dot(W(m.seeker), 5, P.amber, { glow: 8, fade: false });
    // the band, back cells first; the bits march six cells a beat while the rail runs
    const wd = m.word,
      shift = Math.round(6 * wd.f),
      shown = (i) => {
        if (i >= 60) return i === 63 ? wd.sheet : bitAt(wd.w, i);
        const j = i - shift;
        return j < 0 ? 0 : bitAt(wd.w, j);
      };
    const cells = range(64).map((i) => {
      // a wider gap between generations and round the header; the seam between bit 63 and bit 0 is never on a cell
      const toHigher = i === 59 || i === 63 || (i < 60 && i % 6 === 5) ? 0.2 : 0.07,
        toLower = i === 60 || (i < 60 && i % 6 === 0) ? 0.2 : 0.07,
        p0 = bitPhi(i) - CELL * (0.5 - toHigher),
        p1 = bitPhi(i) + CELL * (0.5 - toLower),
        quad = [ringPt(p0, -1), ringPt(p1, -1), ringPt(p1, 1), ringPt(p0, 1)],
        depth = dot(ringC(bitPhi(i)), cam.D);
      return { i, quad, depth };
    });
    cells.sort((a, b) => a.depth - b.depth);
    for (const c of cells) {
      const v = shown(c.i),
        back = c.depth < 0 ? 0.55 : 1,
        fovea = c.i >= 54 && c.i <= 59;
      let fill = P.cyan,
        alpha = v ? 0.78 : 0.06,
        stroke = P.cyan,
        sa = v ? 0.9 : 0.4;
      if (c.i === 63) {
        fill = P.violet;
        stroke = P.violet;
        alpha = v ? 0.85 : 0.08;
        sa = 0.95;
      } else if (c.i >= 60) {
        fill = P.ink;
        stroke = P.ink;
        alpha = v ? 0.7 : 0.05;
        sa = 0.55;
      }
      st.poly(c.quad, { fill, alpha: alpha * back, color: fovea ? P.amber : stroke, strokeAlpha: (fovea ? 1 : sa) * back, width: fovea ? 1.6 : 0.8 });
    }
    // the one edge of the Möbius band runs round twice
    const edge = range(257).map((k) => {
      const t = (k / 256) * 2 * TAU,
        phi = bitPhi(63.5) - t,
        s = t < TAU ? 1 : -1;
      return ringPt(phi, s * 1.06);
    });
    st.path(edge, { color: P.violet, width: 1, alpha: 0.55, back: 0.45 });
    // the fovea frame and the direction of the shift
    const f0 = bitPhi(59.5),
      f1 = bitPhi(53.5);
    st.poly([ringPt(f0, -1.25), ringPt(f1, -1.25), ringPt(f1, 1.25), ringPt(f0, 1.25)], { color: P.amber, strokeAlpha: 1, width: 2.2 });
    const s0 = bitPhi(44),
      s1 = bitPhi(51);
    st.arrow(add(ringC(s0), [0, 0, -0.26]), add(ringC(s1), [0, 0, -0.26]), { color: P.cyan, width: 1.6, headSize: 9, alpha: 0.85 });
  }
  function drawAim(m) {
    const a = m.aim,
      line = a.line;
    drawBall(true);
    // the cube F₆₄ and its 64 points; the primitive ones are the targets
    const c = [3, 3, 3];
    for (const [p, q] of [
      [[0, 0, 0], [3, 0, 0]],
      [[0, 0, 0], [0, 3, 0]],
      [[0, 0, 0], [0, 0, 3]],
      [[3, 0, 0], [3, 3, 0]],
      [[3, 0, 0], [3, 0, 3]],
      [[0, 3, 0], [3, 3, 0]],
      [[0, 3, 0], [0, 3, 3]],
      [[0, 0, 3], [3, 0, 3]],
      [[0, 0, 3], [0, 3, 3]],
      [[3, 3, 0], c],
      [[3, 0, 3], c],
      [[0, 3, 3], c]
    ])
      st.line(W(p), W(q), { color: P.dim, width: 0.8, alpha: 0.4, back: 0.6 });
    for (const p of F64) {
      if (isZero(p)) continue;
      const prim = TARGETS.some((t) => same(t, p));
      st.dot(W(p), prim ? 1.9 : 1.3, P.ink, { alpha: prim ? 0.55 : 0.25 });
    }
    // the old timeline toward q*, for comparison
    st.path(LINE.pts.map(W), { color: P.dim, width: 1, alpha: 0.6, dash: [3, 4], back: 0.6 });
    if (!line.dead) {
      drawGrid(Q0, a.t, line.pts, 0.7);
      drawLine(line, m, a.mode === 'drift' ? 0.32 : 1, a.mode !== 'drift');
      drawAxis(line.M, a.mode === 'drift' ? 1 : 0.55);
      if (a.mode !== 'drift') drawCarried(line, m);
    } else {
      st.arrow([0, 0, 0], W(Q0), { color: P.cyan, width: 2.4, headSize: 10 });
      for (const p of line.pts) st.dot(W(p), 3.4, P.cyan);
    }
    if (a.mode === 'drift' && !line.dead) {
      const pts = a.drift.pts.map(W);
      st.path(pts, { color: P.magenta, width: 1.6, alpha: 0.9, dash: [5, 4], back: 0.6 });
      pts.forEach((p) => st.dot(p, 3, P.magenta, { alpha: 0.9 }));
      const at = along(a.drift.pts, m.tau);
      st.dot(W(at.p), 6, P.amber, { glow: 10, fade: false });
    } else st.dot(W(m.seeker), 6, P.amber, { glow: 10, fade: false });
    st.dot(W(a.t), 5, P.violet, { alpha: 0.9, fade: false });
  }
  const DRAW = { crystal: drawCrystal, commutator: drawCommutator, timeline: drawTimeline, word: drawWord, aim: drawAim };
  /** The world point under the amber handle. */
  function handleWorld(m) {
    switch (state.scene) {
      case 'crystal':
        return W(m.crystal.at.p);
      case 'commutator':
        return scale(toD(m.sweep.v), RS());
      case 'aim':
        return W(m.aim.t);
      default:
        return W(m.seeker);
    }
  }
  function drawStage(m) {
    const c = st.cam;
    cam = basis(c.yaw, c.pitch);
    fit(m);
    st.begin();
    DRAW[state.scene](m);
    const here = handleWorld(m);
    // a still has no handle button: an amber ring round the point takes its place
    if (STILL && !TRV.thumbMode) st.dot(here, 11, P.amber, { ring: true, width: 2, fade: false });
    tags(m);
    st.end();
    const q = st.p(here);
    handle.hidden = STILL;
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels();
  }

  /* ---------- words ---------- */
  const SCENE_NAME = {
    crystal: [
      ['死晶体', 'Dead crystal'],
      ['死晶体（MODEL）', 'Dead crystal (MODEL)']
    ],
    commutator: [
      ['对易子', 'Commutator'],
      ['意义', 'Meaning']
    ],
    timeline: [
      ['中项时间线', 'Mediant timeline'],
      ['预存时间线', 'Pre-existing timeline']
    ],
    word: [
      ['KleinAddr64', 'KleinAddr64'],
      ['中央凹', 'Fovea']
    ],
    aim: [
      ['换目标', 'New target'],
      ['重新瞄准', 'Re-aiming']
    ]
  };
  const LENS_NAME = [
    ['代数', 'Algebra'],
    ['观察者', 'Observer']
  ];
  const LENS_TITLE = [
    ['代数透镜 · 叉积、保真度 κ 与 64 位字（精确整数）', 'Algebra lens · cross product, fidelity κ and the 64-bit word (exact integers)'],
    ['观察者透镜（MODEL）· 意义、瞄准与固有时', 'Observer lens (MODEL) · meaning, aim and proper time']
  ];
  const kept = (html) => html.replace(/(?:&lt;|[=≈]) −?\d[\d./]*/g, '<span class="nb">$&</span>');
  const sk = (k) => `s${sub2(k)}`;
  /** The present step: “k = 3” at a stop, “k ≈ 3.42” between stops. */
  const stepName = (m) => (m.exact ? `k = ${m.k}` : `τ ≈ ${fx(m.tau, 2)}`);
  function keyOf(m) {
    const lens = state.lens;
    switch (m.scene) {
      case 'crystal':
        return lens ? `M = 0 · Δτ = 0` : `a × b = ${vstr(CRYS.M)}`;
      case 'commutator':
        return lens ? `M ${m.order === 'ab' ? '= ' + vstr(M0) : '= ' + vstr(scale(M0, -1))}` : `${m.order === 'ab' ? 'q₀ × q*' : 'q* × q₀'} = ${vstr(m.order === 'ab' ? M0 : scale(M0, -1))}`;
      case 'timeline':
        return lens ? `M = ${vstr(M0)} · τ ${m.exact ? '= ' + m.k : '≈ ' + fx(m.tau, 2)}` : `${sk('k')} × ${sk('k+1')} = ${vstr(M0)}`;
      case 'word':
        return `[59:54] = ${m.word.fovea}`;
      default: {
        const a = m.aim;
        if (a.line.dead) return `q*′ = q₀ · M = 0`;
        return `${lens ? 'M′' : 'q₀ × q*′'} = ${vstr(a.line.M)}`;
      }
    }
  }
  const bigline = (m) => `${L(...SCENE_NAME[m.scene][state.lens])} · <span class="nb">${keyOf(m)}</span>`;
  function subline(m) {
    const lens = state.lens;
    switch (m.scene) {
      case 'crystal': {
        const s = m.sand;
        const mean = s.N ? `|⟨M⟩${sub2(s.N)}|/|M₀| ≈ ${fx(s.len, 3)}` : `N = 0`;
        return lens
          ? L(`平行的 a、b：8/8 步没有意义，固有时不走；热沙粒各有意义，平均 ${mean}`, `parallel a, b: no meaning on 8/8 steps, no proper time; each sand grain has a meaning, the mean ${mean}`)
          : L(`T${sub2('a')}T${sub2('b')} = T${sub2('b')}T${sub2('a')}：8/8 步 κ = 1；沙粒 N = ${s.N}，${mean}`, `T${sub2('a')}T${sub2('b')} = T${sub2('b')}T${sub2('a')}: κ = 1 on 8/8 steps; sand N = ${s.N}, ${mean}`);
      }
      case 'commutator': {
        const ex = m.sweep.exact,
          kk = ex ? isQ(ex) : `≈ ${fx(m.sweep.kappa, 3)}`,
          ss = ex ? isQ(qsub([1, 1], ex)) : `≈ ${fx(m.sweep.spread, 3)}`,
          comm = m.order === 'ab' ? '½(q₀q* − q*q₀) = [0 : q₀ × q*]' : '½(q*q₀ − q₀q*) = [0 : q* × q₀]';
        return lens
          ? L(`换次序意义就反向；扫过的方向读 κ ${kk}，面积份 ${ss}`, `swap the order and the meaning turns over; the swept direction reads κ ${kk}, area share ${ss}`)
          : L(`${comm}；κ(q₀, v) ${kk}，1 − κ ${ss}`, `${comm}; κ(q₀, v) ${kk}, 1 − κ ${ss}`);
      }
      case 'timeline': {
        const kk = m.exact ? isQ(m.kNow) : `≈ ${fx(m.kX, 4)}`;
        return lens
          ? L(`t = 0 时 9 个点已全部点亮；第 ${m.exact ? m.k : '…'} 步，离目标 κ ${kk}`, `all nine points are lit at t = 0; step ${m.exact ? m.k : '…'}, fidelity to the aim κ ${kk}`)
          : L(`${stepName(m)}：κ(${m.exact ? sk(m.k) : 's'}, q*) ${kk}；8 个三角形面积相同`, `${stepName(m)}: κ(${m.exact ? sk(m.k) : 's'}, q*) ${kk}; all 8 triangles have the same area`);
      }
      case 'word': {
        const w = m.word;
        return lens
          ? L(`第 ${w.n} 拍：中央凹读到 ${w.fovea}；字在 t = 0 已存好，时间只挪窗口`, `beat ${w.n}: the fovea reads ${w.fovea}; the word was stored at t = 0, time only moves the window`)
          : L(`第 ${w.n} 拍 SHL 6 ⊕ bit 63：${bin6(w.fovea)} = ${w.fovea}，第 63 位 = ${w.sheet}`, `beat ${w.n}, SHL 6 ⊕ bit 63: ${bin6(w.fovea)} = ${w.fovea}, bit 63 = ${w.sheet}`);
      }
      default: {
        const a = m.aim,
          t = vstr(a.t);
        if (a.line.dead) return L(`目标与 q₀ 平行：M = 0，整条线缩成晶体`, `the target is parallel to q₀: M = 0 and the line shrinks into a crystal`);
        if (a.mode === 'drift') {
          // the value of the amber dot of strip B, from compute()
          const driftSumTxt = m.exact ? int(m.exactSumB) : '≈ ' + fx(m.yB, 2),
            lineSumTxt = m.exact ? m.k : '≈ ' + fx(m.tau, 2);
          return L(`随机漂移：每步意义 ±M′ 或更大，累计 ${driftSumTxt}·M′；中项线累计 ${lineSumTxt}·M′`, `random drift: each step gives ±M′ or more, ${driftSumTxt}·M′ in all; the mediant line gives ${lineSumTxt}·M′`);
        }
        const kk = m.exact ? isQ(m.kNow) : `≈ ${fx(m.kX, 4)}`;
        return lens
          ? L(`瞄准 ${t}：整条线立即重画，每步同一个意义；κ ${kk}`, `aim at ${t}: the whole line is redrawn at once, the same meaning at every step; κ ${kk}`)
          : L(`q*′ = ${t}，κ(q₀, q*′) = ${qstr(a.line.k0)}；${stepName(m)}，κ ${kk}`, `q*′ = ${t}, κ(q₀, q*′) = ${qstr(a.line.k0)}; ${stepName(m)}, κ ${kk}`);
      }
    }
  }
  function legendItems(m) {
    const lens = state.lens,
      ab = m.order === 'ab',
      wedge = ab ? 'q₀ ∧ q*' : 'q* ∧ q₀',
      aimDead = m.aim.line.dead;
    const it = {
      crystal: [
        ['cy', lens ? L('晶体的格点', 'sites of the crystal') : L('a、b 与格点', 'a, b and the sites')],
        ['mg', lens ? L('沙粒的意义', 'meanings of the sand') : L('沙粒的 u × v', 'u × v of the grains')],
        ['am', L('当前一步', 'present step')]
      ],
      commutator: [
        ['cy', ab ? 'q₀, q*' : 'q*, q₀'],
        ['mg', lens ? L('意义的面积', 'area of the meaning') : L(`平行四边形 ${wedge}`, `parallelogram ${wedge}`)],
        ['vi', lens ? L('意义轴', 'meaning axis') : ab ? 'q₀ × q*' : 'q* × q₀'],
        ['am', L('扫到的方向', 'swept direction')]
      ],
      timeline: [
        ['cy', lens ? L('路与 κ', 'path and κ') : `${sk('k')} · κ`],
        ['mg', lens ? L('每步的意义', 'meaning of each step') : `${sk('k')} ∧ ${sk('k+1')}`],
        ['vi', lens ? L('意义轴', 'meaning axis') : 'q₀ × q*'],
        ['am', L('当前一步', 'present step')]
      ],
      word: [
        ['cy', L('值为 1 的位', 'bits that are 1')],
        ['vi', L('第 63 位（叶）', 'bit 63 (sheet)')],
        ['am', L('中央凹 [59:54]', 'fovea [59:54]')]
      ],
      // the target q₀ itself draws only the cyan multiples of q₀, the violet aim on q₀ and the amber step: no magenta
      // meaning or drift and no meaning axis, in either mode
      aim: aimDead
        ? [
            ['cy', lens ? L('q*′ = q₀（M ≡ 0，晶体）', 'q*′ = q₀ (M ≡ 0, crystal)') : L(`${sk('k')}(q₀)（M ≡ 0，晶体）`, `${sk('k')}(q₀) (M ≡ 0, crystal)`)],
            ['vi', lens ? L('目标 q*′ = q₀', 'aim q*′ = q₀') : 'q*′ = q₀'],
            ['am', L('当前一步与手柄', 'present step, handle')]
          ]
        : [
            ['cy', lens ? L('新的路', 'the new path') : `${sk('k')}(q*′)`],
            ['mg', m.activeDrift ? L('随机漂移', 'random drift') : lens ? L('每步的意义', 'meaning of each step') : `${sk('k')} ∧ ${sk('k+1')}`],
            ['vi', lens ? L('意义轴与目标', 'meaning axis, aim') : 'q₀ × q*′, q*′'],
            ['am', L('当前一步与手柄', 'present step, handle')]
          ]
    }[m.scene];
    return small() ? it.slice(0, 3) : it;
  }
  const ACTS = {
    crystal: ['下一步 ▸', 'Next step ▸'],
    commutator: ['换次序 ⇄', 'Swap order ⇄'],
    timeline: ['下一步 ▸', 'Next step ▸'],
    word: ['下一拍 ▸', 'Next beat ▸'],
    aim: ['下一个目标 ▸', 'Next target ▸']
  };
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems(m)
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const b = $('stageAct'),
      text = L(...ACTS[m.scene]);
    b.hidden = STILL;
    if (b.textContent !== text) b.textContent = text;
  }
  /** The labels of the stage: few, short, and each next to its point. */
  function tags(m) {
    const lens = state.lens,
      tiny = small(),
      { R, U } = cam;
    const off = (p, right, up) => add(add(p, scale(R, right / st.unit)), scale(U, up / st.unit));
    const N = (key, p, html, cls) => st.tag(key, p, html, 'raw backed ' + cls, { fade: false });
    switch (m.scene) {
      case 'crystal': {
        N('a', off(W(CA), 0, -16), `a = ${vstr(CA)}`, 'c-cy');
        N('b', off(W(CB), 10, 16), `b = ${vstr(CB)}`, 'c-cy');
        N('ab', off([0, 0, 0], -20, 22), lens ? L('意义 M = 0', 'meaning M = 0') : `a × b = 0`, 'c-ik');
        N('sand', off(SAND_CENTER(), 0, 0.62 * st.unit + 14), lens ? L(`热沙粒 N = ${m.sand.N}`, `thermal sand N = ${m.sand.N}`) : `⟨u × v⟩${sub2(m.sand.N)}`, 'c-mg');
        if (!tiny) N('now', off(W(m.crystal.at.p), 18, -18), lens ? `Δτ = 0` : `κ = 1`, 'c-am');
        break;
      }
      case 'commutator': {
        const ab = m.order === 'ab';
        N('q0', off(W(Q0), 14, -12), tiny ? 'q₀' : `q₀ = ${vstr(Q0)}`, 'c-cy');
        N('qs', off(W(QS), -14, -12), tiny ? 'q*' : `q* = ${vstr(QS)}`, 'c-cy');
        N('M', off(W(ab ? M0 : scale(M0, -1)), 0, 16), lens ? L(`意义 ${vstr(ab ? M0 : scale(M0, -1))}`, `meaning ${vstr(ab ? M0 : scale(M0, -1))}`) : `${ab ? 'q₀ × q*' : 'q* × q₀'} = ${vstr(ab ? M0 : scale(M0, -1))}`, 'c-vi');
        if (!tiny) N('socket', off(scale(toD(unit([1, 1, 1])), RS()), 0, 14), lens ? L('接收槽 E₁/₈', 'socket E₁/₈') : 'E₁/₈', 'c-ik');
        break;
      }
      case 'timeline': {
        N('s0', off(W(LINE.pts[0]), 18, -14), lens ? 'q₀' : `${sk(0)} = q₀`, 'c-cy');
        N('s8', off(W(LINE.pts[STEPS]), -18, -14), lens ? L('目标 q*', 'aim q*') : `${sk(8)} = q*`, 'c-cy');
        N('M', off(W(M0), 0, 16), lens ? L('意义轴', 'meaning axis') : `q₀ × q* = ${vstr(M0)}`, 'c-vi');
        const p = W(m.seeker);
        if (m.exact && m.k > 0 && m.k < STEPS) N('now', off(p, 20, 18), lens ? `τ = ${m.k}` : `${sk(m.k)} = ${vstr(LINE.pts[m.k])}`, 'c-am');
        break;
      }
      case 'word': {
        const w = m.word,
          fv = add(ringC(bitPhi(56.5)), [0, 0, RING_W * 0.75]);
        N('fovea', off(fv, 0, 18), `[59:54] = ${w.fovea}${tiny ? '' : ` · ${bin6(w.fovea)}`}`, 'c-am');
        N('spin', off(add(ringC(bitPhi(63)), [0, 0, -RING_W * 0.7]), 0, -16), `bit 63 = ${w.sheet}`, 'c-vi');
        if (!tiny) N('oct', off(add(ringC(bitPhi(61)), [0, 0, RING_W * 0.7]), 8, 16), `[62:60] = ${w.oct.toString(2).padStart(3, '0')}`, 'c-ik');
        N('shl', off(add(ringC(bitPhi(47.5)), [0, 0, -0.26]), 0, -16), 'SHL 6', 'c-cy');
        if (!tiny) N('word', off([0, 0, 1.05], 0, 0), w.hex, 'c-ik');
        break;
      }
      default: {
        const a = m.aim;
        N('target', off(W(a.t), 16, 16), `${lens ? L('目标', 'aim') : 'q*′'} = ${vstr(a.t)}`, 'c-vi');
        N('q0', off(W(Q0), 16, -14), 'q₀', 'c-cy');
        if (!a.line.dead) N('M', off(W(a.line.M), 0, 16), lens ? L('意义轴', 'meaning axis') : `q₀ × q*′ = ${vstr(a.line.M)}`, 'c-vi');
        else N('M', off([0, 0, 0], -20, 22), 'M = 0', 'c-ik');
        if (!tiny) N('cube', off(W([3, 3, 3]), 12, 12), 'F₆₄', 'c-ik');
      }
    }
  }
  // labels keep near their anchors and stay off the title, the buttons, the legend, the handle and each other
  function fitLabels() {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('legend'), $('stageAct'), handle].filter((el) => !el.hidden && el.getClientRects().length).map((el) => el.getBoundingClientRect());
    const list = [...stage.querySelectorAll('.tags .tag:not([hidden])')];
    for (const tag of list) tag.style.translate = '';
    const boxes = list.map((tag) => tag.getBoundingClientRect());
    const free = (box, dx, dy) => {
      const left = box.left + dx,
        right = box.right + dx,
        top = box.top + dy,
        bottom = box.bottom + dy;
      if (left < bounds.left + 4 || right > bounds.right - 4 || top < bounds.top + 4 || bottom > bounds.bottom - 4) return null;
      if (occupied.some((r) => left < r.right + 3 && right > r.left - 3 && top < r.bottom + 3 && bottom > r.top - 3)) return null;
      return { left, right, top, bottom };
    };
    const place = (i, dx, dy, at) => {
      list[i].style.translate = dx + 'px ' + dy + 'px';
      occupied.push(at);
    };
    const STEP_X = 16,
      cols = 2 * Math.ceil(bounds.width / STEP_X);
    for (const [i, box] of boxes.entries()) {
      const dx = clamp(0, bounds.left + 5 - box.left, bounds.right - 5 - box.right);
      const here = free(box, dx, 0);
      if (here) {
        place(i, dx, 0, here);
        continue;
      }
      const row = box.height / 2 + 2,
        rows = 2 * Math.ceil(bounds.height / row);
      let best = null;
      for (let k = 0; k <= cols; k++) {
        const sx = Math.ceil(k / 2) * STEP_X * (k % 2 ? -1 : 1);
        if (best && abs(dx + sx) >= best.cost) continue;
        for (let j = 0; j <= rows; j++) {
          const dy = Math.ceil(j / 2) * row * (j % 2 ? 1 : -1),
            cost = hypot(dx + sx, dy);
          if (best && cost >= best.cost) break;
          const at = free(box, dx + sx, dy);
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

  /* ---------- strips ---------- */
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
  /** The top of the y range that leaves the legend rows in open headroom above the highest mark. */
  function headroom(cv, pad, rows, lo, hi) {
    const ih = Math.max(1, cv.clientHeight - pad[2] - pad[3]),
      need = 9 + ROW * (rows - 1) + 22,
      share = clamp(need / ih, 0.3, 0.8);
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
        } else if (kind === 'bar') {
          ctx.globalAlpha = 0.7;
          ctx.fillRect(x + 2, y - 4, 10, 8);
          ctx.globalAlpha = 1;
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
  const PAD = [36, 12, 10, 20];
  const STEP_TICKS = range(STEPS + 1).map((k) => [k, String(k)]);
  /** A κ ladder: the nine exact fractions κ(sₖ, t) as dots. Given the points of the path and its target, the curve
      between them is κ of the point that moves straight from sₖ to sₖ₊₁, as on the stage, so the amber dot at a
      fractional τ lies on it; at every whole step it meets the dot. 256 samples a step keep the chord midpoints within
      0.0007 of κ for both walks to every nondegenerate primitive target of F₆₄ (128 leave 0.0028 at (3, 1, 3), where
      the drift turns fast near τ = 81/256). Given the present τ as activeTau, its exact point [τ, κ] joins the samples,
      so the curve passes through the amber dot itself. Without the points, chords join the dots. */
  const LADDER_SUB = 256;
  /** Joins the exact point p = [τ, y] of the present into samples sorted by τ: the first sample at or after τ, or a
      sample within 1e-12 of τ, gives way to p, else p goes in before it; past the last sample it goes at the end. */
  function joinPresent(curve, p) {
    const j = curve.findIndex(([t]) => t >= p[0]),
      near = [j - 1, j].find((i) => i >= 0 && abs(curve[i][0] - p[0]) <= 1e-12);
    if (near != null) curve[near] = p;
    else if (j < 0) curve.push(p);
    else curve.splice(j, 0, p);
    return curve;
  }
  function ladder(g, kappa, color, s = {}, pts = null, target = null, activeTau = null) {
    const dots = kappa.map((k, i) => [i, qval(k)]),
      at = (t) => [t, kapX(along(pts, t).p, target)],
      curve = pts && target ? range(STEPS * LADDER_SUB + 1).map((i) => at(i / LADDER_SUB)) : dots;
    if (pts && target && activeTau != null && activeTau >= 0 && activeTau <= STEPS) joinPresent(curve, at(activeTau));
    g.line(curve, color, { width: s.width || 1.8, alpha: s.alpha == null ? 1 : s.alpha, dash: s.dash });
    if (!s.noDots) for (const [x, y] of dots) g.dot(x, y, color, 2.8, { alpha: s.alpha == null ? 1 : s.alpha });
  }
  function drawPlots(m) {
    if (TRV.thumbMode) return;
    const lens = state.lens;
    const cv = $('plot');
    if (cv.clientWidth && cv.clientHeight) drawStripA(m, cv, lens);
    const cb = $('plotB');
    if (cb.clientWidth && cb.clientHeight) drawStripB(m, cb, lens);
  }
  function drawStripA(m, cv, lens) {
    const title = $('plotTitle'),
      meta = $('plotMeta');
    if (m.scene === 'word') {
      title.textContent = L('64 位字的十代 g₀ … g₉：中央凹 g₀ 读当前一代', 'Ten generations g₀ … g₉ of the 64-bit word: the fovea g₀ reads the present one');
      meta.textContent = `${m.word.hex}`;
      const items = [
        [P.cyan, L('各代的值', 'value of a generation'), 'bar'],
        [P.amber, L('中央凹 g₀', 'fovea g₀'), 'bar']
      ];
      const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12),
        g = kit.plot(cv, { x: [-0.6, 9.6], y: [0, headroom(cv, PAD, rows.length, 0, 66)], pad: PAD });
      g.axes({ xTicks: range(10).map((i) => [i, 'g' + subDigits(i)]), yTicks: [[0, '0'], [27, '27'], [63, '63']] });
      m.word.g.forEach((v, i) => {
        if (v) g.rect(i - 0.34, 0, i + 0.34, v, i === 0 ? P.amber : P.cyan, { alpha: i === 0 ? 0.85 : 0.6 });
        g.text(i, v + 4, String(v), i === 0 ? P.amber : P.ink, { align: 'center', size: 10 });
      });
      drawLegend(g, rows);
      return;
    }
    if (m.scene === 'commutator') {
      title.textContent = L('扫过的方向 v：κ(q₀, v) 与面积份 1 − κ 之和恒为 1', 'The swept direction v: κ(q₀, v) and the area share 1 − κ always add up to 1');
      meta.textContent = `κ ${m.sweep.exact ? isQ(m.sweep.exact) : '≈ ' + fx(m.sweep.kappa, 3)}`;
      const items = [
        [P.cyan, 'κ(q₀, v)'],
        [P.magenta, '1 − κ'],
        [P.ink, L('和 = 1', 'sum = 1'), 'dash']
      ];
      const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12),
        g = kit.plot(cv, { x: [0, STEPS], y: [0, headroom(cv, PAD, rows.length, 0, 1.04)], pad: PAD });
      g.axes({ xTicks: STEP_TICKS, yTicks: [[0, '0'], [0.25, '1/4'], [0.75, '3/4'], [1, '1']] });
      // the exact point of the present joins the samples, so both amber dots lie on their curves at every τ
      const samples = range(161).map((i) => (i / 160) * STEPS),
        kv = samples.map((t) => [t, kapX(sweepAt(t), Q0)]);
      if (m.tau >= 0 && m.tau <= STEPS) joinPresent(kv, [m.tau, m.sweep.kappa]);
      g.line([[0, 1], [STEPS, 1]], P.ink, { width: 1, dash: [4, 3] });
      g.line(kv, P.cyan, { width: 1.8 });
      g.line(kv.map(([t, k]) => [t, 1 - k]), P.magenta, { width: 1.8 });
      // the stops where κ is a fraction: 0°, 30°, 45° and 60°
      for (let k = 0; k <= STEPS; k++) {
        const e = small2(kapX(sweepAt(k), Q0));
        if (e) {
          g.dot(k, qval(e), P.cyan, 2.6);
          g.dot(k, 1 - qval(e), P.magenta, 2.6);
        }
      }
      g.line([[m.tau, 0], [m.tau, 1]], P.amber, { width: 1 });
      g.dot(m.tau, m.sweep.kappa, P.amber, 3.6);
      g.dot(m.tau, m.sweep.spread, P.amber, 3.6);
      drawLegend(g, rows);
      return;
    }
    const crystal = m.scene === 'crystal',
      aimLine = m.scene === 'aim' ? m.aim.line : null,
      line = aimLine || LINE,
      // as on the stage and in strip B (compute() decides), the drift is left out when the target is q₀ itself;
      // otherwise the amber dot and the readout follow the drift
      drifting = m.activeDrift,
      driftX = m.driftX;
    title.textContent = crystal
      ? L('保真度对照：晶体相邻步 κ(cₖ, cₖ₊₁) ≡ 1；中项线对目标 κ(sₖ, q*) 从 1/4 升到 1', 'Fidelity contrast: crystal steps κ(cₖ, cₖ₊₁) ≡ 1; mediant κ(sₖ, q*) climbs from 1/4 to 1')
      : line.dead
        ? lens
          ? L('离目标的保真度 κ：瞄准 q₀ 自身时恒为 κ ≡ 1（退化为晶体）', 'Fidelity κ to the aim: aiming at q₀ itself stays flat at κ ≡ 1 (crystal collapse)')
          : L('保真度序列 κ(sₖ, q₀)：9 个整步恒为 κ ≡ 1（M = 0）', 'Fidelity sequence κ(sₖ, q₀): flat at κ ≡ 1 across all 9 steps (M = 0)')
        : drifting
          ? lens
            ? L('离目标的保真度 κ：中项线步步逼近 1，随机漂移来回徘徊', 'Fidelity κ to the aim: the mediant line steps to 1, random drift wanders')
            : L('保真度 κ(sₖ, q*′)：中项阶梯严格升至 1，随机漂移非单调', 'Fidelity κ(sₖ, q*′): mediant ladder rises strictly to 1, random drift is non-monotonic')
          : lens
            ? L('离目标的保真度 κ：每走一步都更近，在目标处到 1', 'Fidelity κ to the aim: every step comes closer, 1 at the aim')
            : L('保真度阶梯 κ(sₖ, 目标)：严格上升到 1', 'Fidelity ladder κ(sₖ, target): rising strictly to 1');
    meta.textContent = crystal
      ? 'κ = 1'
      : drifting
        ? `${L('漂移', 'drift')} κ ${m.exact ? isQ(m.aim.drift.kappa[m.k]) : '≈ ' + fx(driftX, 3)}`
        : `κ ${m.exact ? isQ(m.kNow) : '≈ ' + fx(m.kX, 3)}`;
    const items = crystal
      ? [
          [P.cyan, L('晶体 κ(cₖ, cₖ₊₁)', 'crystal κ(cₖ, cₖ₊₁)')],
          [P.dim, L('中项线 κ(sₖ, q*)', 'mediant κ(sₖ, q*)'), 'dash']
        ]
      : [
          [P.cyan, aimLine ? 'κ(sₖ, q*′)' : 'κ(sₖ, q*)'],
          ...(aimLine ? [[P.dim, L('原目标 q*', 'old target q*'), 'dash']] : []),
          ...(drifting ? [[P.magenta, L('随机漂移', 'random drift'), 'dash']] : [])
        ];
    const rows = legendRows(cv, items, cv.clientWidth - PAD[0] - PAD[1] - 12),
      g = kit.plot(cv, { x: [0, STEPS], y: [0, headroom(cv, PAD, rows.length, 0, 1.04)], pad: PAD });
    g.axes({ xTicks: STEP_TICKS, yTicks: [[0, '0'], [0.25, '1/4'], [0.5, '1/2'], [0.75, '3/4'], [1, '1']] });
    if (crystal) {
      ladder(g, LINE.kappa, P.dim, { dash: [4, 3], width: 1.2, noDots: true }, LINE.pts, QS);
      g.line([[0, 1], [STEPS, 1]], P.cyan, { width: 2 });
      for (let k = 0; k <= STEPS; k++) g.dot(k, 1, P.cyan, 2.8);
      g.dot(m.tau, 1, P.amber, 4);
    } else {
      if (aimLine) ladder(g, LINE.kappa, P.dim, { dash: [4, 3], width: 1.2, noDots: true }, LINE.pts, QS);
      // both live series pass through their exact point at τ: the amber dot sits on the drift when it walks, on the
      // cyan ladder (m.kX, the readout of #roStep) otherwise
      if (drifting) ladder(g, m.aim.drift.kappa, P.magenta, { dash: [5, 3], width: 1.4 }, m.aim.drift.pts, line.t, m.tau);
      if (!line.dead) ladder(g, line.kappa, P.cyan, {}, line.pts, line.t, m.tau);
      else {
        g.line([[0, 1], [STEPS, 1]], P.cyan, { width: 2 });
        for (let k = 0; k <= STEPS; k++) g.dot(k, 1, P.cyan, 2.8);
      }
      const y = drifting ? driftX : m.kX;
      g.line([[m.tau, 0], [m.tau, 1.02]], P.amber, { width: 1 });
      g.dot(m.tau, y, P.amber, 4);
    }
    drawLegend(g, rows);
  }
  function drawStripB(m, cb, lens) {
    const title = $('plotTitleB'),
      meta = $('plotMetaB');
    if (m.scene === 'word') {
      title.textContent = L('中央凹逐拍读出的值与第 63 位（叶）', 'The fovea reading beat by beat, and bit 63 (the sheet)');
      meta.textContent = `bit 63 = ${m.word.sheet}`;
      const items = [
        [P.cyan, L('中央凹 [59:54]', 'fovea [59:54]'), 'bar'],
        [P.violet, L('第 63 位 × 63', 'bit 63 × 63')]
      ];
      const rows = legendRows(cb, items, cb.clientWidth - PAD[0] - PAD[1] - 12),
        g = kit.plot(cb, { x: [-0.6, STEPS + 0.6], y: [0, headroom(cb, PAD, rows.length, 0, 66)], pad: PAD });
      g.axes({ xTicks: STEP_TICKS, yTicks: [[0, '0'], [63, '63']] });
      WORDS.forEach((w, i) => {
        const v = gens(w)[0];
        if (v) g.rect(i - 0.3, 0, i + 0.3, v, i === m.word.n ? P.amber : P.cyan, { alpha: i === m.word.n ? 0.85 : 0.55 });
      });
      // the sheet series and the amber dot both read wordAt(τ): the dot sits on the shelf of the present beat
      g.line(WORD_SHEET_SERIES, P.violet, { width: 1.6 });
      g.line([[m.tau, 0], [m.tau, 64]], P.amber, { width: 1 });
      g.dot(m.tau, 63 * m.word.sheet, P.amber, 3.6);
      drawLegend(g, rows);
      return;
    }
    if (m.scene === 'crystal') {
      title.textContent = L(
        'N = round(6τ) 粒沙的样本平均 |⟨M⟩| / |M₀|：涨落相消而压低；晶体每步均为 0',
        'Sample mean |⟨M⟩| / |M₀| of N = round(6τ) sand grains fluctuates & cancels down; crystal ≡ 0'
      );
      meta.textContent = `N = ${m.sand.N}`;
      const items = [
        [P.magenta, L('沙粒 |⟨M⟩|', 'sand |⟨M⟩|')],
        [P.cyan, L('晶体 a × b', 'crystal a × b')]
      ];
      // the step series and the amber dot read the one table SAND_TABLE at N = round(6τ), so the dot sits on a shelf
      const hi = Math.max(1, ...SAND_TABLE.map((d) => d.len)) * 1.05;
      const rows = legendRows(cb, items, cb.clientWidth - PAD[0] - PAD[1] - 12),
        g = kit.plot(cb, { x: [0, STEPS], y: [0, headroom(cb, PAD, rows.length, 0, hi)], pad: PAD });
      g.axes({ xTicks: STEP_TICKS, yTicks: [[0, '0'], [1, '1']] });
      g.line(SAND_SERIES, P.magenta, { width: 1.6, dash: [5, 3] });
      g.line([[0, 0], [STEPS, 0]], P.cyan, { width: 2 });
      g.line([[m.tau, 0], [m.tau, hi]], P.amber, { width: 1 });
      g.dot(m.tau, m.sand.len, P.amber, 3.6);
      drawLegend(g, rows);
      return;
    }
    // what accumulates along the rail: the meaning of the mediant line, of a random drift, of a crystal
    const t = m.scene === 'aim' ? m.aim.t : QS,
      line = timeline(t),
      dr = drift(t);
    title.textContent = line.dead
      ? lens
        ? L('沿时间轴累积的意义：瞄准 q₀ 自身时每步意义均为 0（如同晶体）', 'Meaning gathered along the rail: aiming at q₀ itself gives 0 at every step (like a crystal)')
        : L('累积的叉积 Σ sₖ × sₖ₊₁：q*′ = q₀ 时恒为 (0, 0, 0)（M = 0）', 'Accumulated cross product Σ sₖ × sₖ₊₁: identically (0, 0, 0) when q*′ = q₀ (M = 0)')
      : lens
        ? L('沿时间轴累积的意义：中项线每步加一份，随机漂移来回抵消，晶体为 0', 'Meaning gathered along the rail: the mediant line adds one share a step, a random drift cancels back and forth, a crystal stays at 0')
        : L('累积的叉积 Σ sₖ × sₖ₊₁，以 M 为单位', 'Accumulated cross product Σ sₖ × sₖ₊₁ in units of M');
    // the one value the readout and the amber dot share comes from compute(): m.yB, and m.exactSumB at a whole step
    meta.textContent = line.dead ? 'M = 0' : `Σ ${m.exact ? '= ' + int(m.exactSumB) : '≈ ' + fx(m.yB, 2)}·M`;
    // at q*′ = q₀ only the zero line is drawn, so the legend names only it
    const items = line.dead
      ? [[P.ink, L('q*′ = q₀（M ≡ 0，晶体）', 'q*′ = q₀ (M ≡ 0, crystal)')]]
      : [
          [P.magenta, L('中项时间线', 'mediant timeline')],
          [P.magenta, L('随机漂移', 'random drift'), 'dash'],
          [P.ink, L('晶体', 'crystal')]
        ];
    const lo = Math.min(-2, ...dr.sums),
      hi = Math.max(STEPS, ...dr.sums) + 0.4;
    const rows = legendRows(cb, items, cb.clientWidth - PAD[0] - PAD[1] - 12),
      g = kit.plot(cb, { x: [0, STEPS], y: [lo, headroom(cb, PAD, rows.length, lo, hi)], pad: PAD });
    g.axes({ xTicks: STEP_TICKS, yTicks: [[lo, int(lo)], [0, '0'], [4, '4'], [8, '8']] });
    g.line([[0, 0], [STEPS, 0]], P.ink, { width: 1.6 });
    if (!line.dead) {
      g.line(range(STEPS + 1).map((k) => [k, k]), P.magenta, { width: 1.8 });
      g.line(dr.sums.map((s, k) => [k, s]), P.magenta, { width: 1.4, dash: [5, 3] });
      for (let k = 0; k <= STEPS; k++) g.dot(k, k, P.magenta, 2.4);
    }
    g.line([[m.tau, lo], [m.tau, hi]], P.amber, { width: 1 });
    g.dot(m.tau, m.yB, P.amber, 3.6);
    drawLegend(g, rows);
  }

  /* ---------- readouts ---------- */
  function noteOf(m) {
    switch (m.scene) {
      case 'crystal':
        return {
          long: [
            `a = (1, 0, 0) 与 b = (2, 0, 0) 平行：先走 a 再走 b 与反过来一样，8 步里每步 a × b = 0、κ = 1，晶体有次序却没有意义。品红沙粒各有意义，样本均值随 N 增大涨落相消而压低。`,
            `a = (1, 0, 0) and b = (2, 0, 0) are parallel: a then b is b then a, every one of the 8 steps has a × b = 0 and κ = 1, so the crystal has an order but no meaning. Each magenta sand grain has a meaning; their sample mean fluctuates and cancels down as N grows.`
          ],
          fig: [`晶体 8/8 步 a × b = 0、κ = 1；品红沙粒的样本均值涨落相消而压低。`, `Crystal: a × b = 0 and κ = 1 on 8/8 steps; the magenta sand mean fluctuates and cancels down.`]
        };
      case 'commutator': {
        // the order on the stage: q₀ then q* gives (−1, −1, 1), q* then q₀ gives (1, 1, −1)
        const ab = m.order === 'ab',
          wedge = ab ? 'q₀ ∧ q*' : 'q* ∧ q₀',
          cr = `${ab ? 'q₀ × q*' : 'q* × q₀'} = ${vstr(ab ? M0 : scale(M0, -1))}`,
          half = ab ? '½(q₀q* − q*q₀)' : '½(q*q₀ − q₀q*)';
        return {
          long: [
            `品红平行四边形 ${wedge} 的法向就是紫色箭头 ${cr}，即对易子 ${half} 的向量部分。琥珀方向扫过青色弧时箭头方向不变；按“换次序”它就反向。`,
            `The normal of the magenta parallelogram ${wedge} is the violet arrow ${cr}, the vector part of the commutator ${half}. As the amber direction sweeps the cyan arc the arrow keeps its direction; Swap order turns it over.`
          ],
          fig: [`紫色箭头 ${cr} 是对易子；换次序就反向。`, `The violet arrow ${cr} is the commutator; swapping the order turns it over.`]
        };
      }
      case 'timeline':
        return {
          long: [
            `9 个青色整数点 s₀ … s₈ 在 t = 0 已全部画好；8 个品红三角形形状各异、面积相同，法向都是紫色的 (−1, −1, 1)。琥珀一步一步走，κ 从 1/4 升到 1。`,
            `The nine cyan integer points s₀ … s₈ are all drawn at t = 0; the 8 magenta triangles differ in shape but share one area and the violet normal (−1, −1, 1). Amber walks step by step while κ rises from 1/4 to 1.`
          ],
          fig: [`8 个品红三角形面积相同、法向都是 (−1, −1, 1)；κ 从 1/4 升到 1。`, `The 8 magenta triangles share one area and the normal (−1, −1, 1); κ rises from 1/4 to 1.`]
        };
      case 'word':
        return {
          long: [
            `环带上 64 格是 0x025BB7F000000000 的 64 位，青色为 1。每拍第 59 至 0 位左移 6 位、紫色第 63 位翻面，琥珀框 [59:54] 依次读出 9、27、45、63：要读的值在 t = 0 已经存好。`,
            `The 64 cells of the band are the bits of 0x025BB7F000000000, cyan for 1. Each beat shifts bits 59 to 0 left by 6 and flips the violet bit 63; the amber frame [59:54] reads 9, 27, 45, 63: what is read was stored at t = 0.`
          ],
          fig: [`每拍左移 6 位、第 63 位翻面，琥珀框依次读出 9、27、45、63。`, `Each beat shifts by 6 and flips bit 63; the amber frame reads 9, 27, 45, 63.`]
        };
      default:
        return {
          long: [
            `拖琥珀手柄到 F₆₄ 的另一个点：整条青色时间线与紫色意义轴 q₀ × q*′ 立即重画，8 步的意义仍然相同。瞄准 q₀ 自己就退化成晶体；随机漂移的意义来回抵消。`,
            `Drag the amber handle to another point of F₆₄: the whole cyan timeline and the violet meaning axis q₀ × q*′ are redrawn at once, and the 8 steps still share one meaning. Aiming at q₀ itself collapses into a crystal; a random drift cancels its meaning back and forth.`
          ],
          fig: [`换目标后整条线与紫色轴 q₀ × q*′ 重画，8 步仍是同一个意义。`, `A new target redraws the line and the violet axis q₀ × q*′; the 8 steps still share one meaning.`]
        };
    }
  }
  function readNote(m) {
    switch (m.scene) {
      case 'crystal':
        return L(`晶体：a → b → a 的 8 个边差 ${CRYS.diffs.map(int).join('、')}，和为 ${CRYS.loop}；a + b = b + a = ${vstr(CRYS.ab)}。`, `Crystal: the 8 edge differences of a → b → a are ${CRYS.diffs.map(int).join(', ')}, adding up to ${CRYS.loop}; a + b = b + a = ${vstr(CRYS.ab)}.`);
      case 'commutator': {
        // the product in the order on the stage comes first; half the difference is m.comm = [0 : ±(−1, −1, 1)]
        const ab = m.order === 'ab',
          [x, y] = ab ? [Q0, QS] : [QS, Q0],
          [nx, ny] = ab ? ['q₀q*', 'q*q₀'] : ['q*q₀', 'q₀q*'],
          xy = vstr(qm(pure(x), pure(y))),
          yx = vstr(qm(pure(y), pure(x))),
          hv = `[0 : ${m.comm.slice(1).map(int).join(', ')}]`,
          cr = ab ? 'q₀ × q*' : 'q* × q₀';
        return L(`${nx} = ${xy}、${ny} = ${yx}：差的一半是 ${hv}；κ(q₀, q*) = 1/4 与 ‖${cr}‖²/4 = 3/4 相加为 1。`, `${nx} = ${xy} and ${ny} = ${yx}: half the difference is ${hv}; κ(q₀, q*) = 1/4 and ‖${cr}‖²/4 = 3/4 add up to 1.`);
      }
      case 'timeline':
        return L(`边差之和 κ(s₈) − κ(s₀) = ${qstr(LINE.telescoped)}；相邻系数的行列式 ab′ − ba′ 都是 1，所以 8 个叉积都等于 q₀ × q*。`, `The edge differences add up to κ(s₈) − κ(s₀) = ${qstr(LINE.telescoped)}; neighbouring coefficients have ab′ − ba′ = 1, so all 8 cross products equal q₀ × q*.`);
      case 'word': {
        const r = readUpdate(m.word.g);
        return L(`先读后移减先移后读：g₉ 处 ${int(r.lhs[9])}、g₀ 处 ${int(r.lhs[0])}，其余 0，与 (f(τ⁻¹i) − f(i))·ψ(τ⁻¹i) 逐格相同。`, `Read then move minus move then read: ${int(r.lhs[9])} at g₉, ${int(r.lhs[0])} at g₀, 0 elsewhere, cell by cell equal to (f(τ⁻¹i) − f(i))·ψ(τ⁻¹i).`);
      }
      default: {
        const a = m.aim;
        if (a.line.dead) return L(`q*′ = q₀：每个 s<sub>k</sub> 都是 q₀ 的倍数，κ ≡ 1，没有一步有意义。`, `q*′ = q₀: every s<sub>k</sub> is a multiple of q₀, κ ≡ 1, and no step has a meaning.`);
        return L(`F₆₄ 的 ${TARGETS.length} 个本原目标里，${BENCH.aims.rising} 个的阶梯严格上升且 8 步叉积都等于 q₀ × q*′；s₁ 现在是 ${vstr(a.line.pts[1])}。`, `Of the ${TARGETS.length} primitive targets of F₆₄, ${BENCH.aims.rising} have a strictly rising ladder and all 8 cross products equal to q₀ × q*′; s₁ is now ${vstr(a.line.pts[1])}.`);
      }
    }
  }
  function readings(m) {
    const put = (id, html) => ($(id).innerHTML = kept(html));
    const keys = {
      crystal: () => `8/8 · a × b = 0 · κ = 1`,
      commutator: () => `${m.order === 'ab' ? 'M(q₀, q*)' : 'M(q*, q₀)'} = ${vstr(m.order === 'ab' ? M0 : scale(M0, -1))}`,
      timeline: () => `${LINE.conserved}/8 · ${sk('k')} × ${sk('k+1')} = ${vstr(M0)}`,
      word: () => `[59:54] = ${m.word.fovea} · bit 63 = ${m.word.sheet}`,
      aim: () => (m.aim.line.dead ? `M = 0 · κ ≡ 1` : `${m.aim.line.conserved}/8 · q₀ × q*′ = ${vstr(m.aim.line.M)}`)
    };
    put('roKey', keys[m.scene]());
    put('roKeySub', ` · ${L(...SCENE_NAME[m.scene][state.lens])}`);
    const line = m.line;
    // on card 5 the step is the re-aimed mediant sₖ(q*′) and κ is taken to q*′ (there q* names the old target (0, 1, 1)),
    // as in the cyan legend of strip A and the formula
    const stepDt = $('roStepDt'),
      aimSyms = m.scene === 'aim';
    if (stepDt.dataset.aim !== String(aimSyms)) {
      stepDt.dataset.aim = String(aimSyms);
      for (const el of stepDt.querySelectorAll('[data-step-sym]')) el.innerHTML = aimSyms ? 's<sub>k</sub>(q*′)' : 's<sub>k</sub>';
      for (const el of stepDt.querySelectorAll('[data-kap-sym]')) el.innerHTML = aimSyms ? 'κ(s<sub>k</sub>, q*′)' : 'κ(s<sub>k</sub>, q*)';
    }
    put('roStep', m.exact ? `k = ${m.k} · ${sk(m.k)} = ${vstr(line.pts[m.k])} · κ ${isQ(line.kappa[m.k])}` : `τ ≈ ${fx(m.tau, 2)} · ${L('在', 'between')} ${sk(m.at.k)}–${sk(m.at.k + 1)} · κ ≈ ${fx(m.kX, 4)}`);
    const meaning = {
      crystal: `a × b = ${vstr(CRYS.M)} · 0`,
      commutator: `${m.order === 'ab' ? 'q₀ × q*' : 'q* × q₀'} = ${vstr(m.order === 'ab' ? M0 : scale(M0, -1))} · ${n2(M0)}`,
      timeline: `${sk(m.at.k)} × ${sk(m.at.k + 1)} = ${vstr(line.steps[m.at.k].M)} · ${n2(line.steps[m.at.k].M)}`,
      word: `${sk(m.at.k)} × ${sk(m.at.k + 1)} = ${vstr(LINE.steps[m.at.k].M)} · ${n2(M0)}`,
      aim: m.aim.line.dead ? `q₀ × q₀ = (0, 0, 0) · 0` : `${sk(m.at.k)} × ${sk(m.at.k + 1)} = ${vstr(m.aim.line.steps[m.at.k].M)} · ${m.aim.line.M2}`
    }[m.scene];
    put('roMeaning', meaning);
    const dead = m.scene === 'crystal' || (m.scene === 'aim' && m.aim.line.dead);
    put('roTime', dead ? `τ = 0 · Δτ = 0 · 8/8` : `τ ${m.exact ? '= ' + m.k : '≈ ' + fx(m.tau, 2)} · Δτ = 1`);
    put('roWord', `${m.word.hex} · ${m.word.fovea} · ${m.word.sheet}`);
    const sm = m.sand;
    put('roSand', `${vstr(CRYS.M)} · ${sm.N ? `⟨M⟩${sub2(sm.N)} = ${vfrac(sm.mean)}` : 'N = 0'}`);
    const al = m.aim.line;
    put('roAim', `${vstr(m.aim.t)} · ${qstr(al.k0)} · ${vstr(al.M)}`);
    put('roNote', readNote(m));
    put('scenePill', `${L(...LENS_NAME[state.lens])} <strong>${L(...SCENE_NAME[m.scene][state.lens]).replace(/ ?[（(]MODEL[）)]/, '')}</strong>`);
    put('keyPill', `τ <strong>${m.exact ? m.k : fx(m.tau, 1)} / ${STEPS}</strong>`);
    $('hint').textContent = L('拖琥珀手柄改当前一步或目标 · 拖空白处转视角 · 空格播放', 'drag the amber handle to move the present step or the target · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      crystal: 'b = 2a ⇒ a × b = 0, κ(a, b) = 1',
      commutator: '½(xy − yx) = [0 : x × y]',
      timeline: 's<sub>k</sub> = a<sub>k</sub>q₀ + b<sub>k</sub>q* · a<sub>k</sub>b<sub>k+1</sub> − b<sub>k</sub>a<sub>k+1</sub> = 1',
      word: "w ↦ (w ∧ OCT) ∨ ((w ∧ GEN) ≪ 6 ∧ GEN) ∨ (w ∧ SPIN ⊕ SPIN)",
      aim: 's<sub>k</sub>(q*′) = a<sub>k</sub>q₀ + b<sub>k</sub>q*′ · M = q₀ × q*′'
    }[m.scene];
    for (const id of ['lensToggleBtn', 'lensMirror']) $(id).setAttribute('aria-pressed', String(state.lens === 1));
    const badge = $('lensBadge');
    if (badge.dataset.lens !== String(state.lens)) {
      badge.dataset.lens = String(state.lens);
      badge.innerHTML = `<span class="zh">${LENS_TITLE[state.lens][0]}</span><span class="en">${LENS_TITLE[state.lens][1]}</span>`;
    }
    $('lensMirror').title = L(...LENS_TITLE[state.lens]);
    tauField.set(Math.round(state.tau * 100) / 100);
    $('tauOut').textContent = m.exact ? `= ${m.k}` : `≈ ${fx(m.tau, 2)}`;
    orderChips.set(state.order, true);
    aimChips.set(AIMS.includes(state.aim.join()) ? state.aim.join() : null, true);
    modeChips.set(state.mode, true);
  }
  let syncNotes = null;
  const paint = kit.painter(() => {
    const m = calc();
    hud(m);
    if (syncNotes) syncNotes(m);
    TRV.hudFit();
    drawStage(m);
    readings(m);
    drawPlots(m);
  }, [stage, $('plot'), $('plotB')]);

  /* ---------- the rail ---------- */
  const playBtn = $('playBtn');
  let stopAt = null;
  const settled = (t) => (abs(t - Math.round(t)) < 1e-9 ? Math.round(t) : t);
  const clock = kit.clock({
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: RAIL.rate,
    step: 1,
    max: RAIL.max,
    t: STEPS,
    format: (t) => {
      const v = settled(t);
      return Number.isInteger(v) ? `τ = ${v}` : `τ ≈ ${kit.fix(v, 2)}`;
    },
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      // a rail that counts comes to rest on a whole step
      if (!c.playing && WHOLE[state.scene] && abs(t - Math.round(t)) > 1e-9) {
        c.set(Math.round(t));
        return;
      }
      state.tau = settled(t);
      // a card plays from its start up to its still and parks there; a step button plays one step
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
  });
  /** The slider of the rail rests on whole steps where the card counts them. */
  const railStep = () => ($('now').step = WHOLE[state.scene] ? '1' : 'any');
  railStep();
  /** A pointer lands on whole steps where the rail counts, and on a whole step when it comes close to one. */
  const snap = (v, close = 0.04) => {
    const k = Math.round(v);
    return WHOLE[state.scene] || abs(v - k) < close ? k : v;
  };
  $('now').addEventListener('input', () => {
    const v = snap(clock.t);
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
  let booting = true,
    sigRun = null;
  /** Move the scale σ of the picture to that of the card, smoothly unless the page is opening or still. */
  function setSig(to, ms = 600) {
    if (sigRun) sigRun.cancel();
    sigRun = null;
    if (booting || STILL || ms <= 0 || dragging != null) {
      state.sig = to;
      return;
    }
    const from = state.sig;
    sigRun = kit.tween(
      ms,
      (x) => {
        state.sig = lerp(from, to, x);
        paint();
      },
      () => {
        sigRun = null;
        state.sig = to;
        paint();
      }
    );
  }
  let frameRun = null;
  /** Turn the display frame to that of the card (and of its target), smoothly unless the page is opening or still. */
  function setFrame(to, ms = 600) {
    if (frameRun) frameRun.cancel();
    frameRun = null;
    if (booting || STILL || ms <= 0 || dragging != null) {
      state.frame = to;
      return;
    }
    const a = toQuat(state.frame),
      b = toQuat(to);
    frameRun = kit.tween(
      ms,
      (x) => {
        state.frame = fromQuat(qslerp(a, b, x));
        paint();
      },
      () => {
        frameRun = null;
        state.frame = to;
        paint();
      }
    );
  }
  function view(ms = 600) {
    st.view(camFor(state.scene), booting || STILL ? 0 : ms);
  }
  /** The reader takes over: the clock pauses and no card is marked; the card stays. */
  function leave() {
    stopBootPlay();
    stopAt = null;
    cards.mark(null);
    clock.pause();
  }
  function show(scene) {
    if (state.scene === scene) return;
    state.scene = scene;
    railStep();
    setSig(sigFor(scene));
    setFrame(frameFor(scene));
    view();
  }
  /** A control of a card shows the card and changes it. */
  function steer(scene, change) {
    leave();
    show(scene);
    change();
    paint();
  }
  const tauField = kit.field($('tauRange'), {
    fmt: () => '',
    onInput: (v) => {
      leave();
      clock.set(snap(v, 0.06));
    }
  });
  const orderChips = kit.chips($('orderChips'), 'order', (v) => steer('commutator', () => (state.order = v === 'ba' ? 'ba' : 'ab')));
  function aimAt(t, ms = 600) {
    state.aim = t.slice();
    setSig(sigFor('aim'), ms);
    setFrame(frameFor('aim'), ms);
  }
  const aimChips = kit.chips($('aimChips'), 'aim', (v) => steer('aim', () => aimAt(v.split(',').map(Number))));
  const modeChips = kit.chips($('modeChips'), 'mode', (v) =>
    steer('aim', () => {
      state.mode = v === 'drift' ? 'drift' : 'purpose';
      setSig(sigFor('aim'));
    })
  );
  /** One step of the rail forward, from the start again once the end is reached. The card stays marked. */
  function stepOne() {
    stopBootPlay();
    clock.pause();
    const k = Math.round(state.tau);
    if (k >= STEPS) {
      clock.set(0);
      return;
    }
    stopAt = k + 1;
    clock.play();
  }
  $('stageAct').addEventListener('click', () => {
    if (state.scene === 'commutator') {
      state.order = state.order === 'ab' ? 'ba' : 'ab';
      paint();
    } else if (state.scene === 'aim') {
      const i = AIMS.indexOf(state.aim.join());
      aimAt(AIMS[(i + 1) % AIMS.length].split(',').map(Number));
      paint();
    } else stepOne();
  });
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = ['iso', 'face', 'edge'].includes(v) ? v : 'iso';
    view();
    paint();
  });
  // the lens changes the words and keeps the state; the rail switch and its mirror in the tour bar both flip it
  function setLens(v) {
    state.lens = v ? 1 : 0;
    paint();
  }
  for (const id of ['lensToggleBtn', 'lensMirror']) $(id).addEventListener('click', () => setLens(state.lens ? 0 : 1));

  /* ---------- experiment cards ---------- */
  function applyPreset(id) {
    const p = PRESETS[id];
    stopBootPlay();
    stopAt = null;
    clock.pause();
    Object.assign(state, FRESH());
    state.scene = p.scene;
    railStep();
    setSig(sigFor(p.scene));
    setFrame(frameFor(p.scene));
    state.cam = 'iso';
    camChips.set('iso', true);
    view();
    // a still, a reader who asked for reduced motion and a freshly opened page park on the declared frame
    const parked = STILL || TRV.reduceMotion || booting;
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.figure && !STILL && !TRV.reduceMotion) bootAutoplay(p.still);
    paint();
  }
  /* the notes follow the live frame: the marked card and the free-play line are rewritten in place when their text
     changes. A cited figure and a phone carry the short form. */
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  const plain = (s) => s.replace(/<sub>(.*?)<\/sub>/g, '_$1').replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/&lt;/g, '<');
  function writeNotes(m) {
    const n = noteOf(m),
      pr = (shortNotes() ? n.fig : n.long).map(plain);
    notesObj[CARD_OF[m.scene]] = pr;
    idlePair[0] = '自由探索：' + pr[0];
    idlePair[1] = 'Free play: ' + pr[1];
    return pr;
  }
  writeNotes(compute(state));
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
    const pr = writeNotes(m),
      key = (cards.current || 'idle') + '|' + pr.join('|');
    if (key === noteKey) return;
    noteKey = key;
    cards.mark(cards.current);
  };
  // the long/short note choice follows the viewport width at once, not on the next (possibly delayed) frame
  window.addEventListener('resize', () => syncNotes(calc()));

  /* ---------- the amber handle ---------- */
  /** Viewport coordinates of the handle at the rail value v (cards 1–4) or at the target t (card 5), for drag tests. */
  const viewportPoint = (v) => {
    const m = compute({ ...state, ...(Array.isArray(v) ? { aim: v } : { tau: v }) }),
      q = st.p(Array.isArray(v) ? W(v) : handleWorld(m)),
      b = $('cv').getBoundingClientRect();
    return { x: b.left + q[0], y: b.top + q[1] };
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
    if (state.scene === 'aim') {
      // the primitive point of F₆₄ nearest the pointer on the screen, the present one before others
      let best = state.aim,
        gap = Infinity;
      for (const t of TARGETS) {
        const p = st.p(W(t)),
          d = hypot(p[0] - x, p[1] - y) + (same(t, state.aim) ? -0.5 : 0) - p[2] * 1e-3;
        if (d < gap) {
          gap = d;
          best = t;
        }
      }
      if (!same(best, state.aim)) {
        state.aim = best.slice();
        paint();
      }
      return;
    }
    // the place of the rail nearest the pointer, the present one before others at the same distance
    const n = WHOLE[state.scene] ? STEPS : 320;
    let best = clock.t,
      gap = Infinity;
    for (let k = 0; k <= n; k++) {
      const v = (STEPS * k) / n,
        p = st.p(handleWorld(compute({ ...state, tau: v }))),
        d = hypot(p[0] - x, p[1] - y) + abs(clock.t - v) * 1e-4;
      if (d < gap) {
        gap = d;
        best = v;
      }
    }
    clock.set(snap(best, 0.04));
  };
  handle.onpointerup = (ev) => {
    if (handle.hasPointerCapture(ev.pointerId)) handle.releasePointerCapture(ev.pointerId);
  };
  handle.onpointercancel = handle.onpointerup;
  handle.onlostpointercapture = () => {
    dragging = null;
    handle.classList.remove('dragging');
    if (state.scene === 'aim') {
      setSig(sigFor('aim'), 400);
      setFrame(frameFor('aim'), 500);
    }
    paint();
  };
  handle.onkeydown = (ev) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(ev.key)) return;
    ev.stopPropagation();
    ev.preventDefault();
    leave();
    const fwd = ev.key === 'ArrowRight' || ev.key === 'ArrowUp';
    if (state.scene === 'aim') {
      const i = TARGETS.findIndex((t) => same(t, state.aim)),
        j = ev.key === 'Home' ? 0 : ev.key === 'End' ? TARGETS.length - 1 : (i + (fwd ? 1 : -1) + TARGETS.length) % TARGETS.length;
      aimAt(TARGETS[j], 300);
      paint();
      return;
    }
    if (ev.key === 'Home') clock.set(0);
    else if (ev.key === 'End') clock.set(STEPS);
    else clock.stepBy(fwd ? 1 : -1);
  };

  /* ---------- the NUM box and the numbers of the drawer: computed once, when the page opens ---------- */
  function benchmarks() {
    // the commutator by the Hamilton product against the cross product, on the 64 × 64 pairs of F₆₄
    let commBad = 0,
      lagBad = 0,
      skewBad = 0,
      tried = 0;
    for (const x of F64)
      for (const y of F64) {
        tried++;
        const c = commutator(x, y),
          M = cross(x, y);
        if (c[0] !== 0 || !same(c.slice(1), M)) commBad++;
        if (n2(x) * n2(y) - dot(x, y) ** 2 !== n2(M)) lagBad++;
        // the axis-contraction commutator at c = d = 0: n nᵀ m mᵀ − m mᵀ n nᵀ = ⟨n, m⟩ (n mᵀ − m nᵀ)
        const nn = range(3).map((i) => range(3).map((j) => x[i] * x[j])),
          mm = range(3).map((i) => range(3).map((j) => y[i] * y[j])),
          mul = (A, B) => range(3).map((i) => range(3).map((j) => A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j])),
          AB = mul(nn, mm),
          BA = mul(mm, nn),
          d = dot(x, y);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (AB[i][j] - BA[i][j] !== d * (x[i] * y[j] - y[i] * x[j])) skewBad++;
      }
    // the timeline: conserved cross products, the rising ladder, the telescoping sum
    const ladderRising = LINE.rising,
      conserved = LINE.conserved;
    // all primitive targets of F₆₄
    let rising = 0,
      degenerate = 0,
      allConserved = 0;
    for (const t of TARGETS) {
      const l = timeline(t);
      if (l.dead) degenerate++;
      else {
        if (l.rising) rising++;
        if (l.conserved === STEPS) allConserved++;
      }
    }
    // d₁ of the meaning cochain e(x, y) = x × y on (s₀, s₁, s₂)
    const [s0, s1, s2] = LINE.pts,
      d1e = sub(add(cross(s1, s2), cross(s0, s1)), cross(s0, s2));
    // pHalf, qHalf: the two products and their Gram excess with 1
    const one = [1, 0, 0, 0],
      pH = [1, 1, 0, 0],
      qH = [1, 0, 1, 0],
      pq = qm(pH, qH),
      qp = qm(qH, pH),
      proportional = range(4).every((i) => range(4).every((j) => pq[i] * qp[j] === pq[j] * qp[i]));
    const k3 = (a, b) => kap4(a, b),
      barg = Q(dot(one, pH) * dot(pH, qH) * dot(qH, one), n2(one) * n2(pH) * n2(qH)),
      gram3 = qsub(qsub(qsub(qadd([1, 1], qadd(barg, barg)), k3(one, pH)), k3(pH, qH)), k3(qH, one));
    // heap translation of q₀ and a target together keeps κ, on every primitive target
    const u = [1, 1, 0, 0],
      v = [1, 0, 1, 0];
    let heapBad = 0;
    for (const t of TARGETS) if (qcmp(kap4(triad(pure(Q0), u, v), triad(pure(t), u, v)), kap(Q0, t)) !== 0) heapBad++;
    // the word: the fovea beat by beat, the sheet, and the read–update commutator at every beat
    const fovea = WORDS.map((w) => gens(w)[0]),
      sheet = WORDS.map((w) => bitAt(w, 63)),
      ruBad = WORDS.filter((w) => !readUpdate(gens(w)).ok).length;
    // the two-word code of [9] and [27]: every Boolean string of length ≤ 6 has its own concatenation
    const words = new Set();
    let strings = 0;
    for (let n = 0; n <= 6; n++)
      for (let b = 0; b < 1 << n; b++) {
        strings++;
        words.add(
          range(n)
            .map((i) => ((b >> i) & 1 ? 27 : 9))
            .join(',')
        );
      }
    // the policy instance: s₁ = 3q₀ + aim changes exactly when the aim does
    let policyBad = 0;
    for (const t of TARGETS) if (same(comb(3, 1, Q0, t), comb(3, 1, Q0, QS)) !== same(t, QS)) policyBad++;
    // the crystal and the sand
    const sand = sandMean(SAND_N),
      pairs = SAND.reduce((s, g) => add(s, add(cross(g.u, g.v), cross(g.v, g.u))), [0, 0, 0]);
    return {
      comm: { tried, commBad, lagBad, skewBad },
      line: { rising: ladderRising, conserved, telescoped: LINE.telescoped, lagrange: LINE.steps.map((s, k) => n2(LINE.pts[k]) * n2(LINE.pts[k + 1]) - dot(LINE.pts[k], LINE.pts[k + 1]) ** 2) },
      aims: { targets: TARGETS.length, rising, degenerate, allConserved },
      d1e,
      quat: { pq, qp, proportional, gram3 },
      heapBad,
      word: { fovea, sheet, ruBad, hex: WORDS.map(hex) },
      code: { strings, distinct: words.size },
      policyBad,
      crystal: CRYS,
      sand: { N: SAND_N, mean: sand.mean, len: sand.len, pairs }
    };
  }
  const BENCH = benchmarks();
  const NUMBERS = {
    crystalM: () => `= ${vstr(CRYS.M)}`,
    crystalK: () => `= ${qstr(CRYS.kappa)}`,
    crystalSteps: () => `${CRYS.dead}/${STEPS}`,
    sandN: () => String(SAND_N),
    sandMean: () => `${vfrac(BENCH.sand.mean)}`,
    comm: () => `= [${commutator(Q0, QS).map(int).join(', ')}]`,
    commRev: () => `[${commutator(QS, Q0).map(int).join(', ')}]`,
    ladder: (lang) => LINE.kappa.map(qstr).join(lang === 'en' ? ', ' : '、'),
    conserved: () => `${LINE.conserved}/${STEPS}`,
    word0: () => hex(W0),
    fovea: () => BENCH.word.fovea.slice(0, 4).join(' → '),
    sheet: () => BENCH.word.sheet.join(' '),
    targets: () => String(BENCH.aims.targets),
    monotone: () => String(BENCH.aims.rising),
    degenerate: () => String(BENCH.aims.degenerate)
  };
  function numText(lang) {
    const B = BENCH,
      zh = lang === 'zh',
      bad = (n) => (zh ? `不符 ${n} 处` : `${n} failures`),
      list = (xs) => xs.join(zh ? '、' : ', ');
    return zh
      ? `打开页面时由脚本用整数与分数现算，是上面各条定理的个别实例，不检验定理的前提。对易子：F₆₄ 的 ${B.comm.tried} 对 (x, y) 上，哈密顿积算出的 ½(xy − yx) 等于 [0 : x × y]（${bad(B.comm.commBad)}），‖x‖²‖y‖² − ⟨x, y⟩² = ‖x × y‖²（${bad(B.comm.lagBad)}），x xᵀ y yᵀ − y yᵀ x xᵀ = ⟨x, y⟩(x yᵀ − y xᵀ)（${bad(B.comm.skewBad)} 个分量）。时间线：κ(s<sub>k</sub>, q*) 依次为 ${list(LINE.kappa.map(qstr))}，${B.line.rising ? '严格上升' : '不单调'}；s<sub>k</sub> × s<sub>k+1</sub> = (−1, −1, 1) 有 ${B.line.conserved}/8 步；‖s<sub>k</sub>‖²‖s<sub>k+1</sub>‖² − ⟨s<sub>k</sub>, s<sub>k+1</sub>⟩² 依次为 ${list(B.line.lagrange)}；边差之和 ${qstr(B.line.telescoped)}。F₆₄ 的 ${B.aims.targets} 个本原目标：${B.aims.rising} 个阶梯严格上升，${B.aims.allConserved} 个 8 步叉积全等于 q₀ × q*′，${B.aims.degenerate} 个与 q₀ 平行。d₁e(s₀, s₁, s₂) = ${vstr(B.d1e)}。pHalf·qHalf = ${vstr(B.quat.pq)}，qHalf·pHalf = ${vstr(B.quat.qp)}，${B.quat.proportional ? '成比例' : '不成比例'}；detGram3(1, pHalf, qHalf) = ${qstr(B.quat.gram3)}。堆平移（u = 1 + i、v = 1 + j）后 κ(q₀, t) 不变：${bad(B.heapBad)}。策略实例：s₁ 改变当且仅当目标改变，${bad(B.policyBad)}。KleinAddr64：中央凹依次 ${list(B.word.fovea)}，第 63 位依次 ${list(B.word.sheet)}；九拍上先读后移与先移后读之差都等于 (f(τ⁻¹i) − f(i))·ψ(τ⁻¹i)（${bad(B.word.ruBad)}）。两字码 [9]、[27]：长度至多 6 的 ${B.code.strings} 个布尔串拼出 ${B.code.distinct} 个不同的串。晶体：a × b = ${vstr(B.crystal.M)}，κ = ${qstr(B.crystal.kappa)}，8 步里 ${B.crystal.dead} 步 M = 0，边差 ${list(B.crystal.diffs.map(int))} 之和 ${B.crystal.loop}。沙粒 ${B.sand.N} 粒：平均意义 ${vfrac(B.sand.mean)}，长度为 ‖q₀ × q*‖ 的 ${fx(B.sand.len, 3)} 倍；每粒与反序的自己相加为 ${vstr(B.sand.pairs)}。数值演示，不是证明。`
      : `Computed by the script in integers and fractions when the page opens, single instances of the theorems above; it does not check their hypotheses. Commutator: on the ${B.comm.tried} pairs (x, y) of F₆₄, ½(xy − yx) by the Hamilton product equals [0 : x × y] (${bad(B.comm.commBad)}), ‖x‖²‖y‖² − ⟨x, y⟩² = ‖x × y‖² (${bad(B.comm.lagBad)}), and x xᵀ y yᵀ − y yᵀ x xᵀ = ⟨x, y⟩(x yᵀ − y xᵀ) (${bad(B.comm.skewBad)} entries). Timeline: κ(s<sub>k</sub>, q*) runs ${list(LINE.kappa.map(qstr))}, ${B.line.rising ? 'strictly rising' : 'not monotone'}; s<sub>k</sub> × s<sub>k+1</sub> = (−1, −1, 1) on ${B.line.conserved}/8 steps; ‖s<sub>k</sub>‖²‖s<sub>k+1</sub>‖² − ⟨s<sub>k</sub>, s<sub>k+1</sub>⟩² runs ${list(B.line.lagrange)}; the edge differences add up to ${qstr(B.line.telescoped)}. The ${B.aims.targets} primitive targets of F₆₄: ${B.aims.rising} have a strictly rising ladder, ${B.aims.allConserved} have all 8 cross products equal to q₀ × q*′, ${B.aims.degenerate} are parallel to q₀. d₁e(s₀, s₁, s₂) = ${vstr(B.d1e)}. pHalf·qHalf = ${vstr(B.quat.pq)} and qHalf·pHalf = ${vstr(B.quat.qp)} are ${B.quat.proportional ? 'proportional' : 'not proportional'}; detGram3(1, pHalf, qHalf) = ${qstr(B.quat.gram3)}. After the heap translation (u = 1 + i, v = 1 + j) κ(q₀, t) stays: ${bad(B.heapBad)}. The policy instance: s₁ changes exactly when the aim does, ${bad(B.policyBad)}. KleinAddr64: the fovea runs ${list(B.word.fovea)} and bit 63 runs ${list(B.word.sheet)}; on all nine beats read-then-move minus move-then-read equals (f(τ⁻¹i) − f(i))·ψ(τ⁻¹i) (${bad(B.word.ruBad)}). The two-word code of [9] and [27]: the ${B.code.strings} Boolean strings of length at most 6 give ${B.code.distinct} different concatenations. Crystal: a × b = ${vstr(B.crystal.M)}, κ = ${qstr(B.crystal.kappa)}, M = 0 on ${B.crystal.dead} of the 8 steps, and the edge differences ${list(B.crystal.diffs.map(int))} add up to ${B.crystal.loop}. ${B.sand.N} sand grains: the mean meaning is ${vfrac(B.sand.mean)}, ${fx(B.sand.len, 3)} times the length of q₀ × q*; each grain plus itself in the other order gives ${vstr(B.sand.pairs)}. A numerical illustration, not a proof.`;
  }
  function fillNumbers() {
    for (const lang of ['zh', 'en']) document.querySelector(`#basis .lean.num .${lang}`).innerHTML = numText(lang);
    for (const el of document.querySelectorAll('[data-bench]')) el.innerHTML = NUMBERS[el.dataset.bench](el.closest('.en') ? 'en' : 'zh');
  }
  fillNumbers();
  // the drawer repeats every evidence box of the panel, filled
  $('drawerEvidence').append(...[...document.querySelectorAll('#basis .lean')].map((el) => el.cloneNode(true)));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));
  TRV.onLang(() => {
    title.key = '';
    paint();
  });
  // the first frames may be set in a fallback font: measure the title afresh once the fonts are in
  if (document.fonts)
    document.fonts.ready.then(() => {
      title.key = '';
      paint();
    });

  /* ---------- probe, cover, start ---------- */
  const plainJSON = (x) => JSON.parse(JSON.stringify(x, (_, v) => (typeof v === 'bigint' ? '0x' + v.toString(16) : v)));
  window.MEANING_DEBUG = Object.freeze({
    get state() {
      const m = calc();
      return plainJSON({
        scene: m.scene,
        tau: state.tau,
        exact: m.exact,
        k: m.k,
        lens: state.lens,
        order: state.order,
        aim: state.aim,
        mode: state.mode,
        sig: state.sig,
        cam: state.cam,
        camera: { ...st.cam },
        clock: clock.t,
        max: clock.max,
        playing: clock.playing,
        preset: cards.current,
        seeker: m.seeker,
        kappa: m.exact ? qstr(m.line.kappa[m.k]) : m.kX,
        meaning: m.scene === 'aim' ? m.aim.line.M : m.scene === 'crystal' ? CRYS.M : m.scene === 'commutator' && m.order === 'ba' ? scale(M0, -1) : M0,
        word: { hex: m.word.hex, fovea: m.word.fovea, sheet: m.word.sheet, gens: m.word.g, beat: m.word.n },
        sand: { N: m.sand.N, mean: m.sand.mean.map(qstr), len: m.sand.len },
        handle: { x: parseFloat(handle.style.left), y: parseFloat(handle.style.top), hidden: handle.hidden },
        view: { cx: opts.cx, cy: opts.cy, radius: opts.radius, titleTop: title.top }
      });
    },
    /** The exact core, for tests. */
    core: {
      mediants: () => plainJSON(MEDIANTS),
      timeline: (t = QS) => plainJSON({ ...timeline(t), kappa: timeline(t).kappa.map(qstr), telescoped: qstr(timeline(t).telescoped), steps: timeline(t).steps.map((s) => ({ M: s.M, det: s.det })) }),
      words: () => WORDS.map(hex),
      fovea: () => WORDS.map((w) => gens(w)[0]),
      commutator: (x, y) => commutator(x, y),
      targets: () => plainJSON(TARGETS),
      drift: (t = state.aim) => plainJSON(drift(t)),
      sand: (N = SAND_N) => plainJSON({ ...sandMean(N), mean: sandMean(N).mean.map(qstr) })
    },
    bench: () => plainJSON({ ...BENCH, line: { ...BENCH.line, telescoped: qstr(BENCH.line.telescoped) }, quat: { ...BENCH.quat, gram3: qstr(BENCH.quat.gram3) }, sand: { ...BENCH.sand, mean: BENCH.sand.mean.map(qstr) } }),
    presets: plainJSON(PRESETS),
    /** Viewport coordinates of the amber handle at the rail value v, or at the target t = [x, y, z] on card 5. */
    dragTarget: viewportPoint
  });
  window.TRV_THUMB = () => {
    cards.pick(DEFAULT);
    clock.pause();
    clock.set(PRESETS[DEFAULT].still);
    paint.now();
  };
  cards.pick(cards.initial(DEFAULT));
  booting = false;
  paint.now();
})();
