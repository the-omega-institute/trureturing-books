import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, inkShare, openStill, playsAfter, session, settle, solidPixels, stageFirstChecks,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'klein-moving-attractor-rolling-credit-sandbox';
const code = 'OMEGA//KLEIN-ATTRACTOR-CREDIT';
const titles = ['克莱因移动灭点巨引源与展期信用环', 'Klein Moving-Horizon Attractor & Rolling Credit Ring'];
const anchor = 'klein-attractor-credit-full-lab';
const chapter = '§39.26', ledger = 'A233';
const problem = '#prob-ch39-klein-cosmological-topology-and-multi-observer-credit-clearing';
const cards = [
  ['sphere-south-pole-deadlock-vs-klein-moving-horizon',6,6,'0',
    '球面下坡 0 / 6 · Klein 下坡 6 / 6 · d = 6','Sphere downhill 0 / 6 · Klein downhill 6 / 6 · d = 6'],
  ['klein-zero-loan-exclusion-8-static-vs-8-active',3,3,null,
    '零借款固定 0 / 8 · 固定核通量 3 / 3 (8 / 8)','Zero-loan fixed 0 / 8 · Fixed-core flux 3 / 3 (8 / 8)'],
  ['individual-shell-settlement-vs-stutter-sleep',5,8,'3',
    '壳 3 · w = 0 · E₄₂ = 3 · W₂₄ ⊕ W₂₄ = 0','Shell 3 · w = 0 · E₄₂ = 3 · W₂₄ ⊕ W₂₄ = 0'],
  ['four-shell-rolling-refinancing-relay-ring',5,8,'0',
    '展期轨道 · ΣE = 10 · ΣΦ = 4 · 非零壳 3 / 4','Rolling orbit · ΣE = 10 · ΣΦ = 4 · Nonzero slots 3 / 4'],
  ['forced-all-zero-klein-throat-reignition',9,9,null,
    '第 9 拍 · 球面 0 · Klein 16515072 · ΣE = 12','Tick 9 · Sphere 0 · Klein 16515072 · ΣE = 12'],
];
const T = await session();
const { page, check } = T;
function eq(label,actual,expected) {
  check(label,isDeepStrictEqual(actual,expected),JSON.stringify({actual,expected}).slice(0,620));
}
await stageFirstChecks(T,book,id,{ solid:true });
await T.goto(book,id,'?lang=en');
await settle(page);

const range = n => Array.from({length:n},(_,i) => i);
const words = range(64);
const binary = n => [...n.toString(2).padStart(6,'0')].map(Number);
const distance = (a,b) => binary(a).filter((bit,i) => bit !== binary(b)[i]).length;
const energy = w => distance(w,42);
const flux = w => w.toString(4).replace(/[03]/g,'').length;
const flip = w => parseInt([...w.toString(4).padStart(3,'0')].map(d => '3120'[d]).join(''),4);
const neighbors = w => range(6).map(i => w+(1-2*binary(w)[5-i])*2**i);
const antipode = w => 63-w;
const focus = w => parseInt(binary(w).map((b,i) => i%2 ? b : 1-b).join(''),2);
const statics = words.filter(w => flux(w) === 0), fixed = words.filter(w => w === flip(w));
const histogram = range(4).map(i => words.filter(w => flux(w) === i).length);
const pack = ws => ws.reduceRight((n,w) => n*64+w,0);
const total = ws => ({
  potential:ws.map(energy).reduce((a,b) => a+b,0),
  loan:ws.map(flux).reduce((a,b) => a+b,0),
});
function orbit(seed) {
  const result = [seed];
  for (let i = 0; i < 9; i++) {
    const [head,...tail] = result.at(-1);
    result.push(tail.concat(flip(head)));
  }
  return result;
}
const rolling = orbit([0,1,2,43]), stair = orbit([42,41,37,21]), zero = orbit([0,0,0,0]);
const orbits = [rolling,stair,zero];
const period = xs => xs.findIndex((w,i) => i > 0 && pack(w) === pack(xs[0]));
const sphere = range(7).map(i => parseInt('1'.repeat(i).padStart(6,'0'),2));
const sphereDown = sphere.map(w => neighbors(w).filter(nb => distance(nb,63) < distance(w,63)).length);
const actual = await page.evaluate(() => {
  const d = window.KLEIN_ATTRACTOR_CREDIT_DEBUG, words = Array.from({length:64},(_,i) => i);
  const orbits = [d.rollingOrbit,d.stairOrbit,d.zeroOrbit];
  return {
    chart:words.map(w => {
      const target = d.antipode(w), focus = d.focus(w);
      return [target,focus,d.distance(w,target),d.distance(w,focus),d.downhill(w,target),
        d.neighbors(w).map(nb => [nb,d.distance(nb,target),d.antipode(nb),d.distance(nb,d.antipode(nb))])];
    }),
    sphere:Array.from({length:7},(_,t) => [d.sphereAt(t),d.downhill(d.sphereAt(t),63)]),
    coverage:d.horizonCount,words:words.map(w => [d.flip(w),d.flip(d.flip(w)),d.flux(w),d.flux(d.flip(w))]),
    bins:d.histogram,statics:d.statics,fixed:d.fixed,isometries:d.fluxIsometries,
    seeds:orbits.map(({seed}) => d.pack(seed)),
    periods:orbits.map(o => o.period),
    trajectories:orbits.map(({seed}) => {
      const trajectory = [];
      for (let t = 0, state = seed; t <= 9; t++, state = d.shift(state)) {
        trajectory.push([state,d.pack(state),d.wordTotals(state)]);
      }
      return trajectory;
    }),
    lived:words.map(w => words.map(v => d.lived(w,v))),
  };
});
const chart = words.map(w => [antipode(w),focus(w),distance(w,antipode(w)),distance(w,focus(w)),6,
  neighbors(w).map(nb => [nb,distance(nb,antipode(w)),antipode(nb),distance(nb,antipode(nb))])]);
eq('Each observer, all six neighbors, moving targets and focus',actual.chart,chart);
eq('Distances before and after shifting the horizon',chart.flatMap((entry,w) => entry[5].map(([,d,target,newDistance]) =>
  [entry[2],entry[3],d,target !== antipode(w),newDistance])),Array(64*6).fill([6,3,5,true,6]));
eq('Every word serves once as antipode',actual.coverage,new Set(words.map(antipode)).size);
eq('Sphere loses each available descent on the way to 63',actual.sphere,sphere.map((w,i) => [w,sphereDown[i]]));
eq('Sphere starts with six choices and ends with none',[sphereDown[0],sphereDown.at(-1),distance(0,63),distance(1,63)],[6,0,6,5]);
eq('Throat exchanges the two poles',[actual.words[0][0],actual.words[63][0]],[63,0]);
eq('Every two-bit-pair transformation and flux',actual.words,words.map(w => [flip(w),w,flux(w),flux(w)]));
eq('Loan histogram and isometry count',[actual.bins,actual.isometries],[histogram,64]);
eq('Exact census and zero-loan states',[histogram,actual.statics],[[8,24,24,8],[0,3,12,15,48,51,60,63]]);
eq('No static zero-loan survivor',statics.filter(w => flip(w) === w),[]);
eq('Exactly eight fixed cores, with three unequal pairs each',actual.fixed.map(w => [w,flux(w)]),
  [21,22,25,26,37,38,41,42].map(w => [w,3]));
eq('All fixed cores match independent enumeration',actual.fixed,fixed);
eq('Packed seeds',actual.seeds,[11280448,5659242,0]);
eq('Minimal periods',actual.periods,orbits.map(period));
eq('Numerical periods',orbits.map(period),[8,4,8]);
eq('Every shell word, packing, energy and loan through tick 9',actual.trajectories,orbits.map(xs => xs.map(ws =>
  [ws,pack(ws),total(ws)])));
eq('Each entry cancels its matching global copy',orbits.flatMap(xs => xs.map(ws => pack(ws)^pack(ws))),Array(30).fill(0));
eq('Separate rolling word-zero and stair potential-zero settlements',
  [range(4).map(i => range(9).filter(t => rolling[t][i] === 0)),
    range(4).map(i => range(8).filter(t => energy(stair[t][i]) === 0))],
  [[[0,8],[7],[6],[5]],[[0,4],[3,7],[2,6],[1,5]]]);
eq('All adjacent word pairs count only changes',actual.lived,words.map(w => words.map(v => new Set([w,v]).size-1)));
eq('Zero stasis and a genuine change',[actual.lived[0][0],actual.lived[0][42]],[0,1]);
eq('Positive rolling and stair totals at every tick',[rolling.map(total),stair.map(total)],
  [Array(10).fill({potential:10,loan:4}),Array(10).fill({potential:12,loan:12})]);
eq('Each relay orbit is nonzero at every tick of an eight-tick window',
  [rolling,stair].map(xs => xs.slice(0,8).map(ws => pack(ws) > 0)),[Array(8).fill(true),Array(8).fill(true)]);
eq('The all-zero sweep, return and second reignition',zero,[
  [0,0,0,0],[0,0,0,63],[0,0,63,63],[0,63,63,63],[63,63,63,63],
  [63,63,63,0],[63,63,0,0],[63,0,0,0],[0,0,0,0],[0,0,0,63],
]);
eq('All-zero energy stays twelve, with seven nonzero words per period and first step 0xFC0000',
  [zero.map(s => total(s).potential),zero.slice(0,8).filter(s => pack(s)).length,pack(zero[1])],
  [Array(10).fill(12),7,0xFC0000]);

await choose(0);
eq('All observer values selectable',await page.locator('#controlChoice option').count(),64);
for (const seed of [0,21,42,63]) {
  await page.selectOption('#controlChoice',String(seed));
  for (const t of [0,1,6]) {
    await seek(t);
    const w = seed ^ sphere[t];
    eq('Observer '+seed+' at tick '+t,await detail('Observer / antipode'),w+' / '+antipode(w));
    eq('Throat focus for '+w,await detail('Throat focus / distance'),focus(w)+' / 3');
  }
}
await choose(1);
for (const [t,words] of histogram.entries()) {
  await seek(t);
  eq('Flux bin '+t,await detail('Words at selected flux'),String(words));
}
await choose(2);
const choiceOrder = [3,0,1,2,4,5,6,7];
const seed = [0,'初态','Seed'], back = [8,'回返','Return'];
const settleAt = t => [t,'结清','Settlement'];
const zeroAt = t => [t,'零势','Zero potential'];
const comparisonStops = [
  [settleAt(0),[4,'零通量对跖点','Zero-flux antipode'],[8,'结清回返','Settlement return']],
  [seed,settleAt(7),back], [seed,settleAt(6),back], [seed,settleAt(5),back],
  [zeroAt(0),zeroAt(4),zeroAt(8)], [seed,zeroAt(3),zeroAt(7)],
  [seed,zeroAt(2),zeroAt(6)], [seed,zeroAt(1),zeroAt(5)],
];
const stops = page.locator('#stops button');
eq('The comparison offers all eight trackers in display order',
  await page.locator('#controlChoice option').evaluateAll(options => options.map(option => Number(option.value))),choiceOrder);
for (const [lang,labelIndex,potentialLabel,wordLabel,entryLabel] of [
  ['zh',1,'势能量尺','当前壳字 / 势能','全局复制账'],
  ['en',2,'Potential gauge','Shell word / potential','Global double entry'],
]) {
  await page.locator('[data-lang-set="'+lang+'"]').click();
  for (const choice of choiceOrder) {
    const slot = choice % 4, track = choice < 4 ? rolling : stair;
    const label = lang+' comparison for choice '+choice;
    await seek(5);
    await page.selectOption('#controlChoice',String(choice));
    eq(label+' labels each stop and preserves the selected tick',await stops.evaluateAll(buttons =>
      buttons.map(b => [Number(b.dataset.tick),b.textContent,b.getAttribute('aria-pressed')])),
    comparisonStops[choice].map(stop => [stop[0],stop[labelIndex],String(stop[0] === 5)]));
    eq(label+' names the magenta gauge',await page.locator('#legend .magenta').locator('..').innerText(),potentialLabel);

    for (const [t,shells] of track.slice(0,9).entries()) {
      await seek(t);
      const w = shells[slot], packed = pack(shells);
      eq(label+' live readings at tick '+t,[await detail(wordLabel),await detail(entryLabel)],
        [w+' / '+energy(w),packed+' ⊕ '+packed+' = 0']);
    }
    for (const [index,stop] of comparisonStops[choice].entries()) {
      const [t,,en] = stop;
      await stops.nth(index).click();
      eq(label+' activates '+en+' at tick '+t,
        [await page.locator('#dial').inputValue(),await stops.nth(index).getAttribute('aria-pressed')],[String(t),'true']);
      const [w,E] = (await detail(wordLabel)).split(' / ').map(Number);
      if (en === 'Zero-flux antipode') eq(label+' reaches the zero-flux antipode',[w,flux(w)],[63,0]);
      if (en.startsWith('Settlement')) eq(label+' reaches word zero',w,0);
      if (en === 'Zero potential') eq(label+' reaches zero potential',[w,E],[42,0]);
    }
  }
  // Relocalize the non-default selection without resetting the tracker or its active chip.
  const otherLang = lang === 'zh' ? 'en' : 'zh';
  await page.locator('[data-lang-set="'+otherLang+'"]').click();
  eq(otherLang+' localization preserves the tracker and active stop',[
    await page.locator('#controlChoice').inputValue(),await page.locator('#stops [aria-pressed="true"]').innerText(),
  ],['7',zeroAt(5)[otherLang === 'zh' ? 1 : 2]]);
}
await page.locator('[data-lang-set="en"]').click();
await choose(3);
for (const [i,track] of [rolling,stair].entries()) {
  await page.selectOption('#controlChoice',String(i));
  for (const [t,ws] of track.slice(0,9).entries()) {
    await seek(t);
    const {potential,loan} = total(ws);
    eq('Relay ledger '+i+', tick '+t,await detail('Potential / loan flux'),potential+' / '+loan);
    eq('Relay words '+i+', tick '+t,await detail('Shell words'),'('+ws.join(', ')+')');
    const geometry = await page.evaluate(() => {
      const scene = TRV.solids[0];
      const {tube,arrow} = scene;
      const paths = [], arrows = [];
      scene.tube = (key,points,options) => {
        if (key.startsWith('relay-path-')) paths.push({key,points,color:options.color});
        return tube(key,points,options);
      };
      scene.arrow = (tail,tip,options) => {
        arrows.push({tail,tip,color:options.color});
        return arrow(tail,tip,options);
      };
      try {
        scene.refresh();
        TRV.kit.flush();
      } finally {
        Object.assign(scene,{tube,arrow});
      }
      const marks = scene.marks();
      const centers = Array.from({length:4},(_,slot) => {
        const bits = marks.filter(mark => mark.key.startsWith('relay-slot-'+slot+'-bit-'));
        return [0,1,2].map(axis => bits.reduce((sum,mark) => sum+mark.p[axis],0)/bits.length);
      });
      const nearest = point => centers.map(center => Math.hypot(...center.map((v,d) => v-point[d])))
        .reduce((best,distance,slot,distances) => distance < distances[best] ? slot : best,0);
      return {
        arrows:arrows.length,
        routes:paths.map(({key,points,color},j) => {
          const {tail,tip,color:arrowColor} = arrows[j] || {};
          const index = point => points.findIndex(p => point && p.every((v,d) => v === point[d]));
          return [key,nearest(points[0]),nearest(points.at(-1)),index(tail) >= 0 && index(tip) > index(tail),
            color === TRV.palette.cyan && arrowColor === color ? 'active' :
              color === TRV.palette.dim && arrowColor === color ? 'settled' : 'wrong color'];
        }),
      };
    });
    const destinations = [3,0,1,2];
    eq('Relay '+i+', tick '+t+' follows the next-tick transfer',geometry,{
      arrows:4,
      routes:ws.map((w,slot) => ['relay-path-'+slot,slot,destinations[slot],true,w ? 'active' : 'settled']),
    });
  }
}
await choose(4);
for (const [t,ws] of zero.entries()) {
  await seek(t);
  eq('Spherical stasis and Klein sequence at tick '+t,await result(page),
    'Tick '+t+' · Sphere 0 · Klein '+pack(ws)+' · ΣE = 12');
}
await page.locator('#stops [data-tick="8"]').click();
eq('Return control lands on transient zero',await detail('Packed word'),'0 · 0x0');
await page.locator('#stops [data-tick="9"]').click();
eq('Reignite control advances to 0xFC0000',await detail('Packed word'),'16515072 · 0xFC0000');
await choose(2);
eq('Re-entering the settlement card restores the default tracker',await page.locator('#controlChoice').inputValue(),'3');

const tuple = xs => '('+xs.join(', ')+')';
const orbitLabel = (i,lang) => (lang === 'zh' ? ['展期轨道','阶梯轨道'] : ['Rolling orbit','Stair orbit'])[i];
const readoutCases = [
  [words,(seed,t) => {
    const observer = seed ^ sphere[t], neighbor = neighbors(observer)[t % 6];
    return [
      sphereDown[t]+' / 6 · 6 / 6',observer+' / '+antipode(observer),focus(observer)+' / 3',
      distance(neighbor,antipode(observer))+' / 6','64 / 64','63 ↔ 0',
    ];
  }],
  [[null],(_,t) => [tuple(histogram),histogram[t],'64 / 64',tuple(statics),tuple(fixed)]],
  [choiceOrder,(choice,t,lang) => {
    const i = Math.floor(choice/4), slot = choice%4, track = orbits[i], shells = track[t];
    const w = shells[slot], packed = pack(shells), prev = track[Math.max(0,t-1)][slot];
    return [
      w+' / '+energy(w),orbitLabel(i,lang)+' · '+period(track),packed+' ⊕ '+packed+' = 0',Number(w !== prev),'0 / 1',
    ];
  }],
  [[0,1],(i,t) => {
    const shells = orbits[i][t], {potential,loan} = total(shells);
    return [potential+' / '+loan,tuple(shells),period(orbits[i]),'8 / 8',tuple(shells.map(flux))];
  }],
  [[null],(_,t) => {
    const shells = zero[t], packed = pack(shells);
    return [tuple(shells),packed+' · 0x'+packed.toString(16).toUpperCase(),'7 / 8',tuple(zero[0]),'8 / 8 · 8 / 8'];
  }],
];

for (const lang of ['zh','en']) {
  await page.locator('[data-lang-set="'+lang+'"]').click();
  for (const [i,[choices,expectedRows]] of readoutCases.entries()) {
    const [preset,,end] = cards[i];
    // Drive the shipped input handlers in one pass, without waiting for 3D repaints.
    const samples = await page.evaluate(({preset,end}) => {
      const $ = id => document.getElementById(id);
      document.querySelector('#presets [data-preset="'+preset+'"]').click();
      const select = $('controlChoice'), dial = $('dial');
      const options = select.disabled ? [null] : [...select.options].map(o => Number(o.value));
      return options.flatMap(choice => {
        if (choice !== null) {
          select.value = choice;
          select.dispatchEvent(new Event('change',{bubbles:true}));
        }
        return Array.from({length:end+1},(_,t) => {
          dial.value = t;
          dial.dispatchEvent(new Event('input',{bubbles:true}));
          $('infoBtn').click();
          const drawerResult = $('drawer').querySelector('.drawer-evidence .num .counts')?.textContent;
          $('closeInfo').click();
          return {
            choice,t,rows:[...$('readouts').querySelectorAll('dd')].map(el => el.textContent),
            notesAgree:$('presetNote').textContent === document.querySelector('#tour .tour-note').textContent,
            drawerAgrees:drawerResult === $('stageResult').textContent,
            pressed:[...$('stops').querySelectorAll('button')].every(b =>
              b.getAttribute('aria-pressed') === String(Number(b.dataset.tick) === t)),
          };
        });
      });
    },{preset,end});
    const label = lang+' '+preset;
    eq(label+' covers every shipped choice and tick',samples.map(({choice,t}) => [choice,t]),
      choices.flatMap(choice => range(end+1).map(t => [choice,t])));
    const mismatch = samples.find(({choice,t,rows,notesAgree,drawerAgrees,pressed}) =>
      !isDeepStrictEqual(rows,expectedRows(choice,t,lang).map(String)) || !notesAgree || !drawerAgrees || !pressed);
    check(label+' agrees across all '+samples.length+' live readout, chip, note and drawer states',
      !mismatch,mismatch && JSON.stringify({...mismatch,expectedRows:expectedRows(mismatch.choice,mismatch.t,lang)}));
  }
}

async function detail(label) {
  return page.locator('#readouts > div').filter({has:page.getByText(label,{exact:true})}).locator('dd').innerText();
}

function result(p) { return p.locator('#stageResult').innerText(); }
async function checkHorizonMarkers(p,label) {
  const observer = sphere[6], adjacent = neighbors(observer);
  const words = [observer,focus(observer),antipode(observer),...adjacent];
  const keys = ['spherical-observer','collar',...words.map(w => 'chart-'+w)];
  const visibility = await p.evaluate(keys => {
    const marks = TRV.solids[0].marks();
    const stage = document.getElementById('stage'), bounds = stage.getBoundingClientRect();
    const top = bounds.top + parseFloat(stage.style.getPropertyValue('--scene-top'));
    const bottom = bounds.bottom - parseFloat(stage.style.getPropertyValue('--scene-bottom'));
    return keys.map(key => {
      const m = marks.find(mark => mark.key === key);
      return [key,Boolean(m && !m.hidden && m.x > bounds.left && m.x < bounds.right && m.y > top && m.y < bottom)];
    });
  },keys);
  eq(label+' keeps the two observers, focus, moving antipode and six neighbors visible',visibility,keys.map(key => [key,true]));
}
async function seek(t) { await page.locator('#dial').fill(String(t)); }
async function choose(i) {
  const [slug,frame,end,choice] = cards[i];
  const button = page.locator('[data-preset="' + slug + '"]');
  check(slug+' advances the clock on selection',await playsAfter(page,() => button.click(),() => window.KLEIN_ATTRACTOR_CREDIT_DEBUG.state));
  await page.locator('#play').evaluate(b => {
    if (b.getAttribute('aria-pressed') === 'true') b.click();
  });
  eq(slug+' declares its deterministic frame and timeline',[
    await button.getAttribute('data-still'),await page.locator('#lam').getAttribute('max'),
  ],[String(frame),String(end)]);
  const handle = page.locator('#stageHandle');
  await handle.press('End');
  await handle.press('ArrowLeft');
  eq(slug+' synchronizes the projected handle and sliders',[
    await handle.getAttribute('aria-valuenow'),await page.locator('#dial').inputValue(),await page.locator('#lam').inputValue(),
  ],Array(3).fill(String(end-1)));
  await seek(frame);
  await settle(page);
  const control = await page.locator('#control').evaluate(el => {
    const select = el.querySelector('select');
    return [el.hidden,select.disabled,select.options.length,select.value,
      el.querySelector('#controlLabel').textContent.trim(),el.querySelector('#controlNote').textContent.trim()];
  });
  if (choice === null) eq(slug+' hides and clears all card-specific control content',control,[true,true,0,'','','']);
  else check(slug+' shows only its current card-specific control',!control[0] && !control[1] &&
    control[2] > 1 && control[3] === choice && control[4] && control[5],JSON.stringify(control));
  const stats = await solidPixels(page);
  check(slug+' draws a shaded solid',stats?.share > .025 && stats.spread > .04,JSON.stringify(stats));
  check(slug+' projects the active collar onto the DOM handle',await handle.evaluate(el => {
    const m = TRV.solids[0].marks().find(mark => mark.key === 'collar' && mark.kind === 'ring');
    const r = el.getBoundingClientRect();
    return m && !m.hidden && Math.hypot(m.x-r.left-r.width/2,m.y-r.top-r.height/2) < 2;
  }));
  check(slug+' draws the timeline strip',await inkShare(page,'#trend') > 0);
  eq(slug+' presents exact English still text in the live lab',await result(page),cards[i][5]);
  eq(slug+' has no Chinese in the English lab',await cjkLeftovers(page),[]);
}

const screen = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json',import.meta.url))).screen;
eq('All screen tokens and their existing aliases match the shared theme',await page.evaluate(screen => {
  const differences = [];
  for (const selector of [':root','#app','#stage','#drawer']) {
    const style = getComputedStyle(document.querySelector(selector));
    for (const [token,value] of Object.entries(screen)) {
      const alias = token === 'stage' ? '--stage-bg' : '--'+token;
      for (const name of ['--tr-'+token,alias]) {
        const observed = style.getPropertyValue(name).trim();
        if ((name !== alias || observed) && observed !== value) differences.push([selector,name,observed]);
      }
    }
  }
  return differences;
},screen),[]);
check('Unified shell order, stage overlays and separate strip',await page.evaluate(() => {
  const matches = (selector,order) => {
    const els = [...document.querySelector(selector).children];
    return els.length === order.length && order.every((name,i) => els[i].matches(name));
  };
  return matches('.app.lab#app',['header.top','aside.col.deck#rail','main.center','aside.col.side','footer.rail']) &&
    matches('main.center',['#stage','#tour','.strip']) &&
    ['canvas','#stageHandle','.scan','.vig','.bracket.tl','.bracket.tr','.bracket.bl','.bracket.br','.hud-tl','.hud-bl','.hud-tr#stops']
      .every(selector => document.querySelector('#stage > '+selector)) &&
    document.querySelector('#drawer').parentElement === document.body &&
    document.querySelector('.side dl.ro#readouts');
}));
eq('Full-lab anchor, brand, chapter, appendix and English title',await page.evaluate(() => [
  document.body.id,document.querySelector('.logo').dataset.text,
  ...Array.from(document.querySelectorAll('.status .pill'),el => el.textContent),document.title,
]),[anchor,code,chapter,ledger,code+' · '+titles[1]]);
eq('Five registered presets in deck order',await page.locator('#presets [data-preset]').evaluateAll(buttons =>
  buttons.map(b => b.dataset.preset)),cards.map(([key]) => key));
eq('Desktop deck has two columns',await page.locator('#presets').evaluate(el =>
  new Set(Array.from(el.children,b => b.offsetLeft)).size),2);
check('At 1440 × 900 the theory button is above the readouts in DOM and layout',await page.locator('#evidence').evaluate(rail => {
  const button = rail.querySelector('#infoBtn'), readouts = rail.querySelector('dl.ro');
  return innerWidth === 1440 && innerHeight === 900 && rail.firstElementChild === button &&
    Boolean(button.compareDocumentPosition(readouts) & Node.DOCUMENT_POSITION_FOLLOWING) &&
    button.getBoundingClientRect().y < readouts.getBoundingClientRect().y;
}));
eq('Four visibly rendered evidence badges cite the exact problem',await page.locator('#evidence .lean:visible').evaluateAll(els =>
  els.filter(el => el.checkVisibility({ opacityProperty:true,visibilityProperty:true })).map(el =>
    [el.querySelector('.ok').textContent,el.querySelector('a').getAttribute('href')])),
  ['NUM','MODEL','ARGUED','OPEN'].map(badge => [badge,problem]));
eq('No formal claim and exactly one theory button',[
  await page.locator('[data-lean-gid]').count(),
  await page.locator('#evidence button').evaluateAll(els => els.map(el => el.id)),
],[0,['infoBtn']]);

await seek(0);
await settle(page);
const collar = await page.locator('#stageHandle').boundingBox(), mx = collar.x+collar.width/2, my = collar.y+collar.height/2;
await page.mouse.move(mx,my);
await page.mouse.down();
await page.mouse.move(mx+68,my);
await page.mouse.up();
const dragged = await page.locator('#dial').inputValue();
check('Dragging the stage ring changes both sliders',Number(dragged) > 0 &&
  dragged === await page.locator('#lam').inputValue());

for (const [li,lang] of ['zh','en'].entries()) {
  await page.locator('[data-lang-set="'+lang+'"]').click();
  eq(lang+' title',await page.title(),code+' · '+titles[li]);
  await page.locator('#infoBtn').click();
  const modal = page.locator('#drawer > .sheet');
  check(lang+' modal is centered, focused and isolated',await modal.evaluate(el => {
    const r = el.getBoundingClientRect(), app = document.getElementById('app');
    return el.getAttribute('aria-modal') === 'true' && Math.abs(r.left+r.right-innerWidth) < 8 &&
      Math.abs(r.top+r.bottom-innerHeight) < 8 && app.inert && app.getAttribute('aria-hidden') === 'true' &&
      document.activeElement === el.querySelector('#closeInfo');
  }));
  check(lang+' disclaimer', (await modal.innerText()).includes(lang === 'zh' ? '这幅图不是证明' : 'This figure is not a proof'));
  eq(lang+' modal has no duplicate IDs',await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    return ids.length-new Set(ids).size;
  }),0);
  if (lang === 'en') {
    eq('English drawer has no Chinese',await cjkLeftovers(page),[]);
    eq('English labels, tooltips and data attributes contain no Chinese',await page.evaluate(() =>
      [...document.querySelectorAll('*')].flatMap(el => [...el.attributes].filter(a =>
        (a.name === 'title' || a.name === 'aria-label' || /^data-(en|.*-en)$/.test(a.name)) &&
        /\p{Script=Han}/u.test(a.value)).map(a => a.value))),[]);
  }
  await page.keyboard.press('Shift+Tab');
  check(lang+' reverse Tab wraps to the last visible link',await modal.locator('a:visible').last().evaluate(el => el === document.activeElement));
  await page.keyboard.press('Tab');
  check(lang+' forward Tab wraps to Close',await modal.locator('#closeInfo').evaluate(el => el === document.activeElement));
  await page.keyboard.press('Escape');
  check(lang+' Escape restores interaction and focus',await page.evaluate(() =>
    drawer.hidden && !app.inert && !app.hasAttribute('aria-hidden') && document.activeElement === infoBtn));
  for (const [key,frame,end,choice,zh,en] of cards) {
    const still = await openStill(T,book,id,key,lang);
    await still.emulateMedia({media:'print'});
    await settle(still);
    const label = lang+' print '+key;
    eq(label+' keeps its exact frame and seed',await still.evaluate(() => {
      const {card,frame,playing,choice} = window.KLEIN_ATTRACTOR_CREDIT_DEBUG.state;
      return [card,frame,playing,choice == null ? null : String(choice)];
    }),[key,frame,false,choice]);
    check(label+' shows the result, hides the controls and fills the sheet',await still.evaluate(() => {
      const r = document.getElementById('stage').getBoundingClientRect();
      return document.getElementById('stageResult').checkVisibility() && !document.getElementById('stageHandle').checkVisibility() &&
        Math.abs(r.width-innerWidth) < 1 && Math.abs(r.height-innerHeight) < 1;
    }));
    eq(label+' exact result',await result(still),lang === 'zh' ? zh : en);
    if (key === cards[0][0]) {
      await checkHorizonMarkers(still,label);
      const embed = await T.open(book,id,'?embed=1&lang='+lang+'&preset='+key,{
        viewport:{width:740,height:500},locale:lang === 'zh' ? 'zh-CN' : lang,reducedMotion:'reduce',
      });
      await embed.locator('#stops [data-tick="'+frame+'"]').click();
      await settle(embed);
      eq(lang+' horizon embed exact result',await result(embed),lang === 'zh' ? zh : en);
      await checkHorizonMarkers(embed,lang+' horizon embed');
      await embed.context().close();
    }
    if (key === cards[2][0]) {
      const active = still.locator('#legend > span').first();
      eq(label+' labels the cyan swatch as active shells',await active.innerText(),lang === 'zh' ? '活跃壳' : 'Active shells');
      check(label+' uses the cyan swatch',await active.locator('.sw.cyan').isVisible());
    }
    if (lang === 'en') eq(label+' has no Chinese',await cjkLeftovers(still),[]);
    await still.context().close();
  }
}
eq('No browser errors across all viewports and stills',T.errors,[]);
await T.finish();
