/* Film · Squeezing Root Two · 夹住根号二 (book omega-math, Pell nested-interval streams). Scenes for theme/film/engine.js.

   What each scene shows, and where it rests in the chapter:
     machine   (p, q) → (p + 2q, p + q) from (1, 1), written as two additions (computed here).
     flip      p² − 2q² = −1, +1, −1, … (ex-om-appd-pell-first-eight, computed here); thm-om-appd-pell-norm
               (LEAN, norm_alternates), shown in general and at D = 2, a = b = c = 1.
     squeeze   (p/q)² − 2 = (p² − 2q²)/q² (hand derivation, argued); the intervals I₀ … I₃, each magnified to full width
               (computed here); thm-om-appd-pell-nesting (LEAN, strict_nesting_iff).
     width     the width 1/(q q′) of rem-om-appd-pell-nesting (hand derivation), its values for k = 0 … 4 (computed
               here); thm-om-appd-pell-width-bounds, part 1 (LEAN, sharp_denominator_modulus).
     rule      a + b√D for (D, a, b) = (2, 1, 1), (3, 1, 1), (2, 2, 1) (computed here); thm-om-appd-pell-nesting (LEAN).
     close     the end card.
   On load, FILM.init recomputes every number on screen by a second route; any disagreement is pushed to
   window.FILM_ERRORS, which stops the render. */
'use strict';

const QP = 'D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.';

/* ---------------- exact integer arithmetic (all numbers on screen come from here) ---------------- */
/* pₖ + qₖ√D = (a + b√D)ᵏ⁺¹ */
function powers(D, a, b, n) { const r = [[a, b]]; while (r.length < n) { const [p, q] = r[r.length - 1]; r.push([a * p + D * b * q, b * p + a * q]); } return r; }
const PELL = powers(2, 1, 1, 9);
const NORM = PELL.map(([p, q]) => p * p - 2 * q * q);
const frs = ([p, q]) => (q === 1 ? String(p) : `${p}/${q}`);
/* I_k between x_k and x_(k+1): ends in order, and which end is the new one */
const IV = PELL.slice(0, -1).map((o, k) => {
  const n = PELL[k + 1], right = n[0] * o[1] > o[0] * n[1];
  return { lo: right ? o : n, hi: right ? n : o, right, den: o[1] * n[1] };
});

FILM.init.push(() => {
  const check = (ok, m) => { if (!ok) window.FILM_ERRORS.push('squeezing-root-two film: ' + m); };
  check((DATA.lean || []).filter(r => r.kind === 'theorem').length === 3, 'three cited theorems');
  let p = 1, q = 1;
  PELL.forEach(([P, Q0], k) => { check(P === p && Q0 === q, `two additions, step ${k}`); const nq = p + q; p = nq + q; q = nq; });
  check(PELL.slice(0, 6).map(r => r.join('/')).join() === '1/1,3/2,7/5,17/12,41/29,99/70', 'fractions');
  check(NORM.every((v, k) => v === (k % 2 ? 1 : -1)), 'norm alternates');
  IV.forEach(({ lo, hi, den }, k) => {
    check(hi[0] * lo[1] - lo[0] * hi[1] === 1 && den === lo[1] * hi[1], `width ${k}`);
    check(lo[0] ** 2 < 2 * lo[1] ** 2 && hi[0] ** 2 > 2 * hi[1] ** 2, `sides ${k}`);
    check(2 * 5 ** k <= den, `product bound ${k}`);
    if (k) check((lo === IV[k - 1].lo) !== (hi === IV[k - 1].hi), `one end moves ${k}`);
  });
  check(IV.slice(0, 5).map(r => r.den).join() === '2,10,60,348,2030', 'widths');
  check(IV[3].den < 1000 && IV[4].den > 1000, 'a thousandth at step 4');
});
Object.assign(FILM.speed, { machine: 0.025, flip: 0.014, squeeze: 0.016, width: 0.014, rule: 0.016, close: 0.025 });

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

/* ======================================================================= */
/*                         scene 1 · TWO WHOLE NUMBERS                       */
/* ======================================================================= */
SCENES.machine = S => {
  title(S, 'p² − 2q² = ±1');
  const a = clamp((S.u - lineAt(S, 0).s + 0.2) / 0.6) * clamp((S.d - S.u) / 0.5);
  if (a <= 0) return;
  if (S.u > lineAt(S, 1).s - 0.3) badge(clamp((S.u - lineAt(S, 1).s + 0.3) / 0.5) * clamp((S.d - S.u) / 0.5), 'computed');
  /* line 0: root two on the line, between two brackets that close in */
  const oa = a * (1 - at(S, 1, 0.5, -0.3));
  if (oa > 0.003) {
    const y = 520, k = ease(at(S, 0, 3.2, 1.6)), x0 = 260, x1 = 1660, X = v => x0 + (v - 1) / 0.5 * (x1 - x0);
    line(x0 - 60, y, x1 + 60, y, C.dim, oa, 2);
    txt('√2', X(Math.SQRT2), y - 70, { size: 64, fam: F.math, w: 700, align: 'center', c: C.white, a: oa });
    dashed(X(Math.SQRT2), y - 50, X(Math.SQRT2), y + 50, C.white, oa * 0.8);
    const l = lerp(X(1), X(1.4), k), r = lerp(X(1.5), X(17 / 12), k);
    [[l, C.cyan, 1], [r, C.mag, -1]].forEach(([x, col, s]) => { line(x, y - 60, x, y + 60, col, oa, 6); line(x, y - 60, x + 18 * s, y - 60, col, oa, 6); line(x, y + 60, x + 18 * s, y + 60, col, oa, 6); });
  }
  /* lines 1 and 2: the register and its two additions */
  const ra = a * at(S, 1, 0.6);
  if (ra <= 0.003) return;
  const T = ['Three, two', 'Seven, five', 'Seventeen, twelve'].map(s => phraseAt(S, 2, s));
  const done = T.filter(t => S.u >= t).length, step = done, now = PELL[step];
  panel(150, 200, 800, 380, ra, C.cyan, 'STATE · 状态');
  [['p', now[0], 350, C.white], ['q', now[1], 750, C.white]].forEach(([n, v, x, col]) => {
    txt(n, x, 290, { size: 40, fam: F.math, w: 700, align: 'center', c: C.dim, a: ra });
    box(x - 150, 315, 300, 190, C.cyan, ra, 2.5, 'rgba(0,0,0,0.45)');
    txt(String(v), x, 450, { size: 110, fam: F.orb, w: 900, align: 'center', c: col, a: ra });
  });
  txt(`k = ${step}`, 550, 550, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.now, a: ra * at(S, 2, 0.4) });
  /* the rule, worked on (1, 1) */
  panel(1000, 200, 770, 380, ra, C.mag, 'ONE STEP · 一步');
  const q1 = a * Q(S, 1, 'The new q', 0.5), p1 = a * Q(S, 1, 'The new p', 0.5);
  rich([['new q', C.now], ['  =  p + q', C.white]], 1050, 320, { size: 48, a: q1 });
  txt('1 + 1 = 2', 1050, 375, { size: 34, fam: F.mono, w: 700, c: C.dim, a: q1 });
  rich([['new p', C.now], ['  =  new q + q', C.white]], 1050, 470, { size: 48, a: p1 });
  txt('2 + 1 = 3', 1050, 525, { size: 34, fam: F.mono, w: 700, c: C.dim, a: p1 });
  /* the pairs in a row */
  PELL.slice(0, 4).forEach(([p, q], k) => {
    const ka = a * (k === 0 ? at(S, 2, 0.4) : clamp((S.u - T[k - 1]) / 0.4));
    if (ka <= 0.003) return;
    const x = 330 + k * 420;
    chip(x, 700, 260, 100, `(${p}, ${q})`, k === step ? C.now : C.cyan, ka, 46);
    if (k) arrow(x - 280, 700, x - 142, 700, C.dim, ka, 3);
  });
};

/* ======================================================================= */
/*                          scene 2 · PLUS OR MINUS ONE                      */
/* ======================================================================= */
SCENES.flip = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean checks', 'lean']]);
  const N = 8, when = [phraseAt(S, 0, 'One minus two'), phraseAt(S, 1, 'Nine minus'), phraseAt(S, 1, 'Forty-nine')];
  const shown = k => a * clamp((S.u - (k < 3 ? when[k] : lineAt(S, 2).s + 1.0 + 0.35 * (k - 3))) / 0.4);
  const side = v => (v < 0 ? C.cyan : C.mag);
  /* left: the subtraction written out */
  panel(130, 190, 770, 420, a, C.cyan, 'p² − 2q²');
  [['p', 220], ['q', 330], ['p²', 500], ['2q²', 680], ['', 830]].forEach(([s, x]) => txt(s, x, 268, { size: 26, fam: F.math, w: 700, align: 'right', c: C.dim, a }));
  PELL.slice(0, 5).forEach(([p, q], k) => {
    const ka = shown(k), y = 325 + k * 58;
    [[p, 220, C.white], [q, 330, C.white], [p * p, 500, C.white], [2 * q * q, 680, C.white]].forEach(([v, x, c]) =>
      txt(String(v), x, y, { size: 36, fam: F.mono, w: 700, align: 'right', c, a: k < 3 && x < 400 ? a : ka }));
    txt('−', 545, y, { size: 36, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ka });
    txt(NORM[k] < 0 ? '−1' : '+1', 850, y, { size: 40, fam: F.mono, w: 700, align: 'right', c: side(NORM[k]), a: ka });
  });
  /* right: the same difference, bouncing */
  panel(950, 190, 820, 420, a, C.mag, 'STEP k = 0 … 7 · 第 k 步');
  const X = k => 1070 + k * 90, Y = v => 400 - 110 * v;
  [1, 0, -1].forEach(v => { line(1010, Y(v), 1740, Y(v), C.dim, a * (v ? 0.8 : 0.35), v ? 2 : 1.2); txt(v > 0 ? '+1' : minus(v), 1000, Y(v) + 10, { size: 28, fam: F.mono, w: 700, align: 'right', c: v > 0 ? C.mag : v < 0 ? C.cyan : C.dim, a }); });
  for (let k = 0; k < N; k++) {
    const ka = shown(k);
    if (k) line(X(k - 1), Y(NORM[k - 1]), X(k), Y(NORM[k]), C.white, ka * 0.5, 2);
    dot(X(k), Y(NORM[k]), 20, NORM[k] < 0 ? 'c' : 'm', ka);
    txt(String(k), X(k), 580, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ka });
  }
  /* Lean: the general statement and its instance */
  const la = a * at(S, 2, 0.6);
  panel(130, 640, 1640, 225, la, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(160, 712, QP + 'norm_alternates', la);
  txt('a² + c = D b²  ⟹  pₖ² + cᵏ⁺¹ = D qₖ²  (k even · 偶),   D qₖ² + cᵏ⁺¹ = pₖ²  (k odd · 奇)', 160, 772, { size: 31, fam: F.math, w: 700, c: C.white, a: la });
  const ia = a * Q(S, 2, 'differ by one', 0.6);
  rich([['D = 2, a = b = c = 1:   ', C.dim], ['p² + 1 = 2q²', C.cyan], ['   ·   ', C.dim], ['2q² + 1 = p²', C.mag]], 160, 836, { size: 34, a: ia });
};

/* ======================================================================= */
/*                          scene 3 · ONE END AT A TIME                      */
/* ======================================================================= */
/* the intervals as rows, each magnified to the same width; the next one is the thick piece inside */
SCENES.squeeze = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'argued'], [1, null, 'computed'], [3, 'Lean checks', 'lean']]);
  rich([['(p/q)² − 2  =  (p² − 2q²)/q²  =  ', C.white], ['−1/q²', C.cyan], ['  or  ', C.white], ['+1/q²', C.mag]], W / 2, 212, { size: 38, align: 'center', a: a * at(S, 0, 0.6) });
  /* line 0: the squares of the first four fractions, on their sides of 2 */
  const sq = a * at(S, 0, 0.6) * (1 - at(S, 1, 0.5, -0.4));
  if (sq > 0.003) {
    line(300, 540, 1620, 540, C.white, sq * 0.8, 2.5);
    txt('2', 240, 556, { size: 48, fam: F.mono, w: 700, align: 'center', c: C.white, a: sq });
    PELL.slice(0, 4).forEach(([p, q], k) => {
      const ka = sq * clamp((S.u - [phraseAt(S, 0, 'falls short'), phraseAt(S, 0, 'then over'), phraseAt(S, 0, 'then short'), phraseAt(S, 0, 'each time')][k]) / 0.4);
      const up = NORM[k] > 0, x = 470 + k * 330, col = up ? C.mag : C.cyan, yy = up ? 420 : 660;
      chip(x, yy, 290, 96, frs([p * p, q * q]), col, ka, 44);
      txt(k ? `(${p}/${q})²` : '1²', x, up ? yy - 66 : yy + 88, { size: 32, fam: F.math, w: 700, align: 'center', c: C.dim, a: ka });
      line(x, up ? yy + 48 : yy - 48, x, 540, col, ka * 0.8, 3);
      txt(k ? `${up ? '+' : '−'}1/${q * q}` : '−1', x + 14, up ? 512 : 590, { size: 26, fam: F.mono, w: 700, c: col, a: ka });
    });
  }
  const x0 = 430, x1 = 1480, val = f => f[0] / f[1];
  const T = [lineAt(S, 1).s, phraseAt(S, 2, 'The next step'), phraseAt(S, 2, 'The one after'), lineAt(S, 3).s + 1.2];
  const rowY = k => 300 + k * 122;
  for (let k = 0; k < 4; k++) {
    const ka = a * clamp((S.u - T[k]) / 0.6);
    if (ka <= 0.003) continue;
    const I = IV[k], y = rowY(k), X = v => x0 + (v - val(I.lo)) / (val(I.hi) - val(I.lo)) * (x1 - x0);
    if (k) {                               // where this row sits in the row above
      const J = IV[k - 1], U = v => x0 + (v - val(J.lo)) / (val(J.hi) - val(J.lo)) * (x1 - x0), yy = rowY(k - 1);
      line(U(val(I.lo)), yy, U(val(I.hi)), yy, C.blue, ka, 12);
      dashed(U(val(I.lo)), yy + 10, x0, y - 26, C.dim, ka * 0.7, 1.5); dashed(U(val(I.hi)), yy + 10, x1, y - 26, C.dim, ka * 0.7, 1.5);
    }
    line(x0, y, x1, y, C.white, ka * 0.6, 3);
    const r2 = X(Math.SQRT2);
    dashed(r2, y - 26, r2, y + 26, C.white, ka, 2.5);
    if (k === 0) txt('√2', r2 + 12, y - 20, { size: 30, fam: F.math, w: 700, c: C.white, a: ka });
    [[I.lo, x0, C.cyan, 'right', -46, !I.right], [I.hi, x1, C.mag, 'left', 46, I.right]].forEach(([f, x, col, al, dx, fresh]) => {
      line(x, y - 24, x, y + 24, col, ka, 6);
      txt(frs(f), x + dx, y + 14, { size: 40, fam: F.mono, w: 700, align: al, c: col, a: ka });
      if (fresh && k) ring(x, y, 34, C.now, ka * (S.u < (T[k + 1] || 1e9) ? 1 : 0.35), 3);
    });
    txt(`k = ${k}`, 130, y + 12, { size: 26, fam: F.mono, w: 700, c: C.dim, a: ka });
  }
  txt('square < 2 · 平方小于 2', x0 - 26, 262, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: a * at(S, 1, 0.6) });
  txt('square > 2 · 平方大于 2', x1 + 60, 262, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.mag, a: a * at(S, 1, 0.6) });
  const la = a * at(S, 3, 0.6);
  panel(130, 722, 1640, 150, la, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(160, 788, QP + 'strict_nesting_iff', la);
  rich([['xₖ = pₖ/qₖ', C.dim], ['      x₂ₙ < x₂ₙ₊₂', C.cyan], [' < ', C.white], ['x₂ₙ₊₃ < x₂ₙ₊₁', C.mag]], 680, 788, { size: 34, a: la });
  rich([['(x₂ₙ)² < 2', C.cyan], ['   ·   ', C.dim], ['2 < (x₂ₙ₊₁)²', C.mag], ['   ·   every n · 对一切 n', C.dim]], 680, 844, { size: 30, a: a * Q(S, 3, 'on its own side', 0.6) });
};

/* ======================================================================= */
/*                               scene 4 · HOW TIGHT                         */
/* ======================================================================= */
SCENES.width = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'argued'], [0, 'a half', 'computed'], [1, 'Lean checks', 'lean'], [2, null, 'computed']]);
  panel(130, 190, 1640, 450, a, C.cyan, 'WIDTH = 1 / (q · next q) · 宽度');
  const heads = [['k', 190, 'center'], ['interval · 区间', 390, 'center'], ['q · next q', 760, 'center'], ['width, to one scale · 宽度（同一比例）', 1010, 'left']];
  heads.forEach(([s, x, al]) => txt(s, x, 268, { size: 24, fam: F.zh, w: 700, align: al, c: C.dim, a }));
  const T = [phraseAt(S, 0, 'a half'), phraseAt(S, 0, 'a tenth'), phraseAt(S, 0, 'a sixtieth'), lineAt(S, 2).s, phraseAt(S, 2, 'stop at step four')];
  const pick = a * Q(S, 2, 'stop at step four', 0.5);
  for (let k = 0; k < 5; k++) {
    const I = IV[k], y = 330 + k * 66, ka = a * clamp((S.u - T[k]) / 0.4), hot = k === 4;
    if (ka <= 0.003) continue;
    if (hot) fillBox(145, y - 42, 1610, 60, C.now, pick * 0.14);
    txt(String(k), 190, y, { size: 32, fam: F.mono, w: 700, align: 'center', c: hot ? C.now : C.dim, a: ka });
    rich([[frs(I.lo), C.cyan], ['  …  ', C.dim], [frs(I.hi), C.mag]], 390, y, { size: 34, fam: F.mono, align: 'center', a: ka });
    txt(`${PELL[k][1]} × ${PELL[k + 1][1]} = ${I.den}`, 760, y, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.white, a: ka });
    const w = 560 * 2 / I.den;               // 560 px for the width 1/2
    fillBox(1010, y - 26, Math.max(1, w), 32, hot ? C.now : C.cyan, ka * 0.85);
    txt(`1/${I.den}`, 1010 + w + 18, y, { size: 32, fam: F.mono, w: 700, c: hot ? C.now : C.white, a: ka });
  }
  txt('< 1/1000', 1230, 330 + 4 * 66, { size: 34, fam: F.mono, w: 700, c: C.now, a: pick });
  const la = a * at(S, 1, 0.6);
  panel(130, 670, 1640, 190, la, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(160, 738, QP + 'sharp_denominator_modulus', la);
  txt('a² + c = D b²  ⟹  2ab²(4a² + c)ᵏ ≤ qₖ · qₖ₊₁', 860, 738, { size: 32, fam: F.math, w: 700, c: C.white, a: la });
  const ia = a * Q(S, 1, 'at least', 0.5);
  rich([['D = 2, a = b = c = 1:   ', C.dim], ['2 · 5ᵏ ≤ qₖ · qₖ₊₁', C.lean], ['       2 ≤ 2,   10 ≤ 10,   50 ≤ 60,   250 ≤ 348', C.dim]], 160, 815, { size: 32, a: ia });
};

/* ======================================================================= */
/*                             scene 5 · THE GENERAL RULE                    */
/* ======================================================================= */
const TRACKS = [
  { D: 2, a: 1, b: 1, lo: 0.9, hi: 1.6 },
  { D: 3, a: 1, b: 1, lo: 0.8, hi: 2.2 },
  { D: 2, a: 2, b: 1, lo: 1.3, hi: 2.1 }
];
TRACKS.forEach(t => { t.pq = powers(t.D, t.a, t.b, 4); t.ok = t.a > 0 && t.a * t.a < t.D * t.b * t.b; });
FILM.init.push(() => {
  const same = TRACKS.map(t => t.pq.map(([p, q]) => (p * p < t.D * q * q ? '<' : '>')).join(''));
  if (same.join() !== '<><>,<><>,>>>>' || TRACKS.map(t => t.ok).join() !== 'true,true,false') window.FILM_ERRORS.push('squeezing-root-two film: the three number lines');
});
const gcdN = (x, y) => (y ? gcdN(y, x % y) : x);
SCENES.rule = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean checks', 'lean'], [2, null, 'computed']]);
  const T = [phraseAt(S, 0, 'Each step'), phraseAt(S, 0, 'take a plus'), phraseAt(S, 1, 'and only then')];
  TRACKS.forEach((t, i) => {
    const ka = a * clamp((S.u - T[i]) / 0.5), y = 275 + i * 140, x0 = 700, x1 = 1420, X = v => x0 + (v - t.lo) / (t.hi - t.lo) * (x1 - x0);
    if (ka <= 0.003) return;
    const hot = i === 0 ? a * at(S, 2, 0.5) : 0;
    if (hot > 0) box(130, y - 70, 1640, 130, C.now, hot, 2.5);
    const mult = `${t.a} + ${t.b === 1 ? '' : t.b}√${t.D}`;
    txt(mult, 170, y + 6, { size: 46, fam: F.math, w: 700, c: C.white, a: ka });
    rich([[`${t.a * t.a}`, C.white], [t.ok ? ' < ' : ' > ', t.ok ? C.cyan : C.mag], [`${t.D * t.b * t.b}`, C.white]], 470, y + 6, { size: 42, fam: F.mono, a: ka });
    line(x0, y, x1, y, C.dim, ka, 2);
    const r = X(Math.sqrt(t.D));
    dashed(r, y - 36, r, y + 16, C.white, ka, 2.5);
    txt(`√${t.D}`, r, y - 42, { size: 24, fam: F.math, w: 700, align: 'center', c: C.white, a: ka });
    t.pq.forEach(([p, q], k) => {
      const da = ka * clamp((S.u - T[i] - 0.4 - 0.35 * k) / 0.4), below = p * p < t.D * q * q, g = gcdN(p, q), x = X(p / q);
      dot(x, y, 13, below ? 'c' : 'm', da);
      if (k < 3) txt(frs([p / g, q / g]), x, y + 42, { size: 24, fam: F.mono, w: 700, align: 'center', c: below ? C.cyan : C.mag, a: da });
    });
    txt(t.ok ? 'both sides · 两侧交替' : 'one side only · 全在一侧', 1460, y + 8, { size: 26, fam: F.zh, w: 700, c: t.ok ? C.cyan : C.mag, a: ka * clamp((S.u - T[i] - 1.6) / 0.4) });
  });
  const la = a * at(S, 1, 0.6);
  panel(130, 655, 1640, 200, la, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(160, 725, QP + 'strict_nesting_iff', la);
  rich([['pₖ + qₖ√D = (a + b√D)ᵏ⁺¹,   xₖ = pₖ/qₖ,   D, a, b ∈ ℕ', C.dim]], 680, 725, { size: 28, a: la });
  rich([['x₂ₙ < x₂ₙ₊₂ < x₂ₙ₊₃ < x₂ₙ₊₁,  (x₂ₙ)² < D < (x₂ₙ₊₁)²', C.white], ['   ⟺   ', C.lean], ['0 < a  and  a² < D b²', C.lean]], 160, 805, { size: 34, a: a * Q(S, 1, 'when a is positive', 0.5) });
};

/* ======================================================================= */
/*                                 scene 6 · LEDGER                          */
/* ======================================================================= */
SCENES.close = S => endCard(S, '佩尔嵌套区间流与可计算实数', 'Pell Nested-Interval Streams and Computable Reals');

/* ======================================================================= */
/*                                   poster                                  */
/* ======================================================================= */
FILM.poster = () => {
  const sc = TL.scenes[2], t = sc.start + 8;
  background(t, sc, 2, 8);
  txt(DATA.film.title_zh, W / 2, 260, { size: 116, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), W / 2, 360, { size: 58, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 2, ls: 6 });
  const x0 = 420, x1 = 1500, val = f => f[0] / f[1];
  [0, 1, 2].forEach(k => {
    const I = IV[k], y = 500 + k * 140, X = v => x0 + (v - val(I.lo)) / (val(I.hi) - val(I.lo)) * (x1 - x0), J = IV[k + 1];
    line(x0, y, x1, y, C.white, 0.6, 3);
    if (k < 2) {
      line(X(val(J.lo)), y, X(val(J.hi)), y, C.blue, 1, 14);
      dashed(X(val(J.lo)), y + 12, x0, y + 110, C.dim, 0.8, 2); dashed(X(val(J.hi)), y + 12, x1, y + 110, C.dim, 0.8, 2);
    }
    dashed(X(Math.SQRT2), y - 30, X(Math.SQRT2), y + 30, C.white, 1, 3);
    line(x0, y - 28, x0, y + 28, C.cyan, 1, 7); line(x1, y - 28, x1, y + 28, C.mag, 1, 7);
    txt(frs(I.lo), x0 - 32, y + 20, { size: 58, fam: F.mono, w: 700, align: 'right', c: C.cyan });
    txt(frs(I.hi), x1 + 32, y + 20, { size: 58, fam: F.mono, w: 700, c: C.mag });
  });
  txt('√2', x0 + (Math.SQRT2 - 1) / 0.5 * (x1 - x0), 455, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white });
  bloom(0.5);
  txt(`${DATA.book.code} · FILM`, W / 2, 930, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh} · 佩尔嵌套区间流与可计算实数`, W / 2, 985, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, Math.round(t * 30), 2, sc);
  post(0);
};
