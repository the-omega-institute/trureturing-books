import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, openStill, overflowX, playsAfter, session, settle, solidPixels, stageFirstChecks,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'why-pure-light-feels-real-rigidity-sandbox';
const ids = [
  'impedance-4to4-and-fermi-2016-pauli-wall',
  'daydream-zero-surprise-vs-chair7-seven-eighths-otherness',
  'bijective-wake-escape-zero-of-64-local-undo',
  'folded-knot-lived-ticks-vs-unfolded-flash-zero',
  'four-pillars-of-reality-and-qualia-horizon',
];
const frames = [16, 2, 44, 4, 4], ends = [32, 7, 65, 4, 4];
const T = await session();
const { page, check } = T;
const eq = (label, actual, expected) => check(label, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 550));
const range = n => Array.from({ length: n }, (_, i) => i);
const words = range(64);

await stageFirstChecks(T, book, id, { solid: true });
await T.goto(book, id, '?lang=en');
await settle(page);

const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
eq('Shared screen tokens and aliases throughout the lab', await page.evaluate(screen => {
  const differences = [];
  for (const selector of [':root', '#app', '#stage', '#drawer']) {
    const style = getComputedStyle(document.querySelector(selector));
    for (const [key, expected] of Object.entries(screen)) {
      const alias = key === 'stage' ? '--stage-bg' : '--' + key;
      for (const name of ['--tr-' + key, alias]) {
        const actual = style.getPropertyValue(name).trim();
        if ((name !== alias || actual) && actual !== expected) differences.push([selector, name, actual]);
      }
    }
  }
  return differences;
}, tokens), []);

check('Five direct children in order and the comparison strip outside the stage', await page.evaluate(() => {
  const childrenMatch = (selector, order) => {
    const children = document.querySelector(selector)?.children;
    return children?.length === order.length && order.every((item, i) => children[i].matches(item));
  };
  return childrenMatch('div.app.lab#app', [
    'header.top', 'aside.col.deck#rail', 'main.center', 'aside.col.side', 'footer.rail',
  ]) && childrenMatch('main.center', ['#stage', '#tour', '.strip']) &&
    document.querySelector('#drawer').parentElement === document.body;
}));
eq('Brand, chapter and ledger', await page.evaluate(() => [
  document.querySelector('.brand .logo').dataset.text,
  ...Array.from(document.querySelectorAll('.status .pill'), el => el.textContent.trim()),
]), ['OMEGA//REALITY-RIGIDITY-42', '§39.24', 'A231']);
eq('Stage decorations, controls and readouts', await page.evaluate(() => [
  '#rail .presets.cards#presets', '#rail #presetNote', '#stage canvas', '#stage .scan', '#stage .vig',
  ...['tl', 'tr', 'bl', 'br'].map(c => '#stage .bracket.' + c), '#stage .hud-tl', '#stage .hud-tr',
  '#stage .hud-bl', '#stage button.handle.thumb-hide#stageHandle', '.side dl.ro#readouts',
  '.side #evidence button.chip#infoBtn', '#drawer > .sheet[role="dialog"][aria-modal="true"]',
].filter(selector => !document.querySelector(selector))), []);
eq('Only one theory opener', await page.locator('#infoBtn').count(), 1);
eq('Theory is the sole button inside the evidence panel', await page.locator('#evidence button').evaluateAll(
  buttons => buttons.map(el => el.id)), ['infoBtn']);
eq('Four visible evidence tiers', await page.locator('#evidence .lean:visible').evaluateAll(boxes =>
  boxes.filter(el => el.checkVisibility({ opacityProperty: true, visibilityProperty: true })).map(el => el.className)),
  ['lean num', 'lean model', 'lean argued', 'lean open']);
eq('Exactly five experiments', await page.locator('[data-preset]').evaluateAll(buttons =>
  buttons.map(b => b.dataset.preset)), ids);
eq('Desktop deck has two columns', await page.locator('#presets').evaluate(el =>
  new Set(Array.from(el.children, b => b.offsetLeft)).size), 2);

for (const lang of ['en', 'zh']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await page.click('#infoBtn');
  const sheet = page.locator('#drawer .sheet');
  check(lang + ' modal is centered, focused and isolates the lab', await sheet.evaluate(el => {
    const app = document.getElementById('app'), r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && Math.abs(r.left + r.right - innerWidth) < 8 &&
      Math.abs(r.top + r.bottom - innerHeight) < 8 && app.inert && app.getAttribute('aria-hidden') === 'true' &&
      el.contains(document.activeElement) && document.activeElement === el.querySelector('button');
  }));
  check(lang + ' figure disclaimer', (await sheet.innerText()).includes(
    lang === 'en' ? 'This figure is not a proof' : '这幅图不是证明'));
  check(lang + ' no duplicate element IDs while the modal is open', await page.evaluate(() => {
    const ids = Array.from(document.querySelectorAll('[id]'), el => el.id);
    return new Set(ids).size === ids.length;
  }));
  if (lang === 'en') {
    eq('English drawer and lab have no Chinese text', await cjkLeftovers(page), []);
    eq('English labels and tooltips', await page.locator('[title], [aria-label]').evaluateAll(els =>
      els.flatMap(el => [el.title, el.getAttribute('aria-label')].filter(s => /\p{Script=Han}/u.test(s)))), []);
  }
  await page.keyboard.press('Shift+Tab');
  check(lang + ' reverse wrap reaches the last visible link',
    await sheet.locator('a:visible').last().evaluate(node => node === document.activeElement));
  await page.keyboard.press('Tab');
  check(lang + ' forward wrap returns to Close',
    await sheet.locator('button').first().evaluate(node => node === document.activeElement));
  await page.keyboard.press('Escape');
  check(lang + ' Escape restores interaction and returns focus', await page.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.getElementById('infoBtn');
  }));
}
await page.click('[data-lang-set="en"]');

// Count exchange orbits. A singleton only contributes a symmetric vector.
// A two-element orbit contributes one sum and one difference.
const exchange = new Map();
for (const x of words) for (const y of words) {
  const key = x <= y ? 64*x + y : 64*y + x;
  exchange.set(key, (exchange.get(key) ?? 0) + 1);
}
const bosons = exchange.size;
const fermions = [...exchange.values()].filter(n => n === 2).length;
const diagonal = words.filter(x => exchange.get(65*x) === 1).length;
const surprise = range(8).map(contact => range(8).map(prediction =>
  range(3).reduce((residual, bit) => {
    const weight = 2 ** bit;
    return residual + weight * Math.abs(Math.floor(contact/weight) % 2 - Math.floor(prediction/weight) % 2);
  }, 0)));
const surprises = surprise.flat().filter(n => n !== 0).length;

// The centered rotation cycles the three noncentral digits of each quaternary
// cell. Read base-four digits as a string to avoid depending on the bit layout
// chosen by the page to implement the pair of three-bit planes.
const rotate = word => parseInt([...word.toString(4).padStart(3, '0')].map(d => '1320'[d]).join(''), 4);
const tick = ([u, a, b, c], control) => [rotate(u ^ control), c, a ^ control, b];
const start = [42, 0, 0, 0];
const first = tick(start, 21);
const second = words.map(control => tick(first, control));
const restores = words.filter(control => second[control][0] === start[0]);
const clears = words.filter(control => second[control][3] === start[3]);
const interval = (f, b) => (f + b) ** 2 - (f - b) ** 2;
const changes = samples => {
  const runs = [];
  for (const sample of samples) if (runs.at(-1) !== sample) runs.push(sample);
  return Math.max(0, runs.length - 1);
};
const frozen = [7, 7, 7, 7], distinct = [1, 2, 4, 7];

const samples = [frozen, distinct, [2], [1, 1, 2, 1], [3, 3, 0, 0, 7, 7, 3, 3]];
const { audit, modes, pairs, wake, counts, intervals } = await page.evaluate(({ start, first, second, samples }) => {
  const d = window.PURE_LIGHT_REALITY_DEBUG;
  const words = Array.from({ length: 64 }, (_, i) => i);
  const triples = words.slice(0, 8);
  return {
    audit: d.audit,
    modes: words.map(x => words.map(y => {
      const { symmetric, antisymmetric } = d.pairState(x, y);
      return Number(symmetric) + 2 * Number(antisymmetric);
    })),
    pairs: triples.map(contact => triples.map(prediction => d.surpriseResidual(prediction, contact))),
    wake: {
      first: d.wakeStep(start, 21),
      second: words.map(c => d.wakeStep(first, c)),
      reversed: second.map((output, c) => d.undoWake(output, c)),
      rotation: words.map(w => d.rotate42(w)),
      // Vary all six input bits of each of the three radiation registers, including nonzero r₃.
      probes: words.map(w => d.wakeStep([w, w ^ 7, 63 - w, w ^ 42], 0)),
      permutationSizes: words.map(c => {
        const states = words.map(w => d.wakeStep([w, w, w, w], c));
        return [0, 1, 2, 3].map(j => new Set(states.map(s => s[j])).size);
      }),
    },
    counts: samples.map(xs => d.livedTicks(xs)),
    intervals: words.map(w => d.properTimeSq(w >> 3, w & 7)),
  };
}, { start, first, second, samples });
const { pairOrbit: contact, surprise: other, wake: escape, ticks } = audit;
const index = 1 + [...start[0].toString(2)].filter(bit => bit === '1').length;
eq('Two stationary samples with the same three occupied inner bits', audit.indices, [index, index]);
eq('Every exchange orbit has one representative and a singleton has no antisymmetric vector', modes,
  words.map(x => words.map(y => {
    const key = 64 * x + y;
    return exchange.has(key) ? (exchange.get(key) === 1 ? 1 : 3) : 0;
  })));
eq('Pauli wall over all exchange orbits',
  [contact.total, contact.bosons, contact.fermions, contact.diagonalForbidden, contact.amplification],
  [words.length ** 2, bosons, fermions, diagonal, 2 ** 4]);
eq('All 64 external three-bit residuals', pairs, surprise);
eq('8/8 compliant predictions in the closed loop', pairs.map((row, i) => row[i]), Array(8).fill(0));
eq('External contact leaves seven of eight apertures open',
  [other.closed, other.externalNonzero, other.total, other.externalNonzero / other.total],
  [0, surprises, surprise.flat().length, 7 / 8]);
eq('First control moves 21 into r₂', [wake.first, escape.first], [first, [0, 0, 21, 0]]);
eq('Rotation about 42 on all three cells', wake.rotation, words.map(rotate));
eq('All 64 second controls', wake.second, second);
eq('Global inverses recover all four registers', wake.reversed, words.map(() => first));
eq('Each register advances to its own destination', wake.probes,
  words.map(w => tick([w, w ^ 7, 63 - w, w ^ 42], 0)));
eq('At tick two only 42 restores the observer and no control clears r₃',
  [escape.restoringControls, escape.clearedControls, second[42]], [restores, clears.length, [42, 0, 42, 21]]);
// At fixed c the observer and r₁ are independently permuted. The remaining
// two words move unchanged, giving a product of four 64-element permutations.
eq('Each word is permuted at every fixed control', wake.permutationSizes, words.map(() => [64, 64, 64, 64]));
eq('Size of the global state space', escape.stateCount, 64 ** 4);
eq('Null flash and folded endpoint intervals', [ticks.flash, ticks.folded], [interval(4, 0), interval(2, 2)]);
eq('Intervals for every forward/backward count through seven', intervals,
  words.map(w => interval(Math.floor(w / 8), w % 8)));
eq('Count changes, including repeats and returns', counts, samples.map(changes));
eq('Frozen and changing snapshots', [ticks.frozen, ticks.distinct], [changes(frozen), changes(distinct)]);

async function choose(i) {
  const key = ids[i], button = page.locator('[data-preset="' + key + '"]');
  check('Card ' + (i + 1) + ' plays on selection', await playsAfter(page, () => button.click(),
    () => window.PURE_LIGHT_REALITY_DEBUG.state));
  // Avoid scrolling the stage out of the viewport to pause.
  await page.locator('#play').evaluate(b => {
    if (b.getAttribute('aria-pressed') === 'true') b.click();
  });
  const still = frames[i];
  eq(key + ' declares a frame on its timeline',
    [await button.getAttribute('data-still'), await page.locator('#lam').getAttribute('max')],
    [String(still), String(ends[i])]);
  const handle = page.locator('#stageHandle');
  await handle.press('End');
  await settle(page);
  await handle.press('ArrowLeft');
  await settle(page);
  const dial = i === 1 ? '#prediction' : '#dial';
  eq(key + ' handle steps both sliders', [await handle.getAttribute('aria-valuenow'),
    await page.locator('#lam').inputValue(), await page.locator(dial).inputValue()], Array(3).fill(String(ends[i] - 1)));
  await page.locator(dial).fill(String(still));
  await settle(page);
  eq(key + ' pauses at the declared frame', await page.evaluate(() => {
    const { card, t, playing } = window.PURE_LIGHT_REALITY_DEBUG.state;
    return [card, t, playing];
  }), [key, still, false]);
  const stats = await solidPixels(page);
  check(key + ' has shaded geometry', stats?.share > 0 && stats.spread > 0.04, JSON.stringify(stats));
  check(key + ' has a visible collar at the handle', await handle.evaluate(el => {
    const ring = TRV.solids[0].marks().find(m => m.kind === 'ring' && m.key === 'collar');
    const rect = el.getBoundingClientRect();
    return ring && !ring.hidden && rect.width > 0 && rect.height > 0 &&
      Math.hypot(ring.x - rect.left - rect.width / 2, ring.y - rect.top - rect.height / 2) < 2;
  }));
  eq(key + ' in English', await cjkLeftovers(page), []);
}
const read = async (...keys) => page.evaluate(keys =>
  keys.map(key => document.getElementById(key)?.textContent.trim()), keys);
const has = (name, text, values) => check(name, values.every(value => text.includes(value)), text);

const set = async (selector, n) => {
  await page.locator(selector).fill(String(n));
  await settle(page);
};
const marker = key => page.evaluate(key => {
  const m = TRV.solids[0].marks().find(m => m.key === key);
  return m ? [m.x, m.y] : null;
}, key);
await choose(0);
eq('Matching slow-light refractive indices, exchange counts, forbidden diagonal and multirate factor',
  await read('match', 'split', 'diagonal', 'gain'),
  ['4 : 4 = 1 : 1', (bosons + fermions) + ' = ' + bosons + ' + ' + fermions, '0 / ' + diagonal, '2⁴ = 16×']);
const handle = page.locator('#stageHandle');
const rect = await handle.boundingBox(), x = rect.x + rect.width / 2, y = rect.y + rect.height / 2;
await page.mouse.move(x, y);
await page.mouse.down();
await page.mouse.move(x + 60, y);
await page.mouse.up();
await settle(page);
const moved = Number(await handle.getAttribute('aria-valuenow'));
check('Dragging the projected amber handle moves both sliders',
  moved > frames[0] && moved === Number(await page.locator('#dial').inputValue()) &&
  moved === Number(await page.locator('#lam').inputValue()));
eq('The wall still excludes all diagonal states after dragging', await read('diagonal'), ['0 / ' + diagonal]);
// The finger approaches the wall and retreats to the same side of it.
const finger = [];
for (const frame of [0, 16, 32]) {
  await set('#lam', frame);
  finger.push((await marker('collar'))[0]);
}
check('The projected fingertip reverses at contact', finger[1] > finger[0] + 10 &&
  Math.abs(finger[2] - finger[0]) < 1, JSON.stringify(finger));

await choose(1);
eq('Chair7 and self-loop frequencies', await read('otherness', 'compliant'), [surprises + ' / 64 = 7 / 8', '8 / 8']);
await page.click('#stops [data-tick="5"]');
eq('Matching the fixed boundary selects the missing corner', await read('residual', 'dreamError'), ['0', '0']);
await page.click('#stops [data-tick="4"]');
eq('Flipping one prediction bit leaves the dream unchanged', await read('residual', 'dreamError'), ['1', '0']);
for (const external of [5, 0, 7]) {
  await set('#contact', external);
  for (const prediction of [external, (external + 1) % 8, 2]) {
    await set('#prediction', prediction);
    eq('Only the external residual can change at contact ' + external + ', prediction ' + prediction,
      [await page.locator('#contact').inputValue(), ...await read('residual', 'dreamError')],
      [String(external), String(surprise[external][prediction]), '0']);
  }
}

await choose(2);
eq('Observer restoration and far-field undo counts', await read('restoring', 'cleared'),
  [restores.join(', '), clears.length + ' / 64']);
const farField = await marker('wake');
check('The outer wake is drawn', farField !== null);
for (const [frame, state] of [[0, start], [1, first], [2, second[0]], [44, second[42]], [65, second[63]]]) {
  await set('#lam', frame);
  eq('Four registers at frame ' + frame, await read('registers'), ['(' + state.join(', ') + ')']);
  if (frame >= 2) eq('The far-field pulse stays put at control ' + (frame-2), await marker('wake'), farField);
}

await choose(3);
eq('Proper time and lived changes appear separately', await read('flash', 'folded', 'proper', 'frozen', 'distinct'),
  [interval(4, 0), interval(2, 2), Math.sqrt(interval(2, 2)), changes(frozen), changes(distinct)].map(String));
for (const [step, [f,b]] of [[0,0],[1,0],[2,0],[2,1],[2,2]].entries()) {
  await set('#lam', step);
  eq('Light-clock step ' + step, await read('flash', 'folded', 'frozen', 'distinct'),
    [interval(step, 0), interval(f,b), changes(frozen.slice(0,step)), changes(distinct.slice(0,step))].map(String));
}
await choose(4);
const [pillars, result] = await read('pillars', 'stageResult');
has('All four numerical witnesses survive in the synthesis', pillars.replace(/\s+/g, ''),
  ['1:1', surprises / 8 + '/8', clears.length + '/64', String(interval(2, 2))]);
check('The last frame marks the open question', result.includes('OPEN'), result);
const pillarX = [];
for (const [i, value] of ['1:1', '7/8', '0/64', 'Δτ²=16'].entries()) {
  await set('#lam', i);
  const [name] = await read('stageResult');
  check('Pillar ' + (i+1) + ' cites its own witness', name.replace(/\s+/g, '').includes(value), name);
  pillarX.push((await marker('collar'))[0]);
}
check('The selection visits four separate pillars in order', new Set(pillarX.map(x => Math.round(x))).size === 4, JSON.stringify(pillarX));
await set('#lam', 4);
const evidence = selector => page.locator('#evidence .' + selector).innerText();
has('Stability literature stays in ARGUED', await evidence('argued'), ['Dyson', 'Lenard', 'Lieb', 'Thirring']);
check('The finite model boundary is explicit', /finite/i.test(await evidence('model')));
check('The phenomenal question remains open', /Chalmers/i.test(await evidence('open')) &&
  /qualia|hard problem/i.test(await evidence('open')));
eq('No horizontal overflow', await overflowX(page), 0);

const stillReadouts = [
  ['diagonal', '0 / ' + diagonal], ['residual', String(surprise[5][2])],
  ['registers', '(' + second[42].join(', ') + ')'], ['distinct', String(changes(distinct))],
  ['pillars', '1 : 1 · 7 / 8 · 0 / 64 · Δτ² = 16'],
];
for (const lang of ['zh', 'en']) {
  const stillResults = [
    (lang === 'zh' ? '接触 · 同模共占' : 'Touch · Same-mode pairs') + ' 0 / 64 · 2⁴ = 16×',
    (lang === 'zh' ? '梦' : 'Dream') + ' 0 · ε₃ = 5 ⊕ 2 = 7',
    'c₂ = 42 · (42, 0, 42, 21) · r₃ = 21',
    'Δτ² = 0 ↔ 16 · ' + (lang === 'zh' ? '变化拍' : 'Lived ticks') + ' 0 ↔ 3',
    lang === 'zh' ? 'MODEL 四项约束 · OPEN 感质从何而来？' : 'MODEL · Four pillars / OPEN · Qualia',
  ];
  for (const [i, key] of ids.entries()) {
    const still = await openStill(T, book, id, key, lang);
    const label = lang + ' still ' + key;
    eq(label + ' print frame', await still.evaluate(() => {
      const { card, t, playing } = window.PURE_LIGHT_REALITY_DEBUG.state;
      return [card, t, playing, document.getElementById('stageHandle').getClientRects().length];
    }), [key, frames[i], false, 0]);
    const [selector, expected] = stillReadouts[i];
    eq(label + ' print readout', (await still.locator('#' + selector).textContent()).trim(), expected);
    const hud = still.locator('#stageResult');
    check(label + ' shows the result', await hud.isVisible());
    eq(label + ' visible stage result', (await hud.innerText()).trim().replace(/\s+/g, ' '), stillResults[i]);
    await still.context().close();
  }
}
eq('No browser errors', T.errors, []);
await T.finish();
