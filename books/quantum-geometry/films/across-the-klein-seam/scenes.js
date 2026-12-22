/* Film · Across the Klein Seam · 穿过克莱因折缝 (book quantum-geometry, section 39.15).
   One question: cross the seam once, are you back where you started?
   FILM.init checks the finite counts and fractions in the narration against the calculation below.
     fold      Cayley map u -> ((1 - |u|^2) / (1 + |u|^2), 2u / (1 + |u|^2)) at radius 7 and 1/7 along (2, 3, 6);
               the quotient by w -> -w is a mirror fold, not a Klein bottle.
     shell     64 words of three bit pairs; diagonal = both bits agree on every axis.
     space     axes, sphere, open belt, then the 4 x 4 grid with (u, 4) glued to (-u mod 4, 0).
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
    ['fibre', KS.fibre.join(' '), Array(8).fill(512).join(' ')], ['free', KS.free.length, 9], ['blocks', KS.block + ' ' + KS.blocks.join(' '), '64 1 7 7 49'],
    ['crossing', Math.hypot(...klein(CROSSING, 0).map((x, i) => x - klein(CROSSING + Math.PI, 0)[i])) < 1e-9, true]
  ];
  for (const [name, got, want] of spoken) if (String(got) !== String(want)) window.FILM_ERRORS.push(`${name}: computed ${got}, narrated ${want}`);
});
Object.assign(FILM.speed, { open: 0.02, fold: 0.012, shell: 0.012, space: 0.012, project: 0.012, count: 0.01, close: 0.02 });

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
  for (let u = 0; u < 4; u++) { const p = lane(u, 0.052); numeral(u, p[0], p[1], 21 * p[3], a); }
}
/* column u as a numbered disc; pick (0-1) turns it amber */
function numeral(u, x, y, r, a, pick = 0) {
  if (a <= 0.003) return;
  ctx.globalAlpha = a; ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  ring(x, y, r, mix(hue(u), C.now, pick), a, 2.5 + 1.5 * pick); mono(String(u), x, y + r * 0.5, r * 1.45, mix(C.white, C.now, pick), a);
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

/* film title inside the loop: opening and end card */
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

/* ---------- 4 · from a line of sight to the seam ---------- */
/* One uninterrupted camera move. The two boundaries stay distinct until the
   identification K(u, 2π) = K(−u, 0). Intermediate meshes illustrate the construction. */
const klein = globalThis.OKSGKleinPoint;
/* the section K(u, 0) meets itself once, at u = CROSSING and half a turn later: x(u) = x(u + π) there */
const CROSSING = Math.atan2(klein(Math.PI, 0)[0] - klein(0, 0)[0], klein(Math.PI / 2, 0)[0] - klein(-Math.PI / 2, 0)[0]);
const curvePoints = (fn, count = 80) => span(count + 1).map(i => fn(i / count));
function beltPoint(u, v, cut, straighten, bend, twist) {
  if (bend === 1 && twist === 1) return klein(u, TAU * v);
  const lat = (Math.PI - 1.25 * cut) * (v - 0.5);
  const radius = lerp(Math.cos(lat), 0.45, straighten);
  const length = 1.06;
  const h = lerp(Math.sin(lat), length * (2 * v - 1), straighten);
  if (!bend) return [-radius * Math.cos(u), -h, radius * Math.sin(u)];

  // Bend the centre line from a straight segment into an arc of growing angle.
  // Turn the immersed cross section as we travel around the arc.
  const arc = Math.PI * bend, theta = (2 * v - 1) * arc;
  const R = lerp(length, Math.PI * 0.76, bend) / arc;
  const phase = TAU * v * twist;
  const [x, y, z] = klein(u, phase);
  const dr = lerp(radius * Math.cos(u), x * Math.cos(phase) + y * Math.sin(phase) - 0.76, twist);
  return [R * (1 - Math.cos(theta)) - 0.76 * bend - dr * Math.cos(theta),
    -(R + dr) * Math.sin(theta), lerp(radius * Math.sin(u), z, twist)];
}

function drawBottleTracks(sh, progress, start, alpha, marker = 1) {
  for (const column of [0, 2, 1]) {
    const wall = column === 1;
    const path = t => klein(column * TAU / 4, t * TAU);
    sh.tube('track' + column, curvePoints(t => path(t * (wall ? 2 : 1)), wall ? 160 : 80),
      { r: 0.015, color: hue(column), alpha, glow: 0.4 });
    if (column === start) {
      const tail = Math.min(0.24, progress);
      if (tail > 0.001) sh.tube('tracer', curvePoints(t => path(progress - tail * (1 - t)), 36),
        { r: 0.022, color: C.now, alpha: marker * alpha, glow: 0.6 });
      sh.bead(path(progress), { r: 18, color: C.now, alpha: marker * alpha });
    }
  }
}

SCENES.space = S => {
  const during = (i, begin = 0, end = 1) => {
    const L = lineAt(S, i);
    return clamp(((S.u - L.s) / (L.e - L.s) - begin) / (end - begin));
  };
  const smooth = x => x * x * (3 - 2 * x);
  const step = (...args) => smooth(during(...args));
  const turn = step(1), face = step(4), behind = step(5);
  const cut = step(6, 0.22), straighten = step(7, 0.12);
  const bend = 0.82 * step(10) + 0.18 * step(11, 0, 0.51);
  const twist = step(10, 0.16), tour = step(12), reveal = step(13);
  const follow = step(14, 0, 0.17), wall = step(15, 0, 0.12);
  const lap = wall ? step(15, 0.13, 0.83) + step(16, 0, 0.85) : step(14, 0.12, 0.87);
  const landed = { 0: during(14, 0.87, 1.15), 3: during(15, 0.83, 1), 1: during(16, 0.85, 1.2) };  // the end of each lap, by the mark it reaches
  /* rim v = 1 meets rim v = 0: first number to number, then u to flip(u); amber follows mark 1 */
  const reversed = ease(Q(S, 9, 'reverse the order', 1.7));
  const picked = (v, u) => (v ? +(u === 1) : u === 1 ? 1 - reversed : u === KS.flip(1) ? reversed : 0);
  const marked = u => step(8, 0.07 * u, 0.07 * u + 0.12);
  /* the seam section, and a point that walks along one of its two crossing branches */
  const section = inOut(S, lineAt(S, 12).s - 0.38, lineAt(S, 14).s - 0.38, 0.42);
  const walk = CROSSING + lerp(-1.9, 1.9, step(13, 0.05, 0.95)), walker = section * Q(S, 12, 'Two sheets', 0.5);
  const yaw = -0.68 * turn + 0.36 * step(3) + 3.75 * behind + 0.69 * cut +
    0.18 * straighten + 0.95 * bend + 2.1 * tour + 0.67 * reveal + 0.5 * step(17);
  const pitch = Math.PI / 2 - 1.11 * turn - 0.24 * step(3) + 0.26 * face +
    0.19 * behind - 0.29 * cut + 0.32 * straighten - 0.55 * bend + 0.98 * tour - 0.59 * reveal;
  const unit = 308 - 59 * straighten - 33 * Math.sin(bend * Math.PI) + 13 * bend;
  const sh = solid('construction', { x: 118, y: 120, w: 1010, h: 754, unit, yaw, pitch });
  sh.begin();
  const axis = [[1,0,0], [0,1,0], [0,0,1]];
  const arcs = [0.25 * step(2, 0.1, 0.8) + 0.75 * step(3, 0, 0.34), step(3, 0.29, 0.68), step(3, 0.58)];
  const axisFade = 1 - step(4, 0, 0.4);
  if (axisFade > 0) {
    axis.forEach((p, i) => {
      const color = i === 2 ? C.mag : C.cyan;
      sh.tube('axis' + i, [p.map(x => -x), p], { color, r: 0.015, alpha: axisFade });
      for (const sign of [-1, 1]) sh.bead(p.map(x => x * sign), { color, r: i === 2 ? 15 : 9, alpha: axisFade });
    });
  }
  const guides = 1 - step(6, 0, 0.22);
  if (guides > 0) arcs.forEach((amount, i) => {
    if (amount < 0.001) return;
    const arc = t => axis[i].map((x, k) => x * Math.cos(TAU * t) + axis[(i + 1) % 3][k] * Math.sin(TAU * t));
    sh.tube('arc' + i, curvePoints(t => arc(t * amount)), { color: i === 2 ? C.mag : C.cyan, r: 0.014, alpha: guides });
    if (amount < 1) sh.bead(arc(amount), { color: C.now, r: 13 });
  });

  // Fill one octant first. The same latitude and longitude mesh opens at its poles.
  const surface = (s, v) => beltPoint(TAU * s, v, cut, straighten, bend, twist);
  const skin = mix(C.vio, C.blue, 0.36);
  if (S.u >= lineAt(S, 4).s && S.u < lineAt(S, 6).s) {
    for (let i = 0; i < 8; i++) {
      const amount = i === 0 ? step(4, 0, 0.38) : step(4, 0.33 + i * 0.065, 0.54 + i * 0.065);
      if (amount < 0.001) continue;
      const shade = i === 0 ? mix(C.now, skin, step(5, 0.72)) : skin;
      sh.surface('octant' + i, (s, t) => surface((1 + (i % 4) + s) / 4, 0.5 + (i < 4 ? 1 : -1) * 0.5 * t * amount),
        { nu: 16, nv: 12, color: shade, back: shade, grid: { every: [4, 4], color: C.white, alpha: 0.22 } });
    }
  }
  if (S.u >= lineAt(S, 6).s) {
    const alpha = 1 - 0.72 * follow;
    // Keep distinct materials for the opaque construction and the translucent track view.
    sh.surface(follow ? 'trackView' : 'belt', surface, { nu: 64, nv: 72, color: skin, back: C.vio, alpha,
      grid: { every: [4, 6], color: C.white, alpha: 0.21 * alpha } });
    const ends = cut * (1 - step(11, 0.55, 0.94));
    if (ends > 0) for (const v of [0, 1]) {
      sh.tube('rim' + v, curvePoints(s => surface(s, v)), { r: 0.022, color: v ? C.mag : C.cyan, alpha: ends });
      for (let j = 0; j < 4; j++) sh.bead(surface(j / 4, v),
        { color: mix(C.white, C.now, picked(v, j)), r: 8 + 5 * picked(v, j), alpha: ends * marked(j) });
    }
    if (section) {
      sh.tube('section', curvePoints(t => klein(TAU * t, 0)), { r: 0.014, color: C.white, alpha: section });
      sh.bead(klein(walk, 0), { r: 14, color: C.now, alpha: walker });
    }
    const trace = step(11, 0.45, 1);
    if (trace > 0) drawBottleTracks(sh, lap, follow > 0 ? (wall ? 1 : 0) : -1, trace, follow * (wall || 1 - step(14, 1, 1.16)));
    const points = step(17, 0, 0.48);
    if (points) for (let j = 0; j < 16; j++) sh.bead(surface(j % 4 / 4, (j >> 2) / 4),
      { r: 8, color: hue(j % 4), alpha: points });
  }
  sh.end();
  /* the marks of both rims, set outwards from the rim's centre so the far ones clear the tube */
  const named = cut * (1 - step(10, 0, 0.3));
  if (named > 0) for (const v of [1, 0]) {
    const [p, q] = [0, 0.5].map(s => sh.p(surface(s, v))), c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    for (let j = 0; j < 4; j++) {
      const m = sh.p(surface(j / 4, v)), d = Math.hypot(m[0] - c[0], m[1] - c[1]) || 1, k = 1 + 46 / d;
      numeral(j, c[0] + (m[0] - c[0]) * k, c[1] + (m[1] - c[1]) * k, 24, named * marked(j), picked(v, j));
    }
  }
  /* the marks a lap leaves from and lands on: 1 is labelled outwards, 3 towards the hole; 0 is gone before 1 appears */
  const hub = sh.p([0, 0, 0]);
  for (const u of [0, 1, 3]) {
    const a = u ? clamp(2 * wall - 1) * (1 - step(17, 0, 0.3)) : follow * clamp(1 - 2 * wall), m = sh.p(klein(u * TAU / 4, 0));
    const k = (u === 3 ? -62 : 62) / Math.hypot(m[0] - hub[0], m[1] - hub[1]), hit = landed[u];
    if (hit > 0 && hit < 1) ring(m[0], m[1], 27 + 60 * eo(hit), C.now, a * (1 - hit), 6);
    ring(m[0], m[1], 27, hue(u), a, 4); numeral(u, m[0] + (m[0] - hub[0]) * k, m[1] + (m[1] - hub[1]) * k, 24, a);
  }
  const x = 1450;
  const caption = (zh, en, first, last, value, col = C.white) => {
    const a = inOut(S, lineAt(S, first).s - 0.38, last === 18 ? S.d : lineAt(S, last).s - 0.38, 0.42);
    if (!a) return;
    label(zh, en, x, 370, col, a, { size: 55 });
    if (value) mono(value, x, 568, 70, col, a);
  };
  caption('一点两线', 'ALONG AN AXIS', 0, 1, '2 + 1', C.cyan);
  caption('转动视角', 'CHANGE THE VIEW', 1, 2, 'x   y   z');
  caption('四分之一圆', 'A QUARTER TURN', 2, 3, '90°', C.now);
  caption('三个大圆', 'GREAT CIRCLES', 3, 4, '3 × 4 = 12');
  caption('八块球面', 'SPHERICAL OCTANTS', 4, 6, 'χ = 2');
  caption('去掉两顶帽', 'OPEN TWO CAPS', 6, 7, '2 − 2 = 0');
  caption('两条边界', 'TWO RIMS', 7, 8, 'χ = 0');
  caption('同向对接成环面', 'SAME ORDER · TORUS', 8, 9);
  caption('反向对接', 'REVERSE THE ORDER', 9, 11);
  /* the two rims unrolled, in their own colours; the arrows swing from u to flip(u) */
  const pairing = inOut(S, lineAt(S, 8).s - 0.38, lineAt(S, 11).s - 0.38), join = ease(Q(S, 8, 'Joining', 0.9));
  if (pairing) {
    const X = u => x + (u - 1.5) * 132, y1 = 520, y0 = 760;
    line(X(-0.5), y1, X(3.5), y1, C.mag, pairing, 4); line(X(-0.5), y0, X(3.5), y0, C.cyan, pairing, 4);
    if (join > 0) for (const u of [0, 2, 3, 1]) arrow(X(u), y1 + 40, lerp(X(u), X(lerp(u, KS.flip(u), reversed)), join), lerp(y1 + 60, y0 - 40, join),
      u === 1 ? C.now : hue(u), pairing * join, u === 1 ? 6 : 4);
    for (let u = 0; u < 4; u++) { numeral(u, X(u), y1, 32, pairing * marked(u), picked(1, u)); numeral(u, X(u), y0, 32, pairing * marked(u), picked(0, u)); }
  }
  caption('克莱因瓶', 'KLEIN BOTTLE', 11, 12, `χ = ${KS.grid.V - KS.grid.E + KS.grid.F}`, C.cyan);
  label('与开头的镜面折叠不同', 'DISTINCT FROM THE MIRROR FOLD', x, 710, C.white,
    inOut(S, lineAt(S, 11).s + 0.5, lineAt(S, 12).s - 0.38), { size: 34 });
  caption('三维自交', 'CROSSING SHEETS', 12, 13);
  caption('沿原曲面走', 'STAY ON THE SHEET', 13, 14);
  if (section) {
    /* K(u, 0) in its own plane, x across and z up, to scale */
    const cx = 1390, cy = 650, size = 400, x0 = klein(CROSSING, 0)[0];
    const plot = u => { const [px, , pz] = klein(u, 0); return [cx + (px - x0) * size, cy - pz * size]; };
    const part = (from, to, col, lw, a) => stroke(curvePoints(t => plot(lerp(from, to, t))), col, a, lw, 'round');
    part(0, TAU, C.vio, 6, section * 0.75);
    part(CROSSING + Math.PI - 0.8, CROSSING + Math.PI + 0.8, C.blue, 9, section);
    part(CROSSING - 0.8, CROSSING + 0.8, C.white, 9, section);
    part(Math.max(CROSSING - 1.9, walk - 1.1), walk, C.now, 9, walker);
    const m = plot(walk); dot(m[0], m[1], 46, 'g', walker * 0.8); bead(m, 17, C.now, walker);
    label('横截面', 'CROSS SECTION', 1590, 640, C.white, section, { align: 'left', size: 36 });
  }
  caption('一圈回位', 'ONE TURN', 14, 15, '0 → 0', C.cyan);
  caption('换到另一侧', 'ONE TURN', 15, 16, '1 → 3', C.mag);
  caption('两圈回位', 'TWO TURNS', 16, 17, '1 → 3 → 1', C.now);
  caption('脊点与壁点', 'SPINE AND WALL', 17, 18, KS.once + ' + ' + (16 - KS.once));
  if (S.u < lineAt(S, 14).s) modelTag('曲面构造示意', 'Surface construction', 1235, 207, 1);
  else badge(1, 'computed');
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

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 6.2;
  background(t, TL.scenes[0], 0, 5);
  const sh = solid('cover', { x: 35, y: 85, w: 995, h: 820, unit: 362, yaw: -0.85, pitch: 0.66 });
  sh.begin();
  sh.surface('klein', (s, v) => klein(TAU * s, TAU * v), { nu: 96, nv: 120, color: C.blue, back: C.vio,
    grid: { every: [6, 6], color: C.white, alpha: 0.23 } });
  drawBottleTracks(sh, 0.76, 1, 1);
  sh.end();
  mono(`${DATA.book.code} · FILM`, 1400, 382, 30, C.cyan, 1, { ls: 6 });
  txt(DATA.film.title_zh, 1400, 522, { size: 100, fam: F.zh, w: 900, align: 'center', c: C.white, a: 1, ab: 4 });
  big(DATA.film.title.toUpperCase(), 1400, 606, 41, C.white, 1, { fam: F.orb, w: 900, ls: 3 });
  bookLine(1);
  bloom(0.62); hud(t, 186, 0, TL.scenes[0]); post(3);
};
