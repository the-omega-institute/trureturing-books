import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, settle, openStill, overflowX, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const screen = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8')).screen;
const BOOK = 'quantum-geometry';
const ID = 'stationary-42-horn-torus-eversion-transit-sandbox';
const PRESETS = [
  'horn-torus-eversion-fountain-2730',
  'binary-2cubed-screen-vs-phase-fibers',
  'proper-time-throat-flux-and-dwell-dilation',
  'blackhole-63mode-eversion-and-page-turnover',
  'metastable-ion-precession-and-collimated-decay-ray',
];
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 350));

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

await stageFirstChecks(T, BOOK, ID, { solid: { preset: PRESETS[0] } });
await T.goto(BOOK, ID, '?lang=en');
await settle(page);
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
equal('Drawer opens its details with the numerical-model notice',
  await page.locator('#drawer .sheet p.lede:has(+ #exact) > span').evaluateAll(spans => spans.map(s => [s.className, s.textContent])),
  [['zh', '本页是数值演示模型，不是证明。'], ['en', 'This page is a numerical model, not a proof.']]);
const LITERATURE =['Dupin', 'Hopf', 'Penrose', 'Page', 'Wootters', 'Hawking', 'Gamow', 'Gurney', 'Condon', 'Weisskopf', 'Wigner'];
const BOUNDARIES = {
  zh: ['Hawking 热谱', '冯·诺依曼熵的 Page 曲线', '指数衰变率', '连续 3+1 维约化'],
  en: ['Hawking thermal spectrum', 'von Neumann Page curve', 'exponential decay rates', 'continuous 3+1 reduction'],
};
for (const lang of ['zh', 'en']) {
  const links = await page.locator(`#drawer .${lang} a[target="_top"]`).evaluateAll(
    anchors => anchors.map(a => [a.textContent.trim(), a.getAttribute('href')]));
  equal(lang + ' drawer links', links, [
    ['§39.18', `../../${lang}/ch39-s48-stationary-42-horn-torus-eversion-time-blackhole-decay-dynamics.html#sec-ch39-stationary-42-horn-torus-eversion-time-blackhole-decay-dynamics`],
    ['A206', `../../${lang}/appendix-a-s03-verbatim-ledger.html#sec-appendix-a-verbatim-ledger`]
  ]);
  const tiers = await page.locator('#drawer .lean.model, #drawer .lean.argued, #drawer .lean.open').evaluateAll(
    (boxes, lang) => boxes.map(box => ['.ok', '.' + lang].map(s => box.querySelector(s).textContent.trim())), lang);
  equal(lang + ' drawer separates model, literature and open problems', tiers.map(([badge]) => badge), ['MODEL', 'ARGUED', 'OPEN']);
  check(lang + ' drawer names the literature context', LITERATURE.every(s => tiers[1]?.[1].includes(s)), tiers[1]?.[1]);
  check(lang + ' drawer keeps the physical limits open', BOUNDARIES[lang].every(s => tiers[2]?.[1].includes(s)), tiers[2]?.[1]);
}
const noSection = page.locator('#drawer a[data-lean-gid="D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section"]');
equal('drawer cites the no-section theorem', await noSection.allTextContents(), ['no_continuous_global_section']);
const audit = await page.evaluate(() => EVERSION42_DEBUG.audit);

// Digits are high axis first. Form each six-cycle explicitly, then fill the
// product of noncentral addresses independently of the throat rule.
const words = Array.from({ length: 64 }, (_, i) => i);
const quads = w => w.toString(4).padStart(3, '0');
const permute = (w, image) => parseInt([...quads(w)].map(c => image[c]).join(''), 4);
const next = words.map(w => permute(w, '1320'));
const flip = words.map(w => permute(w, '3120'));
const heads = words.slice(43);
const rays = heads.map(w => [w, next[w], next[next[w]]]);
const cycle = triad => [...triad.map(w => 2688 + w), ...triad.map(w => w * 64 + 42)];
const edges = [];
for (const a of words) for (const b of words) edges[64 * a + b] = next[a] * 64 + next[b];
for (const ray of rays) {
  const path = cycle(ray);
  path.forEach((p, i) => { edges[p] = path[(i + 1) % 6]; });
}
equal('Ω rotates exactly the three noncentral phases', audit.rotations, next);
equal('Klein flip exchanges 0 and 3 on every axis', audit.flips, flip);
equal('42 is fixed by both permutations', [audit.rotations[42], audit.flips[42]], [42, 42]);
equal('21 projective triads partition the 63 noncentral words', audit.rays, rays);
equal('All 4096 successors match the product and the explicit six-cycles', audit.transitions, edges);
equal('All 4096 transitions are reversible', new Set(audit.transitions).size, 4096);
const counts = {};
for (const [i, first] of audit.transitions.entries()) {
  let j = first, length = 1;
  while (j !== i && length <= 6) { j = audit.transitions[j]; length++; }
  counts[length] = (counts[length] || 0) + 1;
}
equal('Minimal period census over individual states', counts, { 1: 1, 3: 3969, 6: 126 });
equal('Orbit multiplicities', audit.periods, { 1: 1, 3: 1323, 6: 21 });
const groups = Array.from({ length: 8 }, (_, i) =>
  words.filter(w => parseInt(quads(w).replace(/[01]/g, '0').replace(/[23]/g, '1'), 2) === i));
equal('Binary projection groups all 64 words', audit.fibers, groups);
const diagonal = w => /^[03]{3}$/.test(quads(w));
const addresses = edges.map((_, i) => i);
equal('All outward channels cross from diagonal to shell', audit.outgoing,
  addresses.filter(i => diagonal(Math.floor(i / 64)) && !diagonal(i % 64)));
equal('All inward channels cross from shell to diagonal', audit.incoming,
  addresses.filter(i => !diagonal(Math.floor(i / 64)) && diagonal(i % 64)));

// Construct the dwell schedule by repeating address codes, without a clock counter.
const crossings = [[3, 6, 9, 12, 15, 18], [6, 9, 15, 18], [9, 12], [18]];
for (const [i, d] of [0, 1, 2, 5].entries()) {
  const c = audit.clocks[i];
  const schedule = cycle(rays[0]).flatMap((pair, k) => Array(k < 3 ? 1 + d : 1).fill(pair));
  const beats = crossings[i];
  equal('d=' + d + ' fixed history never enters the throat', c.fixed,
    Array(19).fill({ pair: [42, 42], ticks42: 0, dwell: 0, transit: false }));
  equal('d=' + d + ' all 18 transitions including dwell and transits', c.flow,
    Array.from({ length: 19 }, (_, t) => {
      const at = t % schedule.length, p = schedule[at];
      return { pair: [Math.floor(p / 64), p % 64], ticks42: beats.filter(k => k <= t).length,
        dwell: at - schedule.indexOf(p), transit: beats.includes(t) };
    }));
}

const wordHex = addresses => '0x' + addresses.reduce((sum, w) => sum + 2n ** BigInt(w), 0n)
  .toString(16).toUpperCase().padStart(16, '0');
const payload = w => Math.floor(Number.parseInt('123452789ABCDEF0'[15 - Math.floor(w / 4)], 16) / 2 ** (w % 4)) % 2;
for (let k = 0; k <= 21; k++) {
  const inside = rays.slice(k).flat(), outside = rays.slice(0, k).flat();
  equal('Burst ' + k + ' conserves all modes and recovers every bit', audit.bursts[k], {
    core: wordHex(inside), ext: wordHex(outside.map(w => flip[w])),
    info: wordHex(inside.filter(payload)), infoExt: wordHex(outside.filter(payload).map(w => flip[w])),
    inside: 63 - 3 * k, outside: 3 * k, matching: 64, recovered: '0x123452789ABCDEF0',
  });
}
equal('Full evaporation leaves the pivot bit empty', audit.bursts[21].ext, '0xFFFFFBFFFFFFFFFF');
equal('Asymmetric payload is everted exactly', audit.bursts[21].infoExt, '0x07FD12EC53B942A8');
equal('Stable closed shell has zero leakage', audit.ions[21],
  Array(7).fill({ core: 21, anisotropy: 0, throat: false, ray: null }));
equal('Precession, throat occupancy and collimated emission', audit.ions[43],
  [43, 46, 58, 63, 63, 63, 63].map((core, i) => ({
    core, anisotropy: i < 3 ? 2 : 0, throat: i === 3, ray: [58, 10, 26][i - 4] ?? null,
  })));
check('Emitted positions share the (2,2) transverse coordinates', audit.ions[43].slice(4).every(s => s.ray % 16 === 10));

// Check both throat flags even for rays outside the displayed +Z path.
const decay = await page.evaluate(({ words, next }) => {
  const outputs = new Set();
  let triples = 0, mismatch = null;
  for (const core of words) for (const throat of [false, true]) for (const ray of [null, ...words]) {
    const input = { core, throat, ray };
    const result = EVERSION42_DEBUG.stepIonDecay42(input);
    const actual = [result.core, result.throat, result.ray];
    const expected = ray !== null ? [core, throat, next[ray]] :
      throat ? [core, false, 58] : core === 58 ? [63, true, null] :
      [(core % 16) * 4 + Math.floor(core / 16), false, null];
    if (actual.some((v, i) => v !== expected[i])) mismatch ??= { input, actual, expected };
    outputs.add(JSON.stringify(actual));
    triples++;
  }
  return { triples, distinct: outputs.size, mismatch };
}, { words, next });
equal('Ion relaxation on the full product including nonempty rays', decay,
  { triples: 8320, distinct: 8256, mismatch: null });

const state = () => page.evaluate(() => EVERSION42_DEBUG.state);
const marks = () => page.evaluate(() => TRV.solids[0].marks().filter(m => m.kind === 'bead').map(m => m.key));
const read = (...ids) => page.evaluate(ids => ids.map(id => document.getElementById(id)?.textContent), ids);
async function choose(i) {
  await page.evaluate(id => {
    document.querySelector('[data-preset="' + id + '"]').click();
    TRV.kit.pause();
    document.querySelector('#rew').click();
  }, PRESETS[i]);
  await settle(page);
}
async function select(id, n) {
  await page.selectOption('#' + id, String(n));
  await settle(page);
}
async function slide(id, n) {
  await page.locator('#' + id).evaluate((el, value) => {
    el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, n);
  await settle(page);
}
async function click(id) {
  await page.click('#' + id);
  await settle(page);
}
// The amber time rule crosses every row. The marker is the band where amber is widest.
const markerHalf = () => page.evaluate(() => {
  TRV.kit.flush();
  const cv = document.querySelector('#trend');
  const copy = document.createElement('canvas');
  copy.width = cv.width;
  copy.height = cv.height;
  const ctx = copy.getContext('2d');
  ctx.fillStyle = TRV.palette.amber;
  ctx.fillRect(0, 0, 1, 1);
  const amber = ctx.getImageData(0, 0, 1, 1).data.slice(0, 3);
  ctx.clearRect(0, 0, 1, 1);
  ctx.drawImage(cv, 0, 0);
  const { data } = ctx.getImageData(0, 0, copy.width, copy.height);
  const rows = Array(copy.height).fill(0);
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 200 && amber.every((c, k) => Math.abs(data[i + k] - c) < 24)) rows[Math.floor(i / 4 / copy.width)]++;
  }
  const peak = Math.max(...rows);
  const band = rows.flatMap((n, y) => n > peak / 2 ? [y] : []);
  if (!band.length || band.length > rows.length / 2) return null;
  return band.reduce((sum, y) => sum + y, 0) / band.length < rows.length / 2 ? 'upper' : 'lower';
});
const initial = await page.evaluate(() => ({ ...TRV.solids[0].cam }));
await page.focus('#stage');
await page.keyboard.press('d');
await settle(page);
check('Keyboard rotation changes the projected view', await page.evaluate(yaw => TRV.solids[0].cam.yaw !== yaw, initial.yaw));
check('Reset view is a chip on the stage', await page.locator('#stage > .hud-tr.chips > button.chip#resetView').isVisible());
await click('resetView');
equal('Reset camera', await page.evaluate(() => ({ ...TRV.solids[0].cam })), initial);
const handle = page.locator('#stageHandle');
await handle.press('Home');
await handle.press('ArrowRight');
await settle(page);
equal('Projected handle drives the timeline', [await page.inputValue('#lam'), await handle.getAttribute('aria-valuenow')], ['1', '1']);
const grip = await handle.boundingBox();
await page.mouse.move(grip.x + grip.width / 2, grip.y + grip.height / 2);
await page.mouse.down();
await page.mouse.move(grip.x + grip.width / 2 + 95, grip.y + grip.height / 2);
await page.mouse.up();
await settle(page);
check('Dragging changes the beat without orbiting', Number(await page.inputValue('#lam')) > 1 &&
  await page.evaluate(yaw => TRV.solids[0].cam.yaw === yaw, initial.yaw));
await click('infoBtn');
equal('Eight structural anchors and fourteen general theorems', await page.evaluate(() =>
  ['axiomLinks', 'generalLinks'].map(id => document.querySelectorAll('#' + id + ' [data-lean-gid]').length)), [8, 14]);
await click('closeInfo');
await page.focus('#infoBtn');
await page.keyboard.press('Enter');
check('Keyboard opens the drawer with focus inside', await page.locator('#drawer :focus').count() === 1);
await page.keyboard.press('Shift+Tab');
check('Reverse Tab stays in the drawer', await page.locator('#drawer a:focus').isVisible());
await page.keyboard.press('Tab');
check('Tab returns to Close', await page.locator('#closeInfo:focus').isVisible());
await page.keyboard.press('2');
equal('Card shortcuts are inactive in the drawer', (await state()).preset, PRESETS[0]);
await page.keyboard.press('Escape');
await settle(page);
equal('Escape returns keyboard focus to the opener', await page.evaluate(() => document.activeElement.id), 'infoBtn');
await shellChecks(page, 'closeInfo');
await select('seed', 42);
await slide('lam', 5);
equal('Stationary focus survives stepping', await read('pair', 'stationary'), ['(42, 42)', '2730 · 0xAAA']);
for (const [seed, path] of [[43, [2731, 2728, 2729, 2794, 2602, 2666, 2731]], [58, [2746, 2698, 2714, 3754, 682, 1706, 2746]]]) {
  await select('seed', seed);
  for (const [t, p] of path.entries()) {
    if (t) await click('step');
    equal('Pair from ' + seed + ' at beat ' + t, await read('pair'), ['(' + Math.floor(p / 64) + ', ' + p % 64 + ')']);
  }
}
equal('All 21 fibers have moving beads', (await marks()).filter(k => k?.startsWith('ray-')).length, 21);
await click('rew');
equal('Rewind restores the chosen pair', (await state()).t, 0);
// Observe the selected path and its trend at the renderer boundary without changing what is drawn.
for (const [seed, token] of [[43, 'cyan'], [46, 'magenta'], [58, 'violet']]) {
  const colors = await page.evaluate(([seed, token]) => {
    const sc = TRV.solids[0], { tube, line } = sc;
    const ctx = document.querySelector('#trend').getContext('2d'), { stroke, fill } = ctx;
    const strokes = new Set(), fills = new Set();
    let front, back;
    try {
      sc.tube = (key, points, style) => {
        if (key === 'fiber-' + seed) front = style.color;
        return tube.call(sc, key, points, style);
      };
      sc.line = (points, style) => {
        if (style?.dash) back = style.color;
        return line.call(sc, points, style);
      };
      ctx.stroke = (...args) => {
        strokes.add(ctx.strokeStyle);
        return stroke.apply(ctx, args);
      };
      ctx.fill = (...args) => {
        fills.add(ctx.fillStyle);
        return fill.apply(ctx, args);
      };
      const control = document.querySelector('#seed');
      control.value = seed;
      control.dispatchEvent(new Event('change', { bubbles: true }));
      TRV.kit.flush();
      // A scratch context serializes palette colors the way the canvas reports them.
      const probe = document.createElement('canvas').getContext('2d');
      const axes = styles => ['cyan', 'magenta', 'violet'].filter(name => {
        probe.fillStyle = TRV.palette[name];
        return styles.has(probe.fillStyle);
      });
      return [front, back, TRV.palette[token], axes(strokes), axes(fills)];
    } finally {
      Object.assign(sc, { tube, line });
      Object.assign(ctx, { stroke, fill });
    }
  }, [seed, token]);
  check('Selected fiber ' + seed + ' keeps both paths ' + token,
    !!colors[2] && colors[0] === colors[2] && colors[1] === colors[2], JSON.stringify(colors));
  equal('Trend of fiber ' + seed + ' strokes its line and fills its points ' + token, colors.slice(3), [[token], [token]]);
}
await choose(1);
equal('Collapsed screen has eight sites', await read('sites'), ['8']);
equal('Eight visible voxel beads', (await marks()).length, 8);
// Send the same tap over voxel 0 from the chip and from the canvas.
equal('Only the canvas tap picks a voxel', await page.evaluate(() => {
  const { x, y } = TRV.solids[0].marks().find(m => m.key === 'word-0');
  return ['#resetView', '#cv'].map(target => {
    for (const type of ['pointerdown', 'pointerup']) document.querySelector(target).dispatchEvent(
      new PointerEvent(type, { pointerId: 9, isPrimary: true, clientX: x, clientY: y, bubbles: true }));
    return EVERSION42_DEBUG.state.voxel;
  });
}), [7, 0]);
for (const [g, fiber] of groups.entries()) {
  await select('voxel', g);
  equal('Inspect voxel ' + g, await read('preimage'), [fiber.join(' · ')]);
}
await slide('alpha', 0.5);
equal('Morph and rail agree at half spacing', (await state()).t, 0.5);
await slide('lam', 1);
equal('All positions separated and all channels counted', await read('sites', 'outgoing', 'incoming'), ['64', '448', '448']);
equal('64 physical beads in the lattice', (await marks()).length, 64);
await choose(2);
equal('Clock stage announces only timeline controls', await page.locator('#stage').getAttribute('aria-keyshortcuts'),
  'ArrowLeft ArrowRight Space');
check('Clock stage hides the camera chip', await page.locator('#stage > .hud-tr').isHidden());
await slide('lam', 18);
for (const [i, d] of [0, 1, 2, 5].entries()) {
  await select('load', d);
  equal('Clock readouts and crossings at load ' + d, await read('frozen', 'ticks', 'beats'),
    ['0', String(crossings[i].length), crossings[i].join(' · ')]);
}
await choose(3);
for (const [k, balance] of [[0, '63 : 0'], [10, '33 : 30'], [11, '30 : 33'], [21, '0 : 63']]) {
  await slide('burst', k);
  equal('Burst ' + k + ' rendered counts', await read('balance', 'sum', 'recovery'), [balance, '63', '64 / 64']);
  equal('Burst ' + k + ' exterior geometry', (await marks()).filter(k => k?.startsWith('out-')).length, 3 * k);
}
// Pause real playback late in step 10, where a native integer range would round up to 11.
await slide('burst', 10);
const paused = await (await page.waitForFunction(() => new Promise(resolve => {
  const play = document.querySelector('#play');
  const observer = new MutationObserver(() => {
    if (EVERSION42_DEBUG.state.t < 10.55) return;
    observer.disconnect();
    play.click();
    resolve(EVERSION42_DEBUG.state);
  });
  observer.observe(document.querySelector('#tau'), { childList: true, subtree: true });
  play.click();
}))).jsonValue();
check('Playback pauses late in step 10', !paused.playing && paused.t >= 10.55 && paused.t < 11, JSON.stringify(paused));
const rail = () => page.evaluate(() => [EVERSION42_DEBUG.state.t, document.querySelector('#lam').value,
  document.querySelector('#burst').value, document.querySelector('#balance').textContent]);
equal('Rail, burst and balance agree at a fractional pause', await rail(), [paused.t, '10', '10', '33 : 30']);
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set=' + lang + ']');
  await settle(page);
  equal('Switching to ' + lang + ' keeps the rail on step 10', await rail(), [paused.t, '10', '10', '33 : 30']);
}
await page.locator('#lam').press('ArrowRight');
await settle(page);
equal('ArrowRight on the rail reaches burst 11', await rail(), [11, '11', '11', '30 : 33']);
await choose(4);
await slide('lam', 1);
for (const [ion, half] of [[43, 'upper'], [21, 'lower'], [43, 'upper']]) {
  await select('ion', ion);
  equal('Trend marker follows ion ' + ion + ' at beat 1', await markerHalf(), half);
}
for (let t = 0; t <= 6; t++) {
  await slide('lam', t);
  equal('Ion display at t=' + t, await read('parent', 'throat', 'ray'),
    [String([43, 46, 58, 63, 63, 63, 63][t]), t === 3 ? 'Yes' : 'No', ['58', '10', '26'][t - 4] ?? '∅']);
}
await select('ion', 21);
equal('No leakage from the stable comparison', await read('anisotropy', 'leak', 'ray'), ['0', '0', '∅']);
await page.click('[data-lang-set=zh]');
await settle(page);
equal('Language switch preserves the stable state', await read('throat', 'parent'), ['否', '21']);
await page.click('[data-lang-set=en]');
await settle(page);
equal('English controls return without Chinese residue', await cjkLeftovers(page), []);
await page.focus('[data-lang-set=zh]');
await page.keyboard.press('Tab');
check('Active language has a visible keyboard focus ring', await page.evaluate(() => {
  const button = document.activeElement, style = getComputedStyle(button);
  return button.matches('[data-lang-set=en][aria-pressed=true]:focus-visible') &&
    parseFloat(style.outlineWidth) >= 2 && style.outlineColor !== style.backgroundColor;
}));

const stills = [['pair', '(42, 40)'], ['sites', '64'], ['ticks', '4'], ['balance', '30 : 33'], ['ray', '10']];
for (const [i, preset] of PRESETS.entries()) {
  const still = await openStill(T, BOOK, ID, preset, 'en');
  const [id, value] = stills[i];
  equal('Still frame for ' + preset, await still.locator('#' + id).textContent(), value);
  check('Still hides the camera chip for ' + preset, await still.locator('#stage > .hud-tr').isHidden());
  const phone = await T.open(BOOK, ID, '?lang=zh&preset=' + preset, { viewport: { width: 390, height: 844 } });
  await settle(phone);
  for (const [lang, view] of [['en', still], ['zh', phone]]) {
    if (i === 0) {
      const note = await view.locator('#presetNote').textContent();
      check(lang + ' the central pinch is a separate model assumption',
        note.includes('S³ \\ {p_∞} → ℝ³') && note.includes('R > r') && note.includes('MODEL') && note.includes('R = r'));
    }
    if (i === 4) {
      const detail = await view.locator('#detail').textContent();
      check(lang + ' the drawer reports the ion census and ray rule',
        detail.includes('8,320') && detail.includes('8,256') && detail.includes('r ↦ R_ω(r)'));
    }
  }
  await still.context().close();
  equal('No mobile overflow for ' + preset, await overflowX(phone), 0);
  const layout = await phone.evaluate(() => {
    const rect = s => document.querySelector(s).getBoundingClientRect();
    const cv = document.querySelector('#stage canvas.solid-gl') || document.querySelector('#cv');
    const temp = document.createElement('canvas');
    temp.width = 100;
    temp.height = 120;
    const ctx = temp.getContext('2d');
    TRV.kit.flush();
    ctx.drawImage(cv, 0, 0, 100, 120);
    const pixels = ctx.getImageData(0, 0, 100, 120).data;
    return {
      below: rect('.strip').top >= rect('#stage').bottom,
      hero: document.querySelectorAll('#readouts .key').length,
      count: document.querySelectorAll('#readouts dd').length,
      drawn: pixels.some((v, j) => j % 4 === 3 && v > 50),
    };
  });
  check('Mobile canvas, timeline and readout budget for ' + preset,
    layout.below && layout.hero === 1 && layout.count <= 6 && layout.drawn, JSON.stringify(layout));
  await phone.context().close();
}
const figure = await T.open(BOOK, ID, '?lang=en&embed=1&preset=' + PRESETS[1], { viewport: { width: 360, height: 500 } });
await settle(figure);
const selection = () => figure.evaluate(() => [EVERSION42_DEBUG.state.voxel,
  document.querySelector('#voxel').value, document.querySelector('#stageResult').textContent.trim().replace(/\s+/g, ' ')]);
const expected = g => [g, String(g), g + ' ← ' + groups[g].join(' ')];
check('Screen figure announces the voxel keys', await figure.evaluate(() =>
  Boolean(TRV.figure) && document.querySelector('#stage').getAttribute('aria-keyshortcuts').includes('ArrowUp ArrowDown')));
equal('Screen figure opens on voxel 7', await selection(), expected(7));
await figure.focus('#stage');
for (const [key, path] of [['ArrowDown', [0, 1, 2, 3, 4, 5, 6, 7]], ['ArrowUp', [6, 5, 4, 3, 2, 1, 0, 7]]]) {
  for (const g of path) {
    await figure.keyboard.press(key);
    await settle(figure);
    equal(key + ' selects voxel ' + g + ' in the figure', await selection(), expected(g));
  }
}
await figure.context().close();
check('No browser errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
