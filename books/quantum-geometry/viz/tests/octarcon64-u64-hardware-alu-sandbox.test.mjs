import { cjkLeftovers, solidPixels, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'octarcon64-u64-hardware-alu-sandbox';
const CARDS = [
  ["omegamask64-world-operator-bitboard", 6, "49 → 56", "0x834323138F8FFFFF"],
  ["kleinaddr64-ten-generation-throat-zoom", 7, "0x3555555555555555", "[63] = 0"],
  ["primeswar64-six-prime-single-cycle-alu", 5, "hit1 = true · hit2 = false", "12 → 130"],
  ["spinor64-overflow-free-vs-ieee754-f64", 9, "f64 0.0 · u64 1", "k = 54"],
  ["four-mode-u64-silicon-isomorphism-atlas", 3, "64 = 8 + 56 = 1 + 3 + 60 = 60 + 4 = 4 × 16", "mode D"]
];

const T = await session();
await stageFirstChecks(T, BOOK, ID, { solid: true });
const { check } = T;
const page = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
const state = () => page.evaluate(() => window.__ALU64__.state);
const pick = async index => {
  const [id, t] = CARDS[index];
  await page.locator('[data-preset="' + id + '"]').click();
  await page.locator('#now').fill(String(t));
  await settle(page);
};

check('the five cards are available in order', JSON.stringify(await page.locator('[data-preset]').evaluateAll(
  buttons => buttons.map(button => button.dataset.preset))) === JSON.stringify(CARDS.map(([id]) => id)));
const missingBadges = await page.locator('#basis .lean').evaluateAll(boxes =>
  ['num', 'argued', 'model', 'open'].filter(kind => !boxes.some(box => box.classList.contains(kind))));
check('the evidence panel distinguishes numerical, argued, model and open claims', missingBadges.length === 0, missingBadges.join(', '));
const shellRow = page.locator('#basis .lean').filter({
  has: page.locator('a[data-lean-gid="D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous"]')
});
const parityBit = /parity bit|奇偶位/i;
for (const [lang, shell, conclusion, modelParity] of [
  ['en', 'every rational point of the shell', 'discontinuous at every attainable reading, relative to the readings of the same shell', /\[63\] as the 360°\/720° parity/],
  ['zh', '每个有理壳点', '在每个可达读数处都不连续（相对于同一壳上的读数集合）', /\[63\] 读作 360°\/720° 奇偶/]
]) {
  const theorem = await shellRow.locator(`.${lang}`).textContent();
  const model = await page.locator(`#basis .lean.model .${lang}`).textContent();
  check(`inverse_discontinuous states the rational-shell conclusion without parity-bit claims (${lang})`,
    theorem.includes(shell) && theorem.includes(conclusion) && !parityBit.test(theorem), theorem);
  check(`the MODEL row documents bit [63] as the parity bit (${lang})`, modelParity.test(model), model);
}

for (const [index, [id, , key, detail]] of CARDS.entries()) {
  await pick(index);
  const actual = await page.locator('#roKey').textContent();
  const secondary = await page.locator('#roKeySub').textContent();
  check(id + ' shows its mathematical reading', (await state()).preset === id
    && actual.includes(key) && secondary.includes(detail), actual + secondary);
}

const data = await page.evaluate(() => {
  const p = window.__ALU64__;
  const singleBits = Array.from({ length: 64 }, (_, i) => p.pipeA(1n << BigInt(i))[6].w);
  return { masks: p.masks, singleBits, roles: ['A', 'B', 'C', 'D'].map(mode => p.roles(mode)), nan: p.anchors().nan };
});
const diag = Array.from({ length: 8 }, (_, i) => 1n << BigInt(9 * i)).reduce((a, b) => a | b);
check('the masks partition all 64 positions', BigInt(data.masks.GR) === diag
  && BigInt(data.masks.QM) === (((1n << 64n) - 1n) ^ diag));
check('three swaps transpose every individual bit', data.singleBits.every((word, i) =>
  BigInt(word) === 1n << BigInt(8 * (i % 8) + Math.floor(i / 8))));
const guard = Array.from({ length: 6 }, (_, i) => 1n << BigInt(10 * i + 9)).reduce((a, b) => a | b);
check('all six exponent lanes have guard bits', BigInt(data.masks.GUARD) === guard
  && data.roles.every(row => row.length === 64 && row.every(Boolean)));
check('the binary64 NaN count excludes the two infinities', BigInt(data.nan) === 2n * ((1n << 52n) - 1n));

const bit = index => page.locator(`#bitGrid [data-bit="${index}"]`);
const hudNote = () => page.locator('#hudSub').textContent();
await pick(1);
await bit(0).click();
await settle(page);
const editedB = await hudNote();
check('at Mode B cycle 7 the edited kWord2 has 20 in generation 8',
  !editedB.includes('all ten generations are 21') && editedB.includes('0x3555555555554555')
  && editedB.includes('generations 21, 21, 21, 21, 21, 21, 21, 20, 21, 21'), editedB);

await pick(2);
await bit(1).click();
await settle(page);
const editedC = await hudNote();
check('at Mode C cycle 5 the edited word borrows guard 9 because 2 does not divide 3',
  editedC.includes('guard 9 is borrowed') && editedC.includes('2 does not divide 3')
  && !editedC.includes('3 does not divide 3'), editedC);
await page.locator('#now').fill('6');
await settle(page);
const haltedC = await hudNote();
check('at Mode C cycle 6 the edited word halts at run(0 + extra) = 3',
  haltedC.includes('run(0 + extra) = 3'), haltedC);

const resetWord = page.locator('#resetWord');
await resetWord.click();
for (let index = 20; index <= 28; index++) await bit(index).click();
await page.locator('#now').fill('3');
await settle(page);
const overflowC = await state();
const overflowStep = await page.evaluate(word => window.__ALU64__.pipeC(word)[3], overflowC.words.C);
check('Mode C ADD 65 overflows the exponent lane for 5',
  overflowC.cC === 3 && overflowC.words.C === '0x000000001FF00402' && overflowStep.ov1 === true,
  `cycle=${overflowC.cC}, word=${overflowC.words.C}, overflow=${overflowStep.ov1}`);
const overflowHud = await hudNote();
check('the Mode C HUD distinguishes the overflow and wrapped register value 26 from the exact product',
  /overflow|溢出/i.test(overflowHud) && /wrapping the register to 26\b|回绕为 26/.test(overflowHud)
  && !overflowHud.includes('= 26;') && !/65\/6\s*=\s*26\b/.test(overflowHud), overflowHud);
const overflowReadout = await page.locator('#roC').textContent();
check('the Mode C readout marks 26 as wrapped', /\b26\s*\((wrapped|回绕)/.test(overflowReadout), overflowReadout);
await resetWord.click();

await pick(3);
await page.locator('#now').fill('0');
await bit(48).click();
await bit(63).click();
await settle(page);
const editedD = await state();
const spinor = await page.evaluate(({ g, words }) => window.__ALU64__.pipeD(g, words.D), editedD);
const spinorNote = await hudNote();
check('at Mode D generation 0 the edited spinor fits at the signed i16 lower bound',
  editedD.g === 0 && spinor.fits === true && spinor.Ag[0] === -32768
  && spinorNote.includes('[−32768 :') && !spinorNote.includes('Beyond i16'), spinorNote);

await pick(3);
const far = (await state()).far;
check('at 2^54, the floating-point step is lost and the integer step is one',
  far.k === 54 && far.f64 === (2 ** 54 + 1) - 2 ** 54 && BigInt(far.exact) === 1n);
await page.locator('#modeChips [data-mode="B"]').click();
await settle(page);
check('the register mode control switches to KleinAddr64', (await state()).mode === 'B');

const lens = page.locator('#lens');
const previousLens = await lens.getAttribute('aria-pressed');
await lens.click();
await settle(page);
check('the lens button toggles its pressed state', await lens.getAttribute('aria-pressed') !== previousLens);
await page.locator('[data-cam="above"]').click();
await settle(page);
check('the camera control applies the above view', (await state()).cam === 'above');
const ink = (await solidPixels(page))?.share;
check('the stage canvas draws after the controls change', ink > 0.001, String(ink));

const desktop = { width: 1280, height: 800 };
const compact = { width: 390, height: 800 };
const presetNote = page.locator('#presetNote');
const defaultWordB = '0x3555555555555555';
const editedWordB = '0x3555555555554555';
const editedGenerations = '21, 21, 21, 21, 21, 21, 21, 20, 21, 21';
for (const [lang, copy] of Object.entries({
  en: {
    free: 'Free play:', all21: 'all ten generations are 21', generations: 'generations',
    defaultDivisor: '3 does not divide 130', editedDivisor: '2 does not divide 3',
    defaultGuard: 'guard 19', editedGuard: 'guard 9',
    compactB: 'After two throat zooms:', longC: 'Six lanes in cyan and ink', compactC: 'caught in one cycle'
  },
  zh: {
    free: '自由探索：', all21: '十代都是 21', generations: '十代为',
    defaultDivisor: '3 ∤ 130', editedDivisor: '2 ∤ 3',
    defaultGuard: '守卫 19', editedGuard: '守卫 9',
    compactB: '两次喉道变焦后：', longC: '青与墨相间的六条车道', compactC: '一拍抓到'
  }
})) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  for (const [viewport, layout, variantB, variantC] of [
    [desktop, 'long', 'kWord0 =', copy.longC],
    [compact, 'fig', copy.compactB, copy.compactC]
  ]) {
    await page.setViewportSize(viewport);
    const context = `${lang}, ${viewport.width} × ${viewport.height}, ${layout}`;

    await pick(1);
    const defaultB = await presetNote.textContent();
    check(`Q14-1: Mode B cycle 7 default preset note (${context})`,
      defaultB.includes(variantB) && defaultB.includes(defaultWordB) && defaultB.includes(copy.all21), defaultB);
    await bit(0).click();
    await settle(page);
    const noteB = await presetNote.textContent();
    check(`Q14-1: Mode B cycle 7 edited preset note (${context})`,
      noteB.startsWith(copy.free) && noteB.includes(variantB) && noteB.includes(editedWordB)
      && noteB.includes(`${copy.generations} ${editedGenerations}`)
      && !noteB.includes(copy.all21) && !noteB.includes(defaultWordB), noteB);

    await pick(2);
    const defaultC = await presetNote.textContent();
    check(`Q14-1: Mode C cycle 5 default preset note (${context})`,
      defaultC.includes(variantC) && defaultC.includes(copy.defaultDivisor) && defaultC.includes(copy.defaultGuard), defaultC);
    await bit(1).click();
    await settle(page);
    const noteC = await presetNote.textContent();
    check(`Q14-1: Mode C cycle 5 edited preset note (${context})`,
      noteC.startsWith(copy.free) && noteC.includes(variantC) && noteC.includes(copy.editedDivisor)
      && noteC.includes(copy.editedGuard) && noteC.includes('hit1')
      && !noteC.includes('130') && !noteC.includes(copy.defaultGuard), noteC);

    await pick(2);
    await bit(11).click();
    for (let index = 20; index <= 28; index++) await bit(index).click();
    await page.locator('#now').fill('6');
    await settle(page);
    const wrappedTwoStep = await presetNote.textContent();
    const exactFirst = '2²·3³·5⁵¹¹ · 65/6 = 2·3²·5⁵¹²·13';
    const wrappedFirst = lang === 'zh' ? '9 位车道回绕为 234' : '9-bit lane wraps to 234';
    const secondInput = lang === 'zh' ? '再由 234 算 234 · 65/6 = 2535' : 'then from 234, 234 · 65/6 = 2535';
    check(`Q15-1: Mode C wrapped two-step preset note (${context})`,
      wrappedTwoStep.startsWith(copy.free)
      && wrappedTwoStep.includes(exactFirst)
      && wrappedTwoStep.includes(wrappedFirst)
      && wrappedTwoStep.includes(secondInput)
      && !wrappedTwoStep.includes('2·3²·5⁵¹²·13 → 2535'), wrappedTwoStep);
  }
}
await page.setViewportSize(desktop);
await page.locator('[data-lang-set="en"]').click();
await settle(page);
const leftovers = await cjkLeftovers(page);
check('English controls and readouts have no CJK leakage', leftovers.length === 0, leftovers.join(' | '));

await page.context().close();
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
