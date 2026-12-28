import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, solidChecks, openStill, overflowX, cjkLeftovers,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'brute-force-4096-to-8-projection-dark-witness-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'classical-8-island-and-4032-overflow-cloud',
  'dark-witness-343-of-2197-and-2242-agreement',
  'state-window-512to1-bayes-2301-buckets',
  'phase-window-512to1-bayes-2795-buckets',
  'custom-operator-42-vs-2730-fixed-point-inspector',
];
const titles = [
  ['剥开 4096，找出小岛', 'Peel 4096 down to its islands'],
  ['切开方块，找暗见证', 'Cut the cube, find dark witnesses'],
  ['偏移窗口的八只桶', 'Eight buckets from the shift bits'],
  ['相位窗口的八只桶', 'Eight buckets from the phase bits'],
  ['亲手检查一个算子', 'Inspect one operator'],
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const stopOnFailure = async () => { if (T.results.some(r => !r.ok)) await T.finish(); };
const section = lang => '../../' + lang + '/ch38-s66-brute-force-4096-to-8-projection-probability-spectrum-and-dark-witnesses.html#sec-ch38-brute-force-4096-to-8-projection-probability-spectrum-and-dark-witnesses';
const ledger = lang => '../../' + lang + '/appendix-a-s03-verbatim-ledger.html#a225';

const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id);
check('§38.66 is registered', !!entry);
await stopOnFailure();
equal('§38.66 registry entry', [entry.code, entry.status, entry.chapter, entry.section, entry.lean, entry.presets],
  ['OMEGA//PROJ-4096-TO-8', 'live', 38, '38.66', [], cards]);
equal('Registry card titles', cards.map(k => [entry.preset_titles[k].zh, entry.preset_titles[k].en]), titles);

await T.goto(book, id, '?lang=en');
await settle(page);
// == shell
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
  const source = readFileSync(new URL('../' + id + '/' + file, import.meta.url), 'utf8').replace(/href="[^"]*"/g, '');
  equal(file + ' uses shared colors only', source.match(/#[\da-f]{3,8}\b|\b(?:rgb|hsl)a?\(|--tr-[\w-]+\s*:/gi) || [], []);
}
equal('Five direct blocks of the lab shell', await page.evaluate(() =>
  [...document.querySelector('div.app.lab#app').children].map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.'))),
['header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail']);
equal('Canonical shell parts', await page.evaluate(() => [
  '.brand .logo[data-text="OMEGA//PROJ-4096-TO-8"]', '.tagline em', '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets',
  '#stage .scan', '#stage .vig', '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br',
  '#stage .hud-tl', '#stage .hud-tr', '#stage .hud-bl', '#stage > #cv', '#stage > button.handle#stageHandle', '#tour',
  '#stage ~ .strip #trend', 'aside.col.side dl.ro', 'body > div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]',
  '#prob-ch38-multicell-dark-witness-density-and-bayes-coarse-graining.lean.open',
].filter(selector => !document.querySelector(selector))), []);
equal('The stage is a size container', await page.locator('#stage').evaluate(el => getComputedStyle(el).containerType), 'size');
equal('Status pills', await page.locator('.status .pill').allTextContents(), ['§38.66', 'A225']);
equal('Logo text', await page.locator('.logo').textContent(), 'OMEGA//PROJ-4096-TO-8');
equal('Four visible evidence boxes in order', await page.locator('aside.col.side #evidence > .lean').evaluateAll(boxes =>
  boxes.filter(el => el.getClientRects().length && getComputedStyle(el).visibility === 'visible').map(el => el.className)),
Object.keys(evidence).map(kind => 'lean ' + kind));
check('The theory sheet repeats the four boxes without duplicate IDs', await page.evaluate(() => {
  const boxes = [...document.querySelectorAll('#evidence > .lean')];
  const copies = [...document.querySelectorAll('#drawer .drawer-evidence > .lean')];
  return copies.length === 4 && !document.querySelector('.drawer-evidence [id]') &&
    boxes.every((el, i) => el.className === copies[i].className && el.textContent === copies[i].textContent);
}));
equal('No theorem evidence', await page.locator('[data-lean-gid], .okmark, .sw.ok, .c-ok, .lean:not(.num,.model,.argued,.open)').count(), 0);
equal('Preset identities and translations', await page.locator('.preset').evaluateAll(nodes =>
  nodes.map(b => [b.dataset.preset, b.querySelector('.zh').textContent, b.querySelector('.en').textContent])),
cards.map((k, i) => [k, ...titles[i]]));

// == math
// The page works with masks and a multiplication table. Here a code is a
// string of base-four digits, a nonzero digit acts as a cyclic shift of the
// other two, and addition compares bits, so the two share no code.
const list = n => Array.from({ length: n }, (_, i) => i);
const sum = row => row.reduce((s, v) => s + v, 0);
const base4 = (w, n) => w.toString(4).padStart(n, '0').split('').map(Number);
const plus = (u, v) => 2 * ((u >= 2) !== (v >= 2) ? 1 : 0) + (u % 2 !== v % 2 ? 1 : 0);
const times = (u, v) => u && v ? 1 + (u + v - 2) % 3 : 0;
const act = (h, x) => {
  const d = base4(h, 6), s = base4(x, 3);
  return parseInt(s.map((v, i) => plus(times(d[i], v), d[i + 3])).join(''), 4);
};
const states = list(64), codes = list(4096);
const table = codes.map(h => states.map(x => act(h, x)));
const delta = states.filter(x => base4(x, 3).every(v => v === 0 || v === 3));
equal('Δ₈ holds 1/8 of the 64 states', [delta, delta.length / 64, (64 - delta.length) / 64], [[0, 3, 12, 15, 48, 51, 60, 63], 1 / 8, 7 / 8]);
const audit = await page.evaluate(() => PROJ_DEBUG.audit);
equal('The page uses the same eight states', audit.classical, delta);
equal('All 4096 × 64 actions', await page.evaluate(rows => {
  for (let h = 0; h < 4096; h++) for (let x = 0; x < 64; x++) if (PROJ_DEBUG.apply(h, x) !== rows[h][x]) return [h, x];
  return null;
}, table), null);
check('Composition agrees with acting twice on every state', await page.evaluate(() => {
  const { apply, compose } = PROJ_DEBUG;
  for (let g = 0; g < 4096; g += 13) for (let h = 0; h < 4096; h += 17) {
    const gh = compose(g, h);
    for (let x = 0; x < 64; x += 7) if (apply(gh, x) !== apply(g, apply(h, x))) return false;
  }
  return true;
}));

const flats = codes.filter(h => table[h].every(y => table[h][y] === y));
const keeps = codes.filter(h => delta.every(x => delta.includes(table[h][x])));
const core = flats.filter(h => table[h][0] === 0);
equal('Islands: 125 = 5³ idempotents, 64 that keep Δ₈, 8 in B₈', [flats.length, keeps.length, core.length], [5 ** 3, 64, 8]);
equal('Island members', [audit.islands.flats, audit.islands.classical, audit.islands.boolean], [flats, keeps, core]);
equal('Overflow', [4096 - keeps.length, (4096 - keeps.length) / 4096], [4032, 0.984375]);
equal('27 idempotents keep Δ₈, B₈ among them', [flats.filter(h => keeps.includes(h)).length, core.every(h => keeps.includes(h))], [27, true]);
equal('Classical starts landing in Δ₈', [sum(codes.map(h => delta.filter(x => delta.includes(table[h][x])).length)), audit.census.landings], [4096, 4096]);
// Gradients come from potentials on the six poles; the page tests curls.
const poleArcs = [[1, 3], [0, 3], [0, 2], [1, 2], [3, 5], [2, 5], [2, 4], [3, 4], [1, 5], [0, 5], [0, 4], [1, 4]];
const gradients = [...new Set(states.map(phi => sum(poleArcs.map(([a, b], i) =>
  Math.floor(phi / 2 ** a) % 2 !== Math.floor(phi / 2 ** b) % 2 ? 2 ** i : 0))))].sort((a, b) => a - b);
equal('32 curl-free fields are the gradients', [gradients.length, audit.islands.gradient], [32, gradients]);
// 2113 circulates once around both holes and is no gradient.
const punctured = gradients.flatMap(g => [g, sum(list(12).map(i => (Math.floor(g / 2 ** i) + Math.floor(2113 / 2 ** i)) % 2 * 2 ** i))]);
equal('The punctured sphere has 64: gradients and gradients + 2113', audit.islands.wormhole, punctured.sort((a, b) => a - b));

const fix = table.map(row => states.filter(x => row[x] === x));
const verdict = fix.map(xs => !xs.length ? 0 : xs.some(x => delta.includes(x)) ? 1 : 2);
const tally = list(3).map(v => verdict.filter(x => x === v).length);
equal('1899 UNSAT, 343 visible, 1854 dark', tally, [1899, 343, 1854]);
equal('2197 = 13³ solvable and 343 = 7³ visible', [tally[1] + tally[2], tally[1]], [13 ** 3, 7 ** 3]);
equal('Projection agrees on 2242 = 1121/2048', [tally[0] + tally[1], (tally[0] + tally[1]) / 4096], [2242, 1121 / 2048]);
equal('Rounded shares', [343 / 2197, 1854 / 2197, 2242 / 4096].map(v => (100 * v).toFixed(3)), ['15.612', '84.388', '54.736']);
equal('The page has the same verdict and fixed points for every code', [audit.verdicts, audit.fixedPoints], [verdict, fix]);
equal('Named operators', [42, 2730, 1344, 1386, 1282].map(h => [verdict[h], fix[h].length, new Set(table[h]).size]),
  [[2, 1, 1], [1, 1, 64], [1, 64, 64], [0, 0, 64], [2, 16, 16]]);
equal('Unique solutions of 42 and 2730', [fix[42], fix[2730], 0xAAA], [[42], [63], 2730]);

const bitsOf = h => h.toString(2).padStart(12, '0').split('').reverse();
for (const [name, bits, expected, hits, share] of [
  ['state', [1, 3, 5], [343, 294, 294, 252, 294, 252, 252, 216], 2301, '56.177'],
  ['phase', [7, 9, 11], [125, 200, 200, 320, 200, 320, 320, 512], 2795, '68.237'],
]) {
  const sizes = Array(8).fill(0), sat = Array(8).fill(0);
  for (const h of codes) {
    const k = parseInt(bits.map(b => bitsOf(h)[b]).reverse().join(''), 2);
    sizes[k]++;
    if (fix[h].length) sat[k]++;
  }
  equal(name + ' window folds 512 into 1', sizes, Array(8).fill(512));
  equal(name + ' window counts', [sat, audit.windows[name].sat, sum(sat)], [expected, expected, 2197]);
  // The best of all 2⁸ rules from bucket to verdict.
  const best = Math.max(...list(256).map(rule => sum(sat.map((s, k) => Math.floor(rule / 2 ** k) % 2 ? s : 512 - s))));
  equal(name + ' window Bayes optimum over all 256 rules', [best, audit.windows[name].hits, (100 * best / 4096).toFixed(3)], [hits, hits, share]);
}
await stopOnFailure();

// == controls
const read = (p = page) => p.locator('#readouts dd').allTextContents();
const state = (p = page) => p.evaluate(() => PROJ_DEBUG.state);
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
const stills = [20, 10, 3, 0, 42], maxima = [32, 15, 7, 7, 4095];
const keys = ['64 / 4096 = 1/64 = 1.5625%', 'H = 2730 · Visible', '252 : 260', '125 : 387', '42 = 0x02A'];
const handle = page.locator('#stageHandle');
await page.click('[data-lang-set="en"]');
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'), () => PROJ_DEBUG.state));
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
  await settle(page);
  const dragged = (await state()).n;
  equal(scene + ' dragging the ring moves the slider', [dragged > 0, Number(await page.inputValue('#slider'))], [true, dragged]);
  await slide('#slider', stills[i]);
  equal(scene + ' synchronized slider, clock and handle',
    [Number(await page.inputValue('#tick')), (await state()).n, Number(await handle.getAttribute('aria-valuenow'))], Array(3).fill(stills[i]));
  check(scene + ' the ring sits on the active mark', await page.evaluate(() => {
    const m = TRV.solids[0].marks().find(m => m.key === 'active'), r = document.querySelector('#stageHandle').getBoundingClientRect();
    return Math.hypot(r.left + r.width / 2 - m.x, r.top + r.height / 2 - m.y) < 1;
  }));
  equal(scene + ' key readout', (await read())[0], keys[i]);
  if (i === 0) {
    for (const [key, size, text] of [['boolean', 8, '1/512 ≈ 0.1953%'], ['gradient', 32, '1/128 ≈ 0.7813%'], ['wormhole', 64, '1/64 = 1.5625%'],
      ['flats', 125, '4096 ≈ 3.0518%'], ['classical', 64, '1/64 = 1.5625%']]) {
      await pressStop('[data-island="' + key + '"]');
      const rows = await read();
      check('Island ' + key, rows[0].startsWith(size + ' / 4096') && rows[0].endsWith(text) && rows[1].startsWith(4096 - size + ' / 4096'), rows.slice(0, 2).join(' | '));
      const complement = key === 'classical' ? 'Δ₈ overflow' : 'Outside selected set';
      equal('Island ' + key + ' complement in legend, readouts and result',
        [await page.locator('#legend span:has(.mg)').textContent(), await page.locator('#readouts dt').nth(1).textContent(),
          (await result()).split(' · ').at(-1)], [complement, complement, complement + ' ' + (4096 - size)]);
    }
    equal('Overflow and state shares', (await read()).filter((_, k) => k === 1 || k > 5), ['4032 / 4096 = 63/64 = 98.4375%', '1/8 · others 7/8', '4096 / 32768 = 1/8']);
    const drawn = () => page.evaluate(() => TRV.solids[0].faces);
    // The central 2³ is B₈, inside the Δ₈ island, so shell 7 is the last to hold overflow.
    const faces = [];
    for (const step of [27, 28, 32]) {
      await slide('#slider', step);
      faces.push(await drawn());
    }
    check('Overflow is gone after seven shells and the island stays', faces[0] > faces[1] && faces[1] === faces[2], faces.join(', '));
  } else if (i === 1) {
    for (const [tick, h, text] of [[5, 42, 'H = 42 · Fix = {42} · Dark witness'], [10, 2730, 'H = 2730 · Fix = {63} · Visible'],
      [8, 1344, 'H = 1344 · Fix = 64 states · Visible'], [15, 1386, 'H = 1386 · Fix = ∅ · UNSAT']]) {
      await pressStop('[data-tick="' + tick + '"]');
      equal('Diagonal operator ' + h, [await result(), (await state()).h], [text, h]);
    }
    equal('Verdict readouts', (await read()).slice(2), ['2197 / 4096 = 13³ / 16³ ≈ 53.638%', '1899 · 343 · 1854',
      '343 / 2197 = (7/13)³ ≈ 15.612%', '1854 / 2197 ≈ 84.388%', '2242 / 4096 = 1121/2048 ≈ 54.736%']);
    equal('The diagonal repeats one digit on every axis', audit.diagonal.map(h => {
      const d = base4(h, 6);
      return [new Set(d.slice(0, 3)).size, new Set(d.slice(3)).size].join();
    }), Array(16).fill('1,1'));
    equal('All 16 digits occur once', new Set(audit.diagonal).size, 16);
  } else if (i < 4) {
    const { sat, hits } = audit.windows[i === 2 ? 'state' : 'phase'];
    for (const k of list(8)) {
      await pressStop('[data-tick="' + k + '"]');
      const guess = sat[k] > 256 ? 'solvable' : 'UNSAT', rows = await read();
      equal('Bucket ' + k, [await result(), rows[0], rows[1], rows[3]], ['Bucket ' + k + ' · ' + sat[k] + ' solvable · ' + (512 - sat[k]) + ' UNSAT → majority decision ' + guess,
        sat[k] + ' : ' + (512 - sat[k]), list(3).map(j => Math.floor(k / 2 ** j) % 2).join(''), '[' + sat.join(', ') + ']']);
      check('Bayes hits at bucket ' + k, rows[5].startsWith(hits + ' / 4096') && rows[6].startsWith(4096 - hits + ' / 4096'), rows.slice(5, 7).join(' | '));
    }
    const strip = await page.locator('#trend').boundingBox();
    await page.locator('#trend').click({ position: { x: strip.width * 5.5 / 8, y: strip.height / 2 } });
    equal('A click on the strip selects its bucket', (await state()).n, 5);
    await settle(page);
    // Find a screen point of bucket 1 on the solid, then press it.
    const point = await page.evaluate(() => {
      const sc = TRV.solids[0], box = sc.el.getBoundingClientRect();
      for (let y = 0; y < sc.H; y += 6) for (let x = 0; x < sc.W; x += 6) {
        const at = [box.left + sc.el.clientLeft + x, box.top + sc.el.clientTop + y];
        if (sc.hitAt(x, y)?.id === 'bucket1' && !document.elementFromPoint(...at)?.closest('button, .hud-tl, .hud-tr, .hud-bl')) return at;
      }
      return null;
    });
    check('Bucket 1 is on screen', !!point);
    if (point) await page.mouse.click(...point);
    equal('A press on a bucket selects it', (await state()).n, 1);
  } else {
    for (const h of [42, 2730, 1344, 1386, 1282]) {
      await pressStop('[data-tick="' + h + '"]');
      const rows = await read(), names = ['UNSAT', 'Visible', 'Dark witness'];
      equal('Operator ' + h, [rows[0], rows[1], rows[3], rows[4], rows[5]], [h + ' = 0x' + h.toString(16).toUpperCase().padStart(3, '0'),
        '(' + Math.floor(h / 64) + ', ' + h % 64 + ')', names[verdict[h]], delta.filter(x => delta.includes(table[h][x])).length + ' / 8',
        new Set(table[h]).size + ' / 64']);
    }
    await page.fill('#code', '2730');
    await settle(page);
    equal('Typed operator', [(await state()).n, (await read())[2], ...(await read()).slice(6)], [2730, '{63}', '1 × 1 + 21 × 3', '7 · 216 / 512', '7 · 512 / 512']);
  }
}
await stopOnFailure();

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

// Drawer: modal isolation, focus wrap in both directions and Escape.
const focused = locator => locator.evaluate(node => node === document.activeElement);
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  equal(lang + ' switch keeps the card and operator', [(await state()).card, (await state()).n], [cards[4], 2730]);
  const title = lang === 'zh' ? '64 态映射 · x → H ⋆ x' : '64 state transitions · x → H ⋆ x';
  equal(lang + ' title', await page.locator('#title').textContent(), title);
  check(lang + ' result', (await result()).endsWith(lang === 'zh' ? '经典可见' : 'Visible'));
  for (const h of [1344, 42]) {
    await pressStop('[data-tick="' + h + '"]');
    const label = lang + ' H = ' + h, legend = await page.locator('#legend').textContent();
    equal(label + ' operator and title', [(await state()).n, await page.locator('#title').textContent()], [h, title]);
    check(label + ' legend describes the destination', legend.includes(lang === 'zh' ? '落在 Δ₈ 之外' : 'Lands outside Δ₈') &&
      !legend.includes('Leaves Δ₈') && !legend.includes('64 arrows'), legend);
    const canvas = stage.locator('canvas:visible'), caption = await page.locator('#caption').textContent();
    equal(label + ' visible canvas label references', await canvas.getAttribute('aria-labelledby'), 'title caption');
    check(label + ' visible canvas is named by the title and caption',
      await canvas.and(page.getByRole('img', { name: title + ' ' + caption, exact: true })).isVisible());
  }
  await pressStop('[data-tick="2730"]');
  await page.click('#infoBtn');
  const drawer = page.locator('#drawer'), close = page.locator('#close'), last = drawer.locator('footer a:visible').last();
  check(lang + ' drawer focuses Close and makes the background inert', await page.evaluate(() => {
    const app = document.getElementById('app');
    return !document.getElementById('drawer').hidden && app.inert && app.getAttribute('aria-hidden') === 'true';
  }) && await focused(close));
  check(lang + ' sheet is centered', await drawer.locator('.sheet').evaluate(sheet => {
    const r = sheet.getBoundingClientRect();
    return r.width > 0 && r.width <= 762 && Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4;
  }));
  await page.keyboard.press('Shift+Tab');
  check(lang + ' Shift+Tab wraps to the last visible link', await focused(last));
  await page.keyboard.press('Tab');
  check(lang + ' Tab wraps to Close', await focused(close));
  check(lang + ' disclaimer', (await drawer.locator('.lede').innerText()).includes(lang === 'zh' ? '不是证明' : 'not a proof'));
  if (lang === 'en') equal('Drawer switches to English', await cjkLeftovers(page), []);
  equal(lang + ' evidence kinds', await drawer.locator('.lean .ok').allTextContents(), ['NUM', 'MODEL', 'ARGUED', 'OPEN']);
  const numbers = await drawer.locator('.lean.num').innerText();
  check(lang + ' NUM box repeats the counts', ['8 · 32 · 64 · 64 · 125', '1899 + 343 + 1854 = 4096', '2301 · 2795'].every(s => numbers.includes(s)), numbers);
  for (const [kind, token] of Object.entries(evidence)) {
    const expected = 'rgb(' + tokens[token].slice(1).match(/../g).map(hex => parseInt(hex, 16)).join(', ') + ')';
    equal(lang + ' evidence color ' + kind, await drawer.locator('.lean.' + kind + ' .ok').evaluate(el => getComputedStyle(el).color), expected);
  }
  equal(lang + ' theory targets', await drawer.locator('footer a:visible').evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))),
    [section(lang), ledger(lang)]);
  await page.keyboard.press('Escape');
  check(lang + ' Escape closes the drawer, restores the app and refocuses the opener', await page.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.getElementById('infoBtn');
  }));
}
await stopOnFailure();

// == layout
// Labels, HUD bands and ring in one frame.
async function inspect(p, name) {
  await settle(p);
  const m = await p.evaluate(() => {
    const rect = selector => document.querySelector(selector).getBoundingClientRect();
    const box = rect('#stage'), top = rect('.hud-tl').bottom, bottom = rect('.hud-bl').top, ring = rect('#stageHandle');
    const hit = (u, v) => Math.min(u.right, v.right) > Math.max(u.left, v.left) && Math.min(u.bottom, v.bottom) > Math.max(u.top, v.top);
    const drawn = ring.width > 0;
    const pills = [...document.querySelectorAll('#stage .tag')].filter(t => !t.hidden && t.getClientRects().length)
      .map(t => [t.textContent, t.getBoundingClientRect()]);
    const blocks = ['.hud-tl', '.hud-tr', '.hud-bl'].map(s => [s, rect(s)]).concat(drawn ? [['ring', ring]] : []);
    return {
      count: pills.length,
      clipped: pills.filter(([, r]) => r.left < box.left + 1 || r.right > box.right - 1 || r.top < top - 0.5 || r.bottom > bottom + 0.5).map(x => x[0]),
      clashes: pills.flatMap(([text, r], k) => [...blocks, ...pills.slice(k + 1)].filter(([, o]) => hit(r, o)).map(([o]) => text + ' × ' + o)),
      ring: !drawn || (ring.top >= top && ring.bottom <= bottom && ring.left >= box.left && ring.right <= box.right),
    };
  });
  equal(name + ' labels are whole and clear of the HUD, the ring and each other', [m.clipped, m.clashes], [[], []]);
  check(name + ' keeps its labels and the ring in the free band', m.count === 2 && m.ring, JSON.stringify(m));
  equal(name + ' no sideways scrolling', await overflowX(p), 0);
}
for (const [i, card] of cards.entries()) {
  for (const lang of ['zh', 'en']) {
    const name = lang + ' Scene ' + (i + 1);
    await T.goto(book, id, '?lang=' + lang + '&preset=' + card);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [[1440, 900], [1081, 500], [740, 500], [390, 844], [334, 500]]) {
      await page.setViewportSize({ width, height });
      for (const key of ['Home', 'End']) {
        await handle.press(key);
        await inspect(page, name + ' ' + width + '×' + height + ' ' + key);
      }
      if (lang === 'en') equal(name + ' English view at ' + width, await cjkLeftovers(page), []);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    const still = await openStill(T, book, id, card, lang);
    equal(name + ' declared still', (await state(still)).n, stills[i]);
    if (lang === 'en') equal(name + ' still readout', (await read(still))[0], keys[i]);
    if (i === 2 || i === 3) {
      const sat = audit.windows[i === 2 ? 'state' : 'phase'].sat[stills[i]];
      const decision = sat > 256 ? (lang === 'zh' ? '有解' : 'solvable') : 'UNSAT';
      equal(name + ' majority decision', [(await result(still)).split(' → ').at(-1), await still.locator('#readouts dt').nth(2).textContent()],
        lang === 'zh' ? ['多数票判别 ' + decision, '多数票判别'] : ['majority decision ' + decision, 'Majority decision']);
    }
    await still.context().close();
    const figure = await T.open(book, id, '?lang=' + lang + '&embed=figure&preset=' + card,
      { viewport: { width: 334, height: 500 }, reducedMotion: 'reduce' });
    await inspect(figure, name + ' narrow figure');
    await figure.setViewportSize({ width: 740, height: 500 });
    await inspect(figure, name + ' book figure');
    check(name + ' figure shows the stage without panels or scrolling', await figure.evaluate(() =>
      TRV.figure && !document.querySelector('.side').offsetWidth && !document.querySelector('.deck').offsetWidth &&
      document.body.scrollHeight <= innerHeight + 1));
    await figure.context().close();
  }
}
const plain = await T.open(book, id, '?embed=figure&lang=en', { viewport: { width: 740, height: 500 }, reducedMotion: 'reduce' });
await settle(plain);
equal('embed=figure alone opens the first card as a cited figure', await plain.evaluate(() => {
  const query = new URL(location.href).searchParams;
  return [query.get('embed'), query.get('preset'), PROJ_DEBUG.state.card, TRV.figure];
}), ['1', cards[0], cards[0], true]);
await plain.context().close();
await stopOnFailure();

// == gates
// stageFirstChecks visits every card but measures the lit solid on one, so
// the other four get their own solid check.
await T.goto(book, id, '?lang=zh');
for (const preset of cards.slice(1)) await solidChecks(T, book, id, page, { preset, rest: false });
// == stage
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
// == end
check('No console, page, request or HTTP errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
