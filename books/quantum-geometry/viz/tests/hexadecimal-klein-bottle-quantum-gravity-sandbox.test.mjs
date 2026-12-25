import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { readLock } from '../../../../tools/node/viz-common.mjs';
import {
  cjkLeftovers, overflowX, playsAfter, session, settle, solidPixels, stageFirstChecks, viewportShare,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'hexadecimal-klein-bottle-quantum-gravity-sandbox';
const CARDS = [
  { id: 'three-tier-boundary-trilogy', scene: 'trilogy', still: 1, key: '1 → 2 → 0',
    hud: /X₂ \(7, 6, 0\) → Soct \(6, 12, 8\) → K₁₆ \(16, 32, 16\)/u },
  { id: 'klein16-orientation-obstruction', scene: 'klein', still: 1, key: '0',
    hud: /−2ε₀₀.*(?:定向数 0|orientations 0)/u },
  { id: 'throat-monodromy-boson-fermion', scene: 'monodromy', still: 0.5, key: '8 + 8',
    hud: /8 \+ 8 = 16 · M² = id/u },
  { id: 'vierbein-clifford-spin10-16', scene: 'vierbein', still: 1, key: '10 + 6',
    hud: /10 \+ 6 = 8 \+ 8 = 8 \+ 8 = 16/u },
  { id: 'triple-klein-4096-convection', scene: 'triple', still: 0.75, key: '64 + 448 + 448 + 3136',
    hud: /4096 = 64 \+ 448 \+ 448 \+ 3136/u },
];
const { font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { check } = T;
const equal = (label, actual, expected) => check(label, isDeepStrictEqual(actual, expected),
  `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const fields = (object, keys) => keys.map((key) => object[key]);
const state = (page) => page.evaluate(() => window.__VIZ_API__.state);
const externalRequests = new Set();
T.context.on('request', (request) => {
  const url = request.url();
  // routeLocalFonts fulfills these requests offline.
  if (url === font['google-fonts-css'] || url.startsWith('https://fonts.gstatic.com/')) return;
  if (new URL(url).origin !== T.origin) externalRequests.add(url);
});

// Each edge compares its two incident face signs. Only the twisted seam
// reverses the comparison. This counts conflicts without building ∂₂.
function orientationHistogram(twisted) {
  const adjacent = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const acrossSeam = twisted && row === 3;
      adjacent.push(
        [4 * row + col, 4 * row + (col + 1) % 4, 0],
        [4 * row + col, 4 * ((row + 1) % 4) + (acrossSeam ? 3 - col : col), Number(acrossSeam)],
      );
    }
  }
  const histogram = Array(33).fill(0);
  for (let mask = 0; mask < 2 ** 16; mask++) {
    let conflicts = 0;
    for (const [a, b, seam] of adjacent) conflicts += ((mask >>> a) ^ (mask >>> b) ^ seam) & 1;
    histogram[conflicts]++;
  }
  return histogram;
}

async function arithmeticChecks(page) {
  const values = await page.evaluate(() => {
    const lab = window.__VIZ_API__;
    const math = window.__KLEIN16_QG_MATH__;
    return {
      trilogy: lab.trilogyAudit(),
      orientation: lab.kleinOrientationAudit(),
      coefficients: ['klein', 'torus'].map((gluing) => [1, -1].map((sign) =>
        lab.boundaryOf(gluing, Array(16).fill(sign)))),
      mono: lab.monodromyAudit(),
      returns: [0, 1, 2, 3].map((u) => [math.M4(u), math.M4(math.M4(u))]),
      sixteen: lab.vierbeinCliffordSpin10Audit(),
      triple: lab.tripleKlein4096Audit(),
    };
  });
  const { trilogy, orientation, coefficients, mono, returns, sixteen, triple } = values;
  const cells = ['V', 'E', 'F', 'chi'];
  equal('X₂ has seven vertices, six open edges and three one-point two-line projections',
    [fields(trilogy.x2, cells), trilogy.x2.nonzeroBoundaries,
      trilogy.x2.views.map(({ points, lines }) => [points, lines])],
    [[7, 6, 0, 1], 6, [[1, 2], [1, 2], [1, 2]]]);
  equal('S_oct has eight faces, exactly two closed orientations and an 8 / 56 lattice split',
    [fields(trilogy.soct, cells), trilogy.soct.assignments, trilogy.soct.orientations,
      trilogy.soct.closedMasks, fields(trilogy.soct.lattice, ['inside', 'outside', 'on'])],
    [[6, 12, 8, 2], 256, 2, [0, 255], [8, 56, 0]]);
  equal('K₁₆ and T₁₆ share the cell counts and square boundary complex',
    [orientation.klein, orientation.torus].map((grid) =>
      fields(grid, [...cells, 'distinctPairs', 'distinctCorners', 'ddZero'])),
    [[16, 32, 16, 0, 32, 16, 16], [16, 32, 16, 0, 32, 16, 16]]);
  equal('all 65,536 assignments give zero Klein and two torus integer orientations',
    [orientation.klein, orientation.torus].map((grid) => [
      ...fields(grid, ['assignments', 'zeroBoundary', 'mod2Closed', 'minNonzero']),
      grid.histogram[0], grid.histogram.reduce((sum, count) => sum + count, 0),
    ]),
    [[65536, 0, 65536, 4, 0, 65536], [65536, 2, 65536, 0, 2, 65536]]);
  equal('all edge-conflict bins agree with independent face adjacency counts',
    [orientation.klein.histogram, orientation.torus.histogram],
    [orientationHistogram(true), orientationHistogram(false)]);
  equal('only the two uniform signs cancel the inner edges and give −2ε₀₀ on each Klein seam',
    [orientation.klein.interiorCancelling, orientation.torus.interiorCancelling,
      orientation.seamFluxIsMinus2Eps, ...coefficients],
    [2, 2, true, [[-2, -2, -2, -2, ...Array(28).fill(0)], [2, 2, 2, 2, ...Array(28).fill(0)]],
      [Array(32).fill(0), Array(32).fill(0)]]);
  equal('the throat map fixes eight vertices, flips eight and squares to identity on all 16',
    [fields(mono, ['fixed', 'period2', 'involution']), returns,
      mono.pairs, mono.walks.map((walk) => fields(walk, ['at360', 'at720', 'phase360', 'phase720']))],
    [[8, 8, 16], [[0, 0], [3, 1], [2, 2], [1, 3]],
      [0, 1, 2, 3].map((v) => [[1, v], [3, v]]),
      [[0, 0, 1, 1], [3, 1, -1, 1], [2, 2, 1, 1], [1, 3, -1, 1]]]);
  equal('the coframe differential has rank 10 and a six-dimensional Lorentz kernel',
    fields(sixteen.vierbein, ['rank', 'nullity', 'kernelInSo13', 'rightInverse']), [10, 6, 6, 10]);
  equal('the Clifford grades are 1 + 4 + 6 + 4 + 1 with eight even and eight odd elements',
    fields(sixteen.clifford, ['grades', 'even', 'odd', 'anticommutators', 'gram4I']),
    [[1, 4, 6, 4, 1], 8, 8, 16, true]);
  equal('Pati–Salam splits eight left and eight right with all 16 Spin(10) matches',
    fields(sixteen.patiSalam, ['left', 'right', 'matches']), [8, 8, 16]);
  equal('the triple lattice splits 4096 states both by fixed spine and by convection sector',
    [fields(triple, ['states', 'spine', 'flip', 'fixed', 'involution', 'transposeSwaps']),
      fields(triple.sectors, ['classical', 'inflow', 'outflow', 'bulk'])],
    [[4096, 512, 3584, 512, 4096, 448], [64, 448, 448, 3136]]);
  equal('the fixed classical anchor is 0xAAA = 2730 = 42 × 65',
    fields(triple.hex, ['aaaHex', 'aaa', 'aaaFactor', 'aaaFixed', 'aaaSector']),
    ['0xAAA', 2730, [42, 65], true, 'classical']);
}

async function evidenceChecks(page) {
  const marked = await page.locator('#basis .lean a[data-lean-gid]').evaluateAll((links) =>
    links.map((link) => [link.dataset.leanGid, link.closest('.lean').hasAttribute('data-axiom-free')]));
  const { declarations } = readLock();
  equal('evidence panel has 22 distinct theorem anchors', new Set(marked.map(([gid]) => gid)).size, 22);
  equal('blue evidence marks match empty axiom lists in the edition lockfile',
    marked.filter(([gid, blue]) => blue !== (declarations[gid]?.axioms?.length === 0)), []);
}

async function readoutChecks(page, label, card) {
  equal(label + ' shows the numerical key', await page.locator('#roKey').textContent(), card.key);
  const hud = await page.locator('#hudTl').textContent();
  check(label + ' shows the scene equation on the stage', card.hud.test(hud), hud.trim());
}

async function pauseWithoutScroll(page, label, trigger) {
  const stage = page.locator('#stage');
  const scrollPosition = () => stage.evaluate((el) => [scrollX, scrollY, el.getBoundingClientRect().top]);
  await stage.scrollIntoViewIfNeeded();
  check(label + ' advances on autoplay', await playsAfter(page, trigger));
  const before = await scrollPosition();
  await page.keyboard.press('Space');
  equal(label + ' pauses without scrolling',
    [await page.locator('#play').getAttribute('aria-pressed'), await scrollPosition()], ['false', before]);
  const frame = (await state(page)).lambda;
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  equal(label + ' holds the paused frame', fields(await state(page), ['playing', 'lambda']), [false, frame]);
}

async function choose(page, label, name, value) {
  const chip = page.locator(`button[data-${name}="${value}"]`);
  await chip.click();
  await settle(page);
  equal(`${label} selects ${name}=${value} and leaves the preset`,
    [(await state(page))[name], (await state(page)).preset, await chip.getAttribute('aria-pressed')],
    [value, null, 'true']);
}

async function handleChecks(page, label, end = 0.75) {
  await page.locator('#now').fill('0.25');
  await settle(page);
  const handle = page.locator('#stageHandle');
  await handle.scrollIntoViewIfNeeded();
  const { start, target, camera } = await page.evaluate((lambda) => {
    const lab = window.__VIZ_API__;
    return { start: lab.handleBox(), target: lab.anchorPoint(lambda), camera: lab.state.camera };
  }, end);
  check(label + ' stage handle is visible and draggable', start && target && await handle.isVisible());
  if (!start || !target) return;
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(target.x, target.y, { steps: 8 });
  await page.mouse.up();
  await settle(page);
  const dragged = await state(page);
  if (end === 1) {
    equal(label + ' dragging to the last Klein face completes the assignment and leaves four seam coefficients',
      [dragged.lambda, ...fields(dragged.kleinNow, ['n', 'seam', 'nonzero'])], [1, 16, [-2, -2, -2, -2], 4]);
  } else {
    check(label + ' dragging the handle scrubs the timeline', Math.abs(dragged.lambda - end) <= 0.015,
      String(dragged.lambda));
  }
  equal(label + ' dragging leaves the camera fixed and the timeline paused', [dragged.camera, dragged.playing],
    [camera, false]);
  await handle.press('ArrowLeft');
  await settle(page);
  equal(label + ' handle keyboard control scrubs back by 0.02',
    fields(await state(page), ['lambda', 'playing']), [Math.round((dragged.lambda - 0.02) * 100) / 100, false]);
}

async function probeReadoutChecks(page, label, degrees, u, phase) {
  const readout = `${degrees}° · u = ${u}`;
  const hud = await page.locator('#hudSub').textContent();
  check(label + ' HUD shows the current coordinate and phase', hud.startsWith(`${readout} · `) && hud.endsWith(` ${phase}`), hud);
  equal(label + ' strip shows the current coordinate', await page.locator('#plotMeta').textContent(), readout);
}

async function monodromyChecks(page, label) {
  const progress = page.locator('#now');
  const stageHandle = page.locator('#stageHandle');
  await choose(page, label, 'scene', 'monodromy');
  await choose(page, label, 'u0', 3);
  await progress.fill('0.4995');
  await settle(page);
  await probeReadoutChecks(page, label + ' just before 360°', 359, 3, '1');
  await progress.fill('0.5');
  await settle(page);
  equal(label + ' the odd probe flips at 360 degrees',
    fields((await state(page)).probe, ['deg', 'vertex']), [360, [1, 0]]);
  await probeReadoutChecks(page, label + ' at 360°', 360, 1, '−1');
  await progress.fill('0.5005');
  await settle(page);
  await probeReadoutChecks(page, label + ' just after 360°', 360, 1, '−1');
  await progress.fill('0.5125');
  await settle(page);
  await probeReadoutChecks(page, label + ' slider at λ=0.5125', 369, 1, '−1');

  await progress.fill('0.57');
  await settle(page);
  await stageHandle.scrollIntoViewIfNeeded();
  const { start, target } = await page.evaluate(() => {
    const lab = window.__VIZ_API__;
    return { start: lab.handleBox(), target: lab.anchorPoint(0.575) };
  });
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(target.x, target.y);
  await page.mouse.up();
  await settle(page);
  equal(label + ' odd probe drag reaches λ=0.575', (await state(page)).lambda, 0.575);
  await probeReadoutChecks(page, label + ' after dragging to λ=0.575', 414, 1, '−1');

  await progress.fill('0.72');
  await settle(page);
  await stageHandle.press('ArrowLeft');
  await settle(page);
  equal(label + ' stage handle Left Arrow reaches λ=0.70', (await state(page)).lambda, 0.70);
  await probeReadoutChecks(page, label + ' after a Left Arrow to λ=0.70', 504, 1, '−1');

  await progress.fill('0.9995');
  await settle(page);
  await probeReadoutChecks(page, label + ' just before 720°', 719, 1, '−1');
  await progress.press('End');
  await settle(page);
  equal(label + ' the odd probe returns at 720 degrees',
    fields((await state(page)).probe, ['deg', 'vertex']), [720, [3, 0]]);
  await probeReadoutChecks(page, label + ' at 720°', 720, 3, '1');

  await choose(page, label, 'u0', 0);
  await progress.fill('0.2505');
  await settle(page);
  await stageHandle.scrollIntoViewIfNeeded();
  const pickup = await page.evaluate(() => window.__VIZ_API__.handleBox());
  await page.mouse.move(pickup.x, pickup.y);
  await page.mouse.down();
  await page.mouse.move(pickup.x, pickup.y);
  await page.mouse.up();
  equal(label + ' stationary pickup preserves off-grid progress', (await state(page)).lambda, 0.2505);

  const view = () => page.evaluate(() => {
    const { scene, u0, camera, playing } = window.__VIZ_API__.state;
    return { scene, u0, camera, playing, scrollX, scrollY };
  });
  for (const [start, checkpoints, returnAt] of [
    [0.25, [0.30]],
    [0.75, [0.80]],
    [0.47, [0.49, 0.50, 0.52, 0.58, 0.64, 0.70, 0.76, 0.82, 0.88, 0.94, 0.965], 0.97],
  ]) {
    await progress.fill(String(start));
    await settle(page);
    await stageHandle.scrollIntoViewIfNeeded();
    const { handle, targets } = await page.evaluate((values) => {
      const lab = window.__VIZ_API__;
      return { handle: lab.handleBox(), targets: values.map((lambda) => lab.anchorPoint(lambda)) };
    }, checkpoints);
    const before = await view();
    await page.mouse.move(handle.x, handle.y);
    await page.mouse.down();
    for (const [i, target] of targets.entries()) {
      await page.mouse.move(target.x, target.y);
      const lambda = (await state(page)).lambda;
      check(`${label} fixed probe dragged from λ=${start} reaches λ≈${checkpoints[i]}`,
        Math.abs(lambda - checkpoints[i]) < 0.01, String(lambda));
    }
    if (returnAt !== undefined) {
      await page.mouse.move(handle.x, handle.y);
      equal(`${label} fixed probe returns to the pickup pixel one lap later`, (await state(page)).lambda, returnAt);
    }
    await page.mouse.up();
    await settle(page);
    if (returnAt !== undefined) {
      equal(`${label} releasing at the pickup pixel keeps second-lap progress`, (await state(page)).lambda, returnAt);
      await probeReadoutChecks(page, label + ' after the fixed probe circuit', 698, 0, '1');
    }
    equal(`${label} fixed probe drag from λ=${start} keeps the camera and scroll position fixed and playback paused`,
      await view(), { ...before, playing: false });
  }
}

async function labChecks(page, lang) {
  const label = lang + ' standalone';
  equal(label + ' opens the trilogy at rest',
    fields(await state(page), ['scene', 'preset', 'lambda', 'playing']), ['trilogy', CARDS[0].id, 1, false]);
  const ids = CARDS.map(({ id }) => id);
  equal(label + ' lists the five cards in the DOM and API', await page.evaluate(() => [
    [...document.querySelectorAll('#presets [data-preset]')].map((button) => button.dataset.preset),
    window.__VIZ_API__.presets,
  ]), [ids, ids]);
  for (const [index, card] of CARDS.entries()) {
    const cardName = label + ' ' + card.scene;
    const button = page.locator(`[data-preset="${card.id}"]`);
    if (index === 0) await pauseWithoutScroll(page, cardName, () => button.click());
    else {
      await button.click();
      await page.locator('#stage').press('Space');
    }
    equal(cardName + ' activates its scene and card', [...fields(await state(page), ['scene', 'preset']),
      await button.getAttribute('aria-pressed')], [card.scene, card.id, 'true']);
    await page.locator('#now').fill(String(card.still));
    await settle(page);
    equal(cardName + ' slider sets the cited position', fields(await state(page), ['lambda', 'playing']), [card.still, false]);
    await readoutChecks(page, cardName, card);
  }

  const lens = page.locator('#lensToggleBtn');
  const before = fields(await state(page), ['scene', 'lambda']);
  await lens.click();
  await settle(page);
  equal(label + ' lens button changes the vocabulary in place',
    [...fields(await state(page), ['scene', 'lambda', 'lens']), await lens.getAttribute('aria-pressed')],
    [...before, 'geometry', 'true']);
  const geometry = await page.locator('#hudSub').textContent();
  check(label + ' geometry lens describes the two flows', /去相干内流|decoherence inflows/u.test(geometry), geometry);
  await page.locator('#stage').press('l');
  equal(label + ' L restores the algebra lens',
    [(await state(page)).lens, await lens.getAttribute('aria-pressed')], ['algebra', 'false']);

  await choose(page, label, 'tmode', 'spine');
  equal(label + ' fixed-spine view reads 512 + 3584', await page.locator('#hudBig').textContent(),
    lang === 'zh' ? '4096 = 512 + 3584 · M⊗³ 不动 512' : '4096 = 512 + 3584 · M⊗³ fixed 512');
  await choose(page, label, 'tmode', 'hex');
  check(label + ' hex view reads the factorization of 0xAAA',
    /0xAAA = 2730 = 42 × 65/u.test(await page.locator('#hudSub').textContent()));

  await choose(page, label, 'scene', 'trilogy');
  await choose(page, label, 'tier', 'soct');
  await choose(page, label, 'scene', 'klein');
  await handleChecks(page, label + ' Klein', 1);
  await page.locator('#now').press('End');
  await choose(page, label, 'sign', -1);
  equal(label + ' a negative Klein face sign reverses the four seam coefficients',
    fields((await state(page)).kleinNow, ['n', 'seam', 'nonzero']), [16, [2, 2, 2, 2], 4]);
  await choose(page, label, 'twist', 'torus');
  equal(label + ' torus gluing cancels every edge',
    [fields((await state(page)).kleinNow, ['seam', 'nonzero', 'closed']),
      await page.locator('#roKey').textContent()], [[[0, 0, 0, 0], 0, true], '2']);
  await handleChecks(page, label);

  await monodromyChecks(page, label);
  await choose(page, label, 'scene', 'vierbein');
  await choose(page, label, 'focus', 'clifford');
  equal(label + ' Clifford inspector displays eight even and eight odd basis elements',
    [await page.locator('#grid64 .b.cy:visible').count(), await page.locator('#grid64 .b.mg:visible').count()],
    [8, 8]);
  check(label + ' Clifford readout labels the parity split',
    /(?:偶|even) 8 · (?:奇|odd) 8/u.test(await page.locator('#roGrid').textContent()));
  await choose(page, label, 'focus', 'spin10');
  check(label + ' Spin(10) inspector reports all 16 matches',
    /PS ↔ so\(10\): 16\/16/u.test(await page.locator('#roVier').textContent()));
  await page.setViewportSize({ width: 390, height: 844 });
  await settle(page);
  equal(label + ' fits a phone without horizontal scrolling', await overflowX(page), 0);
  if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
}

async function embedChecks(page, lang, card) {
  const label = lang + ' embedded ' + card.scene;
  equal(label + ' opens at its cited, paused frame',
    fields(await state(page), ['scene', 'preset', 'lambda', 'playing']), [card.scene, card.id, card.still, false]);
  const note = page.locator('.tour-note');
  check(label + ' shows its model caption', await note.isVisible() && /MODEL/u.test(await note.innerText()));
  await readoutChecks(page, label, card);
  const pixels = await solidPixels(page);
  check(label + ' renders a lit solid', pixels && pixels.share > 0.01 && pixels.spread >= 0.04,
    JSON.stringify(pixels));
  for (const width of [320, 820]) {
    await page.setViewportSize({ width, height: 500 });
    await settle(page);
    equal(`${label} fits a ${width}px frame`,
      [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
    const share = await viewportShare(page, '#stage');
    check(`${label} stage takes at least 60% at ${width}px`, share >= 0.6, String(share));
  }
  if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
}

try {
  for (const lang of ['zh', 'en']) {
    await T.page.setViewportSize({ width: 1440, height: 900 });
    await T.goto(BOOK, ID, `?lang=${lang}`);
    await settle(T.page);
    if (lang === 'zh') {
      await arithmeticChecks(T.page);
      await evidenceChecks(T.page);
      if (T.results.some(({ ok }) => !ok)) break;
    }
    await labChecks(T.page, lang);
    for (const card of CARDS) {
      await T.page.setViewportSize({ width: 390, height: 500 });
      await T.goto(BOOK, ID, `?lang=${lang}&embed=1&preset=${card.id}`);
      await settle(T.page);
      await embedChecks(T.page, lang, card);
    }
  }
  if (T.results.every(({ ok }) => ok)) await stageFirstChecks(T, BOOK, ID, { solid: true });
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or failed requests', T.errors, []);
  equal('no external requests from the bilingual lab and cards', [...externalRequests], []);
  await T.finish();
}
