/* Film · Twice Is the Same as Once · 做两遍等于做一遍 (book omega-math, secs sec-om-appd-assertion-as-operation and
   sec-om-appd-axis-idempotents). Scenes for theme/film/engine.js.

   What each scene shows, and where it rests (all in those two sections of the book):
     floor     the opening picture: pressing points to a floor. An illustration, no claim beyond the picture.
     three     x → 0·x + 2, x → 1·x + 1, x → 2·x + 0 on the four-element field, run twice (computed here).
     sixteen   the square (a·a, a·b + b), the two tests and the table of sixteen maps (computed here); the number in a
               cell counts the points that the second pass still moves, as on the card second-pass.
     lean      thm-om-appd-idempotent-classification (LEAN, idempotent_iff and keep_or_pin_iff), then the book's
               example 3x + 2 modulo 6 (computed here).
     count     5³ = 125 and the ranks 64, 48, 12, 1 (computed here); part 2 of thm-om-appd-idempotent-count (LEAN,
               total_count_iff).
     close     the end card with the cited theorems.
   On load, FILM.init recomputes every number on screen by enumeration; any disagreement is pushed to
   window.FILM_ERRORS, which stops the render. */
'use strict';

const TW = 'D5/S3/Algebra/AxisAffineMaps/';
const TW_LEAN = { test: TW + 'IdempotentCriterion.idempotent_iff', keep: TW + 'IdempotentCriterion.keep_or_pin_iff', count: TW + 'IdempotentCounts.total_count_iff' };

/* ---------------- the four numbers: exact arithmetic (all numbers on screen come from here) ---------------- */
const mul4 = (x, y) => (x && y ? ((x - 1 + y - 1) % 3) + 1 : 0);   // 1, 2, 3 are the powers 0, 1, 2 of 2
const f4 = (a, b, x) => mul4(a, x) ^ b;
const Q4 = [0, 1, 2, 3];
const still = (a, b) => new Set(Q4.map(x => f4(a, b, x)).filter(y => f4(a, b, y) !== y)).size; // points the second pass moves
const passes = (a, b) => mul4(a, a) === a && mul4(a, b) === 0;
const FIVE = []; for (const a of Q4) for (const b of Q4) if (passes(a, b)) FIVE.push([a, b]);
/* the five choices on one axis, keep first */
const CHOICE = [[1, 0], [0, 0], [0, 1], [0, 2], [0, 3]], CH_NAME = ['keep', '→0', '→1', '→2', '→3'];
const RANK = [0, 0, 0, 0];
for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) for (let k = 0; k < 5; k++) RANK[[i, j, k].filter(c => c === 0).length]++;

FILM.init.push(() => {
  const check = (ok, m) => { if (!ok) window.FILM_ERRORS.push('twice-is-the-same-as-once film: ' + m); };
  const lean = DATA.lean || [];
  check(lean.length === 3, `film.json cites ${lean.length} declarations, expected 3`);
  for (const gid of Object.values(TW_LEAN)) { const r = leanCite(gid); check(r && r.kind === 'theorem', `${gid} is not a cited theorem`); }
  /* the product again, as polynomials in w over the two-element field with w² = w + 1 */
  const poly = (x, y) => { let r = 0; for (let k = 0; k < 2; k++) if ((y >> k) & 1) r ^= x << k; return r & 4 ? r ^ 7 : r; };
  const g = (a, b, x) => poly(a, x) ^ b;
  for (const a of Q4) for (const b of Q4) {
    check(poly(a, b) === mul4(a, b), `product ${a} · ${b}`);
    const same = Q4.every(x => g(a, b, g(a, b, x)) === g(a, b, x));
    check(same === passes(a, b) && same === (still(a, b) === 0), `map ${a}, ${b}`);
    check(same === CHOICE.some(c => c[0] === a && c[1] === b), `keep or pin ${a}, ${b}`);
    for (const x of Q4) check(g(a, b, g(a, b, x)) === (poly(poly(a, a), x) ^ poly(a, b) ^ b), `square of ${a}, ${b}`);
  }
  check(FIVE.length === 5 && still(0, 2) === 0 && still(1, 1) === 4 && still(2, 0) === 3, 'five of sixteen, three trials');
  /* all 4096 words: idempotent ones, sorted by the number of kept axes */
  const by = [0, 0, 0, 0];
  for (let H = 0; H < 4096; H++) {
    let ok = true, r = 0;
    for (let k = 0; k < 6; k += 2) { const a = (H >> (6 + k)) & 3, b = (H >> k) & 3; ok = ok && poly(a, a) === a && poly(a, b) === 0; r += a ? 1 : 0; }
    if (ok) by[r]++;
  }
  check(by.join() === '64,48,12,1' && RANK.join() === by.join() && by.reduce((s, v) => s + v) === 125 && 5 ** 3 === 125, 'ranks and 125');
  const six = [0, 1, 2, 3, 4, 5].map(x => (3 * x + 2) % 6);
  check(six.join() === '2,5,2,5,2,5' && six.every(y => (3 * y + 2) % 6 === y) && 9 % 6 === 3, '3x + 2 modulo 6');
});
Object.assign(FILM.speed, { floor: 0.02, three: 0.014, sixteen: 0.014, lean: 0.012, count: 0.016, close: 0.025 });

/* ---------------- helpers ---------------- */
const fade = S => clamp(S.u / 0.5) * clamp((S.d - S.u) / 0.5);
const zhen = (s, x, y, o = {}) => txt(s, x, y, Object.assign({ size: 24, fam: F.zh, w: 700, c: C.dim }, o));
function rich(parts, x, y, o = {}) {
  const size = o.size || 30, fam = o.fam || F.math, w = o.w || 700, a = o.a == null ? 1 : o.a;
  let cx = x;
  if (o.align === 'center') cx = x - parts.reduce((s, p) => s + tw(p[0], size, fam, w), 0) / 2;
  for (const [s, col] of parts) { txt(s, cx, y, { size, fam, w, c: col, a }); cx += tw(s, size, fam, w); }
  return cx;
}
function leanChip(x, y, gid, a, size = 20) {
  const r = leanCite(gid);
  if (a <= 0.003 || !r) return;
  const head = STR.en.lean || 'LEAN ✓', hs = size * 0.8, wh = tw(head, hs, F.mono, 700, 1) + 18;
  fillBox(x, y - size, wh, size * 1.35, C.lean, a);
  txt(head, x + 9, y - size * 0.1, { size: hs, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short || r.name.split('.').pop(), x + wh + 12, y, { size, fam: F.mono, w: 700, c: C.lean, a });
}
function title(S) {
  const u = S.u, L0 = lineAt(S, 0), ta = clamp(u / 0.5) * (1 - clamp((u - L0.s + 0.25) / 0.6));
  if (ta <= 0) return;
  const p = clamp(u / 1.3);
  txt(`${DATA.book.code} · FILM`, W / 2, 330, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
  txt(DATA.film.title_zh, W / 2, 480, { size: 92, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
  txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 580, { size: 46, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 5, ab: 2 });
}

/* ---------------- scene 1 · THE FLOOR ---------------- */
const DROPS = [[330, 330], [520, 470], [700, 270], [880, 700], [1080, 400], [1270, 540], [1450, 300], [1610, 450]], FLOOR = 700;
SCENES.floor = S => {
  title(S);
  const a = clamp((S.u - lineAt(S, 0).s + 0.3) / 0.6) * clamp((S.d - S.u) / 0.5);
  if (a <= 0) return;
  const p1 = ei(Q(S, 0, 'down to the floor', 0.9)), p2 = Q(S, 0, 'Press them again', 1.4);
  line(200, FLOOR + 16, 1720, FLOOR + 16, C.cyan, a, 4);
  for (let i = 0; i < 38; i++) line(210 + i * 40, FLOOR + 40, 230 + i * 40, FLOOR + 18, C.cyan, a * 0.35, 1.5);
  zhen('floor · 地板', 1720, FLOOR + 74, { align: 'right', c: C.cyan, a });
  DROPS.forEach(([x, y]) => {
    if (y < FLOOR) { dashed(x, y, x, FLOOR, C.dim, a * 0.6, 1.5); ring(x, y, 11, C.dim, a * 0.7, 2); }
    dot(x, lerp(y, FLOOR, p1), 26, 'c', a);
  });
  /* the press, a plate that comes down once and then again */
  const lift = Q(S, 0, 'down to the floor', 0.7, 1.1), down2 = clamp(p2 * 2);
  const y0 = p2 > 0 ? lerp(215, FLOOR - 40, ei(down2)) : lerp(215, FLOOR - 40, p1 * (1 - ease(lift)));
  fillBox(220, y0, 1480, 14, C.now, a * 0.85);
  txt(p2 > 0 ? '2' : '1', 180, y0 + 18, { size: 34, fam: F.orb, w: 900, align: 'right', c: C.now, a });
  const q = a * at(S, 1, 0.6);
  rich([['T(T(x)) = T(x)', C.white]], W / 2, 800, { size: 52, align: 'center', a: q });
};

/* ---------------- scene 2 · three maps, each run twice ---------------- */
const YS = k => 360 + 84 * k;
function trial(x, a, b, al, p1, p2, col, verdict) {
  if (al <= 0.003) return;
  const n = still(a, b), X = [x + 85, x + 265, x + 445];
  panel(x, 185, 530, 610, al, col, `a = ${a} · b = ${b}`);
  rich([['x → ', C.white], [`${a}·x + ${b}`, C.now]], x + 265, 264, { size: 38, align: 'center', a: al });
  [['start 起点', 1], ['pass 1 第一遍', p1], ['pass 2 第二遍', p2]].forEach(([s, p], i) => zhen(s, X[i], 316, { size: 20, align: 'center', a: al * clamp(p * 3) }));
  for (const k of Q4) {
    const y1 = f4(a, b, k), moves = f4(a, b, y1) !== y1;
    [1, p1, p2].forEach((p, i) => { ring(X[i], YS(k), 24, C.dim, al * clamp(p * 3) * 0.8, 2); txt(String(k), X[i], YS(k) + 10, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a: al * clamp(p * 3) }); });
    const seg = (i, from, to, p, c) => { if (p > 0) arrow(X[i] + 30, YS(from), lerp(X[i] + 30, X[i + 1] - 32, ease(p)), lerp(YS(from), YS(to), ease(p)), c, al, 2.5); };
    seg(0, k, y1, p1, C.white);
    if (Q4.some(z => f4(a, b, z) === k)) seg(1, k, f4(a, b, k), p2, f4(a, b, k) !== k ? C.mag : C.cyan);
  }
  const v = al * clamp(p2 * 2 - 1);
  txt(String(n), x + 60, 762, { size: 62, fam: F.disp, w: 700, align: 'center', c: n ? C.mag : C.cyan, a: v });
  zhen('still moving in pass 2', x + 110, 734, { size: 22, c: C.white, a: v });
  zhen(verdict, x + 110, 766, { size: 22, c: n ? C.mag : C.cyan, a: v });
}
SCENES.three = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  const z = a * at(S, 0, 0.6) * (1 - at(S, 1, 0.5, -0.4));
  rich([['x → ', C.white], ['a·x + b', C.now]], W / 2, 330, { size: 84, align: 'center', a: z });
  for (const k of Q4) { const q = z * Q(S, 0, 'four points', 0.3, 0.12 * k); ring(690 + 180 * k, 500, 50, C.cyan, q, 3); txt(String(k), 690 + 180 * k, 518, { size: 48, fam: F.mono, w: 700, align: 'center', c: C.white, a: q }); }
  rich([['1+1 = 0   2+2 = 0   1+2 = 3        2·2 = 3   2·3 = 1   3·3 = 2', C.white]], W / 2, 680, { size: 34, align: 'center', a: z * Q(S, 0, 'Plus is', 0.5) });
  zhen('+ is exclusive or · 加法是按位异或', 640, 735, { size: 25, align: 'center', a: z * Q(S, 0, 'Plus is', 0.5) });
  zhen('products to remember · 要记的三个积', 1290, 735, { size: 25, align: 'center', a: z * Q(S, 0, 'Plus is', 0.5) });
  trial(130, 0, 2, a * at(S, 1, 0.5), Q(S, 1, 'every point lands', 0.9), Q(S, 1, 'The second pass', 0.9), C.cyan, '第二遍没有点再动');
  trial(695, 1, 1, a * at(S, 2, 0.5), Q(S, 2, 'neighbours swap', 0.9), Q(S, 2, 'The second pass', 0.9), C.mag, '四个点都还在动');
  trial(1260, 2, 0, a * at(S, 3, 0.5), Q(S, 3, 'chase each other', 0.9), Q(S, 3, 'The second pass', 0.9), C.mag, '三个点还在动');
};

/* ---------------- scene 3 · FIVE OF SIXTEEN ---------------- */
/* one map as a small picture: the four points on a square, an arrow for each point that moves, a ring where it stays */
function miniMap(x, y, s, a, b, al, lit) {
  if (al <= 0.003) return;
  box(x, y, s, s, lit > 0.5 ? C.cyan : C.dim, al * (0.5 + 0.5 * lit), lit > 0.5 ? 2.5 : 1, lit > 0 ? rgba(C.cyan, 0.16 * lit) : 'rgba(4,10,24,0.6)');
  const P = [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]].map(([u, v]) => [x + u * s, y + v * s]), c = lit > 0.5 ? C.cyan : C.white;
  for (const k of Q4) {
    const t = f4(a, b, k);
    if (t === k) { ring(P[k][0], P[k][1], 9, c, al, 2); continue; }
    const [x1, y1] = P[k], [x2, y2] = P[t], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, o = f4(a, b, t) === k ? 4 : 0;
    const ax = x1 + ux * 10 - uy * o, ay = y1 + uy * 10 + ux * o, bx = x2 - ux * 13 - uy * o, by = y2 - uy * 13 + ux * o, an = Math.atan2(uy, ux);
    line(ax, ay, bx, by, c, al * 0.85, 2);
    for (const d of [-0.5, 0.5]) line(bx, by, bx - 9 * Math.cos(an - d), by - 9 * Math.sin(an - d), c, al * 0.85, 2);
  }
  for (const k of Q4) fillBox(P[k][0] - 3, P[k][1] - 3, 6, 6, c, al);
}
function sixteen(x, y, s, al, lit) {
  for (const a of Q4) {
    rich([['a = ', C.dim], [String(a), C.white]], x - 100, y + a * (s + 10) + s / 2 + 10, { size: 27, a: al });
    rich([['b = ', C.dim], [String(a), C.white]], x + a * (s + 10) + s / 2, y - 18, { size: 27, a: al, align: 'center' });
    for (const b of Q4) miniMap(x + b * (s + 10), y + a * (s + 10), s, a, b, al, passes(a, b) ? lit(a) : 0);
  }
}
SCENES.sixteen = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  const g = a * at(S, 0, 0.7), l0 = Q(S, 2, 'Zero passes', 0.5), l1 = Q(S, 2, 'One passes', 0.5);
  sixteen(250, 236, 132, g, k => (k === 0 ? l0 : l1));
  zhen('in each cell: 0, 1 above and 2, 3 below · 每格里上排是 0、1，下排是 2、3', 250, 826, { size: 20, a: g });
  const px = 890;
  panel(px, 185, 890, 260, g, C.cyan, 'RUN IT TWICE · 做两遍');
  rich([['a·(a·x + b) + b  =  ', C.white], ['(a·a)', C.now], ['·x + ', C.white], ['(a·b + b)', C.now]], px + 30, 278, { size: 35, a: a * Q(S, 0, 'Run one twice', 0.6) });
  const t = a * at(S, 1, 0.6);
  rich([['a·a = a', C.cyan]], px + 60, 380, { size: 46, a: a * Q(S, 1, 'a a equals a', 0.5) });
  rich([['a·b = 0', C.cyan]], px + 380, 380, { size: 46, a: a * Q(S, 1, 'a b equals zero', 0.5) });
  zhen('two tests · 两道检验', px + 640, 376, { size: 21, a: t });
  const rows = [['0·0 = 0', '0·b = 0', 'b = 0, 1, 2, 3', 4, l0], ['1·1 = 1', '1·b = b', 'b = 0', 1, l1],
    ['2·2 = 3', '', '', 0, Q(S, 2, 'Two and three', 0.5)], ['3·3 = 2', '', '', 0, Q(S, 2, 'Two and three', 0.5, 0.25)]];
  panel(px, 465, 890, 320, a * at(S, 2, 0.5), C.cyan, 'THE TESTS · 逐个乘子');
  rows.forEach(([p, q, b, n, v], i) => {
    const y = 540 + i * 52;
    txt(`a = ${i}`, px + 30, y, { size: 29, fam: F.math, w: 700, c: C.white, a: a * v });
    txt(p, px + 160, y, { size: 29, fam: F.math, w: 700, c: n ? C.cyan : C.mag, a: a * v });
    txt(q, px + 350, y, { size: 29, fam: F.math, w: 700, c: C.cyan, a: a * v });
    txt(b, px + 530, y, { size: 29, fam: F.math, w: 700, c: C.white, a: a * v });
    txt(String(n), px + 850, y, { size: 34, fam: F.disp, w: 700, align: 'right', c: n ? C.cyan : C.dim, a: a * v });
  });
  const s = a * at(S, 3, 0.5);
  rich([['4 + 1 = ', C.white], ['5', C.now]], px + 850 - tw('4 + 1 = 5', 40, F.math, 700), 762, { size: 40, a: s });
  zhen('keep the axis 保留整根轴', px + 30, 762, { size: 25, c: C.cyan, a: a * Q(S, 3, 'keeps the whole axis', 0.5) });
  zhen('or pin it 或钉在一点', px + 340, 762, { size: 25, c: C.cyan, a: a * Q(S, 3, 'pins it', 0.5) });
};

/* ---------------- scene 4 · KEEP OR PIN ---------------- */
SCENES.lean = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'lean'], [2, null, 'computed']]);
  const p0 = a * at(S, 0, 0.6), p1 = a * at(S, 1, 0.6), p2 = a * at(S, 2, 0.6);
  panel(130, 185, 1650, 170, p0, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(160, 256, TW_LEAN.test, p0, 24);
  rich([['P = (a, b):   P ⋆ P = P   ⇔   ', C.white], ['aᵢ·aᵢ = aᵢ  and  aᵢ·bᵢ = 0  for every axis i', C.lean]], 160, 322, { size: 34, a: p0 });
  zhen('any ring with 1, any set of axes · 任意含幺环，任意一组轴', 800, 256, { a: p0 });
  panel(130, 375, 1650, 170, p1, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(160, 446, TW_LEAN.keep, p1, 24);
  rich([['always keep (1, 0) or pin (0, b)', C.white], ['   ⇔   ', C.white], ['e·e = e  only for  e = 0, 1', C.lean]], 160, 512, { size: 34, a: p1 });
  zhen('at least one axis · 至少一根轴', 800, 446, { a: p1 });
  /* the four-element field, then the counterexample modulo 6 */
  panel(130, 565, 600, 255, p2, C.cyan, 'FOUR NUMBERS · 四个数');
  Q4.forEach(e => rich([[`${e}·${e} = ${mul4(e, e)}`, mul4(e, e) === e ? C.cyan : C.dim]], 170 + (e % 2) * 270, 670 + Math.floor(e / 2) * 80, { size: 40, a: p2 }));
  const m = a * Q(S, 2, 'Arithmetic modulo six', 0.6);
  panel(760, 565, 1020, 255, m, C.mag, 'MODULO 6 · 模 6');
  rich([['3·3 = 9 = 3', C.mag]], 790, 650, { size: 36, a: a * Q(S, 2, 'three is its own', 0.5) });
  rich([['x → 3·x + 2', C.white]], 790, 715, { size: 36, a: a * Q(S, 2, 'three x plus two', 0.5) });
  zhen('neither keeps nor pins', 790, 762, { size: 23, a: a * Q(S, 2, 'lands on two points', 0.5) });
  zhen('既不保留，也不钉在一点', 790, 794, { size: 23, a: a * Q(S, 2, 'lands on two points', 0.5) });
  const X = k => 1200 + k * 106, q = Q(S, 2, 'lands on two points', 1.0);
  for (let k = 0; k < 6; k++) {
    const t = (3 * k + 2) % 6, hit = k === 2 || k === 5;
    ring(X(k), 640, 25, C.dim, m, 2); txt(String(k), X(k), 650, { size: 27, fam: F.mono, w: 700, align: 'center', c: C.white, a: m });
    if (q > 0) arrow(X(k), 672, lerp(X(k), X(t), ease(q)), lerp(672, 738, ease(q)), C.mag, m, 2.5);
    ring(X(k), 768, 25, hit ? C.mag : C.dim, m * (hit ? 1 : 0.4), hit ? 3 : 1.5); txt(String(k), X(k), 778, { size: 27, fam: F.mono, w: 700, align: 'center', c: hit ? C.white : C.dim, a: m });
  }
};

/* ---------------- scene 5 · 5 × 5 × 5 ---------------- */
const RANK_COL = () => [mix(C.blue, C.white, 0.2), C.cyan, C.mag, C.now];
/* five slabs, one per choice on axis 3; in a slab the column is the choice on axis 1 and the row the one on axis 2 */
function slabs(x0, y0, c, al, grow, tint) {
  if (al <= 0.003) return;
  const cols = RANK_COL(), g = c * 5 + 66;
  for (let k = 0; k < 5; k++) for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
    const n = k * 25 + j * 5 + i, p = clamp(grow * 1.3 - n / 125 * 0.3 * 1) * (grow >= n / 125 ? 1 : 0), r = [i, j, k].filter(v => v === 0).length;
    const col = tint[r] > 0 ? cols[r] : C.dim, x = x0 + k * g + i * c, y = y0 + j * c;
    fillBox(x + 2, y + 2, c - 4, c - 4, col, al * p * (0.22 + 0.5 * tint[r]));
    box(x + 2, y + 2, c - 4, c - 4, col, al * p, 1.2);
  }
  for (let k = 0; k < 5; k++) zhen(`axis 3 第三轴: ${CH_NAME[k]}`, x0 + k * g + c * 2.5, y0 - 16, { size: 21, align: 'center', c: C.white, a: al * clamp(grow * 5 - k) });
}
SCENES.count = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean'], [3, null, 'computed']]);
  const sa = a * at(S, 0, 0.6), grow = Q(S, 0, 'the choices multiply', 3.2), ord = ['none', 'one', 'two', 'three'];
  const tint = ord.map((w, r) => Q(S, 1, ['none, one', 'one, two', 'two or three', 'three. Sixty'][r], 0.5));
  CH_NAME.forEach((n, i) => {
    const p = sa * (1 - clamp(grow * 3));
    [0, 1, 2].forEach(ax => { chip(560 + i * 200, 300 + ax * 90, 160, 62, n, i ? C.cyan : C.now, p, 28); if (!i) zhen(`axis 轴 ${ax + 1}`, 400, 308 + ax * 90, { align: 'right', c: C.white, a: p }); });
  });
  slabs(185, 235, 48, a, grow, tint);
  zhen('in each slab: columns = axis 1, rows = axis 2 · 每片里，列是第一轴，行是第二轴', 185, 506, { size: 21, a: a * clamp(grow * 3 - 2) });
  rich([['5 × 5 × 5 = ', C.white], ['125', C.now]], 1735 - tw('5 × 5 × 5 = 125', 40, F.math, 700), 516, { size: 40, a: a * Q(S, 0, 'one hundred twenty-five', 0.5) });
  const names = ['Sixty-four', 'forty-eight', 'twelve', 'and one'], eq = ['4³', '3·4²', '3·4', '1'], cols = RANK_COL();
  RANK.forEach((n, r) => {
    const p = a * Math.max(tint[r] * 0.999, 0), x = 185 + r * 395;
    fillBox(x, 552, 26, 26, cols[r], p);
    zhen(`keeps ${r} · 保留 ${r} 根`, x + 40, 575, { size: 24, c: C.white, a: p });
    rich([[eq[r] === '1' ? '' : `${eq[r]} = `, C.dim], [String(n), cols[r]]], x + 40, 622, { size: 38, a: a * Q(S, 1, names[r], 0.4) });
  });
  const e = at(S, 3, 0.5), la = a * at(S, 2, 0.6) * (1 - e);
  panel(130, 650, 1650, 172, la, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(160, 716, TW_LEAN.count, la, 22);
  zhen('K a finite ring, n ≥ 1 axes · K 为有限环，轴数 n ≥ 1', 760, 716, { size: 23, a: la });
  rich([['#{ P : P ⋆ P = P } = (1 + |K|)ⁿ', C.lean], ['   ⇔   K ≠ 0  and  e·e = e only for e = 0, 1', C.white]], 160, 784, { size: 31, a: la });
  chip(W / 2, 736, 560, 110, '125 / 4096', C.now, a * e, 62, F.mono);
};

/* ---------------- scene 6 · LEDGER ---------------- */
SCENES.close = S => {
  const a = clamp((S.u - 0.1) / 1.0) * clamp((S.d - S.u) / 1.2), b = DATA.book, f = DATA.film, cx = W / 2;
  if (a <= 0) return;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.2, a: 0.35 * a, cx, cy: 380, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 250, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, 350, { size: 84, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  const p2 = clamp((S.u - 0.8) / 0.8) * a, p3 = clamp((S.u - 1.5) / 0.8) * a;
  zhen('幂等投影、布尔八元核与逻辑支柱', cx, 425, { size: 34, align: 'center', c: C.white, a: p2 });
  txt('Idempotent Projections, the Eight-Element Boolean Kernel, and the Logic Pillar', cx, 472, { size: 26, fam: F.disp, w: 700, align: 'center', c: C.white, a: p2 * 0.9, ls: 1 });
  txt(`FILM · ${f.title.toUpperCase()}`, cx, 552, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p3, ls: 3 });
  zhen(f.title_zh, cx, 594, { size: 28, align: 'center', c: C.white, a: p3 });
  leanList(cx, 680, p3, { align: 'center', size: 23, gap: 44 });
};

/* ---------------- poster ---------------- */
FILM.poster = () => {
  const sc = TL.scenes[2], t = sc.start + 8;
  background(t, sc, 2, 8);
  grid(t, 0.3);
  sixteen(280, 260, 132, 1, () => 1);
  txt(DATA.film.title_zh, 1330, 390, { size: 88, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt('TWICE IS THE', 1330, 490, { size: 46, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 2, ls: 5 });
  txt('SAME AS ONCE', 1330, 552, { size: 46, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 2, ls: 5 });
  rich([['5 / 16', C.now], ['     5 × 5 × 5 = ', C.white], ['125', C.now]], 1330, 670, { size: 44, align: 'center' });
  bloom(0.5);
  txt(`${DATA.book.code} · FILM`, 1330, 780, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh} · ${DATA.book.subtitle ? DATA.book.subtitle.zh : ''}`, W / 2, 960, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, Math.round(t * 30), 2, sc);
  post(0);
};
