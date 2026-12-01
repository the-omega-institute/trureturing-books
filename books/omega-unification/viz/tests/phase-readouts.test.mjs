#!/usr/bin/env node
// Browser regression suite for omega-unification/viz/phase-readouts (Playwright + Chromium):
//   node books/omega-unification/viz/tests/phase-readouts.test.mjs        (or node tools/node/viz-test.mjs omega-unification)
// stageFirstChecks is the battery every stage-first page must pass. After it come the checks of this page, each claim
// against mathematics written here, never by calling the page's own functions:
//   ch. 2  quaternions as 2 × 2 complex matrices (half-traces, the group commutator, |UV − VU|² from the Frobenius norm)
//   ch. 3  the Cayley coefficient (ρ − 1)/ρ by complex division
//   ch. 8  Rodrigues' formula for the rotation by φ = 2 arctan t about e₃
//   ch. 9  the cube roots of unity e^(−2πiΔB/3) and divisibility by 3
// and the exact fractions of the readouts by integer arithmetic. Then the controls: cards, keys, playback, pointer drags
// on both pictures of every card (also inside a chapter's frame), and the stills that PDF and EPUB print.
// The page is read through its probe window.PHASE_DEBUG; PHASE_DEBUG.handle(value, panel) only gives screen positions.
import { session, stageFirstChecks, settle, until, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-unification', ID = 'phase-readouts';
/** Each card and the rail time of its hand computation: θ = 90°, β = 1/2 (rail β + 1), t = 1/2, ΔB = 1 (rail ΔB + 6). */
const CARDS = { 'quaternion-axes': 90, 'cayley-circle': 1.5, 'cayley-fold': 0.5, 'baryon-triality': 7 };
const MAX = { 'quaternion-axes': 360, 'cayley-circle': 3, 'cayley-fold': 3, 'baryon-triality': 12 };

/* ---------- independent mathematics ---------- */
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (n, d) => { const g = gcd(Math.abs(n), Math.abs(d)) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return (d === 1 ? `${n}` : `${n}/${d}`).replace('-', '−'); };
// complex numbers [re, im] and 2 × 2 complex matrices
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mmul = (A, B) => [[cadd(cmul(A[0][0], B[0][0]), cmul(A[0][1], B[1][0])), cadd(cmul(A[0][0], B[0][1]), cmul(A[0][1], B[1][1]))],
  [cadd(cmul(A[1][0], B[0][0]), cmul(A[1][1], B[1][0])), cadd(cmul(A[1][0], B[0][1]), cmul(A[1][1], B[1][1]))]];
const adj = (A) => [[[A[0][0][0], -A[0][0][1]], [A[1][0][0], -A[1][0][1]]], [[A[0][1][0], -A[0][1][1]], [A[1][1][0], -A[1][1][1]]]];
/** a + bi + cj + dk as [[a + bi, c + di], [−c + di, a − bi]]: i ↦ diag(i, −i), j ↦ [[0, 1], [−1, 0]], k ↦ [[0, i], [i, 0]]. */
const mat = ([a, b, c, d]) => [[[a, b], [c, d]], [[-c, d], [a, -b]]];
const halfTrace = (A) => (A[0][0][0] + A[1][1][0]) / 2;
const frob2 = (A) => A.flat().reduce((s, z) => s + z[0] * z[0] + z[1] * z[1], 0);
function clocks(deg) {
  const r = 1 / Math.sqrt(5), a = 2 / Math.sqrt(5), th = deg * Math.PI / 180;
  const U = mat([r, a, 0, 0]), V = mat([r, a * Math.cos(th), a * Math.sin(th), 0]);
  const UV = mmul(U, V), VU = mmul(V, U);
  const D = UV.map((row, i) => row.map((z, j) => [z[0] - VU[i][j][0], z[1] - VU[i][j][1]]));
  return { E: (16 / 25) * Math.sin(th) ** 2, z: halfTrace(mmul(U, adj(V))), reC: halfTrace(mmul(UV, mmul(adj(U), adj(V)))), comm2: frob2(D) / 2 };
}
function cayley(beta, gamma = 1) {
  const n = [beta - 1, gamma], m = beta * beta + gamma * gamma;                  // (ρ − 1)/ρ = (ρ − 1)·ρ̄/|ρ|²
  const z = cmul(n, [beta, -gamma]); return [z[0] / m, z[1] / m];
}
function rodrigues(t) {
  const phi = 2 * Math.atan(t), n = [0, 0, 1], K = [[0, -n[2], n[1]], [n[2], 0, -n[0]], [-n[1], n[0], 0]];
  const K2 = K.map((row, i) => row.map((_, j) => K[i].reduce((s, _, k) => s + K[i][k] * K[k][j], 0)));
  return [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? 1 : 0) + Math.sin(phi) * K[i][j] + (1 - Math.cos(phi)) * K2[i][j]));
}

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page, 300);
const state = async (p = page) => { await settle(p); return p.evaluate(() => window.PHASE_DEBUG.state); };
const seek = async (t, p = page) => { await p.evaluate((v) => window.PHASE_DEBUG.seek(v), t); return state(p); };
const pick = async (id, p = page) => { await p.click(`[data-preset="${id}"]`); return state(p); };
const text = async (sel, p = page) => (await p.textContent(sel)).trim();
const handle = (v, k = 'A', p = page) => p.evaluate(([v, k]) => window.PHASE_DEBUG.handle(v, k), [v, k]);
const press = async (xy, p = page) => { await p.mouse.move(xy[0], xy[1]); await p.mouse.down(); await p.mouse.up(); return state(p); };
const drag = async (from, to, p = page) => { await p.mouse.move(from[0], from[1]); await p.mouse.down(); await p.mouse.move(to[0], to[1], { steps: 8 }); await p.mouse.up(); return state(p); };

let s = await state();
check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
check('opens on the card of ch. 2 at θ = 90°, paused', s.preset === 'quaternion-axes' && s.scene === 'quaternion-axes' && s.t === 90 && !s.playing, JSON.stringify(s));

// every card puts the rail on its hand computation, with its own range
for (const [id, t] of Object.entries(CARDS)) {
  s = await pick(id);
  check(`card ${id}: its scene, rail time ${t} of ${MAX[id]}, paused`, s.scene === id && s.preset === id && s.t === t && s.max === MAX[id] && !s.playing, JSON.stringify({ scene: s.scene, t: s.t, max: s.max }));
}

/* ---------- ch. 2: the two quaternion clocks ---------- */
await pick('quaternion-axes');
let worst = 0;
for (const deg of [0, 17, 30, 45, 90, 123, 180, 251, 300, 345]) {
  s = await seek(deg); const ref = clocks(deg);
  const uLen = Math.hypot(...s.u), vLen = Math.hypot(...s.v), cosUV = (s.u[0] * s.v[0] + s.u[1] * s.v[1] + s.u[2] * s.v[2]) / (uLen * vLen);
  worst = Math.max(worst, Math.abs(s.E - ref.E), Math.abs(s.area2 - ref.E), Math.abs(s.comm2 - ref.comm2), Math.abs(s.comm2 - 4 * ref.E), Math.abs(s.C[0] - ref.reC),
    Math.abs(s.C[0] - (1 - 2 * ref.E)), Math.abs(s.z - ref.z), Math.abs(s.x - 1 / Math.sqrt(5)), Math.abs(s.y - 1 / Math.sqrt(5)),
    Math.abs(uLen - 2 / Math.sqrt(5)), Math.abs(vLen - 2 / Math.sqrt(5)), Math.abs(cosUV - Math.cos(deg * Math.PI / 180)), Math.abs(Math.hypot(...s.C) - 1));
}
check('ch. 2: E = (16/25)sin²θ = |u × v|², |UV − VU|² = 4E, Re(UVU⁻¹V⁻¹) = 1 − 2E and z = Re(UV⁻¹) at ten angles (2 × 2 matrices)', worst < 1e-12, `max error ${worst}`);
s = await seek(90);
check('ch. 2: at θ = 90° the readouts are E = 16/25, 4E = 64/25, 1 − 2E = −7/25, z = 1/5',
  (await text('#roKey')) === frac(16, 25) && (await text('#roV2')) === frac(64, 25) && (await text('#roV3')) === frac(25 - 32, 25) && (await text('#roV1')) === frac(1, 5),
  [await text('#roKey'), await text('#roV2'), await text('#roV3'), await text('#roV1')].join(' | '));
check('ch. 2: the unit-circle reading at θ = 90° is (−7/25, 24/25)', (await text('#pillPhase')).includes(`(${frac(-7, 25)}, ${frac(24, 25)})`), await text('#pillPhase'));
s = await seek(60);   // sin²60° = 3/4: E = 12/25, 4E = 48/25, 1 − 2E = 1/25; cos 60° = 1/2: z = 1/5 + 2/5 = 3/5
check('ch. 2: at θ = 60° the readouts are E = 12/25, 4E = 48/25, 1 − 2E = 1/25, z = 3/5',
  (await text('#roKey')) === frac(16 * 3, 25 * 4) && (await text('#roV2')) === frac(64 * 3, 25 * 4) && (await text('#roV3')) === frac(100 - 96, 100) && (await text('#roV1')) === frac(1 + 2, 5),
  [await text('#roKey'), await text('#roV2'), await text('#roV3'), await text('#roV1')].join(' | '));
s = await seek(0);
check('ch. 2: at θ = 0 the clocks commute: E = 0 and the commutator is 1', Math.abs(s.E) < 1e-12 && Math.abs(s.C[0] - 1) < 1e-12 && (await text('#roKey')) === '0');

/* ---------- ch. 3: the Cayley map of the synthetic probe ---------- */
await pick('cayley-circle');
worst = 0; let sides = true;
for (const beta of [-1, -0.4, 0, 0.25, 0.5, 0.9, 1.7, 2]) {
  s = await seek(beta + 1); const z = cayley(beta), a2 = z[0] ** 2 + z[1] ** 2;
  worst = Math.max(worst, Math.abs(s.beta - beta), Math.abs(s.zr - z[0]), Math.abs(s.zi - z[1]), Math.abs(s.abs2 - a2));
  if (beta === 0.5 ? Math.abs(a2 - 1) > 1e-12 : Math.sign(a2 - 1) !== Math.sign(0.5 - beta)) sides = false;
}
check('ch. 3: z = 1 − 1/ρ for ρ = β + i at eight β (complex division)', worst < 1e-12, `max error ${worst}`);
check('ch. 3: |z| = 1 exactly at β = 1/2, |z| > 1 left of it and |z| < 1 right of it', sides);
s = await seek(1.5);
check('ch. 3: at β = 1/2 the readouts are z = 3/5 + 4i/5, |z| = 1, |z|² − 1 = 0',
  (await text('#roV2')) === '3/5 + 4i/5' && (await text('#roV3')) === '1' && (await text('#roKey')) === '0',
  [await text('#roV2'), await text('#roV3'), await text('#roKey')].join(' | '));
s = await seek(1);
check('ch. 3: at β = 0 the probe is ρ = i and z = 1 + i', (await text('#roV1')) === 'i' && (await text('#roV2')) === '1 + i', await text('#roV2'));
s = await seek(2);
check('ch. 3: at β = 1, z = 1/2 + i/2 and |z|² − 1 = −1/2', (await text('#roV2')) === '1/2 + i/2' && (await text('#roKey')) === frac(-1, 2), await text('#roV2'));

/* ---------- ch. 8: the rational Cayley rotation about e₃ ---------- */
await pick('cayley-fold');
worst = 0;
for (const t of [0, 0.25, 1 / 3, 0.5, 1, 1.7, 3]) {
  s = await seek(t); const R = rodrigues(t);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) worst = Math.max(worst, Math.abs(s.R[i][j] - R[i][j]));
  worst = Math.max(worst, Math.abs(s.R[0][0] - (1 - t * t) / (1 + t * t)), Math.abs(s.R[1][0] - 2 * t / (1 + t * t)), Math.abs(s.phi - 2 * Math.atan(t)));
}
check('ch. 8: R matches Rodrigues for the angle 2 arctan t about e₃, and R e₁ = ((1 − t²)/(1 + t²), 2t/(1 + t²), 0), at seven t', worst < 1e-12, `max error ${worst}`);
s = await seek(0.5);
check('ch. 8: at t = 1/2, R e₁ = (3/5, 4/5, 0), R e₂ = (−4/5, 3/5, 0) and 3² + 4² = 5²',
  (await text('#roKey')) === '(3/5, 4/5, 0)' && (await text('#roV2')) === `(${frac(-4, 5)}, 3/5, 0)` && (await text('#roV4')) === '3² + 4² = 5²',
  [await text('#roKey'), await text('#roV2'), await text('#roV4')].join(' | '));
s = await seek(0.75);   // (16 − 9, 24, 25)
check('ch. 8: at t = 3/4, R e₁ = (7/25, 24/25, 0) and 7² + 24² = 25²', (await text('#roKey')) === '(7/25, 24/25, 0)' && (await text('#roV4')) === '7² + 24² = 25²', await text('#roKey'));
s = await seek(1 / 3);  // (9 − 1, 6, 10) / 2
check('ch. 8: at t = 1/3, R e₁ = (4/5, 3/5, 0)', (await text('#roKey')) === '(4/5, 3/5, 0)', await text('#roKey'));

/* ---------- ch. 9: baryon triality ---------- */
await pick('baryon-triality');
worst = 0; let rule = true;
for (let dB = -6; dB <= 6; dB++) {
  s = await seek(dB + 6); const a = -2 * Math.PI * dB / 3;
  worst = Math.max(worst, Math.abs(s.re - Math.cos(a)), Math.abs(s.im - Math.sin(a)));
  const neutral = dB % 3 === 0, X = ((-dB % 3) + 3) % 3;
  if (s.dB !== dB || s.neutral !== neutral || s.X !== X) rule = false;
  const key = await text('#roKey'), want = neutral ? '1' : X === 2 ? '−1/2 − (√3/2)i' : '−1/2 + (√3/2)i';
  if (key !== want) rule = false;
}
check('ch. 9: the phase e^(−2πiΔB/3) for ΔB = −6 … 6', worst < 1e-12, `max error ${worst}`);
check('ch. 9: neutral exactly for multiples of 3, X = −ΔB mod 3, and the exact phase in the readout', rule);
s = await seek(7);
check('ch. 9: ΔB = 1 (QQQL) is forbidden: phase −1/2 − (√3/2)i', !s.neutral && (await text('#hudSub')).includes('−1/2 − (√3/2)i'), await text('#hudSub'));

/* ---------- keys and playback ---------- */
await pick('quaternion-axes');
await page.keyboard.press('ArrowRight'); s = await state();
check('→ steps θ by 15°', s.t === 105, `${s.t}`);
await pick('cayley-circle');
await page.keyboard.press('ArrowRight'); s = await state();
check('→ steps β by 1/4', Math.abs(s.beta - 0.75) < 1e-12, `${s.beta}`);
await pick('baryon-triality');
await page.keyboard.press('ArrowLeft'); s = await state();
check('← steps ΔB by 1', s.dB === 0 && s.neutral, `${s.dB}`);
await page.click('#rew'); s = await state();
check('⏮ goes back to the start of the rail: ΔB = −6', s.t === 0 && s.dB === -6);
await pick('cayley-fold');
await page.keyboard.press('Space');
check('Space plays the card from t = 1/2', await until(page, () => { const d = window.PHASE_DEBUG.state; return d.playing && d.t > 0.5; }));
await page.keyboard.press('Space');
check('Space pauses', !(await state()).playing);

/* ---------- pointer: drag the handle of either picture ---------- */
await pick('quaternion-axes');
s = await press(await handle(30));
check('ch. 2: pressing on the (i, j) plane at 30° turns v there and leaves the card', Math.abs(s.theta - 30) < 2 && s.preset === null, `θ = ${s.theta}`);
s = await drag(await handle(30), await handle(150));
check('ch. 2: dragging v from 30° to 150°', Math.abs(s.theta - 150) < 2, `θ = ${s.theta}`);
s = await press(await handle(250));
check('ch. 2: v can go below the u axis (θ = 250°, u × v points down)', Math.abs(s.theta - 250) < 2 && s.area2 > 0.5 && s.C[0] < 0, `θ = ${s.theta}`);

await pick('cayley-circle');
s = await press(await handle(1.25));
check('ch. 3: pressing on the probe line moves ρ to β = 5/4', Math.abs(s.beta - 1.25) < 0.04, `β = ${s.beta}`);
s = await press(await handle(-0.5, 'B'));
check('ch. 3: pressing on the image circle in the z plane moves ρ to β = −1/2', Math.abs(s.beta + 0.5) < 0.06, `β = ${s.beta}`);
s = await drag(await handle(-0.5, 'B'), await handle(0.5, 'B'));
check('ch. 3: dragging z along the image circle onto the unit circle gives β = 1/2', Math.abs(s.beta - 0.5) < 0.04 && Math.abs(s.abs2 - 1) < 0.05, `β = ${s.beta}, |z|² = ${s.abs2}`);

await pick('cayley-fold');
s = await press(await handle(1, 'B'));
check('ch. 8: pressing on the unit circle at 90° gives t = 1', Math.abs(s.tHalf - 1) < 0.04, `t = ${s.tHalf}`);
s = await drag(await handle(1, 'A'), await handle(2, 'A'));
check('ch. 8: dragging R e₁ in the 3D frame from t = 1 to t = 2 (φ ≈ 126.87°)', Math.abs(s.tHalf - 2) < 0.12, `t = ${s.tHalf}`);

await pick('baryon-triality');
s = await press(await handle(3));
check('ch. 9: pressing on the ladder at ΔB = 3 selects it: neutral', s.dB === 3 && s.neutral && s.re > 0.999, `ΔB = ${s.dB}`);
s = await press(await handle(4, 'B'));
check('ch. 9: pressing on the root e^(−2πi/3) steps ΔB to 4: forbidden', s.dB === 4 && !s.neutral, `ΔB = ${s.dB}`);
s = await drag(await handle(-2, 'A'), await handle(2, 'A'));
check('ch. 9: dragging along the ladder from −2 to +2', s.dB === 2 && !s.neutral, `ΔB = ${s.dB}`);

// English: the page speaks English and the scenes keep their numbers
await page.click('[data-lang-set="en"]');
await pick('baryon-triality');
check('English: ch. 9 says forbidden for ΔB = 1', (await text('#hudSub')).includes('forbidden') && (await text('#roKeySub')).includes('forbidden'), await text('#hudSub'));
await pick('cayley-circle');
check('English: ch. 3 calls ρ a synthetic probe', (await text('#roL1')).includes('synthetic probe'), await text('#roL1'));
await page.click('[data-lang-set="zh"]');

/* ---------- inside a chapter: a cited card answers a real drag ---------- */
for (const [w, card, from, to, read, want, tol] of [
  [334, 'cayley-circle', 0.5, 1.5, 'beta', 1.5, 0.05],
  [740, 'quaternion-axes', 90, 30, 'theta', 30, 2],
  [334, 'baryon-triality', 1, -3, 'dB', -3, 0]
]) {
  const fig = await T.open(BOOK, ID, `?embed=1&lang=en&preset=${card}`, { viewport: { width: w, height: 500 }, locale: 'en-US' });
  await settle(fig, 400);
  const f0 = await state(fig);
  const f1 = await drag(await handle(from, 'A', fig), await handle(to, 'A', fig), fig);
  check(`cited figure (${w} × 500, ${card}): opens on the card and a drag moves it from ${from} to ${to}`,
    f0.preset === card && Math.abs(f1[read] - want) <= tol && f1.scene === card, JSON.stringify({ before: f0[read], after: f1[read], layout: f1.layout }));
  await fig.context().close();
}

/* ---------- the stills that PDF and EPUB print: the frame the caption describes ---------- */
const STILLS = {
  'quaternion-axes': ['16/25', '64/25', '−7/25'],
  'cayley-circle': ['3/5 + 4i/5'],
  'cayley-fold': ['(3/5, 4/5)'],
  'baryon-triality': ['−1/2 − (√3/2)i']
};
for (const lang of ['en', 'zh']) for (const [card, words] of Object.entries(STILLS)) {
  const still = await openStill(T, BOOK, ID, card, lang);
  const st = await still.evaluate(() => window.PHASE_DEBUG.state), sub = (await still.textContent('#hudSub')).trim();
  check(`still ${card} (${lang}): the hand computation at rest, its numbers in the title`, st.t === CARDS[card] && !st.playing && words.every((x) => sub.includes(x)), `${st.t} · ${sub}`);
  await still.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
