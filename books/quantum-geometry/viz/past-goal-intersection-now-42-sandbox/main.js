/* OMEGA//NOW-42 · Past ∩ Goal = Now = 42 (§38.25, MODEL)
   One rail λ ∈ [0, 1] and two choices per scene drive five scenes drawn as lit solids (kit.solid), all of them a
   MODEL representation of §38.25, not a standalone physical or kernel theorem:
     planes   the 64 words w = Σ zᵢ4ⁱ of 4³ with zᵢ = 2gᵢ + pᵢ, placed on {−3, −1, +1, +3}³ by zᵢ ↦ 2zᵢ − 3. The past
              plane 𝒫(p) = {w | (w & 0x15) = Σ pᵢ4ⁱ} (cyan) and the goal plane 𝒢(g) = {w | (w & 0x2A) = Σ 2gᵢ4ⁱ}
              (magenta) have 8 words each and meet in exactly one word Σ(2gᵢ + pᵢ)4ⁱ (violet); 𝒫₀ ∩ 𝒢₁ = {42},
              42 = 222₄ = 101010₂, antipode 63 − 42 = 21 = 111₄. λ slides the two planes in (MODEL transition).
     pauli    the 8 × 8 grid w = 8q + d: the 21 words with (w & (w >> 1)) = 0 (cyan towers), the 8 complements
              q = 7 − d, i.e. w = 56 − 7d (violet pillars, three 1s each), of which only 21 and 42 have no adjacent
              11; q > d keeps 42; the words 43..63 collide in [1:0], [3:2] or [5:4] (magenta), so max 𝒵₆₄ = 42 = 34 + 8.
     primes   the a × b × c block split into abc/a + abc/b + abc/c bricks and the leftover abc·δ, δ = 1 − Σ 1/aᵢ;
              the least positive δ over 2 ≤ a ≤ b ≤ c is 1/42, at (2, 3, 7) only; 42 = 21 + 14 + 6 + 1.
     catalan  the C₅ = 42 bracket trees of six factors in five sectors by the root split (14 + 5 + 4 + 5 + 14) and the
              ten-step Dyck path D((L, R)) = +1 D(L) −1 D(R) of the chosen tree.
     cubes    cos θ* = θ*: rational brackets 739/1000 < θ* < 37/50 from truncated cosine series, with 223/71 < π < 22/7
              46557/1100 < (180/π)θ* < 47286/1115 under the 360° convention; (−80538738812075974)³ +
              80435758145817515³ + 12602123297335631³ = 42 as BigInt, two 51-digit numbers sharing 49 leading digits.
   Every number is computed on the page: words are 6-bit integers, rationals exact BigInt fractions and the cubes
   BigInt. Colours come from TRV.palette at every frame: cyan, magenta, their mix with violet, violet, ink and dim on
   the stage; amber only for the current choice, the rail and the handle. Read-only probe: window.__NOW_42_LAB__. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const O3 = [0, 0, 0];
  const SCENES = ['planes', 'pauli', 'primes', 'catalan', 'cubes'];
  const VIEWS = { planes: [-0.62, 0.42], pauli: [-0.5, 0.66], primes: [-0.62, 0.42], catalan: [-0.32, 0.3], cubes: [-0.2, 0.24] };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUBS[+c] : c)).join('');
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const popc = (n) => { let c = 0; for (let m = n; m; m >>= 1) c += m & 1; return c; };
  const bitOf = (n, i) => (n >> i) & 1;
  const bin6 = (n) => n.toString(2).padStart(6, '0');
  const b4 = (n) => n.toString(4).padStart(3, '0');
  const bits3 = (n) => `${bitOf(n, 2)}${bitOf(n, 1)}${bitOf(n, 0)}`;
  const setStr = (a) => `{${a.join(', ')}}`;
  const vec = (x) => `(${x.map((v) => (v > 0 ? `+${v}` : mn(String(v)))).join(', ')})`;

  /* ---------- exact rationals (BigInt) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  function Q(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d === 0n) throw new RangeError('zero denominator');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
  const qsub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
  const qmul = (a, b) => Q(a.n * b.n, a.d * b.d);
  const qdiv = (a, b) => Q(a.n * b.d, a.d * b.n);
  const qsign = (a) => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qstr = (a) => mn(a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const qasc = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const Q1 = Q(1);
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));

  /* ---------- 1. the two orthogonal 2³ planes of 4³ ----------
     Word w = z₀ + 4z₁ + 16z₂ with zᵢ = 2gᵢ + pᵢ: bits 0, 2, 4 are the past bits pᵢ (mask 0x15 = 21), bits 1, 3, 5 the
     goal bits gᵢ (mask 0x2A = 42). A past choice p and a goal choice g are 3-bit numbers, bit i for axis i. */
  const PAST_MASK = 0x15, GOAL_MASK = 0x2A;
  const W64 = Array.from({ length: 64 }, (_, w) => w);
  const zOf = (w) => [0, 1, 2].map((i) => (w >> (2 * i)) & 3);
  const latX = (w) => zOf(w).map((z) => 2 * z - 3);
  const pastVal = (p) => [0, 1, 2].reduce((s, i) => s + bitOf(p, i) * 4 ** i, 0);
  const goalVal = (g) => [0, 1, 2].reduce((s, i) => s + 2 * bitOf(g, i) * 4 ** i, 0);
  const pastSet = (p) => W64.filter((w) => (w & PAST_MASK) === pastVal(p));
  const goalSet = (g) => W64.filter((w) => (w & GOAL_MASK) === goalVal(g));
  const meetFormula = (p, g) => [0, 1, 2].reduce((s, i) => s + (2 * bitOf(g, i) + bitOf(p, i)) * 4 ** i, 0);
  const PAIRS = { p0g1: { p: 0, g: 7 }, p7g0: { p: 7, g: 0 }, p2g5: { p: 2, g: 5 } }, PAIR_KEYS = Object.keys(PAIRS);
  const planeName = (key, kind) => {
    const pr = PAIRS[key];
    if (key === 'p0g1') return kind === 'p' ? '𝒫₀' : '𝒢₁';
    return kind === 'p' ? `𝒫(${bits3(pr.p)})` : `𝒢(${bits3(pr.g)})`;
  };
  const planesCache = new Map();
  /** Both planes as sets, their meet, the formula Σ(2gᵢ + pᵢ)4ⁱ and all 64 pairs (p, g), each meeting in one word. */
  function planesAudit(keyIn) {
    const key = PAIR_KEYS.includes(keyIn) ? keyIn : 'p0g1';
    if (planesCache.has(key)) return planesCache.get(key);
    const { p, g } = PAIRS[key], past = pastSet(p), goal = goalSet(g), meet = past.filter((w) => goal.includes(w));
    let singletons = true, agrees = true;
    const seen = new Set();
    for (let pp = 0; pp < 8; pp++) for (let gg = 0; gg < 8; gg++) {
      const gs = goalSet(gg), m = pastSet(pp).filter((w) => gs.includes(w));
      if (m.length !== 1) singletons = false; else { seen.add(m[0]); if (m[0] !== meetFormula(pp, gg)) agrees = false; }
    }
    const w = meet[0], anti = 63 - w;
    const out = {
      pair: key, p: bits3(p), g: bits3(g), pastValue: pastVal(p), goalValue: goalVal(g), past, goal, meet, formula: meetFormula(p, g),
      formulaAgrees: meet.length === 1 && w === meetFormula(p, g), allPairsSingleton: singletons, allPairsFormula: agrees, distinctMeets: seen.size,
      base4: b4(w), binary: bin6(w), lattice: latX(w), antipode: anti, antipodeBase4: b4(anti), antipodeBinary: bin6(anti), antipodeLattice: latX(anti),
      antipodeOutside: !past.includes(anti) && !goal.includes(anti), sum: w + anti, xor: w ^ anti, double: w === 2 * anti,
      masks: { past: '0x15', goal: '0x2A', and: PAST_MASK & GOAL_MASK, or: PAST_MASK | GOAL_MASK }, sizes: [past.length, goal.length]
    };
    planesCache.set(key, out);
    return out;
  }

  /* ---------- 2. the horizon complement and the Pauli No-11 ceiling ---------- */
  const adm = (w) => (w & (w >> 1)) === 0;
  const Z64 = W64.filter(adm);
  const COMP = Array.from({ length: 8 }, (_, d) => 56 - 7 * d);
  const isComp = (w) => (w >> 3) + (w & 7) === 7;
  /** The aligned bit pair where w meets an adjacent 11 first from the top: [5:4], [3:2] or [1:0]. */
  function collisionPair(w) {
    if (((w >> 4) & 3) === 3) return '[5:4]';
    if (((w >> 2) & 3) === 3) return '[3:2]';
    if ((w & 3) === 3) return '[1:0]';
    return adm(w) ? null : 'odd';
  }
  const FIB = [0, 1]; for (let k = 2; k < 20; k++) FIB.push(FIB[k - 1] + FIB[k - 2]);
  function zeck(n) { const parts = [], idx = []; let r = n; for (let k = FIB.length - 1; k >= 2 && r > 0; k--) if (FIB[k] <= r) { parts.push(FIB[k]); idx.push(k); r -= FIB[k]; k--; } return { parts, idx }; }
  const FILTER_KEYS = ['all64', 'complement8', 'pauli21', 'blocked43_63'], WITNESS = { w42: 42, w21: 21, w43: 43, w56: 56 }, WITNESS_KEYS = Object.keys(WITNESS);
  let pauliCache = null;
  function pauliAudit() {
    if (pauliCache) return pauliCache;
    let e0 = 1, e1 = 1;
    for (let n = 2; n <= 6; n++) { const t = e0 + e1; e1 = e0; e0 = t; }
    const survivors = COMP.filter(adm).sort((a, b) => a - b), lock = survivors.filter((w) => (w >> 3) > (w & 7));
    const above = W64.filter((w) => w > 42), classes = { '[1:0]': [], '[3:2]': [], '[5:4]': [] };
    let aligned = true;
    for (const w of above) { const c = collisionPair(w); if (classes[c]) classes[c].push(w); else aligned = false; }
    const z = zeck(42), cass = FIB[6] * FIB[8] - FIB[7] ** 2;
    pauliCache = {
      admissible: Z64.slice(), count: Z64.length, dpCount: e0 + e1, fib8: FIB[8], max: Math.max(...Z64), blocked: 64 - Z64.length,
      complements: COMP.slice(), complementWeights: COMP.map(popc), complementDensity: '3/6', survivors, lock, lockQD: lock.map((w) => [w >> 3, w & 7]),
      ceilingBlocked: above.every((w) => !adm(w)), alignedCollisions: aligned, collision: classes, collisionCounts: [classes['[1:0]'].length, classes['[3:2]'].length, classes['[5:4]'].length],
      zeckendorf: z.parts, zeckendorfIndices: z.idx, zeckendorfSum: z.parts.reduce((s, v) => s + v, 0), zeckendorfNonAdjacent: z.idx.every((k, i) => i === 0 || z.idx[i - 1] - k >= 2),
      cassini: { n: 6, value: cass, expected: -1, ok: cass === -1 }, fourTimes: 4 * 42, eightTimes: 8 * 21, thirteenSquareMinusOne: 13 * 13 - 1,
      witness: Object.fromEntries(WITNESS_KEYS.map((k) => { const w = WITNESS[k]; return [k, { w, binary: bin6(w), q: w >> 3, d: w & 7, admissible: adm(w), complement: isComp(w), collision: collisionPair(w) }]; }))
    };
    return pauliCache;
  }

  /* ---------- 3. the unit-fraction gap and the 2 × 3 × 7 block ---------- */
  const TRIPLE_KEYS = ['2-3-7', '2-3-8', '2-4-5', '3-3-4', '2-3-6'];
  const LAND = [[2, 3, 6], [2, 3, 7], [2, 3, 8], [2, 4, 4], [2, 4, 5], [2, 5, 5], [3, 3, 3], [3, 3, 4], [3, 4, 4], [4, 4, 4]];
  const tripleOf = (key) => String(key).split('-').map(Number);
  const tkey = (t) => t.join('-');
  const deficit = ([a, b, c]) => qsub(Q1, qadd(qadd(Q(1, a), Q(1, b)), Q(1, c)));
  let gapCache = null;
  /** Exhaustive over 2 ≤ a ≤ b ≤ c ≤ 60: the least positive gap, where it is reached, the flat triples and the
      least gap of each branch of the hand case analysis. */
  function gapSearch() {
    if (gapCache) return gapCache;
    const lim = 60, br = {}, flat = [];
    let best = null, at = [];
    const branch = (a, b, c) => (a >= 4 ? 'a≥4' : a === 3 ? 'a=3' : b >= 4 ? 'a=2,b≥4' : c >= 8 ? 'a=2,b=3,c≥8' : c === 7 ? 'a=2,b=3,c=7' : 'a=2,b=3,c≤6');
    for (let a = 2; a <= lim; a++) for (let b = a; b <= lim; b++) for (let c = b; c <= lim; c++) {
      const num = a * b * c - b * c - a * c - a * b, den = a * b * c;
      if (num === 0) flat.push([a, b, c]);
      if (num <= 0) continue;
      const k = branch(a, b, c);
      if (!br[k] || num * br[k][1] < br[k][0] * den) br[k] = [num, den, [a, b, c]];
      if (!best || num * best[1] < best[0] * den) { best = [num, den]; at = [[a, b, c]]; }
      else if (num * best[1] === best[0] * den) at.push([a, b, c]);
    }
    gapCache = { limit: lim, min: qasc(Q(best[0], best[1])), at, unique: at.length === 1, flat,
      branches: Object.fromEntries(Object.entries(br).map(([k, v]) => [k, { min: qasc(Q(v[0], v[1])), at: v[2] }])) };
    return gapCache;
  }
  const primesCache = new Map();
  function primesAudit(keyIn) {
    const t0 = tripleOf(keyIn == null ? '2-3-7' : keyIn);
    const t = t0.length === 3 && t0.every((v) => Number.isInteger(v) && v >= 2) ? t0.slice().sort((x, y) => x - y) : [2, 3, 7];
    const key = tkey(t);
    if (primesCache.has(key)) return primesCache.get(key);
    const [a, b, c] = t, N = a * b * c, parts = [N / a, N / b, N / c], d = deficit(t), res = N - parts[0] - parts[1] - parts[2];
    const gs = gapSearch();
    const out = {
      triple: t, N, parts, residual: res, deficit: qasc(d), residualIsNDeficit: qasc(qmul(Q(N), d)) === String(res), sumToOne: qasc(qadd(qadd(qadd(Q(1, a), Q(1, b)), Q(1, c)), d)) === '1',
      minimum: gs.min, minimumAt: gs.at, minimumUnique: gs.unique, searchLimit: gs.limit, flat: gs.flat, branches: gs.branches,
      landscape: LAND.map((u) => ({ triple: u, deficit: qasc(deficit(u)) }))
    };
    primesCache.set(key, out);
    return out;
  }

  /* ---------- 4. the 42 bracket trees and their Dyck paths ---------- */
  function gen(n) { if (n === 1) return ['L']; const out = []; for (let k = 1; k < n; k++) for (const l of gen(k)) for (const r of gen(n - k)) out.push([l, r]); return out; }
  const TREES = gen(6);
  const leafCount = (t) => (t === 'L' ? 1 : leafCount(t[0]) + leafCount(t[1]));
  const dyckOf = (t) => (t === 'L' ? [] : [1, ...dyckOf(t[0]), -1, ...dyckOf(t[1])]);
  const dyckStr = (d) => d.map((s) => (s > 0 ? 'U' : 'D')).join('');
  function bracketOf(t) { let i = 0; const go = (u) => (u === 'L' ? `A${sub(++i)}` : `(${go(u[0])}${go(u[1])})`); return go(t).slice(1, -1); }
  const sectorOf = (idx) => leafCount(TREES[idx][0]);
  const SECTORS = [1, 2, 3, 4, 5].map((k) => TREES.filter((t) => leafCount(t[0]) === k).length);
  const SECTOR_OFF = SECTORS.map((_, k) => SECTORS.slice(0, k).reduce((s, v) => s + v, 0));
  const DEFAULT_TREE = SECTOR_OFF[2];
  const heightsOf = (d) => d.reduce((h, s) => { h.push(h[h.length - 1] + s); return h; }, [0]);
  const CAT = [1]; for (let n = 1; n <= 5; n++) { let s = 0; for (let k = 0; k < n; k++) s += CAT[k] * CAT[n - 1 - k]; CAT.push(s); }
  let dyckAll = null;
  function allDyck() {
    if (dyckAll) return dyckAll;
    dyckAll = [];
    for (let m = 0; m < 1024; m++) {
      let h = 0, ok = true; const st = [];
      for (let i = 9; i >= 0; i--) { const s = (m >> i) & 1 ? 1 : -1; h += s; st.push(s); if (h < 0) { ok = false; break; } }
      if (ok && h === 0) dyckAll.push(dyckStr(st));
    }
    return dyckAll;
  }
  const catalanCache = new Map();
  function catalanAudit(idxIn) {
    const idx = clamp(Math.round(Number(idxIn)) || 0, 0, TREES.length - 1);
    if (catalanCache.has(idx)) return catalanCache.get(idx);
    const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
    const all = allDyck(), treeWords = TREES.map((t) => dyckStr(dyckOf(t))), tw = new Set(treeWords);
    const t = TREES[idx], d = dyckOf(t), k = sectorOf(idx);
    const out = {
      catalan: CAT.slice(), C5: CAT[5], binom10_5: binom(10, 5), ratio: binom(10, 5) / 6, trees: TREES.length, sectors: SECTORS.slice(), sectorSum: SECTORS.reduce((s, v) => s + v, 0),
      sectorFormula: [0, 1, 2, 3, 4].map((j) => CAT[j] * CAT[4 - j]), dyckWords: all.length, treeWordsDistinct: tw.size, bijection: tw.size === TREES.length && all.length === TREES.length && all.every((w) => tw.has(w)),
      tree: { index: idx, sector: k, local: idx - SECTOR_OFF[k - 1], sectorSize: SECTORS[k - 1], bracket: bracketOf(t), dyck: dyckStr(d), heights: heightsOf(d), ups: d.filter((s) => s > 0).length, leaves: leafCount(t), nonNegative: heightsOf(d).every((h) => h >= 0) }
    };
    catalanCache.set(idx, out);
    return out;
  }

  /* ---------- 5. the 42° floor of θ* and the three cubes ---------- */
  const CX = -80538738812075974n, CY = 80435758145817515n, CZ = 12602123297335631n;
  const THETA = (() => { let x = 0.7; for (let k = 0; k < 200; k++) x = Math.cos(x); return x; })();
  let cubesCache = null;
  function cubesAudit() {
    if (cubesCache) return cubesCache;
    const cx = CX ** 3n, cy = CY ** 3n, cz = CZ ** 3n, total = cx + cy + cz, yz = cy + cz, nx = -cx;
    const sYZ = yz.toString(), sNX = nx.toString(), absLen = (v) => (v < 0n ? -v : v).toString().length;
    let shared = 0; while (shared < sYZ.length && sYZ[shared] === sNX[shared]) shared++;
    const mod = (v, m) => ((v % m) + m) % m;
    const cubes9 = [...new Set(Array.from({ length: 9 }, (_, r) => (r ** 3) % 9))].sort((x, y) => x - y);
    const reach = new Set(); for (const u of cubes9) for (const v of cubes9) for (const w of cubes9) reach.add((u + v + w) % 9);
    const a = Q(739, 1000), b = Q(37, 50), sq = (x) => qmul(x, x);
    const t6 = (x) => { const x2 = sq(x), x4 = sq(x2), x6 = qmul(x4, x2); return qsub(qadd(qsub(Q1, qdiv(x2, Q(2))), qdiv(x4, Q(24))), qdiv(x6, Q(720))); };
    const t4 = (x) => { const x2 = sq(x), x4 = sq(x2); return qadd(qsub(Q1, qdiv(x2, Q(2))), qdiv(x4, Q(24))); };
    const lowNum = qmul(qsub(t6(a), a), Q(720n * 10n ** 18n)), highNum = qmul(qsub(t4(b), b), Q(24n * 50n ** 4n));
    const piLo = Q(223, 71), piHi = Q(22, 7), degLo = qdiv(qmul(Q(180), a), piHi), degHi = qdiv(qmul(Q(180), b), piLo);
    const deg = THETA * 180 / PI, turn = THETA / TAU;
    cubesCache = {
      x: CX.toString(), y: CY.toString(), z: CZ.toString(), sum: total.toString(), isFortyTwo: total === 42n,
      digits: [absLen(cx), absLen(cy), absLen(cz)], yzPlusDigits: sYZ.length, negXDigits: sNX.length, yz: sYZ, negX: sNX,
      sharedLeading: shared, sharedPrefix: sYZ.slice(0, shared), suffixYZ: sYZ.slice(shared), suffixNegX: sNX.slice(shared), lastThree: [sYZ.slice(-3), sNX.slice(-3)],
      residual: Number(sYZ.slice(shared)) - Number(sNX.slice(shared)), residualMatches: BigInt(sYZ.slice(shared)) - BigInt(sNX.slice(shared)) === total,
      mod3: [mod(CX, 3n), mod(CY, 3n), mod(CZ, 3n)].map(Number), cubesMod9: [mod(cx, 9n), mod(cy, 9n), mod(cz, 9n)].map(Number), nMod9: 42 % 9,
      cubeResidues9: cubes9, reachable9: [...reach].sort((x, y) => x - y), blocked9: [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((r) => !reach.has(r)),
      dottie: {
        a: qasc(a), b: qasc(b), lowerNumerator: qasc(lowNum), upperNumerator: qasc(highNum), lowerPositive: qsign(lowNum) > 0, upperNegative: qsign(highNum) < 0,
        piBounds: [qasc(piLo), qasc(piHi)], degLow: qasc(degLo), degHigh: qasc(degHi),
        degLowExcess: qasc(qsub(degLo, Q(42))), degHighExcess: qasc(qsub(degHi, Q(42))),
        floor42: qsign(qsub(degLo, Q(42))) > 0 && qsign(qsub(Q(43), degHi)) > 0,
        theta: THETA, deg, floor: Math.floor(deg), turn, turnBetween: ['7/60', '43/360'], turnInside: turn > 7 / 60 && turn < 43 / 360, unit: '360°'
      }
    };
    return cubesCache;
  }
  const CU = (() => { const c = cubesAudit(); return { digitsL: c.negX.split('').map(Number), digitsR: c.yz.split('').map(Number), degLowF: qnum(Q(46557, 1100)), degHighF: qnum(Q(47286, 1115)) }; })();

  /* ---------- state ---------- */
  const S = { scene: 'planes', lens: 'alg', lam: 1, pair: 'p0g1', link: true, filter: 'all64', witness: 'w42', triple: '2-3-7', bview: '42brick', tree: DEFAULT_TREE, focus: 'both', probe: 'n42' };
  const BVIEW_KEYS = ['42brick', 'landscape'], FOCUS_KEYS = ['both', 'dottie42', 'cubes42'], PROBE_KEYS = ['n42', 'mod9block', 'turnUnit'];
  function model() { return { pl: planesAudit(S.pair), pa: pauliAudit(), pr: primesAudit(S.triple), ca: catalanAudit(S.tree), cu: cubesAudit() }; }

  /* colours, read from the palette at every frame */
  let VM = '';
  const vmCol = () => { const m = TRV.rgb.magenta, v = TRV.rgb.violet; return `rgb(${[0, 1, 2].map((k) => Math.round((m[k] + v[k]) * 127.5)).join(', ')})`; };
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vm: () => VM, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.planes[0], pitch: VIEWS.planes[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  /** A frustum about the vertical through (cx, cy) between heights z0 < z1 with radii r0, r1 (n sides). */
  function pushFrustum(m, z0, z1, r0, r1, n = 32, cx = 0, cy = 0) {
    const b = m.vertices.length;
    for (let k = 0; k < n; k++) { const a = TAU * k / n; m.vertices.push([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z0]); }
    for (let k = 0; k < n; k++) { const a = TAU * k / n; m.vertices.push([cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z1]); }
    m.faces.push([...Array(n).keys()].map((k) => b + n - 1 - k), [...Array(n).keys()].map((k) => b + n + k));
    for (let k = 0; k < n; k++) { const k1 = (k + 1) % n; m.faces.push([b + k, b + k1, b + n + k1, b + n + k]); }
  }
  /** An annular sector prism in the x–z plane about c: radii r0 … r1, angles a0 … a1 from +x towards +z, y within ±hy. */
  function pushSector(m, c, r0, r1, a0, a1, hy, n) {
    const b = m.vertices.length, at = (r, a, y) => [c[0] + r * Math.cos(a), c[1] + y, c[2] + r * Math.sin(a)];
    for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; m.vertices.push(at(r0, a, -hy), at(r1, a, -hy), at(r0, a, hy), at(r1, a, hy)); }
    for (let k = 0; k < n; k++) {
      const i = b + 4 * k, j = i + 4;
      m.faces.push([i, i + 1, j + 1, j], [i + 2, j + 2, j + 3, i + 3], [i + 1, i + 3, j + 3, j + 1]);
      if (r0 > 0) m.faces.push([i, j, j + 2, i + 2]);
    }
    const e = b + 4 * n;
    m.faces.push([b, b + 2, b + 3, b + 1], [e, e + 1, e + 3, e + 2]);
  }
  /** The 12 edges of an axis-aligned cube of half size h as lines (two loops and four posts). */
  function wireBox(c, h, s) {
    const V = (a, b, z) => [c[0] + a * h, c[1] + b * h, c[2] + z * h];
    const loop = (z) => [V(-1, -1, z), V(1, -1, z), V(1, 1, z), V(-1, 1, z)];
    sc.line(loop(-1), Object.assign({ close: true }, s)); sc.line(loop(1), Object.assign({ close: true }, s));
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) sc.line([V(a, b, -1), V(a, b, 1)], s);
  }
  /** A point just in front of an axis-aligned cube of half size h centred at p, so a ring there is not swallowed. */
  function front(p, h) { const D = sc.facing(); return v3.add(p, v3.scale(D, h * (Math.abs(D[0]) + Math.abs(D[1]) + Math.abs(D[2])) + 0.012)); }
  function polyGroups(prefix, groups, edges) {
    for (const [role, m] of Object.entries(groups)) if (m.faces.length) sc.poly(`${prefix}-${role}`, m, { color: ROLE_COL[role](), edges: role === 'dm' ? false : edges });
  }
  const roleMeshes = () => ({ cy: mesh(), mg: mesh(), vm: mesh(), vi: mesh(), ik: mesh(), dm: mesh() });
  const cubeFit = (h, c = O3) => { const out = []; for (const a of [-1, 1]) for (const b of [-1, 1]) for (const z of [-1, 1]) out.push([c[0] + a * h, c[1] + b * h, c[2] + z * h]); return out; };
  const boxFit = (x0, x1, y0, y1, z0, z1) => { const out = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) out.push([x, y, z]); return out; };

  /* geometry of the five scenes (world units) */
  const UL = 0.17, CH = 0.1, DH = 0.058, WELD = 0.128, LX = 3 * UL + CH;
  const PAST_OFF = v3.scale([-0.81, -0.58, 0], 0.5), GOAL_OFF = [0, 0, 0.44];
  const latP = (w) => latX(w).map((x) => x * UL);
  const pastCentre = (p) => [0, 1, 2].map((i) => (2 * bitOf(p, i) - 1) * UL), goalCentre = (g) => [0, 1, 2].map((i) => (4 * bitOf(g, i) - 2) * UL);
  const PH = 2 * UL + CH + 0.02, GH = UL + CH + 0.02;
  const SP = 0.158, TW = 0.06;
  const cellP = (w) => [((w & 7) - 3.5) * SP, ((w >> 3) - 3.5) * SP, 0];
  const BS = 0.15, BH2 = 0.068, EXPL = [[0, 0, -0.2], [0, -0.22, 0.05], [0, 0.14, 0.14], [0.2, 0.16, 0.24]], BROLE = ['cy', 'mg', 'vm', 'vi'];
  const LAND_POS = LAND.map((t, k) => (k < 6 ? [-0.75 + 0.3 * k, -0.2, 0] : [-0.6 + 0.3 * (k - 6), 0.28, 0]));
  const LAND_H = (d, e) => 0.025 + 3.0 * qnum(d) * e;
  const TREE_Z0 = 0.98, TREE_DZ = 0.13, LEAF_DX = 0.2, DK = 0.12, DZ0 = -0.55, HU = 0.085, SEC_X = 0.84, SEC_DX = 0.13, SLAB = 0.032, SEC_Z0 = -0.6;
  const GC = [-0.86, 0, -0.18], GR = 0.7, GHY = 0.03, RUL = { x0: -1.0, len: 0.95, z: -0.5 };
  const degX = (deg) => RUL.x0 + (deg - 42) * RUL.len;
  const TX = 0.74, TZ0 = -0.66, LH = 0.0235, DW = 0.031, TG = 0.016, M9Z = -0.84, M9DX = 0.07;
  const layerZ = (p) => TZ0 + (50 - p + 0.5) * LH;
  /** The cells of the a × b × c block in (z, y, x) order: the first abc/a are the share 1/a, then 1/b, 1/c, the rest. */
  function brickCells(t) {
    const [a, b, c] = t, N = a * b * c, s0 = N / a, s1 = s0 + N / b, s2 = s1 + N / c, out = [];
    let k = 0;
    for (let iz = 0; iz < a; iz++) for (let iy = 0; iy < b; iy++) for (let ix = 0; ix < c; ix++) {
      out.push({ k, grp: k < s0 ? 0 : k < s1 ? 1 : k < s2 ? 2 : 3, p: [(ix - (c - 1) / 2) * BS, (iy - (b - 1) / 2) * BS, (iz - (a - 1) / 2) * BS] });
      k++;
    }
    return out;
  }
  const brickAt = (cell, e) => v3.add(cell.p, v3.scale(EXPL[cell.grp], e));
  /** Node positions of a bracket tree: leaves spread along x, an inner node above the middle of its children. */
  function treeLayout(t) {
    const nodes = [], edges = [];
    let li = 0, ui = 0;
    const go = (u, depth) => {
      const z = TREE_Z0 - depth * TREE_DZ;
      if (u === 'L') { const x = (li - 2.5) * LEAF_DX; li++; const n = { leaf: true, i: li, x, z }; nodes.push(n); return n; }
      const n = { leaf: false, up: ui++, z };
      nodes.push(n);
      const l = go(u[0], depth + 1), r = go(u[1], depth + 1);
      n.x = (l.x + r.x) / 2; edges.push([n, l], [n, r]);
      return n;
    };
    go(t, 0);
    return { nodes, edges };
  }
  const dyckV = (hts, k) => [(k - 5) * DK, -0.06, DZ0 + hts[k] * HU];
  function walkerAt(hts, r) {
    const k = clamp(Math.floor(r), 0, 9), f = clamp(r - k, 0, 1);
    return v3.lerp(dyckV(hts, k), dyckV(hts, k + 1), f);
  }
  const FIT = {
    planes: () => cubeFit(LX + 0.02).concat(cubeFit(PH, v3.add(pastCentre(PAIRS[S.pair].p), PAST_OFF)), cubeFit(GH, v3.add(goalCentre(PAIRS[S.pair].g), GOAL_OFF))),
    pauli: () => boxFit(-4 * SP - 0.03, 4 * SP + 0.03, -4 * SP - 0.03, 4 * SP + 0.03, -0.04, 0.56),
    primes: () => {
      if (S.bview === 'landscape') return boxFit(-0.95, 0.95, -0.36, 0.44, -0.05, 0.84);
      const out = [];
      for (const c of brickCells(tripleOf(S.triple))) for (const e of [0, 1]) out.push(...cubeFit(BH2, brickAt(c, e)));
      return out;
    },
    catalan: () => boxFit(-0.68, SEC_X + 4 * SEC_DX + 0.08, -0.1, 0.08, SEC_Z0 - 0.04, TREE_Z0 + 0.06),
    cubes: () => (S.focus === 'dottie42' ? boxFit(-1.04, 0.0, -0.06, 0.06, RUL.z - 0.06, GC[2] + GR + 0.1)
      : S.focus === 'cubes42' ? boxFit(TX - 0.38, TX + 0.38, -0.06, 0.06, M9Z - 0.05, TZ0 + 51 * LH + 0.04)
        : boxFit(-1.04, TX + 0.36, -0.06, 0.06, M9Z - 0.05, GC[2] + GR + 0.1))
  };
  const fitKey = () => `${S.scene}|${S.scene === 'planes' ? S.pair : S.scene === 'primes' ? `${S.bview}|${S.triple}` : S.scene === 'cubes' ? S.focus : ''}`;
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
    const anchor = S.scene === 'planes' ? drawPlanes(Mx, at) : S.scene === 'pauli' ? drawPauli(Mx, at) : S.scene === 'primes' ? drawPrimes(Mx, at) : S.scene === 'catalan' ? drawCatalan(Mx, at) : drawCubes(Mx, at);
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

  /* -- scene 1: the past plane and the goal plane close into 4³ and weld one word -- */
  function plAnchor(lam) {
    const e = smooth(lam), pr = PAIRS[S.pair], c = latP(meetFormula(pr.p, pr.g));
    const mid = v3.add(c, v3.scale(v3.add(PAST_OFF, GOAL_OFF), (1 - e) / 2));
    return v3.add(mid, v3.scale(camAxes().U, WELD + 0.1));
  }
  function drawPlanes(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', A = Mx.pl, pr = PAIRS[S.pair];
    const po = v3.scale(PAST_OFF, 1 - e), go = v3.scale(GOAL_OFF, 1 - e), w0 = A.meet[0], anti = A.antipode;
    const pastS = new Set(A.past), goalS = new Set(A.goal), welded = e > 0.985;
    const g = roleMeshes();
    for (const w of W64) {
      const c = latP(w);
      if (w === w0) {
        if (welded) pushBox(g.vi, c, WELD);
        else { pushBox(g.cy, v3.add(c, po), CH); pushBox(g.mg, v3.add(c, go), CH * 0.86); }
      } else if (pastS.has(w)) pushBox(g.cy, v3.add(c, po), CH);
      else if (goalS.has(w)) pushBox(g.mg, v3.add(c, go), CH);
      else if (S.link && w === anti) pushBox(g.vm, c, CH * 0.9);
      else pushBox(g.dm, c, DH);
    }
    polyGroups('pl', g, P.ink);
    wireBox(O3, LX + 0.04, { color: P.ink, width: 1, alpha: 0.35 });
    wireBox(v3.add(pastCentre(pr.p), po), PH, { color: P.cyan, width: 1.4, dash: [4, 3], alpha: 0.9 });
    wireBox(v3.add(goalCentre(pr.g), go), GH, { color: P.magenta, width: 1.4, dash: [4, 3], alpha: 0.9 });
    const cm = latP(w0), here = welded ? cm : v3.lerp(v3.add(cm, po), v3.add(cm, go), 0.5);
    if (welded) sc.ring(front(cm, WELD), { color: P.ink, r: 15, key: 'meet' });
    else sc.line([v3.add(cm, po), v3.add(cm, go)], { color: P.violet, width: 1.6, dash: [3, 3], alpha: 0.9 });
    if (S.link) {
      const ca = latP(anti);
      sc.line([here, ca], { color: P.ink, width: 1.3, dash: [4, 3], alpha: 0.85 });
      sc.ring(front(ca, CH * 0.9), { color: P.ink, r: 12, key: 'antipode' });
    }
    const pn = planeName(S.pair, 'p'), gn = planeName(S.pair, 'g');
    const pCorner = v3.add(v3.add(pastCentre(pr.p), po), [-PH, -PH, -PH]), gCorner = v3.add(v3.add(goalCentre(pr.g), go), [GH, GH, GH]);
    at(pCorner, phys ? L(`过去的凹槽 ${pn}（偶位已落锁）`, `the notch of the past ${pn} (even bits locked)`) : `${pn} = ${setStr(A.past)}`, 'raw c-cy backed small', 7, [-1, 0.5]);
    at(gCorner, phys ? L(`目标的凸钥 ${gn}（奇位追寻）`, `the key of the goal ${gn} (odd bits sought)`) : `${gn} = ${setStr(A.goal)}`, 'raw c-mg backed small', 7, [0.6, -1]);
    const mTxt = welded ? (phys ? L(`现在 = ${w0}`, `now = ${w0}`) : `${pn} ∩ ${gn} = {${w0}} · ${w0} = ${A.base4}₄ = ${A.binary}₂`) : `${w0} = ${A.base4}₄`;
    at(here, mTxt, 'raw c-vi backed small', 10, [1, -0.5]);
    if (S.link) at(latP(anti), phys ? L(`对径归藏 ${anti} = ${A.antipodeBase4}₄`, `antipodal release ${anti} = ${A.antipodeBase4}₄`) : `63 − ${w0} = ${anti} = ${A.antipodeBase4}₄ · ${vec(A.antipodeLattice)}`, 'raw c-vm backed small', 8, [-1, 0.4]);
    return plAnchor(lam);
  }

  /* -- scene 2: the [q₃ | d₃] grid, the complement pillars and the No-11 ceiling -- */
  /** [role, height, cyan cap] of the word w under a filter at the eased progress e. */
  function pauliCell(w, f, e) {
    const a = adm(w), c = isComp(w), pill = 0.08 + 0.42 * e, tower = 0.05 + 0.24 * e, low = 0.03 + 0.05 * e, flat = 0.014;
    if (f === 'blocked43_63') {
      if (w > 42) { const k = collisionPair(w); return ['mg', 0.04 + (k === '[5:4]' ? 0.3 : k === '[3:2]' ? 0.18 : 0.09) * e, false]; }
      if (w === 42) return ['vi', pill, true];
      return a ? ['cy', low, false] : ['dm', flat, false];
    }
    if (f === 'complement8') return c ? ['vi', pill, a] : ['dm', flat, false];
    if (f === 'pauli21') return a ? (c ? ['vi', pill, true] : ['cy', tower, false]) : ['dm', flat, false];
    return c ? ['vi', pill, a] : a ? ['cy', tower, false] : ['mg', low, false];
  }
  const capTop = (w, f, e) => { const [, h, cap] = pauliCell(w, f, e); return h + (cap ? 0.024 : 0); };
  const paAnchor = (lam) => { const c = cellP(42); return [c[0], c[1], capTop(42, S.filter, smooth(lam)) + 0.075]; };
  function drawPauli(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', f = S.filter, pa = Mx.pa;
    const plate = mesh(); pushBox3(plate, [0, 0, -0.016], 4 * SP + 0.02, 4 * SP + 0.02, 0.012);
    sc.poly('pa-plate', plate, { color: P.dim, edges: false });
    const g = roleMeshes();
    for (const w of W64) {
      const [role, h, cap] = pauliCell(w, f, e), c = cellP(w);
      pushBox3(g[role], [c[0], c[1], h / 2], TW, TW, h / 2);
      if (cap) pushBox3(g.cy, [c[0], c[1], h + 0.012], TW * 1.08, TW * 1.08, 0.012);
    }
    polyGroups('pa', g, P.ink);
    const X = (d) => (d - 3.5) * SP, Y = (q) => (q - 3.5) * SP;
    sc.line([[X(-0.5), Y(5.5), 0.004], [X(2.5), Y(5.5), 0.004], [X(2.5), Y(4.5), 0.004], [X(7.5), Y(4.5), 0.004]], { color: P.ink, width: 2, dash: [5, 3], alpha: 0.95 });
    if (f !== 'pauli21' && f !== 'blocked43_63') sc.line(COMP.slice().reverse().map((w) => { const c = cellP(w); return [c[0], c[1], capTop(w, f, e) + 0.01]; }), { color: P.violet, width: 1.4, dash: [4, 3], alpha: 0.85 });
    const ww = WITNESS[S.witness], cw = cellP(ww), tw = capTop(ww, f, e);
    sc.ring([cw[0], cw[1], tw + 0.03], { color: P.ink, r: 13, key: 'witness' });
    const wi = pa.witness[S.witness];
    const wTxt = `${ww} = ${wi.binary}₂ · q = ${wi.q}, d = ${wi.d}${wi.admissible ? '' : ` · 11 @ ${wi.collision}`}`;
    if (ww !== 42) at([cw[0], cw[1], tw], wTxt, `raw ${wi.admissible ? 'c-cy' : 'c-mg'} backed small`, 9, [1, -0.6]);
    const c42 = cellP(42);
    at([c42[0], c42[1], capTop(42, f, e)], phys ? L('42：q &gt; d 时目标主导的“现在”', '42: the "now" where the goal dominates, q &gt; d') : (ww === 42 ? `42 = ${wi.binary}₂ = 34 + 8 · q = 5 &gt; d = 2` : '42 = 34 + 8 = F₉ + F₆'), 'raw c-vi backed small', 10, [1, -1]);
    at([X(7.5), Y(4.5), 0.004], L('上确界：43..63 全有相邻 11', 'ceiling: 43..63 all have an adjacent 11'), 'raw c-ik backed small', 7, [1, 0.5]);
    if (f === 'all64' || f === 'complement8') { const c = cellP(56); at([c[0], c[1], capTop(56, f, e)], phys ? L('凹槽 d 与凸钥 q = 7 − d', 'notch d and key q = 7 − d') : 'q = 7 − d · popcnt = 3', 'raw c-vi backed small', 6, [-1, -0.6]); }
    if (f === 'pauli21' || f === 'all64') { const c = cellP(0); at([c[0], c[1], capTop(0, f, e)], `|𝒵₆₄| = ${pa.count} = F₈`, 'raw c-cy backed small', 5, [-1, 0.6]); }
    if (f === 'blocked43_63') { const c = cellP(63); at([c[0], c[1], capTop(63, f, e)], '[5:4] 16 · [3:2] 4 · [1:0] 1', 'raw c-mg backed small', 6, [1, -0.6]); }
    at([X(-0.6), Y(-0.6), 0], 'd →', 'raw c-dm backed small', 2, [-0.6, 1]);
    at([X(-0.6), Y(7.6), 0], 'q ↑', 'raw c-dm backed small', 2, [-1, -0.4]);
    return paAnchor(lam);
  }

  /* -- scene 3: the 2 × 3 × 7 block and the landscape of gaps -- */
  function prAnchor(lam) {
    const e = smooth(lam), t = tripleOf(S.triple);
    if (S.bview === 'landscape') {
      const k = LAND.findIndex((u) => tkey(u) === S.triple), d = deficit(t);
      if (k < 0 || qsign(d) <= 0) return null;
      const p = LAND_POS[k]; return [p[0], p[1], LAND_H(d, e) + 0.08];
    }
    const cells = brickCells(t), last = cells[cells.length - 1];
    return v3.add(brickAt(last, e), [0, 0, BH2 + 0.08]);
  }
  function drawPrimes(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', pr = Mx.pr, t = pr.triple;
    if (S.bview === 'landscape') {
      const pl = mesh(); pushBox3(pl, [0, 0.04, -0.02], 0.95, 0.42, 0.02); sc.poly('pr-plinth', pl, { color: P.dim, edges: false });
      const g = roleMeshes();
      LAND.forEach((u, k) => {
        const d = deficit(u), pos = LAND_POS[k], h = qsign(d) > 0 ? LAND_H(d, e) : 0.025, role = qsign(d) <= 0 ? 'cy' : tkey(u) === '2-3-7' ? 'vi' : 'mg';
        pushFrustum(g[role], 0, h, 0.085, 0.075, 28, pos[0], pos[1]);
      });
      polyGroups('pr-l', g, P.ink);
      const ks = LAND.findIndex((u) => tkey(u) === S.triple);
      if (ks >= 0) { const p = LAND_POS[ks], d = deficit(LAND[ks]); sc.ring([p[0], p[1] - 0.09, (qsign(d) > 0 ? LAND_H(d, e) : 0.025) / 2], { color: P.ink, r: 14, key: 'triple' }); }
      LAND.forEach((u, k) => {
        const d = deficit(u), p = LAND_POS[k], h = qsign(d) > 0 ? LAND_H(d, e) : 0.025, mine = tkey(u) === S.triple, is237 = tkey(u) === '2-3-7';
        if (!mine && !is237 && k !== 9) return;
        const txt = `(${u.join(', ')}) · δ = ${qstr(d)}`;
        at([p[0], p[1], h], is237 && phys ? L('(2, 3, 7)：偏离平直的最小正曲率', '(2, 3, 7): least positive curvature off the flat') : txt, `raw ${qsign(d) <= 0 ? 'c-cy' : is237 ? 'c-vi' : 'c-mg'} backed small`, mine ? 10 : is237 ? 9 : 4, [0.4, -1]);
      });
      at([-0.75, -0.2, 0.025], L('δ = 0：(2, 3, 6)、(2, 4, 4)、(3, 3, 3)', 'δ = 0: (2, 3, 6), (2, 4, 4), (3, 3, 3)'), 'raw c-cy backed small', 5, [-0.6, 1]);
      return prAnchor(lam);
    }
    const cells = brickCells(t), g = roleMeshes(), groups = [[], [], [], []];
    for (const c of cells) { const p = brickAt(c, e); pushBox(g[BROLE[c.grp]], p, BH2); groups[c.grp].push(p); }
    polyGroups('pr-b', g, P.ink);
    const last = cells[cells.length - 1];
    if (pr.residual > 0) sc.ring(front(brickAt(last, e), BH2), { color: P.ink, r: 13, key: 'residual' });
    const cen = (ps) => v3.scale(ps.reduce((s, p) => v3.add(s, p), O3), 1 / ps.length);
    const [a, b, c] = t, names = phys ? [L(`1/${a} · 玻恩配对的平方`, `1/${a} · the square of the Born pairing`), L(`1/${b} · 空间维数`, `1/${b} · spatial dimension`), L(`1/${c} · 非零陪集`, `1/${c} · nonzero cosets`)] : [`1/${a}`, `1/${b}`, `1/${c}`];
    if (groups[0].length) at(cen(groups[0]), `${names[0]} · ${pr.parts[0]}`, 'raw c-cy backed small', 7, [-1, 0.6]);
    if (groups[1].length) at(cen(groups[1]), `${names[1]} · ${pr.parts[1]}`, 'raw c-mg backed small', 7, [-1, -0.6]);
    if (groups[2].length) at(cen(groups[2]), `${names[2]} · ${pr.parts[2]}`, 'raw c-vm backed small', 7, [1, -0.8]);
    at(pr.residual > 0 ? brickAt(last, e) : [0, 0, (a / 2) * BS + 0.1], pr.residual > 0 ? `δ = ${qstr(Q(pr.residual, pr.N))} · ${pr.residual}` : L('δ = 0：一块不剩（平直）', 'δ = 0: nothing left (flat)'), 'raw c-vi backed small', 10, [1, -0.6]);
    return prAnchor(lam);
  }

  /* -- scene 4: the chosen bracket tree, its Dyck skyline and the five sector towers -- */
  function caAnchor(lam) { const hts = heightsOf(dyckOf(TREES[S.tree])); return v3.add(walkerAt(hts, 10 * smooth(lam)), [0, 0, 0.07]); }
  function drawCatalan(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', ca = Mx.ca, T = TREES[S.tree], d = dyckOf(T), hts = heightsOf(d), r = 10 * e;
    const upPos = []; d.forEach((s, k) => { if (s > 0) upPos.push(k); });
    const g = roleMeshes(), lay = treeLayout(T);
    for (const n of lay.nodes) {
      if (n.leaf) pushBox(g.cy, [n.x, 0, n.z], 0.03);
      else pushBox(r >= upPos[n.up] + 1 - 1e-9 ? g.mg : g.dm, [n.x, 0, n.z], 0.036);
    }
    for (let k = 1; k <= 10; k++) {
      const top = Math.max(hts[k - 1], hts[k]) * HU, h = top + 0.02, xc = ((k - 1) - 5 + 0.5) * DK, shown = r >= k - 1e-9;
      pushBox3(shown ? (d[k - 1] > 0 ? g.mg : g.cy) : g.dm, [xc, 0, DZ0 - 0.02 + h / 2], 0.05, 0.04, h / 2);
    }
    const kSel = sectorOf(S.tree);
    for (let k = 1; k <= 5; k++) for (let j = 0; j < SECTORS[k - 1]; j++) {
      const idx = SECTOR_OFF[k - 1] + j, role = idx === S.tree ? 'vi' : k === kSel ? 'vm' : 'dm';
      pushBox3(g[role], [SEC_X + SEC_DX * (k - 1), 0, SEC_Z0 + j * SLAB + 0.013], 0.05, 0.05, 0.013);
    }
    polyGroups('ca', g, P.ink);
    for (const [a, b] of lay.edges) sc.line([[a.x, 0, a.z], [b.x, 0, b.z]], { color: P.ink, width: 1.4, alpha: 0.85 });
    const V = (k) => dyckV(hts, k), done = [];
    for (let k = 0; k <= Math.floor(r); k++) done.push(V(k));
    if (r < 10) done.push(walkerAt(hts, r));
    if (done.length > 1) sc.line(done, { color: P.ink, width: 2.2 });
    if (r < 10) sc.line([walkerAt(hts, r), ...Array.from({ length: 10 - Math.floor(r) }, (_, j) => V(Math.floor(r) + 1 + j))], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.45 });
    sc.line([[-5 * DK, -0.06, DZ0], [5 * DK, -0.06, DZ0]], { color: P.dim, width: 1, dash: [2, 3], alpha: 0.8 });
    const loc = S.tree - SECTOR_OFF[kSel - 1];
    sc.ring([SEC_X + SEC_DX * (kSel - 1), -0.06, SEC_Z0 + loc * SLAB + 0.013], { color: P.ink, r: 10, key: 'tree' });
    const root = lay.nodes[0];
    at([root.x, 0, root.z], ca.tree.bracket, 'raw c-vi backed', 10, [0, -1]);
    for (const n of lay.nodes) if (n.leaf) at([n.x, 0, n.z], `A${sub(n.i)}`, 'raw c-cy small', 3, [0, 1], true);
    at(V(10), phys ? L('向未来敞开 +1 · 向过去收束 −1', 'open to the future +1 · close to the past −1') : `D(T) = ${ca.tree.dyck}`, 'raw c-mg backed small', 8, [1, 0.6]);
    at([SEC_X + 2 * SEC_DX, 0, SEC_Z0 + 14 * SLAB + 0.03], `14 + 5 + 4 + 5 + 14 = ${ca.C5}`, 'raw c-ik backed small', 9, [0, -1]);
    at([SEC_X + SEC_DX * (kSel - 1), 0, SEC_Z0 + loc * SLAB], `k = ${kSel} · C${sub(kSel - 1)}C${sub(5 - kSel)} = ${SECTORS[kSel - 1]} · #${loc + 1}`, 'raw c-vm backed small', 7, [1, 0.5]);
    return caAnchor(lam);
  }

  /* -- scene 5: the θ* gauge with its vernier and the 51-digit cube tower -- */
  function cuAnchor(lam) {
    const e = smooth(lam);
    if (S.focus === 'cubes42') { const f = Math.min(49 * e, 50.5); return [TX, -0.08, TZ0 + (51 - f) * LH + 0.04]; }
    const phi = THETA * e, rr = GR + 0.07;
    return [GC[0] + rr * Math.cos(phi), -GHY - 0.05, GC[2] + rr * Math.sin(phi)];
  }
  function drawCubes(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys', cu = Mx.cu, turn = S.probe === 'turnUnit';
    const showG = S.focus !== 'cubes42', showT = S.focus !== 'dottie42';
    if (showG) {
      const disc = mesh(); pushSector(disc, GC, 0, GR, 0, PI / 2, GHY, 36); sc.poly('cu-disc', disc, { color: P.dim, edges: false });
      const rul = mesh(); pushBox3(rul, [RUL.x0 + RUL.len / 2, 0, RUL.z - 0.012], RUL.len / 2 + 0.03, 0.035, 0.012); sc.poly('cu-ruler', rul, { color: P.dim, edges: false });
      const g = roleMeshes();
      pushSector(g.vi, GC, 0.28 * GR, GR, 42 * PI / 180, 43 * PI / 180, GHY + 0.014, 2);
      const xa = degX(CU.degLowF), xb = degX(CU.degHighF), hb = 0.014 + 0.05 * e;
      pushBox3(g.mg, [(xa + xb) / 2, 0, RUL.z + hb / 2], (xb - xa) / 2, 0.03, hb / 2);
      pushBox3(g.vi, [degX(cu.dottie.deg), -0.004, RUL.z + 0.045], 0.004, 0.036, 0.045);
      polyGroups('cu-g', g, P.ink);
      const yF = -GHY - 0.02, on = (r, a, y = yF) => [GC[0] + r * Math.cos(a), y, GC[2] + r * Math.sin(a)];
      for (let dg = 0; dg <= 90; dg += 10) sc.line([on(0.9 * GR, dg * PI / 180, -GHY - 0.004), on(GR, dg * PI / 180, -GHY - 0.004)], { color: P.ink, width: 1, alpha: 0.7 });
      for (let t = 0; t <= 10; t++) { const x = degX(42 + t / 10), h = t % 5 === 0 ? 0.06 : 0.035; sc.line([[x, -0.04, RUL.z], [x, -0.04, RUL.z + h]], { color: P.ink, width: 1, alpha: 0.75 }); }
      const phi = THETA * e, o = [GC[0], yF, GC[2]], tip = on(GR, phi);
      if (phi > 0.003) sc.tube('cu-arc', Array.from({ length: 41 }, (_, k) => on(GR, phi * k / 40)), { r: 0.012, color: P.cyan });
      sc.arrow(o, tip, { color: P.ink, width: 1.6, headSize: 8 });
      const zb = GC[2] - 0.05, zs = GC[2] - 0.1, xr = GC[0] + GR * phi, xs = GC[0] + GR * Math.cos(phi);
      if (phi > 0.003) sc.tube('cu-rod', [[GC[0], yF, zb], [xr, yF, zb]], { r: 0.011, color: P.cyan });
      sc.tube('cu-shadow', [[GC[0], yF, zs], [xs, yF, zs]], { r: 0.011, color: P.violet });
      if (Math.abs(xs - xr) > 0.004) sc.line([[xr, yF, zb], [xs, yF, zb]], { color: P.magenta, width: 3.2 });
      sc.line([tip, [xs, yF, zs]], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.8 });
      sc.bead(tip, { color: P.violet, r: 4, key: 'tip' });
      at(on(GR, 42.5 * PI / 180), phys ? L('42°：与主虹焦散角的启发式呼应', '42°: a heuristic echo of the rainbow caustic') : '42° ≤ deg θ* &lt; 43°', 'raw c-vi backed small', 9, [1, -0.8]);
      at([GC[0] + GR * 0.5, yF, zs], e > 0.98 ? (phys ? L('影与弧等长：cos θ* = θ*', 'shadow equals arc: cos θ* = θ*') : 'r cos θ* = rθ*') : `r cos φ · rφ · φ = ${fix(phi * 180 / PI, 1)}°`, 'raw c-vi backed small', 7, [0.3, 1]);
      at([(xa + xb) / 2, 0, RUL.z + hb], turn ? `${qstr(Q(46557, 396000))} &lt; θ*/2π &lt; ${qstr(Q(47286, 401400))}` : '46557/1100 &lt; deg θ* &lt; 47286/1115', 'raw c-mg backed small', 8, [0.2, -1]);
      at([degX(42), 0, RUL.z], turn ? '7/60' : '42°', 'raw c-ik small', 6, [-1, 0.3], true);
      at([degX(43), 0, RUL.z], turn ? '43/360' : '43°', 'raw c-ik small', 6, [1, 0.3], true);
    }
    if (showT) {
      const g = roleMeshes(), f = 49 * e, top = TZ0 + 51 * LH;
      pushBox3(g.dm, [TX, 0.012, (TZ0 + top) / 2], 0.009, 0.02, (top - TZ0) / 2);
      for (let p = 0; p < 51; p++) {
        const zc = layerZ(p), dl = CU.digitsL[p], dr = CU.digitsR[p], s = p < 49 ? 1 - clamp(f - p, 0, 1) : 1;
        if (s < 0.03) { pushBox3(g.dm, [TX, 0, zc], 0.03, 0.024, LH * 0.36); continue; }
        if (dl) pushBox3(g.cy, [TX - TG - DW * dl * s / 2, 0, zc], DW * dl * s / 2, 0.028, LH * 0.4); else pushBox3(g.dm, [TX - TG - 0.005, 0, zc], 0.005, 0.024, LH * 0.36);
        if (dr) pushBox3(g.mg, [TX + TG + DW * dr * s / 2, 0, zc], DW * dr * s / 2, 0.028, LH * 0.4); else pushBox3(g.dm, [TX + TG + 0.005, 0, zc], 0.005, 0.024, LH * 0.36);
      }
      if (e >= 0.98) for (const [p, dgt] of [[49, 4], [50, 2]]) pushBox3(g.vi, [TX, -0.05, layerZ(p)], DW * dgt / 2, 0.014, LH * 0.44);
      polyGroups('cu-t', g, false);
      const m9 = roleMeshes(), blk = new Set(cu.blocked9);
      for (let k = 0; k < 9; k++) {
        const c = [TX + (k - 4) * M9DX, 0, M9Z];
        pushBox(blk.has(k) ? m9.dm : (k === 6 && S.probe === 'n42') ? m9.vi : m9.cy, c, 0.022);
      }
      polyGroups('cu-m', m9, P.ink);
      const ringAt = (k, key) => sc.ring(front([TX + (k - 4) * M9DX, 0, M9Z], 0.022), { color: P.ink, r: 11, key });
      if (S.probe === 'n42') ringAt(6, 'mod9');
      if (S.probe === 'mod9block') { ringAt(4, 'mod9a'); ringAt(5, 'mod9b'); }
      at([TX - 0.16, 0, top], L('−x³ · 51 位', '−x³ · 51 digits'), 'raw c-cy backed small', 7, [-1, -0.4]);
      at([TX + 0.16, 0, top], L('y³ + z³ · 51 位', 'y³ + z³ · 51 digits'), 'raw c-mg backed small', 7, [1, -0.4]);
      if (e >= 0.98) at([TX, -0.05, layerZ(50)], phys ? L('余数 42：抵消之后的“现在”', 'remainder 42: the "now" after cancellation') : '66 − 24 = 42', 'raw c-vi backed small', 10, [1, 0.3]);
      else at([TX, 0, layerZ(Math.min(48, Math.floor(f)))], L(`已抵消 ${Math.floor(f)} / 49 位`, `${Math.floor(f)} / 49 digits cancelled`), 'raw c-ik backed small', 8, [1, -0.2]);
      const m9txt = S.probe === 'mod9block' ? L('N ≡ ±4 (mod 9)：4 与 5 受阻', 'N ≡ ±4 (mod 9): 4 and 5 blocked') : S.probe === 'n42' ? '42 ≡ 6 ≡ (−1) + (−1) + (−1)' : L('立方模 9 ∈ {0, ±1}', 'cubes mod 9 ∈ {0, ±1}');
      at([TX, 0, M9Z], m9txt, `raw ${S.probe === 'n42' ? 'c-vi' : 'c-ik'} backed small`, 9, [1, 0.8]);
    }
    return cuAnchor(lam);
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'planes' ? plAnchor(lam) : S.scene === 'pauli' ? paAnchor(lam) : S.scene === 'primes' ? prAnchor(lam) : S.scene === 'catalan' ? caAnchor(lam) : cuAnchor(lam));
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
    planes: (phys) => [['cy', phys ? L('过去的凹槽（偶位已落锁）· 8', 'notch of the past (even bits locked) · 8') : L('过去平面 𝒫(p) · 8 个字', 'past plane 𝒫(p) · 8 words')],
      ['mg', phys ? L('目标的凸钥（奇位追寻）· 8', 'key of the goal (odd bits sought) · 8') : L('目标平面 𝒢(g) · 8 个字', 'goal plane 𝒢(g) · 8 words')],
      ['vi', phys ? L('现在 · 唯一交点', 'now · the single meet') : L('唯一交点', 'the single meet')]].concat(S.link ? [['vm', L('对径 63 − w', 'antipode 63 − w')]] : []),
    pauli: (phys) => (S.filter === 'blocked43_63'
      ? [['mg', L('相邻 11：[5:4] 高 · [3:2] 中 · [1:0] 低', 'adjacent 11: [5:4] tall · [3:2] mid · [1:0] low')], ['vi', L('上确界 42', 'ceiling 42')], ['cy', L('其余合法字', 'other admissible words')]]
      : [['cy', L('无相邻 11 · 21', 'no adjacent 11 · 21')], ['vi', phys ? L('凹槽—凸钥 q = 7 − d · 8', 'notch and key q = 7 − d · 8') : L('互补 q = 7 − d · 8', 'complement q = 7 − d · 8')], ['mg', L('相邻 11 · 43', 'adjacent 11 · 43')]]),
    primes: () => {
      if (S.bview === 'landscape') return [['cy', L('δ = 0 平直', 'δ = 0 flat')], ['mg', 'δ &gt; 0'], ['vi', L('(2, 3, 7)：δ = 1/42', '(2, 3, 7): δ = 1/42')]];
      const pr = primesAudit(S.triple), [a, b, c] = pr.triple;
      return [['cy', `1/${a} · ${pr.parts[0]}`], ['mg', `1/${b} · ${pr.parts[1]}`], ['vm', `1/${c} · ${pr.parts[2]}`], ['vi', `δ · ${pr.residual}`]];
    },
    catalan: () => [['mg', L('内部结点 · +1 步', 'inner nodes · +1 steps')], ['cy', L('叶 · −1 步', 'leaves · −1 steps')], ['vm', L('选中扇区', 'chosen sector')], ['vi', L('选中的树', 'chosen tree')]],
    cubes: () => [['cy', S.focus === 'cubes42' ? L('−x³ 各位', 'digits of −x³') : L('θ* 的弧 · −x³ 各位', 'arc of θ* · digits of −x³')], ['mg', L('未闭合的差 · y³ + z³ 各位', 'gap still open · digits of y³ + z³')], ['vi', L('cos 影 · 42°–43° 楔 · 余数 42', 'cos shadow · 42°–43° wedge · remainder 42')]]
  };
  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fix(v, 3) : two;
  };
  const lamText = (lam) => (lam <= 0 ? '0' : lam >= 1 ? '1' : fmtProg(lam));
  const lamNote = (lam, zh, en) => (lam >= 1 ? '' : lam <= 0 ? L(` · λ = 0：${zh}`, ` · λ = 0: ${en}`) : L(` · λ = ${lamText(lam)}（MODEL 过渡画面）`, ` · λ = ${lamText(lam)} (MODEL transition)`));
  function hudText(Mx) {
    const phys = S.lens === 'phys', lam = clamp(S.lam, 0, 1);
    let big, sub2;
    if (S.scene === 'planes') {
      const A = Mx.pl, pn = planeName(S.pair, 'p'), gn = planeName(S.pair, 'g');
      big = `${pn} ∩ ${gn} = {${A.meet[0]}} · ${A.meet[0]} = ${A.base4}₄ = ${A.binary}₂`;
      sub2 = (phys ? (S.pair === 'p0g1' ? L('青色是已落锁的过去（偶位全零），品红是追寻的目标（奇位全一），二者只在一个字上咬合：现在', 'cyan is the locked past (even bits all zero), magenta the sought goal (odd bits all one), and they lock together in one word only: now')
        : L('每一对过去与目标的选择都恰好咬合于一个字', 'every choice of past and goal locks together in exactly one word'))
        : `(w &amp; 0x15) = ${A.pastValue} ∧ (w &amp; 0x2A) = ${A.goalValue} ⟹ w = Σ(2gᵢ + pᵢ)4ⁱ = ${A.formula}${S.link ? ` · 63 − ${A.meet[0]} = ${A.antipode}` : ''}`)
        + lamNote(lam, '两个平面尚未合拢', 'the planes are still apart');
    } else if (S.scene === 'pauli') {
      big = 'max 𝒵₆₄ = 42 = 34 + 8 = F₉ + F₆ · |𝒵₆₄| = 21';
      const f = S.filter;
      sub2 = phys ? L('凹槽 d 与凸钥 q = 7 − d 咬合；q &gt; d 时目标主导，只剩 42', 'the notch d and the key q = 7 − d lock together; with q &gt; d the goal dominates and only 42 is left')
        : f === 'complement8' ? L('q = 7 − d 的 8 个字各有 3 个 1；只有 21 与 42 无相邻 11，q &gt; d 只剩 42', 'the 8 words with q = 7 − d have three 1s each; only 21 and 42 have no adjacent 11, and q &gt; d leaves 42')
          : f === 'pauli21' ? L('(w &amp; (w &gt;&gt; 1)) = 0 的 21 个字，最大的是 42 = 101010₂', 'the 21 words with (w &amp; (w &gt;&gt; 1)) = 0; the largest is 42 = 101010₂')
            : f === 'blocked43_63' ? L('43 末两位、44..47 中两位、48..63 首两位碰到相邻 11', '43 collides in its last two bits, 44..47 in the middle two, 48..63 in the top two')
              : L('w = 8q + d：21 座青色塔无相邻 11，8 根紫色柱是 q = 7 − d，43 个品红格有相邻 11', 'w = 8q + d: 21 cyan towers with no adjacent 11, 8 violet pillars with q = 7 − d, 43 magenta cells with an adjacent 11');
      sub2 += lamNote(lam, '塔尚未升起', 'the towers have not risen');
    } else if (S.scene === 'primes') {
      const pr = Mx.pr, [a, b, c] = pr.triple, d = qparse2(pr.deficit);
      big = S.bview === 'landscape' ? `min δ &gt; 0 = ${pr.minimum} @ (2, 3, 7) · δ(${a}, ${b}, ${c}) = ${qstr(d)}`
        : `1/${a} + 1/${b} + 1/${c}${qsign(d) ? ` + ${qstr(d)}` : ''} = 1 · ${pr.N} = ${pr.parts.join(' + ')} + ${pr.residual}`;
      sub2 = phys ? L('2、3、7 读作玻恩配对的平方、空间维数 3 与 7 个非零陪集；(2, 3, 7) 是偏离平直的最小正曲率（MODEL 读法）', '2, 3 and 7 are read as the square of the Born pairing, the spatial dimension 3 and the 7 nonzero cosets; (2, 3, 7) is the least positive curvature off the flat (MODEL reading)')
        : L('在 2 ≤ a ≤ b ≤ c 且 δ &gt; 0（1/a + 1/b + 1/c &lt; 1）下：a ≥ 4、a = 3（排除 (3, 3, 3)，故 c ≥ 4）、a = 2 且 b ≥ 4（排除 (2, 4, 4)，故 c ≥ 5）分别给出 δ ≥ 1/4、1/12、1/20；a = 2、b = 3 迫使 c ≥ 7，c = 7 得 1/42，c ≥ 8 得 δ ≥ 1/24', 'For 2 ≤ a ≤ b ≤ c with δ &gt; 0 (1/a + 1/b + 1/c &lt; 1): a ≥ 4, a = 3 (excluding (3, 3, 3), so c ≥ 4) and a = 2 with b ≥ 4 (excluding (2, 4, 4), so c ≥ 5) give δ ≥ 1/4, 1/12 and 1/20; a = 2, b = 3 forces c ≥ 7, giving 1/42 at c = 7 and δ ≥ 1/24 for c ≥ 8');
      sub2 += lamNote(lam, S.bview === 'landscape' ? '柱尚未升起' : '积木尚未拆开', S.bview === 'landscape' ? 'the columns have not risen' : 'the block is still whole');
    } else if (S.scene === 'catalan') {
      const ca = Mx.ca;
      big = `C₅ = 252/6 = ${ca.C5} · ${ca.tree.bracket}`;
      sub2 = phys ? L('戴克路径向未来敞开（+1）、向过去收束（−1），十步后回到 0（MODEL 读法）', 'the Dyck path opens towards the future (+1) and closes towards the past (−1), back at 0 after ten steps (MODEL reading)')
        : `D(T) = ${ca.tree.dyck} · ${L('根部分裂', 'root split')} k = ${ca.tree.sector} · C${sub(ca.tree.sector - 1)}C${sub(5 - ca.tree.sector)} = ${ca.tree.sectorSize}`;
      sub2 += lamNote(lam, '尚未起步', 'the walk has not started');
    } else {
      big = S.focus === 'dottie42' ? '46557/1100 &lt; deg θ* &lt; 47286/1115 · ⌊deg θ*⌋ = 42' : S.focus === 'cubes42' ? 'x³ + y³ + z³ = 42 · 66 − 24 = 42' : '⌊deg θ*⌋ = 42 · x³ + y³ + z³ = 42';
      sub2 = phys ? L('42° 与主虹的焦散角并读是启发式呼应；三立方的 49 位对消后剩下的“现在”是 42（MODEL 读法）', 'reading 42° beside the rainbow caustic is a heuristic echo; after 49 digits cancel, the "now" left by the three cubes is 42 (MODEL reading)')
        : S.probe === 'mod9block' ? L('N ≡ ±4 (mod 9) 时三立方和受阻：4 与 5 不在 {0, ±1, ±2, ±3} mod 9 中', 'three cubes are obstructed at N ≡ ±4 (mod 9): 4 and 5 are not among {0, ±1, ±2, ±3} mod 9')
          : S.probe === 'turnUnit' ? L('整数 42 依赖 360° 度制：θ*/(2π) ≈ 0.117629，落在 7/60 与 43/360 之间，不是整数', 'the whole number 42 depends on the 360° convention: θ*/(2π) ≈ 0.117629 lies between 7/60 and 43/360 and is not a whole number')
            : L('42 ≡ 6 ≡ (−1) + (−1) + (−1) (mod 9)：立方模 9 只取 0、±1', '42 ≡ 6 ≡ (−1) + (−1) + (−1) (mod 9): cubes mod 9 are only 0 and ±1');
      sub2 += lamNote(lam, '射线在 0°，数字塔尚未抵消', 'the ray is at 0° and no digit has cancelled');
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene](phys).map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  function qparse2(s) { const m = /^(-?\d+)(?:\/(\d+))?$/.exec(String(s)); return Q(m[1], m[2] || 1); }
  const KEYS = {
    planes: ['唯一交点', 'Single meet'],
    pauli: ['No-11 上确界', 'No-11 ceiling'],
    primes: ['缺口 δ(a, b, c)', 'Gap δ(a, b, c)'],
    catalan: ['卡特兰数 C₅', 'Catalan number C₅'],
    cubes: ['⌊deg θ*⌋ 与 x³ + y³ + z³', '⌊deg θ*⌋ and x³ + y³ + z³']
  };
  const NOTES_RO = {
    planes: ['页面对 64 个字逐个做 (w &amp; 0x15) 与 (w &amp; 0x2A) 两次按位与，分出两个平面并求交；全部 64 对 (p, g) 也逐对求交，核对每对恰有一个交点、交点等于 Σ(2gᵢ + pᵢ)4ⁱ 且 64 个交点互不相同。平面的平移是过渡画面（MODEL）。', 'The page ANDs each of the 64 words with 0x15 and 0x2A, sorts out the two planes and intersects them; it also intersects all 64 pairs (p, g), checking that each meets in one word, that the word is Σ(2gᵢ + pᵢ)4ⁱ and that the 64 meets are distinct. The sliding planes are a transition picture (MODEL).'],
    pauli: ['21 个合法字由 (w &amp; (w &gt;&gt; 1)) = 0 逐个筛出，再用两状态递推另数一遍；互补字的 1 的个数、冲突位对与齐肯多夫分解都逐个算出，卡西尼恒等式在 n = 6 处用整数核对。塔的高度比例是画法（MODEL）。', 'The 21 admissible words are filtered one by one with (w &amp; (w &gt;&gt; 1)) = 0 and counted again by a two-state recursion; the number of 1s of each complement, the colliding bit pairs and the Zeckendorf parts are computed word by word, and the Cassini identity is checked in integers at n = 6. The heights of the towers are a drawing choice (MODEL).'],
    primes: ['缺口 δ 用 BigInt 精确分数算出；最小正缺口由 2 ≤ a ≤ b ≤ c ≤ 60 的穷举整数比较求得，并只在正缺口 δ &gt; 0（1/a + 1/b + 1/c &lt; 1）上核对手工分支的各支下界，δ = 0 的平直三元组不计入。积木的分块次序与飞散方向是画法（MODEL）。', 'The gap δ is an exact BigInt fraction; the least positive gap comes from an exhaustive integer comparison over 2 ≤ a ≤ b ≤ c ≤ 60, which also checks the bound of each branch of the hand case analysis over the positive gaps δ &gt; 0 (1/a + 1/b + 1/c &lt; 1) only, leaving out the flat triples with δ = 0. The order of the split and the directions in which the parts fly are a drawing choice (MODEL).'],
    catalan: ['42 棵树由递归逐棵生成，每棵的戴克路径由 D((L, R)) = +1 D(L) −1 D(R) 算出；另把 2¹⁰ 个 ±1 串逐个检查，恰有 42 个部分和不为负且回到 0，与 42 棵树的路径一一对应。扇区塔的摆放是画法（MODEL）。', 'The 42 trees are generated recursively and each Dyck path is D((L, R)) = +1 D(L) −1 D(R); the 2¹⁰ strings of ±1 are also checked one by one, and exactly 42 stay nonnegative and return to 0, matching the paths of the 42 trees one to one. The placing of the sector towers is a drawing choice (MODEL).'],
    cubes: ['泰勒截断、π 的界与度数夹逼都用 BigInt 精确分数算出；三个立方用 BigInt 逐位比较，前缀长度、末位与模 9 余数都由页面算出。θ* ≈ 0.739085 的浮点值只用来摆射线。', 'The Taylor truncations, the bounds on π and the degree bracket are exact BigInt fractions; the three cubes are compared digit by digit as BigInt, and the shared prefix, the last digits and the residues mod 9 are computed on the page. The float θ* ≈ 0.739085 only places the ray.']
  };
  const FORMULA = {
    planes: 'zᵢ = 2gᵢ + pᵢ · (w & 0x15) = Σ pᵢ4ⁱ ∧ (w & 0x2A) = Σ 2gᵢ4ⁱ ⟺ w = Σ(2gᵢ + pᵢ)4ⁱ · 𝒫₀ ∩ 𝒢₁ = {42}',
    pauli: 'w = 8q + d · (w & (w >> 1)) = 0 · q = 7 − d ⟹ popcnt(w) = 3 · max 𝒵₆₄ = 42 = F₉ + F₆',
    primes: 'δ(a, b, c) = 1 − 1/a − 1/b − 1/c · min δ > 0 = 1/42 at (2, 3, 7) · 42 = 21 + 14 + 6 + 1',
    catalan: 'C₅ = Σ C_{k−1}C_{5−k} = 14 + 5 + 4 + 5 + 14 = 42 = (1/6)C(10, 5) · D((L, R)) = +1 D(L) −1 D(R)',
    cubes: '46557/1100 < (180/π)θ* < 47286/1115 · x³ + y³ + z³ = 42 · cubes mod 9 ∈ {0, ±1}'
  };
  const CTL_NOTES = {
    planes: ['λ = 0 时两个平面分开，0 < λ < 1 是合拢的过渡画面（MODEL），λ = 1 时焊成唯一交点。右上角换一对 (p, g)，或关掉对径连线。', 'At λ = 0 the planes are apart, 0 < λ < 1 is the closing transition (MODEL), and at λ = 1 they weld their single meet. Top right, choose another pair (p, g), or hide the antipodal link.'],
    pauli: ['λ 让塔与柱升起。右上角选过滤（全部、互补、合法、43..63）与见证字。', 'λ raises the towers and pillars. Top right, choose a filter (all, complements, admissible, 43..63) and a witness word.'],
    primes: ['λ 把积木拆开，或让缺口柱升起。右上角换三元组，或在积木与缺口地形之间切换。', 'λ splits the block, or raises the gap columns. Top right, choose a triple, or switch between the block and the gap landscape.'],
    catalan: ['λ 让手柄沿戴克路径走十步。右上角换扇区，用 ◂ ▸ 在扇区内换树。', 'λ walks the handle along the ten steps of the Dyck path. Top right, choose a sector, and step through its trees with ◂ ▸.'],
    cubes: ['λ 转动射线并逐位抵消数字塔。右上角选只看量角规或数字塔，以及模 9 与换单位的探针。', 'λ turns the ray and cancels the digit tower. Top right, focus on the gauge or the tower, and choose the probes mod 9 and change of unit.']
  };
  const PILLS = {
    planes: () => `<strong>{${planesAudit(S.pair).meet[0]}}</strong>`,
    pauli: () => 'max 𝒵₆₄ <strong>42</strong>',
    primes: () => `δ <strong>${qstr(qparse2(primesAudit(S.triple).deficit))}</strong>`,
    catalan: () => 'C₅ <strong>42</strong>',
    cubes: () => '<strong>42 · 42</strong>'
  };
  /* the 8 × 8 badge grid: the 64 words, the grid w = 8q + d, the bricks, the 42 trees or the 51 digits */
  const gridEl = $('grid64');
  const badges = Array.from({ length: 64 }, (_, k) => { const b = document.createElement('span'); b.className = 'b'; b.textContent = String(k); gridEl.appendChild(b); return b; });
  function drawGrid(Mx) {
    let label, list, count = 64, cls = () => 'dm', txt = (k) => String(k);
    if (S.scene === 'planes') {
      const A = Mx.pl, ps = new Set(A.past), gs = new Set(A.goal);
      cls = (w) => (w === A.meet[0] ? 'vi on sel' : ps.has(w) ? 'cy on' : gs.has(w) ? 'mg on' : S.link && w === A.antipode ? 'vm on' : 'dm');
      label = L('64 个字 w（行 = w &gt;&gt; 3，列 = w &amp; 7）：青色过去平面、品红目标平面、紫色交点', 'the 64 words w (row w &gt;&gt; 3, column w &amp; 7): cyan past plane, magenta goal plane, violet meet');
      list = `${planeName(S.pair, 'p')} = ${setStr(A.past)} · ${planeName(S.pair, 'g')} = ${setStr(A.goal)}`;
    } else if (S.scene === 'pauli') {
      const ww = WITNESS[S.witness];
      cls = (w) => { const [role] = pauliCell(w, S.filter, 1); return `${role}${role === 'dm' ? '' : ' on'}${w === ww ? ' sel' : ''}`; };
      label = L('w = 8q + d（行 q，列 d）：青色无相邻 11，紫色 q = 7 − d，品红有相邻 11', 'w = 8q + d (row q, column d): cyan no adjacent 11, violet q = 7 − d, magenta adjacent 11');
      list = S.filter === 'blocked43_63' ? `[1:0] {43} · [3:2] {44..47} · [5:4] {48..63}` : S.filter === 'complement8' ? `q = 7 − d: ${setStr(COMP)} · ${L('过关', 'pass')} {21, 42}` : `𝒵₆₄ = ${setStr(Z64)}`;
    } else if (S.scene === 'primes') {
      const pr = Mx.pr;
      if (S.bview === 'landscape') {
        count = LAND.length;
        cls = (k) => { const d = deficit(LAND[k]), mine = tkey(LAND[k]) === S.triple; return `${qsign(d) <= 0 ? 'cy' : tkey(LAND[k]) === '2-3-7' ? 'vi' : 'mg'} on${mine ? ' sel' : ''}`; };
        txt = (k) => LAND[k].join('');
        label = L('十个三元组 abc：青色 δ = 0，紫色 (2, 3, 7)，品红其余正缺口', 'ten triples abc: cyan δ = 0, violet (2, 3, 7), magenta other positive gaps');
        list = LAND.map((u) => `${u.join('')}: ${qstr(deficit(u))}`).join(' · ');
      } else {
        const cells = brickCells(pr.triple); count = cells.length;
        cls = (k) => `${BROLE[cells[k].grp]} on${cells[k].grp === 3 ? ' sel' : ''}`;
        txt = (k) => String(k + 1);
        label = L(`${pr.triple.join(' × ')} = ${pr.N} 块：青色 1/a、品红 1/b、混色 1/c、紫色余块`, `the ${pr.triple.join(' × ')} = ${pr.N} bricks: cyan 1/a, magenta 1/b, mix 1/c, violet leftover`);
        list = `${pr.N} = ${pr.parts.join(' + ')} + ${pr.residual} · δ = ${qstr(qparse2(pr.deficit))}`;
      }
    } else if (S.scene === 'catalan') {
      const kSel = sectorOf(S.tree); count = TREES.length;
      cls = (k) => (k === S.tree ? 'vi on sel' : sectorOf(k) === kSel ? 'vm on' : 'dm');
      txt = (k) => String(k + 1);
      label = L('42 棵树（按根部分裂 k 排序）：混色是当前扇区，紫色是当前的树', 'the 42 trees (ordered by the root split k): the mix is the current sector, violet the current tree');
      list = `${SECTORS.join(' + ')} = ${TREES.length}`;
    } else {
      const f = 49 * smooth(S.lam); count = 51;
      cls = (k) => (k >= 49 ? 'vi on sel' : k < f ? 'cy off' : 'cy on');
      txt = (k) => String(CU.digitsR[k]);
      label = L('y³ + z³ 的 51 位：前 49 位与 −x³ 相同（暗的已抵消），紫色是末两位', 'the 51 digits of y³ + z³: the first 49 agree with −x³ (dim once cancelled), violet the last two');
      list = `y³ + z³ = …${Mx.cu.lastThree[0]} · −x³ = …${Mx.cu.lastThree[1]} · ${Mx.cu.suffixYZ} − ${Mx.cu.suffixNegX} = ${Mx.cu.residual}`;
    }
    badges.forEach((b, k) => {
      const hide = k >= count;
      if (b.hidden !== hide) b.hidden = hide;
      if (hide) return;
      const c = `b ${cls(k)}`, t = txt(k);
      if (b.className !== c) b.className = c; if (b.textContent !== t) b.textContent = t;
    });
    $('roGridLabel').innerHTML = label; $('roGrid').innerHTML = list;
  }
  function drawText(Mx) {
    const phys = S.lens === 'phys', A = Mx.pl, pa = Mx.pa, pr = Mx.pr, ca = Mx.ca, cu = Mx.cu;
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'planes') { key = `${A.meet[0]} = ${A.base4}₄ = ${A.binary}₂`; ksub = ` · ${vec(A.lattice)}`; }
    else if (S.scene === 'pauli') { key = '42 = 34 + 8'; ksub = ` · |𝒵₆₄| = ${pa.count} · ${pa.blocked} ${L('个受阻', 'blocked')}`; }
    else if (S.scene === 'primes') { key = qstr(qparse2(pr.deficit)); ksub = ` · (${pr.triple.join(', ')}) · min = ${pr.minimum}`; }
    else if (S.scene === 'catalan') { key = `${SECTORS.join(' + ')} = ${ca.C5}`; ksub = ` · #${S.tree + 1}`; }
    else { key = `${cu.dottie.floor} · ${cu.sum}`; ksub = ` · ${L('360° 度制', '360° convention')}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    drawGrid(Mx);
    $('roPlanes').innerHTML = `${planeName(S.pair, 'p')} ∩ ${planeName(S.pair, 'g')} = {${A.meet[0]}} · ${A.meet[0]} = ${A.base4}₄ = ${A.binary}₂ · 63 − ${A.meet[0]} = ${A.antipode} · ${A.meet[0]} + ${A.antipode} = ${A.sum} · ${A.meet[0]} ⊕ ${A.antipode} = ${A.xor}`;
    $('roPauli').innerHTML = `|𝒵₆₄| = ${pa.count} · max = ${pa.max} = ${pa.zeckendorf.join(' + ')} · q = 7 − d: ${setStr(pa.survivors)} ${L('过关', 'pass')} · q &gt; d: ${pa.lock.join(', ')} · 4 × 42 = ${pa.fourTimes} = 13² − 1`;
    $('roPrimes').innerHTML = `δ(${pr.triple.join(', ')}) = ${qstr(qparse2(pr.deficit))} · ${pr.N} = ${pr.parts.join(' + ')} + ${pr.residual} · min δ &gt; 0 = ${pr.minimum} @ (2, 3, 7)`;
    $('roCatalan').innerHTML = `#${S.tree + 1}/42 · k = ${ca.tree.sector} · ${ca.tree.bracket} · D = ${ca.tree.dyck} · ${L('高度', 'heights')} ${ca.tree.heights.join('')}`;
    $('roCubes').innerHTML = `46557/1100 &lt; deg θ* &lt; 47286/1115 · ⌊deg θ*⌋ = ${cu.dottie.floor} · ${L('立方位数', 'cube digits')} ${cu.digits.join(', ')} · ${L(`前 ${cu.sharedLeading} 位相同`, `first ${cu.sharedLeading} digits agree`)} · ${cu.suffixYZ} − ${cu.suffixNegX} = ${cu.residual}`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = phys ? '<span class="zh">现在 = 42 读法</span><span class="en">NOW = 42 READING</span>' : '<span class="zh">𝔽₄³ 位掩码透镜</span><span class="en">𝔽₄³ BITMASK LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').textContent = FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
    syncChoiceButtons();
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const A = planesAudit('p0g1'), B = planesAudit('p7g0'), C = planesAudit('p2g5'), pa = pauliAudit(), pr = primesAudit('2-3-7'), ca = catalanAudit(DEFAULT_TREE), cu = cubesAudit(), dt = cu.dottie;
    const br = pr.branches;
    const zh = {
      planes: `𝒫₀ = ${setStr(A.past)}，𝒢₁ = ${setStr(A.goal)}，交集 ${setStr(A.meet)}${A.formulaAgrees ? '，与 Σ(2gᵢ + pᵢ)4ⁱ 一致' : ''}；42 = ${A.base4}₄ = ${A.binary}₂，对径 ${A.antipode} = ${A.antipodeBase4}₄${A.antipodeOutside ? '（不在两平面中）' : ''}，和 ${A.sum}、异或 ${A.xor}；p = 111、g = 000 交于 ${B.meet[0]}，p = 010、g = 101 交于 ${C.meet[0]}；全部 64 对 ${A.allPairsSingleton && A.allPairsFormula ? '都恰有一个交点并符合公式' : '核对失败'}，交点互不相同的有 ${A.distinctMeets} 个`,
      pauli: `无相邻 11 的字 ${pa.count} 个（递推另数 ${pa.dpCount} = F₈ = ${pa.fib8}），最大 ${pa.max}；互补字 ${setStr(pa.complements)} 的 1 的个数 ${pa.complementWeights.join('、')}，过关 ${setStr(pa.survivors)}，q &gt; d 只剩 ${pa.lock.join('、')}；43..63 ${pa.ceilingBlocked ? '全部受阻' : '核对失败'}，冲突位对 [1:0]、[3:2]、[5:4] 各 ${pa.collisionCounts.join('、')} 个；42 = ${pa.zeckendorf.join(' + ')} = F${sub(pa.zeckendorfIndices[0])} + F${sub(pa.zeckendorfIndices[1])}；F₆F₈ − F₇² = ${mn(pa.cassini.value)}，4 × 42 = ${pa.fourTimes} = 8 × 21 = 13² − 1 = ${pa.thirteenSquareMinusOne}`,
      primes: `穷举 2 ≤ a ≤ b ≤ c ≤ ${pr.searchLimit}：最小正缺口 ${pr.minimum}，${pr.minimumUnique ? '只' : ''}在 (${pr.minimumAt.map((t) => t.join(', ')).join('), (')}) 取到；平直三元组 ${pr.flat.map((t) => `(${t.join(', ')})`).join('、')}；正缺口 δ &gt; 0（1/a + 1/b + 1/c &lt; 1）的各支最小值 a ≥ 4：${br['a≥4'].min}，a = 3：${br['a=3'].min}，a = 2 且 b ≥ 4：${br['a=2,b≥4'].min}，a = 2、b = 3、c ≥ 8：${br['a=2,b=3,c≥8'].min}；42 = ${pr.parts.join(' + ')} + ${pr.residual}${pr.sumToOne ? '，1/2 + 1/3 + 1/7 + 1/42 = 1' : ''}`,
      catalan: `C₀ … C₅ = ${ca.catalan.join('、')}，C(10, 5) = ${ca.binom10_5}，${ca.binom10_5}/6 = ${ca.ratio}；扇区 ${ca.sectors.join(' + ')} = ${ca.sectorSum}（C<sub>k−1</sub>C<sub>5−k</sub> = ${ca.sectorFormula.join('、')}）；穷举 2¹⁰ 个 ±1 串得 ${ca.dyckWords} 条戴克路径，42 棵树的路径两两不同 ${ca.treeWordsDistinct} 条，${ca.bijection ? '一一对应' : '对应失败'}；默认树 ${ca.tree.bracket} 的路径 ${ca.tree.dyck}`,
      cubes: `720 × 10¹⁸(T₆(739/1000) − 739/1000) = ${dt.lowerNumerator} &gt; 0，24 × 50⁴(T₄(37/50) − 37/50) = ${mn(dt.upperNumerator)} &lt; 0；度数夹逼 ${dt.degLow} 与 ${dt.degHigh}（42 + ${dt.degLowExcess} 与 42 + ${dt.degHighExcess}），⌊deg θ*⌋ = ${dt.floor42 ? 42 : '?'}，θ*/(2π) ≈ ${fix(dt.turn, 6)}；x³ + y³ + z³ = ${cu.sum}，立方位数 ${cu.digits.join('、')}，y³ + z³ 与 −x³ 前 ${cu.sharedLeading} 位相同，末两位 ${cu.suffixYZ} − ${cu.suffixNegX} = ${cu.residual}；x、y、z 模 3 都是 ${cu.mod3[0]}，立方模 9 都是 ${cu.cubesMod9[0]}，可达余数 ${setStr(cu.reachable9)}，受阻 ${setStr(cu.blocked9)}`
    };
    const en = {
      planes: `𝒫₀ = ${setStr(A.past)}, 𝒢₁ = ${setStr(A.goal)}, meet ${setStr(A.meet)}${A.formulaAgrees ? ', agreeing with Σ(2gᵢ + pᵢ)4ⁱ' : ''}; 42 = ${A.base4}₄ = ${A.binary}₂, antipode ${A.antipode} = ${A.antipodeBase4}₄${A.antipodeOutside ? ' (in neither plane)' : ''}, sum ${A.sum}, XOR ${A.xor}; p = 111, g = 000 meet at ${B.meet[0]} and p = 010, g = 101 at ${C.meet[0]}; all 64 pairs ${A.allPairsSingleton && A.allPairsFormula ? 'meet in one word given by the formula' : 'failed the check'}, with ${A.distinctMeets} distinct meets`,
      pauli: `${pa.count} words with no adjacent 11 (the recursion counts ${pa.dpCount} = F₈ = ${pa.fib8}), the largest ${pa.max}; the complements ${setStr(pa.complements)} have ${pa.complementWeights.join(', ')} ones, ${setStr(pa.survivors)} pass and q &gt; d leaves ${pa.lock.join(', ')}; 43..63 ${pa.ceilingBlocked ? 'are all blocked' : 'failed the check'}, with ${pa.collisionCounts.join(', ')} in the pairs [1:0], [3:2], [5:4]; 42 = ${pa.zeckendorf.join(' + ')} = F${sub(pa.zeckendorfIndices[0])} + F${sub(pa.zeckendorfIndices[1])}; F₆F₈ − F₇² = ${mn(pa.cassini.value)} and 4 × 42 = ${pa.fourTimes} = 8 × 21 = 13² − 1 = ${pa.thirteenSquareMinusOne}`,
      primes: `over 2 ≤ a ≤ b ≤ c ≤ ${pr.searchLimit} the least positive gap is ${pr.minimum}, reached ${pr.minimumUnique ? 'only ' : ''}at (${pr.minimumAt.map((t) => t.join(', ')).join('), (')}); the flat triples are ${pr.flat.map((t) => `(${t.join(', ')})`).join(', ')}; over the positive gaps δ &gt; 0 (1/a + 1/b + 1/c &lt; 1) the branch minima are ${br['a≥4'].min} for a ≥ 4, ${br['a=3'].min} for a = 3, ${br['a=2,b≥4'].min} for a = 2 with b ≥ 4 and ${br['a=2,b=3,c≥8'].min} for a = 2, b = 3, c ≥ 8; 42 = ${pr.parts.join(' + ')} + ${pr.residual}${pr.sumToOne ? ' and 1/2 + 1/3 + 1/7 + 1/42 = 1' : ''}`,
      catalan: `C₀ … C₅ = ${ca.catalan.join(', ')}, C(10, 5) = ${ca.binom10_5}, ${ca.binom10_5}/6 = ${ca.ratio}; sectors ${ca.sectors.join(' + ')} = ${ca.sectorSum} (C<sub>k−1</sub>C<sub>5−k</sub> = ${ca.sectorFormula.join(', ')}); the 2¹⁰ strings of ±1 give ${ca.dyckWords} Dyck paths, the 42 trees give ${ca.treeWordsDistinct} distinct paths, ${ca.bijection ? 'one to one' : 'not one to one'}; the default tree ${ca.tree.bracket} has the path ${ca.tree.dyck}`,
      cubes: `720 × 10¹⁸(T₆(739/1000) − 739/1000) = ${dt.lowerNumerator} &gt; 0 and 24 × 50⁴(T₄(37/50) − 37/50) = ${mn(dt.upperNumerator)} &lt; 0; the degree bracket ${dt.degLow} and ${dt.degHigh} (42 + ${dt.degLowExcess} and 42 + ${dt.degHighExcess}), ⌊deg θ*⌋ = ${dt.floor42 ? 42 : '?'}, θ*/(2π) ≈ ${fix(dt.turn, 6)}; x³ + y³ + z³ = ${cu.sum}, the cubes have ${cu.digits.join(', ')} digits, y³ + z³ and −x³ share their first ${cu.sharedLeading}, and the last two give ${cu.suffixYZ} − ${cu.suffixNegX} = ${cu.residual}; x, y, z are all ${cu.mod3[0]} mod 3 and their cubes all ${cu.cubesMod9[0]} mod 9; reachable residues ${setStr(cu.reachable9)}, blocked ${setStr(cu.blocked9)}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.innerHTML = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    planes: () => ['8 × 8 交点表：行 p、列 g，格中是 Σ(2gᵢ + pᵢ)4ⁱ', 'Table of meets: row p, column g, each cell Σ(2gᵢ + pᵢ)4ⁱ'],
    pauli: () => ['0..w 中无相邻 11 的字数（青）；紫点是互补字，品红带是 43..63', 'Words with no adjacent 11 in 0..w (cyan); violet dots are the complements, the magenta band is 43..63'],
    primes: () => ['十个三元组的缺口 δ = 1 − (1/a + 1/b + 1/c)', 'The gap δ = 1 − (1/a + 1/b + 1/c) of ten triples'],
    catalan: () => ['当前树的戴克路径（品红上行、青色下行）；淡线是全部 42 条', 'Dyck path of the current tree (magenta up, cyan down); faint lines are all 42'],
    cubes: () => (S.focus === 'dottie42' ? ['y = cos x 与 y = x 的蛛网，收敛到 θ*', 'The cobweb of y = cos x and y = x, converging to θ*']
      : S.focus === 'cubes42' ? ['y³ + z³ 与 −x³ 逐位之差：前 49 位为 0，末两位 4 与 2', 'Digit differences of y³ + z³ and −x³: 0 for the first 49, then 4 and 2']
        : ['左：y = cos x 与 y = x 的蛛网；右：y³ + z³ 与 −x³ 逐位之差', 'Left: the cobweb of y = cos x and y = x; right: the digit differences of y³ + z³ and −x³'])
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sn = S.scene, e = smooth(S.lam);
    $('plotTitle').innerHTML = L(...PLOTS[sn]());
    let meta = '';
    if (sn === 'planes') {
      const pr = PAIRS[S.pair], g = kit.plot(cv, { x: [0, 8], y: [0, 8], pad });
      g.axes({ xTicks: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => [k + 0.5, bits3(k)]), yTicks: [0, 3, 7].map((k) => [7.5 - k, bits3(k)]), xLabel: '' });
      g.rect(0, 7 - pr.p, 8, 8 - pr.p, P.cyan, { alpha: 0.16 });
      g.rect(pr.g, 0, pr.g + 1, 8, P.magenta, { alpha: 0.16 });
      g.rect(pr.g, 7 - pr.p, pr.g + 1, 8 - pr.p, P.violet, { alpha: 0.85 });
      for (let p = 0; p < 8; p++) for (let gg = 0; gg < 8; gg++) {
        const m = meetFormula(p, gg), sel = p === pr.p && gg === pr.g, row = p === pr.p, col = gg === pr.g;
        g.text(gg + 0.5, 7.5 - p, String(m), sel ? P.ink : row ? P.cyan : col ? P.magenta : P.dim, { size: 8.5, align: 'center', alpha: sel || row || col ? 1 : 0.7 });
      }
      meta = `p = ${bits3(pr.p)} · g = ${bits3(pr.g)} → ${meetFormula(pr.p, pr.g)}`;
    } else if (sn === 'pauli') {
      const g = kit.plot(cv, { x: [-1, 64], y: [0, 23.5], pad }), pts = [[0, 0]], cum = [];
      let c = 0;
      for (const w of W64) { if (adm(w)) { pts.push([w, c]); c++; pts.push([w, c]); } cum.push(c); }
      pts.push([63, c]);
      g.axes({ xTicks: [0, 21, 42, 63], yTicks: [0, 8, 13, 21], xLabel: '' });
      g.rect(42.5, 0, 63.5, 23.5, P.magenta, { alpha: 0.12 });
      g.line(pts, P.cyan, { width: 2 });
      g.vline(42, P.violet, { alpha: 0.85, dash: [4, 3] });
      COMP.forEach((w) => g.dot(w, cum[w], P.violet, adm(w) ? 4.5 : 3));
      g.dot(WITNESS[S.witness], cum[WITNESS[S.witness]], P.ink, 6, { ring: true });
      g.text(41, 22.4, '21 @ 42', P.violet, { align: 'right', size: 10 });
      meta = `|𝒵₆₄| = 21 · max = 42 · 43..63: 0`;
    } else if (sn === 'primes') {
      const g = kit.plot(cv, { x: [-0.6, 9.6], y: [-0.02, 0.29], pad });
      g.axes({ xTicks: LAND.map((u, k) => [k, u.join('')]), yTicks: [[0, '0'], [1 / 12, '1/12'], [1 / 6, '1/6'], [1 / 4, '1/4']], xLabel: '' });
      LAND.forEach((u, k) => {
        const d = qnum(deficit(u)), mine = tkey(u) === S.triple, col = d <= 0 ? P.cyan : tkey(u) === '2-3-7' ? P.violet : P.magenta;
        if (d <= 0) g.dot(k, 0, col, mine ? 5 : 3.5);
        else g.rect(k - 0.3, 0, k + 0.3, d * (S.bview === 'landscape' ? e : 1), col, { alpha: 0.85, stroke: mine ? P.ink : null, width: 1.5 });
      });
      g.text(1, 1 / 42 + 0.025, '1/42', P.violet, { align: 'center', size: 10 });
      meta = `δ(${tripleOf(S.triple).join(', ')}) = ${qstr(deficit(tripleOf(S.triple)))} · min = 1/42`;
    } else if (sn === 'catalan') {
      const g = kit.plot(cv, { x: [-0.2, 10.2], y: [-0.3, 5.3], pad }), d = dyckOf(TREES[S.tree]), hts = heightsOf(d), r = 10 * e;
      g.axes({ xTicks: [0, 2, 4, 6, 8, 10], yTicks: [0, 1, 2, 3], xLabel: '' });
      for (const t of TREES) { const h = heightsOf(dyckOf(t)); g.line(h.map((v, k) => [k, v]), P.ink, { width: 1, alpha: 0.09 }); }
      for (let k = 1; k <= 10; k++) {
        const done = r >= k - 1e-9, col = d[k - 1] > 0 ? P.magenta : P.cyan;
        g.line([[k - 1, hts[k - 1]], [k, hts[k]]], done ? col : P.dim, done ? { width: 2.6 } : { width: 1.2, dash: [3, 3] });
      }
      const wk = Math.min(Math.floor(r), 9), fr = clamp(r - wk, 0, 1);
      g.dot(wk + fr, hts[wk] + (hts[wk + 1] - hts[wk]) * fr, P.ink, 4.5, { ring: true });
      meta = `${catalanAudit(S.tree).tree.dyck} · #${S.tree + 1}/42`;
    } else {
      const W = cv.clientWidth, split = S.focus === 'both', half = Math.round(W / 2);
      if (S.focus !== 'cubes42') {
        const g = kit.plot(cv, { x: [0.6, 0.9], y: [0.6, 0.9], pad: split ? [34, W - half + 8, 10, 22] : pad });
        g.axes({ xTicks: [[0.6, '0.6'], [THETA, 'θ*'], [0.9, '0.9']], yTicks: [[0.6, '0.6'], [0.9, '0.9']], xLabel: '' });
        g.line([[0.6, 0.6], [0.9, 0.9]], P.ink, { width: 1, dash: [3, 3], alpha: 0.7 });
        g.line(Array.from({ length: 61 }, (_, k) => { const x = 0.6 + 0.3 * k / 60; return [x, Math.cos(x)]; }), P.cyan, { width: 2 });
        const n = Math.round(12 * e), cob = [[0.6, 0.6]];
        let x = 0.6;
        for (let k = 0; k < n; k++) { const y = Math.cos(x); cob.push([x, y], [y, y]); x = y; }
        if (cob.length > 1) g.line(cob, P.magenta, { width: 1.3, alpha: 0.9 });
        g.dot(THETA, THETA, P.violet, 4.5);
      }
      if (S.focus !== 'dottie42') {
        const g = kit.plot(cv, { x: [-1, 51], y: [-0.4, 6.4], pad: split ? [half + 28, 12, 10, 22] : pad, clear: !split });
        g.axes({ xTicks: [[0, '1'], [24, '25'], [48, '49'], [50, '51']], yTicks: [0, 2, 4, 6], xLabel: '' });
        const f = 49 * e;
        for (let p = 0; p < 51; p++) {
          const dd = CU.digitsR[p] - CU.digitsL[p];
          if (p < 49) { if (p < f) g.dot(p, 0, P.cyan, 1.6); }
          else if (e >= 0.98) g.rect(p - 0.4, 0, p + 0.4, dd, P.violet, { alpha: 0.9 });
        }
        if (e >= 0.98) g.text(47, 5.3, '66 − 24 = 42', P.violet, { align: 'right', size: 10 });
      }
      meta = S.focus === 'cubes42' ? `${Mx.cu.sharedLeading} + 2 · 42` : `θ* ≈ ${fix(THETA, 6)} · deg ≈ ${fix(Mx.cu.dottie.deg, 4)}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const tauText = (t) => `λ ${fmtProg(t)} <small>/ 1</small>`;
  const fLam = kit.field($('lamField'), { fmt: fmtProg, onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const paint = kit.painter(() => {
    P = TRV.palette; VM = vmCol();
    const Mx = model();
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
      fLam.set(S.lam);
      playBtn.textContent = C.playing ? '❚❚' : '▷'; playBtn.setAttribute('aria-pressed', String(C.playing)); paint();
    }
  });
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
  /** A pointer press on a stage button hands the focus to the stage, so Space plays the clock (as kit.chips does). */
  function release(ev) {
    if (!ev || !ev.detail) return;
    if (!stageEl.hasAttribute('tabindex')) stageEl.setAttribute('tabindex', '-1');
    stageEl.focus({ preventScroll: true });
  }
  function showGroup() { document.querySelectorAll('#choiceChips .grp').forEach((g) => { g.hidden = g.dataset.for !== S.scene; }); }
  const press = (sel, attr, v) => document.querySelectorAll(sel).forEach((b) => { const p = String(b.dataset[attr] === v); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); });
  /** The pressed state of every stage choice follows S (DOM only, so it is safe before the chip groups exist). */
  function syncChoiceButtons() {
    press('#sceneChips [data-scene]', 'scene', S.scene);
    press('#pairChips [data-pair]', 'pair', S.pair);
    press('#filterChips [data-filter]', 'filter', S.filter);
    press('#witnessChips [data-witness]', 'witness', S.witness);
    press('#tripleChips [data-triple]', 'triple', S.triple);
    press('#bviewChips [data-bview]', 'bview', S.bview);
    press('#sectorChips [data-sector]', 'sector', String(sectorOf(S.tree)));
    press('#focusChips [data-focus]', 'focus', S.focus);
    press('#probeChips [data-probe]', 'probe', S.probe);
    const lb = $('linkBtn'); if (lb.getAttribute('aria-pressed') !== String(S.link)) lb.setAttribute('aria-pressed', String(S.link));
  }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'planes'; showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'alg'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  const setPair = (v) => { S.pair = PAIR_KEYS.includes(v) ? v : 'p0g1'; };
  const setLink = (v) => { S.link = v === true || v === 'true' || v === 1; };
  const setFilter = (v) => { S.filter = FILTER_KEYS.includes(v) ? v : 'all64'; };
  const setWitness = (v) => { S.witness = WITNESS_KEYS.includes(v) ? v : 'w42'; };
  const setTriple = (v) => { S.triple = TRIPLE_KEYS.includes(v) ? v : '2-3-7'; };
  const setBview = (v) => { S.bview = BVIEW_KEYS.includes(v) ? v : '42brick'; };
  const setTree = (v) => { S.tree = clamp(Math.round(Number(v)) || 0, 0, TREES.length - 1); };
  const setSector = (v) => { const k = clamp(Math.round(Number(v)) || 3, 1, 5); S.tree = SECTOR_OFF[k - 1]; };
  const stepTree = (dir) => { const k = sectorOf(S.tree), off = SECTOR_OFF[k - 1], n = SECTORS[k - 1]; S.tree = off + (((S.tree - off + dir) % n) + n) % n; };
  const setFocus = (v) => { S.focus = FOCUS_KEYS.includes(v) ? v : 'both'; };
  const setProbe = (v) => { S.probe = PROBE_KEYS.includes(v) ? v : 'n42'; };
  const pick = (fn) => (v) => { stopBootPlay(); cards.mark(null); fn(v); paint(); };
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  kit.chips($('pairChips'), 'pair', pick(setPair));
  kit.chips($('filterChips'), 'filter', pick(setFilter));
  kit.chips($('witnessChips'), 'witness', pick(setWitness));
  kit.chips($('tripleChips'), 'triple', pick(setTriple));
  kit.chips($('bviewChips'), 'bview', pick(setBview));
  kit.chips($('sectorChips'), 'sector', pick(setSector));
  kit.chips($('focusChips'), 'focus', pick(setFocus));
  kit.chips($('probeChips'), 'probe', pick(setProbe));
  $('linkBtn').addEventListener('click', (ev) => { ev.stopPropagation(); stopBootPlay(); cards.mark(null); setLink(!S.link); paint(); release(ev); });
  $('treeGrp').addEventListener('click', (ev) => { const b = ev.target.closest('[data-tree]'); if (!b) return; ev.stopPropagation(); stopBootPlay(); cards.mark(null); stepTree(Number(b.dataset.tree) < 0 ? -1 : 1); paint(); release(ev); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'alg' ? 'phys' : 'alg'); });
  kit.keys({ l: () => setLens(S.lens === 'alg' ? 'phys' : 'alg') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'base4-orthogonal-planes-now-42-lock': { scene: 'planes', pair: 'p0g1', link: true, play: true, still: 'end' },
    'horizon-complement-pauli-no11-ceiling-42': { scene: 'pauli', filter: 'all64', witness: 'w42', play: true, still: 'end' },
    'prime-2-3-7-hurwitz-gap-one-fortysecond': { scene: 'primes', triple: '2-3-7', bview: '42brick', play: true, still: 'end' },
    'catalan-c5-dyck-parenthesization-tree-42': { scene: 'catalan', tree: DEFAULT_TREE, play: true, still: 'end' },
    'dottie-42deg-and-bigint-three-cubes-42': { scene: 'cubes', focus: 'both', probe: 'n42', play: true, still: 'end' }
  };
  const NOTES = {
    'base4-orthogonal-planes-now-42-lock': ['§38.25 的模型表示（MODEL）。4 × 4 × 4 = 64 个字 w = Σ zᵢ4ⁱ 摆在 {−3, −1, +1, +3}³ 上（zᵢ ↦ 2zᵢ − 3），zᵢ = 2gᵢ + pᵢ：偶位是过去位，奇位是目标位。λ = 0 时青色的过去零基平面 𝒫₀ = {w | (w &amp; 0x15) = 0} = {0, 2, 8, 10, 32, 34, 40, 42} 停在左边，品红的目标全一平面 𝒢₁ = {w | (w &amp; 0x2A) = 42} = {42, 43, 46, 47, 58, 59, 62, 63} 停在上方，各 8 个字，青色与品红虚线框是这两个 2³ 平面；0 &lt; λ &lt; 1 是合拢的过渡画面（MODEL）；λ = 1 时两个平面回到晶格，只在 (+1, +1, +1) 焊成一块紫色：42 = 222₄ = 101010₂。墨色虚线连到品红与紫色混色的对径 21 = 111₄ = 010101₂，42 + 21 = 42 ⊕ 21 = 63，42 = 2 × 21。右上角换成 p = 111、g = 000（交于 21）或 p = 010、g = 101（交于 38 = 212₄）：每一对都恰好交于 Σ(2gᵢ + pᵢ)4ⁱ。', 'A MODEL representation of §38.25. The 4 × 4 × 4 = 64 words w = Σ zᵢ4ⁱ sit on {−3, −1, +1, +3}³ (zᵢ ↦ 2zᵢ − 3), with zᵢ = 2gᵢ + pᵢ: the even bits are past bits and the odd bits goal bits. At λ = 0 the cyan zero-past plane 𝒫₀ = {w | (w &amp; 0x15) = 0} = {0, 2, 8, 10, 32, 34, 40, 42} waits on the left and the magenta unit-goal plane 𝒢₁ = {w | (w &amp; 0x2A) = 42} = {42, 43, 46, 47, 58, 59, 62, 63} above, 8 words each, and the dashed cyan and magenta boxes are the two 2³ planes; for 0 &lt; λ &lt; 1 they close in, a transition picture (MODEL); at λ = 1 both planes are back on the lattice and weld a single violet block, at (+1, +1, +1): 42 = 222₄ = 101010₂. A dashed ink line reaches the antipode 21 = 111₄ = 010101₂ in the mix of magenta and violet, with 42 + 21 = 42 ⊕ 21 = 63 and 42 = 2 × 21. Top right, choose p = 111, g = 000 (meeting at 21) or p = 010, g = 101 (meeting at 38 = 212₄): every pair meets exactly at Σ(2gᵢ + pᵢ)4ⁱ.'],
    'horizon-complement-pauli-no11-ceiling-42': ['§38.25 的模型表示（MODEL）。8 × 8 格的每一格是 w = 8q + d：列是低三位 d，行是高三位 q。λ 让塔升起：21 座青色塔是无相邻 11 的字 𝒵₆₄（(w &amp; (w &gt;&gt; 1)) = 0，个数 F₈ = 21），品红矮格是 43 个含相邻 11 的字；8 根紫色柱是按位互补 q = 7 − d 的字 56 − 7d ∈ {56, 49, 42, 35, 28, 21, 14, 7}，各含 3 个 1，紫色虚线连起柱顶。只有 21 与 42 的紫色柱戴着青色帽（无相邻 11），q &gt; d 只剩 42（d = 2、q = 5）。墨色虚线台阶是上确界：43 末两位、44..47 中两位、48..63 首两位碰到相邻 11，所以 max 𝒵₆₄ = 42 = 34 + 8 = F₉ + F₆；卡西尼恒等式在 n = 6 给出 4 × 42 = 168 = 8 × 21 = 13² − 1。右上角只看互补字、只看 21 个合法字或只看 43..63（品红格的高低区分冲突位对），换见证字 42、21、43、56。', 'A MODEL representation of §38.25. Each cell of the 8 × 8 grid is w = 8q + d: the column is the low three bits d and the row the high three bits q. λ raises the towers: the 21 cyan towers are the words 𝒵₆₄ with no adjacent 11 ((w &amp; (w &gt;&gt; 1)) = 0, F₈ = 21 of them), the low magenta cells the 43 words with an adjacent 11; the 8 violet pillars are the bitwise complements q = 7 − d, the words 56 − 7d ∈ {56, 49, 42, 35, 28, 21, 14, 7} with three 1s each, joined at the top by a dashed violet line. Only the pillars 21 and 42 wear a cyan cap (no adjacent 11), and q &gt; d leaves 42 alone (d = 2, q = 5). The dashed ink staircase is the ceiling: 43 collides in its last two bits, 44..47 in the middle two and 48..63 in the top two, so max 𝒵₆₄ = 42 = 34 + 8 = F₉ + F₆; the Cassini identity at n = 6 gives 4 × 42 = 168 = 8 × 21 = 13² − 1. Top right, show only the complements, only the 21 admissible words or only 43..63 (the height of a magenta cell tells the colliding pair), and choose the witness 42, 21, 43 or 56.'],
    'prime-2-3-7-hurwitz-gap-one-fortysecond': ['§38.25 的模型表示（MODEL）。一块 2 × 3 × 7 = 42 的积木：λ 把它拆开，底层青色 21 块是 1/2，品红 14 块是 1/3，品红与紫色的混色 6 块是 1/7，飞出去的一块紫色就是剩下的 1/42：1/2 + 1/3 + 1/7 + 1/42 = 1。对有序三元组 2 ≤ a ≤ b ≤ c，δ = 1 − (1/a + 1/b + 1/c) 的最小正值 1/42 只在 (2, 3, 7) 取到：在正缺口 δ &gt; 0（1/a + 1/b + 1/c &lt; 1）中，a ≥ 4、a = 3、a = 2 且 b ≥ 4 的缺口至少是 1/4、1/12、1/20，a = 2、b = 3 时 c = 7 给出 1/42，c ≥ 8 至少 1/24。右上角换三元组：(2, 3, 8) 与 (2, 4, 5) 各剩 2 块，(3, 3, 4) 剩 3 块，(2, 3, 6) 一块不剩（平直边界）；或切到缺口地形，十根柱子里青色是 δ = 0，紫色 (2, 3, 7) 是最矮的正缺口。分块次序与飞散方向是画法（MODEL）。', 'A MODEL representation of §38.25. A 2 × 3 × 7 = 42 block: λ splits it, the bottom layer of 21 cyan bricks is 1/2, the 14 magenta bricks 1/3, the 6 bricks in the mix of magenta and violet 1/7, and the one violet brick that flies off is the leftover 1/42: 1/2 + 1/3 + 1/7 + 1/42 = 1. Over ordered triples 2 ≤ a ≤ b ≤ c, the least positive value of δ = 1 − (1/a + 1/b + 1/c) is 1/42, reached at (2, 3, 7) only: among positive gaps δ &gt; 0 (1/a + 1/b + 1/c &lt; 1), for a ≥ 4, a = 3 and a = 2 with b ≥ 4 the gap is at least 1/4, 1/12 and 1/20, and for a = 2, b = 3, c = 7 gives 1/42 while c ≥ 8 gives at least 1/24. Top right, choose another triple: (2, 3, 8) and (2, 4, 5) leave 2 bricks each, (3, 3, 4) leaves 3, and (2, 3, 6) leaves none (the flat boundary); or switch to the gap landscape, where among ten columns cyan marks δ = 0 and violet (2, 3, 7) is the lowest positive gap. The order of the split and the directions of flight are drawing choices (MODEL).'],
    'catalan-c5-dyck-parenthesization-tree-42': ['§38.25 的模型表示（MODEL）。六个因子 A₁ … A₆ 的全部加括号方式就是六叶二叉树：C₅ = (1/6)C(10, 5) = 252/6 = 42。右边五座塔按根的左子树叶数 k 分组：C₀C₄ + C₁C₃ + C₂C₂ + C₃C₁ + C₄C₀ = 14 + 5 + 4 + 5 + 14，品红与紫色混色的是当前扇区，紫色一片是当前的树。上方是这棵树：品红内部结点、青色叶 A₁ … A₆；下方是它的十步戴克路径 D((L, R)) = +1 D(L) −1 D(R)。λ 让琥珀手柄沿路径走，走过的上行步立成品红柱、下行步立成青色柱，同时点亮对应的内部结点；部分和从不为负，第 10 步回到 0。默认的树是 (A₁(A₂A₃))(A₄(A₅A₆))，路径 UUDUDDUDUD。右上角换扇区，用 ◂ ▸ 在扇区内换树；42 棵树的 42 条路径两两不同，恰是全部 42 条戴克路径。', 'A MODEL representation of §38.25. The ways to bracket six factors A₁ … A₆ are the binary trees with six leaves: C₅ = (1/6)C(10, 5) = 252/6 = 42. The five towers on the right group them by the number k of leaves left of the root: C₀C₄ + C₁C₃ + C₂C₂ + C₃C₁ + C₄C₀ = 14 + 5 + 4 + 5 + 14; the tower in the mix of magenta and violet is the current sector and the violet slab the current tree. Above is the tree, with magenta inner nodes and cyan leaves A₁ … A₆; below is its ten-step Dyck path D((L, R)) = +1 D(L) −1 D(R). λ walks the amber handle along the path: each up step it passes stands up as a magenta column, each down step as a cyan one, and the matching inner node lights up; the partial sums never go negative and return to 0 at step 10. The default tree is (A₁(A₂A₃))(A₄(A₅A₆)) with the path UUDUDDUDUD. Top right, choose a sector and step through its trees with ◂ ▸; the 42 paths of the 42 trees are pairwise different and are exactly all 42 Dyck paths.'],
    'dottie-42deg-and-bigint-three-cubes-42': ['§38.25 的模型表示（MODEL）。左边是量角规：λ 把墨色射线从 0 转到 θ*，青色管是走过的弧，下方青色杆是展开的弧长 rφ，紫色杆是余弦影 r cos φ，品红是二者之差；终态两杆等长，cos θ* = θ*，射线停在 42° 到 43° 的紫色楔里。底下的游标尺上，品红框是有理夹逼 46557/1100 &lt; deg θ* &lt; 47286/1115（由 a = 739/1000 与 b = 37/50 处的余弦泰勒截断及 223/71 &lt; π &lt; 22/7 得出），紫色刻线是 θ* ≈ 42.3465°。这个整数 42 依赖 360° 度制：右上角 360° | turn 把刻度换成整圈分数 7/60 … 43/360。右边是 51 位的数字塔：每层左边青色是 −x³ 的一位，右边品红是 y³ + z³ 的一位（x = −80538738812075974、y = 80435758145817515、z = 12602123297335631）；λ 从顶上逐位抵消前 49 位，最后剩下紫色的 4 与 2：66 − 24 = 42。塔下一排 9 格是模 9 的余数：三个立方只能凑出 0、1、2、3、6、7、8，4 与 5 受阻，42 ≡ 6。', 'A MODEL representation of §38.25. On the left is the gauge: λ turns the ink ray from 0 to θ*, the cyan tube is the arc it has swept, the cyan rod below is the unrolled arc length rφ, the violet rod the cosine shadow r cos φ, and magenta their difference; at the end the rods are equal, cos θ* = θ*, and the ray stops inside the violet wedge from 42° to 43°. On the vernier below, the magenta box is the rational bracket 46557/1100 &lt; deg θ* &lt; 47286/1115 (from truncated cosine series at a = 739/1000 and b = 37/50 and 223/71 &lt; π &lt; 22/7), and the violet mark is θ* ≈ 42.3465°. This whole number 42 depends on the 360° convention: 360° | turn top right relabels the scale in fractions of a turn, 7/60 … 43/360. On the right is the 51-digit tower: in each layer the cyan bar on the left is a digit of −x³ and the magenta bar on the right a digit of y³ + z³ (x = −80538738812075974, y = 80435758145817515, z = 12602123297335631); λ cancels the first 49 digits from the top, leaving the violet 4 and 2: 66 − 24 = 42. The row of 9 cells under the tower holds the residues mod 9: three cubes reach only 0, 1, 2, 3, 6, 7, 8, so 4 and 5 are blocked, and 42 ≡ 6.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'base4-orthogonal-planes-now-42-lock': ['MODEL：终态 λ = 1 时青色 𝒫₀ 与品红 𝒢₁ 两个 2³ 平面合拢，唯一交点是紫色的 42 = 222₄ = 101010₂，对径 21 = 111₄。', 'MODEL: at λ = 1 the cyan 𝒫₀ and the magenta 𝒢₁, two planes of 2³ = 8 words, have closed in and meet only in the violet 42 = 222₄ = 101010₂; the antipode is 21 = 111₄.'],
    'horizon-complement-pauli-no11-ceiling-42': ['MODEL：终态 λ = 1 时 8 根紫色互补柱只有 21 与 42 戴青色帽，42 是最大的无相邻 11 字，43 到 63 全是品红冲突格。', 'MODEL: at λ = 1 only the pillars 21 and 42 of the 8 violet complements wear a cyan cap; 42 is the largest word with no adjacent 11, and 43 to 63 are all magenta collisions.'],
    'prime-2-3-7-hurwitz-gap-one-fortysecond': ['MODEL：终态 λ = 1 时 2 × 3 × 7 = 42 块拆成青色 21、品红 14、混色 6，剩下的一块紫色就是 1/42。', 'MODEL: at λ = 1 the 2 × 3 × 7 = 42 block has split into 21 cyan, 14 magenta and 6 mixed bricks, and the one violet brick left is 1/42.'],
    'catalan-c5-dyck-parenthesization-tree-42': ['MODEL：终态 λ = 1 时树 (A₁(A₂A₃))(A₄(A₅A₆)) 走完十步戴克路径，五座扇区塔 14 + 5 + 4 + 5 + 14 = 42，紫色一片是这棵树。', 'MODEL: at λ = 1 the tree (A₁(A₂A₃))(A₄(A₅A₆)) has walked its ten-step Dyck path; the five sector towers hold 14 + 5 + 4 + 5 + 14 = 42, and the violet slab is this tree.'],
    'dottie-42deg-and-bigint-three-cubes-42': ['MODEL：终态 λ = 1 时 θ* 的射线停在 42° 与 43° 之间的紫色楔里（360° 度制），51 位数字塔前 49 位抵消，剩下紫色的 42。', 'MODEL: at λ = 1 the ray of θ* rests in the violet wedge between 42° and 43° (360° convention), and the 51-digit tower has cancelled 49 digits, leaving the violet 42.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.pair != null) setPair(p.pair);
    if (p.link != null) setLink(p.link);
    if (p.filter != null) setFilter(p.filter);
    if (p.witness != null) setWitness(p.witness);
    if (p.triple != null) setTriple(p.triple);
    if (p.bview != null) setBview(p.bview);
    if (p.tree != null) setTree(p.tree);
    if (p.focus != null) setFocus(p.focus);
    if (p.probe != null) setProbe(p.probe);
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.25 的模型表示，MODEL）：换场景、换一对 (p, g) 或关掉对径连线、选过滤与见证字、换三元组或切到缺口地形、换扇区与树、选焦点与探针，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (a MODEL representation of §38.25): switch the scene, choose a pair (p, g) or hide the antipodal link, pick a filter and a witness word, choose a triple or the gap landscape, change the sector and the tree, choose a focus and a probe, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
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
  const stateNow = () => ({
    preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing,
    pair: S.pair, link: S.link, filter: S.filter, witness: S.witness, triple: S.triple, bview: S.bview, tree: S.tree, sector: sectorOf(S.tree), focus: S.focus, probe: S.probe
  });
  const readState = () => clone(Object.assign(stateNow(), {
    planes: planesAudit(S.pair), pauli: pauliAudit(), primes: primesAudit(S.triple), catalan: catalanAudit(S.tree), cubes: cubesAudit(),
    camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME,
    model: 'MODEL representation of §38.25'
  }));
  window.__NOW_42_LAB__ = Object.freeze({
    get state() { return readState(); },
    getState() { return readState(); },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      o = o || {};
      leave();
      if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
      if (o.lens != null) setLens(o.lens, true);
      if (o.pair != null) setPair(o.pair);
      if (o.link != null) setLink(o.link);
      if (o.filter != null) setFilter(o.filter);
      if (o.witness != null) setWitness(o.witness);
      if (o.triple != null) setTriple(o.triple);
      if (o.bview != null) setBview(o.bview);
      if (o.sector != null) setSector(o.sector);
      if (o.tree != null) setTree(o.tree);
      if (o.focus != null) setFocus(o.focus);
      if (o.probe != null) setProbe(o.probe);
      if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      paint.now();
      return readState();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ, or null where the scene has no handle. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** The two 2³ planes of a pair ('p0g1', 'p7g0', 'p2g5'), their meet and all 64 pairs. */
    planesAudit: (pairKey = S.pair) => clone(planesAudit(pairKey)),
    /** The 21 No-11 words, the 8 complements, the lock q > d, the ceiling 42 = 34 + 8 and Cassini at n = 6. */
    pauliAudit: () => clone(pauliAudit()),
    /** A triple 'a-b-c': its split, its exact gap and the exhaustive least positive gap 1/42 at (2, 3, 7). */
    primesAudit: (tripleKey = S.triple) => clone(primesAudit(tripleKey)),
    /** C₀ … C₅, the five sectors, all 42 Dyck paths and the tree with the given index (0 … 41). */
    catalanAudit: (treeIndex = S.tree) => clone(catalanAudit(treeIndex)),
    /** The rational degree bracket of θ* and the three cubes 42 (BigInt). */
    cubesAudit: () => clone(cubesAudit())
  });
  window.TRV_THUMB = () => { cards.pick('base4-orthogonal-planes-now-42-lock'); clock.pause(); clock.set(1); sc.view([VIEWS.planes[0], VIEWS.planes[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial('base4-orthogonal-planes-now-42-lock'));
  booting = false;
  paint();
})();
