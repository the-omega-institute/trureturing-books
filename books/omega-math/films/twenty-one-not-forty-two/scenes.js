/* Film · Twenty-One, Not Forty-Two · 是 21，不是 42 (book omega-math, divided-power derivatives on the jet ring).
   Scenes for theme/film/engine.js.

   What each scene shows, and where it rests in the chapter:
     ladder    Horner's scheme for P = x⁴ − 3x² + 5x + 7 at 2 + η, η³ = 0 (ex-om-appd-quartic-jet, computed here).
     pairs     P″(2) = 42 (computed here); C(4, 2) = 6 unordered against 4 · 3 = 12 ordered picks and the two sums
               24 − 3 and 48 − 6 (the chapter's hand derivation, argued; the numbers computed here).
     rule      Pascal's triangle (computed here); thm-om-appd-jet-taylor, part 3 (LEAN, increment_substitution).
     two       P″ = 2 P^[2] = 0 when 1 + 1 = 0 (hand derivation, argued); X³ + ωX² + 1 at x = 1 over the field with four
               elements (ex-om-appd-f4-jet, computed here), after the chapter's shortest example (x + η)² = (x², 0, 1).
     close     the end card.
   On load, FILM.init recomputes every number on screen by a second route; any disagreement is pushed to
   window.FILM_ERRORS, which stops the render. */
'use strict';

const LEAN_READ = 'D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.increment_substitution';

/* ---------------- exact arithmetic: the integers, and 𝔽₄ = {0, 1, ω, ω + 1} written 0, 1, 2, 3 ---------------- */
const ZZ = { add: (a, b) => a + b, mul: (a, b) => a * b, show: n => String(n).replace('-', '−') };
const F4 = { add: (a, b) => a ^ b, mul: (a, b) => (a && b ? 1 + ((a + b - 2) % 3) : 0), show: v => ['0', '1', 'ω', 'ω+1'][v] };
/* the rows of Horner's scheme for P(x + η), coefficients from the top */
function horner(R, c, x) {
  const rows = [[c[0], 0, 0]];
  for (let i = 1; i < c.length; i++) { const [a, b, d] = rows[i - 1]; rows.push([R.add(R.mul(x, a), c[i]), R.add(a, R.mul(x, b)), R.add(b, R.mul(x, d))]); }
  return rows;
}
const QUART = { R: ZZ, c: [1, 0, -3, 5, 7], x: 2 }, CUBIC = { R: F4, c: [1, 2, 0, 1], x: 1 };
[QUART, CUBIC].forEach(p => { p.rows = horner(p.R, p.c, p.x); p.out = p.rows[p.rows.length - 1]; });
const binom = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
const PAIRS = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) PAIRS.push([i, j]);

FILM.init.push(() => {
  const check = (ok, m) => { if (!ok) window.FILM_ERRORS.push('twenty-one film: ' + m); };
  check((DATA.lean || []).filter(r => r.kind === 'theorem').length === 1, 'one cited theorem');
  check(QUART.rows.map(r => r.join()).join(' ') === '1,0,0 2,1,0 1,4,1 7,9,6 21,25,21', 'the integer ladder');
  /* second route: binomial expansion, coefficient by coefficient */
  const read = (p, k) => p.c.reduce((s, v, i) => {
    const m = p.c.length - 1 - i; if (m < k) return s;
    let t = v; for (let j = 0; j < m - k; j++) t = p.R.mul(t, p.x);
    for (let j = 0, u = t; j < binom(m, k); j++) s = p.R.add(s, u);
    return s;
  }, 0);
  [QUART, CUBIC].forEach(p => check([0, 1, 2].every(k => read(p, k) === p.out[k]), 'binomial route'));
  check(12 * 4 - 6 === 42 && 6 * 4 - 3 === 21 && 2 * QUART.out[2] === 42, '42 = 2 · 21');
  check(16 - 12 + 10 + 7 === 21 && 4 * 8 - 12 + 5 === 25, 'value and slope');
  check([0, 1, 2, 3].every(x => horner(F4, [1, 0, 0], x)[2].join() === [F4.mul(x, x), 0, 1].join()), 'x² over F4');
  check(PAIRS.length === 6 && binom(4, 2) === 6 && 4 * 3 === 12, 'pairs');
  check(CUBIC.out.map(F4.show).join() === 'ω,1,ω+1' && F4.add(CUBIC.out[2], CUBIC.out[2]) === 0, 'the cubic over F4');
  check(F4.mul(2, 2) === 3 && F4.mul(2, 3) === 1, 'ω² = ω + 1, ω³ = 1');
});
Object.assign(FILM.speed, { ladder: 0.022, pairs: 0.014, rule: 0.016, two: 0.016, close: 0.025 });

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

/* ---------------- the ladder: one row per coefficient, three slots, arrows for “times x” and “times η” ---------------- */
const SLOT = [C.cyan, C.mag, C.now], HEADS = [['1', '常数'], ['η', ''], ['η²', '']];
/* start(i) is the time row i appears; o: x0, y0, dy, dx, xs (what multiplies), size */
function ladder(S, p, start, a, o) {
  if (a <= 0.003) return;
  const X = j => o.x0 + 330 + j * o.dx, Y = i => o.y0 + i * o.dy, bw = o.bw || 150, last = p.c.length - 1;
  txt('coefficient · 系数', o.x0 + 90, o.y0 - 62, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.dim, a });
  HEADS.forEach(([h], j) => txt(h, X(j), o.y0 - 58, { size: 38, fam: F.math, w: 700, align: 'center', c: SLOT[j], a }));
  p.c.forEach((v, i) => {
    txt(p.R.show(v), o.x0 + 90, Y(i) + 14, { size: 40, fam: F.mono, w: 700, align: 'center', c: S.u >= start(i) ? C.white : C.dim, a });
    const ka = a * clamp((S.u - start(i)) / 0.45);
    if (ka <= 0.003) return;
    if (i) for (let j = 0; j < 3; j++) {
      arrow(X(j), Y(i - 1) + 33, X(j), Y(i) - 35, C.dim, ka, 2.5);
      if (j < 2) arrow(X(j) + bw / 2 - 12, Y(i - 1) + 33, X(j + 1) - bw / 2 + 12, Y(i) - 35, C.cyan, ka, 3);
    }
    arrow(o.x0 + 150, Y(i), X(0) - bw / 2 - 8, Y(i), C.dim, ka, 2.5);
    p.rows[i].forEach((r, j) => {
      const end = i === last, col = end ? SLOT[j] : r ? C.white : C.dim;
      box(X(j) - bw / 2, Y(i) - 31, bw, 62, end ? SLOT[j] : C.dim, ka, end ? 3 : 1.5, 'rgba(2,6,16,0.9)');
      txt(p.R.show(r), X(j), Y(i) + 14, { size: 40, fam: F.mono, w: 700, align: 'center', c: col, a: ka });
    });
  });
}

/* ======================================================================= */
/*                             scene 1 · THREE SLOTS                         */
/* ======================================================================= */
SCENES.ladder = S => {
  title(S, '(21, 25, 21)');
  const a = clamp((S.u - lineAt(S, 0).s + 0.2) / 0.6) * clamp((S.d - S.u) / 0.5);
  if (a <= 0) return;
  if (S.u > lineAt(S, 1).s - 0.3) badge(clamp((S.u - lineAt(S, 1).s + 0.3) / 0.5) * clamp((S.d - S.u) / 0.5), 'computed');
  /* the polynomial, moving up when the ladder starts */
  const up = ease(at(S, 1, 0.9, -0.4)), y = lerp(480, 235, up), cx = lerp(W / 2, 530, up), sz = lerp(76, 44, up);
  txt('x⁴ − 3x² + 5x + 7', cx, y, { size: sz, fam: F.math, w: 700, align: 'center', c: C.white, a });
  txt('x = 2', cx, y + lerp(120, 62, up), { size: sz * 0.9, fam: F.math, w: 700, align: 'center', c: C.now, a: a * Q(S, 0, 'Stand at', 0.5) * (1 - up) });
  const ea = a * at(S, 1, 0.6);
  rich([['x = 2 + ', C.white], ['η', C.mag], [',   ', C.dim], ['η³ = 0', C.mag]], 530, 310, { size: 44, align: 'center', a: ea });
  /* how one row is made */
  const la = a * at(S, 2, 0.6);
  panel(130, 370, 800, 330, la, C.cyan, 'ONE ROW · 一行');
  [['double every slot', 'double every slot · 各格乘 2', C.dim], ['add the old value', 'add the left neighbour · 加左邻旧值', C.cyan], ['then add the next', 'add the next coefficient · 加下一个系数', C.white]].forEach(([ph, s, col], i) => {
    const ka = a * Q(S, 2, ph, 0.4), yy = 460 + i * 82;
    if (i === 0) arrow(185, yy - 34, 185, yy + 14, col, ka, 3); else if (i === 1) arrow(160, yy - 34, 212, yy + 14, col, ka, 4); else arrow(160, yy - 10, 212, yy - 10, C.dim, ka, 3);
    txt(s, 245, yy, { size: 32, fam: F.zh, w: 700, c: i ? col : C.white, a: ka });
  });
  const L2 = lineAt(S, 2), step = (L2.e - L2.s) / 4.2;
  ladder(S, QUART, i => (i ? L2.s + step * (i - 0.4) : lineAt(S, 1).s + 2.4), ea, { x0: 1000, y0: 300, dy: 128, dx: 185 });
  /* the reading */
  const ra = a * at(S, 3, 0.6);
  rich([['(', C.dim], ['21', C.cyan], [', ', C.dim], ['25', C.mag], [', ', C.dim], ['21', C.now], [')', C.dim]], 530, 815, { size: 78, fam: F.orb, w: 900, align: 'center', a: ra });
};

/* ======================================================================= */
/*                           scene 2 · PAIRS, NOT ORDERS                     */
/* ======================================================================= */
SCENES.pairs = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed'], [1, null, 'argued']]);
  /* top: slots against derivatives */
  [['value · 函数值', '21', C.cyan, 'The value'], ['slope · 斜率', '25', C.mag, 'the slope'], ['third slot · 第三格', '21', C.now, 'the third slot'], ['second derivative · 二阶导数', '42', C.white, 'the second derivative']].forEach(([s, n, col, ph], i) => {
    const ka = a * Q(S, 0, ph, 0.4), x = 345 + i * 410;
    box(x - 180, 180, 360, 130, col, ka, i > 1 ? 2.5 : 1.5, 'rgba(2,6,16,0.75)');
    txt(n, x, 252, { size: 60, fam: F.orb, w: 900, align: 'center', c: col, a: ka });
    txt(s, x, 292, { size: 23, fam: F.zh, w: 700, align: 'center', c: C.dim, a: ka });
  });
  /* line 0: where 25 and 42 come from */
  const ia = a * (1 - at(S, 1, 0.5, -0.4));
  [['P = x⁴ − 3x² + 5x + 7', '16 − 12 + 10 + 7 = 21', C.cyan, 'The value'], ['P′ = 4x³ − 6x + 5', '32 − 12 + 5 = 25', C.mag, 'the slope'], ['P″ = 12x² − 6', '48 − 6 = 42', C.white, 'the second derivative']].forEach(([s, v, col, ph], i) => {
    const ka = ia * Q(S, 0, ph, 0.4), y = 460 + i * 130;
    txt(s, 300, y, { size: 50, fam: F.math, w: 700, c: col, a: ka });
    txt(v, 1080, y, { size: 44, fam: F.mono, w: 700, c: C.dim, a: ka });
  });
  /* left: four factors and the pairs picked from them */
  const fa = a * at(S, 1, 0.6), t0 = phraseAt(S, 1, 'pick two'), beat = 0.42, live = clamp(Math.floor((S.u - t0) / beat), -1, 5), two = at(S, 2, 0.5);
  panel(130, 345, 1010, 515, fa, C.cyan, '(x + η)⁴');
  const FX = i => 270 + i * 243, cur = live >= 0 ? PAIRS[live] : null;
  for (let i = 0; i < 4; i++) {
    const hot = cur && cur.includes(i);
    box(FX(i) - 100, 415, 200, 84, hot ? C.now : C.dim, fa, hot ? 3 : 1.5, 'rgba(2,6,16,0.8)');
    rich([['x + ', C.white], ['η', hot ? C.now : C.mag]], FX(i), 471, { size: 42, align: 'center', a: fa });
    txt(String(i + 1), FX(i), 402, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a: fa });
  }
  if (cur) { const [i, j] = cur; curve(t => [lerp(FX(i), FX(j), t), 503 + 34 * Math.sin(Math.PI * t)], 24, C.now, fa, 4); }
  PAIRS.forEach(([i, j], k) => {
    const ka = a * clamp((S.u - t0 - k * beat) / 0.3), x = 210 + k * 170;
    chip(x, 606, 140, 62, `${i + 1} ${j + 1}`, C.now, ka, 34);
    const oa = a * two * clamp((S.u - phraseAt(S, 2, 'in order') - 0.12 * k) / 0.3);
    chip(x, 720, 140, 56, `${i + 1} → ${j + 1}`, C.white, oa, 27); chip(x, 788, 140, 56, `${j + 1} → ${i + 1}`, C.white, oa, 27);
    line(x, 639, x, 690, C.dim, oa, 2);
  });
  /* right: the two counts, then the two sums */
  const ca = a * Q(S, 1, 'six pairs', 0.5), da = a * Q(S, 2, 'four, then three', 0.5);
  panel(1170, 345, 600, 235, fa, C.mag, 'HOW MANY · 多少种');
  rich([['pairs · 对:  ', C.dim], ['6', C.now]], 1200, 440, { size: 42, fam: F.zh, a: ca });
  rich([['orders · 先后:  4 × 3 = ', C.dim], ['12', C.white]], 1200, 525, { size: 42, fam: F.zh, a: da });
  const sa = a * at(S, 3, 0.6);
  panel(1170, 605, 600, 255, sa, C.now, 'AT x = 2 · 在 x = 2 处');
  rich([['6·x² − 3', C.white], ['  =  24 − 3  =  ', C.dim], ['21', C.now]], 1200, 705, { size: 38, a: sa });
  rich([['12·x² − 6', C.white], ['  =  48 − 6  =  ', C.dim], ['42', C.white]], 1200, 795, { size: 38, a: sa });
};

/* ======================================================================= */
/*                              scene 3 · EVERY SLOT                         */
/* ======================================================================= */
SCENES.rule = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean checks', 'lean']]);
  /* Pascal's triangle, rows m, columns k */
  const X = k => 560 + k * 170, Y = m => 285 + m * 68, col = Math.min(2, Math.floor(Q(S, 0, 'column k', 1.5) * 2.99)), lit = Q(S, 0, 'column k', 0.4);
  box(X(col) - 62, 232, 124, 366, SLOT[col], a * lit, 3, rgba(SLOT[col], 0.1));
  for (let m = 0; m < 5; m++) {
    txt(`x${'⁰¹²³⁴'[m]}`, 380, Y(m) + 14, { size: 38, fam: F.math, w: 700, align: 'center', c: C.dim, a });
    for (let k = 0; k <= m; k++) txt(String(binom(m, k)), X(k), Y(m) + 14, { size: 46, fam: F.mono, w: 700, align: 'center', c: k < 3 && k <= col && lit > 0.5 ? SLOT[k] : C.white, a: a * at(S, 0, 0.4, 0.12 * (m + k)) });
  }
  ['1', 'η', 'η²', 'η³', 'η⁴'].forEach((h, k) => txt(h, X(k), 215, { size: 36, fam: F.math, w: 700, align: 'center', c: k < 3 ? SLOT[k] : C.dim, a }));
  const la = a * at(S, 1, 0.6);
  panel(130, 610, 1640, 260, la, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(160, 682, LEAN_READ, la, 24);
  txt('any commutative semiring, any P, k ≤ n · 任意交换半环，任意多项式', 1740, 682, { size: 25, fam: F.zh, w: 700, align: 'right', c: C.dim, a: la });
  txt('slot k of P(x + η)   =   P[k](x)', 160, 765, { size: 46, fam: F.math, w: 700, c: C.white, a: la });
  const ba = a * Q(S, 1, 'the k-th divided', 0.5);
  txt('P[k]:  c·Xᵐ  ↦  C(m, k)·c·Xᵐ⁻ᵏ', 160, 835, { size: 36, fam: F.math, w: 700, c: C.lean, a: ba });
  txt('divided derivative · 除幂导数', 1000, 833, { size: 30, fam: F.zh, w: 700, c: C.lean, a: ba });
};

/* ======================================================================= */
/*                           scene 4 · WHEN TWO IS ZERO                      */
/* ======================================================================= */
SCENES.two = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'argued'], [1, null, 'computed']]);
  panel(130, 190, 800, 300, a, C.mag, '1 + 1 = 0');
  txt('1 + 1 = 0', 170, 295, { size: 60, fam: F.orb, w: 900, c: C.mag, a });
  const da = a * Q(S, 0, 'every second derivative', 0.5);
  rich([['(Xᵐ)″ = m(m − 1) Xᵐ⁻² = ', C.white], ['0', C.mag]], 170, 385, { size: 38, a: da });
  txt('m(m − 1) is even · m(m − 1) 总是偶数', 170, 445, { size: 28, fam: F.zh, w: 700, c: C.dim, a: da });
  /* line 0: the shortest example, x² */
  const qa = a * Q(S, 0, 'every second derivative', 0.5) * (1 - at(S, 1, 0.5, -0.4));
  txt('(x + η)² = x² + 2x·η + η²', 1370, 360, { size: 46, fam: F.math, w: 700, align: 'center', c: C.white, a: qa });
  rich([['(', C.dim], ['x²', C.cyan], [',  ', C.dim], ['0', C.mag], [',  ', C.dim], ['1', C.now], [')', C.dim]], 1370, 470, { size: 70, align: 'center', a: qa });
  const fa = a * at(S, 1, 0.6);
  panel(130, 520, 800, 340, fa, C.cyan, 'FOUR NUMBERS · 四个数');
  ['0', '1', 'ω', 'ω+1'].forEach((s, i) => chip(225 + i * 200, 610, 150, 70, s, C.cyan, a * Q(S, 1, ['zero, one', 'one, omega', 'omega, omega', 'omega plus one'][i], 0.4), 38, F.math));
  txt('ω² = ω + 1', 530, 700, { size: 36, fam: F.math, w: 700, align: 'center', c: C.dim, a: fa });
  const pa = a * Q(S, 1, 'A cubic', 0.5);
  txt('X³ + ωX² + 1,   x = 1', 530, 800, { size: 50, fam: F.math, w: 700, align: 'center', c: C.white, a: pa });
  const t0 = phraseAt(S, 1, 'A cubic') + 0.5, step = (lineAt(S, 2).s - t0) / 3;
  ladder(S, CUBIC, i => t0 + step * i, pa, { x0: 1000, y0: 305, dy: 122, dx: 185, bw: 160 });
  /* the reading: the second derivative against the third slot */
  const X2 = 1000 + 330 + 2 * 185, ra = a * Q(S, 2, 'The second derivative', 0.5);
  txt('P″(1) = 0', 1270, 805, { size: 44, fam: F.math, w: 700, align: 'center', c: C.mag, a: ra });
  const ta = a * Q(S, 2, 'the third slot', 0.5);
  arrow(X2, 760, X2, 708, C.now, ta, 4);
  txt('ω + 1', X2, 805, { size: 44, fam: F.math, w: 700, align: 'center', c: C.now, a: ta });
};

/* ======================================================================= */
/*                                 scene 5 · LEDGER                          */
/* ======================================================================= */
SCENES.close = S => endCard(S, '幂零射流环上的除幂导数', 'Divided-Power Derivatives on the Nilpotent Jet Ring');

/* ======================================================================= */
/*                                   poster                                  */
/* ======================================================================= */
FILM.poster = () => {
  const sc = TL.scenes[0], t = sc.start + 20;
  background(t, sc, 0, 8);
  const x = 520;
  txt('是 21，', x, 330, { size: 130, fam: F.zh, w: 900, align: 'center', c: C.now, ab: 4 });
  txt('不是 42', x, 480, { size: 130, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt('TWENTY-ONE,', x, 590, { size: 50, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 2, ls: 5 });
  txt('NOT FORTY-TWO', x, 655, { size: 50, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 2, ls: 5 });
  txt('x⁴ − 3x² + 5x + 7,   x = 2 + η', x, 765, { size: 38, fam: F.math, w: 700, align: 'center', c: C.white });
  ladder({ u: 100 }, QUART, () => 0, 1, { x0: 1000, y0: 300, dy: 128, dx: 185 });
  bloom(0.5);
  txt(`${DATA.book.code} · FILM`, x, 880, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  hud(t, Math.round(t * 30), 0, sc);
  post(0);
};
