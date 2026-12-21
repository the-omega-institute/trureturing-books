/* Film · Across the Klein Seam · 穿过克莱因折缝 (book quantum-geometry, section 39.15).
   One question: cross the seam once, are you back where you started?
   Every number on screen comes from the inputs in KS below, in integer arithmetic. FILM.init compares them with the
   numbers the narration speaks and reports a disagreement as a page error, which stops the render.
     fold      Cayley map u -> ((1 - |u|^2) / (1 + |u|^2), 2u / (1 + |u|^2)) at radius 7 and 1/7 along (2, 3, 6);
               the quotient by w -> -w is a mirror fold, not a Klein bottle.
     shell     64 words of three bit pairs; diagonal = both bits agree on every axis.
     seam      the 4 x 4 grid with (u, 4) glued to (-u mod 4, 0): a Klein bottle.
     project   12 bits -> bits 3, 7, 11.
     count     4096 (output, input) pairs of shell words, sorted by whether each end is diagonal.
   The loop is a picture of four lanes; the gluing rule defines the points. Cyan = spine (columns 0 and 2),
   magenta = wall (columns 1 and 3), amber = the current focus. */
'use strict';

/* ---------- exact arithmetic ---------- */
const span = n => Array.from({ length: n }, (_, i) => i);
const KS = (() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const frac = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
  /* Cayley image (w, k * dir) of the point (a / b) * dir */
  const dir = [2, 3, 6], len2 = dir.reduce((s, x) => s + x * x, 0), len = Math.sqrt(len2);
  const cayley = (a, b) => {
    const r2 = len2 * a * a, den = b * b + r2;
    return { r: frac(len * a, b), w: frac(b * b - r2, den), k: frac(2 * a * b, den) };
  };
  const outer = cayley(1, 1), inner = cayley(1, len2);
  /* shell words: axis i holds bits 2i and 2i + 1 */
  const pairs = w => [0, 1, 2].map(i => (w >> (2 * i)) & 3);
  const diagonal = w => pairs(w).every(d => (d >> 1) === (d & 1));
  const words = span(64), core = words.filter(diagonal), rest = words.filter(w => !diagonal(w));
  const focus = 0b101010;
  /* the twisted 4 x 4 grid */
  const flip = u => (4 - u) % 4, turns = u => (flip(u) === u ? 1 : 2);
  const vertex = (u, v) => 4 * (v % 4) + (v === 4 ? flip(u % 4) : u % 4);
  const faces = span(16).map(i => [i % 4, i >> 2]).map(([u, v]) => [vertex(u, v), vertex(u + 1, v), vertex(u + 1, v + 1), vertex(u, v + 1)]);
  const edges = new Map();
  faces.forEach((f, i) => f.forEach((a, j) => {
    const b = f[(j + 1) % 4], key = Math.min(a, b) + '/' + Math.max(a, b);
    edges.set(key, (edges.get(key) || []).concat([[i, a < b ? 1 : -1]]));
  }));
  const closed = [...edges.values()].every(e => e.length === 2);
  const sign = faces.map(() => 0), todo = [0]; sign[0] = 1;
  let orientable = true;
  while (todo.length) {
    const f = todo.pop();
    for (const e of edges.values()) for (const [x, y] of [[e[0], e[1]], [e[1], e[0]]]) if (x[0] === f) {
      const want = -sign[f] * x[1] * y[1];
      if (!sign[y[0]]) { sign[y[0]] = want; todo.push(y[0]); } else if (sign[y[0]] !== want) orientable = false;
    }
  }
  const grid = { V: new Set(faces.flat()).size, E: edges.size, F: faces.length, closed, orientable };
  const once = span(16).filter(i => turns(i % 4) === 1).length;
  /* 12 -> 3 bits */
  const N = 4096, kept = [3, 7, 11], free = span(12).filter(b => !kept.includes(b));
  const out = h => kept.reduce((m, b, i) => m | ((h >> b) & 1) << i, 0);
  const slot = h => free.reduce((m, b, i) => m | ((h >> b) & 1) << i, 0);
  const fibre = span(1 << kept.length).map(() => 0);
  for (let h = 0; h < N; h++) fibre[out(h)]++;
  /* the same 4096 as (output, input) pairs; rank puts the diagonal words first */
  const rank = []; core.concat(rest).forEach((w, i) => { rank[w] = i; });
  const sector = h => 2 * !diagonal(h >> 6) + 1 * !diagonal(h & 63);  // 0 both diagonal, 1 input off, 2 output off, 3 both off
  const sums = [0, 0, 0, 0];
  for (let h = 0; h < N; h++) sums[sector(h)]++;
  const block = core.length * core.length;
  return { dir, outer, inner, pairs, diagonal, core, rest, focus, flip, turns, grid, once, N, kept, free, out, slot, fibre, rank, sector, block, blocks: sums.map(s => s / block) };
})();
const fq = ([n, d]) => (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d);
const bin = (n, k) => n.toString(2).padStart(k, '0');

/* the 4096 dots: column and row in the raw field, in the pile of their output, and in the sorted table */
const DOTS = span(KS.N).map(h => ({ h, lag: 0.45 * rnd(h, 5), pile: KS.out(h), slot: KS.slot(h), sec: KS.sector(h), r: KS.rank[h >> 6], c: KS.rank[h & 63] }));
FILM.init.push(() => {
  const spoken = [
    ['radius', fq(KS.outer.r) + ' ' + fq(KS.inner.r), '7 1/7'], ['w', fq(KS.outer.w) + ' ' + fq(KS.inner.w), '−24/25 24/25'],
    ['x', fq(KS.outer.k) + ' ' + fq(KS.inner.k), '1/25 1/25'], ['states', KS.core.length + ' ' + KS.rest.length, '8 56'],
    ['42', KS.focus + ' ' + KS.diagonal(KS.focus), '42 false'], ['glue', span(4).map(KS.flip).join(''), '0321'],
    ['turns', KS.once + ' ' + (16 - KS.once), '8 8'], ['grid', Object.values(KS.grid).join(' '), '16 32 16 true false'],
    ['fibre', KS.fibre.join(' '), Array(8).fill(512).join(' ')], ['free', KS.free.length, 9], ['blocks', KS.block + ' ' + KS.blocks.join(' '), '64 1 7 7 49']
  ];
  for (const [name, got, want] of spoken) if (String(got) !== String(want)) window.FILM_ERRORS.push(`${name}: computed ${got}, narrated ${want}`);
});
Object.assign(FILM.speed, { open: 0.02, fold: 0.012, shell: 0.012, seam: 0.012, project: 0.012, count: 0.01, close: 0.02 });

/* ---------- type ---------- */
const big = (s, x, y, size, c, a, o = {}) => txt(s, x, y, Object.assign({ size, fam: F.disp, w: 700, align: 'center', c, a, ab: size > 70 ? 3 : 2 }, o));
const mono = (s, x, y, size, c, a, o = {}) => txt(s, x, y, Object.assign({ size, fam: F.mono, w: 700, align: 'center', c, a }, o));
/* one bilingual label: Chinese over English */
function label(zh, en, x, y, c, a, o = {}) {
  const size = o.size || 38, align = o.align || 'center';
  txt(zh, x, y, { size, fam: F.zh, w: 900, align, c, a });
  txt(en, x, y + size * 0.86, { size: size * 0.62, fam: F.disp, w: 700, align, c, a: a * 0.85, ls: 1 });
}
/* a tag for what is a picture or a chosen name, not a computation */
function modelTag(zh, en, x, y, a) {
  if (a <= 0.003) return;
  const w = tw('MODEL', 20, F.mono, 700, 2) + 24;
  box(x, y - 24, w, 34, C.white, a * 0.8, 1.4); mono('MODEL', x + 12, y, 20, C.white, a, { align: 'left', ls: 2 });
  txt(zh, x + w + 14, y + 1, { size: 24, fam: F.zh, w: 700, c: C.white, a: a * 0.9 });
  txt(en, x + w + 14, y + 25, { size: 18, fam: F.disp, w: 700, c: C.white, a: a * 0.75 });
}
const hue = u => (KS.turns(u) === 1 ? C.cyan : C.mag);
const inOut = (S, from, to, d = 0.45) => clamp((S.u - from) / d) * clamp((to - S.u) / d);

/* ---------- the loop: four directed lanes, a half twist, a seam ---------- */
const LOOP = { a: 6.2, b: 2.75, g: 0.52, gate: -1.02, t0: 0.77, t1: 0.97, cross: 0.847, tilt: 0.87, far: 13, cx: W / 2, cy: 474, unit: 103 };
const TILT = [Math.sin(LOOP.tilt), Math.cos(LOOP.tilt)];
/* lane u after s of a lap (0 = just past the seam). Lanes 1, 2, 3 form a ribbon that makes a half turn about lane 2,
   so lane u reaches the seam at column -u mod 4. */
function lane(u, s, lift = 0) {
  const f = LOOP.gate + TAU * s, c = Math.cos(f), n = Math.sin(f);
  const nx = LOOP.b * c, ny = LOOP.a * n, m = Math.hypot(nx, ny);
  const q = clamp((s - LOOP.t0) / (LOOP.t1 - LOOP.t0)), th = Math.PI * q * q * (3 - 2 * q);
  const off = (2 - u) * LOOP.g, side = u === 0 ? off : off * Math.cos(th), z = (u === 0 ? 0 : off * Math.sin(th)) + lift;
  const x = LOOP.a * c + side * nx / m, y = LOOP.b * n + side * ny / m;
  const depth = y * TILT[1] - z * TILT[0], k = LOOP.far / (LOOP.far + depth) * LOOP.unit;
  return [LOOP.cx + x * k, LOOP.cy - (y * TILT[0] + z * TILT[1]) * k, depth, k / LOOP.unit];
}
/* where a runner that left column u0 is after `laps` laps */
function runnerAt(u0, laps) {
  const n = Math.max(0, Math.ceil(laps - 1e-9) - 1);
  return lane(n % 2 ? KS.flip(u0) : u0, laps - n);
}
function stroke(pts, col, a, lw, cap = 'butt') {
  if (a <= 0.003 || pts.length < 2) return;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = cap; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
  ctx.globalAlpha = 1; ctx.lineCap = 'butt';
}
const STEPS = 144, PART = 3;
/* o: draw (0-1, how much of the lap is drawn), rows (4 opacities), flow (seconds) */
function loop(a, o = {}) {
  if (a <= 0.003) return;
  const reach = (o.draw == null ? 1 : o.draw) * STEPS, items = [];
  const P = span(4).map(u => span(STEPS + 1).map(i => lane(u, i / STEPS)));
  for (let i = 0; i < reach; i += PART) {
    const j = Math.min(i + PART, STEPS);
    /* the ribbon between lanes 1 and 3; its far side shows while it turns over */
    const [p, q, r, s] = [P[1][i], P[1][j], P[3][j], P[3][i]];
    const back = (q[0] - p[0]) * (s[1] - p[1]) - (q[1] - p[1]) * (s[0] - p[0]) > 0;
    items.push([(p[2] + r[2]) / 2 + 0.3, () => {
      ctx.globalAlpha = a * (back ? 0.34 : 0.2); ctx.fillStyle = back ? C.mag : C.vio;
      ctx.beginPath(); [p, q, r, s].forEach((v, k) => (k ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]))); ctx.fill(); ctx.globalAlpha = 1;
    }]);
    for (let u = 0; u < 4; u++) items.push([P[u][(i + j) >> 1][2], () => {
      const w = 5 * P[u][i][3];
      const near = clamp(1.6 - Math.abs(i / STEPS - LOOP.cross) * 40);
      if (near > 0 && u) stroke(P[u].slice(i, j + 1), C.bg, a, w + 12 * near);
      stroke(P[u].slice(Math.max(0, i - 1), j + 2), hue(u), a * 0.92, w);
    }]);
  }
  items.sort((x, y) => y[0] - x[0]).forEach(([, f]) => f());
  /* direction: chevrons that drift with the lanes */
  for (let u = 0; u < 4; u++) for (let i = 0; i < 9; i++) {
    const s = ((i + 0.5) / 9 + (o.flow || 0) * 0.012) % 1; if (s * STEPS > reach || s > 0.985) continue;
    const p = lane(u, s), q = lane(u, s + 0.004), an = Math.atan2(q[1] - p[1], q[0] - p[0]), L = 13 * p[3];
    stroke([-2.5, 0, 2.5].map(d => [p[0] + L * (d ? Math.cos(an + d) : 0), p[1] + L * (d ? Math.sin(an + d) : 0)]), C.white, a * 0.8, 3, 'round');
  }
  (o.rows || []).forEach((r, v) => { for (let u = 0; u < 4; u++) { const p = lane(u, v / 4); bead(p, 10 * p[3], hue(u), a * r); } });
  /* the seam, an upright gate across the lanes */
  const g = clamp((o.draw == null ? 1 : o.draw) * 4) * a, e = [[0, -0.75], [3, 0.75]].map(([u, d]) => u + d);
  const foot = e.map(u => lane(u || 1e-9, 0)), top = e.map(u => lane(u || 1e-9, 0, 0.5));
  ctx.globalAlpha = 0.12 * g; ctx.fillStyle = C.white; ctx.beginPath();
  [foot[0], foot[1], top[1], top[0]].forEach((v, k) => (k ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]))); ctx.fill(); ctx.globalAlpha = 1;
  stroke([foot[0], top[0], top[1], foot[1]], C.white, 0.85 * g, 3, 'round'); stroke(foot, C.white, 0.6 * g, 2);
}
/* the column numbers just past the seam, over any runner's path */
function columns(a) {
  if (a > 0.003) for (let u = 0; u < 4; u++) {
    const p = lane(u, 0.052), r = 21 * p[3];
    ctx.globalAlpha = a; ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    ring(p[0], p[1], r, hue(u), a, 2.5); mono(String(u), p[0], p[1] + r * 0.5, r * 1.45, C.white, a);
  }
}
function bead(p, r, col, a) {
  if (a <= 0.003) return;
  ctx.globalAlpha = a; ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(p[0], p[1], r + 3, 0, TAU); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
}
/* a runner: the path it has covered since lap `from`, and its head */
function runner(u0, laps, col, a, o = {}) {
  if (a <= 0.003) return;
  const from = o.from || 0, n = Math.ceil((laps - from) * 110);
  if (n > 0) {
    const pts = span(n + 1).map(i => runnerAt(u0, from + (laps - from) * i / n));
    stroke(pts, col, a * (o.trail == null ? 0.85 : o.trail), o.lw || 11, 'round');
  }
  if (o.head === false) return;
  const p = runnerAt(u0, laps), r = (o.r || 18) * p[3];
  dot(p[0], p[1], r * 2.6, col === C.now ? 'g' : 'c', a * 0.8); bead(p, r, col, a); ring(p[0], p[1], r, C.white, a, 3);
}
/* the place a runner left from, and the pulse when it returns */
function home(u, a, p = 0) {
  const q = lane(u, 0), r = 27 * q[3];
  ring(q[0], q[1], r, u % 2 ? C.now : C.cyan, a, 4);
  if (p > 0 && p < 1) { ring(q[0], q[1], r + (u % 2 ? 100 : 40) * eo(p), u % 2 ? C.now : C.cyan, a * (1 - p), 6); if (u % 2) ring(q[0], q[1], r + 50 * eo(p), C.white, a * (1 - p), 3); }
}
/* lap progress: an even pace that slows into the twist, so the crossing can be followed */
const pace = p => { p = clamp(p); return p < 0.6 ? p * 1.25 : 0.75 + 0.25 * (1 - Math.pow(1 - (p - 0.6) / 0.4, 2)); };

/* film title inside the loop: opening, end card and poster */
function lockup(a, p = 1) {
  if (a <= 0.003) return;
  mono(`${DATA.book.code} · FILM`, W / 2 - 20, 366, 24, C.cyan, a, { ls: 8 });
  txt(DATA.film.title_zh, W / 2 - 20, 484, { size: 104, fam: F.zh, w: 900, align: 'center', c: C.white, a: a * clamp(p * 1.6), ab: 4 });
  big(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2 - 20, 556, 40, C.white, a, { fam: F.orb, w: 900, ls: 4 });
}

/* ---------- 1 · the question ---------- */
SCENES.open = S => {
  const L0 = lineAt(S, 0), ask = at(S, 1, 0.5, -0.2);
  loop(clamp(S.u / 0.6), { draw: ease(clamp((S.u - 0.2) / 2.2)), flow: S.t });
  lockup(clamp(S.u / 0.5) * (1 - at(S, 1, 0.5, -0.7)), clamp(S.u / 1.4));
  /* the runner stops inside the twist: no answer yet */
  const laps = 0.885 * pace((S.u - L0.s - 0.5) / (phraseAt(S, 1, 'Are you back') - L0.s - 0.5) * 0.93);
  home(1, at(S, 0, 0.5, 0.2)); runner(1, laps, C.now, at(S, 0, 0.4, 0.2)); columns(at(S, 0, 0.6, 0.4));
  const q = Q(S, 1, 'Are you back', 0.5);
  big('1 →', W / 2 - 70, 540, 150, C.white, ask); big('?', W / 2 + 150, 540, 160 + 14 * Math.sin(S.u * 5) * q, C.now, q);
  label('回到原位了吗', 'HOME AGAIN?', W / 2, 372, C.white, q, { size: 40 });
};

/* ---------- 2 · the mirror fold ---------- */
SCENES.fold = S => {
  badgeQ(S, [[0, null, 'computed']]);
  const a = clamp(S.u / 0.4), map = ease(Q(S, 1, 'puts both', 2.0)), zoom = ease(Q(S, 1, 'three-sphere', 1.5)), fold = ease(Q(S, 2, 'Drop', 1.6));
  const R = lerp(190, 292, zoom), cx = lerp(320, 620, zoom), cy = lerp(540, 530, zoom), turn = Math.cos(Math.PI * fold);
  const X = r => cx + r * R, Y = w => cy - w * R, val = ([n, d]) => n / d, pts = [[KS.outer, C.mag, Q(S, 0, 'seven', 0.4)], [KS.inner, C.cyan, Q(S, 0, 'one seventh', 0.4)]];
  /* the chart: distance along the direction, to scale with the unit circle */
  const chart = a * (1 - zoom), end = lerp(cx, X(7.55), eo(clamp(S.u / 1.6)));
  mono('1', X(1) + 24, cy + 40, 30, C.white, chart * clamp((end - X(1)) / 40) * 0.8);
  arrow(cx, cy, end, cy, C.white, chart * 0.8, 3);
  for (let r = 1; r <= 7; r++) line(X(r), cy - 9, X(r), cy + 9, C.white, chart * 0.5 * clamp((end - X(r)) / 40), 2);
  label('同一方向', `DIRECTION (${KS.dir.join(', ')})`, X(3.6), cy - 74, C.white, chart * clamp((S.u - 0.8) / 0.6), { size: 42 });
  /* the circle w, r on the unit sphere through this direction; its lower half folds up */
  const arc = (from, col, sy) => { ctx.save(); ctx.translate(cx, cy); ctx.scale(1, sy); ctx.beginPath(); ctx.arc(0, 0, R, from, from + Math.PI); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke(); };
  ctx.globalAlpha = a * 0.16 * fold; ctx.fillStyle = C.vio; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, TAU); ctx.fill();
  ctx.globalAlpha = a * 0.9; arc(Math.PI, C.cyan, 1); arc(0, C.mag, turn); ctx.globalAlpha = 1;
  const met = clamp((fold - 0.96) / 0.04);
  ctx.globalAlpha = a * met; arc(Math.PI, C.white, 1); ctx.globalAlpha = 1;
  dashed(X(-1.3), cy, X(1.3), cy, C.white, a * zoom * 0.9, 3);
  label('折缝', 'w = 0', X(-1.62), cy - 4, C.white, a * zoom, { size: 36 });
  /* sight lines from the pole w = -1 carry each point to its image */
  const P = pts.map(([p]) => { const r = val(p.r), x = val(p.k) * 7, w = val(p.w); return [lerp(r, x, map), lerp(0, w, map)]; });
  const sight = Q(S, 1, 'Cayley', 0.6) * (1 - fold);
  pts.forEach(([p, col], i) => { const far = i ? [val(p.k) * 7, val(p.w)] : [val(p.r), 0]; dashed(X(0), Y(-1), X(far[0]), Y(far[1]), col, a * sight * 0.8 * (i ? 1 : 1 - zoom), 2.5); });
  bead([X(0), Y(-1)], 8, C.white, a * sight);
  if (zoom > 0) dashed(X(P[1][0]), Y(P[0][1]), X(P[1][0]), Y(P[1][1]), C.white, a * zoom * (1 - fold) * 0.7, 3);
  pts.forEach(([, col, on], i) => {
    const x = X(P[i][0]), y = i ? Y(P[i][1]) : cy + (Y(P[i][1]) - cy) * (map >= 1 ? turn : 1);
    dot(x, y, 50, i ? 'c' : 'm', a * on * 0.8); bead([x, y], 15, met > 0 ? C.now : col, a * on);
  });
  const hit = clamp((S.u - phraseAt(S, 2, 'Drop') - 1.5) / 1.1), hx = X(P[1][0]), hy = Y(P[1][1]);
  if (hit > 0 && hit < 1) ring(hx, hy, 18 + 90 * eo(hit), C.now, 1 - hit, 6);
  big(fq(KS.outer.r), X(7), cy + 104, 84, C.mag, chart * pts[0][2]); big(fq(KS.inner.r), X(0) - 78, cy + 74, 64, C.cyan, chart * pts[1][2]);
  /* readouts: opposite w, one shared x */
  const tx = 1010, ta = a * Q(S, 1, 'three-sphere', 0.7, 0.9), sg = Q(S, 1, 'Only the sign', 0.5);
  mono(`w = +${fq(KS.inner.w)}`, tx, 268, 76, C.cyan, ta * (1 - fold), { align: 'left' });
  mono(`w = ${fq(KS.outer.w)}`, tx, 838, 76, C.mag, ta * (1 - fold), { align: 'left' });
  mono(`|w| = ${fq(KS.inner.w)}`, tx, 268, 76, C.now, a * met, { align: 'left' });
  mono(`x = (${KS.dir.join(', ')})/${KS.outer.k[1]}`, tx, 520, 66, C.white, ta, { align: 'left' });
  label('其余坐标相同', 'EVERY OTHER COORDINATE AGREES', tx, 588, C.white, ta * sg * (1 - fold), { align: 'left', size: 36 });
  big('2 → 1', tx + 250, 760, 150, C.now, a * met);
};

/* ---------- 3 · core and shell ---------- */
SCENES.shell = S => {
  badgeQ(S, [[0, null, 'computed']]);
  const a = clamp(S.u / 0.4), L0 = lineAt(S, 0), scan = clamp((S.u - L0.s - 0.4) / (L0.e - L0.s)), core = Q(S, 1, 'Eight', 0.6), rest = Q(S, 1, 'Fifty-six', 0.6), now = at(S, 2, 0.6);
  const same = at(S, 1, 0.4), word = now > 0 ? KS.focus : same > 0 ? 0b110011 : Math.min(63, Math.floor(64 * scan));
  /* the 4 x 4 x 4 states: one axis per pair */
  const spot = w => proj(rotX(rotY(KS.pairs(w).map((d, i) => (d / 1.5 - 1) * (i === 1 ? -1 : 1)), 0.5 + 0.09 * S.u), -0.42), 560, 545, 930, 5);
  const P = span(64).map(spot), link = (v, w, col, al, lw) => line(P[v][0], P[v][1], P[w][0], P[w][1], col, al, lw);
  for (let w = 0; w < 64; w++) for (let i = 0; i < 3; i++) if (((w >> (2 * i)) & 3) < 3) link(w, w + (1 << (2 * i)), C.vio, a * 0.3 * clamp(scan * 3), 1.5);
  for (const v of KS.core) for (let i = 0; i < 3; i++) { const w = v | 3 << (2 * i); if (w !== v) link(v, w, C.cyan, a * core * 0.9, 4); }
  span(64).sort((v, w) => P[w][3] - P[v][3]).forEach(w => {
    const on = clamp(64 * scan - w), k = P[w][2] / 186, d = KS.diagonal(w), hot = w === word && (scan < 1 || now > 0);
    const col = d ? mix(C.white, C.cyan, core) : mix(C.white, C.mag, rest);
    if (d && core > 0) dot(P[w][0], P[w][1], 52 * k * core, 'c', a);
    bead(P[w], (hot ? 17 : d ? 8 + 9 * core : 8) * k, hot ? C.now : col, a * on * (d || hot ? 1 : 1 - 0.35 * now));
  });
  const f = P[KS.focus];
  ring(f[0], f[1], 34 + 5 * Math.sin(S.u * 5), C.now, a * now, 4);
  line(f[0] + 34, f[1] - 14, 990, 372, C.now, a * now * 0.7, 2);
  /* the word as three bit pairs, highest axis first */
  const cell = 100, x0 = 1030, y0 = 300;
  [2, 1, 0].forEach((ax, j) => {
    const d = KS.pairs(word)[ax], x = x0 + j * 262, eq = (d >> 1) === (d & 1), col = now > 0 ? C.now : same > 0 ? (eq ? C.cyan : C.mag) : C.white;
    txt('xyz'[ax], x + cell + 5, y0 - 28, { size: 44, fam: F.disp, w: 700, align: 'center', c: C.white, a });
    [d >> 1, d & 1].forEach((b, i) => { box(x + i * (cell + 10), y0, cell, 128, col, a, 2.5, rgba(C.bg, 0.6)); big(String(b), x + i * (cell + 10) + cell / 2, y0 + 92, 82, col, a, { ab: 0, fam: F.mono }); });
    big(eq ? '=' : '≠', x + cell + 5, y0 + 200, 54, col, a * Math.max(same * (1 - now), now), { fam: F.mono, ab: 0 });
  });
  const mx = x0 + 367, y = 690;
  big('64', mx, y, 150, C.white, a * clamp((scan - 0.8) / 0.2) * (1 - same)); label('个态', 'STATES', mx, y + 66, C.white, a * clamp((scan - 0.8) / 0.2) * (1 - same));
  big(String(KS.core.length), mx - 190, y, 140, C.cyan, a * core * (1 - now)); label('对角', 'DIAGONAL', mx - 190, y + 66, C.cyan, a * core * (1 - now));
  big(String(KS.rest.length), mx + 170, y, 140, C.mag, a * rest * (1 - now)); label('其余', 'THE REST', mx + 170, y + 66, C.mag, a * rest * (1 - now));
  big(String(KS.focus), mx, y, 150, C.now, a * now); label('不在对角', 'NOT DIAGONAL', mx, y + 66, C.now, a * Q(S, 2, 'Not', 0.4));
};

/* ---------- 4 · the twisted seam ---------- */
SCENES.seam = S => {
  badgeQ(S, [[0, null, 'computed']]);
  const go1 = phraseAt(S, 1, 'modulo'), in1 = phraseAt(S, 2, 'come home') + 0.1, go2 = lineAt(S, 3).s - 0.45, in2 = phraseAt(S, 3, 'it comes home');
  const four = lineAt(S, 4).s, end = lineAt(S, 5).s, L4 = lineAt(S, 4);
  const lap = pace((S.u - go1) / (in1 - go1)) + (S.u > go2 ? pace((S.u - go2) / (in2 - go2)) : 0);
  /* rows light one after another while the last count is spoken */
  const seen = v => clamp((S.u - four - 0.6 - v * (L4.e - L4.s - 1.2) / 4) / 0.35);
  const first = v => clamp((S.u - phraseAt(S, 0, 'Sixteen') - v * 0.4) / 0.4), run = inOut(S, go1 - 0.3, four + 0.5, 0.4);
  loop(clamp(S.u / 0.4), { flow: S.t, rows: span(4).map(v => first(v) * (S.u < four + 0.5 ? 1 - 0.55 * run : 0.35 + 0.65 * seen(v))) });
  for (let v = 0; v < 4; v++) if (seen(v) > 0) for (let u = 0; u < 4; u++) { const p = lane(u, v / 4); bead(p, 15 * p[3], hue(u), seen(v)); ring(p[0], p[1], (15 + 40 * eo(seen(v))) * p[3], hue(u), 1 - seen(v), 4); }
  if (run > 0) {
    const after = clamp((S.u - in1) / 1.0), back = clamp((S.u - in2) / 1.0), stay = run * (1 - 0.6 * clamp((S.u - go2) / 0.5));
    for (const u of [0, 2]) { home(u, stay, after); runner(u, Math.min(lap, 1), C.cyan, stay, { r: 13, lw: 8, trail: 0.35 }); }
    home(1, run, back); runner(1, Math.min(lap, 1), C.now, run, { trail: lap > 1 ? 0.3 : 0.85, head: lap <= 1 });
    if (lap > 1) runner(1, lap, C.now, run, { from: 1 });
  }
  columns(clamp(S.u / 0.4));
  modelTag('环道是示意图，格点由粘合规则定义', 'The loop is a picture. The gluing rule defines the points.', 130, 186, clamp(S.u / 0.6) * clamp((lineAt(S, 1).s - S.u) / 0.4));
  /* the infield is the scoreboard */
  const x = W / 2, s0 = inOut(S, phraseAt(S, 0, 'Sixteen'), lineAt(S, 1).s - 0.1), s1 = inOut(S, lineAt(S, 1).s, lineAt(S, 2).s + 0.1), s2 = inOut(S, in1, go2 + 0.3, 0.3), s3 = inOut(S, in2, four + 0.45, 0.3), s23 = inOut(S, go2 + 0.4, in2 - 0.1, 0.3);
  big('4 × 4 = 16', x, 520, 120, C.white, s0, { fam: F.mono });
  big('u → −u', x - 50, 462, 120, C.white, s1, { fam: F.mono });
  [0, 2, 1, 3].forEach((u, i) => mono(`${u}→${KS.flip(u)}`, x - 350 + i * 200, 560, 58, hue(u), s1 * Q(S, 1, 'minus', 0.4, i * 0.14)));
  label('一圈', 'ONE TURN', x, 372, C.white, s2, { size: 44 }); big(`1 → ${KS.flip(1)}`, x, 552, 140, C.now, s2);
  label('再穿一次', 'AGAIN', x, 460, C.white, s23, { size: 54 });
  label('两圈', 'TWO TURNS', x, 372, C.white, s3, { size: 44 }); big(`1 → ${KS.flip(1)} → ${KS.flip(KS.flip(1))}`, x, 552, 130, C.now, s3);
  const n = span(4).reduce((k, v) => k + (seen(v) > 0.4 ? 1 : 0), 0), s4 = inOut(S, four + 0.5, end - 0.1);
  big(String(2 * n), x - 210, 500, 160, C.cyan, s4); label('一圈回位', 'ONE TURN', x - 210, 572, C.cyan, s4);
  big('+', x, 484, 90, C.white, s4, { ab: 0 }); big(String(2 * n), x + 210, 500, 160, C.mag, s4); label('两圈回位', 'TWO TURNS', x + 210, 572, C.mag, s4);
  /* a mirror quotient is not the bottle */
  const m = Q(S, 5, 'first fold', 0.5), k = Q(S, 5, 'This twisted', 0.5), G = KS.grid;
  label('反射商', 'MIRROR FOLD', x - 330, 456, C.white, m * (1 - 0.35 * k), { size: 64 }); big('≠', x - 10, 486, 90, C.now, k, { fam: F.mono });
  label('克莱因瓶', 'KLEIN BOTTLE', x + 310, 456, C.cyan, k, { size: 64 });
  mono(`V − E + F = ${G.V} − ${G.E} + ${G.F} = ${G.V - G.E + G.F}`, x - 20, 592, 34, C.white, Q(S, 5, 'makes', 0.5) * 0.95);
};

/* ---------- 5 · twelve bits to three ---------- */
const PILE = i => W / 2 + (i - 3.5) * 197;
const pileXY = d => [PILE(d.pile) + ((d.slot & 15) - 7.5) * 9.4, 440 + (d.slot >> 4) * 9.4];
const TABLE = { x: 210, y: 178, p: 9.4, gap: 8 };
const tableXY = d => [TABLE.x + d.c * TABLE.p + (d.c >> 3) * TABLE.gap, TABLE.y + d.r * TABLE.p + (d.r >> 3) * TABLE.gap];
function swarm(from, to, k, col, a) {
  ctx.save();
  for (const d of DOTS) {
    const q = ease(clamp(k * 1.45 - d.lag)), p = from(d), r = to(d), al = a(d); if (al <= 0.01) continue;
    ctx.globalAlpha = al; ctx.fillStyle = col(d); ctx.fillRect(lerp(p[0], r[0], q) - 3.2, lerp(p[1], r[1], q) - 3.2, 6.4, 6.4);
  }
  ctx.restore();
}
SCENES.project = S => {
  badgeQ(S, [[0, null, 'computed']]);
  const a = clamp(S.u / 0.4), cut = Q(S, 0, 'keeps', 0.7), word = 0b111011010110, up = ease(at(S, 1, 0.9, -0.3)), pour = clamp((S.u - lineAt(S, 1).s - 0.5) / 2.2), pick = Q(S, 2, 'An output alone', 0.5);
  const size = lerp(112, 74, up), pitch = size + 10, y = lerp(400, 178, up), one = KS.out(word), settled = clamp((up - 0.75) / 0.25);
  /* the bits, highest first, in three groups of four; a word flickers through them until the choice is made */
  const w = cut > 0 ? word : (Math.floor(S.u * 9) * 1597 + 733) % KS.N;
  span(12).forEach(i => {
    const b = 11 - i, keep = KS.kept.includes(b), x = W / 2 + (i - 5.5) * pitch + ((i >> 2) - 1) * 34, col = keep ? mix(C.white, C.cyan, cut) : mix(C.white, C.vio, cut);
    const yy = y + (keep ? -14 * cut : 14 * cut) * (1 - up);
    box(x - size / 2, yy, size, size * 1.16, col, a * (keep ? 1 : 1 - 0.45 * cut), keep ? 3 : 1.5, rgba(keep ? mix(C.bg, C.cyan, 0.22 * cut) : C.bg, 0.7));
    big(String((w >> b) & 1), x, yy + size * 0.84, size * 0.72, col, a * (keep ? 1 : 1 - 0.45 * cut), { ab: 0 });
  });
  big(`12 → ${KS.kept.length}`, W / 2, 720, 150, C.cyan, a * cut * clamp(1 - up * 4));
  mono(`12 − ${KS.kept.length} = ${KS.free.length}`, W / 2 - 300, 350, 50, C.vio, settled); const pw = Q(S, 1, 'five hundred', 0.5);
  mono(`2  = ${KS.fibre[0]}`, W / 2 + 300, 350, 50, C.white, pw); mono(String(KS.free.length), W / 2 + 300 - tw('2  = 512', 50, F.mono, 700) / 2 + 46, 330, 32, C.vio, pw);
  swarm(d => [128 + (d.h & 127) * 13.1, 440 + (d.h >> 7) * 9.4], pileXY, pour, d => (d.pile === one && pick > 0 ? C.now : C.vio), d => settled * (d.pile === one ? 1 : 1 - 0.55 * pick) * 0.95);
  const done = clamp((pour - 0.85) / 0.15);
  span(8).forEach(o => {
    const hot = o === one && pick > 0, col = hot ? C.now : C.cyan, al = done * (o === one ? 1 : 1 - 0.55 * pick);
    mono(bin(o, 3), PILE(o), 802, 58, col, al); mono(String(KS.fibre[o]), PILE(o), 420, 34, hot ? C.now : C.white, al);
    line(PILE(o) - 60, 750, PILE(o) + 60, 750, col, al, 4);
  });
  mono(`${KS.fibre.length} × ${KS.fibre[0]} = ${KS.N}`, W / 2, 837, 32, C.white, at(S, 2, 0.5) * done);
  big('?', PILE(one), 640, 170, C.bg, pick, { ab: 0 });
};

/* ---------- 6 · the same 4096, counted by their ends ---------- */
SCENES.count = S => {
  badgeQ(S, [[0, null, 'computed'], [3, 'Any link', 'open']]);
  const a = clamp(S.u / 0.3), sort = clamp((S.u - lineAt(S, 0).s - 0.2) / 2.6), qi = Q(S, 0, 'Is the input', 0.5), qo = Q(S, 0, 'Is the output', 0.5);
  const show = [Q(S, 1, 'one,', 0.4), Q(S, 1, 'seven, seven', 0.4), Q(S, 1, 'seven, and', 0.4), Q(S, 1, 'forty-nine', 0.4)];
  const tone = [C.cyan, C.mag, C.mag, C.vio], combine = Q(S, 2, 'two sevens', 0.6), open = at(S, 3, 0.6);
  swarm(pileXY, tableXY, sort, d => mix(C.vio, tone[d.sec], show[d.sec]), d => {
    const lit = Math.max(show[d.sec], d.c < 8 ? qi * (1 - show[0]) : 0, d.r < 8 ? qo * (1 - show[0]) : 0);
    return a * lerp(1, 0.3 + 0.7 * lit, qi);
  });
  const x0 = TABLE.x - 9, y0 = TABLE.y - 9, side = 8 * TABLE.p, step = side + TABLE.gap, full = 8 * step, t = qi * a;
  box(x0, y0, side + 5, full, C.now, inOut(S, phraseAt(S, 0, 'Is the input'), phraseAt(S, 0, 'Is the output') + 0.2, 0.3), 4);
  box(x0, y0, full, side + 5, C.now, inOut(S, phraseAt(S, 0, 'Is the output'), lineAt(S, 1).s + 0.3, 0.3), 4);
  label('输入 →', 'INPUT', x0 + full + 26, y0 + 40, C.white, t, { align: 'left', size: 30 });
  label('输出 ↓', 'OUTPUT', x0 - 85, y0 + 40, C.white, qo * a, { size: 30 });
  const unit = inOut(S, lineAt(S, 1).s + 0.15, phraseAt(S, 1, 'one,') + 0.1, 0.25);
  box(x0, y0, side + 5, side + 5, C.now, unit, 4);
  big(String(KS.block), 1355, 420, 190, C.now, unit); label('每块个数', 'IN EACH BLOCK', 1355, 500, C.now, unit, { size: 44 });
  /* the four sectors, in blocks */
  const cols = [1060, 1235, 1410, 1680], ink = [C.cyan, C.mag, C.mag, mix(C.vio, C.white, 0.12)];
  KS.blocks.forEach((n, i) => {
    const alpha = a * show[i] * (1 - combine);
    big(String(n), cols[i], 420, i === 3 ? 180 : 140, ink[i], alpha);
    if (i) big('+', (cols[i - 1] + cols[i]) / 2 - (i === 3 ? 36 : 0), 402, 60, C.white, alpha * 0.8, { ab: 0 });
  });
  const [both, incoming, outgoing, neither] = KS.blocks;
  const middle = (cols[1] + cols[2]) / 2;
  big(String(both), cols[0], 420, 140, ink[0], combine);
  big(String(incoming + outgoing), middle, 420, 140, ink[1], combine);
  big(String(neither), cols[3], 420, 140, ink[3], combine);
  for (const x of [1170, 1490]) big(':', x, 400, 94, C.white, combine);
  const ends = [['两端对角', 'BOTH DIAGONAL', 0, '可见', 'VISIBLE'], ['一端对角', 'ONE DIAGONAL', 2, '晕', 'HALO'], ['两端都不是', 'NEITHER', 3, '暗海', 'DARK SEA']];
  ends.forEach(([zh, en, i, mzh, men], j) => { const x = [cols[0], (cols[1] + cols[2]) / 2, cols[3]][j]; label(zh, en, x, 492, ink[i], a * show[i] * (1 - open), { size: 34 }); label(mzh, men, x, 492, ink[i], a * open, { size: 34 }); });
  modelTag('这三个名字只是模型命名', 'Three names chosen by the model.', 1150, 222, open);
  /* before the split: the total and the two questions */
  const ask = a * (1 - at(S, 1, 0.4, -0.2));
  mono('12 = 6 + 6', 1355, 225, 56, C.cyan, ask * Q(S, 0, 'six-bit input', 0.5));
  big(String(KS.N), 1355, 420, 190, C.white, ask); label('输入对角？', 'INPUT DIAGONAL?', 1190, 540, C.now, ask * qi, { size: 48 }); label('输出对角？', 'OUTPUT DIAGONAL?', 1530, 540, C.now, ask * qo, { size: 48 });
  mono(`${KS.blocks.reduce((s, n) => s + n, 0)} × ${KS.block} = ${KS.N}`, 1355, 660, 66, C.white, a * show[3] * (1 - open));
  /* a count is not a cosmology */
  const l = Q(S, 3, 'Any link', 0.5);
  label('这是计数', 'THIS IS A COUNT', 1150, 670, C.white, open, { size: 46 }); label('宇宙丰度', 'COSMIC ABUNDANCES', 1590, 670, C.open, l, { size: 46 });
  big('≟', 1360, 694, 84, C.open, l, { fam: F.mono }); stamp('OPEN', 1360, 812, Q(S, 3, 'unproved', 0.35), C.open, 40, -0.03);
};

/* ---------- 7 · home ---------- */
SCENES.close = S => {
  const L = lineAt(S, 0), one = Q(S, 0, 'Zero and two', 0.5), two = Q(S, 0, 'One and three', 0.5), card = clamp((S.u - L.e - 0.3) / 0.8), out = clamp((S.d - S.u) / 0.9);
  loop(clamp(S.u / 0.4) * out, { flow: S.t }); columns((1 - card) * clamp(S.u / 0.4));
  const p = S.u - L.s, ask = at(S, 0, 0.4) * (1 - Q(S, 0, 'Zero and two', 0.35, -0.4));
  for (const u of [0, 2]) home(u, one * (1 - card), clamp(one * (p - (phraseAt(S, 0, 'Zero and two') - L.s)) / 1.1));
  for (const u of [1, 3]) { const q = lane(u, 0); ring(q[0], q[1], 27 * q[3], C.mag, two * (1 - card), 4); }
  label('穿过折缝，回到原位吗？', 'DOES THE SEAM BRING YOU HOME?', W / 2, 480, C.white, ask, { size: 60 });
  [[one, C.cyan, '0 · 2', '一圈', 'ONE TURN', 440], [two, C.mag, '1 · 3', '两圈', 'TWO TURNS', 580]].forEach(([k, col, cols, zh, en, y]) => {
    big(cols, W / 2 - 170, y + 14, 104, col, k * (1 - card)); label(zh, en, W / 2 + 90, y - 10, col, k * (1 - card), { size: 54, align: 'left' });
  });
  lockup(card * out, clamp((S.u - L.e - 0.3) / 1.2)); bookLine(card * out);
};
function bookLine(a) {
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, W / 2, 930, { size: 32, fam: F.zh, w: 700, align: 'center', c: C.white, a: a * 0.92 });
}

/* ---------- poster: the title inside the loop, the runner entering the twist ---------- */
FILM.poster = () => {
  const t = 6.2;
  background(t, TL.scenes[0], 0, 5);
  loop(1, { flow: t }); home(1, 1); runner(1, 0.875, C.now, 1); columns(1);
  lockup(1); bookLine(1);
  bloom(0.62); hud(t, 186, 0, TL.scenes[0]); post(3);
};
