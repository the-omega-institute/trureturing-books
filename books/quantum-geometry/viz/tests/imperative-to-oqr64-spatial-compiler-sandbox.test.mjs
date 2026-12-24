import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { openStill, session, settle, solidPixels, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const { screen } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const BOOK = 'quantum-geometry';
const ID = 'imperative-to-oqr64-spatial-compiler-sandbox';
const PRESETS = [
  'cfg-spatial-lift', 'posit-carry-save', 'superop-squaring',
  'translation-verifier', 'nc-pcomplete-dispatch',
];
const CHAPTER = 'ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md';
const ZERO = '0x0000000000000000';
const COUNTS = '10 / 17\n4 SHIFT_WALL + 3 OR64 + 1 XOR64 + 1 OR64 + 1 MUX64';

const T = await session();
const { page, check } = T;
page.setDefaultTimeout(5000);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const pick = async (preset) => {
  await choose('preset', preset);
  await settle(page);
};
const fields = (ids, target = page) => Promise.all(ids.map(id => target.locator('#' + id).textContent()));
const select = (id, value) => page.locator('#' + id).selectOption(String(value));

// Read the rendered canvas, including every visible horizontal or vertical region.
// This catches a parked GL image masking a plot, empty panels and blank exports.
async function painted(target, selector) {
  return target.locator(selector).evaluate(canvas => {
    const { width, height } = canvas;
    if (!width || !height || !canvas.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
    const data = canvas.getContext('2d').getImageData(0, 0, width, height).data;
    let left = width, right = -1, top = height, bottom = -1;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 48) continue;
      const p = (i - 3) / 4;
      left = Math.min(left, p % width);
      right = Math.max(right, p % width);
      top = Math.min(top, Math.floor(p / width));
      bottom = Math.max(bottom, Math.floor(p / width));
    }
    return { width: (right - left) / width, height: (bottom - top) / height };
  });
}

async function diagramCheck(target, i, label) {
  const solid = i === 0;
  const pixels = await painted(target, solid ? 'canvas.solid-overlay' : '#cv');
  const mode = await target.evaluate(() => window.TRV.solids[0].active());
  check(label + ' displays the ' + (solid ? 'branch and mask overlay' : '2D diagram'),
    mode === solid && pixels.width > (solid ? 0.36 : 0.54) && pixels.height > 0.42, JSON.stringify(pixels));
  if (solid) {
    const lit = await solidPixels(target);
    check(label + ' draws a lit ChairTile64', lit && lit.share > 0.01 && lit.spread > 0.01, JSON.stringify(lit));
  }
}

async function exactChecks() {
  equal('CFG lowers three snapshots using the chapter mask and SSA counts',
    await fields(['inputWord', 'bodyMask', 'windowMask', 'stepCount', 'counts', 'liveOqr']),
    ['0x0000000000000001', '0x33FF33FFFFFFFFFF', '0xCC00CC0000000000', '192 -> 3', COUNTS, '0x0000000100120124']);
  equal('CFG documents the five masks and the unsigned right shift', await fields(['walls']), [[
    'negX: (w & 0x7777777777777777) << 1', 'posX: (w & 0xEEEEEEEEEEEEEEEE) >> 1',
    'negY: (w & 0x0FFF0FFF0FFF0FFF) << 4', 'posY: (w & 0xFFF0FFF0FFF0FFF0) >> 4',
    'negZ: (w & 0x0000FFFFFFFFFFFF) << 16', 'posZ: w >> 16',
  ].join('\n')]);
  const [mux, shiftScope] = await fields(['muxRule', 'shiftScope']);
  check('MUX64 documents eager safety and per-lane guards', mux.includes('safe to evaluate eagerly on every lane') && mux.includes('preserve per-lane guards'));
  check('CFG explains four reads in the witness and unsigned truncation for −Z', shiftScope.includes('negX, posX, negY and negZ') && shiftScope.includes('unsigned w >> 16 truncation for −Z'));

  const cases = [
    ['0x0000000000000001', '0x000100130137137E'],
    ['0x0123456789ABCDEF', '0xDE51FE927751AF40'],
    ['0xAAAAAAAAAAAAAAAA', '0xDD55DD55555F55F0'],
    ['0xCC00CC0000200001', '0xEE71EEE37EE7137E'],
  ];
  const stencilFields = ['inputWord', 'serialOut', 'oqrOut', 'xorDiff'];
  for (const [i, [seed, output]] of cases.entries()) {
    await select('seed', i);
    equal('Guarded stencil agrees on seed ' + seed, await fields(stencilFields), [seed, output, output, ZERO]);
  }
  await select('seed', 1);
  await page.locator('#rew').click();
  equal('Reset keeps the seeded input separate from the unwritten serial output',
    await fields(['inputWord', 'liveSerial', 'liveOqr', 'tau']), [cases[1][0], ZERO, cases[1][0], '0 / 192']);
  await page.locator('#step').click();
  equal('The first serial step writes only lane zero while the tile still shows its input',
    await fields(['liveSerial', 'liveOqr', 'tau']), [ZERO, cases[1][0], '1 / 192']);
  await page.locator('#bitIndex').fill('3');
  await page.locator('#toggleBit').click();
  equal('Toggling a lane selects Custom and recomputes both outputs', [
    await page.locator('#seed').inputValue(), ...await fields(stencilFields),
  ], ['4', '0x0123456789ABCDE7', '0xDE51FE9E775FAF42', '0xDE51FE9E775FAF42', ZERO]);
  await page.locator('#bitIndex').fill('63');
  await page.locator('#toggleBit').click();
  equal('Custom seed can set the top bit of the unsigned word', await fields(['inputWord']), ['0x8123456789ABCDE7']);
  await page.locator('#bitIndex').fill('64');
  await page.locator('#toggleBit').click();
  equal('Out-of-range custom bit leaves the seed intact', await fields(['inputWord']), ['0x8123456789ABCDE7']);

  await pick(PRESETS[1]);
  const sumFields = ['carryR', 'carryQ', 'foldedTotal', 'serialTotal'];
  equal('Carry-save chapter witness produces R=2753, Q=84 and a merge of 2837', await fields(sumFields),
    ['2753 · 0x0000000000000AC1', '84 · 0x0000000000000054', '2837 · 0x0000000000000B15', '2837 · 0x0000000000000B15']);
  await select('sumSample', 1);
  equal('Carry compressor discards the carry past lane 63 and merges modulo 2^64', await fields(sumFields),
    ['0xFFFFFFFFFFFFFFFF', '0xFFFFFFFFFFFFFFFE', '0xFFFFFFFFFFFFFFFD', '0xFFFFFFFFFFFFFFFD']);
  await select('sumSample', 2);
  equal('Mixed carry-save operands recompute all four readouts', await fields(sumFields),
    ['0xE3E7E3EFE3E7E3EF', '0x3C383C303C383C20', '0x202020202020200F', '0x202020202020200F']);
  const [prime] = await fields(['primeZeckRule']);
  check('PRIME_ZECK64 requires preserved widths and overflow, a finite prime basis and the encoding budget',
    prime.includes('source widths, overflow semantics, observable results and errors are preserved') &&
    prime.includes('finite prime basis') && prime.includes('at most 64 bits for every input and the exact output, including terminators'));

  await pick(PRESETS[2]);
  equal('Transition and identity matrices occupy one u64 each', await fields(['transitionBoard', 'identityBoard']),
    ['0x2010800420024008', '0x8040201008040201']);
  const matrixFields = ['horizonReadout', 'squaringCount', 'composeCount', 'composedPowers', 'matrixVector', 'serialVector', 'matrixMatch'];
  const vector42 = '[5,4,6,7,1,5,2,7]';
  const vector64 = '[5,1,2,7,4,5,6,7]';
  equal('T=42 uses five squarings and two compositions and matches every initial state',
    await fields(matrixFields), ['42', '5', '2', 'Λ^32 ⊙ Λ^8 ⊙ Λ^2', vector42, vector42, '8/8']);
  await choose('horizon', 64);
  equal('T=64 uses exactly six squarings and no composition and matches every initial state',
    await fields(matrixFields), ['64', '6', '0', 'Λ^64', vector64, vector64, '8/8']);
  await page.locator('#horizon').fill('1');
  const vector1 = '[3,6,1,5,2,7,4,5]';
  equal('Horizon slider reaches the one-step transition without multiplying by identity',
    await fields(matrixFields), ['1', '0', '0', 'Λ^1', vector1, vector1, '8/8']);
  equal('Horizon control announces current T and explains the closed domain', await fields(['horizonValue', 'matrixDomain']),
    ['T = 1', 'A closed set of at most 8 states must contain every allowed initial state.']);

  const oneStep = [3, 6, 1, 5, 2, 7, 4, 5];
  const incorrect = [];
  for (let t = 1; t <= 64; t++) {
    const direct = oneStep.map((_, start) => {
      let end = start;
      for (let n = 0; n < t; n++) end = oneStep[end];
      return end;
    });
    await page.locator('#horizon').fill(String(t));
    const [destinations, squares, products] = await fields(['matrixVector', 'squaringCount', 'composeCount']);
    const binary = t.toString(2);
    if (destinations !== JSON.stringify(direct) || +squares !== binary.length - 1 ||
        +products !== binary.split('1').length - 2) incorrect.push(t);
  }
  equal('All 64 horizons agree with independent iteration and binary multiplication counts', incorrect, []);

  await pick(PRESETS[3]);
  const verifyFields = ['serialOut', 'oqrOut', 'xorDiff', 'firstMismatch', 'counterexampleBits'];
  equal('Without the injected fault all three rounds agree', await fields(verifyFields),
    [cases[3][1], cases[3][1], ZERO, '—', '[]']);
  equal('Verifier keeps the three logical rounds and exact CSE count visible', await fields(['stepCount', 'counts']),
    ['192 -> 3', COUNTS]);
  await page.locator('#injectBug').click();
  equal('Dropping the negX mask exposes the exact wraparound at the output', await fields(verifyFields),
    [cases[3][1], '0xFE47FEE37EE7137E', '0x1036100000000000', '1', '[44, 49, 50, 52, 53, 60]']);
  equal('Register view marks the same lanes as the XOR', await page.locator('#registerPlane .diff').evaluateAll(bits => bits.map(bit => +bit.dataset.bit)),
    [44, 49, 50, 52, 53, 60]);
  await settle(page);
  const marked = await page.locator('#cv').evaluate(canvas => {
    // Decode the two output words by sampling the actual colour of each lane.
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    const top = document.querySelector('.hud-tl').offsetHeight + 28;
    const bottom = Math.max(43, document.querySelector('#legend').offsetHeight + 25);
    const y = Math.floor((top + 0.765 * (canvas.clientHeight - top - bottom)) * height / canvas.clientHeight);
    return [0, 1].map(side => {
      const bits = [];
      for (let i = 0; i < 64; i++) {
        const x = Math.floor(width * (0.5 * side + 0.02 + 0.46 * (i + 0.4) / 64));
        const [r, g, b, alpha] = ctx.getImageData(x, y, 1, 1).data;
        if (alpha > 150 && r > g + 100 && b > g + 60) bits.push(i);
      }
      return bits;
    });
  });
  equal('Both output ribbons mark exactly the six faulty bits on the canvas', marked,
    [[44, 49, 50, 52, 53, 60], [44, 49, 50, 52, 53, 60]]);
  await select('register', 0);
  const [instruction, wall, observed] = await fields(['ssaInstruction', 'wallStatus', 'selectedRegister']);
  equal('Verifier identifies the faulty shift and lets the user inspect r0',
    [instruction, wall, observed], ['r0 = negX: in << 1 (u64)', 'Removed 0x7777777777777777', 'r0 · 0x9A659AA24B040248']);
  await select('seed', 0);
  equal('Fault can be present without altering a seed that never crosses a boundary',
    await fields(verifyFields), [cases[0][1], cases[0][1], ZERO, '—', '[]']);
  await select('seed', 3);
  await page.locator('#injectBug').click();
  equal('Disabling bug clears the failure and restores the boundary guard', [
    await page.locator('#injectBug').getAttribute('aria-pressed'), ...await fields(['xorDiff', 'wallStatus']),
  ], ['false', ZERO, '0x7777777777777777']);
  await select('seed', 0);
  await select('register', 2);
  await page.locator('#rew').click();
  equal('Before a round runs the verifier labels the word as input', await fields(['selectedRegister', 'tau']),
    ['in · 0x0000000000000001', '0 / 3']);
  await page.locator('#step').click();
  equal('The first round reads the lower Y neighbor and moves bit 0 to bit 4',
    await fields(['selectedRegister', 'ssaInstruction', 'tau']),
    ['r2 · 0x0000000000000010', 'r2 = negY: (in & 0x0FFF0FFF0FFF0FFF) << 4', '1 / 3']);
  await select('register', 7);
  equal('The XOR register reads both the input and the shared wave', await fields(['selectedRegister', 'ssaInstruction']),
    ['r7 · 0x0000000000010013', 'r7 = in ^ r6']);

  await pick(PRESETS[4]);
  const dispatchFields = ['dispatchRoute', 'dispatchSerial', 'dispatchDepth', 'dispatchStripped'];
  equal('Default three-round stencil dispatch separates serial work from depth',
    await fields(dispatchFields), ['Spatial AOT', '192', '3', '189']);
  await page.locator('#workSize').fill('64');
  equal('Large stencil dispatch labels both counts and the common tile scale',
    await fields([...dispatchFields, 'laneB', 'dispatchScale']), [
      'Spatial AOT', '4096', '64', '4032', 'S → D · 4096 → 64',
      'Both rows use the same scale. Each tile represents up to 64 units.',
    ]);
  const dispatchCases = [
    ['1', ['Spatial AOT', '64', '1', '63']],
    ['2', ['Spatial AOT', '15', '7', '8']],
    ['3', ['Spatial AOT', '42', '6', '36']],
    ['4', ['Host path', '64', '64', '0']],
  ];
  for (const [kernel, expected] of dispatchCases) {
    await select('kernel', kernel);
    equal('Dispatch reports route and model counts for kernel ' + kernel, await fields(dispatchFields), expected);
  }
  await page.locator('#workSize').fill('7');
  equal('Seven dependent pointer loads stay on the host', await fields(dispatchFields), ['Host path', '7', '7', '0']);
  const [boundary] = await fields(['cvpBoundary']);
  check('General CVP states the conditional uniform P = NC boundary',
    boundary.includes('P-complete under logspace reductions') && boundary.includes('uniform polynomial-size, polylogarithmic-depth circuit family for CVP would imply P = NC'));
}

const titles = {
  zh: ['循环与 if/else 的空间提升', 'Posit[X] 三转二进位暂存', '单 u64 布尔超算子平方', '有界翻译验证', '混合内核派发'],
  en: ['Lift loops and if/else into space', 'Posit[X] 3-to-2 carry-save folding',
    'Boolean superoperator squaring in one u64', 'Bounded translation validation', 'Hybrid kernel dispatch'],
};
const stillFields = [
  ['stepCount', '192 -> 3'],
  ['foldedTotal', '2837 · 0x0000000000000B15'],
  ['matrixVector', '[5,4,6,7,1,5,2,7]'],
  ['xorDiff', ZERO],
  ['dispatchDepth', '3'],
];

async function bilingualChecks(lang) {
  await T.goto(BOOK, ID, '?lang=' + lang);
  equal(lang + ' opens the five registered cards in order', await page.locator('[data-preset]').evaluateAll(
    buttons => buttons.map(button => button.dataset.preset)), PRESETS);
  for (const [i, preset] of PRESETS.entries()) {
    await pick(preset);
    const active = await page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
    equal(lang + ' selects and translates ' + preset, [
      await page.locator('html').getAttribute('lang'), active, ...await fields(['stageTitle']),
    ], [lang === 'zh' ? 'zh-CN' : 'en', preset, titles[lang][i]]);
    await settle(page);
    await diagramCheck(page, i, lang + ' ' + preset);
    const strip = await painted(page, '#compilerPlot');
    check(lang + ' draws the strip for ' + preset, strip && strip.width > 0.45 && strip.height > 0.22, JSON.stringify(strip));
    const rows = page.locator('#readouts > div:visible');
    check(lang + ' shows a key result and at most six secondary values for ' + preset,
      await rows.count() <= 7 && await page.locator('#readouts .key dd').isVisible());

    const still = await openStill(T, BOOK, ID, preset, lang);
    try {
      await diagramCheck(still, i, lang + ' still ' + preset);
      const [field, expected] = stillFields[i];
      equal(lang + ' labelled still has the chapter witness for ' + preset,
        await fields([field], still), [expected]);
    } finally {
      await still.context().close();
    }
  }
  check('The lab is in standalone mode', await page.evaluate(() => !TRV.embed));
  equal('The standalone lab has exactly one #infoBtn', await page.locator('[id="infoBtn"]').count(), 1);
  equal('The theory button is in the sidebar evidence panel', await page.locator('aside.col.side #evidence #infoBtn').count(), 1);
  await page.locator('#infoBtn').click();
  const groups = await page.locator('#drawer [data-lean-gid]').evaluateAll(anchors =>
    anchors.map(anchor => [Boolean(anchor.closest('[data-axiom-free]')), anchor.dataset.leanGid]));
  const prose = readFileSync(new URL('../../' + lang + '/' + CHAPTER, import.meta.url), 'utf8');
  const citedGroups = [...prose.matchAll(/::: \{\.theorem .* lean="([^"]+)"/g)]
    .flatMap(([, list], index) => list.split(',').map(gid => [index === 0, gid]));
  equal(lang + ' evidence has all 22 chapter declarations in their 8/14 groups',
    [groups.length, groups.filter(([zero]) => zero).length, groups], [22, 8, citedGroups]);
  const anchor = page.locator('#drawer [data-lean-gid]').first();
  const commit = (await anchor.getAttribute('href')).match(/\/blob\/([a-f0-9]{40})\//)?.[1];
  const provenance = page.locator('#drawer .basis .' + lang).first();
  equal(lang + ' evidence exposes the same pinned commit as its frozen theorem', [
    await provenance.locator('[data-lock-commit]').textContent(), await provenance.isVisible(),
  ], [commit, true]);
  check(lang + ' axiom-free evidence names the official measurement and theorem scope',
    (await provenance.textContent()).includes(lang === 'zh' ? '官方 Lean 4 内核后端' : 'official Lean 4 kernel') &&
    (await provenance.textContent()).includes('declarations[gid].axioms = []') &&
    (await provenance.textContent()).includes(lang === 'zh' ? '仅覆盖相应冻结定理' : 'covers its linked frozen theorem'));
  const appState = () => page.locator('#app').evaluate(el => [el.inert, el.getAttribute('aria-hidden')]);
  equal(lang + ' makes the background inert and hidden', await appState(), [true, 'true']);
  check(lang + ' opens a centered modal dialog', await page.evaluate(() => {
    const sheet = document.querySelector('div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]');
    if (!sheet?.checkVisibility()) return false;
    const r = sheet.getBoundingClientRect();
    return Math.abs(r.left + r.right - innerWidth) <= 2 && Math.abs(r.top + r.bottom - innerHeight) <= 2;
  }));
  const focused = element => element.evaluate(el => document.activeElement === el);
  const close = page.locator('#drawer #closeInfo');
  check(lang + ' focuses Close on opening', await focused(close));
  await page.keyboard.press('Shift+Tab');
  check(lang + ' Shift+Tab wraps to the last visible drawer link', await focused(page.locator('#drawer a[href]:visible').last()));
  await page.keyboard.press('Tab');
  check(lang + ' Tab wraps back to Close', await focused(close));
  await page.keyboard.press('Escape');
  equal(lang + ' Escape closes the drawer and restores the app and opener focus',
    [await page.locator('#drawer').isHidden(), ...await appState(), await focused(page.locator('#infoBtn'))],
    [true, false, null, true]);

  const other = lang === 'zh' ? 'en' : 'zh';
  await choose('lang-set', other);
  equal(lang + ' can switch language on the active dispatch card', [
    ...await fields(['stageTitle']), await page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset'),
  ], [titles[other][4], PRESETS[4]]);
  equal('The root uses the shared screen colors', await page.evaluate(tokens => {
    const root = getComputedStyle(document.documentElement);
    const keys = ['void', 'stage', 'panel-solid', 'sheet', 'ink', 'dim', 'cyan', 'magenta', 'amber', 'ok', 'warn', 'violet', 'sigma'];
    return keys.filter(key => root.getPropertyValue('--tr-' + key).trim() !== tokens[key]);
  }, screen), []);
  equal('The lab has the required header, controls, stage and readouts', await page.evaluate(() => [
    '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.langs [data-lang-set="zh"] .zh',
    'aside.col.deck #presets', '#stage .scan', '#stage .vig', '#tour', 'aside.col.side dl.ro',
  ].filter(selector => !document.querySelector(selector))), []);
  equal('The stage has four corner brackets', await page.locator('#stage .bracket').count(), 4);
  check('The sidebar shows evidence', await page.locator('aside.col.side .lean:visible').count() > 0);
  equal('No palette, paper theme or expanded stage', await page.locator('#palette, .tr-paper, #stage.is-expanded').count(), 0);
  check('The sidebar exposes the evidence tiers and links also available in the theory sheet', await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    const links = [...document.querySelectorAll('.side #evidence [data-lean-gid]')];
    const sheet = document.querySelector('#drawer[hidden] .sheet[role="dialog"]');
    return new Set(ids).size === ids.length && links.length > 0 && links.every(a =>
      a.checkVisibility() && [...sheet.querySelectorAll('[data-lean-gid]')].some(b =>
        a.dataset.leanGid === b.dataset.leanGid && a.href === b.href)) &&
      ['num', 'model', 'argued', 'open'].every(tier => document.querySelector('#evidence .lean.' + tier)?.checkVisibility());
  }));

  const frame = await T.open(BOOK, ID, '?embed=1&lang=' + lang + '&preset=' + PRESETS[2],
    { viewport: { width: 334, height: 500 } });
  try {
    frame.setDefaultTimeout(5000);
    const active = () => frame.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
    const next = frame.locator('[data-tour="next"]');
    const toggle = frame.locator('#inspectBtn');
    check(lang + ' leaves space to scrub beside the extra button in the narrow figure',
      await frame.locator('.clock input').evaluate(input => input.clientWidth >= 80));
    const inspector = frame.locator('#inspector');
    const inputs = async (...ids) => {
      await toggle.click();
      equal(lang + ' cited ' + await active() + ' exposes its inputs',
        await Promise.all(ids.map(id => inspector.locator('#' + id).isVisible())), ids.map(() => true));
    };
    await frame.locator('[data-tour="prev"]').click();
    equal(lang + ' previous experiment returns from the cited matrix to the exact carry-save witness', [
      await active(), ...await fields(['carryR', 'carryQ', 'foldedTotal'], frame),
    ], [PRESETS[1], '2753 · 0x0000000000000AC1', '84 · 0x0000000000000054', '2837 · 0x0000000000000B15']);
    await inputs('sumSample');
    await toggle.click();
    await next.click();
    equal(lang + ' next experiment returns to the packed matrix witness', [
      await active(), ...await fields(['matrixVector'], frame),
    ], [PRESETS[2], '[5,4,6,7,1,5,2,7]']);
    await inputs('horizon', 'horizonQuick');
    await inspector.locator('[data-horizon="64"]').click();
    await settle(frame);
    equal(lang + ' cited matrix recomputes all eight endpoints at T=64',
      await fields(['horizonValue', 'matrixVector', 'squaringCount', 'composeCount'], frame),
      ['T = 64', '[5,1,2,7,4,5,6,7]', '6', '0']);
    await toggle.click();
    await next.click();
    await inputs('seed', 'bitIndex', 'toggleBit', 'injectBug', 'register');
    equal(lang + ' narrow cited card exposes the verifier inputs and readouts', [
      await toggle.getAttribute('aria-expanded'), await inspector.isVisible(), ...await fields(['xorDiff'], frame),
    ], ['true', true, ZERO]);
    await inspector.locator('#injectBug').click();
    await settle(frame);
    equal(lang + ' cited verifier shows all six differing bits after removing negX',
      await fields(['observedTick', 'xorDiff', 'counterexampleBits'], frame),
      ['6 / 64', '0x1036100000000000', '[44, 49, 50, 52, 53, 60]']);
    await inspector.locator('#injectBug').click();
    await settle(frame);
    equal(lang + ' cited verifier restores agreement when the mask returns',
      await fields(['observedTick', 'xorDiff', 'counterexampleBits'], frame), ['0 / 64', ZERO, '[]']);
    await frame.keyboard.press('Escape');
    equal(lang + ' Escape closes the cited card inspector and restores focus', [
      await inspector.isVisible(), await frame.locator(':focus').getAttribute('id'),
    ], [false, 'inspectBtn']);
    await next.click();
    await inputs('kernel', 'workSize');
    await toggle.click();
    await next.click();
    await inputs('seed', 'bitIndex', 'toggleBit');
  } finally {
    await frame.context().close();
  }
}

try {
  await stageFirstChecks(T, BOOK, ID, { solid: { preset: PRESETS[0] } });
  await T.goto(BOOK, ID, '?lang=en');
  await exactChecks();
  const replay = await page.locator('[data-preset="posit-carry-save"]').evaluate(card => {
    const canvas = document.getElementById('cv');
    const tween = TRV.kit.tween;
    // Deliver the midpoint before the browser gets a chance to advance the next frame.
    TRV.kit.tween = (ms, step, done) => {
      step(0.5);
      return tween(ms, step, done);
    };
    try { card.click(); } finally { TRV.kit.tween = tween; }
    const midway = Number(getComputedStyle(canvas).opacity);
    card.click();
    TRV.kit.flush();
    return [midway > 0 && midway < 1, getComputedStyle(canvas).opacity];
  });
  equal('Repeating a card during its fade restores full canvas opacity', replay, [true, '1']);
  for (const lang of ['zh', 'en']) await bilingualChecks(lang);
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no browser console, page, request or HTTP errors', T.errors, []);
  await T.finish();
}
