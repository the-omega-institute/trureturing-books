import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as same } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'minimal-arc-body-riemann-seesaw-sandbox';
const CHAPTER = 'ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw';
const SCENES = ['waist', 'ramp', 'gram', 'seesaw', 'tear'];
const FRAMES = [5, 4, 3, 3, 2];
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303f\uff00-\uffef]/u;
const BAD_NUMBER = /\b(?:NaN|undefined)\b|=\s*≈/u;

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });

const entry = readRegistry(resolveBook(BOOK)).visualizations.find(({ id }) => id === ID);
const gids = entry.lean.map(({ gid }) => gid);

for (const lang of ['zh', 'en']) {
  const chapter = readFileSync(new URL(`../../${lang}/${CHAPTER}.md`, import.meta.url), 'utf8');
  const groups = [...chapter.matchAll(/^::: \{\.theorem\b[^\n]*\blean="([^"]+)"/gm)]
    .map(([, lean]) => lean.trim().split(/\s+/));
  const presets = [...chapter.matchAll(new RegExp(`^::: \\{\\.viz src="${ID}" preset="([^"]+)"`, 'gm'))]
    .map(([, preset]) => preset);
  check(`${lang} §31.9: the eight- and ten-theorem groups match the registry in order`,
    same(groups.map((group) => group.length), [8, 10]) && same(groups.flat(), gids));
  check(`${lang} §31.9: the five cited presets match the registry in order`,
    presets.length === 5 && same(presets, entry.presets));
}

const snapshot = (page) => page.evaluate(() => window.ARC_RH_DEBUG.snapshot());
const readouts = (page) => page.locator('#readouts output').allTextContents();
const lensButtons = (page) => page.locator('#lens, #lensMirror').evaluateAll((buttons) =>
  buttons.map((button) => button.getAttribute('aria-pressed')));

function geometry({ lens, hud, ...state }) {
  return state;
}

async function click(page, selector) {
  await page.locator(selector).click();
  await settle(page);
}

async function captureCanvasText(page) {
  await page.evaluate(() => {
    window.arcRhCanvasText = new Set();
    for (const method of ['fillText', 'strokeText']) {
      const draw = CanvasRenderingContext2D.prototype[method];
      CanvasRenderingContext2D.prototype[method] = function (value, ...args) {
        window.arcRhCanvasText.add(String(value));
        return draw.call(this, value, ...args);
      };
    }
  });
}

async function checkText(page, lang, label) {
  const content = await page.evaluate(() => {
    const canvas = [...window.arcRhCanvasText];
    window.arcRhCanvasText.clear();
    const text = [document.title, ...canvas];
    const isVisible = (el) => !el.closest('.langs') && el.checkVisibility({
      checkOpacity: true, checkVisibilityCSS: true
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.textContent.trim() && isVisible(node.parentElement)) text.push(node.textContent);
    }
    for (const el of document.querySelectorAll('[aria-label], [title], [alt]')) {
      if (isVisible(el)) text.push(el.getAttribute('aria-label'), el.getAttribute('title'), el.getAttribute('alt'));
    }
    return { text: [...new Set(text.filter(Boolean))], canvas: canvas.length };
  });
  const bad = content.text.filter((value) => BAD_NUMBER.test(value));
  check(`${label}: no NaN, undefined or = ≈ in DOM or canvas`, bad.length === 0, bad.join(' | '));
  if (lang === 'en') {
    const cjk = content.text.filter((value) => CJK.test(value));
    check(`${label}: no CJK in English content`, cjk.length === 0, cjk.join(' | '));
  }
  return content.canvas;
}

const stillReadings = [
  ({ waist }, text) => waist.n === 6 && Math.abs(waist.cayleyNorm - 1) < 1e-12
    && text.includes('‖(ρ₆ − 1)/ρ₆‖ = 1 · w₊′(1/2) = 0'),
  ({ ramp }, text) => same(ramp.exact, ['1', '1']) && same(ramp.jump, ['0', '1'])
    && text.includes('Δw′(1/2) = 0'),
  ({ gram }, text) => gram.onFloor && same(gram.value, ['1', '4']) && same(gram.floor, ['1', '4'])
    && text.includes('detGram3 = 1/4 ≥ 1/4'),
  ({ seesaw }, text) => seesaw.X === 64 && seesaw.m === 8 && same(seesaw.exact.total, ['16', '1'])
    && text.includes('8 + 8 = 16 = 2√64'),
  ({ tear }, text) => same(tear.exact.delta, ['1', '6']) && tear.rOut > 1 && tear.rIn < 1 && tear.lamMin < 0
    && text.includes('16 − 4 = 12')
];

for (const lang of ['zh', 'en']) {
  const page = await T.open(BOOK, ID, `?lang=${lang}`, { locale: lang, reducedMotion: 'reduce' });
  await settle(page);
  await captureCanvasText(page);
  const buttons = page.locator('#rail button[data-preset]');
  const cards = await buttons.evaluateAll((items) => items.map((button) => button.dataset.preset));
  check(`${lang}: the rail has the five registered presets`, cards.length === 5 && same(cards, entry.presets));
  if (lang === 'en') {
    const label = await page.locator('.langs').getAttribute('aria-label');
    const selected = await page.locator('.langs button[aria-pressed="true"]').allTextContents();
    check('en: the language switch is labeled Language and has EN selected', label === 'Language' && same(selected, ['EN']));
  }

  for (const [i, preset] of entry.presets.entries()) {
    const label = `${lang} / ${preset}`;
    const selector = `#rail button[data-preset="${preset}"]`;
    await click(page, selector);
    const before = await snapshot(page);
    const values = await readouts(page);
    check(`${label}: the card loads on its declared frame in the OmegaMath lens`,
      before.lens === 'omega' && before.scene === SCENES[i] && before.clock === FRAMES[i] && !before.playing
      && await page.locator(selector).getAttribute('data-still') === String(FRAMES[i])
      && await page.locator(selector).getAttribute('aria-pressed') === 'true', JSON.stringify(before));
    const omegaCanvas = await checkText(page, lang, `${label} / OmegaMath`);

    await click(page, '#lens');
    const after = await snapshot(page);
    check(`${label}: the seesaw lens changes HUD labels and preserves geometry and numerical readouts`,
      after.lens === 'seesaw2026' && after.hud.big !== before.hud.big
      && same(geometry(after), geometry(before)) && same(await readouts(page), values)
      && same(await lensButtons(page), ['true', 'true']));
    const seesawCanvas = await checkText(page, lang, `${label} / seesaw`);
    check(`${label}: both lenses draw canvas labels`, omegaCanvas > 0 && seesawCanvas > 0);

    await click(page, '#lens');
    check(`${label}: switching back restores the OmegaMath lens`,
      same(await snapshot(page), before) && same(await readouts(page), values)
      && same(await lensButtons(page), ['false', 'false']));
    await checkText(page, lang, `${label} / restored OmegaMath`);

    const still = await openStill(T, BOOK, ID, preset, lang);
    const parked = await snapshot(still);
    const reading = await still.locator('#roKey').textContent();
    check(`${label}: the print still parks on the cited numerical reading`,
      parked.scene === SCENES[i] && parked.clock === FRAMES[i] && !parked.playing
      && stillReadings[i](parked, reading), reading);
    await still.context().close();
  }

  await click(page, `#rail button[data-preset="gram-covolume-adelic-product-floor"]`);
  const gramStations = [
    ['1', '1', '1'],
    ['112', '112/125', '1/125'],
    ['32', '1/2', '1/64'],
    ['1', '1/4', '1/4'],
    ['0', '0', '1/8']
  ];
  for (const [i, [det, value, floor]] of gramStations.entries()) {
    await click(page, `#gramChips button[data-gr="${i}"]`);
    const before = await snapshot(page);
    const values = await readouts(page);
    const expectedReadout = `detGram3 = ${value}${det === '0' ? '' : ` ≥ ${floor}`}`;
    for (const lens of ['omega', 'seesaw2026']) {
      const label = `${lang} / Gram chip ${i + 1} / ${lens}`;
      const current = await snapshot(page);
      const note = await page.locator('#presetNote').textContent();
      const tags = await page.locator('#stage .tag:not([hidden])').allTextContents();
      const floorTag = det === '0'
        ? `N = 0 · ${lang === 'zh' ? '参考值' : 'reference'} ${floor}`
        : lens === 'seesaw2026' ? `N ≥ 1 · N/P ≥ ${floor}` : `${lang === 'zh' ? '地板' : 'floor'} ${floor} · N ≥ 1`;
      const expectedFloor = det === '0'
        ? (lang === 'zh' ? '仅为参考值' : 'reference value only')
        : (lang === 'zh' ? '是 N/P 的下界' : 'is a lower bound for N/P');
      check(`${label}: the floor is applicable exactly at positive integer determinant`,
        current.lens === lens && current.gram.det === det
        && note.includes(`N = ${det}`) && note.includes(`1/P = ${floor}`)
        && note.includes(expectedFloor) && tags.includes(floorTag)
        && await page.locator('#roKey').textContent() === expectedReadout
        && (det !== '0' || (await page.locator('#roGram').textContent()).includes(lang === 'zh' ? '地板不适用' : 'no floor'))
        && same(geometry(current), geometry(before)) && same(await readouts(page), values));
      await checkText(page, lang, label);
      await click(page, '#lens');
    }
  }

  const badges = await page.locator('#basis .lean:has([data-lean-gid])').evaluateAll((items) =>
    items.map((box) => {
      const badge = box.querySelector('.ok');
      const axiomFree = badge.querySelector('.af');
      return {
        gid: box.querySelector('[data-lean-gid]').dataset.leanGid,
        lean: badge.firstChild.textContent.trim(),
        axiomFree: axiomFree ? axiomFree.innerText.trim().replace(/^·\s*/, '') : null
      };
    }));
  const axiomFree = lang === 'zh' ? '无公理' : 'Axiom-free';
  check(`${lang}: the 18 Lean boxes match the GIDs with eight axiom-free and ten plain badges`,
    new Set(gids).size === 18 && same(badges.map(({ gid }) => gid), gids)
    && badges.every((badge, i) => badge.lean === 'LEAN ✓' && badge.axiomFree === (i < 8 ? axiomFree : null)),
    JSON.stringify(badges));

  await click(page, '#infoBtn');
  check(`${lang}: the theory drawer opens`, await page.locator('#drawer [role="dialog"]').isVisible());
  await checkText(page, lang, `${lang} theory drawer`);
  if (lang === 'zh') {
    const cayley = await page.locator('#drawerEvidence .lean:has([data-lean-gid$=".cayley_ratio_norm_one_iff_critical_line"])').innerText();
    check('zh: the Cayley evidence box uses 凯莱', cayley.includes('凯莱'), cayley);
  }
  await page.keyboard.press('Escape');
  check(`${lang}: Escape closes the theory drawer`, await page.locator('#drawer').isHidden());

  const { zeros, grams, witnesses, seesawTable, tears } = await page.evaluate(() => {
    const probe = window.ARC_RH_DEBUG;
    return { zeros: probe.zeros, grams: probe.grams, witnesses: probe.witnesses, seesawTable: probe.seesawTable, tears: probe.tears };
  });
  check(`${lang}: all six zeros have unit Cayley norm within 1e-12`,
    zeros.length === 6 && zeros.every(({ cayleyNorm }) => Math.abs(cayleyNorm - 1) < 1e-12));
  const triad = grams.find(({ key }) => key === 'triad');
  check(`${lang}: (1, pHalf, qHalf) has integer determinant 1 and Gram value 1/4 on the floor`,
    triad?.det === '1' && same(triad.value, ['1', '4']) && same(triad.floor, ['1', '4']));
  const nonzeroGrams = grams.filter(({ det }) => det !== '0');
  check(`${lang}: all five witnesses and four nonzero Gram volumes have adelic product 1`,
    witnesses.length === 5 && nonzeroGrams.length === 4
    && witnesses.every(({ product }) => same(product, ['1', '1']))
    && nonzeroGrams.every(({ adelic }) => same(adelic?.product, ['1', '1'])));
  const benchmark = seesawTable.find(({ X }) => X === 64);
  const balance = benchmark?.rows.find(({ m }) => m === Math.sqrt(64));
  check(`${lang}: X = 64 balances at m = 8 with total 16`,
    same(balance?.end, ['8', '1']) && same(balance?.total, ['16', '1'])
    && same(benchmark.balance, balance.total) && same(benchmark.best, balance.total));
  const tear = tears.find(({ delta }) => same(delta, ['1', '6']));
  check(`${lang}: δ = 1/6 splits the Cayley norms, opens a gap of 12 and gives a negative Toeplitz eigenvalue`,
    tear?.upText === '16' && tear.dnText === '4' && tear.gapText === '12'
    && tear.rOut > 1 && tear.rIn < 1 && tear.lamMin < 0);
  await page.context().close();
}

check('zero shared quality warnings', T.warnings.length === 0, JSON.stringify(T.warnings));
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
