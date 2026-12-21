import { isDeepStrictEqual } from 'node:util';
import { session, settle, stageFirstChecks, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const T = await session();
const BOOK = 'quantum-geometry';
const ID = 'endogenous-nonfloat-ai-throat42-landauer-learning-sandbox';
const PRESETS = [
  'exogenous-float-vs-endogenous-throat42-rest-mass',
  'sixteen-tick-reversible-surprise-learning-0xaaa-to-0xe76',
  'subfractal-6lut-sequence-cortex-system1-vs-system2',
  'thermal-death-radiation-bath-learning-blockade',
  'nonfloat-lgn-6lut-ternary-isomorphism-inspector',
];
const { check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify(actual, (_, v) => typeof v === 'bigint' ? v.toString() : v) + ' expected ' +
  JSON.stringify(expected, (_, v) => typeof v === 'bigint' ? v.toString() : v));

const page = await T.goto(BOOK, ID, '?lang=en');
await settle(page);
const current = () => page.evaluate(() => window.ENDOGENOUS42_DEBUG.state);
const audit = await page.evaluate(() => window.ENDOGENOUS42_DEBUG.audit);
equal('cold learning flip counts', audit.flips.slice(1, 9), [1, 1, 2, 0, 1, 1, 0, 0]);
equal('cold reaches law at tick 6', audit.cold[6].brain12, 0xE76);
equal('cold stays at law through tick 16', audit.cold.slice(6).map(u => u.brain12), audit.cold.slice(6).map(() => 0xE76));
equal('cold ring has six bits at tick 16', audit.cold[16].rad48.toString(2).replaceAll('0', '').length, 6);
equal('hot tick 8 is the complement', audit.hot[8].brain12, 0x189);
equal('backward unroll restores every cold register', audit.reverse, audit.cold[0]);

const axis = await page.evaluate(() => {
  const D = window.ENDOGENOUS42_DEBUG;
  const outputs = new Set();
  for (let i = 0; i < 256; i++) {
    const actual = i >> 7, row = (i >> 5) & 3, gate = (i >> 1) & 15, incoming = i & 1;
    const next = D.stepLearnAxis(actual, row, gate, incoming);
    const back = D.invertLearnAxis(actual, row, next.g4, next.radOut);
    const write = (gate & ~(1 << row)) | ((actual ^ incoming) << row);
    if (next.g4 === write && next.radOut === (actual ^ ((gate >> row) & 1))
        && back.g4 === gate && back.radIn === incoming) {
      outputs.add([actual, row, next.g4, next.radOut].join(','));
    }
  }
  return outputs.size;
});
equal('axis exchange and inverse cover all 256 distinct states', axis, 256);
equal('four-step parity score', await page.evaluate(() => window.ENDOGENOUS42_DEBUG.audit.scores), {
  single: 0, tree: 16, lut: 16, activeLow: 16,
});
equal('proper-time rates', await page.evaluate(() => [ENDOGENOUS42_DEBUG.cognitiveProperTimeRate(12, 1), ENDOGENOUS42_DEBUG.cognitiveProperTimeRate(12, 2), ENDOGENOUS42_DEBUG.cognitiveProperTimeRate(12, 0)]), [6, 4, 12]);

const cold = { env3: 0, past3: 0, now3: 0, brain12: 0xAAA, rad48: 0n };
equal('cold start', audit.cold[0], cold);
equal('saturated start', audit.hot[0], { ...cold, rad48: 0xFFFFFFFFFFFFn });
const count = word => word.toString(2).split('1').length - 1;
equal('each flipped bit enters the ring once', audit.cold.map(u => count(u.rad48)),
  [0, 1, 2, 4, 4, 5, ...Array(11).fill(count(0xAAA ^ 0xE76))]);
equal('hot and cold states invert at every tick', await page.evaluate(() => {
  const D = ENDOGENOUS42_DEBUG, { cold, hot } = D.audit;
  return [cold, hot].map(path => path.slice(1).map(u => D.invertClosedUniverse(0xE76, u)));
}), [audit.cold.slice(0, 16), audit.hot.slice(0, 16)]);
const lut = await page.evaluate(() => {
  const D = ENDOGENOUS42_DEBUG;
  return Array.from({ length: 64 }, (_, i) => D.eval6Lut(D.LUT, i));
});
equal('all 64 LUT addresses, including the high word', lut, [...0x6996699669966996n.toString(2).padStart(64, '0')].reverse().map(Number));
equal('independent four-bit parity', lut.slice(0, 16), Array.from({ length: 16 }, (_, i) => count(i) % 2));
if (T.results.some(r => !r.ok)) await T.finish();

const select = async (p, index, n) => {
  await p.evaluate(([id, n]) => {
    document.querySelector('[data-preset="' + id + '"]').click();
    const play = document.querySelector('#play');
    if (play.getAttribute('aria-pressed') === 'true') play.click();
    const tick = document.querySelector('#tick');
    tick.value = n;
    tick.dispatchEvent(new Event('input'));
  }, [PRESETS[index], n]);
  await settle(p);
};
const read = id => page.textContent('#' + id);
const handle = page.locator('button.handle#stageHandle');
const maxima = [3, 16, 15, 16, 63];
for (const [i, id] of PRESETS.entries()) {
  await select(page, i, 0);
  equal('selected card ' + id, (await current()).card, id);
  const pos = await handle.boundingBox();
  check('visible projected handle ' + id, !!pos);
  if (!pos) continue;
  const x = pos.x + pos.width / 2, y = pos.y + pos.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 115, y, { steps: 4 });
  await page.mouse.up();
  await settle(page);
  const moved = await handle.boundingBox(), value = (await current()).n;
  check('drag moves projected handle ' + id, value > 0 && value < maxima[i] && moved &&
    Math.hypot(pos.x - moved.x, pos.y - moved.y) > 2);
  equal('both sliders follow drag ' + id, await page.locator('#tick, #timeline').evaluateAll(els => els.map(el => +el.value)), [value, value]);
  await handle.focus();
  for (const [key, n] of [['Home', 0], ['ArrowRight', 1], ['ArrowUp', 2], ['ArrowLeft', 1], ['ArrowDown', 0], ['End', maxima[i]]]) {
    await page.keyboard.press(key);
    equal(id + ' ' + key, +(await handle.getAttribute('aria-valuenow')), n);
  }
  equal(id + ' in English', await cjkLeftovers(page), []);
}
await select(page, 0, 3);
equal('floating addition exposes rounding loss', await read('round'), '(a + b) + 1 = 1   ·   a + (b + 1) = 0');
equal('three layers cost three units, external load stays zero', [await read('load'), await read('external')], ['12 / 4 = 3', '0']);
await select(page, 1, 3);
equal('tick three has peak flips and lowest rate', [await read('flips'), await read('rate')], ['2', '4']);
await page.locator('#tick').fill('6');
equal('slider reaches learned law', (await current()).u.brain12, 0xE76);
await handle.focus();
for (let i = 7; i <= 16; i++) {
  await page.keyboard.press('ArrowRight');
  equal('cruise at ' + i, [await read('errors'), await read('rate'), await read('flips')], ['0 / 0', '12', '0']);
}
await page.keyboard.press('Home');
equal('rewind from 16 restores actual live registers', (await current()).u, cold);
await select(page, 2, 4);
for (const [system, expected] of [[1, '12 / 2 = 6'], [2, '12 / 4 = 3']]) {
  await page.click('[data-system="' + system + '"]');
  equal('System ' + system + ' gate budget', await read('rate'), expected);
}
await select(page, 3, 8);
equal('bath comparison', [await read('hot'), await read('match')], ['0x189', '12/12   ·   0/12']);
await select(page, 4, 63);
equal('hardware polarity excludes 00', await page.evaluate(() => [0, 1, 2, 3].map(ENDOGENOUS42_DEBUG.polarity)), [null, -1, 1, 0]);
equal('last LUT row', await read('lookup'), '(LUT >> 63) & 1 = 0');

await page.locator('#infoBtn').click();
check('drawer contains all four neutral evidence tiers', await page.locator('#drawer .lean.num, #drawer .lean.model, #drawer .lean.argued, #drawer .lean.open').count() === 4);
check('drawer has no green Lean box', await page.locator('#drawer .lean:not(.num):not(.model):not(.argued):not(.open)').count() === 0);
equal('no theorem links', await page.locator('[data-lean-gid]').count(), 0);
equal('English drawer has no Chinese leftovers', await cjkLeftovers(page), []);
await page.keyboard.press('Escape');

// Measure the solid's longer projected span, excluding the HTML overlays.
function measureStage() {
  const cv = document.querySelector('#stage canvas.solid-gl'), { width, height } = cv;
  const copy = document.createElement('canvas');
  copy.width = width;
  copy.height = height;
  const ctx = copy.getContext('2d');
  ctx.drawImage(cv, 0, 0);
  const pixels = ctx.getImageData(0, 0, width, height).data;
  let x0 = width, y0 = height, x1 = 0, y1 = 0;
  for (let y = 0; y < height; y += 2) for (let x = 0; x < width; x += 2) {
    if (pixels[(y * width + x) * 4 + 3] < 128) continue;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x);
    y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const box = s => document.querySelector(s).getBoundingClientRect();
  const handle = box('#stageHandle'), stage = box('#stage'), canvas = cv.getBoundingClientRect();
  const top = Math.max(box('.hud-tl').bottom, box('.hud-tr').bottom), bottom = box('.hud-bl').top;
  return {
    extent: Math.max((x1 - x0) / width, (y1 - y0) / height),
    clear: canvas.top + y0 * canvas.height / height >= top && canvas.top + y1 * canvas.height / height <= bottom,
    handle: handle.width > 0 && handle.top >= top && handle.bottom <= bottom && handle.left >= stage.left && handle.right <= stage.right,
    fits: stage.left >= 0 && stage.right <= innerWidth && stage.top >= 0 && stage.bottom <= innerHeight &&
      document.documentElement.scrollWidth <= innerWidth,
  };
}
for (const [width, height, lang, embed] of [[1440, 900, 'en'], [390, 844, 'zh'], [360, 640, 'en'], [334, 500, 'en', true]]) {
  const viewport = { width, height };
  const query = '?lang=' + lang + (embed ? '&embed=1&preset=' + PRESETS[0] : '');
  const frame = await T.open(BOOK, ID, query, { viewport });
  equal(width + ' keyboard-accessible region', await frame.locator('#stage').evaluate(el => [
    el.getAttribute('role'), el.getAttribute('aria-keyshortcuts'), getComputedStyle(el).containerType,
    el.getAttribute('aria-label') === el.dataset.ariaEn,
  ]), ['region', 'a d w s + - r', 'size', lang === 'en']);
  for (const [i, n] of [3, 6, 11, 8, 42].entries()) {
    await select(frame, i, n);
    const m = await frame.evaluate(measureStage);
    check(width + 'px card ' + (i + 1) + ' fills stage and clears HUD', m.extent >= 0.54 && m.clear && m.handle && m.fits, JSON.stringify(m));
  }
  await frame.context().close();
}
const still = await openStill(T, BOOK, ID, PRESETS[1], 'en');
check('still frame shows the six-bit result', (await still.textContent('#stageResult')).includes('6 heat bits'));
await still.context().close();
equal('English page has no Chinese leftovers', await cjkLeftovers(page), []);
await stageFirstChecks(T, BOOK, ID, { solid: { preset: PRESETS[0] } });
check('no browser errors', T.errors.length === 0, T.errors.join('\n'));
await T.finish();
