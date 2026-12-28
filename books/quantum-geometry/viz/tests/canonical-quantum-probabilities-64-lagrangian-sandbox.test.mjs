import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, solidChecks, openStill, overflowX, cjkLeftovers,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'canonical-quantum-probabilities-64-lagrangian-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'stern-gerlach-8fiber-and-symplectic-half-split',
  'rational-malus-arc-and-zeno-freeze',
  'double-slit-which-way-and-quantum-eraser',
  'epr-bell-chsh-rational-arcs-and-3axis-ghz',
  'bose-2080-fermi-2016-and-hom-beam-splitter',
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const list = n => Array.from({ length: n }, (_, i) => i);

// Registration and theory links.
const slug = 'canonical-quantum-probabilities-from-64-lagrangian-fibers-malus-chsh-ghz-and-hom';
const section = lang => '../' + lang + '/ch38-s67-' + slug + '.html#sec-ch38-' + slug;
const ledger = lang => '../' + lang + '/appendix-a-s03-verbatim-ledger.html#a226';
const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id) || {};
equal('§38.67 live lab', [entry.code, entry.status, entry.chapter, entry.section, entry.lean, entry.presets],
  ['OMEGA//QUANTUM-PROB-64', 'live', 38, '38.67', [], cards]);
equal('Both editions link to §38.67 then A226', entry.theory, [
  { label: '§38.67', label_en: '§38.67', href: section('zh'), href_en: section('en') },
  { label: 'A226', label_en: 'A226', href: ledger('zh'), href_en: ledger('en') },
]);

// Shared tokens, shell and evidence.
await T.goto(book, id, '?lang=en');
await page.evaluate(() => document.fonts.ready);
await settle(page);
equal('Shared screen tokens and local aliases', await page.evaluate(screen => {
  const mismatches = [];
  for (const selector of [':root', '.app.lab', '#stage', '#drawer']) {
    const style = getComputedStyle(document.querySelector(selector));
    for (const [key, expected] of Object.entries(screen)) {
      const alias = key === 'stage' ? '--stage-bg' : '--' + key;
      for (const name of ['--tr-' + key, alias]) {
        const actual = style.getPropertyValue(name).trim();
        if ((name !== alias || actual) && actual !== expected) mismatches.push([selector, name, actual]);
      }
    }
  }
  return mismatches;
}, tokens), []);
for (const file of ['index.html', 'style.css', 'main.js']) {
  const source = readFileSync(new URL('../' + id + '/' + file, import.meta.url), 'utf8');
  const colors = source.replace(/&#\w+;|href="[^"]*"/g, '')
    .match(/#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b|\b(?:rgb|hsl)a?\(|--tr-[\w-]+\s*:|data-tr-palette/gi) || [];
  equal(file + ' uses shared colors only', colors, []);
}
equal('Exactly five direct children of .app.lab', await page.locator('.app.lab#app > *').evaluateAll(nodes =>
  nodes.map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.'))),
['header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail']);
equal('Canonical lab shell', await page.evaluate(() => [
  '.brand .logo[data-text="OMEGA//QUANTUM-PROB-64"] > b', '.tagline em', '.status .langs [data-lang-set="zh"]',
  'aside.col.deck#rail #presets.presets.cards', '#stage > canvas#cv', '#stage > .scan', '#stage > .vig',
  '#stage > .bracket.tl', '#stage > .bracket.tr', '#stage > .bracket.bl', '#stage > .bracket.br',
  '#stage > .hud-tl', '#stage > .hud-tr', '#stage > .hud-bl', '#stage > .handle#stageHandle',
  '.center > #stage + #tour + .strip canvas#trend', 'aside.col.side dl.ro#readouts', '#evidence > #infoBtn',
  'body > .drawer#drawer > .sheet[role="dialog"][aria-modal="true"]',
].filter(selector => !document.querySelector(selector))), []);
equal('Status pills', await page.locator('.status .pill').evaluateAll(nodes => nodes.map(el => [el.className, el.textContent])),
  [['pill hot', '§38.67'], ['pill', 'A226']]);
check('Stage has a size container and an isolated handle halo', await page.evaluate(() => {
  const halo = getComputedStyle(document.getElementById('stageHandle')).boxShadow;
  const probe = document.createElement('i');
  probe.style.color = 'var(--stage-bg)';
  document.getElementById('stage').append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return getComputedStyle(document.getElementById('stage')).containerType === 'size' && halo.includes(color);
}));
equal('Four visible evidence boxes', await page.locator('#evidence > .lean').evaluateAll(boxes => boxes.map(el => {
  const style = getComputedStyle(el);
  return [el.className, el.querySelector('.ok').textContent, el.id,
    el.getClientRects().length > 0 && style.visibility === 'visible' && style.opacity === '1'];
})), [['lean num', 'NUM', '', true], ['lean model', 'MODEL', '', true], ['lean argued', 'ARGUED', '', true],
  ['lean open', 'OPEN', 'prob-ch38-qubit-wigner-negativity-tsirelson-and-fermion-spin-statistics', true]]);
for (const [kind, token] of Object.entries(evidence)) {
  equal('Evidence color ' + kind, await page.locator('#evidence .lean.' + kind + ' .ok').evaluate(el => getComputedStyle(el).color),
    'rgb(' + tokens[token].slice(1).match(/../g).map(hex => parseInt(hex, 16)).join(', ') + ')');
}
check('Drawer repeats the evidence without duplicate IDs', await page.evaluate(() => {
  const text = selector => [...document.querySelectorAll(selector)].map(el => el.className + el.textContent).join('|');
  const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
  return text('#evidence > .lean') === text('.drawer-evidence > .lean') && new Set(ids).size === ids.length;
}));
equal('No Lean verification is claimed', await page.locator('[data-lean-gid], .okmark, .sw.ok, .c-ok').count(), 0);
equal('Preset identities and translations', await page.locator('.preset').evaluateAll(nodes =>
  nodes.map(b => [b.dataset.preset, b.querySelector('.zh').textContent, b.querySelector('.en').textContent])),
cards.map(k => [k, entry.preset_titles?.[k]?.zh, entry.preset_titles?.[k]?.en]));

// Independent mathematics on strings, matrices and BigInt fractions, never on
// the masks and shifts the page uses. A cell is a base-4 word, x first.
const probe = (fn, arg) => page.evaluate(fn, arg);
const audit = await probe(() => QPROB_DEBUG.audit);
const same = ([a, b], [c, d]) => BigInt(a) * BigInt(d) === BigInt(b) * BigInt(c);
const digits = w => w.toString(4).padStart(3, '0').split('').reverse().map(Number);
const q = (w, i) => digits(w)[i] > 1 ? 1 : 0, p = (w, i) => digits(w)[i] % 2;
const operator = w => digits(w).map(d => 'IZXY'[d]).join('');
equal('Cells name the 64 Pauli words', audit.names, list(64).map(operator));
// Two Pauli words commute when they differ, away from I, on an even number of axes.
const clashes = (u, v) => [0, 1, 2].filter(i => operator(u)[i] !== 'I' && operator(v)[i] !== 'I' && operator(u)[i] !== operator(v)[i]).length;
const omega = await probe(() => Array.from({ length: 64 }, (_, u) => Array.from({ length: 64 }, (_, v) => QPROB_DEBUG.omega(u, v))));
equal('All 4096 symplectic products', omega, list(64).map(u => list(64).map(v => clashes(u, v) % 2)));
const splits = await probe(() => Array.from({ length: 64 }, (_, v) => QPROB_DEBUG.split(v).length));
equal('63 of 63 nonidentity observables split 32 to 32', splits, [64, ...list(63).map(() => 32)]);

// A basis choice such as XZZ fixes p on X axes and q on Z axes.
const fiber = (axes, bits) => list(64).filter(w => [0, 1, 2].every(i => (axes[i] === 'X' ? p : q)(w, i) === bits[i]));
const prepared = fiber('ZZZ', [0, 0, 0]);
const choices = { same: ['ZZZ', [0, 0, 0]], flip: ['ZZZ', [1, 0, 0]], x1: ['XZZ', [0, 0, 0]], x2: ['XXZ', [0, 0, 0]], x3: ['XXX', [0, 0, 0]] };
const hits = { same: 8, flip: 0, x1: 4, x2: 2, x3: 1 };
equal('Prepared fiber', audit.prepared, prepared);
for (const [key, [axes, bits]] of Object.entries(choices)) {
  const cells = fiber(axes, bits);
  equal('Fiber ' + key, audit.experiments[key], { fiber: cells, hits: cells.filter(w => prepared.includes(w)).length });
  equal('Fiber ' + key + ' has 8 cells and overlap ' + hits[key], [cells.length, audit.experiments[key].hits], [8, hits[key]]);
}
// A fiber is a coset. Differences of its cells commute, so it is isotropic.
const minus = (u, v) => list(3).reduce((w, i) => w + 4 ** i * (2 * ((q(u, i) + q(v, i)) % 2) + (p(u, i) + p(v, i)) % 2), 0);
check('Every fiber, the Bell fiber included, is maximal isotropic', [...Object.values(audit.experiments).map(e => e.fiber), audit.bell].every(cells =>
  cells.length === 8 && cells.every(a => cells.every(b => cells.every(c => clashes(minus(a, cells[0]), minus(b, c)) % 2 === 0)))));
// The same five numbers from state vectors: |⟨0|H|0⟩|² = 1/2 on each rotated axis.
equal('Overlaps match amplitude squares', [0, 1, 2, 3].map(k => 8 / 2 ** k), ['same', 'x1', 'x2', 'x3'].map(k => audit.experiments[k].hits));
equal('Z → X → Z resets to 4 : 4', audit.reset, [0, 1].map(b => fiber('XZZ', [0, 0, 0]).filter(w => q(w, 0) === b).length));
equal('The reset is even', audit.reset, [4, 4]);

const malus = [[0, 1], [1, 3], [1, 2], null, [1, 1], null, [1, 0]];
const shares = [[1, 1], [9, 10], [4, 5], [3, 4], [1, 2], [1, 4], [0, 1]];
equal('Seven Malus shares', audit.angles.map(a => a.share), shares);
check('v²/(u² + v²) at every Cayley pair', malus.every((pair, i) => !pair ||
  isDeepStrictEqual(audit.angles[i].pair, pair) && same(audit.angles[i].share, [pair[1] ** 2, pair[0] ** 2 + pair[1] ** 2])));
check('(1 + cos θ)/2 at 60° and 120°', [[3, 60], [5, 120]].every(([i, degrees]) => !audit.angles[i].pair &&
  Math.abs(audit.angles[i].share[0] / audit.angles[i].share[1] - (1 + Math.cos(degrees * Math.PI / 180)) / 2) < 1e-12));
const zeno = { 1: ['1', '2'], 2: ['16', '25'], 4: ['65536', '83521'], 10: [String(100n ** 10n), String(101n ** 10n)] };
equal('Zeno survival fractions', await probe(() => Object.fromEntries([1, 2, 4, 10].map(N => [N, QPROB_DEBUG.survival(N)]))), zeno);
equal('Rounded percentages', await probe(z => Object.values(z).map(([a, b]) => QPROB_DEBUG.percent(a, b)), zeno), ['50%', '64%', '≈ 78.47%', '≈ 90.53%']);
const climb = Object.values(zeno).map(f => f.map(BigInt));
check('Survival climbs strictly', climb.slice(1).every(([a, b], i) => a * climb[i][1] > climb[i][0] * b));

// Kronecker matrices on (path, detector) with unnormalized Hadamards.
const kron = (A, B) => A.flatMap(r => B.map(s => r.flatMap(a => s.map(b => a * b))));
const act = (M, v) => M.map(r => r.reduce((t, a, i) => t + a * v[i], 0));
const H = [[1, 1], [1, -1]], I2 = [[1, 0], [0, 1]];
equal('Pointer triples', audit.pointers, [[1, 0, 1], [4, 3, 5], [3, 4, 5], [5, 12, 13], [0, 1, 1]]);
const interference = audit.pointers.map(([c, s, r]) => [false, true].map(erase => {
  const amplitudes = act(kron(H, erase ? H : I2), [r, 0, c, s]), squares = amplitudes.map(a => a * a);
  return { amplitudes, squares, total: squares.reduce((a, b) => a + b), ports: [squares[0] + squares[1], squares[2] + squares[3]] };
}));
equal('Interferometer at all pointers and both detector bases',
  await probe(() => [0, 1, 2, 3, 4].map(i => [false, true].map(e => QPROB_DEBUG.interferometer(i, e)))), interference);
equal('Coherent (4, 0), which-way (2, 2), eraser (2, 0, 0, 2)',
  [interference[0][0].ports, interference[4][0].ports, interference[4][1].amplitudes], [[4, 0], [2, 2], [2, 0, 0, 2]]);
check('Erasing never changes the screen total', interference.every(([a, b]) => same([a.ports[0], a.total], [b.ports[0], b.total])));
// ⟨P⟩ from real matrices. Y ⊗ Y is real, a single Y averages to 0.
const matrices = { I: I2, X: [[0, 1], [1, 0]], Z: [[1, 0], [0, -1]], Y: [[0, -1], [1, 0]] };
const expectations = ({ amplitudes: v }) => list(64).map(w => {
  const [x, y, z] = operator(w);
  if (z === 'X' || z === 'Y') return 0;
  const value = act(kron(matrices[x], matrices[y]), v).reduce((t, a, i) => t + a * v[i], 0);
  return value === 0 ? 0 : x + y === 'YY' ? -value : value;
});
const cells64 = await probe(() => [0, 1, 2, 3, 4].map(i => [false, true].map(e => QPROB_DEBUG.paulis(i, e).map(x => x || 0))));
equal('64 Pauli values of every interferometer state', cells64, interference.map(row => row.map(expectations)));
check('Pauli squares add up to 8 for each pure state', cells64.every((row, i) => row.every((values, e) =>
  values.reduce((t, x) => t + x * x, 0) === 8 * interference[i][e].total ** 2)));

const bell = list(64).filter(w => digits(w)[0] === digits(w)[1] && q(w, 2) === 0);
equal('Bell fiber', audit.bell, bell);
equal('Marginals 4/8, joint 8/8, product XX 4/8', audit.readings, [['Z₁', 4, 8], ['X₁', 4, 4], ['ZZ', 8, 8], ['XX', 8, 4]]);
const strategies = list(16).map(i => {
  const [a0, a1, b0, b1] = list(4).map(k => Math.floor(i / 2 ** k) % 2);
  return [[a0, b0, 0], [a0, b1, 0], [a1, b0, 0], [a1, b1, 1]].filter(([a, b, goal]) => (a + b) % 2 === goal).length;
});
equal('16 classical CHSH strategies', audit.games.slice(0, 16).map(g => g.share), strategies.map(w => [w, 4]));
equal('None wins more than 3 of 4', Math.max(...strategies), 3);
equal('Rational arcs win 17/20 and 99/116', audit.games.slice(16).map(g => g.share), [[17, 20], [99, 116]]);
check('They equal (2r + s + c)/4r, beat 3/4 and stay below Tsirelson', [[3, 4, 5], [20, 21, 29]].every(([s, c, r], i) => {
  const [a, b] = audit.games[16 + i].share;
  // a/b < (2 + √2)/4 exactly when (4a − 2b)² < 2b².
  return s * s + c * c === r * r && same([a, b], [2 * r + s + c, 4 * r]) && 4 * a > 3 * b && (4 * a - 2 * b) ** 2 < 2 * b * b;
}));

const signs = list(64).map(w => [0, 1, 2].map(i => ({ X: 1 - 2 * q(w, i), Y: 1 - 2 * p(w, i) })));
const passes = signs.map(s => ['XYY', 'YXY', 'YYX', 'XXX'].filter(word =>
  [...word].reduce((t, ch, i) => t * s[i][ch], 1) === (word === 'XXX' ? -1 : 1)).length);
equal('64 classical GHZ assignments', audit.mermin, passes);
equal('Half pass three tests, half one, none four', [1, 2, 3, 4].map(k => passes.filter(x => x === k).length), [32, 0, 32, 0]);
// Complex 8 × 8 matrices as [re, im] pairs.
const times = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const complex = { X: [[[0, 0], [1, 0]], [[1, 0], [0, 0]]], Y: [[[0, 0], [0, -1]], [[0, 1], [0, 0]]] };
const tensor = word => [...word].map(ch => complex[ch]).reduce((A, B) => A.flatMap(r => B.map(s => r.flatMap(a => s.map(b => times(a, b))))));
const product = (A, B) => A.map(r => B[0].map((_, j) => r.reduce(([x, y], a, k) => { const [c, d] = times(a, B[k][j]); return [x + c, y + d]; }, [0, 0])));
const flat = M => M.flat(2).map(x => x + 0 || 0);
equal('(XYY)(YXY)(YYX) = −XXX as matrices', flat(['XYY', 'YXY', 'YYX'].map(tensor).reduce(product)), flat(tensor('XXX')).map(x => -x || 0));
equal('Page Pauli product and 4/4', [audit.ghzProduct, audit.ghzPasses], [{ k: 2, q: 7, p: 0 }, 4]);

equal('Symmetric and antisymmetric blocks', [audit.symmetric.length, audit.antisymmetric.length, audit.symmetric.length + audit.antisymmetric.length],
  [64 * 65 / 2, 64 * 63 / 2, 4096]);
equal('2080 and 2016', [audit.symmetric.length, audit.antisymmetric.length], [2080, 2016]);
equal('Diagonal states', [audit.symmetric, audit.antisymmetric].map(block => block.filter(([u, v]) => u === v).length), [64, 0]);
equal('The blocks tile all ordered pairs once', new Set([...audit.symmetric, ...audit.antisymmetric].map(([u, v]) => 64 * u + v)).size, 4096);
// H ⊗ H on two particles, one in each input, then project onto swap parity.
const apart = [1, -1].map(sign => act(kron(H, H), [0, 1, sign, 0])).map(v => [v[1] ** 2 + v[2] ** 2, v.reduce((t, a) => t + a * a, 0)]);
check('Coin 2/4, bosons 2/2, fermions 0/2', same(audit.statistics.coin, [2, 4]) && ['boson', 'fermion'].every((key, i) =>
  same(audit.statistics[key], [apart[i][1] - apart[i][0], apart[i][1]])));
equal('Bunched shares', [audit.statistics, audit.restShare], [{ coin: [2, 4], boson: [2, 2], fermion: [0, 2] }, [2, 3]]);
if (T.results.some(r => !r.ok && !/live lab|link to|identities/.test(r.name))) await T.finish();

// Controls.
const state = (p = page) => p.evaluate(() => QPROB_DEBUG.state);
const read = (p = page) => p.locator('#readouts dd').allTextContents();
const result = (p = page) => p.locator('#result').textContent();
const stop = async (selector, p = page) => { await p.locator('#stops ' + selector + ':visible').click(); await settle(p); };
const slide = async (selector, value, p = page) => {
  await p.locator(selector).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value);
  await settle(p);
};
const handle = page.locator('#stageHandle');
const stills = [41, 2, 4, 16, 42], maxima = [62, 6, 4, 17, 63], base = [1, 0, 0, 0, 0];
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'), () => QPROB_DEBUG.state));
  await page.evaluate(() => TRV.kit.pause());
  await settle(page);
  const positions = [];
  for (const key of ['End', 'ArrowLeft', 'Home', 'ArrowRight', 'ArrowUp', 'ArrowDown']) {
    await handle.press(key);
    positions.push((await state()).n);
  }
  equal(scene + ' keyboard endpoints and steps', positions, [maxima[i], maxima[i] - 1, 0, 1, 2, 1]);
  await slide('#tick', 0);
  const box = await handle.boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 92, y + 1, { steps: 4 });
  await page.mouse.up();
  await settle(page);
  const dragged = (await state()).n;
  check(scene + ' dragging the ring moves the slider', dragged > 0 && Number(await page.inputValue('#slider')) === dragged + base[i], String(dragged));
  await slide('#slider', stills[i] + base[i]);
  equal(scene + ' slider moves the ring and the clock',
    [Number(await page.inputValue('#tick')), (await state()).n, Number(await handle.getAttribute('aria-valuenow'))], Array(3).fill(stills[i]));
  check(scene + ' ring sits on the projected selection', await page.evaluate(() => {
    const mark = TRV.solids[0].marks().find(m => m.key === 'active'), r = document.getElementById('stageHandle').getBoundingClientRect();
    return Math.hypot((r.left + r.right) / 2 - mark.x, (r.top + r.bottom) / 2 - mark.y) < 1;
  }));
  if (i === 0) {
    const text = { same: '8/8 = 1', flip: '0/8 = 0', x1: '4/8 = 1/2', x2: '2/8 = 1/4', x3: '1/8', reset: '4/8 : 4/8' };
    for (const [key, expected] of Object.entries(text)) {
      await stop('[data-fiber="' + key + '"]');
      equal('Reading for ' + key, (await read())[0], expected);
    }
    for (const v of [1, 21, 63]) {
      await slide('#slider', v);
      equal('Observable ' + v, (await read()).slice(1, 4), ['32 : 32', v + ' = ' + operator(v), '63 / 63']);
    }
  } else if (i === 1) {
    for (const [k, share] of ['1/1 = 1', '9/10', '4/5', '3/4', '1/2', '1/4', '0/1 = 0'].entries()) {
      await stop('[data-tick="' + k + '"]');
      equal('Malus stop ' + k, (await read())[0], share);
    }
    for (const [N, text] of [[1, '1/2 = 50%'], [2, '16/25 = 64%'], [4, '65536/83521 ≈ 78.47%'], [10, '(100/101)¹⁰ ≈ 90.53%']]) {
      await stop('[data-zeno="' + N + '"]');
      equal('Zeno N = ' + N, (await read())[4], text);
    }
  } else if (i === 2) {
    for (const [mode, rows] of [['0', ['100% : 0%', '(2, 0, 0, 0)', '(4, 0, 0, 0) / 4']], ['1', ['50% : 50%', '(1, 1, 1, -1)', '(1, 1, 1, 1) / 4']],
      ['2', ['50% : 50%', '(2, 0, 0, 2)', '(4, 0, 0, 4) / 8', '100% : 0%', '0% : 100%']]]) {
      await stop('[data-mode="' + mode + '"]');
      equal('Interferometer mode ' + mode, (await read()).slice(0, rows.length), rows);
    }
    await slide('#slider', 1);
    equal('Partly marked path, 9/10 to port 0', (await read())[0], '90% : 10%');
  } else if (i === 3) {
    for (const [key, k] of [['Z₁', 4], ['X₁', 4], ['ZZ', 8], ['XX', 8]]) {
      await stop('[data-reading="' + key + '"]');
      check('Bell reading ' + key, (await result()).includes(key + ' : ' + k + '/8'), await result());
    }
    for (const [k, text] of [[16, '17/20 = 85%'], [17, '99/116 ≈ 85.34%']]) {
      await stop('[data-tick="' + k + '"]');
      equal('Rational game ' + k, (await read()).slice(0, 2), [text, '3/4']);
    }
    for (const k of list(16)) {
      await slide('#slider', k);
      check('Classical strategy ' + k, (await read())[0].startsWith(strategies[k] + '/4'));
    }
    equal('GHZ row', (await read())[5], '3/4 → 4/4');
  } else {
    for (const [key, text] of [['coin', '2/4 = 1/2'], ['fermion', '0/2 = 0'], ['boson', '2/2 = 1']]) {
      await stop('[data-kind="' + key + '"]');
      equal('Beam splitter, ' + key, (await read())[0], text);
    }
    const second = () => page.evaluate(() => TRV.solids[0].marks().some(m => m.key === 'antisymmetric'));
    for (const [u, alive] of [[0, true], [42, false], [63, true]]) {
      await stop('[data-tick="' + u + '"]');
      equal('Antisymmetric partner at u = ' + u, [await second(), (await result()).includes('antisymmetric ' + Number(alive))], [alive, true]);
    }
    equal('Block sizes and the static share', (await read()).slice(3), ['2080 + 2016 = 4096', '64 · 0', '2/3']);
  }
}

// Language switch keeps the experiment.
await slide('#slider', 7);
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  equal(lang + ' toggle keeps the state', [(await state()).n, (await state()).kind, await page.getAttribute('html', 'data-lang')], [7, 'boson', lang]);
  check(lang + ' stage caption', (await page.textContent('#caption')).startsWith(lang === 'zh' ? '第二颗粒子' : 'The second particle'));
  check(lang + ' readout', (await result()).includes(lang === 'zh' ? '玻色 2/2' : 'Boson 2/2'));
  if (lang === 'en') equal('English page has no Chinese', await cjkLeftovers(page), []);
}

// Theory drawer: modal focus trap in both languages.
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  const focused = locator => locator.evaluate(el => el === document.activeElement);
  const close = page.locator('#close'), last = page.locator('#drawer footer a:visible').last();
  await page.click('#infoBtn');
  check(lang + ' drawer opens, focuses Close and isolates the page', await focused(close) && await page.evaluate(() => {
    const app = document.getElementById('app');
    return !document.getElementById('drawer').hidden && app.inert && app.getAttribute('aria-hidden') === 'true';
  }));
  check(lang + ' sheet is centered', await page.locator('#drawer .sheet').evaluate(el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 && Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4;
  }));
  check(lang + ' disclaimer', (await page.locator('#drawer .lede').innerText()).includes(lang === 'zh' ? '不是证明' : 'not a proof'));
  await page.keyboard.press('Shift+Tab');
  check(lang + ' Shift+Tab wraps to the last visible link', await focused(last));
  await page.keyboard.press('Tab');
  check(lang + ' Tab wraps to Close', await focused(close));
  const inside = [];
  for (let k = 0; k < 6; k++) {
    await page.keyboard.press('Tab');
    inside.push(await page.evaluate(() => document.getElementById('drawer').contains(document.activeElement)));
  }
  check(lang + ' focus never leaves the drawer', inside.every(Boolean));
  equal(lang + ' theory targets', await page.locator('#drawer footer a:visible').evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))),
    ['../' + section(lang), '../' + ledger(lang)]);
  if (lang === 'en') equal('English drawer has no Chinese', await cjkLeftovers(page), []);
  await page.keyboard.press('Escape');
  check(lang + ' Escape restores the page and the opener', await page.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') && document.activeElement.id === 'infoBtn';
  }));
}
if (T.results.some(r => !r.ok && !/live lab|link to|identities/.test(r.name))) await T.finish();

// Labels, ring and HUD on every card at the endpoints and the still.
async function inspect(p, label) {
  await settle(p);
  const found = await p.evaluate(() => {
    const rect = el => el.getBoundingClientRect(), $ = s => document.querySelector(s);
    const stage = rect($('#stage')), top = rect($('.hud-tl')).bottom, bottom = rect($('.hud-bl')).top;
    const tags = [...document.querySelectorAll('#stage .tag')].filter(t => !t.hidden && t.getClientRects().length).map(t => [t.textContent, rect(t)]);
    const others = ['.hud-tl', '.hud-tr', '.hud-bl', '#stageHandle'].map(s => [s, rect($(s))]).filter(([, r]) => r.width);
    const hit = (u, v) => Math.min(u.right, v.right) - Math.max(u.left, v.left) > 0 && Math.min(u.bottom, v.bottom) - Math.max(u.top, v.top) > 0;
    const problems = tags.flatMap(([text, box], k) => [...others, ...tags.slice(k + 1)].filter(([, r]) => hit(box, r)).map(([name]) => text + ' × ' + name));
    for (const [text, r] of tags) if (r.left < stage.left || r.right > stage.right) problems.push(text + ' is cut');
    const ring = rect($('#stageHandle'));
    if (ring.width && (ring.top < top || ring.bottom > bottom || ring.left < stage.left || ring.right > stage.right)) problems.push('ring outside the free band');
    return { problems, tags: tags.length };
  });
  equal(label + ' labels and ring are clear', found.problems, []);
  check(label + ' keeps its labels', found.tags >= 2, String(found.tags));
  equal(label + ' no sideways overflow', await overflowX(p), 0);
}
async function layouts(card, i, lang) {
  const name = lang + ' card ' + (i + 1);
  const lab = await T.open(book, id, '?lang=' + lang + '&preset=' + card, { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  for (const [width, height] of [[1440, 900], [1081, 500], [390, 844]]) {
    await lab.setViewportSize({ width, height });
    await inspect(lab, name + ' lab ' + width);
  }
  await lab.context().close();
  // embed=figure is normalized to the shared embed=1 with this card.
  const figure = await T.open(book, id, '?lang=' + lang + '&embed=figure' + (i ? '&preset=' + card : ''),
    { viewport: { width: 334, height: 500 }, reducedMotion: 'reduce' });
  equal(name + ' figure URL', await figure.evaluate(() => {
    const q = new URL(location.href).searchParams;
    return [q.get('embed'), q.get('preset'), TRV.figure, QPROB_DEBUG.state.card];
  }), ['1', card, true, card]);
  equal(name + ' figure opens on the still', (await state(figure)).n, stills[i]);
  for (const [width, height] of [[334, 500], [740, 500]]) {
    await figure.setViewportSize({ width, height });
    for (const key of ['Home', 'End']) {
      await figure.locator('#stageHandle').press(key);
      await inspect(figure, name + ' figure ' + width + ' ' + key);
    }
    check(name + ' figure ' + width + ' fits its frame', await figure.evaluate(() => document.body.scrollHeight <= innerHeight + 1));
  }
  if (lang === 'en') equal(name + ' figure has no Chinese', await cjkLeftovers(figure), []);
  await figure.context().close();
  const still = await openStill(T, book, id, card, lang);
  equal(name + ' declared still', (await state(still)).n, stills[i]);
  await still.context().close();
}
for (const [i, card] of cards.entries()) await Promise.all(['zh', 'en'].map(lang => layouts(card, i, lang)));

// Every card is a lit solid from its first frame. stageFirstChecks then walks
// all five cards through the desktop, book, phone, still and cover states.
await T.goto(book, id, '?lang=zh');
for (const card of cards.slice(1)) await solidChecks(T, book, id, page, { preset: card, rest: false });
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
await T.finish();
