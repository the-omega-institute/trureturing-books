import { isDeepStrictEqual } from 'node:util';
import { session, settle, playsAfter, stageFirstChecks, openStill, overflowX, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'foveated-attention-choice-experience-observer-time-sandbox';
const cards = [
  'foveated-63k-plus-1-unfolding-vs-uniform-64k',
  'attention-mask-equals-choice-gate-mask-s-xor-42',
  'stuttering-quotient-twin-paths-on-static-crystal',
  'anatomy-of-42-pure-transition-verb-vs-static-nouns',
  'observer-window-coemergence-on-24bit-klein-loop',
];
const T = await session();
const { page, check } = T;
const equal = (label, actual, expected) => check(label, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 300));
// A full lab can scroll past the stage to the deck. A figure hides that deck.
const lab = await T.open(book, id, '?lang=en&embed=1', { viewport: { width: 334, height: 500 } });
await settle(lab);
const preset = lab.locator('#presets [data-preset]').last();
const stageVisibility = visible => lab.evaluate(visible => new Promise(resolve => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting !== visible) return;
    observer.disconnect();
    resolve();
  });
  observer.observe(document.querySelector('#stage'));
}), visible);
await preset.evaluate(button => button.scrollIntoView({ block: 'center' }));
await stageVisibility(false);
const before = await lab.evaluate(() => {
  const sc = TRV.solids[0];
  const begin = sc.begin;
  window.framesDrawn = 0;
  sc.begin = () => { window.framesDrawn++; begin(); };
  return sc.contexts;
});
check('334×500 full embed parked before click', before > 0 && await lab.evaluate(() =>
  TRV.solids[0].parked() && document.querySelector('#stage').getBoundingClientRect().bottom <= 0));
await preset.click();
await settle(lab);
await lab.locator('#next').evaluate(button => button.click());
await settle(lab);
const after = await lab.evaluate(() => ({
  bottom: document.querySelector('#stage').getBoundingClientRect().bottom,
  parked: TRV.solids[0].parked(), contexts: TRV.solids[0].contexts, frames: window.framesDrawn,
}));
check('334×500 offscreen preset click and clock step leave WebGL parked',
  await preset.getAttribute('aria-pressed') === 'true' && after.bottom <= 0 &&
  after.parked && after.contexts === before && after.frames === 0, JSON.stringify({ before, after }));
await lab.locator('#stage').evaluate(el => el.scrollIntoView());
await stageVisibility(true);
await settle(lab);
check('scroll back repaints the selected preset', await lab.evaluate(() =>
  window.framesDrawn > 0 && !TRV.solids[0].parked() && TRV.solids[0].faces > 0));
await lab.context().close();
if (T.results.some(r => !r.ok)) await T.finish();

await T.goto(book, id, '?lang=en');
await settle(page);
const crumb = page.locator('header a[href="../"]');
check('standalone index labels', await crumb.innerText() === '◂ Visualizations' &&
  await crumb.locator('.zh').textContent() === '◂ 可视化索引');
check('only non-theorem evidence', await page.locator('[data-lean-gid], .lean:not(.num,.model,.argued,.open), .okmark, .c-ok, .sw.ok, .ro .ok').count() === 0);
const audit = await page.evaluate(() => OBSERVER_TIME_DEBUG.audit);
const words = Array.from({ length: 64 }, (_, i) => i);
const bits = w => w.toString(2).padStart(6, '0');
const pop = w => bits(w).split('1').length - 1;
const mask = s => parseInt([...bits(s)].map((b, i) => +(b !== '101010'[i])).join(''), 2);
const xor = values => values.reduce((a, b) => a ^ b, 0);
const sorted = a => [...a].sort((a, b) => a - b);
equal('All targets map to 42', audit.focus, words.map(() => 42));
check('63 distinct siblings, focal and ambient XOR at all 64 targets', audit.peripheral.every((row, s) =>
  isDeepStrictEqual(sorted(row), words.filter(w => w !== 42)) && xor(row) === 42 &&
  xor(row.map(w => w ^ mask(s))) === s));
equal('One refinement replaces one leaf by 64', audit.cellCounts, [1, 64, 127, 190, 253]);
equal('Uniform expansion at four depths', audit.uniformCounts, [1, 64, 4096, 262144, 16777216]);
equal('All masks, inner words and 12-bit gates', audit.gates, words.map(s => ({
  align: mask(s), rewrite: mask(s), inner: s, gate: 42 * 64 + s, residual: 0,
})));

// Use ternary phase cycles in base four, independently of the packed-word implementation.
const digits = w => [...w.toString(4).padStart(3, '0')];
const permute = (w, map) => parseInt(digits(w).map(q => map[q]).join(''), 4);
const rotate = w => permute(w, '1320');
const flip = w => permute(w, '3120');
equal('Rotation and unique inverse', [audit.rotations, audit.inverse],
  [words.map(rotate), words.map(w => words.find(u => rotate(u) === w))]);
equal('all mount masks reach g after rotation', audit.mountMasks.map(delta => rotate(42 ^ delta)), words);
equal('zero masks from 0 keep changing', audit.zeroFromOrigin, [0, 21, 63, 0, 21]);
const seqs = [[0, 0, 0, 0], [42, 0, 0, 0], [62, 56, 10, 63]];
const lived = [[42], [0, 42], [0, 2, 10, 21, 42]];
for (const [i, seq] of seqs.entries()) {
  let w = i === 0 ? 42 : 0;
  const frames = [w, ...seq.map(delta => w = rotate(w ^ delta))];
  const ticks = frames.map((_, k) => frames.slice(1, k + 1).filter((x, j) => x !== frames[j]).length);
  equal(['Stasis', 'Direct', 'Exploration'][i] + ' raw and lived traces', audit.paths[i], { seq, frames, lived: lived[i], ticks });
}
const active = words.map(w => pop((w ^ (w >> 1)) & 21));
equal('Transition axes and static complements', [audit.axes, audit.noun], [active, active.map(n => 3 - n)]);
equal('Complete hypercube census', audit.census, [8, 24, 24, 8]);
equal('All eight nouns and 42', [audit.shells[0], audit.axes[42], audit.noun[42]],
  [[0, 3, 12, 15, 48, 51, 60, 63], 3, 0]);

const seed = [0, 1, 2, 43], tape = [...seed, ...seed.map(flip)];
const pack = digits => digits.reduceRight((out, w) => out * 64 + w, 0);
const orbit = tape.map((_, i) => pack([...tape, ...tape].slice(i, i + 4)));
const widths = [0, 6, 12, 18, 24];
equal('Klein permutation', audit.flips, words.map(flip));
equal('Four shells on a closed orbit', [audit.seedLoop24, audit.timelessClosedOrbit8], [0xAC2040, orbit]);
equal('Window snapshots include the return', audit.snapshots, widths.map(w =>
  [...orbit, orbit[0]].map(x => w === 24 ? Math.min(...orbit) : x % 2 ** w)));
equal('Observer and proper time coexist', [audit.finite, audit.windowTicks],
  [[false, true, true, true, false], [0, 8, 8, 8, 0]]);
equal('pointwise readout keeps the full orbit', audit.pointwiseTicks, [0, 8, 8, 8, 8]);
// A broken numerical model invalidates every subsequent interactive comparison.
if (T.results.some(r => !r.ok)) await T.finish();

equal('Exact cards', await page.locator('.preset').evaluateAll(nodes => nodes.map(b => b.dataset.preset)), cards);
equal('Four evidence levels', await page.locator('#drawer .lean .ok').allTextContents(), ['NUM', 'MODEL', 'ARGUED', 'OPEN']);
equal('No theorem links', await page.locator('[data-lean-gid]').count(), 0);
for (const lang of ['en', 'zh']) {
  const text = await page.locator('#drawer .argued .' + lang).innerText();
  check('Literature context in ' + lang, ['Burt', 'Adelson', 'Guenter', 'Lamport', 'Wheeler', 'Page', 'Wootters', 'Rovelli', 'Rutten'].every(s => text.includes(s)));
}
const state = () => page.evaluate(() => OBSERVER_TIME_DEBUG.state);
const stop = async () => {
  await page.locator('#play').evaluate(b => { if (b.getAttribute('aria-pressed') === 'true') b.click(); });
  await settle(page);
};
async function slide(selector, value) {
  await page.locator(selector).evaluate((slider, v) => {
    slider.value = v;
    slider.dispatchEvent(new Event('input'));
  }, value);
  await settle(page);
}
const read = () => page.locator('#readouts dd').allTextContents();
const handle = page.locator('#stageHandle');
const stillValues = [4, 19, 4, 42, 12];
const maxValues = [4, 63, 4, 63, 24];
const keyValues = ['63 × 4 + 1 = 253', '64 / 64', 'τ = 4', '3 / 3', 'τ = 8'];
for (const [i, card] of cards.entries()) {
  const label = 'Scene ' + (i + 1);
  check(label + ' begins playback on click', await playsAfter(page, () => page.click('[data-preset="' + card + '"]'), () => OBSERVER_TIME_DEBUG.state));
  await stop();
  const max = maxValues[i], step = i === 4 ? 6 : 1;
  const values = [];
  for (const key of ['End', 'ArrowLeft', 'ArrowDown', 'Home', 'ArrowRight', 'ArrowUp']) {
    await handle.press(key);
    await settle(page);
    values.push((await state()).value);
  }
  equal(label + ' arrow and endpoint keys', values, [max, max - step, max - step * 2, 0, step, 2 * step]);
  const box = await handle.boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  const samples = [];
  for (const [dx, dy] of [[12, 4], [24, 23], [25, 25], [26, 27], [40, 39], [55, 56], [76, 74]]) {
    await page.mouse.move(x + dx, y + dy);
    await settle(page);
    samples.push((await state()).value);
  }
  await page.mouse.up();
  check(label + ' continuous drag across the diagonal', samples.every((v, j) =>
    v >= (samples[j - 1] ?? step * 2)) && samples.at(-1) > samples[0], JSON.stringify(samples));
  await slide('#slider', stillValues[i]);
  equal(label + ' side control updates timeline and ring', await page.evaluate(() =>
    [Number(document.querySelector('#tick').value), Number(document.querySelector('#stageHandle').getAttribute('aria-valuenow'))]),
  [stillValues[i] / step, stillValues[i]]);
  equal(label + ' key result', (await read())[0], keyValues[i]);
  if (i === 0) {
    await slide('#focusTarget', 17);
    equal('Focus tracks 17 while the chart keeps 42', (await read()).slice(-2), ['17 → 42', '17 / 42']);
  } else if (i === 1) {
    await slide('#tick', 63);
    equal('Gate bit rows at 63', (await read()).slice(1), ['010101', '010101', '42 ⊕ 21 = 63', '101010111111', '000000', 'Δ_mount = 111111']);
  } else if (i === 2) {
    for (const [route, ticks] of [0, 1, 4].entries()) {
      await page.click('[data-path="' + route + '"]');
      await settle(page);
      const rows = await read();
      equal('Path ' + route + ' proper time and lived frames', [rows[0], rows[3]], ['τ = ' + ticks, lived[route].join(' → ')]);
    }
  } else if (i === 3) {
    equal('42 is pure transition', (await read()).slice(0, 3), ['3 / 3', '0', '000 → 111']);
    await slide('#slider', 0);
    equal('0 is static', (await read()).slice(0, 3), ['0 / 3', '3', '000 → 000']);
  } else {
    for (const w of widths) {
      await slide('#slider', w);
      const finite = w > 0 && w < 24;
      equal('Window ' + w, (await read()).slice(0, 2), finite ? ['τ = 8', 'Yes'] : ['τ = 0', 'No']);
    }
  }
}

const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
const home = await camera();
const stage = page.locator('#stage');
for (const key of ['a', 'w', '+']) await stage.press(key);
await settle(page);
const moved = await camera();
check('Keyboard orbit and zoom', moved.yaw !== home.yaw && moved.pitch !== home.pitch && moved.zoom > home.zoom);
await stage.press('r');
await settle(page);
equal('Keyboard camera reset', await camera(), home);
await page.click('[data-lang-set="zh"]');
await settle(page);
equal('Chinese index', await page.locator('.crumb').innerText(), '◂ 可视化索引');
await page.click('[data-lang-set="en"]');
await settle(page);
equal('No remaining Chinese text', await cjkLeftovers(page), []);
equal('Keeps the window size', (await state()).value, 24);

async function framing(view, label) {
  const f = await view.evaluate(() => {
    TRV.kit.flush();
    const canvas = document.querySelector('.solid-gl') || document.getElementById('cv');
    const tmp = document.createElement('canvas');
    const w = tmp.width = canvas.clientWidth, h = tmp.height = canvas.clientHeight;
    const ctx = tmp.getContext('2d');
    ctx.drawImage(canvas, 0, 0, w, h);
    const rgba = ctx.getImageData(0, 0, w, h).data;
    let left = w, right = 0, top = h, bottom = 0, count = 0;
    for (let j = 0; j < rgba.length; j += 4) {
      if (rgba[j + 3] < 128) continue;
      const x = (j / 4) % w, y = Math.floor(j / 4 / w);
      left = Math.min(left, x); right = Math.max(right, x);
      top = Math.min(top, y); bottom = Math.max(bottom, y);
      count++;
    }
    const rect = s => document.querySelector(s).getBoundingClientRect();
    const a = rect('.hud-tl'), b = rect('.hud-bl'), ring = rect('#stageHandle');
    const y = canvas.getBoundingClientRect().top;
    return {
      extent: Math.max(right - left, bottom - top) / Math.min(w, h), share: count / (w * h),
      clear: top + y >= a.bottom - 1 && bottom + y < b.top + 1 && left > 0 && right < w - 1,
      handle: ring.top >= a.bottom && ring.bottom <= b.top && ring.left >= rect('#stage').left && ring.right <= rect('#stage').right,
      stage: getComputedStyle(document.querySelector('#stage')).containerType,
    };
  });
  check(label + ' solid extent, HUD and handle', f.extent >= 0.54 && f.share >= 0.01 && f.clear && f.handle && f.stage === 'size', JSON.stringify(f));
  equal(label + ' horizontal overflow', await overflowX(view), 0);
}
for (const [i, card] of cards.entries()) {
  const still = await openStill(T, book, id, card, 'en');
  equal('Still ' + card, await still.locator('#readouts .key dd').textContent(), keyValues[i]);
  await still.context().close();
  await T.goto(book, id, '?lang=en&preset=' + card);
  await settle(page);
  for (const [width, height] of [[1440, 900], [390, 844], [360, 640], [334, 500]]) {
    await page.setViewportSize({ width, height });
    await settle(page);
    await framing(page, 'Scene ' + (i + 1) + ' at ' + width);
  }
  // At 334 × 500 the gate's selected sector 19 used to zoom into the caption.
  await stage.focus();
  for (let k = 0; k < 4; k++) await page.keyboard.press('+');
  for (const keys of [[], ['a', 'a', 'w', 'w', '+', '+', '+']]) {
    for (const key of keys) await page.keyboard.press(key);
    await settle(page);
    const result = await page.evaluate(() => {
      const sc = TRV.solids[0];
      const rect = s => document.querySelector(s).getBoundingClientRect();
      const ring = rect('#stageHandle'), bead = sc.marks().find(m => m.key === 'active');
      return {
        zoom: sc.cam.zoom,
        value: OBSERVER_TIME_DEBUG.state.value,
        centered: Math.hypot((ring.left + ring.right) / 2 - bead.x, (ring.top + ring.bottom) / 2 - bead.y) < 1,
        clear: ring.top > rect('.hud-tl').bottom && ring.bottom < rect('.hud-bl').top &&
          ring.left > rect('#stage').left && ring.right < rect('#stage').right,
      };
    });
    check('Scene ' + (i + 1) + ' projected selection after ' + (keys.length ? 'orbit' : 'four zoom steps'),
      result.zoom > 1.5 && result.value === stillValues[i] && result.centered && result.clear, JSON.stringify(result));
  }
  const figure = await T.open(book, id, '?lang=zh&embed=1&preset=' + card, { viewport: { width: 334, height: 500 } });
  await settle(figure);
  await figure.locator('#play').evaluate(b => { if (b.getAttribute('aria-pressed') === 'true') b.click(); });
  await figure.locator('#tick').evaluate((slider, n) => {
    slider.value = n;
    slider.dispatchEvent(new Event('input'));
  }, stillValues[i] / (i === 4 ? 6 : 1));
  await settle(figure);
  await framing(figure, 'Embedded scene ' + (i + 1));
  await figure.context().close();
}
await page.setViewportSize({ width: 1440, height: 900 });
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
check('No browser errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
