import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as same } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'taiji-clifford-hopf-hexagram-fractran-sandbox';
const CHAPTER = 'ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates';
const SCENES = ['clifford', 'hopf', 'taiji', 'hexagram', 'fractran'];
const FRAMES = [2, 3, 8, 7, 6];
const PRIMES = [2, 3, 5, 7, 11, 13];
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303f\uff00-\uffef]/u;
const BAD_NUMBER = /\b(?:NaN|undefined)\b|=\s*≈/u;

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });

const entry = readRegistry(resolveBook(BOOK)).visualizations.find(({ id }) => id === ID);
const gids = entry.lean.map(({ gid }) => gid);
for (const lang of ['zh', 'en']) {
  const chapter = readFileSync(new URL(`../../${lang}/${CHAPTER}.md`, import.meta.url), 'utf8');
  const groups = [...chapter.matchAll(/^::: \{\.theorem #thm-ch38-taiji-[^\s]+ [^\n]*\blean="([^"]+)"/gm)]
    .map(([, lean]) => lean.split(/\s+/));
  const presets = [...chapter.matchAll(new RegExp(`^::: \\{\\.viz src="${ID}" preset="([^"]+)"`, 'gm'))]
    .map(([, preset]) => preset);
  check(`${lang} §38.18: both eight-theorem groups match the registry in order`,
    same(groups.map((group) => group.length), [8, 8]) && same(groups.flat(), gids));
  check(`${lang} §38.18: the five cited presets match the registry in order`,
    presets.length === 5 && same(presets, entry.presets));
}

function state(page) {
  return page.evaluate(() => window.TAIJI64_DEBUG.state());
}

async function click(page, selector) {
  await page.locator(selector).click();
  await settle(page);
}

function geometry({ lens, hud, ...rest }) {
  return rest;
}

async function captureCanvasText(page) {
  await page.evaluate(() => {
    window.taijiCanvasText = [];
    for (const method of ['fillText', 'strokeText']) {
      const draw = CanvasRenderingContext2D.prototype[method];
      CanvasRenderingContext2D.prototype[method] = function (value, ...args) {
        window.taijiCanvasText.push(String(value));
        return draw.call(this, value, ...args);
      };
    }
  });
}

async function checkText(page, lang, label) {
  const visible = await page.evaluate(() => {
    const text = [document.title, ...window.taijiCanvasText.splice(0)];
    const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const isVisible = (el) => el.checkVisibility({
      checkOpacity: true, checkVisibilityCSS: true
    });
    while (nodes.nextNode()) {
      const node = nodes.currentNode;
      if (node.textContent.trim() && !node.parentElement.closest('.langs') && isVisible(node.parentElement)) {
        text.push(node.textContent);
      }
    }
    for (const el of document.querySelectorAll('[aria-label], [title], [alt]')) {
      if (isVisible(el)) text.push(el.getAttribute('aria-label'), el.getAttribute('title'), el.getAttribute('alt'));
    }
    return text.filter(Boolean);
  });
  const bad = [...new Set(visible.filter((value) => BAD_NUMBER.test(value)))];
  check(`${label}: no NaN, undefined or = ≈ in DOM or canvas`, bad.length === 0, bad.join(' | '));
  if (lang === 'en') {
    // The selector always offers the native label for Chinese.
    const cjk = [...new Set([...await cjkLeftovers(page), ...visible.filter((value) => CJK.test(value))])];
    check(`${label}: no CJK in English content`, cjk.length === 0, cjk.join(' | '));
  }
}

const split = (snapshot) => same(snapshot.clifford.kPlus, ['1', '2']) && same(snapshot.clifford.kMinus, ['1', '2']);
const stillReadings = [
  (snapshot, reading) => split(snapshot) && reading.includes('κ₊ + κ₋ = 1'),
  (snapshot, reading) => snapshot.hopf.crossings === 1 && snapshot.hopf.crossingsMinus === 1 && reading.includes('Lk = +1'),
  (snapshot, reading) => snapshot.taiji.s === 1 && same(snapshot.taiji.exact, ['1', '1']) && reading.includes('= 1 · L'),
  (snapshot, reading) => same(snapshot.hexagram.mean, ['1', '4']) && reading.includes('⟨κ⟩ = 1/4'),
  (snapshot, reading) => snapshot.fractran.N === '30030' && reading.includes('N = 30030')
];

for (const lang of ['zh', 'en']) {
  const page = await T.open(BOOK, ID, `?lang=${lang}`, { locale: lang, reducedMotion: 'reduce' });
  await settle(page);
  await captureCanvasText(page);
  const cards = await page.locator('[data-preset]').evaluateAll((buttons) => buttons.map((button) => button.dataset.preset));
  check(`${lang}: the rail has the five registered presets`, cards.length === 5 && same(cards, entry.presets), cards.join(', '));
  if (lang === 'en') {
    const switchLabel = await page.locator('.langs').getAttribute('aria-label');
    const activeLanguage = (await page.locator('.langs [aria-pressed="true"]').innerText()).trim();
    check('en: the language switch is labeled Language and has EN selected',
      switchLabel === 'Language' && activeLanguage === 'EN', JSON.stringify({ switchLabel, activeLanguage }));
  }
  const readings = () => page.locator('#readouts output').allTextContents();
  const pressed = () => page.locator('#lens, #lensMirror').evaluateAll((buttons) =>
    buttons.map((button) => button.getAttribute('aria-pressed')));

  for (const [i, preset] of cards.entries()) {
    const label = `${lang} / ${preset}`;
    await click(page, `[data-preset="${preset}"]`);
    const before = await state(page);
    const values = await readings();
    check(`${label}: the card loads on its declared frame in the OmegaMath lens`,
      before.lens === 'omega' && before.scene === SCENES[i] && before.clock === FRAMES[i] && !before.playing
      && await page.locator(`[data-preset="${preset}"]`).getAttribute('aria-pressed') === 'true', JSON.stringify(before));
    await checkText(page, lang, `${label} / OmegaMath`);
    await click(page, '#lens');
    const after = await state(page);
    check(`${label}: the classical lens changes the labels and retains the state and numerical readouts`,
      after.lens === 'classical' && !same(after.hud, before.hud) && same(await pressed(), ['true', 'true'])
      && same(geometry(after), geometry(before)) && same(await readings(), values));
    await checkText(page, lang, `${label} / classical`);
    await click(page, '#lens');
    check(`${label}: switching back restores the OmegaMath lens`,
      same(await state(page), before) && same(await pressed(), ['false', 'false']) && same(await readings(), values));

    const still = await openStill(T, BOOK, ID, preset, lang);
    const parked = await state(still);
    check(`${label}: the print still shows the cited numerical reading`,
      parked.clock === FRAMES[i] && !parked.playing
      && stillReadings[i](parked, await still.locator('#roKey').textContent()));
    await still.context().close();
  }

  const boxes = await page.locator('#basis .lean:has([data-lean-gid])').evaluateAll((items) =>
    items.map((box) => ({
      gid: box.querySelector('[data-lean-gid]').dataset.leanGid,
      lean: box.querySelector('.ok').innerText.includes('LEAN ✓'),
      axiomFree: box.querySelector('.ok .af')?.innerText.trim() ?? ''
    })));
  const badge = lang === 'zh' ? '无公理' : 'Axiom-free';
  check(`${lang}: 16 Lean boxes match the GIDs with eight axiom-free badges and eight plain badges`,
    boxes.length === 16 && new Set(gids).size === 16 && same(boxes.map(({ gid }) => gid), gids)
    && boxes.every((box, i) => box.lean && (i < 8 ? box.axiomFree.endsWith(badge) : box.axiomFree === '')), JSON.stringify(boxes));
  await click(page, '#infoBtn');
  await checkText(page, lang, `${lang} theory drawer`);
  if (lang === 'zh') {
    const cayley = await page.locator('#drawerEvidence .lean:has([data-lean-gid$=".cayley_antipodal_closure"])').innerText();
    check('zh: the Cayley evidence uses 凯莱 in its visible text', cayley.includes('凯莱'), cayley);
  }

  const { trigrams, strata, mean, bench, words } = await page.evaluate(() => {
    const probe = window.TAIJI64_DEBUG;
    return { trigrams: probe.trigrams, strata: probe.strata, mean: probe.mean, bench: probe.bench, words: probe.words };
  });
  if (lang === 'en') {
    const octants = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [1, x, y, z])));
    const doubled = trigrams.map(({ d }) => d.map(Number));
    check('eight distinct octant trigrams have κ(1, u) = 1/4 and κ₊ = κ₋ = 1/2',
      same(doubled.map(String).sort(), octants.map(String).sort()) && bench.onTorus === 8
      && doubled.every(([w, x, y, z]) => {
        const norm = w ** 2 + x ** 2 + y ** 2 + z ** 2;
        return w ** 2 / norm === 1 / 4 && (w ** 2 + x ** 2) / norm === 1 / 2 && (y ** 2 + z ** 2) / norm === 1 / 2;
      }));

    const counts = [0, 0, 0, 0];
    let sum = 0;
    for (const a of octants) for (const b of octants) {
      counts[a.filter((sign, i) => sign !== b[i]).length]++;
      sum += (a.reduce((dot, sign, i) => dot + sign * b[i], 0) / 4) ** 2;
    }
    check('64 distinct bilateral operators: 8 + 24 + 24 + 8, with mean κ = 1/4',
      same(counts, [8, 24, 24, 8]) && same(strata.map(({ n }) => n), counts)
      && same(strata.map(({ kappa: [n, d] }) => Number(n) / Number(d)), [1, 1 / 4, 0, 1 / 4])
      && bench.distinct === 64 && bench.so4 === 64 && sum / 64 === 1 / 4 && same(mean, ['1', '4']));

    const primorial = PRIMES.reduce((product, p) => product * p, 1);
    const squarefreeStates = PRIMES.reduce((states, p) => states.concat(states.map((n) => n * p)), [1]);
    check('M₆ = 30030 has 64 squarefree register states and all 384 line flips halt after one step',
      primorial === 30030 && new Set(squarefreeStates).size === 64
      && squarefreeStates.every((n) => primorial % n === 0)
      && bench.regsOk && bench.ledger && bench.toggles === 384 && bench.toggleOk === 384);

    await page.keyboard.press('Escape');
    const gates = new Set();
    const conjugate = ([w, x, y, z]) => [w, -x, -y, -z];
    const expected = [[1, 1, 1, 1], [1, 1, 1, -1]];
    for (const selector of ['[data-tr="kun-qian"]', '[data-yao="2"]', '[data-yao="5"]']) {
      await click(page, selector);
      const { steps } = (await state(page)).fractran;
      for (const { side, gate } of steps.slice(1)) gates.add(`${side}:${gate}`);
      const first = steps[1];
      check(`live gate walk ${selector}: the first step is left multiplication by the chosen Hurwitz generator`,
        first.side === 1 && same(first.q.map(Number), expected[first.gate - 1]));
      const right = steps.find(({ side }) => side === 2);
      check(`live gate walk ${selector}: the raw right step multiplies by a conjugate generator`,
        right && same(right.raw.map(Number), multiply(expected[first.gate - 1], conjugate(expected[right.gate - 1]))));
    }
    check('the two left and two right Hurwitz rotor gates occur in live walks and generate 24 units',
      same([...gates].sort(), ['1:1', '1:2', '2:1', '2:2'])
      && words.units === 24 && words.classes === 12 && bench.walksOk && bench.beatsOk);
  }
  await page.context().close();
}

function multiply([a, b, c, d], [w, x, y, z]) {
  return [
    a * w - b * x - c * y - d * z,
    a * x + b * w + c * z - d * y,
    a * y - b * z + c * w + d * x,
    a * z + b * y - c * x + d * w
  ];
}

check('zero shared quality warnings', T.warnings.length === 0, JSON.stringify(T.warnings));
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
