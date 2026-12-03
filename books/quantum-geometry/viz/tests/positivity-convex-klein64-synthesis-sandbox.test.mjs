import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../../../../tools/node/viz-common.mjs';
import {
  cjkLeftovers, openStill, session, settle, solidPixels, stageFirstChecks, until
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'positivity-convex-klein64-synthesis-sandbox';
const entry = JSON.parse(readFileSync(join(ROOT, 'books', BOOK, 'viz', 'visualizations.json')))
  .visualizations.find(({ id }) => id === ID);
const lock = JSON.parse(readFileSync(join(ROOT, 'trureturing.lock.json'))).declarations;
const [curv, hecke, duel, klein, wheel] = entry.presets;
const scenes = ['curv', 'hecke', 'duel', 'klein', 'wheel'];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const fraction = ([n, d]) => d === '1' ? n : n + '/' + d;
const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0n);
const dotReal = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const cross = ([x, y, z], [u, v, w]) => [y * w - z * v, z * u - x * w, x * v - y * u];
const near = (actual, expected, tolerance) => Math.abs(actual - expected) < tolerance;

function girardExcess(vectors) {
  const angles = vectors.map((vertex, i) => {
    const a = cross(vertex, vectors[(i + 1) % 3]);
    const b = cross(vertex, vectors[(i + 2) % 3]);
    return Math.atan2(Math.hypot(...cross(a, b)), dotReal(a, b));
  });
  return angles.reduce((sum, angle) => sum + angle, 0) - Math.PI;
}

function determinant(matrix) {
  if (matrix.length === 1) return matrix[0][0];
  return matrix[0].reduce((sum, value, i) => {
    const minor = matrix.slice(1).map((row) => row.filter((_, j) => j !== i));
    return sum + (i % 2 ? -value : value) * determinant(minor);
  }, 0n);
}

function gcd(a, b) {
  while (b !== 0n) [a, b] = [b, a % b];
  return a < 0n ? -a : a;
}

function rational(n, d) {
  const divisor = gcd(n, d);
  return [String(n / divisor), String(d / divisor)];
}

function normalizedGram(vectors) {
  const gram = vectors.map((a) => vectors.map((b) => dot(a, b)));
  const norms = gram.reduce((product, row, i) => product * row[i], 1n);
  return rational(determinant(gram), norms);
}

function nullity(matrix, root) {
  const rows = matrix.map((row, i) => row.map((value, j) => value - (i === j ? BigInt(root) : 0n)));
  let rank = 0;
  for (let column = 0; column < rows.length; column++) {
    const pivot = rows.findIndex((row, i) => i >= rank && row[column] !== 0n);
    if (pivot === -1) continue;
    [rows[rank], rows[pivot]] = [rows[pivot], rows[rank]];
    for (let i = rank + 1; i < rows.length; i++) {
      rows[i] = rows[i].map((value, j) => rows[rank][column] * value - rows[i][column] * rows[rank][j]);
    }
    rank++;
  }
  return rows.length - rank;
}

// Apply each rotor on the full tensor power and retain the permutation-invariant subspace.
// A symmetric basis vector is the unnormalized sum of bit strings with the same weight.
function rotorSum(degree) {
  const bitStrings = Array.from({ length: 2 ** degree }, (_, mask) =>
    Array.from({ length: degree }, (_, i) => (mask >> i) & 1));
  const weight = (bits) => bits.reduce((sum, bit) => sum + bit, 0);
  const rotors = [0, 1, 2].flatMap((axis) => [-2n, 2n].map((sign) =>
    [1n, ...[0, 1, 2].map((i) => i === axis ? sign : 0n)]));
  return Array.from({ length: degree + 1 }, (_, row) => {
    const target = bitStrings.find((bits) => weight(bits) === row);
    return Array.from({ length: degree + 1 }, (_, column) => {
      let real = 0n;
      let imaginary = 0n;
      for (const [w, x, y, z] of rotors) {
        const action = [[[w, z], [x, y]], [[-x, y], [w, -z]]];
        for (const source of bitStrings.filter((bits) => weight(bits) === column)) {
          let re = 1n;
          let im = 0n;
          for (let i = 0; i < degree; i++) {
            const [a, b] = action[target[i]][source[i]];
            [re, im] = [re * a - im * b, re * b + im * a];
          }
          real += re;
          imaginary += im;
        }
      }
      if (imaginary !== 0n) throw new Error('Rotor sum must have real entries');
      return real;
    });
  });
}

// Write the immersion as a centreline plus its elliptical cross-section.
function bottlePoint(u, v) {
  const c = Math.cos(u);
  const s = Math.sin(u);
  const radius = (2 / 15) * (3 + 5 * c * s);
  return [
    4 * c * s * (1 - 3 * c ** 4 + 2 * c ** 6) - radius * c * Math.cos(v),
    4 * s ** 2 - radius * s ** 3 * (1 - 16 * c ** 4) * Math.cos(v) / 2,
    radius * Math.sin(v)
  ];
}

function bottleCurvature(u, v) {
  const h = 0.0005;
  const stencil = (f, weights) => {
    const points = weights.map((_, i) => f((i - 2) * h));
    return points[0].map((_, i) => dotReal(points.map((p) => p[i]), weights));
  };
  const first = [1, -8, 0, 8, -1].map((w) => w / (12 * h));
  const second = [-1, 16, -30, 16, -1].map((w) => w / (12 * h ** 2));
  const normal = cross(stencil((du) => bottlePoint(u + du, v), first),
    stencil((dv) => bottlePoint(u, v + dv), first));
  const area = Math.hypot(...normal);
  const uu = stencil((du) => bottlePoint(u + du, v), second);
  const vv = stencil((dv) => bottlePoint(u, v + dv), second);
  const uv = stencil((du) => stencil((dv) => bottlePoint(u + du, v + dv), first), first);
  return {
    K: (dotReal(uu, normal) * dotReal(vv, normal) - dotReal(uv, normal) ** 2) / area ** 4,
    area
  };
}

function integrateBottle() {
  // Periodic trapezoidal rule on the orientable double cover, then divide by two.
  const uCount = 512;
  const vCount = 96;
  const du = 2 * Math.PI / uCount;
  const dv = 2 * Math.PI / vCount;
  let total = 0;
  for (let i = 0; i < uCount; i++) {
    for (let j = 0; j < vCount; j++) {
      const { K, area } = bottleCurvature(i * du, j * dv);
      total += K * area;
    }
  }
  return total * du * dv / 2;
}

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });

const page = await T.open(BOOK, ID, '?lang=en', { locale: 'en-US', reducedMotion: 'reduce' });
await settle(page);
const state = (p = page) => p.evaluate(() => window.CONVEX64_DEBUG.state);
const click = async (selector, p = page) => {
  await p.locator(selector).click();
  await settle(p);
};
const selectCard = (id, p = page) => click(`[data-preset="${id}"]`, p);
const choose = (attribute, value) => click(`[data-${attribute}="${value}"]`);
const pressed = (group, attribute) => page.locator(`#${group} [data-${attribute}][aria-pressed="true"]`)
  .evaluateAll((buttons, attr) => buttons.map((button) => button.getAttribute(`data-${attr}`)), attribute);

const badges = await page.locator('#basis [data-lean-gid]').evaluateAll((links) => links.map((link) => ({
  gid: link.dataset.leanGid,
  axiomFree: !!link.closest('.lean').querySelector('.ok .af'),
  href: link.href
})));
check('basis has 10 axiom-free badges followed by 17 general badges in registry order',
  badges.length === 27 && new Set(badges.map(({ gid }) => gid)).size === 27 &&
  same(badges.map(({ gid }) => gid), entry.lean.map(({ gid }) => gid)) &&
  badges.every(({ gid, axiomFree, href }, i) => lock[gid]?.kind === 'theorem' &&
    axiomFree === (i < 10) && axiomFree === (lock[gid].axioms?.length === 0) &&
    /\/blob\/[0-9a-f]{40}\//.test(href)), JSON.stringify(badges.map(({ gid, axiomFree }) => [gid, axiomFree])));
const cardTitles = await page.locator('#presets [data-preset]').evaluateAll((buttons) => buttons.map((button) => [
  button.dataset.preset, button.querySelector('.zh').textContent, button.querySelector('.en').textContent
]));
check('five preset titles and their order agree with the bilingual registry',
  same(cardTitles, entry.presets.map((id) => [id, entry.preset_titles[id].zh, entry.preset_titles[id].en])));
check('the evidence panel includes a numerical evidence badge', await page.locator('#basis .lean.num').count() > 0);

const stops = await page.evaluate(() => window.CONVEX64_DEBUG.stops());
const stopDets = ['-25/27', '-1/4', '0', '1/4', '1/2', '1'];
for (const [i, stop] of stops.entries()) {
  await choose('stop', i);
  const live = await state();
  check(`Gram dial reaches ${stopDets[i]} at station ${i}`, live.scene === 'curv' && live.t === i &&
    fraction(live.curv.det) === stopDets[i] && live.hud.big.includes(stopDets[i].replace('-', '−')));
  if (i >= 2) {
    const vectors = stop.vecs.map((v) => v.map(BigInt));
    const pairs = [[0, 1], [1, 2], [2, 0]];
    const sagittae = pairs.map(([a, b]) => {
      const normProduct = dot(vectors[a], vectors[a]) * dot(vectors[b], vectors[b]);
      return rational(normProduct - dot(vectors[a], vectors[b]) ** 2n, normProduct);
    });
    check(`station ${i} agrees with the Gram matrix and perpendicular squared sagitta`,
      same(normalizedGram(vectors), stop.det) && same(sagittae, stop.sag) &&
      (i === 2 ? stop.detU === '0' && live.curv.detU === '0' : BigInt(stop.detU) !== 0n));
    if (i > 2) {
      const excess = girardExcess(vectors.map((v) => v.slice(0, 3).map(Number)));
      check(`station ${i} solid angle agrees with Girard's spherical angle excess`,
        excess > 0 && near(live.curv.E, excess, 1e-12), `E = ${live.curv.E}, Girard = ${excess}`);
    }
  }
}
const ghost = stops[0];
const ghostMatrix = [[3n, -2n, -2n], [-2n, 3n, -2n], [-2n, -2n, 3n]];
check('real symmetric g = -2/3 has the all-ones ghost eigenvector with eigenvalue -1/3',
  ghost.key === 'real' && fraction(ghost.g) === '-2/3' &&
  ghostMatrix.every((row) => dot(row, [1n, 1n, 1n]) === -1n) &&
  fraction(rational(determinant(ghostMatrix), 27n)) === stopDets[0] &&
  same(ghost.eigQ.map(fraction), ['-1/3', '5/3', '5/3']));
const hermitian = stops[1];
const hermitianPoly = (x) => x ** 3 - 3 * x ** 2 + 1.5 * x + 0.25;
check('Hermitian saddle has one negative eigenvalue and determinant -1/4',
  hermitian.key === 'herm' && hermitian.eig[0] < 0 && hermitian.eig.slice(1).every((x) => x > 0) &&
  hermitian.eig.every((x) => Math.abs(hermitianPoly(x)) < 1e-12) &&
  Math.abs(hermitian.eig.reduce((a, b) => a * b, 1) + 0.25) < 1e-12);

const spinNames = ['0', '1/2', '1', '3/2', '2'];
for (const [d, spin] of spinNames.entries()) {
  await choose('spin', d);
  const live = (await state()).hecke;
  const matrix = rotorSum(d);
  const denominator = 5n ** BigInt(d);
  check(`p = 5, j = ${spin} eigenvalues, multiplicities and margins agree with the symmetric tensors`,
    live.j === spin && new Set(live.levels.map(({ e }) => e)).size === live.levels.length &&
    live.levels.reduce((sum, { mult }) => sum + mult, 0) === d + 1 &&
    live.levels.every(({ e, mult, lam2, margin }) => {
      const squared = BigInt(e) ** 2n;
      return mult > 0 && nullity(matrix, e) === mult &&
        same(lam2, rational(squared, denominator)) &&
        same(margin, rational(20n * denominator - squared, denominator));
    }), JSON.stringify(live));
}
const zeros = await page.evaluate(() => window.CONVEX64_DEBUG.zeros);
const zeroReadout = await page.locator('.en [data-bench="zeros"]').textContent();
const renderedZeros = (zeroReadout.match(/\d+\.\d+/g) ?? []).map(Number);
const firstZeros = [14.134725, 21.022040, 25.010858, 30.424876, 32.935062];
check('the five zeta zero heights agree with the first five tabulated ordinates',
  zeros.length === firstZeros.length && zeros.every((t, i) => near(t, firstZeros[i], 0.1)) &&
  same(renderedZeros, [14.1, 21.0, 25.0, 30.4, 32.9]), JSON.stringify({ zeros, renderedZeros }));
await choose('spin', 2);
const section = () => page.evaluate(() => window.CONVEX64_DEBUG.spindleSection());
// In a star-shaped section a chord between equally spaced azimuths crosses the centre ray here.
function escapesSpindle(points) {
  const radii = points.map(([x, y]) => Math.hypot(x, y));
  const step = 3;
  const projection = Math.cos(2 * Math.PI * step / radii.length);
  return radii.some((radius, i) => {
    const left = radii[(i - step + radii.length) % radii.length];
    const right = radii[(i + step) % radii.length];
    return 2 * left * right * projection / (left + right) > radius + 1e-5;
  });
}
for (const [chip, delta] of [[0, 0], [1, 0.05], [3, 0.2]]) {
  await click(`#deltaChips [data-delta="${chip}"]`);
  const points = await section();
  const radii = points.map(([x, y]) => Math.hypot(x, y));
  const live = await state();
  check(`delta chip ${chip} selects ${delta} and renders its spindle section`,
    same(await pressed('deltaChips', 'delta'), [String(chip)]) && live.hecke.delta === delta &&
    (delta === 0
      ? Math.max(...radii) - Math.min(...radii) < 1e-12 && !escapesSpindle(points)
      : escapesSpindle(points) && live.hud.sub.includes('Counterfactual')));
}

await selectCard(duel);
const { gb, walk, crossing } = await page.evaluate(() => {
  const probe = window.CONVEX64_DEBUG;
  return { gb: probe.gaussBonnet(), walk: probe.walk(), crossing: probe.doubleCurve() };
});
const walkCurvatures = walk.map(({ u }) => bottleCurvature(u, 3 * Math.PI / 2).K);
const neck = walkCurvatures.indexOf(Math.min(...walkCurvatures));
const bottle = await state();
check('finite differences find the negative-curvature neck at the displayed walker stop',
  bottle.duel.step === neck && walkCurvatures[neck] < 0 &&
  near(bottle.duel.K, walkCurvatures[neck], 1e-4), JSON.stringify({ neck, expected: walkCurvatures[neck], actual: bottle.duel }));
const totalCurvature = integrateBottle();
check('independent Gauss-Bonnet quadrature gives |∫ K dA| < 1e-4',
  Math.abs(totalCurvature) < 1e-4 && near(gb.total, totalCurvature, 1e-4) &&
  gb.kNeg < 0 && gb.kPos > 0 && gb.negShare > 0 && gb.negShare < 1,
  JSON.stringify({ totalCurvature, gb }));
const residuals = crossing.pts.map(({ u1, v1, u2, v2 }) => {
  const a = bottlePoint(u1, v1);
  const b = bottlePoint(u2, v2);
  return Math.hypot(...a.map((x, i) => x - b[i]));
});
check('the double curve joins distinct parameter points with residual < 1e-5',
  residuals.length >= 72 && Math.max(...residuals) < 1e-5 && crossing.res < 1e-5 &&
  crossing.pts.every(({ u1, u2 }) => Math.abs(u1 - u2) > 0.1), String(Math.max(...residuals)));
for (const side of ['bottle', 'rp', 'both']) {
  await click(`#sideChips [data-side="${side}"]`);
  const live = await state();
  const labels = await page.locator('#stage .tag:visible').allTextContents();
  check(`the ${side === 'rp' ? 'RP²' : side} side chip changes the selected view`,
    live.duel.side === side && same(await pressed('sideChips', 'side'), [side]) &&
    labels.includes('double curve') === (side !== 'rp') &&
    labels.includes('ℝP² · K = +1') === (side !== 'bottle'), JSON.stringify(labels));
}
await choose('side', 'rp');
// A tangent two-plane on the unit S³ has sectional curvature det(II)/det(I) = 1.
// Antipodal identification preserves the forms' determinant ratio. On the S² slice,
// equality of projective rays requires equality up to sign within the same slice.
const tangent = [[1n, -1n, 0n, 0n], [1n, 1n, -2n, 0n]];
const form = tangent.map((u) => tangent.map((v) => dot(u, v)));
const opposite = form.map((row) => row.map((x) => -x));
const slicePoints = [[0n, 1n, 2n, 3n], [0n, 2n, 3n, 1n], [0n, -1n, -2n, -3n]];
const sameRay = (u, v) => u.every((x, i) => x * v[1] === v[i] * u[1]);
check('the projective side shows the antipodal RP3 quotient, curvature +1 and zero slice self-intersections',
  (await state()).duel.side === 'rp' && determinant(form) > 0n && determinant(form) === determinant(opposite) &&
  sameRay(slicePoints[0], slicePoints[2]) && !sameRay(slicePoints[0], slicePoints[1]) &&
  /ℝP² ⊂ ℝP³ = S³\/\{±1\} · K ≡ \+1 · 0 self-intersections/.test(await page.locator('#roDuel').textContent()));

const octant = [[1n, 0n, 0n], [0n, 1n, 0n], [0n, 0n, 1n]];
// Rows are barycentric coordinates of the three corners at a base-four address digit.
const children = [
  [[1n, 1n, 0n], [0n, 1n, 1n], [1n, 0n, 1n]],
  [[1n, 0n, 0n], [1n, 1n, 0n], [1n, 0n, 1n]],
  [[0n, 1n, 0n], [0n, 1n, 1n], [1n, 1n, 0n]],
  [[0n, 0n, 1n], [1n, 0n, 1n], [0n, 1n, 1n]]
];
const product = (left, right) => left.map((row) => right[0].map((_, j) => dot(row, right.map((r) => r[j]))));
const template = Array.from({ length: 64 }, (_, leaf) =>
  [...leaf.toString(4).padStart(3, '0')].reduce((frame, digit) => product(children[digit], frame), octant));
const expectedLeaves = [template];
for (const [g, index] of [24, 0].entries()) {
  const host = expectedLeaves[g][index];
  const flip = [host[1], host[0], host[2]];
  expectedLeaves.push(template.map((leaf) => product(leaf, flip)));
}
const stringLeaf = (leaf) => leaf.map((vertex) => vertex.map(String));
const ledger = await page.evaluate(() => window.CONVEX64_DEBUG.generations());
const classes = [
  [['1', 27], ['2', 27], ['4', 9], ['8', 1]],
  [['-2', 27], ['-4', 27], ['-8', 9], ['-16', 1]],
  [['16', 27], ['32', 27], ['64', 9], ['128', 1]]
];
for (const [g, leaves] of expectedLeaves.entries()) {
  const dets = leaves.map(determinant);
  const grams = leaves.map(normalizedGram);
  const counts = classes[g].map(([key]) => [key, dets.filter((d) => d === BigInt(key)).length]);
  const polarity = g === 1 ? -1 : 1;
  check(`Gen ${g} agrees leaf by leaf with independent BigInt transport and all 64 Gram determinants are positive`,
    same(ledger[g].leaves, leaves.map(stringLeaf)) &&
    same(ledger[g].dets, dets.map(String)) && same(ledger[g].grams, grams) &&
    same(ledger[g].counts, classes[g]) && same(counts, classes[g]) &&
    dets.every((d) => d * BigInt(polarity) > 0n) && grams.every(([n]) => BigInt(n) > 0n) &&
    ledger[g].positive && ledger[g].polarity === polarity &&
    ledger[g].detU === (g ? String(-determinant(expectedLeaves[g - 1][[24, 0][g - 1]])) : '1'),
    JSON.stringify(ledger[g].counts));
  if (g === 0) {
    const vertices = new Set(leaves.flat().map(String));
    const species = new Set(grams.map(fraction));
    check('Gen 0 has 45 primitive vertices and 15 Gram species', vertices.size === 45 && species.size === 15 &&
      leaves.flat().every((v) => v.reduce(gcd, 0n) === 1n) &&
      ledger[g].vertices === 45 && ledger[g].primitive && ledger[g].species === 15);
  }
}
await selectCard(klein);
await choose('gen', 0);
const target = (await state()).klein;
check('Gen 0 leaf #24 is ((3,2,1),(4,2,1),(3,2,0)) with Gram determinant 2/1911',
  target.sel[0] === 24 && same(target.leaf, [['3', '2', '1'], ['4', '2', '1'], ['3', '2', '0']]) &&
  fraction(target.gram) === '2/1911');
await choose('gen', 1);
const first = (await state()).klein;
check('Gen 1 leaf #0 has Gram determinant 128/493433985 and the flipped orientation',
  first.gen === 1 && first.sel[1] === 0 && fraction(first.gram) === '128/493433985' && BigInt(first.det) < 0n &&
  (await page.locator('#roKlein').textContent()).includes('128/493433985'));
const withoutFrame = ({ frame, ...data }) => data;
const intrinsic = await page.evaluate(() => window.CONVEX64_DEBUG.leafTarget(0));
await choose('frame', 'ambient');
const ambient = (await state()).klein;
const ambientPoint = await page.evaluate(() => window.CONVEX64_DEBUG.leafTarget(0));
check('Ambient changes the plotted leaf placement while preserving the exact ledger',
  first.frame === 'intrinsic' && ambient.frame === 'ambient' && same(withoutFrame(first), withoutFrame(ambient)) &&
  Math.hypot(intrinsic.x - ambientPoint.x, intrinsic.y - ambientPoint.y) > 1);
await choose('frame', 'intrinsic');
check('Intrinsic restores the original frame and ledger', same(first, (await state()).klein));
for (const [step, leaf] of [[-1, 63], [1, 0]]) {
  await click(`[data-patch-step="${step}"]`);
  check(`leaf step ${step} wraps to #${leaf}`, (await state()).klein.sel[1] === leaf &&
    (await page.locator('#patchOut').textContent()) === `#${leaf}`);
}
await click('#drillBtn');
check('drilling advances from Gen 1 and parks at Gen 2', await until(page, () => {
  const { klein, playing } = window.CONVEX64_DEBUG.state;
  return klein.gen === 2 && klein.f === 0 && !playing;
}));

// An integer-depth subdivision of the octant also enumerates the squared norms from scratch.
const bench = await page.evaluate(() => window.CONVEX64_DEBUG.bench());
const vertexCounts = [3, 6, 15, 45, 153];
let faces = [octant];
for (const [L, count] of vertexCounts.entries()) {
  const vertices = [...new Map(faces.flat().map((v) => [String(v), v])).values()];
  const norms = vertices.map((v) => dot(v, v));
  const largest = norms.reduce((a, b) => a > b ? a : b);
  const primes = [];
  for (let p = 2n; p <= largest; p++) {
    if (primes.some((q) => p % q === 0n)) continue;
    // Keep all primes in the sieve, whether or not they divide a norm.
    primes.push(p);
  }
  const factors = primes.filter((p) => norms.some((n) => n % p === 0n)).map(String);
  const actual = bench.primes[L];
  check(`depth ${L} prime ledger agrees with ${count} enumerated vertices and their squared norms`,
    actual.L === L && actual.leaves === 4 ** L && actual.vertices === count && vertices.length === count &&
    actual.primitive && vertices.every((v) => v.reduce(gcd, 0n) === 1n) &&
    same(actual.primes, factors), JSON.stringify(actual));
  if (L < vertexCounts.length - 1) faces = faces.flatMap((face) => children.map((child) => product(child, face)));
}
check('L = 3 contains precisely primes 2 through 13 and L = 4 skips 31, 37 and 47',
  bench.primes.length === 5 && same(bench.primes[3].primes, ['2', '3', '5', '7', '11', '13']) &&
  same(['2', '3', '5', '7', '11', '13', '17', '19', '23', '29', '31', '37', '41', '43', '47', '53']
    .filter((prime) => !bench.primes[4].primes.includes(prime)), ['31', '37', '47']));

const ringKeys = ['axiom', 'jet', 'primes', 'gates', 'taiji', 'clock', 'auric'];
const ringTokens = [
  ['Vol = 1/8', 'detGram3 = 1'], ['2⁻³ = 1/8', 'η³ = 0', '⟨1/2, −1/2, 1/4⟩'],
  ['4p − λ² = 496/25 > 0', 'Re ρ = 1/2'], ['4³ = 64', '8L × 8R = 64'],
  ['Tr(M) = 8', 'det(M) = 1', 'M² − 8M + I = 0'], ['16/25 + 9/25 = 1'],
  ['κ* = 1 − κ* = 1/2', 'Q = diag(−4/7, −4/7, 8/7)']
];
const matrix = [[7n, 6n], [1n, 1n]];
const square = product(matrix, matrix);
const jetNumerators = [2n, -2n, 1n];
const jetDenominator = [2n, 2n, 1n];
const jetProduct = jetNumerators.map((_, k) =>
  jetNumerators.slice(0, k + 1).reduce((sum, n, j) => sum + n * jetDenominator[k - j], 0n));
check('wheel arithmetic satisfies the jet inverse, Cayley-Hamilton and complementary spreads',
  same(jetProduct.map(String), ['4', '0', '0']) &&
  same(bench.jet.kappa1, jetNumerators.map((n) => fraction(rational(n, 4n)).replace('-', '−'))) &&
  same(bench.jet.cube, ['0', '0', '0']) && determinant(matrix) === 1n &&
  square.every((row, i) => row.every((x, j) => x - 8n * matrix[i][j] + (i === j ? 1n : 0n) === 0n)) &&
  bench.circle.kappa === fraction(rational(4n ** 2n, 25n)) &&
  bench.circle.spread === fraction(rational(3n ** 2n, 25n)) &&
  Math.abs(Math.cos(bench.dottie) - bench.dottie) < 1e-12);

function traceRecurrence(seed0, seed1) {
  const values = [seed0, seed1];
  while (values.length < 7) {
    const [previous, current] = values.slice(-2);
    values.push(-6n * current - 25n * previous);
  }
  return values.slice(1);
}

// The companion matrix has characteristic polynomial x² + 6x + 25.
const companion = [[0n, -25n], [1n, -6n]];
let power = [[1n, 0n], [0n, 1n]];
const traces = Array.from({ length: 6 }, () => {
  power = product(power, companion);
  return power[0][0] + power[1][1];
});
const traceEvidence = await page.locator('#basis .lean:has([data-lean-gid$=".lps_hecke_traces"]) .en')
  .allTextContents();
const representatives = traceRecurrence(1n, -1n).map((n, i) =>
  fraction(rational(n, 5n ** BigInt(i + 1))).replace('-', '−'));
check('Ring 3 trace recurrence agrees with six direct powers and the displayed representative uses its own seeds',
  same(traces.map(String), ['-6', '-14', '234', '-1054', '474', '23506']) &&
  same(traces.map(String), traceRecurrence(2n, -6n).map(String)) &&
  same(traceEvidence.join(' ').match(/−?\d+\/\d+/g), representatives));

// Four Gauss-Legendre latitudes integrate the degree-six moments, and the 16 azimuths integrate the Fourier modes.
function shellQuadrupoles() {
  const inner = Math.sqrt((3 - 2 * Math.sqrt(6 / 5)) / 7);
  const outer = Math.sqrt((3 + 2 * Math.sqrt(6 / 5)) / 7);
  const weights = [(18 + Math.sqrt(30)) / 36, (18 - Math.sqrt(30)) / 36];
  const norms = Array(5).fill(0);
  const moments = Array.from({ length: 5 }, () => [0, 0, 0]);
  for (const [z, weight] of [[-outer, weights[1]], [-inner, weights[0]], [inner, weights[0]], [outer, weights[1]]]) {
    for (let k = 0; k < 16; k++) {
      const phi = k * Math.PI / 8;
      const r = Math.sqrt(1 - z ** 2);
      const x = r * Math.cos(phi);
      const y = r * Math.sin(phi);
      const orbitals = [x * y, y * z, z * x, 3 * z ** 2 - 1, x ** 2 - y ** 2];
      orbitals.forEach((value, i) => {
        const density = weight * value ** 2;
        norms[i] += density;
        [x, y, z].forEach((axis, j) => moments[i][j] += density * (3 * axis ** 2 - 1));
      });
    }
  }
  const occupied = (count) => [0, 1, 2].map((axis) =>
    2 * moments.slice(0, count).reduce((sum, row, i) => sum + row[axis] / norms[i], 0));
  return { deleted: occupied(4), closed: occupied(5) };
}

const quadrupoles = shellQuadrupoles();
check('Ring 7 spherical quadrature recovers the deleted 5d⁸ quadrupole and the closed-shell zero',
  quadrupoles.deleted.every((x, i) => near(x, [-4 / 7, -4 / 7, 8 / 7][i], 1e-12)) &&
  quadrupoles.closed.every((x) => near(x, 0, 1e-12)) &&
  same(bench.quad.deleted, ['−4/7', '−4/7', '8/7']) &&
  same(bench.quad.closed, ['0', '0', '0']) && bench.quad.trace === '0', JSON.stringify(quadrupoles));
for (const [i, key] of ringKeys.entries()) {
  await choose('ring', i);
  const active = (await state()).wheel;
  const output = await page.locator('#roWheel').textContent();
  check(`wheel ring ${i + 1} (${key}) displays its invariants and frozen anchors`,
    active.ring === i + 1 && active.key === key && ringTokens[i].every((token) => output.includes(token)) &&
    active.anchors.length > 0 && active.anchors.every((a) => badges.some(({ gid }) => gid.endsWith('.' + a))), output);
}

const handle = page.locator('#stageHandle');
for (const [id, scene, target] of [
  [curv, 'curv', 2], [hecke, 'hecke', 3], [duel, 'duel', 5], [klein, 'klein', 14], [wheel, 'wheel', 2]
]) {
  await selectCard(id);
  await handle.scrollIntoViewIfNeeded();
  await settle(page);
  const start = await handle.boundingBox();
  const end = await page.evaluate(({ scene, target }) => {
    const probe = window.CONVEX64_DEBUG;
    return scene === 'klein' ? probe.leafTarget(target) : probe.dragTarget(target);
  }, { scene, target });
  const position = (live) => scene === 'klein' ? live.klein.sel[live.klein.gen] : live.t;
  await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 5 });
  const landed = await state();
  check(`${scene} stage handle drag reaches ${target}`,
    landed.scene === scene && position(landed) === target && !landed.playing, JSON.stringify({ target, actual: position(landed) }));
  if (scene === 'wheel') {
    const samples = [];
    for (const [dx, dy] of [[1, 0], [0, -1], [-1, 1], [0, 0]]) {
      await page.mouse.move(end.x + dx, end.y + dy);
      await settle(page);
      const live = await state();
      samples.push([live.t, live.wheel.ring, live.playing]);
    }
    check('wheel stays on the captured ring through pointer jitter', samples.every((sample) =>
      same(sample, [target, target + 1, false])), JSON.stringify(samples));
  }
  await page.mouse.up();
  await settle(page);
  check(`${scene} releasing the stage handle leaves it at ${target}`, position(await state()) === target);
  const endStop = scene === 'klein' ? 63 : landed.max;
  for (const [key, expected] of [['ArrowRight', target + 1], ['ArrowLeft', target], ['Home', 0], ['End', endStop]]) {
    await handle.press(key);
    await settle(page);
    check(`${scene} stage handle ${key} reaches ${expected}`, position(await state()) === expected);
  }
}

await selectCard(klein);
await choose('gen', 0);
const views = [];
for (const view of ['panorama', 'side', 'above']) {
  await click(`#camChips [data-cam="${view}"]`);
  const live = await state();
  check(`camera chip ${view} selects its view`, live.cam === view && same(await pressed('camChips', 'cam'), [view]));
  views.push([live.camera.yaw, live.camera.pitch]);
}
check('the three camera chips produce distinct orientations', new Set(views.map(String)).size === 3, JSON.stringify(views));
const leaf = await page.evaluate(() => window.CONVEX64_DEBUG.leafTarget(0));
await page.mouse.click(leaf.x, leaf.y);
await settle(page);
check('clicking the projected centre of dome leaf #0 selects it',
  (await state()).klein.sel[0] === 0 && (await page.locator('#patchOut').textContent()) === '#0');

const motion = await T.open(BOOK, ID, '?lang=en', { locale: 'en-US' });
await settle(motion);
for (const [station, left, right] of [[1, -1 / 4, 0], [2, 0, 1 / 4], [3, 1 / 4, 1 / 2], [4, 1 / 2, 1]]) {
  await click(`[data-stop="${station}"]`, motion);
  if (station === 2) {
    const { curv: flat } = await state(motion);
    check('the zero Gram stop has a real coplanar frame and det U = 0',
      flat.c === 0 && flat.detU === '0' && flat.frameGram === 0);
  }
  await motion.locator('#stage').press('Space');
  const sample = await motion.waitForFunction((stop) => {
    const live = window.CONVEX64_DEBUG.state;
    return live.t > stop + 0.25 && live.t < stop + 0.8 ? live : false;
  }, station);
  const live = await sample.jsonValue();
  await sample.dispose();
  const expected = left + (right - left) * (live.t - station);
  check(`Gram transition ${station} → ${station + 1} preserves the frame invariant`, live.playing &&
    near(live.curv.c, expected, 1e-12) &&
    (expected < 0 ? live.curv.frameGram === null : live.curv.frameGram > 0 && near(live.curv.frameGram, expected, 1e-12)),
    JSON.stringify(live.curv));
}
await motion.context().close();

async function snapshot(p, scene) {
  const { lens, hud, ...experiment } = await state(p);
  const readout = await p.locator(`#ro${scene[0].toUpperCase()}${scene.slice(1)}`).textContent();
  return { lens, hud, experiment, readout, key: await p.locator('#roKey').textContent() };
}

const embed = await T.open(BOOK, ID, '?embed=1&lang=en', {
  viewport: { width: 740, height: 620 }, locale: 'en-US', reducedMotion: 'reduce'
});
for (const [p, name, on, off] of [[page, 'desktop', '#lens', '#lens'], [embed, 'embed', '#lensMirror', '#lens']]) {
  for (const [i, id] of entry.presets.entries()) {
    await selectCard(id, p);
    const scene = scenes[i];
    const before = await snapshot(p, scene);
    await click(on, p);
    const after = await snapshot(p, scene);
    const switches = () => p.locator('#lens, #lensMirror').evaluateAll((buttons) => buttons.map((b) => b.getAttribute('aria-pressed')));
    const pressed = await switches();
    await click(off, p);
    const reset = await snapshot(p, scene);
    check(`${name} ${scene}: both lenses preserve the experiment and numeric readouts`,
      before.lens === 0 && after.lens === 1 && after.hud.big !== before.hud.big &&
      same(after.experiment, before.experiment) && after.readout === before.readout && after.key === before.key &&
      same(reset, before) && same(pressed, ['true', 'true']) && same(await switches(), ['false', 'false']));
    const leftovers = await cjkLeftovers(p);
    const languageSwitch = await p.locator('[data-lang-set="zh"] .en').textContent();
    check(`${name} ${scene}: English has no CJK or fullwidth punctuation`,
      leftovers.length === 0 && languageSwitch === 'ZH', leftovers.join(' | '));
    check(`${name} ${scene}: rendered English uses no combining tilde or macron`,
      !/[\u0303\u0304]/u.test(await p.locator('body').innerText()));
  }
}
await embed.context().close();
await page.context().close();

const stillStations = [5, 2, neck, 2, 6];
const stillTokens = ['detGram3 = 1', '496/25', 'K = +1', 'Gen 2', '−4/7'];
// The wheel leaves open space between its seven miniatures. The solid surfaces occupy more of the frame.
const minSolidShare = [0.12, 0.10, 0.11, 0.12, 0.02];
for (const lang of ['zh', 'en']) {
  for (const [i, id] of entry.presets.entries()) {
    const still = await openStill(T, BOOK, ID, id, lang);
    const m = await state(still);
    const px = await solidPixels(still);
    const text = await still.locator('#hudBig, #hudSub, #legend').allTextContents();
    const leftovers = lang === 'en' ? await cjkLeftovers(still) : [];
    check(`print still ${lang}/${scenes[i]} shows the declared frame and its result`,
      m.scene === scenes[i] && m.preset === id && m.t === stillStations[i] && !m.playing &&
      text.join(' ').includes(stillTokens[i]) && px.share >= minSolidShare[i] &&
      await still.locator('#lensMirror').isHidden() && leftovers.length === 0, JSON.stringify({ t: m.t, text, share: px.share, leftovers }));
    check(`print still ${lang}/${scenes[i]} uses no combining tilde or macron`,
      !/[\u0303\u0304]/u.test(await still.locator('body').innerText()));
    await still.context().close();
  }
}
check('zero quality warnings', T.warnings.length === 0, JSON.stringify(T.warnings));
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
