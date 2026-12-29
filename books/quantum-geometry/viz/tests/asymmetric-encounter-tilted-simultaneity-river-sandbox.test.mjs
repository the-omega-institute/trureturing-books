import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, settle, cjkLeftovers, overflowX, inkShare, openStill } from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'asymmetric-encounter-tilted-simultaneity-river-sandbox';
const ids = [
  'same-room-pixel5-coarse-grain-10to1-clock-split',
  'pure-light-zero-dwell-vs-folded-9bit-waiting',
  'tilted-simultaneity-5t-plus-3x-dreaming-vs-waiting',
  'gullstrand-painleve-river-downstream2-upstream6',
  'great-attractor-three-body-12to3to1-cascade',
];
const stills = [10, 6, 9, 2, 12];
const maxima = [9, 9, 9, 5, 1];
const results = ['10 : 1', '0', '−144', '2 / 6', '12 : 3 : 1'];
const T = await session();
const { page, check } = T;
const eq = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 500));
const range = n => Array.from({ length: n }, (_, i) => i);
const read = selector => page.locator(selector).textContent();
const state = () => page.evaluate(() => window.ASYMMETRIC_ENCOUNTER_RIVER_DEBUG.state);

await stageFirstChecks(T, book, id, { solid: true });
await T.goto(book, id, '?lang=en');
await settle(page);

const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
eq('Screen tokens and their local aliases match the book', await page.evaluate(screen => {
  const errors = [];
  for (const selector of [':root', '#app', '#stage', '#drawer']) {
    const style = getComputedStyle(document.querySelector(selector));
    for (const [key, expected] of Object.entries(screen)) {
      const alias = key === 'stage' ? '--stage-bg' : '--' + key;
      for (const prop of ['--tr-' + key, alias]) {
        const value = style.getPropertyValue(prop).trim();
        if ((prop !== alias || value) && value !== expected) errors.push([selector, prop, value]);
      }
    }
  }
  return errors;
}, tokens), []);

check('Lab has exactly five children in order, with the strip after the tour', await page.evaluate(() => {
  const layout = (sel, order) => {
    const children = document.querySelector(sel)?.children;
    return children?.length === order.length && order.every((s, i) => children[i].matches(s));
  };
  return layout('div.app.lab#app', ['header.top', 'aside.col.deck#rail', 'main.center', 'aside.col.side', 'footer.rail']) &&
    layout('main.center', ['#stage', '#tour', '.strip']) && !document.querySelector('#stage .strip') &&
    document.querySelectorAll('#stage .bracket').length === 4 &&
    ['.scan', '.vig', '.bracket.tl', '.bracket.tr', '.bracket.bl', '.bracket.br', '.hud-tl', '.hud-tr', '.hud-bl',
      'button.handle.thumb-hide#stageHandle[role="slider"]'].every(s => document.querySelector('#stage > ' + s)) &&
    ['.brand .logo[data-text="OMEGA//ENCOUNTER-RIVER-42"] b', '.brand .tagline em', '.langs [data-lang-set="zh"]',
      '.langs [data-lang-set="en"]', '#rail .presets.cards#presets', '#rail #presetNote', '#rail #dial',
      '#rail [data-view="front"]', 'aside.side dl.ro#readouts', '#evidence > button.chip#infoBtn',
      'body > .drawer#drawer > .sheet[role="dialog"][aria-modal="true"][aria-labelledby="drawerTitle"]',
      'footer.rail .transport', 'footer.rail .clock', 'footer.rail .keys'].every(s => document.querySelector(s)) &&
    document.querySelectorAll('#evidence button, #infoBtn').length === 1 &&
    getComputedStyle(document.querySelector('#presets')).gridTemplateColumns.split(' ').length === 2 &&
    getComputedStyle(document.querySelector('#stage')).containerType === 'size';
}));
eq('Chapter and ledger', await page.locator('.status .pill').allInnerTexts(), ['§39.22', 'A229']);
eq('Exactly five cards with the intended still frames', await page.locator('[data-preset]').evaluateAll(buttons =>
  buttons.map(b => [b.dataset.preset, Number(b.dataset.still)])), ids.map((key, i) => [key, stills[i]]));
eq('Visible sidebar evidence', await page.locator('#evidence > .lean').evaluateAll(boxes =>
  boxes.filter(el => el.getClientRects().length && el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
    el.innerText.trim()).map(el => el.className)), ['lean num', 'lean model', 'lean argued', 'lean open']);

async function modal(lang) {
  await page.locator('#infoBtn').click();
  const drawer = page.locator('#drawer');
  const focused = locator => locator.evaluate(el => el === document.activeElement);
  const close = drawer.locator('#closeInfo');
  check(lang + ' open isolates the app and focuses Close', await focused(close) && await page.evaluate(() => {
    const app = document.getElementById('app');
    return !document.getElementById('drawer').hidden && app.inert && app.getAttribute('aria-hidden') === 'true';
  }));
  check(lang + ' dialog centered in both axes', await drawer.locator('.sheet').evaluate(sheet => {
    const r = sheet.getBoundingClientRect();
    return r.width > 0 && r.width <= 762 && r.height > 0 &&
      Math.abs((r.left + r.right - innerWidth) / 2) < 4 && Math.abs((r.top + r.bottom - innerHeight) / 2) < 4;
  }));
  check(lang + ' theory and all four evidence tiers are readable', await drawer.evaluate((el, lang) => {
    const tiers = [...document.querySelectorAll('#evidence .lean')];
    const copies = [...el.querySelectorAll('.drawer-evidence .lean')];
    return el.innerText.includes(lang === 'en' ? 'This figure is not a proof' : '这幅图不是证明') &&
      !el.querySelector('.drawer-evidence [id]') && copies.length === 4 &&
      copies.every((copy, i) => copy.className === tiers[i].className && copy.innerText === tiers[i].innerText);
  }, lang));
  if (lang === 'en') eq('English theory and controls', await cjkLeftovers(page), []);
  await page.keyboard.press('Shift+Tab');
  check(lang + ' reverse Tab wraps to the last active-language link', await focused(drawer.locator('footer a:visible').last()));
  await page.keyboard.press('Tab');
  check(lang + ' Tab wraps to Close', await focused(close));
  await page.keyboard.press('Escape');
  check(lang + ' Escape unlocks the lab before returning focus', await page.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.getElementById('infoBtn');
  }));
}
await modal('en');
await page.locator('[data-lang-set="zh"]').click();
await modal('zh');
await page.locator('[data-lang-set="en"]').click();

// Read the actual production functions. All expectations below are computed independently.
const actual = await page.evaluate(() => {
  const m = window.ASYMMETRIC_ENCOUNTER_RIVER_DEBUG;
  const tabulate = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  return {
    words: tabulate(4096, w => {
      const bits = m.unpack(w);
      return [bits, m.pack12(...bits), m.flipLoad(...bits)];
    }),
    ticks: tabulate(13, b => tabulate(12, load => m.clockRate(b, load))),
    rooms: tabulate(10, i => m.room(i)),
    light: tabulate(10, i => m.light(i)),
    intervals: [[6,6],[6,-6],[9,-15],[25,-15],[16,0]].map(args => m.intervalSq(...args)),
    planes: tabulate(10, i => m.encounter(i)),
    time: tabulate(26, i => [m.lorentzTime(i-5,0), m.lorentzTime(i-5,15)]),
    rivers: [1,3,7].flatMap(d => tabulate(6, i => m.river(i/10,d))),
    cascades: [m.cascade(false), m.cascade(true)],
  };
});

// Read a 12-character binary string in three fields. Count mismatches directly.
const decode = w => {
  const s = w.toString(2).padStart(12, '0');
  const p = s.slice(9), n = s.slice(6,9), u = s.slice(0,6);
  const load = [...p].filter((b,i) => b !== n[i]).length + [...u].filter(b => b === '1').length;
  return [[p,n,u].map(field => parseInt(field,2)), w, load];
};
const mismatches = actual.words.flatMap((record,w) => isDeepStrictEqual(record, decode(w)) ? [] : [w]);
eq('All 4096 words preserve the chart and nine-bit Hamming load', mismatches, []);
const counts = Array(10).fill(0);
for (const [[,n],,load] of actual.words) if (n === 5) counts[load]++;
eq('Pixel 5 has the complete nine-bit fiber', counts, [1,9,36,84,126,126,84,36,9,1]);
function completed(budget, load) {
  let ticks = 0;
  while (budget > load) { budget -= load + 1; ticks++; }
  return ticks;
}
eq('Refreshes at every partial budget through 12', actual.ticks,
  range(13).map(b => range(12).map(load => completed(b,load))));
const { traveler, dweller, ratio } = actual.rooms[9];
eq('Two clocks display the same room', [traveler, dweller].map(c => [c.bits,c.word,c.load,c.rate]),
  [[[5,5,0],45,0,10], [[2,5,63],4074,9,1]]);
eq('Proper-time ratio at bandwidth ten', ratio, 10);
check('Varying all nine flips leaves the public pixel fixed', actual.rooms.every(({traveler:a,dweller:b}, i) =>
  a.word === 45 && b.bits[1] === 5 && isDeepStrictEqual(decode(b.word), [b.bits,b.word,i]) &&
  b.load === i && b.rate === completed(10,i)));
const chart19 = ([p,n,u]) => {
  const binary = x => x.toString(2).padStart(3,'0');
  const outer = [...binary(n)].map((bit,i) => bit + binary(p)[i]).join('');
  return 64 * parseInt(outer,2) + u;
};
const chartWords = [traveler, dweller].map(clock => chart19(clock.bits));
eq('§39.19 interleaves each axis in the outer word', chartWords, [3264,2495]);
const chartText = await read('#drawer ol li:first-child');
check('Reader can distinguish the two charts', ['§39.19','64wout + win',...chartWords].every(s => chartText.includes(s)));

// In null coordinates the interval is a product. The two lines intersect only at the origin.
const norm = (dt,dx) => (dt-dx)*(dt+dx);
eq('Two null directions, spacelike cut and timelike paths', actual.intervals, [0,0,-144,400,256]);
const pure = actual.light[0];
eq('Both opposing light rays travel at unit speed', pure.rays.map(([dt,dx]) => dx/dt).sort(), [-1,1]);
const crossings = range(13).map(i => i-6).filter(t => pure.rays.every(([dt,dx]) => norm(t,t*dx/dt) === 0) &&
  new Set(pure.rays.map(([dt,dx]) => t*dx/dt)).size === 1);
eq('Single shared event, zero dwell', [crossings,pure.overlap], [[0],0]);
check('Each diverted jump reduces external travel until the room holds the folded line',
  actual.light.every(({load,speed}, i) => load === i && Math.abs(9*speed + i - 9) < 1e-10 &&
    (i === 0 || norm(9,9*speed) > 0)) && actual.light[9].speed === 0);

// Boost along the two light directions by reciprocal factors 1/2 and 2.
const boostTime = (t,x) => ((t-x)/2 + 2*(t+x))/2;
eq('Lorentz time on both verticals', actual.time, range(26).map(i => [0,15].map(x => boostTime(i-5,x))));
const times = range(26).map(i => i-5);
const xB = t => 3*(20-t)/5;
const meeting = times.find(t => xB(t) === 0);
const departure = times.find(t => xB(t) === 15);
const startA = times.find(t => boostTime(t,0) === boostTime(departure,15));
const bTime = Math.sqrt(norm(meeting-departure, -15));
const tilt = actual.planes.at(-1);
eq('Q and P have equal boosted time and M lies on both worldlines', [tilt.Q,tilt.P,tilt.M],
  [[departure,15],[startA,0],[meeting,0]]);
eq('Approach velocity and dilation', [tilt.v,tilt.gamma], [xB(20)-xB(19),(meeting-departure)/bTime]);
eq('Changing simultaneity reverses the order of remaining times',
  [tilt.horizontalA,tilt.tauB,tilt.tauA,tilt.separation], [25,20,16,-144]);
check('All intermediate planes pivot around Q and remain spacelike', actual.planes.every((s, i) =>
  isDeepStrictEqual(s.Q, [departure,15]) && isDeepStrictEqual(s.P,[departure+i,0]) &&
  s.tauA === meeting-s.P[0] && s.tauB === bTime && s.separation === norm(i,-15) && s.separation < 0));

// Substitute the signed displacement of each signal back into the metric.
check('Both branches are null for three distances and all six flow settings', actual.rivers.every((r, i) => {
  const distance = [1,3,7][Math.floor(i/6)], v = i%6/10;
  const residual = (x,t) => (x + v*t)**2 - t**2;
  return r.v === v && r.D === distance && r.down > 0 && r.up >= r.down &&
    Math.abs(residual(-distance,r.down)) < 1e-9 && Math.abs(residual(distance,r.up)) < 1e-9;
}));
eq('Same three units of distance with still water and half-speed flow',
  [actual.rivers[6],actual.rivers[11]].map(r => [r.down,r.up]), [[3,3],[2,6]]);
eq('Local pull and shared sink have different load assignments', actual.cascades.map(c => c.loads), [[3,0],[0,3,11]]);
eq('B changes from fastest locally to intermediate in the cascade', actual.cascades.map(c => c.rates),
  [[3,0],[0,3,11]].map(loads => loads.map(load => completed(12,load))));

// Pause in place. A pointer click on the footer would scroll the phone view away from the scene.
async function choose(i) {
  const started = await page.evaluate(key => {
    const card = document.querySelector('[data-preset="' + key + '"]');
    card.click();
    const play = document.getElementById('play');
    const running = play.getAttribute('aria-pressed') === 'true';
    if (running) play.click();
    const lam = document.getElementById('lam');
    lam.value = card.dataset.still;
    lam.dispatchEvent(new Event('input'));
    return running;
  }, ids[i]);
  check('Card ' + (i+1) + ' starts on selection', started);
  await settle(page);
}
async function setDial(n) {
  await page.locator('#dial').fill(String(n));
  await settle(page);
}
async function seek(n) {
  await page.locator('#lam').fill(String(n));
  await settle(page);
}
const points = () => page.evaluate(() =>
  Object.fromEntries(TRV.solids[0].marks().map(({key,p}) => [key,p])));
const near = (a,b) => Math.abs(a-b) < 1e-8;
// Read a clock from its actual hand in the vertical x,z plane, modulo a full turn.
function hands(marks, prefix, counts) {
  return counts.every((count,i) => {
    const pin = marks[prefix+i+'-pin'], tip = marks[prefix+i+'-tip'];
    const theta = Math.atan2(tip[0]-pin[0], tip[2]-pin[2]);
    return near(Math.cos(theta - count*Math.PI/6),1);
  });
}
async function checkProjection(name) {
  check(name, await page.evaluate(() => {
    const rect = document.getElementById('stageHandle').getBoundingClientRect();
    const ring = TRV.solids[0].marks().find(m => m.key === 'collar');
    return ring && !ring.hidden && rect.width >= 24 && rect.height >= 24 &&
      Math.hypot(ring.x-rect.left-rect.width/2,ring.y-rect.top-rect.height/2) < 1;
  }));
}
async function checkHandle(name, n) {
  const reading = await page.evaluate(() => {
    const handle = document.getElementById('stageHandle');
    const s = ASYMMETRIC_ENCOUNTER_RIVER_DEBUG.state;
    return [s.dial, s.playing, document.getElementById('dial').valueAsNumber, Number(handle.getAttribute('aria-valuenow'))];
  });
  eq(name, reading, [n,false,n,n]);
}
const handle = page.locator('#stageHandle');
for (const [i,key] of ids.entries()) {
  await choose(i);
  const s = await state();
  eq('Card ' + (i+1) + ' displays its own benchmark', [s.card,s.t,s.dial,await read('#result')],
    [key,stills[i],maxima[i],results[i]]);
  await checkProjection('The amber control follows its projected ring ' + i);
  const benchmark = await points();
  check('Card ' + (i+1) + ' draws a lit surface and an independent strip',
    await page.evaluate(() => TRV.solids.length === 1 && TRV.solids[0].faces > 0) &&
    await inkShare(page,'#stage canvas.solid-gl') > .01 && await inkShare(page,'#trend') > .001);
  eq('English mode including accessible names ' + i, await page.evaluate(() => {
    const labels = [...document.querySelectorAll('[title], [aria-label], [aria-valuetext]')].flatMap(el =>
      [el.title,el.getAttribute('aria-label'),el.getAttribute('aria-valuetext')]);
    return [document.title,document.body.innerText,...labels].filter(v => v && /[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u.test(v));
  }), []);
  const camera = () => page.evaluate(() => ({...TRV.solids[0].cam}));
  const initial = await camera();
  await page.locator('[data-view="front"]').click();
  await settle(page);
  check('Front view changes the camera, preserves the model ' + i,
    !isDeepStrictEqual(await camera(),initial) && isDeepStrictEqual((await state()).result,s.result));
  await page.locator('[data-view="orbit"]').click();
  await settle(page);
  const restored = await camera();
  check('Orbit restores initial view ' + i, Object.keys(initial).every(k => near(initial[k],restored[k])));
  await page.locator('#stops [data-stop="0"]').click();
  await checkHandle('First comparison ' + i, 0);
  await handle.press('ArrowRight');
  await checkHandle('Handle arrow ' + i, 1);
  await handle.press('End');
  await checkHandle('End key ' + i, maxima[i]);
  await handle.press('Home');
  await checkHandle('Home key ' + i, 0);
  await page.locator('#stops [data-stop="' + maxima[i] + '"]').click();
  await checkHandle('Second comparison ' + i, maxima[i]);
  await setDial(0);
  const free = await state();
  if (i === 0) {
    check('Clock hands show ten and one, then agree at zero load',
      hands(benchmark,'clock',[10,1]) && hands(await points(),'clock',[10,10]));
    eq('Removing the internal load makes both words identical', [await read('#travelerWord'),await read('#dwellerWord')], ['45','45']);
    await setDial(9);
    eq('Loaded room displays distinct codes and loads',
      [await read('#travelerWord'),await read('#dwellerWord'),await read('#loads')], ['45','4074','0 / 9']);
  } else if (i === 1) {
    eq('Folded and unfolded speeds in the live model', [free.result.speed,s.result.speed], [1,0]);
    eq('Both null markers and folded path share the origin', [benchmark.ray1,benchmark['ray-1']],
      [benchmark.folded,benchmark.folded]);
    await setDial(9);
    await seek(12);
    const end = await points();
    const dt = end.folded[2] - benchmark.folded[2];
    check('Light spreads at unit speed while the folded path stays in the room', dt > 0 &&
      near(end.folded[0],benchmark.folded[0]) && [-1,1].every(s =>
        near(end['ray'+s][0] - end.folded[0],s*dt) && near(end['ray'+s][2],end.folded[2])));
  } else if (i === 2) {
    const horizontal = await points();
    eq('Horizontal view reports 25 versus 20 ticks', [await read('#tauA'),await read('#tauB'),await read('#trendValue')],
      ['25','20','25 / 20']);
    await seek(5);
    const middle = await points();
    eq('Scrubbing to a five-tick advance equalizes the waits', [await read('#trendValue'),(await state()).dial], ['20 / 20',5]);
    const unit = (horizontal.M[2]-horizontal.Q[2])/25;
    check('The plane pivots about Q, shifting only P along the vertical worldline', unit > 0 &&
      [[horizontal,0],[middle,5],[benchmark,9]].every(([m,advance]) =>
        isDeepStrictEqual(m.M,horizontal.M) && isDeepStrictEqual(m.Q,horizontal.Q) &&
        near(m.P[0],m.M[0]) && near(m.Q[0]-m.P[0],15*unit) && near(m.P[2]-m.Q[2],advance*unit)));
    await setDial(9);
    eq('Advanced A, fixed B and original horizontal reference',
      [await read('#tauA'),await read('#tauB'),await read('#horizontalA'),await read('#times'),await read('#trendValue')],
      ['16','20','25','5 / 5','16 / 20']);
  } else if (i === 3) {
    eq('Still water restores reciprocal travel', await read('#result'), '3 / 3');
    await setDial(5);
    eq('At downstream arrival only one upstream unit has elapsed', await read('#distance'), '3 / 1');
    await seek(0);
    const start = await points();
    await seek(6);
    const finish = await points();
    const width = start.arrival0[0] - finish.arrival0[0];
    check('The two signals move opposite ways and reach the banks at ticks two and six',
      width > 0 && near(benchmark.arrival0[0],finish.arrival0[0]) &&
      near(benchmark.arrival1[0]-start.arrival1[0],width/3) && near(finish.arrival1[0]-start.arrival1[0],width));
  } else {
    const local = await points();
    check('The two-body scene drops the third clock and reverses both hands',
      !local['tier2-pin'] && hands(local,'tier',[3,12]) && hands(benchmark,'tier',[12,3,1]));
    eq('The local comparison removes the sink and reverses A and B',
      [await read('#loads'),await read('#result')], ['3 / 0','3 : 12']);
    await setDial(1);
    eq('Shared loads include the deep sink',await read('#loads'),'0 / 3 / 11');
  }
  await page.locator('#rew').click();
  await page.locator('#step').click();
  eq('Timeline single step ' + i, [(await state()).t,await page.locator('#lam').inputValue()], [1,'1']);
}

await choose(2);
const before = await handle.boundingBox();
const x = before.x + before.width/2, y = before.y + before.height/2;
await page.mouse.move(x,y);
await page.mouse.down();
await page.mouse.move(x-100,y+12,{steps:4});
await page.mouse.up();
await settle(page);
const dragged = await state();
check('A pointer drag pivots the slice without moving Q or M', dragged.dial < 9 &&
  dragged.result.tauA > 16 && isDeepStrictEqual(dragged.result.Q,[-5,15]) && isDeepStrictEqual(dragged.result.M,[20,0]));
await checkHandle('Pointer and dial agree', dragged.dial);
await page.locator('#stage').press('a');
await settle(page);
const turned = await page.evaluate(() => TRV.solids[0].cam.yaw);
await checkProjection('After the orbit the slider still tracks P');
await page.locator('#resetView').click();
await settle(page);
check('Keyboard orbit and reset move the camera', await page.evaluate(yaw => TRV.solids[0].cam.yaw !== yaw, turned));

for (const lang of ['zh', 'en']) {
  const stillResults = [
    'B = 10 · 10 : 1 · ℓ = 9',
    lang === 'zh' ? 'Δτ = 0 · 外部速率 = 0' : 'Δτ = 0 · External speed = 0',
    '5t + 3x = 20 · Δs² = −144 · Δτ = 16 / 20',
    'v = 0.5 · t↓ / t↑ = 2 / 6',
    'A → B → Mₘₐₓ · 12 : 3 : 1',
  ];
  for (const [i,key] of ids.entries()) {
    const p = await openStill(T, book, id, key, lang);
    const label = lang + ' still ' + key;
    eq(label + ' uses the declared frame', await p.evaluate(() => {
      const {card,t,playing} = ASYMMETRIC_ENCOUNTER_RIVER_DEBUG.state;
      return [card,t,playing,document.getElementById('result').textContent,
        document.getElementById('stageHandle').getClientRects().length];
    }), [key,stills[i],false,results[i],0]);
    const hud = p.locator('#stageResult');
    check(label + ' has a visible result and geometry', await hud.isVisible() &&
      await inkShare(p,'#stage canvas.solid-gl') > .01);
    eq(label + ' visible stage result', (await hud.innerText()).trim().replace(/\s+/g, ' '), stillResults[i]);
    await p.context().close();
  }
}

await page.setViewportSize({width:334,height:500});
for (const i of range(5)) {
  await choose(i);
  eq('No overflow on a narrow screen ' + i, await overflowX(page), 0);
  check('Handle is clear of both HUD bands on a narrow screen ' + i,await page.evaluate(() => {
    const rect = sel => document.querySelector(sel).getBoundingClientRect();
    const h = rect('#stageHandle'), stage = rect('#stage');
    return h.top >= Math.max(rect('.hud-tl').bottom,rect('.hud-tr').bottom) && h.bottom <= rect('.hud-bl').top &&
      h.left >= stage.left && h.right <= stage.right;
  }));
}
eq('No browser errors', T.errors, []);
await T.finish();
