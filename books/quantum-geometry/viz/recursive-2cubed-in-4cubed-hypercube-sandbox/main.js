/* OMEGA//CUBE-2IN4 · 经典 2³ 嵌在量子 4³ 中心 · Classical 2³ at the centre of quantum 4³ (§38.24, MODEL)
   One rail λ ∈ [0, 1] and one choice per scene drive five scenes drawn as lit solids (kit.solid), all of them a
   MODEL representation of §38.24, not a standalone physical or kernel theorem:
     bijection  the 64 slots (i, j) of the 8 × 8 world operator: λ = 0 is the board, 0 < λ < 1 a continuous folding
                (MODEL), λ = 1 the exact lattice ℒ₄³ = {−3, −1, +1, +3}³ through ℬ₃(r, c) = r + ω(r ⊕ c) and
                γ(0) = −1, γ(1) = +1, γ(ω) = −3, γ(ω²) = +3. The 8 diagonal slots (cyan) are Fix(φ×³) = 𝔽₂³, the 56
                others (magenta i < j, violet i > j) form 28 transpose pairs; the transpose is the squaring φ×³.
     shells     the four concentric shells S₀ … S₃ (8 + 24 + 24 + 8, norm² 3, 11, 19, 27) bursting apart; 𝒞_Q swaps
                S₀ ↔ S₃ and S₁ ↔ S₂ on the whole grid, ℐ₉(x) = 9x/‖x‖² swaps only the inner and outer corners on the
                grid and sends S₁, S₂ to 24 + 24 off-grid points on the spheres of norm² 81/11 and 81/19.
     cosets     π_ω(d + ωq) = q: the central C₀₀₀ = 𝔽₂³ and 7 ω-shifted cosets, the weight groups (1, 3, 3, 1)
                totalling (8, 24, 24, 8), and the operator score 1 − 7η/8 of walsh_eight_optimal_success (η ≤ 1).
     fractal    𝒯_L = (𝔽₄³)^L: opening one classical cell (or one quantum cell) shows a child 4³ of 8 + 56, Π₀←₁ folds
                the whole 4³ into one cell of the mother level; the ledger μ_det(L) = 1 − (7/8)^L, μ_qm(L) = (7/8)^L.
     u64        Mode B of a u64: a 4-bit header [63:60] and ten 6-bit slots s = [q_z q_y q_x | d_z d_y d_x] = 8q + d;
                Q10 = 0x0E38E38E38E38E38 and D10 = 0x01C71C71C71C71C7; a single bitwise-mask test (s & 0x38) == 0.
                Mode A: GR_DIAG_MASK = 0x8040201008040201 and QM_COH_MASK = 0x7FBFDFEFF7FBFDFE.
   Every number is computed on the page: lattice points are integers, masks exact 64-bit BigInt and rationals exact
   BigInt fractions. Colours come from TRV.palette at every frame: cyan, magenta, their mix with violet, violet, ink
   and dim on the stage; amber only for the current choice, the rail and the handle. Read-only probe:
   window.__CUBE_2IN4_LAB__. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const O3 = [0, 0, 0];
  const SCENES = ['bijection', 'shells', 'cosets', 'fractal', 'u64'];
  const VIEWS = { bijection: [-0.62, 0.42], shells: [-0.62, 0.36], cosets: [-0.62, 0.38], fractal: [-0.62, 0.36], u64: [-0.32, 0.2] };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUBS[+c] : c)).join('');
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const sx = (v) => (v > 0 ? `+${v}` : mn(String(v)));
  const vec = (x) => `(${x.map(sx).join(', ')})`;
  const tup = (z) => `(${z.join(', ')})`;

  /* ---------- exact rationals (BigInt) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  function Q(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d === 0n) throw new RangeError('zero denominator');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  function qparse(s) {
    if (s && typeof s === 'object' && 'n' in s) return Q(s.n, s.d);
    if (typeof s === 'bigint') return Q(s);
    if (typeof s === 'number' && Number.isInteger(s)) return Q(s);
    const t = String(s).replace(/−/g, '-').trim();
    let m = /^(-?\d+)(?:\/(\d+))?$/.exec(t);
    if (m) return Q(m[1], m[2] || 1);
    m = /^(-?)(\d*)\.(\d+)$/.exec(t);
    if (m) return Q(`${m[1]}${m[2] || '0'}${m[3]}`, 10n ** BigInt(m[3].length));
    throw new RangeError(`not a rational: ${s}`);
  }
  const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
  const qsub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
  const qmul = (a, b) => Q(a.n * b.n, a.d * b.d);
  const qdiv = (a, b) => Q(a.n * b.d, a.d * b.n);
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qsign = (a) => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qstr = (a) => mn(a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const qasc = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const QZ = Q(0), Q1 = Q(1);
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));

  /* ---------- 1. 𝔽₄³ and the transpose-equivariant bijection ℬ₃ ----------
     𝔽₄ = {0, 1, ω, ω²} with ω² = ω + 1; z = d + ωq (d, q ∈ 𝔽₂), indexed d + 2q. φ(z) = z² = (d ⊕ q) + ωq.
     The slot (i, j): r_a = bit a of i, c_a = bit a of j (a = x, y, z ↔ bits 0, 1, 2); ℬ₃(r, c) = r + ω(r ⊕ c),
     so d = r and q = r ⊕ c; γ(d, q) = (2d − 1)(1 + 2q) places it on ℒ₄³. */
  const F4 = ['0', '1', 'ω', 'ω²'];
  const bit = (n, a) => (n >> a) & 1;
  const popc = (n) => { let c = 0; for (let m = n; m; m >>= 1) c += m & 1; return c; };
  const popc64 = (n) => { let c = 0; for (let m = n; m; m >>= 1n) c += Number(m & 1n); return c; };
  const gamma = (d, q) => (2 * d - 1) * (1 + 2 * q);
  function slotOf(i, j) {
    const d = [0, 1, 2].map((a) => bit(i, a)), q = [0, 1, 2].map((a) => bit(i, a) ^ bit(j, a));
    const x = d.map((da, a) => gamma(da, q[a]));
    return { i, j, b: 8 * i + j, d, q, z: d.map((da, a) => F4[da + 2 * q[a]]), x, w: popc(i ^ j), qi: i ^ j, norm2: x.reduce((s, v) => s + v * v, 0) };
  }
  const SLOTS = Array.from({ length: 64 }, (_, b) => slotOf(b >> 3, b & 7));
  const slotAt = (i, j) => SLOTS[8 * i + j];
  const phiSlot = (s) => slotAt(s.j, s.i);
  const sameV = (a, b) => a.length === b.length && a.every((v, k) => v === b[k]);
  const ALL64 = (1n << 64n) - 1n;
  const GR_DIAG_MASK = 0x8040201008040201n, QM_COH_MASK = 0x7FBFDFEFF7FBFDFEn;
  const Q10_COS_MASK = 0x0E38E38E38E38E38n, D10_POS_MASK = 0x01C71C71C71C71C7n;
  const hex16 = (n) => `0x${n.toString(16).toUpperCase().padStart(16, '0')}`;
  const hexS = (n) => `0x${n.toString(16).toUpperCase()}`;
  const PAIRS = { '1-5': [[1, 5], [5, 1]], '2-2': [[2, 2]], '0-7': [[0, 7], [7, 0]] }, PAIR_KEYS = Object.keys(PAIRS);
  let bijCache = null;
  /** ℬ₃ as an exact table: 64 distinct points of ℒ₄³, the fixed slots of the transpose, the 28 pairs, and
      ℬ₃(c, r) = φ×³(ℬ₃(r, c)) checked slot by slot. */
  function bijectionAudit() {
    if (bijCache) return bijCache;
    const keys = new Set(SLOTS.map((s) => s.x.join(','))), onLattice = SLOTS.every((s) => s.x.every((v) => [-3, -1, 1, 3].includes(v)));
    let equivariant = true, pairs = 0, gr = 0n;
    for (const s of SLOTS) {
      const t = phiSlot(s), fd = s.d.map((d, a) => d ^ s.q[a]);
      if (!sameV(t.q, s.q) || !sameV(t.d, fd)) equivariant = false;
      if (s.i < s.j && !sameV(t.x, s.x)) pairs++;
      if (s.q.every((v) => v === 0)) gr |= 1n << BigInt(s.b);
    }
    const fixedSlots = SLOTS.filter((s) => sameV(phiSlot(s).x, s.x));
    const w = (i, j) => { const s = slotAt(i, j); return { slot: [i, j], b: s.b, f4: s.z.slice(), x: s.x.slice(), norm2: s.norm2, shell: s.w }; };
    bijCache = {
      slots: SLOTS.length, distinct: keys.size, onLattice, bijective: keys.size === 64 && onLattice, fixed: fixedSlots.length,
      fixedAreDiagonal: fixedSlots.every((s) => s.i === s.j), fixedPoints: fixedSlots.map((s) => s.x.slice()), offDiagonal: 64 - fixedSlots.length, pairs, equivariant,
      grMaskHex: hex16(gr), qmMaskHex: hex16(ALL64 ^ gr), grMatches: gr === GR_DIAG_MASK, qmMatches: (ALL64 ^ gr) === QM_COH_MASK,
      witness: { a: w(1, 5), b: w(5, 1), mirror: sameV(phiSlot(slotAt(1, 5)).x, slotAt(5, 1).x), sameNorm: slotAt(1, 5).norm2 === slotAt(5, 1).norm2 },
      examples: { '2-2': w(2, 2), '0-7': w(0, 7), '7-0': w(7, 0) }
    };
    return bijCache;
  }

  /* ---------- 2. the four concentric shells, 𝒞_Q and ℐ₉ ---------- */
  const SHELL_N2 = [3, 11, 19, 27];
  const cqMap = (x) => x.map((v) => Math.sign(v) * (4 - Math.abs(v)));
  const i9Exact = (x) => { const n2 = x.reduce((s, v) => s + v * v, 0); return x.map((v) => Q(9 * v, n2)); };
  const i9Float = (x) => { const n2 = x.reduce((s, v) => s + v * v, 0); return x.map((v) => 9 * v / n2); };
  const LAT_VALS = [-3n, -1n, 1n, 3n];
  let shellCache = null;
  function shellsAudit() {
    if (shellCache) return shellCache;
    const counts = [0, 0, 0, 0], norms = [new Set(), new Set(), new Set(), new Set()], byKey = new Map(SLOTS.map((s) => [s.x.join(','), s]));
    let formula = true, cqInv = true, cqSwap = true;
    for (const s of SLOTS) {
      counts[s.w]++; norms[s.w].add(s.norm2);
      if (s.norm2 !== 3 + 8 * s.w) formula = false;
      const y = cqMap(s.x), t = byKey.get(y.join(','));
      if (!t || t.w !== 3 - s.w) cqSwap = false;
      if (!sameV(cqMap(y), s.x)) cqInv = false;
    }
    const i9 = [0, 1, 2, 3].map((w) => {
      const imgs = SLOTS.filter((s) => s.w === w).map((s) => i9Exact(s.x));
      const on = imgs.filter((p) => p.every((c) => c.d === 1n && LAT_VALS.includes(c.n)));
      const n2s = new Set(imgs.map((p) => qasc(p.reduce((acc, c) => qadd(acc, qmul(c, c)), QZ))));
      const to = new Set(on.map((p) => byKey.get(p.map((c) => String(c.n)).join(',')).w));
      return { shell: w, images: imgs.length, onGrid: on.length, offGrid: imgs.length - on.length, distinct: new Set(imgs.map((p) => p.map(qasc).join(','))).size, norm2: [...n2s], toShell: [...to] };
    });
    shellCache = {
      counts, norms: norms.map((s) => [...s][0]), total: counts.reduce((a, b) => a + b, 0), normFormula: formula,
      cq: { involution: cqInv, swapsShells: cqSwap, swap: [[0, 3], [1, 2]], example: { from: [1, 1, 3], to: cqMap([1, 1, 3]), norm2: [11, cqMap([1, 1, 3]).reduce((s, v) => s + v * v, 0)] } },
      i9: {
        shells: i9, cornerSwap: i9[0].onGrid === 8 && sameV(i9[0].toShell, [3]) && i9[3].onGrid === 8 && sameV(i9[3].toShell, [0]),
        offGrid: [i9[1].offGrid, i9[2].offGrid], spheres: [i9[1].norm2[0], i9[2].norm2[0]],
        probes: { '1,1,3': i9Exact([1, 1, 3]).map(qasc), '1,3,3': i9Exact([1, 3, 3]).map(qasc) }
      }
    };
    return shellCache;
  }

  /* ---------- 3. the quotient 𝔽₄³/𝔽₂³: 1 + 7 cosets and the Walsh operator score ---------- */
  const ETA_KEYS = ['-1', '0', '1/2', '1'];
  const qLabel = (q) => `${bit(q, 2)}${bit(q, 1)}${bit(q, 0)}`;
  const cosetCache = new Map();
  /** π_ω(d + ωq) = q: the coset of the slot (i, j) is q = i ⊕ j. The score 1 − 7η/8 is the value of
      walsh_eight_optimal_success for η ≤ 1; only 0 ≤ η ≤ 1 is a physical mixing weight (§39.13.2). */
  function cosetsAudit(etaIn) {
    const eta = qparse(etaIn), key = qasc(eta);
    if (cosetCache.has(key)) return cosetCache.get(key);
    if (qsign(qsub(eta, Q1)) > 0) throw new RangeError('η ≤ 1');
    const cosets = Array.from({ length: 8 }, (_, q) => { const mem = SLOTS.filter((s) => s.qi === q); return { q, label: qLabel(q), bits: [bit(q, 0), bit(q, 1), bit(q, 2)], weight: popc(q), size: mem.length, slots: mem.map((s) => s.b), zero: q === 0 }; });
    const weights = [0, 1, 2, 3].map((w) => cosets.filter((c) => c.weight === w).length);
    const cells = [0, 1, 2, 3].map((w) => cosets.filter((c) => c.weight === w).reduce((s, c) => s + c.size, 0));
    const score = qsub(Q1, qmul(Q(7, 8), eta)), flip = qdiv(eta, Q(8)), physical = qsign(eta) >= 0;
    const out = {
      eta: key, cosets, count: cosets.length, kernel: cosets[0].size, kernelIsDiagonal: cosets[0].slots.every((b) => (b >> 3) === (b & 7)),
      total: cosets.reduce((s, c) => s + c.size, 0), weights, cells, score: qasc(score), flipEach: qasc(flip), scoreAndFlips: qasc(qadd(score, qmul(Q(7), flip))),
      physical, probability: physical, domain: 'η ≤ 1', physicalRange: '0 ≤ η ≤ 1',
      scores: Object.fromEntries(ETA_KEYS.map((k) => [k, qasc(qsub(Q1, qmul(Q(7, 8), qparse(k))))]))
    };
    cosetCache.set(key, out);
    return out;
  }

  /* ---------- 4. the fractal tree 𝒯_L = (𝔽₄³)^L and its absorption ledger ---------- */
  const fracCache = new Map();
  /** Under the uniform measure the first entry into the kernel 𝔽₂³: 64^L − 56^L determined paths, 56^L still quantum,
      8^L on the pure classical spine; the paths are also counted level by level as a check of the closed form. */
  function fractalAudit(Lin) {
    const Lv = clamp(Math.round(Number(Lin)), 0, 6);
    if (fracCache.has(Lv)) return fracCache.get(Lv);
    const n = BigInt(Lv), tot = 64n ** n, qmP = 56n ** n, det = tot - qmP, spine = 8n ** n;
    let locked = 0n, open = 1n;
    for (let k = 0; k < Lv; k++) { locked = locked * 64n + open * 8n; open *= 56n; }
    const muDet = Q(det, tot), muQm = Q(qmP, tot), sp = Q(spine, tot);
    const out = {
      L: Lv, muDet: qasc(muDet), muQm: qasc(muQm), sum: qasc(qadd(muDet, muQm)), pureSpine: qasc(sp),
      detPaths: det.toString(), qmPaths: qmP.toString(), totalPaths: tot.toString(), spinePaths: spine.toString(),
      recursionAgrees: locked === det && open === qmP, closedForm: qeq(muDet, qsub(Q1, Q(7n ** n, 8n ** n))), square: Lv === 3 ? '13²/8³' : null,
      muDetF: qnum(muDet), muQmF: qnum(muQm), spineF: qnum(sp)
    };
    fracCache.set(Lv, out);
    return out;
  }

  /* ---------- 5. the u64 register: Mode B slots [q₃ | d₃] and the Mode A masks ---------- */
  const WORDS = { core: 0x9004104104104105n, ddq: 0x900410410410410Dn };
  const WORD_BASE = 0x9004104104104100n;
  const wordOf = (s9q) => WORD_BASE | (BigInt(s9q & 7) << 3n) | 5n;
  const slotShift = (i) => BigInt(54 - 6 * i);
  const Q10_BUILT = Array.from({ length: 10 }, (_, i) => 0x38n << slotShift(i)).reduce((a, b) => a | b, 0n);
  const D10_BUILT = Array.from({ length: 10 }, (_, i) => 0x07n << slotShift(i)).reduce((a, b) => a | b, 0n);
  const f4Of = (s) => [0, 1, 2].map((a) => F4[bit(s & 7, a) + 2 * bit(s >> 3, a)]);
  const latOf6 = (s) => [0, 1, 2].map((a) => gamma(bit(s & 7, a), bit(s >> 3, a)));
  function toWord(x) {
    if (typeof x === 'bigint') return x & ALL64;
    if (x === 'core' || x === 'ddq') return WORDS[x];
    const t = String(x).trim();
    if (/^0x[0-9a-f]{1,16}$/i.test(t)) return BigInt(t);
    throw new RangeError(`not a u64 word: ${x}`);
  }
  function u64Audit(x) {
    const disjoint60 = (Q10_COS_MASK & D10_POS_MASK) === 0n && (Q10_COS_MASK | D10_POS_MASK) === (1n << 60n) - 1n;
    const built = Q10_BUILT === Q10_COS_MASK && D10_BUILT === D10_POS_MASK;
    if (x === 'modeA') {
      let diagonal = true, pairs = 0;
      for (let p = 0; p < 64; p++) {
        const i = p >> 3, j = p & 7, g = ((GR_DIAG_MASK >> BigInt(p)) & 1n) === 1n;
        if (g !== (i === j)) diagonal = false;
        if (i < j && ((QM_COH_MASK >> BigInt(p)) & 1n) === 1n && ((QM_COH_MASK >> BigInt(8 * j + i)) & 1n) === 1n) pairs++;
      }
      return { mode: 'A', gr: hex16(GR_DIAG_MASK), qm: hex16(QM_COH_MASK), grCount: popc64(GR_DIAG_MASK), qmCount: popc64(QM_COH_MASK),
        disjoint: (GR_DIAG_MASK & QM_COH_MASK) === 0n, cover: (GR_DIAG_MASK | QM_COH_MASK) === ALL64, diagonal, pairs,
        q10: hex16(Q10_COS_MASK), d10: hex16(D10_POS_MASK), disjoint60, masksBuilt: built };
    }
    const w = toWord(x), header = Number(w >> 60n), slots = Array.from({ length: 10 }, (_, i) => Number((w >> slotShift(i)) & 0x3Fn));
    const qSlots = slots.map((s) => s >> 3), dSlots = slots.map((s) => s & 7), shells = qSlots.map(popc), core = slots.map((s) => (s & 0x38) === 0);
    const qm = w & Q10_COS_MASK, dm = w & D10_POS_MASK, hits = [];
    for (let p = 0; p < 64; p++) if (((qm >> BigInt(p)) & 1n) === 1n) hits.push(p);
    return { mode: 'B', word: hex16(w), header, headerBits: header.toString(2).padStart(4, '0'), slots, qSlots, dSlots, shells, core, allCore: core.every(Boolean),
      f4: slots.map(f4Of), lattice: slots.map(latOf6), qMaskHex: hexS(qm), dMaskHex: hexS(dm), popcnt: hits.length, hitBits: hits,
      q10: hex16(Q10_COS_MASK), d10: hex16(D10_POS_MASK), disjoint60, masksBuilt: built, isCore: w === WORDS.core, isDdq: w === WORDS.ddq };
  }

  /* ---------- state ---------- */
  const S = { scene: 'bijection', lens: 'alg', lam: 1, pair: '1-5', transposed: false, flipT: 0, shellFilter: 'all', inv: 'cq', coset: 'all', walshEta: '1', branch: 'ddd', depth: 3, mode: 'B', s9q: 1 };
  const SHELL_KEYS = ['all', '0', '1', '2', '3'], INV_KEYS = ['cq', 'i9'], COSET_KEYS = ['all', '0', '1', '2', '3', '4', '5', '6', '7'], BRANCH_KEYS = ['ddd', 'qm', 'out'];
  const curWord = () => wordOf(S.s9q);
  const wordKey = () => (S.mode === 'A' ? 'modeA' : S.s9q === 0 ? 'core' : S.s9q === 1 ? 'ddq' : null);
  const uNow = () => u64Audit(S.mode === 'A' ? 'modeA' : curWord());
  function model() { return { bij: bijectionAudit(), sh: shellsAudit(), cs: cosetsAudit(S.walshEta), fr: fractalAudit(S.depth), u: uNow(), uB: u64Audit(curWord()) }; }

  /* colours, read from the palette at every frame */
  let VM = '';
  const vmCol = () => { const m = TRV.rgb.magenta, v = TRV.rgb.violet; return `rgb(${[0, 1, 2].map((k) => Math.round((m[k] + v[k]) * 127.5)).join(', ')})`; };
  const wCol = (w) => [P.cyan, P.magenta, VM, P.violet][w];
  const W_CLS = ['cy', 'mg', 'vm', 'vi'];
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vm: () => VM, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.bijection[0], pitch: VIEWS.bijection[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  const loopPoints = (c, r, z, n = 64) => Array.from({ length: n + 1 }, (_, k) => [c[0] + r * Math.cos(TAU * k / n), c[1] + r * Math.sin(TAU * k / n), z]);
  /** The 12 edges of an axis-aligned box as lines (two loops and four posts). */
  function wireBox(c, h, s) {
    const V = (a, b, z) => [c[0] + a * h, c[1] + b * h, c[2] + z * h];
    const loop = (z) => [V(-1, -1, z), V(1, -1, z), V(1, 1, z), V(-1, 1, z)];
    sc.line(loop(-1), Object.assign({ close: true }, s)); sc.line(loop(1), Object.assign({ close: true }, s));
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) sc.line([V(a, b, -1), V(a, b, 1)], s);
  }
  /** A point just in front of an axis-aligned cube of half size h centred at p (on its supporting plane towards the
      viewer), so a ring or a bead there is not swallowed by the cube itself. */
  function front(p, h) { const D = sc.facing(); return v3.add(p, v3.scale(D, h * (Math.abs(D[0]) + Math.abs(D[1]) + Math.abs(D[2])) + 0.012)); }
  function polyGroups(prefix, groups, edges) {
    for (const [role, m] of Object.entries(groups)) if (m.faces.length) sc.poly(`${prefix}-${role}`, m, { color: ROLE_COL[role](), edges: role === 'dm' ? false : edges });
  }
  const roleMeshes = () => ({ cy: mesh(), mg: mesh(), vm: mesh(), vi: mesh(), dm: mesh() });

  /* geometry: UL world units per lattice step, CH the half size of a lattice cell */
  const UL = 0.17, CH = 0.105, BS = 0.17, BH = 0.07, LX = 3 * UL + CH;
  const latP = (x, k = 1) => [x[0] * UL * k, x[1] * UL * k, x[2] * UL * k];
  const boardP = (i, j) => [(j - 3.5) * BS, (3.5 - i) * BS, 0];
  const KR = [Math.sqrt(3), Math.sqrt(11), Math.sqrt(19), Math.sqrt(27)], KV = [0, 0.24, 0.46, 0.66];
  /** The radial display scale of the shell explosion: piecewise linear in ‖x‖ through the four shell radii (MODEL). */
  function kappa(r) {
    if (r <= KR[0]) return 0;
    for (let k = 1; k < 4; k++) if (r <= KR[k]) return KV[k - 1] + (KV[k] - KV[k - 1]) * (r - KR[k - 1]) / (KR[k] - KR[k - 1]);
    return KV[3];
  }
  const shellP = (x, lam) => { const k = 1 + smooth(lam) * kappa(Math.hypot(x[0], x[1], x[2])); return latP(x, k); };
  const R0 = (yaw) => [Math.cos(yaw), -Math.sin(yaw)];
  const COS_COL = R0(VIEWS.cosets[0]).map((v) => 1.75 * v), COS_H = 0.8, COS_Z0 = -0.75, COL_R = 0.11;
  const FR_COL = R0(VIEWS.fractal[0]).map((v) => 1.12 * v), FR_H = 1.24, FR_Z0 = -0.62;
  const UB = { z0: 0.59, dz: 0.118, h: 0.04, fy0: -0.07, fy1: 0.45, ext: 0.26 };
  const ucolX = (k) => -1.0 + 0.1 * k + (k >= 3 ? 0.06 : 0);
  const tierZ = (t) => UB.z0 - UB.dz * t;
  const ML = [0.45, 0, 0], UL2 = 0.1;
  const frameY = (lam) => UB.fy0 - UB.fy1 * (1 - smooth(lam));
  const modeAPos = (i, j, e) => [-1.0 + 0.09 * (7 - j), i === j ? -UB.ext * e : 0, 0.42 - 0.12 * (7 - i)];
  const cubeFit = (h, c = O3) => { const out = []; for (const a of [-1, 1]) for (const b of [-1, 1]) for (const z of [-1, 1]) out.push([c[0] + a * h, c[1] + b * h, c[2] + z * h]); return out; };
  const colFit = (c, z0, z1, r) => [[c[0] + r, c[1], z0], [c[0] - r, c[1], z0], [c[0], c[1] + r, z1], [c[0], c[1] - r, z1], [c[0] + r, c[1], z1], [c[0] - r, c[1], z1]];
  const FIT = {
    bijection: () => cubeFit(LX + 0.01).concat([[-0.67, -0.67, 0], [0.67, -0.67, 0], [0.67, 0.67, 0], [-0.67, 0.67, 0]]),
    shells: () => cubeFit(3 * UL * (1 + KV[3]) + CH),
    cosets: () => cubeFit(5 * UL + CH).concat(colFit(COS_COL, COS_Z0 - 0.04, COS_Z0 + 1.875 * COS_H + 0.05, COL_R + 0.04)),
    fractal: () => cubeFit(LX).concat(colFit(FR_COL, FR_Z0 - 0.03, FR_Z0 + FR_H + 0.03, COL_R + 0.03)),
    u64: () => { const out = []; for (const x of [-1.1, 0.84]) for (const y of [-0.56, 0.36]) for (const z of [-0.8, 0.68]) out.push([x, y, z]); return out; }
  };
  const fitCache = new Map();
  const fitPts = () => { if (!fitCache.has(S.scene)) fitCache.set(S.scene, FIT[S.scene]()); return fitCache.get(S.scene); };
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
    const anchor = S.scene === 'bijection' ? drawBijection(Mx, at) : S.scene === 'shells' ? drawShells(Mx, at) : S.scene === 'cosets' ? drawCosets(Mx, at) : S.scene === 'fractal' ? drawFractal(Mx, at) : drawU64(Mx, at);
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

  /* -- scene 1: ℬ₃ folds the 8 × 8 board into ℒ₄³ -- */
  const bijHalf = (s0, lam) => BH + ((s0.i === s0.j ? 0.13 : 0.095) - BH) * smooth(lam);
  const bijBase = (s0, lam) => v3.lerp(boardP(s0.i, s0.j), latP(s0.x), smooth(lam));
  /** The display centre of slot s0 at λ while the transpose φ×³ runs (ft from 0 to 1): it moves to the place of (j, i)
      along a short arc and shrinks on the way. */
  function bijCell(s0, lam, ft) {
    const a = bijBase(s0, lam);
    if (s0.i === s0.j || ft <= 0) return { p: a, k: 1 };
    const b = bijBase(phiSlot(s0), lam), sn = Math.sin(PI * ft), U = camAxes().U;
    return { p: v3.add(v3.lerp(a, b, ft), v3.scale(U, 0.12 * sn)), k: 1 - 0.4 * sn };
  }
  const pairSlots = () => PAIRS[S.pair].map(([i, j]) => slotAt(i, j));
  function bijAnchor(lam) {
    const s0 = pairSlots()[0], c = bijCell(s0, lam, S.flipT), U = camAxes().U;
    return v3.add(c.p, v3.scale(U, bijHalf(s0, lam) * c.k + 0.09));
  }
  const slotText = (s0) => `(${s0.i}, ${s0.j}) ↦ ${tup(s0.z)} = ${vec(s0.x)}`;
  function drawBijection(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), ft = S.flipT, phys = S.lens === 'phys';
    if (e < 0.999) { const pl = mesh(); pushBox3(pl, [0, 0, -BH - 0.035], 0.71, 0.71, 0.02); sc.poly('bj-plate', pl, { color: P.dim, alpha: Math.max(0.05, 1 - e), edges: false }); }
    const g = roleMeshes();
    for (const s0 of SLOTS) {
      const c = bijCell(s0, lam, ft), h = bijHalf(s0, lam) * c.k;
      pushBox(s0.i === s0.j ? g.cy : s0.i < s0.j ? g.mg : g.vi, c.p, h);
    }
    polyGroups('bj', g, P.ink);
    if (e > 0.05) {
      wireBox(O3, LX + 0.04, { color: P.ink, width: 1, alpha: 0.35 * e });
      wireBox(O3, UL + 0.145, { color: P.cyan, width: 1.4, dash: [4, 3], alpha: 0.9 * e });
    }
    const W = pairSlots(), cells = W.map((s0) => bijCell(s0, lam, ft));
    cells.forEach((c, k) => sc.ring(front(c.p, bijHalf(W[k], lam) * c.k), { color: P.ink, r: 13, key: `pair${k}` }));
    if (cells.length === 2) sc.line([cells[0].p, cells[1].p], { color: P.ink, width: 1.3, dash: [4, 3], alpha: 0.85 });
    W.forEach((s0, k) => {
      const here = ft > 0.5 && s0.i !== s0.j ? phiSlot(s0) : s0;
      const txt = e >= 0.5 ? `${slotText(here)} · ‖x‖² = ${here.norm2}` : `(${here.i}, ${here.j}) · b = ${here.b}`;
      at(cells[k].p, txt, 'raw c-ik backed small', 10 - k, k ? [-1, 0.4] : [1, -0.4]);
    });
    if (e >= 0.5) {
      at([UL + 0.145, -(UL + 0.145), UL + 0.145], phys ? L('2³ 经典度规实核（8 格）', '2³ classical metric core (8 cells)') : 'Fix(φ<sup>×3</sup>) = 𝔽₂³', 'raw c-cy backed small', 8, [1, 0.3]);
      at([-LX, -LX, LX], phys ? L('24 + 24 + 8 量子外壳', '24 + 24 + 8 quantum shells') : L('56 个副对角槽 = 28 对', '56 off-diagonal slots = 28 pairs'), 'raw c-mg backed small', 6, [-1, -0.5]);
    } else {
      at(boardP(0, 0), L('8 × 8 世界算符板 · 对角 8 槽', '8 × 8 world-operator board · 8 diagonal slots'), 'raw c-cy backed small', 7, [-1, -0.6]);
      at(boardP(7, 0), L('i > j：28 槽', 'i > j: 28 slots'), 'raw c-vi backed small', 5, [-1, 0.6]);
      at(boardP(0, 7), L('i < j：28 槽', 'i < j: 28 slots'), 'raw c-mg backed small', 5, [1, -0.6]);
    }
    return bijAnchor(lam);
  }

  /* -- scene 2: the four concentric shells, 𝒞_Q and ℐ₉ -- */
  const SH_ANCHOR = [3, -3, 3], SH_OUT = v3.scale([1, -1, 1], 1 / Math.sqrt(3));
  const shAnchor = (lam) => v3.add(shellP(SH_ANCHOR, lam), v3.scale(SH_OUT, CH * Math.sqrt(3) + 0.09));
  const SH_NAMES = [['经典度规实核', 'classical metric core'], ['单轴隧穿', 'single-axis tunneling'], ['双轴纠缠', 'two-axis entanglement'], ['GHZ 纯未来源', 'GHZ pure-future source']];
  const SH_TYPES = ['DDD', 'DDQ', 'DQQ', 'QQQ'];
  const shRadius = (n2, lam) => Math.sqrt(n2) * UL * (1 + smooth(lam) * kappa(Math.sqrt(n2)));
  function drawShells(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), f = S.shellFilter === 'all' ? null : Number(S.shellFilter), phys = S.lens === 'phys', i9 = S.inv === 'i9';
    const partner = (w) => (i9 ? (w === 0 ? 3 : w === 3 ? 0 : -1) : 3 - w);
    const g = roleMeshes();
    for (const s0 of SLOTS) {
      let h = CH, role = W_CLS[s0.w];
      if (f != null && s0.w !== f) { if (s0.w === partner(f)) h = 0.07; else { h = 0.035; role = 'dm'; } }
      pushBox(g[role], shellP(s0.x, lam), h);
    }
    polyGroups('sh', g, P.ink);
    const D = sc.facing();
    if (e > 0.25) for (let w = 0; w < 4; w++) if (f == null || w === f) sc.circle(O3, D, shRadius(SHELL_N2[w], lam), { color: wCol(w), width: 1, dash: [3, 4], alpha: 0.55, fade: false });
    if (!i9) {
      const a = shellP([1, 1, 3], lam), b = shellP([3, 3, 1], lam);
      sc.arrow(a, b, { color: P.ink, width: 1.6, headSize: 9 });
      at(v3.lerp(a, b, 0.5), phys ? L('𝒞<sub>Q</sub>：隧穿壳 ↔ 纠缠壳', '𝒞<sub>Q</sub>: tunneling ↔ entanglement') : `𝒞<sub>Q</sub>: (1, 1, 3) ↦ (3, 3, 1) · 11 → 19`, 'raw c-ik backed small', 10, [0.2, -1]);
      if (f != null) SLOTS.filter((s0) => s0.w === f).forEach((s0) => sc.line([shellP(s0.x, lam), shellP(cqMap(s0.x), lam)], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.5 }));
    } else {
      for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) {
        const u = v3.scale([a, b, c], 1 / Math.sqrt(3)), p0 = v3.add(shellP([a, b, c], lam), v3.scale(u, CH * 1.8)), p1 = v3.add(shellP([3 * a, 3 * b, 3 * c], lam), v3.scale(u, -CH * 1.8));
        sc.arrow(p0, p1, { color: P.violet, width: 1.4, headSize: 8, alpha: 0.9 });
      }
      for (const s0 of SLOTS) if ((s0.w === 1 || s0.w === 2) && (f == null || f === s0.w)) sc.bead(shellP(i9Float(s0.x), lam), { color: wCol(s0.w), r: 3.4 });
      if (f == null || f === 1) sc.circle(O3, D, shRadius(81 / 11, lam), { color: P.magenta, width: 1.3, dash: [2, 3], alpha: 0.9, fade: false });
      if (f == null || f === 2) sc.circle(O3, D, shRadius(81 / 19, lam), { color: VM, width: 1.3, dash: [2, 3], alpha: 0.9, fade: false });
      if (f == null || f === 1) at(shellP(i9Float([1, -1, 3]), lam), '(1, −1, 3) ↦ (9/11, −9/11, 27/11) · 81/11', 'raw c-mg backed small', 9, [-1, -0.6]);
      if (f == null || f === 2) at(shellP(i9Float([3, -3, 1]), lam), '(3, −3, 1) ↦ (27/19, −27/19, 9/19) · 81/19', 'raw c-vm backed small', 8, [1, 0.6]);
      at(shellP([3, 3, 3], lam), phys ? L('内外八角互换（ℐ₉）', 'inner and outer corners swap (ℐ₉)') : 'ℐ₉: (±1, ±1, ±1) ↔ (±3, ±3, ±3)', 'raw c-vi backed small', 7, [0.6, -1]);
    }
    const lab = (w) => (phys ? L(`S${sub(w)} ${SH_NAMES[w][0]}`, `S${sub(w)} ${SH_NAMES[w][1]}`) : `S${sub(w)} · ${SH_TYPES[w]} · ‖x‖² = ${SHELL_N2[w]}`);
    if (f == null || f === 3) at(shellP([3, -3, -3], lam), lab(3), 'raw c-vi backed small', 6, [1, 0.6]);
    if (f == null || f === 2) at(shellP([3, -3, 1], lam), lab(2), 'raw c-vm backed small', 5, [1, 0]);
    if (f == null || f === 1) at(shellP([1, -3, -1], lam), lab(1), 'raw c-mg backed small', 5, [-0.3, 1]);
    if (f === 0) at(shellP([1, -1, 1], lam), lab(0), 'raw c-cy backed small', 5, [1, -0.6]);
    return shAnchor(lam);
  }

  /* -- scene 3: the quotient 𝔽₄³/𝔽₂³: C₀₀₀ in the centre and 7 ω-shifted cosets (MODEL placement) -- */
  const cosetEnd = (s0) => (s0.qi === 0 ? latP(s0.x) : [0, 1, 2].map((a) => (4 * (2 * s0.q[a] - 1) + (2 * s0.d[a] - 1)) * UL));
  const cosetP = (s0, lam) => v3.lerp(latP(s0.x), cosetEnd(s0), smooth(lam));
  const csSel = () => (S.coset === 'all' ? 7 : Number(S.coset));
  const csAnchor = (lam) => { const q = csSel(), s0 = slotAt(5, 5 ^ q); return v3.add(cosetP(s0, lam), [0, 0, CH + 0.09]); };
  function drawCosets(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), sel = S.coset === 'all' ? null : Number(S.coset), phys = S.lens === 'phys', cs = Mx.cs;
    const g = roleMeshes();
    for (const s0 of SLOTS) {
      const on = sel == null || s0.qi === sel;
      pushBox(on ? g[W_CLS[s0.w]] : g.dm, cosetP(s0, lam), on ? CH : 0.045);
    }
    polyGroups('cs', g, P.ink);
    // the selected coset gets a dashed box in its weight colour once the blocks have separated
    if (sel != null && sel !== 0 && e > 0.98) wireBox([0, 1, 2].map((a) => 4 * (2 * bit(sel, a) - 1) * UL), UL + CH + 0.03, { color: wCol(popc(sel)), width: 1.3, dash: [4, 3], alpha: 0.85 });
    if (e > 0.05) wireBox(O3, UL + CH + 0.03, { color: P.cyan, width: 1.4, dash: [4, 3], alpha: 0.9 * e });
    // the operator-score column: cyan identity 1 − 7η/8, then 7 flips of η/8 each, ink ring at 1
    const eta = qnum(qparse(S.walshEta)), idH = COS_H * (1 - 7 * eta / 8), col = mesh(), cx = COS_COL[0], cy = COS_COL[1];
    pushFrustum(col, COS_Z0, COS_Z0 + Math.max(0.006, idH), COL_R, COL_R, 32, cx, cy);
    sc.poly('cs-col-id', col, { color: P.cyan, edges: false });
    const fl = roleMeshes(), dh = COS_H * eta / 8;
    let z = COS_Z0 + idH;
    if (eta > 0) for (let q = 1; q < 8; q++) { pushFrustum(fl[W_CLS[popc(q)]], z + 0.004, z + dh - 0.004, COL_R, COL_R, 32, cx, cy); z += dh; }
    polyGroups('cs-flip', fl, false);
    if (eta < 0) for (let q = 1; q < 8; q++) {
      const z1 = z + dh;   // dh < 0: the boxes go down from the top of the identity segment
      sc.line(loopPoints([cx, cy], COL_R + 0.01, z1 + 0.004, 24), { color: P.magenta, width: 1.1, dash: [3, 3], alpha: 0.9 });
      for (const a of [0, PI / 2, PI, 1.5 * PI]) sc.line([[cx + (COL_R + 0.01) * Math.cos(a), cy + (COL_R + 0.01) * Math.sin(a), z - 0.004], [cx + (COL_R + 0.01) * Math.cos(a), cy + (COL_R + 0.01) * Math.sin(a), z1 + 0.004]], { color: P.magenta, width: 1.1, dash: [3, 3], alpha: 0.9 });
      z = z1;
    }
    sc.tube('cs-one', loopPoints([cx, cy], COL_R + 0.03, COS_Z0 + COS_H, 40), { color: P.ink, r: 0.011, glow: 0, pick: false, occlude: false });
    at([cx, cy, COS_Z0 + COS_H], L('总和 1', 'total 1'), 'raw c-ik backed small', 6, [1, 0]);
    at([cx, cy, COS_Z0 + Math.max(idH, 0.02) / 2], `1 − 7η/8 = ${qstr(qparse(cs.score))}`, 'raw c-cy backed small', 10, [1, 0.3]);
    if (eta > 0) at([cx, cy, COS_Z0 + idH + 3.5 * dh], `7 × η/8 = ${qstr(qmul(Q(7), qparse(cs.flipEach)))}`, 'raw c-mg backed small', 8, [1, -0.3]);
    if (eta < 0) at([cx, cy, COS_Z0 + idH + 3.5 * dh], L('η < 0：算子得分，不是概率', 'η < 0: operator score, not a probability'), 'raw c-mg backed small', 9, [1, 0]);
    at(latP([1, -1, 1]), phys ? L('经典世界 C₀₀₀', 'classical world C₀₀₀') : 'C₀₀₀ = ker π<sub>ω</sub> = 𝔽₂³', 'raw c-cy backed small', 9, [-1, -0.8]);
    if (sel != null && sel !== 0) at(cosetP(slotAt(5, 5 ^ sel), lam), `C${sub(qLabel(sel))} = 𝔽₂³ + ω${tup([bit(sel, 0), bit(sel, 1), bit(sel, 2)])}`, `raw c-${W_CLS[popc(sel)]} backed small`, 8, [1, -0.5]);
    else if (sel == null && e > 0.5) at(cosetP(slotAt(5, 2), lam), phys ? L('7 个平行量子世界', '7 parallel quantum worlds') : L('7 个陪集 C<sub>q</sub> = 𝔽₂³ + ωq', '7 cosets C<sub>q</sub> = 𝔽₂³ + ωq'), 'raw c-vi backed small', 7, [1, -0.6]);
    return csAnchor(lam);
  }

  /* -- scene 4: the two-way fractal zoom and the ledger column -- */
  const FR_V = { ddd: [1, -1, 1], qm: [1, -1, 3], out: [1, -1, 1] };
  const C0 = CH / LX;
  function frFrame(lam) {
    const s = smooth(lam), out = S.branch === 'out', t = out ? 1 - s : s, v = FR_V[S.branch];
    const c = C0 + (1 - C0) * t, centre = v3.scale(latP(v), 1 - t);
    return { s, t, v, c, centre, out };
  }
  const frAnchor = (lam) => { const F = frFrame(lam); return v3.add(F.centre, [F.c * LX + 0.06, -(F.c * LX + 0.06), F.c * LX + 0.06]); };
  function drawFractal(Mx, at) {
    const lam = clamp(S.lam, 0, 1), F = frFrame(lam), phys = S.lens === 'phys', fr = Mx.fr;
    const par = roleMeshes(), kid = roleMeshes(), vKey = F.v.join(',');
    for (const s0 of SLOTS) {
      // the parent (or, outward, the mother) level: every cell but the opened one flies apart and shrinks
      if (s0.x.join(',') !== vKey) {
        const hp = CH * clamp(1 - 2 * F.t, 0, 1);
        if (hp > 0.003) pushBox(F.out ? par.dm : par[W_CLS[s0.w]], v3.add(latP(F.v), v3.scale(v3.sub(latP(s0.x), latP(F.v)), 1 + 3 * F.t)), hp);
      }
      pushBox(kid[W_CLS[s0.w]], v3.add(F.centre, latP(s0.x, F.c)), CH * F.c);
    }
    polyGroups('fr-par', par, P.ink);
    polyGroups('fr-kid', kid, P.ink);
    const cage = S.branch === 'ddd' ? P.cyan : S.branch === 'qm' ? P.magenta : P.ink;
    wireBox(F.centre, F.c * LX + 0.03, { color: cage, width: 1.5, dash: [5, 3], alpha: 0.9 });
    // the ledger column: cyan μ_det below, magenta μ_qm above, violet ring at the boundary, dashed ink spine ring
    const cx = FR_COL[0], cy = FR_COL[1], zd = FR_Z0 + FR_H * fr.muDetF, a = mesh(), b = mesh();
    if (fr.muDetF > 0.004) pushFrustum(a, FR_Z0, zd, COL_R * 0.85, COL_R * 0.85, 32, cx, cy);
    if (fr.muQmF > 0.004) pushFrustum(b, zd, FR_Z0 + FR_H, COL_R * 0.85, COL_R * 0.85, 32, cx, cy);
    if (a.faces.length) sc.poly('fr-det', a, { color: P.cyan, edges: false });
    if (b.faces.length) sc.poly('fr-qm', b, { color: P.magenta, edges: false });
    sc.tube('fr-ring', loopPoints([cx, cy], COL_R * 0.85 + 0.025, zd, 40), { color: P.violet, r: 0.014, glow: 0.3, pick: false, occlude: false });
    sc.line(loopPoints([cx, cy], COL_R * 0.85 + 0.045, FR_Z0 + FR_H * fr.spineF, 40), { color: P.ink, width: 1.2, dash: [3, 3], alpha: 0.9 });
    at([cx, cy, (FR_Z0 + zd) / 2], phys ? L(`经典结晶 ${qstr(qparse(fr.muDet))}`, `classical crystal ${qstr(qparse(fr.muDet))}`) : `μ<sub>det</sub>(${fr.L}) = ${qstr(qparse(fr.muDet))}${fr.square ? ` = ${fr.square}` : ''}`, 'raw c-cy backed small', 10, [1, 0.3]);
    at([cx, cy, (zd + FR_Z0 + FR_H) / 2], phys ? L(`亚视界量子余量 ${qstr(qparse(fr.muQm))}`, `sub-horizon quantum residue ${qstr(qparse(fr.muQm))}`) : `μ<sub>qm</sub>(${fr.L}) = ${qstr(qparse(fr.muQm))}`, 'raw c-mg backed small', 9, [1, -0.3]);
    const cageTxt = S.branch === 'ddd' ? (phys ? L('亚视界真空泡沫：8 锚 + 56 泡沫格', 'sub-horizon vacuum foam: 8 anchors + 56 foam cells') : L('推开 DDD 格：子 4³ = 8 + 56', 'opening a DDD cell: child 4³ = 8 + 56'))
      : S.branch === 'qm' ? (phys ? L('因果龙骨：中心 8 格 + 56 量子格', 'causal keel: central 8 + 56 quantum cells') : L('推开量子格：子 4³ = 8 + 56', 'opening a quantum cell: child 4³ = 8 + 56'))
        : (phys ? L('向外穿喉：整座 4³ 折成母级一格', 'outward through the throat: the whole 4³ is one mother cell') : L('Π₀←₁：64 格折成母级一格', 'Π₀←₁: 64 cells fold into one mother cell'));
    at(v3.add(F.centre, [-(F.c * LX), -(F.c * LX), F.c * LX]), cageTxt, `raw ${S.branch === 'ddd' ? 'c-cy' : S.branch === 'qm' ? 'c-mg' : 'c-ik'} backed small`, 8, [-1, -0.6]);
    return frAnchor(lam);
  }

  /* -- scene 5: the u64 slot tower (Mode B) or the GR/QM masks (Mode A) -- */
  /** Bit p (0 … 59) of a Mode B word → [tier t (1 … 10), column k (0 … 5)], columns q_z q_y q_x | d_z d_y d_x. */
  function slotBitPos(p) { const i = Math.floor((59 - p) / 6), inSlot = p - (54 - 6 * i); return [i + 1, 5 - inSlot]; }
  const uAnchor = (lam) => (S.mode === 'A' ? v3.add(modeAPos(7, 7, smooth(lam)), [0, 0, 0.1]) : [ucolX(1), frameY(lam), tierZ(10) - 0.13]);
  function drawMini(hl) {
    const g = roleMeshes();
    for (let s6 = 0; s6 < 64; s6++) { const c = v3.add(ML, v3.scale(latOf6(s6), UL2)), role = hl.get(s6); if (role) pushBox(g[role], c, 0.042); else pushBox(g.dm, c, 0.02); }
    polyGroups('u-mini', g, P.ink);
  }
  function drawU64(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), phys = S.lens === 'phys';
    if (S.mode === 'A') {
      const g = roleMeshes();
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { if (i === j) pushBox(g.cy, modeAPos(i, j, e), 0.04); else pushBox3(g.mg, modeAPos(i, j, e), 0.034, 0.02, 0.034); }
      const pl = mesh(); pushBox3(pl, [-0.685, 0.06, 0], 0.37, 0.012, 0.48); sc.poly('u-a-plate', pl, { color: P.dim, edges: false });
      polyGroups('u-a', g, P.ink);
      const hl = new Map(); for (let s6 = 0; s6 < 64; s6++) hl.set(s6, (s6 >> 3) === 0 ? 'cy' : 'mg');
      drawMini(hl);
      at(modeAPos(7, 7, e), phys ? L('GR：8 个经典度规位', 'GR: 8 classical metric bits') : 'GR_DIAG_MASK = 0x8040201008040201', 'raw c-cy backed small', 10, [-0.4, -1]);
      at(modeAPos(0, 7, 0), phys ? L('QM：56 个相干位', 'QM: 56 coherence bits') : 'QM_COH_MASK = 0x7FBFDFEFF7FBFDFE', 'raw c-mg backed small', 9, [-0.3, 1]);
      at(v3.add(ML, [0, 0, 0.38]), '8 + 56 = 64', 'raw c-ik backed small', 6, [0, -1]);
      return uAnchor(lam);
    }
    const u = Mx.uB, w = curWord(), fy = frameY(lam);
    const g = roleMeshes(), off = mesh(), plates = mesh();
    for (let k = 0; k < 4; k++) { const p = 63 - k, on = ((w >> BigInt(p)) & 1n) === 1n, c = [ucolX(k), 0, tierZ(0)]; if (on) pushBox(g.vi, c, UB.h); else pushBox3(off, c, 0.03, 0.006, 0.03); }
    pushBox3(plates, [(ucolX(0) + ucolX(3)) / 2, 0.07, tierZ(0)], 0.24, 0.012, 0.052);
    for (let i = 0; i < 10; i++) {
      const s = u.slots[i], z = tierZ(i + 1);
      for (let k = 0; k < 6; k++) { const on = bit(s, 5 - k) === 1, c = [ucolX(k), 0, z]; if (on) pushBox(k < 3 ? g.mg : g.cy, c, UB.h); else pushBox3(off, c, 0.03, 0.006, 0.03); }
      pushBox3(plates, [(ucolX(0) + ucolX(5)) / 2, 0.07, z], 0.34, 0.012, 0.052);
    }
    sc.poly('u-plates', plates, { color: P.dim, edges: false });
    if (off.faces.length) sc.poly('u-off', off, { color: P.dim, edges: false });
    polyGroups('u-bits', g, P.ink);
    // the Q10 (magenta) and D10 (cyan) frames slide in and engage at λ = 1
    const zt = tierZ(1) + 0.065, zb = tierZ(10) - 0.065, al = 0.4 + 0.6 * e;
    const rect = (x0, x1) => [[x0, fy, zb], [x1, fy, zb], [x1, fy, zt], [x0, fy, zt]];
    sc.line(rect(ucolX(0) - 0.065, ucolX(2) + 0.065), { color: P.magenta, width: 2.2, close: true, alpha: al });
    sc.line(rect(ucolX(3) - 0.065, ucolX(5) + 0.065), { color: P.cyan, width: 2.2, close: true, alpha: al });
    const engaged = e > 0.98;
    if (engaged) {
      u.hitBits.forEach((p, k) => { const [t, col] = slotBitPos(p); sc.ring([ucolX(col), -0.05, tierZ(t)], { color: P.magenta, r: 11, key: `hit${k}` }); });
      u.slots.forEach((s, i) => sc.bead([-0.3, 0, tierZ(i + 1)], { color: u.core[i] ? P.cyan : wCol(u.shells[i]), r: 4.5, key: `res${i}` }));
    }
    const hl = new Map(); u.slots.forEach((s) => hl.set(s, W_CLS[popc(s >> 3)]));
    drawMini(hl);
    const s9 = u.slots[9], c9 = v3.add(ML, v3.scale(latOf6(s9), UL2));
    sc.ring(front(c9, 0.042), { color: P.ink, r: 12, key: 's9cell' });
    if (engaged) sc.line([[-0.3, 0, tierZ(10)], c9], { color: P.ink, width: 1.1, dash: [4, 3], alpha: 0.8 });
    at([ucolX(3), 0, tierZ(0)], phys ? L(`帧头 ${u.header}：代际标签`, `header ${u.header}: generation tag`) : L(`帧头 [63:60] = ${u.header} = ${u.headerBits}₂`, `header [63:60] = ${u.header} = ${u.headerBits}₂`), 'raw c-vi backed small', 8, [1, -0.2]);
    at([ucolX(1), fy, zb], 'Q10 = 0x0E38E38E38E38E38', 'raw c-mg backed small', 9, [-0.4, 1]);
    at([ucolX(4), fy, zb], 'D10 = 0x01C71C71C71C71C7', 'raw c-cy backed small', 7, [0.5, 1]);
    at([-0.3, 0, tierZ(10)], `s₉ = ${s9} = 8 · ${s9 >> 3} + ${s9 & 7} · ${tup(f4Of(s9))}`, `raw c-${W_CLS[popc(s9 >> 3)]} backed small`, 10, [1, 0.3]);
    if (engaged) at([-0.3, 0, tierZ(1)], `w &amp; Q10 = ${u.qMaskHex}`, `raw ${u.allCore ? 'c-cy' : 'c-mg'} backed small`, 10, [1, -0.3]);
    at(v3.add(ML, [0, 0, 0.38]), phys ? L('2³ 实核在 4³ 中心', '2³ core at the centre of 4³') : '𝔽₄³ ≅ ℒ₄³', 'raw c-ik backed small', 6, [0, -1]);
    return uAnchor(lam);
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'bijection' ? bijAnchor(lam) : S.scene === 'shells' ? shAnchor(lam) : S.scene === 'cosets' ? csAnchor(lam) : S.scene === 'fractal' ? frAnchor(lam) : uAnchor(lam));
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
    bijection: (phys) => [['cy', phys ? L('2³ 经典度规实核', '2³ classical metric core') : L('8 个对角槽 Fix(φ<sup>×3</sup>) = 𝔽₂³', '8 diagonal slots Fix(φ<sup>×3</sup>) = 𝔽₂³')], ['mg', L('28 个上三角槽 i < j', '28 upper slots i < j')], ['vi', L('28 个下三角槽 i > j', '28 lower slots i > j')], ['ik', L('选中的槽与转置对', 'chosen slots and their pair')]],
    shells: (phys) => [0, 1, 2, 3].map((w) => [W_CLS[w], phys ? L(`S${sub(w)} ${SH_NAMES[w][0]} · ${[8, 24, 24, 8][w]}`, `S${sub(w)} ${SH_NAMES[w][1]} · ${[8, 24, 24, 8][w]}`) : `S${sub(w)} ${SH_TYPES[w]} · ${[8, 24, 24, 8][w]} · ${SHELL_N2[w]}`]),
    cosets: (phys) => [['cy', phys ? L('经典世界 C₀₀₀ · 恒等支', 'classical world C₀₀₀ · identity branch') : L('C₀₀₀ = 𝔽₂³ · 恒等支 1 − 7η/8', 'C₀₀₀ = 𝔽₂³ · identity 1 − 7η/8')], ['mg', L('3 个权 1 陪集', '3 cosets of weight 1')], ['vm', L('3 个权 2 陪集', '3 cosets of weight 2')], ['vi', L('1 个权 3 陪集', '1 coset of weight 3')]],
    fractal: (phys) => [['cy', phys ? L('经典结晶份额 μ<sub>det</sub>', 'classical crystal share μ<sub>det</sub>') : L('确定份额 μ<sub>det</sub> · 中心核', 'determined share μ<sub>det</sub> · core')], ['mg', phys ? L('亚视界量子余量 μ<sub>qm</sub>', 'sub-horizon quantum residue μ<sub>qm</sub>') : L('量子余量 μ<sub>qm</sub> · S₁', 'quantum residue μ<sub>qm</sub> · S₁')], ['vi', L('分界环 · S₃', 'boundary ring · S₃')], ['ik', L('纯经典脊柱 (1/8)<sup>L</sup>', 'pure classical spine (1/8)<sup>L</sup>')]],
    u64: () => (S.mode === 'A' ? [['cy', 'GR_DIAG_MASK · 8'], ['mg', 'QM_COH_MASK · 56']]
      : [['vi', L('帧头 [63:60]', 'header [63:60]')], ['mg', L('q 位 · Q10 框', 'q bits · Q10 frame')], ['cy', L('d 位 · D10 框', 'd bits · D10 frame')], ['dm', L('0 位', '0 bits')]])
  };
  const lamText = (lam) => (lam <= 0 ? '0' : lam >= 1 ? '1' : fmtProg(lam));
  function hudText(Mx) {
    const phys = S.lens === 'phys', lam = clamp(S.lam, 0, 1);
    let big, sub2;
    if (S.scene === 'bijection') {
      big = lam >= 1 ? 'ℬ₃ : 8 × 8 → ℒ₄³ · |Fix(φ<sup>×3</sup>)| = 8 · 56 = 2 × 28'
        : lam <= 0 ? L('λ = 0 · 8 × 8 世界算符板 · 64 个槽 b = 8i + j', 'λ = 0 · the 8 × 8 world-operator board · 64 slots b = 8i + j')
          : L(`λ = ${lamText(lam)} · 连续折叠（MODEL 过渡画面）`, `λ = ${lamText(lam)} · continuous folding (MODEL transition)`);
      sub2 = phys ? L('对角 8 格是不受转置影响的经典度规实核，其余 56 格两两转置成对，裹成外壳', 'the 8 diagonal cells are the classical metric core the transpose leaves alone; the other 56 pair up under the transpose and wrap it as shells')
        : L(`ℬ₃(r, c) = r + ω(r ⊕ c) · ℬ₃(c, r) = φ<sup>×3</sup>(ℬ₃(r, c)) · λ = 1 时恰为 ℒ₄³${S.transposed ? ' · 已施加转置' : ''}`, `ℬ₃(r, c) = r + ω(r ⊕ c) · ℬ₃(c, r) = φ<sup>×3</sup>(ℬ₃(r, c)) · exactly ℒ₄³ at λ = 1${S.transposed ? ' · transposed' : ''}`);
    } else if (S.scene === 'shells') {
      big = `8 + 24 + 24 + 8 = 64 · ‖x‖² = 3 + 8w<sub>Q</sub>`;
      sub2 = S.inv === 'cq' ? L('𝒞<sub>Q</sub>：全格互换 S₀ ↔ S₃、S₁ ↔ S₂ · (1, 1, 3) ↦ (3, 3, 1)，模方 11 → 19', '𝒞<sub>Q</sub>: swaps S₀ ↔ S₃ and S₁ ↔ S₂ on the whole grid · (1, 1, 3) ↦ (3, 3, 1), norm² 11 → 19')
        : L('ℐ₉：内外八角整格互换 · S₁、S₂ 落到模方 81/11、81/19 球面上的 24 + 24 个非整格点', 'ℐ₉: inner and outer corners swap on the grid · S₁ and S₂ land on 24 + 24 off-grid points on the spheres of norm² 81/11 and 81/19');
    } else if (S.scene === 'cosets') {
      const cs = Mx.cs;
      big = `𝔽₄³/𝔽₂³ ≅ 𝔽₂³ · 1 + 7 · 1 − 7η/8 = ${qstr(qparse(cs.score))}`;
      sub2 = cs.physical ? L(`η = ${qstr(qparse(cs.eta))}：恒等支 ${qstr(qparse(cs.score))}，7 条翻转支各 ${qstr(qparse(cs.flipEach))}，和为 1 · 权组 (1, 3, 3, 1) → (8, 24, 24, 8)`, `η = ${qstr(qparse(cs.eta))}: identity ${qstr(qparse(cs.score))}, 7 flips of ${qstr(qparse(cs.flipEach))} each, summing to 1 · weights (1, 3, 3, 1) → (8, 24, 24, 8)`)
        : L(`η = ${qstr(qparse(cs.eta))}：定理对 η ≤ 1 成立，这里只是算子得分，不是概率；物理范围 0 ≤ η ≤ 1`, `η = ${qstr(qparse(cs.eta))}: the theorem holds for η ≤ 1; here it is only an operator score, not a probability; the physical range is 0 ≤ η ≤ 1`);
    } else if (S.scene === 'fractal') {
      const fr = Mx.fr;
      big = `μ<sub>det</sub>(${fr.L}) = ${qstr(qparse(fr.muDet))}${fr.square ? ` = ${fr.square}` : ''} · μ<sub>qm</sub>(${fr.L}) = ${qstr(qparse(fr.muQm))}`;
      sub2 = S.branch === 'ddd' ? L('向内：推开一个 DDD 经典格，子 4³ 同样是 8 + 56（MODEL 读法：亚视界真空泡沫）', 'inward: opening a DDD classical cell shows a child 4³ that is again 8 + 56 (MODEL reading: sub-horizon vacuum foam)')
        : S.branch === 'qm' ? L('向内：推开一个量子外层格，中心 8 格成为因果龙骨（MODEL 读法）', 'inward: opening an outer quantum cell, its central 8 become a causal keel (MODEL reading)')
          : L('向外：Π₀←₁ 删去末字母，整座 4³ 折成母级的一格（只对 L ≥ 1 有定义）', 'outward: Π₀←₁ deletes the last letter and folds the whole 4³ into one mother cell (defined for L ≥ 1 only)');
    } else {
      const u = Mx.u;
      if (u.mode === 'A') {
        big = 'GR_DIAG_MASK | QM_COH_MASK = 2<sup>64</sup> − 1 · 8 + 56';
        sub2 = L('模式 A：64 位就是 8 × 8 槽 b = 8i + j，对角 8 位是 GR，其余 56 位是 QM，二者不交', 'Mode A: the 64 bits are the 8 × 8 slots b = 8i + j; the 8 diagonal bits are GR, the other 56 QM, and they are disjoint');
      } else {
        big = `w = ${u.word} · w &amp; Q10 = ${u.qMaskHex}`;
        sub2 = L(`单次按位与掩码测试 (s &amp; 0x38) == 0 · ${u.allCore ? '十个槽全在中心核 0..7' : `${u.core.filter((c) => !c).length} 个槽离开中心核`}`, `a single bitwise-mask test (s &amp; 0x38) == 0 · ${u.allCore ? 'all ten slots in the core 0..7' : `${u.core.filter((c) => !c).length} slot(s) off the core`}`);
      }
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene](phys).map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    bijection: ['不动槽 + 转置对', 'Fixed slots + transpose pairs'],
    shells: ['四壳计数', 'Shell counts'],
    cosets: ['算子得分 1 − 7η/8', 'Operator score 1 − 7η/8'],
    fractal: ['确定份额 μ<sub>det</sub>(L)', 'Determined share μ<sub>det</sub>(L)'],
    u64: ['掩码结果 w &amp; Q10', 'Mask result w &amp; Q10']
  };
  const NOTES_RO = {
    bijection: ['64 个槽逐个算出 ℬ₃ 的像，页面核对它们两两不同、全落在 ℒ₄³ 上，并对每个槽验证 ℬ₃(c, r) = φ<sup>×3</sup>(ℬ₃(r, c))；对角位掩码由 q = 0 的槽拼出，与 GR_DIAG_MASK 逐位比较。', 'The page computes the image of each of the 64 slots under ℬ₃, checks that they are distinct and lie on ℒ₄³, and verifies ℬ₃(c, r) = φ<sup>×3</sup>(ℬ₃(r, c)) slot by slot; the diagonal mask is assembled from the slots with q = 0 and compared bit by bit with GR_DIAG_MASK.'],
    shells: ['壳号与模方逐点数出；𝒞<sub>Q</sub> 在 64 个格点上逐个查表；ℐ₉ 的像用 BigInt 精确分数算出，再逐个判断是否整格。舞台上的爆炸比例是插值的显示比例（MODEL）。', 'Shell numbers and norms are counted point by point; 𝒞<sub>Q</sub> is looked up on each of the 64 lattice points; the images under ℐ₉ are exact BigInt fractions, each tested for being a lattice point. The explosion on the stage uses an interpolated display scale (MODEL).'],
    cosets: ['每个陪集的成员由 q = i ⊕ j 逐槽分出；得分 1 − 7η/8 与每条翻转支 η/8 用 BigInt 精确分数算出。C<sub>q</sub> 的摆放位置是画法（MODEL），不是定理的一部分。', 'The members of each coset are sorted slot by slot by q = i ⊕ j; the score 1 − 7η/8 and each flip η/8 are exact BigInt fractions. Where C<sub>q</sub> sits on the stage is a drawing choice (MODEL), not part of the theorem.'],
    fractal: ['路径数 64<sup>L</sup> − 56<sup>L</sup>、56<sup>L</sup>、8<sup>L</sup> 用 BigInt 算出，并逐层递推（锁定 = 锁定 × 64 + 未锁 × 8）另数一遍核对闭式。', 'The path counts 64<sup>L</sup> − 56<sup>L</sup>, 56<sup>L</sup> and 8<sup>L</sup> are BigInt, and a level-by-level recursion (locked = locked × 64 + open × 8) counts them again to check the closed form.'],
    u64: ['Q10 与 D10 由十个槽的 0x38、0x07 移位拼出后再与常数比较；每个槽用 (w >> (54 − 6i)) &amp; 0x3F 取出，单次按位与掩码测试 (s &amp; 0x38) == 0 判定是否在中心核。', 'Q10 and D10 are assembled from 0x38 and 0x07 shifted into the ten slots and compared with the constants; each slot is read as (w >> (54 − 6i)) &amp; 0x3F, and a single bitwise-mask test (s &amp; 0x38) == 0 tells whether it lies in the core.']
  };
  const FORMULA = {
    bijection: 'ℬ₃(r, c) = r + ω(r ⊕ c) · ℬ₃(c, r) = φ×³(ℬ₃(r, c)) · |Fix φ×³| = 8 · 56 = 2 × 28',
    shells: '‖x‖² = 3 + 8 w_Q · 4³ = 8 + 24 + 24 + 8 · 𝒞_Q: w_Q ↦ 3 − w_Q · ℐ₉(x) = 9x/‖x‖²',
    cosets: 'π_ω(d + ωq) = q · 𝔽₄³/𝔽₂³ ≅ 𝔽₂³ · (1, 3, 3, 1) → (8, 24, 24, 8) · 1 − 7η/8 (η ≤ 1)',
    fractal: 'μ_det(L) = 1 − (7/8)^L · μ_qm(L) = (7/8)^L · μ_det(3) = 169/512 = 13²/8³',
    u64: 's_i = (w >> (54 − 6i)) & 0x3F · (s & 0x38) == 0 ⟺ s ∈ 0..7 · Q10 | D10 = 0x0FFFFFFFFFFFFFFF'
  };
  const CTL_NOTES = {
    bijection: ['λ = 0 是 8 × 8 板，0 < λ < 1 是连续折叠（MODEL），λ = 1 是精确的 ℒ₄³。右上角选转置对，或按“转置 φ<sup>×3</sup>”。', 'λ = 0 is the 8 × 8 board, 0 < λ < 1 a continuous folding (MODEL), λ = 1 the exact ℒ₄³. Choose a transpose pair top right, or press transpose φ<sup>×3</sup>.'],
    shells: ['λ 让四壳按插值比例向外炸开（MODEL）。右上角只看一壳，或在 𝒞<sub>Q</sub> 与 ℐ₉ 之间切换。', 'λ bursts the shells apart on an interpolated scale (MODEL). Top right, show one shell, or switch between 𝒞<sub>Q</sub> and ℐ₉.'],
    cosets: ['λ 把 8 个陪集从套叠的 4³ 拉开。右上角选一个陪集，或换 η ∈ {−1, 0, 1/2, 1}。', 'λ pulls the 8 cosets out of the nested 4³. Top right, pick one coset, or choose η ∈ {−1, 0, 1/2, 1}.'],
    fractal: ['λ 是缩放进度，深度 L 由右上角选。可以推开经典格、推开量子格，或向外折回母级。', 'λ is the zoom; the depth L is chosen top right. Open a classical cell, open a quantum cell, or fold out to the mother level.'],
    u64: ['λ 把 Q10 与 D10 两个掩码框推上寄存器。右上角换字，或逐位翻转 s₉ 的 q 位（模式 A 时不可用）。', 'λ slides the Q10 and D10 mask frames onto the register. Top right, choose a word, or flip the q bits of s₉ one by one (not in Mode A).']
  };
  const PILLS = {
    bijection: () => '<strong>8 + 56</strong>',
    shells: () => '<strong>8 · 24 · 24 · 8</strong>',
    cosets: () => `1 − 7η/8 <strong>${qstr(qparse(cosetsAudit(S.walshEta).score))}</strong>`,
    fractal: () => `μ<sub>det</sub> <strong>${qstr(qparse(fractalAudit(S.depth).muDet))}</strong>`,
    u64: () => (S.mode === 'A' ? '<strong>8 + 56</strong>' : `&amp; Q10 <strong>${u64Audit(curWord()).qMaskHex}</strong>`)
  };
  /* the 64-badge grid: the 8 × 8 slots b = 8i + j, or in the u64 scene the 64 register bits (bit 63 top left) */
  const u64El = $('u64');
  const badges = Array.from({ length: 64 }, (_, k) => { const b = document.createElement('span'); b.className = 'b'; b.textContent = String(k); u64El.appendChild(b); return b; });
  function drawMatrix(Mx) {
    let label, list, cls, txt = (k) => String(k);
    const sel = new Set(pairSlots().map((s0) => s0.b));
    if (S.scene === 'u64') {
      const u = Mx.u;
      if (u.mode === 'A') {
        cls = (k) => { const p = 63 - k, i = p >> 3, j = p & 7; return i === j ? 'cy on' : 'mg'; };
        txt = (k) => { const p = 63 - k; return (p >> 3) === (p & 7) ? '1' : '0'; };
        label = L('模式 A：寄存器的 64 位（第 63 位在左上）就是槽 b = 8i + j；青色 1 是 GR_DIAG_MASK，品红 0 是 QM_COH_MASK', 'Mode A: the 64 register bits (bit 63 top left) are the slots b = 8i + j; cyan 1s are GR_DIAG_MASK, magenta 0s are QM_COH_MASK');
        list = `GR_DIAG_MASK = ${u.gr} · QM_COH_MASK = ${u.qm} · GR &amp; QM = 0 · GR | QM = 2<sup>64</sup> − 1`;
      } else {
        const w = curWord(), qm = w & Q10_COS_MASK;
        cls = (k) => {
          const p = 63 - k, on = ((w >> BigInt(p)) & 1n) === 1n, flag = ((qm >> BigInt(p)) & 1n) === 1n;
          const role = p >= 60 ? 'vi' : slotBitPos(p)[1] < 3 ? 'mg' : 'cy';
          return `${role}${on ? ' on' : ' off'}${flag ? ' flag' : ''}`;
        };
        txt = (k) => (((w >> BigInt(63 - k)) & 1n) === 1n ? '1' : '0');
        label = L('模式 B：寄存器的 64 位（第 63 位在左上）：紫色帧头、品红 q 位、青色 d 位；品红框是 w &amp; Q10 的命中位', 'Mode B: the 64 register bits (bit 63 top left): violet header, magenta q bits, cyan d bits; a magenta frame marks a bit of w &amp; Q10');
        list = `w = ${u.word} · s = [${u.slots.join(', ')}] · w &amp; Q10 = ${u.qMaskHex}${u.popcnt ? ` · popcnt ${u.popcnt} · ${L('第 ', 'bit ')}${u.hitBits.join(', ')}${L(' 位', '')}` : ''}`;
      }
    } else if (S.scene === 'bijection') {
      const swapRole = (i, j) => (i === j ? 'cy' : (S.transposed ? j < i : i < j) ? 'mg' : 'vi');
      cls = (k) => `${swapRole(k >> 3, k & 7)} on${sel.has(k) ? ' sel' : ''}`;
      label = L(`8 × 8 槽 b = 8i + j${S.transposed ? '（已转置）' : ''}：青色对角 8 槽，品红与紫色各 28 槽`, `the 8 × 8 slots b = 8i + j${S.transposed ? ' (transposed)' : ''}: 8 cyan diagonal slots, 28 magenta and 28 violet`);
      list = `GR_DIAG_MASK = ${Mx.bij.grMaskHex} · QM_COH_MASK = ${Mx.bij.qmMaskHex}`;
    } else if (S.scene === 'shells') {
      const f = S.shellFilter === 'all' ? null : Number(S.shellFilter);
      cls = (k) => { const s0 = SLOTS[k]; return f == null || s0.w === f ? `${W_CLS[s0.w]} on` : 'dm'; };
      label = L('8 × 8 槽按壳号 w<sub>Q</sub> = wt(i ⊕ j) 着色', 'the 8 × 8 slots coloured by the shell number w<sub>Q</sub> = wt(i ⊕ j)');
      list = f == null ? `S₀ : S₁ : S₂ : S₃ = ${Mx.sh.counts.join(' : ')}` : `S${sub(f)} = {${SLOTS.filter((s0) => s0.w === f).map((s0) => s0.b).slice(0, 8).join(', ')}${Mx.sh.counts[f] > 8 ? ', …' : ''}} · ${Mx.sh.counts[f]}`;
    } else if (S.scene === 'cosets') {
      const sl = S.coset === 'all' ? null : Number(S.coset);
      cls = (k) => { const s0 = SLOTS[k]; return sl == null || s0.qi === sl ? `${W_CLS[s0.w]} on` : 'dm'; };
      label = L('8 × 8 槽按陪集 q = i ⊕ j 着色（颜色是 q 的权）', 'the 8 × 8 slots coloured by the coset q = i ⊕ j (the colour is the weight of q)');
      list = sl == null ? L('8 个陪集各 8 槽，C₀₀₀ 是对角', '8 cosets of 8 slots each, C₀₀₀ is the diagonal') : `C${sub(qLabel(sl))} = {${Mx.cs.cosets[sl].slots.join(', ')}}`;
    } else {
      cls = (k) => `${W_CLS[SLOTS[k].w]} on`;
      label = L('一级 𝔽₄³ 的 64 个字母（每一级都是同样的 8 + 56）', 'the 64 letters of one level 𝔽₄³ (every level is the same 8 + 56)');
      list = `${L('首次入核停时', 'first entry into the core')} τ<sub>lock</sub> · 8 / 64 = 1/8 ${L('每级', 'per level')}`;
    }
    badges.forEach((b, k) => { const c = `b ${cls(k)}`, t = txt(k); if (b.className !== c) b.className = c; if (b.textContent !== t) b.textContent = t; });
    $('roULabel').innerHTML = label; $('roU').innerHTML = list;
  }
  function drawText(Mx) {
    const phys = S.lens === 'phys', bj = Mx.bij, sh = Mx.sh, cs = Mx.cs, fr = Mx.fr, u = Mx.u;
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'bijection') { key = `${bj.fixed} + 2 × ${bj.pairs} = ${bj.slots}`; ksub = ` · ${L('Fix(φ<sup>×3</sup>) = 𝔽₂³', 'Fix(φ<sup>×3</sup>) = 𝔽₂³')}`; }
    else if (S.scene === 'shells') { key = `${sh.counts.join(' + ')} = ${sh.total}`; ksub = ` · ‖x‖² = ${sh.norms.join(', ')}`; }
    else if (S.scene === 'cosets') { key = qstr(qparse(cs.score)); ksub = ` · η = ${qstr(qparse(cs.eta))}${cs.physical ? '' : L(' · 不是概率', ' · not a probability')}`; }
    else if (S.scene === 'fractal') { key = qstr(qparse(fr.muDet)); ksub = ` · L = ${fr.L}${fr.square ? ` · ${fr.square}` : ''}`; }
    else if (u.mode === 'A') { key = '8 + 56'; ksub = ` · ${L('GR 与 QM 不交', 'GR and QM disjoint')}`; }
    else { key = u.qMaskHex; ksub = ` · popcnt ${u.popcnt}${u.popcnt ? ` · ${L('第 ', 'bit ')}${u.hitBits.join(', ')}${L(' 位', '')}` : ''}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    drawMatrix(Mx);
    const [a, b] = PAIRS[S.pair].map(([i, j]) => slotAt(i, j));
    $('roBij').innerHTML = b
      ? `${slotText(a)} · ${slotText(b)} · ‖x‖² = ${a.norm2} = ${b.norm2} · φ<sup>×3</sup>: ${tup(a.z)} ↦ ${tup(b.z)}${phiSlot(a) === b ? ' ✓' : ''}`
      : `${slotText(a)} · ‖x‖² = ${a.norm2} · ${L('对角槽：φ<sup>×3</sup> 不动', 'diagonal slot: fixed by φ<sup>×3</sup>')}`;
    $('roShells').innerHTML = `S₀ : S₁ : S₂ : S₃ = ${sh.counts.join(' : ')} · ‖x‖² = ${sh.norms.join(', ')} · ${S.inv === 'cq'
      ? `𝒞<sub>Q</sub>: (1, 1, 3) ↦ ${vec(sh.cq.example.to)}, ${sh.cq.example.norm2.join(' → ')}`
      : `ℐ₉: S₀ ↔ S₃ ${L('整格', 'on the grid')}; S₁, S₂ → ${sh.i9.offGrid.join(' + ')} ${L('个非整格点，模方', 'off-grid points of norm²')} ${sh.i9.spheres.join(', ')}`}`;
    const sl = S.coset === 'all' ? null : cs.cosets[Number(S.coset)];
    $('roCosets').innerHTML = `η = ${qstr(qparse(cs.eta))}: 1 − 7η/8 = ${qstr(qparse(cs.score))}${cs.physical ? `, ${L('7 条翻转支各', '7 flips of')} η/8 = ${qstr(qparse(cs.flipEach))}${L('', ' each')}` : ` · ${L('η < 0：算子得分，不是概率', 'η < 0: operator score, not a probability')}`} · ${sl ? `C${sub(sl.label)}: ${L('权', 'weight')} ${sl.weight}, ${sl.size} ${L('槽', 'slots')}` : `${L('权组', 'weights')} (${cs.weights.join(', ')}) → (${cs.cells.join(', ')})`}`;
    $('roFractal').innerHTML = `L = ${fr.L}: μ<sub>det</sub> = ${qstr(qparse(fr.muDet))} (${fr.detPaths}/${fr.totalPaths}) · μ<sub>qm</sub> = ${qstr(qparse(fr.muQm))} (${fr.qmPaths}) · ${L('和', 'sum')} ${fr.sum} · (1/8)<sup>L</sup> = ${qstr(qparse(fr.pureSpine))}`;
    $('roWord').innerHTML = u.mode === 'A'
      ? `${L('模式 A', 'Mode A')}: GR = ${u.gr} (${u.grCount}) · QM = ${u.qm} (${u.qmCount}) · ${L('转置对', 'transpose pairs')} ${u.pairs}`
      : `w = ${u.word} · ${L('帧头', 'header')} ${u.header} · s = [${u.slots.join(', ')}] · w &amp; D10 = ${u.dMaskHex}`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = phys ? '<span class="zh">2³ 实核与量子泡沫读法</span><span class="en">CORE &amp; FOAM READING</span>' : '<span class="zh">𝔽₄³ 与 u64 透镜</span><span class="en">𝔽₄³ &amp; U64 LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').textContent = S.scene === 'u64' && S.mode === 'A' ? 'GR_DIAG_MASK = 0x8040201008040201 · QM_COH_MASK = ~GR_DIAG_MASK = 0x7FBFDFEFF7FBFDFE' : FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
    syncChoiceButtons();
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const bj = bijectionAudit(), sh = shellsAudit(), cs = cosetsAudit('1'), frs = [0, 1, 2, 3, 4, 5, 6].map(fractalAudit), f3 = frs[3];
    const uc = u64Audit('core'), ud = u64Audit('ddq'), ua = u64Audit('modeA'), wa = bj.witness.a, wb = bj.witness.b;
    const scores = ETA_KEYS.map((k) => qstr(qparse(cs.scores[k])));
    const zh = {
      bij: `64 个槽落在 ℒ₄³ 的 ${bj.distinct} 个不同格点，不动槽 ${bj.fixed} 个且都在对角，转置对 ${bj.pairs} 对，ℬ₃(c, r) = φ<sup>×3</sup>(ℬ₃(r, c)) 对全部槽${bj.equivariant ? '成立' : '不成立'}；(1, 5) ↦ ${vec(wa.x)}，(5, 1) ↦ ${vec(wb.x)}，模方 ${wa.norm2} 与 ${wb.norm2}；对角位掩码 ${bj.grMaskHex}${bj.grMatches ? ' = GR_DIAG_MASK' : ''}`,
      shells: `四壳计数 ${sh.counts.join(' + ')} = ${sh.total}，模方 ${sh.norms.join('、')}；𝒞<sub>Q</sub> ${sh.cq.involution && sh.cq.swapsShells ? '是对合并把 w<sub>Q</sub> 换成 3 − w<sub>Q</sub>' : '核对失败'}；ℐ₉ ${sh.i9.cornerSwap ? '把内外八角整格互换' : '角点核对失败'}，S₁、S₂ 各有 ${sh.i9.offGrid.join('、')} 个像不在整格上，模方 ${sh.i9.spheres.join('、')}；(1, 1, 3) ↦ (${sh.i9.probes['1,1,3'].join(', ')})，(1, 3, 3) ↦ (${sh.i9.probes['1,3,3'].join(', ')})`,
      cosets: `${cs.count} 个陪集各 8 槽，核 C₀₀₀ ${cs.kernel} 槽${cs.kernelIsDiagonal ? '恰是对角' : ''}，合计 ${cs.total}；权组 (${cs.weights.join(', ')}) 合计 (${cs.cells.join(', ')})；1 − 7η/8 在 η = −1、0、1/2、1 处为 ${scores.join('、')}`,
      fractal: `L = 0 … 6 的 μ<sub>det</sub> 为 ${frs.map((f) => qstr(qparse(f.muDet))).join('、')}；L = 3 时 ${f3.detPaths} + ${f3.qmPaths} = ${f3.totalPaths} 条路径，纯经典脊柱 ${f3.spinePaths} 条；逐层递推计数与闭式${frs.every((f) => f.recursionAgrees && f.closedForm) ? '全部一致' : '不一致'}`,
      u64: `Q10 = ${uc.q10}，D10 = ${uc.d10}${uc.masksBuilt ? '（由十个槽的移位拼出核对）' : ''}，二者${uc.disjoint60 ? '不交且覆盖低 60 位' : '核对失败'}；w<sub>core</sub> 的槽 [${uc.slots.join(', ')}]，w &amp; Q10 = ${uc.qMaskHex}；w<sub>ddq</sub> 的 s₉ = ${ud.slots[9]}，w &amp; Q10 = ${ud.qMaskHex}，popcnt ${ud.popcnt}；模式 A 的 GR 与 QM 各 ${ua.grCount}、${ua.qmCount} 位，${ua.disjoint && ua.cover ? '不交且覆盖 64 位' : '核对失败'}`
    };
    const en = {
      bij: `the 64 slots land on ${bj.distinct} distinct points of ℒ₄³, ${bj.fixed} slots are fixed and all diagonal, ${bj.pairs} transpose pairs, and ℬ₃(c, r) = φ<sup>×3</sup>(ℬ₃(r, c)) ${bj.equivariant ? 'holds for every slot' : 'fails'}; (1, 5) ↦ ${vec(wa.x)} and (5, 1) ↦ ${vec(wb.x)}, norm² ${wa.norm2} and ${wb.norm2}; the diagonal mask is ${bj.grMaskHex}${bj.grMatches ? ' = GR_DIAG_MASK' : ''}`,
      shells: `shell counts ${sh.counts.join(' + ')} = ${sh.total}, norm² ${sh.norms.join(', ')}; 𝒞<sub>Q</sub> ${sh.cq.involution && sh.cq.swapsShells ? 'is an involution turning w<sub>Q</sub> into 3 − w<sub>Q</sub>' : 'failed the check'}; ℐ₉ ${sh.i9.cornerSwap ? 'swaps the inner and outer corners on the grid' : 'failed the corner check'}, and S₁, S₂ each have ${sh.i9.offGrid.join(' and ')} images off the grid, of norm² ${sh.i9.spheres.join(' and ')}; (1, 1, 3) ↦ (${sh.i9.probes['1,1,3'].join(', ')}), (1, 3, 3) ↦ (${sh.i9.probes['1,3,3'].join(', ')})`,
      cosets: `${cs.count} cosets of 8 slots, the kernel C₀₀₀ has ${cs.kernel} slots${cs.kernelIsDiagonal ? ', exactly the diagonal' : ''}, ${cs.total} in all; the weight groups (${cs.weights.join(', ')}) total (${cs.cells.join(', ')}); 1 − 7η/8 is ${scores.join(', ')} at η = −1, 0, 1/2, 1`,
      fractal: `μ<sub>det</sub> for L = 0 … 6 is ${frs.map((f) => qstr(qparse(f.muDet))).join(', ')}; at L = 3, ${f3.detPaths} + ${f3.qmPaths} = ${f3.totalPaths} paths, ${f3.spinePaths} on the pure classical spine; the level-by-level count ${frs.every((f) => f.recursionAgrees && f.closedForm) ? 'agrees with the closed form throughout' : 'disagrees with the closed form'}`,
      u64: `Q10 = ${uc.q10} and D10 = ${uc.d10}${uc.masksBuilt ? ' (checked against the ten shifted slots)' : ''}, ${uc.disjoint60 ? 'disjoint and covering the low 60 bits' : 'failing the check'}; w<sub>core</sub> has slots [${uc.slots.join(', ')}] and w &amp; Q10 = ${uc.qMaskHex}; w<sub>ddq</sub> has s₉ = ${ud.slots[9]}, w &amp; Q10 = ${ud.qMaskHex}, popcnt ${ud.popcnt}; in Mode A, GR and QM have ${ua.grCount} and ${ua.qmCount} bits, ${ua.disjoint && ua.cover ? 'disjoint and covering all 64' : 'failing the check'}`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.innerHTML = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    bijection: () => ['64 个槽：8 个不动槽与 28 + 28 个转置槽', 'The 64 slots: 8 fixed and 28 + 28 transposed'],
    shells: () => ['四壳的胞数与模方', 'Cells and norm² of the four shells'],
    cosets: () => ['算子得分 1 − 7η/8（青）与每条翻转支 η/8（品红）；阴影是物理范围 0 ≤ η ≤ 1', 'Operator score 1 − 7η/8 (cyan) and each flip η/8 (magenta); the band is the physical range 0 ≤ η ≤ 1'],
    fractal: () => ['μ<sub>det</sub>(L)（青）、μ<sub>qm</sub>(L)（品红）与纯经典脊柱 (1/8)<sup>L</sup>（墨）', 'μ<sub>det</sub>(L) (cyan), μ<sub>qm</sub>(L) (magenta) and the pure classical spine (1/8)<sup>L</sup> (ink)'],
    u64: () => (S.mode === 'A' ? ['模式 A：GR 8 位与 QM 56 位', 'Mode A: 8 GR bits and 56 QM bits'] : ['十个槽的壳号 w<sub>Q</sub> = popcnt(s &amp; 0x38)', 'Shell number w<sub>Q</sub> = popcnt(s &amp; 0x38) of the ten slots'])
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sn = S.scene;
    $('plotTitle').innerHTML = L(...PLOTS[sn]());
    let meta = '';
    if (sn === 'bijection') {
      const g = kit.plot(cv, { x: [0, 3], y: [0, 34], pad });
      g.axes({ xTicks: [], yTicks: [0, 8, 28], xLabel: '' });
      g.rect(0.2, 0, 0.8, 8, P.cyan, { alpha: 0.85 }); g.rect(1.2, 0, 1.8, 28, P.magenta, { alpha: 0.85 }); g.rect(2.2, 0, 2.8, 28, P.violet, { alpha: 0.85 });
      g.text(0.5, 11, 'Fix', P.cyan, { size: 10.5 }); g.text(1.5, 31, 'i < j', P.magenta, { size: 10.5 }); g.text(2.5, 31, 'i > j', P.violet, { size: 10.5 });
      meta = `${Mx.bij.fixed} + ${Mx.bij.pairs} + ${Mx.bij.pairs} = 64`;
    } else if (sn === 'shells') {
      const g = kit.plot(cv, { x: [0, 4], y: [0, 31], pad }), f = S.shellFilter === 'all' ? null : Number(S.shellFilter);
      g.axes({ xTicks: [0, 1, 2, 3].map((w) => [w + 0.5, `S${sub(w)}`]), yTicks: [0, 8, 24], xLabel: '' });
      Mx.sh.counts.forEach((c, w) => { g.rect(w + 0.2, 0, w + 0.8, c, wCol(w), { alpha: f == null || f === w ? 0.85 : 0.25 }); g.text(w + 0.5, c + 3, `‖x‖² ${SHELL_N2[w]}`, wCol(w), { size: 10 }); });
      meta = `${Mx.sh.counts.join(' + ')} = 64`;
    } else if (sn === 'cosets') {
      const g = kit.plot(cv, { x: [-1.1, 1.1], y: [-0.25, 2.05], pad }), cs = Mx.cs, eta = qnum(qparse(cs.eta));
      g.axes({ xTicks: [[-1, '−1'], [0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[0, '0'], [0.5625, '9/16'], [1, '1'], [1.875, '15/8']], xLabel: 'η' });
      g.rect(0, -0.25, 1, 2.05, P.dim, { alpha: 0.18 });
      g.hline(1, P.ink, { dash: [4, 3], alpha: 0.6 });
      g.line([[-1, 15 / 8], [1, 1 / 8]], P.cyan, { width: 2.4 });
      g.line([[-1, -1 / 8], [0, 0]], P.magenta, { width: 1.6, dash: [4, 3] }); g.line([[0, 0], [1, 1 / 8]], P.magenta, { width: 2.2 });
      ETA_KEYS.forEach((k) => { const x = qnum(qparse(k)); g.dot(x, 1 - 7 * x / 8, P.cyan, Math.abs(x - eta) < 1e-9 ? 5 : 3); });
      g.text(-1.02, 1.98, '1 − 7η/8', P.cyan, { align: 'left', size: 10.5 }); g.text(0.04, 1.62, '0 ≤ η ≤ 1', P.ink, { align: 'left', size: 10 });
      meta = `η = ${qstr(qparse(cs.eta))} · 1 − 7η/8 = ${qstr(qparse(cs.score))}`;
    } else if (sn === 'fractal') {
      const g = kit.plot(cv, { x: [-0.2, 6.2], y: [-0.05, 1.1], pad }), all = [0, 1, 2, 3, 4, 5, 6].map(fractalAudit), cur = Mx.fr;
      g.axes({ xTicks: [0, 1, 2, 3, 4, 5, 6], yTicks: [[0, '0'], [0.5, '1/2'], [1, '1']], xLabel: 'L' });
      g.line(all.map((a) => [a.L, a.muDetF]), P.cyan, { width: 2.4 });
      g.line(all.map((a) => [a.L, a.muQmF]), P.magenta, { width: 2.4 });
      g.line(all.map((a) => [a.L, a.spineF]), P.ink, { width: 1.3, dash: [3, 3], alpha: 0.8 });
      all.forEach((a) => { g.dot(a.L, a.muDetF, P.cyan, a.L === cur.L ? 4.5 : 2.5); g.dot(a.L, a.muQmF, P.magenta, a.L === cur.L ? 4.5 : 2.5); });
      g.vline(cur.L, P.ink, { alpha: 0.7 });
      g.text(cur.L + 0.12, cur.muDetF + 0.1, qstr(qparse(cur.muDet)), P.cyan, { align: 'left', size: 10.5 });
      meta = `L = ${cur.L} · μ_det = ${qstr(qparse(cur.muDet))} · μ_qm = ${qstr(qparse(cur.muQm))}`;
    } else if (Mx.u.mode === 'A') {
      const g = kit.plot(cv, { x: [0, 2], y: [0, 64], pad });
      g.axes({ xTicks: [], yTicks: [0, 8, 56], xLabel: '' });
      g.rect(0.2, 0, 0.8, 8, P.cyan, { alpha: 0.85 }); g.rect(1.2, 0, 1.8, 56, P.magenta, { alpha: 0.85 });
      g.text(0.5, 12, 'GR 8', P.cyan, { size: 10.5 }); g.text(1.5, 60, 'QM 56', P.magenta, { size: 10.5 });
      meta = '8 + 56 = 64';
    } else {
      const g = kit.plot(cv, { x: [-0.6, 9.6], y: [0, 3.5], pad }), u = Mx.u;
      g.axes({ xTicks: u.slots.map((_, i) => [i, `s${sub(i)}`]), yTicks: [0, 1, 2, 3], xLabel: '' });
      u.shells.forEach((h, i) => g.rect(i - 0.32, 0, i + 0.32, Math.max(h, 0.08), wCol(h), { alpha: 0.85 }));
      meta = `w &amp; Q10 = ${u.qMaskHex} · popcnt ${u.popcnt}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fix(v, 3) : two;
  };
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
    press('#shellChips [data-shell]', 'shell', S.shellFilter);
    press('#invChips [data-inv]', 'inv', S.inv);
    press('#cosetChips [data-coset]', 'coset', S.coset);
    press('#walshChips [data-walsheta]', 'walsheta', S.walshEta);
    press('#branchChips [data-branch]', 'branch', S.branch);
    press('#depthChips [data-depth]', 'depth', String(S.depth));
    press('#wordChips [data-word]', 'word', wordKey());
    const tb = $('transposeBtn'); if (tb.getAttribute('aria-pressed') !== String(S.transposed)) tb.setAttribute('aria-pressed', String(S.transposed));
    document.querySelectorAll('#qbitGrp [data-qbit]').forEach((b) => {
      const on = String(bit(S.s9q, Number(b.dataset.qbit)) === 1 && S.mode === 'B'), dis = S.mode === 'A';
      if (b.getAttribute('aria-pressed') !== on) b.setAttribute('aria-pressed', on);
      if (b.disabled !== dis) b.disabled = dis;
    });
  }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'bijection'; showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'alg'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  let flipTw = null;
  /** The transpose φ×³: animated from the button, immediate from a card, the probe or a still frame. */
  function setTransposed(v, animate) {
    S.transposed = !!v;
    const target = S.transposed ? 1 : 0, from = S.flipT;
    if (flipTw) { flipTw.cancel(); flipTw = null; }
    if (!animate || TRV.still || from === target) { S.flipT = target; return; }
    let done = false;
    const tw = kit.tween(600, (e) => { S.flipT = from + (target - from) * e; paint(); }, () => { done = true; S.flipT = target; paint(); });
    flipTw = done ? null : tw;
  }
  const setPair = (v) => { S.pair = PAIR_KEYS.includes(v) ? v : '1-5'; };
  const setShell = (v) => { S.shellFilter = SHELL_KEYS.includes(String(v)) ? String(v) : 'all'; };
  const setInv = (v) => { S.inv = INV_KEYS.includes(v) ? v : 'cq'; };
  const setCoset = (v) => { S.coset = COSET_KEYS.includes(String(v)) ? String(v) : 'all'; };
  const setEta = (v) => { const k = qasc(qparse(v)); S.walshEta = ETA_KEYS.includes(k) ? k : '1'; };
  const setBranch = (v) => { S.branch = BRANCH_KEYS.includes(v) ? v : 'ddd'; };
  const setDepth = (v) => { S.depth = clamp(Math.round(Number(v)) || 0, 0, 4); };
  function setWord(v) { if (v === 'modeA') S.mode = 'A'; else { S.mode = 'B'; S.s9q = v === 'core' ? 0 : 1; } }
  const setQ9 = (v) => { S.mode = 'B'; S.s9q = clamp(Math.round(Number(v)) || 0, 0, 7); };
  const pick = (fn) => (v) => { stopBootPlay(); cards.mark(null); fn(v); paint(); };
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  kit.chips($('pairChips'), 'pair', pick(setPair));
  kit.chips($('shellChips'), 'shell', pick(setShell));
  kit.chips($('invChips'), 'inv', pick(setInv));
  kit.chips($('cosetChips'), 'coset', pick(setCoset));
  kit.chips($('walshChips'), 'walsheta', pick(setEta));
  kit.chips($('branchChips'), 'branch', pick(setBranch));
  kit.chips($('depthChips'), 'depth', pick(setDepth));
  kit.chips($('wordChips'), 'word', pick(setWord));
  $('transposeBtn').addEventListener('click', (ev) => { ev.stopPropagation(); stopBootPlay(); cards.mark(null); setTransposed(!S.transposed, true); paint(); release(ev); });
  $('qbitGrp').addEventListener('click', (ev) => { const b = ev.target.closest('[data-qbit]'); if (!b || b.disabled) return; ev.stopPropagation(); stopBootPlay(); cards.mark(null); setQ9(S.s9q ^ (1 << Number(b.dataset.qbit))); paint(); release(ev); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'alg' ? 'phys' : 'alg'); });
  kit.keys({ l: () => setLens(S.lens === 'alg' ? 'phys' : 'alg') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'f2cubed-in-f4cubed-involution-bijection': { scene: 'bijection', pair: '1-5', transposed: false, play: true, still: 'end' },
    'concentric-four-shell-8-24-24-8-explosion': { scene: 'shells', shellFilter: 'all', inv: 'cq', play: true, still: 'end' },
    'f4-quotient-1-plus-7-parallel-coset-worlds': { scene: 'cosets', coset: 'all', walshEta: '1', play: true, still: 'end' },
    'bidirectional-fractal-zoom-169-over-512': { scene: 'fractal', branch: 'ddd', depth: 3, play: true, still: 'end' },
    'u64-ten-generation-q3d3-slot-inspector': { scene: 'u64', word: 'ddq', play: true, still: 'end' }
  };
  const NOTES = {
    'f2cubed-in-f4cubed-involution-bijection': ['§38.24 的模型表示（MODEL）。λ = 0 是 8 × 8 世界算符板，64 个槽 b = 8i + j；0 < λ < 1 是连续折叠的过渡画面（MODEL）；λ = 1 时每个槽恰落在 ℒ₄³ = {−3, −1, +1, +3}³ 的一个格点上：ℬ₃(r, c) = r + ω(r ⊕ c)，再经 γ(0) = −1、γ(1) = +1、γ(ω) = −3、γ(ω²) = +3。8 个青色对角槽是 Fix(φ<sup>×3</sup>) = 𝔽₂³，挤成中心的 2 × 2 × 2 核（青色虚线框）；56 个副对角槽中品红是 i < j、紫色是 i > j，组成 28 对转置对。墨色圆环标出右上角选中的槽：(1, 5) ↦ (1, 0, ω) = (+1, −1, −3)，(5, 1) ↦ (1, 0, ω²) = (+1, −1, +3)，模方都是 11。按“转置 φ<sup>×3</sup>”，品红与紫色互换位置，对角不动。', 'A MODEL representation of §38.24. At λ = 0 the stage is the 8 × 8 world-operator board with 64 slots b = 8i + j; for 0 < λ < 1 it is a continuous folding, a transition picture (MODEL); at λ = 1 every slot sits exactly on a point of ℒ₄³ = {−3, −1, +1, +3}³: ℬ₃(r, c) = r + ω(r ⊕ c), then γ(0) = −1, γ(1) = +1, γ(ω) = −3, γ(ω²) = +3. The 8 cyan diagonal slots are Fix(φ<sup>×3</sup>) = 𝔽₂³ and close into the central 2 × 2 × 2 core (dashed cyan box); of the 56 off-diagonal slots, magenta has i < j and violet i > j, forming 28 transpose pairs. Ink rings mark the slots chosen top right: (1, 5) ↦ (1, 0, ω) = (+1, −1, −3) and (5, 1) ↦ (1, 0, ω²) = (+1, −1, +3), both of norm² 11. Press transpose φ<sup>×3</sup> and magenta and violet trade places while the diagonal stays.'],
    'concentric-four-shell-8-24-24-8-explosion': ['§38.24 的模型表示（MODEL）。λ 把 64 个格点按未定轴数 w<sub>Q</sub> 向外炸开：青色 S₀ 8 胞（模方 3）、品红 S₁ 24 胞（11）、品红与紫色之间的混色 S₂ 24 胞（19）、紫色 S₃ 8 胞（27），虚线圆是各壳的球面轮廓。墨色箭头是 𝒞<sub>Q</sub>：(1, 1, 3) ↦ (3, 3, 1)，模方 11 → 19，它在全部 64 个格点上交换 S₀ ↔ S₃、S₁ ↔ S₂。右上角切到 ℐ₉(x) = 9x/‖x‖²：8 支紫色箭头连起内外八角，S₁、S₂ 却落成 24 + 24 颗小珠，在模方 81/11 与 81/19 的球面上，都不是整格点。爆炸的径向比例是插值的显示比例（MODEL），λ = 0 时位置精确。', 'A MODEL representation of §38.24. λ bursts the 64 lattice points apart by the number w<sub>Q</sub> of undetermined axes: cyan S₀ with 8 cells (norm² 3), magenta S₁ with 24 (11), the mix of magenta and violet S₂ with 24 (19) and violet S₃ with 8 (27); the dashed circles outline the spheres of the shells. The ink arrow is 𝒞<sub>Q</sub>: (1, 1, 3) ↦ (3, 3, 1), norm² 11 → 19, and on all 64 lattice points it swaps S₀ ↔ S₃ and S₁ ↔ S₂. Switch to ℐ₉(x) = 9x/‖x‖² top right: 8 violet arrows join the inner and outer corners, but S₁ and S₂ land as 24 + 24 small beads on the spheres of norm² 81/11 and 81/19, none of them a lattice point. The radial scale of the explosion is an interpolated display scale (MODEL); at λ = 0 the positions are exact.'],
    'f4-quotient-1-plus-7-parallel-coset-worlds': ['§38.24 的模型表示（MODEL）。π<sub>ω</sub>(d + ωq) = q 把 64 态分成 8 个陪集：λ 把它们从套叠的 4³ 拉开，中心青色 2 × 2 × 2 是零陪集 C₀₀₀ = 𝔽₂³，其余 7 个 C<sub>q</sub> = 𝔽₂³ + ωq 摆在 2q − 1 指向的卦限（所以 (−, −, −) 卦限空着），颜色按 q 的权：品红 3 个、混色 3 个、紫色 1 个，合计 8 + 24 + 24 + 8。右边的柱子是 walsh_eight_optimal_success 的算子得分：青段 1 − 7η/8，上面 7 段各 η/8，墨环在 1。η = 1 时青段只剩 1/8。定理对一切 η ≤ 1 成立；η = −1 时青段 15/8 越过墨环，品红虚线框向下抵消，这只是算子得分，不是概率，物理范围是 0 ≤ η ≤ 1（§39.13.2）。指数 1/2 与临界线实部 1/2 的对照只是模型类比。', 'A MODEL representation of §38.24. π<sub>ω</sub>(d + ωq) = q splits the 64 states into 8 cosets: λ pulls them out of the nested 4³; the central cyan 2 × 2 × 2 is the zero coset C₀₀₀ = 𝔽₂³, and the other 7 cosets C<sub>q</sub> = 𝔽₂³ + ωq sit in the octants that 2q − 1 points to (so the octant (−, −, −) is empty), coloured by the weight of q: 3 magenta, 3 in the mix, 1 violet, totalling 8 + 24 + 24 + 8. The column on the right is the operator score of walsh_eight_optimal_success: the cyan part is 1 − 7η/8, the 7 parts above it η/8 each, and the ink ring sits at 1. At η = 1 the cyan part is only 1/8. The theorem holds for every η ≤ 1; at η = −1 the cyan part 15/8 rises past the ink ring and dashed magenta boxes cancel it downwards, which is an operator score, not a probability; the physical range is 0 ≤ η ≤ 1 (§39.13.2). Comparing the exponent 1/2 with the real part 1/2 of the critical line is only a MODEL analogy.'],
    'bidirectional-fractal-zoom-169-over-512': ['§38.24 的模型表示（MODEL）。λ 推开前方一个青色 DDD 经典格：母级其余 63 格飞散，青色笼框里长出一整座子 4³，8 个锚加 56 个泡沫格。右边账本柱：青色是确定份额 μ<sub>det</sub>(L) = 1 − (7/8)<sup>L</sup>，品红是量子余量 μ<sub>qm</sub>(L) = (7/8)<sup>L</sup>，紫环是二者的分界，墨色虚环是纯经典脊柱 (1/8)<sup>L</sup>。L = 3 时为 169/512 = 13²/8³ 与 343/512，路径数 86528 + 175616 = 262144。右上角换成推开量子格（品红笼框），或 ↑ Π₀←₁ 把整座 4³ 折回母级的一格；深度 L 取 0 到 4。', 'A MODEL representation of §38.24. λ opens one cyan DDD classical cell in front: the other 63 cells of the level fly apart, and a whole child 4³ grows in the cyan cage, 8 anchors and 56 foam cells. The ledger column on the right: cyan is the determined share μ<sub>det</sub>(L) = 1 − (7/8)<sup>L</sup>, magenta the quantum residue μ<sub>qm</sub>(L) = (7/8)<sup>L</sup>, the violet ring their boundary, and the dashed ink ring the pure classical spine (1/8)<sup>L</sup>. At L = 3 they are 169/512 = 13²/8³ and 343/512, with 86528 + 175616 = 262144 paths. Top right, open a quantum cell instead (magenta cage), or fold the whole 4³ back into one cell of the mother level with ↑ Π₀←₁; the depth L runs from 0 to 4.'],
    'u64-ten-generation-q3d3-slot-inspector': ['§38.24 的模型表示（MODEL）。一个 u64 寄存器：顶层紫色是 [63:60] 的 4 位帧头 9 = 1001₂，下面十层是 6 位槽 s₀ … s₉，每层左三位品红是 q<sub>z</sub> q<sub>y</sub> q<sub>x</sub>，右三位青色是 d<sub>z</sub> d<sub>y</sub> d<sub>x</sub>，凸起的方块是 1，暗片是 0。λ 把品红 Q10 = 0x0E38E38E38E38E38 框与青色 D10 = 0x01C71C71C71C71C7 框推上来，终态 λ = 1 时两框合上：w<sub>ddq</sub> = 0x900410410410410D 只在 s₉ = 13 = 8 · 1 + 5 的 q<sub>x</sub> 位留下一个品红环，w &amp; Q10 = 0x8，popcnt = 1，s₉ 是单轴未定的 S₁ 态；每槽右边同时亮出一颗珠子，是单次按位与掩码测试 (s &amp; 0x38) == 0 的结果。右侧小 4³ 标出各槽落在哪个格点。右上角换 w<sub>core</sub>（结果 0）、模式 A，或逐位翻转 s₉ 的 q 位。', 'A MODEL representation of §38.24. One u64 register: the violet top tier is the 4-bit header [63:60] = 9 = 1001₂, and the ten tiers below are the 6-bit slots s₀ … s₉, each with q<sub>z</sub> q<sub>y</sub> q<sub>x</sub> in magenta on the left and d<sub>z</sub> d<sub>y</sub> d<sub>x</sub> in cyan on the right; a raised cube is a 1 and a dark tile a 0. λ slides the magenta frame Q10 = 0x0E38E38E38E38E38 and the cyan frame D10 = 0x01C71C71C71C71C7 onto the register, and at λ = 1 the frames engage: w<sub>ddq</sub> = 0x900410410410410D leaves a single magenta ring, on the q<sub>x</sub> bit of s₉ = 13 = 8 · 1 + 5, so w &amp; Q10 = 0x8, popcnt = 1, and s₉ is an S₁ state with one undetermined axis; at the same moment a bead appears to the right of each slot with the result of a single bitwise-mask test (s &amp; 0x38) == 0. The small 4³ on the right marks the lattice point of each slot. Top right, choose w<sub>core</sub> (result 0) or Mode A, or flip the q bits of s₉ one at a time.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'f2cubed-in-f4cubed-involution-bijection': ['MODEL：λ = 1 时 8 × 8 板折成 4 × 4 × 4 晶格，8 个青色对角槽是 Fix(φ×³)，(1, 5) 与 (5, 1) 互为镜像。', 'MODEL: at λ = 1 the 8 × 8 board folds into the 4 × 4 × 4 lattice; the 8 cyan diagonal slots are Fix(φ×³), and (1, 5) mirrors (5, 1).'],
    'concentric-four-shell-8-24-24-8-explosion': ['MODEL：终态 λ = 1 时四壳 8 + 24 + 24 + 8 按模方 3、11、19、27 炸开，墨色箭头是 𝒞Q：(1, 1, 3) ↦ (3, 3, 1)。', 'MODEL: at λ = 1 the shells 8 + 24 + 24 + 8 have burst apart at norm² 3, 11, 19, 27; the ink arrow is 𝒞Q: (1, 1, 3) ↦ (3, 3, 1).'],
    'f4-quotient-1-plus-7-parallel-coset-worlds': ['MODEL：终态 λ = 1 时中心青色 C₀₀₀ 与 7 个陪集分开，η = 1 时柱上青段只剩 1 − 7/8 = 1/8。', 'MODEL: at λ = 1 the cyan C₀₀₀ and 7 cosets stand apart; at η = 1 the cyan part of the column is 1 − 7/8 = 1/8.'],
    'bidirectional-fractal-zoom-169-over-512': ['MODEL：终态 λ = 1 时一个青色经典格已推开，子 4³ 是 8 + 56；账本柱在 L = 3 给出 169/512 与 343/512。', 'MODEL: at λ = 1 one cyan classical cell is open on a child 4³ of 8 + 56; the ledger column gives 169/512 and 343/512 at L = 3.'],
    'u64-ten-generation-q3d3-slot-inspector': ['MODEL：终态 λ = 1 时两框合上，0x900410410410410D 与 Q10 按位与，只在 s₉ 的 q 位留下一个品红环，结果 0x8。', 'MODEL: at λ = 1 the frames engage, and ANDing 0x900410410410410D with Q10 leaves one magenta ring, on a q bit of s₉; the result is 0x8.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.pair != null) setPair(p.pair);
    if (p.transposed != null) setTransposed(p.transposed, false);
    if (p.shellFilter != null) setShell(p.shellFilter);
    if (p.inv != null) setInv(p.inv);
    if (p.coset != null) setCoset(p.coset);
    if (p.walshEta != null) setEta(p.walshEta);
    if (p.branch != null) setBranch(p.branch);
    if (p.depth != null) setDepth(p.depth);
    if (p.word != null) setWord(p.word);
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.24 的模型表示，MODEL）：换场景、选转置对或按转置、只看一壳、在 𝒞<sub>Q</sub> 与 ℐ₉ 间切换、选陪集与 η、换分形分支与深度、换寄存器字或翻转 s₉ 的 q 位，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (a MODEL representation of §38.24): switch the scene, choose a transpose pair or press transpose, show one shell, switch between 𝒞<sub>Q</sub> and ℐ₉, pick a coset and η, change the fractal branch and depth, choose a register word or flip the q bits of s₉, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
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
    pair: S.pair, transposed: S.transposed, flipT: S.flipT, shellFilter: S.shellFilter, inv: S.inv, coset: S.coset, walshEta: S.walshEta,
    branch: S.branch, depth: S.depth, word: wordKey(), mode: S.mode, s9q: S.s9q, wordHex: hex16(curWord())
  });
  const readState = () => clone(Object.assign(stateNow(), {
    bijection: bijectionAudit(), shells: shellsAudit(), cosets: cosetsAudit(S.walshEta), fractal: fractalAudit(S.depth), u64: uNow(),
    camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME,
    model: 'MODEL representation of §38.24'
  }));
  window.__CUBE_2IN4_LAB__ = Object.freeze({
    get state() { return readState(); },
    getState() { return readState(); },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      o = o || {};
      leave();
      if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
      if (o.lens != null) setLens(o.lens, true);
      if (o.pair != null) setPair(o.pair);
      if (o.transposed != null) setTransposed(o.transposed, false);
      if (o.shellFilter != null) setShell(o.shellFilter);
      if (o.inv != null) setInv(o.inv);
      if (o.coset != null) setCoset(o.coset);
      if (o.walshEta != null) setEta(o.walshEta);
      if (o.branch != null) setBranch(o.branch);
      if (o.depth != null) setDepth(o.depth);
      if (o.word != null) setWord(o.word);
      if (o.s9q != null) setQ9(o.s9q);
      if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      paint.now();
      return readState();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** ℬ₃ on all 64 slots: distinct lattice points, 8 fixed slots, 28 transpose pairs, (1, 5) ↔ (5, 1). */
    bijectionAudit: () => clone(bijectionAudit()),
    /** The shells 8 + 24 + 24 + 8, norms 3, 11, 19, 27, 𝒞_Q and ℐ₉ (exact). */
    shellsAudit: () => clone(shellsAudit()),
    /** The 1 + 7 cosets, the weight groups and the exact score 1 − 7η/8 (η ≤ 1). */
    cosetsAudit: (eta = S.walshEta) => clone(cosetsAudit(eta)),
    /** μ_det(L), μ_qm(L), the spine and the path counts for L = 0 … 6 (BigInt). */
    fractalAudit: (Lv = S.depth) => clone(fractalAudit(Lv)),
    /** A Mode B word ('core', 'ddq', a 0x… hex string or a BigInt), or 'modeA'. */
    u64Audit: (x) => clone(u64Audit(x == null ? (S.mode === 'A' ? 'modeA' : curWord()) : x))
  });
  window.TRV_THUMB = () => { cards.pick('concentric-four-shell-8-24-24-8-explosion'); clock.pause(); clock.set(1); sc.view([VIEWS.shells[0], VIEWS.shells[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial('f2cubed-in-f4cubed-involution-bijection'));
  booting = false;
  paint();
})();
