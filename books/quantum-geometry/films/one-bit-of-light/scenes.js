/* Film · One Bit of Light · 一比特的光 (book quantum-geometry, section 39.20).
   Five finite pictures from the section. Every number on screen is computed below, and FILM.init compares each
   number the narration or the frame states with the computation, reporting any mismatch as a page error.
     bit    h = p + 8n + 64·42, one update (p, n) -> (n, p XOR rho(n)) with rho(x, y, z) = (y, z, x) for n = x + 2y + 4z.
            2688 = (0, 0, 42) never changes. 2696 = (0, 1, 42) changes on all 15 updates and first returns at 15.
    field   a separate model, (E, B) -> (-B, E) about k = (0, 0, 1) from ((1,0,0), (0,1,0)). Period 4, E.B = E.k =
            B.k = 0 and E x B = k on every phase. Beside the 15-tick wave, 15 mod 4 = 3 and both first return at 60.
    fold    dtau^2 = dt^2 - dx^2 - dy^2 - dz^2. Each leg (1, +-1, 0, 0) gives 0, the endpoints (2, 0, 0, 0) give 4,
            so the clock at the source reads 2. A model of a light clock, with no claim about mass.
    word    0xAAA = 2730 cut 6 + 6 reads (42, 42) and cut 4 + 4 + 4 reads (10, 10, 10), the same twelve bits.
            The wave rule takes (2, 5, 42) to (5, 4, 42) = 2725.
    net     R sends each base-four digit 0 -> 1 -> 3 -> 0 and fixes 2, so 42 = (2,2,2) is its only fixed point and the
            other 63 words form 21 triples. T_a(w) = w XOR a XOR 42 re-centres the net on a. For every a, every triple
            of T_a R T_a XORs to a (4096 of 4096 pairs), and T_a(a) = 42 is a local label, the address stays a.
   The torus, the field, the light cone, the two rings and the net are drawn with a small perspective camera and
   depth-sorted shaded primitives. Colours follow the section's laboratory. cyan = present bits, E, free light,
   magenta = past bits, B, the folded path, violet (C.vio) = the inner word 42, the ray k, the source clock and the
   third bead of a ray, amber = the current focus. Physical readings carry a MODEL tag. */
'use strict';

/* ---------- exact arithmetic ---------- */
const span = n => Array.from({ length: n }, (_, i) => i);
const OB = (() => {
  const rho = n => (n >> 1) | ((n & 1) << 2);
  const pack = (p, n, u) => p | (n << 3) | (u << 6);
  const unpack = h => [h & 7, (h >> 3) & 7, h >> 6];
  const step = h => { const [p, n, u] = unpack(h); return pack(n, p ^ rho(n), u); };
  const run = (h, k) => { const r = [h]; for (let i = 0; i < k; i++) r.push(step(r[i])); return r; };
  const changes = r => r.slice(1).filter((h, i) => h !== r[i]).length;
  const period = h => { let x = step(h), t = 1; while (x !== h && t < 4096) { x = step(x); t++; } return t; };
  const VOID = pack(0, 0, 42), LIGHT = pack(0, 1, 42);
  const still = run(VOID, 15), lit = run(LIGHT, 15);
  /* the transverse field */
  const neg = v => v.map(x => (x ? -x : 0));
  const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]].map(x => x || 0);
  const phases = [[[1, 0, 0], [0, 1, 0]]];
  for (let m = 0; m < 4; m++) { const [E, B] = phases[m]; phases.push([neg(B), E]); }
  const same = (x, y) => x.every((v, i) => v.every((c, j) => c === y[i][j]));
  const fieldPeriod = phases.findIndex((ph, m) => m > 0 && same(ph, phases[0]));
  const wavePeriod = period(LIGHT);
  let meet = 1;
  while (meet % wavePeriod || meet % fieldPeriod) meet++;
  /* intervals, c = 1 */
  const tau2 = (dt, dx, dy, dz) => dt * dt - (dx * dx + dy * dy + dz * dz);
  const legs = [[1, 1, 0, 0], [1, -1, 0, 0]], ends = [2, 0, 0, 0];
  /* one word, two readings */
  const AAA = 0xAAA, halves = [AAA >> 6, AAA & 63], thirds = [8, 4, 0].map(s => (AAA >> s) & 15), next = step(AAA);
  /* the net */
  const digits = (w, t) => t[w & 3] | (t[(w >> 2) & 3] << 2) | (t[(w >> 4) & 3] << 4);
  const R = w => digits(w, [1, 3, 2, 0]);
  const T = (a, w) => w ^ a ^ 42;
  const Ra = (a, w) => T(a, R(T(a, w)));
  const rays = span(64).filter(l => l !== 42).map(l => [l, R(l), R(R(l))]).filter(t => t[1] > t[0] && t[2] > t[0]);
  const xor = list => list.reduce((s, w) => s ^ w, 0);
  let pairs = 0, centres = 0;
  for (let a = 0; a < 64; a++) {
    for (let w = 0; w < 64; w++) if ((w ^ Ra(a, w) ^ Ra(a, Ra(a, w))) === a) pairs++;
    const fixed = span(64).filter(w => Ra(a, w) === w);
    if (fixed.length === 1 && fixed[0] === a && T(a, a) === 42 && rays.every(t => xor(t.map(l => T(a, l))) === a)) centres++;
  }
  const role = span(64).map(() => [-1, -1]);
  rays.forEach((t, i) => t.forEach((l, j) => { role[l] = [i, j]; }));
  return { pack, unpack, step, changes, VOID, LIGHT, still, lit, phases, fieldPeriod, wavePeriod, meet, dot3, cross3,
    tau2, legs, ends, AAA, halves, thirds, next, T, rays, xor, pairs, centres, role };
})();
const bits = (h, k) => h.toString(2).padStart(k, '0');
const sgn = x => (x < 0 ? '−' + -x : String(x));
const vec = v => '(' + v.map(sgn).join(', ') + ')';

FILM.init.push(() => {
  const fmt = v => (Array.isArray(v) ? v.join(',') : String(v));
  const T7 = OB.rays[0].map(l => OB.T(7, l));
  const stated = [
    ['words', [OB.VOID, OB.LIGHT], '2688,2696'],
    ['changes in 15 updates', [OB.changes(OB.still), OB.changes(OB.lit)], '0,15'],
    ['first return', [OB.wavePeriod, OB.lit[15] === OB.LIGHT], '15,true'],
    ['orbit', OB.lit.map(h => OB.unpack(h).slice(0, 2).join('')).join(' '), '01 14 43 31 17 76 64 44 46 67 71 13 34 41 10 01'],
    ['field', [OB.fieldPeriod, OB.phases.every(([E, B]) => OB.dot3(E, B) === 0 && E[2] === 0 && B[2] === 0 &&
      OB.cross3(E, B).join() === '0,0,1' && OB.dot3(E, E) + OB.dot3(B, B) === 2)], '4,true'],
    ['clocks', [OB.wavePeriod % OB.fieldPeriod, OB.meet], '3,60'],
    ['intervals', [...OB.legs.map(v => OB.tau2(...v)), OB.tau2(...OB.ends), Math.sqrt(OB.tau2(...OB.ends))], '0,0,4,2'],
    ['word', [OB.AAA, ...OB.halves, ...OB.thirds, OB.next, ...OB.unpack(OB.AAA), ...OB.unpack(OB.next)], '2730,42,42,10,10,10,2725,2,5,42,5,4,42'],
    ['net', [OB.rays.length, ...OB.rays[0], OB.xor(OB.rays[0])], '21,0,21,63,42'],
    ['centre 7', [...T7, OB.xor(T7), OB.T(7, 7), 7 ^ 42], '45,56,18,7,42,45'],
    ['every centre', [OB.centres, OB.pairs], '64,4096']
  ];
  for (const [name, got, want] of stated) {
    if (fmt(got) !== want) window.FILM_ERRORS.push(`one-bit-of-light ${name}: computed ${fmt(got)}, stated ${want}`);
  }
});
Object.assign(FILM.speed, { bit: 0.012, field: 0.014, fold: 0.012, word: 0.014, net: 0.018, close: 0.02 });

/* ---------- perspective camera, painter's list, shading ---------- */
const norm3 = v => { const n = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / n, v[1] / n, v[2] / n]; };
const LIT = norm3([-0.45, -0.6, 0.66]), HALF = norm3([LIT[0], LIT[1] - 1, LIT[2]]);
/* world x right, y away, z up. View coordinates [right, depth (away), up]. */
function cam3(o) {
  const cy = Math.cos(o.yaw), sy = Math.sin(o.yaw), cp = Math.cos(o.pitch), sp = Math.sin(o.pitch);
  const d = o.dist || 6, s = o.s, X = o.x, Y = o.y;
  const rot = v => { const a = v[0] * cy - v[1] * sy, b = v[0] * sy + v[1] * cy; return [a, b * cp - v[2] * sp, b * sp + v[2] * cp]; };
  const p = v => { const q = rot(v), k = d / (d + q[1]); return [X + s * q[0] * k, Y - s * q[2] * k, q[1], k]; };
  return { rot, p, s, d };
}
let FOG = 1.4, ZL = [];
const fog = z => 1 - 0.5 * clamp((z + FOG) / (2 * FOG));
const zpush = (z, f) => { ZL.push([z, f]); };
function zflush() { ZL.sort((a, b) => b[0] - a[0]); const list = ZL; ZL = []; for (const [, f] of list) f(); ctx.globalAlpha = 1; ctx.setLineDash([]); }
const css = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function shade(rgb, n, amb = 0.34, spec = 0.4, rim = 0.32) {
  const df = Math.max(0, n[0] * LIT[0] + n[1] * LIT[1] + n[2] * LIT[2]);
  const sp = spec * Math.pow(Math.max(0, n[0] * HALF[0] + n[1] * HALF[1] + n[2] * HALF[2]), 28);
  const k = amb + (1 - amb) * df + rim * Math.pow(1 - Math.min(1, Math.abs(n[1])), 2.5);
  return rgb.map(x => Math.min(255, Math.round(x * k + 255 * sp)));
}
function quadPath(q) {
  ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]);
  for (let i = 1; i < q.length; i++) ctx.lineTo(q[i][0], q[i][1]);
  ctx.closePath();
}
/* a shaded bead: a lit sphere sprite per colour */
const ORB = {};
function orbSprite(col) {
  if (ORB[col]) return ORB[col];
  const c = mk(96, 96), g = c.getContext('2d'), gr = g.createRadialGradient(36, 32, 2, 48, 48, 47);
  gr.addColorStop(0, mix(col, '#ffffff', 0.9)); gr.addColorStop(0.24, mix(col, '#ffffff', 0.3));
  gr.addColorStop(0.62, col); gr.addColorStop(0.9, mix(col, '#000000', 0.5)); gr.addColorStop(1, mix(col, '#000000', 0.8));
  g.fillStyle = gr; g.beginPath(); g.arc(48, 48, 47, 0, TAU); g.fill();
  return (ORB[col] = c);
}
const pearlOf = col => (col === C.cyan ? 'c' : col === C.mag ? 'm' : col === C.now ? 'g' : col === C.vio ? 'v' : 'w');
function orb(x, y, r, col, a = 1, glow = 0) {
  if (a <= 0.003 || r <= 0.3) return;
  if (glow > 0) dot(x, y, r * 2.7, pearlOf(col), clamp(a * glow));
  ctx.globalAlpha = a; ctx.drawImage(orbSprite(col), x - r, y - r, 2 * r, 2 * r); ctx.globalAlpha = 1;
}
function seg3(V, A, B, col, al, lw, bias = 0, dash = null) {
  if (al <= 0.003) return;
  const p = V.p(A), q = V.p(B), z = (p[2] + q[2]) / 2 - bias;
  zpush(z, () => {
    ctx.globalAlpha = al * fog(z); ctx.strokeStyle = col; ctx.lineWidth = lw * (p[3] + q[3]) / 2; ctx.lineCap = 'round';
    ctx.setLineDash(dash || []);
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;
  });
}
function path3(V, pts, col, al, lw, bias = 0, dash = null) { for (let i = 0; i + 1 < pts.length; i++) seg3(V, pts[i], pts[i + 1], col, al, lw, bias, dash); }
function orb3(V, P, r, col, al = 1, glow = 0, bias = 0) {
  const p = V.p(P), z = p[2] - bias;
  if (al > 0.003) zpush(z, () => orb(p[0], p[1], r * p[3], col, al * (0.55 + 0.45 * fog(z)), glow));
  return p;
}
const circle3 = (c, r, n = 40, z = 0) => span(n + 1).map(i => [c[0] + r * Math.cos(TAU * i / n), c[1] + r * Math.sin(TAU * i / n), c[2] + z]);
/* a lit torus about z: front faces only, opaque, fogged towards the background */
function torus(V, o) {
  const a = o.a; if (a <= 0.003) return;
  const R = o.R, r = o.r, nu = o.nu || 60, nv = o.nv || 20, u0 = o.u0 || 0;
  const ci = hexrgb(o.inner), co = hexrgb(o.outer), bg = hexrgb(C.bg), gcol = o.grid || C.cyan;
  const pts = new Array((nu + 1) * (nv + 1));
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const uu = u0 + TAU * i / nu, vv = TAU * j / nv, w = R + r * Math.cos(vv);
    pts[j * (nu + 1) + i] = V.p([w * Math.cos(uu), w * Math.sin(uu), r * Math.sin(vv)]);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const um = u0 + TAU * (i + 0.5) / nu, vm = TAU * (j + 0.5) / nv;
    const cu = Math.cos(um), su = Math.sin(um), cv_ = Math.cos(vm), sv_ = Math.sin(vm);
    const n = V.rot([cv_ * cu, cv_ * su, sv_]), cw = V.rot([(R + r * cv_) * cu, (R + r * cv_) * su, r * sv_]);
    if (-n[0] * cw[0] + n[1] * (-V.d - cw[1]) - n[2] * cw[2] < 0) continue;
    const q = [pts[j * (nu + 1) + i], pts[j * (nu + 1) + i + 1], pts[(j + 1) * (nu + 1) + i + 1], pts[(j + 1) * (nu + 1) + i]];
    const z = (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4, t = (cv_ + 1) / 2;
    const s = shade([0, 1, 2].map(k => ci[k] + (co[k] - ci[k]) * t), n, o.amb, o.spec);
    const f = fog(z), c = s.map((x, k) => Math.round(x * f + bg[k] * (1 - f)));
    const gu = i % (o.gu || 4) === 0, gv = j % (o.gv || 5) === 0;
    zpush(z, () => {
      const fill = css(c, 1);
      ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.strokeStyle = fill; ctx.lineWidth = 1;
      quadPath(q); ctx.fill(); ctx.stroke();
      if (gu || gv) {
        ctx.globalAlpha = a * (o.gridA || 0.2) * f; ctx.strokeStyle = gcol; ctx.lineWidth = 1.2; ctx.beginPath();
        if (gu) { ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[3][0], q[3][1]); }
        if (gv) { ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[1][0], q[1][1]); }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    });
  }
}
/* a translucent cone of light opening upwards from apex */
function lightCone(V, apex, rmax, col, a, o = {}) {
  if (a <= 0.003) return;
  const nphi = 36, nr = 6, rgb = hexrgb(col);
  const P = (rr, ph) => [apex[0] + rr * Math.cos(ph), apex[1] + rr * Math.sin(ph), apex[2] + rr];
  for (let j = 0; j < nr; j++) for (let i = 0; i < nphi; i++) {
    const r0 = rmax * j / nr, r1 = rmax * (j + 1) / nr, p0 = TAU * i / nphi, p1 = TAU * (i + 1) / nphi;
    const q = [P(r0, p0), P(r0, p1), P(r1, p1), P(r1, p0)].map(V.p);
    const z = (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4, pm = (p0 + p1) / 2;
    let n = V.rot([Math.cos(pm) * Math.SQRT1_2, Math.sin(pm) * Math.SQRT1_2, -Math.SQRT1_2]);
    if (n[1] > 0) n = n.map(x => -x);
    const c = shade(rgb, n, 0.5, 0.25, 0.4);
    zpush(z, () => { ctx.globalAlpha = a * (o.fill || 0.075) * fog(z); ctx.fillStyle = css(c, 1); quadPath(q); ctx.fill(); ctx.globalAlpha = 1; });
  }
  for (const j of [2, 4, 6]) path3(V, span(nphi + 1).map(i => P(rmax * j / nr, TAU * i / nphi)), col, a * 0.42, 1.5);
  for (let i = 0; i < 12; i++) path3(V, [P(0, 0), P(rmax * 0.5, TAU * i / 12), P(rmax, TAU * i / 12)], col, a * 0.2, 1.2);
}

/* ---------- type ---------- */
function bi(zh, en, x, y, c, a, o = {}) {
  if (a <= 0.003) return;
  const size = o.size || 22, align = o.align || 'center';
  txt(zh, x, y, { size, fam: F.zh, w: 700, align, c, a });
  txt(en, x, y + size * 0.98, { size: Math.round(size * 0.66), fam: F.disp, w: 700, align, c, a: a * 0.82, ls: 1.5 });
}
function modelTag(zh, en, x, y, a) {
  if (a <= 0.003) return;
  const w = tw('MODEL', 18, F.mono, 700, 2) + 22;
  box(x, y - 22, w, 30, C.white, a * 0.85, 1.3);
  txt('MODEL', x + 11, y, { size: 18, fam: F.mono, w: 700, c: C.white, a, ls: 2 });
  txt(zh, x + w + 14, y - 1, { size: 22, fam: F.zh, w: 700, c: C.white, a: a * 0.92 });
  txt(en, x + w + 14, y + 22, { size: 16, fam: F.disp, w: 700, c: C.white, a: a * 0.72, ls: 1 });
}
const eq = (s, x, y, size, c, a, o = {}) => txt(s, x, y, Object.assign({ size, fam: F.math, w: 700, c, a }, o));
/* ticks in [n0, n1] spread over [t0, t1]. s moves during the first `move` of each tick, then rests. */
function stepper(u, t0, t1, n0, n1, move = 0.6) {
  const T = n0 + (n1 - n0) * clamp((u - t0) / Math.max(1e-6, t1 - t0));
  const k = Math.min(n1, Math.floor(T + 1e-9)), f = T - k;
  const s = k + (move >= 1 ? f : ease(clamp(f / move)));
  return { T, s, at: Math.floor(s + 1e-6) };
}
function head2(p, q, col, a, size = 18) {
  if (a <= 0.003) return;
  const an = Math.atan2(q[1] - p[1], q[0] - p[0]);
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(q[0], q[1]);
  ctx.lineTo(q[0] - size * Math.cos(an - 0.42), q[1] - size * Math.sin(an - 0.42));
  ctx.lineTo(q[0] - size * Math.cos(an + 0.42), q[1] - size * Math.sin(an + 0.42));
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function flash(x, y, p, col, r0 = 20, r1 = 110) {
  if (p <= 0 || p >= 1) return;
  ring(x, y, r0 + (r1 - r0) * eo(p), col, 1 - p, 4);
  ring(x, y, r0 + (r1 - r0) * 0.55 * eo(p), C.white, 0.7 * (1 - p), 2);
}

/* ---------- 1 · ONE BIT: two words, the same fifteen updates ---------- */
const TOR = { R: 1, r: 0.34 };
const LANES = span(6).map(j => 0.24 + j * 0.52);             // bits 0..2 = past p (outer side), bits 3..5 = present n
const laneCol = j => (j < 3 ? C.mag : C.cyan);
const tp = (u, v, rr) => { const w = TOR.R + rr * Math.cos(v); return [w * Math.cos(u), w * Math.sin(u), rr * Math.sin(v)]; };
const TONE = {
  litIn: mix(C.vio, C.bg, 0.3), litOut: mix(C.cyan, C.bg, 0.52),
  darkIn: mix(C.vio, C.bg, 0.66), darkOut: mix(C.dim, C.bg, 0.46)
};
const U0 = -Math.PI / 2 - 0.05;                                 // slot 0 near the front at the opening yaw
/* the history ring of one run: slot i of 15 holds the six frame bits of word i, the inner word 42 sits at the hub */
function historyRing(V, run, o) {
  const a = o.a; if (a <= 0.003) return;
  torus(V, { R: TOR.R, r: TOR.r, u0: o.u0, a, inner: o.lit ? TONE.litIn : TONE.darkIn, outer: o.lit ? TONE.litOut : TONE.darkOut,
    grid: o.lit ? C.cyan : C.dim, gridA: o.lit ? 0.26 : 0.16, amb: 0.36, spec: o.lit ? 0.45 : 0.2 });
  for (let j = 0; j < 6; j++) path3(V, span(61).map(i => tp(o.u0 + TAU * i / 60, LANES[j], TOR.r * 1.03)), laneCol(j), a * (o.lit ? 0.5 : 0.2), 2.2, 0.07);
  const seen = Math.min(14, Math.floor(o.tick + 1e-6));
  for (let i = 0; i <= seen; i++) {
    const pop = i === 0 ? 1 : eo(clamp((o.tick - i) * 3)), uu = o.u0 + TAU * i / 15;
    for (let j = 0; j < 6; j++) {
      const on = (run[i] >> j) & 1;
      orb3(V, tp(uu, LANES[j], TOR.r * 1.13), on ? 9.5 * pop : 3.2 * pop, on ? laneCol(j) : C.dim, a * (on ? 1 : 0.6), on ? 0.32 : 0, 0.1);
    }
  }
  if (o.head > 0.003) {
    const uh = o.u0 + TAU * o.tick / 15;
    path3(V, span(33).map(k => tp(uh, TAU * k / 32, TOR.r * 1.34)), C.now, a * o.head * 0.95, 3, 0.05);
    orb3(V, tp(uh, Math.PI / 2, TOR.r * 1.34), 7, C.now, a * o.head, 0.7, 0.05);
  }
  orb3(V, [0, 0, 0], 27, C.vio, a, 0.25 + 0.6 * (o.hub || 0));
}
function wordLabel(x, h, a, o = {}) {
  if (a <= 0.003) return;
  txt(String(h), x, 222, { size: 64, fam: F.disp, w: 700, align: 'center', c: C.white, a, ab: 2 });
  const [p, n, u] = OB.unpack(h), size = 30, ls = 3, gap = 22;
  const parts = [[bits(u, 6), C.vio], [bits(n, 3), C.cyan], [bits(p, 3), C.mag]];
  const ws = parts.map(([s]) => tw(s, size, F.mono, 700, ls)), cw = tw('0', size, F.mono, 700, ls);
  let xx = x - (ws[0] + ws[1] + ws[2] + 2 * gap) / 2;
  parts.forEach(([s, c], i) => {
    if (i === 0 && o.inner > 0) {
      fillBox(xx - 4, 246, ws[0] - ls + 8, 38, rgba(C.vio, 0.22 * o.inner), a);
      txt('42', xx + (ws[0] - ls) / 2, 312, { size: 24, fam: F.disp, w: 700, align: 'center', c: C.vio, a: a * o.inner });
    }
    txt(s, xx, 274, { size, fam: F.mono, w: 700, c, a, ls });
    if (i === 1 && o.bit > 0) fillBox(xx + 2 * cw, 284, cw - ls, 4, C.now, a * o.bit);
    xx += ws[i] + gap;
  });
}
function counter(x, y, changes, updates, a, hi) {
  if (a <= 0.003) return;
  const col = mix(C.white, C.now, hi);
  txt('变化 / 更新', x - 18, y - 8, { size: 20, fam: F.zh, w: 700, align: 'right', c: mix(C.dim, C.now, hi), a });
  txt('CHANGES / UPDATES', x - 18, y + 14, { size: 13, fam: F.mono, w: 700, align: 'right', c: mix(C.dim, C.now, hi), a, ls: 1.5 });
  const sc = String(changes);
  txt(sc, x, y + 14, { size: 54, fam: F.disp, w: 700, c: col, a, ab: hi > 0.5 ? 2 : 0 });
  txt('/ ' + updates, x + tw(sc, 54, F.disp, 700) + 12, y + 14, { size: 28, fam: F.mono, w: 700, c: C.dim, a });
}
SCENES.bit = S => {
  const u = S.u, L0 = lineAt(S, 0);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s + 0.7) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.7);
    dot(W / 2, 470, 210 * (0.6 + 0.4 * p), 'v', ta * 0.18);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 124, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 600, { size: 56, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 10, ab: 2 });
  }
  const a = clamp((u - L0.s + 0.45) / 1.1);
  if (a <= 0) return;
  badge(clamp((u - L0.s) / 0.5) * clamp((S.d - u) / 0.5), 'computed');
  FOG = 1.4;
  const t0 = phraseAt(S, 2, 'fifteen times'), t1 = phraseAt(S, 4, 'comes home') + 0.2, dt = (t1 - t0) / 15;
  const tk = stepper(u, t0, t1, 0, 15, 0.55), n = Math.min(15, tk.at);
  const headA = clamp((u - t0 + 0.4) / 0.4) * (1 - clamp((u - t1 - 1.2) / 0.6) * 0.6);
  const hub = Q(S, 1, 'forty-two', 0.6) * (1 - 0.6 * at(S, 2, 0.8));
  const yaw = -0.45 + 0.028 * (u - L0.s), s = 200 + 10 * ease(clamp((u - L0.s) / 16));
  const camL = cam3({ yaw, pitch: 0.74, s, x: 525, y: 508, dist: 6 });
  const camR = cam3({ yaw, pitch: 0.74, s, x: 1395, y: 508, dist: 6 });
  const home = clamp((u - (t1 - 0.45 * dt)) / 1.1);
  historyRing(camL, OB.still, { a: a * (1 - 0.25 * home), u0: U0, tick: tk.s, lit: false, head: headA, hub });
  zflush();
  historyRing(camR, OB.lit, { a, u0: U0, tick: tk.s, lit: true, head: headA, hub });
  zflush();
  for (const V of [camL, camR]) {
    const c = V.p([0, 0, 0]);
    txt('42', c[0], c[1] + 10, { size: 28, fam: F.disp, w: 700, align: 'center', c: C.white, a });
  }
  if (home > 0) {
    const h0 = camR.p(tp(U0, Math.PI / 2, TOR.r * 1.34));
    flash(h0[0], h0[1], home, C.cyan, 18, 150);
  }
  /* the two words and the one bit that differs */
  const bitHi = Q(S, 0, 'one bit apart', 0.5) * (1 - at(S, 1, 0.8, 0.6));
  const b3 = camR.p(tp(U0, LANES[3], TOR.r * 1.13));
  flash(b3[0], b3[1], clamp((u - phraseAt(S, 0, 'one bit apart')) / 1.3), C.now, 14, 90);
  if (bitHi > 0) ring(b3[0], b3[1], 17, C.now, a * bitHi, 2.5);
  wordLabel(525, OB.still[n], a, { inner: hub, bit: bitHi });
  wordLabel(1395, OB.lit[n], a, { inner: hub, bit: bitHi });
  /* the rule */
  const fa = Q(S, 2, 'one rule', 0.6);
  eq('(p, n, 42)  →  (n, p ⊕ Sn, 42)', W / 2, 200, 32, C.white, fa, { align: 'center' });
  eq('S(x, y, z) = (y, z, x)', W / 2, 240, 22, C.dim, fa, { align: 'center', w: 400 });
  /* legend in the gap */
  const la = a * clamp((u - L0.s - 0.8) / 0.8);
  [[C.mag, '过去', 'past p'], [C.cyan, '现在', 'now n'], [C.vio, '内字 42', 'inner word']].forEach(([c, zh, en], i) => {
    const y = 470 + i * 62;
    orb(882, y - 6, 9, c, la);
    txt(zh, 902, y, { size: 21, fam: F.zh, w: 700, c: C.white, a: la * 0.9 });
    txt(en, 902, y + 21, { size: 14, fam: F.disp, w: 700, c: C.dim, a: la, ls: 1 });
  });
  /* the counts */
  const hiL = Q(S, 3, 'never changes', 0.4) * (1 - at(S, 4, 0.5)), hiR = Q(S, 4, 'every tick', 0.4);
  counter(560, 838, OB.changes(OB.still.slice(0, n + 1)), n, a, hiL);
  counter(1430, 838, OB.changes(OB.lit.slice(0, n + 1)), n, a, hiR);
};

/* ---------- 2 · TWO CLOCKS: a separate four-phase field model beside the wave ---------- */
const fieldVec = q => { const th = -Math.PI / 2 * q; return [[Math.cos(th), Math.sin(th), 0], [-Math.sin(th), Math.cos(th), 0]]; };
function dial(cx, cy, r, n, pos, col, a, o = {}) {
  if (a <= 0.003) return;
  ctx.globalAlpha = a * 0.55; ctx.fillStyle = 'rgba(4,10,24,0.8)'; ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  ring(cx, cy, r, C.dim, a * 0.7, 2);
  for (let i = 0; i < n; i++) {
    const th = -Math.PI / 2 + TAU * i / n, r0 = i === 0 ? r - 24 : r - 12;
    line(cx + r0 * Math.cos(th), cy + r0 * Math.sin(th), cx + r * Math.cos(th), cy + r * Math.sin(th), i === 0 ? C.white : C.dim, a, i === 0 ? 4 : 2);
  }
  const m = ((pos % n) + n) % n, th = -Math.PI / 2 + TAU * m / n, rr = r - 34;
  if (m > 0.01) { ctx.globalAlpha = a * 0.3; ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(cx, cy, rr, -Math.PI / 2, th); ctx.stroke(); ctx.globalAlpha = 1; }
  if (o.gap > 0) {
    ctx.globalAlpha = a * o.gap; ctx.strokeStyle = C.now; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, r + 18, th, -Math.PI / 2 + TAU); ctx.stroke(); ctx.globalAlpha = 1;
    const mid = (th + (-Math.PI / 2 + TAU)) / 2;
    txt('1/4', cx + (r + 52) * Math.cos(mid), cy + (r + 52) * Math.sin(mid) + 10, { size: 32, fam: F.disp, w: 700, align: 'center', c: C.now, a: a * o.gap });
  }
  line(cx, cy, cx + rr * Math.cos(th), cy + rr * Math.sin(th), col, a, 5);
  orb(cx + rr * Math.cos(th), cy + rr * Math.sin(th), 10, col, a, 0.6);
  orb(cx, cy, 7, C.white, a);
}
function fieldTable(x, y, a, rows, cur, fluxHi) {
  if (a <= 0.003) return;
  panel(x, y, 600, 400, a, C.cyan, 'QUARTER TURNS · 四分之一转');
  const cols = [x + 36, x + 100, x + 262, x + 430];
  ['m', 'E', 'B', 'E × B'].forEach((h, i) => eq(h, cols[i], y + 78, 23, C.dim, a));
  for (let m = 0; m < 4; m++) {
    const ra = a * clamp(rows - m + 1), yy = y + 128 + m * 50, hot = cur === m ? 1 : 0;
    if (ra <= 0.003) continue;
    if (hot) fillBox(x + 20, yy - 34, 560, 46, rgba(C.now, 0.14), ra);
    const [E, B] = OB.phases[m];
    eq(String(m), cols[0], yy, 25, hot ? C.now : C.white, ra);
    eq(vec(E), cols[1], yy, 23, C.cyan, ra);
    eq(vec(B), cols[2], yy, 23, C.mag, ra);
    eq(vec(OB.cross3(E, B)), cols[3], yy, 23, mix(C.white, C.vio, fluxHi), ra, { ab: fluxHi > 0.5 ? 1 : 0 });
  }
  const fa = a * fluxHi;
  eq('E·B = E·k = B·k = 0', x + 40, y + 362, 22, C.white, fa, { w: 400 });
  eq('‖E‖² + ‖B‖² = 2', x + 340, y + 362, 22, C.white, fa, { w: 400 });
}
SCENES.field = S => {
  badgeQ(S, [[0, null, 'computed']]);
  FOG = 1.4;
  const u = S.u, L1 = lineAt(S, 1), L3 = lineAt(S, 3), L4 = lineAt(S, 4);
  const a = clamp(u / 0.7);
  const turns = stepper(u, L1.s + 0.15, L1.e + 0.35, 0, 4, 0.55);
  const r1 = stepper(u, L3.s + 0.15, phraseAt(S, 3, 'one quarter short') + 0.1, 0, 15, 0.6);
  const r2 = stepper(u, L3.e + 0.4, phraseAt(S, 4, 'sixty') + 0.15, 15, 60, 1);
  const racing = u >= L3.s + 0.15, fast = u >= L3.e + 0.4;
  const tick = fast ? r2 : r1, q = racing ? 4 + tick.s : turns.s;
  const shift = ease(clamp((u - L3.s + 0.35) / 1.2));
  const V = cam3({ yaw: -0.62 + 0.03 * u, pitch: 0.3, s: 215, x: lerp(800, 590, shift), y: 548, dist: 6 });
  const [E, B] = fieldVec(q), fluxHi = Q(S, 2, 'E cross B', 0.6) * (1 - 0.5 * shift);
  const fa = a * Q(S, 0, 'Fields E and B', 0.7), ka = a * Q(S, 0, 'across a ray', 0.6);
  /* the ray k and the transverse plane */
  path3(V, span(25).map(i => [0, 0, -1.15 + 2.37 * i / 24]), C.vio, ka, 3.5);
  path3(V, circle3([0, 0, 0], 0.9, 48), C.dim, a * 0.45, 1.5);
  for (let m = 0; m < 4; m++) orb3(V, fieldVec(m)[0].map(x => x * 0.9), 4.5, C.dim, a * 0.8);
  /* the field along the ray: at height z the field of an earlier step */
  [[E, C.cyan], [B, C.mag]].forEach(([v, col]) => {
    const at3 = z => { const al = Math.PI / 2 * (z / 0.5), c = Math.cos(al), s = Math.sin(al); return [0.5 * (v[0] * c - v[1] * s), 0.5 * (v[1] * c + v[0] * s), z]; };
    path3(V, span(51).map(i => at3(-1 + 2 * i / 50)), col, fa * 0.75, 2.6);
    for (let i = 0; i <= 20; i++) { const z = -1 + i / 10; if (Math.abs(z) > 0.01) seg3(V, [0, 0, z], at3(z), col, fa * 0.28, 1.4); }
  });
  /* the flux E x B, along +k */
  seg3(V, [0, 0, 0.03], [0, 0, 0.78], C.white, a * (0.25 + 0.7 * fluxHi), 9, 0.02);
  /* the arrows E and B */
  const tipE = E.map(x => x * 0.9), tipB = B.map(x => x * 0.9);
  seg3(V, [0, 0, 0], tipE, C.cyan, fa, 7, 0.01);
  seg3(V, [0, 0, 0], tipB, C.mag, fa, 7, 0.01);
  /* the quarter turn in progress */
  const fr = q - Math.floor(q);
  if (fr > 0.02 && fr < 0.98 && !fast) {
    const q0 = Math.floor(q);
    path3(V, span(13).map(i => fieldVec(q0 + fr * i / 12)[0].map(x => x * 1.02)), C.now, a * 0.9, 4, 0.03);
  }
  orb3(V, [0, 0, 0], 8, C.white, a);
  zflush();
  const o = V.p([0, 0, 0]);
  head2(o, V.p(tipE), C.cyan, fa, 22); head2(o, V.p(tipB), C.mag, fa, 22);
  head2(V.p([0, 0, 1.0]), V.p([0, 0, 1.22]), C.vio, ka, 22);
  const lab = (s, P, c, al, dx = 0, dy = 0) => { const p = V.p(P); txt(s, p[0] + dx, p[1] + dy, { size: 34, fam: F.disp, w: 700, align: 'center', c, a: al }); };
  lab('E', E.map(x => x * 1.12), C.cyan, fa, 0, 12);
  lab('B', B.map(x => x * 1.12), C.mag, fa, 0, 12);
  lab('k', [0, 0, 1.3], C.vio, ka, 0, 0);
  const pf = V.p([0, 0, 0.78]), xa = a * (0.35 + 0.65 * fluxHi), xw = tw('E × B', 26, F.math, 700);
  fillBox(pf[0] + 30, pf[1] - 20, xw + 20, 38, rgba(C.bg, 0.8), xa);
  eq('E × B', pf[0] + 40, pf[1] + 8, 26, C.white, xa);
  modelTag('独立的横波模型', 'a separate transverse model', 150, 812, a * (1 - shift));
  /* the table of the four phases */
  const rest = Math.round(q) % 4, cur = Math.abs(q - Math.round(q)) < 0.06 ? rest : -1;
  fieldTable(1160, 250, a * (1 - shift), turns.s, cur, fluxHi);
  /* two clocks */
  const da = shift;
  if (da > 0.003) {
    const T = racing ? tick.s : 0, gap = clamp((u - phraseAt(S, 3, 'one quarter short')) / 0.4) * (1 - clamp((u - L3.e - 0.2) / 0.4));
    const meetP = clamp((u - phraseAt(S, 4, 'sixty') - 0.15) / 1.2);
    dial(1290, 440, 128, OB.wavePeriod, T, C.cyan, da);
    dial(1640, 440, 128, OB.fieldPeriod, T, C.mag, da, { gap });
    bi('十五拍波', `${OB.wavePeriod}-TICK WAVE`, 1290, 622, C.white, da, { size: 24 });
    bi('四相场', `${OB.fieldPeriod}-PHASE FIELD`, 1640, 622, C.white, da, { size: 24 });
    const shown = racing ? Math.min(OB.meet, tick.at) : 0;
    txt('TICK', 1465, 724, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim, a: da, ls: 3 });
    txt(String(shown), 1465, 786, { size: 62, fam: F.disp, w: 700, align: 'center', c: C.white, a: da, ab: meetP > 0 ? 2 : 0 });
    eq(`${OB.wavePeriod} mod ${OB.fieldPeriod} = ${OB.wavePeriod % OB.fieldPeriod}`, 1465, 838, 26, C.now, da * gap, { align: 'center' });
    eq(`lcm(${OB.wavePeriod}, ${OB.fieldPeriod}) = ${OB.meet}`, 1465, 838, 28, C.white, da * clamp(meetP * 3), { align: 'center' });
    flash(1290, 440, meetP, C.cyan, 60, 200); flash(1640, 440, meetP, C.mag, 60, 200);
  }
};

/* ---------- 3 · FOLDED LIGHT: each leg is null, the endpoints are two ticks apart ---------- */
const EV = { O: [0, 0, 0], M: [1, 0, 1], Rt: [0, 0, 2] };
const photonAt = t => (t <= 1 ? [t, 0, t] : [2 - t, 0, t]);
function intervalPanel(x, y, a, rows, hot) {
  if (a <= 0.003) return;
  panel(x, y, 570, 470, a, C.cyan, 'INTERVALS · 间隔');
  eq('Δτ² = Δt² − Δx²', x + 32, y + 88, 34, C.white, a);
  txt('c = 1', x + 538, y + 86, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.dim, a });
  const list = [
    ['去程', 'out', OB.legs[0], C.cyan], ['回程', 'back', OB.legs[1], C.mag], ['发射 → 返回', 'emission to return', OB.ends, C.now]
  ];
  list.forEach(([zh, en, v, col], i) => {
    const ra = a * rows[i], yy = y + 160 + i * 80;
    if (ra <= 0.003) return;
    if (hot === i) fillBox(x + 18, yy - 36, 534, 70, rgba(col, 0.1), ra);
    bi(zh, en, x + 32, yy - 6, col, ra, { size: 22, align: 'left' });
    eq(vec([v[0], v[1]]), x + 250, yy + 4, 26, C.white, ra);
    eq(`${v[0] * v[0]} − ${v[1] * v[1]} = ${OB.tau2(...v)}`, x + 540, yy + 4, 28, col === C.now ? C.now : C.white, ra, { align: 'right' });
  });
  const ca = a * rows[3];
  if (ca > 0.003) {
    const yy = y + 160 + 3 * 80 + 10;
    line(x + 30, yy - 44, x + 540, yy - 44, C.dim, ca * 0.6, 1);
    bi('光源的钟', 'source clock', x + 32, yy - 6, C.vio, ca, { size: 22, align: 'left' });
    eq(`Δτ = ${Math.sqrt(OB.tau2(...OB.ends))}`, x + 540, yy + 6, 34, C.white, ca, { align: 'right', ab: 2 });
  }
}
SCENES.fold = S => {
  badgeQ(S, [[0, null, 'computed']]);
  FOG = 2.2;
  const u = S.u, L0 = lineAt(S, 0);
  const a = clamp(u / 0.6);
  const V = cam3({ yaw: -0.36 + 0.02 * u, pitch: 0.24, s: 222, x: 610, y: 756, dist: 7 });
  /* photon runs, once to show the path, once to count the source ticks */
  const run1 = clamp((u - L0.s - 0.2) / Math.max(1, L0.e - L0.s + 0.2)) * 2;
  const r2s = phraseAt(S, 2, 'Emission and return'), r2e = phraseAt(S, 2, 'two ticks apart') + 0.6;
  const run2 = clamp((u - r2s) / Math.max(0.8, r2e - r2s)) * 2;
  const second = u >= r2s, tph = second ? run2 : run1;
  const leg1 = Q(S, 1, 'Each leg is null', 0.5), leg2 = Q(S, 1, 'One tick', 0.5);
  const ends = Q(S, 2, 'Emission and return', 0.5), four = Q(S, 2, 'Interval squared four', 0.5);
  const clk = Q(S, 3, 'reads two', 0.5), mass = Q(S, 4, 'does not derive mass', 0.5);
  /* axes, mirror, cones */
  path3(V, [[-0.35, 0, 0], [2.25, 0, 0]], C.dim, a * 0.7, 1.6);
  lightCone(V, EV.O, 1.9, C.cyan, a * (0.55 + 0.45 * leg1), { fill: 0.06 + 0.05 * leg1 });
  lightCone(V, EV.M, 1.15, C.mag, a * leg2 * 0.9, { fill: 0.07 });
  for (let i = 0; i < 6; i++) {
    const z0 = -0.05 + 2.45 * i / 6, z1 = -0.05 + 2.45 * (i + 1) / 6, q = [[1, -0.75, z0], [1, 0.75, z0], [1, 0.75, z1], [1, -0.75, z1]].map(V.p);
    const z = (q[0][2] + q[2][2]) / 2;
    zpush(z, () => { ctx.globalAlpha = a * 0.07; ctx.fillStyle = C.white; quadPath(q); ctx.fill(); ctx.globalAlpha = 1; });
  }
  path3(V, [[1, -0.75, -0.05], [1, -0.75, 2.4], [1, 0.75, 2.4], [1, 0.75, -0.05], [1, -0.75, -0.05]], C.white, a * 0.45, 1.6);
  /* the source's world line and its clock */
  const lit = second ? Math.min(2, Math.floor(run2 + 1e-6)) : -1;
  path3(V, [[0, 0, -0.2], [0, 0, 2.45]], C.vio, a * (0.6 + 0.4 * ends), 2.6, 0, [10, 8]);
  for (let k = 0; k <= 2; k++) {
    const on = k <= lit ? 1 : 0;
    path3(V, circle3([0, 0, k], 0.13, 28), C.vio, a * (0.5 + 0.5 * on), 2.4 + 1.6 * on, 0.02);
  }
  if (ends > 0) seg3(V, [0, 0, 0], [0, 0, 2], C.now, a * ends * 0.85, 4.5, 0.03);
  /* free light, and the folded path */
  path3(V, [EV.O, [2.15, 0, 2.15]], C.cyan, a * 0.9, 3.4, 0.01);
  const fold = [EV.O, EV.M, EV.Rt];
  path3(V, fold, C.mag, a * 0.38, 3, 0.012);
  const trail = tph <= 1 ? [EV.O, photonAt(tph)] : [EV.O, EV.M, photonAt(tph)];
  path3(V, trail, C.mag, a, 4.6, 0.014);
  if (leg1 > 0) path3(V, [EV.O, EV.M], C.cyan, a * leg1 * (1 - 0.6 * ends), 6.5, 0.016);
  if (leg2 > 0) path3(V, [EV.M, EV.Rt], C.mag, a * leg2 * (1 - 0.6 * ends), 6.5, 0.016);
  orb3(V, EV.O, 11, ends > 0.5 ? C.now : C.vio, a, 0.4 * ends, 0.02);
  orb3(V, EV.M, 10, C.mag, a, 0, 0.02);
  orb3(V, EV.Rt, 11, ends > 0.5 ? C.now : C.vio, a * clamp((run1 - 1.8) / 0.2), 0.4 * ends, 0.02);
  if (tph > 0 && tph < 2) orb3(V, photonAt(tph), 12, C.now, a, 1, 0.03);
  zflush();
  /* labels */
  const L = (s, P, c, al, o = {}) => { const p = V.p(P); txt(s, p[0] + (o.dx || 0), p[1] + (o.dy || 0), { size: o.size || 24, fam: o.fam || F.disp, w: 700, align: o.align || 'center', c, a: al }); };
  L('t', [0, 0, 2.55], C.vio, a, { size: 30 });
  L('x', [2.35, 0, 0], C.dim, a, { size: 28, dy: 10 });
  bi('镜子', 'mirror', V.p([1, 0.75, 2.4])[0] + 14, V.p([1, 0.75, 2.4])[1] - 8, C.white, a * 0.85, { size: 20, align: 'left' });
  bi('光源', 'source', V.p([0, 0, -0.2])[0], V.p([0, 0, -0.2])[1] + 34, C.vio, a, { size: 20 });
  for (let k = 0; k <= 2; k++) L(String(k), [0, 0, k], k <= lit ? C.white : C.dim, a, { dx: -34, dy: 9, fam: F.mono, size: 22 });
  L('(1, 1)', [0.5, 0, 0.5], C.cyan, a * leg1, { dx: 58, dy: 10, fam: F.math, size: 24 });
  L('(1, −1)', [0.5, 0, 1.5], C.mag, a * leg2, { dx: 40, dy: -26, fam: F.math, size: 24 });
  L('(2, 0)', [0, 0, 1.5], C.now, a * ends, { dx: -92, dy: 10, fam: F.math, size: 26 });
  if (clk > 0) { const p = V.p(EV.Rt); eq('τ = 2', p[0] - 40, p[1] - 26, 34, C.vio, a * clk, { align: 'right', ab: 2 }); }
  const free = a * clamp((u - L0.s - 1.2) / 0.6);
  const pFree = V.p([2.15, 0, 2.15]);
  bi('自由光', 'free light', pFree[0] - 18, pFree[1] - 26, C.cyan, free, { size: 20, align: 'right' });
  intervalPanel(1210, 236, a * clamp((u - L0.e + 0.2) / 0.6), [Q(S, 1, 'One tick', 0.5), Q(S, 1, 'interval squared zero', 0.5), four, clk],
    four > 0 && clk <= 0 ? 2 : -1);
  modelTag('光钟模型 · 不推出质量', 'a model of a light clock · no mass derived', 1210, 782, a * mass);
};

/* ---------- 4 · ONE WORD: the same twelve bits, cut two ways ---------- */
const RING = { out: 1.0, inn: 0.62, zo: -0.1, zi: 0.22 };
const bitAng = i => (i + 0.5) * TAU / 12;
const ringPt = (i, r, z) => [r * Math.cos(bitAng(i)), r * Math.sin(bitAng(i)), z];
SCENES.word = S => {
  badgeQ(S, [[0, null, 'computed']]);
  FOG = 1.3;
  const u = S.u, a = clamp(u / 0.6);
  const intro = Q(S, 0, 'twelve alternating bits', 0.8);
  const g6 = Q(S, 1, 'Cut in halves', 0.7), g4 = Q(S, 2, 'Cut in thirds', 0.7), rule = Q(S, 3, 'wave rule', 0.6);
  const w6 = g6 * (1 - g4), w4 = g4 * (1 - rule), same = Q(S, 2, 'The same bits', 0.6) * (1 - rule);
  const tf = phraseAt(S, 3, 'steps to'), flip = clamp((u - tf) / 0.45);
  const word = flip >= 0.5 ? OB.next : OB.AAA, changed = OB.AAA ^ OB.next;
  const amber = i => ((changed >> i) & 1 ? clamp((u - tf) / 0.3) * (1 - 0.7 * clamp((u - tf - 1.8) / 0.8)) : 0);
  const V = cam3({ yaw: -Math.PI / 2 + 0.2 * Math.sin(0.25 * u), pitch: 0.95, s: 218, x: 960, y: 594, dist: 6 });
  path3(V, circle3([0, 0, RING.zo], RING.out, 60), C.dim, a * 0.35, 1.4);
  path3(V, circle3([0, 0, RING.zi], RING.inn, 48), C.dim, a * 0.35, 1.4);
  const arc = (i0, i1, r, z) => span(25).map(k => { const an = bitAng(i0) - 0.2 + (bitAng(i1) - bitAng(i0) + 0.4) * k / 24; return [r * Math.cos(an), r * Math.sin(an), z]; });
  for (const [i0, i1] of [[0, 5], [6, 11]]) path3(V, arc(i0, i1, 1.13, RING.zo), C.cyan, a * (0.12 + 0.85 * w6), 6);
  for (const [i0, i1] of [[0, 3], [4, 7], [8, 11]]) path3(V, arc(i0, i1, 0.5, RING.zi), C.mag, a * (0.12 + 0.85 * w4), 5);
  for (let i = 0; i < 12; i++) {
    const on = (word >> i) & 1, am = amber(i), pop = (changed >> i) & 1 ? 1 + 0.5 * Math.sin(Math.PI * flip) : 1;
    seg3(V, ringPt(i, RING.out, RING.zo), ringPt(i, RING.inn, RING.zi), mix(C.white, C.now, am), a * (0.16 + 0.6 * same + 0.5 * am), 2, -0.01);
    orb3(V, ringPt(i, RING.out, RING.zo), (on ? 13 : 6) * pop * (0.4 + 0.6 * intro), mix(on ? C.cyan : C.dim, C.now, am), a * intro, on ? 0.3 : 0, 0.02);
    orb3(V, ringPt(i, RING.inn, RING.zi), (on ? 11 : 5) * pop * (0.4 + 0.6 * intro), mix(on ? C.mag : C.dim, C.now, am), a * intro, on ? 0.3 : 0, 0.02);
  }
  zflush();
  /* group readings on the rings */
  [[2.5, OB.halves[1]], [8.5, OB.halves[0]]].forEach(([i, v]) => {
    const p = V.p(ringPt(i, 1.36, RING.zo));
    txt(String(v), p[0], Math.min(812, p[1] + 14), { size: 48, fam: F.disp, w: 700, align: 'center', c: C.cyan, a: a * w6, ab: 2 });
  });
  [[1.5, OB.thirds[2]], [5.5, OB.thirds[1]], [9.5, OB.thirds[0]]].forEach(([i, v]) => {
    const p = V.p(ringPt(i, 0.3, RING.zi));
    txt(String(v), p[0], p[1] + 12, { size: 38, fam: F.disp, w: 700, align: 'center', c: C.mag, a: a * w4, ab: 1 });
  });
  /* the bit string, regrouped */
  const str = bits(word, 12), pitch = 48, gap = 40, gw = gap * (w6 + 2 * w4);
  const total = 11 * pitch + gw, x0 = W / 2 - total / 2;
  const xs = span(12).map(c => x0 + c * pitch + gap * (w6 * (c >= 6) + w4 * ((c >= 4) + (c >= 8))));
  for (let c = 0; c < 12; c++) {
    const i = 11 - c, on = str[c] === '1', am = amber(i);
    const col = mix(mix(mix(on ? C.white : C.dim, C.cyan, 0.55 * w6), C.mag, 0.55 * w4), C.now, am);
    txt(str[c], xs[c], 236, { size: 56, fam: F.mono, w: 700, align: 'center', c: col, a: a * clamp(intro * 1.4 - c * 0.04), ab: am > 0.5 ? 2 : 0 });
  }
  const mid = (c0, c1) => (xs[c0] + xs[c1]) / 2;
  [[0, 5, OB.halves[0]], [6, 11, OB.halves[1]]].forEach(([c0, c1, v]) => {
    fillBox(xs[c0] - 18, 252, xs[c1] - xs[c0] + 36, 3, C.cyan, a * w6);
    txt(String(v), mid(c0, c1), 302, { size: 38, fam: F.disp, w: 700, align: 'center', c: C.cyan, a: a * w6 });
  });
  [[0, 3, OB.thirds[0]], [4, 7, OB.thirds[1]], [8, 11, OB.thirds[2]]].forEach(([c0, c1, v]) => {
    fillBox(xs[c0] - 18, 252, xs[c1] - xs[c0] + 36, 3, C.mag, a * w4);
    txt(String(v), mid(c0, c1), 302, { size: 38, fam: F.disp, w: 700, align: 'center', c: C.mag, a: a * w4 });
  });
  bi('六位 + 六位', '6 + 6', 260, 236, C.cyan, a * w6, { size: 24, align: 'left' });
  bi('四位 + 四位 + 四位', '4 + 4 + 4', 260, 236, C.mag, a * w4, { size: 24, align: 'left' });
  eq(`0xAAA = ${OB.AAA}`, W / 2, 300, 30, C.white, a * Q(S, 0, '0xAAA', 0.6) * (1 - Math.max(g6, rule)), { align: 'center' });
  const [p0, n0] = OB.unpack(OB.AAA), [p1, n1] = OB.unpack(OB.next);
  eq(`${OB.AAA}  →  ${OB.next}`, W / 2, 304, 36, C.white, a * rule, { align: 'center', ab: flip > 0.5 ? 2 : 0 });
  eq(`(${p0}, ${n0}, 42)  →  (${p1}, ${n1}, 42)`, W / 2, 346, 24, C.dim, a * rule, { align: 'center', w: 400 });
  bi('波动规则', 'wave rule', 260, 236, C.white, a * rule, { size: 24, align: 'left' });
};

/* ---------- 5 · INDRA'S NET: 1 + 21 x 3, and any bead can be the centre ---------- */
const NET = (() => {
  const path = (i, f) => { const an = TAU * i / 21 + 0.5, th = an + 0.36 * f, rr = 0.95 * f; return [rr * Math.cos(th), rr * Math.sin(th), 0.3 * f * Math.sin(3 * an + TAU * f)]; };
  const pos = span(64).map(() => [0, 0, 0]);
  OB.rays.forEach((t, i) => t.forEach((l, j) => { pos[l] = path(i, (j + 1) / 3); }));
  return { path, pos };
})();
const roleCol = l => (l === 42 ? C.white : [C.cyan, C.mag, C.vio][OB.role[l][1]]);
/* bead w sits at local position T_a(w). charts: [a0, a1] and a move progress mv (0..1) between them */
function netBeads(V, a, a0, a1, mv, o = {}) {
  for (let w = 0; w < 64; w++) {
    const l0 = OB.T(a0, w), l1 = OB.T(a1, w), e = ease(clamp((mv - 0.22 * rnd(w, 9)) / 0.78));
    const P0 = NET.pos[l0], P1 = NET.pos[l1], lift = 0.42 * Math.sin(Math.PI * e) * (l0 !== l1 ? 1 : 0);
    const P = [lerp(P0[0], P1[0], e), lerp(P0[1], P1[1], e), lerp(P0[2], P1[2], e) + lift];
    const centre = lerp(l0 === 42 ? 1 : 0, l1 === 42 ? 1 : 0, e);
    let col = mix(roleCol(l0), roleCol(l1), e);
    const hi = o.hi ? o.hi(w, l1) : 0;
    if (hi > 0) col = mix(col, C.now, hi);
    const pulse = o.pulse ? o.pulse(l1) : 0;
    orb3(V, P, (11 + 11 * centre) * (1 + 0.45 * pulse) * (o.grow ? o.grow(w) : 1), centre > 0.5 ? mix(C.now, C.white, 0.2) : col,
      a, 0.25 + 0.6 * Math.max(hi, pulse, centre), 0.02);
  }
}
function netRays(V, a, hiRay) {
  OB.rays.forEach((t, i) => {
    const pts = span(19).map(k => NET.path(i, k / 18)), hot = i === 0 ? hiRay : 0;
    path3(V, pts, hot > 0 ? mix(C.vio, C.now, hot) : C.vio, a * (0.32 + 0.55 * hot), 2 + 2.5 * hot);
  });
}
const netCam = (u, o = {}) => cam3({ yaw: 0.25 + 0.05 * u, pitch: o.pitch || 0.98, s: o.s || 292, x: o.x || 1110, y: o.y || 520, dist: 5.2 });
SCENES.net = S => {
  badgeQ(S, [[0, null, 'computed']]);
  FOG = 1.2;
  const u = S.u, L0 = lineAt(S, 0);
  const a = clamp(u / 0.6);
  const grow = w => { const l = OB.T(42, w); if (l === 42) return clamp((u - 0.2) / 0.5); const [i, j] = OB.role[l]; return eo(clamp((u - L0.s - 0.1 - i * 0.08 - j * 0.12) / 0.4)); };
  const tm = phraseAt(S, 2, 'Every bead moves'), mv = clamp((u - tm + 0.1) / 1.9);
  const r1 = Q(S, 1, 'the ray', 0.5) * (1 - clamp((u - tm + 0.2) / 0.4)), r1x = Q(S, 1, 'XORs to forty-two', 0.5);
  const r2 = Q(S, 3, '45, 56 and 18', 0.5), r2x = Q(S, 3, 'XOR to seven', 0.5);
  const lab = Q(S, 4, 'local label forty-two', 0.5), addr = Q(S, 4, 'address is still seven', 0.5);
  const hiRay = Math.max(r1, r2), moving = Math.sin(Math.PI * mv);
  const V = netCam(u);
  netRays(V, a * clamp((u - L0.s - 0.2) / 1.6) * (1 - 0.85 * moving), hiRay);
  netBeads(V, a, 42, 7, mv, {
    grow: mv > 0 ? null : grow,
    hi: (w, l1) => (OB.rays[0].includes(mv < 0.5 ? OB.T(42, w) : l1) ? hiRay : 0)
  });
  zflush();
  /* labels at the highlighted ray and the centre */
  const chart = mv < 0.5 ? 42 : 7, la = a * (1 - moving);
  OB.rays[0].forEach(l => {
    const p = V.p(NET.pos[l]), w = OB.T(chart, l);
    txt(String(w), p[0] + 18, p[1] - 16, { size: 34, fam: F.disp, w: 700, c: C.now, a: la * hiRay, ab: 1 });
  });
  /* the centre bead carries its address inside; its local label sits in a tag to the right */
  const c = V.p([0, 0, 0]);
  txt(String(chart), c[0], c[1] + 9, { size: 26, fam: F.disp, w: 700, align: 'center', c: C.bg, a: la * clamp((u - L0.s) / 0.6) });
  if (addr > 0) ring(c[0], c[1], 31, C.now, a * addr, 2.5);
  if (lab > 0) {
    const tx = 1478, ty = 452, tw0 = 250;
    ctx.save(); ctx.setLineDash([6, 6]); line(c[0] + 28, c[1] - 8, tx, ty + 32, C.vio, a * lab * 0.8, 2); ctx.restore();
    fillBox(tx, ty, tw0, 64, rgba(C.bg, 0.82), a * lab);
    box(tx, ty, tw0, 64, C.vio, a * lab, 1.5);
    bi('局部标签 42', 'local label 42', tx + 20, ty + 30, C.vio, a * lab, { size: 22, align: 'left' });
  }
  /* the ledger on the left */
  const x = 150;
  eq(`64 = 1 + ${OB.rays.length} × 3`, x, 262, 34, C.white, a * Q(S, 0, 'twenty-one rays', 0.6) * (1 - 0.5 * r1));
  bi('中心', 'center', x, 336, C.dim, a * clamp((u - L0.s) / 0.6), { size: 20, align: 'left' });
  txt(`a = ${chart}`, x + 92, 358, { size: 52, fam: F.disp, w: 700, c: chart === 42 ? C.white : C.now, a: a * clamp((u - L0.s) / 0.6) * (1 - moving), ab: 1 });
  const dimIf = k => 1 - 0.55 * k;
  eq(`${OB.rays[0].join(' ⊕ ')} = ${OB.xor(OB.rays[0])}`, x, 440, 32, C.white, a * r1x * dimIf(Q(S, 2, 'center seven', 0.5)));
  eq(`T₇(w) = w ⊕ ${7 ^ 42}`, x, 510, 32, C.white, a * Q(S, 2, 'XOR with forty-five', 0.5) * dimIf(r2));
  const t7 = OB.rays[0].map(l => OB.T(7, l));
  eq(`${t7.join(' ⊕ ')} = ${OB.xor(t7)}`, x, 580, 32, C.now, a * r2x * dimIf(lab));
  eq(`T₇(7) = ${OB.T(7, 7)}`, x, 666, 38, C.vio, a * lab, { ab: 1 });
  bi('地址仍是 7', 'its address is still 7', x, 716, C.now, a * addr, { size: 22, align: 'left' });
};

/* ---------- close · every point can be the centre ---------- */
SCENES.close = S => {
  const u = S.u, L1 = lineAt(S, 1);
  FOG = 1.2;
  const a = clamp(u / 0.5), tail = clamp((u - L1.e - 0.2) / 1.6);
  const chain = [7, 0, 63, 21, 42], hopT = L1.s + 0.1, hop = 0.85;
  const k = clamp(Math.floor((u - hopT) / hop), 0, chain.length - 2);
  const mv = clamp((u - hopT - k * hop) / (hop * 0.9));
  const a0 = u < hopT ? 7 : chain[k], a1 = u < hopT ? 7 : chain[k + 1];
  const V = netCam(u + (SC.net.end - SC.net.start), { s: lerp(292, 232, ease(tail)), x: lerp(1110, 960, ease(clamp((u - L1.s) / 2.2))), y: lerp(520, 470, ease(tail)) });
  const pulse = l => { if (u < L1.s) return 0; const [i, j] = OB.role[l]; const d = l === 42 ? 0 : 0.28 + j * 0.3 + i * 0.03; const p = clamp((u - L1.s - 0.3 - d) / 0.7); return Math.sin(Math.PI * p); };
  netRays(V, a * 0.8 * (1 - 0.5 * tail), 0);
  netBeads(V, a * (1 - 0.35 * tail), a0, a1, mv, { pulse });
  zflush();
  const c = V.p([0, 0, 0]), cur = mv < 0.5 ? a0 : a1;
  txt(String(cur), c[0], c[1] + 9, { size: 26, fam: F.disp, w: 700, align: 'center', c: C.bg, a: a * (1 - Math.sin(Math.PI * mv)) * (1 - tail) });
  /* what was computed, and what is a model */
  const pa = a * (1 - clamp((u - L1.s + 0.3) / 0.6));
  const x = 150;
  bi('每个中心 a = 0 … 63', 'every center a = 0 … 63', x, 300, C.white, pa, { size: 26, align: 'left' });
  eq('w ⊕ Rₐ(w) ⊕ Rₐ²(w) = a', x, 400, 32, C.white, pa);
  txt(`${OB.pairs} / ${64 * 64}`, x, 472, { size: 54, fam: F.disp, w: 700, c: C.cyan, a: pa, ab: 1 });
  bi('组 (a, w) 全部成立', 'pairs (a, w), all hold', x, 516, C.dim, pa, { size: 20, align: 'left' });
  badge(pa * clamp(u / 0.6), 'computed');
  modelTag('有限模型 · 不是关于真实光的断言', 'a finite model · not a claim about real light', x, 640, a * Q(S, 0, 'finite model', 0.6) * (1 - clamp((u - L1.s + 0.3) / 0.6)));
  /* the last frame */
  const fa = clamp((u - L1.e - 0.6) / 0.9) * clamp((S.d - u) / 1.0);
  txt('每一点都可以是中心', W / 2, 786, { size: 58, fam: F.zh, w: 900, align: 'center', c: C.white, a: fa, ab: 2 });
  txt('EVERY POINT CAN BE THE CENTER', W / 2, 838, { size: 26, fam: F.orb, w: 700, align: 'center', c: C.now, a: fa, ls: 5 });
  const ta = clamp((u - L1.e - 0.8) / 0.9) * clamp((S.d - u) / 1.0);
  txt(`${DATA.book.code} · ${DATA.film.title.toUpperCase()}`, W / 2, 200, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 6 });
  txt(`${DATA.film.title_zh} · ${DATA.book.title.zh}`, W / 2, 240, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.white, a: ta * 0.85 });
};

/* ---------- poster: the history ring of 2696 after fifteen updates ---------- */
FILM.poster = () => {
  const t = 14.2;
  background(t, TL.scenes[0], 0, 6);
  FOG = 1.4;
  const V = cam3({ yaw: -0.2, pitch: 0.7, s: 300, x: 1300, y: 560, dist: 6 });
  historyRing(V, OB.lit, { a: 1, u0: U0, tick: 15, lit: true, head: 1, hub: 1 });
  zflush();
  const c = V.p([0, 0, 0]);
  txt('42', c[0], c[1] + 12, { size: 34, fam: F.disp, w: 700, align: 'center', c: C.white });
  bloom(0.5);
  const x = 150;
  txt(`${DATA.book.code} · FILM`, x, 330, { size: 24, fam: F.mono, w: 700, c: C.cyan, ls: 8 });
  txt(DATA.film.title_zh, x - 6, 470, { size: 118, fam: F.zh, w: 900, c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), x, 556, { size: 50, fam: F.orb, w: 900, c: C.white, ab: 3, ls: 6 });
  txt(`${OB.VOID} · ${OB.changes(OB.still)} / 15`, x, 650, { size: 30, fam: F.mono, w: 700, c: C.dim, ls: 2 });
  txt(`${OB.LIGHT} · ${OB.changes(OB.lit)} / 15`, x, 700, { size: 30, fam: F.mono, w: 700, c: C.cyan, ls: 2 });
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, x, 940, { size: 26, fam: F.zh, w: 700, c: C.white, a: 0.85 });
  hud(t, 426, 0, TL.scenes[0]);
  post(3);
};
