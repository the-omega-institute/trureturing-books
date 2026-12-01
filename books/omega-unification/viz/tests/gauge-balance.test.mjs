#!/usr/bin/env node
// Browser regression suite for omega-unification/viz/gauge-balance (Playwright + Chromium):
//   node books/omega-unification/viz/tests/gauge-balance.test.mjs        (or node tools/node/viz-test.mjs omega-unification)
// stageFirstChecks is the battery every stage-first page must pass. After it come the checks of this page, each against
// mathematics written here and never by calling the page's functions: BigInt fractions for the projection
// c = (1, −3, 2) of the three heavy multiplets and of the light slope b, and for the traces of L and R; a midpoint
// integration of the step slopes for the shift a split scalar 5 leaves behind; for the equal-depth potential the
// expanded polynomial x³ − 2x² + x, a grid scan for its wells and barrier, a bisection of its derivative, and the
// physical scale rebuilt from U₀(s) = (m_H²/v⁴)·s(s − v²/2)². Then every control (cards, chips, the stage button, the
// dials, the rail, the keyboard), pointer drags of the amber mark on the whole page and inside a chapter's frame, and
// the stills of the cited cards. The page is read through its read-only probe window.GB_DEBUG.
import { session, stageFirstChecks, settle, openStill, playsAfter, until, cjkLeftovers, inkShare } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-unification', ID = 'gauge-balance';
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent mathematics ---------- */
const gcdB = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d = 1) => { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const g = gcdB(n, d) || 1n; return [n / g, d / g]; };
const fadd = (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const fmul = (a, b) => F(a[0] * b[0], a[1] * b[1]);
const fval = (a) => Number(a[0]) / Number(a[1]);
const fdot = (a, b) => a.reduce((s, x, i) => fadd(s, fmul(x, b[i])), F(0));
/** a page fraction [n, d] (numbers) equals the BigInt fraction a */
const feq = (x, a) => Array.isArray(x) && BigInt(x[0]) * a[1] === a[0] * BigInt(x[1]);
const near = (a, b, tol = 1e-12) => Math.abs(a - b) <= tol;

// §4.1: the projection and the four index vectors (Y with grand-unified normalization, SU(2), SU(3))
const C = [F(1), F(-3), F(2)];
const VEC = { family: [F(1), F(1), F(1)], neutral: [F(0), F(2), F(3)], charged: [F(5), F(3), F(2)], light: [F(41, 10), F(-19, 6), F(-7)] };
const PER = Object.fromEntries(Object.entries(VEC).map(([k, v]) => [k, fdot(C, v)]));
check('spec: c·v = 0 for (1, 1, 1), (0, 2, 3), (5, 3, 2) and c·b = −2/5 (the chapter)', ['family', 'neutral', 'charged'].every((k) => PER[k][0] === 0n) && PER.light[0] === -2n && PER.light[1] === 5n);
// §4.1: one-loop increments of the split scalar 5, the doublet H/3 and the triplet C/3
const PROJ_H = fmul(fdot(C, [F(3, 10), F(1, 2), F(0)]), F(1, 3)), PROJ_C = fmul(fdot(C, [F(1, 5), F(0), F(1, 2)]), F(1, 3));
const SLOPE = 1 / (5 * Math.PI);
/** ΔC(μ) by the midpoint rule over dC/d ln μ = −(c·Δb)/(2π), Δb switching on at ln μ = 0 (doublet) and at ℓ (triplet) */
function shiftByIntegration(mu, ell, n = 40000) {
  const a = -1, h = (mu - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) {
    const x = a + (i + 0.5) * h;
    s += -((x >= 0 ? fval(PROJ_H) : 0) + (x >= ell ? fval(PROJ_C) : 0)) / (2 * Math.PI);
  }
  return s * h;
}
// §5.1: L = (2/5, 2, 1), R = (8/5, 0, 1), W_L = 1
const LV = [F(2, 5), F(2), F(1)], RV = [F(8, 5), F(0), F(1)];
const tracesOf = (wr) => LV.map((l, i) => fadd(l, fmul(wr, RV[i])));   // wr as a BigInt fraction
// §6.2: u(x) = x³ − 2x² + x, u′(x) = 3x² − 4x + 1, and the physical scale from U₀(s)
const u3 = (x) => ((x - 2) * x + 1) * x;
const du3 = (x) => (3 * x - 4) * x + 1;
const MH = 125.25, VEV = 246.22;
const U0 = (x) => { const s = (x * VEV * VEV) / 2; return ((MH * MH) / VEV ** 4) * s * (s - (VEV * VEV) / 2) ** 2; };
function bisect(f, a, b) { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; }
// the wells and the barrier of u on [0, 1.5], found by a grid scan (no formula from the chapter)
const GRID = Array.from({ length: 15001 }, (_, i) => i * 1e-4);
const vals = GRID.map(u3);
const minima = GRID.filter((x, i) => (i === 0 || vals[i] <= vals[i - 1]) && (i === GRID.length - 1 || vals[i] < vals[i + 1]));
const maxima = GRID.filter((x, i) => i > 0 && i < GRID.length - 1 && vals[i] >= vals[i - 1] && vals[i] > vals[i + 1]);
const BARRIER_X = bisect(du3, 0.2, 0.5), WELL_X = bisect(du3, 0.8, 1.2);
check('spec: u = x(x − 1)² has its local minima at x = 0 and x = 1 and one barrier between them (grid scan)',
  minima.length === 2 && near(minima[0], 0) && near(minima[1], 1, 1e-4) && maxima.length === 1 && near(maxima[0], 1 / 3, 1e-4), JSON.stringify({ minima, maxima }));

/* ---------- the page ---------- */
const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page, 300);
const probe = async (p = page) => { await settle(p); return p.evaluate(() => window.GB_DEBUG.state); };
const seek = async (t, p = page) => { await p.evaluate((v) => window.GB_DEBUG.seek(v), t); return probe(p); };
const at = async (t, p = page) => { await settle(p); return p.evaluate((v) => window.GB_DEBUG.at(v), t); };
/** press on `from`, move to `to` in steps and release; returns the state and how far the amber mark ends from the pointer */
async function drag(p, from, to) {
  await p.mouse.move(from[0], from[1]); await p.mouse.down();
  await p.mouse.move(to[0], to[1], { steps: 8 }); await p.mouse.up();
  const s = await probe(p), end = await p.evaluate((v) => window.GB_DEBUG.at(v), s.t);
  return { s, off: Math.hypot(end[0] - to[0], end[1] - to[1]) };
}
const pick = async (card, p = page) => { await p.click(`[data-preset="${card}"]`); return probe(p); };
const sweep = (p, list, part) => p.evaluate(([l, k]) => l.map((v) => { window.GB_DEBUG.seek(v); return window.GB_DEBUG.state[k]; }), [list, part]);

check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
let s = await probe();
check('opens on the blind-threshold card: the charged vector (5, 3, 2) at w = 1, not playing', s.card === 'blind-threshold' && s.scene === 'blind' && s.blind.multi === 'charged' && s.t === 1 && !s.playing, JSON.stringify({ card: s.card, multi: s.blind.multi, t: s.t }));
check('every card draws its picture on the stage', await (async () => {
  for (const c of ['blind-threshold', 'split-threshold', 'trace-balance', 'equal-depth']) { await pick(c); await page.evaluate(() => window.GB_DEBUG.seek(window.GB_DEBUG.state.max / 2)); await settle(page); if ((await inkShare(page, '#cv')) < 0.02 || (await inkShare(page, '#plot')) < 0.01) return false; }
  return true;
})());

/* ---------- §4.1 blind threshold ---------- */
s = await pick('blind-threshold');
check('blind-threshold: the HUD shows 5.00 − 9.00 + 4.00 = 0 at w = 1', s.hud.includes('5.00 − 9.00 + 4.00 = 0'), s.hud);
let worst = 0, exact = true, zeros = true, chipsKeep = true;
for (const k of ['family', 'neutral', 'charged', 'light']) {
  await page.click(`#multiChips [data-multi="${k}"]`);
  const st = await probe();
  chipsKeep = chipsKeep && st.card === 'blind-threshold' && st.blind.multi === k;
  exact = exact && feq(st.blind.perUnit, PER[k]);
  const rows = await sweep(page, [0, 0.5, 1, 1.75, 2.2, 3], 'blind');
  for (const b of rows) {
    const want = C.map((c, i) => fval(fmul(c, VEC[k][i])) * b.w), sum = fval(PER[k]) * b.w;
    worst = Math.max(worst, ...want.map((x, i) => Math.abs(x - b.terms[i])), Math.abs(b.sum - sum), Math.abs(b.running[2] - b.sum), Math.abs(b.running[1] - (want[0] + want[1])));
    if (k !== 'light') zeros = zeros && b.sum === 0 && b.zero;
  }
}
check('blind-threshold: the three signed parts c_i·w·v_i and their sum for four multiplets and six weights', worst < 1e-12, `max error ${worst}`);
check('blind-threshold: c·v per unit weight is the exact fraction (0, 0, 0, −2/5)', exact);
check('blind-threshold: for (1, 1, 1), (0, 2, 3) and (5, 3, 2) the sum is exactly zero at every weight', zeros);
check('blind-threshold: the multiplet chips switch the multiplet and keep the card', chipsKeep);
s = await seek(1);
check('blind-threshold: the light slope b at w = 1 reads 4.10 + 9.50 − 14.00 = −0.40', s.blind.multi === 'light' && near(s.blind.sum, -0.4) && s.hud.includes('4.10 + 9.50 − 14.00 = −0.40'), s.hud);
check('blind-threshold: the exact readout spells 41/10 + 19/2 − 14 = −2/5', (await page.textContent('#roV4')).includes('41/10 + 19/2 − 14 = −2/5'), await page.textContent('#roV4'));
// the button on the stage cycles the multiplets and names the next one
const cycle = [];
for (let i = 0; i < 4; i++) { const before = (await probe()).action; await page.click('#stageAct'); const st = await probe(); cycle.push([before, st.blind.multi]); }
check('blind-threshold: the stage button cycles light → family → neutral → charged → light and names the next', cycle.map((c) => c[1]).join() === 'family,neutral,charged,light'
  && cycle[0][0].includes('(1, 1, 1)') && cycle[1][0].includes('(0, 2, 3)') && cycle[2][0].includes('(5, 3, 2)'), JSON.stringify(cycle));
// drag the amber node: up for (5, 3, 2) and b, down for (1, 1, 1) (its weak step ends below zero)
for (const [k, w0, w1] of [['charged', 1, 2.5], ['family', 1, 2.2], ['light', 2, 0.6]]) {
  await page.click(`#multiChips [data-multi="${k}"]`); await seek(w0);
  const { s: d, off } = await drag(page, await at(w0), await at(w1));
  check(`blind-threshold (${k}): dragging the amber node from w = ${w0} to ${w1} sets the common weight and the node follows the pointer`,
    d.scene === 'blind' && near(d.blind.w, w1, 0.02) && off < 1.5 && d.card === 'blind-threshold' && !d.playing, `w = ${d.blind.w}, ${off.toFixed(2)}px off`);
}
// the dial and the rail
await page.click('#multiChips [data-multi="charged"]');
await page.evaluate(() => { const el = document.getElementById('fW'); el.value = '2.4'; el.dispatchEvent(new Event('input', { bubbles: true })); });
s = await probe();
check('blind-threshold: the weight dial moves the rail', near(s.t, 2.4) && near(s.blind.w, 2.4) && s.blind.sum === 0, `t = ${s.t}`);
await page.locator('body').click({ position: { x: 5, y: 5 } });
await seek(1); await page.keyboard.press('ArrowRight'); s = await probe();
check('blind-threshold: → steps the weight by 0.25', near(s.blind.w, 1.25), `w = ${s.blind.w}`);
await page.keyboard.press('End'); s = await probe();
check('blind-threshold: End goes to w = 3', near(s.blind.w, 3));
await seek(1);
await page.keyboard.press('Space');
check('Space plays the weight', await until(page, () => { const d = window.GB_DEBUG.state; return d.playing && d.t > 1; }));
await page.keyboard.press('Space'); check('Space pauses', !(await probe()).playing);

/* ---------- §4.1 split threshold ---------- */
check('split-threshold: the card sweeps the triplet threshold by itself', await playsAfter(page, () => page.click('[data-preset="split-threshold"]'), () => { const d = window.GB_DEBUG && window.GB_DEBUG.state; return d ? { playing: d.playing, t: d.t } : null; }));
s = await seek(0);
check('split-threshold: the rail runs from equal masses to m_C = 100 m_H, the shift starts at zero', s.scene === 'split' && near(s.max, Math.log(100)) && s.split.shift === 0 && near(s.split.ratio, 1));
check('split-threshold: the slope projections are the exact −2/5 (doublet) and +2/5 (triplet)', feq(s.split.projDoublet, PROJ_H) && feq(s.split.projTriplet, PROJ_C) && PROJ_H[0] === -2n && PROJ_C[0] === 2n && PROJ_H[1] === 5n);
worst = 0;
for (const b of await sweep(page, [0.5, Math.log(10), 3.3, Math.log(100)], 'split')) worst = Math.max(worst, Math.abs(b.shift - Math.log(b.ratio) * SLOPE), Math.abs(b.ratio - Math.exp(b.ell)), Math.abs(b.slope - SLOPE));
check('split-threshold: the retained shift is ln(m_C/m_H)/(5π) on the whole rail', worst < 1e-12, `max error ${worst}`);
await seek(Math.log(10));
const mus = [-0.8, -0.1, 0.4, 1.1, 2.0, 2.3, 2.5, 4.0, 5.3];
const drawn = await page.evaluate((xs) => window.GB_DEBUG.curve(xs), mus);
worst = Math.max(...mus.map((mu, i) => Math.abs(drawn[i] - shiftByIntegration(mu, Math.log(10)))));
check('split-threshold: the drawn ΔC(μ) equals the integral of the two step slopes (midpoint rule)', worst < 1e-4, `max error ${worst}`);
{
  const { s: d, off } = await drag(page, await at(Math.log(10)), await at(3.5));
  check('split-threshold: dragging the amber line moves the triplet threshold and the mark follows the pointer', near(d.split.ell, 3.5, 0.02) && off < 1.5 && near(d.split.shift, d.split.ell * SLOPE), `ℓ = ${d.split.ell}, ${off.toFixed(2)}px off`);
}

/* ---------- §5.1 trace balance ---------- */
s = await pick('trace-balance');
check('trace-balance: opens at W_R = W_L = 1 with all three traces 2 and L + R = (2, 2, 2) exact',
  s.scene === 'trace' && s.trace.WR === 1 && s.trace.WL === 1 && s.trace.traces.every((t) => near(t, 2)) && s.trace.balanced && s.trace.sumLR.every((q) => feq(q, F(2))) && s.hud.includes('同为 2'), s.hud);
const wrGrid = Array.from({ length: 201 }, (_, i) => i / 100);
const rows = await sweep(page, wrGrid, 'trace');
worst = 0; let onlyOne = true;
rows.forEach((r, i) => {
  const want = tracesOf(F(i, 100)).map(fval);
  worst = Math.max(worst, ...want.map((x, j) => Math.abs(x - r.traces[j])), Math.abs(r.weakColor - (1 - r.WR)), Math.abs(r.yColor - 0.6 * (r.WR - 1)), Math.abs(r.spread - (Math.max(...want) - Math.min(...want))));
  const equal = Math.max(...want) - Math.min(...want) < 1e-12;
  if (r.balanced !== (i === 100) || equal !== (i === 100)) onlyOne = false;
});
check('trace-balance: the three traces, weak − color and Y − color for 201 right weights', worst < 1e-12, `max error ${worst}`);
check('trace-balance: the traces coincide (at 2) only at W_R = 1', onlyOne);
await seek(1);
{
  const { s: d, off } = await drag(page, await at(1), await at(0.4));
  check('trace-balance: dragging the amber handle sets the right-handed weight and keeps the card', near(d.trace.WR, 0.4, 0.02) && off < 1.5 && d.card === 'trace-balance' && near(d.trace.spread, 1.6 * 0.6, 0.04), `W_R = ${d.trace.WR}, ${off.toFixed(2)}px off`);
}
await page.evaluate(() => { const el = document.getElementById('fWR'); el.value = '1.5'; el.dispatchEvent(new Event('input', { bubbles: true })); });
s = await probe();
check('trace-balance: the W_R dial moves the rail; Y 2.8, weak 2, color 2.5', near(s.trace.WR, 1.5) && near(s.trace.traces[0], 2.8) && near(s.trace.traces[1], 2) && near(s.trace.traces[2], 2.5) && !s.trace.balanced);

/* ---------- §6.2 equal depth ---------- */
s = await pick('equal-depth');
check('equal-depth: opens with the probe on the barrier top x = 1/3, u = 4/27', s.scene === 'depth' && near(s.depth.x, 1 / 3) && s.depth.basin === 'top' && near(s.depth.u, 4 / 27, 1e-15) && s.hud.includes('1/3') && s.hud.includes('4/27'), s.hud);
check('equal-depth: the barrier the page states is the one found here (bisection of u′, scan of u)',
  near(fval(s.depth.barrier.x.map(BigInt)), BARRIER_X, 1e-12) && near(fval(s.depth.barrier.u.map(BigInt)), u3(BARRIER_X), 1e-12) && near(WELL_X, 1, 1e-12) && near(u3(WELL_X), 0, 1e-15));
check('equal-depth: the physical barrier is (m_H²v²/8)·4/27 = 1.7612 × 10⁷ GeV⁴ (the chapter), as U₀(s) gives it',
  near(s.depth.U / U0(1 / 3), 1, 1e-9) && near(s.depth.U / 1.7612e7, 1, 5e-5), `${s.depth.U}`);
worst = 0; let basins = true;
for (const d of await sweep(page, [0, 0.05, 0.2, 1 / 3, 0.5, 0.8, 1, 1.2, 1.5], 'depth')) {
  worst = Math.max(worst, Math.abs(d.u - u3(d.x)), Math.abs(d.slope - du3(d.x)), Math.abs(d.U - U0(d.x)) / 1e8, Math.abs(d.r - VEV * Math.sqrt(d.x)) / VEV);
  const want = Math.abs(d.x) < 1e-12 ? 'well0' : Math.abs(d.x - 1) < 1e-12 ? 'well1' : Math.abs(d.x - 1 / 3) < 1e-12 ? 'top' : -du3(d.x) < 0 && d.x < BARRIER_X ? 'to0' : 'to1';
  basins = basins && d.basin === want && d.x >= 0;
}
check('equal-depth: u, u′, U₀ and r = v√x along the field', worst < 1e-9, `max error ${worst}`);
check('equal-depth: the probe rests in the wells and on the barrier, and otherwise rolls the way −u′ points', basins);
await seek(0.6);
const xs = [0, 0.1, 0.25, 0.7, 1.3];
const ys = await page.evaluate((v) => window.GB_DEBUG.curve(v), xs);
check('equal-depth: the drawn curve is x³ − 2x² + x', xs.every((x, i) => near(ys[i], u3(x))));
await seek(1 / 3);
{
  const { s: d, off } = await drag(page, await at(1 / 3), await at(1));
  check('equal-depth: dragging the probe into the well x = 1 brings u to 0', near(d.depth.x, 1, 0.01) && d.depth.u < 1e-3 && off < 1.5, `x = ${d.depth.x}, ${off.toFixed(2)}px off`);
  const box = await page.evaluate(() => { const r = document.getElementById('cv').getBoundingClientRect(); return [r.left, r.top]; });
  const far = await at(0.5);
  const { s: e } = await drag(page, far, [box[0] + 6, far[1]]);
  check('equal-depth: the field stops at x = 0 (x = 2s/v² ≥ 0)', e.depth.x === 0 && e.depth.u === 0 && e.depth.basin === 'well0', `x = ${e.depth.x}`);
}
await page.click('#stageAct'); s = await probe();
check('equal-depth: the stage button shows the Standard Model curve for comparison', s.depth.sm && (await page.textContent('#legend')).includes('标准模型') && s.card === 'equal-depth');
await page.click('#smChips [data-sm="off"]'); s = await probe();
check('equal-depth: the SM chip hides it again', !s.depth.sm && !(await page.textContent('#legend')).includes('标准模型'));

/* ---------- the cited cards inside a chapter: a reader drags in the frame ---------- */
for (const [card, w, h, from, to, read] of [
  ['trace-balance', 740, 500, 1, 1.6, (d) => d.trace.WR],
  ['equal-depth', 334, 500, 1 / 3, 1.2, (d) => d.depth.x],
  ['blind-threshold', 334, 500, 1, 2, (d) => d.blind.w]
]) {
  const fig = await T.open(BOOK, ID, `?embed=1&lang=en&preset=${card}`, { viewport: { width: w, height: h }, locale: 'en-US' });
  await settle(fig, 400);
  const st = await probe(fig);
  check(`cited ${card} (${w} × ${h}): opens on its card`, st.card === card && (await fig.evaluate(() => document.documentElement.dataset.figure === '1')));
  const { s: d, off } = await drag(fig, await at(from, fig), await at(to, fig));
  check(`cited ${card} (${w} × ${h}): dragging the amber mark in the frame moves the quantity of the card`, near(read(d), to, 0.03) && off < 1.5, `${read(d)}, ${off.toFixed(2)}px off`);
  if (card === 'blind-threshold') {
    await fig.click('#stageAct');   // (5, 3, 2) → the light slope b
    const l = await probe(fig);
    check('cited blind-threshold: the stage button switches to the light slope b in the frame, and its sum is −2/5·w', l.blind.multi === 'light' && near(l.blind.sum, -0.4 * l.blind.w) && l.hud.includes('b = (41/10, −19/6, −7)') && l.card === card, l.hud);
  }
  await fig.context().close();
}

/* ---------- the stills a chapter prints: the frame carries the numbers of its caption ---------- */
for (const lang of ['zh', 'en']) {
  let st = await openStill(T, BOOK, ID, 'blind-threshold', lang);
  let d = await probe(st);
  check(`still blind-threshold (${lang}): (5, 3, 2) at w = 1, 5.00 − 9.00 + 4.00 = 0`, d.blind.multi === 'charged' && d.blind.w === 1 && d.hud.includes('5.00 − 9.00 + 4.00 = 0'), d.hud);
  if (lang === 'en') { const left = await cjkLeftovers(st); check('still blind-threshold (en): no Chinese', left.length === 0, left.slice(0, 3).join(' | ')); }
  await st.context().close();
  st = await openStill(T, BOOK, ID, 'trace-balance', lang);
  d = await probe(st);
  check(`still trace-balance (${lang}): W_R = W_L = 1, traces 2.00 · 2.00 · 2.00`, d.trace.WR === 1 && d.hud.includes('2.00 · 2.00 · 2.00'), d.hud);
  await st.context().close();
  st = await openStill(T, BOOK, ID, 'equal-depth', lang);
  d = await probe(st);
  check(`still equal-depth (${lang}): probe x = 1/3, u = 4/27, wells at 0 and 1`, near(d.depth.x, 1 / 3) && d.hud.includes('x = 1/3') && d.hud.includes('4/27') && d.hud.includes('0') && d.hud.includes('1'), d.hud);
  if (lang === 'en') { const left = await cjkLeftovers(st); check('still equal-depth (en): no Chinese', left.length === 0, left.slice(0, 3).join(' | ')); }
  await st.context().close();
  st = await openStill(T, BOOK, ID, 'split-threshold', lang);
  d = await probe(st);
  check(`still split-threshold (${lang}): m_C = 100 m_H, retained shift 0.293`, near(d.split.ratio, 100, 1e-9) && !d.playing && d.hud.includes('100.0') && d.hud.includes('0.293'), d.hud);
  await st.context().close();
}

/* ---------- reduced motion: the sweep steps in whole stops of the rail and parks on its still ---------- */
{
  const calm = await T.open(BOOK, ID, '?lang=zh', { reducedMotion: 'reduce' });
  await settle(calm, 300);
  await calm.click('[data-preset="split-threshold"]');
  const moved = await until(calm, () => { const d = window.GB_DEBUG.state; return d.t > 0 && Math.abs(d.t / 0.5 - Math.round(d.t / 0.5)) < 1e-9; });
  check('reduced motion: the split card steps by whole stops of 0.5', moved);
  // a step lands every 0.45 s of frames, so a busy runner may take long: wait for the page, not for a fixed time
  const parked = await until(calm, () => { const d = window.GB_DEBUG.state; return !d.playing && Math.abs(d.t - d.max) < 1e-12; }, undefined, 180000);
  const end = await calm.evaluate(() => window.GB_DEBUG.state.split);
  check('reduced motion: the sweep stops on its still, m_C = 100 m_H', parked && Math.abs(end.ratio - 100) < 1e-9, JSON.stringify(end));
  await calm.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
