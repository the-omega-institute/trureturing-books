/* OMEGA//LOST-TIME-X · Computation versus proof, the new structure X and the lost quaternary time (§38.28, MODEL)
   One rail λ ∈ [0, 1] and two choices per scene drive five scenes drawn as lit solids (kit.solid), all of them a
   MODEL representation of §38.28, not a standalone physical or kernel theorem:
     cut        Gentzen: Γ ⊢ X and Γ, X ⊢ C give Γ ⊢ C and X vanishes. Left: the dim plate of the subformula hull with the
                cut-free syntax tree of k levels of binary reuse Xⱼ := F(Xⱼ₋₁, Xⱼ₋₁) inlined, Lₖ = 2ᵏ leaves (64 at k = 6,
                1024 at k = 10); right: the magenta arch of the cut formula with the DAG X₀ … Xₖ, k definition steps.
     bombelli   x³ = 15x + 4: Cardano meets (q/2)² − (p/3)³ = −121; in ℤ[X]/(X² + 1) the powers of X are the clock 1, X,
                −1, −X; (2 ± X)³ = 2 ± 11X, uv = 5, u + v = 4; the branch pairs times ω, ω² give −2 ∓ √3. The cube paths
                s ↦ uˢ, vˢ (1 ≤ s ≤ 3) rise with s above the complex plane (floating point, MODEL).
     traversal  ℤ: trial division of 65 over 2..⌊√65⌋ = 8 stops at 5 after 4 checks (at most 7); ℝ, ℂ: the first n points
                of a countable enumeration covered by total ε(1 − 2⁻ⁿ) < ε (exact BigInt); 𝓗: Haar probes, overlap p ~
                Beta(1, d − 1) with mean 1/d, drawn at the quantiles on a hemisphere at the Fubini–Study angle arccos √p.
     n65        3^τ mod 65 on the torus ℤ/5 × ℤ/13 (Chinese remainder): r = 12, X = 14 ↔ (−1, +1), gcd 13 and 5; base 8:
                8² ≡ −1, trivial gcds; 65 = 8² + 1² = 7² + 4², gcd(8·4 ∓ 7, 65) = 5, 13; the Morton fibre of G = 7.
     quotient   ℤ[X]/(P) for P = X² + 1, X² − 2, X³ − 15X − 4, X⁴ + X + 1: the orbit of Xᵏ mod P (exact BigInt) and the
                long division of a lifted f ((2 + X)³, (1 + X)⁴, X⁵, X⁷) back to its remainder.
   Discrete counts, remainders, orbits, gcds and covers are exact (JavaScript integers and BigInt, NUM); continuous λ
   transitions, the cube paths, the probe quantiles and the stage projection are IEEE-754 floating point (MODEL ≈).
   Colours come from TRV.palette at every frame; amber only for the current choice, the rail and the handle.
   Read-only probe: window.__VIZ_API__ (alias window.__LOST_TIME_X_LAB__). */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit;
  let P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const SCENES = ['cut', 'bombelli', 'traversal', 'n65', 'quotient'];
  const VIEWS = { cut: [-0.5, 0.46], bombelli: [-0.62, 0.5], traversal: [-0.2, 0.5], n65: [-0.3, 0.6], quotient: [-0.62, 0.36] };
  const mn = (s) => String(s).replace(/-/g, '−');
  const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const clone = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));
  const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = (n) => String(n).split('').map((c) => SUPS[+c]).join('');

  /* ---------- theme: ?theme= beats data-theme beats prefers-color-scheme; the lab shell keeps the shared night tokens ---------- */
  const THEME = (() => {
    const root = document.documentElement, q = new URLSearchParams(location.search).get('theme');
    let t = q === 'dark' || q === 'light' ? q : (root.dataset.theme === 'dark' || root.dataset.theme === 'light' ? root.dataset.theme : null);
    if (!t) t = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    root.dataset.theme = t;
    return t;
  })();

  /* ---------- exact arithmetic (NUM) ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  const bgcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { const t = a % b; a = b; b = t; } return a; };
  const frac = (n, d) => { const g = bgcd(n, d) || 1n; n /= g; d /= g; return d === 1n ? `${n}` : `${n}/${d}`; };
  function polyStr(c) {
    const parts = [];
    c.forEach((a0, i) => {
      const a = BigInt(a0); if (a === 0n) return;
      const neg = a < 0n, abs = neg ? -a : a, mon = i === 0 ? '' : i === 1 ? 'X' : `X${sup(i)}`;
      parts.push({ neg, s: (i > 0 && abs === 1n ? '' : abs.toString()) + mon });
    });
    if (!parts.length) return '0';
    return parts.map((p, k) => (k === 0 ? (p.neg ? '−' : '') + p.s : (p.neg ? ' − ' : ' + ') + p.s)).join('');
  }

  /* cut: the leaves of the inlined tree by the recurrence L₀ = 1, Lⱼ₊₁ = Lⱼ + Lⱼ (BigInt) */
  const kMaxOf = (ck) => (ck === 'k10' ? 10 : 6);
  const kAt = (lam, ck) => Math.min(kMaxOf(ck), 1 + Math.floor(clamp(lam, 0, 1) * kMaxOf(ck)));
  const leavesBy = (n) => { let c = 1n; for (let j = 0; j < n; j++) c += c; return c; };
  function cutAudit(ck = S.ck, lam = 1) {
    const kMax = kMaxOf(ck), k = kAt(lam, ck), leaves = leavesBy(k);
    const table = [1, 2, 3, 4, 5, 6, 10].map((n) => ({ k: n, dagSteps: n, leaves: leavesBy(n).toString(), power: (1n << BigInt(n)).toString() }));
    return {
      k, kMax, dagSteps: k, dagNodes: k + 1, inlineLeaves: leaves.toString(), inlineNodes: (2n * leaves - 1n).toString(),
      leavesOverSteps: frac(leaves, BigInt(k)), recurrenceOk: table.every((r) => r.leaves === r.power), table,
      rule: 'Γ ⊢ X, Γ, X ⊢ C ⟹ Γ ⊢ C', cutFormulaInConclusion: false
    };
  }

  /* bombelli: Gaussian integers [a, b] = a + bX in ℤ[X]/(X² + 1) */
  const gmul = (p, q) => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]];
  const gstr = (g) => polyStr([BigInt(g[0]), BigInt(g[1])]);
  const BRANCH_K = { k0: 0, k1: 1, k2: 2 };
  const TH0 = Math.atan2(1, 2), R5 = Math.sqrt(5);
  const bombS = (lam) => 1 + 2 * smooth(clamp(lam, 0, 1) / 0.55);
  const bombE = (lam) => smooth((clamp(lam, 0, 1) - 0.55) / 0.45);
  function bombAudit(bbranch = S.bbranch, lam = 1) {
    const u = [2, 1], v = [2, -1], u2 = gmul(u, u), u3 = gmul(u2, u), v3 = gmul(gmul(v, v), v), uv = gmul(u, v), sum = [u[0] + v[0], u[1] + v[1]];
    const clockPow = [[1, 0]]; for (let n = 1; n <= 4; n++) clockPow.push(gmul(clockPow[n - 1], [0, 1]));
    const k = BRANCH_K[bbranch] || 0, th = TH0 + TAU * k / 3, uk = [R5 * Math.cos(th), R5 * Math.sin(th)], x = 2 * uk[0];
    const closed = [4, -2 - Math.sqrt(3), -2 + Math.sqrt(3)];
    return {
      p: 15, q: 4, discriminant: 2 * 2 - 5 * 5 * 5, radicand: '√−121',
      u: gstr(u), v: gstr(v), u2: gstr(u2), u3: gstr(u3), v3: gstr(v3), uv: gstr(uv), uPlusV: gstr(sum),
      cubicAt4: 4 ** 3 - 15 * 4 - 4, fourCubed: 4 ** 3, factorization: '(x − 4)(x² + 4x + 1)',
      clock: clockPow.map(gstr), clockPeriod: clockPow.findIndex((g, n) => n > 0 && g[0] === 1 && g[1] === 0),
      branch: bbranch, k, uk, vk: [uk[0], -uk[1]], rootFloat: x, rootExact: ['4', '−2 − √3', '−2 + √3'][k],
      rootClosed: closed[k], rootError: Math.abs(x - closed[k]), residual: x ** 3 - 15 * x - 4, productUkVk: uk[0] * uk[0] + uk[1] * uk[1],
      s: bombS(lam), e: bombE(lam)
    };
  }

  /* traversal: a fixed countable enumeration of the rationals of (0, 1) and of the Gaussian rationals of (0, 1)² */
  const RATS = (() => { const out = []; for (let q = 2; out.length < 24; q++) for (let p = 1; p < q && out.length < 24; p++) if (gcd(p, q) === 1) out.push([p, q]); return out; })();
  const GRATS = (() => { const out = []; for (let q = 2; out.length < 24; q++) for (let a = 1; a < q && out.length < 24; a++) for (let b = 1; b < q && out.length < 24; b++) if (gcd(gcd(a, b), q) === 1) out.push([a, b, q]); return out; })();
  const DIMS = { n1: 1, n3: 3, n6: 6 };
  const PROBES = 64;
  const probeQuantiles = (d) => Array.from({ length: PROBES }, (_, i) => 1 - Math.pow(1 - (i + 0.5) / PROBES, 1 / (d - 1)));
  function travAudit(tdim = S.tdim, lam = 1) {
    const l = clamp(lam, 0, 1), N = 65, root = Math.floor(Math.sqrt(N));
    const candidates = []; for (let d = 2; d <= root; d++) candidates.push({ d, rem: N % d });
    const first = candidates.find((c) => c.rem === 0).d, checksToFirst = first - 1, scanned = Math.round(l * checksToFirst);
    const j = 1 + Math.round(l * 5), n = 2 + Math.round(l * 14);
    const num = (1n << BigInt(n)) - 1n, den = 1n << BigInt(n + j);
    const q = DIMS[tdim] || 3, d = 2 ** q, probes = probeQuantiles(d), mean = probes.reduce((s, p) => s + p, 0) / PROBES;
    return {
      N, sqrtFloor: root, maxChecks: root - 1, candidates, firstDivisor: first, checksToFirst, scanned, found: scanned >= checksToFirst,
      epsExponent: j, eps: `1/${2 ** j}`, n, enumeratedR: RATS.slice(0, n).map(([a, b]) => `${a}/${b}`),
      enumeratedC: GRATS.slice(0, n).map(([a, b, c]) => `(${a} + ${b}i)/${c}`), coverTotal: frac(num, den), coverTotalFloat: Number(num) / Number(den),
      coverBelowEps: num * (1n << BigInt(j)) < den,
      qubits: q, d, meanOverlap: `1/${d}`, sampleMean: mean, probesShown: Math.round(16 + l * (PROBES - 16)),
      belowEighth: probes.filter((p) => p < 1 / 8).length, nearEquator: probes.filter((p) => p < 1 / 4).length,
      l2BasisDistance: '√2', noFiniteNetBelow: '√2/2'
    };
  }

  /* n65: multiplicative orbits, CRT coordinates, the Gaussian split and the Morton fibre */
  const N65 = 65;
  function orbitOf(a) { const seq = [1]; let z = 1; for (let t = 0; t < 70; t++) { z = (z * a) % N65; seq.push(z); if (z === 1) break; } return seq; }
  const ordMod = (a, m) => { let z = a % m, t = 1; while (z !== 1 && t < 100) { z = (z * a) % m; t++; } return t; };
  const crt = (z) => [z % 5, z % 13];
  const pm = (r, m) => (r === 1 ? '+1' : r === m - 1 ? '−1' : String(r));
  const morton = (G, Pp) => { let w = 0; for (let k = 0; k < 3; k++) w += (2 * ((G >> k) & 1) + ((Pp >> k) & 1)) * 4 ** k; return w; };
  const FIBER7 = Array.from({ length: 8 }, (_, p) => morton(7, p));
  function n65Audit(nbase = S.nbase, lam = 1) {
    const a = nbase === 'a8' ? 8 : 3, seq = orbitOf(a), r = seq.length - 1, tau = Math.round(clamp(lam, 0, 1) * r);
    const X = r % 2 === 0 ? seq[r / 2] : null, trivial = X === N65 - 1 || X === 1;
    const roots1 = []; for (let x = 1; x < N65; x++) if ((x * x) % N65 === 1) roots1.push(x);
    const reps = []; for (let x = 1; x * x < N65; x++) { const y = Math.round(Math.sqrt(N65 - x * x)); if (x * x + y * y === N65 && x > y) reps.push([x, y]); }
    reps.sort((p, q) => q[0] - p[0]);
    const [[A, B], [Cc, Dd]] = reps;
    let lattice = 0; for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) if (x * x + y * y === N65) lattice++;
    return {
      N: N65, factors: [5, 13], base: a, orbit: seq, order: r, ordMod5: ordMod(a, 5), ordMod13: ordMod(a, 13), tau, zNow: seq[tau],
      halfPeriod: r / 2, X, Xcrt: crt(X).map((v, i) => pm(v, i ? 13 : 5)), Xsquared: (X * X) % N65, trivial,
      gcdMinus: gcd(X - 1, N65), gcdPlus: gcd(X + 1, N65), through42: seq.indexOf(42),
      squareRootsOfOne: roots1, rootsCrt: roots1.map((z) => crt(z).map((v, i) => pm(v, i ? 13 : 5))),
      gauss: { reps, latticePoints: lattice, minus: A * Dd - B * Cc, plus: A * Dd + B * Cc, gcdMinus: gcd(A * Dd - B * Cc, N65), gcdPlus: gcd(A * Dd + B * Cc, N65) },
      mortonFiber7: FIBER7, syndrome42: (42 ^ 31) & 21, syndrome63: (63 ^ 31) & 21, collapse: smooth(clamp(lam, 0, 1))
    };
  }

  /* quotient: ℤ[X]/(P) with monic P (coefficients low → high, BigInt) */
  const POLYS = {
    x2p1: { label: 'X² + 1', P: [1n, 0n, 1n], K: 12, f: [8n, 12n, 6n, 1n], fLabel: '(2 + X)³' },
    x2m2: { label: 'X² − 2', P: [-2n, 0n, 1n], K: 8, f: [1n, 4n, 6n, 4n, 1n], fLabel: '(1 + X)⁴' },
    bomb: { label: 'X³ − 15X − 4', P: [-4n, -15n, 0n, 1n], K: 8, f: [0n, 0n, 0n, 0n, 0n, 1n], fLabel: 'X⁵' },
    x4x1: { label: 'X⁴ + X + 1', P: [1n, 1n, 0n, 0n, 1n], K: 15, f: [0n, 0n, 0n, 0n, 0n, 0n, 0n, 1n], fLabel: 'X⁷' }
  };
  function powMod(Pc, K, mod2) {
    const m = Pc.length - 1; let cur = Array(m).fill(0n); cur[0] = 1n;
    const out = [cur.slice()];
    for (let k = 1; k <= K; k++) {
      const sh = [0n, ...cur], top = sh[m];
      for (let i = 0; i < m; i++) { sh[i] -= top * Pc[i]; if (mod2) sh[i] = ((sh[i] % 2n) + 2n) % 2n; }
      cur = sh.slice(0, m); out.push(cur.slice());
    }
    return out;
  }
  function reduceSteps(f, Pc) {
    const m = Pc.length - 1, cur = f.slice(), steps = [{ j: null, c: '0', coeffs: cur.slice() }];
    for (let j = cur.length - 1; j >= m; j--) {
      const c = cur[j];
      if (c !== 0n) for (let i = 0; i <= m; i++) cur[j - m + i] -= c * Pc[i];
      steps.push({ j, c: c.toString(), coeffs: cur.slice() });
    }
    return steps;
  }
  const isOne = (c) => c[0] === 1n && c.slice(1).every((x) => x === 0n);
  const isScalar = (c) => c.slice(1).every((x) => x === 0n);
  const evalB = (c, x) => c.reduce((s, a, i) => s + a * x ** BigInt(i), 0n);
  function quotAudit(qpoly = S.qpoly, lam = 1) {
    const D = POLYS[qpoly] || POLYS.x2p1, m = D.P.length - 1, pw = powMod(D.P, D.K), l = clamp(lam, 0, 1);
    let period = null, proj = null, period2 = null;
    for (let k = 1; k <= D.K; k++) { if (period == null && isOne(pw[k])) period = k; if (proj == null && isScalar(pw[k])) proj = k; }
    const p2 = powMod(D.P, 40, true); for (let k = 1; k <= 40; k++) if (isOne(p2[k])) { period2 = k; break; }
    const steps = reduceSteps(D.f, D.P), rem = steps[steps.length - 1].coeffs.slice(0, m);
    let check = null;
    if (qpoly === 'x2p1') check = { at: 'X = i', lifted: '(2 + i)³', value: gstr([Number(rem[0]), Number(rem[1])]).replace('X', 'i'), equal: true };
    if (qpoly === 'x2m2') { const s2 = Math.SQRT2, fv = (1 + s2) ** 4, rv = Number(rem[0]) + Number(rem[1]) * s2; check = { at: 'X = √2', lifted: fv, value: rv, exact: `${rem[0]} + ${rem[1]}√2`, error: Math.abs(fv - rv) }; }
    if (qpoly === 'bomb') check = { at: 'X = 4', lifted: evalB(D.f, 4n).toString(), value: evalB(rem, 4n).toString(), equal: evalB(D.f, 4n) === evalB(rem, 4n) };
    if (qpoly === 'x4x1') check = { at: 'mod 2', value: polyStr(rem.map((c) => ((c % 2n) + 2n) % 2n)), alpha7: polyStr([1n, 1n, 0n, 1n]) };
    const roots = { x2p1: [], x2m2: ['√2', '−√2'], bomb: ['4', '−2 + √3', '−2 − √3'], x4x1: [] }[qpoly];
    return {
      P: D.label, degree: m, K: D.K, orbit: pw.map(polyStr), orbitCoeffs: pw.map((c) => c.map(String)), period, projectivePeriod: proj,
      mod2Period: period2, mod2Orbit: p2.slice(0, 16).map(polyStr), lifted: D.fLabel, liftedCoeffs: D.f.map(String), liftedStr: polyStr(D.f),
      divisionSteps: steps.length - 1, steps: steps.map((s) => ({ j: s.j, c: s.c, coeffs: s.coeffs.map(String), str: polyStr(s.coeffs) })),
      remainder: polyStr(rem), remainderCoeffs: rem.map(String), check, realRoots: roots,
      kShown: Math.floor(l * D.K + 1e-9), kContinuous: l * D.K, stepsShown: Math.round(l * (steps.length - 1))
    };
  }

  /* ---------- state ---------- */
  const KEYS = {
    ck: ['k6', 'k10'], cview: ['both', 'free', 'cut'], bbranch: ['k0', 'k1', 'k2'], bview: ['all', 'clock'], tfocus: ['all', 'z', 'r', 'c', 'h'],
    tdim: ['n1', 'n3', 'n6'], nbase: ['a3', 'a8'], nview: ['all', 'torus', 'gauss', 'morton'], qpoly: ['x2p1', 'x2m2', 'bomb', 'x4x1'], qlens: ['orbit', 'remainder']
  };
  const DEF = { ck: 'k6', cview: 'both', bbranch: 'k0', bview: 'all', tfocus: 'all', tdim: 'n3', nbase: 'a3', nview: 'all', qpoly: 'x2p1', qlens: 'orbit' };
  const S = Object.assign({ scene: 'cut', lens: 'alg', lam: 1 }, DEF);
  const setKey = (k, v) => { S[k] = KEYS[k].includes(v) ? v : DEF[k]; };
  const model = () => ({ cut: cutAudit(S.ck, S.lam), bomb: bombAudit(S.bbranch, S.lam), trav: travAudit(S.tdim, S.lam), n65: n65Audit(S.nbase, S.lam), quot: quotAudit(S.qpoly, S.lam) });

  /* colours, read from the palette at every frame */
  let VM = '';
  const vmCol = () => { const m = TRV.rgb.magenta, v = TRV.rgb.violet; return `rgb(${[0, 1, 2].map((k) => Math.round((m[k] + v[k]) * 127.5)).join(', ')})`; };
  const ROLE_COL = { cy: () => P.cyan, mg: () => P.magenta, vm: () => VM, vi: () => P.violet, ik: () => P.ink, dm: () => P.dim };

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probeEl = document.createElement('div'); probeEl.hidden = true; probeEl.style.position = 'absolute'; tagBox.appendChild(probeEl);
  const options = { canvas: $('cv'), yaw: VIEWS.cut[0], pitch: VIEWS.cut[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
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

  /* -- scene 1: the subformula hull with the inlined tree, and the arch of the cut formula with its DAG -- */
  const CUT = { hx0: -2.05, hx1: 0.25, tx: -0.9, tw: 2.05, ax0: 0.62, ax1: 2.12, H: 1.15 };
  const cutShow = () => ({ free: S.cview !== 'cut', cut: S.cview !== 'free' });
  const archAt = (t) => [CUT.ax0 + (CUT.ax1 - CUT.ax0) * t, 0, CUT.H * Math.sin(PI * t)];
  const nodeT = (j, kMax) => (j + 1) / (kMax + 2);
  const treeY = (j, kMax) => 0.52 - (j / kMax) * 1.04;
  function cutAnchor(lam) {
    const kMax = kMaxOf(S.ck), l = clamp(lam, 0, 1);
    if (cutShow().cut) return archAt((1 + l * kMax) / (kMax + 2));
    return [CUT.tx, treeY(l * kMax, kMax), 0.08];
  }
  function cutFitPts() {
    const sh = cutShow(), pts = [];
    if (sh.free) pts.push([CUT.hx0 - 0.15, -0.65, 0], [CUT.hx1 + 0.15, 0.65, 0], [CUT.hx0, 0.65, 0.1], [CUT.hx1, -0.65, 0.1]);
    if (sh.cut) pts.push([CUT.ax0 - 0.1, -0.35, 0], [CUT.ax1 + 0.45, 0.35, 0], archAt(0.5).map((v, i) => (i === 2 ? v + 0.1 : v)), [CUT.ax1 + 0.45, 0, 1.3]);
    return pts;
  }
  function drawCut(Mx, at) {
    const A = Mx.cut, kMax = A.kMax, k = A.k, sh = cutShow(), G = roleMeshes();
    if (sh.free) {
      pushPrism(G.dm, [[CUT.hx0, -0.62], [CUT.hx1, -0.62], [CUT.hx1 + 0.13, 0], [CUT.hx1, 0.62], [CUT.hx0, 0.62], [CUT.hx0 - 0.13, 0]], -0.06, 0);
      for (let j = 0; j <= k; j++) {
        const n = 2 ** j, wcell = CUT.tw / n, hx = Math.min(0.045, 0.42 * wcell), y = treeY(j, kMax);
        for (let i = 0; i < n; i++) pushBox3(j === k ? G.cy : G.ik, [CUT.tx + (i + 0.5 - n / 2) * wcell, y, 0.035], hx, 0.026, 0.035);
      }
      for (let j = 0; j < Math.min(k, 5); j++) {
        const n = 2 ** j, wc = CUT.tw / n, wn = CUT.tw / (2 * n), y0 = treeY(j, kMax), y1 = treeY(j + 1, kMax);
        for (let i = 0; i < n; i++) {
          const x = CUT.tx + (i + 0.5 - n / 2) * wc;
          for (const c of [2 * i, 2 * i + 1]) sc.line([[x, y0, 0.05], [CUT.tx + (c + 0.5 - n) * wn, y1, 0.05]], { color: P.cyan, width: 1, alpha: 0.55 });
        }
      }
      at([CUT.tx, treeY(k, kMax) - 0.06, 0.05], tag(`L<span class="ix">${k}</span> = 2${sup(k)} = ${A.inlineLeaves}`, 'c-cy'), 9, [0, 1]);
      at([CUT.hx0 + 0.1, 0.6, 0], tag(L('子公式凸包', 'subformula hull'), 'c-dm small'), 3, [-1, -1]);
      at([CUT.tx, treeY(0, kMax), 0.07], tag(L('无切：内联树', 'cut-free: inlined tree'), 'c-ik small'), 5, [0, -1]);
    }
    if (sh.cut) {
      pushPrism(G.dm, [[CUT.ax0 - 0.12, -0.32], [CUT.ax1 + 0.12, -0.32], [CUT.ax1 + 0.12, 0.32], [CUT.ax0 - 0.12, 0.32]], -0.06, 0);
      for (const t of [0, 1]) { const p = archAt(t); pushSpan(G.ik, [p[0] - 0.05, -0.05, 0], [p[0] + 0.05, 0.05, 0.1]); }
      const arch = Array.from({ length: 61 }, (_, i) => archAt(i / 60));
      sc.tube('cut-arch', arch, { width: 5, color: P.magenta });
      sc.line([[CUT.ax0, 0, 0.012], [CUT.ax1, 0, 0.012]], { color: P.cyan, width: 2, dash: [6, 4] });
      for (let j = 0; j <= k; j++) {
        const p = archAt(nodeT(j, kMax));
        sc.bead(p, { color: j === k ? P.violet : P.ink, r: j === k ? 6.5 : 4, key: `cn${j}` });
        if (j > 0) {
          const q = archAt(nodeT(j - 1, kMax));
          for (const dy of [-0.05, 0.05]) sc.line([[q[0], dy, q[2] + 0.04], [p[0], dy, p[2] + 0.04]], { color: P.ink, width: 1.1, alpha: 0.8 });
        }
      }
      const hTop = 1.25, unit = hTop / 2 ** kMax, hl = Math.max(0.02, 2 ** k * unit), hs = Math.max(0.02, k * unit);
      pushSpan(G.cy, [CUT.ax1 + 0.26, -0.24, 0], [CUT.ax1 + 0.38, -0.12, hl]);
      pushSpan(G.mg, [CUT.ax1 + 0.26, 0.12, 0], [CUT.ax1 + 0.38, 0.24, hs]);
      at(archAt(0), tag('Γ', 'c-ik'), 8, [-1, 0.4]);
      at(archAt(1), tag('C', 'c-ik'), 8, [1, 0.4]);
      at(archAt(nodeT(k, kMax)), tag(`X<span class="ix">${k}</span> := F(X<span class="ix">${k - 1}</span>, X<span class="ix">${k - 1}</span>)`, 'c-vi'), 10, [0.3, -1]);
      at(archAt(0.5), tag(S.lens === 'alg' ? L('切公式 X', 'cut formula X') : L('新结构 X', 'new structure X'), 'c-mg'), 7, [0, -1]);
      at([(CUT.ax0 + CUT.ax1) / 2, 0, 0], tag(L('Γ ⊢ C：X 隐去', 'Γ ⊢ C: X vanishes'), 'c-cy small'), 6, [0, 1]);
      at([CUT.ax1 + 0.32, 0.18, hs], tag(L(`${k} 步`, `${k} steps`), 'c-mg small'), 4, [1, 0]);
      at([CUT.ax1 + 0.32, -0.18, hl], tag(L(`${A.inlineLeaves} 片叶`, `${A.inlineLeaves} leaves`), 'c-cy small'), 4, [1, -0.3]);
    }
    drawRoles('cut', G, false);
    return cutAnchor(S.lam);
  }

  /* -- scene 2: Bombelli's cube paths over the complex plane, the four-beat clock and the three real roots -- */
  const SB = 0.14, BZ = 0.6, CLK = [-1.2, 1.05, 0], CR = 0.32;
  const cpt = (re, im, z = 0) => [re * SB, im * SB, z];
  function bombPathPt(k, s, conj) { const th = (TH0 + TAU * k / 3) * (conj ? -1 : 1), R = R5 ** s; return cpt(R * Math.cos(s * th), R * Math.sin(s * th), (s - 1) * BZ); }
  const helixPt = (t) => { const n = Math.floor(clamp(t, 0, 4 - 1e-9)), f = clamp(t, 0, 4) - n, a = [Math.cos(n * PI / 2), Math.sin(n * PI / 2)], b = [Math.cos((n + 1) * PI / 2), Math.sin((n + 1) * PI / 2)]; return [0.7 * (a[0] + (b[0] - a[0]) * f), 0.7 * (a[1] + (b[1] - a[1]) * f), -0.76 + 0.38 * clamp(t, 0, 4)]; };
  function bombAnchor(lam) {
    if (S.bview === 'clock') return helixPt(4 * clamp(lam, 0, 1));
    const k = BRANCH_K[S.bbranch], l = clamp(lam, 0, 1);
    if (l <= 0.55) return bombPathPt(k, bombS(l), false);
    const e = bombE(l), th = TH0 + TAU * k / 3, u = [R5 * Math.cos(th), R5 * Math.sin(th)];
    return cpt(u[0] + e * u[0], u[1] - e * u[1], 0.02);
  }
  function bombFitPts() {
    if (S.bview === 'clock') return [[-0.85, -0.85, -0.98], [0.85, 0.85, 0.85], [-0.85, 0.85, -0.98], [0.85, -0.85, 0.85]];
    return [[-0.8, -1.75, 0], [0.8, 1.75, 0], cpt(2, 11, 2 * BZ), cpt(2, -11, 2 * BZ), [CLK[0] - CR - 0.1, CLK[1] - CR, 0], [CLK[0] + CR, CLK[1] + CR + 0.1, 0]];
  }
  function drawBombelli(Mx, at) {
    const A = Mx.bomb, G = roleMeshes(), l = clamp(S.lam, 0, 1);
    if (S.bview === 'clock') {
      pushPrism(G.dm, disc(0, 0, 0.95, 40), -1.0, -0.94);
      const t = 4 * l, n = Math.floor(t + 1e-9);
      sc.line([[0, 0, -0.93], [0, 0, 0.82]], { color: P.ink, width: 1, dash: [4, 4], alpha: 0.6 });
      sc.line([[-0.85, 0, -0.93], [0.85, 0, -0.93]], { color: P.cyan, width: 2 });
      const pts = Array.from({ length: 41 }, (_, i) => helixPt(t * i / 40));
      if (t > 0.01) sc.tube('b-helix', pts, { width: 4, color: P.cyan });
      for (let j = 0; j <= 4; j++) {
        const p = helixPt(j), lit = j <= n;
        sc.bead(p, { color: j === n ? P.violet : lit ? P.cyan : P.dim, r: j === n ? 6.5 : 4.5, key: `bh${j}` });
        if (lit) sc.line([p, [p[0], 0, -0.93]], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.7 });
        if (lit) sc.bead([p[0], 0, -0.93], { color: P.cyan, r: 3.5, key: `bp${j}` });
        at(p, tag(`X${sup(j)} = ${A.clock[j]}`, j === n ? 'c-vi' : 'c-cy small'), j === n ? 9 : 4);
      }
      at([0.85, 0, -0.93], tag(L('实部：二进制黑板', 'real part: the binary blackboard'), 'c-cy small'), 5, [1, 0.5]);
      drawRoles('bomb', G, false);
      return helixPt(t);
    }
    const k = A.k, s = A.s, e = A.e, th = TH0 + TAU * k / 3, u = [R5 * Math.cos(th), R5 * Math.sin(th)], v = [u[0], -u[1]];
    pushSpan(G.dm, [-0.78, -1.72, -0.06], [0.78, 1.72, 0]);
    sc.line([[-0.78, 0, 0.006], [0.78, 0, 0.006]], { color: P.cyan, width: 2.2 });
    sc.line([[0, -1.72, 0.006], [0, 1.72, 0.006]], { color: P.ink, width: 1, dash: [4, 4], alpha: 0.55 });
    const n = 48, up = [], vp = [];
    for (let i = 0; i <= n; i++) { const si = 1 + (s - 1) * i / n; up.push(bombPathPt(k, si, false)); vp.push(bombPathPt(k, si, true)); }
    if (s > 1.01) { sc.tube('b-u', up, { width: 4, color: P.cyan }); sc.tube('b-v', vp, { width: 4, color: P.magenta }); }
    for (const [sg, col, key] of [[1, P.cyan, 'tu'], [-1, P.magenta, 'tv']]) {
      const tip = bombPathPt(k, s, sg < 0);
      sc.bead(tip, { color: col, r: 5, key });
      if (s >= 2.999) sc.line([tip, [tip[0], tip[1], 0.006]], { color: P.ink, width: 1, dash: [3, 3], alpha: 0.7 });
    }
    if (s >= 2.999) { at(cpt(2, 11, 2 * BZ), tag('u³ = 2 + 11X', 'c-cy'), 8, [1, -0.6]); at(cpt(2, -11, 2 * BZ), tag('v³ = 2 − 11X', 'c-mg'), 8, [1, 0.6]); }
    const o = [0, 0, 0.02], uT = cpt(u[0], u[1], 0.02), vT = cpt(v[0], v[1], 0.02);
    sc.arrow(o, uT, { color: P.cyan, width: 2.4, headSize: 9 });
    sc.arrow(o, vT, { color: P.magenta, width: 2.4, headSize: 9 });
    if (e > 0.001) {
      const tip = cpt(u[0] + e * v[0], u[1] + e * v[1], 0.02);
      sc.line([uT, tip], { color: P.magenta, width: 2, dash: [5, 3] });
      sc.line([vT, cpt(v[0] + e * u[0], v[1] + e * u[1], 0.02)], { color: P.cyan, width: 2, dash: [5, 3] });
    }
    const roots = [4, -2 - Math.sqrt(3), -2 + Math.sqrt(3)];
    roots.forEach((x, i) => sc.bead(cpt(x, 0, 0.03), { color: i === k && e > 0.999 ? P.violet : P.ink, r: i === k ? 6.5 : 3.5, key: `br${i}` }));
    at(uT, tag(k === 0 ? 'u = 2 + X' : `u = (2 + X)ω${k === 2 ? '²' : ''}`, 'c-cy small'), 6);
    at(vT, tag(k === 0 ? 'v = 2 − X' : `v = (2 − X)ω${k === 2 ? '' : '²'}`, 'c-mg small'), 6);
    at(cpt(roots[k], 0, 0.03), tag(`u + v = ${A.rootExact}`, 'c-vi'), 10, [0.4, 1]);
    at(cpt(0, 0, 0), tag(L('√−121：实轴上无根号', '√−121: no root on the real line'), 'c-ik small'), 2, [-1, 0.6]);
    // the four-beat clock of X
    pushPrism(G.dm, disc(CLK[0], CLK[1], CR + 0.1, 32), -0.06, 0);
    sc.line(circlePts(CLK, CR, 72, 0.006), { color: P.ink, width: 1.2, alpha: 0.8 });
    const ph = TAU * l, beat = Math.min(4, Math.floor(4 * l + 1e-9));
    for (let j = 0; j < 4; j++) {
      const p = [CLK[0] + CR * Math.cos(j * PI / 2), CLK[1] + CR * Math.sin(j * PI / 2), 0.02];
      sc.bead(p, { color: j <= beat - 1 || beat === 4 ? P.cyan : P.dim, r: 4.5, key: `bc${j}` });
      at(p, tag(A.clock[j], 'c-cy small'), 3, [Math.cos(j * PI / 2), -Math.sin(j * PI / 2)], true);
    }
    sc.arrow([CLK[0], CLK[1], 0.03], [CLK[0] + 0.85 * CR * Math.cos(ph), CLK[1] + 0.85 * CR * Math.sin(ph), 0.03], { color: P.violet, width: 2.2, headSize: 8 });
    at([CLK[0], CLK[1] - CR, 0], tag('X⁴ = 1', 'c-vi small'), 5, [0, 1]);
    drawRoles('bomb', G, false);
    return bombAnchor(S.lam);
  }

  /* -- scene 3: ℤ, ℝ, ℂ and 𝓗 side by side, with an enumeration rail under them -- */
  function travCenters() { return S.tfocus === 'all' ? { z: -2.3, r: -0.78, c: 0.78, h: 2.3 } : { [S.tfocus]: 0 }; }
  function travRail() { const cs = Object.values(travCenters()); return [Math.min(...cs) - 0.6, Math.max(...cs) + 0.6]; }
  const travAnchor = (lam) => { const [a, b] = travRail(); return [a + (b - a) * clamp(lam, 0, 1), -0.9, 0.02]; };
  function travFitPts() {
    const pts = [], C = travCenters();
    for (const [key, cx] of Object.entries(C)) {
      if (key === 'h') pts.push([cx - 0.62, -0.62, 0], [cx + 0.62, 0.62, 0], [cx, 0, 0.66]);
      else if (key === 'z') pts.push([cx - 0.62, -0.32, 0], [cx + 0.62, 0.32, 0.64]);
      else pts.push([cx - 0.55, -0.55, 0], [cx + 0.55, 0.55, 0], [cx + 0.45, 0.45, key === 'r' ? 1.12 : 1.12]);
    }
    const [a, b] = travRail(); pts.push([a, -0.95, 0], [b, -0.95, 0]);
    return pts;
  }
  function drawTraversal(Mx, at) {
    const A = Mx.trav, G = roleMeshes(), C = travCenters(), eps = 2 ** -A.epsExponent, HM = 2.2;
    if (C.z != null) {
      const cx = C.z;
      pushSpan(G.dm, [cx - 0.62, -0.3, -0.06], [cx + 0.62, 0.3, 0]);
      A.candidates.forEach(({ d, rem }) => {
        const x = cx - 0.48 + (d - 2) * 0.16, h = 0.06 + 0.1 * rem, lit = d <= 1 + A.scanned;
        pushSpan(lit ? (rem === 0 ? G.vi : G.cy) : G.dm, [x - 0.05, -0.05, 0], [x + 0.05, 0.05, h]);
        if (d === 5 && lit) at([x, 0, h], tag('65 mod 5 = 0', 'c-vi'), 9, [0.2, -1]);
      });
      at([cx - 0.62, 0.3, 0], tag(L(`ℤ：试除至多 ${A.maxChecks} 次`, `ℤ: at most ${A.maxChecks} checks`), 'c-cy small'), 6, [-0.5, -1]);
    }
    if (C.r != null) {
      const cx = C.r;
      pushSpan(G.dm, [cx - 0.56, -0.13, -0.06], [cx + 0.56, 0.13, 0]);
      sc.line([[cx - 0.5, 0, 0.004], [cx + 0.5, 0, 0.004]], { color: P.ink, width: 1.4 });
      for (let i = 0; i < A.n; i++) {
        const [p, q] = RATS[i], x = cx - 0.5 + p / q, w = eps * 2 ** -(i + 1);
        pushSpan(G.mg, [x - w / 2, -0.07, 0], [x + w / 2, 0.07, 0.035]);
        if (i < 12) sc.bead([x, 0, 0.05], { color: P.cyan, r: 2.6, key: `tr${i}` });
      }
      pushSpan(G.vi, [cx + 0.36, 0.2, 0], [cx + 0.46, 0.3, Math.max(0.006, A.coverTotalFloat * HM)]);
      sc.line([[cx + 0.33, 0.25, eps * HM], [cx + 0.49, 0.25, eps * HM]], { color: P.ink, width: 1.3, dash: [4, 3] });
      at([cx + 0.41, 0.25, A.coverTotalFloat * HM], tag(`λ₁ ≤ ${A.coverTotal}`, 'c-vi small'), 8, [1, -0.4]);
      at([cx - 0.5, 0, 0], tag(L('ℝ：可数覆盖', 'ℝ: countable cover'), 'c-mg small'), 6, [-0.6, 1]);
    }
    if (C.c != null) {
      const cx = C.c;
      pushSpan(G.dm, [cx - 0.5, -0.5, -0.06], [cx + 0.5, 0.5, 0]);
      for (let i = 0; i < A.n; i++) {
        const [a, b, q] = GRATS[i], x = cx - 0.5 + a / q, y = -0.5 + b / q, s = Math.sqrt(eps * 2 ** -(i + 1));
        pushSpan(G.mg, [x - s / 2, y - s / 2, 0], [x + s / 2, y + s / 2, 0.025]);
        if (i < 12) sc.bead([x, y, 0.04], { color: P.cyan, r: 2.6, key: `tc${i}` });
      }
      pushSpan(G.vi, [cx + 0.36, 0.36, 0], [cx + 0.46, 0.46, Math.max(0.006, A.coverTotalFloat * HM)]);
      sc.line([[cx + 0.33, 0.41, eps * HM], [cx + 0.49, 0.41, eps * HM]], { color: P.ink, width: 1.3, dash: [4, 3] });
      at([cx + 0.41, 0.41, A.coverTotalFloat * HM], tag(`λ₂ ≤ ${A.coverTotal}`, 'c-vi small'), 8, [1, -0.4]);
      at([cx - 0.5, -0.5, 0], tag(L('ℂ：可数覆盖', 'ℂ: countable cover'), 'c-mg small'), 6, [-0.6, 1]);
    }
    if (C.h != null) {
      const cx = C.h, R = 0.6, probes = probeQuantiles(A.d);
      pushPrism(G.dm, disc(cx, 0, R + 0.04, 40), -0.06, 0);
      sc.surface('tr-dome', (al, ph) => [cx + R * Math.sin(al) * Math.cos(ph), R * Math.sin(al) * Math.sin(ph), R * Math.cos(al)], { u: [0, PI / 2], v: [0, TAU], nu: 18, nv: 48, color: P.dim, grid: { every: [3, 6], color: P.ink, alpha: 0.2 } });
      sc.line(circlePts([cx, 0], R + 0.012, 96, 0.012), { color: P.magenta, width: 2.4 });
      const am = Math.acos(Math.sqrt(1 / A.d));
      sc.line(Array.from({ length: 97 }, (_, i) => [cx + (R + 0.01) * Math.sin(am) * Math.cos(TAU * i / 96), (R + 0.01) * Math.sin(am) * Math.sin(TAU * i / 96), (R + 0.01) * Math.cos(am)]), { color: P.ink, width: 1.2, dash: [4, 3] });
      for (let i = 0; i < A.probesShown; i++) {
        const al = Math.acos(Math.sqrt(probes[i])), ph = i * 2.399963229728653, rr = R + 0.02;
        sc.bead([cx + rr * Math.sin(al) * Math.cos(ph), rr * Math.sin(al) * Math.sin(ph), rr * Math.cos(al)], { color: P.cyan, r: 2.4, key: `th${i}` });
      }
      sc.arrow([cx, 0, 0], [cx, 0, R + 0.06], { color: P.violet, width: 2.4, headSize: 9 });
      at([cx, 0, R + 0.06], tag(L('目标 ψ', 'target ψ'), 'c-vi'), 9, [0, -1]);
      at([cx + R, 0, 0.01], tag(L(`𝓗：平均重叠 ${A.meanOverlap}`, `𝓗: mean overlap ${A.meanOverlap}`), 'c-mg small'), 7, [1, 0.6]);
    }
    const [a, b] = travRail();
    sc.line([[a, -0.9, 0.004], [b, -0.9, 0.004]], { color: P.ink, width: 1.3, alpha: 0.7 });
    drawRoles('trav', G, false);
    return travAnchor(S.lam);
  }

  /* -- scene 4: the torus ℤ/5 × ℤ/13, the Gaussian split and the Morton fibre -- */
  const TR0 = 0.95, Tr0 = 0.36, GPOS = [-2.45, 0, -0.38], MPOS = [2.45, 0, 0];
  const nShow = () => ({ torus: S.nview === 'all' || S.nview === 'torus', gauss: S.nview === 'all' || S.nview === 'gauss', morton: S.nview === 'all' || S.nview === 'morton' });
  const torusPt = (u, v, r) => [(TR0 + r * Math.cos(v)) * Math.cos(u), (TR0 + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)];
  const zUV = (z) => [TAU * (z % 13) / 13, TAU * (z % 5) / 5];
  const wrap = (a) => { let x = a; while (x > PI) x -= TAU; while (x <= -PI) x += TAU; return x; };
  function orbitPt(seq, t, lift) {
    const i = Math.floor(clamp(t, 0, seq.length - 1 - 1e-9)), f = clamp(t, 0, seq.length - 1) - i;
    const [u0, v0] = zUV(seq[i]), [u1, v1] = zUV(seq[Math.min(i + 1, seq.length - 1)]);
    return torusPt(u0 + wrap(u1 - u0) * f, v0 + wrap(v1 - v0) * f, Tr0 + lift);
  }
  const n65Anchor = (lam) => {
    const l = clamp(lam, 0, 1), seq = orbitOf(S.nbase === 'a8' ? 8 : 3), sh = nShow();
    if (sh.torus) return orbitPt(seq, l * (seq.length - 1), 0.05);
    if (sh.morton) return v3.lerp([MPOS[0] + 0.1, MPOS[1] + 0.1, MPOS[2] + 0.1], [MPOS[0], MPOS[1], MPOS[2] - 0.78], smooth(l));
    return [GPOS[0] + 0.48 * l, GPOS[1], GPOS[2] + 0.02];
  };
  function n65FitPts() {
    const sh = nShow(), pts = [];
    if (sh.torus) pts.push([-TR0 - Tr0, -TR0 - Tr0, -Tr0], [TR0 + Tr0, TR0 + Tr0, Tr0], [-TR0 - Tr0, TR0 + Tr0, 0], [TR0 + Tr0, -TR0 - Tr0, 0]);
    if (sh.gauss) pts.push([GPOS[0] - 0.6, -0.6, GPOS[2]], [GPOS[0] + 0.6, 0.6, GPOS[2]]);
    if (sh.morton) pts.push([MPOS[0] - 0.42, -0.42, -0.42], [MPOS[0] + 0.42, 0.42, 0.42], [MPOS[0], 0, -0.9]);
    return pts;
  }
  function drawN65(Mx, at) {
    const A = Mx.n65, G = roleMeshes(), sh = nShow(), seq = A.orbit, r = A.order, tau = A.tau, l = clamp(S.lam, 0, 1);
    if (sh.torus) {
      sc.surface('n-torus', (u, v) => torusPt(u, v, Tr0), { u: [0, TAU], v: [0, TAU], nu: 52, nv: 20, color: P.dim, grid: { every: [4, 4], color: P.ink, alpha: 0.24 } });
      const tc = l * r, pts = [];
      for (let i = 0; i <= 120; i++) pts.push(orbitPt(seq, tc * i / 120, 0.05));
      if (tc > 0.01) sc.tube('n-orbit', pts, { width: 3.4, color: P.cyan });
      for (let t = 0; t <= tau; t++) {
        const z = seq[t], p = torusPt(...zUV(z), Tr0 + 0.06), isX = t === r / 2, is42 = z === 42;
        if (t === 0) sc.ring(p, { color: P.ink, r: 8, key: 'n1' });
        else sc.bead(p, { color: isX ? (A.trivial ? P.ink : P.violet) : is42 ? P.magenta : P.cyan, r: isX ? 7 : is42 ? 6 : 4, key: `no${t}` });
        if (isX && t > 0) at(p, tag(`X = ${z} ↔ (${A.Xcrt[0]}, ${A.Xcrt[1]})`, A.trivial ? 'c-ik' : 'c-vi'), 10);
        else if (is42) at(p, tag(L(`τ = ${t}：42`, `τ = ${t}: 42`), 'c-mg small'), 6);
      }
      for (const z of A.squareRootsOfOne) if (z !== 1 && !(tau >= r / 2 && z === A.X)) sc.ring(torusPt(...zUV(z), Tr0 + 0.06), { color: P.ink, r: 5, key: `sq${z}` });
      at(torusPt(...zUV(1), Tr0 + 0.06), tag(`1 = 3⁰`.replace('3', String(A.base)), 'c-ik small'), 5);
      at(torusPt(0, PI / 2, Tr0), tag('ℤ/65 ≅ ℤ/5 × ℤ/13', 'c-ik small'), 3, [0, -1]);
    }
    if (sh.gauss) {
      const [gx, gy, gz] = GPOS, s = 0.06;
      pushPrism(G.dm, disc(gx, gy, 0.6, 40), gz - 0.06, gz);
      sc.line(circlePts([gx, gy], Math.sqrt(65) * s, 96, gz + 0.006), { color: P.ink, width: 1.2, alpha: 0.75 });
      for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) if (x * x + y * y === 65) {
        const hi = (x === 8 && y === 1) ? 'c' : (x === 7 && y === 4) ? 'm' : '';
        sc.bead([gx + x * s, gy + y * s, gz + 0.02], { color: hi === 'c' ? P.cyan : hi === 'm' ? P.magenta : P.dim, r: hi ? 5 : 2.6, key: `g${x}_${y}` });
      }
      const e = smooth(l / 0.6);
      sc.arrow([gx, gy, gz + 0.02], [gx + 8 * s * e, gy + 1 * s * e, gz + 0.02], { color: P.cyan, width: 2.2, headSize: 8 });
      sc.arrow([gx, gy, gz + 0.02], [gx + 7 * s * e, gy + 4 * s * e, gz + 0.02], { color: P.magenta, width: 2.2, headSize: 8 });
      at([gx + 8 * s, gy + s, gz], tag('8² + 1²', 'c-cy small'), 6, [1, 0.3]);
      at([gx + 7 * s, gy + 4 * s, gz], tag('7² + 4²', 'c-mg small'), 6, [1, -0.6]);
      at([gx, gy - 0.6, gz], tag(`gcd(${A.gauss.minus}, 65) = ${A.gauss.gcdMinus} · gcd(${A.gauss.plus}, 65) = ${A.gauss.gcdPlus}`, 'c-vi small'), 8, [0, 1]);
    }
    if (sh.morton) {
      const [mx, my, mz] = MPOS, e = A.collapse, tgt = [mx, my, mz - 0.78];
      for (let w = 0; w < 64; w++) {
        const d0 = w & 3, d1 = (w >> 2) & 3, d2 = (w >> 4) & 3, c = [mx + (d0 - 1.5) * 0.2, my + (d1 - 1.5) * 0.2, mz + (d2 - 1.5) * 0.2], inF = FIBER7.includes(w);
        pushBox3(w === 42 ? G.vi : w === 63 ? G.ik : inF ? G.mg : G.dm, c, 0.055, 0.055, 0.055);
        if (inF && e > 0.001) sc.line([c, v3.lerp(c, tgt, e)], { color: P.ink, width: 1.1, dash: [3, 3], alpha: 0.8 });
      }
      pushPrism(G.dm, disc(mx, my, 0.14, 24), tgt[2] - 0.08, tgt[2] - 0.04);
      sc.bead(tgt, { color: P.violet, r: 7, key: 'mt' });
      at(tgt, tag(L('G = 7：8 → 1', 'G = 7: 8 → 1'), 'c-vi'), 8, [0, 1]);
      at([mx + 0.3, my + 0.3, mz + 0.3], tag('63 = 333₄', 'c-ik small'), 5, [1, -1]);
      at([mx + 0.1, my + 0.1, mz + 0.1], tag('42 = 222₄', 'c-vi small'), 6, [-1, -1]);
    }
    drawRoles('n65', G, false);
    return n65Anchor(S.lam);
  }

  /* -- scene 5: the quotient constructor -- */
  const QH = 1.15;
  const qLog = (c) => { const a = c < 0n ? -c : c; return a === 0n ? 0 : Math.log2(Number(a) + 1); };
  function qOrbitPt(qpoly, coeffs, k, K) {
    const c = coeffs.map(Number);
    if (qpoly === 'x2p1') return [0.7 * c[0], 0.7 * c[1], -0.9 + 1.8 * k / K];
    if (qpoly === 'x2m2') { const n = Math.hypot(c[0], c[1]) || 1, rr = 0.35 + 0.09 * Math.log2(n); return [rr * c[0] / n, rr * c[1] / n, -0.9 + 1.8 * k / K]; }
    if (qpoly === 'bomb') { const u = v3.unit([c[0], c[1], c[2]]); return v3.scale(u, 0.84); }
    const b = c.map((x) => ((x % 2) + 2) % 2), s = b[3] ? 0.42 : 0.84;
    return [(b[0] - 0.5) * s * 2, (b[1] - 0.5) * s * 2, (b[2] - 0.5) * s * 2];
  }
  function qOrbitPts(qpoly) {
    const D = POLYS[qpoly], pw = powMod(D.P, D.K, qpoly === 'x4x1');
    return pw.map((c, k) => qOrbitPt(qpoly, c, k, D.K));
  }
  function qOrbitAt(qpoly, t) {
    const pts = qOrbitPts(qpoly), i = Math.floor(clamp(t, 0, pts.length - 1 - 1e-9)), f = clamp(t, 0, pts.length - 1) - i, a = pts[i], b = pts[Math.min(i + 1, pts.length - 1)];
    if (qpoly === 'bomb') return v3.scale(v3.slerp(v3.unit(a), v3.unit(b), f), 0.86);
    return v3.lerp(a, b, f);
  }
  const qX = (j, n) => (j - n / 2) * 0.3;
  function quotAnchor(lam) {
    const D = POLYS[S.qpoly], l = clamp(lam, 0, 1);
    if (S.qlens === 'orbit') return qOrbitAt(S.qpoly, l * D.K);
    const n = D.f.length - 1, m = D.P.length - 1, jx = n - l * (n - m + 1);
    return [qX(jx, n), -0.95, 0.02];
  }
  function quotFitPts() {
    const D = POLYS[S.qpoly];
    if (S.qlens === 'remainder') { const n = D.f.length - 1; return [[qX(-0.6, n), -1.0, -0.5], [qX(n + 0.6, n), 0.75, QH], [qX(-0.6, n), 0.75, QH], [qX(n + 0.6, n), -1.0, -0.5]]; }
    if (S.qpoly === 'bomb' || S.qpoly === 'x4x1') return [[-0.95, -0.95, -0.95], [0.95, 0.95, 0.95], [-0.95, 0.95, 0.95], [0.95, -0.95, -0.95]];
    return [[-0.85, -0.85, -1.02], [0.85, 0.85, 1.0], [-0.85, 0.85, 1.0], [0.85, -0.85, -1.02]];
  }
  function drawQuotient(Mx, at) {
    const A = Mx.quot, G = roleMeshes(), D = POLYS[S.qpoly];
    if (S.qlens === 'remainder') {
      const n = D.f.length - 1, m = D.P.length - 1, steps = reduceSteps(D.f, D.P), s = A.stepsShown, cur = steps[s].coeffs, nextJ = n - s;
      pushSpan(G.dm, [qX(-0.6, n), -0.78, -0.06], [qX(n + 0.6, n), 0.72, 0]);
      sc.line([[qX(m - 0.5, n), -0.8, 0.004], [qX(m - 0.5, n), 0.74, 0.004]], { color: P.ink, width: 1.3, dash: [5, 3] });
      const bar = (g, j, y, c) => { const h = c === 0n ? 0.012 : Math.sign(Number(c)) * (0.06 + 0.15 * qLog(c)); pushSpan(g, [qX(j, n) - 0.08, y - 0.08, Math.min(0, h)], [qX(j, n) + 0.08, y + 0.08, Math.max(0, h)]); return h; };
      for (let j = 0; j <= n; j++) {
        const c0 = D.f[j], c1 = cur[j];
        bar(c0 === 0n ? G.dm : j < m ? G.cy : G.mg, j, 0.42, c0);
        const g = c1 === 0n ? G.dm : j === nextJ && j >= m ? G.vi : j < m ? G.cy : G.mg, h1 = bar(g, j, -0.42, c1);
        if (c1 !== 0n) at([qX(j, n), -0.42, h1], tag(mn(c1.toString()), j < m ? 'c-cy small' : 'c-mg small'), j < m ? 6 : 4, [0, h1 >= 0 ? -1 : 1], true);
      }
      if (s > 0) {
        const jl = steps[s].j, cl = BigInt(steps[s].c);
        if (cl !== 0n) for (let i = 0; i < m; i++) if (D.P[i] !== 0n) {
          const a = [qX(jl, n), -0.42, 0.25], b = [qX(jl - m + i, n), -0.42, 0.25], mid = v3.add(v3.lerp(a, b, 0.5), [0, 0, 0.35]);
          sc.line(Array.from({ length: 17 }, (_, t) => { const u = t / 16; return v3.add(v3.scale(a, (1 - u) * (1 - u)), v3.add(v3.scale(mid, 2 * u * (1 - u)), v3.scale(b, u * u))); }), { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.85 });
        }
      }
      for (let j = 0; j <= n; j++) at([qX(j, n), 0.52, 0], tag(j === 0 ? '1' : j === 1 ? 'X' : `X${sup(j)}`, 'c-dm small'), 2, [0, -1], true);
      at([qX(n, n), 0.42, 0.3], tag(L(`抬升 f = ${A.lifted}`, `lifted f = ${A.lifted}`), 'c-mg'), 8, [1, -1]);
      at([qX(0, n), -0.42, 0.2], tag(L(`余式 ${s === A.divisionSteps ? A.remainder : '…'}`, `remainder ${s === A.divisionSteps ? A.remainder : '…'}`), 'c-cy'), 9, [-1, 0.5]);
      drawRoles('quot', G, true);
      return quotAnchor(S.lam);
    }
    const pts = qOrbitPts(S.qpoly), kc = A.kContinuous, kShown = A.kShown;
    if (S.qpoly === 'x2p1' || S.qpoly === 'x2m2') {
      pushPrism(G.dm, disc(0, 0, 0.9, 40), -1.08, -1.02);
      sc.line([[0, 0, -1.0], [0, 0, 0.98]], { color: P.ink, width: 1, dash: [4, 4], alpha: 0.6 });
      sc.line([[0.7, 0, -1.0], [0, 0.7, -1.0], [-0.7, 0, -1.0], [0, -0.7, -1.0]], { color: P.ink, width: 1.1, dash: [4, 3], alpha: 0.6, close: S.qpoly === 'x2p1' });
      at([0.7, 0, -1.0], tag('1', 'c-ik small'), 2, [1, 0.3], true);
      at([0, 0.7, -1.0], tag('X', 'c-ik small'), 2, [0.3, -1], true);
    } else if (S.qpoly === 'bomb') {
      sc.surface('q-sphere', (th, ph) => [0.8 * Math.sin(th) * Math.cos(ph), 0.8 * Math.sin(th) * Math.sin(ph), 0.8 * Math.cos(th)], { u: [0, PI], v: [0, TAU], nu: 28, nv: 56, color: P.dim, grid: { every: [4, 7], color: P.ink, alpha: 0.18 } });
      const lim = v3.scale(v3.unit([1, 4, 1]), 1.02);
      sc.arrow([0, 0, 0], lim, { color: P.violet, width: 2.4, headSize: 10 });
      at(lim, tag('(1 + 4X + X²)/33', 'c-vi small'), 7);
    } else {
      const V = Array.from({ length: 16 }, (_, w) => qOrbitPt('x4x1', [w & 1, (w >> 1) & 1, (w >> 2) & 1, (w >> 3) & 1].map(BigInt), 0, 1));
      for (let w = 0; w < 16; w++) for (let bit = 0; bit < 4; bit++) { const w2 = w ^ (1 << bit); if (w2 > w) sc.line([V[w], V[w2]], { color: P.ink, width: 1, alpha: 0.4 }); }
      const visited = new Set(); for (let k = 0; k <= kShown; k++) visited.add(pts[k].join(','));
      for (let w = 0; w < 16; w++) pushBox3(w === 0 ? G.dm : visited.has(V[w].join(',')) ? G.cy : G.dm, V[w], 0.045, 0.045, 0.045);
    }
    const segments = Math.max(1, Math.ceil(kc * 12));
    const path = Array.from({ length: segments + 1 }, (_, i) => qOrbitAt(S.qpoly, kc * i / segments));
    if (kc > 0.01) sc.tube('q-orbit', path, { width: 3.6, color: P.cyan });
    for (let k = 0; k <= kShown; k++) {
      const per = S.qpoly === 'x4x1' ? A.mod2Period : A.period, p = pts[k], cur = k === kShown, back = per != null && k > 0 && k % per === 0;
      if (k === 0 || back) sc.ring(p, { color: P.ink, r: 8, key: `qr${k}` });
      if (S.qpoly !== 'x4x1' || cur) sc.bead(p, { color: cur ? P.violet : P.cyan, r: cur ? 6 : 3.8, key: `qb${k}` });
      if (cur || k === 0) at(p, tag(`X${sup(k)} ≡ ${S.qpoly === 'x4x1' ? A.mod2Orbit[k] : A.orbit[k]}`, cur ? 'c-vi' : 'c-ik small'), cur ? 10 : 4);
    }
    drawRoles('quot', G, S.qpoly === 'x4x1');
    return quotAnchor(S.lam);
  }

  const FITS = { cut: cutFitPts, bombelli: bombFitPts, traversal: travFitPts, n65: n65FitPts, quotient: quotFitPts };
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
  const DRAW = { cut: drawCut, bombelli: drawBombelli, traversal: drawTraversal, n65: drawN65, quotient: drawQuotient };
  const ANCHOR = { cut: cutAnchor, bombelli: bombAnchor, traversal: travAnchor, n65: n65Anchor, quotient: quotAnchor };
  function drawStage(Mx) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight, thumb = TRV.thumbMode;
    const huds = thumb ? [] : hudBoxes();
    const area = thumb ? { x: 24, y: 24, w: W - 48, h: H - 48 } : safeRect(W, H, huds);
    if (!dragging) fitTo(area, W, H);
    OBST = huds.slice(); BOUNDS = { x: 6, y: 6, w: W - 12, h: H - 12 }; LB = [];
    const tags = [];
    const at = (p, t, pri, dir, near) => { if (!thumb) tags.push({ p, html: t.html, cls: t.cls, pri: pri || 0, dir, near }); };
    sc.begin();
    const anchor = DRAW[S.scene](Mx, at);
    sc.end();
    const hq = anchor && !thumb ? sc.p(anchor) : null;
    if (hq) OBST.push({ x: hq[0] - 18, y: hq[1] - 18, w: 36, h: 36 });
    placeHandle(hq);
    if (!thumb) {
      const cen = sc.p(sceneCentre());
      tags.forEach((t, k) => {
        const q = sc.p(t.p), dir = t.dir ? [t.dir[0], t.dir[1]] : [q[0] - cen[0] || 0.01, q[1] - cen[1] || -1];
        LB.push({ key: `t${k}`, q, html: t.html, cls: t.cls, pri: t.pri, dir, r: t.near ? 6 : 10 });
      });
      placeLabels();
    } else PLACED = [];
    FRAME = { W, H, area, handle: hq ? { x: hq[0], y: hq[1] } : null, unit: sc.unit, cx: sc.cx, cy: sc.cy };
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
  function valueAtPoint(x, y) {
    const distanceTolerance = 1e-9;
    let best = S.lam, bd = Infinity;
    for (let k = 0; k <= 200; k++) {
      const candidate = k / 200, a = anchorAt(candidate);
      if (!a) continue;
      const q = sc.p(a), dd = Math.hypot(q[0] - x, q[1] - y);
      // At a shared projected point, stay on the orbit near the current progress.
      if (dd < bd - distanceTolerance ||
          (Math.abs(dd - bd) <= distanceTolerance && Math.abs(candidate - S.lam) < Math.abs(best - S.lam))) {
        bd = dd; best = candidate;
      }
    }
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
  const fmtProg = (t) => {
    const v = clamp(t, 0, 1);
    if (v === 0 || v === 1) return fix(v, 2);
    const two = fix(v, 2);
    return two === '0.00' || two === '1.00' ? fix(v, 3) : two;
  };
  const LEGENDS = {
    cut: () => [['cy', L('无切：内联树与叶', 'cut-free: inlined tree and leaves')], ['mg', S.lens === 'alg' ? L('切公式 X 的拱桥', 'arch of the cut formula X') : L('隐去的新结构', 'the hidden new structure')], ['vi', L('当前定义 Xₖ', 'current definition Xₖ')], ['dm', L('子公式凸包', 'subformula hull')]],
    bombelli: () => (S.bview === 'clock'
      ? [['cy', L('Xⁿ 的抬升与实部', 'lifted Xⁿ and its real part')], ['vi', L('当前一拍', 'current beat')], ['dm', L('底座', 'plinth')]]
      : [['cy', 'u = 2 + X · uˢ'], ['mg', 'v = 2 − X · vˢ'], ['vi', L('实根与 X 的相位针', 'real root and the hand of X')], ['dm', L('复平面', 'complex plane')]]),
    traversal: () => [['cy', L('扫过的候选 · 枚举点 · 探针', 'candidates swept · enumerated points · probes')], ['mg', L('可数覆盖 · 正交赤道', 'countable covers · orthogonal equator')], ['vi', L('因子 5 · 覆盖总量 · 目标 ψ', 'factor 5 · cover total · target ψ')], ['dm', L('平板与半球', 'plates and hemisphere')]],
    n65: () => [['cy', S.nbase === 'a8' ? '8^τ mod 65' : '3^τ mod 65 · 8² + 1²'], ['mg', L('穿过 42 · 7² + 4² · 纤维', 'through 42 · 7² + 4² · fibre')], ['vi', S.nbase === 'a8' ? L('目标 7', 'target 7') : L('X = 14 · 目标 7', 'X = 14 · target 7')], ['dm', 'ℤ/5 × ℤ/13']],
    quotient: () => (S.qlens === 'remainder'
      ? [['cy', L('余式槽 deg < m', 'remainder slots deg < m')], ['mg', L('抬升的高次项', 'lifted high terms')], ['vi', L('当前主元', 'current pivot')], ['dm', L('零系数', 'zero coefficients')]]
      : [['cy', L('Xᵏ mod P 的相位轨道', 'phase orbit of Xᵏ mod P')], ['vi', L('当前一拍', 'current beat')], ['ik', L('回到 1', 'back at 1')], ['dm', S.qpoly === 'x4x1' ? '𝔽₂⁴' : L('底座', 'plinth')]])
  };
  function hudText(Mx) {
    const alg = S.lens === 'alg', lt = fmtProg(S.lam);
    let big = '', sub = '';
    if (S.scene === 'cut') {
      const A = Mx.cut;
      big = alg ? L('无切推导 vs 设 [X]：切规则', 'Cut-free derivation vs positing [X]: the cut rule') : L('计算困在凸包里，证明抬起新结构', 'Computation stays in the hull, proof lifts a new structure');
      sub = `k = ${A.k} · ${L('DAG', 'DAG')} ${A.dagSteps} ${L('步', 'steps')} · ${L('内联', 'inlined')} 2${sup(A.k)} = ${A.inlineLeaves} · Γ ⊢ X, Γ, X ⊢ C ⟹ Γ ⊢ C`;
    } else if (S.scene === 'bombelli') {
      const A = Mx.bomb;
      big = alg ? L('邦贝利：x³ = 15x + 4 与 ℤ[X]/(X² + 1)', 'Bombelli: x³ = 15x + 4 and ℤ[X]/(X² + 1)') : L('四拍时间钟穿过 √−121', 'A four-beat time clock crosses √−121');
      sub = S.bview === 'clock' ? `X⁰..X⁴ = ${A.clock.join(', ')} · X⁴ = 1` : `(2 ± X)³ = 2 ± 11X · uv = ${A.uv} · u + v = ${A.rootExact}${A.k ? ` ≈ ${fix(A.rootFloat, 4)}` : ''} · 4³ = 64`;
    } else if (S.scene === 'traversal') {
      const A = Mx.trav;
      big = alg ? L('遍历：ℤ 有限，ℝ ℂ 测度零，𝓗 正交', 'Enumeration: finite in ℤ, null in ℝ and ℂ, orthogonal in 𝓗') : L('丢了时间，空间盲扫就破产', 'Without time, blind spatial sweeps fail');
      sub = `ℤ ${A.scanned}/${A.maxChecks} · ε = ${A.eps} · n = ${A.n} · Σ = ${A.coverTotal} · d = ${A.d}: 𝔼p = ${A.meanOverlap}`;
    } else if (S.scene === 'n65') {
      const A = Mx.n65;
      big = alg ? L(`N = 65：${A.base}^τ mod 65`, `N = 65: ${A.base}^τ mod 65`) : L('半周期重新打开时间', 'The half period reopens time');
      sub = `τ = ${A.tau}/${A.order} · z = ${A.zNow} · X = ${A.X} · gcd(${A.X - 1}, 65) = ${A.gcdMinus} · gcd(${A.X + 1}, 65) = ${A.gcdPlus}${A.trivial ? L(' · 平凡', ' · trivial') : ''}`;
    } else {
      const A = Mx.quot;
      big = alg ? L(`商环 ℤ[X]/(${A.P})`, `Quotient ℤ[X]/(${A.P})`) : L(`抬升与投影：${A.P}`, `Lift and projection: ${A.P}`);
      sub = S.qlens === 'remainder'
        ? `f = ${A.lifted} → ${A.steps[A.stepsShown].str} · ${A.stepsShown}/${A.divisionSteps}`
        : `X${sup(A.kShown)} ≡ ${S.qpoly === 'x4x1' ? A.mod2Orbit[A.kShown] + ' (mod 2)' : A.orbit[A.kShown]} · ${A.period ? L(`周期 ${A.period}`, `period ${A.period}`) : A.mod2Period ? L(`模 2 周期 ${A.mod2Period}`, `period ${A.mod2Period} mod 2`) : L('ℤ 上不闭合', 'no closure over ℤ')}`;
    }
    if (S.lam < 1) sub += ` · λ = ${lt}`;
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub;
    $('legend').innerHTML = LEGENDS[S.scene]().map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  function gridCells(cells) {
    $('orbitGrid').innerHTML = cells.map((c) => `<span class="b ${c.cls || 'dm'}${c.on ? ' on' : ''}${c.sel ? ' sel' : ''}${c.off ? ' off' : ''}" title="${c.title || ''}">${c.t}</span>`).join('');
  }
  function drawText(Mx) {
    const sn = S.scene, C = Mx.cut, B = Mx.bomb, T = Mx.trav, N = Mx.n65, Q = Mx.quot;
    $('roCut').innerHTML = `k = ${C.k}/${C.kMax} · ${L('DAG 节点', 'DAG nodes')} ${C.dagNodes} · ${L('步', 'steps')} ${C.dagSteps} · ${L('内联叶', 'inlined leaves')} ${C.inlineLeaves} · ${L('内联节点', 'inlined nodes')} ${C.inlineNodes} · ${L('叶/步', 'leaves/steps')} = ${C.leavesOverSteps} · Lₖ = 2ᵏ ${C.recurrenceOk ? '✓' : '✗'} (NUM)`;
    $('roBomb').innerHTML = `(q/2)² − (p/3)³ = ${mn(B.discriminant)} · u² = ${B.u2} · u³ = ${B.u3} · v³ = ${B.v3} · uv = ${B.uv} · u + v = ${B.uPlusV} · 4³ − 15·4 − 4 = ${B.cubicAt4} · ${B.factorization} · ${L('分支', 'branch')} ω${sup(B.k)}: ${B.rootExact} ≈ ${fix(B.rootFloat, 6)} (MODEL ≈, |x³ − 15x − 4| = ${B.residual === 0 ? '0' : Math.abs(B.residual).toExponential(1)})`;
    $('roTrav').innerHTML = `${L(`ℤ：候选 2..${T.sqrtFloor}，第 ${T.checksToFirst} 次检验停在 d = ${T.firstDivisor}（至多 ${T.maxChecks} 次）`, `ℤ: candidates 2..${T.sqrtFloor}, stops at d = ${T.firstDivisor} on check ${T.checksToFirst} (at most ${T.maxChecks})`)} · ℝ/ℂ: ε = ${T.eps}, n = ${T.n}, Σ = ε(1 − 2⁻ⁿ) = ${T.coverTotal} &lt; ε · 𝓗: d = ${T.d}, 𝔼p = ${T.meanOverlap} (${L('样本均值', 'sample mean')} ≈ ${fix(T.sampleMean, 4)}), p &lt; 1/8: ${T.belowEighth}/${PROBES} · ℓ²: ‖eⱼ − eₖ‖ = √2`;
    $('roN65').innerHTML = `${N.base}^τ mod 65 = [${N.orbit.join(', ')}] · r = ${N.order} (ord₅ = ${N.ordMod5}, ord₁₃ = ${N.ordMod13}) · X = ${N.X} ↔ (${N.Xcrt.join(', ')}) · X² ≡ ${N.Xsquared} · gcd = ${N.gcdMinus}, ${N.gcdPlus}${N.trivial ? L('（平凡）', ' (trivial)') : ''} · √1 = {${N.squareRootsOfOne.join(', ')}} · 65 = 8² + 1² = 7² + 4² → gcd = ${N.gauss.gcdMinus}, ${N.gauss.gcdPlus} · G = 7 ↦ {${N.mortonFiber7.join(', ')}}`;
    $('roQuot').innerHTML = `P = ${Q.P} · Xᵏ: ${Q.orbit.slice(0, 7).join(', ')}… · ${Q.period ? L(`周期 ${Q.period}`, `period ${Q.period}`) : L('ℤ 上不闭合', 'no closure over ℤ')}${Q.projectivePeriod ? L(` · 标量于 X${sup(Q.projectivePeriod)}`, ` · scalar at X${sup(Q.projectivePeriod)}`) : ''}${Q.mod2Period ? L(` · 模 2 周期 ${Q.mod2Period}`, ` · period ${Q.mod2Period} mod 2`) : ''} · ${Q.lifted} = ${Q.liftedStr} ↦ ${Q.remainder}`;
    let key = '', keySub = '', gl = '', gt = '';
    if (sn === 'cut') {
      key = `2${sup(C.k)} = ${C.inlineLeaves}`; keySub = L(` 片叶 vs ${C.dagSteps} 步`, ` leaves vs ${C.dagSteps} steps`);
      gl = L('深度 k 的内联叶数', 'Inlined leaves by depth k'); gt = `L = ${C.table.map((r) => r.leaves).join(', ')}`;
      gridCells(C.table.filter((r) => r.k <= C.kMax).map((r) => ({ t: `${r.k}:${r.leaves}`, cls: r.k === C.k ? 'mg' : 'cy', on: r.k <= C.k, sel: r.k === C.k })));
    } else if (sn === 'bombelli') {
      key = `u + v = ${B.rootExact}`; keySub = ` · uv = ${B.uv}`;
      gl = L('X 的四拍钟与两支立方', 'The four-beat clock of X and the two cubes'); gt = `X⁴ = 1 · u³ = ${B.u3} · v³ = ${B.v3}`;
      gridCells(B.clock.map((c, n) => ({ t: c, cls: 'cy', on: n <= Math.floor(4 * S.lam + 1e-9), sel: n === Math.min(4, Math.floor(4 * S.lam + 1e-9)) })).concat([{ t: B.u3, cls: 'cy', on: true }, { t: B.v3, cls: 'mg', on: true }]));
    } else if (sn === 'traversal') {
      key = S.tfocus === 'h' ? `𝔼p = ${T.meanOverlap}` : S.tfocus === 'z' ? `65 mod ${T.firstDivisor} = 0` : `Σ = ${T.coverTotal}`; keySub = S.tfocus === 'h' ? ` · d = ${T.d}` : S.tfocus === 'z' ? ` · ${T.checksToFirst}/${T.maxChecks}` : ` &lt; ε = ${T.eps}`;
      gl = L('ℤ 中 65 mod d', '65 mod d in ℤ'); gt = T.candidates.map((c) => `${c.d}:${c.rem}`).join(' · ');
      gridCells(T.candidates.map((c) => ({ t: `${c.d}|${c.rem}`, cls: c.rem === 0 ? 'vi' : 'cy', on: c.d <= 1 + T.scanned, off: c.d > T.firstDivisor, sel: c.d === 1 + T.scanned })));
    } else if (sn === 'n65') {
      key = N.trivial ? `X = ${N.X} ≡ −1` : `X = ${N.X}`; keySub = ` · gcd = ${N.gcdMinus}, ${N.gcdPlus}`;
      gl = L(`${N.base}^τ mod 65 的轨道`, `The orbit ${N.base}^τ mod 65`); gt = `τ = ${N.tau} → ${N.zNow}`;
      gridCells(N.orbit.map((z, t) => ({ t: String(z), cls: t === N.order / 2 ? (N.trivial ? 'ik' : 'vi') : z === 42 ? 'mg' : 'cy', on: t <= N.tau, sel: t === N.tau })));
    } else {
      key = S.qlens === 'remainder' ? Q.remainder : `X${sup(Q.kShown)} ≡ ${S.qpoly === 'x4x1' ? Q.mod2Orbit[Q.kShown] : Q.orbit[Q.kShown]}`; keySub = S.qlens === 'remainder' ? ` = ${Q.lifted} mod (${Q.P})` : ` mod (${Q.P}${S.qpoly === 'x4x1' ? ', 2' : ''})`;
      gl = L('Xᵏ mod P 的余式', 'Remainders of Xᵏ mod P'); gt = (S.qpoly === 'x4x1' ? Q.mod2Orbit : Q.orbit).slice(0, Q.K + 1).length + L(' 拍', ' beats');
      gridCells((S.qpoly === 'x4x1' ? Q.mod2Orbit : Q.orbit).slice(0, Math.min(14, Q.K + 1)).map((s, k) => ({ t: s, title: `X${sup(k)}`, cls: k === Q.kShown ? 'vi' : 'cy', on: k <= Q.kShown, sel: k === Q.kShown })));
    }
    $('roKeyLabel').innerHTML = L('主读数', 'Key readout'); $('roKey').innerHTML = key; $('roKeySub').innerHTML = keySub;
    $('roGridLabel').innerHTML = gl; $('roGrid').innerHTML = gt;
    $('targetPill').innerHTML = `<strong>${{ cut: 'Γ ⊢ C', bombelli: 'x = 4', traversal: '1/d', n65: 'X = 14', quotient: Q.P }[sn]}</strong>`;
    $('lensPill').innerHTML = S.lens === 'alg' ? L('精确代数透镜', 'EXACT ALGEBRA LENS') : L('四进制时间读法', 'QUATERNARY-TIME READING');
    $('ctlNote').innerHTML = {
      cut: L('选择：深度上限 k ≤ 6（64 片叶）或 k ≤ 10（1024 片叶）；只看无切、只看设 [X] 或两侧对照。λ 增加深度 k。', 'Choices: depth up to 6 (64 leaves) or 10 (1024 leaves); cut-free only, the cut on [X] only or both. λ raises the depth k.'),
      bombelli: L('选择：三对立方根分支（和为 4、−2 − √3、−2 + √3）；路径视图或 X 的四拍钟。λ 先把 s 从 1 推到 3，再合成 u + v。', 'Choices: the three pairs of cube-root branches (sums 4, −2 − √3, −2 + √3); the path view or the four-beat clock of X. λ first raises s from 1 to 3, then adds u + v.'),
      traversal: L('选择：ℤ、ℝ、ℂ、𝓗 同台或单看；维数 d = 2、8、64。λ 推进枚举：试除次数、枚举点数 n、ε 与探针数。', 'Choices: ℤ, ℝ, ℂ and 𝓗 together or one at a time; dimension d = 2, 8, 64. λ advances the enumeration: checks, the number n of points, ε and the probe count.'),
      n65: L('选择：底数 3（阶 12）或 8（8² ≡ −1）；环面、高斯分裂、莫顿纤维或全部。λ 推进时间 τ。', 'Choices: base 3 (order 12) or 8 (8² ≡ −1); the torus, the Gaussian split, the Morton fibre or all. λ advances the time τ.'),
      quotient: L('选择：P = X² + 1、X² − 2、X³ − 15X − 4、X⁴ + X + 1；相位轨道或长除法投影。λ 推进幂次 k 或除法步。', 'Choices: P = X² + 1, X² − 2, X³ − 15X − 4, X⁴ + X + 1; the phase orbit or the long-division projection. λ advances the power k or the division step.')
    }[sn];
    $('roNote').innerHTML = L('读数中的整数、余式、gcd 与分数是页面精确算出的有限实例（NUM）；带 ≈ 的是浮点（MODEL）。', 'Integers, remainders, gcds and fractions in the readouts are finite instances computed exactly on the page (NUM); values marked ≈ are floating point (MODEL).');
    $('hint').innerHTML = L('拖舞台转动视角，滚轮缩放（书内需捏合），拖琥珀圆环或时间轴改 λ，L 切换透镜', 'Drag the stage to orbit, wheel to zoom (pinch inside a book), drag the amber ring or the rail to change λ, L switches the lens');
    $('formula').innerHTML = {
      cut: 'Γ ⊢ X · Γ, X ⊢ C ⟹ Γ ⊢ C · Lₖ = 2ᵏ', bombelli: '(2 ± X)³ ≡ 2 ± 11X (mod X² + 1) · x = 4',
      traversal: 'λ(⋃ₙ Iₙ) ≤ Σ ε·2⁻⁽ⁿ⁺¹⁾ = ε · 𝔼|⟨ψ, φ⟩|² = 1/d', n65: '3⁶ ≡ 14 · gcd(14 ∓ 1, 65) = 13, 5', quotient: `f ↦ f mod (${Q.P})`
    }[sn];
  }
  function benches() {
    const C = cutAudit(S.ck, 1), B = bombAudit('k0', 1), T = travAudit('n3', 1), N = n65Audit('a3', 1), Q = quotAudit('x2p1', 1);
    const put = (k, html) => document.querySelectorAll(`[data-bench="${k}"]`).forEach((el) => { el.innerHTML = html; });
    put('cut', `L₆ = ${cutAudit('k6', 1).inlineLeaves}, L₁₀ = ${cutAudit('k10', 1).inlineLeaves}, ${L('DAG 步数', 'DAG steps')} 6, 10${C.recurrenceOk ? '' : ' ✗'}`);
    put('bomb', `u³ = ${B.u3}, v³ = ${B.v3}, uv = ${B.uv}, u + v = ${B.uPlusV}, 4³ − 60 − 4 = ${B.cubicAt4}`);
    put('trav', `65: ${T.checksToFirst}/${T.maxChecks}, Σ₁₆(ε = 1/64) = ${T.coverTotal}, d = 8: 𝔼p = ${T.meanOverlap}`);
    put('n65', `r = ${N.order}, X = ${N.X}, gcd = ${N.gcdMinus}, ${N.gcdPlus}; 8² ≡ ${n65Audit('a8', 1).X}; gcd(25, 65) = ${N.gauss.gcdMinus}, gcd(39, 65) = ${N.gauss.gcdPlus}`);
    put('quot', `(2 + X)³ ↦ ${Q.remainder}; (1 + X)⁴ ↦ ${quotAudit('x2m2', 1).remainder}; X⁵ ↦ ${quotAudit('bomb', 1).remainder}; X⁷ ↦ ${quotAudit('x4x1', 1).remainder}; ${L('模 2 周期', 'period mod 2')} ${quotAudit('x4x1', 1).mod2Period}`);
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    cut: () => L('log₂ 计数：内联叶 2ᵏ（青）与 DAG 步数 k（品红）', 'log₂ counts: inlined leaves 2ᵏ (cyan) and DAG steps k (magenta)'),
    bombelli: () => L('复平面上的 uˢ（青）与 vˢ（品红），实根（紫）', 'uˢ (cyan) and vˢ (magenta) on the complex plane, the real root (violet)'),
    traversal: () => (S.tfocus === 'h' ? L('探针重叠的分位数 p（青）与均值 1/d（紫）', 'Quantiles of the probe overlap p (cyan) and the mean 1/d (violet)') : L('覆盖总量 ε(1 − 2⁻ⁿ)（青）与上界 ε（紫）', 'Cover total ε(1 − 2⁻ⁿ) (cyan) and the bound ε (violet)')),
    n65: () => L(`${S.nbase === 'a8' ? 8 : 3}^τ mod 65 的高度：X（紫）、42（品红）`, `Heights of ${S.nbase === 'a8' ? 8 : 3}^τ mod 65: X (violet), 42 (magenta)`),
    quotient: () => (S.qlens === 'remainder' ? L('当前被除式的系数（对数压缩）', 'Coefficients of the current dividend (log-compressed)') : L('Xᵏ mod P 的系数大小 log₂(1 + max|cᵢ|)', 'The size log₂(1 + max|cᵢ|) of Xᵏ mod P'))
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sn = S.scene;
    $('plotTitle').innerHTML = PLOTS[sn]();
    let meta = '';
    if (sn === 'cut') {
      const A = Mx.cut, km = A.kMax, g = kit.plot(cv, { x: [0.5, km + 0.5], y: [0, km + 0.8], pad });
      g.axes({ xTicks: Array.from({ length: km }, (_, i) => i + 1), yTicks: km === 10 ? [[0, '1'], [3, '8'], [6, '64'], [10, '1024']] : [[0, '1'], [3, '8'], [6, '64']], xLabel: '' });
      g.line(Array.from({ length: km }, (_, i) => [i + 1, i + 1]), P.cyan, { width: 2 });
      g.line(Array.from({ length: km }, (_, i) => [i + 1, Math.log2(i + 1)]), P.magenta, { width: 2 });
      g.vline(A.k, P.ink, { alpha: 0.7, dash: [3, 3] });
      g.dot(A.k, A.k, P.cyan, 4.5); g.dot(A.k, Math.log2(A.k), P.magenta, 4.5);
      meta = `k = ${A.k}: ${A.inlineLeaves} / ${A.dagSteps}`;
    } else if (sn === 'bombelli') {
      const A = Mx.bomb, g = kit.plot(cv, { x: [-6, 6], y: [-12.5, 12.5], pad });
      g.axes({ xTicks: [-4, -2, 0, 2, 4], yTicks: [-11, 0, 11], xLabel: '' });
      g.hline(0, P.cyan, { alpha: 0.6 });
      for (const conj of [false, true]) {
        const th = (TH0 + TAU * A.k / 3) * (conj ? -1 : 1), pts = [];
        for (let i = 0; i <= 60; i++) { const s = 1 + (A.s - 1) * i / 60, R = R5 ** s; pts.push([R * Math.cos(s * th), R * Math.sin(s * th)]); }
        g.line(pts, conj ? P.magenta : P.cyan, { width: 2 });
      }
      [4, -2 - Math.sqrt(3), -2 + Math.sqrt(3)].forEach((x, i) => g.dot(x, 0, i === A.k ? P.violet : P.ink, i === A.k ? 5 : 3));
      meta = `s = ${fix(A.s, 2)} · x = ${A.rootExact}`;
    } else if (sn === 'traversal') {
      const A = Mx.trav;
      if (S.tfocus === 'h') {
        const g = kit.plot(cv, { x: [0, 1], y: [0, 1], pad }), pr = probeQuantiles(A.d);
        g.axes({ xTicks: [[0, '0'], [0.5, '1/2'], [1, '1']], yTicks: [[0, '0'], [1 / A.d, `1/${A.d}`], [1, '1']], xLabel: '' });
        g.line(pr.map((p, i) => [(i + 0.5) / PROBES, p]), P.cyan, { width: 2 });
        g.hline(1 / A.d, P.violet, { alpha: 0.8, dash: [4, 3] });
        meta = `d = ${A.d} · ≈ ${fix(A.sampleMean, 4)}`;
      } else {
        const g = kit.plot(cv, { x: [1, 16], y: [0, 0.55], pad });
        g.axes({ xTicks: [1, 4, 8, 12, 16], yTicks: [[0, '0'], [0.125, '1/8'], [0.5, '1/2']], xLabel: '' });
        for (let j = 1; j <= 6; j++) g.line(Array.from({ length: 16 }, (_, i) => [i + 1, 2 ** -j * (1 - 2 ** -(i + 1))]), j === A.epsExponent ? P.cyan : P.dim, { width: j === A.epsExponent ? 2 : 1 });
        g.hline(2 ** -A.epsExponent, P.violet, { alpha: 0.8, dash: [4, 3] });
        g.dot(A.n, A.coverTotalFloat, P.cyan, 4.5);
        meta = `ε = ${A.eps} · Σ = ${A.coverTotal}`;
      }
    } else if (sn === 'n65') {
      const A = Mx.n65, g = kit.plot(cv, { x: [-0.6, A.order + 0.6], y: [0, 68], pad });
      g.axes({ xTicks: Array.from({ length: A.order + 1 }, (_, i) => i), yTicks: [0, 14, 42, 65], xLabel: '' });
      A.orbit.forEach((z, t) => g.rect(t - 0.32, 0, t + 0.32, z, t > A.tau ? P.dim : t === A.order / 2 ? (A.trivial ? P.ink : P.violet) : z === 42 ? P.magenta : P.cyan, { alpha: t > A.tau ? 0.35 : 0.85 }));
      meta = `r = ${A.order} · X = ${A.X}`;
    } else {
      const A = Mx.quot;
      if (S.qlens === 'remainder') {
        const st = A.steps[A.stepsShown], n = st.coeffs.length - 1, g = kit.plot(cv, { x: [-0.6, n + 0.6], y: [-9, 9], pad });
        g.axes({ xTicks: Array.from({ length: n + 1 }, (_, i) => i), yTicks: [[-8, '−255'], [0, '0'], [8, '255']], xLabel: '' });
        st.coeffs.forEach((c, j) => { const b = BigInt(c), h = b === 0n ? 0 : Math.sign(Number(b)) * qLog(b); if (h) g.rect(j - 0.3, 0, j + 0.3, h, j < A.degree ? P.cyan : P.magenta, { alpha: 0.85 }); });
        meta = `${A.stepsShown}/${A.divisionSteps} · ${st.str}`;
      } else {
        const K = A.K, sizes = A.orbitCoeffs.map((c) => Math.max(...c.map((x) => qLog(BigInt(x)))));
        const g = kit.plot(cv, { x: [-0.5, K + 0.5], y: [0, Math.max(2, Math.ceil(Math.max(...sizes))) + 0.5], pad });
        g.axes({ xTicks: Array.from({ length: Math.min(K, 15) + 1 }, (_, i) => i).filter((i) => K <= 8 || i % 3 === 0), yTicks: [0, 1, 2, 4, 8].filter((y) => y <= Math.max(2, Math.ceil(Math.max(...sizes)))), xLabel: '' });
        g.line(sizes.map((s, k) => [k, s]), P.cyan, { width: 1.6 });
        sizes.forEach((s, k) => g.dot(k, s, k === A.kShown ? P.violet : k <= A.kShown ? P.cyan : P.dim, k === A.kShown ? 5 : 3));
        meta = A.period ? L(`周期 ${A.period}`, `period ${A.period}`) : A.mod2Period ? L(`模 2 周期 ${A.mod2Period}`, `period ${A.mod2Period} mod 2`) : L('不闭合', 'open');
      }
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
  const CHIP_GROUPS = { ck: 'ckChips', cview: 'cviewChips', bbranch: 'bbranchChips', bview: 'bviewChips', tfocus: 'tfocusChips', tdim: 'tdimChips', nbase: 'nbaseChips', nview: 'nviewChips', qpoly: 'qpolyChips', qlens: 'qlensChips' };
  function syncChoiceButtons() {
    press('#sceneChips [data-scene]', 'scene', S.scene);
    for (const [k, id] of Object.entries(CHIP_GROUPS)) press(`#${id} [data-${k}]`, k, S[k]);
  }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'cut'; showGroup();
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    syncChoiceButtons();
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'phys' ? 'phys' : 'alg'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'phys')); if (!quiet) paint(); }
  kit.chips($('sceneChips'), 'scene', (v) => { stopBootPlay(); cards.mark(null); setScene(v, true); sc.view(VIEWS[S.scene], TRV.still ? 0 : 600); paint(); });
  for (const [k, id] of Object.entries(CHIP_GROUPS)) kit.chips($(id), k, (v) => { stopBootPlay(); cards.mark(null); setKey(k, v); syncChoiceButtons(); paint(); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'alg' ? 'phys' : 'alg'); });
  kit.keys({ l: () => setLens(S.lens === 'alg' ? 'phys' : 'alg') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'cut-vs-cutfree-subformula': { scene: 'cut', ck: 'k6', cview: 'both', play: true, still: 'end' },
    'bombelli-cubic-4cycle': { scene: 'bombelli', bbranch: 'k0', bview: 'all', play: true, still: 'end' },
    'traversal-collapse-r-c-h': { scene: 'traversal', tfocus: 'all', tdim: 'n3', play: true, still: 'end' },
    'n65-quaternary-time-recovery': { scene: 'n65', nbase: 'a3', nview: 'all', play: true, still: 'end' },
    'quotient-class-constructor': { scene: 'quotient', qpoly: 'x2p1', qlens: 'orbit', play: true, still: 'end' }
  };
  const FIRST = 'cut-vs-cutfree-subformula';
  const NOTES = {
    'cut-vs-cutfree-subformula': ['§38.28 的模型表示（MODEL）。左边暗色平板是子公式凸包：无切推导只在这块板上走。青色树是把 k 级二元复用定义 Xⱼ := F(Xⱼ₋₁, Xⱼ₋₁) 内联展开后的语法树，λ 让 k 从 1 长到 6，叶数 Lₖ = 2ᵏ 长到 64。右边品红拱桥是切公式 X：保留中间定义的 DAG 只要 k 步（紫色是当前定义），两只脚是 Γ 与 C，地上的青色虚线 Γ ⊢ C 里 X 已隐去；右侧两根柱比较 2ᵏ 片叶与 k 步。一阶消切的非初等下界是文献结果，本页只数叶。', '§38.28, a MODEL representation. On the left the dim plate is the subformula hull: a cut-free derivation walks only on this plate. The cyan tree is the syntax tree of k levels of binary reuse Xⱼ := F(Xⱼ₋₁, Xⱼ₋₁) inlined; λ grows k from 1 to 6 and the leaves Lₖ = 2ᵏ to 64. On the right the magenta arch is the cut formula X: the DAG that keeps the definitions needs only k steps (violet is the current definition), its feet are Γ and C, and in the cyan dashed Γ ⊢ C on the floor X has vanished; the two columns compare 2ᵏ leaves with k steps. Non-elementary lower bounds for first-order cut elimination are literature results; this page only counts leaves.'],
    'bombelli-cubic-4cycle': ['§38.28 的模型表示（MODEL）。暗色平板是复平面，青色线是实轴。x³ = 15x + 4 的卡尔达诺公式要 √−121；设 X² + 1 = 0 后，青色的 u = 2 + X 与品红的 v = 2 − X 是共轭两支。λ 先把指数 s 从 1 推到 3，两条路径按高度 s 升起，到顶是 u³ = 2 + 11X 与 v³ = 2 − 11X；再在地上把 u 与 v 相加，X 部分对消，紫色落在实根 4（4³ = 64）。左上的小转盘是 X 的四拍钟 1, X, −1, −X，λ 走满一圈回到 1。换一对分支得 −2 − √3 或 −2 + √3。', '§38.28, a MODEL representation. The dim plate is the complex plane and the cyan line the real axis. Cardano’s formula for x³ = 15x + 4 needs √−121; positing X² + 1 = 0, the cyan u = 2 + X and the magenta v = 2 − X are conjugate branches. λ first raises the exponent s from 1 to 3, lifting both paths with s up to u³ = 2 + 11X and v³ = 2 − 11X; then u and v are added on the floor, their X parts cancel and violet lands on the real root 4 (4³ = 64). The small turntable at the top left is the four-beat clock 1, X, −1, −X of X; a full λ turn brings it back to 1. Another branch pair gives −2 − √3 or −2 + √3.'],
    'traversal-collapse-r-c-h': ['§38.28 的模型表示（MODEL）。从左到右：ℤ 里 65 的试除候选 d = 2..8，柱高是 65 mod d，扫到 d = 5 变紫就停；ℝ 的单位线段与 ℂ 的单位方块上，前 n 个有理点（青）各被一块品红小块盖住，宽度或面积按 ε·2⁻⁽ⁿ⁺¹⁾ 递减，紫色柱是覆盖总量 ε(1 − 2⁻ⁿ)，虚线框是上界 ε，λ 把 ε 从 1/2 压到 1/64；𝓗 的半球上，顶上紫色箭头是目标 ψ⋆，青色探针按 Fubini–Study 角画出，d = 8 时平均重叠只有 1/8，探针挤向品红的正交赤道。', '§38.28, a MODEL representation. From left to right: in ℤ the trial divisors d = 2..8 of 65 with heights 65 mod d, the sweep turns violet and stops at d = 5; on the unit segment of ℝ and the unit square of ℂ the first n rational points (cyan) are each covered by a magenta piece whose width or area shrinks like ε·2⁻⁽ⁿ⁺¹⁾, the violet column is the cover total ε(1 − 2⁻ⁿ) and the dashed frame the bound ε, with λ pressing ε from 1/2 to 1/64; on the hemisphere of 𝓗 the violet arrow on top is the target ψ⋆ and the cyan probes are drawn at the Fubini–Study angle; at d = 8 the mean overlap is only 1/8 and the probes crowd onto the magenta orthogonal equator.'],
    'n65-quaternary-time-recovery': ['§38.28 的模型表示（MODEL）。中间的环面是 ℤ/65 ≅ ℤ/5 × ℤ/13：绕大圈 13 格，绕管 5 格。青色轨道是 3^τ mod 65，λ 推进 τ：第 7 拍经过品红的 42，第 12 拍回到 1，阶 r = 12；半周期 τ = 6 的紫点 X = 14 ↔ (−1, +1)，于是 gcd(13, 65) = 13，gcd(15, 65) = 5。墨色小环是 X² ≡ 1 的另两个解 51、64。左边是 65 = 8² + 1² = 7² + 4² 的格点，gcd(25, 65) = 5、gcd(39, 65) = 13；右边是莫顿标号 4 × 4 × 4，品红 2 × 2 × 2 是 G = 7 的纤维，虚线把 8 个标号压成紫色的 7。底数换成 8 时 8² ≡ −1，gcd 平凡。', '§38.28, a MODEL representation. The torus in the middle is ℤ/65 ≅ ℤ/5 × ℤ/13: 13 steps round the ring, 5 round the tube. The cyan orbit is 3^τ mod 65 and λ advances τ: beat 7 passes the magenta 42, beat 12 returns to 1, order r = 12; at the half period τ = 6 the violet X = 14 ↔ (−1, +1), so gcd(13, 65) = 13 and gcd(15, 65) = 5. The small ink rings are the other solutions 51 and 64 of X² ≡ 1. On the left the lattice points of 65 = 8² + 1² = 7² + 4² with gcd(25, 65) = 5 and gcd(39, 65) = 13; on the right the 4 × 4 × 4 Morton labels, the magenta 2 × 2 × 2 being the fibre of G = 7, pressed by the dashed lines onto the violet 7. With base 8, 8² ≡ −1 and the gcds are trivial.'],
    'quotient-class-constructor': ['§38.28 的模型表示（MODEL）。在 ℤ[X]/(X² + 1) 里 X 的幂的余式是 1, X, −1, −X：轨道在余式坐标 (c₀, c₁) 上转、按 k 升高，青色螺旋每四拍回到墨色小环（1）。底座上的虚线方框是从上往下看的四拍钟。换 P：X² − 2 两拍成标量 2、方向交替；X³ − 15X − 4 的余式方向（在球面上）被实根 4 拉向紫色的 (1 + 4X + X²)/33；X⁴ + X + 1 模 2 在 𝔽₂⁴ 的超立方投影上走满 15 个非零点。换透镜看长除法：抬升的 f 一步步折回 deg &lt; deg P 的余式槽。', '§38.28, a MODEL representation. In ℤ[X]/(X² + 1) the remainders of the powers of X are 1, X, −1, −X: the orbit turns in the remainder coordinates (c₀, c₁) and rises with k, and the cyan spiral returns to the small ink ring (1) every four beats. The dashed square on the plinth is the four-beat clock seen from above. Change P: X² − 2 becomes the scalar 2 in two beats with alternating direction; the remainder direction of X³ − 15X − 4 (on the sphere) is pulled by the real root 4 towards the violet (1 + 4X + X²)/33; X⁴ + X + 1 mod 2 runs all 15 nonzero points of 𝔽₂⁴ on the projected hypercube. Switch the lens to see long division fold the lifted f back into the remainder slots of degree &lt; deg P.']
  };
  // A cited figure has a fixed frame: one short sentence per card.
  const FIGURE_NOTES = {
    'cut-vs-cutfree-subformula': ['MODEL：终态 λ = 1 时 k = 6，左边内联树有 64 片青色叶，右边品红拱桥上的 DAG 只用 6 步，结论 Γ ⊢ C 里 X 隐去。', 'MODEL: at λ = 1, k = 6; the inlined tree on the left has 64 cyan leaves, the DAG on the magenta arch takes 6 steps, and X has vanished from Γ ⊢ C.'],
    'bombelli-cubic-4cycle': ['MODEL：终态 λ = 1 时两支立方路径升到 2 ± 11X，地上 u + v 的 X 部分对消，紫色落在实根 4。', 'MODEL: at λ = 1 the two cube paths have risen to 2 ± 11X, the X parts of u + v cancel on the floor, and violet lands on the real root 4.'],
    'traversal-collapse-r-c-h': ['MODEL：终态 λ = 1 时 ℤ 的试除在 5 停下，ℝ 与 ℂ 的覆盖总量缩到 65535/4194304，𝓗 的探针挤向正交赤道。', 'MODEL: at λ = 1 trial division in ℤ stops at 5, the cover totals in ℝ and ℂ have shrunk to 65535/4194304, and the probes in 𝓗 crowd onto the orthogonal equator.'],
    'n65-quaternary-time-recovery': ['MODEL：终态 λ = 1 时 3^τ mod 65 走完 12 拍，紫色 X = 14 给出 gcd 13 与 5，两边是高斯分裂与莫顿纤维。', 'MODEL: at λ = 1, 3^τ mod 65 has run its 12 beats, the violet X = 14 gives the gcds 13 and 5, flanked by the Gaussian split and the Morton fibre.'],
    'quotient-class-constructor': ['MODEL：终态 λ = 1 时 X 的幂在 ℤ[X]/(X² + 1) 里转完三圈，每四拍回到 1。', 'MODEL: at λ = 1 the powers of X in ℤ[X]/(X² + 1) have turned three times, returning to 1 every four beats.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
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
    idle: ['自由探索（§38.28 的模型表示，MODEL）：换场景，选深度与视图、根分支与钟、空间与维数、底数与视图、商多项式与透镜，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play (a MODEL representation of §38.28): switch the scene, choose the depth and view, the branch and clock, the space and dimension, the base and view, the quotient polynomial and lens, switch the lens, move λ, drag the amber ring. Pick a card again at any time.']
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
  const stateNow = () => Object.assign({ preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing, lang: TRV.lang(), theme: THEME, embed: !!TRV.embed, figure: !!TRV.figure, still: !!TRV.still }, Object.fromEntries(Object.keys(DEF).map((k) => [k, S[k]])));
  const readouts = () => Object.fromEntries(['roKey', 'roKeySub', 'roGrid', 'roCut', 'roBomb', 'roTrav', 'roN65', 'roQuot', 'hudBig', 'hudSub', 'plotMeta', 'formula'].map((id) => [id, $(id).textContent]));
  const readState = () => clone(Object.assign(stateNow(), {
    audits: model(), readouts: readouts(), camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME,
    model: 'MODEL representation of §38.28'
  }));
  const API = Object.freeze({
    presets: Object.keys(PRESETS), scenes: SCENES.slice(), choices: clone(KEYS), theme: THEME,
    get state() { return readState(); },
    getState() { return readState(); },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      o = o || {};
      leave();
      if (o.scene != null) { setScene(o.scene, true); sc.view(VIEWS[S.scene], 0); }
      if (o.lens != null) setLens(o.lens, true);
      for (const k of Object.keys(DEF)) if (o[k] != null) setKey(k, o[k]);
      syncChoiceButtons();
      if (o.lambda != null) clock.set(clamp(Number(o.lambda), 0, 1));
      paint.now();
      return readState();
    },
    /** Pick an experiment card as a click would. */
    setPreset(id) { if (!PRESETS[id]) return null; cards.pick(id); paint.now(); return readState(); },
    setLang(l) { if (TRV.setLang) TRV.setLang(l); paint.now(); return TRV.lang(); },
    readouts,
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam == null ? S.lam : lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; },
    cutAudit: (ck = S.ck, lam = 1) => clone(cutAudit(ck, lam)),
    bombelliAudit: (bbranch = S.bbranch, lam = 1) => clone(bombAudit(bbranch, lam)),
    traversalAudit: (tdim = S.tdim, lam = 1) => clone(travAudit(tdim, lam)),
    n65Audit: (nbase = S.nbase, lam = 1) => clone(n65Audit(nbase, lam)),
    quotientAudit: (qpoly = S.qpoly, lam = 1) => clone(quotAudit(qpoly, lam))
  });
  window.__VIZ_API__ = API;
  window.__LOST_TIME_X_LAB__ = API;
  window.TRV_THUMB = () => { cards.pick(FIRST); clock.pause(); clock.set(1); sc.view([VIEWS.cut[0], VIEWS.cut[1], 1], 0); paint.now(); };
  showGroup();
  syncChoiceButtons();
  cards.pick(cards.initial(FIRST));
  booting = false;
  paint();
})();
