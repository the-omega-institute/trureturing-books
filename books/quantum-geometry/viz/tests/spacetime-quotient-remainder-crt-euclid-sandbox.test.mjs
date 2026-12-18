import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, playsAfter, session, settle, stageFirstChecks, stageView,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'spacetime-quotient-remainder-crt-euclid-sandbox';
const CHAPTER = 'ch38-s22-spacetime-as-quotient-remainder-crt-and-euclidean-clock';
const CARDS = [
  ['crt-coprime-60-spatial-remainder-lattice', 'crt'],
  ['commuting-orthogonal-vs-tilted-45deg-slices', 'proj'],
  ['euclidean-continued-fraction-55-34-clock', 'euclid'],
  ['sr-constant-dividend-cayley-budget', 'sr'],
  ['gr-mass-congestion-and-klein-throat-flip', 'gr'],
];
const VIEWS = [[1440, 900], [920, 640, true], [920, 500, true], [390, 844], [320, 620]];
const T = await session();
const { page, check } = T;

const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const audit = (method, ...args) => page.evaluate(
  ({ method, args }) => window.__SPACETIME_QR_LAB__[method](...args), { method, args });
const read = (p) => p.evaluate(() => window.__SPACETIME_QR_LAB__.getState());
const set = (p, state) => p.evaluate((state) => window.__SPACETIME_QR_LAB__.setState(state), state);
const fraction = (value) => {
  const [n, d = '1'] = String(value).split('/');
  return { n: BigInt(n), d: BigInt(d) };
};
const numeric = (value) => {
  const { n, d } = fraction(value);
  return Number(n) / Number(d);
};
const near = (actual, expected) => Math.abs(actual - expected) < 1e-12;
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
const sub = (a, b) => a.map((x, i) => x - b[i]);
const gcd = (a, b) => b ? gcd(b, a % b) : a;

async function crtChecks() {
  for (const [moduli, count, expectedMultiplicity, idempotents] of [
    [[3, 4, 5], 60, { 1: 60 }, ['40', '45', '36']],
    [[2, 3, 5], 30, { 1: 30 }, ['15', '10', '6']],
    [[2, 4, 6], 48, { 0: 36, 4: 12 }, null],
  ]) {
    // Enumerate the domain and compare every cell's fiber with the page.
    const fibers = new Map();
    for (let u = 0; u < count; u++) {
      const key = moduli.map((m) => u % m).join(',');
      if (!fibers.has(key)) fibers.set(key, []);
      fibers.get(key).push(u);
    }
    const triples = Array.from({ length: count }, (_, i) => [
      Math.floor(i / (moduli[1] * moduli[2])), Math.floor(i / moduli[2]) % moduli[1], i % moduli[2],
    ]);
    const cells = await page.evaluate(({ moduli, triples }) => triples.map((triple) =>
      window.__SPACETIME_QR_LAB__.cellAudit(...moduli, ...triple)), { moduli, triples });
    const crt = await audit('crtAudit', ...moduli);
    const label = 'CRT (' + moduli.join(', ') + ')';
    equal(label + ' cell count, reachability, multiplicity and idempotents',
      [crt.cells, crt.reachedCells, crt.compatibleCells, crt.emptyCells, crt.multiplicity, crt.idempotents, crt.bijective],
      [count, fibers.size, fibers.size, count - fibers.size, expectedMultiplicity, idempotents, Boolean(idempotents)]);
    equal(label + ' preimages and compatibility for every cell', cells.map((cell) => [cell.preimages, cell.compatible]),
      triples.map((triple) => [fibers.get(triple.join(',')) ?? [], fibers.has(triple.join(','))]));
    if (idempotents) {
      equal(label + ' CRT reconstruction in every cell', cells.map((cell) => cell.reconstruction.value),
        triples.map((triple) => fibers.get(triple.join(','))[0]));
      equal(label + ' idempotents represent the three unit vectors',
        crt.idempotents.map((e) => moduli.map((m) => Number(e) % m)), [[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
    }
  }

  const crt = await audit('crtAudit', 3, 4, 5);
  equal('CRT idempotents sum to 121 ≡ 1 mod 60',
    [crt.idempotentSum, crt.idempotentSumModM, crt.idempotentSquares, crt.idempotentProductsZero],
    ['121', '1', [true, true, true], true]);
  equal('47 ↔ (2, 3, 2) via 287, and 55 ↔ (1, 3, 0) via 175',
    crt.samples.slice(0, 2).map(({ u, triple, preimages, reconstruction }) =>
      [u, triple, preimages, reconstruction.sum, reconstruction.value]),
    [[47, [2, 3, 2], [47], '287', 47], [55, [1, 3, 0], [55], '175', 55]]);
  const reached = await audit('cellAudit', 2, 4, 6, 1, 1, 5);
  equal('(1, 1, 5) has four preimages congruent to 5 mod 12',
    [reached.preimages, reached.residueClass, reached.modulus], [[5, 17, 29, 41], 5, 12]);
  const empty = await audit('cellAudit', 2, 4, 6, 1, 0, 0);
  equal('(1, 0, 0) conflicts modulo gcd(2, 4) = 2',
    [empty.compatible, empty.preimages, empty.conflict.mi, empty.conflict.mj, empty.conflict.gcd],
    [false, [], 2, 4, 2]);
}

function projectOut(v, d) {
  const q = dot(v, d) / dot(d, d);
  return { q, r: sub(v, d.map((x) => q * x)) };
}

async function projectionChecks() {
  const v = [2, 2, 3];
  const x = [1, 0, 0];
  for (const [blade, d, delta, normSq] of [
    ['ortho', [0, 1, 0], ['0', '0', '0'], '0'],
    ['diag', [1, 1, 0], ['-1', '1', '0'], '2'],
    ['m2', [1, 2, 0], ['-4/5', '4/5', '0'], '32/25'],
  ]) {
    const result = await audit('projectionAudit', blade);
    for (const [name, first, second] of [['xFirst', x, d], ['dFirst', d, x]]) {
      const one = projectOut(v, first);
      const two = projectOut(one.r, second);
      const observed = result[name];
      const actual = [...observed.mid, ...observed.remainder, ...observed.quotients].map(numeric);
      const expected = [...one.r, ...two.r, one.q, two.q];
      check(blade + ' ' + name + ' projection and quotients',
        actual.length === expected.length && actual.every((value, i) => near(value, expected[i])),
        JSON.stringify(observed));
    }
    const commutes = dot(x, d) === 0;
    equal(blade + ' exact ΔR, squared norm and order dependence',
      [result.deltaR, result.deltaRNormSq, result.orderMatters, result.commuteOnBasis],
      [delta, normSq, !commutes, commutes]);
    equal(blade + ' idempotent blades and quaternion-triad Gram result',
      [result.idempotentX, result.idempotentD, result.quaternionTriadGram], [true, true, '1/4']);
  }
}

function euclidReference(a, b) {
  const steps = [];
  while (b) {
    const q = Math.floor(a / b);
    const r = a - q * b;
    steps.push({ a, b, q, r });
    [a, b] = [b, r];
  }
  return { steps, gcd: a };
}

// Evaluate each finite continued fraction from its tail.
function convergent(quotients) {
  let p = quotients.at(-1);
  let d = 1;
  for (const q of quotients.slice(0, -1).reverse()) [p, d] = [q * p + d, p];
  return [p, d];
}

async function euclidChecks() {
  for (const [a, b, quotients] of [
    [55, 34, [1, 1, 1, 1, 1, 1, 1, 2]], [64, 8, [8]], [34, 21, [1, 1, 1, 1, 1, 1, 2]],
  ]) {
    const label = 'Euclidean clock (' + a + ', ' + b + ')';
    const result = await audit('euclidAudit', a, b);
    const ref = euclidReference(a, b);
    equal(label + ' quotients and number of beats',
      [result.continuedFraction.map(Number), result.beats], [quotients, quotients.length]);
    equal(label + ' division equations and terminal gcd', [result.steps, result.gcd, result.halted],
      [ref.steps.map(({ a, b, q, r }, i) => ({ k: i + 1, equation: a + ' = ' + q + ' * ' + b + ' + ' + r,
        q: String(q), r: String(r) })), String(ref.gcd), true]);
    equal(label + ' all convergents', result.convergents,
      quotients.map((_, i) => convergent(quotients.slice(0, i + 1)).join('/')));
    equal(label + ' determinants alternate as (−1)^k', result.determinants,
      quotients.slice(1).map((_, i) => String((-1) ** (i + 2))));
    check(label + ' convergents are reduced and Bézout coefficients recover the gcd',
      result.convergentsCoprime && result.lastConvergentEqualsInput && result.bezout.holds
      && a * Number(result.bezout.x) + b * Number(result.bezout.y) === ref.gcd);
  }

  const counts = [];
  let maxBeats = 0;
  let maxPairs = [];
  for (let a = 2; a <= 64; a++) {
    for (let b = 1; b < a; b++) {
      const beats = euclidReference(a, b).steps.length;
      counts[beats - 1] = (counts[beats - 1] ?? 0) + 1;
      if (beats > maxBeats) {
        maxBeats = beats;
        maxPairs = [];
      }
      if (beats === maxBeats) maxPairs.push([a, b]);
    }
  }
  const histogram = await audit('euclidHistogramAudit', 64);
  equal('exhaustive 2,016-pair histogram and longest pair',
    [histogram.pairs, histogram.beatCounts, histogram.maxBeats, histogram.maxPairs, histogram.atLeastNine],
    [counts.reduce((sum, count) => sum + count, 0), counts, maxBeats, maxPairs,
      counts.slice(8).reduce((sum, count) => sum + count, 0)]);
  equal('histogram totals, unique eight-beat pair and no longer pairs',
    [histogram.pairs, histogram.beatCounts, histogram.maxPairs, histogram.atLeastNine],
    [2016, [216, 455, 551, 454, 245, 82, 12, 1], [[55, 34]], 0]);

  const dottie = await audit('dottieCFAudit');
  let theta = 0;
  for (let i = 0; i < 200; i++) theta = Math.cos(theta);
  const lo = fraction(dottie.lower);
  const hi = fraction(dottie.upper);
  check('Dottie interval brackets the cosine fixed point with exact width 2⁻⁴⁸',
    numeric(dottie.lower) <= theta && theta <= numeric(dottie.upper)
    && ((hi.n * lo.d - lo.n * hi.d) << 48n) === hi.d * lo.d
    && dottie.widthIsTwoToMinus48 && !dottie.undecided, JSON.stringify(dottie));
  const prefix = Array.from({ length: 8 }, () => {
    const q = Math.floor(theta);
    theta = 1 / (theta - q);
    return String(q);
  });
  equal('Dottie CF prefix from the cosine fixed point', dottie.firstEight, prefix);
  equal('Dottie CF prefix [0; 1, 2, 1, 4, 1, 40, 1]', dottie.firstEight, ['0', '1', '2', '1', '4', '1', '40', '1']);

  const stepped = await page.evaluate(() => {
    const lab = window.__SPACETIME_QR_LAB__;
    lab.setState({ scene: 'euclid', pair: '55,34' });
    return [lab.resetEuclid().done, ...Array.from({ length: 9 }, () => lab.stepEuclid().done)];
  });
  equal('Euclidean probe resets and advances through the eight distinct beats', stepped, [0, 1, 2, 3, 4, 5, 6, 7, 8, 8]);
}

function ratio(n, d) {
  const divisor = gcd(n, d);
  return divisor === d ? String(n / divisor) : n / divisor + '/' + d / divisor;
}

async function cayleyAndGravityChecks() {
  for (const [u, p, q] of [['0', 0, 1], ['1/3', 1, 3], ['1/2', 1, 2], ['1', 1, 1]]) {
    const cayley = await audit('cayleyAudit', u);
    const den = q * q + p * p;
    const time = q * q - p * p;
    const space = 2 * p * q;
    equal('exact Cayley split at u = ' + u,
      [cayley.properTimeRatio, cayley.beta, cayley.kappaTime, cayley.kappaSpace, cayley.sum, cayley.sumIsOne],
      [ratio(time, den), ratio(space, den), ratio(time ** 2, den ** 2), ratio(space ** 2, den ** 2), '1', true]);
  }

  const masses = [8, 32, 56];
  for (const mass of masses) {
    const frame = await audit('gravityAudit', mass);
    equal('64-slot frame with mass remainder ' + mass,
      [frame.rMass, frame.qGrav, frame.total, frame.epsilon, frame.throatFrame, frame.renormalized],
      [mass, 64 - mass, 64, ratio(64 - mass, 64), mass === 56, mass === 56 ? 64 : null]);
  }

  const gravity = await audit('gravityAudit', 56);
  equal('frame quotients are 56, 32 and 8', gravity.frames.map((frame) => frame.qGrav), [56, 32, 8]);
  const throat = gravity.throat;
  equal('isotropic throat at ρ = M/2 has areal radius 2M',
    [throat.M, throat.minimumAt, throat.minimumArealRadius, throat.equalsTwoM], ['1', '1/2', '2', true]);
  equal('throat sample coordinates', throat.samples.map((sample) => sample.r), ['1/16', '1/8', '1/4', '1/2', '1', '2', '4']);
  const areal = (rho) => rho * (1 + 1 / (2 * rho)) ** 2;
  for (const sample of throat.samples) {
    const rho = numeric(sample.r);
    const inverse = 1 / (4 * rho);
    equal('inversion and equal areal radii at ρ = ' + sample.r,
      [numeric(sample.inverse), numeric(sample.arealRadius), numeric(sample.arealAtInverse)],
      [inverse, areal(rho), areal(inverse)]);
    check('involution and conformal line element at ρ = ' + sample.r,
      sample.arealPreserved && sample.conformal && sample.involution && sample.atLeast2M
      && (rho === 0.5 ? areal(rho) === 2 : areal(rho) > 2), JSON.stringify(sample));
  }
  equal('u64 sketch shows three independent remainders and eight direct DIV beats',
    gravity.u64, { residuesOf55: [1, 3, 0], parallelCycles: 1, serialDivisions: 8 });
  equal('graviton polarizations in dimensions 3, 4 and 5',
    gravity.gravitonPolarizations.map(({ D, count }) => [D, count]), [[3, 0], [4, 2], [5, 5]]);
}

async function clockControls(p, lang) {
  const stepNo = p.locator('#stepNo');
  const beat = (index, total) => stepNo.innerText().then((text) =>
    equal(lang + ' Euclidean control reads ' + index + ' / ' + total, text, index + ' / ' + total));
  const click = async (selector) => {
    await p.locator(selector).click();
    await settle(p);
  };
  await click('#sceneChips [data-scene="euclid"]');
  await click('#pairChips [data-pair="55,34"]');
  await click('#resetBtn');
  await beat(0, 8);
  for (let index = 1; index <= 8; index++) {
    await click(index % 2 ? '#stepChip' : '#stepBtn');
    await beat(index, 8);
    if (index === 2) {
      const hud = await p.locator('#hudBig').innerText();
      check(lang + ' beat 2 shows the next division equation', /34 = 1 · 21 \+ 13/u.test(hud), hud);
    }
  }
  await click('#stepBtn');
  equal(lang + ' advancing past the final beat stays at 8 / 8', await stepNo.innerText(), '8 / 8');
  await click('#resetChip');
  equal(lang + ' stage reset restores 0 / 8', await stepNo.innerText(), '0 / 8');
  await click('#pairChips [data-pair="64,8"]');
  await beat(0, 1);
  await click('#stepBtn');
  await beat(1, 1);
  await click('#resetBtn');
  equal(lang + ' side reset restores 0 / 1', await stepNo.innerText(), '0 / 1');
  await click('#stepChip');
  equal(lang + ' stage step completes the one-beat example', await stepNo.innerText(), '1 / 1');
}

async function latticeControls(p, lang) {
  await set(p, { scene: 'crt', mods: '345', sel: 'u47', lambda: 1 });
  await p.locator('#stage').scrollIntoViewIfNeeded();
  await settle(p);
  const pick = await p.evaluate(() => {
    const lab = window.__SPACETIME_QR_LAB__;
    const cells = [];
    for (let a = 0; a < 3; a++) {
      for (let b = 0; b < 4; b++) {
        for (let c = 0; c < 5; c++) {
          const triple = [a, b, c];
          cells.push({ triple, ...lab.cellPoint(triple) });
        }
      }
    }
    return cells.sort((a, b) => b.depth - a.depth)[0];
  });
  const beforeClick = await read(p);
  check(lang + ' projected 3D click targets a different lattice cell', !isDeepStrictEqual(beforeClick.sel, pick.triple));
  await p.mouse.click(pick.x, pick.y);
  await settle(p);
  const clicked = await read(p);
  equal(lang + ' clicking the front lattice cell inspects it', clicked.sel, pick.triple);
  equal(lang + ' clicking the cell keeps the camera still', clicked.camera, beforeClick.camera);

  await p.mouse.move(pick.x, pick.y);
  await p.mouse.down();
  await p.mouse.move(pick.x + 60, pick.y + 20, { steps: 6 });
  await p.mouse.up();
  await settle(p);
  const dragged = await read(p);
  equal(lang + ' orbit drag preserves the lattice selection', dragged.sel, pick.triple);
  check(lang + ' orbit drag turns the camera', Math.abs(dragged.camera.yaw - clicked.camera.yaw) > 0.05);

  const modChip = p.locator('#choiceChips [data-mod="246"]');
  await modChip.click();
  await settle(p);
  const { mods, sel } = await read(p);
  equal(lang + ' non-coprime chip selects (1, 1, 5)', [mods, sel, await modChip.getAttribute('aria-pressed')],
    ['246', [1, 1, 5], 'true']);
  const cell = p.locator('#roCell');
  const reached = await cell.innerText();
  check(lang + ' lattice readout lists the four preimages', /5, 17, 29, 41/u.test(reached), reached);
  const empty = p.locator('#selChips [data-sel="c100"]');
  await empty.click();
  await settle(p);
  equal(lang + ' empty-cell chip selects (1, 0, 0)', [(await read(p)).sel, await empty.getAttribute('aria-pressed')],
    [[1, 0, 0], 'true']);
  const conflict = await cell.innerText();
  check(lang + ' empty cell names gcd(2, 4) = 2', /gcd\(2, 4\) = 2/u.test(conflict), conflict);
}

async function lensAndHandleChecks(p, lang) {
  await set(p, { scene: 'sr', lens: 'math', lambda: 0.2 });
  await settle(p);
  const lens = p.locator('#lensToggleBtn');
  const hud = p.locator('#hudSub');
  const arithmetic = await hud.innerText();
  const before = await read(p);
  await lens.click();
  await settle(p);
  const after = await read(p);
  equal(lang + ' spacetime lens preserves the rail state, camera and geometry',
    [after.lens, await lens.getAttribute('aria-pressed'), after.scene, after.lambda, after.camera, after.activePoints],
    ['phys', 'true', before.scene, before.lambda, before.camera, before.activePoints]);
  check(lang + ' spacetime lens changes the explanation', (await hud.innerText()) !== arithmetic);
  if (lang === 'en') equal('English spacetime lens has no visible CJK', await cjkLeftovers(p), []);
  await lens.click();
  await settle(p);
  equal(lang + ' arithmetic lens restores its explanation',
    [(await read(p)).lens, await lens.getAttribute('aria-pressed'), await hud.innerText()], ['math', 'false', arithmetic]);

  // Follow the projected Cayley arc with the same offset used to grab the handle.
  const handle = p.locator('#stageHandle');
  await handle.scrollIntoViewIfNeeded();
  const anchors = await p.evaluate(() => {
    const lab = window.__SPACETIME_QR_LAB__;
    return [0.2, 0.5, 0.8].map((lambda) => lab.anchorPoint(lambda));
  });
  const box = await handle.boundingBox();
  check(lang + ' Cayley rail has a visible handle', Boolean(box));
  if (!box) return;
  const [start, middle, end] = anchors;
  const delta = [middle.x - start.x, middle.y - start.y];
  const length = Math.hypot(...delta);
  check(lang + ' projected Cayley rail has room for an off-center grab', length > 20, 'distance ' + length);
  const offset = delta.map((d) => 10 * d / length);
  const grab = [box.x + box.width / 2 + offset[0], box.y + box.height / 2 + offset[1]];
  const position = ({ x, y }) => [grab[0] + x - start.x, grab[1] + y - start.y];
  await p.mouse.move(...grab);
  await p.mouse.down();
  try {
    check(lang + ' off-center press grabs #stageHandle', await handle.evaluate((el) => el.classList.contains('dragging')));
    equal(lang + ' off-center press preserves λ', (await read(p)).lambda, 0.2);
    await p.mouse.move(...grab);
    equal(lang + ' stationary pointer preserves λ', (await read(p)).lambda, 0.2);
    for (const [target, expected] of [[middle, 0.5], [end, 0.8]]) {
      await p.mouse.move(...position(target), { steps: 5 });
      const lambda = (await read(p)).lambda;
      check(lang + ' off-center drag follows the projected anchor at λ = ' + expected,
        Math.abs(lambda - expected) <= 0.02, 'λ = ' + lambda);
    }
  } finally {
    await p.mouse.up();
  }
  check(lang + ' pointer release ends handle drag',
    await handle.evaluate((el) => !el.classList.contains('dragging')));
  equal(lang + ' handle drag preserves the camera', (await read(p)).camera, before.camera);
}

async function modalKeyboardChecks(p, lang) {
  const drawer = p.locator('#drawer');
  const opener = p.locator('#infoBtn');
  const state = () => p.evaluate(() => {
    const app = document.querySelector('#app');
    const active = document.activeElement;
    return [active.id, document.querySelector('#drawer').contains(active), app.inert, app.getAttribute('aria-hidden')];
  });
  await opener.focus();
  await p.keyboard.press('Enter');
  check(lang + ' compact drawer opens as a modal',
    await drawer.isVisible() && (await drawer.getByRole('dialog').getAttribute('aria-modal')) === 'true');
  equal(lang + ' modal focuses close and makes the app inert', await state(), ['drawerClose', true, true, 'true']);

  const focusables = drawer.locator('a[href], button, input, select, textarea, [tabindex]').filter({ visible: true });
  check(lang + ' compact drawer has multiple visible focus targets', (await focusables.count()) > 1);
  await p.keyboard.press('Shift+Tab');
  check(lang + ' Shift+Tab wraps to the last focusable in the drawer',
    await focusables.last().evaluate((el) => document.activeElement === el && el.closest('#drawer') !== null));
  await p.keyboard.press('Tab');
  equal(lang + ' Tab wraps back to drawer close', await state(), ['drawerClose', true, true, 'true']);
  if (lang === 'en') equal('English compact drawer has no visible CJK', await cjkLeftovers(p), []);
  await p.keyboard.press('Escape');
  check(lang + ' Escape closes the compact drawer', await drawer.isHidden());
  equal(lang + ' Escape restores the app and opener focus', await state(), ['infoBtn', false, false, null]);
}

async function plainBadges(p, area, lang, gids, palette) {
  const label = lang + ' ' + area;
  const boxes = p.locator(area + ' .lean:not(.num, .model, .argued, .open, .frozen)');
  const badges = await boxes.evaluateAll((boxes, lang) => boxes.map((box) => {
    const badge = box.querySelector('.ok');
    const link = box.querySelector('a[data-lean-gid]');
    const statement = box.querySelector('.' + lang);
    return {
      gid: link?.dataset.leanGid, href: link?.href, text: badge?.textContent.trim(),
      axiomFree: Boolean(badge?.querySelector('.af')), color: badge && getComputedStyle(badge).color,
      visible: Boolean(badge?.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
        && link?.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })),
      statement: statement?.textContent.trim(), linkCount: box.querySelectorAll('a').length,
      commentary: Boolean(box.querySelector('.lean, [data-bench], [data-preset]')),
    };
  }), lang);
  equal(label + ' shows 15 distinct plain Lean boxes in registry order', badges.map(({ gid }) => gid), gids);
  const commentary = /(?:\b(?:NUM|MODEL)\b|\b(?:card|experiment)\s*[1-5]\b|卡\s*[1-5]|本书的读法)/iu;
  for (const badge of badges) {
    check(label + ' shows a visible Lean statement and pinned permalink for ' + badge.gid,
      badge.visible && badge.text?.includes('LEAN ✓') && badge.statement && badge.linkCount === 1
      && /\/blob\/[0-9a-f]{40}\/[^#?]+(?:#L\d+)?$/u.test(badge.href), JSON.stringify(badge));
    check(label + ' plain Lean statement excludes card, NUM and MODEL commentary for ' + badge.gid,
      !badge.commentary && !commentary.test(badge.statement), badge.statement);
  }
  equal(label + ' uses four blue axiom-free badges and eleven green badges',
    [badges.filter((badge) => badge.axiomFree).map(({ color }) => color),
      badges.filter((badge) => !badge.axiomFree).map(({ color }) => color)],
    [Array(4).fill(palette[0]), Array(11).fill(palette[1])]);
  return badges;
}

async function evidenceAndCopyChecks(p, lang) {
  const manuscript = (name) => readFileSync(new URL('../../' + lang + '/' + name + '.md', import.meta.url), 'utf8');
  const chapter = manuscript(CHAPTER);
  const row = manuscript('appendix-a-s03-verbatim-ledger').split('\n')[180];
  const cells = (row ?? '').split('|').slice(1, -1).map((cell) => cell.trim());
  equal(lang + ' ledger A174 has four cells', cells.length, 4);
  check(lang + ' ledger A174 identifies the sandbox in cell 3', cells[0]?.startsWith('**A174**') &&
    cells[2]?.includes('`' + ID + '`') && cells[2].includes('`OMEGA//SPACETIME-QR`'));
  const anchor = 'sec-ch38-spacetime-as-quotient-remainder-crt-and-euclidean-clock';
  check(lang + ' ledger A174 links to the §38.22 chapter anchor in cell 4',
    cells[3]?.includes('[§38.22](' + CHAPTER + '.md#' + anchor + ')'));

  const gravity = await p.locator('#basis .' + lang + ':visible [data-bench="gr"]').innerText();
  const radialLineElement = lang === 'zh' ? '共形径向线元' : 'conformal radial line element';
  check(lang + ' gravity bench gives the preserved conformal radial line element',
    gravity.includes(radialLineElement + ' ψ(ι(ρ))⁴(ι′(ρ))² = ψ(ρ)⁴') &&
    !/preserves the areal radius and the conformal factor|保持面积半径与共形因子/u.test(gravity), gravity);

  await set(p, { scene: 'crt', mods: '246', lambda: 1 });
  await settle(p);
  equal(lang + ' noncoprime CRT footer gives compatibility, image size and multiplicity',
    await p.locator('#formula').textContent(),
    'rᵢ ≡ rⱼ (mod gcd(mᵢ, mⱼ)) · |π(ℤ/Mℤ)| = lcm(m₁, m₂, m₃), mult = M / lcm');

  const citations = new Set([...chapter.matchAll(/\blean="([^"]+)"/gu)].flatMap(([, value]) => value.split(',')));
  const registry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url), 'utf8'));
  const gids = registry.visualizations.find((entry) => entry.id === ID).lean.map(({ gid }) => gid);
  equal('registry declares 15 distinct GIDs', new Set(gids).size, 15);
  equal(lang + ' chapter 38.22 cites every basis GID', gids.filter((gid) => !citations.has(gid)), []);
  const palette = await p.evaluate(() => {
    const sample = document.body.appendChild(document.createElement('span'));
    const colors = ['--tr-axiom-free', '--ok'].map((token) => {
      sample.style.color = 'var(' + token + ')';
      return getComputedStyle(sample).color;
    });
    sample.remove();
    return colors;
  });
  check(lang + ' axiom-free and verified palette tokens resolve to different colors', palette[0] !== palette[1], palette.join(' / '));
  const basis = await plainBadges(p, '#basis', lang, gids, palette);
  const model = await p.locator('#basis .lean.model .' + lang).innerText();
  const checks = lang === 'zh' ? [
    ['direct recurrence data dependence and pipeline scope', [/沿递推.*逐拍直接求值/u, /第 k \+ 1 拍的除数输入 r[kₖ] 要等第 k 拍的余数输出/u,
      /不是对一切流水线、电路或硬件的下界/u]],
    ['composite order dependence and MODEL causal reading', [/复合的次序依赖（算术事实，NUM）/u, /把它读作因果排队与时间先后属于本读法/u]],
    ['isotropic ρ and the Schwarzschild areal coordinate', [/各向同性径向坐标 ρ = M\/2 处（面积半径 2M）/u,
      /史瓦西面积坐标跨 rSchw = 2M/u, /结构类比/u, /克鲁斯卡尔—塞凯赖什坐标里 rSchw = 2M 处并无翻转/u]],
  ] : [
    ['direct recurrence data dependence and pipeline scope', [/evaluating the recurrence.*directly beat by beat/u,
      /divisor input r[kₖ] of beat k \+ 1 waits for the remainder output of beat k/u,
      /not a lower bound for every pipeline, circuit or piece of hardware/u]],
    ['composite order dependence and MODEL causal reading', [/order dependence of the composite \(an arithmetic fact, NUM\)/u,
      /reading it as causal queuing and temporal order belongs to this reading/u]],
    ['isotropic ρ and the Schwarzschild areal coordinate', [/isotropic radial coordinate ρ = M\/2 \(areal radius 2M\)/u,
      /across the standard Schwarzschild areal coordinate rSchw = 2M/u, /structural analogy/u,
      /regular Kruskal–Szekeres chart nothing flips at rSchw = 2M/u]],
  ];
  for (const [label, patterns] of checks) {
    const missing = patterns.filter((pattern) => !pattern.test(model));
    check(lang + ' MODEL copy states ' + label, missing.length === 0, 'missing ' + missing.join(', '));
  }
  const drawer = p.locator('#drawer');
  await p.locator('#infoBtn').click();
  check(lang + ' drawer opens from the theory interface', await drawer.isVisible());
  const clones = await plainBadges(p, '#drawerEvidence', lang, gids, palette);
  equal(lang + ' drawer clones every Lean statement and permalink', clones, basis);
  if (lang === 'en') equal('English desktop drawer has no visible CJK', await cjkLeftovers(p), []);
  await p.keyboard.press('Escape');
  check(lang + ' Escape closes the evidence drawer', await drawer.isHidden());
}

async function layoutChecks(p, label, lang) {
  const view = await stageView(p, '#stage');
  equal(label + ' stage, tour and strip layout overlaps', view?.layout, []);
  equal(label + ' title, chips and legend overlaps', view?.hud, []);
  equal(label + ' horizontal overflow', await overflowX(p), 0);
  if (lang === 'en') equal(label + ' has no visible CJK', await cjkLeftovers(p), []);
}

async function viewsAndCards(lang) {
  for (const [width, height, embed] of VIEWS) {
    const label = lang + ' ' + width + '×' + height + (embed ? ' embed' : '');
    const p = await T.open(BOOK, ID, '?lang=' + lang + (embed ? '&embed=1' : ''), {
      viewport: { width, height }, locale: lang === 'zh' ? 'zh-CN' : 'en-US',
    });
    try {
      await set(p, { lambda: 1 });
      await settle(p);
      await layoutChecks(p, label, lang);
      if (width === 320) await modalKeyboardChecks(p, lang);
      if (width === 1440) {
        equal(lang + ' experiment card IDs in order', await p.locator('#presets [data-preset]').evaluateAll(
          (buttons) => buttons.map((button) => button.dataset.preset)), CARDS.map(([id]) => id));
        for (const [id, scene] of CARDS) {
          const card = p.locator('[data-preset="' + id + '"]');
          check(lang + ' card plays ' + id, await playsAfter(p, () => card.click(),
            () => window.__SPACETIME_QR_LAB__.state, { timeout: 8000 }));
          const state = await read(p);
          equal(lang + ' active preset, scene and pressed state for ' + id,
            [state.preset, state.scene, await card.getAttribute('aria-pressed'),
              await p.locator('#sceneChips [data-scene="' + scene + '"]').getAttribute('aria-pressed')],
            [id, scene, 'true', 'true']);
          if (lang === 'en') equal('English card has no visible CJK ' + id, await cjkLeftovers(p), []);
        }
        await clockControls(p, lang);
        await latticeControls(p, lang);
        await lensAndHandleChecks(p, lang);
        await evidenceAndCopyChecks(p, lang);
      }
    } finally {
      await p.context().close();
    }
  }
}

try {
  await stageFirstChecks(T, BOOK, ID, { solid: true });
  await T.goto(BOOK, ID, '?lang=en');
  await settle(page);
  check('the page exposes a frozen audit probe',
    await page.evaluate(() => Boolean(window.__SPACETIME_QR_LAB__) && Object.isFrozen(window.__SPACETIME_QR_LAB__)));
  for (const checks of [crtChecks, projectionChecks, euclidChecks, cayleyAndGravityChecks]) await checks();
  for (const lang of ['zh', 'en']) await viewsAndCards(lang);
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console, page or request errors', T.errors, []);
  await T.finish();
}
