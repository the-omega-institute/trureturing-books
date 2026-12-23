import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, solidChecks, settle, until, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'cubic-ternary-norm-3x3-sandbox';
const SCALED_HESSIAN = 'H/3 = ⅓∇²N₃';
const HESSIAN_SPECTRUM = '(+2, +1, −1)';
const CHAPTER = 'ch32-s10-cubic-ternary-norm-3x3-confinement-and-lorentz-cone.md';
const CHAPTERS = Object.fromEntries(['zh', 'en'].map((lang) => [
  lang, readFileSync(new URL('../../' + lang + '/' + CHAPTER, import.meta.url), 'utf8'),
]));
const CAPTIONS = Object.fromEntries(Object.entries(CHAPTERS).map(([lang, chapter]) => [
  lang,
  chapter.match(new RegExp('^::: \\{\\.viz src="' + ID + '"(?![^\\r\\n]*\\bpreset=)[^\\r\\n]*\\}\\r?\\n([\\s\\S]*?)^:::[ \\t]*\\r?$', 'm'))?.[1] ?? '',
]));
const VIZ_CITATIONS = Object.fromEntries(Object.entries(CHAPTERS).map(([lang, chapter]) => [
  lang,
  [...chapter.matchAll(new RegExp('^::: \\{\\.viz src="' + ID + '"([^\\r\\n]*)\\}\\r?\\n([\\s\\S]*?)^:::[ \\t]*\\r?$', 'gm'))]
    .map(({ 0: block, 1: attributes, 2: caption, index }) => ({
      preset: attributes.match(/\bpreset="([^"]*)"/)?.[1],
      height: attributes.match(/\bheight="([^"]*)"/)?.[1],
      caption: caption.trim(),
      atEnd: chapter.slice(index + block.length).trim() === '',
    })),
]));
const PRESET_CITATIONS = Object.fromEntries(Object.entries(VIZ_CITATIONS).map(([lang, figures]) => [
  lang, figures.filter(({ preset }) => preset !== undefined),
]));
const PIN = JSON.parse(readFileSync(new URL('../../../../trureturing.lock.json', import.meta.url), 'utf8')).commit;
const ENTRY = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url), 'utf8'))
  .visualizations.find(({ id }) => id === ID);
const CARDS = {
  shell: 'dimension-degree-split-fermat-cubic-shell',
  primes: 'legendre-mod8-gap-vs-rational-three-cubes',
  confinement: 'cubic-ring-r3-quark-triality-confinement',
  lorentz: 'circulant-determinant-emergent-lorentz-cone',
  hyperboloid: 'zeta-cubed-hyperboloid-and-trilinear-attention',
};
const INDICES = [0, 1, 2];
const BASIS = INDICES.map((i) => INDICES.map((j) => +(i === j)));
const NS = [1, 7, 31, 37, 47];

// The reference calculations run in Node. Browser probes supply only the values under test.
const VIEWS = { primes: [-2.28, 0.5] };
const OCT_C = [1, 1, 1].map((coordinate) => coordinate / Math.sqrt(3));
const PRIME_ORIGINS = (() => {
  const [yaw, pitch] = VIEWS.primes;
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const inView = (x, y, z) => [
    x * cy + y * sy * sp - z * sy * cp,
    -x * sy + y * cy * sp - z * cy * cp,
    y * cp + z * sp,
  ];
  return {
    quad: inView(-1.18, 0.32, 0).map((v, i) => v - 0.55 * OCT_C[i]),
    cube: inView(1.18, 0.32, 0).map((v, i) => v - 0.62 * OCT_C[i]),
  };
})();

function rational(numerator, denominator = 1n) {
  if (denominator < 0n) {
    numerator = -numerator;
    denominator = -denominator;
  }
  let a = numerator < 0n ? -numerator : numerator;
  let b = denominator;
  while (b) [a, b] = [b, a % b];
  return [numerator / a, denominator / a];
}
function parse(value) {
  const [n, d = '1'] = String(value).replaceAll('−', '-').split('/');
  return rational(BigInt(n), BigInt(d));
}
const ZERO = parse(0);
const ONE = parse(1);
const add = ([a, b], [c, d]) => rational(a * d + b * c, b * d);
const neg = ([a, b]) => [-a, b];
const sub = (a, b) => add(a, neg(b));
const mul = ([a, b], [c, d]) => rational(a * c, b * d);
const div = ([a, b], [c, d]) => rational(a * d, b * c);
const pow = ([a, b], degree) => [a ** degree, b ** degree];
const sum = (values) => values.reduce(add, ZERO);
const product = (values) => values.reduce(mul, ONE);
const text = ([n, d]) => (d === 1n ? String(n) : n + '/' + d).replace('-', '−');
const number = ([n, d]) => Number(n) / Number(d);
const near = (actual, expected) => Math.abs(actual - expected) <= 1e-12;
const nearPoint = (actual, expected) => actual?.length === 3 && expected.every((v, i) => near(actual[i], v));
const cubeSumNumber = ([x, y, z]) => x ** 3 + y ** 3 + z ** 3;

const EVEN = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
const ODD = [[0, 2, 1], [2, 1, 0], [1, 0, 2]];
function determinant(matrix, addTerms, multiplyTerms, subtract) {
  const terms = (permutations) => permutations.map((cols) => multiplyTerms(cols.map((col, row) => matrix[row][col])));
  return subtract(addTerms(terms(EVEN)), addTerms(terms(ODD)));
}
const det = (matrix) => determinant(matrix, sum, product, sub);
const detNumber = (matrix) => determinant(matrix,
  (terms) => terms.reduce((a, b) => a + b, 0),
  (terms) => terms.reduce((a, b) => a * b, 1),
  (a, b) => a - b);
const cubeSum = (point) => sum(point.map((coordinate) => pow(coordinate, 3n)));
const PLATO = ['1/2', '2/3', '5/6'].map(parse);

function secant(s) {
  const q = [ONE, s, neg(s)];
  const direction = q.map((coordinate, i) => sub(coordinate, PLATO[i]));
  // Along P + μD the linear coefficient is Σ3P²D and the cubic coefficient is ΣD³.
  // The known roots are 0 and 1, so the product of the other two roots is their ratio.
  const linear = sum(PLATO.map((p, i) => mul(parse(3), mul(pow(p, 2n), direction[i]))));
  const cubic = cubeSum(direction);
  const mu = div(linear, cubic);
  return { q, mu, point: PLATO.map((p, i) => add(p, mul(mu, direction[i]))) };
}

function residues(n) {
  const histogram = Array(8).fill(0);
  for (let code = 0; code < 8 ** 4; code++) {
    const [a, b, c, d] = [0, 1, 2, 3].map((i) => Math.floor(code / 8 ** i) % 8);
    if ([a, b, c, d].every((x) => x % 2 === 0)) continue;
    const difference = a ** 2 + b ** 2 + c ** 2 - n * d ** 2;
    histogram[(difference % 8 + 8) % 8]++;
  }
  return histogram;
}

function treeNormsAtDepth(depth) {
  let triangles = [BASIS];
  const midpoint = (a, b) => a.map((x, i) => x + b[i]);
  for (let level = 0; level < depth; level++) {
    triangles = triangles.flatMap(([a, b, c]) => {
      const ab = midpoint(a, b), bc = midpoint(b, c), ca = midpoint(c, a);
      return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]];
    });
  }
  const vertices = new Map(triangles.flat().map((v) => [v.join(','), v]));
  return [...vertices.values()].map((v) => v.reduce((norm, x) => norm + x ** 2, 0));
}

function ringMultiply(left, right) {
  const coefficients = Array(5).fill(ZERO);
  for (const i of INDICES) for (const j of INDICES) {
    coefficients[i + j] = add(coefficients[i + j], mul(left[i], right[j]));
  }
  // Reduce the polynomial product using x³ = 1/3.
  for (let k = 4; k >= 3; k--) coefficients[k - 3] = add(coefficients[k - 3], div(coefficients[k], parse(3)));
  return coefficients.slice(0, 3);
}
function ringNorm(element) {
  const columns = BASIS.map((column) => ringMultiply(element, column.map(parse)));
  return det(INDICES.map((i) => columns.map((column) => column[i])));
}

function circulant(x) {
  return INDICES.map((i) => INDICES.map((j) => x[(j - i + 3) % 3]));
}
const cubic = (x) => det(circulant(x));
const cubicNumber = (x) => detNumber(circulant(x));
const dot = (a, b) => a.reduce((value, x, i) => value + x * b[i], 0);
const matrixProduct = (a, b) => a.map((row) => INDICES.map((j) => sum(row.map((v, k) => mul(v, b[k][j])))));
const freudenthal = (a, b, c) => sub(sum([a, b, c].map(det)), sum(matrixProduct(matrixProduct(a, b), c).map((row, i) => row[i])));

function hyperboloid(x) {
  let m = 0;
  while ((m + 1) ** 3 <= x) m++;
  const divisors = Array.from({ length: x + 1 }, (_, n) => {
    const result = [];
    for (let d = 1; d <= n; d++) if (n % d === 0) result.push(d);
    return result;
  });
  const exact = [0, 0, 0, 0];
  let direct = 0;
  for (let n = 1; n <= x; n++) {
    for (const a of divisors[n]) {
      for (const b of divisors[n / a]) {
        const c = n / a / b;
        exact[[a, b, c].filter((coordinate) => coordinate <= m).length]++;
        direct++;
      }
    }
  }
  const single = exact[1] / 3 + 2 * exact[2] / 3 + exact[3];
  const pair = exact[2] / 3 + exact[3];
  const triple = m ** 3;
  return { X: x, m, direct, single, pair, triple, formula: 3 * single - 3 * pair + triple, exact };
}

const T = await session();
const { page, check, goto } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const read = (page) => page.evaluate(() => window.CUBIC_TERNARY_DEBUG.state);
const readMarks = (page) => page.evaluate(() => window.TRV.solids.find((s) => s.el.id === 'stage').marks());
const markStates = (marks) => marks.map(({ key, kind, hidden }) => [key, kind, hidden]);

function unitShellMarkChecks(marks, key, expected, label = key) {
  const beads = marks.filter((m) => m.key === key);
  equal(label + ' renders one visible ' + key + ' bead', markStates(beads), [[key, 'bead', false]]);
  const p = beads[0]?.p;
  check(label + ' renderer bead matches the coordinates on the unit Fermat shell',
    nearPoint(p, expected) && near(cubeSumNumber(p), 1), JSON.stringify(p));
}

function primeCubeMarkChecks(marks, n, label) {
  const pcMarks = marks.filter((m) => m.key?.startsWith('pc-'));
  equal(label + ' renders only the active visible three-cube bead', markStates(pcMarks), [['pc-' + n, 'bead', false]]);
  const shellCoords = pcMarks[0]?.p?.map((v, i) => (v - PRIME_ORIGINS.cube[i]) * Math.cbrt(n));
  check(label + ' renderer bead lies on the active cubic shell',
    shellCoords?.length === 3 && Math.abs(cubeSumNumber(shellCoords) - n) <= 1e-11, JSON.stringify(shellCoords));
  return shellCoords;
}

function citationChecks() {
  const cards = Object.values(CARDS);
  for (const [lang, figures] of Object.entries(VIZ_CITATIONS)) {
    equal(lang + ' §32.10 cites exactly five preset figures in card order',
      PRESET_CITATIONS[lang].map(({ preset }) => preset), cards);
    for (const { preset, height, caption } of PRESET_CITATIONS[lang]) {
      equal(lang + ' §32.10 ' + preset + ' figure is 500px high', height, '500');
      check(lang + ' §32.10 ' + preset + ' has a localized caption',
        lang === 'zh' ? /\p{Script=Han}/u.test(caption) : /[A-Za-z]/.test(caption) && !/\p{Script=Han}/u.test(caption),
        caption);
    }
    const fullLabs = figures.filter(({ preset }) => preset === undefined);
    equal(lang + ' §32.10 has exactly one unpreset 620px figure at EOF',
      fullLabs.map(({ height, atEnd }) => [height, atEnd]), [['620', true]]);
    equal(lang + ' full-lab caption comes from the unpreset EOF figure', CAPTIONS[lang].trim(), fullLabs[0]?.caption);
  }

  const skill = readFileSync(new URL('../../../../skills/local-viz-cards/SKILL.md', import.meta.url), 'utf8');
  const prefix = '`' + ID + '`';
  const rows = skill.split(/\r?\n/).filter((line) => line.startsWith('|') && line.includes(prefix))
    .map((line) => line.slice(line.indexOf(prefix) + prefix.length).split('|')[0].trim());
  equal('local-viz-cards table lists all five cards followed by the full lab',
    rows, [...cards.map((card) => '· `' + card + '`'), '完整实验室']);
}

async function pause(page) {
  // A pointer click on the bottom rail scrolls the observed stage out of view.
  await page.locator('#play').evaluate((button) => {
    if (button.getAttribute('aria-pressed') === 'true') button.click();
  });
  await settle(page);
}

async function choose(page, control, value) {
  const button = page.locator('[data-' + control + '="' + value + '"]');
  await button.click();
  await settle(page);
  equal(control + '=' + value + ' chip is pressed', await button.getAttribute('aria-pressed'), 'true');
}

async function stageAndControls() {
  await goto(BOOK, ID);
  await settle(page);
  equal('all five cards appear in order', await page.locator('#presets [data-preset]').evaluateAll(
    (buttons) => buttons.map((b) => b.dataset.preset)), Object.values(CARDS));

  for (const [scene, card] of Object.entries(CARDS)) {
    const button = page.locator('[data-preset="' + card + '"]');
    check(card + ' advances after selection', await playsAfter(page, () => button.click()));
    await pause(page);
    const state = await read(page);
    equal(card + ' selects its scene and can pause', [state.preset, state.scene, state.playing], [card, scene, false]);
    await solidChecks(T, BOOK, ID, page, { rest: false });
  }

  for (const scene of Object.keys(CARDS)) {
    await choose(page, 'scene', scene);
    equal(scene + ' exposes its target controls', await page.locator('#targetChips .grp:not([hidden])')
      .evaluateAll((groups) => groups.map((group) => group.dataset.for)), [scene]);
  }
}

async function shellChecks() {
  await choose(page, 'scene', 'shell');
  const slider = page.locator('#lamField');
  for (const lambda of [0, 0.5, 1]) {
    await slider.fill(String(lambda));
    await settle(page);
    const { shell } = await read(page);
    const { p, x, sphere, fermat, det } = shell;
    const gram = detNumber(INDICES.map((i) => INDICES.map((j) => i === j ? 1 : x)));
    check('λ=' + lambda + ' solves the diagonal equation and both endpoint equations',
      p === 2 + lambda && near(3 * x ** p, 1)
      && near(3 * sphere ** 2, 1) && near(3 * fermat ** 3, 1)
      && near(x, 3 ** (-1 / (2 + lambda)))
      && (lambda !== 0 || near(x, sphere)) && (lambda !== 1 || near(x, fermat)));
    check('λ=' + lambda + ' matches the Gram determinant and both forms',
      near(det, gram) && near(gram, 1 - 3 * x ** 2 + 2 * x ** 3)
      && near(gram, (1 - x) ** 2 * (1 + 2 * x)));
  }
  const { unitPoints } = (await read(page)).shell;
  const marks = await readMarks(page);
  equal('Plato coordinates', unitPoints[0].coords, PLATO.map(text));
  equal('four rational unit-shell references', unitPoints.length, 4);
  for (const [k, point] of unitPoints.entries()) {
    const coords = point.coords.map(parse);
    equal('unit-shell cubes for ' + point.coords.join(', '), [text(cubeSum(coords)), point.sum], ['1', '1']);
    unitShellMarkChecks(marks, 'up-' + k, coords.map(number));
  }
  for (const choice of ['-2', '-5/2', '-29/10', '-4']) {
    await choose(page, 's', choice);
    const actual = (await read(page)).shell.secant;
    const expected = secant(parse(choice));
    equal('secant third intersection at s=' + choice,
      [actual.s, actual.Q, actual.mu, actual.R],
      [text(parse(choice)), expected.q.map(text), text(expected.mu), expected.point.map(text)]);
    check('s=' + choice + ' gives a distinct positive point of cube sum 1',
      actual.R.every((coordinate) => parse(coordinate)[0] > 0n)
      && !['0', '1'].includes(actual.mu) && text(cubeSum(actual.R.map(parse))) === '1');
    unitShellMarkChecks(await readMarks(page), 'rs-now', expected.point.map(number), 's=' + choice);
    check('s=' + choice + ' displays the selected third point',
      (await page.locator('#roShell').innerText()).includes('(' + expected.point.map(text).join(', ') + ')'));
    if (choice === '-29/10') equal('exact s=−29/10 reference point', actual.R, ['2433/4856', '9605/14568', '6101/7284']);
  }
}

async function primesChecks() {
  await choose(page, 'scene', 'primes');
  await page.locator('#lamField').fill('1');
  await settle(page);
  for (const n of NS) {
    await choose(page, 'n', n);
    const { certificate, scan, witness, plottedCubeWitnessKeys } = (await read(page)).primes;
    const histogram = residues(n);
    equal('N=' + n + ' complete primitive residue histogram', certificate.hist, histogram);
    equal('N=' + n + ' scans all 3,840 primitive classes',
      [certificate.classes, scan.checked, scan.hist], [3840, 3840, histogram]);
    check('N=' + n + ' has the expected mod-8 obstruction',
      certificate.solutions === histogram[0] && (histogram[0] === 0) === [7, 31, 47].includes(n)
      && certificate.obstructed === (histogram[0] === 0));
    const numerators = witness.numerators.map(BigInt), denominator = BigInt(witness.denominator);
    const total = numerators.reduce((acc, value) => acc + value ** 3n, 0n);
    check('N=' + n + ' has an exact positive rational three-cube witness',
      numerators.length === 3 && numerators.every((value) => value > 0n) && denominator > 0n
      && total === BigInt(n) * denominator ** 3n && witness.sumOfCubes === String(total));
    equal('N=' + n + ' plots only its active three-cube witness', plottedCubeWitnessKeys, ['pc-' + n]);
    const marks = await readMarks(page);
    const shellCoords = primeCubeMarkChecks(marks, n, 'N=' + n);
    check('N=' + n + ' renderer three-cube bead matches the rational witness',
      nearPoint(shellCoords, numerators.map((v) => Number(v) / Number(denominator))), JSON.stringify(shellCoords));
    const pqMarks = marks.filter((m) => m.key === 'pq-w');
    if (n === 1 || n === 37) {
      equal('N=' + n + ' renders one visible three-square bead', markStates(pqMarks), [['pq-w', 'bead', false]]);
      const sphereCoords = pqMarks[0]?.p?.map((v, i) => (v - PRIME_ORIGINS.quad[i]) * Math.sqrt(n));
      check('N=' + n + ' renderer bead matches the three-square witness on the sphere',
        nearPoint(sphereCoords, n === 1 ? [1, 0, 0] : [6, 1, 0]) && near(dot(sphereCoords, sphereCoords), n),
        JSON.stringify(sphereCoords));
    } else {
      equal('N=' + n + ' renders no three-square bead', pqMarks.length, 0);
    }
    equal('N=' + n + ' renders its residue count', await page.locator('#roKey').innerText(), histogram[0] + ' / 3840');
    if (n === 37) {
      const point = certificate.threeSquareWitness;
      equal('37 has the integer three-square witness (6, 1, 0)', [point, dot(point, point)], [[6, 1, 0], 37]);
      check('37 displays its three-square witness', (await page.locator('#hudSub').innerText()).includes('6² + 1² + 0² = 37'));
    }
  }
  const norms = treeNormsAtDepth(4);
  check('L = 4 edge-sum tree omits the prime divisors 31, 37, 47',
    norms.length === 153 && [31, 37, 47].every((prime) => norms.every((norm) => norm % prime !== 0))
    && [29, 41, 43, 53].every((prime) => norms.some((norm) => norm % prime === 0)));
}

async function ringChecks() {
  await choose(page, 'scene', 'confinement');
  const q = [0, 1, 0].map(parse);
  const qq = ringMultiply(q, q);
  const q3 = ringMultiply(q, qq);
  const qbar = qq.map((x) => mul(parse(3), x));
  const elements = { q, qq, qbar, meson: ringMultiply(q, qbar), rgb: q3.map((x) => sum([x, x, x])) };
  const actual = {};
  for (const [key, coordinates] of Object.entries(elements)) {
    await choose(page, 'r3', key);
    const { ring } = await read(page);
    actual[key] = ring.c.map(parse);
    equal(key + ' quotient-field coordinates and x³', [ring.c, ring.x3], [coordinates.map(text), q3.map(text)]);
    const [a, b, c] = coordinates;
    const formula = sum([pow(a, 3n), neg(product(coordinates)), div(pow(b, 3n), parse(3)), div(pow(c, 3n), parse(9))]);
    equal(key + ' norm from the multiplication determinant and cubic formula', [ring.norm, text(formula)],
      Array(2).fill(text(ringNorm(coordinates))));
    const scalar = [b, c].every(([numerator]) => numerator === 0n);
    equal(key + ' lies on the scalar axis exactly when c₁ = c₂ = 0',
      [ring.observable, ring.confined, scalar], [scalar, !scalar, ['meson', 'rgb'].includes(key)]);
    equal(key + ' visible coordinates', await page.locator('#roKey').innerText(), '(' + coordinates.map(text).join(', ') + ')');
  }
  equal('the displayed meson and RGB are both 1',
    [actual.meson.map(text), actual.rgb.map(text)], [['1', '0', '0'], ['1', '0', '0']]);
  equal('the displayed antiquark is the exact inverse of the displayed q',
    ringMultiply(actual.q, actual.qbar).map(text), ['1', '0', '0']);
}

async function coneChecks() {
  await choose(page, 'scene', 'lorentz');
  const { cone } = await read(page);
  for (const sample of [['2/3', '-1/2', '5/4'], [3, 1, '-7/3'], ['1/5', '1/5', '1/5'], [4, -1, -3]]) {
    const x = sample.map(parse);
    const factored = div(mul(sum(x), sum(x.map((v, i) => pow(sub(v, x[(i + 1) % 3]), 2n)))), parse(2));
    const matrices = x.map((v) => BASIS.map((row) => row.map((entry) => entry ? v : ZERO)));
    equal('circulant factorization and scalar Freudenthal at ' + sample.join(', '),
      [text(cubic(x)), text(freudenthal(...matrices))], [text(factored), text(factored)]);
  }
  equal('page confirms factorization and scalar match', [cone.factor, cone.freudenthal.scalar], [true, true]);
  equal('circulant null ray and plane', cone.zeros,
    { ray: text(cubic(['5/7', '5/7', '5/7'].map(parse))), plane: text(cubic([2, '-3/4', '-5/4'].map(parse))) });

  // Centered second differences of a cubic give the exact second derivative.
  const second = (v) => {
    const translate = (sign) => BASIS[0].map((x, i) => x + sign * v[i]);
    return cubicNumber(translate(1)) + cubicNumber(translate(-1)) - 2 * cubicNumber(BASIS[0]);
  };
  const hessian = BASIS.map((u, i) => BASIS.map((v, j) => i === j ? second(u)
    : (second(u.map((x, k) => x + v[k])) - second(u) - second(v)) / 2));
  equal('Hessian at (1,0,0) obtained from the circulant determinant', cone.H, hessian);
  const normalized = hessian.map((row) => row.map((x) => x / 3));
  for (const [vector, eigenvalue] of [[[1, 0, 0], 2], [[0, 1, -1], 1], [[0, 1, 1], -1]]) {
    equal('H/3 eigenvalue ' + eigenvalue, normalized.map((row) => dot(row, vector)), vector.map((x) => x && x * eigenvalue));
  }
  check('page Hessian spectrum of H/3 is (+2,+1,−1)', cone.eig.length === 3 && cone.eig.every((x, i) => near(x, [-1, 1, 2][i])));
}

async function probes(page, lang) {
  await choose(page, 'scene', 'lorentz');
  const names = lang === 'zh' ? ['类时', '类光', '类空'] : ['timelike', 'null', 'spacelike'];
  const probes = [['time', '1/4', -1], ['null', '1/2', 0], ['space', '1', 1]];
  for (const [i, [key, lambda, sign]] of probes.entries()) {
    await choose(page, 'probe', key);
    const t = mul(parse(lambda), parse('6/5')), v = mul(parse(lambda), parse('8/5'));
    const delta = [t, add(ONE, v), sub(ONE, v)];
    const offset = (direction) => delta.map((x, j) => add(parse(BASIS[0][j]), mul(parse(direction), x)));
    const quadratic = div(sub(add(cubic(offset(1)), cubic(offset(-1))), parse(2)), parse(6));
    const linear = sub(div(sub(cubic(offset(1)), cubic(offset(-1))), parse(2)), cubic(delta));
    const jet = [ONE, linear, mul(parse(3), quadratic), cubic(delta)].map(text);
    const { cone, probeKey } = await read(page);
    equal(lang + ' ' + key + ' probe and exact determinant jet',
      [probeKey, cone.probe.lambda, cone.probe.delta, cone.probe.Q, cone.probe.sign, cone.probe.jet],
      [key, lambda, delta.map(text), text(quadratic), sign, jet]);
    check(lang + ' ' + key + ' renders its signed Q and localized name',
      Math.sign(number(quadratic)) === sign
      && (await page.locator('#roCone').innerText()).includes('Q = ' + text(quadratic) + ' · ' + names[i]));
  }
}

async function hyperboloidChecks() {
  await choose(page, 'scene', 'hyperboloid');
  await page.locator('#lamField').fill('1');
  await settle(page);
  for (const x of [8, 27, 64, 125]) {
    await choose(page, 'x', x);
    const expected = hyperboloid(x);
    const { hyper } = await read(page);
    const { X, m, direct, single, pair, triple, formula, exact } = hyper.atX;
    equal('X=' + x + ' ordered divisor triples and inclusion–exclusion', { X, m, direct, single, pair, triple, formula, exact }, expected);
    equal('X=' + x + ' lights precisely the counted triples', [hyper.Yfloor, hyper.lit, formula, await page.locator('#roKey').innerText()],
      [x, expected.direct, expected.direct, String(expected.direct)]);
    if (x === 64) equal('X=64 gives 3×519 − 3×275 + 64 = 796', [single, pair, triple, formula], [519, 275, 64, 796]);
  }

  const actual = await page.evaluate(() => window.CUBIC_TERNARY_DEBUG.trilinearSample());
  const columns = [PLATO, ['1/9', '2/3', '8/9'].map(parse), ['3/19', '10/19', '18/19'].map(parse)];
  const tensor = INDICES.map(() => INDICES.map(() => INDICES.map(() => ZERO)));
  for (const column of columns) {
    for (const i of INDICES) for (const j of INDICES) for (const k of INDICES) {
      tensor[i][j][k] = add(tensor[i][j][k], product([column[i], column[j], column[k]]));
    }
  }
  equal('the contraction uses the three stated Fermat-shell columns', actual.cols, columns.map((column) => column.map(text)));
  equal('all 27 entries of the trilinear contraction', actual.T, tensor.map((rows) => rows.map((row) => row.map(text))));
  const diagonal = INDICES.map((i) => tensor[i][i][i]);
  equal('the trilinear diagonal sum is 3', [actual.diag, actual.diagSum, actual.normalized],
    [diagonal.map(text), text(sum(diagonal)), '1']);
  equal('the trilinear columns have unit cube sums', [actual.columnCubes, text(sum(diagonal))],
    [columns.map((column) => text(cubeSum(column))), '3']);
}

async function localizedEvidenceChecks(page, lang, label) {
  const gids = await page.locator('#basis .lean:has(a[data-lean-gid])').evaluateAll((boxes) =>
    boxes.map((box) => [...box.querySelectorAll('a[data-lean-gid]')].map((link) => link.dataset.leanGid)));
  equal(label + ' evidence has one GID per box in registry order', gids, ENTRY.lean.map(({ gid }) => [gid]));

  const description = await page.evaluate(() => document.querySelector('meta[name="description"]').content);
  check(label + ' active meta description is localized', lang === 'zh'
    ? /\p{Script=Han}/u.test(description)
    : /[A-Za-z]/.test(description) && !/[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u.test(description), description);
  const descriptionNorms = lang === 'zh'
    ? /单份 x³ = 1\/3[^；。]*（范数 1\/27），x · 3x² = 1 与三份 3x³ = 1[^；。]*单位整数单态 1（范数 1）/
    : /one cube x³ = 1\/3[^;]*\(norm 1\/27\), and x · 3x² = 1 or three shares 3x³ = 1[^;]*unit integer singlet 1 \(norm 1\)/;
  check(label + ' active meta description assigns norm 1/27 to the fractional scalar and norm 1 to the unit singlet',
    descriptionNorms.test(description), description);
  check(label + ' active meta description names the scaled Hessian and its spectrum',
    description.includes(SCALED_HESSIAN) && description.includes(HESSIAN_SPECTRUM), description);

  const tagline = await page.locator('.tagline').innerText();
  const taglineClaims = lang === 'zh'
    ? /x 与双夸克 x² 落不到标量轴 ℚ · 1 上，单份 x³ = 1\/3 仅为轴上分数份额（范数 1\/27），凑满三份 3x³ = 1（或 x · 3x² = 1）才合成轴上单位整数单态 1（范数 1）/
    : /quark x or diquark x² stays off the scalar axis ℚ · 1, one cube x³ = 1\/3 is only a fractional scalar on it \(norm 1\/27\), and three shares 3x³ = 1 \(or x · 3x² = 1\) close to the unit integer singlet 1 \(norm 1\)/;
  check(label + ' visible tagline distinguishes off-axis elements and states both scalar norms',
    await page.locator('.tagline').isVisible() && taglineClaims.test(tagline), tagline);
  const rationalScope = lang === 'zh' ? '对任意正有理数 N > 0（含 8b + 7）都有正有理点'
    : 'has positive rational points for every positive rational N > 0 (including 8b + 7)';
  check(label + ' tagline gives the full positive-rational three-cubes scope', tagline.includes(rationalScope), tagline);

  const coneCard = page.locator('[data-preset="' + CARDS.lorentz + '"]');
  const coneTitle = ENTRY.preset_titles[CARDS.lorentz].en;
  check(label + ' Card 4 registry title includes the emergent-sign wording',
    coneTitle.includes('with no hand-inserted minus sign'), coneTitle);
  equal(label + ' Card 4 registry title matches the English preset title',
    coneTitle, await coneCard.locator('.cn.en').textContent());
  const coneCode = await coneCard.locator('.code').innerText();
  check(label + ' Card 4 badge gives the H/3 spectrum', coneCode.includes('H/3: ' + HESSIAN_SPECTRUM), coneCode);
  const lensToggle = await page.locator('#lensToggleBtn .seg.off > .' + lang).textContent();
  const spectrumLabel = lang === 'zh' ? '海森 H/3 谱' : 'Hessian H/3 spectrum';
  check(label + ' arithmetic lens toggle gives the H/3 spectrum',
    lensToggle.includes(spectrumLabel + ' ' + HESSIAN_SPECTRUM), lensToggle);
  const lensNote = await page.locator('#lensPanel > p.note').innerText();
  const lensSpectrum = lang === 'zh' ? 'H/3 谱 ' : 'H/3 spectrum ';
  check(label + ' lens note gives the H/3 spectrum', lensNote.includes(lensSpectrum + HESSIAN_SPECTRUM), lensNote);
  const eigendirection = lang === 'zh'
    ? '缩放海森 H/3 谱 (+2, +1, −1) 里的同一个负本征方向（本征值 −1），算术透镜看作二阶型的负号主轴，物理读法看作时间方向'
    : 'in the scaled-Hessian H/3 spectrum (+2, +1, −1), the same negative eigendirection (eigenvalue −1) is the negative principal axis of the quadratic form in the first and the direction of time in the second';
  const eigenvalueSpectrum = lang === 'zh' ? '本征值，算术透镜记作 H/3 谱' : 'eigenvalue is the H/3 spectrum';
  check(label + ' lens note distinguishes the spectrum, negative eigenvalue and eigendirection',
    lensNote.includes(eigendirection) && !lensNote.includes(eigenvalueSpectrum), lensNote);

  const stageGuide = await page.locator('#stage').getAttribute('aria-label');
  const insideShell = lang === 'zh' ? '留在里面的三次体壳' : 'what stays inside, the cubic shell';
  const guideShell = lang === 'zh' ? '青色是三次体壳、' : 'cyan for the cubic shell,';
  const nullGeometry = lang === 'zh' ? '海森零锥与对角零直线' : 'the Hessian null cone and diagonal null line';
  check(label + ' stage guide names the cubic shell and both Hessian null geometries',
    stageGuide?.includes(guideShell) && stageGuide.includes(nullGeometry) && !stageGuide.includes(insideShell), stageGuide);

  const caption = CAPTIONS[lang];
  const captionShell = lang === 'zh' ? '青色绘制三次费马体壳、' : 'cyan renders the Fermat cubic shell,';
  const captionInsideShell = lang === 'zh' ? '留在内部的三次费马体壳' : 'what stays inside';
  const captionSpectrum = lang === 'zh' ? '海森 $H/3$ 谱 $(+2, +1, -1)$' : 'Hessian $H/3$ spectrum $(+2, +1, -1)$';
  const captionNullLine = lang === 'zh' ? '对角零直线' : 'diagonal null line';
  check(label + ' §32.10 viz caption names the cubic shell, H/3 spectrum and diagonal null line',
    caption.includes(captionShell) && !caption.includes(captionInsideShell)
    && caption.includes(captionSpectrum) && caption.includes(captionNullLine), caption);

  const rmsClaim = lang === 'zh'
    ? /Tong（1956）[^；]+均方根阶为 X1\/3（均方积分 ∫1X Δ₃² ≍ X5\/3），二元情形的均方根阶 X1\/4 由 Cramér（1922）/
    : /Tong \(1956\)[^;]+root-mean-square \(RMS\) order X1\/3 \(mean-square integral ∫1X Δ₃² ≍ X5\/3\), the binary RMS order X1\/4 being due to Cramér \(1922\)/;
  const argued = await page.locator('#basis .lean.argued').innerText();
  check(label + ' basis attributes both RMS orders and states the mean-square integral', rmsClaim.test(argued), argued);
  const tangent = lang === 'zh' ? /切点计重数的有理切线/ : /rational tangent line counted with multiplicity/;
  check(label + ' basis accounts for the rational tangent with multiplicity', tangent.test(argued), argued);
  const basis = page.locator('#basis > p.note');
  const basisNote = await basis.innerText();
  check(label + ' basis discloses the official pin and axiom measurement',
    (await basis.locator('[data-lock-commit]:visible').innerText()) === PIN
    && basisNote.includes('declarations[gid].axioms = []'), basisNote);

  await page.locator('#infoBtn').click();
  await settle(page);
  const drawer = page.locator('#drawer');
  const drawerText = await drawer.innerText();
  check(label + ' drawer discloses the official pin and axiom measurement',
    (await drawer.locator('[data-lock-commit]:visible').innerText()) === PIN
    && drawerText.includes('declarations[gid].axioms = []'), drawerText);
  const drawerTopics = drawer.locator('.sheet > .' + lang + ' > ol > li');
  const shell = await drawerTopics.first().innerText();
  const drawerTangent = lang === 'zh' ? /切点计重数的有理切线/ : /rational tangent line supplies a repeated rational intersection/;
  check(label + ' drawer topic 1 counts the rational tangent intersection with multiplicity',
    drawerTangent.test(shell), shell);
  const secant = lang === 'zh'
    ? /两个已知有理交点[^；。]*直线上[^；。]*三次多项式[^；。]*计重数有三个有限交点[^；。]*韦达定理[^；。]*(?:有理的第三交点|第三交点[^；。]*有理)/
    : /two known rational intersections[^;]*restriction remains cubic[^;]*three finite intersections counted with multiplicity[^;]*(?:a rational third intersection[^;]*Vieta's formulas|Vieta's formulas[^;]*a rational third intersection)/;
  const onePointRule = lang === 'zh'
    ? /过(?:一个|单个|一处|任一)(?:已知)?有理(?:点|交点)[^；。]*(?:给出|得到|再交于|必有)[^；。]*有理/
    : /through (?:only |just )?(?:a single|one|any|a) (?:known )?rational (?:point|intersection)\b[^.;]*(?:suffices|guarantees|gives|meets[^.;]*again)[^.;]*/i;
  for (const [section, copy] of [['basis', argued], ['drawer topic 1', shell]]) {
    check(label + ' ' + section + ' states the two-intersection cubic secant rule', secant.test(copy), copy);
    check(label + ' ' + section + ' excludes the one-point secant rule', !onePointRule.test(copy), copy);
  }
  const ring = await drawerTopics.filter({ hasText: lang === 'zh' ? /三次域 ℚ/ : /The cubic field ℚ/ }).innerText();
  const ringClaims = lang === 'zh'
    ? /x 的范数 1\/3、x² 的范数 1\/9、3x² 的范数 3，三者都不在标量轴[^；]+；单份 x³ = \(1\/3, 0, 0\) 已在标量轴上（仅为分数标量 1\/3，范数 1\/27），而 x · 3x² = 1[^。]+单位整数单态 1（范数 1）/
    : /x has norm 1\/3, x² has norm 1\/9, 3x² has norm 3, and none of them lies on the scalar axis[^;]+; one cube x³ = \(1\/3, 0, 0\) already lies on the scalar axis as the fractional scalar 1\/3 \(norm 1\/27\), while x · 3x² = 1[^.]+unit integer singlet 1 \(norm 1\)/;
  check(label + ' drawer gives the scalar coordinates and distinguishes norms 1/27 and 1',
    ringClaims.test(ring), ring);
  const cone = await drawerTopics.nth(3).innerText();
  const eigenvalues = lang === 'zh' ? '本征值 +2、+1、−1' : 'eigenvalues +2, +1, −1';
  check(label + ' drawer topic 4 states the scaled Hessian and its eigenvalues',
    cone.includes(SCALED_HESSIAN) && cone.includes(eigenvalues), cone);
  const cyclicInvariant = await page.locator('#basis .lean:has([data-lean-gid$=".freudenthalCubic_z3_cyclic_invariant"])').innerText();
  const diagonalLine = lang === 'zh' ? /对角(?:零)?直线 x₁ = x₂ = x₃/ : /diagonal (?:null )?line x₁ = x₂ = x₃/i;
  const nullRay = lang === 'zh' ? /零射线/ : /\bnull rays?\b/i;
  for (const [section, copy] of [['drawer topic 4', cone], ['cyclic-invariance Lean box', cyclicInvariant]]) {
    check(label + ' ' + section + ' identifies x₁ = x₂ = x₃ as the diagonal line',
      diagonalLine.test(copy) && !nullRay.test(copy), copy);
  }
  const divisorOrders = await drawerTopics.nth(4).innerText();
  check(label + ' drawer topic 5 restricts the ζ³ Dirichlet series to Re(s) > 1',
    /ζ\(s\)³ = Σ d₃\(n\) n−s\s*[(（]Re\(s\) > 1[)）]/.test(divisorOrders), divisorOrders);
  check(label + ' drawer topic 5 distinguishes the target pivot mX from the sweep pivot mY',
    divisorOrders.includes('mX = ⌊X1/3⌋') && divisorOrders.includes('mY = ⌊⌊Y⌋1/3⌋')
    && !/\bm\s*=/.test(divisorOrders), divisorOrders);
  const ordersClaim = lang === 'zh'
    ? /均方根阶指数[^。]+是 1\/4 与 1\/3（Cramér 1922、Tong 1956，ARGUED），逐点界仍是开放问题/
    : /RMS order exponents[^;]+are 1\/4 and 1\/3 \(Cramér 1922, Tong 1956, ARGUED\), while the pointwise bounds remain open/;
  check(label + ' drawer distinguishes the cited RMS orders from pointwise bounds',
    ordersClaim.test(divisorOrders), divisorOrders);
  const drawerArgued = await page.locator('#drawer .lean.argued').innerText();
  check(label + ' drawer attributes both RMS orders and states the mean-square integral',
    rmsClaim.test(drawerArgued), drawerArgued);
  await page.locator('#drawerClose').click();
  await settle(page);

  const hyperCode = await page.locator('[data-preset="' + CARDS.hyperboloid + '"] .code').innerText();
  check(label + ' Card 5 preset displays the target pivot mX',
    hyperCode.includes('mX = ⌊X¹ᐟ³⌋') && !/\bm\s*=/.test(hyperCode), hyperCode);

  await choose(page, 'preset', CARDS.shell);
  await pause(page);
  const presetNote = await page.locator('#presetNote').innerText();
  const knownPoints = lang === 'zh' ? '两个已知有理点' : 'two known rational points';
  check(label + ' Card 1 tour identifies both known rational points P and Q(s)',
    [knownPoints, 'P = (1/2, 2/3, 5/6)', 'Q(s) = (1, s, −s)'].every((part) => presetNote.includes(part)), presetNote);
}

async function offPresetChecks(page, lang, lens, label) {
  async function setState(options) {
    await page.evaluate((state) => window.CUBIC_TERNARY_DEBUG.setState(state), options);
    await settle(page);
    return read(page);
  }

  const rail = page.locator('#now');
  const setRail = async (lambda) => {
    await rail.fill(String(lambda));
    await settle(page);
    return read(page);
  };
  const visibleStageLabels = () => page.locator('#stage .tags .tag:visible').allInnerTexts();
  const residueZeroLabels = () => page.locator('#stage .tags .tag:visible').filter({ hasText: /^r = 0 · / })
    .evaluateAll((tags) => tags.map((tag) => [tag.innerText,
      ...['c-ik', 'c-cy', 'c-mg'].filter((color) => tag.classList.contains(color))]));
  const legendEntries = (color) => page.locator('#legend span:has(> .sw.' + color + ')');
  await setState({ scene: 'shell' });
  for (const [lambda, p, displayed] of [[0.5, 2.5, '2.50'], [0.999, 2.999, '2.999'],
    [0.9999995, 2.9999995, '2.9999995'], [1, 3, '3.00']]) {
    const state = await setRail(lambda);
    const prefix = `${label} shell at λ = ${lambda}`;
    const exponent = `p = ${displayed}`;
    const atEndpoint = lambda === 1;
    const cyanLegend = atEndpoint
      ? (lang === 'zh' ? '费马体壳 x³ = 1/3' : 'Fermat shell x³ = 1/3')
      : (lang === 'zh' ? `p-体壳 (${exponent}) · 费马点 x³ = 1/3` : `p-shell (${exponent}) · Fermat pts x³ = 1/3`);
    equal(prefix + ' has the exact model exponent', state.shell.p, p);
    equal(prefix + ' labels the cyan swatch', await legendEntries('cy').allInnerTexts(), [cyanLegend]);
    const hudBig = await page.locator('#hudBig').innerText();
    const roKey = await page.locator('#roKey').innerText();
    check(prefix + ' displays the exponent in the HUD',
      hudBig.includes(exponent) && (atEndpoint || !hudBig.includes('p = 3.00')), hudBig);
    check(prefix + ' starts the readout with the exponent',
      roKey.startsWith(`${exponent} · `) && (atEndpoint || !roKey.includes('p = 3.00')), roKey);
  }

  const magentaSwatches = page.locator('#legend .sw.mg');
  const pendingSlot = lang === 'zh' ? '余数 0 待扫空槽' : 'pending residue-0 slot';
  const pending = lang === 'zh' ? '待扫' : 'pending';
  const hitBar = lang === 'zh' ? '余数 0 命中柱' : 'residue-0 hit bar';
  const emptySlot = lang === 'zh' ? '余数 0 空格' : 'empty residue 0';
  const cubicGap = lang === 'zh' ? '缺口在三次壳上补上' : 'gap heals on the cubic shell';
  const activePoints = lang === 'zh' ? '当前 N 的三平方与三立方有理点' : 'active N rational 3-square & 3-cube points';
  const hitLegend = [hitBar + ' · ' + activePoints];
  await choose(page, 'scene', 'primes');
  for (const [targetN, lambda] of [[1, 0], [37, 0.01]]) {
    const { primes } = await setState({ targetN, lambda });
    const prefix = label + ' N = ' + targetN + ' at λ = ' + lambda;
    equal(prefix + ' has a pending residue-0 state before any hits',
      [primes.scan.N, primes.scan.solutions, primes.r0State], [targetN, 0, 'pending']);
    equal(prefix + ' legend marks the pending slot in ink and has zero magenta swatches',
      [await legendEntries('ik').allInnerTexts(), await magentaSwatches.count()], [[pendingSlot], 0]);
    equal(prefix + ' plots only its active three-cube witness', primes.plottedCubeWitnessKeys, ['pc-' + targetN]);
    primeCubeMarkChecks(await readMarks(page), targetN, prefix);
    equal(prefix + ' cyan legend names the active N rational points', await legendEntries('cy').allInnerTexts(), [activePoints]);
    equal(prefix + ' stage marks residue 0 as pending in ink',
      await residueZeroLabels(), [['r = 0 · 0 (' + pending + ')', 'c-ik']]);
  }

  const beforeHit = (await setState({ lambda: 65 / 3840 })).primes;
  equal(label + ' N = 37 is still pending after 65 classes',
    [beforeHit.scan.checked, beforeHit.scan.solutions, beforeHit.scan.hist[0], beforeHit.r0State], [65, 0, 0, 'pending']);
  primeCubeMarkChecks(await readMarks(page), 37, label + ' N = 37 after 65 classes');
  const renderedBar = await page.evaluate(() => {
    const stage = window.TRV.solids.find((solid) => solid.el.id === 'stage');
    const poly = stage.poly;
    let bar, originalAfterRender, vertices = 0;
    // Observe the real draw of this keyed mesh without changing the visualization.
    stage.poly = function (key, geometry, style) {
      const mesh = poly.call(this, key, geometry, style);
      if (key === 'pq-bars-cy' && mesh && !bar) {
        bar = mesh;
        originalAfterRender = bar.onAfterRender;
        bar.onAfterRender = function (...args) {
          vertices = this.geometry.drawRange.count;
          originalAfterRender.apply(this, args);
        };
      }
      return mesh;
    };
    try {
      window.CUBIC_TERNARY_DEBUG.setState({ lambda: 66 / 3840 });
      window.TRV.kit.flush();
      return vertices;
    } finally {
      stage.poly = poly;
      if (bar) bar.onAfterRender = originalAfterRender;
    }
  });
  await settle(page);
  const firstHit = (await read(page)).primes;
  equal(label + ' N = 37 hits residue 0 for the first time at class 66',
    [firstHit.scan.checked, firstHit.scan.solutions, firstHit.scan.hist[0], firstHit.r0State], [66, 1, 1, 'hit']);
  equal(label + ' N = 37 first hit plots only its active three-cube witness', firstHit.plottedCubeWitnessKeys, ['pc-37']);
  primeCubeMarkChecks(await readMarks(page), 37, label + ' N = 37 first hit');
  equal(label + ' N = 37 first hit cyan legend names the hit bar and active N rational points',
    await legendEntries('cy').allInnerTexts(), hitLegend);
  equal(label + ' N = 37 first hit has a cyan residue-0 stage label',
    await residueZeroLabels(), [['r = 0 · 1', 'c-cy']]);
  check(label + ' N = 37 first hit renders the pq-bars-cy mesh',
    Number.isFinite(renderedBar) && renderedBar > 0, 'drawn vertices: ' + renderedBar);

  const { primes: { scan, plottedCubeWitnessKeys } } = await setState({ scene: 'primes', targetN: 37, lambda: 0.5 });
  equal(label + ' N = 37 scan is halfway through 3,840 classes', [scan.N, scan.checked, scan.total],
    [37, 1920, 3840]);
  equal(label + ' N = 37 halfway scan plots only its active three-cube witness', plottedCubeWitnessKeys, ['pc-37']);
  primeCubeMarkChecks(await readMarks(page), 37, label + ' N = 37 halfway scan');
  equal(label + ' N = 37 halfway cyan legend names the hit bar and active N rational points',
    await legendEntries('cy').allInnerTexts(), hitLegend);
  const scanned = lang === 'zh' ? '已扫' : 'scanned';
  equal(label + ' primes HUD counts partial hits over scanned classes', await page.locator('#hudBig').innerText(),
    'N = 37 ≡ 5 (mod 8) · ' + scan.solutions + ' / ' + scan.checked + ' (' + scanned + ' 1920 / 3840)');
  equal(label + ' primes key uses the same partial hit count', await page.locator('#roKey').innerText(),
    scan.solutions + ' / 1920');
  const solvableLegend = await page.locator('#legend').innerText();
  check(label + ' N = 37 has a nonempty residue-0 hit bar',
    scan.solutions > 0 && solvableLegend.includes(hitBar) && !solvableLegend.includes(emptySlot), solvableLegend);
  const solvableLabels = await visibleStageLabels();
  check(label + ' N = 37 stage states the square witness and omits the obstruction claim',
    solvableLabels.some((tag) => tag.includes('37 ≡ 5 (mod 8)') && tag.includes('6² + 1² + 0²'))
    && solvableLabels.every((tag) => !tag.includes(cubicGap)), solvableLabels.join(' | '));
  const solvableFormula = await page.locator('#formula').innerText();
  check(label + ' N = 37 formula gives the square witness without 7d²',
    solvableFormula.includes('N = 37 ≡ 5 (mod 8): 6² + 1² + 0² = 37') && !solvableFormula.includes('7d²'),
    solvableFormula);
  const [mid, beforeMid, afterMid, next, nearNext] = await page.evaluate(() =>
    [0.5, 0.5 - 0.25 / 3840, 0.5 + 0.25 / 3840, 1921 / 3840, 0.5 + 0.75 / 3840]
      .map((lambda) => window.CUBIC_TERNARY_DEBUG.anchorPoint(lambda)));
  check(label + ' primes anchor snaps to the nearest scan tick on either side of halfway',
    mid && next && isDeepStrictEqual(beforeMid, mid) && isDeepStrictEqual(afterMid, mid)
    && isDeepStrictEqual(nearNext, next) && !isDeepStrictEqual(next, mid));

  const { primes: { scan: obstructed, r0State, plottedCubeWitnessKeys: obstructedKeys } } =
    await setState({ scene: 'primes', targetN: 31, lambda: 0.5 });
  equal(label + ' N = 31 has a certified obstruction and zero hits halfway through the scan',
    [obstructed.N, obstructed.checked, obstructed.solutions, r0State], [31, 1920, 0, 'obstructed']);
  equal(label + ' N = 31 plots only its active three-cube witness', obstructedKeys, ['pc-31']);
  primeCubeMarkChecks(await readMarks(page), 31, label + ' N = 31 halfway scan');
  equal(label + ' N = 31 cyan legend names the active N rational three-cube point',
    await legendEntries('cy').allInnerTexts(),
    [lang === 'zh' ? '当前 N 的有理三立方点' : 'active N rational three-cube point']);
  const obstructedLegend = await legendEntries('mg').allInnerTexts();
  check(label + ' N = 31 legend marks the empty residue-0 slot in magenta',
    obstructedLegend.length === 1 && obstructedLegend[0].startsWith(emptySlot)
    && !(await page.locator('#legend').innerText()).includes(hitBar), obstructedLegend.join(' | '));
  equal(label + ' N = 31 stage marks the empty residue-0 slot in magenta',
    await residueZeroLabels(), [['r = 0 · 0', 'c-mg']]);
  const obstructedFormula = await page.locator('#formula').innerText();
  check(label + ' N = 31 formula states the primitive hypothesis and obstruction',
    /gcd\(a,b,c,d,2\)=1:\s*a²\+b²\+c² ≢ 31d² ≡ 7d² \(mod 8\)/.test(obstructedFormula), obstructedFormula);
  if (lens === 'phys') {
    const obstructedLabels = await visibleStageLabels();
    check(label + ' N = 31 stage names the cubic-shell gap interpretation',
      obstructedLabels.some((tag) => tag.includes('8b + 7 ' + cubicGap)), obstructedLabels.join(' | '));
  }

  const progressField = page.locator('#lamField');
  const progressOutput = page.locator('output[for="lamField"]');
  const tau = page.locator('#tau');
  const setProgressField = async (lambda) => {
    await progressField.fill(String(lambda));
    await settle(page);
    return read(page);
  };
  const progressChecks = async (name, { t, lambda }, value, displayed) => {
    equal(name + ' updates the clock and scene λ', [t, lambda], [value, value]);
    equal(name + ' synchronizes both sliders',
      [Number(await rail.inputValue()), Number(await progressField.inputValue())], [value, value]);
    equal(name + ' synchronizes the field output and rail label',
      [await progressOutput.innerText(), await tau.innerText()], [displayed, 'λ ' + displayed + ' / 1']);
  };
  const sliders = [['#now', setRail], ['#lamField', setProgressField]];
  await choose(page, 'scene', 'lorentz');
  equal(label + ' leaving primes clears the plotted three-cube witnesses', (await read(page)).primes.plottedCubeWitnessKeys, []);
  equal(label + ' Lorentz clears the renderer three-cube and three-square marks',
    (await readMarks(page)).filter((m) => m.key?.startsWith('pc-') || m.key === 'pq-w'), []);
  const lorentzLegend = await page.locator('#legend').innerText();
  const diagonalLine = lang === 'zh' ? '对角零线' : 'null line';
  const nullRay = lang === 'zh' ? /零射线/ : /\bnull rays?\b/i;
  check(label + ' Lorentz legend names the diagonal null line',
    lorentzLegend.includes(diagonalLine) && !nullRay.test(lorentzLegend), lorentzLegend);

  await pause(page);
  await setRail(0.10);
  await page.locator('#stage').evaluate((el) => {
    el.setAttribute('tabindex', '-1');
    el.focus();
  });
  await page.keyboard.press('ArrowRight');
  await settle(page);
  const stepped = await read(page);
  check(label + ' paused Lorentz ArrowRight from 0.10 sets the clock and scene λ to exactly 0.15',
    !stepped.playing && Object.is(stepped.t, 0.15) && Object.is(stepped.lambda, 0.15),
    `clock ${stepped.t}, scene λ ${stepped.lambda}, playing ${stepped.playing}`);
  equal(label + ' paused Lorentz ArrowRight displays exactly 0.15 in both sliders',
    [await rail.inputValue(), await progressField.inputValue()], ['0.15', '0.15']);

  await pause(page);
  await setRail(0.10);
  const { subStep, crossedStep } = await page.evaluate(async () => {
    // A paused clock can still have a queued frame. Let it clear before taking over the clock.
    await new Promise((resolve) => window.requestAnimationFrame(resolve));
    const { requestAnimationFrame, cancelAnimationFrame } = window;
    const nowDescriptor = Object.getOwnPropertyDescriptor(performance, 'now');
    const play = document.querySelector('#play');
    const frames = new Map();
    let fakeNow = performance.now();
    let nextId = 0;
    const runFrame = () => {
      for (const id of [...frames.keys()]) {
        const callback = frames.get(id);
        frames.delete(id);
        callback?.(fakeNow);
      }
    };
    const advance = (ms) => {
      fakeNow += ms;
      runFrame();
      window.TRV.kit.flush();
      return {
        state: window.CUBIC_TERNARY_DEBUG.state,
        nowVal: document.querySelector('#now').value,
        fieldVal: document.querySelector('#lamField').value,
        tau: document.querySelector('#tau').innerText,
        out: document.querySelector('output[for="lamField"]').innerText,
      };
    };
    try {
      performance.now = () => fakeNow;
      window.requestAnimationFrame = (callback) => {
        frames.set(++nextId, callback);
        return nextId;
      };
      window.cancelAnimationFrame = (id) => { frames.delete(id); };
      document.querySelector('#playBtn').click();
      const subStep = advance(15);
      const crossedStep = advance(25);
      return { subStep, crossedStep };
    } finally {
      try {
        if (play.getAttribute('aria-pressed') === 'true') play.click();
        // The paused tick clears the clock's pending frame so later playback can start.
        runFrame();
      } finally {
        if (nowDescriptor) Object.defineProperty(performance, 'now', nowDescriptor);
        else delete performance.now;
        window.requestAnimationFrame = requestAnimationFrame;
        window.cancelAnimationFrame = cancelAnimationFrame;
      }
    }
  });
  await pause(page);
  for (const [tick, snapshot, lambda, displayed, fraction] of [
    ['sub-hundredth tick', subStep, 0.10, '0.10', '1/10'],
    ['accumulated tick', crossedStep, 0.11, '0.11', '11/100'],
  ]) {
    const name = label + ' Lorentz playback ' + tick;
    const { state, nowVal, fieldVal, tau: railLabel, out } = snapshot;
    check(name + ' publishes the exact clock and scene λ while playing',
      state.playing === true && Object.is(state.t, lambda) && Object.is(state.lambda, lambda),
      `clock ${state.t}, scene λ ${state.lambda}, playing ${state.playing}`);
    equal(name + ' synchronizes both sliders', [nowVal, fieldVal], [String(lambda), String(lambda)]);
    equal(name + ' synchronizes the field output and rail label',
      [out, railLabel], [displayed, 'λ ' + displayed + ' / 1']);
    equal(name + ' synchronizes the cone probe',
      [state.cone.probe.lambda, state.cone.probe.lamF], [fraction, lambda]);
  }

  for (const [slider, seek] of sliders) {
    await choose(page, 'probe', 'time');
    const state = await seek(0.502);
    const name = label + ' Lorentz ' + slider + ' snaps 0.502 to 0.5 and';
    await progressChecks(name, state, 0.5, '0.50');
    const { probe } = state.cone;
    equal(label + ' Lorentz ' + slider + ' snaps to the null direction', [probe.lambda, probe.lamF, probe.Q],
      ['1/2', 0.5, '0']);
  }
  const coneHud = await page.locator('#hudBig').innerText();
  const hudSpectrum = lang === 'zh' ? '海森 H/3 谱 ' : 'Hessian H/3 spectrum ';
  const unscaledSpectrum = lang === 'zh' ? '海森谱 ' : 'Hessian spectrum ';
  check(label + ' Lorentz HUD starts with the scaled Hessian spectrum',
    coneHud.startsWith(hudSpectrum + HESSIAN_SPECTRUM) && !coneHud.includes(unscaledSpectrum + HESSIAN_SPECTRUM), coneHud);
  const coneNote = await page.locator('#roNote').innerText();
  check(label + ' Lorentz readout note attributes the spectrum to H/3',
    coneNote.includes(SCALED_HESSIAN) && coneNote.includes(HESSIAN_SPECTRUM)
    && !coneNote.includes(unscaledSpectrum + HESSIAN_SPECTRUM), coneNote);
  for (const selector of ['#roCone', '#plotMeta']) {
    const readout = await page.locator(selector).innerText();
    check(label + ' ' + selector + ' displays the snapped probe',
      /λ = 1\/2 · .*\bQ = 0(?: ·|$)/.test(readout), readout);
  }
  const [offGrid, snapped] = await page.evaluate(() =>
    [0.502, 0.5].map((lambda) => window.CUBIC_TERNARY_DEBUG.anchorPoint(lambda)));
  check(label + ' off-grid Lorentz anchor coincides with the null anchor',
    snapped && isDeepStrictEqual(offGrid, snapped));

  await choose(page, 'scene', 'hyperboloid');
  await choose(page, 'x', 64);
  const switched = await read(page);
  equal(label + ' hyperboloid X = 64 starts at the snapped Lorentz value with cutoff 8',
    [switched.hyper.X, switched.lambda, switched.hyper.Yfloor, Number(await rail.inputValue())], [64, 0.5, 8, 0.5]);

  const card = page.locator('[data-preset="' + CARDS.hyperboloid + '"]');
  const freePlay = lang === 'zh' ? '自由探索' : 'Free play';
  const count = hyperboloid(7).direct;
  for (const [slider, seek] of sliders) {
    const name = label + ' Card 5 ' + slider;
    await card.click();
    await pause(page);
    const active = await read(page);
    equal(name + ' starts with the paused preset active',
      [await card.getAttribute('aria-pressed'), active.preset, active.playing], ['true', CARDS.hyperboloid, false]);
    const state = await seek(0.499);
    equal(name + ' releases the preset on manual input',
      [await card.getAttribute('aria-pressed'), state.preset], ['false', null]);
    const presetNote = await page.locator('#presetNote').innerText();
    check(name + ' displays free play in #presetNote', presetNote.startsWith(freePlay) && !presetNote.includes('796'), presetNote);
    equal(name + ' sets the free-play tour heading', (await page.locator('#tourBody > b').textContent()).trim(), freePlay);
    const tourNote = (await page.locator('#tourBody > .tour-note').textContent()).trim();
    check(name + ' sets the free-play tour note', tourNote.startsWith(freePlay) && !tourNote.includes('796'), tourNote);
    await progressChecks(name + ' at 0.499', state, 0.499, '0.499');
    const { hyper } = state;
    equal(name + ' lights exactly 28 triples at cutoff 7',
      [hyper.X, hyper.Yfloor, hyper.lit, hyper.atY.direct, count], [64, 7, 28, 28, 28]);
  }
  const hud = await page.locator('#hudBig').innerText();
  check(label + ' hyperboloid HUD displays the integer cutoff and its count',
    hud.startsWith('n₁n₂n₃ ≤ 7 · ' + count + ' ') && !hud.includes('8.00'), hud);
  const hudSub = await page.locator('#hudSub').innerText();
  const target = lang === 'zh' ? '目标' : 'target';
  check(label + ' hyperboloid HUD distinguishes the sweep pivot from the target pivot',
    hudSub.includes(`3 × 16 − 3 × 7 + 1 = 28 · mY = ⌊7¹ᐟ³⌋ = 1 (${target} mX = 4)`) && !/\bm\s*=/.test(hudSub), hudSub);
  for (const [selector, claims] of [
    ['#legend', ['[1, mX]³', 'mX = 4']],
    ['#roHyper', ['X = 64, mX = 4']],
    ['#formula', ['mX = ⌊X¹ᐟ³⌋']],
  ]) {
    const content = await page.locator(selector).innerText();
    check(label + ' hyperboloid ' + selector + ' uses the target pivot mX',
      claims.every((claim) => content.includes(claim)) && !/\bm\s*=/.test(content), content);
  }
  const core = lens === 'math' ? '[1, mX]³ · mX = ⌊X¹ᐟ³⌋ = 4' : 'mX³ = 64 (mX = 4)';
  const hyperLabels = await visibleStageLabels();
  check(label + ' hyperboloid stage distinguishes its target cube with mX',
    hyperLabels.some((tag) => tag.includes(core)) && hyperLabels.every((tag) => !/\bm\s*=/.test(tag)),
    hyperLabels.join(' | '));
}

async function evidenceAndLayout(page, lang) {
  const evidence = await page.locator('#basis .lean:has(a[data-lean-gid])').evaluateAll((boxes) => {
    const expectedColor = (box, name) => {
      const swatch = document.createElement('span');
      swatch.style.color = 'var(' + name + ')';
      box.append(swatch);
      const color = getComputedStyle(swatch).color;
      swatch.remove();
      return color;
    };
    return boxes.map((box) => {
      const badge = box.querySelector('.ok'), label = badge.querySelector('.af');
      return {
        verified: badge.innerText.startsWith('LEAN ✓'),
        label: label ? label.innerText.trim() : null,
        colorMatches: getComputedStyle(badge).color === expectedColor(box, label ? '--tr-axiom-free' : '--ok'),
      };
    });
  });
  equal(lang + ' evidence has 12 LEAN ✓ badges, 4 blue and 8 green',
    [evidence.length, evidence.filter((e) => e.verified).length,
      evidence.filter((e) => e.label === (lang === 'zh' ? '无公理' : 'Axiom-free') && e.colorMatches).length,
      evidence.filter((e) => e.label === null && e.colorMatches).length], [12, 12, 4, 8]);
  await page.locator('#infoBtn').click();
  await settle(page);
  check(lang + ' drawer opens', await until(page, () => document.querySelector('#drawer').getClientRects().length > 0));
  const drawer = page.locator('#drawer');
  for (const [gid, statement] of [['riemannHypothesis', 's ≠ 1'], ['orbital_quadrupole', 'IntRatio.Equivalent']]) {
    check(lang + ' evidence states ' + statement, (await page.locator(
      '#drawerEvidence .lean:has([data-lean-gid$=".' + gid + '"])').innerText()).includes(statement));
  }
  const context = await drawer.innerText();
  check(lang + ' distinguishes the finite L = 4 gap from the three-square witness',
    context.includes('6² + 1² + 0²') && context.includes('L = 4')
    && (lang === 'zh' ? /37 只是有限层的缺口，没有三平方的障碍/.test(context) : /37 is only a gap of the finite level and meets no three-square obstruction/.test(context)));
  await page.locator('#drawerClose').click();
  await settle(page);

  const lens = page.locator('#lensToggleBtn');
  for (const [i, choice] of ['math', 'phys', 'math'].entries()) {
    if (i > 0) await lens.click();
    await settle(page);
    equal(lang + ' ' + choice + ' lens aria-pressed parity',
      [(await read(page)).lens, await lens.getAttribute('aria-pressed')], [choice, String(choice === 'phys')]);
    if (i < 2) {
      const label = lang + ' ' + choice;
      await localizedEvidenceChecks(page, lang, label);
      await offPresetChecks(page, lang, choice, label);
    }
  }
}

async function stillChecks(lang) {
  const checks = {
    shell: (s) => s.lambda === 1 && near(3 * s.shell.fermat ** 3, 1) && near(3 * s.shell.sphere ** 2, 1),
    primes: (s) => s.targetN === 31 && s.primes.scan.checked === 3840 && s.primes.scan.solutions === residues(31)[0],
    confinement: (s) => s.r3StateKey === 'rgb' && s.lambda === 1 && isDeepStrictEqual(s.ring.c, ['1', '0', '0']),
    lorentz: (s) => s.lambda === 0.5 && s.cone.probe.Q === '0',
    hyperboloid: (s) => s.cutoffX === 64 && s.hyper.lit === hyperboloid(64).direct,
  };
  for (const [scene, card] of Object.entries(CARDS)) {
    const still = await openStill(T, BOOK, ID, card, lang);
    try {
      const state = await read(still);
      check(lang + ' still shows the captioned ' + scene + ' result', !state.playing && checks[scene](state));
    } finally {
      await still.context().close();
    }
  }

  const figure = await T.open(BOOK, ID, '?embed=1&lang=' + lang + '&preset=' + CARDS.shell,
    { viewport: { width: 740, height: 500 }, locale: lang === 'zh' ? 'zh-CN' : 'en-US' });
  try {
    await settle(figure);
    const note = await figure.locator('.tour .what').textContent();
    const crossing = lang === 'zh' ? '交球面于 0.5774、交体壳于 0.6934' : 'meets the sphere at 0.5774 and the shell at 0.6934';
    check(lang + ' Card 1 cited figure attributes both diagonal crossings', note.includes(crossing), note);
  } finally {
    await figure.context().close();
  }
}

try {
  citationChecks();
  const rawHtml = readFileSync(new URL('../' + ID + '/index.html', import.meta.url), 'utf8');
  check('index.html source has no hardcoded 40-hex commit SHA', !/[0-9a-f]{40}/.test(rawHtml));
  await stageFirstChecks(T, 'quantum-geometry', 'cubic-ternary-norm-3x3-sandbox', { solid: true });
  await stageAndControls();
  await shellChecks();
  await primesChecks();
  await ringChecks();
  await coneChecks();

  for (const lang of ['zh', 'en']) {
    await goto(BOOK, ID, '?lang=' + lang);
    await settle(page);
    await probes(page, lang);
    await evidenceAndLayout(page, lang);
    await stillChecks(lang);
    for (const width of [320, 334]) {
      for (const mode of ['', '&embed=1']) {
        const mobile = await T.open(BOOK, ID, '?lang=' + lang + mode,
          { viewport: { width, height: 620 }, locale: lang === 'zh' ? 'zh-CN' : 'en-US' });
        try {
          await pause(mobile);
          equal(lang + ' horizontal overflow at ' + width + 'px' + (mode ? ' (embedded)' : ''),
            await mobile.evaluate(() => [document.documentElement, document.body].map((el) => el.scrollWidth - el.clientWidth)), [0, 0]);
        } finally {
          await mobile.context().close();
        }
      }
    }
  }

  await hyperboloidChecks();
  check('the extended checks produce no browser or request errors', T.errors.length === 0, T.errors.join(' | '));
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  await T.finish();
}
