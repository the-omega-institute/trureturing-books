import { isDeepStrictEqual } from 'node:util';
import { readFile } from 'node:fs/promises';
import { cjkLeftovers, openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'octarcon-klein64-holographic-blueprint-dissector';
const cards = [
  'octant-convex-64-mesh-and-six-prime-lock',
  'taiji-klein-waist-parity-and-throat-reflux',
  'chair44-density-matrix-and-unimodular-clock',
  'coupled-metric-horizon-and-theta-voucher-flow',
  'nine-tier-octarcon-klein64-master-blueprint'
];
const T = await session();
await stageFirstChecks(T, BOOK, ID, { solid: true });
const { page, check } = T;

const json = (value) => JSON.stringify(value, (_, item) => typeof item === 'bigint' ? String(item) : item);
function equal(label, actual, expected) {
  check(label, isDeepStrictEqual(actual, expected), `got ${json(actual)}, expected ${json(expected)}`);
}
function gcd(a, b) {
  while (b !== 0n) [a, b] = [b, a % b];
  return a < 0n ? -a : a;
}
function ratio(n, d) {
  if (d === 0n) throw new Error('Zero denominator');
  const divisor = gcd(n, d) * (d < 0n ? -1n : 1n);
  return `${n / divisor}/${d / divisor}`;
}
const fraction = (pair) => ratio(...pair.map(BigInt));
const sum = (xs) => xs.reduce((a, b) => a + b, 0n);
const dot = (a, b) => sum(a.map((x, i) => x * b[i]));
const cross = (a, b) => a.map((_, i) => a[(i + 1) % 3] * b[(i + 2) % 3] - a[(i + 2) % 3] * b[(i + 1) % 3]);
const normSquared = (x) => dot(x, x);
const determinant = ([a, b, c]) => dot(a, cross(b, c));
const vertexKey = (v) => v.join(',');
const cellKey = (cell) => cell.map(vertexKey).sort().join('|');
const gram = (cell) => ratio(determinant(cell) ** 2n, cell.map(normSquared).reduce((a, b) => a * b));
const kappa = (a, b) => ratio(dot(a, b) ** 2n, normSquared(a) * normSquared(b));

function primeFactors(n) {
  const factors = [];
  for (let d = 2n; d * d <= n; d++) {
    while (n % d === 0n) {
      factors.push(d);
      n /= d;
    }
  }
  if (n > 1n) factors.push(n);
  return factors;
}

const data = await page.evaluate(() => {
  const p = window.__OCTARCON_64__;
  return {
    levels: p.levels(), cells: Array.from({ length: 5 }, (_, level) => p.cells(level)),
    halt: p.halt(), beats: p.beats(), jw: p.jordanWigner(), swap: p.swap(),
    ledgers: p.ledgers(), densities: p.ledgers().map((row, state) => row.map((_, eta) => p.rho(state, eta))),
    clock: p.clockM(), cayley: p.cayley(), lift: p.lift(2, 2), voucher: p.voucher(0, 4, 2),
    stations: p.stations(), names: p.names()
  };
});

// Build each subdivision from the three projective axis rays. Give each
// corner child the two incident midpoints. The central child uses the
// midpoints in cyclic order, so each shared edge has opposite orientations.
let cells = [[[1n, 0n, 0n], [0n, 1n, 0n], [0n, 0n, 1n]]];
function cornerAngle(a, b, c) {
  const ab = cross(a, b);
  const ac = cross(a, c);
  return Math.atan2(Math.sqrt(Number(normSquared(cross(ab, ac)))), Number(dot(ab, ac)));
}
const parentExcess = ratio(3n - 2n, 4n); // Each corner contributes one right angle.
let mesh;
let sixPrimes;
for (let level = 0; level <= 4; level++) {
  const actual = data.levels[level];
  const expectedCount = 4n ** BigInt(level);
  equal(`L = ${level}: cell count`, [actual.cells, data.cells[level].length], Array(2).fill(Number(expectedCount)));
  equal(`L = ${level}: all projected triangles and exact Gram determinants`,
    data.cells[level].map(({ v, gram }) => `${cellKey(v)}=${fraction(gram)}`).sort(),
    cells.map((cell) => `${cellKey(cell)}=${gram(cell)}`).sort());

  const vertices = new Map();
  const gramValues = new Set();
  const edgeValues = new Set();
  let positive = 0;
  let excess = 0;
  for (const cell of cells) {
    const [a, b, c] = cell;
    for (const v of cell) vertices.set(vertexKey(v), v);
    gramValues.add(gram(cell));
    for (const [u, v] of [[a, b], [b, c], [c, a]]) edgeValues.add(kappa(u, v));
    positive += Number(determinant(cell) > 0n);
    excess += cornerAngle(a, b, c) + cornerAngle(b, c, a) + cornerAngle(c, a, b) - Math.PI;
  }
  equal(`L = ${level}: positive Gram counts and distinct Gram and edge overlaps`,
    [actual.positive, actual.species, actual.edgeSpecies], [positive, gramValues.size, edgeValues.size]);
  check(`L = ${level}: spherical excess adds to the parent's ${parentExcess} turn`,
    Math.abs(excess / (2 * Math.PI) - 1 / 4) < 1e-12 &&
    Math.abs(actual.excess - excess / (2 * Math.PI)) < 1e-12, `reported ${actual.excess} turns`);

  const primes = [...new Set([...vertices.values()].flatMap((v) => primeFactors(normSquared(v))))].map(Number).sort((a, b) => a - b);
  const gaps = [];
  for (let candidate = 2; candidate < (primes.at(-1) ?? 2); candidate++) {
    if (primeFactors(BigInt(candidate)).length === 1 && !primes.includes(candidate)) gaps.push(candidate);
  }
  equal(`L = ${level}: primes from vertex norms and gaps up to the largest prime`, [actual.primes, actual.gaps], [primes, gaps]);
  if (level === 3) {
    mesh = cells;
    sixPrimes = primes.map(BigInt);
    equal('L = 3: 64 positive cells, 15 Gram values, 19 edge overlaps and six contiguous primes',
      [positive, gramValues.size, edgeValues.size, primes, gaps, actual.contiguous],
      [64, 15, 19, [2, 3, 5, 7, 11, 13], [], true]);
  }
  if (level === 4) {
    equal('L = 4: counterfactual gaps', [gaps, actual.contiguous], [[31, 37, 47], false]);
    break;
  }

  cells = cells.flatMap((cell) => {
    const midpoint = cell.map((a, i) => a.map((x, j) => x + cell[(i + 1) % 3][j]));
    const corners = cell.map((v, i) => [v, midpoint[i], midpoint[(i + 2) % 3]]);
    return [...corners, midpoint];
  });
}

const primorial = sixPrimes.reduce((a, b) => a * b);
const program = [[122n, 59n], [1005n, 61n], [1001n, 67n]];
const step = (n) => {
  const rule = program.find(([p, q]) => (p * n) % q === 0n);
  return rule ? (n * rule[0]) / rule[1] : null;
};
const runs = [59n];
while (runs.length < 8) runs.push(step(runs.at(-1)) ?? runs.at(-1));
equal('FRACTRAN: exact trajectory and six-prime halting register', data.halt.runs.map(BigInt), runs);
equal('FRACTRAN: first halt after three steps and no further applicable rule',
  [runs.slice(0, 4), data.halt.haltAt, step(primorial), data.halt.stable, data.halt.matches],
  [[59n, 122n, 2010n, 30030n], 3, null, true, true]);

// Powers lie in the two-dimensional algebra w + u(i + j + k).
// The square of i + j + k is -3, so multiplication by r has this recurrence.
let w = 1n;
let u = 0n;
for (let beat = 0; beat <= 12; beat++) {
  const den = 2n ** BigInt(beat);
  const { num, den: reportedDen, unitNorm, kspin } = data.beats[beat];
  equal(`Spinor beat ${beat}: four coordinates, unit norm and overlap with 1`,
    [num.map((x) => ratio(BigInt(x), BigInt(reportedDen))), unitNorm, fraction(kspin)],
    [[w, u, u, u].map((x) => ratio(x, den)), w ** 2n + 3n * u ** 2n === den ** 2n, ratio(den + w, 2n * den)]);
  if (beat === 3 || beat === 6) equal(`r^${beat}: scalar endpoint`, [w / den, u], [beat === 3 ? -1n : 1n, 0n]);
  [w, u] = [w - 3n * u, w + u];
}

// Apply each Jordan-Wigner operator to occupation basis vectors. Zero
// amplitudes stay zero under composition, including attempted double lowering.
const modes = 3;
const dimension = 2 ** modes;
const basis = Array.from({ length: dimension }, (_, index) => ({ index, amplitude: 1n }));
function applyFermion(mode, raising, { index, amplitude }) {
  const mask = 1 << (modes - 1 - mode);
  if (Boolean(index & mask) === raising) return { index, amplitude: 0n };
  const prefix = (index >> (modes - mode)).toString(2).replace(/0/g, '').length;
  return { index: index ^ mask, amplitude: amplitude * (-1n) ** BigInt(prefix) };
}
function antiCommutes(modeA, raiseA, modeB, raiseB, identity) {
  return basis.every((v) => {
    const ab = applyFermion(modeA, raiseA, applyFermion(modeB, raiseB, v));
    const ba = applyFermion(modeB, raiseB, applyFermion(modeA, raiseA, v));
    return basis.every(({ index }) =>
      (index === ab.index ? ab.amplitude : 0n) + (index === ba.index ? ba.amplitude : 0n) ===
      (identity && index === v.index ? 1n : 0n));
  });
}
const modeIndices = [0, 1, 2];
const car = modeIndices.filter((i) => antiCommutes(i, false, i, true, true)).length;
const nil = modeIndices.filter((i) => basis.every((v) => applyFermion(i, false, applyFermion(i, false, v)).amplitude === 0n)).length;
const pairs = [[0, 1], [0, 2], [1, 2]];
const anti = pairs.filter(([i, j]) => antiCommutes(i, false, j, false, false)).length;
equal('Jordan-Wigner: on-site CAR, nilpotence and distinct-mode anticommutation',
  data.jw, { N: modes, D: dimension, car, nil, anti, pairs: pairs.length });

const originalCells = new Set(mesh.map(cellKey));
const reversed = mesh.map((cell) => cell.map(([x, y, z]) => [y, x, z]));
equal('Mobius flip: bijection of 64 cells, negative orientation and unchanged Gram determinants', data.swap, {
  count: mesh.length,
  onto: new Set(reversed.map(cellKey)).size === mesh.length ? reversed.filter((cell) => originalCells.has(cellKey(cell))).length : 0,
  flipped: reversed.filter((cell) => determinant(cell) < 0n).length,
  kept: reversed.filter((cell, i) => gram(cell) === gram(mesh[i])).length
});

const amplitudes = [
  [1n, 1n, 1n, 1n, 1n, 1n, 1n, 1n],
  [2n, 1n, 1n, 1n, 1n, 1n, 1n, 0n],
  [2n, 2n, 1n, 1n, 1n, 1n, 0n, 0n]
];
const stops = [0n, 1n, 2n, 3n, 4n];
amplitudes.forEach((psi, k) => {
  const n2 = normSquared(psi);
  const diagNumerator = sum(psi.map((x) => x ** 4n));
  const offNumerator = n2 ** 2n - diagNumerator;
  equal(`Integer state ${k + 1}: five dephasing stops`, data.ledgers[k].length, stops.length);
  for (const stop of stops) {
    const ledger = data.ledgers[k][Number(stop)];
    const rho = data.densities[k][Number(stop)];
    const denom = 16n * n2 ** 2n;
    const purity = 16n * diagNumerator + (4n - stop) ** 2n * offNumerator;
    const entropy = denom - purity;
    const expectedRho = psi.map((x, i) => psi.map((y, j) => ratio(x * y * (i === j ? 4n : 4n - stop), 4n * n2)));
    equal(`State ${k + 1}, eta = ${ratio(stop, 4n)}: each density matrix entry`,
      rho.map((row) => row.map(fraction)), expectedRho);
    equal(`State ${k + 1}, eta = ${ratio(stop, 4n)}: trace, pinching and conserved ledger`,
      [ledger.eta, ledger.trace, ledger.diag, ledger.off, ledger.P, ledger.S, ledger.closed, ledger.sum].map(fraction),
      [ratio(stop, 4n), ratio(sum(psi.map((x) => x ** 2n)), n2), ratio(diagNumerator, n2 ** 2n),
        ratio((4n - stop) ** 2n * offNumerator, denom), ratio(purity, denom),
        ratio(entropy, denom), ratio(stop * (8n - stop) * offNumerator, denom), ratio(purity + entropy, denom)]);
  }
});
const socket = 2n ** 3n;
const carrier = 4n ** 3n - socket;
equal('Chair44: every diagonal entry has a socket, every off-diagonal entry has a carrier cell',
  [BigInt(data.densities[0][0].flat().length), carrier, socket], [64n, 8n * 7n, 8n]);

const matrix = [[7n, 6n], [1n, 1n]];
const orbit = [[7n, 1n]];
for (let i = 0; i < 2; i++) orbit.push(matrix.map((row) => dot(row, orbit[i])));
const det2 = ([a, b], [c, d]) => a * d - b * c;
equal('Unimodular clock: matrix, trace, determinant and exact projective orbit', {
  matrix: data.clock.M.map((row) => row.map(BigInt)), trace: BigInt(data.clock.trace),
  determinant: BigInt(data.clock.det), orbit: data.clock.orbit.map((row) => row.map(BigInt)),
  cross: data.clock.crossDet.map(BigInt)
}, { matrix, trace: matrix[0][0] + matrix[1][1], determinant: det2(...matrix), orbit,
  cross: orbit.slice(1).map((point, i) => det2(orbit[i], point)) });

equal('Cayley circle: five stops', data.cayley.length, stops.length);
for (const p of stops) {
  const q = 4n;
  const x = q ** 2n - p ** 2n;
  const y = 2n * p * q;
  const d = q ** 2n + p ** 2n;
  const { nu, X, Y, sum, rOver } = data.cayley[Number(p)];
  equal(`Cayley nu = ${ratio(p, q)}: clock rate, radius factor and unit circle`,
    [...[nu, X, Y, sum].map(fraction), rOver === null ? null : fraction(rOver)],
    [ratio(p, q), ratio(x, d), ratio(y, d), ratio(x ** 2n + y ** 2n, d ** 2n), y === 0n ? null : ratio(d ** 2n, y ** 2n)]);
}

const entropyEighths = carrier / socket;
const taxEighths = 1n;
const principalEighths = 2n;
equal('Uniform horizon: purity equals epsilon_self and entropy is the lost share',
  [fraction(data.ledgers[0][4].P), fraction(data.ledgers[0][4].S)], [ratio(1n, socket), ratio(entropyEighths, socket)]);
equal('Voucher: 5/8 below, 3/8 above and an increase of 1/8',
  [data.voucher.issued, data.voucher.covered, ...[data.voucher.low, data.voucher.up, data.voucher.dS].map(fraction)],
  [true, true, ratio(entropyEighths - principalEighths, socket),
    ratio(principalEighths + taxEighths, socket), ratio(taxEighths, socket)]);
// At nu = 1/2 the clock rate is 3/5. Add the voucher 1/4
// before inverting the static clock relation a^2 = 1 - r_s/r'.
const boosted = 3n * 4n + 5n;
const boostDen = 5n * 4n;
equal('Voucher turning point: r prime over r_s', [fraction(data.lift.a), data.lift.escape, fraction(data.lift.rOver)],
  [ratio(boosted, boostDen), false, ratio(boostDen ** 2n, boostDen ** 2n - boosted ** 2n)]);

const stationKeys = ['qp3', 'e18', 'l3', 'kOmega', 'spin', 'split', 'clock', 'thermo', 'theta'];
equal('Master Specification: nine station keys in order', data.stations.map((s) => s.key), stationKeys);
equal('Four contexts: subdivision, throat, squarefree divisors and Chair44 share (64, 1/2)',
  [data.names.common, data.names.names.map(({ key, factor: [count, half] }) => [key, BigInt(count), fraction(half)])],
  [true, [
    ['octarcon', BigInt(mesh.length), ratio(1n, 1n + 1n ** 2n)],
    ['klein64', BigInt(reversed.length), ratio(1n ** 2n, 1n ** 2n + 1n ** 2n)],
    ['kleinoplex', 2n ** BigInt(primeFactors(primorial).length), ratio(2n ** 2n, 2n ** 2n + 2n ** 2n)],
    ['taiji', carrier + socket, ratio(1n, 2n)]
  ]]);

const state = (p = page) => p.evaluate(() => window.__OCTARCON_64__.state);
async function click(selector) {
  await page.locator(selector).click();
  await settle(page);
  return state();
}
async function openCard(card) {
  await T.goto(BOOK, ID, `?lang=en&preset=${card}`);
  await settle(page);
}
async function handleKey(key) {
  await page.locator('#stageHandle').press(key);
  await settle(page);
  return state();
}

await openCard(cards[0]);
const evidence = await page.evaluate(() => {
  const relative = (selector) => [...document.querySelectorAll(selector)]
    .map((a) => a.getAttribute('href'))
    .filter((href) => href?.startsWith('../../zh/') || href?.startsWith('../../en/'));
  return {
    basis: relative('#basis .lean.open a'),
    drawer: relative('#drawer a'),
    axioms: [...document.querySelectorAll('#basis a[data-lean-gid]')].map((a) => ({
      gid: a.dataset.leanGid, empty: !!a.closest('.lean').querySelector('.af')
    }))
  };
});
const proven = await page.evaluate(async () => {
  const response = await fetch('../assets/trureturing.json');
  if (!response.ok) throw new Error('The resolved Lean lock is unavailable');
  return (await response.json()).declarations;
});
equal('Evidence: 26 distinct frozen declarations, with 10 empty axiom records and 16 general records',
  [new Set(evidence.axioms.map(({ gid }) => gid)).size, evidence.axioms.filter(({ empty }) => empty).length,
    evidence.axioms.filter(({ empty }) => !empty).length], [26, 10, 16]);
for (const { gid, empty } of evidence.axioms) {
  const declaration = proven[gid];
  check(`Frozen evidence ${gid} matches its axiom badge`,
    declaration?.kind === 'theorem' && empty === (Array.isArray(declaration.axioms) && declaration.axioms.length === 0),
    json({ kind: declaration?.kind, axioms: declaration?.axioms, empty }));
}

const bookRoot = new URL('../../', import.meta.url);
equal('All three open problems link to both editions', new Set(evidence.basis).size, 6);
equal('The drawer links to the open problems and both editions of the chapter', new Set(evidence.drawer).size, 8);
for (const href of new Set([...evidence.basis, ...evidence.drawer])) {
  const target = /^\.\.\/\.\.\/(zh|en)\/([a-z0-9-]+)\.html#([a-z0-9-]+)$/.exec(href);
  if (!check(`${href}: a relative edition link with a fragment`, target !== null)) continue;
  const [, lang, slug, fragment] = target;
  const md = new URL(`${lang}/${slug}.md`, bookRoot);
  try {
    const source = await readFile(md, 'utf8');
    const problem = new RegExp(String.raw`^\s*:{3,}\s*\{\.problem\s+#${fragment}(?:[\s}])`, 'm');
    check(`${href}: target exists in ${lang}/${slug}.md`, source.includes(`{#${fragment}}`) || problem.test(source));
  } catch (error) {
    check(`${href}: read the target Markdown`, false, error.message);
  }
}

const layers = ['mesh', 'klein', 'chair'];
const layerSelectors = (layer) => [`#layerChips [data-layer="${layer}"]`, `#hudTr [data-hud-layer="${layer}"]`];
const pressed = (selectors) => Promise.all(selectors.map((selector) => page.locator(selector).getAttribute('aria-pressed')));
for (const layer of layers) {
  const [chip, hud] = layerSelectors(layer);
  if (layer === 'mesh') await click(layerSelectors('klein')[0]);
  const initial = (await state()).layers[layer];
  const toggled = await click(chip);
  equal(`${layer}: panel changes the layer and both buttons reflect it`,
    [toggled.layers[layer], ...await pressed([chip, hud])], [!initial, String(!initial), String(!initial)]);
  const restored = await click(hud);
  equal(`${layer}: stage button restores the layer and both buttons reflect it`,
    [restored.layers[layer], ...await pressed([chip, hud])], [initial, String(initial), String(initial)]);
}
await click(layerSelectors('klein')[0]);
const lastLayer = await click(layerSelectors('mesh')[1]);
equal('The stage keeps its last holographic layer', lastLayer.layers, { mesh: true, klein: false, chair: false });
for (const expected of [true, false]) {
  const current = await click('#cutBtn');
  equal('Cross-section cut updates the state and both buttons', [current.cut, ...await pressed(['#cutBtn', '#hudCut'])],
    [expected, String(expected), String(expected)]);
}

await openCard(cards[1]);
await handleKey('Home');
for (let p = 1; p <= 4; p++) {
  const current = await handleKey('ArrowRight');
  const parity = (-1n) ** BigInt(p);
  const register = parity === -1n ? primorial : 2n ** BigInt(sixPrimes.length);
  const factors = primeFactors(register);
  const mobius = new Set(factors).size === factors.length ? (-1n) ** BigInt(factors.length) : 0n;
  const { klein } = current;
  equal(`Throat pass ${p}: signed lift, Pauli cancellation, register and Mobius weight`,
    [current.t, klein.p, klein.turn, BigInt(klein.sign), BigInt(klein.amp), BigInt(klein.register), BigInt(klein.mu), klein.rotorOk],
    [p, p, 360 * p, parity, 1n + parity, register, mobius, true]);
}

await openCard(cards[2]);
const handle = page.locator('#stageHandle');
const start = await handle.boundingBox();
check('The density ruler exposes a draggable stage handle', start !== null);
if (start) {
  const dragTargets = await page.evaluate(() => [1, 4].map((t) => window.__OCTARCON_64__.dragTarget(t)));
  await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
  await page.mouse.down();
  for (const [i, t] of [1, 4].entries()) {
    const { x, y } = dragTargets[i];
    await page.mouse.move(x, y, { steps: 6 });
    await settle(page);
    const current = await state();
    equal(`Dragging to ruler stop ${t} selects the corresponding exact eta and pauses`,
      [current.t, current.eta, fraction(current.density.eta), current.playing], [t, t, ratio(BigInt(t), 4n), false]);
  }
  await page.mouse.up();
  await settle(page);
}
for (const [key, expected] of [['Home', 0], ['ArrowRight', 1], ['ArrowUp', 2], ['ArrowLeft', 1], ['End', 4], ['ArrowDown', 3]]) {
  const current = await handleKey(key);
  equal(`Density ruler: ${key} selects stop ${expected}`, [current.t, current.eta, current.playing], [expected, expected, false]);
}
let selected = await click('#psiChips [data-psi="1"]');
equal('State chip updates the selected integer state', [selected.psi, selected.density.psi.map(BigInt)], [1, amplitudes[1]]);

await openCard(cards[3]);
selected = await click('#etaChips [data-eta="3"]');
equal('Eta chip selects 3/4 and updates purity', [selected.t, fraction(selected.density.eta), fraction(selected.density.P)],
  [3, ratio(3n, 4n), ratio(23n, 128n)]);
selected = await click('#nuChips [data-nu="1"]');
equal('Nu chip selects 1/4 and updates both Cayley coordinates', [selected.nu, ...[selected.metric.nu, selected.metric.rate, selected.metric.R].map(fraction)],
  [1, ratio(1n, 4n), ratio(15n, 17n), ratio(8n, 17n)]);
selected = await click('#vChips [data-v="3"]');
equal('Voucher chip selects 1/2 and changes the trajectory to escape', [selected.v, fraction(selected.metric.v), selected.metric.escape, selected.metric.rLift],
  [3, ratio(1n, 2n), true, null]);

const lensState = ({ t, L, p, eta, nu, v, layers, cut, mesh, klein, density, metric }) => ({ t, L, p, eta, nu, v, layers, cut, mesh, klein, density, metric });
const alternate = await click('#lens');
equal('Primary lens switch changes the reading label and synchronizes the mirror',
  [alternate.lens, alternate.hud.big !== selected.hud.big, ...await pressed(['#lens', '#lensMirror'])], [1, true, 'true', 'true']);
equal('Switching lenses preserves all numerical readings and controls', lensState(alternate), lensState(selected));
const desktop = page.viewportSize();
await page.setViewportSize({ width: 390, height: 844 });
await settle(page);
const restored = await click('#lensMirror');
equal('Mirror switch restores the first lens', [restored.lens, restored.hud.big, ...await pressed(['#lens', '#lensMirror'])],
  [0, selected.hud.big, 'false', 'false']);
equal('The mirror also preserves numerical readings and controls', lensState(restored), lensState(selected));
await page.setViewportSize(desktop);

await openCard(cards[4]);
const stationTitles = ['Carrier manifold', 'Local prototile', 'Halting micro-mesh', 'Global topology',
  'Spin', 'Algebraic split', 'Cross-scale clock', 'Thermo-gravity', 'Root engine'];
const stationReadings = ['16/25 + 9/25 = 1', '1/4 turn', '30030', '1/2', '3/3', '56 + 8 = 64',
  'det M = 1', 'P(1) = 1/8', '(64, 1/2)'];
const availableAnchors = new Set(evidence.axioms.map(({ gid }) => gid.slice(gid.lastIndexOf('.') + 1)));
for (let i = 0; i < stationKeys.length; i++) {
  const current = await handleKey(i === 0 ? 'Home' : 'ArrowRight');
  const row = data.stations[i];
  const visible = await page.locator('#roStation').innerText();
  equal(`Station ${i + 1}: the handle selects the correct specification and anchors`,
    [current.station.index, current.station.key, current.station.anchors],
    [i + 1, stationKeys[i], row.anchors]);
  check(`Station ${i + 1}: title and invariant are displayed with the reference class`,
    visible.startsWith(`${i + 1} · ${stationTitles[i]}`) && visible.includes(current.station.inv) &&
    visible.includes(stationReadings[i]) &&
    (i === 6 ? row.anchors.length === 0 && visible.includes('NUM') :
      row.anchors.length > 0 && row.anchors.every((anchor) => availableAnchors.has(anchor) && visible.includes(anchor))),
    visible);
}
const blueprint = await page.locator('#roStation').innerText();
check('The blueprint spells out all four names and their common invariant',
  ['Octarcon', 'Klein64', 'Kleinoplex', 'Taiji Prototile', '(64, 1/2)'].every((name) => blueprint.includes(name)), blueprint);

const stills = [
  { t: 3, scene: 'mesh', layers: [true, false, false], caption: ['L = 3', '64', '13'], readings: (s) =>
    [s.mesh.level, s.mesh.positive, s.mesh.primes, BigInt(s.mesh.register)], expected: [3, 64, [2, 3, 5, 7, 11, 13], primorial] },
  { t: 2, scene: 'klein', layers: [true, true, false], caption: ['360', '720', '+1'], readings: (s) =>
    [s.klein.p, s.klein.turn, s.klein.sign, s.klein.amp], expected: [2, 720, 1, 2] },
  { t: 2, scene: 'chair', layers: [false, false, true], caption: ['1/2', '11/32', '21/32'], readings: (s) =>
    [s.eta, fraction(s.density.P), fraction(s.density.S)], expected: [2, '11/32', '21/32'] },
  { t: 4, scene: 'metric', layers: [true, true, false], cut: true, caption: ['1/8', '7/8', '5/8', '3/8', '+1/8'], readings: (s) =>
    [s.eta, ...[s.density.P, s.density.S, s.metric.rate, s.metric.R, s.metric.low, s.metric.up, s.metric.dS, s.metric.rLift].map(fraction)],
    expected: [4, '1/8', '7/8', '3/5', '4/5', '5/8', '3/8', '1/8', '400/111'] },
  { t: 8, scene: 'blueprint', layers: [true, true, true], caption: ['9', '1/2'], readings: (s) =>
    [s.station.index, s.station.key], expected: [9, 'theta'] }
];

for (const [i, id] of cards.entries()) {
  const expected = stills[i];
  for (const lang of ['zh', 'en']) {
    const still = await openStill(T, BOOK, ID, id, lang);
    try {
      const current = await state(still);
      const label = `Still ${id} (${lang})`;
      equal(`${label}: parked time, playback, scene, layers and cut`,
        [current.t, current.playing, current.scene, current.cut, layers.map((layer) => current.layers[layer])],
        [expected.t, false, expected.scene, expected.cut ?? false, expected.layers]);
      const caption = [current.hud.big, current.hud.sub].join(' ');
      equal(`${label}: exact caption readings`, expected.readings(current), expected.expected);
      check(`${label}: the stage shows the caption values`, expected.caption.every((part) => caption.includes(part)), caption);
      if (lang === 'en') {
        const leftovers = await cjkLeftovers(still);
        check(`${label}: English contains no CJK leftovers`, leftovers.length === 0, json(leftovers));
      }

      const clearance = await still.evaluate(({ t }) => {
        const { x: cx, y: cy } = window.__OCTARCON_64__.dragTarget(t);
        const pads = 14; // The 12 px halo plus 2 px on each side.
        const tags = [...document.querySelectorAll('.stage .tags .tag:not([hidden])')];
        const visible = tags.filter((tag) => tag.getClientRects().length && getComputedStyle(tag).visibility === 'visible');
        return { cx, cy, tags: visible.map((tag) => {
          const rect = tag.getBoundingClientRect();
          const dx = Math.max(0, cx - pads - rect.right, rect.left - cx - pads);
          const dy = Math.max(0, cy - pads - rect.bottom, rect.top - cy - pads);
          return { text: tag.textContent, top: rect.top, gap: Math.hypot(dx, dy) };
        }) };
      }, current);
      const collisions = clearance.tags.filter(({ gap }) => gap < 4);
      check(`${label}: every visible stage tag clears the halo box by at least 4 px`,
        Number.isFinite(clearance.cx) && Number.isFinite(clearance.cy) && clearance.tags.length > 0 && collisions.length === 0,
        json(clearance));
      if (id === 'octant-convex-64-mesh-and-six-prime-lock') {
        const tag5 = clearance.tags.find(({ text }) => text === '5');
        const tag7 = clearance.tags.find(({ text }) => text === '7');
        const tag11 = clearance.tags.find(({ text }) => text === '11');
        check(`${label}: prime tag 7 stays at the bottom of the arc`,
          !!(tag5 && tag7 && tag11 && tag7.top >= Math.min(tag5.top, tag11.top)),
          json({ tag5, tag7, tag11 }));
      }
    } finally {
      await still.context().close();
    }
  }
}

check('No browser errors', T.errors.length === 0, T.errors.join('\n'));
check('No quality gate warnings', T.warnings.length === 0, T.warnings.map(({ name }) => name).join('\n'));
await T.finish();
