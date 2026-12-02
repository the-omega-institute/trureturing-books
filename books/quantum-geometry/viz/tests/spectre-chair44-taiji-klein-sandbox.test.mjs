import { isDeepStrictEqual as same } from 'node:util';
import { openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'spectre-chair44-taiji-klein-sandbox';
const CARDS = [
  ['tile11-klein-stripes-to-spectre-s-arc-lock', 'stripes', 4, 'roTile', 'κ([1:1]) = 1/2 · σ = 1'],
  ['mystic-seven-plus-one-chiral-scale-flip', 'mystic', 2, 'roInfl', 'L = 2 · (55, 8) · 63 · 1'],
  ['chair44-seven-eighths-octant-superchair', 'chair', 4, 'roChair', 'λ = 1 · 7 + 1 = 8 · 8 × 7 = 56 · 24'],
  ['klein-solenoid-frustration-aperiodic-projection', 'solenoid', 4, 'roSol', 'θ = 720° · +1 · 1 + 8 + 63 + 496'],
  ['dimension-three-homochiral-lock-vs-4d-obstruction', 'audit', 1, 'roAudit', 'd = 3 · 3 + 1 · 7 + 1 · 15 + 1']
];
const OMEGA = 'D5/S3/Quantum/AURICOmega/';
const LEAN = [
  OMEGA + 'OmegaJetCalculus.kappa_jet_one',
  OMEGA + 'OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter',
  OMEGA + 'OmegaMatrixAndFractran.hurwitz_core_unit',
  OMEGA + 'OmegaSimplicialExactness.d1_d0',
  OMEGA + 'OmegaSimplicialExactness.d2_d1',
  OMEGA + 'OmegaSimplicialExactness.sum_d0_loop',
  OMEGA + 'OmegaSimplicialExactness.d2_eq_zero_iff',
  OMEGA + 'OmegaMatrixAndFractran.fractran_stable',
  OMEGA + 'OmegaCircleClosure.kappa_add_spread_eq_one',
  OMEGA + 'OmegaCircleClosure.cayley_circle_unit',
  OMEGA + 'OmegaComposeAndWitnesses.mat2_det_mul',
  OMEGA + 'OmegaMatrixAndFractran.cayley_hamilton',
  OMEGA + 'OmegaArithmeticHorizon.cf_convergent_determinant',
  'D5/S1/Scale/MinkowskiModelSet.minkowski_model_set_spec',
  'D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover',
  'D5/S3/Geometry/Rauzy/TribonacciNullBoundary.rauzyFractal_frontier_volume_zero',
  'D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle',
  'D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section',
  'D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift',
  'D5/S3/CompletionDynamics/GoldenMobius/GoldenHelixParityReadout.golden_helix_two_step_orientation_complete_state_distinct'
];

const close = (a, b, tolerance = 1e-9) => Math.abs(a - b) < tolerance;
const nearVector = (a, b) => a.length === b.length && a.every((x, i) => close(x, b[i]));
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
const sum = (values) => values.reduce((total, n) => total + n, 0);
const add = (a, b) => a.map((x, i) => x + b[i]);
const subtract = (a, b) => a.map((x, i) => x - b[i]);
const determinant = ([[a, b], [c, d]]) => a * d - b * c;

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });
const lab = await T.open(BOOK, ID, '?lang=en', { locale: 'en-US', reducedMotion: 'reduce' });
await settle(lab);
const state = (page) => page.evaluate(() => window.SPECTRE_KLEIN_DEBUG.state);
const readout = (id) => lab.locator(`#${id}`).textContent();
const click = async (selector) => {
  await lab.locator(selector).click();
  await settle(lab);
  return state(lab);
};
const bench = await lab.evaluate(() => window.SPECTRE_KLEIN_DEBUG.benchmarks());

await click('#infoBtn');
const evidence = await lab.evaluate(() => {
  const basis = [...document.querySelectorAll('#basis .lean')];
  const drawer = [...document.querySelectorAll('#drawerEvidence .lean')];
  return {
    boxes: basis.map((box) => ({
      classes: [...box.classList].sort().join(' '),
      gids: [...box.querySelectorAll('[data-lean-gid]')].map((link) => link.dataset.leanGid),
      axiomFree: box.querySelectorAll('.ok .af').length
    })),
    gidCount: document.querySelectorAll('#basis [data-lean-gid]').length,
    clones: drawer.length === basis.length && drawer.every((box, i) => box.isEqualNode(basis[i]))
  };
});
const expectedBoxes = [
  ...LEAN.map((gid, i) => ({ classes: 'lean', gids: [gid], axiomFree: Number(i < 8) })),
  ...['argued lean', 'lean model', 'lean num', 'lean open', 'lean open', 'lean open']
    .map((classes) => ({ classes, gids: [], axiomFree: 0 }))
];
check('the basis has 20 ordered Lean GIDs, eight axiom-free badges and six other evidence boxes',
  evidence.gidCount === LEAN.length && same(evidence.boxes, expectedBoxes), JSON.stringify(evidence.boxes));
check('the theory drawer clones all 26 evidence boxes in order',
  await lab.locator('#drawerEvidence').isVisible() && evidence.clones);
await click('#drawerClose');

// Walk the Tile(1, 1) boundary from its exterior turns, starting east.
const turns = [-60, 90, 60, -90, 60, 90, 60, -90, 60, 0, 60, 90, -60, 90];
const headings = turns.map((_, i) => (sum(turns.slice(0, i)) + 360) % 360);
const edges = headings.map((angle) => {
  const rad = angle * Math.PI / 180;
  return [Math.cos(rad), Math.sin(rad)];
});
const path = [[0, 0]];
for (const edge of edges) path.push(add(path.at(-1), edge));
const vertices = path.slice(0, -1);
const edgesA = headings.filter((angle) => angle % 60 === 0).length;
const edgesB = headings.filter((angle) => (angle - 90) % 60 === 0).length;
const area = sum(vertices.map((point, i) => determinant([point, path[i + 1]]))) / 2;
const [p, q] = [1, 1];
const kappa = q ** 2 / (p ** 2 + q ** 2);
const flat = await click('[data-sigma="0"]');
const { stripes } = flat;
check('Tile(1, 1) has 8 + 6 unit edges closing at the self-dual waist κ([1:1]) = 1/2',
  edgesA === 8 && edgesB === 6 && edges.length === 14 && nearVector(path.at(-1), [0, 0])
  && bench.tile.edges === edges.length && bench.tile.even === edgesA && bench.tile.odd === edgesB
  && bench.tile.closed && bench.tile.turn * 30 === sum(turns) && close(bench.tile.areaFloat, area)
  && same(stripes.dirs, headings.map((angle) => angle / 30)) && stripes.tile.length === vertices.length
  && stripes.tile.every((point, i) => nearVector(point, vertices[i]))
  && kappa === 1 / 2 && bench.waist.kappa === '1/2'
  && (await readout('roTile')).includes('κ([1:1]) = 1/2'));

// In the basis (A − B, B), the glide advances half the first period and reverses the second.
const [a, b] = stripes.lattice;
const period = subtract(a, b);
const linear = stripes.G.map((row) => row.slice(0, 2));
const reflect = (point) => linear.map((row) => dot(row, point));
const translation = stripes.G.map((row) => row[2]);
const glide = (point) => add(reflect(point), translation);
const glideLength = dot(translation, period) / Math.hypot(...period);
check('straight edges form a periodic pg cell with the Klein bottle side identifications',
  flat.scene === 'stripes' && stripes.sigma === 0 && stripes.mismatch === 0
  && stripes.eject.lift === 0 && stripes.eject.tilt === 0
  && close(determinant([a, b]), 2 * area) && close(bench.pg.det, 2 * area)
  && close(determinant(linear), -1) && nearVector(reflect(period), period)
  && nearVector(reflect(b), b.map((x) => -x)) && nearVector(glide(glide([0, 0])), period)
  && close(2 * glideLength, Math.hypot(...period)) && close(Math.abs(stripes.glide), glideLength)
  && [3, 4, 5].every((i) => nearVector(glide(vertices[i + 2]), vertices[i]))
  && bench.pg.glued && bench.pg.mapsOnto && bench.pg.preserves && !bench.pg.reflection
  && bench.pg.mirrors > 0 && bench.pg.mirrors < stripes.tiles
  && (await readout('roNote')).includes('closed Klein bottle'), JSON.stringify(bench.pg));

// Each lobe is a half ellipse with horizontal radius 1/4 and vertical radius σ/4.
const radius = 1 / 4;
// The sandbox's 4,000-point midpoint rule differs from the exact area by about 1.36e-6 at σ = 1.
const quadratureTolerance = 2e-6;
const arcHeight = (t, sigma) => {
  const centre = t < 1 / 2 ? radius : 1 - radius;
  const height = sigma * Math.sqrt(radius ** 2 - (t - centre) ** 2);
  return t < 1 / 2 ? height : -height;
};
for (const [station, fraction] of ['0', '1/4', '1/2', '3/4', '1'].entries()) {
  const sigma = station / 4;
  const mismatch = 4 * Math.PI * radius * (sigma * radius) / 2;
  const reversedEdgeMatches = [1 / 8, 1 / 4, 3 / 8].every((t) => close(arcHeight(t, sigma), -arcHeight(1 - t, sigma)));
  const mirrorMatches = close(arcHeight(radius, sigma), -arcHeight(radius, sigma));
  const { stripes: bent } = await click(`[data-sigma="${station}"]`);
  const read = await readout('roKey') ?? '';
  check(`σ = ${fraction} keeps same-hand edges flush and gives mirror mismatch σπ/8`,
    reversedEdgeMatches && mirrorMatches === (sigma === 0)
    && close(mismatch, sigma * Math.PI / 8) && close(bent.mismatch, mismatch)
    && close(bench.mismatch.exact * sigma, mismatch)
    && close(bench.mismatch.numeric, Math.PI / 8, quadratureTolerance)
    && bent.sigma === sigma && same(bent.exact, { station, sigma: fraction })
    && (bent.eject.lift > 0) === (sigma > 0) && (bent.eject.tilt > 0) === (sigma > 0)
    && read.includes(sigma === 0 ? 'ideal mirror profile area = 0' : `ideal mirror profile area ≈ ${mismatch.toFixed(3)}`), read);
}
const locked = await click('#lens');
check('the unfolding lens distinguishes ideal same-hand matching from the spaced drawing',
  locked.lens === 'unfolding' && locked.hud.sub.includes('the ideal mirror profiles differ and the ideal same-hand profiles match')
  && locked.hud.sub.includes('The drawing lifts the mirror tiles and spaces the tiles apart.'), locked.hud.sub);
await click('#lens');

const matrix = [[7, 6], [1, 1]];
const trace = matrix[0][0] + matrix[1][1];
const det = determinant(matrix);
const columns = matrix[0].map((_, j) => matrix.map((row) => row[j]));
const polynomial = matrix.map((row, i) => columns.map((col, j) => dot(row, col) - trace * row[j] + Number(i === j)));
const counts = [[1, 0]];
for (let level = 1; level <= 4; level++) counts.push(matrix.map((row) => dot(row, counts.at(-1))));
const pell = counts.map(([spectres, mystics]) => (spectres - 3 * mystics) ** 2 - 15 * mystics ** 2);
check('the Mystic substitution has trace 8, determinant 1, and satisfies M² − 8M + I = 0',
  trace === 8 && det === 1 && same(polynomial, [[0, 0], [0, 0]])
  && Number(bench.trace) === trace && bench.detPow.every((n) => Number(n) === det) && bench.cayleyHamilton);
check('five inflation counts satisfy the Pell invariant exactly',
  same(counts, [[1, 0], [7, 1], [55, 8], [433, 63], [3409, 496]])
  && same(bench.counts, counts.map((pair) => pair.map(String)))
  && pell.every((n) => n === 1) && same(bench.pell, pell.map(String)), JSON.stringify(bench.counts));

const reflectedHand = determinant([[-1, 0], [0, 1]]);
check('each of the three substitutions reverses orientation in all eight child maps',
  same(bench.kidDets, Array.from({ length: 3 }, () => Array(sum(counts[1])).fill(reflectedHand))),
  JSON.stringify(bench.kidDets));
for (const [level, [spectres, mystics]] of counts.slice(0, 4).entries()) {
  const { mystic, hud } = await click(`[data-level="${level}"]`);
  const hand = reflectedHand ** level;
  const tiles = spectres + 2 * mystics;
  const reading = await readout('roInfl');
  check(`Mystic level ${level} has ${spectres} Spectres, ${mystics} Mystics and hand ${hand}`,
    mystic.level === level && same(mystic.counts, [spectres, mystics].map(String)) && mystic.tiles === tiles
    && same(bench.levels[level], { S: spectres, M: mystics, polys: tiles, hands: [hand] })
    && hud.sub.includes(hand === -1 ? 'the magenta outline marks a level with negative root-relative frame' : 'the cyan outline marks a level with positive root-relative frame')
    && reading === `L = ${level} · (${spectres}, ${mystics}) · ${spectres + mystics} · ${pell[level]}`,
    JSON.stringify({ reading, hud: hud.sub, level: bench.levels[level] }));
}

// At fractional rail positions the old boundary remains while the next patch is drawn.
for (const lang of ['zh', 'en']) {
  await click(`[data-lang-set="${lang}"]`);
  for (const v of [0, 0.25, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.5, 3]) {
    await lab.locator('#now').evaluate((rail, value) => {
      rail.value = String(value);
      rail.dispatchEvent(new Event('input', { bubbles: true }));
    }, v);
    await settle(lab);
    const { mystic, lang: actualLang } = await state(lab);
    const k = Math.floor(v);
    const next = Math.ceil(v);
    const [spectres, mystics] = counts[next];
    const col = lang === 'zh' ? (k % 2 ? '品红' : '青色') : (k % 2 ? 'magenta' : 'cyan');
    const sign = k % 2 ? '−1' : '+1';
    const note = await readout('presetNote');
    const fig = await lab.evaluate((t) => window.SPECTRE_KLEIN_DEBUG.noteAt(t).fig, v);
    const stage = await lab.locator('#stage').textContent();
    const expectedLevel = next === k ? `L = ${k}` : lang === 'zh' ? `组装第 ${next} 层` : `Assembling level ${next}`;
    const expectedCounts = lang === 'zh' ? new RegExp(`${spectres} 块(?:青色)?幽灵`) : new RegExp(`\\b${spectres} (?:cyan )?Spectre${spectres === 1 ? '' : 's'}\\b`);
    const expectedPairs = lang === 'zh' ? new RegExp(`${mystics} 对(?:紫色)?神秘砖`) : new RegExp(`\\b${mystics} (?:violet )?Mystic pair${mystics === 1 ? '' : 's'}\\b`);
    check(`Mystic ${lang} at L = ${v} shows the completed outline and actual patch counts`,
      actualLang === lang && mystic.k === k && mystic.level === next
      && mystic.outline === [14, 46, 182, 758][k]
      && mystic.tiles === spectres + 2 * mystics && same(mystic.counts, [spectres, mystics].map(String))
      && note.includes(col) && note.includes(sign) && stage.includes(lang === 'zh' ? `相对根标架 · ${sign}` : `Relative to root frame · ${sign}`)
      && fig[lang].includes(col) && fig[lang].includes(sign) && expectedCounts.test(fig[lang]) && expectedPairs.test(fig[lang])
      && expectedCounts.test(note) && expectedPairs.test(note)
      && (next === k || note.includes(lang === 'zh' ? `第 ${next} 层` : `Level ${next} is assembling`))
      && (await readout('roInfl')).startsWith(`${expectedLevel} · (${spectres}, ${mystics}) · ${spectres + mystics} · ${pell[next]}`),
      JSON.stringify({ v, note, fig, level: mystic.level, outline: mystic.outline, counts: mystic.counts }));
  }
}

function grid(dimension, width) {
  return Array.from({ length: width ** dimension }, (_, n) =>
    Array.from({ length: dimension }, (_, axis) => Math.floor(n / width ** axis) % width));
}

function boundaryPanels(cells) {
  // Every cell contributes two faces per axis. Each face shared by adjacent cells cancels twice.
  const adjacent = cells.flatMap((cell, i) => cells.slice(i + 1)
    .filter((other) => sum(subtract(cell, other).map(Math.abs)) === 1)).length;
  return 2 * (cells.length * cells[0].length - adjacent);
}

const dimensions = [2, 3, 4].map((d) => {
  const unitBox = grid(d, 2);
  const chair = unitBox.filter((cell) => cell.some((x) => x === 0));
  const doubled = grid(d, 4).filter((cell) => cell.some((x) => x < 2));
  return { d, unitBox, chair, doubled, panels: boundaryPanels(chair), outside: boundaryPanels(doubled) };
});
const { chair: cubes, unitBox, doubled, panels } = dimensions[1];
const inPocket = unitBox.filter((cell) => cell.every((x) => x === 1));
const hasOffset = ({ offset }) => offset.some((component) => component !== 0);
const { chair } = await click('[data-lam="4"]');
const outer = chair.pieces.filter((piece) => piece.kind === 'outer');
const centre = chair.pieces.filter((piece) => piece.kind === 'centre');
const pockets = cubes.map((octant) => octant.map((x) => x + 1));
const cellKeys = (cells) => cells.map((cell) => cell.join(',')).sort();
check('seven outer chairs and the central chair cover the doubled chair once per cell',
  cubes.length === 7 && inPocket.length === 1 && cubes.length + inPocket.length === 8 && panels === 24
  && chair.lambda === 1 && chair.mode === 'homochiral' && chair.seated === unitBox.length
  && outer.length === cubes.length && centre.length === 1 && same(cellKeys(centre[0].cubes), cellKeys(pockets))
  && chair.pieces.every((piece) => piece.cubes.length === cubes.length && !hasOffset(piece))
  && same(cellKeys(chair.pieces.flatMap((piece) => piece.cubes)), cellKeys(doubled))
  && (await readout('roChair')) === `λ = 1 · 7 + 1 = 8 · 8 × 7 = ${doubled.length} · ${panels}`
  && (await readout('roKey')).includes('8/8 seated'));
const mirror = await click('[data-mode="mirror"]');
const displaced = mirror.chair.pieces.filter(hasOffset);
check('the mirror defect leaves one outer chair off its seat at full assembly',
  mirror.chair.mode === 'mirror' && mirror.chair.lambda === 1 && mirror.chair.seated === unitBox.length - 1
  && displaced.length === 1 && displaced[0].kind === 'outer'
  && dot(displaced[0].offset, displaced[0].o.map((x) => 2 * x - 1)) > 0
  && (await readout('roKey')).includes('7/8 seated') && mirror.hud.sub.includes('mirror chair'), mirror.hud.sub);

// The slider's step rounds this position to 4; the debug rail entry preserves it.
const nearEndRail = 3.99999999;
for (const mode of ['homochiral', 'mirror']) {
  await click(`[data-mode="${mode}"]`);
  const { t, chair: nearEnd } = await lab.evaluate((v) => window.SPECTRE_KLEIN_DEBUG.setRail(v), nearEndRail);
  check(`the ${mode} chair keeps every carrier offset just before full assembly`,
    t === nearEndRail && nearEnd.lambda === nearEndRail / 4 && nearEnd.mode === mode
    && nearEnd.seated === 0 && nearEnd.pieces.length === unitBox.length
    && nearEnd.pieces.every((piece) => piece.offset.every(Number.isFinite) && hasOffset(piece))
    && (await readout('roKey')).includes('0/8 seated'),
    JSON.stringify({ t, seated: nearEnd.seated, offsets: nearEnd.pieces.map((piece) => piece.offset) }));
}

// At the throat the u tangent is azimuthal. The v tangent has radial and vertical
// components cos(u/2) and sin(u/2) + 2cos(u/2), so their cross product gives this normal.
function throatNormal(laps) {
  const angle = laps * 2 * Math.PI;
  const radial = Math.cos(angle / 2);
  const vertical = Math.sin(angle / 2) + 2 * radial;
  const normal = [vertical * Math.cos(angle), vertical * Math.sin(angle), -radial];
  return normal.map((x) => x / Math.hypot(...normal));
}

const shells = counts.slice(0, 4).map(sum);
const marks = sum(shells);
check('the spiral shells use S + M at each level for a total of 568 marks',
  same(shells, [1, 8, 63, 496]) && marks === 568 && same(bench.shells, shells) && bench.marks === marks);
const { solenoid: start } = await click('[data-phase="0"]');
for (const laps of [1, 2]) {
  const degrees = 360 * laps;
  const normalDot = dot(throatNormal(0), throatNormal(laps));
  const sign = (-1) ** laps;
  const { solenoid, hud } = await click(`[data-phase="${2 * laps}"]`);
  const shown = shells.map((count, level) => level <= 2 * laps ? count : 0);
  const visible = shown.filter(Boolean);
  const reading = await readout('roSol');
  check(`at ${degrees}° the Klein throat closes with normal sign ${sign}`,
    close(normalDot, sign) && solenoid.phase === degrees && solenoid.fold === 'twisted'
    && nearVector(solenoid.walker, start.walker) && close(solenoid.normalDot, normalDot)
    && bench.returns[laps - 1].laps === laps && close(bench.returns[laps - 1].dot, normalDot)
    && same(solenoid.shown, shown) && hud.sub.includes(`${visible.join(' + ')} = ${sum(visible)} marks`)
    && reading === `θ = ${degrees}° · ${sign === -1 ? '−1' : '+1'} · ${visible.join(' + ')}`, reading);
}
const untwisted = await click('[data-fold="untwisted"]');
check('the comparison grid draws the same marks at one height',
  untwisted.solenoid.fold === 'untwisted' && untwisted.solenoid.phase === 720
  && same(untwisted.solenoid.shown, shells)
  && untwisted.hud.sub.includes(`${marks} violet marks are drawn on a square grid at one height.`), untwisted.hud.sub);

const stageLabels = () => lab.locator('#stage .tag:not([hidden])').allTextContents();
const legendText = (colour) => lab.locator(`#legend span:has(.sw.${colour})`).textContent();
for (const lang of ['zh', 'en']) {
  await click(`[data-lang-set="${lang}"]`);
  const zh = lang === 'zh';
  const even = zh ? '偶数层' : 'even shells';
  const odd = zh ? '奇数层' : 'odd shells';
  const grid = zh ? '同高方格标记' : 'grid marks';
  await click('[data-fold="twisted"]');
  await click('[data-phase="0"]');
  const startLabels = await stageLabels();
  const startNote = await readout('presetNote');
  await click('[data-phase="4"]');
  const endLabels = await stageLabels();
  const shellLegend = [(await legendText('cy')).includes(even), (await legendText('mg')).includes(odd), (await legendText('vi')).includes(grid)];
  await click('[data-fold="untwisted"]');
  const gridLegend = [(await legendText('cy')).includes(even), (await legendText('mg')).includes(odd), (await legendText('vi')).includes(grid)];
  check(`the ${lang} shell labels and legend follow the phase and selected layout`,
    startLabels.includes('1') && !startLabels.some((label) => label.includes('496'))
    && startNote.includes(zh ? '一个青色标记' : 'one cyan mark')
    && endLabels.includes(shells.join(' + ')) && same(shellLegend, [true, true, false])
    && same(gridLegend, [false, false, true]), JSON.stringify({ startLabels, endLabels, startNote, shellLegend, gridLegend }));

  const outerLegend = zh ? '外椅' : 'outer chairs';
  const outerTag = zh ? '外椅' : 'outer';
  const magentaLegend = lab.locator('#legend span:has(.sw.mg)');
  await click('[data-lam="4"]');
  await click('[data-mode="homochiral"]');
  check(`the ${lang} homochiral assembly labels seven cyan outer chairs`,
    (await legendText('cy')) === `${outerLegend} · 7`
    && (await stageLabels()).includes(`${outerTag} · 7`)
    && (await magentaLegend.count()) === 0);
  await click('[data-mode="mirror"]');
  check(`the ${lang} mirror assembly labels six cyan outer chairs and one magenta chair`,
    (await legendText('cy')) === `${outerLegend} · 6`
    && (await stageLabels()).includes(`${outerTag} · 6`)
    && (await legendText('mg')) === (zh ? '镜像椅 · 1' : 'mirror chair · 1')
    && (await stageLabels()).includes(zh ? '镜像椅' : 'mirror chair'));

  const { hud } = await click('[data-dim="0"]');
  const spectre = zh ? '幽灵砖' : 'Spectre';
  const tag = `d = 2 · ${spectre} 7 + 1 = 8`;
  const { fig } = await lab.evaluate(() => window.SPECTRE_KLEIN_DEBUG.noteAt(0));
  const chairCounts = await readout('roAudit');
  check(`the ${lang} pedestal identifies the Spectre and the separate readout counts undecorated chairs`,
    (await stageLabels()).includes(tag) && hud.big.includes(tag)
    && fig[lang].includes(tag) && chairCounts === 'd = 2 · 3 + 1 · 7 + 1 · 15 + 1'
    && hud.sub.includes(zh ? '7 + 1 = 8 个超砖单元' : '7 + 1 = 8 metatiles'), JSON.stringify({ hud, fig, chairCounts }));
}

for (const [station, { d, chair: cells, unitBox: box, doubled: target, panels: faces, outside }] of dimensions.entries()) {
  const { audit } = await click(`[data-dim="${station}"]`);
  const expected = { d, chair: cells.length, panels: faces, pieces: box.length, cubes: target.length, exact: true, outside };
  const reading = await readout('roAudit');
  check(`d = ${d} has ${cells.length} hyperchair cells and ${faces} boundary panels`,
    cells.length === [3, 7, 15][station] && faces === [8, 24, 64][station]
    && audit.dim === d && same(audit.dims[station], expected) && same(bench.dims[station], expected)
    && reading === `d = ${d} · 3 + 1 · 7 + 1 · 15 + 1`, JSON.stringify({ reading, dim: audit.dims[station] }));
}
await lab.context().close();

for (const [preset, scene, station, id, expected] of CARDS) {
  for (const lang of ['zh', 'en']) {
    const page = await openStill(T, BOOK, ID, preset, lang);
    const shot = await state(page);
    const reading = await page.locator(`#${id}`).textContent();
    check(`still ${lang} / ${scene} shows its parked reading`,
      shot.lang === lang && shot.preset === preset && shot.scene === scene && shot.t === station
      && shot[scene].k === station && !shot.playing && !shot.blending && !shot[scene].moving
      && reading.includes(expected), JSON.stringify({ preset: shot.preset, lang: shot.lang, t: shot.t, reading }));
    await page.context().close();
  }
}

check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
