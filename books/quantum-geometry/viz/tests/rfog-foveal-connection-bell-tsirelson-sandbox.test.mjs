import { isDeepStrictEqual as same } from 'node:util';
import { cjkLeftovers, solidPixels, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'rfog-foveal-connection-bell-tsirelson-sandbox';
const CARDS = [
  ["five-zero-irrational-axioms-atlas", 4, "κ* = 1/2", "(1/2, −1/2, 1/4)"],
  ["reciprocal-inversion-and-throat-isometry", 3, "17/110", "before and after"],
  ["division-free-foveal-spinor-connection", 1, "κ(p, t) = 3/5", "all four foci"],
  ["rational-pell-bell-tsirelson-staircase", 2, "⟨C⟩ = 2", "classical bound"],
  ["octarcon64-predictions-and-falsifiability", 2, "1/4, 1/100, 1/51076", "MODEL"]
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
const state = () => page.evaluate(() => window.__RFOG_CORE__.state);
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

// Prediction II uses the uniform-state purity floor and separates it from the lift sign.
await pick(4);
const atFullDephasing = await page.evaluate(() => window.__RFOG_CORE__.uniform()[3]);
const purityFloor = atFullDephasing.P.join('/');
check('A13-1 uniform-state purity at η = 1 is 1/8',
  number(atFullDephasing.eta) === 1 && purityFloor === '1/8', JSON.stringify(atFullDephasing));
for (const lang of ['en', 'zh']) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  await page.locator('#now').fill('1');
  await settle(page);
  const card = `[data-preset="${CARDS[4][0]}"]`;
  for (const selector of [`${card} [data-p-floor]`, '#basis [data-p-floor]']) {
    const floors = await page.locator(selector).allTextContents();
    check(`A13-1 ${selector} shows the uniform-state purity floor (${lang})`,
      floors.length > 0 && floors.every(text => text.trim() === purityFloor), JSON.stringify(floors));
  }
  await page.locator('#infoBtn').click();
  const drawerFloors = page.locator('#drawerEvidence [data-p-floor]');
  const floors = await drawerFloors.allTextContents();
  check(`A13-1 the visible theory drawer shows the uniform-state purity floor (${lang})`,
    await drawerFloors.filter({ visible: true }).count() > 0
    && floors.every(text => text.trim() === purityFloor), JSON.stringify(floors));
  await page.locator('#drawerClose').click();

  const formula = await page.locator('#roB').innerText();
  check(`A13-1 #roB shows the uniform-state purity formula (${lang})`,
    formula.includes(`P(η) = ${purityFloor} + 7/8(1 − η)²`), formula);
  const key = await page.locator('#roKey').innerText();
  const signedLiftAndFloor = `εp = (−1)p; Pmin = ${purityFloor}`;
  check(`Q11-2 Prediction II readout separates the lift sign and purity floor (${lang})`,
    key.includes(signedLiftAndFloor), key);
  const tag = page.locator('#stage .tag.k-pr1');
  const text = await tag.innerText();
  check(`Q11-2 Prediction II visible stage tag separates the lift sign and purity floor (${lang})`,
    await tag.isVisible() && text.includes(signedLiftAndFloor), text);
}
await page.locator('[data-lang-set="en"]').click();
await settle(page);

const data = await page.evaluate(() => {
  const probe = window.__RFOG_CORE__;
  return {
    fold: probe.fold(), gram: probe.gram(), inversion: probe.inversion(),
    foci: [0, 1, 2, 3].map(k => probe.focus(k).kap),
    bell: [0, 1, 2, 3].flatMap(j => [0, 1, 2, 3].map(e => probe.bell(j, e))),
    damping: probe.damping()
  };
});
check('the folded point and Gram invariant are exact',
  near(data.fold.phi.map(number).reduce((sum, x) => sum + x * x, 0), 1) && number(data.gram) === 1 / 4);
const inv = data.inversion;
const chord = inv.pu.reduce((sum, x, i) => sum + (number(x) - number(inv.pv[i])) ** 2, 0) / 4;
check('reciprocal inversion flips w and preserves the chord', near(chord, number(inv.d))
  && near(chord, number(inv.di)) && number(inv.piu[0]) === -number(inv.pu[0])
  && same(inv.piu.slice(1), inv.pu.slice(1)));
check('every focus preserves the three pairwise overlaps', data.foci.length === 4
  && data.foci.every(row => same(row, data.foci[0])));
for (const { a, b, c, eta, val, sq0, etaC, deficit } of data.bell) {
  const [x, y, z] = [a, b, c].map(Number);
  const factor = (x + y) / z;
  check('Pell CHSH for (' + [x, y, z] + ') at η = ' + eta.join('/'),
    x ** 2 + y ** 2 === z ** 2 && near(number(val), factor * (2 - number(eta)))
    && near(number(sq0), 4 * factor ** 2) && near(number(deficit), 4 / z ** 2)
    && near(factor * (2 - number(etaC)), 2));
}
check('the model damping follows the inverse square', data.damping.every(({ r, f }) => near(number(f), 1 / (1 + r * r) ** 2)));

await pick(3);
await page.locator('[data-pell="3"]').click();
await settle(page);
check('the Pell selector changes the current triple to (696, 697, 985)',
  (await state()).pell === 3 && (await page.locator('#readouts').innerText()).includes('985'));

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
