import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, settle, openStill, overflowX, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry', ID = 'multi-observer-96bit-throat-driver-simulation-sandbox';
const ids = [
  'dual-observer-96bit-lightcone-and-rewind',
  'four-kernel-firewalls-and-anti-teleport-guard',
  'intent-compiler-kinematic-bandwidth-dilation',
  'pluggable-throat-driver-hotswap-24bit',
  'arbitrary-96bit-multi-agent-time-reversal-lab',
];
const T = await session();
const { check, page } = T;
const eq = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const state = p => p.evaluate(() => window.MULTI96_DEBUG.state);
const range = n => Array.from({ length: n }, (_, i) => i);
const vacuum = Array(8).fill(2688);
const seed = [123, 2730, 4095, 42, 1024, 511, 3333, 77];
const controls = [63, 42, 0, 17, 33, 5, 21, 9];

// Independent bit columns in little-endian order. Compute parity by addition
// and route each wire from the neighboring boundary before packing any words.
const bits = (value, n) => [...value.toString(2).padStart(n, '0')].reverse().map(Number);
const word = a => parseInt(a.slice().reverse().join(''), 2);
const now = h => Math.floor(h / 8) % 8;
function cell(h, ext, d) {
  const b = bits(h, 12), e = bits(ext, 3), input = bits(d, 6);
  const n = b.slice(3, 6);
  const force = n.map((_, i) => {
    const a = n[(i+1)%3], c = n[(i+2)%3];
    return [0, 1, a, 1 - a*c][word(b.slice(6+2*i,8+2*i))];
  });
  const throat = input.map((v, j) => (v + b[6+j]) % 2);
  // For pair (low,high), R₄₂ produces (1−high, low XOR high).
  const rotated = [0,2,4].flatMap(j => [1-throat[j+1], (throat[j]+throat[j+1])%2]);
  return word([...n, ...force.map((v, i) => (v+b[i]+e[i])%2), ...rotated]);
}
function nextWorld(w, ds) {
  const snapshot = w.map(h => bits(now(h), 3));
  return w.map((h, i) => {
    const x = snapshot[i ^ 1], y = snapshot[i ^ 2], z = snapshot[i ^ 4];
    const incoming = [(x[1]+y[0]+z[2])%2, (x[0]+y[2]+z[0])%2, (x[2]+y[1]+z[1])%2];
    return cell(h, word(incoming), ds[i]);
  });
}
function nested([a, b], ext) {
  const s = cell(cell(b, now(a), 0), now(a), 0);
  return [cell(a, ext, Math.floor(s / 64) ^ 42), s];
}
const card = i => '[data-preset="' + ids[i] + '"]';
async function act(action) {
  await action;
  await settle(page);
  return state(page);
}
const click = s => act(page.click(s));
const fill = (s, n) => act(page.locator(s).fill(String(n)));
const choose = (s, n) => act(page.selectOption(s, String(n)));
const key = k => act(page.locator('#stageHandle').press(k));
async function offscreenPreset() {
  const p = await T.open(BOOK, ID, '?embed=1&lang=en', {
    viewport: { width: 334, height: 500 }, reducedMotion: 'reduce'
  });
  await settle(p);
  const preset = ids[1];
  const button = p.locator('[data-preset="' + preset + '"]');
  const stage = p.locator('#stage');
  const intersection = () => stage.evaluate(el => new Promise(resolve => {
    const observer = new IntersectionObserver(([entry]) => {
      observer.disconnect();
      resolve(entry.isIntersecting);
    });
    observer.observe(el);
  }));
  const renderer = () => stage.evaluate(el => {
    const sc = window.TRV.solids[0];
    return [el.getBoundingClientRect().bottom <= 0, sc.parked(), sc.contexts];
  });
  await button.evaluate(el => el.scrollIntoView({ block: 'start' }));
  check('334×500 full embed scrolled past the stage', !(await intersection()));
  const [above, parked, contexts] = await renderer();
  check('Visible frame parked before the preset click', above && parked && contexts > 0);
  await button.click();
  await settle(p);
  const selected = await state(p);
  eq('Offscreen preset click changes state without recreating WebGL',
    [selected.card, selected.tick, ...await renderer()], [preset, 3, true, true, contexts]);
  await p.locator('#tick').evaluate(input => {
    input.value = '2';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await settle(p);
  eq('Offscreen clock changes state without recreating WebGL',
    [(await state(p)).tick, ...await renderer()], [2, true, true, contexts]);
  await stage.evaluate(el => el.scrollIntoView({ block: 'start' }));
  check('Stage re-enters the viewport', await intersection());
  await settle(p);
  const resumed = await state(p);
  eq('One context resumes the latest preset and clock',
    [resumed.card, resumed.tick, ...await renderer()], [preset, 2, false, false, contexts + 1]);
  await p.context().close();
}

await offscreenPreset();
await T.goto(BOOK, ID, '?lang=en');
await settle(page);

const vectors = [seed, vacuum, ...range(96).map(k => range(8).map(i => i === Math.floor(k / 12) ? 2 ** (k % 12) : 0))];
const pairs = range(64).map(i => [i * 63, (i * 151 + 1361) % 4096]);
const audit = await page.evaluate(({ vectors, controls, pairs }) => {
  const m = window.MULTI96_DEBUG;
  const forward = vectors.map(w => m.stepCubeWorld8(controls, w));
  const twoLayers = pairs.map((v, i) => m.stepCoupled2Layer(i % 8, v));
  const boundary = m.stepCubeWorld8(controls, vectors[0])[0];
  return {
    permutations: [m.swapXY3(7), m.swapYZ3(7), m.rotL3(7), m.swapXY3(1), m.rotL3(1),
      m.swapXY3(m.swapYZ3(1)), m.swapYZ3(m.swapXY3(1))],
    exception: m.compileIntentMinTax(64, 0, 0, 7),
    targets: [0, 42].map(d => (m.stepCell(0, 0, m.stepCell(0, d, 64)) >> 3) & 7),
    forward, backward: forward.map(w => m.invertCubeWorld8(controls, w)),
    twoLayers, unwound: twoLayers.map((v, i) => m.invertCoupled2Layer(i % 8, v)),
    locked: [boundary, boundary ^ 1, boundary ^ 8].map(h =>
      m.guard(vectors[0][0], m.neighborFluxNow3(vectors[0], 0), h)),
    intents: pairs.map(([h], i) => m.compileIntentMinTax(h, i % 8, Math.floor(i / 8), (i + 1) % 8)),
  };
}, { vectors, controls, pairs });
eq('Common fixed point 7, equal outputs on 1 and noncommuting orders', audit.permutations, [7,7,7,2,2,2,4]);
eq('Non-vacuum H=64 target 7', [audit.exception.validCount, audit.exception.bestD,
  audit.exception.minTax, audit.targets], [12,0,0,[7,4]]);
eq('96 independent input bits follow the specified neighbor wiring', audit.forward, vectors.map(v => nextWorld(v, controls)));
eq('inverse reads flux from the next past slice', audit.backward, vectors);
eq('nested driver runs two inner steps before feedback', audit.twoLayers, pairs.map((p, i) => nested(p, i % 8)));
eq('inverse holds the recovered macro input across both substeps', audit.unwound, pairs);
eq('guards permit genuine transitions and reject both forged slices', audit.locked, ['allow', 'past', 'now']);
function intent(h, ext, following, target) {
  const fibers = range(64).filter(d => now(cell(cell(h, ext, d), following, 0)) === target);
  const tax = d => d.toString(2).split('1').length - 1;
  const bestD = fibers.slice().sort((a, b) => tax(a) - tax(b))[0];
  return { bestD, minTax: tax(bestD), validCount: fibers.length, fibers };
}
eq('all control fibers and minima with changing external fields', audit.intents,
  pairs.map(([h], i) => intent(h, i % 8, Math.floor(i / 8), (i + 1) % 8)));
// The interaction scenarios depend on these transitions being correct.
if (T.results.some(result => !result.ok)) await T.finish();
for (const lang of ['zh', 'en']) {
  await click('[data-lang-set="' + lang + '"]');
  eq(lang + ' standalone breadcrumb', await page.locator('header .crumb[href="../"]:visible').allInnerTexts(),
    [lang === 'zh' ? '◂ 可视化索引' : '◂ Visualizations']);
}
eq('five ordered scenarios', await page.locator('[data-preset]').evaluateAll(els => els.map(b => b.dataset.preset)), ids);
eq('four evidence tiers', await page.locator('#drawer .lean').evaluateAll(els => els.map(b => b.className)),
  ['lean num', 'lean model', 'lean argued', 'lean open']);
eq('no theorem claims', await page.locator('[data-lean-gid]').count(), 0);
eq('accessible camera region', await page.locator('#stage').evaluate(el =>
  [el.getAttribute('role'), el.getAttribute('aria-keyshortcuts'), el.getAttribute('aria-label')]),
  ['region', 'a d w s + - r', 'Eight-node reversible universe']);

await click('#rew');
const worlds = [vacuum];
for (let t = 1; t <= 5; t++) {
  const s = await click('#step');
  worlds.push(nextWorld(worlds[t - 1], [t === 1 ? 22 : 0, 0, 0, 0, 0, 0, 0, 0]));
  eq('pulse at tick ' + t, s.world, worlds[t]);
  const n = s.world.map(now);
  const mask = ['0x00', '0x01', '0x17', '0x7F', '0xFF'][t-1];
  check('visible mask at ' + t, (await page.innerText('#stageResult')).startsWith(mask));
  if (t === 3) eq('source and first shell', [n[0], n[1], n[2], n[4]], [7,2,1,2]);
  if (t === 4) eq('second shell precedes Bob', [n[3], n[5], n[6], n[7]], [6, 5, 6, 0]);
  if (t === 5) eq('Bob first receives 3', n[7], 3);
}
for (let t = 4; t >= 0; t--) eq('rewind pulse to ' + t, (await click('#back')).world, worlds[t]);

await click(card(1));
const concurrent = await fill('#dial', 2);
for (const field of ['past', 'now']) {
  const s = await click('#' + field);
  eq(field + ' write rejected without changing any word', [s.verdict, s.world], [field, concurrent.world]);
  check('lock explains rejection', (await page.innerText('#verdict')).includes('blocked'));
}
eq('no early disturbance at Alice', [now(concurrent.solo[0]), now(concurrent.world[0])], [1, 1]);
const meet = await click('#step');
eq('irreducible deflection at the intersection', [now(meet.solo[0]), now(meet.world[0])], [5, 7]);
await click('[data-dual="0"]');
check('solo controls', (await page.innerText('#caption')).includes('(2, 0'));
await click('[data-dual="1"]');
check('concurrent controls', (await page.innerText('#caption')).includes('(2, 2'));

await click(card(2));
for (const i of range(8)) {
  const s = await fill('#dial', i);
  const cost = [0, 1, 1, 2, 1, 2, 2, 3][i], beats = [12, 6, 4, 3][cost];
  const expected = intent(2688, 0, 0, i);
  eq('eight codes and minimum tax for octant ' + i, s.intent,
    { ...expected, minTax: cost, validCount: 8, beats });
  eq('displayed fibers ' + i, await page.locator('#fibers span').allTextContents(),
    expected.fibers.map(d => d.toString(2).padStart(6, '0')));
  eq('highlighted minimum ' + i, parseInt(await page.innerText('#fibers .best'), 2), [0, 2, 8, 10, 32, 34, 40, 42][i]);
  check('clock budget ' + i, (await page.innerText('#stageResult')).endsWith('= ' + beats));
}

check('Non-vacuum example displayed', (await page.innerText('#detail')).includes('12 codes. Δ = 0 → 7 (cost 0), Δ = 42 → 4'));
const coupled = await click(card(3));
eq('Two autonomous steps displace the parent', [coupled.pair, coupled.recovered], [[1400,4062],24]);
eq('Undo second step', (await click('#back')).pair, [1344,38]);
eq('Undo first step', (await click('#back')).pair, [2688,1361]);
const steps = [[2688, 1361]];
for (const mode of ['C', 'A', 'B', 'C']) {
  const last = steps.at(-1);
  eq('switching to ' + mode + ' preserves the pair', (await choose('#mode', mode)).pair, last);
  if (mode === 'C') steps.push(nested(last, 0));
  else {
    await fill('#drive', mode === 'A' ? 51 : 3);
    const d = mode === 'A' ? 51 : intent(last[0], 0, 0, 3).bestD;
    steps.push([cell(last[0], 0, d), last[1]]);
  }
  const s = await click('#step');
  eq('live ' + mode + ' step ' + s.tick, [s.pair, s.recovered], [steps.at(-1), 24]);
}
for (const pair of steps.slice(0, -1).reverse()) eq('undo mixed drivers', (await click('#back')).pair, pair);

await click(card(4));
const initial = await click('#rew');
eq('arbitrary seed and all controls', [initial.world, initial.ctrls], [seed, controls]);
const path = [seed];
const changed = controls.slice();
for (const i of range(16)) {
  if (i >= 8) {
    await choose('#node', i - 8);
    changed[i - 8] = 63 - controls[i - 8];
    await fill('#ctrl', changed[i - 8]);
  }
  path.push(nextWorld(path[i], changed));
  const s = await click('#step');
  eq('arbitrary forward ' + i, [s.world, s.recovered], [path[i + 1], 96]);
}
for (const i of range(16).reverse()) eq('inverse after control edits ' + i, (await click('#back')).world, path[i]);
eq('full automatic sweep', (await click('#sweep')).world, seed);
check('sweep reports its recovery', (await page.innerText('#detail')).includes('96 / 96'));

for (const i of range(5)) {
  await click(card(i));
  const maximum = [5, 3, 7, 12, 16][i];
  eq('handle Home ' + i, (await key('Home')).tick, 0);
  eq('handle up ' + i, (await key('ArrowUp')).tick, 1);
  eq('handle right ' + i, (await key('ArrowRight')).tick, 2);
  eq('handle down ' + i, (await key('ArrowDown')).tick, 1);
  eq('handle left ' + i, (await key('ArrowLeft')).tick, 0);
  eq('handle End ' + i, (await key('End')).tick, maximum);
  eq('handle updates the range ' + i, await page.inputValue('#dial'), String(maximum));
  await fill('#dial', 1);
  check('range updates the handle ' + i, (await page.locator('#stageHandle').getAttribute('title')).endsWith(' 1'));
  const box = await page.locator('#stageHandle').boundingBox();
  const yaw = () => page.evaluate(() => TRV.solids[0].cam.yaw);
  const before = await yaw();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  const ticks = [];
  for (const dy of [0,43,44,45,88]) {
    await page.mouse.move(box.x + box.width / 2 + 44, box.y + box.height / 2 + dy);
    ticks.push((await state(page)).tick);
  }
  check('Continuous monotonic diagonal crossing ' + i, ticks[0] > 1 && ticks[4] < 1 &&
    ticks.slice(1,4).every(v => v === 1) && ticks.slice(1).every((v,j) => v <= ticks[j]), JSON.stringify(ticks));
  await page.mouse.move(box.x + box.width / 2 + 64, box.y + box.height / 2, { steps: 4 });
  await page.mouse.up();
  await settle(page);
  const s = await state(page);
  check('projected drag changes the dial without orbiting ' + i,
    s.tick > 1 && s.tick === Number(await page.inputValue('#dial')) && before === await yaw());
}
const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
const base = await camera();
for (const k of ['a', 'w', '+']) await act(page.locator('#stage').press(k));
const moved = await camera();
check('orbit and zoom', Object.keys(base).every(k => moved[k] !== base[k]));
await act(page.locator('#stage').press('r'));
eq('camera reset', await camera(), base);

// Measure painted pixels, not the CSS canvas box. Include the amber control
// and all visible tags in the collision check.
async function measure(p) {
  return p.evaluate(() => {
    TRV.kit.flush();
    const cv = document.querySelector('#stage canvas.solid-gl') || document.querySelector('#cv');
    const copy = document.createElement('canvas');
    copy.width = cv.width;
    copy.height = cv.height;
    const ctx = copy.getContext('2d');
    ctx.drawImage(cv, 0, 0);
    const { data, width, height } = ctx.getImageData(0, 0, cv.width, cv.height);
    let left = width, right = 0, top = height, bottom = 0;
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      if (data[4 * (y * width + x) + 3] < 200) continue;
      left = Math.min(left, x); right = Math.max(right, x);
      top = Math.min(top, y); bottom = Math.max(bottom, y);
    }
    const bounds = cv.getBoundingClientRect();
    const boxes = [...document.querySelectorAll('#stage .hud-tl,#stage .hud-bl,#stageHandle,#stage .tag')]
      .map(el => el.getBoundingClientRect()).filter(b => b.width && b.height);
    const overlaps = boxes.some((b, i) => boxes.slice(i + 1).some(c =>
      b.left < c.right && b.right > c.left && b.bottom > c.top && b.top < c.bottom));
    const title = document.querySelector('#stage .hud-tl').getBoundingClientRect();
    const legend = document.querySelector('#stage .hud-bl').getBoundingClientRect();
    const clear = bounds.top + top * bounds.height / height >= title.bottom &&
      bounds.top + bottom * bounds.height / height <= legend.top;
    const extent = Math.max(right - left, bottom - top) / Math.min(width, height);
    return { clear, overlaps, extent, height: bounds.height, clipped: left <= 0 || right >= width - 1 };
  });
}
for (const [width, height, embed] of [[1440, 900, false], [390, 844, false], [360, 740, false], [334, 500, true]]) {
  const p = await T.open(BOOK, ID, '?lang=en' + (embed ? '&embed=1&preset=' + ids[0] : ''), { viewport: { width, height } });
  await settle(p);
  await p.locator('#play').evaluate(b => { if (b.getAttribute('aria-pressed') === 'true') b.click(); });
  await settle(p);
  for (const i of range(5)) {
    if (embed && i) await p.click('[data-tour="next"]');
    if (!embed) await p.locator(card(i)).evaluate(b => b.click());
    await settle(p);
    const m = await measure(p);
    check(width + 'px clear HUD and solid ' + ids[i], m.clear && !m.overlaps && !m.clipped && m.extent >= 0.54, JSON.stringify(m));
    eq(width + 'px no overflow ' + i, await overflowX(p), 0);
    eq(width + 'px English ' + i, await cjkLeftovers(p), []);
  }
  await p.context().close();
}
for (const [i, preset] of ids.entries()) {
  const still = await openStill(T, BOOK, ID, preset, 'en');
  const s = await state(still);
  eq('still frame ' + i, [s.tick, s.playing], [[3, 3, 7, 2, 8][i], false]);
  const pair = nested(nested([2688, 1361], 0), 0);
  const witnesses = ['0x17', '5 ⊕ 7 = 2', '= 3', '(' + pair.join(', ') + ')', '96 / 96'];
  check('static readout ' + i, (await still.innerText('#stageResult')).includes(witnesses[i]));
  await still.context().close();
}
await stageFirstChecks(T, BOOK, ID, { solid: { preset: ids[0] } });
eq('no page or resource errors', T.errors, []);
await T.finish();
