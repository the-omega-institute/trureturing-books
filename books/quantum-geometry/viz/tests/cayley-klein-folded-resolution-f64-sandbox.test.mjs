import { isDeepStrictEqual as same } from 'node:util';
import { cjkLeftovers, solidPixels, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'cayley-klein-folded-resolution-f64-sandbox';
const CARDS = [
  ["flat-far-field-divergence-vs-cayley-folding", 2, "64/82497", "flat 64"],
  ["klein-octant-macro-micro-colanding", 3, "(7, 1, 0, 0) = (7, 1, 0, 0)", "1 ≠ 0"],
  ["throat-one-eighth-absorption-lock", 3, "968256/257000257", "968256"],
  ["foveal-binary-star-recentering-zoom", 4, "dF² = 1/2", "(0, 7, 0, 0)"],
  ["prime-rotor-five-winding-vernier", 3, "125", "power of 5"]
];

const T = await session();
await stageFirstChecks(T, BOOK, ID, { solid: true });
const { check } = T;
const page = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
const number = value => {
  const [p, q = 1] = Array.isArray(value) ? value : value.replaceAll('−', '-').split('/');
  return Number(p) / Number(q);
};
const near = (actual, expected) => Math.abs(actual - expected) < 1e-12;
const state = () => page.evaluate(() => window.__F64_FOLD__.state);
const pick = async index => {
  const [id, t] = CARDS[index];
  await page.locator('[data-preset="' + id + '"]').click();
  await page.locator('#now').fill(String(t));
  await settle(page);
};

check('the five cards are available in order', JSON.stringify(await page.locator('[data-preset]').evaluateAll(
  buttons => buttons.map(button => button.dataset.preset))) === JSON.stringify(CARDS.map(([id]) => id)));
const missingBadges = await page.locator('#basis .lean').evaluateAll(boxes =>
  ['num', 'argued', 'model', 'open'].filter(kind => !boxes.some(box => box.classList.contains(kind))));
check('the evidence panel distinguishes numerical, argued, model and open claims', missingBadges.length === 0, missingBadges.join(', '));

for (const [index, [id, , key, detail]] of CARDS.entries()) {
  await pick(index);
  const actual = await page.locator('#roKey').textContent();
  const secondary = await page.locator('#roKeySub').textContent();
  check(id + ' shows its mathematical reading', (await state()).preset === id
    && actual.includes(key) && secondary.includes(detail), actual + secondary);
}

await pick(0);
const slopeChip = index => page.locator(`#deltaChips [data-delta="${index}"]`);
const plotTitle = () => page.locator('#plotTitle').textContent();
await slopeChip(0).click();
await settle(page);
const halfSlopeTitle = await plotTitle();
check('at δ = 1/2 the folded squared chord stays below 1/8',
  halfSlopeTitle.includes('stays below 1/8'), halfSlopeTitle);
for (const [index, slope, value] of [[1, '1', '1/6'], [2, '2', '1/3']]) {
  await slopeChip(index).click();
  await settle(page);
  const title = await plotTitle();
  check(`at δ = ${slope} the folded squared chord is ${value} at r = 1 before shrinking below 1/8`,
    !title.includes('stays below 1/8')
    && title.includes(`${value} (> 1/8) at r = 1, then shrinks below 1/8`), title);
}
await slopeChip(0).click();
await settle(page);

const rows = await page.evaluate(() => ({
  lever: [0, 1, 2].flatMap(d => [0, 1, 2].map(k => window.__F64_FOLD__.lever(k, d))),
  reciprocal: window.__F64_FOLD__.coland(3),
  fovea: [0, 1, 2, 3, 4].map(k => window.__F64_FOLD__.fovea(k)),
  rotor: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => window.__F64_FOLD__.rotor(k))
}));
const norm = v => v.reduce((sum, x) => sum + x ** 2, 0);
for (const row of rows.lever) {
  const u = row.u.map(number), v = row.v.map(number);
  const flat = norm(u.map((x, i) => x - v[i]));
  const chord = flat / ((1 + norm(u)) * (1 + norm(v)));
  check('lever witness at ' + u + ' and ' + v,
    number(row.flat) === flat && near(number(row.chord), chord)
    && near(norm(row.phiU.map(number)), 1) && near(norm(row.phiV.map(number)), 1)
    && row.below === (chord < 1 / 8), JSON.stringify(row));
}
const mirror = rows.reciprocal;
check('reciprocal radii share a bin with opposite waist flags', same(mirror.binU, mirror.binV)
  && number(mirror.phiU[0]) === -number(mirror.phiV[0]) && mirror.flagU !== mirror.flagV);
check('recentering separates the binary star', rows.fovea.every((row, i) => {
  const d = [1000, 100, 10, 1, 0][i];
  return near(number(row.chord), 1 / ((1 + d ** 2) * (1 + (d + 1) ** 2)));
}));
let a = 1n, b = 0n;
check('the rotor follows the powers of 3 + 4i with denominator 5^k', rows.rotor.every((row, k) => {
  const den = 5n ** BigInt(k);
  const matches = BigInt(row.a) === a && BigInt(row.b) === b && BigInt(row.den) === den;
  [a, b] = [3n * a - 4n * b, 4n * a + 3n * b];
  return matches;
}));

await page.locator('[data-layer="fold"]').click();
check('the fold-path control turns its layer off', (await state()).layers.fold === false);

const lens = page.locator('#lens');
const previousLens = await lens.getAttribute('aria-pressed');
await lens.click();
await settle(page);
check('the lens button toggles its pressed state', await lens.getAttribute('aria-pressed') !== previousLens);
await page.locator('[data-cam="side"]').click();
await settle(page);
check('the camera control applies the side view', (await state()).cam === 'side');
const ink = (await solidPixels(page))?.share;
check('the stage canvas draws after the controls change', ink > 0.001, String(ink));
const leftovers = await cjkLeftovers(page);
check('English controls and readouts have no CJK leakage', leftovers.length === 0, leftovers.join(' | '));

await page.context().close();
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
