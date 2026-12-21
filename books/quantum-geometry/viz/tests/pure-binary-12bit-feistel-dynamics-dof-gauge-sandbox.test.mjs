import { isDeepStrictEqual } from 'node:util';
import { cjkLeftovers, openStill, session, settle, stageFirstChecks, stageView } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'pure-binary-12bit-feistel-dynamics-dof-gauge-sandbox';
const cards = [
  'three-tier-3plus3plus6-dof-permission-locks',
  'feistel-leapfrog-4096-bijection-and-four-gates',
  'gauge-invisibility-tick1-and-8way-fanout-tick2',
  'landauer-bijection-vs-irreversible-erasure-heat',
  'bandwidth-proper-time-tax-and-causal-accountability',
];
const T = await session();
const { check, page } = T;
const eq = (name, got, want) => check(name, isDeepStrictEqual(got, want),
  JSON.stringify(got) + ' expected ' + JSON.stringify(want));
const state = p => p.evaluate(() => window.FEISTEL12_DEBUG.state);
const camera = p => p.evaluate(() => ({ ...window.TRV.solids[0].cam }));
const preset = i => '[data-preset="' + cards[i] + '"]';
async function pause(p) {
  await p.locator('#play').evaluate(b => { if (b.getAttribute('aria-pressed') === 'true') b.click(); });
  await settle(p);
}
async function click(selector, p = page) {
  await p.click(selector);
  await pause(p);
  return state(p);
}
async function setRange(selector, value) {
  await page.locator(selector).fill(String(value));
  await settle(page);
  return state(page);
}

async function arithmetic() {
  const results = await page.evaluate(() => {
    const api = window.FEISTEL12_DEBUG;
    const range = n => Array.from({ length: n }, (_, i) => i);
    const words = range(64), directions = range(8);
    const unpack = x => [x % 8, Math.floor(x / 8) % 8, Math.floor(x / 64)];
    const quads = u => [u % 4, Math.floor(u / 4) % 4, Math.floor(u / 16)];
    const pack = (p, n, u) => p + 8 * n + 64 * u;
    // Independent base-four permutation and truth tables in X, Y, Z order.
    const rotations = words.map(u => quads(u).reduce((v, x, k) => v + [1, 3, 2, 0][x] * 4 ** k, 0));
    const gates = words.map(u => directions.map(n => {
      const bits = [n % 2, Math.floor(n / 2) % 2, Math.floor(n / 4)];
      const [x, y, z] = bits;
      const tables = [[0, 1, y, 1 - y * z], [0, 1, z, 1 - x * z], [0, 1, x, 1 - x * y]];
      return quads(u).reduce((v, mode, k) => v + tables[k][mode] * 2 ** k, 0);
    }));
    function step(h, d, e = 0) {
      const [p, n, u] = unpack(h);
      return pack(n, p ^ gates[u][n] ^ e, rotations[u ^ d]);
    }
    const states = range(4096);
    const packing = states.every(h => {
      const [p, n, u] = unpack(h);
      return api.pack12(p + 8, n + 8, u + 64) === h &&
        api.past3Of(h) === p && api.now3Of(h) === n && api.inner6Of(h) === u;
    });
    const gateOK = words.every(u => directions.every(n => api.selfForce3(n, u) === gates[u][n]));
    const rot = words.map(api.rotInner42);
    const fixed = words.filter(i => rot[i] === i);
    const cycles = words.filter(i => rot[i] > i && rot[rot[i]] > i);
    const triples = words.every(i => rot[rot[rot[i]]] === i);
    let inverse = null, forward = null, count = 0;
    for (const e of directions) for (const d of words) {
      const images = new Set();
      for (const h of states) {
        const actual = api.stepDynamics12(e, d, h);
        images.add(actual);
        if (actual !== step(h, d, e)) forward ??= { e, d, h, actual, expected: step(h, d, e) };
        if (api.invertDynamics12(e, d, actual) !== h) inverse ??= { e, d, h };
      }
      if (images.size === 4096) count++;
    }
    const locked = states.filter(x => x % 8 === 3);
    const legal = locked.filter(x => unpack(x)[1] === 5);
    const lock = api.permissions(2712, 0, legal[0]);
    const tampered = api.permissions(2712, 0, legal[0] + 1);
    const fans = [2712, 2714].map(seed => {
      const hits = Array(8).fill(0), first = new Set();
      for (const d of words) {
        const h = step(seed, d), next = step(h, 0);
        first.add(h % 64);
        hits[unpack(next)[1]]++;
      }
      return { first: [...first], hits, actual: api.fanout(seed) };
    });
    const images = words.every(d => {
      const a = api.landauer(d, false), b = api.landauer(d, true);
      return a.size === 64 && a.pairs === 0 && a.lost === 0 && b.size === 32 && b.pairs === 32 && b.lost === 1 &&
        words.every(x => a.image[x] === rotations[x ^ d] && b.image[x] === x - x % 2);
    });
    const timing = words.every(d => {
      const w = d.toString(2).split('1').length - 1;
      return api.popcnt6(d) === w && api.rate(w) === Math.floor(14 / (w + 1));
    });
    const history = words.every(d => {
      let h = 2712;
      return api.rollout(h, d, 6).every((v, i) => {
        if (i) h = step(h, i === 1 ? d : 0);
        return v === h;
      });
    });
    return { packing, gateOK, rotation: rot.every((x, i) => x === rotations[i]), fixed, cycles: cycles.length, triples,
      inverse, forward, count, legal: [locked.length, legal.length], lock, tampered, fans, images, timing, history,
      inertia: api.rollout(45, 0, 3).map(unpack), fixedState: api.stepDynamics12(0, 0, 2688) };
  });
  const r = results;
  check('All 4096 words pack, mask and unpack', r.packing);
  check('Four gate truth tables across 64 mixed regimes', r.gateOK);
  eq('R42 has only fixed point 42 and 21 three-cycles', [r.rotation, r.fixed, r.cycles, r.triples], [true, [42], 21, true]);
  eq('Feistel forward and inverse for 512 × 4096 states including NAND', [r.forward, r.inverse, r.count], [null, null, 512]);
  eq('Inertia lasts one spatial tick', r.inertia[1], [5, 5, 21]);
  eq('Internal precession', r.inertia.map(row => row[2]), [0, 21, 63, 0]);
  eq('Full fixed point', r.fixedState, 2688);
  eq('Permission cuts 4096 to 512 to 64', [r.legal, r.lock, r.tampered.accepted],
    [[512, 64], { locked: 512, legal: 64, accepted: true }, false]);
  for (const [i, f] of r.fans.entries()) {
    const hits = i ? Array(8).fill(8) : [4, 4, 4, 4, 12, 12, 12, 12];
    eq('Gauge invariance and exact octant spectrum ' + (2712 + 2 * i), f,
      { first: [i ? 59 : 43], hits, actual: { common: 64, hits, directions: 8 } });
  }
  check('Landauer 64 images vs 32 two-to-one pairs for every rewrite', r.images);
  check('Proper-time Hamming divisor for all 64 masks', r.timing);
  check('Every six-tick history uses the written gate', r.history);
}

async function layout(p, label, figure = false) {
  const view = await stageView(p, '#stage', figure);
  eq(label + ' layout and HUD', [view.layout, view.hud], [[], []]);
  const frame = await p.evaluate(() => {
    const stage = document.getElementById('stage');
    const get = id => document.querySelector(id).getBoundingClientRect();
    const box = get('#stage'), h = get('#stageHandle'), top = get('.hud-tl').bottom, bottom = get('.hud-bl').top;
    const center = document.elementFromPoint(h.x + h.width / 2, h.y + h.height / 2);
    const inside = h.top >= top && h.bottom <= bottom && h.left >= box.left && h.right <= box.right;
    const visible = center?.id === 'stageHandle';
    window.TRV.kit.flush();
    const src = stage.querySelector('.solid-gl') || stage.querySelector('#cv');
    const cv = document.createElement('canvas');
    cv.width = 180;
    cv.height = 180;
    const ctx = cv.getContext('2d');
    ctx.drawImage(src, 0, 0, 180, 180);
    const rgba = ctx.getImageData(0, 0, 180, 180).data;
    let x0 = 180, y0 = 180, x1 = 0, y1 = 0;
    for (let i = 0; i < rgba.length; i += 4) {
      if (rgba[i + 3] < 50) continue;
      const x = (i / 4) % 180, y = Math.floor(i / 720);
      x0 = Math.min(x, x0);
      x1 = Math.max(x, x1);
      y0 = Math.min(y, y0);
      y1 = Math.max(y, y1);
    }
    const green = color => {
      if (!color.startsWith('rgb') && !color.startsWith('color(srgb')) return false;
      const [r, g, b, a = 1] = color.match(/[\d.]+/g).map(Number);
      const threshold = color.startsWith('rgb') ? 20 : 20 / 255;
      return a > 0 && g > Math.max(r, b) + threshold;
    };
    const stray = [...document.querySelectorAll('body *')].filter(el => {
      const s = getComputedStyle(el);
      return [s.color, s.backgroundColor, s.borderTopColor, s.borderRightColor, s.borderBottomColor, s.borderLeftColor].some(green);
    }).map(el => el.id || el.className);
    return { size: getComputedStyle(stage).containerType, visible, inside, stray,
      extent: Math.max(x1 - x0, y1 - y0) / 180,
      overflow: document.documentElement.scrollWidth - innerWidth };
  });
  check(label + ' scene extent ≥ 0.54 and accessible handle', frame.extent >= .54 && frame.visible && frame.inside,
    JSON.stringify(frame));
  eq(label + ' containment, colors and width', [frame.size, frame.stray, frame.overflow], ['size', [], 0]);
}

async function sceneColors() {
  return page.evaluate(() => {
    const { solids: [sc], kit, palette } = window.TRV;
    const allowed = new Set([palette.blue, palette.violet, palette.magenta, palette.ink, palette.amber]);
    const unexpected = new Set(), originals = {};
    let amber = 0;
    for (const method of ['bead', 'surface', 'poly', 'tube', 'arrow', 'line', 'ring']) {
      originals[method] = sc[method];
      sc[method] = (...args) => {
        const style = args.at(-1);
        if (!allowed.has(style.color)) unexpected.add(method + ' ' + style.color);
        if (style.color === palette.amber) amber++;
        if (style.edges && style.edges !== palette.ink) unexpected.add(method + ' edges');
        return originals[method](...args);
      };
    }
    try {
      kit.flush();
      return [[...unexpected], amber];
    } finally {
      Object.assign(sc, originals);
    }
  });
}

async function handles(i) {
  const h = page.locator('#stageHandle');
  const before = await camera(page);
  for (const [key, delta] of [['Home', 0], ['ArrowRight', 1], ['ArrowUp', 2], ['ArrowLeft', 1],
    ['End', 63], ['ArrowDown', 62]]) {
    await h.press(key);
    await settle(page);
    eq('Handle ' + i + ' ' + key, [Number(await h.getAttribute('aria-valuenow')),
      Number(await page.inputValue('#delta')), (await state(page)).delta], [delta, delta, delta]);
  }
  const end = await h.boundingBox();
  await setRange('#delta', 24);
  const box = await h.boundingBox();
  check('Slider projects handle ' + i, Math.hypot(box.x - end.x, box.y - end.y) > 1);
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (const sign of [1, -1]) {
    const values = [];
    for (const dy of [0, 39, 40, 41, 80]) {
      await page.mouse.move(x + sign * 40, y + sign * dy);
      values.push(Number(await h.getAttribute('aria-valuenow')));
    }
    check('Continuous diagonal crossing ' + i + ' / ' + sign,
      sign * (values[0] - 24) > 0 && values[2] === 24 && sign * (values[4] - 24) < 0 &&
      values.slice(1).every((v, j) => sign * (values[j] - v) >= 0) && Math.abs(values[1] - values[3]) <= 1,
      JSON.stringify(values));
  }
  await page.mouse.move(x + 63, y, { steps: 4 });
  await page.mouse.up();
  await settle(page);
  const drag = (await state(page)).delta;
  check('Drag changes slider ' + i, drag > 24 && Number(await page.inputValue('#delta')) === drag);
  eq('Handle never orbits ' + i, await camera(page), before);
}

async function interactions() {
  eq('No theorem links', await page.locator('[data-lean-gid]').count(), 0);
  eq('Evidence tiers', await page.locator('#drawer .lean').evaluateAll(boxes =>
    boxes.map(box => [box.className, box.querySelector('.ok')?.textContent])),
    [['lean num', 'NUM'], ['lean model', 'MODEL'], ['lean argued', 'ARGUED'], ['lean open', 'OPEN']]);
  check('Open problem identified', (await page.textContent('#drawer .lean.open')).includes('prob-ch38-feistel-multi-cell-symplectic-yangmills-and-landauer'));
  eq('Card order', await page.locator('[data-preset]').evaluateAll(xs => xs.map(x => x.dataset.preset)), cards);
  for (const lang of ['zh', 'en']) {
    await click('[data-lang-set="' + lang + '"]');
    eq(lang + ' standalone breadcrumb', await page.locator('header.top .crumb[href="../"]:visible').allInnerTexts(),
      [lang === 'zh' ? '◂ 可视化索引' : '◂ Visualizations']);
    const aria = await page.locator('#stage').evaluate(s => [s.getAttribute('role'), s.getAttribute('aria-keyshortcuts'),
      s.getAttribute('aria-label'), s.dataset.ariaEn]);
    eq(lang + ' stage ARIA', aria, ['region', 'a d w s + - r', lang === 'zh' ? '十二位动力学三维舞台' : '3D stage for twelve-bit dynamics', '3D stage for twelve-bit dynamics']);
    await click('#infoBtn');
    if (lang === 'en') eq('English drawer', await cjkLeftovers(page), []);
    await page.keyboard.press('Escape');
    eq(lang + ' Escape restores focus', await page.evaluate(() => document.activeElement.id), 'infoBtn');
    await settle(page);
    for (const [i, id] of cards.entries()) {
      eq(lang + ' card ' + i, (await click(preset(i))).card, id);
      if (lang === 'en') eq('No CJK card ' + i, await cjkLeftovers(page), []);
      await layout(page, lang + ' desktop ' + i);
      if (lang === 'en') {
        eq('Palette and amber marks ' + i, await sceneColors(), [[], [1, 1, 3, 2, 2][i]]);
        await handles(i);
      }
    }
  }
  await click(preset(0));
  const start = await setRange('#delta', 0);
  const tamper = await click('#tamper');
  eq('Tamper intercepted without publishing the candidate', [tamper.candidate, tamper.next, tamper.lock.accepted],
    [start.next ^ 1, start.next, false]);
  check('Visible rejection', (await page.textContent('#result')).includes('blocked'));
  eq('Tamper warning uses only semantic colors', await sceneColors(), [[], 1]);
  check('Restore causal lock', (await click('#tamper')).lock.accepted);
  eq('Boundary input changes only public bits', (await setRange('#ext', 7)).next, start.next ^ 56);
  eq('Flip most significant private bit', (await click('[data-bit="5"]')).delta, 32);
  await click(preset(1));
  await setRange('#delta', 0);
  for (const [i, gate] of [0, 21, 42, 63].entries()) {
    await page.selectOption('#gate', String(gate));
    await settle(page);
    const s = await state(page);
    eq('Gate ' + gate, [s.seed, s.force, s.back, s.check], [45 + 64 * gate, [0, 7, 6, 5][i], s.seed, { images: 4096, recovered: 4096 }]);
  }
  check('Inverse displayed', (await click('#inverse')).inverse && (await page.textContent('#caption')).includes('Φ⁻¹'));
  eq('Full fixed point control', (await click('#rest')).next, 2688);
  await click(preset(2));
  for (const seed of [2712, 2714]) {
    const s = await click('[data-seed="' + seed + '"]');
    eq('Displayed spectrum ' + seed, s.fan.hits, seed === 2712 ? [4, 4, 4, 4, 12, 12, 12, 12] : Array(8).fill(8));
    check('Spectrum visible ' + seed, (await page.textContent('#result')).includes(s.fan.hits.join(' ')));
  }
  await click(preset(3));
  for (const erase of [1, 0]) {
    const { map } = await click('[data-erase="' + erase + '"]');
    eq('Image and collision counts ' + erase, [map.size, map.pairs, map.lost], erase ? [32, 32, 1] : [64, 0, 0]);
    eq('Phase ring palette ' + erase, await sceneColors(), [[], 2]);
  }
  const well = await click(preset(4));
  eq('Weight and refresh spectra', [well.weights, well.rates], [[1, 6, 15, 20, 15, 6, 1], [14, 7, 4, 3, 2, 2, 2]]);
  for (const [d, expected] of [[0, 14], [1, 7], [63, 2]]) {
    const s = await setRange('#delta', d);
    eq('Clock Δ=' + d, s.rate, expected);
    check('Visible refresh and trajectory ' + d, (await page.textContent('#caption')).includes('= ' + expected) &&
      (await page.textContent('#result')).includes(s.path.map(h => Math.floor(h / 8) % 8).join(' → ')));
  }
  eq('Rewind', (await click('#rew')).delta, 0);
  eq('Step', (await click('#step')).delta, 1);
  eq('Scan', (await setRange('#lam', 37)).delta, 37);
  const home = await camera(page);
  for (const key of ['d', 'w', '+']) {
    await page.locator('#stage').press(key);
    await settle(page);
  }
  const moved = await camera(page);
  check('Stage rotates and zooms', moved.yaw !== home.yaw && moved.pitch !== home.pitch && moved.zoom > home.zoom);
  await page.locator('#stage').press('r');
  await settle(page);
  eq('Camera reset', await camera(page), home);
}

async function offscreenClock() {
  const p = await T.open(BOOK, ID, '?embed=1', { viewport: { width: 390, height: 500 }, reducedMotion: 'reduce' });
  await settle(p);
  const before = await p.evaluate(() => {
    const sc = window.TRV.solids[0];
    window.scrollTo(0, document.documentElement.scrollHeight);
    return new Promise(resolve => {
      const observer = new IntersectionObserver(([entry]) => {
        observer.disconnect();
        // Let the kit's own visibility observer finish parking the renderer first.
        requestAnimationFrame(() => resolve([entry.isIntersecting, sc.parked(), sc.contexts, window.FEISTEL12_DEBUG.state.delta]));
      });
      observer.observe(sc.el);
    });
  });
  const [visible, parked, contexts, delta] = before;
  check('Embedded stage parks after scrolling away', !visible && parked && contexts > 0, JSON.stringify(before));
  await p.locator('#step').evaluate(b => b.click());
  await settle(p);
  eq('Offscreen clock advances without recreating WebGL', await p.evaluate(() => {
    const sc = window.TRV.solids[0];
    return [window.FEISTEL12_DEBUG.state.delta, sc.parked(), sc.contexts];
  }), [delta + 1, true, contexts]);
  await p.context().close();
}

async function devices() {
  for (const [width, height, figure] of [[390, 844, false], [360, 500, true], [334, 500, true]]) {
    for (const lang of ['zh', 'en']) {
      const p = await T.open(BOOK, ID, '?lang=' + lang + (figure ? '&embed=1&preset=' + cards[0] : ''),
        { viewport: { width, height }, reducedMotion: 'reduce' });
      await settle(p);
      for (const [i, id] of cards.entries()) {
        if (i) await click('[data-tour="next"]', p);
        const s = await state(p);
        const label = [lang, width, i].join(' ');
        eq(label + ' reduced motion', [s.card, s.playing], [id, false]);
        await layout(p, label, figure);
      }
      await p.context().close();
    }
  }
  for (const [i, id] of cards.entries()) {
    const p = await openStill(T, BOOK, ID, id, 'en');
    const s = await state(p);
    eq('Still ' + id, [s.card, s.delta, s.playing], [id, [18, 0, 17, 27, 13][i], false]);
    await p.context().close();
  }
}
async function offscreenPreset() {
  const p = await T.open(BOOK, ID, '?embed=1&lang=en', {
    viewport: { width: 334, height: 500 }, reducedMotion: 'reduce'
  });
  await settle(p);
  const preset = cards[1];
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
    [selected.card, selected.delta, ...await renderer()], [preset, 0, true, true, contexts]);
  await p.locator('#lam').evaluate(input => {
    input.value = '1';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await settle(p);
  eq('Offscreen clock changes state without recreating WebGL',
    [(await state(p)).delta, ...await renderer()], [1, true, true, contexts]);
  await stage.evaluate(el => el.scrollIntoView({ block: 'start' }));
  check('Stage re-enters the viewport', await intersection());
  await settle(p);
  const resumed = await state(p);
  eq('One context resumes the latest preset and clock',
    [resumed.card, resumed.delta, ...await renderer()], [preset, 1, false, false, contexts + 1]);
  await p.context().close();
}

try {
  await offscreenPreset();
  await T.goto(BOOK, ID, '?lang=zh');
  await settle(page);
  await arithmetic();
  if (T.results.some(r => !r.ok)) await T.finish();
  await interactions();
  await offscreenClock();
  await devices();
  await stageFirstChecks(T, BOOK, ID, { solid: { preset: cards[0] } });
  check('No browser errors', !T.errors.length, T.errors.join('\n'));
} catch (error) {
  check('Browser suite completes', false, error.stack || String(error));
}
await T.finish();
