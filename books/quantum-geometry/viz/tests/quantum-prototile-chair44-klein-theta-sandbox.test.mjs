import { readFileSync } from 'node:fs';
import { session, stageFirstChecks, settle, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry', ID = 'quantum-prototile-chair44-klein-theta-sandbox';
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });

const presets = [
  'chair44-density-matrix-56-plus-8-anatomy',
  'decoherence-pinching-octant-64-cell-lock',
  'klein-throat-parity-boson-fermion-split',
  'theta-star-supertile-antigravity-lift',
  'attention-projector-and-bell-tsirelson-audit'
];
const scenes = ['socket', 'pinch', 'throat', 'lift', 'audit'];
const maxima = [7, 4, 6, 5, 4];
const stillStops = [0, 4, 6, 3, 4];
const components = ['socket', 'pinch', 'parity', 'lift', 'attention'];
const vectors = [[2, 1, 1, 1, 1, 1, 1, 0], Array(8).fill(1), [1, 0, 0, 0, 0, 0, 0, 0]];
const range = (n) => Array.from({ length: n }, (_, i) => i);
const sum = (values) => values.reduce((a, b) => a + b, 0n);
const abs = (n) => n < 0n ? -n : n;
const gcd = (a, b) => b === 0n ? abs(a) : gcd(b, a % b);
const fraction = (n, d = 1n) => {
  const g = gcd(n, d);
  return [String(n / g), String(d / g)];
};
const display = (n, d = 1n) => {
  const [p, q] = fraction(n, d);
  return (q === '1' ? p : p + '/' + q).replace('-', '−');
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const matrix = (fn) => range(8).map((i) => range(8).map((j) => fn(i, j)));
const diagonal = (m) => m.map((row, i) => row[i]);
const off = (m) => m.flatMap((row, i) => row.filter((_, j) => j !== i));
const squares = (v) => sum(v.map((x) => x * x));
const project = (m) => matrix((i, j) => i === j ? m[i][j] : 0n);
const page = await T.open(BOOK, ID, '?lang=en', { locale: 'en-US', reducedMotion: 'reduce' });
await settle(page);
const probe = (method, ...args) => page.evaluate(([m, a]) => window.__Q_PROTOTILE__[m](...a), [method, args]);
const state = () => probe('state');
const bench = await probe('bench');
check('both public probe names refer to the same object', await page.evaluate(() => window.__viz === window.__Q_PROTOTILE__));
check('five experiment cards in chapter order', same(await page.locator('#presets [data-preset]').evaluateAll((nodes) => nodes.map((n) => n.dataset.preset)), presets));

// Enumerate the cells by their six coordinate bits. The high bits select the
// subcube, and the low bits select one of its eight positions.
const grid = range(64).map((n) => [Math.floor(n / 16), Math.floor(n / 4) % 4, n % 4]);
const corner = grid.filter((v) => v.every((x) => x >= 2));
const carrier = grid.filter((v) => v.some((x) => x < 2));
const groups = new Map();
for (const v of carrier) {
  const key = v.map((x) => Math.floor(x / 2)).join('');
  groups.set(key, (groups.get(key) || 0) + 1);
}
const chair = await probe('chair');
check('Chair44 has exactly the seven outer subcubes plus the hollowed [1,1,1] corner',
  same(chair, { carrier, socket: corner }) && same(bench.socket, {
    cells: 64, carrier: 56, socket: 8, subcubes: [...groups]
  }));
const positions = grid.map((_, n) => [Math.floor(n / 8), n % 8]);
const offPositions = positions.filter(([i, j]) => i !== j);
const diagPositions = positions.filter(([i, j]) => i === j);
const bijection = [...chair.carrier.map((v, k) => [v, offPositions[k]]), ...chair.socket.map((v, k) => [v, diagPositions[k]])];
check('lexicographic socket-to-matrix pairing is a 64-cell bijection',
  bijection.length === 64 && new Set(bijection.map(([v]) => v.join())).size === 64 &&
  new Set(bijection.map(([, ij]) => ij.join())).size === 64);

// Keep the matrix numerators over a common denominator. Pinching and the
// squared Hilbert-Schmidt norms can then be computed with integer sums.
const expected = vectors.map((psi) => {
  const v = psi.map(BigInt), n = squares(v);
  const rho = matrix((i, j) => v[i] * v[j]);
  const d = diagonal(rho), o = off(rho);
  return { psi, n, rho, trace: sum(d), coh: sum(o.map(abs)), diagMass: squares(d), offMass: squares(o),
    active: o.filter((x) => x !== 0n).length, filled: d.filter((x) => x !== 0n).length };
});
for (const [k, e] of expected.entries()) {
  const density = await probe('density', k);
  check('state ' + k + ': every matrix entry, trace, coherence and purity', same(density, {
    rho: e.rho.map((row) => row.map((x) => fraction(x, e.n))), trace: fraction(e.trace, e.n),
    coh: fraction(e.coh, e.n), purity: fraction(e.diagMass + e.offMass, e.n ** 2n)
  }));
  const b = bench.states[k];
  const fourth = sum(e.psi.map((x) => BigInt(x) ** 4n));
  const closed = sum(e.psi.map(BigInt)) ** 2n - e.n;
  check('state ' + k + ': independent drawer ledger and closed forms', same(b, {
    psi: e.psi, n2: String(e.n), trace: '1', diag: diagonal(e.rho).map((x) => display(x, e.n)),
    coh: display(e.coh, e.n), cohClosed: display(closed, e.n), purity: '1',
    pDiag: display(e.diagMass, e.n ** 2n), pDiagClosed: display(fourth, e.n ** 2n),
    pOff: display(e.offMass, e.n ** 2n), active: e.active, filled: e.filled
  }));
  const phi = project(e.rho);
  const residual = matrix((i, j) => e.rho[i][j] - phi[i][j]);
  check('state ' + k + ': projection idempotence and orthogonal Pythagorean split',
    project(phi).every((row, i) => row.every((x, j) => x === phi[i][j])) &&
    sum(phi.flat().map((x, i) => x * residual.flat()[i])) === 0n &&
    squares(e.rho.flat()) === squares(phi.flat()) + squares(residual.flat()) &&
    squares(e.rho.flat()) === e.n ** 2n);
  for (const eta of range(5)) {
    const a = BigInt(eta), denominator = 4n * e.n;
    const rho = matrix((i, j) => (4n - a) * e.rho[i][j] + a * phi[i][j]);
    const trace = sum(diagonal(rho)), coh = sum(off(rho).map(abs)), mass = squares(off(rho));
    const purity = squares(rho.flat()), den2 = denominator ** 2n;
    const d = await probe('decohere', k, eta);
    check('state ' + k + ', eta ' + eta + '/4: every pinched entry and exact statistics',
      same(d.rho, rho.map((row) => row.map((x) => fraction(x, denominator)))) &&
      same(d.eta, fraction(a, 4n)) && same(d.keep, fraction(4n - a, 4n)) &&
      same(d.trace, fraction(trace, denominator)) && trace === denominator &&
      same(d.coh, fraction(coh, denominator)) && same(d.offMass, fraction(mass, den2)) &&
      same(d.purity, fraction(purity, den2)) && purity === 16n * e.diagMass + (4n - a) ** 2n * e.offMass &&
      d.idem && project(rho).every((row, i) => row.every((x, j) => x === 4n * phi[i][j])) &&
      same(bench.pinch[k][eta], { eta: display(a, 4n), trace: '1', coh: display(coh, denominator),
        purity: display(purity, den2), offMass: display(mass, den2), idem: true }));
  }
}
check('lead state has 42 active off-diagonals and purity 1 = 11/50 + 39/50',
  bench.states[0].active === 42 && bench.states[0].coh === '27/5' &&
  bench.states[0].pDiag === '11/50' && bench.states[0].pOff === '39/50' && bench.states[0].purity === '1');
check('lead coherence sequence at the five decoherence stops',
  same(bench.pinch[0].map((p) => p.coh), ['27/5', '81/20', '27/10', '27/20', '0']));
check('composing the quarter and half pinching maps leaves 3/8 of the coherence',
  same(bench.semigroup, { a: '1/4', b: '1/2', c: display(8n - 3n, 8n), holds: true }));

// Independent octant subdivision: traverse the three base-four address
// digits and form the integer rays for each child.
const add = (a, b) => a.map((x, i) => x + b[i]);
const determinant = ([a, b, c]) => sum(range(3).map((i) =>
  a[i] * (b[(i + 1) % 3] * c[(i + 2) % 3] - b[(i + 2) % 3] * c[(i + 1) % 3])));
const cells = await probe('cells');
const classes = new Map();
const diagonalAddresses = [];
for (const address of range(64)) {
  const digits = [Math.floor(address / 16), Math.floor(address / 4) % 4, address % 4];
  let tri = [[1n, 0n, 0n], [0n, 1n, 0n], [0n, 0n, 1n]];
  for (const digit of digits) {
    const [a, b, c] = tri, ab = add(a, b), bc = add(b, c), ca = add(c, a);
    tri = [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]][digit];
  }
  const det = determinant(tri), i = Math.floor(address / 8), j = address % 8;
  classes.set(String(det), (classes.get(String(det)) || 0) + 1);
  if (i === j) diagonalAddresses.push(digits.join(''));
  check('octant address ' + digits.join('') + ': exact rays, positive determinant and matrix address',
    det > 0n && same(cells[address], { addr: address, i, j, det: String(det),
      gram: fraction(det ** 2n, tri.reduce((p, v) => p * squares(v), 1n)), tri: tri.map((v) => v.map(String)) }));
}
const detClasses = [...classes].sort((a, b) => Number(a[0]) - Number(b[0]));
check('all 64 octant triangles have positive determinant with multiplicities 27, 27, 9, 1',
  cells.length === 64 && same(detClasses, [['1', 27], ['2', 27], ['4', 9], ['8', 1]]) &&
  same(bench.octant, { cells: 64, positive: 64, classes: detClasses, diagonal: diagonalAddresses, gramPositive: true }));

const primes = [2n, 3n, 5n, 7n, 11n, 13n];
function register(k, p) {
  const sign = (-1n) ** BigInt(p);
  const exps = range(6).map((i) => sign === 1n ? (i === 0 ? k : 0) : Number(i < k));
  return { s: String(sign), pair: String(5n * (1n + sign)), exps,
    n: String(primes.reduce((acc, prime, i) => acc * prime ** BigInt(exps[i]), 1n)),
    squarefree: exps.every((e) => e <= 1) };
}
for (const p of [1, 2, 3, 4]) {
  for (const k of range(7)) {
    const r = await probe('registers', k, p), e = register(k, p);
    check('throat p=' + p + ', packets=' + k + ': parity, cancellation and prime register',
      r.p === p && r.k === k && r.turn === p * 360 && r.fermion === (p % 2 === 1) &&
      Object.entries(e).every(([key, value]) => same(r[key], value)));
  }
  check('throat p=' + p + ': six-packet drawer entry', same(bench.registers[p - 1], { p, ...register(6, p) }) ||
    Object.entries({ p, ...register(6, p) }).every(([key, value]) => same(bench.registers[p - 1][key], value)));
}
check('fermion 5 − 5 = 0, 30030; boson 5 + 5 = 10, 64',
  bench.primorial === '30030' && bench.registers[0].pair === '0' && bench.registers[0].n === '30030' &&
  bench.registers[1].pair === '10' && bench.registers[1].n === '64');

const lifts = await probe('lifts');
const load = 2n, loadDen = 5n;
const clock = fraction(loadDen - load, loadDen + load);
const rootPull = fraction(2n, 2n);
check('supertile load 2/5, clock 3/7, root pull 1 and [1:1:1] axis',
  bench.lift.mu === display(load, loadDen) && bench.lift.clock === clock.join('/') &&
  bench.lift.lambda === '1' && bench.lift.kstar === '1/2' &&
  Math.abs(Math.sin(bench.lift.elev * Math.PI / 180) ** 2 - 1 / 3) < 1e-12);
for (const k of range(6)) {
  check('lift λ=' + k + '/5: exact pull and force', same(lifts[k], {
    k, lam: fraction(BigInt(k), 5n), pull: fraction(BigInt(k), 5n), F: fraction(BigInt(k) - load, 5n)
  }) && same(bench.lift.F[k], [display(BigInt(k), 5n), display(BigInt(k) - load, 5n)]));
}
check('force changes from −2/5 at zero to +1/5 at 3/5',
  bench.lift.F[0][1] === '−2/5' && bench.lift.F[3][1] === '1/5');

const classical = range(16).map((n) => {
  const [a, b, c, d] = range(4).map((i) => (-1n) ** BigInt(Math.floor(n / 2 ** i) % 2));
  return a * (c + d) + b * (c - d);
});
const quantumSquared = 2n ** 2n * 2n;
check('all 16 deterministic CHSH assignments square to 4 and (2√2)² = 8',
  classical.every((s) => s ** 2n === 4n) && same(bench.bell.classical, classical.map(String)) &&
  bench.bell.max === '4' && bench.bell.square === String(quantumSquared) && bench.bell.all);

// Exercise reader controls on a reduced-motion page with the shared renderer.
async function click(selector, p = page) {
  await p.locator(selector).click();
  await settle(p);
}
async function card(i, p = page) {
  await click('[data-preset="' + presets[i] + '"]', p);
}
async function chip(group, attribute, value) {
  await click('#' + group + ' [data-' + attribute + '="' + value + '"]');
  return same(await page.locator('#' + group + ' [aria-pressed="true"]').evaluateAll((nodes, attr) =>
    nodes.map((n) => n.getAttribute('data-' + attr)), attribute), [String(value)]);
}
await card(0);
for (const [k, e] of expected.entries()) {
  const pressed = await chip('psiChips', 'psi', k);
  const s = await state();
  check('state chip ' + k + ' updates the live density ledger', pressed && same(s.psi, e.psi) &&
    same(s.socket.trace, ['1', '1']) && same(s.socket.coh, fraction(e.coh, e.n)) && s.socket.active === e.active);
}
await card(1);
for (const [k, e] of expected.entries()) {
  await chip('psiChips', 'psi', k);
  for (const eta of range(5)) {
    const pressed = await chip('etaChips', 'eta', eta), s = await state();
    const keep = BigInt(4 - eta);
    check('eta chip ' + eta + ' with state ' + k + ' updates live decoherence', pressed && s.scene === 'pinch' &&
      same(s.pinch.eta, fraction(BigInt(eta), 4n)) && same(s.pinch.trace, ['1', '1']) &&
      same(s.pinch.coh, fraction(keep * e.coh, 4n * e.n)) &&
      same(s.pinch.purity, fraction(16n * e.diagMass + keep ** 2n * e.offMass, 16n * e.n ** 2n)) && s.pinch.idem);
  }
}
await card(2);
for (const p of [1, 2, 3, 4]) {
  const pressed = await chip('passChips', 'pass', p), s = await state(), e = register(6, p);
  check('pass chip ' + p + ' updates live parity and register', pressed && s.throat.p === p &&
    s.throat.k === 6 && Object.entries(e).every(([key, value]) => same(s.throat[key], value)));
}
await card(3);
for (const k of range(6)) {
  const pressed = await chip('lamChips', 'lam', k), s = await state();
  const tauRoot = load + BigInt(k);
  check('lift chip ' + k + ' updates live force and clock', pressed && same(s.lift.lam, fraction(BigInt(k), 5n)) &&
    same(s.lift.F, fraction(BigInt(k) - load, 5n)) && same(s.lift.clock, clock) && same(s.lift.lambda, rootPull));
  check('lift root step at λ=' + k + '/5', same(s.lift.tauRoot, fraction(tauRoot, loadDen)), JSON.stringify(s.lift.tauRoot));
  if (k === 0 || k === 3) {
    const root = display(tauRoot, loadDen);
    const readout = await page.locator('#roLift').textContent();
    const tagTexts = await page.locator('#stage .tags .tag:visible').allTextContents();
    check('lift readout at λ=' + k + '/5 ends in root step ' + root,
      readout.trim().endsWith('Δτroot = 2/5 + ' + display(BigInt(k), loadDen) + ' = ' + root), readout);
    check('visible stage tag at λ=' + k + '/5 shows root step ' + root,
      tagTexts.some((text) => text.trim() === 'θ* · Δτroot = ' + root), tagTexts.join(' | '));
  }
}
await card(4);
for (const k of range(5)) {
  const pressed = await chip('compChips', 'comp', k), s = await state();
  check('component chip ' + k + ' selects ' + components[k], pressed && s.audit.k === k &&
    s.audit.key === components[k] && same(s.audit.bellSq, [['8', '1'], ['0', '1']]) && s.audit.classicalMax === '4');
}

const handle = page.locator('#stageHandle');
for (const [i, scene] of scenes.entries()) {
  await card(i);
  await handle.press('Home');
  await settle(page);
  const max = maxima[i], stops = [1, Math.floor(max / 2), max, Math.floor(max / 2), 0];
  const targets = await Promise.all(stops.map((v) => probe('dragTarget', v)));
  const box = await handle.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  for (const [j, target] of targets.entries()) {
    await page.mouse.move(target.x, target.y, { steps: 6 });
    await settle(page);
    const s = await state();
    check(scene + ' multi-step drag stop ' + j + ' reaches ' + stops[j], s.t === stops[j] && s.at[scene] === stops[j] && !s.playing, JSON.stringify(s.at));
    // Repeating the same pointer position must not cause a feedback jump.
    await page.mouse.move(target.x, target.y);
    await settle(page);
    check(scene + ' drag remains stable at ' + stops[j], (await state()).t === stops[j]);
  }
  await page.mouse.up();
  for (const [key, value] of [['End', max], ['ArrowLeft', max - 1], ['ArrowDown', max - 2], ['ArrowUp', max - 1], ['ArrowRight', max], ['Home', 0]]) {
    await handle.press(key);
    await settle(page);
    const s = await state();
    check(scene + ' keyboard ' + key + ' reaches ' + value, s.scene === scene && s.t === value && s.at[scene] === value && !s.playing);
  }
}
await card(0);
const views = [];
for (const name of ['panorama', 'side', 'above']) {
  const pressed = await chip('camChips', 'cam', name), s = await state();
  check('camera chip ' + name, pressed && s.cam === name);
  views.push([s.camera.yaw, s.camera.pitch]);
}
check('three distinct camera orientations', new Set(views.map(String)).size === 3);
await chip('camChips', 'cam', 'panorama');
const prism = await probe('prismTarget', 3, 3);
await page.mouse.click(prism.x, prism.y);
await settle(page);
const picked = await state();
check('clicking the row 3 prism selects row 3 and its exact diagonal and row coherence',
  picked.socket.slot === 3 && same(picked.socket.diag, fraction(expected[0].rho[3][3], expected[0].n)) &&
  same(picked.socket.row, fraction(sum(expected[0].rho[3].filter((_, j) => j !== 3)), expected[0].n)), JSON.stringify(picked.socket));

const evidence = await page.locator('#basis a[data-lean-gid]').evaluateAll((links) => links.map((a) => ({
  gid: a.dataset.leanGid, axiomFree: !!a.closest('.lean').querySelector('.af'), href: a.href
})));
// The supplied markup has eight axiom-free and twelve standard entries,
// including the final Bell-Tsirelson theorem.
check('basis contains 20 distinct pinned Lean GIDs, eight axiom-free and twelve standard',
  evidence.length === 20 && new Set(evidence.map((x) => x.gid)).size === 20 &&
  evidence.filter((x) => x.axiomFree).length === 8 && evidence.every((x) => /\/blob\/[0-9a-f]{40}\//.test(x.href)) &&
  evidence.some((x) => x.gid.endsWith('.bell_chsh_state_expectation_is_greatest')));

const bookLinks = new Set();
for (const selector of ['#basis .lean.open', '#drawer']) {
  const links = await page.locator(selector + ' a').evaluateAll((anchors) =>
    anchors.map((a) => a.getAttribute('href')).filter((href) => /^\.\.\/\.\.\/(zh|en)\//.test(href)));
  check(selector + ' links to both book editions', ['zh', 'en'].every((lang) =>
    links.some((href) => href.startsWith('../../' + lang + '/'))));
  for (const href of links) bookLinks.add(href);
}
for (const href of bookLinks) {
  const match = /^\.\.\/\.\.\/(zh|en)\/([\w-]+)\.html#([\w-]+)$/.exec(href);
  check('book link has a chapter and fragment: ' + href, !!match);
  if (!match) continue;
  const [, lang, slug, fragment] = match;
  const markdown = new URL(`../../${lang}/${slug}.md`, import.meta.url);
  try {
    const chapter = readFileSync(markdown, 'utf8');
    // Chapter headings use {#id}; open problems use a fenced block with .problem and #id.
    const problem = new RegExp(String.raw`^:::[ \t]+\{\.problem[ \t]+#${fragment}(?=[ \t}])`, 'm');
    check('book link resolves to a Markdown anchor: ' + href,
      chapter.includes(`{#${fragment}}`) || problem.test(chapter));
  } catch (error) {
    check('book link target is readable: ' + href, false, error.message);
  }
}

const embed = await T.open(BOOK, ID, '?embed=1&lang=en', {
  viewport: { width: 740, height: 620 }, locale: 'en-US', reducedMotion: 'reduce'
});
await settle(embed);
async function snapshot(p) {
  const { lens, hud, ...experiment } = await p.evaluate(() => window.__viz.state());
  const readouts = await p.locator('#readouts output').allTextContents();
  return { lens, hud, experiment, readouts };
}
for (const [p, name, toggle] of [[page, 'desktop', '#lens'], [embed, 'embed', '#lensMirror']]) {
  for (const i of range(5)) {
    // The embedded tour has the same card controls in the DOM.
    await p.locator('[data-preset="' + presets[i] + '"]').evaluate((b) => b.click());
    await settle(p);
    const before = await snapshot(p);
    await click(toggle, p);
    const after = await snapshot(p);
    const pressed = await p.locator('#lens, #lensMirror').evaluateAll((buttons) => buttons.map((b) => b.getAttribute('aria-pressed')));
    await click(toggle, p);
    check(name + ' ' + scenes[i] + ': lens changes title, preserves readings and restores state',
      before.lens === 0 && after.lens === 1 && before.hud.big !== after.hud.big &&
      same(before.experiment, after.experiment) && same(before.readouts, after.readouts) &&
      same(pressed, ['true', 'true']) && same(await snapshot(p), before));
    const leftovers = await cjkLeftovers(p);
    check(name + ' ' + scenes[i] + ': English text has no CJK, fullwidth characters or combining marks',
      leftovers.length === 0 && !/\p{M}/u.test(await p.locator('body').innerText()), leftovers.join(' | '));
  }
}
await embed.context().close();
await page.context().close();

for (const lang of ['zh', 'en']) {
  for (const [i, preset] of presets.entries()) {
    const still = await openStill(T, BOOK, ID, preset, lang);
    const s = await still.evaluate(() => window.__viz.state());
    check('still ' + lang + ' ' + scenes[i] + ' parks at its declared frame',
      s.preset === preset && s.scene === scenes[i] && s.t === stillStops[i] && !s.playing &&
      await still.locator('#stageHandle').isHidden() && await still.locator('#lensMirror').isHidden());
    const text = await still.locator('#hudBig, #hudSub, #legend, #readouts').allTextContents();
    const want = ['27/5', '11/50', '30030', '+1/5', '8'][i];
    check('still ' + lang + ' ' + scenes[i] + ' displays the exact result ' + want, text.join(' ').includes(want), text.join(' '));
    const { center, tags } = await still.evaluate(() => {
      const stage = document.querySelector('#stage').getBoundingClientRect();
      const { left, top } = document.querySelector('#stageHandle').style;
      const cx = stage.left + Number.parseFloat(left);
      const cy = stage.top + Number.parseFloat(top);
      const tags = [...document.querySelectorAll('.stage .tags .tag:not([hidden])')]
        .filter((tag) => tag.getClientRects().length && getComputedStyle(tag).visibility === 'visible')
        .map((tag) => {
          const box = tag.getBoundingClientRect();
          const clearance = Math.max(cx - 14 - box.right, box.left - (cx + 14),
            cy - 14 - box.bottom, box.top - (cy + 14));
          return { text: tag.textContent.trim(), clearance };
        });
      return { center: [cx, cy], tags };
    });
    const tooClose = tags.filter(({ clearance }) => clearance < 4);
    check('still ' + lang + ' ' + scenes[i] + ' keeps visible tags at least 4px from the handle square',
      center.every(Number.isFinite) && tags.length > 0 && tooClose.length === 0,
      JSON.stringify({ center, visibleTags: tags.length, tooClose }));
    await still.context().close();
  }
}
check('zero quality warnings', T.warnings.length === 0, JSON.stringify(T.warnings));
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
