import { isDeepStrictEqual as same } from 'node:util';
import { openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'taiji-klein-mobius-reflux-sandbox';
const CARDS = [
  ['five-euclidean-projections-unmasked', 'shadows', 4, 'roKey', 'S² ⊂ S² · κ(q, −q) = 1'],
  ['twin-mobius-sewing-taiji-klein-bottle', 'sewing', 4, 'roSew', 'n · n₀ = −1'],
  ['klein-throat-reflux-dissolving-nested-spheres', 'reflux', 4, 'roFlow', '81/130 = 81/130'],
  ['antipodal-octant-twist-and-720-spinor-loop', 'octant', 4, 'roOctant', 'θ = 360°'],
  ['lawson-s3-lift-zero-self-intersection', 'lift', 4, 'roLift', '→ 0']
];
const OMEGA = 'D5/S3/Quantum/AURICOmega/';
const LEAN = [
  OMEGA + 'OmegaSimplicialExactness.d1_d0',
  OMEGA + 'OmegaSimplicialExactness.d2_d1',
  OMEGA + 'OmegaSimplicialExactness.sum_d0_loop',
  OMEGA + 'OmegaSimplicialExactness.d2_eq_zero_iff',
  OMEGA + 'OmegaJetCalculus.kappa_jet_one',
  OMEGA + 'OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter',
  'D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section',
  'D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift',
  OMEGA + 'QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff',
  OMEGA + 'OmegaComposeAndWitnesses.g120_spin_six_beat_orbit',
  OMEGA + 'OmegaQuadraticAndSchur.sqrt_two_spinor',
  OMEGA + 'OmegaCircleClosure.cayley_antipodal_closure',
  OMEGA + 'ProjectiveOverlapScaling.kappa_scale',
  'D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry',
  'D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides',
  OMEGA + 'QuaternionRayKernel.rayKernel_eq_hopf',
  OMEGA + 'ProjectiveQuaternionModel.projectiveModel_featureRank_ten'
];

const close = (a, b, tolerance = 1e-12) => Math.abs(a - b) < tolerance;
const nearVector = (a, b, tolerance = 1e-12) => a.length === b.length && a.every((x, i) => close(x, b[i], tolerance));
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
const subtract = (a, b) => a.map((x, i) => x - b[i]);
const scale = (v, n) => v.map((x) => x * n);
const cross = (a, b) => a.map((_, i) => a[(i + 1) % 3] * b[(i + 2) % 3] - a[(i + 2) % 3] * b[(i + 1) % 3]);
const number = (value) => {
  const [p, q = '1'] = value.replaceAll('−', '-').split('/');
  return Number(p) / Number(q);
};
const conjugate = ([w, ...v]) => [w, ...scale(v, -1)];
const product = ([a, ...u], [b, ...v]) => [a * b - dot(u, v), ...cross(u, v).map((x, i) => x + a * v[i] + b * u[i])];
const fidelity = (a, b) => dot(a, b) ** 2 / (dot(a, a) * dot(b, b));

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });
const lab = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
const state = (page) => page.evaluate(() => window.TAIJI_KLEIN_DEBUG.state);
const readout = (id) => lab.locator(`#${id}`).textContent();
const click = async (selector) => {
  await lab.locator(selector).click();
  await settle(lab);
  return state(lab);
};
const bench = await lab.evaluate(() => window.TAIJI_KLEIN_DEBUG.benchmarks());

const evidence = await lab.locator('#basis .lean:has([data-lean-gid])').evaluateAll((boxes) => boxes.map((box) => ({
  gids: [...box.querySelectorAll('[data-lean-gid]')].map((link) => link.dataset.leanGid),
  axiomFree: Boolean(box.querySelector('.af'))
})));
check('the evidence panel has exactly 17 ordered Lean boxes, with the first six axiom-free',
  same(evidence, LEAN.map((gid, i) => ({ gids: [gid], axiomFree: i < 6 }))), JSON.stringify(evidence));

const point = [1, 2, 2, 4];
const opposite = scale(point, -1);
const representative = (q) => scale(q, 1 / q.find((x) => x !== 0));
const squaredOverlap = fidelity(point, opposite);
const signedOverlap = (1 + dot(point, opposite) / (Math.hypot(...point) * Math.hypot(...opposite))) / 2;
const shadows = [
  ['0D', [1, 2, 2, 3], 1], ['1D', [2, 3, 6, 7], 2], ['2D', [1, 4, 8, 9], 2],
  ['S²', [2, 6, 9, 11], 2], ['S² ⊂ S²', [6, 6, 7, 11], 4]
];
const steiner = ([x, y, z]) => [y * z, x * z, x * y];
for (const [station, [label, tuple, pieces]] of shadows.entries()) {
  const { shadows: shadow } = await click(`[data-shadow="${station}"]`);
  const direction = scale(tuple.slice(0, 3), 1 / tuple[3]);
  const image = steiner(direction);
  const read = await readout('roShadow');
  check(`shadow ${station} (${label}) preserves antipodal projective equivalence`,
    shadow.k === station && shadow.exact.label === label && shadow.exact.pieces === pieces
    && same(shadow.exact.point, tuple) && nearVector(shadow.p, direction) && close(dot(direction, direction), 1)
    && same(representative(point), representative(opposite)) && same(image, steiner(scale(direction, -1)))
    && nearVector(shadow.exact.image.map(number), image) && squaredOverlap === 1 && close(signedOverlap, 0)
    && number(bench.point.kap) === squaredOverlap && close(number(bench.point.signed), signedOverlap)
    && read.startsWith(`${label} · f(p) = (${shadow.exact.image.join(', ')})`)
    && (await readout('roKey')).includes('κ(q, −q) = 1'), JSON.stringify(shadow.exact));
}

// Identify one pair of opposite strip edges with a twist. Its remaining boundary is one circle.
const vertices = new Map([['bottom-left', 'a'], ['top-right', 'a'], ['top-left', 'b'], ['bottom-right', 'b']]);
const boundary = [['bottom-left', 'bottom-right'], ['top-right', 'top-left']];
const boundaryVertices = new Set(boundary.flat().map((vertex) => vertices.get(vertex)));
const chiBand = new Set(vertices.values()).size - (boundary.length + 1) + 1;
const chiCircle = boundaryVertices.size - boundary.length;
const chiKlein = 2 * chiBand - chiCircle;
check('two Möbius bands sewn along their boundary circle have χ = 0',
  chiKlein === 0 && bench.euler.klein.chi === chiKlein && bench.euler.sum === chiKlein
  && [bench.euler.plus, bench.euler.minus].every((band) => band.chi === chiBand && band.loops === 1)
  && bench.euler.seam === chiCircle, JSON.stringify(bench.euler));

for (const immersion of ['bottle', 'figure8']) {
  await click(`[data-imm="${immersion}"]`);
  const { sewing: start } = await click('[data-sew="2"]');
  for (const laps of [1, 2]) {
    const degrees = 360 * laps;
    const { sewing } = await click(`[data-sew="${2 + 2 * laps}"]`);
    // The gluing fixes the longitudinal derivative and reverses the transverse derivative on each lap.
    const sign = (-1) ** laps;
    const normal = scale(start.normal, sign);
    check(`${immersion} closes its core at ${degrees}° with normal sign ${sign}`,
      sewing.immersion === immersion && sewing.lambda === 1 && sewing.phi === degrees
      && nearVector(sewing.walker, start.walker, 1e-8) && nearVector(sewing.normal, normal, 1e-8)
      && close(dot(start.normal, start.normal), 1) && close(sewing.normalDot, dot(normal, start.normal), 1e-8)
      && sewing.exact.chi === chiKlein && sewing.exact.chiPlus === chiBand && sewing.exact.chiMinus === chiBand
      && sewing.exact.chiSeam === chiCircle
      && (await readout('roSew')).includes(`n · n₀ = ${sign < 0 ? '−1' : '+1'}`), JSON.stringify(sewing));
  }
}

function determinant(matrix) {
  if (matrix.length === 1) return matrix[0][0];
  return matrix[0].reduce((sum, entry, i) => sum + (-1) ** i * entry
    * determinant(matrix.slice(1).map((row) => row.filter((_, j) => i !== j))), 0);
}

const iUnit = [0, 1, 0, 0];
const reflect = (q) => product(conjugate(q), iUnit);
const columns = Array.from({ length: 4 }, (_, i) => reflect(Array.from({ length: 4 }, (_, j) => Number(i === j))));
const orientation = determinant(columns[0].map((_, i) => columns.map((v) => v[i])));
const reflected = reflect([1, 2, 3, 4]);
check('throat reflection q̄ i sends (w, x, y, z) to (x, w, −z, y) with determinant −1',
  orientation === -1 && Number(bench.jDet) === orientation && same(reflected, [2, 1, -4, 3])
  && bench.jKeep.formula === `(${reflected.join(', ').replaceAll('-', '−')})`, JSON.stringify(bench.jKeep));

await click('[data-flow="4"]');
for (const [station, k] of [1, 2, 3, 4, 8].entries()) {
  const { reflux } = await click(`[data-k="${station}"]`);
  const inside = [1, k, 0, 0];
  const outside = [k, 1, 0, 0];
  const throat = [1, 1, 0, 0];
  const numerator = (1 + k) ** 2;
  const denominator = 2 * (1 + k ** 2);
  const expected = numerator / denominator;
  const areal = (r) => r * (1 + 1 / r) ** 2;
  const exact = reflux.exact;
  const terms = [exact.kin, exact.kout, exact.closed];
  check(`reflux at k = ${k} preserves exact throat fidelity on reciprocal rays`,
    reflux.lambda === 1 && reflux.shell === k && nearVector(reflect(inside), outside)
    && close(fidelity(inside, throat), expected) && close(fidelity(outside, throat), expected)
    && terms.every((value) => {
      const [p, q = '1'] = value.split('/');
      return Number(p) * denominator === Number(q) * numerator;
    }) && (k !== 8 || terms.every((value) => value === '81/130'))
    && close(number(exact.A), areal(k)) && close(number(exact.Ainv), areal(1 / k))
    && (await readout('roFlow')).includes(`· ${exact.kin} = ${exact.kout} ·`), JSON.stringify(reflux));
}

for (const [path, seed] of [['i', iUnit], ['onePlusI', [1, 1, 0, 0]], ['g120', [1, 1, 1, 1]]]) {
  await click(`[data-path="${path}"]`);
  const step = 2 * Math.atan2(Math.hypot(...seed.slice(1)), seed[0]) * 180 / Math.PI;
  const period = Math.round(360 / step);
  const powers = [[1, 0, 0, 0]];
  for (let n = 1; n <= 2 * period; n++) powers.push(product(powers.at(-1), seed));
  for (const laps of [1, 2]) {
    const n = laps * period;
    const expected = scale(powers[n], 1 / Math.hypot(...powers[n]));
    const degrees = 360 * laps;
    const shot = await lab.evaluate((station) => window.TAIJI_KLEIN_DEBUG.setStation(station), n);
    const { octant } = shot;
    check(`${path} at ${degrees}° returns to [1:0:0:0] with spinor sign ${expected[0]}`,
      close(n * step, degrees) && nearVector(expected, [(-1) ** laps, 0, 0, 0])
      && shot.max === 2 * period && octant.path === path && octant.theta === degrees
      && octant.exact.n === n && octant.exact.deg === degrees && octant.exact.full
      && octant.exact.sign === expected[0] && close(octant.q0, expected[0]) && nearVector(octant.rotor, expected)
      && same(octant.exact.num, powers[n].map(String)) && octant.exact.proj === '[1:0:0:0]'
      && number(octant.exact.kspin) === (1 + expected[0]) / 2
      && (await readout('roOctant')).includes(`θ = ${degrees}°`), JSON.stringify(octant));
  }
}

// At fixed u the bottle section is center + cos(v) times one vector + sin(v) times another.
const tau = 2 * Math.PI;
const height = (u) => Math.sin(2 * u);
function bottle(u, v) {
  const c = Math.cos(u);
  const s = Math.sin(u);
  const c4 = c ** 4;
  const a = 3 + 5 * c * s;
  const x0 = 4 * c * s * (1 - 3 * c4 + 2 * c ** 6);
  const y0 = 4 * s ** 2;
  return [x0 - 2 * c * a * Math.cos(v) / 15,
    y0 - s ** 3 * a * (1 - 16 * c4) * Math.cos(v) / 15, 2 * a * Math.sin(v) / 15];
}

function solve(columns, rhs) {
  const rows = rhs.map((x, i) => [...columns.map((v) => v[i]), x]);
  for (let j = 0; j < rows.length; j++) {
    const pivot = rows.slice(j).reduce((best, row, i) => Math.abs(row[j]) > Math.abs(rows[best][j]) ? i + j : best, j);
    [rows[j], rows[pivot]] = [rows[pivot], rows[j]];
    rows[j] = scale(rows[j], 1 / rows[j][j]);
    for (let i = 0; i < rows.length; i++) {
      if (i !== j) rows[i] = subtract(rows[i], scale(rows[j], rows[i][j]));
    }
  }
  return rows.map((row) => row.at(-1));
}

function doubleCurve(samples) {
  const crossings = [];
  let guess = [Math.PI / 6, 0, 5 * Math.PI / 6];
  for (let k = 0; k <= samples; k++) {
    const v = tau * k / samples;
    const difference = ([u, t, s]) => subtract(bottle(u, t), bottle(s, v));
    let residual = difference(guess);
    for (let i = 0; i < 20 && Math.hypot(...residual) > 1e-13; i++) {
      const dx = 1e-6;
      const jacobian = guess.map((_, axis) => {
        const offset = (delta) => guess.map((x, j) => x + (j === axis ? delta : 0));
        return scale(subtract(difference(offset(dx)), difference(offset(-dx))), 1 / (2 * dx));
      });
      const step = solve(jacobian, residual);
      guess = subtract(guess, step);
      residual = difference(guess);
    }
    crossings.push({ residual: Math.hypot(...residual), gap: height(guess[0]) - height(guess[2]) });
  }
  return crossings;
}

function nearbyPairs(rows, columns, distance) {
  const points = [];
  for (let i = 0; i < rows; i++) for (let j = 0; j < columns; j++) {
    const u = Math.PI * i / rows;
    const v = tau * j / columns;
    points.push({ u, v, xyz: bottle(u, v), w: height(u) });
  }
  // An x-sorted sweep checks pairs even when they straddle a grid cell in the image.
  points.sort((a, b) => a.xyz[0] - b.xyz[0]);
  const wrapped = (angle) => Math.abs(angle - tau * Math.round(angle / tau));
  const threshold = distance ** 2;
  const bucket = (point) => point.map((value) => Math.floor(value / distance)).join();
  let three = 0;
  let four = 0;
  let sameBucket3 = 0;
  let sameBucket4 = 0;
  for (const [i, a] of points.entries()) for (let j = i + 1; j < points.length; j++) {
    const b = points[j];
    const dx = b.xyz[0] - a.xyz[0];
    if (dx >= distance) break;
    const spatial = dx ** 2 + (b.xyz[1] - a.xyz[1]) ** 2 + (b.xyz[2] - a.xyz[2]) ** 2;
    if (spatial >= threshold) continue;
    const du = Math.abs(a.u - b.u);
    const direct = Math.hypot(du, wrapped(a.v - b.v));
    const acrossSeam = Math.hypot(Math.PI - du, wrapped(a.v + b.v - Math.PI));
    if (Math.min(direct, acrossSeam) < 0.3) continue;
    three++;
    const sameXYZBucket = bucket(a.xyz) === bucket(b.xyz);
    if (sameXYZBucket) sameBucket3++;
    if (spatial + (a.w - b.w) ** 2 < threshold) {
      four++;
      if (sameXYZBucket && bucket([a.w]) === bucket([b.w])) sameBucket4++;
    }
  }
  return { three, four, sameBucket3, sameBucket4 };
}

const curve = doubleCurve(96);
const minGap = Math.min(...curve.map(({ gap }) => gap));
const maxGap = Math.max(...curve.map(({ gap }) => gap));
const residual = Math.max(...curve.map((crossing) => crossing.residual));
const pairs = nearbyPairs(360, 180, 0.012);
check('the lift benchmark reports all samples including both endpoints', bench.lift.samples === curve.length,
  JSON.stringify({ samples: bench.lift.samples, expected: curve.length }));
for (const station of [0, 2, 4]) {
  const { lift } = await click(`[data-lift="${station}"]`);
  const lambda = station / 4;
  check(`lift at λ = ${lambda} separates the sampled double curve by λ times Δw`,
    residual < 1e-10 && minGap > 1.69 && close(lift.dwMin, minGap, 1e-9) && close(lift.dwMax, maxGap, 1e-9)
    && close(lift.gap, lambda * minGap, 1e-9) && lift.lambda === lambda
    && pairs.three > pairs.sameBucket3 && pairs.sameBucket3 > 0 && pairs.four === 0
    && lift.pairs3 === pairs.sameBucket3 && lift.pairs4 === pairs.sameBucket4
    && (await readout('roLift')).includes(`sampled min Δw ≈ ${minGap.toFixed(3)} · ${pairs.sameBucket3} → ${pairs.sameBucket4}`),
    JSON.stringify({ lift, minGap, maxGap, residual, pairs }));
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
