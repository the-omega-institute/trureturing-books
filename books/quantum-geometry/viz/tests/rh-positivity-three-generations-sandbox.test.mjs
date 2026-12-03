import { isDeepStrictEqual as same } from 'node:util';
import { readRegistry, resolveBook, vizCitations } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'rh-positivity-three-generations-sandbox';
const book = resolveBook(BOOK);
const entry = readRegistry(book).visualizations.find(({ id }) => id === ID);
const scenes = ['gens', 'ramp', 'heights', 'tower', 'reversal'];
const frames = [2, 2, 4, 3, 0];
const rampSamples = [[10, 1.8608], [100, 1.7217], [1000, 1.5309]];
const widths = [2, 4, 6];
const discriminants = [7, 23, 31, 47];
const orders = [1, 4, 16, 64];
const heightPrimes = [5, 11, 13];
const towerMinima = [[16, 4, 8], [64, 8, 16], [256, 16, 32]];
const deltas = [0, 1 / 12, 1 / 6, 1 / 3];
const ordinates = [14.134725141734693, 21.022039638771555, 25.010857580145688,
  30.424876125859513, 32.935061587739189, 37.586178158825671];
const eulerGamma = 0.5772156649015329;
const cjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303f\uff00-\uffef]/u;
const near = (actual, expected, tolerance = 1e-10) => Math.abs(actual - expected) <= tolerance;
const fraction = ([num, den]) => Number(num) / Number(den);

function isPrime(n) {
  for (let divisor = 2; divisor * divisor <= n; divisor++) {
    if (n % divisor === 0) return false;
  }
  return n >= 2;
}

function mangoldt(n) {
  let p = 2;
  while (p * p <= n && n % p !== 0) p++;
  if (p * p > n) p = n;
  while (n % p === 0) n /= p;
  return n === 1 ? Math.log(p) : 0;
}

function weilReference(a) {
  // Insert the integral for digamma and use Fourier inversion on the triangle.
  // Integrate [a exp(-t) - (a - t/2)+ exp(-t/4)] / (1 - exp(-t))
  // in t. Past 2a the remaining a exp(-t) term has an analytic integral.
  const steps = 32768;
  const step = 2 * a / steps;
  let integral = 0;
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) * step;
    const numerator = Math.exp(-t / 4) * (t / 2 + a * Math.expm1(-3 * t / 4));
    integral += numerator / -Math.expm1(-t);
  }
  const tail = -a * Math.log1p(-Math.exp(-2 * a));
  const arch = 16 * (Math.cosh(a / 2) - 1) - a * (eulerGamma + Math.log(Math.PI)) + integral * step + tail;
  let prime = 0;
  let count = 0;
  for (let n = 2; Math.log(n) < a; n++) {
    const weight = mangoldt(n);
    if (weight) count++;
    prime += 2 * weight * (a - Math.log(n)) / Math.sqrt(n);
  }
  const six = ordinates.reduce((sum, zero) => sum + 4 * (1 - Math.cos(a * zero)) / zero ** 2, 0);
  return { arch, prime, count, six, W: arch - prime };
}

function legendreSymbol(n, p) {
  const residue = ((n % p) + p) % p;
  if (!residue) return 0;
  for (let root = 1; root <= (p - 1) / 2; root++) {
    if (root ** 2 % p === residue) return 1;
  }
  return -1;
}

function twistReference(d) {
  // For this odd primitive character the finite first moment is -d h(-d).
  let moment = 0;
  for (let n = 1; n < d; n++) moment += n * legendreSymbol(n, d);
  const h = -moment / d;
  // Pairing the residue classes n and -n in the Dirichlet series gives a cotangent sum.
  let lValue = 0;
  for (let n = 1; n < d / 2; n++) lValue += legendreSymbol(n, d) / Math.tan(Math.PI * n / d);
  const weights = [];
  for (let nu = 2; nu <= 64; nu++) {
    const lam = mangoldt(nu);
    if (!lam) continue;
    const chi = legendreSymbol(nu, d);
    weights.push({ nu, chi, lam, w: lam * (1 - chi) });
  }
  return { d, h, L1: Math.PI * lValue / d, weights };
}

function mellinShare(k) {
  // In v = log(x) the normalized weight has an Erlang distribution.
  // Its survival function at a scaled endpoint is a finite Poisson sum.
  const peak = 1.25 * Math.log(100);
  const survival = (x) => {
    const endpoint = k * Math.log(x) / peak;
    let term = Math.exp(-endpoint);
    let sum = term;
    for (let i = 1; i <= k; i++) {
      term *= endpoint / i;
      sum += term;
    }
    return sum;
  };
  return survival(100) - survival(1000);
}

function polynomialProduct(left, right) {
  const coefficients = Array(left.length + right.length - 1).fill(0);
  for (const [i, a] of left.entries()) {
    for (const [j, b] of right.entries()) coefficients[i + j] += a * b;
  }
  return coefficients;
}

function fermatCount(p) {
  // Normalize z to 1 on the affine chart and y to 1 on the line at infinity.
  let count = 0;
  for (let x = 0; x < p; x++) {
    for (let y = 0; y < p; y++) {
      if ((x ** 3 + y ** 3 - 1) % p === 0) count++;
    }
    if ((x ** 3 + 1) % p === 0) count++;
  }
  return count;
}

function landauRamp(x) {
  let sum = 0;
  for (let p = 2; p <= x; p++) {
    if (!isPrime(p)) continue;
    for (let power = p; power <= x; power *= p) {
      sum += Math.log(p) * (x / power - 1);
    }
  }
  return sum + x * (1 + eulerGamma - Math.log(x));
}

function valuation(n, p) {
  let order = 0;
  for (let power = p; n % power === 0; power *= p) order++;
  return order;
}

function adelicChecks({ q, parts, product, logSum }) {
  const [num, den] = q.map(Number);
  const expectedPlaces = [];
  for (let p = 2; p <= Math.max(Math.abs(num), den); p++) {
    if (!isPrime(p)) continue;
    const order = valuation(num, p) - valuation(den, p);
    if (order) expectedPlaces.push([p, order]);
  }
  if (!same(parts.map(({ p, v }) => [Number(p), v]), expectedPlaces)) return false;
  const logs = expectedPlaces.map(([p, order]) => -order * Math.log(p));
  const sum = logs.reduce((total, log) => total + log, Math.log(Math.abs(num / den)));
  return near(sum, 0) && near(logSum, sum) && same(product, ['1', '1'])
    && parts.every(({ log, value }, i) => near(log, logs[i]) && near(fraction(value), Math.exp(logs[i])));
}

function cayleyCoordinates(delta) {
  const real = 0.5 - delta;
  const [gamma] = ordinates;
  const norm = real ** 2 + gamma ** 2;
  return [((real - 1) * real + gamma ** 2) / norm, gamma / norm];
}

function liSeries([real, imaginary]) {
  const modulusSquared = real ** 2 + imaginary ** 2;
  let outerReal = 1;
  let outerImaginary = 0;
  let innerReal = 1;
  let innerImaginary = 0;
  const terms = [];
  for (let n = 1; n <= 2000; n++) {
    [outerReal, outerImaginary] = [
      outerReal * real - outerImaginary * imaginary,
      outerReal * imaginary + outerImaginary * real
    ];
    [innerReal, innerImaginary] = [
      (innerReal * real - innerImaginary * imaginary) / modulusSquared,
      (innerReal * imaginary + innerImaginary * real) / modulusSquared
    ];
    terms.push(4 - 2 * (outerReal + innerReal));
  }
  return terms;
}

function leastToeplitzEigenvalue([real, imaginary]) {
  const size = 96;
  const logRadius = Math.log(Math.hypot(real, imaginary));
  const angle = Math.atan2(imaginary, real);
  const firstRow = Array.from({ length: size }, (_, k) => 4 * Math.cosh(k * logRadius) * Math.cos(k * angle));
  const matrix = Array.from({ length: size }, (_, i) =>
    firstRow.map((_, j) => firstRow[Math.abs(i - j)]));

  // Cyclic Jacobi diagonalization of the full symmetric matrix.
  for (let sweep = 0; sweep < 30; sweep++) {
    let rotated = false;
    for (let i = 0; i < size; i++) {
      for (let j = i + 1; j < size; j++) {
        const off = matrix[i][j];
        if (Math.abs(off) < 1e-12) continue;
        rotated = true;
        const angle = Math.atan2(2 * off, matrix[j][j] - matrix[i][i]) / 2;
        const cosine = Math.cos(angle);
        const sine = Math.sin(angle);
        const ii = matrix[i][i];
        const jj = matrix[j][j];
        matrix[i][i] = cosine ** 2 * ii - 2 * sine * cosine * off + sine ** 2 * jj;
        matrix[j][j] = sine ** 2 * ii + 2 * sine * cosine * off + cosine ** 2 * jj;
        matrix[i][j] = matrix[j][i] = 0;
        for (let k = 0; k < size; k++) {
          if (k === i || k === j) continue;
          const ki = matrix[k][i];
          const kj = matrix[k][j];
          matrix[k][i] = matrix[i][k] = cosine * ki - sine * kj;
          matrix[k][j] = matrix[j][k] = sine * ki + cosine * kj;
        }
      }
    }
    if (!rotated) return Math.min(...matrix.map((row, i) => row[i]));
  }
  throw new Error('Toeplitz eigensolver did not converge');
}

const snapshot = (page) => page.evaluate(() => window.__viz.snapshot());
const readouts = (page) => page.locator('#readouts output').allTextContents();
const lensButtons = (page) => page.locator('#lens, #lensMirror').evaluateAll((buttons) =>
  buttons.map((button) => button.getAttribute('aria-pressed')));

function numericalState({ lens, hud, ...state }) {
  return state;
}

async function click(page, selector) {
  await page.locator(selector).click();
  await settle(page);
}

async function clickChip(page, group, attribute, value) {
  const selector = '#' + group + ' [data-' + attribute + '="' + value + '"]';
  await click(page, selector);
  const selected = await page.locator('#' + group + ' button[aria-pressed="true"]')
    .evaluateAll((buttons, attr) => buttons.map((button) => button.getAttribute('data-' + attr)), attribute);
  check(group + ' selects only ' + value, same(selected, [String(value)]), JSON.stringify(selected));
  return snapshot(page);
}

async function recordCanvasText(page) {
  await page.evaluate(() => {
    window.rhPosCanvasText = new Set();
    for (const method of ['fillText', 'strokeText']) {
      const draw = CanvasRenderingContext2D.prototype[method];
      CanvasRenderingContext2D.prototype[method] = function (value, ...args) {
        window.rhPosCanvasText.add(String(value));
        return draw.call(this, value, ...args);
      };
    }
  });
}

async function englishText(page) {
  const canvas = await page.evaluate(() => {
    const text = [...window.rhPosCanvasText];
    window.rhPosCanvasText.clear();
    return text;
  });
  return { canvas, leftovers: [...await cjkLeftovers(page), ...canvas.filter((value) => cjk.test(value))] };
}

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });
const citations = vizCitations(book, ID);
for (const lang of ['zh', 'en']) {
  check(`${lang}: the five registered cards and full lab are cited in order`,
    same(citations.filter((citation) => citation.lang === lang).map(({ preset }) => preset),
      [...entry.presets, null]));
}

const page = await T.open(BOOK, ID, '?lang=en', { locale: 'en-US', reducedMotion: 'reduce' });
await settle(page);
await recordCanvasText(page);
const samples = await page.evaluate(() => {
  const { weil, fermat, deligne, lps, ramp, twists, shares, rationals, heightStations, tower, reversal, axiomFree } = window.__viz;
  return { weil, fermat, deligne, lps, ramp, twists, shares, rationals, heightStations, tower, reversal, axiomFree };
});

check('Weil: the three registered widths are present', same(samples.weil.map(({ a }) => a), widths));
const weil = new Map(widths.map((a) => [a, weilReference(a)]));
for (const [a, expected] of weil) {
  const row = samples.weil.find((sample) => sample.a === a);
  // Allow for the production frequency integral's truncated tail.
  const archTolerance = 2e-5;
  check('Weil at a = ' + a + ': the independently integrated arch minus prime sum gives W > six > 0',
    near(row?.arch, expected.arch, archTolerance) && near(row?.prime, expected.prime)
    && row.count === expected.count && near(row.six, expected.six)
    && near(row.W, row.arch - row.prime) && near(row.W, expected.W, archTolerance)
    && row.W > row.six && row.six > 0, JSON.stringify({ row, expected }));
}
const weilSix = samples.weil.find(({ a }) => a === 6);
check('Weil at a = 6: the displayed precision gives 121.050 - 120.954 and W ≈ 0.0962',
  weilSix?.arch.toFixed(3) === '121.050' && weilSix?.prime.toFixed(3) === '120.954'
  && weilSix?.W.toFixed(4) === '0.0962');

const primes = Array.from({ length: 199 }, (_, i) => i + 1).filter((p) => p % 3 === 1 && isPrime(p));
check('Fermat: every eligible prime below 200 has the independently counted projective points',
  same(samples.fermat.map(({ p }) => p), primes) && samples.fermat.every(({ p, N, err, bound, share }) => {
    const count = fermatCount(p);
    const limit = 2 * Math.sqrt(p);
    return N === count && err === count - (p + 1) && Math.abs(err) <= limit
      && near(bound, limit) && near(share, Math.abs(err) / limit);
  }));

check('Deligne: all eight radii follow 5^(1/2k) and decrease towards 1',
  samples.deligne.length === 8 && samples.deligne.every(({ k, eps, radius }, i) =>
    k === i + 1 && near(fraction(eps), 1 / (2 * k)) && near(radius ** (2 * k), 5)
    && radius > 1 && (i === 0 || radius < samples.deligne[i - 1].radius)));

const { lps, axiomFree } = samples;
const rootAngle = Math.atan2(4, -3);
const rootNorm = 3 ** 2 + 4 ** 2;
const traceBound = Math.hypot(1, 0.5);
const normalizedTrace = (n) => Math.cos(n * rootAngle) + Math.sin(n * rootAngle) / 2;
const lpsTraces = Array.from({ length: 6 }, (_, i) => {
  const n = i + 1;
  const denominator = 5 ** n;
  return [Math.round(normalizedTrace(n) * denominator), denominator].map(String);
});
check('LPS: six exact traces and all 25 normalized terms agree with the polar closed form',
  lps.lean && same(lps.table.slice(1, 7), lpsTraces) && lps.table.length === 25
  && Number(lps.rootNorm) === rootNorm && near(lps.bound, traceBound) && lps.within
  && lps.table.every((q, n) => near(fraction(q), normalizedTrace(n)) && Math.abs(fraction(q)) <= traceBound));

// The three input vectors span a parallelepiped of volume one.
// Dividing its square by the product of squared lengths normalizes the Gram determinant.
const triadVectors = [[1, 0, 0], [1, 1, 0], [1, 0, 1]];
const [u, v, w] = triadVectors;
const volume = u[0] * (v[1] * w[2] - v[2] * w[1])
  - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]);
const lengthsSquared = triadVectors.reduce((product, vector) => product * Math.hypot(...vector) ** 2, 1);
check('Axiom-free triad: normalized Gram determinant is 1/4',
  near(fraction(axiomFree.triad), volume ** 2 / lengthsSquared) && same(axiomFree.triad, ['1', '4']));

const jet = axiomFree.jet.map(fraction);
const etaSquared = polynomialProduct([0, 1], [0, 1]);
const etaCubed = polynomialProduct(etaSquared, [0, 1]);
check('Axiom-free jets: ⟨1/2, −1/2, 1/4⟩ inverts 2 + 2η + η² modulo η³',
  same(jet, [0.5, -0.5, 0.25]) && same(polynomialProduct(jet, [2, 2, 1]).slice(0, 3), [1, 0, 0]));
check('Axiom-free jets: η³ has zero coefficients through degree two',
  same(axiomFree.etaCube.map(fraction), etaCubed.slice(0, 3)));

// A doubled unit has either one entry ±2 or four entries ±1. Quotient by overall sign.
const hurwitzCount = (4 * 2 + 2 ** 4) / 2;
check('Axiom-free Hurwitz units: twelve sign representatives have doubled squared norm 4',
  same(axiomFree.hurwitz.map(Number), Array(hurwitzCount).fill(4)));

const chainLengths = [1, 8, 64];
const chainSums = chainLengths.map((m) => {
  const climb = Array.from({ length: m }, (_, i) => 2 * i + 1).reduce((sum, step) => sum + step, 0);
  return climb - m ** 2;
});
check('Axiom-free closed chains: the coboundary sums are zero at depths 1, 8 and 64',
  same(axiomFree.chain.map(Number), chainSums) && chainSums.every((sum) => sum === 0));

// Each legal multiplication by 3/2 spends one factor of 2 in 16 = 2^4.
const haltAt = Math.log2(16);
const runs = Array.from({ length: 9 }, (_, i) => {
  const step = Math.min(i, haltAt);
  return 2 ** (haltAt - step) * 3 ** step;
});
check('Axiom-free FRACTRAN: the run halts on odd 81 at step four and remains there',
  same(axiomFree.fractran.runs.map(Number), runs) && axiomFree.fractran.haltAt === haltAt
  && Number(axiomFree.fractran.value) === runs[haltAt] && axiomFree.fractran.stable);

for (const [i, [x, rounded]] of rampSamples.entries()) {
  const row = samples.ramp[i];
  const independent = landauRamp(x);
  check(`Landau: U(${x}) rounds to ${rounded} by an independent Mangoldt sum`,
    row?.x === x && near(independent, rounded, 0.00005)
    && near(row.U, independent, 1e-8) && near(row.ramps, independent, 1e-8), JSON.stringify(row));
}

check('Quadratic twists: all four discriminants are present', same(samples.twists.map(({ d }) => d), discriminants));
const twists = new Map(discriminants.map((d) => [d, twistReference(d)]));
for (const [d, expected] of twists) {
  const row = samples.twists.find((sample) => sample.d === d);
  check('Quadratic twist -' + d + ': class number and L(1, χ) match the character sum and class number formula',
    row?.h === expected.h && expected.h > 0 && near(row.L1, expected.L1)
    && near(row.L1, Math.PI * row.h / Math.sqrt(d)), JSON.stringify({ row, expected }));
  check('Quadratic twist -' + d + ': every prime-power weight Λ(ν)(1 − (ν/d)) is nonnegative',
    row?.weights.length === expected.weights.length && row.weights.every(({ nu, chi, lam, w }, i) => {
      const weight = expected.weights[i];
      return nu === weight.nu && chi === weight.chi && near(lam, weight.lam) && near(w, weight.w) && w >= 0;
    }));
}

const shares = orders.map(mellinShare);
check('Mellin: independent [100, 1000] shares strictly increase for orders 1, 4, 16 and 64',
  same(Object.keys(samples.shares).map(Number), orders) && orders.every((k, i) => {
    const share = samples.shares[k];
    return near(share, shares[i], 1e-9) && share > 0 && share < 1
      && (i === 0 || share > samples.shares[orders[i - 1]]);
  }), JSON.stringify(samples.shares));

check('Adelic heights: the real and independently factored local logarithms sum to zero',
  same(samples.rationals.map(({ q }) => q.map(Number)), [[7, 1], [1, 4], [360, 7]])
  && samples.rationals.every(adelicChecks));

function heightStationsMatch(groups, weight) {
  return same(groups.map(({ p }) => p), heightPrimes) && groups.every(({ p, chi, stations }) => {
    return chi === legendreSymbol(-7, p) && stations.length === 5 && stations.every((station, j) => {
      const x = j * p ** 2 / 2;
      const ramp = weight * Math.max(x / p ** 2 - 1, 0);
      return station.j === j && near(fraction(station.x), x) && near(fraction(station.a), weight * x)
        && near(fraction(station.ramp), ramp) && near(fraction(station.cut), ramp)
        && fraction(station.floor) === Math.floor(x / p);
    });
  });
}

check('CM heights: all stations at weight 1 use the truncated height-two ramp',
  heightStationsMatch(samples.heightStations, 1));

check('Theta lift: all three tower scales are present',
  same(samples.tower.map(({ X }) => X), towerMinima.map(([X]) => X)));
for (const [X, optimum, minimum] of towerMinima) {
  const tower = samples.tower.find((row) => row.X === X);
  // For m > X the layer cost alone exceeds the minimum, so 1..X suffices.
  const totals = Array.from({ length: X }, (_, i) => X / (i + 1) + i + 1);
  check('Theta lift at X = ' + X + ': unique integer minimum ' + minimum + ' at m = ' + optimum,
    Math.min(...totals) === minimum && same(totals.flatMap((total, i) => total === minimum ? [i + 1] : []), [optimum])
    && same(tower?.best, [String(minimum), '1']) && same(tower?.balance, tower?.best)
    && same(tower.rows.map(({ m }) => m), [1, 2, 4, 8, 16, 32, 64])
    && tower.rows.every(({ m, end, total }) => near(fraction(end), X / m) && near(fraction(total), X / m + m)));
}

check('Reversal: all four perturbation stations are present',
  same(samples.reversal.map(({ delta }) => fraction(delta)), deltas));
for (const [i, delta] of deltas.entries()) {
  const row = samples.reversal[i];
  const coordinates = cayleyCoordinates(delta);
  const radius = Math.hypot(...coordinates);
  const angle = Math.atan2(coordinates[1], coordinates[0]);
  const terms = liSeries(coordinates);
  const min = Math.min(...terms);
  const first = terms.findIndex((term) => term < -1e-9);
  const eigenvalue = leastToeplitzEigenvalue(coordinates);
  check(`Li helix at delta = ${delta}: Cayley radius and 2,000 independently computed Li terms`,
    near(row?.r, radius) && near(row.theta, angle) && near(row.li.min, min, 1e-8)
    && row.li.at === terms.indexOf(min) + 1 && row.li.neg === terms.filter((term) => term < -1e-9).length
    && row.li.first === (first === -1 ? null : first + 1)
    && (delta === 0 ? near(radius, 1) && min >= -1e-9 : radius > 1 && min < 0), JSON.stringify(row));
  check(`96 x 96 Toeplitz at delta = ${delta}: the smallest eigenvalue matches the dense matrix`,
    near(row?.lamMin, eigenvalue, 1e-8)
    && (delta === 0 ? near(eigenvalue, 0, 1e-8) : eigenvalue < -1e-8), String(eigenvalue));
}

for (const [station, reading] of ['2√p', '1/(2k)', 'W ≈'].entries()) {
  const state = await clickChip(page, 'genChips', 'gen', station);
  check('Generation ' + (station + 1) + ' opens its station and readout',
    state.scene === 'gens' && state.gens.station === station && state.clock === station
    && !state.playing && (await page.locator('#roKey').textContent()).includes(reading));
}
for (const a of widths) {
  const state = await clickChip(page, 'widthChips', 'wa', a);
  const reading = await page.locator('#roWeil').textContent();
  check('Width a = ' + a + ' opens generation three and updates the Weil subtraction',
    state.scene === 'gens' && state.gens.station === 2 && state.dials.a === a
    && near(state.gens.weil.W, weil.get(a).W, 2e-5) && reading.includes('a = ' + a)
    && reading.includes(state.gens.weil.W.toFixed(4)));
}
for (const d of discriminants) {
  const state = await clickChip(page, 'twistChips', 'tw', d);
  const { twist } = state.ramp;
  const expected = twists.get(d);
  const reading = await page.locator('#roRamp').textContent();
  check('Twist d = ' + d + ' updates the class number and L-value readout',
    state.scene === 'ramp' && state.dials.d === d && twist.d === d && twist.h === expected.h
    && near(twist.L1, expected.L1) && reading.includes('χ−' + d) && reading.includes(expected.L1.toFixed(4)));
}
for (const [i, k] of orders.entries()) {
  const state = await clickChip(page, 'orderChips', 'mk', k);
  check('Mellin order k = ' + k + ' updates the share in the ramp HUD',
    state.scene === 'ramp' && state.dials.k === k && state.ramp.k === k
    && near(state.ramp.share, shares[i], 1e-9) && state.hud.sub.includes((shares[i] * 100).toFixed(1) + '%'));
}
for (const p of heightPrimes) {
  const state = await clickChip(page, 'primeChips', 'pp', p);
  const chi = legendreSymbol(-7, p);
  const reading = await page.locator('#roKey').textContent();
  check('CM prime p = ' + p + (chi === 1 ? ' is split' : ' is inert'),
    state.scene === 'heights' && state.heights.p === p && state.dials.p === p
    && state.heights.chi === chi && state.heights.inert === (chi === -1)
    && (chi === 1 ? p === 11 && reading.includes('χK(7, 11) = +1')
      : (p === 5 || p === 13) && reading.includes('w(x/p² − 1)₊ = 1')), reading);
}
for (const [chip, weight] of [[1, 0.5], [2, 1]]) {
  const state = await clickChip(page, 'weightChips', 'ww', chip);
  const stations = await page.evaluate(() => window.__viz.heightStations);
  check('CM weight ' + weight + ' scales the height-two ramp, including the threshold station',
    state.scene === 'heights' && fraction(state.dials.w) === weight && near(state.heights.ramp, weight)
    && heightStationsMatch(stations, weight));
}
for (const [i, q] of [[7, 1], [1, 4], [360, 7]].entries()) {
  const state = await clickChip(page, 'ratChips', 'rq', i);
  check('Rational ' + q.join('/') + ' updates the product-formula readout',
    state.scene === 'heights' && same(state.dials.q.map(Number), q) && same(state.heights.rat.q.map(Number), q)
    && state.heights.rat.ok && near(state.heights.rat.logSum, 0));
}
for (const [X, optimum, minimum] of towerMinima) {
  const state = await clickChip(page, 'xChips', 'xs', X);
  check('Tower scale X = ' + X + ' updates the current layer cost',
    state.scene === 'tower' && state.dials.X === X && state.tower.X === X
    && near(state.tower.end, X / state.tower.m) && near(state.tower.total, X / state.tower.m + state.tower.m));
  await click(page, '#stageAct');
  const balanced = await snapshot(page);
  check('Balance button at X = ' + X + ' reaches m = ' + optimum + ' and minimum ' + minimum,
    balanced.tower.m === optimum && balanced.tower.total === minimum && !balanced.playing
    && (await page.locator('#roKey').textContent()).includes(optimum + ' + ' + optimum + ' = ' + minimum));
}
for (const [i, delta] of deltas.entries()) {
  const state = await clickChip(page, 'deltaChips', 'dl', i);
  check('Offset chip ' + i + ' updates the quartet and Toeplitz minimum',
    state.scene === 'reversal' && state.clock === i && !state.playing && near(state.reversal.delta, delta)
    && near(state.reversal.lamMin, samples.reversal[i].lamMin)
    && (delta === 0 ? state.reversal.krein === 0 : state.reversal.krein === 'positive'));
}

const cameraReadings = await readouts(page);
const cameraStart = (await snapshot(page)).camera;
for (const cam of ['side', 'above', 'panorama']) {
  const state = await clickChip(page, 'camChips', 'cam', cam);
  const view = await page.evaluate(() => window.__viz.camera.view);
  const { yaw, pitch, zoom } = state.camera;
  const angles = cam === 'side' ? pitch < cameraStart.pitch && !near(yaw, cameraStart.yaw)
    : cam === 'above' ? pitch > cameraStart.pitch : near(yaw, cameraStart.yaw) && near(pitch, cameraStart.pitch);
  check('Camera ' + cam + ' moves the view and preserves the readings',
    view === cam && angles && near(zoom, cameraStart.zoom) && state.clock === 3
    && same(await readouts(page), cameraReadings), JSON.stringify({ view, cameraStart, camera: state.camera }));
}

const badgeRows = await page.locator('#basis .lean:has([data-lean-gid])').evaluateAll((boxes) =>
  boxes.map((box) => ({
    gid: box.querySelector('[data-lean-gid]').dataset.leanGid,
    axiomFree: Boolean(box.querySelector('.ok .af'))
  })));
check('Lean: 22 unique evidence links in registry order, with seven axiom-free badges first',
  new Set(entry.lean.map(({ gid }) => gid)).size === 22
  && same(badgeRows, entry.lean.map(({ gid }, i) => ({ gid, axiomFree: i < 7 }))));

for (const [i, preset] of entry.presets.entries()) {
  await click(page, `#presets [data-preset="${preset}"]`);
  const original = await snapshot(page);
  const numbers = await readouts(page);
  check(`${preset}: the full lab selects the card and its declared frame`,
    original.lens === 'chain-lean' && original.scene === scenes[i] && original.clock === frames[i] && !original.playing);
  const chain = await englishText(page);

  await click(page, '#lens');
  const flipped = await snapshot(page);
  const model = await englishText(page);
  const marks = await page.evaluate(() => document.body.textContent.match(/[\u016b\u0303\u0304]/gu) || []);
  check(preset + ' renders zero precomposed ū or combining tildes or macrons', marks.length === 0, JSON.stringify(marks));
  check(`${preset}: both lenses render English canvas and page text with zero CJK`,
    chain.canvas.length > 0 && model.canvas.length > 0 && !chain.leftovers.length && !model.leftovers.length,
    [...chain.leftovers, ...model.leftovers].join(' | '));
  check(`${preset}: the lens changes the HUD and preserves the state and numerical readouts`,
    flipped.lens === 'reversal-model' && flipped.hud.big !== original.hud.big
    && same(numericalState(flipped), numericalState(original)) && same(await readouts(page), numbers)
    && same(await lensButtons(page), ['true', 'true']));

  await click(page, '#lens');
  check(`${preset}: switching back restores the first lens and preserves the readings`,
    same(await snapshot(page), original) && same(await readouts(page), numbers)
    && same(await lensButtons(page), ['false', 'false']));

  for (const lang of ['zh', 'en']) {
    const still = await openStill(T, BOOK, ID, preset, lang);
    const state = await snapshot(still);
    const visible = (await still.locator('#hudBig, #hudSub').allTextContents()).join(' ');
    const expected = [
      /W\s*≈\s*0\.09/u,
      /1\.5309/u,
      /w\(x\/p² − 1\)₊ = 1/u,
      /8\s*\+\s*8\s*=\s*16/u,
      /T\s*N\s*⪰\s*0/u
    ][i];
    check(`${lang} / ${preset}: the print still parks on the cited reading`,
      state.scene === scenes[i] && state.clock === frames[i] && !state.playing && expected.test(visible), visible);
    await still.context().close();
  }
}

await click(page, '#infoBtn');
const drawerLeftovers = await cjkLeftovers(page);
check('English: the open evidence drawer has zero CJK',
  await page.locator('#drawer').isVisible() && !drawerLeftovers.length, drawerLeftovers.join(' | '));
const notation = await page.evaluate(() => {
  const visible = (selector) => [...document.querySelectorAll('#drawer ' + selector)]
    .filter((el) => el.getClientRects().length > 0);
  const bars = visible('.ov');
  const tildes = visible('.td');
  return {
    marks: (document.body.textContent.match(/[\u016b\u0303\u0304]/gu) || []).length,
    bars: bars.map((el) => {
      const style = getComputedStyle(el);
      return style.display === 'inline-block' && style.borderTopStyle === 'solid'
        && style.borderTopWidth === '1px' && style.borderTopColor === style.color;
    }),
    tildes: tildes.map((el) => {
      const after = getComputedStyle(el, '::after');
      return getComputedStyle(el).position === 'relative' && after.position === 'absolute'
        && after.content === '"˜"' && parseFloat(after.top) < 0;
    })
  };
});
check('Rendered notation has zero precomposed ū or combining tildes or macrons and uses the styled .ov bars and .td tildes',
  notation.marks === 0 && notation.bars.length > 0 && notation.bars.every(Boolean)
  && notation.tildes.length > 0 && notation.tildes.every(Boolean), JSON.stringify(notation));
await page.keyboard.press('Escape');

const embed = await T.open(BOOK, ID, '?embed=1&lang=en', {
  viewport: { width: 740, height: 620 }, reducedMotion: 'reduce'
});
await settle(embed);
const embedBefore = await snapshot(embed);
await click(embed, '#lensMirror');
const embedAfter = await snapshot(embed);
check('Full lab embed: the tour bar lens switch preserves the numerical state',
  embedAfter.lens === 'reversal-model' && same(numericalState(embedAfter), numericalState(embedBefore))
  && same(await lensButtons(embed), ['true', 'true']));
await embed.context().close();

const handle = page.locator('#stageHandle');
await handle.scrollIntoViewIfNeeded();
const box = await handle.boundingBox();
check('Handle: the amber control is visible and focusable', Boolean(box) && await handle.isEnabled());
if (box) {
  const destination = await page.evaluate(() => window.__viz.dragTarget(2));
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(destination.x, destination.y, { steps: 8 });
  await page.mouse.up();
  await settle(page);
  const dragged = await snapshot(page);
  check('Handle drag: the quartet moves to delta = 1/6, with negative Li and Toeplitz readings',
    dragged.clock === 2 && !dragged.playing && near(dragged.reversal.delta, 1 / 6)
    && dragged.reversal.krein === 'positive' && dragged.reversal.li.min < 0 && dragged.reversal.lamMin < 0,
    JSON.stringify(dragged.reversal));

  await handle.press('Home');
  await settle(page);
  const home = await snapshot(page);
  check('Handle Home: the quartet returns to the critical line and the displayed minimum is zero',
    home.clock === 0 && home.reversal.delta === 0 && home.reversal.krein === 0 && home.reversal.lamMin === 0
    && (await page.locator('#roKey').textContent()).includes('Li ≥ 0'));
  await handle.press('ArrowRight');
  await settle(page);
  check('Handle ArrowRight: the clock moves a step and pauses', await page.evaluate(() => {
    const { clock, playing, reversal } = window.__viz.state;
    return clock === 1 && reversal.delta === 1 / 12 && !playing;
  }));
  await handle.press('End');
  await settle(page);
  const end = await snapshot(page);
  check('Handle End: the clock stops at delta = 1/3 and the matrix has a negative minimum',
    end.clock === 3 && near(end.reversal.delta, 1 / 3) && end.reversal.lamMin < 0);
}

await page.context().close();
check('Zero shared quality warnings', T.warnings.length === 0, JSON.stringify(T.warnings));
check('Zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
