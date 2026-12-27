/* Film · Two Holes in an Octahedron · 八面体上的两个洞 (book omega-math, octahedral mod-2 cochains).
   Scenes for theme/film/engine.js.

   What each scene shows, and where it rests in the chapter:
     corners   the gradient 2313 of the potential 1 at +X (computed here); every face sums to zero because each corner
               is counted twice (the chapter's hand derivation, argued).
     converse  the edge pattern 2405 and its corner numbers +X = −Y = 1 (computed here); thm-om-appd-tripartite-exactness
               (LEAN, zero_curl_iff_gradient); 32 of 4096 (computed here by running through all of them).
     holes     faces 0 and 7 open, 2113 = 1 + 64 + 2048, the six remaining faces, the two routes to −X
               (ex-om-appd-curl-2113, computed here).
     bit       the XY circle meets one lit edge (hand derivation, argued); 64 of 4096 (computed here);
               thm-om-appd-bipyramid, part 4 (LEAN, bipyramid_removed_faces); 32 · 2ᵏ⁻¹ for k = 1, 2, 3 (computed here).
     close     the end card.
   On load, FILM.init recomputes every number on screen by a second route; any disagreement is pushed to
   window.FILM_ERRORS, which stops the render. */
'use strict';

const LEAN_EXACT = 'D5/S3/Combinatorics/BinaryCochains/TripartiteGradient.zero_curl_iff_gradient';
const LEAN_REMOVE = 'D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.bipyramid_removed_faces';

/* ---------------- the octahedron, numbered as in the chapter ---------------- */
const VERTS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const VNAME = ['+X', '−X', '+Y', '−Y', '+Z', '−Z'];
const EDGES = [[0, 2], [1, 2], [1, 3], [0, 3], [2, 4], [3, 4], [3, 5], [2, 5], [0, 4], [1, 4], [1, 5], [0, 5]];
const FACES = [0, 1, 2, 3, 4, 5, 6, 7].map(f => {
  const v = [(f >> 2) & 1, 2 + ((f >> 1) & 1), 4 + (f & 1)];
  return { v, e: EDGES.map((e, i) => i).filter(i => EDGES[i].every(u => v.includes(u))) };
});
const bitAt = (c, e) => (c >> e) & 1;
const curlOf = c => FACES.map(f => f.e.reduce((s, e) => s ^ bitAt(c, e), 0));
const gradOf = phi => EDGES.reduce((c, [u, v], e) => c | ((bitAt(phi, u) ^ bitAt(phi, v)) << e), 0);
const PASS_ALL = [], PASS_SIX = [];
for (let c = 0; c < 4096; c++) {
  const k = curlOf(c);
  if (k.every(v => !v)) PASS_ALL.push(c);
  if (k.every((v, f) => !v || f === 0 || f === 7)) PASS_SIX.push(c);
}
const ONE = 1, GIVEN = 9, CODE = 2113;        // potentials +X, then +X and −Y; the pattern on edges 0, 6, 11

FILM.init.push(() => {
  const check = (ok, m) => { if (!ok) window.FILM_ERRORS.push('two-holes film: ' + m); };
  check((DATA.lean || []).filter(r => r.kind === 'theorem').length === 2, 'two cited theorems');
  check(FACES.map(f => f.e.join()).join(' ') === '0,4,8 0,7,11 3,5,8 3,6,11 1,4,9 1,7,10 2,5,9 2,6,10', 'face table');
  check(EDGES.every((_, e) => FACES.filter(f => f.e.includes(e)).length === 2), 'each edge between two faces');
  const grads = new Set(); for (let p = 0; p < 64; p++) grads.add(gradOf(p));
  check(gradOf(ONE) === 2313 && gradOf(GIVEN) === 2405, 'the two gradients');
  check(grads.size === 32 && PASS_ALL.length === 32 && PASS_ALL.every(c => grads.has(c)), '32 pass, all from corners');
  check(CODE === 1 + 64 + 2048 && curlOf(CODE).join('') === '10000001' && !grads.has(CODE), '2113');
  check(PASS_SIX.length === 64 && PASS_SIX.every(c => grads.has(c) || grads.has(c ^ CODE)), '64 = corners, or 2113 plus corners');
  const lap = c => [0, 1, 2, 3].reduce((s, e) => s ^ bitAt(c, e), 0);
  check(lap(CODE) === 1 && [...grads].every(c => lap(c) === 0), 'the lap');
  for (let S = 1; S < 256; S++) {              // every set of open faces: 32 · 2^(k−1) patterns
    const k = [...S.toString(2)].filter(b => b === '1').length; if (k > 3) continue;
    let n = 0; for (let c = 0; c < 4096; c++) if (curlOf(c).every((v, f) => !v || bitAt(S, f))) n++;
    check(n === 32 * 2 ** (k - 1), `open set ${S}: ${n}`);
  }
});
Object.assign(FILM.speed, { corners: 0.02, converse: 0.014, holes: 0.016, bit: 0.016, close: 0.025 });

/* ======================================================================= */
/*                                  helpers                                  */
/* ======================================================================= */
const fade = S => clamp(S.u / 0.5) * clamp((S.d - S.u) / 0.5);
const minus = n => String(n).replace('-', '−');
/* runs of [text, colour] side by side; o.align 'center' centres the whole run */
function rich(parts, x, y, o = {}) {
  const size = o.size || 30, fam = o.fam || F.math, w = o.w || 700, a = o.a == null ? 1 : o.a;
  let cx = x;
  if (o.align === 'center') cx = x - parts.reduce((s, p) => s + tw(p[0], size, fam, w), 0) / 2;
  for (const [s, col] of parts) { txt(s, cx, y, { size, fam, w, c: col, a }); cx += tw(s, size, fam, w); }
  return cx;
}
/* LEAN ✓ chip and the declaration's short name; only declarations film.json cites get one */
function leanChip(x, y, gid, a, size = 22) {
  if (a <= 0.003) return x;
  const r = leanCite(gid);
  if (!r) return x;
  const head = STR.en.lean || 'LEAN ✓', hs = size * 0.8, wh = tw(head, hs, F.mono, 700, 1) + 18;
  const name = r.name.split('.').slice(-1)[0];
  fillBox(x, y - size, wh, size * 1.35, C.lean, a);
  txt(head, x + 9, y - size * 0.1, { size: hs, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(name, x + wh + 12, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  return x + wh + 12 + tw(name, size, F.mono, 700);
}
/* opening title, during the lead of the first scene */
function title(S, sub) {
  const ta = clamp(S.u / 0.5) * (1 - clamp((S.u - lineAt(S, 0).s + 0.25) / 0.6));
  if (ta <= 0) return;
  const p = clamp(S.u / 1.3);
  txt(`${DATA.book.code} · FILM`, W / 2, 330, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
  txt(DATA.film.title_zh, W / 2, 480, { size: 96, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
  txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 580, { size: 52, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 6, ab: 2 });
  txt(sub, W / 2, 660, { size: 26, fam: F.math, w: 700, align: 'center', c: C.mag, a: ta * 0.9 });
}
/* end card: the book, the theme of the chapter (no chapter number) and the film, then the cited theorems */
function endCard(S, themeZh, themeEn) {
  const a = clamp((S.u - 0.1) / 0.9) * clamp((S.d - S.u) / 1.2), b = DATA.book, f = DATA.film, cx = W / 2;
  if (a <= 0) return;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.3 * a, cx, cy: 300, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 235, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, 325, { size: 72, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(themeZh, cx, 405, { size: 38, fam: F.zh, w: 700, align: 'center', c: C.white, a });
  txt(themeEn, cx, 452, { size: 27, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.85, ls: 1 });
  const p2 = clamp((S.u - 0.9) / 0.8) * a;
  txt(`FILM · ${f.title.toUpperCase()} · ${f.title_zh}`, cx, 535, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.mag, a: p2, ls: 2 });
  leanList(cx, 635, clamp((S.u - 1.6) / 0.8) * a, { align: 'center', size: 21, gap: 46 });
}

/* ---------------- the drawing: the solid (m = 0) opening out into the flat map (m = 1) ---------------- */
const MAP = { x: 590, y: 520, r: 335 };
/* azimuthal equidistant map of the sphere centred on face 0; the rim is the centre of face 7 */
function flat(v) {
  const n = Math.hypot(...v), [x, y, z] = v.map(t => t / n);
  const out = (x + y + z) / Math.sqrt(3), east = (z - y) / Math.SQRT2, north = (2 * x - y - z) / Math.sqrt(6), h = Math.hypot(east, north);
  if (h < 1e-9) return [MAP.x, MAP.y];
  const r = MAP.r * Math.acos(clamp(out, -1, 1)) / Math.PI;
  return [MAP.x + r * east / h, MAP.y + r * north / h];
}
/* the solid seen from the side of face 0, turned by (a, b) */
function solidAt(v, a, b) {
  const p = [(v[2] - v[1]) / Math.SQRT2, (2 * v[0] - v[1] - v[2]) / Math.sqrt(6), -(v[0] + v[1] + v[2]) / Math.sqrt(3)];
  const q = rotX(rotY(p, a), b), s = 330 / (1 + 0.16 * q[2]);
  return [MAP.x + q[0] * s, MAP.y + q[1] * s, q[2]];
}
function edgePoint(e, t, m, ang) {
  const [u, v] = EDGES[e].map(i => VERTS[i]), c = Math.cos(t * Math.PI / 2), s = Math.sin(t * Math.PI / 2);
  const f = m > 0 ? flat(u.map((x, i) => c * x + s * v[i])) : [0, 0];
  if (m >= 1) return f;
  const g = solidAt(u.map((x, i) => (1 - t) * x + t * v[i]), ang * (1 - m), 0.42 * (1 - m));
  return [lerp(g[0], f[0], m), lerp(g[1], f[1], m), g[2] * (1 - m)];
}
/* the outline of one face on the flat map (faces 0 … 6; face 7 is everything outside) */
function faceOutline(f) {
  const v = FACES[f].v, pts = [];
  [[0, 1], [1, 2], [2, 0]].forEach(([i, j]) => {
    for (let k = 0; k < 16; k++) { const t = k / 16 * Math.PI / 2; pts.push(flat(VERTS[v[i]].map((x, n) => Math.cos(t) * x + Math.sin(t) * VERTS[v[j]][n]))); }
  });
  return pts;
}
const tracePts = pts => { pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
const OUTER = FACES[7].v;
function faceFill(f, col, a, hatch = false) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.beginPath();
  if (f === 7) { ctx.arc(MAP.x, MAP.y, MAP.r, 0, TAU); tracePts(faceOutline(7)); } else tracePts(faceOutline(f));
  if (!hatch) { ctx.fillStyle = col; ctx.fill('evenodd'); ctx.restore(); return; }
  ctx.clip('evenodd'); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  for (let k = -MAP.r * 2; k < MAP.r * 2; k += 22) { ctx.moveTo(MAP.x + k - MAP.r, MAP.y - MAP.r); ctx.lineTo(MAP.x + k + MAP.r, MAP.y + MAP.r); }
  ctx.stroke(); ctx.restore();
}
function faceSpot(f) {
  if (f === 7) return [MAP.x, MAP.y - 0.87 * MAP.r];
  const s = [f & 4 ? -1 : 1, f & 2 ? -1 : 1, f & 1 ? -1 : 1], [x, y] = flat(s), k = [1, 2, 4].includes(f) ? 1.12 : 1;
  return [MAP.x + k * (x - MAP.x), MAP.y + k * (y - MAP.y)];
}
/* o: m morph, ang turn, on(e) 0…1 how lit an edge is, num edge numbers, phi(v) text or null, tone(v), sum(f) 0…1, cochain, open, ringEdges */
function octa(a, o = {}) {
  if (a <= 0.003) return;
  const m = o.m == null ? 1 : o.m, c = o.cochain || 0, sums = curlOf(c), open = o.open || 0;
  if (m >= 1) {
    ring(MAP.x, MAP.y, MAP.r, C.dim, a * 0.8, 1.5);
    [0, 7].forEach(f => faceFill(f, C.dim, a * open * 0.55, true));
    FACES.forEach((_, f) => { if (sums[f]) faceFill(f, C.mag, a * (o.sum ? o.sum(f) : 0) * 0.2); });
    if (o.face != null) faceFill(o.face, C.now, a * 0.2);
  } else ring(MAP.x, MAP.y, MAP.r, C.dim, a * 0.8 * clamp(m * 2 - 1), 1.5);
  EDGES.forEach((_, e) => {
    const lit = o.on ? o.on(e) : 0, N = m > 0 ? 24 : 1, P = [];
    for (let k = 0; k <= N; k++) P.push(edgePoint(e, k / N, m, o.ang || 0));
    const depth = m < 1 ? clamp(0.75 - 0.45 * ((P[0][2] || 0) + (P[N][2] || 0)) / 2, 0.25, 1) : 1;
    const path = (col, al, lw) => curve(t => P[Math.round(t * N)], N, col, al, lw);
    path(C.dim, a * depth, 2.2);
    if (o.lap) if (e < 4) path(C.now, a * o.lap * 0.45, 20);
    if (lit > 0) path(C.cyan, a * lit * depth, 8);
    if (o.num && lit > 0) {
      const [x, y] = P[N / 2];
      ctx.globalAlpha = a * lit; ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(x, y, 21, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
      ring(x, y, 21, C.cyan, a * lit, 2.5);
      txt(String(e), x, y + 9, { size: 25, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: a * lit });
    }
  });
  if (m >= 1 && o.sum) FACES.forEach((_, f) => {
    const [x, y] = faceSpot(f), sa = a * o.sum(f);
    txt(String(sums[f]), x, y + 13, { size: 38, fam: F.mono, w: 700, align: 'center', c: sums[f] ? C.mag : C.white, a: sa });
  });
  VERTS.forEach((v, i) => {
    const e = EDGES.findIndex(q => q.includes(i)), [x, y] = edgePoint(e, EDGES[e][0] === i ? 0 : 1, m, o.ang || 0);
    const val = o.phi ? o.phi(i) : null, tone = (o.tone && o.tone(i)) || C.white, w = val == null ? 62 : 90 + 22 * val.length;
    box(x - w / 2, y - 22, w, 44, tone, a, 2, rgba(C.bg, 0.96));
    if (val == null) txt(VNAME[i], x, y + 10, { size: 27, fam: F.math, w: 700, align: 'center', c: tone, a });
    else rich([[VNAME[i] + ' ', C.dim], [val, tone]], x, y + 10, { size: 27, align: 'center', a });
  });
}
/* the 4096 edge patterns as a 64 × 64 field; the ones that pass are lit */
function field(x, y, cell, a, list, p, col) {
  if (a <= 0.003) return;
  box(x - 8, y - 8, 64 * cell + 16, 64 * cell + 16, C.dim, a * 0.8, 1.2);
  ctx.globalAlpha = a * 0.3; ctx.fillStyle = C.dim;
  for (let c = 0; c < 4096; c++) ctx.fillRect(x + (c & 63) * cell + 1, y + (c >> 6) * cell + 1, cell - 3, cell - 3);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  list.slice(0, Math.round(list.length * p)).forEach(c => ctx.fillRect(x + (c & 63) * cell - 1, y + (c >> 6) * cell - 1, cell + 2, cell + 2));
  ctx.globalAlpha = 1;
}
const X0 = 1050, PW = 720;

/* ======================================================================= */
/*                          scene 1 · CORNERS TO EDGES                       */
/* ======================================================================= */
SCENES.corners = S => {
  title(S, '2113 = 2⁰ + 2⁶ + 2¹¹');
  const a = clamp((S.u - lineAt(S, 0).s + 0.2) / 0.6) * clamp((S.d - S.u) / 0.5);
  if (a <= 0) return;
  if (S.u > lineAt(S, 2).s - 0.3) {
    const k = S.u >= lineAt(S, 3).s, st = k ? lineAt(S, 3).s : lineAt(S, 2).s - 0.3;
    badge(clamp((S.u - st) / 0.5) * clamp((S.d - S.u) / 0.5), k ? 'argued' : 'computed');
  }
  const m = ease(Q(S, 0, 'Flatten it', 2.4)), v1 = at(S, 1, 0.5), lit = Q(S, 2, 'lights the four', 0.8), one = Q(S, 2, 'at plus X', 0.4);
  const sweep = Math.floor((S.u - phraseAt(S, 3, 'go round') - 0.2) / 0.55), face = S.u > phraseAt(S, 3, 'go round') && sweep >= 0 && sweep < 8 ? sweep : null;
  octa(a, {
    m, ang: -0.55 + 0.16 * (S.u - lineAt(S, 0).s), cochain: gradOf(ONE), on: e => (bitAt(gradOf(ONE), e) ? lit : 0), num: true, face,
    phi: v1 > 0.5 ? i => (i === 0 && one > 0.5 ? '1' : '0') : null, tone: i => (i === 0 && one > 0.5 ? C.now : C.white),
    sum: f => (sweep >= f ? 1 : 0)
  });
  /* right: the counts, the rule, one face written out */
  [['6', 'corners · 顶点', 'six corners'], ['12', 'edges · 棱', 'twelve edges'], ['8', 'faces · 面', 'eight faces']].forEach(([n, s, ph], i) => {
    const ka = a * Q(S, 0, ph, 0.4) * (1 - at(S, 1, 0.5, -0.4));
    txt(n, 1230, 330 + i * 150, { size: 96, fam: F.orb, w: 900, align: 'right', c: C.white, a: ka });
    txt(s, 1270, 325 + i * 150, { size: 40, fam: F.zh, w: 700, c: C.cyan, a: ka });
  });
  const ra = a * at(S, 1, 0.6);
  panel(X0, 210, PW, 280, ra, C.cyan, 'EDGE = DO THE ENDS DIFFER? · 两端不同吗');
  [['0', '0', '0'], ['0', '1', '1'], ['1', '1', '0']].forEach(([p, q, r], i) => {
    const ka = a * at(S, 1, 0.4, 1.8 + 0.9 * i), y = 300 + i * 68, on = r === '1';
    chip(1130, y, 64, 50, p, C.white, ka, 30); chip(1430, y, 64, 50, q, C.white, ka, 30);
    line(1164, y, 1396, y, on ? C.cyan : C.dim, ka, on ? 8 : 2.5);
    txt(r, 1620, y + 14, { size: 44, fam: F.mono, w: 700, align: 'center', c: on ? C.cyan : C.dim, a: ka });
  });
  const fa = a * at(S, 3, 0.6);
  panel(X0, 520, PW, 330, fa, C.mag, 'ONE LAP OF A FACE · 绕一个面');
  rich([['(', C.dim], ['a', C.cyan], ['+', C.dim], ['b', C.mag], [') + (', C.dim], ['b', C.mag], ['+', C.dim], ['c', C.white], [') + (', C.dim], ['a', C.cyan], ['+', C.dim], ['c', C.white], [')', C.dim]], X0 + PW / 2, 630, { size: 46, align: 'center', a: fa });
  rich([['= 2', C.dim], ['a', C.cyan], [' + 2', C.dim], ['b', C.mag], [' + 2', C.dim], ['c', C.white], ['  →  even · 偶数', C.white]], X0 + PW / 2, 710, { size: 42, align: 'center', a: a * Q(S, 3, 'each corner', 0.5) });
  txt('number on a face: 0 even, 1 odd · 面上的数：0 偶，1 奇', X0 + PW / 2, 800, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.dim, a: a * Q(S, 3, 'always even', 0.5) });
};

/* ======================================================================= */
/*                         scene 2 · EVEN ON EVERY FACE                      */
/* ======================================================================= */
SCENES.converse = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean checks', 'lean'], [2, null, 'computed']]);
  const c = gradOf(GIVEN), found = Q(S, 1, 'yes, always', 0.4) > 0.5;
  octa(a, {
    cochain: c, on: e => bitAt(c, e), num: true, sum: () => Q(S, 0, 'every face', 0.6),
    phi: found ? i => String(bitAt(GIVEN, i)) : S.u > phraseAt(S, 0, 'Did they') ? () => '?' : null,
    tone: i => (found && bitAt(GIVEN, i) ? C.now : C.white)
  });
  const la = a * at(S, 1, 0.6);
  panel(X0, 190, PW, 265, la, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(X0 + 28, 262, LEAN_EXACT, la, 24);
  rich([['curl f = 0 on every face', C.white], ['  ⟺  ', C.lean], ['f = grad φ', C.white]], X0 + 28, 330, { size: 31, a: la });
  txt('每个面都是偶数  ⟺  来自顶点数 φ', X0 + 28, 382, { size: 30, fam: F.zh, w: 700, c: C.white, a: la });
  txt('any three non-empty groups, mod 2 · 任意三组非空顶点，模 2', X0 + 28, 430, { size: 20, fam: F.zh, w: 700, c: C.dim, a: la });
  const fa = a * at(S, 2, 0.6);
  field(X0 + 28, 490, 6, fa, PASS_ALL, Q(S, 2, 'thirty-two', 0.8), C.now);
  txt('4096', 1500, 600, { size: 62, fam: F.orb, w: 900, c: C.dim, a: fa });
  txt('edge patterns · 种棱值', 1500, 642, { size: 24, fam: F.zh, w: 700, c: C.dim, a: fa });
  const pa = a * Q(S, 2, 'thirty-two', 0.5);
  txt('32', 1500, 760, { size: 84, fam: F.orb, w: 900, c: C.now, a: pa });
  txt('pass · 种通过', 1500, 804, { size: 28, fam: F.zh, w: 700, c: C.now, a: pa });
};

/* ======================================================================= */
/*                           scene 3 · OPEN TWO FACES                        */
/* ======================================================================= */
SCENES.holes = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  const T = { 0: 'edges zero', 6: 'six and', 11: 'eleven' }, on = e => (e in T ? Q(S, 1, T[e], 0.4) : 0);
  const phiT = [phraseAt(S, 3, 'plus X is'), phraseAt(S, 4, 'the two routes'), phraseAt(S, 3, 'plus Y must'), phraseAt(S, 3, 'minus Y must')], phi = ['0', '1≠0', '1', '0'];
  const clash = S.u > phiT[1], route = (e, k) => Q(S, 4, k, 0.4);
  const six = [1, 2, 3, 4, 5, 6];
  octa(a, {
    cochain: CODE, on, num: true, open: Q(S, 0, 'open two', 0.8), sum: f => (six.includes(f) ? clamp((S.u - lineAt(S, 2).s - 0.25 * six.indexOf(f)) / 0.3) : 0),
    phi: i => (i < 4 && S.u > phiT[i] ? phi[i] : null), tone: i => (i === 1 && clash ? C.mag : i < 4 && S.u > phiT[i] ? C.now : C.white)
  });
  const oa = a * Q(S, 0, 'open two', 0.6);
  txt('open', faceSpot(0)[0] + 16, faceSpot(0)[1] - 6, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.white, a: oa });
  txt('开', faceSpot(0)[0] + 16, faceSpot(0)[1] + 22, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.white, a: oa });
  txt('open · 开', faceSpot(7)[0], faceSpot(7)[1] + 9, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: oa });
  /* the code */
  const ca = a * at(S, 1, 0.6);
  panel(X0, 190, PW, 190, ca, C.cyan, 'BINARY CODE · 二进制编码');
  rich([['2⁰ + 2⁶ + 2¹¹ = 1 + 64 + 2048', C.white]], X0 + 28, 272, { size: 34, a: ca });
  txt('= 2113', X0 + 28, 345, { size: 58, fam: F.orb, w: 900, c: C.cyan, a: a * Q(S, 1, 'two thousand', 0.5) });
  /* the six faces */
  const sa = a * at(S, 2, 0.6);
  panel(X0, 405, PW, 150, sa, C.mag, 'THE SIX FACES LEFT · 剩下的六个面');
  six.forEach((f, i) => {
    const vals = FACES[f].e.map(e => bitAt(CODE, e)), x = X0 + 75 + i * 114, ka = a * clamp((S.u - lineAt(S, 2).s - 0.25 * i) / 0.3);
    txt(vals.join('+'), x, 485, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a: ka });
    txt('even · 偶', x, 528, { size: 20, fam: F.zh, w: 700, align: 'center', c: C.dim, a: ka });
  });
  /* the two routes */
  const pa = a * at(S, 3, 0.6);
  panel(X0, 580, PW, 285, pa, C.now, 'LOOK FOR CORNER NUMBERS · 找顶点数');
  const row = (y, v, w, e2, r, k0, k1) => {
    txt('+X = 0', X0 + 28, y, { size: 32, fam: F.math, w: 700, c: C.white, a: pa });
    arrow(X0 + 160, y - 11, X0 + 262, y - 11, v ? C.cyan : C.dim, k0, v ? 6 : 2.5);
    txt(`${w} = ${v}`, X0 + 280, y, { size: 32, fam: F.math, w: 700, c: C.now, a: k0 });
    arrow(X0 + 415, y - 11, X0 + 517, y - 11, C.dim, k1, 2.5);
    txt(`−X = ${r}`, X0 + 535, y, { size: 32, fam: F.math, w: 700, c: C.mag, a: k1 });
    txt(`edge ${e2} · 棱 ${e2}: 0`, X0 + 466, y - 32, { size: 18, fam: F.zh, w: 700, align: 'center', c: C.dim, a: k1 });
  };
  row(670, 1, '+Y', 1, 1, a * Q(S, 3, 'plus Y must', 0.4), a * route(1, 'one demands'));
  row(760, 0, '−Y', 2, 0, a * Q(S, 3, 'minus Y must', 0.4), a * route(2, 'the other a zero'));
  txt('1 ≠ 0:  no corner numbers · 没有这样的顶点数', X0 + PW / 2, 832, { size: 28, fam: F.zh, w: 900, align: 'center', c: C.mag, a: a * Q(S, 4, 'No corner numbers', 0.4) });
};

/* ======================================================================= */
/*                             scene 4 · ONE BIT MORE                        */
/* ======================================================================= */
SCENES.bit = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'argued'], [2, null, 'computed'], [3, 'Lean checks', 'lean'], [4, null, 'computed']]);
  octa(a, { cochain: CODE, on: e => bitAt(CODE, e), num: true, open: 1, lap: Q(S, 0, 'One lap', 0.8), sum: f => (f === 0 || f === 7 ? 0 : 1) });
  const la = a * Q(S, 0, 'One lap', 0.6);
  panel(X0, 190, PW, 165, la, C.now, 'ONE LAP: EDGES 0, 1, 2, 3 · 绕腰一圈');
  rich([['2113:   1 + 0 + 0 + 0', C.white], ['   odd · 奇', C.mag]], X0 + 28, 272, { size: 34, a: a * Q(S, 0, 'it meets one', 0.5) });
  rich([['corner numbers · 顶点数:', C.white], ['   even · 偶', C.cyan]], X0 + 28, 328, { size: 30, fam: F.zh, a: a * Q(S, 1, 'corner numbers', 0.5) });
  const fa = a * at(S, 2, 0.6);
  field(X0 + 28, 390, 4.5, fa, PASS_SIX, Q(S, 2, 'sixty-four', 0.8), C.now);
  txt('64', 1400, 480, { size: 78, fam: F.orb, w: 900, c: C.now, a: a * Q(S, 2, 'sixty-four', 0.5) });
  txt('= 2 × 32', 1540, 478, { size: 40, fam: F.mono, w: 700, c: C.white, a: a * Q(S, 2, 'Twice as many', 0.5) });
  /* the count for one, two, three open faces */
  const ta = a * at(S, 4, 0.6);
  [['open · 开', 'pass · 通过'], ['1', '32'], ['2', '64'], ['3', '128']].forEach(([k, n], i) => {
    const y = 540 + i * 42, col = i === 2 ? C.now : i ? C.white : C.dim;
    txt(k, 1470, y, { size: i ? 32 : 23, fam: i ? F.mono : F.zh, w: 700, align: 'center', c: col, a: ta });
    txt(n, 1660, y, { size: i ? 32 : 23, fam: i ? F.mono : F.zh, w: 700, align: 'center', c: col, a: ta });
  });
  const ga = a * at(S, 3, 0.6);
  panel(X0, 700, PW, 180, ga, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(X0 + 28, 768, LEAN_REMOVE, ga, 22);
  txt('八面体 n = 4', X0 + PW - 24, 860, { size: 21, fam: F.zh, w: 700, align: 'right', c: C.dim, a: ga });
  txt('S open, f₀ ∈ S:  Z(S) / im grad ≅ A^(S ∖ {f₀})', X0 + 28, 815, { size: 25, fam: F.math, w: 700, c: C.white, a: ga });
  rich([['A = 𝔽₂, |S| = k:', C.dim], ['   k − 1 bits · 比特', C.lean]], X0 + 28, 860, { size: 28, fam: F.zh, a: a * Q(S, 3, 'exactly k minus one', 0.5) });
};

/* ======================================================================= */
/*                                 scene 5 · LEDGER                          */
/* ======================================================================= */
SCENES.close = S => endCard(S, '有理圆群与八面体模 2 上链复形', 'The Rational Circle Group and the Octahedral Mod-2 Cochain Complex');

/* ======================================================================= */
/*                                   poster                                  */
/* ======================================================================= */
FILM.poster = () => {
  const sc = TL.scenes[2], t = sc.start + 20;
  background(t, sc, 2, 8);
  octa(1, { cochain: CODE, on: e => bitAt(CODE, e), num: true, open: 1, sum: f => (f === 0 || f === 7 ? 0 : 1) });
  const x = 1400;
  txt(DATA.film.title_zh, x, 330, { size: 92, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt('TWO HOLES', x, 430, { size: 60, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 2, ls: 6 });
  txt('IN AN OCTAHEDRON', x, 495, { size: 40, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 2, ls: 5 });
  txt('2113', x, 650, { size: 120, fam: F.orb, w: 900, align: 'center', c: C.now, ab: 2 });
  txt('six faces even, no corner numbers', x, 715, { size: 30, fam: F.disp, w: 700, align: 'center', c: C.white });
  txt('六个面都是偶数，却不来自顶点', x, 762, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white });
  bloom(0.5);
  txt(`${DATA.book.code} · FILM`, x, 870, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  hud(t, Math.round(t * 30), 2, sc);
  post(0);
};
