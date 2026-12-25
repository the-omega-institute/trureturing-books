import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, session, settle, solidPixels, stageFirstChecks,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'past-goal-intersection-now-42-sandbox';
const CHAPTER = 'ch38-s25-past-goal-intersection-is-now-42';
const LEDGER = 'appendix-a-s03-verbatim-ledger';
const CARDS = [
  ['base4-orthogonal-planes-now-42-lock', 'planes', /42 = 222₄ = 101010₂.*21/u],
  ['horizon-complement-pauli-no11-ceiling-42', 'pauli', /21.*42.*11.*43.*63/u],
  ['prime-2-3-7-hurwitz-gap-one-fortysecond', 'primes', /2 × 3 × 7.*21.*14.*6.*1\/42/u],
  ['catalan-c5-dyck-parenthesization-tree-42', 'catalan', /14 \+ 5 \+ 4 \+ 5 \+ 14 = 42/u],
  ['dottie-42deg-and-bigint-three-cubes-42', 'cubes', /42°.*43°.*360°.*51.*49.*42/u],
];
const PAIRS = [['p0g1', 0, 7], ['p7g0', 7, 0], ['p2g5', 2, 5]];
const TRIPLES = [[2, 3, 7], [2, 3, 8], [2, 4, 5], [3, 3, 4], [2, 3, 6]];
const range = (length) => Array.from({ length }, (_, index) => index);
const padded = (value, radix, width) => value.toString(radix).padStart(width, '0');
const fields = (object, names) => names.map((name) => object[name]);
const source = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const bookFile = (lang, slug) => source(`../../${lang}/${slug}.md`);
const CJK = /[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u;
const T = await session();
const { check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const read = (page) => page.evaluate(() => window.__NOW_42_LAB__.state);
const options = (lang, viewport) => ({ locale: lang === 'zh' ? 'zh-CN' : 'en-US', viewport });

function planesChecks(audits) {
  // Recover the two addresses from base-four digits, without using the page's masks.
  const addresses = range(64).map((word) => {
    const digits = Array.from(padded(word, 4, 3), Number);
    return {
      word,
      past: parseInt(digits.map((digit) => digit % 2).join(''), 2),
      goal: parseInt(digits.map((digit) => Math.floor(digit / 2)).join(''), 2),
      lattice: digits.reverse().map((digit) => 2 * digit - 3),
    };
  });
  const plane = (axis, address) => addresses.filter((row) => row[axis] === address).map(({ word }) => word);
  const meet = (p, g) => plane('past', p).filter((word) => plane('goal', g).includes(word));
  const meets = range(8).flatMap((p) => range(8).map((g) => meet(p, g)));
  check('base-four oracle finds one word per pair', meets.every((intersection) => intersection.length === 1));
  equal('base-four oracle covers all 64 words exactly once', meets.flat().sort((a, b) => a - b), range(64));
  for (const [index, [key, p, g]] of PAIRS.entries()) {
    const audit = audits[index];
    const [word] = meet(p, g);
    const antipode = 63 - word;
    equal(`${key} measures the exact past plane`, audit.past, plane('past', p));
    equal(`${key} measures the exact goal plane`, audit.goal, plane('goal', g));
    equal(`${key} computes the singleton meet and its formula`, fields(audit, ['meet', 'formula', 'formulaAgrees']),
      [[word], word, true]);
    equal(`${key} audits all 64 singleton meets`, fields(audit, ['allPairsSingleton', 'allPairsFormula', 'distinctMeets']),
      [true, true, new Set(meets.flat()).size]);
    equal(`${key} reports addresses and complementary coordinates`, fields(audit,
      ['p', 'g', 'base4', 'binary', 'lattice', 'antipode', 'antipodeBase4', 'antipodeBinary', 'antipodeLattice', 'sum', 'xor']),
    [padded(p, 2, 3), padded(g, 2, 3), padded(word, 4, 3), padded(word, 2, 6), addresses[word].lattice,
      antipode, padded(antipode, 4, 3), padded(antipode, 2, 6), addresses[antipode].lattice, 63, 63]);
  }
  equal('published plane witnesses meet at 42, 21 and 38', audits.map(({ meet }) => meet), [[42], [21], [38]]);
}

function pauliChecks(audit) {
  const words = range(64).map((word) => padded(word, 2, 6));
  const admissible = range(64).filter((word) => !words[word].includes('11'));
  const complements = range(64).reverse().filter((word) =>
    range(3).every((axis) => words[word][axis] !== words[word][axis + 3]));
  const weights = complements.map((word) => words[word].split('1').length - 1);
  const survivors = admissible.filter((word) => complements.includes(word));
  const lock = survivors.filter((word) => Math.floor(word / 8) > word % 8);
  const collisions = { '[1:0]': [43], '[3:2]': [44, 45, 46, 47], '[5:4]': range(16).map((i) => 48 + i) };
  const fib = [0, 1];
  while (fib.length <= 9) fib.push(fib.at(-2) + fib.at(-1));
  equal('No-11 classifies all 64 words by the adjacent substring', audit.admissible, admissible);
  equal('No-11 roster has 21 words and ceiling 42', fields(audit, ['count', 'dpCount', 'fib8', 'max', 'blocked']),
    [21, admissible.length, fib[8], Math.max(...admissible), words.length - admissible.length]);
  equal('complement words are the eight positive multiples of 7 below 64',
    audit.complements, range(8).map((i) => 7 * (8 - i)));
  equal('complement pairs have weight 3 and density 3/6 = 1/2',
    fields(audit, ['complements', 'complementWeights', 'complementDensity']), [complements, weights, '3/6']);
  equal('No-11 ∩ complements is {21, 42} and q > d locks 42', fields(audit, ['survivors', 'lock', 'lockQD']),
    [survivors, lock, [[5, 2]]]);
  equal('all 43–63 words collide in their first aligned 11 block',
    fields(audit, ['collision', 'collisionCounts', 'ceilingBlocked', 'alignedCollisions']),
    [collisions, Object.values(collisions).map((group) => group.length), true, true]);
  check('collision oracle confirms each assigned block in binary', Object.entries(collisions).every(([label, group]) => {
    const start = 5 - Number(label[1]);
    return group.every((word) => words[word].slice(start, start + 2) === '11'
      && !words[word].slice(0, start).match(/^(?:..)*11/u));
  }));
  equal('Zeckendorf ceiling is 34 + 8 = F₉ + F₆',
    fields(audit, ['zeckendorf', 'zeckendorfIndices', 'zeckendorfSum', 'zeckendorfNonAdjacent']),
    [[fib[9], fib[6]], [9, 6], 42, true]);
  equal('Cassini gives 4 × 42 = 168 = 13² − 1',
    fields(audit, ['fourTimes', 'eightTimes', 'thirteenSquareMinusOne', 'cassini']),
    [4 * 42, fib[6] * fib[8], fib[7] ** 2 - 1, { n: 6, value: fib[6] * fib[8] - fib[7] ** 2, expected: -1, ok: true }]);
}

function fraction(numerator, denominator) {
  const gcd = (a, b) => b === 0n ? a : gcd(b, a % b);
  const divisor = gcd(numerator < 0n ? -numerator : numerator, denominator);
  return divisor === denominator ? String(numerator / divisor) : `${numerator / divisor}/${denominator / divisor}`;
}

function split([a, b, c]) {
  const volume = a * b * c;
  const parts = [b * c, a * c, a * b];
  const rest = volume - parts.reduce((sum, part) => sum + part, 0);
  return { volume, parts, rest, gap: fraction(BigInt(rest), BigInt(volume)) };
}

function primesChecks(audits) {
  // With a=b=2 the deficit is negative. Each remaining positive branch is
  // bounded below by its smallest ordered triple, since δ grows in each argument.
  const branchMinima = [[2, 3, 7], [2, 3, 8], [2, 4, 5], [2, 5, 5], [3, 3, 4], [3, 4, 4], [4, 4, 4]];
  const [minimum, ...otherMinima] = branchMinima.map(split);
  check('the ordered positive branches give a unique global minimum',
    minimum.rest === 1 && minimum.volume === 42 && otherMinima.every(({ rest, volume }) => rest * minimum.volume > volume));
  for (const [index, triple] of TRIPLES.entries()) {
    const audit = audits[index];
    const { volume, parts, rest, gap } = split(triple);
    equal(`${triple.join('-')} gives its exact brick split and unit-fraction gap`,
      fields(audit, ['triple', 'N', 'parts', 'residual', 'deficit', 'residualIsNDeficit', 'sumToOne']),
      [triple, volume, parts, rest, gap, true, true]);
    equal(`${triple.join('-')} audit identifies the unique global 1/42 minimum`,
      fields(audit, ['minimum', 'minimumAt', 'minimumUnique', 'flat']),
      [minimum.gap, [[2, 3, 7]], true, [[2, 3, 6], [2, 4, 4], [3, 3, 3]]]);
  }
  equal('2 × 3 × 7 splits into 21 + 14 + 6 + 1 = 42',
    [...audits[0].parts, audits[0].residual, audits[0].N], [21, 14, 6, 1, 42]);
}

function catalanChecks(audits) {
  const choose = (n, k) => range(k).reduce((count, i) => count * (n - i) / (i + 1), 1);
  const catalan = range(6).map((n) => choose(2 * n, n) / (n + 1));
  const sectorSizes = range(5).map((i) => catalan[i] * catalan[4 - i]);
  equal('Catalan counts from the binomial formula', catalan, [1, 1, 2, 5, 14, 42]);
  equal('root split product counts', sectorSizes, [14, 5, 4, 5, 14]);
  const heights = (word) => {
    const path = [0];
    for (const step of word) path.push(path.at(-1) + (step === 'U' ? 1 : -1));
    return path;
  };
  const loops = range(2 ** 10).map((word) => padded(word, 2, 10).replaceAll('0', 'D').replaceAll('1', 'U'))
    .filter((word) => { const path = heights(word); return path.at(-1) === 0 && Math.min(...path) === 0; });
  const subscript = '₀₁₂₃₄₅₆';
  const decode = (word, firstLeaf) => {
    if (!word) return `A${subscript[firstLeaf]}`;
    const pivot = heights(word).indexOf(0, 1);
    return `(${decode(word.slice(1, pivot - 1), firstLeaf)}${decode(word.slice(pivot), firstLeaf + pivot / 2)})`;
  };
  const expected = new Map(loops.map((word) => [word, decode(word, 1).slice(1, -1)]));
  equal('all 42 audited trees map onto the 42 different legal Dyck loops',
    audits.map(({ tree }) => tree.dyck).sort(), [...expected.keys()].sort());
  for (const [index, audit] of audits.entries()) {
    const { tree } = audit;
    check(`tree ${index} reports a legal Dyck word`, expected.has(tree.dyck), tree.dyck);
    if (!expected.has(tree.dyck)) continue;
    const path = heights(tree.dyck);
    const sector = path.indexOf(0, 1) / 2;
    const offset = sectorSizes.slice(0, sector - 1).reduce((sum, count) => sum + count, 0);
    equal(`tree ${index} and its inverse Dyck decoding agree`,
      fields(tree, ['index', 'bracket', 'heights', 'sector', 'local', 'sectorSize', 'ups', 'leaves', 'nonNegative']),
      [index, expected.get(tree.dyck), path, sector, index - offset, sectorSizes[sector - 1], 5, 6, true]);
    equal(`tree ${index} reports all Catalan counts and sector sizes`,
      fields(audit, ['catalan', 'C5', 'binom10_5', 'ratio', 'trees', 'sectors', 'sectorFormula', 'sectorSum', 'dyckWords', 'treeWordsDistinct', 'bijection']),
      [catalan, 42, 252, 42, 42, sectorSizes, sectorSizes, 42, loops.length, new Set(expected.values()).size, true]);
  }
}

function cubesChecks(audit) {
  const n = 739n, d = 1000n, m = 37n, e = 50n;
  // Clear the Taylor denominators before doing the arithmetic.
  const lower = 720n * (d - n) * d ** 5n - 360n * n ** 2n * d ** 4n + 30n * n ** 4n * d ** 2n - n ** 6n;
  const upper = 24n * (e - m) * e ** 3n - 12n * m ** 2n * e ** 2n + m ** 4n;
  check('scaled Taylor numerators have the published exact values and signs',
    lower === 101004823138270439n && upper === -195839n);
  equal('Dottie audit uses the exact lower and upper Taylor numerators',
    fields(audit.dottie, ['a', 'b', 'lowerNumerator', 'upperNumerator', 'lowerPositive', 'upperNegative']),
    ['739/1000', '37/50', String(lower), String(upper), true, true]);
  const lo = [180n * n * 7n, d * 22n], hi = [180n * m * 71n, e * 223n];
  check('rational π bounds give degree endpoints strictly between 42 and 43', 42n * lo[1] < lo[0] && hi[0] < 43n * hi[1]);
  equal('Dottie degree bounds and 360° floor',
    fields(audit.dottie, ['piBounds', 'degLow', 'degHigh', 'floor42', 'floor', 'unit']),
    [['223/71', '22/7'], fraction(...lo), fraction(...hi), true, 42, '360°']);
  const inputs = [-80538738812075974n, 80435758145817515n, 12602123297335631n];
  const [x3, y3, z3] = inputs.map((input) => input ** 3n);
  const total = x3 + y3 + z3;
  const left = String(-x3), right = String(y3 + z3);
  const shared = [...left].findIndex((digit, i) => digit !== right[i]);
  check('signed BigInt cubes sum to exactly 42', total === 42n);
  equal('three-cube audit preserves the exact inputs, lengths and sum',
    fields(audit, ['x', 'y', 'z', 'digits', 'sum', 'isFortyTwo']),
    [...inputs.map(String), [left.length, String(y3).length, String(z3).length], String(total), true]);
  equal('cancellation retains 49 shared leading digits and the 66 − 24 residue',
    fields(audit, ['negX', 'yz', 'sharedLeading', 'sharedPrefix', 'suffixYZ', 'suffixNegX', 'residual', 'residualMatches']),
    [left, right, 49, left.slice(0, shared), '66', '24', 42, true]);
}

async function arithmeticChecks(page) {
  const audits = await page.evaluate(({ pairs, triples }) => {
    const lab = window.__NOW_42_LAB__;
    return {
      planes: pairs.map((key) => lab.planesAudit(key)),
      pauli: lab.pauliAudit(),
      primes: triples.map((key) => lab.primesAudit(key)),
      catalan: Array.from({ length: 42 }, (_, index) => lab.catalanAudit(index)),
      cubes: lab.cubesAudit(),
    };
  }, { pairs: PAIRS.map(([key]) => key), triples: TRIPLES.map((triple) => triple.join('-')) });
  planesChecks(audits.planes);
  pauliChecks(audits.pauli);
  primesChecks(audits.primes);
  catalanChecks(audits.catalan);
  cubesChecks(audits.cubes);
}

async function layoutChecks(lang) {
  const page = await T.open(BOOK, ID, `?lang=${lang}`, options(lang, { width: 320, height: 844 }));
  try {
    for (const width of [320, 375, 390, 740, 1280, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await settle(page);
      equal(`${lang} ${width}px has zero horizontal overflow`, await overflowX(page), 0);
      if (lang === 'en') equal(`English ${width}px has zero visible CJK`, await cjkLeftovers(page), []);
    }
  } finally {
    await page.context().close();
  }
  const embed = await T.open(BOOK, ID, `?lang=${lang}&embed=1`, options(lang, { width: 740, height: 620 }));
  try {
    await settle(embed);
    const tour = await embed.locator('.tour').boundingBox();
    check(`${lang} compact 740 × 620 embed keeps the tour bottom within 620`,
      tour && tour.y + tour.height <= 620, JSON.stringify(tour));
    equal(`${lang} compact embed has zero horizontal overflow`, await overflowX(embed), 0);
  } finally {
    await embed.context().close();
  }
}

async function figureChecks(lang, id, scene, endpoint) {
  const page = await T.open(BOOK, ID, `?lang=${lang}&embed=1&preset=${id}`, options(lang, { width: 334, height: 500 }));
  try {
    for (const width of [334, 740]) {
      const prefix = `${lang} cited ${scene} ${width} × 500`;
      await page.setViewportSize({ width, height: 500 });
      await settle(page);
      equal(`${prefix} opens at the paused endpoint`,
        [...fields(await read(page), ['preset', 'scene', 'lambda', 'playing']), await page.evaluate(() => window.TRV.figure)],
        [id, scene, 1, false, true]);
      for (const selector of ['#tourBody .tour-note', '#presetNote']) {
        const caption = await page.locator(selector).textContent();
        check(`${prefix} ${selector} qualifies the MODEL endpoint`,
          /MODEL.*λ\s*=\s*1/u.test(caption) && endpoint.test(caption), caption);
      }
      equal(`${prefix} has zero scripted subscripts or superscripts in the rendered figure`,
        await page.locator('sub:visible, sup:visible, #presetNote sub, #presetNote sup').count(), 0);
      check(`${prefix} hides the lens switch`, await page.locator('#lensToggleBtn').isHidden());
      const solid = await solidPixels(page);
      check(`${prefix} visibly draws a lit 3D body`, solid && solid.share > 0.01 && solid.spread >= 0.04,
        JSON.stringify(solid));
      equal(`${prefix} has zero horizontal overflow`, await overflowX(page), 0);
      if (lang === 'en') equal(`${prefix} has zero visible CJK`, await cjkLeftovers(page), []);
    }
  } finally {
    await page.context().close();
  }
}

async function handleChecks(page, lang) {
  await page.evaluate(() => window.__NOW_42_LAB__.setState({ scene: 'planes', lambda: 0.75 }));
  await settle(page);
  const handle = page.locator('#stageHandle');
  const start = await page.evaluate(() => window.__NOW_42_LAB__.handleBox());
  check(`${lang} the stage handle is visible`, !!start);
  if (!start) return;
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  try {
    check(`${lang} pointer press starts dragging`, await handle.evaluate((el) => el.classList.contains('dragging')));
    for (const target of [0.5, 0.25]) {
      const [dx, dy] = await page.evaluate((lambda) => {
        const lab = window.__NOW_42_LAB__;
        const from = lab.anchorPoint(0.75), to = lab.anchorPoint(lambda);
        return [to.x - from.x, to.y - from.y];
      }, target);
      await page.mouse.move(start.x + dx, start.y + dy, { steps: 4 });
      const { lambda, playing } = await read(page);
      check(`${lang} pointer drag updates λ to ${target}`, Math.abs(lambda - target) <= 0.02 && !playing, String(lambda));
    }
  } finally {
    await page.mouse.up();
  }
  check(`${lang} pointer release ends dragging`, await handle.evaluate((el) => !el.classList.contains('dragging')));
  await page.evaluate(() => window.__NOW_42_LAB__.setState({ lambda: 0.5 }));
  for (const [key, target] of [['ArrowRight', 0.52], ['ArrowUp', 0.54], ['ArrowLeft', 0.52], ['ArrowDown', 0.5]]) {
    await handle.press(key);
    equal(`${lang} stage handle ${key} updates λ`, (await read(page)).lambda, target);
  }
}

const CHOICES = {
  planes: { pair: PAIRS.map(([key]) => key) },
  pauli: { filter: ['all64', 'complement8', 'pauli21', 'blocked43_63'], witness: ['w42', 'w21', 'w43', 'w56'] },
  primes: { triple: TRIPLES.map((triple) => triple.join('-')), bview: ['42brick', 'landscape'] },
  catalan: { sector: [1, 2, 3, 4, 5] },
  cubes: { focus: ['both', 'dottie42', 'cubes42'], probe: ['n42', 'mod9block', 'turnUnit'] },
};

async function chipChecks(page, lang, scene) {
  for (const [kind, values] of Object.entries(CHOICES[scene])) {
    for (const value of values) {
      const button = page.locator(`#choiceChips [data-${kind}="${value}"]`);
      await button.click();
      await settle(page);
      equal(`${lang} ${scene} selects ${kind} ${value}`, [
        (await read(page))[kind], await button.getAttribute('aria-pressed'),
        await page.locator(`#choiceChips [data-${kind}][aria-pressed="true"]`).count(),
      ], [value, 'true', 1]);
    }
  }
  if (scene === 'planes') {
    const button = page.locator('#linkBtn');
    for (const active of [false, true]) {
      await button.click();
      await settle(page);
      equal(`${lang} antipode link toggles to ${active}`, [(await read(page)).link, await button.getAttribute('aria-pressed')],
        [active, String(active)]);
    }
  }
  if (scene === 'catalan') {
    const { tree, sector } = await read(page);
    for (const [selector, index] of [['#treeNext', tree + 1], ['#treePrev', tree]]) {
      await page.locator(selector).click();
      equal(`${lang} ${selector} steps within the chosen sector`, fields(await read(page), ['tree', 'sector']), [index, sector]);
    }
  }
}

async function positiveDeficitCheck(locator, name) {
  const text = await locator.innerText();
  const positiveDeficit = /δ > 0(?=$|[\s(（]|[,，](?!\d))/u;
  const sumBelowOne = /1\/a \+ 1\/b \+ 1\/c < 1(?=$|[\s)）]|[,，](?!\d))/u;
  check(`${name} visibly restricts branch bounds to δ > 0 and 1/a + 1/b + 1/c < 1`,
    await locator.isVisible() && positiveDeficit.test(text) && sumBelowOne.test(text), text);
}

async function drawerChecks(page, lang) {
  const opener = page.locator('#infoBtn');
  await opener.focus();
  await page.keyboard.press('Enter');
  const dialog = page.locator('#drawer').getByRole('dialog');
  check(`${lang} Enter opens the modal drawer`, await dialog.isVisible() && await dialog.getAttribute('aria-modal') === 'true');
  await positiveDeficitCheck(dialog.locator(`.${lang} ol > li:nth-child(3)`), `${lang} drawer prime paragraph`);
  const focus = () => page.evaluate(() => {
    const app = document.querySelector('#app');
    return [document.activeElement.id, app.inert, app.getAttribute('aria-hidden')];
  });
  equal(`${lang} drawer starts on Close and disables the page behind it`, await focus(), ['drawerClose', true, 'true']);
  const last = dialog.locator('a[href]:visible, button:visible').last();
  await page.keyboard.press('Shift+Tab');
  check(`${lang} Shift+Tab wraps to the last drawer control`, await last.evaluate((el) => document.activeElement === el));
  await page.keyboard.press('Tab');
  equal(`${lang} Tab wraps back to Close`, await focus(), ['drawerClose', true, 'true']);
  if (lang === 'en') equal('English drawer has zero visible CJK', await cjkLeftovers(page), []);
  await page.keyboard.press('Escape');
  check(`${lang} Escape closes the drawer`, await dialog.isHidden());
  equal(`${lang} Escape restores focus and interaction`, await focus(), ['infoBtn', false, null]);
  await opener.click();
  await page.locator('#drawerClose').click();
  check(`${lang} the Close button closes the drawer`, await dialog.isHidden());
}

function sourceChecks() {
  for (const [slug, minimum] of [[CHAPTER, 206], [LEDGER, 187]]) {
    const lines = (lang) => bookFile(lang, slug).replace(/\r?\n$/u, '').split(/\r?\n/u).length;
    const zh = lines('zh');
    equal(`${slug} has bilingual line parity`, lines('en'), zh);
    check(`${slug} has at least ${minimum} lines`, zh >= minimum, `got ${zh}`);
  }
}

async function evidenceChecks(page, lang) {
  const chapter = bookFile(lang, CHAPTER), ledger = bookFile(lang, LEDGER);
  const embeds = [...chapter.matchAll(/\{\.viz src="([^"]+)"(?: preset="([^"]+)")? height="(\d+)"/gu)];
  equal(`${lang} section embeds the five cited cards and the complete lab`, embeds.map((m) => m.slice(1)),
    [...CARDS.map(([id]) => [ID, id, '500']), [ID, undefined, '620']]);
  if (lang === 'en') check('English section and ledger have zero CJK', !CJK.test(chapter + ledger));
  const ledgerRow = ledger.split('\n').find((line) => line.startsWith('| **A177**'));
  const cells = (ledgerRow ?? '').split('|').slice(1, -1);
  equal(`${lang} A177 has four cells`, cells.length, 4);
  check(`${lang} A177 cites the lab by inline code`, cells[2]?.includes('`' + ID + '`'));
  equal(`${lang} A177 lists seven chapter links`, [...(cells[3] ?? '').matchAll(/\]\([^)]+\.md(?:#[^)]+)?\)/gu)].length, 7);

  const registry = JSON.parse(source('../visualizations.json')).visualizations.find(({ id }) => id === ID);
  const lock = JSON.parse(source('../../../../trureturing.lock.json'));
  const boxes = await page.locator('#basis .lean:has(a[data-lean-gid])').evaluateAll((items) => items.map((box) => {
    const link = box.querySelector('a[data-lean-gid]'), badge = box.querySelector('.ok');
    const swatch = box.appendChild(document.createElement('span'));
    const [blue, green] = ['--tr-axiom-free', '--ok'].map((token) => {
      swatch.style.color = `var(${token})`;
      return getComputedStyle(swatch).color;
    });
    swatch.remove();
    const af = !!badge.querySelector('.af');
    return [link.dataset.leanGid, link.href, af, blue !== green && getComputedStyle(badge).color === (af ? blue : green)];
  }));
  const gids = boxes.map(([gid]) => gid);
  const chapterGids = [...chapter.matchAll(/\blean="([^"]+)"/gu)].flatMap(([, list]) => list.split(',').map((gid) => gid.trim()));
  equal(`${lang} 22 unique basis GIDs match the registry and chapter`, [new Set(gids).size, gids, gids.slice().sort()],
    [22, registry.lean.map(({ gid }) => gid), chapterGids.sort()]);
  equal(`${lang} basis has eight blue .af badges and fourteen green badges`, boxes.map(([, , af, color]) => [af, color]),
    [...Array(8).fill([true, true]), ...Array(14).fill([false, true])]);
  for (const [gid, href, af] of boxes) {
    const declaration = lock.declarations[gid];
    const expectedHref = `https://github.com/${lock.repo}/blob/${lock.commit}/${declaration?.module}.lean#L${declaration?.line}`;
    equal(`${lang} ${gid} links to the exact frozen theorem and has the matching axiom classification`,
      [href, declaration?.kind, af], [expectedHref, 'theorem', Array.isArray(declaration?.axioms) && declaration.axioms.length === 0]);
  }
  equal(`${lang} basis labels the four epistemic boxes`, await page.locator('#basis :is(.num,.argued,.model,.open) .ok').allTextContents(),
    ['NUM', 'ARGUED', 'MODEL', 'OPEN']);
  await positiveDeficitCheck(page.locator(`#basis .lean.argued .${lang}`), `${lang} ARGUED basis`);
  await positiveDeficitCheck(page.locator(`#basis .lean.num .${lang} [data-bench="primes"]`), `${lang} NUM prime benchmark`);
  equal(`${lang} registry preserves the card order and localized theory link`, [registry.code, registry.presets, registry.capture_lock,
    registry.theory[0][lang === 'en' ? 'href_en' : 'href']],
  ['OMEGA//NOW-42', CARDS.map(([id]) => id), 'links', `../${lang}/${CHAPTER}.html#${chapter.match(/\{#([^}]+)\}/u)[1]}`]);
  equal(`${lang} registry titles match the visible card titles`, registry.presets.map((id) => registry.preset_titles[id][lang]),
    await page.locator(`#presets [data-preset] .cn.${lang}`).allTextContents());
}

async function labChecks(lang) {
  const page = await T.open(BOOK, ID, `?lang=${lang}`, options(lang));
  try {
    await handleChecks(page, lang);
    for (const [id, scene] of CARDS) {
      const card = page.locator(`#presets [data-preset="${id}"]`);
      await card.click();
      equal(`${lang} ${scene} card selects the matching stage`,
        [...fields(await read(page), ['preset', 'scene']), await card.getAttribute('aria-pressed')], [id, scene, 'true']);
      const lens = page.locator('#lensToggleBtn');
      for (const target of ['phys', 'alg']) {
        await lens.click();
        await settle(page);
        equal(`${lang} ${scene} lens toggle selects ${target} and preserves the selected card and scene`,
          [...fields(await read(page), ['preset', 'scene', 'lens']), await lens.getAttribute('aria-pressed')],
          [id, scene, target, String(target === 'phys')]);
        if (scene === 'primes' && target === 'alg') {
          await positiveDeficitCheck(page.locator('#hudSub'), `${lang} primes arithmetic HUD`);
        }
      }
      await chipChecks(page, lang, scene);
      if (lang === 'en') equal(`English ${scene} has zero visible CJK after toggles`, await cjkLeftovers(page), []);
    }
    await evidenceChecks(page, lang);
    await drawerChecks(page, lang);
  } finally {
    await page.context().close();
  }
}

try {
  sourceChecks();
  await T.goto(BOOK, ID, '?lang=en');
  await arithmeticChecks(T.page);
  await stageFirstChecks(T, BOOK, ID, { solid: true });
  for (const lang of ['zh', 'en']) {
    await layoutChecks(lang);
    await labChecks(lang);
    for (const card of CARDS) await figureChecks(lang, ...card);
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console, page or request errors', T.errors, []);
  await T.finish();
}
