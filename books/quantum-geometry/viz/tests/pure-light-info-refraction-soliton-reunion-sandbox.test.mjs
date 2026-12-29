import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  session, stageFirstChecks, settle, playsAfter, cjkLeftovers, overflowX, openStill,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'pure-light-info-refraction-soliton-reunion-sandbox';
const ids = [
  'micro-null-step-zitterbewegung-geon-mass',
  'hamming-info-density-refractive-ladder-28-14-7-4',
  'huygens-wavefront-tilt-toward-dense-knot',
  'asymmetric-soliton-reunion-t24-x12-and-dwell7',
  'unpinning-dispersion-back-to-c1-free-light',
];
const frames = [30,28,4,24,16], ends = [30,28,4,31,16];
const range = n => Array.from({ length: n }, (_,i) => i);
const T = await session();
const { page, check } = T;
const eq = (name, actual, expected) => check(name, isDeepStrictEqual(actual,expected),
  JSON.stringify({ actual,expected }).slice(0,600));
const read = selector => page.locator(selector).textContent();
const pause = p => p.locator('#play').evaluate(b => {
  if (b.getAttribute('aria-pressed') === 'true') b.click();
});
async function slide(selector, value) {
  await page.locator(selector).fill(String(value));
  await settle(page);
}

await stageFirstChecks(T, book, id, { solid: true });
await T.goto(book,id,'?lang=en');
await settle(page);

const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json',import.meta.url))).screen;
eq('Screen tokens and their aliases stay intact',await page.evaluate(screen => {
  const changed = [];
  for (const selector of [':root','#app','#stage','#drawer']) {
    const css = getComputedStyle(document.querySelector(selector));
    for (const [key,value] of Object.entries(screen)) {
      const alias = key === 'stage' ? '--stage-bg' : '--'+key;
      for (const name of ['--tr-'+key,alias]) {
        const actual = css.getPropertyValue(name).trim();
        if ((name !== alias || actual) && value !== actual) changed.push([selector,name,actual]);
      }
    }
  }
  return changed;
},tokens),[]);
check('Five direct children and the shared stage-first layout',await page.evaluate(() => {
  const matches = (selector,list) => {
    const children = document.querySelector(selector)?.children;
    return children?.length === list.length && list.every((s,i) => children[i].matches(s));
  };
  const grid = document.querySelector('#rail .presets.cards#presets');
  return matches('body > div.app.lab#app', ['header.top','aside.col.deck#rail','main.center','aside.col.side','footer.rail']) &&
    matches('main.center',['#stage','#tour','.strip']) &&
    grid && getComputedStyle(grid).gridTemplateColumns.split(' ').length === 2 &&
    document.querySelectorAll('#infoBtn').length === 1 && document.querySelectorAll('#evidence button').length === 1 &&
    document.querySelectorAll('#stage .bracket').length === 4 &&
    ['.brand a.crumb','.brand .logo[data-text="OMEGA//PURE-LIGHT-REFRACT"] b','.brand .tagline em',
      '.langs [data-lang-set="zh"]','.langs [data-lang-set="en"]','#rail #presetNote','#rail #density','#rail #incident',
      '#stage .scan','#stage .vig',...['tl','tr','bl','br'].map(c => '#stage .bracket.'+c),
      '#stage .hud-tl','#stage .hud-tr','#stage .hud-bl','#stage button.handle.thumb-hide#stageHandle',
      '.side dl.ro#readouts','.side #evidence button.chip#infoBtn',
      'body > .drawer#drawer > .sheet[role="dialog"][aria-modal="true"][aria-labelledby="drawerTitle"]',
    ].every(s => document.querySelector(s)) && getComputedStyle(document.querySelector('#stage')).containerType === 'size';
}));
eq('Brand and chapter anchors',await page.locator('.logo,.status .pill').allTextContents(),
  ['OMEGA//PURE-LIGHT-REFRACT','§39.23','A230']);
eq('Exactly five cards, each with its print tick',await page.locator('[data-preset]').evaluateAll(bs =>
  bs.map(b => [b.dataset.preset,b.dataset.still])),ids.map((key,i) => [key,String(frames[i])]));
eq('Four visible evidence tiers',await page.locator('.side #evidence > .lean').evaluateAll(bs =>
  bs.filter(b => b.checkVisibility({visibilityProperty:true,opacityProperty:true}) && b.offsetWidth && b.offsetHeight)
    .map(b => b.className)), ['lean num','lean model','lean argued','lean open']);

async function english(p, name) {
  eq(name+' has no Chinese text',await cjkLeftovers(p),[]);
  eq(name+' has English titles, names and switch',await p.evaluate(() => {
    const labels = [...document.querySelectorAll('[aria-label],[title]')].flatMap(el =>
      [el.getAttribute('aria-label'),el.title]);
    const langs = document.querySelector('.langs');
    return [...labels,document.title,langs.getClientRects().length ? langs.innerText : '']
      .filter(s => s && /[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u.test(s));
  }),[]);
}
async function modal(lang) {
  await page.click('#infoBtn');
  const drawer = page.locator('#drawer');
  const focus = el => el.evaluate(b => document.activeElement === b);
  const close = drawer.locator('#closeInfo');
  check(lang+' drawer focuses Close and blocks the application', await focus(close) && await page.evaluate(() => {
    const app = document.getElementById('app');
    return !document.getElementById('drawer').hidden && app.inert && app.getAttribute('aria-hidden') === 'true';
  }));
  check(lang+' centered theory sheet',await drawer.locator('.sheet').evaluate(el => {
    const b = el.getBoundingClientRect();
    return b.width > 0 && b.width <= 762 && b.height > 0 && Math.abs(b.left+b.right-innerWidth) < 8 &&
      Math.abs(b.top+b.bottom-innerHeight) < 8;
  }));
  check(lang+' evidence agrees and contains no cloned IDs',await drawer.evaluate(d => {
    const copies = [...d.querySelectorAll('.drawer-evidence > .lean')];
    const source = document.querySelectorAll('#evidence .lean');
    return !d.querySelector('.drawer-evidence [id]') && copies.length === 4 &&
      copies.every((box,i) => box.className === source[i].className && box.innerText === source[i].innerText);
  }));
  check(lang+' proof disclaimer', (await drawer.innerText()).includes(lang === 'en' ? 'This figure is not a proof' : '这幅图不是证明'));
  if (lang === 'en') await english(page,'Open drawer');
  await page.keyboard.press('Shift+Tab');
  check(lang+' reverse wrap to the last visible link',await focus(drawer.locator('footer a:visible').last()));
  await page.keyboard.press('Tab');
  check(lang+' forward wrap to Close',await focus(close));
  await page.keyboard.press('Escape');
  check(lang+' Escape releases inert state and returns focus',await page.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.getElementById('infoBtn');
  }));
}
await modal('en');
await page.click('[data-lang-set="zh"]');
await settle(page);
await modal('zh');
await page.click('[data-lang-set="en"]');
await settle(page);


// Compute independent reference paths from a countdown, one micro-tick at a time.
const weight = word => [...word.toString(2)].filter(b => b === '1').length;
function path(word, count, releaseAt = Infinity) {
  let x = 0, waited = 0;
  const cells = [x];
  for (let t = 1; t <= count; t++) {
    const delay = t > releaseAt ? 0 : weight(word);
    if (waited >= delay) {
      waited = 0;
      x++;
    } else waited++;
    cells.push(x);
  }
  return cells;
}
const data = await page.evaluate(() => {
  const m = window.PURE_LIGHT_REFRACTION_DEBUG;
  const list = (n,fn) => Array.from({length:n},(_,i) => fn(i));
  return {
    walks: list(31,t => m.nullWalk(t)),
    words: list(64,w => {
      const {rho,n,speed} = m.medium(w);
      return [rho,n,speed,list(29,t => m.packet(t,w).x)];
    }),
    lanes: list(29,t => m.ladder(t).map(l => [l.u6,l.n,l.x])),
    fronts: list(64,w => list(5,t => {
      const {vacuum,dense,tilt} = m.wavefront(t,w);
      return [vacuum.x,dense.x,tilt];
    })),
    meeting: m.meeting,
    pursuit: list(32,t => m.reunion(t)),
    free: list(64,w => list(17,t => {
      const r = m.release(t,w);
      return [r.u6,r.n,r.speed,r.x,r.pinned,r.freeX,r.nullSq];
    })),
  };
});

// S maps each three-bit input to (y,z,x). A two-site mirror reverses every null step.
const permutation = [0,4,1,5,2,6,3,7];
let past = 0, now = 1, x = 0, velocity = 1;
const states = range(31).map(t => {
  const state = [past,now,x,velocity,1-velocity**2,(t-x)*(t+x)];
  [past,now] = [now,past ^ permutation[now]];
  x += velocity;
  velocity *= -1;
  return state;
});
eq('All unit legs and all endpoint intervals',data.walks.map(s => [...s.pair,s.x,s.step,s.micro,s.macro]),states);
eq('Boolean returns',data.walks.flatMap(({pair},t) => pair[0] === 0 && pair[1] === 1 ? [t] : []),[0,15,30]);
eq('All nontrivial spatial returns are even',data.walks.flatMap((s,t) => s.spatialReturn ? [t] : []),
  range(15).map(i => 2*(i+1)));
eq('The first simultaneous return takes thirty ticks',data.walks.findIndex(s => s.jointReturn),30);
eq('Tick 15 returns only the phase',[data.walks[15].phase,data.walks[15].x,data.walks[15].macro],[0,1,224]);

const words = range(64);
eq('Six-bit index and step schedule',data.words,words.map(w => {
  const rho = weight(w);
  return [rho,rho+1,1/(rho+1),path(w,28)];
}));
eq('Exactly seven indices',[...new Set(data.words.map(w => w[1]))],[1,2,3,4,5,6,7]);
const lanes = [0,1,42,63].map(w => path(w,28));
eq('All four waveguides through tick 28',data.lanes,range(29).map(t => lanes.map((cells,i) =>
  [[0,1,42,63][i],[1,2,4,7][i],cells[t]])));
eq('Ladder endpoints',data.lanes[28].map(l => l[2]),[28,14,7,4]);
eq('Huygens advance relative to vacuum at all loads',data.fronts,words.map(w =>
  path(w,4).map((v,t) => [t,v,t-v])));
eq('Four ticks give a three-cell inward lag',data.fronts[42][4],[4,1,3]);

const a = path(1,31), b = path(31,31).map(x => x+8);
const touches = range(32).filter(t => a[t] === b[t]);
const boundary = touches.find(t => a[t] > a[t-1] && b[t] > b[t-1]);
eq('First shared cells precede the joint step',touches.filter(t => t <= boundary).map(t => [t,a[t]]),
  [[22,11],[23,11],[24,12]]);
const overlap = weight(1) + weight(31);
eq('Density adds at the joint boundary',data.meeting,
  {meetTime: boundary,meetX:a[boundary],meetDensity:overlap,dwell:overlap+1});
eq('Pursuit, exact meeting and every dwell tick',
  data.pursuit.map(s => [s.a.x,s.b.x,s.shared,s.boundary,s.elapsed,s.remaining,s.tauA,s.tauB]),range(32).map(t => {
    const k = Math.min(t,boundary), dx = b[k]-8;
    return [a[k],b[k],a[k] === b[k],t === boundary,t-k,7-(t-k),(k+a[k])*(k-a[k]),(k+dx)*(k-dx)];
  }));
const meet = data.pursuit[boundary];
eq('B crosses fewer cells but has larger flat endpoint interval',
  [meet.b.crossings,meet.a.crossings,meet.tauB,meet.tauA],[4,12,560,432]);
eq('Unpinning preserves the starting cell and resumes unit steps for all loads',data.free,words.map(w => {
  const stillPinned = path(w,16);
  return path(w,16,8).map((cell,t) => {
    const current = t >= 8 ? 0 : w, n = 1+weight(current);
    return [current,n,1/n,cell,stillPinned[t],Math.max(0,t-8),0];
  });
}));


const stillReadouts = [
  ['macro','900','Δτ² = 30² − 0² = 900'],
  ['positions','28 · 14 · 7 · 4','X = 28 · 14 · 7 · 4'],
  ['vacuum','4','ΔX = 4 − 1 = +3'],
  ['locations','12 / 12','X(A,B) = (12, 12)'],
  ['speed','1','u₆ = 0 · X = 10 · v = 1'],
];
async function projection(p,i,still) {
  const result = await p.evaluate(({i,still}) => {
    const scene = TRV.solids[0], marks = scene.marks();
    const find = key => marks.find(m => m.key === key);
    const anchor = find(['phase-0-0','lane2','front1','cell-0','ray'][i]);
    const collar = find('collar'), h = document.getElementById('stageHandle').getBoundingClientRect();
    const top = document.querySelector('.hud-tl').getBoundingClientRect();
    const bottom = document.querySelector('.hud-bl').getBoundingClientRect();
    const dx = collar.x - (h.left+h.right)/2, dy = collar.y - (h.top+h.bottom)/2;
    return {
      surface: scene.faces > 0 && scene.mode === 'webgl',
      handle: still ? h.width === 0 : h.width > 0 && Math.hypot(dx,dy) < 1.5 && h.top > top.bottom && h.bottom < bottom.top,
      anchor: !!anchor && !collar.hidden && Math.hypot(anchor.x-collar.x,anchor.y-collar.y) < 1,
      marks: marks.map(m => m.key),
    };
  },{i,still});
  check(ids[i]+' lit surface and projected marker'+(still ? ' in print' : ''),result.surface && result.handle &&
    result.anchor,JSON.stringify(result));
  if (i === 3) eq('Seven dwell rings',result.marks.filter(k => k.startsWith('wait')).length,7);
}

async function checkFrame(p,i,still) {
  const [key,value,formula] = stillReadouts[i];
  eq(ids[i]+' frame and transport',await p.evaluate(() => {
    const s = PURE_LIGHT_REFRACTION_DEBUG.state;
    return [s.card,s.playing,s.t,s.end,document.getElementById('lam').valueAsNumber,
      document.getElementById('dial').valueAsNumber,+document.getElementById('stageHandle').ariaValueNow];
  }),[ids[i],false,frames[i],ends[i],frames[i],frames[i],frames[i]]);
  eq(ids[i]+' readout',await p.locator('#'+key).textContent(),value);
  check(ids[i]+' formula on stage',(await p.locator('#stageResult').innerText()).includes(formula));
  await projection(p,i,still);
}
const handle = page.locator('#stageHandle');
for (const [i,key] of ids.entries()) {
  check(key+' click starts the clock',await playsAfter(page,
    () => page.click('[data-preset="'+key+'"]'), () => PURE_LIGHT_REFRACTION_DEBUG.state));
  await pause(page);
  await settle(page);
  await slide('#dial',frames[i]);
  await checkFrame(page,i,false);
  await english(page,key);
  await handle.press('End');
  await handle.press('ArrowLeft');
  await settle(page);
  eq(key+' handle drives both sliders',await page.locator('#lam,#dial').evaluateAll(inputs =>
    inputs.map(input => input.valueAsNumber)),[ends[i]-1,ends[i]-1]);
  await handle.press('Home');
  await settle(page);
  const rect = await handle.boundingBox();
  const cx = rect.x + rect.width/2, cy = rect.y + rect.height/2;
  await page.mouse.move(cx,cy);
  await page.mouse.down();
  await page.mouse.move(cx+60,cy+12,{ steps: 3 });
  await page.mouse.up();
  await settle(page);
  const moved = Number(await handle.getAttribute('aria-valuenow'));
  check(key+' drag pauses and scrubs', moved > 0 && await page.locator('#lam').inputValue() === String(moved) &&
    await page.locator('#play').getAttribute('aria-pressed') === 'false');

  if (i === 0) {
    for (const [k,interval,phase] of [[1,0,1],[2,4,2],[15,224,0],[30,900,0]]) {
      await page.click('#stops [data-tick="'+k+'"]');
      await settle(page);
      eq('Loop HUD at '+k,[await read('#micro'),await read('#macro'),await read('#phase')],
        ['1² − 1² = 0',String(interval),phase+' / 15']);
    }
    const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
    const home = await camera();
    await page.locator('#stage').press('a');
    await settle(page);
    check('The camera turns',(await camera()).yaw > home.yaw);
    await page.locator('#stage').press('r');
    await settle(page);
    eq('Reset view restores the preset camera',await camera(),home);
  } else if (i === 1) {
    const heads = () => page.evaluate(() => TRV.solids[0].marks().filter(m => /^lane\d$/.test(m.key)).map(m => [m.x,m.y]));
    await slide('#lam',0);
    const start = await heads();
    await slide('#lam',28);
    const end = await heads();
    const lengths = end.map(([x,y],j) => Math.hypot(x-start[j][0],y-start[j][1]));
    check('Projected guide lengths follow cell counts',lengths.length === 4 && lengths[0] > 100 &&
      lengths.every((d,j) => Math.abs(28*d/lengths[0] - lanes[j][28]) < .01),JSON.stringify(lengths));
    await slide('#density',0);
    eq('Clearing the tunable word matches the vacuum guide',await read('#positions'),'28 · 14 · 28 · 4');
    await page.click('#bits [data-bit="5"]');
    await settle(page);
    eq('A high bit alone still weighs one',[await page.locator('#density').inputValue(),await read('#positions')],
      ['32','28 · 14 · 14 · 4']);
  } else if (i === 2) {
    await slide('#lam',4);
    await slide('#incident',30);
    eq('Incidence changes the offset independently of the delay',[await read('#tilt'),await read('#difference')],
      ['+3 cells',(3+5/Math.sqrt(3)).toFixed(2)]);
    await slide('#density',0);
    eq('Equal media remove the propagation lag',[await read('#tilt'),await read('#difference')],
      ['0 cells',(5/Math.sqrt(3)).toFixed(2)]);
  } else if (i === 3) {
    for (const t of [21,22,23,24,30,31]) {
      await slide('#lam',t);
      const k = Math.min(t,boundary);
      eq('Displayed reunion cells at '+t,await read('#locations'),a[k]+' / '+b[k]);
      if (t === 22 || t === 23) check('Shared only at '+t,(await read('#stageResult')).includes('Shared cell'));
      if (t === 24) eq('Boundary timing, intervals and dwell',
        [await read('#boundary'),await read('#intervals'),await read('#crossings'),await read('#overlap')],
        ['0 + 24/2 = 8 + 24/6 = 12','432 / 560','12 / 4','ρ = 1 + 5 = 6 · n = 7']);
      if (t > 24) check('Dwell elapsed at '+t,(await read('#stageResult')).includes((t-24)+'/7'));
    }
  } else {
    for (const t of [7,8,9,16]) {
      await slide('#lam',t);
      eq('Release reads through tick '+t,[await read('#load'),await read('#speed'),await read('#unbound'),await read('#bound')],
        [t < 8 ? '42' : '0', t < 8 ? '1/4' : '1',String(path(42,16,8)[t]),String(path(42,16)[t])]);
    }
    eq('The released leg remains null',await read('#rayInterval'),'8² − 8² = 0');
  }
  for (const lang of ['zh','en']) {
    const still = await openStill(T,book,id,key,lang);
    await settle(still);
    await checkFrame(still,i,true);
    if (lang === 'en') await english(still,key+' print');
    await still.context().close();
  }
}

const narrow = await T.open(book,id,'?lang=en&embed=1&preset='+ids[0],{viewport:{width:334,height:500}});
await settle(narrow);
for (const [i,key] of ids.entries()) {
  if (i) await narrow.click('[data-tour="next"]');
  await pause(narrow);
  await settle(narrow);
  await narrow.locator('#lam').fill(String(frames[i]));
  await settle(narrow);
  await checkFrame(narrow,i,false);
  await english(narrow,key+' embed');
  eq(key+' no horizontal overflow',await overflowX(narrow),0);
  check(key+' narrow cited figure fits and hides the lab controls',await narrow.evaluate(() => {
    const rect = s => document.querySelector(s).getBoundingClientRect();
    const stage = rect('#stage'), tour = rect('#tour'), rail = rect('footer.rail');
    return stage.top >= 0 && stage.bottom <= tour.top && tour.bottom <= rail.top && rail.bottom <= innerHeight &&
      ['#rail','.side','.strip'].every(s => !rect(s).width);
  }));
}
await narrow.context().close();
check('No browser errors',!T.errors.length,T.errors.join('\n'));
await T.finish();
