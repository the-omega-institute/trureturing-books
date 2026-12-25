import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, session, settle, solidPixels, stageFirstChecks, until, viewportShare,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'lost-time-origin-of-x-quaternary-proof-sandbox';
const CARDS = [
  {
    id: 'cut-vs-cutfree-subformula',
    scene: 'cut',
    output: 'roCut',
    readout: /k = 6\/6.*(?:内联叶|inlined leaves) 64.*Lₖ = 2ᵏ ✓/u,
    note: /64.*6/u,
  },
  {
    id: 'bombelli-cubic-4cycle',
    scene: 'bombelli',
    output: 'roBomb',
    readout: /= −121.*u³ = 2 \+ 11X.*v³ = 2 − 11X.*uv = 5 · u \+ v = 4/u,
    note: /2 ± 11X.*4/u,
  },
  {
    id: 'traversal-collapse-r-c-h',
    scene: 'traversal',
    output: 'roTrav',
    readout: /ε = 1\/64, n = 16.*65535\/4194304 < ε.*d = 8, 𝔼p = 1\/8/u,
    note: /65535\/4194304/u,
  },
  {
    id: 'n65-quaternary-time-recovery',
    scene: 'n65',
    output: 'roN65',
    readout: /r = 12.*X = 14 ↔ \(−1, \+1\).*gcd = 13, 5.*G = 7 ↦ \{42, 43, 46, 47, 58, 59, 62, 63\}/u,
    note: /12.*14.*13.*5/u,
  },
  {
    id: 'quotient-class-constructor',
    scene: 'quotient',
    output: 'roQuot',
    readout: /P = X² \+ 1.*(?:周期|period) 4.*↦ 2 \+ 11X/u,
    note: /X² \+ 1/u,
  },
];

const presets = CARDS.map(({ id }) => id);
const options = (lang, viewport) => ({ locale: lang === 'zh' ? 'zh-CN' : 'en-US', viewport });
const T = await session();
const { check } = T;
const equal = (label, actual, expected) => check(label, isDeepStrictEqual(actual, expected),
  `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const fields = (object, keys) => keys.map((key) => object[key]);
const state = (page) => page.evaluate(() => window.__VIZ_API__.state);

async function arithmeticChecks(page) {
  const { cut, deepCut, bombelli, traversal, orbit, failure, quotient } = await page.evaluate(() => {
    const lab = window.__VIZ_API__;
    return {
      cut: lab.cutAudit('k6'), deepCut: lab.cutAudit('k10'), bombelli: lab.bombelliAudit('k0'),
      traversal: lab.traversalAudit('n6'), orbit: lab.n65Audit('a3'), failure: lab.n65Audit('a8'),
      quotient: lab.quotientAudit('x4x1'),
    };
  });
  for (const [depth, audit] of [[6, cut], [10, deepCut]]) {
    equal(`k=${depth} inlining doubles the leaves at each step`,
      fields(audit, ['k', 'dagSteps', 'inlineLeaves', 'inlineNodes', 'recurrenceOk', 'cutFormulaInConclusion']),
      [depth, depth, String(2 ** depth), String(2 ** (depth + 1) - 1), true, false]);
  }
  equal('Bombelli retains the exact discriminant, conjugates, product and sum',
    fields(bombelli, ['discriminant', 'u2', 'u3', 'v3', 'uv', 'uPlusV', 'cubicAt4', 'fourCubed']),
    [(4 / 2) ** 2 - (15 / 3) ** 3, '3 + 4X', '2 + 11X', '2 − 11X', '5', '4', 0, 64]);
  equal('Bombelli returns to 1 after four phase steps',
    fields(bombelli, ['clock', 'clockPeriod']), [['1', 'X', '−1', '−X', '1'], 4]);

  // Sum the contributions in units of 1/(64 × 2^16), then compare exactly.
  const units = Array.from({ length: 16 }, (_, i) => 2n ** BigInt(15 - i)).reduce((a, b) => a + b, 0n);
  const scale = 64n * 2n ** 16n;
  equal('traversal has an exact finite cover below 1/64 and mean overlap 1/d',
    fields(traversal, ['eps', 'n', 'coverTotal', 'coverBelowEps', 'd', 'meanOverlap']),
    ['1/64', 16, `${units}/${scale}`, units * 64n < scale, 64, '1/64']);

  equal('the fixed base-3 orbit closes on beat 12 with the displayed half-period and gcds',
    fields(orbit, ['orbit', 'order', 'halfPeriod', 'X', 'Xcrt', 'gcdMinus', 'gcdPlus', 'trivial', 'through42']),
    [[1, 3, 9, 27, 16, 48, 14, 42, 61, 53, 29, 22, 1], 12, 6, 14, ['−1', '+1'], 13, 5, false, 7]);
  equal('base 8 reaches −1 halfway and produces the two trivial gcds',
    fields(failure, ['orbit', 'order', 'X', 'gcdMinus', 'gcdPlus', 'trivial']),
    [[1, 8, 64, 57, 1], 4, 64, 1, 65, true]);
  equal('Morton G=7 includes exactly the labels with all three target bits set',
    fields(orbit, ['mortonFiber7', 'syndrome42', 'syndrome63']),
    [Array.from({ length: 64 }, (_, i) => i).filter((i) => (i & 0b101010) === 0b101010), 21, 0]);

  equal('X⁴ + X + 1 has a 15-step period modulo 2',
    fields(quotient, ['P', 'period', 'mod2Period', 'remainderCoeffs', 'mod2Orbit']),
    ['X⁴ + X + 1', null, 15, ['1', '1', '0', '-1'],
      ['1', 'X', 'X²', 'X³', '1 + X', 'X + X²', 'X² + X³', '1 + X + X³',
        '1 + X²', 'X + X³', '1 + X + X²', 'X + X² + X³', '1 + X + X² + X³',
        '1 + X² + X³', '1 + X³', '1']]);
}

async function pauseWithoutScroll(page, label) {
  const playback = await page.evaluate(() => {
    const play = document.getElementById('play');
    const before = [scrollX, scrollY, document.getElementById('stage').getBoundingClientRect().top];
    const wasPlaying = play.getAttribute('aria-pressed');
    if (wasPlaying === 'true') play.click();
    return { before, after: [scrollX, scrollY, document.getElementById('stage').getBoundingClientRect().top],
      wasPlaying, paused: play.getAttribute('aria-pressed') === 'false' };
  });
  equal(label + ' pauses via the play button without moving the viewport',
    [playback.wasPlaying, playback.paused, playback.after], ['true', true, playback.before]);
  const time = (await state(page)).lambda;
  await settle(page);
  equal(label + ' holds the paused frame', fields(await state(page), ['lambda', 'playing']), [time, false]);
}

async function readoutCheck(page, label, { output, readout }, figure = false) {
  const selector = page.locator('#' + output);
  // The compact cited figure hides the readout panel but still renders the same DOM values.
  const text = figure ? await selector.textContent() : await selector.innerText();
  check(label + ' displays the expected endpoint readout', readout.test(text), text);
  equal(label + ' API readout agrees with the DOM', (await state(page)).readouts[output], await selector.textContent());
}

async function choiceCheck(page, label, key, value, output, pattern) {
  const chip = page.locator(`#choiceChips [data-${key}="${value}"]`);
  await chip.click();
  await settle(page);
  equal(label + ' applies the choice and clears the selected card',
    [(await state(page))[key], (await state(page)).preset, await chip.getAttribute('aria-pressed')],
    [value, null, 'true']);
  const text = await page.locator(output).innerText();
  check(label + ' produces the expected readout', pattern.test(text), text);
}

async function quotientPowerChecks(page, lang) {
  const timeline = page.locator('#now');
  for (const [progress, power] of [[0, 'X⁰ ≡ 1'], [0.225, 'X² ≡ −1']]) {
    if (progress === 0) await page.locator('#rew').click();
    else await timeline.fill(String(progress));
    await settle(page);
    const label = `${lang} quotient at λ = ${progress}`;
    equal(label + ' holds the selected progress', fields(await state(page), ['lambda', 'playing']), [progress, false]);
    const hud = page.locator('#hudSub'), key = page.locator('#roKey');
    const text = await hud.innerText();
    check(label + ' HUD shows ' + power, await hud.isVisible() && text.startsWith(power + ' · '), text);
    check(label + ' key readout shows ' + power, await key.isVisible() && await key.innerText() === power, await key.innerText());
    equal(label + ' highlights the same power on the stage',
      await page.locator('#stage .tags .tag.c-vi:visible').allTextContents(), [power]);
  }
  await timeline.press('End');
  await settle(page);
}

async function quarticHandleChecks(page, lang) {
  const timeline = page.locator('#now');
  // Approach the shared point from both adjacent arcs, using points on each path.
  for (const [startProgress, waypoints, power] of [
    [0.06, [0.04, 0.02, 0.005, 0], 'X⁰ ≡ 1'],
    [0.88, [0.9, 0.94, 0.97, 0.99, 0.995, 1], 'X¹⁵ ≡ 1'],
  ]) {
    await timeline.fill(String(startProgress));
    await settle(page);
    await page.locator('#stageHandle').scrollIntoViewIfNeeded();
    const before = (await state(page)).camera;
    const start = await page.evaluate(() => window.__VIZ_API__.handleBox());
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    for (const progress of waypoints) {
      const point = await page.evaluate((t) => window.__VIZ_API__.anchorPoint(t), progress);
      await page.mouse.move(point.x, point.y);
      equal(`${lang} quartic handle follows the orbit from λ = ${startProgress} to ${progress}`,
        (await state(page)).lambda, progress);
    }
    await page.mouse.up();
    await settle(page);
    const dragged = await state(page), endpoint = waypoints.at(-1);
    equal(`${lang} quartic handle reaches λ = ${endpoint} while paused`, fields(dragged, ['lambda', 'playing']), [endpoint, false]);
    equal(`${lang} quartic handle drag to λ = ${endpoint} preserves the camera`, dragged.camera, before);
    equal(`${lang} quartic endpoint key readout is ${power}`, await page.locator('#roKey').innerText(), power);
  }
}

async function handleChecks(page, lang) {
  await page.evaluate(() => window.__VIZ_API__.setState({ scene: 'cut', lambda: 0.2 }));
  const handle = page.locator('#stageHandle');
  const before = (await state(page)).camera;
  const start = await page.evaluate(() => window.__VIZ_API__.handleBox());
  const end = await page.evaluate(() => window.__VIZ_API__.anchorPoint(0.7));
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 8 });
  await page.mouse.up();
  const dragged = await state(page);
  check(lang + ' stage handle drag advances λ along the stage', dragged.lambda > 0.5 && !dragged.playing,
    String(dragged.lambda));
  equal(lang + ' dragging the handle preserves the camera', dragged.camera, before);
  await handle.press('ArrowLeft');
  equal(lang + ' stage handle arrow steps by .02 while paused',
    fields(await state(page), ['lambda', 'playing']), [Math.round((dragged.lambda - 0.02) * 100) / 100, false]);
}

async function labChecks(lang) {
  const page = await T.open(BOOK, ID, '?lang=' + lang, options(lang));
  try {
    const label = lang + ' standalone';
    equal(label + ' initial state', fields(await state(page), ['lang', 'embed', 'preset', 'lambda', 'playing']),
      [lang, false, presets[0], 1, false]);
    equal(label + ' shows the five registered cards in order',
      await page.locator('#presets [data-preset]').evaluateAll((cards) => cards.map((card) => card.dataset.preset)), presets);
    equal(label + ' API exposes the same presets', await page.evaluate(() => window.__VIZ_API__.presets), presets);
    for (const card of CARDS) {
      const name = `${label} ${card.scene}`;
      const button = page.locator(`[data-preset="${card.id}"]`);
      await button.click();
      check(name + ' animates after the card is selected',
        await until(page, () => {
          const current = window.__VIZ_API__.state;
          return current.playing && current.lambda > 0;
        }, null, 6000));
      equal(name + ' activates the matching scene',
        [...fields(await state(page), ['preset', 'scene']), await button.getAttribute('aria-pressed')],
        [card.id, card.scene, 'true']);
      await pauseWithoutScroll(page, name);
      await page.locator('#now').press('End');
      await settle(page);
      equal(name + ' timeline can reach the endpoint', fields(await state(page), ['lambda', 'playing']), [1, false]);
      await readoutCheck(page, name, card);
    }

    await page.locator('#lensToggleBtn').click();
    equal(label + ' toggles the lens in place', fields(await state(page), ['lens', 'scene', 'lambda']), ['phys', 'quotient', 1]);
    await page.locator('#stage').press('l');
    equal(label + ' switches back with L', fields(await state(page), ['lens', 'scene', 'lambda']), ['alg', 'quotient', 1]);
    await quotientPowerChecks(page, lang);
    await choiceCheck(page, label + ' quartic quotient', 'qpoly', 'x4x1', '#roQuot', /X⁴ \+ X \+ 1.*(?:周期|period) 15/u);
    await quarticHandleChecks(page, lang);
    await choiceCheck(page, label + ' remainder view', 'qlens', 'remainder', '#plotMeta', /4\/4/u);
    await page.locator('#sceneChips [data-scene="n65"]').click();
    await choiceCheck(page, label + ' failure base', 'nbase', 'a8', '#roN65', /^8\^τ mod 65.*r = 4.*X = 64.*gcd = 1, 65/u);
    await page.locator('#sceneChips [data-scene="traversal"]').click();
    await choiceCheck(page, label + ' 64-dimensional Hilbert space', 'tdim', 'n6', '#roTrav', /d = 64, 𝔼p = 1\/64/u);
    await page.locator('#sceneChips [data-scene="bombelli"]').click();
    await choiceCheck(page, label + ' alternate Bombelli branch', 'bbranch', 'k1', '#roBomb', /ω¹: −2 − √3/u);
    await page.locator('#sceneChips [data-scene="cut"]').click();
    await choiceCheck(page, label + ' depth ten', 'ck', 'k10', '#roCut', /k = 10\/10.*(?:内联叶|inlined leaves) 1024/u);
    await handleChecks(page, lang);

    await page.setViewportSize({ width: 390, height: 844 });
    await settle(page);
    equal(label + ' has zero phone overflow', await overflowX(page), 0);
    if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
  } finally {
    await page.context().close();
  }
}

async function figureChecks(lang, card) {
  const query = `?lang=${lang}&embed=1&preset=${card.id}`;
  const page = await T.open(BOOK, ID, query, options(lang, { width: 334, height: 500 }));
  try {
    for (const width of [334, 740]) {
      await page.setViewportSize({ width, height: 500 });
      await settle(page);
      const label = `${lang} embedded ${card.scene} at ${width}×500`;
      equal(label + ' starts on the cited endpoint',
        fields(await state(page), ['lang', 'embed', 'figure', 'preset', 'scene', 'lambda', 'playing']),
        [lang, true, true, card.id, card.scene, 1, false]);
      const note = page.locator('.tour-note');
      const text = await note.innerText();
      check(label + ' explains the model endpoint', await note.isVisible() && /MODEL.*λ = 1/u.test(text) && card.note.test(text), text);
      await readoutCheck(page, label, card, true);
      equal(label + ' has zero overflow',
        [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
      const share = await viewportShare(page, '#stage');
      check(label + ' gives the stage at least 60% of the frame', share >= 0.6, `${Math.round(100 * share)}%`);
      const pixels = await solidPixels(page);
      check(label + ' draws a lit 3D scene', pixels && pixels.share > 0.01 && pixels.spread >= 0.04, JSON.stringify(pixels));
      if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
    }
  } finally {
    await page.context().close();
  }
}

try {
  await stageFirstChecks(T, BOOK, ID, { solid: true });
  await T.goto(BOOK, ID, '?lang=en');
  await arithmeticChecks(T.page);
  for (const lang of ['zh', 'en']) {
    await labChecks(lang);
    for (const card of CARDS) await figureChecks(lang, card);
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or failed requests', T.errors, []);
  await T.finish();
}
