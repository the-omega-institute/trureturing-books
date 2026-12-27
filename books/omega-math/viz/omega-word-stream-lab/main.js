/* OMEGA//WORD · 一枚字、一条流 · one word, one stream (Chapters 1, 19–24)
   Seven scenes on one 2D stage. Each holds finitely many integers and takes another piece only when they run out.
     horizon   the primitive pairs [P : Q] of height max(|P|, |Q|) ≤ M; the rail raises M until a product fits
     swap      two 12-bit words H, K acting on a 6-bit word x, in both orders, axis by axis over 𝔽₄
     second    the sixteen maps x ↦ (a ⊙ x) ⊕ b of one axis: the first pass, then the second
     rings     A + B on five residue rings, and on the limb line where the carry shows; the rail is B
     pell      the interval between consecutive Pell fractions, rescaled at every step so that it fills the stage
     holes     a 0/1 value on the twelve edges of the octahedron and the curl on its eight faces
     jet       Horner's scheme on (r₀, r₁, r₂) for P(x + η) over ℤ or 𝔽₄
   The integers are exact (big integers for Pell); floating point only places the drawing.
   Colours: cyan stays or agrees, magenta escapes or differs, amber is the current choice.
   Read-only probe for the browser suite: window.WORD_DEBUG. */
(() => {
  'use strict';
  const { kit, L, palette: P } = TRV;
  const { clamp } = kit;
  const $ = (id) => document.getElementById(id);
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const minus = (n) => String(n).replace('-', '−');
  const MOD = 2730;
  const COVER = TRV.thumbMode ? 2 : 1;

  /* ---------- arithmetic ---------- */
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  /** The representative of [p : q] with coprime entries and q > 0, or [1 : 0]. */
  function reduced([p, q]) {
    const g = gcd(p, q) * (q < 0 || (q === 0 && p < 0) ? -1 : 1);
    return [p / g, q / g];
  }
  const height = ([p, q]) => Math.max(Math.abs(p), Math.abs(q));
  const REACH = 12;
  const POINTS = [[1, 0]];
  for (let q = 1; q <= REACH; q++) for (let p = -REACH; p <= REACH; p++) if (gcd(p, q) === 1) POINTS.push([p, q]);
  const PAIRS = [[[1, 2], [2, 5]], [[1, 2], [1, 3]], [[1, 3], [1, 4]]];

  // 𝔽₄ = {0, 1, ω, ω + 1} written 0, 1, 2, 3: ⊕ is XOR, the nonzero elements are the powers of 2
  const f4mul = (a, b) => (a && b ? 1 + ((a - 1 + b - 1) % 3) : 0);
  const digits = (n) => [n & 3, (n >> 2) & 3, (n >> 4) & 3];
  const undigits = (d) => d[0] + 4 * d[1] + 16 * d[2];
  const word = (H) => ({ a: digits(H >> 6), b: digits(H & 63) });
  const act = (H, x) => { const w = word(H); return undigits(digits(x).map((v, i) => f4mul(w.a[i], v) ^ w.b[i])); };
  /** H ⋆ K: first K, then H. */
  const compose = (H, K) => { const h = word(H), k = word(K); return 64 * undigits(h.a.map((v, i) => f4mul(v, k.a[i]))) + undigits(h.a.map((v, i) => f4mul(v, k.b[i]) ^ h.b[i])); };
  const once = (a, b, x) => f4mul(a, x) ^ b;
  /** How many of the four points the second pass still moves. */
  const stillMoving = (a, b) => range(4).filter((x) => once(a, b, once(a, b, x)) !== once(a, b, x)).length;

  const PRIMES = [2, 3, 5, 7, 13], BASIS = [1365, 910, 546, 1170, 1470];
  const residues = (n) => PRIMES.map((p) => n % p);
  const glue = (r) => r.reduce((s, v, i) => s + v * BASIS[i], 0) % MOD;

  const KMAX = 20;
  const PELL = [[1n, 1n]];
  while (PELL.length < KMAX + 10) { const [p, q] = PELL[PELL.length - 1]; PELL.push([p + 2n * q, p + q]); }
  const norm = ([p, q]) => p * p - 2n * q * q;
  /** I_k: the endpoints in order, and which one is new. */
  function interval(k) {
    const old = PELL[k], fresh = PELL[k + 1], freshRight = fresh[0] * old[1] > old[0] * fresh[1];
    return { left: freshRight ? old : fresh, right: freshRight ? fresh : old, freshRight, den: old[1] * fresh[1] };
  }

  // the octahedron: vertices +X −X +Y −Y +Z −Z, edges by great circle, faces by the three signs
  const NAMES = ['+X', '−X', '+Y', '−Y', '+Z', '−Z'];
  const EDGES = [[0, 2], [1, 2], [1, 3], [0, 3], [2, 4], [3, 4], [3, 5], [2, 5], [0, 4], [1, 4], [1, 5], [0, 5]];
  const FACES = range(8).map((f) => {
    const v = [(f >> 2) & 1, 2 + ((f >> 1) & 1), 4 + (f & 1)];
    return { v, e: range(12).filter((e) => EDGES[e].every((u) => v.includes(u))) };
  });
  const curl = (c) => FACES.map((f) => f.e.reduce((s, e) => s ^ ((c >> e) & 1), 0));
  const gradient = (phi) => EDGES.reduce((c, [u, v], e) => c | ((((phi >> u) ^ (phi >> v)) & 1) << e), 0);
  const GRADIENTS = new Set(range(64).map(gradient));
  const loopXY = (c) => (c ^ (c >> 1) ^ (c >> 2) ^ (c >> 3)) & 1;
  const WALK = [0, 11, 6];   // the three edges of 2113, in the order that carries a 1 from face 0 to face 7

  const Zring = { name: 'ℤ', add: (a, b) => a + b, mul: (a, b) => a * b, int: (n) => n, show: minus, xs: range(9).map((i) => i - 4) };
  const Fring = { name: '𝔽₄', add: (a, b) => a ^ b, mul: f4mul, int: (n) => n & 1, show: (v) => ['0', '1', 'ω', 'ω+1'][v], xs: range(4) };
  const SERIES = {
    z: { ring: Zring, c: [1, 0, -3, 5, 7], text: 'X⁴ − 3X² + 5X + 7', x: 2 },
    f: { ring: Fring, c: [1, 0, 1, 1, 1], text: 'X⁴ − 3X² + 5X + 7', x: 2 },
    w: { ring: Fring, c: [1, 2, 0, 1], text: 'X³ + ωX² + 1', x: 1 }
  };
  /** The rows of Horner's scheme for P(x + η) in R[η]/(η³), and P″(x) from the formal second derivative. */
  function horner(ser, x) {
    const { ring: R, c } = SERIES[ser], rows = [[c[0], 0, 0]];
    for (let s = 1; s < c.length; s++) {
      const [r0, r1, r2] = rows[s - 1];
      rows.push([R.add(R.mul(x, r0), c[s]), R.add(r0, R.mul(x, r1)), R.add(r1, R.mul(x, r2))]);
    }
    let second = 0;
    c.forEach((v, i) => { const k = c.length - 1 - i; if (k >= 2) second = R.add(R.mul(second, x), R.mul(R.int(k * (k - 1)), v)); });
    return { rows, second };
  }

  /* ---------- state ---------- */
  const S = { scene: 'horizon', pair: 0, H: 2730, K: 1282, x: 39, a: 0, b: 2, A: 1365, free: null, holes: null, ser: 'w', jx: 1 };
  const SCENES = {
    horizon: { max: () => REACH - 1, rate: 2.2, tau: (t) => `M ${1 + t} <small>/ ${REACH}</small>` },
    swap: { max: () => 2, rate: 0.8, tau: (t) => `${L('第', 'step')} ${t} <small>/ 2${L(' 步', '')}</small>` },
    second: { max: () => 2, rate: 0.8, tau: (t) => `${L('第', 'pass')} ${t} <small>/ 2${L(' 遍', '')}</small>` },
    rings: { max: () => MOD - 1, rate: 420, tau: (t) => `B ${t} <small>/ ${MOD - 1}</small>` },
    pell: { max: () => KMAX, rate: 1.1, tau: (t) => `k ${t} <small>/ ${KMAX}</small>` },
    holes: { max: () => 4, rate: 0.9, tau: (t) => `${t} <small>/ 4</small>` },
    jet: { max: () => SERIES[S.ser].c.length - 1, rate: 1.1, tau: (t) => `${L('第', 'step')} ${t} <small>/ ${SERIES[S.ser].c.length - 1}${L(' 步', '')}</small>` }
  };
  const whole = () => Math.floor(clock.t + 1e-9);
  const cochain = () => (S.free != null ? S.free : WALK.slice(0, whole()).reduce((c, e) => c | (1 << e), 0));
  const open = () => (S.holes != null ? S.holes : whole() >= 4);

  /** Everything the page states about the present scene, computed once per frame. */
  function model() {
    const k = whole();
    switch (S.scene) {
      case 'horizon': {
        const [A, B] = PAIRS[S.pair], raw = [A[0] * B[1] + A[1] * B[0], A[1] * B[1] - A[0] * B[0]], prod = reduced(raw), M = 1 + k;
        return { M, A, B, raw, prod, need: height(prod), inside: height(prod) <= M, count: POINTS.filter((p) => height(p) <= M).length };
      }
      case 'swap': {
        const top = [S.x, act(S.H, S.x)], low = [S.x, act(S.K, S.x)];
        top.push(act(S.K, top[1])); low.push(act(S.H, low[1]));
        const KH = compose(S.K, S.H), HK = compose(S.H, S.K);
        return { k, top, low, KH, HK, apart: range(64).filter((x) => act(KH, x) !== act(HK, x)).length };
      }
      case 'second': {
        const first = range(4).map((x) => once(S.a, S.b, x)), again = first.map((v) => once(S.a, S.b, v));
        const table = range(4).map((a) => range(4).map((b) => stillMoving(a, b)));
        return { k, first, again, table, moving: table[S.a][S.b], quiet: table.flat().filter((n) => n === 0).length };
      }
      case 'rings': {
        const sum = S.A + k, r = residues(S.A).map((v, i) => (v + (k % PRIMES[i])) % PRIMES[i]);
        return { A: S.A, B: k, sum, start: residues(S.A), steps: residues(k), r, low: glue(r), high: Math.floor(sum / MOD) };
      }
      case 'pell': return { k, ...interval(k) };
      case 'holes': {
        const c = cochain(), f = curl(c), holes = open(), kept = f.filter((_, i) => !holes || (i !== 0 && i !== 7));
        return { k, c, curl: f, holes, closed: kept.every((v) => v === 0), gradient: GRADIENTS.has(c), loop: loopXY(c) };
      }
      default: { const h = horner(S.ser, S.jx); return { k, ...h, end: h.rows[h.rows.length - 1] }; }
    }
  }

  /* ---------- canvas helpers; every text is logged with its box, so that the suite can look for collisions ---------- */
  let ctx = null, drawn = [], hits = [];
  const FACE = { body: () => TRV.fonts.body, data: () => TRV.fonts.data, display: () => TRV.fonts.display };
  function text(str, x, y, color, o = {}) {
    if (TRV.thumbMode && !o.cover) return;
    const size = (o.size || 11.5) * (o.cover ? COVER : 1);
    ctx.font = `${o.weight || 400} ${size}px ${FACE[o.face || 'data']()}`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(str).width, x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = P.stage; ctx.strokeText(str, x0, y); }
    ctx.fillStyle = color; ctx.fillText(str, x0, y); ctx.globalAlpha = 1;
    if (ctx.canvas.id === 'cv' && (o.alpha == null || o.alpha > 0.3)) drawn.push({ s: str, x0, y0: y - size * 0.45, x1: x0 + w, y1: y + size * 0.45 });
  }
  function line(pts, color, width = 1.5, o = {}) {
    ctx.strokeStyle = color; ctx.lineWidth = width * COVER; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.setLineDash(o.dash || []); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (o.glow) { ctx.shadowColor = color; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); if (o.close) ctx.closePath(); ctx.stroke();
    ctx.setLineDash([]); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  function fill(pts, color, alpha = 1) {
    ctx.fillStyle = color; ctx.globalAlpha = alpha; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  function dot(x, y, r, color, o = {}) {
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.beginPath(); ctx.arc(x, y, r * COVER, 0, 2 * Math.PI);
    if (o.glow) { ctx.shadowColor = color; ctx.shadowBlur = o.glow; }
    if (o.ring) { ctx.strokeStyle = color; ctx.lineWidth = (o.width || 1.6) * COVER; ctx.stroke(); } else { ctx.fillStyle = color; ctx.fill(); }
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  /** An arrow whose head stops `gap` pixels short of b. */
  function arrow(a, b, color, width = 1.6, o = {}) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], g0 = o.from || 0, g1 = o.gap || 0;
    const p = [a[0] + u[0] * g0, a[1] + u[1] * g0], q = [b[0] - u[0] * g1, b[1] - u[1] * g1], h = 7;
    line([p, q], color, width, o);
    fill([q, [q[0] - u[0] * h - u[1] * h * 0.45, q[1] - u[1] * h + u[0] * h * 0.45], [q[0] - u[0] * h + u[1] * h * 0.45, q[1] - u[1] * h - u[0] * h * 0.45]], color, o.alpha == null ? 1 : o.alpha);
  }
  const hit = (x, y, w, h, act) => hits.push({ x, y, w, h, act });

  /* ---------- Chapter 1: the finite horizon ---------- */
  let grid = null;
  function drawHorizon(bx, m, t) {
    const sy = (bx.h - 22) / (REACH + 0.9), sx = Math.min(bx.w / (2 * REACH + 2), sy * 1.7), ox = bx.x + bx.w / 2, oy = bx.y + bx.h - 8;
    const X = (p) => ox + p * sx, Y = (q) => oy - q * sy, e = 1 + t + 0.5;
    grid = { X, Y, sx, sy, ox, oy };
    line([[X(-REACH - 0.8), oy], [X(REACH + 0.8), oy]], P.lineHot, 1); line([[ox, oy], [ox, Y(REACH + 0.6)]], P.lineHot, 1);
    fill([[X(-e), oy], [X(-e), Y(e)], [X(e), Y(e)], [X(e), oy]], P.cyan, 0.06);
    for (const p of POINTS) { const into = height(p) <= m.M; dot(X(p[0]), Y(p[1]), into ? Math.min(3.2, sx * 0.24) : 1.3, into ? P.cyan : P.dim, { alpha: into ? 0.9 : 0.5 }); }
    const go = (p) => { const s = Math.min((REACH + 0.6) / Math.max(1, Math.abs(p[0])), (REACH + 0.4) / Math.max(1, p[1])); return [[ox, oy], [X(p[0] * s), Y(p[1] * s)]]; };
    line(go(m.A), P.ink, 1, { alpha: 0.35 }); line(go(m.B), P.ink, 1, { alpha: 0.35 });
    const col = m.inside ? P.cyan : P.magenta;
    line(go(m.prod), col, 1.4, { alpha: 0.7, dash: [5, 4] });
    line([[X(-e), oy], [X(-e), Y(e)], [X(e), Y(e)], [X(e), oy]], P.amber, 2.2, { glow: 8 });
    const name = (p) => `[${minus(p[0])}:${p[1]}]`;
    for (const [p, side] of [[m.A, -1], [m.B, 1]]) { dot(X(p[0]), Y(p[1]), 5, P.ink); text(name(p), X(p[0]) + 9 * side, Y(p[1]), P.ink, { align: side < 0 ? 'right' : 'left', size: 12, halo: true }); }
    if (m.raw[0] !== m.prod[0] || m.raw[1] !== m.prod[1]) { dot(X(m.raw[0]), Y(m.raw[1]), 6, col, { ring: true }); text(`(${m.raw.map(minus).join(', ')})`, X(m.raw[0]) + 11, Y(m.raw[1]), P.dim, { size: 12, halo: true }); }
    dot(X(m.prod[0]), Y(m.prod[1]), 6, col, { glow: 12 }); text(name(m.prod), X(m.prod[0]) + 11, Y(m.prod[1]) + 1, col, { size: 13, weight: 600, halo: true });
    text(`M = ${m.M}`, m.M < 5 ? X(-e) - 7 : X(-e), m.M < 5 ? Y(e) + 6 : Y(e) - 12, P.amber, { align: m.M < 5 ? 'right' : 'left', size: 12.5, weight: 600, halo: true });
    text('P', X(REACH + 0.8), oy - 9, P.dim, { align: 'right' }); text('Q', ox + 7, Y(REACH + 0.5), P.dim);
  }

  /* ---------- Chapter 19: two words, two orders ---------- */
  function drawSwap(bx, m, t) {
    const gap = 10, rowH = (bx.h - gap) / 2, u = Math.min(bx.w / 20.4, (rowH - 36) / 4.2, 34), W = 20.4 * u, x0 = bx.x + (bx.w - W) / 2;
    const at = [0, 8.7, 17.4], between = [3.7, 12.4], small = clamp(u * 0.55, 9.5, 14);
    const row = (y, states, words, title, end) => {
      const y1 = y + 22, done = t >= 2 - 1e-9;
      text(title, x0, y + 8, P.dim, { face: 'body', size: 12 });
      if (done) text(end, x0 + W, y + 8, P.ink, { align: 'right', size: 12 });
      states.forEach((v, s) => {
        const show = clamp(t - s + 1, 0, 1); if (s && show <= 0) return;
        digits(v).forEach((d, i) => {
          const cx = x0 + (at[s] + i) * u, differs = s === 2 && digits(m.top[2])[i] !== digits(m.low[2])[i];
          for (let q = 0; q < 4; q++) {
            const cy = y1 + (3 - q) * u, on = q === d;
            line(rect(cx + 1.5, cy + 1.5, u - 3, u - 3), P.lineHot, 1, { close: true, alpha: 0.7 * show });
            if (on) fill(rect(cx + 3, cy + 3, u - 6, u - 6), s === 2 ? (differs ? P.magenta : P.cyan) : P.ink, (s === 2 ? 0.95 : 0.72) * show);
            if (u > 17) text(String(q), cx + u / 2, cy + u / 2, on ? P.stage : P.dim, { align: 'center', size: Math.min(small, 12), alpha: show * (on ? 1 : 0.5) });
            if (!s) hit(cx, cy, u, u, () => { const x = digits(S.x); x[i] = q; S.x = undigits(x); });
          }
        });
        text(String(v), x0 + (at[s] + 1.5) * u, y1 + 4 * u + 9, s === 2 ? (m.top[2] === m.low[2] ? P.cyan : P.magenta) : P.ink, { align: 'center', size: 13, weight: 600, alpha: show });
      });
      words.forEach((key, s) => {
        const w = word(S[key]), wx = x0 + between[s] * u, now = t > s && t <= s + 1 + 1e-9 && t < 2, wy = y1 + 0.55 * u;
        line(rect(wx, wy, 4.3 * u, 2.9 * u), now ? P.amber : P.lineHot, now ? 2 : 1.2, { close: true, glow: now ? 8 : 0 });
        text(key, wx + 0.65 * u, wy + 0.5 * u, P.violet, { align: 'center', size: small + 1, weight: 700 });
        text(String(S[key]), wx + 4.1 * u, wy + 0.5 * u, P.dim, { align: 'right', size: small });
        ['a', 'b'].forEach((part, r) => {
          text(part, wx + 0.65 * u, wy + (1.35 + r * 0.95) * u, P.dim, { align: 'center', size: small });
          w[part].forEach((d, i) => {
            const cx = wx + (1.7 + i) * u, cy = wy + (1.35 + r * 0.95) * u;
            text(String(d), cx, cy, P.ink, { align: 'center', size: small + 1, weight: 600 });
            hit(cx - u / 2, cy - u / 2, u, 0.95 * u, () => { const v = word(S[key]); v[part][i] = (v[part][i] + 1) % 4; S[key] = 64 * undigits(v.a) + undigits(v.b); });
          });
        });
        arrow([x0 + (at[s] + 3) * u, y1 + 2 * u], [wx, y1 + 2 * u], P.dim, 1.2, { from: 2, gap: 3 }); arrow([wx + 4.3 * u, y1 + 2 * u], [x0 + at[s + 1] * u, y1 + 2 * u], P.dim, 1.2, { from: 2, gap: 2 });
      });
    };
    row(bx.y, m.top, ['H', 'K'], L('先 H 后 K', 'H first, then K'), `K ⋆ H = ${m.KH}`);
    row(bx.y + rowH + gap, m.low, ['K', 'H'], L('先 K 后 H', 'K first, then H'), `H ⋆ K = ${m.HK}`);
  }

  /* ---------- Chapter 20: the second pass ---------- */
  function drawSecond(bx, m, t) {
    const side = Math.min(bx.h - 24, bx.w * 0.4, 300), total = side + 24 + Math.min(bx.w - side - 24, side * 1.75), x0 = bx.x + (bx.w - total) / 2 + 22, y0 = bx.y + (bx.h - side - 20) / 2 + 20, c = (side - 4) / 4;
    text('b', x0 + side / 2, y0 - 26 + 4, P.dim, { align: 'center' }); text('a', x0 - 19, y0 + side / 2, P.dim, { align: 'center' });
    for (let a = 0; a < 4; a++) {
      text(String(a), x0 - 8, y0 + (a + 0.5) * c, P.dim, { align: 'center' });
      for (let b = 0; b < 4; b++) {
        if (!a) text(String(b), x0 + (b + 0.5) * c, y0 - 8, P.dim, { align: 'center' });
        const n = m.table[a][b], X = x0 + b * c, Y = y0 + a * c, sel = a === S.a && b === S.b;
        fill(rect(X + 2, Y + 2, c - 4, c - 4), n ? P.magenta : P.cyan, n ? 0.13 : 0.85);
        text(String(n), X + c / 2, Y + c / 2, n ? P.magenta : P.stage, { align: 'center', size: Math.min(18, c * 0.42), weight: 700 });
        if (sel) line(rect(X + 1, Y + 1, c - 2, c - 2), P.amber, 2.6, { close: true, glow: 10 });
        hit(X, Y, c, c, () => { S.a = a; S.b = b; replay(); });
      }
    }
    const dx = x0 + side + 40, dw = bx.x + bx.w - dx - 14, w = Math.min(dw, side * 1.6), cols = [dx, dx + w / 2, dx + w], Y = (q) => y0 + (q + 0.5) * c, r = clamp(c * 0.24, 8, 13);
    [['x'], [L('第一遍', w < 220 ? '1st' : '1st pass')], [L('第二遍', w < 220 ? '2nd' : '2nd pass')]].forEach(([s], i) => text(s, cols[i], y0 - 12, P.dim, { align: 'center', face: i ? 'body' : 'data', size: 12 }));
    const f1 = clamp(t, 0, 1), f2 = clamp(t - 1, 0, 1), live = new Set(m.first);
    range(4).forEach((x) => { if (f1 > 0) { const a = [cols[0], Y(x)], b = [cols[1], Y(m.first[x])]; arrow(a, [a[0] + (b[0] - a[0]) * f1, a[1] + (b[1] - a[1]) * f1], P.ink, 1.6, { from: r + 2, gap: f1 < 1 ? 0 : r + 3, alpha: 0.75 }); } });
    live.forEach((v) => { if (f2 > 0) { const to = once(S.a, S.b, v), a = [cols[1], Y(v)], b = [cols[2], Y(to)]; arrow(a, [a[0] + (b[0] - a[0]) * f2, a[1] + (b[1] - a[1]) * f2], to === v ? P.cyan : P.magenta, 2.8, { from: r + 2, gap: f2 < 1 ? 0 : r + 3, glow: 6 }); } });
    const after = new Set(m.again);
    cols.forEach((X, i) => range(4).forEach((q) => {
      const on = i === 0 || (i === 1 ? f1 >= 1 && live.has(q) : f2 >= 1 && after.has(q));
      dot(X, Y(q), r, P.stage); dot(X, Y(q), r, on ? P.ink : P.lineHot, { ring: true, width: on ? 1.8 : 1 });
      text(String(q), X, Y(q), on ? P.ink : P.dim, { align: 'center', size: Math.min(12, r * 1.15), alpha: on ? 1 : 0.55, weight: on ? 600 : 400 });
    }));
  }

  /* ---------- Chapter 21: five rings and one carry ---------- */
  let limb = null;
  function drawRings(bx, m) {
    const barH = 74, area = bx.h - barH, two = bx.w < 420 && area > 150, perRow = two ? 3 : 5, rows = two ? 2 : 1;
    const cw = bx.w / perRow, ch = area / rows, R = Math.min(cw / 2 - 11, ch / 2 - 17, 92);
    PRIMES.forEach((p, i) => {
      const inRow = two && i > 2 ? 2 : perRow, col = two && i > 2 ? i - 3 : i, r = two && i > 2 ? 1 : 0;
      const cx = bx.x + (bx.w - inRow * cw) / 2 + (col + 0.5) * cw, cy = bx.y + (r + 0.5) * ch - 7;
      const at = (v, rad = R) => { const th = (2 * Math.PI * v) / p - Math.PI / 2; return [cx + rad * Math.cos(th), cy + rad * Math.sin(th)]; };
      ctx.strokeStyle = P.lineHot; ctx.lineWidth = COVER; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
      if (m.steps[i]) line(range(m.steps[i] * 24 + 1).map((j) => at(m.start[i] + j / 24)), P.cyan, 3, { glow: 6 });
      for (let v = 0; v < p; v++) { dot(...at(v), 3, P.stage); dot(...at(v), 2.2, P.dim, { alpha: 0.9 }); }
      dot(...at(m.start[i]), 5, P.stage); dot(...at(m.start[i]), 5, P.ink, { ring: true });
      dot(...at(m.r[i]), 5, P.cyan, { glow: 10 });
      text(String(m.r[i]), cx, cy, P.cyan, { align: 'center', size: clamp(R * 0.6, 15, 28), weight: 600 });
      text(`mod ${p}`, cx, cy + R + 15, P.dim, { align: 'center', size: 11 });
    });
    const x0 = bx.x + 6, w = bx.w - 12, y = bx.y + area + 27, X = (n) => x0 + (n / (2 * MOD)) * w, h = 13, over = Math.max(0, m.sum - MOD);
    limb = { X, inv: (px) => ((px - x0) / w) * 2 * MOD, y0: y - 26, y1: y + h + 26 };
    fill(rect(X(0), y, X(MOD) - X(0), h), P.lineHot, 0.18); fill(rect(X(MOD), y, X(MOD) - X(0), h), P.lineHot, 0.08);
    fill(rect(X(0), y, X(m.A) - X(0), h), P.ink, 0.55);
    fill(rect(X(m.A), y, X(Math.min(m.sum, MOD)) - X(m.A), h), P.cyan, 0.8);
    if (over) fill(rect(X(MOD), y, X(m.sum) - X(MOD), h), P.magenta, 0.9);
    line([[X(MOD), y - 7], [X(MOD), y + h + 7]], P.ink, 2); line(rect(X(0), y, w, h), P.lineHot, 1, { close: true });
    line([[X(m.sum), y - 6], [X(m.sum), y + h + 6]], P.amber, 3, { glow: 8 });
    const wide = bx.w > 430, tag = `${m.A} + ${m.B} = ${m.sum}`, tw = tag.length * 7.4;
    text(tag, clamp(X(m.sum), x0 + tw / 2, x0 + w - tw / 2), y - 16, P.amber, { align: 'center', size: 12.5, weight: 600 });
    text(String(MOD), X(MOD), y + h + 17, P.ink, { align: 'center' });
    text(`${L('低节', wide ? 'low limb' : 'low')} ${m.low}`, X(0), y + h + 17, P.cyan, { size: 12.5, weight: 600 });
    text(`${L('进位', 'carry')} ${m.high}`, x0 + w, y + h + 17, m.high ? P.magenta : P.dim, { align: 'right', size: 12.5, weight: 600 });
  }

  /* ---------- Chapter 22: the Pell interval, always the same size on the stage ---------- */
  /** For I_k in units of its own width: where √2 sits, measured from the left end (exact conjugates, no cancellation). */
  const rootAt = (k) => {
    const { left, freshRight } = interval(k), [p, q] = left.map(Number), other = Number(freshRight ? PELL[k + 1][1] : PELL[k][1]);
    return other / (p + q * Math.SQRT2);
  };
  const widthRatio = (j, k) => { let r = 1; for (let i = k; i < j; i++) r *= Number(PELL[i][1]) / Number(PELL[i + 2][1]); for (let i = j; i < k; i++) r /= Number(PELL[i][1]) / Number(PELL[i + 2][1]); return r; };
  function drawPell(bx, m, t, bare) {
    const k = Math.floor(t + 1e-9), f = clamp(t - k, 0, 1), e = f * f * (3 - 2 * f), labels = bare ? 0 : 40;
    const S0 = bx.w * 0.8, cx = bx.x + bx.w / 2, rowH = (bx.h - labels - 12) / 3.15, top = bx.y + labels + 6;
    const W = Math.pow(widthRatio(k + 1, k), e), mid = (1 - e) * (0.5 - rootAt(k)) + e * (0.5 - rootAt(k + 1)), rootX = cx - mid * S0;
    const ends = (j) => { const s = (widthRatio(j, k) / W) * S0, a = rootAt(j); return [rootX - a * s, rootX + (1 - a) * s]; };
    const Y = (j) => top + (j - k - e) * rowH;
    ctx.save(); ctx.beginPath(); ctx.rect(bx.x - 20, top - 12 * COVER, bx.w + 40, bx.h - labels + 12 * COVER); ctx.clip();
    for (let j = Math.max(0, k - 1); j <= k + 4; j++) {
      const [l0, r0] = ends(j), [l1, r1] = ends(j + 1), y0 = Y(j), y1 = Y(j + 1);
      fill([[l0, y0], [r0, y0], [r1, y1], [l1, y1]], P.violet, 0.13);
      line([[l0, y0], [l1, y1]], P.cyan, 1.2, { alpha: 0.55 }); line([[r0, y0], [r1, y1]], P.magenta, 1.2, { alpha: 0.55 });
    }
    line([[rootX, top - 8], [rootX, bx.y + bx.h]], P.ink, 1.4, { dash: [5, 5], alpha: 0.8 });
    for (let j = Math.max(0, k - 1); j <= k + 3; j++) {
      const [l, r] = ends(j), y = Y(j), now = j === k, I = interval(j), big = r - l > 30;
      line([[l, y], [r, y]], P.ink, now ? 3 : 2, { alpha: now ? 0.95 : 0.6 });
      dot(l, y, big ? 5.5 : 2.6, P.cyan, { glow: 8 }); dot(r, y, big ? 5.5 : 2.6, P.magenta, { glow: 8 });
      if (now) dot(I.freshRight ? r : l, y, 9.5, P.amber, { ring: true, width: 2.2, glow: 8 });
    }
    ctx.restore();
    if (bare) return;
    for (let j = k; j <= k + 2; j++) if (Y(j) > top + 4 || j === k) { const [, r] = ends(j), y = Y(j); if (y < bx.y + bx.h - 6 && y >= top - 2 && r + 150 < bx.x + bx.w && j > k) text(`k = ${j} · ${L('宽', 'width')} 1/${interval(j).den}`, r + 14, y, P.dim); }
    const [l, r] = ends(k), frac = ([p, q]) => `${p}/${q}`, sg = (v) => (norm(v) > 0n ? '+1' : '−1');
    const alpha = 1 - e, fs = bx.w < 460 && frac(m.left).length + frac(m.right).length > 26 ? 10 : 13;
    text(frac(m.left), Math.max(bx.x, l - 8), bx.y + 9, P.cyan, { size: fs, weight: 600, alpha }); text(`p² − 2q² = ${sg(m.left)}`, Math.max(bx.x, l - 8), bx.y + 26, P.cyan, { size: 11, alpha });
    text(frac(m.right), Math.min(bx.x + bx.w, r + 8), bx.y + 9, P.magenta, { align: 'right', size: fs, weight: 600, alpha }); text(`p² − 2q² = ${sg(m.right)}`, Math.min(bx.x + bx.w, r + 8), bx.y + 26, P.magenta, { align: 'right', size: 11, alpha });
    text('√2', rootX - 9, bx.y + bx.h - 9, P.ink, { align: 'right', size: 14, weight: 600, halo: true });
  }

  /* ---------- Chapter 23: twelve edges, eight faces, two holes ---------- */
  function drawHoles(bx, m, bare) {
    const R = (bx.h - (bare ? 60 : 46)) / 1.5, sx = Math.min(1.55, (bx.w - 70) / (Math.sqrt(3) * R)), ox = bx.x + bx.w / 2, oy = bx.y + (bare ? 30 : 28) + R / 2, IN = 0.23;
    const polar = (deg, r) => [ox + sx * r * Math.cos((deg * Math.PI) / 180), oy - r * Math.sin((deg * Math.PI) / 180)];
    const V = [polar(90, R * IN), polar(270, R), polar(210, R * IN), polar(30, R), polar(330, R * IN), polar(150, R)];
    const tight = bx.w < 460, badge = tight ? 7.5 : 9;
    const spotOn = (e) => { const [u, v] = EDGES[e], q = e === 6 || e === 2 || e === 10 ? 0.34 : 0.5; return [0, 1].map((i) => V[u][i] * q + V[v][i] * (1 - q)); };   // the outer edges carry their number off-centre, clear of the face values
    const mean = (vs) => [0, 1].map((i) => vs.reduce((s, v) => s + V[v][i], 0) / vs.length);
    const frame = rect(bx.x + 1, bx.y + 1, bx.w - 2, bx.h - 2), outer = [V[5], V[3], V[1]];
    const hatch = (clip) => {
      ctx.save(); ctx.beginPath(); clip(); ctx.clip('evenodd'); ctx.strokeStyle = P.dim; ctx.globalAlpha = 0.4; ctx.lineWidth = COVER;
      for (let x = bx.x - bx.h; x < bx.x + bx.w; x += 9 * COVER) { ctx.beginPath(); ctx.moveTo(x, bx.y + bx.h); ctx.lineTo(x + bx.h, bx.y); ctx.stroke(); }
      ctx.restore();
    };
    const poly = (pts) => { pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); };
    FACES.forEach((f, i) => {
      if (i === 7) return;
      const pts = f.v.map((v) => V[v]);
      if (m.holes && i === 0) hatch(() => poly(pts)); else fill(pts, m.curl[i] ? P.magenta : P.lineHot, m.curl[i] ? 0.42 : 0.1);
    });
    const ring = () => { poly(frame); poly(outer); };
    if (m.holes) hatch(ring); else { ctx.fillStyle = m.curl[7] ? P.magenta : P.lineHot; ctx.globalAlpha = m.curl[7] ? 0.42 : 0.06; ctx.beginPath(); ring(); ctx.fill('evenodd'); ctx.globalAlpha = 1; }
    line(frame, m.holes ? P.dim : P.lineHot, 1.2, { close: true, dash: m.holes ? [5, 4] : [] });
    EDGES.forEach(([u, v], e) => { const on = (m.c >> e) & 1; line([V[u], V[v]], on ? P.cyan : P.dim, on ? 5.5 : 1.5, { alpha: on ? 1 : 0.8, glow: on ? 9 : 0 }); });
    const current = S.free == null && m.k >= 1 && m.k <= 3 ? WALK[m.k - 1] : -1;
    EDGES.forEach(([u, v], e) => {
      const [x, y] = spotOn(e), on = (m.c >> e) & 1;
      if (!bare) { dot(x, y, badge, P.stage); dot(x, y, badge, e === current ? P.amber : on ? P.cyan : P.lineHot, { ring: true, width: e === current ? 2.4 : 1.2 }); text(String(e), x, y, on ? P.cyan : P.dim, { align: 'center', size: tight ? 9.5 : 10.5, weight: on ? 700 : 400 }); }
      hits.push({ seg: [V[u], V[v]], act: () => { S.free = m.c ^ (1 << e); S.holes = m.holes; } });
    });
    V.forEach((p, i) => { dot(...p, 4.5, P.ink); const inner = i % 2 === 0; if (bare || (tight && inner)) return; const d = [[13, -8, 'left'], [13, 4, 'left'], [-6, 14, 'right'], [0, -13, 'center'], [6, 14, 'left'], [0, -13, 'center']][i]; text(NAMES[i], p[0] + d[0], p[1] + d[1], P.ink, { align: d[2], size: 11.5, halo: inner }); });
    if (bare) return;
    const big = clamp(R * 0.1, 12, 22);
    FACES.forEach((f, i) => {
      let [x, y] = i === 7 ? [bx.x + bx.w - 34, bx.y + bx.h - 34] : mean(f.v);
      const one = m.curl[i], gone = m.holes && (i === 0 || i === 7), str = String(one);
      if (gone && (i || !tight)) fill(rect(x - big * 0.75, y - big * 0.65, big * 1.5, big * 1.3), P.stage, 0.92);
      text(str, x, y, one ? P.magenta : P.ink, { align: 'center', size: big, weight: 700, alpha: one ? 1 : 0.75 });
    });
  }

  /* ---------- Chapter 24: Horner's scheme for a jet ---------- */
  function drawJet(bx, m, t) {
    const { ring, c } = SERIES[S.ser], n = c.length, pick = 30, rowH = (bx.h - pick - 20) / n, y0 = bx.y + 20, k = Math.floor(t + 1e-9), f = clamp(t - k, 0, 1);
    const W = Math.min(bx.w, 620), x0 = bx.x + (bx.w - W) / 2, X = (j) => x0 + W * (0.27 + 0.22 * j), Y = (s) => y0 + (s + 0.5) * rowH, bw = Math.min(W * 0.15, 78), bh = Math.min(rowH * 0.56, 30), last = n - 1;
    const done = k >= last, sz = clamp(bh * 0.55, 11, 15);
    ['1', 'η', 'η²'].forEach((s, j) => text(s, X(j), bx.y + 8, j === 2 ? P.cyan : P.dim, { align: 'center', size: 13, weight: 600 }));
    for (let s = 0; s < last; s++) {
      const a = s < k ? 1 : s === k ? f : 0;
      for (let j = 0; j < 3; j++) {
        const A = [X(j), Y(s) + bh / 2], B = [X(j), Y(s + 1) - bh / 2], D = [X(j + 1) - bw * 0.42, Y(s + 1) - bh / 2];
        line([A, B], P.lineHot, 1, { alpha: 0.35 }); if (j < 2) line([[A[0] + bw * 0.42, A[1]], D], P.lineHot, 1, { alpha: 0.35 });
        if (a > 0) { arrow(A, [B[0], A[1] + (B[1] - A[1]) * a], P.ink, 1.3, { alpha: 0.6, gap: 2 }); if (j < 2) { const G = [A[0] + bw * 0.42, A[1]]; arrow(G, [G[0] + (D[0] - G[0]) * a, G[1] + (D[1] - G[1]) * a], P.cyan, 2.2, { gap: 2 }); } }
      }
    }
    for (let s = 0; s < n; s++) {
      const show = s <= k, now = s === k;
      text(`${s ? '+ ' : ''}${s && ring === Zring && c[s] < 0 ? `(${ring.show(c[s])})` : ring.show(c[s])}`, X(0) - bw / 2 - 12, Y(s), show ? P.ink : P.dim, { align: 'right', size: 12, alpha: show ? 0.9 : 0.5 });
      for (let j = 0; j < 3; j++) {
        const box = rect(X(j) - bw / 2, Y(s) - bh / 2, bw, bh), hot = s === last && show;
        fill(box, P.stage, 1); if (show) fill(box, hot && j === 2 ? P.cyan : P.lineHot, hot ? (j === 2 ? 0.9 : 0.45) : 0.18);
        line(box, now ? P.amber : show ? P.ink : P.lineHot, now ? 2 : 1, { close: true, alpha: show ? 0.8 : 0.4, glow: now ? 7 : 0 });
        if (show) text(ring.show(m.rows[s][j]), X(j), Y(s), hot && j === 2 ? P.stage : P.ink, { align: 'center', size: hot ? sz + 1 : sz, weight: hot ? 700 : 400 });
      }
    }
    if (done) {
      const xx = x0 + W * 0.93, y = Y(last), w = Math.min(bw, W * 0.13);
      arrow([X(2) + bw / 2, y], [xx - w / 2, y], P.magenta, 1.8, { from: 3, gap: 2 }); text('×2', (X(2) + bw / 2 + xx - w / 2) / 2, y - 10, P.magenta, { align: 'center', size: 11 });
      line(rect(xx - w / 2, y - bh / 2, w, bh), P.magenta, 2, { close: true }); text(ring.show(m.second), xx, y, P.magenta, { align: 'center', size: sz + 1, weight: 700 }); text('P″', xx, y - bh / 2 - 11, P.magenta, { align: 'center', size: 12 });
    }
    const xs = ring.xs, step = Math.min(44, (W - 40) / xs.length), px = x0 + W / 2 - (step * (xs.length - 1)) / 2 + 12, y = bx.y + bx.h - 11;
    text('x', px - step * 0.8 - 6, y, P.dim, { align: 'center', size: 12.5 });
    xs.forEach((v, i) => { const on = v === S.jx, X1 = px + i * step; if (on) line(rect(X1 - step * 0.46, y - 11, step * 0.92, 22), P.amber, 2, { close: true, glow: 8 }); text(ring.show(v), X1, y, on ? P.amber : P.ink, { align: 'center', size: 12.5, weight: on ? 700 : 400 }); hit(X1 - step / 2, y - 14, step, 28, () => { S.jx = v; }); });
  }

  /* ---------- the stage: title, legend, buttons, drawing ---------- */
  const sw = (cls, zh, en) => `<span><i class="sw ${cls}"></i><span class="zh">${zh}</span><span class="en">${en}</span></span>`;
  const LEGEND = {
    horizon: sw('cy', '高度 ≤ M 的点', 'points of height ≤ M') + sw('mg', '超出当前视界的积', 'a product beyond the horizon') + sw('am', '视界 M，可拖动', 'the horizon M, drag it'),
    swap: sw('cy box', '两种次序落点相同', 'same landing in both orders') + sw('mg box', '落点不同', 'different landings') + sw('ik box', '点方格改起点，点数字改 H、K', 'click a square to move x, a digit to change H or K'),
    second: sw('cy box', '第二遍不再动', 'the second pass moves nothing') + sw('mg box', '还在动，数字是几个点', 'still moving, with the number of points') + sw('am box', '当前这一格', 'the current map'),
    rings: sw('ik', 'A', 'A') + sw('cy box', '加上 B', 'B added') + sw('mg box', '越过一节的部分', 'past the end of a limb') + sw('am', '和，可拖动', 'the sum, drag it'),
    pell: sw('cy', '平方小于 2', 'square below 2') + sw('mg', '平方大于 2', 'square above 2') + sw('am', '这一步换上的端点', 'the endpoint just replaced'),
    holes: sw('cy box', '取 1 的棱，点击可改', 'edges with value 1, click to change') + sw('mg box', '旋度为 1 的面', 'faces with curl 1') + sw('dm', '斜线：删去的面', 'hatched: removed faces'),
    jet: sw('ik', '乘以 x', 'times x') + sw('cy', '乘以 η，右移一格', 'times η, one slot right') + sw('mg box', '二阶导数 P″', 'second derivative P″') + sw('am box', '当前', 'current')
  };
  const chip = (act, zh, en) => `<button type="button" class="chip" data-act="${act}" aria-pressed="false"><span class="zh">${zh}</span><span class="en">${en || zh}</span></button>`;
  const ACTIONS = {
    horizon: PAIRS.map(([a, b], i) => chip(`pair:${i}`, `[${a.join(':')}] ⊙ [${b.join(':')}]`)).join(''),
    swap: chip('words:2730,1282', 'H 2730 · K 1282') + chip('words:104,1282', 'H 104 · K 1282'),
    second: '',
    rings: [[1365, 1999], [777, 2026], [42, 65]].map(([a, b]) => chip(`sum:${a},${b}`, `${a} + ${b}`)).join(''),
    pell: '',
    holes: chip('field:2113', '2113') + chip('field:2313', '2313') + chip('holes', '两个洞', 'two holes'),
    jet: chip('ser:w', '𝔽₄ · X³ + ωX² + 1') + chip('ser:f', '𝔽₄ · X⁴ − 3X² + 5X + 7') + chip('ser:z', 'ℤ · X⁴ − 3X² + 5X + 7')
  };
  const pressed = (act, m) => {
    const [k, v] = act.split(':');
    switch (k) {
      case 'pair': return +v === S.pair;
      case 'words': return v === `${S.H},${S.K}`;
      case 'sum': return v === `${S.A},${m.B}`;
      case 'field': return +v === m.c;
      case 'holes': return m.holes;
      default: return v === S.ser;
    }
  };
  function headline(m) {
    const show = SERIES[S.ser].ring.show;
    switch (S.scene) {
      case 'horizon': return [L(`M = ${m.M} · 一共 ${m.count} 个点`, `M = ${m.M} · ${m.count} points in all`), m.inside ? L(`积 [${m.prod.join(':')}] 的高度是 ${m.need}，已在视界之内`, `the product [${m.prod.join(':')}] has height ${m.need} and is inside`) : L(`积 [${m.prod.join(':')}] 的高度是 ${m.need}，M 要抬到 ${m.need}`, `the product [${m.prod.join(':')}] has height ${m.need}, so M must rise to ${m.need}`)];
      case 'swap': return [L(`从 ${S.x} 出发，两种次序`, `From ${S.x}, in two orders`), m.k < 2 ? L('每个字逐轴做一次：先乘 a，再异或 b', 'each word acts axis by axis: multiply by a, then XOR b') : m.top[2] === m.low[2] ? L(`都落在 ${m.top[2]}`, `both land on ${m.top[2]}`) : L(`落在 ${m.top[2]} 与 ${m.low[2]}：次序不能换`, `they land on ${m.top[2]} and ${m.low[2]}: the order matters`)];
      case 'second': return [`x → (${S.a} ⊙ x) ⊕ ${S.b}`, m.k < 2 ? L('先做一遍，再做一遍', 'apply it once, then once more') : m.moving ? L(`第二遍还有 ${m.moving} 个点在动`, `the second pass still moves ${m.moving} points`) : L('第二遍什么也没动：做两遍等于做一遍', 'the second pass moves nothing: twice is the same as once')];
      case 'rings': return [L(`五环各走各的 · 拼回 ${m.low}`, `Five rings, each on its own · back to ${m.low}`), m.high ? L(`与直接写 ${m.low} 的五个余数一样；越过 2730 的那一圈记在下一节`, `the same five residues as ${m.low}; the lap past 2730 is kept in the next limb`) : L('还没有越过 2730，没有进位', 'still below 2730, nothing to carry')];
      case 'pell': return [L(`k = ${m.k} · 区间宽 1/${m.den}`, `k = ${m.k} · the interval is 1/${m.den} wide`), L(`这一步换掉${m.freshRight ? '右' : '左'}端；画面每步放大，漏斗看上去始终一样`, `this step replaced the ${m.freshRight ? 'right' : 'left'} end; the view is rescaled at each step`)];
      case 'holes': return [L(`棱上的数 ${m.c} · ${m.holes ? '开着两个洞' : '闭合的球面'}`, `Edge word ${m.c} · ${m.holes ? 'two holes' : 'closed sphere'}`), !m.closed ? L(`有 ${m.curl.filter((v, i) => v && (!m.holes || (i !== 0 && i !== 7))).length} 个面的旋度是 1`, `${m.curl.filter((v, i) => v && (!m.holes || (i !== 0 && i !== 7))).length} faces have curl 1`) : m.gradient ? L('处处无旋，它是某组顶点数的差', 'curl zero everywhere, and it is a difference of vertex values') : L('留下的六个面都无旋，它却不是任何一组顶点数的差', 'curl zero on the six faces left, yet it is no difference of vertex values')];
      default: return [`P(x + η) · x = ${show(S.jx)} · ${SERIES[S.ser].ring.name}`, m.k < m.rows.length - 1 ? L('每一行乘以 x + η，再加下一个系数', 'each row is multiplied by x + η, then the next coefficient is added') : L(`第三格读出 ${show(m.end[2])}，二阶导数是 ${show(m.second)}`, `the third slot reads ${show(m.end[2])}, the second derivative is ${show(m.second)}`)];
    }
  }
  function drawStage(m) {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] });
    ctx = g.ctx; drawn = []; hits = [];
    if (TRV.thumbMode) {
      drawHoles({ x: g.W * 0.05, y: g.H * 0.11, w: g.W * 0.5, h: g.H * 0.78 }, { c: 2113, curl: curl(2113), holes: true, k: 4 }, true);
      drawPell({ x: g.W * 0.61, y: g.H * 0.11, w: g.W * 0.34, h: g.H * 0.78 }, null, 0, true);
      return;
    }
    const st = $('stage').getBoundingClientRect(), under = (el) => (el.getClientRects().length ? el.getBoundingClientRect().bottom - st.top : 0);
    const top = Math.max(under($('hudTl')), TRV.still ? 0 : under($('hudTr'))) + 12, bottom = g.H - ($('legend').getBoundingClientRect().top - st.top) + 10;
    const bx = { x: 20, y: top, w: g.W - 40, h: Math.max(90, g.H - top - bottom) };
    ({ horizon: drawHorizon, swap: drawSwap, second: drawSecond, rings: drawRings, pell: drawPell, holes: (b, v) => drawHoles(b, v, false), jet: drawJet })[S.scene](bx, m, clock.t);
  }

  /* ---------- the strip: one question per scene ---------- */
  function drawStrip(m) {
    const cv = $('plot'), Q = {
      horizon: ['M 每抬一格，多出几个点？', 'How many points does each step of M add?'], swap: ['64 个起点，两种次序各落在哪里？', 'Where do the 64 starting points land?'], second: ['十六个映射，第二遍各动几个点？', 'How many points does the second pass move?'],
      rings: ['B 增大时，低节怎样回绕？', 'How does the low limb wrap as B grows?'], pell: ['每一步窄多少？', 'How much narrower is each step?'], holes: ['八个面上的旋度', 'The curl on the eight faces'], jet: ['换 x 时，第三格与 P″ 怎样变？', 'How do the third slot and P″ vary with x?']
    }[S.scene];
    $('plotTitle').textContent = L(...Q);
    let meta = '';
    const bars = (values, labels, color, hi) => {
      const top = Math.max(1, ...values), g = kit.plot(cv, { x: [0, values.length], y: [0, top * 1.12], pad: [34, 10, 10, 20] });
      g.axes({ yTicks: [0, top], xTicks: labels.map((s, i) => [i + 0.5, s]) }); values.forEach((v, i) => g.rect(i + 0.14, 0, i + 0.86, v, color(i, v), { alpha: hi == null || i === hi ? 0.9 : 0.5 }));
    };
    switch (S.scene) {
      case 'horizon': { const n = range(REACH).map((i) => POINTS.filter((p) => height(p) === i + 1).length); bars(n, n.map((_, i) => String(i + 1)), (i) => (i + 1 <= m.M ? P.cyan : P.dim), m.M - 1); meta = `+${n[m.M - 1]}`; break; }
      case 'swap': {
        const g = kit.plot(cv, { x: [0, 63], y: [0, 63], pad: [30, 10, 10, 20] }); g.axes({ yTicks: [0, 63], xTicks: [0, 21, 42, 63] });
        range(64).forEach((x) => { const a = act(m.KH, x), b = act(m.HK, x); if (a === b) g.dot(x, a, P.cyan, 2.4); else { g.dot(x, a, P.magenta, 2.4); g.dot(x, b, P.magenta, 2.4, { ring: true, width: 1 }); } });
        g.vline(S.x, P.amber, { alpha: 0.8 }); meta = L(`${m.apart} / 64 个不同`, `${m.apart} / 64 differ`); break;
      }
      case 'second': bars(m.table.flat(), m.table.flat().map((_, i) => `${i >> 2}${i & 3}`), (i, v) => (v ? P.magenta : P.cyan), 4 * S.a + S.b); meta = L(`${m.quiet} 个为零`, `${m.quiet} are zero`); break;
      case 'rings': {
        const g = kit.plot(cv, { x: [0, MOD], y: [0, MOD], pad: [38, 10, 10, 20] }), turn = MOD - m.A; g.axes({ yTicks: [0, MOD], xTicks: [0, 1000, 2000, MOD] });
        g.line([[0, m.A], [Math.min(turn, MOD), Math.min(MOD, m.A + MOD)]], P.cyan, { width: 2 }); if (m.A) g.line([[turn, 0], [MOD, m.A]], P.magenta, { width: 2 });
        g.vline(m.B, P.amber, { alpha: 0.8 }); g.dot(m.B, m.low, P.amber, 4); meta = `${m.low}`; break;
      }
      case 'pell': {
        const g = kit.plot(cv, { x: [0, KMAX], y: [-16, 0], pad: [40, 10, 10, 20] }); g.axes({ yTicks: [[0, '1'], [-5, '10⁻⁵'], [-10, '10⁻¹⁰'], [-15, '10⁻¹⁵']], xTicks: [0, 5, 10, 15, 20] });
        const w = range(KMAX + 1).map((k) => [k, -Math.log10(Number(interval(k).den))]); g.line(w, P.violet, { width: 1.6 }); w.forEach(([k, v]) => g.dot(k, v, k === m.k ? P.amber : P.violet, k === m.k ? 4.5 : 2.2)); meta = `÷ ${(Number(PELL[m.k + 2][1]) / Number(PELL[m.k][1])).toFixed(3)}`; break;
      }
      case 'holes': bars(m.curl.map((v) => v || 0.03), range(8).map((i) => (m.holes && (i === 0 || i === 7) ? `(${i})` : String(i))), (i) => (m.curl[i] ? P.magenta : P.dim), null); meta = m.curl.join(' '); break;
      default: {
        const { ring } = SERIES[S.ser], rows = ring.xs.map((x) => { const h = horner(S.ser, x); return [h.rows[h.rows.length - 1][2], h.second]; }), all = rows.flat(), lo = Math.min(0, ...all), hi = Math.max(3, ...all);
        const g = kit.plot(cv, { x: [-0.5, ring.xs.length - 0.5], y: [lo - 0.08 * (hi - lo), hi * 1.1], pad: [38, 10, 10, 20] });
        g.axes({ yTicks: ring === Zring ? [0, hi] : range(4).map((v) => [v, ring.show(v)]), xTicks: ring.xs.map((x, i) => [i, ring.show(x)]) });
        rows.forEach(([a, b], i) => { g.dot(i, b, P.magenta, 4.6, { ring: true }); g.dot(i, a, P.cyan, 3); }); g.vline(ring.xs.indexOf(S.jx), P.amber, { alpha: 0.7 });
        meta = `${ring.show(m.end[2])} · ${ring.show(m.second)}`;
      }
    }
    $('plotMeta').textContent = meta;
  }

  /* ---------- readouts: a key line and at most five rows [class, label, value] ---------- */
  const tuple = (d) => `(${d.join(', ')})`;
  function readout(m) {
    const show = SERIES[S.ser].ring.show;
    switch (S.scene) {
      case 'horizon': return [[L('视界里的点', 'points inside'), m.count, L(`精度 1/M = 1/${m.M}`, `precision 1/M = 1/${m.M}`)],
        ['', L('两个因子', 'the factors'), `[${m.A.join(':')}] · [${m.B.join(':')}]`], ['', L('相乘，未约分', 'product, unreduced'), tuple(m.raw)], [m.inside ? 'c' : 'm', L('约分以后', 'reduced'), `[${m.prod.join(':')}]`],
        [m.inside ? 'c' : 'm', L('需要的 M', 'M it needs'), m.need], ['', L('平方范数相乘', 'squared norms'), `${m.A[0] ** 2 + m.A[1] ** 2} · ${m.B[0] ** 2 + m.B[1] ** 2} = ${m.raw[0] ** 2 + m.raw[1] ** 2}`]];
      case 'swap': return [[L('两个落点', 'the two landings'), `${m.top[2]} · ${m.low[2]}`, L(`起点 x = ${S.x} = ${tuple(digits(S.x))}`, `from x = ${S.x} = ${tuple(digits(S.x))}`)],
        ['', 'H', `${S.H} = (${S.H >> 6}, ${S.H & 63})`], ['', 'K', `${S.K} = (${S.K >> 6}, ${S.K & 63})`], ['v', 'K ⋆ H', `${m.KH} = (${m.KH >> 6}, ${m.KH & 63})`], ['v', 'H ⋆ K', `${m.HK} = (${m.HK >> 6}, ${m.HK & 63})`],
        [m.apart ? 'm' : 'c', L('落点不同的起点', 'starts that differ'), `${m.apart} / 64`]];
      case 'second': return [[L('第二遍还在动', 'still moving'), m.moving, L('四个点里', 'of the four points')], ['', L('第一遍之后', 'after one pass'), tuple(m.first)], [m.moving ? 'm' : 'c', L('第二遍之后', 'after two passes'), tuple(m.again)],
        ['c', L('十六格里不再动的', 'quiet maps of sixteen'), m.quiet], ['c', L('三根轴一起', 'on three axes'), `${m.quiet}³ = ${m.quiet ** 3}`]];
      case 'rings': return [[L('低节 · 进位', 'low limb · carry'), `${m.low} · ${m.high}`, `${m.A} + ${m.B} = ${m.sum}`], ['', L('A 的五个余数', 'residues of A'), tuple(m.start)], ['', L('B 的五个余数', 'residues of B'), tuple(m.steps)], ['c', L('和的五个余数', 'residues of the sum'), tuple(m.r)],
        ['c', L(`${m.low} 的五个余数`, `residues of ${m.low}`), tuple(residues(m.low))], ['m', L('越过 2730 几次', 'laps past 2730'), m.high]];
      case 'pell': return [[L('区间宽度', 'width'), `1/${m.den}`, `q · q′ = ${m.left[1] < m.right[1] ? `${m.left[1]} · ${m.right[1]}` : `${m.right[1]} · ${m.left[1]}`}`], ['c', L('左端', 'left end'), m.left.join('/')], ['m', L('右端', 'right end'), m.right.join('/')],
        ['c', L('左端 p² − 2q²', 'left p² − 2q²'), minus(norm(m.left))], ['m', L('右端 p² − 2q²', 'right p² − 2q²'), `+${norm(m.right)}`], ['', L('再走一步，窄到', 'one more step'), `1/${interval(m.k + 1).den}`]];
      case 'holes': return [[L('八个面的旋度', 'curl on faces 0–7'), m.curl.join(' '), L(m.holes ? '面 0 与面 7 已删去' : '球面闭合', m.holes ? 'faces 0 and 7 removed' : 'closed sphere')], ['c', L('取 1 的棱', 'edges with 1'), range(12).filter((e) => (m.c >> e) & 1).join(', ') || '—'],
        [m.closed ? 'c' : 'm', L('留下的面都无旋？', 'curl zero on the faces left?'), m.closed ? L('是', 'yes') : L('否', 'no')], [m.gradient ? 'c' : 'm', L('是顶点数的差？', 'a difference of vertex values?'), m.gradient ? L('是', 'yes') : L('否', 'no')], [m.loop ? 'm' : '', L('沿 XY 圈相加', 'sum round the XY circle'), m.loop]];
      default: return [[L('第三格', 'third slot'), show(m.end[2]), L('二阶除幂导数', 'second divided derivative')], ['', 'P', SERIES[S.ser].text], ['', `P(${show(S.jx)})`, show(m.end[0])], ['', `P′(${show(S.jx)})`, show(m.end[1])], ['m', `P″(${show(S.jx)})`, show(m.second)]];
    }
  }
  const CLS = ['c', 'm', 'v'];
  function drawText(m) {
    const [big, sub] = headline(m); $('hudBig').textContent = big; $('hudSub').textContent = sub;
    const [key, ...rows] = readout(m); $('roKeyL').textContent = key[0]; $('roKey').textContent = key[1]; $('roKeySub').textContent = key[2];
    range(5).forEach((i) => {
      const r = rows[i], el = $(`roRow${i + 1}`); el.hidden = !r; if (!r) return;
      CLS.forEach((c) => el.classList.toggle(c, r[0] === c)); $(`roL${i + 1}`).textContent = r[1]; $(`roV${i + 1}`).textContent = r[2];
    });
    for (const b of document.querySelectorAll('[data-act]')) b.setAttribute('aria-pressed', String(pressed(b.dataset.act, m)));
    $('keyPill').querySelector('strong').textContent = key[1];
  }
  let shownScene = '';
  function layout() {
    if (shownScene === S.scene) return;
    shownScene = S.scene;
    $('legend').innerHTML = LEGEND[S.scene]; $('hudTr').innerHTML = ACTIONS[S.scene];
    document.querySelectorAll('#ctlPanel .grp').forEach((g) => { g.hidden = g.dataset.scene !== S.scene; });
  }
  const paint = kit.painter(() => {
    layout(); const m = model();
    drawText(m); if (TRV.hudFit) TRV.hudFit();
    drawStage(m); drawStrip(m); syncDials(m);
  }, [$('stage'), $('plot')]);

  /* ---------- controls ---------- */
  let stopAt = null, story = 0;
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: REACH - 1, rate: 1, step: 1,
    format: (t) => SCENES[S.scene].tau(Math.floor(t + 1e-9)),
    onChange: (t, C) => {
      if (stopAt != null && C.playing && t >= stopAt) { const s = stopAt; stopAt = null; clock.pause(); clock.set(s); return; }
      paint();
    }
  });
  /** The reader took over: no card is current any more and nothing plays by itself. */
  function leave(keepRunning) { story++; stopAt = null; cards.mark(null); if (!keepRunning) clock.pause(); }
  const replay = () => { if (TRV.still) return; clock.set(0); if (TRV.reduceMotion) clock.set(clock.max); else clock.play(); };
  $('now').addEventListener('input', () => { stopAt = null; story++; if (S.scene === 'holes') { S.free = null; S.holes = null; } cards.mark(null); paint(); });
  $('rew').addEventListener('click', () => { stopAt = null; clock.pause(); clock.set(0); });

  const DIALS = {};
  function dial(id, get, set, fmt) {
    DIALS[id] = { f: kit.field($(id), { out: $(`${id}Out`), fmt, onInput: (v) => { leave(); set(v); paint(); } }), get };
  }
  const elt = (v) => ['0', '1', 'ω', 'ω+1'][v];
  dial('dH', () => S.H, (v) => { S.H = v; }, (v) => `${v} = (${v >> 6}, ${v & 63})`);
  dial('dK', () => S.K, (v) => { S.K = v; }, (v) => `${v} = (${v >> 6}, ${v & 63})`);
  dial('dx', () => S.x, (v) => { S.x = v; }, (v) => `${v} = ${tuple(digits(v))}`);
  dial('da', () => S.a, (v) => { S.a = v; clock.set(2); }, (v) => `${v} = ${elt(v)}`);
  dial('db', () => S.b, (v) => { S.b = v; clock.set(2); }, (v) => `${v} = ${elt(v)}`);
  dial('dA', () => S.A, (v) => { S.A = v; });
  dial('dB', (m) => m.B, (v) => { clock.set(v); });
  dial('dj', () => SERIES[S.ser].ring.xs.indexOf(S.jx), (v) => { S.jx = SERIES[S.ser].ring.xs[v]; clock.set(clock.max); }, (v) => SERIES[S.ser].ring.show(SERIES[S.ser].ring.xs[v]));
  function syncDials(m) {
    $('dj').max = String(SERIES[S.ser].ring.xs.length - 1);
    for (const id of Object.keys(DIALS)) { const v = DIALS[id].get(m); if (v != null) DIALS[id].f.set(v); }
  }
  function doAct(act) {
    const [k, v] = act.split(':'), n = (v || '').split(',').map(Number);
    leave();
    if (k === 'pair') S.pair = n[0];
    else if (k === 'words') { [S.H, S.K] = n; replay(); }
    else if (k === 'sum') { S.A = n[0]; clock.set(n[1]); }
    else if (k === 'field') { S.holes = open(); S.free = n[0]; }
    else if (k === 'holes') { S.free = cochain(); S.holes = !open(); }
    else { S.ser = v; S.jx = SERIES[v].x; clock.setMax(SCENES.jet.max()); clock.set(clock.max); }
    paint();
  }
  document.addEventListener('click', (ev) => { const b = ev.target.closest('[data-act]'); if (!b) return; doAct(b.dataset.act); if (ev.detail > 0) { b.blur(); $('stage').focus({ preventScroll: true }); } });

  // the stage itself: drag the horizon, the sum or the depth; click a digit, a cell, an edge, a value of x
  const cv = $('cv'); let drag = null;
  const spot = (ev) => { const b = cv.getBoundingClientRect(); return [ev.clientX - b.left, ev.clientY - b.top]; };
  const segDist = ([x, y], [[ax, ay], [bx, by]]) => { const dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(x - ax - t * dx, y - ay - t * dy); };
  const target = (p) => {
    let best = null, gap = 14;
    for (const h of hits) { if (h.seg) { const d = segDist(p, h.seg); if (d < gap) { gap = d; best = h; } } else if (p[0] >= h.x && p[0] < h.x + h.w && p[1] >= h.y && p[1] < h.y + h.h) return h; }
    return best;
  };
  const slide = (p) => {
    if (S.scene === 'horizon') clock.set(clamp(Math.round(Math.max(Math.abs(p[0] - grid.ox) / grid.sx, (grid.oy - p[1]) / grid.sy)), 1, REACH) - 1);
    else if (S.scene === 'rings') clock.set(clamp(Math.round(limb.inv(p[0])) - S.A, 0, MOD - 1));
    else if (S.scene === 'pell') clock.set(clamp(drag.t + (drag.p[1] - p[1]) / 60, 0, KMAX));
  };
  cv.addEventListener('pointerdown', (ev) => {
    if (TRV.still || ev.button) return;
    const p = spot(ev), h = target(p);
    if (h) { leave(); h.act(); if (S.scene === 'swap') clock.set(2); if (S.scene === 'jet') clock.set(clock.max); paint(); return; }
    if (S.scene === 'horizon' || S.scene === 'pell' || (S.scene === 'rings' && p[1] >= limb.y0 && p[1] <= limb.y1)) {
      leave(); drag = { p, t: clock.t }; try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* synthetic events */ }
      if (S.scene !== 'pell') slide(p);
    }
  });
  cv.addEventListener('pointermove', (ev) => { const p = spot(ev); if (drag) slide(p); else cv.style.cursor = target(p) ? 'pointer' : ['horizon', 'pell', 'rings'].includes(S.scene) ? 'grab' : 'default'; });
  for (const type of ['pointerup', 'pointercancel']) cv.addEventListener(type, () => { if (drag && S.scene === 'pell') clock.set(Math.round(clock.t)); drag = null; });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'finite-horizon': { scene: 'horizon', from: 2, still: 8, set: { pair: 0 } },
    'swap-two-words': { scene: 'swap', from: 0, still: 2, set: { H: 2730, K: 1282, x: 39 } },
    'second-pass': { scene: 'second', from: 0, still: 2, set: { a: 0, b: 2 } },
    'five-rings-one-carry': { scene: 'rings', from: 0, still: 1999, set: { A: 1365 } },
    'pell-squeeze': { scene: 'pell', from: 0, still: 5, set: {} },
    'two-holes': { scene: 'holes', from: 0, still: 4, set: { free: null, holes: null } },
    'third-slot': { scene: 'jet', from: 0, still: 3, set: { ser: 'w', jx: 1 } }
  };
  const NOTES = {
    'finite-horizon': ['琥珀框是高度不超过 M 的视界，里面的青色点总数得清。积 [9:8] 在 M = 9 时才进来。拖动框，或换一对因子。', 'The amber frame is the horizon of height M, and the cyan points inside can be counted. The product [9:8] enters at M = 9. Drag the frame or pick other factors.'],
    'swap-two-words': ['从 39 出发，先 H 后 K 落在 18，先 K 后 H 落在 17；品红标出不同的那根轴。点数字改字，点方格改起点。', 'From 39, H then K lands on 18 and K then H on 17; magenta marks the axis that differs. Click a digit or a square to change it.'],
    'second-pass': ['左边十六格是十六个映射，点一格看它做两遍。只有五格是青色：第二遍一个点也不动。', 'The sixteen cells are sixteen maps; click one and watch two passes. Only five are cyan: their second pass moves no point.'],
    'five-rings-one-carry': ['B 每加 1，五个环各走一步。和是 3364，五环拼回 634；越过 2730 的那一圈只在下面的尺上看得见。', 'Each unit of B moves every ring by one step. The sum is 3364 and the rings give 634; the lap past 2730 shows only on the ruler below.'],
    'pell-squeeze': ['青色端点的平方小于 2，品红端点的平方大于 2，√2 总在中间。每一步只换一端，左右轮流。', 'The square of the cyan end is below 2, that of the magenta end above 2, with √2 between. Each step replaces one end, left and right in turn.'],
    'two-holes': ['依次点亮棱 0、11、6，旋度 1 从正中的面走到最外面的面。删去这两个面，剩下的六面都无旋。点棱可改。', 'Light edges 0, 11, 6 in turn: a curl of 1 travels from the middle face to the outer one. Remove both and the six left have none. Click edges to change them.'],
    'third-slot': ['系数在 𝔽₄ 里，1 + 1 = 0：二阶导数是 0，第三格仍读出 ω+1。换 x，或换成整数系数再看。', 'With coefficients in 𝔽₄, where 1 + 1 = 0, the second derivative is 0 and the third slot still reads ω+1. Change x, or switch to integers.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id], mine = ++story;
    stopAt = null; clock.pause(); Object.assign(S, p.set, { scene: p.scene });
    clock.rate = SCENES[p.scene].rate; clock.setMax(SCENES[p.scene].max(), true);
    const run = () => { clock.set(p.from); stopAt = p.still; clock.play(); };
    if (TRV.still || TRV.reduceMotion || booting) clock.set(p.still); else run();
    // inside a chapter the card waits on its telling frame and plays once the reader has scrolled it into view
    if (booting && TRV.embed && !TRV.still && !TRV.reduceMotion) kit.autoplay({ play: () => { if (story === mine) run(); }, pause: () => clock.pause(), get playing() { return clock.playing; } }, $('stage'));
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：直接拖动或点击舞台上的对象，也可以用右栏的旋钮。再选一张卡就回到它的起点。', 'Free play: drag or click the objects on the stage, or use the dials on the right. Pick a card to start it again.']
  });

  /* ---------- evidence, drawer ---------- */
  const COUNT = { idempotents: range(4096).filter((H) => compose(H, H) === H).length, gradients: GRADIENTS.size, closed: 0, belt: 0 };
  for (let c = 0; c < 4096; c++) { const f = curl(c); if (f.every((v) => !v)) COUNT.closed++; if (f.every((v, i) => !v || i === 0 || i === 7)) COUNT.belt++; }
  for (const el of document.querySelectorAll('[data-count]')) el.textContent = String(COUNT[el.dataset.count]);
  $('drawerEvidence').append(...[...document.querySelectorAll('#basis .lean')].map((el) => el.cloneNode(true)));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  new MutationObserver(() => { const on = !$('drawer').hidden; $('app').inert = on; $('app').toggleAttribute('aria-hidden', false); if (on) $('app').setAttribute('aria-hidden', 'true'); else $('infoBtn').focus({ preventScroll: true }); }).observe($('drawer'), { attributes: true, attributeFilter: ['hidden'] });
  $('drawer').addEventListener('keydown', (ev) => {
    if (ev.key !== 'Tab') return;
    const f = [...$('drawer').querySelectorAll('a[href], button')].filter((e) => e.getClientRects().length), i = f.indexOf(document.activeElement), j = ev.shiftKey ? i - 1 : i + 1;
    if (j < 0 || j >= f.length) { ev.preventDefault(); f[(j + f.length) % f.length].focus(); }
  });
  TRV.startGlitch(document.querySelector('.brand'));
  TRV.onLang(() => paint());
  if (document.fonts) document.fonts.ready.then(() => paint());

  /* ---------- probe, cover, start ---------- */
  const plain = (x) => JSON.parse(JSON.stringify(x, (_, v) => (typeof v === 'bigint' ? String(v) : v)));
  window.WORD_DEBUG = Object.freeze({
    get state() { return plain({ ...S, preset: cards.current, t: clock.t, max: clock.max, playing: clock.playing, m: model() }); },
    get counts() { return { ...COUNT }; },
    /** The texts on the stage canvas with their boxes, in canvas pixels. */
    get texts() { return plain(drawn); },
    presets: plain(PRESETS),
    /** Viewport coordinates: the middle of edge e, the cell (a, b), the limb line at n, the lattice point (p, q). */
    at: (kind, u, v) => {
      const b = cv.getBoundingClientRect(); let q;
      if (kind === 'edge') { const [s, e] = hits.filter((h) => h.seg)[u].seg; q = [(s[0] * 0.8 + e[0] * 0.2), (s[1] * 0.8 + e[1] * 0.2)]; }
      else if (kind === 'hit') { const h = hits.filter((k) => !k.seg)[u]; q = [h.x + h.w / 2, h.y + h.h / 2]; }
      else if (kind === 'limb') q = [limb.X(u), (limb.y0 + limb.y1) / 2];
      else q = [grid.X(u), grid.Y(v)];
      return [b.left + q[0], b.top + q[1]];
    }
  });
  window.TRV_THUMB = () => { clock.pause(); paint.now(); };
  cards.pick(cards.initial('finite-horizon'));
  booting = false;
  paint.now();
})();
