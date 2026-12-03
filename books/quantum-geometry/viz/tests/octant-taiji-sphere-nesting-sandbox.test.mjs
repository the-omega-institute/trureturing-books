import { isDeepStrictEqual as same } from 'node:util';
import { openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'octant-taiji-sphere-nesting-sandbox';
const CARDS = [
  ['three-cuts-to-one-eighth-octant', 'cuts', 3, 'roCuts', '9/169 + 16/169 + 144/169 = 1'],
  ['octant-extremality-holonomy-and-triality', 'atom', 3, 'roAtom', 'v = +e₃'],
  ['eight-octant-assembly-and-taiji-seam', 'assembly', 4, 'roSeam', 'λ = 1 · 3 + 3 · 6'],
  ['fisheye-core-ring-and-inner-spheres-slice', 'eye', 3, 'roEye', 'h = 0 · r = 1/2'],
  ['dyadic-quadtree-octree-self-similar-nesting', 'nest', 1, 'roNest', 'L = 1 · 4 · Σ ≈ 0.250000']
];
const OMEGA = 'D5/S3/Quantum/AURICOmega/';
const LEAN = [
  OMEGA + 'OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter',
  OMEGA + 'OmegaMatrixAndFractran.hurwitz_core_unit',
  OMEGA + 'OmegaJetCalculus.kappa_jet_one',
  OMEGA + 'OmegaSimplicialExactness.sum_d0_loop',
  OMEGA + 'OmegaSimplicialExactness.d2_eq_zero_iff',
  OMEGA + 'OmegaMatrixAndFractran.fractran_stable',
  'D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities',
  OMEGA + 'OmegaBargmannHaarHecke.detGram3_nonneg',
  OMEGA + 'OmegaComposeAndWitnesses.g120_spin_six_beat_orbit',
  OMEGA + 'OmegaTernionHeap.triad_left_absorption',
  OMEGA + 'OmegaTernionHeap.triad_right_absorption',
  OMEGA + 'OmegaChebyshevHecke.full_orbital_quadrupole',
  OMEGA + 'OmegaChebyshevHecke.orbital_quadrupole',
  OMEGA + 'OmegaSphericalHaarMidpoint.haar_evenChar_expectation',
  OMEGA + 'QuaternionRayKernel.rayKernel_eq_hopf',
  OMEGA + 'OmegaCircleClosure.kappa_add_spread_eq_one'
];

const close = (a, b) => Math.abs(a - b) < 1e-12;
const nearVector = (a, b) => a.length === b.length && a.every((x, i) => close(x, b[i]));
const number = (value) => {
  const [p, q = '1'] = value.replaceAll('−', '-').split('/');
  return Number(p) / Number(q);
};
const add = (a, b) => a.map((x, i) => x + b[i]);
const scale = (v, k) => v.map((x) => x * k);
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
const cross = (a, b) => a.map((_, i) => a[(i + 1) % 3] * b[(i + 2) % 3] - a[(i + 2) % 3] * b[(i + 1) % 3]);
const unit = (v) => scale(v, 1 / Math.hypot(...v));
const det = ([a, b, c]) => dot(a, cross(b, c));
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const signs = [1, -1].flatMap((x) => [1, -1].flatMap((y) => [1, -1].map((z) => [x, y, z])));

function rotate(v, axis, angle) {
  const c = Math.cos(angle);
  return add(add(scale(v, c), scale(cross(axis, v), Math.sin(angle))), scale(axis, dot(axis, v) * (1 - c)));
}

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });
const lab = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
const state = (page) => page.evaluate(() => window.OCTANT_TAIJI_DEBUG.state());
const readout = (id) => lab.locator(`#${id}`).textContent();
const click = async (selector) => {
  await lab.locator(selector).click();
  await settle(lab);
  return state(lab);
};
const bench = await lab.evaluate(() => window.OCTANT_TAIJI_DEBUG.benchmarks());

const evidence = await lab.locator('#basis .lean:has([data-lean-gid])').evaluateAll((boxes) => boxes.map((box) => ({
  gids: [...box.querySelectorAll('[data-lean-gid]')].map((link) => link.dataset.leanGid),
  axiomFree: Boolean(box.querySelector('.af'))
})));
check('the evidence panel has exactly 16 ordered Lean boxes, with the first six axiom-free',
  same(evidence, LEAN.map((gid, i) => ({ gids: [gid], axiomFree: i < 6 }))), JSON.stringify(evidence));

const ray = [3, 4, 12];
const kappas = ray.map((x) => x ** 2 / dot(ray, ray));
for (let k = 0; k <= 3; k++) {
  const { cuts } = await click(`[data-cut="${k}"]`);
  const kept = signs.filter((sign) => sign.slice(0, k).every((s) => s > 0));
  const share = kept.length / signs.length;
  const names = kept.map((sign) => sign.map((s) => s > 0 ? '+' : '−').join(''));
  check(`cut ${k} keeps ${kept.length} signs and share ${share} with the same three squared projections`,
    cuts.k === k && same(cuts.alive, names) && cuts.exact.copies === 2 ** (3 - k)
    && cuts.exact.copies === kept.length && cuts.share === share && number(cuts.exact.share) === share
    && same(cuts.kappa, ['9/169', '16/169', '144/169']) && nearVector(cuts.kappa.map(number), kappas)
    && close(kappas.reduce((sum, kappa) => sum + kappa, 0), 1)
    && (await readout('roCuts')).includes(`· ${cuts.exact.share} · ${cuts.kappa.join(' + ')} = 1`), JSON.stringify(cuts));
}

// A rigid quarter turn about the great circle's normal transports its tangent vectors.
const loop = [...axes, axes[0]];
const transported = [axes[1]];
const names = ['+e₂', '−e₁', '−e₁', '+e₃'];
for (let k = 0; k < loop.length; k++) {
  if (k) transported.push(rotate(transported.at(-1), cross(loop[k - 1], loop[k]), Math.PI / 2));
  const { atom } = await click(`[data-leg="${k}"]`);
  check(`transport leg ${k} carries the tangent to ${names[k]}`,
    atom.k === k && atom.vectorName === names[k] && nearVector(atom.point, loop[k])
    && nearVector(atom.vector, transported[k]) && close(dot(atom.point, atom.vector), 0)
    && (await readout('roAtom')).includes(`v = ${names[k]}`), JSON.stringify(atom));
}
const holonomy = Math.atan2(dot(loop[0], cross(transported[0], transported.at(-1))),
  dot(transported[0], transported.at(-1))) * 180 / Math.PI;
check('the oriented transport loop has +90° holonomy', close(holonomy, 90)
  && close(bench.holonomyDeg, holonomy) && same(bench.transport, names), JSON.stringify(bench.transport));

const diagonal = [1, 1, 1];
const halfAngle = Math.atan2(Math.hypot(...diagonal), 1);
const turnedAxes = axes.map((axis) => rotate(axis, unit(diagonal), 2 * halfAngle));
const axisCycle = axes.every((axis) => nearVector(rotate(axis, unit(diagonal), 6 * halfAngle), axis));
const spinors = Array.from({ length: 7 }, (_, beat) =>
  [Math.cos(beat * halfAngle), ...scale(unit(diagonal), Math.sin(beat * halfAngle))]);
check('r = [1:1:1:1] cycles the axes in three beats and restores +1 on beat six',
  turnedAxes.every((axis, i) => nearVector(axis, axes[(i + 1) % 3])) && axisCycle
  && nearVector(spinors[3], [-1, 0, 0, 0]) && nearVector(spinors[6], [1, 0, 0, 0])
  && spinors.slice(1, 6).every((spinor) => !nearVector(spinor, spinors[0]))
  && same(bench.rotImages, ['+e₂', '+e₃', '+e₁']) && bench.beats === spinors.length - 1
  && nearVector(bench.kSpin.map(number), spinors.map(([real]) => (1 + real) / 2)), JSON.stringify(bench.kSpin));

const yang = new Set(['−++', '+++', '++−', '+−−']);
const incidences = new Map();
for (const sign of signs) {
  const vertices = sign.map((s, i) => (s > 0 ? '+' : '−') + 'xyz'[i]);
  if (sign.reduce((product, s) => product * s, 1) < 0) [vertices[1], vertices[2]] = [vertices[2], vertices[1]];
  const side = yang.has(sign.map((s) => s > 0 ? '+' : '−').join('')) ? 0 : 1;
  for (const [i, from] of vertices.entries()) {
    const to = vertices[(i + 1) % 3];
    const key = [from, to].sort().join(',');
    if (!incidences.has(key)) incidences.set(key, [[], []]);
    incidences.get(key)[side].push(from < to ? 1 : -1);
  }
}
const edges = [...incidences.values()];
const inner = [0, 1].map((side) => edges.filter((edge) => edge[side].length === 2
  && edge[side][0] + edge[side][1] === 0).length);
const seam = edges.filter(([a, b]) => a.length === 1 && b.length === 1 && a[0] + b[0] === 0);
const { assembly } = await click('[data-lam="4"]');
const vertices = new Set([...incidences.keys()].flatMap((key) => key.split(',')));
const euler = vertices.size - edges.length + signs.length;
check('eight oriented octants cancel three inner edges in each half and match six seam arcs',
  signs.length === 8 && euler === 2 && bench.euler === euler && same(inner, [3, 3]) && seam.length === 6
  && inner[0] + inner[1] + seam.length === edges.length && bench.allZero && bench.anti
  && assembly.lambda === 1 && number(assembly.exact) === 1 && assembly.gap === 0
  && same(assembly.inner, inner) && assembly.seamArcs === seam.length
  && (await readout('roSeam')).includes(`· ${inner.join(' + ')} · ${seam.length} ·`), JSON.stringify(assembly));

for (const [station, height] of [1 / 2, 2 / 5, 3 / 10, 0].entries()) {
  const { eye } = await click(`[data-hs="${station}"]`);
  const radius = Math.sqrt((1 / 2 - height) * (1 / 2 + height));
  const piercings = [[radius, 0, height], [-radius, 0, height]];
  const exactRadius = ['0', '3/10', '2/5', '1/2'][station];
  const eyeCenters = [1 / 2, -1 / 2];
  // The inner point of each eye section is radius r from its center in z = h.
  const innerPoints = eyeCenters.map((center, i) => [center + (i ? radius : -radius), 0, height]);
  const corners = radius > 0 && radius < 1 / 2 ? 4 : 0;
  check(`at h = ${height}, Γ_eye and both eye-ball sections give r = ${exactRadius}`,
    eye.k === station && close(eye.h, height) && close(eye.r, radius) && eye.exact.r === exactRadius
    && nearVector([eye.exact.h, eye.exact.r, eye.exact.gapEyes, eye.exact.toCentre, eye.exact.yang].map(number),
      [height, radius, innerPoints[0][0] - innerPoints[1][0], innerPoints[0][0], 1 / 2])
    && eye.pierce.length === piercings.length && eye.pierce.every(([x, y, z], i) => y === 0
      && close(x * x + z * z, 1 / 4) && nearVector([x, y, z], piercings[i]))
    && eye.corners === corners && (await readout('roEye')).includes(`r = ${exactRadius}`), JSON.stringify(eye));
}

function primitiveRayChildren([a, b, c]) {
  function edgeRay(u, v) {
    const sum = add(u, v);
    const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
    // Each new ray is the sum of its endpoints' primitive integer representatives.
    return scale(sum, 1 / sum.reduce(gcd));
  }
  const ab = edgeRay(a, b);
  const bc = edgeRay(b, c);
  const ca = edgeRay(c, a);
  return [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]];
}

function excess([a, b, c]) {
  // The three tangent-plane angles add to π plus the spherical excess.
  const corners = [[a, b, c], [b, c, a], [c, a, b]].map(([vertex, u, v]) => {
    const m = unit(add(u, scale(vertex, -dot(vertex, u))));
    const n = unit(add(v, scale(vertex, -dot(vertex, v))));
    return Math.atan2(Math.hypot(...cross(m, n)), dot(m, n));
  });
  return (corners.reduce((sum, angle) => sum + angle, 0) - Math.PI) / (2 * Math.PI);
}

const epsilon = 1 / 8;
const haltLevel = Math.log2(1 / epsilon);
const program = [3 ** haltLevel];
while (program.at(-1) % 3 === 0) program.push(program.at(-1) * 2 / 3);
check('the nesting radius reaches εself at L = 3 and the depth program halts',
  haltLevel === 3 && program.length - 1 === haltLevel && bench.halt.halted
  && bench.halt.haltsAt === program.at(-1) && same(bench.halt.states, program) && number(bench.eps) === epsilon,
  JSON.stringify(bench.halt));

for (const [mode, branching] of [['quad', 4], ['spindle', 2], ['octree', 8]]) {
  await click(`[data-mode="${mode}"]`);
  let triangles = [axes];
  for (let depth = 0; depth <= haltLevel; depth++) {
    const { nest, max } = await click(`[data-depth="${depth}"]`);
    const count = branching ** depth;
    const shrink = 2 ** -depth;
    const entry = bench[mode][depth];
    let conserved;
    if (mode === 'quad') {
      const normalized = triangles.map((triangle) => triangle.map(unit));
      const grams = normalized.map((triangle) => det(triangle) ** 2);
      const total = normalized.reduce((sum, triangle) => sum + excess(triangle), 0);
      conserved = triangles.length === count && close(total, 1 / 4) && close(entry.total, total)
        && close(number(entry.gmin), Math.min(...grams)) && close(number(entry.gmax), Math.max(...grams))
        && close(number(entry.gsum), grams.reduce((sum, gram) => sum + gram, 0));
      if (depth === 0) conserved &&= close(grams[0], 1) && bench.gramE === '1';
      if (depth === 1) conserved &&= nearVector(grams, [1 / 4, 1 / 4, 1 / 4, 1 / 2])
        && nearVector([...bench.split.corners, bench.split.central].map(number), grams);
      triangles = triangles.flatMap(primitiveRayChildren);
    } else if (mode === 'spindle') {
      conserved = count * shrink === 1 && number(entry.span) === shrink && number(entry.total) === count * shrink
        && number(entry.vol) === count * shrink ** 3;
    } else {
      conserved = count * shrink ** 3 === 1 && number(entry.radius) === shrink
        && number(entry.total) === count * shrink ** 3 && number(entry.surface) === count * shrink ** 2;
    }
    check(`${mode} nesting at L = ${depth} has ${count} cells and preserves its assigned measure`,
      nest.mode === mode && nest.depth === depth && nest.count === count && max === haltLevel
      && bench[mode].length === haltLevel + 1 && entry.count === count && conserved
      && (await readout('roNest')).includes(`L = ${depth} · ${count} ·`), JSON.stringify({ nest, entry }));
  }
  const capped = await lab.evaluate(() => window.OCTANT_TAIJI_DEBUG.setStation(4));
  check(`${mode} cannot advance to L = 4`, capped.nest.depth === haltLevel && !capped.playing);
}
for (const [lang, caption, modeName, odd, even] of [
  ['en', '4L integer-ray quadtree', 'integer-ray quadtree', 'an odd number of central-child steps', 'an even number of central-child steps'],
  ['zh', '4L 整数射线四分', '整数射线四分', '选了奇数次中心胞', '选了偶数次中心胞']
]) {
  await click(`[data-lang-set="${lang}"]`);
  await click('[data-mode="quad"]');
  const { nest } = await click('[data-depth="2"]');
  const button = lab.locator('[data-mode="quad"]');
  const captionText = await button.innerText();
  const reading = await readout('roNest');
  const stageLabel = await lab.locator('#stage').getAttribute('aria-label');
  const facetTags = lab.locator('#stage .tags .tag:not([hidden]):is(.c-cy, .c-vi)');
  check(`${lang} Card 5 names the active integer-ray split and describes level 2 colours by parity`,
    captionText === caption && (await button.getAttribute('aria-pressed')) === 'true'
    && nest.mode === 'quad' && nest.depth === 2 && nest.count === 16
    && reading === `${modeName} 4L · L = 2 · 16 · Σ ≈ 0.250000`
    && stageLabel.includes(odd) && stageLabel.includes(even) && (await facetTags.count()) === 0,
    JSON.stringify({ captionText, reading, nest, stageLabel }));
}
await lab.context().close();

for (const [preset, scene, station, id, expected] of CARDS) for (const lang of ['zh', 'en']) {
  const page = await openStill(T, BOOK, ID, preset, lang);
  const shot = await state(page);
  const reading = await page.locator(`#${id}`).textContent();
  check(`still ${lang} / ${scene} shows the exact parked reading`, shot.lang === lang && shot.preset === preset
    && shot.scene === scene && shot.t === station && !shot.playing && !shot[scene].moving
    && reading.includes(expected), JSON.stringify({ t: shot.t, reading }));
  await page.context().close();
}

check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
