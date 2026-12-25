import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, playsAfter, session, settle, solidPixels, stageFirstChecks, until,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'triad-radix-hexadecimal-4096-yilin-superoperator-sandbox';
const CARDS = [
  { id: 'squaring-radix-triad-jet-cap', scene: 'tower', lambda: 1, note: /η³ ≡ 0/u },
  { id: 'octahedral-3-6-12-cochains', scene: 'coch', lambda: 1, note: /d₀f/u },
  { id: 'galois-frobenius-b4-tower', scene: 'galois', lambda: 0.5, note: /𝔽₄³.*64/u },
  { id: 'yilin-four-channels-4096', scene: 'yilin', lambda: 1, note: /64.*448.*448.*3136/u },
  { id: 'von-staudt-0xaaa-2730-lock', scene: 'staudt', lambda: 1, note: /0xAAA = 2730/u },
];

const { font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const state = () => page.evaluate(() => window.__VIZ_API__.state);
const click = (selector) => page.locator(selector).click();
async function matches(name, selector, pattern) {
  const value = await page.locator(selector).innerText();
  check(name, pattern.test(value), value);
}

async function shadedGeometry(name) {
  const pixels = await solidPixels(page);
  check(name + ' displays shaded 3D geometry', pixels?.share >= 0.08 && pixels.spread >= 0.04, JSON.stringify(pixels));
}

async function exactChecks(lang) {
  const { tower, cochain, field, channels, code, antipode, mixed, full } = await page.evaluate(() => {
    const lab = window.__VIZ_API__;
    return {
      tower: lab.radixTriadAudit(),
      cochain: lab.cochainOctAudit(17, 1),
      field: lab.galoisB4Audit(),
      channels: lab.yilinChannelAudit(),
      code: lab.dualEncodingAudit(42, 42),
      antipode: lab.dualEncodingAudit(21, 21),
      mixed: lab.dualEncodingAudit(42, 21),
      full: lab.dualEncodingAudit(63, 63),
    };
  });

  equal(lang + ' squaring radix cubes and bit counts',
    [tower.radices, tower.cubes, tower.bits, tower.squaring, tower.squareOfPrevious],
    [[2, 4, 16], [8, 64, 64 ** 2], [3, 6, 12], true, true]);
  equal(lang + ' octal is the asymmetric ket-times-operator step',
    [tower.octal.radix, tower.octal.cube, tower.octal.bitsPerAxis, tower.octal.isKetTimesOperator,
      tower.octal.splitsEvenly, tower.octal.ketTimesOctal],
    [8, 8 ** 3, 3, true, false, 4096]);
  equal(lang + ' the jet has exactly three slots and vanishing cube',
    [tower.jet.slots, tower.jet.eta2, tower.jet.eta3, tower.jet.eta3IsZero, tower.jet.kappaJetAt1],
    [3, '⟨0, 0, 1⟩', '⟨0, 0, 0⟩', true, '⟨1/2, −1/2, 1/4⟩']);
  await matches(lang + ' radix readout shows the octal bridge and jet cap', '#roTier',
    /b = \(2, 4, 16\).*\(8, 64, 4096\).*8³ = 512 = 8 × 64.*η³ = ⟨0, 0, 0⟩/u);

  equal(lang + ' octahedral cells and 3/6/12 binary dimensions',
    [cochain.V, cochain.E, cochain.F, cochain.euler, cochain.counts],
    [6, 12, 8, 2, { axes: 2 ** 3, poles: 2 ** 6, arcs: 2 ** 12 }]);
  equal(lang + ' all vertex coboundaries have zero face flux',
    [cochain.d1d0Zero, cochain.d1d0f, cochain.loopSums, cochain.kerD1EqualsImD0],
    [true, 0, [0, 0, 0], true]);
  // One arc has two incident faces. Evaluating its coboundary on the entire boundary cancels them.
  equal(lang + ' all arc coboundaries cancel on the closed boundary',
    [cochain.fluxParityEven, cochain.d1e, cochain.fluxParity, cochain.rankD0, cochain.rankD1,
      cochain.fluxClasses, cochain.fiberSizes],
    [true, 3, 0, 5, 7, 128, [32]]);
  await matches(lang + ' cochain readout shows Euler characteristic and zero composition', '#roCoch',
    /V − E \+ F = 2.*d₁\(d₀f\) = 00000000 ✓/u);

  equal(lang + ' norm images and trace kernels give the quadratic field tower',
    [field.perAxis, field.counts3D, field.roots4, field.roots2, field.relative16to4, field.relative4to2],
    [[16, 4, 2], [4096, 64, 8], [0, 1, 6, 7], [0, 1],
      { traceKernel: [0, 1, 6, 7], normImage: [0, 1, 6, 7] },
      { traceKernel: [0, 1], normImage: [0, 1] }]);
  // Squaring sends ζ to ζ², then ζ + 1, then ζ² + 1, then ζ.
  equal(lang + ' Frobenius has order four and the expected orbit lengths in B4 coordinates',
    [field.frobeniusOrderDivides4, [2, 4, 3, 5].map((m) => field.frobenius[m]),
      field.frobeniusOrbitsB4.map((orbit) => orbit.length).sort(), field.frobeniusOrbitsB4.flat().sort((a, b) => a - b)],
    [true, [4, 3, 5, 2], [1, 1, 2, 4, 4, 4], Array.from({ length: 16 }, (_, i) => i)]);
  equal(lang + ' B4 maps the small fields to the expected stationary nibbles',
    [field.roots4Image, field.roots2Image, field.twoSidedInverse], [[0, 15, 5, 10], [0, 15], true]);
  await matches(lang + ' field readout shows a stationary B4 coordinate', '#roField',
    /m = 6.*m⁴ = 6.*∈ 𝔽₄.*𝓑₄\(m\) = 5.*\(1, 1\)/u);

  equal(lang + ' Yilin counts split by 8 diagonal and 56 off-diagonal words',
    [channels.core, channels.shellCount, channels.counts, channels.total, tower.tier3Sectors],
    [[0, 3, 12, 15, 48, 51, 60, 63], 56, { cc: 64, qc: 448, cq: 448, qq: 3136 }, 4096,
      { cc: 64, qc: 448, cq: 448, qq: 3136 }]);
  equal(lang + ' six-line decoding partitions all transitions by moving-line count',
    [channels.lineWords, channels.movingHistogram], [4096, [64, 384, 960, 1280, 960, 384, 64]]);

  equal(lang + ' Von Staudt denominator is the prime product and the 42-to-42 lock',
    [code.vonStaudt.primes, code.vonStaudt.product, code.vonStaudt.B12, code.vonStaudt.denB12,
      code.vonStaudt.plusInverses, code.Tpair, code.Taxis, code.hexAxis, code.binAxis],
    [[2, 3, 5, 7, 13], 2 * 3 * 5 * 7 * 13, '−691/2730', '2730', '1',
      42 * 65, 2730, '0xAAA', '101010101010']);
  equal(lang + ' complementary locks add and XOR to the all-ones code',
    [antipode.Tpair, antipode.Taxis, antipode.hexAxis, antipode.binAxis, full.Taxis, full.hexAxis,
      code.sumIs0xFFF, code.antipodeXor],
    [21 * 65, 1365, '0x555', '010101010101', 4095, '0xFFF', true, 4095]);
  equal(lang + ' changing only the output gives distinct codes related by the wire permutation',
    [mixed.Tpair, mixed.Taxis, mixed.equal, mixed.tauOk, code.bijections, code.tauMapsPairToAxis],
    [1386, 1638, false, true, true, true]);
  await matches(lang + ' code readout shows the factorization and complementary locks', '#roCode',
    /0xAAA.*2730 = 2 · 3 · 5 · 7 · 13 = 42 × 65.*0xAAA \+ 0x555 = 0xFFF ✓/u);
}

async function controls(lang) {
  await click('#lensToggleBtn');
  const reading = await state();
  equal(lang + ' lens changes interpretation without changing the tower',
    [reading.lens, reading.scene, reading.lambda, reading.preset, await page.locator('#lensToggleBtn').getAttribute('aria-pressed')],
    ['phys', 'tower', 1, CARDS[0].id, 'true']);
  await page.keyboard.press('l');
  equal(lang + ' L returns to the integer and field lens', (await state()).lens, 'alg');

  const handle = page.locator('#stageHandle');
  check(lang + ' the stage handle is visible', await handle.isVisible());
  await handle.press('ArrowLeft');
  equal(lang + ' the handle rewinds by keyboard', (await state()).lambda, 0.98);
  await settle(page);
  const [start, target] = await page.evaluate(() => {
    const lab = window.__VIZ_API__;
    return [lab.handleBox(), lab.anchorPoint(0)];
  });
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(target.x, target.y, { steps: 8 });
  await page.mouse.up();
  const dragged = await state();
  check(lang + ' dragging the handle rewinds and leaves the card', dragged.lambda <= 0.05 && !dragged.preset,
    JSON.stringify([dragged.lambda, dragged.preset]));

  await click('[data-tmode="octal"]');
  equal(lang + ' octal control switches modes', (await state()).tmode, 'octal');
  await click('[data-scene="coch"]');
  await click('[data-cmode="e"]');
  equal(lang + ' cochain control selects free arc flux', (await state()).cmode, 'e');
  await click('[data-scene="galois"]');
  await click('[data-gmap="b4"]');
  equal(lang + ' basis control selects B4 coordinates', (await state()).gmap, 'b4');
  await click(`[data-preset="${CARDS[3].id}"]`);
  await click('[data-sector="qc"]');
  equal(lang + ' sector control isolates quantum to classical', (await state()).sector, 'qc');
  await settle(page);
  await matches(lang + ' Yilin readout shows three moving lines for the selected pair', '#roChan',
    /\(42 = 222₄, 63 = 333₄\).*0xE 0xE 0xE.*7 7 7 6 6 6.*3/u);
  await click('[data-scene="staudt"]');
  await click('[data-pair="42,21"]');
  await settle(page);
  await matches(lang + ' the anisotropic pair opens the lock', '#roKey', /^1386 ≠ 1638$/u);

  const stageTags = page.locator('#stage .tag:visible');
  const witnessLabel = lang === 'zh' ? '现在到现在：锁住' : 'now to now: locked';
  await click('[data-pair="42,42"]');
  await settle(page);
  equal(lang + ' 42-to-42 in the integer lens shows equality',
    await stageTags.getByText('T_pair = T_axis', { exact: true }).count(), 1);
  await click('#lensToggleBtn');
  await settle(page);
  await matches(lang + ' the interpretation lens keeps the 2730 witness', '#roKey', /^0xAAA = 2730$/u);
  equal(lang + ' the interpretation stage names the 42-to-42 lock',
    await stageTags.getByText(witnessLabel, { exact: true }).count(), 1);
  await click('[data-pair="21,21"]');
  await settle(page);
  await matches(lang + ' the complementary pair still matches', '#roKey', /^0x555 = 1365$/u);
  equal(lang + ' the interpretation stage gives 21-to-21 the generic equality label',
    [await stageTags.getByText('T_pair = T_axis', { exact: true }).count(),
      await stageTags.getByText(witnessLabel, { exact: true }).count()], [1, 0]);
}

async function embeds(lang) {
  await T.goto(BOOK, ID, '?embed=1&lang=' + lang);
  check(lang + ' the visible embedded lab autoplays', await until(page, () => {
    const current = window.__VIZ_API__?.state;
    return current?.playing && current.lambda > 0 && current.lambda < 1;
  }));
  const scrollY = await page.evaluate(() => window.scrollY);
  await page.keyboard.press('Space');
  const paused = await state();
  await settle(page);
  equal(lang + ' Space pauses autoplay without moving the rail or the page',
    [(await state()).playing, (await state()).lambda, await page.evaluate(() => window.scrollY)],
    [false, paused.lambda, scrollY]);

  await page.setViewportSize({ width: 740, height: 500 });
  const noteScope = lang === 'zh' ? /^MODEL（初始画面）：/u : /^MODEL \(opening frame\):/u;
  const transport = '#playBtn:visible, footer.rail #play:visible';
  for (const card of CARDS) {
    const name = lang + ' cited card ' + card.id;
    await T.goto(BOOK, ID, '?embed=1&preset=' + card.id + '&lang=' + lang);
    await settle(page);
    const opened = await state();
    equal(name + ' opens in figure mode at the fixed frame',
      [opened.preset, opened.scene, opened.lambda, opened.playing, opened.lang,
        await page.locator('html').getAttribute('data-figure')],
      [card.id, card.scene, card.lambda, false, lang, '1']);
    await matches(name + ' displays its localized result', '#tour .what', card.note);
    await matches(name + ' scopes the note to the opening frame', '#tour .tour-note', noteScope);
    equal(name + ' fits without scrolling',
      [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
    await shadedGeometry(name);
    if (lang === 'en') equal(name + ' has no untranslated visible text', await cjkLeftovers(page), []);
    if (card.scene === 'galois') {
      check(name + ' playing advances the cut from its opening frame', await playsAfter(page, () => click(transport)));
      await matches(name + ' the fixed 64-cell note remains scoped during playback', '#tour .tour-note', noteScope);
      await click(transport);
    }
  }

  check(lang + ' the cited figure plays using its visible control', await playsAfter(page, () => click(transport)));
  await matches(lang + ' playing the cited figure keeps the opening-frame scope', '#tour .tour-note', noteScope);
  await click(transport);
  check(lang + ' the cited figure pauses using its visible control', !(await state()).playing);
}

async function framing(lang) {
  const views = [
    { width: 1440, height: 900, mode: 'standalone' },
    { width: 1440, height: 500, mode: 'standalone' },
    { width: 390, height: 844, mode: 'standalone' },
    { width: 334, height: 500, mode: 'embed' },
  ];
  for (const { width, height, mode } of views) {
    await page.setViewportSize({ width, height });
    for (const card of CARDS) {
      const embed = mode === 'embed' ? '&embed=1' : '';
      await T.goto(BOOK, ID, '?preset=' + card.id + '&lang=' + lang + embed);
      await settle(page);
      await shadedGeometry(`${lang} ${mode} ${width}×${height} ${card.id}`);
    }
  }
}

const external = new Set();
T.context.on('request', (request) => {
  const url = request.url();
  // routeLocalFonts fulfills these requests offline.
  if (url === font['google-fonts-css'] || url.startsWith('https://fonts.gstatic.com/')) return;
  if (new URL(url).origin !== T.origin) external.add(url);
});
try {
  for (const lang of ['zh', 'en']) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await T.goto(BOOK, ID, '?lang=' + lang);
    await settle(page);
    const initial = await state();
    equal(lang + ' standalone opens at the default card endpoint', [initial.lang, initial.preset, initial.lambda],
      [lang, CARDS[0].id, 1]);
    equal(lang + ' standalone offers exactly five cards',
      await page.locator('#presets [data-preset]').evaluateAll((buttons) => buttons.map((b) => b.dataset.preset)),
      CARDS.map((card) => card.id));
    await exactChecks(lang);
    await controls(lang);
    await embeds(lang);
    await framing(lang);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await stageFirstChecks(T, BOOK, ID, { solid: true });
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('all standalone and cited-card requests use the local origin', [...external], []);
  equal('no console errors, page errors, or HTTP errors', T.errors, []);
  await T.finish();
}
