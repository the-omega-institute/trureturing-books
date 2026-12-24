import { isDeepStrictEqual as same } from 'node:util';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'observer-entropy-ledger-energy-voucher-sandbox';
const entry = JSON.parse(readFileSync(join(ROOT, 'books', BOOK, 'viz', 'visualizations.json')))
  .visualizations.find(({ id }) => id === ID);
const lock = JSON.parse(readFileSync(join(ROOT, 'trureturing.lock.json')));
const scenes = ['ledger', 'voucher', 'wigner', 'walsh', 'root'];
const states = [
  ['[1⁸]', [1n, 1n, 1n, 1n, 1n, 1n, 1n, 1n]],
  ['[2, 1⁶, 0]', [2n, 1n, 1n, 1n, 1n, 1n, 1n, 0n]],
  ['[1², 0⁶]', [1n, 1n, 0n, 0n, 0n, 0n, 0n, 0n]],
  ['[1, 0⁷]', [1n, 0n, 0n, 0n, 0n, 0n, 0n, 0n]]
];
const stops = [0n, 1n, 2n, 3n, 4n];
const indices = [0, 1, 2, 3, 4, 5, 6, 7];
const sum = (values) => values.reduce((total, value) => total + value, 0n);
const dot = (a, b) => sum(a.map((value, i) => value * b[i]));

function fraction(n, d) {
  let a = n < 0n ? -n : n;
  let b = d;
  while (b !== 0n) [a, b] = [b, a % b];
  const numerator = String(n / a).replace('-', '−');
  return d === a ? numerator : numerator + '/' + d / a;
}

function entropy(psi, eta, scale) {
  const N4 = dot(psi, psi) ** 2n;
  const D4 = sum(psi.map((x) => x ** 4n));
  const denominator = scale ** 2n * N4;
  const removed = eta * (2n * scale - eta);
  const support = BigInt(psi.filter((x) => x !== 0n).length);
  // Sum the squared damped density-matrix entries on one common denominator.
  const purity = sum(psi.flatMap((x, i) => psi.map((y, j) =>
    (x * y * (i === j ? scale : scale - eta)) ** 2n)));
  const deficit = fraction(removed * (N4 - D4), denominator);
  return {
    N4: String(N4), D4: String(D4), cap: fraction(N4 - D4, N4),
    S: deficit, purity: fraction(purity, denominator),
    evicted: fraction(support * (support - 1n) * removed, scale ** 2n),
    closed: deficit === fraction(denominator - purity, denominator) && 8n * D4 >= N4
  };
}

function fractranTrace(initial) {
  const rules = [[3n, 14n], [15n, 11n]];
  const trace = [initial];
  const step = (n) => rules.map(([a, b]) => [n * a, b])
    .find(([product, denominator]) => product % denominator === 0n);
  while (trace.length <= 17) {
    const next = step(trace.at(-1));
    if (!next) return { trace, halted: true };
    trace.push(next[0] / next[1]);
  }
  return { trace, halted: false };
}

function voucher(units, tax) {
  const initial = 2n ** 14n * 7n ** units * 11n ** tax;
  const { trace, halted } = fractranTrace(initial);
  const exps = { two: Number(14n - units), three: Number(units + tax), five: Number(tax), seven: 0, eleven: 0 };
  const terminal = 2n ** (14n - units) * 3n ** (units + tax) * 5n ** tax;
  const lower = 14n - units;
  const upper = units + tax;
  const common = {
    v: fraction(units, 16n), tau: fraction(tax, 16n),
    lower: fraction(lower, 16n), upper: fraction(upper, 16n),
    first: fraction(units - (14n - lower), 16n), dS: fraction(lower + upper - 14n, 16n),
    over: upper > 14n, steps: trace.length - 1
  };
  return {
    trace,
    live: { ...common, n: String(terminal), exps },
    bench: { ...common, posted: trace.at(-1) === terminal, halted, loop: '0', exps }
  };
}

const weight = (mask) => [1, 2, 4].filter((bit) => mask & bit).length;
const words = indices.map((i) => indices.map((j) => (-1n) ** BigInt(weight(i & j))));
const transpose = (matrix) => indices.map((j) => matrix.map((row) => row[j]));
const gramIs = (matrix, scale) => transpose(matrix).every((column, i, columns) =>
  columns.every((other, j) => dot(column, other) === (i === j ? scale : 0n)));
const ontic = states[3][1];
const slices = [[1n, 0n], [3n, 1n], [2n, 1n], [3n, 2n], [1n, 1n]];

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });

const page = await T.open(BOOK, ID, '?lang=en', { locale: 'en-US', reducedMotion: 'reduce' });
const state = () => page.evaluate(() => window.__ENTROPY_LEDGER__.state());
const pressed = (attribute) => page.locator('[data-' + attribute + '][aria-pressed="true"]')
  .evaluateAll((buttons, attr) => buttons.map((button) => button.getAttribute('data-' + attr)), attribute);
const click = async (selector) => {
  await page.locator(selector).click();
  await settle(page);
};
async function choose(attribute, value) {
  await click('[data-' + attribute + '="' + value + '"]');
  return same(await pressed(attribute), [String(value)]);
}
const displayed = (id) => page.locator(id).textContent();
const bench = await page.evaluate(() => window.__ENTROPY_LEDGER__.bench());

const titles = await page.locator('#presets [data-preset]').evaluateAll((buttons) => buttons.map((button) => [
  button.dataset.preset, button.querySelector('.zh').textContent, button.querySelector('.en').textContent
]));
check('five bilingual card titles and their order match the registry',
  titles.length === 5 && same(titles, entry.presets.map((id) => [id, entry.preset_titles[id].zh, entry.preset_titles[id].en])));
const badges = await page.locator('#basis [data-lean-gid]').evaluateAll((links) => links.map((link) => ({
  gid: link.dataset.leanGid,
  label: link.closest('.lean').querySelector('.ok').textContent,
  axiomFree: !!link.closest('.lean').querySelector('.ok .af'),
  href: link.href
})));
// Basis positions whose frozen declarations record no axioms: the first six and objective_claim_requires_invariant_common_factor.
const BLUE = new Set([0, 1, 2, 3, 4, 5, 14]);
check('basis links to 20 distinct pinned Lean theorems with seven blue and thirteen green badges',
  badges.length === 20 && new Set(badges.map(({ gid }) => gid)).size === 20 &&
  same(badges.map(({ gid }) => gid), entry.lean.map(({ gid }) => gid)) &&
  badges.every(({ gid, label, axiomFree, href }, i) =>
    lock.declarations[gid]?.kind === 'theorem' && label.startsWith('LEAN ✓') &&
    axiomFree === BLUE.has(i) && axiomFree === (lock.declarations[gid].axioms?.length === 0) &&
    /\/blob\/[a-f0-9]{40}\//.test(href) && (!lock.commit || href.includes('/blob/' + lock.commit + '/'))));
check('basis includes the numerical evidence', await page.locator('#basis .lean.num').count() === 1);

for (const [i, [label, psi]] of states.entries()) {
  const selected = await choose('psi', i);
  const rows = stops.map((eta) => entropy(psi, eta, 4n));
  const { N4, D4, cap, evicted } = rows[4];
  check(label + ' bench agrees with the independent deficit and density-matrix purity',
    same(bench.ledger[i], {
      psi: label, N4, D4, cap, evicted, S: rows.map((r) => r.S), purity: rows.map((r) => r.purity),
      closed: rows.every((r) => r.closed)
    }), JSON.stringify(bench.ledger[i]));
  for (const [k, { closed, ...row }] of rows.entries()) {
    const chip = await choose('eta', k);
    const live = await state();
    const eta = fraction(BigInt(k), 4n);
    const expected = { ...row, eta, psi: psi.map(Number), exact: true };
    const readout = await displayed('#roLedger');
    check(label + ' at η = ' + eta + ' shows the exact live ledger',
      selected && chip && closed && live.scene === 'ledger' && live.t === k && same(live.ledger, expected) &&
      readout.includes(' = ' + row.S + ' · Tr ρ² = ' + row.purity), JSON.stringify(live.ledger));
  }
}
check('uniform entropy landmarks, residual purity and skewed-state cap match the chapter',
  same(bench.ledger[0].S, ['0', '49/128', '21/32', '105/128', '7/8']) &&
  bench.ledger[0].purity[2] === '11/32' && bench.ledger[0].evicted === '56' &&
  bench.ledger[1].cap === '39/50' && bench.ledger[2].cap === '1/2' && bench.ledger[3].cap === '0' &&
  same(bench.split, { closed: true, frames: 20, idempotent: true, full: true }));

for (const [lang, shrinking, growing] of [
  ['zh', '紫色一段按 (1 − η)² 缩短', '品红一段按 η(2 − η) 长高'],
  ['en', 'the violet part of each cell shrinks by (1 − η)²', 'the magenta part grows by η(2 − η)']
]) {
  const ledger = await T.open(BOOK, ID, `?lang=${lang}`);
  await settle(ledger);
  await ledger.locator('#rew').click();
  await ledger.locator('#play').click();
  const frame = await ledger.waitForFunction(() => {
    const { scene, t, playing } = window.__ENTROPY_LEDGER__.state();
    if (scene !== 'ledger' || !playing || t < 0.5 || t >= 1) return null;
    window.TRV.kit.flush();
    return { t, hud: document.querySelector('#hudSub').innerText };
  });
  const { t, hud } = await frame.jsonValue();
  check('ledger between stops (' + lang + ') attributes shrinking to violet and growth to magenta',
    hud.includes(shrinking) && hud.includes(growing), JSON.stringify({ t, hud }));
  await ledger.context().close();
}

const voucherUnits = [0n, 4n, 8n, 12n];
const taxUnits = [1n, 2n, 4n];
check('bench exposes all 12 voucher and tax pairs', bench.voucher.length === 12);
for (const [i, units] of voucherUnits.entries()) {
  const selected = await choose('voucher', i);
  for (const [j, tax] of taxUnits.entries()) {
    const chip = await choose('tax', j);
    const expected = voucher(units, tax);
    const live = await state();
    const record = bench.voucher[i * taxUnits.length + j];
    const { dS, v, tau, steps } = expected.live;
    const readout = await displayed('#roVoucher');
    check('v = ' + v + ', τ = ' + tau + ' balances and posts the FRACTRAN ledger',
      selected && chip && expected.bench.halted && expected.bench.posted &&
      expected.bench.first === '0' && dS === tau && live.scene === 'voucher' && live.t === i &&
      same(record, expected.bench) && same(live.voucher, expected.live) &&
      readout.includes('v − v = 0 · ΔS = ' + dS) && readout.includes('→ ' + steps + ' steps →'),
      JSON.stringify({ bench: record, live: live.voucher }));
  }
}
const demo = voucher(12n, 2n);
const demoTrace = Array.from({ length: 15 }, (_, step) => {
  const transfers = BigInt(Math.min(step, 12));
  const taxes = BigInt(Math.max(0, step - 12));
  return 2n ** (14n - transfers) * 7n ** (12n - transfers) * 11n ** (2n - taxes) *
    3n ** (transfers + taxes) * 5n ** taxes;
});
check('the 14-step [3/14, 15/11] trace transfers 12 units then posts 2 taxes',
  same(demo.trace, demoTrace) && demo.live.n === String(2n ** 2n * 3n ** 14n * 5n ** 2n) &&
  (await displayed('.en [data-bench="fractran"]')).includes('[3/14, 15/11]') &&
  (await displayed('.en [data-bench="fractran"]')).includes('14 steps'));

const friendRows = [0n, 1n, 2n].map((k) => {
  const { S, purity } = entropy(states[0][1], k, 2n);
  return { eta: fraction(k, 2n), S, dtau: S, purity };
});
check('Wigner bench agrees with the three independent dephasing stations', same(bench.wigner, friendRows));
for (const [i, A] of friendRows.entries()) {
  const inner = await choose('eta-a', i);
  for (const [j, B] of friendRows.entries()) {
    const outer = await choose('eta-b', j);
    const live = await state();
    check('Wigner ledgers at ηA = ' + A.eta + ' and ηB = ' + B.eta,
      inner && outer && live.scene === 'wigner' && live.t === i &&
      same(live.wigner, { etaA: A.eta, etaB: B.eta, SA: A.S, dtauA: A.dtau, SB: B.S, dtauB: B.dtau, purityAB: B.purity }) &&
      (await displayed('#roKey')).includes('(' + A.S + ', ' + A.dtau + ') | (' + B.S + ', ' + B.dtau + ')'));
  }
}
await choose('eta-a', 2);
await choose('eta-b', 0);
const envelopes = (await state()).wigner;
check('the fully recorded friend sees (7/8, 7/8) while the coherent exterior sees (0, 0)',
  same([envelopes.SA, envelopes.dtauA, envelopes.SB, envelopes.dtauB, envelopes.purityAB], ['7/8', '7/8', '0', '0', '1']));

const { H8, characters } = await page.evaluate(() => ({
  H8: window.__ENTROPY_LEDGER__.hadamard8(), characters: window.__ENTROPY_LEDGER__.walshTable()
}));
const once = words.map((row) => dot(row, ontic));
const twice = words.map((row) => dot(row, once));
check('integer H8 matches the Walsh characters and its Gram matrix is 8 I8',
  same(H8, words.map((row) => row.map(String))) && same(H8, characters) &&
  gramIs(H8.map((row) => row.map(BigInt)), 8n) && bench.hadamard8.gram && bench.hadamard8.walsh);
check('H8 maps the ontic state to all ones and H8 squared maps it to eight times itself',
  same(once, states[0][1]) && same(twice, ontic.map((x) => 8n * x)) &&
  same(bench.hadamard8.psi, once.map(String)) && same(bench.hadamard8.twice, twice.map(String)));

const cosines = ['1', '4/5', '3/5', '5/13', '0'];
for (const [i, [a, b]] of slices.entries()) {
  const chip = await choose('slice', i);
  const norm = a * a + b * b;
  const matrix = words.map((row, r) => row.map((sign, c) =>
    sign * a ** BigInt(3 - weight(r ^ c)) * b ** BigInt(weight(r ^ c))));
  const vector = matrix.map((row) => dot(row, ontic));
  const coords = vector.map(String);
  const ab = [Number(a), Number(b)];
  const cos = fraction(a * a - b * b, norm);
  const alpha = 2 * Math.atan2(Number(b), Number(a));
  const { S, purity } = entropy(vector, 1n, 1n);
  const isH8 = same(matrix, words);
  const { alpha: degrees, ...record } = bench.slices[i];
  const live = await state();
  check('Walsh slice (' + ab.join(', ') + ') has cosine ' + cosines[i] + ' and exact deficit ' + S,
    chip && cos === cosines[i] && gramIs(matrix, norm ** 3n) &&
    Math.abs(degrees - alpha * 180 / Math.PI) < 1e-12 &&
    same(record, { ab, cos, S, purity, coords, gram: true, closed: true, isH8 }) &&
    live.scene === 'walsh' && live.t === i && Math.abs(live.walsh.alpha - alpha) < 1e-12 &&
    same(live.walsh, { ab, cos, alpha: live.walsh.alpha, S1: '0', S2: S, coords, isH8 }) &&
    (await displayed('#roWalsh')).includes('S₂ = ' + S), JSON.stringify(live.walsh));
}
check('the aligned entropy is zero and the fully turned slice is H8',
  bench.S1 === '0' && bench.hadamard8.isH8 && bench.slices[0].S === '0' && bench.slices[4].S === '7/8');

for (const stop of [0, 1, 2, 3]) {
  const tier = await choose('tier', stop);
  const k = 3 - stop;
  const nodes = 2n ** BigInt(k);
  const S = fraction(nodes - 1n, nodes);
  const E = fraction(8n - nodes, 8n * nodes);
  const purity = fraction(1n, nodes);
  check('root bench accounts for all ' + nodes + ' nodes at tier ' + k, same(bench.root[k],
    { k, nodes: Number(nodes), S, tau: S, purity, E, dual: [S, '0'] }));
  for (const [i, [pillar, value]] of [['tau', S], ['S', S], ['E', E], ['dual', S]].entries()) {
    const selected = await choose('pillar', i);
    const live = await state();
    const { dottie, ...root } = live.root;
    check('tier ' + k + ' selects the ' + pillar + ' pillar with value ' + value,
      tier && selected && live.scene === 'root' && live.t === stop &&
      same(root, { k, pillar, value, S, E, purity, kstar: '1/2' }) &&
      Math.abs(Math.cos(dottie) - dottie) < 1e-12);
  }
}
check('the root bench records the rational jet and orthogonal triad',
  same(bench.theta.jet, ['1/2', '−1/2', '1/4']) && bench.theta.kstar === '1/2' && bench.theta.triad === '1/4');

for (const speed of ['0.5', '2', '1']) {
  check('speed chip selects ' + speed + '×', await choose('speed', speed));
}
for (const cam of ['side', 'above', 'panorama']) {
  const before = (await state()).camera;
  const selected = await choose('cam', cam);
  const live = await state();
  check('camera chip moves the stage to the ' + cam + ' view',
    selected && live.cam === cam && Math.abs(live.camera.pitch - before.pitch) > 0.1);
}

const handle = page.locator('#stageHandle');
const endStops = [4, 3, 2, 4, 3];
const lensInvariant = ({ lens, hud, ...rest }) => rest;
const lensButtons = (p) => p.locator('#lens, #lensMirror').evaluateAll((buttons) =>
  buttons.map((button) => button.getAttribute('aria-pressed')));
for (const [i, id] of entry.presets.entries()) {
  const scene = scenes[i];
  const max = endStops[i];
  const picked = await choose('preset', id);
  const before = await state();
  const readout = await displayed('#roKey');
  await click('#lens');
  const model = await state();
  const modelOn = same(await lensButtons(page), ['true', 'true']) &&
    (await displayed('#keyPill strong')) === 'MODEL' && (await displayed('#roKey')) === readout;
  await click('#lens');
  const restored = await state();
  check(scene + ' has both synchronized lenses and keeps its exact readouts',
    picked && before.scene === scene && before.preset === id && before.t === max && before.max === max &&
    modelOn && model.lens === 1 && model.hud.big !== before.hud.big &&
    same(lensInvariant(model), lensInvariant(before)) && same(restored, before) &&
    same(await lensButtons(page), ['false', 'false']) && (await displayed('#keyPill strong')) === 'LEAN ✓ / NUM');

  const keys = [['Home', 0], ['ArrowLeft', 0], ['ArrowRight', 1], ['ArrowUp', 2],
    ['ArrowDown', 1], ['ArrowLeft', 0], ['End', max], ['ArrowRight', max]];
  const keyboard = [];
  for (const [key] of keys) {
    await handle.press(key);
    await settle(page);
    const live = await state();
    keyboard.push([live.scene, live.t, live.at[scene], live.playing]);
  }
  check(scene + ' handle reaches and clamps keyboard stops', same(keyboard,
    keys.map(([, stop]) => [scene, stop, stop, false])), JSON.stringify(keyboard));

  await handle.scrollIntoViewIfNeeded();
  const targets = await page.evaluate((count) => Array.from({ length: count + 1 },
    (_, stop) => window.__ENTROPY_LEDGER__.dragTarget(stop)), max);
  const box = await handle.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  const capture = await handle.evaluate((button) => button.classList.contains('dragging'));
  const drag = [];
  const path = [...stops.slice(0, max).map(Number).reverse(), ...stops.slice(1, max + 1).map(Number)];
  try {
    for (const stop of path) {
      const { x, y } = targets[stop];
      await page.mouse.move(x, y, { steps: 6 });
      const samples = [];
      for (const offset of [0, -1, 1, 0]) {
        await page.mouse.move(x + offset, y);
        await settle(page);
        const live = await state();
        samples.push([live.t, live.at[scene], live.playing, Number(await page.locator('#now').inputValue())]);
      }
      drag.push(samples);
    }
  } finally {
    await page.mouse.up();
    await settle(page);
  }
  check(scene + ' handle drags down and back up without oscillating at any stop',
    capture && same(drag, path.map((stop) => Array.from({ length: 4 }, () => [stop, stop, false, stop]))) &&
    !(await handle.evaluate((button) => button.classList.contains('dragging'))) && (await state()).t === max,
    JSON.stringify({ path, drag }));
}

const embed = await T.open(BOOK, ID, '?embed=1&lang=en', {
  viewport: { width: 740, height: 620 }, locale: 'en-US', reducedMotion: 'reduce'
});
await settle(embed);
const mirror = embed.locator('#lensMirror');
await mirror.click();
await settle(embed);
const mirrorOn = same(await lensButtons(embed), ['true', 'true']);
await mirror.click();
await settle(embed);
check('the embedded lab exposes a working lens switch in the tour bar',
  mirrorOn && same(await lensButtons(embed), ['false', 'false']));
await embed.context().close();

const captionValues = [
  ({ ledger }) => ledger.eta === '1' && ledger.S === '7/8' && ledger.purity === '1/8' && ledger.evicted === '56',
  ({ voucher }) => voucher.v === '3/4' && voucher.tau === '1/8' && voucher.lower === '1/8' &&
    voucher.upper === '7/8' && voucher.first === '0' && voucher.dS === '1/8',
  ({ wigner }) => same([wigner.SA, wigner.dtauA, wigner.SB, wigner.dtauB], ['7/8', '7/8', '0', '0']),
  ({ walsh }) => walsh.isH8 && walsh.S1 === '0' && walsh.S2 === '7/8',
  ({ root }) => root.k === 0 && root.S === '0' && root.kstar === '1/2'
];
for (const [i, id] of entry.presets.entries()) {
  for (const lang of ['zh', 'en']) {
    const still = await openStill(T, BOOK, ID, id, lang);
    const live = await still.evaluate(() => window.__ENTROPY_LEDGER__.state());
    const leftovers = lang === 'en' ? await cjkLeftovers(still) : [];
    check(scenes[i] + ' still (' + lang + ') shows the values cited in the chapter',
      live.scene === scenes[i] && live.t === endStops[i] && !live.playing &&
      captionValues[i](live) && leftovers.length === 0,
      JSON.stringify({ t: live.t, readout: live[scenes[i]], leftovers }));
    const { cx, cy, tags } = await still.evaluate(() => {
      const stage = document.querySelector('#stage');
      const { left, top } = stage.getBoundingClientRect();
      const { style } = document.querySelector('#stageHandle');
      const cx = left + stage.clientLeft + parseFloat(style.left);
      const cy = top + stage.clientTop + parseFloat(style.top);
      const tags = [...stage.querySelectorAll('.tags .tag:not([hidden])')]
        .filter((tag) => tag.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
        .map((tag) => ({ text: tag.textContent, rect: tag.getBoundingClientRect().toJSON() }));
      return { cx, cy, tags };
    });
    // Keep both the 14 px exclusion square and a 4 px gap from the 12 px halo.
    const overlaps = tags.filter(({ rect }) => {
      const dx = Math.max(rect.left - cx, cx - rect.right, 0);
      const dy = Math.max(rect.top - cy, cy - rect.bottom, 0);
      return (dx <= 14 && dy <= 14) || Math.hypot(dx, dy) < 12 + 4;
    });
    check(scenes[i] + ' still (' + lang + ') keeps visible tags clear of the amber halo',
      Number.isFinite(cx) && Number.isFinite(cy) && tags.length > 0 && overlaps.length === 0,
      JSON.stringify({ cx, cy, tagCount: tags.length, overlaps }));
    await still.context().close();
  }
}

check('OMEGA//ENTROPY-LEDGER interactions produce no browser errors', T.errors.length === 0, T.errors.join(' | '));
check('OMEGA//ENTROPY-LEDGER meets the stage checks without warnings', T.warnings.length === 0,
  T.warnings.map(({ name }) => name).join(' | '));
await T.finish();
