import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, settle, STILL, openStill, overflowX, cjkLeftovers, playsAfter, until } from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'omnipresent-light-wave-time-indras-net-sandbox';
const ids = [
  'darkness-frustration-and-first-bit-15tick-chiral-wave',
  'minimal-arc-90deg-transverse-eb-poynting-wave',
  'null-cone-light-vs-cavity-folded-standing-wave-clock',
  'homoiconic-0xaaa-2730-wave-is-gate-self-cause',
  'indras-net-64node-everywhere-center-42-recentering',
];
const T = await session();
const { page, check } = T;
const frames = [5, 1, 2, 6, 42];
const ends = [15, 4, 2, 11, 63];
const eq = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const range = n => Array.from({ length: n }, (_, i) => i);
const sort = xs => [...xs].sort((a,b) => a-b);
const read = selector => page.locator(selector).textContent();
async function choose(p, i) {
  await p.evaluate(key => {
    const button = document.querySelector('[data-preset="' + key + '"]');
    button.click();
    TRV.kit.pause();
    const timeline = document.getElementById('lam');
    timeline.value = button.dataset.still;
    timeline.dispatchEvent(new Event('input'));
  }, ids[i]);
  await settle(p);
}
async function slide(n) {
  await page.locator('#dial').fill(String(n));
  await settle(page);
}

await T.goto(book, id, '?lang=en');
const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
eq('Shared screen tokens and local aliases', await page.evaluate(screen => {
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
eq('Initial English titles and aria-labels contain no CJK', await page.locator('[title], [aria-label]').evaluateAll(els =>
  els.flatMap(el => ['title', 'aria-label'].flatMap(name => {
    const value = el.getAttribute(name) || '';
    return /[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u.test(value) ? [[el.id || el.tagName, name, value]] : [];
  }))
), []);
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
await modalChecks(page, 'closeInfo');
const data = await page.evaluate(() => {
  const m = INDRA_LIGHT_64_DEBUG;
  const words = Array.from({ length: 64 }, (_, i) => i);
  return {
    ...m.audit, K: m.kleinSelfRef6(42), K12: m.kleinSelfRef12(2730),
    pack: [m.pack12(0,0,42), m.pack12(0,1,42), m.pack12(8,9,106)],
    next: words.map(w => m.stepAutonomousWave12(2688 + w)),
    fields: m.audit.phases.map(([e,b]) => [m.dot3(e,b),m.dot3(e,[0,0,1]),m.dot3(b,[0,0,1]),m.cross3(e,b)]),
    intervals: [[1,0,0,1],[1,0,0,-1],[2,0,0,0],[15,0,0,0],[1,2,3,4]].map(v => m.properTimeSq(...v)),
    centers: words.map(a => words.map(w => m.toLocalCenterChart(a,w))),
    rotations: words.map(a => words.map(w => m.localThreePhaseWave(a,w))),
  };
});
eq('frozen words', data.dark, [0,3,12,15,48,51,60,63]);
eq('Klein excludes darkness and fixes 42', [data.survivors, data.K], [[],42]);
eq('12-bit packing masks all inputs', data.pack, [2688,2696,2696]);
eq('unlit word never ticks', data.waves[0], range(16).map(() => ({ word: 2688, ticks: 0 })));
const orbit = [[0,1],[1,4],[4,3],[3,1],[1,7],[7,6],[6,4],[4,4],[4,6],[6,7],[7,1],[1,3],[3,4],[4,1],[1,0],[0,1]];
eq('first bit follows the 15-tick orbit', data.waves[1], orbit.map(([p,n], ticks) => ({ word: 2688 + p + 8*n, ticks })));
const words = range(64);
// A fixed pair has unlike bits. Enumerate bit strings independently of the page's maps.
const kleinFixed = words.filter(w => /^(01|10){3}$/.test(w.toString(2).padStart(6, '0')));
const binaryPeriod = orbit.findIndex(([p,n],i) => i > 0 && p === 0 && n === 1);
const orientations = ['+x', '-y', '-x', '+y'];
const jointReturn = range(binaryPeriod * orientations.length + 1)
  .find(i => i > 0 && !(i % binaryPeriod) && orientations[i % orientations.length] === '+x');
const foldedSq = binaryPeriod ** 2; // The two endpoints share the same spatial coordinates.
const periodText = `lcm(${binaryPeriod}, ${orientations.length}) = ${jointReturn}`;
// Eq. 39.20.2 encodes (y,z,x) with the x input in the least significant bit.
const S = [0,4,1,5,2,6,3,7];
eq('linear transition on all 64 pairs', data.next, words.map(w => {
  const p = w % 8, n = Math.floor(w / 8);
  return 2688 + n + 8 * (p ^ S[n]);
}));
const advance = w => Math.floor(w / 8) + 8 * (w % 8 ^ S[Math.floor(w / 8)]);
check('T^15 fixes all 64 pairs', words.every(w => range(15).reduce(advance, w) === w));
eq('nonzero orbit periods', sort(data.cycles.map(c => c.length)), [3,5,5,5,15,15,15]);
eq('diagonal orbit', sort(data.cycles.find(c => c.length === 3) || []), [7,56,63]);
const transverse = [0,3,5,6];
eq('period-five cycles exhaust the nonzero transverse plane pairs',
  sort(data.cycles.filter(c => c.length === 5).flat()),
  transverse.flatMap(n => transverse.map(p => p + 8*n)).slice(1));
eq('pure transverse example closes through zero', [48,30,27,51,6].map(advance), [30,27,51,6,48]);
eq('no gaps or duplicated pairs', sort(data.cycles.flat()), range(64).slice(1));
check('every cycle closes at 42', data.cycles.every(c => c.every((w,i) => data.next[w] === 2688 + c[(i+1)%c.length])));
const x = [1,0,0], y = [0,1,0], nx = [-1,0,0], ny = [0,-1,0];
const fieldPairs = [[x,y],[ny,x],[nx,ny],[y,nx],[x,y]];
eq('quarter-turn orientations', data.phases, fieldPairs);
eq('orthogonal frames carry positive flux', data.fields, range(5).map(() => [0,0,0,[0,0,1]]));
const product = range(jointReturn).map(i => JSON.stringify([data.waves[1][i%binaryPeriod].word, data.phases[i%orientations.length]]));
eq('four-phase and binary witnesses have distinct joint phases', new Set(product).size, jointReturn);
eq('Minkowski intervals', data.intervals, [0,0,4,foldedSq,-28]);
eq('dual slicing and self-reference', [data.core,data.halves,data.gates,data.K12,data.total],
  [2*3*5*7*13,[42,42],[10,10,10],2730,42]);
eq('hold gates reproduce the outer frame', [data.gamma, data.pixel], [[1,1,1],[1,1,1]]);
eq('all ten six-bit layers', data.layers, Array(10).fill(42));
const coreOrbit = data.cycles.find(c => c.includes(2730 - 2688));
eq('wave update moves the Klein fixed point', data.next[42], 2725);
check('0xAAA lies on a separate 15-cycle', coreOrbit?.length === 15 &&
  data.waves[1].every(({ word }) => !coreOrbit.includes(word - 2688)));
eq('forward cycle at center 42 is 0 → 21 → 63 → 0', [0,21,63].map(w => data.rotations[42][w]), [21,63,0]);
let triples = 0;
for (const a of words) {
  const c = data.charts[a], R = data.rotations[a], local = data.centers[a];
  const others = words.filter(w => w !== a);
  const valid = c.coherent === a && c.rays.length === 21 && isDeepStrictEqual(c.fixed,[a]) &&
    isDeepStrictEqual(sort(c.rays.flat()), others) && c.rays.every(([p,q,r]) => R[p] === q && R[q] === r && R[r] === p);
  check('center ' + a + ' has one hub and 21 disjoint rays', valid);
  for (const w of words) {
    if (local[w] === (w ^ a ^ 42) && R[w] === local[data.rotations[42][local[w]]] &&
        R[R[R[w]]] === w && (R[w] === w) === (w === a) && (w ^ R[w] ^ R[R[w]]) === a) triples++;
  }
}
eq('chart conjugacy and triple XOR', [triples,data.pairCount], [4096,4096]);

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

await stageFirstChecks(T, book, id, { solid: { preset: ids[0] } });
await T.goto(book, id, '?lang=en');
await settle(page);
await page.click('[data-bit="0"]');
eq('Unlit releases pointer focus to the stage', await page.evaluate(() => document.activeElement.id), 'stage');
await slide(15);
eq('dark end', [await read('#ticks'),await read('#seed')], ['0 / 15','2688 → 2688']);
await page.click('[data-bit="1"]');
eq('Lit releases pointer focus to the stage', await page.evaluate(() => document.activeElement.id), 'stage');
check('Space after Lit advances the clock', await playsAfter(page, () => page.keyboard.press('Space')));
await page.keyboard.press('Space');
eq('Space pauses playback', await page.locator('#play').getAttribute('aria-pressed'), 'false');
await page.locator('[data-bit="1"]').press('Enter');
eq('keyboard activation retains chip focus', await page.evaluate(() => document.activeElement.dataset.bit), '1');
await slide(15);
eq('lit return', [await read('#ticks'),await read('#seed'),await read('#cycles')],
  ['15 / 15','2696 → 2696','63 = 1×3 + 3×5 + 3×15']);
// Freeze an actual playing clock between ticks, then pause through its button.
const fractional = await page.evaluate(() => {
  const play = document.getElementById('play');
  TRV.kit.pause();
  clock.set(2);
  play.click();
  clock.set(2.6);
  const time = INDRA_LIGHT_64_DEBUG.state.t;
  const during = ['lam', 'dial'].map(id => document.getElementById(id).valueAsNumber);
  play.click();
  return [time, ...during];
});
const displayed = 3;
eq('fractional playback displays one integer on both sliders', fractional, [2.6, displayed, displayed]);
async function synced(action, n) {
  eq(action, await page.evaluate(() => {
    const { t, playing } = INDRA_LIGHT_64_DEBUG.state;
    return [t, playing, Number(document.getElementById('stageHandle').getAttribute('aria-valuenow')),
      ...['lam', 'dial'].map(id => document.getElementById(id).valueAsNumber)];
  }), [n, false, n, n, n]);
}
await synced('pause snaps to the displayed frame', displayed);
for (const slider of ['#lam', '#dial']) {
  await page.locator(slider).press('ArrowRight');
  await synced(slider + ' advances one', displayed + 1);
  await page.locator(slider).press('ArrowLeft');
  await synced(slider + ' goes back one', displayed);
}
await page.click('#step');
await synced('Step advances the displayed frame', displayed + 1);
await choose(page,1);
check('product period in the vector preset', (await read('#presetNote')).includes(periodText));
async function checkFields(t) {
  const [E,B] = fieldPairs[t];
  eq('transverse HUD ' + t, [await read('#dots'),await read('#flux'),await read('#electric'),await read('#magnetic')],
    ['0 / 0 / 0','(0, 0, 1)', ...[E,B].map(v => '(' + v.join(', ') + ')')]);
  const errors = await page.evaluate(({ pair, view }) => {
    const sc = TRV.solids[0], marks = sc.marks();
    const rect = document.getElementById('cv').getBoundingClientRect();
    const upper = document.querySelector('.hud-tl');
    const top = upper.offsetTop + upper.offsetHeight + 4, bottom = document.querySelector('.hud-bl').offsetTop - 4;
    const length = .78 * .465 * Math.min(rect.width, bottom-top);
    const [yaw,pitch] = view;
    return pair.map(([x,y],i) => {
      const tip = marks.find(m => m.kind === 'bead' && m.key === 'field' + i);
      const dx = length*(x*Math.cos(yaw) - y*Math.sin(yaw));
      const dy = -length*(x*Math.sin(yaw) + y*Math.cos(yaw))*Math.sin(pitch);
      return tip ? Math.hypot(tip.x-rect.left-rect.width/2-dx, tip.y-rect.top-(top+bottom)/2-dy) : Infinity;
    });
  }, {pair: [E,B], view: landmarks(1).view});
  check('projected E and B tips at quarter turn ' + t, errors.every(d => d < 1), JSON.stringify(errors));
}
for (const t of range(5)) {
  await slide(t);
  await checkFields(t);
}
await choose(page,2);
const rayPosition = () => page.evaluate(() => {
  const marks = TRV.solids[0].marks();
  const point = key => {
    const {x,y} = marks.find(m => m.key === key && m.kind === 'bead');
    return [x,y];
  };
  return { free: point('light'), cavity: point('event' + INDRA_LIGHT_64_DEBUG.state.t) };
});
await slide(0);
const start = await rayPosition();
await slide(1);
const bounce = await rayPosition();
eq('both outbound legs are null', [await read('#ray'),await read('#fold'),await read('#proper')], ['(1, 1)','(1, 1)','0']);
check('the two outbound rays travel the same projected distance and direction',
  bounce.free[0] > start.free[0] && bounce.free.every((v,i) =>
    Math.abs((v - start.free[i]) - (bounce.cavity[i] - start.cavity[i])) < 1), JSON.stringify({start,bounce}));
await slide(2);
eq('two null legs and timelike return', [await read('#null'),await read('#legs'),await read('#proper')], ['0','0 / 0','4']);
check('cavity model in the preset', (await read('#presetNote')).includes('MODEL') &&
  (await read('#presetNote')).includes('Δτ = 15'));
await choose(page,3);
eq('bit 6 uses the ordered pair (0, 1) at address 2', await read('#row'),
  '2 · (a, b) = (0, 1) · a + 2b = 2 (10₂) → a = 0');
await slide(11);
eq('Klein, gate, and wave readouts', [await read('#fixed'),await read('#gamma'),await read('#waveStep')],
  ['2730','(1, 1, 1)','2730 → 2725']);
eq('high bit is the last table entry', [await read('#halves'),await read('#gates'),await read('#row'),await read('#product')],
  ['(42, 42)','(10, 10, 10)','3 · (a, b) = (1, 1) · a + 2b = 3 (11₂) → a = 1','2730']);
await choose(page,4);
const pressed = await page.evaluate(() => TRV.solids[0].marks().find(m => m.key === 'node-0'));
await page.mouse.move(pressed.x, pressed.y);
await page.mouse.down();
await page.evaluate(() => clock.set(43));
await settle(page);
await page.mouse.up();
eq('a tick between press and release keeps the pressed bead', await read('#hub'), '0');
await settle(page);
async function pickAll(p) {
  const picked = [];
  for (const a of words) {
    const mark = await p.evaluate(a => TRV.solids[0].marks().find(m => m.key === 'node-' + a && !m.hidden), a);
    if (!mark) break;
    await p.mouse.click(mark.x, mark.y);
    await settle(p);
    const ok = await p.evaluate(a => ['hub','coherent','rayXor','dial'].every(id => {
      const el = document.getElementById(id);
      return (el.value ?? el.textContent) === String(a);
    }) && document.getElementById('spine').textContent === '10 / 10', a);
    if (ok) picked.push(a);
  }
  return picked;
}
eq('pointer re-centers every node', await pickAll(page), words);

const handle = page.locator('#stageHandle');
const value = async () => Number(await handle.getAttribute('aria-valuenow'));
for (const [i, end] of ends.entries()) {
  await choose(page,i);
  const steps = [];
  for (const key of ['End','ArrowLeft','ArrowRight','Home','ArrowUp','ArrowDown']) {
    await handle.press(key);
    steps.push(await value());
  }
  eq('handle keys ' + i, steps, [end,end-1,end,0,1,0]);
  await settle(page);
  const box = await handle.boundingBox();
  const [cx,cy] = [box.x + box.width/2, box.y + box.height/2];
  await page.mouse.move(cx,cy);
  await page.mouse.down();
  const forward = [[8,6],[16,16],[24,26],[32,32],[48,46],[64,66]];
  const drag = [];
  for (const [dx,dy] of [...forward,...forward.toReversed(),[0,0]]) {
    await page.mouse.move(cx+dx,cy+dy);
    drag.push(await value());
  }
  await page.mouse.up();
  const up = drag.slice(0,forward.length);
  check('monotone diagonal drag ' + i, up.at(-1) > 0 && isDeepStrictEqual(up,sort(up)) &&
    isDeepStrictEqual(drag.slice(forward.length),[...up.toReversed(),0]), JSON.stringify(drag));
}
const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
const home = await camera();
for (const key of ['a','d','w','s','+','-']) {
  await page.locator('#stage').press(key);
  await settle(page);
  const cam = await camera();
  const diff = ['a','d'].includes(key) ? cam.yaw-home.yaw : ['w','s'].includes(key) ? cam.pitch-home.pitch : cam.zoom-home.zoom;
  check('camera ' + key, 'aw+'.includes(key) ? diff > 0 : diff < 0);
  await page.locator('#stage').press('r');
  await settle(page);
  eq('reset after ' + key, await camera(), home);
}

// Model-space landmarks and points between beads. Project using the prescribed
// camera angles, independently of the scene's own projector and readouts.
function landmarks(i) {
  const turns = (r, f, z) => [r*Math.cos(2*Math.PI*f), r*Math.sin(2*Math.PI*f), z];
  const lane = j => turns(.68 + .3*Math.cos(.24 + .52*j), 10/15, .3*Math.sin(.24 + .52*j));
  const net = f => [.94*f*Math.cos(.34*f), 0, .94*f*Math.sin(.34*f)];
  switch (i) {
    case 0: return {
      view: [-.42,.91], selected: turns(.68,5/15,.31), surface: true,
      cyan: ['Now', lane(3)], magenta: ['Past', lane(2)],
      beads: ['inner42', ...[0,3,12,15,48,51,60,63].map(w => 'dark'+w),
        ...orbit.slice(0,-1).flatMap(([p,n],t) => range(6).filter(j => (p+8*n) & (1<<j)).map(j => 'b'+t+'-'+j))],
      probes: range(12).map(j => turns(.68,j/12,.275)),
    };
    case 1: return {
      view: [-.56,.57], selected: [0,-.78,0], beads: ['field0','field1'],
      // The amber collar covers the electric tip. Sample the shaft instead.
      cyan: ['Field E', [0,-.37,0]], magenta: ['Field B', [.78,0,0]],
      probes: [-.5,-.25,.25,.5].flatMap(f => [turns(.52,f-.25,1.52*f), turns(.52,f,1.52*f)]),
    };
    case 2: return {
      view: [-.23,.32], selected: [.375,0,.69], surface: true,
      cyan: ['Free ray', [0,0,.69]], magenta: ['Reflection', [.625,0,0]],
      beads: ['event0','event1','event2','light'],
      probes: [[-.25,0,0],[.5,0,-.345],[.5,0,.345],...[0,.69,-.69].map(z => [.5,.145,z])],
    };
    case 3: return {
      view: [-.3,.38], selected: turns(.86,6.5/12,-.32),
      cyan: ['Wave', turns(.86,3.5/12,-.32)], magenta: ['Gate', turns(.55,3.5/12,.32)],
      beads: [0,1].flatMap(r => range(12).map(j => 'bit'+r+'-'+j)),
      probes: range(12).map(j => turns(.705,(j+.5)/12,0)),
    };
    case 4: return {
      view: [0,0], selected: [0,0,0], beads: words.filter(w => w !== 42).map(w => 'node-'+w),
      cyan: ['Phase 1', net(1/3)], magenta: ['Phase 2', net(2/3)],
      probes: range(21).map(j => {
        const a = j*2*Math.PI/21 + .34*5/6;
        return [.94*5/6*Math.cos(a),0,.94*5/6*Math.sin(a)];
      }),
    };
  }
}

// Check the raw WebGL pixels and the composited page, including antialiased edges.
async function checkPalette(p, name, scene, print = false) {
  let src;
  if (print) {
    // The shared openStill context uses DPR 1. Render the actual print backing store.
    const cdp = await p.context().newCDPSession(p);
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: STILL.width, height: STILL.height, deviceScaleFactor: STILL.scale, mobile: false,
    });
    await p.evaluate(() => window.dispatchEvent(new Event('resize')));
    await settle(p);
    src = (await cdp.send('Page.captureScreenshot', {format:'png'})).data;
  } else {
    const png = await p.screenshot({ fullPage: true, animations: 'disabled' });
    src = png.toString('base64');
  }
  const result = await p.evaluate(async ({src,scene,print}) => {
    const sc = TRV.solids[0];
    TRV.kit.flush();
    const canvas = document.querySelector('#stage .solid-gl') || document.getElementById('cv');
    const box = canvas.getBoundingClientRect();
    const upper = document.querySelector('.hud-tl'), lower = document.querySelector('.hud-bl');
    const top = TRV.thumbMode ? 0 : upper.offsetTop + upper.offsetHeight + 4;
    const bottom = TRV.thumbMode ? box.height : lower.offsetTop - 4;
    const unit = .465 * Math.min(box.width,bottom-top);
    function project([x,y,z]) {
      const [yaw,pitch] = scene.view, {cos,sin} = Math;
      const up = z*cos(pitch) + (x*sin(yaw)+y*cos(yaw))*sin(pitch);
      return [box.width/2 + unit*(x*cos(yaw)-y*sin(yaw)), (top+bottom)/2 - unit*up];
    }
    function scan(image) {
      const { width, height } = image;
      const ctx = new OffscreenCanvas(width, height).getContext('2d');
      ctx.drawImage(image, 0, 0);
      const data = ctx.getImageData(0, 0, width, height).data;
      let green = 0, ink = 0, first;
      for (let i = 0; i < data.length; i += 4) {
        if (data[i+3] > 128) ink++;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        if (g > 180 && g - r > 70 && g - b > 35) {
          first ??= [i/4 % width, Math.floor(i/4/width), ...data.slice(i,i+4)];
          green++;
        }
      }
      if (!scene) return {width,height,green,first,ink};
      const scale = window.devicePixelRatio;
      const pixel = (x,y) => 4*(Math.floor(y*scale)*width + Math.floor(x*scale));
      const [cx,cy] = project(scene.selected);
      let amber = 0, sectors = 0;
      for (let dx=-26; dx<=26; dx++) for (let dy=-26; dy<=26; dy++) {
        const k = pixel(cx+dx+(image === img ? box.left : 0), cy+dy+(image === img ? box.top : 0));
        if (data[k] > 175 && data[k+1] > 110 && data[k+2]+50 < data[k+1] && data[k+3] > 160) {
          amber++;
          if (Math.hypot(dx,dy) >= 7) sectors |= 1 << Math.floor((Math.atan2(dy,dx)/Math.PI+1)*8 % 16);
        }
      }
      const colors = ['cyan','magenta'].map(color => {
        const [role, point] = scene[color];
        const [x,y] = project(point);
        const k = pixel(x,y);
        return [role, ...data.slice(k,k+4)];
      });
      return {green,first,ink,amber,sectors,colors,missing:scene.probes.filter(v => {
        const [x,y] = project(v);
        for (let dx=-2; dx<=2; dx++) for (let dy=-2; dy<=2; dy++)
          if (data[pixel(x+dx,y+dy)+3] > 55) return false;
        return true;
      })};
    }
    const img = new Image();
    img.src = src;
    await img.decode();
    const result = { stage: scan(canvas), page: scan(img) };
    if (print) {
      result.png = [img.naturalWidth, img.naturalHeight];
      result.backing = [canvas.width, canvas.height];
    }
    if (scene) {
      const marks = sc.marks(), ring = marks.find(m => m.key === 'collar' && m.kind === 'ring');
      const [x,y] = project(scene.selected);
      result.marker = ring && !ring.hidden && Math.hypot(ring.x-box.left-x,ring.y-box.top-y) < 1 &&
        getComputedStyle(document.querySelector('.handle')).display === 'none';
      result.beads = marks.filter(m => m.kind === 'bead' && !['selection','rim','node-42'].includes(m.key)).map(m => m.key).sort();
      result.surface = sc.faces > 0;
    }
    return result;
  }, {src:'data:image/png;base64,' + src,scene,print});
  check(name + ' drawn with zero emerald pixels', result.stage.ink > 0 &&
    result.stage.green === 0 && result.page.green === 0, JSON.stringify(result));
  if (print) {
    const size = [STILL.width*2, STILL.height*2];
    eq(name + ' 2x stage and PNG dimensions', [result.backing, result.png], [size,size]);
    for (const [index, [role,r,g,b,a]] of result.page.colors.entries()) {
      // Violet and the print background also have B > R > G, with little R/G separation.
      const cyan = b > r && g > r && g-r > 60, magenta = r - g > 60 && b - g > 60;
      check(name + ' ' + role + (index ? ' is magenta' : ' is cyan'),
        a > 160 && (index ? magenta : cyan), JSON.stringify([r,g,b,a]));
    }
  }
  if (scene) {
    check(name + ' hidden handle and unobstructed amber collar at selection', result.marker &&
      [result.stage,result.page].every(s => s.amber >= 160 && s.sectors === 65535), JSON.stringify(result));
    eq(name + ' scene beads', result.beads, scene.beads.sort());
    check(name + ' projected geometry between beads', result.surface === !!scene.surface &&
      result.stage.missing.length === 0, JSON.stringify(result.stage));
  }
}
const cover = await T.open(book, id, '?thumb=1&lang=zh', {
  viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce',
});
await cover.evaluate(() => TRV_THUMB());
await settle(cover);
await checkPalette(cover, 'Cover', landmarks(0));
await cover.context().close();
async function layout(p) {
  return p.evaluate(() => {
    const rect = s => document.querySelector(s).getBoundingClientRect();
    const stage = rect('#stage'), upper = rect('.hud-tl'), lower = rect('.hud-bl'), h = rect('#stageHandle');
    const cv = document.querySelector('#stage canvas.solid-gl') || document.querySelector('#cv');
    const tmp = document.createElement('canvas'), g = tmp.getContext('2d');
    const w = tmp.width = cv.clientWidth, hgt = tmp.height = cv.clientHeight;
    TRV.kit.flush();
    g.drawImage(cv,0,0,w,hgt);
    const rgba = g.getImageData(0,0,w,hgt).data;
    let left = w, right = 0, top = hgt, bottom = 0, green = 0;
    for (let n = 0; n < rgba.length; n += 4) {
      if (rgba[n+3] < 48) continue;
      const x = n/4 % w, y = Math.floor(n/4/w);
      left = Math.min(x,left); right = Math.max(x,right);
      top = Math.min(y,top); bottom = Math.max(y,bottom);
      const r = rgba[n], g = rgba[n + 1], b = rgba[n + 2];
      if (g > 180 && g - r > 70 && g - b > 35) green++;
    }
    return {
      extent: Math.max(right-left+1,bottom-top+1)/Math.min(w,hgt), green,
      bands: [upper.bottom-stage.top, lower.top-stage.top],
      fits: upper.bottom < h.top && h.bottom < lower.top && h.left >= stage.left && h.right <= stage.right &&
        upper.left >= stage.left && lower.right <= stage.right && rect('.strip').top >= stage.bottom,
    };
  });
}
// Expected print values come from the chapter and its five captions, never the page model.
const stills = [
  {
    readout: ['ticks','5 / 15'], title: ['一位之差','One bit apart'],
    caption: [['2696 的 15 拍波', '暗态中 κ₆ 不动点 0 / 8'], ['15-tick wave from 2696', 'Frozen words fixed by κ₆ 0 / 8']],
    result: '(7, 6, 42) · 2743 · τ = 5',
  },
  {
    readout: ['angle','−90°'], title: ['两横一纵 · 2 + 1 = 3','Two transverse axes, one ray'],
    caption: [['4 相'], ['4 phases']], fields: ['(E, B) ↦ (−B, E)', 'E = (0, -1, 0)', 'B = (1, 0, 0)'],
    result: '−90° · E × B = (0, 0, 1) = +Z',
  },
  {
    readout: ['proper','4'], title: ['同一束光，两种间隔','One ray, two intervals'],
    caption: [['自由光 0 拍','MODEL 腔内一周期 15 拍','Δτ² = 225'],
      ['Free ray 0 proper ticks','MODEL cavity cycle 15 proper ticks','Δτ² = 225']],
    result: 'Δτ² = 0 ↔ Δτ² = 4',
  },
  {
    readout: ['halves','(42, 42)'], title: ['同一组十二位','The same twelve bits'],
    caption: [['外圈 (42, 42)','内圈 (10, 10, 10)'], ['Outer (42, 42)','Inner (10, 10, 10)']],
    result: ['0xAAA = 2730 · (42, 42) · 第 6 位 = 0', '0xAAA = 2730 · (42, 42) · bit 6 = 0'],
  },
  {
    readout: ['hub','42'], title: ['因陀罗网 · 21 条射线','Indra’s net · 21 rays'],
    caption: [['三相异或归心 64 / 64','脊柱 0x0AAAAAAAAAAAAAAA'], ['64 / 64 centers','Spine 0x0AAAAAAAAAAAAAAA']],
    result: 'a = 42 · Tₐ(a) = 42',
  },
];
async function checkStill(p, i, lang) {
  const expected = stills[i], l = lang === 'zh' ? 0 : 1;
  const [id, value] = expected.readout, name = lang + ' still ' + i;
  eq(name + ' declared readout', await p.locator('#' + id).textContent(), value);
  const [title,caption,result] = await p.locator('#stage').evaluate(stage => {
    const box = stage.getBoundingClientRect();
    return ['stageTitle','stageCaption','stageResult'].map(id => {
      const el = stage.querySelector('#' + id);
      if (!el?.checkVisibility({opacityProperty:true, visibilityProperty:true})) return null;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.left >= Math.max(0, box.left) && r.top >= Math.max(0, box.top) &&
        r.right <= Math.min(innerWidth, box.right) && r.bottom <= Math.min(innerHeight, box.bottom)
        ? el.innerText.replace(/\s+/g, ' ').trim() : null;
    });
  });
  eq(name + ' visible stage title', title, expected.title[l]);
  check(name + ' visible stage caption', [...expected.caption[l], ...expected.fields || []].every(s => caption?.includes(s)), caption);
  eq(name + ' visible stage result', result, Array.isArray(expected.result) ? expected.result[l] : expected.result);
}
async function clickPreset(p, button, key, name) {
  // Listen after kit.cards on the same rail, before dispatch returns to the browser.
  const snapshot = await p.locator('#presets').evaluateHandle(rail => {
    const state = {};
    rail.addEventListener('click', () => {
      const {card, playing, t} = INDRA_LIGHT_64_DEBUG.state;
      Object.assign(state, {card, playing, t});
    }, {once: true});
    return state;
  });
  await button.click();
  eq(name + ' plays during click dispatch', await snapshot.jsonValue(), {card: key, playing: true, t: 0});
  await snapshot.dispose();
}
async function compareInLab(i, key, lang) {
  const name = lang + ' lab ' + i;
  await T.goto(book, id, '?lang=' + lang + '&preset=' + key);
  await settle(page);
  eq(name + ' opens paused on the declared still', await page.evaluate(() => {
    const {card, playing, t} = INDRA_LIGHT_64_DEBUG.state;
    const selected = document.querySelector('#presets [aria-pressed="true"]');
    return [TRV.embed, card, playing, t, selected.dataset.preset, Number(selected.dataset.still)];
  }), [false, key, false, frames[i], key, frames[i]]);
  const strip = page.locator('#stage > #stops.hud-tr');
  check(name + ' exposes comparisons', await strip.isVisible());
  const zh = lang === 'zh';
  const comparisons = [
    [[zh ? '空寂 2688' : 'Void 2688', '2688 · τ = 0', zh ? '空寂 2688 · 0 拍' : 'Void 2688 · 0 ticks'],
     [zh ? '首光 2696' : 'Lit 2696', '2696 · τ = 15', zh ? '2696 的 15 拍波' : '15-tick wave from 2696']],
    ['0°','−90°','−180°','−270°'].map((label, t) => [label, '(' + [x, ny, nx, y][t].join(', ') + ')']),
    [[zh ? '类光段 · 0' : 'Null leg · 0', '0 ↔ Δτ² = 0'], [zh ? '折叠腔 · 4' : 'Cavity · 4', '0 ↔ Δτ² = 4']],
    [['6 + 6', '(42, 42)'], ['4 + 4 + 4', '(10, 10, 10)']],
    [0,7,42,63].map(a => [String(a), 'a = ' + a + ' · Tₐ(a) = 42']),
  ][i];
  eq(name + ' comparison labels', (await strip.locator('button:visible').allInnerTexts())
    .map(s => s.toLowerCase()), comparisons.map(([label]) => label.toLowerCase()));
  for (const [index, [label, expected, caption]] of comparisons.entries()) {
    const button = strip.getByRole('button', {name: label, exact: true});
    await button.click();
    await settle(page);
    const actual = (await read(i === 1 ? '#electric' : '#stageResult')).replace(/\s+/g, ' ');
    check(name + ' ' + label, actual.includes(expected) &&
      await button.getAttribute('aria-pressed') === 'true' && await page.evaluate(() => document.activeElement.id === 'stage'), actual);
    if (caption) {
      const hud = page.locator('#stageCaption');
      check(name + ' caption for ' + label, await hud.isVisible() && (await hud.innerText()).startsWith(caption), await hud.innerText());
    }
    if (i === 1) await checkFields(index);
  }
  if (i === 4) {
    await page.locator('#ctlPanel #node').fill('31');
    await page.locator('#ctlPanel #node').press('ArrowRight');
    eq(name + ' selects an arbitrary center', await read('#hub'), '32');
  }
  check(name + ' reader card click starts playback', await playsAfter(page,
    () => clickPreset(page, page.locator('#presets [data-preset="' + key + '"]'), key, name), () => INDRA_LIGHT_64_DEBUG.state));
  await page.evaluate(() => TRV.kit.pause());
}
for (const [i,key] of ids.entries()) {
  for (const lang of ['zh', 'en']) {
    const still = await openStill(T, book, id, key, lang);
    await checkStill(still, i, lang);
    await checkPalette(still, lang + ' still ' + i, landmarks(i), true);
    await still.context().close();

    const figure = await T.open(book, id, '?embed=1&lang=' + lang + '&preset=' + key, {viewport:{width:334,height:500}});
    check(lang + ' figure ' + i + ' autoplays in view', await until(figure, () => {
      const {playing, t} = INDRA_LIGHT_64_DEBUG.state;
      return playing && t > 0;
    }));
    for (const width of [334, 740]) {
      if (width !== 334) await figure.setViewportSize({width, height:500});
      await settle(figure);
      const name = lang + ' figure ' + i + ' at ' + width;
      check(name + ' hides strips and side panels', await figure.evaluate(key => TRV.figure &&
        INDRA_LIGHT_64_DEBUG.state.card === key && document.querySelector('#stage > #stops.hud-tr').offsetHeight > 0 &&
        ['#trendStrip','.side','.deck'].every(s =>
          getComputedStyle(document.querySelector(s)).display === 'none'), key));
      check(name + ' fits stage, tour and timeline', await figure.evaluate(() => {
        const boxes = ['#stage','#tour','footer.rail','#lam'].map(s => document.querySelector(s).getBoundingClientRect());
        return boxes.every(r => r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= innerHeight &&
          r.left >= 0 && r.right <= innerWidth) && boxes[0].bottom <= boxes[1].top && boxes[1].bottom <= boxes[2].top;
      }) && await overflowX(figure) === 0);
      await figure.locator('#lam').press('End');
      eq(name + ' timeline seeks to end', await figure.evaluate(() => [
        INDRA_LIGHT_64_DEBUG.state.playing, INDRA_LIGHT_64_DEBUG.state.t,
        document.getElementById('stageHandle').getAttribute('aria-valuenow'),
      ]), [false, ends[i], String(ends[i])]);
      const endResult = await figure.locator('#stageResult').innerText();
      await figure.locator('#stageHandle').press('ArrowLeft');
      check(name + ' stage steps back and updates the timeline and result',
        await figure.locator('#lam').inputValue() === String(ends[i]-1) &&
        await figure.locator('#stageResult').innerText() !== endResult);
    }
    await figure.context().close();
    await compareInLab(i, key, lang);
  }
}
await page.setViewportSize({width:334,height:500});
await page.locator('#stops').getByRole('button', {name: '7', exact: true}).click();
await page.locator('#stage').scrollIntoViewIfNeeded();
await settle(page);
for (const step of range(4)) {
  await page.locator('#stage').press('-');
  await settle(page);
}
eq('narrow net at minimum zoom', [await read('#hub'), (await camera()).zoom], ['7', .6]);
const middle = await page.evaluate(() => TRV.solids[0].marks().find(m => m.key === 'node-56'));
eq('middle bead on the highlighted ray is visible', middle?.hidden, false);
if (middle) {
  await page.mouse.click(middle.x, middle.y);
  await settle(page);
}
eq('projected middle bead click recenters the net', await read('#hub'), '56');
for (const lang of ['zh','en']) {
  const p = await T.open(book,id,'?lang=' + lang);
  await settle(p);
  const label = lang === 'en' ? 'Light and waves in 3D' : '光与波的三维实验';
  eq(lang + ' accessible stage', await p.getByRole('region',{name:label,exact:true}).count(),1);
  const ax = await p.context().newCDPSession(p);
  const { nodes: axNodes } = await ax.send('Accessibility.getFullAXTree');
  await ax.detach();
  const description = axNodes.find(n => n.role?.value === 'region' && n.name?.value === label)?.description?.value || '';
  const help = lang === 'en'
    ? 'Drag or use A D W S to orbit, plus and minus to zoom, R to reset. Drag the amber ring horizontally or use the arrow keys to step.'
    : '拖动或用 A D W S 旋转，加减键缩放，R 复位。左右拖动琥珀环或用方向键逐步选择。';
  check(lang + ' accessible stage description', description.includes(help) &&
    (lang === 'en' ? !/[　-〿㐀-鿿＀-￯]/.test(description) : !description.includes('Drag or use')), description);
  if (lang === 'en') {
    eq('English control titles', await p.locator('.tbtn[title]').evaluateAll(els => els.map(el => el.title)), [
      'Previous experiment', 'Next experiment', 'Rewind', 'Play or pause', 'Step forward', 'Reset view',
    ]);
    eq('English handle title', await p.locator('#stageHandle').getAttribute('title'), 'Drag horizontally');
  }
  eq(lang + ' camera shortcuts and containment', await p.locator('#stage').evaluate(el =>
    [el.getAttribute('aria-keyshortcuts'),getComputedStyle(el).containerType]), ['a d w s + - r','size']);
  eq(lang + ' index', await p.locator('.crumb[href="../"]').innerText(), lang === 'en' ? '◂ Visualizations' : '◂ 可视化索引');
  await p.click('#infoBtn');
  eq('only four evidence tiers',await p.locator('#drawer .lean').evaluateAll(els => els.map(el => el.className)),
    ['lean num','lean model','lean argued','lean open']);
  eq('zero Lean references',await p.locator('[data-lean-gid],.lean:not(.num,.model,.argued,.open)').count(),0);
  const num = await p.locator('#drawer .lean.num').innerText();
  check(lang + ' numerical witnesses in drawer', ['63 = 1×3 + 3×5 + 3×15','3 + 15 + 45 = 63','T¹⁵ = id₆₄',
    periodText,'(1,0,0,1)','(1,0,0,−1)','(2,0,0,0)','Δτ² = 4 > 0','κ₁₂(2730) = 2730',
    'Γ₁₂(2730) = (1,1,1) = π_pix(2730)','(2,5,42) → 2725'].every(v => num.includes(v)), num);
  const model = await p.locator('#drawer .lean.model').innerText();
  check(lang + ' 15-tick cavity embedding in MODEL', model.includes('(15,0,0,0)') && model.includes('Δτ = 15'));
  check(lang + ' Klein, energy, interval and chart counts in NUM',
    [`Fix(κ₆) = {${kleinFixed.join(',')}}`, '‖E‖² + ‖B‖² = 2', `(${binaryPeriod},0,0,0) ⇒ Δτ² = ${foldedSq}`,
      '0 / 8', '2688 → 2688 (0 / 15)', '2696 → 2696 (15 / 15)', '0xAAA = 2730 · (42,42) ⇄ (10,10,10)',
      '4096 / 4096'].every(s => num.includes(s)), num);
  eq(lang + ' chapter and ledger destinations', await p.locator('#drawer footer a:visible')
    .evaluateAll(as => as.map(a => [a.innerText, a.getAttribute('href'), a.target])), [
    ['§39.20', '../../' + lang + '/ch39-s50-let-there-be-light-chiral-wave-time-observer-and-indras-net-omnipresence.html', '_top'],
    ['A216', '../../' + lang + '/appendix-a-s03-verbatim-ledger.html#sec-appendix-a-verbatim-ledger', '_top'],
  ]);
  const open = await p.locator('#drawer .open').innerText();
  check(lang + ' open questions', (lang === 'en' ? ['U(1)', 'radiation', 'non-Abelian']
    : ['U(1)', '辐射', '非阿贝尔']).every(s => open.includes(s)), open);
  await checkPalette(p, lang + ' drawer');
  if (lang === 'en') {
    eq('English drawer',await cjkLeftovers(p),[]);
    const cited = await p.locator('#drawer .lean.argued').innerText();
    check('historical context', ['Maxwell','1865','Poynting','1884','Einstein','1905','Minkowski','1908','Penrose','2010',
      'Spinoza','Ethica','1677','Avataṃsaka','Fazang','Huayan','699 CE'].every(s => cited.includes(s)));
  }
  await p.keyboard.press('Escape');
  for (const [width,height] of [[1440,900],[390,844],[360,640],[334,500]]) {
    await p.setViewportSize({width,height});
    for (const i of range(5)) {
      await choose(p,i);
      const before = await layout(p);
      if (width === 1440 || width === 334) await checkPalette(p, lang + ' ' + width + ' card ' + i);
      await p.locator('#stageHandle').press('End');
      await settle(p);
      const after = await layout(p);
      const name = lang + ' ' + width + ' card ' + i;
      check(name + ' framing', [before,after].every(v => v.fits && v.extent >= .54 && !v.green) &&
        isDeepStrictEqual(before.bands,after.bands), JSON.stringify({before,after}));
      eq(name + ' overflow',await overflowX(p),0);
      if (lang === 'en') eq(name + ' English',await cjkLeftovers(p),[]);
    }
    if (width === 334 && lang === 'en') eq('narrow stage picks all centers',await pickAll(p),words);
  }
  await p.context().close();
}

const embed = await T.newPage();
await embed.setViewportSize({width:360,height:500});
await embed.addInitScript(() => new MutationObserver((_, observer) => {
  const stage = document.getElementById('stage');
  if (!stage) return;
  stage.style.transform = 'translateY(200vh)';
  observer.disconnect();
}).observe(document, {childList:true, subtree:true}));
await T.goto(book,id,'?embed=1&lang=en&preset=' + ids[0],embed);
await settle(embed);
check('below-fold figure waits for first visibility', await embed.evaluate(() =>
  TRV.solids[0].parked() && !INDRA_LIGHT_64_DEBUG.state.playing && INDRA_LIGHT_64_DEBUG.state.t === 0));
check('first visibility starts the cited figure', await playsAfter(embed,
  () => embed.evaluate(() => { document.getElementById('stage').style.transform = ''; }),
  () => INDRA_LIGHT_64_DEBUG.state));
await embed.evaluate(() => {
  document.getElementById('rew').click();
  document.getElementById('play').click();
  document.getElementById('stage').style.transform = 'translateY(200vh)';
});
check('scrolling a playing embed away parks the renderer and pauses the clock', await until(embed, () =>
  TRV.solids[0].parked() && !INDRA_LIGHT_64_DEBUG.state.playing));
const paused = await embed.evaluate(() => INDRA_LIGHT_64_DEBUG.state.t);
await embed.evaluate(() => { document.getElementById('stage').style.transform = ''; });
check('reentry creates a fresh frame',await until(embed,() => TRV.solids[0].contexts > 1 && !TRV.solids[0].parked()));
await settle(embed);
check('reentry preserves the paused tick',await embed.evaluate(t =>
  INDRA_LIGHT_64_DEBUG.state.t === t && document.getElementById('ticks').textContent === t + ' / 15' &&
  TRV.solids[0].marks().some(m => m.key === 'selection'), paused));
await embed.close();

const narrow = await T.open(book,id,'?lang=en',{viewport:{width:334,height:500}});
await settle(narrow);
for (const i of [3,4]) {
  const button = narrow.locator('#presets [data-preset]').nth(i);
  await button.evaluate(b => b.scrollIntoView({block:'center'}));
  check('stage above viewport before click ' + i, await narrow.locator('#stage').evaluate(el =>
    el.getBoundingClientRect().bottom <= 0));
  await clickPreset(narrow, button, ids[i], 'standalone offscreen pick ' + i);
  await settle(narrow);
  eq('standalone offscreen pick ' + i, await narrow.evaluate(key => [
    document.getElementById('stage').getBoundingClientRect().bottom <= 0,
    INDRA_LIGHT_64_DEBUG.state.card, document.activeElement.id, TRV.solids[0].marks().some(m => m.key === key),
  ], i === 3 ? 'bit0-6' : 'node-42'), [true,ids[i],'stage',true]);
}
await narrow.context().close();

const fullEmbed = await T.open(book,id,'?embed=1&lang=en',{viewport:{width:334,height:500}});
await settle(fullEmbed);
const lastPreset = fullEmbed.locator('#presets [data-preset]').last();
await lastPreset.scrollIntoViewIfNeeded();
check('full embed stage is offscreen and parked', await until(fullEmbed, () =>
  document.getElementById('stage').getBoundingClientRect().bottom < 0 && TRV.solids[0].parked()));
check('embedded card brings the stage into view and plays', await playsAfter(fullEmbed,
  () => clickPreset(fullEmbed, lastPreset, ids[4], 'embedded offscreen pick'), () => INDRA_LIGHT_64_DEBUG.state));
check('embedded selection is visible', await fullEmbed.locator('#stage').evaluate(el => {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight;
}));
await fullEmbed.locator('#lam').fill('7');
await settle(fullEmbed);
const node = fullEmbed.locator('#node');
await node.evaluate(el => el.scrollIntoView({block:'start'}));
check('net parks above the controls', await until(fullEmbed, () =>
  document.getElementById('stage').getBoundingClientRect().bottom < 0 && TRV.solids[0].parked()));
const beforePick = await fullEmbed.evaluate(() => {
  window.previousImage = document.getElementById('cv').toDataURL();
  return TRV.solids[0].contexts;
});
await node.fill('42');
await settle(fullEmbed);
const refreshed = await fullEmbed.evaluate(() => {
  const cv = document.getElementById('cv'), sc = TRV.solids[0];
  window.savedImage = cv.toDataURL();
  return {
    changed: savedImage !== previousImage, visible: getComputedStyle(cv).visibility === 'visible',
    offscreen: sc.el.getBoundingClientRect().bottom < 0, contexts: sc.contexts,
    active: TRV.solids.filter(s => !s.parked()).length, canvases: document.querySelectorAll('.solid-gl').length,
    preset: document.querySelector('#presets [aria-pressed="true"]')?.dataset.preset,
    hub: document.getElementById('hub')?.textContent,
  };
});
eq('offscreen pick replaces the snapshot and releases the temporary renderer', refreshed, {
  changed:true, visible:true, offscreen:true, contexts:beforePick+1,
  active:0, canvases:0, preset:ids[4], hub:'42',
});
await fullEmbed.locator('#stage').evaluate(el => el.focus({preventScroll:true}));
await fullEmbed.keyboard.press('Space');
await settle(fullEmbed);
eq('hidden embed stays paused at the declared selection', await fullEmbed.evaluate(() => {
  const {card,t,playing} = INDRA_LIGHT_64_DEBUG.state;
  return [card,t,playing,TRV.solids[0].contexts,TRV.solids[0].parked()];
}), [ids[4],42,false,refreshed.contexts,true]);
await fullEmbed.locator('#stage').scrollIntoViewIfNeeded();
check('full embed reentry restores the selected scene', await until(fullEmbed, count =>
  TRV.solids[0].contexts > count && !TRV.solids[0].parked(), refreshed.contexts));
await settle(fullEmbed);
const similarity = await fullEmbed.evaluate(async () => {
  const img = new Image();
  img.src = savedImage;
  await img.decode();
  TRV.kit.flush();
  const w = img.width, h = img.height;
  const ctx = new OffscreenCanvas(w,h).getContext('2d');
  const pixels = source => {
    ctx.clearRect(0,0,w,h);
    ctx.drawImage(source,0,0,w,h);
    return ctx.getImageData(0,0,w,h).data;
  };
  const saved = pixels(img), live = pixels(document.querySelector('.solid-gl'));
  let overlap = 0, union = 0;
  for (let i = 3; i < live.length; i += 4) {
    if (saved[i] > 100 || live[i] > 100) union++;
    if (saved[i] > 100 && live[i] > 100) overlap++;
  }
  return { overlap, ratio: overlap / union, nodes: TRV.solids[0].marks().filter(m => m.key.startsWith('node-')).length,
    hub: document.getElementById('hub').textContent };
});
check('saved pixels match the live 64-node net on reentry', similarity.nodes === 64 && similarity.hub === '42' &&
  similarity.overlap > 1000 && similarity.ratio > .98, JSON.stringify(similarity));
await fullEmbed.context().close();
check('no browser errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
