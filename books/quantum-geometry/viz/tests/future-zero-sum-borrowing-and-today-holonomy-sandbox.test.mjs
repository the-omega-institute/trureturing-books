import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, openStill, overflowX, session, settle, solidPixels, stageFirstChecks,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'future-zero-sum-borrowing-and-today-holonomy-sandbox';
const presets = [
  'zero-sum-64xor-and-energy-mass-loan',
  'borrowed-ego-42-aperture-and-repayment',
  'doer-vs-waiter-public7-hidden-operator-divergence',
  'minimal-arc-holonomy-90deg-zero-net-displacement',
  'first-mover-causal-tree-and-irreversible-wake',
];
const ends = [63, 12, 2, 270, 4];
const stills = [42, 12, 1, 270, 4];
const T = await session();
const { page, check } = T;
const eq = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 640));
const range = n => Array.from({ length: n }, (_, i) => i);
const fields = (row, names) => names.map(name => row[name]);
const near = (a, b) => Math.abs(a - b) < 1e-9;
const sameVector = (a, b) => a.length === b.length && a.every((x, i) => near(x, b[i]));
const read = (p, ids) => p.evaluate(ids => ids.map(key => document.getElementById(key)?.textContent), ids);

await T.goto(book, id, '?lang=en');
await settle(page);
eq('Five direct children in lab order', await page.locator('div#app.app.lab').evaluate(app =>
  [...app.children].map(el => el.localName + '.' + [...el.classList].join('.'))),
  ['header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail']);
eq('Brand, switch, controls and stage chrome', await page.evaluate(() => [
  'header.top .brand .logo[data-text="OMEGA//FUTURE-LOAN-42"]', '.tagline em',
  '.langs [data-lang-set="zh"]', '.langs [data-lang-set="en"]',
  '#rail .presets.cards#presets', '#rail #presetNote', '#rail #dial', '#stage .scan', '#stage .vig',
  ...['tl','tr','bl','br'].map(c => '#stage .bracket.' + c),
  '#stage .hud-tl', '#stage .hud-tr', '#stage .hud-bl', '#stage button.handle.thumb-hide#stageHandle',
  'main.center > #stage + #tour + .strip canvas', '.side dl.ro#readouts', '.side #evidence button.chip#infoBtn',
  'footer.rail .transport', 'footer.rail .clock', 'footer.rail .keys',
  'body > #drawer.drawer > .sheet[role="dialog"][aria-modal="true"]',
].filter(selector => !document.querySelector(selector))), []);
eq('Pills', await page.locator('.status .pill').allTextContents(), ['§39.21', 'A228']);
eq('Five cards and explicit still frames', await page.locator('#presets > button[data-preset]').evaluateAll(els =>
  els.map(el => [el.dataset.preset, el.dataset.still])), presets.map((name, i) => [name, String(stills[i])]));
eq('Desktop card columns', await page.locator('#presets').evaluate(el =>
  getComputedStyle(el).gridTemplateColumns.split(' ').length), 2);
eq('One theory button, four corners, no chart inside stage', await page.evaluate(() =>
  ['#infoBtn', '#evidence button', '#stage .bracket', '#stage .strip'].map(s => document.querySelectorAll(s).length)), [1, 1, 4, 0]);
eq('Four visible evidence tiers', await page.locator('#evidence > .lean').evaluateAll(els => els
  .filter(el => el.getClientRects().length && getComputedStyle(el).visibility === 'visible' && getComputedStyle(el).opacity !== '0')
  .map(el => el.className)), ['lean num', 'lean model', 'lean argued', 'lean open']);
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
eq('Shared screen tokens and local aliases', await page.evaluate(screen => {
  const errors = [];
  for (const selector of [':root', '.app.lab', '#stage', '#drawer']) {
    const style = getComputedStyle(document.querySelector(selector));
    for (const [key, expected] of Object.entries(screen)) {
      const alias = key === 'stage' ? '--stage-bg' : '--' + key;
      for (const name of ['--tr-' + key, alias]) {
        const value = style.getPropertyValue(name).trim();
        if ((name !== alias || value) && value !== expected) errors.push([selector, name, value]);
      }
    }
  }
  return errors;
}, tokens), []);

async function english(p, label) {
  eq(label + ' visible English', await cjkLeftovers(p), []);
  eq(label + ' language labels and accessibility text', await p.evaluate(() => {
    const parts = [...document.querySelectorAll('.en, [aria-label], [title], [aria-valuetext]')].flatMap(el =>
      [el.matches('.en') ? el.textContent : '', ...['aria-label', 'title', 'aria-valuetext'].map(k => el.getAttribute(k))]);
    return parts.filter(s => s && /[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u.test(s));
  }), []);
}
const modalState = () => page.evaluate(() => {
  const app = document.getElementById('app'), drawer = document.getElementById('drawer');
  return [drawer.hidden, app.inert, app.getAttribute('aria-hidden'), document.activeElement.id];
});
for (const lang of ['zh', 'en']) {
  await page.click('[data-lang-set="' + lang + '"]');
  await page.click('#infoBtn');
  eq(lang + ' modal initial focus and isolation', await modalState(), [false, true, 'true', 'closeInfo']);
  const sheet = page.locator('#drawer .sheet');
  check(lang + ' centered sheet', await sheet.evaluate(el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.width <= 762 && r.height > 0 && Math.abs(r.x + r.width/2 - innerWidth/2) < 4 &&
      Math.abs(r.y + r.height/2 - innerHeight/2) < 4;
  }));
  check(lang + ' disclaimer', (await sheet.innerText()).includes(lang === 'zh' ? '这幅图不是证明' : 'This figure is not a proof'));
  if (lang === 'en') await english(page, 'Drawer');
  await page.keyboard.press('Shift+Tab');
  check(lang + ' reverse tab wraps to last visible link', await sheet.locator('a:visible').last()
    .evaluate(el => document.activeElement === el));
  await page.keyboard.press('Tab');
  eq(lang + ' forward tab wraps to close', await modalState(), [false, true, 'true', 'closeInfo']);
  await page.keyboard.press('Escape');
  eq(lang + ' Escape restores app and opener focus', await modalState(), [true, false, null, 'infoBtn']);
}

const masks = [63, 21, 7];
const observed = await page.evaluate(masks => {
  const d = window.FUTURE_LOAN_HOLONOMY_DEBUG;
  const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  return {
    balances: seq(64, a => d.zeroSum(a)), loans: seq(13, t => d.borrow(t)),
    phase: seq(64, u => d.rot42(u)), forces: seq(8, n => seq(64, u => d.force(n,u))),
    paths: masks.map(mask => d.trajectories(mask)), defaultPaths: d.trajectories(),
    arcs: seq(271, t => d.holonomy(t)), spin: d.spinor(), trees: seq(5, t => d.tree(t)),
  };
}, masks);

// Count ones down the six columns. A debt is the column parity with exactly one row removed.
const words = range(64);
const bit = (n, i) => Math.floor(n / 2**i) % 2;
const parity = xs => range(6).reduce((acc, i) => acc + 2**i * (xs.reduce((a,x) => a + bit(x,i), 0) % 2), 0);
const full = parity(words);
eq('Each six-bit column has 32 ones', range(6).map(j => words.filter(x => bit(x,j)).length), Array(6).fill(32));
eq('All 64 loans cancel, including A = 0', observed.balances.map(b =>
  fields(b, ['today','debt','xor','net','rest','binding'])), words.map(a =>
  [a, parity(words.filter(w => w !== a)), full, 0, a, 0 - a]));
const installments = [...Array(6).fill(7), ...Array(6).fill(-7)];
const history = [0];
for (const amount of installments) history.push(history.at(-1) + amount);
eq('Six draws and six repayments leave a distinct history', observed.loans.map(b =>
  fields(b, ['u','principal','repaid','net','history'])), history.map((net, t) => {
  const drawn = installments.slice(0,t).filter(x => x > 0).reduce((a,b) => a+b, 0);
  return [0b101010, drawn, drawn-net, net, history.slice(0, t+1)];
}));

// Read the three base-four symbols using the chapter's mode table and phase cycle.
function phase(u) {
  // Translate each base-four digit about 2 and multiply in F4 before translating back.
  const digit = k => [0,2,3,1][Math.floor(u / 4**k) % 4 ^ 2] ^ 2;
  return range(3).reduce((total,k) => total + 4**k * digit(k), 0);
}
function gates(n,u) {
  let force = 0;
  for (const k of range(3)) {
    const a = bit(n,(k+1)%3), b = bit(n,(k+2)%3);
    const mode = Math.floor(u / 4**k) % 4;
    if (mode === 1 || (mode === 2 && a) || (mode === 3 && !(a && b))) force += 2**k;
  }
  return force;
}
const unpack = h => [h%8, Math.floor(h/8)%8, Math.floor(h/64)];
function next(h,E,delta) {
  const [p,n,u] = unpack(h);
  return n + 8*(p ^ gates(n,u) ^ E) + 64*phase(u ^ delta);
}
function path(delta) {
  const start = 64*42, one = next(start,7,delta);
  return [start, one, next(one,3,0)];
}
eq('Three-phase gate rotation', observed.phase, words.map(phase));
eq('Incoming gate word on all 512 inputs', observed.forces, range(8).map(n => words.map(u => gates(n,u))));
eq('Only the doer changes the first mask', observed.paths, masks.map(delta => ({waiter: path(0), doer: path(delta)})));
eq('Both read 7, then the passive waiter reads 4 and the active doer reads 3', observed.defaultPaths,
  {waiter: [2688,2744,2727], doer: [2688,4088,31]});
eq('Zero flips preserve the wire, six flips give NAND before the second broadcast',
  [observed.phase[42], observed.phase[42 ^ 63], observed.forces[7][42], observed.forces[7][63]], [42,63,7,0]);
// Exhaust each distinct input pair used in the demonstration, in both directions.
for (const [E,delta] of [[7,0], ...masks.map(mask => [7,mask]), [3,0]]) {
  const expected = range(4096).map(h => next(h,E,delta));
  const mismatch = await page.evaluate(({expected,E,delta}) => {
    const d = window.FUTURE_LOAN_HOLONOMY_DEBUG;
    for (const [h,target] of expected.entries()) {
      const [p,n,u] = d.unpack(h), actual = d.phi(h,E,delta), back = d.inverse(target,E,delta);
      if (p !== h%8 || n !== Math.floor(h/8)%8 || u !== Math.floor(h/64) ||
          d.pack(p,n,u) !== h || actual !== target || back !== h)
        return {h,target,actual,back,p,n,u};
    }
    return null;
  }, {expected,E,delta});
  eq('§38.53 4096-state bijection for E=' + E + ', Δ=' + delta, mismatch, null);
}

// Solve each quarter-circle analytically. On the middle arc the tangent stays fixed at −X.
function arc(t) {
  const a = t * Math.PI/180, c = Math.cos(a), s = Math.sin(a);
  const point = t <= 90 ? [c,s,0] : t <= 180 ? [0,s,-c] : [-s,0,-c];
  const tangent = t <= 90 ? [-s,c,0] : t <= 180 ? [-1,0,0] : [c,0,-s];
  return { point, tangent, displacement: [point[0]-1,point[1],point[2]] };
}
const badArc = observed.arcs.findIndex((sample,t) => {
  const expected = arc(t);
  return !Object.keys(expected).every(key => sameVector(sample[key],expected[key]));
});
eq('Geodesic position, tangent and displacement at every degree', badArc, -1);
const start = observed.arcs[0], end = observed.arcs.at(-1);
check('Only closed paths report holonomy', start.angle === 0 && observed.arcs.slice(1,-1).every(x => x.angle === null));
const turn = Math.atan2(end.tangent[2], end.tangent[1]) * 180/Math.PI;
check('Closed position and +90° transport from Y to Z', sameVector(start.point,end.point) &&
  sameVector(start.tangent,[0,1,0]) && near(turn,90) && near(end.angle,turn));
// Expand (1+j)(1+i)(1+k) by left multiplication on the four basis coefficients.
const onePlusI = ([a,b,c,d]) => [a-b,b+a,c-d,d+c];
const onePlusJ = ([a,b,c,d]) => [a-c,b+d,c+a,d-b];
const product = onePlusJ(onePlusI([1,0,0,1]));
eq('Lipschitz product', observed.spin.integer, product);
const norm = Math.hypot(...product);
check('Unit spinor after three factors of √2', near(norm,2*Math.SQRT2) && near(observed.spin.norm,norm) &&
  sameVector(observed.spin.unit, product.map(x => x/norm)), JSON.stringify(observed.spin));
// A unit quaternion and its negative represent the same rotation in SO(3).
const [w, x] = observed.spin.unit;
let real = 1, imag = 0;
for (let loops = 1; loops <= 4; loops++) {
  [real, imag] = [real*w - imag*x, real*x + imag*w];
  eq('Single-loop holonomy returns to identity in SO(3) at loop four, loop ' + loops,
    near(Math.abs(real), 1) && near(imag, 0), loops === 4);
}

for (const [t,tree] of observed.trees.entries()) {
  // Descendants of the root are indexed from 1. A level occupies a contiguous block of bits.
  const edges = range(2**(t+1) - 2).map(i => [Math.floor(i/2),i+1]);
  const wake = range(t+1).map(k => (2**(2**k)-1) * 2**(2**k-1));
  eq('Oriented edges and persistent radiation register at depth ' + t,
    [tree.root,tree.edges,tree.wake,tree.surface], [0,edges,wake,[7,t===4 ? 7 : 0]]);
  eq('Only the final frontier reaches the late adopter at depth ' + t,
    [tree.late,tree.route], [30,t === 4 ? [0,2,6,14,30] : []]);
}

const expectedReadouts = [
  { balance: '42 ⊕ 42 = 0', xor64: '0', energy: '+42 − 42 = 0' },
  { principal: '42', repaid: '42', outstanding: '0', aperture: '101010₂ = 0x2A' },
  { stageCaption: 'E₁ = 7 · Δ₀ = 0 / 63', publicBits: '7 / 7', waiter: '(0, 7, 42) = 2744',
    doer: '(0, 7, 63) = 4088', first: '2744 / 4088', second: '2727 / 31' },
  { turn: '+90°', displacement: '(0, 0, 0)', tangent: '(0, 0, 1)' },
  { edgeCount: '30', surface: '7 / 7', waveCount: '5' },
];
async function verifyFrame(p, i, label) {
  const expected = expectedReadouts[i];
  eq(label + ' displayed values', await read(p, Object.keys(expected)), Object.values(expected));
  eq(label + ' active card, stopped clock and declared tick', await p.evaluate(() => {
    const active = document.querySelector('#presets [aria-pressed="true"]');
    const {card, t, playing} = window.FUTURE_LOAN_HOLONOMY_DEBUG.state;
    return [active.dataset.preset, active.dataset.still, card, t, playing];
  }), [presets[i], String(stills[i]), presets[i], stills[i], false]);
  const geometry = await p.evaluate(() => {
    const marks = TRV.solids[0].marks().filter(m => m.kind === 'bead');
    const count = prefix => marks.filter(m => m.key.startsWith(prefix)).length;
    const selected = marks.find(m => m.key === 'selection');
    const handle = document.querySelector('#stageHandle').getBoundingClientRect();
    return {
      counts: [count('word-'), count('entry-'), count('code-'), count('axis-'), count('memory-')],
      projected: !!selected && (TRV.still || Math.hypot(handle.x + handle.width/2 - selected.x,
        handle.y + handle.height/2 - selected.y) < 2),
    };
  });
  eq(label + ' 3D landmarks', geometry.counts[i], [64,12,48,3,31][i]);
  check(label + ' selection follows the 3D projection', geometry.projected);
}
async function synced(i, t) {
  eq('Clock, dial, handle and live probe on card ' + (i+1) + ' at ' + t, await page.evaluate(() => {
    const state = window.FUTURE_LOAN_HOLONOMY_DEBUG.state;
    return [state.card, state.playing, state.t, document.getElementById('lam').valueAsNumber,
      document.getElementById('dial').valueAsNumber, Number(document.getElementById('stageHandle').ariaValueNow)];
  }), [presets[i], false, t, t, t, t]);
}
for (const [i, preset] of presets.entries()) {
  const autoplay = await page.evaluate(preset => {
    const card = document.querySelector('#presets [data-preset="' + preset + '"]');
    card.click();
    const play = document.getElementById('play');
    const started = play.getAttribute('aria-pressed') === 'true';
    if (started) play.click();
    const dial = document.getElementById('dial');
    dial.value = card.dataset.still;
    dial.dispatchEvent(new Event('input'));
    return started;
  }, preset);
  check(preset + ' starts the clock on selection', autoplay);
  await settle(page);
  await verifyFrame(page, i, 'Lab ' + preset);
  const note = page.locator('#lawNote');
  if (i !== 2) {
    eq(preset + ' hides the mask controls and clears the note',
      [await page.locator('#law').isHidden(), await note.isHidden(), await note.textContent()], [true, true, '']);
  }
  await english(page, 'Lab ' + preset);
  const handle = page.locator('#stageHandle');
  if (i === 0) {
    eq('A bead for each six-bit word', await page.evaluate(() => TRV.solids[0].marks()
      .filter(m => m.kind === 'bead' && m.key?.startsWith('word-'))
      .map(m => Number(m.key.slice(5))).sort((a,b) => a-b)), words);
    const box = await handle.boundingBox(), x = box.x + box.width/2, y = box.y + box.height/2;
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(x-60,y+10);
    await page.mouse.up();
    const selected = Number(await handle.getAttribute('aria-valuenow'));
    check('Dragging left reduces the loan', selected < stills[0]);
    await synced(i, selected);
    await page.locator('#stops [data-tick="0"]').click();
    await synced(i,0);
    eq('No loan is also balanced', await read(page, ['balance','xor64']), ['0 ⊕ 0 = 0','0']);
  }
  await handle.press('Home');
  await synced(i,0);
  await handle.press('ArrowRight');
  await synced(i,1);
  await handle.press('End');
  await synced(i,ends[i]);
  if (i === 2) {
    eq('Default doer mask', await page.locator('#law [aria-pressed=true]').getAttribute('data-delta'), '63');
    eq('Role order on the stage', await page.locator('#legend span').allTextContents(), ['Passive waiter','Active doer','Screen']);
    for (const delta of masks) {
      await page.locator('#law [data-delta="' + delta + '"]').click();
      check('Visible mask note for Δ₀=' + delta, await note.isVisible() &&
        (await note.innerText()).includes('42 ⊕ ' + delta + ' = ' + (42 ^ delta)));
      const pair = [path(0), path(delta)];
      const captions = ['H₀ = 2688', 'E₁ = 7 · Δ₀ = 0 / ' + delta, 'E₂ = 3 · Δ₁ = 0 / 0'];
      for (const t of [0,1,2]) {
        await page.locator('#lam').fill(String(t));
        await settle(page);
        const states = pair.map(xs => xs[t]);
        eq('Δ₀=' + delta + ' public and full states on tick ' + t, await read(page, ['publicBits','waiter','doer']),
          [states.map(h => unpack(h)[1]).join(' / '), ...states.map(h => '(' + unpack(h).join(', ') + ') = ' + h)]);
        eq('Δ₀=' + delta + ' HUD on tick ' + t, await page.locator('#stageCaption').textContent(), captions[t]);
      }
      await english(page, 'Δ₀=' + delta);
    }
  } else if (i === 3) {
    eq('The +90° rotation is for one loop', await page.locator('#stageCaption').textContent(),
      'Single-loop holonomy +90° · order 4 in SO(3)');
  }
  eq(preset + ' horizontal overflow', await overflowX(page), 0);
}
await stageFirstChecks(T, book, id, { solid: true });
for (const lang of ['zh', 'en']) {
  const stillResults = [
    '⊕₆₄ = 0 · 42 ⊕ 42 = 0',
    'u₆ = 42 = 0x2A · 42 − 42 = 0',
    'n₁ = 7 / 7 · H = 2744 / 4088',
    'Δx = 0 · +Y → +Z · +90°',
    lang === 'zh' ? 'n = 7 / 7 · 尾迹 = 5' : 'n = 7 / 7 · Pulses = 5',
  ];
  for (const [i, preset] of presets.entries()) {
    const still = await openStill(T, book, id, preset, lang);
    const label = lang + ' still ' + preset;
    await verifyFrame(still, i, label);
    if (lang === 'en') await english(still, label);
    const pixels = await solidPixels(still);
    check(label + ' lit, nonempty 3D scene', pixels?.share > .005 && pixels.spread > .02, JSON.stringify(pixels));
    const hud = still.locator('#stageResult');
    check(label + ' hides the handle and shows the result',
      await still.locator('#stageHandle').isHidden() && await hud.isVisible());
    eq(label + ' visible stage result', (await hud.innerText()).trim().replace(/\s+/g, ' '), stillResults[i]);
    await still.context().close();
  }
}
eq('No browser errors', T.errors, []);
await T.finish();
