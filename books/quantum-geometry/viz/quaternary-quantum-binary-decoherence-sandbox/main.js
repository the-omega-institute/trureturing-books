/* OMEGA//BASE4-DECOH · Binary as the decoherence definition inside base 4 (§38.27, MODEL)
   One rail λ ∈ [0, 1], a selected cell w ∈ 0..63 and one or two choices per scene drive five scenes drawn as lit solids
   (kit.solid) on the 4³ Morton lattice, all of them a MODEL representation of §38.27, not a standalone theorem:
     morton  W₄(G, P) = Σ(2gₖ + pₖ)4ᵏ places the 64 entries |G⟩⟨P| of an 8 × 8 matrix on the 64 cells; λ scans the
             Morton Z curve and tests S(w) = (w ⊕ (w ≫ 1)) ∧ 21: the 8 corners (S = 0, G = P) light violet, the 56
             bridges (S ≠ 0) cyan; or (fold) the 64 tiles of the board fly into the lattice.
     frob    after the CNOT relabelling q̃ₖ = 2(gₖ ⊕ pₖ) + pₖ each digit is an element of 𝔽₄ = {0, 1, ω, ω²}; the
             Frobenius map z ↦ z² fixes 𝔽₂ and swaps ω ↔ ω²; on the cells it fixes 8 and swaps 28 pairs (on Morton
             digits it is the transpose (G, P) ↦ (P, G); 42 ↔ 21 is a pair). λ turns the dial and the pair waltzes.
     div2    q̃ₖ = 2(q̃ₖ div 2) + q̃ₖ mod 2: the quotient G ⊕ P labels 8 blocks, the remainder P the cells inside;
             pinching keeps the block 000 and zeroes the other 56 cells; ‖D_λρ‖² = ‖𝒫ρ‖² + (1 − λ)²‖ρ − 𝒫ρ‖² drawn
             as Pythagorean squares, or (relabel) the cells move from Morton positions into the blocks.
     poles   42 = 222₄ = |111⟩⟨000| and 21 = 111₄ = |000⟩⟨111| on the body diagonal, 42 ⊕ 21 = 63; the GHZ state or
             (1/8)J₈ under D_λ, or the axis ladder 64 → 32 → 16 → 8; the bit register and the purity column.
     stab    the 8 Z strings Zᶻ: (1/k)Σ_{z<k} Zᶻ ρ Zᶻ multiplies |G⟩⟨P| by the mean of (−1)^popc(z ∧ (G ⊕ P)); at k = 8 it
             is the pinching 𝒫, a second pass changes nothing (𝒫² = 𝒫); or half-strength dephasing n times (2⁻ⁿ).
   Masks, codes, counts and 𝔽₄ arithmetic are JavaScript integers; matrix entries, norms, purities and token averages
   at rational benchmarks are BigInt fractions (NUM); continuous λ transitions are IEEE-754 and shown with ≈ (MODEL).
   Colours come from TRV.palette at every frame: violet, cyan, magenta, their mix with violet, ink and dim on the
   stage; amber only for the current choice (the selected cell, the rail and the handle).
   Read-only probe: window.__VIZ_API__ (alias window.__BASE4_DECOH_LAB__). */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI;
  const O3 = [0, 0, 0];
  const SCENES = ['morton', 'frob', 'div2', 'poles', 'stab'];
  const VIEWS = { morton: [-0.62, 0.42], frob: [-0.5, 0.36], div2: [-0.36, 0.3], poles: [-0.5, 0.34], stab: [-0.5, 0.44] };
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? SUBS[+c] : c)).join('');
  const sup = (n) => String(n).split('').map((c) => (c >= '0' && c <= '9' ? '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c] : c)).join('');
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const setStr = (a) => `{${a.join(', ')}}`;
  const QT = '<span class="tq">q</span>';
  const DIV_DIGIT = `2 · (${QT}ₖ div 2) + ${QT}ₖ mod 2`;
  const W64 = Array.from({ length: 64 }, (_, w) => w);
  const R8 = [0, 1, 2, 3, 4, 5, 6, 7];

  /* ---------- exact integer bit arithmetic ---------- */
  const popc = (n) => { let c = 0; for (let m = n; m; m >>= 1) c += m & 1; return c; };
  const bin = (n, k) => n.toString(2).padStart(k, '0');
  const dig = (w, k) => (w >> (2 * k)) & 3;
  const b4 = (w) => `${dig(w, 2)}${dig(w, 1)}${dig(w, 0)}₄`;
  /** Parallel bit extract (BMI2 PEXT) on 6 bits: the bits of w under mask, packed to the right. */
  const pext = (w, mask) => { let r = 0, k = 0; for (let b = 0; b < 6; b++) if ((mask >> b) & 1) { r |= ((w >> b) & 1) << k; k++; } return r; };
  /** W₄(G, P) = Σ (2gₖ + pₖ)4ᵏ. */
  const W4 = (G, Pp) => { let w = 0; for (let k = 0; k < 3; k++) w += (2 * ((G >> k) & 1) + ((Pp >> k) & 1)) << (2 * k); return w; };
  const Gof = (w) => pext(w, 0x2A), Pof = (w) => pext(w, 0x15);
  const syn = (w) => (w ^ (w >> 1)) & 21;
  const synBits = (w) => pext(syn(w), 0x15);      // G ⊕ P as three bits
  const cnotW = (w) => w ^ ((w & 21) << 1);         // q̃ₖ = 2(gₖ ⊕ pₖ) + pₖ on every axis
  const frobW = (w) => ((w & 21) << 1) | ((w & 42) >> 1);   // swap the Morton digits 1 ↔ 2: (G, P) ↦ (P, G)
  const rotW = (w) => ((w << 2) & 63) | (w >> 4);   // the three-cycle of the axes, digit k → k + 1
  const rot3 = (g) => ((g << 1) & 7) | (g >> 2);    // the same three-cycle on a 3-bit label
  const PAULI = ['I', 'Z', 'X', 'Y'], F4N = ['0', '1', 'ω', 'ω²'];
  /** 𝔽₄ = 𝔽₂[ω]/(ω² + ω + 1) on codes a + 2b ↔ a + bω: (a + bω)(c + dω) = (ac + bd) + (ad + bc + bd)ω. */
  const f4mul = (x, y) => { const a = x & 1, b = x >> 1, c = y & 1, d = y >> 1; return ((a & c) ^ (b & d)) | (((a & d) ^ (b & c) ^ (b & d)) << 1); };
  const ket3 = (n) => bin(n, 3);
  const DIAG = W64.filter((w) => syn(w) === 0);
  const POLE = (w) => w === 42 || w === 21;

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
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qstr = (a) => mn(a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const Q0 = Q(0), Q1 = Q(1), QH = Q(1, 2);
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));
  /** λ as an exact rational when it sits on a benchmark (0, 1/2, 1), else null. */
  const lamExact = (lam) => (Math.abs(lam) < 1e-9 ? Q0 : Math.abs(lam - 0.5) < 1e-9 ? QH : Math.abs(lam - 1) < 1e-9 ? Q1 : null);

  /* the three states of the page, as exact entries on the 64 Morton cells (real symmetric, trace 1) */
  const STATE_KEYS = ['j8', 'ghz', 'b51'];
  const GHZ_CELLS = [0, 21, 42, 63];
  const entryQ = (st, w) => (st === 'ghz' ? (GHZ_CELLS.includes(w) ? QH : Q0) : st === 'b51' ? (w === 51 ? Q1 : Q0) : Q(1, 8));
  const entryF = (st, w) => qnum(entryQ(st, w));
  const EMAX = { j8: 1 / 8, ghz: 1 / 2, b51: 1 };
  /** ‖ρ‖², ‖𝒫ρ‖², ‖ρ − 𝒫ρ‖² and ‖D_λρ‖² = ‖𝒫ρ‖² + (1 − λ)²‖ρ − 𝒫ρ‖², exact. */
  function hsNorms(st, lamQ) {
    let kept = Q0, off = Q0, tr = Q0;
    for (const w of W64) { const e = entryQ(st, w), s = qmul(e, e); if (syn(w) === 0) { kept = qadd(kept, s); tr = qadd(tr, e); } else off = qadd(off, s); }
    const f = qmul(qsub(Q1, lamQ), qsub(Q1, lamQ)), offNow = qmul(f, off), total = qadd(kept, off), now = qadd(kept, offNow);
    // ‖D_λρ‖² summed entry by entry, as a second way
    let direct = Q0;
    for (const w of W64) { const e = syn(w) === 0 ? entryQ(st, w) : qmul(qsub(Q1, lamQ), entryQ(st, w)); direct = qadd(direct, qmul(e, e)); }
    return { trace: tr, total, kept, off, offNow, now, entropy: qsub(Q1, now), agrees: qeq(direct, now), pythagoras: qeq(total, qadd(kept, off)) };
  }
  /** The axis ladder: pinch the high axes k = 2, then 1, then 0 (m axes pinched). */
  const pinchedBy = (w, m) => { for (let j = 0; j < m; j++) { const k = 2 - j; if ((syn(w) >> (2 * k)) & 1) return true; } return false; };
  function ladderRow(st, m) {
    // The mask allows cells and bridges regardless of their values in the selected state.
    let cells = 0, bridges = 0, nonzeroCells = 0, nonzeroBridges = 0, pur = Q0;
    for (const w of W64) {
      if (pinchedBy(w, m)) continue;
      const bridge = syn(w) !== 0;
      cells++;
      if (bridge) bridges++;
      const e = entryQ(st, w);
      if (e.n === 0n) continue;
      nonzeroCells++;
      if (bridge) nonzeroBridges++;
      pur = qadd(pur, qmul(e, e));
    }
    return { m, cells, bridges, nonzeroCells, nonzeroBridges, purity: pur, entropy: qsub(Q1, pur), radix: `4^${3 - m} · 2^${m}` };
  }
  /** The sign (−1)^popc(z ∧ (G ⊕ P)) that Zᶻ puts on |G⟩⟨P|. */
  const zsign = (z, w) => ((popc(z & synBits(w)) & 1) ? -1 : 1);
  /** The average over the first k Z strings (k = 0: nothing applied yet, the state itself). */
  function partialQ(w, k) {
    if (k <= 0) return Q1;
    let s = 0; for (let z = 0; z < k; z++) s += zsign(z % 8, w);
    return Q(s, k);
  }
  const dampQ = (n) => Q(1n, 1n << BigInt(n));

  /* ---------- audits (exact; the probe returns them) ---------- */
  let mortonCache = null;
  function mortonAudit() {
    if (mortonCache) return mortonCache;
    const seen = new Set(); let roundTrip = true;
    for (const G of R8) for (const Pp of R8) { const w = W4(G, Pp); seen.add(w); if (Gof(w) !== G || Pof(w) !== Pp) roundTrip = false; }
    const diagFromGP = R8.map((g) => W4(g, g)).sort((a, b) => a - b);
    mortonCache = {
      bijective: seen.size === 64, pextRoundTrip: roundTrip,
      diagonal: DIAG.slice(), diagonalCount: DIAG.length, bridgeCount: 64 - DIAG.length, total: 64,
      syndromeZeroIsDiagonal: W64.every((w) => (syn(w) === 0) === (Gof(w) === Pof(w))) && diagFromGP.join() === DIAG.join(),
      cornersAreDigits03: DIAG.every((w) => [0, 1, 2].every((k) => dig(w, k) === 0 || dig(w, k) === 3)),
      w42: W4(7, 0), w21: W4(0, 7), w51: W4(5, 5), syn42: syn(42), syn21: syn(21), syn51: syn(51),
      cnotInvolution: W64.every((w) => cnotW(cnotW(w)) === w),
      cnotDigits: [0, 1, 2, 3].map((q) => cnotW(q) & 3),
      cnotQuotientZeroIsDiagonal: W64.every((w) => ((cnotW(w) & 42) === 0) === (syn(w) === 0)),
      syndromeValues: W64.map(syn)
    };
    return mortonCache;
  }
  let frobCache = null;
  function frobAudit() {
    if (frobCache) return frobCache;
    const table = [0, 1, 2, 3].map((x) => [0, 1, 2, 3].map((y) => f4mul(x, y)));
    const frob4 = [0, 1, 2, 3].map((x) => f4mul(x, x)), trace4 = [0, 1, 2, 3].map((x) => f4mul(x, x) ^ x);
    const frobQ = (u) => { let r = 0; for (let k = 0; k < 3; k++) r |= frob4[dig(u, k)] << (2 * k); return r; };
    const fixed = W64.filter((w) => frobW(w) === w), pairs = W64.filter((w) => frobW(w) > w).map((w) => [w, frobW(w)]);
    const sigmaFixedLabels = R8.filter((g) => rot3(g) === g), sigmaFixedCells = W64.filter((w) => rotW(w) === w);
    frobCache = {
      table, omegaSquared: F4N[f4mul(2, 2)], omegaCubedIsOne: f4mul(f4mul(2, 2), 2) === 1,
      frobenius: frob4.map((x) => F4N[x]), fixedInF4: [0, 1, 2, 3].filter((x) => frob4[x] === x).map((x) => F4N[x]),
      trace: trace4, pauli: PAULI.slice(), commutesWithZ: [0, 1, 2, 3].map((q) => (q >> 1) === 0),
      threeWaysAgree: [0, 1, 2, 3].every((q) => (frob4[q] === q) === (trace4[q] === 0) && (trace4[q] === 0) === ((q >> 1) === 0)),
      isTranspose: W64.every((w) => frobW(w) === W4(Pof(w), Gof(w))),
      conjugatesTheDigitMap: W64.every((w) => cnotW(frobW(w)) === frobQ(cnotW(w))),
      involution: W64.every((w) => frobW(frobW(w)) === w),
      fixed, fixedCount: fixed.length, fixedIsDiagonal: fixed.join() === DIAG.join(), pairCount: pairs.length, pairs,
      pair42: frobW(42), sigmaFixedLabels, sigmaFixedCells, fixedCellSquare: sigmaFixedCells.length === sigmaFixedLabels.length ** 2,
      sigmaCompatible: W64.every((w) => rotW(w) === W4(rot3(Gof(w)), rot3(Pof(w)))), sigmaCubeIsId: W64.every((w) => rotW(rotW(rotW(w))) === w)
    };
    return frobCache;
  }
  let div2Cache = null;
  function div2Audit() {
    if (div2Cache) return div2Cache;
    const rows = [0, 3, 1, 2].map((q) => { const qt = cnotW(q) & 3, Qd = qt >> 1, Rd = qt & 1; return { q, qt, quotient: Qd, remainder: Rd, ok: 2 * Qd + Rd === qt, trace: f4mul(qt, qt) ^ qt, pauli: PAULI[qt], commutes: Qd === 0 }; });
    const quot = (w) => pext(cnotW(w), 42), rem = (w) => pext(cnotW(w), 21);
    const cosets = R8.map((qv) => W64.filter((w) => quot(w) === qv).length);
    const norms = {};
    for (const st of STATE_KEYS) norms[st] = { l0: hsNorms(st, Q0), lh: hsNorms(st, QH), l1: hsNorms(st, Q1) };
    div2Cache = {
      digits: rows, quotientIsGxorP: W64.every((w) => quot(w) === (Gof(w) ^ Pof(w))), remainderIsP: W64.every((w) => rem(w) === Pof(w)),
      quotientZeroCount: cosets[0], cosetSizes: cosets, nonzeroCosetCells: cosets.slice(1).reduce((s, c) => s + c, 0),
      bits: { label: 6, quotient: 3, remainder: 3 }, norms,
      divEuclid: [0, 1, 2, 3].every((a) => 2 * Math.floor(a / 2) + (a % 2) === a)
    };
    return div2Cache;
  }
  let polesCache = null;
  function polesAudit() {
    if (polesCache) return polesCache;
    const st = {};
    for (const s of ['ghz', 'j8']) st[s] = { all: { l0: hsNorms(s, Q0), lh: hsNorms(s, QH), l1: hsNorms(s, Q1) }, ladder: [0, 1, 2, 3].map((m) => ladderRow(s, m)) };
    polesCache = {
      now: { w: 42, base4: b4(42), bin: bin(42, 6), G: Gof(42), P: Pof(42), ket: `|${ket3(Gof(42))}⟩⟨${ket3(Pof(42))}|`, syndrome: syn(42) },
      antipode: { w: 21, base4: b4(21), bin: bin(21, 6), G: Gof(21), P: Pof(21), ket: `|${ket3(Gof(21))}⟩⟨${ket3(Pof(21))}|`, syndrome: syn(21) },
      xor: 42 ^ 21, and: 42 & 21, sum: 42 + 21, frob42: frobW(42), bodyDiagonal: frobAudit().sigmaFixedCells,
      ghzCells: GHZ_CELLS.slice(), states: st
    };
    return polesCache;
  }
  let stabCache = null;
  function stabAudit() {
    if (stabCache) return stabCache;
    const twirlIsPinch = W64.every((w) => { let s = 0; for (let z = 0; z < 8; z++) s += zsign(z, w); return s === (syn(w) === 0 ? 8 : 0); });
    // the second pass acts on 𝒫ρ, whose only entries are diagonal and see the sign +1 from every Z string
    const idempotent = W64.every((w) => { const pw = syn(w) === 0 ? Q1 : Q0; for (let k = 1; k <= 8; k++) { let s = Q0; for (let z = 0; z < k; z++) s = qadd(s, qmul(Q(zsign(z, w)), pw)); if (!qeq(Q(s.n, s.d * BigInt(k)), pw)) return false; } return true; });
    stabCache = {
      twirlIsPinch, idempotent, strings: R8.map((z) => `Z${ket3(z)}`),
      partial42: Array.from({ length: 9 }, (_, k) => qstr(partialQ(42, k))),
      partialDiag: Array.from({ length: 9 }, (_, k) => qstr(partialQ(51, k))),
      damp: Array.from({ length: 9 }, (_, n) => qstr(dampQ(n))),
      bridgesAfter8: W64.filter((w) => syn(w) !== 0 && partialQ(w, 8).n !== 0n).length
    };
    return stabCache;
  }

  /* ---------- state ---------- */
  const S = { scene: 'morton', lens: 'alg', lam: 1, cell: 42, mmode: 'scan', fcoord: 'f4', fview: 'all', dstate: 'j8', dmode: 'pinch', pstate: 'ghz', paxis: 'all', smode: 'twice', sstate: 'j8' };
  const KEYSETS = { mmode: ['scan', 'fold'], fcoord: ['f4', 'morton'], fview: ['all', 'poles'], dstate: STATE_KEYS, dmode: ['pinch', 'relabel'], pstate: ['ghz', 'j8'], paxis: ['all', 'ladder'], smode: ['once', 'twice', 'damp'], sstate: ['j8', 'ghz'] };
  const scanCount = (lam) => Math.min(64, Math.floor(63 * clamp(lam, 0, 1) + 1e-9) + 1);
  const tokenCount = () => (S.smode === 'twice' ? 16 : 8);

  /* colours, read from the palette at every frame */
  let VM = '';
  const vmCol = () => { const m = TRV.rgb.magenta, v = TRV.rgb.violet; return `rgb(${[0, 1, 2].map((k) => Math.round((m[k] + v[k]) * 127.5)).join(', ')})`; };
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vm: () => VM, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.morton[0], pitch: VIEWS.morton[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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
  const pushSpan = (m, lo, hi) => pushBox3(m, [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], Math.abs(hi[0] - lo[0]) / 2, Math.abs(hi[1] - lo[1]) / 2, Math.abs(hi[2] - lo[2]) / 2);
  /** A column standing on z = z0 with height h (a thin cap when h is tiny, so it still has faces). */
  const pushCol = (m, x, y, hx, hy, h, z0 = 0) => pushBox3(m, [x, y, z0 + Math.max(h, 0.004) / 2], hx, hy, Math.max(h, 0.004) / 2);
  /** A thin prism over the parallelogram o, o + a, o + a + b, o + b, of half thickness t along its normal. */
  function pushParallelogram(m, o, a, b, t) {
    let n = v3.cross(a, b); n = v3.len(n) > 1e-9 ? v3.unit(n) : [0, 1, 0];
    const lo = v3.scale(n, -t), hi = v3.scale(n, t), B = m.vertices.length;
    for (const off of [lo, hi]) m.vertices.push(v3.add(o, off), v3.add(v3.add(o, a), off), v3.add(v3.add(v3.add(o, a), b), off), v3.add(v3.add(o, b), off));
    m.faces.push([B, B + 3, B + 2, B + 1], [B + 4, B + 5, B + 6, B + 7], [B, B + 1, B + 5, B + 4], [B + 1, B + 2, B + 6, B + 5], [B + 2, B + 3, B + 7, B + 6], [B + 3, B, B + 4, B + 7]);
  }
  /** The 12 edges of an axis-aligned box from lo to hi as lines. */
  function wireSpan(lo, hi, s) {
    const V = (a, b, c) => [a ? hi[0] : lo[0], b ? hi[1] : lo[1], c ? hi[2] : lo[2]];
    const loop = (c) => [V(0, 0, c), V(1, 0, c), V(1, 1, c), V(0, 1, c)];
    sc.line(loop(0), Object.assign({ close: true }, s)); sc.line(loop(1), Object.assign({ close: true }, s));
    for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) sc.line([V(a, b, 0), V(a, b, 1)], s);
  }
  function polyGroups(prefix, groups, edges) {
    for (const [role, m] of Object.entries(groups)) if (m.faces.length) sc.poly(`${prefix}-${role}`, m, { color: ROLE_COL[role](), edges: role === 'dm' ? false : edges });
  }
  const roleMeshes = () => ({ cy: mesh(), mg: mesh(), vm: mesh(), vi: mesh(), ik: mesh(), dm: mesh() });
  const boxFit = (x0, x1, y0, y1, z0, z1) => { const out = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) out.push([x, y, z]); return out; };
  function plinth(key, x0, x1, y0, y1) { const m = mesh(); pushSpan(m, [x0, y0, -0.05], [x1, y1, 0]); sc.poly(key, m, { color: P.dim, edges: false }); }
  /** The amber cube around the selected cell (the current choice). */
  function selectBox(p, h) { wireSpan(v3.sub(p, [h, h, h]), v3.add(p, [h, h, h]), { color: P.amber, width: 2.2 }); }

  /* ---------- geometry (world units, z up) ---------- */
  const UL = 0.3, CH = 0.088, GH = 0.022;
  const LC = [0, 0, 0.62];
  const latAt = (c, step, w) => [0, 1, 2].map((k) => c[k] + (dig(w, k) - 1.5) * step);
  const latPos = (w) => latAt(LC, UL, w);
  const LAT_TOP = LC[2] + 1.5 * UL + CH, LAT_R = 1.5 * UL + CH;
  // morton: the 8 × 8 board on the plinth (rows G towards the viewer, columns P to the right)
  const BS = 0.17;
  const boardPos = (G, Pp) => [(Pp - 3.5) * BS, (3.5 - G) * BS, 0.014];
  const foldE = (w, lam) => smooth((clamp(lam, 0, 1) - 0.3 * w / 63) / 0.7);
  function foldPos(w, lam) { const e = foldE(w, lam), p = lerp3(boardPos(Gof(w), Pof(w)), latPos(w), e); p[2] += 0.3 * Math.sin(PI * e); return p; }
  function scanPoint(lam) { const s = 63 * clamp(lam, 0, 1), i = Math.min(62, Math.floor(s)); return lerp3(latPos(i), latPos(i + 1), s - i); }
  // frob: positions by q̃ digits (𝔽₄ order 0, 1, ω, ω²) or by Morton digits; the 𝔽₄ dial on the left
  const frobPos = (w) => (S.fcoord === 'f4' ? latPos(cnotW(w)) : latPos(w));
  const KPERP = [0.31, 0.47, 0.83];
  function waltz(a, b, e) {
    const m = lerp3(a, b, 0.5), h = v3.scale(v3.sub(a, b), 0.5), Lh = v3.len(h);
    let n = v3.cross(h, KPERP); n = v3.len(n) > 1e-9 ? v3.unit(n) : [0, 0, 1];
    return v3.add(v3.add(m, v3.scale(h, Math.cos(PI * e))), v3.scale(n, 0.9 * Lh * Math.sin(PI * e)));
  }
  const DIAL = { c: [-1.1, -0.3, 0.66], r: 0.27 };
  /** A point of the dial at angle th (radians, 1 at th = 0), after the conjugation has turned by πe about the real axis. */
  const dialAt = (th, e) => [DIAL.c[0] + DIAL.r * Math.cos(th), DIAL.c[1] - DIAL.r * Math.sin(th) * Math.sin(PI * e), DIAL.c[2] + DIAL.r * Math.sin(th) * Math.cos(PI * e)];
  // div2: Morton positions and the eight quotient blocks (q̃ div 2) with a gap; the Pythagorean panel on the right
  const DV = { c: [-0.62, 0, 0.66], ul: 0.26, gap: 0.16 };
  const DV_SPAN = 3 * DV.ul + DV.gap;
  const blockPos = (w) => { const u = cnotW(w); return [0, 1, 2].map((k) => { const d = dig(u, k); return DV.c[k] + (d >> 1) * (2 * DV.ul + DV.gap) + (d & 1) * DV.ul - DV_SPAN / 2; }); };
  const mortonPosDV = (w) => latAt(DV.c, DV_SPAN / 3, w);
  function relabelPos(w, lam) { const e = smooth(lam), p = lerp3(mortonPosDV(w), blockPos(w), e); p[2] += 0.12 * Math.sin(PI * e); return p; }
  const PY = { o: [0.56, 0.02, 0.66], s: 0.56 };
  const pyLegs = (st, lam) => { const N = div2Audit().norms[st].l0; return { a: Math.sqrt(qnum(N.kept)), b: Math.sqrt(qnum(N.off)) * (1 - clamp(lam, 0, 1)), b0: Math.sqrt(qnum(N.off)) }; };
  // poles: the purity column on the left, the bit register on the right
  const COL = { x: -0.98, y: 0.05, hw: 0.075, hz: 0.95 };
  const REG = { x0: 0.82, dx: 0.105, y: -0.02, z: [1.04, 0.82, 0.6], hb: 0.04 };
  const REG_ROWS = [42, 21, 63];
  function ladderFactor(w, lam) {
    const t = 3 * clamp(lam, 0, 1); let f = 1;
    for (let j = 0; j < 3; j++) { const k = 2 - j; if (((syn(w) >> (2 * k)) & 1) === 0) continue; f *= 1 - smooth(t - j); }
    return f;
  }
  const polesFactor = (w, lam) => (syn(w) === 0 ? 1 : S.paxis === 'ladder' ? ladderFactor(w, lam) : 1 - clamp(lam, 0, 1));
  const purityNowF = (st, lam) => W64.reduce((s, w) => { const e = entryF(st, w) * polesFactor(w, lam); return s + e * e; }, 0);
  // stab: the token rack in front of the lattice
  const TK = { y: -0.98 };
  const tokenX = (i, N) => { const span = N === 16 ? 1.56 : 1.12; return -span / 2 + i * span / (N - 1); };
  /** The value c(w) at the token position k (continuous between whole tokens: a MODEL transition). */
  function stabC(w, lam) {
    if (syn(w) === 0) return 1;
    const N = tokenCount(), k = clamp(lam, 0, 1) * N;
    if (S.smode === 'damp') return Math.pow(2, -k);
    const kk = Math.min(k, 8), k0 = Math.floor(kk + 1e-9), fr = kk - k0, c0 = qnum(partialQ(w, k0));
    if (fr < 1e-9 || k0 >= 8) return c0;
    return c0 + (qnum(partialQ(w, k0 + 1)) - c0) * smooth(fr);
  }
  const wholeToken = (k) => Math.abs(k - Math.round(k)) < 1e-9;
  const tokenText = (k) => fix(k, wholeToken(k) ? 0 : 2);
  function stabProgress(lam) {
    const k = lam * tokenCount();
    if (S.smode === 'damp') return `n = ${tokenText(k)}`;
    const firstPass = `k = ${tokenText(Math.min(k, 8))}`;
    return k > 8 ? `${firstPass} · ${L('第二遍', 'second pass')} ${tokenText(k - 8)}` : firstPass;
  }
  // Share the exact coefficient between the stage and both numerical readouts.
  function stabValue(w, lam, approx = '≈ ') {
    if (syn(w) === 0) return '1';
    const k = lam * tokenCount();
    if (S.smode === 'damp') {
      if (wholeToken(k)) return qstr(dampQ(Math.round(k)));
    } else {
      if (k >= 8) return qstr(partialQ(w, 8));
      if (wholeToken(k)) return qstr(partialQ(w, Math.round(k)));
    }
    return approx + mn(fix(stabC(w, lam), 4));
  }

  const FIT = {
    morton: () => boxFit(-0.78, 0.78, -0.78, 0.78, -0.05, LAT_TOP + 0.03),
    frob: () => boxFit(DIAL.c[0] - DIAL.r - 0.08, LAT_R + 0.06, -0.62, LAT_R + 0.04, -0.05, LAT_TOP + 0.08),
    div2: () => {
      if (S.dmode === 'relabel') return boxFit(DV.c[0] - DV_SPAN / 2 - 0.12, DV.c[0] + DV_SPAN / 2 + 0.12, -0.62, 0.62, -0.05, DV.c[2] + DV_SPAN / 2 + 0.22);
      const { a, b0 } = pyLegs(S.dstate, 0), s = PY.s;
      return boxFit(DV.c[0] - DV_SPAN / 2 - 0.12, PY.o[0] + (a + b0) * s + 0.04, -0.62, 0.62, -0.05, Math.max(DV.c[2] + DV_SPAN / 2 + 0.12, PY.o[2] + (a + b0) * s + 0.04));
    },
    poles: () => boxFit(COL.x - 0.16, REG.x0 + 5 * REG.dx + 0.1, -0.78, 0.78, -0.05, Math.max(LAT_TOP, COL.hz + 0.1, REG.z[0] + 0.08)),
    stab: () => boxFit(-0.84, 0.84, TK.y - 0.08, 0.78, -0.05, LAT_TOP + 0.03)
  };
  const fitKey = () => `${S.scene}|${S.scene === 'div2' ? `${S.dmode}|${S.dstate}` : ''}`;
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
  const CELLPOS = W64.map((w) => latPos(w));
  function drawStage(Mx) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight, thumb = TRV.thumbMode;
    const huds = thumb ? [] : hudBoxes();
    const area = thumb ? { x: 24, y: 24, w: W - 48, h: H - 48 } : safeRect(W, H, huds);
    if (!dragging || !FITTED) { FITTED = { area }; fitTo(area, W, H); }
    OBST = huds.slice(); BOUNDS = { x: 6, y: 6, w: W - 12, h: H - 12 }; LB = [];
    const tags = [];
    const at = (p, html, cls, pri, dir, near) => { if (!thumb) tags.push({ p, html, cls, pri, dir, near }); };
    sc.begin();
    const anchor = S.scene === 'morton' ? drawMorton(Mx, at) : S.scene === 'frob' ? drawFrob(Mx, at) : S.scene === 'div2' ? drawDiv2(Mx, at) : S.scene === 'poles' ? drawPoles(Mx, at) : drawStab(Mx, at);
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
  const cellTag = (w) => `${w} = ${b4(w)}`;
  const cellRole = (w) => (syn(w) === 0 ? 'vi' : 'cy');

  /* -- scene 1: the Morton lattice, scanned along the Z curve or folded in from the 8 × 8 board -- */
  function moAnchor(lam) { return S.mmode === 'fold' ? v3.add(foldPos(S.cell, lam), [0, 0, CH + 0.05]) : v3.add(scanPoint(lam), [0, 0, CH + 0.05]); }
  function drawMorton(Mx, at) {
    const lam = clamp(S.lam, 0, 1), g = roleMeshes(), fold = S.mmode === 'fold', n = scanCount(lam), phys = S.lens === 'phys';
    plinth('mo-plinth', -0.78, 0.78, -0.78, 0.78);
    for (const w of W64) {
      if (fold) {
        const e = foldE(w, lam), p = foldPos(w, lam), hxy = BS * 0.42 + (CH - BS * 0.42) * e, hz = 0.012 + (CH - 0.012) * e;
        pushBox3(g[cellRole(w)], p, hxy, hxy, hz); CELLPOS[w] = p;
      } else {
        const p = latPos(w);
        if (w < n) pushBox(g[cellRole(w)], p, CH); else pushBox(g.dm, p, GH);
        CELLPOS[w] = p;
      }
    }
    polyGroups('mo', g, P.ink);
    if (fold) {
      const c = 4 * BS, z = 0.003;
      sc.line([[-c, -c, z], [c, -c, z], [c, c, z], [-c, c, z]], { color: P.ink, width: 1.2, alpha: 0.7, close: true });
      sc.line([[-c, c, z], [c, -c, z]], { color: P.violet, width: 1, alpha: 0.45, dash: [4, 4] });
      at([-c, c, 0], phys ? L('8 × 8 世界算符', 'the 8 × 8 world operator') : '|G⟩⟨P| · 8 × 8', 'raw c-ik small', 5, [-1, -0.4]);
      at([c, -c, 0], 'G = P', 'raw c-vi small', 3, [1, 0.6]);
      at([0, 0, LAT_TOP], 'W₄(G, P) ∈ 4³', 'raw c-ik small', 4, [0, -1]);
    } else {
      const s63 = 63 * lam, pts = W64.slice(0, Math.min(63, Math.floor(s63 + 1e-9)) + 1).map(latPos);
      if (s63 - Math.floor(s63 + 1e-9) > 1e-6) pts.push(scanPoint(lam));
      if (pts.length >= 2) sc.line(pts, { color: P.ink, width: 1.3, alpha: 0.55 });
      at(latPos(0), `0 = 000₄`, 'raw c-vi small', 4);
      at(latPos(63), `63 = 333₄`, 'raw c-vi small', 4);
      if (n >= 64) at(latPos(3), phys ? L('8 个经典角', '8 classical corners') : 'S(w) = 0 · 8', 'raw c-vi backed small', 6, [1, 0.3]);
    }
    const w = S.cell, sel = CELLPOS[w], shown = fold || w < n;
    selectBox(sel, (shown ? CH : GH) + 0.025);
    at(sel, `${cellTag(w)} · S = ${syn(w)}`, `raw c-${shown ? cellRole(w) : 'dm'} backed small`, 9, [-0.9, -0.7]);
    const e0 = [LC[0] - LAT_R - 0.06, LC[1] - LAT_R - 0.06, LC[2] - LAT_R];
    at([LC[0], e0[1], e0[2]], 'q₀', 'raw c-ik small', 2, [0, 1], true);
    at([e0[0], LC[1], e0[2]], 'q₁', 'raw c-ik small', 2, [-1, 0.4], true);
    at([e0[0], e0[1], LC[2]], 'q₂', 'raw c-ik small', 2, [-1, 0], true);
    return moAnchor(lam);
  }

  /* -- scene 2: the Frobenius involution: 8 fixed cells, 28 waltzing pairs, and the 𝔽₄ dial -- */
  const frobFocus = () => (frobW(S.cell) !== S.cell ? S.cell : 42);
  function frAnchor(lam) { const w = frobFocus(); return v3.add(waltz(frobPos(w), frobPos(frobW(w)), smooth(lam)), [0, 0, CH + 0.05]); }
  function drawFrob(Mx, at) {
    const lam = clamp(S.lam, 0, 1), e = smooth(lam), g = roleMeshes(), only = S.fview === 'poles', phys = S.lens === 'phys';
    plinth('fr-plinth', -0.72, 0.72, -0.72, 0.72);
    for (const w of W64) {
      const f = frobW(w);
      let p;
      if (f === w) { p = frobPos(w); pushBox(g.vi, p, CH); }
      else if (only && !POLE(w) && w !== S.cell && f !== S.cell) { p = frobPos(w); pushBox(g.dm, p, GH); }
      else { p = waltz(frobPos(w), frobPos(f), e); pushBox(POLE(w) ? g.vm : g.cy, p, CH); }
      CELLPOS[w] = p;
    }
    // the dial: a stand, the unit circle, the real axis, and 0, 1, ω, ω² turning about the real axis by πe
    const c = DIAL.c, r = DIAL.r;
    pushSpan(g.dm, [c[0] - 0.025, c[1] - 0.025, 0], [c[0] + 0.025, c[1] + 0.025, c[2] - r - 0.04]);
    pushSpan(g.dm, [c[0] - 0.09, c[1] - 0.09, 0], [c[0] + 0.09, c[1] + 0.09, 0.03]);
    polyGroups('fr', g, P.ink);
    const circ = Array.from({ length: 48 }, (_, k) => dialAt(2 * PI * k / 48, 0));
    sc.line(circ, { color: P.ink, width: 1, alpha: 0.4, close: true });
    sc.line([[c[0] - r - 0.07, c[1], c[2]], [c[0] + r + 0.07, c[1], c[2]]], { color: P.ink, width: 1, alpha: 0.55, dash: [4, 3] });
    const arc = (th) => Array.from({ length: 25 }, (_, k) => dialAt(th, k / 24));
    sc.line(arc(2 * PI / 3), { color: P.cyan, width: 1.1, alpha: 0.5, dash: [3, 3] });
    sc.line([dialAt(0, e), dialAt(2 * PI / 3, e), dialAt(4 * PI / 3, e)], { color: P.ink, width: 1, alpha: 0.35, close: true });
    sc.bead(c, { color: P.ink, r: 4.5, key: 'f4-0' });
    sc.bead(dialAt(0, e), { color: P.violet, r: 6.5, key: 'f4-1' });
    sc.bead(dialAt(2 * PI / 3, e), { color: P.cyan, r: 6.5, key: 'f4-w' });
    sc.bead(dialAt(4 * PI / 3, e), { color: P.cyan, r: 6.5, key: 'f4-w2' });
    at(c, '0', 'raw c-ik small', 3, [0.2, 1], true);
    at(dialAt(0, e), '1', 'raw c-vi small', 4, [1, 0], true);
    at(dialAt(2 * PI / 3, e), 'ω', 'raw c-cy small', 5, [-0.6, -1], true);
    at(dialAt(4 * PI / 3, e), 'ω²', 'raw c-cy small', 5, [-0.6, 1], true);
    at([c[0], c[1], c[2] + r + 0.04], phys ? L('𝔽₄：z ↦ z² 是去相干', '𝔽₄: z ↦ z² is decoherence') : '𝔽₄ · z ↦ z²', 'raw c-ik backed small', 6, [0, -1]);
    // the selected pair and 42 ↔ 21: their half-turn arcs
    const pairs = [[42, 21]]; const fw = frobFocus(); if (!POLE(fw)) pairs.push([fw, frobW(fw)]);
    for (const [a] of pairs) sc.line(Array.from({ length: 25 }, (_, k) => waltz(frobPos(a), frobPos(frobW(a)), k / 24)), { color: POLE(a) ? VM : P.cyan, width: 1.1, alpha: 0.55, dash: [3, 3] });
    // coordinate ticks along the front x edge
    const names = S.fcoord === 'f4' ? F4N : ['0₄', '1₄', '2₄', '3₄'];
    names.forEach((nm, d) => at([LC[0] + (d - 1.5) * UL, LC[1] - LAT_R - 0.05, LC[2] - LAT_R], nm, `raw c-${S.fcoord === 'f4' ? (d < 2 ? 'vi' : 'cy') : (d === 0 || d === 3 ? 'vi' : 'cy')} small`, 2, [0, 1], true));
    at(CELLPOS[42], phys ? 'Now 42' : '42', 'raw c-vm backed small', 8, [1, -0.6]);
    at(CELLPOS[21], '21', 'raw c-vm backed small', 7, [-1, 0.6]);
    if (!POLE(S.cell)) { selectBox(CELLPOS[S.cell], CH + 0.025); at(CELLPOS[S.cell], `${S.cell} ↔ ${frobW(S.cell)}`, `raw c-${cellRole(S.cell)} backed small`, 9, [-0.8, -0.8]); }
    else selectBox(CELLPOS[S.cell], CH + 0.025);
    const fixedCorner = S.fcoord === 'f4' ? latPos(0) : latPos(63);
    at(fixedCorner, phys ? L('经典 𝔽₂³ · 不动', 'classical 𝔽₂³ · fixed') : 'Fix = 𝔽₂³ · 8', 'raw c-vi backed small', 6, [1, 0.6]);
    return frAnchor(lam);
  }

  /* -- scene 3: division by 2: the quotient blocks and the Pythagorean squares, or the relabelling -- */
  function dvAnchor(lam) {
    if (S.dmode === 'relabel') return v3.add(relabelPos(S.cell, lam), [0, 0, CH + 0.05]);
    const { b0 } = pyLegs(S.dstate, 0);
    if (b0 < 1e-9) return null;
    const { b } = pyLegs(S.dstate, lam);
    return v3.add(PY.o, [0, -0.02, b * PY.s]);
  }
  function drawDiv2(Mx, at) {
    const lam = clamp(S.lam, 0, 1), g = roleMeshes(), relabel = S.dmode === 'relabel', st = S.dstate, phys = S.lens === 'phys';
    plinth('dv-plinth', DV.c[0] - DV_SPAN / 2 - 0.14, relabel ? DV.c[0] + DV_SPAN / 2 + 0.14 : 1.42, -0.64, 0.64);
    const emax = EMAX[st];
    for (const w of W64) {
      if (relabel) { const p = relabelPos(w, lam); pushBox(g[cellRole(w)], p, CH * 0.94); CELLPOS[w] = p; continue; }
      const p = blockPos(w), e0 = entryF(st, w), f = syn(w) === 0 ? 1 : 1 - lam, h = CH * f * Math.abs(e0) / emax;
      if (h > GH) pushBox(g[cellRole(w)], p, h); else pushBox(g.dm, p, GH);
      CELLPOS[w] = p;
    }
    polyGroups('dv', g, P.ink);
    // the eight quotient blocks: violet outline for quotient 000, ink for the other seven (drawn once the cells sit in them)
    const blockE = relabel ? smooth(lam) : 1;
    if (blockE > 0.02) for (let qv = 0; qv < 8; qv++) {
      const lo = [0, 1, 2].map((k) => DV.c[k] - DV_SPAN / 2 + ((qv >> k) & 1) * (2 * DV.ul + DV.gap) - CH - 0.03);
      const hi = lo.map((x) => x + DV.ul + 2 * CH + 0.06);
      wireSpan(lo, hi, { color: qv ? P.ink : P.violet, width: qv ? 1 : 1.6, alpha: (qv ? 0.35 : 0.85) * blockE });
    }
    const b000 = [0, 1, 2].map((k) => DV.c[k] - DV_SPAN / 2 + DV.ul / 2);
    at(b000, phys ? L('经典余数核 · 8', 'classical remainder core · 8') : 'G ⊕ P = 000₂ · 8', 'raw c-vi backed small', 8, [-1, 0.5]);
    const b111 = [0, 1, 2].map((k) => DV.c[k] + DV_SPAN / 2 - DV.ul / 2);
    at(b111, phys ? L('相干商 · 7 × 8 = 56', 'coherent quotients · 7 × 8 = 56') : 'G ⊕ P ≠ 000₂ · 56', 'raw c-cy backed small', 7, [1, -0.6]);
    if (!relabel) {
      const { a, b, b0 } = pyLegs(st, lam), s = PY.s, o = PY.o, A = v3.add(o, [a * s, 0, 0]), B = v3.add(o, [0, 0, b * s]);
      const gp = roleMeshes();
      pushParallelogram(gp.vi, o, [a * s, 0, 0], [0, 0, -a * s], 0.012);
      if (b * s > 0.004) pushParallelogram(gp.cy, o, [0, 0, b * s], [-b * s, 0, 0], 0.012);
      const hyp = v3.sub(B, A), nrm = [b * s, 0, a * s];
      pushParallelogram(gp.dm, A, hyp, nrm, 0.008);
      polyGroups('py', gp, P.ink);
      // the hypotenuse square outlined in ink; the λ = 0 cyan square dashed (what has been discarded)
      sc.line([A, B, v3.add(B, nrm), v3.add(A, nrm)], { color: P.ink, width: 1.4, alpha: 0.9, close: true });
      if (b0 > 1e-9 && lam > 0.01) sc.line([o, v3.add(o, [0, 0, b0 * s]), v3.add(o, [-b0 * s, 0, b0 * s]), v3.add(o, [-b0 * s, 0, 0])], { color: P.cyan, width: 1, alpha: 0.55, dash: [4, 3], close: true });
      sc.line([o, A, B], { color: P.ink, width: 1.6, alpha: 0.95, close: true });
      const N = Mx.dv.norms[st], ex = lamExact(lam), offTxt = ex ? qstr(hsNorms(st, ex).offNow) : `≈ ${fix(qnum(N.l0.off) * (1 - lam) ** 2, 3)}`, nowTxt = ex ? qstr(hsNorms(st, ex).now) : `≈ ${fix(qnum(N.l0.kept) + qnum(N.l0.off) * (1 - lam) ** 2, 3)}`;
      at(v3.add(o, [a * s / 2, 0, -a * s / 2]), `‖𝒫(ρ)‖² = ${qstr(N.l0.kept)}`, 'raw c-vi backed small', 8, [0.4, 1]);
      if (b0 > 1e-9) at(v3.add(o, [-b * s / 2, 0, b * s / 2]), `(1 − λ)²‖ρ − 𝒫(ρ)‖² = ${offTxt}`, 'raw c-cy backed small', 8, [-1, -0.2]);
      at(v3.add(lerp3(A, B, 0.5), v3.scale(nrm, 0.5)), `‖D<span class="ix">λ</span>(ρ)‖² = ${nowTxt}`, 'raw c-ik backed small', 9, [1, -1]);
    } else {
      selectBox(CELLPOS[S.cell], CH + 0.025);
      const qt = cnotW(S.cell), digits = [2, 1, 0].map((k) => dig(qt, k));
      const quotient = digits.map((q) => q >> 1), remainder = digits.map((q) => q & 1);
      const reconstruction = `(${digits.join(', ')}) = 2 · (${quotient.join(', ')}) + (${remainder.join(', ')})`;
      at(CELLPOS[S.cell], `${S.cell} · ${L('逐位', 'digitwise')} ${reconstruction}`, `raw c-${cellRole(S.cell)} backed small`, 9, [1, -1]);
    }
    if (!relabel) {
      const p = CELLPOS[S.cell], e0 = entryF(st, S.cell), f = syn(S.cell) === 0 ? 1 : 1 - lam, h = CH * f * Math.abs(e0) / emax;
      selectBox(p, Math.max(h, GH) + 0.025);
    }
    return dvAnchor(lam);
  }

  /* -- scene 4: the poles 42 and 21, the body diagonal, the bit register and the purity column -- */
  function poAnchor(lam) { return [COL.x, COL.y, purityNowF(S.pstate, lam) * COL.hz + 0.07]; }
  function drawPoles(Mx, at) {
    const lam = clamp(S.lam, 0, 1), g = roleMeshes(), st = S.pstate, emax = EMAX[st], phys = S.lens === 'phys', ladder = S.paxis === 'ladder';
    plinth('po-plinth', COL.x - 0.16, REG.x0 + 5 * REG.dx + 0.1, -0.78, 0.78);
    for (const w of W64) {
      const p = latPos(w), e0 = entryF(st, w), h = CH * polesFactor(w, lam) * Math.abs(e0) / emax;
      if (h > GH) pushBox(POLE(w) ? g.vm : g[cellRole(w)], p, h); else pushBox(g.dm, p, GH);
      CELLPOS[w] = p;
    }
    // the bit register: 42, 21 and 42 ⊕ 21 = 63, g bits (odd positions) magenta, p bits (even) cyan; a 1 stands out
    const back = mesh();
    pushSpan(back, [REG.x0 - 0.07, REG.y + 0.02, REG.z[2] - 0.07], [REG.x0 + 5 * REG.dx + 0.07, REG.y + 0.06, REG.z[0] + 0.07]);
    pushSpan(back, [REG.x0 + 2.5 * REG.dx - 0.03, REG.y + 0.02, 0], [REG.x0 + 2.5 * REG.dx + 0.03, REG.y + 0.06, REG.z[2] - 0.07]);
    sc.poly('po-back', back, { color: P.dim, edges: false });
    REG_ROWS.forEach((v, r) => {
      for (let bt = 5; bt >= 0; bt--) {
        const x = REG.x0 + (5 - bt) * REG.dx, z = REG.z[r], one = (v >> bt) & 1;
        if (one) pushBox3(g[bt & 1 ? 'mg' : 'cy'], [x, REG.y - 0.035, z], REG.hb, 0.05, REG.hb);
        else pushBox3(g.dm, [x, REG.y + 0.005, z], REG.hb, 0.012, REG.hb);
      }
    });
    // the purity column: violet ‖𝒫ρ‖², cyan the off-diagonal part that λ has not removed yet
    const N = hsNorms(st, Q0), kept = qnum(N.kept), pur = purityNowF(st, lam);
    pushCol(g.vi, COL.x, COL.y, COL.hw, COL.hw, kept * COL.hz, 0);
    if (pur - kept > 1e-4) pushCol(g.cy, COL.x, COL.y, COL.hw, COL.hw, (pur - kept) * COL.hz, kept * COL.hz);
    polyGroups('po', g, P.ink);
    wireSpan([COL.x - COL.hw - 0.012, COL.y - COL.hw - 0.012, 0], [COL.x + COL.hw + 0.012, COL.y + COL.hw + 0.012, COL.hz], { color: P.ink, width: 1, alpha: 0.4, dash: [3, 3] });
    const ticks = ladder ? Mx.po.states[st].ladder : [];
    for (const { m, purity, nonzeroCells } of ticks) {
      const z = qnum(purity) * COL.hz;
      sc.line([[COL.x + COL.hw + 0.02, COL.y, z], [COL.x + COL.hw + 0.1, COL.y, z]], { color: P.ink, width: 1.2, alpha: 0.8 });
      if (st === 'j8' || m < 2) at([COL.x + COL.hw + 0.1, COL.y, z], `m = ${m} · ${nonzeroCells} ${L('非零', 'nonzero')}`, 'raw c-ik small', 3 - m * 0.1, [1, 0], true);
    }
    // the body diagonal 0 → 21 → 42 → 63 (the fixed cells of the three-cycle of axes)
    sc.line([latPos(0), latPos(63)], { color: P.ink, width: 1.2, alpha: 0.6, dash: [5, 4] });
    at(CELLPOS[42], phys ? 'Now = 42 · |111⟩⟨000|' : '42 = 222₄ · |111⟩⟨000|', 'raw c-vm backed small', 10, [1, -0.8]);
    at(CELLPOS[21], '21 = 111₄ · |000⟩⟨111|', 'raw c-vm backed small', 9, [-1, 0.7]);
    at([REG.x0 - 0.07, REG.y, REG.z[0]], '42', 'raw c-vm small', 6, [-1, 0], true);
    at([REG.x0 - 0.07, REG.y, REG.z[1]], '21', 'raw c-vm small', 6, [-1, 0], true);
    at([REG.x0 - 0.07, REG.y, REG.z[2]], '⊕ = 63', 'raw c-ik small', 6, [-1, 0], true);
    at([REG.x0 + 2.5 * REG.dx, REG.y, REG.z[0] + 0.07], phys ? L('g 未来 · p 过去', 'g future · p past') : 'g p g p g p', 'raw c-ik small', 5, [0, -1], true);
    at([REG.x0 + 2.5 * REG.dx, REG.y, REG.z[2] - 0.08], '42 ∧ 21 = 0', 'raw c-ik small', 4, [0, 1], true);
    const ex = lamExact(lam), pTxt = ex && !ladder ? qstr(hsNorms(st, ex).now) : `≈ ${fix(pur, 3)}`;
    at([COL.x, COL.y, kept * COL.hz / 2], `‖𝒫(ρ)‖² = ${qstr(N.kept)}`, 'raw c-vi backed small', 7, [-1, 0.3]);
    at([COL.x, COL.y, COL.hz], `Tr ρ² ${pTxt.startsWith('≈') ? pTxt : `= ${pTxt}`}`, 'raw c-ik backed small', 8, [-0.6, -1]);
    selectBox(CELLPOS[S.cell], CH * Math.max(polesFactor(S.cell, lam) * Math.abs(entryF(st, S.cell)) / emax, GH / CH) + 0.025);
    return poAnchor(lam);
  }

  /* -- scene 5: the stabilizer average: Z-string tokens and the signed lattice -- */
  function stAnchor(lam) { const N = tokenCount(), k = clamp(lam, 0, 1) * N; return [tokenX(Math.min(N - 1, Math.max(0, k - 0.5)), N), TK.y, 0.34]; }
  function drawStab(Mx, at) {
    const lam = clamp(S.lam, 0, 1), g = roleMeshes(), st = S.sstate, emax = EMAX[st], N = tokenCount(), k = lam * N, damp = S.smode === 'damp', phys = S.lens === 'phys';
    plinth('st-plinth', -0.84, 0.84, TK.y - 0.1, 0.78);
    for (const w of W64) {
      const p = latPos(w), e0 = entryF(st, w), c = stabC(w, lam), h = CH * Math.abs(c) * Math.abs(e0) / emax;
      const role = Math.abs(c * e0) < 1e-9 ? 'dm' : syn(w) === 0 ? 'vi' : c > 0 ? 'cy' : 'mg';
      pushBox(g[role], p, Math.max(h, GH));
      CELLPOS[w] = p;
    }
    for (let i = 0; i < N; i++) {
      const x = tokenX(i, N), on = k > i + 0.5 - 1e-9, m = on ? g.vi : g.dm, z = i % 8;
      pushBox3(m, [x, TK.y, 0.025], 0.036, 0.05, 0.025);
      if (damp) pushBox3(m, [x, TK.y, 0.075], 0.022, 0.03, 0.025);
      else for (let kk = 0; kk < 3; kk++) if ((z >> kk) & 1) pushBox3(m, [x, TK.y, 0.068 + 0.046 * kk], 0.024, 0.032, 0.018);
    }
    polyGroups('st', g, P.ink);
    if (N === 16) sc.line([[tokenX(7.5, N), TK.y - 0.07, 0.005], [tokenX(7.5, N), TK.y + 0.07, 0.005]], { color: P.ink, width: 1.4, alpha: 0.8 });
    at([tokenX(0, N), TK.y, 0.06], damp ? 'D½ × 1' : 'Z⁰⁰⁰ = I', 'raw c-vi small', 5, [-0.4, 1], true);
    if (!damp) at([tokenX(7, N), TK.y, 0.2], 'Z¹¹¹', 'raw c-vi small', 4, [0.3, 1], true);
    if (N === 16) at([tokenX(11.5, N), TK.y, 0.06], phys ? L('第二遍：不变', 'second pass: no change') : '𝒫 ∘ 𝒫 = 𝒫', 'raw c-ik backed small', 6, [0.4, 1], true);
    const c42 = stabC(42, lam);
    const cPrefix = damp && wholeToken(k) && k > 0 ? `2⁻${sup(Math.round(k))} = ` : 'c = ';
    at(CELLPOS[42], `42: ${cPrefix}${stabValue(42, lam)}`, `raw c-${Math.abs(c42) < 1e-9 ? 'dm' : c42 > 0 ? 'cy' : 'mg'} backed small`, 9, [1, -0.8]);
    at(latPos(63), phys ? L('经典角 · 不动', 'classical corner · kept') : '63: +1', 'raw c-vi backed small', 6, [1, 0.5]);
    if (S.cell !== 42) {
      const c = stabC(S.cell, lam), h = CH * Math.abs(c) * Math.abs(entryF(st, S.cell)) / emax;
      selectBox(CELLPOS[S.cell], Math.max(h, GH) + 0.025);
      at(CELLPOS[S.cell], `${S.cell}: c = ${stabValue(S.cell, lam)}`, `raw c-${syn(S.cell) === 0 ? 'vi' : Math.abs(c) < 1e-9 ? 'dm' : c > 0 ? 'cy' : 'mg'} backed small`, 7, [-1, -0.6]);
    } else selectBox(CELLPOS[42], Math.max(CH * Math.abs(c42) * Math.abs(entryF(st, 42)) / emax, GH) + 0.025);
    return stAnchor(lam);
  }

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'morton' ? moAnchor(lam) : S.scene === 'frob' ? frAnchor(lam) : S.scene === 'div2' ? dvAnchor(lam) : S.scene === 'poles' ? poAnchor(lam) : stAnchor(lam));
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
  // a click (no drag) on a cell selects it; a drag still orbits the camera
  let downAt = null;
  stageEl.addEventListener('pointerdown', (ev) => { downAt = ev.target.closest('button, a, input, .chip') ? null : [ev.clientX, ev.clientY, ev.pointerId]; });
  stageEl.addEventListener('pointerup', (ev) => {
    const d = downAt; downAt = null;
    if (!d || TRV.still || d[2] !== ev.pointerId || Math.hypot(ev.clientX - d[0], ev.clientY - d[1]) > 4) return;
    // pick the front face of each cell: its own box would hide its centre from sc.nearest
    const { D } = camAxes(), k = sc.nearest(ev, CELLPOS.map((p) => v3.add(p, v3.scale(D, CH * 1.08))), 14);
    if (k >= 0) selectCell(k);
  });

  /* ---------- HUD, legend, readouts ---------- */
  const LEGENDS = {
    morton: (phys) => [['vi', phys ? L('经典既成事实 · 8', 'classical facts · 8') : 'S(w) = 0 · G = P · 8'], ['cy', phys ? L('四进制相干桥 · 56', 'base-4 coherence · 56') : 'S(w) ≠ 0 · 56']].concat(S.mmode === 'scan' ? [['dm', L('未测', 'not tested')], ['ik', L('莫顿 Z 曲线', 'Morton Z curve')]] : [['ik', '|G⟩⟨P| → W₄']]),
    frob: (phys) => [['vi', phys ? L('不动：经典 𝔽₂³', 'fixed: classical 𝔽₂³') : 'z² = z · 8'], ['cy', phys ? L('互换：相干 ω ↔ ω²', 'swapped: coherent ω ↔ ω²') : 'ω ↔ ω² · 28 × 2'], ['vm', '42 ↔ 21']].concat(S.fview === 'poles' ? [['dm', L('其余桥', 'other bridges')]] : []),
    div2: () => (S.dmode === 'relabel'
      ? [['vi', 'G ⊕ P = 000₂ · 8'], ['cy', 'G ⊕ P ≠ 000₂ · 56'], ['ik', L('八个商块', 'eight quotient blocks')]]
      : [['vi', '‖𝒫(ρ)‖²'], ['cy', '(1 − λ)²‖ρ − 𝒫(ρ)‖²'], ['dm', `‖D<span class="ix">λ</span>(ρ)‖²`]]),
    poles: (phys) => [['vm', phys ? 'Now 42 · 21' : '42 · 21'], ['vi', L('对角 · ‖𝒫(ρ)‖²', 'diagonal · ‖𝒫(ρ)‖²')], ['cy', L('桥 · p 位', 'bridges · p bits')], ['mg', L('g 位', 'g bits')]],
    stab: () => (S.smode === 'damp'
      ? [['vi', L('对角 +1 · 令牌 D½', 'diagonal +1 · D½ tokens')], ['cy', L('桥 2⁻ⁿ', 'bridges 2⁻ⁿ')], ['dm', L('未用或零元', 'unused or zero')]]
      : [['vi', L('对角 +1 · Z 串令牌', 'diagonal +1 · Z-string tokens')], ['cy', L('正号', 'positive')], ['mg', L('负号', 'negative')], ['dm', '0']])
  };
  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fix(v, 3) : two;
  };
  const lamText = (lam) => (lam <= 0 ? '0' : lam >= 1 ? '1' : Math.abs(lam - 0.5) < 1e-9 ? '1/2' : fmtProg(lam));
  const lamNote = (lam, zh, en) => (lam >= 1 ? '' : lam <= 0 ? L(` · λ = 0：${zh}`, ` · λ = 0: ${en}`) : L(` · λ = ${lamText(lam)}（MODEL 过渡）`, ` · λ = ${lamText(lam)} (MODEL transition)`));
  // where λ is the strength of the dephasing channel D_λ itself, an intermediate λ is a state of the model, not a transition
  const strengthNote = (lam) => (lam >= 1 ? '' : lam <= 0 ? L(' · λ = 0：尚未去相干', ' · λ = 0: not dephased yet') : L(` · 去相干强度 λ = ${lamText(lam)}`, ` · dephasing strength λ = ${lamText(lam)}`));
  function scanCounts(lam) { const n = scanCount(lam); let d = 0; for (let w = 0; w < n; w++) if (syn(w) === 0) d++; return { n, d, b: n - d }; }
  function hudText(Mx) {
    const phys = S.lens === 'phys', lam = clamp(S.lam, 0, 1);
    let big, sub2;
    if (S.scene === 'morton') {
      const c = scanCounts(lam);
      big = S.mmode === 'fold' ? 'W₄(G, P) = Σ(2gₖ + pₖ)4ᵏ · 8 × 8 → 4³' : `S(w) = (w ⊕ (w ≫ 1)) ∧ 21 · ${c.d} + ${c.b} = ${c.n}`;
      sub2 = phys ? L('每一格同时记着从哪里来（p）与到哪里去（g）：两位一格就是四进制', 'every cell records both where it came from (p) and where it goes (g): two bits a cell make base 4')
        : S.mmode === 'fold' ? L('G = PEXT(w, 0x2A)，P = PEXT(w, 0x15)；对角 G = P 落在 8 个角', 'G = PEXT(w, 0x2A), P = PEXT(w, 0x15); the diagonal G = P lands on the 8 corners')
          : L(`S(w) = 0 ⟺ G = P ⟺ 每个数位 ∈ {0, 3}；${setStr(DIAG)}`, `S(w) = 0 ⟺ G = P ⟺ every digit ∈ {0, 3}; ${setStr(DIAG)}`);
      sub2 += lamNote(lam, S.mmode === 'fold' ? '瓦片还在棋盘上' : '只测了格 0', S.mmode === 'fold' ? 'the tiles are still on the board' : 'only cell 0 is tested');
    } else if (S.scene === 'frob') {
      big = `z ↦ z² · ω ↔ ω² · Fix = 8 · 28 ${L('对', 'pairs')}`;
      sub2 = phys ? L('经典是平方不动的那部分：z² = z，即 2 进制在 4 进制里', 'the classical part is what squaring leaves fixed: z² = z, base 2 inside base 4')
        : S.fcoord === 'f4' ? L(`z = (${QT} mod 2) + ω(${QT} div 2)；z² + z = 0 ⟺ z ∈ {0, 1}`, `z = (${QT} mod 2) + ω(${QT} div 2); z² + z = 0 ⟺ z ∈ {0, 1}`)
          : L('在莫顿数位上它是转置 (G, P) ↦ (P, G)：数位 1 ↔ 2', 'on the Morton digits it is the transpose (G, P) ↦ (P, G): digits 1 ↔ 2');
      sub2 += lamNote(lam, '尚未转动', 'not turned yet');
    } else if (S.scene === 'div2') {
      const st = S.dstate, ex = lamExact(lam), N = Mx.dv.norms[st].l0;
      if (S.dmode === 'relabel') {
        big = `${QT}ₖ = 2(gₖ ⊕ pₖ) + pₖ = ${DIV_DIGIT}`;
        sub2 = phys ? L('商是丢掉的相干，余数是留下的经典位', 'the quotient is the discarded coherence, the remainder the classical bit kept') : L('6 位 = 3 位商（G ⊕ P）+ 3 位余数（P）', '6 bits = a 3-bit quotient (G ⊕ P) + a 3-bit remainder (P)');
        sub2 += lamNote(lam, '格子还在莫顿位置', 'the cells are still at the Morton positions');
      } else {
        const H = ex ? hsNorms(st, ex) : null;
        big = H ? `‖D<span class="ix">λ</span>(ρ)‖² = ${qstr(H.now)} = ${qstr(H.kept)} + ${qstr(H.offNow)}` : `‖D<span class="ix">λ</span>(ρ)‖² ≈ ${fix(qnum(N.kept) + qnum(N.off) * (1 - lam) ** 2, 4)}`;
        sub2 = phys ? L('去相干把商块里的相干送进环境，余数核原样留下', 'decoherence sends the coherence of the quotient blocks to the environment and leaves the remainder core as it was')
          : L(`‖ρ‖² = ‖𝒫(ρ)‖² + ‖ρ − 𝒫(ρ)‖²：${qstr(N.total)} = ${qstr(N.kept)} + ${qstr(N.off)}`, `‖ρ‖² = ‖𝒫(ρ)‖² + ‖ρ − 𝒫(ρ)‖²: ${qstr(N.total)} = ${qstr(N.kept)} + ${qstr(N.off)}`);
        sub2 += strengthNote(lam);
      }
    } else if (S.scene === 'poles') {
      big = '42 = 222₄ = |111⟩⟨000| · 21 = 111₄ = |000⟩⟨111| · 42 ⊕ 21 = 63';
      const st = S.pstate;
      sub2 = phys ? L('Now = 42 只有在 4 进制里才和它的对径点 21 相干；去相干之后两极都消失', 'Now = 42 is coherent with its antipode 21 only in base 4; after decoherence both poles are gone')
        : S.paxis === 'ladder' ? `${L('逐轴捏合 k = 2, 1, 0 · 非零元', 'axis pinching k = 2, 1, 0 · nonzero entries')} ${Mx.po.states[st].ladder.map((r) => r.nonzeroCells).join(' → ')}`
          : st === 'ghz' ? L('GHZ 的相干只在两极：Tr ρ² = 1/2 + (1 − λ)²/2', 'the coherence of GHZ sits only at the poles: Tr ρ² = 1/2 + (1 − λ)²/2') : 'Tr ρ² = 1/8 + (7/8)(1 − λ)²';
      sub2 += S.paxis === 'ladder' ? lamNote(lam, '尚未捏合', 'nothing pinched yet') : strengthNote(lam);
    } else {
      const progress = stabProgress(lam);
      if (S.smode === 'damp') {
        big = `D½ⁿ · ${progress} · ${L('桥', 'bridges')} × 2⁻ⁿ`;
        sub2 = phys ? L('每次半强度去相干把桥减半（2⁻ⁿ），对角保持不变', 'each half-strength step halves the bridges (2⁻ⁿ) and preserves the diagonal')
          : L('桥乘以 2⁻ⁿ，对角乘以 1', 'bridges are multiplied by 2⁻ⁿ and the diagonal by 1');
      } else {
        big = `${lam === 0 ? 'I' : '(1/k)Σ<span class="ix">z&lt;k</span> Zᶻ ρ Zᶻ'} · ${progress}`;
        sub2 = phys ? L('平均全部 8 个 Z 串后，只保留对角', 'averaging all 8 Z strings leaves only the diagonal')
          : L('Zᶻ 的符号是 (−1)<sup>popc(z ∧ (G ⊕ P))</sup>，k = 8 时平均为 𝒫', 'the Zᶻ signs are (−1)<sup>popc(z ∧ (G ⊕ P))</sup> and their average gives 𝒫 at k = 8');
        if (S.smode === 'twice') sub2 += L('，第二遍不变', ', and the second pass leaves it unchanged');
      }
      sub2 += lamNote(lam, '还没有放令牌', 'no token yet');
      sub2 += ` · 42: ${stabValue(42, lam)}`;
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub2;
    $('legend').innerHTML = LEGENDS[S.scene](phys).map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    morton: ['综合征分类（已测）', 'Syndrome classification (tested)'],
    frob: ['弗罗贝尼乌斯不动格与互换对', 'Frobenius-fixed cells and swapped pairs'],
    div2: ['HS 勾股', 'HS Pythagoras'],
    poles: ['纯度 Tr ρ²', 'Purity Tr ρ²']
  };
  const NOTES_RO = {
    morton: ['页面对全部 64 对 (G, P) 算出 W₄ 并用 PEXT 还原，核对一一对应；对 64 个字逐个算综合征 S(w)，核对 S(w) = 0 恰好是 G = P 的 8 个角，以及 CNOT 重标后商为零的也是这 8 个。晶格摆法与扫描、折叠动画是画法（MODEL）。', 'The page computes W₄ for all 64 pairs (G, P) and recovers them by PEXT, checking the bijection; it computes the syndrome S(w) of each of the 64 words and checks that S(w) = 0 holds exactly at the 8 corners with G = P, which are also exactly the words of zero quotient after the CNOT relabelling. The lattice layout and the scanning and folding animations are drawings (MODEL).'],
    frob: ['𝔽₄ 的乘法表用整数位运算算出，核对 ω² = ω + 1、ω³ = 1、z ↦ z² 把 ω 与 ω² 互换，以及 z² = z、z² + z = 0、商为 0 三者逐个一致；在 64 格上核对弗罗贝尼乌斯是转置、是对合、恰有 8 个不动格（即对角）与 28 对互换。半圈华尔兹与刻度盘转动是画法（MODEL）。', 'The multiplication table of 𝔽₄ is computed with integer bit operations; the page checks ω² = ω + 1, ω³ = 1, that z ↦ z² swaps ω and ω², and that z² = z, z² + z = 0 and a zero quotient agree element by element; on the 64 cells it checks that Frobenius is the transpose, an involution, with exactly 8 fixed cells (the diagonal) and 28 swapped pairs. The half-turn waltzes and the turning dial are drawings (MODEL).'],
    div2: ['读数里标 [NUM] 的是精确值：三种态在 λ ∈ {0, 1/2, 1} 上的 ‖ρ‖²、‖𝒫(ρ)‖²、‖ρ − 𝒫(ρ)‖² 与 ‖D_λ(ρ)‖² 用 BigInt 分数逐个矩阵元平方相加，再与公式 ‖𝒫(ρ)‖² + (1 − λ)²‖ρ − 𝒫(ρ)‖² 核对；商与余数逐个字核对等于 G ⊕ P 与 P。标 [MODEL ≈] 的是其余 λ 上的浮点读数。正方形边长取平方根是画法（MODEL）。', 'Readouts tagged [NUM] are exact: for the three states at λ ∈ {0, 1/2, 1}, ‖ρ‖², ‖𝒫(ρ)‖², ‖ρ − 𝒫(ρ)‖² and ‖D_λ(ρ)‖² are BigInt sums of squared entries, checked against ‖𝒫(ρ)‖² + (1 − λ)²‖ρ − 𝒫(ρ)‖²; the quotient and the remainder are checked word by word to equal G ⊕ P and P. Readouts tagged [MODEL ≈] are floating-point values at other λ. Taking square roots for the sides of the squares is a drawing (MODEL).'],
    poles: ['42 与 21 的位、PEXT、异或与综合征是整数；GHZ 与 (1/8)J₈ 在 λ ∈ {0, 1/2, 1} 上的纯度、以及阶梯每一步（m = 0..3）的非零元数、非零桥数与纯度都是精确值（[NUM]）。三循环轴置换的不动格数 4 = 2² 逐格核对。阶梯段之间与其余 λ 上的读数是浮点（[MODEL ≈]）。', 'The bits, PEXT, XOR and syndromes of 42 and 21 are integers. The purities of GHZ and (1/8)J₈ at λ ∈ {0, 1/2, 1} and the nonzero entry counts, nonzero bridge counts and purities at ladder steps m = 0..3 are exact ([NUM]). The 4 = 2² cells fixed by the three-cycle of axes are checked cell by cell. Readouts between ladder steps and at other λ are floating point ([MODEL ≈]).'],
    stab: ['整数步的 Z 串平均和半强度倍率都用 BigInt 分数表示（[NUM]）。步间的连续过渡是模型画面（[MODEL ≈]）。舞台上很小的非零元仍保留符号颜色和最小尺寸。', 'At whole steps, Z-string averages and half-strength factors use BigInt fractions ([NUM]). The continuous transitions between steps are model views ([MODEL ≈]). Small nonzero entries on the stage keep their sign color at the minimum drawn size.']
  };
  const FORMULA = {
    morton: 'W₄(G, P) = Σ(2gₖ + pₖ)4ᵏ · S(w) = (w ⊕ (w ≫ 1)) ∧ 21 · 8 + 56 = 64',
    frob: `z ↦ z² · ω² = ω + 1 · z² + z = 0 ⟺ ${QT} div 2 = 0 · 8 + 2 × 28 = 64`,
    div2: `${QT}ₖ = ${DIV_DIGIT} · ‖ρ‖² = ‖𝒫(ρ)‖² + ‖ρ − 𝒫(ρ)‖²`,
    poles: '42 = 222₄ · 21 = 111₄ · 42 ⊕ 21 = 63',
    stab: '𝒫(ρ) = (1/8)Σ<span class="ix">z</span> Zᶻ ρ Zᶻ'
  };
  const CTL_NOTES = {
    morton: ['λ 沿莫顿 Z 曲线扫描并逐格检测（或把棋盘折进晶格）。右上角选扫描或折叠，以及要看的格。', 'λ scans along the Morton Z curve, testing cell by cell (or folds the board into the lattice). Top right, choose scan or fold and a cell to read.'],
    frob: ['λ 让弗罗贝尼乌斯转半圈：刻度盘上 ω 与 ω² 互换，晶格里 28 对格互换。右上角换坐标与视图。', 'λ turns Frobenius by half a turn: ω and ω² swap on the dial and 28 pairs of cells swap in the lattice. Top right, choose the coordinates and the view.'],
    div2: ['λ 是去相干强度（或重标进度）。右上角换态，以及捏合或重标。', 'λ is the decoherence strength (or the relabelling progress). Top right, choose the state, and pinch or relabel.'],
    poles: ['λ 是去相干强度；阶梯模式下三段依次捏合轴 k = 2、1、0。右上角换态与去相干方式。', 'λ is the decoherence strength; in ladder mode its three thirds pinch the axes k = 2, 1, 0 in turn. Top right, choose the state and the way of dephasing.'],
    stab: ['λ 依次放下令牌：8 个 Z 串（或两遍 16 个、或 8 次半强度去相干）。右上角换方式与态。', 'λ lays down the tokens in turn. Choose one pass of 8 Z strings, two passes of 8 (16 tokens total), or 8 half-strength dephasing steps at the top right.']
  };
  const PILLS = {
    morton: () => { const c = scanCounts(S.lam); return `<strong>${c.d} / ${c.b}</strong>`; },
    frob: () => `Fix <strong>8</strong> · 28`,
    div2: () => { const N = div2Audit().norms[S.dstate].l0; return `<strong>${qstr(N.total)} = ${qstr(N.kept)} + ${qstr(N.off)}</strong>`; },
    poles: () => '42 ⊕ 21 = <strong>63</strong>',
    stab: () => `<strong>${S.smode === 'damp' ? 'D½ⁿ' : S.smode === 'once' ? '𝒫' : '𝒫² = 𝒫'}</strong>`
  };
  /* the 8 × 8 badge grid: row G, column P */
  const gridEl = $('grid64');
  const badges = Array.from({ length: 64 }, () => { const b = document.createElement('span'); b.className = 'b'; gridEl.appendChild(b); return b; });
  function drawGrid(Mx) {
    const lam = clamp(S.lam, 0, 1);
    let label, list, cls, txt;
    const sel = (w) => (w === S.cell ? ' sel' : '');
    if (S.scene === 'morton') {
      const n = scanCount(lam), fold = S.mmode === 'fold';
      cls = (w) => `${fold || w < n ? `${cellRole(w)} on` : 'dm'}${sel(w)}`; txt = (w) => String(w);
      label = L('8 × 8 的 |G⟩⟨P|（行 G、列 P），格里是莫顿标号 W₄(G, P)：紫色对角 S = 0，青色桥 S ≠ 0', 'The 8 × 8 entries |G⟩⟨P| (row G, column P) with their Morton labels W₄(G, P): violet diagonal S = 0, cyan bridges S ≠ 0');
      const c = scanCounts(lam);
      list = `${L('已测', 'tested')} ${c.n} · S = 0: ${c.d} · S ≠ 0: ${c.b}`;
    } else if (S.scene === 'frob') {
      cls = (w) => `${frobW(w) === w ? 'vi on' : POLE(w) ? 'vm on' : S.fview === 'poles' ? 'dm' : 'cy on'}${sel(w)}`; txt = (w) => String(frobW(w));
      label = L('格里是弗罗贝尼乌斯像 Frob(W₄(G, P)) = W₄(P, G)：紫色不动，混色 42 ↔ 21', 'Each badge shows the Frobenius image Frob(W₄(G, P)) = W₄(P, G): violet fixed, the mix 42 ↔ 21');
      list = `Fix = ${setStr(Mx.fr.fixed)} · ${Mx.fr.pairCount} ${L('对', 'pairs')}`;
    } else if (S.scene === 'div2') {
      const quot = (w) => pext(cnotW(w), 42);
      if (S.dmode === 'relabel') {
        cls = (w) => `${cellRole(w)} on${sel(w)}`; txt = (w) => String(quot(w));
        label = L('格里是逐位商 G ⊕ P（三位读成 0..7），紫色的 0 表示对角', 'Each badge reads the three quotient bits G ⊕ P as 0..7. Violet 0 marks the diagonal.');
        list = `${L('商块大小', 'block sizes')} ${Mx.dv.cosetSizes.join(', ')}`;
      } else {
        const st = S.dstate, sc8 = 1 / EMAX[st];
        cls = (w) => { const e = entryF(st, w) * (syn(w) === 0 ? 1 : 1 - lam); return `${Math.abs(e) < 1e-9 ? 'dm' : `${cellRole(w)} on`}${sel(w)}`; };
        txt = (w) => { const e = entryF(st, w) * (syn(w) === 0 ? 1 : 1 - lam) * sc8; return Math.abs(e) < 1e-9 ? '0' : fix(e, Math.abs(e - Math.round(e)) < 1e-9 ? 0 : 2); };
        label = L(`${st === 'j8' ? '8' : st === 'ghz' ? '2' : '1'} × D<span class="ix">λ</span>(ρ) 的 64 个元：紫色对角留下，青色副对角乘以 1 − λ`, `The 64 entries of ${st === 'j8' ? '8' : st === 'ghz' ? '2' : '1'} × D<span class="ix">λ</span>(ρ): the violet diagonal stays, the cyan off-diagonal is multiplied by 1 − λ`);
        const ex = lamExact(lam);
        list = ex ? `[NUM] λ = ${qstr(ex)} · ‖D<span class="ix">λ</span>(ρ)‖² = ${qstr(hsNorms(st, ex).now)}` : `[MODEL ≈] λ ≈ ${fix(lam, 2)}`;
      }
    } else if (S.scene === 'poles') {
      const st = S.pstate, sc8 = 1 / EMAX[st];
      cls = (w) => { const e = entryF(st, w) * polesFactor(w, lam); return `${Math.abs(e) < 1e-9 ? 'dm' : POLE(w) ? 'vm on' : `${cellRole(w)} on`}${sel(w)}`; };
      txt = (w) => { const e = entryF(st, w) * polesFactor(w, lam) * sc8; return Math.abs(e) < 1e-9 ? '0' : fix(e, Math.abs(e - Math.round(e)) < 1e-9 ? 0 : 2); };
      label = L(`${st === 'j8' ? '8' : '2'} × ρ 的 64 个元：混色是两极 42（行 7、列 0）与 21（行 0、列 7）`, `The 64 entries of ${st === 'j8' ? '8' : '2'} × ρ: the mix marks the poles 42 (row 7, column 0) and 21 (row 0, column 7)`);
      list = `${L('体对角线', 'body diagonal')} ${setStr(Mx.po.bodyDiagonal)} · 4 = 2²`;
    } else {
      const st = S.sstate, damp = S.smode === 'damp';
      cls = (w) => { const c = stabC(w, lam), e = entryF(st, w); return `${Math.abs(c * e) < 1e-9 ? 'dm' : syn(w) === 0 ? 'vi on' : c > 0 ? 'cy on' : 'mg on'}${sel(w)}`; };
      txt = (w) => entryF(st, w) === 0 ? '0' : stabValue(w, lam, '');
      label = damp ? L('D½ⁿ 的倍率 c：紫色对角为 1，青色桥为 2⁻ⁿ', 'D½ⁿ factor c: 1 for violet diagonal entries and 2⁻ⁿ for cyan bridges')
        : L('Z 串的平均符号 c：紫色对角恒为 1，青色正、品红负', 'Z-string average sign c: 1 on the violet diagonal, cyan for positive, magenta for negative');
      label += L('。矩阵元 = c × 原值，原本为零的格仍显示 0。小数为近似值。', '. Entry = c × original. Cells with zero initial entries show 0. Decimals are approximate.');
      if (damp) {
        list = L('格 42 · D½ 第 1–8 步：', 'Cell 42 · D½ steps 1–8: ') + Mx.st.damp.slice(1).join(', ');
      } else {
        list = L('格 42 · Z 串平均：', 'Cell 42 · Z-string average: ') + Mx.st.partial42.slice(1).join(', ');
        if (S.smode === 'twice') list += L(' · 第二遍：', ' · second pass: ') + Array(8).fill(Mx.st.partial42[8]).join(', ');
      }
    }
    badges.forEach((b, k) => {
      const G = k >> 3, Pp = k & 7, w = W4(G, Pp), c = `b ${cls(w)}`, t = txt(w);
      if (b.className !== c) b.className = c; if (b.textContent !== t) b.textContent = t;
      b.dataset.w = String(w);
    });
    $('roGridLabel').innerHTML = label; $('roGrid').innerHTML = list;
  }
  function drawText(Mx) {
    const phys = S.lens === 'phys', lam = clamp(S.lam, 0, 1), w = S.cell, qt = cnotW(w);
    $('roKeyLabel').innerHTML = S.scene !== 'stab' ? L(...KEYS[S.scene])
      : S.smode === 'damp' ? L('格 42 的半强度去相干倍率', 'Half-strength damping factor at cell 42')
        : L('格 42 的 Z 串平均符号', 'Z-string average sign at cell 42');
    let key, ksub;
    if (S.scene === 'morton') { const c = scanCounts(lam); key = `${c.d} + ${c.b} = ${c.n}`; ksub = ` · ${L('全部', 'all')} 8 + 56 = 64`; }
    else if (S.scene === 'frob') { key = `8 + 2 × 28 = 64`; ksub = ` · ${L('不动 = 对角', 'fixed = diagonal')}`; }
    else if (S.scene === 'div2') {
      const st = S.dstate, ex = lamExact(lam), N = Mx.dv.norms[st].l0;
      if (S.dmode === 'pinch' && ex) { const H = hsNorms(st, ex); key = `${qstr(H.now)} = ${qstr(H.kept)} + ${qstr(H.offNow)}`; ksub = ` · λ = ${qstr(ex)}`; }
      else { key = `${qstr(N.total)} = ${qstr(N.kept)} + ${qstr(N.off)}`; ksub = S.dmode === 'pinch' ? ` · λ ≈ ${fix(lam, 2)}: ≈ ${fix(qnum(N.kept) + qnum(N.off) * (1 - lam) ** 2, 4)}` : ' · λ = 0'; }
    } else if (S.scene === 'poles') {
      const st = S.pstate, ex = lamExact(lam), ladder = S.paxis === 'ladder';
      const step = ladder ? [0, 1 / 3, 2 / 3, 1].findIndex((x) => Math.abs(lam - x) < 1e-9) : -1;
      if (!ladder && ex) { const H = hsNorms(st, ex); key = qstr(H.now); ksub = ` · λ = ${qstr(ex)} · S<span class="ix">Ω</span> = ${qstr(H.entropy)}`; }
      else if (ladder && step >= 0) { const r = Mx.po.states[st].ladder[step]; key = qstr(r.purity); ksub = ` · m = ${step} · ${L('非零元', 'nonzero entries')} ${r.nonzeroCells} · S<span class="ix">Ω</span> = ${qstr(r.entropy)}`; }
      else { const p = purityNowF(st, lam); key = `≈ ${fix(p, 4)}`; ksub = ` · λ ≈ ${fix(lam, 2)}`; }
    } else {
      key = stabValue(42, lam);
      ksub = ` · ${stabProgress(lam)}`;
    }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    drawGrid(Mx);
    const G = Gof(w), Pp = Pof(w), s = syn(w);
    $('roCell').innerHTML = `w = ${w} = ${b4(w)} = ${bin(w, 6)}₂ · |${ket3(G)}⟩⟨${ket3(Pp)}| · G = PEXT(w, 0x2A) = ${G}, P = PEXT(w, 0x15) = ${Pp} · S(w) = ${s}${s === 0 ? L('（对角）', ' (diagonal)') : L('（桥）', ' (bridge)')} · ${QT} = ${b4(qt)} · ${L('逐位商', 'digitwise quotient')} ${bin(pext(qt, 42), 3)}₂ · ${L('余数', 'remainder')} ${bin(pext(qt, 21), 3)}₂ · Frob(w) = ${frobW(w)} · ${[2, 1, 0].map((k) => PAULI[dig(qt, k)]).join('')} · ${[2, 1, 0].map((k) => F4N[dig(qt, k)]).join(', ')}`;
    const A = Mx.mo;
    $('roCounts').innerHTML = `S(w) = 0: ${A.diagonalCount} · S(w) ≠ 0: ${A.bridgeCount} · ${A.diagonalCount} + ${A.bridgeCount} = ${A.total} · ${setStr(A.diagonal)}${A.bijective && A.pextRoundTrip && A.syndromeZeroIsDiagonal ? ' · [NUM] ✓' : ''}`;
    const F = Mx.fr;
    $('roField').innerHTML = `ω² = ${F.omegaSquared === 'ω²' ? 'ω + 1' : F.omegaSquared} · z ↦ z²: 0, 1, ω, ω² → ${F.frobenius.join(', ')} · z² + z: ${F.trace.join(', ')} · [O, Z] = 0: ${PAULI.filter((_, q) => F.commutesWithZ[q]).join(', ')} · ${QT} div 2: ${Mx.dv.digits.map((r) => `${r.q}₄→${r.qt}→(${r.quotient}, ${r.remainder})`).join(' ')}`;
    const Po = Mx.po;
    $('roPoles').innerHTML = `42 = ${Po.now.base4} = ${Po.now.bin}₂ = ${Po.now.ket} · 21 = ${Po.antipode.base4} = ${Po.antipode.bin}₂ = ${Po.antipode.ket} · 42 ⊕ 21 = ${Po.xor} · 42 ∧ 21 = ${Po.and} · S = ${Po.now.syndrome}, ${Po.antipode.syndrome} · Frob(42) = ${Po.frob42} · σ: ${setStr(F.sigmaFixedLabels)} → ${setStr(F.sigmaFixedCells)} = ${F.sigmaFixedCells.length} = ${F.sigmaFixedLabels.length}²`;
    let norms;
    if (S.scene === 'stab') {
      const T = Mx.st;
      norms = `[NUM] ${L('对照 · k = 8 时 Z 串平均 = 𝒫', 'Comparison · at k = 8 the Z-string average = 𝒫')}: ${T.twirlIsPinch ? '✓' : '✗'} · 𝒫 ∘ 𝒫 = 𝒫: ${T.idempotent ? '✓' : '✗'} · ${L('捏合后剩余桥数', 'bridges left after pinching')} ${T.bridgesAfter8} · D½ⁿ: ${T.damp.slice(0, 5).join(', ')}, …, ${T.damp[8]}`;
    } else if (S.scene === 'poles') {
      const st = S.pstate, R = Po.states[st].ladder;
      norms = `[NUM] ${L('阶梯非零元', 'ladder nonzero entries')} ${R.map((r) => r.nonzeroCells).join(' → ')} · ${L('非零桥', 'nonzero bridges')} ${R.map((r) => r.nonzeroBridges).join(' → ')} · Tr ρ² = ${R.map((r) => qstr(r.purity)).join(' → ')} · λ = 0, 1/2, 1: ${['l0', 'lh', 'l1'].map((k) => qstr(Po.states[st].all[k].now)).join(', ')}`;
    } else {
      const st = S.scene === 'div2' ? S.dstate : 'j8', D = Mx.dv.norms[st], ex = lamExact(lam);
      norms = `[NUM] ${st === 'j8' ? '(1/8)J₈' : st === 'ghz' ? 'GHZ' : '|101⟩⟨101|'}: ${qstr(D.l0.total)} = ${qstr(D.l0.kept)} + ${qstr(D.l0.off)} · λ = 1/2: ${qstr(D.lh.now)} · λ = 1: ${qstr(D.l1.now)}${D.l0.agrees && D.lh.agrees ? ' ✓' : ''}${ex ? '' : ` · [MODEL ≈] λ ≈ ${fix(lam, 2)}: ${fix(qnum(D.l0.kept) + qnum(D.l0.off) * (1 - lam) ** 2, 4)}`}`;
    }
    $('roNorms').innerHTML = norms;
    $('roNote').innerHTML = L(...NOTES_RO[S.scene]);
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = phys ? '<span class="zh">数基时空读法</span><span class="en">RADIX SPACETIME READING</span>' : '<span class="zh">位运算与有理透镜</span><span class="en">BIT &amp; RATIONAL LENS</span>';
    $('hint').innerHTML = L('λ 用时间轴或琥珀圆环 · 点格选中 · 拖空白处转视角 · 按 L 切透镜', 'λ on the rail or the amber ring · click a cell to select it · drag empty space to orbit · press L for the lens');
    let formula = FORMULA[S.scene];
    if (S.scene === 'poles') formula += ` · ${L('允许非零的格', 'allowed cells')} ${Po.states[S.pstate].ladder.map((r) => r.cells).join(' → ')}`;
    if (S.scene === 'stab') {
      if (S.smode === 'damp') formula = `D½ⁿ · ${L('桥', 'bridges')} × 2⁻ⁿ`;
      else if (S.smode === 'twice') formula += ' · 𝒫 ∘ 𝒫 = 𝒫';
    }
    $('formula').innerHTML = formula;
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
    if (fCell.value !== S.cell) fCell.set(S.cell);
    if (Math.abs(fZoom.value - sc.cam.zoom) > 1e-6) fZoom.set(sc.cam.zoom);
    syncChoiceButtons();
  }
  /* the NUM box lists what the page computes, from the audits themselves */
  function benches() {
    const A = mortonAudit(), F = frobAudit(), D = div2Audit(), Po = polesAudit(), T = stabAudit(), J = D.norms.j8, Gz = Po.states.ghz.all, Lj = Po.states.j8.ladder;
    const ok = (b) => (b ? '✓' : '✗');
    const zh = {
      morton: `64 对 (G, P) 一一对应 ${ok(A.bijective)}、PEXT 往返 ${ok(A.pextRoundTrip)}、S(w) = 0 恰为对角 ${ok(A.syndromeZeroIsDiagonal)} ${setStr(A.diagonal)}、W₄(7, 0) = ${A.w42}、W₄(0, 7) = ${A.w21}、W₄(5, 5) = ${A.w51}`,
      frob: `ω² = ${F.omegaSquared}、ω³ = 1 ${ok(F.omegaCubedIsOne)}、z ↦ z² 给出 ${F.frobenius.join(', ')}、三种判据一致 ${ok(F.threeWaysAgree)}、转置 ${ok(F.isTranspose)}、不动 ${F.fixedCount} 格 = 对角 ${ok(F.fixedIsDiagonal)}、${F.pairCount} 对、Frob(42) = ${F.pair42}`,
      div2: `商 = G ⊕ P ${ok(D.quotientIsGxorP)}、余数 = P ${ok(D.remainderIsP)}、商块 ${D.cosetSizes.join(', ')}、(1/8)J₈：${qstr(J.l0.total)} = ${qstr(J.l0.kept)} + ${qstr(J.l0.off)}，λ = 1/2 时 ${qstr(J.lh.now)}`,
      poles: `42 ⊕ 21 = ${Po.xor}、42 ∧ 21 = ${Po.and}、GHZ 纯度 ${['l0', 'lh', 'l1'].map((k) => qstr(Gz[k].now)).join(', ')}、阶梯允许非零的格 ${Lj.map((r) => r.cells).join(' → ')}、J₈/8 阶梯纯度 ${Lj.map((r) => qstr(r.purity)).join(' → ')}、三循环不动格 ${F.sigmaFixedCells.length} = ${F.sigmaFixedLabels.length}² ${ok(F.fixedCellSquare)}`,
      stab: `对照 · 8 项 Z 串平均 = 𝒫 ${ok(T.twirlIsPinch)}、𝒫 ∘ 𝒫 = 𝒫 ${ok(T.idempotent)}、格 42 的 Z 串平均依次为 ${T.partial42.slice(1).join(', ')}；D½⁸ 的桥倍率为 ${T.damp[8]}`
    };
    const en = {
      morton: `the 64 pairs (G, P) are one to one ${ok(A.bijective)}, PEXT round trip ${ok(A.pextRoundTrip)}, S(w) = 0 exactly on the diagonal ${ok(A.syndromeZeroIsDiagonal)} ${setStr(A.diagonal)}, W₄(7, 0) = ${A.w42}, W₄(0, 7) = ${A.w21}, W₄(5, 5) = ${A.w51}`,
      frob: `ω² = ${F.omegaSquared}, ω³ = 1 ${ok(F.omegaCubedIsOne)}, z ↦ z² gives ${F.frobenius.join(', ')}, the three criteria agree ${ok(F.threeWaysAgree)}, transpose ${ok(F.isTranspose)}, ${F.fixedCount} fixed cells = the diagonal ${ok(F.fixedIsDiagonal)}, ${F.pairCount} pairs, Frob(42) = ${F.pair42}`,
      div2: `quotient = G ⊕ P ${ok(D.quotientIsGxorP)}, remainder = P ${ok(D.remainderIsP)}, blocks ${D.cosetSizes.join(', ')}, (1/8)J₈: ${qstr(J.l0.total)} = ${qstr(J.l0.kept)} + ${qstr(J.l0.off)}, at λ = 1/2 ${qstr(J.lh.now)}`,
      poles: `42 ⊕ 21 = ${Po.xor}, 42 ∧ 21 = ${Po.and}, GHZ purity ${['l0', 'lh', 'l1'].map((k) => qstr(Gz[k].now)).join(', ')}, allowed ladder cells ${Lj.map((r) => r.cells).join(' → ')}, J₈/8 ladder purity ${Lj.map((r) => qstr(r.purity)).join(' → ')}, cells fixed by the three-cycle ${F.sigmaFixedCells.length} = ${F.sigmaFixedLabels.length}² ${ok(F.fixedCellSquare)}`,
      stab: `comparison · the 8-term Z-string average = 𝒫 ${ok(T.twirlIsPinch)}, 𝒫 ∘ 𝒫 = 𝒫 ${ok(T.idempotent)}, Z-string averages at cell 42: ${T.partial42.slice(1).join(', ')}. The D½⁸ bridge factor is ${T.damp[8]}`
    };
    const t = TRV.lang() === 'en' ? en : zh;
    document.querySelectorAll('[data-bench]').forEach((el) => { const v = t[el.dataset.bench]; if (v && el.textContent !== v) el.textContent = v; });
  }
  const PLOTS = {
    morton: () => ['64 个字的综合征 S(w)：紫色为 0（对角），青色非零（桥）', 'The syndrome S(w) of the 64 words: violet 0 (diagonal), cyan nonzero (bridges)'],
    frob: () => ['弗罗贝尼乌斯置换 w ↦ Frob(w)：对角线上的紫点不动', 'The Frobenius permutation w ↦ Frob(w): the violet dots on the diagonal are fixed'],
    div2: () => ['λ 上的 ‖𝒫(ρ)‖²（紫）、(1 − λ)²‖ρ − 𝒫(ρ)‖²（青）与两者之和（墨）', '‖𝒫(ρ)‖² (violet), (1 − λ)²‖ρ − 𝒫(ρ)‖² (cyan) and their sum (ink) over λ'],
    poles: () => (S.paxis === 'ladder' ? ['逐轴阶梯上的纯度（紫）与线性熵（品红）', 'Purity (violet) and linear entropy (magenta) along the axis ladder'] : ['λ 上的纯度（紫）与线性熵（品红）', 'Purity (violet) and linear entropy (magenta) over λ']),
    stab: () => (S.smode === 'damp' ? ['格 42 的半强度去相干倍率 2⁻ⁿ', 'Half-strength damping factor 2⁻ⁿ at cell 42'] : ['格 42 的 Z 串平均符号', 'Z-string average sign at cell 42'])
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sn = S.scene, lam = clamp(S.lam, 0, 1);
    $('plotTitle').innerHTML = L(...PLOTS[sn]());
    let meta = '';
    if (sn === 'morton') {
      const n = S.mmode === 'fold' ? 64 : scanCount(lam), g = kit.plot(cv, { x: [-1.5, 64.5], y: [0, 23], pad });
      g.axes({ xTicks: [0, 21, 42, 63], yTicks: [0, 1, 4, 5, 16, 21], xLabel: '' });
      for (const w of W64) {
        const s = syn(w), on = w < n;
        if (s === 0) g.dot(w, 0.35, on ? P.violet : P.dim, on ? 3 : 2);
        else g.rect(w - 0.36, 0, w + 0.36, s, POLE(w) ? VM : on ? P.cyan : P.dim, { alpha: on ? 0.85 : 0.25 });
      }
      if (S.mmode === 'scan') g.vline(63 * lam, P.ink, { alpha: 0.7, dash: [3, 3] });
      g.dot(S.cell, Math.max(0.35, syn(S.cell)), P.amber, 5, { ring: true });
      meta = `S(${S.cell}) = ${syn(S.cell)}`;
    } else if (sn === 'frob') {
      const g = kit.plot(cv, { x: [-3, 66], y: [-3, 66], pad });
      g.axes({ xTicks: [0, 21, 42, 63], yTicks: [0, 21, 42, 63], xLabel: '' });
      g.line([[0, 0], [63, 63]], P.ink, { width: 1, alpha: 0.4, dash: [4, 3] });
      for (const w of W64) { const f = frobW(w); g.dot(w, f, f === w ? P.violet : POLE(w) ? VM : P.cyan, f === w ? 3.2 : POLE(w) ? 4 : 2.2); }
      g.dot(S.cell, frobW(S.cell), P.amber, 6, { ring: true });
      meta = `Frob(${S.cell}) = ${frobW(S.cell)}`;
    } else if (sn === 'div2') {
      const N = Mx.dv.norms[S.dstate].l0, kept = qnum(N.kept), off = qnum(N.off), xs = Array.from({ length: 51 }, (_, k) => k / 50);
      const g = kit.plot(cv, { x: [0, 1], y: [0, 1.05], pad });
      g.axes({ xTicks: [[0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[0, '0'], [kept, qstr(N.kept)], [1, '1']], xLabel: '' });
      g.line(xs.map((x) => [x, kept]), P.violet, { width: 2 });
      g.line(xs.map((x) => [x, off * (1 - x) ** 2]), P.cyan, { width: 2 });
      g.line(xs.map((x) => [x, kept + off * (1 - x) ** 2]), P.ink, { width: 1.6 });
      for (const x of [0, 0.5, 1]) g.dot(x, kept + off * (1 - x) ** 2, P.ink, 3);
      g.vline(lam, P.ink, { alpha: 0.7, dash: [3, 3] });
      meta = `λ = ${lamText(lam)}`;
    } else if (sn === 'poles') {
      const st = S.pstate, xs = Array.from({ length: 121 }, (_, k) => k / 120), g = kit.plot(cv, { x: [0, 1], y: [0, 1.05], pad });
      const yt = S.paxis === 'ladder' && st === 'j8' ? [[0, '0'], [0.125, '1/8'], [0.25, '1/4'], [0.5, '1/2'], [1, '1']] : [[0, '0'], [st === 'ghz' ? 0.5 : 0.125, st === 'ghz' ? '1/2' : '1/8'], [1, '1']];
      g.axes({ xTicks: S.paxis === 'ladder' ? [[0, '0'], [1 / 3, '1/3'], [2 / 3, '2/3'], [1, '1']] : [[0, '0'], [0.5, '1/2'], [1, '1']], yTicks: yt, xLabel: '' });
      g.line(xs.map((x) => [x, purityNowF(st, x)]), P.violet, { width: 2 });
      g.line(xs.map((x) => [x, 1 - purityNowF(st, x)]), P.magenta, { width: 2 });
      g.vline(lam, P.ink, { alpha: 0.7, dash: [3, 3] });
      g.dot(lam, purityNowF(st, lam), P.violet, 4);
      meta = `Tr ρ² ≈ ${fix(purityNowF(st, lam), 3)}`;
    } else {
      const N = tokenCount(), damp = S.smode === 'damp', g = kit.plot(cv, { x: [-0.3, N + 0.3], y: damp ? [0, 1.05] : [-0.45, 1.05], pad });
      g.axes({ xTicks: N === 16 ? [0, 4, 8, 12, 16] : [0, 2, 4, 6, 8], yTicks: damp ? [[0, '0'], [0.5, '1/2'], [1, '1']] : [[-1 / 3, '−1/3'], [0, '0'], [1, '1']], xLabel: '' });
      g.hline(0, P.ink, { alpha: 0.4, dash: [4, 3] });
      const val = (k) => (damp ? Math.pow(2, -k) : qnum(partialQ(42, Math.min(8, k))));
      const xs = Array.from({ length: N * 8 + 1 }, (_, i) => i / 8);
      g.line(xs.map((x) => [x, stabC(42, x / N)]), P.cyan, { width: 1.6 });
      for (let k = 0; k <= N; k++) { const v = val(k); g.dot(k, v, v > 1e-9 ? P.cyan : v < -1e-9 ? P.magenta : P.ink, 3.2); }
      g.vline(lam * N, P.ink, { alpha: 0.7, dash: [3, 3] });
      meta = stabProgress(lam);
    }
    $('plotMeta').innerHTML = meta;
  }

  const tauText = (t) => `λ ${fmtProg(t)} <small>/ 1</small>`;
  const fLam = kit.field($('lamField'), { fmt: fmtProg, onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const fCell = kit.field($('cellField'), { fmt: (v) => `${Math.round(v)} = ${b4(Math.round(v))}`, onInput: (v) => selectCell(Math.round(v)) });
  const fZoom = kit.field($('zoomField'), { fmt: (v) => `${fix(v, 2)}×`, onInput: (v) => { sc.cam.zoom = clamp(v, 0.6, 2.6); paint(); } });
  const model = () => ({ mo: mortonAudit(), fr: frobAudit(), dv: div2Audit(), po: polesAudit(), st: stabAudit() });
  const paint = kit.painter(() => {
    P = TRV.palette; VM = vmCol();
    const Mx = model();
    hudText(Mx); TRV.hudFit();
    drawStage(Mx); drawText(Mx); drawPlot(Mx);
  }, [stageEl, $('plot')]);

  /* ---------- the rail: λ ---------- */
  const playBtn = $('playBtn');
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.14, step: 0.05, loop: true,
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
  function showGroup() { document.querySelectorAll('#choiceChips .grp').forEach((g) => { g.hidden = g.dataset.for !== S.scene; }); }
  const press = (sel, attr, v) => document.querySelectorAll(sel).forEach((b) => { const p = String(b.dataset[attr] === v); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); });
  /** The pressed state of every stage choice follows S (DOM only, so it is safe before the chip groups exist). */
  function syncChoiceButtons() {
    press('#sceneChips [data-scene]', 'scene', S.scene);
    press('#mcellChips [data-mcell]', 'mcell', String(S.cell));
    for (const k of Object.keys(KEYSETS)) press(`#${k}Chips [data-${k}]`, k, S[k]);
  }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'morton'; showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'alg'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  const setKey = (k, v) => { S[k] = KEYSETS[k].includes(v) ? v : KEYSETS[k][0]; if (k === 'dmode' || k === 'dstate') FITTED = null; };
  function selectCell(w) { const v = Math.round(Number(w)); if (!(v >= 0 && v <= 63)) return; S.cell = v; paint(); }
  const pick = (k) => (v) => { stopBootPlay(); cards.mark(null); setKey(k, v); paint(); };
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  for (const k of Object.keys(KEYSETS)) kit.chips($(`${k}Chips`), k, pick(k));
  kit.chips($('mcellChips'), 'mcell', (v) => selectCell(v));
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'alg' ? 'phys' : 'alg'); });
  kit.keys({ l: () => setLens(S.lens === 'alg' ? 'phys' : 'alg') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'morton-base4-alphabet': { scene: 'morton', mmode: 'scan', cell: 42, play: true, still: 'end' },
    'frobenius-f4-decoherence': { scene: 'frob', fcoord: 'f4', fview: 'all', cell: 42, play: true, still: 0.5 },
    'div2-quotient-remainder': { scene: 'div2', dstate: 'j8', dmode: 'pinch', cell: 42, play: true, still: 0.5 },
    'now42-antipode21-poles': { scene: 'poles', pstate: 'ghz', paxis: 'all', cell: 42, play: true, still: 0.5 },
    'pinching-idempotence-stabilizer': { scene: 'stab', smode: 'twice', sstate: 'j8', cell: 42, play: true, still: 'end' }
  };
  const FIRST = 'morton-base4-alphabet';
  const NOTES = {
    'morton-base4-alphabet': ['§38.27 的模型表示（MODEL）。8 × 8 矩阵的行号 G 与列号 P 按位交织成 W₄(G, P) = Σ(2gₖ + pₖ)4ᵏ，64 个矩阵元 |G⟩⟨P| 一一落到 4³ 晶格的 64 格（三根轴是三个四进制数位 q₀、q₁、q₂）。λ 让游标沿墨色的莫顿 Z 曲线从 0 走到 63，逐格做四步测试 S(w) = (w ⊕ (w ≫ 1)) ∧ 21：等于 0 的格亮成紫色，正是立方体的 8 个角 {0, 3, 12, 15, 48, 51, 60, 63}，即对角 |G⟩⟨G|；不等于 0 的亮成青色，共 56 座副对角相干桥；暗色小块是还没测到的格，琥珀方框是选中的格。右上角换成“折叠”，可以看 8 × 8 棋盘上的 64 块瓦片沿弧线飞进晶格，对角线上的 8 块恰好落到 8 个角；选 42、21、51 或 63 读单格的数位与综合征（42 = 222₄ 的 S = 21，51 = 303₄ 的 S = 0）。', 'A MODEL representation of §38.27. The row G and the column P of an 8 × 8 matrix are bit-interleaved into W₄(G, P) = Σ(2gₖ + pₖ)4ᵏ, so the 64 entries |G⟩⟨P| land one to one on the 64 cells of the 4³ lattice (the three axes are the three base-4 digits q₀, q₁, q₂). λ moves the cursor from 0 to 63 along the ink Morton Z curve and runs the four-step test S(w) = (w ⊕ (w ≫ 1)) ∧ 21 cell by cell: the cells where it is 0 light up violet, and they are exactly the 8 corners {0, 3, 12, 15, 48, 51, 60, 63} of the cube, the diagonal |G⟩⟨G|; the cells where it is not 0 light up cyan, the 56 off-diagonal coherence bridges; the small dim blocks are cells not yet tested and the amber box is the selected cell. Switch to “fold” at the top right to watch the 64 tiles of the 8 × 8 board fly along arcs into the lattice, the 8 tiles of the diagonal landing exactly on the 8 corners; pick 42, 21, 51 or 63 to read one cell (42 = 222₄ has S = 21, and 51 = 303₄ has S = 0).'],
    'frobenius-f4-decoherence': [`§38.27 的模型表示（MODEL）。CNOT 重标 ${QT}ₖ = 2(gₖ ⊕ pₖ) + pₖ 之后，每个数位读作 𝔽₄ = {0, 1, ω, ω²} 的一个元，晶格三根轴按 0、1、ω、ω² 排列。左边的 𝔽₄ 刻度盘上，λ 让弗罗贝尼乌斯 z ↦ z² 绕墨色实轴转半圈：墨色 0 与紫色 1 不动，两颗青珠 ω 与 ω² 互换。逐轴作用到 64 格上，紫色的 8 格是 𝔽₂³（三轴都取 0 或 1），一动不动；其余 56 个青色格两两配对，沿半圈弧线互换位置，共 28 对；混色的 42 与 21 是其中一对。右上角换成莫顿坐标，同一个置换就是转置 (G, P) ↦ (P, G)，8 个不动格回到立方体的 8 个角；选“42 ↔ 21”只看这一对。`, `A MODEL representation of §38.27. After the CNOT relabelling ${QT}ₖ = 2(gₖ ⊕ pₖ) + pₖ each digit is read as an element of 𝔽₄ = {0, 1, ω, ω²}, and the three axes of the lattice run through 0, 1, ω, ω². On the 𝔽₄ dial on the left, λ turns Frobenius z ↦ z² half a turn about the ink real axis: the ink 0 and the violet 1 stay, and the two cyan beads ω and ω² swap. Acting axis by axis on the 64 cells, the 8 violet cells form 𝔽₂³ (every axis 0 or 1) and do not move; the other 56 cyan cells pair up and swap places along half-turn arcs, 28 pairs in all, and the mixed 42 and 21 are one of them. Switch to Morton coordinates at the top right and the same permutation is the transpose (G, P) ↦ (P, G), with the 8 fixed cells back at the 8 corners of the cube; choose “42 ↔ 21” to watch that pair alone.`],
    'div2-quotient-remainder': [`§38.27 的模型表示（MODEL）。格子按 CNOT 重标后的数位 ${QT}ₖ 摆放，再按除以 2 分成八块：同一块里商 ${QT} div 2（三位，等于 G ⊕ P）相同，块里 8 格由余数 ${QT} mod 2（三位，等于 P）区分。紫框里商为 000 的 8 格是对角元，计算基捏合 𝒫 原样保留；其余 7 块青色共 56 格，是被 𝒫 置零的相干。λ 是去相干强度：青色格缩为 1 − λ 倍。右边是希尔伯特—施密特勾股：紫色正方形是 ‖𝒫(ρ)‖²，青色正方形是 (1 − λ)²‖ρ − 𝒫(ρ)‖²，斜边上墨框的正方形是 ‖D<span class="ix">λ</span>(ρ)‖²，青色虚线框是 λ = 0 时的青色正方形。(1/8)J₈ 给出 1 = 1/8 + 7/8，λ = 1/2 时 11/32 = 1/8 + 7/32。右上角换 GHZ 态（1 = 1/2 + 1/2）或对角纯态 |101⟩⟨101|（1 = 1 + 0），或换成“重标”看格子从莫顿位置移进分块。`, `A MODEL representation of §38.27. The cells sit at their CNOT-relabelled digits ${QT}ₖ and are split into eight blocks by division by 2: within a block the quotient ${QT} div 2 (three bits, equal to G ⊕ P) is the same, and the 8 cells inside are told apart by the remainder ${QT} mod 2 (three bits, equal to P). The 8 cells of quotient 000 in the violet frame are the diagonal, which the computational-basis pinching 𝒫 keeps as it is; the other 7 cyan blocks, 56 cells, are the coherence that 𝒫 sets to zero. λ is the decoherence strength: the cyan cells shrink by the factor 1 − λ. On the right is the Hilbert–Schmidt Pythagoras: the violet square is ‖𝒫(ρ)‖², the cyan square (1 − λ)²‖ρ − 𝒫(ρ)‖², the ink-framed square on the hypotenuse ‖D<span class="ix">λ</span>(ρ)‖², and the dashed cyan frame the cyan square at λ = 0. (1/8)J₈ gives 1 = 1/8 + 7/8, and at λ = 1/2, 11/32 = 1/8 + 7/32. At the top right switch to the GHZ state (1 = 1/2 + 1/2) or the diagonal pure state |101⟩⟨101| (1 = 1 + 0), or to “relabel” to watch the cells move from the Morton positions into the blocks.`],
    'now42-antipode21-poles': ['§38.27 的模型表示（MODEL）。42 = W₄(7, 0) = 222₄ = 101010₂ 是 |111⟩⟨000|，21 = W₄(0, 7) = 111₄ = 010101₂ 是 |000⟩⟨111|，两者在晶格中央、墨色虚线的体对角线 0 → 21 → 42 → 63 上，用品红与紫的混色标出。右边的位寄存器三行是 42、21 与 42 ⊕ 21 = 63：品红块是 g 位、青色块是 p 位，凸起表示 1；42 ∧ 21 = 0。GHZ 态 (|000⟩ + |111⟩)/√2 只有体对角线上 4 个非零元 1/2：两个紫色角 0 与 63，以及两极 42 与 21。λ 是去相干强度，两极缩为 1 − λ 倍；左边纯度柱的紫色底部是 ‖𝒫(ρ)‖² = 1/2，青色上部是 (1 − λ)²/2，λ = 1/2 时纯度 5/8。右上角选“64→8”查看逐轴阶梯，从高位轴开始捏合。每一步仍允许非零的格数依次为 64 → 32 → 16 → 8。选 J₈/8 时，这些格全都非零，纯度依次为 1 → 1/2 → 1/4 → 1/8。GHZ 态的两座桥在第一轴捏合完成时就归零，只剩对角格 0 和 63，纯度依次为 1 → 1/2 → 1/2 → 1/2。', 'A MODEL representation of §38.27. 42 = W₄(7, 0) = 222₄ = 101010₂ is |111⟩⟨000| and 21 = W₄(0, 7) = 111₄ = 010101₂ is |000⟩⟨111|; both sit in the middle of the lattice on the dashed ink body diagonal 0 → 21 → 42 → 63, marked in the mix of magenta and violet. The three rows of the bit register on the right are 42, 21 and 42 ⊕ 21 = 63: magenta blocks are g bits, cyan blocks p bits, and a raised block is a 1; 42 ∧ 21 = 0. The GHZ state (|000⟩ + |111⟩)/√2 has only 4 nonzero entries 1/2, on the body diagonal: the two violet corners 0 and 63 and the two poles 42 and 21. λ is the decoherence strength, and the poles shrink by the factor 1 − λ; the violet base of the purity column on the left is ‖𝒫(ρ)‖² = 1/2 and its cyan top (1 − λ)²/2, so at λ = 1/2 the purity is 5/8. Choose “64→8” at the top right for the axis ladder, which pinches the high axis first. The numbers of cells allowed to remain nonzero are 64 → 32 → 16 → 8. With J₈/8 selected, all of those cells are nonzero and the purities are 1 → 1/2 → 1/4 → 1/8. For GHZ, both bridges vanish after the first pinch, leaving only the diagonal cells 0 and 63. Its purities are 1 → 1/2 → 1/2 → 1/2.'],
    'pinching-idempotence-stabilizer': ['§38.27 的模型表示（MODEL）。前排是 Z 串令牌 Zᶻ（z = 0..7，令牌上的凸块表示那根轴上放了一个 Z）。λ 依次放下令牌，晶格显示前 k 项的平均 (1/k)Σ Zᶻ ρ Zᶻ：Zᶻ 把 |G⟩⟨P| 乘以 (−1)<sup>popc(z ∧ (G ⊕ P))</sup>，青色是正号、品红是负号，格的大小是绝对值。8 个紫色角（G = P）每一项都是 +1，一直不变；56 座桥在 k = 8 时全部归零，平均正好是计算基捏合 𝒫。墨线后的第二排 8 个令牌再平均一遍，什么也不变：𝒫² = 𝒫。格 42 的值依次是 1, 0, −1/3, 0, −1/5, 0, 1/7, 0。右上角换“D½ⁿ”：半强度去相干反复 8 次，桥只按 2⁻ⁿ 衰减，到 1/256 也不为零。', 'A MODEL representation of §38.27. The front row holds the Z-string tokens Zᶻ (z = 0..7; a raised block on a token means a Z on that axis). λ lays the tokens down in turn, and the lattice shows the average of the first k terms (1/k)Σ Zᶻ ρ Zᶻ: Zᶻ multiplies |G⟩⟨P| by (−1)<sup>popc(z ∧ (G ⊕ P))</sup>, cyan for a plus sign and magenta for a minus sign, and the size of a cell is the absolute value. The 8 violet corners (G = P) get +1 from every term and never change; the 56 bridges are all zero at k = 8, where the average is exactly the computational-basis pinching 𝒫. The second row of 8 tokens past the ink line averages once more and changes nothing: 𝒫² = 𝒫. The value at cell 42 runs 1, 0, −1/3, 0, −1/5, 0, 1/7, 0. Switch to “D½ⁿ” at the top right: half-strength dephasing repeated 8 times only lets the bridges decay as 2⁻ⁿ, still nonzero at 1/256.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'morton-base4-alphabet': ['MODEL：扫描完成，综合征为零的 8 个紫色角是对角 |G⟩⟨G|，其余 56 个青色格是副对角相干桥。', 'MODEL: the scan is complete; the 8 violet corners with zero syndrome are the diagonal |G⟩⟨G| and the other 56 cyan cells are the off-diagonal coherence bridges.'],
    'frobenius-f4-decoherence': ['MODEL：λ = 1/2 时 28 对青色格正在半圈互换的中途，8 个紫色不动格留在原处，刻度盘上 ω 与 ω² 转到一半。', 'MODEL: at λ = 1/2 the 28 cyan pairs are halfway through their half-turn swaps, the 8 violet fixed cells stay put, and on the dial ω and ω² are halfway round.'],
    'div2-quotient-remainder': ['MODEL：λ = 1/2 时青色桥缩到一半，勾股正方形给出 11/32 = 1/8 + 7/32，紫色对角 1/8 不变。', 'MODEL: at λ = 1/2 the cyan bridges have shrunk to half, the Pythagorean squares give 11/32 = 1/8 + 7/32, and the violet diagonal 1/8 is unchanged.'],
    'now42-antipode21-poles': ['MODEL：λ = 1/2 时两极 42 与 21 缩到一半，GHZ 态的纯度是 1/2 + 1/8 = 5/8。', 'MODEL: at λ = 1/2 the poles 42 and 21 have shrunk to half, and the purity of the GHZ state is 1/2 + 1/8 = 5/8.'],
    'pinching-idempotence-stabilizer': ['MODEL：两遍共 16 个令牌之后只剩 8 个紫色角，56 座桥归零，第二遍没有改变任何格。', 'MODEL: After 16 tokens in two passes of 8, the 8 violet corners remain and the 56 bridges are zero. The second pass leaves every cell unchanged.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    for (const k of Object.keys(KEYSETS)) if (p[k] != null) setKey(k, p[k]);
    if (p.cell != null) S.cell = p.cell;
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.27 的模型表示，MODEL）：换场景，选扫描或折叠、坐标与视图、态与捏合方式、去相干方式与平均方式，切透镜，拉 λ，拖琥珀圆环，点格或拖“选中格”滑块读单格。随时可以再选一张卡。', 'Free play (a MODEL representation of §38.27): switch the scene, choose scan or fold, the coordinates and the view, the state and the pinching, the way of dephasing and of averaging, flip the lens, pull λ, drag the amber ring, and click a cell or move the cell slider to read one cell. Pick a card again at any time.']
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
  /** Everything one cell is, computed with integers. */
  function decode(wIn) {
    const w = Math.round(Number(wIn)) & 63, G = Gof(w), Pp = Pof(w), qt = cnotW(w);
    return {
      w, base4: b4(w), bin: bin(w, 6), G, P: Pp, ket: `|${ket3(G)}⟩⟨${ket3(Pp)}|`, digits: [0, 1, 2].map((k) => dig(w, k)),
      syndrome: syn(w), diagonal: syn(w) === 0, roundTrip: W4(G, Pp) === w, qTilde: qt, qTildeBase4: b4(qt), qTildeDigits: [0, 1, 2].map((k) => dig(qt, k)),
      quotient: pext(qt, 42), remainder: pext(qt, 21), f4: [0, 1, 2].map((k) => F4N[dig(qt, k)]), pauli: [2, 1, 0].map((k) => PAULI[dig(qt, k)]).join(''),
      frob: frobW(w), frobFixed: frobW(w) === w, axisCycle: rotW(w)
    };
  }
  const stateNow = () => ({
    preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing, cell: S.cell, zoom: sc.cam.zoom,
    mmode: S.mmode, fcoord: S.fcoord, fview: S.fview, dstate: S.dstate, dmode: S.dmode, pstate: S.pstate, paxis: S.paxis, smode: S.smode, sstate: S.sstate
  });
  function liveReadout() {
    const lam = clamp(S.lam, 0, 1), sc8 = scanCounts(lam), ex = lamExact(lam);
    const out = { scanned: sc8.n, diagonalLit: sc8.d, bridgesLit: sc8.b, exactLambda: ex ? qstr(ex) : null };
    if (S.scene === 'div2') { const N = div2Audit().norms[S.dstate].l0; out.hs = ex ? clone(hsNorms(S.dstate, ex)) : { approx: qnum(N.kept) + qnum(N.off) * (1 - lam) ** 2 }; }
    if (S.scene === 'poles') out.purity = purityNowF(S.pstate, lam);
    if (S.scene === 'stab') { out.tokens = lam * tokenCount(); out.c42 = stabC(42, lam); }
    return out;
  }
  const readState = () => clone(Object.assign(stateNow(), {
    counts: { diagonal: 8, bridges: 56, total: 64 }, cellInfo: decode(S.cell), live: liveReadout(),
    camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME,
    model: 'MODEL representation of §38.27'
  }));
  const API = Object.freeze({
    get state() { return readState(); },
    getState() { return readState(); },
    presets: Object.freeze(Object.keys(PRESETS)),
    /** Open a card as a reader would. */
    setPreset(id) { if (!PRESETS[id]) return null; cards.pick(id); paint.now(); return readState(); },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      o = o || {};
      leave();
      if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
      if (o.lens != null) setLens(o.lens, true);
      for (const k of Object.keys(KEYSETS)) if (o[k] != null) setKey(k, o[k]);
      if (o.cell != null) S.cell = Math.round(clamp(Number(o.cell), 0, 63));
      if (o.zoom != null) sc.cam.zoom = clamp(Number(o.zoom), 0.6, 2.6);
      if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      paint.now();
      return readState();
    },
    /** Every attribute of one cell (Morton digits, G and P, syndrome, q̃, quotient and remainder, 𝔽₄, Pauli, Frobenius). */
    decode,
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ, or null where the scene has no handle. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of where the cell w is drawn in the current frame (for click tests). */
    cellPoint(w) { const p = CELLPOS[Math.round(Number(w)) & 63]; return p ? this.project(p) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    /** The Morton bijection, the syndrome and the CNOT quotient test, all 64 words. */
    mortonAudit: () => clone(mortonAudit()),
    /** 𝔽₄ arithmetic, Frobenius, trace and Pauli commutation; the permutation of the 64 cells and the axis three-cycle. */
    frobAudit: () => clone(frobAudit()),
    /** Division by 2 digit by digit and word by word, and the exact HS norms of the three states at λ = 0, 1/2, 1. */
    div2Audit: () => clone(div2Audit()),
    /** 42 and 21, the body diagonal, GHZ and (1/8)J₈ under D_λ and along the axis ladder. */
    polesAudit: () => clone(polesAudit()),
    /** The Z-string average equals the pinching, idempotence, the sequence at 42 and the decay 2⁻ⁿ. */
    stabAudit: () => clone(stabAudit())
  });
  window.__VIZ_API__ = API;
  window.__BASE4_DECOH_LAB__ = API;
  window.TRV_THUMB = () => { cards.pick(FIRST); clock.pause(); clock.set(1); sc.view([VIEWS.morton[0], VIEWS.morton[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial(FIRST));
  booting = false;
  paint();
})();
