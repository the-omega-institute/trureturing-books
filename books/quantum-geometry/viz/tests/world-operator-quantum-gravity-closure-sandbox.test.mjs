import { isDeepStrictEqual as same } from 'node:util';
import { cjkLeftovers, solidPixels, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'world-operator-quantum-gravity-closure-sandbox';
const CARDS = [
  ["state-metric-world-operator-56-plus-8", 3, "P + S = 1", "37/72 + 35/72"],
  ["entanglement-curvature-pythagorean-circle", 6, "E² + 2S = 1", "⟨C⟩ = 2"],
  ["uv-ir-folding-and-walsh-relative-time", 5, "= 1", "9/10 + 1/10"],
  ["free-fall-spinor-equivalence-and-klein-parity", 4, "315 = 15 · 21", "360°"],
  ["unimodular-horizon-bounce-and-panorama", 8, "P ≥ 1/8 · S ≤ 7/8", "det M = 1"]
];

const T = await session();
await stageFirstChecks(T, BOOK, ID, { solid: true });
const { check } = T;
const page = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
const number = value => {
  const [p, q = 1] = Array.isArray(value) ? value : value.replaceAll('−', '-').split('/');
  return Number(p) / Number(q);
};
const near = (actual, expected) => Math.abs(actual - expected) < 1e-12;
const state = () => page.evaluate(() => window.__WORLD_OP64__.state);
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
const jacobson = page.locator('#basis .lean').filter({
  has: page.locator('[data-lean-gid$=".jacobson_einstein_on"]')
});
for (const [lang, continuousFlux] of [
  ['en', /a flux J.*J is continuous on \[[-−]b, 0\]/],
  ['zh', /通量 J.*J 在 \[[-−]b, 0\] 上连续/]
]) {
  const statement = await jacobson.locator('.' + lang).textContent();
  check(`Jacobson evidence states the optical and flux hypotheses (${lang})`,
    statement.includes('b > 0') && statement.includes('κ > 0') && continuousFlux.test(statement)
    && statement.includes('(0, b]'), statement);
}
const conjectureNames = { en: 'Quantum Focusing Conjecture', zh: '量子聚焦猜想' };
const argued = (await page.locator('.lean.argued').allTextContents()).join(' ');
check('the Quantum Focusing Conjecture is absent from ARGUED evidence',
  Object.values(conjectureNames).every(name => !argued.includes(name)), argued);
for (const [lang, name] of Object.entries(conjectureNames)) {
  const problem = page.locator(`#basis .lean.open .${lang}`).filter({
    has: page.locator('a[href$="#prob-appendix-d-time-horizon"]')
  });
  const open = await problem.textContent();
  check(`the appendix horizon problem lists the Quantum Focusing Conjecture as OPEN (${lang})`,
    open.includes(name), open);
}

for (const [index, [id, , key, detail]] of CARDS.entries()) {
  await pick(index);
  const actual = await page.locator('#roKey').textContent();
  const secondary = await page.locator('#roKeySub').textContent();
  check(id + ' shows its mathematical reading', (await state()).preset === id
    && actual.includes(key) && secondary.includes(detail), actual + secondary);
}

const data = await page.evaluate(() => {
  const probe = window.__WORLD_OP64__;
  return { operators: probe.operators(), circle: probe.circle(), fold: probe.fold(),
    walsh: probe.walsh(), frame: probe.frame(), parity: probe.parity(), bounce: probe.bounce() };
});
const supports = [8, 2, 5, 2, 1];
for (const [i, row] of data.operators.entries()) {
  const n = supports[i];
  check('dephasing preserves trace and splits purity and entropy for support ' + n, row.every(op => {
    const coherence = 1 - number(op.eta);
    const purity = 1 / n + (1 - 1 / n) * coherence ** 2;
    return near(number(op.P), purity) && near(number(op.S), 1 - purity)
      && number(op.trace) === 1 && op.nonzero === (coherence ? n * n : n) && op.idem;
  }));
}
check('all CHSH rows obey the Bell circle and threshold', data.circle.every(row => {
  const e = 1 - number(row.eta);
  return near(number(row.E2), e ** 2) && near(number(row.twoS), 1 - e ** 2)
    && near(number(row.chsh), 7 * (1 + e) / 5);
}));
check('the throat distances add to one', data.fold.every(({ k, d0, dInf, cap }) => {
  const n = k.reduce((sum, x) => sum + number(x) ** 2, 0);
  return near(number(d0), n / (1 + n)) && near(number(dInf), 1 / (1 + n)) && cap === (n > 7);
}));
const H = data.walsh.H8.map(row => row.map(Number));
check('the Walsh transform has orthogonal rows and fully pinches the transformed basis state',
  H.every((a, i) => H.every((b, j) => a.reduce((sum, x, k) => sum + x * b[k], 0) === (i === j ? 8 : 0)))
  && number(data.walsh.walsh1.P) === 1 / 8 && number(data.walsh.comp1.P) === 1);
check('the frame reverses at one turn and comes back at two',
  same([0, 4, 8].map(i => data.parity[i].sign), [1, -1, 1])
  && data.frame.rel.map(Number).reduce((sum, x) => sum + x ** 2, 0) === 15 * 21);
check('the 8-by-8 transpose has 28 swaps and determinant +1',
  data.bounce.perm.every((p, i) => p === (i % 8) * 8 + Math.floor(i / 8))
  && data.bounce.det === (-1) ** ((64 - 8) / 2));

// Every Card 5 reading must track the selected seed at full dephasing.
await pick(4);
const desktopViewport = { width: 1280, height: 800 };
const compactViewport = { width: 390, height: 800 };
const bounceSeeds = [
  [0, '1/8', '7/8', 28],
  [1, '1/2', '1/2', 1],
  [2, '1/5', '4/5', 10],
  [3, '1/2', '1/2', 1],
  [4, '1', '0', 0]
];
for (const lang of ['en', 'zh']) {
  await page.setViewportSize(desktopViewport);
  await page.locator(`[data-lang-set="${lang}"]`).click();
  for (const [seed, floor, cap, arcs] of bounceSeeds) {
    await page.locator(`[data-psi="${seed}"]`).click();
    await settle(page);
    const title = seed === 4
      ? (lang === 'en' ? 'P stays 1 and S stays 0' : 'P 恒为 1，S 恒为 0')
      : (lang === 'en' ? `P falls to the floor ${floor}, S rises to the cap ${cap}` : `P 落到 ${floor} 的地板，S 升到 ${cap} 的顶`);
    const note = seed === 4
      ? (lang === 'en' ? 'P = 1 and S = 0' : 'P = 1，熵保持 S = 0')
      : (lang === 'en' ? `floor at ${floor} and S at the cap ${cap}` : `纯度停在 ${floor} 的墨色地板上，S 封顶 ${cap}`);
    for (const [selector, expected] of [
      ['#plotTitle', title],
      ['#presetNote', note],
      ['#roKey', `P ≥ ${floor} · S ≤ ${cap}`],
      ['#roBounce', `Smax = ${cap} · Pmin = ${floor}`]
    ]) {
      const actual = await page.locator(selector).innerText();
      check(`Q11-1 ${selector} shows the exact floor and cap (seed ${seed}, ${lang})`,
        actual.includes(expected) && (seed === 0 || (!actual.includes('1/8') && !actual.includes('7/8'))), actual);
    }

    const presetNote = await page.locator('#presetNote').innerText();
    const arcCopy = arcs === 0
      ? (lang === 'en' ? '0 violet transpose arcs' : '0 条紫色转置细弧')
      : (lang === 'en' ? `${arcs} thin violet ${arcs === 1 ? 'arc joins' : 'arcs join'}` : `${arcs} 条紫色细弧`);
    check(`Q12-1 #presetNote reports the drawn transpose arcs (seed ${seed}, ${lang})`,
      new RegExp(`\\b${arcCopy}`).test(presetNote)
      && !/thin violet arcs join every \(i, j\) to \(j, i\)|紫色细弧把每个 \(i, j\) 连到 \(j, i\)/i.test(presetNote), presetNote);
    const fullTranspose = lang === 'en'
      ? /all 64 slots, the transposition map M (?:still )?swaps all 28 off-diagonal pairs and fixes 8 diagonal slots/
      : /全 64 格转置置换 M 仍?交换全部 28 对非对角格、固定 8 个对角格/;
    check(`Q13-1 desktop #presetNote reports 28 swaps and 8 fixed slots for the full transposition M (seed ${seed}, ${lang})`,
      fullTranspose.test(presetNote), presetNote);

    const legend = page.locator('#legend');
    const legendText = await legend.innerText();
    const arcLabel = lang === 'en' ? `${arcs} transpose ${arcs === 1 ? 'arc' : 'arcs'}` : `${arcs} 条转置弧`;
    check(`Q13-1 desktop #legend reports the drawn transpose arcs (seed ${seed}, ${lang})`,
      await legend.isVisible() && new RegExp(`\\b${arcLabel} ·`).test(legendText), legendText);

    const diagonalTag = page.locator('#stage .tag.k-diag');
    const diagonalText = await diagonalTag.innerText();
    const slotLabel = lang === 'en' ? /^8 slots\b/ : /^8 格(?:\s|$)/;
    check(`the visible diagonal tag labels 8 structural slots (seed ${seed}, ${lang})`,
      await diagonalTag.isVisible() && slotLabel.test(diagonalText), diagonalText);
  }

  await page.setViewportSize(compactViewport);
  await settle(page);
  for (const [seed, , , arcs] of bounceSeeds) {
    await page.locator(`[data-psi="${seed}"]`).click();
    await settle(page);
    const presetNote = page.locator('#presetNote');
    const note = await presetNote.innerText();
    const arcCopy = lang === 'en'
      ? `${arcs} ${arcs ? 'supported ' : ''}transpose ${arcs === 1 ? 'arc' : 'arcs'},`
      : `${arcs} 条${arcs ? '支撑' : ''}转置弧，`;
    const fullTranspose = lang === 'en' ? 'full 64-slot M (28 swaps, 8 fixed)' : '全 64 格转置 M（28 对交换、8 格固定）';
    check(`Q13-1 compact #presetNote reports the drawn arcs and full transposition M (seed ${seed}, ${lang})`,
      await presetNote.isVisible() && new RegExp(`\\b${arcCopy}`).test(note) && note.includes(fullTranspose), note);
  }
}
await page.setViewportSize(desktopViewport);
await page.locator('[data-psi="0"]').click();
await page.locator('[data-lang-set="en"]').click();
await settle(page);

await pick(0);
await page.locator('[data-psi="1"]').click();
await settle(page);
check('switching to GHZ updates purity to 13/18', (await state()).psi === 1
  && (await page.locator('#roKeySub').textContent()).includes('13/18'));

const lens = page.locator('#lens');
const previousLens = await lens.getAttribute('aria-pressed');
await lens.click();
await settle(page);
check('the lens button toggles its pressed state', await lens.getAttribute('aria-pressed') !== previousLens);
await page.locator('[data-cam="side"]').click();
await settle(page);
check('the camera control applies the side view', (await state()).cam === 'side');
const ink = (await solidPixels(page))?.share;
check('the stage canvas draws after the controls change', ink > 0.001, String(ink));
const leftovers = await cjkLeftovers(page);
check('English controls and readouts have no CJK leakage', leftovers.length === 0, leftovers.join(' | '));

await page.context().close();

for (const lang of ['zh', 'en']) {
  const frame = await T.open(BOOK, ID, `?embed=1&lang=${lang}`, { viewport: { width: 320, height: 620 } });
  for (const width of [320, 334]) {
    await frame.setViewportSize({ width, height: 620 });
    await settle(frame);
    const overflow = await frame.evaluate(() => [document.documentElement, document.body]
      .map(element => element.scrollWidth - element.clientWidth));
    check(`the ${width}px book frame has [0, 0] document and body horizontal overflow (${lang})`,
      same(overflow, [0, 0]), JSON.stringify(overflow));
  }
  await frame.context().close();
}

check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
