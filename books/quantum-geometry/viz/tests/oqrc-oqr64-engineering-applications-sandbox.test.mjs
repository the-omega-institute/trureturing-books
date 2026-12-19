import { isDeepStrictEqual } from 'node:util';
import { playsAfter, session, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'oqrc-oqr64-engineering-applications-sandbox';
const PRESETS = [
  'posit-x-circuit-microkernel',
  'bitboard-logicnet-64-safety-audit',
  'mqr-prime-mask-lockfree-waves',
  'jet3-cayley-curvature-octree-broadphase',
  'primezeck64-si-dimension-hybrid-dispatch',
];
const T = await session();
const { page, check } = T;
page.setDefaultTimeout(5000);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const activePreset = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const readouts = () => page.locator('#readouts dd').allTextContents();
const subtitle = () => page.locator('#stageSub').textContent();
const scrub = (step) => page.locator('#lam').fill(String(step));

async function exactChecks() {
  await choose('preset', PRESETS[0]);
  await page.locator('#experiment').selectOption('cnf');
  equal('Posit[X] 12-bit parity uses exactly 2048 raw and 42 extended clauses',
    [(await readouts())[5], await subtitle()], ['2048 → 42', 'NUM · 2048 → 42 clauses']);

  await choose('preset', PRESETS[1]);
  let rows = await readouts();
  equal('LogicNet matches 64 / 64 scalar results with the exact prediction and static masks',
    [rows[0], rows[3]], ['64/64 · eight active samples',
      '0x0000066006600000\n& 0x9009000000009009\n= 0x0000000000000000']);

  await choose('preset', PRESETS[2]);
  rows = await readouts();
  const supportMasks = rows[3].split('\n\n').map(transaction => transaction.split('\n')[2].split('/').at(-1));
  equal('M_QR transaction support masks', supportMasks, ['0x05', '0x12', '0x0C']);
  equal('M_QR disjoint orders agree and the second wave commits',
    [rows[4], rows[6]], ['[2, 1, 2, 2, 1, 1] = [2, 1, 2, 2, 1, 1]', '[2, 1, 0, 3, 1, 1]']);

  await choose('preset', PRESETS[3]);
  rows = await readouts();
  equal('Cayley position, slope, second derivative and signed curvature',
    rows[0], '[1, 0, -1, -1]');
  equal('Octree obstacle and clear-path summaries are disjoint', [rows[4], rows[5]],
    ['0x00FFFFFFFFFFFFFF → 0x7F', '0x1800000000000000\n0x80 & 0x7F = 0x00 · 64 fine voxels skipped']);
  await page.locator('#experiment').selectOption('collision');
  equal('Octree collision reaches exactly voxel 10', [(await readouts())[6], await subtitle()],
    ['0x0000000000000400\n0x02 & 0x7F = 0x02\n0x0000000000000400 → bit 10',
      'NUM · O & P = 0x0000000000000400']);

  await choose('preset', PRESETS[4]);
  const widths = [];
  for (const mode of ['cosmic', 'forceFull', 'forceElided']) {
    await page.locator('#experiment').selectOption(mode);
    await scrub(1);
    widths.push(await subtitle());
  }
  equal('PrimeZeck64 uses 30 / 20 / 12 bits for the smooth number and two force encodings',
    widths, ['NUM · 30 bits', 'NUM · 20 bits', 'NUM · 12 bits']);
  equal('PrimeZeck64 restores all seven signed force exponents after elision',
    (await readouts())[6], '[1, 1, -2, 0, 0, 0, 0]');
}

async function tourChecks(label) {
  await choose('tour', 'next');
  equal(label + ' tour next activates LogicNet', await activePreset(), PRESETS[1]);
  await choose('tour', 'prev');
  equal(label + ' tour previous returns to Posit[X]', await activePreset(), PRESETS[0]);
}

async function controlChecks(label, lang) {
  equal(label + ' opens in the requested language with exactly five presets',
    [await page.locator('html').getAttribute('lang'),
      await page.locator('[data-preset]').evaluateAll(buttons => buttons.map(button => button.dataset.preset)),
      await activePreset()], [lang === 'zh' ? 'zh-CN' : 'en', PRESETS, PRESETS[0]]);
  const sample = page.locator('#sample');
  equal(label + ' sample picker offers all 64 words', await sample.locator('option').count(), 64);
  await sample.selectOption('0');
  equal(label + ' sample 0 shows its even parity and unique zero witness',
    [await sample.inputValue(), ...(await readouts()).slice(1, 4)],
    ['0', lang === 'zh' ? '000000 · 偶校验' : '000000 · even', '[0, 0, 0, 0, 0]', '[0, 0, 0, 0]']);
  await sample.selectOption('1');
  equal(label + ' odd sample 1 shows no witness', (await readouts())[3], '∅');

  const architecture = page.locator('#architecture');
  check(label + ' starts in NUM with the architecture hidden', !(await architecture.isVisible()));
  const values = await readouts();
  const open = architecture.locator('.open');
  await choose('lens', 'model');
  equal(label + ' MODEL shows the architecture and OPEN boundary while keeping the numerical readouts',
    [await architecture.isVisible(), await open.isVisible(), await open.locator('.ok').textContent(),
      await page.locator('[data-lens="model"]').getAttribute('aria-pressed'), await readouts()],
    [true, true, 'OPEN', 'true', values]);
  await choose('lens', 'num');
  equal(label + ' NUM hides the architecture again',
    [await architecture.isVisible(), await page.locator('[data-lens="num"]').getAttribute('aria-pressed')], [false, 'true']);

  const rewind = page.locator('#rew');
  const play = page.locator('#play');
  await rewind.click();
  equal(label + ' rewind puts the slider at zero', await page.locator('#lam').inputValue(), '0');
  check(label + ' play advances the slider', await playsAfter(page, () => play.click()));
  await rewind.click();
  equal(label + ' rewind stops playback and resets the step',
    [await play.getAttribute('aria-pressed'), await page.locator('#tau').textContent()], ['false', '0 / 3']);
  await scrub(2);
  equal(label + ' scrubber moves to step two', await page.locator('#tau').textContent(), '2 / 3');

  const handle = page.locator('#stageHandle');
  await handle.click();
  equal(label + ' stage handle expands the stage',
    [await handle.getAttribute('aria-expanded'), await page.locator('#stage.is-expanded').count()], ['true', 1]);
  await page.keyboard.press('Escape');
  equal(label + ' Escape collapses the stage',
    [await handle.getAttribute('aria-expanded'), await page.locator('#stage.is-expanded').count()], ['false', 0]);

  const drawer = page.locator('#drawer');
  await page.locator('#infoBtn').click();
  const gids = await drawer.locator('[data-lean-gid]').evaluateAll(links => links.map(link => link.dataset.leanGid));
  equal(label + ' evidence dialog shows 22 distinct Lean links, eight axiom-free markers and OPEN questions',
    [await drawer.isVisible(), await drawer.getAttribute('role'), gids.length, new Set(gids).size,
      await drawer.locator('[data-axiom-free] [data-lean-gid]').count(),
      await drawer.locator('.open .ok').textContent()], [true, 'dialog', 22, 22, 8, 'OPEN']);
  await page.keyboard.press('Escape');
  equal(label + ' Escape closes the evidence dialog', await drawer.isVisible(), false);
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await exactChecks();
  if (T.results.every(result => result.ok)) {
    await stageFirstChecks(T, BOOK, ID, { solid: true });
    for (const [size, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const lang of ['zh', 'en']) {
        await T.goto(BOOK, ID, '?lang=' + lang);
        await controlChecks(size + ' ' + lang, lang);
        if (size === 'desktop') await T.goto(BOOK, ID, '?embed=1&lang=' + lang);
        await tourChecks(size + ' ' + lang + (size === 'desktop' ? ' embedded' : ''));
      }
    }
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no browser console, page, request or HTTP errors', T.errors, []);
  await T.finish();
}
