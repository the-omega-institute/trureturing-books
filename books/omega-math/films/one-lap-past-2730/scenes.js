/* Film · One Lap Past 2730 · 越过 2730 的那一圈 (book omega-math, secs sec-om-appd-idempotent-basis to
   sec-om-appd-limb-expansion). Scenes for theme/film/engine.js.

   What each scene shows, and where it rests (all in those sections of the book):
     sum       777 + 2026 and 2 · 3 · 5 · 7 · 13 = 2730 (computed here).
     split     the third pair of example ex-om-appd-crt-three-pairs: the residue tuples and their channelwise sum.
     glue      the switches of example ex-om-appd-crt-ring-iso and the reconstruction 19183 = 7 · 2730 + 73 (computed
               here); part 1 of thm-om-appd-crt-gluing (LEAN, finite_crt_gluing).
     lap       2803 = 2730 + 73 has the residue tuple of 73 (computed here); 73 < 777 shows that a lap was passed.
     limbs     example ex-om-appd-limb-worked: the limbs 820, 2616, 405, 49 of 10¹² (computed here); no carry between
               channels, carries between limbs, as the end of sec-om-appd-limb-expansion says.
     close     the end card with the cited theorem.
   On load, FILM.init recomputes every number on screen by a second route; any disagreement is pushed to
   window.FILM_ERRORS, which stops the render. */
'use strict';

const LAP_LEAN = 'D5/S3/Factorization/PrimePowers/FiniteCompatibleCrt.finite_crt_gluing';

/* ---------------- exact integer arithmetic (all numbers on screen come from here) ---------------- */
const PR = [2, 3, 5, 7, 13], M = PR.reduce((s, p) => s * p, 1), A = 777, B = 2026, SUM = A + B;
const res = n => PR.map(p => n % p);
const RA = res(A), RB = res(B), RS = RA.map((r, i) => (r + RB[i]) % PR[i]);
const SW = PR.map(p => { const c = M / p; let x = 1; while ((c * x) % p !== 1) x++; return c * x; });      // the switches
const TERMS = RS.map((r, i) => r * SW[i]), TOTAL = TERMS.reduce((s, v) => s + v, 0), LAPS = Math.floor(TOTAL / M), BACK = TOTAL % M;
const TEN12 = 1e12;                                                                                         // below 2⁵³, exact
const LIMBS = []; for (let q = TEN12; q > 0; q = Math.floor(q / M)) LIMBS.push({ n: q, l: q % M, q: Math.floor(q / M) });

FILM.init.push(() => {
  const check = (ok, m) => { if (!ok) window.FILM_ERRORS.push('one-lap-past-2730 film: ' + m); };
  const r = leanCite(LAP_LEAN);
  check((DATA.lean || []).length === 1 && r && r.kind === 'theorem', 'the cited theorem');
  check(M === 2730 && SUM === 2803 && SUM === M + 73, '2730 and 2803');
  check(RA.join() === '1,0,2,0,10' && RB.join() === '0,1,1,3,11' && RS.join() === '1,1,3,3,8', 'residue tuples');
  check(SW.join() === '1365,910,546,1170,1470', 'switches');
  SW.forEach((e, i) => PR.forEach((p, j) => check(e % p === (i === j ? 1 : 0), `switch ${e} on dial ${p}`)));
  check(TERMS.join() === '1365,910,1638,3510,11760' && TOTAL === 19183 && LAPS === 7 && BACK === 73, '19183 = 7 · 2730 + 73');
  /* by search: 73 is the only number below 2730 with these remainders, and 2803 has the same ones */
  const hits = []; for (let n = 0; n < M; n++) if (res(n).join() === RS.join()) hits.push(n);
  check(hits.join() === '73' && res(SUM).join() === RS.join() && BACK < A, 'only 73, and 2803 looks the same');
  /* the limbs again, with big integers and from the top */
  const m = BigInt(M), n = 10n ** 12n;
  check(LIMBS.map(x => x.l).join() === '820,2616,405,49' && LIMBS[3].q === 0, 'limbs of 10^12');
  check(LIMBS.map(x => x.n).join() === '1000000000000,366300366,134175,49', 'quotients of 10^12');
  check([...LIMBS].reverse().reduce((s, x) => s * m + BigInt(x.l), 0n) === n && m ** 3n <= n && n < m ** 4n, 'limbs add back to 10^12');
});
Object.assign(FILM.speed, { sum: 0.02, split: 0.014, glue: 0.012, lap: 0.016, limbs: 0.016, close: 0.025 });

/* ---------------- helpers ---------------- */
const fade = S => clamp(S.u / 0.5) * clamp((S.d - S.u) / 0.5);
const zhen = (s, x, y, o = {}) => txt(s, x, y, Object.assign({ size: 24, fam: F.zh, w: 700, c: C.dim }, o));
function rich(parts, x, y, o = {}) {
  const size = o.size || 30, fam = o.fam || F.math, w = o.w || 700, a = o.a == null ? 1 : o.a;
  let cx = x;
  const tot = parts.reduce((s, p) => s + tw(p[0], size, fam, w), 0);
  if (o.align === 'center') cx = x - tot / 2; else if (o.align === 'right') cx = x - tot;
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
const tenPow = '10¹²', group = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const CX = i => 280 + 340 * i;
/* one dial with p marks, 0 at the top; o: from (open dot), steps and prog (arc), land (filled dot), num (shown inside) */
function dial(cx, cy, R, p, a, o = {}) {
  if (a <= 0.003) return;
  const at0 = k => [cx + R * Math.sin(TAU * k / p), cy - R * Math.cos(TAU * k / p)], c = o.col || C.cyan;
  ring(cx, cy, R, C.dim, a * 0.8, 2);
  for (let k = 0; k < p; k++) { const [x, y] = at0(k); fillBox(x - 4, y - 4, 8, 8, C.dim, a); }
  if (R > 80) txt('0', cx, cy - R - 14, { size: 19, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  if (o.steps && o.prog > 0) {
    const t0 = TAU * o.from / p - Math.PI / 2, t1 = t0 + TAU * o.steps / p * ease(o.prog), r = R - 16;
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, r, t0, t1); ctx.stroke(); ctx.restore();
  }
  if (o.from != null && o.fromA > 0) { const [x, y] = at0(o.from); ring(x, y, 12, C.white, a * o.fromA, 3.5); }
  if (o.land != null && o.landA > 0) { const [x, y] = at0(o.land); ctx.globalAlpha = a * o.landA; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; dot(x, y, 24, 'c', a * o.landA * 0.7); }
  if (o.num != null) txt(String(o.num), cx, cy + 22, { size: R * 0.62, fam: F.disp, w: 700, align: 'center', c: o.numCol || C.white, a: a * (o.numA == null ? 1 : o.numA) });
}
function title(S) {
  const u = S.u, L0 = lineAt(S, 0), ta = clamp(u / 0.5) * (1 - clamp((u - L0.s + 0.25) / 0.6));
  if (ta <= 0) return;
  const p = clamp(u / 1.3);
  txt(`${DATA.book.code} · FILM`, W / 2, 330, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
  txt(DATA.film.title_zh, W / 2, 480, { size: 92, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
  txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 580, { size: 54, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 6, ab: 2 });
}

/* ---------------- scene 1 · ONE SUM, FIVE CLOCKS ---------------- */
SCENES.sum = S => {
  title(S);
  const a = clamp((S.u - lineAt(S, 0).s + 0.2) / 0.6) * clamp((S.d - S.u) / 0.5);
  if (a <= 0) return;
  badgeQ(S, [[0, 'Seven hundred', 'computed']]);
  rich([[String(A), C.white], [' + ', C.dim], [String(B), C.cyan], [' = ?', C.dim]], W / 2, 290, { size: 92, fam: F.disp, align: 'center', a });
  const words = ['have two', 'three, five', 'five, seven', 'seven and', 'thirteen marks'];
  PR.forEach((p, i) => {
    dial(CX(i), 510, 105, p, a * Q(S, 0, 'five small clocks', 0.5, 0.15 * i), { num: p, numCol: C.cyan, numA: Q(S, 1, words[i], 0.4) });
  });
  rich([['2 · 3 · 5 · 7 · 13 = ', C.white], [String(M), C.now]], W / 2, 755, { size: 56, align: 'center', a: a * Q(S, 1, 'Multiply those', 0.6) });
};

/* ---------------- scene 2 · SPLIT AND ADD ---------------- */
SCENES.split = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  const wA = ['one, zero, two', 'zero, two, zero', 'two, zero, ten', 'zero, ten', 'ten.'], wB = ['zero, one, one', 'one, one, three', 'one, three, eleven', 'three, eleven', 'eleven.'];
  const wS = ['One, one', 'one, three', 'three, three', 'three, eight', 'eight. No'];
  const add = i => (i === 4 ? Q(S, 2, 'ten plus eleven', 2.2) : Q(S, 2, 'each clock adds', 1.2, 0.25 * i)), last = Q(S, 2, 'On the last dial', 0.5) * (1 - at(S, 3, 0.4));
  PR.forEach((p, i) => {
    const q = add(i), qa = Q(S, 0, wA[i], 0.4), qb = Q(S, 1, wB[i], 0.4), done = clamp(q * 4 - 3);
    if (i === 4) fillBox(CX(4) - 150, 200, 300, 610, C.now, a * last * 0.07);
    dial(CX(i), 345, 100, p, a, { from: RA[i], fromA: qa, steps: RB[i], prog: q, land: RS[i], landA: done, num: RS[i], numA: done, numCol: C.cyan });
    zhen(`÷ ${p}`, CX(i), 492, { size: 28, align: 'center', a });
    txt(String(RA[i]), CX(i), 568, { size: 44, fam: F.mono, w: 700, align: 'center', c: C.white, a: a * qa });
    txt(`+ ${RB[i]}`, CX(i), 630, { size: 44, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: a * qb });
    line(CX(i) - 80, 650, CX(i) + 80, 650, C.dim, a * clamp(q * 3), 2);
    txt(i === 4 ? '21 → 8' : String(RS[i]), CX(i), 708, { size: 48, fam: F.mono, w: 700, align: 'center', c: C.now, a: a * done });
  });
  zhen('777', 95, 566, { size: 30, c: C.white, a: a * at(S, 0, 0.5) });
  zhen('2026', 95, 628, { size: 30, c: C.cyan, a: a * at(S, 1, 0.5) });
  const f = a * at(S, 3, 0.4);
  if (f > 0.003) {
    rich([['(', C.dim]].concat(RS.flatMap((r, i) => [[String(r), C.now], [i < 4 ? ', ' : ')', C.dim]])), W / 2, 800, { size: 52, fam: F.mono, align: 'center', a: f * Q(S, 3, wS[0], 0.4) });
    zhen('no waiting · 互不等待', 1420, 796, { size: 26, c: C.white, a: a * Q(S, 3, 'No clock', 0.5) });
  }
};

/* ---------------- scene 3 · BACK TO ONE NUMBER ---------------- */
SCENES.glue = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  /* left: the switches against the five dials */
  const g = a * at(S, 0, 0.6), own = Q(S, 0, 'reads one', 0.5), oth = Q(S, 0, 'zero on the other', 0.5);
  panel(130, 185, 760, 440, g, C.cyan, 'FIVE SWITCHES · 五个开关');
  PR.forEach((p, j) => zhen(`÷ ${p}`, 400 + j * 100, 262, { size: 27, align: 'center', a: g }));
  SW.forEach((e, i) => {
    const y = 325 + i * 62;
    txt(String(e), 290, y, { size: 38, fam: F.mono, w: 700, align: 'right', c: C.white, a: g });
    PR.forEach((p, j) => {
      const v = e % p, on = i === j;
      if (on) fillBox(400 + j * 100 - 34, y - 38, 68, 50, C.cyan, g * own * 0.25);
      txt(String(v), 400 + j * 100, y, { size: 36, fam: F.mono, w: 700, align: 'center', c: on ? C.cyan : C.dim, a: g * (on ? own : oth) });
    });
  });
  /* right: remainder × switch, added up */
  const m = a * at(S, 1, 0.6);
  panel(920, 185, 860, 440, m, C.cyan, 'REMAINDER × SWITCH · 余数乘开关');
  TERMS.forEach((t, i) => {
    const q = m * Q(S, 1, 'Multiply each', 0.4, 0.3 * i), y = 262 + i * 48;
    rich([[String(RS[i]), C.now], [` · ${SW[i]}`, C.white]], 1200, y, { size: 34, fam: F.mono, align: 'right', a: q });
    txt('=', 1235, y, { size: 34, fam: F.mono, w: 700, c: C.dim, a: q });
    txt(String(t), 1420, y, { size: 34, fam: F.mono, w: 700, align: 'right', c: C.white, a: q });
  });
  const t1 = m * Q(S, 1, 'nineteen thousand', 0.5), t2 = m * Q(S, 1, 'Take off seven laps', 0.5), t3 = m * Q(S, 1, 'seventy-three is left', 0.5);
  line(1130, 472, 1430, 472, C.dim, t1, 2);
  txt(String(TOTAL), 1420, 520, { size: 42, fam: F.mono, w: 700, align: 'right', c: C.white, a: t1 });
  txt(`− ${LAPS} · ${M}`, 1420, 580, { size: 34, fam: F.mono, w: 700, align: 'right', c: C.dim, a: t2 });
  txt('=', 1465, 580, { size: 44, fam: F.mono, w: 700, c: C.dim, a: t3 });
  txt(String(BACK), 1515, 590, { size: 84, fam: F.disp, w: 700, c: C.now, a: t3, ab: 2 });
  const l = a * at(S, 2, 0.6);
  panel(130, 650, 1650, 172, l, C.lean, 'FROZEN THEOREM · 冻结定理');
  leanChip(160, 718, LAP_LEAN, l, 23);
  zhen('any finite family of moduli mᵢ · 任意有限个模数 mᵢ', 760, 718, { a: l });
  rich([['mᵢ pairwise coprime   ⇒   ', C.white], ['exactly one z mod ∏ mᵢ', C.lean], ['  with  z ≡ aᵢ (mod mᵢ)  for every i', C.white]], 160, 786, { size: 32, a: l });
};

/* ---------------- scene 4 · THE LAP NOBODY SAW ---------------- */
SCENES.lap = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  /* the ruler: 777 in grey, 2026 in cyan up to 2730 and magenta past it */
  const X = v => 170 + v * 0.52, y = 300, h = 64, g = ease(at(S, 0, 2.6, 0.2)), r = a * at(S, 0, 0.6), end = A + B * g;
  line(X(0), y + h + 12, X(3050), y + h + 12, C.dim, r, 2);
  [0, 500, 1000, 1500, 2000, 2500, 3000].forEach(v => { line(X(v), y + h + 12, X(v), y + h + 24, C.dim, r, 2); txt(String(v), X(v), y + h + 48, { size: 19, fam: F.mono, w: 700, align: 'center', c: C.dim, a: r }); });
  fillBox(X(0), y, X(A) - X(0), h, C.dim, r * 0.6);
  fillBox(X(A), y, X(Math.min(end, M)) - X(A), h, C.cyan, r * 0.55);
  if (end > M) fillBox(X(M), y, X(end) - X(M), h, C.mag, r * 0.9);
  txt('777', X(A / 2), y + 44, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.white, a: r });
  txt('+ 2026', X(1700), y + 44, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.white, a: r });
  const q0 = a * Q(S, 0, 'one full lap', 0.5);
  dashed(X(M), y - 60, X(M), y + h + 20, C.now, q0, 3);
  zhen('one lap 一圈 = 2730', X(M) - 14, y - 34, { size: 27, align: 'right', c: C.now, a: q0 });
  txt('73', X(M) + 18, y - 24, { size: 40, fam: F.mono, w: 700, c: C.mag, a: a * Q(S, 0, 'then seventy-three', 0.5) });
  rich([['2803', C.white], [' = ', C.dim], ['2730', C.now], [' + ', C.dim], ['73', C.mag]], X(0), y - 30, { size: 42, fam: F.mono, a: a * Q(S, 0, 'twenty-eight oh three', 0.5) });
  /* the same five readings for 73 and for 2803 */
  const p1 = a * at(S, 1, 0.6);
  panel(130, 440, 1000, 380, p1, C.cyan, 'THE FIVE CLOCKS · 五只钟的读数');
  [[BACK, 550, 'seventy-three and'], [SUM, 730, 'twenty-eight oh three look']].forEach(([n, cy, ph]) => {
    const q = p1 * Q(S, 1, ph, 0.5);
    txt(String(n), 330, cy + 18, { size: 52, fam: F.disp, w: 700, align: 'right', c: n === BACK ? C.mag : C.white, a: q });
    PR.forEach((p, i) => dial(430 + i * 145, cy, 52, p, q, { land: n % p, landA: 1, num: n % p, numCol: C.cyan }));
  });
  zhen('no trace of the lap · 看不出那一圈', 630, 648, { size: 27, align: 'center', c: C.now, a: a * Q(S, 1, 'The lap leaves', 0.5) });
  /* the two limbs */
  const p2 = a * at(S, 2, 0.6);
  panel(1160, 440, 620, 380, p2, C.mag, 'LIMBS · 节');
  [[1, 'next limb 下一节', 'the next limb', C.now, 1190], [73, 'lowest limb 最低一节', 'The lowest limb', C.mag, 1490]].forEach(([n, s, ph, c, x]) => {
    const q = p2 * Q(S, 2, ph, 0.5);
    box(x, 500, 260, 130, c, q, 3, rgba(c, 0.12));
    txt(String(n), x + 130, 594, { size: 78, fam: F.disp, w: 700, align: 'center', c, a: q });
    zhen(s, x + 130, 664, { size: 22, align: 'center', c: C.white, a: q });
  });
  rich([['1', C.now], [' · 2730 + ', C.white], ['73', C.mag], [' = 2803', C.white]], 1470, 730, { size: 36, fam: F.mono, align: 'center', a: p2 * Q(S, 2, 'holds one', 0.5) });
  zhen('73 < 777, so a lap was passed', 1470, 778, { size: 21, align: 'center', a: p2 * Q(S, 2, 'write the lap', 0.5) });
  zhen('和比加数还小，才知道越过了一圈', 1470, 806, { size: 21, align: 'center', a: p2 * Q(S, 2, 'write the lap', 0.5) });
};

/* ---------------- scene 5 · FOUR LIMBS ---------------- */
SCENES.limbs = S => {
  const a = fade(S);
  if (a <= 0) return;
  badgeQ(S, [[0, null, 'computed']]);
  const p0 = a * at(S, 0, 0.6), ph = [[1, 'The first limb'], [2, 'Then twenty-six'], [2, 'then four hundred'], [2, 'then forty-nine']];
  panel(130, 185, 1130, 370, p0, C.cyan, 'DIVIDE BY 2730 · 除以 2730');
  rich([['N = ', C.white], ['quotient', C.white], [' · 2730 + ', C.dim], ['limb', C.mag]], 170, 278, { size: 40, a: p0 * (1 - at(S, 1, 0.5)) });
  zhen('商交给下一节，余数留作这一节', 170, 330, { size: 28, a: p0 * (1 - at(S, 1, 0.5)) });
  LIMBS.forEach((r, i) => {
    const q = p0 * Q(S, ph[i][0], ph[i][1], 0.5), y = 282 + i * 72, nA = i ? q : p0 * Q(S, 1, 'one trillion', 0.5);
    txt(i ? group(r.n) : tenPow, 480, y, { size: 38, fam: i ? F.mono : F.math, w: 700, align: 'right', c: C.white, a: nA });
    txt(`= ${group(r.q)} · ${M}`, 510, y, { size: 38, fam: F.mono, w: 700, c: r.q ? C.white : C.dim, a: q });
    txt(`+ ${r.l}`, 1220, y, { size: 38, fam: F.mono, w: 700, align: 'right', c: C.mag, a: q });
  });
  zhen('quotient 0: stop · 商为 0，停', 1290, 498, { size: 27, c: C.now, a: a * Q(S, 2, 'The quotient is zero', 0.5) });
  rich([['2730³ ≤ 10¹² < 2730⁴', C.white]], 1290, 282, { size: 34, a: a * Q(S, 2, 'Four limbs', 0.5) });
  /* the four limbs, highest on the left, each with its five remainders */
  LIMBS.forEach((r, i) => {
    const x = 130 + (3 - i) * 420, q = a * Q(S, ph[i][0], ph[i][1], 0.5, 0.4), t = a * Q(S, 3, 'the five clocks', 0.5, 0.15 * i);
    box(x, 590, 390, 118, C.mag, q, 2.5, rgba(C.mag, 0.1));
    txt(String(r.l), x + 195, 672, { size: 66, fam: F.disp, w: 700, align: 'center', c: C.white, a: q });
    txt(i ? `× 2730${['', '', '²', '³'][i]}` : '× 1', x + 376, 700, { size: 20, fam: F.math, w: 700, align: 'right', c: C.dim, a: q });
    PR.forEach((p, j) => {
      const cx = x + 39 + j * 78;
      box(cx - 34, 722, 68, 56, C.cyan, t, 1.5, 'rgba(4,10,24,0.65)');
      txt(String(r.l % p), cx, 762, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: t });
    });
    if (i < 3) { const k = a * Q(S, 3, 'a carry still', 0.6, 0.2 * i); arrow(x + 4, 576, x - 34, 576, C.now, k, 4); }
  });
  zhen('five remainders in each limb: nothing passed between them · 每节五个余数，互不进位', 130, 812, { size: 23, c: C.cyan, a: a * Q(S, 3, 'pass nothing', 0.5) });
  zhen('carry between limbs · 节间仍有进位', 1780, 812, { size: 23, align: 'right', c: C.now, a: a * Q(S, 3, 'a carry still', 0.5) });
};

/* ---------------- scene 6 · LEDGER ---------------- */
SCENES.close = S => {
  const a = clamp((S.u - 0.1) / 1.0) * clamp((S.d - S.u) / 1.2), b = DATA.book, f = DATA.film, cx = W / 2;
  if (a <= 0) return;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.2, a: 0.35 * a, cx, cy: 400, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 270, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, 370, { size: 84, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  const p2 = clamp((S.u - 0.8) / 0.8) * a, p3 = clamp((S.u - 1.5) / 0.8) * a;
  zhen('模 2730 五素数中国剩余环与肢节流', cx, 447, { size: 34, align: 'center', c: C.white, a: p2 });
  txt('The Five-Prime Chinese Remainder Ring Modulo 2730 and Limb Streams', cx, 496, { size: 26, fam: F.disp, w: 700, align: 'center', c: C.white, a: p2 * 0.9, ls: 1 });
  txt(`FILM · ${f.title.toUpperCase()}`, cx, 582, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p3, ls: 3 });
  zhen(f.title_zh, cx, 626, { size: 28, align: 'center', c: C.white, a: p3 });
  leanList(cx, 720, p3, { align: 'center', size: 23, gap: 44 });
};

/* ---------------- poster ---------------- */
FILM.poster = () => {
  const sc = TL.scenes[1], t = sc.start + 8;
  background(t, sc, 1, 8);
  grid(t, 0.35);
  txt(DATA.film.title_zh, W / 2, 210, { size: 96, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), W / 2, 300, { size: 52, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 2, ls: 6 });
  PR.forEach((p, i) => dial(CX(i), 490, 100, p, 1, { from: RA[i], fromA: 1, steps: RB[i], prog: 1, land: RS[i], landA: 1, num: RS[i], numCol: C.cyan }));
  rich([['777 + 2026 = 2803 = ', C.white], ['1', C.now], [' · 2730 + ', C.white], ['73', C.mag]], W / 2, 750, { size: 54, fam: F.mono, align: 'center' });
  bloom(0.5);
  txt(`${DATA.book.code} · FILM`, W / 2, 880, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh} · ${DATA.book.subtitle ? DATA.book.subtitle.zh : ''}`, W / 2, 960, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, Math.round(t * 30), 1, sc);
  post(0);
};
