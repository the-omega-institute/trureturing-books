import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, solidChecks, cjkLeftovers, overflowX,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'pnp-closed-geometric-landscape-sheaf-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'affine-125-flatness-vs-chair7-hull-illusion',
  'quadrant1-and-2-holonomy-and-2sat-geodesic-loops',
  'quadrant3-acyclic-tree-stokes-collar-contraction',
  'quadrant4-equatorial-s1-sheaf-cohomology-and-42-section',
  'two-by-two-phase-diagram-and-observer-window-time',
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const stopEarly = async () => { if (T.results.some(r => !r.ok)) await T.finish(); };

const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id);
check('§38.64 is registered', !!entry);
await stopEarly();
equal('§38.64 live lab', [entry.code, entry.status, entry.chapter, entry.section, entry.presets],
  ['OMEGA//PNP-GEOM-SHEAF', 'live', 38, '38.64', cards]);
const ledger = lang => '../' + lang + '/appendix-a-s03-verbatim-ledger.html#a223';
const section = lang => '../' + lang + '/ch38-s64-complete-geometric-landscape-of-p-vs-np-in-closed-4096-and-minimal-arc-sheaf-cohomology.html#sec-ch38-complete-geometric-landscape-of-p-vs-np-in-closed-4096-and-minimal-arc-sheaf-cohomology';
equal('Both editions link to §38.64 then A223', entry.theory, [
  { label: '§38.64', label_en: '§38.64', href: section('zh'), href_en: section('en') },
  { label: 'A223', label_en: 'A223', href: ledger('zh'), href_en: ledger('en') },
]);

await T.goto(book, id, '?lang=en');
await settle(page);
equal('Shared screen tokens and local aliases are untouched', await page.evaluate(screen => {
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
  // Ledger fragments can look like hex colors. The drawer checks verify the links separately.
  const code = file === 'index.html' ? source.replace(/\bhref\s*=\s*(?:"[^"]*"|'[^']*')/gi, '') : source;
  equal(file + ' uses shared colors only', code.match(/#[\da-f]{3,8}\b|--tr-[\w-]+\s*:|\b(?:rgba?|hsla?)\(/gi) || [], []);
}
const css = readFileSync(new URL('../' + id + '/style.css', import.meta.url), 'utf8');
check('Stage is a size container, the ring has a stage halo and text composites on its own layer',
  /#stage\s*\{\s*container-type:\s*size;/.test(css) && /var\(--stage-bg\)/.test(css) && /will-change:\s*opacity/.test(css));
equal('The app shell has exactly five blocks', await page.evaluate(() =>
  [...document.getElementById('app').children].map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.'))),
['header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail']);
const missing = await page.evaluate(() => [
  'div.app.lab#app', '.brand .logo[data-text="OMEGA//PNP-GEOM-SHEAF"] b', '.tagline em', '.status .pill.hot', '.status .pill:not(.hot)',
  '.langs [data-lang-set="zh"]', '.langs [data-lang-set="en"]', 'aside.col.deck#rail #presets', 'aside.col.deck #presetNote',
  'main.center > #stage + #tour + .strip', '#stage > canvas#cv', '#stage .scan', '#stage .vig', '#stage .hud-tl', '#stage .hud-tr',
  '#stage .hud-bl', '#stage > #stageHandle.handle', '.strip canvas#trend', 'aside.col.side dl.ro', 'aside.col.side #evidence > #infoBtn',
  'footer.rail .transport', 'footer.rail .clock input#tick', 'footer.rail .keys',
  'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]',
].filter(selector => !document.querySelector(selector)));
equal('Canonical lab shell', missing, []);
equal('Four stage corners', await page.locator('#stage > .bracket').count(), 4);
equal('Status pills', await page.locator('.status .pill').allTextContents(), ['§38.64', 'A223']);
check('Every sidebar evidence box is visible, OPEN carries the problem id', await page.locator('#evidence > .lean').evaluateAll(boxes =>
  boxes.length === 4 && boxes.map(b => b.className).join() === 'lean num,lean model,lean argued,lean open' &&
  boxes[3].id === 'prob-ch38-nonflattenable-chair7-sheaf-cohomology-pnp' &&
  boxes.every(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility === 'visible')));
check('Sidebar and theory sheet share all four evidence boxes without duplicate IDs', await page.evaluate(() => {
  const boxes = [...document.querySelectorAll('#evidence > .lean')];
  const copies = [...document.querySelectorAll('#drawer .drawer-evidence > .lean')];
  return copies.length === 4 && !document.querySelector('.drawer-evidence [id]') &&
    boxes.every((el, i) => el.className === copies[i].className && el.textContent === copies[i].textContent);
}));
equal('No theorem evidence', await page.locator('[data-lean-gid], .okmark, .lean:not(.num,.model,.argued,.open)').count(), 0);
equal('Preset identities and translations', await page.locator('.preset').evaluateAll(nodes =>
  nodes.map(b => [b.dataset.preset, b.querySelector('.zh').textContent, b.querySelector('.en').textContent])),
cards.map(k => [k, entry.preset_titles[k].zh, entry.preset_titles[k].en]));

// The open drawer is a modal: focus, centering, inert background, Tab wrap and Escape.
async function modalChecks(p, lang) {
  const drawer = p.locator('#drawer');
  const focused = el => el.evaluate(node => node === document.activeElement);
  const close = drawer.locator('#close');
  await p.click('#infoBtn');
  check(lang + ' drawer opens, focuses Close and makes the background inert', await p.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden === false && app.inert === true && app.getAttribute('aria-hidden') === 'true';
  }) && await focused(close));
  check(lang + ' theory sheet is centered and at most 760px wide', await drawer.locator('.sheet').evaluate(sheet => {
    const r = sheet.getBoundingClientRect();
    return r.width > 0 && r.width <= 762 && Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4;
  }));
  check(lang + ' drawer says it is not a proof', (await drawer.locator('.lede').innerText()).includes(lang === 'zh' ? '不是证明' : 'not a proof'));
  await p.keyboard.press('Shift+Tab');
  check(lang + ' Shift+Tab wraps to the last visible link', await focused(drawer.locator('footer a:visible').last()));
  await p.keyboard.press('Tab');
  check(lang + ' Tab wraps from the last link to Close', await focused(close));
  await p.keyboard.press('Tab');
  check(lang + ' Tab moves forward inside the drawer', await drawer.evaluate(d => d.contains(document.activeElement)));
  equal(lang + ' theory targets', await drawer.locator('footer a:visible').evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))),
    ['../' + section(lang), '../' + ledger(lang)]);
  for (const [kind, token] of Object.entries(evidence)) {
    const actual = await drawer.locator('.lean.' + kind + ' .ok').evaluate(el => getComputedStyle(el).color);
    const expected = 'rgb(' + tokens[token].slice(1).match(/../g).map(h => parseInt(h, 16)).join(', ') + ')';
    equal(lang + ' evidence color ' + kind, actual, expected);
  }
  if (lang === 'en') equal('Drawer switches to English', await cjkLeftovers(p), []);
  await p.keyboard.press('Escape');
  check(lang + ' Escape closes the drawer, restores the app and refocuses the opener', await p.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden === true && app.inert === false &&
      !app.hasAttribute('aria-hidden') && document.activeElement === document.getElementById('infoBtn');
  }));
}
await modalChecks(page, 'en');
await stopEarly();

// Independent arithmetic. A nonzero base-4 digit of a acts on a digit of x by a cyclic shift
// of the three nonzero values, which is multiplication in 𝔽₄ without a table.
const list = k => Array.from({ length: k }, (_, i) => i);
const act = (h, x) => {
  const a = Math.floor(h / 64);
  let y = 0;
  for (const place of [1, 4, 16]) {
    const m = Math.floor(a / place) % 4, v = Math.floor(x / place) % 4;
    if (m && v) y += place * (1 + (m + v - 2) % 3);
  }
  return y ^ (h % 64);
};
const tables = list(4096).map(h => list(64).map(x => act(h, x)));
const codeOf = new Map(tables.map((row, h) => [String(row), h]));
const affineClosed = set => set.every(x => set.every(y => set.every(z => set.includes(x ^ y ^ z))));
const flats = list(4096).filter(h => tables[h].every(y => tables[h][y] === y));
const imageOf = h => [...new Set(tables[h])].sort((a, b) => a - b);
const audit = await page.evaluate(() => PNPGEOM_DEBUG.audit);
equal('125 idempotents, every image closed under x ⊕ y ⊕ x₀', [flats.length, flats.filter(h => affineClosed(imageOf(h))).length,
  audit.flats.length, audit.flatClosed], [125, 125, 125, 125]);
equal('Page flats and images match brute force', [new Set(audit.flats), audit.images],
  [new Set(flats), audit.flats.map(imageOf)]);
const meet = imageOf(1066).filter(x => imageOf(1130).includes(x));
equal('im(1066) ∩ im(1130) stays flat', [meet, affineClosed(meet), audit.meet], [[10, 26, 42, 58], true, [10, 26, 42, 58]]);
const chair = list(64).filter(x => !(x & 1 && x & 2 && x & 4));
const span = new Set();
for (const x of chair) for (const y of chair) for (const z of chair) span.add(x ^ y ^ z);
const spanMask = [...span].reduce((m, x) => m | (1n << BigInt(x)), 0n);
equal('Chair7 keeps 56 states, is not closed, and one affine step spans all 64',
  [chair.length, affineClosed(chair), span.size, '0x' + spanMask.toString(16).toUpperCase()],
  [56, false, 64, '0xFFFFFFFFFFFFFFFF']);
equal('Page Chair7 and hull', [audit.chair.length, audit.punctured, audit.hull.length, audit.hullMask],
  [56, list(64).filter(x => (x & 7) === 7), 64, '0xFFFFFFFFFFFFFFFF']);

// Holonomy as composition of tables: the loop word w₀ w₁ … acts as w₀ ∘ w₁ ∘ ….
const loopCode = word => codeOf.get(String(word.reduceRight((acc, h) => acc.map(x => tables[h][x]), list(64))));
const fixedOf = h => list(64).filter(x => tables[h][x] === x);
equal('Quadrant I holonomies 2730 fixing {63} and 1386 fixing ∅',
  [loopCode([2730, 1344, 4053, 2730]), fixedOf(2730), loopCode([2730, 4053, 1386]), fixedOf(1386)], [2730, [63], 1386, []]);
equal('Page holonomies', audit.holonomies, { loopA: [2730, [63]], loopB: [1386, []] });
const prefix = await page.evaluate(() => [0, 1, 2, 3, 4, 5, 6].map(k => PNPGEOM_DEBUG.holonomy([2730, 1344, 4053, 2730], k)));
equal('Every prefix of the 2730 loop', prefix, list(7).map(k => loopCode(list(k).map(i => [2730, 1344, 4053, 2730][i % 4])) ?? 1344));
// Quadrant II: brute force the parity cycles and follow implications b → ¬b′.
const sat = edges => list(64).filter(x => edges.every(([i, j]) => ((x >> i) & 1) !== ((x >> j) & 1)));
const even = sat([[0, 1], [1, 2], [2, 3], [3, 0]]), odd = sat([[0, 1], [1, 2], [2, 0]]);
equal('2-SAT: C₄ gives 8 sections with 42 and 21, C₃ gives none',
  [even.length, even.includes(42), even.includes(21), odd.length], [8, true, true, 0]);
equal('Page 2-SAT sections', audit.sat, { even, odd });
equal('C₃ implications form one 6-cycle through b₀ and ¬b₀, C₄ a 4-cycle without ¬b₀',
  [audit.walks.odd, audit.walks.even.slice(0, 5)], [[0, 3, 4, 1, 2, 5, 0], [0, 3, 4, 7, 0]]);

// Quadrant III: the acyclic path counted directly and by an independent transfer recursion.
const bitsOf = (x, T) => T.map(t => (x >> t) & 1).join('');
const treeCharts = [[0, 1, 2], [1, 2, 3], [2, 3, 4], [3, 4, 5]], treeHoles = ['111', '010', '101', '000'];
const bulk = list(64).filter(x => treeCharts.every((T, i) => bitsOf(x, T) !== treeHoles[i]));
// Collar state s = b_{k+1} + 2·b_{k+2}: count prefixes b₀ … b_{k+2} that avoid every hole so far.
const messages = list(4).map(k => list(4).map(s => list(2 ** (k + 1)).filter(lo => {
  const x = lo | (s << (k + 1));
  return treeCharts.slice(0, k + 1).every((T, i) => bitsOf(x, T) !== treeHoles[i]);
}).length));
equal('Collar messages and contraction 41 = bulk count', [messages, messages[3].reduce((a, b) => a + b), bulk.length],
  [[[2, 2, 2, 1], [4, 1, 4, 3], [5, 7, 4, 7], [7, 11, 12, 11]], 41, 41]);
equal('Page collar contraction', [audit.messages, audit.contracted, audit.bulk], [messages, 41, 41]);

// Quadrant IV: four charts around S¹, each removing an antipodal pair of corners.
const ringCharts = [[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]];
const ringHoles = [['000', '111'], ['010', '101'], ['110', '001'], ['010', '101']];
const okIn = (x, i) => !ringHoles[i].includes(bitsOf(x, ringCharts[i]));
const local = ringCharts.map((_, i) => list(64).filter(x => okIn(x, i)));
const overlap = list(4).map(i => local[i].filter(x => okIn(x, (i + 1) % 4)));
const shared = list(4).map(i => ringCharts[i].filter(t => ringCharts[(i + 1) % 4].includes(t)));
const cover = overlap.map((xs, i) => new Set(xs.map(x => bitsOf(x, shared[i]))).size === 4 ? 0xF : 0);
const cutCounts = list(4).map(c => list(64).filter(x => list(4).every(i => i === c || okIn(x, i))).length);
const closedCount = list(64).filter(x => list(4).every(i => okIn(x, i))).length;
const throat = [[[0, 1, 4], '100'], [[0, 1, 4], '101'], [[0, 1, 4], '011'], [[0, 1, 5], '010'], [[3, 4, 5], '001']];
const throatSet = list(64).filter(x => [0, 1, 2].every(i => okIn(x, i)) && throat.every(([T, p]) => bitsOf(x, T) !== p));
const throatMask = throatSet.reduce((m, x) => m | (1n << BigInt(x)), 0n);
equal('S¹ charts 48, overlaps 32, collars 0xF, cuts 16, closed 0, throat 1 << 42',
  [local.map(l => l.length), overlap.map(l => l.length), cover, cutCounts, closedCount, throatMask === 1n << 42n, 3 * 2 + throat.length],
  [[48, 48, 48, 48], [32, 32, 32, 32], [0xF, 0xF, 0xF, 0xF], [16, 16, 16, 16], 0, true, 11]);
equal('Page S¹ sheaf', [audit.local, audit.overlaps, audit.collarCover, audit.sectionCounts, audit.throatSections, audit.throatMask, audit.cavities],
  [[48, 48, 48, 48], [32, 32, 32, 32], [15, 15, 15, 15], [0, 16, 16, 16, 16, 1], [42], '0x' + (1n << 42n).toString(16).toUpperCase(), 11]);
await stopEarly();

// Interaction: every card plays, the ring, slider, rail and keyboard stay in step.
const state = (p = page) => p.evaluate(() => PNPGEOM_DEBUG.state);
const read = (p = page) => p.locator('#readouts dd').allTextContents();
async function slide(sel, value, p = page) {
  await p.locator(sel).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value);
  await settle(p);
}
async function press(sel, p = page) {
  await p.locator('#stops ' + sel + ':visible').click();
  await settle(p);
}
const maxima = [124, 6, 3, 5, 15], stills = [audit.flats.indexOf(1034), 4, 3, 5, 3];
const keys = ['1034 · 4 / 64 · x ⊕ y ⊕ x₀ ✓', '2730 ⋆ 1344 ⋆ 4053 ⋆ 2730 = 2730', 'Σ = 41 · P = 41/64', 'w* = 42 · 1 << 42', 'W = 4 · ticks [1, 1, 1, 4]'];
const handle = page.locator('#stageHandle');
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'), () => PNPGEOM_DEBUG.state));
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
  await slide('#slider', stills[i]);
  equal(scene + ' slider, rail and ring agree',
    [Number(await page.inputValue('#tick')), (await state()).n, Number(await handle.getAttribute('aria-valuenow'))], Array(3).fill(stills[i]));
  if (i === 0) {
    await press('[data-mode="flat"]');
    equal('Flat 1034 reading', (await read())[0], keys[0]);
    await press('[data-mode="meet"]');
    equal('Meet reading', (await read())[0], '{10, 26, 42, 58}');
    await press('[data-mode="chair"]');
    equal('Chair7 reading and cavity rings', [(await read())[0], (await page.evaluate(() =>
      TRV.solids[0].marks().filter(m => m.key?.startsWith('hole-')).length))], ['56 / 64', 8]);
    await press('[data-mode="hull"]');
    equal('Hull reading', (await read())[0], '64 / 64 · 0xFFFFFFFFFFFFFFFF');
    await press('[data-mode="flat"]');
  } else if (i === 1) {
    equal('Loop 2730 reading', [(await read())[0], (await read())[1]], [keys[1], '{63}']);
    await press('[data-mode="loopB"]');
    await slide('#slider', 3);
    equal('Loop 1386 reading', [(await read())[0], (await read())[1]], ['2730 ⋆ 4053 ⋆ 1386 = 1386', '{}']);
    await press('[data-mode="even"]');
    equal('Even cycle readings', (await read()).slice(1, 3), ['8 / 64', '1 · 1']);
    await press('[data-mode="odd"]');
    await slide('#slider', 6);
    equal('Odd cycle closes through ¬b₀', [(await read())[0], (await read())[1], (await read())[4]],
      ['b₀ → ¬b₁ → b₂ → ¬b₀ → b₁ → ¬b₂ → b₀', '0 / 64', '1']);
    await press('[data-mode="loopA"]');
    await slide('#slider', 4);
  } else if (i === 2) {
    const shown = [];
    for (const k of [0, 1, 2, 3]) {
      await press('[data-tick="' + k + '"]');
      shown.push((await read())[0]);
    }
    equal('Collar messages step by step', shown, ['m₀ = [2, 2, 2, 1]', 'm₁ = [4, 1, 4, 3]', 'm₂ = [5, 7, 4, 7]', keys[2]]);
  } else if (i === 3) {
    const shown = [];
    for (const k of [0, 1, 2, 3, 4, 5]) {
      await press('[data-tick="' + k + '"]');
      shown.push((await read())[0]);
    }
    equal('Closed, cut and throat readings', shown, ['0 / 64 · H¹(C₄) ≠ 0', ...Array(4).fill('16 / 64 · H¹ = 0'), keys[3]]);
    equal('Static S¹ rows', (await read()).slice(1, 5), ['[48, 48, 48, 48]', '[32, 32, 32, 32]', '[0xF, 0xF, 0xF, 0xF]', '[16, 16, 16, 16]']);
  } else {
    const shown = [];
    for (const k of [0, 3, 7, 15]) {
      await press('[data-tick="' + k + '"]');
      shown.push((await read())[0]);
    }
    equal('Ticks ⌈sheets / W⌉ for W = 1, 4, 8, 16', shown,
      [1, 4, 8, 16].map(w => 'W = ' + w + ' · ticks [' + [1, 1, 4, 16].map(s => Math.ceil(s / w)).join(', ') + ']'));
    await press('[data-tick="3"]');
  }
  equal(scene + ' key readout at the declared still', (await read())[0], keys[i]);
}
await stopEarly();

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

// Bilingual toggle keeps the selection and leaves no stray language.
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  equal(lang + ' switch keeps the selection', (await state()).n, 3);
  const text = await page.locator('#result').textContent();
  check(lang + ' readout localizes', text.includes(lang === 'zh' ? '节拍' : 'ticks'), text);
  if (lang === 'en') equal('English page has no Chinese left', await cjkLeftovers(page), []);
  await modalChecks(page, lang);
}

async function checkClearance(figure, name, mode, tick) {
  const report = await figure.evaluate(() => {
    const ring = document.querySelector('#stageHandle').getBoundingClientRect();
    const tags = [...document.querySelectorAll('#stage .tags .tag')].filter(tag =>
      tag.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
    const hits = tags.filter(tag => {
      const r = tag.getBoundingClientRect();
      return r.left < ring.right && r.right > ring.left && r.top < ring.bottom && r.bottom > ring.top;
    }).map(tag => tag.textContent);
    const { mode, n } = PNPGEOM_DEBUG.state;
    return { mode, n, handle: ring.width > 0 && ring.height > 0, tags: tags.length, hits };
  });
  check(name + ' tags clear the handle', report.mode === mode && report.n === tick &&
    report.handle && report.tags > 0 && !report.hits.length, JSON.stringify(report));
}

// Check the actual book frame, including every projected handle position on cards 2 and 5.
for (const [i, card] of cards.entries()) for (const lang of (i === 1 || i === 4 ? ['en', 'zh'] : ['en'])) {
  const figure = await T.open(book, id, '?lang=' + lang + '&embed=figure&preset=' + card, { viewport: { width: 334, height: 500 }, reducedMotion: 'reduce' });
  await figure.evaluate(() => document.fonts.ready);
  await settle(figure);
  equal(lang + ' figure ' + (i + 1) + ' opens on its card at the still',
    [await figure.evaluate(() => TRV.lang()), (await state(figure)).card, (await state(figure)).n], [lang, card, stills[i]]);
  for (const [width, height] of [[334, 500], [740, 500]]) {
    await figure.setViewportSize({ width, height });
    await settle(figure);
    const name = lang + ' figure ' + (i + 1) + ' ' + width + '×' + height;
    equal(name + ' has no horizontal overflow', await overflowX(figure), 0);
    check(name + ' ring sits on the amber mark inside the stage', await figure.evaluate(() => {
      const mark = TRV.solids[0].marks().find(m => m.key === 'active');
      const ring = document.getElementById('stageHandle').getBoundingClientRect(), st = document.getElementById('stage').getBoundingClientRect();
      return !!mark && Math.hypot((ring.left + ring.right) / 2 - mark.x, (ring.top + ring.bottom) / 2 - mark.y) < 1 &&
        ring.left >= st.left && ring.right <= st.right && ring.top >= st.top && ring.bottom <= st.bottom;
    }));
    if (i === 1) {
      for (const mode of ['loopA', 'loopB', 'even', 'odd']) {
        await press('[data-mode="' + mode + '"]', figure);
        for (const k of list(7)) {
          await slide('#slider', k, figure);
          await checkClearance(figure, name + ' ' + mode + ' k=' + k, mode, k);
        }
      }
      await press('[data-mode="loopA"]', figure);
      await slide('#slider', stills[i], figure);
    } else if (i === 4) {
      for (const k of [0, 3, 7, 15]) {
        await press('[data-tick="' + k + '"]', figure);
        await checkClearance(figure, name + ' W=' + (k + 1), null, k);
      }
      await press('[data-tick="3"]', figure);
    }
  }
  if (lang === 'en') equal('Figure ' + (i + 1) + ' English only', await cjkLeftovers(figure), []);
  await figure.context().close();
}

await page.setViewportSize({ width: 1440, height: 900 });
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
for (const card of cards.slice(1)) {
  const p = await T.open(book, id, '?lang=zh&preset=' + card, { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await settle(p);
  await solidChecks(T, book, id, p, { preset: card, rest: false });
  await p.context().close();
}
check('No console, page, request or HTTP errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
