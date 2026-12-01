#!/usr/bin/env node
// Browser regression suite for omega-unification/viz/curvature-and-vacuum (Playwright + Chromium):
//   node books/omega-unification/viz/tests/curvature-and-vacuum.test.mjs        (or node tools/node/viz-test.mjs omega-unification)
// stageFirstChecks is the battery every stage-first page must pass. After it come the checks of this page: one for every
// control (cards, valence chips, the X slider, the rail keys, the amber ring and a press on the stage, inside a chapter's
// frame too), and one for each property the page claims, against an independent computation written here (never by
// calling the page's own functions):
//   chapter 10  θ from the vertices of the regular four-simplex and from tan θ = √15; the deficits 2π − qθ; the gap and
//               the overlap measured on the wedges the page draws, sample by sample round the circle
//   chapter 11  the layers g_k e^{−kX} as powers of e^{−X}; the net −(1 − e^{−X})³ from the series of 1 − e^{−X}; exact
//               cancellation at X = 0; the moments; the sign, the bound −min(X³, 1) and the onset −X³ + O(X⁴)
import { session, stageFirstChecks, settle, until, playsAfter, openStill, inkShare } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-unification', ID = 'curvature-and-vacuum';
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent references ---------- */
// the regular four-simplex with its vertices on the five basis vectors of R^5: the outward normal of the facet opposite
// vertex i is −(e_i − c), c the centroid; the dihedral angle along a triangle is π minus the angle between two normals
const C5 = 1 / 5;
const gram = (i, j) => { let s = 0; for (let m = 0; m < 5; m++) s += ((m === i ? 1 : 0) - C5) * ((m === j ? 1 : 0) - C5); return s; };
const THETA = Math.PI - Math.acos(gram(0, 1) / gram(0, 0));
const THETA_TAN = Math.atan(Math.sqrt(15));            // cos θ = 1/4 ⇔ tan θ = √15 on (0, π/2)
const DEG = 180 / Math.PI;
const deficitDeg = (q) => 360 - q * THETA * DEG;
/** Degrees of the circle covered 0, 1, 2 and 3 or more times by wedges [a, b) given in degrees (turns up to 720°). */
function coverage(wedges) {
  const step = 0.005, n = Math.round(360 / step), out = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    const phi = (i + 0.5) * step;
    let m = 0;
    for (const [a, b] of wedges) for (const turn of [0, 360, 720]) { const x = phi + turn; if (x >= a && x < b) m++; }
    out[Math.min(m, 3)]++;
  }
  return out.map((c) => c * step);
}
// chapter 11: the weights, their moments, and 1 − e^{−x} summed from its series (no exponential function)
const W = [-1, 3, -3, 1];
const moments = [0, 1, 2, 3, 4].map((n) => W.reduce((a, w, k) => a + w * Math.pow(k, n), 0));
function oneMinusExp(x) {
  let term = x, sum = 0;
  for (let n = 1; n < 200; n++) { sum += term; term *= -x / (n + 1); if (Math.abs(term) < 1e-22 * Math.abs(sum)) break; }
  return sum;
}
const netRef = (x) => -(oneMinusExp(x) ** 3);
const rel = (a, b) => Math.abs(a - b) / Math.max(Math.abs(b), 1e-300);

check('independent θ: the simplex normals and tan θ = √15 agree', Math.abs(THETA - THETA_TAN) < 1e-14, `${THETA} vs ${THETA_TAN}`);
check('moments of (−1, 3, −3, 1) at k = 0…4 are 0, 0, 0, 6, 36', JSON.stringify(moments) === '[0,0,0,6,36]', JSON.stringify(moments));

/* ---------- the whole lab, Chinese ---------- */
const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page, 300);
const state = async (p = page) => { await settle(p); return p.evaluate(() => window.OCV_DEBUG.state); };
const seek = async (t, p = page) => { await p.evaluate((v) => window.OCV_DEBUG.seek(v), t); return state(p); };
const blur = (p = page) => p.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });

let s = await state();
check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
check('opens on HINGE-DEFICIT parked at q = 5', s.preset === 'hinge-deficit' && s.scene === 'hinge' && s.q === 5 && !s.playing, JSON.stringify({ preset: s.preset, q: s.q, playing: s.playing }));
check('the stage drew the hinge scene and the rail runs q from 3 to 7 (t from 0 to 4)', s.drawn === 'hinge' && s.max === 4);
check('the page θ is arccos(1/4) of the four-simplex', Math.abs(s.theta - THETA) < 1e-14 && Math.abs(s.qFlat - 2 * Math.PI / THETA) < 1e-12, `${s.theta}`);
check('2π/θ lies strictly between 4 and 5', s.qFlat > 4 && s.qFlat < 5, `${s.qFlat}`);
check('the deficits 2π − qθ for q = 3…7, positive (gap) at 3, 4 and negative (overlap) at 5, 6, 7',
  s.ladder.every((r) => Math.abs(r.deficitDeg - deficitDeg(r.q)) < 1e-9 && (deficitDeg(r.q) > 0 ? r.kind === 'gap' && r.q <= 4 : r.kind === 'overlap' && r.q >= 5)),
  JSON.stringify(s.ladder.map((r) => [r.q, r.deficitDeg.toFixed(4), r.kind])));
check('q = 4 leaves +57.91°, q = 5 overlaps by 17.61°', Math.abs(deficitDeg(4) - 57.9100487) < 1e-6 && Math.abs(deficitDeg(5) + 17.6124391) < 1e-6);
check('the title and the key readout of q = 5 name the overlap −17.61°', s.sub.includes('−17.61°') && s.key.includes('−17.61°') && s.sub.includes('重叠'), `${s.sub} | ${s.key}`);
check('the hinge scene is drawn (canvas not blank)', (await inkShare(page, '#cv')) > 0.02);

// the drawn wedges, sample by sample round the circle: no gap and an overlap of −δ when δ < 0, a gap of δ when δ > 0
let worst = '';
for (const q of [3, 4, 5, 6, 7]) {
  s = await seek(q - 3);
  const w = s.wedges, [zero, one, two, more] = coverage(w), d = deficitDeg(q);
  const shape = w.length === q && w.every(([a, b], k) => Math.abs(a - k * THETA * DEG) < 1e-9 && Math.abs(b - a - THETA * DEG) < 1e-9);
  const ok = shape && s.whole && Math.abs(zero - Math.max(d, 0)) < 0.011 && Math.abs(two - Math.max(-d, 0)) < 0.011 && more === 0
    && Math.abs(zero + one + two - 360) < 1e-6 && s.kind === (d > 0 ? 'gap' : 'overlap') && Math.abs(s.deficitDeg - d) < 1e-9;
  if (!ok) worst += `q=${q}: ${w.length} wedges, uncovered ${zero.toFixed(3)}°, twice ${two.toFixed(3)}°, thrice ${more}, δ ${d.toFixed(3)}°; `;
}
check('for q = 3…7 the page draws q wedges of θ each; uncovered = max(δ, 0), covered twice = max(−δ, 0), never three times', !worst, worst);

// cards
await page.click('[data-preset="hinge-gap"]'); s = await state();
check('HINGE-GAP: q = 4, a gap of +57.91°, the card is marked', s.preset === 'hinge-gap' && s.q === 4 && s.kind === 'gap' && s.key.includes('+57.91°') && !s.playing, JSON.stringify({ q: s.q, kind: s.kind, key: s.key }));
check('HINGE-DEFICIT plays (from q = 4)', await playsAfter(page, () => page.click('[data-preset="hinge-deficit"]'), () => { const d = window.OCV_DEBUG.state; return { playing: d.playing, t: d.t }; }));
check('HINGE-DEFICIT parks on its still, q = 5', await until(page, () => { const d = window.OCV_DEBUG.state; return !d.playing && d.t === 2 && d.preset === 'hinge-deficit'; }));

// the valence chips, the rail keys and a press on the fan
await page.click('[data-q="6"]'); s = await state();
check('chip q = 6 swings the fan to q = 6 and leaves the card', s.q === 6 && s.preset === null && (await page.getAttribute('[data-q="6"]', 'aria-pressed')) === 'true', JSON.stringify({ q: s.q, preset: s.preset }));
await blur();
await page.keyboard.press('ArrowLeft'); s = await state();
check('← steps one whole valence (q = 5)', s.q === 5, `${s.q}`);
await page.keyboard.press('Home'); s = await state();
check('Home: q = 3', s.q === 3, `${s.q}`);
await page.keyboard.press('End'); s = await state();
check('End: q = 7, an overlap of −168.66°', s.q === 7 && Math.abs(s.deficitDeg - deficitDeg(7)) < 1e-9 && s.kind === 'overlap');
await seek(2);   // q = 5: the press below is unwrapped next to the current sweep
const at44 = await page.evaluate((deg) => window.OCV_DEBUG.hingePoint(deg, 0.6), 4.4 * THETA * DEG);
await page.mouse.move(at44.x, at44.y); await page.mouse.down(); s = await state();
check('a press on the fan at the angle 4.4θ turns the leading face there', Math.abs(s.q - 4.4) < 0.02 && s.preset === null, `${s.q}`);
await page.mouse.up(); s = await state();
check('released between valences, the fan settles on the nearest whole one (q = 4)', s.q === 4 && s.whole, `${s.q}`);

// Space plays and pauses (playback moves on animation frames: wait for the page to report it)
await blur();
await page.keyboard.press('Space');
check('Space plays', await until(page, () => { const d = window.OCV_DEBUG.state; return d.playing && d.q > 4; }));
await page.keyboard.press('Space'); s = await state();
check('Space pauses', !s.playing);

// chapter 11: exact cancellation at X = 0
await page.click('[data-preset="vacuum-cancel"]'); s = await state();
check('VACUUM-CANCEL: X = 0, rail max 3, the vacuum scene drawn', s.scene === 'vacuum' && s.drawn === 'vacuum' && s.X === 0 && s.max === 3 && s.preset === 'vacuum-cancel');
check('at X = 0 the layers are exactly (−1, 3, −3, 1) and the running sums exactly (−1, 2, −1, 0)',
  JSON.stringify(s.layers) === JSON.stringify(W) && JSON.stringify(s.partial) === '[-1,2,-1,0]' && s.net === 0, JSON.stringify([s.layers, s.partial, s.net]));
check('the page moments are those of the weights (0, 0, 0, 6)', JSON.stringify(s.moments) === JSON.stringify(moments.slice(0, 4)) && JSON.stringify(s.weights) === JSON.stringify(W));
check('the vacuum scene is drawn (canvas not blank)', (await inkShare(page, '#cv')) > 0.02);

// layers, running sums, net, sign, bound and onset over a range of X, against the series
const report = [];
let prev = 0;
const fixedBar = await page.evaluate(() => window.OCV_DEBUG.barPoint(0, -0.5));
await page.mouse.click(fixedBar.x, fixedBar.y);
s = await state();
check('the fixed massless layer leaves the heat time at zero', s.X === 0, String(s.X));
for (const X of [1e-6, 1e-3, 0.05, 0.1, 0.25, 0.5, 1, 1.5, 2, 2.5, 3]) {
  s = await seek(X);
  const y = Math.exp(-X), layers = W.map((w, k) => w * y ** k), ref = netRef(X);
  const sums = layers.reduce((a, v) => [...a, (a.length ? a[a.length - 1] : 0) + v], []);
  const bad = [];
  if (s.X !== X) bad.push(`X ${s.X}`);
  if (!s.layers.every((v, k) => rel(v, layers[k]) < 1e-14)) bad.push('layers');
  if (!s.partial.every((v, k) => Math.abs(v - sums[k]) < 1e-14)) bad.push('running sums');
  if (!(rel(s.net, ref) < 1e-12)) bad.push(`net ${s.net} vs ${ref}`);
  if (!(s.net < 0)) bad.push('sign');
  if (!(s.net >= -Math.min(X ** 3, 1) && s.net > -1)) bad.push('bound');
  if (X <= 0.1 && !(Math.abs(s.net + X ** 3) <= 1.5 * X ** 4)) bad.push('onset −X³ + O(X⁴)');
  if (!(s.net < prev)) bad.push('not decreasing');
  prev = s.net;
  if (bad.length) report.push(`X = ${X}: ${bad.join(', ')}`);
}
check('for X in (0, 3]: layers g_k e^{−kX}, running sums and net −(1 − e^{−X})³ match the series; H < 0, H ≥ −min(X³, 1), decreasing, H = −X³ + O(X⁴)', !report.length, report.join(' | '));
s = await seek(1e-6);
const tiny = netRef(1e-6);
check('at X = 10⁻⁶ the page net keeps its digits, where the plain four-term sum loses them', rel(s.net, tiny) < 1e-12 && rel(s.naive, tiny) > 1e-3, `net ${s.net}, plain sum ${s.naive}, series ${tiny}`);
s = await seek(1);
check('at X = 1 the key readout is −0.252580', s.key === '−0.252580', s.key);

check('VACUUM-STENCIL plays (from X = 0)', await playsAfter(page, () => page.click('[data-preset="vacuum-stencil"]'), () => { const d = window.OCV_DEBUG.state; return { playing: d.playing, t: d.t }; }));
check('VACUUM-STENCIL parks on its still, X = 1', await until(page, () => { const d = window.OCV_DEBUG.state; return !d.playing && d.t === 1 && d.preset === 'vacuum-stencil'; }));

// the X slider, the rail keys, a press on the net trace and the ring's keys
await page.evaluate(() => { const el = document.getElementById('xIn'); el.value = '2.25'; el.dispatchEvent(new Event('input', { bubbles: true })); }); s = await state();
check('the X slider sets X = 2.25 and leaves the card', s.X === 2.25 && s.preset === null, JSON.stringify({ X: s.X, preset: s.preset }));
await blur();
await page.keyboard.press('ArrowRight'); s = await state();
check('→ steps X by 0.25 (2.5)', Math.abs(s.X - 2.5) < 1e-12, `${s.X}`);
const on2 = await page.evaluate(() => window.OCV_DEBUG.netPoint(2, -0.5));
await page.mouse.move(on2.x, on2.y); await page.mouse.down(); await page.mouse.up(); s = await state();
check('a press on the net trace chart at X = 2 sets X there', Math.abs(s.X - 2) < 0.02, `${s.X}`);
const before = s.X, below = (Math.ceil(before / 0.25 - 1e-9) - 1) * 0.25;
await page.focus('#stageHandle'); await page.keyboard.press('ArrowUp'); s = await state();
check('↑ on the ring raises the second bar: X falls to the 0.25 step below', Math.abs(s.X - below) < 1e-12 && s.X < before, `${before} → ${s.X}, expected ${below}`);
await page.click('[data-lang-set="en"]'); s = await state();
check('English: the title reads FOUR LAYERS', s.hud.startsWith('FOUR LAYERS'), s.hud);

/* ---------- inside a chapter: drag the amber ring in a cited figure ---------- */
const fig = await T.open(BOOK, ID, '?embed=1&lang=en&preset=hinge-deficit', { viewport: { width: 740, height: 500 }, locale: 'en-US' });
await settle(fig, 300);
check('cited HINGE-DEFICIT plays once in view and parks at q = 5', await until(fig, () => { const d = window.OCV_DEBUG.state; return d.boot === 'done' && !d.playing && d.t === 2; }));
await settle(fig);
const [hingeHandle, tip5] = await fig.evaluate((deg) => [
  window.OCV_DEBUG.handle(), window.OCV_DEBUG.hingePoint(deg, 1.2)
], 5 * THETA * DEG - 360);
check('the ring sits on the leading face of the fifth wedge (17.61° up, on the outer layer)', !hingeHandle.hidden && Math.hypot(hingeHandle.x - tip5.x, hingeHandle.y - tip5.y) < 2, JSON.stringify({ hingeHandle, tip5 }));
const to43 = await fig.evaluate((deg) => window.OCV_DEBUG.hingePoint(deg, 1.0), 4.3 * THETA * DEG);
await fig.mouse.move(hingeHandle.x, hingeHandle.y); await fig.mouse.down(); await fig.mouse.move(to43.x, to43.y, { steps: 8 }); s = await state(fig);
check('figure: dragging the ring back to 4.3θ turns the fan to q ≈ 4.3, the gap reopening', Math.abs(s.q - 4.3) < 0.03 && s.kind === 'gap' && s.preset === null, `${s.q} ${s.kind}`);
await fig.mouse.up(); s = await state(fig);
check('figure: released, it settles on q = 4', s.q === 4, `${s.q}`);
await fig.context().close();

const figV = await T.open(BOOK, ID, '?embed=1&lang=zh&preset=vacuum-stencil', { viewport: { width: 740, height: 500 } });
await settle(figV, 300);
check('cited VACUUM-STENCIL plays once in view and parks at X = 1', await until(figV, () => { const d = window.OCV_DEBUG.state; return d.boot === 'done' && !d.playing && d.t === 1; }));
await settle(figV);
const h = await figV.evaluate(() => window.OCV_DEBUG.handle());
const top1 = await figV.evaluate((v) => window.OCV_DEBUG.barPoint(1, v), 3 * Math.exp(-1));
check('the ring sits on the top of the second bar, 3e^{−1}', !h.hidden && Math.hypot(h.x - top1.x, h.y - top1.y) < 2, JSON.stringify({ h, top1 }));
const half = await figV.evaluate((v) => window.OCV_DEBUG.barPoint(1, v), 3 * Math.exp(-0.5));
const grabOffset = -6;
await figV.mouse.move(h.x, h.y + grabOffset);
await figV.mouse.down();
s = await state(figV);
check('pressing the edge of the ring preserves X until the pointer moves', s.X === 1, String(s.X));
await figV.mouse.move(half.x, half.y + grabOffset, { steps: 6 });
await figV.mouse.up();
s = await state(figV);
check('figure: raising the second bar to 3e^{−0.5} sets X ≈ 0.5 (log of the height)', Math.abs(s.X - 0.5) < 0.03 && s.preset === null, `${s.X}`);
const on25 = await figV.evaluate(() => window.OCV_DEBUG.netPoint(2.5, -0.5));
await figV.mouse.move(on25.x, on25.y); await figV.mouse.down(); await figV.mouse.up(); s = await state(figV);
check('figure: a press on the net trace at X = 2.5 sets X there', Math.abs(s.X - 2.5) < 0.03, `${s.X}`);
await figV.context().close();

/* ---------- the stills a chapter prints ---------- */
let still = await openStill(T, BOOK, ID, 'hinge-deficit', 'zh');
s = await state(still);
check('still HINGE-DEFICIT (zh): q = 5, overlap −17.61°, the ring hidden', s.q === 5 && s.kind === 'overlap' && s.sub.includes('−17.61°') && (await still.evaluate(() => window.OCV_DEBUG.handle().hidden)), s.sub);
await still.context().close();
still = await openStill(T, BOOK, ID, 'hinge-gap', 'en');
s = await state(still);
check('still HINGE-GAP (en): q = 4, gap +57.91°', s.q === 4 && s.kind === 'gap' && s.sub.includes('+57.91°') && s.sub.includes('gap'), s.sub);
await still.context().close();
still = await openStill(T, BOOK, ID, 'vacuum-stencil', 'en');
s = await state(still);
check('still VACUUM-STENCIL (en): X = 1, H = −0.2526', s.X === 1 && rel(s.net, netRef(1)) < 1e-12 && s.sub.includes('−0.2526'), s.sub);
await still.context().close();
still = await openStill(T, BOOK, ID, 'vacuum-cancel', 'zh');
s = await state(still);
check('still VACUUM-CANCEL (zh): X = 0, the net is exactly 0', s.X === 0 && s.net === 0, JSON.stringify({ X: s.X, net: s.net }));
await still.context().close();

/* ---------- reduced motion: a playing card parks at once ---------- */
const calm = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
await settle(calm, 200);
await calm.click('[data-preset="vacuum-stencil"]'); s = await state(calm);
check('reduced motion: VACUUM-STENCIL goes straight to X = 1 without playing', s.X === 1 && !s.playing && s.preset === 'vacuum-stencil');
await calm.context().close();

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
