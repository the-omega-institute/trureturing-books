import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, inkShare, openStill, playsAfter, session, settle, solidPixels, stageFirstChecks,
} from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'closed-4096-shepard-descent-no-perpetual-motion-sandbox';
const code = 'OMEGA//NO-PERPETUAL-4096';
const titles = ['闭合 4096 谢泼德瀑布与反永动机账本', 'Closed-4096 Shepard Cascade & No-Perpetual-Motion Ledger'];
const anchor = 'no-perpetual-4096-full-lab';
const chapter = '§39.25', ledger = 'A232';
const problem = '#prob-ch39-closed-4096-macroscopic-poincare-horizon-and-floquet-load';
const cards = [
  ['closed-4096-bijection-zero-loop-sum',4,4,'27',
    '闭环 · −1, −1, −1, +3 · ΣΔV = 0','Closed loop · −1, −1, −1, +3 · ΣΔV = 0'],
  ['sys64-bath64-six-tick-descent-and-backflow',6,12,'21',
    '第 6 拍 · h = 2751 · E₄₂ = 0 · S = 6','Tick 6 · h = 2751 · E₄₂ = 0 · S = 6'],
  ['klein-4shell-shepard-cascade-constant-12',4,8,null,
    '第 4 拍 · E = (6, 4, 2, 0) · ΣE = 12','Tick 4 · E = (6, 4, 2, 0) · ΣE = 12'],
  ['szilard-bennett-zoom-erasure-zero-net-work',2,2,'21',
    '缩放账 · 余额 = 0 · +6 −6 = 0','Zoom ledger · Balance = 0 · +6 −6 = 0'],
  ['punctured-arc-1153-persistent-current-vs-load',8,12,'1',
    '环流 1 · 负载 6 / 6 · 下一拍取功 0','Circulation 1 · Load 6 / 6 · Next-tick work 0'],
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
const words = range(64), states = range(4096);
const binary = (n,bits = 6) => n.toString(2).padStart(bits,'0');
const weight = n => binary(n).replaceAll('0','').length;
const E = n => [...binary(n)].filter((b,i) => b !== '101010'[i]).length;
const flip = n => parseInt([...n.toString(4).padStart(3,'0')].map(d => '3120'[d]).join(''),4);
const pack = ws => ws.reduceRight((n,w) => n*64+w,0);
const orbit = (seed,step,n) => {
  const xs = [seed];
  for (let i = 0; i < n; i++) xs.push(step(xs.at(-1)));
  return xs;
};
const potentials = range(256).map(w => [...w.toString(4).padStart(4,'0')].reverse().map(Number));
const deltas = vs => vs.slice(1).concat(vs[0]).map((v,i) => v-vs[i]);
const loopCounts = { zero:0,strict:0,count:potentials.length };
for (const vs of potentials) {
  const ds = deltas(vs);
  loopCounts.zero += Number(ds.reduce((a,b) => a+b) === 0);
  loopCounts.strict += Number(ds.every(d => d < 0));
}
function rotate(h,inverse = false) {
  const a = Math.floor(h/64), b = h%64;
  const bits = binary(b) + binary(a ^ 42);
  const permuted = inverse ? bits.at(-1) + bits.slice(0,-1) : bits.slice(1) + bits[0];
  return 64 * (parseInt(permuted.slice(6),2) ^ 42) + parseInt(permuted.slice(0,6),2);
}
function bath(h) {
  const sys = Math.floor(h/64), bath = h%64;
  return {h,sys,bath,E:E(sys),S:weight(bath)};
}
const next = states.map(h => rotate(h));
const bathTotals = {distinct:new Set(next).size,conserved:0,ground:0,totalChange:0};
for (const h of states) {
  const a = bath(h), b = bath(next[h]);
  bathTotals.conserved += Number(a.E+a.S === b.E+b.S);
  bathTotals.ground += Number(a.E === 0);
  bathTotals.totalChange += b.E-a.E;
}
const shift = ws => ws.slice(1).concat(flip(ws[0]));
const stairs = orbit([21,37,41,42],shift,8);
const zoom = words.map(word => ({word,outgoing:flip(word),gain:E(word),tax:-E(flip(word))}));
const arcNames = ['XY','Yx','xy','yX','YZ','Zy','yz','zY','XZ','Zx','xz','zX'];
const poles = 'XxYyZz';
const triangles = ['XYz','XyZ','Xyz','xYZ','xYz','xyZ'];
const faceArcs = triangles.map(f => arcNames.map((s,i) => [...s].every(p => f.includes(p)) ? i : -1).filter(i => i >= 0));
const bitsOn = (w,i) => Math.floor(w / 2**i)%2;
const curls = w => faceArcs.map(is => is.reduce((n,i) => n+bitsOn(w,i),0)%2);
const equator = w => (w%16).toString(2).replaceAll('0','').length%2;
const gradients = words.map(w => arcNames.reduce((mask,[a,b],i) =>
  mask + 2**i * Math.abs(bitsOn(w,poles.indexOf(a))-bitsOn(w,poles.indexOf(b))),0));
const kernel = states.filter(w => curls(w).every(c => c === 0));
const arcCounts = {
  kernel:kernel.length,image:new Set(gradients).size,exactEven:gradients.filter(w => equator(w) === 0).length,
  minimumWeight:Math.min(...gradients.map(w => weight(w ^ 1153))),
};
const actual = await page.evaluate(() => {
  const d = window.NO_PERPETUAL_4096_DEBUG, ws = Array.from({length:64},(_,i) => i);
  const hs = Array.from({length:4096},(_,i) => i);
  return {
    loops:d.potentials.map(d.drops),loopAudit:d.loopAudit,
    bath:hs.map(h => [d.exchange(h),d.exchange(h,true),d.exchange(d.exchange(h),true),d.bathLedger(h)]),bathAudit:d.bathAudit,
    words:ws.map(w => [d.flip(w),d.flip(d.flip(w)),d.energy(w),d.energy(d.flip(w))]),flipAudit:d.flipAudit,
    stairs:Array.from({length:9},(_,i) => {
      let s = [21,37,41,42];
      for (let j = 0; j < i; j++) s = d.shift(s);
      return [s,d.pack(s),s.map(d.energy)];
    }), period:d.stairPeriod, zoom:ws.map(d.ledger),
    arc:hs.map(w => [d.curl(w),d.circulation(w)]),gradients:ws.map(d.gradient),arcAudit:d.arcAudit,
    load:[0,1].map(c => Array.from({length:13},(_,t) => d.loadLedger(c,t))),
  };
});
eq('All 256 potential assignments and loop differences',actual.loops,potentials.map(deltas));
eq('Zero sums and strict-drop census',actual.loopAudit,loopCounts);
eq('Exact enumeration counts and witnessed drops',[loopCounts,deltas([3,2,1,0])],
  [{zero:256,strict:0,count:256},[-1,-1,-1,3]]);
eq('Every 12-bit forward step, inverse and decoded ledger',actual.bath,
  states.map(h => [next[h],rotate(h,true),h,bath(h)]));
eq('Conservation and capacity census',actual.bathAudit,bathTotals);
eq('Full-space totals',bathTotals,{distinct:4096,conserved:4096,ground:64,totalChange:0});
const cold = orbit(1344,h => rotate(h),12).map(bath);
eq('Cold seed descends for six ticks and rebounds for six',cold.map(s => s.E),[6,5,4,3,2,1,0,1,2,3,4,5,6]);
eq('Cold seed fills the bath and returns',[cold[0],cold[6],cold[12]],[bath(1344),bath(2751),bath(1344)]);
eq('Every Klein flip, involution and potential',actual.words,words.map(w => [flip(w),w,E(w),E(w)]));
eq('Isometry and involution counts',actual.flipAudit,{involutions:64,isometries:64});
eq('Shepard states, packed words and potentials',actual.stairs,stairs.map(s => [s,pack(s),s.map(E)]));
eq('Shepard seed, least period and constant total',[pack(stairs[0]),actual.period,stairs.map(s => s.map(E).reduce((a,b) => a+b))],
  [11180373,stairs.findIndex((s,i) => i > 0 && pack(s) === pack(stairs[0])),Array(9).fill(12)]);
eq('Two trips across the four descending window positions',stairs.map(s => E(s[0])),[6,4,2,0,6,4,2,0,6]);
eq('Every erasure invoice',actual.zoom,zoom);
eq('All balances are zero',zoom.map(({gain,tax}) => gain+tax),Array(64).fill(0));
eq('Every cochain curl and equatorial parity',actual.arc,states.map(w => [curls(w),equator(w)]));
eq('All vertex gradients',actual.gradients,gradients);
eq('Cochain census',actual.arcAudit,arcCounts);
eq('Cohomology index and minimum coset representative',[arcCounts.kernel,arcCounts.image,arcCounts.kernel/arcCounts.image,arcCounts.exactEven,arcCounts.minimumWeight],
  [64,32,2,64,3]);
eq('Odd equatorial cocycle and its gauge representative',[curls(1153),curls(2113),equator(1153),equator(2113),1153^2113,gradients[32]],
  [Array(6).fill(0),Array(6).fill(0),1,1,3264,3264]);
eq('Cocycle support',arcNames.filter((_,i) => bitsOn(1153,i)),['XY','zY','xz']);
const expectedWork = [Array(13).fill(0),[0,1,2,3,4,5,6,6,6,6,6,6,6]];
eq('Finite coupled load saturates while unloaded work stays zero',actual.load,expectedWork.map((xs,i) =>
  xs.map((work,t) => ({work,free:6-work,nextWork:t<6 ? i : 0}))));

await choose(0);
const poleWitnesses = [
  [27,'下降 1，下降 1，下降 1，上升 3','down 1, down 1, down 1, up 3'],
  [228,'上升 1，上升 1，上升 1，下降 3','up 1, up 1, up 1, down 3'],
  [85,'持平，持平，持平，持平','flat, flat, flat, flat'],
  [39,'下降 2，上升 1，下降 2，上升 3','down 2, up 1, down 2, up 3'],
];
for (const [w,zh,en] of poleWitnesses) {
  await page.selectOption('#controlChoice',String(w));
  await seek(4);
  eq('Four-pole potential choice '+w,await detail('Pole potentials'),'('+potentials[w].join(', ')+')');
  eq('Each selected witness closes',await detail('Running change'),'0');
  const notes = page.locator('#presetNote, #tour .tour-note');
  const enNote = 'The steps are '+en+'. The loop sum is 0.';
  eq('English notes follow pole choice '+w,await notes.allInnerTexts(),[enNote,enNote]);
  await page.locator('[data-lang-set="zh"]').click();
  const zhNote = '四步依次为'+zh+'。整圈落差之和为 0。';
  eq('Chinese notes follow pole choice '+w,await notes.allInnerTexts(),[zhNote,zhNote]);
  await page.locator('[data-lang-set="en"]').click();
}
await choose(1);
const bathNotes = [
  [21,'满应力初态 (21, 0)：六拍入浴至 S = 6（满载），随后六拍回流。',
    'Full-stress seed (21, 0): six ticks fill the bath to S = 6, followed by six ticks of backflow.'],
  [37,'初态 (37, 0) 的浴占用峰值为 S = 4（未满载），十二拍回归。',
    'Seed (37, 0) reaches peak bath occupancy S = 4 below capacity and returns after 12 ticks.'],
  [43,'初态 (43, 0) 的浴占用峰值为 S = 1（未满载），十二拍回归。',
    'Seed (43, 0) reaches peak bath occupancy S = 1 below capacity and returns after 12 ticks.'],
  [42,'零应力不动点 (42, 0)：每拍 E₄₂ = 0，S = 0，无位转移。',
    'Zero-stress stationary fixed point (42, 0): E₄₂ = 0 and S = 0 at every tick, with zero bit transfer.'],
];
eq('The cold-bath selector offers exactly the four witnessed seeds',await page.locator('#controlChoice option').evaluateAll(options =>
  options.map(option => Number(option.value))),bathNotes.map(([s]) => s));
for (const [s,zh,en] of bathNotes) {
  await page.selectOption('#controlChoice',String(s));
  const notes = page.locator('#presetNote, #tour .tour-note');
  eq('English notes follow cold-bath seed '+s,await notes.allInnerTexts(),[en,en]);
  await page.locator('[data-lang-set="zh"]').click();
  eq('Chinese notes follow cold-bath seed '+s,await notes.allInnerTexts(),[zh,zh]);
  await page.locator('[data-lang-set="en"]').click();
  for (const [t,{h,E,S}] of orbit(s*64,h => rotate(h),12).map(bath).entries()) {
    await seek(t);
    eq('Cold seed '+s+', tick '+t,await result(page),'Tick '+t+' · h = '+h+' · E₄₂ = '+E+' · S = '+S);
  }
}
await choose(2);
for (const [lang,prefix,packed,window] of [
  ['zh',t => '第 '+t+' 拍','打包字','窗口势能'],
  ['en',t => 'Tick '+t,'Packed word','Window potentials'],
]) {
  await page.locator('[data-lang-set="'+lang+'"]').click();
  for (const [t,shells] of stairs.entries()) {
    await seek(t);
    const values = shells.map(E);
    eq(lang+' Shepard projection at tick '+t,[
      await result(page),await detail(packed),await detail(window),
    ],[prefix(t)+' · E = ('+values.join(', ')+') · ΣE = 12',String(pack(shells)),values.join(' → ')]);
  }
}
await choose(3);
const zoomOptions = [21,37,41,42,0,63];
eq('Every shipped outgoing word is checked',await page.locator('#controlChoice option').evaluateAll(options =>
  options.map(option => Number(option.value))),zoomOptions);
for (const w of zoomOptions) {
  await page.selectOption('#controlChoice',String(w));
  await seek(1);
  eq('Harvest at '+w,await detail('Current balance'),String(E(w)));
  await page.locator('#stops [data-tick="2"]').click();
  eq('Erase at '+w,await detail('Current balance'),'0');
  const equation = '+'+E(w)+' −'+E(flip(w))+' = 0';
  eq('English erase equation for '+w,await result(page),'Zoom ledger · Balance = 0 · '+equation);
  await page.locator('[data-lang-set="zh"]').click();
  eq('Chinese erase equation for '+w,await result(page),'缩放账 · 余额 = 0 · '+equation);
  await page.locator('[data-lang-set="en"]').click();
}
await choose(4);
await seek(5);
eq('Coupled with one free slot',await result(page),'Circulation 1 · Load 5 / 6 · Next-tick work 1');
await page.locator('#stops [data-tick="6"]').click();
eq('The full register halts extraction',await result(page),'Circulation 1 · Load 6 / 6 · Next-tick work 0');
await page.selectOption('#controlChoice','0');
await seek(12);
eq('Unloaded current persists with zero extraction',await result(page),'Circulation 1 · Load 0 / 6 · Next-tick work 0');
await choose(2);
await choose(4);
eq('Re-entering the load card restores the default coupling',await page.locator('#controlChoice').inputValue(),'1');

const tuple = xs => '('+xs.join(', ')+')';
const signed = n => n === 0 ? '0' : (n < 0 ? '−' : '+')+Math.abs(n);
const readoutCases = [
  [poleWitnesses.map(([w]) => w),(w,t) => {
    const v = potentials[w], running = v[t % v.length]-v[0];
    return [running,tuple(v),'256 / 256','0 / 256',bathTotals.totalChange];
  }],
  [bathNotes.map(([w]) => w),(w,t) => {
    const {h,sys,bath:word,E,S} = orbit(w*64,h => rotate(h),t).map(bath).at(-1);
    return [E+' + '+S+' = '+(E+S),sys,word,rotate(h,true),bathTotals.ground,'4096 / 4096 · 4096 / 4096'];
  }],
  [[null],(_,t) => {
    const shells = stairs[t];
    return [12,tuple(shells),4,pack(shells),shells.map(E).join(' → ')];
  }],
  [zoomOptions,(w,t) => {
    const {gain,tax,outgoing} = zoom[w];
    return [t === 1 ? gain : 0,signed(gain),signed(tax),w+' → '+outgoing,'64 / 64','64 / 64'];
  }],
  [[1,0],(coupled,t) => [
    tuple(curls(1153)),'1153 ↔ 2113','64 / 32 / 2','64 / 64',arcCounts.minimumWeight,6-expectedWork[coupled][t],
  ]],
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
async function seek(t) { await page.locator('#dial').fill(String(t)); }
async function choose(i) {
  const [slug,frame,end,choice] = cards[i];
  const button = page.locator('[data-preset="' + slug + '"]');
  check(slug+' advances the clock on selection',await playsAfter(page,() => button.click(),() => window.NO_PERPETUAL_4096_DEBUG.state));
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

async function checkHudInset(page, label) {
  const bounds = await page.evaluate(() => {
    const canvas = document.querySelector('#stage .solid-gl') || document.getElementById('cv');
    const clip = getComputedStyle(canvas).clipPath;
    const inset = /^inset\(([\d.]+)px 0px ([\d.]+)px(?: 0px)?\)$/.exec(clip);
    if (!inset) return { clip };
    // Copy the backing pixels before CSS clipping, including antialiased edges and translucent solids.
    const { width, height } = canvas;
    const copy = Object.assign(document.createElement('canvas'), { width, height });
    const ctx = copy.getContext('2d');
    ctx.drawImage(canvas, 0, 0);
    const { data } = ctx.getImageData(0, 0, width, height);
    const scale = height / canvas.getBoundingClientRect().height;
    const top = Math.ceil(Number(inset[1]) * scale);
    const bottom = Math.floor(height - Number(inset[2]) * scale);
    let solid = 0, clipped = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (data[(y * width + x) * 4 + 3] === 0) continue;
        solid++;
        if (y < top || y >= bottom) clipped++;
      }
    }
    return { clip, solid, clipped };
  });
  check(label + ' keeps every solid pixel inside the HUD inset',
    bounds.solid > 0 && bounds.clipped === 0, JSON.stringify(bounds));
}

async function checkStairShells(page, label) {
  const rings = await page.evaluate(() => {
    const marks = TRV.solids[0].marks();
    return Array.from({length:4},(_,i) => {
      const cells = marks.filter(mark => mark.key?.startsWith('shell-cell-'+i+'-'));
      const readout = marks.find(mark => mark.key === 'shell-read-'+i);
      if (cells.length !== 10 || !readout) return null;
      // Opposite cells give the diameter even after the scene translates and scales the rings.
      const [x,y,z] = cells[0].p, [oppositeX,oppositeY] = cells[5].p;
      return { radius:Math.hypot(x-oppositeX,y-oppositeY)/2, z };
    });
  });
  check(label+' presents four shells stepping inward and downward',rings.every((ring,i) =>
    ring && (i === 0 || (rings[i-1]?.radius > ring.radius && rings[i-1]?.z > ring.z))),JSON.stringify(rings));
}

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
    await checkHudInset(still,lang+' still '+key);
    if (key === cards[2][0]) await checkStairShells(still,lang+' still '+key);
    await still.emulateMedia({media:'print'});
    await settle(still);
    const label = lang+' print '+key;
    eq(label+' keeps its exact frame and seed',await still.evaluate(() => {
      const {card,frame,playing,choice} = window.NO_PERPETUAL_4096_DEBUG.state;
      return [card,frame,playing,choice == null ? null : String(choice)];
    }),[key,frame,false,choice]);
    check(label+' shows the result, hides the controls and fills the sheet',await still.evaluate(() => {
      const r = document.getElementById('stage').getBoundingClientRect();
      return document.getElementById('stageResult').checkVisibility() && !document.getElementById('stageHandle').checkVisibility() &&
        Math.abs(r.width-innerWidth) < 1 && Math.abs(r.height-innerHeight) < 1;
    }));
    eq(label+' exact result',await result(still),lang === 'zh' ? zh : en);
    if (lang === 'en') eq(label+' has no Chinese',await cjkLeftovers(still),[]);
    await still.context().close();

    const embed = await T.open(book,id,'?embed=1&lang='+lang+'&preset='+key,{
      viewport:{width:740,height:500},locale:lang === 'zh' ? 'zh-CN' : lang,reducedMotion:'reduce',
    });
    await embed.locator('#lam').evaluate((input,frame) => {
      input.value = frame;
      input.dispatchEvent(new Event('input'));
    },frame);
    await settle(embed);
    eq(lang+' embed '+key+' exact result',await result(embed),lang === 'zh' ? zh : en);
    await checkHudInset(embed,lang+' embed '+key);
    if (key === cards[2][0]) await checkStairShells(embed,lang+' embed '+key);
    await embed.context().close();
  }
}
eq('No browser errors across all viewports and stills',T.errors,[]);
await T.finish();
