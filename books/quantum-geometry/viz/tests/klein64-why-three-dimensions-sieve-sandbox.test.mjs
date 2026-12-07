import { isDeepStrictEqual as same } from 'node:util';
import { cjkLeftovers, solidPixels, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'klein64-why-three-dimensions-sieve-sandbox';
const CARDS = [
  ["codimensional-bivector-field-closure", 1, "3 − 3 = 0", "nothing leaks"],
  ["midpoint-simplex-vs-d4-octahedron-shattering", 1, "6 · rank 4", "simplex"],
  ["klein64-operator-geometry-zero-leakage", 1, "64 = 64", "one to one"],
  ["fermat-prime-blind-holes-vs-six-primes", 1, "6/6", "no gap"],
  ["hopf-link-and-associator-master-sieve", 1, "Lk = −1.00", "sieve 6/6"]
];

const T = await session();
await stageFirstChecks(T, BOOK, ID, { solid: true });
const { check } = T;
const page = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
const state = () => page.evaluate(() => window.DIM3_SIEVE_DEBUG.state);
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
const frozenBadges = await page.locator('#basis .lean.frozen').evaluateAll(boxes =>
  boxes.map(box => box.querySelector('.ok')?.textContent.trim()));
check('the evidence panel has 2 FROZEN boxes', frozenBadges.length === 2
  && frozenBadges.every(badge => badge === 'FROZEN'), JSON.stringify(frozenBadges));
const leanBadges = await page.locator('#basis .lean:not(.num):not(.argued):not(.model):not(.open):not(.frozen)').evaluateAll(
  boxes => boxes.map(box => box.querySelector('.ok')?.firstChild?.textContent.trim()));
check('the evidence panel has 18 book-cited Lean boxes', leanBadges.length === 18
  && leanBadges.every(badge => badge === 'LEAN ✓'), JSON.stringify(leanBadges));

for (const [index, [id, , key, detail]] of CARDS.entries()) {
  await pick(index);
  const actual = await page.locator('#roKey').textContent();
  const secondary = await page.locator('#roKeySub').textContent();
  check(id + ' shows its mathematical reading', (await state()).preset === id
    && actual.includes(key) && secondary.includes(detail), actual + secondary);
}

await pick(0);
for (const d of [1, 2, 3, 4, 7]) {
  await page.locator('[data-dim="' + d + '"]').click();
  await settle(page);
  const { closure } = await state();
  const planes = d * (d - 1) / 2;
  check('dimension ' + d + ' has the expected planes and axes',
    closure.ones === d && closure.twos === planes && closure.leak === planes - d);
}

for (const [lang, required] of [
  ['en', ['HasProjectiveCoefficients', 'nonzero real scalar', 'projective representatives']],
  ['zh', ['HasProjectiveCoefficients', '非零实数标量', '射影代表']]
]) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  const frozen = await page.locator('#basis .lean.frozen').filter({
    has: page.locator('[data-lean-gid$=".frame_common_shortestBoundary_field"]')
  }).locator(`.${lang}`).innerText();
  check(`the frozen shortest-boundary field states projective rescaling (${lang})`,
    required.every(fragment => frozen.includes(fragment)), frozen);
}
await page.locator('[data-lang-set="en"]').click();

await pick(1);
const { simplex } = await state();
check('the six edge midpoints in dimension four span rank four and form an octahedron',
  simplex.vertices === 6 && simplex.rank === 4 && simplex.coreKind === 'octahedron' && simplex.orth.length === 3
  && simplex.orth.every(([a, b]) => a.every(axis => !b.includes(axis))));

for (const [lang, empty, singleton, qualified, general] of [
  ['en', ['0 midpoint vertices', 'empty Gram spectrum'],
    ['1 × 1 Gram spectrum [1]', 'zero nullity'], 'applies to d ≥ 3', 'For d ≥ 3'],
  ['zh', ['0 个中点顶点', '格拉姆谱为空'],
    ['1 × 1 格拉姆谱 [1]', '无零本征值'], '适用于 d ≥ 3', 'd ≥ 3 时']
]) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  await page.locator('[data-dim="1"]').click();
  await settle(page);
  let note = await page.locator('#roNote').textContent();
  check(`the d = 1 midpoint readout reports an empty spectrum (${lang})`,
    note.startsWith('d = 1') && empty.every(fragment => note.includes(fragment)), note);

  await page.locator('[data-dim="2"]').click();
  await settle(page);
  note = await page.locator('#roNote').textContent();
  check(`the d = 2 midpoint readout reports [1] and zero nullity (${lang})`,
    note.startsWith('d = 2') && singleton.every(fragment => note.includes(fragment))
    && note.includes('C(d, 2) − d') && note.includes(qualified) && !/[-−]\s*1\b/u.test(note.replaceAll('d − 1', '')), note);

  for (const d of [3, 4]) {
    await page.locator(`[data-dim="${d}"]`).click();
    await settle(page);
    note = await page.locator('#roNote').textContent();
    check(`the d = ${d} midpoint readout qualifies the multiplicity formula (${lang})`, note.includes(general), note);
  }

  const drawerItem = await page.locator(`#drawer .sheet > .${lang} > ol > li:nth-child(2)`).textContent();
  check(`the theory drawer qualifies the midpoint formula (${lang})`,
    drawerItem.includes('d ≥ 3') && drawerItem.includes('C(d, 2) − d'), drawerItem);
}
await page.locator('[data-lang-set="en"]').click();

await pick(2);
const { klein } = await state();
check('the 64 projected cells fill an 8-by-8 Klein board',
  klein.cells === 4 ** 3 && klein.off === 8 ** 2 - 8 && klein.diag === 8
  && klein.bijection && klein.chi.V - klein.chi.E + klein.chi.F === klein.chi.chi && klein.chi.chi === 0);

await pick(3);
const { primes } = await state();
const candidates = [2, 3, 5, 7, 11, 13];
check('vertex norms light six primes while the edge misses the primes congruent to 3 mod 4',
  same(primes.octant.lit, candidates) && same(primes.edge.holes, candidates.filter(p => p % 4 === 3))
  && candidates.every(p => primes.octant.witness[p].v.reduce((sum, x) => sum + x * x, 0) % p === 0));
await pick(4);
const { link, sieve } = await state();
check('the Hopf pull is blocked in 3D and only dimension three passes the full sieve',
  link.blocked && Math.abs(link.lk + 1) < 0.001 && same(sieve.filter(row => row.passes === 6).map(row => row.d), [3]));

const lens = page.locator('#lensToggleBtn');
const previousLens = await lens.getAttribute('aria-pressed');
await lens.click();
await settle(page);
check('the lens button toggles its pressed state', await lens.getAttribute('aria-pressed') !== previousLens);
const ink = (await solidPixels(page))?.share;
check('the stage canvas draws after the controls change', ink > 0.001, String(ink));
const leftovers = await cjkLeftovers(page);
check('English controls and readouts have no CJK leakage', leftovers.length === 0, leftovers.join(' | '));

await page.context().close();
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
