import { isDeepStrictEqual } from 'node:util';
import { playsAfter, session, stageFirstChecks, solidPixels, settle } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'chair44-stereoscopic-tape-u64-addressing-sandbox';
const PRESETS = [
  'chairtile64-u64-folding-bit42-socket',
  'luban-keystone-7arms-inward-flip',
  'chairaddr64-20level-telescoping-zoom',
  'telescoping-4096-peeler-73chairs-plus-8',
  'f16-boolean-idempotent-8-core-vs-turing',
];
const T = await session();
const { page, check } = T;
page.setDefaultTimeout(5000);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const activePreset = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const readouts = () => page.locator('#readouts dd').allTextContents();
const scrub = (fraction) => page.locator('#lam').fill(String(fraction));

async function exactChecks() {
  await choose('preset', PRESETS[0]);
  equal('ChairTile64 partitions all 64 bits with disjoint body and head masks', await readouts(), [
    '56 + 8 = 64', '0x33FF33FFFFFFFFFF', '0xCC00CC0000000000',
    'idx = x + 4y + 16z\n(1, 1, 1) → 111₄ = 21\n(2, 2, 2) → 222₄ = 42',
    '0x0000000000000000\n0xFFFFFFFFFFFFFFFF',
  ]);

  await choose('preset', PRESETS[1]);
  let rows = await readouts();
  equal('Luban lock has a seven-cell keystone and seven disjoint seven-cell arms',
    [rows[0], rows[1], rows[2].split('\n'), rows[3], rows[4]],
    ['8 × 7 = 56', '0x0000026006600000\n{21, 22, 25, 26, 37, 38, 41}',
      ['0 → 7 · 0x0000000000130033', '1 → 6 · 0x00000000008C00CC',
        '2 → 5 · 0x0000000031003300', '3 → 4 · 0x00000000C800CC00',
        '4 → 3 · 0x0033001300000000', '5 → 2 · 0x00CC008C00000000',
        '6 → 1 · 0x3300310000000000'], 'Pass', '0D · (2, 2, 2)']);

  await choose('preset', PRESETS[2]);
  rows = await readouts();
  const roundTrip = rows[0].split('\n');
  equal('Twenty-level deep witness survives encoding and decoding',
    [roundTrip[0], roundTrip[2], rows[1]],
    ['(524,289, 262,145, 131,073)', '↔ (524,289, 262,145, 131,073)', '4 + 20 × 3 bits\nHeader 0x7 · Throat flag 0']);
  check('Deep witness has a sixteen-digit u64 address', /^↔ 0x[0-9A-F]{16}$/.test(roundTrip[1]));
  await scrub(1);
  equal('Address scrubber reaches level twenty', await page.locator('#stageSub').textContent(), 'Level 20 / 20');
  const sample = page.locator('#sample');
  equal('Address picker offers four witnesses', await sample.locator('option').count(), 4);
  for (const [value, point] of [['1', '(0, 0, 0)'], ['2', '(786,432, 786,432, 786,431)'], ['3', '(1,048,574, 1,048,575, 1,048,574)']]) {
    await sample.selectOption(value);
    rows = await readouts();
    equal('Round-trip witness ' + value, [rows[0].split('\n')[0], rows[0].split('\n')[2]], [point, '↔ ' + point]);
  }
  await sample.selectOption('0');

  await choose('preset', PRESETS[3]);
  rows = await readouts();
  equal('All 4096 address words round-trip to unique coordinates', rows[0], '4,096 / 4,096 · 4,096 / 4,096');
  equal('Peeler accounts for 73 chairs and eight throat escapes', rows.slice(2), [
    '3,584 = 64 × 56\n448 = 8 × 56\n56 = 1 × 56\n8',
    '4088 = 73 × 56 = 584 × 7\n73 = |PG(2, F₈)|',
    '{511, 950, 1389, 1828, 2267, 2706, 3145, 4095}\nOuter-arm prime step · 439 = 512 − 73',
  ]);
  const shells = [];
  for (const fraction of [0, 0.25, 0.5, 1]) {
    await scrub(fraction);
    shells.push(Number((await readouts())[1].split(' · ')[1].replace(/[, ]/g, '').replace('voxels', '')));
  }
  equal('Scrubbing peels the four shells in order', shells, [3584, 448, 56, 8]);

  await choose('preset', PRESETS[4]);
  equal('F16 Boolean core and carry comparison', await readouts(), [
    '8 / 4096 = 1/512 = 0.1953125%',
    'F₁₆ = F₂[z]/(z⁴ + z + 1)\nz² = z ⇒ z ∈ {0, 1}\n{0, 1}³ · {0x0, 0xF}³',
    '4088 = 56 + 4032 = (1 + 72) × 56',
    '01111111 → 10000000\n8 bit flips',
    '(1, 1, 1) → (2, 1, 1)\n(21 & ~3) | 2 = 22',
  ]);
  for (const [fraction, caption, expected] of [
    [0, 'Initial addresses', '01111111'],
    [0.1, 'Initial addresses', '01111111'],
    [0.12, 'Ripple carry', '01111110'],
    [0.25, 'Ripple carry', '01111100'],
    [0.35, 'Ripple carry', '01111000'],
    [0.45, 'Ripple carry', '01110000'],
    [0.56, 'Ripple carry', '01100000'],
    [0.67, 'Ripple carry', '01000000'],
    [0.78, 'Ripple carry', '00000000'],
    [0.89, 'Read result', '10000000'],
    [1, 'Read result', '10000000'],
  ]) {
    await scrub(fraction);
    await settle(page);
    const digits = (await page.locator('#stage .tags .tag:visible').allTextContents())
      .filter(text => /^[01]$/.test(text)).reverse().join('');
    equal('Carry phase matches displayed tape at ' + fraction, [
      await page.locator('#stageSub').textContent(),
      await page.locator('#phases .current').textContent(),
      digits,
    ], [caption, caption, expected]);
  }
}

async function controlChecks(label, lang) {
  equal(label + ' opens with all five presets', [
    await page.locator('html').getAttribute('lang'),
    await page.locator('[data-preset]').evaluateAll(buttons => buttons.map(button => button.dataset.preset)),
    await activePreset(),
  ], [lang === 'zh' ? 'zh-CN' : 'en', PRESETS, PRESETS[0]]);
  for (const preset of PRESETS) {
    await choose('preset', preset);
    equal(label + ' selects ' + preset, await activePreset(), preset);
    const model = page.locator('#model');
    equal(label + ' NUM hides model ' + preset, await model.isVisible(), false);
    const values = await readouts();
    await choose('lens', 'model');
    equal(label + ' MODEL shows explanation and preserves NUM values ' + preset,
      [await model.isVisible(), await page.locator('[data-lens="model"]').getAttribute('aria-pressed'), await readouts()],
      [true, 'true', values]);
    await choose('lens', 'num');
    equal(label + ' restores NUM ' + preset,
      [await model.isVisible(), await page.locator('[data-lens="num"]').getAttribute('aria-pressed')], [false, 'true']);
    const pixels = await solidPixels(page);
    check(label + ' renders the lit 3D card ' + preset, pixels && pixels.share > 0.01 && pixels.spread > 0.01, JSON.stringify(pixels));
  }
  await choose('preset', PRESETS[0]);
  const title = await page.locator('#stageTitle').textContent();
  const target = lang === 'en' ? 'zh' : 'en';
  await choose('lang-set', target);
  equal(label + ' switches language in place', [
    await page.locator('html').getAttribute('lang'), await page.locator('#stageTitle').textContent(), await activePreset(),
  ], [target === 'zh' ? 'zh-CN' : 'en', target === 'zh' ? 'ChairTile64 · 椅身与读写头' : 'ChairTile64 · Body and head', PRESETS[0]]);
  await choose('lang-set', lang);
  equal(label + ' restores title', await page.locator('#stageTitle').textContent(), title);

  await page.locator('#rew').click();
  equal(label + ' rewind resets progress', await page.locator('#tau').textContent(), 'λ 0%');
  check(label + ' play advances progress', await playsAfter(page, () => page.locator('#play').click()));
  await page.locator('#rew').click();
  equal(label + ' rewind stops playback', await page.locator('#play').getAttribute('aria-pressed'), 'false');
  const handle = page.locator('#stageHandle');
  await handle.click();
  equal(label + ' expands stage', await handle.getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  equal(label + ' collapses stage', await handle.getAttribute('aria-expanded'), 'false');
  await page.locator('#infoBtn').click();
  const drawer = page.locator('#drawer');
  const gids = await drawer.locator('[data-lean-gid]').evaluateAll(links => links.map(link => link.dataset.leanGid));
  equal(label + ' evidence dialog contains distinct declarations and open boundary',
    [await drawer.isVisible(), gids.length, new Set(gids).size, await drawer.locator('[data-axiom-free] [data-lean-gid]').count(), await drawer.locator('.open .ok').textContent()],
    [true, 22, 22, 8, 'OPEN']);
  await page.keyboard.press('Escape');
  equal(label + ' closes evidence dialog', await drawer.isVisible(), false);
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
        await choose('tour', 'next');
        equal(size + ' ' + lang + ' tour next activates lock', await activePreset(), PRESETS[1]);
        await choose('tour', 'prev');
        equal(size + ' ' + lang + ' tour previous returns to tile', await activePreset(), PRESETS[0]);
      }
    }
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no browser console, page, request or HTTP errors', T.errors, []);
  await T.finish();
}
