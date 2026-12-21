import { isDeepStrictEqual } from 'node:util';
import { cjkLeftovers, openStill, playsAfter, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const T = await session();
const { check } = T;
const book = 'quantum-geometry';
const id = 'pure-binary-4096-gear-motion-and-choice-sandbox';
const presets = [
  'pure-binary-3-6-12-to-3-closed-gear',
  'freeze-attempt-zero-static-ring-oscillator',
  'coprime-7to8-and-63to64-remainder-cascade',
  'deep-512k-bifurcation-choice-42-vs-43',
  'counter-predictive-selfref-spoiler-shield'
];
const eq = (name, got, expected) => check(name, isDeepStrictEqual(got, expected),
  JSON.stringify(got) + ' expected ' + JSON.stringify(expected));
const seq = n => Array.from({ length:n }, (_,i) => i);
const card = i => '[data-preset="' + presets[i] + '"]';
const state = p => p.evaluate(() => window.BINARY_GEAR_DEBUG.state);
const camera = p => p.evaluate(() => ({ ...window.TRV.solids[0].cam }));
async function apply(p, selector, value) {
  if (value == null) await p.click(selector);
  else await p.locator(selector).fill(String(value));
  await settle(p);
  return state(p);
}
async function math(p) {
  const click = selector => apply(p, selector);
  const fill = (selector, n) => apply(p, selector, n);
  const start = await click(card(0));
  // Read the binary string from the most significant end. Count unequal present bits.
  const words = seq(4096).map(n => n.toString(2).padStart(12,'0'));
  const expected = words.map(word => parseInt([0,2,4].map(j => Number(word[j] !== word[j+6])).join(''),2));
  const parents = await p.evaluate(() => window.BINARY_GEAR_DEBUG.parents);
  eq('renormalize12To3 XOR, all 4096 words', parents.findIndex((x,i) => x !== expected[i]), -1);
  eq('4096 parents counted independently',seq(8).map(i => parents.filter(x => x === i).length),Array(8).fill(512));
  eq('eight displayed fibres',start.counts,Array(8).fill(512));
  eq('56 distinct directed jumps',start.jumps.map(x => x.join('')).sort(),
    seq(8).flatMap(i => seq(8).filter(j => i !== j).map(j => ''+i+j)));
  eq('cube has twelve distinct edges',new Set(start.edges.map(x => x.join(''))).size,12);
  check('every switch joins adjacent corners',start.edges.every(([a,b]) => [1,2,4].includes(a^b)));
  for (const i of seq(4)) {
    const s = await click('[data-step="'+i+'"]');
    eq('stage '+i,s.stage,i);
    check('stage capacity '+i,(await p.innerText('#title')).includes([8,64,4096,8][i]));
  }
  for (const h of [0,1,2,42,63,64,2688,2730,4095]) {
    const s = await fill('#micro',h);
    eq('inspect h='+h,[s.h,s.parent,s.switches.join('')],[h,expected[h],[...words[h]].reverse().join('')]);
  }
  await fill('#word',0);
  await p.locator('#word').press('Tab');
  for (const i of seq(12)) {
    const s = await click('[data-bit="'+i+'"]');
    eq('toggle switch '+i,[s.h,s.stage],[2**(i+1)-1,2]);
  }
  const freeze = await click(card(1));
  eq('zero static self-loop solutions',freeze.staticSolutions,[]);
  eq('eight active Klein fixed points',freeze.activeFixed,[21,22,25,26,37,38,41,42]);
  eq('twisted ring minimal cycles',freeze.orbits,[[0,1,3,7,6,4],[2,5]]);
  eq('no twisted-ring fixed points and sixth iterate identity',[freeze.fixed,freeze.sixth],[[],seq(8)]);
  for (const n of seq(8)) {
    const s = await fill('#selection',n);
    eq('freeze polarity '+n,[s.source,s.returned],[[n,n],[7-n,7-n]]);
    check('visible conflict '+n,(await p.innerText('#subtitle')).includes('0 ≠ 1'));
  }
  const jump = await click('[data-motion="1"]');
  eq('42 is the all-axis feedback solution',[jump.source,jump.returned],[[0,7],[0,7]]);
  check('binary 42 visible',(await p.innerText('#title')).includes('101010'));
  for (const trajectory of [[0,1,3,7,6,4,0],[2,5,2,5,2,5,2]]) {
    await click('[data-seed="'+trajectory[0]+'"]');
    for (const [i,x] of trajectory.entries()) eq('ring '+trajectory[0]+' step '+i,(await fill('#tick',i)).ring,x);
  }
  await click(card(2));
  for (const n of [8,64]) {
    const s = await click('[data-size="'+n+'"]');
    eq('coprime neighbours '+n,[s.gcd,s.slots,s.step],[1,n-1,1]);
    // Consecutive sizes advance exactly one slot, including the wrap to zero.
    const turns = await p.evaluate(n => Array.from({length:n}, (_,i) => {
      const input = document.querySelector('#selection');
      input.value = i;
      input.dispatchEvent(new Event('input'));
      const { remainder,child } = window.BINARY_GEAR_DEBUG.state;
      return [remainder, child];
    }),n);
    await settle(p);
    eq('coprime remainder cycle '+n,turns,seq(n).map(i => [i === n-1 ? 0 : i,(i+i)%(n-1)]));
    check('wrap visible '+n,(await p.innerText('#subtitle')).endsWith('= 0'));
  }
  await click(card(3));
  // XOR preserves the sum of the individual bit counts modulo two (§38.52.8).
  const weights = seq(512).map(n => n.toString(2).split('1').length - 1);
  const mismatch = await p.evaluate(weights => {
    for (let deep = 0; deep < weights.length; deep++) {
      for (let memory = 0; memory < weights.length; memory++) {
        const expected = (weights[deep] + weights[memory] + 3) % 2 === 1;
        const got = agentDeterministicChoice({ shell:5, layers:[deep,memory] },5);
        if (got !== expected) return { deep, memory, got, expected };
      }
    }
    return null;
  },weights);
  eq('full-bit parity for both nine-bit memories and odd-weight 42',mismatch,null);
  const shells = await p.evaluate(corners => corners.map(shell => corners.map(input =>
    agentDeterministicChoice({ shell, layers:[42,0] },input))),seq(8));
  eq('balance uses Hamming parity',shells,seq(8).map(shell =>
    seq(8).map(input => weights[shell] % 2 === 1 && weights[input] % 2 === 0)));
  const sensitivity = await p.evaluate(() => {
    const choose = (shell,u,v,e) => agentDeterministicChoice({ shell, layers:[u,v] },e);
    // A witnesses the shell and both memories. B witnesses all external bits.
    return Array.from({length:24}, (_,i) => {
      const args = [5,i < 21 ? 42 : 43,0,5];
      const before = choose(...args);
      const j = [3,12,21,24].findIndex(end => i < end);
      args[j] ^= 1 << (i - [0,3,12,21][j]);
      return before !== choose(...args);
    });
  });
  eq('all 24 input bits have influence at K=2',sensitivity,Array(24).fill(true));
  eq('third-layer bit flips the branch',await p.evaluate(() => [0,256].map(u =>
    agentDeterministicChoice({ shell:5, layers:[42,0,u] },5))),[false,true]);
  for (const [j,volume] of [512,262144,134217728].entries()) {
    eq('multiplicity K='+(j+1),(await click('[data-k="'+(j+1)+'"]')).volume,volume);
    for (const input of [1,5]) {
      const s = await click('[data-push="'+input+'"]');
      eq('agents A, B, C',s.agents.map(a => [a.shell,...a.layers]),
        [[5,42,0,0],[5,43,0,0],[5,42,1,0]].map(a => a.slice(0,j+2)));
      const expected = input === 5 ? [false,true,j > 0] : [false,false,false];
      eq('deep choice input '+input,[s.balanced,s.choices],[input === 5,expected]);
      for (const i of [0,1,2]) {
        const agent = await click('[data-agent="'+i+'"]');
        eq('flip deep bit',agent.t,i);
        check('direction follows agent',(await p.innerText('#subtitle')).includes(expected[i] ? 'Right' : 'Left'));
      }
    }
  }
  await click(card(4));
  for (const reveal of [0,1]) {
    await click('[data-reveal="'+reveal+'"]');
    for (const [i,[own,pred]] of [[false,false],[false,true],[true,false],[true,true]].entries()) {
      const s = await click('[data-case="'+i+'"]');
      eq('spoiler inversion '+reveal+' case '+i,[s.own,s.prediction,s.message,s.act,s.refuted],
        [own,pred,reveal ? pred : null,reveal ? !pred : own,4]);
      check('disclosure visible',(await p.innerText('#subtitle')).startsWith(reveal ? 'some' : 'none'));
    }
  }
}

async function geometry(p, name) {
  const info = await p.evaluate(() => {
    const stage = document.querySelector('#stage'), box = stage.getBoundingClientRect();
    const rect = sel => stage.querySelector(sel).getBoundingClientRect();
    const handle = rect('#stageHandle'), head = rect('.hud-tl'), reset = rect('.hud-tr'), legend = rect('#legend');
    const top = Math.max(head.bottom,reset.bottom);
    const cv = stage.querySelector('canvas.solid-gl') || stage.querySelector('#cv');
    const tmp = document.createElement('canvas');
    tmp.width = cv.clientWidth;
    tmp.height = cv.clientHeight;
    const ctx = tmp.getContext('2d');
    ctx.drawImage(cv,0,0,tmp.width,tmp.height);
    const pixels = ctx.getImageData(0,0,tmp.width,tmp.height).data;
    let l = tmp.width, r = 0, t = tmp.height, b = 0;
    for (let y = 0; y < tmp.height; y++) for (let x = 0; x < tmp.width; x++) {
      if (pixels[(y*tmp.width+x)*4+3] < 60) continue;
      l = Math.min(x,l); r = Math.max(x,r); t = Math.min(y,t); b = Math.max(y,b);
    }
    const mark = TRV.solids[0].marks().find(m => m.key === 'selection');
    const gap = mark ? Math.hypot(handle.x+handle.width/2-mark.x,handle.y+handle.height/2-mark.y) : null;
    return {
      type:getComputedStyle(stage).containerType,
      scroll:document.documentElement.scrollWidth-innerWidth,
      extent:Math.max(r-l,b-t)/Math.min(tmp.width,tmp.height),
      overlap: !(head.right <= reset.left || head.top >= reset.bottom || !reset.width)
        || top > handle.top || handle.bottom > legend.top || handle.left < box.left || handle.right > box.right,
      gap, clearance:Math.min(t+box.top-top,legend.top-box.top-b),
      area:[l,t,r,b], height:box.height
    };
  });
  eq(name+' size container',info.type,'size');
  check(name+' framed solid',info.extent >= .54 && info.height >= 220 && info.scroll <= 0,JSON.stringify(info));
  check(name+' HUD clearance',!info.overlap && info.clearance >= 0,JSON.stringify(info));
  check(name+' projected selection',info.gap !== null && info.gap <= 3,JSON.stringify(info));
}

async function interaction(p, i) {
  const before = await camera(p), h = p.locator('#stageHandle');
  const max = [3,7,7,2,3][i];
  async function verify(action, t) {
    await settle(p);
    const s = await state(p);
    eq('card '+i+' '+action,[s.t,+(await p.inputValue('#selection')),+(await p.inputValue('#tick'))],[t,t,t]);
  }
  for (const [key,t] of [['End',max],['ArrowDown',max-1],['ArrowUp',max],['ArrowLeft',max-1],['Home',0],['ArrowRight',1]]) {
    await h.press(key);
    await verify(key,t);
  }
  await apply(p,'#selection',0);
  await verify('slider',0);
  for (const sign of [1,-1]) {
    const b = await h.boundingBox(), x = b.x+b.width/2, y = b.y+b.height/2;
    await p.mouse.move(x,y);
    await p.mouse.down();
    await p.mouse.move(x+sign*40,y,{steps:3});
    await p.mouse.up();
    await verify('drag '+sign,sign === 1 ? 1 : 0);
  }
  {
    await apply(p,'#selection',1);
    const b = await h.boundingBox(), x = b.x+b.width/2, y = b.y+b.height/2;
    await p.mouse.move(x,y);
    await p.mouse.down();
    const ticks = [];
    for (const dy of [38,75,76,77,114]) {
      await p.mouse.move(x+76,y+dy);
      ticks.push((await state(p)).t);
    }
    await p.mouse.up();
    eq('drag crosses dx = dy without jumping '+i,ticks,[2,1,1,1,0]);
    await apply(p,'#selection',0);
  }
  eq('handle leaves camera unchanged '+i,await camera(p),before);
  await apply(p,'#next');
  await verify('next',1);
  await apply(p,'#prev');
  await verify('prev',0);
}
async function appearance(p, lang, i) {
  if (lang === 'en') eq('no CJK in English '+i,await cjkLeftovers(p),[]);
  const bad = await p.evaluate(() => {
    const ctx = document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    const colors = new Map();
    const green = value => {
      if (!colors.has(value)) {
        ctx.clearRect(0,0,1,1);
        ctx.fillStyle = value;
        ctx.fillRect(0,0,1,1);
        const [r,g,b,a] = ctx.getImageData(0,0,1,1).data;
        colors.set(value,a > 0 && g > r+20 && g > b+20);
      }
      return colors.get(value);
    };
    return [...document.querySelectorAll('body *')].filter(el => {
      if (!el.getClientRects().length) return false;
      const css = getComputedStyle(el);
      return [css.color,css.backgroundColor,css.borderTopColor,css.borderBottomColor,
        css.borderLeftColor,css.borderRightColor,css.outlineColor].some(green);
    }).map(el => el.id || el.tagName);
  });
  eq('no green anywhere '+lang+i,bad,[]);
}
async function desktop(p) {
  eq('ordered presets',await p.locator('[data-preset]').evaluateAll(nodes => nodes.map(b => b.dataset.preset)),presets);
  eq('no Lean links',await p.locator('[data-lean-gid]').count(),0);
  eq('evidence classes',await p.locator('#drawer .lean').evaluateAll(nodes =>
    nodes.map(b => b.classList[1])),['num','model','argued','open']);
  for (const lang of ['zh','en']) {
    await apply(p,'[data-lang-set="'+lang+'"]');
    eq('index breadcrumb '+lang,await p.innerText('header .crumb[href="../"]'),
      lang === 'zh' ? '◂ 可视化索引' : '◂ Visualizations');
    eq('ARIA '+lang,await p.locator('#stage').evaluate(el =>
      ['role','aria-label','data-aria-en','aria-keyshortcuts'].map(a => el.getAttribute(a))),
      ['region',lang === 'zh' ? '二进制齿轮三维实验' : 'Binary gears in three dimensions','Binary gears in three dimensions','a d w s + - r']);
    for (const i of seq(5)) {
      const s = await apply(p,card(i));
      eq(lang+' card '+i,s.card,presets[i]);
      await geometry(p,'desk '+lang+i);
      await appearance(p,lang,i);
      if (lang === 'en') await interaction(p,i);
    }
    await apply(p,'#infoBtn');
    check('drawer opens '+lang,await p.locator('#drawer #close:focus').isVisible());
    await appearance(p,lang,'drawer');
    await p.keyboard.press('Escape');
    check('drawer returns focus '+lang,await p.locator('#infoBtn:focus').isVisible());
  }
  await apply(p,card(0));
  const initial = await camera(p);
  for (const [key,axis] of [['a','yaw'],['d','yaw'],['w','pitch'],['s','pitch'],['+','zoom'],['-','zoom']]) {
    const old = await camera(p);
    await p.locator('#stage').press(key);
    await settle(p);
    check('camera '+key,(await camera(p))[axis] !== old[axis]);
  }
  await p.locator('#stage').press('r');
  await settle(p);
  eq('reset view',await camera(p),initial);
  await apply(p,'#tick',0);
  check('play advances',await playsAfter(p,() => p.click('#play')));
  await p.locator('#play').evaluate(b => { if (b.getAttribute('aria-pressed') === 'true') b.click(); });
  await settle(p);
}

async function offscreenClock(p) {
  // Wait for the browser's visibility change before advancing the embedded clock.
  await p.locator('#stage').evaluate(stage => new Promise(resolve => {
    stage.style.transform = 'translateY(-200vh)';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        observer.disconnect();
        resolve();
      }
    });
    observer.observe(stage);
  }));
  const renderer = () => p.evaluate(() => {
    const sc = TRV.solids[0];
    return [sc.parked(),sc.contexts];
  });
  const [parked,contexts] = await renderer();
  check('offscreen stage is parked',parked);
  await p.locator('#next').evaluate(button => button.click());
  await settle(p);
  eq('offscreen clock advances without recreating WebGL',[(await state(p)).t,...await renderer()],[3,true,contexts]);
}

async function frames() {
  for (const lang of ['zh','en']) {
    const phone = await T.open(book,id,'?lang='+lang,{viewport:{width:390,height:844},reducedMotion:'reduce'});
    for (const i of seq(5)) {
      await phone.locator(card(i)).evaluate(button => button.click());
      await settle(phone);
      eq('reduced motion '+lang+i,(await state(phone)).playing,false);
      await geometry(phone,'phone '+lang+i);
    }
    await phone.context().close();
    for (const [i,preset] of presets.entries()) {
      const frame = await T.open(book,id,'?embed=1&lang='+lang+'&preset='+preset,{viewport:{width:334,height:500}});
      for (const width of [334,360]) {
        if (width !== 334) await frame.setViewportSize({width,height:500});
        await settle(frame);
        eq('embed '+lang+width+i,(await state(frame)).card,preset);
        await geometry(frame,'embed '+lang+width+i);
        check('figure fits '+lang+width+i,await frame.evaluate(() =>
          document.documentElement.scrollHeight <= innerHeight && document.querySelector('#rail').getBoundingClientRect().bottom <= innerHeight+1));
      }
      if (i === 0 && lang === 'en') await offscreenClock(frame);
      await frame.context().close();
      const still = await openStill(T,book,id,preset,lang);
      const s = await state(still);
      eq('still '+lang+i,[s.card,s.t,s.playing],[preset,[2,1,3,0,2][i],false]);
      await still.context().close();
    }
  }
}

async function offscreenPreset() {
  const p = await T.open(book, id, '?embed=1&lang=en', {
    viewport: { width: 334, height: 500 }, reducedMotion: 'reduce'
  });
  await settle(p);
  const preset = presets[1];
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
  eq('Offscreen preset click changes state without recreating WebGL',
    [selected.card, selected.t, ...await renderer()], [preset, 1, true, true, contexts]);
  await p.locator('#tick').evaluate(input => {
    input.value = '2';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await settle(p);
  eq('Offscreen clock changes state without recreating WebGL',
    [(await state(p)).t, ...await renderer()], [2, true, true, contexts]);
  await stage.evaluate(el => el.scrollIntoView({ block: 'start' }));
  check('Stage re-enters the viewport', await intersection());
  await settle(p);
  const resumed = await state(p);
  eq('One context resumes the latest preset and clock',
    [resumed.card, resumed.t, ...await renderer()], [preset, 2, false, false, contexts + 1]);
  await p.context().close();
}

try {
  await offscreenPreset();
  const page = await T.open(book,id,'?lang=en',{viewport:{width:1440,height:900}});
  await settle(page);
  await math(page);
  if (T.results.some(r => !r.ok)) await T.finish();
  await desktop(page);
  await page.context().close();
  await frames();
  // The common suite also verifies the 1280 × 720 cover, WebGL picking and context recovery.
  await stageFirstChecks(T,book,id,{solid:{preset:presets[2]}});
  check('no browser errors',T.errors.length === 0,T.errors.join('\n'));
} catch (e) {
  check('browser suite completes',false,e.stack || String(e));
}
await T.finish();
