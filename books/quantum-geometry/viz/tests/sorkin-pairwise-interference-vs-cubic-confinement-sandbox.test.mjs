import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, solidChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'sorkin-pairwise-interference-vs-cubic-confinement-sandbox';
const CARDS = {
  sorkin: 'sorkin-three-slit-eight-mask-cancellation',
  saddle: 'convex-positivity-vs-cubic-negative-saddle',
  signal: 'pythagorean-345-no-signaling-lock',
  bargmann: 'bargmann-three-edge-loop-and-world-op64',
  simplex: 'simplex-edge-wave-vs-cubic-baryon-confinement',
};
const SLITS = ['A', 'B', 'C'];
const MASKS = { none: [], A: [0], B: [1], C: [2], AB: [0, 1], BC: [1, 2], CA: [2, 0], ABC: [0, 1, 2] };
const RULES = [
  { id: 'quad', power: 2n, witness: [2, 3, 0], nonzero: 0, i3: '0' },
  { id: 'cubic-signed', power: 3n, witness: [1, 2, 3], nonzero: 64, i3: '36' },
  { id: 'cubic-abs', power: 3n, absolute: true, witness: [1, 1, 1], nonzero: 58, i3: '6' },
  { id: 'quartic', power: 4n, witness: [1, 1, 1], nonzero: 58, i3: '36' },
];

// Reference calculations run in Node. The browser only supplies observations.
const abs = (n) => n < 0n ? -n : n;
function rational(numerator, denominator = 1n) {
  let a = abs(numerator);
  let b = abs(denominator);
  while (b) [a, b] = [b, a % b];
  const divisor = denominator < 0n ? -a : a;
  return [numerator / divisor, denominator / divisor];
}
const integer = (n) => [BigInt(n), 1n];
const ZERO = integer(0);
const ONE = integer(1);
const add = ([a, b], [c, d]) => rational(a * d + b * c, b * d);
const subtract = ([a, b], [c, d]) => rational(a * d - b * c, b * d);
const multiply = ([a, b], [c, d]) => rational(a * c, b * d);
const divide = ([a, b], [c, d]) => rational(a * d, b * c);
const pow = ([n, d], exponent) => [n ** exponent, d ** exponent];
const sum = (values) => values.reduce(add, ZERO);
const product = (values) => values.reduce(multiply, ONE);
const format = ([n, d]) => (d === 1n ? String(n) : n + '/' + d).replace('-', '−');
const formatRecord = (record) => Object.fromEntries(Object.entries(record).map(([key, value]) => [key, format(value)]));
const near = (a, b) => Math.abs(a - b) < 1e-12;
const AXES = [0, 1, 2];
const BASIS = AXES.map((i) => AXES.map((j) => integer(Number(i === j))));

function determinant3(matrix) {
  // The three cyclic diagonals are positive and the three reversed ones negative.
  const diagonals = (direction) => sum(AXES.map((start) => product(
    AXES.map((row) => matrix[row][(start + direction * row + 3) % 3]),
  )));
  return subtract(diagonals(1), diagonals(-1));
}

function maskWeights(evaluate) {
  return Object.fromEntries(Object.entries(MASKS).map(([key, members]) => [key, evaluate(members)]));
}

function difference(weights, subset) {
  return sum(Object.entries(MASKS)
    .filter(([, members]) => members.every((i) => subset.includes(i)))
    .map(([key, members]) => multiply(weights[key], integer((-1) ** (subset.length - members.length)))));
}

function intensity(rule, amplitudes, eta = ZERO) {
  const power = ([n, d]) => pow([rule.absolute ? abs(n) : n, d], rule.power);
  return add(multiply(subtract(ONE, eta), power(sum(amplitudes))),
    multiply(eta, sum(amplitudes.map(power))));
}

function slitWeights(rule, amplitudes) {
  return maskWeights((members) => intensity(rule, members.map((i) => integer(amplitudes[i]))));
}

const T = await session();
const { page, check, goto } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const read = (target = page) => target.evaluate(() => window.SORKIN_PAIRWISE_DEBUG.state);
const choose = async (control, value) => {
  const button = page.locator('[data-' + control + '="' + value + '"]');
  await button.click();
  await settle(page);
  equal(control + '=' + value + ' is pressed', await button.getAttribute('aria-pressed'), 'true');
};
const fill = async (selector, value) => {
  await page.locator(selector).fill(String(value));
  await settle(page);
};
const seek = (value) => fill('#now', value);

async function pause(target) {
  await target.locator('#play').evaluate((button) => {
    if (button.getAttribute('aria-pressed') === 'true') button.click();
  });
  await settle(target);
}

async function descriptionCheck(p, lang, context) {
  const desc = await p.locator('meta[name="description"]').getAttribute('content');
  const localized = lang === 'en'
    ? desc?.startsWith('The Born square') && !/[\u3000-\u303F\u3400-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/u.test(desc)
    : desc?.startsWith('玻恩的平方') && !desc.includes('The Born square');
  check(context + ' has a localized meta description', Boolean(localized), desc);
}

async function cardChecks() {
  await goto(BOOK, ID);
  await settle(page);
  equal('five presets in page order', await page.locator('#presets [data-preset]').evaluateAll(
    (buttons) => buttons.map((b) => b.dataset.preset)), Object.values(CARDS));
  for (const [scene, card] of Object.entries(CARDS)) {
    check(card + ' starts and advances the clock', await playsAfter(page,
      () => page.locator('[data-preset="' + card + '"]').click()));
    await pause(page);
    const state = await read();
    equal(card + ' selects its scene and pauses', [state.preset, state.scene, state.playing], [card, scene, false]);
    // Measure a fixed frame so the pixel coverage does not depend on playback speed.
    await seek(scene === 'bargmann' ? 0.33 : 1);
    await solidChecks(T, BOOK, ID, page, { rest: false });
  }
}

async function checkMask(key) {
  const members = MASKS[key];
  const expectedSlits = Object.fromEntries(SLITS.map((name, i) => [name, members.includes(i)]));
  const { maskId, maskBits, slits } = await read();
  const pressedMask = await page.locator('[data-mask][aria-pressed="true"]').evaluateAll(
    (buttons) => buttons.map((b) => b.dataset.mask));
  const pressedSlits = await page.locator('[data-slit][aria-pressed="true"]').evaluateAll(
    (buttons) => buttons.map((b) => b.dataset.slit));
  equal(key + ' mask and slit toggles agree',
    [maskId, maskBits, slits, pressedMask, pressedSlits],
    [key, members.reduce((bits, i) => bits + 2 ** i, 0), expectedSlits,
      [key], SLITS.filter((name) => expectedSlits[name])]);
}

async function sorkinChecks() {
  await choose('scene', 'sorkin');
  await fill('#eta', 0);
  equal('all eight masks in the intended order', await page.locator('[data-mask]').evaluateAll(
    (buttons) => buttons.map((b) => b.dataset.mask)), Object.keys(MASKS));
  for (const key of Object.keys(MASKS)) {
    await choose('mask', key);
    await checkMask(key);
  }
  for (const [slit, mask] of [['A', 'BC'], ['B', 'C'], ['C', 'none'], ['C', 'C'], ['B', 'BC'], ['A', 'ABC']]) {
    await page.locator('[data-slit="' + slit + '"]').click();
    await settle(page);
    await checkMask(mask);
  }

  for (const rule of RULES) {
    await choose('rule', rule.id);
    const triples = [];
    for (let a = -2; a <= 2; a++) {
      for (let b = -2; b <= 2; b++) {
        for (let c = -2; c <= 2; c++) triples.push([a, b, c]);
      }
    }
    const expected = triples.map((triple) => format(difference(slitWeights(rule, triple), AXES)));
    const actual = await page.evaluate(({ id, triples }) => triples.map((triple) =>
      window.SORKIN_PAIRWISE_DEBUG.calc.i3(id, triple, '0')), { id: rule.id, triples });
    const mismatch = expected.findIndex((value, i) => value !== actual[i]);
    check(rule.id + ' agrees with all 125 exact inclusion–exclusion sums', mismatch === -1,
      mismatch === -1 ? '' : 'at ' + triples[mismatch] + ', got ' + actual[mismatch] + ', expected ' + expected[mismatch]);
    const weights = slitWeights(rule, rule.witness);
    const i3 = format(difference(weights, AXES));
    const i2 = format(difference(slitWeights(rule, [2, 3, 0]), [0, 1]));
    const { sorkin: { triples: scan } } = await read();
    equal(rule.id + ' scan total, zero count and witness',
      [scan.total, scan.zero, scan.nonzero, scan.witness.amps, scan.witness.I3, scan.i2of23, scan.weights],
      [125, 125 - rule.nonzero, rule.nonzero, rule.witness, i3, i2, formatRecord(weights)]);
    equal(rule.id + ' exact reference witness', i3, rule.i3);
    if (rule.id === 'quad') {
      equal('quadratic I₂(2, 3) is nonzero', i2, '12');
      await seek(1);
      const { sorkin } = await read();
      check('the quadratic residual is flat after eight terms and pairwise fringes survive',
        sorkin.runningTerms === 8 && near(sorkin.runningMax, 0) && sorkin.screen.maxI2 > 0);
      check('the quadratic readout shows 125/125 and I₂(2, 3) = 12',
        /125 \/ 125.*I₂\(2, 3\) = 12/.test(await page.locator('#roSorkin').innerText()));
    } else {
      check(rule.id + ' displays the nonzero count and witness',
        (await page.locator('#roRule').innerText()).includes(rule.nonzero + ' / 125')
        && (await page.locator('#roKey').innerText()).endsWith(' = ' + i3));
    }
  }
}

function pitReference(rule, eta) {
  const point = [1, -2, 0];
  const evaluate = (a, b) => intensity(rule, [point[0] + a, point[1] + b, point[2]].map(integer), eta);
  const z = evaluate(0, 0);
  const centered = (a, b) => subtract(add(evaluate(a, b), evaluate(-a, -b)), multiply(integer(2), z));
  // Centered differences recover second derivatives exactly for degree at most three.
  const aa = centered(1, 0);
  const bb = centered(0, 1);
  const ab = divide(subtract(subtract(centered(1, 1), aa), bb), integer(2));
  return {
    z: format(z),
    hess: [aa, ab, bb].map(format),
    hessDet: format(subtract(multiply(aa, bb), pow(ab, 2n))),
  };
}

async function saddleChecks() {
  const [square, cube] = RULES;
  await choose('scene', 'saddle');
  await choose('rule', square.id);
  await seek(1);
  for (const [stop, eta] of [[0, ZERO], [4, rational(1n, 2n)], [6, ONE]]) {
    await fill('#eta', stop);
    const gram = AXES.map((i) => AXES.map((j) => i === j ? ONE : subtract(ONE, eta)));
    // G acts by η on the zero-sum plane and by 3 − 2η on the all-ones line.
    const eigenvectors = [[1, -1, 0], [0, 1, -1], [1, 1, 1]].map((v) => v.map(integer));
    const eigenvalues = [eta, eta, subtract(integer(3), multiply(integer(2), eta))];
    const psd = eigenvalues.every(([n]) => n >= 0n)
      && eigenvectors.every((v, i) => gram.every((row, j) => format(sum(row.map((g, k) => multiply(g, v[k]))))
        === format(multiply(eigenvalues[i], v[j]))));
    const { saddle: { pit } } = await read();
    check('G is PSD at η=' + format(eta), psd && !pit.negative && !pit.saddle);
    equal('quadratic pit and Gram determinant at η=' + format(eta),
      [pit.eta, pit.z, pit.hess, pit.hessDet, pit.detG],
      [format(eta), ...Object.values(pitReference(square, eta)), format(determinant3(gram))]);
  }
  await choose('rule', cube.id);
  for (const [stop, eta, z, det] of [[4, rational(1n, 2n), '−4', '−9'], [0, ZERO, '−1', '0']]) {
    await fill('#eta', stop);
    const { saddle: { pit } } = await read();
    const reference = pitReference(cube, eta);
    equal('cubic intensity and Hessian at η=' + format(eta),
      { z: pit.z, hess: pit.hess, hessDet: pit.hessDet }, reference);
    equal('cubic witness, coherence and curvature flags at η=' + format(eta),
      [pit.z, pit.coherent, pit.hessDet, pit.negative, pit.saddle, pit.odd], [z, '−1', det, true, stop === 4, true]);
    equal('visible cubic intensity at η=' + format(eta), await page.locator('#roKey').innerText(), 'P = ' + z);
    check('visible cubic Hessian at η=' + format(eta), (await page.locator('#roKeySub').innerText()).includes('det H = ' + det));
  }
}

const DEGREES = [2, 3, 4];
function marginalReference(k) {
  const t = rational(BigInt(k), 200n);
  const square = pow(t, 2n);
  const denominator = add(ONE, square);
  const x = divide(subtract(ONE, square), denominator);
  const y = divide(multiply(integer(2), t), denominator);
  const sums = Object.fromEntries(DEGREES.map((p) => [p, add(pow(x, BigInt(p)), pow(y, BigInt(p)))]));
  return { t: format(t), x: format(x), y: format(y), sums: formatRecord(sums),
    deficits: formatRecord(Object.fromEntries(DEGREES.map((p) => [p, subtract(sums[p], ONE)]))) };
}

async function signalChecks() {
  await choose('scene', 'signal');
  const steps = Array.from({ length: 101 }, (_, k) => k);
  const expected = steps.map(marginalReference);
  const actual = await page.evaluate((steps) => steps.map((k) => {
    const { t, x, y, sums, deficits } = window.SORKIN_PAIRWISE_DEBUG.calc.marginal(k);
    return { t, x, y, sums, deficits };
  }), steps);
  const mismatch = expected.findIndex((row, i) => !isDeepStrictEqual(row, actual[i]));
  check('all 101 rational rotations preserve the square and match the higher-power sums',
    mismatch === -1 && expected.every(({ sums }) => sums[2] === '1'),
    mismatch === -1 ? '' : 'first mismatch at k=' + mismatch);

  await seek(1);
  const reference = expected[100];
  equal('3-4-5 endpoint and signed deficits',
    [reference.x, reference.y, Object.values(reference.sums), Object.values(reference.deficits)],
    ['3/5', '4/5', ['1', '91/125', '337/625'], ['0', '−34/125', '−288/625']]);
  for (const [rule, p] of [['quad', 2], ['cubic-abs', 3], ['quartic', 4]]) {
    await choose('rule', rule);
    equal('visible marginal at p=' + p, await page.locator('#roKey').innerText(), reference.sums[p]);
    check('visible signed deficit at p=' + p, (await page.locator('#roKeySub').innerText())
      .includes('ΔP = ' + reference.deficits[p]));
  }
  const normSquared = (v, p) => Math.pow(v.reduce((total, x) => total + Math.abs(x) ** p, 0), 2 / p);
  const comparison = DEGREES.map((p) => ({ p,
    lhs: normSquared([1, 1], p) + normSquared([1, -1], p),
    rhs: 2 * (normSquared([1, 0], p) + normSquared([0, 1], p)),
  }));
  const parallelogram = await page.evaluate(() => window.SORKIN_PAIRWISE_DEBUG.calc.parallelogram());
  equal('parallelogram comparison powers', parallelogram.map(({ p }) => p), DEGREES);
  for (const [i, { p, lhs, rhs }] of comparison.entries()) {
    check('parallelogram sides at p=' + p, near(parallelogram[i].lhs, lhs) && near(parallelogram[i].rhs, rhs)
      && near(lhs, [4, 2 * Math.cbrt(4), 2 * Math.SQRT2][i]) && (p === 2 ? near(lhs, rhs) : lhs < rhs));
  }
}

const SLIT_VECTORS = [[2, 0, 0, 1, 0, 0, 0, 0], [0, 3, 0, 0, -1, 0, 0, 0], [0, 0, -2, 0, 0, 2, 0, 0]];
const boardVector = (members) => SLIT_VECTORS[0].map((_, j) =>
  members.reduce((total, i) => total + BigInt(SLIT_VECTORS[i][j]), 0n));
const outer = (v) => v.map((x) => v.map((y) => x * y));

function boardReference(eta) {
  const coherence = subtract(ONE, eta);
  const weights = maskWeights((members) => sum(outer(boardVector(members)).flatMap((row, i) =>
    row.map((cell, j) => multiply(integer(cell), i === j ? ONE : coherence)))));
  const matrix = outer(boardVector(AXES));
  const diagonal = matrix.map((row, i) => row[i]);
  const bridges = matrix.flatMap((row, i) => row.filter((_, j) => i !== j));
  const squaredMass = (cells) => Number(cells.reduce((total, x) => total + x ** 2n, 0n));
  return {
    weights: formatRecord(weights),
    i2: [[0, 1], [1, 2], [2, 0]].map((pair) => format(difference(weights, pair))),
    i3: format(difference(weights, AXES)),
    cells: { diagonal: diagonal.length, bridges: bridges.length, nonzeroDiagonal: diagonal.filter(Boolean).length,
      nonzeroBridges: bridges.filter(Boolean).length },
    mass: [squaredMass(matrix.flat()), squaredMass(diagonal), squaredMass(bridges)],
  };
}

async function bargmannChecks() {
  await choose('scene', 'bargmann');
  await choose('mask', 'ABC');
  const vectors = [[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 1, 0]];
  const gramMatrix = vectors.map((u) => vectors.map((v) =>
    sum(u.map((x, i) => integer(x * v[i])))));
  const normProduct = product(AXES.map((i) => gramMatrix[i][i]));
  const loop = format(divide(product([gramMatrix[0][1], gramMatrix[1][2], gramMatrix[2][0]]), normProduct));
  const determinant = format(divide(determinant3(gramMatrix), normProduct));
  const { gram } = await read();
  equal('triad and two independent normalized invariants', [gram.a, gram.b, gram.c, gram.bargmann3, gram.detGram3],
    [...vectors, loop, determinant]);
  equal('B and detGram3 are both 1/4', [loop, determinant], ['1/4', '1/4']);

  for (const [stop, eta, i2] of [[0, ZERO, '12'], [3, rational(1n, 3n), '8'], [6, ONE, '0']]) {
    await fill('#eta', stop);
    const expected = boardReference(eta);
    const { board } = await read();
    equal('all eight mask intensities and interference orders at η=' + format(eta),
      [board.eta, board.P, board.I2AB, board.I2BC, board.I2CA, board.I3],
      [format(eta), expected.weights, ...expected.i2, expected.i3]);
    equal('64 cells and HS masses at η=' + format(eta),
      [board.cells, [board.hs.total, board.hs.diag, board.hs.off]], [expected.cells, expected.mass]);
    equal('board constants at η=' + format(eta),
      [board.cells.diagonal, board.cells.bridges, board.I2AB, board.I3, ...expected.mass],
      [8, 56, i2, '0', 529, 131, 398]);
    equal('board readout at η=' + format(eta), await page.locator('#roKey').innerText(),
      'I₂ = ' + i2 + ' · I₃ = 0');
    if (stop === 6) equal('full pinching keeps the diagonal and discards the bridges',
      [board.hs.kept, board.hs.discarded], expected.mass.slice(1).map(String));
  }
  // Each matrix cell is bilinear in two copies of the sum of admitted slit vectors.
  // Its dephasing factor is independent of the mask, so it cannot carry all three slit indices.
  const allStops = Array.from({ length: 25 }, (_, k) => format(rational(BigInt(k), 24n)));
  equal('third-order board interference vanishes at every rail stop',
    await page.evaluate((stops) => stops.map((eta) => window.SORKIN_PAIRWISE_DEBUG.calc.board('ABC', eta).I3), allStops),
    allStops.map(() => '0'));
}

function ringMultiply(left, right) {
  const coefficients = Array(5).fill(ZERO);
  for (const i of AXES) {
    for (const j of AXES) coefficients[i + j] = add(coefficients[i + j], multiply(left[i], right[j]));
  }
  // In the quotient, x³ = 1/3 reduces every product to the basis 1, x, x².
  for (const k of [4, 3]) coefficients[k - 3] = add(coefficients[k - 3], divide(coefficients[k], integer(3)));
  return coefficients.slice(0, 3);
}

function fieldElement(coefficients) {
  const columns = BASIS.map((basis) => ringMultiply(coefficients, basis));
  const norm = determinant3(AXES.map((i) => columns.map((column) => column[i])));
  return { c: coefficients.map(format), norm: format(norm),
    onAxis: coefficients.slice(1).every(([numerator]) => numerator === 0n) };
}

const x = BASIS[1];
const x2 = ringMultiply(x, x);
const x3 = ringMultiply(x2, x);
const antiquark = x2.map((c) => multiply(integer(3), c));
const singlet = fieldElement(x3.map((c) => multiply(integer(3), c)));

async function simplexChecks() {
  await choose('scene', 'simplex');
  const expected = {
    q: fieldElement(x), qq: fieldElement(x2), qbar: fieldElement(antiquark),
    x3: fieldElement(x3), meson: fieldElement(ringMultiply(x, antiquark)), rgb: singlet,
  };
  const field = await page.evaluate(() => window.SORKIN_PAIRWISE_DEBUG.calc.field());
  equal('quotient-field coordinates and multiplication determinants', field.elements, expected);
  equal('off-axis norms of x, x² and 3x²', [expected.q, expected.qq, expected.qbar].map((element) =>
    [element.norm, element.onAxis]), [['1/3', false], ['1/9', false], ['3', false]]);
  equal('x·3x² and 3x³ both lie at 1 on the scalar axis', [expected.meson, expected.rgb],
    Array(2).fill({ c: ['1', '0', '0'], norm: '1', onAxis: true }));
  for (const [position, stage, key] of [[0, 'quark', 'q'], [0.4, 'diquark', 'qq'], [0.65, 'shares', 'x3'], [1, 'singlet', 'rgb']]) {
    await seek(position);
    const { simplex } = await read();
    equal('assembly stage ' + stage, [simplex.stage.key, simplex.stage.el, simplex.element], [stage, key, expected[key]]);
    equal('visible norm at ' + stage, await page.locator('#roKey').innerText(), 'N = ' + expected[key].norm);
  }
}

const LOCK = JSON.parse(readFileSync(new URL('../../../../trureturing.lock.json', import.meta.url), 'utf8'));
const REGISTRY = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url), 'utf8'));
const ENTRY = REGISTRY.visualizations.find(({ id }) => id === ID);

async function evidenceChecks(lang) {
  await goto(BOOK, ID, '?lang=' + lang);
  await settle(page);
  const boxes = page.locator('#basis .lean:has(a[data-lean-gid])');
  const evidence = await boxes.evaluateAll((nodes) => nodes.map((box) => {
    const badge = box.querySelector('.ok');
    const label = badge.querySelector('.af');
    const swatch = document.createElement('span');
    swatch.style.color = label ? 'var(--tr-axiom-free)' : 'var(--ok)';
    box.append(swatch);
    const colorMatches = getComputedStyle(badge).color === getComputedStyle(swatch).color;
    swatch.remove();
    return { gid: box.querySelector('a[data-lean-gid]').dataset.leanGid, verified: badge.innerText.startsWith('LEAN ✓'),
      label: label ? label.innerText.trim() : null, colorMatches };
  }));
  const axiomFreeLabel = lang === 'zh' ? '无公理' : 'Axiom-free';
  equal(lang + ' evidence follows registry theorem order', evidence.map(({ gid }) => gid), ENTRY.lean.map(({ gid }) => gid));
  equal(lang + ' has twelve Lean badges, four axiom-free blue and eight green',
    [evidence.length, evidence.filter((e) => e.verified).length,
      evidence.filter((e) => e.label === axiomFreeLabel && e.colorMatches).length,
      evidence.filter((e) => e.label === null && e.colorMatches).length], [12, 12, 4, 8]);
  for (const [gid, scope, example] of [
    ['pinching_hilbert_schmidt_pythagorean', lang === 'zh' ? /定理只对 2 × 2/ : /the theorem is stated for 2 × 2/i,
      /8 × 8.*529 = 131 \+ 398.*NUM/],
    ['bargmann_path_product', lang === 'zh' ? /ℂ².*定理只对二维/ : /ℂ².*the theorem is stated for two-dimensional/i,
      /ℝ⁴.*NUM/],
  ]) {
    const statement = await boxes.filter({ has: page.locator('[data-lean-gid$=".' + gid + '"]') }).locator('.' + lang).innerText();
    check(lang + ' ' + gid + ' scopes the theorem and labels the larger example NUM', scope.test(statement) && example.test(statement));
  }
  const model = page.locator('#basis .lean.model');
  const modelText = await model.locator('.' + lang).innerText();
  check(lang + ' labels the field-to-confinement reading MODEL',
    (await model.locator('.ok').innerText()) === 'MODEL' && modelText.includes('3x³ = 1')
    && (lang === 'zh' ? /把.*读作夸克.*标量轴/.test(modelText) : /as a quark and the scalar axis.*colour singlet/.test(modelText)));
  const numerical = page.locator('#basis .lean.num');
  check(lang + ' labels the HS split NUM', (await numerical.locator('.ok').innerText()) === 'NUM'
    && (await numerical.locator('.' + lang + ' [data-bench="board"]').innerText()).includes('529 = 131 + 398'));

  await page.locator('#infoBtn').click();
  check(lang + ' evidence drawer opens', await until(page, () => !document.querySelector('#drawer').hidden));
  const disclosure = await page.locator('#drawer > .sheet > .' + lang + ' .lede').first().innerText();
  check(lang + ' discloses the lock commit and Lean axiom measurement',
    disclosure.includes(LOCK.commit) && disclosure.includes('declarations[gid].axioms = []'));
  await page.locator('#drawerClose').click();

  const lens = page.locator('#lensToggleBtn');
  for (const [i, choice] of ['geom', 'lab', 'geom'].entries()) {
    const before = await read();
    if (i > 0) await lens.click();
    await settle(page);
    const after = await read();
    equal(lang + ' ' + choice + ' lens parity', [after.lens, await lens.getAttribute('aria-pressed')],
      [choice, String(choice === 'lab')]);
    equal(lang + ' ' + choice + ' lens preserves the physical controls',
      [after.scene, after.maskBits, after.rule, after.eta, after.lambda],
      [before.scene, before.maskBits, before.rule, before.eta, before.lambda]);
  }
}

async function stillChecks(lang) {
  const expected = {
    sorkin: 'I₃ ≡ 0',
    saddle: 'P = ' + pitReference(RULES[1], rational(1n, 2n)).z,
    signal: marginalReference(100).sums[3],
    bargmann: 'I₂ = ' + boardReference(rational(1n, 3n)).i2[0] + ' · I₃ = 0',
    simplex: 'N = ' + singlet.norm,
  };
  for (const [scene, card] of Object.entries(CARDS)) {
    const still = await openStill(T, BOOK, ID, card, lang);
    try {
      const state = await read(still);
      check(lang + ' ' + scene + ' still is paused at its captioned frame',
        state.scene === scene && !state.playing && near(state.lambda, scene === 'bargmann' ? 1 / 3 : 1));
      equal(lang + ' ' + scene + ' still shows its captioned result', await still.locator('#roKey').textContent(), expected[scene]);
    } finally {
      await still.context().close();
    }
  }
}

async function offPresetChecks(lang) {
  const zh = lang === 'zh';
  const readText = (selector) => page.locator(selector).innerText();
  const stageLabels = () => page.locator('#stage .tags .tag:visible').allInnerTexts();
  const pureRuleWitness = zh ? '纯法则 P_f(1, −2, 0) = ' : 'pure rule P_f(1, −2, 0) = ';
  const checkPureRuleReadout = async (name, value) => {
    const content = await readText('#roRule');
    const hasWitness = value === undefined
      ? content.includes(pureRuleWitness)
      : content.endsWith(pureRuleWitness + value);
    check(name, hasWitness && !content.includes('P(1, −2, 0) =')
      && !content.includes('(λ = 1)'), content);
  };
  await goto(BOOK, ID, '?lang=' + lang);
  await pause(page);
  await descriptionCheck(page, lang, lang + ' off-preset');
  const tagline = await readText('.tagline > .' + lang + ':visible');
  const signedCubePit = zh
    ? /有符号立方 \(Σψ\)³[^。！？；，]*负概率坑/
    : /signed cube \(Σψ\)³[^.!?;,]*negative-probability pit/;
  const blanketClaim = zh
    ? '换成别的指数，就留下三阶残差、负概率坑'
    : 'Any other power leaves a third-order residual, a negative-probability pit';
  check(lang + ' tagline scopes the negative-probability pit to the signed cube',
    signedCubePit.test(tagline) && tagline.includes(zh ? '相干' : 'coherent')
    && !tagline.includes(blanketClaim), tagline);
  const bornBaseline = 'P₂ = (1 − η)(Σψ)² + ηΣψ²';
  const selectedRuleTerms = {
    'cubic-signed': '(Σψ)³ + ηΣψ³',
    'cubic-abs': '|Σψ|³ + ηΣ|ψ|³',
    quartic: '(Σψ)⁴ + ηΣψ⁴',
  };
  for (const lens of ['geom', 'lab']) {
    const context = lang + ' ' + lens + ' off-preset ';
    if (lens === 'lab') {
      await page.locator('#lensToggleBtn').click();
      await settle(page);
    }
    equal(context + 'lens', (await read()).lens, lens);
    const stageGuide = (await page.locator('#stage').getAttribute('aria-label')) ?? '';
    const dephasing = stageGuide.indexOf(zh
      ? '二次 8 × 8 板上被去相干削去的非对角桥分量'
      : 'off-diagonal bridge portion removed by dephasing on the quadratic 8 × 8 board');
    const higherRules = stageGuide.indexOf(zh ? '假想高次法则（p ≠ 2）' : 'hypothetical higher rules (p ≠ 2)');
    const signedPit = stageGuide.indexOf(zh
      ? '有符号立方 (Σψ)³ 的负概率坑'
      : 'negative-probability pit of the signed cube (Σψ)³');
    check(context + 'stage guide separates quadratic dephasing and scopes the signed-cube pit',
      dephasing >= 0 && dephasing < higherRules && higherRules < signedPit
      && stageGuide.split(zh ? '负概率坑' : 'negative-probability pit').length === 2, stageGuide);
    await choose('mask', 'ABC');
    for (const scene of ['sorkin', 'simplex']) {
      await choose('scene', scene);
      await choose('rule', 'cubic-signed');
      if (scene === 'simplex') {
        await fill('#eta', 0);
        for (const [lambda, onScreen] of [[0.85, false], [0.90, false], [0.95, true], [1, true]]) {
          await seek(lambda);
          const prefix = context + `simplex at η = 0, λ = ${lambda} `;
          const state = await read();
          const stage = state.simplex.stage;
          equal(prefix + 'controls and singlet visibility',
            [state.scene, state.rule, state.eta, state.lambda, stage.key, stage.onScreen],
            ['simplex', 'cubic-signed', '0', lambda, 'singlet', onScreen]);
          const legend = await readText('#legend');
          check(prefix + 'legend shows the residual swatch only on screen',
            legend.includes('I₃ ≠ 0') === onScreen, legend);
          const sub = await readText('#hudSub');
          check(prefix + 'HUD follows the screen visibility',
            onScreen ? sub.includes('I₃ ≠ 0') : !sub.includes(zh ? '屏上' : 'screen'), sub);
        }
      }
      await fill('#eta', 6);
      await seek(1);
      const prefix = context + scene + ' at full dephasing ';
      const state = await read();
      equal(prefix + 'controls and nonzero triples',
        [state.scene, state.rule, state.eta, state.lambda, state.sorkin.triples.nonzero],
        [scene, 'cubic-signed', '1', 1, 0]);
      const labels = await stageLabels();
      equal(prefix + 'screen residual label', labels.filter((label) => label.startsWith('I₃(x)')), ['I₃(x) ≡ 0']);
      check(prefix + 'legend omits the nonzero residual', !(await readText('#legend')).includes('I₃ ≠ 0'));
      for (const selector of ['#hudSub', '#roRule']) {
        const content = await readText(selector);
        check(prefix + selector + ' reports cancellation under full dephasing',
          content.includes('I₃ ≡ 0') && content.includes(zh ? '完全去相干' : 'full dephasing'), content);
      }
      if (lens === 'lab') {
        check(prefix + 'pairwise bridge is zero', labels.includes('I₂(A, B) = 0 (η = 1)'), labels.join(' | '));
        await choose('rule', 'quad');
        await fill('#eta', 3);
        const bridges = (await stageLabels()).filter((label) => label.startsWith('I₂(A, B) = '));
        check(context + scene + ' quadratic bridge at η = 1/3 carries 2(1 − η)',
          (await read()).eta === '1/3' && bridges.length === 1 && bridges[0].startsWith('I₂(A, B) = 2(1 − η)'), bridges.join(' | '));
      }
    }

    await choose('scene', 'saddle');
    await choose('rule', 'cubic-signed');
    await fill('#eta', 1);
    await seek(1);
    const dome = await read();
    equal(context + 'signed-cube Hessian at η = 1/8, λ = 1',
      [dome.scene, dome.rule, dome.eta, dome.lambda, dome.saddle.pit.hessDet, dome.saddle.pit.hessTrace, dome.saddle.pit.curvature],
      ['saddle', 'cubic-signed', '1/8', 1, '45/16', '−45/4', 'dome']);
    const domeHud = await readText('#hudSub');
    check(context + 'signed-cube HUD names the negative-definite dome',
      domeHud.includes(zh ? '负定下弯拱顶' : 'negative-definite downward dome') && !/碗|bowl/i.test(domeHud), domeHud);

    await fill('#eta', 4);
    await page.evaluate(() => window.SORKIN_PAIRWISE_DEBUG.setState({ lambda: 0.4251 }));
    await settle(page);
    const offGrid = await read();
    const { pit } = offGrid.saddle;
    equal(context + 'signed-cube off-grid λ snaps to a negative intensity',
      [offGrid.rule, offGrid.eta, pit.lambda, pit.lamF, pit.z, pit.negative],
      ['cubic-signed', '1/2', '43/100', 0.43, '−1/100', true]);
    for (const [selector, expected] of [
      ['#hudBig', 'P(1, −2, 0) = −1/100'],
      ['#plotMeta', 'λ = 0.43: −1/100'],
      ['#tau', 'λ 0.43'],
    ]) {
      const content = await readText(selector);
      check(context + selector + ' uses the snapped saddle frame', content.includes(expected), content);
    }
    equal(context + 'off-grid saddle readout uses the snapped intensity', await readText('#roKey'), 'P = −1/100');
    const [offGridAnchor, snappedAnchor] = await page.evaluate(() => {
      const debug = window.SORKIN_PAIRWISE_DEBUG;
      return [debug.anchorPoint(0.4251), debug.anchorPoint(0.43)];
    });
    check(context + 'off-grid and snapped saddle frames share a projected anchor',
      offGridAnchor !== null && isDeepStrictEqual(offGridAnchor, snappedAnchor), { offGridAnchor, snappedAnchor });

    await seek(0);
    const ctlNote = await readText('#ctlNote');
    check(context + 'saddle control note names the dephased P₂ baseline and selected P_f',
      ctlNote.includes('P₂ = ψᵀGηψ') && ctlNote.includes('Pf')
      && !ctlNote.includes('(Σψ)²'), ctlNote);
    const plotMeta = await readText('#plotMeta');
    check(context + 'saddle plot labels the endpoint baseline as P₂ = 3',
      plotMeta.startsWith('u = 1: P₂ 3 ·'), plotMeta);
    equal(context + 'saddle readout at λ = 0 matches the baseline', await readText('#roKey'), 'P = 3');
    const baselineLabels = await stageLabels();
    const baselineLabel = lens === 'geom'
      ? (zh ? '碗底 P = 0' : 'bowl floor P = 0')
      : (zh ? '暗点 P = 0' : 'dark point P = 0');
    check(context + 'saddle stage labels at λ = 0 name the Born baseline',
      baselineLabels.includes(baselineLabel), baselineLabels.join(' | '));

    await seek(0.45);
    const originLabels = await stageLabels();
    check(context + 'saddle stage labels at λ = 0.45 mark the origin without a bowl floor',
      originLabels.includes(zh ? '原点 P = 0' : 'origin P = 0')
      && !originLabels.some((label) => /碗底|bowl floor/i.test(label)), originLabels.join(' | '));
    const originHud = await readText('#hudBig');
    check(context + 'saddle HUD at λ = 0.45 shows live P',
      originHud.includes('P(1, −2, 0) = −3/20'), originHud);
    await checkPureRuleReadout(context + 'saddle rule readout at λ = 0.45 shows pure P_f', '−4');

    await seek(0.75);
    const blendLabels = await stageLabels();
    const unqualifiedOddClaims = ['奇次：f(−ψ) = −f(ψ)', 'odd: f(−ψ) = −f(ψ)', 'P(−ψ) = −P(ψ)'];
    check(context + 'saddle stage labels at λ = 0.75 scope odd parity to the selected rule',
      blendLabels.some((label) => label.includes('P = (1 − λ)P₂ + λP_f'))
      && blendLabels.some((label) => label.includes('P_f(−ψ) = −P_f(ψ)'))
      && !blendLabels.some((label) => unqualifiedOddClaims.some((claim) => label.includes(claim))),
      blendLabels.join(' | '));
    const blendHud = await readText('#hudBig');
    check(context + 'saddle HUD at λ = 0.75 shows live P',
      blendHud.includes('P(1, −2, 0) = −9/4'), blendHud);
    await checkPureRuleReadout(context + 'saddle rule readout at λ = 0.75 shows pure P_f', '−4');

    await seek(1);
    const endpointLabels = await stageLabels();
    check(context + 'saddle stage labels at λ = 1 identify the odd endpoint',
      endpointLabels.includes(zh ? '奇次终点 P = P_f：P(−ψ) = −P(ψ)' : 'odd endpoint P = P_f: P(−ψ) = −P(ψ)'),
      endpointLabels.join(' | '));

    for (const { id } of RULES) {
      await choose('rule', id);
      const title = await readText('#plotTitle');
      const prefix = context + 'saddle ' + id;
      const { eta, lambda, saddle } = await read();
      equal(prefix + ' controls', [eta, lambda], ['1/2', 1]);
      const formula = await readText('#formula');
      if (id === 'quad') {
        check(prefix + ' formula identifies the live intensity as the Born square',
          formula.includes(`P = ${bornBaseline}`), formula);
        const ruleReadout = await readText('#roRule');
        check(prefix + ' rule readout identifies the quadratic witness',
          ruleReadout.includes('P₂(1, −2, 0) = 3') && !ruleReadout.includes('P_f'), ruleReadout);
        equal(prefix + ' Hessian class at η = 1/2, λ = 1', saddle.pit.curvature, 'bowl');
        const sub = await readText('#hudSub');
        check(prefix + ' HUD names the bowl', sub.includes(zh ? '碗' : 'bowl'), sub);
      } else {
        check(prefix + ' formula distinguishes the Born square, selected rule, and live blend',
          formula.includes(bornBaseline)
          && formula.includes(`P_f = (1 − η)${selectedRuleTerms[id]}`)
          && formula.includes('P = (1 − λ)P₂ + λP_f')
          && !/\bP\s*=\s*\(1\s*[−-]\s*η\)\s*\(Σψ\)²/u.test(formula), formula);
        await checkPureRuleReadout(prefix + ' rule readout identifies pure P_f');
      }
      const dips = zh ? /沉到零下|沉到零面以下/ : /dips below zero|sinks below the zero plane/i;
      if (id === 'cubic-signed') {
        check(prefix + ' title identifies the negative profile', dips.test(title), title);
        const sub = await readText('#hudSub');
        check(prefix + ' live HUD gives the witness and its saddle curvature',
          sub.includes(zh ? '鞍曲率 (det H < 0)' : 'saddle curvature (det H < 0)')
          && (await readText('#hudBig')).includes('P(1, −2, 0) = −4 · det H = −9')
          && !(zh ? /驻点|临界点/ : /stationary|critical point/i).test(sub), sub);
      } else {
        check(prefix + ' title gives a nonnegative profile',
          title.includes(zh ? '非负' : 'nonnegative') && !dips.test(title), title);
      }
      if (id === 'cubic-abs') {
        const sub = await readText('#hudSub');
        check(prefix + ' coherent term uses absolute-value bars and a cubed exponent',
          sub.includes('|1 + (−2) + 0|3 = 1')
          && isDeepStrictEqual(await page.locator('#hudSub sup').allTextContents(), ['3']), sub);
      }
    }
    await page.locator('#infoBtn').click();
    const drawer = '#drawer > .sheet > .' + lang;
    check(context + 'saddle drawer opens', await page.locator('#drawer').isVisible());
    const curvature = await readText(drawer + ' li:has-text("det H = −9")');
    check(context + 'drawer identifies an indefinite Hessian and a nonzero gradient',
      curvature.includes('(1, −2, 0)') && curvature.includes('(3, 15/2) ≠ (0, 0)')
      && curvature.includes('det H = −9') && (zh
        ? /不定海森（鞍曲率）见证点，不是驻点/.test(curvature)
        : /indefinite-Hessian saddle-curvature witness.*not a stationary point/.test(curvature)), curvature);
    await page.locator('#drawerClose').click();

    await choose('scene', 'signal');
    await choose('rule', 'quad');
    await seek(0.1349);
    const { signal, lambda, handle } = await read();
    const reference = marginalReference(13);
    const asNumber = (fraction) => fraction.split('/').map(Number).reduce((n, d) => n / d);
    equal(context + 'off-grid λ and snapped drawing basis',
      [lambda, signal.t, signal.xf, signal.yf, signal.drawnBasis.t, signal.drawnBasis.xf, signal.drawnBasis.yf],
      [0.1349, '13/200', asNumber(reference.x), asNumber(reference.y), reference.t, signal.xf, signal.yf]);
    equal(context + 'signal HUD displays the snapped basis',
      await readText('#hudBig'), 't = 13/200 · (' + reference.x + ', ' + reference.y + ') · |x|2 + |y|2 = 1');
    equal(context + 'signal HUD displays squared coordinates',
      await page.locator('#hudBig sup').allTextContents(), ['2', '2']);
    const handlePosition = () => page.locator('#stageHandle').evaluate((el) =>
      el.hidden ? null : [parseFloat(el.style.left), parseFloat(el.style.top)]);
    const offGridPosition = await handlePosition();
    equal(context + 'visible handle uses the stage projection', offGridPosition,
      handle && [Number(handle.x.toFixed(1)), Number(handle.y.toFixed(1))]);
    check(context + 'off-grid handle is visible', offGridPosition !== null);
    await seek(0.13);
    equal(context + 'off-grid and snapped frames share the handle position', await handlePosition(), offGridPosition);
    await seek(0.14);
    const adjacentPosition = await handlePosition();
    check(context + 'adjacent rational basis moves the handle',
      adjacentPosition !== null && !isDeepStrictEqual(adjacentPosition, offGridPosition));

    await choose('scene', 'bargmann');
    await choose('rule', 'cubic-signed');
    for (const [rail, eta, value] of [[0.5, '1/2', '−4'], [1, '1', '−7']]) {
      await seek(rail);
      const state = await read();
      const prefix = context + 'Bargmann at η = ' + eta;
      equal(prefix + ' follows the λ = η rail', [state.scene, state.rule, state.lambda, state.eta],
        ['bargmann', 'cubic-signed', rail, eta]);
      await checkPureRuleReadout(prefix + ' rule readout shows pure P_f', value);
    }
    await choose('rule', 'quad');
    await fill('#eta', 3);
    await choose('mask', 'none');
    const { eta, maskId, mask, gram, board } = await read();
    equal(context + 'Bargmann empty mask, dephasing and Gram quantities',
      [eta, maskId, mask, gram.amp, gram.bargmann3, gram.kappa, gram.kappaProduct, board.P.none, board.I2AB],
      ['1/3', 'none', '∅', { ab: '1/√2', bc: '1/2', ca: '1/√2' }, '1/4',
        { ab: '1/2', bc: '1/4', ca: '1/2' }, '1/16', '0', '8']);
    equal(context + 'three stage edge labels show amplitude and square',
      (await stageLabels()).filter((label) => label.startsWith('c = ')).sort(),
      ['c = 1/2 · κ = 1/4', 'c = 1/√2 · κ = 1/2', 'c = 1/√2 · κ = 1/2'].sort());
    const bench = (name) => readText('#basis .' + lang + ' [data-bench="' + name + '"]');
    const jet = await bench('board');
    check(context + 'Jet2 formats the square and truncated cube',
      /Jet2[：:]\s*\(2 \+ ε\)² = 4 \+ 4ε \+ 1ε²/.test(jet)
      && jet.includes('≡ 8 + 12ε + 6ε² (mod ε³)'), jet);
    const loop = await readText('#roLoop');
    check(context + 'empty mask intensity and 8-mask invariant appear together',
      loop.includes('P(∅) = 0') && loop.includes(zh ? '八掩模对不变量 I₂(A, B)' : '8-mask pair invariant I₂(A, B)')
      && (await readText('#hudBig')).includes('P(∅) = 0 · I₂(A, B) = 8'), loop);

    await choose('scene', 'simplex');
    await seek(0.61);
    const simplex = await read();
    equal(context + 'fractional share state',
      [simplex.lambda, simplex.simplex.stage.key, simplex.simplex.element],
      [0.61, 'shares', { c: ['1/3', '0', '0'], norm: '1/27', onAxis: true }]);
    const hud = await readText('#hudBig');
    check(context + 'fractional share HUD is on the scalar axis',
      hud.includes('x³ = 1/3 · N = 1/27 · ' + (zh ? '在标量轴上' : 'on the scalar axis')), hud);
    await page.locator('#infoBtn').click();
    check(context + 'simplex drawer opens', await page.locator('#drawer').isVisible());
    for (const [surface, content] of [
      ['bench', await bench('simplex')],
      ['drawer', await readText('#drawerEvidence .' + lang + ' [data-bench="simplex"]')],
    ]) {
      const share = zh
        ? /x³ = \(1\/3, 0, 0\) 已在标量轴 ℚ · 1 上.*N\(1\/3\) = 1\/27/
        : /x³ = \(1\/3, 0, 0\) already lies on the scalar axis ℚ · 1.*N\(1\/3\) = 1\/27/;
      const unit = zh ? /单位整数单态 1（N\(1\) = 1）/ : /unit integer singlet 1.*\(N\(1\) = 1\)/;
      check(context + 'simplex ' + surface + ' distinguishes fractional share from unit singlet',
        share.test(content) && /x · 3x² = \(1, 0, 0\).*x³ \+ x³ \+ x³ = \(1, 0, 0\)/.test(content)
        && unit.test(content), content);
    }
    if (!zh) equal(context + 'visible English page and drawer contain no CJK text', await cjkLeftovers(page), []);
    await page.locator('#drawerClose').click();
  }
}

try {
  await stageFirstChecks(T, 'quantum-geometry', 'sorkin-pairwise-interference-vs-cubic-confinement-sandbox', { solid: true });
  await cardChecks();
  await sorkinChecks();
  await saddleChecks();
  await signalChecks();
  await bargmannChecks();
  await simplexChecks();
  for (const lang of ['zh', 'en']) {
    await evidenceChecks(lang);
    await offPresetChecks(lang);
    await stillChecks(lang);
    for (const width of [320, 334]) {
      for (const mode of ['', '&embed=1']) {
        const mobile = await T.open(BOOK, ID, '?lang=' + lang + mode,
          { viewport: { width, height: 620 }, locale: lang === 'zh' ? 'zh-CN' : 'en-US' });
        try {
          await pause(mobile);
          const context = lang + ' at ' + width + 'px' + (mode ? ' (embedded)' : ' standalone');
          await descriptionCheck(mobile, lang, context);
          equal(context + ' has zero horizontal overflow',
            await mobile.evaluate(() => [document.documentElement, document.body]
              .map((el) => el.scrollWidth - el.clientWidth)), [0, 0]);
          if (width === 320 && mode === '') {
            for (const lens of ['geom', 'lab']) {
              await mobile.evaluate((lens) => window.SORKIN_PAIRWISE_DEBUG.setState({
                scene: 'saddle', rule: 'cubic-signed', eta: '1/2', lambda: 0.75, lens,
              }), lens);
              await settle(mobile);
              const prefix = lang + ' ' + lens + ' saddle at 320px standalone';
              const labels = await mobile.locator('#stage .tags .tag:visible').allInnerTexts();
              const separator = lang === 'zh' ? '；' : '; ';
              check(prefix + ' has a visible blend tag with semicolon-separated selected-rule odd parity',
                labels.some((label) => label.includes('P = (1 − λ)P₂ + λP_f'
                  + separator + 'P_f(−ψ) = −P_f(ψ)')), labels.join(' | '));
              equal(prefix + ' horizontal overflow',
                await mobile.evaluate(() => [document.documentElement, document.body]
                  .map((el) => el.scrollWidth - el.clientWidth)), [0, 0]);
            }
          }
        } finally {
          await mobile.context().close();
        }
      }
    }
  }
  check('no browser or request errors', T.errors.length === 0, T.errors.join(' | '));
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  await T.finish();
}
