import { isDeepStrictEqual } from 'node:util';
import { openStill, playsAfter, session, solidPixels, stageFirstChecks, settle } from '../../../../tools/node/viz-testkit.mjs';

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
  equal('cons and OrthoLisp-64 both evaluate the bounded expression to four', await readouts(), [
    'cons = 4 · OrthoLisp-64 = 4',
    '16 ConsCells · 256 Bytes before headers · 16 full-traversal cell visits',
    '0x000307A201B2059C\n13 × 4 + 3 × 4 = 52 + 12 = 64 bits\n8 Bytes · 0 pointer dereferences',
    '32 : 1',
    'Evaluation allocates 0 heap objects, so it needs no heap reclamation.',
    'Early LISP (McCarthy 1960) uses S-expressions. CAR and CDR take their names from IBM 704 bitfields.\nLater Scheme (Steele & Sussman 1975/1976) uses lexical scope. The let* form binds sequentially.',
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
      rejectedBeforeX: run(0x0080000000E000FFn),
      middleError: run(0x0000000000F0000Fn),
      ignoredMiddleError: run(0x0000000000F00001n),
      ignoredIdError: run(0x000000F000F00028n),
      dynamicIdChecksZ: run(0x000000F00000002Fn),
      fourBitFrame: run(0x008000E000E000EEn),
      fourBitEq: run(0x00A00020005000EFn),
    };
  });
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

async function interactionChecks(lang) {
  await T.goto(BOOK, ID, '?lang=' + lang);
  await settle(page, 250);
  equal(lang + ' opens in the requested language with five cards', [
    await page.locator('html').getAttribute('lang'), await page.locator('[data-preset]').count(), await activePreset(),
  ], [lang === 'zh' ? 'zh-CN' : 'en', 5, PRESETS[0]]);
  for (const preset of PRESETS) {
    await choose('preset', preset);
    equal(lang + ' selects ' + preset, await activePreset(), preset);
    const pixels = await solidPixels(page);
    check(lang + ' renders solid pixels for ' + preset, pixels && pixels.share > 0.01 && pixels.spread > 0.01, JSON.stringify(pixels));
  }
  await choose('preset', PRESETS[0]);
  const target = lang === 'zh' ? 'en' : 'zh';
  await choose('lang-set', target);
  equal(lang + ' switches language in place', [
    await page.locator('html').getAttribute('lang'), await activePreset(), await page.locator('#stageTitle').textContent(),
  ], [target === 'zh' ? 'zh-CN' : 'en', PRESETS[0], target === 'zh'
    ? '遍历填充链表，归约驻留字' : 'Traverse padded lists and reduce a resident word']);
  await choose('lang-set', lang);
  await page.locator('#step').click();
  check(lang + ' step advances the timeline', Number(await page.locator('#timeline').inputValue()) > 0);
  await page.locator('#reset').click();
  equal(lang + ' reset returns to zero', await page.locator('#timeline').inputValue(), '0');
  check(lang + ' play advances the clock', await playsAfter(page, () => page.locator('#play').click()));
  await page.locator('#reset').click();
  await page.locator('#stageHandle').click();
  equal(lang + ' expands the stage', await page.locator('#stageHandle').getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  equal(lang + ' Escape collapses the stage', await page.locator('#stageHandle').getAttribute('aria-expanded'), 'false');
  await page.locator('#stageHandle').focus();
  await page.keyboard.press('Space');
  equal(lang + ' Space activates the focused stage button', await page.locator('#stageHandle').getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  await page.locator('#infoBtn').click();
  const drawer = page.locator('#drawer');
  const gids = await drawer.locator('[data-lean-gid]').evaluateAll(links => links.map(link => link.dataset.leanGid));
  equal(lang + ' drawer exposes 22 distinct Lean declarations in two groups', [
    await drawer.isVisible(), gids.length, new Set(gids).size,
    await drawer.locator('[data-axiom-free]').count(), await drawer.locator('.open .ok').textContent(),
  ], [true, 22, 22, 8, 'OPEN']);
  check(lang + ' drawer names the pinned commit and axiom measurement',
    /^[0-9a-f]{40}$/.test(await drawer.locator('#lockCommit').textContent()) && (await drawer.textContent()).includes('declarations[gid].axioms = []'));
  await page.keyboard.press('Escape');
  equal(lang + ' Escape closes the evidence drawer', await page.locator('#drawer').isVisible(), false);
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
  if (T.results.every((result) => result.ok)) {
    await stillChecks();
    await stageFirstChecks(T, BOOK, ID, { solid: true });
    for (const lang of ['zh', 'en']) await interactionChecks(lang);
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no browser console, page, request or HTTP errors', T.errors, []);
  await T.finish();
}
