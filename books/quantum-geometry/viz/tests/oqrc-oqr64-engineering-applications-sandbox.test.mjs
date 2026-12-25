import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { openStill, playsAfter, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';
import { TOKENS_JSON } from '../../../../tools/node/viz-common.mjs';

async function shellChecks() {
  await settle(page);
  const { screen } = JSON.parse(readFileSync(TOKENS_JSON, 'utf8'));
  const shell = await page.evaluate(tokens => {
    const css = getComputedStyle(document.documentElement);
    const required = [
      '.app.lab > header.top', '.app.lab > aside.col.deck', '.app.lab > main.center',
      '.app.lab > aside.col.side', '.app.lab > footer.rail',
      '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill', '.status .pill:not(.hot)',
      '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets', '#stage .scan', '#stage .vig',
      '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br',
      '#stage .hud-tr', '#tour', 'aside.col.side dl.ro', 'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]'
    ];
    const evidence = [...document.querySelectorAll('aside.col.side #evidence .lean')];
    return {
      mismatches: Object.keys(tokens).filter(key => css.getPropertyValue('--tr-' + key).trim() !== tokens[key]),
      missing: required.filter(selector => !document.querySelector(selector)),
      standalone: !TRV.embed,
      infoButtonCount: document.querySelectorAll('[id="infoBtn"]').length,
      sideInfoButtonCount: document.querySelectorAll('aside.col.side #evidence #infoBtn').length,
      forbidden: document.querySelectorAll('#stage.is-expanded, #palette, .tr-paper').length,
      visible: evidence.length > 0 && evidence.every(el => {
        const style = getComputedStyle(el);
        return el.getClientRects().length > 0 && style.visibility === 'visible' && style.display !== 'none';
      })
    };
  }, screen);
  check('All 22 screen tokens match the theme', Object.keys(screen).length === 22 && !shell.mismatches.length, shell.mismatches.join(', '));
  check('The canonical lab shell is complete', !shell.missing.length, shell.missing.join(', '));
  if (shell.standalone) {
    check('The standalone lab has exactly one #infoBtn in the sidebar evidence',
      shell.infoButtonCount === 1 && shell.sideInfoButtonCount === 1,
      'infoBtn=' + shell.infoButtonCount + ', side=' + shell.sideInfoButtonCount);
  }
  check('No expanded stage, palette or paper layer', shell.forbidden === 0);
  check('All sidebar evidence boxes are visible', shell.visible);

  await page.locator('#infoBtn').click();
  check('The drawer opens with the lab inert', await page.evaluate(() => {
    const app = document.querySelector('#app');
    return !document.querySelector('#drawer').hidden && app.inert && app.getAttribute('aria-hidden') === 'true' &&
      document.activeElement === document.querySelector('#closeInfo');
  }));
  check('The sheet is centered on both axes and at most 760 px wide plus borders', await page.locator('.drawer .sheet').evaluate(el => {
    const r = el.getBoundingClientRect();
    return Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4 && r.width > 0 && r.width <= 760 + 2;
  }));
  await page.keyboard.press('Shift+Tab');
  check('Shift+Tab wraps to the last visible drawer link', await page.locator('#drawer a[href]:visible').last()
    .evaluate(el => el === document.activeElement));
  await page.keyboard.press('Tab');
  check('Tab wraps to the close button', await page.locator('#closeInfo').evaluate(el => el === document.activeElement));
  await page.keyboard.press('Escape');
  check('Escape closes the drawer and restores the lab and opener', await page.evaluate(() => {
    const app = document.querySelector('#app');
    return document.querySelector('#drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.querySelector('#infoBtn');
  }));
}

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
const choose = async (attribute, value) => {
  await page.locator('[data-' + attribute + '="' + value + '"]').click();
  await settle(page);
};
const select = async (id, value) => {
  await page.locator('#' + id).selectOption(String(value));
  await settle(page);
};
const activePreset = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const readouts = () => page.locator('#readouts dd').allTextContents();
const subtitle = () => page.locator('#stageSub').textContent();
const scrub = async step => {
  await page.locator('#lam').fill(String(step));
  await settle(page);
};
const snapshot = () => page.locator('#cv').evaluate(canvas => canvas.toDataURL());
const bits = n => Array.from({ length: n }, (_, i) => i);
const words = bits(64);
const scalar = (w, gate) => {
  const [a, b, c, d, e, f] = bits(6).map(i => Math.floor(w / 2 ** i) % 2);
  return Boolean(gate & 2 ** (2 * a + b)) && c !== d && e !== f;
};
const hex = predicate => '0x' + BigInt('0b' + words.map(w => Number(predicate(w))).reverse().join(''))
  .toString(16).toUpperCase().padStart(16, '0');

async function tapTarget(index, word) {
  const target = await page.evaluate(i => window.__VIZ_API__.getTargets().at(i), index);
  const dx = word === undefined ? 0 : (word % 8 + 0.5) * target.pitch;
  const dy = word === undefined ? 0 : ((word >> 3) + 0.5) * target.pitch;
  await page.locator('#cv').click({ position: { x: target.x + dx, y: target.y + dy } });
  await settle(page);
}

async function exactChecks() {
  for (const preset of PRESETS) {
    await choose('preset', preset);
    equal(preset + ' has one visible key and up to six other readings',
      [await page.locator('#readouts .key:visible').count(), await page.locator('#readouts dd:visible').count() <= 7], [1, true]);
  }
  await choose('preset', PRESETS[0]);
  await tapTarget(0);
  equal('Tapping the low input changes 42 into 43', await page.locator('#sample').inputValue(), '43');
  await tapTarget(0);
  equal('Tapping twice restores 42', await page.locator('#sample').inputValue(), '42');
  const audit = await page.evaluate(() => window.__VIZ_API__.mathAudit());
  equal('Six-bit clauses in the lab', (await readouts())[6], '32 → 18');
  equal('Every even 6-bit input has one prefix witness, odd words have none', audit.posit.rows, words.map(word => {
    const parity = n => word.toString(2).padStart(6, '0').slice(-n).split('').filter(v => v === '1').length % 2;
    const raw = parity(6) === 0;
    const code = bits(4).reduce((n, i) => n + 2 ** i * parity(i + 2), 0);
    return { word, raw, witnesses: raw ? [code] : [] };
  }));
  await select('experiment', 'cnf');
  equal('Posit[X] 12-bit parity uses exactly 2048 raw and 42 extended clauses',
    [(await readouts())[5], await subtitle()], ['2048 → 42', 'NUM · 2048 → 42 clauses']);

  await choose('preset', PRESETS[1]);
  equal('Static mask, active indices, agreement and popcount',
    [audit.logicNet.classicalStaticMask64, audit.logicNet.activeIndices, audit.logicNet.agreement, audit.logicNet.popcount],
    ['0x9009000000009009', [21, 22, 25, 26, 37, 38, 41, 42], 64, 8]);
  let rows = await readouts();
  equal('Network returns the certified mask and no static false positives', rows.slice(0, 4),
    ['64 / 64', '8', '0', '0x0000066006600000']);
  await tapTarget(-1, 21);
  equal('Output bit selects the same sample across all planes', await page.locator('#sample').inputValue(), '21');
  equal('Static-core mask available in the lab', (await readouts())[4], '0x9009000000009009');
  const baseline = await snapshot();
  for (const lang of ['zh', 'en']) {
    await choose('lang-set', lang);
    for (const gate of bits(16)) {
      await select('gate', gate);
      rows = await readouts();
      const active = words.filter(w => scalar(w, gate));
      const positive = active.filter(w => !scalar(w, 6)).length;
      const matches = words.filter(w => scalar(w, gate) === scalar(w, 6)).length;
      const probe = page.locator('#stage #probe:visible');
      const expected = lang === 'zh' ? active.length + ' 个激活 · ' + matches + '/64 符合 · ' + positive + ' 误报' :
        active.length + ' active · ' + matches + '/64 match · ' + positive + ' false alarms';
      equal(lang + ' gate ' + gate + ' stage counts false positives over all inputs', await probe.innerText(), expected);
      if (lang === 'en') equal('Gate ' + gate + ' on all 64 input triples matches scalar evaluation',
        [rows[0], rows[3]], [matches + ' / 64', hex(w => scalar(w, gate))]);
    }
  }
  check('Changing the hidden gate repaints the activation planes', baseline !== await snapshot());
  await select('gate', 6);
  for (const layer of bits(5)) {
    await scrub(layer);
    const plane = (w, k) => [1, 2].includes(Math.floor(w / 4 ** k) % 4);
    check('Network plane ' + layer + ' mask', (await subtitle()).endsWith(hex(w => layer < 3 ?
      plane(w, layer) : bits(layer - 1).every(k => plane(w, k)))));
  }
  await select('experiment', 'features');
  for (const layer of bits(6)) {
    await scrub(layer);
    check('Feature ' + layer + ' packs the entire input universe', (await subtitle()).endsWith(hex(w => (w >> layer) % 2)));
  }
  for (const [mode, masks] of [['flip', ['8040201008040201', '4080102004080102', '8040201008040201']],
    ['transpose', ['0000040000000000', '0000000000200000', '0000040000000000']]]) {
    await select('experiment', mode);
    for (const [i, mask] of masks.entries()) {
      await scrub(i);
      check(mode + ' step ' + i + ' is a reversible bit permutation', (await subtitle()).endsWith(mask));
    }
  }

  await choose('preset', PRESETS[2]);
  rows = await readouts();
  equal('Wave masks separate disjoint updates from the shared 5', rows.slice(4), [
    '0x05 · 0x12 · 0x0C', '0x00 · 0x04', 'Exclusive, independent slots']);
  await tapTarget(0);
  equal('Select the first wave transfer on its lane', JSON.parse((await readouts())[0]), [2, 2, 2, 2, 0, 1]);
  const expected = {
    ab: [2, 1, 0, 3, 1, 1], ba: [2, 1, 0, 3, 1, 1], ac: [2, 2, 0, 3, 0, 1], ca: [2, 2, 2, 2, 0, 1],
    smallAB: [1, 1, 1, 2], smallBA: [1, 1, 1, 2], smallAC: [1, 3, 0, 1], smallCA: [1, 2, 1, 1], addition: [0, 0, 9]
  };
  for (const [mode, final] of Object.entries(expected)) {
    await select('experiment', mode);
    equal('Final pool after ' + mode, JSON.parse((await readouts())[0]), final);
    if (mode === 'ab' || mode === 'ba') {
      await scrub(2);
      equal('Wave 1 commutes in order ' + mode, JSON.parse((await readouts())[0]), [2, 1, 2, 2, 1, 1]);
    }
    if (mode === 'ca') {
      await scrub(1);
      equal('Insufficient 5 slots skip the entire transaction', (await readouts()).slice(0, 2), ['[3, 2, 1, 2, 0, 1]', 'tx₃ skipped']);
    }
  }
  await additionTapChecks();

  await choose('preset', PRESETS[3]);
  rows = await readouts();
  equal('Exact jet at t=1 and clear octree path', rows.slice(0, 5),
    ['[1, 0, -1, -1]', '[1, 0, -1/2]', '0x7F', '0x80', 'All 64 skipped']);
  equal('Exact obstacle and clear path masks in the lab', rows[6], '0x00FFFFFFFFFFFFFF\n0x1800000000000000');
  equal('Exact obstacle and clear path words', [audit.cayley.obstacle, audit.cayley.safe.word],
    ['0x00FFFFFFFFFFFFFF', '0x1800000000000000']);
  const octreeState = async () => [await page.locator('#tau').textContent(), await subtitle(),
    await page.locator('#probe').textContent(), (await readouts())[4], await page.locator('#stripCount').textContent()];
  const clear = ['1 / 1', 'NUM · 0x7F & 0x80 = 0x00', 'All 64 fine checks skipped', 'All 64 skipped', '0x00'];
  equal('The clear path ends as soon as the macro masks are disjoint', await octreeState(), clear);
  const replay = await playsAfter(page, async () => {
    const restart = await page.locator('#play').evaluate(button => {
      button.click();
      return ['tau', 'stageSub', 'probe'].map(id => document.getElementById(id).textContent);
    });
    equal('Play restarts at obstacles before reporting the clear path', restart, ['0 / 1', 'NUM · S₈(O) = 0x7F', '']);
    await page.locator('#play[aria-pressed="false"]').waitFor({ timeout: 15000 });
  });
  check('Clear path plays from obstacle to path', replay);
  await settle(page);
  equal('Replay ends at the single broadphase check', await octreeState(), clear);
  await select('experiment', 'collision');
  equal('Octree collision reaches exactly voxel 10', [(await readouts())[4], await subtitle()],
    ['0x0000000000000400 → bit 10', 'NUM · O & P = 0x0000000000000400']);
  await scrub(0);
  equal('Before the path enters, only the obstacle mask is tested', await octreeState(),
    ['0 / 2', 'NUM · S₈(O) = 0x7F', '', 'Pending', '0x00FFFFFFFFFFFFFF']);
  await scrub(1);
  equal('A candidate octant still needs the fine check', await octreeState(),
    ['1 / 2', 'NUM · 0x7F & 0x02 = 0x02', 'Fine check needed', 'Pending', '0x02']);
  await scrub(2);
  equal('The second collision step identifies the fine voxel', await octreeState(),
    ['2 / 2', 'NUM · O & P = 0x0000000000000400', '0x7F & 0x02 = 0x02 → bit 10',
      '0x0000000000000400 → bit 10', '0x0000000000000400']);
  await select('experiment', 'jet');
  equal('Jet arc coefficients', await subtitle(), 'NUM · z = [1, 0, -1/2]');
  const visibleReadings = () => page.locator('#readouts dd:visible').allTextContents();
  const floatLabels = () => page.locator('#readouts dt:visible').allTextContents();
  // In exact arithmetic the symmetric quotient at t = 1 is −(4 + 2h²)/(4 + h⁴).
  // These binary64 cases include truncation, roundoff and complete cancellation.
  const differences = [
    ['1e-1', '-1.00497', '-4.975e-3'], ['1e-2', '-1.00005', '-5.000e-5'],
    ['1e-3', '-1.00000', '-5.000e-7'], ['1e-5', '-1.00000', '-1.193e-6'],
    ['1e-7', '-1.01030', '-1.030e-2'], ['1e-9', '0.00000', '1.000e+0']
  ];
  for (const [i, values] of differences.entries()) {
    await scrub(i);
    equal('Exact jet and IEEE-754 estimate at h = ' + values[0], await visibleReadings(),
      ['[1, 0, -1, -1]', '[1, 0, -1/2]',
        'h = ' + values[0] + ' · z″ ≈ ' + values[1] + ' · Δ = ' + values[2]]);
  }
  for (const lang of ['zh', 'en']) {
    await choose('lang-set', lang);
    check(lang + ' jet identifies the floating-point comparison', (await floatLabels())[2]?.includes('IEEE-754'));
  }
  await select('experiment', 'rotation');
  check('32 rational rotations preserve the unit sphere', audit.cayley.rotation.length === 33 &&
    audit.cayley.rotation.every(p => p.normSquared === '1') && (await subtitle()).endsWith('1 · 32 / 32'));
  // Round each entry of the reduced matrix once before the first rotation.
  const unit = 1 / 9;
  let x = 1, y = 0, z = 0;
  for (const i of bits(33)) {
    if ([0, 2, 16, 25, 32].includes(i)) {
      await scrub(i);
      equal('Exact norm and signed IEEE-754 squared norm error after ' + i + ' rotations',
        await visibleReadings(), ['1', (x * x + y * y + z * z - 1).toExponential(3)]);
    }
    [x, y, z] = [
      unit * x - (4 / 9) * y + (8 / 9) * z,
      (8 / 9) * x + (4 / 9) * y + unit * z,
      -(4 / 9) * x + (7 / 9) * y + (4 / 9) * z
    ];
  }
  for (const lang of ['zh', 'en']) {
    await choose('lang-set', lang);
    check(lang + ' rotation identifies the floating-point error', (await floatLabels())[1]?.includes('IEEE-754'));
  }

  await choose('preset', PRESETS[4]);
  for (const [mode, width] of Object.entries({ cosmic: 30, forceFull: 20, forceElided: 12, hub: 17, stepped: 35 })) {
    await select('experiment', mode);
    rows = await readouts();
    equal('PrimeZeck64 ' + mode + ' uses the canonical width', await subtitle(), 'NUM · ' + width + ' bits');
    if (mode.startsWith('force')) {
      equal('Signed force fields and decoding in ' + mode, [rows[3].split(' | ').join(''), rows[5]],
        ['001100111011' + (mode === 'forceFull' ? '11111111' : ''), '[1, 1, -2, 0, 0, 0, 0]']);
      const transform = mode === 'forceFull' ?
        'ZigZag [2, 2, 3, 0, 0, 0, 0] → +1 [3, 3, 4, 1, 1, 1, 1]' : 'ZigZag [2, 2, 3] → +1 [3, 3, 4]';
      await scrub(0);
      for (const lang of ['zh', 'en']) {
        await choose('lang-set', lang);
        equal(lang + ' ' + mode + ' applies ZigZag before adding one to each stored exponent',
          [await subtitle(), (await readouts())[2], (await page.locator('#readouts dt').allTextContents())[2]],
          ['NUM · ' + transform, transform, lang === 'zh' ? '编码轴先经 ZigZag 再加一' : 'Stored axes · ZigZag, then add one']);
      }
    } else {
      const shifted = JSON.parse(rows[1]).map(n => n + 1);
      await scrub(0);
      equal(mode + ' adds one directly to unsigned exponents', [await subtitle(), JSON.parse(rows[2])],
        ['NUM · +1 [' + shifted.join(', ') + ']', shifted]);
      check(mode + ' has no signed transform', !(await page.locator('#legend').innerText()).includes('ZigZag'));
    }
  }
  const badge = page.locator('aside.col.side h2 .aside#readoutKind');
  equal('Numeric readouts start with NUM', await badge.innerText(), 'NUM');
  await select('experiment', 'routes');
  equal('Dual dispatch changes the Readouts badge to MODEL', await badge.innerText(), 'MODEL');
  const oqr = await snapshot();
  for (const i of bits(8)) {
    await scrub(i);
    equal('Workload ' + i + ' takes its dedicated track', (await readouts())[0], i < 5 ? 'OQR-64' : 'Scalar / FP');
  }
  check('Changing the workload switches the highlighted lane', oqr !== await snapshot());
  await choose('lens', 'model');
  const workloads = ['Posit[X]', 'LogicNet', 'M_QR', 'Jet3Q', 'PrimeZeck64', 'PDE', 'GEMM', 'FFT'];
  for (const lang of ['zh', 'en']) {
    await choose('lang-set', lang);
    const track = i => i < 5 ? 'OQR-64' : lang === 'zh' ? '标量 / 浮点' : 'Scalar / FP';
    async function checkModel(i, mode) {
      const route = workloads[i] + ' → ' + track(i);
      const current = await page.locator('#domainList .current:visible').allTextContents();
      equal(lang + ' ' + mode + ' MODEL highlights ' + route,
        [await page.locator('#legend').innerText(), current.map(text => text.split(' · ')[0])],
        ['MODEL · ' + route, [route]]);
    }
    await select('experiment', 'routes');
    for (const [i, name] of workloads.entries()) {
      await scrub(i);
      equal(lang + ' ' + name + ' takes its dedicated track', (await readouts()).slice(0, 2), [track(i), name]);
      if (name === 'GEMM') equal(lang + ' GEMM keeps the MODEL badge', await badge.innerText(), 'MODEL');
      await checkModel(i, 'routes');
    }
    await select('experiment', 'hub');
    equal(lang + ' leaving Dual dispatch restores NUM', await badge.innerText(), 'NUM');
    await checkModel(4, 'hub');
    for (const [i, preset] of PRESETS.entries()) {
      await choose('preset', preset);
      await checkModel(i, preset);
    }
  }
  await choose('lens', 'num');
  await select('experiment', 'routes');
  for (const id of ['stage', 'lam']) {
    for (const [from, key, to] of [[1.25, 'ArrowLeft', 0], [1.75, 'ArrowRight', 2],
      [6, 'ArrowLeft', 5], [4, 'ArrowRight', 5], [3, 'Home', 0], [3, 'End', 7],
      [0, 'ArrowLeft', 0], [7, 'ArrowRight', 7]]) {
      await scrub(from);
      await page.locator('#' + id).press(key);
      await settle(page);
      equal(id + ' ' + key + ' from ' + from + ' selects step ' + to,
        [await page.locator('#lam').inputValue(), await page.locator('#tau').textContent(),
          await subtitle(), await page.locator('#play').getAttribute('aria-pressed')],
        [String(to), to + ' / 7', 'MODEL · ' + workloads[to], 'false']);
    }
  }
}

async function additionTapChecks() {
  // T.open applies slow frames and error tracking but does not forward hasTouch.
  const { browser } = T, newContext = browser.newContext;
  let touch;
  browser.newContext = options => newContext.call(browser, { ...options, hasTouch: true });
  try {
    touch = await T.open(BOOK, ID, '?lang=en&preset=' + PRESETS[2], {
      viewport: { width: 640, height: 280 }, locale: 'en-US'
    });
  } finally {
    browser.newContext = newContext;
  }
  try {
    await settle(touch);
    await touch.locator('#experiment').selectOption('addition');
    await settle(touch);
    const canvas = touch.locator('#stage #cv');
    const targets = await touch.evaluate(() => window.__VIZ_API__.getTargets());
    equal('Short landscape exposes all nine addition arrows', targets.length, 9);
    for (const [i, { x, y }] of targets.entries()) {
      await canvas.tap({ position: { x, y } });
      await settle(touch);
      const step = i + 1;
      equal('Short landscape arrow ' + step + ' selects its pool',
        [await touch.locator('#lam').inputValue(), JSON.parse(await touch.locator('#readouts .key dd').textContent())],
        [String(step), [Math.max(4 - step, 0), Math.min(5, 9 - step), step]]);
    }
  } finally {
    await touch.context().close();
  }
}

async function stillChecks() {
  const readings = [
    ['64 / 64 equivalent inputs', '32 → 18', '2048 → 42'],
    ['0x0000066006600000', '8 active', '64/64 match', '0 false alarms'],
    ['A ∩ B = 0x00', 'A ∩ C = 0x04', '[2, 1, 2, 2, 1, 1]', '[2, 1, 0, 3, 1, 1]',
      '[2, 2, 0, 3, 0, 1]', '[2, 2, 2, 2, 0, 1]'],
    ['0x7F & 0x80 = 0x00', '64 fine checks skipped', '0x7F & 0x02 = 0x02', 'bit 10', '(z, z′, z″, κ) = (1, 0, -1, -1)'],
    ['20 bits', 'Full 20', 'Elided 12', '30 bits', 'ZigZag(-2) = 3 → 3 + 1 = 4']
  ];
  async function visibleStage(p, label, expected) {
    const visible = await p.locator('#stage .hud-tl, #stage #legend').evaluateAll(els => els
      .filter(el => el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }))
      .map(el => el.innerText).join(' ').replace(/\s+/g, ' '));
    check(label, expected.every(fragment => visible.includes(fragment)), visible);
  }
  const frame = await T.open(BOOK, ID, '?embed=1&lang=en&preset=' + PRESETS[3], { viewport: { width: 390, height: 500 } });
  await frame.locator('#experiment').selectOption('collision');
  await settle(frame);
  await visibleStage(frame, 'Narrow collision drill-down', ['0x7F & 0x02 = 0x02', 'bit 10']);
  await frame.locator('#experiment').selectOption('jet');
  await settle(frame);
  const probe = frame.locator('#stage #probe');
  equal('Narrow embedded jet shows the final derivative and curvature tuple', await probe.innerText(), '(z, z′, z″, κ) = (1, 0, -1, -1)');
  check('Jet result stays inside the narrow stage', await probe.evaluate(el => {
    const r = el.getBoundingClientRect(), s = el.closest('#stage').getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top >= s.top && r.bottom <= s.bottom && r.left >= s.left && r.right <= s.right;
  }));
  await frame.context().close();
  for (const [i, preset] of PRESETS.entries()) {
    const shot = await openStill(T, BOOK, ID, preset, 'en');
    await visibleStage(shot, 'Published stage ' + preset, readings[i]);
    await page.setViewportSize({ width: 390, height: 500 });
    await T.goto(BOOK, ID, '?embed=1&lang=en&preset=' + preset);
    await settle(page);
    await visibleStage(page, 'Embedded stage ' + preset, readings[i]);
    await shot.context().close();
  }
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
  await select('sample', 0);
  equal(label + ' sample 0 shows its even parity and unique zero witness',
    [await sample.inputValue(), ...(await readouts()).slice(1, 4)],
    ['0', lang === 'zh' ? '000000 · 偶校验' : '000000 · even', '[0, 0, 0, 0, 0]', '[0, 0, 0, 0]']);
  await select('sample', 1);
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
    [await play.getAttribute('aria-pressed'), await page.locator('#tau').textContent()], ['false', '0 / 4']);
  await scrub(2);
  equal(label + ' scrubber moves to step two', await page.locator('#tau').textContent(), '2 / 4');

  const drawer = page.locator('#drawer');
  await page.locator('#infoBtn').click();
  check(label + ' theory dialog mirrors visible evidence without duplicate IDs', await page.evaluate(() => {
    const side = [...document.querySelectorAll('#evidence .lean')];
    const dialog = document.querySelector('#drawer .sheet[role="dialog"]');
    const copies = [...dialog.querySelectorAll('#drawerNotes .lean, #drawerEvidence .lean')];
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    return dialog.checkVisibility() && new Set(ids).size === ids.length &&
      side.length === copies.length && side.every((box, i) => box.checkVisibility() &&
        box.className === copies[i].className && box.innerText === copies[i].innerText &&
        box.querySelector('a')?.href === copies[i].querySelector('a')?.href);
  }));
  const gids = await drawer.locator('[data-lean-gid]').evaluateAll(links => links.map(link => link.dataset.leanGid));
  equal(label + ' evidence dialog shows 22 distinct Lean links, eight axiom-free markers and OPEN questions',
    [await drawer.isVisible(), await drawer.locator('.sheet').getAttribute('role'), gids.length, new Set(gids).size,
      await drawer.locator('[data-axiom-free] [data-lean-gid]').count(),
      await drawer.locator('.open .ok').textContent()], [true, 'dialog', 22, 22, 8, 'OPEN']);
  await page.keyboard.press('Escape');
  equal(label + ' Escape closes the evidence dialog', await drawer.isVisible(), false);
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await shellChecks();
  await exactChecks();
  if (T.results.every(result => result.ok)) {
    await stageFirstChecks(T, BOOK, ID, { solid: { preset: PRESETS[3] } });
    await stillChecks();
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
