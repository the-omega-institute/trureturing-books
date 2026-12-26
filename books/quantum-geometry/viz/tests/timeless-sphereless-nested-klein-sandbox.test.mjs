import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, session, settle, solidPixels, stageFirstChecks, stageView, until, viewportShare,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'timeless-sphereless-nested-klein-sandbox';
const WORD = '0x0A95A95A95A95A95';
const CARDS = [
  {
    id: 'twisted-cycle-w1-obstruction', scene: 'cycle', lambda: 1, output: 'roCycle',
    readout: /0\/256.*\{0, 255\} = 2\/256.*16, 112, 112, 16/u, note: /0xFF/u,
  },
  {
    id: 'cayley-radial-collapse-four-fifths', scene: 'cayley', lambda: 1, output: 'roCayley',
    readout: /w\(1\/3\) = 4\/5, w\(3\) = −4\/5.*\|Φ\| = \(4\/5, 3\/5, 0, 0\) ✓/u,
    note: /\(4\/5, 3\/5, 0, 0\)/u,
  },
  {
    id: 'timeless-klein60-zoom-fixedpoint', scene: 'zoom', lambda: 1, output: 'roZoom',
    readout: /W\* = 0x0A95A95A95A95A95.*m = 5: 0x0A95A95A95A95A95 = w ✓.*(?:周期|period) 1/u,
    note: /m = 5/u,
  },
  {
    id: 'temporary-binary-cursor-nine-cuts', scene: 'cursor', lambda: 0.25, output: 'roCursor',
    readout: /P₁\.\.P₉ = 42, 2,709, 173,418,.*9\/9 ✓/u,
    note: /c = 3.*P₃ = 173418/u,
  },
  {
    id: 'four-temporary-scaffolds-dismantled', scene: 'scaffold', lambda: 1, output: 'roScaffold',
    readout: /0\/4.*8 \+ 56 = 64.*g = p ✓.*360° ↦ −1.*720° ↦ 1/u,
    note: /λ = 1.*\+1/u,
  },
];
const MODES = {
  cycle: { key: 'cchart', choices: [
    ['closed', '闭环 · 跨喉', 'closed · throat', '闭环：检查跨喉的边 7→0', 'closed cycle: check the throat edge 7→0'],
    ['open', '开图卡', 'open chart', '开图卡：不检查跨喉的边', 'open chart: the throat edge is not checked'],
  ] },
  cursor: { key: 'kview', choices: [
    ['split', '切开', 'split', '切开：过去与未来分开', 'split: past and future apart'],
    ['rejoin', '拼回', 'rejoin', '撤刀拼回 W*', 'withdraw the blade and rejoin W*'],
  ] },
  scaffold: { key: 'smode', choices: [
    ['dismantle', '过河即拆', 'dismantle', '过河即拆', 'dismantle once crossed'],
    ['keep', '永久保留', 'keep', '永久保留二元脚手架', 'keep the binary scaffolds for ever'],
  ] },
};

const { font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { check } = T;
const equal = (label, actual, expected) => check(label, isDeepStrictEqual(actual, expected),
  `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const fields = (object, keys) => keys.map((key) => object[key]);
const state = (page) => page.evaluate(() => window.__VIZ_API__.state);
const externalRequests = new Set();
T.context.on('request', (request) => {
  const url = request.url();
  // routeLocalFonts fulfills these requests offline.
  if (url === font['google-fonts-css'] || url.startsWith('https://fonts.gstatic.com/')) return;
  if (new URL(url).origin !== T.origin) externalRequests.add(url);
});

async function arithmeticChecks(page) {
  const { closed, open, masks, cayley, diagonal, zooms, contrast, cuts, scaffold, crossing, kept } = await page.evaluate(() => {
    const lab = window.__VIZ_API__;
    return {
      closed: lab.cycleAudit(255, 'closed'),
      open: lab.cycleAudit(255, 'open'),
      masks: Array.from({ length: 256 }, (_, mask) => {
        const audit = lab.cycleAudit(mask);
        return [audit.violClosed, audit.isPermanentGlobalBinaryValid, audit.isTemporaryLocalChartValid];
      }),
      cayley: lab.cayleyCollapseAudit('r3', 'e1'),
      diagonal: lab.cayleyCollapseAudit('r2', 'e34'),
      zooms: Array.from({ length: 11 }, (_, depth) => lab.klein60ZoomAudit(depth, 'wstar')),
      contrast: ['w21', 'wflip'].map((word) => lab.klein60ZoomAudit(1, word)),
      cuts: Array.from({ length: 9 }, (_, i) => lab.cursorCutAudit(i + 1)),
      scaffold: lab.scaffoldAudit(1, 'dismantle'),
      crossing: [0, 0.25, 0.5, 0.75, 1].map((lambda) => lab.scaffoldAudit(lambda, 'dismantle').standing),
      kept: lab.scaffoldAudit(1, 'keep'),
    };
  });

  equal('twisted cycle rejects all 256 global assignments and keeps exactly the two constant open assignments',
    fields(closed, ['total', 'globalBinaries', 'localBinaries', 'globalSurvivors', 'localSurvivors']),
    [256, [], [0, 255], 0, 2]);
  equal('twisted cycle has the exact odd violation histogram',
    fields(closed, ['histClosed', 'histOpen', 'closedViolationsAlwaysOdd', 'telescopingSum', 'throatTwist']),
    [[0, 16, 0, 112, 0, 112, 0, 16, 0], [2, 14, 42, 70, 70, 42, 14, 2], true, 0, 1]);
  equal('twisted cycle satisfies the odd obstruction on every mask',
    masks.flatMap(([violations, global, local], mask) =>
      violations % 2 === 1 && !global && local === (mask === 0 || mask === 255) ? [] : [mask]), []);
  equal('opening the all-ones chart removes exactly the throat violation',
    [closed.violatedEdges, closed.consistent, open.violatedEdges, open.consistent], [[7], false, [], true]);

  equal('Cayley reciprocal pair collapses to the exact folded point',
    fields(cayley, ['rIn', 'rOut', 'wIn', 'wOut', 'xIn', 'xOut', 'phiIn', 'phiOut', 'folded']),
    ['1/3', '3', '4/5', '−4/5', '3/5', '3/5', '(4/5, 3/5, 0, 0)', '(−4/5, 3/5, 0, 0)', '(4/5, 3/5, 0, 0)']);
  equal('Cayley collapse preserves the unit norm and identifies the reflected pair',
    fields(cayley, ['axisNorm', 'normPhiIn', 'normPhiOut', 'foldedEqual', 'inE18', 'waistReflection', 'sideMatchesRadius']),
    ['1', '1', '1', true, true, true, true]);
  equal('Cayley collapse works on a non-coordinate rational unit axis',
    fields(diagonal, ['axisNorm', 'folded', 'normPhiIn', 'normPhiOut', 'foldedEqual']),
    ['1', '(3/5, 12/25, 16/25, 0)', '1', '1', true]);

  for (const [depth, zoom] of zooms.entries()) {
    equal(`Klein60 word is fixed at depth ${depth} with period 1`,
      fields(zoom, ['m', 'hex', 'result', 'period', 'hamming', 'fixed', 'zoomSquaredIsRot12', 'zoomTenIsIdentity']),
      [depth, WORD, WORD, 1, 0, true, true, true]);
  }
  equal('Klein60 contrast words distinguish two and ten zooms',
    contrast.map((zoom) => fields(zoom, ['period', 'hamming', 'fixed', 'zoomTenIsIdentity'])),
    [[2, 60, false, true], [10, 2, false, true]]);

  const word = BigInt(WORD);
  const prefixes = cuts.map(({ P }) => P);
  equal('cursor starts with prefixes 42, 2709 and 173418',
    [prefixes.slice(0, 3), cuts[0].first3], [['42', '2709', '173418'], ['42', '2709', '173418']]);
  for (const [index, cut] of cuts.entries()) {
    const depth = index + 1;
    const scale = 64n ** BigInt(10 - depth);
    equal(`cursor rejoins the selected word at cut ${depth}`,
      fields(cut, ['c', 'P', 'F', 'pastBits', 'futureBits', 'rejoin', 'allRejoin', 'pairwiseDistinct', 'strictlyGrowing']),
      [depth, String(word / scale), String(word % scale), 6 * depth, 6 * (10 - depth), true, true, true, true]);
  }
  equal('cursor summary lists every selected prefix and suffix in order',
    [cuts[0].prefixes, cuts[0].suffixes], [prefixes, cuts.map(({ F }) => F)]);

  equal('scaffold radix counts 8 core and 56 shell cells in 4³',
    scaffold.radix, { core: 8, shell: 56, total: 64, coreIsGEqualsP: true, coreIs2cubed: true });
  equal('scaffold double-cover lift reaches the opposite point at 360° and closes at 720°',
    fields(scaffold.subject, ['lift', 'base', 'at360', 'at720', 'liftSquaresToBase', 'baseClosedAt360', 'liftOppositeAt360']),
    [['1', 'i', '−1', '−i', '1'], ['1', '−1', '1', '−1', '1'], '−1', '1', true, true, true]);
  equal('scaffolds come down in crossing order and can be kept',
    [scaffold.names, crossing, kept.standing, kept.dismantled, kept.keptGloballyConsistent],
    [['sphere', 'time', 'radix', 'subject'], [4, 3, 2, 1, 0], 4, 0, 0]);
}

async function readoutCheck(page, label, { output, readout }) {
  const text = await page.locator('#' + output).textContent();
  check(label + ' displays the expected numerical readout', readout.test(text), text);
  equal(label + ' API and DOM readouts agree', (await state(page)).readouts[output], text);
}

async function pauseWithoutScroll(page, label) {
  const scrollPosition = () => page.evaluate(() => [scrollX, scrollY, document.querySelector('#stage').getBoundingClientRect().top]);
  const play = page.locator('#play');
  await play.scrollIntoViewIfNeeded();
  const before = await scrollPosition();
  equal(label + ' starts playing', await play.getAttribute('aria-pressed'), 'true');
  await page.keyboard.press('Space');
  // The keyboard shortcut and the button share the same clock. Exercise the visible button too.
  equal(label + ' pauses without moving the viewport', [await play.getAttribute('aria-pressed'), await scrollPosition()],
    ['false', before]);
  await play.click();
  await play.click();
  equal(label + ' play button pauses without moving the viewport', [await play.getAttribute('aria-pressed'), await scrollPosition()],
    ['false', before]);
  const { lambda } = await state(page);
  await settle(page);
  equal(label + ' holds the paused frame', fields(await state(page), ['lambda', 'playing']), [lambda, false]);
}

async function choose(page, label, key, value) {
  const group = key === 'scene' ? '#sceneChips' : '#choiceChips';
  const chip = page.locator(`${group} button[data-${key}="${value}"]`);
  await chip.click();
  await settle(page);
  equal(`${label} selects ${key}=${value} and leaves the preset`,
    [(await state(page))[key], (await state(page)).preset, await chip.getAttribute('aria-pressed')],
    [value, null, 'true']);
}

async function modeLabels(page, label, lang, scene) {
  const { key, choices } = MODES[scene];
  for (const [value, zh, en, ariaZh, ariaEn] of choices) {
    const chip = page.locator(`#choiceChips button[data-${key}="${value}"]`);
    equal(`${label} ${value} control is visible and localized`,
      [await chip.isVisible(), (await chip.innerText()).trim(), await chip.getAttribute('aria-label')],
      [true, lang === 'zh' ? zh : en, lang === 'zh' ? ariaZh : ariaEn]);
  }
}

async function cycleLabels(page, label, lang) {
  const note = lang === 'zh' ? '紫色矛盾缝可能移动、增加或消除' : 'can move, add or remove violet seams';
  for (const selector of ['[data-preset="twisted-cycle-w1-obstruction"] .cn.' + lang, '#presetNote']) {
    const copy = page.locator(selector);
    check(label + ' cycle copy explains that seams can be added and removed (' + selector + ')',
      await copy.isVisible() && (await copy.innerText()).includes(note));
  }
  await page.locator('#infoBtn').click();
  const drawer = page.locator(`#drawer .sheet > .${lang} ol li`).first();
  check(label + ' theory interface explains that seams can be added and removed',
    await drawer.isVisible() && (await drawer.innerText()).includes(note));
  await page.locator('#drawerClose').click();
}

async function cycleParity(page, label, lang) {
  // Restore the all-ones mask, then flip the interior node in the open chart.
  await page.locator('#now').press('End');
  await settle(page);
  equal(label + ' starts the interior flip at mask 255', (await state(page)).mask, 255);
  await page.locator('[data-cbit="1"]').click();
  await settle(page);
  for (const [chart, violations, expected] of [
    ['open', [0, 1], lang === 'zh' ? '违背 2 条边（偶数）' : '2 edges violated (even)'],
    ['closed', [0, 1, 7], lang === 'zh' ? '违背 3 条边（奇数）' : '3 edges violated (odd)'],
  ]) {
    if (chart === 'closed') await choose(page, label, 'cchart', chart);
    const current = await state(page);
    equal(label + ' interior flip keeps the exact ' + chart + ' violation edges',
      [current.mask, current.audits.cycle.violatedEdges], [253, violations]);
    const tags = await page.locator('#stage .tag:visible').allTextContents();
    check(label + ' ' + chart + ' cycle displays the actual parity', tags.includes(expected), JSON.stringify(tags));
  }
}

async function zoomLabels(page, label, lang) {
  await page.locator('#lensToggleBtn').click();
  for (const [word, depth] of [['w21', 2], ['wflip', 10]]) {
    await choose(page, label, 'zmax', 'm' + depth);
    await choose(page, label, 'zword', word);
    const seen = [];
    for (const m of [0, depth - 1, depth]) {
      await page.locator('#now').fill(String(m / depth));
      await settle(page);
      const matches = m !== depth - 1;
      const expected = lang === 'zh' ? (matches ? '与原字相同' : '与原字不同')
        : (matches ? 'matches initial word' : 'differs from initial word');
      equal(`${label} ${word} zoom reaches depth ${m} in the nested-Klein lens`,
        fields(await state(page), ['zoomDepth', 'lens']), [m, 'klein']);
      const tags = await page.locator('#stage .tag:visible').allTextContents();
      check(`${label} ${word} zoom depth ${m} compares to the initial word`, tags.includes(expected), JSON.stringify(tags));
      seen.push(await page.locator('#roGrid').innerText());
    }
    check(`${label} ${word} returns to its initial word after ${depth} zooms and differs from the preceding word`,
      seen[0] === seen[2] && seen[1] !== seen[2], JSON.stringify(seen));
  }
  await page.locator('#lensToggleBtn').click();
}

async function handleChecks(page, label) {
  // The cursor rail gives an unambiguous screen position for each cut.
  await page.evaluate(() => window.__VIZ_API__.setState({ scene: 'cursor', lambda: 0.25 }));
  const handle = page.locator('#stageHandle');
  await handle.scrollIntoViewIfNeeded();
  check(label + ' stage handle is visible', await handle.isVisible());
  const camera = (await state(page)).camera;
  const start = await page.evaluate(() => window.__VIZ_API__.handleBox());
  const end = await page.evaluate(() => window.__VIZ_API__.anchorPoint(0.75));
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 8 });
  await page.mouse.up();
  equal(label + ' drag moves the cursor to cut 7 without changing the camera or resuming playback',
    fields(await state(page), ['cutDepth', 'camera', 'playing']), [7, camera, false]);
  await handle.press('ArrowLeft');
  await settle(page);
  equal(label + ' handle key moves exactly one cut to the left',
    fields(await state(page), ['lambda', 'cutDepth', 'playing']), [0.625, 6, false]);
  check(label + ' cursor readout follows the handle', /^c = 6:/u.test(await page.locator('#roCursor').textContent()));
}

async function labChecks(page, lang) {
  const label = lang + ' standalone';
  const presets = CARDS.map(({ id }) => id);
  equal(label + ' starts on the first preset',
    fields(await state(page), ['lang', 'embed', 'figure', 'preset', 'scene', 'lambda', 'playing']),
    [lang, false, false, presets[0], 'cycle', 1, false]);
  equal(label + ' lists the same five presets in the DOM and API',
    await page.evaluate(() => [
      [...document.querySelectorAll('#presets [data-preset]')].map((button) => button.dataset.preset),
      window.__VIZ_API__.presets,
    ]), [presets, presets]);
  await cycleLabels(page, label, lang);
  for (const card of CARDS) {
    const name = label + ' ' + card.scene;
    const button = page.locator(`[data-preset="${card.id}"]`);
    await button.click();
    check(name + ' advances automatically after selecting a card',
      await until(page, () => {
        const current = window.__VIZ_API__.state;
        return current.playing && current.lambda > 0;
      }, null, 6000));
    equal(name + ' activates its scene and card',
      [...fields(await state(page), ['scene', 'preset']), await button.getAttribute('aria-pressed')],
      [card.scene, card.id, 'true']);
    await pauseWithoutScroll(page, name);
    await page.locator('#now').press('End');
    await settle(page);
    equal(name + ' timeline selects the endpoint', fields(await state(page), ['lambda', 'playing']), [1, false]);
    await readoutCheck(page, name, card);
  }

  const lens = page.locator('#lensToggleBtn');
  await lens.click();
  equal(label + ' toggles the lens in place',
    [...fields(await state(page), ['lens', 'scene', 'lambda']), await lens.getAttribute('aria-pressed')],
    ['klein', 'scaffold', 1, 'true']);
  await page.locator('#stage').press('l');
  equal(label + ' L key restores the exact lens',
    [...fields(await state(page), ['lens', 'scene', 'lambda']), await lens.getAttribute('aria-pressed')],
    ['exact', 'scaffold', 1, 'false']);

  await modeLabels(page, label, lang, 'scaffold');
  await choose(page, label, 'smode', 'keep');
  check(label + ' keep shows all four scaffolds standing', /4\/4.*8 \+ 56 = 64/u.test(await page.locator('#roScaffold').textContent()));
  await choose(page, label, 'scene', 'cycle');
  await modeLabels(page, label, lang, 'cycle');
  await choose(page, label, 'cchart', 'open');
  equal(label + ' open chart key shows the two surviving masks', await page.locator('#roKey').textContent(), '{0, 255}');
  await page.locator('[data-cbit="0"]').click();
  await settle(page);
  const { mask, audits } = await state(page);
  equal(label + ' bit chip flips mask 255 to 254 and creates a local violation',
    [mask, audits.cycle.violatedEdges, audits.cycle.consistent], [254, [0], false]);
  await cycleParity(page, label, lang);
  await choose(page, label, 'scene', 'cayley');
  await choose(page, label, 'cpair', 'r2');
  await choose(page, label, 'caxis', 'e34');
  check(label + ' reciprocal pair and axis controls update the folded point',
    /\|Φ\| = \(3\/5, 12\/25, 16\/25, 0\) ✓/u.test(await page.locator('#roCayley').textContent()));
  await choose(page, label, 'scene', 'zoom');
  await choose(page, label, 'zmax', 'm10');
  await choose(page, label, 'zword', 'wflip');
  await page.locator('#now').press('End');
  await settle(page);
  equal(label + ' contrast word returns after ten zooms',
    fields((await state(page)).audits.zoom, ['m', 'word', 'fixed', 'period']), [10, 'wflip', true, 10]);
  await zoomLabels(page, label, lang);
  await choose(page, label, 'scene', 'cursor');
  await modeLabels(page, label, lang, 'cursor');
  await choose(page, label, 'kview', 'rejoin');
  await handleChecks(page, label);

  await page.setViewportSize({ width: 390, height: 844 });
  await settle(page);
  equal(label + ' has no horizontal phone overflow', await overflowX(page), 0);
  if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
}

async function figureChecks(page, lang, card) {
  const label = `${lang} embedded ${card.scene}`;
  equal(label + ' opens the cited stopped frame',
    fields(await state(page), ['lang', 'embed', 'figure', 'preset', 'scene', 'lambda', 'playing']),
    [lang, true, true, card.id, card.scene, card.lambda, false]);
  const note = page.locator('.tour-note');
  const text = await note.innerText();
  check(label + ' explains the selected model frame', await note.isVisible() && /MODEL/u.test(text) && card.note.test(text), text);
  if (card.scene === 'cursor') {
    check(label + ' displays the selected third prefix', /^c = 3: P = 173,418/u.test(await page.locator('#roCursor').textContent()));
  }
  await readoutCheck(page, label, card);
  equal(label + ' fits in the book frame',
    [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
  const share = await viewportShare(page, '#stage');
  check(label + ' gives the stage at least 60% of the frame', share >= 0.6, String(share));
  const pixels = await solidPixels(page);
  check(label + ' renders a lit 3D scene', pixels && pixels.share > 0.01 && pixels.spread >= 0.04, JSON.stringify(pixels));
  if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
  if (MODES[card.scene]) {
    await modeLabels(page, label, lang, card.scene);
    const { key, choices } = MODES[card.scene];
    for (const [value] of [...choices].reverse()) {
      await choose(page, label, key, value);
      equal(label + ' preserves the stopped chapter frame after switching to ' + value,
        fields(await state(page), ['scene', 'lambda', 'playing']), [card.scene, card.lambda, false]);
      const layout = await stageView(page, '#stage', true);
      equal(label + ' mode ' + value + ' keeps the layout and controls clear', [layout.layout, layout.hud], [[], []]);
      equal(label + ' mode ' + value + ' fits in the book frame',
        [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
      const share = await viewportShare(page, '#stage');
      check(label + ' mode ' + value + ' keeps at least 60% of the frame for the stage', share >= 0.6, String(share));
    }
  }
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await arithmeticChecks(T.page);
  if (T.results.every(({ ok }) => ok)) {
    const page = await T.newPage();
    try {
      for (const lang of ['zh', 'en']) {
        await page.setViewportSize({ width: 1440, height: 900 });
        await T.goto(BOOK, ID, `?lang=${lang}`, page);
        await settle(page);
        await labChecks(page, lang);
        await page.setViewportSize({ width: 334, height: 500 });
        for (const card of CARDS) {
          await T.goto(BOOK, ID, `?lang=${lang}&embed=1&preset=${card.id}`, page);
          await settle(page);
          await figureChecks(page, lang, card);
        }
      }
    } finally {
      await page.close();
    }
    if (T.results.every(({ ok }) => ok)) await stageFirstChecks(T, BOOK, ID, { solid: true });
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or failed requests', T.errors, []);
  equal('no external requests', [...externalRequests], []);
  await T.finish();
}
