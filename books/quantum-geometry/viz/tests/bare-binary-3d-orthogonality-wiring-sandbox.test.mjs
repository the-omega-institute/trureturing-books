import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import {
  cjkLeftovers, session, settle, stageFirstChecks, until,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'bare-binary-3d-orthogonality-wiring-sandbox';
const CARDS = [
  ['carry-crosstalk', '整数进位与局部翻转', 'Integer carry and local flip', '1 + 1 = 2 → eᵧ · 1 ⊕ 1 = 0'],
  ['boolean-cross-product', '特征二叉积', 'Cross product in characteristic two', 'eₓ × eᵧ = e𝓏'],
  ['tier2-unzip', '二阶拆线', 'Tier 2 unzip', '42 ⇄ ((1,0),(1,0),(1,0))'],
  ['tier3-projection', '三阶拆线与右投影', 'Tier 3 unzip and projection', '2730 · 0xAAA → π₂ = (1,1,1)'],
];
const DIMENSION = 'dimension-three';
const PRESETS = [...CARDS.map(([id]) => id), DIMENSION];
const range = (count) => Array.from({ length: count }, (_, i) => i);
const bits = (word) => [word % 2, Math.floor(word / 2) % 2, Math.floor(word / 4) % 2];

const entry = readRegistry(resolveBook(BOOK)).visualizations.find(v => v.id === ID);
const { screen, font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { page, check } = T;
const external = new Set();
T.browser.on('context', watchRequests);
watchRequests(T.context);

function watchRequests(context) {
  context.on('request', (request) => {
    // session() serves the shared Google Fonts stylesheet locally.
    if (new URL(request.url()).origin !== T.origin && request.url() !== font['google-fonts-css']) external.add(request.url());
  });
}

function equal(label, actual, expected) {
  const matches = isDeepStrictEqual(actual, expected);
  check(label, matches, matches ? '' : `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

const state = () => page.evaluate(() => window.__VIZ_API__.getState());
const readouts = () => page.locator('#readouts dd').allTextContents();
const subtitle = () => page.locator('#stageSub').textContent();

async function mathChecks() {
  const actual = await page.evaluate(() => {
    const api = window.__VIZ_API__;
    const { math } = api;
    const enumerate = (count, fn) => Array.from({ length: count }, (_, i) => fn(i));
    const words = enumerate(8, math.unflat8);
    return {
      presets: api.presets,
      audit: api.audit(),
      crossTable: words.map((a) => words.map((b) => math.cross(a, b))),
      tier2: enumerate(64, math.tier2Case),
      tier3: enumerate(4096, math.tier3Case),
      fibers: enumerate(8, math.fiberWords),
      fieldTrace: enumerate(16, math.trace16),
    };
  });
  equal('API exposes exactly the five book presets', actual.presets, PRESETS);
  const { carry, boolean, tier2, tier3, dimension } = actual.audit;

  equal('flat₈ round-trips and flipₓ changes only X', [carry.flat8RoundTrips, carry.flipChecks], [8, 8]);
  const expectedCarry = range(8).map((word) => {
    const input = bits(word);
    const increment = word + 1;
    const sum = increment === 8 ? null : bits(increment);
    const xorWord = word % 2 === 0 ? increment : word - 1;
    const changedAxes = sum && ['X', 'Y', 'Z'].filter((_, i) => input[i] !== sum[i]);
    return { word, input, increment, sum, flip: bits(xorWord), xorWord, changedAxes };
  });
  equal('ordinary increment and XOR have distinct routes on all eight labels', carry.cases, expectedCarry);

  equal('Boolean cross product closes cyclically and satisfies the characteristic-two identities', boolean, {
    cyclicBasis: true, selfAnnihilation: 8, symmetry: 64, bilinearity: 512, jacobi: 512,
    nonAssociative: { left: [1, 0, 0], right: [0, 0, 0] },
  });
  const vectors = range(8).map(bits);
  // Reduce the integer cross product modulo two as an independent oracle.
  const crossTable = vectors.map((a) => vectors.map((b) => [0, 1, 2].map((axis) => {
    const i = (axis + 1) % 3;
    const j = (axis + 2) % 3;
    return Math.abs(a[i] * b[j] - a[j] * b[i]) % 2;
  })));
  equal('all 64 Boolean cross products agree with the determinant modulo two', actual.crossTable, crossTable);

  const expectedTier2 = range(64).map((word) => {
    const digits = [word % 4, Math.floor(word / 4) % 4, Math.floor(word / 16)];
    const pairs = digits.map((digit) => [Math.floor(digit / 2), digit % 2]);
    return {
      word, pairs, goal: pairs.map(([goal]) => goal), past: pairs.map(([, past]) => past),
      diagonal: digits.every((digit) => digit === 0 || digit === 3),
    };
  });
  equal('Tier 2 unzip₃ and zip₃ are inverses in both directions', [tier2.axisInverse, tier2.groupInverse], [64, 64]);
  equal('Tier 2 diagonal has exactly eight labels', tier2.diagonalWords, [0, 3, 12, 15, 48, 51, 60, 63]);
  equal('Tier 2 witnesses 42 and 21 have opposite uniform groups', tier2.witnesses, [expectedTier2[42], expectedTier2[21]]);
  equal('all 64 Tier 2 labels regroup the axis pairs exactly',
    actual.tier2.findIndex((row, word) => !isDeepStrictEqual(row, expectedTier2[word])), -1);

  // In the monomial basis 1, ζ, ζ², ζ³ for ζ⁴ + ζ + 1, the absolute
  // trace has basis values 0, 0, 0, 1. The nibble's high bit gives the trace.
  equal('absolute trace on the sixteen field elements', actual.fieldTrace, range(16).map((digit) => Number(digit >= 8)));
  const expectedFibers = range(8).map(() => []);
  const expectedTier3 = range(4096).map((word) => {
    const digits = [word % 16, Math.floor(word / 16) % 16, Math.floor(word / 256)];
    const fiber = digits.map(bits);
    const macro = digits.map((digit) => Number(digit >= 8));
    const macroLabel = macro[0] + 2 * macro[1] + 4 * macro[2];
    expectedFibers[macroLabel].push(word);
    return { word, tuples: fiber.map((f, axis) => [f, macro[axis]]), fiber, macro, trace: macro };
  });
  equal('Tier 3 unzip₃ and zip₃ are inverses and projection agrees with the trace on 4096 inputs',
    [tier3.axisInverse, tier3.groupInverse, tier3.traceMatches], [4096, 4096, 4096]);
  equal('Tier 3 projection has eight uniform fibers', tier3.fiberSizes, Array(8).fill(512));
  equal('Tier 3 witnesses 0xAAA and 0x555 project to 111 and 000', tier3.witnesses,
    [expectedTier3[0xAAA], expectedTier3[0x555]]);
  equal('all 4096 Tier 3 tuples have the exact regrouping and trace coordinates',
    actual.tier3.findIndex((row, word) => !isDeepStrictEqual(row, expectedTier3[word])), -1);
  for (const [macro, fiber] of actual.fibers.entries()) {
    equal(`Tier 3 fiber ${macro} has exactly its 512 trace-labeled tuples`,
      [fiber.length, fiber.findIndex((word, i) => word !== expectedFibers[macro][i])], [512, -1]);
  }

  // For d > 0, dividing d(d − 1)/2 = d by d gives d − 1 = 2.
  equal('the dimension equation has the unique positive solution d = 3', dimension.positiveSolutions, [3]);
  equal('dimension audit counts all unordered axis pairs over the supported range',
    dimension.cases.map(({ axes, planes, equal }) => [axes.length, planes.length, equal]),
    range(7).map((d) => [d, d * (d - 1) / 2 || 0, d === 0 || d === 3]));
  equal('dimension three pairs X–Y, X–Z and Y–Z', dimension.cases[3].planes, [[0, 1], [0, 2], [1, 2]]);
}

async function standaloneChecks(lang) {
  const label = `${lang} standalone`;
  const form = (name) => page.locator(`#inputs [data-field="${name}"]`);
  const pick = (id) => page.locator(`#presets [data-preset="${id}"]`).click();
  const example = (name) => page.locator('#examples').getByRole('button', { name, exact: true }).click();
  async function edit(name, value) {
    await form(name).fill(String(value));
    await form(name).press('Tab');
  }

  await T.goto(BOOK, ID, `?lang=${lang}`);
  await settle(page);
  await shellChecks(lang);
  const initial = await state();
  equal(label + ' opens the stopped carry card',
    [initial.lang, initial.preset, initial.values, initial.t, initial.playing],
    [lang, PRESETS[0], { word: 1 }, 1, false]);
  equal(label + ' carry from 1 displays eᵧ and flips X to 0', await subtitle(), CARDS[0][3]);
  await example('0 + 1');
  equal(label + ' carry from 0 stays on X', [await subtitle(), (await readouts())[2]],
    ['0 + 1 = 1 → eₓ · 0 ⊕ 1 = 1', 'X']);
  await example('3 + 1');
  equal(label + ' carry from 3 reaches e𝓏 while XOR flips only X', [await subtitle(), ...(await readouts()).slice(2)],
    ['3 + 1 = 4 → e𝓏 · 3 ⊕ 1 = 2', 'X, Y, Z', '(0,1,0) · n ^ 1 = 2', '8/8 · 8/8']);
  equal(label + ' selected example updates the input and button',
    [await form('word').inputValue(), await page.locator('#examples [aria-pressed="true"]').textContent()], ['3', '3 + 1']);
  await edit('word', 7);
  equal(label + ' exposes overflow at the upper carry boundary', await subtitle(), '7 + 1 = 8 ∉ flat₈(2³) · 7 ⊕ 1 = 6');
  await edit('word', 8);
  equal(label + ' rejects an out-of-range carry label', [(await state()).values.word, await form('word').inputValue()], [7, '7']);

  const numeric = await readouts();
  const model = page.locator('#lenses [data-lens="model"]');
  await model.click();
  equal(label + ' MODEL describes the axis-local flip and keeps exact readouts',
    [(await state()).lens, await model.getAttribute('aria-pressed'), await subtitle(), await readouts()],
    ['model', 'true', '(1,1,1) → (0,1,1) · flipₓ', numeric]);
  await page.locator('#lenses [data-lens="num"]').click();
  equal(label + ' NUM restores the numerical lens', [(await state()).lens, await page.locator('#evidenceLens').textContent()], ['num', 'NUM']);

  await pick(PRESETS[1]);
  await example('eᵧ × eₓ');
  equal(label + ' reversing the cross product preserves its result and exact identities',
    [await subtitle(), ...(await readouts()).slice(2, 5)],
    ['eᵧ × eₓ = e𝓏', '8/8 · 64/64', '512/512 · 512/512', '(eₓ × eᵧ) × eᵧ = eₓ\neₓ × (eᵧ × eᵧ) = 0']);
  await example('eₓ × eₓ');
  equal(label + ' repeating an input gives zero', await subtitle(), 'eₓ × eₓ = 0');

  await pick(PRESETS[2]);
  await example('21');
  equal(label + ' Tier 2 switches to the complementary wiring for 21',
    [await subtitle(), ...(await readouts()).slice(1)],
    ['21 ⇄ ((0,1),(0,1),(0,1))', '((0,0,0),(1,1,1))', 'g ≠ p', '64/64 · 64/64 · 8']);
  await example('Δ(2³)');
  equal(label + ' Tier 2 example enters the diagonal', (await readouts())[2], 'g = p ∈ Δ(2³)');

  await pick(PRESETS[3]);
  await example('1365');
  equal(label + ' Tier 3 hex witness and per-axis trace',
    [await subtitle(), ...(await readouts()).slice(2)],
    ['1365 · 0x555 → π₂ = (0,0,0)', 'π₂ = (0,0,0) · Tr₁₆⁄₂ = (0,0,0)', '4096/4096 · 4096/4096\n4096/4096',
      Array(8).fill('512').join(' · ')]);
  await edit('macro', 5);
  equal(label + ' editing the Tier 3 macro label preserves the microstate',
    [(await state()).values.word, await form('micro').inputValue(), await subtitle()],
    [0xD5D, '365', '3421 · 0xD5D → π₂ = (1,0,1)']);
  await edit('micro', 1);
  equal(label + ' editing the Tier 3 microstate preserves the macro label',
    [(await state()).values.word, await form('macro').inputValue(), await subtitle()],
    [0x809, '5', '2057 · 0x809 → π₂ = (1,0,1)']);

  await pick(DIMENSION);
  await example('d = 4');
  equal(label + ' dimension four shows six planes for four axes', (await readouts())[0], '4 / 6');
  await example('d = 3');
  equal(label + ' dimension three readouts pair three axes and three planes', await readouts(),
    ['3 / 3', '(1,2) (1,3) (2,3)', 'd(d − 3) = 0 → {0, 3} · d > 0 → {3}']);

  const progress = page.locator('#progress');
  const play = page.locator('#play');
  await progress.press('Home');
  await progress.press('ArrowRight');
  equal(label + ' progress slider scrubs and updates the visible clock',
    [(await state()).t, await progress.inputValue(), await page.locator('#tau').textContent()], [0.001, '0.001', '0%']);
  await progress.fill('0.25');
  equal(label + ' progress slider reaches 25%', [(await state()).t, await page.locator('#tau').textContent()], [0.25, '25%']);
  await play.click();
  check(label + ' Play advances from the scrubbed position', await until(page, () => {
    const { t, playing } = window.__VIZ_API__.getState();
    return playing && t > 0.25;
  }, undefined, 5000));
  await page.locator('#stage').focus();
  const scroll = () => page.evaluate(() => [scrollX, scrollY, document.querySelector('#stage').getBoundingClientRect().top]);
  const before = await scroll();
  const pauseKey = await page.evaluateHandle(() => {
    const observed = {};
    window.addEventListener('keydown', (event) => {
      observed.prevented = event.defaultPrevented;
      observed.playing = window.__VIZ_API__.getState().playing;
    }, { once: true });
    return observed;
  });
  await page.keyboard.press('Space');
  const paused = await state();
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  equal(label + ' Space on stage pauses without scrolling or advancing',
    [await pauseKey.jsonValue(), paused.playing, (await state()).t, await scroll(), await play.getAttribute('aria-pressed')],
    [{ prevented: true, playing: false }, false, paused.t, before, 'false']);
  await pauseKey.dispose();
  if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
}

async function embedChecks(lang) {
  const dimensionCard = [DIMENSION, '轴与坐标平面', 'Axes and coordinate planes',
    'd = 3 · C(3, 2) = 3 · ' + (lang === 'zh' ? '相等' : 'equal')];
  for (const [id, zh, en, expectedSubtitle] of [...CARDS, dimensionCard]) {
    const label = `${lang} embed ${id}`;
    await T.goto(BOOK, ID, `?embed=1&preset=${id}&lang=${lang}`);
    await settle(page);
    const current = await state();
    const mode = await page.locator('html').evaluate((html) => [html.hasAttribute('data-embed'), html.hasAttribute('data-figure')]);
    equal(label + ' opens on the requested stopped figure', [current.lang, current.preset, current.t, current.playing, mode],
      [lang, id, 1, false, [true, true]]);
    const note = page.locator('.tour-note');
    const title = page.locator('#stageTitle');
    check(label + ' displays a localized title and tour caption',
      await title.isVisible() && (await title.textContent()) === (lang === 'zh' ? zh : en) &&
      await note.isVisible() && (await note.innerText()).trim().length > 0);
    equal(label + ' displays the exact mathematical witness', await subtitle(), expectedSubtitle);
    if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
  }
}

async function shellChecks(lang) {
  const prefix = lang + ' standalone';
  const shell = await page.evaluate(keys => {
    const root = getComputedStyle(document.documentElement);
    const required = [
      '.app.lab#app > header.top', '.app.lab#app > aside.col.deck#rail', '.app.lab#app > main.center',
      '.app.lab#app > aside.col.side', '.app.lab#app > footer.rail',
      '.brand .crumb', '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill', '.status .pill:not(.hot)',
      '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets.presets.cards', '#presetNote',
      '#stage canvas.fill#cv', '#stage .scan', '#stage .vig', '#stage .bracket.tl', '#stage .bracket.tr',
      '#stage .bracket.bl', '#stage .bracket.br', '#stage .hud-tl .big', '#stage .hud-tl .sub',
      '#stage .hud-tr', '#stage .hud-bl', '#tour.tour [data-tour="prev"]', '#tour .what', '#tour [data-tour="next"]',
      'aside.col.side dl.ro#readouts', 'aside.col.side section.panel.sec#evidence',
      'footer.rail .transport', 'footer.rail .clock', 'footer.rail .keys'
    ];
    const all = selector => [...document.querySelectorAll(selector)];
    const boxes = all('aside.col.side #evidence .lean');
    const badges = { lean: 'LEAN ✓', frozen: 'FROZEN', num: 'NUM', model: 'MODEL', argued: 'ARGUED', open: 'OPEN' };
    return {
      tokens: Object.fromEntries(keys.map(key => [key, root.getPropertyValue('--tr-' + key).trim()])),
      missing: required.filter(selector => !document.querySelector(selector)),
      appChildCount: document.getElementById('app').childElementCount,
      center: all('main.center > *').map(el => el.id || el.className),
      cards: Object.fromEntries(all('#presets [data-preset]').map(el => [el.dataset.preset, {
        zh: el.querySelector('.cn.zh').textContent, en: el.querySelector('.cn.en').textContent
      }])),
      visible: boxes.some(box => {
        const r = box.getBoundingClientRect();
        return box.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && r.width > 0 && r.height > 0 &&
          box.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
      }),
      tiers: boxes.every(box => {
        const tier = box.classList[1] || 'lean';
        return box.classList.length <= 2 && Object.hasOwn(badges, tier) &&
          box.querySelector('.ok')?.textContent.trim() === badges[tier];
      }),
      gids: all('#evidence [data-lean-gid]').map(a => a.dataset.leanGid).sort(),
      opener: [!TRV.embed, all('[id="infoBtn"]').length, all('aside.col.side #evidence #infoBtn').length],
      forbidden: all('#palette, .tr-paper, #stage.is-expanded, #stageHandle').length
    };
  }, Object.keys(screen));
  equal(prefix + ' uses all 22 screen tokens', [Object.keys(shell.tokens).length, shell.tokens], [22, screen]);
  equal(prefix + ' has all shell components', shell.missing, []);
  equal(prefix + ' has exactly five direct children in #app', shell.appChildCount, 5);
  equal(prefix + ' stage and tour order', shell.center, ['stage', 'tour']);
  equal(prefix + ' bilingual preset titles match the registry', shell.cards, entry.preset_titles);
  equal(prefix + ' visible evidence with single-tier badges', [shell.visible, shell.tiers], [true, true]);
  equal(prefix + ' has 22 Lean links in evidence', shell.gids.length, 22);
  equal(prefix + ' lists the registered Lean links once', shell.gids, entry.lean.map(link => link.gid).sort());
  equal(prefix + ' has one theory button in Evidence', shell.opener, [true, 1, 1]);
  equal(prefix + ' has no palette or fullscreen override', shell.forbidden, 0);

  const drawer = page.locator('#drawer');
  const modalState = () => page.locator('#app').evaluate(app => [app.inert, app.getAttribute('aria-hidden'), document.activeElement.id]);
  check(prefix + ' starts with a hidden drawer', await drawer.evaluate(el => el.hidden));
  await page.locator('#infoBtn').click();
  const sheet = drawer.locator('.sheet[role="dialog"][aria-modal="true"][aria-labelledby="drawerTitle"]');
  check(prefix + ' shows the disclaimer', await sheet.isVisible() &&
    (await sheet.innerText()).includes(lang === 'zh' ? '不是证明' : 'not a proof'));
  check(prefix + ' centers the theory dialog on both axes', await sheet.evaluate(el => {
    const r = el.getBoundingClientRect();
    return Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4 && r.width > 0 && r.width <= 760 + 2 && r.height > 0;
  }));
  equal(prefix + ' opens on Close with an inert background', await modalState(), [true, 'true', 'closeInfo']);
  equal(prefix + ' mirrors the evidence and links', await drawer.locator('.lean').allTextContents(),
    await page.locator('#evidence .lean').allTextContents());
  equal(prefix + ' has 22 Lean links in the drawer', await drawer.locator('[data-lean-gid]').count(), 22);
  equal(prefix + ' mirrors all Lean IDs', await drawer.locator('[data-lean-gid]').evaluateAll(links =>
    links.map(link => link.dataset.leanGid).sort()), shell.gids);
  equal(prefix + ' strips cloned IDs', await drawer.locator('#drawerEvidence [id]').count(), 0);
  equal(prefix + ' has no duplicate IDs', await page.locator('[id]').evaluateAll(nodes =>
    nodes.length - new Set(nodes.map(el => el.id)).size), 0);
  const last = sheet.locator(':is(a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, [tabindex]):not([tabindex="-1"]):visible').last();
  await page.keyboard.press('Shift+Tab');
  check(prefix + ' Shift+Tab wraps to the last visible control', await last.evaluate(el => el === document.activeElement));
  await page.keyboard.press('Tab');
  equal(prefix + ' Tab wraps to Close', await modalState(), [true, 'true', 'closeInfo']);
  await page.keyboard.press('Escape');
  equal(prefix + ' Escape closes the dialog and restores focus', [await drawer.evaluate(el => el.hidden), ...await modalState()],
    [true, false, null, 'infoBtn']);
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await mathChecks();
  if (T.results.every(({ ok }) => ok)) {
    for (const lang of ['zh', 'en']) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await standaloneChecks(lang);
      await page.setViewportSize({ width: 334, height: 500 });
      await embedChecks(lang);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await stageFirstChecks(T, BOOK, ID, { solid: true });
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or failed requests', T.errors, []);
  equal('no unexpected external requests', [...external], []);
  await T.finish();
}
