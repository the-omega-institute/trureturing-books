/* OMEGA//PAST-FUTURE · 过去即定义、未来即量子 · The past as definition, the future as quantum (§38.23, MODEL)
   One rail λ ∈ [0, 1] and one choice per scene drive five scenes drawn as lit solids (kit.solid), all of them a
   MODEL representation of §38.23, not a standalone physical or kernel theorem:
     hourglass  the Noetherian hourglass on the Boolean ring R₆₄ = 𝔽₂^{Ω₆₄}: the 64 states ω = Σ b_j 2^j sit in a
                4 × 4 × 4 octant lattice in the upper chamber (cyan while they are permitted continuations U_τ),
                the past defining ideal ℐ_τ = (c₁, …, c_τ) settles as magenta slabs in the lower chamber, the violet
                waist ring is the Now (÷) and a violet ring marks the minimal stabilization step τ_*. τ = λ · n
                (Step / Reset); choice: Example A (τ_* = 3), Example B (τ_* = 6), B with the inconsistent ninth cut
                B₀ − 1, or the non-Noetherian chain (X₁) ⊊ (X₁, X₂) ⊊ ⋯ in ℚ[X₁, X₂, …].
     order      the slice w = 0 of ℤ⁴: the admission planes ⟨h, q⟩ = 0 of the histories h_AB = e_A e_B (cyan) and
                h_BA = e_B e_A (magenta), the history switched on as h(λ) = (1 − λ) e_X + λ e_X e_Y, and the probe
                q_cand = (0, 0, −1, +1): admitted by A → B (0), blocked by B → A (−2).
     ledger     the 8 × 8 world operator Ω(ψ, η) = (1 − η) ψψᵀ/N² + η diag(ψ_i²/N²): 8 violet diagonal record
                pillars, 56 cyan coherent bridges (height |Ω_ij|) with magenta caps for the folded part, and a ledger
                column S_Past + P_Future ≡ 1 (λ = η; choice: ψ and the rational nodes η ∈ {0, 1/3, 1/2, 1}).
     throat     the Flamm throat of isotropic Schwarzschild: the k = 3 core of 8 states below (the Boolean quotient
                R₆₄/ℐ₃ ≅ 𝔽₂^{U₃}), the 56 non-core states (folded intermediate quotients) shrinking away, the violet
                parent header (tag 2 = 010₂) at the throat and 2⁶ = 64 candidate states reset by 6 fresh bits above,
                only when the MODEL triggers hold: (1) k = 3 and (2) |ψ_i| = c > 0 with η = 1, where Ω = I₈/8 has 0
                nonzero off-diagonal entries. The 56 off-diagonal slots reopen only on a fresh η′ = 0 sub-frame operator.
     goal       one-ended ℐ_Past against two-ended ℐ_Past + ℐ_Goal: a magenta past cone and a violet goal cone filter
                the lattice to U_Past ∩ U_Goal = {42} (choice: the goal bits b₅ b₄ b₃).
   Every number is computed on the page; sets are exact 64-bit BigInt masks and rationals exact BigInt fractions.
   Colours come from TRV.palette at every frame: cyan, magenta, violet, ink and dim on the stage; amber only for the
   current choice, the rail and the handle. Read-only probe: window.__PAST_FUTURE_LAB__. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const O3 = [0, 0, 0];
  const SCENES = ['hourglass', 'order', 'ledger', 'throat', 'goal'];
  const VIEWS = { hourglass: [-0.62, 0.3], order: [-1.45, 0.3], ledger: [-0.62, 0.66], throat: [-0.62, 0.26], goal: [-0.6, 0.28] };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUBS[+c] : c)).join('');
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };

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

  /* ---------- 1. the Boolean ring R₆₄ = 𝔽₂^{Ω₆₄} and chains of past definitions ---------- */
  const NST = 64, ALL = (1n << 64n) - 1n;
  const bitOf = (w, j) => (w >> j) & 1;
  const inMask = (m, w) => ((m >> BigInt(w)) & 1n) === 1n;
  const maskList = (m) => { const out = []; for (let w = 0; w < NST; w++) if (inMask(m, w)) out.push(w); return out; };
  /** An affine generator Σ_{j ∈ vars} B_j + c over 𝔽₂; c = 1 is the “− 1” of the text. */
  const gen = (vars, c, text) => ({ vars, c, text, lin: vars.reduce((s, j) => s | (1 << j), 0) });
  const evalGen = (g, w) => (g.vars.reduce((s, j) => s + bitOf(w, j), 0) + g.c) & 1;
  const G = {
    c1: gen([0], 0, 'B₀'), c2: gen([1], 1, 'B₁ − 1'), c3: gen([2], 0, 'B₂'), c4: gen([0, 2], 0, 'B₀ + B₂'), c5: gen([0, 1, 2], 1, 'B₀ + B₁ + B₂ − 1'),
    d4: gen([3], 1, 'B₃ − 1'), d5: gen([4], 0, 'B₄'), d6: gen([5], 1, 'B₅ − 1'), d7: gen([0, 2], 0, 'B₀ + B₂'), d8: gen([1, 3], 0, 'B₁ + B₃'), d9: gen([0], 1, 'B₀ − 1')
  };
  const CHAINS = {
    A: { gens: [G.c1, G.c2, G.c3, G.c4, G.c5], names: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'] },
    B: { gens: [G.c1, G.c2, G.c3, G.d4, G.d5, G.d6, G.d7, G.d8], names: ['c₁', 'c₂', 'c₃', 'c′₄', 'c′₅', 'c′₆', 'c′₇', 'c′₈'] },
    B9: { gens: [G.c1, G.c2, G.c3, G.d4, G.d5, G.d6, G.d7, G.d8, G.d9], names: ['c₁', 'c₂', 'c₃', 'c′₄', 'c′₅', 'c′₆', 'c′₇', 'c′₈', 'c′₉'] },
    NN: { infinite: true, steps: 8 }
  };
  const CHAIN_KEYS = ['A', 'B', 'B9', 'NN'];
  const chainCache = new Map();
  /** The exact chain: U_τ as 64-bit masks, strict jumps, τ_*, record fibres and the witnesses of absorbed cuts.
      Every ideal of the finite Boolean ring 𝔽₂^Ω is the ideal of the functions vanishing on a subset, so
      ℐ_τ = ℐ_{τ+1} exactly when U_τ = U_{τ+1}; the witness of an absorbed affine cut is an 𝔽₂ sum of earlier cuts. */
  function chainCore(key) {
    if (chainCache.has(key)) return chainCache.get(key);
    const ch = CHAINS[key];
    let out;
    if (ch.infinite) {
      const n = ch.steps;
      out = { key, infinite: true, n, ring: 'ℚ[X₁, X₂, …]', strict: Array.from({ length: n }, () => true), jumps: Array.from({ length: n }, (_, i) => i + 1), tauStar: null,
        quotient: Array.from({ length: n + 1 }, (_, t) => `ℚ[X${sub(t + 1)}, X${sub(t + 2)}, …]`) };
    } else {
      const gens = ch.gens, n = gens.length, masks = [ALL];
      let m = ALL;
      gens.forEach((g) => { let z = 0n; for (let w = 0; w < NST; w++) if (inMask(m, w) && evalGen(g, w) === 0) z |= 1n << BigInt(w); m = z; masks.push(m); });
      const sets = masks.map(maskList), sizes = sets.map((s) => s.length);
      const strict = gens.map((_, i) => masks[i + 1] !== masks[i]);
      const jumps = strict.map((s, i) => (s ? i + 1 : 0)).filter(Boolean);
      // record fibres: the distinct value vectors (c₁(ω), …, c_τ(ω)) over Ω₆₄, counted directly
      const fibres = masks.map((_, t) => { const seen = new Set(); for (let w = 0; w < NST; w++) seen.add(gens.slice(0, t).map((g) => evalGen(g, w)).join('')); return seen.size; });
      const ranks = sizes.map((s) => (s > 0 ? 6 - Math.log2(s) : null));
      // witnesses: an 𝔽₂ sum of earlier cuts equal to the absorbed cut (or to the constant 1)
      const witness = gens.map((g, i) => {
        if (strict[i] && sizes[i + 1] > 0) return null;
        for (let s = 1; s < (1 << i); s++) {
          let lin = 0, c = 0;
          for (let j = 0; j < i; j++) if (s & (1 << j)) { lin ^= gens[j].lin; c ^= gens[j].c; }
          if (lin === g.lin && c === g.c) return { terms: [...Array(i).keys()].filter((j) => s & (1 << j)), unit: false };
          if (lin === g.lin && c !== g.c) return { terms: [...Array(i).keys()].filter((j) => s & (1 << j)), unit: true };
        }
        return null;
      });
      const tauStar = jumps.length ? Math.max(...jumps) : 0;
      out = { key, infinite: false, n, names: ch.names.slice(), gens: gens.map((g) => g.text), masks: masks.map((x) => x.toString(16)), sets, sizes, strict, jumps,
        strictJumps: jumps.length, tauStar, fibres, ranks, witness,
        products: sizes.map((s, t) => fibres[t] * s), consistent: sizes.map((s) => s > 0), stableFrom: tauStar,
        ideals: masks.map((_, t) => gens.slice(0, t).filter((_, j) => strict[j]).map((g) => g.text)) };
    }
    chainCache.set(key, out);
    return out;
  }
  const chainOf = (key) => chainCore(CHAIN_KEYS.includes(key) ? key : 'A');
  const setText = (xs) => `{${xs.join(', ')}}`;
  function permittedContinuations(key, tau) {
    const C = chainOf(key);
    if (C.infinite) return null;
    const t = tau == null ? C.n : clamp(Math.round(Number(tau)), 0, C.n);
    return C.sets[t].slice();
  }
  const stabilizationStep = (key) => chainOf(key).tauStar;
  /** The record of chain `key` at step τ: what the readouts and the probe report. */
  function chainAt(key, tau) {
    const C = chainOf(key);
    if (C.infinite) return { chain: key, tau, infinite: true, ideal: `(${Array.from({ length: tau }, (_, i) => `X${sub(i + 1)}`).join(', ') || '0'})`, quotient: C.quotient[tau], strictJumps: tau, tauStar: null };
    const t = clamp(tau, 0, C.n), U = C.sets[t];
    return { chain: key, tau: t, U: U.slice(), size: U.length, k: C.ranks[t], fibres: C.fibres[t], product: C.products[t], consistent: U.length > 0,
      strictJumps: C.jumps.filter((j) => j <= t).length, tauStar: C.tauStar, stable: t >= C.tauStar, mask: C.masks[t] };
  }

  /* ---------- 2. integer quaternions: the order of the past tilts the admission plane ---------- */
  const qm = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
  const qdot4 = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0n);
  const EA = [1n, 1n, 0n, 0n], EB = [1n, 0n, 1n, 0n];
  const PROBES = { cand: [0n, 0n, -1n, 1n], alt: [0n, 0n, 1n, 1n] };
  const PROBE_KEYS = ['cand', 'alt'], ORDER_KEYS = ['ab', 'ba', 'both'];
  let orderCache = null;
  function orderAudit() {
    if (!orderCache) {
      const hAB = qm(EA, EB), hBA = qm(EB, EA), comm = hAB.map((x, i) => x - hBA[i]);
      const ip = (q) => ({ ab: qdot4(hAB, q), ba: qdot4(hBA, q) });
      orderCache = { eA: EA, eB: EB, hAB, hBA, commutator: comm, normAB: qdot4(hAB, hAB), normBA: qdot4(hBA, hBA),
        probes: Object.fromEntries(PROBE_KEYS.map((k) => [k, Object.assign({ q: PROBES[k] }, ip(PROBES[k]))])) };
    }
    return orderCache;
  }
  const v4 = (a) => `(${a.map((x) => mn(String(x))).join(', ')})`;
  const v4s = (a) => `(${a.map((x, i) => (i === 3 && x > 0n ? `+${x}` : mn(String(x)))).join(', ')})`;
  /** h(λ) = (1 − λ) e_X + λ e_X e_Y in floating point: the second event switched on along the rail (MODEL). */
  function hAt(order, lam) {
    const A = orderAudit(), l = clamp(lam, 0, 1), first = order === 'ba' ? A.eB : A.eA, prod = order === 'ba' ? A.hBA : A.hAB;
    return first.map((x, i) => (1 - l) * Number(x) + l * Number(prod[i]));
  }
  const imag = (h) => [h[1], h[2], h[3]];

  /* ---------- 3. the 8 × 8 world operator: S_Past + P_Future ≡ 1 ---------- */
  const PSI = { uni: [1, 1, 1, 1, 1, 1, 1, 1], skew: [1, 1, 1, 1, 1, 1, 1, 3], e0: [1, 0, 0, 0, 0, 0, 0, 0] };
  const PSI_KEYS = ['uni', 'skew', 'e0'], ETA_KEYS = ['0', '1/3', '1/2', '1'];
  const ledgerCache = new Map();
  /** Ω(ψ, η) = (1 − η) ψψᵀ/N² + η diag(ψ_i²/N²) exactly: P_Future = Tr(Ω²) summed over all 64 entries, S_Past from
      the closed form η(2 − η)(1 − D₄/N⁴), and their sum. */
  function ledgerCore(psiIn, etaIn) {
    const psi = psiIn.map(qparse), eta = qparse(etaIn), key = `${psi.map(qasc)}|${qasc(eta)}`;
    if (ledgerCache.has(key)) return ledgerCache.get(key);
    if (psi.length !== 8) throw new RangeError('ψ has 8 components');
    if (qsign(eta) < 0 || qsign(qsub(eta, Q1)) > 0) throw new RangeError('η ∈ [0, 1]');
    const sq = psi.map((x) => qmul(x, x)), N2 = sq.reduce(qadd, QZ), D4 = sq.reduce((s, x) => qadd(s, qmul(x, x)), QZ);
    if (qsign(N2) === 0) throw new RangeError('ψ ≠ 0');
    const one = qsub(Q1, eta);
    let P = QZ, bridges = QZ, diag = QZ, trace = QZ, offDiagNonzero = 0;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const e = i === j ? qdiv(sq[i], N2) : qmul(one, qdiv(qmul(psi[i], psi[j]), N2)), e2 = qmul(e, e);
      P = qadd(P, e2);
      if (i === j) { diag = qadd(diag, e2); trace = qadd(trace, e); } else { bridges = qadd(bridges, e2); if (qsign(e) !== 0) offDiagNonzero++; }
    }
    const ratio = qdiv(D4, qmul(N2, N2)), S = qmul(qmul(eta, qsub(Q(2), eta)), qsub(Q1, ratio)), sum = qadd(S, P);
    const out = { psi: psi.map(qasc), eta: qasc(eta), N2: qasc(N2), D4: qasc(D4), ratio: qasc(ratio), S: qasc(S), P: qasc(P), sum: qasc(sum), unity: qeq(sum, Q1),
      trace: qasc(trace), diagFloor: qasc(diag), bridges: qasc(bridges), offDiagNonzero, floorIsRatio: qeq(diag, ratio), SF: qnum(S), PF: qnum(P), ratioF: qnum(ratio) };
    ledgerCache.set(key, out);
    return out;
  }
  const pastFutureLedger = (psi, eta) => clone(ledgerCore(Array.isArray(psi) ? psi : PSI[PSI_KEYS.includes(psi) ? psi : 'uni'], eta == null ? 1 : eta));
  /** η on the rail, snapped to the exact grid k/3600, 3600 = lcm(144, 200, 100, 50, 20): the nodes 1/3 and 1/2, the
      0.05 clock steps and the 0.02, 0.01 and 0.005 arrow and drag steps are all on it. */
  const etaQ = (lam) => Q(Math.round(clamp(lam, 0, 1) * 3600), 3600);
  const etaExact = (lam) => Math.abs(clamp(lam, 0, 1) * 3600 - Math.round(clamp(lam, 0, 1) * 3600)) < 1e-6;
  const fLedger = (psiKey, eta) => {   // floating point for the frames in between
    const p = PSI[psiKey], n2 = p.reduce((s, x) => s + x * x, 0), d4 = p.reduce((s, x) => s + x ** 4, 0), r = d4 / (n2 * n2), S = eta * (2 - eta) * (1 - r);
    return { S, P: 1 - S, ratio: r };
  };

  /* ---------- 4. the throat: the MODEL triggers (1) k = 3, (2) |ψ_i| = c > 0 with η = 1, and the MODEL reset ----------
     Three objects stay apart: the Boolean quotient R₆₄/ℐ₃ ≅ 𝔽₂^{U₃} (8 core states, not matrix entries), the 8 × 8
     world operator Ω (at the trigger Ω = I₈/8 has offDiagonalNonzero = 0) and the MODEL reset rule (fold the
     NST − |U₃| = 56 non-core states, pack the tag into the parent header, let resetBits = 6 fresh bits give
     reopened = 2⁶ = 64 candidate states). bridges counts the off-diagonal slots of a fresh unpinched η′ = 0
     equal-amplitude operator initialized on the sub-frame, which is where 56 off-diagonal slots reopen. */
  const RESET_BITS = 6;
  function throatAudit(h) {
    const k3 = !!h.k3, amp = !!h.amp, eta1 = !!h.eta1;
    const core = permittedContinuations('A', k3 ? 3 : 2), led = ledgerCore(PSI[amp ? 'uni' : 'e0'], eta1 ? '1' : '0');
    const triggered = k3 && amp && eta1, floor = qeq(qparse(led.P), Q(1, 8)), fresh = ledgerCore(PSI.uni, '0');
    return { hypotheses: { k3, amp, eta1 }, k: k3 ? 3 : 2, core, coreSize: core.length, tag: core.length ? core[0] % 8 : null, tagBits: core.length ? (core[0] % 8).toString(2).padStart(3, '0') : null,
      coreMod8: core.every((w) => w % 8 === core[0] % 8), S: led.S, P: led.P, epsilonSelf: floor, offDiagonalNonzero: led.offDiagNonzero, triggered,
      resetBits: triggered ? RESET_BITS : 0, reopened: triggered ? 2 ** RESET_BITS : 0, bridges: triggered ? fresh.offDiagNonzero : 0, folded: triggered ? NST - core.length : 0 };
  }

  /* ---------- 5. two-ended goal: ℐ_Past + ℐ_Goal ---------- */
  const PAST_BITS = [[0, 0], [1, 1], [2, 0]];
  const goalMask = (bits) => { let m = 0n; for (let w = 0; w < NST; w++) if (bits.every(([j, b]) => bitOf(w, j) === b)) m |= 1n << BigInt(w); return m; };
  function goalAudit(b5 = 1, b4 = 0, b3 = 1) {
    const goalBits = [[3, b3 ? 1 : 0], [4, b4 ? 1 : 0], [5, b5 ? 1 : 0]], mp = goalMask(PAST_BITS), mg = goalMask(goalBits), both = mp & mg;
    return { pastBits: PAST_BITS, goalBits, U_Past: maskList(mp), U_Goal: maskList(mg), intersection: maskList(both), unique: maskList(both).length === 1,
      target: maskList(both)[0], binary: maskList(both).length ? maskList(both)[0].toString(2).padStart(6, '0') : null,
      formula: 2 + 8 * ((b3 ? 1 : 0) + 2 * (b4 ? 1 : 0) + 4 * (b5 ? 1 : 0)) };
  }

  /* ---------- state ---------- */
  const S = { scene: 'hourglass', lens: 'alg', lam: 1, chain: 'A', order: 'both', probe: 'cand', psi: 'uni', hyp: { k3: true, amp: true, eta1: true }, mode: 'two', bits: { 5: 1, 4: 0, 3: 1 } };
  const goalNow = () => goalAudit(S.bits[5], S.bits[4], S.bits[3]);
  function hgState(lam) {
    const C = chainOf(S.chain), n = C.n, t = clamp(lam, 0, 1) * n, i = Math.min(n, Math.floor(t + 1e-9)), f = i >= n ? 0 : t - i;
    return { C, n, t, i, f };
  }
  function model() { return { lam: S.lam, hg: hgState(S.lam), th: throatAudit(S.hyp), go: goalNow() }; }

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.hourglass[0], pitch: VIEWS.hourglass[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  function pushBox(m, c, h) {
    const [x, y, z] = c, b = m.vertices.length, x0 = x - h, x1 = x + h, y0 = y - h, y1 = y + h, z0 = z - h, z1 = z + h;
    m.vertices.push([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    m.faces.push([b, b + 3, b + 2, b + 1], [b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7]);
  }
  /** A frustum about the z axis between heights z0 < z1 with radii r0, r1 (n sides). */
  function pushFrustum(m, z0, z1, r0, r1, n = 40, cx = 0, cy = 0) {
    const b = m.vertices.length;
    for (let k = 0; k < n; k++) { const a = TAU * k / n; m.vertices.push([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z0]); }
    for (let k = 0; k < n; k++) { const a = TAU * k / n; m.vertices.push([cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z1]); }
    m.faces.push([...Array(n).keys()].map((k) => b + n - 1 - k), [...Array(n).keys()].map((k) => b + n + k));
    for (let k = 0; k < n; k++) { const k1 = (k + 1) % n; m.faces.push([b + k, b + k1, b + n + k1, b + n + k]); }
  }
  const loopPoints = (c, r, z, n = 64) => Array.from({ length: n + 1 }, (_, k) => [c[0] + r * Math.cos(TAU * k / n), c[1] + r * Math.sin(TAU * k / n), z]);
  /** A surface of revolution r(z) over z ∈ [z0, z1]: the far half opaque (an inner wall), the near half glass. */
  function shell(key, rOf, z0, z1, s = {}) {
    const D = sc.facing(), far = Math.atan2(-D[1], -D[0]);
    const pt = (a, z) => { const r = rOf(z); return [r * Math.cos(a), r * Math.sin(a), z]; };
    sc.surface(`${key}-far`, (u, v) => pt(far - PI / 2 + PI * u, z0 + (z1 - z0) * v), { u: [0, 1], v: [0, 1], nu: 24, nv: 40,
      value: s.value || ((u, v) => v), colors: s.colors || [P.stage, P.dim], range: s.range || [-0.5, 1.7], grid: { every: [3, 4], color: P.ink, alpha: 0.16 }, pick: false });
    sc.surface(`${key}-near`, (u, v) => pt(far + PI / 2 + PI * u, z0 + (z1 - z0) * v), { u: [0, 1], v: [0, 1], nu: 24, nv: 40,
      color: s.glass || P.dim, alpha: 0.07, grid: { every: [3, 4], color: P.ink, alpha: 0.12 }, pick: false });
  }
  /** The octant lattice: ω ↦ (b₀ + 2b₃, b₁ + 2b₄, b₂ + 2b₅): the low three bits place ω inside its octant. */
  const LAT = (w, zc, g) => [((bitOf(w, 0) + 2 * bitOf(w, 3)) - 1.5) * g, ((bitOf(w, 1) + 2 * bitOf(w, 4)) - 1.5) * g, zc + ((bitOf(w, 2) + 2 * bitOf(w, 5)) - 1.5) * g];

  /* scene layouts: the fit points of each scene (independent of λ, so the frame holds while the rail plays) */
  const HG = { rw: 0.17, Rb: 1.1, rt: 0.62, t1: 0.9, t2: 1.8, latZ: 1.0, g: 0.27, h: 0.085, hx: 0.03, base: -1.77, plate: 1.18 };
  function hgR(z) {
    const t = Math.min(Math.abs(z), HG.t2);
    if (t <= HG.t1) { const s = Math.sin(PI * t / (2 * HG.t1)); return HG.rw + (HG.Rb - HG.rw) * s * s; }
    const s = Math.sin(PI * (t - HG.t1) / (2 * (HG.t2 - HG.t1))); return HG.Rb - (HG.Rb - HG.rt) * s * s;
  }
  const FL = { M: 0.2, z: 1.4, latZ: 0.98, g: 0.18, h: 0.06, hx: 0.022 };
  const flR = (z) => 2 * FL.M + z * z / (8 * FL.M);   // Flamm's paraboloid: areal radius 2M at the throat
  const GO = { g: 0.36, h: 0.11, hx: 0.04, apex: 1.62, base: 0.86, rb: 0.98 };
  const circleFit = (r, zs, n = 12) => { const out = []; for (const z of zs) for (let k = 0; k < n; k++) out.push([r * Math.cos(TAU * k / n), r * Math.sin(TAU * k / n), z]); return out; };
  const BOARD = { s: 0.3, h: 0.105, H: 1.55, colX: 1.72, colR: 0.17, L: 1.6 };
  const FIT = {
    hourglass: () => circleFit(HG.plate, [-1.9, 1.9]).concat(circleFit(HG.Rb, [-HG.t1, HG.t1])),
    order: () => circleFit(1.62, [-1.0, 0, 1.0], 16).concat([[0, 0, 1.75], [0, 0, -1.75], [1.75, 0, 0], [0, 1.75, 0], [-1.6, 0, 0], [0, -1.6, 0]]),
    ledger: () => { const e = 3.5 * BOARD.s + BOARD.h, out = []; for (const x of [-e, e]) for (const y of [-e, e]) for (const z of [0, BOARD.H]) out.push([x, y, z]); for (const z of [0, BOARD.L + 0.1]) out.push([BOARD.colX + BOARD.colR, 0, z], [BOARD.colX - BOARD.colR, 0, z]); return out; },
    throat: () => circleFit(flR(FL.z), [-FL.z, FL.z]).concat(circleFit(flR(0), [0])),
    goal: () => circleFit(GO.rb, [-GO.base, GO.base]).concat([[0, 0, -GO.apex - 0.05], [0, 0, GO.apex + 0.05]], circleFit(0.82, [-0.66, 0.66], 8))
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
    const anchor = S.scene === 'hourglass' ? drawHourglass(Mx, at) : S.scene === 'order' ? drawOrder(Mx, at) : S.scene === 'ledger' ? drawLedger(Mx, at) : S.scene === 'throat' ? drawThroat(Mx, at) : drawGoal(Mx, at);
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

  /* -- scene 1: the Noetherian hourglass -- */
  const slabTh = (C, j) => (C.infinite ? 0.13 : C.strict[j] ? 0.15 : 0.045);
  function slabTop(C, k) { let z = HG.base; for (let j = 0; j < k; j++) z += slabTh(C, j); return z; }
  function hgAnchor(lam) {
    const { C, i, f } = hgState(lam), z0 = slabTop(C, i), z1 = i < C.n ? z0 + slabTh(C, i) : z0;
    return [0, 0, z0 + (z1 - z0) * f + 0.01];
  }
  function drawFrame() {
    const plates = mesh();
    pushFrustum(plates, HG.t2, HG.t2 + 0.08, HG.plate, HG.plate, 48);
    pushFrustum(plates, -HG.t2 - 0.08, -HG.t2, HG.plate, HG.plate, 48);
    sc.poly('hg-plates', plates, { color: P.dim, edges: false });
    [PI / 2, PI / 2 + TAU / 3, PI / 2 + 2 * TAU / 3].forEach((a, k) => sc.tube(`hg-post-${k}`, [[1.13 * Math.cos(a), 1.13 * Math.sin(a), -HG.t2], [1.13 * Math.cos(a), 1.13 * Math.sin(a), HG.t2]], { color: P.dim, r: 0.035, glow: 0, pick: false, occlude: false }));
  }
  function drawHourglass(Mx, at) {
    const { C, n, i, f } = Mx.hg, phys = S.lens === 'phys';
    shell('hg', hgR, -HG.t2, HG.t2);
    drawFrame();
    const empty = !C.infinite && C.sizes[i] === 0;
    sc.tube('hg-waist', loopPoints(O3, hgR(0) + 0.04, 0), { color: empty ? P.magenta : P.violet, r: 0.032, glow: 0.3, pick: false, occlude: false });
    at([hgR(0) + 0.05, 0, 0], empty ? L('当下：ℐ = (1)，无延续', 'Now: ℐ = (1), no continuation') : phys ? L('当下 ÷：未来撞上过去的求余锋面', 'Now ÷: where the future meets the past') : `÷ R₆₄/ℐ<sub>τ</sub> ≅ 𝔽₂<sup>U<sub>τ</sub></sup>`, `raw ${empty ? 'c-mg' : 'c-vi'} backed small`, 9, [1, 0.15]);
    // the past: one slab per cut, strict ones opaque, absorbed ones a thin glass sheet; the newest falls in from the waist
    const strictM = mesh(), absorbedM = mesh();
    for (let j = 0; j < Math.min(n, i + 1); j++) {
      if (j === i && f <= 0) break;
      const th = slabTh(C, j), rest = slabTop(C, j), z0 = j < i ? rest : rest + (1 - smooth(f)) * (-0.3 - th - rest);
      const z1 = z0 + th;
      (C.infinite || C.strict[j] ? strictM : absorbedM).faces.length;
      pushFrustum(C.infinite || C.strict[j] ? strictM : absorbedM, z0, z1, hgR(z0) - 0.03, hgR(z1) - 0.03, 40);
    }
    if (strictM.faces.length) sc.poly('hg-past', strictM, { color: P.magenta, edges: P.ink });
    if (absorbedM.faces.length) sc.poly('hg-absorbed', absorbedM, { color: P.magenta, alpha: 0.3, edges: P.ink });
    if (C.infinite) return drawNN(Mx, at);
    // τ_*: the minimal stabilization step, a violet ring on the top of its slab (dashed until reached)
    const zs = slabTop(C, C.tauStar), reached = i >= C.tauStar;
    if (reached) sc.tube('hg-star', loopPoints(O3, hgR(zs) + 0.015, zs), { color: P.violet, r: 0.026, glow: 0.35, pick: false, occlude: false });
    else sc.line(loopPoints(O3, hgR(zs) + 0.015, zs), { color: P.violet, width: 1.4, dash: [4, 4], alpha: 0.85 });
    const starText = C.key === 'B9' ? `τ<sub>*</sub>′ = 9 · ℐ₉ = (1)` : C.key === 'A' ? `τ<sub>*</sub> = 3 · ℐ₃ = ℐ₄ = ℐ₅` : `τ<sub>*</sub> = 6 · ℐ₆ = ℐ₇ = ℐ₈`;
    at([-(hgR(zs) + 0.02), 0, zs], reached ? starText : L(`τ<sub>*</sub> = ${C.tauStar}（尚未到达）`, `τ<sub>*</sub> = ${C.tauStar} (not reached yet)`), 'raw c-vi backed small', 10, [-1, 0.1]);
    const zi = slabTop(C, i);
    if (i > 0) at([0, -hgR(zi) * 0.6, zi - 0.03], `ℐ${sub(i)} = (${C.ideals[i].join(', ') || '0'})${C.sizes[i] === 0 ? ' = (1)' : ''}`, 'raw c-mg backed small', 8, [0.6, 1]);
    if (i > 0) {
      const j = i - 1, w = C.witness[j], nm = C.names[j];
      const txt = C.strict[j] && C.sizes[i] > 0 ? L(`${nm} = ${C.gens[j]} · 严格扩张`, `${nm} = ${C.gens[j]} · strict`)
        : w && w.unit ? `1 = ${w.terms.map((t) => C.names[t]).join(' + ')} − ${nm} ∈ ℐ${sub(i)}`
          : w ? L(`${nm} = ${w.terms.map((t) => C.names[t]).join(' + ')} ∈ ℐ${sub(j)} · 吸收`, `${nm} = ${w.terms.map((t) => C.names[t]).join(' + ')} ∈ ℐ${sub(j)} · absorbed`) : nm;
      at([hgR(zi) * 0.7, 0, zi - 0.05], txt, `raw ${C.strict[j] ? 'c-mg' : 'c-ik'} backed small`, 7, [1, 0.6]);
    }
    // the future: the octant lattice; permitted continuations cyan, excluded states small magenta
    const alive = mesh(), out = mesh(), U0 = C.masks[i], U1 = i < n ? C.masks[i + 1] : C.masks[i];
    const m0 = BigInt(`0x${U0}`), m1 = BigInt(`0x${U1}`), sf = smooth(f);
    for (let w = 0; w < NST; w++) {
      const c = LAT(w, HG.latZ, HG.g), a0 = inMask(m0, w), a1 = inMask(m1, w);
      if (a0 && (a1 || f <= 0)) pushBox(alive, c, HG.h);
      else if (a0) pushBox(sf < 0.5 ? alive : out, c, HG.h + (HG.hx - HG.h) * sf);
      else pushBox(out, c, HG.hx);
    }
    if (alive.faces.length) sc.poly('hg-alive', alive, { color: P.cyan, edges: P.ink });
    if (out.faces.length) sc.poly('hg-out', out, { color: P.magenta, edges: false });
    const U = C.sets[i], top = [0, 0, HG.latZ + 2 * HG.g + 0.05];
    const uTxt = U.length === 0 ? `U${sub(i)} = ∅` : U.length <= 8 ? `U${sub(i)} = ${setText(U)}` : `|U${sub(i)}| = ${U.length} = 2<sup>${6 - C.ranks[i]}</sup>`;
    at(top, phys ? L(`未来残余量子：${uTxt}`, `future residue: ${uTxt}`) : uTxt, 'raw c-cy backed', 10, [0.3, -1]);
    if (U.length === 1) at(LAT(U[0], HG.latZ, HG.g), `${U[0]} = ${U[0].toString(2).padStart(6, '0')}₂`, 'raw c-cy backed small', 9, [1, -0.2]);
    return hgAnchor(S.lam);
  }
  /** ℚ[X₁, X₂, …]: every step is a strict jump, and the quotient keeps infinitely many variables. */
  function drawNN(Mx, at) {
    const { C, i, f } = Mx.hg, tower = mesh(), faded = mesh();
    for (let m = 0; m < 8; m++) {
      const z = 0.42 + 0.2 * m - (f > 0 && m === 0 ? 0 : 0), shrink = m === 0 ? 1 - smooth(f) : 1;
      if (shrink <= 0.02) continue;
      pushBox(m < 5 ? tower : faded, [0, 0, z], 0.07 * shrink);
    }
    if (tower.faces.length) sc.poly('nn-tower', tower, { color: P.cyan, edges: P.ink });
    if (faded.faces.length) sc.poly('nn-faded', faded, { color: P.cyan, alpha: 0.35, edges: false });
    sc.line([[0, 0, 0.42 + 0.2 * 7.4], [0, 0, 0.42 + 0.2 * 8.6]], { color: P.cyan, width: 1.4, dash: [2, 4], alpha: 0.7 });
    at([0, 0, 0.42], `R<sub>∞</sub>/ℐ${sub(i)} ≅ ${C.quotient[i]}`, 'raw c-cy backed', 10, [1, -0.4]);
    at([0, 0, 1.75], L('…永不清空', '… never empties'), 'raw c-cy small', 6, [-1, -0.3]);
    const zi = slabTop(C, i);
    at([0, -hgR(zi) * 0.6, zi - 0.03], `ℐ${sub(i)} = (${Array.from({ length: i }, (_, k) => `X${sub(k + 1)}`).join(', ') || '0'}) ⊊ ℐ${sub(i + 1)}`, 'raw c-mg backed small', 9, [0.6, 1]);
    at([-(hgR(zi) + 0.02), 0, zi], L('没有 τ<sub>*</sub>：每一步都严格', 'no τ<sub>*</sub>: every step is strict'), 'raw c-mg backed small', 8, [-1, 0.2]);
    return hgAnchor(S.lam);
  }

  /* -- scene 2: the order of the past tilts the admission plane -- */
  const OR = { R: 1.62, s: 1.0 };
  function disc(key, n, color, alpha) {
    const nu = v3.unit(n), a = v3.unit(v3.cross(nu, Math.abs(nu[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), b = v3.cross(nu, a), t = 0.022;
    const at = (u, v, off) => v3.add(v3.scale(nu, off), v3.add(v3.scale(a, OR.R * v * Math.cos(TAU * u)), v3.scale(b, OR.R * v * Math.sin(TAU * u))));
    const st = { u: [0, 1], v: [0, 1], nu: 48, nv: 6, color, alpha, grid: { every: [6, 2], color: P.ink, alpha: 0.3 }, pick: false };
    sc.surface(`${key}-a`, (u, v) => at(u, v, t), st);
    sc.surface(`${key}-b`, (u, v) => at(u, v, -t), st);
    sc.surface(`${key}-rim`, (u, v) => at(u, 1, -t + 2 * t * v), { u: [0, 1], v: [0, 1], nu: 48, nv: 1, color, alpha, pick: false });
  }
  /** λ and ⟨h(λ), q⟩ off the endpoint: exact 0 only below 1e-12, otherwise up to 6 decimals; a value that 6 decimals
      would collapse onto an integer (a residual onto 0, λ onto 1) prints in full instead. */
  const fmtIp = (v) => {
    if (Math.abs(v) < 1e-12) return '0';
    const r = Number(v.toFixed(6));
    return mn(String(Number.isInteger(r) && r !== v ? v : r));
  };
  function drawOrder(Mx, at) {
    const A = orderAudit(), lam = S.lam, phys = S.lens === 'phys', q = PROBES[S.probe].map(Number), qi = imag(q);
    const hab = hAt('ab', lam), hba = hAt('ba', lam), nab = imag(hab), nba = imag(hba);
    const showAB = S.order !== 'ba', showBA = S.order !== 'ab';
    disc('or-ab', nab, P.cyan, showAB ? (showBA ? 0.62 : 0.9) : 0.12);
    disc('or-ba', nba, P.magenta, showBA ? (showAB ? 0.62 : 0.9) : 0.12);
    sc.arrow(O3, imag(EA.map(Number)), { color: P.dim, width: 1.6, headSize: 8 });
    sc.arrow(O3, imag(EB.map(Number)), { color: P.dim, width: 1.6, headSize: 8 });
    at(imag(EA.map(Number)), `e<sub>A</sub> = ${v4(A.eA)}`, 'raw c-ik backed small', 3, [1, 0.6]);
    at(imag(EB.map(Number)), `e<sub>B</sub> = ${v4(A.eB)}`, 'raw c-ik backed small', 3, [-0.4, 1]);
    if (showAB) sc.arrow(O3, nab, { color: P.cyan, width: 3, headSize: 11 });
    if (showBA) sc.arrow(O3, nba, { color: P.magenta, width: 3, headSize: 11 });
    const end = lam === 1;   // the exact endpoint only; every λ < 1 is a transition frame
    if (showAB) at(nab, end ? `h<sub>AB</sub> = ${v4s(A.hAB)}` : `h<sub>AB</sub>(λ) = (1, 1, ${fmtIp(lam)}, ${fmtIp(lam)})`, 'raw c-cy backed small', 8, [0.4, -1]);
    if (showBA) at(nba, end ? `h<sub>BA</sub> = ${v4s(A.hBA)}` : `h<sub>BA</sub>(λ) = (1, ${fmtIp(lam)}, 1, ${fmtIp(-lam)})`, 'raw c-mg backed small', 8, [0.4, 1]);
    if (showAB && showBA && end) { sc.arrow(nba, nab, { color: P.ink, width: 1.4, dash: [4, 3], headSize: 8 }); at(v3.lerp(nab, nba, 0.5), `h<sub>AB</sub> − h<sub>BA</sub> = ${v4s(A.commutator)}`, 'raw c-ik backed small', 6, [1, 0]); }
    // the probe and its residuals: ⟨h, q⟩ = h_x x + h_y y + h_z z in the slice w = 0
    sc.bead(qi, { key: 'or-q', color: P.ink, r: 6 });
    const ipAB = v3.dot(nab, qi), ipBA = v3.dot(nba, qi), qName = S.probe === 'cand' ? 'q<sub>cand</sub>' : 'q′';
    const ipTxt = (ip, key) => (end ? mn(String(A.probes[S.probe][key])) : fmtIp(ip));
    // the algebra lens names the pairing it prints: the endpoint h_XY at λ = 1, the switched-on h_XY(λ) before it
    const hName = (k) => (end ? `h<sub>${k}</sub>` : `h<sub>${k}</sub>(λ)`);
    at(qi, `${qName} = ${v4s(PROBES[S.probe])}`, 'raw c-ik backed', 10, [-1, -0.5]);
    const resid = (n, ip, color, key) => {
      const foot = v3.sub(qi, v3.scale(n, ip / v3.dot(n, n)));
      if (Math.abs(ip) < 1e-12) sc.ring(qi, { color, r: 11, normal: n });
      else { sc.line([qi, foot], { color, width: 2, dash: [4, 3] }); sc.bead(foot, { key, color, r: 3.6 }); }
      return foot;
    };
    if (showAB) { const ft = resid(nab, ipAB, P.cyan, 'or-fab'); at(ft, Math.abs(ipAB) < 1e-12
      ? (phys ? L('A → B：准入未来锥 · ⟨h, q⟩ = 0', 'A → B: admitted · ⟨h, q⟩ = 0') : `⟨${hName('AB')}, ${qName}⟩ = 0`)
      : (phys ? L(`A → B：被过去切刀排除 · ${ipTxt(ipAB, 'ab')}`, `A → B: blocked by the past · ${ipTxt(ipAB, 'ab')}`) : `⟨${hName('AB')}, ${qName}⟩ = ${ipTxt(ipAB, 'ab')}`), 'raw c-cy backed small', 9, [0.8, 0.8]); }
    if (showBA) { const ft = resid(nba, ipBA, P.magenta, 'or-fba'); at(ft, Math.abs(ipBA) < 1e-12
      ? (phys ? L('B → A：准入未来锥 · ⟨h, q⟩ = 0', 'B → A: admitted · ⟨h, q⟩ = 0') : `⟨${hName('BA')}, ${qName}⟩ = 0`)
      : (phys ? L(`B → A：被过去切刀排除 · ${ipTxt(ipBA, 'ba')}`, `B → A: blocked by the past · ${ipTxt(ipBA, 'ba')}`) : `⟨${hName('BA')}, ${qName}⟩ = ${ipTxt(ipBA, 'ba')}`), 'raw c-mg backed small', 9, [0.8, -0.6]); }
    return S.order === 'ba' ? nba : nab;
  }

  /* -- scene 3: the GR/QM ledger of one world operator -- */
  const cellXY = (i, j) => [(j - 3.5) * BOARD.s, (3.5 - i) * BOARD.s];
  function drawLedger(Mx, at) {
    const p = PSI[S.psi], n2 = p.reduce((s, x) => s + x * x, 0), eta = clamp(S.lam, 0, 1), phys = S.lens === 'phys';
    const amax = Math.max(...p.map((x) => x * x)) / n2, hz = (a) => BOARD.H * a / amax;
    const floor = mesh(); pushFrustum(floor, -0.06, -0.01, 1.5, 1.5, 4);
    sc.poly('ld-floor', { vertices: floor.vertices.map(([x, y, z]) => [x * Math.SQRT1_2 - y * Math.SQRT1_2, x * Math.SQRT1_2 + y * Math.SQRT1_2, z]), faces: floor.faces }, { color: P.dim, edges: false });
    const dg = mesh(), br = mesh(), gh = mesh();
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const [x, y] = cellXY(i, j), a = Math.abs(p[i] * p[j]) / n2;
      if (a <= 0) continue;
      const box = (m, z0, z1) => { const b = m.vertices.length, h = BOARD.h; m.vertices.push([x - h, y - h, z0], [x + h, y - h, z0], [x + h, y + h, z0], [x - h, y + h, z0], [x - h, y - h, z1], [x + h, y - h, z1], [x + h, y + h, z1], [x - h, y + h, z1]); m.faces.push([b, b + 3, b + 2, b + 1], [b + 4, b + 5, b + 6, b + 7], [b, b + 1, b + 5, b + 4], [b + 1, b + 2, b + 6, b + 5], [b + 2, b + 3, b + 7, b + 6], [b + 3, b, b + 4, b + 7]); };
      if (i === j) box(dg, 0, hz(a));
      else { const kept = (1 - eta) * hz(a); if (kept > 0.004) box(br, 0, kept); if (hz(a) - kept > 0.004) box(gh, Math.max(kept, 0.002), hz(a)); }
    }
    sc.poly('ld-diag', dg, { color: P.violet, edges: P.ink });
    if (br.faces.length) sc.poly('ld-bridges', br, { color: P.cyan, edges: P.ink });
    if (gh.faces.length) sc.poly('ld-ghost', gh, { color: P.magenta, alpha: 0.2, edges: false });
    // the ledger column: cyan P_Future below, magenta S_Past above, total height ≡ 1
    const led = etaExact(eta) ? ledgerCore(p, etaQ(eta)) : null, fl = fLedger(S.psi, eta), Pz = BOARD.L * fl.P;
    const col = mesh(), colS = mesh(), cx = BOARD.colX;
    pushFrustum(col, 0, Math.max(0.004, Pz), BOARD.colR, BOARD.colR, 40, cx, 0);
    if (BOARD.L - Pz > 0.004) pushFrustum(colS, Pz, BOARD.L, BOARD.colR, BOARD.colR, 40, cx, 0);
    sc.poly('ld-col-p', col, { color: P.cyan, edges: false });
    if (colS.faces.length) sc.poly('ld-col-s', colS, { color: P.magenta, edges: false });
    sc.tube('ld-floor-ring', loopPoints([cx, 0], BOARD.colR + 0.02, BOARD.L * fl.ratio, 40), { color: P.violet, r: 0.016, glow: 0.3, pick: false, occlude: false });
    sc.tube('ld-top-ring', loopPoints([cx, 0], BOARD.colR + 0.025, BOARD.L, 40), { color: P.ink, r: 0.012, glow: 0, pick: false, occlude: false });
    const sTxt = led ? qstr(qparse(led.S)) : fix(fl.S, 3), pTxt = led ? qstr(qparse(led.P)) : fix(fl.P, 3);
    at([cx, 0, BOARD.L], phys ? L('过去 + 未来 ≡ 1', 'past + future ≡ 1') : `S<sub>Past</sub> + P<sub>Future</sub> ≡ 1`, 'raw c-ik backed small', 10, [0.2, -1]);
    if (BOARD.L - Pz > 0.08) at([cx, 0, (Pz + BOARD.L) / 2], phys ? L(`过去定义负载（GR）${sTxt}`, `past load (GR) ${sTxt}`) : `S<sub>Past</sub> = ${sTxt}`, 'raw c-mg backed small', 9, [1, 0]);
    at([cx, 0, Pz / 2], phys ? L(`未来纯度（QM）${pTxt}`, `future purity (QM) ${pTxt}`) : `P<sub>Future</sub> = ${pTxt}`, 'raw c-cy backed small', 9, [1, 0.2]);
    at([cx, 0, BOARD.L * fl.ratio], `D₄/N⁴ = ${qstr(qparse(ledgerCore(p, '0').ratio))}`, 'raw c-vi backed small', 6, [-1, 0.6]);
    const [dx, dy] = cellXY(0, 0);
    at([dx, dy, hz(p[0] * p[0] / n2)], phys ? L('8 根过去记录柱', '8 past record pillars') : L('对角 diag(ψ<sub>i</sub>²/N²)', 'diagonal diag(ψ<sub>i</sub>²/N²)'), 'raw c-vi backed small', 7, [-1, -0.6]);
    if (S.psi !== 'e0') { const [bx, by] = cellXY(7, 0); at([bx, by, 0.05], phys ? L('56 座未来相干桥', '56 future coherent bridges') : L('56 座桥 (1 − η)ψ<sub>i</sub>ψ<sub>j</sub>/N²', '56 bridges (1 − η)ψ<sub>i</sub>ψ<sub>j</sub>/N²'), 'raw c-cy backed small', 7, [-0.6, 1]); }
    return [cx + BOARD.colR, 0, Pz];
  }

  /* -- scene 4: the Klein throat, lemma encapsulation and the reopened chamber -- */
  function throatAnchor(lam) { const l = clamp(lam, 0, 1); return [0, 0, -FL.latZ + 2 * FL.latZ * l]; }
  function drawThroat(Mx, at) {
    const th = Mx.th, lam = clamp(S.lam, 0, 1), on = th.triggered, phys = S.lens === 'phys';
    shell('th', flR, -FL.z, FL.z, { colors: [P.magenta, P.stage, P.cyan], value: (u, v) => v, range: [-0.95, 1.95] });
    const fold = smooth(lam / 0.42), open = on ? smooth((lam - 0.55) / 0.45) : 0, head = on ? smooth((lam - 0.38) / 0.17) : 0;
    const core = new Set(th.core), coreM = mesh(), outM = mesh(), upM = mesh();
    const stopZ = on ? -0.02 : -0.32;
    for (let w = 0; w < NST; w++) {
      const c = LAT(w, -FL.latZ, FL.g);
      if (core.has(w)) {
        const tgt = [c[0] * 0.25, c[1] * 0.25, stopZ - 0.04 * (bitOf(w, 5) + 2 * bitOf(w, 4))], k = on ? fold * (1 - head) : fold;
        const p = v3.lerp(c, tgt, on ? fold : 0.85 * fold), hh = FL.h * (on ? 1 - 0.55 * fold - 0.45 * head : 1);
        if (hh > 0.004 && k >= 0) pushBox(coreM, p, hh);
      } else { const hh = FL.hx * (on ? 1 - fold : 1); if (hh > 0.003) pushBox(outM, c, hh); }
    }
    if (coreM.faces.length) sc.poly('th-core', coreM, { color: P.cyan, edges: P.ink });
    if (outM.faces.length) sc.poly('th-out', outM, { color: P.magenta, edges: false });
    for (let w = 0; w < NST; w++) { const lay = bitOf(w, 2) + 2 * bitOf(w, 5), s = clamp(open * 1.6 - lay * 0.2, 0, 1); if (s > 0.03) pushBox(upM, LAT(w, FL.latZ, FL.g), FL.h * s); }
    if (upM.faces.length) sc.poly('th-up', upM, { color: P.cyan, edges: P.ink });
    // the throat: areal radius 2M at r = M/2; the violet header once the lemma is encapsulated
    const r0 = flR(0);
    if (on) sc.tube('th-ring', loopPoints(O3, r0 + 0.03, 0), { color: P.violet, r: 0.03, glow: 0.35, pick: false, occlude: false });
    else sc.line(loopPoints(O3, r0 + 0.03, 0), { color: P.magenta, width: 2, dash: [5, 4] });
    if (head > 0.02) { const hd = mesh(); pushFrustum(hd, -0.05 * head, 0.05 * head, 0.24 * head, 0.24 * head, 6); sc.poly('th-head', hd, { color: P.violet, edges: P.ink }); }
    at([r0 + 0.04, 0, 0], L('喉道：面积半径 2M（r = M/2）', 'throat: areal radius 2M (r = M/2)'), 'raw c-ik backed small', 5, [1, 0.3]);
    if (head > 0.5) at([0, 0, 0.06], phys ? L('引理帧头 2 = 010₂ · 引理签名 · 父 KV 摘要', 'lemma header 2 = 010₂ · lemma signature · parent KV summary') : L(`父帧头：标签 ${th.tag} = ${th.tagBits}₂`, `parent header: tag ${th.tag} = ${th.tagBits}₂`), 'raw c-vi backed', 10, [-1, 0.4]);
    if (!on) at([0, 0, -0.3], L(`未触发：P<sub>Future</sub> = ${qstr(qparse(th.P))}${th.k === 3 ? '' : '，k = 2'}`, `not triggered: P<sub>Future</sub> = ${qstr(qparse(th.P))}${th.k === 3 ? '' : ', k = 2'}`), 'raw c-mg backed', 10, [-1, 0.5]);
    if (!(on && fold > 0.6)) at(LAT(th.core[th.core.length - 1], -FL.latZ, FL.g), th.k === 3 ? L(`k = 3 余核 8 态 {2, 10, …, 58}`, `k = 3 core of 8 states {2, 10, …, 58}`) : L(`k = 2：${th.coreSize} 态`, `k = 2: ${th.coreSize} states`), 'raw c-cy backed small', on && fold > 0.6 ? 0 : 8, [1, 0.5]);
    if (on && fold > 0.15 && fold < 0.98) at([0.4, 0.4, -FL.latZ], L('折叠 56 个非余核态（中间商）', 'folding the 56 non-core states (intermediate quotients)'), 'raw c-mg backed small', 7, [1, -0.3]);
    if (open > 0.4) at([0, 0, FL.latZ + 2 * FL.g + 0.05], phys ? L('重开：子视界 64 胞 · 新目标 · 中央凹 64 槽', 'reopened: sub-horizon 64 cells · new goal · 64 foveal slots') : L('6 个新比特重置 2<sup>6</sup> = 64 个候选态', '6 fresh bits reset 2<sup>6</sup> = 64 candidate states'), 'raw c-cy backed', 9, [0.3, -1]);
    return throatAnchor(lam);
  }

  /* -- scene 5: two-ended goal ideal -- */
  const GLAT = (w) => LAT(w, 0, GO.g);
  /** The handle rides the axis: from the apex of the past cone up to the apex of the goal cone (two-ended), or only up
      to the base of the past cone (one-ended), so it never covers the locked state. */
  function goalAnchor(lam) {
    const top = S.mode === 'two' ? GO.apex : -GO.base;
    return [0, 0, -GO.apex + (top + GO.apex) * clamp(lam, 0, 1)];
  }
  function cone(key, apexZ, baseZ, color, alpha) {
    sc.surface(key, (u, v) => { const z = apexZ + (baseZ - apexZ) * v, r = GO.rb * v; return [r * Math.cos(TAU * u), r * Math.sin(TAU * u), z]; },
      { u: [0, 1], v: [0, 1], nu: 48, nv: 8, color, alpha, grid: { every: [6, 2], color: P.ink, alpha: 0.25 }, pick: false });
    sc.surface(`${key}-cap`, (u, v) => [GO.rb * v * Math.cos(TAU * u), GO.rb * v * Math.sin(TAU * u), baseZ], { u: [0, 1], v: [0, 1], nu: 48, nv: 3, color, alpha: alpha * 0.5, pick: false });
  }
  function drawGoal(Mx, at) {
    const go = Mx.go, lam = clamp(S.lam, 0, 1), two = S.mode === 'two', phys = S.lens === 'phys';
    const pIn = new Set(go.U_Past), gIn = new Set(go.U_Goal), fp = smooth(lam / 0.5), fg = two ? smooth((lam - 0.5) / 0.5) : 0;
    cone('go-past', -GO.apex, -GO.base, P.magenta, 1);
    cone('go-goal', GO.apex, GO.base, P.violet, two ? 1 : 0.14);
    const alive = mesh(), out = mesh();
    for (let w = 0; w < NST; w++) {
      const c = GLAT(w), offPast = !pIn.has(w), offGoal = two && !gIn.has(w);
      let s = 1;
      if (offPast) s = Math.min(s, 1 - fp);
      if (offGoal) s = Math.min(s, 1 - fg);
      if (s > 0.5) pushBox(alive, c, GO.hx + (GO.h - GO.hx) * s); else pushBox(out, c, GO.hx + (GO.h - GO.hx) * s);
    }
    sc.poly('go-alive', alive, { color: P.cyan, edges: P.ink });
    if (out.faces.length) sc.poly('go-out', out, { color: P.magenta, edges: false });
    const lo = [0, 0, -GO.apex], hi = [0, 0, GO.apex];
    go.U_Past.forEach((w) => sc.line([lo, v3.lerp(lo, GLAT(w), Math.min(1, fp * 1.02))], { color: P.magenta, width: 1.3, alpha: 0.75 }));
    if (two) {
      go.U_Goal.forEach((w) => { if (fg > 0) sc.line([hi, v3.lerp(hi, GLAT(w), fg)], { color: P.violet, width: 1.3, alpha: 0.8 }); });
      // the goal octant: a violet wire box around U_Goal
      const cs = go.U_Goal.map(GLAT), mx = [0, 1, 2].map((k) => Math.max(...cs.map((c) => c[k])) + GO.h + 0.03), mi = [0, 1, 2].map((k) => Math.min(...cs.map((c) => c[k])) - GO.h - 0.03);
      const B = (a, b, c) => [a ? mx[0] : mi[0], b ? mx[1] : mi[1], c ? mx[2] : mi[2]];
      [[0, 0, 0, 1, 0, 0], [0, 1, 0, 1, 1, 0], [0, 0, 1, 1, 0, 1], [0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 0, 1], [0, 1, 0, 0, 1, 1], [1, 1, 0, 1, 1, 1]]
        .forEach((e) => sc.line([B(e[0], e[1], e[2]), B(e[3], e[4], e[5])], { color: P.violet, width: 1.4, dash: [4, 3], alpha: 0.4 + 0.5 * fg }));
      const t = GLAT(go.target);
      if (lam >= 0.999) sc.ring(t, { color: P.violet, r: 16 });
      at(t, lam >= 0.999 ? `U<sub>Past</sub> ∩ U<sub>Goal</sub> = {${go.target}} · ${go.binary}₂` : `{${go.target}}`, 'raw c-vi backed', 10, [1, -0.5]);
      at([0, 0, GO.base + 0.05], phys ? L(`未来目标理想 ℐ<sub>Goal</sub> → U<sub>Goal</sub> = {${go.U_Goal[0]}, …, ${go.U_Goal[7]}}`, `future goal ideal ℐ<sub>Goal</sub> → U<sub>Goal</sub> = {${go.U_Goal[0]}, …, ${go.U_Goal[7]}}`) : `ℐ<sub>Goal</sub> = (${goalGens().join(', ')}) → {${go.U_Goal[0]}, …, ${go.U_Goal[7]}}`, 'raw c-vi backed small', 8, [1, -0.6]);
    } else at([0, 0, 0.5], L(`单端：8 条未决支路 ${setText(go.U_Past)}`, `one-ended: 8 open branches ${setText(go.U_Past)}`), 'raw c-cy backed small', 10, [0.4, -1]);
    at([0, 0, -GO.base - 0.05], phys ? L('过去理想 ℐ<sub>Past</sub> → U<sub>Past</sub>', 'past ideal ℐ<sub>Past</sub> → U<sub>Past</sub>') : `ℐ<sub>Past</sub> = (B₀, B₁ − 1, B₂) → ${two ? '8' : setText(go.U_Past)}`, 'raw c-mg backed small', 8, [1, 0.6]);
    return goalAnchor(S.lam);
  }
  const goalGens = () => [S.bits[3] ? 'B₃ − 1' : 'B₃', S.bits[4] ? 'B₄ − 1' : 'B₄', S.bits[5] ? 'B₅ − 1' : 'B₅'];

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'hourglass' ? hgAnchor(lam) : S.scene === 'order' ? imag(hAt(S.order === 'ba' ? 'ba' : 'ab', lam))
    : S.scene === 'ledger' ? [BOARD.colX + BOARD.colR, 0, BOARD.L * fLedger(S.psi, clamp(lam, 0, 1)).P] : S.scene === 'throat' ? throatAnchor(lam) : goalAnchor(lam));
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
  const CHAIN_NAMES = { A: ['算例 A', 'Example A'], B: ['算例 B', 'Example B'], B9: ['算例 B + 矛盾第 9 步', 'Example B + inconsistent 9th cut'], NN: ['非诺特对照 ℚ[X₁, X₂, …]', 'Non-Noetherian contrast ℚ[X₁, X₂, …]'] };
  const LEGENDS = {
    hourglass: () => (S.chain === 'NN'
      ? [['cy', L('商环里永远剩下的变元', 'variables the quotient always keeps')], ['mg', L('过去理想 (X₁, …, X<sub>τ</sub>)', 'past ideal (X₁, …, X<sub>τ</sub>)')], ['vi', L('当下 ÷', 'Now ÷')]]
      : [['cy', L('允许延续态 U<sub>τ</sub>', 'permitted continuations U<sub>τ</sub>')], ['mg', L('过去定义理想 ℐ<sub>τ</sub> · 被排除态', 'past defining ideal ℐ<sub>τ</sub> · excluded states')], ['vi', L('当下 ÷ · 最小稳定步 τ<sub>*</sub>', 'Now ÷ · minimal stabilization step τ<sub>*</sub>')]]),
    order: () => [['cy', L('A → B 准入平面 ⟂ h<sub>AB</sub>', 'A → B admission plane ⟂ h<sub>AB</sub>')], ['mg', L('B → A 平面 · 残差', 'B → A plane · residual')], ['ik', L('候选未来态 q', 'candidate future state q')]],
    ledger: () => [['vi', L('8 根对角记录柱', '8 diagonal record pillars')], ['cy', L('56 座相干桥 · P<sub>Future</sub>', '56 coherent bridges · P<sub>Future</sub>')], ['mg', L('已折叠部分 · S<sub>Past</sub>', 'folded part · S<sub>Past</sub>')]],
    throat: () => {
      const th = throatAudit(S.hyp), nonCore = NST - th.coreSize;
      return [
        ['cy', th.triggered ? L(`${th.coreSize} 态余核 · 重置的 ${th.reopened} 个候选态`, `core of ${th.coreSize} · the ${th.reopened} reset candidates`) : L(`${th.coreSize} 态余核（未触发重置）`, `core of ${th.coreSize} (reset not triggered)`)],
        ['mg', th.triggered ? L(`折叠的 ${th.folded} 个非余核态`, `the ${th.folded} folded non-core states`) : L(`${nonCore} 个非余核态（未穿喉折叠）`, `${nonCore} non-core states (unfolded)`)],
        ['vi', th.triggered ? L(`父帧头：标签 ${th.tag} = ${th.tagBits}₂`, `parent header: tag ${th.tag} = ${th.tagBits}₂`) : L('父帧头（待触发封装）', 'parent header (awaiting trigger)')]
      ];
    },
    goal: () => [['mg', L('过去理想锥 · 被排除态', 'past ideal cone · excluded states')], ['vi', S.mode === 'two' ? L(`目标理想锥 · 锁定 {${goalNow().target}}`, `goal ideal cone · lock on {${goalNow().target}}`) : L('目标理想锥（单端未启用）', 'goal ideal cone (off in one-ended)')], ['cy', S.mode === 'two' ? L('共同延续态', 'common continuation') : L('过去允许延续态 U<sub>Past</sub>', 'past-permitted continuations U<sub>Past</sub>')]]
  };
  function hudText(Mx) {
    const phys = S.lens === 'phys';
    let big, sub2;
    if (S.scene === 'hourglass') {
      const { C, i, n } = Mx.hg;
      if (C.infinite) {
        big = `τ = ${i} · ℐ${sub(i)} = (${Array.from({ length: i }, (_, k) => `X${sub(k + 1)}`).join(', ') || '0'}) ⊊ ℐ${sub(i + 1)}`;
        sub2 = L('ℚ[X₁, X₂, …] 不是诺特环：升链每一步都严格扩张，没有稳定步', 'ℚ[X₁, X₂, …] is not Noetherian: the chain grows strictly at every step and never stabilizes');
      } else {
        const U = C.sets[i], k = C.ranks[i];
        big = U.length ? `τ = ${i} / ${n} · |U${sub(i)}| = ${U.length} · 2<sup>${k}</sup> × 2<sup>${6 - k}</sup> = 64 · τ<sub>*</sub> = ${C.tauStar}` : `τ = ${i} / ${n} · ℐ${sub(i)} = (1) = R₆₄ · U${sub(i)} = ∅`;
        sub2 = phys ? L('下腔是已结晶的过去定义，上腔是尚未被禁止的未来；当下是两者相遇的求余锋面', 'the lower chamber is the crystallized past, the upper one the future not yet forbidden; the Now is where they meet')
          : L(`${CHAIN_NAMES[C.key][0]}：严格跃迁 ${C.jumps.filter((j) => j <= i).length} 次 · I<sub>Past</sub> + H<sub>Future</sub> = ${U.length ? `${k} + ${6 - k} = 6 bits` : '—'}`, `${CHAIN_NAMES[C.key][1]}: ${C.jumps.filter((j) => j <= i).length} strict jumps · I<sub>Past</sub> + H<sub>Future</sub> = ${U.length ? `${k} + ${6 - k} = 6 bits` : '—'}`);
      }
    } else if (S.scene === 'order') {
      const A = orderAudit(), pr = A.probes[S.probe], end = S.lam === 1;
      // the admission state the stage tags show at this λ (drawOrder's ⟨h(λ), q⟩ with the same 1e-12 zero test)
      const q = imag(PROBES[S.probe].map(Number)), ipAB = v3.dot(imag(hAt('ab', S.lam)), q), ipBA = v3.dot(imag(hAt('ba', S.lam)), q);
      const abAdm = Math.abs(ipAB) < 1e-12, baAdm = Math.abs(ipBA) < 1e-12;
      big = end ? `⟨h<sub>AB</sub>, q⟩ = ${mn(String(pr.ab))} · ⟨h<sub>BA</sub>, q⟩ = ${mn(String(pr.ba))}` : `h(λ) = (1 − λ)e<sub>X</sub> + λ e<sub>X</sub>e<sub>Y</sub> · λ = ${fmtIp(S.lam)}`;
      sub2 = phys ? (end ? L('同样两件事，先后相反，未来准入平面就倾转：一个顺序准入，另一个阻断', 'the same two events in opposite order tilt the admission plane: one order admits, the other blocks')
        : !abAdm && !baAdm ? L('过渡画面（λ < 1）：当前 ⟨h(λ), q⟩ 两侧均非零（均阻断）；到终态 λ = 1 时 B → A 归零准入、A → B 阻断', 'transition frame (λ < 1): both ⟨h(λ), q⟩ pairings are currently nonzero (both blocked); at λ = 1, B → A reaches 0 (admitted) while A → B blocks')
        : abAdm && !baAdm ? L('过渡画面（λ < 1）：当前 A → B 的 ⟨h(λ), q⟩ = 0（准入），B → A 非零（阻断）', 'transition frame (λ < 1): currently A → B has ⟨h(λ), q⟩ = 0 (admitted) while B → A is nonzero (blocked)')
        : !abAdm && baAdm ? L('过渡画面（λ < 1）：当前 B → A 的 ⟨h(λ), q⟩ = 0（准入），A → B 非零（阻断）', 'transition frame (λ < 1): currently B → A has ⟨h(λ), q⟩ = 0 (admitted) while A → B is nonzero (blocked)')
        : L('过渡画面（λ < 1）：当前两侧 ⟨h(λ), q⟩ 均为 0（均准入）', 'transition frame (λ < 1): both ⟨h(λ), q⟩ pairings are currently 0 (both admitted)'))
        : L(`切片 w = 0：⟨h, q⟩ = h<sub>x</sub>x + h<sub>y</sub>y + h<sub>z</sub>z · h<sub>AB</sub> − h<sub>BA</sub> = ${v4s(A.commutator)}`, `slice w = 0: ⟨h, q⟩ = h<sub>x</sub>x + h<sub>y</sub>y + h<sub>z</sub>z · h<sub>AB</sub> − h<sub>BA</sub> = ${v4s(A.commutator)}`);
    } else if (S.scene === 'ledger') {
      const ex = etaExact(S.lam), led = ex ? ledgerCore(PSI[S.psi], etaQ(S.lam)) : null, fl = fLedger(S.psi, S.lam);
      big = led ? `η = ${qstr(etaQ(S.lam))} · S<sub>Past</sub> + P<sub>Future</sub> = ${qstr(qparse(led.S))} + ${qstr(qparse(led.P))} = ${led.sum}` : `η ≈ ${fix(S.lam, 3)} · S<sub>Past</sub> + P<sub>Future</sub> ≈ ${fix(fl.S, 3)} + ${fix(fl.P, 3)} = 1`;
      sub2 = phys ? L('品红是已折叠的过去定义负载（GR），青色是残余的未来相干纯度（QM）：一根柱，总高恒为 1', 'magenta is the folded past load (GR), cyan the remaining future purity (QM): one column whose height stays 1')
        : L(`ψ = ${psiText()} · D₄/N⁴ = ${qstr(qparse(ledgerCore(PSI[S.psi], '0').ratio))} · S<sub>Past</sub> = η(2 − η)(1 − D₄/N⁴)`, `ψ = ${psiText()} · D₄/N⁴ = ${qstr(qparse(ledgerCore(PSI[S.psi], '0').ratio))} · S<sub>Past</sub> = η(2 − η)(1 − D₄/N⁴)`);
    } else if (S.scene === 'throat') {
      const th = Mx.th;
      big = th.triggered ? L(`Ω = I₈/8 · P<sub>Future</sub> = 1/8 = ε<sub>self</sub> · 重置 8 → 64`, `Ω = I₈/8 · P<sub>Future</sub> = 1/8 = ε<sub>self</sub> · reset 8 → 64`) : L(`不触发 · P<sub>Future</sub> = ${qstr(qparse(th.P))} · k = ${th.k}`, `not triggered · P<sub>Future</sub> = ${qstr(qparse(th.P))} · k = ${th.k}`);
      sub2 = L(`MODEL 触发前提：① k = 3 ${th.hypotheses.k3 ? '✓' : '✗'} · ② |ψ<sub>i</sub>| = c > 0 ${th.hypotheses.amp ? '✓' : '✗'} 且 η<sub>τ</sub> = 1 ${th.hypotheses.eta1 ? '✓' : '✗'}`, `MODEL triggers: (1) k = 3 ${th.hypotheses.k3 ? '✓' : '✗'} · (2) |ψ<sub>i</sub>| = c > 0 ${th.hypotheses.amp ? '✓' : '✗'} with η<sub>τ</sub> = 1 ${th.hypotheses.eta1 ? '✓' : '✗'}`);
    } else {
      const go = Mx.go, two = S.mode === 'two';
      big = two ? `U<sub>Past</sub> ∩ U<sub>Goal</sub> = {${go.target}} · ${go.binary}₂` : `R₆₄/ℐ<sub>Past</sub> · |U<sub>Past</sub>| = 8`;
      sub2 = two ? L(`ℐ<sub>Past</sub> 固定低位 010₂，ℐ<sub>Goal</sub> 固定高位 ${[S.bits[5], S.bits[4], S.bits[3]].join('')}₂，理想和只剩一态`, `ℐ<sub>Past</sub> fixes the low bits 010₂, ℐ<sub>Goal</sub> the high bits ${[S.bits[5], S.bits[4], S.bits[3]].join('')}₂: one state left`)
        : L('只有过去一端：8 条未来支路仍须盲搜', 'past only: 8 future branches still need a blind search');
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene]().map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const psiText = () => (S.psi === 'uni' ? '(1, …, 1)' : S.psi === 'skew' ? '(1, 1, 1, 1, 1, 1, 1, 3)' : 'e₀');
  const KEYS = {
    hourglass: ['过去—未来乘性守恒 |𝒬<sub>Past</sub>| × |U<sub>τ</sub>|', 'Past–future product |𝒬<sub>Past</sub>| × |U<sub>τ</sub>|'],
    order: ['⟨h, q⟩：A → B 对比 B → A', '⟨h, q⟩: A → B against B → A'],
    ledger: ['S<sub>Past</sub> + P<sub>Future</sub>', 'S<sub>Past</sub> + P<sub>Future</sub>'],
    throat: ['子视界重置的候选态数', 'Candidate states reset in the sub-horizon'],
    goal: ['共同延续态', 'Common continuation']
  };
  const NOTES_RO = {
    hourglass: ['R₆₄ 的每个理想都是某个子集 U 上取零的函数之全体，所以 ℐ<sub>τ</sub> = ℐ<sub>τ+1</sub> 恰当 U<sub>τ</sub> = U<sub>τ+1</sub>；吸收的切刀给出 𝔽₂ 和式见证。记录纤维数 |𝒬<sub>Past</sub>| 由页面逐态数出，再与 |U<sub>τ</sub>| 相乘。', 'Every ideal of R₆₄ is the set of functions vanishing on some subset U, so ℐ<sub>τ</sub> = ℐ<sub>τ+1</sub> exactly when U<sub>τ</sub> = U<sub>τ+1</sub>; an absorbed cut comes with an 𝔽₂ sum as its witness. The page counts the record fibres |𝒬<sub>Past</sub>| state by state, then multiplies by |U<sub>τ</sub>|.'],
    order: ['四元数乘积用 BigInt 逐分量算出；探针的 w 分量为 0，所以内积只看虚部，舞台画的是切片 w = 0。', 'The quaternion products are computed component by component in BigInt; the probes have w = 0, so the inner product sees only the imaginary parts, and the stage draws the slice w = 0.'],
    ledger: ['P<sub>Future</sub> = Tr(Ω²) 由 64 个矩阵元逐项平方求和，S<sub>Past</sub> 用闭式 η(2 − η)(1 − D₄/N⁴) 另算，二者之和用 BigInt 核对等于 1。轨道上的 η 取 1/3600 的整数倍时给出精确分数。', 'P<sub>Future</sub> = Tr(Ω²) is the sum of the squares of all 64 entries, S<sub>Past</sub> comes separately from the closed form η(2 − η)(1 − D₄/N⁴), and their sum is checked to be 1 in BigInt. When η on the rail is a multiple of 1/3600 the readouts are exact fractions.'],
    throat: ['只有触发前提 ① k = 3 与 ② |ψ<sub>i</sub>| = c > 0 且 η<sub>τ</sub> = 1 都成立时，k = 3 余核与 P<sub>Future</sub> = 1/8 的底板同时出现，本节的 MODEL 穿喉重置规则才触发；关掉任何一项，纯度回到 1 或余核变成 16 态，喉道不开。余核的 8 个态是布尔商 R₆₄/ℐ<sub>τ</sub> ≅ 𝔽₂<sup>U<sub>τ</sub></sup> 的坐标（共享记录标签 s<sub>τ</sub>；舞台是算例 A 的 τ = 3，标签 2 = 010₂），不是矩阵元：触发时 Ω = I₈/8 的非零非对角元由页面逐项数出为 0。重置的 64 个候选态来自 6 个新比特；56 个非对角槽位只在子帧另行初始化 η′ = 0 的等幅算符时重新开放。', 'Only when the triggers (1) k = 3 and (2) |ψ<sub>i</sub>| = c > 0 with η<sub>τ</sub> = 1 both hold do the k = 3 core and the floor P<sub>Future</sub> = 1/8 appear together, and the MODEL throat-reset rule of the section fires; switch any part off and the purity returns to 1 or the core becomes 16 states, and the throat stays shut. The 8 core states are coordinates of the Boolean quotient R₆₄/ℐ<sub>τ</sub> ≅ 𝔽₂<sup>U<sub>τ</sub></sup> (sharing the record tag s<sub>τ</sub>; the stage shows Example A at τ = 3, tag 2 = 010₂), not matrix entries: at the trigger the page counts the nonzero off-diagonal entries of Ω = I₈/8 one by one and finds 0. The 64 reset candidate states come from 6 fresh bits; the 56 off-diagonal slots reopen only if an η′ = 0 equal-amplitude operator is initialized on the sub-frame.'],
    goal: ['单端只有过去理想：U<sub>Past</sub> 有 8 态。双端把目标理想加进来：U<sub>Past</sub> ∩ U<sub>Goal</sub> 由 64 位掩码按位与算出，恰为一态 2 + 8(b₃ + 2b₄ + 4b₅)。', 'One-ended, only the past ideal acts: U<sub>Past</sub> has 8 states. Two-ended adds the goal ideal: U<sub>Past</sub> ∩ U<sub>Goal</sub> is the bitwise AND of two 64-bit masks, exactly one state 2 + 8(b₃ + 2b₄ + 4b₅).']
  };
  const FORMULA = {
    hourglass: 'f ∼τ g ⟺ f − g ∈ ℐτ · |𝒬Past| × |Uτ| = 2^k × 2^(6−k) ≡ 64',
    order: 'h_AB = e_A e_B = (1, 1, 1, +1) · h_BA = e_B e_A = (1, 1, 1, −1)',
    ledger: 'S_Past = η(2 − η)(1 − D₄/N⁴) · P_Future = Tr(Ω²) · S_Past + P_Future ≡ 1',
    throat: 'k = 3 ∧ |ψᵢ| = c ∧ η = 1 ⟹ Ω = I₈/8, P_Future = 1/8 · MODEL: 2⁶ = 64',
    goal: 'U_Past ∩ U_Goal = {2, 10, 18, 26, 34, 42, 50, 58} ∩ {40, …, 47} = {42}'
  };
  const CTL_NOTES = {
    hourglass: ['λ 驱动步数 τ = λn；舞台右上角换链，或用“单步”与“重置”逐拍走。', 'λ drives the step τ = λn; choose the chain top right, or walk it with Step and Reset.'],
    order: ['λ 把第二件事逐渐接通：h(λ) = (1 − λ)e<sub>X</sub> + λ e<sub>X</sub>e<sub>Y</sub>（过渡画面，MODEL）。右上角换次序与探针。', 'λ switches the second event on gradually: h(λ) = (1 − λ)e<sub>X</sub> + λ e<sub>X</sub>e<sub>Y</sub> (a transition picture, MODEL). Choose the order and the probe top right.'],
    ledger: ['λ 就是去相干进度 η。右上角换 ψ，或直接跳到有理节点 η ∈ {0, 1/3, 1/2, 1}。', 'λ is the decoherence progress η. Choose ψ top right, or jump to the rational nodes η ∈ {0, 1/3, 1/2, 1}.'],
    throat: ['λ 推动折叠、封装与重置。右上角逐项开关 MODEL 触发前提 ①、②；全部成立时按“穿喉引理重开”。', 'λ drives the folding, the encapsulation and the reset. Switch the parts of the MODEL triggers (1) and (2) top right; with all of them on, press Throat Lemma Reopen.'],
    goal: ['λ 先让过去理想筛选（前半程），再让目标理想筛选（后半程）。右上角切单端或双端，并翻转目标位 b₅ b₄ b₃。', 'λ lets the past ideal filter first (first half), then the goal ideal (second half). Choose one- or two-ended top right and flip the goal bits b₅ b₄ b₃.']
  };
  const PILLS = {
    hourglass: () => (S.chain === 'NN' ? '<strong>ℚ[X₁, X₂, …]</strong>' : `τ<sub>*</sub> <strong>${chainOf(S.chain).tauStar}</strong>`),
    order: () => `<strong>${S.order === 'ab' ? 'A → B' : S.order === 'ba' ? 'B → A' : 'A → B · B → A'}</strong>`,
    ledger: () => `η <strong>${etaExact(S.lam) ? qstr(etaQ(S.lam)) : fix(S.lam, 2)}</strong>`,
    throat: () => `<strong>${throatAudit(S.hyp).triggered ? '8 → 64' : '8 ↛ 64'}</strong>`,
    goal: () => (S.mode === 'two' ? `<strong>{${goalNow().target}}</strong>` : '<strong>|U<sub>Past</sub>| = 8</strong>')
  };
  /* the 64-badge matrix of permitted continuations */
  const u64 = $('u64');
  const badges = Array.from({ length: NST }, (_, w) => { const b = document.createElement('span'); b.className = 'b'; b.textContent = String(w); u64.appendChild(b); return b; });
  function drawMatrix(Mx) {
    let label, cls, list, stable = false;
    if (S.scene === 'goal') {
      const go = Mx.go, pIn = new Set(go.U_Past), gIn = new Set(go.U_Goal), both = new Set(go.intersection), two = S.mode === 'two';
      cls = (w) => (two ? (both.has(w) ? 'on lock' : pIn.has(w) ? 'past' : gIn.has(w) ? 'goal' : 'off') : (pIn.has(w) ? 'on' : 'off'));
      label = two ? L('U<sub>Past</sub>（品红框）、U<sub>Goal</sub>（紫框）与交集（青）', 'U<sub>Past</sub> (magenta frame), U<sub>Goal</sub> (violet frame) and their intersection (cyan)') : L('单端：U<sub>Past</sub>（青）', 'one-ended: U<sub>Past</sub> (cyan)');
      list = two ? `U<sub>Past</sub> ∩ U<sub>Goal</sub> = {${go.target}}` : `U<sub>Past</sub> = ${setText(go.U_Past)}`;
    } else {
      const { C, i } = Mx.hg;
      if (C.infinite) {
        cls = () => 'na';
        label = L('ℚ[X₁, X₂, …] 没有有限的状态集', 'ℚ[X₁, X₂, …] has no finite state set');
        list = `R<sub>∞</sub>/ℐ${sub(i)} ≅ ${C.quotient[i]}`;
      } else {
        const m = BigInt(`0x${C.masks[i]}`), U = C.sets[i];
        cls = (w) => (inMask(m, w) ? 'on' : 'off');
        label = L(`${CHAIN_NAMES[C.key][0]} · τ = ${i}：允许延续态 U${sub(i)} ⊆ {0, …, 63}`, `${CHAIN_NAMES[C.key][1]} · τ = ${i}: permitted continuations U${sub(i)} ⊆ {0, …, 63}`);
        stable = U.length > 0 && i >= C.tauStar;
        list = U.length === 0 ? `U${sub(i)} = ∅ · ℐ${sub(i)} = (1)` : `U${sub(i)} = ${U.length <= 16 ? setText(U) : `{${U.slice(0, 6).join(', ')}, …, ${U[U.length - 1]}}`} · |U${sub(i)}| = ${U.length} · <span class="vi">τ<sub>*</sub> = ${C.tauStar}${stable ? L('（已稳定）', ' (stable)') : ''}</span>`;
      }
    }
    badges.forEach((b, w) => { const c = `b ${cls(w)}`; if (b.className !== c) b.className = c; });
    u64.classList.toggle('stable', stable);
    $('roULabel').innerHTML = label; $('roU').innerHTML = list;
  }
  function drawText(Mx) {
    const phys = S.lens === 'phys', { C, i } = Mx.hg;
    $('roKeyLabel').innerHTML = S.scene === 'goal' && S.mode === 'one' ? L('过去允许延续态数 |U<sub>Past</sub>|', 'Past-permitted continuations |U<sub>Past</sub>|') : L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'hourglass') {
      if (C.infinite) { key = '∞'; ksub = ` · ${L('永不稳定', 'never stable')}`; }
      else if (C.sizes[i]) { key = `${C.fibres[i]} × ${C.sizes[i]} = ${C.products[i]}`; ksub = ` · ${C.ranks[i]} + ${6 - C.ranks[i]} = 6 bits`; }
      else { key = `${C.fibres[i]} × 0 = 0`; ksub = ` · ${L('矛盾：U = ∅', 'inconsistent: U = ∅')}`; }
    } else if (S.scene === 'order') { const pr = orderAudit().probes[S.probe]; key = `${mn(String(pr.ab))} : ${mn(String(pr.ba))}`;
      const abTxt = pr.ab === 0n ? L('准入', 'admitted') : L('阻断', 'blocked');
      const baTxt = pr.ba === 0n ? L('准入', 'admitted') : L('阻断', 'blocked');
      ksub = ` · ${abTxt} : ${baTxt}`;
      if (S.lam < 1) {   // a transition frame: the live ⟨h(λ), q⟩ pair the stage shows, the λ = 1 pair in brackets
        const q = imag(PROBES[S.probe].map(Number)), ipAB = v3.dot(imag(hAt('ab', S.lam)), q), ipBA = v3.dot(imag(hAt('ba', S.lam)), q);
        const actAb = Math.abs(ipAB) < 1e-12 ? L('准入', 'admitted') : L('阻断', 'blocked');
        const actBa = Math.abs(ipBA) < 1e-12 ? L('准入', 'admitted') : L('阻断', 'blocked');
        key = `${fmtIp(ipAB)} : ${fmtIp(ipBA)}`;
        ksub = ` · ${actAb} : ${actBa} (${L('终态 λ = 1：', 'at λ = 1: ')}${mn(String(pr.ab))} : ${mn(String(pr.ba))})`;
      } }
    else if (S.scene === 'ledger') { const led = etaExact(S.lam) ? ledgerCore(PSI[S.psi], etaQ(S.lam)) : null; key = led ? `${qstr(qparse(led.S))} + ${qstr(qparse(led.P))} = ${led.sum}` : `${fix(fLedger(S.psi, S.lam).S, 3)} + ${fix(fLedger(S.psi, S.lam).P, 3)} = 1`; ksub = ''; }
    else if (S.scene === 'throat') { const th = Mx.th; key = th.triggered ? `8 → ${th.reopened}` : '0'; ksub = th.triggered ? ` · ${L(`${th.resetBits} 个新比特，2<sup>${th.resetBits}</sup> 个候选态`, `${th.resetBits} fresh bits, 2<sup>${th.resetBits}</sup> candidates`)}` : ` · ${L('前提未全', 'hypotheses incomplete')}`; }
    else { const go = Mx.go; key = S.mode === 'two' ? `{${go.target}}` : '8'; ksub = S.mode === 'two' ? ` · ${go.binary}₂` : ` · ${L('未决支路', 'open branches')}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    drawMatrix(Mx);
    // the chain ledger of the hourglass
    if (C.infinite) $('roChain').innerHTML = L(`ℐ${sub(i)} = (X₁, …, X${sub(i)}) ⊊ ℐ${sub(i + 1)} · 严格跃迁 ${i} 次，继续下去永不停止 · 没有 τ<sub>*</sub>`, `ℐ${sub(i)} = (X₁, …, X${sub(i)}) ⊊ ℐ${sub(i + 1)} · ${i} strict jumps, and they never stop · no τ<sub>*</sub>`);
    else $('roChain').innerHTML = C.names.map((nm, j) => `<span class="${j < i ? (C.strict[j] ? 'st' : 'ab') : 'fu'}">${nm} = ${C.gens[j]}${j < i ? (C.strict[j] ? (C.sizes[j + 1] ? ' ⊊' : ' ⇒ (1)') : ' =') : ''}</span>`).join(' · ')
      + ` · ${L('严格跃迁', 'strict jumps')} ${C.jumps.filter((j) => j <= i).length} ≤ 64 · τ<sub>*</sub> = ${C.tauStar}`;
    const A = orderAudit(), pr = A.probes[S.probe];
    $('roOrder').innerHTML = `${S.scene === 'order' && S.lam < 1 ? L('终态 (λ = 1)：', 'endpoint (λ = 1): ') : ''}h<sub>AB</sub> = ${v4s(A.hAB)} · h<sub>BA</sub> = ${v4s(A.hBA)} · ${L('模方', 'norm²')} ${A.normAB} = ${A.normBA} · q = ${v4s(pr.q)}: ⟨h<sub>AB</sub>, q⟩ = ${mn(String(pr.ab))}, ⟨h<sub>BA</sub>, q⟩ = ${mn(String(pr.ba))}`;
    if (etaExact(S.lam)) {
      const led = ledgerCore(PSI[S.psi], etaQ(S.lam));
      $('roLedger').innerHTML = `ψ = ${psiText()} · η = ${qstr(qparse(led.eta))}: S<sub>Past</sub> = ${qstr(qparse(led.S))}, P<sub>Future</sub> = Tr(Ω²) = ${qstr(qparse(led.P))}, ${L('和', 'sum')} = ${led.sum} · ${L('对角底板', 'diagonal floor')} ${qstr(qparse(led.diagFloor))}`;
    } else {
      const fl = fLedger(S.psi, S.lam), base = ledgerCore(PSI[S.psi], '0');
      $('roLedger').innerHTML = `ψ = ${psiText()} · η ≈ ${fix(S.lam, 3)}: S<sub>Past</sub> ≈ ${fix(fl.S, 4)}, P<sub>Future</sub> = Tr(Ω²) ≈ ${fix(fl.P, 4)}, ${L('和', 'sum')} = 1 · ${L('对角底板', 'diagonal floor')} ${qstr(qparse(base.diagFloor))}`;
    }
    const th = Mx.th;
    $('roThroat').innerHTML = `k = ${th.k} · |ψ<sub>i</sub>| = c ${th.hypotheses.amp ? '✓' : '✗'} · η = ${th.hypotheses.eta1 ? '1' : '0'} · ${L('Ω 非零非对角元', 'nonzero off-diagonal entries of Ω')} ${th.offDiagonalNonzero} · P<sub>Future</sub> = ${qstr(qparse(th.P))}${th.epsilonSelf ? ' = ε<sub>self</sub>' : ''} · ${th.triggered ? L(`余核 ${th.coreSize} 态、标签 ${th.tag} = ${th.tagBits}₂ 进父帧头 → ${th.resetBits} 个新比特重置 ${th.reopened} 个候选态`, `core of ${th.coreSize}, tag ${th.tag} = ${th.tagBits}₂ into the parent header → ${th.resetBits} fresh bits reset ${th.reopened} candidate states`) : L('不触发', 'not triggered')}`;
    const go = Mx.go;
    $('roGoal').innerHTML = `U<sub>Past</sub> = ${setText(go.U_Past)} · U<sub>Goal</sub> = ${setText(go.U_Goal)} · ∩ = ${setText(go.intersection)} = 2 + 8 × ${(go.formula - 2) / 8}`;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = phys ? '<span class="zh">GR—QM 时间分界读法</span><span class="en">GR–QM READING</span>' : '<span class="zh">商环与旋量透镜</span><span class="en">RING &amp; SPINOR LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    let formula = FORMULA[S.scene];
    if (S.scene === 'goal') {
      const go = Mx.go;
      formula = S.mode === 'two'
        ? `U_Past ∩ U_Goal = {2, 10, 18, 26, 34, 42, 50, 58} ∩ {${go.U_Goal[0]}, …, ${go.U_Goal[7]}} = {${go.target}}`
        : 'U_Past = {2, 10, 18, 26, 34, 42, 50, 58} · |U_Past| = 8';
    } else if (S.scene === 'hourglass') {
      formula = C.infinite ? 'ℐ_τ = (X₁, …, X_τ) ⊊ ℐ_{τ+1} · R_∞/ℐ_τ ≅ ℚ[X_{τ+1}, X_{τ+2}, …]'
        : C.sizes[i] === 0 ? 'ℐ_τ = (1) = R₆₄ · U_τ = ∅ · |𝒬_Past| × |U_τ| = 64 × 0 = 0'
        : 'f ∼τ g ⟺ f − g ∈ ℐτ · |𝒬Past| × |Uτ| = 2^k × 2^(6−k) ≡ 64 (Uτ ≠ ∅)';
    }
    $('formula').textContent = formula;
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
    syncChoiceButtons();
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const A = chainOf('A'), B = chainOf('B'), B9 = chainOf('B9'), O = orderAudit(), th = throatAudit({ k3: true, amp: true, eta1: true }), go = goalAudit(1, 0, 1);
    const leds = ETA_KEYS.map((e) => ledgerCore(PSI.uni, e)), skew = ledgerCore(PSI.skew, '1/3');
    const zh = {
      chain: `算例 A 的 |U<sub>τ</sub>| 依次为 ${A.sizes.join(' → ')}，U₃ = ${setText(A.sets[3])}，τ<sub>*</sub> = ${A.tauStar}，c₄ = c₁ + c₃、c₅ = c₁ + c₂ + c₃；算例 B 为 ${B.sizes.join(' → ')}，U₆ = ${setText(B.sets[6])}，τ<sub>*</sub> = ${B.tauStar}；加上第 9 步 B₀ − 1，|U₉| = ${B9.sizes[9]}，τ<sub>*</sub>′ = ${B9.tauStar}；记录纤维数与 |U<sub>τ</sub>| 之积在相容的每一步都是 ${[...new Set(A.products.concat(B.products))].join('、')}`,
      order: `h<sub>AB</sub> = ${v4s(O.hAB)}，h<sub>BA</sub> = ${v4s(O.hBA)}，模方都是 ${O.normAB}，差 ${v4s(O.commutator)}；⟨h, q<sub>cand</sub>⟩ = ${mn(String(O.probes.cand.ab))} 与 ${mn(String(O.probes.cand.ba))}，⟨h, q′⟩ = ${mn(String(O.probes.alt.ab))} 与 ${mn(String(O.probes.alt.ba))}`,
      ledger: `等幅 ψ 在 η = 0、1/3、1/2、1 处 S<sub>Past</sub> + P<sub>Future</sub> = ${leds.map((l) => `${qstr(qparse(l.S))} + ${qstr(qparse(l.P))}`).join('、')}，和${leds.every((l) => l.unity) ? '都为 1' : '不全为 1'}；ψ = (1, …, 1, 3) 在 η = 1/3 处 ${qstr(qparse(skew.S))} + ${qstr(qparse(skew.P))} = ${skew.sum}`,
      throat: `触发前提全部成立时余核 ${setText(th.core)}，标签 ${th.tag} = ${th.tagBits}₂，Ω = I₈/8 的非零非对角元 ${th.offDiagonalNonzero} 个，P<sub>Future</sub> = ${qstr(qparse(th.P))}；MODEL 重置规则下折叠 ${th.folded} 个非余核态，${th.resetBits} 个新比特重置 ${th.reopened} 个候选态；子帧另行初始化 η′ = 0 的等幅算符时，重新开放的非对角槽位为 ${th.bridges} 个`,
      goal: `U<sub>Past</sub> ∩ U<sub>Goal</sub> = ${setText(go.intersection)}（${go.binary}₂）`
    };
    const en = {
      chain: `Example A has |U<sub>τ</sub>| = ${A.sizes.join(' → ')}, U₃ = ${setText(A.sets[3])}, τ<sub>*</sub> = ${A.tauStar}, c₄ = c₁ + c₃ and c₅ = c₁ + c₂ + c₃; Example B has ${B.sizes.join(' → ')}, U₆ = ${setText(B.sets[6])}, τ<sub>*</sub> = ${B.tauStar}; with the ninth cut B₀ − 1, |U₉| = ${B9.sizes[9]} and τ<sub>*</sub>′ = ${B9.tauStar}; the record fibres times |U<sub>τ</sub>| give ${[...new Set(A.products.concat(B.products))].join(', ')} at every consistent step`,
      order: `h<sub>AB</sub> = ${v4s(O.hAB)}, h<sub>BA</sub> = ${v4s(O.hBA)}, both of norm² ${O.normAB}, difference ${v4s(O.commutator)}; ⟨h, q<sub>cand</sub>⟩ = ${mn(String(O.probes.cand.ab))} and ${mn(String(O.probes.cand.ba))}, ⟨h, q′⟩ = ${mn(String(O.probes.alt.ab))} and ${mn(String(O.probes.alt.ba))}`,
      ledger: `for equal amplitudes at η = 0, 1/3, 1/2, 1: S<sub>Past</sub> + P<sub>Future</sub> = ${leds.map((l) => `${qstr(qparse(l.S))} + ${qstr(qparse(l.P))}`).join(', ')}, ${leds.every((l) => l.unity) ? 'each summing to 1' : 'not all summing to 1'}; ψ = (1, …, 1, 3) at η = 1/3 gives ${qstr(qparse(skew.S))} + ${qstr(qparse(skew.P))} = ${skew.sum}`,
      throat: `with every trigger on, the core is ${setText(th.core)}, tag ${th.tag} = ${th.tagBits}₂, Ω = I₈/8 has ${th.offDiagonalNonzero} nonzero off-diagonal entries and P<sub>Future</sub> = ${qstr(qparse(th.P))}; under the MODEL reset rule ${th.folded} non-core states fold and ${th.resetBits} fresh bits reset ${th.reopened} candidate states; an η′ = 0 equal-amplitude operator initialized on the sub-frame reopens ${th.bridges} off-diagonal slots`,
      goal: `U<sub>Past</sub> ∩ U<sub>Goal</sub> = ${setText(go.intersection)} (${go.binary}₂)`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.innerHTML = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    hourglass: ['沿 τ（相容步 U<sub>τ</sub> ≠ ∅）：过去比特 k 上升、未来比特 6 − k 下降，和为 6', 'Along τ (consistent U<sub>τ</sub> ≠ ∅): past bits k rise, future bits 6 − k fall, summing to 6'],
    order: ['沿 λ 的 ⟨h(λ), q⟩：A → B 与 B → A', '⟨h(λ), q⟩ along λ: A → B and B → A'],
    ledger: ['S<sub>Past</sub>(η) 与 P<sub>Future</sub>(η)，和恒为 1', 'S<sub>Past</sub>(η) and P<sub>Future</sub>(η), summing to 1'],
    throat: ['沿 λ：余核、折叠的非余核态与重置的候选态数', 'Along λ: the core, the folded non-core states and the reset candidates'],
    goal: ['盲搜分支数：单端对比双端', 'Branches left to search: one-ended against two-ended']
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sn = S.scene;
    $('plotTitle').innerHTML = L(...PLOTS[sn]);
    let meta = '';
    if (sn === 'hourglass') {
      const { C, i, n } = Mx.hg, nn = C.infinite;
      const g = kit.plot(cv, { x: [-0.2, n + 0.2], y: [-0.4, nn ? n + 0.6 : 6.9], pad });
      g.axes({ xTicks: Array.from({ length: n + 1 }, (_, k) => k), yTicks: nn ? [0, 2, 4, 6, 8] : [0, 2, 4, 6], xLabel: 'τ' });
      if (nn) {
        $('plotTitle').innerHTML = L('ℚ[X₁, X₂, …]：严格跃迁次数随 τ 无界增长', 'ℚ[X₁, X₂, …]: strict jump count grows with τ without bound');
        g.line(Array.from({ length: n + 1 }, (_, k) => [k, k]), P.magenta, { width: 2.4 });
        g.text(0.2, n - 0.4, L('严格跃迁次数 = τ（不停）', 'strict jumps = τ (no end)'), P.magenta, { align: 'left', size: 10.5 });
        meta = `τ = ${i} · ${L('无稳定步', 'no stabilization')}`;
      } else {
        // k and 6 − k exist only where U_t ≠ ∅; the consistent steps are the prefix 0 … lastOk
        const ks = C.ranks.map((k) => (k == null ? 6 : k)), ok = C.sizes.map((s) => s > 0), lastOk = ok.lastIndexOf(true);
        const okT = Array.from({ length: lastOk + 1 }, (_, t) => t);
        g.hline(6, P.ink, { dash: [4, 3], alpha: 0.7 });
        g.line(okT.map((t) => [t, ks[t]]), P.magenta, { width: 2.4 });
        g.line(okT.map((t) => [t, 6 - ks[t]]), P.cyan, { width: 2.4 });
        g.vline(C.tauStar, P.violet, { dash: [3, 3] });
        g.vline(i, P.ink, { alpha: 0.8 });
        g.text(C.tauStar + 0.1, 6.45, `τ_{*} = ${C.tauStar}`, P.violet, { align: 'left', size: 10.5 });
        g.text(0.1, 6.45, 'k + (6 − k) = 6 (U_{τ} ≠ ∅)', P.ink, { align: 'left', size: 10 });
        ok.forEach((o, t) => {   // an empty locus U_t = ∅ (ℐ_t = (1)) is a marked point, not 6 − k = 0 future bits
          if (o) return;
          g.dot(t, 0, P.magenta, 4.5);
          g.text(t - 0.15, 0.9, `U${sub(t)} = ∅ · ℐ${sub(t)} = (1)`, P.magenta, { align: 'right', size: 10 });
        });
        meta = ok[i] ? `k = ${ks[i]} · 6 − k = ${6 - ks[i]}` : L(`U${sub(i)} = ∅ · ℐ${sub(i)} = (1)：没有允许延续态`, `U${sub(i)} = ∅ · ℐ${sub(i)} = (1): no permitted continuation`);
      }
    } else if (sn === 'order') {
      const g = kit.plot(cv, { x: [0, 1], y: [-2.4, 2.4], pad });
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [-2, -1, 0, 1, 2], xLabel: 'λ' });
      const q = imag(PROBES[S.probe].map(Number)), xs = Array.from({ length: 51 }, (_, k) => k / 50);
      g.hline(0, P.ink, { dash: [2, 3] });
      g.line(xs.map((l) => [l, v3.dot(imag(hAt('ab', l)), q)]), P.cyan, { width: 2.4 });
      g.line(xs.map((l) => [l, v3.dot(imag(hAt('ba', l)), q)]), P.magenta, { width: 2.4 });
      g.vline(S.lam, P.ink, { alpha: 0.8 });
      g.text(0.03, 1.9, 'A → B', P.cyan, { align: 'left', size: 10.5 }); g.text(0.97, -1.9, 'B → A', P.magenta, { align: 'right', size: 10.5 });
      // same pairing names and digits as the stage labels: h_XY(λ) off the endpoint, h_XY at λ = 1
      const hm = (k) => (S.lam === 1 ? `h_${k}` : `h_${k}(λ)`);
      meta = `⟨${hm('AB')}, q⟩ = ${fmtIp(v3.dot(imag(hAt('ab', S.lam)), q))} · ⟨${hm('BA')}, q⟩ = ${fmtIp(v3.dot(imag(hAt('ba', S.lam)), q))}`;
    } else if (sn === 'ledger') {
      const g = kit.plot(cv, { x: [0, 1], y: [-0.05, 1.12], pad }), xs = Array.from({ length: 101 }, (_, k) => k / 100), fl = xs.map((e) => fLedger(S.psi, e));
      g.axes({ xTicks: [0, 1 / 3, 0.5, 1], yTicks: [0, 0.5, 1], xLabel: 'η' });
      g.hline(1, P.ink, { dash: [4, 3] });
      g.hline(fl[0].ratio, P.violet, { dash: [3, 3], alpha: 0.7 });
      g.line(fl.map((f, k) => [xs[k], f.S]), P.magenta, { width: 2.4 });
      g.line(fl.map((f, k) => [xs[k], f.P]), P.cyan, { width: 2.4 });
      g.vline(S.lam, P.ink, { alpha: 0.8 });
      g.text(0.02, 1.06, 'S_{Past} + P_{Future} = 1', P.ink, { align: 'left', size: 10 });
      const f = fLedger(S.psi, S.lam);
      meta = `S = ${fix(f.S, 3)} · P = ${fix(f.P, 3)}`;
    } else if (sn === 'throat') {
      const g = kit.plot(cv, { x: [0, 1], y: [-3, 70], pad }), xs = Array.from({ length: 101 }, (_, k) => k / 100), on = Mx.th.triggered;
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [0, 8, 32, 56, 64], xLabel: 'λ' });
      g.line(xs.map((l) => [l, on ? 56 * (1 - smooth(l / 0.42)) : 64 - Mx.th.coreSize]), P.magenta, { width: 2.2 });
      g.line(xs.map((l) => [l, on ? 8 * (1 - smooth((l - 0.38) / 0.17)) : Mx.th.coreSize]), P.violet, { width: 1.6, dash: [3, 3] });
      g.line(xs.map((l) => [l, on ? 64 * smooth((l - 0.55) / 0.45) : 0]), P.cyan, { width: 2.4 });
      g.vline(S.lam, P.ink, { alpha: 0.8 });
      meta = on ? L('8 → 父帧头 → 2⁶ = 64', '8 → parent header → 2⁶ = 64') : L('不触发', 'not triggered');
    } else {
      const g = kit.plot(cv, { x: [0, 3], y: [0, 9.5], pad }), go = Mx.go;
      g.axes({ xTicks: [], yTicks: [0, 1, 8], xLabel: '' });
      g.rect(0.2, 0, 0.8, 8, P.magenta, { alpha: 0.8 }); g.rect(1.2, 0, 1.8, 8, P.violet, { alpha: 0.8 }); g.rect(2.2, 0, 2.8, go.intersection.length, P.cyan, { alpha: 0.9 });
      g.text(0.5, 8.6, 'U_{Past}', P.magenta, { size: 10 }); g.text(1.5, 8.6, 'U_{Goal}', P.violet, { size: 10 }); g.text(2.5, 1.6, '∩', P.cyan, { size: 11 });
      meta = `8 · 8 · ${go.intersection.length}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fmtIp(v) : two;
  };
  const tauText = (t) => {
    if (S.scene === 'hourglass') { const n = chainOf(S.chain).n, i = Math.min(n, Math.floor(clamp(t, 0, 1) * n + 1e-9)); return `τ ${i} <small>/ ${S.chain === 'NN' ? '…' : n}</small>`; }
    if (S.scene === 'ledger') return `η ${fmtProg(t)} <small>/ 1</small>`;
    return `λ ${fmtProg(t)} <small>/ 1</small>`;
  };
  const fLam = kit.field($('lamField'), { fmt: fmtProg, onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const paint = kit.painter(() => {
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
  function syncChoiceButtons() {
    document.querySelectorAll('#hypGrp [data-hyp]').forEach((b) => b.setAttribute('aria-pressed', String(!!S.hyp[b.dataset.hyp])));
    document.querySelectorAll('#bitGrp [data-bit]').forEach((b) => {
      const v = S.bits[b.dataset.bit], t = `b${sub(b.dataset.bit)} = ${v}`;
      b.setAttribute('aria-pressed', String(v === 1)); b.disabled = S.mode !== 'two';
      if (b.textContent !== t) b.textContent = t;
    });
    const on = throatAudit(S.hyp).triggered, rb = $('reopenBtn');
    if (rb.disabled === on) rb.disabled = !on;
    const C = chainOf(S.chain), n = C.n, i = Math.min(n, Math.floor(S.lam * n + 1e-6)), sb = $('stepBtn');
    if (sb.disabled !== (i >= n)) sb.disabled = i >= n;
  }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'hourglass'; sceneChips.set(S.scene, true); showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'alg'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  function setChain(v) { S.chain = CHAIN_KEYS.includes(v) ? v : 'A'; chainChips.set(S.chain, true); $('tau').innerHTML = tauText(S.lam); }
  function setOrder(v) { S.order = ORDER_KEYS.includes(v) ? v : 'both'; orderChips.set(S.order, true); }
  function setProbe(v) { S.probe = PROBE_KEYS.includes(v) ? v : 'cand'; probeChips.set(S.probe, true); }
  function setPsi(v) { S.psi = PSI_KEYS.includes(v) ? v : 'uni'; psiChips.set(S.psi, true); }
  function setMode(v) { S.mode = v === 'one' ? 'one' : 'two'; modeChips.set(S.mode, true); }
  function setHyp(h) { for (const k of ['k3', 'amp', 'eta1']) if (h && h[k] != null) S.hyp[k] = !!h[k]; }
  function setBits(b) { if (!b) return; if (Array.isArray(b)) { S.bits[5] = b[0] ? 1 : 0; S.bits[4] = b[1] ? 1 : 0; S.bits[3] = b[2] ? 1 : 0; } else for (const k of ['5', '4', '3']) if (b[k] != null) S.bits[k] = b[k] ? 1 : 0; }
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  const chainChips = kit.chips($('chainChips'), 'chain', (v) => { leave(); setChain(v); clock.set(0); paint(); });
  const orderChips = kit.chips($('orderChips'), 'order', (v) => { stopBootPlay(); cards.mark(null); setOrder(v); paint(); });
  const probeChips = kit.chips($('probeChips'), 'probe', (v) => { stopBootPlay(); cards.mark(null); setProbe(v); paint(); });
  const psiChips = kit.chips($('psiChips'), 'psi', (v) => { stopBootPlay(); cards.mark(null); setPsi(v); paint(); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { stopBootPlay(); cards.mark(null); setMode(v); paint(); });
  $('etaChips').addEventListener('click', (ev) => { const b = ev.target.closest('[data-eta]'); if (!b) return; ev.stopPropagation(); leave(); clock.set(qnum(qparse(b.dataset.eta))); release(ev); });
  $('hypGrp').addEventListener('click', (ev) => { const b = ev.target.closest('[data-hyp]'); if (!b) return; ev.stopPropagation(); leave(); S.hyp[b.dataset.hyp] = !S.hyp[b.dataset.hyp]; paint(); release(ev); });
  $('reopenBtn').addEventListener('click', (ev) => { ev.stopPropagation(); if (!throatAudit(S.hyp).triggered) return; stopBootPlay(); cards.mark(null); clock.set(0); clock.play(); release(ev); });
  $('bitGrp').addEventListener('click', (ev) => { const b = ev.target.closest('[data-bit]'); if (!b || b.disabled) return; ev.stopPropagation(); leave(); S.bits[b.dataset.bit] ^= 1; paint(); release(ev); });
  function stepHourglass() {
    if (S.scene !== 'hourglass') { setScene('hourglass', true); sc.view(VIEWS.hourglass, TRV.still ? 0 : 600); }
    leave();
    const n = chainOf(S.chain).n, i = Math.min(n, Math.floor(S.lam * n + 1e-6));
    clock.set(Math.min(n, i + 1) / n);
    paint.now();
    return chainAt(S.chain, Math.min(n, i + 1));
  }
  function resetHourglass() {
    if (S.scene !== 'hourglass') { setScene('hourglass', true); sc.view(VIEWS.hourglass, TRV.still ? 0 : 600); }
    leave(); clock.set(0); paint.now();
    return chainAt(S.chain, 0);
  }
  $('stepBtn').addEventListener('click', (ev) => { ev.stopPropagation(); stepHourglass(); release(ev); });
  $('resetBtn').addEventListener('click', (ev) => { ev.stopPropagation(); resetHourglass(); release(ev); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'alg' ? 'phys' : 'alg'); });
  kit.keys({ l: () => setLens(S.lens === 'alg' ? 'phys' : 'alg') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'noetherian-past-chain-64-conservation': { scene: 'hourglass', chain: 'A', play: true, still: 'end' },
    'nonabelian-history-order-cone-tilt': { scene: 'order', order: 'both', probe: 'cand', play: true, still: 'end' },
    'gr-past-qm-future-unity-ledger': { scene: 'ledger', psi: 'uni', play: true, still: 'end' },
    'klein-throat-lemma-encapsulation-reopen': { scene: 'throat', hyp: { k3: true, amp: true, eta1: true }, play: true, still: 'end' },
    'dual-ended-goal-42-timeline-lock': { scene: 'goal', mode: 'two', bits: [1, 0, 1], play: true, still: 'end' }
  };
  const NOTES = {
    'noetherian-past-chain-64-conservation': ['§38.23 的模型表示（MODEL）。上腔 4 × 4 × 4 的青色晶格是 64 个状态 ω ∈ {0, …, 63}，下腔每落下一块品红板就是一条过去定义 c<sub>τ</sub>。算例 A 依次切 B₀、B₁ − 1、B₂：允许延续态 64 → 32 → 16 → 8，U₃ = {2, 10, 18, 26, 34, 42, 50, 58}。第 4、5 刀 c₄ = c₁ + c₃、c₅ = c₁ + c₂ + c₃ 已在 ℐ₃ 里，只落成两层薄玻璃，8 个青块一个不少：紫环标出最小稳定步 τ<sub>*</sub> = 3。右上角换算例 B（τ<sub>*</sub> = 6，只剩 {42}）、矛盾第 9 步或非诺特链，用“单步”“重置”逐拍走。', 'A MODEL representation of §38.23. The cyan 4 × 4 × 4 lattice in the upper chamber is the 64 states ω ∈ {0, …, 63}; each magenta slab that settles in the lower chamber is one past definition c<sub>τ</sub>. Example A cuts B₀, B₁ − 1, B₂: the permitted continuations go 64 → 32 → 16 → 8, U₃ = {2, 10, 18, 26, 34, 42, 50, 58}. The fourth and fifth cuts c₄ = c₁ + c₃ and c₅ = c₁ + c₂ + c₃ already lie in ℐ₃, settle only as thin glass and remove none of the 8 cyan cubes: the violet ring marks the minimal stabilization step τ<sub>*</sub> = 3. Top right, switch to Example B (τ<sub>*</sub> = 6, only {42} left), the inconsistent ninth cut or the non-Noetherian chain, and walk it with Step and Reset.'],
    'nonabelian-history-order-cone-tilt': ['§38.23 的模型表示（MODEL）。两件历史 e<sub>A</sub> = (1, 1, 0, 0)、e<sub>B</sub> = (1, 0, 1, 0) 按相反次序相乘：h<sub>AB</sub> = (1, 1, 1, +1)，h<sub>BA</sub> = (1, 1, 1, −1)。舞台画 ℤ⁴ 的切片 w = 0：青盘是 A → B 的准入平面 ⟨h<sub>AB</sub>, q⟩ = 0，品红盘是 B → A 的平面。终态 λ = 1 时，墨色珠 q<sub>cand</sub> = (0, 0, −1, +1) 落在青盘上（内积 0，青环），离品红盘差一段品红虚线（内积 −2）。右上角换探针 (0, 0, +1, +1)，准入翻过来。', 'A MODEL representation of §38.23. Two historical events e<sub>A</sub> = (1, 1, 0, 0) and e<sub>B</sub> = (1, 0, 1, 0) multiplied in opposite orders give h<sub>AB</sub> = (1, 1, 1, +1) and h<sub>BA</sub> = (1, 1, 1, −1). The stage draws the slice w = 0 of ℤ⁴: the cyan disc is the admission plane ⟨h<sub>AB</sub>, q⟩ = 0 of A → B, the magenta disc the plane of B → A. At the endpoint λ = 1, the ink bead q<sub>cand</sub> = (0, 0, −1, +1) sits on the cyan disc (inner product 0, cyan ring) and misses the magenta disc by a dashed magenta segment (inner product −2). Choose the probe (0, 0, +1, +1) top right and the admission flips.'],
    'gr-past-qm-future-unity-ledger': ['§38.23 的模型表示（MODEL）。8 × 8 板是世界算符 Ω(ψ, η)，柱高是 |Ω<sub>ij</sub>|：8 根紫色对角记录柱不随 η 变，56 座青色相干桥按 1 − η 缩短，缩掉的部分是品红玻璃帽。右边一根柱子下段青色是 P<sub>Future</sub> = Tr(Ω²)，上段品红是 S<sub>Past</sub>，总高恒为 1。等幅 ψ 在 η = 0、1/3、1/2、1 处依次给出 0 + 1、35/72 + 37/72、21/32 + 11/32、7/8 + 1/8，紫环是底板 D₄/N⁴ = 1/8。右上角换 ψ：(1, …, 1, 3) 同样守恒，e₀ 纯度恒为 1。', 'A MODEL representation of §38.23. The 8 × 8 board is the world operator Ω(ψ, η), each column as tall as |Ω<sub>ij</sub>|: the 8 violet diagonal record pillars do not change with η, the 56 cyan coherent bridges shrink by 1 − η, and the part they lose is the magenta glass cap. On the right one column carries P<sub>Future</sub> = Tr(Ω²) in cyan below and S<sub>Past</sub> in magenta above, its total height always 1. Equal amplitudes give 0 + 1, 35/72 + 37/72, 21/32 + 11/32 and 7/8 + 1/8 at η = 0, 1/3, 1/2, 1, and the violet ring is the floor D₄/N⁴ = 1/8. Choose ψ top right: (1, …, 1, 3) conserves too, and e₀ keeps purity 1.'],
    'klein-throat-lemma-encapsulation-reopen': ['§38.23 的模型表示（MODEL）。下半是 k = 3 的余核：布尔商 R₆₄/ℐ₃ ≅ 𝔽₂<sup>U₃</sup> 的 8 个青块 {2, 10, 18, 26, 34, 42, 50, 58} 都以 2 = 010₂ 结尾，其余 56 个品红小块是被排除的非余核态，即中间推导的商。触发前提 ① k = 3 与 ② |ψ<sub>i</sub>| = c > 0 且 η<sub>τ</sub> = 1 都成立时，Ω = I₈/8 没有非零非对角元，P<sub>Future</sub> = 1/8 = ε<sub>self</sub>。按本节另立的 MODEL 重置规则，品红小块折叠消失，8 个青块缩进喉道上的紫色父帧头（标签 2），上半由 6 个新的局部比特重置出 2<sup>6</sup> = 64 个青色候选态。右上角关掉任何一条前提，喉道就不开（品红虚环）。', 'A MODEL representation of §38.23. Below is the k = 3 core: the 8 cyan cubes {2, 10, 18, 26, 34, 42, 50, 58} of the Boolean quotient R₆₄/ℐ₃ ≅ 𝔽₂<sup>U₃</sup> all end in 2 = 010₂, and the other 56 small magenta cubes are the excluded non-core states, the quotients of intermediate derivation steps. When the triggers (1) k = 3 and (2) |ψ<sub>i</sub>| = c > 0 with η<sub>τ</sub> = 1 both hold, Ω = I₈/8 has no nonzero off-diagonal entry and P<sub>Future</sub> = 1/8 = ε<sub>self</sub>. Under the separate MODEL reset rule of the section the magenta cubes fold away, the 8 cyan cubes shrink into the violet parent header at the throat (tag 2), and 6 fresh local bits reset 2<sup>6</sup> = 64 cyan candidate states above. Switch any trigger off top right and the throat stays shut (dashed magenta ring).'],
    'dual-ended-goal-42-timeline-lock': ['§38.23 的模型表示（MODEL）。下方品红锥是过去理想 ℐ<sub>Past</sub> = (B₀, B₁ − 1, B₂)：前半程把 64 态筛成 U<sub>Past</sub> = {2, 10, 18, 26, 34, 42, 50, 58}。上方紫锥是未来目标理想 ℐ<sub>Goal</sub> = (B₃ − 1, B₄, B₅ − 1)，紫色虚线框住 U<sub>Goal</sub> = {40, …, 47}：后半程两束约束只剩一个青块 42 = 101010₂，紫环锁住它。右上角切到单端，8 条支路都还在；翻转 b₅ b₄ b₃，交集落到另一个核心态 2 + 8(b₃ + 2b₄ + 4b₅)。', 'A MODEL representation of §38.23. The magenta cone below is the past ideal ℐ<sub>Past</sub> = (B₀, B₁ − 1, B₂): in the first half it sifts the 64 states down to U<sub>Past</sub> = {2, 10, 18, 26, 34, 42, 50, 58}. The violet cone above is the future goal ideal ℐ<sub>Goal</sub> = (B₃ − 1, B₄, B₅ − 1), and the dashed violet box frames U<sub>Goal</sub> = {40, …, 47}: in the second half the two sets of constraints leave a single cyan cube 42 = 101010₂, locked by a violet ring. Switch to one-ended top right and all 8 branches remain; flip b₅ b₄ b₃ and the intersection moves to another core state 2 + 8(b₃ + 2b₄ + 4b₅).']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'noetherian-past-chain-64-conservation': ['MODEL：算例 A 64 → 32 → 16 → 8 后，c₄、c₅ 被吸收，紫环标出 τ* = 3。', 'MODEL: Example A goes 64 → 32 → 16 → 8, then absorbs c₄ and c₅; the violet ring marks τ* = 3.'],
    'nonabelian-history-order-cone-tilt': ['MODEL：终态 λ = 1 时，q = (0, 0, −1, +1) 在青盘 A → B 上内积为 0，离品红盘 B → A 差 −2。', 'MODEL: at λ = 1, q = (0, 0, −1, +1) has inner product 0 on the cyan A → B disc and −2 against the magenta B → A disc.'],
    'gr-past-qm-future-unity-ledger': ['MODEL：η = 1 时青色桥全部折成品红，S + P = 7/8 + 1/8 = 1。', 'MODEL: at η = 1 every cyan bridge has folded into magenta, S + P = 7/8 + 1/8 = 1.'],
    'klein-throat-lemma-encapsulation-reopen': ['MODEL：Ω = I₈/8 时标签 2 收进紫色父帧头，6 个新比特在上方重置 64 个候选态。', 'MODEL: at Ω = I₈/8 the tag 2 enters the violet parent header and 6 fresh bits reset 64 candidates above.'],
    'dual-ended-goal-42-timeline-lock': ['MODEL：品红过去锥与紫色目标锥只留下一个青块 42 = 101010₂。', 'MODEL: the magenta past cone and the violet goal cone leave one cyan cube, 42 = 101010₂.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    if (p.chain != null) setChain(p.chain);
    if (p.order != null) setOrder(p.order);
    if (p.probe != null) setProbe(p.probe);
    if (p.psi != null) setPsi(p.psi);
    if (p.hyp != null) setHyp(p.hyp);
    if (p.mode != null) setMode(p.mode);
    if (p.bits != null) setBits(p.bits);
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.23 的模型表示，MODEL）：换场景、换链、单步或重置、换次序与探针、换 ψ 与 η、开关穿喉前提、翻转目标位，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (a MODEL representation of §38.23): switch the scene, the chain, Step or Reset, the order and the probe, ψ and η, the throat hypotheses or the goal bits, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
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
  const stateNow = () => {
    const hs = hgState(S.lam);
    return { preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing,
      chain: S.chain, tau: hs.i, order: S.order, probe: S.probe, psi: S.psi, eta: S.lam, hyp: Object.assign({}, S.hyp), mode: S.mode, bits: [S.bits[5], S.bits[4], S.bits[3]] };
  };
  const readState = () => clone(Object.assign(stateNow(), {
    hourglass: chainAt(S.chain, hgState(S.lam).i), order: orderAudit(), ledger: etaExact(S.lam) ? ledgerCore(PSI[S.psi], etaQ(S.lam)) : null,
    throat: throatAudit(S.hyp), goal: goalNow(), camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME,
    model: 'MODEL representation of §38.23'
  }));
  window.__PAST_FUTURE_LAB__ = Object.freeze({
    get state() { return readState(); },
    getState() { return readState(); },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      o = o || {};
      leave();
      if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
      if (o.lens != null) setLens(o.lens, true);
      if (o.chain != null) setChain(o.chain);
      if (o.order != null) setOrder(o.order);
      if (o.probe != null) setProbe(o.probe);
      if (o.psi != null) setPsi(o.psi);
      if (o.hyp != null) setHyp(o.hyp);
      if (o.mode != null) setMode(o.mode);
      if (o.bits != null) setBits(o.bits);
      if (o.tau != null) { const n = chainOf(S.chain).n; clock.set(clamp(Number(o.tau), 0, n) / n); }
      else if (o.eta != null) clock.set(clamp(qnum(qparse(o.eta)), 0, 1));
      else if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      paint.now();
      return readState();
    },
    stepHourglass, resetHourglass,
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle's anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** U_τ ⊆ {0, …, 63} of a chain ('A', 'B', 'B9'; null for 'NN'); τ defaults to the end of the chain. */
    permittedContinuations: (chain = S.chain, tau) => permittedContinuations(chain, tau),
    /** The minimal stabilization step τ_* of a chain (null for the non-Noetherian chain). */
    stabilizationStep: (chain = S.chain) => stabilizationStep(chain),
    /** S_Past, P_Future = Tr(Ω²) and their sum as exact fractions; ψ is a key ('uni', 'skew', 'e0') or 8 rationals. */
    pastFutureLedger: (psi = S.psi, eta) => pastFutureLedger(psi, eta == null ? (etaExact(S.lam) ? qasc(etaQ(S.lam)) : '1') : eta),
    chainAudit: (chain = S.chain) => clone(chainOf(chain)),
    orderAudit: () => clone(orderAudit()),
    throatAudit: (h = S.hyp) => clone(throatAudit(h)),
    goalAudit: (b5 = S.bits[5], b4 = S.bits[4], b3 = S.bits[3]) => clone(goalAudit(b5, b4, b3))
  });
  window.TRV_THUMB = () => { cards.pick('noetherian-past-chain-64-conservation'); clock.pause(); clock.set(1); sc.view([VIEWS.hourglass[0], VIEWS.hourglass[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial('noetherian-past-chain-64-conservation'));
  booting = false;
  paint();
})();
