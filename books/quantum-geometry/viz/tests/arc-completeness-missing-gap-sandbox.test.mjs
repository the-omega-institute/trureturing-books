import { isDeepStrictEqual as same } from 'node:util';
import { openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'arc-completeness-missing-gap-sandbox';
const CARDS = [
  ['non-generable-gram-and-blindspot-walls', 'gram', 4, 'roGram', 'detGram3 = −3/4'],
  ['complete-prime-rotor-spherical-filling', 'fill', 3, 'roFill', '323/325'],
  ['missing-odd-prime-clifford-24-cage', 'cage', 5, 'roCage', '· 24 · 6 · 12/13'],
  ['missing-transverse-and-conjugate-collapse', 'collapse', 4, 'roCollapse', 'detGram3 = 0'],
  ['missing-bridge-arc-holonomy-and-dag-gap', 'bridge', 4, 'roBridge', 'Σe = 3']
];
const OMEGA = 'D5/S3/Quantum/AURICOmega/';
const LEAN = [
  OMEGA + 'OmegaQuadraticAndSchur.sqrt_two_bell',
  OMEGA + 'OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter',
  OMEGA + 'OmegaJetCalculus.var_cube',
  OMEGA + 'OmegaMatrixAndFractran.hurwitz_core_unit',
  OMEGA + 'OmegaChebyshevHecke.lps_norm_five',
  OMEGA + 'OmegaChebyshevHecke.lps_hecke_traces',
  OMEGA + 'OmegaSimplicialExactness.sum_d0_loop',
  OMEGA + 'OmegaSimplicialExactness.d2_eq_zero_iff',
  OMEGA + 'OmegaMatrixAndFractran.fractran_stable',
  OMEGA + 'OmegaBargmannHaarHecke.detGram3_nonneg',
  'D5/S3/QuantumBounds/GramRealizability.gram_realizability',
  'D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest',
  OMEGA + 'OmegaTernionHeap.triad_right_absorption',
  OMEGA + 'OmegaTernionHeap.triad_left_absorption',
  'D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package',
  'D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_separationDeficit_nonempty',
  OMEGA + 'OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero',
  OMEGA + 'OmegaBargmannHaarHecke.quaternion_fractran_order_separation',
  OMEGA + 'OmegaBargmannHaarHecke.heckeT5_ramanujan_margin',
  'D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals'
];

const close = (a, b) => Math.abs(a - b) < 1e-12;
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
const scale = (v, n) => v.map((x) => x * n);
const basis = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const determinant = ([a, b, c]) => a[0] * (b[1] * c[2] - b[2] * c[1])
  - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
const gramDet = (vectors) => determinant(vectors.map((a) => vectors.map((b) =>
  dot(a, b) / (Math.hypot(...a) * Math.hypot(...b)))));

function equalsFraction(value, numerator, denominator = 1) {
  const [p, q = '1'] = value.replaceAll('−', '-').split('/');
  return BigInt(p) * BigInt(denominator) === BigInt(q) * BigInt(numerator);
}

// The integer numerator of a turn through ±2 atan(tangent) about a coordinate axis.
function turn(v, axis, tangent) {
  const a = (axis + 1) % 3;
  const b = (axis + 2) % 3;
  const result = scale(v, 1 + tangent ** 2);
  result[a] = (1 - tangent ** 2) * v[a] - 2 * tangent * v[b];
  result[b] = 2 * tangent * v[a] + (1 - tangent ** 2) * v[b];
  return result;
}

function primeLayers() {
  const words = [{ columns: basis, depth: 0, axis: -1, tangent: 0 }];
  const layers = [];
  for (let depth = 0; depth <= 3; depth++) {
    if (depth > 0) {
      const frontier = words.filter((word) => word.depth === depth - 1);
      for (const word of frontier) for (const axis of [0, 1, 2]) for (const tangent of [-2, 2]) {
        if (axis === word.axis && tangent === -word.tangent) continue;
        words.push({ columns: word.columns.map((v) => turn(v, axis, tangent)), depth, axis, tangent });
      }
    }
    // Put every word of length at most L over the common denominator 5^L.
    const matrices = words.map((word) => word.columns.map((v) => scale(v, 5 ** (depth - word.depth))));
    layers.push({ rotations: new Set(matrices.map((m) => m.flat().join())).size,
      nodes: matrices.map((m) => m[0]), denominator: 5 ** depth });
  }
  return layers;
}

function orbitMatches(reading, numerators, denominator, cosineText) {
  const target = [3, 4, 12];
  const keys = new Set(numerators.map((v) => v.join()));
  const bestNumerator = Math.max(...numerators.map((v) => dot(v, target)));
  const best = bestNumerator / (13 * denominator);
  const readPoint = (label) => {
    const [coordinates, suffix] = label.replaceAll('−', '-').slice(1).split(')');
    const divisor = suffix ? Number(suffix.slice(1)) : 1;
    return coordinates.split(',').map((x) => Number(x) * denominator / divisor);
  };
  const actual = new Set(reading.nodePoints.map((p) => readPoint(p).join()));
  return reading.nodes === keys.size && reading.nodePoints.length === keys.size && same(actual, keys)
    && equalsFraction(reading.best.cos, bestNumerator, 13 * denominator) && reading.best.cos === cosineText
    && close(reading.best.gapDeg, Math.acos(best) * 180 / Math.PI)
    && keys.has(readPoint(reading.best.node).join()) && dot(readPoint(reading.best.node), target) === bestNumerator;
}

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });
const lab = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
const state = (page) => page.evaluate(() => window.ARC_GAP_DEBUG.state);
const readout = (id) => lab.locator(`#${id}`).textContent();
const click = async (selector) => {
  await lab.locator(selector).click();
  await settle(lab);
  return state(lab);
};

const evidence = await lab.locator('#basis .lean:has([data-lean-gid])').evaluateAll((boxes) => boxes.map((box) => ({
  gids: [...box.querySelectorAll('[data-lean-gid]')].map((link) => link.dataset.leanGid),
  axiomFree: Boolean(box.querySelector('.af'))
})));
check('the evidence panel has exactly 20 ordered Lean boxes, with the first nine axiom-free',
  same(evidence, LEAN.map((gid, i) => ({ gids: [gid], axiomFree: i < 9 }))), JSON.stringify(evidence));

function gramProbe(s) {
  const a = Math.SQRT1_2;
  const b = 1 / 2;
  const c = s * Math.SQRT1_2;
  const overlaps = [a ** 2, b ** 2, c ** 2];
  const product = a * b * c;
  const gram = determinant([[1, a, c], [a, 1, b], [c, b, 1]]);
  return { overlaps, product, gram, expansion: 1 + 2 * product - overlaps.reduce((sum, k) => sum + k, 0) };
}

for (const [station, s, numerator, legal] of [[0, 1, 1, true], [4, -1, -3, false]]) {
  const { gram } = await click(`[data-s="${station}"]`);
  const expected = gramProbe(s);
  const { exact } = gram;
  check(`Gram station s = ${s} gives detGram3 = ${numerator}/4 and legal = ${legal}`,
    close(expected.gram, expected.expansion) && close(expected.gram, numerator / 4)
    && gram.s === s && gram.legal === legal && close(gram.det, expected.gram) && close(gram.B, expected.product)
    && exact && equalsFraction(exact.s, s) && equalsFraction(exact.det, numerator, 4)
    && equalsFraction(exact.B, s, 4) && [exact.k12, exact.k23, exact.k31].every((value, i) =>
      equalsFraction(value, Math.round(4 * expected.overlaps[i]), 4))
    && (await readout('roGram')).includes(`detGram3 = ${exact.det}`), JSON.stringify(gram));
}

const wall = (1 - Math.sqrt(3)) / 2;
// The rail moves from s = 0 to s = −1/2 on the interval [2, 3].
const wallFrame = await lab.evaluate((t) => window.ARC_GAP_DEBUG.setState({ t }), 2 - 2 * wall);
const wallGram = gramProbe(wall);
check('the Gram wall s* = (1 − √3)/2 has determinant zero and separates valid and rejected states',
  close(wallFrame.gram.wall, wall) && close(wallFrame.gram.s, wall) && close(wallFrame.gram.det, wallGram.gram)
  && close(wallFrame.gram.B, wallGram.product) && close(wallGram.gram, 0) && close(wallGram.expansion, 0)
  && wallFrame.gram.exact === null && wallFrame.gram.legal && gramProbe(wall - 0.001).gram < 0
  && gramProbe(wall + 0.001).gram > 0, JSON.stringify(wallFrame.gram));

for (const [depth, layer] of primeLayers().entries()) {
  const { fill } = await click(`[data-fl="${depth}"]`);
  const words = [1, 7, 37, 187][depth];
  const nodes = [1, 5, 25, 125][depth];
  const cosine = ['3/13', '3/5', '63/65', '323/325'][depth];
  check(`p = 5 at L = ${depth} has ${words} rotations, ${nodes} nodes and best cosine ${cosine}`,
    fill.L === depth && fill.rotations === words && layer.rotations === words && fill.nodes === nodes
    && orbitMatches(fill, layer.nodes, layer.denominator, cosine)
    && (await readout('roFill')).endsWith(cosine), JSON.stringify({ depth, best: fill.best, nodes: fill.nodes }));
}

// Proper signed permutation matrices are the rotations of a cube.
const cube = [];
for (const first of [0, 1, 2]) for (const second of [0, 1, 2]) {
  if (first === second) continue;
  const permutation = [first, second, 3 - first - second];
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const parity = determinant(permutation.map((axis) => basis[axis]));
    cube.push({ permutation, signs: [a, b, parity * a * b] });
  }
}
await click('[data-cl="5"]');
for (const [seed, vector, divisor, nodes, cosine] of [
  ['e1', basis[0], 1, 6, '12/13'], ['g236', [2, 3, 6], 7, 24, '90/91']
]) {
  const { cage } = await click(`[data-seed="${seed}"]`);
  const orbit = cube.map(({ permutation, signs }) => permutation.map((axis, i) => signs[i] * vector[axis]));
  check(`p = 2 cage from ${seed} has 24 rotations, ${nodes} nodes and best cosine ${cosine}`,
    cage.seed === seed && cage.L === 5 && cage.rotations === cube.length && cage.rotations === 24
    && cage.nodes === nodes && orbitMatches(cage, orbit, divisor, cosine)
    && (await readout('roCage')).endsWith(cosine), JSON.stringify({ seed, best: cage.best, nodes: cage.nodes }));
}

await click('[data-mode="transverse"]');
const { collapse: transverse } = await click('[data-tr="4"]');
const angle = 2 * Math.atan(2);
const ring = Array.from({ length: 9 }, (_, i) => [0, -Math.sin((i - 4) * angle), Math.cos((i - 4) * angle)]);
const coaxial = Array.from({ length: 9 }, (_, i) => [Math.cos((i - 4) * angle / 2), Math.sin((i - 4) * angle / 2), 0, 0]);
const { ring: ringBench } = await lab.evaluate(() => window.ARC_GAP_DEBUG.benchmarks());
let triples = 0;
for (let i = 0; i < ring.length; i++) for (let j = i + 1; j < ring.length; j++) for (let k = j + 1; k < ring.length; k++) {
  if (close(gramDet([ring[i], ring[j], ring[k]]), 0)
    && close(gramDet([coaxial[i], coaxial[j], coaxial[k]]), 0)) triples++;
}
check('coaxial turns stay on x = 0 and all 84 triples have detGram3 = 0',
  transverse.mode === 'transverse' && transverse.transverse.nodes === ring.length && triples === 84
  && transverse.transverse.nodePoints.every((p) => p.startsWith('(0,'))
  && ringBench.onCircle === ring.length && ringBench.triples === triples && ringBench.flat === triples
  && ringBench.quatFlat === triples && (await readout('roCollapse')).includes('detGram3 = 0'), JSON.stringify(ringBench));

await click('[data-mode="conjugate"]');
for (const [station, [p, q]] of [[1, 1], [3, 4], [1, 2], [1, 3], [0, 1]].entries()) {
  const { collapse } = await click(`[data-cj="${station}"]`);
  const { conjugate: spindle } = collapse;
  const numerator = 2 * p * q;
  const denominator = p ** 2 + q ** 2;
  const radius = Math.sin(2 * Math.atan2(p, q));
  const volumeProxy = radius ** 3;
  const gram = gramDet([[1, 0, 0, 0], [1, 1, 0, 0], [denominator, q ** 2 - p ** 2, numerator, 0]]);
  check(`conjugate aperture ${p}/${q} gives radius, cubed waist radius and detGram3 = R²/4`,
    collapse.mode === 'conjugate' && collapse.k === station && close(spindle.R, radius)
    && close(spindle.V, volumeProxy) && close(spindle.gram, gram) && close(gram, radius ** 2 / 4)
    && equalsFraction(spindle.exact.nu, p, q) && equalsFraction(spindle.exact.R, numerator, denominator)
    && equalsFraction(spindle.exact.V, numerator ** 3, denominator ** 3)
    && equalsFraction(spindle.exact.gram, (p * q) ** 2, denominator ** 2)
    && (p === 0 ? spindle.dphi === null : close(spindle.dphi, 2 * Math.atan2(p, q)))
    && (await readout('roCollapse')).includes(`R = ${spindle.exact.R}`), JSON.stringify(spindle));
}

const potential = [1, 2, 2, -1, 0, 1];
for (const [station, quarters] of [4, 3, 2, 1, 0].entries()) {
  const { bridge } = await click(`[data-br="${station}"]`);
  const lambda = quarters / 4;
  const differences = potential.map((value, i) => potential[(i + 1) % potential.length] - value);
  const edges = differences.map((difference, i) => difference * (i === 2 ? lambda : 1));
  const loop = edges.reduce((sum, edge) => sum + edge, 0);
  const lifted = [potential[0]];
  for (const edge of edges.slice(0, -1)) lifted.push(lifted.at(-1) + edge);
  const locked = lifted.map((value, i) => value === potential[i]);
  check(`bridge λ = ${lambda} gives loop sum ${loop} and the expected downstream unlocks`,
    loop === [0, 3 / 4, 3 / 2, 9 / 4, 3][station] && bridge.lam === lambda
    && bridge.loop === loop && bridge.face === edges[2] - differences[2]
    && same(bridge.g, lifted) && same(bridge.locked, locked) && bridge.back === lifted[0] + loop
    && equalsFraction(bridge.exact.lam, quarters, 4) && equalsFraction(bridge.exact.loop, loop * 4, 4)
    && equalsFraction(bridge.exact.face, (edges[2] - differences[2]) * 4, 4)
    && (await lab.locator('#plotMeta').textContent()).includes(`Σe = ${bridge.exact.loop}`)
    && (await readout('roNote')).includes('λ = 1') && (await readout('roNote')).includes('0 ≤ λ < 1')
    && (await readout('roBridge')).includes(`Σe = ${bridge.exact.loop}`), JSON.stringify(bridge));
}
const stageLabels = () => lab.locator('.stage .tags .tag:not([hidden])').evaluateAll((tags) =>
  tags.map((tag) => ({ text: tag.textContent.trim(), color: tag.classList.contains('c-mg') ? 'magenta' : tag.classList.contains('c-cy') ? 'cyan' : '' })));
for (const t of [0, 1.1e-9, 0.001, 0.003, 0.01]) {
  await lab.evaluate((value) => window.ARC_GAP_DEBUG.setState({ scene: 'bridge', t: value }), t);
  await settle(lab);
  const { bridge } = await state(lab);
  const labels = await stageLabels();
  const seam = labels.find((tag) => tag.text.startsWith('Σe'));
  const whole = t === 0;
  const textOK = whole ? seam?.text === 'Σe = 0' : bridge.loop < 0.005 ? seam?.text === 'Σe > 0' : seam?.text.startsWith('Σe ≈');
  check(`bridge at t = ${t} labels the represented loss and vertex matches`,
    (whole ? bridge.loop === 0 : bridge.loop > 0) && (t !== 1.1e-9 || bridge.loop < 1e-9)
    && bridge.lockedCount === (whole ? 6 : 3) && textOK && seam?.color === (whole ? 'cyan' : 'magenta')
    && labels.some((tag) => tag.text === '[y, x, x] = y') === whole
    && (await readout('roBridge')).includes(whole ? '6/6' : '3/6'), JSON.stringify({ bridge, labels }));
}
for (const t of [3.999, 4]) {
  await lab.evaluate((value) => window.ARC_GAP_DEBUG.setState({ scene: 'collapse', mode: 'conjugate', t: value }), t);
  await settle(lab);
  const { collapse } = await state(lab);
  const labels = await stageLabels();
  const positive = t < 4;
  check(`spindle at t = ${t} distinguishes an open waist from exact collapse`,
    (positive ? collapse.conjugate.R > 0 && collapse.conjugate.R < 0.001 : collapse.conjugate.R === 0)
    && (collapse.conjugate.dphi !== null) === positive
    && labels.some((tag) => tag.text.includes('one curve · volume 0')) === !positive
    && labels.some((tag) => tag.text.includes('ΔΦ undefined')) === !positive, JSON.stringify({ collapse, labels }));
}
// The immediate binary64 neighbors expose rounding on both sides of every interior station.
const railBits = new DataView(new ArrayBuffer(8));
function adjacentRailValue(station, side) {
  railBits.setFloat64(0, station);
  railBits.setBigUint64(0, railBits.getBigUint64(0) + BigInt(side));
  return railBits.getFloat64(0);
}
// Observe the geometry passed to the real stage while it draws the requested frame.
function collapseFrame({ t, lens, mode }) {
  const sc = TRV.solids.find((solid) => solid.el.id === 'stage');
  const frame = { tubes: {}, beads: {}, tags: {}, surfaces: [] };
  const magenta = TRV.css('--tr-magenta') || TRV.palette.magenta;
  const { tube, line, bead, tag, surface } = sc;
  sc.surface = (key, profile, style) => {
    frame.surfaces.push(key.replace(/~$/, ''));
    return surface(key, profile, style);
  };
  sc.tube = (key, points, style) => {
    frame.tubes[key.replace(/~$/, '')] = points;
    return tube(key, points, style);
  };
  sc.line = (points, style) => {
    if (style.color === magenta && style.dash) frame.magentaDash = points;
    return line(points, style);
  };
  sc.bead = (point, style) => {
    if (style.key) frame.beads[style.key] = point;
    return bead(point, style);
  };
  sc.tag = (key, point, html, cls, style) => {
    frame.tags[key] = { point, text: html.replace(/<[^>]+>/g, ''), dx: style.dx, dy: style.dy };
    return tag(key, point, html, cls, style);
  };
  try {
    window.ARC_GAP_DEBUG.setState({ scene: 'collapse', mode, lens, t });
    const gamma = frame.tubes['o-gamma'];
    if (gamma) {
      const handle = document.getElementById('stageHandle');
      const [x, y] = sc.p(gamma[(gamma.length - 1) / 2]);
      frame.handleAtWaist = Math.abs(parseFloat(handle.style.left) - x) < 0.001
        && Math.abs(parseFloat(handle.style.top) - y) < 0.001;
    }
    frame.legend = document.querySelector('#legend .sw.vi').parentElement.textContent;
    return frame;
  } finally {
    Object.assign(sc, { tube, line, bead, tag, surface });
  }
}

const chordHalf = 1.05;
function matchesMeridian(points, sagitta, sign) {
  return points?.length > 2 && points.every(([x, y, z], i) => {
    const chordX = 2 * i / (points.length - 1) - 1;
    if (!close(x, chordHalf * chordX) || y !== 0) return false;
    if (!sagitta || Math.abs(chordX) === 1) return z === 0;
    // Circle equation with the height divided by S so near-zero heights are tested relatively.
    const height = sign * z / chordHalf;
    return height > 0 && close((height / sagitta) * (1 - sagitta ** 2 + sagitta * height), 1 - chordX ** 2);
  });
}

const samePoint = (a, b) => a?.length === 3 && b?.length === 3 && a.every((x, i) => x === b[i]);
await lab.evaluate(() => window.ARC_GAP_DEBUG.setPreset('missing-transverse-and-conjugate-collapse'));
await settle(lab);
for (const lens of ['omega', 'compilation']) {
  const transverse = await lab.evaluate(collapseFrame, { t: 2.5, lens, mode: 'transverse' });
  const circle = transverse.tubes['o-ring'];
  const gap = transverse.magentaDash;
  check(`transverse / ${lens}: the trapped circle and target gap retain their spherical geometry`,
    circle?.length > 2 && circle.every((p) => p[0] === 0 && close(Math.hypot(...p), 1.012))
    && gap?.length > 2 && close(gap.at(-1)[0], 0)
    && close(Math.acos(dot(gap[0], gap.at(-1)) / 1.022 ** 2), Math.asin(3 / 13))
    && !transverse.tubes['o-gamma']);

  const cases = [
    [0, 1], [1, 3 / 4], [2, 1 / 2], [2.5, 5 / 12], [3, 1 / 3],
    ...[3.98, 3.99, 3.9998, adjacentRailValue(4, -2), adjacentRailValue(4, -1)].map((t) => [t, (4 - t) / 3]),
    [4, 0]
  ];
  for (const lang of ['zh', 'en']) {
    await lab.locator(`[data-lang-set="${lang}"]`).click();
    for (const [t, nu] of cases) {
      const { tubes, beads, tags, surfaces, legend, handleAtWaist } =
        await lab.evaluate(collapseFrame, { t, lens, mode: 'conjugate' });
      const sagitta = (Math.SQRT2 - 1) * Math.sin(2 * Math.atan(nu));
      const open = nu > 0;
      const bodyVisible = sagitta > 0.004;
      const gamma = tubes['o-gamma'];
      const partnerTube = tubes['o-partner'];
      const partnerOverlay = tubes['o-partner-overlay'];
      const partner = partnerTube ?? partnerOverlay;
      const at = (points, u) => points?.[u * (points.length - 1)];
      const tip = (points, i) => samePoint(at(points, i), beads['o-end' + i]);
      const waist = at(gamma, 0.5);
      const tagAt = (key, points, u) => samePoint(tags[key]?.point, at(points, u));
      const referenceOutline = lang === 'zh' ? '参照轮廓 ℬΩ(1)' : 'reference outline ℬΩ(1)';
      const onePath = lang === 'zh' ? '一条曲线 · 体积 0' : 'one curve · volume 0';
      const label = `conjugate / ${lang} / ${lens} / t = ${t}`;
      check(`${label}: circular meridians, shared tips and on-curve anchors`,
        matchesMeridian(gamma, sagitta, 1) && tip(gamma, 0) && tip(gamma, 1)
        && samePoint(beads['o-end0'], [-chordHalf, 0, 0]) && samePoint(beads['o-end1'], [chordHalf, 0, 0])
        && tagAt('gamma', gamma, 0.25) && tags.gamma.dy < 0 && tagAt('R', gamma, 0.5) && handleAtWaist
        && (open
          ? matchesMeridian(partner, sagitta, -1) && tip(partner, 0) && tip(partner, 1)
            && samePoint(beads['o-waist'], waist) && tagAt('partner', partner, 0.75) && tags.partner.dy > 0
          : !partner && !beads['o-waist'] && !tags.partner),
        JSON.stringify({ t, sagitta, cyan: [gamma?.[0], waist, gamma?.at(-1)],
          magenta: [partner?.[0], at(partner, 0.5), partner?.at(-1)], tags, handleAtWaist }));
      check(`${label}: body mesh above the cutoff, partner at every positive aperture`,
        surfaces.includes('o-env') && surfaces.includes('o-body') === bodyVisible
        && Boolean(partnerTube) === bodyVisible && Boolean(partnerOverlay) === (open && !bodyVisible)
        && (bodyVisible
          ? tagAt('body', partner, 0.15) && legend === 'ℬΩ(ν) · ℬΩ(1)'
          : legend === referenceOutline && (open ? !tags.body
            : tagAt('body', gamma, 0.15) && tags.body.text === onePath)),
        JSON.stringify({ sagitta, surfaces, tubeKeys: Object.keys(tubes), body: tags.body, legend }));
    }
  }
  for (const t of [3.9, 3.99, adjacentRailValue(4, -1), 4]) {
    const magentaPixels = await lab.evaluate(({ t, lens }) => {
      const sc = TRV.solids.find((solid) => solid.el.id === 'stage');
      const { tube } = sc;
      const settings = { scene: 'collapse', mode: 'conjugate', cam: 'panorama', t, lens };
      const canvas = sc.el.querySelector('canvas.solid-gl');
      const copy = document.createElement('canvas');
      copy.width = canvas.width;
      copy.height = canvas.height;
      const ctx = copy.getContext('2d', { willReadFrequently: true });
      const pixels = () => {
        window.ARC_GAP_DEBUG.setState(settings);
        ctx.clearRect(0, 0, copy.width, copy.height);
        ctx.drawImage(canvas, 0, 0);
        return ctx.getImageData(0, 0, copy.width, copy.height).data;
      };

      const withPartner = pixels();
      sc.tube = (key, ...args) => /^o-partner(?:~|-overlay)?$/.test(key) ? null : tube(key, ...args);
      try {
        const withoutPartner = pixels();
        let count = 0;
        for (let i = 0; i < withPartner.length; i += 4) {
          if (withPartner[i] - withPartner[i + 1] > withoutPartner[i] - withoutPartner[i + 1] + 16) count++;
        }
        return count;
      } finally {
        sc.tube = tube;
      }
    }, { t, lens });
    check(`conjugate / ${lens} / t = ${t}: the partner contributes magenta pixels exactly at positive aperture`,
      t < 4 ? magentaPixels > 32 : magentaPixels === 0, String(magentaPixels));
  }
}
await lab.context().close();

// Each frame lists the effective L, rotations, endpoints, best cosine and points in transit.
// Budget readings stay at floor(L), even between stations after the orbit saturates.
const belowTwo = 1.999999999;
const snapsToTwo = 1.9999999995;
const rotorCases = [
  { scene: 'fill', frames: [[0, 1, 1, '3/13', 0], [0.5, 1, 1, '3/13', 4],
    [1, 7, 5, '3/5', 0], [belowTwo, 7, 5, '3/5', 20], [2, 37, 25, '63/65', 0],
    [2, 37, 25, '63/65', 0, snapsToTwo], [3, 187, 125, '323/325', 0]] },
  { scene: 'cage', seed: 'e1', seedLabel: 'e₁', frames: [[0, 1, 1, '3/13', 0], [0.5, 1, 1, '3/13', 4],
    [belowTwo, 7, 5, '12/13', 1], [2, 18, 6, '12/13', 0],
    [2.5, 18, 6, '12/13', 0], [5, 24, 6, '12/13', 0]] },
  { scene: 'cage', seed: 'g236', seedLabel: '(2, 3, 6)/7', frames: [[0, 1, 1, '90/91', 0],
    [0.5, 1, 1, '90/91', 6], [3.5, 24, 24, '90/91', 0], [5, 24, 24, '90/91', 0]] }
];

async function setRotorFrame(page, t, rate) {
  const usesPlayback = t === belowTwo || t === snapsToTwo;
  const start = usesPlayback ? 1.99 : t;
  await page.locator('#now').evaluate((input, value) => {
    input.value = String(value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, start);
  if (!usesPlayback) return;
  // The range input steps by 0.01. Advance one continuous playback frame from a value it can represent.
  await page.locator('#play').evaluate((button, elapsed) => {
    const requestFrame = window.requestAnimationFrame;
    const now = performance.now;
    const reducedMotion = TRV.reduceMotion;
    const callbacks = [];
    try {
      window.requestAnimationFrame = (callback) => callbacks.push(callback);
      performance.now = () => 0;
      TRV.reduceMotion = false;
      button.click();
      callbacks.pop()(elapsed);
      button.click();
    } finally {
      window.requestAnimationFrame = requestFrame;
      performance.now = now;
      TRV.reduceMotion = reducedMotion;
    }
    // Deliver the pending paint and the stopped clock callback before another case uses the clock.
    for (const callback of callbacks) callback(elapsed);
  }, (t - start) * 1000 / rate);
}

async function checkRotorPlayback(page, lang) {
  const stageName = lang === 'zh'
    ? /^同一个问题的五个画面：.*有理端点（由完整旋子词到达）和转动中的点（由绘图插值得到）.*当前词长向下取整后的目标空球冠/
    : /^Five pictures of one question:.*rational endpoints reached by completed rotor words and points in transit drawn by interpolation.*empty cap at the current word length rounded down/;
  const stage = page.locator('#stage').and(page.getByRole('group', { name: stageName }));
  const handleName = lang === 'zh' ? '拖动或用方向键移动当前的量' : 'Drag or use the arrow keys to move the current quantity';
  const handle = stage.getByRole('button', { name: handleName, exact: true });
  check(`stage exposes a named group and its handle in ${lang}`, await stage.count() === 1 && await handle.count() === 1);
  const transitLabel = lang === 'zh' ? '转动中的点' : 'points in transit';
  for (const { scene, seed, seedLabel, frames } of rotorCases) {
    const [preset, , , output] = CARDS.find(([, cardScene]) => cardScene === scene);
    await page.locator(`[data-preset="${preset}"]`).click();
    if (seed) await page.locator(`[data-seed="${seed}"]`).click();
    const lensButton = page.locator('#lens');
    for (const lens of ['compilation', 'omega']) {
      const compilation = lens === 'compilation';
      if (await lensButton.getAttribute('aria-pressed') !== String(compilation)) await lensButton.click();
      for (const [t, rotations, endpoints, cosine, moving, input = t] of frames) {
        await setRotorFrame(page, input, scene === 'fill' ? 0.8 : 1.25);
        await settle(page);
        const shown = await page.evaluate(({ output, scene }) => {
          const { lang, lens, t, at } = window.ARC_GAP_DEBUG.state;
          const legendItem = (color) => document.querySelector(`#legend .sw.${color}`)?.parentElement.textContent;
          return { lang, lens, t, effective: at[scene], rail: document.getElementById('tau').textContent,
            violet: legendItem('vi'), cap: legendItem('mg'), reading: document.getElementById(output).textContent };
        }, { output, scene });
        const fields = shown.reading.split(' · ');
        const depth = Math.floor(t);
        const cap = lang === 'zh' ? `L = ${depth} 时的空球冠` : `empty cap at L = ${depth}`;
        const transit = lang === 'zh' ? `转动中 ${moving}` : `${moving} in transit`;
        const counts = seed ? fields.slice(2, 4) : fields.slice(1, 3);
        const endpointLabel = lang === 'en' ? 'endpoints' : scene === 'fill' && compilation ? '终点' : '端点';
        check(`${scene} / ${seed ?? 'p = 5'} / ${lang} / ${lens} / rail input ${input}: endpoints and drawing interpolation`,
          shown.lang === lang && shown.lens === lens && shown.t === t && shown.effective === t
          && (Number.isInteger(t) ? shown.rail === `L = ${t}` : shown.rail.startsWith('L ≈ '))
          && shown.violet?.includes(endpointLabel)
          && shown.violet.includes(transitLabel) === (moving > 0) && shown.cap === cap
          && fields[0] === `L = ${depth}` && (!seed || fields[1] === seedLabel)
          && same(counts, [String(rotations), String(endpoints)]) && fields[4] === cosine
          && (moving > 0 ? fields.length === 6 && fields[5] === transit : fields.length === 5),
          JSON.stringify(shown));
      }
    }
  }
}

const bridgeCases = [
  [0, '= 1', '= 0', false],
  [Number.MIN_VALUE, '< 1', '> 0', false],
  [2 * Number.MIN_VALUE, '< 1', '> 0', false],
  [2 ** -54, '< 1', '≈ 4.2e-17', false], // floating-point λ rounds to 1
  [5e-10, '< 1', '≈ 3.8e-10', false],
  [1.2e-9, '< 1', '≈ 9.0e-10', false],
  [0.002, '≈ 0.9995', '≈ 0.0015', false],
  // At these represented rail values the exact affine results straddle decimal midpoints.
  [0.0002, '≈ 0.9999', '≈ 0.00015', false],
  [0.001, '≈ 0.9997', '≈ 0.00075', false],
  [0.013266666666666666, '≈ 0.9967', '≈ 0.0099', true],
  [0.013266666666666668, '≈ 0.9967', '≈ 0.010', true],
  [0.11, '≈ 0.9725', '≈ 0.083', true],
  [0.25, '≈ 0.9375', '≈ 0.188', true], // exact positive half-tie for the loop
  [0.33, '≈ 0.9175', '≈ 0.248', true],
  [adjacentRailValue(4, -1), '> 0', '≈ 3.000', true],
  [4, '= 0', '= 3', true]
];
const interior = [
  [1, '= 3/4', '≈ 0.7500', '= 3/4', '≈ 0.750'],
  [2, '= 1/2', '≈ 0.5000', '= 3/2', '≈ 1.500'],
  [3, '= 1/4', '≈ 0.2500', '= 9/4', '≈ 2.250']
];
for (const [station, exactLambda, nearLambda, exactLoop, nearLoop] of interior) {
  bridgeCases.push([station, exactLambda, exactLoop, true]);
  for (const side of [-1, 1]) bridgeCases.push([adjacentRailValue(station, side), nearLambda, nearLoop, true]);
}

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  for (const lang of ['zh', 'en']) {
    const page = await T.open(BOOK, ID, `?lang=${lang}`, { viewport, reducedMotion: 'reduce' });
    if (viewport.width === 1440) {
      await checkRotorPlayback(page, lang);
      await page.evaluate(() => window.ARC_GAP_DEBUG.setState({ scene: 'cage', t: 5 }));
      await settle(page);
      const cageNote = await page.locator('#roNote').textContent();
      const axes = lang === 'zh'
        ? ['连接相对顶点的坐标轴转 180°', '连接相对三角面中心的轴转 ±120°']
        : ['3 half turns and 6 quarter turns about the coordinate axes joining opposite vertices',
          '±120° about axes through the centers of opposite triangular faces'];
      check(`cage ${lang} identifies the octahedron's vertex and face axes`,
        axes.every((axis) => cageNote.includes(axis)), cageNote);
    }
    for (const [t, lambdaText, loopText, seamDrawn] of bridgeCases) {
      await page.evaluate((t) => window.ARC_GAP_DEBUG.setState({ scene: 'bridge', t }), t);
      await settle(page);
      const current = await state(page);
      const shown = await page.evaluate(() => {
        const text = (id) => document.getElementById(id).textContent;
        const tags = [...document.querySelectorAll('#stage .tag:not([hidden])')];
        return {
          hud: text('hudBig'), sub: text('hudSub'), panel: text('roBridge'), plot: text('plotMeta'), pill: text('keyPill'),
          key: text('roKey'), rail: text('tau'), note: text('presetNote'), tour: text('tourBody'),
          stageWidth: document.getElementById('stage').clientWidth,
          seam: tags.find((tag) => tag.textContent.startsWith('Σe'))?.textContent ?? null,
          bridge: tags.find((tag) => tag.textContent.startsWith('λ'))?.textContent ?? null,
          nodeClasses: [...'₁₂₃₄₅₆'].map((digit) => tags.find((tag) => tag.textContent === 'v' + digit)?.classList.contains('c-cy')),
          pressed: [...document.querySelectorAll('#bridgeChips [aria-pressed="true"]')].map((chip) => chip.dataset.br)
        };
      });
      const loop = `Σe ${loopText}`;
      const curl = `d₁e ${loopText}`;
      const lambda = `λ ${lambdaText}`;
      const locked = t === 0 ? 6 : 3;
      const exact = Number.isInteger(t);
      // The stage seam stays short: exact at a station, a sign below 0.005 and two decimals above it.
      const seamText = exact ? loop : current.bridge.loop < 0.005 ? 'Σe > 0' : `Σe ≈ ${current.bridge.loop.toFixed(2)}`;
      const seamShown = viewport.width === 1440 || Math.abs(current.bridge.back - current.bridge.g[0]) > 0.002;
      const expectedSeam = seamShown ? seamText : null;
      const returnDrawn = current.marks.some((mark) => mark.key === 'b-return');
      check(`bridge ${lang} / ${viewport.width}px / t = ${t} shows ${loop} and ${locked}/6 locked`,
        current.lang === lang && (shown.stageWidth < 480) === (viewport.width === 390)
        && current.at.bridge === t && current.bridge.k === Math.floor(t)
        && current.bridge.loop === t * 0.75 && current.bridge.face === t * 0.75
        && current.bridge.moving === !exact && Boolean(current.bridge.exact) === exact
        && current.bridge.lockedCount === locked
        && same(shown.pressed, exact ? [String(t)] : [])
        && same(shown.nodeClasses, [true, true, true, t === 0, t === 0, t === 0])
        && shown.hud.includes(loop) && shown.panel === `${lambda} · ${loop} · ${locked}/6 · ${curl}`
        && shown.plot === loop && shown.pill === loop && shown.key === loop && shown.rail === lambda
        && (exact || (shown.sub.includes(lambda) && shown.sub.includes('3/6')
          && shown.note.includes(lambda) && shown.note.includes(loopText)
          && shown.tour.includes(lambda) && shown.tour.includes(loopText)))
        && shown.seam === expectedSeam && shown.bridge === (t === 0 ? null : lambda) && returnDrawn === seamDrawn,
        JSON.stringify({ shown, bridge: current.bridge, returnDrawn }));
    }
    if (viewport.width === 1440) {
      // A pointer click makes the stage focusable for the document shortcuts.
      await page.locator('[data-br="4"]').click();
      const navigation = [
        [adjacentRailValue(1, -1), 'ArrowRight', 1],
        [adjacentRailValue(1, 1), 'ArrowLeft', 1],
        [0.9999999995, 'ArrowRight', 1, true],
        [1.0000000005, 'ArrowLeft', 1, true],
        [1, 'ArrowRight', 2],
        [1, 'ArrowLeft', 0]
      ];
      for (const target of ['#now', '#stageHandle', '#stage']) {
        for (const [start, key, expected, useInput] of navigation) {
          if (useInput) {
            await page.locator('#now').evaluate((input, start) => {
              input.value = String(start);
              input.dispatchEvent(new Event('input', { bubbles: true }));
            }, start);
          } else {
            // Some browsers round the adjacent binary64 values when serializing a range input.
            await page.evaluate((t) => window.ARC_GAP_DEBUG.setState({ t }), start);
          }
          const before = await state(page);
          await page.locator(target).focus();
          await page.locator(target).press(key);
          const after = await state(page);
          check(`bridge ${lang} / ${target} / ${start} then ${key} parks at ${expected}`,
            before.t === start && after.t === expected && after.at.bridge === expected
            && Boolean(after.bridge.exact) && !after.playing,
            JSON.stringify({ start: before.t, end: after.t, playing: after.playing }));
        }
      }
    }
    for (const t of [2, 3.999, adjacentRailValue(4, -1), 4]) {
      await page.evaluate((t) => {
        window.ARC_GAP_DEBUG.setState({ scene: 'collapse', mode: 'conjugate', lens: 'compilation', t });
      }, t);
      await settle(page);
      const shot = await state(page);
      const { nu, R, V, gram, dphi, exact } = shot.collapse.conjugate;
      const shown = await page.evaluate(() => {
        const text = (id) => document.getElementById(id).textContent;
        const tags = [...document.querySelectorAll('#stage .tag:not([hidden])')].map((tag) => tag.textContent);
        return { tags, legend: text('legend'), tour: text('tourBody'), rail: text('tau'), plot: text('plotTitle') };
      });
      const open = t !== 4;
      const expectedNu = t === 2 ? 0.5 : (4 - t) / 3;
      const phaseText = open ? 'ΔΦ = 2 arctan ν' : lang === 'zh' ? 'ΔΦ 无定义' : 'ΔΦ undefined';
      const cubedText = lang === 'zh' ? '腰半径立方' : 'cubed waist radius';
      check(`conjugate spindle ${lang} / ${viewport.width}px / t = ${t} has ${open ? 'two paths' : 'one path'}`,
        shot.at.collapse === t && shot.clock === t && close(nu, expectedNu)
        && (open ? nu > 0 && R > 0 && V > 0 && gram > 0 && dphi > 0 && close(dphi, 2 * Math.atan(expectedNu))
          : nu === 0 && R === 0 && V === 0 && gram === 0 && dphi === null)
        && Boolean(exact) === Number.isInteger(t)
        && shot.hud.sub.includes(phaseText) && shown.tour.includes(!open && lang === 'en' ? 'ΔΦ is undefined' : phaseText)
        && shown.plot.includes(cubedText) && shown.legend.includes('γ*') === open
        && (open ? shown.rail !== 'ν = 0' && !shown.tags.some((tag) => tag.includes('Ṽ = 0'))
          : shown.rail === 'ν = 0' && !shown.tags.includes('γ*'))
        && (viewport.width !== 1440 || (open ? shown.tags.some((tag) => tag.startsWith('ΔΦ ≈ '))
          : shown.tags.includes(phaseText))),
        JSON.stringify({ t, hud: shot.hud, shown, spindle: shot.collapse.conjugate }));
    }
    await page.context().close();
  }
}

for (const [preset, scene, station, id, expected] of CARDS) for (const lang of ['zh', 'en']) {
  const page = await openStill(T, BOOK, ID, preset, lang);
  const shot = await state(page);
  const reading = await page.locator(`#${id}`).textContent();
  check(`still ${lang} / ${scene} shows the exact parked reading`, shot.lang === lang && shot.preset === preset
    && shot.scene === scene && shot.t === station && !shot.playing && !shot[scene].moving
    && reading.includes(expected), JSON.stringify({ t: shot.t, reading }));
  if (scene === 'bridge') {
    const caption = await page.locator('#tourBody').textContent();
    check(`still ${lang} / bridge identifies the modified cochain at λ = 0`,
      shot.bridge.lam === 0 && shot.hud.big.includes('Σe = 3') && caption.includes('Σe = 3'),
      JSON.stringify({ hud: shot.hud.big, caption }));
  }
  await page.context().close();
}

check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
