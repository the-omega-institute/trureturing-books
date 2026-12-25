import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { openStill, playsAfter, session, solidPixels, stageFirstChecks, settle } from '../../../../tools/node/viz-testkit.mjs';

const { screen } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const BOOK = 'quantum-geometry';
const ID = 'ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox';
const PRESETS = ['cons-vs-ortho64', 'klein-meta-eval', 'chirality-cross', 'let-posit-frame', 'multiscale-wavelet'];
const T = await session();
const { page, check } = T;
page.setDefaultTimeout(5000);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const readouts = () => page.locator('#readouts dd').allTextContents();
const activePreset = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');

async function exactPresetChecks() {
  await choose('preset', PRESETS[0]);
  await page.locator('#reset').click();
  equal('cons and OrthoLisp-64 both evaluate the bounded expression to four', await readouts(), [
    'cons = 4 · OrthoLisp-64 = 4',
    '16 ConsCells · 256 Bytes before headers · 16 full-traversal cell visits',
    '0x000307A201B2059C\n13 × 4 + 3 × 4 = 52 + 12 = 64 bits\n8 Bytes · 0 pointer dereferences',
    '32 : 1',
    'Evaluation allocates 0 heap objects, so it needs no heap reclamation.',
    'Ready',
    '((7 & 4) | ((7 ^ 7) & 3)) & 7 = 4',
  ]);

  await choose('preset', PRESETS[1]);
  equal('META_EVAL synthesizes CROSS from the exact word', (await readouts()).slice(0, 6), [
    'CROSS · 1 ×_B 2 = 4', '0x000000220190001F', '0xF · META_EVAL', '{0, 1, 2, 3, 5}',
    '(xor 1 2) → 3', 'quote(0xB) = 3\nunquote(3) = 0xB',
  ]);
  await page.locator('#synthesis').selectOption('xor');
  equal('META_EVAL synthesizes XOR from raw data one', (await readouts()).slice(0, 5), [
    'XOR · 1 ⊕ 2 = 3', '0x000000210090001F', '0xF · META_EVAL', '{0, 1, 2, 3, 5}', '(xor 0 1) → 1',
  ]);
  await page.locator('#quoteToggle').click();
  equal('quote toggle clears bit three in the displayed equation', [
    await page.locator('#quoteToggle').getAttribute('aria-pressed'),
    await page.locator('#equation mi').textContent(),
    await page.locator('#equation [data-value]').allTextContents(),
  ], ['true', 'quote', ['0x9', '0x9', '1']]);
  await page.locator('#synthesis').selectOption('and');
  equal('META_EVAL synthesizes AND and resets the quote inspector', [
    ...(await readouts()).slice(0, 2), await page.locator('#quoteToggle').getAttribute('aria-pressed'),
  ], ['AND · 1 & 2 = 0', '0x0000002207A0001F', 'false']);
  await page.locator('#synthesis').selectOption('reject');
  await page.locator('#timeline').fill('1');
  equal('META_EVAL rejects envX eight before evaluating the other operands', (await readouts()).slice(0, 6), [
    'Rejected · raw code 8', '0x0080000000E0000F', '0xF · META_EVAL', '{0, 1, 2, 3, 5}', 'ENV_X → envX = 8', 'Stops immediately after Y. X and Z are skipped.',
  ]);
  equal('the rejected trace stops at the first step', [
    await page.locator('#timeline').getAttribute('max'),
    await page.locator('#stagePhase').textContent(),
    await page.locator('#quoteToggle').isDisabled(),
  ], ['1', 'Reject immediately after reading Y', true]);

  await choose('preset', PRESETS[2]);
  equal('Boolean cross-product chirality uses the two cited words', (await readouts()).slice(0, 4), [
    '0 / 2', '0x00000020000101BB', '0x000201B00000001B', 'subX: 0x101B → 0\nsubZ: 0x201B → 4',
  ]);
  await page.locator('#basisA').selectOption('2');
  equal('identical basis vectors yield zero in both parenthesizations', (await readouts())[0], '0 / 0');
  await page.locator('#basisB').selectOption('4');
  equal('basis controls recompute the chirality readout', (await readouts()).slice(0, 3), [
    '0 / 4', '0x00000040000202BB', '0x000402B00000002B',
  ]);

  await choose('preset', PRESETS[3]);
  await page.locator('#reset').click();
  equal('LET_POSIT binds sequentially and returns six', (await readouts()).slice(0, 4), [
    '6', '0x000298C1089201BE', '0xE · LET_POSIT', '0x000298C1089201BE',
  ]);
  for (const [step, word, frame] of [
    ['1', '0x004298C1089201BE', '4 | 0 | 0'],
    ['2', '0x054298C1089201BE', '4 | 5 | 0'],
    ['3', '0x000298C1089201BE', '0 | 0 | 0'],
  ]) {
    await page.locator('#timeline').fill(step);
    equal('LET_POSIT frame at step ' + step, (await readouts()).slice(3, 5), [word, frame]);
  }

  await choose('preset', PRESETS[4]);
  await page.locator('#reset').click();
  equal('ChairTile64 card declares its proposed array and open boundary', await readouts(), [
    'ChairTile64 / ChairAddr64 · 4 × 8 B = 32 B', '0 → +0 B', '0x00020A9709A1089C',
    '(1, 2, 3) → 2250', 'Cross-word operand binding, cross-word evaluation and full algebraic AST encoding',
  ]);
  await page.locator('#timeline').fill('3');
  equal('timeline selects the fourth proposed array slot', (await readouts()).slice(1, 3), ['3 → +24 B', '0x0000004000000019']);
}

async function dispatchChecks() {
  const records = await page.evaluate(async () => {
    const { evaluate } = await import(new URL('main.js', location.href));
    function run(word) {
      try { return String(evaluate(word).result); }
      catch (error) { return error.message; }
    }
    // ENV_X supplies the raw code. Both outer operands are literal 2.
    const table = Array.from({ length: 16 }, (_, raw) => run(0x0000002000E0002Fn | (BigInt(raw) << 52n)));
    return {
      table,
      // Two ID operations return the quoted X leaf. Codes 8–10 instead read the frame.
      quotedLeaves: [0xB88n, 0xC88n, 0xD88n, 0xE88n, 0xF88n].map(run),
      rejectedBeforeX: run(0x0080000000E000FFn),
      middleError: run(0x0000000000F0000Fn),
      ignoredMiddleError: run(0x0000000000F00001n),
      ignoredIdError: run(0x000000F000F00028n),
      dynamicIdChecksZ: run(0x000000F00000002Fn),
      fourBitFrame: run(0x008000E000E000EEn),
      fourBitEq: run(0x00A00020005000EFn),
    };
  });
  equal('quoted leaves clear only the high bit of each opcode', records.quotedLeaves, ['3', '4', '5', '6', '7']);
  equal('META_EVAL dispatches only the five allowed raw nibble values', records.table, [
    '2', '0', '2', '0', 'META_EVAL rejects raw data code 0x4', '7',
    ...['6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'].map(code => 'META_EVAL rejects raw data code 0x' + code),
  ]);
  equal('the evaluator handles ignored operands, error precedence and the four-bit frame', [
    records.rejectedBeforeX, records.middleError, records.ignoredMiddleError, records.ignoredIdError,
    records.dynamicIdChecksZ, records.fourBitFrame, records.fourBitEq,
  ], [
    'META_EVAL rejects raw data code 0x8', 'META_EVAL is only valid at the root', '1', '2',
    'META_EVAL is only valid at the root', '8', '0',
  ]);
}

async function ribbonInputChecks() {
  await choose('preset', PRESETS[0]);
  const seek = t => page.evaluate(t => window.__VIZ_API__.setTime(t), t);
  await seek(1);
  const fields = page.locator('#ribbon button');
  const keyTarget = fields.nth(6);
  await keyTarget.focus();
  await page.keyboard.down('Space');
  await seek(2);
  await page.keyboard.up('Space');
  equal('keyboard focus and Space activation survive a heap visit', [
    await keyTarget.evaluate(el => el === document.activeElement),
    await keyTarget.getAttribute('aria-pressed'), await page.locator('#timeline').inputValue(),
  ], [true, 'true', '2']);

  const pointerTarget = fields.nth(9);
  const originalField = await pointerTarget.elementHandle();
  const { x, y, width } = await pointerTarget.boundingBox();
  await page.mouse.move(x + width / 8, y + 7);
  await page.mouse.down();
  await seek(3);
  await page.mouse.up();
  equal('a click spanning a heap visit keeps the bit and selects its field', [
    await pointerTarget.evaluate((el, before) => el === before, originalField),
    await pointerTarget.getAttribute('aria-pressed'), await keyTarget.getAttribute('aria-pressed'),
    await page.locator('#timeline').inputValue(),
  ], [true, 'true', 'false', '3']);
  await originalField.dispose();
}

async function geometryChecks() {
  const seek = async t => {
    await page.evaluate(t => window.__VIZ_API__.setTime(t), t);
    await settle(page);
  };
  const inspect = () => page.evaluate(() => {
    const sc = window.TRV.solids[0];
    const calls = [];
    const originals = {};
    for (const name of ['arrow', 'poly', 'tube', 'surface', 'bead']) {
      originals[name] = sc[name];
      sc[name] = (...args) => {
        calls.push([name, ...args]);
        return originals[name](...args);
      };
    }
    try { window.__VIZ_API__.renderNow(); }
    finally { Object.assign(sc, originals); }
    const get = name => calls.filter(([kind]) => kind === name);
    const canvas = document.querySelector('#wordBits');
    const ctx = canvas.getContext('2d');
    // A zero is a translucent fill. A transparent gap is never a bit.
    const row = ctx.getImageData(0, Math.floor(canvas.height / 2), canvas.width, 1).data;
    const cells = [];
    for (let bit = 0; bit < 64; bit++) {
      const left = Math.ceil((bit + 0.2) * canvas.width / 64);
      const right = Math.floor((bit + 0.6) * canvas.width / 64);
      const alpha = [];
      for (let x = left; x < right; x++) alpha.push(row[4 * x + 3]);
      if (alpha.length && alpha.every(a => a > 0)) cells.push(Math.min(...alpha));
    }
    const bitWord = cells.length === 64
      ? BigInt('0b' + cells.reverse().map(a => Number(a > 150)).join('')).toString(16).padStart(16, '0')
      : null;
    const arrows = get('arrow').map(([, a, b]) => ({
      origin: a, direction: b.map((x, i) => x - a[i]),
      visible: [0.25, 0.5, 0.75, 1].every(t => !sc.occluded(a.map((x, i) => x + t * (b[i] - x)))),
    }));
    const nodes = get('bead').map(([, p, s]) => [s.key, s.r, p]);
    const band = get('surface').find(([, key]) => key === 'klein');
    let reversed = false;
    if (band) {
      const [, , f, { u: [a, b] }] = band;
      const dist = (x, y) => Math.hypot(...x.map((v, i) => v - y[i]));
      reversed = dist(f(a, 1), f(a, -1)) > .01 && [-1, 1].every(v => dist(f(a, v), f(b, -v)) < 1e-7);
    }
    return {
      bitWord, painted: cells.length, arrows, nodes, reversed,
      pillars: document.querySelectorAll('.pillar:not([hidden])').length,
      edges: get('tube').map(([, key]) => key),
      crystal: get('poly').some(([, key, mesh]) => key === 'crystal' && mesh.faces.length === 8),
      tags: [...document.querySelectorAll('.tag:not([hidden])')].map(el => el.textContent),
    };
  });

  await choose('preset', PRESETS[0]);
  await seek(16);
  const packed = await inspect();
  equal('All 64 bit cells have visible fill, including zero bits', packed.painted, 64);
  equal('The painted register includes 12 frame bits', [packed.bitWord, packed.pillars], ['000307a201b2059c', 3]);
  equal('one root, three branches and nine leaves share the stage with all non-null heap links',
    [new Set(packed.nodes.map(([key]) => key)).size, packed.edges.filter(k => k.startsWith('branch-')).length,
      packed.edges.filter(k => k.startsWith('leaf-')).length, packed.edges.filter(k => k.startsWith('ptr-')).length],
    [13, 3, 9, 15]);
  await page.locator('#ribbon button').nth(6).click();
  const chosen = await inspect();
  equal('selecting field six enlarges only its matching leaf',
    chosen.nodes.filter(([, r], i) => r > packed.nodes[i][1]).map(([key]) => key), ['ast-6']);
  await seek(1.25);
  const chase = async () => (await inspect()).nodes.find(([key]) => key === 'chase')?.[2];
  const start = await chase();
  await seek(1.75);
  const end = await chase();
  check('the pointer moves between integer heap visits', start && end && !isDeepStrictEqual(start, end));

  await choose('preset', PRESETS[1]);
  await page.locator('#synthesis').selectOption('cross');
  await seek(1);
  const data = await inspect();
  await seek(2);
  const code = await inspect();
  check('the cut of the half-twist reverses its two edges, with a data crystal and one moving bit',
    data.reversed && data.crystal && data.tags.includes('0011') && code.tags.includes('1011')
    && !isDeepStrictEqual(data.nodes, code.nodes));
  await page.locator('#quoteToggle').click();
  await seek(2);
  check('quote reverses the same bit', (await inspect()).tags.includes('0011'));

  await choose('preset', PRESETS[2]);
  await page.locator('#basisA').selectOption('1');
  await page.locator('#basisB').selectOption('2');
  await seek(2);
  const cross = await inspect();
  equal('both parenthesizations reduce on the stage',
    cross.tags.filter(t => t.includes(' × ')), ['eₓ × eₓ = 0', 'eₓ × e𝓏 = eᵧ']);
  equal('each vector diagram has three visible arrows with a matching five-node tree',
    [cross.arrows.length, cross.arrows.filter(a => a.visible).length, cross.nodes.length], [6, 6, 10]);
  for (const i of [0, 3]) {
    const triad = cross.arrows.slice(i, i + 3);
    check('the projected vectors start at a shared point and are orthogonal in world space ' + i,
      triad.length === 3 && triad.every(({ origin, direction: v }, j) =>
        isDeepStrictEqual(origin, triad[0].origin) && Math.hypot(...v) > .01 &&
        triad.slice(j + 1).every(({ direction: w }) => Math.abs(v.reduce((s, x, k) => s + x * w[k], 0)) < 1e-8)));
  }
  // For distinct basis vectors, the first product uses the remaining
  // coordinate. The second recovers b because the sign vanishes in F₂.
  for (const a of [1, 2, 4]) {
    for (const b of [1, 2, 4]) {
      await page.locator('#basisA').selectOption(String(a));
      await page.locator('#basisB').selectOption(String(b));
      await seek(2);
      const inner = a === b ? 0 : 7 - a - b;
      const expected = a === b ? 0 : b;
      const rows = await readouts();
      equal('basis ' + a + ', ' + b + ' reduces using the remaining coordinate',
        [rows[0], rows[3].split(' → ').at(-1)], ['0 / ' + expected, String(inner)]);
    }
  }

  await choose('preset', PRESETS[3]);
  for (const [t, frame] of ['000', '004', '054', '000'].entries()) {
    await seek(t);
    equal('only the frame bits change at step ' + t, (await inspect()).bitWord, frame + '298c1089201be');
  }
}

async function interactionChecks(lang) {
  await T.goto(BOOK, ID, '?lang=' + lang);
  await settle(page);
  equal(lang + ' opens in the requested language with five cards', [
    await page.locator('html').getAttribute('lang'), await page.locator('[data-preset]').count(), await activePreset(),
  ], [lang === 'zh' ? 'zh-CN' : 'en', 5, PRESETS[0]]);
  for (const preset of PRESETS) {
    await choose('preset', preset);
    await settle(page);
    equal(lang + ' selects ' + preset, await activePreset(), preset);
    equal(lang + ' shows one key and at most six other readings on ' + preset,
      [await page.locator('#readouts .key').count(), (await readouts()).length <= 7], [1, true]);
    const pixels = await solidPixels(page);
    check(lang + ' renders solid pixels for ' + preset, pixels && pixels.share > 0.01 && pixels.spread > 0.01, JSON.stringify(pixels));
  }
  await choose('preset', PRESETS[0]);
  const target = lang === 'zh' ? 'en' : 'zh';
  await choose('lang-set', target);
  equal(lang + ' switches language in place', [
    await page.locator('html').getAttribute('lang'), await activePreset(), await page.locator('#stageTitle').textContent(),
  ], [target === 'zh' ? 'zh-CN' : 'en', PRESETS[0], target === 'zh'
    ? '堆链表与单字树 · 256 B / 8 B' : 'Heap vs. register · 256 B / 8 B']);
  await choose('lang-set', lang);
  await page.locator('#step').click();
  check(lang + ' step advances the timeline', Number(await page.locator('#timeline').inputValue()) > 0);
  await page.locator('#reset').click();
  equal(lang + ' reset returns to zero', await page.locator('#timeline').inputValue(), '0');
  check(lang + ' play advances the clock', await playsAfter(page, () => page.locator('#play').click()));
  await page.locator('#reset').click();
  const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
  const initial = await camera();
  await page.evaluate(() => TRV.solids[0].view([1.4, 0.6, 1.3], 0));
  await settle(page);
  check(lang + ' rotates the camera', !isDeepStrictEqual(await camera(), initial));
  await page.locator('#resetView').press('Space');
  await settle(page);
  const restored = await camera();
  check(lang + ' resets the camera with the keyboard while keeping time at zero',
    Object.keys(initial).every(axis => Math.abs(restored[axis] - initial[axis]) < 1e-10) &&
    await page.locator('#timeline').inputValue() === '0', JSON.stringify(restored));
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
  check('The lab is in standalone mode', await page.evaluate(() => !TRV.embed));
  equal('The standalone lab has exactly one #infoBtn', await page.locator('[id="infoBtn"]').count(), 1);
  equal('The theory button is in the sidebar evidence panel', await page.locator('aside.col.side #evidence #infoBtn').count(), 1);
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
  await page.locator('#infoBtn').click();
  const drawer = page.locator('#drawer');
  const gids = await drawer.locator('[data-lean-gid]').evaluateAll(links => links.map(link => link.dataset.leanGid));
  equal(lang + ' drawer exposes 22 distinct Lean declarations in two groups', [
    await drawer.isVisible(), gids.length, new Set(gids).size,
    await drawer.locator('[data-axiom-free]').count(), await drawer.locator('.open .ok').textContent(),
  ], [true, 22, 22, 8, 'OPEN']);
  check(lang + ' drawer names the pinned commit and axiom measurement',
    /^[0-9a-f]{40}$/.test(await drawer.locator('#lockCommit').textContent()) && (await drawer.textContent()).includes('declarations[gid].axioms = []'));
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
}

async function citedFigureChecks() {
  await page.setViewportSize({ width: 320, height: 500 });
  for (const lang of ['en', 'zh']) {
    await T.goto(BOOK, ID, '?embed=1&preset=klein-meta-eval&lang=' + lang);
    await settle(page);
    const evidence = page.getByRole('button', { name: lang === 'zh' ? '理论接口' : 'Theory interface', exact: true });
    const drawer = page.locator('#drawer');
    const formula = page.locator('#equation:visible [data-value]');
    check(lang + ' leaves space to scrub beside the extra button in the narrow figure',
      await page.locator('.clock input').evaluate(input => input.clientWidth >= 80));
    equal(lang + ' cited META_EVAL shows the example alongside one evidence button',
      [await formula.allTextContents(), await evidence.count()], [['3', '3', '0xB'], 1]);
    await evidence.click();
    check(lang + ' the embedded evidence button opens the chapter drawer',
      await drawer.isVisible() && await drawer.locator('.model').isVisible());
    await page.locator('#closeInfo').click();
    equal(lang + ' closing evidence restores the visible example',
      [await drawer.isVisible(), await formula.allTextContents()], [false, ['3', '3', '0xB']]);
    await page.locator('[data-tour="next"]').click();
    await settle(page);
    const note = page.locator('#tour .tour-note');
    check(lang + ' the full cross-product explanation fits the narrow chapter figure',
      await note.evaluate(el => el.clientHeight > 0 && el.scrollHeight <= el.clientHeight + 1));
    equal(lang + ' the right tree returns the final axis after its inner product',
      [await note.innerText(), await formula.allTextContents(), await evidence.isVisible()],
      [lang === 'zh' ? '左树为零。右树同轴得零，异轴先得第三轴，再得末轴。'
        : 'Left gives 0. Right gives 0 for equal axes, else third axis → last axis.',
      ['1', '1', '2', '0', '1', '1', '2', '2'], true]);
  }
}

async function stillChecks() {
  const shots = [
    [PRESETS[0], ['7', '4', '3', '4'], 'cons = 4 · OrthoLisp-64 = 4'],
    [PRESETS[1], ['3', '3', '0xB'], 'CROSS · 1 ×_B 2 = 4'],
    [PRESETS[2], ['1', '1', '2', '0', '1', '1', '2', '2'], '0 / 2'],
    [PRESETS[3], ['0', '0', '0', '4', '5', '2', '6'], '6'],
    [PRESETS[4], ['1', '2', '3', '2250'], 'ChairTile64 / ChairAddr64 · 4 × 8 B = 32 B'],
  ];
  for (const lang of ['zh', 'en']) {
    for (const [preset, values, result] of shots) {
      const still = await openStill(T, BOOK, ID, preset, lang);
      equal(lang + ' still shows the cited values for ' + preset,
        await still.locator('#equation:visible [data-value]').allTextContents(), values);
      equal(lang + ' still preserves the cited readout for ' + preset,
        await still.locator('#readouts dd').first().textContent(), result);
      await still.context().close();
    }
  }
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await exactPresetChecks();
  await dispatchChecks();
  await ribbonInputChecks();
  await geometryChecks();
  if (T.results.every((result) => result.ok)) {
    await stillChecks();
    await stageFirstChecks(T, BOOK, ID, { solid: true });
    for (const lang of ['zh', 'en']) await interactionChecks(lang);
    await citedFigureChecks();
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no browser console, page, request or HTTP errors', T.errors, []);
  await T.finish();
}
