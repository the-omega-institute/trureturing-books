import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { resolveBook, vizCitations } from '../../../../tools/node/viz-common.mjs';
import { session, stageFirstChecks, settle, openStill, overflowX, cjkLeftovers, solidPixels }
  from '../../../../tools/node/viz-testkit.mjs';

const screen = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8')).screen;
const BOOK = 'quantum-geometry';
const ID = 'pure-binary-three-focal-lengths-gr-qm-selfref-sandbox';
const PRESETS = [
  'focal1-gr-3bit-pixel-9bit-load-steering',
  'focal2-qm-6bit-56arrows-interference-commutator',
  'focal2b-macro-3bit-summary-idempotent-collapse',
  'focal3-selfref-12bit-2730-6plus6-4plus4plus4',
  'three-focal-lengths-pure-binary-synthesis-matrix',
];
const T = await session();
const { page, check } = T;
const equal = (name, a, b) => check(name, isDeepStrictEqual(a, b),
  JSON.stringify({ actual: a, expected: b }).slice(0, 350));
const range = n => Array.from({ length: n }, (_, i) => i);
const state = (p = page) => p.evaluate(() => window.FOCAL_DEBUG.state);
const settled = async p => {
  await p.locator('#play').evaluate(b => { if (b.getAttribute('aria-pressed') === 'true') b.click(); });
  await settle(p);
};
const change = async (p, selector, value) => {
  await p.locator(selector).evaluate((el, v) => {
    el.value = v;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await settle(p);
};
const select = async (p, i) => {
  await p.locator('[data-preset="' + PRESETS[i] + '"]').evaluate(b => b.click());
  await settled(p);
};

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

async function offscreenDuringPreparation() {
  const p = await T.newPage();
  await p.setViewportSize({ width: 334, height: 500 });
  await p.emulateMedia({ reducedMotion: 'reduce' });
  // Scroll on the first busy notification, even if it precedes the load event.
  await p.addInitScript(() => {
    window.firstExit = new Promise(resolve => {
      const busy = new MutationObserver(() => {
        const stage = document.querySelector('#stage[aria-busy=true]');
        if (!stage) return;
        busy.disconnect();
        window.firstGL = stage.querySelector('.solid-gl').getContext('webgl2');
        document.querySelector('#presets').scrollIntoView({ block: 'start' });
        const visibility = new IntersectionObserver(([entry]) => {
          visibility.disconnect();
          resolve(!entry.isIntersecting && stage.getBoundingClientRect().bottom <= 0);
        });
        visibility.observe(stage);
      });
      busy.observe(document, { subtree: true, attributes: true, attributeFilter: ['aria-busy'] });
    });
  });
  await T.goto(BOOK, ID, '?embed=1&lang=en', p);
  check('First compile starts onscreen and scrolls away immediately', await p.evaluate(() => window.firstExit));
  await settle(p);
  equal('Initial offscreen settle releases the only context without recreating it', await p.evaluate(() => {
    const [sc] = TRV.solids;
    return [sc.contexts, sc.parked(), document.querySelectorAll('.solid-gl').length,
      Number(!window.firstGL.isContextLost()), sc.el.hasAttribute('aria-busy')];
  }), [1, true, 0, 0, false]);
  await p.locator('#stage').evaluate(stage => new Promise(resolve => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { observer.disconnect(); resolve(); }
    });
    observer.observe(stage);
    stage.scrollIntoView({ block: 'start' });
  }));
  await settle(p);
  const pixels = await solidPixels(p);
  equal('Returning to the initial scene renders in a single fresh context', await p.evaluate(() => {
    const [sc] = TRV.solids;
    return [sc.contexts, sc.parked(), document.querySelectorAll('.solid-gl').length];
  }), [2, false, 1]);
  check('Restored stage has visible geometry', pixels.share > 0.01);
  await p.close();
}

async function offscreenPreset() {
  const p = await T.open(BOOK, ID, '?embed=1&lang=en', {
    viewport: { width: 334, height: 500 }, reducedMotion: 'reduce'
  });
  await settle(p);
  const preset = PRESETS[1];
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
  equal('Offscreen preset click changes state without recreating WebGL',
    [selected.preset, selected.t, ...await renderer()], [preset, 10, true, true, contexts]);
  await p.locator('#lam').evaluate(input => {
    input.value = '4';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await settle(p);
  equal('Offscreen clock changes state without recreating WebGL',
    [(await state(p)).t, ...await renderer()], [4, true, true, contexts]);
  await stage.evaluate(el => el.scrollIntoView({ block: 'start' }));
  check('Stage re-enters the viewport', await intersection());
  await settle(p);
  const resumed = await state(p);
  equal('One context resumes the latest preset and clock',
    [resumed.preset, resumed.t, ...await renderer()], [preset, 4, false, false, contexts + 1]);
  await p.context().close();
}

await offscreenDuringPreparation();
await offscreenPreset();
await T.goto(BOOK, ID, '?lang=en');
await settle(page);
const audit = await page.evaluate(() => window.FOCAL_DEBUG.audit);
// Independent decoder reads strings in low-to-high order, including leading zeros.
const digits = (n, width) => n.toString(2).padStart(width, '0').split('').reverse().map(Number);
const decode = a => parseInt(a.slice().reverse().join(''), 2);
const split = w => {
  const d = digits(w, 6);
  return [[d[0], d[2], d[4]], [d[1], d[3], d[5]]];
};
const seen = new Set(), counts = range(8).map(() => Array(10).fill(0));
const wrong = [], gateErrors = [];
for (const h of range(4096)) {
  const s = audit.inventory[h], outer = Math.floor(h / 64), inner = h % 64;
  const [past, now] = split(outer), pixel = decode(now);
  const hidden = [...digits(inner, 6), ...past.map((b, i) => Number(b !== now[i]))];
  const load = hidden.filter(Boolean).length;
  counts[pixel][load]++;
  seen.add(s.pixel * 512 + s.hidden);
  if (!isDeepStrictEqual([s.h, s.outer, s.inner, s.pixel, s.past, s.now, s.static, s.hidden, s.load, s.frames],
    [h, outer, inner, pixel, decode(past), pixel, decode(past) === pixel, decode(hidden), load, Math.floor(10 / (load + 1))])) wrong.push(h);
  const gates = h.toString(16).padStart(3, '0').split('').reverse().map(x => parseInt(x, 16));
  const rows = now.map((n, i) => parseInt('' + past[i] + n, 2));
  const output = gates.map((g, i) => digits(g, 4)[rows[i]]);
  if (!isDeepStrictEqual([s.gates, s.rows, s.output], [gates, rows, output])) gateErrors.push(h);
}
equal('Hidden XOR and integer frame quota for all words', wrong.slice(0, 10), []);
equal('4096 = 8 × 512 unique records and inverse round trips', [seen.size, audit.roundTrips], [4096, 4096]);
equal('Per-pixel multiplicities C(9, load)', counts, Array(8).fill([1,9,36,84,126,126,84,36,9,1]));
equal('Production census', audit.census, counts);
equal('Vacuum and saturation', [4032, 2751].map(h => {
  const s = audit.inventory[h];
  return [s.pixel, s.load, s.frames, 10 - s.frames];
}), [[7, 0, 10, 0], [7, 9, 1, 9]]);
const photos = [0, 3, 12, 15, 48, 51, 60, 63];
equal('Eight photos, 56 directed jumps', [audit.photos, audit.jumps], [photos, range(64).filter(i => !photos.includes(i))]);
equal('Destination filter on every basis path', audit.paths,
  range(64).map(w => range(8).map(i => Number(decode(split(w)[1]) === i))));
equal('Two jumps reaching 100', [2, 6].map(w => split(w).map(v => v.join(''))), [['000','100'], ['010','100']]);
equal('Static sign and commutator at slot 2', [audit.zx[2], audit.xz[2], audit.residual[2]], [-1, 1, -2]);
check('Projection idempotence and exact support on 64 basis vectors', audit.reports.every((r, w) => {
  const keep = photos.includes(w);
  const expected = range(64).map(i => Number(keep && i === w));
  return isDeepStrictEqual(r.photo, expected) && isDeepStrictEqual(r.twice, expected) &&
    isDeepStrictEqual(r.norms, keep ? [1, 1, 0] : [1, 0, 1]);
}));
equal('Truth table row index for all 16 gates', audit.gates, range(16).map(g => digits(g, 4)));
equal('XOR, NAND, hold, inverter', [6,7,10,5].map(g => audit.gates[g]), [[0,1,1,0],[1,1,1,0],[0,1,0,1],[1,0,1,0]]);
equal('Γ₁₂ uses outer present then outer past on all 4096 words', gateErrors.slice(0, 10), []);
equal('No static complement loop', audit.staticLoops, []);
const cores = [
  [0xAAA, 42, 42, 10, '111', '000', '111'],
  [0x555, 21, 21, 5, '000', '111', '111'],
  [0x777, 29, 55, 7, '010', '111', '101']
];
for (const [h, outer, inner, gate, now, past, output] of cores) {
  const s = audit.inventory[h];
  equal('§39.19.6 truth tables and outer frames at ' + h,
    [s.outer, s.inner, s.gates, digits(s.now, 3).join(''), digits(s.past, 3).join(''), s.output.join('')],
    [outer, inner, Array(3).fill(gate), now, past, output]);
}
if (T.results.some(r => !r.ok)) await T.finish();

await stageFirstChecks(T, BOOK, ID, { solid: { preset: PRESETS[0] } });
await T.goto(BOOK, ID, '?lang=en');
await settle(page);
equal('No theorem links or axiom badges', await page.locator('[data-lean-gid], [data-axiom-free], .okmark').count(), 0);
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
equal('Only numerical, model, literature and open evidence in the drawer',
  await page.locator('#drawer .lean').evaluateAll(boxes => boxes.map(b => b.className).sort()),
  ['lean argued', 'lean model', 'lean num', 'lean open']);
check('No formalization claims', !/Lean|22\s*(?:条声明|declarations)/i.test(
  await page.locator('#infoBtn').textContent() + await page.locator('#drawer').textContent()));
await page.click('#infoBtn');
await page.keyboard.press('Shift+Tab');
check('Reverse Tab stays in the drawer', await page.locator('#drawer a:focus').isVisible());
await page.keyboard.press('Tab');
check('Tab returns to Close', await page.locator('#closeInfo:focus').isVisible());
await page.keyboard.press('Escape');
await shellChecks(page, 'closeInfo');
const argued = await page.locator('#drawer .lean.argued .en').textContent();
const citations = vizCitations(resolveBook(BOOK), ID);
check('Literature boundaries', ['Einstein','Gordon','Heisenberg','Feynman','Lüders','Zurek','Shannon','Sheffer',
  'von Neumann','Wheeler','It from Bit','Page & Wootters'].every(name => argued.includes(name)));
for (const [lang, interference, born] of [['zh','离散干涉','玻恩测度'], ['en','Discrete interference','Born measure']]) {
  equal(lang + ' five named figures and full lab', citations.filter(c => c.lang === lang).map(c => c.preset),
    [...PRESETS, null]);
  equal(lang + ' drawer destinations', await page.locator('#drawer footer .' + lang + ' a').evaluateAll(links =>
    links.map(a => [a.textContent.trim().split(' ').at(-1), a.getAttribute('href'), a.target])), [
    ['§39.19', '../../' + lang + '/ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.html', '_top'],
    ['A210', '../../' + lang + '/appendix-a-s03-verbatim-ledger.html#sec-appendix-a-verbatim-ledger', '_top']
  ]);
  const model = await page.locator('#drawer .lean.model .' + lang).textContent();
  const open = await page.locator('#drawer .lean.open .' + lang).textContent();
  check(lang + ' discrete model and open continuum questions',
    model.includes(interference) && open.includes('U(1)') && open.includes(born));
}
check('Open problem', (await page.locator('#drawer .lean.open').textContent())
  .includes('prob-ch39-pure-binary-focal-continuum-lorentz-born-and-backreaction'));

async function paletteCheck(p, name) {
  const keys = ['cyan', 'amber', 'magenta', 'violet', 'sigma', 'ink', 'void', 'stage', 'sheet', 'ok'];
  equal('Shared screen tokens and palette', await p.evaluate(keys => {
    const root = getComputedStyle(document.documentElement);
    return keys.map(key => [root.getPropertyValue('--tr-' + key).trim(),
      root.getPropertyValue(key === 'stage' ? '--stage-bg' : '--' + key).trim(), TRV.palette[key] ?? TRV.css('--tr-' + key)]);
  }, keys), keys.map(key => Array(3).fill(screen[key])));
  const { bad, drawn } = await p.evaluate(() => {
    const temp = document.createElement('canvas');
    const ctx = temp.getContext('2d', { willReadFrequently: true });
    const green = (r, g, b) => g > r + 40 && g > b + 40;
    const bad = [], drawn = [];
    for (const canvas of document.querySelectorAll('#stage canvas, #trace')) {
      const { width, height } = canvas;
      if (!width || !height) continue;
      temp.width = width;
      temp.height = height;
      ctx.drawImage(canvas, 0, 0);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      const label = canvas.id || canvas.className;
      let ink = false;
      for (let i = 0; i < pixels.length; i += 4) {
        if (!pixels[i + 3]) continue;
        ink = true;
        if (green(pixels[i], pixels[i + 1], pixels[i + 2])) {
          bad.push([label, i / 4, ...pixels.slice(i, i + 4)]);
          break;
        }
      }
      if (ink) drawn.push(label);
    }
    // Resolve CSS colors, including color-mix(), to the same sRGB space as the canvases.
    const colors = new Map();
    const isGreen = color => {
      if (!colors.has(color)) {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
        colors.set(color, green(...ctx.getImageData(0, 0, 1, 1).data));
      }
      return colors.get(color);
    };
    for (const node of document.querySelectorAll('*')) {
      for (const pseudo of [null, '::before', '::after']) {
        const css = getComputedStyle(node, pseudo);
        if (pseudo && css.content === 'none') continue;
        for (const key of ['color', 'backgroundColor', 'borderTopColor', 'borderRightColor', 'borderBottomColor',
          'borderLeftColor', 'outlineColor', 'textDecorationColor', 'caretColor']) {
          if (isGreen(css[key])) bad.push([node.id || node.className, pseudo, key, css[key]]);
        }
      }
    }
    return { bad, drawn };
  });
  equal(name + ' no green in stage, trace, overlays or CSS', bad, []);
  check(name + ' nonblank stage and visible plots', drawn.some(id => id.includes('solid-gl') || id === 'cv') &&
    (!(await p.locator('#trace').isVisible()) || drawn.includes('trace')), JSON.stringify(drawn));
}

async function framing(p, name) {
  const facts = await p.evaluate(() => {
    TRV.kit.flush();
    const el = s => document.querySelector(s);
    const stage = el('#stage'), handle = el('#stageHandle');
    const b = stage.getBoundingClientRect(), h = handle.getBoundingClientRect();
    const top = el('.hud-tl').getBoundingClientRect(), bottom = el('.hud-bl').getBoundingClientRect();
    const src = el('canvas.solid-gl') || el('#cv');
    const temp = document.createElement('canvas');
    const ratio = 300 / src.width;
    temp.width = 300;
    temp.height = Math.round(src.height * ratio);
    const ctx = temp.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(src, 0, 0, temp.width, temp.height);
    const pixels = ctx.getImageData(0, 0, temp.width, temp.height).data;
    let left = Infinity, right = -1, low = Infinity, high = -1;
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] < 50) continue;
      const x = i / 4 % temp.width, y = Math.floor(i / 4 / temp.width);
      left = Math.min(x, left); right = Math.max(x, right);
      low = Math.min(y, low); high = Math.max(y, high);
    }
    return { type: getComputedStyle(stage).containerType, role: stage.getAttribute('role'),
      label: stage.getAttribute('aria-label'), en: stage.dataset.ariaEn, keys: stage.getAttribute('aria-keyshortcuts'),
      safe: h.left >= b.left && h.right <= b.right && h.top > top.bottom && h.bottom < bottom.top &&
        top.right <= b.right && bottom.bottom <= b.bottom && top.bottom < bottom.top,
      extent: Math.max((right - left) / temp.width, (high - low) / temp.height) };
  });
  check(name + ' solid extent ≥ 0.54 and clear HUD', facts.safe && facts.extent >= 0.54, JSON.stringify(facts));
  check(name + ' stage semantics', facts.type === 'size' && facts.role === 'region' && facts.keys === 'a d w s + - r' &&
    facts.label && facts.en && (name.includes('en ') ? facts.en === facts.label : /[㐀-鿿]/.test(facts.label)), JSON.stringify(facts));
  await paletteCheck(p, name);
  equal(name + ' no page overflow', await overflowX(p), 0);
  if (name.includes('en ')) equal(name + ' English localization', await cjkLeftovers(p), []);
}

async function diagonalDrag(handle, offsets) {
  await change(page, '#dial', 0);
  const box = await handle.boundingBox();
  const x = Math.round(box.x + box.width / 2), y = Math.round(box.y + box.height / 2);
  await page.mouse.move(x, y);
  await page.mouse.down();
  const samples = [];
  for (const [dx, dy] of offsets) {
    await page.mouse.move(x + dx, y + dy);
    await settle(page);
    samples.push(Number(await handle.getAttribute('aria-valuenow')));
  }
  await page.mouse.up();
  return samples;
}

async function flipBits(p, mode) {
  const buttons = p.locator('#binary button[type=button][data-bit]');
  equal(mode + ' twelve individual switches', await buttons.count(), 12);
  let word = (await state(p)).h;
  for (const k of range(12)) {
    const button = p.locator('[data-bit="' + k + '"]');
    if (mode === 'standalone') await button.click();
    else await button.press(k % 2 ? 'Enter' : 'Space');
    word ^= 1 << k;
    const expected = audit.inventory[word];
    const [past, now] = split(expected.outer).map(a => a.join(''));
    const output = '(' + expected.output.join(',') + ')';
    const s = await state(p);
    equal(mode + ' bit ' + k + ' updates word and all three readings immediately',
      [s.h, s.pixel, s.load, s.outer, s.gates, s.output, await p.inputValue('#dial'), await p.textContent('#lenses')],
      [word, expected.pixel, expected.load, expected.outer, expected.gates, expected.output, String(word),
        'GR · ' + now + ' + ' + expected.load + '\nQM · ' + past + ' → ' + now + '\nΓ₁₂ · ' + output]);
    equal(mode + ' bit ' + k + ' pressed states and digits',
      await buttons.evaluateAll(bs => bs.map(b => [Number(b.dataset.bit), b.textContent, b.getAttribute('aria-pressed')])),
      digits(word, 12).map((v, i) => [i, String(v), String(!!v)]).reverse());
    await settle(p);
    equal(mode + ' bit ' + k + ' updates the 3D word',
      await p.evaluate(() => TRV.solids[0].marks().filter(m => m.key?.startsWith('bit')).map(m => [m.key, m.kind])),
      digits(word, 12).map((v, i) => ['bit' + i, v ? 'bead' : 'ring']));
  }
  await paletteCheck(p, mode + ' switches');
}

await flipBits(page, 'standalone');
const lab = await T.open(BOOK, ID, '?embed=1&lang=en', { viewport: { width: 740, height: 620 }, reducedMotion: 'reduce' });
await settle(lab);
await select(lab, 3);
await flipBits(lab, 'embedded lab');
await lab.context().close();

for (const [i, preset] of PRESETS.entries()) {
  await select(page, i);
  const h = page.locator('#stageHandle'), max = [9, 1, 100, 4095, 4095][i];
  const cam = (await state()).camera;
  for (const [key, expected] of [['Home', 0], ['ArrowUp', 1], ['ArrowDown', 0], ['ArrowRight', 1],
    ['ArrowLeft', 0], ['End', max], ['Home', 0]]) {
    await h.press(key);
    await settle(page);
    equal(preset + ' ' + key, [(await state()).value, Number(await h.getAttribute('aria-valuenow')),
      Number(await page.inputValue('#dial'))], [expected, expected, expected]);
  }
  const box = await h.boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 145, y, { steps: 4 });
  await page.mouse.up();
  await settle(page);
  const moved = await state();
  check(preset + ' drag moves input', moved.value > 0 && moved.value === Number(await page.inputValue('#dial')));
  equal(preset + ' drag leaves orbit unchanged', moved.camera, cam);
  equal(preset + ' diagonal crossing follows the initial axis',
    await diagonalDrag(h, [[48,47], [96,96], [144,145]]), [0.2, 0.4, 0.6].map(f => Math.round(f * max)));
  if (i === 2) {
    // On the desktop stage each 24 px advances the 0–100 fold by 10.
    equal('Equal diagonal start and repeated crossings keep moving right',
      await diagonalDrag(h, [[24,24], [48,50], [72,70], [96,96], [120,122]]), [10,20,30,40,50]);
    equal('Upward drag keeps moving up through diagonal crossings',
      await diagonalDrag(h, [[-22,-24], [-50,-48], [-72,-72], [-94,-96]]), [10,20,30,40]);
    equal('Diagonal drags leave orbit unchanged', (await state()).camera, cam);
  }
  await change(page, '#dial', max);
  equal(preset + ' slider updates handle', Number(await h.getAttribute('aria-valuenow')), max);
  await change(page, '#lam', [10, 10, 100, 11, 2][i]);
  if (i === 0) {
    for (const load of range(10)) {
      await change(page, '#dial', load);
      const s = await state();
      equal('Wavefront at load ' + load, [s.pixel, s.load, s.track, s.lag],
        [7, load, Math.floor(10 / (load + 1)), 10 - Math.floor(10 / (load + 1))]);
    }
    for (const word of [4032, 2751]) {
      await page.getByRole('button', { name: new RegExp(String(word)) }).click();
      await settle(page);
      equal('Load shortcut ' + word, (await state()).h, word);
    }
  } else if (i === 1) {
    for (const sign of [0, 1]) {
      await page.locator('#choices button').nth(sign).click();
      await settle(page);
      equal('Interference signed path ' + sign, (await state()).amplitude, 2 * sign);
      check('Visible amplitude and commutator ' + sign, (await page.locator('#result').textContent()).includes('→ ' + 2 * sign + '   [Z,X]₂ = -2'));
    }
  } else if (i === 2) {
    const { report: r } = await state();
    equal('Norm decomposition under pinching', r.norms, [11,9,2]);
    check('Visible mixed-state decomposition', (await page.innerText('#result')).includes('11 = 9 + 2'));
    equal('Exact second application', r.photo, r.twice);
    equal('Retained photo and discarded paths', [r.photo, r.lost], [
      range(64).map(w => w === 3 ? 3 : 0), range(64).map(w => w === 2 ? 1 : w === 6 ? -1 : 0)
    ]);
  } else {
    for (const word of [0, 4095, 2730, 1365, 1638, 1911, 2751, 4032]) {
      await change(page, '#dial', word);
      const s = await state(), expected = audit.inventory[word];
      equal(preset + ' live state ' + word, Object.keys(expected).map(k => s[k]), Object.values(expected));
      const text = await page.locator('#readouts').innerText();
      check('Live table ' + word, text.includes('(' + expected.gates.join(',') + ')') &&
        text.includes('(' + [expected.outer, expected.inner].join(',') + ')'));
    }
  }
  await framing(page, 'desk en ' + i);
}
await page.focus('#stage');
const initial = (await state()).camera;
for (const key of ['a', 'd', 'w', 's', '+', '-']) {
  const before = (await state()).camera;
  await page.keyboard.press(key);
  await settle(page);
  check('Orbit key ' + key, !isDeepStrictEqual(before, (await state()).camera));
}
await page.keyboard.press('r');
await settle(page);
equal('Reset camera', (await state()).camera, initial);

async function compareFigure(p, i, name) {
  const choices = p.locator('#stage > #stops.hud-tr #choices button:visible');
  const values = [[0, 9], [0, 1], [0, 50, 100], [2730, 1365, 1638, 1911], [4032, 2751, 2730, 1365, 1911]][i];
  equal(name + ' comparison shortcuts', await choices.evaluateAll(bs => bs.map(b => Number(b.value))), values);
  check(name + ' comparisons fit on stage above the tour and clock', await p.evaluate(() => {
    const box = selector => document.querySelector(selector).getBoundingClientRect();
    const stops = box('#stops'), tour = box('#tour'), rail = box('footer.rail');
    const stage = box('#stage'), title = box('.hud-tl');
    return stops.top >= stage.top && stops.bottom <= stage.bottom && stage.bottom <= tour.top && tour.bottom <= rail.top &&
      (title.top >= stops.bottom || title.right <= stops.left) &&
      rail.bottom <= innerHeight && [...document.querySelectorAll('#choices button')].every(b => {
        const r = b.getBoundingClientRect();
        return r.width && r.height && r.left >= 0 && r.right <= innerWidth && r.top >= stops.top && r.bottom <= stops.bottom;
      });
  }));
  for (const [j, v] of values.entries()) {
    const button = choices.nth(j);
    await button.click();
    await settle(p);
    equal(name + ' compare ' + v, [(await state(p)).value, await button.getAttribute('aria-pressed')], [v, 'true']);
    if (i === 3) {
      const witness = cores.find(([h]) => h === v);
      if (!witness) continue;
      const [, , , , now, past, output] = witness;
      equal(name + ' visible circuit ' + v, await p.evaluate(() => [
        document.querySelector('#result').textContent.split(' → ').at(-1),
        document.querySelectorAll('#readouts dd')[2].textContent,
        TRV.solids[0].marks().filter(m => m.key?.startsWith('output')).map(m => m.kind)
      ]), [output, now + ' / ' + past, [...output].map(n => n === '1' ? 'bead' : 'ring')]);
    }
  }
}

async function offscreenClock(p) {
  const visible = show => p.locator('#stage').evaluate((stage, show) => new Promise(resolve => {
    stage.style.transform = show ? '' : 'translateY(-200vh)';
    const observer = new IntersectionObserver(([entry]) => {
      observer.disconnect();
      resolve(entry.isIntersecting);
    });
    observer.observe(stage);
  }), show);
  const renderer = () => p.evaluate(() => {
    const [solid] = TRV.solids;
    return [solid.contexts, solid.parked(), window.FOCAL_DEBUG.state.t];
  });
  check('Embedded stage left the viewport', !(await visible(false)));
  const [contexts, parked] = await renderer();
  check('Shared runtime parked the visible frame', contexts > 0 && parked);
  await change(p, '#lam', 4);
  equal('Offscreen clock advances without creating a WebGL context', await renderer(), [contexts, true, 4]);
  check('Embedded stage re-entered the viewport', await visible(true));
  await settle(p);
  equal('Shared runtime resumes at the latest clock value', await renderer(), [contexts + 1, false, 4]);
}

for (const [width, height, lang, embed] of [[1440,900,'zh',false], [390,844,'en',false], [390,844,'zh',false],
  [360,500,'zh',true], [334,500,'en',true]]) {
  const query = '?lang=' + lang + (embed ? '&embed=1&preset=' + PRESETS[0] : '');
  const p = await T.open(BOOK, ID, query, { viewport: { width, height }, reducedMotion: 'reduce' });
  await settle(p);
  if (embed) {
    if (lang === 'en') await offscreenClock(p);
  } else {
    const crumb = p.locator('header .crumb');
    equal(lang + ' standalone index link', [await crumb.isVisible(), await crumb.getAttribute('href'), await crumb.innerText()],
      [true, '../', lang === 'zh' ? '◂ 可视化索引' : '◂ VISUALIZATIONS']);
  }
  for (const [i, preset] of PRESETS.entries()) {
    const s = await p.locator('[data-preset="' + preset + '"]').evaluate(b => {
      b.click();
      return window.FOCAL_DEBUG.state;
    });
    equal(width + ' reduced motion ' + preset, [s.preset, s.playing, s.t], [preset, false, [10,10,100,11,2][i]]);
    await settle(p);
    await framing(p, width + ' ' + lang + ' ' + i);
    if (embed) await compareFigure(p, i, lang + ' figure ' + i);
  }
  await p.context().close();
}
const cover = await T.open(BOOK, ID, '?thumb=1&lang=zh', { viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
await cover.evaluate(() => window.TRV_THUMB());
await settle(cover);
await paletteCheck(cover, 'Cover');
await cover.context().close();
for (const lang of ['zh', 'en']) for (const [i, preset] of PRESETS.entries()) {
  const p = await openStill(T, BOOK, ID, preset, lang);
  const s = await state(p);
  equal(lang + ' print frame ' + preset, [s.t, s.playing, s.value, await p.locator('#stageHandle').isVisible()],
    [[10,10,100,11,2][i], false, [9,0,100,2730,2730][i], false]);
  await paletteCheck(p, lang + ' still ' + i);
  await p.context().close();
}
check('No browser errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
