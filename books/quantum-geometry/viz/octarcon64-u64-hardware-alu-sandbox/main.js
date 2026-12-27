/* OMEGA//ALU-64 · 八分弧元 64 位硅片算术逻辑单元沙盘 · Octarcon-64 u64 hardware ALU sandbox (Chapter 38, §38.20)
   One 64-bit word, drawn twice: on the stage as a sphere of 64 cells (8 octants × 8 equal-area cells, bit b in cell
   b & 7 of octant b >> 3; raised = 1, flat = 0) and in the strip as an 8 × 8 bit array, Bit 63 top left to Bit 0
   bottom right. Four partitions of the same 64 bits, one per card, and an atlas:
     A  OmegaMask64: GR_DIAG_MASK (the 8 bits 9i) and QM_COH_MASK (the other 56); cycles LOAD, POPCNT, AND GR, AND QM,
        three delta swaps (k4 << 28, k2 << 14, k1 << 7) that transpose the board (bit 7 → 35 → 49 → 56), XOR with Rᵀ;
     B  KleinAddr64: [63] parity, [62:60] octant, ten 6-bit generations (thirty 2-bit midpoint digits); three cycles
        count the 00 digits (fish-eyes): t = x | x >> 1, z = ~t & 0x0555…, POPCNT; the throat zoom shifts the
        generations up by 6, appends 010101 and flips [63], twice: kWord0 → kWord1 → kWord2;
     C  PrimeSWAR64: six 9-bit exponent lanes for 2, 3, 5, 7, 11, 13 with guard bits at 9, 19, …, 59 and a 4-bit step
        counter [63:60]; the FRACTRAN rule 65/6 is tested by one subtraction against the set guards;
     D  Spinor64: four signed 16-bit lanes [w:x:y:z]; the rail is the generation g, the lanes are multiplied by 2^g, and
        the f64 far field (2^k + 1) − 2^k at k = 6g is computed in real double precision next to the integer path.
   Words are BigInt; fractions are pairs of big integers [p, q], q > 0. Colours come from TRV.palette at every frame:
   violet, cyan, magenta and ink on the stage; amber only for the current cycle, the chosen bit and the handle.
   Read-only probe: window.__ALU64__ (also window.__viz). */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const $ = (id) => document.getElementById(id);
  const STILL = TRV.still || new URLSearchParams(location.search).get('still') === '1';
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
  const norm = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => {
    const n = norm(a);
    return n > 1e-12 ? scale(a, 1 / n) : [0, 0, 1];
  };
  const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const bigText = (_, v) => (typeof v === 'bigint' ? String(v) : v);

  /* ---------- exact numbers ---------- */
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
  const same = (a, b) => cmp(a, b) === 0;
  const int = (n) => String(n).replace('-', '−');
  const fstr = ([p, q]) => int(p) + (q === 1n ? '' : '/' + q);

  /* ---------- 64-bit words ---------- */
  const U64 = (1n << 64n) - 1n;
  const bitOf = (w, b) => Number((w >> BigInt(b)) & 1n);
  const pc = (w) => {
    let c = 0;
    w &= U64;
    while (w) {
      w &= w - 1n;
      c++;
    }
    return c;
  };
  const hex = (w) => '0x' + (w & U64).toString(16).toUpperCase().padStart(16, '0');
  const shl = (w, n) => (w << BigInt(n)) & U64;
  const shr = (w, n) => (w & U64) >> BigInt(n);
  const not = (w) => ~w & U64;
  const bitsOf = (w) => range(64).filter((b) => bitOf(w, b));
  const B1 = (b) => 1n << BigInt(b);

  /* ---------- mode A: OmegaMask64 ---------- */
  const GR = 0x8040201008040201n,
    QM = 0x7fbfdfeff7fbfdfen;
  const K4 = 0x0f0f0f0f00000000n,
    K2 = 0x3333000033330000n,
    K1 = 0x5500550055005500n;
  const SWAPS = [
    [K4, 28, 'k4 = 0x0F0F0F0F00000000'],
    [K2, 14, 'k2 = 0x3333000033330000'],
    [K1, 7, 'k1 = 0x5500550055005500']
  ];
  const dswap = (x, k, s) => {
    const t = k & (x ^ shl(x, s));
    return (x ^ t ^ shr(t, s)) & U64;
  };
  const transpose = (x) => SWAPS.reduce((w, [k, s]) => dswap(w, k, s), x);
  const tpos = (b) => 8 * (b & 7) + (b >> 3);
  /** Where a single bit goes in each of the three delta swaps. */
  const pathOf = (b) => {
    const out = [b];
    let w = B1(b);
    for (const [k, s] of SWAPS) {
      w = dswap(w, k, s);
      out.push(bitsOf(w)[0]);
    }
    return out;
  };
  const TRACK = pathOf(7);
  function pipeA(R) {
    const s1 = dswap(R, ...SWAPS[0].slice(0, 2)),
      s2 = dswap(s1, ...SWAPS[1].slice(0, 2)),
      s3 = dswap(s2, ...SWAPS[2].slice(0, 2));
    const RT = s3;
    return [
      { op: 'LOAD', w: R, hot: 0n },
      { op: 'POPCNT', w: R, hot: 0n },
      { op: 'AND GR_DIAG', w: R & GR, hot: R & QM },
      { op: 'AND QM_COH', w: R & QM, hot: R & GR },
      { op: 'Δ-swap 28', w: s1, hot: s1 ^ R, track: TRACK[1], from: TRACK[0] },
      { op: 'Δ-swap 14', w: s2, hot: s2 ^ s1, track: TRACK[2], from: TRACK[1] },
      { op: 'Δ-swap 7', w: s3, hot: s3 ^ s2, track: TRACK[3], from: TRACK[2] },
      { op: 'XOR Rᵀ', w: R ^ RT, hot: R ^ RT }
    ].map((s, c) => ({ ...s, c }));
  }
  const factsA = (R) => {
    const RT = transpose(R);
    return { R, RT, count: pc(R), gr: pc(R & GR), qm: pc(R & QM), sym: RT === R, asym: pc(R ^ RT), idem: ((R & GR) & GR) === (R & GR), cover: ((R & GR) | (R & QM)) === R };
  };

  /* ---------- mode B: KleinAddr64 ---------- */
  const GENMASK = (1n << 60n) - 1n,
    M55 = 0x0555555555555555n,
    TOP = 1n << 63n,
    APPEND = 0b010101n;
  const parityOf = (w) => bitOf(w, 63),
    octantOf = (w) => Number(shr(w, 60) & 7n),
    gensOf = (w) => range(10).map((i) => Number(shr(w, 54 - 6 * i) & 63n));
  const zoomShift = (w) => (w & ~GENMASK & U64) | (shl(w & GENMASK, 6) & GENMASK) | APPEND;
  function pipeB(K0) {
    const t = K0 | shr(K0, 1),
      z = not(t) & M55,
      a1 = zoomShift(K0),
      k1 = a1 ^ TOP,
      a2 = zoomShift(k1),
      k2 = a2 ^ TOP;
    return [
      { op: 'LOAD kWord0', w: K0, hot: 0n, addr: K0 },
      { op: 't = x | x ≫ 1', w: t, hot: t ^ K0, addr: K0 },
      { op: 'z = ~t & 0x0555…', w: z, hot: z, addr: K0 },
      { op: 'POPCNT z', w: z, hot: z, addr: K0 },
      { op: 'SHL 6 · OR 21', w: a1, hot: a1 ^ K0, addr: a1 },
      { op: 'XOR [63]', w: k1, hot: TOP, addr: k1 },
      { op: 'SHL 6 · OR 21', w: a2, hot: a2 ^ k1, addr: a2 },
      { op: 'XOR [63]', w: k2, hot: TOP, addr: k2 }
    ].map((s, c) => ({ ...s, c, n0: pc(z), k1, k2 }));
  }

  /* ---------- mode C: PrimeSWAR64 ---------- */
  const PRIMES = [2n, 3n, 5n, 7n, 11n, 13n];
  const GUARD = 0x0802008020080200n,
    LANES = not(GUARD) & GENMASK,
    NIB = 0xfn << 60n;
  const enc = (n) => {
    let w = 0n;
    PRIMES.forEach((p, k) => {
      let e = 0n;
      while (n % p === 0n) {
        n /= p;
        e++;
      }
      w |= e << BigInt(10 * k);
    });
    return n === 1n ? w : null;
  };
  const exps = (w) => PRIMES.map((_, k) => Number(shr(w, 10 * k) & 0x1ffn));
  const valueOf = (w) => exps(w).reduce((n, e, k) => n * PRIMES[k] ** BigInt(e), 1n);
  const RULE = { num: 65n, den: 6n };
  const D6 = enc(RULE.den),
    N65 = enc(RULE.num);
  /** One FRACTRAN step of [65/6] in the register: OR the guards, subtract the exponents of 6 and see whether every guard
      survived; if so, clear the guards, add the exponents of 65 and count the step in [63:60]. */
  function swarStep(x) {
    const g = x | GUARD,
      t = (g - D6) & U64,
      hit = (t & GUARD) === GUARD,
      steps = shr(x, 60) & 0xfn;
    const sum = (t & LANES) + N65;
    const next = hit ? (sum & LANES) | (((steps + 1n) & 0xfn) << 60n) : x;
    return { g, t, hit, next, lost: GUARD & not(t), overflow: hit && (sum & GUARD) !== 0n };
  }
  const SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  /** A mode-C integer: in decimal below 10¹², otherwise as its exact product of the six lane primes (2²·3·5⁵¹¹). */
  function fmtN(n) {
    if (n < 10n ** 12n) return String(n);
    const parts = [];
    PRIMES.forEach((p) => {
      let e = 0;
      while (n % p === 0n) {
        n /= p;
        e++;
      }
      if (e) parts.push(String(p) + (e > 1 ? [...String(e)].map((d) => SUPD[d]).join('') : ''));
    });
    if (n !== 1n) parts.push(String(n));
    return parts.join('·');
  }
  /** The two cycles of [65/6]. exact1, exact2: the exact FRACTRAN products of each step on the word it read; ov1, ov2:
      a 9-bit exponent lane passed 511 in that step, so the stored word wrapped and differs from the exact product. */
  function pipeC(W) {
    const x0 = W & (LANES | NIB),
      s1 = swarStep(x0),
      x3 = s1.next,
      s2 = swarStep(x3),
      x6 = s2.next;
    const n0 = valueOf(x0),
      n1 = valueOf(x3),
      n2 = valueOf(x6);
    const ov1 = s1.overflow,
      ov2 = s2.overflow,
      exact1 = s1.hit ? (n0 * RULE.num) / RULE.den : n0,
      exact2 = s2.hit ? (n1 * RULE.num) / RULE.den : n1;
    return [
      { op: 'LOAD', w: W, hot: 0n },
      { op: 'OR GUARD', w: s1.g, hot: GUARD & not(W) },
      { op: 'SUB 6', w: s1.t, hot: s1.t ^ s1.g, hit: s1.hit, lost: s1.lost },
      { op: s1.hit ? 'ADD 65' : 'HALT', w: x3, hot: x3 ^ x0 },
      { op: 'OR GUARD', w: s2.g, hot: GUARD & not(x3) },
      { op: 'SUB 6', w: s2.t, hot: s2.t ^ s2.g, hit: s2.hit, lost: s2.lost },
      { op: s2.hit ? 'ADD 65' : 'HALT', w: x6, hot: x6 ^ x3 }
    ].map((s, c) => ({ ...s, c, hit1: s1.hit, hit2: s2.hit, lost2: s2.lost, n0, n1, n2, ov1, ov2, exact1, exact2, overflow: ov1 || ov2, scalar1: n0 % RULE.den === 0n, scalar2: n1 % RULE.den === 0n }));
  }

  /* ---------- mode D: Spinor64 and the f64 far field ---------- */
  const lane16 = (w, k) => {
    const v = Number(shr(w, 16 * k) & 0xffffn);
    return v >= 0x8000 ? v - 0x10000 : v;
  };
  /** [w:x:y:z] from the lanes 3 (bits 63…48), 2, 1, 0. */
  const spinorOf = (w) => [3, 2, 1, 0].map((k) => lane16(w, k));
  const wordOf = (v) => v.reduce((w, c, i) => w | ((BigInt(c) & 0xffffn) << BigInt(16 * (3 - i))), 0n);
  const PARTNER = [1, 0, 4, 2];
  const qmulN = ([a1, b1, c1, d1], [a2, b2, c2, d2]) => [a1 * a2 - b1 * b2 - c1 * c2 - d1 * d2, a1 * b2 + b1 * a2 + c1 * d2 - d1 * c2, a1 * c2 - b1 * d2 + c1 * a2 + d1 * b2, a1 * d2 + b1 * c2 - c1 * b2 + d1 * a2];
  const G_MAX = 10;
  /** The f64 far field at k: (2^k + 1) − 2^k in real double precision, next to the BigInt result. */
  const farField = (k) => {
    const x = 2 ** k;
    return { k, f64: x + 1 - x, exact: (2n ** BigInt(k) + 1n) - 2n ** BigInt(k), mantissaLeft: 52 - k };
  };
  /** quarterDepth(c, d, p, q): from d·p·4, multiply by 4 until the bound exceeds c·q (fuel c·q), as in Lean. */
  function quarterDepth(c, d, p, q) {
    const num = c * q;
    let bound = d * p * 4n,
      n = 0n;
    while (n < num && !(num < bound)) {
      bound *= 4n;
      n++;
    }
    return n;
  }
  /** A signed 16-bit lane holds −32768 … 32767 (two's complement: one more negative value than positive). */
  const fitsI16 = (v) => v >= -32768 && v <= 32767;
  function pipeD(W, g) {
    const A = spinorOf(W),
      scaleK = 2 ** g,
      fits = A.every((c) => fitsI16(c * scaleK)),
      Ag = fits ? A.map((c) => c * scaleK) : A;
    const inner = Ag.reduce((s, c, i) => s + c * PARTNER[i], 0);
    const conjA = [Ag[0], -Ag[1], -Ag[2], -Ag[3]];
    const prod = qmulN(conjA, PARTNER);
    const k = 6 * g;
    const n2 = Ag.reduce((s, c) => s + c * c, 0);
    const kappa = n2 ? frac(BigInt(Ag[0] * Ag[0]), BigInt(n2)) : null;
    const kappa0 = A.reduce((s, c) => s + c * c, 0) ? frac(BigInt(A[0] * A[0]), BigInt(A.reduce((s, c) => s + c * c, 0))) : null;
    const prev = g > 0 && A.every((c) => fitsI16(c * 2 ** (g - 1))) ? wordOf(A.map((c) => c * 2 ** (g - 1))) : wordOf(Ag);
    return { g, A, Ag, fits, w: wordOf(Ag), inner, prod, bound: 4 * 2 ** 30, far: farField(k), qd: Number(quarterDepth(2n ** BigInt(k), 1n, 1n, 1n)), kappa, kappaKept: kappa && kappa0 ? same(kappa, kappa0) : true, hot: wordOf(Ag) ^ prev };
  }

  /* ---------- partitions: the role of every bit in every mode ---------- */
  const ROLE_CLASS = { vi: 'r-vi', cy: 'r-cy', mg: 'r-mg', ik: 'r-ik', dm: 'r-dm' };
  function roleOf(mode, b) {
    switch (mode) {
      case 'A':
        return b % 9 === 0 ? { role: 'vi', field: 'GR' } : { role: 'cy', field: 'QM' };
      case 'B':
        if (b === 63) return { role: 'mg', field: '[63]' };
        if (b >= 60) return { role: 'vi', field: '[62:60]' };
        return { role: (10 - Math.floor(b / 6)) % 2 ? 'cy' : 'dm', field: `g${10 - Math.floor(b / 6)}` };
      case 'C':
        if (b >= 60) return { role: 'dm', field: '[63:60]' };
        if (b % 10 === 9) return { role: 'vi', field: `guard ${b}` };
        return { role: Math.floor(b / 10) % 2 ? 'dm' : 'cy', field: `e${PRIMES[Math.floor(b / 10)]}` };
      default: {
        const lane = Math.floor(b / 16);
        return { role: lane === 3 ? 'vi' : lane === 1 ? 'dm' : 'cy', field: 'zyxw'[lane] };
      }
    }
  }
  const PARTS = {
    A: { sum: '8 + 56 = 64', fields: [8, 56] },
    B: { sum: '1 + 3 + 10 × 6 = 64', fields: [1, 3, 60] },
    C: { sum: '6 × (9 + 1) + 4 = 64', fields: [54, 6, 4] },
    D: { sum: '4 × 16 = 64', fields: [16, 16, 16, 16] }
  };
  const PART_OK = Object.fromEntries(Object.entries(PARTS).map(([k, p]) => [k, p.fields.reduce((a, b) => a + b, 0) === 64 && range(64).every((b) => roleOf(k, b).field)]));
  /** The bits coupled to bit b in a mode: the transposed slot, the generation, the lane with its guard, the lane. */
  function matesOf(mode, b) {
    switch (mode) {
      case 'A':
        return tpos(b) === b ? [] : [tpos(b)];
      case 'B':
        if (b >= 60) return range(4).map((i) => 60 + i).filter((x) => x !== b);
        return range(6).map((i) => 6 * Math.floor(b / 6) + i).filter((x) => x !== b);
      case 'C':
        if (b >= 60) return [60, 61, 62, 63].filter((x) => x !== b);
        return range(10).map((i) => 10 * Math.floor(b / 10) + i).filter((x) => x !== b);
      default:
        return range(16).map((i) => 16 * Math.floor(b / 16) + i).filter((x) => x !== b);
    }
  }

  /* ---------- the instances of the evidence boxes ---------- */
  const jmul = (a, b) => [times(a[0], b[0]), plus(times(a[0], b[1]), times(a[1], b[0])), plus(plus(times(a[0], b[2]), times(a[1], b[1])), times(a[2], b[0]))];
  function jinv(a) {
    const i0 = quo(ONE, a[0]),
      u1 = times(a[1], i0),
      u2 = times(a[2], i0);
    return [i0, minus(ZERO, times(i0, u1)), times(i0, minus(times(u1, u1), u2))];
  }
  const JET = { kappa1: jinv([TWO, TWO, ONE]), cube: jmul(jmul([ZERO, ONE, ZERO], [ZERO, ONE, ZERO]), [ZERO, ONE, ZERO]) };
  const qdot = (a, b) => a.reduce((s, x, i) => s + BigInt(x) * BigInt(b[i]), 0n);
  const kq = (a, b) => frac(qdot(a, b) ** 2n, qdot(a, a) * qdot(b, b));
  const TRIAD = minus(minus(minus(plus(ONE, times(TWO, frac(qdot([1, 0, 0, 0], [1, 1, 0, 0]) * qdot([1, 1, 0, 0], [1, 0, 1, 0]) * qdot([1, 0, 1, 0], [1, 0, 0, 0]), qdot([1, 0, 0, 0], [1, 0, 0, 0]) * qdot([1, 1, 0, 0], [1, 1, 0, 0]) * qdot([1, 0, 1, 0], [1, 0, 1, 0])))), kq([1, 0, 0, 0], [1, 1, 0, 0])), kq([1, 1, 0, 0], [1, 0, 1, 0])), kq([1, 0, 1, 0], [1, 0, 0, 0]));
  /** The six norm-five generators, written into the i16 lanes and read back. */
  const GENS = [
    ['iPos', [1, 2, 0, 0], [0, 1, 0, 2], 'iNeg'],
    ['iNeg', [1, -2, 0, 0], [1, 0, 2, 0], 'iPos'],
    ['jPos', [1, 0, 2, 0], [1, 3, 1, 2], 'jNeg'],
    ['jNeg', [1, 0, -2, 0], [1, 2, 1, 3], 'jPos'],
    ['kPos', [1, 0, 0, 2], [1, 4, 1, 4], 'kNeg'],
    ['kNeg', [1, 0, 0, -2], [1, 1, 1, 1], 'kPos']
  ];
  const LPS = GENS.map(([name, q]) => {
    const back = spinorOf(wordOf(q)),
      n2 = back.reduce((s, c) => s + c * c, 0);
    return { name, word: wordOf(q), n2, kappa: frac(BigInt(back[0] * back[0]), BigInt(n2)) };
  });
  const m5 = (x) => ((x % 5) + 5) % 5;
  const split5 = ([w, x, y, z]) => [m5(w + 2 * x), m5(y + 2 * z), m5(2 * z - y), m5(w - 2 * x)];
  const outer5 = ([u, v, s, t]) => [m5(u * s), m5(u * t), m5(v * s), m5(v * t)];
  const mul5 = ([a, b, c, d], [e, f, g, h]) => [m5(a * e + b * g), m5(a * f + b * h), m5(c * e + d * g), m5(c * f + d * h)];
  const MOD5 = (() => {
    const rank1 = GENS.filter(([, q, f]) => split5(q).join() === outer5(f).join() && split5(q).some((x) => x)).length;
    let zero = 0,
      opposite = 0;
    for (const [n1, q1, , o1] of GENS)
      for (const [n2, q2] of GENS) {
        const z = mul5(split5(q1), split5(q2)).every((x) => x === 0);
        if (z) zero++;
        if (z === (o1 === n2)) opposite++;
      }
    return { rank1, zero, agree: opposite, pairs: GENS.length ** 2 };
  })();
  /** The register test of [65/6] against division, for every n ≤ 4000 whose primes are among 2 … 13. */
  const SWAR_CHECK = (() => {
    let tested = 0,
      agree = 0;
    for (let n = 1n; n <= 4000n; n++) {
      const w = enc(n);
      if (w === null) continue;
      tested++;
      if (swarStep(w).hit === (n % 6n === 0n)) agree++;
    }
    return { tested, agree };
  })();
  const kappaPQ = (p, q) => frac(q * q, p * p + q * q),
    spreadPQ = (p, q) => frac(p * p, p * p + q * q),
    cayleyX = (p, q) => frac(q * q - p * p, p * p + q * q),
    cayleyY = (p, q) => frac(2n * p * q, p * p + q * q);
  const CIRCLE = { x: cayleyX(1n, 2n), y: cayleyY(1n, 2n), unit: same(plus(sq(cayleyX(1n, 2n)), sq(cayleyY(1n, 2n))), ONE), k: kappaPQ(1n, 3n), s: spreadPQ(1n, 3n), anti: [kappaPQ(5n, 0n), spreadPQ(5n, 0n), cayleyX(5n, 0n), cayleyY(5n, 0n)] };
  const SCALE = range(G_MAX + 1).every((g) => same(kappaPQ(2n ** BigInt(g), 3n * 2n ** BigInt(g)), kappaPQ(1n, 3n)));
  /** The dual charts for u = a/d, v = b/e: the stereographic lifts, their product, the two denominators and the output. */
  const qmulB = ([a1, b1, c1, d1], [a2, b2, c2, d2]) => [a1 * a2 - b1 * b2 - c1 * c2 - d1 * d2, a1 * b2 + b1 * a2 + c1 * d2 - d1 * c2, a1 * c2 - b1 * d2 + c1 * a2 + d1 * b2, a1 * d2 + b1 * c2 - c1 * b2 + d1 * a2];
  const lift = (v, d) => {
    const s = v.reduce((t, x) => t + x * x, 0n);
    return { num: [d * d - s, 2n * d * v[0], 2n * d * v[1], 2n * d * v[2]], r: d * d + s };
  };
  function dualChart(u, du, v, dv) {
    const a = lift(u, du),
      b = lift(v, dv),
      num = qmulB(a.num, b.num),
      r = a.r * b.r,
      w = num[0];
    const plusD = frac(r + w, 2n * r),
      minusD = frac(r - w, 2n * r);
    const sgn = w < 0n ? -1n : 1n,
      den = r + babs(w),
      out = num.slice(1).map((x) => frac(sgn * x, den));
    return { num, r, plusD, minusD, sum: plus(plusD, minusD), half: cmp(plusD, F(1, 2)) >= 0 || cmp(minusD, F(1, 2)) >= 0, out, n2: out.reduce((s, x) => plus(s, sq(x)), ZERO) };
  }
  const CHARTS = [dualChart([1n, 0n, 0n], 4n, [4n, 0n, 0n], 1n), dualChart([1n, 0n, 0n], 1n, [3n, 0n, 0n], 1n)];
  /** Minkowski N(x) = x₀² − (x₁² + x₂² + x₃²), the inversion and the special conformal map, in fractions. */
  const mink = (a, b) => minus(times(a[0], b[0]), plus(plus(times(a[1], b[1]), times(a[2], b[2])), times(a[3], b[3])));
  const inv4 = (x) => x.map((c) => quo(c, mink(x, x)));
  const CONF = (() => {
    const x = [F(2), F(1), F(0), F(0)],
      b = [F(0), F(1), F(0), F(0)];
    const ix = inv4(x),
      iix = inv4(ix);
    const den = plus(plus(ONE, times(TWO, mink(b, x))), times(mink(b, b), mink(x, x)));
    const sct = x.map((c, i) => quo(plus(c, times(mink(x, x), b[i])), den));
    const via = inv4(ix.map((c, i) => plus(c, b[i])));
    return { x, ix, back: iix.every((c, i) => same(c, x[i])), nInv: mink(ix, ix), sct, via, agree: sct.every((c, i) => same(c, via[i])) };
  })();
  const QD = range(G_MAX + 1).map((g) => {
    const c = 2n ** BigInt(6 * g),
      n = quarterDepth(c, 1n, 1n, 1n);
    return { g, n: Number(n), sound: c < 4n ** (n + 1n), least: n === 0n || !(c < 4n ** n) };
  });
  /** The fourth phase on the shell a² + b² = 25 at (3, 4) and (4, 3). */
  const SHELL = [
    [3n, 4n],
    [4n, 3n]
  ].map(([a, b]) => ({ a, b, measured: frac(4n * a * b * (a * a - b * b), 625n), horizontal: frac(a ** 4n - 6n * a * a * b * b + b ** 4n, 625n) }));
  const NAN_COUNT = 2n * (2n ** 52n - 1n);

  /* ---------- state, rails and cards ---------- */
  const MODES = ['A', 'B', 'C', 'D'];
  const DEFAULT_WORD = { A: 0x8f4323130f0fffffn, B: 0x3018555555555555n, C: enc(12n), D: wordOf([1, 3, -2, 1]) };
  const RAILVAR = { A: 'cA', B: 'cB', C: 'cC', D: 'g', atlas: 'm' };
  const RAILS = { A: { max: 7, rate: 1.3 }, B: { max: 7, rate: 1.3 }, C: { max: 6, rate: 1.2 }, D: { max: G_MAX, rate: 2 }, atlas: { max: 3, rate: 0.9 } };
  const FRESH = () => ({ cA: 6, cB: 7, cC: 5, g: 9, m: 3 });
  const state = { scene: 'A', ...FRESH(), words: { ...DEFAULT_WORD }, lens: 0, cam: 'panorama', sel: null };
  const PRESETS = {
    'omegamask64-world-operator-bitboard': { scene: 'A', still: 6 },
    'kleinaddr64-ten-generation-throat-zoom': { scene: 'B', still: 7 },
    'primeswar64-six-prime-single-cycle-alu': { scene: 'C', still: 5 },
    'spinor64-overflow-free-vs-ieee754-f64': { scene: 'D', still: 9 },
    'four-mode-u64-silicon-isomorphism-atlas': { scene: 'atlas', still: 3 }
  };
  const DEFAULT = 'omegamask64-world-operator-bitboard',
    COVER = 'four-mode-u64-silicon-isomorphism-atlas';
  const modeOf = () => (state.scene === 'atlas' ? MODES[clamp(Math.round(state.m), 0, 3)] : state.scene);
  /** The word, the step and the facts of a mode at the current rail. */
  function frameOf(mode, s = state) {
    const W = s.words[mode];
    if (mode === 'A') {
      const steps = pipeA(W),
        c = clamp(Math.round(s.cA), 0, 7);
      return { mode, W, steps, step: steps[c], c, facts: factsA(W) };
    }
    if (mode === 'B') {
      const steps = pipeB(W),
        c = clamp(Math.round(s.cB), 0, 7);
      return { mode, W, steps, step: steps[c], c };
    }
    if (mode === 'C') {
      const steps = pipeC(W),
        c = clamp(Math.round(s.cC), 0, 6);
      return { mode, W, steps, step: steps[c], c };
    }
    const g = clamp(Math.round(s.g), 0, G_MAX),
      d = pipeD(W, g);
    return { mode, W, step: { op: `g = ${g}`, w: d.w, hot: d.hot, c: g }, c: g, d };
  }
  const calc = () => {
    const mode = modeOf(),
      fr = frameOf(mode);
    const atlasFrames = state.scene === 'atlas' ? MODES.map((md) => frameOf(md, { ...state, cA: 0, cB: 0, cC: 0, g: 6 })) : null;
    return { mode, fr, atlasFrames, far: state.scene === 'D' ? fr.d.far : farField(36) };
  };

  /* ---------- the stage ---------- */
  const stage = $('stage'),
    handle = $('stageHandle');
  const CAMS = {
    one: { panorama: [-0.5, 0.36], side: [-0.5, 0.04], above: [-0.5, 1.25] },
    atlas: { panorama: [0, 0.18], side: [0, 0.02], above: [0, 1.15] }
  };
  const camKey = () => (state.scene === 'atlas' ? 'atlas' : 'one');
  /** The base view of the scene: mode B turns to face the octant its loaded word addresses. */
  const baseCam = (name = 'panorama') => {
    const v = CAMS[camKey()][name] || CAMS[camKey()].panorama;
    if (state.scene !== 'B' || name === 'above') return v;
    const o = octantOf(state.words.B),
      d = unit([o & 1 ? -1 : 1, o & 2 ? -1 : 1, o & 4 ? -1 : 1]);
    return [Math.atan2(-d[0], -d[1]), name === 'side' ? 0.04 : clamp(Math.asin(d[2]) * 0.75, -0.7, 0.7)];
  };
  const camFor = (name) => [...baseCam(name), 1];
  const START = CAMS.one.panorama;
  const opts = { canvas: $('cv'), yaw: START[0], pitch: START[1], radius: 0.3, wheel: false, onChange: () => paint() };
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
  const tube = (key, pts, color, r, alpha = 1, glow = 0.3) => alpha > 0.01 && pts.length > 1 && sc.tube(alpha < 0.99 ? key + '~' : key, pts, { color, r, glow, occlude: false, pick: false, alpha });
  const surf = (key, f, s) => sc.surface(key, f, { pick: false, occlude: true, ...s });
  const weight = () => (state.lens ? { exact: 0.72, model: 1 } : { exact: 1, model: 0.72 });

  /* the cells: octant o = b >> 3 (signs of x, y, z from its bits), cell j = b & 7: band j >> 1 of |z| (from the pole),
     half j & 1 of the 90° of longitude */
  const QUAD = (o) => {
    const sx = o & 1 ? -1 : 1,
      sy = o & 2 ? -1 : 1;
    return sx > 0 && sy > 0 ? 0 : sx < 0 && sy > 0 ? PI / 2 : sx < 0 && sy < 0 ? PI : 1.5 * PI;
  };
  const CELL = range(64).map((b) => {
    const o = b >> 3,
      j = b & 7,
      sz = o & 4 ? -1 : 1,
      band = j >> 1,
      half = j & 1;
    const l0 = QUAD(o) + (half * PI) / 4;
    return { b, o, j, sz, l0, l1: l0 + PI / 4, z0: 1 - (band + 1) / 4, z1: 1 - band / 4 };
  });
  const spt = (lon, az, sz, r) => {
    const rho = Math.sqrt(Math.max(0, 1 - az * az));
    return [r * rho * cs(lon), r * rho * sn(lon), r * sz * az];
  };
  const LIFT1 = 0.13,
    LIFT0 = 0.022;
  const cellTop = (b, on, c = [0, 0, 0], k = 1) => {
    const e = CELL[b];
    return add(c, spt((e.l0 + e.l1) / 2, (e.z0 + e.z1) / 2, e.sz, k * (1 + (on ? LIFT1 : LIFT0) + 0.005)));
  };
  /** The 64 cells of a word as one mesh: each a curved tile, raised and inset less when its bit is 1. */
  function cellsMesh(word, mode, c = [0, 0, 0], k = 1, hotMask = 0n) {
    const vertices = [],
      faces = [],
      colors = [];
    const N = 3;
    for (const e of CELL) {
      const on = bitOf(word, e.b),
        col = P[{ vi: 'violet', cy: 'cyan', mg: 'magenta', ik: 'ink', dm: 'dim' }[roleOf(mode, e.b).role]];
      const inset = on ? 0.08 : 0.2,
        dl = (e.l1 - e.l0) * inset,
        dz = (e.z1 - e.z0) * inset;
      const la = e.l0 + dl,
        lb = e.l1 - dl,
        za = e.z0 + dz,
        zb = e.z1 - dz;
      const rt = k * (1 + (on ? LIFT1 : LIFT0)),
        rb = k * 0.995;
      const grid = (r) => range(N + 1).map((i) => range(N + 1).map((jj) => add(c, spt(lerp(la, lb, i / N), lerp(za, zb, jj / N), e.sz, r))));
      const top = grid(rt),
        bot = grid(rb);
      const idx = (pt) => vertices.push(pt) - 1;
      const T = top.map((row) => row.map(idx)),
        Bt = bot.map((row) => row.map(idx));
      const color = (hotMask >> BigInt(e.b)) & 1n && !on ? P.magenta : col;
      for (let i = 0; i < N; i++)
        for (let jj = 0; jj < N; jj++) {
          faces.push([T[i][jj], T[i + 1][jj], T[i + 1][jj + 1], T[i][jj + 1]]);
          colors.push(color);
        }
      const edge = (a, b2) => {
        faces.push([a[0], a[1], b2[1], b2[0]]);
        colors.push(color);
      };
      for (let i = 0; i < N; i++) {
        edge([T[i][0], T[i + 1][0]], [Bt[i][0], Bt[i + 1][0]]);
        edge([T[i][N], T[i + 1][N]], [Bt[i][N], Bt[i + 1][N]]);
        edge([T[0][i], T[0][i + 1]], [Bt[0][i], Bt[0][i + 1]]);
        edge([T[N][i], T[N][i + 1]], [Bt[N][i], Bt[N][i + 1]]);
      }
    }
    return { mesh: { vertices, faces }, colors };
  }
  function drawSphere(key, word, mode, c = [0, 0, 0], k = 1, hotMask = 0n) {
    surf(key + 'core', (u, v) => add(c, [k * 0.99 * sn(v) * cs(u), k * 0.99 * sn(v) * sn(u), k * 0.99 * cs(v)]), { u: [0, TAU], v: [0, PI], nu: 48, nv: 24, color: P.faint });
    const { mesh, colors } = cellsMesh(word, mode, c, k, hotMask);
    sc.poly(key + 'cells', mesh, { colors, edges: false, pick: false, occlude: true });
    // the three planes that bound the octants
    for (const n of [[0, 0, 1], [1, 0, 0], [0, 1, 0]]) sc.circle(c, n, k * 1.003, { color: P.ink, width: 1, alpha: 0.5, back: 0.12 });
  }
  /** An arc over the sphere from the top of cell a to the top of cell b. */
  function arcPts(a, b, word, c = [0, 0, 0], k = 1, lift = 0.2) {
    const pa = sub(cellTop(a, bitOf(word, a), c, k), c),
      pb = sub(cellTop(b, bitOf(word, b), c, k), c);
    const ua = unit(pa),
      ub = unit(pb),
      om = Math.acos(clamp(dot(ua, ub), -1, 1));
    return sample(24, (t) => {
      const dir = om < 1e-6 ? ua : add(scale(ua, sn((1 - t) * om) / sn(om)), scale(ub, sn(t * om) / sn(om)));
      return add(c, scale(unit(dir), lerp(norm(pa), norm(pb), t) + lift * k * (0.4 + om / PI) * sn(PI * t)));
    });
  }
  /* the rail as a dial in front of the sphere: a straight ruler along the first screen axis */
  /** The dial of the rail: a straight ruler in front of and below the sphere, square to the base view of the scene. */
  const rulerAt = (t, max) => {
    const y0 = baseCam()[0];
    return add(add(scale([-sn(y0), -cs(y0), 0], 0.92), [0, 0, -1.08]), scale([cs(y0), -sn(y0), 0], (clamp(t, 0, max) / max - 0.5) * 1.9));
  };
  const ATLAS_C = [
    [-0.7, 0, 0.7],
    [0.7, 0, 0.7],
    [-0.7, 0, -0.7],
    [0.7, 0, -0.7]
  ];
  const AK = 0.6;
  const atlasRulerAt = (t) => [lerp(-1.0, 1.0, clamp(t, 0, 3) / 3), -0.3, -1.5];

  /* mode B: the nested triangles of the address in its octant (midpoint splits, children middle, a, b, c) */
  const splitTri = ([a, b, c]) => {
    const ab = unit(add(a, b)),
      bc = unit(add(b, c)),
      ca = unit(add(c, a));
    return [
      [ab, bc, ca],
      [a, ab, ca],
      [b, bc, ab],
      [c, ca, bc]
    ];
  };
  function addressChain(w, levels = 6) {
    const o = octantOf(w),
      sx = o & 1 ? -1 : 1,
      sy = o & 2 ? -1 : 1,
      sz = o & 4 ? -1 : 1;
    let tri = [
      [sx, 0, 0],
      [0, sy, 0],
      [0, 0, sz]
    ];
    const chain = [{ tri, digit: null }];
    for (let i = 0; i < levels; i++) {
      const d = Number(shr(w, 58 - 2 * i) & 3n);
      tri = splitTri(tri)[d];
      chain.push({ tri, digit: d });
    }
    return { o, chain };
  }

  function drawOne(m) {
    const { mode, fr } = m,
      st = fr.step,
      w = weight();
    drawSphere('one', st.w, mode, [0, 0, 0], 1, st.hot);
    if (mode === 'A') {
      // coherence arcs between (i, j) and (j, i): cyan when both are set, magenta when only one is
      for (let i = 0; i < 8; i++)
        for (let j = i + 1; j < 8; j++) {
          const a = 8 * i + j,
            b = 8 * j + i,
            ba = bitOf(st.w, a),
            bb = bitOf(st.w, b);
          if (!ba && !bb) continue;
          tube(`co${a}`, arcPts(a, b, st.w), ba && bb ? P.cyan : P.magenta, 0.0065, (ba && bb ? 0.85 : 0.6) * w.exact + 0.1, 0.35);
        }
      if (st.track != null) tube('track', arcPts(st.from, st.track, st.w, [0, 0, 0], 1, 0.34), P.amber, 0.012, 1, 0.6);
    } else if (mode === 'B') {
      const { chain } = addressChain(st.addr, 6);
      chain.forEach(({ tri, digit }, i) => {
        const r = 1.17 + 0.004 * i;
        const pts = [...tri, tri[0]].flatMap((p, k, arr) => (k < 3 ? sample(10, (t) => scale(unit(add(scale(p, 1 - t), scale(arr[k + 1], t))), r)) : []));
        tube(`tri${i}`, pts, i === 0 ? P.violet : digit === 0 ? P.magenta : P.cyan, i === 0 ? 0.012 : 0.009, 1, 0.55);
      });
      const last = chain[chain.length - 1].tri;
      sc.bead(scale(unit(add(add(last[0], last[1]), last[2])), 1.2), { color: P.amber, r: 4.5, key: 'focus' });
    } else if (mode === 'C') {
      if (st.lost && st.lost !== 0n) for (const g of bitsOf(st.lost)) tube(`borrow${g}`, arcPts(g - 9, g, st.w, [0, 0, 0], 1, 0.4), P.amber, 0.011, 1, 0.6);
    } else {
      const d = fr.d;
      const dirA = unit(d.Ag.slice(1).map(Number)),
        dirB = unit(PARTNER.slice(1));
      if (norm(d.Ag.slice(1)) > 0) sc.arrow(scale(dirA, 1.18), scale(dirA, 1.78), { color: P.violet, width: 3 });
      sc.arrow(scale(dirB, 1.18), scale(dirB, 1.7), { color: P.cyan, width: 2.4 });
    }
  }
  function drawAtlas(m) {
    MODES.forEach((md, i) => {
      const f = m.atlasFrames[i];
      drawSphere('at' + md, f.W, md, ATLAS_C[i], AK, 0n);
    });
    const cur = clamp(Math.round(state.m), 0, 3);
    sc.circle(add(ATLAS_C[cur], scale(cam.D, 0.9)), cam.D, AK * 1.27, { color: P.amber, width: 2.4, fade: false });
    sc.line([atlasRulerAt(0), atlasRulerAt(3)], { color: P.ink, width: 1.4, alpha: 0.7 });
    for (let t = 0; t <= 3; t++) sc.line([add(atlasRulerAt(t), [0, 0, -0.05]), add(atlasRulerAt(t), [0, 0, 0.05])], { color: P.ink, width: 1.2, alpha: 0.7 });
  }

  /* ---------- the frame ---------- */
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
  function extentPts() {
    const pts = [];
    if (state.scene === 'atlas') {
      for (const c of ATLAS_C) for (const e of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0]]) pts.push(add(c, scale(e, AK * 1.3)));
      pts.push(atlasRulerAt(-0.2), atlasRulerAt(3.2), add(atlasRulerAt(1.5), [0, 0, -0.12]));
    } else {
      for (const e of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, -1]]) pts.push(scale(e, 1.16));
      pts.push([0, 0, 1.3]);
      if (state.scene === 'D') {
        const d = frameOf('D').d;
        for (const v of [d.Ag.slice(1), PARTNER.slice(1)]) if (norm(v) > 0) pts.push(scale(unit(v), 1.86));
      }
      const max = RAILS[state.scene].max;
      pts.push(rulerAt(-0.3, max), rulerAt(max + 0.3, max), add(rulerAt(max / 2, max), [0, 0, -0.15]));
    }
    return pts;
  }
  const title = { key: '', top: 0 };
  let dragging = null;
  function fit() {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H || dragging != null) return;
    const box = stage.getBoundingClientRect();
    const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'),
      bl = $('legend'),
      tr = $('hudTr');
    const key = [state.scene, state.lens, document.documentElement.dataset.lang, W, H, STILL].join();
    if (key !== title.key || STILL) Object.assign(title, { key, top: 12 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    if (shown(tr)) title.top = Math.max(title.top, tr.getBoundingClientRect().bottom - box.top + 6);
    const top = title.top;
    const bottom = shown(bl) ? Math.max(12, box.bottom - bl.getBoundingClientRect().top + 8) : 12;
    const side = 14,
      room = Math.max(40, H - top - bottom);
    const [x0, x1, y0, y1] = grow(around(extentPts()), 0.06);
    const u = Math.max(8, Math.min((W - 2 * side) / (x1 - x0), room / (y1 - y0)));
    opts.radius = u / Math.min(W, H);
    opts.cx = (W / 2 - (u * (x0 + x1)) / 2) / W;
    opts.cy = (top + room / 2 + (u * (y0 + y1)) / 2) / H;
  }

  /* ---------- words ---------- */
  const MODE_NAME = {
    A: ['OmegaMask64', 'OmegaMask64'],
    B: ['KleinAddr64', 'KleinAddr64'],
    C: ['PrimeSWAR64', 'PrimeSWAR64'],
    D: ['Spinor64', 'Spinor64'],
    atlas: ['四模式图谱', 'Four-mode atlas']
  };
  const MODE_READING = {
    A: ['世界算符位板 · 8 度规 + 56 相干', 'World-operator bitboard · 8 metric + 56 coherence'],
    B: ['克莱因地址 · 奇偶、卦限与十代', 'Klein address · parity, octant and ten generations'],
    C: ['素数寄存器 · 六车道与守卫', 'Prime register · six lanes and guards'],
    D: ['齐次旋子硬件 · 四条 i16 车道', 'Homogeneous spinor hardware · four i16 lanes'],
    atlas: ['同一个字的四种硅片分区', 'Four silicon partitions of one word']
  };
  const hx = (w) => `<span class="hx">${hex(w)}</span>`;
  const gensText = (w) => gensOf(w).join(', ');
  function bigline(m) {
    const { fr } = m,
      st = fr.step,
      s = state.scene;
    const nm = state.lens ? L(...MODE_READING[s]) : L(...MODE_NAME[s]);
    if (s === 'atlas') return `${nm} · <span class="nb">${L('模式', 'mode')} ${m.mode} · ${PARTS[m.mode].sum}</span>`;
    if (s === 'D') return `${nm} · <span class="nb">g = ${fr.d.g} · 2<sup>${fr.d.far.k}</sup></span>`;
    return `${nm} · <span class="nb">c${st.c} · ${st.op}</span>`;
  }
  function subline(m) {
    const { fr } = m,
      st = fr.step,
      lens = state.lens;
    switch (state.scene) {
      case 'A': {
        const f = fr.facts;
        const lines = [
          [`LOAD：R = ${hx(f.R)}，对角 ${f.gr} 位 + 相干 ${f.qm} 位。`, `LOAD: R = ${hx(f.R)}, ${f.gr} diagonal bits + ${f.qm} coherence bits.`],
          [`POPCNT(R) = ${f.count} = ${f.gr} + ${f.qm}：一拍数出非零格。`, `POPCNT(R) = ${f.count} = ${f.gr} + ${f.qm}: the nonzero cells counted in one cycle.`],
          [`R &amp; GR_DIAG：一拍只留 ${f.gr} 个对角位，${f.qm} 个相干位清零（η = 1 的坍缩）；再 AND 一次不变。`, `R &amp; GR_DIAG: one cycle keeps the ${f.gr} diagonal bits and clears the ${f.qm} coherence bits (the collapse at η = 1); a second AND changes nothing.`],
          [`R &amp; QM_COH：只留 ${f.qm} 个相干位；两个掩码互补，(R &amp; GR) | (R &amp; QM) = R。`, `R &amp; QM_COH: only the ${f.qm} coherence bits; the two masks are complementary, (R &amp; GR) | (R &amp; QM) = R.`],
          [`Δ 交换 28（${SWAPS[0][2]}）：两个 4 × 4 块对换，琥珀弧把位 ${TRACK[0]} 送到 ${TRACK[1]}。`, `Delta swap 28 (${SWAPS[0][2]}): two 4 × 4 blocks change places, and the amber arc takes bit ${TRACK[0]} to ${TRACK[1]}.`],
          [`Δ 交换 14（${SWAPS[1][2]}）：2 × 2 块对换，位 ${TRACK[1]} → ${TRACK[2]}。`, `Delta swap 14 (${SWAPS[1][2]}): 2 × 2 blocks change places, bit ${TRACK[1]} → ${TRACK[2]}.`],
          [`Δ 交换 7（${SWAPS[2][2]}）：相邻位对换，位 ${TRACK[2]} → ${TRACK[3]}；三拍得到 Rᵀ = ${hx(f.RT)}。`, `Delta swap 7 (${SWAPS[2][2]}): neighbouring bits change places, bit ${TRACK[2]} → ${TRACK[3]}; three cycles give Rᵀ = ${hx(f.RT)}.`],
          [`R ⊕ Rᵀ：${f.asym} 个位不对称${f.sym ? '（R 对称）' : ''}；对称的世界算符这里是 0。`, `R ⊕ Rᵀ: ${f.asym} asymmetric bits${f.sym ? ' (R is symmetric)' : ''}; a symmetric world operator gives 0 here.`]
        ];
        const reading = lens ? L(' 读法：对角是度规槽，相干是干涉槽。', ' Reading: the diagonal holds the metric slots, the coherence the interference slots.') : '';
        return L(...lines[st.c]) + reading;
      }
      case 'B': {
        const K0 = fr.W,
          n0 = st.n0,
          all21 = gensOf(st.k2).every((x) => x === 21);
        const lines = [
          [`LOAD kWord0 = ${hx(K0)}：[63] = ${parityOf(K0)}，[62:60] = ${octantOf(K0)}，十代 ${gensText(K0)}。`, `LOAD kWord0 = ${hx(K0)}: [63] = ${parityOf(K0)}, [62:60] = ${octantOf(K0)}, generations ${gensText(K0)}.`],
          ['t = x | (x ≫ 1)：每两位里只要有 1，低位就是 1。', 't = x | (x ≫ 1): the low bit of each pair is 1 as soon as the pair holds a 1.'],
          ['z = ~t &amp; 0x0555555555555555：只在两位都是 0 的对（鱼眼 00）留下 1。', 'z = ~t &amp; 0x0555555555555555: a 1 stays only on the pairs that are 00 (the fish-eyes).'],
          [`POPCNT(z) = ${n0}：三拍数出 ${n0} 个鱼眼层。`, `POPCNT(z) = ${n0}: three cycles count ${n0} fish-eye levels.`],
          ['SHL 6：十代整体上移一代、末尾补 010101 = 21（喉道变焦第一拍）。', 'SHL 6: the ten generations move up by one and 010101 = 21 is appended (first cycle of the throat zoom).'],
          [`XOR [63]：奇偶翻转，得 kWord1 = ${hx(st.k1)}。`, `XOR [63]: the parity flips, giving kWord1 = ${hx(st.k1)}.`],
          ['再 SHL 6、补 21。', 'SHL 6 again and append 21.'],
          [`再翻 [63]：kWord2 = ${hx(st.k2)}；${all21 ? '十代都是 21' : `十代为 ${gensText(st.k2)}`}。`, `Flip [63] again: kWord2 = ${hx(st.k2)}; ${all21 ? 'all ten generations are 21' : `generations ${gensText(st.k2)}`}.`]
        ];
        const reading = lens ? L(' 读法：[63] 是 360°/720° 奇偶，每代六位是向喉道的一次 64 倍变焦。', ' Reading: [63] is the 360°/720° parity, and each 6-bit generation is one 64-fold zoom towards the throat.') : '';
        return L(...lines[st.c]) + reading;
      }
      case 'C': {
        const e = exps(fr.W),
          guards2 = bitsOf(st.lost2),
          missing2 = guards2.map((b) => String(PRIMES[Math.floor(b / 10)])),
          many2 = missing2.length > 1,
          stepsTaken = st.hit1 ? 1 : 0,
          N0 = fmtN(st.n0),
          N1 = fmtN(st.n1),
          N2 = fmtN(st.n2),
          told = (st.c === 3 && st.ov1) || (st.c === 6 && (st.ov1 || st.ov2));
        const lines = [
          [`LOAD：六条车道存指数 (e₂, e₃, e₅, e₇, e₁₁, e₁₃) = (${e.join(', ')})，n = ${N0}。`, `LOAD: six lanes hold the exponents (e₂, e₃, e₅, e₇, e₁₁, e₁₃) = (${e.join(', ')}), n = ${N0}.`],
          ['OR GUARD：把守卫位 9、19、29、39、49、59 置 1。', 'OR GUARD: set the guard bits 9, 19, 29, 39, 49 and 59.'],
          [`SUB 6 的指数：守卫${st.hit1 ? '全在 → hit1 = true，6 | ' + N0 : '被借 → hit1 = false，6 ∤ ' + N0}。`, `SUB the exponents of 6: the guards ${st.hit1 ? 'all survive → hit1 = true, 6 | ' + N0 : 'are borrowed → hit1 = false, 6 does not divide ' + N0}.`],
          !st.hit1
            ? [`停机：${N0} 不变。`, `Halt: ${N0} stays.`]
            : !st.ov1
              ? [`ADD 65 的指数：${N0} · 65/6 = ${N1}；步数位 [63:60] 加 1。`, `ADD the exponents of 65: ${N0} · 65/6 = ${N1}; the step counter [63:60] adds 1.`]
              : [
                  `ADD 65 的指数：9 位车道指数溢出（上限 511）！精确积 ${N0} · 65/6 = ${fmtN(st.exact1)}，寄存器车道截断回绕为 ${N1}；步数位 [63:60] 加 1。`,
                  `ADD the exponents of 65: 9-bit lane exponent overflow (cap 511)! Exact ${N0} · 65/6 = ${fmtN(st.exact1)}, wrapping the register to ${N1}; the step counter [63:60] adds 1.`
                ],
          ['OR GUARD（对新的 n）。', 'OR GUARD (on the new n).'],
          [`SUB 6：${st.hit2 ? `守卫全在 → hit2 = true` : `守卫 ${guards2.join('、')} 被借 → hit2 = false，${missing2.join('、')} ∤ ${N1}，一拍抓到`}。`, `SUB 6: ${st.hit2 ? 'the guards all survive → hit2 = true' : `${many2 ? 'guards' : 'guard'} ${guards2.join(' and ')} ${many2 ? 'are' : 'is'} borrowed → hit2 = false, ${missing2.join(' and ')} ${many2 ? 'do' : 'does'} not divide ${N1}, caught in one cycle`}.`],
          st.hit2 && st.ov2
            ? [
                `再走一步：9 位车道指数溢出（上限 511）！精确积 ${N1} · 65/6 = ${fmtN(st.exact2)}，寄存器车道截断回绕为 ${N2}。`,
                `One more step: 9-bit lane exponent overflow (cap 511)! Exact ${N1} · 65/6 = ${fmtN(st.exact2)}, wrapping the register to ${N2}.`
              ]
            : st.hit2 && st.ov1
              ? [`再走一步（在回绕字 ${N1} 上）：${N2}。`, `One more step (on wrapped ${N1}): ${N2}.`]
              : st.hit2
                ? [`再走一步：${N2}。`, `One more step: ${N2}.`]
                : st.ov1
                  ? [`停机（回绕字 ${N1} 上）：精确第一步为 ${fmtN(st.exact1)}（已超出 9 位车道）。`, `Halt (on wrapped ${N1}): exact step 1 was ${fmtN(st.exact1)} (beyond 9-bit lane).`]
                  : [`停机：run(${stepsTaken} + extra) = ${N1}。`, `Halt: run(${stepsTaken} + extra) = ${N1}.`]
        ];
        const reading = lens ? L(' 读法：一次减法检测六个素数的整除。', ' Reading: one subtraction tests divisibility by six primes.') : '';
        return L(...lines[st.c]) + reading + (st.overflow && !told ? L(' 车道溢出！', ' Lane overflow!') : '');
      }
      case 'D': {
        const d = fr.d,
          far = d.far;
        const f = far.f64 === 1 ? L(`f64 = 1.0（尾数余 ${far.mantissaLeft} 位）`, `f64 = 1.0 (${far.mantissaLeft} fraction bits left)`) : L('f64 = 0.0（+1 被舍掉）', 'f64 = 0.0 (the +1 is rounded away)');
        const core = L(`第 ${d.g} 代，k = ${far.k}：(2<sup>k</sup> + 1) − 2<sup>k</sup>：${f}，u64 = ${far.exact}。旋子 [${d.Ag.map(int).join(' : ')}] 仍是同一点，κ = ${d.kappa ? fstr(d.kappa) : '—'}；内积 ${int(d.inner)}，|积| ≤ 2³²。`, `Generation ${d.g}, k = ${far.k}: (2<sup>k</sup> + 1) − 2<sup>k</sup>: ${f}, u64 = ${far.exact}. The spinor [${d.Ag.map(int).join(' : ')}] is the same point, κ = ${d.kappa ? fstr(d.kappa) : '—'}; inner product ${int(d.inner)}, |product| ≤ 2^32.`);
        return core + (d.fits ? '' : L(' 超出 i16，车道保持原值。', ' Beyond i16: the lanes keep their values.'));
      }
      default: {
        const md = m.mode;
        return L(`四个球是同一种 64 胞，分区不同：A ${PARTS.A.sum}，B ${PARTS.B.sum}，C ${PARTS.C.sum}，D ${PARTS.D.sum}。琥珀圈是模式 ${md}。`, `The four spheres have the same 64 cells and different partitions: A ${PARTS.A.sum}, B ${PARTS.B.sum}, C ${PARTS.C.sum}, D ${PARTS.D.sum}. The amber ring is mode ${md}.`);
      }
    }
  }
  function legendItems(m) {
    const md = m.mode,
      out = [];
    const items = {
      A: [['vi', L('GR 对角 8 位', 'GR diagonal 8 bits')], ['cy', L('QM 相干 56 位 · 成对弧', 'QM coherence 56 bits · paired arcs')], ['mg', L('单边弧 · 清掉的位', 'one-sided arc · cleared bits')]],
      B: [['mg', L('[63] 奇偶 · 鱼眼', '[63] parity · fish-eye')], ['vi', L('[62:60] 卦限', '[62:60] octant')], ['cy', L('代（单数）· 角子胞', 'generations (odd) · corner child')], ['dm', L('代（双数）', 'generations (even)')]],
      C: [['cy', L('指数车道', 'exponent lanes')], ['dm', L('车道 · 步数位', 'lanes · step counter')], ['vi', L('守卫位', 'guard bits')], ['mg', L('这一拍清掉的位', 'cleared this cycle')]],
      D: [['vi', 'w · a'], ['cy', 'x, z · b'], ['dm', 'y'], ['mg', L('这一代清掉的位', 'cleared this generation')]]
    };
    if (state.scene === 'atlas') out.push(['vi', L('对角 · 卦限 · 守卫 · w', 'diagonal · octant · guards · w')], ['cy', L('相干 · 代 · 车道', 'coherence · generations · lanes')], ['mg', L('奇偶', 'parity')]);
    else out.push(...items[md]);
    out.push(['am', L('这一拍 · 选中的位', 'this cycle · chosen bit')]);
    return out;
  }
  function noteOf(m = calc()) {
    switch (state.scene) {
      case 'A': {
        const f = m.fr.facts,
          b7 = bitOf(f.R, 7);
        return {
          long: [
            `64 个胞就是寄存器的 64 位（当前 R = ${hex(f.R)}，POPCNT = ${f.count} = 对角 ${f.gr} + 相干 ${f.qm}）：凸起是 1，平的是 0。紫色的 8 个胞是 GR_DIAG_MASK 的对角位，青色是 QM_COH_MASK 的 56 个相干位，青色弧把 (i, j) 与 (j, i) 连起来。时间轴走 ALU 的拍：一拍 AND 只留对角，POPCNT 数格，三拍 Δ 交换得 Rᵀ = ${hex(f.RT)}（不对称 ${f.asym} 位），琥珀弧把位 7（值 ${b7}）经 35、49 送到 56。`,
            `The 64 cells are the 64 bits of the register (active R = ${hex(f.R)}, POPCNT = ${f.count} = ${f.gr} diagonal + ${f.qm} coherence): raised is 1, flat is 0. The 8 violet cells are the diagonal bits of GR_DIAG_MASK, the cyan ones the 56 coherence bits of QM_COH_MASK, and cyan arcs join (i, j) with (j, i). The rail steps the cycles of the ALU: one AND keeps the diagonal, POPCNT counts, three delta swaps give Rᵀ = ${hex(f.RT)} (${f.asym} asymmetric bits), and the amber arc carries bit 7 (value ${b7}) through 35 and 49 to 56.`
          ],
          fig: [`三拍 Δ 交换后：Rᵀ = ${hex(f.RT)}（POPCNT = ${f.count}，不对称 ${f.asym} 位），琥珀弧把位 49 送到 56（值 ${b7}）。`, `After three delta swaps: Rᵀ = ${hex(f.RT)} (POPCNT = ${f.count}, ${f.asym} asymmetric bits), and the amber arc takes bit 49 to 56 (value ${b7}).`]
        };
      }
      case 'B': {
        const K0 = m.fr.W,
          st = m.fr.step,
          n0 = st.n0,
          all21 = gensOf(st.k2).every((x) => x === 21);
        const endZh = all21 ? '十代都是 21' : '十代为 ' + gensText(st.k2);
        const endEn = all21 ? 'all ten generations are 21' : 'generations ' + gensText(st.k2);
        return {
          long: [
            `品红的 [63] 是奇偶位（当前 ${parityOf(K0)}），紫色的 [62:60] 选第 ${octantOf(K0)} 卦限，余下 60 位是十代六位数（青与墨两色相间）。球上被寻址的卦限里画出前两代的嵌套三角形：品红边是 00 鱼眼，青边是角子胞，琥珀点是第 6 层的焦点。三拍在 kWord0 = ${hex(K0)} 中数出 ${n0} 个鱼眼层；两拍喉道变焦把十代上移一代、补 21、翻奇偶，做两次得 kWord2 = ${hex(st.k2)}（${endZh}）。`,
            `The magenta [63] is the parity bit (currently ${parityOf(K0)}), the violet [62:60] selects octant ${octantOf(K0)}, and the other 60 bits are ten 6-bit generations (cyan and ink in turn). The addressed octant on the sphere shows the nested triangles of the first two generations: magenta edges are 00 fish-eyes, cyan edges corner children, and the amber point is the focus at level 6. Three cycles count ${n0} fish-eye ${n0 === 1 ? 'level' : 'levels'} in kWord0 = ${hex(K0)}; the two-cycle throat zoom moves the generations up by one, appends 21 and flips the parity, and twice gives kWord2 = ${hex(st.k2)} (${endEn}).`
          ],
          fig: [`两次喉道变焦后：kWord2 = ${hex(st.k2)}，${endZh}。`, `After two throat zooms: kWord2 = ${hex(st.k2)}, ${endEn}.`]
        };
      }
      case 'C': {
        const st = m.fr.step,
          s1Lost = m.fr.steps[2].lost;
        const g1 = bitsOf(s1Lost),
          p1 = g1.map((b) => String(PRIMES[Math.floor(b / 10)])),
          many1 = p1.length > 1;
        const g2 = bitsOf(st.lost2),
          p2 = g2.map((b) => String(PRIMES[Math.floor(b / 10)])),
          many2 = p2.length > 1;
        const N0 = fmtN(st.n0),
          N1 = fmtN(st.n1),
          N2 = fmtN(st.n2),
          EX1 = fmtN(st.exact1),
          EX2 = fmtN(st.exact2);
        let tailZh, tailEn, fig;
        if (!st.hit1) {
          tailZh = `当前 n = ${N0}：第一步测 6 时 ${p1.join('、')} ∤ ${N0}，守卫 ${g1.join('、')} 被借走，hit1 为假，程序停在 ${N0}。`;
          tailEn = `For active n = ${N0}, testing 6 on step 1 finds ${p1.join(' and ')} ${many1 ? 'do' : 'does'} not divide ${N0}, ${many1 ? 'guards' : 'guard'} ${g1.join(' and ')} ${many1 ? 'are' : 'is'} borrowed, hit1 is false and the program halts at ${N0}.`;
          fig = [`${p1.join('、')} ∤ ${N0}：守卫 ${g1.join('、')} 被借走，hit1 为假，一拍抓到（停在 ${N0}）。`, `${p1.join(' and ')} ${many1 ? 'do' : 'does'} not divide ${N0}: ${many1 ? 'guards' : 'guard'} ${g1.join(' and ')} ${many1 ? 'are' : 'is'} borrowed and hit1 is false, caught in one cycle (halts at ${N0}).`];
        } else if (!st.hit2) {
          const step1Zh = st.ov1 ? `${N0} · 65/6 = ${EX1}（9 位车道回绕为 ${N1}）` : `${N0} · 65/6 = ${N1}`,
            step1En = st.ov1 ? `${N0} · 65/6 = ${EX1} (9-bit lane wraps to ${N1})` : `${N0} · 65/6 = ${N1}`;
          tailZh = `${step1Zh}${st.ov1 ? '' : ' '}之后再测 6，${p2.join('、')} ∤ ${N1}，琥珀弧标出被借走的守卫 ${g2.join('、')}：hit2 为假，程序停机。`;
          tailEn = `After ${step1En}, testing 6 again finds ${p2.join(' and ')} ${many2 ? 'do' : 'does'} not divide ${N1}, and the amber arc marks borrowed ${many2 ? 'guards' : 'guard'} ${g2.join(' and ')}: hit2 is false and the program halts.`;
          fig = [`${st.ov1 ? `9 位车道回绕为 ${N1} 后，` : ''}${p2.join('、')} ∤ ${N1}：守卫 ${g2.join('、')} 被借走，hit2 为假，一拍抓到。`, `${st.ov1 ? `On wrapped ${N1}, ` : ''}${p2.join(' and ')} ${many2 ? 'do' : 'does'} not divide ${N1}: ${many2 ? 'guards' : 'guard'} ${g2.join(' and ')} ${many2 ? 'are' : 'is'} borrowed and hit2 is false, caught in one cycle.`];
        } else {
          const s1Zh = st.ov1 ? `${N0} · 65/6 = ${EX1}（9 位车道回绕为 ${N1}）` : `${N0} · 65/6 = ${N1}`,
            s1En = st.ov1 ? `${N0} · 65/6 = ${EX1} (9-bit lane wraps to ${N1})` : `${N0} · 65/6 = ${N1}`,
            s2Zh = st.ov2 ? `${N1} · 65/6 = ${EX2}（9 位车道回绕为 ${N2}）` : `${N1} · 65/6 = ${N2}`,
            s2En = st.ov2 ? `${N1} · 65/6 = ${EX2} (9-bit lane wraps to ${N2})` : `${N1} · 65/6 = ${N2}`;
          const chainZh = st.ov1 || st.ov2 ? `${s1Zh}；再由 ${N1} 算 ${s2Zh}` : `${N0} → ${N1} → ${N2}`,
            chainEn = st.ov1 || st.ov2 ? `${s1En}; then from ${N1}, ${s2En}` : `${N0} → ${N1} → ${N2}`;
          tailZh = `当前两步守卫全在（hit1 = true，hit2 = true）：${chainZh}。`;
          tailEn = `All six guards survive across both steps (hit1 = true, hit2 = true): ${chainEn}.`;
          fig = [`两步守卫全在（hit1 = true，hit2 = true）：${chainZh}。`, `All guards survive both steps (hit1 = true, hit2 = true): ${chainEn}.`];
        }
        return {
          long: [
            '青与墨相间的六条车道存 2、3、5、7、11、13 的指数，紫色的 6 个胞是守卫位。先把守卫置 1，再一次减去 6 的指数：守卫都在，说明 6 整除 n。' + tailZh,
            'Six lanes in cyan and ink hold the exponents of 2, 3, 5, 7, 11 and 13; the 6 violet cells are the guard bits. Set the guards, subtract the exponents of 6 once: if every guard survives, 6 divides n. ' + tailEn
          ],
          fig
        };
      }
      case 'D': {
        const d = m.fr.d,
          far = d.far;
        const spinZh = d.kappa ? (d.fits ? `旋子 [${d.Ag.map(int).join(' : ')}] 方向不动（κ = ${fstr(d.kappa)}）` : `超出 i16，车道保持 [${d.Ag.map(int).join(' : ')}]（κ = ${fstr(d.kappa)}）`) : '零旋子 [0 : 0 : 0 : 0]（κ 未定义）';
        const spinEn = d.kappa ? (d.fits ? `spinor [${d.Ag.map(int).join(' : ')}] keeps its direction (κ = ${fstr(d.kappa)})` : `beyond i16, lanes stay at [${d.Ag.map(int).join(' : ')}] (κ = ${fstr(d.kappa)})`) : 'zero spinor [0 : 0 : 0 : 0] (κ undefined)';
        return {
          long: [
            `四条 16 位车道存旋子 [w:x:y:z]：紫色是 w，青色是 x 与 z，墨色是 y。时间轴走代数 g（当前 g = ${d.g}，k = ${far.k}）：${spinZh}，内积 ${int(d.inner)}（远小于 2⁶³）。(2^k + 1) − 2^k 在当前 k = ${far.k} 下 f64 得 ${far.f64.toFixed(1)}、整数路径得 ${far.exact}（k ≤ 52 时 f64 为 1.0，k ≥ 53 起舍成 0.0）。`,
            `Four 16-bit lanes hold the spinor [w:x:y:z]: violet is w, cyan x and z, ink y. The rail steps generation g (currently g = ${d.g}, k = ${far.k}): ${spinEn}, inner product ${int(d.inner)} (far below 2^63). For (2^k + 1) − 2^k at active k = ${far.k}, f64 gives ${far.f64.toFixed(1)} and the integer path ${far.exact} (f64 stays 1.0 through k = 52 and rounds to 0.0 from k = 53).`
          ],
          fig: [`g = ${d.g}，k = ${far.k}：f64 得 ${far.f64.toFixed(1)}，整数路径仍是 ${far.exact}；${spinZh}。`, `g = ${d.g}, k = ${far.k}: f64 gives ${far.f64.toFixed(1)}, the integer path still ${far.exact}; ${spinEn}.`]
        };
      }
      default:
        return {
          long: [
            `四个球是同一套 64 个胞，各按一种模式着色：A 是 8 + 56，B 是 1 + 3 + 60，C 是六条 10 位车道加 4 位步数，D 是四条 16 位车道。每一种都恰好用满 64 位。时间轴把琥珀圈从 A 走到 D，下方位阵换成模式 ${m.mode} 的分区。`,
            `The four spheres carry the same 64 cells, each coloured by one mode: A is 8 + 56, B is 1 + 3 + 60, C is six 10-bit lanes plus a 4-bit counter, D is four 16-bit lanes. Each uses exactly 64 bits. The rail moves the amber ring from A to D, and the bit array below switches to the mode ${m.mode} partition.`
          ],
          fig: [`四种分区并排：每种都恰好 64 位；琥珀圈停在模式 ${m.mode}。`, `Four partitions side by side: each exactly 64 bits; the amber ring stops on mode ${m.mode}.`]
        };
    }
  }
  const kept = (html) => html.replace(/(^|[\s(])((?:&lt;|&gt;|[=≈≥≤<>]) −?\d[\d./]*)/g, '$1<span class="nb">$2</span>').replace(/([ℚ‖])/g, '<span class="nm">$1</span>');
  function hud(m) {
    $('hudBig').innerHTML = bigline(m);
    $('hudSub').innerHTML = kept(subline(m));
    $('legend').innerHTML = legendItems(m)
      .map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`)
      .join('');
    const st = m.fr.step;
    $('scenePill').innerHTML = `POPCNT <strong>${pc(st.w)}/64</strong>`;
    $('keyPill').innerHTML = `${L('透镜', 'Lens')} <strong>${state.lens ? 'MODEL' : 'LEAN ✓ / NUM'}</strong>`;
    for (const b of document.querySelectorAll('[data-hud-mode]')) b.setAttribute('aria-pressed', String(b.dataset.hudMode === m.mode));
  }
  function sideTag(key, at, html, cls, side, gap = 8, dy = 0) {
    const c = `${cls} k-${key}`;
    sc.tag(key, at, html, c, { occlude: false, dy });
    const el = stage.querySelector(`.tags .tag.k-${key}`),
      w = el ? el.getBoundingClientRect().width : 60;
    sc.tag(key, at, html, c, { occlude: false, dx: side * (w / 2 + gap), dy });
  }
  const screenSide = (p, o = [0, 0, 0]) => (dot(sub(p, o), cam.R) < 0 ? -1 : 1);
  /** The visible cell (facing the camera) of a set of bits that stands farthest out on the screen. */
  const facing = (list, word, c = [0, 0, 0], k = 1) => {
    let best = null,
      bd = -Infinity;
    for (const b of list) {
      const p = cellTop(b, bitOf(word, b), c, k),
        d = dot(sub(p, c), cam.D);
      if (d > bd) {
        bd = d;
        best = b;
      }
    }
    return best;
  };
  function tags(m) {
    if (TRV.thumbMode) return;
    const { mode, fr } = m,
      st = fr.step,
      lens = state.lens;
    if (state.scene === 'atlas') {
      MODES.forEach((md, i) => sc.tag('at' + md, add(ATLAS_C[i], [0, 0, -AK * 1.2]), `${md} · ${PARTS[md].sum}`, `raw backed small ${i === clamp(Math.round(state.m), 0, 3) ? 'c-am' : 'c-ik'}`, { occlude: false }));
      return;
    }
    const tagAt = (key, b, html, cls) => {
      if (b == null) return;
      const p = cellTop(b, bitOf(st.w, b));
      sideTag(key, p, html, cls, screenSide(p), 10);
    };
    if (mode === 'A') {
      tagAt('gr', facing(range(8).map((i) => 9 * i), st.w), lens ? L('度规槽 · 8', 'metric slots · 8') : `GR_DIAG · ${pc(st.w & GR)}/8`, 'raw backed c-vi');
      tagAt('qm', facing(bitsOf(st.w & QM).length ? bitsOf(st.w & QM) : [1, 2, 3], st.w), lens ? L(`相干槽 · ${pc(st.w & QM)}`, `coherence slots · ${pc(st.w & QM)}`) : `QM_COH · ${pc(st.w & QM)}/56`, 'raw backed c-cy');
      if (st.track != null) tagAt('track', st.track, `${L('位', 'bit')} ${st.from} → ${st.track}`, 'raw backed c-am');
    } else if (mode === 'B') {
      tagAt('par', 63, `[63] = ${parityOf(st.addr)}`, 'raw backed c-mg');
      const { chain, o } = addressChain(st.addr, 6);
      const ctr = scale(unit(add(add(chain[0].tri[0], chain[0].tri[1]), chain[0].tri[2])), 1.22);
      sideTag('oct', ctr, lens ? L(`卦限 ${o} · 喉道焦点`, `octant ${o} · throat focus`) : `[62:60] = ${o}`, 'raw backed c-vi', screenSide(ctr), 26, -18);
      if (st.c >= 2 && st.c <= 3) tagAt('n0', facing(bitsOf(st.w).length ? bitsOf(st.w) : [0], st.w), `n₀ = ${st.n0}`, 'raw backed c-mg');
    } else if (mode === 'C') {
      tagAt('guard', facing([9, 19, 29, 39, 49, 59], st.w), lens ? L('守卫位 · 6', 'guards · 6') : 'guard 9 … 59', 'raw backed c-vi');
      if (st.c === 2 || st.c === 5) tagAt('hit', st.lost && st.lost !== 0n ? bitsOf(st.lost)[0] : 9, `hit = ${st.c === 2 ? st.hit1 : st.hit2}`, 'raw backed c-am');
      else tagAt('n', facing(range(9), st.w), `n = ${fmtN(st.c >= 6 ? st.n2 : st.c >= 3 ? st.n1 : st.n0)}`, 'raw backed c-cy');
    } else {
      const d = fr.d;
      if (norm(d.Ag.slice(1)) > 0) {
        const pA = scale(unit(d.Ag.slice(1).map(Number)), 1.8);
        sideTag('a', pA, `a = [${d.Ag.map(int).join(' : ')}]`, 'raw backed c-vi', screenSide(pA), 8);
      }
      const pB = scale(unit(PARTNER.slice(1)), 1.72);
      sideTag('b', pB, `b = [${PARTNER.join(' : ')}]`, 'raw backed c-cy', screenSide(pB), 8);
      tagAt('w', facing(range(16).map((i) => 48 + i), st.w), 'w', 'raw backed small c-vi');
      tagAt('y', facing(range(16).map((i) => 16 + i), st.w), 'y', 'raw backed small c-ik');
    }
    const max = RAILS[state.scene].max,
      t = state[RAILVAR[state.scene]];
    sideTag('cyc', rulerAt(t, max), state.scene === 'D' ? `2<sup>${6 * Math.round(t)}</sup>` : `c${Math.round(t)}`, 'raw backed c-am', 1, 20, 16);
  }
  function fitLabels(keep = []) {
    if (TRV.thumbMode) return;
    const bounds = stage.getBoundingClientRect();
    const occupied = [$('hudTl'), $('hudTr'), ...Array.from($('legend')?.children || []), handle].filter((el) => !el.hidden && el.getClientRects().length && getComputedStyle(el).display !== 'none').map((el) => el.getBoundingClientRect());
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
      if (best) place(i, best.dx, best.dy, best.at);
      else list[i].hidden = true;
    }
  }

  /* ---------- the stage, frame by frame ---------- */
  function handleWorld(v) {
    return state.scene === 'atlas' ? atlasRulerAt(v) : rulerAt(v, RAILS[state.scene].max);
  }
  function drawStage(m) {
    cam = basis(sc.cam.yaw, sc.cam.pitch);
    fit();
    sc.begin();
    if (state.scene === 'atlas') drawAtlas(m);
    else {
      drawOne(m);
      const max = RAILS[state.scene].max;
      sc.line([rulerAt(0, max), rulerAt(max, max)], { color: P.ink, width: 1.4, alpha: 0.75 });
      for (let t = 0; t <= max; t++) sc.line([add(rulerAt(t, max), [0, 0, -0.05]), add(rulerAt(t, max), [0, 0, 0.05])], { color: P.ink, width: 1.2, alpha: 0.7 });
    }
    // the chosen bit and its mates: amber rings on their cells
    if (state.sel != null && state.scene !== 'atlas') {
      const w = m.fr.step.w;
      sc.ring(cellTop(state.sel, bitOf(w, state.sel)), { color: P.amber, r: 9, normal: unit(cellTop(state.sel, 1)), key: 'sel' });
      for (const b of matesOf(m.mode, state.sel).slice(0, 16)) sc.ring(cellTop(b, bitOf(w, b)), { color: P.amber, r: 5, normal: unit(cellTop(b, 1)), key: 'mate' + b });
    }
    const here = handleWorld(state[RAILVAR[state.scene]]);
    const fwd = add(here, scale(cam.D, 1.8));
    sc.bead(fwd, { color: P.amber, r: 6, key: 'current' });
    if (STILL) sc.ring(fwd, { color: P.amber, r: 11, normal: cam.D, key: 'stillHalo' });
    tags(m);
    sc.end();
    handle.hidden = TRV.still;
    const q = sc.p(here);
    handle.style.left = q[0] + 'px';
    handle.style.top = q[1] + 'px';
    fitLabels([[q[0], q[1], 18]]);
  }

  /* ---------- the strip: telemetry and the bit array ---------- */
  const grid = $('bitGrid');
  const BITS = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const b = 63 - (8 * r + c);
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'bit';
      el.dataset.bit = String(b);
      el.innerHTML = `<span class="i">${b}</span><span class="v">0</span>`;
      grid.appendChild(el);
      BITS[b] = el;
    }
  function strip(m) {
    const { mode, fr, far } = m,
      st = fr.step,
      w = st.w;
    const sel = state.sel,
      mates = sel != null ? new Set(matesOf(mode, sel)) : new Set();
    for (let b = 0; b < 64; b++) {
      const el = BITS[b],
        on = bitOf(w, b),
        role = roleOf(mode, b);
      el.className = `bit ${ROLE_CLASS[role.role]}${on ? ' on' : ''}${(st.hot >> BigInt(b)) & 1n ? ' hot' : ''}${sel === b ? ' sel' : ''}${mates.has(b) ? ' mate' : ''}`;
      el.lastChild.textContent = String(on);
      el.title = `bit ${b} · ${role.field}`;
    }
    const legend = {
      A: [['r-vi', L('GR 对角 8 位', 'GR diagonal, 8')], ['r-cy', L('QM 相干 56 位 = ~GR', 'QM coherence, 56 = ~GR')]],
      B: [['r-mg', L('[63] 奇偶', '[63] parity')], ['r-vi', L('[62:60] 卦限', '[62:60] octant')], ['r-cy', L('奇数代', 'odd gens')], ['r-dm', L('偶数代', 'even gens')]],
      C: [['r-cy', L('车道 2、5、11', 'lanes 2, 5, 11')], ['r-dm', L('车道 3、7、13 · 步数', 'lanes 3, 7, 13 · steps')], ['r-vi', L('守卫 6 位', 'guards, 6')]],
      D: [['r-vi', 'w [63:48]'], ['r-cy', 'x [47:32] · z [15:0]'], ['r-dm', 'y [31:16]']]
    }[mode];
    $('bitLegend').innerHTML = legend.map(([c, t]) => `<span class="${c}"><i></i>${t}</span>`).join('') + `<span><i class="hotk"></i>${L('这一拍', 'this cycle')}</span>`;
    $('bitMeta').innerHTML = mode === 'A' ? 'GR = 0x8040201008040201' : mode === 'B' ? 'z-mask 0x0555555555555555' : mode === 'C' ? 'GUARD = 0x0802008020080200' : '4 × i16';
    // the four telemetry cards
    $('t1v').innerHTML = hex(w);
    $('t1s').innerHTML = `${mode} · ${PARTS[mode].sum} · ${L('字段排满 64 位', 'fields fill 64 bits')}`;
    $('t2v').textContent = `${pc(w)} / 64`;
    $('t2s').innerHTML = {
      A: `GR ${pc(w & GR)} + QM ${pc(w & QM)}`,
      B: `[63] ${bitOf(w, 63)} · [62:60] ${pc(w & (7n << 60n))} · ${L('代', 'gen')} ${pc(w & GENMASK)}`,
      C: `${L('车道', 'lanes')} ${pc(w & LANES)} · ${L('守卫', 'guards')} ${pc(w & GUARD)} · ${L('步数', 'steps')} ${pc(w & NIB)}`,
      D: `w ${pc(w & (0xffffn << 48n))} · x ${pc(w & (0xffffn << 32n))} · y ${pc(w & (0xffffn << 16n))} · z ${pc(w & 0xffffn)}`
    }[mode];
    $('t3v').textContent = far.f64.toFixed(1);
    $('t3s').innerHTML = far.f64 === 1 ? L(`k = ${far.k}：尾数尚余 ${far.mantissaLeft} 位`, `k = ${far.k}: ${far.mantissaLeft} fraction bits left`) : L(`k = ${far.k} ≥ 53：+1 被舍掉`, `k = ${far.k} ≥ 53: the +1 is rounded away`);
    const g = far.k / 6;
    $('t4v').textContent = `${far.exact} / 1`;
    $('t4s').innerHTML = L(`第 ${g} 代 · 四分深度 ${Number(quarterDepth(2n ** BigInt(far.k), 1n, 1n, 1n))} · 整数路径不丢位`, `generation ${g} · quarter depth ${Number(quarterDepth(2n ** BigInt(far.k), 1n, 1n, 1n))} · the integer path loses no bit`);
    $('teleMeta').textContent = state.scene === 'D' ? `2^${far.k}` : `${L('模式', 'mode')} ${mode} · c${st.c}`;
  }

  /* ---------- readouts ---------- */
  const put = (id, html) => ($(id).innerHTML = kept(html));
  function readings(m) {
    const fA = factsA(state.words.A);
    put('roA', `R = ${hx(fA.R)} · POPCNT ${fA.count} = ${fA.gr} + ${fA.qm} · R &amp; GR = ${hx(fA.R & GR)} · Rᵀ = ${hx(fA.RT)} · R ⊕ Rᵀ: ${fA.asym} · ${L('位', 'bit')} ${TRACK.join(' → ')}`);
    const pB = pipeB(state.words.B);
    put('roB', `[63] = ${parityOf(state.words.B)} · [62:60] = ${octantOf(state.words.B)} · ${gensText(state.words.B)} · n₀ = ${pB[0].n0} · kWord1 = ${hx(pB[5].w)} · kWord2 = ${hx(pB[7].w)}`);
    const pCs = pipeC(state.words.C)[0];
    const wrapC = pCs.ov1 || pCs.ov2;
    put('roC', `(${exps(state.words.C).join(', ')}) → n = ${fmtN(pCs.n0)} · hit1 = ${pCs.hit1} → ${fmtN(pCs.n1)}${pCs.ov1 ? ` (${L('回绕，精确 ', 'wrapped, exact ')}${fmtN(pCs.exact1)})` : ''} · hit2 = ${pCs.hit2}${pCs.hit2 ? '' : ` (${L('守卫', 'guard')} ${bitsOf(pCs.lost2).join(', ')})`} · ${pCs.hit1 === pCs.scalar1 && pCs.hit2 === pCs.scalar2 ? L('整除与除法一致', 'divisibility agrees with division') : '✗'}${wrapC ? ' · ' + L('9 位车道溢出（回绕）', '9-bit lane overflow (wrapped)') : ''}`);
    const d = state.scene === 'D' ? m.fr.d : pipeD(state.words.D, 6);
    put('roD', `[${d.Ag.map(int).join(' : ')}] · a·b = ${int(d.inner)} · conj(a)·b = (${d.prod.map(int).join(', ')}) · ≤ 2³² · f64(k = ${d.far.k}) = ${d.far.f64.toFixed(1)} · u64 = ${d.far.exact} · NaN ${L('位型', 'patterns')} 2⁵³ − 2`);
    put('roAtlas', `A ${PARTS.A.sum} · B ${PARTS.B.sum} · C ${PARTS.C.sum} · D ${PARTS.D.sum} ${MODES.every((k) => PART_OK[k]) ? '<span class="nummark">✓</span>' : '✗'}`);
    const st = m.fr.step;
    const key = {
      A: () => [st.c === 2 ? `R &amp; GR = ${pc(st.w)}/8` : st.c >= 4 && st.c <= 6 ? `${L('位', 'bit')} ${st.from} → ${st.track}` : `POPCNT = ${pc(st.w)}`, `${st.op} · ${hx(st.w)}`],
      B: () => [st.c <= 3 ? `n₀ = ${st.n0}` : `${hx(st.w)}`, `${st.op} · [63] = ${parityOf(st.w)}`],
      C: () => [`hit1 = ${st.hit1} · hit2 = ${st.hit2}`, `${fmtN(st.n0)} → ${fmtN(st.n1)}${st.hit2 ? ` → ${fmtN(st.n2)}` : ''}${st.ov1 || st.ov2 ? ` (${L('车道溢出回绕', 'lane overflow, wrapped')})` : ''}`],
      D: () => [`f64 ${m.fr.d.far.f64.toFixed(1)} · u64 ${m.fr.d.far.exact}`, `k = ${m.fr.d.far.k} · κ = ${m.fr.d.kappa ? fstr(m.fr.d.kappa) : '—'}`],
      atlas: () => ['64 = 8 + 56 = 1 + 3 + 60 = 60 + 4 = 4 × 16', `${L('模式', 'mode')} ${m.mode}`]
    }[state.scene]();
    put('roKey', key[0]);
    put('roKeySub', ' · ' + key[1]);
    put('roNote', L('读数由页面用 BigInt 的 64 位字与分数现算；f64 一栏是浏览器真实的双精度运算。', 'Readings computed by the page in 64-bit BigInt words and fractions; the f64 column is real double precision of the browser.'));
    modeChips.set(m.mode, true);
    $('hint').textContent = L('拖琥珀手柄走拍 · 点胞或位翻转 · 拖空白处转视角 · 空格播放', 'drag the amber handle to step · click a cell or bit to flip it · drag empty space to orbit · Space plays');
    $('formula').innerHTML = {
      A: 'R &amp; 0x8040201008040201 · t = k &amp; (x ⊕ (x ≪ s)); x ⊕= t ⊕ (t ≫ s)',
      B: 'n₀ = POPCNT(~(x | x ≫ 1) &amp; 0x0555555555555555)',
      C: 'hit = ((x | G) − d) &amp; G == G',
      D: '(2<sup>k</sup> + 1) − 2<sup>k</sup> · |a<sub>i</sub>b<sub>i</sub>| ≤ 2<sup>30</sup>',
      atlas: 'Σ fields = 64'
    }[state.scene];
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
    strip(m);
  }, [stage]);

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
    rate: RAILS.A.rate,
    step: 1,
    max: RAILS.A.max,
    t: 6,
    format: (t) => {
      const v = Math.round(settled(t));
      if (state.scene === 'D') return `g = ${v} · k = ${6 * v}`;
      if (state.scene === 'atlas') return `${L('模式', 'mode')} ${MODES[clamp(v, 0, 3)]}`;
      return `c${v}`;
    },
    onChange: (t, c) => {
      playBtn.textContent = c.playing ? '❚❚' : '▷';
      playBtn.setAttribute('aria-pressed', String(c.playing));
      if (!c.playing && abs(t - Math.round(t)) > 1e-9) {
        c.set(Math.round(t));
        return;
      }
      state[RAILVAR[state.scene]] = settled(t);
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
    const r = RAILS[state.scene],
      v = RAILVAR[state.scene];
    clock.rate = r.rate;
    clock.step = 1;
    $('now').step = '1';
    const at = Math.min(Math.round(state[v]), r.max);
    clock.setMax(r.max, true);
    clock.set(at, true);
    state[v] = at;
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
    const was = baseCam().join();
    state.scene = scene;
    title.key = '';
    setRail();
    if (was !== baseCam().join()) aim(500);
  }
  function leave() {
    stopBootPlay();
    stopAt = null;
    cards.mark(null);
    clock.pause();
  }
  function aim(ms) {
    sc.view(camFor(state.cam), STILL || booting ? 0 : ms);
  }
  function giveFocus(ev) {
    if (!ev || !(ev.detail > 0)) return;
    if (!stage.hasAttribute('tabindex')) stage.setAttribute('tabindex', '-1');
    stage.focus({ preventScroll: true });
  }
  /** The mode switcher: on a mode card it moves to that mode's card scene; on the atlas it moves the rail. */
  function setMode(md) {
    leave();
    state.sel = null;
    if (state.scene === 'atlas') clock.set(MODES.indexOf(md));
    else setScene(md);
    paint();
  }
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => setMode(v));
  for (const b of document.querySelectorAll('[data-hud-mode]'))
    b.addEventListener('click', (ev) => {
      setMode(b.dataset.hudMode);
      giveFocus(ev);
    });
  const camChips = kit.chips($('camChips'), 'cam', (v) => {
    state.cam = v;
    aim(600);
    paint();
  });
  $('resetWord').addEventListener('click', (ev) => {
    leave();
    const md = modeOf();
    state.words[md] = DEFAULT_WORD[md];
    state.sel = null;
    giveFocus(ev);
    paint();
  });
  function setLens(v) {
    state.lens = v ? 1 : 0;
    title.key = '';
    paint();
  }
  for (const id of ['lens', 'lensMirror']) $(id).addEventListener('click', () => setLens(state.lens ? 0 : 1));
  /** Flip bit b of the loaded word of the shown mode and mark it with its mates. */
  function flip(b) {
    const md = modeOf();
    state.words[md] ^= B1(b);
    state.sel = b;
    paint();
  }
  grid.addEventListener('click', (ev) => {
    const el = ev.target.closest('.bit');
    if (!el) return;
    leave();
    flip(Number(el.dataset.bit));
  });
  /* a tap on the stage (not a drag): the nearest visible cell flips; on the atlas, a sphere chooses its mode */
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
    if (state.scene === 'atlas') {
      const i = sc.nearest(ev, ATLAS_C, 90);
      if (i >= 0) {
        leave();
        clock.set(i);
      }
      return;
    }
    const w = calc().fr.step.w;
    const k = sc.nearest(
      ev,
      range(64).map((b) => cellTop(b, bitOf(w, b))),
      16
    );
    if (k >= 0) {
      leave();
      flip(k);
    }
  });

  /* ---------- experiment cards ---------- */
  const CARD_OF = Object.fromEntries(Object.entries(PRESETS).map(([id, p]) => [p.scene, id]));
  function applyPreset(id) {
    const p = PRESETS[id];
    stopBootPlay();
    stopAt = null;
    clock.pause();
    Object.assign(state, FRESH());
    state.words = { ...DEFAULT_WORD };
    state.sel = null;
    const parked = STILL || TRV.reduceMotion || booting;
    state[RAILVAR[p.scene]] = parked ? p.still : 0;
    setScene(p.scene);
    state.cam = 'panorama';
    camChips.set('panorama', true);
    aim(600);
    clock.set(parked ? p.still : 0);
    if (!parked) {
      stopAt = p.still;
      clock.play();
    } else if (booting && TRV.figure && !STILL && !TRV.reduceMotion) bootAutoplay(p.still);
    writeNotes(calc());
    paint();
  }
  const notesObj = Object.fromEntries(Object.keys(PRESETS).map((id) => [id, ['', '']])),
    idlePair = ['', ''];
  const shortNotes = () => TRV.figure || window.innerWidth <= 520;
  function writeNotes(m = calc()) {
    const n = noteOf(m),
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
  const NUMBERS = {
    modeA: () => {
      const f = factsA(DEFAULT_WORD.A);
      const singles = range(64).every((b) => transpose(B1(b)) === B1(tpos(b)));
      return `GR | QM = 2⁶⁴ − 1 ${(GR | QM) === U64 && (GR & QM) === 0n ? '✓' : '✗'}; GR ${L('位', 'bits')} ${bitsOf(GR).join(', ')}; R = ${hx(f.R)}: POPCNT ${f.count} = ${f.gr} + ${f.qm}, (R &amp; GR) &amp; GR = R &amp; GR ${f.idem ? '✓' : '✗'}, (R &amp; GR) | (R &amp; QM) = R ${f.cover ? '✓' : '✗'}; transpose64 ${L('把每个单独的位 8i + j 送到 8j + i', 'sends every single bit 8i + j to 8j + i')} ${singles ? '64/64' : '✗'}; ${L('位', 'bit')} 7: ${TRACK.join(' → ')}; Rᵀ = ${hx(f.RT)}, R ⊕ Rᵀ: ${f.asym} ${L('位', 'bits')}`;
    },
    modeB: () => {
      const p = pipeB(DEFAULT_WORD.B);
      return `kWord0 = ${hx(DEFAULT_WORD.B)}: [63] = ${parityOf(DEFAULT_WORD.B)}, [62:60] = ${octantOf(DEFAULT_WORD.B)}, ${L('十代', 'generations')} ${gensText(DEFAULT_WORD.B)}; n₀ = ${p[3].n0}; kWord1 = ${hx(p[5].w)} ${p[5].w === 0xb615555555555555n ? '✓' : '✗'}, kWord2 = ${hx(p[7].w)} ${p[7].w === 0x3555555555555555n ? '✓' : '✗'}`;
    },
    modeC: () => {
      const p = pipeC(DEFAULT_WORD.C)[0];
      return `GUARD = ${hx(GUARD)} (${bitsOf(GUARD).join(', ')}); 12 → (${exps(DEFAULT_WORD.C).join(', ')}); hit1 = ${p.hit1}, 12 · 65/6 = ${p.n1}; hit2 = ${p.hit2}, ${L('被借的守卫', 'borrowed guard')} ${bitsOf(p.lost2).join(', ')}; ${L('一次减法与除法一致', 'one subtraction agrees with division')} ${SWAR_CHECK.agree}/${SWAR_CHECK.tested} (n ≤ 4000)`;
    },
    modeD: () =>
      `a = [1 : 3 : −2 : 1] = ${hx(DEFAULT_WORD.D)}; ${range(G_MAX + 1)
        .filter((g) => g % 3 === 0 || g === 8 || g === 9)
        .map((g) => {
          const d = pipeD(DEFAULT_WORD.D, g);
          return `g = ${g} (k = ${d.far.k}): f64 ${d.far.f64.toFixed(1)}, u64 ${d.far.exact}, a·b = ${int(d.inner)}`;
        })
        .join(', ')}; κ ${L('不变', 'kept')} ${range(G_MAX + 1).every((g) => pipeD(DEFAULT_WORD.D, g).kappaKept) ? '✓' : '✗'}; NaN ${L('位型', 'patterns')} = ${NAN_COUNT} = 2⁵³ − 2`,
    atlas: () => MODES.map((k) => `${k}: ${PARTS[k].sum} ${PART_OK[k] ? '✓' : '✗'}`).join(', '),
    anchors: () =>
      [
        `kappaJetAt(1) = ⟨${JET.kappa1.map(fstr).join(', ')}⟩, η³ = ⟨${JET.cube.map(fstr).join(', ')}⟩`,
        `detGram3(1, pHalf, qHalf) = ${fstr(TRIAD)}`,
        `${L('六个生成元', 'six generators')}: ‖g‖² = 5 ${LPS.filter((x) => x.n2 === 5).length}/6, κ = 1/5 ${LPS.filter((x) => same(x.kappa, F(1, 5))).length}/6`,
        `split5 = outer ${MOD5.rank1}/6, ${L('零乘积', 'zero products')} ${MOD5.zero}/${MOD5.pairs}, ${L('与对立一致', 'agree with opposite')} ${MOD5.agree}/${MOD5.pairs}`,
        `[65/6] ${L('从', 'from')} 12: 130, ${L('停机', 'halts')}`,
        `cayley(1, 2) = (${fstr(CIRCLE.x)}, ${fstr(CIRCLE.y)}) ${CIRCLE.unit ? '✓' : '✗'}, κ(1, 3) + spread(1, 3) = ${fstr(CIRCLE.k)} + ${fstr(CIRCLE.s)}, (κ, spread, X, Y)(5, 0) = (${CIRCLE.anti.map(fstr).join(', ')}), κ(2<sup>g</sup>, 3·2<sup>g</sup>) = 9/10 ${SCALE ? '✓' : '✗'}`,
        `${L('双卡', 'dual charts')} (1/4, 0, 0)·(4, 0, 0): ${fstr(CHARTS[0].plusD)} + ${fstr(CHARTS[0].minusD)}, ‖out‖² = ${fstr(CHARTS[0].n2)}; (1, 0, 0)·(3, 0, 0): ${fstr(CHARTS[1].plusD)} + ${fstr(CHARTS[1].minusD)}, ‖out‖² = ${fstr(CHARTS[1].n2)}`,
        `x = (2, 1, 0, 0): I(x) = (${CONF.ix.map(fstr).join(', ')}), I(I(x)) = x ${CONF.back ? '✓' : '✗'}, N(I(x)) = ${fstr(CONF.nInv)}; sct((0, 1, 0, 0), x) = (${CONF.sct.map(fstr).join(', ')}) = I(I(x) + b) ${CONF.agree ? '✓' : '✗'}`,
        `quarterDepth(2<sup>6g</sup>, 1, 1, 1) = ${QD.map((x) => x.n).join(', ')} (g = 0 … 10) ${QD.every((x) => x.sound && x.least && x.n === 3 * x.g) ? '✓' : '✗'}`,
        `N = 25: ${SHELL.map((s) => `(${s.a}, ${s.b}) → ${fstr(s.measured)}, ${fstr(s.horizontal)}`).join('; ')}`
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
      const m = calc(),
        st = m.fr.step;
      return plain({
        scene: state.scene,
        mode: m.mode,
        cA: state.cA,
        cB: state.cB,
        cC: state.cC,
        g: state.g,
        m: state.m,
        t: clock.t,
        max: clock.max,
        playing: clock.playing,
        preset: cards.current,
        lens: state.lens,
        cam: state.cam,
        camera: { ...sc.cam },
        sel: state.sel,
        words: Object.fromEntries(MODES.map((k) => [k, hex(state.words[k])])),
        shown: { op: st.op, c: st.c, word: hex(st.w), popcnt: pc(st.w), hot: bitsOf(st.hot) },
        far: m.far,
        hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }
      });
    },
    pipeA: (w) => plain(pipeA(w == null ? DEFAULT_WORD.A : BigInt(w)).map((s) => ({ ...s, w: hex(s.w), hot: hex(s.hot) }))),
    pipeB: (w) => plain(pipeB(w == null ? DEFAULT_WORD.B : BigInt(w)).map((s) => ({ ...s, w: hex(s.w), hot: hex(s.hot), addr: hex(s.addr), k1: hex(s.k1), k2: hex(s.k2) }))),
    pipeC: (w) => plain(pipeC(w == null ? DEFAULT_WORD.C : BigInt(w)).map((s) => ({ ...s, w: hex(s.w), hot: hex(s.hot), lost: s.lost != null ? hex(s.lost) : null, lost2: hex(s.lost2) }))),
    pipeD: (g = 6, w) => plain({ ...pipeD(w == null ? DEFAULT_WORD.D : BigInt(w), clamp(g, 0, G_MAX)), w: null }),
    masks: { GR: hex(GR), QM: hex(QM), GUARD: hex(GUARD), M55: hex(M55), K1: hex(K1), K2: hex(K2), K4: hex(K4) },
    track: TRACK.slice(),
    defaults: Object.fromEntries(MODES.map((k) => [k, hex(DEFAULT_WORD[k])])),
    anchors: () => plain({ jet: JET, triad: TRIAD, lps: LPS, mod5: MOD5, swar: SWAR_CHECK, circle: CIRCLE, scale: SCALE, charts: CHARTS, conf: CONF, qd: QD, shell: SHELL, nan: NAN_COUNT }),
    roles: (md = 'A') => range(64).map((b) => roleOf(md, b)),
    presets: plain(PRESETS),
    setPreset: (id) => cards.pick(id),
    setLens: (v) => setLens(v),
    setMode: (md) => setMode(md),
    flip: (b) => flip(clamp(b, 0, 63)),
    /** Viewport coordinates of the amber handle at the rail value v, and of the top of cell b. */
    dragTarget: (v) => viewport(handleWorld(v)),
    cellTarget: (b) => viewport(cellTop(b, bitOf(calc().fr.step.w, b)))
  });
  window.__ALU64__ = PROBE;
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
