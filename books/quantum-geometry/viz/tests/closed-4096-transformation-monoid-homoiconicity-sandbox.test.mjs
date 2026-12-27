import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, openStill, overflowX, cjkLeftovers,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'closed-4096-transformation-monoid-homoiconicity-sandbox';
const cards = [
  'h2-star-h1-closed-composition-and-role-swap',
  'two-probe-0-and-21-zero-ghost-faithfulness',
  'eval-equals-compose-homoiconic-data-atoms',
  'four-tier-rank-pyramid-1728-1728-576-64',
  'rotor-2730-absorber-42-and-groupoid-arrows',
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id);
equal('§38.58 registered as a live prose lab',
  [entry.code, entry.status, entry.chapter, entry.section, entry.chapters, entry.lean, entry.presets],
  ['OMEGA//CLOSED-4096-STAR', 'live', 38, '38.58', ['ch38-s58-closed-4096-transformation-monoid-and-data-operation-homoiconicity'], [], cards]);
equal('Theory references in both editions', entry.theory.map(ref => [ref.label, ref.label_en]),
  [['§38.58', '§38.58'], ['A217', 'A217']]);
await T.goto(book, id, '?lang=en');
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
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

// Independent oracle. The three nonzero digits are successive powers of
// the primitive element. Use base-four strings instead of the page's lanes.
const words = Array.from({ length: 64 }, (_, x) => x);
const digits = x => [...x.toString(4).padStart(3, '0')].map(Number);
const mul = (a, b) => a && b ? 1 + (a + b - 2) % 3 : 0;
const products = words.flatMap(a => words.map(b => {
  const u = digits(a);
  return digits(b).reduce((v, q, i) => v * 4 + mul(u[i], q), 0);
}));
const expected = (h, x) => products[h - h % 64 + x] ^ (h % 64);
const audit = await page.evaluate(() => CLOSED_4096_DEBUG.audit);
equal('Two probes, identity, absorbers, all atoms and rank census', audit.counts, {
  ranks: [64, 576, 1728, 1728], recovered: 4096, ghosts: 0, evaluations: 262144,
  leftZeros: 262144, identities: 4096, absorbed: 4096,
});
equal('Order three, unique fixed point and diagonals', [audit.powers, audit.orbit, audit.fixed, audit.diagonal],
  [[2730, 4053, 1344], [0, 42, 21, 0], [63], words.map(x => x * 65)]);
const witnesses = [2730, 1282, 104, 42];
equal('Four image sets', audit.images, witnesses.map(h => [...new Set(words.map(x => expected(h, x)))]));
equal('Image volumes', audit.images.map(row => row.length), [64, 16, 4, 1]);
const witnessesActual = await page.evaluate(() => {
  const { star, composeArrows: chain, probe } = CLOSED_4096_DEBUG;
  return [star(2730, 42), star(42, 2730), star(2730, 2730), star(2730, 4053),
    star(1282, 1282), star(104, 104), star(42, 42), star(1282, 104),
    chain(2730, 2730), chain(4074, 2709), chain(2709, 4074), probe(2730), probe(1344)];
});
equal('Noncommuting pair, idempotents, disjoint supports, groupoid and reconstruction', witnessesActual,
  [21, 42, 4053, 1344, 1282, 104, 42, 42, 2730, 4053, null,
    { b: 42, unit: 0, a: 42, recovered: 2730 }, { b: 0, unit: 21, a: 21, recovered: 1344 }]);
if (T.results.some(r => !r.ok)) await T.finish();

// Compare every page action to the oracle, then reuse those verified
// transition rows to check all 2^30 inputs without a billion DOM calls.
const exhaustive = await page.evaluate(table => {
  const { star, apply, probe, rank, composeArrows } = CLOSED_4096_DEBUG;
  const actions = new Uint8Array(4096 * 64), ranks = new Uint8Array(4096);
  const signs = new Set();
  let units = 0;
  for (let h = 0; h < 4096; h++) {
    const image = new Set();
    let unit = true;
    for (let x = 0; x < 64; x++) {
      const y = table[h - h % 64 + x] ^ h % 64;
      if (apply(h, x) !== y || star(h, x) !== y || star(x, h) !== x) return ['atom', h, x];
      actions[64 * h + x] = y;
      image.add(y);
      unit &&= x === y;
    }
    if (unit) units++;
    ranks[h] = Math.log(image.size) / Math.log(4);
    if (rank(h) !== ranks[h]) return ['rank', h];
    const p = probe(h);
    if (p.a !== Math.floor(h / 64) || p.b !== h % 64 || p.unit !== actions[64 * h + 21] ||
      p.recovered !== h) return ['probe', h, p];
    signs.add(p.unit * 64 + p.b);
    if (star(1344, h) !== h || star(h, 1344) !== h) return ['identity', h];
  }
  let triples = 0, matches = 0;
  for (let a = 0; a < 4096; a++) {
    const base = a - a % 64;
    for (let b = 0; b < 4096; b++) {
      const high = Math.floor(b / 64);
      const result = star(a, b);
      const wanted = table[base + high] * 64 + actions[64 * a + b % 64];
      if (result !== wanted) return ['product', a, b, result, wanted];
      const shared = [1, 4, 16].filter(place =>
        Math.floor(base / 64 / place) % 4 && Math.floor(high / place) % 4).length;
      if (ranks[result] !== shared || shared > Math.min(ranks[a], ranks[b])) return ['support', a, b];
      const arrow = a % 64 === high ? base + b % 64 : null;
      if (composeArrows(a, b) !== arrow) return ['junction', a, b];
      if (arrow !== null) matches++;
      for (let x = 0; x < 64; x++) {
        if (actions[64 * a + actions[64 * b + x]] !== actions[64 * result + x]) return ['cascade', a, b, x];
        triples++;
      }
    }
  }
  return [units, signs.size, matches, triples];
}, products);
equal('Unique identity, distinct signatures, local matches, all 4096² × 64 global cascades',
  exhaustive, [1, 4096, 262144, 1073741824]);
if (T.results.some(r => !r.ok)) await T.finish();

const read = (p = page) => p.locator('#readouts dd').allTextContents();
const state = () => page.evaluate(() => CLOSED_4096_DEBUG.state);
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
const outputStates = () => page.evaluate(() => TRV.solids[0].marks()
  .filter(m => m.key?.startsWith('output-')).map(m => Number(m.key.slice(7))));
equal('Default product and two-step path', await read(), ['2730 ⋆ 42 = 21', '2730 = (42, 42)',
  '42 = (0, 42)', '(0, 21)', '3 → 42 → 21 / 3 → 21', '42 ⋆ 2730 = 42']);
equal('Cascade marks both intermediate and final states in WebGL', await outputStates(), [42, 21]);
await pressStop('#swap');
equal('Role swap reverses both selectors and the result', [await page.inputValue('#h2'), await page.inputValue('#h1'), (await read())[0]],
  ['42', '2730', '42 ⋆ 2730 = 42']);
equal('Swapped WebGL path ends at the absorber', await outputStates(), [expected(2730, 3), 42]);
if (T.results.some(r => !r.ok)) await T.finish();
await pressStop('[data-pair="2730,2730"]');
equal('Two rotations', (await read()).slice(0, 4), ['2730 ⋆ 2730 = 4053', '2730 = (42, 42)', '2730 = (42, 42)', '(63, 21)']);
await page.fill('#h2', '1344');
await page.fill('#h1', '4095');
await slide('#slider', 63);
equal('Typed codes and identity', (await read())[0], '1344 ⋆ 4095 = 4095');
await slide('#leftRange', 1282);
await slide('#rightRange', 104);
equal('Both ranges change the product', (await read())[0], '1282 ⋆ 104 = 42');
check('All 64 inputs agree', (await result()).includes('64/64'));

const stills = [3, 2730, 42, 1, 2], maxima = [63, 4095, 63, 3, 3];
// Stage labels each card shows on a stage at least 540 px wide at default zoom.
const labelCounts = [3, 2, 2, 4, 3];
const keys = ['2730 ⋆ 42 = 21', '2730 = (42, 42)', '262,144 / 262,144', '64 → 16', '4074 ∘ 2709 = 4053'];
const handle = page.locator('#stageHandle');
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'),
    () => CLOSED_4096_DEBUG.state));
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
  equal(scene + ' synchronized range, clock and handle',
    [Number(await page.inputValue('#tick')), (await state()).n, Number(await handle.getAttribute('aria-valuenow'))],
    Array(3).fill(stills[i]));
  equal(scene + ' key readout', (await read())[0], keys[i]);
  if (i === 1) {
    for (const h of [0, 42, 1344, 2730, 4095]) {
      await setTick(h);
      const b = h % 64, a = Math.floor(h / 64);
      equal('Recover ' + h + ' from two probes', await read(),
        [h + ' = (' + a + ', ' + b + ')', String(b), String(expected(h, 21)),
          expected(h, 21) + ' ⊕ ' + b + ' = ' + a, '4096 / 4096 · 0', '1344 = (21, 0) · 4096 / 4096']);
    }
  } else if (i === 2) {
    for (const x of [0, 21, 42, 63]) {
      await setTick(x);
      const y = expected(2730, x);
      equal('Atom evaluation, reversal and idempotence at ' + x, (await read()).slice(1),
        ['(0, ' + x + ')', '(0, ' + y + ') = ' + y, String(x), String(x), '262,144 / 262,144']);
    }
    // 2730 and 1344 agree at 63, so change the operation where they differ.
    await setTick(42);
    check('The atom 42 separates 2730 from 1344', expected(2730, 42) === 21 && expected(1344, 42) === 42);
    equal('2730 evaluates the atom 42', [(await read())[2], await result()],
      ['(0, 21) = 21', '2730 ⋆ 42 = 21\u200342 ⋆ 2730 = 42']);
    await slide('#leftRange', 1344);
    equal('Change the operation on the atom', [(await read())[2], await result()],
      ['(0, 42) = 42', '1344 ⋆ 42 = 42\u200342 ⋆ 1344 = 42']);
  } else if (i === 3) {
    const terms = ['Bijection', 'Planar projector', 'Axial projector', 'Constant'];
    for (const [j, h] of witnesses.entries()) {
      await setTick(j);
      equal('NUM term at ' + h, await page.locator('#readouts dt').nth(1).textContent(), 'H₂ · ' + terms[j]);
      const rows = await read();
      equal('Image, square and rank census at ' + h, [rows[0], rows[2], rows[6]],
        ['64 → ' + 4 ** (3 - j), String(j ? h : 4053), '1728 / 1728 / 576 / 64']);
      if (j === 1) {
        equal('Disjoint supports', rows.slice(3, 6), ['1282 ⋆ 104 = 42', 'yz ∩ x = ∅', '0 ≤ min(2, 1)']);
        await slide('#rightRange', 1344);
        equal('Identity preserves the plane', (await read())[4], 'yz ∩ xyz = yz');
      }
    }
  } else if (i === 4) {
    equal('Rotor, fixed point and local chain', await read(), ['4074 ∘ 2709 = 4053', '(63 ← 21)', '64 · 65 × 42 = 2730',
      '2730 → 4053 → 1344', '0 → 42 → 21 → 0 / 63 → 63', '4096 / 4096']);
    await setTick(0);
    equal('Local throat loop', (await read())[0], '2730 ∘ 2730 = 2730');
    await setTick(1);
    await slide('#leftRange', 4095);
    check('Absorber applies to arbitrary H', (await result()).includes('42 ⋆ 4095 = 42'));
    check('The center is absorbed too', (await page.locator('.tags').innerText()).includes('63 → 42'));
    await setTick(3);
    equal('Blocked reverse', (await read()).slice(0, 2), ['2709 ∘ 4074 blocked', '21 ≠ 63']);
  }
}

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
equal('Step back', (await state()).n, 2);
await page.click('#next');
equal('Step forward', (await state()).n, 3);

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
      .map(t => [t.textContent, t.getBoundingClientRect()]);
    const blocks = ['.hud-tl', '.hud-tr', '.hud-bl', '#result'].map(s => [s, rect(s)]);
    const hit = (u, v) => Math.min(u.right, v.right) - Math.max(u.left, v.left) > 0 &&
      Math.min(u.bottom, v.bottom) - Math.max(u.top, v.top) > 0;
    const clashes = pills.flatMap(([text, box], k) => [...blocks, ...pills.slice(k + 1)]
      .filter(([, other]) => hit(box, other)).map(([other]) => text + ' × ' + other));
    return {
      tags: { count: pills.length, clashes, card: CLOSED_4096_DEBUG.state.card,
        wide: !TRV.thumbMode && document.getElementById('cv').clientWidth >= 540 && sc.cam.zoom <= 1.05 },
      gl: !!canvas && sc.mode === 'webgl' && sc.faces > 0, output,
      // The rank strip's translucent bars have alpha 0.36.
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
  if (drawer) return;
  const { output, tags } = metrics;
  equal(label + ' stage labels clear the HUD, the result and each other', tags.clashes, []);
  if (tags.wide) equal(label + ' shows every stage label', tags.count, labelCounts[cards.indexOf(tags.card)]);
  check(label + ' WebGL, both path colors, active selection, HUD clearance and ring alignment',
    metrics.gl && output.share > 0.01 && output.cyan > 20 && output.magenta > 20 && output.warm > 20 &&
    metrics.clear && metrics.ring, detail);
}
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  equal(lang + ' index', await page.locator('.crumb').innerText(), lang === 'zh' ? '◂ 可视化索引' : '◂ Visualizations');
  equal(lang + ' keeps state and localizes rejection', await result(),
    '2730 → 4053 → 1344 2709 ∘ 4074 ' + (lang === 'zh' ? '阻断' : 'blocked'));
  await page.click('#infoBtn');
  check(lang + ' modal drawer, focus and finite counts', await page.evaluate(() =>
    document.querySelector('#drawer:not([hidden]) .sheet[role="dialog"][aria-modal="true"]') && document.activeElement.id === 'close' &&
    ['4096/4096', '262,144/262,144', '1728 + 1728 + 576 + 64'].every(text =>
      document.querySelector('#drawer .lean.num').innerText.includes(text))));
  if (lang === 'en') equal('All visible text and controls switch to English', await cjkLeftovers(page), []);
  const problem = page.locator('#drawer .lean.open');
  await problem.scrollIntoViewIfNeeded();
  const openText = await problem.innerText();
  const topics = lang === 'zh' ? ['2197 维商表示像', '多原胞耦合', '降秩热耗散下界']
    : ['2197-dimensional quotient image', 'multi-cell coupling', 'rank-drop heat bounds'];
  check(lang + ' open question', topics.every(topic => openText.includes(topic)), openText);
  const links = await page.locator('#drawer footer a:visible').evaluateAll(nodes =>
    nodes.map(a => [a.getAttribute('href'), a.target]));
  equal(lang + ' drawer links to §38.58 and Appendix A.3', links,
    entry.theory.map(ref => ['../' + (lang === 'zh' ? ref.href : ref.href_en), '_top']));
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
const regionName = { zh: '64 态变换的三维实验', en: '3D transformations on 64 states' };
// Chinese allows single letters and keys (A D W S R, x, H, R3); English allows no Han.
const otherLanguage = { zh: /[A-Za-z]{2,}/, en: /\p{Script=Han}/u };
async function a11y(p, lang, label) {
  const dom = await p.evaluate(() => ({
    help: document.getElementById('controlsHelp').textContent,
    live: ['result', 'plotValue', 'selected', 'tau'].map(k => document.getElementById(k).getAttribute('aria-live')),
    title: document.getElementById('title').textContent,
    canvases: [...document.querySelectorAll('#stage > canvas')].map(c => getComputedStyle(c).visibility === 'hidden'
      ? [c.getAttribute('aria-hidden')] : [c.getAttribute('role'), c.getAttribute('aria-labelledby'), c.getAttribute('aria-hidden')]),
  }));
  equal(label + ' localized controls help', dom.help, help[lang]);
  equal(label + ' outputs do not announce every tick', dom.live, ['off', 'off', 'off', 'off']);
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
const compare = (i, p) => i === 0 ? pressStop('#swap', p) : setTick([0, 1344, 63, 3, 3][i], p);
const compared = ['42 ⋆ 2730 = 42', 'H = 1344', '2730 ⋆ 63 = 63', '64 → 1', '2709 ∘ 4074'];
for (const [i, card] of cards.entries()) {
  for (const lang of ['zh', 'en']) {
    const name = lang + ' Scene ' + (i + 1);
    await T.goto(book, id, '?lang=' + lang + '&preset=' + card);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [[1440, 900], [1280, 500], [1081, 500], [740, 500], [390, 844], [334, 500]]) {
      await page.setViewportSize({ width, height });
      await inspect(page, name + ' ' + width + '×' + height, { strip: true });
      if (lang === 'en') equal(name + ' English view at ' + width, await cjkLeftovers(page), []);
    }
    if (i === 3) equal(name + ' NUM tier term', await page.locator('#readouts dt').nth(1).textContent(),
      'H₂ · ' + (lang === 'zh' ? '面投影' : 'Planar projector'));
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
    for (const [width, height] of [[1280, 500], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await inspect(page, name + ' lab comparison ' + width + '×' + height, { strip: true });
    }
    await a11y(page, lang, name + ' lab');
    await parkedA11y(page, lang, name + ' lab');

    const still = await openStill(T, book, id, card, lang);
    equal(name + ' declared still and readout', [await still.evaluate(() => CLOSED_4096_DEBUG.state.n), (await read(still))[0]],
      [stills[i], keys[i]]);
    await inspect(still, name + ' still');
    await still.context().close();

    const figure = await T.open(book, id, '?lang=' + lang + '&embed=figure&preset=' + card,
      { viewport: { width: 334, height: 500 }, reducedMotion: 'reduce' });
    await inspect(figure, name + ' narrow figure');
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
    }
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
