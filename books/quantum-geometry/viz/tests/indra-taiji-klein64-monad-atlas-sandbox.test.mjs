import { isDeepStrictEqual as same } from 'node:util';
import { cjkLeftovers, solidPixels, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'indra-taiji-klein64-monad-atlas-sandbox';
const CARDS = [
  ["all-in-one-seven-organ-monad", 8, "37/72 + 35/72", "4/9 + 5/9"],
  ["exterior-f64-folding-and-indra-net", 8, "64/16705", "16/1105 = 16/1105 · 24 → 24"],
  ["theta-heart-riemann-waist-hopf-throat", 8, "κ = 1/2", "720°: +1 · P = 1/8"],
  ["trunk-7plus1-window-64cells-six-primes", 8, "64 = 56 + 8", "{2, 3, 5, 7, 11, 13}"],
  ["meaning-timeline-quasicrystal-u64-base", 8, "(−1, −1, 1)", "[433:63]"]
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
const state = () => page.evaluate(() => window.__MONAD64__.state);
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
const jacobson = page.locator('#basis .lean').filter({
  has: page.locator('[data-lean-gid$=".jacobson_einstein_on"]')
});
for (const [lang, continuousFlux] of [
  ['en', /a flux J.*J is continuous on \[[-−]b, 0\]/],
  ['zh', /通量 J.*J 在 \[[-−]b, 0\] 上连续/]
]) {
  const statement = await jacobson.locator('.' + lang).textContent();
  check(`Jacobson evidence states the optical and flux hypotheses (${lang})`,
    statement.includes('b > 0') && statement.includes('κ > 0') && continuousFlux.test(statement)
    && statement.includes('(0, b]'), statement);
}

for (const [index, [id, , key, detail]] of CARDS.entries()) {
  await pick(index);
  const actual = await page.locator('#roKey').textContent();
  const secondary = await page.locator('#roKeySub').textContent();
  check(id + ' shows its mathematical reading', (await state()).preset === id
    && actual.includes(key) && secondary.includes(detail), actual + secondary);
}

const data = await page.evaluate(() => {
  const p = window.__MONAD64__;
  return { ledger: p.ledger(), net: p.net(), heart: p.heart(), trunk: p.trunk(), quasi: p.line().quasi };
});
check('the operator and Bell ledgers close at every pinching station', data.ledger.every(row => {
  const coherence = 1 - number(row.eta);
  const purity = (1 + 7 * coherence ** 2) / 8;
  return near(number(row.P), purity) && near(number(row.S), 1 - purity)
    && near(number(row.E2), coherence ** 2) && near(number(row.twoS), 1 - coherence ** 2);
}));
const units = data.net.units;
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
check('the 24 distinct Hurwitz units have uniform norm and the expected overlap shells',
  new Set(units.map(u => u.join())).size === 24 && units.every(u => dot(u, u) === 4)
  && data.net.shells.every(([k, count]) => units.filter(u => (1 + u[0] / 2) / 2 === number(k)).length === count));
let x = 1;
check('the theta heart follows cosine iteration and lands near its fixed point',
  data.heart.dottie.it.every(y => { const match = near(x, y); x = Math.cos(x); return match; })
  && near(data.heart.dottie.x, Math.cos(data.heart.dottie.x)));
check('the trunk subdivides each cell in four and each pillar carries its prime',
  data.trunk.primes.cells.every((count, level) => count === 4 ** level)
  && data.trunk.primes.pillars.length === 6
  && data.trunk.primes.pillars.every(({ v, p, norm }) => dot(v, v) === norm && norm % p === 0));
let pair = [1, 0];
check('the quasicrystal chain iterates the unimodular throat matrix', data.quasi.chain.every(row => {
  const match = same(row.map(Number), pair);
  const [a, b] = pair;
  pair = [7 * a + 6 * b, a + b];
  return match;
}));

await pick(0);
await page.locator('#etaIn').fill('8');
await settle(page);
check('full pinching leaves the purity floor 1/8 and entropy 7/8',
  number((await state()).ledger.P) === 1 / 8 && number((await state()).ledger.S) === 7 / 8);
await page.locator('[data-organ="4"]').click();
await settle(page);
check('the organ chips select the trunk and window', (await state()).sel === 4);

const lens = page.locator('#lens');
const previousLens = await lens.getAttribute('aria-pressed');
await lens.click();
await settle(page);
check('the lens button toggles its pressed state', await lens.getAttribute('aria-pressed') !== previousLens);
await page.locator('[data-cam="base"]').click();
await settle(page);
check('the camera control applies the base view', (await state()).cam === 'base');
const ink = (await solidPixels(page))?.share;
check('the stage canvas draws after the controls change', ink > 0.001, String(ink));
const leftovers = await cjkLeftovers(page);
check('English controls and readouts have no CJK leakage', leftovers.length === 0, leftovers.join(' | '));

await page.context().close();
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
