import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, solidChecks, openStill, overflowX, cjkLeftovers,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'pnp-as-probability-pcp-hastad78-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'blind-sampling-0of8-vs-condprob-6step-zoom42',
  'pseudo-distribution-parity-1half-1quarter-vs-3way-collapse',
  'pcp-hastad-448of512-sea-level-vs-witness42-peak',
  'four-class-bpp-np-conp-sharpp-fiber-thresholds',
  'sos-degree-and-pcp-gap-horizon',
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const ledger = lang => '../' + lang + '/appendix-a-s03-verbatim-ledger.html#a222';
const section = lang => '../' + lang + '/ch38-s63-is-p-vs-np-a-probability-problem-self-reduction-pseudodistributions-and-hastad-seven-eighths.html#sec-ch38-is-p-vs-np-a-probability-problem-self-reduction-pseudodistributions-and-hastad-seven-eighths';
const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id);
check('§38.63 is registered', !!entry);
if (!entry) await T.finish();
equal('§38.63 registry entry', [entry.code, entry.status, entry.chapter, entry.section, entry.lean, entry.presets],
  ['OMEGA//PNP-PROB-7OF8', 'live', 38, '38.63', [], cards]);
equal('Both editions link to §38.63 then A222', entry.theory.map(t => [t.label, t.href, t.href_en]),
  [['§38.63', section('zh'), section('en')], ['A222', ledger('zh'), ledger('en')]]);

await T.goto(book, id, '?lang=en');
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
  const colors = file === 'index.html' ? /(?:style|fill|stroke)="[^"]*(?:#[\da-f]{3,8}|rgba?\(|hsla?\()/gi : /#[\da-f]{3,8}\b|\b(?:rgb|hsl)a?\(/gi;
  equal(file + ' has no private colors or token overrides',
    [...source.match(colors) || [], ...source.match(/--tr-[\w-]+\s*:/g) || [], ...source.match(/data-tr-palette|tr-paper/g) || []], []);
}

equal('Five blocks of the lab shell in order', await page.locator('#app').evaluate(app =>
  [app.className, ...Array.from(app.children, el => [el.tagName.toLowerCase(), ...el.classList].join('.'))]),
['app lab', 'header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail']);
equal('Stage decoration, strip and dialog', await page.evaluate(() => [
  '.brand .logo[data-text="OMEGA//PNP-PROB-7OF8"] b', '.tagline em', '.langs [data-lang-set="zh"]', '#stage > #cv', '#stage > .scan', '#stage > .vig',
  '#stage > .bracket.tl', '#stage > .bracket.tr', '#stage > .bracket.bl', '#stage > .bracket.br', '#stage > .hud-tr', '#stage > #stageHandle',
  '.center > #tour', '.center > .strip #trend', '.side dl.ro', '#drawer > .sheet[role="dialog"][aria-modal="true"]',
].filter(selector => !document.querySelector(selector))), []);
equal('Status pills', await page.locator('.status .pill').evaluateAll(els => els.map(el => [el.className, el.textContent])),
  [['pill hot', '§38.63'], ['pill', 'A222']]);
equal('Four visible evidence boxes in order', await page.locator('#evidence > .lean').evaluateAll(boxes => boxes.map(el => {
  const style = getComputedStyle(el);
  return [el.className, el.id, el.offsetWidth > 0 && el.offsetHeight > 0 && style.visibility === 'visible'];
})), [['lean num', '', true], ['lean model', '', true], ['lean argued', '', true],
  ['lean open', 'prob-ch38-sos-degree-pcp-gap-and-derandomization', true]]);
equal('No theorem evidence', await page.locator('[data-lean-gid], .okmark, .sw.ok, .c-ok').count(), 0);
check('Theory sheet copies the evidence without duplicate IDs', await page.evaluate(() => {
  const boxes = [...document.querySelectorAll('#evidence > .lean')];
  const copies = [...document.querySelectorAll('#drawer .drawer-evidence > .lean')];
  return copies.length === boxes.length && !document.querySelector('.drawer-evidence [id]') &&
    boxes.every((el, i) => el.className === copies[i].className && el.textContent === copies[i].textContent);
}));
equal('Presets', await page.locator('.preset').evaluateAll(nodes => nodes.map(b => b.dataset.preset)), cards);

// Modal drawer: focus, isolation, both wraps and Escape, in each language.
for (const [lang, disclaimer] of [['zh', '不是证明'], ['en', 'not a proof']]) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  const drawer = page.locator('#drawer'), close = page.locator('#close');
  const focused = el => el.evaluate(node => node === document.activeElement);
  await page.click('#infoBtn');
  check(lang + ' drawer opens, focuses Close and isolates the page', await page.evaluate(() => {
    const app = document.getElementById('app');
    return !document.getElementById('drawer').hidden && app.inert && app.getAttribute('aria-hidden') === 'true';
  }) && await focused(close));
  check(lang + ' sheet is centered', await drawer.locator('.sheet').evaluate(sheet => {
    const r = sheet.getBoundingClientRect();
    return r.width > 0 && r.width <= 762 && Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4;
  }));
  check(lang + ' disclaimer', (await drawer.locator('.lede').innerText()).includes(disclaimer));
  equal(lang + ' theory links', await drawer.locator('footer a:visible').evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))),
    ['../' + section(lang), '../' + ledger(lang)]);
  await page.keyboard.press('Shift+Tab');
  check(lang + ' Shift+Tab wraps to the last visible link', await focused(drawer.locator('footer a:visible').last()));
  await page.keyboard.press('Tab');
  check(lang + ' Tab wraps to Close', await focused(close));
  for (const [kind, token] of Object.entries(evidence)) {
    const expected = 'rgb(' + tokens[token].slice(1).match(/../g).map(hex => parseInt(hex, 16)).join(', ') + ')';
    equal(lang + ' evidence color ' + kind, await drawer.locator('.lean.' + kind + ' .ok').evaluate(el => getComputedStyle(el).color), expected);
  }
  if (lang === 'en') equal('Drawer in English', await cjkLeftovers(page), []);
  await page.keyboard.press('Escape');
  check(lang + ' Escape closes, restores the page and refocuses the opener', await page.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.getElementById('infoBtn');
  }));
}

// Independent arithmetic. Assignments are strings b₅…b₀ and clauses are
// signed literals, so nothing below reuses the page's bit masks.
const list = n => Array.from({ length: n }, (_, i) => i);
const text = w => w.toString(2).padStart(6, '0');
const at = (w, i) => Number(text(w)[5 - i]);
const audit = await page.evaluate(() => PNP_PROB_DEBUG.audit);
const events = [[], [42], [21, 42]];
const stride = [3, 12, 21, 30, 39, 48, 57, 2];
equal('Blind stride', [audit.probes, stride], [stride, list(8).map(k => (9 * k + 3) % 64)]);
equal('Blind hits: 0/8 for UNSAT and {42}, 1/8 for {21, 42}',
  audit.events.map(e => audit.probes.filter(w => e.includes(w)).length), [0, 0, 1]);
check('Eight distinct uniform probes miss one needle with probability 7/8', (() => {
  let numerator = 1n, denominator = 1n;
  for (let i = 0; i < 8; i++) { numerator *= BigInt(63 - i); denominator *= BigInt(64 - i); }
  return 8n * numerator === 7n * denominator;
})());
function reduce(event) {
  const path = [{ residue: 0, depth: 0, size: 64, count: event.length }];
  // Eq. (38.63.2) tests the 1-branch of the next low bit first.
  let residue = 0;
  for (let depth = 1; event.length && depth <= 6; depth++) {
    const modulus = 2 ** depth, one = residue + 2 ** (depth - 1);
    if (event.some(w => w % modulus === one)) residue = one;
    const count = event.filter(w => w % modulus === residue).length;
    path.push({ residue, depth, size: 64 / modulus, count });
  }
  return path;
}
const paths = events.map(reduce);
equal('Self-reduction by low-bit congruence', audit.paths, paths);
equal('Residue trajectories in Eq. (38.63.2)', audit.paths.map(p => p.map(s => s.residue)),
  [[0], [0, 0, 2, 2, 10, 10, 42], [0, 1, 1, 5, 5, 21, 21]]);
equal('{42} halves 64 → 1 with probability 1/64 → 1/1', audit.paths[1].map(({ count, size }) => [count, size]),
  [64, 32, 16, 8, 4, 2, 1].map(size => [1, size]));

const count = tests => list(64).filter(w => tests.every(t => t(w))).length;
const unequal = (i, j) => w => at(w, i) !== at(w, j), same = (i, j) => w => at(w, i) === at(w, j);
const cycles = [[unequal(0, 1), unequal(1, 2), unequal(2, 0)], [unequal(0, 1), unequal(1, 2), same(2, 0)]];
const tables = cycles.map(c => ({ single: c.map(t => count([t])), double: [[0, 1], [1, 2], [2, 0]].map(([i, j]) => count([c[i], c[j]])), triple: count(c) }));
equal('Parity cycles: identical orders one and two, then 0 against 16', [audit.parity, tables],
  [tables, [0, 16].map(triple => ({ single: [32, 32, 32], double: [16, 16, 16], triple }))]);

const all = list(8).map(p => [0, 1, 2].map(i => [i, 1 - (Math.floor(p / 2 ** i) % 2)]));
const clauses = [all, [...all.filter((_, p) => p !== 2), [[3, 1], [4, 1], [5, 1]]]];
const meets = (w, clause) => clause.some(([i, want]) => at(w, i) === want);
const scores = clauses.map(f => list(64).map(w => f.filter(c => meets(w, c)).length));
equal('Every clause keeps 56 of 64 assignments', clauses.flat().map(c => count([w => meets(w, c)])), Array(16).fill(56));
equal('Clause scores', audit.scores, scores);
equal('Both formulas total 448/512 = 7/8', [audit.totals, scores.map(r => r.reduce((a, b) => a + b)), 448 * 8 === 512 * 7],
  [[448, 448], [448, 448], true]);
equal('UNSAT is flat at 7/8', [...new Set(scores[0])], [7]);
equal('SAT splits the 64 states 7 + 50 + 7 at 8/8, 7/8 and 6/8, with 42 on a peak',
  [scores[1][42], ...[8, 6].map(s => list(64).filter(w => scores[1][w] === s)), scores[1].filter(s => s === 7).length, 7 * 8 + 50 * 7 + 7 * 6],
  [8, [10, 18, 26, 34, 42, 50, 58], [0, 1, 3, 4, 5, 6, 7], 50, 448]);
const left = clauses.map(f => list(9).map(k => list(64).filter(w => f.slice(0, k).every(c => meets(w, c)))));
equal('Assignments left after each clause', audit.survivors, left);
equal('Exact counts', left.map(r => r.map(e => e.length)), [[64, 56, 48, 40, 32, 24, 16, 8, 0], [64, 56, 48, 40, 32, 24, 16, 8, 7]]);
equal('Four verdicts for every count', await page.evaluate(() => Array.from({ length: 65 }, (_, i) => PNP_PROB_DEBUG.verdicts(i))),
  list(65).map(c => ({ low: c < 8 ? 0 : c - 8, high: c > 56 ? 64 : c + 8, separated: c > 8, np: c > 0, conp: c === 0, sharp: c })));
const loops = [3, 4, 5, 6].map(l => [true, false].map(frustrated => list(l).map(i => {
  const chain = list(l - 1).map(j => unequal(j, j + 1));
  const closes = (l % 2 === 0) !== frustrated ? unequal(l - 1, 0) : same(l - 1, 0);
  return count([...chain, closes].slice(0, i + 1));
})));
equal('Loops of length 3 to 6', audit.loops, loops);
check('Windows agree below W = L and split at W = L', loops.every(([a, b], i) => {
  const l = i + 3;
  return isDeepStrictEqual(a.slice(0, -1), b.slice(0, -1)) && a.slice(0, -1).every((c, j) => c === 64 / 2 ** (j + 1)) &&
    a[l - 1] === 0 && b[l - 1] === 64 / 2 ** (l - 1);
}));
if (T.results.some(r => !r.ok)) await T.finish();

const read = (p = page) => p.locator('#readouts dd').allTextContents();
const state = (p = page) => p.evaluate(() => PNP_PROB_DEBUG.state);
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
const setMode = (m, p) => pressStop('[data-mode="' + m + '"]', p);
const bodies = [2, 2, 2, 4, 2]; // stage labels of each scene
const first = [0, 1, 0, 0, 1], last = [8, 3, 63, 8, 6], stills = [8, 3, 42, 8, 6];
const handle = page.locator('#stageHandle');
const ringAt = async () => {
  const b = await handle.boundingBox();
  return [b.x + b.width / 2, b.y + b.height / 2];
};
await page.click('[data-lang-set="en"]');
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1);
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'),
    () => PNP_PROB_DEBUG.state));
  await page.evaluate(() => TRV.kit.pause());
  await settle(page);
  const positions = [];
  for (const key of ['End', 'ArrowLeft', 'Home', 'ArrowRight']) {
    await handle.press(key);
    positions.push((await state()).value);
  }
  equal(scene + ' handle keyboard', positions, [last[i], last[i] - 1, first[i], first[i] + 1]);
  await handle.press('Home');
  await settle(page);
  const [x, y] = await ringAt();
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 100, y + 1, { steps: 4 });
  await page.mouse.up();
  await settle(page);
  const dragged = await state();
  check(scene + ' dragging the ring moves the slider', dragged.value > first[i] && +await page.inputValue('#slider') === dragged.value, JSON.stringify(dragged));
  await slide('#slider', first[i]);
  const before = await ringAt();
  await slide('#slider', stills[i]);
  const after = await ringAt();
  check(scene + ' the slider moves the ring', Math.hypot(after[0] - before[0], after[1] - before[1]) > 8, JSON.stringify([before, after]));
  equal(scene + ' slider, clock and ring agree', [+await page.inputValue('#slider'), +await page.inputValue('#tick') + first[i], (await state()).value,
    +await handle.getAttribute('aria-valuenow'), +await handle.getAttribute('aria-valuemin'), +await handle.getAttribute('aria-valuemax')],
  [stills[i], stills[i], stills[i], stills[i], first[i], last[i]]);
  if (i === 0) {
    for (const [m, e] of events.entries()) {
      await setMode(m);
      for (const t of [...list(7), 8]) {
        await slide('#slider', t);
        const hits = stride.slice(0, t).filter(w => e.includes(w)).length, path = paths[m].slice(0, t + 1);
        const { residue, depth, size } = path.at(-1), rows = await read();
        const box = path.map(s => s.residue).join(', ') + (depth ? ' (' + text(residue).slice(-depth) + '₂)' : '') + ' · ' + size;
        equal('Readouts for {' + e + '} after ' + t + ' questions', [rows[0], ...rows.slice(2)],
          [hits + '/' + t, e.length + '/64', box, path.map(s => s.count + '/' + s.size).join(' → '),
            !e.length ? 'none' : t < 6 ? '…' : 'w* = ' + residue]);
        if (!e.length && t === 0) equal('∅ stops at the root', [rows[4], rows[5]], ['0/64', 'none']);
        if (m === 1 && t === 6) {
          equal('{42} at t = 6 shows the binary residue before the cell count', rows[3], '0, 0, 2, 2, 10, 10, 42 (101010₂) · 1');
          check('{42} does not equate one cell with the binary residue', !rows[3].includes('1 = 101010'), rows[3]);
        }
      }
    }
  } else if (i === 1) {
    for (const m of list(3)) {
      await setMode(m);
      for (const d of [1, 2, 3]) {
        await slide('#slider', d);
        const rows = await read();
        equal('Joint of order ' + d + ' from constraint ' + (m + 1), rows.slice(0, 4),
          [['', '32/64 · 32/64', '16/64 · 16/64', '0/64 · 16/64'][d], '32, 32, 32 / 32, 32, 32', '16, 16, 16 / 16, 16, 16', '0 / 16']);
      }
    }
  } else if (i === 2) {
    for (const m of [0, 1]) {
      await setMode(m);
      for (const w of [0, 3, 10, 42, 63]) {
        await slide('#slider', w);
        const rows = await read();
        equal('Terrain ' + m + ' at ' + w, [rows[0], ...rows.slice(2, 5)],
          [scores[m][w] + '/8', '448/512 = 7/8', m ? '8/8' : '7/8', m ? '{10, 18, 26, 34, 42, 50, 58}' : '∅']);
      }
    }
    await pressStop('[data-tick="42"]');
    equal('Jump to the peak', [(await state()).value, (await read())[0]], [42, '8/8']);
  } else if (i === 3) {
    for (const m of [0, 1]) {
      await setMode(m);
      for (const k of list(9)) {
        await slide('#slider', k);
        const c = left[m][k].length;
        equal('Four answers, formula ' + m + ', k = ' + k, await read(), [String(c), '[' + Math.max(0, c - 8) + ', ' + Math.min(64, c + 8) + '] / 64',
          ...[c > 8, c > 0, c === 0].map(ok => ok ? 'yes' : 'no'), 64 - 8 * k + ' · ' + c]);
      }
    }
  } else {
    for (const [m, [a, b]] of loops.entries()) {
      await setMode(m);
      equal('Loop length ' + (m + 3) + ' bounds the window', [await page.getAttribute('#slider', 'max'), await handle.getAttribute('aria-valuemax')],
        Array(2).fill(String(m + 3)));
      for (const w of list(m + 3).map(j => j + 1)) {
        await slide('#slider', w);
        equal('Window ' + w + ' of ' + (m + 3), (await read()).slice(0, 2), [a[w - 1] + '/64 · ' + b[w - 1] + '/64', w === m + 3 ? 'yes' : 'no']);
      }
    }
  }
}
if (T.results.some(r => !r.ok)) await T.finish();

// Language switch keeps the selection and leaves no Chinese behind.
await page.click('[data-preset="' + cards[2] + '"]');
await page.evaluate(() => TRV.kit.pause());
await slide('#slider', 42);
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await settle(page);
  equal(lang + ' keeps assignment 42', [(await state()).value, (await read())[0], await page.locator('html').getAttribute('lang')],
    [42, '8/8', lang === 'zh' ? 'zh-CN' : 'en']);
  equal(lang + ' title', await page.locator('#title').textContent(), lang === 'zh' ? '子句地形 · 7/8 海平面' : 'Clause terrain · sea level 7/8');
  if (lang === 'en') equal('English page', await cjkLeftovers(page), []);
}

// Labels inside the free band, no collisions, the ring on its mark, and
// no emerald pixels, which would read as Lean evidence.
async function inspect(p, name, i) {
  await settle(p);
  const m = await p.evaluate(() => {
    const rect = s => document.querySelector(s).getBoundingClientRect();
    const canvas = document.querySelector('canvas.solid-gl') || document.getElementById('cv');
    const copy = new OffscreenCanvas(canvas.width, canvas.height).getContext('2d');
    copy.drawImage(canvas, 0, 0);
    const d = copy.getImageData(0, 0, canvas.width, canvas.height).data;
    let green = 0, warm = 0, drawn = 0;
    for (let j = 0; j < d.length; j += 4) {
      const [r, g, b] = [d[j], d[j + 1], d[j + 2]];
      if (g > 180 && g - r > 70 && g - b > 35) green++;
      if (d[j + 3] > 160) { drawn++; if (r > g && g > b + 40) warm++; }
    }
    const stage = rect('#stage'), top = rect('.hud-tl').bottom, bottom = rect('.hud-bl').top;
    const tags = [...document.querySelectorAll('#stage .tag')].filter(t => !t.hidden && t.getClientRects().length)
      .map(t => [t.textContent, t.getBoundingClientRect(), t.scrollWidth - t.clientWidth]);
    const ring = rect('#stageHandle'), mark = TRV.solids[0].marks().find(k => k.key === 'active');
    const blocks = [['title', rect('.hud-tl')], ['stops', rect('.hud-tr')], ['legend', rect('.hud-bl')]];
    if (ring.width) blocks.push(['ring', ring]);
    const hit = (a, b) => Math.min(a.right, b.right) > Math.max(a.left, b.left) && Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top);
    return { green, warm, share: drawn / (d.length / 4), tags: tags.length,
      clipped: tags.filter(([, b, over]) => b.left < stage.left + 1 || b.right > stage.right - 1 || b.top < top - 0.5 || b.bottom > bottom + 0.5 || over > 1).map(t => t[0]),
      clashes: tags.flatMap(([t, b], k) => [...blocks, ...tags.slice(k + 1)].filter(([, o]) => hit(b, o)).map(([o]) => t + ' × ' + o)),
      ring: !!mark && (!ring.width || (Math.hypot((ring.left + ring.right) / 2 - mark.x, (ring.top + ring.bottom) / 2 - mark.y) < 1 &&
        ring.top >= top && ring.bottom <= bottom && ring.left >= stage.left && ring.right <= stage.right)) };
  });
  check(name, !m.green && m.warm > 20 && m.share > 0.05 && m.tags === bodies[i] && !m.clipped.length && !m.clashes.length && m.ring && await overflowX(p) <= 0,
    JSON.stringify(m));
}
const alternate = [0, 2, 0, 0, 0];
await Promise.all(cards.map(async (card, i) => {
  for (const lang of ['zh', 'en']) {
    const name = lang + ' scene ' + (i + 1);
    const lab = await T.open(book, id, '?lang=' + lang + '&preset=' + card, { reducedMotion: 'reduce' });
    for (const [width, height] of [[1440, 900], [1081, 500], [740, 500], [390, 844], [334, 500]]) {
      await lab.setViewportSize({ width, height });
      await inspect(lab, name + ' lab ' + width + '×' + height, i);
    }
    await lab.context().close();
    const figure = await T.open(book, id, '?embed=figure&lang=' + lang + '&preset=' + card,
      { viewport: { width: 334, height: 500 }, reducedMotion: 'reduce' });
    await settle(figure);
    equal(name + ' figure opens on its card', [new URL(figure.url()).searchParams.get('embed'), (await state(figure)).card, (await state(figure)).value],
      ['1', card, stills[i]]);
    for (const width of [334, 740]) {
      await figure.setViewportSize({ width, height: 500 });
      for (const key of ['Home', 'End']) {
        await figure.locator('#stageHandle').press(key);
        await inspect(figure, name + ' figure ' + width + ' ' + key, i);
      }
    }
    const before = await result(figure);
    await setMode(alternate[i], figure);
    check(name + ' comparison changes the figure', await result(figure) !== before);
    await inspect(figure, name + ' figure comparison', i);
    await figure.context().close();
  }
}));
for (const [i, card] of cards.entries()) {
  const still = await openStill(T, book, id, card, 'en');
  equal('Scene ' + (i + 1) + ' still value', (await state(still)).value, stills[i]);
  await still.context().close();
}
const plain = await T.open(book, id, '?embed=figure&lang=zh', { viewport: { width: 740, height: 500 }, reducedMotion: 'reduce' });
await settle(plain);
equal('embed=figure without a preset opens the default card', [new URL(plain.url()).searchParams.get('preset'), (await state(plain)).card], [cards[0], cards[0]]);
await plain.context().close();

for (const card of cards) await solidChecks(T, book, id, await T.goto(book, id, '?lang=zh'), { preset: card, rest: false });
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
check('No console, page, request or HTTP errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
