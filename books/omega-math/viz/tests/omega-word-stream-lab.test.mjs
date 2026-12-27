#!/usr/bin/env node
// Browser regression suite for omega-math/viz/omega-word-stream-lab (Playwright + Chromium):
//   node books/omega-math/viz/tests/omega-word-stream-lab.test.mjs        (or node tools/node/viz-test.mjs omega-math)
// stageFirstChecks is the battery every stage-first page must pass. After it come the checks of this page: every
// control, and every number the page states, against mathematics written below in another representation (polynomials
// over 𝔽₂, big integers, brute-force search, nilpotent matrices), never by calling the page's own functions.
// The page is read through its read-only probe window.WORD_DEBUG.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../../../tools/node/viz-common.mjs';
import { session, stageFirstChecks, settle, openStill, playsAfter, overflowX } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-math', ID = 'omega-word-stream-lab';
const CARDS = { 'finite-horizon': 8, 'swap-two-words': 2, 'second-pass': 2, 'five-rings-one-carry': 1999, 'pell-squeeze': 5, 'two-holes': 4, 'third-slot': 3 };
const range = (n) => Array.from({ length: n }, (_, i) => i);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- independent mathematics ---------- */
/** Coprimality by trial division; projective points as pairs up to sign. */
const coprime = (a, b) => (a || b) && !range(Math.max(Math.abs(a), Math.abs(b)) + 1).some((d) => d > 1 && a % d === 0 && b % d === 0);
function horizon(M) {
  let n = 0;
  for (let p = -M; p <= M; p++) for (let q = -M; q <= M; q++) if (coprime(p, q)) n++;
  return n / 2;
}
/** [p : q] as the matrix [[q, −p], [p, q]]; the product of points is the product of matrices. */
function product([a, b], [c, d]) {
  const m = (p, q) => [[q, -p], [p, q]], X = m(a, b), Y = m(c, d);
  return [X[1][0] * Y[0][0] + X[1][1] * Y[1][0], X[0][0] * Y[0][0] + X[0][1] * Y[1][0]];
}
/** 𝔽₄ as 𝔽₂[w]/(w² + w + 1): carry-less product, then reduce the w² bit. */
function gf4(a, b) {
  let r = (b & 1 ? a : 0) ^ (b & 2 ? a << 1 : 0);
  if (r & 4) r ^= 7;
  return r;
}
/** A 12-bit word on a 6-bit word, by reading base-4 digits off strings. */
const quads = (n) => n.toString(4).padStart(3, '0').split('').reverse().map(Number);
const actN = (H, x) => { const a = quads(Math.floor(H / 64)), b = quads(H % 64); return quads(x).reduce((s, v, i) => s + (gf4(a[i], v) ^ b[i]) * 4 ** i, 0); };
/** The word of a map, read back from its values at 0 and at 21 = (1, 1, 1). */
const wordOf = (f) => 64 * (f(21) ^ f(0)) + f(0);
const PRIMES = [2, 3, 5, 7, 13];
/** The number below 2730 with given residues, by search. */
const search = (r) => range(2730).find((n) => PRIMES.every((p, i) => n % p === r[i]));
/** Pell pairs as powers of the matrix [[1, 2], [1, 1]]. */
function pell(k) { let v = [1n, 1n]; for (let i = 0; i < k; i++) v = [v[0] + 2n * v[1], v[0] + v[1]]; return v; }
const less = (x, y) => x[0] * y[1] < y[0] * x[1];
/** The octahedron from vertex names alone: edges in the order of the chapter's table, faces by three signs. */
const EDGE = ['+X+Y', '-X+Y', '-X-Y', '+X-Y', '+Y+Z', '-Y+Z', '-Y-Z', '+Y-Z', '+X+Z', '-X+Z', '-X-Z', '+X-Z'].map((s) => [s.slice(0, 2), s.slice(2)]);
const FACE = range(8).map((f) => ['X', 'Y', 'Z'].map((v, i) => ((f >> (2 - i)) & 1 ? '-' : '+') + v));
const curlN = (c) => FACE.map((f) => EDGE.filter(([u, v], e) => f.includes(u) && f.includes(v) && (c >> e) & 1).length % 2);
/** A potential by walking the graph from +X; null where two routes disagree. */
function potential(c) {
  const phi = { '+X': 0 }, todo = ['+X'];
  while (todo.length) { const u = todo.pop(); EDGE.forEach(([a, b], e) => { const v = a === u ? b : b === u ? a : null; if (v && !(v in phi)) { phi[v] = phi[u] ^ ((c >> e) & 1); todo.push(v); } }); }
  return EDGE.every(([a, b], e) => (phi[a] ^ phi[b]) === ((c >> e) & 1)) ? phi : null;
}
/** P(x + η) with η the 3 × 3 shift matrix: the first row of the matrix polynomial holds the three slots. */
function jetN(ring, coeffs, x) {
  const add = ring === 'z' ? (a, b) => a + b : (a, b) => a ^ b, mul = ring === 'z' ? (a, b) => a * b : gf4;
  const mm = (A, B) => A.map((r) => range(3).map((j) => r.reduce((s, v, k) => add(s, mul(v, B[k][j])), 0)));
  const I = range(3).map((i) => range(3).map((j) => (i === j ? 1 : 0))), N = I.map((r, i) => r.map((v, j) => (j === i + 1 ? 1 : mul(v, x))));
  let sum = range(3).map(() => [0, 0, 0]), pow = I;
  for (const c of [...coeffs].reverse()) { sum = sum.map((r, i) => r.map((v, j) => add(v, mul(c, pow[i][j])))); pow = mm(pow, N); }
  return { slots: sum[0], second: add(sum[0][2], sum[0][2]) };
}

/* ---------- the quality gate ---------- */
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- the page ---------- */
const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page);
const state = async () => { await settle(page); return page.evaluate(() => window.WORD_DEBUG.state); };
const rail = async (v) => { await page.evaluate((x) => { const el = document.getElementById('now'); el.value = String(x); el.dispatchEvent(new Event('input', { bubbles: true })); }, v); return state(); };
const dial = async (id, v) => { await page.evaluate(([el, x]) => { const i = document.getElementById(el); i.value = String(x); i.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]); return state(); };
const act = async (a) => { await page.locator(`[data-act="${a}"]`).evaluate((b) => b.click()); return state(); };
const pick = async (card) => { await page.click(`[data-preset="${card}"]`); await settle(page); await page.evaluate(() => TRV.kit.pause()); return rail(CARDS[card]); };
const tap = async (kind, u, v) => { const p = await page.evaluate(([k, a, b]) => window.WORD_DEBUG.at(k, a, b), [kind, u, v]); await page.mouse.click(...p); return state(); };

let s = await state();
check('opens on the horizon card, parked at its still', s.preset === 'finite-horizon' && s.t === 8 && !s.playing, JSON.stringify([s.preset, s.t]));
const declared = await page.evaluate(() => [...document.querySelectorAll('[data-preset]')].map((b) => [b.dataset.preset, Number(b.dataset.still)]));
check('seven cards, each with its still', same(declared, Object.entries(CARDS)), JSON.stringify(declared));
{
  const entry = JSON.parse(fs.readFileSync(path.join(ROOT, 'books', BOOK, 'viz', 'visualizations.json'), 'utf8')).visualizations.find((v) => v.id === ID);
  check('registry: live, one theory link for each of the seven chapters', entry.status === 'live' && entry.theory.length === 7);
}

/* ---------- Chapter 1 ---------- */
await pick('finite-horizon');
{
  const bad = [];
  for (let M = 1; M <= 12; M++) { s = await rail(M - 1); if (s.m.M !== M || s.m.count !== horizon(M)) bad.push([M, s.m.count, horizon(M)]); }
  check('horizon: the number of points at M = 1 … 12 equals a count over all coprime pairs', !bad.length, JSON.stringify(bad));
  for (const [i, A, B, want] of [[0, [1, 2], [2, 5], [9, 8]], [1, [1, 2], [1, 3], [1, 1]], [2, [1, 3], [1, 4], [7, 11]]]) {
    s = await act(`pair:${i}`);
    const raw = product(A, B), need = Math.max(...want);
    check(`horizon: pair ${i} gives (${raw}) and [${want}]`, same(s.m.raw, raw) && same(s.m.prod, want) && raw[0] * want[1] === raw[1] * want[0] && coprime(...want) && s.m.need === need, JSON.stringify(s.m));
    const at = async (M) => (await rail(M - 1)).m.inside;
    check(`horizon: pair ${i} enters exactly at M = ${need}`, (await at(need)) && (need === 1 || !(await at(need - 1))));
  }
  const p = await page.evaluate(() => window.WORD_DEBUG.at('grid', 4.1, 1)); await page.mouse.move(...p); await page.mouse.down(); await page.mouse.up(); s = await state();
  check('horizon: pressing the lattice at P = 4 sets M = 4', s.m.M === 4 && s.preset === null, String(s.m.M));
  const q = await page.evaluate(() => window.WORD_DEBUG.at('grid', 0, 10)); await page.mouse.move(...p); await page.mouse.down(); await page.mouse.move(...q, { steps: 4 }); await page.mouse.up(); s = await state();
  check('horizon: dragging the frame up to Q = 10 sets M = 10', s.m.M === 10, String(s.m.M));
}

/* ---------- Chapter 19 ---------- */
await pick('swap-two-words');
{
  const compare = (v) => {
    const { H, K, x, m } = v, KH = (y) => actN(K, actN(H, y)), HK = (y) => actN(H, actN(K, y));
    return same(m.top, [x, actN(H, x), KH(x)]) && same(m.low, [x, actN(K, x), HK(x)]) && m.KH === wordOf(KH) && m.HK === wordOf(HK) && m.apart === range(64).filter((y) => KH(y) !== HK(y)).length;
  };
  s = await state();
  check('swap: 39 goes to 19 and 18, and to 38 and 17; the composites are 2602 and 2601', compare(s) && same(s.m.top, [39, 19, 18]) && same(s.m.low, [39, 38, 17]) && s.m.KH === 2602 && s.m.HK === 2601, JSON.stringify(s.m));
  let ok = true;
  for (const [H, K, x] of [[0, 4095, 63], [1344, 777, 5], [2688, 3121, 42], [4001, 1919, 17], [104, 1282, 39], [3003, 2002, 60]]) { await dial('dH', H); await dial('dK', K); s = await dial('dx', x); ok = ok && s.H === H && s.K === K && s.x === x && compare(s); }
  check('swap: six other pairs of words agree with the polynomial model of the field, start by start', ok, JSON.stringify(s.m));
  s = await act('words:104,1282'); await page.evaluate(() => TRV.kit.pause()); s = await rail(2);
  check('swap: 104 and 1282 commute and give 42 in both orders', s.m.KH === 42 && s.m.HK === 42 && s.m.apart === 0 && compare(s));
  const before = await pick('swap-two-words'); s = await tap('hit', 12);
  check('swap: clicking a digit on the stage changes a word', (s.H !== before.H || s.K !== before.K) && compare(s), JSON.stringify([s.H, s.K]));
  s = await tap('hit', 0); check('swap: clicking a square moves the start', s.x === 36 && compare(s), String(s.x));
}

/* ---------- Chapter 20 ---------- */
await pick('second-pass');
{
  const bad = []; let quiet = 0;
  for (let i = 0; i < 16; i++) {
    s = await tap('hit', i); await page.evaluate(() => TRV.kit.pause()); s = await rail(2);
    const a = i >> 2, b = i & 3, f = (x) => gf4(a, x) ^ b, first = range(4).map(f), again = first.map(f), moving = first.filter((v, x) => again[x] !== v).length;
    if (!moving) quiet++;
    if (s.a !== a || s.b !== b || !same(s.m.first, first) || !same(s.m.again, again) || s.m.moving !== moving || s.m.table[a][b] !== moving) bad.push([a, b, s.m]);
  }
  check('second pass: all sixteen cells, clicked one by one, agree with the polynomial model', !bad.length, JSON.stringify(bad[0]));
  check('second pass: exactly five cells are quiet', quiet === 5 && s.m.quiet === 5);
  s = await dial('da', 1); s = await dial('db', 0); check('second pass: the dials reach the identity, which is quiet', s.a === 1 && s.b === 0 && s.m.moving === 0);
}

/* ---------- Chapter 21 ---------- */
await pick('five-rings-one-carry');
{
  const ok = (v) => { const n = BigInt(v.A) + BigInt(v.m.B), r = PRIMES.map((p) => Number(n % BigInt(p))); return same(v.m.r, r) && v.m.low === search(r) && BigInt(v.m.high) * 2730n + BigInt(v.m.low) === n && v.m.sum === Number(n); };
  s = await state(); check('rings: 1365 + 1999 reads (0, 1, 4, 4, 10), low limb 634, carry 1', ok(s) && same(s.m.r, [0, 1, 4, 4, 10]) && s.m.low === 634 && s.m.high === 1, JSON.stringify(s.m));
  const bad = [];
  for (const [A, B] of [[0, 0], [1, 2729], [2729, 2729], [820, 366], [2616, 405], [1365, 1364], [1365, 1365]]) { await dial('dA', A); s = await dial('dB', B); if (!ok(s) || s.A !== A || s.m.B !== B) bad.push([A, B, s.m]); }
  check('rings: seven other sums agree with a search over all 2730 numbers and with exact division', !bad.length, JSON.stringify(bad[0]));
  for (const [a, low, high] of [['777,2026', 73, 1], ['42,65', 107, 0]]) { s = await act(`sum:${a}`); check(`rings: the button ${a} gives ${low} and carry ${high}`, ok(s) && s.m.low === low && s.m.high === high); }
  await act('sum:1365,1999'); s = await tap('limb', 2000); check('rings: pressing the ruler at 2000 sets the sum', Math.abs(s.m.sum - 2000) <= 8 && ok(s), String(s.m.sum));
}

/* ---------- Chapter 22 ---------- */
await pick('pell-squeeze');
{
  const bad = []; let outer = null;
  for (let k = 0; k <= 20; k++) {
    s = await rail(k);
    const L = s.m.left.map(BigInt), R = s.m.right.map(BigInt), ends = [pell(k), pell(k + 1)].sort((x, y) => (less(x, y) ? -1 : 1));
    const width = [R[0] * L[1] - L[0] * R[1], R[1] * L[1]], n = (v) => v[0] * v[0] - 2n * v[1] * v[1];
    const good = same(ends.map((v) => v.map(String)), [s.m.left, s.m.right]) && width[0] === 1n && width[1] === BigInt(s.m.den) && n(L) === -1n && n(R) === 1n && s.m.freshRight === (k % 2 === 0);
    const inside = !outer || (!less(L, outer[0]) && !less(outer[1], R) && (less(outer[0], L) || less(R, outer[1])));
    if (!good || !inside) bad.push([k, s.m]); outer = [L, R];
  }
  check('Pell: for k = 0 … 20 the ends, the width, the signs of p² − 2q², the side replaced and the strict nesting hold in exact integers', !bad.length, JSON.stringify(bad[0]));
  const b = await page.locator('#cv').boundingBox(); await rail(3); await page.mouse.move(b.x + b.width / 2, b.y + b.height * 0.7); await page.mouse.down(); await page.mouse.move(b.x + b.width / 2, b.y + b.height * 0.7 - 120, { steps: 4 }); await page.mouse.up(); s = await state();
  check('Pell: dragging up by 120 pixels goes two steps deeper', s.t === 5, String(s.t));
}

/* ---------- Chapter 23 ---------- */
await pick('two-holes');
{
  const facts = (v) => { const f = curlN(v.m.c), left = f.filter((_, i) => !v.m.holes || (i !== 0 && i !== 7)); return same(v.m.curl, f) && v.m.closed === left.every((x) => !x) && v.m.gradient === !!potential(v.m.c) && v.m.loop === [0, 1, 2, 3].filter((e) => (v.m.c >> e) & 1).length % 2; };
  const seen = []; for (let k = 0; k <= 4; k++) { s = await rail(k); seen.push([s.m.c, s.m.curl.map((v, i) => (v ? i : -1)).filter((i) => i >= 0).join(), s.m.holes, facts(s)]); }
  check('holes: the walk lights 1, 2049, 2113 and carries the curl from faces 0,1 to 0,3 to 0,7, then removes them', same(seen, [[0, '', false, true], [1, '0,1', false, true], [2049, '0,3', false, true], [2113, '0,7', false, true], [2113, '0,7', true, true]]), JSON.stringify(seen));
  check('holes: 2113 has zero curl on the six faces left, is no gradient, and sums to 1 round XY', s.m.closed && !s.m.gradient && s.m.loop === 1);
  let c = 2113, ok = true;
  for (const e of [3, 0, 7, 10, 2, 9, 5, 1, 8, 4, 11, 6]) { s = await tap('edge', e); c ^= 1 << e; ok = ok && s.m.c === c && s.m.holes === true && facts(s); }
  check('holes: clicking each of the twelve edges flips exactly that edge, and the readings follow', ok, JSON.stringify([s.m.c, c]));
  s = await act('field:2313'); check('holes: 2313 is the gradient of the potential that is 1 at +X', s.m.gradient && s.m.closed && facts(s) && EDGE.every(([a, b], e) => ((2313 >> e) & 1) === (a === '+X' || b === '+X' ? 1 : 0)));
  const was = s.m.holes; s = await act('holes'); check('holes: the button closes and opens the two faces', s.m.holes === !was && facts(s));
  const n = { idempotents: range(4096).filter((H) => range(64).every((x) => actN(H, actN(H, x)) === actN(H, x))).length, gradients: 0, closed: 0, belt: 0 };
  for (let w = 0; w < 4096; w++) { const f = curlN(w); if (potential(w)) n.gradients++; if (!f.includes(1)) n.closed++; if (f.slice(1, 7).every((v) => !v)) n.belt++; }
  const got = await page.evaluate(() => window.WORD_DEBUG.counts), shown = await page.evaluate(() => [...document.querySelectorAll('#basis .zh [data-count]')].map((e) => Number(e.textContent)));
  check('counts: 125 idempotent words, 32 gradients, 32 closed on the sphere, 64 with two faces removed', same(got, n) && same(shown, [125, 32, 32, 64]), JSON.stringify([got, n, shown]));
}

/* ---------- Chapter 24 ---------- */
await pick('third-slot');
{
  const SER = { w: ['f', [1, 2, 0, 1], range(4)], f: ['f', [1, 0, 1, 1, 1], range(4)], z: ['z', [1, 0, -3, 5, 7], range(9).map((i) => i - 4)] }, bad = [];
  for (const [key, [ring, coeffs, xs]] of Object.entries(SER)) {
    await act(`ser:${key}`);
    for (const [i, x] of xs.entries()) { s = await dial('dj', i); const j = jetN(ring, coeffs, x); if (s.jx !== x || !same(s.m.end, j.slots) || s.m.second !== j.second || (ring === 'f' && s.m.second !== 0)) bad.push([key, x, s.m.end, s.m.second, j]); }
  }
  check('jet: 17 points in three series agree with P evaluated at a nilpotent matrix; over 𝔽₄ the second derivative is always 0', !bad.length, JSON.stringify(bad[0]));
  s = await act('ser:z'); check('jet: over ℤ at x = 2 the slots are 21, 25, 21 and the second derivative is 42', same(s.m.end, [21, 25, 21]) && s.m.second === 42);
  s = await tap('hit', 0); check('jet: clicking the first value of x on the stage selects −4', s.jx === -4 && same(s.m.end, [195, -227, 93]) && s.m.second === 186, JSON.stringify(s.m.end));
}

/* ---------- playing, stills, texts, drawer ---------- */
for (const card of Object.keys(CARDS)) check(`card ${card} plays when clicked`, await playsAfter(page, () => page.click(`[data-preset="${card}"]`), () => window.WORD_DEBUG.state));
/** Texts on the canvas that leave it, or touch each other, the title, the buttons or the legend. */
const collisions = (p) => p.evaluate(() => {
  const cv = document.getElementById('cv'), o = cv.getBoundingClientRect(), t = window.WORD_DEBUG.texts, out = [];
  const hud = ['hudTl', 'hudTr', 'legend'].map((id) => document.getElementById(id)).filter((e) => e.getClientRects().length && getComputedStyle(e).opacity !== '0').map((e) => { const r = e.getBoundingClientRect(); return { s: `#${e.id}`, x0: r.left - o.left, x1: r.right - o.left, y0: r.top - o.top, y1: r.bottom - o.top }; });
  t.forEach((a, i) => {
    if (a.x0 < 0 || a.y0 < 0 || a.x1 > cv.clientWidth || a.y1 > cv.clientHeight) out.push(`${a.s} leaves the stage`);
    for (const b of [...t.slice(i + 1), ...hud]) if (a.x0 < b.x1 - 1 && b.x0 < a.x1 - 1 && a.y0 < b.y1 - 1 && b.y0 < a.y1 - 1) out.push(`${a.s} on ${b.s}`);
  });
  return t.length ? out : ['no text drawn'];
});
const TELL = { 'finite-horizon': (m) => m.M === 9 && m.count === 112 && m.inside, 'swap-two-words': (m) => m.top[2] === 18 && m.low[2] === 17, 'second-pass': (m) => same(m.first, [2, 2, 2, 2]) && m.moving === 0, 'five-rings-one-carry': (m) => m.low === 634 && m.high === 1, 'pell-squeeze': (m) => same([m.left, m.right, m.den], [['239', '169'], ['99', '70'], '11830']), 'two-holes': (m) => m.c === 2113 && m.holes && m.closed && !m.gradient, 'third-slot': (m) => same(m.end, [2, 1, 3]) && m.second === 0 };
await Promise.all(['zh', 'en'].map(async (lang) => {
  for (const card of Object.keys(CARDS)) {
    const p = await openStill(T, BOOK, ID, card, lang), v = await p.evaluate(() => window.WORD_DEBUG.state), hit = await collisions(p);
    check(`still ${card} (${lang}): the frame shows the numbers of its caption`, v.t === CARDS[card] && TELL[card](v.m), JSON.stringify(v.m));
    check(`still ${card} (${lang}): no text collides`, !hit.length, hit.slice(0, 4).join(' | '));
    await p.context().close();
  }
}));
for (const [w, h] of [[740, 520], [334, 520], [390, 844]]) {
  const p = await T.open(BOOK, ID, `?${h === 520 ? 'embed=1&preset=finite-horizon&' : ''}lang=en`, { viewport: { width: w, height: h }, locale: 'en-US' }), bad = [];
  await settle(p);
  for (const card of Object.keys(CARDS)) for (const at of [0, CARDS[card], 1e9]) {
    await p.evaluate(([c, v]) => { document.querySelector(`[data-preset="${c}"]`).click(); TRV.kit.pause(); const el = document.getElementById('now'); el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true })); }, [card, at]);
    await settle(p); const hit = await collisions(p); if (hit.length) bad.push(`${card} at ${at}: ${hit.slice(0, 2).join(', ')}`);
  }
  check(`${w} × ${h}: no text collides on any card, at the start, the still or the end`, !bad.length, bad.slice(0, 3).join(' | '));
  check(`${w} × ${h}: no sideways scrolling`, (await overflowX(p)) <= 0);
  await p.context().close();
}
{
  await page.click('#infoBtn'); await settle(page);
  const look = () => page.evaluate(() => ({ inside: document.getElementById('drawer').contains(document.activeElement), inert: document.getElementById('app').inert, hidden: document.getElementById('app').getAttribute('aria-hidden'), id: document.activeElement.id }));
  let v = await look(); check('drawer: focus moves inside and the page behind is inert', v.inside && v.inert && v.hidden === 'true', JSON.stringify(v));
  await page.keyboard.press('Shift+Tab'); v = await look(); const last = v.inside; await page.keyboard.press('Tab'); v = await look(); check('drawer: Tab wraps in both directions', last && v.inside && v.id === 'drawerClose', JSON.stringify(v));
  check('drawer: it repeats every evidence box', await page.evaluate(() => document.querySelectorAll('#drawerEvidence .lean').length === document.querySelectorAll('#basis .lean').length));
  await page.keyboard.press('Escape'); v = await look(); check('drawer: Escape gives the page and the focus back', !v.inert && v.hidden === null && v.id === 'infoBtn', JSON.stringify(v));
}
check('no page error, console error or failed request', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
