import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, playsAfter, session, settle, solidPixels, stageFirstChecks, until,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'act-of-positing-x-klein-throat-voucher-sandbox';
const CARDS = [
  { id: 'klein-throat-inversion-236', scene: 'throat', key: '−24/25', note: /24\/25.*−24\/25/u },
  { id: 'generic-voucher-42-over-13', scene: 'voucher', key: '42/13', note: /42\/13.*708\/13/u },
  { id: 'tseitin-bridge-elimination', scene: 'tseitin', key: '18/18', note: /32.*64|64.*32/u },
  { id: 'inner-2cubed-to-outer-4cubed', scene: 'nest', key: '8 + 56', note: /8.*56/u },
  { id: 'dismantle-bridge-conservative', scene: 'lifecycle', key: '32 → 18', note: /32/u },
];

const { font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const state = () => page.evaluate(() => window.__VIZ_API__.state);
const select = (selector) => page.locator(selector).click();
const setState = (values) => page.evaluate((options) => window.__VIZ_API__.setState(options), values);
const matches = async (name, selector, pattern) => {
  const value = await page.locator(selector).innerText();
  check(name, pattern.test(value), value);
};

async function exactChecks(lang) {
  const { throat, voucher, tseitin, nest, lifecycle } = await page.evaluate(() => {
    const lab = window.__VIZ_API__;
    return {
      throat: lab.throatAudit(),
      voucher: lab.voucherAudit(),
      tseitin: lab.tseitinAudit(45, 13),
      nest: lab.nestAudit('s1'),
      lifecycle: lab.lifecycleAudit(6),
    };
  });
  // The squared radius is 49, and inversion changes the sign of w alone.
  equal(lang + ' throat coordinates', [throat.phiOut, throat.phiIn],
    [['-24/25', '2/25', '3/25', '6/25'], ['24/25', '2/25', '3/25', '6/25']]);
  equal(lang + ' throat reflection, unit norm and common address',
    [throat.flipOk, throat.normOut, throat.normIn, throat.antiDiffers, throat.sameAddress],
    [true, '1', '1', true, true]);
  equal(lang + ' throat finite cross-checks', [throat.identity, throat.caps, throat.qp2.meet],
    [{ checked: 342, ok: 342 }, { checked: 684, ok: 684 }, [2, 2, 0]]);
  await matches(lang + ' DOM shows both rational throat points', '#roThroat',
    /\(−24\/25, 2\/25, 3\/25, 6\/25\).*\(24\/25, 2\/25, 3\/25, 6\/25\).*KleinFlip ✓/u);

  equal(lang + ' voucher settles at the exact root and common value',
    [voucher.diff, voucher.root, voucher.lhsAtRoot, voucher.rhsAtRoot, voucher.sidesAgree],
    [['-42', '13'], '42/13', '708/13', '708/13', true]);
  equal(lang + ' integers miss the voucher and Bézout gives the inverse',
    [voucher.scan, voucher.integerHits, voucher.bezout.difference, voucher.inverseOk],
    [[-42, -29, -16, -3, 10, 23, 36], 0, 1, true]);
  await matches(lang + ' DOM shows exact voucher settlement', '#roVoucher', /X = 42\/13 · L = R = 708\/13/u);

  // An even Hamming weight admits one prefix-XOR assignment. An odd weight admits zero.
  const witnesses = Array.from({ length: 64 }, (_, bits) =>
    bits.toString(2).replace(/0/g, '').length % 2 === 0 ? 1 : 0);
  equal(lang + ' Tseitin chain encodes 18 clauses and 32 of 1024 assignments',
    [tseitin.chain.clauses, tseitin.chain.maxWidth, tseitin.chain.assignments, tseitin.chain.satisfying],
    [18, 3, 1024, 32]);
  equal(lang + ' Tseitin projection preserves each base assignment and its witness count', tseitin.chain.witnesses, witnesses);
  equal(lang + ' selected even state has witness 13', [tseitin.now.isWitness, tseitin.now.witness, tseitin.now.satisfied],
    [true, 13, 18]);
  await matches(lang + ' DOM shows the projected witness total', '#roTseitin', /(?:见证|witnesses) 1 · 1024 → 32/u);

  equal(lang + ' lattice folds 2³ core cells and 56 shell cells onto the unit sphere',
    [nest.cells, nest.counts, nest.w, nest.coreUpper, nest.shellLower, nest.unitNorm, nest.kleinFlipOfInversion],
    [4 ** 3, [8, 24, 24, 8], ['1/2', '-1/10', '-5/14', '-1/2'], 2 ** 3, 56, 64, 64]);
  await matches(lang + ' DOM shows the four shell counts', '#roNest', /8 \+ 24 \+ 24 \+ 8 = 64/u);

  equal(lang + ' quaternion gate distinguishes XY from YX',
    [lifecycle.psiXY, lifecycle.psiYX, lifecycle.xyA, lifecycle.yxA, lifecycle.xyPasses, lifecycle.yxEnabled],
    [[1, 2, 2, 4], [1, 2, 2, -4], [5, 10, 0, 0], [5, -6, 0, -8], true, false]);
  await matches(lang + ' DOM shows both ordered products', '#roLife',
    /ψXY = \(1, 2, 2, 4\), ψYX = \(1, 2, 2, −4\).*ψXYA = \(5, 10, 0, 0\).*ψYXA = \(5, −6, 0, −8\)/u);
}

async function controls(lang) {
  await select('#lensToggleBtn');
  await settle(page);
  const reading = await state();
  equal(lang + ' lens button toggles the reading and preserves the point and progress',
    [reading.lens, reading.lambda, reading.throat.phiOut, await page.locator('#lensToggleBtn').getAttribute('aria-pressed')],
    ['phys', 1, ['-24/25', '2/25', '3/25', '6/25'], 'true']);
  await matches(lang + ' lens reading appears on the stage', '#hudTag', /MODEL (?:读法|reading)/u);
  await page.keyboard.press('l');
  equal(lang + ' L restores the arithmetic lens', (await state()).lens, 'alg');

  await select('[data-tmode="qp2"]');
  equal(lang + ' throat mode exposes the projective equator', (await state()).tmode, 'qp2');
  await select('[data-tmode="fold"]');
  await settle(page);
  const handle = page.locator('#stageHandle');
  check(lang + ' stage handle is visibly available', await handle.isVisible());
  await handle.press('ArrowLeft');
  equal(lang + ' stage handle is keyboard operable', (await state()).lambda, 0.98);
  await settle(page);
  const start = await handle.boundingBox();
  const target = await page.evaluate(() => window.__VIZ_API__.anchorPoint(0));
  await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
  await page.mouse.down();
  await page.mouse.move(target.x, target.y, { steps: 8 });
  await page.mouse.up();
  const dragged = await state();
  check(lang + ' dragging #stageHandle rewinds the fold and exits the preset',
    dragged.lambda <= 0.05 && dragged.preset == null, JSON.stringify([dragged.lambda, dragged.preset]));

  await select('[data-scene="voucher"]');
  await select('[data-vmode="bezout"]');
  await settle(page);
  await matches(lang + ' voucher mode shows the Bézout towers', '#hudBig', /378 − 377 = 1/u);

  await select('#presets [data-preset="tseitin-bridge-elimination"]');
  const witnessButton = page.locator('[data-witness]');
  equal(lang + ' Tseitin card starts at even mask 45', (await state()).bits, 45);
  await select('[data-aux="1"]');
  check(lang + ' toggling an auxiliary invalidates the witness', !(await state()).tseitin.now.isWitness);
  await select('[data-bit="0"]');
  await settle(page);
  const odd = (await state()).tseitin.now;
  equal(lang + ' toggling a base bit makes the projection reject odd parity',
    [odd.bits, odd.even, odd.witnessCount, odd.witness, odd.isWitness], [44, false, 0, null, false]);
  await matches(lang + ' odd state visibly has zero witnesses', '#roTseitin', /(?:见证|witnesses) 0/u);
  await matches(lang + ' odd grid lists zero witnesses', '#roGrid',
    /^w = 44 · b₀\.\.b₅ = 001101 · (?:0 组见证|0 witnesses)$/u);
  check(lang + ' odd state disables the witness button', await witnessButton.isDisabled());
  const oddAfter = await page.evaluate(() => window.__VIZ_API__.witness());
  equal(lang + ' API witness action preserves the odd auxiliary selection', oddAfter.aux, odd.aux);

  await select('[data-bit="0"]');
  await settle(page);
  check(lang + ' returning to even parity enables the witness button', await witnessButton.isEnabled());
  const witnessName = lang === 'zh'
    ? '底层态为偶态时，将 X₁..X₄ 设为唯一见证'
    : 'Set X₁..X₄ to the unique witness when the base state is even';
  check(lang + ' witness button names the even-state action',
    await page.getByRole('button', { name: witnessName, exact: true }).isVisible());
  await witnessButton.click();
  const restored = await state();
  equal(lang + ' witness button restores the unique assignment', [restored.aux, restored.tseitin.now.satisfied], [13, 18]);
  equal(lang + ' returning to even parity restores one witness',
    [restored.bits, restored.tseitin.now.witnessCount, restored.tseitin.now.isWitness], [45, 1, true]);
  await settle(page);
  await matches(lang + ' even grid lists the unique witness', '#roGrid',
    /^w = 45 · b₀\.\.b₅ = 101101 · (?:唯一见证|unique witness) X₁\.\.X₄ = 1011$/u);

  await select('[data-scene="nest"]');
  await select('[data-slot="s1"]');
  equal(lang + ' shell selector moves the slot', (await state()).slot, 's1');

  await select('[data-scene="lifecycle"]');
  await select('[data-nlen="5"]');
  await settle(page);
  equal(lang + ' chain-length selector updates slots and clauses', (await state()).readouts.roKey, '16 → 14');
  await setState({ lambda: 0.625 });
  await matches(lang + ' bypass phase exposes both gate products', '#hudSub', /ψXYA = 5ψX · ψYXA = \(5, −6, 0, −8\)/u);
  await setState({ lambda: 1 });
  await matches(lang + ' bridge reaches the elimination phase with zero residue', '#hudBig', /(?:拆桥|dismantle).*∃X.*(?:余项为 0|residue 0)/u);
  await matches(lang + ' the dismantled stage retains the parity result', '#stage .tags',
    /(?:偶校验真值表不变|parity truth table unchanged)/u);
  await matches(lang + ' elimination keeps all 16 even states for n = 5', '#roLife', /∃X: 16\/256 ✓/u);
}

async function embedChecks(lang) {
  await T.goto(BOOK, ID, '?embed=1&lang=' + lang);
  check(lang + ' lab embed autoplays when visible', await until(page, () => {
    const play = document.querySelector('#playBtn');
    const state = window.__VIZ_API__?.state;
    return play?.getAttribute('aria-pressed') === 'true' && state?.lambda > 0 && state.lambda < 1;
  }));
  const scroll = await page.evaluate(() => window.scrollY);
  await page.keyboard.press('Space');
  const paused = await state();
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  equal(lang + ' Space pauses autoplay without scrolling or advancing',
    [(await state()).playing, (await state()).lambda, await page.evaluate(() => window.scrollY)],
    [false, paused.lambda, scroll]);

  await page.setViewportSize({ width: 740, height: 500 });
  for (const card of CARDS) {
    const label = lang + ' figure ' + card.id;
    await T.goto(BOOK, ID, '?embed=1&preset=' + card.id + '&lang=' + lang);
    await settle(page);
    const opened = await state();
    equal(label + ' opens paused at its exact endpoint',
      [opened.preset, opened.scene, opened.lambda, opened.playing, opened.readouts.roKey],
      [card.id, card.scene, 1, false, card.key]);
    equal(label + ' uses the requested language and figure mode',
      await page.locator('html').evaluate((root) => [root.dataset.lang, root.dataset.figure]), [lang, '1']);
    await matches(label + ' shows the card result in its visible note', '#tour .what', card.note);
    equal(label + ' fits without scrolling', [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
    const pixels = await solidPixels(page);
    // The cropped figure endpoints can have less opaque geometry than a standalone lab.
    check(label + ' renders lit 3D geometry', pixels && pixels.share >= 0.04 && pixels.spread >= 0.04, JSON.stringify(pixels));
    if (lang === 'en') equal(label + ' has no untranslated visible text', await cjkLeftovers(page), []);
  }
  const transport = '#playBtn:visible, footer.rail #play:visible';
  check(lang + ' cited figure can play using the visible transport', await playsAfter(page, () => select(transport)));
  await select(transport);
  check(lang + ' cited figure pauses using the visible transport', !(await state()).playing);
}

try {
  const offOrigin = new Set();
  page.on('request', (request) => {
    const url = request.url();
    // routeLocalFonts fulfills these requests offline.
    if (url === font['google-fonts-css'] || url.startsWith('https://fonts.gstatic.com/')) return;
    if (!url.startsWith(T.origin + '/')) offOrigin.add(url);
  });
  for (const lang of ['zh', 'en']) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await T.goto(BOOK, ID, '?lang=' + lang);
    await settle(page);
    equal(lang + ' standalone language and default card',
      [await page.locator('html').getAttribute('data-lang'), (await state()).preset], [lang, CARDS[0].id]);
    equal(lang + ' standalone registers exactly the five preset controls',
      await page.locator('#presets [data-preset]').evaluateAll((buttons) => buttons.map((button) => button.dataset.preset)),
      CARDS.map((card) => card.id));
    if (lang === 'en') equal('standalone has no untranslated visible text', await cjkLeftovers(page), []);
    await exactChecks(lang);
    await controls(lang);
    await embedChecks(lang);
  }
  equal('standalone and embeds request all resources locally', [...offOrigin], []);
  await page.setViewportSize({ width: 1440, height: 900 });
  await stageFirstChecks(T, BOOK, ID, { solid: true });
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or HTTP errors', T.errors, []);
  await T.finish();
}
