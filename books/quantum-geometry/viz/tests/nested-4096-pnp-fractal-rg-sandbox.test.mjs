import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, solidChecks, cjkLeftovers, overflowX,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'nested-4096-pnp-fractal-rg-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'monoid-chain-fold-1072-and-o1-preimage42',
  'nine-rank1-punctures-lock42-vs-forward-4r-gap',
  'fractal-alternating-rg-343of512-and-b5-b6-flip',
  'decoupled-2304-vs-rotor2730-shared-loop-collapse',
  'throat42-treewidth-bandwidth-horizon',
];
const section = lang => '../../' + lang + '/ch38-s62-nested-4096-p-vs-np-expression-and-fractal-probability-renormalization.html#sec-ch38-nested-4096-p-vs-np-expression-and-fractal-probability-renormalization';
const ledger = lang => '../../' + lang + '/appendix-a-s03-verbatim-ledger.html#a221';
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const stop = async () => { if (T.results.some(r => !r.ok)) await T.finish(); };

await T.goto(book, id, '?lang=en');
equal('Shared screen tokens are not overridden anywhere', await page.evaluate(screen => {
  const mismatches = [];
  for (const selector of [':root', '.app.lab', '#stage', '#drawer', '.handle']) {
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
check('Stage is a size container, the ring has a stage halo and text composites separately',
  /#stage\s*\{\s*container-type:\s*size;/.test(css) && /\.handle\s*\{[^}]*var\(--stage-bg\)/.test(css) && /will-change:\s*opacity/.test(css));
const html = readFileSync(new URL('../' + id + '/index.html', import.meta.url), 'utf8');
check('Fonts preconnect and stylesheet precede the shared theme',
  html.indexOf('fonts.googleapis.com') < html.indexOf('../assets/theme.css') && /fonts\.gstatic\.com" crossorigin/.test(html) &&
  ['Chakra+Petch', 'JetBrains+Mono', 'Noto+Sans+SC', 'Source+Sans+3'].every(f => html.includes(f)));

check('Sidebar and theory sheet share all four evidence boxes without duplicate IDs', await page.evaluate(() => {
  const boxes = [...document.querySelectorAll('#evidence > .lean')];
  const copies = [...document.querySelectorAll('#drawer .drawer-evidence > .lean')];
  return boxes.length === 4 && copies.length === boxes.length && !document.querySelector('.drawer-evidence [id]') &&
    boxes.every((el, i) => el.offsetWidth > 0 && el.className === copies[i].className && el.textContent === copies[i].textContent);
}));
await settle(page);
async function shellChecks(p) {
  const missing = await p.evaluate(() => [
    'div.app.lab#app > header.top', 'div.app.lab#app > aside.col.deck#rail', 'div.app.lab#app > main.center',
    'div.app.lab#app > aside.col.side', 'div.app.lab#app > footer.rail',
    '.brand .crumb', '.brand .logo[data-text="OMEGA//NESTED-4096-PNP-RG"] > b', '.tagline em',
    '.langs [data-lang-set="zh"]', '.langs [data-lang-set="en"]', '#presets.presets.cards', '#presetNote',
    '#stage > canvas#cv', '#stage .scan', '#stage .vig', '#stage .hud-tl', '#stage .hud-tr', '#stage .hud-bl',
    '#stage > #stageHandle.handle', 'main.center > #tour', 'main.center > .strip canvas#trend',
    'aside.col.side dl.ro', '#evidence > #infoBtn', 'footer.rail .transport', 'footer.rail .clock', 'footer.rail .keys',
    'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"][aria-labelledby="drawerTitle"]',
  ].filter(selector => !document.querySelector(selector)));
  check('Canonical five-block lab shell with four stage corners', !missing.length && await p.locator('#stage .bracket').count() === 4,
    JSON.stringify(missing));
  equal('The lab has exactly five direct blocks', await p.evaluate(() =>
    [...document.getElementById('app').children].map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.'))),
  ['header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail']);
  equal('Status pills', await p.locator('.status .pill').allTextContents(), ['§38.62', 'A221']);
  check('§38.62 is the hot pill', await p.locator('.status .pill.hot').textContent() === '§38.62');
  check('The strip sits below the stage, not inside it', await p.evaluate(() => !document.querySelector('#stage .strip')));
  check('Every sidebar evidence box is visible', await p.locator('aside.col.side #evidence .lean').evaluateAll(boxes =>
    boxes.length === 4 && boxes.every(el => {
      const style = getComputedStyle(el);
      return el.getClientRects().length > 0 && style.visibility === 'visible' && style.display !== 'none';
    })));
  equal('Evidence classes in order', await p.locator('#evidence > .lean').evaluateAll(b => b.map(x => x.className)),
    ['lean num', 'lean model', 'lean argued', 'lean open']);
  equal('Open problem id', await p.locator('#evidence .lean.open').getAttribute('id'), 'prob-ch38-throat42-loop-treewidth-bandwidth-pnp');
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
    return r.width > 0 && r.height > 0 &&
      Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 && Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4;
  }));
  await p.keyboard.press('Shift+Tab');
  check('Shift+Tab wraps inside the drawer to the last visible link',
    await drawer.evaluate(d => d.contains(document.activeElement)) && await focused(drawer.locator('footer a:visible').last()));
  await p.keyboard.press('Tab');
  check('Tab wraps from the last link to Close', await focused(close));
  await p.keyboard.press('Tab');
  check('Tab moves forward and stays inside the drawer', await drawer.evaluate(d => d.contains(document.activeElement)) && !(await focused(close)));
  await p.keyboard.press('Shift+Tab');
  check('Shift+Tab returns to Close', await focused(close));
  await p.keyboard.press('Escape');
  check('Escape closes the drawer, restores the app and refocuses the opener', await p.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden === true && app.inert === false &&
      !app.hasAttribute('aria-hidden') && document.activeElement === document.getElementById('infoBtn');
  }));
}
await shellChecks(page);
await modalChecks(page);
equal('Preset identities', await page.locator('.preset').evaluateAll(nodes => nodes.map(b => b.dataset.preset)), cards);
equal('No theorem evidence', await page.locator('[data-lean-gid], .okmark, .sw.ok, .c-ok, .lean:not(.num,.model,.argued,.open)').count(), 0);
equal('Evidence types', await page.locator('#drawer .ok').allTextContents(), ['NUM', 'MODEL', 'ARGUED', 'OPEN']);
await stop();

// Independent arithmetic. Base-4 digits act on 𝔽₄ = {0, 1, ω, ω²}: a nonzero
// digit multiplies by a cyclic shift of the three nonzero values.
const list = n => Array.from({ length: n }, (_, i) => i);
function act(h, x) {
  const a = Math.floor(h / 64);
  let y = 0;
  for (const place of [1, 4, 16]) {
    const m = Math.floor(a / place) % 4, v = Math.floor(x / place) % 4;
    if (m && v) y += place * (1 + (m + v - 2) % 3);
  }
  return y ^ (h % 64);
}
const tables = list(4096).map(h => list(64).map(x => act(h, x)).join());
const wordOf = table => tables.indexOf(table.join());
check('Every 12-bit word acts by a distinct table', new Set(tables).size === 4096);
const chain = [2730, 1386, 2730, 1066, 2730, 1365, 4053, 2730];
const folded = list(64).map(x => chain.reduce((y, h) => act(h, y), x));
const prefixes = chain.map((_, k) => wordOf(list(64).map(x => chain.slice(0, k + 1).reduce((y, h) => act(h, y), x))));
const audit = await page.evaluate(() => NESTED_DEBUG.audit);
equal('The eight-operator chain folds to one word 1072 = 0x430 = (16, 48)',
  [wordOf(folded), wordOf(folded).toString(16), [Math.floor(wordOf(folded) / 64), wordOf(folded) % 64]], [1072, '430', [16, 48]]);
equal('Every fold prefix matches the page', audit.accs, prefixes);
equal('1072 has no preimage of 42', folded.filter(y => y === 42).length, 0);
const brute = list(4096).map(h => list(64).filter(x => act(h, x) === 42).length);
const closed = await page.evaluate(() => Array.from({ length: 4096 }, (_, h) => NESTED_DEBUG.closedCount(h)));
equal('O(1) closed form agrees with brute force on all 4096 words', closed, brute);
equal('Closed-form counts take only 0, 1, 4, 16, 64', [...new Set(brute)].sort((a, b) => a - b), [0, 1, 4, 16, 64]);
equal('Per-operator counts along the chain', chain.map(h => brute[h]), [1, 1, 1, 16, 1, 1, 1, 1]);
equal('Single forward images have 4ʳ points', [...new Set(tables.map(t => new Set(t.split(',')).size))].sort((a, b) => a - b), [1, 4, 16, 64]);
equal('Page forward sizes', audit.forwardSizes, [1, 4, 16, 64]);
await stop();

const punctures = [106, 107, 105, 298, 302, 294, 1066, 1082, 1050];
check('Each backward operator alone removes a plane of 16 cells', punctures.concat(104).every(h => brute[h] === 16));
let alive = list(64);
const sizes = [64];
for (const h of punctures) { alive = alive.filter(x => act(h, x) !== 42); sizes.push(alive.length); }
equal('Nine punctures narrow 64 → 1 and isolate 42', [sizes, alive], [[64, 48, 32, 16, 12, 8, 4, 3, 2, 1], [42]]);
equal('Page lock sequence and witness', [audit.survivors, audit.lone], [sizes, [42]]);
equal('The tenth operator 104 leaves nothing', alive.filter(x => act(104, x) !== 42).length, 0);
equal('Sizes outside {4ʳ}', sizes.filter(s => ![1, 4, 16, 64].includes(s)), [48, 32, 12, 8, 3, 2]);

// Exact rationals with BigInt: R_b(1/2) = (1 − (1/2)³)ᵇ = (7/8)ᵇ.
const gcd = (a, b) => b ? gcd(b, a % b) : a;
function first(b) {
  const [n0, d0] = [1n, 2n];
  let n = d0 ** 3n - (d0 - n0) ** 3n, d = d0 ** 3n;
  n **= BigInt(b); d **= BigInt(b);
  const g = gcd(n, d);
  return [String(n / g), String(d / g)];
}
equal('p₁ at b = 3, 5, 6', [3, 5, 6].map(first), [['343', '512'], ['16807', '32768'], ['117649', '262144']]);
equal('Complement at b = 3', String(512n - 343n), '169');
equal('Page fractions', audit.rg.map(r => [String(r.num), String(r.den)]), [2, 3, 4, 5, 6, 7, 8].map(first));
const R = (p, b) => (1 - (1 - p) ** 3) ** b;
function root(b) {
  let lo = 0.01, hi = 0.99;
  for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (R(m, b) - m < 0) lo = m; else hi = m; }
  return lo;
}
check('Critical points straddle 1/2 between b = 5 and b = 6', root(5) < 0.5 && root(6) > 0.5 &&
  Math.abs(root(5) - 0.48928) < 1e-4 && Math.abs(root(6) - 0.53926) < 1e-4, [root(5), root(6)].join());
check('Page critical points agree', audit.rg.every(r => Math.abs(r.pc - root(r.b)) < 1e-9));
const limit = b => { let p = 0.5; for (let k = 0; k < 80; k++) p = R(p, b); return Math.round(p); };
equal('Basins from 1/2', audit.rg.map(r => r.basin), [2, 3, 4, 5, 6, 7, 8].map(limit));
equal('b = 5 → 1, b = 6 → 0', [limit(5), limit(6)], [1, 0]);
await stop();

const pull = ops => ops.map(h => wordOf(list(64).map(x => act(h, act(2730, x)))));
equal('Rotor pullbacks', [pull([107, 105]), pull([106, 104])], [[169, 171], [168, 170]]);
const avoid = (ops, x) => ops.every(h => act(h, x) !== 42);
const count = ops => list(64).filter(x => avoid(ops, x)).length;
const shared = outer => list(64).filter(x => avoid([106, 107], x) && avoid(outer, act(2730, x))).length;
equal('Decoupled, dual-plane, frustrated and aligned counts',
  [count([106]) * count([298]), count([106, 107]) ** 2, count([106, 107]), count([107, 105]), shared([107, 105]), shared([106, 104])],
  [2304, 1024, 32, 32, 0, 32]);
equal('Page loop audit', audit.loops.map(l => [l.x, l.y, l.pull, l.total, l.space]), [
  [[106], [298], pull([298]), 2304, 4096], [[106, 107], [106, 107], pull([106, 107]), 1024, 4096],
  [[106, 107], [107, 105], [169, 171], 0, 64], [[106, 107], [106, 104], [168, 170], 32, 64]]);
const single = audit.loops[0];
equal('Independent planes leave 48 × 48 = 2304 pairs', [single.sx, single.sy, single.total], [48, 48, 2304]);
// Reusing 106 on both axes preserves the total but reverses these two decisions.
const survives = (x, y) => avoid(single.x, x) && avoid(single.y, y);
equal('(1, 1) is rejected because 298 ⋆ 1 = 42', [act(298, 1), survives(1, 1)], [42, false]);
equal('(1, 4) survives both planes', [act(106, 1), act(298, 4), survives(1, 4)], [43, 46, true]);
equal('K-layer states and foveated slots', audit.tree.map(r => [r.states, r.slots]),
  [1, 2, 3, 4].map(K => [64 ** K, 63 * K + 1]));
equal('K = 4', [64 ** 4, 63 * 4 + 1], [16777216, 253]);
await stop();

const read = (p = page) => p.locator('#readouts dd').allTextContents();
const state = () => page.evaluate(() => NESTED_DEBUG.state);
async function slide(sel, value) {
  await page.locator(sel).evaluate((slider, v) => {
    slider.value = v;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await settle(page);
}
async function press(sel) {
  await page.locator('#stops ' + sel + ':visible').click();
  await settle(page);
}
const stills = [7, 9, 1, 2, 3], maxima = [7, 9, 6, 3, 3];
const keys = ['1072', '1 / 64', '343/512', '0 / 64', '16,777,216'];
const handle = page.locator('#stageHandle');
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'),
    () => NESTED_DEBUG.state));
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
  equal(scene + ' synchronized slider, clock and handle',
    [Number(await page.inputValue('#tick')), (await state()).n, Number(await handle.getAttribute('aria-valuenow'))],
    Array(3).fill(stills[i]));
  equal(scene + ' key readout', (await read())[0], keys[i]);
  if (i === 0) {
    for (const k of [0, 3, 4, 7]) {
      await press('[data-tick="' + k + '"]');
      equal('Fold step ' + k, [(await read())[0], (await read())[3].split(' · ')[0]], [String(prefixes[k]), String(brute[prefixes[k]])]);
    }
  } else if (i === 1) {
    for (const k of list(10)) {
      await slide('#slider', k);
      equal('Lock step ' + k, (await read())[0], sizes[k] + ' / 64');
    }
    await press('#veto');
    equal('Tenth constraint empties the lattice', [(await read())[0], (await read())[4]], ['0 / 64', 'UNSAT']);
    await press('#veto');
  } else if (i === 2) {
    for (const [k, b] of [2, 3, 4, 5, 6, 7, 8].entries()) {
      await press('[data-tick="' + k + '"]');
      const [num, den] = first(b), rows = await read();
      equal('Branching ' + b, [rows[0], rows[4]], [num + '/' + den, b >= 6 ? '0 · rare witness' : '1 · SAT']);
      // The space inside "< 0.001" belongs to a single finite probability.
      const probabilities = rows[5].split(/(?<!<) /);
      equal('b = ' + b + ' shows p₀ through p₆', probabilities.length, 7);
      check('b = ' + b + ' keeps every finite probability positive', probabilities.every(p =>
        p === '< 0.001' || (/^[01]\.\d{3}$/.test(p) && p !== '0.000')), rows[5]);
      if (b === 7) equal('b = 7 at K = 6', probabilities[6], '< 0.001');
      if (b === 8) equal('b = 8 at K = 5, 6', probabilities.slice(5), ['< 0.001', '< 0.001']);
    }
  } else if (i === 3) {
    const totals = ['2304 / 4096', '1024 / 4096', '0 / 64', '32 / 64'];
    const pulls = ['48 × 48 = 2304', '32 × 32 = 1024', '[169, 171]', '[168, 170]'];
    for (const k of list(4)) {
      await press('[data-tick="' + k + '"]');
      const rows = await read();
      equal('Coupling ' + k, [rows[0], rows[3]], [totals[k], pulls[k]]);
      if (k === 0) equal('Single-plane operators x and y', rows.slice(1, 3), ['[106]', '[298]']);
    }
  } else {
    for (const k of list(4)) {
      await press('[data-tick="' + k + '"]');
      const rows = await read();
      equal('Layers ' + (k + 1), rows.slice(0, 2), [(64 ** (k + 1)).toLocaleString('en-US'), String(63 * (k + 1) + 1)]);
      if (k === 0) equal('K = 1 has width zero and 64 entries', rows.slice(2, 5), ['Chain · 0', '64', '64 / 64']);
    }
    await press('#loopy');
    equal('Loop table at K = 4', (await read()).slice(2, 5), ['Loop · 3', '16,777,216', '4,096 / 16,777,216']);
    await press('#loopy');
    equal('Chain table at K = 4', (await read()).slice(2, 4), ['Chain · 1', '4,096']);
  }
}
await stop();

// Both languages: the same state survives a toggle, English has no Han, the drawer disclaims a proof.
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  check(lang + ' switch keeps the selected layer count', (await read())[0] === '16,777,216');
  equal(lang + ' html lang', await page.evaluate(() => document.documentElement.lang.slice(0, 2)), lang);
  await page.click('#infoBtn');
  check(lang + ' drawer opens as a modal with Close focused', await page.evaluate(() =>
    !!document.querySelector('#drawer:not([hidden]) .sheet[role="dialog"][aria-modal="true"]') && document.activeElement.id === 'close'));
  const lede = await page.locator('#drawer .lede').innerText();
  check(lang + ' drawer says it is not a proof', lede.includes(lang === 'zh' ? '不是证明' : 'not a proof'));
  if (lang === 'en') equal('English page and drawer have no Chinese', await cjkLeftovers(page), []);
  for (const [kind, token] of Object.entries(evidence)) {
    const actual = await page.locator('#drawer .lean.' + kind + ' .ok').evaluate(el => getComputedStyle(el).color);
    const expected = 'rgb(' + tokens[token].slice(1).match(/../g).map(h => parseInt(h, 16)).join(', ') + ')';
    equal(lang + ' evidence color ' + kind, actual, expected);
  }
  equal(lang + ' theory targets', await page.locator('#drawer footer a:visible').evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))),
    [section(lang), ledger(lang)]);
  const num = await page.locator('#drawer .lean.num').innerText();
  check(lang + ' NUM box gives the fold, the lock and the counts',
    ['1072', '0x430', '64 → 48 → 32 → 16 → 12 → 8 → 4 → 3 → 2 → 1', '343/512', '2304', '0/64', '32/64', '253'].every(t => num.includes(t)), num);
  if (lang === 'zh') await page.keyboard.press('Escape');
  else await page.click('#close');
  check(lang + ' drawer closes and restores focus', await page.evaluate(() =>
    document.getElementById('drawer').hidden && document.activeElement.id === 'infoBtn' && !document.getElementById('app').inert));
}
await stop();

// Cited figures: every card fits a 740 × 500 book frame without sideways scroll.
for (const card of cards) {
  const figure = await T.open(book, id, '?lang=en&embed=figure&preset=' + card, { viewport: { width: 740, height: 500 }, reducedMotion: 'reduce' });
  await settle(figure);
  equal(card + ' figure width', await overflowX(figure), 0);
  check(card + ' figure normalizes embed and keeps the preset', await figure.evaluate(c =>
    new URL(location.href).searchParams.get('embed') === '1' && document.querySelector('[data-preset="' + c + '"]').getAttribute('aria-pressed') === 'true', card));
  await figure.context().close();
}
const bare = await T.open(book, id, '?lang=zh&embed=figure', { viewport: { width: 740, height: 500 }, reducedMotion: 'reduce' });
await settle(bare);
equal('A bare figure falls back to the first card', await bare.evaluate(() => new URL(location.href).searchParams.get('preset')), cards[0]);
await bare.context().close();

await page.setViewportSize({ width: 1440, height: 900 });
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
// stageFirstChecks gates the solid on the first card only. Clicking a card replays it from step 0.
const solidPage = await T.goto(book, id, '?lang=zh');
await settle(solidPage);
for (const card of cards.slice(1)) await solidChecks(T, book, id, solidPage, { preset: card, rest: false });
check('No console, page, request or HTTP errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
