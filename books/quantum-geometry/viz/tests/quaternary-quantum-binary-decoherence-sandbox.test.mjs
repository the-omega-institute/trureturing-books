import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, session, settle, solidPixels, stageFirstChecks,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'quaternary-quantum-binary-decoherence-sandbox';
const CARDS = [
  { id: 'morton-base4-alphabet', scene: 'morton', lambda: 1, note: /8.*56/u, hud: /8 \+ 56 = 64/u },
  { id: 'frobenius-f4-decoherence', scene: 'frob', lambda: 0.5, note: /28.*8/u, hud: /8.*28/u },
  { id: 'div2-quotient-remainder', scene: 'div2', lambda: 0.5, note: /11\/32 = 1\/8 \+ 7\/32/u, hud: /11\/32/u },
  { id: 'now42-antipode21-poles', scene: 'poles', lambda: 0.5, note: /42.*21.*5\/8/u, hud: /42.*21/u },
  { id: 'pinching-idempotence-stabilizer', scene: 'stab', lambda: 1, note: /(?:两遍共 16 个令牌|16 tokens in two passes of 8).*8.*56/u, hud: /k = 8.*(?:第二遍|second pass) 8/u },
];
const WORDS = Array.from({ length: 64 }, (_, w) => w);
const LABELS = Array.from({ length: 8 }, (_, n) => n);
const DIAGONAL = [0, 3, 12, 15, 48, 51, 60, 63];

const T = await session();
const { check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const fields = (obj, keys) => keys.map((key) => obj[key]);
const state = (page) => page.evaluate(() => window.__VIZ_API__.state);
const options = (lang, viewport) => ({ locale: lang === 'zh' ? 'zh-CN' : 'en-US', viewport });

async function visibleText(page, name, selector, pattern) {
  const locator = typeof selector === 'string' ? page.locator(selector) : selector;
  const text = await locator.innerText();
  check(name, await locator.isVisible() && pattern.test(text), text);
}

async function arithmeticChecks(page) {
  const { cells, morton, field, division, poles, stabilizer } = await page.evaluate(() => {
    const api = window.__VIZ_API__;
    return {
      cells: Array.from({ length: 64 }, (_, w) => api.decode(w)),
      morton: api.mortonAudit(), field: api.frobAudit(), division: api.div2Audit(),
      poles: api.polesAudit(), stabilizer: api.stabAudit(),
    };
  });

  // Read the Morton digits from the most significant axis down. Each digit
  // independently contributes one row bit and one column bit.
  const coordinates = WORDS.map((w) => [...w.toString(4).padStart(3, '0')].reduce(
    ([row, col], digit) => [2 * row + Math.floor(Number(digit) / 2), 2 * col + Number(digit) % 2], [0, 0],
  ));
  equal('Morton decodes every row and column', cells.map(({ G, P }) => [G, P]), coordinates);
  equal('syndrome mask and diagonal predicate hold for all 64 words',
    cells.map(({ syndrome, diagonal }) => [syndrome, diagonal]),
    WORDS.map((w) => [(w ^ (w >> 1)) & 21, ((w ^ (w >> 1)) & 21) === 0]));
  equal('Morton partitions 64 cells into 8 corners and 56 bridges',
    fields(morton, ['diagonal', 'diagonalCount', 'bridgeCount', 'total', 'bijective', 'pextRoundTrip']),
    [DIAGONAL, 8, 56, 64, true, true]);

  const transpose = coordinates.map(([row, col]) => coordinates.findIndex(([r, c]) => r === col && c === row));
  const pairs = WORDS.filter((w) => w < transpose[w]).map((w) => [w, transpose[w]]);
  equal('Frobenius is the transpose of every Morton cell', cells.map(({ frob }) => frob), transpose);
  equal('Frobenius fixes 8 cells and partitions the rest into 28 conjugate pairs',
    fields(field, ['fixed', 'fixedCount', 'pairs', 'pairCount', 'involution', 'conjugatesTheDigitMap']),
    [DIAGONAL, 8, pairs, 28, true, true]);
  equal('Frobenius over F4 fixes 0 and 1 and swaps the roots of x² + x + 1',
    fields(field, ['frobenius', 'trace', 'omegaCubedIsOne']), [['0', '1', 'ω²', 'ω'], [0, 0, 1, 1], true]);

  equal('division by 2 gives quotient G xor P and remainder P on every word',
    cells.map(({ quotient, remainder }) => [quotient, remainder]), coordinates.map(([row, col]) => [row ^ col, col]));
  equal('division by 2 has quotients 0 through 7, each containing all eight remainders',
    LABELS.map((q) => cells.filter(({ quotient }) => quotient === q).map(({ remainder }) => remainder).sort()),
    LABELS.map(() => LABELS));
  equal('division by 2 keeps one block and pinches seven',
    fields(division, ['cosetSizes', 'quotientZeroCount', 'nonzeroCosetCells']), [LABELS.map(() => 8), 8, 56]);
  const purity = ({ now }) => now.d === '1' ? now.n : now.n + '/' + now.d;
  equal('the three states have exact HS norms at λ = 0, 1/2 and 1',
    ['j8', 'ghz', 'b51'].map((key) => ['l0', 'lh', 'l1'].map((sample) => purity(division.norms[key][sample]))),
    [['1', '11/32', '1/8'], ['1', '5/8', '1/2'], ['1', '1', '1']]);

  equal('Now and its antipode carry the exact words, coordinates and syndromes',
    [poles.now, poles.antipode].map((pole) => fields(pole, ['w', 'base4', 'G', 'P', 'syndrome'])),
    [[42, '222₄', 7, 0, 21], [21, '111₄', 0, 7, 21]]);
  equal('the axis cycle fixes exactly the GHZ support',
    fields(poles, ['xor', 'and', 'frob42', 'bodyDiagonal', 'ghzCells']),
    [63, 0, 21, [0, 21, 42, 63], [0, 21, 42, 63]]);
  equal('the axis ladder halves the uniform support and keeps the eight corners',
    poles.states.j8.ladder.map((row) => [row.cells, row.bridges, purity({ now: row.purity })]),
    [[64, 56, '1'], [32, 24, '1/2'], [16, 8, '1/4'], [8, 0, '1/8']]);

  equal('the 8 Z strings give an idempotent pinching with zero remaining bridges',
    fields(stabilizer, ['strings', 'twirlIsPinch', 'idempotent', 'bridgesAfter8']),
    [LABELS.map((z) => 'Z' + z.toString(2).padStart(3, '0')), true, true, 0]);
  equal('the partial average preserves diagonal entries and cancels the pole',
    [stabilizer.partialDiag, stabilizer.partial42], [
      ['1', '1', '1', '1', '1', '1', '1', '1', '1'],
      ['1', '1', '0', '−1/3', '0', '−1/5', '0', '1/7', '0'],
    ]);
}

async function labChecks(page, lang) {
  const ids = CARDS.map(({ id }) => id);
  equal(lang + ' standalone order matches the probe and the preset deck',
    await page.evaluate(() => [window.__VIZ_API__.presets,
      [...document.querySelectorAll('#presets [data-preset]')].map((card) => card.dataset.preset)]), [ids, ids]);
  equal(lang + ' standalone starts paused on the Morton endpoint',
    fields(await state(page), ['preset', 'scene', 'lambda', 'playing']), [ids[0], 'morton', 1, false]);
  await visibleText(page, lang + ' Morton readout shows 8 diagonal, 56 bridges, 64 total',
    '#roCounts', /S\(w\) = 0: 8 · S\(w\) ≠ 0: 56 · 8 \+ 56 = 64/u);
  await visibleText(page, lang + ' selected word is 42 with syndrome 21', '#roCell', /42 = 222₄.*S\(w\) = 21/u);
  await page.locator('[data-mcell="51"]').click();
  await settle(page);
  await visibleText(page, lang + ' selecting 51 shows a zero syndrome', '#roCell', /51 = 303₄.*S\(w\) = 0/u);

  for (const { id, scene } of CARDS.slice(1)) {
    const card = page.locator('[data-preset="' + id + '"]');
    await card.click();
    equal(lang + ' switches the active preset and starts its presentation ' + scene,
      [await card.getAttribute('aria-pressed'), ...fields(await state(page), ['preset', 'scene', 'playing'])],
      ['true', id, scene, true]);
  }
  await page.locator('#play').click();
  equal(lang + ' transport pauses the active presentation', (await state(page)).playing, false);
  await page.locator('#lensToggleBtn').click();
  equal(lang + ' lens toggle enters the spacetime reading',
    [(await state(page)).lens, await page.locator('#lensToggleBtn').getAttribute('aria-pressed')], ['phys', 'true']);
  await page.keyboard.press('l');
  equal(lang + ' keyboard restores the algebraic lens', (await state(page)).lens, 'alg');

  await visibleText(page, lang + ' stabilizer readout verifies idempotence and the half-strength residual',
    '#roNorms', /k = 8.*𝒫: ✓.*𝒫 ∘ 𝒫 = 𝒫: ✓.*0 · D½ⁿ:.*1\/256/u);
  const grid = page.locator('#grid64 .b');
  const mode = page.locator('[data-smode="once"]');
  await page.locator('[data-smode="twice"]').click();
  await page.locator('#now').press('End');
  await settle(page);
  const afterTwo = await grid.allTextContents();
  await mode.click();
  await settle(page);
  equal(lang + ' the rendered matrix is identical after one and two passes',
    await grid.allTextContents(), afterTwo);
  equal(lang + ' the rendered pinching retains 8 cells and zeroes 56',
    [afterTwo.filter((value) => value === '1').length, afterTwo.filter((value) => value === '0').length], [8, 56]);

  await page.locator('[data-scene="div2"]').click();
  await page.locator('[data-dmode="relabel"]').click();
  await settle(page);
  await visibleText(page, lang + ' div-2 readout shows eight blocks of eight', '#roGrid', /8, 8, 8, 8, 8, 8, 8, 8$/u);
  equal(lang + ' the rendered relabel grid contains eight cells per quotient',
    (await grid.allTextContents()).sort(), LABELS.flatMap((q) => LABELS.map(() => String(q))));
  await page.locator('[data-dmode="pinch"]').click();
  await page.locator('[data-dstate="ghz"]').click();
  await settle(page);
  equal(lang + ' changes the div-2 state to GHZ',
    [(await state(page)).dstate, await page.locator('[data-dstate="ghz"]').getAttribute('aria-pressed')], ['ghz', 'true']);
  await visibleText(page, lang + ' GHZ readout gives the exact diagonal and bridge contributions',
    '#roNorms', /GHZ: 1 = 1\/2 \+ 1\/2 · λ = 1\/2: 5\/8 · λ = 1: 1\/2/u);
  await visibleText(page, lang + ' pole readout shows complementary words with disjoint bits',
    '#roPoles', /42 = 222₄.*21 = 111₄.*42 ⊕ 21 = 63.*42 ∧ 21 = 0/u);
}

async function stabilizerModeChecks(page, lang) {
  await T.goto(BOOK, ID, '?lang=' + lang + '&preset=' + CARDS[4].id, page);
  const lens = page.locator('#lensToggleBtn');
  const zh = lang === 'zh';
  const average = '1, 0, −1/3, 0, −1/5, 0, 1/7, 0';
  const damping = '1/2, 1/4, 1/8, 1/16, 1/32, 1/64, 1/128, 1/256';
  const tag42 = page.locator('#stage .tags .tag:not([hidden])').filter({ hasText: /^42: /u });
  for (const mode of ['damp', 'once', 'twice']) {
    const damp = mode === 'damp', twice = mode === 'twice';
    const control = page.locator('[data-smode="' + mode + '"]');
    await control.click();
    await page.locator('#now').press('End');
    for (const phys of [false, true]) {
      if (phys) await lens.click();
      await settle(page);
      const name = lang + ' stabilizer ' + mode + ' ' + (phys ? 'spacetime' : 'algebraic');
      const residual = damp ? '1/256' : '0';
      equal(name + ' activates the requested controls',
        [await control.getAttribute('aria-pressed'), await lens.getAttribute('aria-pressed'),
          await page.locator('#now').inputValue()], ['true', String(phys), '1']);

      const step = damp ? /^D½ⁿ · n = 8\b/u : twice ? /k = 8 · (?:第二遍|second pass) 8$/u : /k = 8$/u;
      await visibleText(page, name + ' HUD names the active operation and step', '#hudBig', step);
      const hud = damp ? /2⁻ⁿ.*42: 1\/256$/u
        : twice ? /(?:第二遍不变|second pass leaves it unchanged).*42: 0$/u
          : /(?:对角|diagonal|𝒫).*42: 0$/u;
      await visibleText(page, name + ' HUD explains the active result at cell 42', '#hudSub', hud);
      await visibleText(page, name + ' main label identifies the active coefficient', '#roKeyLabel', damp
        ? zh ? /半强度.*倍率/u : /damping factor/u
        : zh ? /Z 串平均/u : /Z-string average/u);
      await visibleText(page, name + ' main readout gives the exact coefficient', '#roKey',
        damp ? /^1\/256$/u : /^0$/u);
      await visibleText(page, name + ' main readout identifies the active step', '#roKeySub',
        damp ? /n = 8$/u : twice ? /k = 8 · (?:第二遍|second pass) 8$/u : /k = 8$/u);
      await visibleText(page, name + ' matrix label describes the active operation', '#roGridLabel',
        damp ? /D½ⁿ/u : zh ? /Z 串.*平均/u : /Z-string average/u);
      const sequence = page.locator('#roGrid');
      const sequenceLabel = damp ? (zh ? '格 42 · D½ 第 1–8 步' : 'Cell 42 · D½ steps 1–8')
        : (zh ? '格 42 · Z 串平均' : 'Cell 42 · Z-string average');
      const secondPass = zh ? '第二遍' : 'second pass';
      equal(name + ' matrix lists the exact sequence for the selected mode', await sequence.innerText(),
        `${sequenceLabel}${zh ? '：' : ': '}${damp ? damping : average}${twice ? ` · ${secondPass}${zh ? '：' : ': '}0, 0, 0, 0, 0, 0, 0, 0` : ''}`);
      const badge = page.locator('#grid64 [data-w="42"]');
      equal(name + ' cell 42 badge gives the exact coefficient and activity',
        [await badge.innerText(), await badge.evaluate((el) => el.classList.contains('on'))], [residual, damp]);
      await visibleText(page, name + ' stage annotation agrees at cell 42', tag42,
        damp ? /^42: 2⁻⁸ = 1\/256$/u : /^42: c = 0$/u);
      await visibleText(page, name + ' header names the active operation', '#targetPill',
        damp ? /^D½ⁿ$/u : twice ? /^𝒫² = 𝒫$/u : /^𝒫$/u);
      await visibleText(page, name + ' plot labels the active coefficient', '#plotTitle', damp
        ? zh ? /倍率 2⁻ⁿ/u : /damping factor 2⁻ⁿ/u
        : zh ? /Z 串平均/u : /Z-string average/u);
      await visibleText(page, name + ' transport formula names the active operation', '#formula',
        damp ? /^D½ⁿ.*2⁻ⁿ/u : twice ? /𝒫 ∘ 𝒫 = 𝒫$/u : /^𝒫\(ρ\).*Zᶻ ρ Zᶻ$/u);
      await visibleText(page, name + ' mixed numerical evidence is labeled as a comparison', '#roNorms',
        /\[NUM\] (?:对照|Comparison).*Z.*𝒫.*𝒫 ∘ 𝒫 = 𝒫.*0 · D½ⁿ:.*1\/256/u);
    }
    await lens.click();
  }
}

async function handleChecks(page, lang) {
  const { id } = CARDS[2];
  await T.goto(BOOK, ID, '?lang=' + lang + '&preset=' + id, page);
  await settle(page);
  const handle = page.locator('#stageHandle');
  await handle.press('ArrowLeft');
  const afterLeft = await state(page);
  equal(lang + ' handle keyboard decreases λ by 0.02 and pauses', [afterLeft.lambda, afterLeft.playing], [0.48, false]);
  await handle.press('ArrowUp');
  equal(lang + ' handle keyboard increases λ by 0.02', (await state(page)).lambda, 0.5);
  const points = await page.evaluate(() => {
    const api = window.__VIZ_API__;
    return { from: api.handleBox(), to: api.anchorPoint(0.75) };
  });
  await page.mouse.move(points.from.x, points.from.y);
  await page.mouse.down();
  await page.mouse.move(points.to.x, points.to.y, { steps: 6 });
  await page.mouse.up();
  const dragged = await state(page);
  // The projection is subpixel, while the mouse event is delivered in CSS pixels.
  check(lang + ' pointer drag advances λ near 3/4 and keeps playback paused',
    dragged.lambda >= 0.70 && dragged.lambda <= 0.80 && !dragged.playing,
    JSON.stringify(fields(dragged, ['lambda', 'playing'])));
  equal(lang + ' pointer drag updates the transport slider', Number(await page.locator('#now').inputValue()), dragged.lambda);
}

async function liveLabelChecks(page, lang) {
  const zh = lang === 'zh';
  await T.goto(BOOK, ID, '?lang=' + lang + '&preset=' + CARDS[3].id, page);
  await page.locator('[data-paxis="ladder"]').click();
  await settle(page);
  await visibleText(page, lang + ' GHZ ladder HUD counts nonzero entries', '#hudSub',
    /(?:非零元|nonzero entries) 4 → 2 → 2 → 2/u);
  await visibleText(page, lang + ' GHZ ladder readout counts nonzero entries and bridges', '#roNorms',
    /(?:非零元|nonzero entries) 4 → 2 → 2 → 2 · (?:非零桥|nonzero bridges) 2 → 0 → 0 → 0 · Tr ρ² = 1 → 1\/2 → 1\/2 → 1\/2/u);
  equal(lang + ' only the two GHZ corners are lit at the authored ladder frame',
    await page.locator('#grid64 .b.on').evaluateAll((cells) => cells.map((cell) => cell.dataset.w)), ['0', '63']);
  await page.locator('#now').press('End');
  await settle(page);
  await visibleText(page, lang + ' exact GHZ endpoint reports two nonzero entries', '#roKeySub',
    /m = 3 · (?:非零元|nonzero entries) 2 · SΩ = 1\/2/u);
  await page.locator('[data-pstate="j8"]').click();
  await settle(page);
  await visibleText(page, lang + ' uniform ladder counts all allowed entries and bridges', '#roNorms',
    /(?:非零元|nonzero entries) 64 → 32 → 16 → 8 · (?:非零桥|nonzero bridges) 56 → 24 → 8 → 0/u);

  await T.goto(BOOK, ID, '?lang=' + lang + '&preset=' + CARDS[2].id, page);
  await page.locator('[data-dmode="relabel"]').click();
  await settle(page);
  const label = page.locator('#stage .tags .tag:visible').filter({ hasText: /^42[ :]/u });
  const equation = zh ? '逐位' : 'digitwise';
  equal(lang + ' relabel annotation reconstructs cell 42 axis by axis', await label.allInnerTexts(),
    ['42 · ' + equation + ' (2, 2, 2) = 2 · (1, 1, 1) + (0, 0, 0)']);
  await visibleText(page, lang + ' selected relabelled cell shows base-4 word and binary components', '#roCell',
    /q = 222₄ · (?:逐位商|digitwise quotient) 111₂ · (?:余数|remainder) 000₂/u);
}

async function autoplayChecks(lang) {
  const page = await T.open(BOOK, ID, '?lang=' + lang + '&embed=1', options(lang, { width: 740, height: 620 }));
  try {
    await page.waitForFunction(() => window.__VIZ_API__.state.playing && window.__VIZ_API__.state.lambda > 0);
    const scroll = () => page.evaluate(() => [scrollX, scrollY]);
    const startScroll = await scroll();
    await page.keyboard.press('Space');
    const paused = await state(page);
    await settle(page);
    equal(lang + ' Space pauses embed autoplay without scrolling or advancing λ',
      [paused.playing, (await state(page)).lambda, await scroll()], [false, paused.lambda, startScroll]);
  } finally {
    await page.context().close();
  }
}

async function figureChecks(lang, { id, scene, lambda, note, hud }) {
  const page = await T.open(BOOK, ID, '?lang=' + lang + '&embed=1&preset=' + id,
    options(lang, { width: 334, height: 500 }));
  try {
    for (const width of [334, 740]) {
      await page.setViewportSize({ width, height: 500 });
      await settle(page);
      const label = lang + ' figure ' + id + ' at ' + width + 'px';
      equal(label + ' opens on its authored paused frame',
        [...fields(await state(page), ['preset', 'scene', 'lambda', 'playing']), await page.evaluate(() => window.TRV.figure)],
        [id, scene, lambda, false, true]);
      await visibleText(page, label + ' shows the localized model note', '.tour .tour-note', note);
      await visibleText(page, label + ' displays the mathematical HUD', '#hudBig', hud);
      equal(label + ' fits the iframe without scrolling',
        [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
      const pixels = await solidPixels(page);
      check(label + ' draws a lit 3D solid', pixels && pixels.share > 0.01 && pixels.spread >= 0.04, JSON.stringify(pixels));
      if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
    }
  } finally {
    await page.context().close();
  }
}

async function run() {
  await T.goto(BOOK, ID, '?lang=en');
  await arithmeticChecks(T.page);
  if (T.results.some(({ ok }) => !ok)) return;
  for (const lang of ['zh', 'en']) {
    const page = await T.open(BOOK, ID, '?lang=' + lang, options(lang));
    try {
      await settle(page);
      await labChecks(page, lang);
      await liveLabelChecks(page, lang);
      await stabilizerModeChecks(page, lang);
      await handleChecks(page, lang);
    } finally {
      await page.context().close();
    }
    await autoplayChecks(lang);
    for (const card of CARDS) await figureChecks(lang, card);
  }
  if (T.results.some(({ ok }) => !ok)) return;
  await stageFirstChecks(T, BOOK, ID, { solid: true });
}

try {
  await run();
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or failed requests', T.errors, []);
  await T.finish();
}
