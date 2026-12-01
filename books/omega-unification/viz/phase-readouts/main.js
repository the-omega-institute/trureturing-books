/* OMEGA//PHASE · 单位圆上的四个手算读数 · Four hand computations read on the unit circle
   Four cards, one per chapter. Each draws the object of a hand computation (panel A) and reads its result as a point
   of the unit circle (panel B); the strip plots that reading against the one quantity the rail drives:
     quaternion-axes  ch. 2  U = 1/√5 + (2/√5)i, V = 1/√5 + (2/√5)(cos θ i + sin θ j):
                             E = 1 + 2xyz − x² − y² − z² = |u × v|² = (16/25) sin²θ, |UV − VU|² = 4E, Re(UVU⁻¹V⁻¹) = 1 − 2E
     cayley-circle    ch. 3  z = (ρ − 1)/ρ = 1 − 1/ρ for the synthetic probe ρ = β + i: |z| = 1 exactly at β = 1/2
     cayley-fold      ch. 8  the rational Cayley rotation with s = (0, 0, t): e₁ ↦ ((1 − t²)/(1 + t²), 2t/(1 + t²), 0)
     baryon-triality  ch. 9  X_eff ≡ −hB (mod 3), h = 1: an operator with baryon-number change ΔB picks up e^(−2πiΔB/3)
   Helpers: TRV (theme/viz/shell.js) and TRV.kit (theme/viz/kit.js). window.PHASE_DEBUG lets the browser suite read
   the state. */
(() => {
  'use strict';
  const { kit, L } = TRV, { fix } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const DEG = Math.PI / 180, TAU = 2 * Math.PI, SQ5 = Math.sqrt(5);
  const minus = (s) => String(s).replace(/-/g, '−');
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  /* ---------- exact rationals with small integers (the anchors of the cards) ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const Q = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
  const qs = (q) => (q.d === 1 ? minus(q.n) : `${minus(q.n)}/${q.d}`);
  /** x as p/q with q ≤ maxDen when it is one (to 1e-9), else null. */
  const ratOf = (x, maxDen) => { for (let d = 1; d <= maxDen; d++) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9) return Q(n, d); } return null; };
  const isq = (k) => { const r = Math.round(Math.sqrt(k)); return r * r === k ? r : null; };
  /** √q for a nonnegative rational whose numerator and denominator are squares, else null. */
  const qsqrt = (q) => { if (q.n < 0) return null; const a = isq(q.n), b = isq(q.d); return a == null || b == null ? null : Q(a, b); };
  /** a + bi with b > 0 written as "3/5 + 4i/5". */
  const cq = (a, b) => { const im = b.d === 1 ? (b.n === 1 ? 'i' : `${b.n}i`) : `${b.n === 1 ? '' : b.n}i/${b.d}`; return a.n === 0 ? im : `${qs(a)} + ${im}`; };

  /* ---------- vectors and quaternions [w, x, y, z] ---------- */
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const qmul = (p, q) => [
    p[0] * q[0] - p[1] * q[1] - p[2] * q[2] - p[3] * q[3],
    p[0] * q[1] + p[1] * q[0] + p[2] * q[3] - p[3] * q[2],
    p[0] * q[2] - p[1] * q[3] + p[2] * q[0] + p[3] * q[1],
    p[0] * q[3] + p[1] * q[2] - p[2] * q[1] + p[3] * q[0]];
  const qconj = (q) => [q[0], -q[1], -q[2], -q[3]];

  /* ---------- the four computations ---------- */
  // ch. 2: U = x + u and V = y + v with x = y = 1/√5, |u| = |v| = 2/√5, u along i and v at the angle θ in the (i, j) plane
  const SIN2 = { 0: Q(0), 30: Q(1, 4), 45: Q(1, 2), 60: Q(3, 4), 90: Q(1), 120: Q(3, 4), 135: Q(1, 2), 150: Q(1, 4) };
  const COS = { 0: Q(1), 60: Q(1, 2), 90: Q(0), 120: Q(-1, 2), 180: Q(-1), 240: Q(-1, 2), 270: Q(0), 300: Q(1, 2) };
  const AX = 2 / SQ5;
  function quat(deg) {
    const x = 1 / SQ5, y = 1 / SQ5, th = deg * DEG;
    const u = [AX, 0, 0], v = [AX * Math.cos(th), AX * Math.sin(th), 0];
    const z = x * y + dot(u, v);                                    // Re(UV⁻¹)
    const E = 1 + 2 * x * y * z - x * x - y * y - z * z;            // the definition of §2.1
    const n = cross(u, v), area2 = dot(n, n);                       // |u × v|², computed on its own
    const U = [x, ...u], V = [y, ...v], UV = qmul(U, V), VU = qmul(V, U);
    const comm2 = UV.reduce((s, c, i) => s + (c - VU[i]) ** 2, 0);  // |UV − VU|²
    const C = qmul(UV, qmul(qconj(U), qconj(V)));                  // UVU⁻¹V⁻¹ (unit quaternions: inverse = conjugate)
    const k = Math.round(deg), on = Math.abs(deg - k) < 1e-9;
    const s2 = on ? SIN2[((k % 180) + 180) % 180] : null, c1 = on ? COS[((k % 360) + 360) % 360] : null;
    let ex = null;
    if (s2) {
      const Eq = Q(16 * s2.n, 25 * s2.d), r = qsqrt(Q(Eq.n * (Eq.d - Eq.n), Eq.d * Eq.d));
      ex = { E: Eq, E4: Q(64 * s2.n, 25 * s2.d), re: Q(25 * s2.d - 32 * s2.n, 25 * s2.d), im: r ? Q(2 * r.n, r.d) : null };
    }
    return { deg, x, y, z, u, v, n, E, area2, comm2, C, reC: C[0], imC: Math.hypot(C[1], C[2], C[3]), ex, zq: c1 ? Q(c1.d + 4 * c1.n, 5 * c1.d) : null };
  }
  // ch. 3: the Cayley coefficient z = 1 − 1/ρ of the synthetic probe ρ = β + iγ, γ = 1 (not a zero of ζ)
  const GAMMA = 1;
  function cay(beta) {
    const r2 = beta * beta + GAMMA * GAMMA, zr = 1 - beta / r2, zi = GAMMA / r2, abs2 = zr * zr + zi * zi;
    const b = ratOf(beta, 4);
    let ex = null;
    if (b) {
      const p = b.n, q = b.d, den = p * p + q * q, a2 = Q(p * p - 2 * p * q + 2 * q * q, den);
      ex = { beta: b, re: Q(p * p - p * q + q * q, den), im: Q(q * q, den), defect: Q(q * (q - 2 * p), den), abs2: a2, abs: qsqrt(a2) };
    }
    return { beta, zr, zi, abs2, defect: (1 - 2 * beta) / r2, arg: Math.atan2(zi, zr), ex };
  }
  // ch. 8: the rational Cayley rotation R = (I + K)(I − K)⁻¹, K the cross-product matrix of s = (0, 0, t)
  function fold(t) {
    const d = 1 + t * t, c = (1 - t * t) / d, s = 2 * t / d;
    const R = [[c, -s, 0], [s, c, 0], [0, 0, 1]];
    let err = 0;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let a = 0; for (let k = 0; k < 3; k++) a += R[k][i] * R[k][j]; err = Math.max(err, Math.abs(a - (i === j ? 1 : 0))); }
    const r = ratOf(t, 12);
    let ex = null;
    if (r) {
      const p = r.n, q = r.d, den = q * q + p * p, a = q * q - p * p, b = 2 * p * q, g = gcd(gcd(a, b), den);
      ex = { t: r, c: Q(a, den), s: Q(b, den), triple: [Math.abs(a) / g, b / g, den / g] };
    }
    return { t, c, s, R, err, phi: 2 * Math.atan(t), ex };
  }
  // ch. 9: X_eff ≡ −hB (mod 3) with h = 1; the phase e^(−2πiΔB/3) = e^(2πiX/3)
  const PHASE = [['1', '1'], ['−1/2 + (√3/2)i', '−1/2 + (√3/2)i'], ['−1/2 − (√3/2)i', '−1/2 − (√3/2)i']];
  function tri(dB) {
    const X = ((-dB % 3) + 3) % 3, a = -TAU * dB / 3;
    return { dB, X, re: Math.cos(a), im: Math.sin(a), neutral: X === 0 };
  }

  /* ---------- scenes: the quantity on the rail and its range ---------- */
  const SCENES = {
    'quaternion-axes': { max: 360, step: 15, rate: 40, at: 90, val: (t) => t, split: [0.56, 0.55] },
    'cayley-circle': { max: 3, step: 0.25, rate: 0.35, at: 1.5, val: (t) => t - 1, split: [0.5, 0.48] },
    'cayley-fold': { max: 3, step: 0.25, rate: 0.35, at: 0.5, val: (t) => t, split: [0.54, 0.52] },
    'baryon-triality': { max: 12, step: 1, rate: 1.5, at: 7, val: (t) => Math.round(t) - 6, split: [0.55, 0.4] }
  };
  const META = {
    'quaternion-axes': { ch: ['第 2 章 · 四元数双时钟的虚轴', 'Ch. 2 · Imaginary axes of two quaternion clocks'], capA: ['虚部 (i, j, k)', 'Imaginary parts (i, j, k)'], capB: ['交换子 C = UVU⁻¹V⁻¹', 'Commutator C = UVU⁻¹V⁻¹'], strip: ['E 与 1 − 2E 随 θ 变化', 'E and 1 − 2E against θ'], hint: ['一步 15°', '15° a step'] },
    'cayley-circle': { ch: ['第 3 章 · 凯莱映射 z = 1 − 1/ρ', 'Ch. 3 · Cayley map z = 1 − 1/ρ'], capA: ['ρ 平面', 'ρ plane'], capB: ['z 平面', 'z plane'], strip: ['|z|² 随 β 变化：只在 β = 1/2 处等于 1', '|z|² against β: equal to 1 only at β = 1/2'], hint: ['一步 β ± 1/4', 'β ± 1/4 a step'] },
    'cayley-fold': { ch: ['第 8 章 · 绕 z 轴的有理凯莱旋转', 'Ch. 8 · Rational Cayley rotation about z'], capA: ['标架 e₁, e₂, e₃', 'Frame e₁, e₂, e₃'], capB: ['半角构造 t = tan(φ/2)', 'Half-angle t = tan(φ/2)'], strip: ['R e₁ 的两个坐标随半角 t 变化', 'The two coordinates of R e₁ against t'], hint: ['一步 t ± 1/4', 't ± 1/4 a step'] },
    'baryon-triality': { ch: ['第 9 章 · 重子三元性', 'Ch. 9 · Baryon triality'], capA: ['ΔB ↦ e^(−2πiΔB/3)', 'ΔB ↦ e^(−2πiΔB/3)'], capB: ['1 的三个立方根', 'The three cube roots of 1'], strip: ['离散荷 X = −ΔB mod 3', 'Discrete charge X = −ΔB mod 3'], hint: ['一步 ΔB ± 1', 'ΔB ± 1 a step'] }
  };
  let scene = 'quaternion-axes';
  const S = () => SCENES[scene];
  const val = () => S().val(clock.t);
  const words = !TRV.thumbMode;   // the cover is wordless; the page and the stills of cited cards carry their labels

  /* ---------- 3D: a fixed parallel projection (yaw ψ about k, then a tilt ε towards the viewer) ---------- */
  const PSI = -24 * DEG, EPS = 30 * DEG, cP = Math.cos(PSI), sP = Math.sin(PSI), cE = Math.cos(EPS), sE = Math.sin(EPS);
  const proj = (p) => { const x1 = p[0] * cP - p[1] * sP, y1 = p[0] * sP + p[1] * cP; return [x1, p[2] * cE + y1 * sE]; };
  /** The point of the plane z = 0 drawn at (u, v). */
  const unproj = (q) => { const x1 = q[0], y1 = q[1] / sE; return [x1 * cP + y1 * sP, -x1 * sP + y1 * cP]; };
  const flat = (r, a0, a1, n = 96) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [r * Math.cos(a), r * Math.sin(a), 0]; });
  const ring = (cx, cy, r, a0 = 0, a1 = TAU, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

  /* ---------- drawing helpers ---------- */
  const label = (g, x, y, str, color, s) => { if (words) g.text(x, y, str, color, Object.assign({ size: 11.5 }, s)); };
  /** A label just beyond the tip p of a vector drawn from the origin (data coordinates of the panel). */
  const tipLabel = (g, p, str, color, gap = 0.16) => { const r = Math.hypot(p[0], p[1]); if (r < 1e-6) return; label(g, p[0] + gap * p[0] / r, p[1] + gap * p[1] / r, str, color, { align: 'center' }); };
  /** A centred label moved sideways, if need be, so that it stays inside the panel. */
  const fitLabel = (g, x, y, str, color, s = {}) => {
    if (!words) return;
    g.ctx.font = `${s.size || 11.5}px ${s.face === 'body' ? TRV.fonts.body : TRV.fonts.data}`;
    const w = g.ctx.measureText(str).width / g.scale, m = 4 / g.scale, lo = g.x0 + w / 2 + m, hi = g.x1 - w / 2 - m;
    label(g, lo > hi ? (g.x0 + g.x1) / 2 : clamp(x, lo, hi), y, str, color, Object.assign({}, s, { align: 'center' }));
  };
  const caption = (g, str) => label(g, g.x0, g.y1, str, P.dim, { face: 'body', size: 11, base: 'top', dx: 2, dy: 2 });
  function dial(g, names) {
    g.line([[-1.15, 0], [1.2, 0]], P.faint, { width: 1 }); g.line([[0, -1.15], [0, 1.2]], P.faint, { width: 1 });
    g.line(ring(0, 0, 1), P.lineHot, { width: 1.6 });
    // the names of the axes go into the lower half, which the readings of all four cards leave free
    if (names) { label(g, 1.2, 0, names[0], P.dim, { align: 'right', base: 'top', dy: 4, size: 10.5 }); label(g, 0, -1.18, names[1], P.dim, { align: 'left', base: 'bottom', dx: 5, size: 10.5 }); }
  }

  /* ---------- panels: the object (A) and its unit-circle reading (B) ---------- */
  let panels = null;
  const cv = $('cv');
  function layoutPanels(W, H) {
    const cb = cv.getBoundingClientRect();
    let top = 12, bottom = 12;
    if (words) {
      const tl = document.querySelector('#stage > .hud-tl').getBoundingClientRect(), bl = $('legend').getBoundingClientRect();
      if (tl.height > 0) top = Math.max(top, tl.bottom - cb.top + 8);
      if (bl.height > 0) bottom = Math.max(bottom, cb.bottom - bl.top + 6);
    }
    const x0 = 14, x1 = W - 14, y0 = Math.min(top, H * 0.45), y1 = Math.max(y0 + 60, H - bottom);
    const aw = x1 - x0, ah = y1 - y0, gap = 12, side = aw >= 1.15 * ah, f = S().split[side ? 0 : 1];
    if (side) { const wa = (aw - gap) * f; return { side, A: { x: x0, y: y0, w: wa, h: ah }, B: { x: x0 + wa + gap, y: y0, w: aw - gap - wa, h: ah } }; }
    const ha = (ah - gap) * f;
    return { side, A: { x: x0, y: y0, w: aw, h: ha }, B: { x: x0, y: y0 + ha + gap, w: aw, h: ah - gap - ha } };
  }
  function panel(r, ext, W, H, first, draw) {
    const g = kit.plot(cv, { x: ext[0], y: ext[1], equal: true, clear: first, minHeight: 0, pad: [r.x, W - r.x - r.w, r.y, H - r.y - r.h] });
    g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(r.x - 2, r.y - 2, r.w + 4, r.h + 4); g.ctx.clip();
    try { draw(g); } finally { g.ctx.restore(); }
    return g;
  }

  /* ch. 2 */
  const EXT = {
    'quaternion-axes': [[[-1.22, 1.28], [-0.86, 1.15]], [[-1.3, 1.3], [-1.25, 1.45]]],
    'cayley-circle': [[[-1.15, 2.15], [-0.55, 1.6]], [[-1.25, 1.75], [-1.25, 1.5]]],
    'cayley-fold': [[[-1.25, 1.3], [-0.8, 1.15]], [[-1.3, 1.3], [-1.2, 1.4]]],
    'baryon-triality': [[[-6.75, 7.2], [-1.25, 1.6]], [[-1.45, 1.45], [-1.35, 1.35]]]
  };
  function quatA(g, q) {
    for (const [e, name] of [[[1, 0, 0], 'i'], [[0, 1, 0], 'j'], [[0, 0, 1], 'k']]) {
      g.line([proj(e.map((c) => -1.02 * c)), proj(e.map((c) => 1.1 * c))], P.faint, { width: 1 });
      label(g, ...proj(e.map((c) => 1.2 * c)), name, P.dim, { align: 'center', size: 12 });
    }
    g.line(flat(AX, 0, TAU).map(proj), P.lineHot, { width: 1, dash: [3, 4] });
    const O = [0, 0, 0], w = [q.u[0] + q.v[0], q.u[1] + q.v[1], 0];
    g.poly([O, q.u, w, q.v].map(proj), P.magenta, { alpha: 0.2, stroke: P.magenta, strokeAlpha: 0.75 });
    const foot = [q.v[0], 0, 0];                                     // the shadow of v on the line of u: u·v/|u|
    g.line([proj(q.v), proj(foot)], P.cyan, { width: 1, dash: [3, 3], alpha: 0.8 });
    g.line([proj(O), proj(foot)], P.cyan, { width: 3.4 });
    if (Math.abs(q.v[0]) > 0.2) label(g, ...proj([q.v[0] / 2, 0, 0]), 'u·v', P.cyan, { align: 'center', base: 'top', dy: 6 });
    const arc = flat(0.3, Math.min(0, q.deg * DEG), Math.max(0, q.deg * DEG), 48).map(proj);
    g.line(arc, P.amber, { width: 1.6 });
    if (q.deg > 8) label(g, ...proj([0.44 * Math.cos(q.deg * DEG / 2), 0.44 * Math.sin(q.deg * DEG / 2), 0]), 'θ', P.amber, { align: 'center' });
    if (q.area2 > 1e-6) { g.arrow(proj(O), proj(q.n), { color: P.magenta, width: 2.4, headSize: 9 }); label(g, ...proj(q.n), 'u × v', P.magenta, { align: 'left', dx: 8 }); }
    g.arrow(proj(O), proj(q.u), { color: P.violet, width: 2.8, headSize: 10 });
    g.arrow(proj(O), proj(q.v), { color: P.amber, width: 2.8, headSize: 10, glow: 8 });
    g.dot(...proj(q.v), P.amber, 6.5, { glow: 14 });
    tipLabel(g, proj(q.u), 'u', P.violet, 0.12); tipLabel(g, proj(q.v), 'v', P.amber, 0.14);
    label(g, g.x1, g.y0, 'x = y = 1/√5', P.ink, { align: 'right', base: 'bottom', dx: -4, dy: -2, size: 11 });
  }
  function quatB(g, q) {
    dial(g, ['Re C', '|Im C|']);
    const re = q.reC, im = q.imC, a = Math.atan2(im, re);
    g.line(ring(0, 0, 1, 0, a, 64), P.amber, { width: 2.6 });
    g.line([[0, 0], [re, 0]], P.cyan, { width: 3.4 });
    g.line([[re, 0], [1, 0]], P.magenta, { width: 3.4 });
    g.line([[re, 0], [re, im]], P.dim, { width: 1, dash: [3, 3] });
    g.line([[0, 0], [re, im]], P.amber, { width: 1.6 });
    g.dot(re, im, P.amber, 6, { glow: 14 });
    if (Math.abs(re) > 0.2) label(g, re / 2, 0, '1 − 2E', P.cyan, { align: 'center', base: 'bottom', dy: -6 });
    if (1 - re > 0.2) label(g, (re + 1) / 2, 0, '2E', P.magenta, { align: 'center', base: 'top', dy: 6 });
    const ex = q.ex, txt = ex && ex.im ? `(${qs(ex.re)}, ${qs(ex.im)})` : `(${fix(re, 3)}, ${fix(im, 3)})`;
    fitLabel(g, re, im, txt, P.amber, { base: 'bottom', dy: -12 });
  }

  /* ch. 3 */
  function cayA(g, c) {
    g.rect(g.x0, g.y0, 0.5, g.y1, P.magenta, { alpha: 0.07 });
    g.rect(0.5, g.y0, g.x1, g.y1, P.cyan, { alpha: 0.06 });
    g.line([[g.x0, 0], [g.x1, 0]], P.faint, { width: 1 }); g.line([[0, g.y0], [0, g.y1]], P.faint, { width: 1 });
    label(g, g.x1, 0, 'Re ρ', P.dim, { align: 'right', base: 'bottom', dx: -4, dy: -3, size: 10.5 });
    label(g, 0, g.y1, 'Im ρ', P.dim, { align: 'left', base: 'top', dx: 5, dy: 18, size: 10.5 });
    g.line([[0.5, g.y0], [0.5, g.y1]], P.cyan, { width: 2.4 });
    label(g, 0.5, 1.42, 'Re ρ = 1/2', P.cyan, { align: 'left', dx: 6 });
    g.line([[g.x0, GAMMA], [g.x1, GAMMA]], P.ink, { width: 1.2, dash: [6, 4], alpha: 0.75 });
    label(g, -1.05, GAMMA, L('探针 γ = 1', 'probe γ = 1'), P.ink, { align: 'left', base: 'top', dy: 5, face: 'body', size: 11 });
    g.dot(0, 0, P.dim, 4, { ring: true }); label(g, 0, 0, '0 ↦ ∞', P.dim, { align: 'right', base: 'top', dx: -4, dy: 5, size: 10.5 });
    g.dot(1, 0, P.dim, 4, { ring: true }); label(g, 1, 0, '1 ↦ 0', P.dim, { align: 'left', base: 'top', dx: 4, dy: 5, size: 10.5 });
    label(g, -0.55, -0.47, '|z| > 1', P.magenta, { align: 'center', size: 11 });
    label(g, 1.45, -0.47, '|z| < 1', P.cyan, { align: 'center', size: 11 });
    g.line([[0, 0], [c.beta, GAMMA]], P.amber, { width: 1, alpha: 0.5 });
    g.dot(c.beta, GAMMA, P.amber, 6.5, { glow: 14 });
    label(g, c.beta, GAMMA, 'ρ', P.amber, { align: 'center', base: 'bottom', dy: -9, size: 13 });
  }
  function cayB(g, c) {
    dial(g, ['Re z', 'Im z']);
    g.line(ring(0, 0, 1), P.cyan, { width: 2.2 });
    label(g, Math.cos(-0.75), Math.sin(-0.75), '|z| = 1', P.cyan, { align: 'left', base: 'top', dx: 6, dy: 2 });
    g.line(ring(1, 0.5, 0.5), P.ink, { width: 1.2, dash: [6, 4], alpha: 0.7 });   // the image of the probe line γ = 1
    const trail = []; for (let b = -1; b <= c.beta + 1e-9; b += 0.02) { const k = cay(b); trail.push([k.zr, k.zi]); }
    trail.push([c.zr, c.zi]);
    g.line(trail, P.amber, { width: 2, alpha: 0.45 });
    g.dot(1, 0, P.dim, 4, { ring: true });
    g.dot(0.6, 0.8, P.cyan, 5, { ring: true, width: 1.6 });
    const near = Math.hypot(c.zr - 0.6, c.zi - 0.8) < 0.12;
    if (!near) label(g, 0.6, 0.8, '3/5 + 4i/5', P.cyan, { align: 'right', base: 'bottom', dx: -7, dy: -5, size: 10.5 });
    g.line([[0, 0], [c.zr, c.zi]], P.amber, { width: 1.6 });
    g.dot(c.zr, c.zi, P.amber, 6.5, { glow: 14 });
    const ex = c.ex, txt = ex ? `z = ${cq(ex.re, ex.im)}` : `z = ${fix(c.zr, 3)} + ${fix(c.zi, 3)}i`;
    fitLabel(g, c.zr, c.zi, txt, P.amber, { base: 'bottom', dy: -12 });
  }

  /* ch. 8 */
  function foldA(g, f) {
    const O = [0, 0, 0], e1 = [1, 0, 0], e2 = [0, 1, 0], r1 = [f.c, f.s, 0], r2 = [-f.s, f.c, 0];
    g.line([proj([-1.05, 0, 0]), proj([1.1, 0, 0])], P.faint, { width: 1 }); g.line([proj([0, -1.05, 0]), proj([0, 1.1, 0])], P.faint, { width: 1 });
    g.line(flat(1, 0, TAU).map(proj), P.lineHot, { width: 1, dash: [3, 4] });
    g.poly([O, ...flat(1, 0, f.phi, 48)].map(proj), P.amber, { alpha: 0.1 });
    g.line(flat(0.34, 0, f.phi, 48).map(proj), P.amber, { width: 1.8 });
    if (f.phi > 0.2) label(g, ...proj([0.5 * Math.cos(f.phi / 2), 0.5 * Math.sin(f.phi / 2), 0]), 'φ', P.amber, { align: 'center' });
    g.arrow(proj(O), proj(e1), { color: P.dim, width: 1.3, dash: [4, 3], headSize: 8 });
    g.arrow(proj(O), proj(e2), { color: P.dim, width: 1.3, dash: [4, 3], headSize: 8 });
    if (f.phi > 0.25) { tipLabel(g, proj(e1), 'e₁', P.dim, 0.12); tipLabel(g, proj(e2), 'e₂', P.dim, 0.12); }
    g.arrow(proj([0, 0, -0.55]), proj([0, 0, 1.02]), { color: P.violet, width: 3, headSize: 11 });
    label(g, ...proj([0, 0, 1.02]), L('e₃ · 转轴', 'e₃ · axis'), P.violet, { align: 'left', dx: 9, face: 'body' });
    g.arrow(proj(O), proj(r2), { color: P.magenta, width: 2.8, headSize: 10 });
    g.arrow(proj(O), proj(r1), { color: P.cyan, width: 3, headSize: 10 });
    g.dot(...proj(r1), P.amber, 8, { ring: true, width: 2 });
    tipLabel(g, proj(r1), 'R e₁', P.cyan, 0.2); tipLabel(g, proj(r2), 'R e₂', P.magenta, 0.2);
  }
  function foldB(g, f) {
    dial(g, ['cos φ', 'sin φ']);
    const A = [-1, 0], T = [0, f.t], Pt = [f.c, f.s], far = f.t <= 1 ? Pt : T;
    g.line([A, [A[0] + 1.5 * (far[0] - A[0]), A[1] + 1.5 * (far[1] - A[1])]], P.amber, { width: 1.3, dash: [6, 4], alpha: 0.8 });
    g.line(ring(0, 0, 0.24, 0, f.phi, 40), P.amber, { width: 1.8 });
    g.line(ring(-1, 0, 0.36, 0, f.phi / 2, 40), P.amber, { width: 1.8 });
    if (f.phi > 0.3) { label(g, 0.36 * Math.cos(f.phi / 2), 0.36 * Math.sin(f.phi / 2), 'φ', P.amber, { align: 'center' }); label(g, -1 + 0.5 * Math.cos(f.phi / 4), 0.5 * Math.sin(f.phi / 4), 'φ/2', P.amber, { align: 'center' }); }
    g.line([[0, 0], [f.c, 0]], P.cyan, { width: 3.4 });
    g.line([[f.c, 0], [f.c, f.s]], P.magenta, { width: 2.6 });
    g.line([[0, 0], Pt], P.ink, { width: 1, alpha: 0.55 });
    g.dot(-1, 0, P.dim, 4.5); label(g, -1, 0, '(−1, 0)', P.dim, { align: 'left', base: 'top', dx: 2, dy: 6, size: 10.5 });
    g.dot(0, f.t, P.amber, 5.5, { glow: 10 }); label(g, 0, f.t, '(0, t)', P.amber, { align: 'right', base: 'bottom', dx: -6, dy: -4, size: 11 });
    g.dot(f.c, f.s, P.cyan, 6); g.dot(f.c, f.s, P.amber, 9, { ring: true, width: 2 });
    const ex = f.ex, txt = ex ? `(${qs(ex.c)}, ${qs(ex.s)})` : `(${fix(f.c, 3)}, ${fix(f.s, 3)})`;
    fitLabel(g, f.c, f.s, txt, P.cyan, { base: 'bottom', dy: -13 });
  }

  /* ch. 9 */
  // each integer ΔB carries a small dial with the hand at its phase e^(−2πiΔB/3)
  const MINI = 0.38;
  function triA(g, now) {
    g.line([[-6.45, -0.3], [6.45, -0.3]], P.lineHot, { width: 1.4 });
    label(g, 6.5, -0.3, 'ΔB', P.dim, { align: 'left', dx: 4, size: 11 });
    for (let k = -6; k <= 6; k++) {
      const s = tri(k), col = s.neutral ? P.cyan : P.magenta, cur = k === now.dB, tip = [k + MINI * s.re, 0.72 + MINI * s.im];
      g.line(ring(k, 0.72, MINI, 0, TAU, 40), cur ? P.amber : P.faint, { width: cur ? 2 : 1 });
      g.line([[k, 0.72], tip], col, { width: cur ? 3 : 2.2 });
      g.dot(tip[0], tip[1], col, cur ? 3 : 2.2);
      g.dot(k, -0.3, col, s.neutral ? 5 : 4);
      if (cur) g.dot(k, -0.3, P.amber, 9, { ring: true, width: 2 });
      label(g, k, -0.3, k > 0 ? `+${k}` : minus(k), cur ? P.amber : P.dim, { align: 'center', base: 'top', dy: 9, size: cur ? 12 : 10.5 });
    }
    label(g, 1, 0.72 + MINI, 'QQQL', P.dim, { align: 'center', base: 'bottom', dy: -4, size: 10 });
  }
  function triB(g, now) {
    dial(g, ['Re', 'Im']);
    const roots = [0, 1, 2].map((X) => [Math.cos(TAU * X / 3), Math.sin(TAU * X / 3)]);
    g.line([...roots, roots[0]], P.violet, { width: 1, alpha: 0.45 });
    const steps = Math.abs(now.dB), a1 = -TAU * now.dB / 3;
    if (steps) {
      const path = []; for (let i = 0; i <= 96 * steps; i++) { const f = i / (96 * steps), r = 1 - 0.07 * steps * f; path.push([r * Math.cos(a1 * f), r * Math.sin(a1 * f)]); }
      g.line(path, P.amber, { width: 2, alpha: 0.85 });
      const e = path[path.length - 1]; g.line([e, [now.re, now.im]], P.amber, { width: 1.2, dash: [3, 3] });
    }
    for (let X = 0; X < 3; X++) g.dot(roots[X][0], roots[X][1], X ? P.magenta : P.cyan, 7, { glow: 8 });
    g.dot(now.re, now.im, P.amber, 12, { ring: true, width: 2.4 });
    const list = (X) => { const out = []; for (let k = -6; k <= 6; k++) if (tri(k).X === X) out.push(k > 0 ? `+${k}` : minus(k)); return out.join(' '); };
    label(g, 0.86, 0, list(0), P.cyan, { align: 'right', base: 'bottom', dy: -6, size: 10.5 });
    label(g, roots[1][0], roots[1][1], list(1), P.magenta, { align: 'center', base: 'bottom', dy: -12, size: 10.5 });
    label(g, roots[2][0], roots[2][1], list(2), P.magenta, { align: 'center', base: 'top', dy: 12, size: 10.5 });
  }

  /* ---------- stage, strip, readouts ---------- */
  const cache = new Map();
  const put = (el, html) => { if (cache.get(el) !== html) { el.innerHTML = html; cache.set(el, html); } };
  const sw = (cls, text, dash) => `<span><i class="sw ${cls}${dash ? ' box' : ''}"></i>${text}</span>`;
  function hud() {
    const v = val(), m = META[scene];
    let sub = '', legend = '';
    if (scene === 'quaternion-axes') {
      const q = quat(v), ex = q.ex;
      sub = `θ = ${fix(v, 0)}° · E = ${ex ? qs(ex.E) : fix(q.E, 3)} · 4E = ${ex ? qs(ex.E4) : fix(4 * q.E, 3)} · 1 − 2E = ${ex ? qs(ex.re) : fix(q.reC, 3)}`;
      legend = sw('vi', L('u = Im U', 'u = Im U')) + sw('am', L('v = Im V（拖动）', 'v = Im V (drag)')) + sw('mg', L('平行四边形与 u × v', 'parallelogram, u × v')) + sw('cy', 'u·v');
    } else if (scene === 'cayley-circle') {
      const c = cay(v), ex = c.ex;
      const rho = ex ? (ex.beta.n === 0 ? 'i' : `${qs(ex.beta)} + i`) : `${fix(v, 3)} + i`;
      sub = `ρ = ${rho} · z = ${ex ? cq(ex.re, ex.im) : `${fix(c.zr, 3)} + ${fix(c.zi, 3)}i`} · |z|² = ${ex ? qs(ex.abs2) : fix(c.abs2, 3)}`;
      legend = sw('cy', L('Re ρ = 1/2 ↦ |z| = 1', 'Re ρ = 1/2 ↦ |z| = 1')) + sw('ik', L('合成探针 γ = 1 及其像', 'synthetic probe γ = 1 and its image')) + sw('am', L('ρ 与 z（拖动）', 'ρ and z (drag)'));
    } else if (scene === 'cayley-fold') {
      const f = fold(v), ex = f.ex;
      sub = `t = ${ex ? qs(ex.t) : fix(v, 3)} · φ = ${fix(f.phi / DEG, 2)}° · R e₁ = ${ex ? `(${qs(ex.c)}, ${qs(ex.s)})` : `(${fix(f.c, 3)}, ${fix(f.s, 3)})`}`;
      legend = sw('vi', L('转轴 e₃', 'axis e₃')) + sw('cy', 'R e₁') + sw('mg', 'R e₂') + sw('am', L('半角 t（拖动）', 'half-angle t (drag)'));
    } else {
      const s = tri(v);
      sub = `ΔB = ${v > 0 ? '+' : ''}${minus(v)} · ${L('相位', 'phase')} ${PHASE[s.X][0]} · ${s.neutral ? L('中性，允许', 'neutral, allowed') : L('带荷，禁止', 'charged, forbidden')}`;
      legend = sw('cy', L('相位 1：中性', 'phase 1: neutral')) + sw('mg', L('非平凡立方根：禁止', 'nontrivial root: forbidden')) + sw('am', L('当前 ΔB（拖动）', 'current ΔB (drag)'));
    }
    put($('hudBig'), L(m.ch[0], m.ch[1])); put($('hudSub'), sub); put($('legend'), legend);
  }
  function drawStage() {
    hud();
    const W = cv.clientWidth, H = cv.clientHeight, lay = layoutPanels(W, H), ext = EXT[scene], v = val(), m = META[scene];
    let A, B;
    if (scene === 'quaternion-axes') { const q = quat(v); A = (g) => quatA(g, q); B = (g) => quatB(g, q); }
    else if (scene === 'cayley-circle') { const c = cay(v); A = (g) => cayA(g, c); B = (g) => cayB(g, c); }
    else if (scene === 'cayley-fold') { const f = fold(v); A = (g) => foldA(g, f); B = (g) => foldB(g, f); }
    else { const s = tri(v); A = (g) => triA(g, s); B = (g) => triB(g, s); }
    const gA = panel(lay.A, ext[0], W, H, true, (g) => { A(g); caption(g, L(m.capA[0], m.capA[1])); });
    const gB = panel(lay.B, ext[1], W, H, false, (g) => { B(g); caption(g, L(m.capB[0], m.capB[1])); });
    const ctx = gB.ctx;   // a faint seam between the object and its reading
    ctx.save(); ctx.strokeStyle = P.panelEdge; ctx.lineWidth = 1; ctx.setLineDash([3, 5]); ctx.beginPath();
    if (lay.side) { const x = Math.round(lay.B.x - 6) + 0.5; ctx.moveTo(x, lay.A.y + 4); ctx.lineTo(x, lay.A.y + lay.A.h - 4); }
    else { const y = Math.round(lay.B.y - 6) + 0.5; ctx.moveTo(lay.A.x + 4, y); ctx.lineTo(lay.A.x + lay.A.w - 4, y); }
    ctx.stroke(); ctx.restore();
    panels = { side: lay.side, A: { rect: lay.A, g: gA }, B: { rect: lay.B, g: gB } };
  }

  function drawPlot() {
    const v = val(), m = META[scene], cvp = $('plot');
    put($('plotTitle'), L(m.strip[0], m.strip[1]));
    if (scene === 'quaternion-axes') {
      const g = kit.plot(cvp, { x: [0, 360], y: [-0.42, 1.32], pad: [46, 12, 10, 22] });
      g.axes({ yTicks: [[-0.28, '−7/25'], [0, '0'], [0.64, '16/25'], [1, '1']], xTicks: [0, 90, 180, 270, 360].map((d) => [d, `${d}°`]), xLabel: 'θ' });
      const e = [], re = [];
      for (let d = 0; d <= 360; d += 2) { const q = quat(d); e.push([d, q.E]); re.push([d, q.reC]); }
      g.line(e, P.magenta, { width: 2.2 }); g.line(re, P.cyan, { width: 2.2 });
      g.text(90, 0.64, 'E = |u × v|²', P.magenta, { align: 'center', base: 'bottom', dy: -6 });
      g.text(180, 1, '1 − 2E = Re C', P.cyan, { align: 'center', base: 'bottom', dy: -6 });
      const q = quat(v);
      g.vline(v, P.amber, { alpha: 0.8 }); g.dot(v, q.E, P.magenta, 4.5); g.dot(v, q.reC, P.cyan, 4.5);
      put($('plotMeta'), `E = ${fix(q.E, 4)} · |UV − VU|² = ${fix(q.comm2, 4)}`);
    } else if (scene === 'cayley-circle') {
      const g = kit.plot(cvp, { x: [-1, 2], y: [-0.3, 3.2], pad: [34, 12, 10, 22] });
      g.axes({ yTicks: [[1, '1'], [2, '2']], xTicks: [[-1, '−1'], [0, '0'], [0.5, '1/2'], [1, '1'], [2, '2']], xLabel: 'β', yLabel: '|z|²' });
      g.hline(1, P.cyan, { dash: [4, 3], alpha: 0.8 });
      const lo = [], hi = [];
      for (let i = 0; i <= 150; i++) { const b = -1 + 3 * i / 150, c = cay(b); if (b <= 0.5 + 1e-9) lo.push([b, c.abs2]); if (b >= 0.5 - 1e-9) hi.push([b, c.abs2]); }
      g.line(lo, P.magenta, { width: 2.2 }); g.line(hi, P.cyan, { width: 2.2 });
      const c = cay(v);
      g.vline(v, P.amber, { alpha: 0.8 }); g.dot(v, c.abs2, P.amber, 5, { glow: 8 });
      g.legend([[P.magenta, L('β < 1/2：|z| > 1', 'β < 1/2: |z| > 1')], [P.cyan, L('β > 1/2：|z| < 1', 'β > 1/2: |z| < 1')]]);
      put($('plotMeta'), `|z|² − 1 = ${fix(c.defect, 4)}`);
    } else if (scene === 'cayley-fold') {
      const g = kit.plot(cvp, { x: [0, 3], y: [-1.25, 1.25], pad: [34, 12, 10, 22] });
      g.axes({ yTicks: [[-1, '−1'], [0, '0'], [0.6, '3/5'], [1, '1']], xTicks: [[0, '0'], [0.5, '1/2'], [1, '1'], [2, '2'], [3, '3']], xLabel: 't' });
      const c = [], s = [];
      for (let i = 0; i <= 150; i++) { const t = 3 * i / 150, f = fold(t); c.push([t, f.c]); s.push([t, f.s]); }
      g.line(c, P.cyan, { width: 2.2 }); g.line(s, P.magenta, { width: 2.2 });
      for (const t of [1 / 4, 1 / 3, 1 / 2, 3 / 4, 1, 3 / 2, 2, 3]) { const f = fold(t); g.dot(t, f.c, P.ink, 2.4); g.dot(t, f.s, P.ink, 2.4); }
      const l = fold(2.4);
      g.text(2.4, l.c, '(1 − t²)/(1 + t²)', P.cyan, { align: 'center', base: 'top', dy: 6 });
      g.text(2.4, l.s, '2t/(1 + t²)', P.magenta, { align: 'center', base: 'bottom', dy: -6 });
      const f = fold(v);
      g.vline(v, P.amber, { alpha: 0.8 }); g.dot(v, f.c, P.cyan, 4.5); g.dot(v, f.s, P.magenta, 4.5);
      put($('plotMeta'), `φ = ${fix(f.phi / DEG, 2)}°`);
    } else {
      const g = kit.plot(cvp, { x: [-6.7, 7.4], y: [-0.4, 3.2], pad: [30, 12, 10, 22] });
      g.axes({ yTicks: [0, 1, 2], xTicks: [-6, -3, 0, 3, 6].map((k) => [k, k > 0 ? `+${k}` : minus(k)]), xLabel: 'ΔB', yLabel: 'X = −ΔB mod 3' });
      for (let k = -6; k <= 6; k++) { const s = tri(k); if (s.X) { g.line([[k, 0], [k, s.X]], P.magenta, { width: 3 }); g.dot(k, s.X, P.magenta, 4); } else g.dot(k, 0, P.cyan, 5.5); }
      const s = tri(v);
      g.vline(v, P.amber, { alpha: 0.7 }); g.dot(v, s.X, P.amber, 8, { ring: true, width: 2 });
      g.legend([[P.cyan, L('X = 0：中性', 'X = 0: neutral')], [P.magenta, L('X ≠ 0：禁止', 'X ≠ 0: forbidden')]]);
      put($('plotMeta'), `X = ${s.X}`);
    }
  }

  const row = (i, cls, l, v) => { const r = $(`roR${i}`), c = `${cls} wide`.trim(); if (r.className !== c) r.className = c; put($(`roL${i}`), l); put($(`roV${i}`), v); };
  function drawText() {
    const v = val(), m = META[scene];
    let key = '', keyL = '', keySub = '', note = '', pv = '', pp = '';
    if (scene === 'quaternion-axes') {
      const q = quat(v), ex = q.ex;
      keyL = 'E = 1 + 2xyz − x² − y² − z²'; key = ex ? qs(ex.E) : fix(q.E, 4);
      keySub = L(`另算 |u × v|² = ${fix(q.area2, 4)}，(16/25)·sin²θ = ${fix(16 / 25 * Math.sin(v * DEG) ** 2, 4)}`, `separately |u × v|² = ${fix(q.area2, 4)}, (16/25)·sin²θ = ${fix(16 / 25 * Math.sin(v * DEG) ** 2, 4)}`);
      row(1, 'c', 'z = Re(UV⁻¹) = xy + u·v', q.zq ? qs(q.zq) : fix(q.z, 4));
      row(2, 'm', '|UV − VU|² = 4E', ex ? qs(ex.E4) : fix(q.comm2, 4));
      row(3, 'a', 'Re(UVU⁻¹V⁻¹) = 1 − 2E', ex ? qs(ex.re) : fix(q.reC, 4));
      row(4, '', L('实部 x = y', 'real parts x = y'), `1/√5 ≈ ${fix(q.x, 4)}`);
      note = q.E < 1e-12 ? L('两条虚轴共线：U 与 V 交换，E = 0，交换子是 1。', 'The axes are collinear: U and V commute, E = 0 and the commutator is 1.')
        : Math.abs(Math.abs(Math.sin(v * DEG)) - 1) < 1e-9 ? L('两条虚轴正交：E 取最大值 16/25，交换子读数 (−7/25, 24/25)。', 'The axes are orthogonal: E takes its largest value 16/25, and the commutator reads (−7/25, 24/25).')
          : L(`E 是最大值 16/25 的 ${fix(100 * q.E / 0.64, 0)}%。`, `E is ${fix(100 * q.E / 0.64, 0)}% of its largest value 16/25.`);
      pv = `θ ${fix(v, 0)}°`; pp = ex && ex.im ? `(${qs(ex.re)}, ${qs(ex.im)})` : `(${fix(q.reC, 3)}, ${fix(q.imC, 3)})`;
    } else if (scene === 'cayley-circle') {
      const c = cay(v), ex = c.ex;
      keyL = '|z|² − 1 = (1 − 2β)/|ρ|²'; key = ex ? qs(ex.defect) : fix(c.defect, 4);
      keySub = Math.abs(c.defect) < 1e-12 ? L('z 在单位圆上', 'z is on the unit circle') : c.defect > 0 ? L('z 在单位圆外', 'z is outside the unit circle') : L('z 在单位圆内', 'z is inside the unit circle');
      row(1, 'a', L('ρ = β + i（合成探针）', 'ρ = β + i (synthetic probe)'), ex ? (ex.beta.n === 0 ? 'i' : `${qs(ex.beta)} + i`) : `${fix(v, 4)} + i`);
      row(2, 'a', 'z = 1 − 1/ρ', ex ? cq(ex.re, ex.im) : `${fix(c.zr, 4)} + ${fix(c.zi, 4)}i`);
      row(3, 'c', '|z|', ex && ex.abs ? qs(ex.abs) : fix(Math.sqrt(c.abs2), 4));
      row(4, '', 'arg z', `${fix(c.arg / DEG, 2)}°`);
      note = Math.abs(c.defect) < 1e-12 ? L('β = 1/2：探针在临界线上，z = 3/5 + 4i/5 在单位圆上。', 'β = 1/2: the probe is on the critical line and z = 3/5 + 4i/5 is on the unit circle.')
        : c.defect > 0 ? L('β < 1/2：|z| > 1，z 在单位圆外。', 'β < 1/2: |z| > 1, z is outside the unit circle.') : L('β > 1/2：|z| < 1，z 在单位圆内。', 'β > 1/2: |z| < 1, z is inside the unit circle.');
      pv = `β ${fix(v, 2)}`; pp = ex ? cq(ex.re, ex.im) : `${fix(c.zr, 3)} + ${fix(c.zi, 3)}i`;
    } else if (scene === 'cayley-fold') {
      const f = fold(v), ex = f.ex;
      keyL = 'R e₁ = ((1 − t²)/(1 + t²), 2t/(1 + t²), 0)'; key = ex ? `(${qs(ex.c)}, ${qs(ex.s)}, 0)` : `(${fix(f.c, 4)}, ${fix(f.s, 4)}, 0)`;
      keySub = L(`φ = 2 arctan t = ${fix(f.phi / DEG, 2)}°`, `φ = 2 arctan t = ${fix(f.phi / DEG, 2)}°`);
      row(1, 'a', L('半角 t', 'half-angle t'), ex ? qs(ex.t) : fix(v, 4));
      row(2, 'm', 'R e₂', ex ? `(${qs(Q(-ex.s.n, ex.s.d))}, ${qs(ex.c)}, 0)` : `(${fix(-f.s, 4)}, ${fix(f.c, 4)}, 0)`);
      const err = f.err < 1e-15 ? '< 10⁻¹⁵' : `≈ ${f.err.toExponential(1).replace('e-', ' × 10^−')}`;
      row(3, 'c', L('R e₃ 与 RᵀR − I', 'R e₃ and RᵀR − I'), L(`(0, 0, 1)；最大元素 ${err}`, `(0, 0, 1); largest entry ${err}`));
      row(4, '', L('勾股数', 'Pythagorean triple'), ex ? `${ex.triple[0]}² + ${ex.triple[1]}² = ${ex.triple[2]}²` : L('t 不是小分母分数', 't is not a fraction with a small denominator'));
      note = f.t < 1e-12 ? L('t = 0：R 是恒等，标架不动。', 't = 0: R is the identity and the frame stays.')
        : L('z 轴不动，e₁、e₂ 在水平面内一起转过 φ；有理的 t 给出单位圆上的有理点。', 'The z axis stays; e₁ and e₂ turn together through φ in the horizontal plane, and a rational t gives a rational point of the unit circle.');
      pv = `t ${fix(v, 2)}`; pp = ex ? `(${qs(ex.c)}, ${qs(ex.s)})` : `(${fix(f.c, 3)}, ${fix(f.s, 3)})`;
    } else {
      const s = tri(v);
      keyL = 'e^(−2πi·ΔB/3)'; key = PHASE[s.X][0];
      keySub = s.neutral ? L('等于 1：三元性允许', 'equals 1: allowed by triality') : L('不等于 1：三元性禁止', 'not 1: forbidden by triality');
      row(1, 'a', 'ΔB', `${v > 0 ? '+' : ''}${minus(v)}`);
      row(2, s.neutral ? 'c' : 'm', L('X = −hΔB mod 3（h = 1）', 'X = −hΔB mod 3 (h = 1)'), String(s.X));
      row(3, '', L('相位转过的圈数 −ΔB/3', 'turns of the phase −ΔB/3'), qs(Q(-v, 3)));
      row(4, '', L('坐标', 'coordinates'), `(${fix(s.re, 4)}, ${fix(s.im, 4)})`);
      note = s.neutral ? (Math.abs(v) === 3 ? L('ΔB 是 3 的倍数，相位为 1。正文的手工推导：这样的算符维数至少是 15。', 'ΔB is a multiple of 3 and the phase is 1. The hand derivation in the text: such an operator has dimension at least 15.')
        : L('ΔB 是 3 的倍数，相位为 1：三元性允许。', 'ΔB is a multiple of 3 and the phase is 1: triality allows it.'))
        : L('ΔB 不是 3 的倍数：相位是 1 的非平凡立方根，三元性禁止这样的算符。', 'ΔB is not a multiple of 3: the phase is a nontrivial cube root of 1, and triality forbids such an operator.');
      pv = `ΔB ${v > 0 ? '+' : ''}${minus(v)}`; pp = PHASE[s.X][0];
    }
    put($('roKeyL'), keyL); put($('roKey'), key); put($('roKeySub'), keySub); put($('roNote'), note);
    put($('pillVar'), pv); put($('pillPhase'), `${L('读数', 'reading')} <strong>${pp}</strong>`);
    put($('stepHint'), L(m.hint[0], m.hint[1]));
  }

  const paint = kit.painter(() => { drawStage(); drawPlot(); drawText(); }, [$('stage'), $('plot')]);

  /* ---------- the rail: the quantity of the scene ---------- */
  const railLabel = (t) => {
    const v = S().val(t);
    if (scene === 'quaternion-axes') return `θ ${fix(v, 0)}° <small>/ 360°</small>`;
    if (scene === 'cayley-circle') return `β ${fix(v, 2)} <small>γ = 1</small>`;
    if (scene === 'cayley-fold') return `t ${fix(v, 2)} <small>/ 3</small>`;
    return `ΔB ${v > 0 ? '+' : ''}${minus(v)} <small>−6 … +6</small>`;
  };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 360, t: 90, rate: 40, step: 15,
    format: (t) => railLabel(t), onChange: () => paint()
  });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  function setScene(id) {
    scene = id;
    const s = SCENES[id];
    clock.pause(); clock.step = s.step; clock.rate = s.rate; clock.setMax(s.max, true);
  }

  /* ---------- direct manipulation: drag the amber handle of either picture ---------- */
  let drag = null;
  const pointer = (ev) => { const b = cv.getBoundingClientRect(); return [ev.clientX - b.left, ev.clientY - b.top]; };
  const hit = ([px, py]) => {
    if (!panels) return null;
    for (const k of ['A', 'B']) { const r = panels[k].rect; if (px >= r.x - 6 && px <= r.x + r.w + 6 && py >= r.y - 6 && py <= r.y + r.h + 6) return k; }
    return null;
  };
  /** The rail time that puts the handle of panel k under the pointer, or null where the panel has no handle. */
  function railAt(k, [px, py]) {
    const g = panels[k].g, d = [g.invX(px), g.invY(py)];
    if (scene === 'quaternion-axes') {
      if (k !== 'A') return null;
      const p = unproj(d); if (Math.hypot(p[0], p[1]) < 0.04) return null;
      return ((Math.atan2(p[1], p[0]) / DEG) + 360) % 360;
    }
    if (scene === 'cayley-circle') {
      if (k === 'A') return clamp(d[0], -1, 2) + 1;
      const w = [d[0] - 1, d[1] - 0.5], r = Math.hypot(w[0], w[1]); if (r < 1e-6) return null;
      const zc = [1 + 0.5 * w[0] / r, 0.5 + 0.5 * w[1] / r], a = 1 - zc[0], b = -zc[1], m = a * a + b * b;
      if (m < 1e-9) return null;
      return clamp(a / m, -1, 2) + 1;
    }
    if (scene === 'cayley-fold') {
      let p = d;
      if (k === 'A') p = unproj(d);
      const r = Math.hypot(p[0], p[1]); if (r < 0.04) return null;
      const den = r + p[0];
      return den < 1e-9 ? (p[1] >= 0 ? 3 : 0) : clamp(p[1] / den, 0, 3);
    }
    const cur = val();
    if (k === 'A') return clamp(Math.round(d[0]), -6, 6) + 6;
    if (Math.hypot(d[0], d[1]) < 0.2) return null;
    const j = ((Math.round(-3 * Math.atan2(d[1], d[0]) / TAU) % 3) + 3) % 3;   // the class whose root is nearest
    let dB = cur + (((j - cur) % 3) + 3) % 3; if (dB - cur === 2) dB -= 3;
    if (dB > 6) dB -= 3; if (dB < -6) dB += 3;
    return dB + 6;
  }
  cv.addEventListener('pointerdown', (ev) => {
    const at = pointer(ev), k = hit(at); if (!k) return;
    const t = railAt(k, at); if (t == null) return;
    drag = k; try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* synthetic events */ }
    cv.classList.add('dragging'); cards.mark(null); clock.pause(); clock.set(t);
  });
  cv.addEventListener('pointermove', (ev) => { if (!drag) return; const t = railAt(drag, pointer(ev)); if (t != null) clock.set(t); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(type, () => { drag = null; cv.classList.remove('dragging'); });

  /* ---------- experiment cards: one hand computation of one chapter each ---------- */
  const PRESETS = {};
  for (const id of Object.keys(SCENES)) PRESETS[id] = { still: SCENES[id].at };
  const NOTES = {
    'quaternion-axes': ['θ = 90°：两条虚轴正交，E = |u × v|² = 16/25，|UV − VU|² = 4E = 64/25，交换子读数 1 − 2E = −7/25。', 'θ = 90°: the imaginary axes are orthogonal, E = |u × v|² = 16/25, |UV − VU|² = 4E = 64/25, and the commutator reads 1 − 2E = −7/25.'],
    'cayley-circle': ['合成探针 ρ = 1/2 + i（不是 ζ 的零点）：z = 1 − 1/ρ = 3/5 + 4i/5，|z| = 1；β 离开 1/2，z 就离开单位圆。', 'Synthetic probe ρ = 1/2 + i (not a zero of ζ): z = 1 − 1/ρ = 3/5 + 4i/5 and |z| = 1; once β leaves 1/2, z leaves the unit circle.'],
    'cayley-fold': ['半角 t = 1/2：e₁ 转到 (3/5, 4/5)，e₂ 转到 (−4/5, 3/5)，z 轴不动，转角 2 arctan(1/2) ≈ 53.13°。', 'Half-angle t = 1/2: e₁ turns to (3/5, 4/5), e₂ to (−4/5, 3/5), the z axis stays, and the angle is 2 arctan(1/2) ≈ 53.13°.'],
    'baryon-triality': ['ΔB = 1（如 QQQL）：相位 e^(−2πi/3) = −1/2 − (√3/2)i 不是 1，三元性禁止它；只有 3 的倍数给出相位 1。', 'ΔB = 1 (as for QQQL): the phase e^(−2πi/3) = −1/2 − (√3/2)i is not 1, so triality forbids it; only multiples of 3 give the phase 1.']
  };
  function applyPreset(id) { setScene(id); clock.set(SCENES[id].at); }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：拖动舞台上的琥珀色手柄或时间轴，数值随之重算。随时可以再选一张卡。', 'Free play: drag the amber handle on the stage or the rail; the numbers are recomputed as you go. Pick a card again at any time.']
  });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.PHASE_DEBUG = {
    get state() {
      const v = val();
      const base = { scene, preset: cards.current, t: clock.t, max: clock.max, step: clock.step, playing: clock.playing, layout: panels ? (panels.side ? 'side' : 'stack') : null };
      if (scene === 'quaternion-axes') { const q = quat(v); return { ...base, theta: v, x: q.x, y: q.y, z: q.z, E: q.E, area2: q.area2, comm2: q.comm2, C: q.C.slice(), u: q.u.slice(), v: q.v.slice() }; }
      if (scene === 'cayley-circle') { const c = cay(v); return { ...base, beta: v, gamma: GAMMA, zr: c.zr, zi: c.zi, abs2: c.abs2 }; }
      if (scene === 'cayley-fold') { const f = fold(v); return { ...base, tHalf: v, R: f.R.map((r) => r.slice()), phi: f.phi }; }
      const s = tri(v); return { ...base, dB: v, re: s.re, im: s.im, X: s.X, neutral: s.neutral };
    },
    seek: (t) => { clock.pause(); clock.set(t); },
    /** Viewport coordinates of the handle of panel 'A' or 'B' when the quantity of the scene is `value`. */
    handle: (value, k = 'A') => {
      paint.now();
      const g = panels[k].g, b = cv.getBoundingClientRect();
      let p;
      if (scene === 'quaternion-axes') p = proj([AX * Math.cos(value * DEG), AX * Math.sin(value * DEG), 0]);
      else if (scene === 'cayley-circle') { const c = cay(value); p = k === 'A' ? [value, GAMMA] : [c.zr, c.zi]; }
      else if (scene === 'cayley-fold') { const f = fold(value); p = k === 'A' ? proj([f.c, f.s, 0]) : [f.c, f.s]; }
      else { const s = tri(value); p = k === 'A' ? [value, -0.3] : [s.re, s.im]; }
      return [b.left + g.X(p[0]), b.top + g.Y(p[1])];
    }
  };
  window.TRV_THUMB = () => { setScene('quaternion-axes'); clock.set(70); paint.now(); };
  cards.pick(cards.initial('quaternion-axes'));   // a chapter cites one card: ::: {.viz src="phase-readouts" preset="cayley-circle"}
  paint();
})();
