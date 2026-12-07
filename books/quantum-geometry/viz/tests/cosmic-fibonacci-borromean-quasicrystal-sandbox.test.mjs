import { cjkLeftovers, solidPixels, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'cosmic-fibonacci-borromean-quasicrystal-sandbox';
const CARDS = [
  ["phyllotaxis-anti-crystal-dome", 12, "34α − 21 = 0", "a × b = 0"],
  ["f64-reciprocal-scale-self-reference", 6, "1/64", "≠ 0"],
  ["octant-zigzag-cassini-65-minus-64", 7, "5·13 − 8² = +1", "65 − 64"],
  ["pauli-no11-zeckendorf-64-encoder", 5, "21 = F₈", "100010001"],
  ["borromean-orthogonal-icosahedron", 4, "98 − 100 = −2", "2(−1)5"]
];

const T = await session();
await stageFirstChecks(T, BOOK, ID, { solid: true });
const { check } = T;
const page = await T.open(BOOK, ID, `?lang=en&preset=${CARDS[4][0]}`, { reducedMotion: 'reduce' });
const state = () => page.evaluate(() => window.__FIB_ORIGIN__.state);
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
const arguedEnglish = await page.locator('#basis .lean.argued .en').textContent();
check('Vogel 1979 uses a fixed divergence angle per primordium',
  arguedEnglish.includes('one fixed divergence angle per primordium (Vogel 1979)')
  && !arguedEnglish.includes('one turn per primordium'), arguedEnglish);

for (const [index, [id, , key, detail]] of CARDS.entries()) {
  await pick(index);
  const actual = await page.locator('#roKey').textContent();
  const secondary = await page.locator('#roKeySub').textContent();
  check(id + ' shows its mathematical reading', (await state()).preset === id
    && actual.includes(key) && secondary.includes(detail), actual + secondary);
}

const data = await page.evaluate(() => {
  const probe = window.__FIB_ORIGIN__;
  return {
    throat: Array.from({ length: 9 }, (_, n) => probe.throat(n)),
    words: Array.from({ length: 88 }, (_, n) => probe.zeck(n + 1)),
    cages: Array.from({ length: 8 }, (_, n) => probe.borro(n + 1)),
    phyllo: probe.phyllo(21, 34, 377)
  };
});
const fib = [0, 1];
while (fib.length <= 17) fib.push(fib.at(-1) + fib.at(-2));
check('reciprocal scale follows the Fibonacci recurrence with alternating golden norm',
  data.throat.every(({ p, q, gnorm }, n) => Number(p) === fib[n + 1] && Number(q) === fib[n]
    && Number(gnorm) === Number(p) ** 2 - Number(p) * Number(q) - Number(q) ** 2
    && Number(gnorm) === (-1) ** n));
const weights = fib.slice(2, 11).reverse();
check('all 88 positive Zeckendorf codes decode uniquely with zero adjacent ones', data.words.every(({ bits }, i) =>
  bits.reduce((n, b, j) => n + b * weights[j], 0) === i + 1 && bits.every((b, j) => !b || !bits[j - 1])));
check('the rational cages have Fibonacci radii and the alternating Cassini edge split',
  data.cages.every(({ V, R2, diff, intraD, crossD }, i) => {
    const n = i + 1;
    return V.length === 12 && Number(R2) === fib[2 * n + 1]
      && Number(crossD) - Number(intraD) === Number(diff) && Number(diff) === 2 * (-1) ** n;
  }));
check('the 21/34 nearest-neighbour chain reports exactly the same-spoke neighbours',
  data.phyllo.locked === data.phyllo.nn.filter((neighbour, index) => index !== 0 && Math.abs(neighbour - index) === 34).length
  && data.phyllo.locked === 299);

await pick(0);
await page.locator('[data-alpha="3/8"]').click();
await settle(page);
check('changing the rational turn closes every eight steps', (await state()).alpha.q === 8
  && (await page.locator('#roKey').textContent()).includes('8α − 3 = 0'));
await pick(4);
const pull = page.locator('#pull');
const lens = page.locator('#lens');
const removeNone = page.locator('[data-remove="none"]');
const removeA = page.locator('[data-remove="A"]');
const contactTag = page.locator('#stage .tag.k-contact');
const ro4 = page.locator('#ro4');
const hudSub = page.locator('#hudSub');
const inseparable = /inseparable|分不开/i;
const initialContact = /already meet[^.!?]*not a link|边已相碰[^。]*(?:非链环|不是链环)/i;

const desktopViewport = page.viewportSize();
const presetNote = page.locator('#presetNote');
for (const viewport of [{ width: 1200, height: 800 }, { width: 390, height: 844 }]) {
  await page.setViewportSize(viewport);
  for (const [lang, freePlay, apart, vertices] of [
    ['en', 'Free play:', 'apart', '8 vertices'],
    ['zh', '自由探索：', '已分开', '8 个顶点']
  ]) {
    const scope = `${lang}, ${viewport.width}x${viewport.height}`;
    await page.locator(`[data-lang-set="${lang}"]`).click();
    await page.locator(`[data-preset="${CARDS[4][0]}"]`).click();
    await settle(page);
    const initial = await state();
    const note = await presetNote.textContent();
    check(`card 5 initial note reports [5:8] and R² = 89 (${scope})`,
      initial.preset === CARDS[4][0] && initial.borro.n === 5 && initial.removed === 'none' && initial.pull === 0
      && !note.startsWith(freePlay) && note.includes('[5:8]') && note.includes('R² = 89'), note);

    await page.locator('#nFib').fill('1');
    await removeA.click();
    for (const [step, displacement] of [['17', '17/16'], ['32', '2']]) {
      await pull.fill(step);
      await settle(page);
      const live = await presetNote.textContent();
      check(`card 5 free-play note reports s = ${displacement} and separation (${scope})`,
        live.startsWith(freePlay) && live.includes('[1:1]') && live.includes(vertices)
        && live.includes(`s = ${displacement}${lang === 'en' ? ':' : '：'}`) && live.includes(apart)
        && !/\[5:8\]|12 vertices|12 个顶点|R² = 89/.test(live), live);
    }
  }
}

await page.setViewportSize({ width: 1200, height: 800 });
for (const [lang, offSphere, allMoved] of [
  ['en', '2 vertices off R²', /\bpulled vertices (?:leave|(?:have )?left)\b|\b4 vertices off R²/i],
  ['zh', '2 个顶点离开 R²', /(?:被拉动的|拉开的)(?:四个|4 个)?顶点(?:全部|都)?离开|4 个顶点离开 R²/]
]) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  for (const [n, ratio, radiusSq] of [[5, '[5:8]', 89n], [1, '[1:1]', 2n]]) {
    await pick(4);
    await page.locator('#nFib').fill(String(n));
    await removeA.click();
    await pull.press('End');
    await settle(page);

    const moved = await state();
    const { b, V } = data.cages[n - 1];
    const [numerator, denominator] = moved.borro.pull.s.map(BigInt);
    // B stays fixed and C shifts along y. Compare squared radii with a common squared denominator.
    const onSphere = V.slice(4).filter(([x, y, z], index) => {
      const xNum = BigInt(x) * denominator;
      const yNum = BigInt(y) * denominator + (index >= 4 ? numerator : 0n);
      const zNum = BigInt(z) * denominator;
      return xNum ** 2n + yNum ** 2n + zNum ** 2n === radiusSq * denominator ** 2n;
    }).length;
    const { live } = moved.borro;
    const context = `${lang}, ${ratio}, 1200x800`;
    check(`End after removing A puts exactly two of eight vertices off the sphere (${context})`,
      moved.borro.n === n && moved.removed === 'A' && moved.pull === 32
      && numerator === 2n * BigInt(b) * denominator && BigInt(moved.borro.R2) === radiusSq
      && onSphere === 6 && live.vertsCount === 8 && live.offCount === 2, JSON.stringify(moved.borro));
    for (const [id, readout] of [['#presetNote', presetNote], ['#hudSub', hudSub]]) {
      const text = await readout.innerText();
      check(`${id} reports two vertices off R² after End (${context})`,
        text.includes(`${offSphere} = ${radiusSq}`) && !allMoved.test(text), text);
    }
  }
}
await page.setViewportSize(desktopViewport);
await page.locator('[data-lang-set="en"]').click();

await page.locator('[data-remove="none"]').click();
await pull.fill('0');
await page.locator('#nFib').fill('1');
for (const [lensName, pressed] of [['exact', 'false'], ['MODEL', 'true']]) {
  if (await lens.getAttribute('aria-pressed') !== pressed) await lens.click();
  for (const lang of ['en', 'zh']) {
    const en = lang === 'en';
    await page.locator(`[data-lang-set="${lang}"]`).click();
    await removeNone.click();
    await pull.fill('0');
    await settle(page);
    const hud = await hudSub.textContent();
    const short = en ? /short² 4\b/ : /短边² 4\b/;
    const cross = en ? /cross² 2\b/ : /跨边² 2\b/;
    const unsquared = en ? /short edge 4\b|cross edge 2\b/ : /短边 4\b|跨边 2\b/;
    check(`at n = 1 the Borromean HUD labels squared distances (${lang}, ${lensName} lens)`,
      await lens.getAttribute('aria-pressed') === pressed && short.test(hud) && cross.test(hud)
      && !unsquared.test(hud), hud);

    const tag = await contactTag.textContent();
    const allThree = await ro4.textContent();
    const plotTitle = await page.locator('#plotTitle').textContent();
    const tagContact = en ? /edges (?:already )?meet.*not a link/ : /边已相碰.*(?:非链环|不是链环)/;
    const readoutContact = en ? /edges already meet.*not a link/ : /边已相碰.*(?:非链环|不是链环)/;
    check(`three [1:1] squares meet at s = 0 on the contact tag (${lang}, ${lensName} lens)`,
      tagContact.test(tag) && tag.includes('s = 0') && !inseparable.test(tag), tag);
    check(`three [1:1] squares meet at s = 0 in #ro4 (${lang}, ${lensName} lens)`,
      allThree.includes('[1:1]') && allThree.includes('s = 0')
      && readoutContact.test(allThree) && !inseparable.test(allThree), allThree);
    check(`the plot labels its s = 0 reference (${lang}, ${lensName} lens)`,
      plotTitle.includes(en ? 's = 0 reference' : 's = 0 基准'), plotTitle);

    await removeA.click();
    await settle(page);
    const stillMeet = en ? /edges still meet|still meet along edges/ : /边仍相碰/;
    const separates = en ? /(?:apart|separate) for s > 1/ : /s > 1 (?:即)?分开/;
    for (const readout of [ro4, hudSub]) {
      const contact = await readout.textContent();
      check(`after removing A the two [1:1] squares still meet at s = 0 and separate for s > 1 (${await readout.getAttribute('id')}, ${lang}, ${lensName} lens)`,
        contact.includes('[1:1]') && contact.includes('s = 0')
        && stillMeet.test(contact) && separates.test(contact), contact);
    }

    await pull.press('End');
    await settle(page);
    const moved = await state();
    check(`End pulls the two squares to s = 2 (${lang}, ${lensName} lens)`,
      moved.removed === 'A' && moved.borro.n === 1 && moved.pull === 32
      && /^s = 2\b/.test(await page.locator('#pullOut').textContent()));
    const apart = en ? /\b(?:remaining )?(?:two squares apart|the two squares are apart)\b/ : /余下两方框已分开/;
    for (const readout of [ro4, hudSub]) {
      const separation = await readout.textContent();
      check(`two [1:1] squares are apart at s = 2 (${await readout.getAttribute('id')}, ${lang}, ${lensName} lens)`,
        separation.includes('s = 2') && apart.test(separation)
        && !initialContact.test(separation) && !stillMeet.test(separation), separation);
    }
  }
}
await lens.click();
await page.locator('[data-lang-set="en"]').click();

await page.locator('#nFib').fill('5');
await page.locator('[data-remove="none"]').click();
await pull.press('End');
await settle(page);
const linked = await state();
const pullOut = await page.locator('#pullOut').textContent();
check('with three rectangles at n = 5 the maximum pull stops at s = 3',
  linked.borro.n === 5 && linked.removed === 'none' && linked.pull === 32 && linked.borro.pull.blocked
  && /^s = 3\b/.test(pullOut) && !pullOut.startsWith('s = 16'), pullOut);
check('the displaced vertices leave the common sphere and cross-edge lengths vary',
  linked.borro.live.allOnR2 === false && linked.borro.live.crossAllEq === false);
const linkedHud = await page.locator('#hudSub').textContent();
const linkedReadouts = await page.locator('#readouts').textContent();
for (const [region, text] of [['HUD', linkedHud], ['readouts', linkedReadouts]]) {
  check(region + ' shows the shifted squared radii and cross-edge lengths',
    !text.includes('12 vertices') && text.includes('r² ∈ [50, 146]') && text.includes('d² ∈ [59, 155]'), text);
}
for (const [lang, label, base] of [
  ['en', 'Cross edge over short edge', 's = 0 base √(98/100)'],
  ['zh', '跨边比短边', 's = 0 基准 √(98/100)']
]) {
  await page.locator(`[data-lang-set="${lang}"]`).click();
  await settle(page);
  const ratioLabel = await page.locator('#ro5L').textContent();
  const ratio = await page.locator('#ro5').textContent();
  check(`the cross-edge ratio shows the s = 3 range and its s = 0 reference (${lang})`,
    ratioLabel === label && ratio.startsWith('s = 3: √(59/100)…√(155/100)') && ratio.includes(base),
    `${ratioLabel} | ${ratio}`);
}
await page.locator('[data-lang-set="en"]').click();

await lens.click();
await settle(page);
check('the lens button activates the MODEL lens', await lens.getAttribute('aria-pressed') === 'true');
const modelHud = await page.locator('#hudSub').textContent();
check('the MODEL lens HUD shows both displaced squared ranges at s = 3',
  modelHud.includes('s = 3:') && modelHud.includes('r² ∈ [50, 146]') && modelHud.includes('d² ∈ [59, 155]'), modelHud);

await page.locator('[data-remove="A"]').click();
await pull.press('End');
await settle(page);
const separated = await state();
check('removing one rectangle lets the other two separate', separated.removed === 'A' && separated.borro.pull.apart);
await page.locator('[data-cam="side"]').click();
await settle(page);
check('the camera control applies the side view', (await state()).cam === 'side');
const ink = (await solidPixels(page))?.share;
check('the stage canvas draws after the controls change', ink > 0.001, String(ink));
const leftovers = await cjkLeftovers(page);
check('English controls and readouts have no CJK leakage', leftovers.length === 0, leftovers.join(' | '));

await page.context().close();
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
