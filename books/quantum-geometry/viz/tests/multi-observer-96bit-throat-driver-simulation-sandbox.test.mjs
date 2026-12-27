import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, settle, until, playsAfter, openStill, overflowX, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry', ID = 'multi-observer-96bit-throat-driver-simulation-sandbox';
const ids = [
  'dual-observer-96bit-lightcone-and-rewind',
  'four-kernel-firewalls-and-anti-teleport-guard',
  'intent-compiler-kinematic-bandwidth-dilation',
  'pluggable-throat-driver-hotswap-24bit',
  'arbitrary-96bit-multi-agent-time-reversal-lab',
];
const T = await session();
await stageFirstChecks(T, BOOK, ID, { solid: { preset: ids[0] } });
const { check, page } = T;
const eq = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const state = p => p.evaluate(() => window.MULTI96_DEBUG.state);
const range = n => Array.from({ length: n }, (_, i) => i);
const vacuum = Array(8).fill(2688);
const seed = [123, 2730, 4095, 42, 1024, 511, 3333, 77];
const controls = [63, 42, 0, 17, 33, 5, 21, 9];
const forward16 = [169, 1400, 51, 3542, 451, 1465, 2500, 1610];
const stills = [5, 3, 7, 6, 8];

async function shellChecks(p) {
  const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
  eq('All screen tokens are covered', Object.keys(tokens).length, 22);
  eq('Shared screen tokens and local aliases', await p.evaluate(screen => {
    const mismatches = [];
    for (const selector of [':root', 'body', '#app', '#stage', '#drawer', '#drawer .sheet']) {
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
  eq('One lab root', await p.evaluate(() => document.querySelectorAll('#app.app.lab').length), 1);
  eq('The control deck owns the rail ID', await p.locator('.app.lab#app > aside.col.deck#rail').count(), 1);
  eq('Stage queries both dimensions', await p.evaluate(() => getComputedStyle(document.querySelector('#stage')).containerType), 'size');
  eq('Exactly five direct children', await p.evaluate(() => document.getElementById('app').childElementCount), 5);
  eq('Five lab regions in reading order', await p.locator('.app.lab#app > *').evaluateAll(nodes =>
    nodes.map(el => [el.localName, ...el.classList])), [
    ['header', 'top'], ['aside', 'col', 'deck'], ['main', 'center'], ['aside', 'col', 'side'], ['footer', 'rail'],
  ]);
  eq('All shell elements are present', await p.evaluate(() => [
    'header.top .brand .crumb[href="../"]', '.brand h1.logo[data-text]', '.tagline .zh em', '.tagline .en em',
    '.status .pill.hot', '.status .pill:not(.hot)', '.langs [data-lang-set="zh"] .zh', '.langs [data-lang-set="en"]',
    'aside.col.deck #presets.presets.cards', 'aside.col.deck #presetNote', 'aside.col.deck #controls',
    'main.center > #stage > canvas', '#stage .scan', '#stage .vig', '#stage .bracket.tl', '#stage .bracket.tr',
    '#stage .bracket.bl', '#stage .bracket.br', '#stage .hud-tl', '#stage .hud-tr', '#stage .hud-bl',
    'main.center > #stage + #tour.tour > .what', '#tour [data-tour="prev"]', '#tour [data-tour="next"]',
    'aside.col.side dl.ro', 'aside.col.side section#evidence.panel.sec #infoBtn',
    'footer.rail .transport', 'footer.rail .clock', 'footer.rail .keys',
    'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"][aria-labelledby="drawerTitle"]',
  ].filter(selector => !document.querySelector(selector))), []);
  eq('Four stage corners', await p.locator('#stage .bracket').count(), 4);
  eq('Only the plot follows the tour', await p.locator('main.center > *').evaluateAll(nodes =>
    nodes.map(el => el.id || el.className)), ['stage', 'tour', 'strip']);
  eq('Two columns of compact presets', await p.locator('#presets').evaluate(el =>
    [getComputedStyle(el).gridTemplateColumns.split(' ').length, getComputedStyle(el.querySelector('.preset')).padding]),
    [2, '6px 8px']);
  async function checkEvidenceIds(phase) {
    eq('Unique IDs, one sidebar opener and correct Lean counts ' + phase, await p.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
      return {
        duplicates: ids.filter((id, i) => ids.indexOf(id) !== i),
        openers: document.querySelectorAll('[id="infoBtn"]').length,
        sidebarOpeners: document.querySelectorAll('aside.col.side #evidence #infoBtn').length,
        sidebarGids: document.querySelectorAll('#evidence [data-lean-gid]').length,
        drawerGids: document.querySelectorAll('#drawer [data-lean-gid]').length,
      };
    }), { duplicates: [], openers: 1, sidebarOpeners: 1, sidebarGids: 0, drawerGids: 0 });
  }
  await checkEvidenceIds('before opening the drawer');
  eq('No alternate palette, expanded stage or native dialog', await p.locator(
    '#palette, .tr-paper, #stage.is-expanded, dialog#drawer, [data-tr-palette], [data-theme]').count(), 0);
  check('Visible sidebar evidence is already copied when the page loads', await p.evaluate(() => {
    const boxes = [...document.querySelectorAll('aside.col.side #evidence > .lean')];
    const copies = document.querySelectorAll('#drawerEvidence > .lean');
    return boxes.length === 4 && copies.length === boxes.length && !document.querySelector('#drawerEvidence [id]') &&
      boxes.every((box, i) => {
        const rect = box.getBoundingClientRect(), css = getComputedStyle(box);
        return rect.width > 0 && rect.height > 0 && css.visibility === 'visible' &&
          css.display !== 'none' && Number(css.opacity) > 0 &&
          box.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
          box.className === copies[i].className && box.textContent === copies[i].textContent;
      });
  }));
  const drawer = p.locator('#drawer');
  check('Drawer starts hidden with the lab available', await drawer.isHidden() && await p.locator('#app').evaluate(
    el => !el.inert && !el.hasAttribute('aria-hidden')));
  await pixels(p, 'initial lab shell');
  const summary = p.locator('#evidence summary').first();
  await summary.focus();
  const open = () => summary.evaluate(el => el.parentElement.open);
  const wasOpen = await open(), { playing } = await state(p);
  await p.keyboard.press('Space');
  eq('Space toggles sidebar evidence without changing playback', [await open(), (await state(p)).playing], [!wasOpen, playing]);
  await p.keyboard.press('Enter');
  eq('Enter restores the disclosure without changing playback', [await open(), (await state(p)).playing], [wasOpen, playing]);
  await p.locator('#evidence > .lean').first().evaluate(box => {
    const probe = document.createElement('span');
    probe.id = 'evidenceProbe';
    probe.hidden = true;
    probe.textContent = 'before';
    box.append(probe);
  });
  await p.locator('#infoBtn').press('Enter');
  check('Opening the modal focuses Close and disables the lab', await drawer.isVisible() &&
    await p.locator('#closeInfo:focus').isVisible() && await p.locator('#app').evaluate(
      el => el.inert && el.getAttribute('aria-hidden') === 'true'));
  await checkEvidenceIds('with the drawer open');
  check('Opening refreshes the ID-free copy and live edits stay in sync', await p.evaluate(async () => {
    const probe = document.getElementById('evidenceProbe');
    const copy = () => document.querySelector('#drawerEvidence > .lean').lastElementChild;
    const opened = !copy().hasAttribute('id') && copy().textContent === 'before';
    probe.firstChild.data = 'after';
    await Promise.resolve();
    const edited = copy().textContent === 'after';
    probe.title = 'updated';
    await Promise.resolve();
    const attributed = copy().title === 'updated' && !document.querySelector('#drawerEvidence [id]');
    probe.remove();
    await Promise.resolve();
    return opened && edited && attributed && copy().title !== 'updated';
  }));
  check('Sheet is centered on both axes and fits the viewport', await drawer.locator('.sheet').evaluate(el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.width <= 762 && r.height > 0 &&
      Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4;
  }));
  await p.keyboard.press('Shift+Tab');
  check('Reverse Tab wraps to the last visible drawer link', await drawer.locator('a:visible').last()
    .evaluate(a => a === document.activeElement));
  await p.keyboard.press('Tab');
  check('Forward Tab wraps to Close', await p.locator('#closeInfo:focus').isVisible());
  check('Live evidence refresh keeps focus on the corresponding drawer summary', await p.evaluate(async () => {
    const source = document.querySelector('#evidence .argued summary');
    const target = () => document.querySelector('#drawerEvidence .argued summary');
    const original = target();
    original.focus();
    if (document.activeElement !== original) return false;
    source.toggleAttribute('data-refresh');
    await Promise.resolve();
    const refreshed = target();
    source.toggleAttribute('data-refresh');
    return refreshed !== original && refreshed.hasAttribute('data-refresh') &&
      document.querySelector('#drawer').contains(document.activeElement) && document.activeElement === refreshed;
  }));
  check('Removing the focused summary moves focus to Close and restoring its box resyncs all evidence', await p.evaluate(async () => {
    const source = document.getElementById('evidence');
    const first = source.querySelector(':scope > .lean'), next = first.nextSibling;
    const summary = document.querySelector('#drawerEvidence summary');
    summary.focus();
    if (document.getElementById('drawer').hidden || document.activeElement !== summary) return false;
    first.remove();
    await Promise.resolve();
    const onClose = document.activeElement === document.getElementById('closeInfo');
    source.insertBefore(first, next);
    await Promise.resolve();
    const boxes = [...source.querySelectorAll(':scope > .lean')];
    const copies = document.querySelectorAll('#drawerEvidence > .lean');
    return onClose && boxes[0] === first && copies.length === boxes.length &&
      boxes.every((box, i) => box.className === copies[i].className && box.textContent === copies[i].textContent);
  }));
  await p.keyboard.press('Escape');
  check('Escape restores the lab and returns focus to the opener', await drawer.isHidden() &&
    await p.locator('#infoBtn:focus').isVisible() && await p.locator('#app').evaluate(
      el => !el.inert && !el.hasAttribute('aria-hidden')));
}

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
function checkStill(name, s, i) {
  eq(name, [s.card, s.playing, s.t, s.tick], [ids[i], false, stills[i], stills[i]]);
}
async function checkPlayback(p, selector, i) {
  // Sample the real click after kit.cards handles it, before the next animation frame.
  await p.evaluate(() => window.addEventListener('click', () => {
    const { card, playing, t, tick } = MULTI96_DEBUG.state;
    window.selection = [card, playing, t, tick];
  }, { once: true }));
  await p.click(selector);
  const start = await p.evaluate(() => window.selection);
  eq('selection starts immediately ' + ids[i], start, [ids[i], true, 0, 0]);
  if (start?.[1]) check('selection advances ' + ids[i], await until(p, () => MULTI96_DEBUG.state.tick > 0));
}
async function act(action) {
  await action;
  await settle(page);
  return state(page);
}
const click = s => act(page.click(s));
const fill = (s, n) => act(page.locator(s).fill(String(n)));
const choose = (s, n) => act(page.selectOption(s, String(n)));
const key = k => act(page.locator('#stageHandle').press(k));
async function pickNode(i) {
  const box = await page.locator('#stage .node:visible').filter({ hasText: String(i) }).boundingBox();
  return act(page.mouse.click(box.x + box.width / 2, box.y + box.height / 2));
}
async function checkStopFocus(selector) {
  await click(selector);
  eq(selector + ' hands pointer focus to the stage', await page.evaluate(() => document.activeElement.id), 'stage');
  for (const playing of [true, false]) {
    await page.keyboard.press('Space');
    eq(selector + ' Space toggles playback', (await state(page)).playing, playing);
  }
  await page.locator(selector).press('Enter');
  check(selector + ' keeps keyboard focus', await page.locator(selector).evaluate(el => el === document.activeElement));
}
async function pauseAt(time) {
  await fill('#tick', Math.floor(time));
  // Supply exact frame timestamps to the real clock, within its 100 ms delta cap.
  return page.evaluate(time => {
    const play = document.querySelector('#play');
    const raf = window.requestAnimationFrame;
    const frames = [];
    let ms = 0;
    const frame = () => frames.splice(0).forEach(fn => fn(ms));
    try {
      performance.now = () => ms;
      window.requestAnimationFrame = fn => frames.push(fn);
      play.click();
      const end = (time % 1) * 1000 / 1.5;
      while (ms < end) {
        ms = Math.min(end, ms + 100);
        frame();
      }
      const playing = MULTI96_DEBUG.state;
      const slider = +document.querySelector('#tick').value;
      play.click();
      return [playing.playing, +playing.t.toFixed(6), playing.tick, slider];
    } finally {
      delete performance.now;
      window.requestAnimationFrame = raf;
      frame();
    }
  }, time);
}
async function checkPosition(name, tick, worlds) {
  const s = await state(page);
  eq(name, [s.playing, s.t, s.tick, s.world, +await page.inputValue('#tick'), +await page.inputValue('#dial'),
    await page.innerText('#tau'), await page.innerText('#position'), await page.innerText('#stageTitle')],
    [false, tick, tick, worlds[tick], tick, tick, tick + ' / 5', tick + ' / 5', 'Across the diagonal · Tick ' + tick]);
}
async function offscreenPreset(reducedMotion) {
  const reduced = reducedMotion === 'reduce';
  const p = await T.open(BOOK, ID, '?embed=1&lang=en', {
    viewport: { width: 334, height: 500 }, reducedMotion
  });
  await settle(p);
  const preset = ids[1];
  const button = p.locator('[data-preset="' + preset + '"]');
  const stage = p.locator('#stage');
  const intersection = () => stage.evaluate(el => new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      observer.disconnect();
      reject(new Error('No stage intersection notification within 10 seconds'));
    }, 10000);
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      observer.disconnect();
      resolve(entry.isIntersecting);
    });
    observer.observe(el);
  }));
  const renderer = () => stage.evaluate(el => {
    const sc = window.TRV.solids[0];
    return [el.getBoundingClientRect().bottom <= 0, sc.parked(), el.querySelectorAll('.solid-gl').length, sc.contexts];
  });
  const snapshot = () => stage.locator('#cv').evaluate(cv => cv.toDataURL());
  await button.evaluate(el => el.scrollIntoView({ block: 'start' }));
  check('334×500 full embed scrolled past the stage', !(await intersection()));
  const [above, parked, active, contexts] = await renderer();
  check('Visible frame parked before the preset click', above && parked && !active && contexts > 0);
  const before = await snapshot();
  await button.click();
  await settle(p);
  const selected = await state(p);
  const expected = reduced ? stills[1] : 0;
  const retained = await snapshot();
  eq('Offscreen preset renders once and releases WebGL',
    [selected.card, selected.playing, selected.t, selected.tick, ...await renderer()],
    [preset, false, expected, expected, true, true, 0, contexts + 1]);
  check('Offscreen preset replaces the retained image', retained !== before);
  await pixels(p, 'offscreen preset', '#cv');
  if (reduced) {
    await p.locator('#tick').evaluate(input => {
      input.value = '2';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await settle(p);
    eq('Offscreen clock changes state without recreating WebGL',
      [(await state(p)).tick, ...await renderer()], [2, true, true, 0, contexts + 1]);
  }
  const reenter = async () => {
    await stage.evaluate(el => el.scrollIntoView({ block: 'start' }));
    check('Stage re-enters the viewport', await intersection());
    await settle(p);
    // At slow frame rates the renderer may park again before the first tick.
    const resumed = await state(p);
    eq('One context resumes the latest preset',
      [resumed.card, ...await renderer()], [preset, false, false, 1, contexts + 2]);
    if (reduced) eq('Reduced motion preserves the paused manual seek', [resumed.playing, resumed.tick], [false, 2]);
  };
  if (reduced) await reenter();
  else check('Re-entry starts playback and advances the selected experiment', await playsAfter(p, reenter, () => {
    const { playing, tick } = MULTI96_DEBUG.state;
    return { playing, t: tick };
  }));
  // Replay the same preset in view without scrolling to its button, then park it by scrolling.
  await button.evaluate(el => { el.click(); TRV.kit.pause(); });
  await settle(p);
  await button.evaluate(el => el.scrollIntoView({ block: 'start' }));
  check('Reference frame leaves the viewport', !(await intersection()));
  check('Retained image matches the visible preset at tick ' + expected, await snapshot() === retained);
  await p.context().close();
}

async function scrollDuringPreparation() {
  const p = await T.newPage();
  await p.setViewportSize({ width: 334, height: 500 });
  // Keep the real renderer and shaders. Hold only the completion notification.
  await p.route('**/solid-core.js', route => route.fulfill({
    contentType: 'text/javascript',
    body: `
      import * as core from './solid-core.js?real';
      export * from './solid-core.js?real';
      const hold = new Promise(resolve => { window.releaseShaders = resolve; });
      export function createScene(opts) {
        const scene = core.createScene(opts);
        const prepare = scene.prepare;
        scene.prepare = renderer => {
          return Promise.all([prepare(renderer), hold]);
        };
        return scene;
      }`,
  }));
  const releaseHold = () => p.evaluate(() => window.releaseShaders?.());
  try {
    await T.goto(BOOK, ID, '?embed=1&lang=en', p);
    const stage = p.locator('#stage');
    await stage.locator('canvas.solid-gl').waitFor({ state: 'attached', timeout: 10000 });
    await p.locator(card(1)).evaluate(el => el.scrollIntoView({ block: 'start' }));
    const busy = await stage.evaluate(el => new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        observer.disconnect();
        reject(new Error('Stage did not leave the viewport within 10 seconds during shader preparation'));
      }, 10000);
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) return;
        clearTimeout(timer);
        observer.disconnect();
        resolve(el.getAttribute('aria-busy'));
      });
      observer.observe(el);
    }));
    eq('stage leaves the viewport during shader preparation', busy, 'true');
  } finally {
    await releaseHold();
  }
  await settle(p);
  eq('completed offscreen frame releases WebGL', await p.evaluate(() =>
    [TRV.solids[0].parked(), TRV.solids[0].contexts, document.querySelectorAll('.solid-gl').length]), [true, 1, 0]);
  await pixels(p, 'parked 2D frame', '#cv');
  await p.close();
}

await scrollDuringPreparation();
await offscreenPreset('reduce');
await offscreenPreset('no-preference');
await T.goto(BOOK, ID, '?lang=en&preset=' + ids[1]);
await settle(page);
checkStill('standalone opening uses the declared still', await state(page), 1);
for (const i of range(5)) await checkPlayback(page, card(i), i);

// The stage fills the chapter iframe even before the reader scrolls to it.
const chapter = await T.newPage();
await chapter.addInitScript(() => {
  const observer = new MutationObserver(() => {
    if (!window.MULTI96_DEBUG?.state.playing) return;
    const { card, playing, t, tick } = MULTI96_DEBUG.state;
    window.firstPlay = [card, playing, t, tick];
    observer.disconnect();
  });
  observer.observe(document, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
});
const citation = T.url(BOOK, ID, '?embed=1&lang=en&preset=' + ids[1]);
await chapter.setContent(`<div style="height:120vh"></div><iframe name="figure" width="740" height="500" src="${citation}"></iframe>`);
const figure = chapter.frame({ name: 'figure' });
await settle(figure);
const waiting = await state(figure);
eq('offscreen citation waits at zero', [waiting.card, waiting.playing, waiting.t, waiting.tick,
  await figure.evaluate(() => window.firstPlay)], [ids[1], false, 0, 0, undefined]);
await chapter.locator('iframe').scrollIntoViewIfNeeded();
check('visible citation advances', await until(figure, () => MULTI96_DEBUG.state.tick > 0));
eq('visible citation starts at zero', await figure.evaluate(() => window.firstPlay), [ids[1], true, 0, 0]);
await checkPlayback(figure, '[data-tour="next"]', 2);
await checkPlayback(figure, '[data-tour="prev"]', 1);
await chapter.close();
await T.goto(BOOK, ID, '?lang=en');
await shellChecks(page);
await settle(page);
checkStill('default standalone opening', await state(page), 0);
const modeLabels = {
  zh: ['A · 外部 6 位直驱', 'B · 最小税意图编译', 'C · 24 位内嵌子壳'],
  en: ['A · External 6-bit input', 'B · Minimum-tax intent compiler', 'C · 24-bit nested sub-cell'],
};
const labels = () => page.locator('#mode option').allTextContents();
eq('initial English driver options', await labels(), modeLabels.en);
eq('initial English text, options, accessible names and tooltips', await page.evaluate(() => {
  const strings = [document.title, document.body.innerText];
  for (const el of document.querySelectorAll('option,[aria-label],[title]')) {
    strings.push(el.getAttribute('aria-label'), el.title);
    if (el.matches('option')) strings.push(el.label);
  }
  return strings.filter(s => s && /[\p{Script=Han}　-〿＀-￯]/u.test(s));
}), []);

const vectors = [seed, vacuum, ...range(96).map(k => range(8).map(i => i === Math.floor(k / 12) ? 2 ** (k % 12) : 0))];
const pairs = range(64).map(i => [i * 63, (i * 151 + 1361) % 4096]);
const audit = await page.evaluate(({ vectors, controls, pairs }) => {
  const m = window.MULTI96_DEBUG;
  const forward = vectors.map(w => m.stepCubeWorld8(controls, w));
  const twoLayers = pairs.map((v, i) => m.stepCoupled2Layer(i % 8, v));
  const boundary = m.stepCubeWorld8(controls, vectors[0])[0];
  return {
    firstTick: pairs.map((_, d) => m.stepCubeWorld8([d,0,0,0,0,0,0,0], vectors[1])),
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
const firstTick = range(64).map(d => nextWorld(vacuum, [d,0,0,0,0,0,0,0]).map(now));
eq('64 vacuum commands give the same public state on tick 1', audit.firstTick.map(w => w.map(now)), firstTick);
const positions = new Set(firstTick.map(v => v.join(', ')));
eq('one all-zero public vector', [...positions], ['0, 0, 0, 0, 0, 0, 0, 0']);
eq('all 64 inputs are distinct in the private throat', new Set(audit.firstTick.map(w => w[0] >> 6)).size, 64);
eq('Common fixed point 7, equal outputs on 1 and noncommuting orders', audit.permutations, [7,7,7,2,2,2,4]);
eq('Non-vacuum H=64 target 7', [audit.exception.validCount, audit.exception.bestD,
  audit.exception.minTax, audit.targets], [12,0,0,[7,4]]);
eq('96 independent input bits follow the specified neighbor wiring', audit.forward, vectors.map(v => nextWorld(v, controls)));
eq('inverse reads flux from the next past slice', audit.backward, vectors);
eq('nested driver runs two inner steps before feedback', audit.twoLayers, pairs.map((p, i) => nested(p, i % 8)));
eq('inverse holds the recovered macro input across both substeps', audit.unwound, pairs);
eq('guards permit genuine transitions and reject both forged slices', audit.locked, ['allow', 'past', 'now']);
const weight = d => d.toString(2).split('1').length - 1;
function intent(h, ext, following, target) {
  const fibers = range(64).filter(d => now(cell(cell(h, ext, d), following, 0)) === target);
  return { minTax: Math.min(...fibers.map(weight)), validCount: fibers.length, fibers };
}
function optimal(d, expected) {
  return expected.fibers.includes(d) && weight(d) === expected.minTax;
}
const fibersByField = pairs.map(([h], i) => intent(h, i % 8, Math.floor(i / 8), (i + 1) % 8));
eq('all control fibers and minima with changing external fields', audit.intents.map(({ bestD, ...rest }) => rest),
  fibersByField);
eq('compiled commands reach their octant with minimum Hamming weight', audit.intents.map(({ bestD }, i) =>
  optimal(bestD, fibersByField[i])), pairs.map(() => true));
// The interaction scenarios depend on these transitions being correct.
if (T.results.some(result => !result.ok)) await T.finish();
const firewalls = {
  zh: [
    'I · 历史锁定。past′₃ = now₃，每拍可改写历史的自由度为 0 位。',
    'II · 当拍零瞬移。指令写入喉口，最早到下一拍才能改变公开位置。',
    'III · 亚视界隐私。近邻当拍只读取公开位置，读不到本地六位喉口；挡不住事后推断，公开运动会露出那套门在该位置的输出。光锥每拍最多沿立方体传播 1 条棱。',
    'IV · 方向编译与运动学钟慢。初态真空、两拍零场时，最小翻转税等于目标跨轴数。翻转带宽为 12 时，跨 0 至 3 轴的固有时滴答数依次为 [12, 6, 4, 3]。',
  ],
  en: [
    'I · Historical lock. past′₃ = now₃ leaves 0 bits of freedom to rewrite history in a single tick.',
    'II · No same-tick teleportation. A command writes to the throat and can affect public positions only from the next tick onward.',
    'III · Sub-horizon privacy. Within a tick, nearest neighbors read only public positions, not the local six-bit throat. Later inference is not blocked: public motion reveals the output of the gates at that position. The light cone advances at most 1 cube edge per tick.',
    'IV · Directional compilation and kinematic time dilation. From vacuum with zero field for both ticks, the minimum flip tax equals the number of target axes. With a flip bandwidth of 12, crossing 0 to 3 axes gives [12, 6, 4, 3] proper-time beats.',
  ],
};
await T.goto(BOOK, ID, '?lang=zh');
await settle(page);
for (const lang of ['zh', 'en']) {
  if (lang === 'en') await click('[data-lang-set="en"]');
  eq(lang + ' localized mode options', await labels(), modeLabels[lang]);
  eq(lang + ' compact evidence in the side panel', await page.locator('#evidence > .lean:visible')
    .evaluateAll(boxes => boxes.map(box => [box.querySelector('.ok').innerText,
      [...box.querySelectorAll('summary .en, summary .zh')].filter(s => s.checkVisibility() && s.innerText.trim()).map(s => s.className)])),
    ['NUM', 'ARGUED', 'MODEL', 'OPEN'].map(label => [label, [lang]]));
  await click('#infoBtn');
  eq(lang + ' §38.54 firewalls I–IV', await page.locator('#drawer .model .firewalls span:visible').allInnerTexts(), firewalls[lang]);
  const num = await page.innerText('#drawer .num');
  check(lang + ' tick 1 enumeration in NUM', ['∀ Δ ∈ {0..63}', 'n′₃ = p₃ ⊕ F₃(n₃, u₆) ⊕ Eᵢ(W)',
    lang === 'zh' ? '首拍' : 'tick 1', firstTick.length + ' → ' + positions.size, '(' + firstTick[0].join(', ') + ')']
    .every(term => num.includes(term)), num);
  const citations = ['Fredkin & Toffoli (1982)', 'Margolus (1984)', 'Landauer (1961)', 'Bennett (1973)', 'Lieb & Robinson (1972)'];
  const argued = await page.innerText('#drawer .argued details > div');
  check(lang + ' ARGUED cites published results without Lean formalization',
    argued.endsWith(citations.join(' · ')) && (lang === 'zh' ? /已发表的理论文献.*未用 Lean/ :
      /published theoretical literature.*not formalized.*in Lean/).test(argued), argued);
  const open = await page.innerText('#drawer .open');
  check(lang + ' OPEN covers continuum, lattice scaling and scheduling',
    (lang === 'zh' ? ['洛伦兹各向同性', 'N³', '面积律', '庞加莱回归', '异步调度', '双射'] :
      ['Lorentz isotropy', 'N³', 'area law', 'Poincaré recurrence', 'asynchronous scheduling', 'bijection'])
      .every(term => open.includes(term)), open);
  check(lang + ' causal calculation in NUM', (await page.innerText('#drawer .num')).includes(lang === 'zh' ? '第五拍' : 'Tick five'));
  await pixels(page, lang + ' drawer');
  await click('#closeInfo');
  eq(lang + ' standalone breadcrumb', await page.locator('header .crumb[href="../"]:visible').allInnerTexts(),
    [lang === 'zh' ? '◂ 可视化索引' : '◂ Visualizations']);
}
eq('five ordered scenarios', await page.locator('[data-preset]').evaluateAll(els => els.map(b => b.dataset.preset)), ids);
eq('four evidence tiers', await page.locator('#drawer .lean').evaluateAll(els => els.map(b => b.className)),
  ['lean num', 'lean argued', 'lean model', 'lean open']);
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
  check('one-tick impulse at node 0, viewed at ' + t, (await page.innerText('#caption')).startsWith('t=1 Δ₀=22 · t>1 Δ₀=0'));
  const n = s.world.map(now);
  const mask = ['0x00', '0x01', '0x17', '0x7F', '0xFF'][t-1];
  check('visible mask at ' + t, (await page.innerText('#stageResult')).startsWith(mask));
  if (t === 3) eq('source and first shell', [n[0], n[1], n[2], n[4]], [7,2,1,2]);
  if (t === 4) eq('second shell precedes Bob', [n[3], n[5], n[6], n[7]], [6, 5, 6, 0]);
  if (t === 5) eq('Bob first receives 3', n[7], 3);
}
for (let t = 4; t >= 0; t--) eq('rewind pulse to ' + t, (await click('#back')).world, worlds[t]);
for (const [time, tick] of [[1.75, 2], [2.6, 3], [3.6, 4]]) {
  eq('playback at ' + time, await pauseAt(time), [true, time, tick, tick]);
  await checkPosition('paused at ' + time, tick, worlds);
  for (const id of ['#stage', '#tick', '#dial']) {
    await act(page.locator(id).press('ArrowRight'));
    await checkPosition(id + ' right from ' + time, tick + 1, worlds);
    await act(page.locator(id).press('ArrowLeft'));
    await checkPosition(id + ' left to ' + tick, tick, worlds);
  }
  await click('#step');
  await checkPosition('step from ' + tick, tick + 1, worlds);
}
await checkStopFocus('#stops [data-stop="1"]');
if (T.results.some(result => !result.ok)) await T.finish();

await click(card(1));
const concurrent = await fill('#dial', 2);
async function checkGuard(p, lang, t) {
  const hud = await p.locator('#stage #guardSummary:visible').innerText();
  const lock = t === 2 ? 1 : 7;
  check(lang + ' live lock and first-tick collapse at ' + t, ['p′₃ = n₃ = ' + lock,
    lang === 'en' ? '0 free bits' : '0 自由位', '64 → 1', 'n′₃ = 0 (64 / 64)'].every(text => hud.includes(text)), hud);
  eq(lang + ' Alice compares both runs on stage at ' + t, await p.locator('#stage #stageResult:visible').innerText(),
    t === 2 ? 'Alice · T2 · 1 = 1' : 'Alice · T3 · 5 ⊕ 7 = 2 ≠ 0');
}
await checkGuard(page, 'en', 2);
for (const field of ['past', 'now']) {
  const s = await click('#' + field);
  eq(field + ' write rejected without changing any word', [s.verdict, s.world], [field, concurrent.world]);
  check('lock explains rejection', (await page.innerText('#verdict')).includes('blocked'));
}
eq('no early disturbance at Alice', [now(concurrent.solo[0]), now(concurrent.world[0])], [1, 1]);
const meet = await click('#step');
await checkGuard(page, 'en', 3);
eq('irreducible deflection at the intersection', [now(meet.solo[0]), now(meet.world[0])], [5, 7]);
for (const bob of [0, 2]) {
  const pulse = [2, bob, 0, 0, 0, 0, 0, 0], idle = Array(8).fill(0);
  const expected = [pulse, idle, idle].reduce(nextWorld, vacuum);
  const s = await click(bob ? '[data-dual="1"]' : '[data-dual="0"]');
  eq('Bob Δ=' + bob + ' impulse then idle', await page.innerText('#caption'), 't=1 Δ=(2, ' + bob + ') · t>1 Δ=(0, 0)');
  eq('Bob Δ=' + bob + ' tick 3 world', bob ? s.world : s.solo, expected);
  const vector = page.locator('#readouts > div').filter({ hasText: 'Present at nodes 0–7' }).locator('dd:visible');
  eq('Bob Δ=' + bob + ' displayed positions', await vector.innerText(), expected.map(now).join(' '));
}

// Capture the actual draw calls and computed swatches on a fresh frame.
async function colors() {
  return page.evaluate(() => {
    const sc = TRV.solids[0], painted = {};
    const names = ['cyan', 'violet', 'amber', 'magenta', 'dim', 'ink', 'faint'];
    const role = color => names.find(name => TRV.palette[name] === color) ?? color;
    const { tube, poly, bead } = sc;
    const record = fn => (key, geometry, style) => {
      painted[key] = role(style.color);
      return fn(key, geometry, style);
    };
    try {
      sc.tube = record(tube);
      sc.poly = record(poly);
      sc.bead = (p, style) => { painted[style.key] = role(style.color); return bead(p, style); };
      TRV.kit.flush();
    } finally {
      Object.assign(sc, { tube, poly, bead });
    }
    const overlay = document.querySelector('#stage .solid-overlay');
    if (overlay) {
      const ctx = overlay.getContext('2d');
      const handle = document.querySelector('#stageHandle');
      const x = Math.round(parseFloat(handle.style.left) * overlay.width / sc.W);
      const y = Math.round(parseFloat(handle.style.top) * overlay.height / sc.H);
      const row = ctx.getImageData(0, y, overlay.width, 1).data;
      const amber = TRV.palette.amber.slice(1).match(/../g).map(n => parseInt(n, 16));
      const hits = rangeOfPixels => rangeOfPixels.some(i => row[4*i+3] === 255 && amber.every((c, j) => row[4*i+j] === c));
      const xs = Array.from({ length: overlay.width }, (_, i) => i);
      painted.selection = [hits(xs.slice(0, x)), hits(xs.slice(x))];
    }
    const ctx = document.createElement('canvas').getContext('2d');
    painted.legend = [...document.querySelectorAll('#legend .sw')].map(sw => {
      ctx.fillStyle = getComputedStyle(sw).backgroundColor;
      return role(ctx.fillStyle);
    });
    return painted;
  });
}
const wallColors = await colors();
eq('causal crossing and public plates', [wallColors.link01, wallColors['cell0:1'], wallColors.legend],
  ['cyan', 'cyan', ['cyan', 'violet', 'magenta', 'amber']]);
await click(card(2));
await click('#rew');
eq('clicking projected node 5 sets direction 5', (await pickNode(5)).tick, 5);
for (const i of range(8)) {
  const s = await fill('#dial', i);
  eq('kinematic target ' + i + ' has no world recovery', [s.recovered, s.recoveredBits], [null, null]);
  const cost = [0, 1, 1, 2, 1, 2, 2, 3][i], beats = [12, 6, 4, 3][cost];
  const expected = intent(2688, 0, 0, i);
  const { bestD, ...stats } = s.intent;
  eq('eight codes and minimum tax for octant ' + i, stats, { ...expected, minTax: cost, validCount: 8, beats });
  eq('displayed fibers ' + i, await page.locator('#fibers span').allTextContents(),
    expected.fibers.map(d => d.toString(2).padStart(6, '0')));
  eq('highlighted minimum ' + i, [parseInt(await page.innerText('#fibers .best'), 2), optimal(bestD, expected)], [bestD, true]);
  check('clock budget ' + i, (await page.innerText('#stageResult')).endsWith('= ' + beats));
  const frame = await colors();
  eq('clock sectors, direction and legend ' + i, [range(12).map(k => frame['clock' + k]),
    frame.selection, frame['cell' + i + ':1'], frame.legend],
    [range(12).map(k => k >= beats ? 'dim' : cost < 2 ? 'cyan' : 'magenta'),
      [true, true], 'dim', ['cyan', 'magenta', 'dim', 'amber']]);
}

check('Non-vacuum example displayed', (await page.innerText('#detail')).includes('12 codes. Δ = 0 → 7 (cost 0), Δ = 42 → 4'));
await click(card(3));
await click('#rew');
await click('#drivers [data-mode="C"]');
const coupled = await fill('#tick', 2);
eq('Two autonomous steps displace the parent', [coupled.pair, coupled.recovered], [[1400,4062],24]);
async function checkDriver(p, name, lang) {
  const commands = lang === 'zh' ? '本拍指令 Δ = 21 · 下拍预览 Δ = 63' : 'applied Δ = 21 · next Δ = 63';
  const stage = await p.innerText('#stage');
  check(name + ' pair with applied and preview commands', stage.includes('(1400, 4062)') && stage.includes(commands), stage);
}
await checkDriver(page, 'live', 'en');
const registers = await colors();
for (const [i, key] of ['macro', 'micro'].entries()) {
  eq(key + ' active and inactive sectors', range(12).map(k => registers[key + k]),
    bits(coupled.pair[i], 12).map(bit => bit ? 'violet' : 'dim'));
}
eq('port and tick colors', [registers.port, registers.cursor, registers.legend],
  ['violet', 'amber', ['violet', 'dim', 'amber']]);
eq('live delta readouts', await page.locator('#readouts > div').evaluateAll(rows =>
  rows.slice(1, 3).map(row => [row.querySelector('dt').innerText, row.querySelector('dd').innerText])),
  [['applied Δ', '21 · 010101'], ['next Δ', '63 · 111111']]);
await choose('#mode', 'A');
check('hot swap changes only the preview', (await page.innerText('#caption')).includes('applied Δ = 21 · next Δ = 22'));
eq('Undo second step', (await click('#back')).pair, [1344,38]);
eq('Undo first step', (await click('#back')).pair, [2688,1361]);
const atZero = await page.innerText('#caption');
check('tick zero only previews a command', atZero.includes('next Δ = 22') && !atZero.includes('applied'), atZero);
const steps = [[2688, 1361]];
for (const mode of ['C', 'A', 'B', 'C']) {
  const last = steps.at(-1);
  eq('switching to ' + mode + ' preserves the pair', (await choose('#mode', mode)).pair, last);
  if (mode !== 'C') await fill('#drive', mode === 'A' ? 51 : 3);
  const s = await click('#step');
  if (mode === 'C') steps.push(nested(last, 0));
  else {
    const d = mode === 'A' ? 51 : s.history.at(-1).d;
    if (mode === 'B') check('live policy reaches octant 3 at minimum cost', optimal(d, intent(last[0], 0, 0, 3)));
    steps.push([cell(last[0], 0, d), last[1]]);
  }
  eq('live ' + mode + ' step ' + s.tick, [s.pair, s.recovered], [steps.at(-1), 24]);
}
for (const pair of steps.slice(0, -1).reverse()) eq('undo mixed drivers', (await click('#back')).pair, pair);
await checkStopFocus('#drivers [data-mode="A"]');

await click(card(4));
const initial = await click('#rew');
eq('clicking projected node 5 selects its control', [(await pickNode(5)).selected,
  await page.inputValue('#node'), +await page.inputValue('#ctrl')], [5, '5', controls[5]]);
const selectedColors = await colors();
eq('selected cell, rewound matches and throat lamps', [selectedColors.selection, range(8).map(i => selectedColors['cell' + i + ':1']),
  range(6).map(k => selectedColors['5/' + k]), selectedColors.legend],
  [[true, true], range(8).map(() => 'cyan'), bits(seed[5], 12).slice(6).map(b => b ? 'violet' : 'faint'),
    ['cyan', 'dim', 'violet', 'amber']]);
eq('arbitrary seed and all controls', [initial.world, initial.ctrls], [seed, controls]);
eq('independent sixteen-step world', range(16).reduce(w => nextWorld(w, controls), seed), forward16);
eq('sweep returns to its seed', (await click('#sweep')).world, seed);
for (const lang of ['zh', 'en']) {
  await click('[data-lang-set="' + lang + '"]');
  eq(lang + ' sweep survives language change', [await page.innerText('#detail'), await page.innerText('#stageResult')],
    [(lang === 'zh' ? '拍' : 'Tick') + ' 16 · ' + forward16.join(' ') + ' · 96 / 96', '0 → 16 → 0   ·   96 / 96']);
}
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
  if (!i) eq('stepping clears the sweep', await page.innerText('#stageResult'), 'Inverse   96 / 96');
}
for (const i of range(16).reverse()) eq('inverse after control edits ' + i, (await click('#back')).world, path[i]);
eq('full automatic sweep', (await click('#sweep')).world, seed);
const edited16 = range(16).reduce(w => nextWorld(w, changed), seed);
check('sweep uses edited inputs throughout', (await page.innerText('#detail')).includes('Tick 16 · ' + edited16.join(' ')));
check('sweep reports its recovery', (await page.innerText('#detail')).includes('96 / 96'));
await fill('#ctrl', controls[7]);
eq('editing an input clears the sweep', await page.innerText('#detail'), 'Control changes take effect on the next step.');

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
eq('keyboard camera reset', await camera(), base);
await act(page.locator('#stage').press('d'));
check('camera turned before reset click', (await camera()).yaw !== base.yaw);
await click('#resetView');
eq('camera reset button', await camera(), base);

async function pixels(p, name, selector) {
  const png = selector ? null : (await p.screenshot()).toString('base64');
  const result = await p.evaluate(async ({ selector, png }) => {
    if (selector === '.solid-gl') TRV.kit.flush();
    const source = selector ? document.querySelector(selector) : new Image();
    if (!selector) {
      source.src = 'data:image/png;base64,' + png;
      await source.decode();
    }
    const canvas = document.createElement('canvas');
    const width = canvas.width = source.width, height = canvas.height = source.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(source, 0, 0);
    const { data } = ctx.getImageData(0, 0, width, height);
    let green = 0, lit = 0, first;
    for (let i = 0; i < data.length; i += 4) {
      if (!data[i + 3]) continue;
      const r = data[i], g = data[i+1], b = data[i+2];
      if (Math.max(r, g, b) > 80) lit++;
      if (g > r && g > b) {
        green++;
        first ??= [i / 4 % width, Math.floor(i / 4 / width), r, g, b];
      }
    }
    return { width, height, lit, green, first };
  }, { selector, png });
  check('nonblank, zero green pixels in ' + name, result.lit > 100 && !result.green, JSON.stringify(result));
  return [result.width, result.height];
}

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
    const stops = document.querySelector('aside.col.deck #controls #stops');
    const row = stops.getBoundingClientRect();
    const buttons = [...stops.querySelectorAll('button')].filter(b => b.offsetWidth);
    const rows = [...document.querySelectorAll('main.center > *, footer.rail')].filter(el => el.offsetHeight)
      .map(el => el.getBoundingClientRect()).sort((a, b) => a.top - b.top);
    const layout = rows.every((b, i) => !i || b.top >= rows[i-1].bottom - 0.5);
    const fits = TRV.figure
      ? layout && rows.at(-1).bottom <= innerHeight + 0.5 && document.querySelector('#legend').checkVisibility() &&
        [...document.querySelectorAll('main.center > .strip')].every(el => getComputedStyle(el).display === 'none')
      : layout && buttons.length > 0 && buttons.every((button, i) => {
        const r = button.getBoundingClientRect();
        return r.left >= row.left && r.right <= row.right + 0.5 && r.top >= row.top && r.bottom <= row.bottom &&
          button.scrollWidth <= button.clientWidth && button.scrollHeight <= button.clientHeight &&
          buttons.slice(0, i).every(previous => {
            const other = previous.getBoundingClientRect();
            return r.left >= other.right - 0.5 || r.top >= other.bottom - 0.5;
          });
      });
    return { clear, fits, overlaps, extent, height: bounds.height, clipped: left <= 0 || right >= width - 1 };
  });
}
for (const [width, height, embed] of [[1440, 900, false], [390, 844, false], [360, 740, false], [334, 500, true]]) {
  const p = await T.open(BOOK, ID, embed ? '?embed=1&lang=en&preset=' + ids[0] : '?lang=en', { viewport: { width, height } });
  await settle(p);
  for (const i of range(5)) {
    if (embed && i) await p.click('[data-tour="next"]');
    if (!embed) await p.locator(card(i)).evaluate(b => b.click());
    await p.locator('#tick').evaluate((input, n) => {
      input.value = n;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }, stills[i]);
    await settle(p);
    const m = await measure(p);
    check(width + (embed ? 'px figure keeps legend and hides strips ' : 'px comparison buttons fit the deck without overlaps ') + i,
      m.fits, JSON.stringify(m));
    if (width === 1440) {
      await pixels(p, 'WebGL ' + i, '.solid-gl');
      if (i === 2 || i === 4) await pixels(p, 'selection ' + i, '.solid-overlay');
      await pixels(p, 'trend ' + i, '#trend');
      await pixels(p, 'desktop ' + i);
    }
    if (width === 360 || embed) await pixels(p, width + 'px ' + i);
    check(width + 'px clear HUD and solid ' + ids[i], m.clear && !m.overlaps && !m.clipped && m.extent >= 0.54, JSON.stringify(m));
    eq(width + 'px no overflow ' + i, await overflowX(p), 0);
    eq(width + 'px English ' + i, await cjkLeftovers(p), []);
  }
  await p.context().close();
}
for (const lang of ['en', 'zh']) {
  const query = '?embed=1&lang=' + lang + '&preset=' + ids[0];
  const cited = await T.open(BOOK, ID, query,
    { viewport: { width: 334, height: 500 }, reducedMotion: 'reduce' });
  await settle(cited);
  eq(lang + ' cited figure', await cited.evaluate(() => TRV.figure), true);
  eq(lang + ' hidden figure stops', await cited.locator(':root[data-embed][data-figure] #stops')
    .evaluate(el => [getComputedStyle(el.closest('.deck')).display, el.checkVisibility()]), ['none', false]);
  for (const i of range(5)) {
    if (i) await cited.click('[data-tour="next"]');
    await settle(cited);
    checkStill(lang + ' reduced-motion tour ' + i, await state(cited), i);
    if (i === 1) {
      await checkGuard(cited, lang, 3);
      await cited.click('#back');
      await checkGuard(cited, lang, 2);
    }
    if (i === 3) await checkDriver(cited, 'figure ' + lang, lang);
  }
  await pixels(cited, lang + ' figure');
  await cited.context().close();

  const timeline = await T.open(BOOK, ID, '?embed=1&lang=' + lang + '&preset=' + ids[3],
    { viewport: { width: 334, height: 500 }, reducedMotion: 'reduce' });
  await settle(timeline);
  const modes = ['A', 'A', 'B', 'B', 'C', 'C', 'C'];
  const titles = lang === 'en' ? ['I · Raw 6-bit input', 'II · Min-tax compiler', 'III · 24-bit loop 2×'] :
    ['I · 外部 6 位直驱', 'II · 最小税编译', 'III · 24 位母子回路 2×'];
  const trajectory = [[2688, 1361]];
  for (const t of [0, 1, 2, 3, 4, 5, 6, 3, 1, 6]) {
    await timeline.locator('#tick').fill(String(t));
    await settle(timeline);
    const s = await state(timeline);
    if (t === trajectory.length) {
      const last = trajectory.at(-1), d = s.history.at(-1).d;
      if (t <= 2) eq(lang + ' raw command ' + t, d, [1, 7][t - 1]);
      else if (t <= 4) check(lang + ' minimum-tax command ' + t, optimal(d, intent(last[0], 0, 0, 0)));
      trajectory.push(t <= 4 ? [cell(last[0], 0, d), last[1]] : nested(last, 0));
    }
    const caption = await timeline.locator('#stage #caption:visible').innerText();
    const result = await timeline.locator('#stage #stageResult:visible').innerText();
    if (modes[t] === 'B') check(lang + ' live feasible fiber at ' + t,
      caption.includes('q=0 · |F|=' + intent(trajectory[t][0], 0, 0, 0).validCount), caption);
    eq(lang + ' cited port at tick ' + t, [s.tick, s.mode, s.history.map(h => h.mode), s.pair,
      caption.startsWith(titles['ABC'.indexOf(modes[t])]), result.includes('(' + trajectory[t].join(', ') + ')'),
      result.endsWith('24 / 24'), s.recovered], [t, modes[t], modes.slice(0, t), trajectory[t], true, true, true, 24]);
  }
  eq(lang + ' autonomous seed and two-step displacement', [trajectory[4], trajectory[6]], [[2688, 1361], [1400, 4062]]);
  await timeline.context().close();

  const p = await T.open(BOOK, ID, '?lang=' + lang, { reducedMotion: 'reduce' });
  await settle(p);
  checkStill(lang + ' reduced-motion opening', await state(p), 0);
  eq(lang + ' visible standalone stops', await p.locator('#stops')
    .evaluate(el => [getComputedStyle(el).display, el.checkVisibility()]), ['flex', true]);
  const press = async selector => {
    await p.click(selector);
    await settle(p);
    return state(p);
  };
  const stop = n => press('#stops [data-stop="' + n + '"]');
  const next = async i => checkStill(lang + ' reduced-motion card ' + i, await press(card(i)), i);
  eq(lang + ' arrival', (await stop(5)).world, worlds[5]);
  eq(lang + ' rewind', (await stop(1)).world, worlds[1]);
  await next(1);
  for (const [n, delta] of [[2, 0], [3, 2]]) {
    const s = await stop(n);
    eq(lang + ' contact at ' + n, now(s.world[0]) ^ now(s.solo[0]), delta);
  }
  await next(2);
  for (const [n, beats] of [[0, 12], [1, 6], [3, 4], [7, 3]]) {
    eq(lang + ' direction ' + n, (await stop(n)).intent.beats, beats);
  }
  await next(3);
  await checkDriver(p, 'standalone ' + lang, lang);
  let pair = (await press('#rew')).pair;
  for (const mode of ['A', 'B', 'C']) {
    const s = await press('#stops [data-mode="' + mode + '"]');
    eq(lang + ' select ' + mode, [s.mode, s.pair, await p.inputValue('#mode')], [mode, pair, mode]);
    const stepped = await press('#step');
    const code = mode === 'A' ? 22 : stepped.history.at(-1).d;
    if (mode === 'B') check(lang + ' policy reaches octant 7 at minimum cost', optimal(code, intent(pair[0], 0, 0, 7)));
    pair = mode === 'C' ? nested(pair, 0) : [cell(pair[0], 0, code), pair[1]];
    eq(lang + ' manual override persists ' + mode, [stepped.mode, stepped.history.at(-1).mode, stepped.pair], [mode, mode, pair]);
  }
  eq(lang + ' mixed rewind', (await press('#rew')).pair, [2688, 1361]);
  await next(4);
  eq(lang + ' forward 16', (await stop(16)).world, forward16);
  eq(lang + ' reverse 16', (await stop(0)).world, seed);
  const swept = await press('#stops #sweep');
  eq(lang + ' sweep', [swept.tick, swept.world, swept.history, await p.innerText('#stageResult')],
    [0, seed, [], '0 → 16 → 0   ·   96 / 96']);
  await pixels(p, lang + ' standalone sweep');
  await p.context().close();
}
const cover = await T.open(BOOK, ID, '?thumb=1&lang=zh', { viewport: { width: 1280, height: 720 } });
await cover.evaluate(() => window.TRV_THUMB());
await settle(cover);
checkStill('cover', await state(cover), 0);
eq('cover resolution', await pixels(cover, 'cover'), [1280, 720]);
await cover.context().close();
for (const lang of ['zh', 'en']) for (const [i, preset] of ids.entries()) {
  const still = await openStill(T, BOOK, ID, preset, lang);
  await pixels(still, lang + ' still ' + i);
  const s = await state(still);
  if (i === 3) await checkDriver(still, 'print ' + lang, lang);
  checkStill(lang + ' still frame ' + i, s, i);
  const pair = nested(nested([2688, 1361], 0), 0);
  const witnesses = ['0xFF', '5 ⊕ 7 = 2', '= 3', '(' + pair.join(', ') + ')', '96 / 96'];
  const result = await still.innerText('#stage #stageResult:visible');
  check('static readout ' + i, result.includes(witnesses[i]));
  if (i === 0) {
    const title = await still.innerText('#stage #stageTitle:visible');
    const caption = await still.innerText('#stage #caption:visible');
    check(lang + ' print shows tick 5 arrival at node 7 with Bob = 3',
      title.endsWith(lang === 'zh' ? '拍 5' : 'Tick 5') && caption.endsWith('Bob · 7') && result.endsWith('Bob 3'),
      [title, caption, result].join(' / '));
    eq(lang + ' print arrival world', s.world, worlds[5]);
  }
  if (i === 2) {
    eq(lang + ' print vacuum code and rate', [await still.innerText('#stage #caption:visible'), result],
      ['2688 → (1,1,1) · Δ = 42', '⌊12 / (1 + 3)⌋ = 3']);
  }
  await still.context().close();
}
eq('no page or resource errors', T.errors, []);
await T.finish();
