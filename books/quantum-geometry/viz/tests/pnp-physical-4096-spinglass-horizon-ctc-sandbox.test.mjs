import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, settle, playsAfter, stageFirstChecks, solidChecks, openStill, overflowX, cjkLeftovers,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'pnp-physical-4096-spinglass-horizon-ctc-sandbox';
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
const evidence = { num: 'cyan', model: 'amber', argued: 'violet', open: 'warn' };
const cards = [
  'funnel-crystal-24chair7-vs-spinglass-37chair7-trap21',
  'wave-l2-dilution-and-horizon42-blackhole-censorship',
  'ctc-nonbijective-collision-vs-landauer-4096-exchange',
  'causal-landauer-helix-0-to-2730-0xaaa',
  'three-physical-guardrails-of-closed-universe',
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const stopOnFailure = async () => { if (T.results.some(r => !r.ok)) await T.finish(); };

const entry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url))).visualizations.find(v => v.id === id) || {};
equal('§38.65 live lab in the registry', [entry.code, entry.status, entry.chapter, entry.section, entry.lean, entry.presets],
  ['OMEGA//PNP-PHYS-4096', 'live', 38, '38.65', [], cards]);
const ledger = lang => '../' + lang + '/appendix-a-s03-verbatim-ledger.html#a224';
const section = lang => '../' + lang + '/ch38-s65-physical-p-vs-np-in-closed-4096-spacetime-spin-glass-horizon-censorship-and-landauer-ctc-spiral.html#sec-ch38-physical-p-vs-np-in-closed-4096-spacetime-spin-glass-horizon-censorship-and-landauer-ctc-spiral';
equal('Both editions link to §38.65 then A224', entry.theory, [
  { label: '§38.65', label_en: '§38.65', href: section('zh'), href_en: section('en') },
  { label: 'A224', label_en: 'A224', href: ledger('zh'), href_en: ledger('en') },
]);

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
  const source = readFileSync(new URL('../' + id + '/' + file, import.meta.url), 'utf8').replace(/href="[^"]*"/g, '');
  equal(file + ' uses shared colors only', source.match(/#[\da-f]{3,8}\b|\b(?:rgb|hsl)a?\(|--tr-[\w-]+\s*:/gi) || [], []);
}
equal('Five direct blocks of the lab shell', await page.evaluate(() => {
  const app = document.querySelector('div.app.lab#app');
  return [...app.children].map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.'));
}), ['header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail']);
const missing = await page.evaluate(() => [
  '.brand .logo[data-text="OMEGA//PNP-PHYS-4096"]', '.tagline em', '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets',
  '#stage .scan', '#stage .vig', '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br',
  '#stage .hud-tl', '#stage .hud-tr', '#stage .hud-bl', '#stage > #cv', '#tour', '#stage ~ .strip #trend', 'aside.col.side dl.ro',
  'body > div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]', '#prob-ch38-spin-glass-tunneling-horizon-censorship-and-ctc.lean.open',
].filter(selector => !document.querySelector(selector)));
equal('Canonical shell parts', missing, []);
equal('Status pills', await page.locator('.status .pill').allTextContents(), ['§38.65', 'A224']);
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
cards.map(k => [k, entry.preset_titles?.[k].zh, entry.preset_titles?.[k].en]));

// The page works with masks. Here each clause is a list of three literals and
// a state is a string of bits, so the two computations share no code.
const list = n => Array.from({ length: n }, (_, i) => i);
const states = list(64);
const digits = w => w.toString(2).padStart(6, '0').split('').reverse().join('');
const distance = (a, b) => list(6).filter(i => digits(a)[i] !== digits(b)[i]).length;
const flips = w => list(6).map(i => parseInt(digits(w).split('').map((c, j) => j === i ? String(1 - c) : c).reverse().join(''), 2));
const funnel = [], frustrated = [];
for (const i of list(6)) {
  const window = [i, (i + 1) % 6, (i + 2) % 6];
  for (const a of '01') for (const b of '01') {
    funnel.push([[i, digits(21)[i]], [window[1], a], [window[2], b]]);
  }
  for (const a of '01') for (const b of '01') for (const c of '01') {
    const word = a + b + c;
    if ([42, 21].some(w => window.map(j => digits(w)[j]).join('') === word)) continue;
    frustrated.push(window.map((j, k) => [j, word[k]]));
  }
}
frustrated.push([0, 2, 4].map(j => [j, '1']));
const violated = (clauses, w) => clauses.filter(c => c.every(([place, bad]) => digits(w)[place] === bad)).length;
const E24 = states.map(w => violated(funnel, w)), E37 = states.map(w => violated(frustrated, w));
const audit = await page.evaluate(() => PNP_PHYS_DEBUG.audit);
const canonical = clauses => clauses.map(c => c.map(l => l.join(':')).sort().join(' ')).sort();
const fromMask = ({ mask, bad }) => list(6).filter(i => mask & 2 ** i).map(i => [i, bad & 2 ** i ? '1' : '0']);
equal('24 distinct funnel clauses', [new Set(canonical(funnel)).size, canonical(audit.crystal.map(fromMask))], [24, canonical(funnel)]);
equal('37 distinct glass clauses', [new Set(canonical(frustrated)).size, canonical(audit.glass.map(fromMask))], [37, canonical(frustrated)]);
check('Every clause is a Chair7: it admits 56 of 64 states', funnel.concat(frustrated).every(c =>
  states.filter(w => violated([c], w)).length === 8));
equal('Both energy tables', [audit.energies.crystal, audit.energies.glass], [E24, E37]);
equal('Funnel energy is the Hamming distance to 42', E24, states.map(w => distance(w, 42)));
equal('Glass vacuum, antipodal trap and wall', [E37[42], E37[21], E37[18]], [0, 1, 4]);
equal('42 is the only glass vacuum', states.filter(w => E37[w] === 0), [42]);
equal('Glass spectrum over E = 0 to 7 sums to 37 × 8', [list(8).map(e => E37.filter(x => x === e).length), E37.reduce((a, b) => a + b)],
  [[1, 1, 0, 9, 21, 9, 22, 1], 296]);
const others = states.filter(w => w !== 42 && w !== 21);
check('All other 62 states have energy at least 3', others.length === 62 && Math.min(...others.map(w => E37[w])) === 3);
equal('Those 62 states are the 1 to 5 bit flips of 21', others, states.filter(w => distance(w, 21) >= 1 && distance(w, 21) <= 5));
check('21 is a strict trap and 18 a plateau', flips(21).every(w => E37[w] > E37[21]) &&
  Math.min(...flips(18).map(w => E37[w])) === E37[18]);
const walls = [9, 18, 27, 36, 45, 54];
equal('Glass states with no downhill flip', states.filter(w => flips(w).every(v => E37[v] >= E37[w])), [...walls, 21, 42].sort((a, b) => a - b));
equal('Plateau energies, and the shell around 18', [walls.map(w => E37[w]), [...new Set(flips(18).map(w => E37[w]))].sort()], [Array(6).fill(4), [4, 5]]);
// Every endpoint that some strictly downhill order of single flips can reach.
const reach = [];
for (const w of [...states].sort((a, b) => E37[a] - E37[b])) {
  const down = flips(w).filter(v => E37[v] < E37[w]);
  reach[w] = down.length ? [...new Set(down.flatMap(v => reach[v]))] : [w];
}
const captured = [21, ...flips(21), 13, 19, 22, 25, 37, 52];
equal('13 listed states fall to 21 in every downhill order', [new Set(captured).size, captured.filter(w => !isDeepStrictEqual(reach[w], [21]))], [13, []]);
equal('6 plateau states never move', walls.map(w => reach[w]), walls.map(w => [w]));
const stuck = states.filter(w => !reach[w].includes(42));
check('At least 19 starts freeze at E > 0 in every downhill order', new Set([...captured, ...walls]).size === 19 &&
  [...captured, ...walls].every(w => stuck.includes(w)));
equal('Exactly 28 starts can never reach 42', stuck.length, 28);

for (const [kind, E] of [['crystal', E24], ['glass', E37]]) {
  const bad = states.filter(start => {
    const path = audit.paths[kind][start];
    return path.length !== 7 || path[0] !== start || path.slice(1).some((next, t) => {
      const now = path[t], best = Math.min(...flips(now).map(w => E[w]));
      return best < E[now] ? !flips(now).includes(next) || E[next] !== best : next !== now;
    });
  });
  equal('Steepest single flips from all 64 states · ' + kind, bad, []);
}
equal('The funnel takes all 64 states to 42 in as many ticks as wrong bits', states.map(w => {
  const path = audit.paths.crystal[w];
  return [path[6], path.indexOf(42)];
}), states.map(w => [42, distance(w, 42)]));
equal('Crystal endpoints', audit.basins.crystal, { 42: 64 });
equal('Glass endpoints', audit.basins.glass, states.reduce((c, w) => {
  const end = audit.paths.glass[w][6];
  return { ...c, [end]: (c[end] || 0) + 1 };
}, {}));
equal('Steepest descent splits the glass 29 + 28 + 7', audit.basins.glass, { 9: 1, 18: 1, 21: 28, 27: 1, 36: 1, 42: 29, 45: 1, 54: 2 });
check('Every glass path has stopped by tick 6', states.every(w => reach[audit.paths.glass[w][6]].length === 1 && [...walls, 21, 42].includes(audit.paths.glass[w][6])));
equal('21 and 18 stay put in the glass', [21, 18].map(w => audit.paths.glass[w]), [Array(7).fill(21), Array(7).fill(18)]);

const loads = [1n, 2n, 3n, 4n].map(k => 64n ** k);
equal('Proper-time rates and loads', audit.depths, loads.map((load, i) => ({
  K: i + 1, folded: 64, brute: Number(load), foldedRate: [64, 64, 64, 64][i], bruteRate: Number(4096n / load) })));
equal('Branching rates [64, 1, 0, 0]', audit.depths.map(d => d.bruteRate), [64, 1, 0, 0]);
equal('Branching saturates at K = 2', loads.indexOf(4096n), 1);

const maps = await page.evaluate(() => {
  const { oracle, exchange, worldline, pack } = PNP_PHYS_DEBUG;
  const n = Array.from({ length: 64 }, (_, i) => i);
  return { oracle: n.map(oracle), table: n.flatMap(w => n.map(r => exchange(w, r))),
    line: Array.from({ length: 65 }, (_, t) => [...worldline(t), pack(...worldline(t))]) };
});
equal('Oracle table', maps.oracle, states.map(w => w === 42 ? 42 : w === 63 ? 0 : w + 1));
equal('One collision, 63 images and no preimage for 43', [new Set(maps.oracle).size, states.filter(w => maps.oracle[w] === 42),
  states.filter(y => !maps.oracle.includes(y)), audit.preimages.filter(c => c === 2).length], [63, [41, 42], [43], 1]);
const at = (w, r) => maps.table[w * 64 + r];
const xor = (a, b) => list(6).reduce((s, i) => s + (digits(a)[i] !== digits(b)[i] ? 2 ** i : 0), 0);
check('Cooling swaps and applies XOR 42 on all 4096 pairs, and squares to the identity', states.every(w => states.every(r => {
  const [s, q] = at(w, r);
  return s === xor(r, 42) && q === xor(w, 42) && isDeepStrictEqual(at(s, q), [w, r]);
})));
equal('Cooling is a bijection of 4096 pairs', new Set(maps.table.map(String)).size, 4096);
check('A cold bath sends every state to 42 and uses all 64 radiation states', states.every(w => at(w, 0)[0] === 42) &&
  new Set(states.map(w => at(w, 0)[1])).size === 64);
equal('Radiated photons equal the funnel energy', states.map(w => distance(at(w, 0)[1], 0)), E24);

const walk = [[0, 0]];
while (walk.length < 65) {
  const [w, r] = walk[walk.length - 1];
  walk.push([w === 63 ? 0 : w + 1, r === 63 ? 0 : r + 1]);
}
equal('Causal worldline and addresses', maps.line, walk.map(([w, r]) => [w, r, 64 * w + r]));
equal('Step 42 lands at (42, 42) = 2730 = 0xAAA', maps.line[42], [42, 42, 0xAAA]);
equal('The answer is met once per lap, never at (42, 0) = 2688', [maps.line.slice(0, 64).filter(([w]) => w === 42).length,
  maps.line.some(([, , address]) => address === 2688), maps.line[64]], [1, false, [0, 0, 0]]);
await stopOnFailure();

const read = (p = page) => p.locator('#readouts dd').allTextContents();
const state = (p = page) => p.evaluate(() => PNP_PHYS_DEBUG.state);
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
const stills = [6, 3, 41, 42, 2], maxima = [6, 3, 63, 63, 2];
const keys = ['0 · 1', '64 · 0', 'wt(3) = 2', '2730', 't = 42 → 2730'];
const marks = (prefix, p = page) => p.evaluate(prefix =>
  TRV.solids[0].marks().map(m => m.key).filter(key => key?.startsWith(prefix)), prefix);
const handle = page.locator('#stageHandle');
for (const [i, card] of cards.entries()) {
  const scene = 'Scene ' + (i + 1), first = i === 1 ? 1 : 0;
  check(scene + ' plays from the card', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'),
    () => PNP_PHYS_DEBUG.state));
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
  equal(scene + ' dragging the ring moves the slider', [dragged > 0, Number(await page.inputValue('#slider'))], [true, dragged + first]);
  await slide('#slider', stills[i] + first);
  equal(scene + ' synchronized slider, clock and handle',
    [Number(await page.inputValue('#tick')), (await state()).n, Number(await handle.getAttribute('aria-valuenow'))], Array(3).fill(stills[i]));
  check(scene + ' the ring sits on the active mark', await page.evaluate(() => {
    const m = TRV.solids[0].marks().find(m => m.key === 'active'), r = document.querySelector('#stageHandle').getBoundingClientRect();
    return Math.hypot(r.left + r.width / 2 - m.x, r.top + r.height / 2 - m.y) < 1;
  }));
  equal(scene + ' key readout', (await read())[0], keys[i]);
  if (i === 0) {
    for (const start of [0, 18, 20, 21, 41, 42, 63]) {
      await slide('#w0', start);
      for (const t of [0, 3, 6]) {
        await slide('#slider', t);
        const a = audit.paths.crystal[start][t], b = audit.paths.glass[start][t];
        equal('Energies from w₀ = ' + start + ' at t = ' + t, [await result(), (await read())[0]],
          ['E₂₄(' + a + ') = ' + E24[a] + ' · E₃₇(' + b + ') = ' + E37[b], E24[a] + ' · ' + E37[b]]);
      }
      equal('Glass ball from w₀ = ' + start, (await marks('glass-')).at(-1), 'glass-' + audit.paths.glass[start][6]);
    }
    await pressStop('[data-start="21"]');
    equal('Funnel route and glass trap from 21', (await read()).slice(1, 6), ['21 → 20 → 22 → 18 → 26 → 10 → 42', '21',
      '64 / 64 → 42', '29 → 42 · 28 → 21 · 7 → walls', '(0, 1, 4)']);
  } else if (i === 1) {
    for (const k of list(4)) {
      await pressStop('[data-tick="' + k + '"]');
      const rows = await read();
      equal('Depth ' + (k + 1), [rows[0], ...rows.slice(1, 5)], ['64 · ' + [64, 1, 0, 0][k], '[64, 64, 64, 64]', '[64, 1, 0, 0]',
        '64 · ' + 64 ** (k + 1), '1/' + 64 ** (k + 1)]);
      check('Horizon state ' + (k + 1), rows[5].includes(['Below the horizon', 'At the horizon', 'Frozen', 'Frozen'][k]));
      equal('Clock shows K', await page.locator('#tau').textContent(), k + 1 + ' / 4');
    }
  } else if (i === 2) {
    for (const w of [0, 21, 41, 42, 43]) {
      await pressStop('[data-tick="' + w + '"]');
      const radiation = xor(w, 42), y = maps.oracle[w], rows = await read();
      equal('Collision and cooling at ' + w, [await result(), rows[0], rows[2], rows[3], rows[5], rows[6]],
        ['f(' + w + ') = ' + y + ' · Φ(' + w + ', 0) = (42, ' + radiation + ')', 'wt(' + radiation + ') = ' + E24[w],
          '63 / 64', '43', '(' + w + ', 0)', '64 / 64']);
      equal('Input and output marks at ' + w, [await marks('input-'), await marks('output-')], [['input-' + w], ['output-' + radiation]]);
    }
  } else if (i === 3) {
    for (const [t, address, hex] of [[0, 0, '0x000'], [21, 1365, '0x555'], [42, 2730, '0xAAA'], [63, 4095, '0xFFF']]) {
      await pressStop('[data-tick="' + t + '"]');
      equal('Worldline at step ' + t, (await read()).slice(0, 5),
        [String(address), '(' + t + ', ' + t + ')', hex, '(42, 42) = 2730', '(42, 0) = 2688']);
      equal('Answer and shortcut marks at ' + t, await marks('helix-'), ['helix-shortcut', 'helix-answer']);
    }
  } else {
    for (const [t, text] of ['E₃₇(21) = 1', 'Δτ(K = 3) = 0', 't = 42 → 2730'].entries()) {
      await pressStop('[data-tick="' + t + '"]');
      equal('Guardrail ' + (t + 1), [await result(), ...(await read()).slice(1)],
        [text, 'E(42) = 0 · E(21) = 1', '3', '[64, 1, 0, 0]', '2730 · 2688']);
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
  equal(lang + ' switch keeps the card and step', [(await state()).card, (await state()).n], [cards[4], 2]);
  equal(lang + ' title', await page.locator('#title').textContent(), lang === 'zh' ? '三道护栏 · 同一个 4096' : 'Three guardrails · one 4096');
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
  for (const [kind, token] of Object.entries(evidence)) {
    const expected = 'rgb(' + tokens[token].slice(1).match(/../g).map(hex => parseInt(hex, 16)).join(', ') + ')';
    equal(lang + ' evidence color ' + kind, await drawer.locator('.lean.' + kind + ' .ok').evaluate(el => getComputedStyle(el).color), expected);
  }
  equal(lang + ' theory targets', await drawer.locator('footer a:visible').evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))),
    ['../' + section(lang), '../' + ledger(lang)]);
  await page.keyboard.press('Escape');
  check(lang + ' Escape closes the drawer, restores the app and refocuses the opener', await page.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.getElementById('infoBtn');
  }));
}
await stopOnFailure();

// Labels, HUD bands, ring and both path colors in one frame.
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
  check(name + ' keeps its labels and the ring in the free band', m.count >= 2 && m.ring, JSON.stringify(m));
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
    equal(name + ' declared still and readout', [(await state(still)).n, (await read(still))[0]], [stills[i], keys[i]]);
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
  return [query.get('embed'), query.get('preset'), PNP_PHYS_DEBUG.state.card, TRV.figure];
}), ['1', cards[0], cards[0], true]);
await plain.context().close();
await stopOnFailure();

// stageFirstChecks visits every card but measures the lit solid on one, so
// the other four get their own solid check.
await T.goto(book, id, '?lang=zh');
for (const preset of cards.slice(1)) await solidChecks(T, book, id, page, { preset, rest: false });
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
check('No console, page, request or HTTP errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
