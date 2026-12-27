import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, solidChecks, openStill, overflowX, cjkLeftovers,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'probability-nullspace-fiber-ergodic42-born-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'foveated-window-zoom-nullspace-fiber-collapse',
  'dual-observer-masks-and-chair7-bayes-slicing',
  'deterministic-63tick-galois-ergodic-around-42',
  'minimal-arc-cayley-l2-invariant-vs-l1-drift',
  'nullspace-9bit-tag-quantum-to-classical-bridge',
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const list = n => Array.from({ length: n }, (_, i) => i);

// Registration and theory links.
const section = lang => '../' + lang + '/ch38-s61-what-is-probability-nullspace-fiber-ratios-ergodic42-and-born-l2-bridge.html' +
  '#sec-ch38-what-is-probability-nullspace-fiber-ratios-ergodic42-and-born-l2-bridge';
const ledger = lang => '../' + lang + '/appendix-a-s03-verbatim-ledger.html#a220';
const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id) || {};
equal('§38.61 live lab', [entry.code, entry.status, entry.chapter, entry.section, entry.lean, entry.presets],
  ['OMEGA//WHAT-IS-PROBABILITY', 'live', 38, '38.61', [], cards]);
equal('Both editions link to §38.61 then A220', entry.theory, [
  { label: '§38.61', label_en: '§38.61', href: section('zh'), href_en: section('en') },
  { label: 'A220', label_en: 'A220', href: ledger('zh'), href_en: ledger('en') },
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
  '.brand .logo[data-text="OMEGA//WHAT-IS-PROBABILITY"] > b', '.tagline em', '.status .langs [data-lang-set="zh"]',
  'aside.col.deck#rail #presets.presets.cards', '#stage > canvas#cv', '#stage > .scan', '#stage > .vig',
  '#stage > .bracket.tl', '#stage > .bracket.tr', '#stage > .bracket.bl', '#stage > .bracket.br',
  '#stage > .hud-tl', '#stage > .hud-tr', '#stage > .hud-bl', '#stage > .handle#stageHandle',
  '.center > #stage + #tour + .strip canvas#trend', 'aside.col.side dl.ro#readouts', '#evidence > #infoBtn',
  'body > .drawer#drawer > .sheet[role="dialog"][aria-modal="true"]',
].filter(selector => !document.querySelector(selector))), []);
equal('Status pills', await page.locator('.status .pill').evaluateAll(nodes => nodes.map(el => [el.className, el.textContent])),
  [['pill hot', '§38.61'], ['pill', 'A220']]);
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
  ['lean open', 'OPEN', 'prob-ch38-multiscale-born-measure-and-macroscopic-ergodicity', true]]);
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

// Independent mathematics. Digits come from division and strings, never from
// the masks and shifts the page uses.
const probe = (fn, arg) => page.evaluate(fn, arg);
const audit = await probe(() => PROBABILITY_DEBUG.audit);
const digit = (h, i) => Math.floor(h / 2 ** i) % 2;
const event = h => [1, 3, 5].every(i => digit(h, i) === 1);
const widths = [0, 2, 4, 6, 12];
const expectedFiber = (h, bits) => {
  const compatible = list(4096).filter(g => bits.every(i => digit(g, i) === digit(h, i)));
  return { compatible, size: compatible.length, hits: compatible.filter(event).length };
};
equal('Window widths', audit.widths, widths);
for (const h of [2730, 1365]) {
  const got = await probe(([h, widths]) => widths.map(w => PROBABILITY_DEBUG.windowFiber(h, w)), [h, widths]);
  equal('Every compatible state and hit for h = ' + h, got, widths.map(w => expectedFiber(h, list(w))));
}
const zoom = h => widths.map(w => expectedFiber(h, list(w))).map(f => [f.hits, f.size]);
equal('2730 climbs 1/8, 1/4, 1/2, 1, 1', zoom(2730), [[512, 4096], [256, 1024], [128, 256], [64, 64], [1, 1]]);
equal('1365 drops to 0 of 1024 at W = 2', zoom(1365), [[512, 4096], [0, 1024], [0, 256], [0, 64], [0, 1]]);
check('Entropy is 12 − W bits', widths.every(w => Math.log2(expectedFiber(2730, list(w)).size) === 12 - w));

const [even, odd] = [0, 1].map(r => list(12).filter(i => i % 2 === r));
for (const h of [2730, 1365]) {
  equal('Both observers on h = ' + h, await probe(h => [0x555, 0xAAA].map(m => PROBABILITY_DEBUG.fiber(h, m)), h),
    [even, odd].map(bits => expectedFiber(h, bits)));
}
equal('A sees 8/64 and B sees 64/64', [even, odd].map(bits => expectedFiber(2730, bits)).map(f => [f.hits, f.size]), [[8, 64], [64, 64]]);
const cuts = await probe(() => Array.from({ length: 64 }, (_, i) => PROBABILITY_DEBUG.bayes(i + 1)));
equal('D, H and their intersection at every cut', cuts, list(64).map(i => ({ d: i + 1, h: 32, both: Math.floor((i + 1) / 2) })));
check('Both Bayes orders agree at every cut, exactly',
  cuts.every(({ d, h, both }) => both * d * (h * 64) === both * h * (d * 64)));
check('(28/56)(56/64) = (28/32)(32/64) = 7/16', cuts[55].both === 28 &&
  28 * 56 * 16 === 7 * 56 * 64 && 28 * 32 * 16 === 7 * 32 * 64);

// Multiply by x on coefficient lists, with x⁶ = x + 1.
const timesX = ([a, b, c, d, e, f]) => [f, (a + f) % 2, b, c, d, e];
const bits = w => list(6).map(i => digit(w, i));
const number = row => row.reduce((s, b, i) => s + b * 2 ** i, 0);
const xor42 = w => number(bits(w).map((b, i) => (b + (i % 2)) % 2));
const walk = [0];
for (let i = 0; i < 62; i++) walk.push(xor42(number(timesX(bits(xor42(walk[i]))))));
equal('The full 63-tick orbit', audit.orbit, walk);
equal('It starts 0, 61, 4 and closes exactly at tick 63', [walk.slice(0, 3), xor42(number(timesX(bits(xor42(walk[62]))))), new Set(walk).size],
  [[0, 61, 4], 0, 63]);
equal('Only 42 is stationary and it is never visited',
  [await probe(() => Array.from({ length: 64 }, (_, w) => w).filter(w => PROBABILITY_DEBUG.next(w) === w)), walk.includes(42)], [[42], false]);
// Base-4 digits, x first. The chair is the cube without its upper octant.
const quad = w => w.toString(4).padStart(3, '0').split('').reverse().map(Number);
const inChair = w => quad(w).some(q => q < 2);
equal('0x33FF33FFFFFFFFFF is the cube without its upper octant',
  list(64).reduce((s, w) => s + (inChair(w) ? 2n ** BigInt(w) : 0n), 0n) === 0x33FF33FFFFFFFFFFn, true);
// Offsets from 42 swap 0 with 2 and 1 with 3 on every axis (§38.50).
function channel(w) {
  const d = quad(w).map(q => (q + 2) % 4), zeros = d.filter(q => q === 0).length;
  if (zeros === 3) return null;
  if (zeros === 2) return d.findIndex(q => q !== 0);
  return zeros === 1 ? d.findIndex(q => q === 0) : (d[0] + d[1] + d[2]) % 3;
}
equal('Three channels of §38.50', audit.channels, list(64).map(channel));
const tests = [w => digit(w, 0) === 1, w => w < 56, inChair, ...list(3).map(i => w => channel(w) === i)];
const ratios = tests.map(test => list(64).filter(w => w !== 42 && test(w)).length);
equal('Punctured spatial counts', ratios, [32, 55, 56, 21, 21, 21]);
equal('Time counts after every tick', audit.observables.map(o => o.counts),
  tests.map(test => list(64).map(n => walk.slice(0, n).filter(test).length)));
equal('A full cycle matches every spatial count', audit.observables.map(o => [o.counts[63], o.space]), ratios.map(r => [r, r]));

// (v + iu)² by complex multiplication, then exact fractions.
const pairs = [[1, 3], [1, 2], [2, 3], [3, 4]];
equal('Four Cayley pairs', audit.slopes, pairs);
const points = pairs.map(([u, v]) => {
  const x = v * v - u * u, y = v * u + u * v, r = u * u + v * v;
  const g = list(r + 1).slice(1).filter(k => [x, y, r].every(z => z % k === 0)).pop();
  return [x / g, y / g, r / g];
});
equal('Primitive rational points', points, [[4, 3, 5], [3, 4, 5], [5, 12, 13], [7, 24, 25]]);
equal('Page norms', await probe(p => p.map(q => { const n = PROBABILITY_DEBUG.norms(q); return [n.x, n.y, n.r, n.squares, n.total, n.sum]; }), pairs),
  points.map(([x, y, r]) => [x, y, r, r * r, r * r, x + y]));
check('Squares keep the total while the linear sum drifts', points.every(([x, y, r]) => x * x + y * y === r * r && x + y > r));
equal('9/25 + 16/25 = 1 and 3/5 + 4/5 = 7/5', [9 + 16, 3 + 4], [points[1][2] ** 2, 7]);
// Rotating any integer vector scales its square by R² and generally not its sum.
check('Each rotation preserves the quadratic form on a grid of vectors', points.every(([x, y, r]) =>
  list(121).every(k => {
    const a = k % 11 - 5, b = Math.floor(k / 11) - 5;
    return (x * a - y * b) ** 2 + (y * a + x * b) ** 2 === r * r * (a * a + b * b);
  })));

equal('State 2730 is macro-pixel 5 with tag 170', [audit.macro, audit.tag], [5, 170]);
const table = await probe(() => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) =>
  Array.from({ length: 512 }, (_, d) => PROBABILITY_DEBUG.intensity([[170, a], [170 ^ d, b]]))));
equal('All 512 tag gaps and four sign pairs', table, [4, 0, 0, 4].map(I => list(512).map(d => d ? 2 : I)));
if (T.results.some(r => !r.ok && !/live lab|link to|identities/.test(r.name))) await T.finish();

// Controls.
const state = (p = page) => p.evaluate(() => PROBABILITY_DEBUG.state);
const read = (p = page) => p.locator('#readouts dd').allTextContents();
const result = (p = page) => p.locator('#result').textContent();
const stop = async (selector, p = page) => { await p.locator('#stops ' + selector + ':visible').click(); await settle(p); };
const slide = async (selector, value, p = page) => {
  await p.locator(selector).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value);
  await settle(p);
};
const handle = page.locator('#stageHandle');
const stills = [2, 55, 63, 1, 1], maxima = [4, 63, 63, 3, 511], base = [0, 1, 0, 0, 0];
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'), () => PROBABILITY_DEBUG.state));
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
    const text = { 2730: ['512/4096 = 1/8', '256/1024 = 1/4', '128/256 = 1/2', '64/64 = 1', '1/1'],
      1365: ['512/4096 = 1/8', '0/1024 = 0', '0/256 = 0', '0/64 = 0', '0/1 = 0'] };
    for (const h of [2730, 1365]) {
      await stop('[data-state="' + h + '"]');
      for (const [k, w] of widths.entries()) {
        await stop('[data-tick="' + k + '"]');
        const row = await read();
        equal('Window W = ' + w + ' for ' + h, [row[0], row[2], row[3]], [text[h][k], 2 ** (12 - w) + ' / 4096', String(12 - w)]);
      }
    }
  } else if (i === 1) {
    equal('Two observers and both Bayes products', [(await read())[0], ...(await read()).slice(3)],
      ['8/64 = 1/8 · 64/64 = 1', '56 · 32 · 28', '(28/56)·(56/64) = 28/64 = 7/16', '(28/32)·(32/64) = 28/64 = 7/16']);
    await stop('[data-tick="31"]');
    equal('Cut at 32', (await read()).slice(3), ['32 · 32 · 16', '(16/32)·(32/64) = 16/64 = 1/4', '(16/32)·(32/64) = 16/64 = 1/4']);
    await stop('[data-state="1365"]');
    equal('B rules the event out for 1365', (await read())[0], '8/64 = 1/8 · 0/64 = 0');
  } else if (i === 2) {
    for (const [k, r] of ratios.entries()) {
      await stop('[data-observable="' + k + '"]');
      await slide('#slider', 63);
      equal('Observable ' + k + ' after a full cycle', (await read()).slice(0, 2), [r + '/63', r + '/63']);
    }
    await stop('[data-observable="0"]');
    for (const n of [0, 1, 2, 20]) {
      await slide('#slider', n);
      const hits = walk.slice(0, n).filter(tests[0]).length;
      equal('Tick ' + n, [(await read())[0], (await read())[2]], [n ? hits + '/' + n : '—', walk[n] + ' · ' + xor42(walk[n])]);
    }
  } else if (i === 3) {
    for (const [k, [a, b, r]] of points.entries()) {
      await stop('[data-tick="' + k + '"]');
      equal('Rational point ' + k, [(await read())[0], (await read())[1], (await read())[3]],
        [a * a + '/' + r * r + ' + ' + b * b + '/' + r * r + ' = 1', a + '/' + r + ' + ' + b + '/' + r + ' = ' + (a + b) + '/' + r,
          '(' + r + ', 0) → (' + a + ', ' + b + ')']);
    }
  } else {
    for (const [sign, I] of [['1', '4'], ['-1', '0']]) {
      await stop('[data-sign="' + sign + '"]');
      await stop('[data-tick="0"]');
      equal('Equal tags, relative sign ' + sign, (await read())[0], I);
      for (const k of list(9)) {
        await page.click('#bits [data-bit="' + k + '"]');
        await settle(page);
        equal('Flipping bit ' + k + ' alone, relative sign ' + sign, [(await read())[0], (await read())[3], (await state()).n], ['2', '1 / 9', 2 ** k]);
        await page.click('#bits [data-bit="' + k + '"]');
        await settle(page);
      }
      equal('Restored tag, relative sign ' + sign, (await read())[0], I);
    }
    await page.click('#sign1');
    await settle(page);
    equal('Flipping the first sign too', [(await state()).signs, (await read())[0]], [[-1, -1], '4']);
  }
}

// Language switch keeps the experiment.
await slide('#slider', 7);
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  equal(lang + ' toggle keeps the state', [(await state()).n, (await state()).signs, await page.getAttribute('html', 'data-lang')], [7, [-1, -1], lang]);
  equal(lang + ' stage title', await page.textContent('#title'), lang === 'zh' ? '九位标签 · 干涉开关' : 'Nine tag bits · interference');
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
    return [q.get('embed'), q.get('preset'), TRV.figure, PROBABILITY_DEBUG.state.card];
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
