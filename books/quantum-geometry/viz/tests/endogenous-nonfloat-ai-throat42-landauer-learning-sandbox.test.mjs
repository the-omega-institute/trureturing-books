import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { session, settle as settleFrame, until, stageFirstChecks, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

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

const timeout = 30000;
async function bounded(task, label) {
  let timer;
  try {
    return await Promise.race([task, new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(label + ' timed out')), timeout);
    })]);
  } finally {
    clearTimeout(timer);
  }
}
const settle = p => bounded(settleFrame(p), 'WebGL settle');
async function english(p) {
  const strings = await p.evaluate(() => [document.title, document.body.innerText,
    ...[...document.querySelectorAll('[aria-label], [title]')].flatMap(el => [el.getAttribute('aria-label'), el.title])]);
  return strings.filter(s => /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}　-〿＀-￯]/u.test(s));
}

// Hold the real shader completion callback until the stage has left the viewport.
// In the second case use the unmodified renderer and scroll after the first paint.
for (const early of [true, false]) {
  const lab = await T.newPage();
  await lab.setViewportSize({ width: 334, height: 500 });
  if (early) await lab.route('**/solid-core.js', async route => {
    const response = await route.fetch({ timeout });
    const body = (await response.text()).replace('renderer.compileAsync(scene, camera)', `Promise.all([
      renderer.compileAsync(scene, camera),
      new Promise((resolve, reject) => {
        if (window.busyOnExit === 'true') { resolve(); return; }
        const deadline = setTimeout(() => reject(new Error('scroll during shader preparation timed out')), 15000);
        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) return;
          window.busyOnExit = entry.target.getAttribute('aria-busy');
          observer.disconnect();
          clearTimeout(deadline);
          resolve();
        });
        observer.observe(document.querySelector('#stage'));
        document.querySelector('#presets').lastElementChild.scrollIntoView({ block: 'center' });
      })
    ])`);
    await route.fulfill({ response, body });
  });
  await T.goto(BOOK, ID, '?lang=en&embed=1', lab);
  const preset = lab.locator('[data-preset="' + PRESETS[4] + '"]');
  if (!early) {
    await settle(lab);
    check('live WebGL before scroll', await lab.evaluate(() => !TRV.solids[0].parked()));
    await preset.evaluate(b => b.scrollIntoView({ block: 'center' }));
  }
  const parked = await until(lab, () => {
    const sc = TRV.solids[0];
    return sc.contexts > 0 && sc.parked() && sc.el.getBoundingClientRect().bottom <= 0 &&
      !sc.el.hasAttribute('aria-busy') && !sc.el.querySelector('.solid-gl');
  }, null, timeout);
  check('park offscreen ' + (early ? 'during compile' : 'after settle'), parked &&
    (!early || await lab.evaluate(() => window.busyOnExit === 'true')));
  const before = await lab.evaluate(() => TRV.solids[0].contexts);
  await preset.click({ timeout });
  await lab.locator('#step').evaluate(b => b.click());
  await settle(lab);
  equal('offscreen edits allocate no context', await lab.evaluate(() => [
    TRV.solids[0].parked(), TRV.solids[0].contexts, ENDOGENOUS42_DEBUG.state.card,
  ]), [true, before, PRESETS[4]]);
  await lab.locator('#stage').evaluate(el => el.scrollIntoView());
  check('re-enter restores selected model after ' + (early ? 'early' : 'late') + ' scroll', await until(lab, () => {
    const sc = TRV.solids[0];
    return sc.el.getBoundingClientRect().bottom > 0 && !sc.parked() && !sc.el.hasAttribute('aria-busy') &&
      sc.marks().some(m => m.key === 'hidden-5');
  }, null, timeout));
  await lab.close();
}
if (T.results.some(r => !r.ok)) await T.finish();

const page = await T.goto(BOOK, ID, '?lang=en');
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
const crumb = page.locator('header a[href="../"]');
check('standalone index labels', await crumb.innerText() === '◂ Visualizations' &&
  await crumb.locator('.zh').textContent() === '◂ 可视化索引');
check('only non-theorem evidence', await page.locator('[data-lean-gid], .lean:not(.num,.model,.argued,.open), .okmark, .c-ok, .sw.ok, .ro .ok').count() === 0);
const current = () => page.evaluate(() => window.ENDOGENOUS42_DEBUG.state);
const audit = await page.evaluate(() => window.ENDOGENOUS42_DEBUG.audit);
// Independent reference: three arrays of truth-table rows and a FIFO of packets.
// Write the desired row directly. A changed row emits one, even on a correct
// prediction under a saturated input. Only prediction error drives recoil.
function expectedTrace(mode) {
  const gates = Array.from({ length: 3 }, () => [0, 1, 0, 1]);
  const law = [[0, 1, 1, 0], [1, 1, 1, 0], [0, 1, 1, 1]];
  const ring = Array(16).fill(mode === 'cold' ? 0 : 7);
  let past3 = 0, now3 = 0;
  return Array.from({ length: 18 }, (_, tick) => {
    const env3 = tick * 3 % 8;
    const brain12 = gates.flat().reduceRight((n, bit) => 2 * n + bit, 0);
    const rad48 = ring.reduceRight((n, packet) => 8n * n + BigInt(packet), 0n);
    const snapshot = { env3, past3, now3, brain12, rad48 };
    const [z, y, x] = env3.toString(2).padStart(3, '0').split('').map(Number);
    const rows = [x + 2 * y, x + 2 * z, y + 2 * z];
    const packet = ring.shift();
    let emitted = 0, recoil = 0;
    rows.forEach((row, k) => {
      const target = law[k][row];
      const incoming = mode === 'clamped' || Math.floor(packet / 2 ** k) % 2;
      const next = incoming ? 1 - target : target;
      if (gates[k][row] !== target) recoil += 2 ** k;
      if (gates[k][row] !== next) emitted += 2 ** k;
      gates[k][row] = next;
    });
    ring.push(emitted);
    [past3, now3] = [now3, past3 ^ recoil];
    return snapshot;
  });
}
const expectedCold = expectedTrace('cold'), expectedHot = expectedTrace('hot');
equal('independent cold FIFO and recoil', audit.cold, expectedCold);
equal('independent saturated FIFO and recoil', audit.hot, expectedHot);
equal('independent clamped trajectory', audit.clamped, expectedTrace('clamped'));
equal('cold learning flip counts', audit.flips.slice(1, 9), [1, 1, 2, 0, 1, 1, 0, 0]);
equal('cold reaches law at tick 6', audit.cold[6].brain12, 0xE76);
equal('cold holds through 16 then wraps', audit.cold.slice(6).map(u => u.brain12), [...Array(11).fill(0xE76), 0xE66]);
equal('cold stored bits and inverse count', [audit.cold[16].rad48, audit.recovered], [0x140CAn, 69]);
equal('hot arrival, plateau and wrap', audit.hot.map(u => u.brain12),
  [0xAAA, 0xBAB, 0x98B, 0x18B, ...Array(13).fill(0x189), 0x199]);
equal('hot ring at tick 16', audit.hot[16].rad48, 0x335n);
equal('all ones clamp pins all twelve wrong bits', audit.clamped.slice(4).map(u => u.brain12), Array(14).fill(0x189));
equal('wrong row stays wrong and emits zero under clamp', await page.evaluate(() =>
  [0, 1].map(y => ENDOGENOUS42_DEBUG.stepLearnAxis(y, 0, 1 - y, 1))),
  [{ g4: 1, radOut: 0 }, { g4: 0, radOut: 0 }]);
equal('page counts all inverse pairs', [audit.bijection256, (await current()).bijection256], [256, 256]);
equal('scan and recoil through cold learning', audit.cold.slice(0, 7).map(u => [u.env3, u.past3, u.now3]),
  [[0, 0, 0], [3, 0, 2], [6, 2, 1], [1, 1, 1], [4, 1, 1], [7, 1, 5], [2, 5, 3]]);
equal('backward unroll restores every cold register', audit.reverse, audit.cold[0]);

const axis = await page.evaluate(() => {
  const D = window.ENDOGENOUS42_DEBUG;
  const outputs = new Set();
  for (let i = 0; i < 256; i++) {
    const actual = i >> 7, row = (i >> 5) & 3, gate = (i >> 1) & 15, incoming = i & 1;
    const next = D.stepLearnAxis(actual, row, gate, incoming);
    const back = D.invertLearnAxis(actual, row, next.g4, next.radOut);
    const write = (gate & ~(1 << row)) | ((actual ^ incoming) << row);
    if (next.g4 === write && next.radOut === ((gate ^ write) >> row)
        && back.g4 === gate && back.radIn === incoming) {
      outputs.add([actual, row, next.g4, next.radOut].join(','));
    }
  }
  return outputs.size;
});
equal('axis exchange and inverse cover all 256 distinct states', axis, 256);
equal('four-step parity score', await page.evaluate(() => window.ENDOGENOUS42_DEBUG.audit.scores), {
  byGate: Array(16).fill(8), single: 0, tree: 16, lut: 16, full: 64,
});
equal('proper-time rates', await page.evaluate(() => [ENDOGENOUS42_DEBUG.cognitiveProperTimeRate(12, 1), ENDOGENOUS42_DEBUG.cognitiveProperTimeRate(12, 2), ENDOGENOUS42_DEBUG.cognitiveProperTimeRate(12, 0)]), [6, 4, 12]);

const cold = { env3: 0, past3: 0, now3: 0, brain12: 0xAAA, rad48: 0n };
equal('cold start', audit.cold[0], cold);
equal('saturated start', audit.hot[0], { ...cold, rad48: 0xFFFFFFFFFFFFn });
const count = word => word.toString(2).split('1').length - 1;
equal('each flipped bit enters the ring once before wrap', audit.cold.slice(0, 17).map(u => count(u.rad48)),
  [0, 1, 2, 4, 4, 5, ...Array(11).fill(count(0xAAA ^ 0xE76))]);
equal('hot and cold states invert at every tick', await page.evaluate(() => {
  const D = ENDOGENOUS42_DEBUG, { cold, hot } = D.audit;
  return [cold, hot].map(path => path.slice(1).map(u => D.invertClosedUniverse(0xE76, u)));
}), [expectedCold.slice(0, 17), expectedHot.slice(0, 17)]);
const lut = await page.evaluate(() => {
  const D = ENDOGENOUS42_DEBUG;
  return Array.from({ length: 64 }, (_, i) => D.eval6Lut(D.LUT, i));
});
equal('all 64 LUT addresses, including the high word', lut, [...0x6996699669966996n.toString(2).padStart(64, '0')].reverse().map(Number));
equal('independent four-bit parity', lut.slice(0, 16), Array.from({ length: 16 }, (_, i) => count(i) % 2));
equal('independent six-bit parity over all addresses', await page.evaluate(() => {
  const D = ENDOGENOUS42_DEBUG;
  return Array.from({ length: 64 }, (_, i) => D.eval6Lut(D.REFERENCE, i));
}), Array.from({ length: 64 }, (_, i) => count(i) % 2));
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
// Observe the actual colors handed to kit.solid during a synchronous redraw.
const materialColors = () => page.evaluate(() => {
  const sc = TRV.solids[0], { bead, ring } = sc;
  const slots = [], rings = [];
  sc.bead = (p, opts) => {
    if (opts.key.startsWith('cold-slot-')) slots[Number(opts.key.slice(10))] = opts.color;
    return bead(p, opts);
  };
  sc.ring = (p, opts) => { rings.push(opts.color); return ring(p, opts); };
  try {
    document.querySelector('#tick').dispatchEvent(new Event('input'));
    TRV.kit.flush();
  } finally {
    Object.assign(sc, { bead, ring });
  }
  const { cyan, magenta, violet } = TRV.palette;
  return { slots, rings, cyan, magenta, violet };
});
const handle = page.locator('button.handle#stageHandle');
const maxima = [3, 17, 15, 17, 63];
for (const [i, id] of PRESETS.entries()) {
  await select(page, i, 0);
  equal('selected card ' + id, (await current()).card, id);
  check('one key result and at most six supporting readings', await page.locator('#readouts > .key').count() === 1 &&
    await page.locator('#readouts > .wide').count() <= 6);
  const pos = await handle.boundingBox();
  check('visible projected handle ' + id, !!pos);
  if (!pos) continue;
  const x = pos.x + pos.width / 2, y = pos.y + pos.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  const samples = [];
  for (const [dx, dy] of [[12, 4], [40, 39], [41, 41], [42, 44], [80, 78], [115, 116]]) {
    await page.mouse.move(x + dx, y + dy);
    samples.push((await current()).n);
  }
  check('monotone diagonal drag ' + id, samples.every((v, j) => !j || v >= samples[j - 1]) &&
    samples.at(-1) > samples[0], JSON.stringify(samples));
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
  equal(id + ' in English including hidden tooltips', await english(page), []);
}
await select(page, 0, 3);
equal('floating addition exposes rounding loss', await read('round'), '(a + b) + 1 = 1   ·   a + (b + 1) = 0');
equal('three active gates cost three units, external load stays zero', [await read('load'), await read('external')], ['12 / 4 = 3', '0']);
await select(page, 1, 3);
equal('tick three has peak flips and lowest rate', [await read('flips'), await read('rate')], ['2', '4']);
await page.locator('#tick').fill('6');
equal('slider reaches learned law', (await current()).u.brain12, 0xE76);
await handle.focus();
for (let i = 7; i <= 16; i++) {
  await page.keyboard.press('ArrowRight');
  equal('cruise at ' + i, [await read('errors'), await read('rate'), await read('flips')], ['0 / 0', '12', '0']);
}
equal('live ring, Hamming weight, inverse and axis audit', await Promise.all(['rad', 'weight', 'recovered', 'bijection256'].map(read)),
  ['0x140CA', '6', '69/69', '256/256']);
const material = await materialColors();
equal('cold empty slots and stored ones', material.slots, Array.from({ length: 48 }, (_, i) =>
  (0x140CAn >> BigInt(i)) & 1n ? material.magenta : material.cyan));
await page.keyboard.press('ArrowRight');
equal('live cold wrap', (await current()).u.brain12, 0xE66);
await page.keyboard.press('ArrowLeft');
await page.keyboard.press('Home');
equal('rewind from 16 restores actual live registers', (await current()).u, cold);
await select(page, 2, 4);
for (const [system, expected] of [[1, '12 / 2 = 6'], [2, '12 / 4 = 3']]) {
  await page.click('[data-system="' + system + '"]');
  equal('System ' + system + ' gate budget', await read('rate'), expected);
  const color = await materialColors();
  equal('selected channel at 0100', color.rings.at(-1), system === 1 ? color.magenta : color.violet);
}
await page.click('[data-system="1"]');
await page.locator('#tick').fill('3');
const reflex = await materialColors();
equal('correct reflex channel at 0011', reflex.rings.at(-1), reflex.cyan);
await select(page, 3, 8);
equal('bath comparison', [await read('hot'), await read('match')], ['0x189', '12/12   ·   0/12']);
equal('hot readout includes arrival and wrap', [await read('arrival'), await read('hold'), await read('wrap')],
  ['0xAAA → 0xBAB → 0x98B → 0x18B → 0x189', '0x189', '0x189 → 0x199']);
await select(page, 4, 63);
equal('puncture only (1,1)', await page.evaluate(() => [0, 1, 2, 3].map(ENDOGENOUS42_DEBUG.polarity)), [0, -1, 1, null]);
equal('last LUT row', await read('lookup'), '(LUT >> 63) & 1 = 0');
equal('all affine truth tables', await page.evaluate(() => Array.from({ length: 16 }, (_, g) => g).filter(ENDOGENOUS42_DEBUG.affine)),
  [0, 3, 5, 6, 9, 10, 12, 15]);
equal('12 u64 weights', await page.evaluate(() => {
  const { L1, L2 } = ENDOGENOUS42_DEBUG.audit;
  return [L1.length, L2.length, L1.byteLength + L2.byteLength, L1.buffer === L2.buffer];
}), [6, 6, 96, true]);
// Independent truth tables and base-4 precession, including every hidden address.
const words = await page.evaluate(() => {
  const { L1, L2 } = ENDOGENOUS42_DEBUG.audit;
  return [...L1, ...L2];
});
for (const [lane, word] of words.entries()) {
  const expected = Array.from({ length: 64 }, (_, i) => lane < 6 ?
    (count(i) + Number(lane > 0 && (i & (3 << (lane - 1))) === (3 << (lane - 1)))) % 2 :
    count(i & (63 ^ (1 << (lane - 6)))) % 2);
  equal('all addresses in word ' + lane, [...word.toString(2).padStart(64, '0')].reverse().map(Number), expected);
}
equal('64 hidden vectors × 64 throat inputs and inverses', await page.evaluate(() => {
  const D = ENDOGENOUS42_DEBUG;
  let passed = 0;
  for (let h = 0; h < 64; h++) {
    let x = 0n;
    for (let j = 0; j < 6; j++) if ((h >> j) & 1) x |= 32n << BigInt(6 * j);
    const delta = h ^ (h.toString(2).split('1').length % 2 === 0 ? 63 : 0);
    for (let u = 0; u < 64; u++) {
      const v = D.couple(x, u);
      const out = parseInt([...((u ^ delta).toString(4).padStart(3, '0'))].map(d => '1320'[d]).join(''), 4);
      const back = D.uncouple(x, out);
      if (v.x36 === x && v.h6 === h && v.delta6 === delta && v.out6 === out && back.u6 === u && back.x36 === x) passed++;
    }
  }
  return passed;
}), 4096);

await page.locator('#infoBtn').click();
check('drawer contains all four neutral evidence tiers', await page.locator('#drawer .lean.num, #drawer .lean.model, #drawer .lean.argued, #drawer .lean.open').count() === 4);
check('drawer has no green Lean box', await page.locator('#drawer .lean:not(.num):not(.model):not(.argued):not(.open)').count() === 0);
equal('no theorem links', await page.locator('[data-lean-gid]').count(), 0);
equal('English drawer has no Chinese leftovers', await english(page), []);
equal('drawer computed inverse total', await page.locator('#drawer .num output').innerText(), '256/256');
check('ring weight, interpretation and literature have separate evidence', await page.evaluate(() => {
  const box = cls => document.querySelector('#drawer .' + cls).innerText;
  return box('num').includes('Hamming weight 6') && !/heat/i.test(box('num')) &&
    /Landauer heat dissipation/.test(box('model')) && /low-entropy sink/.test(box('model')) &&
    /Landauer \(1961\)/.test(box('argued')) && /Bennett \(1973\)/.test(box('argued')) &&
    ['Aleksander', 'Morton', 'Petersen', 'Ma et al.', 'Kahneman', 'Friston'].every(name => box('argued').includes(name)) &&
    ['billion bits', 'shared radiation bath', 'qualia'].every(term => box('open').includes(term));
}));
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
// Scan all rendered pixels, including the antialiased edges. Check the WebGL buffer
// separately from the final image, where the HUD and CSS are also composited.
async function colors(p, label, expectedSize) {
  const png = await p.screenshot({ type: 'png', timeout });
  const pixels = await bounded(p.evaluate(async data => {
    const image = new Image();
    image.src = 'data:image/png;base64,' + data;
    await image.decode();
    const scan = source => {
      const c = document.createElement('canvas');
      c.width = source.width; c.height = source.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(source, 0, 0);
      const rgba = ctx.getImageData(0, 0, c.width, c.height).data;
      let green = 0, lit = 0;
      for (let i = 0; i < rgba.length; i += 4) {
        const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
        if (g > 180 && g - r > 70 && g - b > 35) green++;
        if (Math.max(r, g, b) > 100 && rgba[i + 3] > 128) lit++;
      }
      return { green, lit };
    };
    return { size: [image.width, image.height], gl: scan(document.querySelector('#stage .solid-gl')), rgb: scan(image) };
  }, png.toString('base64')), 'RGB scan');
  check(label + ' WebGL and composited RGB have no emerald pixels', pixels.gl.green === 0 && pixels.rgb.green === 0 &&
    pixels.gl.lit > 100 && pixels.rgb.lit > 100 && isDeepStrictEqual(pixels.size, expectedSize), JSON.stringify(pixels));
}
const frames = [3, 6, 11, 8, 42];
const stillEvidence = [
  ['N_active = 3', '⌊12 / (1 + 3)⌋ = 3', '(a + b) + 1 = 1', 'a + (b + 1) = 0'],
  ['T6 · 0xE76', 'T16 · R₄₈ = 0x140CA', '69/69'],
  ['8/16', 'XOR 16/16', 'LUT 16/16', 'τ = 6 → 3'],
  ['T8', '0x189 · 0/12', 'T16 · R₄₈ 0x140CA | 0x335'],
  ['x₃₆ 0xDE57A132A', 'h₆ 011001', 'Δ₆ 100110', 'u₆ 42 → u′₆ 17 ↶ 42', '10 → +1'],
];
for (const [i, n] of frames.entries()) {
  await select(page, i, n);
  await colors(page, 'stage ' + i, [1440, 900]);
  for (const lang of ['zh', 'en']) {
    const still = await bounded(openStill(T, BOOK, ID, PRESETS[i], lang), 'open still');
    equal('canonical still ' + i + ' ' + lang, await still.evaluate(() => ENDOGENOUS42_DEBUG.state.n), n);
    const label = await still.innerText('#stageResult');
    check('published evidence ' + i + ' ' + lang, stillEvidence[i].every(part => label.includes(part)), label);
    if (i === 1) check('still labels stored bits', /(?:置位权重|Hamming weight) = 6/.test(await still.textContent('#stageResult')));
    await colors(still, 'still ' + i + ' ' + lang, [800, 450]);
    await still.context().close();
  }
}
const cover = await T.open(BOOK, ID, '?lang=zh&thumb=1', { viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
await bounded(cover.evaluate(() => TRV_THUMB()), 'cover');
await settle(cover);
await colors(cover, 'cover', [1280, 720]);
await cover.context().close();

for (const [width, height] of [[1440, 900], [390, 844], [360, 640], [334, 500]]) {
  const p = await T.open(BOOK, ID, '?lang=en&embed=figure&preset=' + PRESETS[0], { viewport: { width, height } });
  const state = () => p.evaluate(() => ENDOGENOUS42_DEBUG.state);
  const click = selector => p.locator('#stops ' + selector).click({ timeout });
  for (const [i, n] of frames.entries()) {
    await select(p, i, n);
    check(width + 'px embedded controls fit ' + i, await p.evaluate(() => {
      const stops = document.querySelector('#stage > #stops.hud-tr');
      const controls = [stops, ...stops.querySelectorAll('.choices:not([hidden]) :is(button,select)')];
      return TRV.figure && controls.length > 1 && controls.every(el => {
        const b = el.getBoundingClientRect();
        return b.width > 0 && b.top >= 0 && b.bottom <= innerHeight && b.left >= 0 && b.right <= innerWidth;
      }) && document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight;
    }));
    if (i === 0) {
      await click('[data-tick="0"]');
      equal('external load', (await state()).n, 0);
      const example = await p.innerText('#stageResult');
      check('rounding visible in the cited HTML figure', example.includes('(a + b) + 1 = 1') && example.includes('a + (b + 1) = 0'));
      await click('#loadChoices [data-tick="3"]');
      equal('internal gates', (await state()).n, 3);
    } else if (i === 1) {
      for (const tick of [6, 16, 17]) {
        await click('#learnChoices [data-tick="' + tick + '"]');
        equal('cold stop ' + tick, (await state()).u, expectedCold[tick]);
        if (tick === 6) {
          await p.keyboard.press('Space');
          check('Space resumes after pointer stop', (await state()).playing);
          await p.locator('#learnChoices [data-tick="6"]').press('Space');
          const stopped = await state();
          check('keyboard activation stays on stop', !stopped.playing && stopped.n === 6);
        }
      }
      await click('#inverse');
      equal('inverse stop', (await state()).u, cold);
      check('inverse report names both endpoints', (await p.innerText('#stageResult')).includes('T16 → T0 (0,0,0,0xAAA,0) · 69/69'));
      await p.locator('#resetView').click();
      await p.keyboard.press('Space');
      check('Space resumes after view reset', (await state()).playing);
    } else if (i === 2) {
      await p.locator('#timeline').fill('4');
      for (const s of [1, 2, 3]) {
        await click('[data-system="' + s + '"]');
        equal('reasoning mode', (await state()).system, s);
        check('0100 distinguishes parity modes', (await p.innerText('#stageResult')).includes(['', 'S1 = 0', 'S2 = 1', '6-LUT = 1'][s]));
      }
    } else if (i === 3) {
      for (const tick of [4, 16, 17]) {
        await click('[data-mode="hot"][data-tick="' + tick + '"]');
        equal('hot stop ' + tick, (await state()).bath, expectedHot[tick]);
      }
      await click('[data-mode="clamp"]');
      equal('clamp instead of wrap', (await state()).bath.brain12, 0x189);
      await click('[data-mode="cold"]');
      const comparison = await state();
      equal('cold wrap beside hot', [comparison.mode, comparison.u.brain12, comparison.bath.brain12], ['cold', 0xE66, 0x199]);
    } else {
      const before = await state();
      await p.selectOption('#slice', '5');
      await p.locator('#timeline').fill('63');
      await p.selectOption('#throat', '23');
      await p.selectOption('#axis', 'Y');
      await p.selectOption('#gateCode', '6');
      const after = await state();
      const x = (before.x36 & ((1n << 30n) - 1n)) | (63n << 30n);
      equal('upper slice retains lower 30 bits and throat inverts', [after.proposal.x36, after.restored, after.gates], [x, { x36: x, u6: 23 }, 0xE66]);
      const lookup = (word, addr) => Number(word.toString(2).padStart(64, '0')[63 - addr]);
      const h = words.slice(0, 6).reduce((v, w, j) => v + lookup(w, Number((x >> BigInt(6 * j)) & 63n)) * 2 ** j, 0);
      const delta = words.slice(6).reduce((v, w, j) => v + lookup(w, h) * 2 ** j, 0);
      equal('live selected context', [after.proposal.h6, after.proposal.delta6], [h, delta]);
      for (const [pair, sign] of ['0', '−1', '+1', '∅'].entries()) {
        await click('[data-pair="' + pair + '"]');
        check('pair ' + pair, (await p.innerText('#stageResult')).endsWith('→ ' + sign));
      }
    }
    equal('English figure ' + i, await english(p), []);
  }
  await p.context().close();
}

// Start the reader's real embedded clock and pause on a fractional frame.
const playback = await T.newPage();
await playback.addInitScript(() => {
  const observer = new MutationObserver(() => {
    const s = window.ENDOGENOUS42_DEBUG?.state;
    if (!s?.playing || s.t < 2.5 || s.t >= 3) return;
    observer.disconnect();
    window.pausedAt = s.t;
    document.querySelector('#play').click();
  });
  observer.observe(document, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
  setTimeout(() => observer.disconnect(), 30000);
});
await T.goto(BOOK, ID, '?lang=en&embed=1&preset=' + PRESETS[1], playback);
check('autoplay advances and pauses between ticks', await until(playback, () => window.pausedAt >= 2.5, null, timeout));
const synced = async n => equal('clock, controls and integer step ' + n, await playback.evaluate(() => {
  const s = ENDOGENOUS42_DEBUG.state;
  return [s.t, s.n, s.playing, +document.querySelector('#tick').value, +document.querySelector('#timeline').value];
}), [n, n, false, n, n]);
await synced(2);
await playback.locator('#stage').focus();
await playback.keyboard.press('ArrowLeft');
await synced(1);
await playback.keyboard.press('ArrowRight');
await synced(2);
await playback.locator('#step').click();
await synced(3);
await playback.locator('#timeline').press('ArrowLeft');
await synced(2);
await playback.close();
equal('English page has no Chinese leftovers', await cjkLeftovers(page), []);
await stageFirstChecks(T, BOOK, ID, { solid: { preset: PRESETS[0] } });
check('no browser errors', T.errors.length === 0, T.errors.join('\n'));
await T.finish();
