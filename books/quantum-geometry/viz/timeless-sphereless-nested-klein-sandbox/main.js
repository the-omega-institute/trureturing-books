/* OMEGA//NESTED-KLEIN · No sphere, no time, only a self-similar nested Klein structure (§38.31, MODEL)
   One rail λ ∈ [0, 1] and one or two choices per scene drive five scenes drawn as lit solids (kit.solid), all of them a
   MODEL representation of §38.31, not a standalone physical or kernel theorem:
     cycle     the 8-node Klein cycle on a Möbius band: seven in-chart edges ask f(i) = f(i + 1), the throat edge 7 → 0 asks
               f(7) = ¬f(0). λ ↔ mask = round(255 λ). Of 256 masks none is globally consistent (violations are always odd:
               16, 112, 112, 16 masks violate 1, 3, 5, 7 edges); the open chart keeps exactly {0, 255}. Nodes flip on click.
     cayley    w(r) = (1 − r²)/(1 + r²), x∥(r) = 2r/(1 + r²) along a rational unit axis ê, drawn as stereographic projection
               from the south pole of the world unit sphere: r = 1/3 ↦ (+4/5, 3/5), r = 3 ↦ (−4/5, 3/5), w ↦ |w| merges them
               on (4/5, 3/5, 0, 0) ∈ 𝓔₁/₈ (exact BigInt rationals).
     zoom      W* = Σ mₖ 2^{6k} (21 even, 42 odd) = 0x0A95A95A95A95A95 on a hexagonal Klein ladder; z(w) = rot₆(w) ⊕ M₆₀,
               iterKleinZoom(m, W*) = W* for every m (BigInt); z² = rot₁₂, so z¹⁰ = id; 21¹⁰ has period 2, W* ⊕ 1 period 10.
     cursor    the temporary cut at c = 1 + round(8 λ): P_c = ⌊W* ÷ 2^{6(10−c)}⌋, F_c = W* mod 2^{6(10−c)}; P₁ = 42, P₂ = 2709,
               P₃ = 173418, nine distinct pairs, P_c·2^{6(10−c)} + F_c = W*.
     scaffold  four temporary binary scaffolds under one bridge (inside/outside, past/future, 2³ core / 4³ shell 8 + 56 = 64,
               subject/object with the double-cover lift 1, i, −1, −i, 1), each dismantled once the walker has crossed it.
   Discrete counts, rationals and words are exact (JavaScript integers and BigInt, NUM); continuous λ transitions, the band,
   the bowls and the stage projection are IEEE-754 floating point (MODEL ≈).
   Colours come from TRV.palette at every frame; amber only for the current choice, the rail and the handle.
   Read-only probe: window.__VIZ_API__ (alias window.__NESTED_KLEIN_LAB__). */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const SCENES = ['cycle', 'cayley', 'zoom', 'cursor', 'scaffold'];
  const VIEWS = { cycle: [-0.42, 0.66], cayley: [-0.55, 0.3], zoom: [-0.5, 0.26], cursor: [-0.3, 0.55], scaffold: [-0.22, 0.4] };
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));
  const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sup = (n) => String(n).split('').map((c) => SUPS[+c]).join('');
  const sub = (n) => String(n).split('').map((c) => SUBS[+c]).join('');
  const grp = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  /* ---------- theme: ?theme= beats data-theme beats prefers-color-scheme; the lab shell keeps the shared night tokens ---------- */
  const THEME = (() => {
    const root = document.documentElement, q = new URLSearchParams(location.search).get('theme');
    let t = q === 'dark' || q === 'light' ? q : (root.dataset.theme === 'dark' || root.dataset.theme === 'light' ? root.dataset.theme : null);
    if (!t) t = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    root.dataset.theme = t;
    return t;
  })();

  /* EXACT-BEGIN: exact arithmetic (NUM). Self-contained: no DOM, no TRV, only BigInt and integers. */
  const EXACT = (() => {
    const mn = (s) => String(s).replace(/-/g, '−');
    const cl01 = (x) => Math.min(1, Math.max(0, x));
    const sm = (x) => { const t = cl01(x); return t * t * (3 - 2 * t); };
    const TWO_PI = 2 * Math.PI;
    const babs = (a) => (a < 0n ? -a : a);
    const bgcd = (a, b) => { a = babs(a); b = babs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
    /** A reduced BigInt fraction [numerator, denominator > 0]. */
    const R = (n, d = 1n) => {
      n = BigInt(n); d = BigInt(d);
      if (d === 0n) throw new RangeError('zero denominator');
      if (d < 0n) { n = -n; d = -d; }
      const g = bgcd(n, d) || 1n;
      return [n / g, d / g];
    };
    const radd = (a, b) => R(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
    const rmul = (a, b) => R(a[0] * b[0], a[1] * b[1]);
    const rneg = (a) => [-a[0], a[1]];
    const rabs = (a) => [babs(a[0]), a[1]];
    const rsq = (a) => rmul(a, a);
    const req = (a, b) => a[0] === b[0] && a[1] === b[1];
    const rnum = (a) => Number(a[0]) / Number(a[1]);
    const rstr = (a) => (a[1] === 1n ? mn(a[0].toString()) : `${a[0] < 0n ? '−' : ''}${babs(a[0])}/${a[1]}`);
    const ONE = [1n, 1n], ZERO = [0n, 1n];

    /* --- the twisted 8-node cycle: edges i → i + 1 (i < 7) ask f(i) = f(i + 1); the throat edge 7 → 0 asks f(7) = ¬f(0) --- */
    const NODES = 8, MASKS = 1 << NODES;
    const bitOf = (m, i) => (m >> i) & 1;
    function violations(mask, closed) {
      const v = [];
      for (let i = 0; i < NODES - 1; i++) if (bitOf(mask, i) !== bitOf(mask, i + 1)) v.push(i);
      if (closed && bitOf(mask, NODES - 1) === bitOf(mask, 0)) v.push(NODES - 1);
      return v;
    }
    const isPermanentGlobalBinaryValid = (m) => violations(m, true).length === 0;
    const isTemporaryLocalChartValid = (m) => violations(m, false).length === 0;
    const ENUM = (() => {
      const globalBinaries = [], localBinaries = [], histClosed = Array(NODES + 1).fill(0), histOpen = Array(NODES).fill(0);
      let allOdd = true;
      for (let m = 0; m < MASKS; m++) {
        const vc = violations(m, true).length, vo = violations(m, false).length;
        if (isPermanentGlobalBinaryValid(m)) globalBinaries.push(m);
        if (isTemporaryLocalChartValid(m)) localBinaries.push(m);
        histClosed[vc]++; histOpen[vo]++;
        if (vc % 2 !== 1) allOdd = false;
      }
      return { globalBinaries, localBinaries, histClosed, histOpen, allOdd };
    })();
    function cycleAudit(mask = 0, chart = 'closed') {
      const m = Math.max(0, Math.min(MASKS - 1, Math.round(Number(mask) || 0))), closed = chart !== 'open';
      const bits = Array.from({ length: NODES }, (_, i) => bitOf(m, i));
      const vClosed = violations(m, true), vOpen = violations(m, false), v = closed ? vClosed : vOpen;
      // Σ over the 8 edges of the actual differences f(i) ⊕ f(i + 1 mod 8) is 0 for every labelling (each node twice);
      // the closed twisted cycle asks for differences summing to the throat twist 1, so the mismatches are odd.
      let telescoping = 0; for (let i = 0; i < NODES; i++) telescoping ^= bits[i] ^ bits[(i + 1) % NODES];
      return {
        mask: m, binary: m.toString(2).padStart(NODES, '0'), hex: `0x${m.toString(16).toUpperCase().padStart(2, '0')}`, bits,
        chart: closed ? 'closed' : 'open', violatedEdges: v, violCount: v.length, violClosed: vClosed.length, violOpen: vOpen.length,
        consistent: v.length === 0, isPermanentGlobalBinaryValid: vClosed.length === 0, isTemporaryLocalChartValid: vOpen.length === 0,
        total: MASKS, globalBinaries: ENUM.globalBinaries.slice(), localBinaries: ENUM.localBinaries.slice(),
        globalSurvivors: ENUM.globalBinaries.length, localSurvivors: ENUM.localBinaries.length,
        histClosed: ENUM.histClosed.slice(), histOpen: ENUM.histOpen.slice(), closedViolationsAlwaysOdd: ENUM.allOdd,
        telescopingSum: telescoping, throatTwist: 1,
        localSeenSoFar: ENUM.localBinaries.filter((x) => x <= m), globalSeenSoFar: ENUM.globalBinaries.filter((x) => x <= m)
      };
    }

    /* --- the Cayley radial collapse along a rational unit axis --- */
    const PAIRS = { r3: [1n, 3n], r2: [1n, 2n], r32: [2n, 3n] };
    const AXES = { e1: [ONE, ZERO, ZERO], e2: [ZERO, ONE, ZERO], e34: [R(3, 5), R(4, 5), ZERO] };
    const cayW = (r) => R(r[1] * r[1] - r[0] * r[0], r[1] * r[1] + r[0] * r[0]);
    const cayX = (r) => R(2n * r[0] * r[1], r[1] * r[1] + r[0] * r[0]);
    function cayleyCollapseAudit(pair = 'r3', axis = 'e1') {
      const pq = PAIRS[pair] || PAIRS.r3, e = AXES[axis] || AXES.e1, pk = PAIRS[pair] ? pair : 'r3', ak = AXES[axis] ? axis : 'e1';
      const rin = R(pq[0], pq[1]), rout = R(pq[1], pq[0]);
      const win = cayW(rin), wout = cayW(rout), xin = cayX(rin), xout = cayX(rout);
      const axisNorm = e.reduce((s, c) => radd(s, rsq(c)), ZERO);
      const phi = (w, x) => [w, ...e.map((c) => rmul(x, c))];
      const phiIn = phi(win, xin), phiOut = phi(wout, xout);
      const norm = (v) => v.reduce((s, c) => radd(s, rsq(c)), ZERO);
      const foldIn = phiIn.map(rabs), foldOut = phiOut.map(rabs);
      const vs = (v) => `(${v.map(rstr).join(', ')})`;
      return {
        pair: pk, axis: ak, axisStr: vs(e), axisNorm: rstr(axisNorm), axisUnit: req(axisNorm, ONE),
        rIn: rstr(rin), rOut: rstr(rout), wIn: rstr(win), wOut: rstr(wout), xIn: rstr(xin), xOut: rstr(xout), absW: rstr(rabs(win)),
        unitIn: req(radd(rsq(win), rsq(xin)), ONE), unitOut: req(radd(rsq(wout), rsq(xout)), ONE),
        reciprocalW: req(wout, rneg(win)), reciprocalX: req(xout, xin), absEqual: req(rabs(win), rabs(wout)),
        apparentSphereSideIn: win[0] > 0n, apparentSphereSideOut: wout[0] > 0n,
        sideMatchesRadius: (rin[0] < rin[1]) === (win[0] > 0n) && (rout[0] < rout[1]) === (wout[0] > 0n),
        phiIn: vs(phiIn), phiOut: vs(phiOut), normPhiIn: rstr(norm(phiIn)), normPhiOut: rstr(norm(phiOut)),
        folded: vs(foldIn), foldedEqual: foldIn.every((c, i) => req(c, foldOut[i])), inE18: foldIn.every((c) => c[0] >= 0n),
        waistReflection: req(phiOut[0], rneg(phiIn[0])) && phiIn.slice(1).every((c, i) => req(c, phiOut[i + 1])),
        float: { rIn: rnum(rin), rOut: rnum(rout), wIn: rnum(win), wOut: rnum(wout), x: rnum(xin), axis: e.map(rnum) }
      };
    }

    /* --- the timeless ten-generation word and the throat zoom --- */
    const GEN = 10, M60 = (1n << 60n) - 1n;
    const slotsOf = (w) => Array.from({ length: GEN }, (_, k) => Number(((w & M60) >> BigInt(6 * k)) & 63n));
    const fromSlots = (s) => s.reduce((acc, v, k) => acc | (BigInt(v) << BigInt(6 * k)), 0n);
    const WSTAR = fromSlots(Array.from({ length: GEN }, (_, k) => (k % 2 ? 42 : 21)));
    const WORDS = { wstar: WSTAR, w21: fromSlots(Array(GEN).fill(21)), wflip: WSTAR ^ 1n };
    const kleinNestedZoom = (w) => { const x = w & M60; return (((x << 6n) & M60) | (x >> 54n)) ^ M60; };
    function iterKleinZoom(m, w) { let x = w & M60; for (let i = 0; i < m; i++) x = kleinNestedZoom(x); return x; }
    const rotL = (w, s) => { const x = w & M60, k = BigInt(((s % 60) + 60) % 60); return k ? (((x << k) & M60) | (x >> (60n - k))) : x; };
    const popcount = (x) => { let c = 0; while (x) { c += Number(x & 1n); x >>= 1n; } return c; };
    const hex60 = (w) => `0x${(w & M60).toString(16).toUpperCase().padStart(16, '0')}`;
    function periodOf(w) { const x0 = w & M60; let x = kleinNestedZoom(x0), p = 1; while (x !== x0 && p < 64) { x = kleinNestedZoom(x); p++; } return p; }
    function klein60ZoomAudit(m = 1, word = 'wstar') {
      const wk = WORDS[word] != null ? word : 'wstar', w = WORDS[wk];
      const mm = Math.max(0, Math.floor(Number(m) || 0));
      // Direct iteration; past 10⁵ steps the depth is reduced mod 10 (z¹⁰ = id, checked below) and the reduction is reported.
      const reduced = mm > 100000, res = iterKleinZoom(reduced ? mm % 10 : mm, w);
      const depths = Array.from({ length: 11 }, (_, k) => iterKleinZoom(k, w));
      return {
        word: wk, hex: hex60(w), decimal: w.toString(), slots: slotsOf(w), m: mm, reducedMod10: reduced,
        result: hex60(res), resultSlots: slotsOf(res), fixed: res === w, hamming: popcount(res ^ w), period: periodOf(w),
        zoomSquaredIsRot12: kleinNestedZoom(kleinNestedZoom(w)) === rotL(w, 12), zoomTenIsIdentity: depths[10] === w,
        rot6MaskIsMask: rotL(M60, 6) === M60, block12: 42 * 64 + 21, block12Hex: `0x${(42 * 64 + 21).toString(16).toUpperCase()}`,
        isWstar: w === WSTAR, wstarHex: hex60(WSTAR), wstarDecimal: WSTAR.toString(),
        hammingByDepth: depths.map((x) => popcount(x ^ w)), fixedAtDepths0to10: depths.every((x) => x === w)
      };
    }

    /* --- the temporary binary cursor --- */
    function cutAt(w, c) { const b = BigInt(6 * (GEN - c)), x = w & M60; return { P: x >> b, F: x & ((1n << b) - 1n), b }; }
    const imposeTemporaryTimeCut = (w, c) => { const t = cutAt(w, c); return [t.P, t.F]; };
    const dissolveTemporaryTimeCut = (c, pair) => (pair[0] << BigInt(6 * (GEN - c))) | pair[1];
    function cursorCutAudit(c = 1, word = 'wstar') {
      const wk = WORDS[word] != null ? word : 'wstar', w = WORDS[wk], cc = Math.max(1, Math.min(9, Math.round(Number(c) || 1)));
      const slots = slotsOf(w);
      const all = Array.from({ length: 9 }, (_, i) => {
        const [Pc, Fc] = imposeTemporaryTimeCut(w, i + 1);
        return { c: i + 1, P: Pc, F: Fc, bits: 6 * (GEN - i - 1), rejoin: dissolveTemporaryTimeCut(i + 1, [Pc, Fc]) === (w & M60) };
      });
      const keys = new Set(all.map((x) => `${x.P}|${x.F}`));
      const growth = all.every((x, i) => i === 0 || (x.P > all[i - 1].P && x.P === 64n * all[i - 1].P + BigInt(slots[GEN - 1 - i])));
      const cur = all[cc - 1];
      return {
        c: cc, word: wk, P: cur.P.toString(), F: cur.F.toString(), futureBits: cur.bits, pastBits: 60 - cur.bits, rejoin: cur.rejoin,
        prefixes: all.map((x) => x.P.toString()), suffixes: all.map((x) => x.F.toString()), allRejoin: all.every((x) => x.rejoin),
        pairwiseDistinct: keys.size === 9, strictlyGrowing: growth, first3: all.slice(0, 3).map((x) => x.P.toString()),
        pBitLen: all.map((x) => x.P.toString(2).length), fBitLen: all.map((x) => (x.F > 0n ? x.F.toString(2).length : 0))
      };
    }

    /* --- the four temporary scaffolds under one bridge --- */
    const SCAFF = ['sphere', 'time', 'radix', 'subject'];
    const SC_X = [-2.7, -0.9, 0.9, 2.7], BRIDGE = [-3.6, 3.6];
    const lamOf = (s) => (SC_X[s] - BRIDGE[0]) / (BRIDGE[1] - BRIDGE[0]);
    const dismantleAt = (l, s) => sm((l - lamOf(s)) / 0.12);
    const gmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
    const gstr = (z) => (z[1] === 0 ? mn(z[0]) : z[0] === 0 ? (z[1] === 1 ? 'i' : '−i') : `${mn(z[0])} + ${mn(z[1])}i`);
    function scaffoldAudit(lam = 1, mode = 'dismantle') {
      const l = cl01(Number(lam)), keep = mode === 'keep';
      const progress = SCAFF.map((_, s) => (keep ? 0 : dismantleAt(l, s)));
      const standing = progress.filter((d) => d < 1).length;
      let core = 0, shell = 0, gEqualsP = true;
      for (let d = 0; d < 4; d++) gEqualsP = gEqualsP && ((d === 0 || d === 3) === ((d >> 1) === (d & 1)));
      for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) { if ([a, b, c].every((d) => d === 0 || d === 3)) core++; else shell++; }
      const lift = [[1, 0]]; for (let k = 1; k <= 4; k++) lift.push(gmul(lift[k - 1], [0, 1]));
      const base = lift.map((z) => gmul(z, z));
      const sphere = cayleyCollapseAudit('r3', 'e1'), time = cursorCutAudit(3, 'wstar'), cyc = cycleAudit(255, 'closed');
      return {
        lambda: l, mode: keep ? 'keep' : 'dismantle', names: SCAFF.slice(), crossAt: SCAFF.map((_, s) => lamOf(s)), progress, standing, dismantled: 4 - standing,
        walkerX: BRIDGE[0] + (BRIDGE[1] - BRIDGE[0]) * l,
        sphere: { wIn: sphere.wIn, wOut: sphere.wOut, absW: sphere.absW, x: sphere.xIn, merged: sphere.foldedEqual, folded: sphere.folded },
        time: { c: 3, P: time.P, allRejoin: time.allRejoin, pairwiseDistinct: time.pairwiseDistinct, first3: time.first3 },
        radix: { core, shell, total: core + shell, coreIsGEqualsP: gEqualsP, coreIs2cubed: core === 8 },
        subject: {
          lift: lift.map(gstr), base: base.map(gstr), at360: gstr(lift[2]), at720: gstr(lift[4]),
          liftSquaresToBase: lift.every((z, k) => { const q = gmul(z, z); return q[0] === base[k][0] && q[1] === base[k][1]; }),
          baseClosedAt360: base[2][0] === 1 && base[2][1] === 0, liftOppositeAt360: lift[2][0] === -1 && lift[2][1] === 0,
          baseDeg: 720 * l, liftDeg: 360 * l, liftFloat: [Math.cos(TWO_PI * l), Math.sin(TWO_PI * l)]
        },
        cycle: { globalSurvivors: cyc.globalSurvivors, localSurvivors: cyc.localSurvivors },
        keptGloballyConsistent: keep ? cyc.globalSurvivors : null
      };
    }
    return {
      R, rstr, rnum, sm, violations, cycleAudit, cayleyCollapseAudit, klein60ZoomAudit, cursorCutAudit, scaffoldAudit,
      kleinNestedZoom, iterKleinZoom, slotsOf, hex60, WORDS, WSTAR, M60, SCAFF, SC_X, BRIDGE, lamOf, dismantleAt, PAIRS, AXES
    };
  })();
  /* EXACT-END */

  /* ---------- state ---------- */
  const KEYS = {
    cchart: ['closed', 'open'], caxis: ['e1', 'e2', 'e34'], cpair: ['r3', 'r2', 'r32'], zword: ['wstar', 'w21', 'wflip'], zmax: ['m1', 'm2', 'm5', 'm10'],
    kview: ['split', 'rejoin', 'all'], smode: ['dismantle', 'keep'], sfocus: ['all', 'sphere', 'time', 'radix', 'subject']
  };
  const DEF = { cchart: 'closed', caxis: 'e1', cpair: 'r3', zword: 'wstar', zmax: 'm5', kview: 'split', smode: 'dismantle', sfocus: 'all' };
  const S = Object.assign({ scene: 'cycle', lens: 'exact', lam: 1 }, DEF);
  const setKey = (k, v) => { S[k] = KEYS[k].includes(v) ? v : DEF[k]; };
  const ZMAX = { m1: 1, m2: 2, m5: 5, m10: 10 };
  const maskAt = (lam) => Math.round(clamp(lam, 0, 1) * 255);
  const cutAtLam = (lam) => 1 + Math.round(clamp(lam, 0, 1) * 8);
  function zoomAt(lam) { const M = ZMAX[S.zmax], mc = clamp(lam, 0, 1) * M, i = Math.min(M, Math.floor(mc + 1e-9)); return { M, mc, i, f: i >= M ? 0 : Math.max(0, mc - i) }; }
  const model = () => {
    const z = zoomAt(S.lam);
    return {
      cycle: EXACT.cycleAudit(maskAt(S.lam), S.cchart), cay: EXACT.cayleyCollapseAudit(S.cpair, S.caxis),
      zoom: Object.assign(EXACT.klein60ZoomAudit(z.i, S.zword), { phase: z.f, mMax: z.M, mContinuous: z.mc }),
      cursor: EXACT.cursorCutAudit(cutAtLam(S.lam), 'wstar'), scaf: EXACT.scaffoldAudit(S.lam, S.smode)
    };
  };

  /* colours, read from the palette at every frame */
  let VM = '';
  const vmCol = () => { const m = TRV.rgb.magenta, v = TRV.rgb.violet; return `rgb(${[0, 1, 2].map((k) => Math.round((m[k] + v[k]) * 127.5)).join(', ')})`; };
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vm: () => VM, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  let NODE_PTS = [];
  const options = {
    canvas: $('cv'), yaw: VIEWS.cycle[0], pitch: VIEWS.cycle[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint(),
    onPick: (ev) => pickNode(ev), onDrag: () => {}
  };
  const sc = kit.solid(stageEl, options);
  if (TRV.still) stageEl.classList.add('still');
  // Wheel zoom: always on the standalone lab; inside a book only with a pinch gesture (ctrl/meta wheel), so the page still scrolls.
  stageEl.addEventListener('wheel', (ev) => {
    if (TRV.still || ev.target.closest('button, a, input, .chip')) return;
    if (TRV.embed && !ev.ctrlKey && !ev.metaKey) return;
    ev.preventDefault();
    sc.cam.zoom = clamp(sc.cam.zoom * Math.exp(-ev.deltaY * 0.0012), 0.6, 2.6);
    paint();
  }, { passive: false });

  /** A click on a node of the cycle flips its label (the camera does not turn); anywhere else the stage orbits. */
  function pickNode(ev) {
    if (S.scene !== 'cycle' || TRV.still || !NODE_PTS.length) return false;
    const k = sc.nearest(ev, NODE_PTS, 16);
    if (k < 0) return false;
    toggleNode(k);
    return true;
  }
  function toggleNode(k) {
    if (TRV.still) return;
    leave();
    clock.set((maskAt(S.lam) ^ (1 << k)) / 255);
  }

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
      for (const r of [l.r, l.r + 10, l.r + 22, l.r + 36]) for (const da of [0, 0.45, -0.45, 0.9, -0.9, 1.4, -1.4, 2.0, -2.0, 2.6, -2.6, PI]) {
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
      placed.push(Object.assign({ key: l.key, text: l.html }, ok));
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
  const pushSpan = (m, lo, hi) => pushBox3(m, [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], Math.max(1e-4, Math.abs(hi[0] - lo[0]) / 2), Math.max(1e-4, Math.abs(hi[1] - lo[1]) / 2), Math.max(1e-4, Math.abs(hi[2] - lo[2]) / 2));
  /** A convex polygon (counter-clockwise from above) extruded from z0 to z1. */
  function pushPrism(m, pts, z0, z1) {
    const b = m.vertices.length, n = pts.length;
    pts.forEach(([x, y]) => m.vertices.push([x, y, z0]));
    pts.forEach(([x, y]) => m.vertices.push([x, y, z1]));
    m.faces.push(Array.from({ length: n }, (_, i) => b + n - 1 - i), Array.from({ length: n }, (_, i) => b + n + i));
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; m.faces.push([b + i, b + j, b + n + j, b + n + i]); }
  }
  const disc = (cx, cy, r, n = 32) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(TAU * i / n), cy + r * Math.sin(TAU * i / n)]);
  /** Boxes grouped by colour role: one keyed polyhedron per role. */
  function roleMeshes() { return { cy: mesh(), mg: mesh(), vi: mesh(), ik: mesh(), dm: mesh(), vm: mesh() }; }
  function drawRoles(prefix, groups, edges) {
    for (const [role, m] of Object.entries(groups)) if (m.faces.length) sc.poly(`${prefix}-${role}`, m, { color: ROLE_COL[role](), edges: role === 'dm' || !edges ? false : P.ink });
  }
  const circlePts = (c, r, n = 72, z = 0) => Array.from({ length: n + 1 }, (_, i) => [c[0] + r * Math.cos(TAU * i / n), c[1] + r * Math.sin(TAU * i / n), z]);
  const tag = (text, cls) => ({ html: text, cls: `raw ${cls}` });
  /** The half of a sphere (or of a flattened dome, zs < 1) on the far side of the camera: an opaque bowl that hides nothing in front. */
  function backBowl(key, c, R, zs, o) {
    const opt = o || {}, { D } = camAxes(), phc = Math.atan2(-D[1], -D[0]);
    sc.surface(key, (th, ph) => [c[0] + R * Math.sin(th) * Math.cos(ph), c[1] + R * Math.sin(th) * Math.sin(ph), c[2] + zs * R * Math.cos(th)],
      { u: [0, PI], v: [phc - PI / 2, phc + PI / 2], nu: opt.nu || 20, nv: opt.nv || 28, color: P.dim, grid: { every: [4, 4], color: P.ink, alpha: 0.2 } });
  }

  /* -- scene 1: the twisted 8-node cycle on a Möbius band, with an enumeration dial under it -- */
  const MOB = { R: 1.0, H: 0.3 }, DIAL = { R: 1.66, z: -0.5 };
  const mob = (u, v) => { const c = Math.cos(u / 2); return [(MOB.R + v * c) * Math.cos(u), (MOB.R + v * c) * Math.sin(u), v * Math.sin(u / 2)]; };
  const nodeU = (i) => TAU * (i + 0.5) / 8;
  const sideV = (b) => (b ? 1 : -1) * 0.62 * MOB.H;
  const dialPt = (l) => { const th = PI / 2 - TAU * 0.94 * clamp(l, 0, 1); return [DIAL.R * Math.cos(th), DIAL.R * Math.sin(th), DIAL.z]; };
  /** The edge i → i + 1 along the band; past the throat (u = 2π) the band's two edges swap, mob(u + 2π, v) = mob(u, −v). */
  function edgePts(i, bits) {
    const u0 = nodeU(i), u1 = i === 7 ? nodeU(0) + TAU : nodeU(i + 1);
    const v0 = sideV(bits[i]), v1 = i === 7 ? -sideV(bits[0]) : sideV(bits[i + 1]);
    return Array.from({ length: 25 }, (_, t) => { const s = t / 24; return mob(u0 + (u1 - u0) * s, v0 + (v1 - v0) * smooth(s)); });
  }
  const cycleAnchor = (lam) => dialPt(lam);
  const cycleFitPts = () => [[-1.95, -1.95, -0.62], [1.95, 1.95, -0.62], [-1.95, 1.95, 0.4], [1.95, -1.95, 0.4], [0, 0, 0.45]];
  function drawCycle(Mx, at) {
    const A = Mx.cycle, G = roleMeshes(), closed = A.chart === 'closed', bits = A.bits, alg = S.lens === 'exact', lm = clamp(S.lam, 0, 1);
    pushPrism(G.dm, disc(0, 0, 1.95, 48), -0.62, -0.56);
    const gap = closed ? 0 : 0.17;
    sc.surface('cy-band', mob, { u: [gap, TAU - gap], v: [-MOB.H, MOB.H], nu: 96, nv: 6, color: P.dim, grid: { every: [12, 3], color: P.ink, alpha: 0.22 } });
    sc.line(Array.from({ length: 97 }, (_, k) => mob(gap + (TAU - 2 * gap) * k / 96, 0)), { color: P.ink, width: 1, alpha: 0.45, dash: [3, 4] });
    const throat = [mob(0, -MOB.H - 0.07), mob(0, MOB.H + 0.07)];
    sc.line(throat, closed ? { color: VM, width: 2.6 } : { color: VM, width: 1.6, dash: [4, 3] });
    NODE_PTS = bits.map((b, i) => mob(nodeU(i), sideV(b)));
    bits.forEach((b, i) => {
      pushBox3(b ? G.mg : G.cy, NODE_PTS[i], 0.065, 0.065, 0.065);
      sc.line([mob(nodeU(i), 0), NODE_PTS[i]], { color: P.ink, width: 1, alpha: 0.5 });
    });
    const viol = new Set(A.violatedEdges);
    for (let i = 0; i < 8; i++) {
      const pts = edgePts(i, bits);
      if (i === 7 && !closed) { sc.line(pts, { color: P.dim, width: 1.2, dash: [3, 4] }); continue; }
      if (viol.has(i)) sc.tube(`cy-seam${i}`, pts, { width: 5, color: P.violet });
      else sc.line(pts, { color: i === 7 ? VM : P.ink, width: 1.7, alpha: 0.85 });
    }
    // the enumeration dial: mask = round(255 λ); the open-chart survivors 0x00 and 0xFF are marked
    sc.line(Array.from({ length: 121 }, (_, k) => dialPt(k / 120)), { color: P.ink, width: 1.2, alpha: 0.55 });
    const nd = Math.max(2, Math.ceil(lm * 80));
    if (lm > 0.004) sc.tube('cy-dial', Array.from({ length: nd + 1 }, (_, k) => dialPt(lm * k / nd)), { width: 3, color: P.cyan });
    A.localBinaries.forEach((m) => sc.bead(dialPt(m / 255), { color: m <= A.mask ? P.cyan : P.dim, r: 4.5, key: `cy-loc${m}` }));
    bits.forEach((b, i) => at(NODE_PTS[i], tag(`f(${i}) = ${b}`, b ? 'c-mg small' : 'c-cy small'), 4));
    at(throat[1], tag(closed ? L('喉道 7→0：f(7) = ¬f(0)', 'throat 7→0: f(7) = ¬f(0)') : L('开图卡：喉道不检查', 'open chart: throat not checked'), 'c-vm small'), 8, [1, -0.6]);
    if (A.violCount) {
      const mid = edgePts(A.violatedEdges[0], bits)[12];
      const parity = A.violCount % 2 ? L('奇数', 'odd') : L('偶数', 'even');
      at(mid, tag(alg ? L(`违背 ${A.violCount} 条边（${parity}）`, `${A.violCount} edge${A.violCount > 1 ? 's' : ''} violated (${parity})`) : L('矛盾缝：0 = 1', 'seam: 0 = 1'), 'c-vi'), 10);
    } else at([0, 0, 0.12], tag(alg ? L('开图卡上自洽', 'consistent on the open chart') : L('临时定义：成立', 'temporary definition: holds'), 'c-cy'), 10, [0, -1]);
    at(dialPt(lm), tag(`mask ${A.hex} = ${A.binary}`, 'c-ik small'), 6, [1, 0.6]);
    at(dialPt(0), tag('0x00', 'c-cy small'), 3, [-1, -0.5]);
    at(dialPt(1), tag('0xFF', 'c-cy small'), 3, [1, -0.5]);
    drawRoles('cycle', G, false);
    return cycleAnchor(S.lam);
  }

  /* -- scene 2: stereographic projection from the south pole along ê, and the fold w ↦ |w| -- */
  function cayleyGeom(A) {
    const e = A.float.axis, f = A.float;
    return {
      e, floorIn: [f.rIn * e[0], f.rIn * e[1], 0], floorOut: [f.rOut * e[0], f.rOut * e[1], 0],
      sphIn: [f.x * e[0], f.x * e[1], f.wIn], sphOut: [f.x * e[0], f.x * e[1], f.wOut]
    };
  }
  const cayLift = (l) => smooth(clamp(l, 0, 1) / 0.42);
  const cayFold = (l) => smooth((clamp(l, 0, 1) - 0.55) / 0.45);
  function cayOutAt(g, l) { const p = v3.lerp(g.floorOut, g.sphOut, cayLift(l)); return [p[0], p[1], p[2] + (Math.abs(g.sphOut[2]) - g.sphOut[2]) * cayFold(l)]; }
  const cayleyAnchor = (lam) => cayOutAt(cayleyGeom(EXACT.cayleyCollapseAudit(S.cpair, S.caxis)), lam);
  function cayleyFitPts() {
    const A = EXACT.cayleyCollapseAudit(S.cpair, S.caxis), e = A.float.axis, t1 = A.float.rOut + 0.35;
    return [[-1.15, -1.15, -1.32], [1.15, 1.15, -1.32], [-1.1, 1.1, 1.05], [1.1, -1.1, 1.05], [t1 * e[0], t1 * e[1], 0], [0, 0, 1.1]];
  }
  function drawCayley(Mx, at) {
    const A = Mx.cay, g = cayleyGeom(A), G = roleMeshes(), l = clamp(S.lam, 0, 1), a = cayLift(l), b = cayFold(l), alg = S.lens === 'exact';
    const e = g.e, n = [-e[1], e[0], 0], t0 = 1.08, t1 = A.float.rOut + 0.35, wS = 0.09;
    pushPrism(G.dm, disc(0, 0, 1.15, 48), -1.32, -1.24);
    // the space line beyond the unit sphere along ê (a slab on the floor)
    pushPrism(G.dm, [[t0, -wS], [t1, -wS], [t1, wS], [t0, wS]].map(([t, s]) => [t * e[0] + s * n[0], t * e[1] + s * n[1]]), -0.07, 0);
    backBowl('ca-bowl', [0, 0, 0], 1, 1, { nu: 24, nv: 32 });
    sc.line(circlePts([0, 0], 1, 128, 0), { color: P.ink, width: 1.6 });
    sc.line(Array.from({ length: 129 }, (_, k) => { const al = TAU * k / 128; return [Math.cos(al) * e[0], Math.cos(al) * e[1], Math.sin(al)]; }), { color: P.ink, width: 1, alpha: 0.45, dash: [4, 3] });
    sc.line([[-1.1 * e[0], -1.1 * e[1], 0.004], [t1 * e[0], t1 * e[1], 0.004]], { color: P.ink, width: 1.4, alpha: 0.8 });
    const SP = [0, 0, -1];
    sc.bead(SP, { color: P.ink, r: 4, key: 'ca-pole' });
    sc.line([SP, A.float.rIn < 1 ? g.sphIn : g.floorIn], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.6 });
    sc.line([SP, A.float.rOut < 1 ? g.sphOut : g.floorOut], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.6 });
    pushBox3(G.cy, g.floorIn, 0.045, 0.045, 0.045);
    pushBox3(G.mg, g.floorOut, 0.045, 0.045, 0.045);
    const pin = v3.lerp(g.floorIn, g.sphIn, a), pout = cayOutAt(g, l), merged = b > 0.999, foot = [g.sphIn[0], g.sphIn[1], 0];
    if (a > 0.98) sc.line([[foot[0], foot[1], g.sphOut[2]], g.sphIn], { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.75 });
    sc.bead(foot, { color: P.ink, r: 3, key: 'ca-foot' });
    if (b > 0.02) sc.ring(g.sphOut, { color: P.magenta, r: 6, key: 'ca-ghost' });
    sc.bead(pin, { color: merged ? P.violet : P.cyan, r: merged ? 7 : 5.5, key: 'ca-in' });
    if (!merged) sc.bead(pout, { color: P.magenta, r: 5.5, key: 'ca-out' });
    const nm = (inside) => (alg ? `r = ${inside ? A.rIn : A.rOut}` : inside ? L(`球内 r = ${A.rIn}`, `inside r = ${A.rIn}`) : L(`球外 r = ${A.rOut}`, `outside r = ${A.rOut}`));
    at(g.floorIn, tag(nm(true), 'c-cy small'), 6, [0, 1]);
    at(g.floorOut, tag(nm(false), 'c-mg small'), 7, [0.4, 1]);
    if (a > 0.5) {
      const top = merged ? (alg ? `|Φ| = ${A.folded} ∈ 𝓔<span class="ix">1/8</span>` : L('同一点：无内无外', 'one point: no inside, no outside')) : `w = +${A.wIn}`;
      at(pin, tag(top, merged ? 'c-vi' : 'c-cy'), 10, [0.5, -1]);
      if (!merged) at(pout, tag(alg ? `w = ${A.wOut}` : L(`w = ${A.wOut}（临时符号 −）`, `w = ${A.wOut} (temporary sign −)`), 'c-mg'), 9, [0.5, 1]);
      at(foot, tag(`x∥ = ${A.xIn}`, 'c-ik small'), 5, [1, 0.4]);
    }
    at([n[0], n[1], 0], tag(alg ? L('赤道 w = 0 ⇔ |u| = 1', 'equator w = 0 ⇔ |u| = 1') : L('临时的球壁', 'the temporary sphere wall'), 'c-ik small'), 4, [0, 1]);
    at(SP, tag(L('南极 w = −1', 'south pole w = −1'), 'c-ik small'), 3, [0, 1]);
    drawRoles('cayley', G, false);
    return cayOutAt(g, S.lam);
  }

  /* -- scene 3: the hexagonal Klein ladder of ten generations, the violet throat and a depth gauge -- */
  const ZL = { z0: -1.02, dz: 0.235, r0: 0.86, rho: 0.9, gx: 1.32 };
  const zLev = (s) => ZL.z0 + ZL.dz * s, rLev = (s) => ZL.r0 * Math.pow(ZL.rho, s);
  const bitPos = (s, j) => { const a = TAU * j / 6 + s * PI / 6, r = rLev(s); return [r * Math.cos(a), r * Math.sin(a), zLev(s)]; };
  const qbez = (p0, pc, p1, t) => [0, 1, 2].map((k) => (1 - t) * (1 - t) * p0[k] + 2 * t * (1 - t) * pc[k] + t * t * p1[k]);
  const throatCtl = (j) => [-1.5 + 0.12 * Math.cos(TAU * j / 6), 0.12 * Math.sin(TAU * j / 6), (zLev(9) + zLev(0)) / 2];
  const gaugePt = (l) => [ZL.gx, 0, zLev(0) + (zLev(9) - zLev(0)) * clamp(l, 0, 1)];
  const zoomAnchor = (lam) => gaugePt(lam);
  const zoomFitPts = () => [[-1.62, -0.95, zLev(0) - 0.26], [1.45, 0.95, zLev(9) + 0.22], [-0.95, 0.95, zLev(9) + 0.22], [0.95, -0.95, zLev(0) - 0.26]];
  const wordRole = (v) => (v === 21 ? 'cy' : v === 42 ? 'mg' : 'ik');
  function drawZoom(Mx, at) {
    const A = Mx.zoom, G = roleMeshes(), z = zoomAt(S.lam), word = EXACT.WORDS[S.zword], alg = S.lens === 'exact';
    const start = EXACT.iterKleinZoom(z.i, word), slots = EXACT.slotsOf(start), f = z.f;
    pushPrism(G.dm, disc(0, 0, 1.12, 48), zLev(0) - 0.24, zLev(0) - 0.17);
    pushSpan(G.dm, [ZL.gx - 0.07, -0.07, zLev(0) - 0.24], [ZL.gx + 0.07, 0.07, zLev(0) - 0.12]);
    sc.line([[0, 0, zLev(0) - 0.15], [0, 0, zLev(9) + 0.1]], { color: P.ink, width: 1, dash: [4, 4], alpha: 0.5 });
    for (let k = 0; k < 10; k++) sc.line(Array.from({ length: 7 }, (_, j) => bitPos(k, j % 6)), { color: P.ink, width: 1, alpha: 0.32 });
    const t0 = [-rLev(9) - 0.04, 0, zLev(9)], t1 = [-rLev(0) - 0.04, 0, zLev(0)], tc = [-1.55, 0, (zLev(9) + zLev(0)) / 2];
    sc.tube('zm-throat', Array.from({ length: 41 }, (_, t) => qbez(t0, tc, t1, t / 40)), { width: 3.4, color: P.violet });
    const ON = 0.05, OFF = 0.02, g = smooth(f / 0.5), h = smooth((f - 0.5) / 0.5);
    for (let k = 0; k < 10; k++) {
      const src = (k + 9) % 10;
      for (let j = 0; j < 6; j++) {
        let pos, val, bit, size;
        if (f <= 0) { val = slots[k]; bit = (val >> j) & 1; pos = bitPos(k, j); size = bit ? ON : OFF; }
        else if (f < 0.5) {
          val = slots[src]; bit = (val >> j) & 1; size = bit ? ON : OFF;
          pos = k === 0 ? qbez(bitPos(9, j), throatCtl(j), bitPos(10, j).map((c, q) => (q === 2 ? zLev(0) : bitPos(0, j)[q])), g) : bitPos(k - 1 + g, j);
        } else {
          const v0 = slots[src], b0 = (v0 >> j) & 1;
          val = h < 0.5 ? v0 : v0 ^ 63; bit = h < 0.5 ? b0 : 1 - b0;
          size = b0 ? ON + (OFF - ON) * h : OFF + (ON - OFF) * h; pos = bitPos(k, j);
        }
        pushBox3(bit ? G[wordRole(val)] : G.dm, pos, size, size, size);
      }
    }
    // depth gauge: λ = m / mMax
    sc.line([gaugePt(0), gaugePt(1)], { color: P.ink, width: 1.4, alpha: 0.8 });
    for (let m = 0; m <= z.M; m++) sc.bead(gaugePt(m / z.M), { color: m <= z.i ? P.cyan : P.dim, r: 3.5, key: `zm-g${m}` });
    at(gaugePt(0), tag('m = 0', 'c-ik small'), 3, [1, 0.3]);
    at(gaugePt(1), tag(`m = ${z.M}`, 'c-ik small'), 3, [1, -0.3]);
    at(gaugePt(z.i / z.M), tag(alg ? `z${sup(z.i)}(w) ${A.fixed ? '=' : '≠'} w` : (A.fixed ? L('与原字相同', 'matches initial word') : L('与原字不同', 'differs from initial word')), A.fixed ? 'c-cy' : 'c-vi'), 9, [1, 0]);
    const wl = { wstar: 'W*', w21: '21¹⁰', wflip: 'W* ⊕ 1' }[S.zword];
    at([0, 0, zLev(9) + 0.1], tag(alg ? `${wl} = ${A.hex}` : L(`${wl}：没有外部时钟`, `${wl}: no external clock`), 'c-vi'), 10, [0, -1]);
    at(bitPos(0, 3), tag(`k = 0: ${slots[0]}`, `${wordRole(slots[0]) === 'cy' ? 'c-cy' : wordRole(slots[0]) === 'mg' ? 'c-mg' : 'c-ik'} small`), 5);
    at(bitPos(9, 3), tag(`k = 9: ${slots[9]}`, `${wordRole(slots[9]) === 'cy' ? 'c-cy' : wordRole(slots[9]) === 'mg' ? 'c-mg' : 'c-ik'} small`), 5);
    at(qbez(t0, tc, t1, 0.5), tag(alg ? L('穿喉：⊕ M₆₀', 'throat: ⊕ M₆₀') : L('穿喉翻转手性', 'throat flips chirality'), 'c-vi small'), 7, [-1, 0]);
    drawRoles('zoom', G, false);
    return zoomAnchor(S.lam);
  }

  /* -- scene 4: the 60-bit word as ten slots of six bits, cut by the temporary cursor -- */
  const KX = (k) => (4.5 - k) * 0.44;
  const cursorCont = (lam) => 1 + 8 * clamp(lam, 0, 1);
  const bladeX = (cc) => KX(9.5 - cc);
  const kOpen = () => (S.kview === 'rejoin' ? 0 : 1);
  const slotShift = (k, c) => (k >= 10 - c ? -1 : 1) * 0.2 * kOpen();
  const bladeH = () => (S.kview === 'rejoin' ? 0.12 : 0.72);
  const cursorAnchor = (lam) => [bladeX(cursorCont(lam)), 0, bladeH() + 0.08];
  const cursorFitPts = () => [[KX(9) - 0.72, -0.5, -0.14], [KX(0) + 0.72, 0.5, -0.14], [KX(9) - 0.72, 0.5, 0.95], [KX(0) + 0.72, -0.5, 0.95]];
  function drawCursor(Mx, at) {
    const A = Mx.cursor, G = roleMeshes(), c = A.c, cc = cursorCont(S.lam), slots = EXACT.slotsOf(EXACT.WSTAR), alg = S.lens === 'exact';
    pushPrism(G.dm, [[KX(9) - 0.6, -0.42], [KX(0) + 0.6, -0.42], [KX(0) + 0.6, 0.42], [KX(9) - 0.6, 0.42]], -0.15, -0.09);
    for (let k = 0; k < 10; k++) {
      const x = KX(k) + slotShift(k, c), past = k >= 10 - c;
      pushSpan(G.dm, [x - 0.19, -0.28, -0.09], [x + 0.19, 0.28, -0.02]);
      for (let j = 0; j < 6; j++) {
        const bit = (slots[k] >> j) & 1, pos = [x + ((j % 2) - 0.5) * 0.17, (Math.floor(j / 2) - 1) * 0.16, 0.05];
        if (bit) pushBox3(past ? G.cy : G.mg, pos, 0.055, 0.055, 0.055); else pushBox3(G.dm, pos, 0.024, 0.024, 0.024);
      }
      at([x, 0.3, -0.02], tag(String(slots[k]), past ? 'c-cy small' : 'c-mg small'), 1, [0, -1], true);
    }
    const xb = bladeX(cc), hb = bladeH();
    pushSpan(G.vi, [xb - 0.018, -0.4, -0.02], [xb + 0.018, 0.4, hb]);
    if (S.kview === 'all') for (let q = 1; q <= 9; q++) if (q !== c) {
      const x = bladeX(q);
      sc.line([[x, 0.36, -0.02], [x, 0.36, 0.5]], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.55 });
      at([x, 0.36, 0.5], tag(`P${sub(q)} = ${grp(A.prefixes[q - 1])}`, 'c-dm small'), 2, [0, -1], true);
    }
    const xp = (KX(9) + KX(10 - c)) / 2 + slotShift(9, c), xf = (KX(9 - c) + KX(0)) / 2 + slotShift(0, c);
    at([xp, -0.3, 0.1], tag(`${alg ? '' : L('过去 ', 'past ')}P${sub(c)} = ${grp(A.P)}`, 'c-cy'), 9, [0, 1]);
    at([xf, -0.3, 0.1], tag(`${alg ? '' : L('未来 ', 'future ')}F${sub(c)} = ${grp(A.F)}`, 'c-mg small'), 7, [0, 1]);
    at([xb, 0, hb], tag(S.kview === 'rejoin' ? `P${sub(c)}·2^${A.futureBits} + F${sub(c)} = W* ${A.rejoin ? '✓' : '✗'}` : alg ? `c = ${c} · 2^${A.futureBits}` : L('临时的“现在”', 'the temporary “now”'), 'c-vi'), 8, [0, -1]);
    drawRoles('cursor', G, false);
    return cursorAnchor(S.lam);
  }

  /* -- scene 5: four temporary binary scaffolds under one bridge -- */
  const SCX = EXACT.SC_X, BR = EXACT.BRIDGE;
  const archPt = (l) => { const t = clamp(l, 0, 1); return [BR[0] + (BR[1] - BR[0]) * t, 0, 1.0 + 0.38 * Math.sin(PI * t)]; };
  const scaffoldAnchor = (lam) => archPt(lam);
  function scaffoldFitPts() {
    const s = EXACT.SCAFF.indexOf(S.sfocus);
    if (s < 0) return [[BR[0] - 0.1, -0.8, -0.8], [BR[1] + 0.1, 0.8, -0.8], [BR[0] - 0.1, 0, 1.45], [BR[1] + 0.1, 0, 1.45]];
    const x = SCX[s];
    return [[x - 0.85, -0.8, -0.8], [x + 0.85, 0.8, -0.8], [x - 0.85, 0.8, 0.95], [x + 0.85, -0.8, 0.95]];
  }
  function drawScaffold(Mx, at) {
    const A = Mx.scaf, G = roleMeshes(), d = A.progress, keep = A.mode === 'keep', alg = S.lens === 'exact', l = clamp(S.lam, 0, 1);
    SCX.forEach((x) => pushPrism(G.dm, disc(x, 0, 0.74, 36), -0.78, -0.72));
    sc.tube('sf-bridge', Array.from({ length: 73 }, (_, k) => archPt(k / 72)), { width: 3, color: P.ink });
    for (const t of [0, 1]) { const p = archPt(t); pushSpan(G.ik, [p[0] - 0.05, -0.05, -0.78], [p[0] + 0.05, 0.05, p[2]]); }
    const done = (s) => d[s] > 0.999;
    // 1. inside / outside: the dome is the scaffold; the two points merge on (4/5, 3/5) as it comes down
    {
      const cx = SCX[0], R0 = 0.5, dd = d[0], xin = cx + 0.6 * R0, zin = 0.8 * R0, zout = -0.8 * R0 + 1.6 * R0 * dd;
      sc.line(circlePts([cx, 0], R0, 72, 0), { color: P.ink, width: 1.2, alpha: 0.7 });
      if (1 - dd > 0.03) backBowl('sf-dome', [cx, 0, 0], R0, 1 - dd, { nu: 14, nv: 20 });
      pushPrism(G.dm, disc(cx, 0, 0.1, 18), -0.72, -0.52);
      sc.bead([xin, 0, zin], { color: done(0) ? P.violet : P.cyan, r: done(0) ? 6.5 : 5, key: 'sf-in' });
      if (!done(0)) sc.bead([xin, 0, zout], { color: P.magenta, r: 5, key: 'sf-out' });
      at([cx, 0, -0.72], tag(alg ? `w = ±${A.sphere.absW} → |w| = ${A.sphere.absW}` : L('内 ／ 外', 'inside / outside'), 'c-ik small'), 6, [0, 1]);
    }
    // 2. past / future: the blade between slot 7 and slot 6 of W*; the two halves rejoin as it comes down
    {
      const cx = SCX[1], dd = d[1], c = 3, gap = 0.1 * (1 - dd), slots = EXACT.slotsOf(EXACT.WSTAR), yb = (4.5 - 6.5) * 0.13;
      for (let k = 0; k < 10; k++) {
        const past = k >= 10 - c, y = (4.5 - k) * 0.13 + (past ? -gap : gap), hgt = 0.08 + 0.004 * slots[k];
        pushSpan(dd < 0.5 ? (past ? G.cy : G.mg) : G.ik, [cx - 0.05, y - 0.05, -0.72], [cx + 0.05, y + 0.05, -0.72 + 0.3 + hgt]);
      }
      if (1 - dd > 0.03) pushSpan(G.vi, [cx - 0.22, yb - 0.015, -0.72], [cx + 0.22, yb + 0.015, -0.72 + 0.75 * (1 - dd)]);
      at([cx, 0, -0.72], tag(alg ? `P₃·2⁴² + F₃ = W*` : L('过去 ／ 未来', 'past / future'), 'c-ik small'), 6, [0, 1]);
    }
    // 3. binary 2³ core / quaternary 4³ shell: two colours, one lattice
    {
      const cx = SCX[2], dd = d[2], sp = 0.15 + 0.05 * (1 - dd);
      for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) {
        const core = [a, b, c].every((q) => q === 0 || q === 3), pos = [cx + (a - 1.5) * sp, (b - 1.5) * sp, -0.5 + c * sp];
        pushBox3(dd < 0.5 ? (core ? G.cy : G.mg) : G.ik, pos, core ? 0.05 : 0.034, core ? 0.05 : 0.034, core ? 0.05 : 0.034);
      }
      at([cx, 0, -0.72], tag(alg ? `${A.radix.core} + ${A.radix.shell} = ${A.radix.total}` : L('二进制核 ／ 四进制壳', 'binary core / quaternary shell'), 'c-ik small'), 6, [0, 1]);
    }
    // 4. subject / object: the two sheets of the squaring cover; the lift reaches −1 at 360° and +1 at 720°
    {
      const cx = SCX[3], dd = d[3], Rs = 0.45, hz = 0.3, zb = -0.45;
      const cover = (ph) => [cx + Rs * Math.cos(ph), Rs * Math.sin(ph), hz * Math.cos(ph / 2)];
      pushPrism(G.dm, disc(cx, 0, 0.12, 18), -0.72, zb - 0.02);
      sc.line(circlePts([cx, 0], Rs, 72, zb), { color: P.ink, width: 1, alpha: 0.6 });
      sc.tube('sf-sub-a', Array.from({ length: 49 }, (_, k) => cover(-PI + TAU * k / 48)), { width: 3.2, color: dd < 0.5 ? P.cyan : P.ink });
      sc.tube('sf-sub-b', Array.from({ length: 49 }, (_, k) => cover(PI + TAU * k / 48)), { width: 3.2, color: dd < 0.5 ? P.magenta : P.ink });
      if (1 - dd > 0.03) sc.tube('sf-sub-blade', circlePts([cx, 0], Rs + 0.06, 72, 0), { width: 0.6 + 3.4 * (1 - dd), color: P.violet });
      const ph = 4 * PI * l, lp = cover(ph), bp = [cx + Rs * Math.cos(ph), Rs * Math.sin(ph), zb];
      sc.line([bp, lp], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.7 });
      sc.bead(bp, { color: P.ink, r: 3, key: 'sf-base' });
      sc.bead(lp, { color: P.ink, r: 5.5, key: 'sf-lift' });
      at(lp, tag(`${fix(720 * l, 0)}° → ${A.subject.liftFloat[0] >= 0 ? '+' : '−'}`, 'c-ik small'), 5);
      at([cx, 0, -0.72], tag(alg ? `360° ↦ ${A.subject.at360} · 720° ↦ ${A.subject.at720}` : L('主体 ／ 客体', 'subject / object'), 'c-ik small'), 6, [0, 1]);
    }
    SCX.forEach((x, s) => { if (done(s)) at([x, 0, 0.62], tag(L('已拆', 'dismantled'), 'c-vi small'), 4, [0, -1]); });
    if (keep) at(archPt(1), tag(alg ? L('永久保留：全局自洽 0 / 256', 'kept: 0 / 256 globally consistent') : L('永久保留：喉道处 0 = 1', 'kept: 0 = 1 at the throat'), 'c-vi'), 9, [-0.6, -1]);
    else at(archPt(l), tag(L(`立着 ${A.standing} / 4`, `${A.standing} / 4 standing`), 'c-ik small'), 7, [0, -1]);
    drawRoles('scaffold', G, false);
    return scaffoldAnchor(S.lam);
  }

  const FITS = { cycle: cycleFitPts, cayley: cayleyFitPts, zoom: zoomFitPts, cursor: cursorFitPts, scaffold: scaffoldFitPts };
  function fitTo(area, W, H) {
    const { R, U } = camAxes();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of FITS[S.scene]()) { const x = v3.dot(p, R), y = v3.dot(p, U); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const px = 0.04 * (x1 - x0), py = 0.04 * (y1 - y0);
    const unit = Math.max(16, Math.min(area.w / (x1 - x0 + 2 * px), area.h / (y1 - y0 + 2 * py)));
    const u = unit * (sc.cam.zoom || 1);
    options.radius = unit / Math.max(1, Math.min(W, H));
    options.cx = (area.x + area.w / 2 - u * (x0 + x1) / 2) / Math.max(1, W);
    options.cy = (area.y + area.h / 2 + u * (y0 + y1) / 2) / Math.max(1, H);
    return unit;
  }
  function sceneCentre() { const pts = FITS[S.scene](); return v3.scale(pts.reduce((s, p) => v3.add(s, p), [0, 0, 0]), 1 / pts.length); }

  let FRAME = null, dragging = null;
  const DRAW = { cycle: drawCycle, cayley: drawCayley, zoom: drawZoom, cursor: drawCursor, scaffold: drawScaffold };
  const ANCHOR = { cycle: cycleAnchor, cayley: cayleyAnchor, zoom: zoomAnchor, cursor: cursorAnchor, scaffold: scaffoldAnchor };
  function drawStage(Mx) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight, thumb = TRV.thumbMode;
    const huds = thumb ? [] : hudBoxes();
    const area = thumb ? { x: 24, y: 24, w: W - 48, h: H - 48 } : safeRect(W, H, huds);
    if (!dragging) fitTo(area, W, H);
    OBST = huds.slice(); BOUNDS = { x: 6, y: 6, w: W - 12, h: H - 12 }; LB = [];
    NODE_PTS = [];
    const tags = [];
    const at = (p, t, pri, dir, near) => { if (!thumb) tags.push({ p, html: t.html, cls: t.cls, pri: pri || 0, dir, near }); };
    sc.begin();
    const anchor = DRAW[S.scene](Mx, at);
    sc.end();
    const hq = anchor && !thumb ? sc.p(anchor) : null;
    const onStage = !!hq && hq[0] >= 0 && hq[1] >= 0 && hq[0] <= W && hq[1] <= H;
    if (onStage) OBST.push({ x: hq[0] - 18, y: hq[1] - 18, w: 36, h: 36 });
    placeHandle(onStage ? hq : null);
    if (!thumb) {
      const cen = sc.p(sceneCentre());
      tags.forEach((t, k) => {
        const q = sc.p(t.p), dir = t.dir ? [t.dir[0], t.dir[1]] : [q[0] - cen[0] || 0.01, q[1] - cen[1] || -1];
        LB.push({ key: `t${k}`, q, html: t.html, cls: t.cls, pri: t.pri, dir, r: t.near ? 6 : 10 });
      });
      placeLabels();
    } else PLACED = [];
    FRAME = { W, H, area, handle: onStage ? { x: hq[0], y: hq[1] } : null, unit: sc.unit, cx: sc.cx, cy: sc.cy };
    stageEl.dataset.scene = S.scene; stageEl.dataset.lambda = fmtProg(S.lam);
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
  /** λ on the scene path nearest to a stage point; the cycle has exactly 256 positions (mask = 255 λ). */
  function valueAtPoint(x, y) {
    const N = S.scene === 'cycle' ? 255 : 200, distanceTolerance = 1e-9;
    let best = S.lam, bd = Infinity;
    for (let k = 0; k <= N; k++) {
      const candidate = k / N, a = anchorAt(candidate);
      if (!a) continue;
      const q = sc.p(a), dd = Math.hypot(q[0] - x, q[1] - y);
      if (dd < bd - distanceTolerance || (Math.abs(dd - bd) <= distanceTolerance && Math.abs(candidate - S.lam) < Math.abs(best - S.lam))) { bd = dd; best = candidate; }
    }
    return best;
  }
  const quant = (l) => (S.scene === 'cycle' ? Math.round(l * 255) / 255 : Math.round(l * 200) / 200);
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
    else clock.set(quant(valueAtPoint(px + dragging.offsetX, py + dragging.offsetY)));
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, endDrag);
  handle.addEventListener('keydown', (ev) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(ev.key)) return;
    ev.preventDefault(); ev.stopPropagation(); leave();
    const k = ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1;
    if (S.scene === 'cycle') clock.set(clamp(maskAt(S.lam) + k, 0, 255) / 255);
    else if (S.scene === 'cursor') clock.set(clamp(cutAtLam(S.lam) - 1 + k, 0, 8) / 8);
    else clock.set(clamp(Math.round((S.lam + 0.02 * k) * 100) / 100, 0, 1));
  });

  /* ---------- HUD, legend, readouts ---------- */
  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fix(v, 3) : two;
  };
  const ok = (b) => (b ? '✓' : '✗');
  const WORD_LABEL = { wstar: 'W*', w21: '21¹⁰', wflip: 'W* ⊕ 1' };
  const SCAFF_NAME = () => ({ sphere: L('内外', 'in/out'), time: L('今昔', 'past/future'), radix: L('数基', 'radix'), subject: L('主客', 'subject/object') });
  const LEGENDS = {
    cycle: () => [['cy', L('标签 0', 'label 0')], ['mg', L('标签 1', 'label 1')], ['vi', L('矛盾缝（违背的边）', 'seam (violated edges)')], ['vm', L('喉道', 'throat')], ['dm', L('莫比乌斯带', 'Möbius band')]],
    cayley: () => [['cy', S.lens === 'exact' ? `r = ${EXACT.cayleyCollapseAudit(S.cpair, S.caxis).rIn}` : L('球内', 'inside')], ['mg', S.lens === 'exact' ? `r = ${EXACT.cayleyCollapseAudit(S.cpair, S.caxis).rOut}` : L('球外', 'outside')], ['vi', L('合一的点', 'merged point')], ['dm', L('单位球的远半边', 'far half of the unit sphere')]],
    zoom: () => [['cy', L('层 = 21', 'layer = 21')], ['mg', L('层 = 42', 'layer = 42')], ['ik', L('其他值', 'other value')], ['vi', L('喉道', 'throat')], ['dm', L('比特 0', 'bit 0')]],
    cursor: () => [['cy', L('过去 P', 'past P')], ['mg', L('未来 F', 'future F')], ['vi', L('临时游标', 'temporary cursor')], ['dm', L('比特 0', 'bit 0')]],
    scaffold: () => [['cy', L('0 · 内 · 过去 · 核 · 主体', '0 · in · past · core · subject')], ['mg', L('1 · 外 · 未来 · 壳 · 客体', '1 · out · future · shell · object')], ['vi', L('临时二元刀', 'temporary binary blade')], ['ik', L('拆后合一', 'one after dismantling')]]
  };
  function hudText(Mx) {
    const alg = S.lens === 'exact', lt = fmtProg(S.lam);
    let big = '', subT = '';
    if (S.scene === 'cycle') {
      const A = Mx.cycle;
      big = alg ? L('扭转 8 节点环：256 种二元赋值', 'The twisted 8-node cycle: 256 binary assignments') : L('全局二元结构在喉道处短路', 'A global binary structure short-circuits at the throat');
      subT = `mask ${A.hex} = ${A.binary} · ${A.chart === 'closed' ? L('闭环', 'closed') : L('开图卡', 'open chart')} · ${L('违背', 'violated')} ${A.violCount} · ${L('全局', 'global')} ${A.globalSurvivors}/256 · ${L('局部', 'local')} {${A.localBinaries.join(', ')}}`;
    } else if (S.scene === 'cayley') {
      const A = Mx.cay;
      big = alg ? L('凯莱径向坍缩：沿 ê 的南极球极投影', 'The Cayley radial collapse: stereographic projection along ê') : L('撤去正负号，球内与球外是同一点', 'Without the sign, inside and outside are one point');
      subT = `r = ${A.rIn} ↦ (${A.wIn}, ${A.xIn}) · r = ${A.rOut} ↦ (${A.wOut}, ${A.xOut}) · |w| = ${A.absW} · ${A.folded}`;
    } else if (S.scene === 'zoom') {
      const A = Mx.zoom;
      big = alg ? `iterKleinZoom(m, ${WORD_LABEL[A.word]}) · m = ${A.m}` : L('穿喉变焦：与原字比较', 'Throat zoom: comparison with the initial word');
      subT = `${A.hex} · z${sup(A.m)}(w) ${A.fixed ? '=' : '≠'} w · ${L('周期', 'period')} ${A.period} · z² = rot₁₂ ${ok(A.zoomSquaredIsRot12)}`;
    } else if (S.scene === 'cursor') {
      const A = Mx.cursor;
      big = alg ? `cutDepth c = ${A.c}: (P${sub(A.c)}, F${sub(A.c)})` : L('时间是一把滑动的临时游标', 'Time is a sliding temporary cursor');
      subT = `P${sub(A.c)} = ${grp(A.P)} · F${sub(A.c)} = ${grp(A.F)} · P·2^${A.futureBits} + F = W* ${ok(A.rejoin)} · 9/9 ${L('互异', 'distinct')} ${ok(A.pairwiseDistinct)}`;
    } else {
      const A = Mx.scaf, nm = SCAFF_NAME();
      big = alg ? L(`四座脚手架：立着 ${A.standing} / 4`, `Four scaffolds: ${A.standing} / 4 standing`) : L('用时架桥，过河即拆', 'Erect when needed, dismantle once crossed');
      subT = `${A.names.map((n, s) => `${nm[n]} ${A.progress[s] > 0.999 ? '✓' : fix(A.progress[s], 2)}`).join(' · ')}${A.mode === 'keep' ? L(' · 永久保留：0/256', ' · kept: 0/256') : ''}`;
    }
    if (S.lam < 1) subT += ` · λ = ${lt}`;
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = subT;
    $('legend').innerHTML = LEGENDS[S.scene]().map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  function gridCells(cells) {
    $('orbitGrid').innerHTML = cells.map((c) => `<span class="b ${c.cls || 'dm'}${c.on ? ' on' : ''}${c.sel ? ' sel' : ''}${c.off ? ' off' : ''}" title="${c.title || ''}">${c.t}</span>`).join('');
  }
  function syncBits(A) {
    const seamStarts = new Set(A.violatedEdges);
    document.querySelectorAll('#cbitChips [data-cbit]').forEach((b) => {
      const i = Number(b.dataset.cbit), v = String(A.bits[i]);
      if (b.dataset.v !== v) b.dataset.v = v;
      b.textContent = `${i}:${v}`;
      b.classList.toggle('seam', seamStarts.has(i) || seamStarts.has((i + 7) % 8));
    });
  }
  function drawText(Mx) {
    const sn = S.scene, C = Mx.cycle, Y = Mx.cay, Z = Mx.zoom, K = Mx.cursor, F = Mx.scaf, nm = SCAFF_NAME();
    syncBits(C);
    $('roCycle').innerHTML = `mask ${C.hex} = ${C.binary} · ${L('违背的边', 'violated edges')} ${C.violatedEdges.length ? C.violatedEdges.map((i) => `${i}→${(i + 1) % 8}`).join(', ') : '—'} (${C.violCount}) · ${L('闭环全局存活', 'global on the closed cycle')} ${C.globalSurvivors}/256 · ${L('开图卡存活', 'open chart')} {${C.localBinaries.join(', ')}} = ${C.localSurvivors}/256 · ${L('闭环违背 1, 3, 5, 7 条', 'closed: 1, 3, 5, 7 violated')}: ${[1, 3, 5, 7].map((k) => C.histClosed[k]).join(', ')} · ${L('恒为奇数', 'always odd')} ${ok(C.closedViolationsAlwaysOdd)} (NUM)`;
    $('roCayley').innerHTML = `ê = ${Y.axisStr} · w(${Y.rIn}) = ${Y.wIn}, w(${Y.rOut}) = ${Y.wOut} · x∥ = ${Y.xIn} = ${Y.xOut} · w² + x∥² = 1 ${ok(Y.unitIn && Y.unitOut)} · Φ = ${Y.phiIn}, ${Y.phiOut} · |Φ| = ${Y.folded} ${ok(Y.foldedEqual)} · ${L('腰面反射', 'waist reflection')} ${ok(Y.waistReflection)} (NUM)`;
    $('roZoom').innerHTML = `${WORD_LABEL[Z.word]} = ${Z.hex} = ${grp(Z.decimal)} · m = ${Z.m}: ${Z.result} ${Z.fixed ? '= w ✓' : `≠ w (${L('汉明距离', 'Hamming')} ${Z.hamming})`} · ${L('周期', 'period')} ${Z.period} · z² = rot₁₂ ${ok(Z.zoomSquaredIsRot12)} · z¹⁰ = id ${ok(Z.zoomTenIsIdentity)} · 42·64 + 21 = ${Z.block12} = ${Z.block12Hex}${Z.phase > 0 ? ` · ${L('过渡', 'transition')} ≈ ${fix(Z.phase, 2)} (MODEL)` : ''}`;
    $('roCursor').innerHTML = `c = ${K.c}: P = ${grp(K.P)}, F = ${grp(K.F)} · ${L('过去', 'past')} ${K.pastBits} ${L('位', 'bits')} · ${L('未来', 'future')} ${K.futureBits} ${L('位', 'bits')} · P₁..P₉ = ${K.prefixes.map(grp).join(', ')} · ${L('严格递增', 'strictly growing')} ${ok(K.strictlyGrowing)} · ${L('两两互异', 'pairwise distinct')} ${ok(K.pairwiseDistinct)} · ${L('拼回', 'rejoin')} 9/9 ${ok(K.allRejoin)} (NUM)`;
    $('roScaffold').innerHTML = `${F.names.map((n, s) => `${nm[n]} ${fix(F.progress[s], 2)}`).join(' · ')} (MODEL ≈) · ${L('立着', 'standing')} ${F.standing}/4 · ${F.radix.core} + ${F.radix.shell} = ${F.radix.total} (d = 2g + p ∈ {0, 3} ⇔ g = p ${ok(F.radix.coreIsGEqualsP)}) · ${L('提升', 'lift')} ${F.subject.lift.join(' → ')}${L('，', ', ')}${L('平方', 'squares')} ${F.subject.base.join(' → ')} · 360° ↦ ${F.subject.at360} · 720° ↦ ${F.subject.at720} (NUM)`;
    let key = '', keySub = '', gl = '', gt = '';
    if (sn === 'cycle') {
      key = C.chart === 'closed' ? `${C.globalSurvivors} / 256` : `{${C.localBinaries.join(', ')}}`; keySub = ` · ${L('违背', 'violated')} ${C.violCount}`;
      gl = L('八个节点的标签 f(i)', 'Labels f(i) of the eight nodes'); gt = `${C.binary} (${L('高位在左', 'high bit left')})`;
      gridCells(C.bits.map((b, i) => ({ t: `${i}:${b}`, cls: b ? 'mg' : 'cy', on: true, sel: C.violatedEdges.includes(i), title: `f(${i})` })));
    } else if (sn === 'cayley') {
      key = `|w| = ${Y.absW}`; keySub = ` · x∥ = ${Y.xIn}`;
      gl = L('倒数对的凯莱坐标', 'Cayley coordinates of the reciprocal pair'); gt = `${Y.folded}`;
      gridCells([{ t: `+${Y.wIn}`, cls: 'cy', on: true, title: `w(${Y.rIn})` }, { t: Y.wOut, cls: 'mg', on: true, title: `w(${Y.rOut})` }, { t: `|w| ${Y.absW}`, cls: 'vi', on: true, sel: true }, { t: `x∥ ${Y.xIn}`, cls: 'ik', on: true }, { t: 'Σ = 1', cls: 'ik', on: Y.unitIn && Y.unitOut }]);
    } else if (sn === 'zoom') {
      key = `z${sup(Z.m)}(w) ${Z.fixed ? '=' : '≠'} w`; keySub = ` · ${L('周期', 'period')} ${Z.period}`;
      gl = L(`第 ${Z.m} 次变焦后各层（k = 0 … 9）`, `Layers after ${Z.m} zooms (k = 0 … 9)`); gt = Z.result;
      gridCells(Z.resultSlots.map((v, k) => ({ t: String(v), cls: wordRole(v), on: true, sel: v !== Z.slots[k], title: `k = ${k}` })));
    } else if (sn === 'cursor') {
      key = `P${sub(K.c)} = ${grp(K.P)}`; keySub = ` · 9/9 ${ok(K.allRejoin)}`;
      gl = L('九个过去前缀 P₁ … P₉', 'The nine past prefixes P₁ … P₉'); gt = `F${sub(K.c)} = ${grp(K.F)}`;
      gridCells(K.prefixes.map((p, i) => ({ t: grp(p), cls: i + 1 === K.c ? 'vi' : 'cy', on: i + 1 <= K.c, sel: i + 1 === K.c, title: `P${sub(i + 1)} = ${p}` })));
    } else {
      key = `${F.standing} / 4`; keySub = L(' 座立着', ' standing');
      gl = L('四座临时脚手架', 'The four temporary scaffolds'); gt = F.mode === 'keep' ? L('永久保留：全局自洽 0 / 256', 'kept: 0 / 256 globally consistent') : L('过河即拆', 'dismantled once crossed');
      gridCells(F.names.map((n, s) => ({ t: `${nm[n]} ${F.progress[s] > 0.999 ? '✓' : fix(F.progress[s], 1)}`, cls: ['cy', 'mg', 'vi', 'ik'][s], on: F.progress[s] > 0.999, title: n })));
    }
    $('roKeyLabel').innerHTML = L('主读数', 'Key readout'); $('roKey').innerHTML = key; $('roKeySub').innerHTML = keySub;
    $('roGridLabel').innerHTML = gl; $('roGrid').innerHTML = gt;
    $('targetPill').innerHTML = `<strong>${{ cycle: C.chart === 'closed' ? '0 / 256' : '2 / 256', cayley: `(${Y.absW}, ${Y.xIn})`, zoom: `W* = z(W*)`, cursor: `P${sub(K.c)} | F${sub(K.c)}`, scaffold: `${F.standing} / 4` }[sn]}</strong>`;
    $('lensPill').innerHTML = S.lens === 'exact' ? L('精确算术透镜', 'EXACT ARITHMETIC') : L('嵌套克莱因读法', 'NESTED-KLEIN READING');
    $('ctlNote').innerHTML = {
      cycle: L('选择：闭环（检查跨喉的边 7→0）或开图卡；点舞台上的节点或右上角的数字翻转标签。λ 与赋值同步：mask = round(255 λ)，λ 从 0 到 1 依次扫过 256 种赋值。', 'Choices: the closed cycle (the throat edge 7→0 is checked) or the open chart; click a node on the stage or a digit at the top right to flip its label. λ is tied to the assignment, mask = round(255 λ), so λ from 0 to 1 sweeps all 256 assignments.'),
      cayley: L('选择：有理单位轴 ê₁、ê₂ 或 (3/5, 4/5, 0)；倒数对 1/3 ↔ 3、1/2 ↔ 2 或 2/3 ↔ 3/2。λ 先沿南极射线把两点抬到单位球上，再把 w 的负号去掉。', 'Choices: the rational unit axis ê₁, ê₂ or (3/5, 4/5, 0); the reciprocal pair 1/3 ↔ 3, 1/2 ↔ 2 or 2/3 ↔ 3/2. λ first lifts both points along the rays from the south pole onto the unit sphere, then removes the minus sign of w.'),
      zoom: L('选择：静态字 W*，或对照字 21¹⁰ 与 W* ⊕ 1；深度上限 1、2、5、10。λ = m / 上限：每一步先上移一层（顶层穿喉回到底层），再翻转每一层。', 'Choices: the static word W*, or the contrast words 21¹⁰ and W* ⊕ 1; depth limit 1, 2, 5 or 10. λ = m / limit: each step first moves every layer up one generation (the top one through the throat to the bottom), then flips every layer.'),
      cursor: L('选择：切开、拼回或九刀同显。λ 滑动游标：c = 1 + round(8 λ)。', 'Choices: split, rejoin or all nine cuts. λ slides the cursor: c = 1 + round(8 λ).'),
      scaffold: L('选择：过河即拆或永久保留；四座同台或单看一座。λ 是行者过桥的进度，过了第 s 座它就拆掉。', 'Choices: dismantle once crossed or keep for ever; all four scaffolds or one. λ is the progress of the walker across the bridge, and scaffold s comes down once crossed.')
    }[sn];
    $('roNote').innerHTML = L('读数中的整数、BigInt、分数与对错标记是页面精确算出的有限实例（NUM）；带 ≈ 或注明 MODEL 的是浮点画法。', 'Integers, BigInts, fractions and the ✓/✗ marks in the readouts are finite instances computed exactly on the page (NUM); values marked ≈ or MODEL are floating-point drawing.');
    $('hint').innerHTML = L('拖舞台转动视角，滚轮缩放（书内需捏合），拖琥珀圆环或时间轴改 λ，L 切换透镜', 'Drag the stage to orbit, wheel to zoom (pinch inside a book), drag the amber ring or the rail to change λ, L switches the lens');
    $('formula').innerHTML = {
      cycle: 'Σ (f(i+1) − f(i)) ≡ 0 ≠ 1 (mod 2) · 0/256 · {0, 255}', cayley: 'w(1/r) = −w(r) · x∥(1/r) = x∥(r) · w ↦ |w|',
      zoom: 'z(w) = rot₆(w) ⊕ M₆₀ · z² = rot₁₂ · z(W*) = W*', cursor: 'P(c)·2^{6(10−c)} + F(c) = W* · c = 1 … 9', scaffold: '8 + 56 = 64 · 1 → i → −1 → −i → 1'
    }[sn];
  }
  function benches() {
    const C = EXACT.cycleAudit(255, 'closed'), Y = EXACT.cayleyCollapseAudit('r3', 'e1'), Z = EXACT.klein60ZoomAudit(10, 'wstar'), K = EXACT.cursorCutAudit(1, 'wstar'), F = EXACT.scaffoldAudit(1, 'dismantle');
    const per = ['wstar', 'w21', 'wflip'].map((w) => EXACT.klein60ZoomAudit(0, w).period);
    const put = (k, html) => document.querySelectorAll(`[data-bench="${k}"]`).forEach((el) => { el.innerHTML = html; });
    put('cycle', `${L('全局', 'global')} ${C.globalSurvivors}/256, ${L('开图卡', 'open chart')} {${C.localBinaries.join(', ')}}, ${L('违背 1, 3, 5, 7 条', 'violating 1, 3, 5, 7')} = ${[1, 3, 5, 7].map((k) => C.histClosed[k]).join(' + ')} = 256`);
    put('cayley', `w(1/3) = ${Y.wIn}, w(3) = ${Y.wOut}, x∥ = ${Y.xIn}, |Φ| = ${Y.folded} ${ok(Y.foldedEqual)}`);
    put('zoom', `W* = ${Z.wstarHex} = ${Z.wstarDecimal}, z^m(W*) = W* (m = 0 … 10) ${ok(Z.fixedAtDepths0to10)}, z² = rot₁₂ ${ok(Z.zoomSquaredIsRot12)}, ${L('周期', 'periods')} ${per.join(', ')}`);
    put('cursor', `P₁, P₂, P₃ = ${K.first3.join(', ')}; ${L('拼回', 'rejoin')} 9/9 ${ok(K.allRejoin)}; ${L('互异', 'distinct')} ${ok(K.pairwiseDistinct)}`);
    put('scaffold', `${F.radix.core} + ${F.radix.shell} = ${F.radix.total}; 360° ↦ ${F.subject.at360}, 720° ↦ ${F.subject.at720}; λ = 1: ${L('立着', 'standing')} ${F.standing}`);
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    cycle: () => L('256 种赋值按违背边数分布：开图卡（青）与闭环（紫，只有奇数）', 'The 256 assignments by violated edges: open chart (cyan) and closed cycle (violet, odd only)'),
    cayley: () => L('log₂ r 上的 x∥(r)（青）、w(r)（墨）与 |w(r)|（紫）', 'x∥(r) (cyan), w(r) (ink) and |w(r)| (violet) over log₂ r'),
    zoom: () => L('第 m 次变焦后与原字的汉明距离（对数刻度，品红）', 'Hamming distance from the word after m zooms (log scale, magenta)'),
    cursor: () => L('九个切点：过去 P 的位长（青）与未来 F 的位长（品红）', 'The nine cuts: bit length of the past P (cyan) and of the future F (magenta)'),
    scaffold: () => L('拆除进度：内外（青）、今昔（品红）、数基（紫）、主客（墨）', 'Dismantling: in/out (cyan), past/future (magenta), radix (violet), subject/object (ink)')
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sn = S.scene;
    $('plotTitle').innerHTML = PLOTS[sn]();
    let meta = '';
    if (sn === 'cycle') {
      const A = Mx.cycle, g = kit.plot(cv, { x: [-0.6, 7.6], y: [0, 125], pad });
      g.axes({ xTicks: [0, 1, 2, 3, 4, 5, 6, 7], yTicks: [0, 16, 70, 112], xLabel: '' });
      A.histOpen.forEach((n, k) => { if (n) g.rect(k - 0.36, 0, k - 0.03, n, P.cyan, { alpha: A.chart === 'open' ? 0.9 : 0.45 }); });
      A.histClosed.forEach((n, k) => { if (n) g.rect(k + 0.03, 0, k + 0.36, n, P.violet, { alpha: A.chart === 'closed' ? 0.9 : 0.45 }); });
      g.vline(A.chart === 'closed' ? A.violClosed + 0.2 : A.violOpen - 0.2, P.ink, { alpha: 0.75, dash: [3, 3] });
      meta = `${A.hex}: ${A.violCount} · 0/256 · 2/256`;
    } else if (sn === 'cayley') {
      const A = Mx.cay, f = A.float, lr = (r) => Math.log2(r), aw = Math.abs(f.wIn);
      const g = kit.plot(cv, { x: [-2.2, 2.2], y: [-1.1, 1.1], pad });
      g.axes({ xTicks: [[lr(f.rIn), A.rIn], [0, '1'], [lr(f.rOut), A.rOut]], yTicks: [[-aw, `−${A.absW}`], [0, '0'], [aw, A.absW], [1, '1']], xLabel: '' });
      const pts = Array.from({ length: 121 }, (_, i) => { const t = -2.2 + 4.4 * i / 120, r = Math.pow(2, t); return [t, (1 - r * r) / (1 + r * r), 2 * r / (1 + r * r)]; });
      g.vline(0, P.dim, { alpha: 0.6, dash: [3, 3] });
      g.line(pts.map(([t, w]) => [t, w]), P.ink, { width: 1.5 });
      g.line(pts.map(([t, w]) => [t, Math.abs(w)]), P.violet, { width: 2 });
      g.line(pts.map(([t, , x]) => [t, x]), P.cyan, { width: 2 });
      g.dot(lr(f.rIn), f.wIn, P.cyan, 4.5); g.dot(lr(f.rOut), f.wOut, P.magenta, 4.5);
      g.dot(lr(f.rIn), aw, P.violet, 3.5); g.dot(lr(f.rOut), aw, P.violet, 3.5);
      meta = `|w| = ${A.absW} · x∥ = ${A.xIn}`;
    } else if (sn === 'zoom') {
      const A = Mx.zoom, g = kit.plot(cv, { x: [-0.6, 10.6], y: [0, 6.2], pad });
      g.axes({ xTicks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yTicks: [[0, '0'], [Math.log2(3), '2'], [Math.log2(61), '60']], xLabel: '' });
      A.hammingByDepth.forEach((h, m) => {
        const inRange = m <= A.mMax;
        if (h) g.rect(m - 0.3, 0, m + 0.3, Math.log2(1 + h), inRange ? P.magenta : P.dim, { alpha: inRange ? 0.85 : 0.4 });
        else g.dot(m, 0.1, inRange ? P.cyan : P.dim, 3.5);
      });
      g.vline(A.mContinuous, P.ink, { alpha: 0.7, dash: [3, 3] });
      meta = `${WORD_LABEL[A.word]} · ${L('周期', 'period')} ${A.period}`;
    } else if (sn === 'cursor') {
      const A = Mx.cursor, g = kit.plot(cv, { x: [0.4, 9.6], y: [0, 60], pad });
      g.axes({ xTicks: [1, 2, 3, 4, 5, 6, 7, 8, 9], yTicks: [0, 30, 60], xLabel: '' });
      for (let c = 1; c <= 9; c++) {
        const cur = c === A.c;
        g.rect(c - 0.34, 0, c - 0.03, A.pBitLen[c - 1], P.cyan, { alpha: cur ? 0.95 : 0.45 });
        g.rect(c + 0.03, 0, c + 0.34, A.fBitLen[c - 1], P.magenta, { alpha: cur ? 0.95 : 0.45 });
      }
      g.vline(A.c, P.violet, { alpha: 0.8, dash: [3, 3] });
      meta = `c = ${A.c}: ${A.pBitLen[A.c - 1]} + ${A.fBitLen[A.c - 1]}`;
    } else {
      const A = Mx.scaf, cols = [P.cyan, P.magenta, P.violet, P.ink], g = kit.plot(cv, { x: [0, 1], y: [-0.05, 1.08], pad });
      g.axes({ xTicks: [[0, '0'], [0.25, '¼'], [0.5, '½'], [0.75, '¾'], [1, '1']], yTicks: [[0, '0'], [1, '1']], xLabel: '' });
      for (let s = 0; s < 4; s++) g.line(Array.from({ length: 101 }, (_, i) => [i / 100, A.mode === 'keep' ? 0 : EXACT.dismantleAt(i / 100, s)]), cols[s], { width: 2 });
      g.vline(A.lambda, P.ink, { alpha: 0.7, dash: [3, 3] });
      meta = L(`立着 ${A.standing} / 4`, `${A.standing} / 4 standing`);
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
      const t = ev.target, tg = t && t.tagName;
      if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || (t && t.isContentEditable) || document.querySelector('.drawer:not([hidden])')) return;
      stopBootPlay(); cards.mark(null);
    }
  }, true);

  /* ---------- controls ---------- */
  let booting = true;
  function leave() { stopBootPlay(); cards.mark(null); clock.pause(); }
  function showGroup() { document.querySelectorAll('#choiceChips .grp').forEach((g) => { g.hidden = g.dataset.for !== S.scene; }); }
  const press = (sel, attr, v) => document.querySelectorAll(sel).forEach((b) => { const p = String(b.dataset[attr] === v); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); });
  const CHIP_GROUPS = { cchart: 'cchartChips', caxis: 'caxisChips', cpair: 'cpairChips', zword: 'zwordChips', zmax: 'zmaxChips', kview: 'kviewChips', smode: 'smodeChips', sfocus: 'sfocusChips' };
  function syncChoiceButtons() {
    press('#sceneChips [data-scene]', 'scene', S.scene);
    for (const [k, id] of Object.entries(CHIP_GROUPS)) press(`#${id} [data-${k}]`, k, S[k]);
  }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'cycle'; showGroup();
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    syncChoiceButtons();
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'klein' ? 'klein' : 'exact'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'klein')); if (!quiet) paint(); }
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  for (const [k, id] of Object.entries(CHIP_GROUPS)) kit.chips($(id), k, (v) => { stopBootPlay(); cards.mark(null); setKey(k, v); syncChoiceButtons(); paint(); });
  document.querySelectorAll('#cbitChips [data-cbit]').forEach((b) => b.addEventListener('click', () => { stopBootPlay(); toggleNode(Number(b.dataset.cbit)); }));
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'exact' ? 'klein' : 'exact'); });
  kit.keys({ l: () => setLens(S.lens === 'exact' ? 'klein' : 'exact') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'twisted-cycle-w1-obstruction': { scene: 'cycle', cchart: 'closed', play: true, still: 'end' },
    'cayley-radial-collapse-four-fifths': { scene: 'cayley', caxis: 'e1', cpair: 'r3', play: true, still: 'end' },
    'timeless-klein60-zoom-fixedpoint': { scene: 'zoom', zword: 'wstar', zmax: 'm5', play: true, still: 'end' },
    'temporary-binary-cursor-nine-cuts': { scene: 'cursor', kview: 'split', play: true, still: 0.25 },
    'four-temporary-scaffolds-dismantled': { scene: 'scaffold', smode: 'dismantle', sfocus: 'all', play: true, still: 'end' }
  };
  const FIRST = 'twisted-cycle-w1-obstruction';
  const NOTES = {
    'twisted-cycle-w1-obstruction': ['§38.31 的模型表示（MODEL）。8 个节点排在一条莫比乌斯带上：青色方块是标签 0，品红方块是标签 1，分别贴在带的两条边上。图卡内的 7 条边要求相邻标签相同；经过粗线标出的喉道，带的两条边互换，所以第 8 条边要求 f(7) = ¬f(0)。λ 沿底下的转盘扫过全部 256 种赋值（mask = round(255 λ)）：闭环上每一种都至少有一条紫色的矛盾缝，违背的边数总是奇数，全局存活 0 种；切到开图卡，喉道不检查，只有全 0 与全 1 两种（转盘上的两个青点）自洽。点节点翻转标签，紫色矛盾缝可能移动、增加或消除，闭环上始终至少留下一条。', '§38.31, a MODEL representation. Eight nodes sit on a Möbius band: cyan cubes are label 0 and magenta cubes label 1, placed on the two edges of the band. The seven in-chart edges ask neighbours to agree; across the throat, marked by the thick line, the two edges of the band swap, so the eighth edge asks for f(7) = ¬f(0). λ sweeps all 256 assignments on the dial below (mask = round(255 λ)): on the closed cycle every one of them has at least one violet contradiction seam, the number of violated edges is always odd, and none survives globally; on the open chart the throat is not checked and only all-0 and all-1 (the two cyan dots on the dial) are consistent. Click a node to flip its label. This can move, add or remove violet seams. At least one remains on the closed cycle.'],
    'cayley-radial-collapse-four-fifths': ['§38.31 的模型表示（MODEL）。地面是空间沿 ê₁ 的一条线，墨色赤道是空间里的球面 |u| = 1，也是单位球的腰 w = 0；暗色碗是单位球的远半边。λ 先把青色的 r = 1/3 与品红的 r = 3 沿南极出发的虚线射线抬到单位球上：球内的点到上半球 w = +4/5，球外的点到下半球 w = −4/5，两者脚下的轴向坐标都是 x∥ = 3/5（墨色虚线）。λ 再把 w 的负号去掉：品红点沿这条虚线升到 +4/5，与青点重合成紫色的 (4/5, 3/5, 0, 0)。', '§38.31, a MODEL representation. The floor is the line of space along ê₁, the ink equator is the sphere |u| = 1 in space and also the waist w = 0 of the unit sphere, and the dim bowl is the far half of the unit sphere. λ first lifts the cyan r = 1/3 and the magenta r = 3 along the dashed rays from the south pole onto the unit sphere: the inside point reaches w = +4/5 on the upper hemisphere and the outside point w = −4/5 on the lower one, both above the same axial coordinate x∥ = 3/5 (the ink dashed line). Then λ removes the minus sign of w: the magenta point rises along that line to +4/5 and merges with the cyan one into the violet (4/5, 3/5, 0, 0).'],
    'timeless-klein60-zoom-fixedpoint': ['§38.31 的模型表示（MODEL）。十层六角环由下往上按 0.9ᵏ 缩小，每层 6 个方块是那一代的 6 个比特：青色层是 21 = 010101₂，品红层是 42 = 101010₂，暗色小块是 0。λ 沿右侧刻度推进变焦次数 m：每一步先让每层上移一代、顶层沿紫色喉道回到底层，再把每一层的比特全部翻转。因为层数 10 是偶数，上移后青品红正好错开，翻转又把它们换回来，所以每一步之后图景和 BigInt 都与原来一模一样。换成 21¹⁰ 会两拍一闪，W* ⊕ 1 的墨色缺陷层每步上爬一层，十步回到原位。', '§38.31, a MODEL representation. Ten hexagonal rings shrink upward by 0.9ᵏ, and the six cubes of each ring are the six bits of that generation: cyan layers are 21 = 010101₂, magenta layers 42 = 101010₂, the small dim cubes are 0. λ advances the number of zooms m along the gauge on the right: each step first moves every layer up one generation, the top one returning to the bottom along the violet throat, and then flips every bit of every layer. With 10 layers, an even number, the shift puts cyan and magenta out of step and the flip puts them back, so after each step the picture and the BigInt are exactly as before. With 21¹⁰ the ladder blinks with period 2, and the ink defect layer of W* ⊕ 1 climbs one layer per step and is back after ten.'],
    'temporary-binary-cursor-nine-cuts': ['§38.31 的模型表示（MODEL）。60 位字 W* 排成 10 个六比特槽，最左是最高的第 9 代；紫色的刀是临时游标。λ 让刀从 c = 1 滑到 9：刀左边的 6c 位读作过去 P（青），右边的 6(10 − c) 位读作未来 F（品红）。P₁ = 42，P₂ = 2709，P₃ = 173418，越切越长，九对 (P, F) 互不相同，看起来就像时间在流。换到“拼回”，刀放下、两段并拢，P·2^{6(10−c)} + F 每一次都还原成同一个 W*。', '§38.31, a MODEL representation. The 60-bit word W* is laid out as ten 6-bit slots, the leftmost being generation 9, the highest; the violet blade is the temporary cursor. λ slides the blade from c = 1 to 9: the 6c bits left of the blade read as the past P (cyan) and the 6(10 − c) bits on its right as the future F (magenta). P₁ = 42, P₂ = 2709, P₃ = 173418 grow with every cut, and the nine pairs (P, F) are all different, which looks like time flowing. Switch to rejoin: the blade comes down, the halves close up, and P·2^{6(10−c)} + F gives back the same W* every time.'],
    'four-temporary-scaffolds-dismantled': ['§38.31 的模型表示（MODEL）。墨色拱桥下从左到右是四座临时二元脚手架：暗色球壳把青点（球内）与品红点（球外）隔开；紫色的刀把 W* 切成过去与未来；4 × 4 × 4 的格子里 8 个青色核心格与 56 个品红壳层格；双覆叠的两叶（青为主体、品红为客体）由紫色圆环分开。λ 推着琥珀圆环过桥，每过一座就拆一座：两点合成紫点，两段拼回，格子不再分色，两叶连成一条墨色的回路；墨色珠子沿提升走，360° 时到 −1，720° 时回到 +1。选“永久保留”，四座都不拆，二元标签在喉道处撞上 0 / 256。', '§38.31, a MODEL representation. Under the ink arch, from left to right, stand four temporary binary scaffolds: the dim sphere shell separates the cyan point (inside) from the magenta point (outside); the violet blade cuts W* into past and future; the 4 × 4 × 4 lattice has 8 cyan core cells and 56 magenta shell cells; the two sheets of the double cover (cyan subject, magenta object) are separated by a violet ring. λ walks the amber ring across the bridge and each scaffold comes down once crossed: the two points merge into a violet point, the two halves rejoin, the lattice stops being two colours, and the two sheets close into one ink loop; the ink bead runs along the lift, reaching −1 at 360° and +1 again at 720°. Choose keep and none comes down: the binary labels meet 0 / 256 at the throat.']
  };
  // A cited figure has a fixed frame: one short sentence per card.
  const FIGURE_NOTES = {
    'twisted-cycle-w1-obstruction': ['MODEL：终态 mask = 0xFF，全 1 在开图卡上自洽，闭环上只在喉道处留下一条紫色矛盾缝；256 种里全局存活 0 种。', 'MODEL: at the end, mask = 0xFF; all-1 is consistent on the open chart, and on the closed cycle a single violet seam is left at the throat; 0 of 256 survive globally.'],
    'cayley-radial-collapse-four-fifths': ['MODEL：终态 λ = 1，r = 1/3 与 r = 3 去掉 w 的负号后合成紫色的 (4/5, 3/5, 0, 0)，品红小环是原来 w = −4/5 的位置。', 'MODEL: at λ = 1, r = 1/3 and r = 3 have merged into the violet (4/5, 3/5, 0, 0) once the sign of w is removed; the magenta ring marks the old place w = −4/5.'],
    'timeless-klein60-zoom-fixedpoint': ['MODEL：终态 m = 5，五次变焦之后十层仍是青 21 与品红 42 交替，W* 逐比特不变。', 'MODEL: at the end, m = 5; after five zooms the ten layers still alternate cyan 21 and magenta 42, and W* is unchanged bit for bit.'],
    'temporary-binary-cursor-nine-cuts': ['MODEL：游标停在 c = 3，青色的过去 P₃ = 173418，品红的未来是其余 42 位。', 'MODEL: the cursor rests at c = 3, the cyan past is P₃ = 173418 and the magenta future is the remaining 42 bits.'],
    'four-temporary-scaffolds-dismantled': ['MODEL：终态 λ = 1，四座脚手架都已拆除：两点合一、两段拼回、格子一色、提升回到 +1。', 'MODEL: at λ = 1 all four scaffolds are down: the points merged, the halves rejoined, the lattice one colour, the lift back at +1.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!p) return;
    if (!booting) stopBootPlay();
    clock.pause();
    setScene(p.scene, true);
    for (const k of Object.keys(CHIP_GROUPS)) if (p[k] != null) setKey(k, p[k]);
    syncChoiceButtons();
    sc.view(VIEWS[p.scene], booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索（§38.31 的模型表示，MODEL）：换场景，选闭环或开图卡、翻转节点、换轴与倒数对、换字与深度、切开或拼回、拆或保留，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (a MODEL representation of §38.31): switch the scene, choose the closed cycle or the open chart, flip nodes, change the axis and the reciprocal pair, the word and the depth, split or rejoin, dismantle or keep, switch the lens, move λ, drag the amber ring. Pick a card again at any time.']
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
  if (window.MutationObserver) { const a0 = document.querySelector('a[data-lean-gid]'); if (a0) new MutationObserver(syncLockCommit).observe(a0, { attributes: true, attributeFilter: ['href'] }); }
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

  /* ---------- probe (window.__VIZ_API__), cover, start ---------- */
  const stateNow = () => Object.assign({
    preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing, lang: TRV.lang(), theme: THEME,
    embed: !!TRV.embed, figure: !!TRV.figure, still: !!TRV.still, mask: maskAt(S.lam), cutDepth: cutAtLam(S.lam), zoomDepth: zoomAt(S.lam).i
  }, Object.fromEntries(Object.keys(DEF).map((k) => [k, S[k]])));
  const readouts = () => Object.fromEntries(['roKey', 'roKeySub', 'roGrid', 'roCycle', 'roCayley', 'roZoom', 'roCursor', 'roScaffold', 'hudBig', 'hudSub', 'plotMeta', 'formula'].map((id) => [id, $(id).textContent]));
  const readState = () => clone(Object.assign(stateNow(), {
    audits: model(), readouts: readouts(), camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME,
    model: 'MODEL representation of §38.31'
  }));
  function setPreset(id) { if (!PRESETS[id]) return null; cards.pick(id); paint.now(); return readState(); }
  const API = Object.freeze({
    presets: Object.keys(PRESETS), scenes: SCENES.slice(), choices: clone(KEYS), theme: THEME,
    get state() { return readState(); },
    getState() { return readState(); },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). mask (0…255) and cut (1…9) set λ. */
    setState(o) {
      o = o || {};
      leave();
      if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
      if (o.lens != null) setLens(o.lens, true);
      for (const k of Object.keys(DEF)) if (o[k] != null) setKey(k, o[k]);
      syncChoiceButtons();
      if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      else if (o.mask != null) clock.set(clamp(Math.round(Number(o.mask)), 0, 255) / 255);
      else if (o.cut != null) clock.set((clamp(Math.round(Number(o.cut)), 1, 9) - 1) / 8);
      paint.now();
      return readState();
    },
    /** Pick an experiment card as a click would. */
    applyPreset: setPreset,
    setPreset,
    setLang(l) { if (TRV.setLang) TRV.setLang(l); paint.now(); return TRV.lang(); },
    readouts,
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    cycleAudit: (mask = maskAt(S.lam), chart = S.cchart) => clone(EXACT.cycleAudit(mask, chart)),
    cayleyCollapseAudit: (pair = S.cpair, axis = S.caxis) => clone(EXACT.cayleyCollapseAudit(pair, axis)),
    klein60ZoomAudit: (m = zoomAt(S.lam).i, word = S.zword) => clone(EXACT.klein60ZoomAudit(m, word)),
    cursorCutAudit: (m = cutAtLam(S.lam)) => clone(EXACT.cursorCutAudit(m, 'wstar')),
    scaffoldAudit: (lam = S.lam, mode = S.smode) => clone(EXACT.scaffoldAudit(lam, mode))
  });
  window.__VIZ_API__ = API;
  window.__NESTED_KLEIN_LAB__ = API;
  window.TRV_THUMB = () => { cards.pick(FIRST); clock.pause(); clock.set(1); sc.view([VIEWS.cycle[0], VIEWS.cycle[1], 1], 0); paint.now(); };
  showGroup();
  syncChoiceButtons();
  cards.pick(cards.initial(FIRST));
  booting = false;
  paint();
})();
