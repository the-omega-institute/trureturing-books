import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, solidChecks, openStill, overflowX, cjkLeftovers,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'dark-matter-dark-energy-4096-cosmic-budget-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'two-cut-4096-to-6656-cosmic-triad',
  'topological-32-wormhole-dark-loops-and-lensing',
  'non-radiative-dark-halo-flat-rotation-curve',
  'foveated-63k-plus-1-vacuum-catastrophe-cancellation',
  'void-refresh-surplus-and-landauer-thermal-weakening',
];
const titles = [
  ['两刀切出三份', 'Two cuts, three shares'],
  ['不发光的环让光变弯', 'Dark loops bend light'],
  ['暗晕托平转速', 'A halo flattens rotation'],
  ['只展开看得见的一格', 'Unfold one cell per layer'],
  ['废热压低空洞盈余', 'Heat drains the void surplus'],
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const stopOnFailure = async () => { if (T.results.some(r => !r.ok)) await T.finish(); };
const section = lang => '../../' + lang + '/ch38-s68-dark-matter-and-dark-energy-from-4096-projection-6656-cosmic-budget-and-void-surplus.html#sec-ch38-dark-matter-and-dark-energy-from-4096-projection-6656-cosmic-budget-and-void-surplus';
const ledger = lang => '../../' + lang + '/appendix-a-s03-verbatim-ledger.html#a227';

const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id);
check('§38.68 is registered', !!entry);
await stopOnFailure();
equal('§38.68 registry entry', [entry.code, entry.status, entry.chapter, entry.section, entry.lean, entry.presets],
  ['OMEGA//COSMIC-6656', 'live', 38, '38.68', [], cards]);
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
  '.brand .logo[data-text="OMEGA//COSMIC-6656"]', '.tagline em', '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets',
  '#stage .scan', '#stage .vig', '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br',
  '#stage .hud-tl', '#stage .hud-tr', '#stage .hud-bl', '#stage > #cv', '#stage > button.handle#stageHandle', '#tour',
  '#stage ~ .strip #trend', 'aside.col.side dl.ro', 'body > div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]',
  '#prob-ch38-cosmic-6656-flrw-boltzmann-cmb-and-desi-wa-calibration.lean.open',
].filter(selector => !document.querySelector(selector))), []);
equal('The stage is a size container', await page.locator('#stage').evaluate(el => getComputedStyle(el).containerType), 'size');
equal('Status pills', await page.locator('.status .pill').allTextContents(), ['§38.68', 'A227']);
equal('Logo text', await page.locator('.logo').textContent(), 'OMEGA//COSMIC-6656');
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
// string of digits, a nonzero base-four digit acts as a cyclic shift of the
// other two, and addition compares bits, so the two share no code.
const list = n => Array.from({ length: n }, (_, i) => i);
const sum = row => row.reduce((s, v) => s + v, 0);
const base = (w, b, n) => w.toString(b).padStart(n, '0').split('').map(d => parseInt(d, b));
const plus = (u, v) => 2 * ((u >= 2) !== (v >= 2) ? 1 : 0) + (u % 2 !== v % 2 ? 1 : 0);
const times = (u, v) => u && v ? 1 + (u + v - 2) % 3 : 0;
const act = (h, x) => {
  const d = base(h, 4, 6), s = base(x, 4, 3);
  return parseInt(s.map((v, i) => plus(times(d[i], v), d[i + 3])).join(''), 4);
};
const states = list(64), codes = list(4096);
const audit = await page.evaluate(() => COSMIC_DEBUG.audit);

// Card 1.
const open = codes.filter(h => base(h, 16, 3).every(t => t !== 7 && t !== 15));
equal('First cut: 14³ + 1352 = 4096', [open.length, 14 ** 3, 4096 - open.length, audit.open, audit.defects, audit.open + audit.defects],
  [2744, 2744, 1352, 2744, 1352, 4096]);
equal('The page sorts every code the same way', await page.evaluate(() =>
  Array.from({ length: 4096 }, (_, h) => h).filter(COSMIC_DEBUG.isOpen)), open);
equal('8³ − 7³ = 169 = 13² and 1352/4096 = 169/512', [8 ** 3 - 7 ** 3, 13 ** 2, 1352 * 512 === 169 * 4096], [169, 169, true]);
const delta = states.filter(x => base(x, 4, 3).every(v => v === 0 || v === 3));
const fixed = codes.map(h => states.filter(x => act(h, x) === x));
const solvable = codes.filter(h => fixed[h].length);
const seen = solvable.filter(h => fixed[h].some(x => delta.includes(x)));
equal('Witness split of 2197 = 13³', [solvable.length, 13 ** 3, seen.length, 7 ** 3, solvable.length - seen.length], [2197, 2197, 343, 343, 1854]);
equal('The page finds the same operators', [audit.solvable, audit.seen.slice().sort((a, b) => a - b), audit.witnessCells], [solvable, seen, 2197]);
equal('H = 42 is a dark witness', [fixed[42], seen.includes(42)], [[42], false]);
equal('Budget over 6656 = 512 × 13', [audit.budget, audit.units, sum(Object.values(audit.budget))],
  [{ energy: 4459, dark: 1854, visible: 343 }, 512 * 13, 6656]);
// Cross-multiplied fractions, so nothing is rounded.
equal('Product measure without rounding', [2744 * 6656 === 4459 * 4096, 169 * 1854 * 6656 === 1854 * 512 * 2197, 169 * 343 * 6656 === 343 * 512 * 2197], [true, true, true]);
equal('Rounded shares and ratio', [4459, 1854, 343].map(v => (100 * v / 6656).toFixed(2)).concat((1854 / 343).toFixed(2)), ['66.99', '27.85', '5.15', '5.41']);
equal('Planck 2018 benchmark', audit.planck, { energy: 68.47, dark: 26.45, visible: 4.93, ratio: 5.36 });
equal('Layers of the witness cube', await page.evaluate(() => Array.from({ length: 14 }, (_, k) => COSMIC_DEBUG.placed(k))),
  list(14).map(k => {
    const visible = sum(list(k).map(z => z >= 6 ? 49 : 0));
    return { visible, dark: 169 * k - visible };
  }));

// Card 2. Each face lists its three arcs, in face order xPlus + 2 yPlus + 4 zPlus.
const faceArcs = [[2, 6, 10], [3, 6, 11], [1, 7, 10], [0, 7, 11], [2, 5, 9], [3, 5, 8], [1, 4, 9], [0, 4, 8]];
const poleArcs = [[1, 3], [0, 3], [0, 2], [1, 2], [3, 5], [2, 5], [2, 4], [3, 4], [1, 5], [0, 5], [0, 4], [1, 4]];
const on = (w, i) => Math.floor(w / 2 ** i) % 2;
const parity = (w, f) => sum(faceArcs[f].map(i => on(w, i))) % 2;
const weight = w => sum(list(12).map(i => on(w, i)));
const kernel = codes.filter(w => [1, 2, 3, 4, 5, 6].every(f => !parity(w, f)));
const gradients = [...new Set(states.map(phi => sum(poleArcs.map(([a, b], i) => on(phi, a) !== on(phi, b) ? 2 ** i : 0))))].sort((a, b) => a - b);
const loops = kernel.filter(w => !gradients.includes(w)).sort((a, b) => weight(a) - weight(b) || a - b);
equal('64 fields without visible curl: 32 gradients and 32 dark loops', [kernel.length, gradients.length, loops.length], [64, 32, 32]);
check('Every gradient lies in the kernel', gradients.every(g => kernel.includes(g)));
equal('The page has the same gradients and loops', [audit.gradients, audit.loops], [gradients, loops]);
const measured = await page.evaluate(() => COSMIC_DEBUG.audit.loops.map(w =>
  [COSMIC_DEBUG.visibleEmCurl6(w), COSMIC_DEBUG.throatCurl(w), COSMIC_DEBUG.popcnt(w), COSMIC_DEBUG.frameRate(COSMIC_DEBUG.popcnt(w))]));
equal('Zero visible curl, odd throats, load and frame rate of all 32 loops', measured,
  loops.map(w => [0, [1, 1], weight(w), { 3: 21, 5: 14, 7: 10, 9: 8 }[weight(w)]]));
check('Every dark loop has positive load and runs below 84', measured.every(([, , load, rate]) => load > 0 && rate < 84));
equal('A gauge change leaves at least 3 arcs of a loop and none of a gradient', [loops, gradients].map(set =>
  [...new Set(set.map(w => Math.min(...gradients.map(g => sum(list(12).map(i => on(w, i) !== on(g, i) ? 1 : 0))))))]), [[3], [0]]);
equal('visibleEmCurl6 separates the kernel on all 4096 fields', await page.evaluate(() =>
  Array.from({ length: 4096 }, (_, w) => w).filter(w => COSMIC_DEBUG.visibleEmCurl6(w) === 0)), kernel);
const exits = await page.evaluate(() => [84, 21, 14, 10, 8].map(rate => {
  const path = COSMIC_DEBUG.trace(rate);
  return [path.at(-1)[1], Math.min(...path.map(([x, y]) => Math.hypot(x, y)))];
}));
check('Free light stays straight, and a lower rate bends rays further inward without touching the sphere',
  Math.abs(exits[0][0] - 1.42) < 1e-9 && exits.every(([y, r], i) => r > 1.05 && (!i || y < exits[i - 1][0])), JSON.stringify(exits));

// Card 3.
const rows = await page.evaluate(() => [42, 0].map(k => [1, 2, 4, 6, 8, 20, 60, 120].map(r => COSMIC_DEBUG.speed2(k, r))));
equal('Halo curve at κ = 42', rows[0], [162, 102, 72, 62, 57, 48, 44, 43]);
equal('Keplerian fall at κ = 0 for r = 1, 6, 120', [rows[1][0], rows[1][3], rows[1][7]], [120, 20, 1]);
check('The halo adds exactly κ at every radius and keeps v² above 42', rows[0].every((v, i) => v - rows[1][i] === 42 && v >= 42));

// Card 4.
equal('Bulk and foveated counts', await page.evaluate(() => [0, 1, 2, 3, 4].map(K => [COSMIC_DEBUG.bulk(K), COSMIC_DEBUG.foveated(K)])),
  [[1, 1], [64, 64], [4096, 127], [262144, 190], [16777216, 253]]);
equal('63 × 4 + 1 = 253 and the shell XOR is 42', [63 * 4 + 1, list(6).map(i => sum(states.filter(u => u !== 42).map(u => on(u, i))) % 2 * 2 ** i).reduce((a, b) => a + b), audit.shellXor], [253, 42, 42]);
check('64⁶⁷ is the first power above 10¹²⁰', 64n ** 66n < 10n ** 120n && 64n ** 67n > 10n ** 120n && 63 * 67 + 1 === 4222);

// Card 5.
equal('Void surplus 56 → 14 → 0', [audit.surplus, [84, 42, 28].map(v => v - 28)], [[56, 14, 0], [56, 14, 0]]);
await stopOnFailure();

// == controls
const read = (p = page) => p.locator('#readouts dd').allTextContents();
const state = (p = page) => p.evaluate(() => COSMIC_DEBUG.state);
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
// Inspect the eight rays sent to the renderer. Wavefronts have constant x,
// and label leaders have only two endpoints.
async function rayOffsets() {
  return page.evaluate(() => {
    const sc = TRV.solids[0], drawLine = sc.line, offsets = [];
    sc.line = (points, style) => {
      if (points.length > 2 && points.at(-1)[0] > points[0][0]) {
        const [, y, z] = points[0];
        offsets.push(Math.max(...points.map(([, a, b]) => Math.hypot(a - y, b - z))));
      }
      return drawLine(points, style);
    };
    try { TRV.kit.flush(); } finally { sc.line = drawLine; }
    return offsets;
  });
}
const stills = [26, 5, 42, 4, 1], maxima = [26, 31, 42, 4, 2];
const keys = ['4459 / 6656 ≈ 66.99%', '2113', '43', '253', '14'];
const handle = page.locator('#stageHandle');
await page.click('[data-lang-set="en"]');
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'), () => COSMIC_DEBUG.state));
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
    equal('Shares, ratio and benchmark', (await read()).slice(1, 6), ['1854 / 6656 ≈ 27.85%', '343 / 6656 ≈ 5.15%', '1854 / 343 ≈ 5.41 : 1',
      '68.47% · 26.45% · 4.93% · 5.36 : 1', '−1.48 · +1.40 · +0.22']);
    for (const [step, split] of [[0, '4459 + 0 + 0 + 2197'], [13, '4459 + 0 + 0 + 2197'], [19, '4459 + 1014 + 0 + 1183'], [26, '4459 + 1854 + 343 + 0']]) {
      await slide('#slider', step);
      const last = (await read()).at(-1);
      equal('Units at step ' + step, [last, sum(last.split(' + ').map(Number))], [split, 6656]);
    }
  } else if (i === 1) {
    for (const [j, w] of loops.entries()) {
      await slide('#slider', j);
      const cells = await read(), load = weight(w);
      const marks = await page.evaluate(() => TRV.solids[0].marks().map(m => m.key).filter(k => k?.startsWith('arc-')));
      equal('Dark loop ' + (j + 1), [cells[0], cells[1], cells[2], cells[4], cells[6], cells[7], marks],
        [String(w), '0', '1 · 1', String(Math.floor(84 / (1 + load))), '3', '21',
        list(12).filter(k => on(w, k)).map(k => 'arc-' + k)]);
    }
    await pressStop('[data-tick="5"]');
    await pressStop('[data-kind="gauge"]');
    equal('The gradient paired with 2113 is zero', [(await read())[0], (await read())[4], (await read())[6]], ['0', '84', '0']);
    // Use a nonzero gradient so a ray drawn with the raw rate would bend.
    await pressStop('[data-tick="31"]');
    for (const [kind, w, load, rate] of [['gauge', 3447 ^ 2113, 0, 84], ['dark', 3447, 3, 21]]) {
      if (kind === 'dark') await pressStop('[data-kind="dark"]');
      const cells = await read(), title = await page.locator('#plotTitle').textContent();
      equal(kind + ' raw and gauge-invariant rates', [cells[4], cells[6], cells[7], await result()],
        [String(Math.floor(84 / (1 + weight(w)))), String(load), String(rate),
          w + ' · d₁ = 0 · ℓ_top = ' + load + ' · Δτ_top = ' + rate]);
      check(kind + ' plot tracks the active class', title.includes(kind === 'gauge' ? 'im d₀' : '[2113]') &&
        title.endsWith('Δτ_top = ' + rate), title);
      const offsets = await rayOffsets();
      check(kind + (load ? ' bends all rays' : ' keeps all rays straight'), offsets.length === 8 &&
        offsets.every(d => load ? d > 1e-6 : d < 1e-9), JSON.stringify(offsets));
    }
    for (const lang of ['zh', 'en']) {
      await page.click('[data-lang-set="' + lang + '"]');
      await settle(page);
      for (const kind of ['gauge', 'dark']) {
        await pressStop('[data-kind="' + kind + '"]');
        const label = lang + ' ' + kind, gauge = kind === 'gauge';
        equal(label + ' loop buttons', await page.locator('[data-compare="loop"] button[data-tick]').allTextContents(),
          gauge ? ['2405', '0', '2550', '1334'] : ['292', '2113', '439', '3447']);
        const note = await page.locator('#presetNote').textContent();
        equal(label + ' tour matches the preset note', await page.locator('#tour .tour-note').textContent(), note);
        const terms = gauge ? ['im d₀', '2405', '1334', lang === 'zh' ? '始终是 84' : 'stays 84']
          : ['[2113]', '292', '3447', lang === 'zh' ? '始终是 21' : 'stays 21'];
        check(label + ' note describes the active class and invariant rate', terms.every(t => note.includes(t)), note);
        if (gauge) check(label + ' note drops the dark rate', !/stays 21|始终是 21/.test(note), note);
      }
    }
  } else if (i === 2) {
    for (const [k, row] of [[0, '120, 60, 30, 20, 15, 6, 2, 1'], [42, '162, 102, 72, 62, 57, 48, 44, 43']]) {
      await pressStop('[data-tick="' + k + '"]');
      equal('Rotation curve at κ = ' + k, (await read()).slice(2, 4), [row, '120 → 20 → 1']);
    }
  } else if (i === 3) {
    for (const [K, near] of [1, 64, 127, 190, 253].entries()) {
      await pressStop('[data-tick="' + K + '"]');
      const cells = await read();
      equal('Depth ' + K, [cells[0], cells[1], cells[3], cells[4]], [String(near), String(64 ** K), '[1, 64, 127, 190, 253]', '42']);
    }
  } else {
    for (const [load, [rate, extra]] of [[84, 56], [42, 14], [28, 0]].entries()) {
      await pressStop('[data-tick="' + load + '"]');
      equal('Heat load ' + load, (await read()).slice(0, 4), [extra, rate, 28, '56 → 14 → 0'].map(String));
    }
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
  equal(lang + ' switch keeps the card and load', [(await state()).card, (await state()).n], [cards[4], 2]);
  equal(lang + ' title', await page.locator('#title').textContent(), lang === 'zh' ? '空洞盈余 · 56 → 14 → 0' : 'Void surplus · 56 → 14 → 0');
  equal(lang + ' result', await result(), 'ℓ = 2 · Δτ = 28 · 28 − 28 = 0');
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
  check(lang + ' NUM box repeats the counts', ['14³ + 1352 = 4096', '4459 + 1854 + 343 = 6656', '32 + 32', '63 × 4 + 1 = 253', '56 → 14 → 0'].every(s => numbers.includes(s)), numbers);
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
  return [query.get('embed'), query.get('preset'), COSMIC_DEBUG.state.card, TRV.figure];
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
