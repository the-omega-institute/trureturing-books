/* OMEGA//MONAD-64 · 因陀罗—太极克莱因 64 折叠弧元单子同体全息剖视仪 · Indra–Taiji Klein-64 folded-Octarcon monad
   holographic atlas
   World (kit.solid): z up. One object, the monad ℑ₆₄ drawn in the equidistant chart of S³ (a unit quaternion at the
   geodesic angle θ from 1 sits at radius ρ = 2θ/π in the direction of its vector part), with seven organs:
     0  the F64 shell   the waist sphere ρ = 1 (κ = 1/2), its far half an opaque bowl shaded by octant, its near half
                        glass; the folded probe pair (R, R/2) on a ray, d_F² = ‖u − v‖²/((1 + ‖u‖²)(1 + ‖v‖²)), and the
                        1/8 throat cap ρ ≥ ρ_c where 1/(1 + ‖u‖²) < 1/8;
     1  Indra's net     the 24 Hurwitz units as pearls on five shells ρ = 0, 2/3, 1, 4/3, 2 (κ(1, p) = 1, 3/4, 1/2, 1/4,
                        0), dashed rays to the eight outer pearls, the wire cube on them and the 90° light-cone diamond;
                        recentring conj(a)·p on any pearl permutes the 24;
     2  the θ* heart    an amber sun: the current iterate x_τ = cos^[τ](1) (amber needle) and θ* (violet needle);
     3  the 1/2 waist   the cyan equator ‖u‖ = 1, the Taiji S curve and its two halves;
     4  the trunk       the 1/8 window E_{1/8} (first octant) cut into 64 outward-convex triangles (L = 3), six prime
                        pillars {2, 3, 5, 7, 11, 13} at the vertices whose norms first light them, the [1:1:1] voucher
                        beam, and 56 cyan coherence bridges between the eight octants on the far wall;
     5  the Hopf throat two linked rings round the heart: the violet base ring turns 90° per beat, the magenta lift
                        ring 45°: −1 after 360°, +1 after 720°;
     6  the timeline    s_k = a_k q₀ + b_k q* (Stern–Brocot level 3), every s_k × s_{k+1} = M₀ = (−1, −1, 1), on the
        and the base    window; under the monad the 8 × 8 u64 register (8 violet diagonal slots, 56 cyan off-diagonal
                        slots shrinking by 1 − η, KleinAddr64 generator slots 9, 27, 45, 63 raised), the Chair44
                        skeleton 7 + 1 and the halting gate ĝ = max(0, (8κ − 1)/7).
   Fractions are pairs of big integers [p, q], q > 0; a number is printed after = only when the printed digits are the
   value, after ≈ when they round it. The drawing uses floating point; the readings use integers and fractions.
   Colours come from TRV.palette at every frame; amber only for the current state and beat, the inspected organ and
   the handle. Read-only probe: window.__MONAD64__ (also window.__viz). */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const $ = (id) => document.getElementById(id);
  /* ?still=1 parks on the declared frame like a cover or a labelled still, but keeps the page interactive */
  const STILL = TRV.still || new URLSearchParams(location.search).get('still') === '1';
  const PI = Math.PI,
    TAU = 2 * PI,
    DEG = PI / 180;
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
  const lerp3 = (a, b, u) => a.map((x, i) => lerp(x, b[i], u));
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const bigText = (_, v) => (typeof v === 'bigint' ? String(v) : v);
  const fmt = (x, d = 4) => (!Number.isFinite(x) ? '∞' : kit.fix(x, d));
  const settled = (v) => (abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : v);
  const split2 = (t) => {
    const k = Math.floor(t + 1e-9);
    return { k, f: t - k < 1e-9 ? 0 : t - k };
  };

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
  const F = (p, q = 1) => frac(BigInt(p), BigInt(q));
  const plus = ([a, b], [c, d]) => frac(a * d + c * b, b * d),
    minus = ([a, b], [c, d]) => frac(a * d - c * b, b * d),
    times = ([a, b], [c, d]) => frac(a * c, b * d),
    quo = ([a, b], [c, d]) => frac(a * d, b * c);
  const ZERO = F(0),
    ONE = F(1),
    TWO = F(2);
  const sq = (q) => times(q, q);
  const cmp = ([a, b], [c, d]) => (a * d < c * b ? -1 : a * d > c * b ? 1 : 0);
  const sign = (q) => (q[0] > 0n ? 1 : q[0] < 0n ? -1 : 0);
  const same = (a, b) => cmp(a, b) === 0;
  const fsum = (list) => list.reduce((s, x) => plus(s, x), ZERO);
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
  const vec = (v) => `(${v.map(int).join(', ')})`;
  function decimals([p, q], d) {
    const a = babs(p) * 10n ** BigInt(d),
      k = (2n * a + q) / (2n * q),
      s = String(k).padStart(d + 1, '0');
    return { text: (p < 0n && k > 0n ? '−' : '') + s.slice(0, s.length - d) + (d ? '.' + s.slice(s.length - d) : ''), exact: a === k * q };
  }
  /* The relation before a printed number: = before digits that are the value itself, ≈ before digits that round it. */
  function rel(q, x, d = 4) {
    if (q && !(abs(fval(q) - x) <= 1e-9 * Math.max(1, abs(x)))) q = null;
    const { text, exact } = q ? decimals(q, d) : { text: fmt(x, d), exact: false };
    return exact ? `= ${text}` : `≈ ${text}`;
  }
  const approx = (x, d = 4) => rel(null, x, d);
  const deg = (x, d = 3) => `${fmt(x / DEG, d)}°`;

  /* ---------- organ 6 (base): the 8 × 8 world operator Ω(ψ, η) ---------- */
  /** The η stops: 0, 1/8, 1/4, 1/3, 2/5, 1/2, 4/7, 3/4, 1. */
  const ETAS = [F(0), F(1, 8), F(1, 4), F(1, 3), F(2, 5), F(1, 2), F(4, 7), F(3, 4), F(1)];
  const ETA_TEXT = ETAS.map(fstr);
  const ETA_MAX = ETAS.length - 1;
  const pinch = (m) => m.map((row, i) => row.map((x, j) => (i === j ? x : ZERO)));
  const hs = (A, B) => fsum(A.flatMap((row, i) => row.map((x, j) => times(x, B[i][j]))));
  /** Ω_ii = ψ_i²/N², Ω_ij = (1 − η)ψ_iψ_j/N²; P = Tr Ω² = diagonal + off-diagonal, S = 1 − P; Φ(Φ(Ω)) = Φ(Ω). */
  function operatorOf(v, eta) {
    const b = v.map(BigInt),
      N2 = b.reduce((s, x) => s + x * x, 0n),
      keep = minus(ONE, eta),
      n = v.length;
    const om = range(n).map((i) => range(n).map((j) => (i === j ? frac(b[i] * b[i], N2) : times(frac(b[i] * b[j], N2), keep))));
    let diag = ZERO,
      off = ZERO,
      trace = ZERO;
    om.forEach((row, i) =>
      row.forEach((x, j) => {
        if (i === j) {
          diag = plus(diag, sq(x));
          trace = plus(trace, x);
        } else off = plus(off, sq(x));
      })
    );
    const Pq = plus(diag, off),
      once = pinch(om),
      twice = pinch(once);
    return { om, diag, off, P: Pq, S: minus(ONE, Pq), trace, idem: twice.every((row, i) => row.every((x, j) => same(x, once[i][j]))) };
  }
  const UNIFORM = [1, 1, 1, 1, 1, 1, 1, 1],
    BELL_SEED = [1, 0, 0, 0, 0, 0, 1, 0];
  const LEDGER = ETAS.map((eta, e) => {
    const u = operatorOf(UNIFORM, eta),
      bell = operatorOf(BELL_SEED, eta),
      E = minus(ONE, eta),
      E2 = sq(E),
      twoS = times(TWO, bell.S);
    const closed = plus(F(1, 8), times(F(7, 8), sq(minus(ONE, eta))));
    // the 2 × 2 block of the Bell seed on its two slots, and the Hilbert–Schmidt Pythagoras of its pinching
    const rho = [
      [bell.om[0][0], bell.om[0][6]],
      [bell.om[6][0], bell.om[6][6]]
    ];
    const pr = pinch(rho),
      rest = rho.map((row, i) => row.map((x, j) => minus(x, pr[i][j])));
    const qubit = { rr: hs(rho, rho), pp: hs(pr, pr), oo: hs(rest, rest) };
    qubit.ok = same(qubit.rr, plus(qubit.pp, qubit.oo));
    return { e, eta, u, bell, E, E2, twoS, sum: plus(E2, twoS), closed, match: same(u.P, closed), qubit };
  });
  /** P(η) of the uniform state as a number, between stops. */
  const pU = (eta) => 1 / 8 + (7 / 8) * (1 - eta) ** 2;
  const etaAt = (t) => {
    const k = Math.min(Math.floor(t + 1e-9), ETA_MAX - 1),
      f = clamp(t - k, 0, 1);
    return lerp(fval(ETAS[k]), fval(ETAS[k + 1]), f);
  };

  /* ---------- organ 0: the F64 fold, d_F²(u, v) = ‖u − v‖²/((1 + ‖u‖²)(1 + ‖v‖²)) ---------- */
  const n2 = (u) => fsum(u.map(sq));
  const dF2 = (u, v) => quo(n2(u.map((x, i) => minus(x, v[i]))), times(plus(ONE, n2(u)), plus(ONE, n2(v))));
  /** The probe scales R = 2^(k − 4), k = 0 … 8. */
  const RS = range(9).map((k) => (k >= 4 ? F(2 ** (k - 4)) : F(1, 2 ** (4 - k))));
  const R_MAX = RS.length - 1;
  const EIGHTH = F(1, 8);
  const HALF = F(1, 2);
  const FOLD = RS.map((R, k) => {
    const h = times(R, HALF),
      radial = dF2([R], [h]),
      trans = dF2([R, ZERO], [R, h]);
    const mirror = dF2([quo(TWO, R)], [quo(ONE, R)]),
      cap = quo(ONE, plus(ONE, sq(R)));
    return { k, R, radial, trans, mirror, keepsMirror: same(radial, mirror), cap, inCap: cmp(cap, EIGHTH) < 0, radialBelow: cmp(radial, EIGHTH) < 0, transBelow: cmp(trans, EIGHTH) < 0 };
  });
  const FOLD_EX = { wide: dF2([F(16), ZERO], [F(16), F(8)]), out: dF2([F(8)], [F(4)]), inn: dF2([F(1, 8)], [F(1, 4)]) };
  FOLD_EX.wideBelow = cmp(FOLD_EX.wide, EIGHTH) < 0;
  FOLD_EX.equal = same(FOLD_EX.out, FOLD_EX.inn);
  /** The chart radius of a Cayley coordinate of norm r: the geodesic angle 2 atan r, over π/2. */
  const rhoOf = (r) => (4 / PI) * Math.atan(r);
  /** The throat cap: 1/(1 + r²) < 1/8 ⇔ r² > 7, at ρ_c = (4/π) atan √7. */
  const RHO_CAP = rhoOf(Math.sqrt(7));

  /* ---------- organ 1: Indra's net, the 24 Hurwitz units in doubled coordinates ---------- */
  const qmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const conj = (a) => [a[0], -a[1], -a[2], -a[3]];
  const qd = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  /** The product of two doubled units, in doubled coordinates: (a/2)(b/2) = ab/4 = (ab/2)/2. */
  const mul2 = (a, b) => qmul(a, b).map((x) => x / 2);
  const HUR = (() => {
    const out = [];
    for (let s = 0; s < 16; s++) out.push([s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1, s & 8 ? -1 : 1]);
    for (let i = 0; i < 4; i++)
      for (const g of [2, -2]) {
        const v = [0, 0, 0, 0];
        v[i] = g;
        out.push(v);
      }
    return out;
  })();
  const hkey = (d) => d.join(',');
  const HSET = new Map(HUR.map((d, i) => [hkey(d), i]));
  const I2 = [0, 2, 0, 0];
  /** The eight outer pearls (−1 ± i ± j ± k)/2, first octant first: the fovea of beat k on card 2 is OUTER[k − 1]. */
  const OCT = [
    [1, 1, 1],
    [-1, 1, 1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, -1],
    [1, -1, -1]
  ];
  const OUTER = OCT.map((s) => HSET.get(hkey([-1, ...s])));
  const kappaQ = (a, b) => frac(BigInt(qd(a, b)) ** 2n, BigInt(qd(a, a) * qd(b, b)));
  const NET = (() => {
    const norm4 = HUR.filter((d) => qd(d, d) === 4).length;
    const allEven = HUR.every((a) => HUR.every((p) => qmul(conj(a), p).every((x) => x % 2 === 0)));
    let closed = 0,
      perms = 0;
    for (const a of HUR) {
      const img = HUR.map((p) => HSET.get(hkey(mul2(conj(a), p))));
      closed += img.filter((x) => x != null).length;
      if (new Set(img).size === 24 && !img.includes(undefined)) perms++;
    }
    // κ(1, p) = (1 + ⟨1, p⟩)/2 = (2 + d₀)/4 for the doubled unit p: five shells
    const shells = new Map();
    for (const d of HUR) {
      const k = fstr(F(2 + d[0], 4));
      shells.set(k, (shells.get(k) || 0) + 1);
    }
    // recentring keeps κ: κ(conj(a)·p, conj(a)·q) = κ(p, q) for all 24 × 24 × 24
    let kept = 0;
    for (const a of HUR)
      for (const p of HUR)
        for (const q of HUR) {
          const x = mul2(conj(a), p),
            y = mul2(conj(a), q);
          if (same(kappaQ(x, y), kappaQ(p, q))) kept++;
        }
    // rayKernel(x, y) = ⟨x, y⟩² + ⟨x, y i⟩² against (1 + ⟨hopf x, hopf y⟩)/2, hopf(x) = x i conj(x)
    const hopf = (d) => mul2(mul2(d, I2), conj(d));
    let ray = 0;
    for (const x of HUR)
      for (const y of HUR) {
        const lhs = plus(sq(F(qd(x, y), 4)), sq(F(qd(x, mul2(y, I2)), 4)));
        const rhs = quo(plus(ONE, F(qd(hopf(x), hopf(y)), 4)), TWO);
        if (same(lhs, rhs)) ray++;
      }
    return { count: HUR.length, norm4, allEven, closed, perms, shells: [...shells.entries()].sort((a, b) => cmp(F(...b[0].split('/').map(Number)), F(...a[0].split('/').map(Number)))), kept, triples: 24 ** 3, ray, pairs: 24 * 24 };
  })();
  /** The worked integer example of a recentring: a = (1, 3, −2, 1), p = (1, 0, 4, 2). */
  const RECENTER = (() => {
    const a = [1, 3, -2, 1],
      p = [1, 0, 4, 2];
    const self = qmul(conj(a), a),
      relv = qmul(conj(a), p);
    return { a, p, self, rel: relv, na: qd(a, a), np: qd(p, p), nrel: qd(relv, relv) };
  })();
  /* floating unit quaternions for the picture */
  const half = (d) => d.map((x) => x / 2);
  const qmulF = qmul;
  function slerpQ(a, b, f) {
    const c = clamp(qd(a, b), -1, 1),
      om = Math.acos(c);
    if (om < 1e-6) return a.slice();
    const s0 = sn((1 - f) * om) / sn(om),
      s1 = sn(f * om) / sn(om);
    const q = a.map((x, i) => s0 * x + s1 * b[i]);
    const n = Math.sqrt(qd(q, q));
    return q.map((x) => x / n);
  }
  /** The equidistant chart of S³: the unit quaternion q at angle θ from 1 sits at ρ = 2θ/π along its vector part
      (null at −1, the throat, which is the whole sphere ρ = 2). */
  function chart(q) {
    const w = clamp(q[0], -1, 1),
      v = [q[1], q[2], q[3]],
      nv = norm(v);
    if (nv < 1e-9) return w > 0 ? [0, 0, 0] : null;
    return scale(v, ((2 / PI) * Math.acos(w)) / nv);
  }
  const FOVEA = [[1, 0, 0, 0], ...OUTER.map((i) => half(HUR[i]))];
  /** The left factor that recentres the net on the fovea of beat t (card 2), slerped between beats. */
  function recenterAt(t) {
    const { k, f } = split2(clamp(t, 0, 8));
    const a = conj(FOVEA[Math.min(k, 8)]),
      b = conj(FOVEA[Math.min(k + 1, 8)]);
    return f > 0 && k < 8 ? slerpQ(a, b, f) : a;
  }

  /* ---------- organ 2: the θ* heart, x_n = cos^[n](1) ---------- */
  const DOTTIE = (() => {
    let x = 1;
    for (let k = 0; k < 400; k++) x = cs(x);
    const it = [1];
    for (let n = 0; n < 14; n++) it.push(cs(it[n]));
    const bound = range(10).every((n) => abs(it[n + 2] - x) <= Math.sin(1) ** n * (1 - x) + 1e-15);
    return { x, it, bound, cos2: cs(x) ** 2 };
  })();
  const xAt = (t) => {
    const { k, f } = split2(clamp(t, 0, 8));
    return f > 0 ? lerp(DOTTIE.it[k], DOTTIE.it[k + 1], f) : DOTTIE.it[k];
  };
  /* ---------- organ 5: the Hopf throat, the lift of the double cover z ↦ z² ---------- */
  const PARITY = range(9).map((k) => {
    const whole = k % 4 === 0,
      m = k / 4;
    return { k, base: 90 * k, lift: 45 * k, whole, m: whole ? m : null, sign: whole ? (m % 2 ? -1 : 1) : null };
  });
  /* the shares of the sphere and the voucher: 7/8 − 1/2 = 3/8 and 1/2 − 3/8 = 1/8 */
  const SHARES = (() => {
    const window = F(1, 8),
      trunk = minus(ONE, window),
      waist = F(1, 2),
      voucher = minus(trunk, waist),
      net = minus(waist, voucher);
    return { window, trunk, waist, voucher, net, closes: same(net, window), floor: LEDGER[ETA_MAX].u.P };
  })();

  /* ---------- organ 4: the window E_{1/8}, L = 3 midpoint split of the octant in integer vectors ---------- */
  const splitTri = ([a, b, c]) => {
    const ab = add(a, b),
      bc = add(b, c),
      ca = add(c, a);
    return [
      [a, ab, ca],
      [ab, b, bc],
      [ca, bc, c],
      [ab, bc, ca]
    ];
  };
  const LEVELS = [[[[1, 0, 0], [0, 1, 0], [0, 0, 1]]]];
  for (let l = 1; l <= 3; l++) LEVELS.push(LEVELS[l - 1].flatMap(splitTri));
  const CELLS = LEVELS[3];
  const vkey = (v) => v.join(',');
  const VERTS = LEVELS.map((cells) => {
    const m = new Map();
    cells.forEach((t) => t.forEach((v) => m.set(vkey(v), v)));
    return [...m.values()];
  });
  const SIX = [2, 3, 5, 7, 11, 13];
  const n2i = (v) => v.reduce((s, x) => s + x * x, 0);
  const PRIMES = (() => {
    const levels = VERTS.map((vs) => {
      const norms = [...new Set(vs.map(n2i))].sort((a, b) => a - b);
      return { vertices: vs.length, norms, lit: SIX.filter((p) => norms.some((n) => n % p === 0)) };
    });
    const first = Object.fromEntries(SIX.map((p) => [p, levels.findIndex((l) => l.lit.includes(p))]));
    // the pillars: one level-3 vertex per prime whose norm is the least norm the prime divides
    const PICK = { 2: [1, 1, 0], 3: [1, 2, 1], 5: [0, 1, 2], 7: [2, 1, 3], 11: [3, 3, 2], 13: [3, 0, 2] };
    const keys = new Set(VERTS[3].map(vkey));
    const least = (p) => Math.min(...levels[3].norms.filter((n) => n % p === 0));
    const pillars = SIX.map((p) => ({ p, v: PICK[p], norm: n2i(PICK[p]), vertex: keys.has(vkey(PICK[p])), least: n2i(PICK[p]) === least(p) }));
    return { levels, first, pillars, gapFree: levels[3].lit.length === 6, cells: LEVELS.map((c) => c.length) };
  })();
  /* the u64 register: 64 = 56 + 8, and KleinAddr64 */
  const DIAG = 0x8040201008040201n,
    KADDR = 0x025bb7f000000000n;
  const popcount = (w) => {
    let c = 0;
    for (let i = 0n; i < 64n; i++) if ((w >> i) & 1n) c++;
    return c;
  };
  const REG = (() => {
    const diagBits = range(64).filter((i) => (DIAG >> BigInt(i)) & 1n);
    const spin = Number(KADDR >> 63n),
      octant = Number((KADDR >> 60n) & 7n);
    const gens = range(10).map((i) => Number((KADDR >> BigInt(54 - 6 * i)) & 63n));
    const live = gens.filter((g) => g > 0);
    return { diagBits, diag: popcount(DIAG), off: 64 - popcount(DIAG), spin, octant, gens, live, onDiag: live.every((g) => (DIAG >> BigInt(g)) & 1n), hex: '0x' + DIAG.toString(16).toUpperCase().padStart(16, '0'), khex: '0x' + KADDR.toString(16).toUpperCase().padStart(16, '0') };
  })();
  /* the Chair44 skeleton [0, 2]³ minus (1, 2]³: seven unit cubes and 24 unit boundary squares */
  const CHAIR = (() => {
    const cubes = [];
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) if (!(a && b && c)) cubes.push([a, b, c]);
    const has = new Set(cubes.map(vkey));
    let faces = 0;
    for (const q of cubes)
      for (const d of [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ])
        if (!has.has(vkey(add(q, d)))) faces++;
    return { cubes, count: cubes.length, faces };
  })();
  /* the quasicrystal matrix M = [[7, 6], [1, 1]]: M^n(1, 0) */
  const QM = [
    [7n, 6n],
    [1n, 1n]
  ];
  const QUASI = (() => {
    const chain = [[1n, 0n]];
    for (let n = 0; n < 3; n++) {
      const [x, y] = chain[n];
      chain.push([QM[0][0] * x + QM[0][1] * y, QM[1][0] * x + QM[1][1] * y]);
    }
    return { chain, tr: QM[0][0] + QM[1][1], det: QM[0][0] * QM[1][1] - QM[0][1] * QM[1][0], perron: 4 + Math.sqrt(15), totals: chain.map(([x, y]) => x + y) };
  })();

  /* ---------- organ 6: the meaning timeline s_k = a_k q₀ + b_k q* ---------- */
  const Q0 = [1, 0, 1],
    QS = [0, 1, 1];
  const AB = [
    [1, 0],
    [3, 1],
    [2, 1],
    [3, 2],
    [1, 1],
    [2, 3],
    [1, 2],
    [1, 3],
    [0, 1]
  ];
  const M0 = cross(Q0, QS);
  /** The timeline at breakage β = j/8: s_k(β) = (1 − β)s₀ + βs_k, in fractions (β = 1 is the live line, β = 0 the
      dead crystal where every s_k is s₀). */
  const LINES = range(9).map((j) => {
    const beta = F(j, 8);
    const S = AB.map(([a, b]) => {
      const s = [a * Q0[0] + b * QS[0], a * Q0[1] + b * QS[1], a * Q0[2] + b * QS[2]];
      return s.map((x, i) => plus(times(minus(ONE, beta), F(Q0[i])), times(beta, F(x))));
    });
    const fd = (u, v) => fsum(u.map((x, i) => times(x, v[i])));
    const fc = (u, v) => [minus(times(u[1], v[2]), times(u[2], v[1])), minus(times(u[2], v[0]), times(u[0], v[2])), minus(times(u[0], v[1]), times(u[1], v[0]))];
    const crossK = range(8).map((k) => fc(S[k], S[k + 1]));
    const coef = crossK.map((c) => (sign(F(M0[2])) ? quo(c[2], F(M0[2])) : ZERO));
    const kappa = S.map((s) => {
      const a = fd(s, S[8]),
        d = times(fd(s, s), fd(S[8], S[8]));
      return quo(sq(a), d);
    });
    const gate = kappa.map((k) => {
      const g = quo(minus(times(F(8), k), ONE), F(7));
      return sign(g) < 0 ? ZERO : g;
    });
    const fl = S.map((s) => s.map(fval));
    const steps = range(8).map((k) => Math.acos(clamp(dot(fl[k], fl[k + 1]) / (norm(fl[k]) * norm(fl[k + 1])), -1, 1)));
    return { j, beta, S, crossK, coef, kappa, gate, fl, steps, total: steps.reduce((a, b) => a + b, 0), allM0: crossK.every((c) => c.every((x, i) => same(x, F(M0[i])))), allZero: crossK.every((c) => c.every((x) => sign(x) === 0)) };
  });
  const LIVE = LINES[8];
  const S_INT = AB.map(([a, b]) => [a * Q0[0] + b * QS[0], a * Q0[1] + b * QS[1], a * Q0[2] + b * QS[2]]);
  /** conj(s_k)·s_{k+1} = (s_k·s_{k+1}, −s_k × s_{k+1}): the vector part is −M₀ at every step. */
  const FOVEAL = range(8).map((k) => qmul(conj([0, ...S_INT[k]]), [0, ...S_INT[k + 1]]));

  /* ---------- the instances of the evidence boxes ---------- */
  const B = (x) => BigInt(x);
  const bqd = (a, b) => a.reduce((s, x, i) => s + B(x) * B(b[i]), 0n);
  const kq4 = (a, b) => frac(bqd(a, b) ** 2n, bqd(a, a) * bqd(b, b));
  const TRIAD = (() => {
    const a = [1, 0, 0, 0],
      b = [1, 1, 0, 0],
      c = [1, 0, 1, 0];
    const barg = frac(bqd(a, b) * bqd(b, c) * bqd(c, a), bqd(a, a) * bqd(b, b) * bqd(c, c));
    return minus(minus(minus(plus(ONE, times(TWO, barg)), kq4(a, b)), kq4(b, c)), kq4(c, a));
  })();
  const s2mul = ([a, b], [c, d]) => [plus(times(a, c), times(TWO, times(b, d))), plus(times(a, d), times(b, c))];
  const BELL2 = s2mul([ZERO, TWO], [ZERO, TWO]);
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const ETA_J = [ZERO, ONE, ZERO];
  const JET = { kappa1: jinv([TWO, TWO, ONE]), cube: jmul(jmul(ETA_J, ETA_J), ETA_J) };
  const LPS = (() => {
    const gens = [];
    for (let i = 1; i < 4; i++)
      for (const g of [2, -2]) {
        const v = [1, 0, 0, 0];
        v[i] = g;
        gens.push(v);
      }
    return { count: gens.length, five: gens.filter((g) => qd(g, g) === 5).length, fifth: gens.filter((g) => same(F(g[0] * g[0], qd(g, g)), F(1, 5))).length };
  })();
  const GRAVITON = [3, 4, 5].map((D) => ({ D, n: Math.max(0, ((D - 2) * (D - 1)) / 2 - 1), binom: (D * (D - 1)) / 2 - D }));
  const LOOP = (() => {
    const f = S_INT.map(n2i),
      chain = [...range(9), 0];
    let s = 0;
    const diffs = [];
    for (let i = 0; i + 1 < chain.length; i++) {
      const d = f[chain[i + 1]] - f[chain[i]];
      diffs.push(d);
      s += d;
    }
    return { f, diffs, sum: s };
  })();
  /** d₂(d₁e) on V = {0, 1, 2, 3} (256 values). */
  const COCHAIN = (() => {
    const e = (x, y) => ((3 * x * x - 2 * y + x * y) % 7) - 3;
    const d1 = (g) => (x, y, z) => g(y, z) + g(x, y) - g(x, z);
    const d2 = (Fn) => (x, y, z, w) => Fn(y, z, w) + Fn(x, y, w) - (Fn(x, z, w) + Fn(x, y, z));
    const h = d2(d1(e));
    let zero = 0;
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) for (let w = 0; w < 4; w++) if (h(x, y, z, w) === 0) zero++;
    return { zero, total: 256 };
  })();
  /** The FRACTRAN adder [3/2] from 648 = 2³·3⁴: it halts at 3⁷ = 2187 and stays there. */
  const FRAC = (() => {
    const step = (n) => (n % 2n === 0n ? (n / 2n) * 3n : null);
    const runs = [648n];
    for (let i = 0; i < 8; i++) {
      const m = step(runs[i]);
      runs.push(m === null ? runs[i] : m);
    }
    const haltAt = runs.findIndex((n) => step(n) === null);
    return { runs, haltAt, stable: range(5).every((x) => runs[haltAt + x] === runs[haltAt]) };
  })();
  /** Jordan–Wigner on N = 3 modes (8 × 8): c c† + c† c = 1. */
  const JW = (() => {
    const N = 3,
      D = 8;
    const Z = [
        [1n, 0n],
        [0n, -1n]
      ],
      LOW = [
        [0n, 1n],
        [0n, 0n]
      ],
      I2m = [
        [1n, 0n],
        [0n, 1n]
      ];
    const word = (j) => range(N).map((i) => (i < j ? Z : i === j ? LOW : I2m));
    const bit = (s, i) => (s >> (N - 1 - i)) & 1;
    const tensor = (ws) => range(D).map((s) => range(D).map((t) => ws.reduce((p, w, i) => p * w[bit(s, i)][bit(t, i)], 1n)));
    const mm = (A, C) => A.map((row) => C[0].map((_, j) => row.reduce((s, x, k) => s + x * C[k][j], 0n)));
    const tp = (A) => A[0].map((_, j) => A.map((r) => r[j]));
    const madd = (A, C) => A.map((r, i) => r.map((x, j) => x + C[i][j]));
    const isId = (A) => A.every((r, i) => r.every((x, j) => x === (i === j ? 1n : 0n)));
    const ops = range(N).map((j) => tensor(word(j)));
    return { N, car: ops.filter((c) => isId(madd(mm(c, tp(c)), mm(tp(c), c)))).length };
  })();
  /** The five real d orbitals and their quadrupoles from the sphere moments of even monomials, in fractions. */
  const ORBITALS = (() => {
    const pmul = (p, q) => {
      const r = new Map();
      for (const [a, x] of p)
        for (const [b, y] of q) {
          const k = a.map((e, i) => e + b[i]).join(',');
          r.set(k, plus(r.get(k) || ZERO, times(x, y)));
        }
      return [...r.entries()].map(([k, v]) => [k.split(',').map(Number), v]);
    };
    const dfac = (n) => {
      let r = 1n;
      for (let m = n; m > 1; m -= 2) r *= BigInt(m);
      return r;
    };
    const mean = (p) => fsum(p.filter(([e]) => e.every((x) => x % 2 === 0)).map(([[a, b, c], x]) => times(x, frac(dfac(a - 1) * dfac(b - 1) * dfac(c - 1), dfac(a + b + c + 1)))));
    const m = (e, x) => [e, F(x)];
    const orbs = {
      'z²': [m([0, 0, 2], 2), m([2, 0, 0], -1), m([0, 2, 0], -1)],
      xz: [m([1, 0, 1], 1)],
      yz: [m([0, 1, 1], 1)],
      xy: [m([1, 1, 0], 1)],
      'x²−y²': [m([2, 0, 0], 1), m([0, 2, 0], -1)]
    };
    const quad = (ax) => [0, 1, 2].map((i) => m([0, 1, 2].map((j) => (j === i ? 2 : 0)), i === ax ? 2 : -1));
    const axes = [0, 1, 2].map((ax) => {
      const diag = Object.fromEntries(Object.entries(orbs).map(([k, o]) => [k, quo(mean(pmul(pmul(o, o), quad(ax))), mean(pmul(o, o)))]));
      const full = fsum(Object.values(diag)),
        deleted = times(TWO, fsum(Object.entries(diag).filter(([k]) => k !== 'x²−y²').map(([, v]) => v)));
      return { diag, full, closed: times(TWO, full), deleted };
    });
    return { axes, deletedSum: fsum(axes.map((a) => a.deleted)) };
  })();
  /** Quaternion FRACTRAN: ψ_XY = (1 + 2i)(1 + 2j), ψ_YX = (1 + 2j)(1 + 2i), the gate 1 − 2j and the denominator 5. */
  const QFRAC = (() => {
    const X = [1, 2, 0, 0],
      Y = [1, 0, 2, 0],
      gate = [1, 0, -2, 0];
    const xy = qmul(X, Y),
      yx = qmul(Y, X);
    const a = qmul(xy, gate),
      b = qmul(yx, gate);
    return { xy, yx, nxy: qd(xy, xy), nyx: qd(yx, yx), stepXY: a.every((x) => x % 5 === 0) && a.every((x, i) => x / 5 === X[i]), enabledYX: b.every((x) => x % 5 === 0), a, b };
  })();
  /** cayley_antipodal_closure at p = 1 … 8: κ(p, 0), spread(p, 0), cayleyX(p, 0), cayleyY(p, 0). */
  const CAYLEY = range(8).map((i) => {
    const p = BigInt(i + 1),
      d = p * p;
    return { p, k: frac(0n, d), s: frac(p * p, d), x: frac(-p * p, d), y: frac(0n, d) };
  });
  const CAYLEY_OK = CAYLEY.every((c) => same(c.k, ZERO) && same(c.s, ONE) && same(c.x, F(-1)) && same(c.y, ZERO));
  /** Isotropic Schwarzschild with M = 1: A(r) = r(1 + 1/(2r))², ι(r) = 1/(4r). */
  const ISO = (() => {
    const A = (r) => times(r, sq(plus(ONE, quo(ONE, times(TWO, r)))));
    const inv = (r) => quo(ONE, times(F(4), r));
    const rows = [F(1, 8), F(1, 4), F(1, 2), F(1), F(2)].map((r) => ({ r, A: A(r), mirror: same(A(inv(r)), A(r)), back: same(inv(inv(r)), r), floor: cmp(A(r), TWO) >= 0 }));
    return { rows, min: A(F(1, 2)) };
  })();
  /** The shortest-gate triangle: the window corners e₁, e₂, e₃ (S = 1, D = 1) and the timeline triangle (D = 0). */
  const HOLO = (() => {
    const e = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1]
    ];
    const S = 1 + dot(e[0], e[1]) + dot(e[1], e[2]) + dot(e[2], e[0]),
      D = dot(e[0], cross(e[1], e[2]));
    const lineD = dot(S_INT[0], cross(S_INT[4], S_INT[8]));
    return { S, D, sum: S * S + D * D, rhs: 2 * (1 + dot(e[0], e[1])) * (1 + dot(e[1], e[2])) * (1 + dot(e[2], e[0])), lineD, angle: 2 * Math.atan2(D, S) };
  })();

  /* ---------- state, scenes and cards ---------- */
  const FRESH = () => ({ tau: 8, eta: 3, beta: 8, r: 4 });
  const state = { scene: 'all', ...FRESH(), lens: 0, cam: 'panorama', sel: null };
  const PRESETS = {
    'all-in-one-seven-organ-monad': { scene: 'all', still: 8, set: { eta: 3, beta: 8, r: 4 } },
    'exterior-f64-folding-and-indra-net': { scene: 'fold', still: 8, set: { eta: 3, beta: 8, r: 8 } },
    'theta-heart-riemann-waist-hopf-throat': { scene: 'heart', still: 8, set: { eta: 8, beta: 8, r: 4 } },
    'trunk-7plus1-window-64cells-six-primes': { scene: 'trunk', still: 8, set: { eta: 3, beta: 8, r: 4 }, open: true },
    'meaning-timeline-quasicrystal-u64-base': { scene: 'line', still: 8, set: { eta: 3, beta: 8, r: 4 } }
  };
  const DEFAULT = 'all-in-one-seven-organ-monad',
    COVER = 'all-in-one-seven-organ-monad';
  const SCENE_CAM = { all: 'panorama', fold: 'panorama', heart: 'panorama', trunk: 'window', line: 'panorama' };
  const BETA_MAX = 8;
  function compute(s) {
    const { k: tk, f: tf } = split2(s.tau);
    const t = clamp(s.tau, 0, 8),
      tauExact = tf === 0;
    const e = clamp(Math.round(s.eta), 0, ETA_MAX),
      led = LEDGER[e];
    const bj = clamp(Math.round(s.beta), 0, BETA_MAX),
      betaExact = abs(s.beta - bj) < 1e-9,
      betaF = clamp(s.beta, 0, BETA_MAX) / BETA_MAX;
    const line = LINES[bj];
    const k = Math.min(tk, 8);
    const fold = FOLD[clamp(Math.round(s.r), 0, R_MAX)];
    return { t, k, tauExact, e, led, eta: fval(ETAS[e]), bj, betaExact, betaF, line, fold, x: xAt(t), parity: PARITY[k], g: line.gate[k], kappa: line.kappa[k] };
  }
  const calc = () => compute(state);

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const VIEWS = { panorama: [-1.29, 0.42], window: [-2.356, 0.615], base: [-1.29, 0.14] };
  const camFor = (name) => [...(VIEWS[name] || VIEWS.panorama), 1];
  const START = camFor('panorama');
  const opts = { canvas: $('cv'), yaw: START[0], pitch: START[1], radius: 0.3, wheel: !TRV.embed, onChange: () => paint() };
  const sc = kit.solid(stage, opts);
  if (STILL) stage.classList.add('still');
  const basis = (yaw, pitch) => {
    const cy = cs(yaw),
      sy = sn(yaw),
      cp = cs(pitch),
      sp = sn(pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  };
  let cam = basis(START[0], START[1]);
  /* a fixed frame from the default view: the Hopf rings and the base are laid out in it */
  const F0 = basis(START[0], START[1]);
  /** A tube; a translucent one takes a key of its own, because a key keeps the shader it was first drawn with. */
  const tube = (key, pts, color, r, alpha = 1, glow = 0.3) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, r, glow, occlude: false, pick: false, alpha });
  const solid = (key, mesh, s, alpha = 1) => alpha > 0.01 && mesh.faces.length > 0 && sc.poly(alpha < 0.99 ? key + '~' : key, mesh, { edges: false, pick: false, ...s, alpha, occlude: alpha >= 0.99 });
  const faint = (pts, color, alpha, width = 1, dash) => pts.length > 1 && sc.line(pts, { color, alpha, width, dash });
  /** Boxes from eight corners each (any orientation), each with its colour on all six faces. */
  function boxes(list) {
    const vertices = [],
      faces = [],
      colors = [];
    for (const { c, color } of list) {
      const o = vertices.length;
      vertices.push(...c);
      for (const f of [
        [3, 2, 1, 0],
        [4, 5, 6, 7],
        [0, 1, 5, 4],
        [1, 2, 6, 5],
        [2, 3, 7, 6],
        [3, 0, 4, 7]
      ]) {
        faces.push(f.map((i) => i + o));
        colors.push(color);
      }
    }
    return { vertices, faces, colors };
  }
  const putBoxes = (key, list, alpha = 1, edges = false) => {
    if (!list.length) return;
    const { vertices, faces, colors } = boxes(list);
    solid(key, { vertices, faces }, { colors, edges }, alpha);
  };

  /* -- the base frame: under the monad, tilted towards the default camera -- */
  const BASE_Z = -1.62,
    TILT = 0.2;
  const BX = F0.R,
    BY0 = [-F0.D[0], -F0.D[1], 0].map((x, i, a) => x / Math.hypot(a[0], a[1])),
    BY = add(scale(BY0, cs(TILT)), [0, 0, sn(TILT)]),
    BZ = add(scale(BY0, -sn(TILT)), [0, 0, cs(TILT)]);
  const BP = (x, y, z) => add([0, 0, BASE_Z], add(scale(BX, x), add(scale(BY, y), scale(BZ, z))));
  const corners = (x0, x1, y0, y1, z0, z1) => [BP(x0, y0, z0), BP(x1, y0, z0), BP(x1, y1, z0), BP(x0, y1, z0), BP(x0, y0, z1), BP(x1, y0, z1), BP(x1, y1, z1), BP(x0, y1, z1)];
  const CELL = 0.165,
    TILE = 0.066,
    HD = 0.045,
    CHAIR_X = 1.28,
    CS = 0.2,
    GATE_X = -0.98,
    GATE_H = 0.62;
  const cellXY = (i, j) => [(j - 3.5) * CELL, (3.5 - i) * CELL];
  const tileH = (i, j, eta) => {
    if (i === j) return REG.live.includes(8 * i + j) ? HD * 1.7 : HD;
    return 0.006 + (HD - 0.006) * (1 - eta);
  };
  function drawBase(m, w) {
    putBoxes('plate', [{ c: corners(-0.7, 0.7, -0.7, 0.7, -0.035, 0), color: P.faint }]);
    const bars = [],
      lost = [];
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const [x, y] = cellXY(i, j),
          h = tileH(i, j, m.eta);
        bars.push({ c: corners(x - TILE, x + TILE, y - TILE, y + TILE, 0, h), color: i === j ? P.violet : P.cyan });
        if (i !== j && HD - h > 0.004) lost.push({ c: corners(x - TILE * 0.96, x + TILE * 0.96, y - TILE * 0.96, y + TILE * 0.96, h, HD), color: P.magenta });
      }
    putBoxes('bits', bars);
    putBoxes('lost', lost, 0.22 * w);
    // the Chair44 skeleton: seven unit cubes; the eighth (the window cube) seats at β = 0 and lifts out at β = 1
    const cube = ([a, b, c], lift = 0) => corners(CHAIR_X - CS + a * CS, CHAIR_X + a * CS, -CS + b * CS, b * CS, c * CS + lift, (c + 1) * CS + lift);
    putBoxes('chair', CHAIR.cubes.map((q) => ({ c: cube(q), color: P.violet })), 1, P.ink);
    const lift = 0.22 * m.betaF;
    if (m.betaF < 0.02) putBoxes('chair8', [{ c: cube([1, 1, 1]), color: P.violet }], 1, P.ink);
    else putBoxes('chair8', [{ c: cube([1, 1, 1], lift), color: P.cyan }], 0.62, P.cyan);
    // the halting gate: a frame of height 1 and a bar ĝ(κ_τ)
    const g = gateNow(m);
    const gx = GATE_X;
    faint([BP(gx - 0.06, 0, 0), BP(gx - 0.06, 0, GATE_H), BP(gx + 0.06, 0, GATE_H), BP(gx + 0.06, 0, 0), BP(gx - 0.06, 0, 0)], P.ink, 0.6, 1.1);
    faint([BP(gx - 0.09, 0, GATE_H / 8), BP(gx + 0.09, 0, GATE_H / 8)], P.ink, 0.45, 1);
    if (g > 0.004) putBoxes('gate', [{ c: corners(gx - 0.04, gx + 0.04, -0.04, 0.04, 0, g * GATE_H), color: P.cyan }]);
    return g;
  }
  const gateNow = (m) => {
    if (m.tauExact) return fval(m.line.gate[m.k]);
    const { k, f } = split2(m.t);
    return lerp(fval(m.line.gate[k]), fval(m.line.gate[Math.min(k + 1, 8)]), f);
  };
  const gateTop = (m) => BP(GATE_X, 0, gateNow(m) * GATE_H + 0.05);

  /* -- organ 0: the F64 shell (far bowl shaded by octant, near glass) and the probe -- */
  const octShade = (p) => 0.27 + 0.07 * Math.tanh(9 * p[0] * p[1] * p[2]);
  const foldRim = (p) => {
    if (p[0] > 0 && p[1] > 0 && p[2] > 0) {
      const q = p.slice(),
        k = q.indexOf(Math.min(...q));
      q[k] = 0;
      return unit(q);
    }
    return p;
  };
  function drawShell() {
    const D = sc.facing(),
      e1 = unit(abs(D[2]) < 0.9 ? cross(D, [0, 0, 1]) : cross(D, [1, 0, 0])),
      e2 = cross(D, e1);
    const at = (u, v) => add(scale(D, -cs(u)), add(scale(e1, sn(u) * cs(v)), scale(e2, sn(u) * sn(v))));
    sc.surface('bowl', (u, v) => foldRim(at(u, v)), { u: [0, PI / 2], v: [0, TAU], nu: 26, nv: 84, colors: [P.stage, P.violet], value: (u, v) => octShade(at(u, v)), range: [0, 1], id: 'shell' });
    sc.glass('glass', [0, 0, 0], 1, { color: P.violet, alpha: 0.035, rim: 0.24 });
    // the octant planes x = 0 and y = 0 on the far wall: the 8/8 crystal
    const back = (p) => dot(p, D) < -0.02;
    for (const plane of [0, 1]) {
      let run = [];
      const flush = () => {
        if (run.length > 1) faint(run, P.ink, 0.2, 1);
        run = [];
      };
      for (const u of sample(120, (t) => TAU * t)) {
        const p = plane === 0 ? [0, cs(u), sn(u)] : [cs(u), 0, sn(u)];
        if (back(p)) run.push(scale(p, 0.996));
        else flush();
      }
      flush();
    }
    return D;
  }
  const PROBE_DIR = unit(add(scale(F0.R, -1), [0, 0, 0.22])),
    PROBE_SIDE = unit(cross(PROBE_DIR, [0, 0, 1]));
  /** The chart point of the Cayley coordinate u = a·PROBE_DIR + b·PROBE_SIDE. */
  const probePt = (a, b = 0) => {
    const u = add(scale(PROBE_DIR, a), scale(PROBE_SIDE, b)),
      r = norm(u);
    return r < 1e-12 ? [0, 0, 0] : scale(unit(u), rhoOf(r));
  };
  function drawProbe(m, w) {
    const R = fval(m.fold.R);
    const p1 = probePt(R),
      p2 = probePt(R / 2),
      p3 = probePt(R, R / 2);
    // the ray from the heart through the waist to the throat, dashed outside the waist
    faint([scale(PROBE_DIR, 0.2), scale(PROBE_DIR, 1)], P.ink, 0.28 * w, 1);
    faint([scale(PROBE_DIR, 1), scale(PROBE_DIR, 1.98)], P.ink, 0.5 * w, 1, [5, 5]);
    // the 1/8 throat cap: an arc of the sphere ρ = ρ_c round the ray
    const capPts = sample(40, (t) => {
      const a = (t - 0.5) * 0.9;
      return scale(add(scale(PROBE_DIR, cs(a)), scale(unit(cross(PROBE_SIDE, PROBE_DIR)), sn(a))), RHO_CAP);
    });
    faint(capPts, P.magenta, 0.75 * w, 1.6, [4, 3]);
    tube('chord', [p1, p2], P.magenta, 0.012, 1, 0.45);
    faint([p1, p3], P.magenta, 0.85 * w, 1.4, [3, 3]);
    sc.bead(p1, { color: P.magenta, r: 4.5, key: 'probe1' });
    sc.bead(p2, { color: P.magenta, r: 3.5, key: 'probe2' });
    sc.bead(p3, { color: P.magenta, r: 3.5, key: 'probe3' });
    return { p1, p2, p3 };
  }

  /* -- organ 1: Indra's net -- */
  const ICO = (() => {
    const t = (1 + Math.sqrt(5)) / 2;
    const v = [
      [-1, t, 0],
      [1, t, 0],
      [-1, -t, 0],
      [1, -t, 0],
      [0, -1, t],
      [0, 1, t],
      [0, -1, -t],
      [0, 1, -t],
      [t, 0, -1],
      [t, 0, 1],
      [-t, 0, -1],
      [-t, 0, 1]
    ].map(unit);
    const f = [
      [0, 11, 5],
      [0, 5, 1],
      [0, 1, 7],
      [0, 7, 10],
      [0, 10, 11],
      [1, 5, 9],
      [5, 11, 4],
      [11, 10, 2],
      [10, 7, 6],
      [7, 1, 8],
      [3, 9, 4],
      [3, 4, 2],
      [3, 2, 6],
      [3, 6, 8],
      [3, 8, 9],
      [4, 9, 5],
      [2, 4, 11],
      [6, 2, 10],
      [8, 6, 7],
      [9, 8, 1]
    ];
    return { v, f };
  })();
  /** The pearls of the net in the chart: canonical, or recentred by the left factor c (card 2). */
  function pearls(c) {
    return HUR.map((d, i) => {
      const q = c ? qmulF(c, half(d)) : half(d);
      return { i, d, q, at: chart(q) };
    });
  }
  const CUBE = OCT.map((s) => scale(unit(s), 4 / 3));
  function drawNet(m, w, list) {
    const vertices = [],
      faces = [];
    for (const p of list) {
      if (!p.at || norm(p.at) < 0.2) continue;
      const o = vertices.length;
      for (const v of ICO.v) vertices.push(add(p.at, scale(v, 0.034)));
      for (const f of ICO.f) faces.push(f.map((x) => x + o));
    }
    solid('pearls', { vertices, faces }, { color: P.ink, edges: false });
    // dashed rays to the pearls outside the waist; the [1:1:1] one is the violet voucher beam
    for (const p of list) {
      if (!p.at) continue;
      const r = norm(p.at);
      if (r <= 1.05) continue;
      const d = scale(p.at, 1 / r);
      faint([scale(d, 0.22), scale(d, 1)], P.ink, 0.16 * w, 1);
      faint([scale(d, 1), scale(d, r - 0.04)], P.ink, 0.55 * w, 1, [4, 4]);
    }
    // the wire cube on the eight outer pearls and the 90° light-cone diamond
    const C = CUBE;
    for (const path of [
      [0, 1, 2, 3, 0, 4, 5, 6, 7, 4],
      [1, 5],
      [2, 6],
      [3, 7]
    ])
      faint(
        path.map((i) => C[i]),
        P.ink,
        0.16 * w,
        1
      );
    const dg = unit([F0.R[0], F0.R[1], 0]),
      h = 4 / 3;
    faint([[0, 0, h], scale(dg, h), [0, 0, -h], scale(dg, -h), [0, 0, h]], P.ink, 0.17 * w, 1, [2, 4]);
  }
  const VOUCHER = unit([1, 1, 1]);
  function drawVoucher(m) {
    tube('voucher', [scale(VOUCHER, 0.17), scale(VOUCHER, 1.3)], P.violet, 0.011, 1, 0.5);
  }

  /* -- organ 2 and 5: the heart, its needles, and the linked Hopf rings -- */
  const RH = 0.15,
    RR = 0.33,
    RC = 0.12;
  const H1 = F0.R,
    HA = unit(add(F0.U, F0.D)),
    HB = unit(sub(F0.U, F0.D));
  const ringA = (t) => add(scale(H1, -RC + RR * cs(t)), scale(HA, RR * sn(t)));
  const ringB = (t) => add(scale(H1, RC + RR * cs(t)), scale(HB, RR * sn(t)));
  /* the base bead starts at t = π/2 on ring A, the lift bead at t = π on ring B (where B passes through A's disc) */
  const baseAt = (t) => ringA(PI / 2 - (PI / 2) * t);
  const liftAt = (t) => ringB(PI - (PI / 4) * t);
  const needle = (th) => add(scale([0, 0, 1], cs(th)), scale([F0.R[0], F0.R[1], 0], sn(th) / Math.hypot(F0.R[0], F0.R[1])));
  function drawHeart(m, w) {
    sc.surface('heart', (u, v) => [RH * sn(u) * cs(v), RH * sn(u) * sn(v), RH * cs(u)], { u: [0, PI], v: [0, TAU], nu: 22, nv: 40, color: P.amber, id: 'heart' });
    // the violet needle at θ* and the amber needle at the current iterate x_τ
    const th = DOTTIE.x;
    tube('thetaStar', [scale(needle(th), RH + 0.005), scale(needle(th), RH + 0.24)], P.violet, 0.009, 1, 0.5);
    tube('xNow', [scale(needle(m.x), RH + 0.005), scale(needle(m.x), RH + 0.2)], P.amber, 0.008, 1, 0.6);
    faint(sample(24, (t) => scale(needle(t * th), RH + 0.3)), P.violet, 0.5 * w, 1);
    faint([[0, 0, RH], [0, 0, RH + 0.34]], P.ink, 0.35 * w, 1, [2, 3]);
    // the linked rings: violet base ring (turns 90° per beat), magenta lift ring (45° per beat)
    tube('ringA', sample(96, (t) => ringA(TAU * t)), P.violet, 0.021, 1, 0.4);
    tube('ringB', sample(96, (t) => ringB(TAU * t)), P.magenta, 0.021, 1, 0.4);
    // the start of the lift (+1) and its antipode (−1) on ring B
    sc.ring(ringB(PI), { color: P.ink, r: 5, normal: HB, key: 'liftPlus' });
    sc.ring(ringB(0), { color: P.ink, r: 5, normal: HB, key: 'liftMinus' });
    sc.bead(baseAt(m.t), { color: P.amber, r: 5, key: 'baseNow' });
    sc.bead(liftAt(m.t), { color: P.amber, r: 5, key: 'liftNow' });
    // the three axes through the heart, out to the six waist pearls ±i, ±j, ±k
    for (const a of [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1]
    ])
      for (const s of [1, -1]) faint([scale(a, s * (RH + 0.03)), scale(a, s * 0.97)], P.violet, 0.3 * w, 1.1);
  }

  /** The ledger of the uniform world operator as a column on the axis under the heart: violet P, magenta S = 1 − P. */
  const COL = { z0: -0.93, z1: -0.3, w: 0.028 };
  const colZ = (x) => lerp(COL.z0, COL.z1, x);
  function drawColumn(m) {
    const Pn = fval(m.led.u.P),
      box = (za, zb, color) => ({ c: [[-COL.w, -COL.w, za], [COL.w, -COL.w, za], [COL.w, COL.w, za], [-COL.w, COL.w, za], [-COL.w, -COL.w, zb], [COL.w, -COL.w, zb], [COL.w, COL.w, zb], [-COL.w, COL.w, zb]], color });
    const list = [box(colZ(0), colZ(Pn), P.violet)];
    if (1 - Pn > 1e-3) list.push(box(colZ(Pn), colZ(1), P.magenta));
    putBoxes('column', list, 1, P.ink);
  }

  /* -- organ 3: the waist, the Taiji S curve and its two halves -- */
  const sCurve = (u) => {
    // from (−1, 0) to (1, 0): the half circle of radius 1/2 round (−1/2, 0) above, then round (1/2, 0) below
    if (u < 0.5) {
      const a = PI - PI * (u / 0.5);
      return [-0.5 + 0.5 * cs(a), 0.5 * sn(a), 0];
    }
    const a = PI + PI * ((u - 0.5) / 0.5);
    return [0.5 + 0.5 * cs(a), 0.5 * sn(a), 0];
  };
  function drawWaist(m, w) {
    tube('waist', sample(160, (t) => [cs(TAU * t), sn(TAU * t), 0]), P.cyan, 0.013, 1, 0.5);
    tube('taiji', sample(80, sCurve), P.cyan, 0.006, 0.85 * w, 0.4);
    sc.surface('yang~', (u, v) => lerp3(sCurve(u), [cs(PI * (1 - u)), sn(PI * (1 - u)), 0], v), { u: [0, 1], v: [0, 1], nu: 40, nv: 6, color: P.cyan, alpha: 0.08, pick: false, occlude: false });
    sc.surface('yin~', (u, v) => lerp3(sCurve(u), [cs(PI * (1 + u)), sn(PI * (1 + u)), 0], v), { u: [0, 1], v: [0, 1], nu: 40, nv: 6, color: P.magenta, alpha: 0.07, pick: false, occlude: false });
  }

  /* -- organ 4: the window, its prime pillars, and the 56 coherence bridges of the trunk -- */
  const sph = (v) => unit(v);
  function drawWindow(m, w) {
    const b = m.betaF,
      bulge = 0.035 * b,
      shrink = 1 - 0.13 * b;
    const vertices = [],
      faces = [];
    for (const [A, Bv, C] of CELLS) {
      const a = sph(A),
        bb = sph(Bv),
        c = sph(C),
        g = unit(add(add(a, bb), c));
      const pull = (p) => scale(unit(lerp3(g, p, shrink)), 1.002);
      const o = vertices.length;
      vertices.push(pull(a), pull(bb), pull(c), scale(g, 1.002 + bulge));
      faces.push([o, o + 1, o + 3], [o + 1, o + 2, o + 3], [o + 2, o, o + 3]);
    }
    solid('cells', { vertices, faces }, { color: b > 0 ? P.cyan : P.lineHot, edges: false, id: 'window', pick: true });
    // the rim of the window
    for (const [a, c] of [
      [
        [1, 0, 0],
        [0, 1, 0]
      ],
      [
        [0, 1, 0],
        [0, 0, 1]
      ],
      [
        [0, 0, 1],
        [1, 0, 0]
      ]
    ])
      faint(sample(30, (t) => scale(unit(lerp3(a, c, t)), 1.004)), b > 0 ? P.cyan : P.ink, 0.6, 1.2);
    // six hexagonal prime pillars, standing radially on the vertices whose norms first light their primes
    const pv = [],
      pf = [];
    const hgt = 0.03 + 0.13 * b;
    for (const pl of PRIMES.pillars) {
      const n = unit(pl.v),
        e1 = unit(cross(n, abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])),
        e2 = cross(n, e1);
      const o = pv.length,
        rw = 0.03;
      for (const r of [1.0, 1.0 + hgt]) for (let k = 0; k < 6; k++) pv.push(add(scale(n, r), add(scale(e1, rw * cs((k * PI) / 3)), scale(e2, rw * sn((k * PI) / 3)))));
      for (let k = 0; k < 6; k++) pf.push([o + k, o + ((k + 1) % 6), o + 6 + ((k + 1) % 6), o + 6 + k]);
      pf.push(range(6).map((k) => o + 6 + k), range(6).map((k) => o + 5 - k));
    }
    solid('pillars', { vertices: pv, faces: pf }, { color: P.violet, edges: false });
    return hgt;
  }
  const OCT_C = OCT.map(unit);
  const BRIDGES = (() => {
    const out = [];
    for (let i = 0; i < 8; i++)
      for (let j = i + 1; j < 8; j++) {
        const a = OCT_C[i],
          c = OCT_C[j];
        const anti = dot(a, c) < -0.99;
        const axis = anti ? unit(cross(a, abs(a[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])) : unit(cross(a, c));
        const ang = anti ? PI : Math.acos(clamp(dot(a, c), -1, 1));
        for (const side of [1, -1]) {
          // two strands per pair (Ω_ij and Ω_ji), the great-circle arc turned by ±1.6° about the chord
          const tw = unit(add(a, c).every((x) => abs(x) < 1e-9) ? axis : add(a, c));
          const pts = sample(14, (t) => {
            const p = add(scale(a, cs(ang * t)), scale(cross(axis, a), sn(ang * t)));
            const turn = side * 1.6 * DEG * sn(PI * t);
            return scale(add(scale(p, cs(turn)), scale(cross(tw, p), sn(turn))), 0.984);
          });
          out.push({ i, j, side, pts, window: i === 0 || j === 0 });
        }
      }
    return out;
  })();
  function drawBridges(m, D, w) {
    const a = 0.42 * (1 - m.eta) * w;
    if (a < 0.02) return;
    for (const br of BRIDGES) {
      let run = [];
      const flush = () => {
        if (run.length > 1) faint(run, P.cyan, a, 1);
        run = [];
      };
      for (const p of br.pts) {
        if (dot(p, D) < 0.1) run.push(p);
        else flush();
      }
      flush();
    }
  }

  /* -- organ 6: the timeline on the window -- */
  const lineOn = (m, k) => scale(unit(m.line.fl[k]), 1.05);
  function linePts(m) {
    const out = [];
    for (let k = 0; k < 8; k++) {
      const a = unit(m.line.fl[k]),
        b = unit(m.line.fl[k + 1]);
      const om = Math.acos(clamp(dot(a, b), -1, 1));
      for (const t of sample(6, (x) => x).slice(k ? 1 : 0)) {
        const p = om < 1e-9 ? a : add(scale(a, sn((1 - t) * om) / sn(om)), scale(b, sn(t * om) / sn(om)));
        out.push(scale(p, 1.05));
      }
    }
    return out;
  }
  const beadAt = (m, t) => {
    const { k, f } = split2(clamp(t, 0, 8));
    if (k >= 8 || f === 0) return lineOn(m, Math.min(k, 8));
    const a = unit(m.line.fl[k]),
      b = unit(m.line.fl[k + 1]),
      om = Math.acos(clamp(dot(a, b), -1, 1));
    const p = om < 1e-9 ? a : add(scale(a, sn((1 - f) * om) / sn(om)), scale(b, sn(f * om) / sn(om)));
    return scale(p, 1.05);
  };
  function drawLine(m, w) {
    const pts = linePts(m);
    tube('line', pts, P.cyan, 0.009, 1, 0.55);
    for (let k = 0; k <= 8; k++) sc.bead(lineOn(m, k), { color: P.ink, r: k === 0 || k === 8 ? 4 : 3, key: `s${k}` });
    // M₀ = s_k × s_{k+1}: a magenta arrow from the heart, along (−1, −1, 1); at β = 0 it has length 0
    const mlen = m.betaExact ? fval(m.line.coef[Math.min(m.k, 7)]) : m.betaF ** 2;
    if (mlen > 0.01) sc.arrow(scale(unit(M0), RH + 0.05), scale(unit(M0), RH + 0.05 + 0.42 * Math.min(1, mlen)), { color: P.magenta, width: 2.4, headSize: 11 });
  }

  /* ---------- the frame: fit what the scene draws between the title and the legend ---------- */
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
  const SPHERE_PTS = [...[-1, 1].flatMap((s) => [
    [s, 0, 0],
    [0, s, 0],
    [0, 0, s]
  ]), ...OCT.map((s) => scale(unit(s), 1))];
  const basePts = () => [BP(-0.72, -0.72, 0), BP(0.72, 0.72, 0), BP(-0.72, 0.72, HD * 1.8), BP(0.72, -0.72, 0), BP(GATE_X - 0.1, 0, GATE_H + 0.1), BP(CHAIR_X + 0.1, 0.1, 2 * CS + 0.25), BP(CHAIR_X - CS - 0.05, -CS - 0.05, 0)];
  function extentPts(m) {
    const s = state.scene,
      pts = [];
    if (state.cam === 'base') return basePts();
    const R = fval(m.fold.R);
    if (s === 'heart') return [...SPHERE_PTS.map((p) => scale(p, 1.06)), [0, 0, 1.12]];
    if (s === 'trunk') return [...SPHERE_PTS.map((p) => scale(p, 1.08)), scale(VOUCHER, 1.34), ...OCT.map((o) => scale(unit(o), 1.2)), BP(CHAIR_X + 0.05, -CS - 0.05, 0), BP(CHAIR_X - CS - 0.05, 0.05, 2 * CS + 0.3)];
    pts.push(...SPHERE_PTS.map((p) => scale(p, 1.05)), ...CUBE, [0, 0, 4 / 3], [0, 0, -4 / 3]);
    pts.push(...basePts());
    if (s === 'fold' || s === 'all') pts.push(probePt(R), probePt(R, R / 2), scale(PROBE_DIR, s === 'fold' ? 2 : 1.2));
    return pts;
  }
  const title = { key: '', top: 0 };
  let dragging = null;
  function fit(m) {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H || dragging != null) return;
    const box = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).display !== 'none';
    const tl = $('hudTl'),
      bl = $('legend'),
      tr = $('hudTr');
    const key = [state.scene, state.cam, state.lens, document.documentElement.dataset.lang, W, H, STILL].join();
    if (key !== title.key || STILL) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    if (shown(tr) && !stage.classList.contains('hud-stack')) title.top = Math.max(title.top, Math.min(tr.getBoundingClientRect().bottom - box.top + 6, 60));
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, box.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    const [x0, x1, y0, y1] = grow(around(extentPts(m)), 0.06);
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- words: names, title, legend, notes and labels ---------- */
  const ORGANS = [
    { zh: 'F<sub>64</sub> 外壳', en: 'F<sub>64</sub> shell' },
    { zh: '因陀罗网', en: "Indra's net" },
    { zh: 'θ* 心脏', en: 'θ* heart' },
    { zh: '1/2 腰环', en: '1/2 waist' },
    { zh: '7 + 1 躯干与窗口', en: '7 + 1 trunk and window' },
    { zh: '霍普夫喉道', en: 'Hopf throat' },
    { zh: '时间线与 u64 底座', en: 'timeline and u64 base' }
  ];
  const organName = (o) => L(ORGANS[o].zh, ORGANS[o].en);
  const SCENE_NAME = {
    all: [
      ['全景 · P + S 与 M₀', 'Panorama · P + S and M₀'],
      ['七器官同体 <span class="nm">ℑ</span><sub>64</sub>', 'Seven organs, one <span class="nm">ℑ</span><sub>64</sub>']
    ],
    fold: [
      ['折叠 · d<sub>F</sub>² 与 24 → 24', 'Fold · d<sub>F</sub>² and 24 → 24'],
      ['外延折叠与因陀罗网', "Exterior fold and Indra's net"]
    ],
    heart: [
      ['cos<sup>[τ]</sup>(1) → θ* · 提升 ±1', 'cos<sup>[τ]</sup>(1) → θ* · lift ±1'],
      ['θ* 心脏 · 腰环 · 喉道', 'θ* heart · waist · throat']
    ],
    trunk: [
      ['64 = 56 + 8 · 六素数', '64 = 56 + 8 · six primes'],
      ['7 + 1 躯干与 1/8 窗口', '7 + 1 trunk and 1/8 window']
    ],
    line: [
      ['s<sub>k</sub> × s<sub>k+1</sub> = M₀ · ĝ', 's<sub>k</sub> × s<sub>k+1</sub> = M₀ · ĝ'],
      ['意义时间线 · 准晶 · u64', 'Meaning timeline · quasicrystal · u64']
    ]
  };
  const sText = (m, k) => (m.betaExact ? `(${m.line.S[k].map(fstr).join(', ')})` : `(${m.line.fl[k].map((x) => kit.fix(x, 2)).join(', ')})`);
  const tauText = (m) => (m.tauExact ? `τ = ${m.k}` : `τ ${approx(m.t, 2)}`);
  function bigline(m) {
    const s = state.scene,
      led = m.led,
      fo = m.fold;
    const key = {
      all: () => `η = ${ETA_TEXT[m.e]} · ${fstr(led.u.P)} + ${fstr(led.u.S)} = 1`,
      fold: () => `R = ${fstr(fo.R)} · d<sub>F</sub>² = ${fstr(fo.radial)}`,
      heart: () => (m.tauExact ? `x<sub>${m.k}</sub> ≈ ${deg(m.x, 2)} · ${PARITY[m.k].whole ? (PARITY[m.k].sign > 0 ? '+1' : '−1') : `${PARITY[m.k].base}°`}` : `x<sub>τ</sub> ${approx(m.x / DEG, 2)}°`),
      trunk: () => (m.betaExact ? `β = ${fstr(F(m.bj, 8))} · ${m.bj ? `${PRIMES.levels[3].lit.length}/6` : 'M = 0'}` : `β ${approx(m.betaF, 2)}`),
      line: () => (m.betaExact ? `${tauText(m)} · ${m.line.allM0 ? 'M₀ = (−1, −1, 1)' : m.line.allZero ? 'M = 0' : `M = ${fstr(m.line.coef[Math.min(m.k, 7)])}·M₀`}` : tauText(m))
    };
    return `${L(...SCENE_NAME[s][state.lens])} · <span class="nb">${key[s]()}</span>`;
  }
  function subline(m) {
    const lens = state.lens,
      led = m.led,
      fo = m.fold;
    switch (state.scene) {
      case 'all':
        return lens
          ? L(`琥珀太阳是当前的自指态，青色腰环 κ = 1/2，右上的 1/8 窗口开着；时间线每一步都扫出同一个品红的 M₀。`, `The amber sun is the current self-referential state, the cyan waist has κ = 1/2, the 1/8 window at the upper right is open; every step of the timeline sweeps the same magenta M₀.`)
          : L(`P = ${fstr(led.u.diag)} + ${fstr(led.u.off)}，贝尔种子 E² + 2S = ${fstr(led.E2)} + ${fstr(led.twoS)} = ${fstr(led.sum)}；s<sub>k</sub> × s<sub>k+1</sub> = (−1, −1, 1)。`, `P = ${fstr(led.u.diag)} + ${fstr(led.u.off)}, Bell seed E² + 2S = ${fstr(led.E2)} + ${fstr(led.twoS)} = ${fstr(led.sum)}; s<sub>k</sub> × s<sub>k+1</sub> = (−1, −1, 1).`);
      case 'fold': {
        const ex = `d<sub>F</sub>²((16, 0), (16, 8)) = ${fstr(FOLD_EX.wide)} &lt; 1/8`;
        return lens
          ? L(`探针越推越远，两点一起滑进喉道帽，弦反而越短；任一颗珠对中后，24 颗珠仍落回同一张网。${ex}。`, `Push the probe outwards and both points slide into the throat cap while their chord shrinks; recentred on any pearl, the 24 pearls land on the same net. ${ex}.`)
          : L(`d<sub>F</sub>²(R, R/2) = ${fstr(fo.radial)} = d<sub>F</sub>²(2/R, 1/R)；d<sub>F</sub>²(8, 4) = d<sub>F</sub>²(1/8, 1/4) = ${fstr(FOLD_EX.out)}；${ex}。`, `d<sub>F</sub>²(R, R/2) = ${fstr(fo.radial)} = d<sub>F</sub>²(2/R, 1/R); d<sub>F</sub>²(8, 4) = d<sub>F</sub>²(1/8, 1/4) = ${fstr(FOLD_EX.out)}; ${ex}.`);
      }
      case 'heart': {
        const pr = PARITY[m.k];
        const lift = m.tauExact && pr.whole ? L(`提升 ${pr.sign > 0 ? '+1' : '−1'}`, `lift ${pr.sign > 0 ? '+1' : '−1'}`) : L(`底环转 ${m.tauExact ? pr.base : Math.round(90 * m.t)}°`, `base turned ${m.tauExact ? pr.base : Math.round(90 * m.t)}°`);
        return lens
          ? L(`琥珀指针一左一右地逼近紫色的 θ*；${lift}：转 360° 是 −1，转 720° 才回到 +1。η = ${ETA_TEXT[m.e]} 时纯度停在 ${fstr(led.u.P)}。`, `The amber needle swings left and right towards the violet θ*; ${lift}: −1 after 360°, +1 only after 720°. At η = ${ETA_TEXT[m.e]} the purity stops at ${fstr(led.u.P)}.`)
          : L(`cos θ* = θ*，θ* ${approx(DOTTIE.x / DEG, 2)}°；腰环 κ = 1/2，7/8 − 1/2 = ${fstr(SHARES.voucher)}，1/2 − 3/8 = ${fstr(SHARES.net)}；${lift}。`, `cos θ* = θ*, θ* ${approx(DOTTIE.x / DEG, 2)}°; waist κ = 1/2, 7/8 − 1/2 = ${fstr(SHARES.voucher)}, 1/2 − 3/8 = ${fstr(SHARES.net)}; ${lift}.`);
      }
      case 'trunk': {
        if (!m.betaExact) return L('β 在两档之间：窗口胞鼓起、素数柱长出、时间线展开（过渡画面）。', 'β between two stops: the cells bulge, the prime pillars grow and the timeline unfolds (a transition picture).');
        if (m.bj === 0) return L('β = 0：窗口封死成 8/8 死晶，素数柱缩回，时间线缩成一点，M = 0。', 'β = 0: the window seals into the 8/8 dead crystal, the prime pillars sink and the timeline shrinks to a point, M = 0.');
        return lens
          ? L(`7/8 躯干上 56 条青色相干桥，1/8 窗口里 64 个外凸胞；六根紫柱 {2, 3, 5, 7, 11, 13} 一个不缺。`, `56 cyan coherence bridges on the 7/8 trunk, 64 outward-convex cells in the 1/8 window; the six violet pillars {2, 3, 5, 7, 11, 13} leave no gap.`)
          : L(`L = 3：4³ = ${CELLS.length} 胞、${PRIMES.levels[3].vertices} 个整数顶点，范数 ${PRIMES.levels[3].norms.join(', ')} 点亮 ${PRIMES.levels[3].lit.join(', ')}；64 = ${REG.off} + ${REG.diag}。`, `L = 3: 4³ = ${CELLS.length} cells and ${PRIMES.levels[3].vertices} integer vertices; the norms ${PRIMES.levels[3].norms.join(', ')} light ${PRIMES.levels[3].lit.join(', ')}; 64 = ${REG.off} + ${REG.diag}.`);
      }
      default: {
        if (!m.betaExact) return L('β 在两档之间：时间线是 s₀ 与活线之间的过渡画面。', 'β between two stops: the timeline is a transition picture between s₀ and the live line.');
        const k = m.k;
        return lens
          ? L(`意义从 t = 0 起沿测地线走 8 步，每步的品红面积都是同一个 M₀；底座的停机门 ĝ 在 κ = 1 时到 1。`, `Meaning walks 8 geodesic steps from t = 0 and every step has the same magenta area M₀; the halting gate ĝ of the base reaches 1 at κ = 1.`)
          : L(`s<sub>${k}</sub> = ${sText(m, k)}，κ<sub>${k}</sub> = ${fstr(m.line.kappa[k])}，ĝ = ${fstr(m.line.gate[k])}；M<sup>3</sup>(1, 0) = (${QUASI.chain[3].map(int).join(', ')})，Tr M = ${QUASI.tr}，det M = ${QUASI.det}。`, `s<sub>${k}</sub> = ${sText(m, k)}, κ<sub>${k}</sub> = ${fstr(m.line.kappa[k])}, ĝ = ${fstr(m.line.gate[k])}; M<sup>3</sup>(1, 0) = (${QUASI.chain[3].map(int).join(', ')}), Tr M = ${QUASI.tr}, det M = ${QUASI.det}.`);
      }
    }
  }
  function legendItems() {
    const s = state.scene,
      lens = state.lens,
      out = [];
    out.push(['am', lens ? L('当前：太阳 · 节拍', 'now: sun · beat') : L('当前 x<sub>τ</sub> · s<sub>τ</sub>', 'current x<sub>τ</sub> · s<sub>τ</sub>')]);
    if (s === 'fold') out.push(['mg', L('探针弦 · 1/8 帽', 'probe chord · 1/8 cap')], ['ik', L('24 颗珠 · 立方', '24 pearls · cube')], ['cy', L('腰 ρ = 1', 'waist ρ = 1')]);
    else if (s === 'heart') out.push(['vi', L('θ* · 底环 · P', 'θ* · base ring · P')], ['mg', L('提升环 · S', 'lift ring · S')], ['cy', L('腰 κ = 1/2', 'waist κ = 1/2')]);
    else if (s === 'trunk') out.push(['cy', L('64 胞 · 56 桥', '64 cells · 56 bridges')], ['vi', L('素数柱 · 椅', 'prime pillars · chair')], ['mg', 'M₀']);
    else if (s === 'line') out.push(['cy', L('时间线 · ĝ', 'timeline · ĝ')], ['mg', 'M₀'], ['vi', L('对角 8 · 椅', 'diagonal 8 · chair')]);
    else out.push(['cy', L('腰 · 窗 · 桥', 'waist · window · bridges')], ['mg', L('M₀ · 探针', 'M₀ · probe')], ['vi', L('轴 · 柱 · 环', 'axes · pillars · rings')], ['ik', L('珠网', 'pearls')]);
    return out;
  }
  function noteOf() {
    switch (state.scene) {
      case 'all':
        return {
          long: [
            '同一颗单子上的七个器官：琥珀太阳是当前的余弦迭代，紫色指针是 θ*；青色腰环是 κ = 1/2；右上 1/8 窗口剖成 64 个青色外凸胞，六根紫柱立在素数第一次出现的顶点上；窗口上的青色时间线每一步都扫出同一个品红箭头 M₀ = (−1, −1, 1)；墨色珠网与立方在外，底下是 8 × 8 寄存器与 7 + 1 椅。η = 1/3 时 P + S = 37/72 + 35/72 = 1。',
            'Seven organs on one monad: the amber sun is the current cosine iterate and the violet needle θ*; the cyan waist is κ = 1/2; the 1/8 window at the upper right is cut into 64 cyan outward-convex cells, with six violet pillars on the vertices where their primes first appear; the cyan timeline on the window sweeps the same magenta arrow M₀ = (−1, −1, 1) at every step; the ink net of pearls and the cube sit outside, the 8 × 8 register and the 7 + 1 chair below. At η = 1/3, P + S = 37/72 + 35/72 = 1.'
          ],
          fig: ['η = 1/3：P + S = 37/72 + 35/72 = 1；时间线每一步都是同一个品红 M₀ = (−1, −1, 1)。', 'η = 1/3: P + S = 37/72 + 35/72 = 1; every step of the timeline is the same magenta M₀ = (−1, −1, 1).']
        };
      case 'fold':
        return {
          long: [
            '左边的品红探针一对 (R, R/2) 沿墨色射线向喉道 ρ = 2 推：R = 16 时两点都在 1/8 喉道帽里，弦只剩 64/16705；横向一对 ((16, 0), (16, 8)) 是 64/82497 &lt; 1/8。反演把 R 换成 2/R，弦长不变：d<sub>F</sub>²(8, 4) = d<sub>F</sub>²(1/8, 1/4) = 16/1105。每一拍在一颗外层珠上重新对中，24 颗珠落回同一张网。',
            'The magenta probe pair (R, R/2) on the left moves along the ink ray towards the throat ρ = 2: at R = 16 both points are inside the 1/8 throat cap and the chord is only 64/16705; the transverse pair ((16, 0), (16, 8)) gives 64/82497 &lt; 1/8. The inversion swaps R and 2/R and keeps the chord: d<sub>F</sub>²(8, 4) = d<sub>F</sub>²(1/8, 1/4) = 16/1105. Each beat recentres on an outer pearl, and the 24 pearls land on the same net.'
          ],
          fig: ['R = 16：探针一对在 1/8 帽里，64/82497 &lt; 1/8；对中后 24 颗珠仍是同一张网。', 'R = 16: the probe pair is in the 1/8 cap, 64/82497 &lt; 1/8; recentred, the 24 pearls are the same net.']
        };
      case 'heart':
        return {
          long: [
            '琥珀太阳上的琥珀指针是 x<sub>τ</sub> = cos<sup>[τ]</sup>(1)，一左一右地逼近紫色的 θ* ≈ 42.35°。青色腰环上 κ = 1/2。两只相扣的环：紫色底环每拍转 90°，品红提升环每拍转 45°；转 360° 时提升停在 −1，转 720° 才回到 +1。心脏下方的柱子总高为 1：η = 1 时紫色的纯度 P 停在 1/8，品红的 S 是 7/8；7/8 − 1/2 = 3/8，1/2 − 3/8 = 1/8。',
            'The amber needle on the amber sun is x<sub>τ</sub> = cos<sup>[τ]</sup>(1), swinging left and right towards the violet θ* ≈ 42.35°. The cyan waist has κ = 1/2. Two linked rings: the violet base ring turns 90° per beat, the magenta lift ring 45°; after 360° the lift stands at −1, and only after 720° is it back at +1. The column under the heart has height 1: at η = 1 the violet purity P stops at 1/8 and the magenta S is 7/8; 7/8 − 1/2 = 3/8 and 1/2 − 3/8 = 1/8.'
          ],
          fig: ['720°：提升回到 +1；琥珀指针 x₈ ≈ 43.00° 贴近紫色 θ* ≈ 42.35°。', '720°: the lift is back at +1; the amber needle x₈ ≈ 43.00° lies next to the violet θ* ≈ 42.35°.']
        };
      case 'trunk':
        return {
          long: [
            '点这张卡，窗口从 8/8 死晶打开成 7 + 1：1/8 窗口剖成 4³ = 64 个青色外凸胞，45 个整数顶点的范数 1, 2, 5, 6, 10, 13, 14, 18, 21, 22 点亮 {2, 3, 5, 7, 11, 13}，六根紫柱一个不缺；7/8 躯干的远壁上 56 条青色相干桥。底下的椅：七个紫色立方加一个升起的青色立方。',
            'Click the card and the window opens from the 8/8 dead crystal into 7 + 1: the 1/8 window is cut into 4³ = 64 cyan outward-convex cells, and the norms 1, 2, 5, 6, 10, 13, 14, 18, 21, 22 of its 45 integer vertices light {2, 3, 5, 7, 11, 13}, all six violet pillars present; 56 cyan coherence bridges run on the far wall of the 7/8 trunk. The chair below: seven violet cubes and one cyan cube lifted out.'
          ],
          fig: ['β = 1：64 个青色胞，六根紫柱 {2, 3, 5, 7, 11, 13} 无缺口；56 + 8 = 64。', 'β = 1: 64 cyan cells, six violet pillars {2, 3, 5, 7, 11, 13} with no gap; 56 + 8 = 64.']
        };
      default:
        return {
          long: [
            '琥珀点从 s₀ = (1, 0, 1) 沿青色测地弧走 8 步到 s₈ = (0, 1, 1)，每一步 s<sub>k</sub> × s<sub>k+1</sub> 都是同一个品红箭头 (−1, −1, 1)。底座的青色停机门 ĝ = max(0, (8κ − 1)/7) 随 κ 阶梯升高，τ = 8 时到 1。紫色对角 8 格不随 η 变，四个升起的是 KleinAddr64 的生成槽 9, 27, 45, 63；M = [[7, 6], [1, 1]] 给出 [7:1] → [55:8] → [433:63]。',
            'The amber point walks 8 steps along the cyan geodesic arc from s₀ = (1, 0, 1) to s₈ = (0, 1, 1), and every step has s<sub>k</sub> × s<sub>k+1</sub> equal to the same magenta arrow (−1, −1, 1). The cyan halting gate ĝ = max(0, (8κ − 1)/7) of the base rises with the κ ladder and reaches 1 at τ = 8. The 8 violet diagonal slots do not move with η; the four raised ones are the generator slots 9, 27, 45, 63 of KleinAddr64; M = [[7, 6], [1, 1]] gives [7:1] → [55:8] → [433:63].'
          ],
          fig: ['τ = 8：琥珀点到 s₈ = (0, 1, 1)，每一步都是品红 M₀；停机门 ĝ = 1。', 'τ = 8: the amber point reaches s₈ = (0, 1, 1), every step the magenta M₀; the gate ĝ = 1.']
        };
    }
  }
  const kept = (html) => html.replace(/(^|[\s(])((?:&lt;|&gt;|[=≈≥≤<>]) −?\d[\d./]*)/g, '$1<span class="nb">$2</span>').replace(/([ℚℂ‖])/g, '<span class="nm">$1</span>');
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems()
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const led = m.led;
    const pill = {
      all: ['P + S', `${fstr(led.u.P)} + ${fstr(led.u.S)}`],
      fold: ['d<sub>F</sub>²', fstr(m.fold.radial)],
      heart: [L('提升', 'Lift'), m.tauExact && m.parity.whole ? (m.parity.sign > 0 ? '+1' : '−1') : `${Math.round(90 * m.t)}°`],
      trunk: ['64', `${REG.off} + ${REG.diag}`],
      line: ['M', m.betaExact ? (m.line.allM0 ? '(−1, −1, 1)' : m.line.allZero ? '0' : '·') : '·']
    }[state.scene];
    $('scenePill').innerHTML = `${pill[0]} <strong>${pill[1]}</strong>`;
    $('keyPill').innerHTML = `${L('透镜', 'Lens')} <strong>${state.lens ? 'MODEL' : 'LEAN ✓ / NUM'}</strong>`;
  }
  /** The world anchor of every label of the frame, and the labels that always get a leader line. */
  const anchors = new Map(),
    leaders = new Set();
  /** A label beside its anchor: its near edge `gap` pixels from the anchor on the side `side`. */
  function sideTag(key, at, html, cls, side, gap = 8, dy = 0) {
    anchors.set(key, at);
    const c = `${cls} k-${key}`;
    sc.tag(key, at, html, c, { occlude: false, dy });
    const el = stage.querySelector(`.tags .tag.k-${key}`),
      w = el ? el.getBoundingClientRect().width : 60;
    sc.tag(key, at, html, c, { occlude: false, dx: side * (w / 2 + gap), dy });
  }
  const screenSide = (p, o = [0, 0, 0]) => (dot(sub(p, o), cam.R) < 0 ? -1 : 1);
  /** A label moved off its anchor by (dx, dy) world units along the screen axes; a thin ink leader joins it to the
      anchor once the labels have their final places (drawLeaders). */
  function callout(key, at, html, cls, dx, dy) {
    const to = add(at, add(scale(cam.R, dx), scale(cam.U, dy)));
    anchors.set(key, at);
    leaders.add(key);
    sc.tag(key, to, html, `${cls} k-${key}`, { occlude: false });
  }
  /** Leader lines on the 2D overlay: from each anchor to the nearest edge of its label, for every callout and for
      any label the fitting moved more than 22 px away. */
  function drawLeaders() {
    const ov = sc.overlay(),
      W = stage.clientWidth,
      H = stage.clientHeight,
      dpr = window.devicePixelRatio || 1;
    if (ov.width !== Math.round(W * dpr) || ov.height !== Math.round(H * dpr)) {
      ov.width = Math.round(W * dpr);
      ov.height = Math.round(H * dpr);
    }
    const ctx = ov.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (TRV.thumbMode) return;
    const box = stage.getBoundingClientRect();
    ctx.strokeStyle = P.ink;
    ctx.fillStyle = P.ink;
    ctx.lineWidth = 0.9;
    for (const [key, at] of anchors) {
      const el = stage.querySelector(`.tags .tag.k-${key}`);
      if (!el || el.hidden) continue;
      const r = el.getBoundingClientRect(),
        q = sc.p(at),
        ax = q[0],
        ay = q[1];
      const x0 = r.left - box.left,
        x1 = r.right - box.left,
        y0 = r.top - box.top,
        y1 = r.bottom - box.top;
      const nx = clamp(ax, x0, x1),
        ny = clamp(ay, y0, y1),
        d = hypot(nx - ax, ny - ay);
      const moved = (el.style.translate || '').split(' ').reduce((s, v) => s + abs(parseFloat(v) || 0), 0);
      if (d < 6 || (!leaders.has(key) && moved < 22)) continue;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.arc(ax, ay, 1.8, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  /** The anchor of each organ in the current frame. */
  function organAnchor(o, m, net) {
    switch (o) {
      case 0:
        return scale(PROBE_DIR, 1);
      case 1: {
        const outs = net.filter((p) => p.at && norm(p.at) > 1.2);
        return outs.reduce((b, p) => (dot(p.at, cam.R) - 0.4 * dot(p.at, cam.U) < dot(b, cam.R) - 0.4 * dot(b, cam.U) ? p.at : b), outs.length ? outs[0].at : CUBE[0]);
      }
      case 2:
        return [0, 0, RH];
      case 3: {
        const d = unit([-cam.R[0] + 0.7 * cam.D[0], -cam.R[1] + 0.7 * cam.D[1], 0]);
        return [d[0], d[1], 0];
      }
      case 4:
        return scale(VOUCHER, 1.04);
      case 5:
        return ringA(PI / 2 + PI / 3);
      default:
        return BP(0, 0, HD + 0.02);
    }
  }
  function tags(m, ctx) {
    anchors.clear();
    leaders.clear();
    if (TRV.thumbMode) return;
    const s = state.scene,
      lens = state.lens;
    // an atlas label of the inspected organ turns amber and stands in for the inspection label
    const atlas = (o, html, cls, dx, dy) => callout(`org${o}`, organAnchor(o, m, ctx.net), lens ? `${o} · ${organName(o)}` : html, state.sel === o && lens ? cls.replace(/c-(cy|mg|vi|ik)/, 'c-am') : cls, dx, dy);
    const cur = beadAt(m, m.t);
    if (s === 'all') {
      atlas(2, `x<sub>τ</sub> → θ* ${approx(DOTTIE.x / DEG, 2)}°`, 'raw backed c-am', 0.4, -0.62);
      atlas(4, `E<sub>1/8</sub> · ${CELLS.length}`, 'raw backed c-cy', 0.28, 0.32);
      atlas(3, 'κ = 1/2', 'raw backed c-cy', -0.25, -0.18);
      atlas(5, '360° −1 · 720° +1', 'raw backed c-vi', -0.75, 0.62);
      atlas(1, '24 → 24', 'raw backed c-ik', -0.1, 0.25);
      atlas(0, `d<sub>F</sub>² = ${fstr(m.fold.radial)}`, 'raw backed c-mg', -0.15, -0.38);
      atlas(6, `${REG.off} + ${REG.diag} = 64`, 'raw backed c-vi', -0.85, -0.12);
      if (!lens) sideTag('m0', scale(unit(M0), RH + 0.5), 'M₀ = (−1, −1, 1)', 'raw backed c-mg small', screenSide(unit(M0)), 6);
    } else if (s === 'fold') {
      const pr = ctx.probe;
      sideTag('probe1', pr.p1, `R = ${fstr(m.fold.R)} · ${fstr(m.fold.radial)}`, 'raw backed c-mg', -1, 10, -8);
      sideTag('probe3', pr.p3, `((R, 0), (R, R/2)) · ${fstr(m.fold.trans)}`, 'raw backed c-mg small', screenSide(pr.p3), 10, 10);
      sideTag('cap', scale(PROBE_DIR, RHO_CAP), lens ? L('1/8 喉道帽', '1/8 throat cap') : '1/(1 + R²) &lt; 1/8', 'raw backed c-mg small', 1, 8, -14);
      sideTag('waistF', scale(PROBE_DIR, 1), lens ? L('腰 · 折叠面', 'waist · fold') : 'ρ = 1 · κ = 1/2', 'raw backed c-cy small', -1, 10, 16);
      const one = ctx.net.find((p) => p.i === HSET.get('2,0,0,0'));
      if (one && one.at && norm(one.at) > 0.25) sideTag('one', one.at, L('原心 1', 'old heart 1'), 'raw backed c-ik small', screenSide(one.at), 8);
      callout('net', CUBE[1], lens ? L('一珠映万珠 · 24 → 24', 'each pearl holds all · 24 → 24') : `κ(1, p) ∈ {1, 3/4, 1/2, 1/4, 0}`, 'raw backed c-ik', -0.05, 0.32);
      sideTag('fovea', [0, 0, RH], m.k === 0 ? L('中心 1', 'centre 1') : `a<sub>${m.k}</sub> → 1`, 'raw backed c-am small', 1, 10, -10);
    } else if (s === 'heart') {
      sideTag('xNow', scale(needle(m.x), RH + 0.21), m.tauExact ? `x<sub>${m.k}</sub> ≈ ${deg(m.x, 2)}` : `x<sub>τ</sub> ${approx(m.x / DEG, 2)}°`, 'raw backed c-am', 1, 8, 10);
      sideTag('theta', scale(needle(DOTTIE.x), RH + 0.25), `θ* ${approx(DOTTIE.x / DEG, 2)}°`, 'raw backed c-vi', -1, 8, -6);
      const pr = PARITY[m.k];
      sideTag('lift', liftAt(m.t), m.tauExact && pr.whole ? `${pr.base}° · ${pr.sign > 0 ? '+1' : '−1'}` : `${Math.round(90 * m.t)}°`, 'raw backed c-am small', screenSide(liftAt(m.t)), 14);
      sideTag('ringA', ringA(PI * 0.82), lens ? L('底环 · 费米子', 'base · fermion') : L('底环 90°/拍', 'base 90°/beat'), 'raw backed c-vi small', -1, 8);
      sideTag('ringB', ringB(-PI * 0.3), lens ? L('提升环 · 玻色子', 'lift · boson') : L('提升 45°/拍', 'lift 45°/beat'), 'raw backed c-mg small', 1, 8);
      const wp = organAnchor(3, m, ctx.net);
      sideTag('waistH', wp, lens ? L('1/2 腰 · 临界线', '1/2 waist · critical line') : 'κ = 1/2', 'raw backed c-cy', screenSide(wp), 8);
      sideTag('voucher', scale(VOUCHER, 1.2), `7/8 − 1/2 = ${fstr(SHARES.voucher)}`, 'raw backed c-vi small', 1, 8);
      const fl = [0, 0, colZ(fval(m.led.u.P))];
      sideTag('floor', fl, lens ? L(`视界反弹 P = ${fstr(m.led.u.P)}`, `horizon bounce P = ${fstr(m.led.u.P)}`) : `η = ${ETA_TEXT[m.e]} · P = ${fstr(m.led.u.P)}`, 'raw backed c-vi small', screenSide(add(fl, scale(cam.R, 0.01))), 12);
    } else if (s === 'trunk') {
      for (const pl of PRIMES.pillars) sc.tag(`p${pl.p}`, scale(unit(pl.v), 1.02 + ctx.hgt + 0.05), `${pl.p}`, 'raw backed c-vi small', { occlude: false });
      sideTag('win', scale(VOUCHER, 1.32), m.betaExact && m.bj === 0 ? L('8/8 死晶 · M = 0', '8/8 dead crystal · M = 0') : lens ? L('7 + 1 活体 · 1/8 窗', '7 + 1 live · 1/8 window') : `L = 3 · 4³ = ${CELLS.length}`, 'raw backed c-cy', 1, 10);
      const br = BRIDGES.find((b) => b.i === 3 && b.j === 5 && b.side === 1);
      if (br && m.eta < 0.99) sideTag('bridges', br.pts[7], lens ? '56<sub>QM</sub>' : `56 · (1 − η)`, 'raw backed c-cy small', screenSide(br.pts[7]), 8);
    } else {
      if (!(m.tauExact && m.k === 0)) sideTag('s0', lineOn(m, 0), `s₀ = ${sText(m, 0)}`, 'raw backed c-ik small', screenSide(lineOn(m, 0), VOUCHER), 8, 6);
      if (m.bj > 0 && !(m.tauExact && m.k === 8)) sideTag('s8', lineOn(m, 8), `s₈ = ${sText(m, 8)}`, 'raw backed c-ik small', screenSide(lineOn(m, 8), VOUCHER), 8, -6);
      sideTag('now', cur, m.tauExact ? `s<sub>${m.k}</sub> = ${sText(m, m.k)}` : tauText(m), 'raw backed c-am', screenSide(cur, VOUCHER), 20, -14);
      sideTag('m0', scale(unit(M0), RH + 0.5), lens ? L('同一个 M₀', 'the same M₀') : 's<sub>k</sub> × s<sub>k+1</sub> = M₀', 'raw backed c-mg small', screenSide(unit(M0)), 6);
      sideTag('gate', gateTop(m), m.tauExact ? `ĝ = ${fstr(m.line.gate[m.k])}` : `ĝ ${approx(gateNow(m), 2)}`, 'raw backed c-cy small', -1, 8);
      sideTag('chair', BP(CHAIR_X, 0, 2 * CS + 0.24 * m.betaF), lens ? '7 + 1' : '[433:63]', 'raw backed c-vi small', 1, 8);
      sideTag('reg', BP(-0.7, 0.7, 0), lens ? 'u64 · 8<sub>GR</sub> + 56<sub>QM</sub>' : REG.hex, 'raw backed c-vi small', -1, 6);
    }
    if (state.sel != null && !(s === 'all' && lens)) {
      const a = organAnchor(state.sel, m, ctx.net);
      sideTag('sel', a, `${state.sel} · ${organName(state.sel)}`, 'raw backed c-am', screenSide(a), 18, -16);
    }
  }
  /** Labels keep near their anchors and stay off the title, the legend, the buttons, the handle and each other. */
  function fitLabels(keep = []) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('hudTr'), ...Array.from($('legend')?.children || []), handle].filter((el) => el && !el.hidden && el.getClientRects().length && getComputedStyle(el).display !== 'none').map((el) => el.getBoundingClientRect());
    for (const [x, y, h] of keep) occupied.push({ left: bounds.left + x - h, right: bounds.left + x + h, top: bounds.top + y - h, bottom: bounds.top + y + h });
    const list = [...stage.querySelectorAll('.tags .tag:not([hidden])')];
    for (const tag of list) tag.style.translate = '';
    const boxesB = list.map((tag) => tag.getBoundingClientRect());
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
    const STEP_X = 20,
      cols = 2 * Math.ceil(bounds.width / STEP_X);
    for (const [i, box] of boxesB.entries()) {
      const dx = clamp(0, bounds.left + 5 - box.left, bounds.right - 5 - box.right);
      const here = free(box, dx, 0);
      if (here) {
        place(i, dx, 0, here);
        continue;
      }
      const row = box.height + 4,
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
          const at = free(box, dx + sx, dy);
          if (at) {
            best = { cost, dx: dx + sx, dy, at };
            break;
          }
        }
      }
      if (best && best.cost < Math.max(90, bounds.width * 0.22)) place(i, best.dx, best.dy, best.at);
      else list[i].hidden = true;
    }
  }

  /* ---------- the stage, frame by frame ---------- */
  /** The point the amber handle stands on at rail value v: the timeline bead, or the lift bead on card 3. */
  function handleWorld(v, m) {
    if (state.scene === 'heart') return liftAt(clamp(v, 0, 8));
    return beadAt(m, clamp(v, 0, 8));
  }
  const WEIGHT = { all: [1, 1, 1, 1, 1, 1, 1], fold: [1, 1, 0.6, 0.6, 0.6, 0.6, 0.6], heart: [0.6, 0.6, 1, 1, 0.6, 1, 0.6], trunk: [0.6, 0.6, 0.6, 0.6, 1, 0.6, 1], line: [0.6, 0.6, 0.6, 0.6, 1, 0.6, 1] };
  let lastNet = [];
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit(m);
    sc.begin();
    const W = WEIGHT[state.scene];
    const D = drawShell();
    drawBridges(m, D, W[4]);
    const hgt = drawWindow(m, W[4]);
    drawVoucher(m);
    drawLine(m, W[6]);
    drawWaist(m, W[3]);
    drawHeart(m, W[2]);
    const net = pearls(state.scene === 'fold' ? recenterAt(m.t) : null);
    lastNet = net;
    drawNet(m, W[1], net);
    const probe = drawProbe(m, W[0]);
    const baseShown = state.scene !== 'heart' || state.cam === 'base';
    if (baseShown) drawBase(m, W[6]);
    else drawColumn(m);
    const here = handleWorld(m.t, m);
    if (state.scene !== 'heart') {
      sc.bead(here, { color: P.amber, r: 6.5, key: 'current' });
      if (STILL) sc.ring(here, { color: P.amber, r: 11, key: 'stillHalo' });
    }
    // the current beat on the register: the diagonal slot of beat k (k ≥ 1)
    if (baseShown && m.k >= 1) {
      const [x, y] = cellXY(m.k - 1, m.k - 1);
      sc.ring(BP(x, y, tileH(m.k - 1, m.k - 1, m.eta) + 0.02), { color: P.amber, r: 7, normal: BZ, key: 'slotNow' });
    }
    if (baseShown) sc.bead(gateTop(m), { color: P.amber, r: 4.5, key: 'gateNow' });
    if (state.sel != null) sc.ring(organAnchor(state.sel, m, net), { color: P.amber, r: 13, key: 'selRing' });
    tags(m, { net, probe, hgt });
    sc.end();
    handle.hidden = TRV.still;
    const q = sc.p(here);
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels([[q[0], q[1], 18]]);
    drawLeaders();
  }

  /* ---------- the strip ---------- */
  const PAD = [46, 14, 10, 22];
  function drawPlot(m) {
    if (TRV.thumbMode) return;
    const cv = $('plot');
    if (!cv.clientWidth || !cv.clientHeight) return;
    const s = state.scene,
      titleEl = $('plotTitle'),
      meta = $('plotMeta');
    if (s === 'all') {
      titleEl.textContent = L('纯度 P 与熵 S 随 η：两条曲线之和处处是 1', 'Purity P and entropy S against η: the two curves add up to 1 everywhere');
      meta.textContent = `η = ${ETA_TEXT[m.e]} · ${fstr(m.led.u.P)} + ${fstr(m.led.u.S)}`;
      const g = kit.plot(cv, { x: [0, 1], y: [0, 1.05], pad: PAD });
      g.axes({ xTicks: [0, 3, 6, 8].map((e) => [fval(ETAS[e]), ETA_TEXT[e]]), yTicks: [[0, '0'], [0.125, '1/8'], [0.5, '1/2'], [1, '1']] });
      g.line(sample(80, (t) => [t, pU(t)]), P.cyan, { width: 2 });
      g.line(sample(80, (t) => [t, 1 - pU(t)]), P.magenta, { width: 2 });
      g.hline(1, P.ink, { alpha: 0.4, width: 1, dash: [4, 4] });
      g.hline(0.125, P.violet, { alpha: 0.6, width: 1 });
      LEDGER.forEach((l) => g.dot(fval(l.eta), fval(l.u.P), P.cyan, 2.5));
      g.vline(m.eta, P.amber, { alpha: 0.7, width: 1.4 });
      g.dot(m.eta, fval(m.led.u.P), P.amber, 4);
      g.dot(m.eta, fval(m.led.u.S), P.amber, 4);
    } else if (s === 'fold') {
      titleEl.textContent = L('折叠弦距随 log₂ R：径向一对在 R 与 2/R 处相同，始终低于 1/8', 'The folded chords against log₂ R: the radial pair agrees at R and 2/R and stays below 1/8');
      meta.textContent = `R = ${fstr(m.fold.R)}`;
      const g = kit.plot(cv, { x: [-4.3, 4.3], y: [0, 0.16], pad: PAD });
      g.axes({ xTicks: [-4, -2, 0, 2, 4].map((k) => [k, k < 0 ? `1/${2 ** -k}` : `${2 ** k}`]), yTicks: [[0, '0'], [0.1, '1/10'], [0.125, '1/8']] });
      const rad = (l) => {
        const R = 2 ** l;
        return (R / 2) ** 2 / ((1 + R * R) * (1 + (R * R) / 4));
      };
      const tr = (l) => {
        const R = 2 ** l;
        return (R / 2) ** 2 / ((1 + R * R) * (1 + R * R + (R * R) / 4));
      };
      g.line(sample(120, (t) => [-4 + 8 * t, rad(-4 + 8 * t)]), P.magenta, { width: 2 });
      g.line(sample(120, (t) => [-4 + 8 * t, tr(-4 + 8 * t)]), P.magenta, { width: 1.2, dash: [3, 3] });
      g.hline(0.125, P.violet, { alpha: 0.8, width: 1.2 });
      g.vline(0.5, P.ink, { alpha: 0.4, width: 1, dash: [3, 4] });
      FOLD.forEach((r, k) => g.dot(k - 4, fval(r.radial), P.magenta, 2.5));
      g.vline(m.fold.k - 4, P.amber, { alpha: 0.7, width: 1.4 });
      g.dot(m.fold.k - 4, fval(m.fold.radial), P.amber, 4);
    } else if (s === 'heart') {
      titleEl.textContent = L('余弦迭代 cos[n](1)：一左一右地逼近 θ* ≈ 42.35°', 'The cosine iterates cos[n](1) swing left and right towards θ* ≈ 42.35°');
      meta.textContent = m.tauExact ? `x${'₀₁₂₃₄₅₆₇₈'[m.k]} ≈ ${deg(m.x, 2)}` : '';
      const g = kit.plot(cv, { x: [-0.3, 8.3], y: [28, 60], pad: PAD });
      g.axes({ xTicks: [0, 2, 4, 6, 8].map((k) => [k, `${k}`]), yTicks: [[30, '30°'], [DOTTIE.x / DEG, '42.35°'], [57.3, '57.3°']] });
      g.hline(DOTTIE.x / DEG, P.violet, { alpha: 0.85, width: 1.4 });
      g.line(range(9).map((k) => [k, DOTTIE.it[k] / DEG]), P.cyan, { width: 1.6 });
      range(9).forEach((k) => g.dot(k, DOTTIE.it[k] / DEG, P.cyan, 2.5));
      g.vline(m.t, P.amber, { alpha: 0.7, width: 1.4 });
      g.dot(m.t, m.x / DEG, P.amber, 4);
    } else if (s === 'trunk') {
      titleEl.textContent = L('六个素数各在第几层点亮：L = 3 时全亮，没有缺口', 'The level at which each of the six primes lights: all lit at L = 3, no gap');
      meta.textContent = `L = 3 · ${PRIMES.levels[3].lit.length}/6`;
      const g = kit.plot(cv, { x: [-0.6, 5.6], y: [0, 3.5], pad: PAD });
      g.axes({ xTicks: SIX.map((p, i) => [i, `${p}`]), yTicks: [[1, 'L = 1'], [2, 'L = 2'], [3, 'L = 3']] });
      SIX.forEach((p, i) => g.rect(i - 0.28, 0, i + 0.28, PRIMES.first[p], P.violet, { alpha: 0.85 }));
      g.hline(3, P.cyan, { alpha: 0.6, width: 1, dash: [4, 4] });
    } else {
      titleEl.textContent = L('时间线上的 κ 阶梯与停机门 ĝ：在 τ = 8 时到 1', 'The κ ladder and the halting gate ĝ along the timeline: both reach 1 at τ = 8');
      meta.textContent = m.tauExact ? `κ = ${fstr(m.line.kappa[m.k])} · ĝ = ${fstr(m.line.gate[m.k])}` : '';
      const g = kit.plot(cv, { x: [-0.3, 8.3], y: [0, 1.08], pad: PAD });
      g.axes({ xTicks: [0, 2, 4, 6, 8].map((k) => [k, `${k}`]), yTicks: [[0, '0'], [0.125, '1/8'], [0.25, '1/4'], [1, '1']] });
      g.line(range(9).map((k) => [k, fval(m.line.kappa[k])]), P.cyan, { width: 2 });
      g.line(range(9).map((k) => [k, fval(m.line.gate[k])]), P.violet, { width: 2 });
      g.hline(0.125, P.ink, { alpha: 0.45, width: 1, dash: [3, 4] });
      g.vline(m.t, P.amber, { alpha: 0.7, width: 1.4 });
      g.dot(m.t, gateNow(m), P.amber, 4);
    }
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  function readings(m) {
    const led = m.led,
      fo = m.fold;
    put('roOp', `η = ${ETA_TEXT[m.e]} · P = ${fstr(led.u.diag)} + ${fstr(led.u.off)} = ${fstr(led.u.P)} · S = ${fstr(led.u.S)} · E² + 2S = ${fstr(led.E2)} + ${fstr(led.twoS)} = ${fstr(led.sum)}`);
    put('roFold', `R = ${fstr(fo.R)} · ${fstr(fo.radial)}${fo.radialBelow ? ' &lt; 1/8' : ''} · ${fstr(fo.trans)} · 1/(1 + R²) = ${fstr(fo.cap)} ${fo.inCap ? L('在帽内', 'in the cap') : L('在帽外', 'outside the cap')}`);
    const pr = PARITY[m.k];
    put('roHeart', `${m.tauExact ? `x<sub>${m.k}</sub> ≈ ${deg(m.x, 3)}` : `x<sub>τ</sub> ${approx(m.x / DEG, 3)}°`} · θ* ${approx(DOTTIE.x / DEG, 3)}° · ${m.tauExact ? `${pr.base}°` : `${Math.round(90 * m.t)}°`}${m.tauExact && pr.whole ? ` · ${pr.sign > 0 ? '+1' : '−1'}` : ''} · 7/8 − 1/2 = ${fstr(SHARES.voucher)}`);
    put('roTrunk', `β = ${m.betaExact ? fstr(F(m.bj, 8)) : kit.fix(m.betaF, 3)} · 64 = ${REG.off} + ${REG.diag} · ${CELLS.length} ${L('胞', 'cells')} · ${PRIMES.levels[3].lit.join(', ')}`);
    const k = m.k;
    put('roLine', m.betaExact ? `s<sub>${k}</sub> = ${sText(m, k)} · ${k < 8 ? `s<sub>${k}</sub> × s<sub>${k + 1}</sub> = (${m.line.crossK[k].map(fstr).join(', ')})` : `s₈ × s₀ …`} · κ = ${fstr(m.line.kappa[k])} · ĝ = ${fstr(m.line.gate[k])} · (${QUASI.chain[Math.min(3, Math.max(1, Math.ceil(k / 3)))].map(int).join(', ')})` : tauText(m));
    const key = {
      all: () => [`P + S = ${fstr(led.u.P)} + ${fstr(led.u.S)} = 1`, `E² + 2S = ${fstr(led.E2)} + ${fstr(led.twoS)} · M₀ = (−1, −1, 1)`],
      fold: () => [`d<sub>F</sub>²(R, R/2) = ${fstr(fo.radial)}`, `${fstr(FOLD_EX.wide)} &lt; 1/8 · ${fstr(FOLD_EX.out)} = ${fstr(FOLD_EX.inn)} · 24 → 24`],
      heart: () => [`θ* ${approx(DOTTIE.x / DEG, 2)}° · κ = 1/2`, `${m.tauExact && pr.whole ? `${pr.base}°: ${pr.sign > 0 ? '+1' : '−1'}` : `${Math.round(90 * m.t)}°`} · P = ${fstr(led.u.P)} · 1/2 − 3/8 = ${fstr(SHARES.net)}`],
      trunk: () => [`64 = ${REG.off} + ${REG.diag}`, `${CELLS.length} ${L('胞', 'cells')} · {${PRIMES.levels[3].lit.join(', ')}}`],
      line: () => [m.betaExact && m.line.allM0 ? 's<sub>k</sub> × s<sub>k+1</sub> = (−1, −1, 1)' : m.betaExact && m.line.allZero ? 'M = 0 · Δτ = 0' : L('过渡画面', 'transition picture'), `ĝ = ${fstr(m.line.gate[k])} · [433:63]`]
    }[state.scene]();
    put('roKey', key[0]);
    put('roKeySub', ' · ' + key[1]);
    const o = state.sel;
    const scene = L(...SCENE_NAME[state.scene][state.lens]);
    put('roNote', o == null ? L(`${scene}：读数由页面用整数与分数现算；θ*、角度与画面的小数是浮点。点一个器官原位检视。`, `${scene}: readings computed by the page in integers and fractions; θ*, the angles and the decimals of the picture are floating point. Click an organ to inspect it.`) : `${o} · ${organName(o)}${L('：', ': ')}${ORGAN_INFO[o]()}`);
    $('organNote').innerHTML = o == null ? '' : kept(`${o} · ${organName(o)}${L('：', ': ')}${ORGAN_INFO[o]()}`);
    $('hint').textContent = L('拖琥珀手柄改节拍 τ · 点器官检视 · 拖空白处转动 · 滚轮缩放 · 空格播放', 'drag the amber handle for the beat τ · click an organ · drag empty space to turn · wheel to zoom · Space plays');
    $('formula').innerHTML = {
      all: 'P = 1/8 + 7(1 − η)²/8 · (1 − η)² + η(2 − η) = 1',
      fold: 'd<sub>F</sub>²(u, v) = ‖u − v‖²/((1 + ‖u‖²)(1 + ‖v‖²))',
      heart: 'cos θ* = θ* · κ* = 1 − κ* = 1/2 · (−1)<sup>m</sup>',
      trunk: '64 = 4³ = 56 + 8 · C(3, 2) = 3',
      line: 's<sub>k</sub> × s<sub>k+1</sub> = q₀ × q* · ĝ = max(0, (8κ − 1)/7)'
    }[state.scene];
    for (const id of ['lens', 'lensMirror']) $(id).setAttribute('aria-pressed', String(!!state.lens));
    etaField.set(Math.round(state.eta));
    betaField.set(Math.round(state.beta));
    rField.set(Math.round(state.r));
    organChips.set(state.sel == null ? null : String(state.sel), true);
  }
  const ORGAN_INFO = [
    () => L(`腰环 ρ = 1 外是折到内侧的外延；d<sub>F</sub>²(R, R/2) = d<sub>F</sub>²(2/R, 1/R)，当前 R = ${fstr(calc().fold.R)} 给 ${fstr(calc().fold.radial)}`, `outside the waist ρ = 1 is the exterior folded inwards; d<sub>F</sub>²(R, R/2) = d<sub>F</sub>²(2/R, 1/R), and R = ${fstr(calc().fold.R)} gives ${fstr(calc().fold.radial)}`),
    () => L(`24 颗赫维茨珠，κ(1, p) 只取 1、3/4、1/2、1/4、0；在任一颗上对中仍是这 24 颗（${NET.perms}/24）`, `24 Hurwitz pearls; κ(1, p) takes only 1, 3/4, 1/2, 1/4, 0; recentred on any of them they are the same 24 (${NET.perms}/24)`),
    () => L(`琥珀是当前迭代 x<sub>τ</sub> = cos<sup>[τ]</sup>(1)，紫色是 θ* ${approx(DOTTIE.x / DEG, 2)}°；κ* = 1/2 是另一个不动点（cos²θ* ${approx(DOTTIE.cos2, 4)}）`, `amber is the current iterate x<sub>τ</sub> = cos<sup>[τ]</sup>(1), violet θ* ${approx(DOTTIE.x / DEG, 2)}°; κ* = 1/2 is another fixed point (cos²θ* ${approx(DOTTIE.cos2, 4)})`),
    () => L('‖u‖ = 1，κ(u, t<sub>∞</sub>) = 1/(1 + ‖u‖²) = 1/2；太极 S 缝把腰盘分成相等的两半', '‖u‖ = 1, κ(u, t<sub>∞</sub>) = 1/(1 + ‖u‖²) = 1/2; the Taiji S seam cuts the waist disc into two equal halves'),
    () => L(`1/8 窗口 ${CELLS.length} 胞、7/8 躯干 56 桥；素数柱 {${PRIMES.levels[3].lit.join(', ')}}`, `1/8 window of ${CELLS.length} cells, 7/8 trunk with 56 bridges; prime pillars {${PRIMES.levels[3].lit.join(', ')}}`),
    () => L('底环转 360° 时提升停在 −1，转 720° 才回到 +1；两环链环一次', 'after 360° of the base ring the lift stands at −1, after 720° it is back at +1; the two rings link once'),
    () => L(`s<sub>k</sub> × s<sub>k+1</sub> = (−1, −1, 1)；寄存器 ${REG.hex}，KleinAddr64 生成槽 ${REG.live.join(', ')}`, `s<sub>k</sub> × s<sub>k+1</sub> = (−1, −1, 1); register ${REG.hex}, KleinAddr64 generator slots ${REG.live.join(', ')}`)
  ];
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

  /* ---------- the rail: the beat τ ---------- */
  const playBtn = $('playBtn');
  let stopAt = null;
  const clockOpts = {
    range: $('now'),
    play: $('play'),
    speeds: $('speedChips'),
    label: $('tau'),
    loop: false,
    rate: 1.5,
    step: 1,
    rangeStep: 1,
    max: 8,
    t: 8,
    format: (t) => {
      const v = settled(t),
        { k, f } = split2(v);
      if (f > 0) return `τ ${k} → ${Math.min(k + 1, 8)}`;
      if (state.scene === 'heart') return `τ = ${k} · ${90 * k}°`;
      if (state.scene === 'fold') return `τ = ${k} · a<sub>${k}</sub>`;
      return `τ = ${k} · s<sub>${k}</sub>`;
    },
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      if (!c.playing && abs(t - Math.round(t)) > 1e-9) {
        c.set(Math.round(t));
        return;
      }
      state.tau = settled(t);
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
  let betaTween = null;
  function leave() {
    stopBootPlay();
    stopAt = null;
    cards.mark(null);
    clock.pause();
  }
  function aim(ms) {
    sc.view(camFor(state.cam), STILL || booting ? 0 : ms);
  }
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = v;
    title.key = '';
    aim(600);
    paint();
  });
  const organChips = kit.chips($('organChips'), 'organ', (v) => {
    state.sel = state.sel === Number(v) ? null : Number(v);
    paint();
  });
  const zoomBy = (k) => {
    sc.cam.zoom = clamp(sc.cam.zoom * k, 0.6, 2.6);
    paint();
  };
  $('zoomIn').addEventListener('click', () => zoomBy(1.2));
  $('zoomOut').addEventListener('click', () => zoomBy(1 / 1.2));
  const resetView = () => {
    state.cam = SCENE_CAM[state.scene];
    camChips.set(state.cam, true);
    title.key = '';
    sc.view(camFor(state.cam), STILL ? 0 : 500);
    paint();
  };
  $('zoomReset').addEventListener('click', resetView);
  $('resetView').addEventListener('click', resetView);
  const fieldOf = (id, fmtFn, onInput) => kit.field($(id), { fmt: fmtFn, onInput });
  const etaField = fieldOf('etaIn', (v) => `η = ${ETA_TEXT[clamp(Math.round(v), 0, ETA_MAX)]}`, (v) => {
    leave();
    state.eta = Math.round(v);
    paint();
  });
  const betaField = fieldOf('betaIn', (v) => `β = ${fstr(F(clamp(Math.round(v), 0, 8), 8))}`, (v) => {
    leave();
    if (betaTween) betaTween.cancel?.();
    state.beta = Math.round(v);
    paint();
  });
  const rField = fieldOf('rIn', (v) => `R = ${fstr(RS[clamp(Math.round(v), 0, R_MAX)])}`, (v) => {
    leave();
    state.r = Math.round(v);
    paint();
  });
  function setLens(v) {
    state.lens = v ? 1 : 0;
    title.key = '';
    paint();
  }
  for (const id of ['lens', 'lensMirror']) $(id).addEventListener('click', () => setLens(state.lens ? 0 : 1));

  /* a tap on the stage (not a drag) inspects the organ nearest to it */
  function organSamples(m) {
    const out = [];
    const push = (o, pts) => pts.forEach((p) => out.push([o, p]));
    const R = fval(m.fold.R);
    push(0, [probePt(R), probePt(R / 2), probePt(R, R / 2), scale(PROBE_DIR, RHO_CAP)]);
    push(1, lastNet.filter((p) => p.at && norm(p.at) > 0.2).map((p) => p.at));
    push(2, [[0, 0, 0], [0, 0, RH], [0, 0, -RH], [RH, 0, 0], [-RH, 0, 0], [0, RH, 0], [0, -RH, 0], scale(needle(DOTTIE.x), RH + 0.22)]);
    push(3, sample(47, (t) => [cs(TAU * t), sn(TAU * t), 0]));
    push(4, [...CELLS.map(([a, b, c]) => scale(unit(add(add(unit(a), unit(b)), unit(c))), 1.02)), ...PRIMES.pillars.map((pl) => scale(unit(pl.v), 1.1))]);
    push(5, [...sample(35, (t) => ringA(TAU * t)), ...sample(35, (t) => ringB(TAU * t))]);
    push(6, [...range(9).map((k) => lineOn(m, k)), ...range(64).map((b) => BP(...cellXY(b >> 3, b & 7), HD)), BP(CHAIR_X, 0, CS), gateTop(m)]);
    return out;
  }
  let tap = null;
  stage.addEventListener('pointerdown', (ev) => {
    if (ev.target.closest('button, a, input, .chip')) return;
    tap = { x: ev.clientX, y: ev.clientY, t: performance.now(), id: ev.pointerId };
  });
  stage.addEventListener('pointerup', (ev) => {
    if (!tap || ev.pointerId !== tap.id || TRV.still) return;
    const moved = hypot(ev.clientX - tap.x, ev.clientY - tap.y),
      quick = performance.now() - tap.t < 600;
    tap = null;
    if (moved > 5 || !quick) return;
    const m = calc(),
      list = organSamples(m);
    const k = sc.nearest(
      ev,
      list.map(([, p]) => p),
      16
    );
    let organ = k >= 0 ? list[k][0] : null;
    if (organ == null) {
      const h = sc.hit(ev);
      if (h && h.id === 'shell') organ = 0;
      else if (h && h.id === 'window') organ = 4;
      else if (h && h.id === 'heart') organ = 2;
    }
    if (organ == null) return;
    state.sel = organ;
    paint();
  });

  /* ---------- experiment cards ---------- */
  const CARD_OF = Object.fromEntries(Object.entries(PRESETS).map(([id, p]) => [p.scene, id]));
  function applyPreset(id) {
    const p = PRESETS[id];
    stopBootPlay();
    stopAt = null;
    clock.pause();
    if (betaTween && betaTween.cancel) betaTween.cancel();
    Object.assign(state, FRESH(), p.set || {});
    state.sel = null;
    state.scene = p.scene;
    state.cam = SCENE_CAM[p.scene];
    camChips.set(state.cam, true);
    title.key = '';
    const parked = STILL || TRV.reduceMotion || booting;
    aim(600);
    clock.set(parked ? p.still : 0, true);
    state.tau = parked ? p.still : 0;
    if (!parked) {
      if (p.open) {
        state.beta = 0;
        betaTween = kit.tween(1400, (e) => {
          state.beta = 8 * e;
          paint();
        }, () => {
          state.beta = 8;
          paint();
        });
      }
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.figure && !STILL && !TRV.reduceMotion) bootAutoplay(p.still);
    paint();
  }
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  function writeNotes() {
    const n = noteOf(),
      pair = shortNotes() ? n.fig : n.long;
    notesObj[CARD_OF[state.scene]] = pair;
    idlePair[0] = '自由探索：' + pair[0];
    idlePair[1] = 'Free play: ' + pair[1];
    return pair;
  }
  writeNotes();
  const cards = kit.cards($('presets'), {
    presets: PRESETS,
    notes: notesObj,
    noteEl: $('presetNote'),
    tour: $('tour'),
    onPick: applyPreset,
    idle: idlePair
  });
  let noteKey = null;
  syncNotes = () => {
    const pair = writeNotes(),
      key = (cards.current || 'idle') + '|' + state.scene + '|' + pair.join('|');
    if (key === noteKey) return;
    noteKey = key;
    cards.mark(cards.current);
  };

  /* ---------- the amber handle: the beat τ ---------- */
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
      y = ev.clientY - b.top,
      m = calc();
    let best = clock.t,
      gap = Infinity;
    for (let k = 0; k <= 8; k++) {
      const p = sc.p(handleWorld(k, m)),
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
  const NUMBERS = {
    operator: () =>
      LEDGER.filter((_, e) => [0, 3, 6, 8].includes(e))
        .map((l) => `η = ${fstr(l.eta)}: ${fstr(l.u.P)} + ${fstr(l.u.S)}${l.match ? '' : ' ✗'}, E² + 2S = ${fstr(l.E2)} + ${fstr(l.twoS)} = ${fstr(l.sum)}`)
        .join(L('；', '; ')) + `${L('；', '; ')}Tr Ω = 1 ${LEDGER.filter((l) => same(l.u.trace, ONE)).length}/9, Φ(Φ(Ω)) = Φ(Ω) ${LEDGER.filter((l) => l.u.idem).length}/9, ${L('量子比特勾股', 'qubit Pythagoras')} ${LEDGER.filter((l) => l.qubit.ok).length}/9`,
    fold: () =>
      FOLD.map((r) => `R = ${fstr(r.R)}: ${fstr(r.radial)}${r.keepsMirror ? '' : ' ✗'}`).join(', ') +
      `${L('；', '; ')}d<sub>F</sub>²((16, 0), (16, 8)) = ${fstr(FOLD_EX.wide)} ${FOLD_EX.wideBelow ? '&lt;' : '≥'} 1/8, d<sub>F</sub>²(8, 4) = ${fstr(FOLD_EX.out)}, d<sub>F</sub>²(1/8, 1/4) = ${fstr(FOLD_EX.inn)}${L('；喉道帽从 R = 4 起', '; the throat cap from R = 4 on')} (${FOLD.filter((r) => r.inCap).map((r) => fstr(r.R)).join(', ')})`,
    net: () => `${NET.count} ${L('颗珠，倍坐标模方 4', 'pearls, doubled squared norm 4')}: ${NET.norm4}/${NET.count}; conj(a)·p ${L('落回网内', 'stays in the net')} ${NET.closed}/${NET.count * NET.count}, ${L('置换', 'permutations')} ${NET.perms}/24; κ(1, p): ${NET.shells.map(([k, n]) => `${k} × ${n}`).join(', ')}; κ ${L('保持', 'kept')} ${NET.kept}/${NET.triples}; rayKernel ${NET.ray}/${NET.pairs}; conj(a)·a = (${RECENTER.self.map(int).join(', ')}), conj(a)·p = (${RECENTER.rel.map(int).join(', ')}), ${RECENTER.nrel} = ${RECENTER.na} × ${RECENTER.np}`,
    heart: () => `x<sub>n</sub> (n = 0 … 8) ≈ ${DOTTIE.it.slice(0, 9).map((x) => kit.fix(x / DEG, 2) + '°').join(', ')}; θ* ${approx(DOTTIE.x, 6)} rad ${approx(DOTTIE.x / DEG, 4)}°${DOTTIE.bound ? L('，误差界 n = 0 … 9 成立', ', error bound holds for n = 0 … 9') : ''}; cos²θ* ${approx(DOTTIE.cos2, 4)} ≠ 1/2; ${L('提升', 'lift')} 0°/360°/720°: ${[0, 4, 8].map((k) => (PARITY[k].sign > 0 ? '+1' : '−1')).join(', ')}; 7/8 − 1/2 = ${fstr(SHARES.voucher)}, 1/2 − 3/8 = ${fstr(SHARES.net)}${SHARES.closes ? ' = 1/8' : ''}, P(η = 1) = ${fstr(SHARES.floor)}`,
    trunk: () => `${L('层', 'levels')} L = 0 … 3: ${PRIMES.cells.join(', ')} ${L('胞', 'cells')}, ${PRIMES.levels.map((l) => l.vertices).join(', ')} ${L('顶点', 'vertices')}; L = 3 ${L('范数', 'norms')} ${PRIMES.levels[3].norms.join(', ')}; ${L('点亮', 'lit')} ${PRIMES.levels.map((l) => `{${l.lit.join(', ')}}`).join(' → ')}; ${L('柱都在顶点上且取最小范数', 'pillars on vertices with least norms')} ${PRIMES.pillars.filter((p) => p.vertex && p.least).length}/6; ${REG.hex}: ${REG.diag} + ${REG.off} = 64; ${L('椅', 'chair')} ${CHAIR.count} ${L('个立方', 'cubes')}, ${CHAIR.faces} ${L('块边界方面', 'boundary squares')}; C(3, 2) − 3 = ${GRAVITON[0].binom}`,
    line: () => `s<sub>k</sub> = ${S_INT.map(vec).join(', ')}; s<sub>k</sub> × s<sub>k+1</sub> = (−1, −1, 1) ${LIVE.crossK.filter((c) => c.every((x, i) => same(x, F(M0[i])))).length}/8; β = 0: M = 0 ${LINES[0].allZero ? '✓' : '✗'}; κ<sub>k</sub> = ${LIVE.kappa.map(fstr).join(', ')}; ĝ = ${LIVE.gate.map(fstr).join(', ')}; ${L('步角之和', 'sum of step angles')} ${approx(LIVE.total / DEG, 3)}°; conj(s<sub>k</sub>)·s<sub>k+1</sub> = ${FOVEAL.map((q) => vec(q)).join(', ')}; M<sup>n</sup>(1, 0) = ${QUASI.chain.map((c) => `(${c.map(int).join(', ')})`).join(' → ')}, Tr = ${QUASI.tr}, det = ${QUASI.det}, λ ${approx(QUASI.perron, 4)}; KleinAddr64 ${REG.khex}: spin ${REG.spin}, ${L('八分', 'octant')} ${REG.octant}, ${L('生成槽', 'generators')} ${REG.live.join(', ')} ${REG.onDiag ? L('都在对角', 'all diagonal') : '✗'}`,
    anchors: () =>
      [
        `detGram3 = ${fstr(TRIAD)}`,
        `(2√2)² = ${fstr(BELL2[0])} + ${fstr(BELL2[1])}√2`,
        `kappaJetAt(1) = ⟨${JET.kappa1.map(fstr).join(', ')}⟩, η³ = ⟨${JET.cube.map(fstr).join(', ')}⟩`,
        `LPS ‖g‖² = 5 ${LPS.five}/${LPS.count}, κ = 1/5 ${LPS.fifth}/${LPS.count}`,
        `${L('引力子极化', 'graviton polarizations')} ${GRAVITON.map((g) => `D = ${g.D}: ${g.n}`).join(', ')}`,
        `Σ d₀f ${L('沿闭链', 'along the loop')} = ${LOOP.sum} (${LOOP.diffs.map(int).join(', ')})`,
        `d₂d₁e = 0 ${COCHAIN.zero}/${COCHAIN.total}`,
        `[3/2] ${L('从', 'from')} 648: ${FRAC.runs.slice(0, FRAC.haltAt + 1).join(' → ')}, ${FRAC.stable ? L('停住', 'stays') : '✗'}`,
        `[p:0] p = 1 … 8 ${CAYLEY_OK ? '✓' : '✗'}`,
        `S² + D² = ${HOLO.sum} = ${HOLO.rhs} (${L('窗口三角形', 'window triangle')}), D = ${HOLO.lineD} (${L('时间线三角形', 'timeline triangle')})`,
        `JW N = 3: ${JW.car}/${JW.N}`,
        `deletedShell = ${ORBITALS.axes.map((a) => fstr(a.deleted)).join(', ')}, fullShell = ${ORBITALS.axes.map((a) => fstr(a.full)).join(', ')}`,
        `ψ<sub>XY</sub> = (${QFRAC.xy.join(', ')}), ψ<sub>YX</sub> = (${QFRAC.yx.map(int).join(', ')}), ${QFRAC.nxy} = ${QFRAC.nyx} = 25, Step ${QFRAC.stepXY ? '✓' : '✗'}, Enabled(YX) ${QFRAC.enabledYX ? '✗' : L('否', 'no')}`,
        `A(r) ≥ 2 ${ISO.rows.filter((x) => x.floor).length}/5, A(ι(r)) = A(r) ${ISO.rows.filter((x) => x.mirror).length}/5, A(1/2) = ${fstr(ISO.min)}`
      ].join(L('；', '; '))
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
      return plain({
        scene: state.scene,
        tau: state.tau,
        eta: ETAS[m.e],
        beta: m.betaExact ? F(m.bj, 8) : null,
        R: m.fold.R,
        t: clock.t,
        max: clock.max,
        playing: clock.playing,
        preset: cards.current,
        lens: state.lens,
        cam: state.cam,
        camera: { ...sc.cam },
        sel: state.sel,
        x: m.x,
        thetaStar: DOTTIE.x,
        ledger: { P: m.led.u.P, S: m.led.u.S, diag: m.led.u.diag, off: m.led.u.off, E2: m.led.E2, twoS: m.led.twoS },
        fold: { radial: m.fold.radial, trans: m.fold.trans, cap: m.fold.cap, inCap: m.fold.inCap },
        lift: PARITY[m.k],
        line: { k: m.k, s: m.betaExact ? m.line.S[m.k] : null, cross: m.betaExact && m.k < 8 ? m.line.crossK[m.k] : null, kappa: m.line.kappa[m.k], gate: m.line.gate[m.k] },
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    ledger: () => plain(LEDGER.map(({ u, bell, ...rest }) => ({ ...rest, P: u.P, S: u.S, idem: u.idem }))),
    fold: () => plain({ rows: FOLD, examples: FOLD_EX }),
    net: () => plain({ ...NET, units: HUR, outer: OUTER, recenter: RECENTER }),
    heart: () => plain({ dottie: DOTTIE, parity: PARITY, shares: SHARES }),
    trunk: () => plain({ primes: PRIMES, reg: REG, chair: CHAIR, cells: CELLS.length }),
    line: () => plain({ s: S_INT, lines: LINES.map(({ fl, ...rest }) => rest), foveal: FOVEAL, quasi: QUASI }),
    anchors: () => plain({ triad: TRIAD, bell2: BELL2, jet: JET, lps: LPS, graviton: GRAVITON, loop: LOOP, cochain: COCHAIN, fractran: FRAC, cayley: CAYLEY, holo: HOLO, jw: JW, orbitals: ORBITALS, qfrac: QFRAC, iso: ISO }),
    presets: plain(PRESETS),
    setPreset: (id) => cards.pick(id),
    setLens: (v) => setLens(v),
    setOrgan: (o) => {
      state.sel = o;
      paint();
    },
    /** Viewport coordinates of the amber handle at the rail value v, for drag targets. */
    dragTarget: (v) => viewport(handleWorld(v, calc())),
    /** Viewport coordinates of the anchor of organ o. */
    organTarget: (o) => viewport(organAnchor(o, calc(), lastNet))
  });
  window.__MONAD64__ = PROBE;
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
