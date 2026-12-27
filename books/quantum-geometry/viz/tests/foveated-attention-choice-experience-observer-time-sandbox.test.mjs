import { readFileSync } from 'node:fs';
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

const source = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const entry = JSON.parse(source('../visualizations.json')).visualizations.find(item => item.id === id);
check('Live registry entry with an explicit empty Lean list',
  entry?.status === 'live' && Array.isArray(entry.lean) && entry.lean.length === 0);
equal('Registered presets', entry.presets, cards);
const chapter = 'ch38-s57-foveated-information-inflation-attention-choice-experience-and-observer-is-time';
const ledger = 'appendix-a-s03-verbatim-ledger';
const anchor = 'observer-is-time-full-lab';
for (const lang of ['zh', 'en']) {
  const text = source('../../' + lang + '/' + chapter + '.md');
  const rows = source('../../' + lang + '/' + ledger + '.md').split('\n').filter(line => /^\|\s*\*\*A215\*\*/.test(line));
  check(lang + ' A215 links to the full lab', rows.length === 1 &&
    rows[0].includes('[' + entry.code + '](' + chapter + '.md#' + anchor + ')'));
  const embeds = [...text.matchAll(/^::: \{\.viz ([^}\n]+)\}/gm)]
    .map(([block, attrs]) => ({ block, attrs: Object.fromEntries(
      [...attrs.matchAll(/(\w+)="([^"]*)"/g)].map(([, key, value]) => [key, value])) }))
    .filter(({ attrs }) => attrs.src === id);
  equal(lang + ' cited cards followed by one full lab', embeds.map(({ attrs }) => attrs.preset),
    [...entry.presets, undefined]);
  check(lang + ' anchor opens the full lab', text.split('<a id="' + anchor + '"></a>').at(1)
    ?.trimStart().startsWith(embeds.at(-1)?.block));
}

// Hold only the completion of the first real shader compile. The stage must
// leave the viewport after the renderer exists but before kit can park it.
async function parkDuringCompile() {
  const p = await T.newPage();
  await p.route('**/solid-core.js', route => route.fulfill({
    contentType: 'text/javascript',
    body: `
      import { createScene as create } from './solid-core.js?original';
      export * from './solid-core.js?original';
      export function createScene(options) {
        const scene = create(options);
        const prepare = scene.prepare;
        const gate = Promise.withResolvers();
        window.releaseShader = gate.resolve;
        scene.prepare = renderer => Promise.all([prepare(renderer), gate.promise]);
        return scene;
      }`,
  }));
  await T.goto(book, id, '?embed=1&lang=en', p);
  await p.locator('#stage[aria-busy=true] .solid-gl').waitFor();
  const move = visible => p.evaluate(visible => new Promise(resolve => {
    const stage = document.getElementById('stage');
    stage.style.transform = visible ? '' : 'translateY(200vh)';
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting !== visible) return;
      observer.disconnect();
      resolve();
    });
    observer.observe(stage);
  }), visible);
  await move(false);
  check('offscreen compile is still pending', await p.evaluate(() =>
    !TRV.solids[0].parked() && document.getElementById('stage').ariaBusy === 'true'));
  await p.evaluate(() => window.releaseShader());
  await settle(p);
  const parked = await p.evaluate(() => {
    const sc = TRV.solids[0], cv = document.getElementById('cv');
    const pixels = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
    let ink = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 128) ink++;
    return sc.contexts === 1 && sc.parked() && !document.querySelector('.solid-gl') &&
      !sc.el.hasAttribute('aria-busy') && ink > cv.width * cv.height * .01;
  });
  check('shader completion parks the first context with a visible snapshot', parked);
  await move(true);
  await settle(p);
  check('return after early parking renders a new frame', await p.evaluate(() => {
    const sc = TRV.solids[0];
    return sc.contexts === 2 && !sc.parked() && sc.faces > 0;
  }));
  await p.close();
}
await parkDuringCompile();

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
  window.previousFrame = document.getElementById('cv').toDataURL();
  return TRV.solids[0].contexts;
});
check('334×500 full embed parked before click', before > 0 && await lab.evaluate(() =>
  TRV.solids[0].parked() && document.querySelector('#stage').getBoundingClientRect().bottom <= 0));
await preset.click();
await settle(lab);
const refreshed = await lab.evaluate(() => {
  const sc = TRV.solids[0], cv = document.getElementById('cv');
  const pixels = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
  return {
    parked: sc.parked() && !document.querySelector('.solid-gl'),
    contexts: sc.contexts, changed: cv.toDataURL() !== window.previousFrame,
    drawn: pixels.some((v, i) => i % 4 === 3 && v > 128),
  };
});
check('334×500 offscreen preset refreshes the retained image once and re-parks',
  await preset.getAttribute('aria-pressed') === 'true' && refreshed.parked &&
  refreshed.contexts === before + 1 && refreshed.changed && refreshed.drawn, JSON.stringify({ before, refreshed }));
await lab.locator('#next').evaluate(button => button.click());
await settle(lab);
const after = await lab.evaluate(() => ({
  bottom: document.querySelector('#stage').getBoundingClientRect().bottom,
  parked: TRV.solids[0].parked(), contexts: TRV.solids[0].contexts,
}));
check('334×500 offscreen clock step leaves WebGL parked',
  after.bottom <= 0 && after.parked && after.contexts === refreshed.contexts, JSON.stringify({ refreshed, after }));
await lab.locator('#stage').evaluate(el => el.scrollIntoView());
await stageVisibility(true);
await settle(lab);
check('scroll back repaints the selected preset', await lab.evaluate(() =>
  !TRV.solids[0].parked() && TRV.solids[0].faces > 0));
await lab.context().close();
if (T.results.some(r => !r.ok)) await T.finish();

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
for (const attr of ['title', 'aria-label']) {
  const labels = await page.locator('[' + attr + ']').evaluateAll((els, key) => els.map(el => el.getAttribute(key)), attr);
  check('English initial-load ' + attr + ' values contain no CJK', labels.length > 0 &&
    labels.every(value => value && !/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}　-〿＀-￯]/u.test(value)), JSON.stringify(labels));
}
check('English icon titles match the localized controls', await page.evaluate(() =>
  [...document.querySelectorAll('.tbtn')].every(el => el.title === el.dataset.ariaEn && el.ariaLabel === el.title) &&
  document.getElementById('stageHandle').title === 'Depth K · 4' &&
  document.getElementById('infoBtn').innerText.toLowerCase() === 'theory interface'));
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
// Freeze an actual playing clock between ticks, then pause through its button.
const fractional = await page.evaluate(() => {
  const play = document.getElementById('play');
  TRV.kit.pause();
  clock.set(2);
  play.click();
  clock.set(2.6);
  const time = OBSERVER_TIME_DEBUG.state.t;
  const during = ['tick', 'slider'].map(id => document.getElementById(id).valueAsNumber);
  play.click();
  return [time, ...during];
});
const displayed = 2;
equal('fractional playback displays one integer on both sliders', fractional, [2.6, displayed, displayed]);
async function synced(action, n) {
  equal(action, await page.evaluate(() => {
    const { t, playing } = OBSERVER_TIME_DEBUG.state;
    return [t, playing, Number(document.getElementById('stageHandle').getAttribute('aria-valuenow')),
      ...['tick', 'slider'].map(id => document.getElementById(id).valueAsNumber)];
  }), [n, false, n, n, n]);
}
await synced('pause snaps to the displayed frame', displayed);
for (const slider of ['#tick', '#slider']) {
  await page.locator(slider).press('ArrowRight');
  await synced(slider + ' advances one', displayed + 1);
  await page.locator(slider).press('ArrowLeft');
  await synced(slider + ' goes back one', displayed);
}
await page.click('#next');
await synced('Step advances the displayed frame', displayed + 1);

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

// Check the raw WebGL pixels and the composited page, including antialiased edges.
async function checkPalette(p, name, still = false) {
  await settle(p);
  const png = await p.screenshot({ fullPage: true, animations: 'disabled' });
  // An embed parks its renderer at rest, possibly during the screenshot. settle()
  // waits for a new one to compile. A bare flush would expose its blank canvas.
  await settle(p);
  const result = await p.evaluate(async ({ src, still }) => {
    function scan(image, mark) {
      const { width, height } = image;
      const ctx = new OffscreenCanvas(width, height).getContext('2d');
      ctx.drawImage(image, 0, 0);
      const data = ctx.getImageData(0, 0, width, height).data;
      let green = 0, ink = 0, warm = 0, first;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2];
        if (data[i+3] > 128) ink++;
        if (g > 180 && g - r > 70 && g - b > 35) {
          first ??= [i/4 % width, Math.floor(i/4/width), ...data.slice(i,i+4)];
          green++;
        }
        if (mark && r > g && g > b &&
          Math.hypot(i/4 % width - mark.x - scrollX, Math.floor(i/4/width) - mark.y - scrollY) <= 8) warm++;
      }
      return { green, first, ink, warm };
    }
    // Read the stage before decoding, since the renderer may park meanwhile.
    const stage = scan(document.querySelector('#stage .solid-gl') || document.getElementById('cv'));
    const img = new Image();
    img.src = src;
    await img.decode();
    const mark = still && TRV.solids[0].marks().find(m => m.key === 'active');
    const swatch = cls => getComputedStyle(document.querySelector('#legend .sw.' + cls)).backgroundColor;
    const rgb = key => 'rgb(' + TRV.rgb[key].map(v => Math.round(v * 255)).join(', ') + ')';
    const [, g, b] = TRV.rgb.cyan;
    return {
      stage, page: scan(img, mark), display: getComputedStyle(document.getElementById('stageHandle')).display,
      aligned: b >= g && swatch('cy') === rgb('cyan') && swatch('am') === rgb('amber'),
    };
  }, { src: 'data:image/png;base64,' + png.toString('base64'), still });
  check(name + ' shared swatches and zero emerald pixels', result.aligned && result.stage.ink > 0 &&
    result.stage.green === 0 && result.page.green === 0, JSON.stringify(result));
  if (still) check(name + ' visible amber at the active mark without the handle',
    result.display === 'none' && result.page.warm > 15, JSON.stringify(result));
}
const cover = await T.open(book, id, '?thumb=1&lang=zh', {
  viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce',
});
await cover.evaluate(() => TRV_THUMB());
await settle(cover);
await checkPalette(cover, 'Cover');
await cover.context().close();

for (const lang of ['zh', 'en']) {
  const p = await T.open(book, id, '?lang=' + lang);
  await settle(p);
  await p.click('#infoBtn');
  const num = await p.locator('#drawer .num').innerText();
  const model = await p.locator('#drawer .model').innerText();
  check(lang + ' finite witnesses in NUM', ['64/64', 'Δ_mount(0) = 21', '(0,21,63,0,21)',
    '(0,2,10,21,42)', '[8,24,24,8]', '[0,8,8,8,0]', '[0,8,8,8,8]'].every(s => num.includes(s)));
  check(lang + ' time interpretation in MODEL', model.includes(lang === 'en' ? 'observer ≡ time' : '观察者 ≡ 时间'));
  const destinations = [
    ['§38.57', '../' + lang + '/' + chapter + '.html'],
    ['A215', '../' + lang + '/' + ledger + '.html#sec-appendix-a-verbatim-ledger'],
  ];
  const suffix = lang === 'en' ? '_en' : '';
  equal(lang + ' registry destinations', entry.theory.map(t => [t['label' + suffix], t['href' + suffix]]), destinations);
  equal(lang + ' chapter and ledger destinations', await p.locator('#drawer footer a:visible')
    .evaluateAll(as => as.map(a => [a.innerText, a.getAttribute('href'), a.target])),
  destinations.map(([label, href]) => [label, '../' + href, '_top']));
  const open = await p.locator('#drawer .open').innerText();
  check(lang + ' open questions', (lang === 'en' ? ['coupled lattice', 'Lorentz', 'Finsler']
    : ['耦合晶格', '洛伦兹', '芬斯勒']).every(s => open.includes(s)), open);
  await checkPalette(p, lang + ' drawer');
  await p.context().close();
}

const comparisons = [
  [['tick', 0, 'K = 0'], ['tick', 4, '253 / 16,777,216'], ['sector', 7, 's = 7'], ['sector', 42, 's = 42']],
  [['tick', 0, '101010 = 101010'], ['tick', 19, '111001 = 111001'], ['tick', 42, '000000 = 000000']],
  [['route', 1, '0 → 42 · τ = 1'], ['route', 2, '0 → 2 → 10 → 21 → 42 · τ = 4'], ['route', 0, '42 · τ = 0']],
  [['tick', 0, '000 → 000'], ['tick', 42, '000 → 111'], ['tick', 63, '111 → 111']],
  widths.map((w, i) => ['tick', i, 'W = ' + w + ' · τ = ' + [0,8,8,8,0][i]]),
];
async function framing(view, label) {
  await settle(view);
  const f = await view.evaluate(() => {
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
  for (const lang of ['zh', 'en']) {
    const still = await openStill(T, book, id, card, lang);
    equal('Still ' + card + ' ' + lang, await still.locator('#readouts .key dd').textContent(), keyValues[i]);
    await checkPalette(still, lang + ' still ' + card, true);
    await still.context().close();
  }
  await T.goto(book, id, '?lang=en&preset=' + card);
  await settle(page);
  for (const [width, height] of [[1440, 900], [390, 844], [360, 640], [334, 500]]) {
    await page.setViewportSize({ width, height });
    await settle(page);
    await framing(page, 'Scene ' + (i + 1) + ' at ' + width);
    await checkPalette(page, 'Scene ' + i + ' at ' + width);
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
  for (const lang of ['zh', 'en']) await checkFigure(i, card, lang);
}
async function checkFigure(i, card, lang) {
  const label = lang + ' figure ' + (i + 1);
  const figure = await T.open(book, id, '?lang=' + lang + '&embed=figure&preset=' + card, { viewport: { width: 334, height: 500 } });
  await settle(figure);
  await figure.locator('#play').evaluate(b => { if (b.getAttribute('aria-pressed') === 'true') b.click(); });
  await figure.locator('#tick').evaluate((slider, n) => {
    slider.value = n;
    slider.dispatchEvent(new Event('input'));
  }, stillValues[i] / (i === 4 ? 6 : 1));
  await settle(figure);
  await framing(figure, label);
  await checkPalette(figure, label);
  const strip = figure.locator('#stage > #stops.hud-tr');
  check(label + ' exposes comparisons without side panels', await strip.isVisible() &&
    await figure.locator('.side:visible, .deck:visible').count() === 0);
  for (const [attr, value, expected] of comparisons[i]) {
    const button = strip.locator('button[data-' + attr + '="' + value + '"]:visible');
    await button.click();
    await settle(figure);
    const actual = (await figure.locator('#result').textContent()).replace(/\s+/g, ' ');
    const step = label + ' ' + attr + ' ' + value;
    check(step, actual.includes(expected) &&
      await button.getAttribute('aria-pressed') === 'true', actual);
    await checkPalette(figure, step);
  }
  for (const width of [334, 740]) {
    await figure.setViewportSize({ width, height: 500 });
    await settle(figure);
    if (width === 740) await checkPalette(figure, label + ' at ' + width);
    check(label + ' controls fit at ' + width, await strip.evaluate(el => {
      const box = el.getBoundingClientRect();
      const stage = el.parentElement.getBoundingClientRect();
      return box.top >= stage.top && box.bottom <= stage.bottom && box.bottom <= innerHeight && el.scrollWidth <= el.clientWidth &&
        [...el.querySelectorAll('button,input')].every(b => {
          const r = b.getBoundingClientRect();
          return !r.width || (r.left >= 0 && r.right <= innerWidth && r.height >= 24);
        });
    }) && await overflowX(figure) === 0);
  }
  await figure.context().close();
}
await page.setViewportSize({ width: 1440, height: 900 });
await stageFirstChecks(T, book, id, { solid: { preset: cards[0] } });
check('No browser errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
