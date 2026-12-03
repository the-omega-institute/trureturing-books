import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual as equal } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'gr-qm-klein-prototile-unification-sandbox';
const CARDS = [
  ['co-origin-qm-shell-gr-octant-density-matrix', 'unify', 2, 4],
  ['path-spindle-geodesic-funnel-and-theta-voucher', 'path', 2, 4],
  ['horizon-one-eighth-firewall-and-klein-throat-reflux', 'horizon', 4, 4],
  ['klein-spin-statistics-matter-field-bifurcation', 'spin', 2, 4],
  ['nine-spoke-gr-qm-omega-unification-wheel', 'wheel', 8, 8]
];
const book = resolveBook(BOOK);
const entry = readRegistry(book).visualizations.find(({ id }) => id === ID);

function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a < 0n ? -a : a;
}

function fraction(n, d = 1n) {
  if (d === 0n) throw new RangeError('zero denominator');
  const unit = d < 0n ? -gcd(n, d) : gcd(n, d);
  return [n / unit, d / unit];
}

const add = ([a, b], [c, d]) => fraction(a * d + b * c, b * d);
const subtract = ([a, b], [c, d]) => fraction(a * d - b * c, b * d);
const multiply = ([a, b], [c, d]) => fraction(a * c, b * d);
const divide = ([a, b], [c, d]) => fraction(a * d, b * c);
const square = (q) => multiply(q, q);
const text = ([p, q]) => q === 1n ? String(p) : `${p}/${q}`;
const matches = (actual, q) => equal(actual, q.map(String));
const zero = fraction(0n);
const one = fraction(1n);
const floor = fraction(1n, 8n);
const indices = Array.from({ length: 8 }, (_, i) => i);
const stops = indices.slice(0, 5).map((i) => fraction(BigInt(i), 4n));

function density(eta) {
  const j = multiply(subtract(one, eta), floor);
  const i = multiply(eta, floor);
  const rho = indices.map((row) => indices.map((col) => add(j, row === col ? i : zero)));
  const trace = indices.reduce((sum, idx) => add(sum, rho[idx][idx]), zero);
  const diag = indices.reduce((sum, idx) => add(sum, square(rho[idx][idx])), zero);
  // Compute diagonal entries of rho squared by row-column multiplication.
  const purity = rho.reduce((sum, row, idx) => row.reduce(
    (subtot, value, col) => add(subtot, multiply(value, rho[col][idx])), sum), zero);
  // The all-ones vector and the seven independent differences e0 - ej span the space.
  const common = rho[0].reduce(add, zero);
  const differences = indices.slice(1).map((j) => subtract(rho[j][j], rho[j][0]));
  const spectrum = [common, ...differences];
  return { rho, trace, diag, purity, entropy: subtract(one, purity), spectrum, rate: cayley(eta).X };
}

function cayley(nu) {
  const denominator = add(one, square(nu));
  const X = divide(subtract(one, square(nu)), denominator);
  const Y = divide(add(nu, nu), denominator);
  return { X, Y, sum: add(square(X), square(Y)), radius: Y[0] === 0n ? null : divide(one, square(Y)) };
}

function voucher(layer, v) {
  const a = add(layer.X, v);
  if (a[0] < a[1]) return { a, escape: false, radius: divide(one, subtract(one, square(a))), left: null };
  // The zero voucher at the initial stop leaves a clock already at infinity at rest.
  return { a, escape: v[0] > 0n, radius: null, left: subtract(a, one) };
}

function determinant([a, b, c]) {
  return a[0] * b[1] * c[2] + a[1] * b[2] * c[0] + a[2] * b[0] * c[1]
    - a[2] * b[1] * c[0] - a[1] * b[0] * c[2] - a[0] * b[2] * c[1];
}

const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0n);

function normalizedGramDet(vectors) {
  const gram = vectors.map((a) => vectors.map((b) => dot(a, b)));
  return fraction(determinant(gram), gram[0][0] * gram[1][1] * gram[2][2]);
}

function throatGenerations() {
  const midpoint = (a, b) => a.map((coord, i) => coord + b[i]);
  let leaves = [[[1n, 0n, 0n], [0n, 1n, 0n], [0n, 0n, 1n]]];
  for (let level = 0; level < 3; level++) {
    leaves = leaves.flatMap((corners) => {
      const [ab, bc, ca] = corners.map((a, i) => midpoint(a, corners[(i + 1) % 3]));
      return [[ab, bc, ca], [corners[0], ab, ca], [corners[1], bc, ab], [corners[2], ca, bc]];
    });
  }
  const through = ([a, b, c]) => leaves.map((leaf) => leaf.map(([x, y, z]) =>
    a.map((coord, i) => coord * y + b[i] * x + c[i] * z)));
  const next = through(leaves[24]);
  return [leaves, next, through(next[0])].map((generation, g) => {
    const positive = generation.filter((leaf) => normalizedGramDet(leaf)[0] > 0n).length;
    const polarity = g === 1 ? -1 : 1;
    return { g, count: generation.length, positive,
      polarity: generation.every((leaf) => determinant(leaf) * BigInt(polarity) > 0n) ? polarity : 0 };
  });
}

function bridgeRadius(X) {
  // On T = 0, solve (x - 1) exp(x) = X squared with x = r/(2M).
  let low = 1;
  let high = 1 + Math.abs(X);
  for (let step = 0; step < 60; step++) {
    const x = (low + high) / 2;
    if ((x - 1) * Math.exp(x) < X * X) low = x;
    else high = x;
  }
  return (low + high) / 2;
}

function mobius(n) {
  let sign = 1;
  for (let p = 2n; p * p <= n; p++) {
    if (n % p !== 0n) continue;
    n /= p;
    if (n % p === 0n) return 0;
    sign = -sign;
  }
  return n > 1n ? -sign : sign;
}

function bosonStates(quanta, modes) {
  if (modes === 1) return 1n;
  let count = 0n;
  for (let used = 0; used <= quanta; used++) count += bosonStates(quanta - used, modes - 1);
  return count;
}

function checkWheelBench(check, bench) {
  const benchText = (q) => text(q).replace('-', '−');
  const triad = normalizedGramDet([[1n, 0n, 0n], [1n, 1n, 0n], [1n, 0n, 1n]]);
  check('orthogonal half-step triad has normalized Gram determinant 1/4',
    equal(triad, fraction(1n, 4n)) && bench.triad === text(triad), JSON.stringify(bench.triad));

  // Square a + b√2 in the basis (1, √2).
  const [a, b] = [0n, 2n];
  const bell = [a * a + 2n * b * b, 2n * a * b];
  check('the Bell square in Q(√2) is 8 + 0√2',
    equal(bell, [8n, 0n]) && equal(bench.bell, bell.map(String)), JSON.stringify(bench.bell));

  const axes = Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => i === j ? 2n : 0n));
  const signs = [-1n, 1n];
  const halfUnits = signs.flatMap((x) => signs.flatMap((y) => signs.map((z) => [1n, x, y, z])));
  const core = [...axes, ...halfUnits];
  const hurwitz = { count: core.length, unit: core.filter((u) => dot(u, u) === 4n).length };
  check('all twelve Hurwitz representatives have doubled squared norm 4',
    equal(hurwitz, { count: 12, unit: 12 }) && equal(bench.hurwitz, hurwitz), JSON.stringify(bench.hurwitz));

  const vertices = [0n, 1n, 2n, 3n];
  const edge = (x, y) => x * y ** 2n - y;
  const coboundary = (cochain, simplex) => simplex.reduce((sum, _, i) => {
    const face = simplex.filter((_, j) => i !== j);
    return sum + (-1n) ** BigInt(i) * cochain(...face);
  }, 0n);
  const triangle = (...face) => coboundary(edge, face);
  const tetrahedra = vertices.flatMap((x) => vertices.flatMap((y) =>
    vertices.flatMap((z) => vertices.map((w) => [x, y, z, w]))));
  const d2d1 = { zero: tetrahedra.filter((tetrahedron) => coboundary(triangle, tetrahedron) === 0n).length,
    total: tetrahedra.length };
  check('the coboundary of a nonzero coboundary vanishes on all 256 ordered tetrahedra',
    triangle(0n, 1n, 2n) !== 0n && equal(d2d1, { zero: 256, total: 256 }) &&
    equal(bench.d2d1, d2d1), JSON.stringify(bench.d2d1));

  // Solve (2 + 2η + η²)c = 1 coefficient by coefficient modulo η³.
  const denominator = [fraction(2n), fraction(2n), one];
  const coefficients = [];
  for (const [degree, target] of [one, zero, zero].entries()) {
    const known = coefficients.reduce((sum, value, i) =>
      add(sum, multiply(value, denominator[degree - i])), zero);
    coefficients.push(divide(subtract(target, known), denominator[0]));
  }
  const eta = [zero, one, zero];
  const jetProduct = (p, q) => eta.map((_, degree) => p.slice(0, degree + 1).reduce(
    (sum, value, i) => add(sum, multiply(value, q[degree - i])), zero));
  const kappa1 = coefficients.map(benchText);
  const cube = jetProduct(jetProduct(eta, eta), eta).map(text);
  check('the midpoint jet is ⟨1/2, −1/2, 1/4⟩ and η³ = 0',
    equal(coefficients, [fraction(1n, 2n), fraction(-1n, 2n), fraction(1n, 4n)]) &&
    equal(cube, ['0', '0', '0']) &&
    equal(bench.jet, { kappa1, cube }), JSON.stringify(bench.jet));

  const fractranStep = (n) => {
    const next = multiply(fraction(n), fraction(3n, 2n));
    return next[1] === 1n ? next[0] : n;
  };
  const trajectory = [8n];
  for (let step = 0; step < 8; step++) trajectory.push(fractranStep(trajectory.at(-1)));
  const halt = trajectory[3];
  check('FRACTRAN runs 8 → 12 → 18 → 27 and stays there',
    equal(trajectory.slice(0, 4), [8n, 12n, 18n, 27n]) && trajectory.slice(4).every((n) => n === halt) &&
    equal(bench.fractran, { halt: String(halt), later: String(trajectory.at(-1)) }), JSON.stringify(bench.fractran));

  // Run the radius and inversion at a nonunit rational mass, then normalize by M.
  const mass = fraction(7n, 3n);
  const radius = multiply(mass, fraction(1n, 2n));
  const areal = multiply(radius, square(add(one, divide(mass, add(radius, radius)))));
  const inverted = divide(square(mass), multiply(fraction(4n), radius));
  const iso = { A: text(divide(areal, mass)), inv: text(divide(inverted, mass)) };
  const [p, q] = [1n, 0n];
  const antipode = fraction(q ** 2n - p ** 2n, q ** 2n + p ** 2n);
  check('A(M/2) = 2M, inversion fixes M/2, and cayleyX(1, 0) = −1',
    equal(iso, { A: '2', inv: '1/2' }) && equal(bench.iso, iso) &&
    equal(antipode, fraction(-1n)) && bench.antipode === benchText(antipode),
    JSON.stringify({ iso: bench.iso, antipode: bench.antipode }));

  const polarizations = [3n, 4n, 5n].map((dimension) => {
    const transverse = dimension - 2n;
    return Number(transverse + transverse * (transverse - 1n) / 2n - 1n);
  });
  check('the trace-free transverse symmetric tensors have dimensions 0, 2 and 5',
    equal(polarizations, [0, 2, 5]) && equal(bench.graviton, polarizations), JSON.stringify(bench.graviton));
}

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });

// The shared gate exercises motion. Park the cards for exact stop and input checks.
const page = await T.open(BOOK, ID, '?lang=zh', { reducedMotion: 'reduce' });
await settle(page);
const probe = () => page.evaluate(() => window.__GR_QM_UNIFY__.state);
const data = await page.evaluate(() => {
  const model = window.__GR_QM_UNIFY__;
  return { alias: window.__viz === model, cards: Object.keys(model.presets), bench: window.__viz.bench(),
    matrices: Array.from({ length: 5 }, (_, k) => model.rho(k)), rows: model.rows() };
});
const { bench } = data;
check('both browser probes expose the same five exact card IDs', data.alias && equal(data.cards, CARDS.map(([id]) => id)));

async function chooseCard(index, key) {
  const [id, scene, still] = CARDS[index];
  const card = page.locator(`#presets [data-preset="${id}"]`);
  if (key) await card.press(key);
  else await card.click();
  await settle(page);
  const state = await probe();
  check(`${scene} card ${key || 'click'} parks at ${still}`,
    state.scene === scene && !state.playing && state.t === still && await card.getAttribute('aria-pressed') === 'true');
}

async function chip(group, attr, value) {
  await page.locator(`#${group} [data-${attr}="${value}"]`).click();
  await settle(page);
  const selected = await page.locator(`#${group} [aria-pressed="true"]`).evaluateAll(
    (buttons, name) => buttons.map((button) => button.getAttribute(`data-${name}`)), attr);
  check(`${group} selects only ${value}`, equal(selected, [String(value)]), JSON.stringify(selected));
}

await chooseCard(0);
const expectedPS = [
  ['1', '0'], ['79/128', '49/128'], ['11/32', '21/32'], ['23/128', '105/128'], ['1/8', '7/8']
];
const ledgers = stops.map(density);
for (const [k, eta] of stops.entries()) {
  const { rho, trace, diag, purity, entropy, spectrum, rate } = ledgers[k];
  const [P, S] = expectedPS[k];
  const [major, minor] = spectrum;
  const row = bench.ledger[k];
  check(`η = ${text(eta)}: all 64 entries, trace and purity split`,
    equal(data.matrices[k], rho.map((r) => r.map((q) => q.map(String)))) &&
    equal([row.eta, row.trace, row.diag, row.off, row.P, row.S, row.sum],
      [text(eta), text(trace), text(diag), text(subtract(purity, diag)), P, S, '1']) &&
    equal([text(purity), text(entropy)], [P, S]), JSON.stringify(row));
  check(`η = ${text(eta)}: one leading eigenvalue and seven orthogonal eigenvalues`,
    equal(major, subtract(one, multiply(fraction(7n, 8n), eta))) &&
    spectrum.slice(1).every((q) => equal(q, multiply(eta, floor))) &&
    equal(row.lam, [text(major), text(minor)]) &&
    row.spec2 === text(spectrum.reduce((sum, q) => add(sum, square(q)), zero)) && row.eigOk && row.match);
  await chip('etaChips', 'eta', k);
  const { unify, hud } = await probe();
  check(`η = ${text(eta)}: live purity, entropy, clock rate and title`,
    matches(unify.eta, eta) && matches(unify.P, purity) && matches(unify.S, entropy) &&
    matches(unify.sum, one) && matches(unify.rate, rate) &&
    (k !== 2 || text(rate) === '3/5') && hud.big.replace(/\s+/g, ' ').includes(`${P} + ${S} = 1`), JSON.stringify(unify));
}

await chooseCard(1);
const circle = [['1', '0'], ['15/17', '8/17'], ['3/5', '4/5'], ['7/25', '24/25'], ['0', '1']];
const radiusText = (q) => q === null ? null : text(q);
const radiusMatches = (actual, q) => q === null ? actual === null : matches(actual, q);
for (const [k, nu] of stops.entries()) {
  await chip('nuChips', 'nu', k);
  const layer = cayley(nu);
  const { X, Y, sum, radius } = layer;
  check(`ν = ${text(nu)}: Cayley circle and Schwarzschild radius`,
    equal([text(X), text(Y)], circle[k]) && equal(sum, one) &&
    equal(bench.cayley[k], { nu: text(nu), X: text(X), Y: text(Y), sum: '1', rOver: radiusText(radius) }));
  for (const [v, energy] of stops.slice(0, 4).entries()) {
    await chip('voucherChips', 'voucher', v);
    const lift = voucher(layer, energy);
    const { path } = await probe();
    check(`ν = ${text(nu)}, v = ${text(energy)}: live redshift, turning point and escape`,
      matches(path.nu, nu) && matches(path.rate, X) && matches(path.R, Y) && matches(path.sum, one) &&
      radiusMatches(path.rOver, radius) && matches(path.v, energy) && matches(path.a, lift.a) &&
      path.escape === lift.escape && radiusMatches(path.rLift, lift.radius) && radiusMatches(path.left, lift.left),
      JSON.stringify(path));
    if (k === 2) {
      check(`voucher bench at ν = 1/2, v = ${text(energy)}`,
        equal(bench.vouchers[v], { v: text(energy), a: text(lift.a), escape: lift.escape,
          rOver: radiusText(lift.radius), left: radiusText(lift.left) }) &&
        (v !== 1 || text(lift.radius) === '400/111'), JSON.stringify(bench.vouchers[v]));
    }
  }
}

await chooseCard(2);
const generations = throatGenerations();
check('U = [b, a, c] preserves 64 positive Gram determinants and reverses orientation at each pass',
  equal(generations, [1, -1, 1].map((polarity, g) => ({ g, count: 64, positive: 64, polarity }))) &&
  equal(bench.firewall.gens, generations) &&
  equal(await page.evaluate(() => window.__viz.generations()), generations), JSON.stringify(bench.firewall.gens));
check('Einstein–Rosen T = 0 has r = 2M at X = 0 and r > 2M at the other three stops',
  equal(bench.bridge.map(({ X }) => X), [0, 0.5, 1, 2]) &&
  bench.bridge.every(({ X, x }) => Math.abs(x - bridgeRadius(X)) < 1e-12 && (X === 0 ? x === 1 : x > 1)) &&
  equal(await page.evaluate(() => window.__viz.bridge()), bench.bridge), JSON.stringify(bench.bridge));
for (const [k, eta] of stops.entries()) {
  await chip('horizonChips', 'heta', k);
  const { horizon } = await probe();
  const { purity, entropy, spectrum } = ledgers[k];
  check(`horizon η = ${text(eta)}: eigenvalues and gap above the firewall floor`,
    matches(horizon.eta, eta) && matches(horizon.P, purity) && matches(horizon.floor, floor) &&
    matches(horizon.aboveFloor, subtract(purity, floor)) && matches(horizon.lam[0], spectrum[0]) &&
    matches(horizon.lam[1], spectrum[1]) && (k === 4 || subtract(purity, floor)[0] > 0n) &&
    (k !== 4 || (bench.firewall.P === '1/8' && bench.firewall.floor === '1/8' &&
      equal(bench.firewall.lam, ['1/8', '1/8']) && bench.ledger[k].S === text(entropy) && text(entropy) === '7/8')),
    JSON.stringify(horizon));
}

await chooseCard(3);
const primorial = [2n, 3n, 5n, 7n, 11n, 13n].reduce((product, prime) => product * prime, 1n);
const bosonicRegister = 2n ** 6n;
const divisors = [];
for (let d = 1n; d <= primorial; d++) if (primorial % d === 0n) divisors.push(mobius(d));
const count = divisors.filter((mu) => mu !== 0).length;
const sum = divisors.reduce((total, mu) => total + mu, 0);
check('30030 has 64 squarefree divisors with Möbius sum zero, and μ(2⁶) = 0',
  primorial === 30030n && bosonicRegister === 64n && count === 64 && sum === 0 && mobius(bosonicRegister) === 0 &&
  bench.primon.divides && bench.primon.count === count && bench.primon.sum === sum &&
  bench.primon.even === divisors.filter((mu) => mu === 1).length &&
  bench.primon.odd === divisors.filter((mu) => mu === -1).length, JSON.stringify(bench.primon));
const fermi = { register: String(primorial), mu: mobius(primorial), states: String(count) };
const bose = { register: String(bosonicRegister), mu: mobius(bosonicRegister), states: String(bosonStates(6, 6)) };
check('bench distinguishes the bosonic register from the number of six-quanta bosonic states',
  equal(bench.primon.fermi, fermi) && equal(bench.primon.bose, bose) && bose.states === '462');
for (let n = 1; n <= 4; n++) {
  await chip('passChips', 'pass', n);
  const { spin } = await probe();
  const phase = (-1n) ** BigInt(n);
  const register = phase < 0n ? fermi : bose;
  check(`n = ${n}: Ψ + (−1)ⁿ Ψ has the expected amplitude, register and μ`,
    equal(spin, { n, t: n, sign: Number(phase), amp: Number(1n + phase), ...register }), JSON.stringify(spin));
}

await chooseCard(4);
checkWheelBench(check, bench);
const dictionary = [
  ['cone', 'κ(3, 4) + spread(3, 4) = 16/25 + 9/25 = 1', ['eq_smul_minkowski_of_null', 'kappa_add_spread_eq_one', 'sqrt_two_bell']],
  ['spinor', '1 → −1 → 1', ['lorentzOfSL2C_preserves_minkowski', 'circle_double_cover_history_lift', 'hurwitz_core_unit']],
  ['clock', '(3/5)² + (4/5)² = 1', ['schwarzschild_redshift_factor', 'schwarzschild_redshift_horizon_limit', 'cayley_circle_unit']],
  ['throat', 'A(M/2) = 2M', ['einstein_rosen_bridge_minimal_throat', 'isotropic_schwarzschild_throat_and_inversion_isometry', 'cayley_antipodal_closure']],
  ['entropy', '11/32 + 21/32 = 1', ['hawking_entropy_differential', 'pinching_hilbert_schmidt_pythagorean']],
  ['field', 'd₂d₁e = 0', ['jacobson_einstein_on', 'd2_d1', 'd2_eq_zero_iff']],
  ['dimension', '= 0, 2, 5 (D = 3, 4, 5)', ['graviton_polarizations_three_four_five', 'grand_unification_unique_dimension_four']],
  ['convex', 'detGram3(1, pHalf, qHalf) = 1/4', ['detGram3_nonneg', 'orthogonal_triad_excess_quarter']],
  ['fixed', 'κ* = 1/2', ['cos_iterate_tendsto', 'kappa_jet_one', 'var_cube', 'fractran_stable']]
];
check('the dictionary bench has the nine expected rows in order',
  equal(bench.rows, dictionary.map(([key, , anchors]) => ({ key, anchors }))) && data.rows.length === 9);
for (const [k, [key, invariant, anchors]] of dictionary.entries()) {
  await chip('spokeChips', 'spoke', k);
  const { wheel } = await probe();
  const row = data.rows[k];
  check(`dictionary row ${k + 1}: ${key}, its invariant and its Lean anchors`,
    wheel.row === k + 1 && wheel.key === key && wheel.inv.includes(invariant) && equal(wheel.anchors, anchors) &&
    equal(row, { key, inv: wheel.inv, anchors }), JSON.stringify(wheel));
}
const cited = await page.locator('#basis .lean a[data-lean-gid]').evaluateAll((anchors) => anchors.map((a) => {
  const badge = a.closest('.lean').querySelector('.ok');
  return { gid: a.dataset.leanGid, axiomFree: !!badge.querySelector('.af'), color: getComputedStyle(badge).color };
}));
check('the 25 registered full GIDs are exactly the 25 dictionary anchors and basis links',
  cited.length === 25 && new Set(cited.map(({ gid }) => gid)).size === 25 &&
  equal(cited.map(({ gid }) => gid).sort(), entry.lean.map(({ gid }) => gid).sort()) &&
  equal(cited.map(({ gid }) => gid.split('.').at(-1)).sort(), dictionary.flatMap(([, , anchors]) => anchors).sort()));
const blue = cited.filter(({ axiomFree }) => axiomFree);
const green = cited.filter(({ axiomFree }) => !axiomFree);
check('the basis renders 9 blue axiom-free links and 16 green Lean links',
  blue.length === 9 && green.length === 16 &&
  new Set(blue.map(({ color }) => color)).size === 1 && new Set(green.map(({ color }) => color)).size === 1 &&
  blue[0].color !== green[0].color, JSON.stringify({ blue: blue.length, green: green.length }));

const chapterLinks = new Set();
for (const selector of ['#basis .lean.open a', '#drawer a']) {
  const links = await page.locator(selector).evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')));
  const chapters = links.filter((href) => /^\.\.\/\.\.\/(zh|en)\//.test(href));
  check(`${selector} contains book links in both languages`,
    ['zh', 'en'].every((lang) => chapters.some((href) => href.startsWith(`../../${lang}/`))));
  for (const href of chapters) chapterLinks.add(href);
}
for (const href of chapterLinks) {
  const target = href.match(/^\.\.\/\.\.\/(zh|en)\/([\w-]+)\.html#([\w-]+)$/);
  if (!check(`book link has a chapter and fragment: ${href}`, !!target)) continue;
  const [, lang, slug, fragment] = target;
  const file = `${lang}/${slug}.md`;
  try {
    const markdown = readFileSync(join(book.dir, file), 'utf8');
    const heading = new RegExp(`^#{1,6}[^\\n]*\\{#${fragment}\\}\\s*$`, 'm');
    const problem = new RegExp(`^:{3,} +\\{\\.problem +#${fragment}(?=\\s|\\})`, 'm');
    check(`${file} defines #${fragment}`, heading.test(markdown) || problem.test(markdown));
  } catch (error) {
    check(`${file} defines #${fragment}`, false, error.message);
  }
}

async function dragToStops(stops, offset = 0) {
  const handle = page.locator('#stageHandle');
  const targets = await page.evaluate((values) => values.map((v) => window.__viz.dragTarget(v)), stops);
  const { x, y, width, height } = await handle.boundingBox();
  await page.mouse.move(x + width / 2, y + height / 2);
  await page.mouse.down();
  try {
    for (const [index, target] of targets.entries()) {
      await page.mouse.move(target.x, target.y, { steps: 8 });
      await settle(page);
      const landed = await probe();
      const samples = [landed.t];
      if (offset) {
        // Perturb the pointer within the same spoke after the geometry has turned.
        for (const dx of [offset, -offset, 0]) {
          await page.mouse.move(target.x + dx, target.y);
          await settle(page);
          samples.push((await probe()).t);
        }
      }
      const stop = stops[index];
      check(`${landed.scene} drag stays at stop ${stop} across ${samples.length} samples`,
        landed.preset === null && !landed.playing && samples.every((value) => value === stop), JSON.stringify(samples));
    }
  } finally {
    await page.mouse.up();
  }
  const end = await probe();
  check(`${end.scene} pointer release retains the selected stop ${stops.at(-1)}`,
    end.t === stops.at(-1) && !end.playing && !await handle.evaluate((node) => node.classList.contains('dragging')));
}

for (const [index, [, scene, , max]] of CARDS.entries()) {
  await chooseCard(index, index % 2 ? 'Space' : 'Enter');
  await settle(page);
  const handle = page.locator('#stageHandle');
  for (const [key, expected] of [['Home', 0], ['ArrowRight', 1], ['ArrowUp', 2], ['ArrowLeft', 1],
    ['ArrowDown', 0], ['End', max], ['ArrowRight', max], ['Home', 0], ['ArrowLeft', 0]]) {
    await handle.press(key);
    const { scene: actualScene, t, playing, preset } = await probe();
    check(`${scene} handle ${key} moves to ${expected} with playback paused`,
      actualScene === scene && t === expected && !playing && preset === null);
  }
  await settle(page);
  await dragToStops(scene === 'wheel' ? [2, 5, 7, 3] : [max], scene === 'wheel' ? 1 : 0);

  const before = await probe();
  const { hud, lens, ...measurements } = before;
  await page.locator('#lens').press('Enter');
  await settle(page);
  const { hud: changed, lens: flipped, ...after } = await probe();
  const pressed = () => page.locator('#lens, #lensMirror').evaluateAll((buttons) =>
    buttons.map((button) => button.getAttribute('aria-pressed')));
  check(`${scene} lens switch updates both buttons and labels while preserving the state`,
    flipped === 1 - lens && equal(await pressed(), Array(2).fill(String(!!flipped))) &&
    !equal(changed, hud) && equal(after, measurements));
  await page.locator('#lensMirror').press('Space');
  await settle(page);
  check(`${scene} mirrored lens switch restores both labels and buttons`,
    equal(await pressed(), Array(2).fill(String(!!lens))) && equal(await probe(), before));
}

for (const camera of ['side', 'above', 'panorama']) {
  await chip('camChips', 'cam', camera);
  check(`camera preset applies ${camera}`, (await probe()).cam === camera);
}
for (const speed of [0.5, 2, 1]) await chip('speedChips', 'speed', speed);

const stillCaptions = {
  unify: ['η = 1/2', '11/32 + 21/32 = 1', 'Tr ρ²', '9/16', '1/16'],
  path: ['ν = 1/2', 'τ = 3/5', 'R = 4/5', 'r = 25/16', 'v = 1/4', 'r′ = 400/111'],
  horizon: ['η = 1', 'ρ = I/8', 'Tr ρ² = 1/8', '64/64 detGram3 > 0'],
  spin: ['n = 2', 'Ψ + Ψ = 2Ψ', '2⁶ = 64', 'μ(64) = 0'],
  wheel: ['9 ·', 'κ* = 1/2', 'ψ = ψ(ψ)']
};
check('the registry lists the five still presets in card order', equal(entry.presets, CARDS.map(([id]) => id)));
for (const id of entry.presets) {
  const card = CARDS.find(([cardId]) => cardId === id);
  if (!card) continue;
  const [, scene, stop] = card;
  for (const lang of ['zh', 'en']) {
    const still = await openStill(T, BOOK, ID, id, lang);
    try {
      const { state, center, haloPresent, tags } = await still.evaluate(() => {
        const stage = document.querySelector('#stage').getBoundingClientRect();
        const handle = document.querySelector('#stageHandle');
        const center = [stage.left + parseFloat(handle.style.left), stage.top + parseFloat(handle.style.top)];
        const tags = [...document.querySelectorAll('.stage .tags .tag:not([hidden])')]
          .filter((tag) => tag.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
          .map((tag) => ({ label: tag.textContent.trim(), ...tag.getBoundingClientRect().toJSON() }));
        const haloPresent = handle.hidden && window.TRV.solids[0].marks().some((mark) =>
          mark.key === 'stillHalo' && !mark.hidden && Math.hypot(mark.x - center[0], mark.y - center[1]) < 1);
        return { state: window.__GR_QM_UNIFY__.state, center, haloPresent, tags };
      });
      const name = `${lang}/${scene} still`;
      const caption = `${state.hud.big} ${state.hud.sub}`.replace(/\s+/g, ' ');
      check(`${name} parks at t = ${stop} with its caption values`,
        state.preset === id && state.scene === scene && state.t === stop && state.playing === false &&
        stillCaptions[scene].every((value) => caption.includes(value)), caption);
      const [cx, cy] = center;
      const closeTags = tags.filter(({ left, top, right, bottom }) => Math.max(
        left - (cx + 14), cx - 14 - right, top - (cy + 14), cy - 14 - bottom) < 4);
      check(`${name} keeps every visible stage tag at least 4 px from the halo box`,
        haloPresent && tags.length > 0 && closeTags.length === 0, JSON.stringify({ center, haloPresent, closeTags }));
      if (scene === 'path') {
        const beam = tags.find(({ label }) => label.startsWith('[1, 1, 1]'));
        const turn = tags.find(({ label }) => label.startsWith('r′ ='));
        const intersection = beam && turn &&
          Math.max(0, Math.min(beam.right, turn.right) - Math.max(beam.left, turn.left)) *
          Math.max(0, Math.min(beam.bottom, turn.bottom) - Math.max(beam.top, turn.top));
        check(`${name} shows both the beam and turning-point tags with zero intersection`,
          intersection === 0, JSON.stringify({ beam, turn, intersection }));
      }
      if (lang === 'en') {
        const leftovers = await cjkLeftovers(still);
        check(`${name} has no visible CJK text`, leftovers.length === 0, JSON.stringify(leftovers));
      }
    } finally {
      await still.context().close();
    }
  }
}

await page.locator('[data-lang-set="en"]').click();
await settle(page);
const left = await cjkLeftovers(page);
check('the English visualization has no visible CJK text', left.length === 0, JSON.stringify(left));

const embed = await T.open(BOOK, ID, '?embed=1&lang=zh', { viewport: { width: 740, height: 620 } });
await settle(embed);
const { scene, t, playing } = await embed.evaluate(() => window.__viz.state);
check('the full-book embed opens stationary on the first card at η = 1/2', scene === 'unify' && t === 2 && !playing);
await embed.context().close();

check('OMEGA//GR-QM-UNIFY emits no uncaught browser, console or request errors', T.errors.length === 0, T.errors.join('\n'));
check('OMEGA//GR-QM-UNIFY emits no quality-gate warnings', T.warnings.length === 0, T.warnings.map(({ name }) => name).join('\n'));
await T.finish();
