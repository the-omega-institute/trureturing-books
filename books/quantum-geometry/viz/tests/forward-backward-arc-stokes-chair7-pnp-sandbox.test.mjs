import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, solidChecks, openStill, overflowX, cjkLeftovers,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'forward-backward-arc-stokes-chair7-pnp-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'arc-great-circle-and-punctured-7of8-shortcut',
  'stokes-z12-bulk21-vs-throat3-boundary',
  'spacetime-63tick-serial-vs-1tick-u64-and-2730-euler',
  'chair7-3sat-disjoint-product-vs-frustrated-unsat',
  'pinpoint-14chair7-witness-42-boundary-check',
];
const titles = [
  ['绕远路还是退一步', 'Go the long way or step back'],
  ['七块相加只剩喉口', 'Add seven cells, keep the throat'],
  ['逐拍置位与一次异或', 'Serial ticks or one XOR'],
  ['不相交相乘，共轴挫败', 'Disjoint clauses multiply'],
  ['十四次检查认出 42', 'Fourteen checks confirm 42'],
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }, (_, v) => typeof v === 'bigint' ? v + 'n' : v).slice(0, 480));
const stop = () => T.results.some(r => !r.ok) && T.finish();
const section = lang => '../../' + lang + '/ch38-s60-forward-vs-backward-probability-minimal-arc-stokes-and-chair7-pnp.html#sec-ch38-forward-vs-backward-probability-minimal-arc-stokes-and-chair7-pnp';
const ledger = lang => '../../' + lang + '/appendix-a-s03-verbatim-ledger.html#a219';

const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id);
check('§38.60 is registered', !!entry);
await stop();
equal('§38.60 registry entry', [entry.code, entry.status, entry.chapter, entry.section, entry.lean, entry.presets],
  ['OMEGA//PROB-ARC-DUALITY', 'live', 38, '38.60', [], cards]);
equal('Registry card titles', cards.map(k => [entry.preset_titles[k].zh, entry.preset_titles[k].en]), titles);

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
for (const file of ['index.html', 'style.css', 'main.js']) {
  const source = readFileSync(new URL('../' + id + '/' + file, import.meta.url), 'utf8');
  equal(file + ' uses only shared colors', source.match(/(?<!\.html)#[\da-f]{3,8}\b(?![\w-])|--tr-[\w-]+\s*:|\b(?:rgba?|hsla?)\(/gi) || [], []);
  equal(file + ' carries no light palette or theme switch', source.match(/data-tr-palette|tr-paper|#palette/gi) || [], []);
}
const testSource = readFileSync(new URL(import.meta.url), 'utf8');
equal('This suite never sleeps', testSource.split('waitFor' + 'Timeout').length - 1, 0);

await settle(page);
async function shellChecks(p) {
  const missing = await p.evaluate(() => [
    'div.app.lab#app', '.brand .logo[data-text="OMEGA//PROB-ARC-DUALITY"]', '.logo b', '.tagline em',
    '.status .pill.hot', '.status .pill:not(.hot)', '.langs [data-lang-set="zh"]', '.langs [data-lang-set="en"]',
    'aside.col.deck#rail #presets', 'aside.col.deck #ctlPanel #slider', 'main.center > #stage', 'main.center > #tour',
    'main.center > .strip #trend', '#stage > canvas#cv', '#stage .scan', '#stage .vig', '#stage .bracket.tl', '#stage .bracket.tr',
    '#stage .bracket.bl', '#stage .bracket.br', '#stage .hud-tl', '#stage .hud-tr', '#stage .hud-bl', '#stage > button.handle#stageHandle',
    'aside.col.side dl.ro#readouts', 'aside.col.side #evidence > button.chip#infoBtn', 'footer.rail .transport', 'footer.rail .clock #tick',
    'footer.rail .keys', 'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]',
  ].filter(selector => !document.querySelector(selector)));
  equal('Canonical lab shell', missing, []);
  equal('Five direct children of #app', await p.evaluate(() => [...document.getElementById('app').children]
    .map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.'))),
  ['header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail']);
  equal('Status pills and logo', await p.evaluate(() => [
    [...document.querySelectorAll('.status .pill')].map(e => [e.className, e.textContent]),
    document.querySelector('.logo').textContent]),
  [[['pill hot', '§38.60'], ['pill', 'A219']], 'OMEGA//PROB-ARC-DUALITY']);
  check('Every sidebar evidence box is visible', await p.locator('aside.col.side #evidence .lean').evaluateAll(boxes =>
    boxes.length === 4 && boxes.every(el => {
      const style = getComputedStyle(el);
      return el.getClientRects().length > 0 && el.offsetWidth > 0 && style.visibility === 'visible' && style.display !== 'none';
    })));
  equal('Evidence classes and the open problem', await p.locator('#evidence > .lean').evaluateAll(boxes =>
    boxes.map(b => [b.className, b.id])),
  [['lean num', ''], ['lean model', ''], ['lean argued', ''], ['lean open', 'prob-ch38-high-treewidth-bulk-boundary-compression-pnp']]);
}
async function modalChecks(p) {
  const drawer = p.locator('#drawer');
  const focused = el => el.evaluate(node => node === document.activeElement);
  const close = drawer.locator('#close');
  await p.click('#infoBtn');
  check('Theory drawer opens, focuses Close and makes the background inert', await p.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden === false && app.inert === true && app.getAttribute('aria-hidden') === 'true';
  }) && await focused(close));
  check('Theory sheet is centered in the viewport', await drawer.locator('.sheet').evaluate(sheet => {
    const r = sheet.getBoundingClientRect();
    return r.width > 0 && r.width <= 762 && r.height > 0 &&
      Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 && Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4;
  }));
  check('Sheet copies all four evidence boxes without IDs', await p.evaluate(() => {
    const boxes = [...document.querySelectorAll('#evidence > .lean')];
    const copies = [...document.querySelectorAll('#drawer .drawer-evidence > .lean')];
    return copies.length === 4 && !document.querySelector('.drawer-evidence [id]') &&
      boxes.every((el, i) => el.className === copies[i].className && el.textContent === copies[i].textContent);
  }));
  await p.keyboard.press('Shift+Tab');
  check('Shift+Tab wraps inside the drawer to the last visible link',
    await drawer.evaluate(d => d.contains(document.activeElement)) && await focused(drawer.locator('footer a:visible').last()));
  await p.keyboard.press('Tab');
  check('Tab wraps from the last link to Close', await focused(close));
  await p.keyboard.press('Tab');
  check('Tab moves forward inside the drawer', await drawer.evaluate(d => d.contains(document.activeElement)) && !await focused(close));
  await p.keyboard.press('Escape');
  check('Escape closes the drawer, restores the app and refocuses the opener', await p.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden === true && app.inert === false &&
      !app.hasAttribute('aria-hidden') && document.activeElement === document.getElementById('infoBtn');
  }));
}
await shellChecks(page);
await modalChecks(page);
equal('Preset identities and translations', await page.locator('.preset').evaluateAll(nodes =>
  nodes.map(b => [b.dataset.preset, b.querySelector('.zh').textContent, b.querySelector('.en').textContent])),
cards.map((k, i) => [k, ...titles[i]]));
equal('No theorem evidence', await page.locator('[data-lean-gid], .okmark, .sw.ok, .c-ok, .lean:not(.num,.model,.argued,.open)').count(), 0);
equal('Evidence types in the drawer', await page.locator('#drawer .ok').allTextContents(), ['NUM', 'MODEL', 'ARGUED', 'OPEN']);
check('Drawer says in both languages that it is not a proof', await page.evaluate(() => {
  const text = document.getElementById('drawer').textContent;
  return text.includes('不是证明') && text.includes('not a proof');
}));
if (await stop()) process.exit(1);

// ---------- independent exact mathematics ----------
const list = k => Array.from({ length: k }, (_, i) => i);
const audit = await page.evaluate(() => DUALITY_DEBUG.audit);
// Poles +Z, +X, +Y, −Z, −X, −Y. An arc points from the earlier pole to the later one.
const order = ['+Z', '+X', '+Y', '-Z', '-X', '-Y'];
const vec = { '+X': [1, 0, 0], '-X': [-1, 0, 0], '+Y': [0, 1, 0], '-Y': [0, -1, 0], '+Z': [0, 0, 1], '-Z': [0, 0, -1] };
const sign = s => (s > 0 ? '+' : '-');
const arcs = [['X', 'Y'], ['Y', 'Z'], ['X', 'Z']].flatMap(([u, v]) =>
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => [sign(a) + u, sign(b) + v]
    .sort((p, q) => order.indexOf(p) - order.indexOf(q))));
equal('Twelve oriented quarter-arcs, XY 0–3, YZ 4–7, XZ 8–11', audit.arcs, arcs);
// Walk each octant counterclockwise as seen from outside: the triple product of its cycle is positive.
const triple = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
const octants = list(8).map(i => [sign(i & 1 ? 1 : -1) + 'X', sign(i & 2 ? 1 : -1) + 'Y', sign(i & 4 ? 1 : -1) + 'Z']);
const boundary = cell => {
  const cycle = triple(...cell.map(p => vec[p])) > 0 ? cell : [cell[0], cell[2], cell[1]];
  const row = Array(12).fill(0);
  for (let i = 0; i < 3; i++) {
    const from = cycle[i], to = cycle[(i + 1) % 3];
    const k = arcs.findIndex(([a, b]) => (a === from && b === to) || (a === to && b === from));
    row[k] += arcs[k][0] === from ? 1 : -1;
  }
  return row;
};
const chains = octants.map(boundary);
const add = rows => rows.reduce((s, r) => s.map((x, i) => x + r[i]), Array(12).fill(0));
const chair7 = add(chains.slice(0, 7));
equal('Z¹² Stokes: the seven bulk cells leave −∂Δ₊₊₊', chair7, [-1, 0, 0, 0, 1, 0, 0, 0, -1, 0, 0, 0]);
equal('Closed sphere: ∂S² = 0', add(chains), Array(12).fill(0));
equal('The throat boundary is the negated eighth cell', chains[7].map(x => -x + 0), chair7);
const incidence = list(12).map(k => chains.slice(0, 7).filter(r => r[k]).length);
equal('21 directed terms: 9 interior arcs twice, 3 collar arcs once',
  [chains.slice(0, 7).flat().filter(Boolean).length, incidence.filter(x => x === 2).length, incidence.filter(x => x === 1).length],
  [21, 9, 3]);
equal('18 signed cancellations on the interior arcs', list(12).filter(k => incidence[k] === 2)
  .reduce((s, k) => s + chains.slice(0, 7).filter(r => r[k]).length - Math.abs(chair7[k]), 0), 18);
equal('Page chains, throat, bulk and sphere agree', [audit.chains, await page.evaluate(() => [
  DUALITY_DEBUG.throat(), DUALITY_DEBUG.bulk(7), DUALITY_DEBUG.sphereBoundary()])],
[chains, [chair7, { row: chair7, whole: 7, part: 0, terms: 21, cancelled: 18 }, Array(12).fill(0)]]);
equal('Partial bulk sums follow the page order', await page.evaluate(() => Array.from({ length: 8 }, (_, k) => DUALITY_DEBUG.bulk(k).row)),
  list(8).map(k => add(audit.bulkOrder.slice(0, k).map(c => chains[c]))));

// Inclusion–exclusion by brute force over every nonempty subset, in exact integers over 2^d.
for (const d of [3, 6, 12]) {
  let terms = 0, numerator = 0n;
  for (let m = 1; m < 2 ** d; m++) {
    const size = m.toString(2).split('1').length - 1;
    numerator += (size % 2 ? 1n : -1n) * 2n ** BigInt(d - size);
    terms++;
  }
  const page = await T.page.evaluate(d => DUALITY_DEBUG.inclusion(d), d);
  equal('d = ' + d + ': 2^d − 1 terms sum to 1 − 1/2^d', [terms, numerator, page.terms, page.partial[d], page.complement],
    [2 ** d - 1, 2n ** BigInt(d) - 1n, 2 ** d - 1, 2 ** d - 1, 2 ** d - 1]);
}
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const shared = list(2730).filter(k => gcd(k + 1, 2730) > 1).length;
const units = list(2730).filter(k => gcd(k + 1, 2730) === 1).length;
let ie = 0;
for (let m = 1; m < 32; m++) {
  const ps = [2, 3, 5, 7, 13].filter((_, i) => m >> i & 1);
  ie += (ps.length % 2 ? 1 : -1) * 2730 / ps.reduce((a, b) => a * b, 1);
}
equal('2730 = 0xAAA: 31 terms and one Euler term both give 2154', [0xAAA, shared, units, ie, 2730 - units,
  audit.euler.total, audit.euler.product, audit.euler.partial.length],
[2730, 2154, 576, 2154, 2154, 2154, 2154, 31]);
let serial = 0n;
for (let w = 0; w < 64; w++) if (w !== 42) serial |= 1n << BigInt(w);
const full = (1n << 64n) - 1n;
equal('63 serial ticks equal one XOR with bit 42 clear', [serial === (full ^ (1n << 42n)),
  '0x' + serial.toString(16).toUpperCase(), await page.evaluate(() => [DUALITY_DEBUG.mask(63, false), DUALITY_DEBUG.mask(1, true), DUALITY_DEBUG.mask(62, false)])],
[true, '0xFFFFFBFFFFFFFFFF', ['0xFFFFFBFFFFFFFFFF', '0xFFFFFBFFFFFFFFFF', '0x7FFFFBFFFFFFFFFF']]);
// A clause on three bits forbids one pattern and keeps 56 of 64 states.
const keeps = (w, base, forbid) => ((w >> base) & 7) !== forbid;
const disjoint = list(64).filter(w => keeps(w, 0, 7) && keeps(w, 3, 7)).length;
const frustrated = list(64).filter(w => list(8).every(p => keeps(w, 0, p))).length;
equal('Disjoint product 49/64 and frustrated 0/64', [disjoint, 49 * 64, 56 * 56, frustrated,
  Math.round((7 / 8) ** 8 * 10000) / 100,
  await page.evaluate(() => {
    const { survivors } = DUALITY_DEBUG, { families } = DUALITY_DEBUG.audit;
    return [survivors(families.disjoint, 2).length, survivors(families.frustrated, 8).length,
      families.frustrated.map(c => survivors([c], 1).length)];
  })], [49, 3136, 3136, 0, 34.36, [49, 0, Array(8).fill(56)]]);
const pins = list(8).filter(p => p !== 2).map(p => [0, p]).concat(list(8).filter(p => p !== 5).map(p => [3, p]));
const alone = list(64).filter(w => pins.every(([b, p]) => keeps(w, b, p)));
const passed = w => pins.filter(([b, p]) => keeps(w, b, p)).length;
equal('Fourteen pinpoint clauses leave w* = 42 = 1 ≪ 42 of 64', [pins.length, alone, (1n << 42n).toString(16), passed(42), passed(21),
  await page.evaluate(() => [DUALITY_DEBUG.survivors(DUALITY_DEBUG.audit.pins, 14), DUALITY_DEBUG.passes(42, 14), DUALITY_DEBUG.passes(21, 14)])],
[14, [42], '40000000000', 14, 12, [[42], 14, 12]]);
if (await stop()) process.exit(1);

// ---------- controls ----------
const read = (p = page) => p.locator('#readouts dd').allTextContents();
const state = () => page.evaluate(() => DUALITY_DEBUG.state);
const result = (p = page) => p.locator('#result').textContent();
async function slide(sel, value, p = page) {
  await p.locator(sel).evaluate((slider, v) => {
    slider.value = v;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await settle(p);
}
async function press(sel, p = page) {
  await p.locator('#stops ' + sel + ':visible').click();
  await settle(p);
}
const maxima = [90, 70, 63, 2, 14];
const keys = ['+270°', '[−1, 0, 0, 0, +1, 0, 0, 0, −1, 0, 0, 0]', '0xFFFFFBFFFFFFFFFF', '49 / 64', '1 / 64'];
const handle = page.locator('#stageHandle');
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'),
    () => DUALITY_DEBUG.state));
  await page.evaluate(() => TRV.kit.pause());
  await settle(page);
  const s = await state();
  equal(scene + ' pause snaps to the visible step and starts forward', [s.playing, s.t, s.backward], [false, s.n, false]);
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
  check(scene + ' dragging the amber ring advances the parameter', (await state()).n > 0);
  await slide('#slider', maxima[i]);
  equal(scene + ' synchronized slider, rail and handle',
    [Number(await page.inputValue('#tick')), (await state()).n, Number(await handle.getAttribute('aria-valuenow'))],
    Array(3).fill(maxima[i]));
  equal(scene + ' key readout', (await read())[0], keys[i]);
  const before = await result();
  await press('[data-mode="backward"]');
  check(scene + ' backward complement changes the result', (await state()).backward && (await result()) !== before, await result());
  if (i === 0) {
    equal('Backward −90° ends at −Y with one quarter-arc', (await read()).slice(0, 2), ['−90°', '1']);
    for (const [d, terms, frac] of [[3, '7 = 2^3 − 1', '1 − 1/8 = 7/8'], [6, '63 = 2^6 − 1', '1 − 1/64 = 63/64'], [12, '4095 = 2^12 − 1', '1 − 1/4096 = 4095/4096']]) {
      await press('[data-dim="' + d + '"]');
      const row = await read();
      equal('d = ' + d + ' terms and complement', [row[2], row[3], row[4]], [terms, frac.split(' = ')[1], frac]);
    }
  } else if (i === 1) {
    equal('Backward −∂Δ₊₊₊ has 3 terms and no cancellation', (await read()).slice(0, 5),
      ['[−1, 0, 0, 0, +1, 0, 0, 0, −1, 0, 0, 0]', '1', '3', '0', '3']);
    await press('[data-mode="forward"]');
    for (const [lambda, terms, cancelled] of [[10, '3', '0'], [40, '12', '6'], [70, '21', '18']]) {
      await slide('#slider', lambda);
      equal('Bulk at λ = ' + lambda / 10, (await read()).slice(2, 4), [terms, cancelled]);
    }
    await slide('#slider', 35);
    check('Continuous blend shows a half cell', (await read())[0].includes('0.5'), (await read())[0]);
  } else if (i === 2) {
    equal('One backward tick sets 63 bits', (await read()).slice(0, 4), ['0xFFFFFBFFFFFFFFFF', '1', '63', '0']);
    await press('[data-mode="forward"]');
    await slide('#slider', 42);
    equal('Forward tick 42 has set bits 0 to 41 only', (await read()).slice(0, 4), ['0x000003FFFFFFFFFF', '42', '42', '0']);
    equal('Five-prime ring', (await read()).slice(4), ['2 · 3 · 5 · 7 · 13', '2154', '2730 − 576 = 2154']);
  } else if (i === 3) {
    equal('Disjoint exact product', (await read()).slice(0, 4).concat((await read())[4]), ['49 / 64', '2 / 2', '76.56%', '76.56%', '3136 = 3136']);
    equal('Magenta identifies all states forbidden by the latest clause',
      await page.locator('#legend span:has(.mg)').textContent(), 'Excluded by latest clause');
    const insight = await page.locator('#insight').textContent();
    check('Eight forbidden states include one already removed', insight.includes('forbids 8 states') &&
      insight.includes('56 − 49 = 7'), insight);
    await press('[data-family="frustrated"]');
    equal('Eight shared-axis clauses are unsatisfiable', (await read()).slice(0, 4), ['0 / 64', '8 / 8', '34.36%', '0.00%']);
    await slide('#slider', 1);
    equal('One clause keeps 56', (await read())[0], '56 / 64');
  } else {
    equal('Witness 42 passes every check', (await read()).slice(2, 5), ['42 = 101010₂', '14 / 14', '0x0000040000000000']);
    await press('[data-witness="21"]');
    equal('Candidate 21 fails two checks', (await read()).slice(2, 4), ['21 = 010101₂', '12 / 14']);
    await page.fill('#candidate', '2');
    await settle(page);
    equal('Typed candidate', [(await state()).candidate, (await read())[3]], [2, '13 / 14']);
    await press('[data-mode="forward"]');
    await slide('#slider', 7);
    equal('Seven clauses fix the low bits to 010', (await read())[0], '8 / 64');
  }
}
if (await stop()) process.exit(1);

const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
const stage = page.locator('#stage');
const home = await camera();
for (const key of ['a', 'w', '+']) await stage.press(key);
await settle(page);
const moved = await camera();
check('Keyboard orbit and zoom', moved.yaw !== home.yaw && moved.pitch !== home.pitch && moved.zoom > home.zoom);
await stage.press('r');
await settle(page);
const back = await camera();
check('Keyboard reset', Object.keys(home).every(k => Math.abs(home[k] - back[k]) < 1e-12));

// ---------- languages ----------
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  equal(lang + ' language switch keeps the state', (await state()).card, cards[4]);
  for (const card of cards) {
    await page.click('[data-preset="' + card + '"]');
    await page.evaluate(() => TRV.kit.pause());
    await settle(page);
    if (lang === 'en') equal('English leaves no Chinese with ' + card, await cjkLeftovers(page), []);
    else check('Chinese caption for ' + card, /\p{Script=Han}/u.test(await page.textContent('#caption')));
  }
  await page.click('#infoBtn');
  if (lang === 'en') equal('English drawer', await cjkLeftovers(page), []);
  equal(lang + ' theory targets', await page.locator('#drawer footer a:visible').evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))),
    [section(lang), ledger(lang)]);
  for (const [kind, token] of Object.entries(evidence)) {
    const actual = await page.locator('#drawer .lean.' + kind + ' .ok').evaluate(el => getComputedStyle(el).color);
    equal(lang + ' evidence color ' + kind, actual, 'rgb(' + tokens[token].slice(1).match(/../g).map(h => parseInt(h, 16)).join(', ') + ')');
  }
  await page.keyboard.press('Escape');
  check(lang + ' drawer closes and restores focus', await page.evaluate(() =>
    document.getElementById('drawer').hidden && document.activeElement.id === 'infoBtn'));
}
if (await stop()) process.exit(1);

// ---------- figures, stills and solids ----------
for (const [i, card] of cards.entries()) {
  const figure = await T.open(book, id, '?lang=en&embed=figure&preset=' + card,
    { viewport: { width: 334, height: 500 }, reducedMotion: 'reduce' });
  await settle(figure);
  check('Figure ' + (i + 1) + ' opens on its card at the still frame', await figure.evaluate(([c, max]) =>
    TRV.figure && document.querySelector('[data-preset="' + c + '"]').getAttribute('aria-pressed') === 'true' &&
    DUALITY_DEBUG.state.n === max, [card, maxima[i]]));
  equal('Figure ' + (i + 1) + ' width', await overflowX(figure), 0);
  equal('Figure ' + (i + 1) + ' English', await cjkLeftovers(figure), []);
  await figure.context().close();
  const still = await openStill(T, book, id, card, 'zh');
  equal('Still ' + (i + 1) + ' readout', (await read(still))[0], keys[i]);
  if (i === 3) equal('Latest clause legend in Chinese', await still.locator('#legend span:has(.mg)').textContent(), '最新子句禁掉的 8 态');
  await still.context().close();
}
await page.setViewportSize({ width: 1440, height: 900 });
for (const card of cards.slice(1)) {
  await T.goto(book, id, '?lang=zh');
  await settle(page);
  await solidChecks(T, book, id, page, { preset: card, rest: false });
}
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
check('No console, page, request or HTTP errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
