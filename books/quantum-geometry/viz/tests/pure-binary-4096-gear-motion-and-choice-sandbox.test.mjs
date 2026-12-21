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
async function rotation(p, n) {
  // Three equally spaced turns give two chords. Undo the camera's vertical
  // foreshortening so their signed angle measures the rotation in the gear plane.
  const stride = (n-1)/7, points = [];
  for (const turn of [0,stride,2*stride]) {
    await apply(p,'#selection',turn);
    points.push(await p.evaluate(() => {
      const scene = TRV.solids[0], marks = scene.marks();
      return ['selection','child'].map(key => {
        const { x, y } = marks.find(m => m.key === key);
        return [x,-y/Math.sin(scene.cam.pitch)];
      });
    }));
  }
  for (const [i,role] of ['parent','child'].entries()) {
    const [[x,y],[u,v],[w,z]] = points.map(frame => frame[i]);
    const angle = Math.atan2((u-x)*(z-v)-(v-y)*(w-u), (u-x)*(w-u)+(v-y)*(z-v));
    const expected = (i+1)*2*Math.PI/7;
    check(role+' projected rotation '+n,Math.abs(angle-expected) < .01,JSON.stringify({angle,expected,points}));
  }
}
async function edgeBits(p,h) {
  const positions = await p.evaluate(() => {
    const marks = new Map(TRV.solids[0].marks().map(m => [m.key,m]));
    return BINARY_GEAR_DEBUG.state.edges.map(([a,b],i) => {
      const dot = marks.get('bit'+i);
      const distance = n => {
        const corner = marks.get('corner'+n);
        return Math.hypot(dot.x-corner.x,dot.y-corner.y);
      };
      return Number(distance(b) < distance(a));
    });
  });
  eq('projected edge switches h='+h,positions,seq(12).map(i => (h >> i) & 1));
}

async function branchColors(p,expected) {
  // Observe material arguments at the shared renderer boundary during a real repaint.
  const result = await p.evaluate(() => {
    const scene = TRV.solids[0], {poly,arrow} = scene, blocks = {}, arrows = [];
    const role = color => color === TRV.palette.cyan ? 'left' : color === TRV.palette.magenta ? 'right' : color;
    scene.poly = (name,mesh,style) => {
      if (name.startsWith('branch')) blocks[name] = role(style.color);
      return poly(name,mesh,style);
    };
    scene.arrow = (a,b,style) => {
      if (Math.abs(b[0]-a[0]) > Math.abs(b[2]-a[2])) arrows.push(role(style.color));
      return arrow(a,b,style);
    };
    try { paint.now(); } finally { Object.assign(scene,{poly,arrow}); }
    return {blocks,arrows};
  });
  eq('materials follow direction '+expected,result,{blocks:{branch0:'left',branch1:'right'},arrows:expected});
}

async function math(p) {
  const click = selector => apply(p, selector);
  const fill = (selector, n) => apply(p, selector, n);
  const start = await click(card(0));
  await edgeBits(p,2730);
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
  for (const [input,n] of [[-7,0],[4096,4095],[24.6,25],['',25],['-',25],[42,42]]) {
    const word = p.locator('#word');
    if (input === '-') {
      await word.fill('');
      await word.press('-');
    } else await word.fill(String(input));
    await word.press('Tab');
    await settle(p);
    const s = await state(p);
    eq('numeric recovery for '+JSON.stringify(input),
      [await word.inputValue(),await p.inputValue('#micro'),s.h,s.parent],[String(n),String(n),n,expected[n]]);
  }
  await fill('#word',0);
  await p.locator('#word').press('Tab');
  for (const i of seq(12)) {
    const s = await click('[data-bit="'+i+'"]');
    eq('toggle switch '+i,[s.h,s.stage],[2**(i+1)-1,2]);
    await edgeBits(p,s.h);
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
    await rotation(p,n);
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
  await branchColors(p,['left','right','right']);
  await click('[data-memory-bit="0"]');
  await branchColors(p,['right','right','right']);
  await click('[data-push="1"]');
  await branchColors(p,['left','left','left']);
  await click('[data-agent="0"]');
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
  for (const [j,volume] of [512,262144,134217728].entries()) {
    // Only the shell and arbitrary stimuli are fixed in the UI. Test memory via the strip below.
    const witnesses = await p.evaluate(k => {
      const choose = (u,s,e) => +agentDeterministicChoice({shell:s,layers:[u,0,0].slice(0,k)},e);
      return [1,2,4].map(mask => [
        [choose(42,5,5),choose(42,5^mask,5)],
        [choose(43,5,5),choose(43,5,5^mask)],
        [choose(42,5,5),choose(42,5,5^mask)]
      ]);
    },j+1);
    eq('K='+(j+1)+' shell on A, input on B and control on A',witnesses,seq(3).map(() => [[0,1],[1,0],[0,0]]));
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
  await memoryClicks(p,'standalone');
  await click(card(4));
  await disclosures(p,'standalone');
}

async function memoryClicks(p,name) {
  const click = sel => apply(p,'#stops '+sel);
  await click('[data-push="5"]');
  for (const k of [1,2,3]) {
    await click('[data-k="'+k+'"]');
    const a = await click('[data-agent="0"]');
    const initial = [42,0,0].slice(0,k);
    eq(name+' balanced A at K='+k,[a.layers,a.choices[a.t],await p.locator('#layers button:visible').count()],
      [initial,false,k]);
    for (let r = 1; r <= k; r++) {
      await click('[data-layer="'+r+'"]');
      for (const bit of seq(9)) {
        const button = p.locator('#memoryBits [data-memory-bit="'+bit+'"]');
        const changed = initial.slice();
        changed[r-1] ^= 2**bit;
        for (const on of [true,false]) {
          await button.click();
          const s = await state(p);
          const layers = on ? changed : initial;
          const word = on ? 2**bit : 0;
          const action = on ? '1 (Right)' : '0 (Left)';
          eq(name+' K='+k+' u'+r+' b'+bit+' '+action,
            [s.layer,s.layers,s.choices[s.t],await button.getAttribute('aria-pressed'),await p.innerText('#subtitle')],
            [r,layers,on,String(Boolean(layers[r-1] & 2**bit)),'42 ⊕ '+layers.join(' ⊕ ')+' = '+word+' → '+action]);
        }
      }
    }
  }
  await click('[data-push="1"]');
  const pushed = await click('[data-memory-bit="8"]');
  eq(name+' push ignores a high bit',[pushed.layers,pushed.choices[pushed.t]],[[42,0,256],false]);
  const tie = await click('[data-push="5"]');
  eq(name+' tie uses retained bit',tie.choices[tie.t],true);
  const shallow = await click('[data-k="1"]');
  eq(name+' layer selection follows depth',[shallow.layer,shallow.layers,shallow.choices[0]],[1,[42],false]);
  eq(name+' deeper memory survives a depth change',(await click('[data-k="3"]')).layers,[42,0,256]);
  for (const [i,words] of [[42,0,0],[43,0,0],[42,1,0]].entries()) {
    const s = await click('[data-agent="'+i+'"]');
    eq(name+' quick load '+'ABC'[i],[s.t,s.layers,s.choices[i]],[i,words,i !== 0]);
  }
}

async function disclosures(p,name) {
  const click = sel => apply(p,'#stops '+sel);
  for (const reveal of [0,1]) {
    await click('[data-reveal="'+reveal+'"]');
    for (const [i,[own,pred]] of [[false,false],[false,true],[true,false],[true,true]].entries()) {
      const s = await click('[data-case="'+i+'"]');
      const act = reveal ? !pred : own;
      eq(name+' disclosure '+reveal+' case '+i,[s.own,s.prediction,s.message,s.act,s.refuted],
        [own,pred,reveal ? pred : null,act,4]);
      eq(name+' visible act '+reveal+' case '+i,await p.innerText('#subtitle'),
        reveal ? 'some '+Number(pred)+' → '+Number(act)+' ≠ '+Number(pred) : 'none → '+Number(act));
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
    const strip = document.querySelector('main.center > #stops.strip');
    const bounds = strip.getBoundingClientRect();
    const buttons = [...strip.querySelectorAll('button')].filter(el => el.getClientRects().length);
    const rows = [...document.querySelectorAll('main.center > *, #rail')].filter(el => el.getClientRects().length);
    function collision(elements) {
      const boxes = elements.map(el => el.getBoundingClientRect());
      return boxes.some((a,i) => boxes.slice(i+1).some(b =>
        a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom));
    }
    const clipped = buttons.filter(el => {
      const r = el.getBoundingClientRect();
      return r.left < bounds.left || r.right > bounds.right || r.top < bounds.top || r.bottom > bounds.bottom ||
        el.scrollWidth > el.clientWidth+1 || el.scrollHeight > el.clientHeight+1;
    }).map(el => el.innerText);
    return {
      stops:buttons.length, clipped, collision:collision(rows) || collision(buttons),
      fits:bounds.left >= 0 && bounds.right <= innerWidth &&
        (!TRV.figure || rows.every(el => el.getBoundingClientRect().bottom <= innerHeight+1)),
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
  check(name+' comparison controls fit',info.stops > 0 && !info.clipped.length && !info.collision && info.fits,JSON.stringify(info));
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
  if (lang === 'en') {
    eq('no CJK in English '+i,await cjkLeftovers(p),[]);
    eq('English text, labels and tooltips '+i,await p.evaluate(() => [
      document.title,document.body.innerText,
      ...[...document.querySelectorAll('[aria-label],[title]')].flatMap(el => [el.getAttribute('aria-label'),el.title])
    ].filter(text => text && /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}　-〿＀-￯]/u.test(text))),[]);
  }
  const screenshot = await p.screenshot();
  const bad = await p.evaluate(async png => {
    const ctx = document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    const colors = new Map();
    const greenPixel = (r,g,b,a) => a > 0 && g > r && g > b;
    const green = value => {
      if (!colors.has(value)) {
        ctx.clearRect(0,0,1,1);
        ctx.fillStyle = value;
        ctx.fillRect(0,0,1,1);
        const [r,g,b,a] = ctx.getImageData(0,0,1,1).data;
        colors.set(value,greenPixel(r,g,b,a));
      }
      return colors.get(value);
    };
    const violations = [...document.querySelectorAll('body *')].filter(el => {
      if (!el.getClientRects().length) return false;
      const css = getComputedStyle(el);
      return [css.color,css.backgroundColor,css.borderTopColor,css.borderBottomColor,
        css.borderLeftColor,css.borderRightColor,css.outlineColor].some(green);
    }).map(el => el.id || el.tagName);
    const stage = document.querySelector('#stage .solid-gl') || document.querySelector('#cv');
    const track = document.querySelector('#track');
    const rendered = new Image();
    rendered.src = 'data:image/png;base64,' + png;
    await rendered.decode();
    rendered.id = 'viewport';
    for (const cv of [stage,track,rendered]) {
      if (cv === track && !cv.clientWidth) continue;
      const copy = document.createElement('canvas');
      copy.width = cv.width;
      copy.height = cv.height;
      const c = copy.getContext('2d');
      c.drawImage(cv,0,0);
      const pixels = c.getImageData(0,0,cv.width,cv.height).data;
      let ink = 0, count = 0, sample;
      for (let j = 0; j < pixels.length; j += 4) {
        if (pixels[j+3]) ink++;
        if (greenPixel(pixels[j],pixels[j+1],pixels[j+2],pixels[j+3])) {
          count++;
          sample ||= Array.from(pixels.slice(j,j+4));
        }
      }
      if (!ink || count) violations.push({canvas:cv.id || cv.className,ink,count,sample});
    }
    return violations;
  },screenshot.toString('base64'));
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
      if (lang === 'zh' && i === 4) {
        for (const reveal of [0,1]) {
          await apply(p,'[data-reveal="'+reveal+'"]');
          const text = await p.innerText('#values');
          check('Chinese disclosure '+reveal,text.includes(reveal ? '公开 0' : '保密') && !/[A-Za-z]/.test(text),text);
        }
      }
      if (lang === 'en') await interaction(p,i);
    }
    await apply(p,'#infoBtn');
    check('drawer opens '+lang,await p.locator('#drawer #close:focus').isVisible());
    const scale = await p.innerText('#drawer .model');
    check('MODEL scale '+lang,['2^116 ≈ 8.31 × 10^34','1.34 m',lang === 'en' ? 'Planck' : '普朗克'].every(x => scale.includes(x)),scale);
    check('OPEN calibration '+lang,(await p.innerText('#drawer .open')).includes(lang === 'en' ? 'Physical unit calibration' : '物理单位定标'));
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
  const title = await p.innerText('#title');
  check('play advances the rail',await playsAfter(p,() => p.click('#play')));
  await p.click('#play');
  await settle(p);
  const paused = await state(p);
  const raw = await p.evaluate(() => clock.t);
  check('pause stops at an observable new stage',paused.t > 0 && paused.t < paused.max && !paused.playing &&
    await p.innerText('#title') !== title && await p.getAttribute('#play','aria-pressed') === 'false');
  // Cover more than a full one-second step, even when the frame cadence is sparse.
  await p.evaluate(() => new Promise(resolve => {
    const start = performance.now();
    function frame(now) {
      if (now-start >= 1100) resolve();
      else requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }));
  eq('paused stage and slider hold',[(await state(p)).stage,Number(await p.inputValue('#tick'))],[paused.t,paused.t]);
  eq('paused clock has zero floating-point drift',await p.evaluate(() => clock.t),raw);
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

async function figureSwitches(p) {
  const click = selector => apply(p,'#stops '+selector);
  eq('figure switches in high-to-low order',await p.locator('#stops [data-bit]').evaluateAll(
    buttons => buttons.map(b => +b.dataset.bit)),seq(12).reverse());
  for (const h of [0,42,2715,4095,2730]) {
    const s = await click('[data-h="'+h+'"]');
    eq('figure sample '+h,[s.h,await p.innerText('#bits').then(t => t.replace(/\s/g,''))],
      [h,h.toString(2).padStart(12,'0')]);
  }
  let h = 2730;
  for (const i of seq(12).reverse()) {
    const selector = '[data-bit="'+i+'"]';
    const s = await click(selector);
    h ^= 2**i;
    eq('embedded bit '+i,[s.h,s.stage,await p.getAttribute(selector,'aria-pressed')],
      [h,2,String(Boolean(h & 2**i))]);
  }
  eq('reload double throat',(await click('[data-h="2730"]')).h,2730);
}

async function stillCaption(p, lang, i, s) {
  const name = 'still '+lang+i;
  const visible = await p.innerText('#stage');
  const numbers = [
    ['h = 2730','(42, 42)','101010101010₂','512 ∶ 1','MODEL','2^116','1.34 m'],
    ['0 / 8'],
    ['LCM(7, 8) = 56','LCM(63, 64) = 4032'],
    ['A(42,0) → '+(lang === 'en' ? 'Left' : '左'),'B(43,0) → '+(lang === 'en' ? 'Right' : '右')],
    ['4 / 4']
  ];
  check(name+' visible caption values',numbers[i].every(t => visible.includes(t)),visible);
  if (i === 0) {
    eq(name+' double throat and fibre',[s.h,s.h >> 6,s.h & 63,s.outer,s.inner,s.counts[s.parent]],
      [2730,42,42,[0,7],[0,7],512]);
    check(name+' exact span',await p.evaluate(() => span.toString()) === '83076749736557242056487941267521536');
  } else if (i === 1) eq(name+' static solutions',[s.motion,s.staticSolutions],[false,[]]);
  else if (i === 2) eq(name+' extra tooth',[s.slots,s.frame,s.remainder,s.child],[7,8,3,6]);
  else if (i === 3) eq(name+' opposite choices',[s.agents[0].layers,s.agents[1].layers,...s.choices.slice(0,2)],
    [[42,0],[43,0],false,true]);
  else eq(name+' escape',[s.reveal,s.refuted,s.act === s.prediction],[true,4,false]);
}

async function frames() {
  for (const lang of ['zh','en']) {
    const phone = await T.open(book,id,'?lang='+lang,{viewport:{width:390,height:844},reducedMotion:'reduce'});
    for (const i of seq(5)) {
      await phone.locator(card(i)).evaluate(button => button.click());
      await settle(phone);
      eq('reduced motion '+lang+i,(await state(phone)).playing,false);
      await geometry(phone,'phone '+lang+i);
      for (const width of [360,334]) {
        await phone.setViewportSize({width,height:500});
        await settle(phone);
        await geometry(phone,'standalone '+lang+width+i);
      }
      await phone.setViewportSize({width:390,height:844});
    }
    await phone.context().close();
    for (const [i,preset] of presets.entries()) {
      const mode = lang === 'en' ? 'figure' : '1';
      const frame = await T.open(book,id,'?embed='+mode+'&lang='+lang+'&preset='+preset,{viewport:{width:334,height:500}});
      for (const [width,height] of [[1440,900],[390,844],[360,500],[334,500]]) {
        await frame.setViewportSize({width,height});
        await settle(frame);
        eq('embed '+lang+width+i,(await state(frame)).card,preset);
        await geometry(frame,'embed '+lang+width+i);
        check('figure fits '+lang+width+i,await frame.evaluate(() =>
          TRV.figure && document.documentElement.scrollHeight <= innerHeight && document.querySelector('#rail').getBoundingClientRect().bottom <= innerHeight+1));
      }
      await appearance(frame,lang,'figure '+i);
      if (lang === 'en') {
        const click = sel => apply(frame,'#stops '+sel);
        if (i === 0) {
          await figureSwitches(frame);
          await offscreenClock(frame);
        } else if (i === 1) {
          eq('figure corner',(await click('[data-corner="6"]')).returned,[1,1]);
          await click('[data-motion="1"]');
          eq('figure short cycle',(await click('[data-seed="2"]')).ring,2);
        } else if (i === 2) {
          for (const size of [64,8]) {
            const selector = '[data-size="'+size+'"]';
            const s = await click(selector);
            eq('figure gear pair '+size,[s.slots,s.frame,s.max,await frame.innerText(selector)],
              [size-1,size,size-1,(size-1)+' : '+size+' (LCM '+size*(size-1)+')']);
            eq('figure remainder '+size,(await apply(frame,'#next')).remainder,1);
            await appearance(frame,lang,'gear '+size);
          }
        } else if (i === 3) {
          await memoryClicks(frame,'figure');
          await geometry(frame,'figure K=3');
        } else await disclosures(frame,'figure');
      }
      await frame.context().close();
      const still = await openStill(T,book,id,preset,lang);
      const s = await state(still);
      eq('still '+lang+i,[s.card,s.t,s.playing],[preset,[2,1,3,0,2][i],false]);
      await stillCaption(still,lang,i,s);
      await appearance(still,lang,'still '+i);
      await still.context().close();
    }
  }
}

async function offscreenPreset(early) {
  const p = await T.newPage();
  await p.setViewportSize({width:334,height:500});
  await p.emulateMedia({reducedMotion:'reduce'});
  if (early) {
    // Hold only the first prepare promise. The actual compiler, observer and renderer still run.
    await p.route('**/solid-core.js',route => route.fulfill({contentType:'text/javascript',body:`
      import {createScene as create} from './solid-core.js?native';
      export * from './solid-core.js?native';
      export function createScene(options) {
        const scene = create(options);
        const prepare = scene.prepare;
        scene.prepare = renderer => {
          scene.prepare = prepare;
          return Promise.all([prepare(renderer),new Promise(resolve => window.finishPreparation = resolve)]);
        };
        return scene;
      }`}));
  }
  await T.goto(book,id,'?embed=1&lang=en',p);
  if (early) await p.locator('#stage[aria-busy="true"]').waitFor({state:'attached'});
  else await settle(p);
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
    return [el.getBoundingClientRect().bottom <= 0, sc.parked(), sc.contexts, el.querySelectorAll('.solid-gl').length];
  });
  await button.evaluate(el => el.scrollIntoView({ block: 'start' }));
  check('334×500 full embed scrolled past the stage', !(await intersection()));
  if (early) {
    eq('offscreen during shader preparation',await renderer(),[true,false,1,1]);
    await p.evaluate(() => window.finishPreparation());
    await settle(p);
  }
  const [above, parked, contexts] = await renderer();
  check('WebGL released after scrolling '+(early ? 'during preparation' : 'after settle'),
    above && parked && contexts > 0 && !await stage.locator('.solid-gl').count());
  await appearance(p,'en','parked '+early);
  const retained = () => p.locator('#cv').evaluate(cv => cv.toDataURL());
  const before = await retained();
  await button.click();
  await settle(p);
  const selected = await state(p);
  eq('offscreen preset renders once and parks',
    [selected.card, selected.t, ...await renderer()], [preset, 1, true, true, contexts+1, 0]);
  const refreshed = await retained();
  check('retained frame changes with preset '+early,refreshed !== before);
  await appearance(p,'en','refreshed '+early);
  await p.locator('#tick').evaluate(input => {
    input.value = '2';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await settle(p);
  eq('Offscreen clock changes state without recreating WebGL',
    [(await state(p)).t, ...await renderer()], [2, true, true, contexts+1, 0]);
  await stage.evaluate(el => el.scrollIntoView({ block: 'start' }));
  check('Stage re-enters the viewport', await intersection());
  await settle(p);
  const resumed = await state(p);
  eq('One context resumes the latest preset and clock',
    [resumed.card, resumed.t, ...await renderer()], [preset, 2, false, false, contexts+2, 1]);
  await appearance(p,'en','resumed '+early);
  await p.locator('#tick').evaluate(input => {
    input.value = '1';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await settle(p);
  const sameFrame = await stage.evaluate(el => {
    const cv = el.querySelector('#cv'), copy = document.createElement('canvas');
    copy.width = cv.width;
    copy.height = cv.height;
    copy.getContext('2d').drawImage(el.querySelector('.solid-gl'),0,0,cv.width,cv.height);
    return copy.toDataURL();
  });
  check('parked preset matches live render '+early,sameFrame === refreshed);
  await p.close();
}

try {
  await offscreenPreset(true);
  await offscreenPreset(false);
  const page = await T.open(book,id,'?lang=en',{viewport:{width:1440,height:900}});
  await settle(page);
  await appearance(page,'en','initial load');
  eq('initial word and stage',[(await state(page)).h,await page.inputValue('#word'),(await state(page)).stage],[2730,'2730',2]);
  check('visible dyadic benchmark',(await page.innerText('#values')).includes('2^116 ≈ 8.31 × 10^34'));
  await math(page);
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
