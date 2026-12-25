import { readFile } from 'node:fs/promises';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, openStill, playsAfter, prepareStill, routeLocalFonts, session, settle,
  stageFirstChecks, stageView, STILL, stillQuery, until
} from '../../../../tools/node/viz-testkit.mjs';

const screen = JSON.parse(await readFile(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8')).screen;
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
        words.every(u => a.image[u] === rotations[u ^ d] && b.image[u] === 2 * Math.floor(u / 2));
    });
    const timing = words.every(d => {
      const w = d.toString(2).split('1').length - 1;
      return api.popcnt6(d) === w && api.rate(w) === Math.floor(14 / (w + 1));
    });
    const histories = words.every(d => {
      let h = 2712;
      const [initial, ...history] = api.rollout(h, d, 6);
      return initial === h && history.length === 6 && history.every((v, i) => {
        h = step(h, i === 0 ? d : 0);
        return v === h;
      });
    });
    return { packing, gateOK, rotation: rot.every((x, i) => x === rotations[i]), fixed, cycles: cycles.length, triples,
      inverse, forward, count, legal: [locked.length, legal.length], lock, tampered, fans, images, timing, histories,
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
  const reset = await page.evaluate(() => window.FEISTEL12_DEBUG.landauer(0, true).image);
  const all = Array.from({ length: 64 }, (_, u) => u);
  const even = all.filter(u => u % 2 === 0);
  eq('Reset fixes every even input', even.map(u => reset[u]), even);
  for (const inputs of [even, all]) {
    const outputs = inputs.map(u => reset[u]);
    const hIn = entropy(inputs), hOut = entropy(outputs);
    // For a deterministic reset, H(input | output) = H(input) - H(output).
    eq('Uniform reset on ' + inputs.length + ' inputs: image size, H_in, H_out, lost bits',
      [new Set(outputs).size, hIn, hOut, hIn - hOut], inputs === even ? [32, 5, 5, 0] : [32, 6, 5, 1]);
  }
  check('Proper-time Hamming divisor for all 64 masks', r.timing);
  check('Every six-tick history uses the written gate', r.histories);
}

function entropy(samples) {
  const counts = new Map();
  for (const x of samples) counts.set(x, (counts.get(x) || 0) + 1);
  let bits = 0;
  for (const count of counts.values()) {
    const p = count / samples.length;
    bits -= p * Math.log2(p);
  }
  return bits;
}

async function controlLabels(p, lang, action) {
  const bad = await p.evaluate(({ lang, action }) => {
    const errors = [];
    for (const el of document.querySelectorAll('[title], [aria-label]')) {
      const name = el.id || el.outerHTML.slice(0, 80);
      for (const key of ['title', 'aria-label']) {
        const value = el.getAttribute(key);
        if (value !== null && (!value.trim() || (lang === 'en' && /[\u3400-\u9fff\uf900-\ufaff]/.test(value)))) {
          errors.push([name, key, value]);
        }
      }
      if (el.matches('button[aria-label]') && el.title !== el.getAttribute('aria-label')) {
        errors.push([name, el.title, el.getAttribute('aria-label')]);
      }
    }
    const labels = lang === 'en'
      ? { reset: 'Reset view', back: 'Previous experiment', rew: 'Rewind', step: 'Step forward',
          infoBtn: 'Theory interface', stageHandle: 'Private rewrite' }
      : { reset: '复位视角', back: '上一张', rew: '回到起点', step: '单步', infoBtn: '理论接口', stageHandle: '私有改写' };
    for (const [id, expected] of Object.entries({ ...labels, play: action })) {
      const el = document.getElementById(id);
      if (el?.title !== expected || el.getAttribute('aria-label') !== expected) errors.push([id, el?.title, expected]);
    }
    return errors;
  }, { lang, action });
  eq(lang + ' localized titles and labels · ' + action, bad, []);
}

async function initialControls() {
  for (const [lang, play, pause] of [['en', 'Play', 'Pause'], ['zh', '播放', '暂停']]) {
    await T.goto(BOOK, ID, '?lang=' + lang);
    const initial = await state(page);
    eq(lang + ' standalone opens paused at the declared still', [initial.card, initial.delta, initial.playing],
      [cards[0], Number(await page.getAttribute(preset(0), 'data-still')), false]);
    await controlLabels(page, lang, play);
    await page.click('#play');
    await controlLabels(page, lang, pause);
    await page.click('#play');
    await controlLabels(page, lang, play);
  }
  check('Picking a card starts playback without pressing Play', await playsAfter(page, () => page.click(preset(1))));
  await pause(page);
}

// Publication captures fill the viewport. Live captures include only the stage.
async function pixels(p, label, capture = false, scale = 1) {
  const live = capture === 'live';
  const clip = live ? await p.locator('#stage').boundingBox() : undefined;
  const png = capture ? (await p.screenshot({ clip, type: 'png' })).toString('base64') : null;
  const stats = await p.evaluate(async png => {
    const box = document.querySelector('#stage').getBoundingClientRect();
    const mark = window.TRV.solids[0].marks().find(m => m.key === 'selected');
    function sample(src) {
      const { width, height } = src;
      const cv = document.createElement('canvas');
      cv.width = width;
      cv.height = height;
      const ctx = cv.getContext('2d');
      ctx.drawImage(src, 0, 0);
      const rgba = ctx.getImageData(0, 0, width, height).data;
      let ink = 0, scene = 0, green = 0, amber = 0, selection = 0, first, top = height, bottom = -1;
      const style = getComputedStyle(document.getElementById('stage'));
      const lo = parseFloat(style.getPropertyValue('--top')) * devicePixelRatio;
      const hi = height - parseFloat(style.getPropertyValue('--bottom')) * devicePixelRatio;
      for (let i = 0; i < rgba.length; i += 4) {
        if (!rgba[i + 3]) continue;
        ink++;
        const y = Math.floor(i / 4 / width);
        top = Math.min(y, top);
        bottom = Math.max(y, bottom);
        const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
        if (y >= lo && y < hi) {
          const x = i / 4 % width;
          const distance = Math.hypot(x / devicePixelRatio + box.left - mark.x, y / devicePixelRatio + box.top - mark.y);
          if (distance > 24 && b > 65 && b > g + 12) scene++;
          if (r > 180 && g > 110 && b < 100 && r > g && g > b) {
            amber++;
            if (distance <= 24) selection++;
          }
        }
        if (g > r && g > b) {
          green++;
          first ??= [i / 4 % width, Math.floor(i / 4 / width), ...rgba.slice(i, i + 4)];
        }
      }
      return { width, height, ink, scene, amber, selection, green, first, margin: Math.min(top - lo, hi - bottom - 1) };
    }
    const stage = document.querySelector('#stage .solid-gl') || document.querySelector('#cv');
    const result = { stage: { ...sample(stage), webgl: stage.classList.contains('solid-gl') } };
    const trend = document.querySelector('#trend');
    if (!png && trend.clientWidth) result.trend = sample(trend);
    if (png) {
      const img = new Image();
      img.src = 'data:image/png;base64,' + png;
      await img.decode();
      result.composite = sample(img);
    }
    return result;
  }, png);
  check(label + ' drawn buffers without green pixels', Object.values(stats).every(s => s.ink > 0 && !s.green),
    JSON.stringify(stats));
  if (live) {
    check(label + ' live composite has scene ink and amber at the selection',
      stats.stage.webgl && stats.composite.scene > 100 && stats.composite.selection >= 10, JSON.stringify(stats));
  } else if (capture) {
    const size = [p.viewportSize().width * scale, p.viewportSize().height * scale];
    eq(label + ' native WebGL and capture size', [stats.stage.webgl, stats.stage.width, stats.stage.height,
      stats.composite.width, stats.composite.height], [true, ...size, ...size]);
    check(label + ' amber visible on stage and in print', stats.stage.amber >= 10 * scale ** 2 &&
      stats.composite.amber >= 10 * scale ** 2, JSON.stringify(stats));
  }
  return stats.stage;
}

async function stageIdentity(p, label) {
  const aria = await p.evaluate(() => {
    const stage = document.querySelector('#stage');
    const canvas = stage.querySelector('.solid-gl') || stage.querySelector('#cv');
    return [stage, canvas].map(el => [
      el.getAttribute('role'), el.getAttribute('aria-labelledby'), el.getAttribute('aria-describedby'),
      getComputedStyle(el).visibility
    ]);
  });
  eq(label + ' stage and displayed image reference the localized HUD', aria,
    ['region', 'img'].map(role => [role, 'title', 'caption result', 'visible']));
}

async function projection(p, label) {
  const result = await p.evaluate(() => {
    const sc = window.TRV.solids[0];
    const marks = sc.marks().filter(m => m.key === 'selected' || m.key === 'selected-halo');
    const h = document.getElementById('stageHandle').getBoundingClientRect();
    const x = h.x + h.width / 2, y = h.y + h.height / 2;
    return { x, y, visible: h.width > 0 && h.height > 0, selected: marks.some(m => m.key === 'selected'),
      errors: marks.map(m => Math.hypot(x - m.x, y - m.y)) };
  });
  check(label + ' handle and projected marker concentric within 1.5px',
    result.visible && result.selected && result.errors.every(d => d < 1.5), JSON.stringify(result));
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
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      return a > 0 && g > r && g > b;
    };
    const stray = [...document.querySelectorAll('body *')].filter(el => {
      const s = getComputedStyle(el);
      return [s.color, s.backgroundColor, s.borderTopColor, s.borderRightColor, s.borderBottomColor, s.borderLeftColor].some(green);
    }).map(el => el.id || el.className);
    const stops = get('#stage > .hud-tr#stops');
    const buttons = [...document.querySelectorAll('#stops button')].filter(b => b.offsetWidth);
    const cited = document.documentElement.matches('[data-embed][data-figure]');
    const fits = stops.top >= box.top && stops.bottom <= bottom && stops.left >= box.left && stops.right <= box.right &&
      buttons.length > 0 && buttons.every((b, i) => {
        const r = b.getBoundingClientRect();
        return r.left >= stops.left && r.right <= stops.right && r.top >= stops.top && r.bottom <= stops.bottom &&
          b.scrollWidth <= b.clientWidth && buttons.slice(0, i).every(other => {
            const a = other.getBoundingClientRect();
            return a.right <= r.left || a.left >= r.right || a.bottom <= r.top || a.top >= r.bottom;
          });
      });
    return { size: getComputedStyle(stage).containerType, visible, inside, stray, fits, cited,
      extent: Math.max(x1 - x0, y1 - y0) / 180,
      overflow: document.documentElement.scrollWidth - innerWidth };
  });
  check(label + ' scene extent ≥ 0.54 and accessible handle', frame.extent >= .54 && frame.visible && frame.inside,
    JSON.stringify(frame));
  eq(label + ' containment, colors, width and stops', [frame.size, frame.stray, frame.overflow, frame.cited, frame.fits],
    ['size', [], 0, figure, true]);
  await projection(p, label);
  await stageIdentity(p, label);
  const stage = await pixels(p, label, 'live');
  if ((await state(p)).card === cards[1]) {
    check(label + ' four-gate wires fit between HUD blocks', stage.margin >= 0, JSON.stringify(stage));
  }
}

async function sceneColors() {
  return page.evaluate(() => {
    const { solids: [sc], kit, palette } = window.TRV;
    const tokens = { cy: 'cyan', mg: 'magenta', vi: 'violet', am: 'amber', ik: 'ink' };
    const allowed = new Set(Object.values(tokens).map(key => palette[key]));
    const unexpected = new Set(), originals = {};
    const css = getComputedStyle(document.documentElement);
    for (const [cls, key] of Object.entries(tokens)) {
      const token = css.getPropertyValue('--' + key).trim();
      if (palette[key] !== token) unexpected.add(key);
      const rgb = token.slice(1).match(/../g).map(x => parseInt(x, 16));
      for (const el of document.querySelectorAll('#legend .sw.' + cls)) {
        if (getComputedStyle(el).backgroundColor !== 'rgb(' + rgb.join(', ') + ')') unexpected.add('swatch ' + key);
      }
    }
    let amber = 0, cyan = 0;
    for (const method of ['bead', 'surface', 'poly', 'tube', 'arrow', 'line', 'ring', 'fan']) {
      originals[method] = sc[method];
      sc[method] = (...args) => {
        const style = args.at(-1);
        if (method === 'fan' ? style.fill !== palette.stage : !allowed.has(style.color)) unexpected.add(method + ' ' + (style.color || style.fill));
        if (style.color === palette.amber) amber++;
        if (style.color === palette.cyan) cyan++;
        if (style.edges && !allowed.has(style.edges)) unexpected.add(method + ' edges');
        if (style.grid && !allowed.has(style.grid.color)) unexpected.add(method + ' grid');
        return originals[method](...args);
      };
    }
    try {
      kit.flush();
      if (!cyan) unexpected.add('missing cyan');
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

async function evidence(lang) {
  const claims = lang === 'zh' ? {
    num: ['4096 个输入', '64 个像', '32 对碰撞', '32 个偶数像', '均匀输入损失 1 位熵', '低位为 0 时损失 0 位'],
    model: ['内部规范自由度', '喉道 42', '路由', '翻转带宽', '固有时膨胀'],
    argued: ['文献结果', '平衡热浴', '擦除 1 位逻辑熵', '散热下界'],
    open: ['多胞辛规范连续极限', '跨喉热流定标', '6K 位活性分类']
  } : {
    num: ['4096 inputs', '64 images', '32 even images', '32 collision pairs', 'lose 1 bit of entropy', 'zero low bit loses none'],
    model: ['internal gauge freedom', 'routing a conserved bit', 'throat 42', 'flip bandwidth', 'proper-time dilation'],
    argued: ['Literature', 'equilibrium bath', 'erasing 1 bit of logical entropy', 'dissipates at least'],
    open: ['Many-cell symplectic gauge limits', 'cross-throat heat calibration', '6K-bit liveness']
  };
  claims.argued.push('Verlet 1967', 'Feistel 1973', 'Toffoli 1980', 'Fredkin & Toffoli 1982',
    'Landauer 1961', 'Bennett 1973', 'kᵦT ln 2');
  const boxes = await page.locator('#drawer .lean').evaluateAll(nodes =>
    Object.fromEntries(nodes.map(el => [el.querySelector('.ok').textContent, el.innerText])));
  for (const [kind, phrases] of Object.entries(claims)) {
    const wrong = phrases.filter(phrase => !isDeepStrictEqual(
      Object.keys(boxes).filter(k => boxes[k].includes(phrase)), [kind.toUpperCase()]));
    eq(lang + ' claims exclusive to ' + kind, wrong, []);
  }
  check(lang + ' MODEL excludes thermal bound', !/Landauer|兰道尔|热浴|thermal|ln\s*2|散热下界/i.test(boxes.MODEL));
}

async function heat(p, label, erase = true) {
  const s = await state(p);
  eq(label + ' phase map', [s.erase, s.map.size, s.map.pairs, s.map.lost, await p.textContent('#result')],
    erase ? [true, 32, 32, 1, '64 → 32 · 32 × (2 → 1) · 1 bit'] : [false, 64, 0, 0, '64 → 64 · 0 × (2 → 1) · 0 bit']);
}

async function shellChecks(p, closeId) {
  const mismatches = await p.evaluate(tokens => {
    const root = getComputedStyle(document.documentElement);
    return Object.entries(tokens).filter(([key, value]) => root.getPropertyValue('--tr-' + key).trim() !== value);
  }, screen);
  check('All 22 screen tokens reach the page', Object.keys(screen).length === 22 && !mismatches.length, JSON.stringify(mismatches));
  const missing = await p.evaluate(() => [
    '.app.lab#app', '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill', '.status .pill:not(.hot)',
    '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets', '#stage .scan', '#stage .vig',
    '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br',
    '#stage .hud-tr', '#tour', 'aside.col.side dl.ro', 'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]'
  ].filter(selector => !document.querySelector(selector)));
  check('Standalone shell is complete', !missing.length, missing.join(' | '));
  check('The lab has exactly five direct children in order', await p.evaluate(() => {
    const app = document.getElementById('app');
    const expected = ['header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail'];
    return document.querySelectorAll('#app.app.lab').length === 1 && app.childElementCount === 5 &&
      [...app.children].map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.'))
        .every((name, i) => name === expected[i]);
  }));

  const uniqueIds = () => {
    const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
    return document.querySelectorAll('[id="infoBtn"]').length === 1 &&
      document.querySelectorAll('aside.col.side #evidence #infoBtn').length === 1 &&
      ids.length === new Set(ids).size;
  };
  check('One sidebar info button and unique IDs before opening the drawer', await p.evaluate(uniqueIds));
  await p.click('#infoBtn');
  check('One sidebar info button and unique IDs while the drawer is open', await p.evaluate(uniqueIds));
  check('Info opens a centered modal and disables the page behind it', await p.evaluate(id => {
    const drawer = document.querySelector('#drawer'), app = document.querySelector('#app');
    const r = drawer.querySelector('.sheet').getBoundingClientRect();
    return drawer.hidden === false && app.inert === true && app.getAttribute('aria-hidden') === 'true' &&
      document.activeElement.id === id && Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4 &&
      r.width > 0 && r.width <= 760 + 2 && r.height > 0;
  }, closeId));
  const lastLink = p.locator('#drawer a[href]:visible').last();
  for (const blur of [false, true]) {
    const mode = blur ? ' after focus loss' : '';
    if (blur) await p.evaluate(() => document.activeElement.blur());
    await p.keyboard.press('Shift+Tab');
    check('Shift+Tab reaches the last visible drawer link' + mode, await lastLink.evaluate(el => el === document.activeElement));
    if (blur) await p.evaluate(() => document.activeElement.blur());
    await p.keyboard.press('Tab');
    check('Tab returns to Close' + mode, await p.evaluate(id => document.activeElement.id === id, closeId));
  }
  await p.keyboard.press('Escape');
  check('Escape restores the app and opener focus', await p.evaluate(() => {
    const app = document.querySelector('#app');
    return document.querySelector('#drawer').hidden === true && app.inert === false && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.querySelector('#infoBtn');
  }));
}

async function interactions() {
  await shellChecks(page, 'closeInfo');
  const keys = ['cyan', 'amber', 'magenta', 'violet', 'sigma', 'ink', 'void', 'stage', 'sheet', 'ok'];
  eq('Shared screen tokens and palette', await page.evaluate(keys => {
    const root = getComputedStyle(document.documentElement);
    return keys.map(key => [root.getPropertyValue('--tr-' + key).trim(),
      root.getPropertyValue(key === 'stage' ? '--stage-bg' : '--' + key).trim(), TRV.palette[key] ?? TRV.css('--tr-' + key)]);
  }, keys), keys.map(key => Array(3).fill(screen[key])));
  eq('No theorem links', await page.locator('[data-lean-gid]').count(), 0);
  T.check('Visible sidebar evidence matches the drawer without duplicate IDs', await page.evaluate(() => {
    const side = [...document.querySelectorAll('aside.col.side .lean')];
    const copy = document.querySelectorAll('#drawer .drawer-evidence .lean');
    return side.length > 0 && side.length === copy.length && !document.querySelector('.drawer-evidence [id]') &&
      side.every((box, i) => {
        const rect = box.getBoundingClientRect();
        const css = getComputedStyle(box);
        return box.closest('#evidence') && rect.width > 0 && rect.height > 0 &&
          css.visibility === 'visible' && css.display !== 'none' && Number(css.opacity) > 0 &&
          box.className === copy[i].className && box.textContent === copy[i].textContent;
      });
  }));
  eq('Evidence tiers', await page.locator('#drawer .lean').evaluateAll(boxes =>
    boxes.map(box => [box.className, box.querySelector('.ok')?.textContent])),
    [['lean num', 'NUM'], ['lean model', 'MODEL'], ['lean argued', 'ARGUED'], ['lean open', 'OPEN']]);
  check('Open problem identified', (await page.textContent('#drawer .lean.open')).includes('prob-ch38-feistel-multi-cell-symplectic-yangmills-and-landauer'));
  const registry = JSON.parse(await readFile(new URL('../visualizations.json', import.meta.url), 'utf8'));
  const entries = registry.visualizations.filter(entry => entry.id === ID);
  eq('One live registry entry with five presets and no Lean claims',
    entries.map(({ status, lean, presets }) => [status, lean, presets]), [['live', [], cards]]);
  eq('Page identity and ordered presets match the registry', await page.evaluate(() =>
    [document.body.dataset.vizId, [...document.querySelectorAll('[data-preset]')].map(el => el.dataset.preset)]),
    [ID, entries[0]?.presets]);
  for (const lang of ['zh', 'en']) {
    const edition = new URL('../../' + lang + '/', import.meta.url);
    const chapter = 'ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md';
    const section = await readFile(new URL(chapter, edition), 'utf8');
    const ledger = await readFile(new URL('appendix-a-s03-verbatim-ledger.md', edition), 'utf8');
    const row = ledger.split('\n').find(line => line.startsWith('| **A211**'));
    const anchor = 'feistel-dof-12-full-lab';
    check(lang + ' A211 links to the full §38.53 lab', row?.includes('](' + chapter + '#' + anchor + ')') &&
      section.split('<a id="' + anchor + '"></a>')[1]?.trimStart().startsWith('::: {.viz src="' + ID + '" height='));
    await click('[data-lang-set="' + lang + '"]');
    eq(lang + ' standalone breadcrumb', await page.locator('header.top .crumb[href="../"]:visible').allInnerTexts(),
      [lang === 'zh' ? '◂ 可视化索引' : '◂ VISUALIZATIONS']);
    eq(lang + ' stage keyboard shortcuts', await page.getAttribute('#stage', 'aria-keyshortcuts'), 'a d w s + - r');
    await click('#infoBtn');
    await page.keyboard.press('Shift+Tab');
    check('Reverse Tab stays in the drawer', await page.locator('#drawer a:focus').isVisible());
    await page.keyboard.press('Tab');
    check('Tab returns to Close', await page.locator('#closeInfo:focus').isVisible());
    await evidence(lang);
    if (lang === 'en') eq('English drawer', await cjkLeftovers(page), []);
    await page.keyboard.press('Escape');
    eq(lang + ' Escape restores focus', await page.evaluate(() => document.activeElement.id), 'infoBtn');
    await settle(page);
    for (const [i, id] of cards.entries()) {
      eq(lang + ' card ' + i, (await click(preset(i))).card, id);
      if (lang === 'en') eq('No CJK card ' + i, await cjkLeftovers(page), []);
      await layout(page, lang + ' desktop ' + i);
      if (lang === 'en') {
        eq('Shared swatches, cyan geometry and amber marks ' + i, await sceneColors(), [[], [1, 2, 1, 1, 2][i]]);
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
    eq('Gate ' + gate, [s.seed, s.force, s.back, s.check], [45 + 64 * gate, [0, 7, 6, 5][i], 45 + 64 * gate, { images: 4096, recovered: 4096 }]);
  }
  check('Inverse displayed', (await click('#inverse')).inverse && (await page.textContent('#caption')).includes('Φ⁻¹'));
  const fixed = await click('#rest');
  eq('Full fixed point control', [fixed.seed, fixed.next], [2688, 2688]);
  for (const mode of [2, 0, 1, 3]) {
    const s = await click('#modes [data-mode="' + mode + '"]');
    eq('Mode ' + mode + ' preserves (0,0) and Δ', [s.seed, s.delta, await page.inputValue('#gate')],
      [64 * 21 * mode, 0, String(21 * mode)]);
  }
  await setRange('#delta', 37);
  for (const word of [0, 21, 42, 63]) {
    await page.selectOption('#gate', String(word));
    const s = await state(page);
    eq('Gate menu ' + word + ' preserves (0,0) and Δ', [s.seed, s.delta], [64 * word, 37]);
  }
  eq('Explicit (5,5,42) seed', (await click('#gateSeeds [data-word="2733"]')).seed, 2733);
  await click(preset(2));
  for (const seed of [2712, 2714]) {
    const s = await click('[data-seed="' + seed + '"]');
    eq('Displayed spectrum ' + seed, s.fan.hits, seed === 2712 ? [4, 4, 4, 4, 12, 12, 12, 12] : Array(8).fill(8));
    eq('Spectrum visible ' + seed, await page.textContent('#result'), seed === 2712 ?
      '64/64 · 8/8 · [4 4 4 4 12 12 12 12]' : '64/64 · 8/8 · [8 8 8 8 8 8 8 8]');
  }
  await click(preset(3));
  await heat(page, 'Selected preset');
  for (const erase of [1, 0]) {
    const { map } = await click('[data-erase="' + erase + '"]');
    eq('Image and collision counts ' + erase, [map.size, map.pairs, map.lost], erase ? [32, 32, 1] : [64, 0, 0]);
    eq('Phase ring palette ' + erase, await sceneColors(), [[], 1]);
  }
  const well = await click(preset(4));
  eq('Weight and refresh spectra', [well.weights, well.rates], [[1, 6, 15, 20, 15, 6, 1], [14, 7, 4, 3, 2, 2, 2]]);
  for (const [d, expected, trail] of [[0, 14, '3 → 5 → 5 → 3 → 0 → 3 → 5'],
    [1, 7, '3 → 5 → 5 → 2 → 4 → 0 → 5'], [63, 2, '3 → 5 → 6 → 5 → 1 → 2 → 1']]) {
    const s = await setRange('#delta', d);
    eq('Clock Δ=' + d, s.rate, expected);
    eq('Visible trajectory ' + d, await page.textContent('#result'), 'n₀…₆  ' + trail);
    check('Visible refresh ' + d, (await page.textContent('#caption')).endsWith('= ' + expected));
  }
  eq('Rewind', (await click('#rew')).delta, 0);
  eq('Step', (await click('#step')).delta, 1);
  eq('Scan', (await setRange('#lam', 37)).delta, 37);
  check('Playback advances the rail before pause', await playsAfter(page, () => page.click('#play')));
  await pause(page);
  const paused = await state(page);
  check('Paused after real advancement', !paused.playing && paused.delta > 37);
  await page.locator('#lam').evaluate(input => {
    input.step = 'any';
    input.value = '18.6';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.step = '1';
  });
  eq('Paused fractional display', [(await state(page)).delta, await page.textContent('#tau')], [19, 'Δ 19']);
  eq('Next distinct step', [(await click('#step')).delta, await page.textContent('#tau')], [20, 'Δ 20']);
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
  // Hold one real shader preparation across the observer's offscreen verdict.
  const race = await p.evaluate(async () => {
    const { kit, solids: [sc] } = window.TRV;
    const { WebGLRenderer } = await import(new URL('vendor/three.module.min.js', kit.src).href);
    const proto = WebGLRenderer.prototype;
    const original = Object.getOwnPropertyDescriptor(proto, 'compileAsync');
    let release;
    const hold = new Promise(resolve => { release = resolve; });
    Object.defineProperty(proto, 'compileAsync', {
      configurable: true,
      set(compile) {
        Object.defineProperty(this, 'compileAsync', { value: async (...args) => {
          await hold;
          return compile.apply(this, args);
        } });
      }
    });
    const intersection = () => new Promise(resolve => {
      const observer = new IntersectionObserver(([entry]) => {
        observer.disconnect();
        requestAnimationFrame(() => resolve(entry.isIntersecting));
      });
      observer.observe(sc.el);
    });
    try {
      window.scrollTo(0, 0);
      await intersection();
      kit.flush();
      window.scrollTo(0, document.documentElement.scrollHeight);
      const visible = await intersection();
      const busy = sc.el.getAttribute('aria-busy');
      release();
      await kit.ready();
      kit.flush();
      return [visible, busy, sc.parked(), sc.contexts];
    } finally {
      release();
      if (original) Object.defineProperty(proto, 'compileAsync', original);
      else delete proto.compileAsync;
    }
  });
  eq('Context parks after offscreen shader completion', race, [false, 'true', true, contexts + 1]);
  await p.context().close();
}

async function comparisons(p, i) {
  const stop = async (key, value) => {
    const sel = '#stops [data-' + key + '="' + value + '"]';
    const s = await click(sel, p);
    eq(key + ' ' + value + ' pressed', await p.getAttribute(sel, 'aria-pressed'), 'true');
    return s;
  };
  if (i === 0) {
    eq('Lab write rejected', (await stop('tamper', 1)).lock.accepted, false);
    eq('Lab private write', (await stop('tamper', 0)).lock.accepted, true);
  } else if (i === 1) {
    for (const [mode, transition] of ['45 → 1389', '1389 → 4053', '2733 → 2717', '4077 → 5'].entries()) {
      await stop('mode', mode);
      check('Lab gate ' + mode, (await p.textContent('#caption')).endsWith('Φ ' + transition));
    }
    await stop('mode', 0);
    for (const inverse of [1, 0]) {
      await stop('inverse', inverse);
      eq('Direction of whole and inner word ' + inverse, [await p.textContent('#caption'), await p.textContent('#result')],
        inverse ? ['00 · Inertia · Φ⁻¹ 1389 → 45', '4096 / 4096 · Δ 0 · u 21 → 0'] :
          ['00 · Inertia · Φ 45 → 1389', '4096 / 4096 · Δ 0 · u 0 → 21']);
    }
  } else if (i === 2) {
    for (const seed of [2714, 2712]) {
      await stop('seed', seed);
      await stop('tick', 1);
      eq('First step ' + seed, await p.textContent('#result'), 'Tick 1 · 64 → 1 · n′ = ' + (seed === 2712 ? 5 : 7));
      await stop('tick', 2);
      eq('Second step ' + seed, await p.textContent('#result'), seed === 2712 ?
        '64/64 · 8/8 · [4 4 4 4 12 12 12 12]' : '64/64 · 8/8 · [8 8 8 8 8 8 8 8]');
    }
  } else if (i === 3) {
    for (const erase of [0, 1]) {
      await stop('erase', erase);
      await heat(p, 'Lab ' + erase, !!erase);
      await pixels(p, 'Lab ' + erase);
    }
  } else {
    for (const [d, rate] of [[0, 14], [1, 7], [13, 3], [63, 2]]) {
      eq('Lab budget Δ ' + d, (await stop('delta', d)).rate, rate);
    }
  }
}

async function devices() {
  for (const [width, height, figure] of [[390, 844, false], [360, 500, true], [334, 500, true]]) {
    for (const lang of ['zh', 'en']) {
      const p = await T.open(BOOK, ID, '?lang=' + lang + (figure ? '&embed=1&preset=' + cards[0] : ''),
        { viewport: { width, height }, reducedMotion: 'reduce' });
      await settle(p);
      if (figure) await controlLabels(p, lang, lang === 'en' ? 'Play' : '播放');
      for (const [i, id] of cards.entries()) {
        if (i) await p.click('[data-tour="next"]');
        const s = await state(p);
        const label = [lang, width, i].join(' ');
        eq(label + ' reduced motion', [s.card, s.playing], [id, false]);
        await settle(p);
        await layout(p, label, figure);
        if (!figure && lang === 'en') await comparisons(p, i);
      }
      await p.context().close();
    }
  }
  const fig = await T.open(BOOK, ID, '?embed=1&lang=en&preset=' + cards[3], { viewport: { width: 390, height: 500 } });
  await settle(fig);
  check('Visible cited figure plays past its still', await until(fig, () => {
    const s = window.FEISTEL12_DEBUG.state;
    return s.playing && s.delta > 27;
  }));
  await heat(fig, 'Direct figure load');
  await fig.context().close();
  const cover = await T.open(BOOK, ID, '?thumb=1', { viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
  await cover.evaluate(() => window.TRV_THUMB());
  await settle(cover);
  await pixels(cover, 'Cover', true);
  await cover.context().close();
}

async function wireSweep(p) {
  const failures = [];
  for (let delta = 0; delta < 64; delta++) {
    const actual = await p.locator('#delta').evaluate((slider, value) => {
      slider.value = value;
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      window.TRV.kit.flush();
      return window.FEISTEL12_DEBUG.state.delta;
    }, delta);
    const stage = await pixels(p, 'Four gates Δ ' + delta);
    if (actual !== delta || !stage.webgl || stage.amber < 100 || stage.margin < 0) {
      failures.push({ delta, actual, stage });
    }
  }
  eq('Four gates retain the amber marker inside the frame at all 64 rewrites', failures, []);
}

async function staircase(p, label) {
  const view = await p.locator('#stage').evaluate(stage => {
    const sc = window.TRV.solids[0], poly = sc.poly;
    const bars = [];
    const bounds = stage.getBoundingClientRect();
    const headings = [...stage.querySelectorAll('#weightRow th[scope=col]')];
    const boxes = [];
    const read = el => {
      const r = el.getBoundingClientRect();
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ||
          r.left < bounds.left || r.right > bounds.right || r.top < bounds.top || r.bottom > bounds.bottom ||
          el.scrollWidth > el.clientWidth || !r.width || !r.height) return 'clipped';
      if (boxes.some(b => b.left < r.right && b.right > r.left && b.top < r.bottom && b.bottom > r.top)) return 'overlap';
      boxes.push(r);
      return el.innerText.trim();
    };
    const row = selector => [...stage.querySelectorAll(selector)].map(read);
    sc.poly = (key, mesh, style) => {
      if (key.startsWith('rate-')) {
        const i = Number(key.slice(5)), cell = headings[i].getBoundingClientRect();
        const points = mesh.vertices.map(v => sc.p(v));
        const aligned = points.every(([x, y]) => x + bounds.left >= cell.left && x + bounds.left <= cell.right &&
          y + bounds.top < cell.top && y + bounds.top > stage.querySelector('.hud-tl').getBoundingClientRect().bottom);
        bars[i] = aligned ? Math.abs(points[4][1] - points[0][1]) : 0;
      }
      return poly(key, mesh, style);
    };
    try {
      window.TRV.kit.flush();
    } finally {
      sc.poly = poly;
    }
    return [row('#masks, #drop'), headings.map(read), row('#countRow td'), row('#rateRow td'),
      bars.map(height => Math.round(height * 14 / bars[0]))];
  });
  eq(label + ' visible stage labels and aligned rate bars', view, [
    ['Δ = 0, 1, 63', '14 → 7 → 2'], ['0', '1', '2', '3', '4', '5', '6'],
    ['1', '6', '15', '20', '15', '6', '1'], ['14', '7', '4', '3', '2', '2', '2'], [14, 7, 4, 3, 2, 2, 2]
  ]);
}

async function stills(lang) {
  const en = lang === 'en';
  const frames = [
    [18, 'p′ = n = 3 · n′ = 0 ⊕ 5 ⊕ 0 = 5', '4096 → 512 → 64 · Δ 18'],
    [0, (en ? '00 · Inertia' : '00 · 自由惯性') + ' · Φ 45 → 1389', '4096 / 4096 · Δ 0 · u 0 → 21'],
    [17, 'h₀ 2712 · 3 → 5 → 1 · Δ 17', '64/64 · 8/8 · [4 4 4 4 12 12 12 12]'],
    [27, (en ? 'Uniform input' : '均匀输入') + ' · u ↦ u & 0x3E', '64 → 32 · 32 × (2 → 1) · 1 bit'],
    [13, 'Δ 13 · w = 3 · ⌊14 / 4⌋ = 3', 'n₀…₆ 3 → 5 → 7 → 0 → 4 → 2 → 5']
  ];
  // T.open fixes DPR at 1. Use the publication context and preparation from viz-thumbs for 2×.
  const print = await T.browser.newContext({
    viewport: { width: STILL.width, height: STILL.height }, deviceScaleFactor: 2,
    locale: en ? 'en' : 'zh-CN', reducedMotion: 'reduce'
  });
  await routeLocalFonts(print, T.origin);
  const twoX = await print.newPage();
  twoX.on('pageerror', error => T.errors.push(error.message));
  for (const [i, id] of cards.entries()) {
    const [delta, caption, result] = frames[i];
    for (const scale of [1, 2]) {
      const label = lang + ' ' + scale + '× still ' + id;
      const p = scale === 1 ? await openStill(T, BOOK, ID, id, lang) : twoX;
      if (scale === 2) {
        await T.goto(BOOK, ID, stillQuery(id, lang), p);
        const { has, on } = await prepareStill(p, id);
        check(label + ' opens on the card', has && on);
      }
      const s = await state(p);
      eq(label, [s.card, s.delta, s.playing, await p.locator('#stageHandle').isVisible()], [id, delta, false, false]);
      const hud = await p.locator('#caption:visible, #result:visible').evaluateAll(nodes => nodes.map(el => {
        const r = el.getBoundingClientRect();
        if (r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) return 'clipped';
        return el.innerText.trim().replace(/\s+/g, ' ');
      }));
      eq(label + ' visible values', hud, [caption, result]);
      if (i === 3) await heat(p, label);
      if (i === 4) await staircase(p, label);
      await pixels(p, label, true, scale);
      if (scale === 1) {
        if (i === 1 && en) await wireSweep(p);
        await p.context().close();
      }
    }
  }
  await print.close();
}

async function compactWire() {
  const p = await T.open(BOOK, ID, '?embed=1&preset=' + cards[1] + '&lang=en',
    { viewport: { width: 390, height: 700 }, reducedMotion: 'reduce' });
  const stage = p.locator('#stage');
  await stage.evaluate(el => Object.assign(el.style, { minHeight: '0', height: '200px' }));
  await settle(p);
  eq('Compact stage height', (await stage.boundingBox()).height, 200);
  eq('Cited wire has six comparison buttons on stage', await p.locator('#stage > #stops.hud-tr button:visible').count(), 6);
  for (const zoom of [1, 1.15]) {
    if (zoom > 1) await stage.press('+');
    await settle(p);
    eq('Compact camera zoom', (await camera(p)).zoom, zoom);
    for (const delta of [0, 63]) {
      await p.locator('#stageHandle').press(delta ? 'End' : 'Home');
      await settle(p);
      const label = '200px four gates ×' + zoom + ' Δ ' + delta;
      eq(label, (await state(p)).delta, delta);
      await projection(p, label);
      const frame = await pixels(p, label, 'live');
      check(label + ' scene clears both HUD blocks', frame.margin >= 0, JSON.stringify(frame));
    }
  }
  await p.context().close();
}

async function offscreenPreset(reducedMotion) {
  const p = await T.open(BOOK, ID, '?embed=1&lang=en', {
    viewport: { width: 334, height: 500 }, reducedMotion
  });
  await settle(p);
  const calm = reducedMotion === 'reduce';
  const label = 'Embedded ' + reducedMotion;
  const button = p.locator(preset(1));
  const stage = p.locator('#stage');
  const renderer = () => stage.evaluate(el => {
    const sc = window.TRV.solids[0];
    return [el.getBoundingClientRect().bottom <= 0, sc.parked(), el.querySelectorAll('.solid-gl').length, sc.contexts];
  });
  await button.evaluate(el => el.scrollIntoView({ block: 'start' }));
  await p.waitForFunction(() => {
    const sc = window.TRV.solids[0];
    return sc.el.getBoundingClientRect().bottom <= 0 && sc.parked();
  });
  const before = await p.locator('#cv').evaluate(cv => cv.toDataURL());
  const contexts = (await renderer())[3];
  check(label + ' visible frame parked before selection', contexts > 0);
  await button.click();
  const picked = await state(p);
  eq(label + ' preset starts paused offscreen', [picked.card, picked.delta, picked.playing], [cards[1], 0, false]);
  await p.waitForFunction(n => {
    const sc = window.TRV.solids[0];
    return sc.contexts > n && sc.parked();
  }, contexts);
  const snapshot = await p.locator('#cv').evaluate(cv => cv.toDataURL());
  check(label + ' retained snapshot changes', snapshot !== before);
  const retained = await pixels(p, label + ' retained frame');
  check(label + ' retained wire marker', !retained.webgl && retained.amber > 0);
  await stageIdentity(p, label + ' parked');
  const parked = await state(p);
  eq(label + ' parked at initial frame with no active context',
    [parked.delta, parked.playing, ...await renderer()], [0, false, true, true, 0, contexts + 1]);
  if (calm) {
    await p.locator('#lam').evaluate(input => {
      input.value = '1';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await settle(p);
    eq(label + ' manual step stays parked', [(await state(p)).delta, ...await renderer()],
      [1, true, true, 0, contexts + 1]);
  }
  // Observe a real frame and clock transition without forcing a paint on return.
  await stage.evaluate(el => el.scrollIntoView({ block: 'start' }));
  await p.waitForFunction(calm => {
    const sc = window.TRV.solids[0], gl = sc.el.querySelector('.solid-gl');
    const s = window.FEISTEL12_DEBUG.state;
    if (!gl || sc.el.hasAttribute('aria-busy') || (!calm && !(s.playing && s.delta > 0))) return false;
    const probe = document.createElement('canvas');
    const ctx = probe.getContext('2d');
    ctx.drawImage(gl, 0, 0, 64, 64);
    return ctx.getImageData(0, 0, 64, 64).data.some((value, i) => i % 4 === 3 && value > 0);
  }, calm);
  const resumed = await state(p);
  eq(label + ' observer repaints once with expected playback',
    [resumed.card, resumed.playing, ...await renderer()], [cards[1], !calm, false, false, 1, contexts + 2]);
  check(label + ' re-entry clock', calm ? resumed.delta === 1 : resumed.delta > 0);
  await stageIdentity(p, label + ' resumed');
  await p.context().close();
}

try {
  await stageFirstChecks(T, BOOK, ID, { solid: { preset: cards[0] } });
  await compactWire();
  for (const motion of ['no-preference', 'reduce']) await offscreenPreset(motion);
  await initialControls();
  await settle(page);
  await arithmetic();
  if (T.results.some(r => !r.ok)) await T.finish();
  await interactions();
  await offscreenClock();
  await devices();
  for (const lang of ['zh', 'en']) await stills(lang);
  check('No browser errors', !T.errors.length, T.errors.join('\n'));
} catch (error) {
  check('Browser suite completes', false, error.stack || String(error));
}
await T.finish();
