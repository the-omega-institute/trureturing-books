import { readFile } from 'node:fs/promises';
import { cjkLeftovers, solidPixels, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'octarcon-transformer-foveated-attention-sandbox';
const CARDS = [
  ["cayley-outlier-immunity-vs-layernorm", 1, "1", "(1 + a²)²"],
  ["halting-rational-attention-vs-sink", 1, "1/8", "7/8"],
  ["nonabelian-prime-rotor-word-order", 1, "+1 · −1", "(1, 1, 1, −1)"],
  ["foveated-kv-tree-vs-quadratic-cache", 1, "631", "1,152,921,504,606,846,976"],
  ["boson-fermion-heads-and-u64-determinism", 0.5, "360.0°", "= 0"]
];

const T = await session();
await stageFirstChecks(T, BOOK, ID, { solid: true });
const { check } = T;
const source = await readFile(new URL(`../${ID}/main.js`, import.meta.url), 'utf8');
const cayleySubline = source.match(/function subline\(m\)\s*\{\s*if \(m\.kind === 0\) \{([\s\S]*?)\n    \}/)?.[1] ?? '';
check('the Cayley subline uses the shared flatSqValue and flatSqRel formatters',
  /\bflatSqValue\(m\)/.test(cayleySubline) && /\bflatSqRel\(m\)/.test(cayleySubline), cayleySubline);
const page = await T.open(BOOK, ID, `?lang=en&preset=${CARDS[3][0]}`, { reducedMotion: 'reduce' });
const lens = page.locator('#lensToggleBtn');
const near = (actual, expected) => Math.abs(actual - expected) < 1e-12;
const state = () => page.evaluate(() => window.KLEIN_FORMER_DEBUG.state);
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
const frozenBadges = await page.locator('#basis .lean.frozen').evaluateAll(boxes =>
  boxes.map(box => box.querySelector('.ok')?.textContent.trim()));
check('the evidence panel has four FROZEN boxes', frozenBadges.length === 4
  && frozenBadges.every(badge => badge === 'FROZEN'), JSON.stringify(frozenBadges));
const leanBoxes = await page.locator('#basis .lean:not(.num):not(.argued):not(.model):not(.open):not(.frozen)').count();
check('the evidence panel has 18 book-cited Lean boxes', leanBoxes === 18, String(leanBoxes));

for (const [index, [id, , key, detail]] of CARDS.entries()) {
  await pick(index);
  const actual = await page.locator('#roKey').textContent();
  const secondary = await page.locator('#roKeySub').textContent();
  check(id + ' shows its mathematical reading', (await state()).preset === id
    && actual.includes(key) && secondary.includes(detail), actual + secondary);
}

await pick(0);
const outlier = await state();
const a = BigInt(outlier.amp);
check('the Cayley outlier has unit norm and the predicted antipodal overlap',
  a === 1000n && (1n - a * a) ** 2n + (2n * a) ** 2n === (1n + a * a) ** 2n
  && near(outlier.normSq, 1) && BigInt(outlier.exact.kappa[1]) === 1n + a * a);

await lens.click();
await settle(page);
for (const [lang, selector, hud, flatLabel] of [
  ['en', '.en', 'OUTLIERS VS RMSNORM', 'squared flat norm'],
  ['zh', '.zh', '离群通道 vs RMSNorm', '平直模方']
]) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  await settle(page);
  const cardLabel = await page.locator(`.preset[data-preset="${CARDS[0][0]}"] ${selector}`).innerText();
  check(`card 1 names RMSNorm in the preset label (${lang})`,
    cardLabel.includes('RMSNorm') && !/layernorm/i.test(cardLabel), cardLabel);
  const hudBig = await page.locator('#hudBig').textContent();
  check(`engineering lens names RMSNorm in the HUD (${lang})`,
    await lens.getAttribute('aria-pressed') === 'true' && hudBig.includes(hud) && !/layernorm/i.test(hudBig), hudBig);
  const hudSub = await page.locator('#hudSub').textContent();
  const row1Label = await page.locator('#roRow1 #roLabel1').textContent();
  const row1Value = await page.locator('#roRow1 #roVal1').textContent();
  const plotTitle = await page.locator('#plotTitle').textContent();
  const numBox = await page.locator('#basis .lean.num').locator(selector).textContent();
  const bareEnglish = lang === 'en' ? /(?<!squared )flat norm/ : /平直范数/;
  check(`the outlier HUD labels 1,000,000 as a squared flat norm (${lang})`,
    hudSub.includes('1,000,000') && hudSub.includes(flatLabel) && !bareEnglish.test(hudSub), hudSub);
  check(`the first readout labels the squared flat norm (${lang})`,
    row1Label.includes(flatLabel) && row1Value.includes('1,000,000') && !bareEnglish.test(row1Label), `${row1Label} | ${row1Value}`);
  check(`the strip title labels 10⁶ as a squared flat norm (${lang})`,
    plotTitle.includes('10⁶') && plotTitle.includes(flatLabel) && !bareEnglish.test(plotTitle), plotTitle);
  check(`the NUM evidence labels 10⁶ as a squared flat norm (${lang})`,
    numBox.includes('10⁶') && numBox.includes(flatLabel) && !bareEnglish.test(numBox), numBox);
}
await lens.click();
await page.locator('[data-lang-set="en"]').click();

const now = page.locator('#now');
const amp = page.locator('#amp');
const hudSub = page.locator('#hudSub');
const firstReadout = page.locator('#roRow1 #roVal1');
const magentaTags = page.locator('#stage .tag.c-mg:visible');
const railSelectors = ['#tau', '#keyPill'];
const outlierSelectors = ['#hudSub', '#plotMeta', ...railSelectors];
const checkAmplitudeText = async (selectors, expected, context) => {
  for (const selector of selectors) {
    const text = await page.locator(selector).innerText();
    check(`${selector} includes ${expected} (${context})`, text.includes(expected), text);
  }
};
const rewind = page.locator('#rew');
const lagrangeRow = page.locator('#basis .lean').filter({ has: page.locator(
  '[data-lean-gid="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lagrange_identity"]') });
const roundedZero = /(?:‖u‖²\s*[=≈]\s*|\bis\s+)0\b(?!\.\d)/;
const roundedWZero = /w\s*[=≈]\s*[+−-]?0(?:\.0+)?\b/;
for (const [lang, north, south, minCap, defaultCap, integerFocus, rationalFocus, numReadout] of [
  ['en', 'near +1', 'next to −1', ['cap 1)', 'squared flat norm ‖u‖² reaches 1,', '(w + 1)² stays ≥ 1 ≥ 1/8'],
    ['cap 1,000)', 'drops below 1/8'], /integer focus tf .+a = \(1, x₁₀₀, 0, 0\).+are integer quaternions/,
    /thousandths rational focus tf = m\/1000.+integer quaternion representatives/, 'fractional-focus readout is NUM'],
  ['zh', '靠近 +1', '−1 旁', ['上限 1）', '平直模方 ‖u‖² 到 1，', '(w + 1)² 最低为 1 ≥ 1/8'],
    ['上限 1,000）', '落到 1/8 以下'], /焦点 tf 取整数.+a = \(1, x₁₀₀, 0, 0\).+为整数四元数/,
    /tf 取千分位有理数 m\/1000.+整数四元数代表元/, '有理焦点读数属 NUM']
]) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  for (const engineering of [false, true]) {
    const context = `${lang}, ${engineering ? 'engineering' : 'geometry'} lens`;
    await pick(0);
    await rewind.click();
    await settle(page);
    const { amp: amplitude, flatSq, w } = await state();
    check(`rewind restores the initial Cayley state (${context})`,
      await lens.getAttribute('aria-pressed') === String(engineering)
      && near(amplitude, 0.1) && near(flatSq, 0.01) && near(w, 99 / 101),
      JSON.stringify({ amplitude, flatSq, w }));
    for (const selector of ['#hudSub', '#plotMeta', '#roRow1 #roVal1']) {
      const text = await page.locator(selector).innerText();
      check(`rewind shows squared flat norm 0.010000 in ${selector} (${context})`,
        /\b0\.010000\b/.test(text) && !roundedZero.test(text), text);
      if (selector === '#hudSub') {
        check(`the rewound HUD places w near +1 and above the threshold (${context})`,
          text.includes('w ≈ +0.980') && text.includes(north) && text.includes('≥ 1/8') && !text.includes(south), text);
      }
    }

    await now.fill('0.249');
    await settle(page);
    const equator = await state();
    const equatorHud = await hudSub.innerText();
    const hemisphere = lang === 'en' ? 'northern hemisphere at w ≈ +0.009' : '北半球 w ≈ +0.009';
    check(`near the equator the HUD reports the northern hemisphere without placing w near +1 (${context})`,
      equator.ampIdx === 9 && equator.w > 0.0085 && equator.w < 0.0095
      && equatorHud.includes(hemisphere) && !equatorHud.includes(north), equatorHud);

    await now.fill('0.24999');
    await settle(page);
    const northW = (await state()).w;
    const northHud = await hudSub.innerText();
    check(`just north of the equator the HUD preserves the positive w and norm deficit (${context})`,
      northW > 0 && northW < 0.0005
      && northHud.includes(lang === 'en' ? 'northern hemisphere at w ≈ +9.21 × 10⁻⁵' : '北半球 w ≈ +9.21 × 10⁻⁵')
      && northHud.includes('|u| ≈ 1 − 9.21 × 10⁻⁵') && !roundedWZero.test(northHud), `w=${northW} | ${northHud}`);
    await checkAmplitudeText(railSelectors, '|u| ≈ 0.99991', context);
    const northReadout = await firstReadout.innerText();
    check(`just north of the equator the readout marks the amplitude deficit as approximate (${context})`,
      northReadout.replaceAll('\u00a0', ' ').startsWith('≈ 1 − 9.21 × 10⁻⁵ · '), northReadout);

    await now.fill('0.2499999');
    await settle(page);
    await checkAmplitudeText(railSelectors, '|u| ≈ 1−9.2×10⁻⁷', context);

    await now.fill('0.25');
    await settle(page);
    const equatorW = (await state()).w;
    const exactEquatorHud = await hudSub.innerText();
    check(`on the equator the HUD reports exact zero and unit norm (${context})`,
      equatorW === 0 && exactEquatorHud.includes(lang === 'en' ? 'on the equator w = 0' : '落在赤道 w = 0')
      && exactEquatorHud.includes('|u| = 1'), `w=${equatorW} | ${exactEquatorHud}`);
    await checkAmplitudeText(railSelectors, '|u| = 1', context);
    const equatorReadout = await firstReadout.innerText();
    check(`on the equator the readout reports exact unit amplitude and squared norm (${context})`,
      equatorReadout === '1 · 1', equatorReadout);

    await now.fill('0.25001');
    await settle(page);
    const southW = (await state()).w;
    const southHud = await hudSub.innerText();
    check(`just south of the equator the HUD preserves the negative w and norm excess (${context})`,
      southW < 0 && southW > -0.0005
      && southHud.includes(lang === 'en' ? 'reaches w ≈ −9.21 × 10⁻⁵' : '南半球 w ≈ −9.21 × 10⁻⁵')
      && southHud.includes('|u| ≈ 1 + 9.21 × 10⁻⁵') && !roundedWZero.test(southHud), `w=${southW} | ${southHud}`);
    await checkAmplitudeText(railSelectors, '|u| ≈ 1.00009', context);
    const southReadout = await firstReadout.innerText();
    check(`just south of the equator the readout marks the amplitude excess as approximate (${context})`,
      southReadout.replaceAll('\u00a0', ' ').startsWith('≈ 1 + 9.21 × 10⁻⁵ · '), southReadout);

    await now.fill('0.76');
    await settle(page);
    const offDiscAmp = (await state()).amp;
    check(`the off-disc amplitude is between 109.64 and 109.65 (${context})`,
      offDiscAmp > 109.64 && offDiscAmp < 109.65, String(offDiscAmp));
    const offDiscTags = await magentaTags.allInnerTexts();
    const offDiscTag = offDiscTags.find(tag => tag.startsWith('|u|'));
    check(`the visible magenta outlier tag marks 109.65 as approximate (${context})`,
      offDiscTag?.startsWith('|u| ≈ 109.65') && !offDiscTag.includes('= 110'), JSON.stringify(offDiscTags));
    await checkAmplitudeText(outlierSelectors, '|u| ≈ 109.65', context);
    const offDiscReadout = await firstReadout.innerText();
    check(`the off-disc readout marks 109.65 as approximate (${context})`,
      offDiscReadout.replaceAll('\u00a0', ' ').startsWith('≈ 109.65 · '), offDiscReadout);

    await now.fill('1');
    await settle(page);
    const endpointHud = await hudSub.innerText();
    check(`the cap 1000 endpoint restores squared flat norm 1,000,000 (${context})`,
      (await state()).amp === 1000 && (await state()).flatSq === 1_000_000
      && endpointHud.includes('1,000,000'), endpointHud);
    const endpointTags = await magentaTags.allInnerTexts();
    const endpointTag = endpointTags.find(tag => tag.startsWith('|u|'));
    check(`the visible magenta outlier tag reports exact amplitude 1,000 (${context})`,
      endpointTag?.startsWith('|u| = 1,000'), JSON.stringify(endpointTags));
    await checkAmplitudeText(outlierSelectors, '|u| = 1,000', context);
    const endpointReadout = await firstReadout.innerText();
    check(`the endpoint readout reports exact amplitude and squared norm (${context})`,
      endpointReadout === '1,000 · 1,000,000', endpointReadout);

    await lens.click();
    await settle(page);
  }

  await amp.fill('0');
  await settle(page);
  const minTitle = await page.locator('#plotTitle').innerText();
  check(`Card 1 at cap 1 reaches squared flat norm 1 and stays above the threshold (${lang})`,
    minCap.every(part => minTitle.includes(part)) && !minTitle.includes('10⁶') && !minTitle.includes(defaultCap[1]), minTitle);
  await amp.fill('9');
  await now.fill('1');
  await settle(page);
  const defaultTitle = await page.locator('#plotTitle').innerText();
  check(`Card 1 at cap 1000 reaches squared flat norm 10⁶ and crosses the threshold (${lang})`,
    defaultCap.every(part => defaultTitle.includes(part)) && defaultTitle.includes('10⁶')
    && await now.inputValue() === '1' && (await state()).amp === 1000, defaultTitle);

  const evidence = lagrangeRow.locator(`.${lang}`);
  const basisText = await evidence.innerText();
  check(`Lagrange evidence distinguishes integer and thousandths rational focus (${lang})`,
    await evidence.isVisible() && integerFocus.test(basisText) && rationalFocus.test(basisText)
    && ['A = 1000a', 'B = 1000b', 'minorSquares(A, B) = 10¹²', numReadout].every(part => basisText.includes(part)), basisText);
}
await page.locator('[data-lang-set="en"]').click();

await pick(1);
const resonant = await state();
check('seven resonant neighbours and the self token divide the weight into eighths',
  near(resonant.alphaSelf, 1 / 8) && resonant.alphaN.length === 7
  && resonant.alphaN.every(weight => near(weight, 1 / 8)));
await page.locator('#now').fill('0');
await settle(page);
const halted = await state();
check('at the zero gate the self weight is one and distractors get zero',
  halted.halted && halted.alphaSelf === 1 && halted.alphaBos === 0 && halted.alphaIrr === 0);

await pick(2);
const word = await state();
check('i times j gives k and the reverse word gives −k',
  Number(word.zAB) === 1 && Number(word.zBA) === -1 && near(word.planarGap, 0));

const stageHandle = page.locator('#stageHandle');
const pointerArcTag = page.locator('#stage .tag.c-mg:visible').filter({ hasText: /°$/ });
for (const [lang, sameFrame, differentPoints, fullWord] of [
  ['en', 'same frame (0° gap)', 'different points', '12 tokens'],
  ['zh', '同帧（转角差 0°）', '不同的点', '12 个词元']
]) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  for (const engineering of [false, true]) {
    const context = `${lang}, ${engineering ? 'engineering' : 'geometry'} lens`;
    await rewind.click();
    await settle(page);
    const rewound = await state();
    const rewoundHud = await hudSub.innerText();
    check(`the rewound word and its reversal share the same frame at 0° (${context})`,
      await lens.getAttribute('aria-pressed') === String(engineering)
      && rewound.t === 0 && rewound.orderGap === 0
      && rewoundHud.includes(sameFrame) && !rewoundHud.includes(differentPoints), rewoundHud);

    await stageHandle.focus();
    await page.keyboard.press('Home');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await settle(page);
    const { tInt, orderGap, pointerGap } = await state();
    check(`two keyboard steps give a 120° frame turn and a 90° pointer gap (${context})`,
      tInt === 2 && near(orderGap, 120) && near(pointerGap, 90), JSON.stringify({ tInt, orderGap, pointerGap }));
    const arcTags = await pointerArcTag.allInnerTexts();
    check(`the visible magenta pointer arc is labeled 90.0° (${context})`,
      arcTags.length === 1 && arcTags[0] === '90.0°', JSON.stringify(arcTags));
    const gapReadout = await page.locator('#roRow3 #roVal3').innerText();
    const frameHud = await page.locator('#hudBig').innerText();
    check(`the readout and HUD distinguish the frame turn from the pointer gap (${context})`,
      gapReadout.includes('120.0°') && gapReadout.includes(lang === 'en' ? 'pointer 90.0°' : '指针 90.0°')
      && frameHud.includes('120.0°'), `${gapReadout} | ${frameHud}`);

    await now.fill('1');
    await settle(page);
    const restored = await state();
    const restoredHud = await hudSub.innerText();
    check(`the full 12-token word and its reversal end at different points (${context})`,
      restored.tokens === 12 && restored.tInt === 12 && restored.orderGap > 0
      && restoredHud.includes(fullWord) && restoredHud.includes(differentPoints), restoredHud);
    await lens.click();
    await settle(page);
  }
}
await page.locator('[data-lang-set="en"]').click();

await pick(3);
const nearFocus = await state();
check('the 64-ary cache retains one leaf and 63 siblings per generation',
  nearFocus.N === 64 ** 10 && nearFocus.active === 1 + 63 * 10 && near(nearFocus.d2, 1 / 2));
const nodes = nearFocus.nodes.map(({ a, b }) => [BigInt(a), BigInt(b)]);
check('at 2^60 and focus 99, all 631 tree segments have exact contiguous BigInt boundaries ending at 2^60 − 1',
  nearFocus.n === 60 && nearFocus.tf === 99 && nodes.length === 631 && nodes[0][0] === 0n
  && nodes.every(([a, b], i) => a <= b && (i === 0 || nodes[i - 1][1] + 1n === a))
  && nodes.at(-1)[1] === (1n << 60n) - 1n);
const budgetRow = page.locator('#roRow5');
await page.locator('#focus').fill('64');
await settle(page);
const boundaryFocus = await state();
check('at 2^60 and focus 64 the tree has 694 active entries including 566 summaries',
  boundaryFocus.n === 60 && boundaryFocus.tf === 64
  && boundaryFocus.active === 694 && boundaryFocus.summaryCount === 566,
  `active=${boundaryFocus.active}, summaries=${boundaryFocus.summaryCount}`);
const stageText = await page.locator('#stage').textContent();
check('at focus 64 the stage shows 566 summaries without a uniform per-generation count',
  /566 (summaries|summary KV)/.test(stageText) && !stageText.includes('63 summaries × 10'), stageText);
const boundaryBudget = await budgetRow.textContent();
check('at focus 64 the flat window uses the 694-entry budget',
  boundaryBudget.includes('694-entry budget') && boundaryBudget.includes('694/2⁶⁰'), boundaryBudget);

await page.locator('#seqLog').fill('7');
await page.locator('#focus').fill('99');
await settle(page);
const shortSequence = await state();
check('at 2^7 and focus 99 the flat window covers 65 of 128 tokens',
  shortSequence.n === 7 && shortSequence.tf === 99 && shortSequence.active === 65
  && shortSequence.coverage === 65 / 128 && shortSequence.coverage <= 1,
  `active=${shortSequence.active}, coverage=${shortSequence.coverage}`);
const shortBudget = await budgetRow.textContent();
check('the short-sequence readout shows 65/2⁷',
  shortBudget.includes('65-entry budget') && shortBudget.includes('65/2⁷')
  && !shortBudget.includes('640/128') && !/>\s*1\b/.test(shortBudget), shortBudget);

await page.locator('#seqLog').fill('60');
await page.locator('#focus').fill('100');
for (const [lang, walk, stageFocus, fractionalFocus, ref] of [
  ['en', 'reaches 58', 'Focus 58:', 'Focus 58.999 (token 58):', 'ref 64·G'],
  ['zh', '回到 58', '焦点 58：', '焦点 58.999（词元 58）：', '参考 64·G']
]) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  await page.locator('#now').fill('0.58');
  await settle(page);
  const addressWalk = await page.locator('#roVal4').textContent();
  const [address, reached] = addressWalk.trim().split(' · ');
  const hud = await page.locator('#hudSub').textContent();
  check(`foveated focus 58 agrees across the KleinAddr64 address, walk and stage (${lang})`,
    address.endsWith('.58') && reached === walk && hud.startsWith(stageFocus), `${addressWalk} | ${hud}`);
  const reference = await page.locator('#roLabel1').textContent();
  check(`64·G is labeled as a reference scale (${lang})`, reference.includes(ref), reference);

  await page.locator('#now').fill('0.58999');
  await settle(page);
  const fractionalHud = await page.locator('#hudSub').textContent();
  const fractionalWalk = await page.locator('#roVal4').textContent();
  check(`fractional focus stays at 58.999 and identifies token 58 (${lang})`,
    fractionalHud.startsWith(fractionalFocus) && !fractionalHud.includes('59.00')
    && fractionalWalk.trim().endsWith('.58 · ' + walk), `${fractionalWalk} | ${fractionalHud}`);
}
await page.locator('[data-lang-set="en"]').click();

await page.locator('#focus').fill('255');
await page.locator('#now').fill('1');
await settle(page);
const maxFocusHud = await page.locator('#hudSub').textContent();
check('at 2^60 the focus can reach 255', maxFocusHud.startsWith('Focus 255:'), maxFocusHud);
await page.locator('#seqLog').fill('7');
await settle(page);
const focusRange = await page.locator('#focus').evaluate(({ max, value }) => ({ max, value }));
const focusOutput = await page.locator('output[for="focus"]').textContent();
const clampedHud = await page.locator('#hudSub').textContent();
check('shortening the sequence clamps the focus range, output and HUD to 127',
  focusRange.max === '127' && focusRange.value === '127' && focusOutput === '127'
  && clampedHud.startsWith('Focus 127:'), JSON.stringify({ ...focusRange, focusOutput, clampedHud }));
await page.locator('#seqLog').fill('60');
await page.locator('#focus').fill('99');

await page.locator('#focus').fill('0');
await settle(page);
const farFocus = await state();
check('moving the focus to zero folds tokens 99 and 100 into one summary',
  near(farFocus.d2, 1 / ((1 + 99 ** 2) * (1 + 100 ** 2))) && farFocus.sameSummary);
await page.locator('#focus').fill('99');

await pick(4);
const odd = await state();
await page.locator('#now').fill('1');
await settle(page);
const even = await state();
check('the fermion head flips at one turn and returns at two',
  near(odd.fermion, 0) && near(odd.boson, 10) && near(even.fermion, 10) && near(even.boson, 10));

const previousLens = await lens.getAttribute('aria-pressed');
await lens.click();
await settle(page);
check('the lens button toggles its pressed state', await lens.getAttribute('aria-pressed') !== previousLens);
await page.locator('[data-cam="front"]').click();
await settle(page);
check('the camera control applies the front view', (await state()).cam === 'front');
const ink = (await solidPixels(page))?.share;
check('the stage canvas draws after the controls change', ink > 0.001, String(ink));
const leftovers = await cjkLeftovers(page);
check('English controls and readouts have no CJK leakage', leftovers.length === 0, leftovers.join(' | '));

await page.context().close();
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
