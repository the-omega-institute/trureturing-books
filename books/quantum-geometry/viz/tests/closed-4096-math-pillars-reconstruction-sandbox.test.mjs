import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, openStill, overflowX, cjkLeftovers,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'closed-4096-math-pillars-reconstruction-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'idempotent-125-flats-and-boolean-8-lattice',
  'crt-2730-five-prime-carryfree-gears',
  'throat42-pell-sqrt2-contraction-stream',
  'octahedral-4096-cochain-and-wormhole-h1',
  'nilpotent-jet3-limitfree-quartic-calculus',
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id);
equal('§38.59 live lab', [entry.code, entry.status, entry.chapter, entry.section, entry.lean, entry.presets],
  ['OMEGA//MATH-4096-PILLARS', 'live', 38, '38.59', [], cards]);
const ledger = lang => '../' + lang + '/appendix-a-s03-verbatim-ledger.html#a218';
const section = lang => '../' + lang + '/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.html#sec-ch38-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction';
equal('Both editions link to §38.59 then A218', entry.theory, [
  { label: '§38.59', label_en: '§38.59', href: section('zh'), href_en: section('en') },
  { label: 'A218', label_en: 'A218', href: ledger('zh'), href_en: ledger('en') },
]);
await T.goto(book, id, '?lang=en');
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
check('Sidebar and theory sheet share all four evidence boxes without duplicate IDs', await page.evaluate(() => {
  const boxes = [...document.querySelectorAll('#evidence > .lean')];
  const copies = [...document.querySelectorAll('#drawer .drawer-evidence > .lean')];
  return boxes.length === 4 && copies.length === boxes.length && !document.querySelector('.drawer-evidence [id]') &&
    boxes.every((el, i) => el.offsetWidth > 0 && el.className === copies[i].className && el.textContent === copies[i].textContent);
}));
await settle(page);
async function shellChecks(p) {
  const missing = await p.evaluate(() => [
    'div.app.lab#app', '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill:not(.hot)',
    '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets', '#stage .scan', '#stage .vig',
    '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br', '#stage .hud-tr',
    '#tour', '.strip', 'aside.col.side dl.ro', 'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]',
  ].filter(selector => !document.querySelector(selector)));
  check('Canonical lab shell with four stage corners', !missing.length && await p.locator('#stage .bracket').count() === 4,
    JSON.stringify(missing));
  check('Every sidebar evidence box is visible', await p.locator('aside.col.side #evidence .lean').evaluateAll(boxes =>
    boxes.length === 4 && boxes.every(el => {
      const style = getComputedStyle(el);
      return el.getClientRects().length > 0 && style.visibility === 'visible' && style.display !== 'none';
    })));
}

async function modalChecks(p, closeId) {
  const drawer = p.locator('#drawer');
  const focused = el => el.evaluate(node => node === document.activeElement);
  const close = drawer.locator('#' + closeId);
  await p.click('#infoBtn');
  check('Theory drawer opens, focuses Close and makes the background inert', await p.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden === false && app.inert === true && app.getAttribute('aria-hidden') === 'true';
  }) && await focused(close));
  check('Theory sheet is centered in the viewport and at most 760px wide', await drawer.locator('.sheet').evaluate(sheet => {
    const r = sheet.getBoundingClientRect();
    return r.width > 0 && r.width <= 760 + 2 && r.height > 0 &&
      Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 && Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4;
  }));
  await p.keyboard.press('Shift+Tab');
  check('Shift+Tab wraps inside the drawer to the last visible link',
    await drawer.evaluate(drawer => drawer.contains(document.activeElement)) && await focused(drawer.locator('footer a:visible').last()));
  await p.keyboard.press('Tab');
  check('Tab wraps from the last link to Close', await focused(close));
  await p.keyboard.press('Escape');
  check('Escape closes the drawer, restores the app and refocuses the opener', await p.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden === true && app.inert === false &&
      !app.hasAttribute('aria-hidden') && document.activeElement === document.getElementById('infoBtn');
  }));
}
await shellChecks(page);
await modalChecks(page, 'close');
equal('Preset identities and translations', await page.locator('.preset').evaluateAll(nodes =>
  nodes.map(b => [b.dataset.preset, b.querySelector('.zh').textContent, b.querySelector('.en').textContent])),
cards.map(k => [k, entry.preset_titles[k].zh, entry.preset_titles[k].en]));
equal('No theorem evidence', await page.locator('[data-lean-gid], .okmark, .sw.ok, .c-ok, .lean:not(.num,.model,.argued,.open)').count(), 0);
equal('Evidence types', await page.locator('#drawer .ok').allTextContents(), ['NUM', 'MODEL', 'ARGUED', 'OPEN']);
for (const file of ['style.css', 'main.js']) {
  const source = readFileSync(new URL('../' + id + '/' + file, import.meta.url), 'utf8');
  equal(file + ' uses shared colors', source.match(/#[\da-f]{3,8}\b|--tr-[\w-]+\s*:/gi) || [], []);
}

const list = n => Array.from({ length: n }, (_, i) => i);
const audit = await page.evaluate(() => PILLARS_DEBUG.audit);
// Brute force the actions in base four. A nonzero digit acts by a
// cyclic shift of the other three, so we need no multiplication table.
function apply(h, x) {
  const a = Math.floor(h / 64);
  let y = 0;
  for (const place of [1, 4, 16]) {
    const m = Math.floor(a / place) % 4, v = Math.floor(x / place) % 4;
    if (m && v) y += place * (1 + (m + v - 2) % 3);
  }
  return y ^ (h % 64);
}
const flats = [], images = new Map(), counts = [0, 0, 0, 0];
for (const h of list(4096)) {
  const row = list(64).map(x => apply(h, x));
  if (!row.every(y => row[y] === y)) continue;
  const image = [...new Set(row)].sort((a, b) => a - b);
  images.set(h, image);
  flats.push(h);
  counts[[1, 4, 16, 64].indexOf(image.length)]++;
}
flats.sort((a, b) => images.get(a).length - images.get(b).length || a - b);
equal('Census over all 4096 actions', [counts, audit.counts, new Set(audit.images.map(String)).size],
  [[64, 48, 12, 1], [64, 48, 12, 1], 125]);
equal('All nonempty fixed flats and their codes', [audit.flats, audit.images], [flats, flats.map(h => images.get(h))]);
const core = [0, 64, 256, 320, 1024, 1088, 1280, 1344];
equal('Boolean subalgebra and Klein fixed point', [audit.core, await page.evaluate(() => PILLARS_DEBUG.klein(42))], [core, 42]);
const booleans = await page.evaluate(core => core.flatMap(p => core.map(q => {
  const { booleanPair, star } = PILLARS_DEBUG;
  const { meet, join, neg } = booleanPair(p, q), opposite = booleanPair(p, neg);
  return [star(p, q), meet, join, neg, opposite.meet, opposite.join];
})), core);
equal('All 64 meets, joins, complements, top and bottom', booleans,
  core.flatMap(p => core.map(q => [p & q, p & q, p | q, 1344 - p, 0, 1344])));
if (T.results.some(r => !r.ok)) await T.finish();

const primes = [2, 3, 5, 7, 13];
const weights = [1365, 910, 546, 1170, 1470];
equal('Orthogonal CRT basis and units', [audit.weights, audit.units], [weights, 576]);
check('CRT weights square to themselves, cross products vanish and the sum reduces to one',
  audit.weights.every((a, i) => weights.every((b, j) => a * b % 2730 === (i === j ? a : 0))) &&
  audit.weights.reduce((s, v) => s + v, 0) === 5461 && 5461 % 2730 === 1);
const crt = await page.evaluate(primes => {
  const { residues, reconstruct, parallel } = PILLARS_DEBUG;
  const seen = new Set();
  let units = 0, pairs = 0;
  for (let a = 0; a < 2730; a++) {
    const row = residues(a);
    if (reconstruct(row) !== a || primes.some((p, i) => row[i] !== a % p)) return ['residue', a];
    seen.add(String(row));
    if (!row.includes(0)) units++;
    for (let b = 0; b < 2730; b++) {
      const r = parallel(a, b);
      if (r.sum !== (a + b) % 2730 || r.product !== a * b % 2730 || r.overflow !== (b > 2729 - a))
        return ['pair', a, b, r];
      for (let i = 0; i < 5; i++) {
        if (r.sums[i] !== (a + b) % primes[i] || r.products[i] !== (a * b) % primes[i]) return ['gear', i, a, b];
      }
      pairs++;
    }
  }
  return [seen.size, units, pairs];
}, primes);
equal('CRT bijection, both operations on every pair, five local residues and carry', crt, [2730, 576, 7452900]);
if (T.results.some(r => !r.ok)) await T.finish();

const pell = [[1, 1], [3, 2], [7, 5], [17, 12], [41, 29], [99, 70], [239, 169], [577, 408], [1393, 985]];
const brackets = await page.evaluate(() => Array.from({ length: 8 }, (_, i) => PILLARS_DEBUG.bracket(i)));
for (const [k, r] of brackets.entries()) {
  const [p, q] = pell[k], [a, b] = pell[k + 1], [lo, l] = r.low, [hi, h] = r.high;
  equal('Pell endpoints, signed norm and width k=' + k, [r.current, r.next, r.norm, r.denominator],
    [pell[k], pell[k + 1], (-1) ** (k + 1), q * b]);
  check('Strict alternating rational bracket k=' + k,
    p * p - 2 * q * q === r.norm && Math.abs(r.norm) === 1 && Math.abs(a * q - b * p) === 1 &&
    lo * lo < 2 * l * l && hi * hi > 2 * h * h && hi * l - lo * h === 1 && l * h === r.denominator && q * q < l * h);
  if (k > 0) {
    const { low: [prevLo, L], high: [prevHi, H] } = brackets[k - 1];
    check('Strictly nested Pell interval k=' + k,
      prevLo * l <= lo * L && hi * H <= prevHi * h && l * h > L * H);
  }
}

const triples = [[3, 4, 5], [5, 12, 13], [-33, 56, 65]];
equal('Projective composition and three rational points', [audit.slopes,
  await page.evaluate(() => PILLARS_DEBUG.audit.slopes.map(PILLARS_DEBUG.cayley))], [[[1, 2], [2, 3], [7, 4]], triples]);
const circle = await page.evaluate(() => {
  const { cayley, compose } = PILLARS_DEBUG;
  const pairs = [];
  for (let u = -4; u <= 4; u++) for (let v = -4; v <= 4; v++) if (u || v) pairs.push([u, v]);
  for (const p of pairs) {
    const [x, y, r] = cayley(p);
    if (!(r > 0 && x * x + y * y === r * r)) return ['circle', p];
    for (const q of pairs) {
      const [a, b, c] = cayley(q), [X, Y, R] = cayley(compose(p, q));
      if (X !== x * a - y * b || Y !== x * b + y * a || R !== r * c) return ['composition', p, q];
    }
  }
  return pairs.length ** 2;
});
equal('Rational composition agrees with complex multiplication including the pole', circle, 6400);

// §38.59.2.2, poles −X,+X,−Y,+Y,−Z,+Z. Each row runs (++), (−+), (−−), (+−).
const arcs = [
  [1, 3], [0, 3], [0, 2], [1, 2], // XY
  [3, 5], [2, 5], [2, 4], [3, 4], // YZ
  [1, 5], [0, 5], [0, 4], [1, 4], // XZ
];
equal('Cyclic quarter-arcs on XY, YZ, XZ', audit.arcs, arcs);
const poles = ['-X', '+X', '-Y', '+Y', '-Z', '+Z'];
equal('2113 = 0x841 selects the three signed arcs',
  audit.arcs.flatMap(([a, b], i) => 0x841 & 2 ** i ? [[i, poles[a], poles[b]]] : []),
  [[0, '+X', '+Y'], [6, '-Y', '-Z'], [11, '+X', '-Z']]);
// Independent boundaries in face order xPlus + 2*yPlus + 4*zPlus.
// Puncturing (−,−,−) and (+,+,+) leaves the six middle bits.
const masks = [
  [2, 6, 10], [3, 6, 11], [1, 7, 10], [0, 7, 11],
  [2, 5, 9], [3, 5, 8], [1, 4, 9], [0, 4, 8],
].map(([a, b, c]) => 2 ** a + 2 ** b + 2 ** c);
const parity = w => w.toString(2).split('1').length % 2 === 0;
const curl = w => masks.reduce((n, mask, i) => n + (parity(w & mask) ? 2 ** i : 0), 0);
const gradients = list(64).map(phi => arcs.reduce((v, [a, b], i) =>
  v + (Boolean(phi & 2 ** a) !== Boolean(phi & 2 ** b) ? 2 ** i : 0), 0));
const cochains = await page.evaluate(() => {
  const { gradient, curl } = PILLARS_DEBUG;
  return [Array.from({ length: 64 }, (_, p) => gradient(p)),
    Array.from({ length: 4096 }, (_, w) => [curl(w, false), curl(w, true)])];
});
equal('All gradients, 4096 sphere and belt curls', cochains, [gradients, list(4096).map(w => [curl(w), (curl(w) >> 1) & 63])]);
const image = new Set(cochains[0]);
equal('Only constant potentials are in ker d₀', list(64).filter(p => cochains[0][p] === 0), [0, 63]);
for (const i of [0, 1]) {
  const kernel = cochains[1].flatMap((r, w) => r[i] ? [] : [w]);
  const faces = i ? 6 : 8;
  equal('Cochain counts and quotient on ' + faces + ' faces',
    [cochains[0].length, cochains[1].length, 2 ** faces, image.size, kernel.length, kernel.length / image.size],
    [64, 4096, i ? 64 : 256, 32, i ? 64 : 32, i + 1]);
  equal('Every gradient is closed and all classes accounted for on ' + faces + ' faces',
    new Set(kernel), new Set(i ? gradients.concat(gradients.map(g => g ^ 2113)) : gradients));
  equal('Page d₁d₀, kernel, |H¹|', audit.topology[i], { faces, kernel: kernel.length, exact: 64, h1: i + 1 });
}
equal('2113 is nonexact, with circulation one on both punctures and zero on the belt',
  [0x841, image.has(2113), cochains[1][2113]], [2113, false, [0b10000001, 0]]);
const derivatives = x => [x ** 4 - 3 * x ** 2 + 5 * x + 7, 4 * x ** 3 - 6 * x + 5, 6 * x ** 2 - 3];
const jets = await page.evaluate(() => Array.from({ length: 9 }, (_, i) => PILLARS_DEBUG.jet(i - 4)));
equal('All truncated quartic evaluations', jets, list(9).map(i => derivatives(i - 4)));
check('Hasse coefficient doubles to the second derivative', jets.every(([, , c], i) => 2 * c === 12 * (i - 4) ** 2 - 6));
if (T.results.some(r => !r.ok)) await T.finish();

const read = (p = page) => p.locator('#readouts dd').allTextContents();
const state = () => page.evaluate(() => PILLARS_DEBUG.state);
const result = (p = page) => p.locator('#result').textContent();
async function slide(sel, value, p = page) {
  await p.locator(sel).evaluate((slider, v) => {
    slider.value = v;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await settle(p);
}
async function pressStop(sel, p = page) {
  await p.locator('#stops ' + sel + ':visible').click();
  await settle(p);
}
const setTick = (n, p) => pressStop('[data-tick="' + n + '"]', p);

const stills = [flats.indexOf(1282), 777, 5, 2, 6], maxima = [124, 2729, 7, 2, 8];
const labelCounts = [2, 5, 2, 2, 2];
const keys = ['1282 ⋆ 1282 = 1282', '(73, 1722)', '99/70', '64 / 32 = 2', '21'];
const marks = prefix => page.evaluate(prefix =>
  TRV.solids[0].marks().map(m => m.key).filter(key => key?.startsWith(prefix)), prefix);
const handle = page.locator('#stageHandle');
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'),
    () => PILLARS_DEBUG.state));
  await page.evaluate(() => TRV.kit.pause());
  await settle(page);
  const s = await state();
  equal(scene + ' pause snaps to the visible step', [s.playing, s.t], [false, s.n]);
  const positions = [];
  for (const key of ['End', 'ArrowLeft', 'ArrowDown', 'Home', 'ArrowRight', 'ArrowUp']) {
    await handle.press(key);
    positions.push((await state()).n);
  }
  equal(scene + ' keyboard endpoints and steps', positions, [maxima[i], maxima[i] - 1, maxima[i] - 2, 0, 1, 2]);
  await slide('#tick', 0);
  const box = await handle.boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 92, y + 1, { steps: 4 });
  await page.mouse.up();
  check(scene + ' dragging the ring advances the parameter', (await state()).n > 0);
  await slide('#slider', i === 4 ? stills[i] - 4 : stills[i]);
  equal(scene + ' synchronized range, clock and handle',
    [Number(await page.inputValue('#tick')), (await state()).n, Number(await handle.getAttribute('aria-valuenow'))],
    Array(3).fill(stills[i]));
  equal(scene + ' key readout', (await read())[0], keys[i]);
  if (i === 0) {
    for (const [j, h] of [42, 104, 1282, 1344].entries()) {
      await pressStop('[data-flat="' + h + '"]');
      equal('Flat ' + h + ' size and square', (await read()).slice(0, 3), [
        h + ' ⋆ ' + h + ' = ' + h, '(' + Math.floor(h / 64) + ', ' + h % 64 + ')', 4 ** j + ' / 64']);
    }
    await pressStop('[data-flat="320"]');
    for (const [j, h] of core.entries()) {
      const q = core[(j + 2) % 8];
      await page.selectOption('#boolP', String(h));
      await settle(page);
      await page.selectOption('#boolQ', String(q));
      await settle(page);
      equal('Boolean controls ' + h + ' and ' + q, (await read()).slice(3),
        [(h & q) + ' · ' + (h | q), String(1344 - h), '0 · 1344']);
      equal('Intersection marks', await marks('meet-'), images.get(h & q).map(v => 'meet-' + v));
    }
    // marks() exposes projected centers but omits the requested ring radius.
    const probe = await page.evaluateHandle(() => {
      const sc = TRV.solids[0], ring = sc.ring;
      const meetRadii = new Map();
      sc.ring = (p, opts) => {
        if (opts.key?.startsWith('meet-')) meetRadii.set(opts.key, opts.r);
        return ring(p, opts);
      };
      return { meetRadii, restore() { sc.ring = ring; } };
    });
    for (const h of [64, 0]) {
      await page.selectOption('#boolP', String(h));
      await page.selectOption('#boolQ', String(h));
      await settle(page);
      const radius = await probe.evaluate(({ meetRadii }) => {
        const marks = TRV.solids[0].marks(), anchor = marks.find(m => m.key === 'active');
        const meet = marks.find(m => m.kind === 'ring' && m.key?.startsWith('meet-') &&
          Math.hypot(m.x - anchor.x, m.y - anchor.y) < 1);
        return meet && meetRadii.get(meet.key);
      });
      check('Intersection surrounds the handle at P = Q = ' + h, radius >= 24, String(radius));
    }
    await probe.evaluate(p => p.restore());
    await probe.dispose();
  } else if (i === 1) {
    for (const [a, b, sum, product] of [[42,65,107,0], [1365,1999,634,1365], [777,2026,73,1722]]) {
      await pressStop('[data-pair="' + a + ',' + b + '"]');
      equal('Carry and reconstruction ' + a + ',' + b, [(await read())[0], (await read())[5]],
        ['(' + sum + ', ' + product + ')', String(Number(a + b >= 2730))]);
      equal('Sum and product gear hands', [await marks('sum'), await marks('product')],
        [primes.map(p => 'sum' + p + '-' + sum % p), primes.map(p => 'product' + p + '-' + product % p)]);
    }
    await page.fill('#operandA', '2729');
    await settle(page);
    await page.fill('#operandB', '0');
    await settle(page);
    equal('Typed pair just below threshold', [await page.inputValue('#slider'), (await read())[5]], ['2729', '0']);
    await slide('#rangeB', 1);
    equal('Exactly 2730 carries', [(await read())[0], await marks('carry')], ['(0, 2729)', ['carry']]);
    await slide('#slider', 0);
    equal('A range returns to zero', [await page.inputValue('#operandA'), (await read())[0]], ['0', '(1, 0)']);
  } else if (i === 2) {
    for (const k of list(8)) {
      await setTick(k);
      const r = brackets[k], q = pell[k][1];
      equal('Pell depth stop ' + k, await read(), [pell[k].join('/'), pell[k + 1].join('/'),
        r.low.join('/') + ' < √2 < ' + r.high.join('/'), '1/' + r.denominator + ' < 1/' + q ** 2, String((-1) ** (k + 1)), '1']);
    }
  } else if (i === 3) {
    for (const [j, xyz] of triples.entries()) {
      await setTick(j);
      equal('Cayley dial point ' + j, (await read())[4], '(' + xyz.join(', ') + ')');
    }
    for (const j of [0, 1]) {
      await pressStop('[data-belt="' + j + '"]');
      equal('Topology and witness on ' + (j ? 'belt' : 'sphere'), (await read()).slice(0, 4),
        [j ? '64 / 32 = 2' : '32 / 32 = 1', (j ? 6 : 8) + ' · 64 / 64', '2113 ↔ {0, 6, 11}', '0 · (1, 1)']);
      equal('Witness marks in WebGL', await marks('arc-'), ['arc-0', 'arc-6', 'arc-11']);
      await pressStop('#field');
      for (const p of [0, 1, 42, 63]) {
        await slide('#phi', p);
        equal('Gradient controls at φ=' + p, [(await read())[3], await marks('arc-')],
          ['1 · (0, 0)', list(12).filter(x => gradients[p] & 2 ** x).map(x => 'arc-' + x)]);
      }
      await pressStop('#field');
    }
  } else {
    for (const x of list(9).map(i => i - 4)) {
      await slide('#slider', x);
      const [a, d, c] = derivatives(x);
      equal('Quartic and two derivatives at ' + x, (await read()).slice(0, 4), [a, d, c, 2 * c].map(String));
    }
    await setTick(6);
    check('Second derivative 42 at x=2', (await result()).includes('(21, 25, 42)'));
  }
}
if (T.results.some(r => !r.ok)) await T.finish();

const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
const stage = page.locator('#stage');
const home = await camera();
for (const key of ['a', 'w', '+']) await stage.press(key);
await settle(page);
const moved = await camera();
check('Keyboard orbit and zoom', moved.yaw !== home.yaw && moved.pitch !== home.pitch && moved.zoom > home.zoom);
await stage.press('r');
await settle(page);
const reset = await camera();
check('Keyboard reset', Object.keys(home).every(k => Math.abs(home[k] - reset[k]) < 1e-12));
await page.click('#prev');
equal('Step back', (await state()).n, 5);
await page.click('#next');
equal('Step forward', (await state()).n, 6);

// A composited screenshot alone can hide bad canvas pixels beneath overlays.
// Read each backing store too, including every alpha-antialiased edge.
async function inspect(p, label, { strip = false, drawer = false } = {}) {
  await settle(p);
  const screenshot = await p.screenshot({ fullPage: true, animations: 'disabled' });
  // An embed parks its renderer at rest, possibly during the screenshot. settle()
  // waits for a new one to compile. A bare flush would expose its blank canvas.
  await settle(p);
  const metrics = await p.evaluate(async ({ src, strip }) => {
    const scan = (canvas, minAlpha = 160) => {
      const { width, height } = canvas;
      const ctx = new OffscreenCanvas(width, height).getContext('2d');
      ctx.drawImage(canvas, 0, 0);
      const d = ctx.getImageData(0, 0, width, height).data;
      let green = 0, opaque = 0, first, cyan = 0, magenta = 0, warm = 0;
      let left = width, top = height, bottom = -1, right = -1;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        if (g > 180 && g - r > 70 && g - b > 35) {
          first ??= [i / 4 % width, Math.floor(i / 4 / width), r, g, b];
          green++;
        }
        if (d[i + 3] < minAlpha) continue;
        opaque++;
        if (b >= g && g > r + 50) cyan++;
        if (r > g + 55 && b > g + 30) magenta++;
        if (r > g && g > b + 40) warm++;
        const x = i / 4 % width, y = Math.floor(i / 4 / width);
        left = Math.min(x, left); right = Math.max(x, right);
        top = Math.min(y, top); bottom = Math.max(y, bottom);
      }
      const scale = canvas.clientWidth / width;
      return { green, first, share: opaque / (width * height), cyan, magenta, warm,
        top: top * scale, bottom: bottom * scale, left, right, width };
    };
    const rect = selector => document.querySelector(selector).getBoundingClientRect();
    const canvas = document.querySelector('canvas.solid-gl');
    const sc = TRV.solids[0];
    const output = scan(canvas || document.getElementById('cv'));
    // Decode only after reading the stage, since the renderer may park meanwhile.
    const image = new Image();
    image.src = src;
    await image.decode();
    const mark = sc.marks().find(m => m.key === 'active');
    const stage = rect('#stage'), ring = rect('#stageHandle'), y = rect('#cv').top;
    const a = TRV.thumbMode ? stage.top : rect('.hud-tl').bottom;
    const b = TRV.thumbMode ? stage.bottom : rect('.hud-bl').top;
    const noRing = getComputedStyle(document.querySelector('#stageHandle')).display === 'none';
    // Every shown stage label against the title block (even with its caption
    // hidden), the legend block, the result line and the other labels.
    const pills = [...document.querySelectorAll('#stage .tag')].filter(t => !t.hidden && t.getClientRects().length)
      .map(t => [t.textContent, t.getBoundingClientRect(), t.scrollWidth - t.clientWidth]);
    const clipped = pills.filter(([, box, overflow]) => box.left < stage.left + 1 || box.right > stage.right - 1 ||
      box.top < a - 0.5 || box.bottom > b + 0.5 || overflow > 1);
    const blocks = ['.hud-tl', '.hud-tr', '.hud-bl', '#result'].map(s => [s, rect(s)]);
    if (!noRing) blocks.push(['#stageHandle', ring]);
    const hit = (u, v) => Math.min(u.right, v.right) - Math.max(u.left, v.left) > 0 &&
      Math.min(u.bottom, v.bottom) - Math.max(u.top, v.top) > 0;
    const clashes = pills.flatMap(([text, box], k) => [...blocks, ...pills.slice(k + 1)]
      .filter(([, other]) => hit(box, other)).map(([other]) => text + ' × ' + other));
    return {
      tags: { count: pills.length, clashes, clipped, card: PILLARS_DEBUG.state.card },
      gl: !!canvas && sc.mode === 'webgl' && sc.faces > 0, output,
      page: scan(image), strip: strip && scan(document.querySelector('#trend'), 64),
      clear: output.top + y >= a - 1 && output.bottom + y < b + 1 && output.left > 0 && output.right < output.width - 1,
      ring: !!mark && (noRing || (Math.hypot((ring.left + ring.right) / 2 - mark.x, (ring.top + ring.bottom) / 2 - mark.y) < 1 &&
        ring.top >= a && ring.bottom <= b && ring.left >= stage.left && ring.right <= stage.right)),
      overflow: Math.max(document.body.scrollWidth - document.body.clientWidth,
        document.documentElement.scrollWidth - document.documentElement.clientWidth),
    };
  }, { src: 'data:image/png;base64,' + screenshot.toString('base64'), strip });
  const detail = JSON.stringify(metrics);
  check(label + ' has zero emerald pixels on page, solid and visible strip',
    !metrics.page.green && !metrics.output.green && (!strip || !metrics.strip.green), detail);
  if (strip) check(label + ' draws the strip', metrics.strip.share > 0.005, detail);
  equal(label + ' no horizontal overflow', metrics.overflow, 0);
  const { output, tags } = metrics;
  equal(label + ' contains every label without clipping', tags.clipped, []);
  equal(label + ' stage labels clear the HUD, handle, result and each other', tags.clashes, []);
  if (drawer) return;
  if (label !== 'Cover') equal(label + ' shows every stage label', tags.count, labelCounts[cards.indexOf(tags.card)]);
  check(label + ' WebGL, both path colors, active selection, HUD clearance and ring alignment',
    metrics.gl && output.share > 0.01 && output.cyan > 20 && output.magenta > 20 && output.warm > 20 &&
    metrics.clear && metrics.ring, detail);
}
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  check(lang + ' switch preserves the selected jet', (await result()).includes('(21, 25, 42)'));
  await page.click('#infoBtn');
  check(lang + ' modal drawer, focus and finite counts', await page.evaluate(() =>
    document.querySelector('#drawer:not([hidden]) .sheet[role="dialog"][aria-modal="true"]') && document.activeElement.id === 'close' &&
    ['64 + 48 + 12 + 1 = 125', '576', '64/64', '1 → 2'].every(text =>
      document.querySelector('#drawer .lean.num').innerText.includes(text))));
  if (lang === 'en') equal('Drawer switches to English', await cjkLeftovers(page), []);
  const pellText = await page.locator('#drawer ol > li:nth-child(3)').innerText();
  check(lang + ' drawer gives the Pell invariant, nesting and width bound',
    ['pₖ² − 2qₖ² = (−1)ᵏ⁺¹', 'Iₖ₊₁ ⊂ Iₖ', 'Δ = 1/(qₖ qₖ₊₁) < 1/qₖ²'].every(s => pellText.includes(s)));
  await inspect(page, lang + ' drawer formulas', { drawer: true });
  await page.locator('#drawer .lean.open').scrollIntoViewIfNeeded();
  for (const [kind, token] of Object.entries(evidence)) {
    const actual = await page.locator('#drawer .lean.' + kind + ' .ok').evaluate(el => getComputedStyle(el).color);
    const expected = 'rgb(' + tokens[token].slice(1).match(/../g).map(hex => parseInt(hex, 16)).join(', ') + ')';
    equal(lang + ' evidence color ' + kind, actual, expected);
    if (kind === 'open') {
      const [r, g, b] = actual.match(/\d+/g).map(Number);
      check(lang + ' OPEN is red', r > 200 && r > g + 80 && r > b + 80, actual);
    }
  }
  check(lang + ' ledger link names A218', (await page.locator('#drawer footer a:visible').last().innerText()).includes('A218'));
  equal(lang + ' theory targets', await page.locator('#drawer footer a:visible')
    .evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))),
    ['../' + section(lang), '../' + ledger(lang)]);
  await inspect(page, lang + ' drawer', { drawer: true });
  if (lang === 'zh') await page.keyboard.press('Escape');
  else await page.click('#close');
  check(lang + ' drawer closes and restores focus', await page.evaluate(() =>
    document.getElementById('drawer').hidden && document.activeElement.id === 'infoBtn'));
}
if (T.results.some(r => !r.ok)) await T.finish();

// Read Chromium's accessibility tree: the stage region and its one-language
// description, and the one canvas that kit.solid currently shows.
const help = {
  zh: '拖动圆环调节选值。拖动画布或按 A D W S 旋转，+/− 缩放，R 复位。',
  en: 'Drag the ring to adjust the value. Drag the canvas or use A D W S to orbit, +/− to zoom and R to reset.',
};
const regionName = { zh: '数学五支柱三维实验', en: 'Five mathematical pillars in 3D' };
// Chinese allows single letters and keys (A D W S R, x, H, R3); English allows no Han.
const otherLanguage = { zh: /[A-Za-z]{2,}/, en: /\p{Script=Han}/u };
async function a11y(p, lang, label) {
  const dom = await p.evaluate(() => ({
    help: document.getElementById('controlsHelp').textContent,
    live: [...document.querySelectorAll('output')].map(o => o.getAttribute('aria-live')),
    title: document.getElementById('title').textContent,
    canvases: [...document.querySelectorAll('#stage > canvas')].map(c => getComputedStyle(c).visibility === 'hidden'
      ? [c.getAttribute('aria-hidden')] : [c.getAttribute('role'), c.getAttribute('aria-labelledby'), c.getAttribute('aria-hidden')]),
  }));
  equal(label + ' localized controls help', dom.help, help[lang]);
  equal(label + ' outputs do not announce every tick', dom.live, Array(5).fill('off'));
  equal(label + ' shown canvas is named and the hidden one is aria-hidden', dom.canvases.slice().sort(),
    (dom.canvases.length === 2 ? [['img', 'title caption', null], ['true']] : [['img', 'title caption', null]]).sort());
  const cdp = await p.context().newCDPSession(p);
  try {
    const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
    const ids = [];
    for (const selector of ['#stage', '#stage > canvas.solid-gl', '#cv']) {
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
      ids.push(nodeId ? (await cdp.send('DOM.describeNode', { nodeId })).node.backendNodeId : null);
    }
    const { nodes } = await cdp.send('Accessibility.getFullAXTree');
    const exposed = backend => backend != null && nodes.find(n => n.backendDOMNodeId === backend && !n.ignored);
    const [region, ...shown] = ids.map(exposed);
    const description = region?.description?.value || '';
    equal(label + ' stage region and name', [region?.role?.value, region?.name?.value], ['region', regionName[lang]]);
    check(label + ' stage description has the help in one language',
      description.includes(help[lang]) && !otherLanguage[lang].test(description), description);
    const canvases = shown.filter(Boolean), name = canvases[0]?.name?.value || '';
    check(label + ' exactly one canvas is exposed, as a named image', canvases.length === 1 &&
      ['img', 'image'].includes(canvases[0].role?.value) && name.includes(dom.title) && !otherLanguage[lang].test(name),
    JSON.stringify(canvases.map(n => [n.role?.value, n.name?.value])));
  } finally {
    await cdp.detach();
  }
}
// Give the WebGL context back as a book frame does at rest. The 2D canvas
// then shows the frame and must carry the name.
async function parkedA11y(p, lang, label) {
  await settle(p);
  const state = await p.evaluate(async () => {
    const sc = TRV.solids[0];
    sc.park();
    await Promise.resolve();
    const cv = document.getElementById('cv');
    return [sc.parked(), !!document.querySelector('#stage > canvas.solid-gl'), getComputedStyle(cv).visibility,
      cv.getAttribute('role'), cv.getAttribute('aria-labelledby'), cv.getAttribute('aria-hidden')];
  });
  equal(label + ' resting context shows the named 2D canvas', state, [true, false, 'visible', 'img', 'title caption', null]);
  await a11y(p, lang, label + ' at rest');
}
const compare = (i, p) => pressStop(['[data-flat="104"]', '[data-pair="42,65"]', '[data-tick="7"]',
  '[data-belt="0"]', '[data-tick="4"]'][i], p);
const compared = ['P = 104', '(107, 0)', '577/408', 'd₁(2113) = 129', '(7, 5, -6)'];
async function endpoints(p, i, lang, mode) {
  const label = lang + ' ' + mode + ' ' + cards[i];
  const ring = p.locator('#stageHandle');
  if (i === 3) {
    for (const belt of [0, 1]) {
      await pressStop('[data-belt="' + belt + '"]', p);
      const titles = lang === 'zh' ? ['十二段弧 · 闭合球面', '十二段弧 · 两个孔'] :
        ['Twelve arcs · closed sphere', 'Twelve arcs · two punctures'];
      equal(label + ' belt=' + belt, await p.locator('#title').textContent(), titles[belt]);
      await a11y(p, lang, label + ' belt=' + belt);
    }
    return;
  }
  for (const [width, height] of [[334, 500], [390, 844], [740, 500]]) {
    await p.setViewportSize({ width, height });
    const view = label + ' ' + width + '×' + height;
    const inspectStep = suffix => inspect(p, view + ' ' + suffix, { strip: mode === 'lab' });
    await ring.press('Home');
    equal(view + ' Home', await ring.getAttribute('aria-valuenow'), '0');
    check(view + ' keyboard focus', await ring.evaluate(el => el.matches(':focus-visible')));
    await inspectStep('Home focused');
    if (i === 4) equal(view + ' left derivative', await p.locator('#stage .tag:visible').last().textContent(), 'P′(-4) = -227');
    if (i === 0) {
      await ring.blur();
      check(view + ' focus cleared', await ring.evaluate(el => !el.matches(':focus')));
      await inspectStep('Home unfocused');
      await slide('#tick', 63, p);
      equal(view + ' flat 63', await ring.getAttribute('aria-valuenow'), '63');
      await inspectStep('flat 63');
    } else {
      await ring.press('End');
      equal(view + ' End', await ring.getAttribute('aria-valuenow'), String(maxima[i]));
      await inspectStep('End focused');
    }
  }
}
for (const [i, card] of cards.entries()) {
  for (const lang of ['zh', 'en']) {
    const name = lang + ' Scene ' + (i + 1);
    await T.goto(book, id, '?lang=' + lang + '&preset=' + card);
    await page.evaluate(() => document.fonts.ready);
    if (i === 3) check(name + ' field names the gradient', (await page.getAttribute('#field', 'aria-label'))?.includes('d₀φ'));
    for (const [width, height] of [[1440, 900], [1280, 500], [1081, 500], [740, 500], [390, 844], [334, 500]]) {
      await page.setViewportSize({ width, height });
      await inspect(page, name + ' ' + width + '×' + height, { strip: true });
      if (i === 2 && width === 1440) {
        for (let k = 0; k <= 7; k++) {
          await slide('#tick', k);
          equal(name + ' Pell selection', (await state()).n, k);
          await inspect(page, name + ' Pell k=' + k + ' 1440×900', { strip: true });
        }
        await slide('#tick', stills[i]);
      }
      if (lang === 'en') equal(name + ' English view at ' + width, await cjkLeftovers(page), []);
    }
    if (i === 0) equal(name + ' NUM dimension term', await page.locator('#readouts dt').first().textContent(),
      (lang === 'zh' ? '平面' : 'Plane') + ' · P ⋆ P');
    await stage.focus();
    for (const key of ['+', '+', '+', '+', 'a', 'w']) await page.keyboard.press(key);
    await settle(page);
    check(name + ' handle remains reachable after zoom and orbit', await page.evaluate(() => {
      const rect = sel => document.querySelector(sel).getBoundingClientRect();
      const ring = rect('#stageHandle');
      return TRV.solids[0].cam.zoom > 1.5 && ring.top >= rect('.hud-tl').bottom && ring.bottom <= rect('.hud-bl').top &&
        ring.left > rect('#stage').left && ring.right < rect('#stage').right;
    }));
    await page.click('#reset');
    await page.setViewportSize({ width: 1280, height: 500 });
    const labBefore = await result();
    await compare(i);
    const labAfter = await result();
    check(name + ' comparison changes the lab', labAfter !== labBefore && labAfter.includes(compared[i]), labAfter);
    for (const [width, height] of [[1280, 500], [740, 500], [334, 500], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await inspect(page, name + ' lab comparison ' + width + '×' + height, { strip: true });
    }
    await a11y(page, lang, name + ' lab');
    await endpoints(page, i, lang, 'lab');
    await parkedA11y(page, lang, name + ' lab');

    const still = await openStill(T, book, id, card, lang);
    equal(name + ' declared still and readout', [await still.evaluate(() => PILLARS_DEBUG.state.n), (await read(still))[0]],
      [stills[i], keys[i]]);
    await inspect(still, name + ' still');
    await still.context().close();

    const figure = await T.open(book, id, '?lang=' + lang + '&embed=figure&preset=' + card,
      { viewport: { width: 334, height: 500 }, reducedMotion: 'reduce' });
    await inspect(figure, name + ' narrow figure');
    if (i === 3) {
      for (const tick of [0, 1]) {
        await setTick(tick, figure);
        await inspect(figure, name + " narrow figure " + audit.slopes[tick].join(":"));
      }
      await setTick(2, figure);
    }
    check(name + ' figure exposes controls without panels or scroll', await figure.evaluate(() => {
      const stops = document.getElementById('stops'), box = stops.getBoundingClientRect();
      return TRV.figure && !document.querySelector('.side').offsetWidth && !document.querySelector('.deck').offsetWidth &&
        !document.getElementById('trendStrip').offsetWidth && box.height > 0 && box.bottom <= innerHeight &&
        stops.scrollWidth <= stops.clientWidth && document.body.scrollHeight <= innerHeight + 1 &&
        [...stops.querySelectorAll('button')].every(b => !b.offsetWidth || b.offsetHeight >= 24);
    }));
    await a11y(figure, lang, name + ' figure');
    await figure.setViewportSize({ width: 740, height: 500 });
    await settle(figure);
    equal(name + ' book width', await overflowX(figure), 0);
    await inspect(figure, name + ' book figure');
    const before = await result(figure);
    await compare(i, figure);
    const after = await result(figure);
    check(name + ' comparison changes the figure', after !== before && after.includes(compared[i]), after);
    for (const [width, height] of [[740, 500], [1280, 500], [1440, 900], [334, 500]]) {
      await figure.setViewportSize({ width, height });
      await inspect(figure, name + ' figure comparison ' + width + '×' + height);
      if (i === 1 && width === 334) {
        const gap = await figure.evaluate(() => {
          const tip = TRV.solids[0].marks().find(m => m.key === 'sum13-3');
          const box = document.querySelector('#stageHandle').getBoundingClientRect();
          return tip && Math.hypot(box.left + box.width / 2 - tip.x, box.top + box.height / 2 - tip.y);
        });
        check(name + ' (42, 65) handle clears the mod-13 sum at 334×500', gap >= 7, String(gap));
      }
    }
    await endpoints(figure, i, lang, 'figure');
    await parkedA11y(figure, lang, name + ' figure');
    await figure.context().close();
  }
}
const cover = await T.open(book, id, '?thumb=1&lang=zh', { viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
await cover.evaluate(() => TRV_THUMB());
await inspect(cover, 'Cover');
await cover.context().close();
await page.setViewportSize({ width: 1440, height: 900 });
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
check('No console, page, request or HTTP errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
