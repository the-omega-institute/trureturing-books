import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as same } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'dual-arc-spacetime-body-causal-diamond-sandbox';
const SECTION = 'ch30-s04-dual-arc-time-and-causal-diamond-envelope';
const STATIONS = [
  [0n, 1n], [1n, 3n], [1n, 2n], [1n, 1n], [2n, 1n], [3n, 1n], [1n, 0n],
  [-3n, 1n], [-2n, 1n], [-1n, 1n], [-1n, 2n], [-1n, 3n]
];
const SLOPES = [[1n, 1n], [2n, 3n], [1n, 2n], [3n, 7n], [5n, 12n]];
const RATIOS = [Math.SQRT2 + 1, 2 / (Math.PI - 2), 2 / (10 - 3 * Math.PI), 2 / (9 * Math.PI - 28)];
const CJK = /[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u;

const exact = (value) => value.map(BigInt);
const gcd = (a, b) => b === 0n ? (a < 0n ? -a : a) : gcd(b, a % b);
function ratio(n, d) {
  const divisor = gcd(n, d);
  return [n / divisor, d / divisor];
}
const add = ([a, b], [c, d]) => ratio(a * d + c * b, b * d);
const square = ([n, d]) => ratio(n * n, d * d);
const fmt = ([n, d]) => String(n).replace('-', '−') + (d === 1n ? '' : '/' + d);
const close = (actual, expected, tolerance = 1e-12) => Math.abs(actual - expected) < tolerance;

function normalizedGram(rows) {
  // Cauchy–Binet gives the determinant of the Gram matrix from the squared 3×3 minors.
  let sum = 0n;
  for (const [i, j, k] of [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]]) {
    const [[a, b, c], [d, e, f], [g, h, l]] = rows.map((r) => [r[i], r[j], r[k]]);
    sum += (a * (e * l - f * h) - b * (d * l - f * g) + c * (d * h - e * g)) ** 2n;
  }
  const squaredNorms = rows.map((row) => row.reduce((s, x) => s + x * x, 0n));
  return ratio(sum, squaredNorms.reduce((product, norm) => product * norm, 1n));
}

function onGenerator(u, w) {
  const [a, b] = u;
  const [c, d] = w;
  // Clear denominators in (u − 1/2)² + (w + 1/2)² = 1/2.
  return ((2n * a - b) * d) ** 2n + ((2n * c + d) * b) ** 2n === 2n * (b * d) ** 2n;
}

function integratedBloat(d) {
  if (d === 1) return 0.5 / (1 / Math.sqrt(2) - 0.5);
  // The two profiles are symmetric. The cross-section constant cancels in their ratio.
  const panels = 8192;
  let body = 0;
  let diamond = 0;
  for (let i = 0; i < panels; i++) {
    const u = (i + 0.5) / (2 * panels);
    body += (Math.sqrt(0.25 + u * (1 - u)) - 0.5) ** (d - 1);
    diamond += u ** (d - 1);
  }
  return diamond / body;
}

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });

const entry = readRegistry(resolveBook(BOOK)).visualizations.find(({ id }) => id === ID);
for (const lang of ['zh', 'en']) {
  const chapter = readFileSync(new URL(`../../${lang}/${SECTION}.md`, import.meta.url), 'utf8');
  const gids = [...chapter.matchAll(/^::: \{\.theorem #thm-ch30-(?:dual-arc-omega-axiom-free|causal-diamond-penrose-null)-anchors [^\n]*\blean="([^"]+)"/gm)]
    .map(([, lean]) => lean.split(/\s+/));
  check(`${lang} §30.4: the two theorem groups match the 16 registered GIDs in order`,
    same(gids.map((group) => group.length), [8, 8]) && same(gids.flat(), entry.lean.map(({ gid }) => gid)));
}

const lab = await T.open(BOOK, ID, '?lang=en', { locale: 'en-US', reducedMotion: 'reduce' });
const state = () => lab.evaluate(() => window.DIAMOND_ARC_DEBUG.state());
const read = (id) => lab.locator('#' + id).textContent();
async function click(selector) {
  await lab.locator(selector).click();
  await settle(lab);
}

await lab.evaluate(() => {
  window.diamondTestCanvasText = [];
  for (const method of ['fillText', 'strokeText']) {
    const draw = CanvasRenderingContext2D.prototype[method];
    CanvasRenderingContext2D.prototype[method] = function (value, ...args) {
      window.diamondTestCanvasText.push(String(value));
      return draw.call(this, value, ...args);
    };
  }
});

async function english(label) {
  const leftovers = await cjkLeftovers(lab);
  const text = await lab.evaluate(() => [
    ...window.diamondTestCanvasText.splice(0),
    ...[...document.querySelectorAll('[aria-label], [title], [alt]')]
      .filter((el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
      .flatMap((el) => ['aria-label', 'title', 'alt'].map((attr) => el.getAttribute(attr) || ''))
  ]);
  const bad = [...new Set([...leftovers, ...text.filter((value) => CJK.test(value))])];
  check(`${label}: English DOM and canvas contain zero CJK`, bad.length === 0, bad.join(' | '));
}

async function checkLenses(scene) {
  const readings = () => lab.locator('#roKey, #roCircle, #roGram, #roPair, #roPatch, #roPenrose').allTextContents();
  const pressed = () => lab.locator('#lens, #lensMirror').evaluateAll((buttons) =>
    buttons.map((button) => button.getAttribute('aria-pressed')));
  const mathState = ({ lens, hud, ...geometry }) => geometry;
  const before = await state();
  const values = await readings();
  const name = await read('scenePill');
  await english(`${scene} / OmegaMath lens`);
  await click('#lens');
  const after = await state();
  check(`${scene}: the relativity lens relabels the scene and preserves its geometry, rail and numbers`,
    before.scene === scene && before.lens === 'omega' && after.lens === 'relativity'
    && same(await pressed(), ['true', 'true']) && same(mathState(after), mathState(before))
    && same(await readings(), values) && await read('scenePill') !== name);
  await english(`${scene} / relativity lens`);
  await click('#lens');
  check(`${scene}: the OmegaMath lens restores the original state`,
    same(await state(), before) && same(await pressed(), ['false', 'false']) && same(await readings(), values));
}

await click('[data-pt="0"]');
const stations = [...STATIONS, STATIONS[0]];
const circle = [];
for (const [i, [p, q]] of stations.entries()) {
  await lab.locator('#now').press(i === 0 ? 'Home' : 'ArrowRight');
  await settle(lab);
  const { station, angle, moving } = (await state()).meridian;
  const [kappa, spread, X, Y] = ['kappa', 'spread', 'X', 'Y'].map((key) => exact(station[key]));
  const n = p * p + q * q;
  const expected = [q * q, p * p, q * q - p * p, 2n * p * q].map((x) => ratio(x, n));
  const label = `[${fmt([p, 1n])}:${q}]`;
  const readout = `${label} · ${fmt(kappa)} · ${fmt(spread)} · (${fmt(X)}, ${fmt(Y)})`;
  check(`ℚℙ¹ step ${i} ${label}: exact complementarity, unit circle and matching live readout`,
    station.k === i && !moving && same([BigInt(station.p), BigInt(station.q)], [p, q])
    && same([kappa, spread, X, Y], expected) && same(add(kappa, spread), [1n, 1n])
    && same(add(square(X), square(Y)), [1n, 1n]) && await read('roCircle') === readout);
  circle.push({ kappa, spread, XY: [X, Y], angle });
}
const antipode = circle[6];
check('ℚℙ¹: [1:0] is the antipode and the long arc closes the full turn at [0:1]',
  same(antipode.XY, [[-1n, 1n], [0n, 1n]]) && same(antipode.kappa, [0n, 1n])
  && same(antipode.spread, [1n, 1n]) && close(antipode.angle, Math.PI)
  && same(circle.at(-1).XY, circle[0].XY) && close(circle.at(-1).angle - circle[0].angle, 2 * Math.PI));
await click('[data-pt="6"]');
check('ℚℙ¹: the antipode has no finite flat coordinate', (await read('roNote')).includes('t = p/q is undefined'));
await checkLenses('meridian');

const identity = [1n, 0n, 0n, 0n];
const pHalf = [1n, 1n, 0n, 0n];
const qHalf = [1n, 0n, 1n, 0n];
// (a + bi)² for a = b = 1 gives the collinear doubling pHalf · 1⁻¹ · pHalf.
const doubled = [pHalf[0] ** 2n - pHalf[1] ** 2n, 2n * pHalf[0] * pHalf[1], 0n, 0n];
const orthogonal = normalizedGram([identity, pHalf, qHalf]);
const collinear = normalizedGram([identity, pHalf, doubled]);
const grams = await lab.evaluate(() => {
  const probe = window.DIAMOND_ARC_DEBUG;
  return [probe.detGramOrthogonal, probe.detGramCollinear];
});
check('spindle: independent normalized Gram determinants are 1/4 for the orthogonal triad and 0 for doubling',
  same(orthogonal, [1n, 4n]) && same(collinear, [0n, 1n]) && same(grams, [orthogonal, collinear]));
for (const [step, expected, angle] of [[3, orthogonal, 90], [6, collinear, 180]]) {
  await click(`[data-ph="${step}"]`);
  const { station } = (await state()).spindle;
  check(`spindle: opening ${angle}° gives detGram3 = ${fmt(expected)}`,
    same(exact(station.gram), expected) && (await read('roGram')).startsWith(`φ = ${angle}°`)
    && (await read('roGram')).endsWith(` · ${fmt(expected)}`));
}
await checkLenses('spindle');

for (const [i, m] of SLOPES.entries()) {
  await click(`[data-sl="${i}"]`);
  const pair = (await state()).cayley;
  const [u, w, ut, wt] = ['u', 'w', 'ut', 'wt'].map((key) => exact(pair[key]));
  const [a, b] = m;
  const dual = ratio(b - a, b + a);
  const [c, d] = dual;
  check(`Cayley pair ${i + 1}: reflected u, equal w and zero circle residual at both chord intersections`,
    same(exact(pair.m), m) && same(exact(pair.mt), dual) && same(add(u, ut), [1n, 1n]) && same(w, wt)
    && same(w, ratio(a * u[0], b * u[1])) && same(wt, ratio(c * ut[0], d * ut[1]))
    && onGenerator(u, w) && onGenerator(ut, wt)
    && same(exact(pair.res), [0n, 1n]) && same(exact(pair.resT), [0n, 1n])
    && await read('roPair') === `${fmt(m)} ↔ ${fmt(dual)} · ${fmt(u)} + ${fmt(ut)} = 1 · 0`);
  if (i === 4) {
    check('Cayley pair 5: (84/169, 35/169) ↔ (85/169, 35/169)',
      same([u, w, ut, wt], [[84n, 169n], [35n, 169n], [85n, 169n], [35n, 169n]]));
  }
}
await checkLenses('cayley');

for (let i = 0; i <= 4; i++) {
  await click(`[data-lm="${i}"]`);
  const { envelope } = await state();
  const lambda = i / 4;
  const h = 1 / 1024;
  const width = (offset) => (1 - lambda) * (Math.sqrt(0.5 - offset ** 2) - 0.5) + lambda * (0.5 - Math.abs(offset));
  // Extrapolate the one-sided slope difference to the waist. This cancels the leading finite-step error.
  const jump = (step) => (width(step) + width(-step) - 2 * width(0)) / step;
  const expected = ratio(-BigInt(i), 2n);
  check(`λ_patch = ${fmt(ratio(BigInt(i), 4n))}: waist and slope jump ${fmt(expected)}`,
    envelope.lambda === lambda && same(exact(envelope.jump), expected) && close(envelope.waist, width(0))
    && close(2 * jump(h / 2) - jump(h), -2 * lambda, 1e-8)
    && await read('roKey') === `Δw′(1/2) = ${fmt(expected)}`);
}
await checkLenses('envelope');

const corners = [[Math.PI, 0], [-Math.PI, 0], [0, Math.PI]];
check('Penrose: all three corners lie on the null boundary and have vanishing Ω by the null-coordinate factorization',
  corners.every(([t, r]) => close(Math.abs(t) + r, Math.PI)
    && close(2 * Math.cos((t + r) / 2) * Math.cos((t - r) / 2), 0)));
for (const [i, expected] of RATIOS.entries()) {
  const d = i + 1;
  await click(`[data-dm="${i}"]`);
  const { penrose } = await state();
  check(`Penrose d = ${d}: live bloat ratio agrees with the closed form and independent integration`,
    penrose.d === d && close(penrose.ratio, expected) && close(integratedBloat(d), expected, 1e-7)
    && await read('roPenrose') === `d = ${d} · ≈ ${expected.toFixed(4)}× · 0, 0, 0`);
}
await checkLenses('penrose');

async function checkBadges(container) {
  const boxes = await lab.locator(`${container} .lean:has([data-lean-gid])`).evaluateAll((all) =>
    all.map((box) => ({
      gid: box.querySelector('[data-lean-gid]').dataset.leanGid,
      badge: box.querySelector('.ok').textContent.trim(),
      axiomFree: Boolean(box.querySelector('.ok .af')),
      label: box.querySelector('.ok .af .en')?.textContent.trim()
    })));
  check(`${container}: 16 distinct Lean boxes, with .af on the first eight`,
    boxes.length === 16 && new Set(boxes.map(({ gid }) => gid)).size === 16
    && boxes.every(({ badge, axiomFree, label }, i) => badge.includes('LEAN ✓')
      && axiomFree === (i < 8) && label === (i < 8 ? 'Axiom-free' : undefined)), JSON.stringify(boxes));
}

await checkBadges('#basis');
await click('#infoBtn');
check('theory drawer opens in English', await lab.locator('#drawer').isVisible());
await checkBadges('#drawerEvidence');
const bench = { circle: '12/12', anti: 'κ = 0, spread = 1, (X, Y) = (−1, 0)', ortho: '1/4', collinear: '0',
  pairs: '5/5', bloat: RATIOS.map((r) => `${r.toFixed(4)}×`).join(', '), corners: '0, 0, 0' };
for (const [name, expected] of Object.entries(bench)) {
  check(`English theory drawer shows the checked ${name} values`,
    await lab.locator(`#drawer > .sheet > .en [data-bench="${name}"]`).textContent() === expected);
}
await english('theory drawer');
await lab.context().close();

const phone = await T.open(BOOK, ID, '?lang=en', { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
await settle(phone);
const before = await phone.evaluate(() => window.DIAMOND_ARC_DEBUG.state().meridian);
await phone.locator('#lensMirror').click();
await settle(phone);
check('phone lens mirror changes the lens and retains the meridian state',
  await phone.locator('#lensMirror').getAttribute('aria-pressed') === 'true'
  && await phone.locator('#lens').getAttribute('aria-pressed') === 'true'
  && await phone.evaluate(() => window.DIAMOND_ARC_DEBUG.lens) === 'relativity'
  && same(await phone.evaluate(() => window.DIAMOND_ARC_DEBUG.state().meridian), before));
await phone.context().close();

check('zero shared quality warnings', T.warnings.length === 0, JSON.stringify(T.warnings));
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
