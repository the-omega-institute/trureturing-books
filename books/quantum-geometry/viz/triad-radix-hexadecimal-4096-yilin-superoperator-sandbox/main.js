/* OMEGA//TRIAD-4096 · The three-tier squaring radix loop and the 4096 Yilin superoperator (§38.33, MODEL)
   One rail λ ∈ [0, 1] and one choice per scene drive five scenes drawn as lit solids (kit.solid), all of them a MODEL
   representation of §38.33, not a standalone theorem:
     tower   bₖ₊₁ = bₖ²: the 2³ = 8, 4³ = 64 and 16³ = 4096 lattices grow in turn on a staircase (slots a₀, a₁η, a₂η²
             of ℚ[η]/(η³)); the lid η³ ≡ 0 holds back the dashed 256³; or (octal) the 8³ = 512 corner of 16³.
     coch    the octahedral complex on S²: 3 axes, 6 poles, 12 quarter arcs, 8 octant faces; a 0-cochain f lights the
             arcs of d₀f and leaves every face flux at zero, or a free 1-cochain e shows its face fluxes d₁e.
     galois  𝔽₁₆ = 𝔽₂[ζ]/(ζ⁴ + ζ + 1) per axis: λ cuts 4096 → 64 (z⁴ + z = 0, masks {0, 1, 6, 7}) → 8 (z² + z = 0);
             the cells sit at their masks m or at the nibbles 𝓑₄(m), where 𝔽₄ lands on {0, 5, 10, 15}.
     yilin   the 64 × 64 Choi field ordered 8 | 56 on both axes: 64 + 448 + 448 + 3136 columns, revealed by λ; the
             single-axis nibble board 4 + 4 + 4 + 4 = 16 and the six lines {6, 7, 8, 9} of the selected pair.
     staudt  the 12-wire ribbon τ from T_pair = 64w_out + w_in to T_axis = Σ16ᵏ(4q_out + q_in); λ moves the bits
             down the wires; (42, 42) locks on 0xAAA = 2730 = 2 · 3 · 5 · 7 · 13 = den(B₁₂).
   Counts, masks, ranks over 𝔽₂, 𝔽₁₆ arithmetic and the encodings are JavaScript integers; jets in ℚ[η]/(η³) and the
   Bernoulli numbers are exact BigInt fractions (NUM); continuous λ transitions are a drawing choice (MODEL).
   Colours come from TRV.palette at every frame: violet, cyan, magenta, dim, faint and ink on the stage; amber only for
   the current choice (the selected cell, the rail and the handle).
   Read-only probe: window.__VIZ_API__ (alias window.__TRIAD_4096_LAB__). */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI;
  const O3 = [0, 0, 0];
  const SCENES = ['tower', 'coch', 'galois', 'yilin', 'staudt'];
  const VIEWS = { tower: [-0.5, 0.34], coch: [-0.62, 0.36], galois: [-0.28, 1.05], yilin: [-0.5, 0.66], staudt: [-0.16, 0.75] };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sub = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUBS[+c] : c)).join('');
  const sup = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUPS[+c] : c)).join('');
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const setStr = (a) => `{${a.join(', ')}}`;
  const ok = (b) => (b ? '✓' : '✗');
  const W64 = Array.from({ length: 64 }, (_, w) => w);
  const R16 = Array.from({ length: 16 }, (_, m) => m);

  /* ---------- exact integer bit arithmetic ---------- */
  const popc = (n) => { let c = 0; for (let m = n; m; m >>= 1) c += m & 1; return c; };
  const bin = (n, k) => n.toString(2).padStart(k, '0');
  const hex3 = (c) => `0x${c.toString(16).toUpperCase().padStart(3, '0')}`;
  const hex1 = (h) => `0x${h.toString(16).toUpperCase()}`;
  const dig = (w, k) => (w >> (2 * k)) & 3;
  const b4s = (w) => `${dig(w, 2)}${dig(w, 1)}${dig(w, 0)}₄`;
  const CLASSICAL_DIGIT = (d) => d === 0 || d === 3;
  const isC = (w) => CLASSICAL_DIGIT(dig(w, 0)) && CLASSICAL_DIGIT(dig(w, 1)) && CLASSICAL_DIGIT(dig(w, 2));
  const CL = W64.filter(isC), QS = W64.filter((w) => !isC(w));
  const ORD = CL.concat(QS), IDX = new Array(64);
  ORD.forEach((w, i) => { IDX[w] = i; });

  /* ---------- exact rationals (BigInt) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  function Q(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
  const qsub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
  const qmul = (a, b) => Q(a.n * b.n, a.d * b.d);
  const qdiv = (a, b) => Q(a.n * b.d, a.d * b.n);
  const qneg = (a) => Q(-a.n, a.d);
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qstr = (a) => mn(a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const Q0 = Q(0), Q1 = Q(1);
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));

  /* ---------- tier 1: the squaring radix, the jet ring ℚ[η]/(η³) and the cap ---------- */
  const RADIX = [1, 2, 3].map((k) => 2 ** (2 ** (k - 1)));          // (2, 4, 16)
  /** Jets ⟨a₀, a₁, a₂⟩ = a₀ + a₁η + a₂η² in ℚ[η]/(η³): η³ is dropped. */
  const jmul = (a, b) => [qmul(a[0], b[0]), qadd(qmul(a[0], b[1]), qmul(a[1], b[0])), qadd(qadd(qmul(a[0], b[2]), qmul(a[1], b[1])), qmul(a[2], b[0]))];
  const jinv = (a) => { const i0 = qdiv(Q1, a[0]); return [i0, qneg(qmul(a[1], qmul(i0, i0))), qmul(qsub(qmul(a[1], a[1]), qmul(a[0], a[2])), qmul(i0, qmul(i0, i0)))]; };
  const jstr = (a) => `⟨${a.map(qstr).join(', ')}⟩`;
  const jeq = (a, b) => a.every((x, i) => qeq(x, b[i]));
  /** kappaJetAt(x) = (1 + (x + η)²)⁻¹ = ⟨1 + x², 2x, 1⟩⁻¹. */
  const kappaJetAt = (x) => jinv([Q(1 + x * x), Q(2 * x), Q1]);
  const binomN = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  /** Fixed points of the axis cycle σ(x, y, z) = (z, x, y) on {0, …, b − 1}³. */
  const axisFixed = (b) => { let c = 0; for (let x = 0; x < b; x++) for (let y = 0; y < b; y++) for (let z = 0; z < b; z++) if (z === x && x === y) c++; return c; };
  const rot3 = (g) => ((g << 1) & 7) | (g >> 2);                       // the axis cycle on a 3-bit label
  /** Tier-3 sector of the nibble cell (h₀, h₁, h₂): the input digits are h mod 4, the output digits h div 4. */
  const nibC = (h, side) => CLASSICAL_DIGIT(side === 'in' ? h & 3 : h >> 2);
  const SECTOR_KEYS = ['cc', 'qc', 'cq', 'qq'];
  const sectorOf = (inC, outC) => (inC ? (outC ? 'cc' : 'cq') : (outC ? 'qc' : 'qq'));
  const cellSector = (h0, h1, h2) => sectorOf(nibC(h0, 'in') && nibC(h1, 'in') && nibC(h2, 'in'), nibC(h0, 'out') && nibC(h1, 'out') && nibC(h2, 'out'));
  let towerCache = null;
  function radixTriadAudit() {
    if (towerCache) return towerCache;
    const eta = [Q0, Q1, Q0], eta2 = jmul(eta, eta), eta3 = jmul(eta2, eta), k1 = kappaJetAt(1);
    const sectors = { cc: 0, qc: 0, cq: 0, qq: 0 };
    let corner = 0;
    for (let z = 0; z < 16; z++) for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { sectors[cellSector(x, y, z)]++; if (x >= 8 && y >= 8 && z >= 8) corner++; }
    // fixed_cell_count, two instances: σ on ι₁ = {0..7} (3-bit labels), then on ι₂ = ι₁ × ι₁
    const fix1 = Array.from({ length: 8 }, (_, g) => g).filter((g) => rot3(g) === g).length;
    let fixPairs1 = 0; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if (rot3(i) === i && rot3(j) === j) fixPairs1++;
    const sig2 = (w) => ((w << 2) & 63) | (w >> 4);                    // σ on the 64 quaternary words (digits rotate)
    const fix2 = W64.filter((w) => sig2(w) === w).length;
    let fixPairs2 = 0; for (const a of W64) for (const b of W64) if (sig2(a) === a && sig2(b) === b) fixPairs2++;
    towerCache = {
      radices: RADIX.slice(), squaring: RADIX[1] === RADIX[0] ** 2 && RADIX[2] === RADIX[1] ** 2, closedForm: RADIX.every((b, i) => b === 2 ** (2 ** i)),
      cubes: RADIX.map((b) => b ** 3), bits: RADIX.map((b) => 3 * Math.log2(b)), squareOfPrevious: RADIX[2] ** 3 === (RADIX[1] ** 3) ** 2 && RADIX[1] ** 3 === (RADIX[0] ** 3) ** 2,
      octal: { radix: 8, cube: 512, isKetTimesOperator: 8 * 64 === 512, ketTimesOctal: 8 * 512, bitsPerAxis: 3, splitsEvenly: 3 % 2 === 0, cornerCells: corner, remainder: 4096 - corner, remainderIs64x56: 4096 - corner === 64 * 56 },
      chairL3: 8 ** 3 - 4 ** 3, chairL3Is7x64: 8 ** 3 - 4 ** 3 === 7 * 64,
      herm64: { realDim: 64 + 2 * (64 * 63 / 2), tpConstraints: 64, tpAffine: 64 * 64 - 64, is63x64: 64 * 64 - 64 === 63 * 64 },
      cliffordCl13: { grades: [0, 1, 2, 3, 4].map((r) => binomN(4, r)), total: [0, 1, 2, 3, 4].reduce((s, r) => s + binomN(4, r), 0) },
      jet: { kappaJetAt1: jstr(k1), kappaIsHalfMinusHalfQuarter: jeq(k1, [Q(1, 2), Q(-1, 2), Q(1, 4)]), inverseChecks: jeq(jmul(k1, [Q(2), Q(2), Q1]), [Q1, Q0, Q0]), eta2: jstr(eta2), eta3: jstr(eta3), eta3IsZero: jeq(eta3, [Q0, Q0, Q0]), slots: 3 },
      tier4: { radix: RADIX[2] ** 2, cube: (RADIX[2] ** 2) ** 3, drawn: false },
      axisCycleFixed: RADIX.map(axisFixed), fixedSquareLaw: axisFixed(4) === axisFixed(2) ** 2 && axisFixed(16) === axisFixed(4) ** 2,
      fixedCellCount: { labels1: fix1, pairs1: fixPairs1, labels2: fix2, pairs2: fixPairs2, squareLaw: fixPairs1 === fix1 ** 2 && fixPairs2 === fix2 ** 2 },
      tier3Sectors: sectors
    };
    return towerCache;
  }

  /* ---------- tier 2: the octahedral cochains over 𝔽₂ ---------- */
  const POLE_V = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const POLE_N = ['+x', '−x', '+y', '−y', '+z', '−z'];
  // 4 arcs on each great circle, in circle order: xy (z = 0), yz (x = 0), zx (y = 0)
  const EDGES = [[0, 2], [2, 1], [1, 3], [3, 0], [2, 4], [4, 3], [3, 5], [5, 2], [4, 0], [0, 5], [5, 1], [1, 4]];
  const edgeIx = (a, b) => EDGES.findIndex(([u, v]) => (u === a && v === b) || (u === b && v === a));
  const FACES = [];
  for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) {
    const a = sx > 0 ? 0 : 1, b = sy > 0 ? 2 : 3, c = sz > 0 ? 4 : 5;
    FACES.push({ s: [sx, sy, sz], poles: [a, b, c], edges: [edgeIx(a, b), edgeIx(b, c), edgeIx(c, a)] });
  }
  const d0 = (f) => EDGES.reduce((m, [a, b], j) => m | ((((f >> a) ^ (f >> b)) & 1) << j), 0);
  const d1 = (e) => FACES.reduce((m, F, i) => m | ((((e >> F.edges[0]) ^ (e >> F.edges[1]) ^ (e >> F.edges[2])) & 1) << i), 0);
  // Evaluate a face cochain on the boundary of the filled octahedron.
  const totalFaceFlux = (faces) => popc(faces) % 2;
  function rankF2(vs, bits) {
    const piv = new Array(bits).fill(0); let r = 0;
    for (let v of vs) for (let b = bits - 1; b >= 0 && v; b--) { if (!((v >> b) & 1)) continue; if (!piv[b]) { piv[b] = v; r++; v = 0; } else v ^= piv[b]; }
    return r;
  }
  /** A potential g with d₀g = e (g(+x) = 0), or null when e has face flux. */
  function potential(e) {
    if (d1(e) !== 0) return null;
    const g = [0, -1, -1, -1, -1, -1], queue = [0];
    while (queue.length) { const a = queue.shift(); EDGES.forEach(([u, v], j) => { const b = u === a ? v : v === a ? u : -1; if (b >= 0 && g[b] < 0) { g[b] = g[a] ^ ((e >> j) & 1); queue.push(b); } }); }
    const gm = g.reduce((m, x, i) => m | (x << i), 0);
    return d0(gm) === e ? gm : null;
  }
  let cochCache = null;
  function cochBase() {
    if (cochCache) return cochCache;
    const imD0 = new Set(W64.map(d0)), kerD0 = W64.filter((f) => d0(f) === 0);
    const flux = new Map(); let kerD1 = 0, kerEqualsIm = true, allEven = true;
    for (let e = 0; e < 4096; e++) { const x = d1(e); flux.set(x, (flux.get(x) || 0) + 1); if (totalFaceFlux(x)) allEven = false; if (x === 0) { kerD1++; if (!imD0.has(e)) kerEqualsIm = false; } }
    cochCache = {
      V: 6, E: 12, F: 8, euler: 6 - 12 + 8,
      rankD0: rankF2([0, 1, 2, 3, 4, 5].map((i) => d0(1 << i)), 12), rankD1: rankF2(Array.from({ length: 12 }, (_, j) => d1(1 << j)), 8),
      kerD0, imD0Count: imD0.size, kerD1Count: kerD1, kerD1EqualsImD0: kerEqualsIm && kerD1 === imD0.size,
      fluxClasses: flux.size, fiberSizes: [...new Set(flux.values())], fluxParityEven: allEven,
      d1d0Zero: W64.every((f) => d1(d0(f)) === 0),
      loopsZero: W64.every((f) => [0, 1, 2].every((c) => popc((d0(f) >> (4 * c)) & 15) % 2 === 0)),
      split: { exactBits: 5, fluxBits: 7, product: 32 * 128 },
      counts: { axes: 2 ** 3, poles: 2 ** 6, arcs: 2 ** 12 }
    };
    return cochCache;
  }
  function cochainOctAudit(fMask, eMask) {
    const f = Math.round(Number(fMask == null ? S.f : fMask)) & 63, e = Math.round(Number(eMask == null ? S.e : eMask)) & 4095;
    const base = cochBase(), df = d0(f), de = d1(e), g = potential(e);
    return Object.assign({}, base, {
      f, e, fBits: bin(f, 6), d0f: df, d0fBits: bin(df, 12), d0fArcs: EDGES.map((_, j) => (df >> j) & 1), d1d0f: d1(df),
      loopSums: [0, 1, 2].map((c) => popc((df >> (4 * c)) & 15) % 2),
      eBits: bin(e, 12), d1e: de, d1eBits: bin(de, 8), fluxFaces: FACES.map((F, i) => ({ signs: F.s, flux: (de >> i) & 1 })),
      fluxParity: totalFaceFlux(de), exact: de === 0, potential: g, potentialBits: g == null ? null : bin(g, 6),
      axisCycleFixed: RADIX.map(axisFixed)
    });
  }

  /* ---------- the Galois tower 𝔽₁₆ ⊃ 𝔽₄ ⊃ 𝔽₂ and the basis map 𝓑₄ ---------- */
  /** Carry-less product in 𝔽₂[ζ] reduced by ζ⁴ + ζ + 1 (0b10011). */
  function gmul(a, b) { let r = 0; for (let i = 0; i < 4; i++) if ((b >> i) & 1) r ^= a << i; for (let d = 6; d >= 4; d--) if ((r >> d) & 1) r ^= 0b10011 << (d - 4); return r; }
  const gpow = (a, n) => { let r = 1; for (let i = 0; i < n; i++) r = gmul(r, a); return r; };
  const ROOTS16 = R16.filter((m) => (gpow(m, 16) ^ m) === 0);
  const ROOTS4 = R16.filter((m) => (gpow(m, 4) ^ m) === 0);
  const ROOTS2 = R16.filter((m) => (gmul(m, m) ^ m) === 0);
  const LEVEL = R16.map((m) => (ROOTS2.includes(m) ? 2 : ROOTS4.includes(m) ? 1 : 0));
  const bit = (x, i) => (x >> i) & 1;
  /** 𝓑₄(b₃, b₂, b₁, b₀) = (b₃ ⊕ b₀, b₂ ⊕ b₀, b₂ ⊕ b₁ ⊕ b₀, b₁ ⊕ b₀). */
  const B4 = (m) => { const b3 = bit(m, 3), b2 = bit(m, 2), b1 = bit(m, 1), b0 = bit(m, 0); return 8 * (b3 ^ b0) + 4 * (b2 ^ b0) + 2 * (b2 ^ b1 ^ b0) + (b1 ^ b0); };
  /** 𝓑₄⁻¹(y₃, y₂, y₁, y₀) = (y₃ ⊕ y₀ ⊕ y₁ ⊕ y₂, y₀ ⊕ y₁, y₁ ⊕ y₂, y₀ ⊕ y₁ ⊕ y₂). */
  const B4inv = (h) => { const y3 = bit(h, 3), y2 = bit(h, 2), y1 = bit(h, 1), y0 = bit(h, 0); return 8 * (y3 ^ y0 ^ y1 ^ y2) + 4 * (y0 ^ y1) + 2 * (y1 ^ y2) + (y0 ^ y1 ^ y2); };
  const ZETA = ['1', 'ζ', 'ζ²', 'ζ³'];
  const polyStr = (m) => (m === 0 ? '0' : [3, 2, 1, 0].filter((i) => bit(m, i)).map((i) => ZETA[i]).join(' + '));
  let galoisCache = null;
  function galoisB4Audit() {
    if (galoisCache) return galoisCache;
    const img = R16.map(B4), back = img.map(B4inv);
    let linear = true; for (const a of R16) for (const b of R16) if (B4(a ^ b) !== (B4(a) ^ B4(b))) linear = false;
    let f4Closed = true; for (const a of ROOTS4) for (const b of ROOTS4) if (!ROOTS4.includes(gmul(a, b)) || !ROOTS4.includes(a ^ b)) f4Closed = false;
    const r4 = ROOTS4.map(B4), r2 = ROOTS2.map(B4);
    const frobenius = R16.map((m) => gmul(m, m));
    const seen = new Set(), frobeniusOrbitsB4 = [];
    for (const m of R16) {
      if (seen.has(m)) continue;
      const orbit = [];
      for (let x = m; !seen.has(x); x = frobenius[x]) {
        seen.add(x);
        orbit.push(B4(x));
      }
      frobeniusOrbitsB4.push(orbit);
    }
    // For each quadratic extension the trace is m + m^q and the norm is m · m^q.
    const relative = (field, q) => ({
      traceKernel: field.filter((m) => (m ^ gpow(m, q)) === 0),
      normImage: [...new Set(field.map((m) => gmul(m, gpow(m, q))))].sort((a, b) => a - b)
    });
    let n64 = 0, n8 = 0; for (const a of R16) for (const b of R16) for (const c of R16) { const lv = Math.min(LEVEL[a], LEVEL[b], LEVEL[c]); if (lv >= 1) n64++; if (lv >= 2) n8++; }
    galoisCache = {
      modulus: 'ζ⁴ + ζ + 1', zeta4: gpow(2, 4), zeta4IsZetaPlusOne: gpow(2, 4) === 3, zetaOrder15: gpow(2, 15) === 1 && [3, 5].every((d) => gpow(2, d) !== 1),
      allSatisfyZ16: ROOTS16.length === 16, roots4: ROOTS4.slice(), roots2: ROOTS2.slice(), roots4Poly: ROOTS4.map(polyStr),
      omega: 6, omegaSquared: gmul(6, 6), omegaCubed: gmul(gmul(6, 6), 6), f4Closed,
      frobeniusCheck: { m: 6, fourth: gpow(6, 4), fixed: gpow(6, 4) === 6 },
      frobenius, frobeniusOrderDivides4: R16.every((m) => frobenius[frobenius[frobenius[frobenius[m]]]] === m),
      frobeniusOrbitsB4, relative16to4: relative(R16, 4), relative4to2: relative(ROOTS4, 2),
      b4: img, b4inv: R16.map(B4inv), twoSidedInverse: R16.every((m) => back[m] === m) && R16.every((h) => B4(B4inv(h)) === h), bijective: new Set(img).size === 16, linear,
      matrixColumns: [1, 2, 4, 8].map(B4),
      roots4Image: r4, roots2Image: r2, stationary: r4.every((h) => (h >> 2) === (h & 3)), fiveQ: r4.every((h) => h % 5 === 0) && r4.map((h) => h / 5),
      counts3D: [4096, n64, n8], perAxis: [16, ROOTS4.length, ROOTS2.length]
    };
    return galoisCache;
  }
  function nibbleInfo(m) {
    const h = B4(m);
    return { m, bits: bin(m, 4), poly: polyStr(m), square: gmul(m, m), fourth: gpow(m, 4), inF4: (gpow(m, 4) ^ m) === 0, inF2: (gmul(m, m) ^ m) === 0, level: LEVEL[m], b4: h, b4Hex: hex1(h), qOut: h >> 2, qIn: h & 3, back: B4inv(h) };
  }

  /* ---------- the four Yilin channels and the six lines ---------- */
  const sectorPair = (wIn, wOut) => sectorOf(isC(wIn), isC(wOut));
  const nibble = (wOut, wIn, k) => 4 * dig(wOut, k) + dig(wIn, k);
  const nibClass = (h) => sectorOf(CLASSICAL_DIGIT(h & 3), CLASSICAL_DIGIT(h >> 2));
  const LINE_VALUE = (a, b) => (a === 0 ? (b === 0 ? 8 : 6) : (b === 1 ? 7 : 9));
  /** The six lines: line k + 1 is the low bit of the axis digit qₖ, line k + 4 its high bit (this page's convention). */
  function sixLines(wIn, wOut) {
    const out = [];
    for (let line = 1; line <= 6; line++) {
      const k = (line - 1) % 3, hi = line > 3 ? 1 : 0, b = 2 * k + hi, a = (wIn >> b) & 1, o = (wOut >> b) & 1;
      out.push({ line, axis: k, high: hi === 1, bit: b, from: a, to: o, value: LINE_VALUE(a, o), moving: a !== o });
    }
    return out;
  }
  let yilinCache = null;
  function yilinChannelAudit() {
    if (yilinCache) return yilinCache;
    const counts = { cc: 0, qc: 0, cq: 0, qq: 0 }, words = new Set(), moving = new Array(7).fill(0);
    let nibAgree = true;
    for (const wIn of W64) for (const wOut of W64) {
      const s = sectorPair(wIn, wOut); counts[s]++;
      const lines = sixLines(wIn, wOut); words.add(lines.map((l) => l.value).join(''));
      moving[lines.filter((l) => l.moving).length]++;
      const hs = [0, 1, 2].map((k) => nibble(wOut, wIn, k));
      if (cellSector(hs[0], hs[1], hs[2]) !== s) nibAgree = false;
    }
    const nibs = { cc: [], qc: [], cq: [], qq: [] };
    R16.forEach((h) => nibs[nibClass(h)].push(h));
    yilinCache = {
      core: CL.slice(), shellCount: QS.length, counts, total: counts.cc + counts.qc + counts.cq + counts.qq,
      shares: { cc: qstr(Q(counts.cc, 4096)), qc: qstr(Q(counts.qc, 4096)), cq: qstr(Q(counts.cq, 4096)), qq: qstr(Q(counts.qq, 4096)) },
      funnelIs512minus64: counts.qc === 8 ** 3 - 4 ** 3, funnelIs7x64: counts.qc === 7 * 64, adjointSymmetric: counts.qc === counts.cq, seaIs56sq: counts.qq === 56 * 56,
      nibbleClasses: nibs, nibbleClassSizes: SECTOR_KEYS.map((k) => nibs[k].length), sectorsFromNibblesAgree: nibAgree,
      lineAlphabet: { 6: '0 → 1', 7: '1 → 1', 8: '0 → 0', 9: '1 → 0' }, lineWords: words.size, linesBijective: words.size === 4096,
      movingHistogram: moving, movingIsBinomial: moving.every((c, j) => c === 64 * binomN(6, j))
    };
    return yilinCache;
  }
  function pairInfo(wIn, wOut) {
    const lines = sixLines(wIn, wOut), hs = [0, 1, 2].map((k) => nibble(wOut, wIn, k));
    return {
      wIn, wOut, inBase4: b4s(wIn), outBase4: b4s(wOut), inClassical: isC(wIn), outClassical: isC(wOut), sector: sectorPair(wIn, wOut),
      nibbles: hs, nibbleHex: hs.map(hex1), nibbleClasses: hs.map(nibClass), lines, lineValues: lines.map((l) => l.value), movingLines: popc(wIn ^ wOut)
    };
  }

  /* ---------- the two 12-bit encodings, τ and the Von Staudt lock ---------- */
  const Tpair = (wOut, wIn) => 64 * wOut + wIn;
  const Taxis = (wOut, wIn) => { let c = 0; for (let k = 0; k < 3; k++) c += nibble(wOut, wIn, k) << (4 * k); return c; };
  /** τ: position p of T_axis takes bit TAU_SRC[p] of T_pair, i.e. (b₁₁, b₁₀, b₅, b₄, b₉, b₈, b₃, b₂, b₇, b₆, b₁, b₀). */
  const TAU_SRC = [0, 1, 6, 7, 2, 3, 8, 9, 4, 5, 10, 11];
  const TAU_DST = TAU_SRC.map((_, s) => TAU_SRC.indexOf(s));
  const tau = (c) => { let r = 0; for (let p = 0; p < 12; p++) r |= ((c >> TAU_SRC[p]) & 1) << p; return r; };
  const ISO = R16.map((n) => 0x111 * n);
  function bernoulli(n) {
    const B = [Q1];
    for (let m = 1; m <= n; m++) { let s = Q0; for (let k = 0; k < m; k++) s = qadd(s, qmul(Q(binomN(m + 1, k)), B[k])); B.push(qmul(Q(-1, m + 1), s)); }
    return B;
  }
  let codeCache = null;
  function codeBase() {
    if (codeCache) return codeCache;
    const seenP = new Set(), seenA = new Set(); let tauAll = true, agree = 0;
    const secP = { cc: 0, qc: 0, cq: 0, qq: 0 }, secA = { cc: 0, qc: 0, cq: 0, qq: 0 };
    for (const wOut of W64) for (const wIn of W64) {
      const p = Tpair(wOut, wIn), a = Taxis(wOut, wIn), s = sectorPair(wIn, wOut);
      seenP.add(p); seenA.add(a); secP[s]++; secA[s]++;
      if (tau(p) !== a) tauAll = false;
      if (p === a) agree++;
      const iw = Math.floor(p / 64), ii = p % 64; if (iw !== wOut || ii !== wIn) tauAll = false;
    }
    const divisors = [1, 2, 3, 4, 6, 12], cands = divisors.map((d) => d + 1);
    const isPrime = (n) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every((d) => n % d !== 0);
    const primes = cands.filter(isPrime), prod = primes.reduce((a, b) => a * b, 1);
    const B = bernoulli(12), B12 = B[12], invSum = primes.reduce((s, p) => qadd(s, Q(1, p)), Q0), vsc = qadd(B12, invSum);
    codeCache = {
      bijections: seenP.size === 4096 && seenA.size === 4096, tauMapsPairToAxis: tauAll, tauSource: TAU_SRC.slice(), agreeCount: agree,
      diagonalAgree: W64.filter((w) => Tpair(w, w) === Taxis(w, w)), isotropic16: ISO.map(hex3), isotropicDecimal: ISO.slice(),
      sectorsPreserved: SECTOR_KEYS.every((k) => secP[k] === secA[k]),
      fixed4242: { Tpair: Tpair(42, 42), Taxis: Taxis(42, 42), hex: hex3(Taxis(42, 42)), is42x65: Tpair(42, 42) === 42 * 65 },
      antipode2121: { Tpair: Tpair(21, 21), Taxis: Taxis(21, 21), hex: hex3(Taxis(21, 21)) },
      sumIs0xFFF: Tpair(42, 42) + Tpair(21, 21) === 0xFFF,
      antipodeXor: Tpair(42, 42) ^ Tpair(21, 21),
      vonStaudt: { divisors, candidates: cands, primes, product: prod, is2730: prod === 2730, is42x65: prod === 42 * 65, fold65: 8 * 8 + 1 === 65 && 5 * 13 === 65,
        B12: qstr(B12), denB12: B12.d.toString(), denIsProduct: B12.d === BigInt(prod), plusInverses: qstr(vsc), integer: vsc.d === 1n, B12over24: qstr(qdiv(B12, Q(24))) },
      bernoulli: B.map(qstr)
    };
    return codeCache;
  }
  function dualEncodingAudit(wInA, wOutA) {
    const wIn = Math.round(Number(wInA == null ? S.win : wInA)) & 63, wOut = Math.round(Number(wOutA == null ? S.wout : wOutA)) & 63;
    const p = Tpair(wOut, wIn), a = Taxis(wOut, wIn), base = codeBase();
    const nib = [0, 1, 2].map((k) => (a >> (4 * k)) & 15);
    return Object.assign({}, base, {
      wIn, wOut, Tpair: p, Taxis: a, hexPair: hex3(p), hexAxis: hex3(a), binPair: bin(p, 12), binAxis: bin(a, 12), equal: p === a, tauOk: tau(p) === a,
      pairInverse: [Math.floor(p / 64), p % 64], axisInverse: [nib.reduce((s, h, k) => s + (h >> 2) * 4 ** k, 0), nib.reduce((s, h, k) => s + (h & 3) * 4 ** k, 0)],
      nibbles: nib, isotropic: ISO.includes(a), sector: sectorPair(wIn, wOut), lock2730: a === 2730 && p === 2730
    });
  }

  /* ---------- state ---------- */
  const S = { scene: 'tower', lens: 'alg', lam: 1, tmode: 'grow', cmode: 'd0', gmap: 'mask', sector: 'all', win: 42, wout: 42, nib: 6, f: 17, e: 1 };
  const KEYSETS = { tmode: ['grow', 'octal'], cmode: ['d0', 'e'], gmap: ['mask', 'b4'], sector: ['all', 'cc', 'qc', 'cq', 'qq'] };
  const PAIRS = [[42, 42], [21, 21], [0, 0], [63, 63], [42, 21]];

  /* colours, read from the palette at every frame */
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim, fa: () => P.faint || P.dim };
  const SECTOR_ROLE = { cc: 'vi', qc: 'cy', cq: 'mg', qq: 'dm' };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.tower[0], pitch: VIEWS.tower[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
      let hit = null;
      for (const [dx, dy] of cands) {
        const b = { x: l.q[0] + dx - w / 2, y: l.q[1] + dy - h / 2, w, h };
        if (b.x < BOUNDS.x || b.y < BOUNDS.y || b.x + w > BOUNDS.x + BOUNDS.w || b.y + h > BOUNDS.y + BOUNDS.h) continue;
        if (placed.some((p) => meets(p, b, 3)) || OBST.some((p) => meets(p, b, 2))) continue;
        hit = b; break;
      }
      if (!hit) continue;
      placed.push(Object.assign({ key: l.key }, hit));
      sc.tag(l.key, [hit.x + w / 2, hit.y + h / 2], l.html, l.cls, { screen: true });
    }
    PLACED = placed;
  }
  function camAxes() {
    const cy = Math.cos(sc.cam.yaw), sy = Math.sin(sc.cam.yaw), cp = Math.cos(sc.cam.pitch), sp = Math.sin(sc.cam.pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  }

  /* meshes: axis-aligned boxes; with a view direction only the three faces that face the viewer are emitted */
  const mesh = () => ({ vertices: [], faces: [] });
  function pushBox3(m, c, hx, hy, hz, view) {
    const [x, y, z] = c, b = m.vertices.length, x0 = x - hx, x1 = x + hx, y0 = y - hy, y1 = y + hy, z0 = z - hz, z1 = z + hz;
    m.vertices.push([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    if (!view) { m.faces.push([b, b + 3, b + 2, b + 1], [b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7]); return; }
    m.faces.push(view[2] >= 0 ? [b + 4, b + 5, b + 6, b + 7] : [b, b + 3, b + 2, b + 1]);
    m.faces.push(view[1] >= 0 ? [b + 2, b + 3, b + 7, b + 6] : [b, b + 1, b + 5, b + 4]);
    m.faces.push(view[0] >= 0 ? [b + 1, b + 2, b + 6, b + 5] : [b + 3, b, b + 4, b + 7]);
  }
  const pushSpan = (m, lo, hi, view) => pushBox3(m, [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], Math.abs(hi[0] - lo[0]) / 2, Math.abs(hi[1] - lo[1]) / 2, Math.abs(hi[2] - lo[2]) / 2, view);
  function wireSpan(lo, hi, s) {
    const V = (a, b, c) => [a ? hi[0] : lo[0], b ? hi[1] : lo[1], c ? hi[2] : lo[2]];
    const loop = (c) => [V(0, 0, c), V(1, 0, c), V(1, 1, c), V(0, 1, c)];
    sc.line(loop(0), Object.assign({ close: true }, s)); sc.line(loop(1), Object.assign({ close: true }, s));
    for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) sc.line([V(a, b, 0), V(a, b, 1)], s);
  }
  const roleMeshes = () => ({ cy: mesh(), mg: mesh(), vi: mesh(), ik: mesh(), dm: mesh(), fa: mesh() });
  function polyGroups(prefix, groups, edges) {
    for (const [role, m] of Object.entries(groups)) if (m.faces.length) sc.poly(`${prefix}-${role}`, m, { color: ROLE_COL[role](), edges: edges === false || role === 'dm' || role === 'fa' ? false : edges });
  }
  const boxFit = (x0, x1, y0, y1, z0, z1) => { const out = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) out.push([x, y, z]); return out; };
  function plinth(key, x0, x1, y0, y1) { const m = mesh(); pushSpan(m, [x0, y0, -0.05], [x1, y1, 0]); sc.poly(key, m, { color: P.dim, edges: false }); }
  /** The amber wire box around the current choice. */
  const selectBox = (lo, hi) => wireSpan(lo, hi, { color: P.amber, width: 2.2 });
  const viewSigns = () => { const { D } = camAxes(); return [Math.sign(D[0]) || 1, Math.sign(D[1]) || 1, Math.sign(D[2]) || 1]; };
  const lamText = (lam) => (lam <= 0 ? '0' : lam >= 1 ? '1' : Math.abs(lam - 0.5) < 1e-9 ? '1/2' : fix(lam, 2));
  const lamNote = (lam, zh, en) => (lam >= 1 ? '' : lam <= 0 ? L(` · λ = 0：${zh}`, ` · λ = 0: ${en}`) : L(` · λ = ${lamText(lam)}（MODEL 过渡）`, ` · λ = ${lamText(lam)} (MODEL transition)`));

  /* ---------- scene 1: the radix staircase (tier lattices, the lid η³ ≡ 0, the dashed 256³) ---------- */
  const TW = [
    { n: 2, E: 0.36, x: -1.08, z: 0.18, s: [-1.38, -0.8], t0: 0, t1: 0.2, half: 0.36 },
    { n: 4, E: 0.6, x: -0.42, z: 0.36, s: [-0.8, 0.02], t0: 0.2, t1: 0.5, half: 0.36 },
    { n: 16, E: 1.0, x: 0.62, z: 0.72, s: [0.02, 1.24], t0: 0.5, t1: 0.88, half: 0.33 }
  ];
  const TW_LID = { z: 1.78, t0: 0.88, t1: 1 };
  const twCell = (T, i, j, l) => [T.x + ((i + 0.5) / T.n - 0.5) * T.E, ((j + 0.5) / T.n - 0.5) * T.E, T.z + ((l + 0.5) / T.n) * T.E];
  const twGrow = (T, lam, ord) => { const u = clamp((lam - T.t0) / (T.t1 - T.t0), 0, 1); return u >= 1 ? 1 : smooth((u - 0.7 * ord) / 0.3); };
  function towerCount(lam) {
    let c = 0;
    for (const T of TW) { const N = T.n ** 3; for (let q = 0; q < N; q++) if (twGrow(T, lam, q / (N - 1)) > 0.02) c++; }
    return c;
  }
  const TW_PATH = () => [[TW[0].x, -TW[0].E / 2 - 0.08, TW[0].z + 0.02], [TW[0].x, 0, TW[0].z + TW[0].E + 0.1], [TW[1].x, 0, TW[1].z + TW[1].E + 0.1], [TW[2].x, 0, TW[2].z + TW[2].E + 0.1], [TW[2].x, 0, TW_LID.z + 0.14]];
  const TW_KNOTS = [0, 0.2, 0.5, 0.88, 1];
  function pathAt(pts, knots, lam) {
    const t = clamp(lam, 0, 1);
    for (let i = 1; i < knots.length; i++) if (t <= knots[i] + 1e-12) return lerp3(pts[i - 1], pts[i], (t - knots[i - 1]) / Math.max(1e-9, knots[i] - knots[i - 1]));
    return pts[pts.length - 1].slice();
  }
  const towerAnchor = (lam) => pathAt(TW_PATH(), TW_KNOTS, lam);
  function drawTower(at) {
    const lam = clamp(S.lam, 0, 1), phys = S.lens === 'phys', octal = S.tmode === 'octal', view = viewSigns(), g = roleMeshes(), gb = roleMeshes();
    // the staircase: one dim step per tier, as high as its bits 3, 6, 12 (0.06 per bit)
    const steps = mesh();
    TW.forEach((T) => pushSpan(steps, [T.s[0], -0.62, -0.05], [T.s[1], 0.62, T.z]));
    sc.poly('tw-steps', steps, { color: P.dim, edges: P.faint || P.dim });
    // a corner bin behind each lattice: the two walls on the far side of the view, ruled at the digit boundaries
    const bins = mesh(), th = 0.016;
    TW.forEach((T) => {
      const m = T.E / 2 + 0.03, wx = T.x - view[0] * m, wy = -view[1] * m, z0 = T.z, z1 = T.z + T.E;
      pushSpan(bins, [wx - (view[0] > 0 ? th : 0), -m, z0], [wx + (view[0] > 0 ? 0 : th), m, z1]);
      pushSpan(bins, [T.x - m, wy - (view[1] > 0 ? th : 0), z0], [T.x + m, wy + (view[1] > 0 ? 0 : th), z1]);
      const every = T.n === 16 ? 4 : 1;
      for (let q = every; q < T.n; q += every) {
        const f = (q / T.n - 0.5) * T.E, zq = T.z + (q / T.n) * T.E, st = { color: P.ink, width: 1, alpha: 0.35 };
        sc.line([[wx, f, z0], [wx, f, z1]], st); sc.line([[wx, -m, zq], [wx, m, zq]], st);
        sc.line([[T.x + f, wy, z0], [T.x + f, wy, z1]], st); sc.line([[T.x - m, wy, zq], [T.x + m, wy, zq]], st);
      }
    });
    sc.poly('tw-bins', bins, { color: P.faint || P.dim, edges: P.dim });
    TW.forEach((T, k) => {
      const N = T.n, pitch = T.E / N;
      for (let l = 0; l < N; l++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const ord = ((l * N + j) * N + i) / (N ** 3 - 1), e = twGrow(T, lam, ord);
        if (e <= 0.02) continue;
        let role;
        if (k === 0) role = 'vi';
        else if (k === 1) role = [i, j, l].every(CLASSICAL_DIGIT) ? 'vi' : 'cy';
        else role = octal ? (i >= 8 && j >= 8 && l >= 8 ? 'mg' : 'dm') : SECTOR_ROLE[cellSector(i, j, l)];
        const h = T.half * pitch * e;
        pushBox3((k === 2 ? gb : g)[role], twCell(T, i, j, l), h, h, h, k === 2 ? view : null);
      }
    });
    polyGroups('tw', g, P.ink);
    polyGroups('tw3', gb, false);
    const lidE = smooth((lam - TW_LID.t0) / (TW_LID.t1 - TW_LID.t0)), T3 = TW[2];
    if (lidE > 0.02) {
      const m = mesh(), hw = (T3.E / 2 + 0.07) * lidE;
      pushSpan(m, [T3.x - hw, -hw, TW_LID.z], [T3.x + hw, hw, TW_LID.z + 0.035]);
      sc.poly('tw-lid', m, { color: P.ink, edges: P.dim });
      // the tier that is not unfolded: a dashed wire cube above the lid
      const gE = 0.36 * lidE, gz = TW_LID.z + 0.09;
      wireSpan([T3.x - gE / 2, -gE / 2, gz], [T3.x + gE / 2, gE / 2, gz + gE], { color: P.dim, width: 1.1, dash: [5, 5], alpha: 0.8 });
      at([T3.x, 0, TW_LID.z + 0.035], 'η³ ≡ 0', 'raw c-ik backed small', 8, [1, -0.2]);
      at([T3.x, 0, gz + gE], phys ? L('无第四层 · 256³', 'no fourth tier · 256³') : '256³ = 16 777 216 ✗', 'raw c-dm small', 5, [0.4, -1]);
    }
    // the squaring arrows b ↦ b²
    for (let k = 0; k < 2; k++) {
      const A = TW[k], B = TW[k + 1], e = smooth((lam - B.t0) / 0.06);
      if (e <= 0.02) continue;
      const a = [A.x + A.E / 2 + 0.03, 0, A.z + A.E * 0.9], b = [B.x - B.E / 2 - 0.03, 0, B.z + Math.min(B.E * 0.9, A.E * 0.9 + 0.25)];
      sc.arrow(a, lerp3(a, b, e), { color: P.ink, width: 1.6, alpha: 0.8 });
      at(lerp3(a, b, 0.5), `${RADIX[k]} ↦ ${RADIX[k]}² = ${RADIX[k + 1]}`, 'raw c-ik small', 6, [0, -1]);
    }
    const slot = ['a₀', 'a₁η', 'a₂η²'], word = [L('果', 'effect'), L('因', 'cause'), L('变', 'change')];
    TW.forEach((T, k) => {
      if (lam < T.t0 + 0.02 && k > 0) return;
      const html = phys ? `${word[k]} · ${RADIX[k]}³ = ${RADIX[k] ** 3}` : `${RADIX[k]}³ = ${RADIX[k] ** 3} · ${slot[k]}`;
      at([T.x, -0.62, T.z], html, `raw c-${k === 0 ? 'vi' : k === 1 ? 'cy' : 'ik'} backed small`, 9 - k, [0, 1]);
    });
    if (octal && lam > TW[2].t0 + 0.1) at([T3.x + T3.E / 4, T3.E / 4, T3.z + T3.E * 0.75], phys ? L('8³ = 512：右矢 × 算符的半步', '8³ = 512: the ket × operator half step') : '[8, 16)³ · 8³ = 512 = 8 × 64', 'raw c-mg backed small', 7, [1, -0.6]);
    return towerAnchor(lam);
  }

  /* ---------- scene 2: the octahedral cochains on S² ---------- */
  const CO = { R: 1, axis: 1.38, gauge: { x: 1.62, z0: -0.95, z1: 0.95 } };
  const COCH_PH = (lam) => ({ axes: smooth(lam / 0.28), poles: smooth((lam - 0.3) / 0.28), arcs: smooth((lam - 0.62) / 0.33) });
  const slerpUnit = (a, b, t) => { const th = PI / 2, s = Math.sin(th); return v3.add(v3.scale(a, Math.sin((1 - t) * th) / s), v3.scale(b, Math.sin(t * th) / s)); };
  const arcPts = (j, r, upto) => { const [a, b] = EDGES[j], n = 24, out = []; for (let i = 0; i <= n; i++) { const t = upto * i / n; out.push(v3.scale(slerpUnit(POLE_V[a], POLE_V[b], t), r)); } return out; };
  const arcMid = (j) => v3.scale(v3.unit(v3.add(POLE_V[EDGES[j][0]], POLE_V[EDGES[j][1]])), CO.R * 1.01);
  const polePos = (i) => v3.scale(POLE_V[i], CO.R * 1.02);
  const faceCentre = (F) => v3.scale(v3.unit(F.s), CO.R * 1.0);
  const cochAnchor = (lam) => [CO.gauge.x, 0, CO.gauge.z0 + (CO.gauge.z1 - CO.gauge.z0) * clamp(lam, 0, 1)];
  /** What the poles carry: f in d₀f mode, the potential g of e in e mode (null when e has flux). */
  const poleBits = () => (S.cmode === 'd0' ? S.f : potential(S.e));
  const arcBits = () => (S.cmode === 'd0' ? d0(S.f) : S.e);
  function drawCoch(at) {
    const lam = clamp(S.lam, 0, 1), ph = COCH_PH(lam), phys = S.lens === 'phys', g = roleMeshes();
    const fb = poleBits(), eb = arcBits(), flux = d1(eb);
    sc.glass('co-glass', O3, CO.R * 0.985, { color: P.cyan, alpha: 0.05 + 0.05 * (1 - ph.arcs) });
    if (ph.arcs > 0.02) {
      FACES.forEach((F, i) => {
        const on = (flux >> i) & 1, [sx, sy, sz] = F.s, r = CO.R * 0.975;
        sc.surface(`co-face-${i}`, (u, v) => { const d = v3.unit([sx * (1 - u) + 1e-6, sy * u * (1 - v) + 1e-6 * sy, sz * u * v + 1e-6 * sz]); return v3.scale(d, r); },
          { u: [0, 1], v: [0, 1], nu: 12, nv: 8, color: on ? P.magenta : P.dim, alpha: ph.arcs >= 0.999 ? 1 : ph.arcs });
        if (on) at(faceCentre(F), phys ? L('曲率', 'curvature') : 'd₁e = 1', 'raw c-mg small', 4, null, true);
      });
    }
    if (ph.axes > 0.02) for (let a = 0; a < 3; a++) {
      const v = [0, 0, 0]; v[a] = CO.axis * ph.axes;
      sc.line([v3.scale(v, -1), v], { color: P.ink, width: 1.3, alpha: 0.75 });
      at(v, ['x', 'y', 'z'][a], 'raw c-ik small', 3, null, true);
    }
    if (ph.poles > 0.02) POLE_V.forEach((_, i) => {
      const on = fb != null && ((fb >> i) & 1), h = (on ? 0.085 : 0.055) * ph.poles;
      pushBox3(on ? g.vi : g.dm, polePos(i), h, h, h);
    });
    polyGroups('co', g, P.ink);
    if (ph.arcs > 0.02) EDGES.forEach((_, j) => {
      const on = (eb >> j) & 1, col = on ? (S.cmode === 'd0' ? P.cyan : P.magenta) : P.dim;
      sc.tube(`co-arc-${j}`, arcPts(j, CO.R * 1.005, ph.arcs), { r: on ? 0.03 : 0.013, color: col, glow: on ? 0.35 : 0.1 });
    });
    if (ph.poles > 0.5) POLE_V.forEach((_, i) => at(polePos(i), `${POLE_N[i]}${fb != null ? ` · ${(fb >> i) & 1}` : ''}`, `raw c-${fb != null && ((fb >> i) & 1) ? 'vi' : 'dm'} small`, 5));
    // the stratum gauge: 3 → 6 → 12 bits
    const G = CO.gauge, zAt = (t) => G.z0 + (G.z1 - G.z0) * t;
    sc.line([[G.x, 0, G.z0], [G.x, 0, G.z1]], { color: P.ink, width: 1.4, alpha: 0.7 });
    [[0.15, '3 · 2³ = 8', 'vi'], [0.45, '6 · 2⁶ = 64', 'cy'], [0.8, '12 · 2¹² = 4096', 'mg']].forEach(([t, s, r], k) => {
      sc.line([[G.x - 0.06, 0, zAt(t)], [G.x + 0.06, 0, zAt(t)]], { color: P.ink, width: 1.4 });
      at([G.x, 0, zAt(t)], phys ? [L('3 根主轴', '3 axes'), L('6 个极点', '6 poles'), L('12 段圆弧', '12 arcs')][k] + ` · ${s}` : s, `raw c-${r} small`, 6 - k, [1, 0], true);
    });
    return cochAnchor(lam);
  }

  /* ---------- scene 3: the Galois cut on 𝔽₁₆³ and the basis map 𝓑₄ ---------- */
  const GA = { c: [0, 0, 0.66], E: 1.24, gx: -1.02 };
  const gaIdx = (m) => (S.gmap === 'b4' ? B4(m) : m);
  const gaCoord = (k, idx) => GA.c[k] + ((idx + 0.5) / 16 - 0.5) * GA.E;
  const gaPos = (a, b, c) => [gaCoord(0, gaIdx(a)), gaCoord(1, gaIdx(b)), gaCoord(2, gaIdx(c))];
  const cutOf = (lam) => 2 * clamp(lam, 0, 1);
  const cutScale = (level, cut) => smooth(clamp(level + 1 - cut, 0, 1));
  const GA_LEVEL_ROLE = ['dm', 'cy', 'vi'];
  function galoisCount(lam) { const cut = cutOf(lam); let c = 0; for (const a of R16) for (const b of R16) for (const d of R16) if (cutScale(Math.min(LEVEL[a], LEVEL[b], LEVEL[d]), cut) > 0.02) c++; return c; }
  const gaugeZ = (t) => GA.c[2] + GA.E / 2 + 0.05 - t * (GA.E + 0.05);
  const galoisAnchor = (lam) => [GA.gx, -GA.E / 2, gaugeZ(clamp(lam, 0, 1))];
  function drawGalois(at) {
    const lam = clamp(S.lam, 0, 1), cut = cutOf(lam), view = viewSigns(), g = roleMeshes(), pitch = GA.E / 16, phys = S.lens === 'phys';
    plinth('ga-plinth', -1.12, 0.8, -0.84, 0.72);
    for (const a of R16) for (const b of R16) for (const d of R16) {
      const lv = Math.min(LEVEL[a], LEVEL[b], LEVEL[d]), s = cutScale(lv, cut);
      if (s <= 0.02) continue;
      const h = 0.34 * pitch * s * (lv === 2 ? 1.25 : lv === 1 ? 1.12 : 1);
      pushBox3(g[GA_LEVEL_ROLE[lv]], gaPos(a, b, d), h, h, h, view);
    }
    // the ruler of the 16 elements along the front edge, by level
    const ry = GA.c[1] - GA.E / 2 - 0.12;
    for (const m of R16) { const h = 0.3 * pitch; pushBox3(g[GA_LEVEL_ROLE[LEVEL[m]]], [gaCoord(0, gaIdx(m)), ry, 0.02 + h], h, h * 1.4, h); }
    polyGroups('ga', g, false);
    wireSpan([GA.c[0] - GA.E / 2, GA.c[1] - GA.E / 2, GA.c[2] - GA.E / 2], [GA.c[0] + GA.E / 2, GA.c[1] + GA.E / 2, GA.c[2] + GA.E / 2], { color: P.ink, width: 1, alpha: 0.35 });
    const sel = S.nib, sx = gaCoord(0, gaIdx(sel)), sh = 0.3 * pitch + 0.012;
    selectBox([sx - sh, ry - sh * 1.4, 0.02], [sx + sh, ry + sh * 1.4, 0.02 + 2 * sh]);
    (S.gmap === 'b4' ? ROOTS4 : ROOTS4).forEach((m) => at([gaCoord(0, gaIdx(m)), ry, 0.03], S.gmap === 'b4' ? `${B4(m)}` : `${m}`, `raw c-${LEVEL[m] === 2 ? 'vi' : 'cy'} small`, 6, [0, 1], true));
    at([sx, ry, 0.05], S.gmap === 'b4' ? `𝓑₄(${sel}) = ${B4(sel)}` : `m = ${sel}`, 'raw c-ik backed small', 9, [0.4, 1]);
    // the cut gauge: z¹⁶ + z = 0 → z⁴ + z = 0 → z² + z = 0
    sc.line([[GA.gx, -GA.E / 2, gaugeZ(0)], [GA.gx, -GA.E / 2, gaugeZ(1)]], { color: P.ink, width: 1.4, alpha: 0.7 });
    [[0, 'z¹⁶ + z = 0 · 𝔽₁₆³ · 4096', L('环境 𝔽₁₆³ · 4096', 'ambient 𝔽₁₆³ · 4096'), 'ik'], [0.5, 'z⁴ + z = 0 · 𝔽₄³ · 64', L('四进制 𝔽₄³ · 64', 'quaternary 𝔽₄³ · 64'), 'cy'], [1, 'z² + z = 0 · 𝔽₂³ · 8', L('二进制 𝔽₂³ · 8', 'binary 𝔽₂³ · 8'), 'vi']].forEach(([t, s, p, r], k) => {
      sc.line([[GA.gx - 0.06, -GA.E / 2, gaugeZ(t)], [GA.gx + 0.06, -GA.E / 2, gaugeZ(t)]], { color: P.ink, width: 1.4 });
      at([GA.gx, -GA.E / 2, gaugeZ(t)], phys ? p : s, `raw c-${r} small`, 7 - k, [-1, 0], true);
    });
    if (S.gmap === 'b4' && cut >= 0.98) at([gaCoord(0, 15), gaCoord(1, 15), gaCoord(2, 15)], cut >= 1.98 ? '{0, 15}³' : '{0, 5, 10, 15}³ = {5q}³', 'raw c-cy backed small', 5, [1, -0.6]);
    return galoisAnchor(lam);
  }

  /* ---------- scene 4: the 64 × 64 Choi field and the four channels ---------- */
  const YI = { p: 0.026, H: { cc: 0.46, qc: 0.27, cq: 0.27, qq: 0.1 }, nb: { x: -1.42, y: 0.1, p: 0.135 } };
  const SECTOR_ORDER = { cc: 0, qc: 1, cq: 2, qq: 3 };
  const yiXY = (wIn, wOut) => [(IDX[wIn] - 31.5) * YI.p, (31.5 - IDX[wOut]) * YI.p];
  const yiGrow = (s, lam) => smooth(clamp(4 * clamp(lam, 0, 1) - SECTOR_ORDER[s], 0, 1));
  const yiShown = (s) => S.sector === 'all' || S.sector === s;
  const yiHeight = (s, lam) => (yiShown(s) ? Math.max(0.006, YI.H[s] * yiGrow(s, lam)) : 0.006);
  const yiTop = (wIn, wOut, lam) => { const [x, y] = yiXY(wIn, wOut); return [x, y, yiHeight(sectorPair(wIn, wOut), lam)]; };
  const nbXY = (qOut, qIn) => [YI.nb.x + (qIn - 1.5) * YI.nb.p, YI.nb.y + (1.5 - qOut) * YI.nb.p];
  const NB_H = { cc: 0.2, qc: 0.13, cq: 0.13, qq: 0.06 };
  const yilinAnchor = (lam) => { const t = clamp(lam, 0, 1); return [-0.86 + 1.72 * t, 0.86 - 1.72 * t, 0.58]; };
  function yilinVisible(lam) { let c = 0; for (const wIn of W64) for (const wOut of W64) { const s = sectorPair(wIn, wOut); if (yiShown(s) && yiGrow(s, lam) > 0.02) c++; } return c; }
  function drawYilin(at) {
    const lam = clamp(S.lam, 0, 1), view = viewSigns(), g = roleMeshes(), hw = 0.42 * YI.p, phys = S.lens === 'phys';
    plinth('yi-plinth', -1.72, 0.9, -0.9, 0.9);
    for (const wIn of W64) for (const wOut of W64) {
      const s = sectorPair(wIn, wOut), [x, y] = yiXY(wIn, wOut), h = yiHeight(s, lam), shown = yiShown(s) && yiGrow(s, lam) > 0.02;
      pushBox3(g[shown ? SECTOR_ROLE[s] : 'fa'], [x, y, h / 2], hw, hw, h / 2, view);
    }
    // the single-axis nibble board 4 + 4 + 4 + 4 = 16
    for (let qo = 0; qo < 4; qo++) for (let qi = 0; qi < 4; qi++) {
      const h = 4 * qo + qi, cls = nibClass(h), [x, y] = nbXY(qo, qi), H = NB_H[cls];
      pushBox3(g[yiShown(cls) ? SECTOR_ROLE[cls] : 'fa'], [x, y, H / 2], 0.05, 0.05, H / 2);
    }
    polyGroups('yi', g, false);
    // the 8 | 56 split on the board
    const cut = (8 - 32) * YI.p, z = 0.004;
    sc.line([[cut, 32 * YI.p, z], [cut, -32 * YI.p, z]], { color: P.ink, width: 1.2, alpha: 0.6 });
    sc.line([[-32 * YI.p, -cut, z], [32 * YI.p, -cut, z]], { color: P.ink, width: 1.2, alpha: 0.6 });
    at([0, 32 * YI.p, 0], L('w_in（列）→', 'w_in (columns) →'), 'raw c-ik small', 3, [0, -1]);
    at([-32 * YI.p, 0, 0], L('w_out（行）', 'w_out (rows)'), 'raw c-ik small', 3, [-1, 0.4]);
    const lab = phys ? { cc: L('经典因果门 64', 'classical gates 64'), qc: L('去相干 448', 'decoherence 448'), cq: L('设 X 创生 448', 'posit-X creation 448'), qq: L('幺正海 3136', 'unitary sea 3136') }
      : { cc: '8 → 8 · 64', qc: '56 → 8 · 448', cq: '8 → 56 · 448', qq: '56 → 56 · 3136' };
    const centre = { cc: [CL[3], CL[3]], qc: [QS[30], CL[3]], cq: [CL[3], QS[30]], qq: [QS[40], QS[40]] };
    for (const s of SECTOR_KEYS) if (yiShown(s) && yiGrow(s, lam) > 0.5) at(yiTop(centre[s][0], centre[s][1], lam), lab[s], `raw c-${SECTOR_ROLE[s] === 'dm' ? 'ik' : SECTOR_ROLE[s]} backed small`, 7 - SECTOR_ORDER[s]);
    // the current pair and its three nibbles
    const top = yiTop(S.win, S.wout, lam), hs = [0, 1, 2].map((k) => nibble(S.wout, S.win, k));
    selectBox([top[0] - hw - 0.006, top[1] - hw - 0.006, 0], [top[0] + hw + 0.006, top[1] + hw + 0.006, top[2] + 0.006]);
    at(top, `(${S.win}, ${S.wout})`, 'raw c-ik backed small', 10, [1, -1]);
    const seen = new Set();
    hs.forEach((h, k) => {
      const [x, y] = nbXY(h >> 2, h & 3), H = NB_H[nibClass(h)];
      if (!seen.has(h)) selectBox([x - 0.058, y - 0.058, 0], [x + 0.058, y + 0.058, H + 0.006]);
      seen.add(h);
      at([x, y, H], `h${sub(k)} = ${hex1(h)}`, 'raw c-ik small', 8 - k, null, true);
    });
    at([YI.nb.x, YI.nb.y + 2 * YI.nb.p, 0], '4 + 4 + 4 + 4 = 16', 'raw c-ik small', 4, [0, -1]);
    return yilinAnchor(lam);
  }

  /* ---------- scene 5: the 12-wire ribbon τ and the 0xAAA lock ---------- */
  const ST = { zTop: 1.22, zBot: 0.22, dx: 0.19, iso: 1.52, pr: -1.5 };
  const stX = (pos) => (5.5 - pos) * ST.dx;
  const stRole = (s) => (s >= 6 ? 'mg' : 'cy');
  function wireAt(s, t) {
    const p = TAU_DST[s], y = (s - 5.5) * 0.012, a = [stX(s), y, ST.zTop - 0.05], b = [stX(s), y, ST.zTop - 0.42], c = [stX(p), y, ST.zBot + 0.4], d = [stX(p), y, ST.zBot + 0.1];
    const u = 1 - t;
    return [0, 1, 2].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]);
  }
  const staudtAnchor = (lam) => v3.add(wireAt(9, clamp(lam, 0, 1)), [0, -0.06, 0]);
  const PRIMES = [2, 3, 5, 7, 13];
  function drawStaudt(at) {
    const lam = clamp(S.lam, 0, 1), g = roleMeshes(), p = Tpair(S.wout, S.win), a = Taxis(S.wout, S.win), equal = p === a, phys = S.lens === 'phys';
    plinth('st-plinth', -1.78, 1.72, -0.46, 0.46);
    for (let pos = 0; pos < 12; pos++) {
      const bt = (p >> pos) & 1, bb = (a >> pos) & 1, hT = bt ? 0.16 : 0.035, hB = bb ? 0.16 : 0.035;
      pushBox3(g[stRole(pos)], [stX(pos), 0, ST.zTop + hT / 2], 0.062, 0.06, hT / 2);
      pushBox3(g[stRole(TAU_SRC[pos])], [stX(pos), 0, ST.zBot + hB / 2 - 0.12], 0.062, 0.06, hB / 2);
    }
    // the 16 isotropic fixed states 0x000, 0x111, …, 0xFFF, and the five prime pillars of den(B₁₂)
    ISO.forEach((c, n) => pushBox3(c === a ? g.vi : g.dm, [ST.iso, 0, 0.08 + n * 0.072], 0.032, 0.032, 0.026));
    const locked = equal && a === 2730;
    PRIMES.forEach((q, i) => { const H = 0.08 + 0.72 * q / 13; pushBox3(locked ? g.vi : g.dm, [ST.pr, (i - 2) * 0.13, H / 2], 0.045, 0.045, H / 2); });
    polyGroups('st', g, P.ink);
    for (let s = 0; s < 12; s++) {
      const pts = Array.from({ length: 25 }, (_, i) => wireAt(s, i / 24)), on = (p >> s) & 1;
      sc.tube(`st-wire-${s}`, pts, { r: on ? 0.011 : 0.006, color: stRole(s) === 'mg' ? P.magenta : P.cyan, glow: on ? 0.3 : 0.1 });
      if (lam > 0.001 && lam < 0.999) sc.bead(wireAt(s, lam), { r: on ? 5 : 3, color: stRole(s) === 'mg' ? P.magenta : P.cyan, glow: 0.4 });
    }
    // brackets: w_out | w_in above, h₂ | h₁ | h₀ below
    const zb = ST.zTop + 0.24, zq = ST.zBot - 0.2;
    const bracket = (p0, p1, z, dz) => sc.line([[stX(p0) - 0.08, 0, z - dz], [stX(p0) - 0.08, 0, z], [stX(p1) + 0.08, 0, z], [stX(p1) + 0.08, 0, z - dz]], { color: P.ink, width: 1.2, alpha: 0.7 });
    bracket(11, 6, zb, 0.05); bracket(5, 0, zb, 0.05);
    at([(stX(11) + stX(6)) / 2, 0, zb], `w_out = ${S.wout} = ${b4s(S.wout)}`, 'raw c-mg small', 8, [0, -1]);
    at([(stX(5) + stX(0)) / 2, 0, zb], `w_in = ${S.win} = ${b4s(S.win)}`, 'raw c-cy small', 8, [0, -1]);
    for (let k = 2; k >= 0; k--) { bracket(4 * k + 3, 4 * k, zq, -0.05); at([(stX(4 * k + 3) + stX(4 * k)) / 2, 0, zq], `h${sub(k)} = ${hex1((a >> (4 * k)) & 15)}`, 'raw c-ik small', 7, [0, 1]); }
    at([stX(-0.6), 0, ST.zTop + 0.08], `T_pair = ${p} = ${hex3(p)}`, 'raw c-ik backed small', 9, [1, -0.2]);
    at([stX(-0.6), 0, ST.zBot - 0.02], `T_axis = ${a} = ${hex3(a)}`, 'raw c-ik backed small', 9, [1, 0.2]);
    // the lock: a violet frame when both encodings agree
    const fr = [[stX(11) - 0.12, 0, ST.zBot - 0.14], [stX(0) + 0.12, 0, ST.zBot - 0.14], [stX(0) + 0.12, 0, ST.zTop + 0.2], [stX(11) - 0.12, 0, ST.zTop + 0.2]];
    sc.line(fr, equal ? { color: P.violet, width: 2, close: true } : { color: P.dim, width: 1.1, dash: [6, 5], close: true });
    at([stX(-0.6), 0, (ST.zTop + ST.zBot) / 2], equal ? (phys && locked ? L('现在到现在：锁住', 'now to now: locked') : 'T_pair = T_axis') : 'T_pair ≠ T_axis', `raw c-${equal ? 'vi' : 'dm'} backed small`, 8, [1, 0]);
    if (ISO.includes(a)) { const n = ISO.indexOf(a), z = 0.08 + n * 0.072; selectBox([ST.iso - 0.045, -0.045, z - 0.04], [ST.iso + 0.045, 0.045, z + 0.04]); }
    [0, 5, 10, 15].forEach((n) => at([ST.iso, 0, 0.08 + n * 0.072], hex3(ISO[n]), `raw c-${ISO[n] === a ? 'vi' : 'dm'} small`, n === 10 ? 6 : 4, [1, 0], true));
    at([ST.pr, 0, 0.9], locked ? '2 · 3 · 5 · 7 · 13 = 2730 = den(B₁₂)' : '2 · 3 · 5 · 7 · 13 = den(B₁₂)', `raw c-${locked ? 'vi' : 'dm'} backed small`, 7, [0, -1]);
    return staudtAnchor(lam);
  }

  /* ---------- fitting and the frame ---------- */
  // Bound the separate parts so empty corners of one large box do not set the scale.
  const FIT = {
    tower: () => [
      ...TW.flatMap(({ s, x, E, z }) => [
        ...boxFit(s[0], s[1], -0.62, 0.62, -0.05, z),
        ...boxFit(x - E / 2 - 0.05, x + E / 2 + 0.05, -E / 2 - 0.05, E / 2 + 0.05, z, z + E)
      ]),
      ...boxFit(TW[2].x - 0.57, TW[2].x + 0.57, -0.57, 0.57, TW_LID.z, TW_LID.z + 0.035),
      ...boxFit(TW[2].x - 0.18, TW[2].x + 0.18, -0.18, 0.18, TW_LID.z + 0.09, TW_LID.z + 0.45)
    ],
    coch: () => [
      ...POLE_V.map((p) => v3.scale(p, CO.axis)),
      ...boxFit(CO.gauge.x - 0.06, CO.gauge.x + 0.06, 0, 0, CO.gauge.z0, CO.gauge.z1)
    ],
    galois: () => [
      ...boxFit(-1.12, 0.8, -0.84, 0.72, -0.05, 0),
      ...boxFit(-GA.E / 2, GA.E / 2, -GA.E / 2, GA.E / 2, GA.c[2] - GA.E / 2, GA.c[2] + GA.E / 2),
      ...boxFit(GA.gx - 0.06, GA.gx + 0.06, -GA.E / 2, -GA.E / 2, gaugeZ(1), gaugeZ(0))
    ],
    yilin: () => [
      ...boxFit(-1.72, 0.9, -0.9, 0.9, -0.05, 0),
      ...boxFit(-0.86, 0.86, -0.86, 0.86, 0, Math.max(...Object.values(YI.H))),
      ...boxFit(YI.nb.x - 0.26, YI.nb.x + 0.26, YI.nb.y - 0.26, YI.nb.y + 0.26, 0, 0.21),
      yilinAnchor(0), yilinAnchor(1)
    ],
    staudt: () => [
      ...boxFit(-1.78, 1.72, -0.46, 0.46, -0.05, 0),
      ...boxFit(stX(11) - 0.12, stX(0) + 0.12, -0.12, 0.12, 0, ST.zTop + 0.24),
      ...boxFit(ST.pr - 0.045, ST.pr + 0.045, -0.305, 0.305, 0, 0.8),
      ...boxFit(ST.iso - 0.045, ST.iso + 0.045, -0.045, 0.045, 0, 1.2)
    ]
  };
  const fitCache = new Map();
  const fitPts = () => { if (!fitCache.has(S.scene)) fitCache.set(S.scene, FIT[S.scene]()); return fitCache.get(S.scene); };
  function fitTo(area, W, H) {
    const { R, U } = camAxes();
    // Project the sphere as a disc, including the arcs and the pole markers.
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    if (S.scene === 'coch') {
      x1 = y1 = CO.R * 1.12;
      x0 = y0 = -x1;
    }
    for (const p of fitPts()) { const x = v3.dot(p, R), y = v3.dot(p, U); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const px = 0.03 * (x1 - x0), py = 0.03 * (y1 - y0);
    const unit = Math.max(16, Math.min(area.w / (x1 - x0 + 2 * px), area.h / (y1 - y0 + 2 * py)));
    const u = unit * (sc.cam.zoom || 1);
    options.radius = unit / Math.max(1, Math.min(W, H));
    options.cx = (area.x + area.w / 2 - u * (x0 + x1) / 2) / Math.max(1, W);
    options.cy = (area.y + area.h / 2 + u * (y0 + y1) / 2) / Math.max(1, H);
    return unit;
  }
  const DRAW = { tower: drawTower, coch: drawCoch, galois: drawGalois, yilin: drawYilin, staudt: drawStaudt };
  const ANCHOR = { tower: towerAnchor, coch: cochAnchor, galois: galoisAnchor, yilin: yilinAnchor, staudt: staudtAnchor };

  let FRAME = null, FITTED = null, dragging = null;
  function drawStage() {
    const W = stageEl.clientWidth, H = stageEl.clientHeight, thumb = TRV.thumbMode;
    const huds = thumb ? [] : hudBoxes();
    const area = thumb ? { x: 24, y: 24, w: W - 48, h: H - 48 } : safeRect(W, H, huds);
    if (!dragging || !FITTED) { FITTED = { area }; fitTo(area, W, H); }
    OBST = huds.slice(); BOUNDS = { x: 6, y: 6, w: W - 12, h: H - 12 }; LB = [];
    const tags = [];
    const at = (p, html, cls, pri, dir, near) => { if (!thumb) tags.push({ p, html, cls, pri, dir, near }); };
    sc.begin();
    const anchor = DRAW[S.scene](at);
    sc.end();
    const hq = anchor && !thumb ? sc.p(anchor) : null;
    if (hq) OBST.push({ x: hq[0] - 18, y: hq[1] - 18, w: 36, h: 36 });
    placeHandle(hq);
    if (!thumb) {
      const { x, y, w, h } = FITTED.area;
      const cen = [x + w / 2, y + h / 2];
      tags.forEach((t, k) => {
        const q = sc.p(t.p), dir = t.dir ? [t.dir[0], t.dir[1]] : [q[0] - cen[0] || 0.01, q[1] - cen[1] || -1];
        LB.push({ key: `t${k}`, q, html: t.html, cls: t.cls, pri: t.pri || 0, dir, r: 10, near: !!t.near });
      });
      placeLabels();
    } else PLACED = [];
    FRAME = { W, H, area: FITTED.area, handle: hq ? { x: hq[0], y: hq[1] } : null, unit: sc.unit, cx: sc.cx, cy: sc.cy, faces: sc.faces };
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => ANCHOR[S.scene](lam);
  function placeHandle(q) {
    const show = !!q && !TRV.still;
    handle.hidden = !show;
    if (!show) return;
    handle.style.left = `${q[0].toFixed(1)}px`; handle.style.top = `${q[1].toFixed(1)}px`;
  }
  function pointerXY(ev) { const b = stageEl.getBoundingClientRect(); return [ev.clientX - b.left - stageEl.clientLeft, ev.clientY - b.top - stageEl.clientTop]; }
  function valueAtPoint(x, y) {
    let best = S.lam, bd = Infinity;
    for (let k = 0; k <= 200; k++) { const q = sc.p(anchorAt(k / 200)), dd = Math.hypot(q[0] - x, q[1] - y); if (dd < bd - 1e-9) { bd = dd; best = k / 200; } }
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
    const [px, py] = pointerXY(ev), qa = sc.p(anchorAt(S.lam));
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
  // a click (no drag) picks: a pole or an arc (cochains), an element (Galois ruler), a column (Choi field)
  let downAt = null;
  stageEl.addEventListener('pointerdown', (ev) => { downAt = ev.target.closest('button, a, input, .chip') ? null : [ev.clientX, ev.clientY, ev.pointerId]; });
  stageEl.addEventListener('pointerup', (ev) => {
    const d = downAt; downAt = null;
    if (!d || TRV.still || d[2] !== ev.pointerId || Math.hypot(ev.clientX - d[0], ev.clientY - d[1]) > 4) return;
    if (S.scene === 'coch') {
      const kp = sc.nearest(ev, POLE_V.map((_, i) => polePos(i)), 16);
      if (kp >= 0 && S.cmode === 'd0') { setF(S.f ^ (1 << kp)); return; }
      const ka = sc.nearest(ev, EDGES.map((_, j) => arcMid(j)), 16);
      if (ka >= 0) { if (S.cmode !== 'e') setKey('cmode', 'e'); setE(S.e ^ (1 << ka)); }
    } else if (S.scene === 'galois') {
      const ry = GA.c[1] - GA.E / 2 - 0.12, k = sc.nearest(ev, R16.map((m) => [gaCoord(0, gaIdx(m)), ry, 0.04]), 12);
      if (k >= 0) setNib(k);
    } else if (S.scene === 'yilin') {
      const lam = clamp(S.lam, 0, 1), list = [];
      for (const wIn of W64) for (const wOut of W64) list.push(yiTop(wIn, wOut, lam));
      const k = sc.nearest(ev, list, 9);
      if (k >= 0) setPair(Math.floor(k / 64), k % 64);
    }
  });

  /* ---------- HUD, legend, readouts ---------- */
  const LEGENDS = {
    tower: (phys) => (S.tmode === 'octal'
      ? [['vi', L('二进制 · 经典', 'binary · classical')], ['cy', L('四进制', 'quaternary')], ['mg', '[8, 16)³ = 512'], ['dm', '3584 = 64 × 56']]
      : [['vi', phys ? L('果 · 经典 8', 'effect · classical 8') : L('经典 8 → 8', 'classical 8 → 8')], ['cy', phys ? L('因 · 56 → 8', 'cause · 56 → 8') : '56 → 8'], ['mg', '8 → 56'], ['dm', '56 → 56']]),
    coch: () => (S.cmode === 'd0'
      ? [['vi', 'f = 1'], ['cy', 'd₀f = 1'], ['dm', L('0 · 面通量 0', '0 · face flux 0')]]
      : [['vi', L('势 g（e 正合时）', 'potential g (e exact)')], ['mg', L('e = 1 · d₁e = 1', 'e = 1 · d₁e = 1')], ['dm', '0']]),
    galois: (phys) => [['vi', phys ? L('二进制 𝔽₂³', 'binary 𝔽₂³') : '𝔽₂³ · z² + z = 0'], ['cy', phys ? L('四进制 𝔽₄³', 'quaternary 𝔽₄³') : '𝔽₄³ · z⁴ + z = 0'], ['dm', '𝔽₁₆³']],
    yilin: (phys) => [['vi', phys ? L('经典因果门', 'classical gates') : '8 → 8 · 64'], ['cy', phys ? L('去相干', 'decoherence') : '56 → 8 · 448'], ['mg', phys ? L('设 X 创生', 'posit-X creation') : '8 → 56 · 448'], ['dm', phys ? L('幺正海', 'unitary sea') : '56 → 56 · 3136']],
    staudt: () => [['mg', L('输出位 w_out', 'output bits w_out')], ['cy', L('输入位 w_in', 'input bits w_in')], ['vi', L('锁 · 素数柱', 'lock · prime pillars')], ['dm', L('16 个各向同性态', '16 isotropic states')]]
  };
  const fmtProg = (t) => { const v = clamp(t, 0, 1); if (v === 0 || v === 1) return fix(v, 2); const two = fix(v, 2); return two === '0.00' || two === '1.00' ? fix(v, 3) : two; };
  const SECTOR_NAME = { cc: ['8 → 8 经典因果门', '8 → 8 classical causal gate'], qc: ['56 → 8 去相干漏斗', '56 → 8 decoherence funnel'], cq: ['8 → 56 设 X 创生通道', '8 → 56 posit-X creation channel'], qq: ['56 → 56 超椅幺正海', '56 → 56 superchair unitary sea'] };
  const SECTOR_COUNT = { cc: 64, qc: 448, cq: 448, qq: 3136 };
  const linesText = (li) => li.slice().reverse().map((l) => `${l.value}`).join(' ');
  function hudText() {
    const phys = S.lens === 'phys', lam = clamp(S.lam, 0, 1);
    let big, sub2;
    if (S.scene === 'tower') {
      big = S.tmode === 'octal' ? '8³ = 512 = 8 × 64 · 4096 = 8 × 512 = 64²' : 'bₖ₊₁ = bₖ² · (2³, 4³, 16³) = (8, 64, 4096)';
      sub2 = phys ? L('果（经典余数）→ 因（两端相干振幅）→ 变（超算符本身）；η³ ≡ 0 让塔停在第三层', 'effect (classical remainder) → cause (two-ended amplitude) → change (the superoperator itself); η³ ≡ 0 stops the tower at the third tier')
        : S.tmode === 'octal' ? L('每轴 3 位不能平分成输入数位与输出数位：512 只是右矢 × 算符的半步；4096 − 512 = 3584 = 64 × 56', '3 bits per axis cannot split into an input digit and an output digit: 512 is only the ket × operator half step; 4096 − 512 = 3584 = 64 × 56')
          : L(`位数 3 → 6 → 12；已长出 ${towerCount(lam)} / 4168 格；kappaJetAt(1) = ⟨1/2, −1/2, 1/4⟩，η³ = 0`, `bits 3 → 6 → 12; ${towerCount(lam)} of 4168 cells grown; kappaJetAt(1) = ⟨1/2, −1/2, 1/4⟩, η³ = 0`);
      sub2 += lamNote(lam, '只有二进制的第一格', 'only the first binary cell');
    } else if (S.scene === 'coch') {
      const A = cochainOctAudit();
      big = S.cmode === 'd0' ? `d₀f = ${A.d0fBits} · d₁(d₀f) = ${bin(A.d1d0f, 8)}` : `e = ${A.eBits} · d₁e = ${A.d1eBits}`;
      sub2 = phys ? L('主轴给经典取向，极点给势，圆弧给跃迁；正合的部分是规范，剩下的是卦限面上的曲率', 'the axes give classical orientations, the poles potentials, the arcs transitions; the exact part is gauge and what is left is curvature on the octant faces')
        : S.cmode === 'd0' ? L(`f = ${A.fBits}（+x … −z 由低到高）· 2¹² = 2⁵ × 2⁷ = 32 × 128`, `f = ${A.fBits} (+x … −z from low to high) · 2¹² = 2⁵ × 2⁷ = 32 × 128`)
          : A.exact ? L(`e 正合：e = d₀g，g = ${A.potentialBits}`, `e is exact: e = d₀g with g = ${A.potentialBits}`) : L(`e 有面通量：${popc(A.d1e)} 个卦限面（偶数），不是任何 d₀g`, `e has face flux on ${popc(A.d1e)} octant faces (an even number) and is no d₀g`);
      sub2 += lamNote(lam, '只有 3 根主轴', 'only the 3 axes');
    } else if (S.scene === 'galois') {
      const cut = cutOf(lam), n = galoisCount(lam);
      big = `𝔽₁₆³ ⊃ 𝔽₄³ ⊃ 𝔽₂³ · ${n === 4096 || n === 64 || n === 8 ? n : `≈ ${n}`}`;
      sub2 = phys ? L('先切出四进制世界算符的 64 个下标，再切出二进制经典核的 8 个', 'first cut out the 64 indices of the quaternary world operator, then the 8 of the binary classical core')
        : S.gmap === 'b4' ? L('𝓑₄ 把 {0, 1, 6, 7} 送到 {0, 15, 5, 10} = {5q}：q_out = q_in 的驻定半字节', '𝓑₄ sends {0, 1, 6, 7} to {0, 15, 5, 10} = {5q}: the stationary nibbles with q_out = q_in')
          : L(`ζ⁴ = ζ + 1；z⁴ + z = 0 ⟺ m ∈ {0, 1, 6, 7}，z² + z = 0 ⟺ m ∈ {0, 1}；切割 ${fix(cut, 2)} / 2`, `ζ⁴ = ζ + 1; z⁴ + z = 0 ⟺ m ∈ {0, 1, 6, 7}, z² + z = 0 ⟺ m ∈ {0, 1}; cut ${fix(cut, 2)} / 2`);
      sub2 += lamNote(lam, '环境 𝔽₁₆³ 全部 4096 格', 'the whole ambient 𝔽₁₆³, 4096 cells');
    } else if (S.scene === 'yilin') {
      const I = pairInfo(S.win, S.wout);
      big = `(8 + 56)² = 64 + 448 + 448 + 3136 · (${S.win}, ${S.wout}) ∈ ${I.sector === 'cc' ? '8 → 8' : I.sector === 'qc' ? '56 → 8' : I.sector === 'cq' ? '8 → 56' : '56 → 56'}`;
      sub2 = `${L('六爻（上 → 初）', 'six lines (top → bottom)')} ${linesText(I.lines)} · ${L('动爻', 'moving')} ${I.movingLines} · ${L('半字节', 'nibbles')} ${I.nibbleHex.slice().reverse().join(' ')}`;
      if (phys) sub2 = `${L(SECTOR_NAME[I.sector][0], SECTOR_NAME[I.sector][1])} · ${sub2}`;
      sub2 += lamNote(lam, '尚未显现', 'nothing revealed yet');
    } else {
      const p = Tpair(S.wout, S.win), a = Taxis(S.wout, S.win);
      big = p === a ? `T_pair = T_axis = ${hex3(a)} = ${a}` : `T_pair = ${hex3(p)} ≠ T_axis = ${hex3(a)}`;
      sub2 = a === 2730 && p === a ? (phys ? L('“现在到现在”：两种读法同落一处，2730 = 42 × 65 = 2 · 3 · 5 · 7 · 13 = den(B₁₂)', '“now to now”: both readings land on one place, 2730 = 42 × 65 = 2 · 3 · 5 · 7 · 13 = den(B₁₂)') : '2730 = 42 × 65 = 2 · 3 · 5 · 7 · 13 = den(B₁₂) · B₁₂ = −691/2730')
        : L(`τ 把 12 位 (b₁₁, …, b₀) 改排成 (b₁₁, b₁₀, b₅, b₄, b₉, b₈, b₃, b₂, b₇, b₆, b₁, b₀)`, `τ rearranges the 12 bits (b₁₁, …, b₀) into (b₁₁, b₁₀, b₅, b₄, b₉, b₈, b₃, b₂, b₇, b₆, b₁, b₀)`);
      sub2 += lamNote(lam, '位还在上排', 'the bits are still on the top row');
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene](phys).map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    tower: ['三层态数', 'States of the three tiers'],
    coch: ['1 上链的分解', 'Split of the 1-cochains'],
    galois: ['切割后的存活数', 'Survivors of the cut'],
    yilin: ['选中转移所在的通道', 'Channel of the selected transition'],
    staudt: ['两种 12 位编码', 'The two 12-bit encodings']
  };
  const NOTES_RO = {
    tower: ['数基、立方、位数、Herm₆₄ 与保迹自由度、Cl(1, 3) 的维数用整数算出；kappaJetAt(1) 与 η³ 在 ℚ[η]/(η³) 中用 BigInt 分数算出；第三层 4096 格的四通道着色逐格计数。生长动画与台阶摆法是画法（MODEL）。', 'Radices, cubes, bits, Herm₆₄ with its trace-preserving freedom and the dimension of Cl(1, 3) are integers; kappaJetAt(1) and η³ in ℚ[η]/(η³) are exact BigInt fractions; the four-channel colouring of the 4096 tier-3 cells is counted cell by cell. The growing animation and the staircase are a drawing choice (MODEL).'],
    coch: ['d₀ 与 d₁ 用 12 位与 8 位整数掩码算出；秩用 𝔽₂ 上的消元；全部 64 个 f 与 4096 个 e 逐个枚举，核对 im d₀ = 32、ker d₁ = im d₀、128 个通量类每类 32 个、d₁ ∘ d₀ = 0 与每个大圆上 d₀f 之和为零。球、圆弧与面片是画法（MODEL）。', 'd₀ and d₁ are 12-bit and 8-bit integer masks; ranks come from elimination over 𝔽₂; all 64 f and all 4096 e are enumerated to check im d₀ = 32, ker d₁ = im d₀, 128 flux classes of 32 each, d₁ ∘ d₀ = 0 and that d₀f adds up to zero around every great circle. The sphere, arcs and face patches are a drawing choice (MODEL).'],
    galois: ['𝔽₁₆ 的乘法是对 ζ⁴ + ζ + 1 取余的无进位乘法；z¹⁶ + z、z⁴ + z、z² + z 的根逐个元核对；𝓑₄ 与 𝓑₄⁻¹ 在 16 个半字节上核对双边逆与 𝔽₂ 线性（256 对）。中间切割值的收缩是画法（MODEL）。', 'Multiplication in 𝔽₁₆ is carry-less multiplication reduced by ζ⁴ + ζ + 1; the roots of z¹⁶ + z, z⁴ + z and z² + z are checked element by element; 𝓑₄ and 𝓑₄⁻¹ are checked to be two-sided inverses on the 16 nibbles and 𝔽₂-linear on all 256 pairs. The shrinking at intermediate cuts is a drawing choice (MODEL).'],
    yilin: ['四通道计数、份额、单轴半字节分类与六爻解码对全部 4096 对逐个算出；六爻串恰有 4096 种，动爻数的分布是 64 · C(6, j)。按 8 | 56 排序的柱阵与显现顺序是画法（MODEL）。', 'The four channel counts, their shares, the single-axis nibble classes and the six-line decoder are computed for all 4096 pairs; the six-line words take exactly 4096 forms, and the number of moving lines is distributed as 64 · C(6, j). The 8 | 56 ordering of the column field and the order of revealing are a drawing choice (MODEL).'],
    staudt: ['T_pair、T_axis 与 τ 在全部 4096 对上逐个核对；12 的因子、素数筛与乘积用整数，B₀ … B₁₂ 用 BigInt 分数递推，核对 den(B₁₂) = 2730 与 B₁₂ + Σ1/p 为整数。导线、位流与素数柱是画法（MODEL）。', 'T_pair, T_axis and τ are checked on all 4096 pairs; the divisors of 12, the prime test and the product are integers, and B₀ … B₁₂ come from the BigInt recurrence, checking den(B₁₂) = 2730 and that B₁₂ + Σ1/p is an integer. The wires, the bit flow and the prime pillars are a drawing choice (MODEL).']
  };
  const FORMULA = {
    tower: 'bₖ₊₁ = bₖ² · (8, 64, 4096) · ℚ[η]/(η³): a₀ + a₁η + a₂η², η³ ≡ 0',
    coch: '6 − 12 + 8 = 2 · 2¹² = 2⁵ × 2⁷ · d₁ ∘ d₀ = 0',
    galois: '𝔽₁₆ = 𝔽₂[ζ]/(ζ⁴ + ζ + 1) · z⁴ + z = 0 → {0, 1, 6, 7} · 𝓑₄ → {0, 15, 5, 10}',
    yilin: '(8 + 56)² = 64 + 448 + 448 + 3136 · h = 4q_out + q_in · {6, 7, 8, 9}⁶',
    staudt: 'T_axis = τ(T_pair) · T(42, 42) = 0xAAA = 2730 = den(B₁₂)'
  };
  const CTL_NOTES = {
    tower: ['λ 让三层晶格依次长出，最后盖上 η³ ≡ 0。右上角在平方塔与八进制对照之间切换。', 'λ grows the three lattices in turn and finally lays the lid η³ ≡ 0. Top right, switch between the squaring tower and the octal comparison.'],
    coch: ['λ 依次显出主轴、极点与圆弧。点极点改 f（d₀f 模式），点圆弧改 e（e 模式）；也可拖下面的两个掩码滑块。', 'λ reveals the axes, the poles and the arcs in turn. Click a pole to change f (d₀f mode) or an arc to change e (e mode), or drag the two mask sliders below.'],
    galois: ['λ 是切割：0 是 𝔽₁₆³，1/2 是 𝔽₄³，1 是 𝔽₂³。右上角选按掩码或按 𝓑₄ 排列；点前沿的刻度或拖滑块选一个元 m。', 'λ is the cut: 0 is 𝔽₁₆³, 1/2 is 𝔽₄³ and 1 is 𝔽₂³. Top right, arrange by mask or by 𝓑₄; click the front ruler or drag the slider to select an element m.'],
    yilin: ['λ 依次显出四条通道。右上角筛选通道；点一根柱或拖两个滑块选 (w_in, w_out)。', 'λ reveals the four channels in turn. Top right, filter a channel; click a column or drag the two sliders to choose (w_in, w_out).'],
    staudt: ['λ 让 12 个位顺着导线从 T_pair 落到 T_axis。右上角选五对之一，或拖两个滑块。', 'λ moves the 12 bits down the wires from T_pair to T_axis. Top right, pick one of five pairs, or drag the two sliders.']
  };
  const PILLS = {
    tower: () => (S.tmode === 'octal' ? '<strong>512</strong> · 4096' : '<strong>8 · 64 · 4096</strong>'),
    coch: () => '<strong>32 × 128</strong> = 4096',
    galois: () => '<strong>4096 → 64 → 8</strong>',
    yilin: () => `<strong>${SECTOR_COUNT[sectorPair(S.win, S.wout)]}</strong> / 4096`,
    staudt: () => `<strong>${hex3(Taxis(S.wout, S.win))}</strong>`
  };
  function drawText() {
    const lam = clamp(S.lam, 0, 1), T = radixTriadAudit(), C = cochainOctAudit(), N = nibbleInfo(S.nib), I = pairInfo(S.win, S.wout), E = dualEncodingAudit();
    $('roKeyLabel').textContent = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'tower') { key = `${T.cubes.join(' · ')}`; ksub = ` · b = (${T.radices.join(', ')}) · ${L('已长出', 'grown')} ${towerCount(lam)}`; }
    else if (S.scene === 'coch') { key = `${C.imD0Count} × ${C.fluxClasses} = ${C.imD0Count * C.fluxClasses}`; ksub = ` · rank d₀ = ${C.rankD0}, rank d₁ = ${C.rankD1} · d₁(d₀f) = 0 ${ok(C.d1d0f === 0)}`; }
    else if (S.scene === 'galois') { const n = galoisCount(lam); key = n === 4096 || n === 64 || n === 8 ? `${n}` : `≈ ${n}`; ksub = ` · ${L('切割', 'cut')} ${fix(cutOf(lam), 2)} · 4096 → 64 → 8`; }
    else if (S.scene === 'yilin') { key = L(SECTOR_NAME[I.sector][0], SECTOR_NAME[I.sector][1]); ksub = ` · ${SECTOR_COUNT[I.sector]} / 4096 = ${qstr(Q(SECTOR_COUNT[I.sector], 4096))} · ${L('已显现', 'revealed')} ${yilinVisible(lam)}`; }
    else { key = E.equal ? `${E.hexAxis} = ${E.Taxis}` : `${E.Tpair} ≠ ${E.Taxis}`; ksub = ` · τ ${ok(E.tauOk)} · ${L('同落对数', 'agreeing pairs')} ${E.agreeCount}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    $('roTier').innerHTML = `b = (${T.radices.join(', ')}) · bₖ³ = (${T.cubes.join(', ')}) · ${L('位', 'bits')} ${T.bits.join(' → ')} · 8³ = 512 = 8 × 64 · kappaJetAt(1) = ${T.jet.kappaJetAt1} ${ok(T.jet.kappaIsHalfMinusHalfQuarter)} · η³ = ${T.jet.eta3} ${ok(T.jet.eta3IsZero)} · Herm₆₄ ${T.herm64.realDim} − ${T.herm64.tpConstraints} = ${T.herm64.tpAffine} · dim Cl(1, 3) = ${T.cliffordCl13.grades.join(' + ')} = ${T.cliffordCl13.total} · ${L('轴循环不动', 'axis-cycle fixed')} (${T.axisCycleFixed.join(', ')})`;
    $('roCoch').innerHTML = `V − E + F = ${C.euler} · f = ${C.fBits} → d₀f = ${C.d0fBits} · d₁(d₀f) = ${bin(C.d1d0f, 8)} ${ok(C.d1d0f === 0)} · ${L('大圆环和', 'loop sums')} ${C.loopSums.join('')} · e = ${C.eBits} → d₁e = ${C.d1eBits}${C.exact ? ` · e = d₀g, g = ${C.potentialBits}` : ''} · ker d₀ = ${setStr(C.kerD0)} · |im d₀| = ${C.imD0Count} · ${C.fluxClasses} ${L('类', 'classes')} × ${C.fiberSizes.join('/')}`;
    $('roField').innerHTML = `m = ${N.m} = ${N.bits}₂ = ${N.poly} · m² = ${N.square} · m⁴ = ${N.fourth} · ${N.inF2 ? '∈ 𝔽₂' : N.inF4 ? '∈ 𝔽₄ \\ 𝔽₂' : '∉ 𝔽₄'} · 𝓑₄(m) = ${N.b4} = ${N.b4Hex} → (q_out, q_in) = (${N.qOut}, ${N.qIn}) · 𝓑₄⁻¹(${N.b4}) = ${N.back} ${ok(N.back === N.m)}`;
    const lineHtml = I.lines.slice().reverse().map((l) => `<span class="${l.moving ? (l.value === 6 ? 'cy' : 'mg') : (l.value === 7 ? 'vi' : 'dm')}">${l.value}</span>`).join(' ');
    $('roChan').innerHTML = `(w_in, w_out) = (${I.wIn} = ${I.inBase4}, ${I.wOut} = ${I.outBase4}) · ${L(SECTOR_NAME[I.sector][0], SECTOR_NAME[I.sector][1])} · h₂h₁h₀ = ${I.nibbleHex.slice().reverse().join(' ')} (${I.nibbleClasses.slice().reverse().join(' ')}) · ${L('六爻（上 → 初）', 'six lines (top → bottom)')} <span class="lines">${lineHtml}</span> · ${L('动爻', 'moving')} ${I.movingLines}`;
    $('roCode').innerHTML = `T_pair = 64 · ${E.wOut} + ${E.wIn} = ${E.Tpair} = ${E.hexPair} · T_axis = ${E.Taxis} = ${E.hexAxis} · τ(T_pair) = T_axis ${ok(E.tauOk)} · ${E.equal ? L('相等', 'equal') : L('不等', 'differ')} · 2730 = ${E.vonStaudt.primes.join(' · ')} = 42 × 65 · B₁₂ = ${E.vonStaudt.B12} · B₁₂ + Σ1/p = ${E.vonStaudt.plusInverses} · 0xAAA + 0x555 = 0xFFF ${ok(E.sumIs0xFFF)}`;
    $('roNote').textContent = L(...NOTES_RO[S.scene]);
    $('ctlNote').textContent = L(...CTL_NOTES[S.scene]);
    $('formula').innerHTML = FORMULA[S.scene];
    $('hint').textContent = L('拖琥珀圆环或时间轴改 λ；拖舞台转动视角', 'Drag the amber ring or the rail to change λ; drag the stage to orbit');
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = S.lens === 'phys' ? L('因—果—变读法', 'EFFECT–CAUSE–CHANGE') : L('整数与有限域透镜', 'INTEGER &amp; FIELD LENS');
  }
  function benches() {
    const T = radixTriadAudit(), C = cochBase(), G = galoisB4Audit(), Y = yilinChannelAudit(), D = codeBase();
    const zh = {
      tower: `(2, 4, 16) 自指平方 ${ok(T.squaring)}，(8, 64, 4096) ${ok(T.squareOfPrevious)}，kappaJetAt(1) = ${T.jet.kappaJetAt1} ${ok(T.jet.kappaIsHalfMinusHalfQuarter)}，η³ = 0 ${ok(T.jet.eta3IsZero)}，4032 = 63 × 64 ${ok(T.herm64.is63x64)}，不动 (${T.axisCycleFixed.join(', ')}) ${ok(T.fixedSquareLaw && T.fixedCellCount.squareLaw)}`,
      coch: `秩 ${C.rankD0} + ${C.rankD1} = 12 ${ok(C.rankD0 + C.rankD1 === 12)}，ker d₁ = im d₀ ${ok(C.kerD1EqualsImD0)}，${C.fluxClasses} × 32 ${ok(C.fiberSizes.length === 1 && C.fiberSizes[0] === 32)}，d₁ ∘ d₀ = 0 ${ok(C.d1d0Zero)}，环和为零 ${ok(C.loopsZero)}`,
      galois: `根 ${setStr(G.roots4)} 与 ${setStr(G.roots2)}，𝔽₄ 封闭 ${ok(G.f4Closed)}，𝓑₄ 双边逆 16/16 ${ok(G.twoSidedInverse)}、线性 ${ok(G.linear)}，像 ${setStr(G.roots4Image)} ${ok(G.stationary)}，${G.counts3D.join(' → ')}`,
      yilin: `${Y.counts.cc} + ${Y.counts.qc} + ${Y.counts.cq} + ${Y.counts.qq} = ${Y.total}，448 = 8³ − 4³ ${ok(Y.funnelIs512minus64)}，半字节 ${Y.nibbleClassSizes.join(' + ')}，六爻 ${Y.lineWords} 种 ${ok(Y.linesBijective)}，动爻 64 · C(6, j) ${ok(Y.movingIsBinomial)}`,
      staudt: `τ 在 4096 对上 ${ok(D.tauMapsPairToAxis)}，同落 ${D.agreeCount} 对，对角 ${setStr(D.diagonalAgree)}，(42, 42) → ${D.fixed4242.hex} = ${D.fixed4242.Taxis}，素数 ${setStr(D.vonStaudt.primes)} 乘积 ${D.vonStaudt.product}，B₁₂ = ${D.vonStaudt.B12} ${ok(D.vonStaudt.denIsProduct)}`
    };
    const en = {
      tower: `(2, 4, 16) squares itself ${ok(T.squaring)}, (8, 64, 4096) ${ok(T.squareOfPrevious)}, kappaJetAt(1) = ${T.jet.kappaJetAt1} ${ok(T.jet.kappaIsHalfMinusHalfQuarter)}, η³ = 0 ${ok(T.jet.eta3IsZero)}, 4032 = 63 × 64 ${ok(T.herm64.is63x64)}, fixed (${T.axisCycleFixed.join(', ')}) ${ok(T.fixedSquareLaw && T.fixedCellCount.squareLaw)}`,
      coch: `ranks ${C.rankD0} + ${C.rankD1} = 12 ${ok(C.rankD0 + C.rankD1 === 12)}, ker d₁ = im d₀ ${ok(C.kerD1EqualsImD0)}, ${C.fluxClasses} × 32 ${ok(C.fiberSizes.length === 1 && C.fiberSizes[0] === 32)}, d₁ ∘ d₀ = 0 ${ok(C.d1d0Zero)}, loop sums zero ${ok(C.loopsZero)}`,
      galois: `roots ${setStr(G.roots4)} and ${setStr(G.roots2)}, 𝔽₄ closed ${ok(G.f4Closed)}, 𝓑₄ two-sided inverse 16/16 ${ok(G.twoSidedInverse)}, linear ${ok(G.linear)}, image ${setStr(G.roots4Image)} ${ok(G.stationary)}, ${G.counts3D.join(' → ')}`,
      yilin: `${Y.counts.cc} + ${Y.counts.qc} + ${Y.counts.cq} + ${Y.counts.qq} = ${Y.total}, 448 = 8³ − 4³ ${ok(Y.funnelIs512minus64)}, nibbles ${Y.nibbleClassSizes.join(' + ')}, ${Y.lineWords} six-line words ${ok(Y.linesBijective)}, moving lines 64 · C(6, j) ${ok(Y.movingIsBinomial)}`,
      staudt: `τ on all 4096 pairs ${ok(D.tauMapsPairToAxis)}, ${D.agreeCount} agreeing pairs, diagonal ${setStr(D.diagonalAgree)}, (42, 42) → ${D.fixed4242.hex} = ${D.fixed4242.Taxis}, primes ${setStr(D.vonStaudt.primes)} with product ${D.vonStaudt.product}, B₁₂ = ${D.vonStaudt.B12} ${ok(D.vonStaudt.denIsProduct)}`
    };
    const t = TRV.lang() === 'en' ? en : zh;
    document.querySelectorAll('[data-bench]').forEach((el) => { const v = t[el.dataset.bench]; if (v && el.textContent !== v) el.textContent = v; });
  }

  /* ---------- the strip plot ---------- */
  const PLOTS = {
    tower: () => ['三层数基的位数 log₂(bₖ³)：3 → 6 → 12，第四层 24 被 η³ ≡ 0 挡住', 'Bits log₂(bₖ³) of the three radices: 3 → 6 → 12, with the fourth tier 24 held back by η³ ≡ 0'],
    coch: () => ['各层上链的位数：12 = 5（青，im d₀）+ 7（品红，面通量）', 'Bits of the cochains by stratum: 12 = 5 (cyan, im d₀) + 7 (magenta, face flux)'],
    galois: () => ['切割下的存活数 log₂：12 → 6 → 3（4096 → 64 → 8）', 'Survivors under the cut, log₂: 12 → 6 → 3 (4096 → 64 → 8)'],
    yilin: () => ['4096 个转移的四条通道：64、448、448、3136', 'The four channels of the 4096 transitions: 64, 448, 448, 3136'],
    staudt: () => ['对角转移 (w, w) 上的 T_pair = 65w（紫线）与 T_axis（青点）：只在 0、21、42、63 相遇', 'T_pair = 65w (violet line) and T_axis (cyan dots) on the diagonal transitions (w, w): they meet only at 0, 21, 42 and 63']
  };
  function drawPlot() {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sn = S.scene, lam = clamp(S.lam, 0, 1);
    $('plotTitle').innerHTML = L(...PLOTS[sn]());
    let meta = '';
    if (sn === 'tower') {
      const g = kit.plot(cv, { x: [0.3, 4.7], y: [0, 27], pad });
      g.axes({ yTicks: [0, 3, 6, 12, 24], xTicks: [[1, 'b = 2'], [2, 'b = 4'], [3, 'b = 16'], [4, 'b = 256']] });
      const cols = [P.violet, P.cyan, P.ink];
      [3, 6, 12].forEach((h, k) => g.rect(k + 1 - 0.28, 0, k + 1 + 0.28, h, cols[k], { alpha: 0.75 }));
      g.rect(4 - 0.28, 0, 4 + 0.28, 24, P.dim, { fill: false, stroke: P.dim, dash: [4, 4] });
      g.text(4, 25.5, 'η³ ≡ 0', P.ink, { align: 'center', size: 10 });
      if (S.tmode === 'octal') { g.rect(2.5 - 0.16, 0, 2.5 + 0.16, 9, P.magenta, { alpha: 0.5 }); g.text(2.5, 10.5, '8³ · 9', P.magenta, { align: 'center', size: 10 }); }
      meta = `${towerCount(lam)} / 4168`;
    } else if (sn === 'coch') {
      const g = kit.plot(cv, { x: [0.3, 3.7], y: [0, 13.5], pad });
      g.axes({ yTicks: [0, 3, 6, 12], xTicks: [[1, L('3 主轴', '3 axes')], [2, L('6 极点', '6 poles')], [3, L('12 圆弧', '12 arcs')]] });
      g.rect(0.72, 0, 1.28, 3, P.violet, { alpha: 0.75 }); g.rect(1.72, 0, 2.28, 6, P.cyan, { alpha: 0.5 });
      g.rect(2.72, 0, 3.28, 5, P.cyan, { alpha: 0.75 }); g.rect(2.72, 5, 3.28, 12, P.magenta, { alpha: 0.75 });
      g.text(3.36, 2.5, '5', P.cyan, { size: 10 }); g.text(3.36, 8.5, '7', P.magenta, { size: 10 });
      meta = `f = ${S.f} · e = ${S.e}`;
    } else if (sn === 'galois') {
      const g = kit.plot(cv, { x: [0, 2], y: [0, 13], pad });
      g.axes({ yTicks: [0, 3, 6, 12], xTicks: [[0, '𝔽₁₆'], [1, '𝔽₄'], [2, '𝔽₂']] });
      g.line([[0, 12], [1, 12], [1, 6], [2, 6], [2, 3]], P.ink, { width: 1.4 });
      const n = galoisCount(lam);
      g.dot(cutOf(lam), Math.log2(Math.max(1, n)), P.sigma, 4);
      meta = `${n}`;
    } else if (sn === 'yilin') {
      const g = kit.plot(cv, { x: [0, 4096], y: [0, 1], pad: [12, 12, 10, 22] });
      g.axes({ xTicks: [0, 64, 512, 960, 4096], frame: false });
      let x = 0;
      for (const s of SECTOR_KEYS) { const w = SECTOR_COUNT[s]; g.rect(x, 0.2, x + w, 0.8, ROLE_COL[SECTOR_ROLE[s]](), { alpha: yiShown(s) ? 0.8 : 0.2 }); x += w; }
      const s0 = sectorPair(S.win, S.wout); let xs = 0; for (const s of SECTOR_KEYS) { if (s === s0) break; xs += SECTOR_COUNT[s]; }
      g.rect(xs, 0.12, xs + SECTOR_COUNT[s0], 0.88, P.sigma, { fill: false, stroke: P.sigma, width: 1.5 });
      meta = `1/64 · 7/64 · 7/64 · 49/64`;
    } else {
      const g = kit.plot(cv, { x: [-1, 64], y: [0, 4200], pad: [40, 12, 10, 22] });
      g.axes({ yTicks: [0, 1365, 2730, 4095], xTicks: [0, 21, 42, 63] });
      g.line(W64.map((w) => [w, Tpair(w, w)]), P.violet, { width: 1.4 });
      for (const w of W64) g.dot(w, Taxis(w, w), P.cyan, 2);
      for (const w of [0, 21, 42, 63]) g.dot(w, Tpair(w, w), P.violet, 5, { ring: true });
      if (S.win === S.wout) g.dot(S.win, Taxis(S.wout, S.win), P.sigma, 4);
      meta = `(${S.win}, ${S.wout})`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const tauText = (t) => `λ ${fmtProg(t)} <small>/ 1</small>`;
  const fLam = kit.field($('lamField'), { fmt: fmtProg, onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const fWin = kit.field($('winField'), { fmt: (v) => `${Math.round(v)} = ${b4s(Math.round(v))}`, onInput: (v) => setPair(Math.round(v), S.wout) });
  const fWout = kit.field($('woutField'), { fmt: (v) => `${Math.round(v)} = ${b4s(Math.round(v))}`, onInput: (v) => setPair(S.win, Math.round(v)) });
  const fNib = kit.field($('nibField'), { fmt: (v) => `${Math.round(v)} = ${polyStr(Math.round(v))}`, onInput: (v) => setNib(Math.round(v)) });
  const fF = kit.field($('fField'), { fmt: (v) => `${Math.round(v)} = ${bin(Math.round(v), 6)}`, onInput: (v) => setF(Math.round(v)) });
  const fE = kit.field($('eField'), { fmt: (v) => `${Math.round(v)} = ${bin(Math.round(v), 12)}`, onInput: (v) => setE(Math.round(v)) });
  const fZoom = kit.field($('zoomField'), { fmt: (v) => `${fix(v, 2)}×`, onInput: (v) => { sc.cam.zoom = clamp(v, 0.6, 2.6); paint(); } });
  const paint = kit.painter(() => {
    P = TRV.palette;
    hudText(); TRV.hudFit();
    drawStage(); drawText(); drawPlot();
  }, [stageEl, $('plot')]);

  /* ---------- the rail: λ ---------- */
  const playBtn = $('playBtn');
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.12, step: 0.05, loop: true,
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
  function showGroup() {
    document.querySelectorAll('#choiceChips .grp').forEach((g) => { g.hidden = g.dataset.for !== S.scene; });
    document.querySelectorAll('#ctlPanel .field[data-for]').forEach((f) => { const k = f.dataset.for.split(/\s+/); f.hidden = !(k.includes('all') || k.includes(S.scene)); });
  }
  const press = (sel, attr, v) => document.querySelectorAll(sel).forEach((b) => { const p = String(b.dataset[attr] === v); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); });
  function syncChoiceButtons() {
    press('#sceneChips [data-scene]', 'scene', S.scene);
    press('#pairChips [data-pair]', 'pair', `${S.win},${S.wout}`);
    for (const k of Object.keys(KEYSETS)) press(`#${k}Chips [data-${k}]`, k, S[k]);
  }
  function syncFields() { fWin.set(S.win); fWout.set(S.wout); fNib.set(S.nib); fF.set(S.f); fE.set(S.e); }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'tower'; showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    syncChoiceButtons();
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'alg'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  const setKey = (k, v) => { S[k] = KEYSETS[k].includes(v) ? v : KEYSETS[k][0]; FITTED = null; syncChoiceButtons(); };
  const int = (v, lo, hi) => { const n = Math.round(Number(v)); return n >= lo && n <= hi ? n : null; };
  function setPair(wIn, wOut) { const a = int(wIn, 0, 63), b = int(wOut, 0, 63); if (a == null || b == null) return; S.win = a; S.wout = b; syncFields(); syncChoiceButtons(); paint(); }
  function setNib(m) { const v = int(m, 0, 15); if (v == null) return; S.nib = v; syncFields(); paint(); }
  function setF(f) { const v = int(f, 0, 63); if (v == null) return; S.f = v; syncFields(); paint(); }
  function setE(e) { const v = int(e, 0, 4095); if (v == null) return; S.e = v; syncFields(); paint(); }
  const pick = (k) => (v) => { stopBootPlay(); cards.mark(null); setKey(k, v); paint(); };
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  for (const k of Object.keys(KEYSETS)) kit.chips($(`${k}Chips`), k, pick(k));
  kit.chips($('pairChips'), 'pair', (v) => { stopBootPlay(); cards.mark(null); const [a, b] = String(v).split(',').map(Number); setPair(a, b); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'alg' ? 'phys' : 'alg'); });
  kit.keys({ l: () => setLens(S.lens === 'alg' ? 'phys' : 'alg') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'squaring-radix-triad-jet-cap': { scene: 'tower', tmode: 'grow', play: true, still: 'end' },
    'octahedral-3-6-12-cochains': { scene: 'coch', cmode: 'd0', f: 17, e: 1, play: true, still: 'end' },
    'galois-frobenius-b4-tower': { scene: 'galois', gmap: 'mask', nib: 6, play: true, still: 0.5 },
    'yilin-four-channels-4096': { scene: 'yilin', sector: 'all', win: 42, wout: 63, play: true, still: 'end' },
    'von-staudt-0xaaa-2730-lock': { scene: 'staudt', win: 42, wout: 42, play: true, still: 'end' }
  };
  const FIRST = 'squaring-radix-triad-jet-cap';
  const NOTES = {
    'squaring-radix-triad-jet-cap': ['§38.33 的模型表示（MODEL）。暗色台阶的高度与位数 3、6、12 成正比，每块晶格靠着暗色的角落围墙，墙上的刻线标出数位边界。λ 让台阶上的三块晶格依次长出：紫色的 2³ = 8 是二进制经典层（每轴 1 位，射流槽 a₀）；中间的 4³ = 64 里紫色的 8 个角是经典字、青色的 56 格是相干（每轴 2 位，a₁η）；右边的 16³ = 4096 按四条通道着色——紫 64、青 448、品红 448、暗色 3136（每轴 4 位，a₂η²）。墨色箭头写着 b ↦ b²。最后墨色的盖子 η³ ≡ 0 落下，盖上方的虚线立方 256³ 不再展开。右上角切到 8³ = 512：品红的角块 [8, 16)³ 只是右矢 × 算符的不对称半步，剩下的 3584 = 64 × 56。', 'A MODEL representation of §38.33. The dim steps are as high as the bits 3, 6 and 12, each lattice leans on a dim corner bin, and the rules on its walls mark the digit boundaries. λ grows the three lattices on the staircase in turn: the violet 2³ = 8 is the binary classical tier (1 bit per axis, jet slot a₀); in the middle 4³ = 64 the 8 violet corners are the classical words and the 56 cyan cells the coherence (2 bits per axis, a₁η); the right 16³ = 4096 is coloured by the four channels — violet 64, cyan 448, magenta 448, dim 3136 (4 bits per axis, a₂η²). The ink arrows read b ↦ b². Finally the ink lid η³ ≡ 0 comes down, and the dashed cube 256³ above it is never unfolded. Top right, switch to 8³ = 512: the magenta corner block [8, 16)³ is only the asymmetric ket × operator half step, leaving 3584 = 64 × 56.'],
    'octahedral-3-6-12-cochains': ['§38.33 的模型表示（MODEL）。λ 依次显出墨色的 3 根主轴（2³ = 8 种取向）、6 个极点（0 上链 f ∈ 𝔽₂⁶，紫色方块取值 1）与 12 段四分之一圆弧。青色粗弧是 d₀f = 1 的圆弧：恰好一端取 1。八个卦限面全是暗色——d₁(d₀f) = 0，沿每个大圆 d₀f 之和也为零。点极点改 f；点圆弧切到 e 模式，品红弧是自由 1 上链 e，品红面是它的通量 d₁e = 1，个数总是偶数；没有通量时页面解出势 g，使 e = d₀g。12 位 = 5 位规范 + 7 位通量，4096 = 32 × 128。', 'A MODEL representation of §38.33. λ reveals in turn the 3 ink axes (2³ = 8 orientations), the 6 poles (a 0-cochain f ∈ 𝔽₂⁶, violet cubes where it is 1) and the 12 quarter arcs. The thick cyan arcs are those with d₀f = 1: exactly one end is 1. All eight octant faces stay dim — d₁(d₀f) = 0, and d₀f adds up to zero around every great circle. Click a pole to change f; click an arc to switch to e mode, where magenta arcs are a free 1-cochain e and magenta faces its flux d₁e = 1, always an even number of them; without flux the page solves for a potential g with e = d₀g. 12 bits = 5 gauge bits + 7 flux bits, 4096 = 32 × 128.'],
    'galois-frobenius-b4-tower': ['§38.33 的模型表示（MODEL）。每根轴是 𝔽₁₆ = 𝔽₂[ζ]/(ζ⁴ + ζ + 1) 的 16 个元，三根轴给 4096 格。λ 是切割：到 1/2 时只剩每轴 z⁴ + z = 0 的根 {0, 1, 6, 7} = 𝔽₄，青色与紫色的 64 格；到 1 时只剩 z² + z = 0 的根 {0, 1} = 𝔽₂，紫色的 8 格。前沿的刻度按层着色，琥珀框是选中的元 m。右上角切到 𝓑₄(m)：同样的格子移到半字节 𝓑₄(m)，𝔽₄ 落在 {0, 5, 10, 15}——q_out = q_in 的驻定对角，𝔽₂ 落在 {0, 15}。', 'A MODEL representation of §38.33. Each axis holds the 16 elements of 𝔽₁₆ = 𝔽₂[ζ]/(ζ⁴ + ζ + 1), and three axes give 4096 cells. λ is the cut: at 1/2 only the roots {0, 1, 6, 7} = 𝔽₄ of z⁴ + z = 0 remain on each axis, the 64 cyan and violet cells; at 1 only the roots {0, 1} = 𝔽₂ of z² + z = 0, the 8 violet cells. The front ruler is coloured by layer, and the amber box is the selected element m. Top right, switch to 𝓑₄(m): the same cells move to the nibbles 𝓑₄(m), 𝔽₄ lands on {0, 5, 10, 15}, the stationary diagonal with q_out = q_in, and 𝔽₂ on {0, 15}.'],
    'yilin-four-channels-4096': ['§38.33 的模型表示（MODEL）。64 × 64 根柱是全部转移：列是原卦 w_in，行是之卦 w_out，两根轴都先排经典核的 8 个字、再排量子壳的 56 个。λ 依次升起紫色的 8 → 8 核（64）、青色的 56 → 8 去相干漏斗（448）、品红的 8 → 56 设 X 创生通道（448）与暗色的 56 → 56 幺正海（3136）。左边的 4 × 4 小板是单轴半字节 h = 4q_out + q_in，按同样四色平分成 4 + 4 + 4 + 4。琥珀框是选中的 (42, 63)：每轴 2 → 3，半字节 0xE，属于去相干漏斗；它的六爻由初到上是 6 6 6 7 7 7——三根低位爻由 0 变 1（6，动爻），三根高位爻保持 1（7），读数栏逐爻给出。右上角筛选通道，点柱换选择。', 'A MODEL representation of §38.33. The 64 × 64 columns are all transitions: columns are the original hexagram w_in and rows the transformed hexagram w_out, both axes listing the 8 words of the classical core first and then the 56 of the quantum shell. λ raises in turn the violet 8 → 8 core (64), the cyan 56 → 8 decoherence funnel (448), the magenta 8 → 56 posit-X creation channel (448) and the dim 56 → 56 unitary sea (3136). The 4 × 4 board on the left is the single-axis nibble h = 4q_out + q_in, split evenly into 4 + 4 + 4 + 4 by the same four colours. The amber box is the selected (42, 63): 2 → 3 on every axis, nibble 0xE, in the decoherence funnel; its six lines from the bottom up are 6 6 6 7 7 7 — the three low-bit lines move from 0 to 1 (6, moving) and the three high-bit lines stay at 1 (7), listed line by line in the readouts. Top right, filter a channel; click a column to change the selection.'],
    'von-staudt-0xaaa-2730-lock': ['§38.33 的模型表示（MODEL）。上排是 T_pair = 64w_out + w_in 的 12 位（品红是 w_out 的位、青色是 w_in 的位，凸起表示 1），下排是 T_axis 的 12 位，每 4 位一个轴的半字节 h = 4q_out + q_in。12 根导线就是置换 τ；λ 让每个位顺着导线落下。“42 到 42”每轴都是数位 2，半字节 0xA，两排完全相同，紫色框锁住：0xAAA = 2730 = 42 × 65。左边五根紫色素数柱 2、3、5、7、13 是 12 的因子加 1 后的全部素数，乘积 2730 = den(B₁₂)；右边一列是 16 个各向同性不动态 0x000 … 0xFFF。右上角换到 (42, 21)：两排不同，框打开。', 'A MODEL representation of §38.33. The top row is the 12 bits of T_pair = 64w_out + w_in (magenta for the bits of w_out, cyan for those of w_in, raised for 1), the bottom row the 12 bits of T_axis, 4 bits per axis nibble h = 4q_out + q_in. The 12 wires are the permutation τ; λ moves every bit down its wire. In “42 to 42” every axis carries the digit 2 and the nibble 0xA, the two rows are identical and the violet frame locks: 0xAAA = 2730 = 42 × 65. The five violet prime pillars on the left, 2, 3, 5, 7 and 13, are all the primes that are a divisor of 12 plus 1, with product 2730 = den(B₁₂); the column on the right is the 16 isotropic fixed states 0x000 … 0xFFF. Top right, switch to (42, 21): the rows differ and the frame opens.']
  };
  // Each cited figure note describes its opening frame.
  const FIGURE_NOTES = {
    'squaring-radix-triad-jet-cap': ['MODEL（初始画面）：三层晶格 8、64、4096 都已长出，墨色盖子 η³ ≡ 0 挡住虚线的 256³。', 'MODEL (opening frame): the three lattices 8, 64 and 4096 have grown, and the ink lid η³ ≡ 0 holds back the dashed 256³.'],
    'octahedral-3-6-12-cochains': ['MODEL（初始画面）：f 在 +x 与 +z 取 1，青色弧是 d₀f，八个卦限面没有通量。', 'MODEL (opening frame): f is 1 at +x and +z, the cyan arcs are d₀f, and the eight octant faces carry no flux.'],
    'galois-frobenius-b4-tower': ['MODEL（初始画面）：切割停在 𝔽₄³，每轴只剩掩码 0、1、6、7，共 64 格。', 'MODEL (opening frame): the cut stops at 𝔽₄³, with only the masks 0, 1, 6 and 7 left on each axis, 64 cells in all.'],
    'yilin-four-channels-4096': ['MODEL（初始画面）：四条通道 64、448、448、3136 都已升起，琥珀框是去相干漏斗里的 (42, 63)。', 'MODEL (opening frame): all four channels 64, 448, 448 and 3136 have risen, and the amber box is (42, 63) in the decoherence funnel.'],
    'von-staudt-0xaaa-2730-lock': ['MODEL（初始画面）：“42 到 42”的两排 12 位相同，紫框锁住 0xAAA = 2730。', 'MODEL (opening frame): the two 12-bit rows of “42 to 42” are identical, and the violet frame locks 0xAAA = 2730.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    for (const k of Object.keys(KEYSETS)) if (p[k] != null) setKey(k, p[k]);
    if (p.win != null) S.win = p.win;
    if (p.wout != null) S.wout = p.wout;
    if (p.nib != null) S.nib = p.nib;
    if (p.f != null) S.f = p.f;
    if (p.e != null) S.e = p.e;
    syncFields(); syncChoiceButtons();
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.33 的模型表示，MODEL）：换场景，切透镜，拉 λ，拖琥珀圆环；点极点或圆弧改上链，点刻度选 𝔽₁₆ 的元，点柱选转移，或用右上角的按钮选五对之一。随时可以再选一张卡。', 'Free play (a MODEL representation of §38.33): switch the scene and the lens, pull λ, drag the amber ring; click a pole or an arc to change the cochains, the ruler to select an element of 𝔽₁₆, a column to select a transition, or the buttons at the top right to pick one of five pairs. Pick a card again at any time.']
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
  function liveCounts() {
    const lam = clamp(S.lam, 0, 1);
    if (S.scene === 'tower') return { grown: towerCount(lam), total: 8 + 64 + 4096 };
    if (S.scene === 'galois') return { survivors: galoisCount(lam), cut: cutOf(lam) };
    if (S.scene === 'yilin') return { revealed: yilinVisible(lam) };
    if (S.scene === 'coch') return Object.assign({ phases: COCH_PH(lam) });
    return { beadT: lam };
  }
  const stateNow = () => ({
    preset: cards.current, scene: S.scene, lens: S.lens, lang: TRV.lang(), lambda: S.lam, t: clock.t, playing: clock.playing, zoom: sc.cam.zoom,
    tmode: S.tmode, cmode: S.cmode, gmap: S.gmap, sector: S.sector, win: S.win, wout: S.wout, nib: S.nib, f: S.f, e: S.e
  });
  const readState = () => clone(Object.assign(stateNow(), {
    live: liveCounts(), pair: pairInfo(S.win, S.wout), element: nibbleInfo(S.nib),
    encodings: { Tpair: Tpair(S.wout, S.win), Taxis: Taxis(S.wout, S.win), hexPair: hex3(Tpair(S.wout, S.win)), hexAxis: hex3(Taxis(S.wout, S.win)) },
    cochain: { f: S.f, e: S.e, d0f: d0(S.f), d1e: d1(S.e) },
    camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME,
    model: 'MODEL representation of §38.33'
  }));
  /** Apply a patch as a reader would with the controls (leaves the card, pauses the clock). */
  function applyParams(o) {
    o = o || {};
    leave();
    if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
    if (o.lens != null) setLens(o.lens, true);
    for (const k of Object.keys(KEYSETS)) if (o[k] != null) setKey(k, o[k]);
    if (o.pair != null) { const [a, b] = String(o.pair).split(',').map(Number); if (int(a, 0, 63) != null && int(b, 0, 63) != null) { S.win = a; S.wout = b; } }
    if (o.win != null && int(o.win, 0, 63) != null) S.win = int(o.win, 0, 63);
    if (o.wout != null && int(o.wout, 0, 63) != null) S.wout = int(o.wout, 0, 63);
    if (o.nib != null && int(o.nib, 0, 15) != null) S.nib = int(o.nib, 0, 15);
    if (o.f != null && int(o.f, 0, 63) != null) S.f = int(o.f, 0, 63);
    if (o.e != null && int(o.e, 0, 4095) != null) S.e = int(o.e, 0, 4095);
    if (o.zoom != null) sc.cam.zoom = clamp(Number(o.zoom), 0.6, 2.6);
    syncFields(); syncChoiceButtons();
    if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
    paint.now();
    return readState();
  }
  const API = Object.freeze({
    get state() { return readState(); },
    getState() { return readState(); },
    presets: Object.freeze(Object.keys(PRESETS)),
    /** Open a card as a reader would. */
    setPreset(id) { if (!PRESETS[id]) return null; cards.pick(id); paint.now(); return readState(); },
    /** Switch the page language ('zh' | 'en'). */
    setLang(lang) { if (lang === 'zh' || lang === 'en') TRV.setLang(lang); paint.now(); return readState(); },
    /** Set scene, lens, λ, choices (tmode, cmode, gmap, sector), pair or win/wout, nib, f, e, zoom. */
    setParams: applyParams,
    setState: applyParams,
    /** Radices, cubes, the jet ring ℚ[η]/(η³), octal half step, Herm₆₄, Cl(1, 3), axis-cycle fixed counts, tier-3 sectors. */
    radixTriadAudit: () => clone(radixTriadAudit()),
    /** d₀f, d₁(d₀f), d₁e, the potential, ranks and the enumeration of all 64 f and 4096 e (defaults: the current f, e). */
    cochainOctAudit: (fMask, eMask) => clone(cochainOctAudit(fMask, eMask)),
    /** 𝔽₁₆ arithmetic, the Frobenius roots, 𝓑₄ and its two-sided inverse on all 16 nibbles. */
    galoisB4Audit: () => clone(galoisB4Audit()),
    /** The four channel counts, nibble classes, the six-line decoder bijection and the moving-line histogram. */
    yilinChannelAudit: () => clone(yilinChannelAudit()),
    /** T_pair, T_axis, τ, inverses, agreement and the Von Staudt lock for (w_in, w_out) (defaults: the current pair). */
    dualEncodingAudit: (wIn, wOut) => clone(dualEncodingAudit(wIn, wOut)),
    /** Everything about one pair (sector, nibbles, six lines) and one element of 𝔽₁₆. */
    pairInfo: (wIn, wOut) => clone(pairInfo(Math.round(Number(wIn)) & 63, Math.round(Number(wOut)) & 63)),
    nibbleInfo: (m) => clone(nibbleInfo(Math.round(Number(m)) & 15)),
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ. */
    anchorPoint(lam) { return this.project(anchorAt(lam == null ? S.lam : lam)); },
    /** Viewport coordinates of a pole (0..5), an arc midpoint (0..11) or a Choi column (w_in, w_out) in the current frame. */
    polePoint(i) { return this.project(polePos(Math.round(Number(i)) % 6)); },
    arcPoint(j) { return this.project(arcMid(Math.round(Number(j)) % 12)); },
    columnPoint(wIn, wOut) { return this.project(yiTop(Math.round(Number(wIn)) & 63, Math.round(Number(wOut)) & 63, S.lam)); },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; }
  });
  window.__VIZ_API__ = API;
  window.__TRIAD_4096_LAB__ = API;
  window.TRV_THUMB = () => { cards.pick(FIRST); clock.pause(); clock.set(1); sc.view([VIEWS.tower[0], VIEWS.tower[1], 1], 0); paint.now(); };
  showGroup();
  syncFields();
  syncChoiceButtons();
  cards.pick(cards.initial(FIRST));
  booting = false;
})();
