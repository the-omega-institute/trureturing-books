/* Film · Two Orders, Two Landings · 两种次序，两个落点 (book omega-math, sec-om-appd-carrier). Scenes for theme/film/engine.js.

   What each scene shows, and where it rests (all in the section sec-om-appd-carrier of the book):
     start     the two landings 18 and 17 of example ex-om-appd-word-by-hand.
     words     39 = (3, 1, 2), lowest digit first; 2730 = 64 · 42 + 42 with 42 = (2, 2, 2); 1282 = 64 · 20 + 2 with
               20 = (0, 1, 1) and 2 = (2, 0, 0): the same example, computed here.
     rules     addition (exclusive or) and multiplication of the four-element field, computed here.
     first     T_2730(39) = 19, T_1282(19) = 18, axis by axis.
     second    T_1282(39) = 38, T_2730(38) = 17, axis by axis.
     compose   the composition of definition def-om-appd-carrier, multiplied out as the book does by hand, and the
               composites 1282 ⋆ 2730 = 2602, 2730 ⋆ 1282 = 2601. The book links the same identity over any ring to the
               frozen theorem composition_of_actions inline and cites it in no theorem environment, so the film names it
               in neutral type and shows no LEAN ✓.
     close     the end card.
   On load, FILM.init recomputes every number on screen by a second route and checks the composition formula on all
   4096 points of one axis; any disagreement is pushed to window.FILM_ERRORS, which stops the render. */
'use strict';

/* ---------------- the four numbers: exact arithmetic (all numbers on screen come from here) ---------------- */
const add4 = (x, y) => x ^ y;
const mul4 = (x, y) => (x && y ? ((x - 1 + y - 1) % 3) + 1 : 0);           // 1, 2, 3 are the powers 0, 1, 2 of 2
const digits = n => [n % 4, Math.floor(n / 4) % 4, Math.floor(n / 16) % 4]; // axes 1, 2, 3: lowest digit first
const value = v => v[0] + 4 * v[1] + 16 * v[2];
const word = H => ({ H, a: digits(Math.floor(H / 64)), b: digits(H % 64) });
const act = (P, v) => v.map((x, i) => add4(mul4(P.a[i], x), P.b[i]));
const compose = (P, Q) => word(64 * value(P.a.map((a, i) => mul4(a, Q.a[i]))) + value(P.a.map((a, i) => add4(mul4(a, Q.b[i]), P.b[i]))));
const WH = word(2730), WK = word(1282), X0 = digits(39);
const RUN_A = [X0, act(WH, X0), act(WK, act(WH, X0))];
const RUN_B = [X0, act(WK, X0), act(WH, act(WK, X0))];
const KH = compose(WK, WH), HK = compose(WH, WK);
const tup = v => `(${v.join(', ')})`;
const bits = (n, k) => n.toString(2).padStart(k, '0');

FILM.init.push(() => {
  const check = (ok, m) => { if (!ok) window.FILM_ERRORS.push('two-orders-two-landings film: ' + m); };
  /* the product again, as polynomials in w over the two-element field with w² = w + 1 */
  const poly = (x, y) => { let r = 0; for (let k = 0; k < 2; k++) if ((y >> k) & 1) r ^= x << k; return r & 4 ? r ^ 7 : r; };
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) check(poly(x, y) === mul4(x, y), `product ${x} · ${y}`);
  const T = (H, x) => { let r = 0; for (let k = 0; k < 6; k += 2) r |= (poly((H >> (6 + k)) & 3, (x >> k) & 3) ^ ((H >> k) & 3)) << k; return r; };
  check(tup(X0) === '(3, 1, 2)' && bits(39, 6) === '100111', '39 = (3, 1, 2)');
  check(tup(WH.a) === '(2, 2, 2)' && tup(WH.b) === '(2, 2, 2)' && 64 * 42 + 42 === 2730, '2730 = (42, 42)');
  check(tup(WK.a) === '(0, 1, 1)' && tup(WK.b) === '(2, 0, 0)' && 64 * 20 + 2 === 1282, '1282 = (20, 2)');
  check(RUN_A.map(value).join() === '39,19,18' && T(2730, 39) === 19 && T(1282, 19) === 18, 'first order 39, 19, 18');
  check(RUN_B.map(value).join() === '39,38,17' && T(1282, 39) === 38 && T(2730, 38) === 17, 'second order 39, 38, 17');
  check(KH.H === 2602 && HK.H === 2601, 'composites 2602 and 2601');
  check(value(KH.a) === 40 && value(KH.b) === 42 && value(HK.a) === 40 && value(HK.b) === 41, '(40, 42) and (40, 41)');
  for (let x = 0; x < 64; x++) check(T(2602, x) === T(1282, T(2730, x)) && T(2601, x) === T(2730, T(1282, x)), `composites at ${x}`);
  /* one axis: all 16 · 16 pairs of maps at all 4 points */
  for (let p = 0; p < 16; p++) for (let q = 0; q < 16; q++) for (let x = 0; x < 4; x++) {
    const [a, b, c, d] = [p >> 2, p & 3, q >> 2, q & 3];
    check((poly(a, poly(c, x) ^ d) ^ b) === (poly(poly(a, c), x) ^ poly(a, d) ^ b), `composition ${p} ${q} ${x}`);
  }
});
Object.assign(FILM.speed, { start: 0.02, words: 0.014, rules: 0.012, first: 0.014, second: 0.014, compose: 0.016, close: 0.025 });

/* ---------------- helpers ---------------- */
const fade = S => clamp(S.u / 0.5) * clamp((S.d - S.u) / 0.5);
const zhen = (s, x, y, o = {}) => txt(s, x, y, Object.assign({ size: 24, fam: F.zh, w: 700, c: C.dim }, o));
/* runs of [text, colour] side by side; o.align 'center' centres the whole run */
function rich(parts, x, y, o = {}) {
  const size = o.size || 30, fam = o.fam || F.math, w = o.w || 700, a = o.a == null ? 1 : o.a;
  let cx = x;
  if (o.align === 'center') cx = x - parts.reduce((s, p) => s + tw(p[0], size, fam, w), 0) / 2;
  for (const [s, col] of parts) { txt(s, cx, y, { size, fam, w, c: col, a }); cx += tw(s, size, fam, w); }
  return cx;
}
const BLUE = mix(C.blue, C.white, 0.25);
const AXIS = [C.mag, C.cyan, C.cyan];   // the first axis is where the two orders part
/* four squares 0 … 3 of one axis; the lit square slides from v0 to v1 as p goes 0 → 1 */
const CELL = 58, STEP = 66, ROW_W = 3 * STEP + CELL;
function axisRow(x, y, v0, v1, p, col, a) {
  if (a <= 0.003) return;
  const e = ease(p), vx = lerp(v0, v1, e);
  for (let k = 0; k < 4; k++) box(x + k * STEP, y, CELL, CELL, C.dim, a * 0.55, 1.2, 'rgba(4,10,24,0.65)');
  fillBox(x + vx * STEP, y, CELL, CELL, col, a * 0.28);
  box(x + vx * STEP, y, CELL, CELL, col, a, 2.5);
  for (let k = 0; k < 4; k++) txt(String(k), x + k * STEP + CELL / 2, y + 39, { size: 27, fam: F.mono, w: 700, align: 'center', c: Math.abs(vx - k) < 0.5 ? C.white : C.dim, a: a * (Math.abs(vx - k) < 0.5 ? 1 : 0.7) });
}
/* a state: three axis rows in a panel, its tuple and its number */
const ROWS = [262, 372, 482];
function statePanel(x, v, a, o = {}) {
  if (a <= 0.003) return;
  panel(x, 200, 320, 480, a, o.col || C.cyan, o.title);
  v.forEach((d, i) => axisRow(x + 32, ROWS[i], d, d, 1, AXIS[i], a * (o.rows ? o.rows[i] : 1)));
  const na = a * (o.num == null ? 1 : o.num);
  rich([['(', C.dim], [String(v[0]), C.mag], [', ', C.dim], [String(v[1]), C.cyan], [', ', C.dim], [String(v[2]), C.cyan], [')', C.dim]], x + 32, 628, { size: 26, fam: F.mono, a: na });
  txt(String(value(v)), x + 290, 640, { size: 50, fam: F.orb, w: 900, align: 'right', c: o.nc || C.white, a: na, ab: 2 });
}
/* what a word does to one axis, written out: "2 ⊙ 3 ⊕ 2 = 3", or keep, or overwrite */
function opText(P, i, x) {
  const a = P.a[i], b = P.b[i], r = add4(mul4(a, x), b);
  if (a === 0) return [`→ ${b}`, 'write 写入'];
  if (a === 1 && b === 0) return [`${x} → ${r}`, 'keep 不动'];
  return [`${a}⊙${x}⊕${b} = ${r}`, `${a}⊙${x} = ${mul4(a, x)}`];
}
function opColumn(cx, P, v, prog, a, now) {
  if (a <= 0.003) return;
  chip(cx, 224, 150, 48, String(P.H), now ? C.now : C.dim, a, 28, F.orb);
  v.forEach((x, i) => {
    const p = a * prog[i], [s, t] = opText(P, i, x), y = ROWS[i];
    txt(s, cx, y + 24, { size: 27, fam: F.math, w: 700, align: 'center', c: now ? C.now : C.white, a: p });
    zhen(t, cx, y + 86, { size: 19, align: 'center', a: p });
    arrow(cx - 92, y + 46, cx + 92, y + 46, now ? C.now : C.dim, p, 2.5);
  });
}
const COLX = [150, 800, 1450];
/* one order, three states; pr1, pr2: progress of the three axes in each step; n1, n2: the numbers shown */
function runView(S, run, P1, P2, pr1, pr2, n1, n2, a) {
  statePanel(COLX[0], run[0], a, { title: 'START · 起点' });
  const s1 = Math.max(...pr1), s2 = Math.max(...pr2);
  opColumn(635, P1, run[0], pr1, a, s2 <= 0);
  statePanel(COLX[1], run[1], a * clamp(s1 * 3), { title: 'AFTER ONE · 做完第一枚', rows: pr1.map(p => clamp(p * 2 - 1)), num: n1 });
  opColumn(1285, P2, run[1], pr2, a, s2 > 0);
  statePanel(COLX[2], run[2], a * clamp(s2 * 3), { title: 'LANDING · 落点', col: C.now, rows: pr2.map(p => clamp(p * 2 - 1)), num: n2, nc: C.now });
}

/* opening title, during the lead of the first scene */
function title(S) {
  const u = S.u, L0 = lineAt(S, 0), ta = clamp(u / 0.5) * (1 - clamp((u - L0.s + 0.25) / 0.6));
  if (ta <= 0) return;
  const p = clamp(u / 1.3);
  txt(`${DATA.book.code} · FILM`, W / 2, 330, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
  txt(DATA.film.title_zh, W / 2, 480, { size: 92, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
  txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 580, { size: 50, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 6, ab: 2 });
}

/* ---------------- scene 1 · SAME START: two paths from one number ---------------- */
function twoPaths(aStart, aWords, pA, pB) {
  chip(300, 490, 210, 150, '39', C.white, aStart, 84, F.orb);
  zhen('start · 起点', 300, 610, { align: 'center', a: aStart });
  const route = (y, names, land, p) => {
    if (p <= 0) return;
    const k = [0, 1, 2, 2.6].map(d => clamp(p * 4 - d));
    line(420, y < 490 ? 463 : 517, 660, y, C.dim, k[0] * 0.9, 3);
    names.forEach((n, i) => chip(760 + 370 * i, y, 190, 84, n, n === '2730' ? C.cyan : BLUE, k[i], 40, F.orb));
    line(860, y, 1030, y, C.dim, k[1], 3);
    arrow(1230, y, 1420, y, C.now, k[2], 3);
    chip(1540, y, 190, 130, land, C.now, k[3], 76, F.orb);
  };
  ['2730', '1282'].forEach((n, i) => chip(760 + 370 * i, 490, 190, 84, n, i ? BLUE : C.cyan, aWords, 40, F.orb));
  route(340, ['2730', '1282'], String(value(RUN_A[2])), pA);
  route(640, ['1282', '2730'], String(value(RUN_B[2])), pB);
}
SCENES.start = S => {
  title(S);
  const a = clamp((S.u - lineAt(S, 0).s + 0.2) / 0.6) * clamp((S.d - S.u) / 0.5);
  if (a <= 0) return;
  badgeQ(S, [[0, 'Take the number', 'computed']]);
  const swap = at(S, 1, 0.4);
  twoPaths(a, a * Q(S, 0, 'two instructions', 0.5) * (1 - swap), a * Q(S, 1, 'Run them', 1.8), a * Q(S, 1, 'Swap the order', 1.8));
  const q = a * at(S, 2, 0.6);
  txt('?', 1540, 512, { size: 60, fam: F.orb, w: 900, align: 'center', c: C.mag, a: q, ab: 3 });
  zhen('same start, same two words · 同一个起点，同样两枚字', 945, 790, { size: 28, align: 'center', c: C.white, a: q });
};

/* ---------------- scene 2 · READING A WORD ---------------- */
/* two-bit pairs, highest pair on the left, with the axis below each pair */
function pairs(x, y, n, k, col, a, o = {}) {
  if (a <= 0.003) return;
  const s = bits(n, 2 * k), w = o.w || 92;
  for (let i = 0; i < k; i++) {
    const ax = (k - 1 - i) % 3, on = o.on ? o.on(ax) : 1, c = o.color ? o.color(ax) : col, gap = k === 6 && i >= 3 ? 40 : 0;
    const px = x + i * (w + 10) + gap;
    box(px, y, w, 66, c, a * (0.45 + 0.55 * on), 2, 'rgba(4,10,24,0.65)');
    txt(s.slice(2 * i, 2 * i + 2), px + w / 2, y + 46, { size: 38, fam: F.mono, w: 700, align: 'center', c: C.white, a });
    zhen(`axis 轴 ${ax + 1}`, px + w / 2, y + 96, { size: 19, align: 'center', a });
  }
}
SCENES.words = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  /* the starting point */
  const p0 = a * at(S, 0, 0.6);
  panel(130, 185, 1650, 170, p0, C.cyan, 'START · 起点 39');
  txt('39', 170, 296, { size: 66, fam: F.orb, w: 900, c: C.white, a: p0 });
  pairs(420, 232, 39, 3, C.cyan, a * Q(S, 0, 'six bits', 0.5), { color: i => AXIS[i] });
  const rd = a * Q(S, 0, 'Thirty-nine reads', 0.5);
  rich([['(', C.dim], ['3', C.mag], [', ', C.dim], ['1', C.cyan], [', ', C.dim], ['2', C.cyan], [')', C.dim]], 900, 290, { size: 52, fam: F.mono, a: rd });
  zhen('lowest pair first · 低位在前', 900, 332, { size: 21, a: rd });
  rich([['3 + 4·1 + 16·2 = 39', C.white]], 1330, 286, { size: 34, a: rd });
  /* the two words */
  const row = (y, P, a0, phrase, k, rule) => {
    if (a0 <= 0.003) return;
    panel(130, y, 1650, 200, a0, BLUE, `WORD · 字 ${P.H}`);
    txt(String(P.H), 160, y + 118, { size: 52, fam: F.orb, w: 900, c: C.white, a: a0 });
    pairs(420, y + 52, P.H, 6, BLUE, a0, { w: 84, color: i => AXIS[i] });
    const s = a0 * Q(S, 1, 'The high half', 0.5);
    zhen(`a = ${tup(P.a)} · × 乘子`, 420, y + 184, { size: 23, c: C.now, a: s });
    zhen(`b = ${tup(P.b)} · + 平移`, 742, y + 184, { size: 23, c: C.now, a: a0 * Q(S, 1, 'the low half', 0.5) });
    rule(1120, y, a * Q(S, k, phrase, 0.5));
  };
  const w1 = a * at(S, 1, 0.6);
  row(378, WH, w1, 'times two', 2, (x, y, r) => {
    rich([['x → 2⊙x ⊕ 2', C.now]], x, y + 100, { size: 46, a: r });
    zhen('on every axis · 三根轴都一样', x, y + 146, { size: 24, c: C.white, a: r });
  });
  row(600, WK, a * Math.max(w1 * 0.999, 0), 'write two', 3, (x, y, r) => {
    rich([['axis 1:  x → 2', C.mag]], x, y + 86, { size: 38, a: r });
    rich([['axes 2, 3:  x → x', C.cyan]], x, y + 140, { size: 38, a: a * Q(S, 3, 'leave the other', 0.5) });
  });
};

/* ---------------- scene 3 · FOUR NUMBERS: the two tables ---------------- */
function table(x, y, op, sym, a, hot) {
  if (a <= 0.003) return;
  const c = 92;
  txt(sym, x + c / 2, y + 62, { size: 46, fam: F.math, w: 700, align: 'center', c: C.cyan, a });
  for (let k = 0; k < 4; k++) {
    txt(String(k), x + c * (k + 1) + c / 2, y + 60, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
    txt(String(k), x + c / 2, y + c * (k + 1) + 60, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const h = hot(i, j), px = x + c * (j + 1), py = y + c * (i + 1);
    box(px + 4, py + 4, c - 8, c - 8, h > 0 ? C.now : C.dim, a * (h > 0 ? 0.4 + 0.6 * h : 0.4), h > 0 ? 2.5 : 1, h > 0 ? rgba(C.now, 0.18 * h) : 'rgba(4,10,24,0.6)');
    txt(String(op(i, j)), px + c / 2, py + 62, { size: 42, fam: F.mono, w: 700, align: 'center', c: h > 0.5 ? C.now : C.white, a });
  }
}
SCENES.rules = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  const p0 = a * at(S, 0, 0.6), p1 = a * at(S, 1, 0.6);
  panel(200, 190, 700, 600, p0, C.cyan, 'PLUS · 加法');
  table(310, 240, add4, '⊕', p0, (i, j) => (i === j ? Q(S, 0, 'any number plus itself', 0.5, 0.12 * i) : 0));
  zhen('exclusive or, bit by bit · 按位异或', 550, 752, { align: 'center', c: C.white, a: p0 });
  panel(1020, 190, 700, 600, p1, C.mag, 'TIMES · 乘法');
  const hot = { '2,2': 'two twos make three', '2,3': 'two threes make one', '3,2': 'two threes make one', '3,3': 'three threes make two' };
  table(1130, 240, mul4, '⊙', p1, (i, j) => (hot[`${i},${j}`] ? Q(S, 1, hot[`${i},${j}`], 0.5) : 0));
  rich([['2⊙2 = 3    2⊙3 = 1    3⊙3 = 2', C.now]], 1370, 752, { size: 30, align: 'center', a: a * Q(S, 1, 'Three products', 0.5) });
};

/* ---------------- scenes 4 and 5 · the two orders ---------------- */
SCENES.first = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  const pr1 = [Q(S, 1, 'Two times three', 1.6), Q(S, 1, 'Two times one', 1.6), Q(S, 1, 'Two times two', 1.6)];
  const pr2 = [0, 0.25, 0.5].map(d => Q(S, 2, 'twelve eighty-two writes', 1.2, d));
  runView(S, RUN_A, WH, WK, pr1, pr2, Q(S, 2, 'nineteen', 0.4), Q(S, 2, 'eighteen', 0.4), a);
  if (pr1[0] <= 0) chip(635, 224, 150, 48, '2730', C.now, a * Q(S, 0, 'twenty-seven thirty', 0.4), 28, F.orb);
  rich([['39', C.white], ['  → 2730 →  ', C.dim], ['19', C.white], ['  → 1282 →  ', C.dim], ['18', C.now]], W / 2, 770, { size: 42, fam: F.mono, align: 'center', a: a * Q(S, 2, 'eighteen', 0.5) });
};
SCENES.second = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  const pr1 = [0, 0.25, 0.5].map(d => Q(S, 0, 'The first axis', 1.2, d));
  const pr2 = [Q(S, 1, 'two times two', 1.6), Q(S, 1, 'The other axes', 1.4), Q(S, 1, 'The other axes', 1.4, 0.4)];
  const v = 1 - at(S, 2, 0.6);
  runView(S, RUN_B, WK, WH, pr1, pr2, Q(S, 0, 'thirty-eight', 0.4), Q(S, 1, 'Seventeen', 0.4), a * v);
  if (pr1[0] <= 0) chip(635, 224, 150, 48, '1282', C.now, a * Q(S, 0, 'twelve eighty-two', 0.4), 28, F.orb);
  rich([['39', C.white], ['  → 1282 →  ', C.dim], ['38', C.white], ['  → 2730 →  ', C.dim], ['17', C.now]], W / 2, 770, { size: 42, fam: F.mono, align: 'center', a: a * v * Q(S, 1, 'Seventeen', 0.5) });
  /* line 2: the two orders side by side, the first axis only */
  const c = a * at(S, 2, 0.7, 0.3);
  if (c <= 0.003) return;
  const lane = (y, run, names, phrase, note) => {
    const q = c * Q(S, 2, phrase, 0.5);
    panel(130, y, 1650, 270, c, C.cyan, `${names[0]} → ${names[1]}`);
    [0, 1, 2].forEach(k => {
      const x = 170 + k * 420;
      axisRow(x, y + 76, run[k][0], run[k][0], 1, C.mag, c);
      if (k < 2) { arrow(x + ROW_W + 14, y + 105, x + 406, y + 105, C.now, c, 2.5); txt(names[k], x + ROW_W + 82, y + 88, { size: 24, fam: F.orb, w: 700, align: 'center', c: C.now, a: c }); }
    });
    zhen('axis 1 · 第一轴', 170, y + 178, { c: C.mag, a: c });
    zhen(`axes 2, 3 end at ${run[2][1]}, ${run[2][2]} · 另两轴落在 ${run[2][1]}、${run[2][2]}`, 590, y + 178, { c: C.cyan, a: c });
    txt(String(value(run[2])), 1700, y + 130, { size: 84, fam: F.orb, w: 900, align: 'right', c: C.now, a: c, ab: 2 });
    zhen(note, 170, y + 234, { size: 28, c: C.white, a: q });
  };
  lane(200, RUN_A, ['2730', '1282'], 'Written last', 'written last, the 2 stays · 最后写下的 2 留得住');
  lane(500, RUN_B, ['1282', '2730'], 'Written first', 'written first, the 2 becomes 1 · 先写下的 2 又被改成 1');
};

/* ---------------- scene 6 · TWO WORDS INTO ONE ---------------- */
SCENES.compose = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  const p0 = a * at(S, 0, 0.6);
  panel(130, 185, 1650, 300, p0, C.cyan, 'ANY x · 任取 x');
  const f0 = a * Q(S, 0, 'Run the word c, d', 0.6), f1 = a * Q(S, 0, 'then the word a, b', 0.6), m = a * at(S, 1, 0.6);
  rich([['x', C.white], ['   →   ', C.dim], ['c⊙x ⊕ d', C.white]], 170, 270, { size: 42, a: f0 });
  rich([['→   ', C.dim], ['a⊙(', C.now], ['c⊙x ⊕ d', C.white], [') ⊕ b', C.now]], 620, 270, { size: 42, a: f1 });
  const sh = a * Q(S, 1, 'The new shift', 0.5);
  rich([['=  ', C.dim], ['(a⊙c)', C.cyan], ['⊙x', C.white]], 620, 345, { size: 42, a: a * Q(S, 1, 'the new multiplier', 0.5) });
  rich([['⊕ ', C.dim], ['(a⊙d ⊕ b)', C.mag]], 905, 345, { size: 42, a: sh });
  rich([['(a, b) ⋆ (c, d)  =  ( ', C.white], ['a⊙c', C.cyan], [' ,  ', C.white], ['a⊙d ⊕ b', C.mag], [' )', C.white]], 170, 440, { size: 50, a: sh });
  zhen('right word runs first · 右边的字先做', 1260, 436, { size: 25, a: sh });
  zhen('multiplied out by hand · 手工展开', 1260, 262, { size: 23, a: m });
  zhen('any ring: frozen composition_of_actions', 1260, 312, { size: 23, a: sh });
  zhen('任意环上另有冻结声明', 1260, 346, { size: 23, a: sh });
  /* the two composites, on the shift alone */
  const cards = a * at(S, 2, 0.6);
  const card = (x, P, Q1, R, run, phrase, land) => {
    const q = a * Q(S, 3, phrase, 0.5);
    panel(x, 510, 810, 310, cards, BLUE, `${P.H} ⋆ ${Q1.H} · ${Q1.H} first 先做`);
    const col = (k, s) => [[s, k === 0 ? C.mag : C.cyan]];
    zhen('multiplier 乘子 a⊙c', x + 30, 592, { size: 23, a: cards });
    zhen('shift 平移 a⊙d ⊕ b', x + 30, 652, { size: 23, a: cards });
    [0, 1, 2].forEach(k => {
      rich(col(k, `${P.a[k]}⊙${Q1.a[k]} = ${R.a[k]}`), x + 300 + k * 172, 592, { size: 24, a: cards });
      rich(col(k, `${P.a[k]}⊙${Q1.b[k]}⊕${P.b[k]} = ${R.b[k]}`), x + 300 + k * 172, 652, { size: 24, a: cards });
    });
    rich([[`(${value(R.a)}, ${value(R.b)}) = `, C.white], [String(R.H), C.now]], x + 30, 726, { size: 44, a: q });
    rich([[`39 → `, C.white], [String(value(run[2])), C.now]], x + 30, 790, { size: 44, a: a * Q(S, 3, land, 0.5) });
    zhen(`64·${value(R.a)} + ${value(R.b)} = ${R.H}`, x + 470, 724, { size: 25, a: q });
  };
  card(130, WK, WH, KH, RUN_A, 'twenty-six oh two', 'eighteen');
  card(970, WH, WK, HK, RUN_B, 'twenty-six oh one', 'and seventeen');
};

/* ---------------- scene 7 · LEDGER ---------------- */
SCENES.close = S => {
  const a = clamp((S.u - 0.1) / 1.0) * clamp((S.d - S.u) / 1.2), b = DATA.book, f = DATA.film, cx = W / 2;
  if (a <= 0) return;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.2, a: 0.35 * a, cx, cy: 420, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 300, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, 400, { size: 84, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  const p2 = clamp((S.u - 0.8) / 0.8) * a, p3 = clamp((S.u - 1.5) / 0.8) * a;
  zhen('闭合 4096 与 42 喉口余归纳', cx, 480, { size: 36, align: 'center', c: C.white, a: p2 });
  txt('Closed 4096 and Throat-42 Coinduction', cx, 530, { size: 28, fam: F.disp, w: 700, align: 'center', c: C.white, a: p2 * 0.9, ls: 1 });
  txt(`FILM · ${f.title.toUpperCase()}`, cx, 620, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p3, ls: 3 });
  zhen(f.title_zh, cx, 664, { size: 28, align: 'center', c: C.white, a: p3 });
};

/* ---------------- poster ---------------- */
FILM.poster = () => {
  const sc = TL.scenes[0], t = sc.start + 8;
  background(t, sc, 0, 8);
  grid(t, 0.35);
  txt(DATA.film.title_zh, W / 2, 190, { size: 92, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), W / 2, 270, { size: 44, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 2, ls: 6 });
  ctx.save(); ctx.translate(20, 70); twoPaths(1, 0, 1, 1); ctx.restore();
  bloom(0.5);
  txt(`${DATA.book.code} · FILM`, W / 2, 890, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh} · ${DATA.book.subtitle ? DATA.book.subtitle.zh : ''}`, W / 2, 960, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, Math.round(t * 30), 0, sc);
  post(0);
};
