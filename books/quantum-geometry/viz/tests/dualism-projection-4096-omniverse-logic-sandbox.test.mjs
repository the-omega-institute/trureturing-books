import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { readLock, readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import {
  cjkLeftovers, overflowX, playsAfter, session, settle, solidPixels, stageFirstChecks,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'dualism-projection-4096-omniverse-logic-sandbox';
const CARDS = [
  { id: 'rank-one-projection', start: 0, still: 1, value: '2048 : 2048' },
  { id: 'spacetime-bijection', start: 7 / 63, still: 7 / 63, value: '7 → 42' },
  { id: 'visible-dark-tripartition', start: 0.68, still: 0.68, value: '64 + 896 + 3136' },
  { id: 'four-tier-logic', start: 42 / 63, still: 42 / 63, value: '42 = ¬42' },
  { id: 'formal-audit', start: 2709 / 4095, still: 2709 / 4095, value: '0x999 ↔ 0xA95' },
];
const entry = readRegistry(resolveBook(BOOK)).visualizations.find(v => v.id === ID);
const { screen, font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { check, page } = T;
const equal = (label, actual, expected) => check(label, isDeepStrictEqual(actual, expected),
  `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const fields = (object, keys) => keys.map((key) => object[key]);
const state = () => page.evaluate(() => window.__VIZ_API__.state);
const text = (id) => page.locator('#' + id).textContent();
const externalRequests = new Set();
T.context.on('request', (request) => {
  // session() serves the shared Google Fonts stylesheet locally.
  if (new URL(request.url()).origin !== T.origin && request.url() !== font['google-fonts-css']) externalRequests.add(request.url());
});

// Enumerate the independent nibble encoding using base-four strings and
// compute the three absolute traces in F₂[z]/(z⁴ + z + 1).
const digits = (word) => word.toString(4).padStart(3, '0').split('').map(Number);
function square16(word) {
  let polynomial = 0;
  for (let bit = 0; bit < 4; bit++) if (word & (1 << bit)) polynomial ^= 1 << (2 * bit);
  for (let bit = 6; bit >= 4; bit--) if (polynomial & (1 << bit)) polynomial ^= 19 << (bit - 4);
  return polynomial;
}
function trace16(word) {
  const squared = square16(word), fourth = square16(squared);
  return word ^ squared ^ fourth ^ square16(fourth);
}
const classicalWords = [0, 3, 12, 15, 48, 51, 60, 63];
const fixedWords = [21, 22, 25, 26, 37, 38, 41, 42];
const basis = (index, coefficient = 1) => Array.from({ length: 16 }, (_, i) => i === index ? coefficient : 0);
const B = basis(4).map((x, i) => x - basis(15)[i]);

async function arithmeticChecks() {
  const values = await page.evaluate(() => {
    const { audit, math } = window.__VIZ_API__;
    return {
      audit: audit(),
      transitions: Array.from({ length: 4096 }, (_, pair) => {
        const row = math.inspect(pair);
        return [row.hAxis, row.space, row.time, row.fiber, row.sector, row.fixed,
          row.roundTrip, math.psiSTInverse(row.space, row.time)];
      }),
      negations: Array.from({ length: 64 }, (_, w) => math.kleinNeg64(w)),
    };
  });
  const { projection, spacetime, partition, logic } = values.audit;
  equal('rank-one projection: two equal fibers, rank 1, nullity 11 and nonzero witness',
    projection, { fibers: [2048, 2048], rank: 1, nullity: 11, witness: { word: 8, value: 1 } });
  equal('spacetime: all 4096 transitions have a unique linear inverse, 64 fixed and 4032 dynamic',
    fields(spacetime, ['fixed', 'dynamic', 'inverse', 'linear', 'unique']), [64, 4032, true, true, 4096]);
  equal('hub 42 → 42: 0xAAA in both encodings, zero time delta',
    spacetime.hub, { hPair: 2730, hAxis: 2730, wOut: 42, wIn: 42, space: 42, time: 0,
      fixed: true, fiber: 1, sector: 2, roundTrip: 2730 });
  equal('partition: eight classical words, 56 shell words, 64 + 896 + 3136 states',
    partition, { classical: classicalWords, quantum: 56, sectors: [64, 896, 3136],
      productCounts: [[64, 448], [448, 3136]], shares: [1, 14, 49] });

  const traceSectors = [0, 0, 0];
  const mismatches = [];
  for (let pair = 0; pair < 4096; pair++) {
    const out = Math.floor(pair / 64), input = pair % 64;
    const nibbles = digits(out).map((digit, i) => 4 * digit + digits(input)[i]);
    const axis = nibbles.reduce((word, nibble) => word * 16 + nibble, 0);
    const traces = nibbles.map(trace16);
    const sector = Number(!classicalWords.includes(out)) + Number(!classicalWords.includes(input));
    const expected = [axis, out, out ^ input, traces.reduce((a, b) => a ^ b), sector,
      out === input, pair, pair];
    if (!isDeepStrictEqual(values.transitions[pair], expected)) mismatches.push(pair);
    if (traces.every((trace) => trace === 0)) traceSectors[values.transitions[pair][4]]++;
  }
  equal('every transition agrees with independent finite-field trace, encoding, inverse and endpoint classification',
    mismatches, []);
  equal('the componentwise trace kernel contains 512 states distributed across endpoint sectors',
    traceSectors, [8, 112, 392]);
  equal('Boolean tier: all sixteen distinct truth tables in input row order',
    logic.boolean, { count: 16, truthTables: Array.from({ length: 16 }, (_, mask) =>
      mask.toString(2).padStart(4, '0').split('').reverse().map(Number)) });
  equal('orthomodular lattice: diagonal ray gives dimension 1 versus 0, commuting ray agrees',
    logic.orthomodular, { ray: [1, 1], dimensions: [1, 0], commuting: [1, 1] });
  equal('Klein negation: exact map on all 64 words', values.negations,
    Array.from({ length: 64 }, (_, w) => digits(w).reduce((result, digit) => result * 4 + [3, 1, 2, 0][digit], 0)));
  equal('Klein negation: involution, zero classical and eight total fixed points, non-explosion',
    fields(logic.klein, ['involutive', 'classicalFixed', 'fixed', 'nonExplosion']),
    [true, [], fixedWords, { p: 42, notP: 42, q: 0, refutes: true }]);
  equal('Klein designated values are the 27 words with no zero digit', logic.klein.designated,
    Array.from({ length: 64 }, (_, w) => w).filter((w) => digits(w).every((d) => d > 0)));
  equal('sedenion associativity fails with +e₇ and −e₇',
    fields(logic.sedenion, ['associativeLeft', 'associativeRight']), [basis(7), basis(7, -1)]);
  equal('sedenion alternativity fails: (AA)B = −2B, A(AB) = 0',
    fields(logic.sedenion, ['A', 'B', 'AA', 'AB', 'alternativeLeft', 'alternativeRight']),
    [basis(1).map((x, i) => x + basis(10)[i]), B, basis(0, -2), basis(0, 0),
      B.map((x) => -2 * x || 0), basis(0, 0)]);
}

async function readouts(label, value, hud, detail) {
  equal(label + ' stage readout', await text('hudValue'), value);
  equal(label + ' inspector readout', await text('readValue'), value);
  if (hud) check(label + ' stage equation', hud.test(await text('hudDetail')), await text('hudDetail'));
  if (detail) check(label + ' inspector detail', detail.test(await text('detailValue')), await text('detailValue'));
}

async function choose(label, selector, expected) {
  const button = page.locator(selector);
  await button.click();
  await settle(page);
  const current = await state();
  equal(label + ' control state', fields(current, Object.keys(expected)), Object.values(expected));
  equal(label + ' pressed button', await button.getAttribute('aria-pressed'), 'true');
}

async function spacePlayback(label) {
  const before = await page.evaluate(() => [scrollX, scrollY]);
  check(label + ' Space starts playback', await playsAfter(page, () => page.keyboard.press('Space')));
  equal(label + ' Space starts without scrolling', await page.evaluate(() => [scrollX, scrollY]), before);
  await page.keyboard.press('Space');
  const paused = await state();
  equal(label + ' Space pauses without scrolling',
    [paused.playing, await page.locator('#play').getAttribute('aria-pressed'), await page.evaluate(() => [scrollX, scrollY])],
    [false, 'false', before]);
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  equal(label + ' paused frame stays fixed', (await state()).progress, paused.progress);
}

async function pauseAndDrag(label) {
  const stage = page.locator('#stage');
  await stage.scrollIntoViewIfNeeded();
  await stage.focus();
  await spacePlayback(label);
  await page.locator('#now').fill('0.25');
  await settle(page);
  const handle = page.locator('#stageHandle');
  await handle.scrollIntoViewIfNeeded();
  const box = await handle.boundingBox();
  const width = await stage.evaluate((el) => el.clientWidth);
  check(label + ' stage handle is visible', !!box);
  if (!box) return;
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + Math.max(110, width * 0.5) * 0.25, y, { steps: 5 });
  await page.mouse.up();
  await settle(page);
  const dragged = await state();
  check(label + ' stage handle drags the paused projection from 0.25 to 0.50',
    !dragged.playing && Math.abs(dragged.progress - 0.5) < 0.005, String(dragged.progress));
  await spacePlayback(label + ' after dragging the projection handle');
  equal(label + ' playback shortcuts keep focus on the projection handle',
    await handle.evaluate((el) => el === document.activeElement), true);
  const paused = await state();
  await page.keyboard.press('ArrowLeft');
  check(label + ' stage handle keyboard adjusts by 0.05',
    Math.abs((await state()).progress - (paused.progress - 0.05)) < 1e-9);
}

async function spacetimePointerChecks(label) {
  const project = (wIn, wOut, z) => page.locator('#cv').evaluate((canvas, [input, output, level]) => {
    const cellCenter = (word) => ((word + 0.5) / 64 - 0.5) * 2.08;
    const [x, y] = TRV.solids[0].p([cellCenter(input), cellCenter(output), level]);
    const { left, top } = canvas.getBoundingClientRect();
    return [left + x, top + y];
  }, [wIn, wOut, z]);
  const transition = async () => fields((await state()).transition, ['wIn', 'wOut', 'space', 'time', 'hPair']);
  const chord = [7, 42, 42, 45, 0xA87];
  // The apex of the cited 7 → 42 chord projects over a different matrix cell.
  const midpoint = (7 + 42) / 2;
  const [x, y] = await project(midpoint, midpoint, -.37 + .022 + .68);
  await page.mouse.click(x, y);
  await settle(page);
  equal(label + ' clicking the visible chord selects its displayed endpoints', await transition(), chord);
  equal(label + ' clicked chord keeps its endpoint and ΨST readouts',
    [await text('hudValue'), await text('hudDetail')], ['7 → 42', 'ΨST = (42, 45) · 0xA87']);

  const swatch = page.locator('#legend span').filter({ hasText: /4032 (?:个时间弦|time chords)/u }).locator('.sw');
  const [legendColor, magenta] = await swatch.evaluate((el) => {
    const sample = document.createElement('span');
    sample.style.color = TRV.palette.magenta;
    return [getComputedStyle(el).backgroundColor, sample.style.color];
  });
  equal(label + ' time-chord legend uses magenta', legendColor, magenta);

  const yaw = () => page.evaluate(() => TRV.solids[0].cam.yaw);
  const beforeDrag = await yaw();
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 32, y - 10, { steps: 4 });
  await page.mouse.up();
  await settle(page);
  check(label + ' dragging from the chord still orbits the stage', Math.abs((await yaw()) - beforeDrag) > 0.1);
  equal(label + ' orbit drag keeps the selected chord', await transition(), chord);

  const [matrixX, matrixY] = await project(47, 12, -.37);
  await page.mouse.click(matrixX, matrixY);
  await settle(page);
  equal(label + ' clicking an uncovered matrix cell selects its transition',
    await transition(), [47, 12, 12, 35, 0x32F]);
  equal(label + ' picked matrix cell updates the endpoint readout', await text('hudValue'), '47 → 12');
}

async function labChecks(lang) {
  const label = lang + ' standalone';
  equal(label + ' starts on the paused projection',
    fields(await state(), ['preset', 'progress', 'playing']), [CARDS[0].id, 0, false]);
  const ids = CARDS.map((card) => card.id);
  equal(label + ' exact card roster in DOM and API', await page.evaluate(() => [
    [...document.querySelectorAll('#presets [data-preset]')].map((el) => el.dataset.preset),
    window.__VIZ_API__.presets,
  ]), [ids, ids]);
  await readouts(label + ' projection', CARDS[0].value, /(?:rank|秩) 1 · (?:nullity|零度) 11/u, /0x008 → 1/u);
  await pauseAndDrag(label);
  const progress = (await state()).progress;
  await choose(label + ' MODEL lens', '#lensToggle [data-lens="model"]',
    { lens: 'model', preset: CARDS[0].id, progress });
  equal(label + ' MODEL lens changes the title', await text('hudTitle'), lang === 'zh' ? '二元压缩' : 'Binary compression');
  await choose(label + ' NUM lens', '#lensToggle [data-lens="num"]', { lens: 'num', progress });

  for (const card of CARDS.slice(1)) {
    await choose(label + ' ' + card.id, `[data-preset="${card.id}"]`,
      { preset: card.id, progress: card.start, playing: false });
    await readouts(label + ' ' + card.id, card.value);
    if (card.id === 'spacetime-bijection') {
      const controls = page.locator('#spacetimeControls');
      check(label + ' spacetime controls visible', await controls.isVisible());
      await spacetimePointerChecks(label + ' spacetime');
      await page.locator('#spineBtn').click();
      await settle(page);
      await readouts(label + ' fixed hub', '42 → 42', /ΨST = \(42, 0\) · 0xAAA = 2730 = 42 × 65/u, /64 \+ 4032 = 4096/u);
      equal(label + ' fixed hub state', fields((await state()).transition, ['hPair', 'hAxis', 'time', 'fixed']), [2730, 2730, 0, true]);
      equal(label + ' fixed hub pointer returns focus to stage', await page.evaluate(() => document.activeElement.id), 'stage');
      await spacePlayback(label + ' after fixed hub click');
      await page.locator('#chordBtn').click();
      await settle(page);
      await readouts(label + ' dynamic chord', '7 → 42', /ΨST = \(42, 45\)/u, /64 \+ 4032 = 4096/u);
      equal(label + ' dynamic chord state', fields((await state()).transition, ['wOut', 'wIn', 'time', 'fixed']), [42, 7, 45, false]);
      equal(label + ' dynamic chord pointer returns focus to stage', await page.evaluate(() => document.activeElement.id), 'stage');
      await spacePlayback(label + ' after dynamic chord click');
      await page.locator('#spineBtn').press('Space');
      await settle(page);
      equal(label + ' keyboard Space activates and retains focus on fixed hub shortcut',
        [await text('hudValue'), (await state()).playing, await page.evaluate(() => document.activeElement.id)],
        ['42 → 42', false, 'spineBtn']);
      await page.locator('#chordBtn').press('Enter');
      await settle(page);
      equal(label + ' keyboard Enter activates and retains focus on dynamic chord shortcut',
        [await text('hudValue'), (await state()).playing, await page.evaluate(() => document.activeElement.id)],
        ['7 → 42', false, 'chordBtn']);
    }
    if (card.id === 'visible-dark-tripartition') {
      await readouts(label + ' endpoint counts', card.value, /1\/64 \+ 14\/64 \+ 49\/64 = 1/u, /\(8 \+ 56\)² = 4096/u);
      const numHelp = await text('stageHelp');
      check(label + ' partition NUM explains the finite counts',
        /各有 448 态。比例是有限计数|contains 448 states\. The ratios count finite states/u.test(numHelp), numHelp);
      await choose(label + ' partition MODEL lens', '#lensToggle [data-lens="model"]',
        { lens: 'model', preset: card.id, progress: card.start, playing: false });
      await readouts(label + ' MODEL preserves endpoint counts', card.value, /1\/64 \+ 14\/64 \+ 49\/64 = 1/u, /\(8 \+ 56\)² = 4096/u);
      const modelHelp = await text('stageHelp');
      const analogy = lang === 'zh'
        ? /若暗海对应引力曲率与惯性静质量.*可见重子占少数、暗成分占多数.*定性呼应/u
        : /If the dark sea represents gravitational curvature and inertial rest mass.*qualitatively echoes the small baryon share and dominant dark sector/u;
      check(label + ' partition MODEL visibly explains the conditional cosmological analogy',
        await page.locator('#stageHelp').isVisible() && analogy.test(modelHelp), modelHelp);
      check(label + ' partition model keeps cosmological derivation open',
        /1 : 14 : 49.*(?:开放问题|remains open)/u.test(modelHelp), modelHelp);
      await choose(label + ' partition NUM lens', '#lensToggle [data-lens="num"]',
        { lens: 'num', preset: card.id, progress: card.start, playing: false });
      equal(label + ' partition NUM restores finite-count explanation', await text('stageHelp'), numHelp);
      check(label + ' spacetime controls are hidden', await page.locator('#spacetimeControls').isHidden());
    }
    if (card.id === 'four-tier-logic') {
      check(label + ' logic controls visible', await page.locator('#logicToggle').isVisible());
      await readouts(label + ' Klein', card.value, /0 (?:classical fixed points|个经典不动点) · 8/u, /21, 22, 25, 26, 37, 38, 41, 42/u);
      check(label + ' non-explosion readout', /v\(P\) = v\(¬P\) = 42 ∈ Tdes · v\(Q\) = 0 ∉ Tdes/u.test(await text('stageHelp')));
      await choose(label + ' Boolean', '#logicToggle [data-logic="boolean"]', { logic: 'boolean', logicIndex: 8, playing: false });
      await readouts(label + ' Boolean', '2⁴ = 16', /00 · 01 · 10 · 11 → 0 · 0 · 0 · 1/u, /1000₂ · f = 8/u);
      await choose(label + ' orthomodular', '#logicToggle [data-logic="orthomodular"]', { logic: 'orthomodular', logicIndex: 0 });
      await readouts(label + ' lattice left', 'Pₓ = span(1,1)', /Pₓ ∩ \(P𝓏 \+ P¬𝓏\) = Pₓ/u, /dim 1 ≠ 0/u);
      await page.locator('#now').press('End');
      await settle(page);
      await readouts(label + ' lattice right', '{0}', /\(Pₓ ∩ P𝓏\) \+ \(Pₓ ∩ P¬𝓏\) = \{0\}/u, /dim 1 ≠ 0/u);
      await choose(label + ' sedenion', '#logicToggle [data-logic="sedenion"]', { logic: 'sedenion', bracket: 'left' });
      check(label + ' bracket controls visible', await page.locator('#brackets').isVisible());
      await readouts(label + ' sedenion left', '(A·A)·B = -2B', /A = e₁ \+ e₁₀ · B = e₄ − e₁₅/u, /\(e₁e₂\)e₄ = \+e₇ ≠ −e₇ = e₁\(e₂e₄\)/u);
      await choose(label + ' right bracket', '#brackets [data-bracket="right"]', { bracket: 'right', logicIndex: 1, playing: false });
      await readouts(label + ' sedenion right', 'A·(A·B) = 0');
      await choose(label + ' left bracket', '#brackets [data-bracket="left"]', { bracket: 'left', logicIndex: 0 });
      await choose(label + ' Klein again', '#logicToggle [data-logic="klein"]', { logic: 'klein', logicIndex: 42 });
      check(label + ' bracket controls hidden outside sedenion', await page.locator('#brackets').isHidden());
    }
  }
  const marked = await page.locator('#drawer a[data-lean-gid]').evaluateAll((links) =>
    links.map((link) => [link.dataset.leanGid, link.closest('.lean').hasAttribute('data-axiom-free')]));
  equal(label + ' 22 distinct Lean anchors', new Set(marked.map(([gid]) => gid)).size, 22);
  const { declarations } = readLock();
  equal(label + ' axiom-free group agrees with lock', marked.filter(([gid, blue]) => blue !== (declarations[gid]?.axioms?.length === 0)), []);
  await page.setViewportSize({ width: 390, height: 844 });
  await settle(page);
  equal(label + ' fits a phone', await overflowX(page), 0);
  if (lang === 'en') equal(label + ' no visible Chinese', await cjkLeftovers(page), []);
}

async function embedChecks(lang, card) {
  const label = lang + ' embedded ' + card.id;
  equal(label + ' opens at its cited frame',
    fields(await state(), ['preset', 'progress', 'playing']), [card.id, card.still, false]);
  equal(label + ' stage readout', await text('hudValue'), card.value);
  check(label + ' displays a caption', await page.locator('.tour-note').isVisible());
  const pixels = await solidPixels(page);
  check(label + ' renders a lit solid', pixels && pixels.share > 0.01 && pixels.spread >= 0.04, JSON.stringify(pixels));
  if (card.id === 'spacetime-bijection') await spacetimePointerChecks(label);
  for (const width of [320, 820]) {
    await page.setViewportSize({ width, height: 500 });
    await settle(page);
    equal(label + ' fits ' + width + 'px', [await overflowX(page),
      await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
  }
  if (lang === 'en') equal(label + ' no visible Chinese', await cjkLeftovers(page), []);
}

async function shellChecks(lang) {
  const prefix = lang + ' standalone';
  const shell = await page.evaluate(keys => {
    const root = getComputedStyle(document.documentElement);
    const required = [
      '.app.lab#app > header.top', '.app.lab#app > aside.col.deck#rail', '.app.lab#app > main.center',
      '.app.lab#app > aside.col.side', '.app.lab#app > footer.rail',
      '.brand .crumb', '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill', '.status .pill:not(.hot)',
      '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets.presets.cards', '#presetNote',
      '#stage canvas.fill#cv', '#stage .scan', '#stage .vig', '#stage .bracket.tl', '#stage .bracket.tr',
      '#stage .bracket.bl', '#stage .bracket.br', '#stage .hud-tl .big', '#stage .hud-tl .sub',
      '#stage .hud-tr', '#stage .hud-bl', '#tour.tour [data-tour="prev"]', '#tour .what', '#tour [data-tour="next"]',
      'aside.col.side dl.ro#readouts', 'aside.col.side section.panel.sec#evidence',
      'footer.rail .transport', 'footer.rail .clock', 'footer.rail .keys'
    ];
    const all = selector => [...document.querySelectorAll(selector)];
    const boxes = all('aside.col.side #evidence .lean');
    const badges = { lean: 'LEAN ✓', frozen: 'FROZEN', num: 'NUM', model: 'MODEL', argued: 'ARGUED', open: 'OPEN' };
    return {
      tokens: Object.fromEntries(keys.map(key => [key, root.getPropertyValue('--tr-' + key).trim()])),
      missing: required.filter(selector => !document.querySelector(selector)),
      appChildCount: document.getElementById('app').childElementCount,
      center: all('main.center > *').map(el => el.id || el.className),
      cards: Object.fromEntries(all('#presets [data-preset]').map(el => [el.dataset.preset, {
        zh: el.querySelector('.cn.zh').textContent, en: el.querySelector('.cn.en').textContent
      }])),
      visible: boxes.some(box => {
        const r = box.getBoundingClientRect();
        return box.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && r.width > 0 && r.height > 0 &&
          box.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
      }),
      tiers: boxes.every(box => {
        const tier = box.classList[1] || 'lean';
        return box.classList.length <= 2 && Object.hasOwn(badges, tier) &&
          box.querySelector('.ok')?.textContent.trim() === badges[tier];
      }),
      gids: all('#evidence [data-lean-gid]').map(a => a.dataset.leanGid).sort(),
      opener: [!TRV.embed, all('[id="infoBtn"]').length, all('aside.col.side #evidence #infoBtn').length],
      forbidden: all('#palette, .tr-paper, #stage.is-expanded, #stageHandle[aria-expanded]').length
    };
  }, Object.keys(screen));
  equal(prefix + ' uses all 22 screen tokens', [Object.keys(shell.tokens).length, shell.tokens], [22, screen]);
  equal(prefix + ' has all shell components', shell.missing, []);
  equal(prefix + ' has exactly five direct children in #app', shell.appChildCount, 5);
  equal(prefix + ' stage and tour order', shell.center, ['stage', 'tour']);
  equal(prefix + ' bilingual preset titles match the registry', shell.cards, entry.preset_titles);
  equal(prefix + ' visible evidence with single-tier badges', [shell.visible, shell.tiers], [true, true]);
  equal(prefix + ' has 22 Lean links in evidence', shell.gids.length, 22);
  equal(prefix + ' lists the registered Lean links once', shell.gids, entry.lean.map(link => link.gid).sort());
  equal(prefix + ' has one theory button in Evidence', shell.opener, [true, 1, 1]);
  equal(prefix + ' has no palette or fullscreen override', shell.forbidden, 0);

  const drawer = page.locator('#drawer');
  const modalState = () => page.locator('#app').evaluate(app => [app.inert, app.getAttribute('aria-hidden'), document.activeElement.id]);
  check(prefix + ' starts with a hidden drawer', await drawer.evaluate(el => el.hidden));
  await page.locator('#infoBtn').click();
  const sheet = drawer.locator('.sheet[role="dialog"][aria-modal="true"][aria-labelledby="drawerTitle"]');
  check(prefix + ' shows the disclaimer', await sheet.isVisible() &&
    (await sheet.innerText()).includes(lang === 'zh' ? '不是证明' : 'not a proof'));
  check(prefix + ' centers the theory dialog on both axes', await sheet.evaluate(el => {
    const r = el.getBoundingClientRect();
    return Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4 && r.width > 0 && r.width <= 760 + 2 && r.height > 0;
  }));
  equal(prefix + ' opens on Close with an inert background', await modalState(), [true, 'true', 'drawerClose']);
  equal(prefix + ' mirrors the evidence and links', await drawer.locator('.lean').allTextContents(),
    await page.locator('#evidence .lean').allTextContents());
  equal(prefix + ' has 22 Lean links in the drawer', await drawer.locator('[data-lean-gid]').count(), 22);
  equal(prefix + ' mirrors all Lean IDs', await drawer.locator('[data-lean-gid]').evaluateAll(links =>
    links.map(link => link.dataset.leanGid).sort()), shell.gids);
  equal(prefix + ' strips cloned IDs', await drawer.locator('#drawerEvidence [id]').count(), 0);
  equal(prefix + ' has no duplicate IDs', await page.locator('[id]').evaluateAll(nodes =>
    nodes.length - new Set(nodes.map(el => el.id)).size), 0);
  const last = sheet.locator(':is(a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, [tabindex]):not([tabindex="-1"]):visible').last();
  await page.keyboard.press('Shift+Tab');
  check(prefix + ' Shift+Tab wraps to the last visible control', await last.evaluate(el => el === document.activeElement));
  await page.keyboard.press('Tab');
  equal(prefix + ' Tab wraps to Close', await modalState(), [true, 'true', 'drawerClose']);
  await page.keyboard.press('Escape');
  equal(prefix + ' Escape closes the dialog and restores focus', [await drawer.evaluate(el => el.hidden), ...await modalState()],
    [true, false, null, 'infoBtn']);
}

try {
  for (const lang of ['zh', 'en']) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await T.goto(BOOK, ID, '?lang=' + lang);
    await settle(page);
    await shellChecks(lang);
    if (lang === 'zh') {
      await arithmeticChecks();
      if (T.results.some(({ ok }) => !ok)) break;
    }
    await labChecks(lang);
    for (const card of CARDS) {
      await page.setViewportSize({ width: 390, height: 500 });
      await T.goto(BOOK, ID, `?lang=${lang}&embed=1&preset=${card.id}`);
      await settle(page);
      await embedChecks(lang, card);
    }
  }
  if (T.results.every(({ ok }) => ok)) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await stageFirstChecks(T, BOOK, ID, { solid: true });
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors, HTTP errors or failed requests', T.errors, []);
  equal('no unexpected external requests from either language', [...externalRequests], []);
  await T.finish();
}
